#!/usr/bin/env python3
"""Penarik data BIG COMBAT (#LJVCL2R2) -> data.json + players.json untuk Dashboard Clan.
Jalan di GitHub Actions. Token dibaca dari env COC_TOKEN (GitHub Secret).
Semua request lewat proxy RoyaleAPI (cocproxy.royaleapi.dev) karena API key
Supercell dikunci IP; IP proxy yang di-whitelist saat bikin key: 45.79.218.79
Hanya pakai library standar Python."""
import hashlib, json, os, re, sys, urllib.request, urllib.error
from datetime import datetime, timedelta, timezone
from urllib.parse import quote

TAG = "#LJVCL2R2"
BASE = "https://cocproxy.royaleapi.dev/v1"
TOKEN = os.environ.get("COC_TOKEN", "").strip()

def api(path):
    req = urllib.request.Request(BASE + path, headers={
        "Authorization": "Bearer " + TOKEN,
        "Accept": "application/json",
        "User-Agent": "bigcombat-dashboard/1.0"})
    try:
        with urllib.request.urlopen(req, timeout=30) as r:
            return json.loads(r.read().decode("utf-8"))
    except urllib.error.HTTPError as e:
        print(f"WARN API {path} -> HTTP {e.code}", file=sys.stderr)
        return None
    except Exception as e:
        print(f"WARN API {path} -> {e}", file=sys.stderr)
        return None

def enc(tag): return quote(tag, safe="")

def badge200(clan):
    b = ((clan.get("badgeUrls") or {}).get("medium")
         or (clan.get("badgeUrls") or {}).get("large") or "")
    return b

def conv_member(m, rank):
    league = m.get("league") or {}
    tier = m.get("leagueTier") or {}
    return {
        "tag": m.get("tag"), "name": m.get("name"), "role": m.get("role"),
        "th": m.get("townHallLevel"), "trophies": m.get("trophies", 0),
        "donations": m.get("donations", 0), "received": m.get("donationsReceived", 0),
        "rank": rank, "capitalContributions": m.get("clanCapitalContributions", 0),
        "league": league.get("name", "Unranked"),
        "leagueIcon": (league.get("iconUrls") or {}).get("small", ""),
        "leagueTier": tier.get("name", ""),
        "leagueTierIcon": (tier.get("iconUrls") or {}).get("small", "")}

def conv_clan(c):
    cap = c.get("clanCapital") or {}
    return {
        "tag": c.get("tag"), "name": c.get("name"), "level": c.get("clanLevel"),
        "points": c.get("clanPoints"), "type": c.get("type"),
        "memberCount": c.get("members"), "warWins": c.get("warWins", 0),
        "warTies": c.get("warTies", 0), "warLosses": c.get("warLosses", 0),
        "warWinStreak": c.get("warWinStreak", 0),
        "warFrequency": c.get("warFrequency"), "warLogPublic": c.get("isWarLogPublic", True),
        "warLeague": (c.get("warLeague") or {}).get("name", "Unranked"),
        "requiredTH": c.get("requiredTownhallLevel"),
        "requiredTrophies": c.get("requiredTrophies"),
        "capitalHall": cap.get("capitalHallLevel"),
        "capitalLeague": (cap.get("capitalLeague") or {}).get("name", "Unranked") if isinstance(cap.get("capitalLeague"), dict) else "Unranked",
        "badge": badge200(c),
        "memberList": [conv_member(m, i + 1) for i, m in enumerate(c.get("memberList", []))]}

def conv_war_side(s):
    if not s: return None
    members = []
    for m in sorted(s.get("members", []), key=lambda x: x.get("mapPosition", 0)):
        atks = [{"stars": a.get("stars"), "pct": a.get("destructionPercentage"),
                 "order": a.get("order"), "defender": a.get("defenderTag")}
                for a in m.get("attacks", [])]
        boa = m.get("bestOpponentAttack") or {}
        members.append({"tag": m.get("tag"), "name": m.get("name"),
                        "th": m.get("townhallLevel"), "pos": m.get("mapPosition"),
                        "defended": m.get("opponentAttacks", 0), "attacks": atks,
                        "best": ({"stars": boa.get("stars"),
                                  "pct": boa.get("destructionPercentage"),
                                  "attacker": boa.get("attackerTag")}
                                 if boa else None)})
    return {"tag": s.get("tag"), "name": s.get("name"), "level": s.get("clanLevel"),
            "stars": s.get("stars"), "pct": s.get("destructionPercentage"),
            "attacks": s.get("attacks"), "badge": badge200(s), "members": members}

