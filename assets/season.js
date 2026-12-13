/* Statistik Season + Hall of Fame BIG COMBAT.
   Data dari data.json key "season" (arsip fetcher: bintang war reguler+CWL
   dan donasi per member per season). Kalau arsip belum ada (fetcher belum
   jalan dengan versi baru), tampilkan donasi live dari memberList dan
   bintang war 0. Kartu pemenang dirender canvas 1080x1350 gaya simple:
   latar gelap, bingkai emas tipis, PNG TH, shield Lv18. */
(function () {
  'use strict';
  var TAG = '#LJVCL2R2';
  var state = { data: null, seasonId: 'current', sortKey: 'mvp', sortDir: -1 };
  var BULAN = ['Januari','Februari','Maret','April','Mei','Juni','Juli',
               'Agustus','September','Oktober','November','Desember'];

  function $(id) { return document.getElementById(id); }
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function fmt(n) { return Number(n || 0).toLocaleString('id-ID'); }
  function profileUrl(tag) {
    return 'https://link.clashofclans.com/id?action=OpenPlayerProfile&tag=' +
      encodeURIComponent(tag || '');
  }

  function seasons() {
    var d = state.data || {};
    var s = d.season || {};
    var list = [];
    if (s.current) list.push({ id: 'current', cur: true, s: s.current });
    (s.hallOfFame || []).slice().reverse().forEach(function (h) {
      list.push({ id: h.id, cur: false, s: h });
    });
    if (!list.length) {
      var now = new Date();
      list.push({ id: 'current', cur: true, s: {
        id: now.getFullYear() + '-' + String(now.getMonth() + 1).padStart(2, '0'),
        label: BULAN[now.getMonth()] + ' ' + now.getFullYear(),
        wars: [], players: {} } });
    }
    return list;
  }
  function activeSeason() {
    var list = seasons();
    for (var i = 0; i < list.length; i++) if (list[i].id === state.seasonId) return list[i];
    return list[0];
  }

  /* Gabung arsip season dengan memberList live (untuk season berjalan):
     donasi/nama/TH selalu dari data live, bintang war dari arsip. */
  function rows() {
    var act = activeSeason();
    var players = (act.s && act.s.players) || {};
    var byTag = {};
    Object.keys(players).forEach(function (tag) {
      var p = players[tag];
      byTag[tag] = { tag: tag, name: p.name || tag, th: p.th,
        warStars: p.warStars || 0, warAttacks: p.warAttacks || 0,
        wars: p.wars || 0, cwlStars: p.cwlStars || 0,
        donations: p.donations || 0, received: p.received || 0,
        inClan: p.inClan !== false };
    });
    if (act.cur) {
      var clan = state.data && state.data.clans && state.data.clans[TAG];
      ((clan && clan.memberList) || []).forEach(function (m) {
        var r = byTag[m.tag] || (byTag[m.tag] = { tag: m.tag, warStars: 0,
          warAttacks: 0, wars: 0, cwlStars: 0 });
        r.name = m.name; r.th = m.th;
        r.donations = m.donations || 0; r.received = m.received || 0;
        r.inClan = true;
      });
    }
    var list = Object.keys(byTag).map(function (t) { return byTag[t]; });
    var maxWar = Math.max.apply(null, list.map(function (r) { return r.warStars; }).concat([0]));
    var maxDon = Math.max.apply(null, list.map(function (r) { return r.donations; }).concat([0]));
    list.forEach(function (r) {
      r.mvp = (maxWar ? 60 * r.warStars / maxWar : 0) +
              (maxDon ? 40 * r.donations / maxDon : 0);
    });
    return list;
  }

  function sorted(list) {
    var k = state.sortKey, dir = state.sortDir;
    return list.slice().sort(function (a, b) {
      if (k === 'name') return dir * String(a.name).localeCompare(String(b.name));
      var d = (a[k] || 0) - (b[k] || 0);
      if (d) return dir * d;
      return (b.mvp - a.mvp) || String(a.name).localeCompare(String(b.name));
    });
  }

  function renderTable() {
    var box = $('seasonBox'); if (!box) return;
    var list = sorted(rows());
    var act = activeSeason();
    var wars = (act.s && act.s.wars && act.s.wars.length) || 0;
    var head = '<p class="small" style="margin:0 0 8px">Season <b>' +
      esc(act.s.label) + '</b>' + (act.cur ? ' (berjalan)' : ' (selesai)') +
      ' • ' + wars + ' war tercatat • skor MVP = bintang war 60% + donasi 40%</p>';
    var cols = [['name', 'Nama'], ['th', 'TH'], ['warStars', '★ War'],
                ['warAttacks', 'Serangan'], ['donations', 'Donasi'],
                ['mvp', 'Skor MVP']];
    var th = cols.map(function (c) {
      var arrow = state.sortKey === c[0] ? (state.sortDir < 0 ? ' ▾' : ' ▴') : '';
      return '<th><button type="button" class="season-sort" data-season-sort="' +
        c[0] + '">' + c[1] + arrow + '</button></th>';
    }).join('');
    var body = list.map(function (r, i) {
      return '<tr class="season-row' + (r.inClan ? '' : ' season-left') + '">' +
        '<td>' + (i + 1) + '</td>' +
        '<td><a href="' + profileUrl(r.tag) + '" target="_blank" rel="noopener">' +
          esc(r.name) + '</a>' + (r.inClan ? '' : ' <span class="small">(keluar)</span>') + '</td>' +
        '<td>' + (r.th || '-') + '</td>' +
        '<td><b>' + fmt(r.warStars) + '</b></td>' +
        '<td>' + fmt(r.warAttacks) + '</td>' +
        '<td>' + fmt(r.donations) + '</td>' +
        '<td>' + r.mvp.toFixed(1).replace('.', ',') + '</td></tr>';
    }).join('');
    box.innerHTML = head + '<div class="table-wrap"><table class="season-table">' +
      '<thead><tr><th>#</th>' + th + '</tr></thead><tbody>' + body +
      '</tbody></table></div>';
  }

  var CATS = [
    { key: 'mvp', title: 'MVP Season', icon: '⭐',
      val: function (r) { return 'Skor ' + r.mvp.toFixed(1).replace('.', ','); },
      stat: function (r) { return 'TH' + r.th + ' • ★ War ' + fmt(r.warStars) +
        ' • Donasi ' + fmt(r.donations); } },
    { key: 'donations', title: 'Raja Donasi', icon: '👑',
      val: function (r) { return fmt(r.donations) + ' donasi'; },
      stat: function (r) { return 'TH' + r.th + ' • Donasi ' + fmt(r.donations) +
        ' • Terima ' + fmt(r.received); } },
    { key: 'warStars', title: 'Bintang War Terbanyak', icon: '⚔️',
      val: function (r) { return fmt(r.warStars) + ' bintang'; },
      stat: function (r) { return 'TH' + r.th + ' • ★ War ' + fmt(r.warStars) +
        ' • ' + fmt(r.warAttacks) + ' serangan'; } }
  ];

  function renderHof() {
    var box = $('hofBox'); if (!box) return;
    var act = activeSeason();
    var list = rows();
    var sel = seasons().map(function (x) {
      return '<option value="' + esc(x.id) + '"' +
        (x.id === act.id ? ' selected' : '') + '>' + esc(x.s.label) +
        (x.cur ? ' (berjalan)' : '') + '</option>';
    }).join('');
    var cards = CATS.map(function (cat) {
      var top = list.slice().sort(function (a, b) {
        return (b[cat.key] - a[cat.key]) || (b.mvp - a.mvp);
      }).slice(0, 3);
      if (!top.length || !top[0][cat.key]) {
        return '<div class="hof-cat"><h3 class="sub-h">' + cat.icon + ' ' +
          cat.title + '</h3><p class="small">Belum ada data.</p></div>';
      }
      var medals = ['🥇', '🥈', '🥉'];
      var lines = top.map(function (r, i) {
        return '<div class="hof-line"><span>' + medals[i] + ' ' +
          '<a href="' + profileUrl(r.tag) + '" target="_blank" rel="noopener">' +
          esc(r.name) + '</a> <span class="small">TH' + (r.th || '-') +
          '</span></span><b>' + cat.val(r) + '</b></div>';
      }).join('');
      return '<div class="hof-cat"><h3 class="sub-h">' + cat.icon + ' ' +
        cat.title + (act.cur ? ' <span class="small">(sementara)</span>' : '') +
        '</h3>' + lines +
        '<button type="button" class="hof-dl" data-hof-cat="' + cat.key +
        '">⬇ Download Kartu</button></div>';
    }).join('');
    box.innerHTML =
      '<label class="small">Season: <select id="hofSeason">' + sel +
      '</select></label>' + cards;
    var s = $('hofSeason');
    if (s) s.addEventListener('change', function () {
      state.seasonId = s.value; renderTable(); renderHof();
    });
  }

  function render() { renderTable(); renderHof(); }

  /* ===== Kartu pemenang 1080x1350 (gaya simple) ===== */
  var imgPromise = null;
  function loadImages() {
    if (window.SEASON_IMG) return Promise.resolve(window.SEASON_IMG);
    if (!imgPromise) {
      imgPromise = new Promise(function (resolve, reject) {
        var sc = document.createElement('script');
        sc.src = 'assets/season-img.js?v=20261213r1';
        sc.onload = function () { resolve(window.SEASON_IMG || {}); };
        sc.onerror = reject;
        document.head.appendChild(sc);
      });
    }
    return imgPromise;
  }
  function loadImg(src) {
    return new Promise(function (resolve) {
      if (!src) return resolve(null);
      var im = new Image();
      im.onload = function () { resolve(im); };
      im.onerror = function () { resolve(null); };
      im.src = src;
    });
  }
  function spaced(ctx, text, cx, y, ls) {
    var widths = [], total = 0, i;
    for (i = 0; i < text.length; i++) {
      widths.push(ctx.measureText(text[i]).width);
      total += widths[i];
    }
    total += ls * (text.length - 1);
    var x = cx - total / 2, prev = ctx.textAlign;
    ctx.textAlign = 'left';
    for (i = 0; i < text.length; i++) {
      ctx.fillText(text[i], x, y); x += widths[i] + ls;
    }
    ctx.textAlign = prev;
  }
  function fitFont(ctx, text, weight, size, maxW) {
    var s = size;
    do {
      ctx.font = weight + ' ' + s + 'px system-ui, sans-serif';
      if (ctx.measureText(text).width <= maxW) break;
      s -= 4;
    } while (s > 28);
    return s;
  }

  function downloadCard(catKey, btn) {
    var cat = CATS.filter(function (c) { return c.key === catKey; })[0];
    var act = activeSeason();
    var top = rows().slice().sort(function (a, b) {
      return (b[cat.key] - a[cat.key]) || (b.mvp - a.mvp);
    })[0];
    if (!cat || !top) return;
    var oldText = btn.textContent;
    btn.disabled = true; btn.textContent = 'Membuat kartu…';
    loadImages().then(function (imgs) {
      return Promise.all([loadImg(imgs['th' + top.th]), loadImg(imgs.shield)])
        .then(function (loaded) {
          var thImg = loaded[0], shield = loaded[1];
          var W = 1080, H = 1350;
          var cv = document.createElement('canvas');
          cv.width = W; cv.height = H;
          var ctx = cv.getContext('2d');
          var g = ctx.createLinearGradient(0, 0, 0, H);
          g.addColorStop(0, '#12141c'); g.addColorStop(1, '#20242f');
          ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
          ctx.strokeStyle = '#f5b301'; ctx.lineWidth = 3;
          ctx.strokeRect(36, 36, W - 72, H - 72);
          ctx.strokeStyle = 'rgba(245,179,1,.35)'; ctx.lineWidth = 2;
          ctx.strokeRect(52, 52, W - 104, H - 104);
          ctx.textAlign = 'center'; ctx.textBaseline = 'alphabetic';
          ctx.fillStyle = '#f5b301';
          ctx.font = '700 40px system-ui, sans-serif';
          spaced(ctx, 'BIG COMBAT', W / 2, 128, 14);
          ctx.fillStyle = '#aab4c8';
          ctx.font = '400 30px system-ui, sans-serif';
          spaced(ctx, 'HALL OF FAME', W / 2, 182, 10);
          if (thImg) {
            var tw = 520, th = tw * thImg.height / thImg.width;
            if (th > 500) { th = 500; tw = th * thImg.width / thImg.height; }
            ctx.drawImage(thImg, (W - tw) / 2, 220 + (500 - th) / 2, tw, th);
          } else if (shield) {
            ctx.drawImage(shield, (W - 420) / 2, 260, 420, 420);
          }
          if (shield && thImg) ctx.drawImage(shield, (W - 120) / 2, 712, 120, 120);
          ctx.fillStyle = '#f5b301';
          ctx.font = '700 34px system-ui, sans-serif';
          spaced(ctx, cat.title.toUpperCase(), W / 2, 904, 8);
          ctx.fillStyle = '#aab4c8';
          ctx.font = '400 28px system-ui, sans-serif';
          spaced(ctx, ('Season ' + act.s.label).toUpperCase(), W / 2, 946, 6);
          ctx.fillStyle = '#ffffff';
          fitFont(ctx, top.name, '800', 104, W - 200);
          ctx.fillText(top.name, W / 2, 1052);
          ctx.fillStyle = '#f5b301';
          ctx.fillRect(W / 2 - 90, 1084, 180, 4);
          ctx.fillStyle = '#dce4f0';
          fitFont(ctx, cat.stat(top), '600', 38, W - 180);
          ctx.fillText(cat.stat(top), W / 2, 1152);
          var clan = state.data && state.data.clans && state.data.clans[TAG];
          var foot = TAG + ' • Lv' + ((clan && clan.level) || 18) + ' • ' +
            ((clan && clan.warLeague) || 'Gold League I');
          ctx.fillStyle = '#96a2b6';
          ctx.font = '400 30px system-ui, sans-serif';
          ctx.fillText(foot, W / 2, 1232);
          return new Promise(function (resolve) {
            cv.toBlob(function (blob) {
              resolve({ blob: blob, dataUrl: cv.toDataURL('image/png') });
            }, 'image/png');
          });
        });
    }).then(function (res) {
      btn.disabled = false; btn.textContent = oldText;
      if (!res || !res.dataUrl) return;
      var fname = 'Kartu_' + cat.title.replace(/\s+/g, '_') + '_BIG_COMBAT.png';
      showCardPreview(res, fname, cat.title);
    }).catch(function () {
      btn.disabled = false; btn.textContent = oldText;
    });
  }

  /* Preview kartu dalam modal: unduhan blob: di WebView Android sering
     tersimpan rusak/tanpa ekstensi, jadi cara simpan utama adalah
     tekan lama pada gambar preview (data URL PNG). Tombol bagikan
     memakai navigator.share bila tersedia; unduh blob tetap cadangan
     untuk browser biasa. */
  function showCardPreview(res, fname, title) {
    closeCardPreview();
    var file = null;
    try {
      if (res.blob && typeof File !== 'undefined') {
        file = new File([res.blob], fname, { type: 'image/png' });
      }
    } catch (e) { file = null; }
    var canShare = !!(file && navigator.share && navigator.canShare &&
      navigator.canShare({ files: [file] }));
    var ov = document.createElement('div');
    ov.className = 'hof-modal';
    ov.id = 'hofCardModal';
    ov.innerHTML =
      '<div class="hof-modal-box" role="dialog" aria-label="Kartu ' +
        esc(title) + '">' +
      '<img class="hof-modal-img" alt="Kartu ' + esc(title) +
        ' BIG COMBAT" src="' + res.dataUrl + '">' +
      '<p class="hof-modal-hint">Tekan lama gambar untuk menyimpan ' +
        'ke galeri.</p>' +
      '<div class="hof-modal-actions">' +
      (canShare
        ? '<button type="button" class="btn-primary" data-hof-share>' +
          'Simpan / Bagikan</button>'
        : '') +
      '<button type="button" data-hof-download>Download PNG</button>' +
      '<button type="button" data-hof-close>Tutup</button>' +
      '</div></div>';
    document.body.appendChild(ov);
    document.body.classList.add('hof-modal-open');
    ov.addEventListener('click', function (e) {
      if (e.target === ov || e.target.closest('[data-hof-close]')) {
        closeCardPreview();
        return;
      }
      if (e.target.closest('[data-hof-share]')) {
        navigator.share({ files: [file], title: 'Kartu ' + title +
          ' BIG COMBAT' }).catch(function () { /* dibatalkan pengguna */ });
        return;
      }
      if (e.target.closest('[data-hof-download]')) {
        var blob = res.blob;
        if (!blob) { /* cadangan: unduh data URL langsung */
          var a0 = document.createElement('a');
          a0.href = res.dataUrl; a0.download = fname;
          document.body.appendChild(a0); a0.click(); a0.remove();
          return;
        }
        var a = document.createElement('a');
        a.href = URL.createObjectURL(blob);
        a.download = fname;
        document.body.appendChild(a); a.click(); a.remove();
        setTimeout(function () { URL.revokeObjectURL(a.href); }, 4000);
      }
    });
  }
  function closeCardPreview() {
    var ov = $('hofCardModal');
    if (ov) ov.remove();
    document.body.classList.remove('hof-modal-open');
  }

  function init() {
    if (!$('seasonBox')) return;
    document.addEventListener('click', function (e) {
      var sb = e.target.closest('[data-season-sort]');
      if (sb) {
        var k = sb.getAttribute('data-season-sort');
        if (state.sortKey === k) state.sortDir = -state.sortDir;
        else { state.sortKey = k; state.sortDir = k === 'name' ? 1 : -1; }
        renderTable();
        return;
      }
      var dl = e.target.closest('[data-hof-cat]');
      if (dl) downloadCard(dl.getAttribute('data-hof-cat'), dl);
    });
    fetch('data.json', { cache: 'no-store' })
      .then(function (r) { return r.json(); })
      .then(function (d) { state.data = d; render(); })
      .catch(function () {
        var box = $('seasonBox');
        if (box) box.innerHTML = '<p class="small">Data season belum bisa dimuat.</p>';
      });
  }
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else init();
})();
