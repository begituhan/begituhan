/* Serangan Hangus BIG COMBAT.
   War berjalan dibaca langsung dari data.json (wars), riwayat war selesai
   dari arsip fetcher key "hangus" (mulai tercatat sejak fitur dipasang
   17 Des 2026, war vs Союз СССР jadi catatan pertama). Ketuk nama untuk
   membuka profil player di game. */
(function () {
  'use strict';
  var TAG = '#LJVCL2R2';

  function $(id) { return document.getElementById(id); }
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"]/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c];
    });
  }
  function profileUrl(tag) {
    return 'https://link.clashofclans.com/id?action=OpenPlayerProfile&tag=' +
      encodeURIComponent(tag || '');
  }
  function fmtEnd(v) {
    if (!v) return '-';
    var s = String(v);
    var m = s.match(/^(\d{4})(\d{2})(\d{2})T(\d{2})(\d{2})(\d{2})/);
    if (m) s = m[1] + '-' + m[2] + '-' + m[3] + 'T' + m[4] + ':' + m[5] + ':' + m[6] + 'Z';
    var d = new Date(s);
    if (isNaN(d)) return s;
    return d.toLocaleString('id-ID', { timeZone: 'Asia/Jakarta', day: '2-digit',
      month: 'short', hour: '2-digit', minute: '2-digit', hour12: false }) + ' WIB';
  }

  var css = document.createElement('style');
  css.textContent =
    '.hg-head{background:var(--raised,#1c1c22);border-radius:12px;padding:12px 14px;margin-bottom:12px}' +
    '.hg-score{color:#e8b93e;font-weight:700}' +
    '.hg-stats{display:flex;gap:10px;margin-bottom:14px}' +
    '.hg-stat{flex:1;background:var(--raised,#1c1c22);border-radius:12px;padding:10px 6px;text-align:center}' +
    '.hg-stat b{display:block;font-size:1.5rem;line-height:1.1}' +
    '.hg-stat span{font-size:.78rem;color:var(--mut,#9a9aa5)}' +
    '.hg-red{color:#f0616d}.hg-org{color:#f0a44a}.hg-grn{color:#4ecb71}' +
    '.hg-h{display:flex;justify-content:space-between;align-items:baseline;margin:14px 0 8px;font-weight:700}' +
    '.hg-row{display:flex;align-items:center;gap:10px;background:var(--raised,#1c1c22);' +
    'border-radius:10px;padding:10px 12px;margin-bottom:6px;color:inherit;text-decoration:none;min-height:24px}' +
    '.hg-dot{width:14px;height:14px;border-radius:50%;flex:none}' +
    '.hg-name{font-weight:600;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}' +
    '.hg-th{margin-left:auto;color:var(--mut,#9a9aa5);font-size:.85rem;flex:none}' +
    '.hg-note{background:rgba(232,185,62,.12);border:1px solid rgba(232,185,62,.45);' +
    'border-radius:12px;padding:12px 14px;margin-top:14px}' +
    '.hg-note b{color:#e8b93e}' +
    '.hg-badge{background:#f0616d;color:#fff;border-radius:999px;padding:1px 8px;' +
    'font-size:.72rem;font-weight:700;flex:none}' +
    '.hg-empty{color:var(--mut,#9a9aa5)}';
  document.head.appendChild(css);

  function rowHtml(m, dotClass, extra) {
    return '<a class="hg-row" href="' + esc(profileUrl(m.tag)) +
      '" target="_blank" rel="noopener"><span class="hg-dot" style="background:' +
      (dotClass === 'red' ? '#f0616d' : '#f0a44a') + '"></span>' +
      '<span class="hg-name">' + esc(m.name || m.tag) + '</span>' + (extra || '') +
      '<span class="hg-th">#' + esc(m.pos == null ? '-' : m.pos) +
      ' · TH' + esc(m.th == null ? '-' : m.th) + '</span></a>';
  }

  function listHtml(title, list, dotClass, countClass) {
    var h = '<div class="hg-h"><span>' + esc(title) + '</span>' +
      '<span class="' + countClass + '">' + list.length + ' orang</span></div>';
    if (!list.length) return h + '<p class="hg-empty">Tidak ada. Mantap!</p>';
    return h + list.map(function (m) { return rowHtml(m, dotClass); }).join('');
  }

  /* Riwayat: hitung hangus beruntun per member dari war arsip terbaru
     mundur; war yang membernya tidak ikut roster dilewati. */
  function repeatHtml(wars) {
    if (!wars.length) {
      return '<div class="hg-note"><b>Riwayat per member</b><br>' +
        'Mulai tercatat sejak fitur dipasang — yang 2–3 war berturut-turut ' +
        'hangus akan ditandai di sini.</div>';
    }
    var info = {};
    wars.forEach(function (w) {
      (w.zero || []).concat(w.one || []).forEach(function (m) {
        if (!m.tag) return;
        var p = info[m.tag] || (info[m.tag] =
          { tag: m.tag, name: m.name, th: m.th, pos: m.pos, total: 0, streak: 0, alive: true });
        p.name = m.name; p.th = m.th; p.pos = m.pos; p.total++;
      });
    });
    // streak: jalan dari war terbaru ke lama
    var ordered = wars.slice().reverse();
    Object.keys(info).forEach(function (tag) {
      var p = info[tag], streak = 0;
      for (var i = 0; i < ordered.length; i++) {
        var w = ordered[i];
        if ((w.roster || []).indexOf(tag) === -1) continue;
        var hangus = (w.zero || []).concat(w.one || [])
          .some(function (m) { return m.tag === tag; });
        if (hangus) streak++; else break;
      }
      p.streak = streak;
    });
    var rows = Object.keys(info).map(function (t) { return info[t]; })
      .filter(function (p) { return p.total >= 2 || p.streak >= 2; })
      .sort(function (a, b) { return b.streak - a.streak || b.total - a.total; });
    var h = '<div class="hg-h"><span>Riwayat per member</span>' +
      '<span class="hg-empty">' + wars.length + ' war tercatat</span></div>';
    if (!rows.length) {
      return h + '<p class="hg-empty">Belum ada yang hangus 2x atau lebih.</p>';
    }
    return h + rows.map(function (p) {
      var badge = p.streak >= 2
        ? '<span class="hg-badge">' + p.streak + 'x beruntun</span>' : '';
      return rowHtml(p, 'red', badge +
        '<span class="hg-th" style="margin-left:8px">total ' + p.total + 'x</span>');
    }).join('');
  }

  function historyHtml(wars) {
    if (!wars.length) return '';
    var h = '<div class="hg-h"><span>War selesai tercatat</span></div>';
    return h + wars.slice().reverse().slice(0, 10).map(function (w) {
      var total = (w.zero || []).length * (w.perMember || 2) + (w.one || []).length;
      return '<div class="hg-row" style="cursor:default"><span class="hg-name">' +
        (w.kind === 'cwl' ? 'CWL' : 'War') + ' vs ' + esc(w.opponent || 'lawan') +
        ' · ' + esc(w.usStars == null ? '-' : w.usStars) + '★-' +
        esc(w.themStars == null ? '-' : w.themStars) + '★</span>' +
        '<span class="hg-th">' + fmtEnd(w.end) + ' · hangus ' + total + '</span></div>';
    }).join('');
  }

  function render(d) {
    var box = $('hangusBox');
    if (!box) return;
    var war = d && d.wars && d.wars[TAG];
    var wars = (d && d.hangus && d.hangus.wars) || [];
    var h = '';

    if (war && war.us && war.state !== 'notInWar') {
      var per = war.perMember || 2;
      var members = war.us.members || [];
      var zero = members.filter(function (m) { return !(m.attacks || []).length; });
      var one = per > 1
        ? members.filter(function (m) { return (m.attacks || []).length === 1; }) : [];
      var sisa = members.reduce(function (s, m) {
        return s + Math.max(0, per - (m.attacks || []).length);
      }, 0);
      var ended = war.state === 'warEnded';
      h += '<div class="hg-head"><b>' + (ended ? 'War terakhir' : 'War berjalan') +
        ' vs ' + esc((war.them || {}).name || 'lawan') + '</b><br>' +
        '<span class="hg-score">Skor ' + (ended ? 'akhir' : 'sementara') + ' ' +
        esc(war.us.stars == null ? '-' : war.us.stars) + '★ - ' +
        esc((war.them || {}).stars == null ? '-' : war.them.stars) + '★</span><br>' +
        '<span class="hg-empty">' + (ended ? 'Selesai ' : 'Tutup ') + fmtEnd(war.end) +
        ' · data ' + fmtEnd(d.generated) + '</span></div>';
      h += '<div class="hg-stats">' +
        '<div class="hg-stat"><b class="hg-red">' + zero.length + '</b><span>belum attack</span></div>' +
        '<div class="hg-stat"><b class="hg-org">' + one.length + '</b><span>baru 1 serangan</span></div>' +
        '<div class="hg-stat"><b class="hg-grn">' + sisa + '</b><span>' +
        (ended ? 'serangan hangus' : 'sisa serangan kita') + '</span></div></div>';
      h += listHtml(ended ? 'Tidak attack sama sekali' : 'Belum attack sama sekali',
        zero, 'red', 'hg-red');
      if (per > 1) {
        h += listHtml(ended ? 'Cuma 1 serangan' : 'Baru 1 serangan', one, 'org', 'hg-org');
      }
      h += '<p class="hg-empty">Ketuk nama untuk membuka profil di game.</p>';
    } else {
      h += '<p class="hg-empty">Tidak ada war berjalan.</p>';
    }

    h += repeatHtml(wars);
    h += historyHtml(wars);
    box.innerHTML = h;
  }

  function load() {
    fetch('data.json', { cache: 'no-store' })
      .then(function (r) { return r.json(); })
      .then(render)
      .catch(function () {
        var box = $('hangusBox');
        if (box) box.innerHTML = '<p class="hg-empty">Data belum bisa dimuat.</p>';
      });
  }
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', load);
  } else load();
})();