def conv_war(w, fetched):
    if not w or w.get("state") == "notInWar" and not w.get("clan"):
        return None
    return {"state": w.get("state"), "fetched": fetched,
            "size": w.get("teamSize"), "perMember": w.get("attacksPerMember"),
            "prepStart": w.get("preparationStartTime"), "start": w.get("startTime"),
            "end": w.get("endTime"), "us": conv_war_side(w.get("clan")),
            "them": conv_war_side(w.get("opponent"))}

def resolve_war(raw, old, now_dt, fetched):
    """War dari API, atau war lama bila fetch currentwar gagal sesaat.

    api() mengembalikan None saat HTTP error/timeout. Itu BUKAN berarti
    klan tidak war: 17 Des 2026 endpoint currentwar+warlog gagal sesaat
    dan wars={} menimpa war yang sedang berjalan (120-120 vs Союз СССР),
    jadi tab War kosong di aplikasi. Bila fetch gagal (atau respons tidak
    dikenal) dan data lama masih punya war preparation/inWar yang belum
    lewat waktu tutupnya, war lama dipertahankan apa adanya; fetch
    berikutnya yang berhasil akan memperbaruinya. Respons sah
    state=notInWar tetap berarti tidak ada war."""
    if raw and raw.get("state") in ("preparation", "inWar", "warEnded", "notInWar"):
        return conv_war(raw, fetched)
    old_war = ((old.get("wars") or {}).get(TAG)) if isinstance(old, dict) else None
    if old_war and old_war.get("state") in ("preparation", "inWar"):
        end = parse_api_dt(old_war.get("end"))
        if not end or end > now_dt:
            print("WARN currentwar gagal diambil — war lama dipertahankan: "
                  f"vs {(old_war.get('them') or {}).get('name')} "
                  f"state={old_war.get('state')} end={old_war.get('end')}",
                  file=sys.stderr)
            return old_war
    return None

def resolve_warlog(raw, old):
    """Warlog dari API, atau warlog lama bila fetch gagal sesaat
    (kegagalan yang sama pernah mengosongkan warlog jadi [])."""
    if raw:
        return conv_warlog(raw)
    old_log = ((old.get("warlog") or {}).get(TAG)) if isinstance(old, dict) else None
    if old_log:
        print("WARN warlog gagal diambil — warlog lama dipertahankan.",
              file=sys.stderr)
        return old_log
    return []

def conv_warlog(wl):
    # API memberi warlog terbaru->terlama, tapi aplikasi mengharapkan urutan
    # kronologis (terlama->terbaru) seperti data asli pembuat: renderWarLog
    # membaliknya untuk menampilkan 10 war terakhir, dan sistem strike
    # mengambil irisan terakhir daftar. Jadi daftar dibalik di sini.
    out = []
    for e in reversed((wl or {}).get("items", [])):
        us, them = e.get("clan") or {}, e.get("opponent") or {}
        res = e.get("result")
        out.append({"id": e.get("endTime"), "end": e.get("endTime"),
                    "opponent": them.get("name"), "size": e.get("teamSize"),
                    "perMember": e.get("attacksPerMember"),
                    "usStars": us.get("stars"), "usPct": us.get("destructionPercentage"),
                    "themStars": them.get("stars"), "themPct": them.get("destructionPercentage"),
                    "result": {"win": "menang", "lose": "kalah", "tie": "seri"}.get(res, res),
                    "members": [], "source": "warlog"})
    return out

def conv_raids(rs, want_current=True):
    items = (rs or {}).get("items", [])
    if not items: return None, []
    cur = items[0]
    members = [{"tag": m.get("tag"), "name": m.get("name"),
                "attacks": m.get("attacks", 0), "limit": m.get("attackLimit", 0) + m.get("bonusAttackLimit", 0),
                "looted": m.get("capitalResourcesLooted", 0)} for m in cur.get("members", [])]
    state = {"ongoing": "ongoing", "ended": "ended"}.get(cur.get("state"), cur.get("state"))
    curd = {"state": state, "start": cur.get("startTime"), "end": cur.get("endTime"),
            "totalLoot": cur.get("totalLoot"), "raidsCompleted": cur.get("raidsCompleted"),
            "totalAttacks": cur.get("totalAttacks"), "districtsDestroyed": cur.get("enemyDistrictsDestroyed"),
            "members": members}
    # Sama seperti warlog: aplikasi mengharapkan log raid kronologis
    # (terlama->terbaru); API memberi terbaru->terlama, jadi dibalik.
    log = [{"id": it.get("startTime"), "end": it.get("endTime"), "totalLoot": it.get("totalLoot"),
            "members": [{"tag": m.get("tag"), "name": m.get("name"), "attacks": m.get("attacks", 0),
                         "limit": m.get("attackLimit", 0) + m.get("bonusAttackLimit", 0),
                         "looted": m.get("capitalResourcesLooted", 0)} for m in it.get("members", [])]}
           for it in reversed(items)]
    return curd, log

