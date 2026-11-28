#!/usr/bin/env python3
"""Penarik data BIG COMBAT (#LJVCL2R2) -> data.json + players.json untuk Dashboard Clan.
Jalan di GitHub Actions. Token dibaca dari env COC_TOKEN (GitHub Secret).
Semua request lewat proxy RoyaleAPI (cocproxy.royaleapi.dev) karena API key
Supercell dikunci IP; IP proxy yang di-whitelist saat bikin key: 45.79.218.79
Hanya pakai library standar Python."""
import json, os, sys, urllib.request, urllib.error
from datetime import datetime, timezone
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
    return {
        "tag": m.get("tag"), "name": m.get("name"), "role": m.get("role"),
        "th": m.get("townHallLevel"), "trophies": m.get("trophies", 0),
        "donations": m.get("donations", 0), "received": m.get("donationsReceived", 0),
        "rank": rank, "capitalContributions": m.get("clanCapitalContributions", 0),
        "league": league.get("name", "Unranked"),
        "leagueIcon": (league.get("iconUrls") or {}).get("small", "")}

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
                 "order": a.get("order")} for a in m.get("attacks", [])]
        members.append({"tag": m.get("tag"), "name": m.get("name"),
                        "th": m.get("townhallLevel"), "pos": m.get("mapPosition"),
                        "defended": m.get("opponentAttacks", 0), "attacks": atks})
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

def conv_warlog(wl):
    out = []
    for e in (wl or {}).get("items", []):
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
    log = [{"id": it.get("startTime"), "end": it.get("endTime"), "totalLoot": it.get("totalLoot"),
            "members": [{"tag": m.get("tag"), "name": m.get("name"), "attacks": m.get("attacks", 0),
                         "limit": m.get("attackLimit", 0) + m.get("bonusAttackLimit", 0),
                         "looted": m.get("capitalResourcesLooted", 0)} for m in it.get("members", [])]}
           for it in items]
    return curd, log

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

    war = conv_war(api(f"/clans/{enc(TAG)}/currentwar"), now)
    warlog = conv_warlog(api(f"/clans/{enc(TAG)}/warlog"))
    raid, raidlog = conv_raids(api(f"/clans/{enc(TAG)}/capitalraidseasons?limit=4"))

    # CWL (awal bulan): grup liga + war tiap ronde
    cwl = {}
    lg = api(f"/clans/{enc(TAG)}/leaguegroup")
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
    snap = [{"tag": m["tag"], "name": m["name"], "role": m["role"], "th": m["th"],
             "trophies": m["trophies"], "donations": m["donations"],
             "received": m["received"], "rank": m["rank"],
             "capitalContributions": m["capitalContributions"]} for m in clan["memberList"]]
    # Snapshot riwayat maksimal 1x per jam (biar repo hemat & grafik tren tetap jalan)
    hist_due = True
    if history:
        try:
            last = datetime.fromisoformat(str(history[-1].get("ts")).replace("Z", "+00:00"))
            hist_due = (datetime.now(timezone.utc) - last).total_seconds() >= 55 * 60
        except Exception:
            hist_due = True
    if hist_due:
        history.append({"ts": now, "clanTag": TAG, "clanName": clan["name"],
                        "memberCount": clan["memberCount"], "points": clan["points"],
                        "members_snapshot": snap})
    history = history[-200:]
    weekly_top = [[m["name"], m["donations"]] for m in
                  sorted(clan["memberList"], key=lambda x: -x["donations"]) if m["donations"] > 0][:10]

    data = {"generated": now, "clans": {TAG: clan},
            "wars": {TAG: war} if war else {},
            "raids": {TAG: raid} if raid else {},
            "cwl": {TAG: cwl} if cwl else {},
            "legend": {TAG: {}}, "warlog": {TAG: warlog}, "raidlog": {TAG: raidlog},
            "games": {},
            "meta": {TAG: {"diffs": [], "weekly_top": weekly_top,
                           "changes": changes, "warlogTried": True}},
            "history": history, "historySpanHours": {TAG: 168},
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