# ===== Pengingat war belum serang -> notifications.json =====
# Aplikasi (FeedService) membaca notifications.json dari situs ini dan
# menampilkan item baru sebagai notifikasi Android. Item pengingat dibuat
# sekali per tahap sisa waktu (6 jam / 2 jam / 1 jam sebelum war berakhir),
# id-nya deterministik dari waktu akhir war + tahap, jadi tidak dobel
# walau fetcher jalan berkali-kali.
AMBANG_INGAT = [3600, 2 * 3600, 6 * 3600]  # detik, urut kecil -> besar

def parse_api_dt(s):
    if not s: return None
    m = re.match(r"^(\d{4})(\d{2})(\d{2})T(\d{2})(\d{2})(\d{2})", str(s))
    if m:
        y, mo, d, h, mi, se = map(int, m.groups())
        return datetime(y, mo, d, h, mi, se, tzinfo=timezone.utc)
    try:
        return datetime.fromisoformat(str(s).replace("Z", "+00:00"))
    except Exception:
        return None

def fmt_sisa(sec):
    h = int(sec // 3600); mnt = int((sec % 3600) // 60)
    return f"{h}j {mnt:02d}m" if h else f"{mnt} menit"

def war_reminder(w, is_cwl, now_dt):
    """Satu item pengingat (atau None) untuk war yang sedang berjalan."""
    if not w or w.get("state") != "inWar": return None
    end = parse_api_dt(w.get("end"))
    if not end: return None
    sisa = (end - now_dt).total_seconds()
    if sisa <= 0: return None
    ambang = next((a for a in AMBANG_INGAT if sisa <= a), None)
    if ambang is None: return None
    per = w.get("perMember") or 2
    idle = []
    for m in (w.get("us") or {}).get("members") or []:
        used = len(m.get("attacks") or [])
        if used < per: idle.append((m.get("name") or "?", used, per))
    if not idle: return None
    nama = ", ".join(f"{n} ({u}/{p})" for n, u, p in idle[:10])
    if len(idle) > 10: nama += f", +{len(idle) - 10} lagi"
    them = (w.get("them") or {}).get("name") or "lawan"
    jenis = "CWL" if is_cwl else "War"
    iid = hashlib.sha1(f"{TAG}|{w.get('end')}|{ambang}|{jenis}".encode()).hexdigest()[:12]
    return {"id": iid, "ts": int(now_dt.timestamp() * 1000), "kind": "war_start",
            "title": f"⏰ Pengingat {jenis} — BIG COMBAT",
            "body": f"Sisa {fmt_sisa(sisa)} vs {them}. Belum serang tuntas ({len(idle)}): {nama}",
            "clan": TAG, "view": "war"}

def update_notifications(new_items, now_dt):
    """Gabung item baru ke notifications.json. Hanya item milik BIG COMBAT
    yang disimpan (item klan lain dari versi lama dibuang). File hanya
    ditulis kalau isinya berubah, supaya tidak ada commit percuma."""
    path = "notifications.json"
    old_items = []
    if os.path.exists(path):
        try: old_items = json.load(open(path)).get("items", [])
        except Exception: old_items = []
    items = [it for it in old_items if it.get("clan") == TAG]
    have = {it.get("id") for it in items}
    added = 0
    for it in new_items:
        if it and it.get("id") not in have:
            items.append(it); have.add(it.get("id")); added += 1
    batas = int((now_dt - timedelta(days=7)).timestamp() * 1000)
    items = [it for it in items if (it.get("ts") or 0) >= batas]
    items.sort(key=lambda it: -(it.get("ts") or 0))
    items = items[:300]
    if items != old_items:
        json.dump({"updated": now_dt.isoformat(), "items": items},
                  open(path, "w"), ensure_ascii=False, indent=1)
    return added


def weekly_top_donors(history, members, now_dt):
    """Donatur teratas minggu berjalan (Senin 00.00 WIB s/d sekarang).

    Kenaikan donasi antar-snapshot dijumlahkan, jadi reset season di tengah
    minggu tetap terhitung. Member baru dihitung sejak pertama terlihat;
    yang sudah keluar tidak ditampilkan."""
    wib = timezone(timedelta(hours=7))
    now_wib = now_dt.astimezone(wib)
    monday = (now_wib - timedelta(days=now_wib.weekday())).replace(
        hour=0, minute=0, second=0, microsecond=0)
    snaps = []
    for e in history or []:
        try:
            ts = datetime.fromisoformat(str(e.get("ts")).replace("Z", "+00:00"))
        except Exception:
            continue
        if ts.tzinfo is None:
            ts = ts.replace(tzinfo=timezone.utc)
        snaps.append((ts, e.get("members_snapshot") or []))
    snaps.sort(key=lambda x: x[0])
    if not snaps:
        return []
    base_idx = 0
    for i, (ts, _) in enumerate(snaps):
        if ts <= monday:
            base_idx = i
    acc = {}  # tag -> [total, prev]
    for _, ms in snaps[base_idx:]:
        for m in ms:
            if isinstance(m, dict):
                tag, don = m.get("tag"), m.get("donations") or 0
            else:
                tag, don = m[0], m[3] or 0
            if tag not in acc:
                acc[tag] = [0, don]
            else:
                acc[tag][0] += don - acc[tag][1] if don >= acc[tag][1] else don
                acc[tag][1] = don
    rows = [[m["name"], acc.get(m["tag"], [0])[0]] for m in members]
    return sorted([r for r in rows if r[1] > 0], key=lambda r: -r[1])[:10]

# ===== Statistik season + Hall of Fame -> key "season" di data.json =====
# Per member per season: bintang war (reguler + CWL) dan donasi.
# Arsip disimpan DI DALAM data.json supaya workflow yang ada (commit
# data.json/players.json/notifications.json) tidak perlu diubah: fetcher
# membaca arsip dari data.json checkout, memperbaruinya, menulis ulang.
# Bintang war dicatat sekali per war (id = jenis + waktu akhir war).
# War yang sedang berjalan disimpan sebagai "pending" dan diperbarui tiap
# run; begitu war berakhir (state warEnded) atau tergantikan war baru,
# snapshot pending terakhir diarsipkan — jadi war tidak hilang walau klan
# langsung mencari war berikutnya sebelum fetcher sempat melihat warEnded.
# Pergantian season dideteksi dari reset donasi: kalau mayoritas member
# yang donasi arsipnya besar tiba-tiba turun drastis, season lama ditutup
# ke Hall of Fame (angka arsip = nilai terakhir sebelum reset) dan season
# baru dimulai.
BULAN_ID = ["Januari", "Februari", "Maret", "April", "Mei", "Juni", "Juli",
            "Agustus", "September", "Oktober", "November", "Desember"]

def season_label(sid):
    try:
        y, m = sid.split("-")
        return f"{BULAN_ID[int(m) - 1]} {y}"
    except Exception:
        return sid

def new_season(now_dt, after_rollover=False):
    y, m = now_dt.year, now_dt.month
    # Season CoC berganti di akhir bulan; season baru yang mulai setelah
    # tanggal 20 adalah season bulan berikutnya (mis. reset 28 Des ->
    # season Januari).
    if after_rollover and now_dt.day >= 20:
        m += 1
        if m > 12:
            m, y = 1, y + 1
    sid = f"{y}-{m:02d}"
    return {"id": sid, "label": season_label(sid),
            "startedAt": now_dt.isoformat(), "wars": [], "pending": {},
            "players": {}}

def war_snapshot(w, kind):
    us = (w or {}).get("us") or {}
    members = []
    for m in us.get("members") or []:
        atks = m.get("attacks") or []
        members.append({"tag": m.get("tag"), "name": m.get("name"),
                        "th": m.get("th"),
                        "stars": sum(a.get("stars") or 0 for a in atks),
                        "attacks": len(atks)})
    return {"id": f"{kind}|{w.get('end')}", "kind": kind, "end": w.get("end"),
            "opponent": ((w.get("them") or {}).get("name")),
            "members": members}

def archive_war(cur, snap):
    if not snap or snap["id"] in cur["wars"]:
        return False
    cur["wars"].append(snap["id"])
    for m in snap["members"]:
        if not m.get("tag"):
            continue
        p = cur["players"].setdefault(m["tag"], {
            "name": m.get("name"), "th": m.get("th"), "warStars": 0,
            "warAttacks": 0, "wars": 0, "cwlStars": 0,
            "donations": 0, "received": 0, "inClan": True})
        p["warStars"] = p.get("warStars", 0) + m["stars"]
        p["warAttacks"] = p.get("warAttacks", 0) + m["attacks"]
        p["wars"] = p.get("wars", 0) + 1
        if snap["kind"] == "cwl":
            p["cwlStars"] = p.get("cwlStars", 0) + m["stars"]
        if m.get("name"):
            p["name"] = m["name"]
        if m.get("th"):
            p["th"] = m["th"]
    return True

def update_season(old, clan, war, cwl, now_dt):
    season = old.get("season") if isinstance(old.get("season"), dict) else {}
    cur = season.get("current") if isinstance(season.get("current"), dict) else None
    hof = season.get("hallOfFame") if isinstance(season.get("hallOfFame"), list) else []
    if not cur:
        cur = new_season(now_dt)
    cur.setdefault("wars", [])
    cur.setdefault("pending", {})
    cur.setdefault("players", {})

    # Deteksi reset donasi (pergantian season).
    members = clan.get("memberList") or []
    common = [m for m in members
              if (cur["players"].get(m["tag"]) or {}).get("donations", 0) >= 200]
    dropped = [m for m in common
               if m["donations"] < cur["players"][m["tag"]]["donations"] * 0.3]
    if len(common) >= 8 and len(dropped) >= max(5, len(common) * 0.6):
        closed = {k: cur[k] for k in ("id", "label", "startedAt", "wars", "players")}
        closed["closedAt"] = now_dt.isoformat()
        if not any(h.get("id") == closed["id"] for h in hof):
            hof.append(closed)
        cur = new_season(now_dt, after_rollover=True)
        print(f"Season {closed['label']} ditutup ke Hall of Fame; "
              f"season {cur['label']} dimulai.")

    # Catat war reguler + CWL.
    candidates = [("war", war)]
    for cw in ((cwl or {}).get("wars") or {}).values():
        candidates.append(("cwl", cw))
    seen_keys = set()
    for kind, w in candidates:
        if not w or not w.get("us") or not w.get("end"):
            continue
        snap = war_snapshot(w, kind)
        key = "war" if kind == "war" else snap["id"]
        seen_keys.add(key)
        state = w.get("state")
        if state == "warEnded":
            if archive_war(cur, snap):
                print(f"Bintang {kind} diarsipkan: vs {snap['opponent']}")
            cur["pending"].pop(key, None)
        elif state == "inWar":
            cur["pending"][key] = snap
        elif state == "preparation" and kind == "war":
            prev = cur["pending"].get("war")
            if prev and prev["id"] != snap["id"]:
                end = parse_api_dt(prev.get("end"))
                if end and end < now_dt:
                    if archive_war(cur, prev):
                        print(f"Bintang war diarsipkan (pending): vs {prev.get('opponent')}")
                    cur["pending"].pop("war", None)
    # Pending yang sudah tidak muncul lagi dan waktunya lewat -> arsipkan
    # snapshot terakhirnya (mis. CWL selesai / war tergantikan).
    for key in list(cur["pending"]):
        if key in seen_keys:
            continue
        prev = cur["pending"][key]
        end = parse_api_dt(prev.get("end"))
        if end and end < now_dt:
            if archive_war(cur, prev):
                print(f"Bintang {prev['kind']} diarsipkan (pending): vs {prev.get('opponent')}")
            cur["pending"].pop(key, None)

    # Donasi/nama/TH terbaru per member; member yang keluar tetap di arsip.
    in_clan = set()
    for m in members:
        in_clan.add(m["tag"])
        p = cur["players"].setdefault(m["tag"], {
            "name": m["name"], "th": m["th"], "warStars": 0, "warAttacks": 0,
            "wars": 0, "cwlStars": 0, "donations": 0, "received": 0,
            "inClan": True})
        p["name"] = m["name"]
        p["th"] = m["th"]
        p["donations"] = m["donations"]
        p["received"] = m["received"]
        p["inClan"] = True
    for tag, p in cur["players"].items():
        if tag not in in_clan:
            p["inClan"] = False
    return {"current": cur, "hallOfFame": hof[-24:]}


# ===== Serangan Hangus -> key "hangus" di data.json =====
# Arsip war selesai: siapa yang 0 serangan dan siapa yang cuma 1 serangan
# (war reguler 2x, CWL 1x), plus roster untuk hitung hangus beruntun.
# Pola sama seperti Statistik Season: war berjalan disimpan "pending",
# diarsipkan saat warEnded atau tergantikan war baru. Mulai tercatat
# sejak fitur dipasang; simpan 30 war terakhir.
def hangus_snapshot(w, kind):
    us = (w or {}).get("us") or {}
    per = w.get("perMember") or (1 if kind == "cwl" else 2)
    zero, one, roster = [], [], []
    for m in us.get("members") or []:
        if not m.get("tag"):
            continue
        roster.append(m["tag"])
        used = len(m.get("attacks") or [])
        row = {"tag": m["tag"], "name": m.get("name"),
               "th": m.get("th"), "pos": m.get("pos")}
        if used == 0:
            zero.append(row)
        elif used < per:
            one.append(row)
    return {"id": f"{kind}|{w.get('end')}", "kind": kind, "end": w.get("end"),
            "opponent": ((w.get("them") or {}).get("name")),
            "usStars": us.get("stars"),
            "themStars": ((w.get("them") or {}).get("stars")),
            "size": w.get("size"), "perMember": per,
            "zero": zero, "one": one, "roster": roster}

def update_hangus(old, war, cwl, now_dt):
    hangus = old.get("hangus") if isinstance(old.get("hangus"), dict) else {}
    wars = hangus.get("wars") if isinstance(hangus.get("wars"), list) else []
    pending = hangus.get("pending") if isinstance(hangus.get("pending"), dict) else {}
    started = hangus.get("startedAt") or now_dt.isoformat()
    have = {w.get("id") for w in wars}

    def archive(snap):
        if snap and snap["id"] not in have:
            wars.append(snap)
            have.add(snap["id"])
            print(f"Serangan hangus diarsipkan: vs {snap.get('opponent')} "
                  f"(0x:{len(snap['zero'])} 1x:{len(snap['one'])})")

    candidates = [("war", war)]
    for cw in ((cwl or {}).get("wars") or {}).values():
        candidates.append(("cwl", cw))
    seen_keys = set()
    for kind, w in candidates:
        if not w or not w.get("us") or not w.get("end"):
            continue
        snap = hangus_snapshot(w, kind)
        key = "war" if kind == "war" else snap["id"]
        seen_keys.add(key)
        state = w.get("state")
        if state == "warEnded":
            archive(snap)
            pending.pop(key, None)
        elif state == "inWar":
            pending[key] = snap
        elif state == "preparation" and kind == "war":
            prev = pending.get("war")
            if prev and prev["id"] != snap["id"]:
                end = parse_api_dt(prev.get("end"))
                if end and end < now_dt:
                    archive(prev)
                    pending.pop("war", None)
    for key in list(pending):
        if key in seen_keys:
            continue
        prev = pending[key]
        end = parse_api_dt(prev.get("end"))
        if end and end < now_dt:
            archive(prev)
            pending.pop(key, None)
    wars.sort(key=lambda w: w.get("end") or "")
    return {"startedAt": started, "wars": wars[-30:], "pending": pending}

def conv_player(p):
    heroes, bbheroes = [], []
    for it in p.get("heroes", []):
        eq = [[e.get("name"), e.get("level"), e.get("maxLevel")] for e in it.get("equipment", [])]
        row = {"n": it.get("name"), "l": it.get("level"), "m": it.get("maxLevel"), "eq": eq}
        (bbheroes if it.get("village") == "builderBase" else heroes).append(row)
    def lst(key):
        return [{"n": t.get("name"), "l": t.get("level"), "m": t.get("maxLevel")}
                for t in p.get(key, []) if t.get("village") == "home"]
    league = p.get("league") or {}
    tier = p.get("leagueTier") or {}
    ls = p.get("legendStatistics") or {}
    return {"tag": p.get("tag"), "name": p.get("name"), "th": p.get("townHallLevel"),
            "thWeapon": p.get("townHallWeaponLevel"), "xp": p.get("expLevel"),
            "trophies": p.get("trophies"), "best": p.get("bestTrophies"),
            "warStars": p.get("warStars"), "atkWins": p.get("attackWins"),
            "defWins": p.get("defenseWins"), "role": p.get("role"),
            "warPref": p.get("warPreference"), "donations": p.get("donations"),
            "received": p.get("donationsReceived"), "capital": p.get("clanCapitalContributions"),
            "league": league.get("name", "Unranked"),
            "leagueIcon": (league.get("iconUrls") or {}).get("small", ""),
            "leagueTier": tier.get("name", ""),
            "leagueTierIcon": (tier.get("iconUrls") or {}).get("small", ""),
            "clan": {"tag": (p.get("clan") or {}).get("tag"), "name": (p.get("clan") or {}).get("name"),
                     "level": (p.get("clan") or {}).get("clanLevel")},
            "bbHall": p.get("builderHallLevel"), "bbTrophies": p.get("builderBaseTrophies"),
            "bbBest": p.get("bestBuilderBaseTrophies"),
            "heroes": heroes, "bbHeroes": bbheroes,
            "troops": lst("troops"), "spells": lst("spells"), "siege": [], "pets": [],
            "super": [t.get("name") for t in p.get("troops", []) if t.get("superTroopIsActive")],
            "ach": {}, "eqAll": [], "achAll": p.get("achievements", []),
            "labels": [l.get("name") for l in p.get("labels", [])],
            "legend": ls}

def main():
    if not TOKEN:
        print("ERROR: env COC_TOKEN kosong — isi GitHub Secret dulu.", file=sys.stderr); sys.exit(1)
    now = datetime.now(timezone.utc).isoformat()
    clan_raw = api(f"/clans/{enc(TAG)}")
    if not clan_raw:
        print("ERROR: gagal ambil data klan, data lama tidak diubah.", file=sys.stderr); sys.exit(1)
    clan = conv_clan(clan_raw)

    old = {}
    if os.path.exists("data.json"):
        try: old = json.load(open("data.json"))
        except Exception: old = {}

    now_dt = datetime.now(timezone.utc)
    war = resolve_war(api(f"/clans/{enc(TAG)}/currentwar"), old, now_dt, now)
    warlog = resolve_warlog(api(f"/clans/{enc(TAG)}/warlog"), old)
    raid, raidlog = conv_raids(api(f"/clans/{enc(TAG)}/capitalraidseasons?limit=4"))

    # CWL (awal bulan): grup liga + war tiap ronde
    cwl = {}
    lg = api(f"/clans/{enc(TAG)}/currentwar/leaguegroup")
    if lg:
        rounds = []
        for r in lg.get("rounds", []):
            wt = [t for t in r.get("warTags", []) if t != "#000000000"]
            rounds.append(wt)
            for t in wt:
                w = api(f"/clanwarleagues/wars/{enc(t)}")
                cw = conv_war(w, now)
                if cw and (cw["us"] and cw["us"]["tag"] == TAG or cw["them"] and cw["them"]["tag"] == TAG):
                    if cw["us"] and cw["us"]["tag"] != TAG:
                        cw["us"], cw["them"] = cw["them"], cw["us"]
                    cwl.setdefault("wars", {})[t] = cw
        cwl.update({"season": lg.get("season"), "state": lg.get("state"),
                    "fetched": now,
                    "clans": [{"tag": c.get("tag"), "name": c.get("name"), "level": c.get("clanLevel")}
                              for c in lg.get("clans", [])],
                    "rounds": rounds})

    # Pengingat war/CWL belum serang -> notifications.json.
    # Sengaja SEBELUM cek "tidak ada perubahan material" di bawah: pengingat
    # ini tergantung waktu berjalan, bukan perubahan data, dan commit-nya
    # ditangani langkah git di workflow walau data.json tidak berubah.
    calon = [war_reminder(war, False, now_dt)]
    for cw in (cwl.get("wars") or {}).values():
        calon.append(war_reminder(cw, True, now_dt))
    n_ing = update_notifications(calon, now_dt)
    if n_ing: print(f"Pengingat war baru: {n_ing} item ditambahkan ke notifications.json")

    # Riwayat + perubahan (JOIN/LEFT/DON) dari snapshot sebelumnya
    history = old.get("history", []) if isinstance(old.get("history"), list) else []
    old_members = {}
    old_clan = (old.get("clans") or {}).get(TAG) or {}
    for m in old_clan.get("memberList", []): old_members[m["tag"]] = m
    changes = list(((old.get("meta") or {}).get(TAG) or {}).get("changes", []))
    new_tags = {m["tag"] for m in clan["memberList"]}
    for m in clan["memberList"]:
        o = old_members.get(m["tag"])
        if not o and old_members:
            changes.append({"ts": now, "text": f"JOIN: {m['name']} ({m['tag'][1:]})"})
        elif o and m["donations"] != o.get("donations"):
            changes.append({"ts": now, "text": f"DON: {m['name']} {o.get('donations')} -> {m['donations']} (+{m['donations']-o.get('donations',0)})"})
        elif o and m["role"] != o.get("role"):
            changes.append({"ts": now, "text": f"ROLE: {m['name']} {o.get('role')} -> {m['role']}"})
    for t, o in old_members.items():
        if t not in new_tags:
            changes.append({"ts": now, "text": f"LEFT: {o['name']} ({t[1:]})"})
    changes = changes[-300:]
    # Snapshot ringkas [tag, nama, th, donasi, terima, trofi] — hanya field yang
    # dipakai Log Member/Donasi Mingguan/Proyeksi Liga (data.json jauh lebih kecil).
    snap = [[m["tag"], m["name"], m["th"], m["donations"], m["received"], m["trophies"]]
            for m in clan["memberList"]]
    # Normalkan snapshot lama (format objek) ke format ringkas yang sama.
    for e in history:
        ms = e.get("members_snapshot") or []
        if ms and isinstance(ms[0], dict):
            e["members_snapshot"] = [[m.get("tag"), m.get("name"), m.get("th"),
                                      m.get("donations"), m.get("received"), m.get("trophies")] for m in ms]
        e.pop("clanName", None)
    # Snapshot riwayat maksimal 1x per jam (biar repo hemat & grafik tren tetap jalan)
    hist_due = True
    if history:
        try:
            last = datetime.fromisoformat(str(history[-1].get("ts")).replace("Z", "+00:00"))
            hist_due = (datetime.now(timezone.utc) - last).total_seconds() >= 55 * 60
        except Exception:
            hist_due = True
    if hist_due:
        history.append({"ts": now, "clanTag": TAG,
                        "memberCount": clan["memberCount"], "points": clan["points"],
                        "members_snapshot": snap})
    history = history[-200:]
    weekly_top = weekly_top_donors(history, clan["memberList"], now_dt)

    season = update_season(old, clan, war, cwl, now_dt)
    hangus = update_hangus(old, war, cwl, now_dt)

    data = {"generated": now, "clans": {TAG: clan},
            "wars": {TAG: war} if war else {},
            "raids": {TAG: raid} if raid else {},
            "cwl": {TAG: cwl} if cwl else {},
            "legend": {TAG: {}}, "warlog": {TAG: warlog}, "raidlog": {TAG: raidlog},
            "games": {},
            "meta": {TAG: {"diffs": [], "weekly_top": weekly_top,
                           "changes": changes, "warlogTried": True}},
            "history": history, "historySpanHours": {TAG: 168},
            "season": season, "hangus": hangus,
            "rules": old.get("rules") or {"minDonations": 1, "warnMissed": 2, "kickMissed": 3,
                     "minWarsPromote": 2, "strikeWarn": 2, "strikeKick": 4, "strikeWars": 10,
                     "strikeRaids": 4, "gamesCap": 4000, "gamesMin": 500},
            "activity": {TAG: [0] * 24}}
    players = {}
    for m in clan["memberList"]:
        p = api(f"/players/{enc(m['tag'])}")
        if p: players[m["tag"]] = conv_player(p)
    players_wrap = {"generated": now, "players": players}

    # Hemat repo: kalau tidak ada perubahan material (abaikan stempel waktu
    # 'generated'/'fetched'), file TIDAK ditulis ulang -> tidak ada commit baru
    # -> GitHub Pages tidak perlu publish ulang.
    def canon(o):
        if isinstance(o, dict):
            return {k: canon(v) for k, v in o.items() if k not in ("generated", "fetched")}
        if isinstance(o, list):
            return [canon(v) for v in o]
        return o
    old_players = {}
    if os.path.exists("players.json"):
        try: old_players = json.load(open("players.json"))
        except Exception: old_players = {}
    if old and canon(data) == canon(old) and canon(players_wrap) == canon(old_players):
        print("Tidak ada perubahan material — file tidak ditulis ulang.")
        return

    json.dump(data, open("data.json", "w"), ensure_ascii=False, indent=1)
    json.dump(players_wrap, open("players.json", "w"), ensure_ascii=False, indent=1)
    print(f"OK: {clan['name']} anggota={clan['memberCount']} war={war['state'] if war else '-'} "
          f"pemain={len(players)} warlog={len(warlog)}")

if __name__ == "__main__":
    main()
