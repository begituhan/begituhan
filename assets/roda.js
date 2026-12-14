/* roda.js - Roda Undian BIG COMBAT (tab Alat). Klik pilih peserta dari member clan
 * dan/atau nama manual (komentar giveaway), putar roda, riwayat pemenang di localStorage.
 * Murni frontend; data member dari data.json (cadangan: window.DASH). */
(function () {
  'use strict';
  var BADGE = 'https://api-assets.clashofclans.com/badges/200/CPOBwdCpXBgjvYC5Q315l4LRCIuW-qBjSIFHrLPIikQ.png';
  var COLORS = ['#e53935','#fb8c00','#fdd835','#43a047','#00acc1','#3949ab','#8e24aa','#d81b60','#00897b','#7cb342','#c0ca33','#5e35b1'];
  var HKEY = 'bigcombat_roda_riwayat';
  var members = [];            // {tag,name,th}
  var selected = {};           // tag -> true
  var manual = [];             // [{name,platform,username,comment,url}]
  var rot = 0, spinning = false, lastWinner = null;
  var badgeImg = new Image(); badgeImg.crossOrigin = 'anonymous'; badgeImg.src = BADGE;
  badgeImg.onload = function () { draw(); };

  function $(id) { return document.getElementById(id); }
  function esc(v) { return String(v == null ? '' : v).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function participants() {
    var out = [];
    members.forEach(function (m) { if (selected[m.tag]) out.push({ id: 'm:' + m.tag, name: m.name, kind: 'member' }); });
    manual.forEach(function (e, i) {
      out.push({ id: 'x:' + i + ':' + e.name, name: e.name, kind: 'manual', idx: i,
        platform: e.platform || '', username: e.username || '', comment: e.comment || '', url: e.url || '' });
    });
    return out;
  }
  function randInt(n) {
    if (window.crypto && crypto.getRandomValues) {
      var limit = Math.floor(4294967296 / n) * n, buf = new Uint32Array(1), v;
      do { crypto.getRandomValues(buf); v = buf[0]; } while (v >= limit);
      return v % n;
    }
    return Math.floor(Math.random() * n);
  }
  function history() { try { return JSON.parse(localStorage.getItem(HKEY) || '[]'); } catch (e) { return []; } }
  function saveHistory(h) { try { localStorage.setItem(HKEY, JSON.stringify(h.slice(0, 100))); } catch (e) {} }
  function manualHas(name) {
    var k = String(name).toLowerCase();
    return manual.some(function (e) { return String(e.name).toLowerCase() === k; });
  }
  function copyText(text, btn) {
    function done() { if (btn) { var o = btn.textContent; btn.textContent = 'Tersalin ✓'; setTimeout(function () { btn.textContent = o; }, 1600); } }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(done).catch(function () { fallback(); });
    } else fallback();
    function fallback() {
      var ta = document.createElement('textarea');
      ta.value = text; ta.style.position = 'fixed'; ta.style.opacity = '0';
      document.body.appendChild(ta); ta.select();
      try { document.execCommand('copy'); done(); } catch (e) {}
      document.body.removeChild(ta);
    }
  }
  function profileActions(w) {
    if (!w || !w.url) return '';
    var label = w.platform === 'youtube' ? 'Buka Channel' : 'Buka Profil';
    return '<span class="roda-actions"><a class="roda-act" href="' + esc(w.url) +
      '" target="_blank" rel="noopener noreferrer">' + label + '</a>' +
      '<button type="button" class="roda-act" data-roda-copy="' + esc(w.username || w.name) + '">Salin Username</button></span>';
  }
  function winnerHtml(w) {
    var html = '🎉 Pemenang: <b class="roda-win-name">' + esc(w.name) + '</b>';
    if (w.comment) html += '<div class="roda-win-comment">“' + esc(w.comment) + '”</div>';
    html += profileActions(w);
    return html;
  }

  function draw() {
    var cv = $('rodaCanvas'); if (!cv) return;
    var ctx = cv.getContext('2d'), S = cv.width, C = S / 2, R = C - 8;
    var ps = participants();
    ctx.clearRect(0, 0, S, S);
    if (!ps.length) {
      ctx.beginPath(); ctx.arc(C, C, R, 0, 2 * Math.PI);
      ctx.fillStyle = '#2a3442'; ctx.fill();
      ctx.strokeStyle = 'rgba(255,255,255,.25)'; ctx.lineWidth = 3; ctx.stroke();
      ctx.fillStyle = '#c9d4e3'; ctx.font = '600 ' + Math.round(S * 0.045) + 'px system-ui'; ctx.textAlign = 'center';
      ctx.fillText('Pilih peserta dulu', C, C + R * 0.62);
    } else {
      var seg = 2 * Math.PI / ps.length;
      ps.forEach(function (p, i) {
        var a = rot + i * seg;
        ctx.beginPath(); ctx.moveTo(C, C); ctx.arc(C, C, R, a, a + seg); ctx.closePath();
        ctx.fillStyle = COLORS[i % COLORS.length]; ctx.fill();
        ctx.strokeStyle = 'rgba(255,255,255,.85)'; ctx.lineWidth = 2; ctx.stroke();
        if (ps.length <= 60) {
          ctx.save(); ctx.translate(C, C); ctx.rotate(a + seg / 2);
          var fs = Math.max(11, Math.min(30, Math.floor(900 / Math.max(ps.length, 8))));
          ctx.font = 'bold ' + fs + 'px system-ui'; ctx.textAlign = 'right';
          ctx.fillStyle = '#fff'; ctx.shadowColor = 'rgba(0,0,0,.55)'; ctx.shadowBlur = 4;
          var label = p.name, maxW = R - S * 0.16;
          while (label.length > 3 && ctx.measureText(label).width > maxW) label = label.slice(0, -1);
          if (label !== p.name) label = label.slice(0, -1) + '…';
          ctx.fillText(label, R - 12, fs * 0.35);
          ctx.restore();
        }
      });
    }
    // Tengah: shield Lv18 di lingkaran gelap
    var cr = S * 0.13;
    ctx.beginPath(); ctx.arc(C, C, cr, 0, 2 * Math.PI);
    ctx.fillStyle = '#1c2733'; ctx.fill();
    ctx.strokeStyle = '#f5b301'; ctx.lineWidth = 5; ctx.stroke();
    if (badgeImg.complete && badgeImg.naturalWidth) {
      var bs = cr * 1.7;
      ctx.drawImage(badgeImg, C - bs / 2, C - bs / 2, bs, bs);
    } else {
      ctx.fillStyle = '#f5b301'; ctx.font = '800 ' + Math.round(S * 0.04) + 'px system-ui'; ctx.textAlign = 'center';
      ctx.fillText('BIG', C, C - 4); ctx.fillText('COMBAT', C, C + S * 0.045);
    }
  }

  function renderChips() {
    var box = $('rodaMembers'); if (!box) return;
    box.innerHTML = members.map(function (m) {
      var on = !!selected[m.tag];
      return '<button type="button" class="roda-chip' + (on ? ' on' : '') + '" data-roda-tag="' + esc(m.tag) + '" aria-pressed="' + on + '">' +
        (on ? '✓ ' : '') + esc(m.name) + ' <small>TH' + esc(m.th) + '</small></button>';
    }).join('') || '<span class="small">Memuat member…</span>';
    var mbox = $('rodaManual');
    mbox.innerHTML = manual.map(function (e, i) {
      var badge = e.platform === 'tiktok' ? 'TikTok' : (e.platform === 'youtube' ? 'YouTube' : '✕');
      return '<button type="button" class="roda-chip on manual" data-roda-manual="' + i + '" title="Ketuk untuk hapus">✓ ' + esc(e.name) + ' <small>' + badge + ' ✕</small></button>';
    }).join('');
    mbox.style.display = manual.length ? '' : 'none';
    var n = participants().length;
    $('rodaCount').textContent = n + ' peserta terpilih';
    var btn = $('rodaSpin');
    btn.disabled = spinning || n < 2;
    $('rodaHint').textContent = n < 2 ? 'Pilih minimal 2 peserta untuk memutar.' : '';
  }

  function renderHistory() {
    var h = history(), box = $('rodaHistory'); if (!box) return;
    if (!h.length) { box.innerHTML = '<p class="small" style="margin:0">Belum ada pemenang. Riwayat tersimpan di HP ini.</p>'; return; }
    box.innerHTML = h.map(function (w) {
      var d = new Date(w.t);
      var when = d.toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' }) + ' • ' +
        d.toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' }).replace(':', '.') + ' WIB';
      return '<div class="roda-hist"><span>🏆 <b>' + esc(w.name) + '</b>' +
        (w.comment ? '<span class="roda-hist-comment">“' + esc(w.comment) + '”</span>' : '') +
        profileActions(w) + '</span><small>' + esc(when) + '</small></div>';
    }).join('');
  }

  function confetti() {
    var cv = $('rodaConfetti'); if (!cv) return;
    var wrap = cv.parentElement;
    cv.width = wrap.clientWidth; cv.height = wrap.clientHeight;
    var ctx = cv.getContext('2d'), pieces = [], i;
    for (i = 0; i < 140; i++) pieces.push({
      x: Math.random() * cv.width, y: -20 - Math.random() * cv.height * 0.5,
      w: 6 + Math.random() * 7, h: 8 + Math.random() * 8,
      vy: 2.2 + Math.random() * 3.2, vx: -1.4 + Math.random() * 2.8,
      r: Math.random() * Math.PI, vr: -0.15 + Math.random() * 0.3,
      c: COLORS[i % COLORS.length]
    });
    var t0 = performance.now();
    (function frame(t) {
      ctx.clearRect(0, 0, cv.width, cv.height);
      pieces.forEach(function (p) {
        p.x += p.vx; p.y += p.vy; p.r += p.vr;
        ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.r);
        ctx.fillStyle = p.c; ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h); ctx.restore();
      });
      if (t - t0 < 3400) requestAnimationFrame(frame);
      else ctx.clearRect(0, 0, cv.width, cv.height);
    })(t0);
  }

  function spin() {
    var ps = participants();
    if (spinning || ps.length < 2) return;
    spinning = true; lastWinner = null;
    $('rodaWinner').innerHTML = '<span class="small">Memutar…</span>';
    $('rodaAfter').style.display = 'none';
    renderChips();
    var seg = 2 * Math.PI / ps.length;
    var target = randInt(ps.length);
    // Penunjuk di atas (-90°): putar sampai tengah irisan target berhenti di penunjuk.
    var want = -Math.PI / 2 - (target * seg + seg / 2);
    var delta = ((want - rot) % (2 * Math.PI) + 2 * Math.PI) % (2 * Math.PI);
    var finalRot = rot + Math.PI * 10 + delta;
    var start = rot, t0 = performance.now(), dur = 5200;
    (function frame(t) {
      var p = Math.min(1, (t - t0) / dur), ease = 1 - Math.pow(1 - p, 4);
      rot = start + (finalRot - start) * ease;
      draw();
      if (p < 1) { requestAnimationFrame(frame); return; }
      spinning = false;
      lastWinner = ps[target];
      $('rodaWinner').innerHTML = winnerHtml(lastWinner);
      $('rodaAfter').style.display = '';
      var h = history();
      h.unshift({ name: lastWinner.name, t: Date.now(), platform: lastWinner.platform || '',
        username: lastWinner.username || '', comment: lastWinner.comment || '', url: lastWinner.url || '' });
      saveHistory(h);
      renderHistory(); renderChips(); confetti();
    })(t0);
  }

  function removeWinnerAndSpin() {
    if (!lastWinner) return;
    if (lastWinner.kind === 'member') delete selected[lastWinner.id.slice(2)];
    else if (typeof lastWinner.idx === 'number' && manual[lastWinner.idx]) manual.splice(lastWinner.idx, 1);
    lastWinner = null;
    $('rodaWinner').innerHTML = ''; $('rodaAfter').style.display = 'none';
    renderChips(); draw();
    if (participants().length >= 2) spin();
    else $('rodaHint').textContent = 'Peserta tersisa kurang dari 2.';
  }

  /* Ambil komentator TikTok / YouTube otomatis dari satu kolom link.
   * TikTok: API publik tikwm (CORS terbuka, tanpa login) meneruskan endpoint
   * komentar publik TikTok (langsung dari browser terhalang CORS + tanda tangan).
   * YouTube: instance Invidious publik (CORS terbuka, tanpa API key);
   * beberapa instance dicoba berurutan bila yang pertama gagal.
   * Bila semua gagal, peserta manual tetap bisa dipakai. */
  var ttBusy = false;
  function ttStatus(msg) { var el = $('rodaTtStatus'); if (el) el.textContent = msg; }
  function detectLink(raw) {
    var s = String(raw || '').trim();
    if (!s) return null;
    var m = s.match(/youtube\.com\/(?:watch\?[^\s]*v=|shorts\/|live\/|embed\/|v\/)([A-Za-z0-9_-]{11})/) ||
            s.match(/youtu\.be\/([A-Za-z0-9_-]{11})/);
    if (m) return { platform: 'youtube', id: m[1] };
    m = s.match(/\/video\/(\d{6,})/);
    if (m && /tiktok/i.test(s)) return { platform: 'tiktok', url: 'https://www.tiktok.com/video/' + m[1] };
    if (/tiktok\.com\//i.test(s)) return { platform: 'tiktok', url: s.split(/\s+/)[0] };
    if (/^\d{6,}$/.test(s)) return { platform: 'tiktok', url: 'https://www.tiktok.com/video/' + s };
    if (/^[A-Za-z0-9_-]{11}$/.test(s)) return { platform: 'youtube', id: s };
    return null;
  }
  function fetchTimeout(api, ms) {
    if (window.AbortController) {
      var ctl = new AbortController();
      var timer = setTimeout(function () { ctl.abort(); }, ms || 25000);
      return fetch(api, { signal: ctl.signal }).then(function (r) {
        clearTimeout(timer); return r;
      }, function (e) { clearTimeout(timer); throw e; });
    }
    return fetch(api);
  }
  function ttFetchPage(url, cursor) {
    var api = 'https://www.tikwm.com/api/comment/list?url=' + encodeURIComponent(url) +
      '&count=50&cursor=' + encodeURIComponent(cursor);
    return fetchTimeout(api).then(function (r) {
      if (!r.ok) throw new Error('HTTP ' + r.status);
      return r.json();
    }).then(function (d) {
      if (!d || d.code !== 0 || !d.data) throw new Error((d && d.msg) || 'respons kosong');
      return d.data;
    });
  }
  function fetchTikTok(url, keyword, progress) {
    var seen = {}, entries = [], fetched = 0, total = null, pages = 0;
    function step(cursor) {
      return ttFetchPage(url, cursor).then(function (data) {
        pages++;
        if (total == null && typeof data.total === 'number') total = data.total;
        (data.comments || []).forEach(function (c) {
          fetched++;
          var u = c && c.user && c.user.unique_id;
          if (!u) return;
          if (keyword && String(c.text || '').toLowerCase().indexOf(keyword) < 0) return;
          var key = String(u).toLowerCase();
          if (key === 'bigcombatclan' || seen[key]) return;
          seen[key] = true;
          entries.push({ name: '@' + u, platform: 'tiktok', username: '@' + u,
            comment: String(c.text || '').slice(0, 300),
            url: 'https://www.tiktok.com/@' + encodeURIComponent(u) });
        });
        progress(fetched, entries.length);
        if (data.hasMore && (data.comments || []).length && pages < 40) {
          return new Promise(function (res) { setTimeout(res, 700); }).then(function () { return step(data.cursor); });
        }
        return { entries: entries, fetched: fetched, total: total };
      });
    }
    return step(0);
  }
  var YT_HOSTS = ['inv.nadeko.net', 'invidious.privacyredirect.com', 'invidious.0011.lt',
    'invidious.priv.au', 'youtube.artemislena.eu', 'invidious.reallyaweso.me'];
  function ytFetchPage(host, id, continuation) {
    var api = 'https://' + host + '/api/v1/comments/' + encodeURIComponent(id) +
      (continuation ? '?continuation=' + encodeURIComponent(continuation) : '');
    return fetchTimeout(api).then(function (r) {
      if (!r.ok) throw new Error('HTTP ' + r.status);
      return r.json();
    }).then(function (d) {
      if (!d || !Array.isArray(d.comments)) throw new Error('respons kosong');
      return d;
    });
  }
  function fetchYouTube(id, keyword, progress) {
    var seen = {}, entries = [], fetched = 0, total = null, pages = 0;
    function withHost(hostIdx) {
      if (hostIdx >= YT_HOSTS.length) return Promise.reject(new Error('semua server YouTube cadangan gagal'));
      var host = YT_HOSTS[hostIdx];
      function step(continuation) {
        return ytFetchPage(host, id, continuation).then(function (data) {
          pages++;
          if (total == null && typeof data.commentCount === 'number') total = data.commentCount;
          (data.comments || []).forEach(function (c) {
            fetched++;
            var author = c && c.author;
            if (!author || c.authorIsChannelOwner) return;
            if (keyword && String(c.content || '').toLowerCase().indexOf(keyword) < 0) return;
            var key = String(author).toLowerCase();
            if (seen[key]) return;
            seen[key] = true;
            entries.push({ name: author, platform: 'youtube', username: author,
              comment: String(c.content || '').slice(0, 300),
              url: 'https://www.youtube.com/' + (author.charAt(0) === '@'
                ? author : 'channel/' + encodeURIComponent(c.authorId || '')) });
          });
          progress(fetched, entries.length);
          if (data.continuation && (data.comments || []).length && pages < 50) {
            return new Promise(function (res) { setTimeout(res, 500); }).then(function () { return step(data.continuation); });
          }
          return { entries: entries, fetched: fetched, total: total };
        });
      }
      return step(null).catch(function (e) {
        if (pages > 0) throw e; // sudah dapat sebagian: jangan ulang dari instance lain
        return withHost(hostIdx + 1);
      });
    }
    return withHost(0);
  }
  function fetchCommenters() {
    if (ttBusy || spinning) return;
    var link = detectLink($('rodaTtUrl').value);
    if (!link) { ttStatus('Link-nya belum dikenali. Tempel link video TikTok atau YouTube giveaway-nya ya.'); return; }
    var keyword = String($('rodaTtKeyword').value || '').trim().toLowerCase();
    ttBusy = true;
    var btn = $('rodaTtFetch'); btn.disabled = true;
    ttStatus('Mengambil komentar ' + (link.platform === 'youtube' ? 'YouTube' : 'TikTok') + '…');
    var progress = function (fetched, unik) {
      ttStatus('Mengambil komentar… ' + fetched + ' komentar terbaca, ' + unik + ' username unik.');
    };
    var job = link.platform === 'youtube'
      ? fetchYouTube(link.id, keyword, progress)
      : fetchTikTok(link.url, keyword, progress);
    job.then(function (res) {
      var added = 0;
      res.entries.forEach(function (e) { if (!manualHas(e.name)) { manual.push(e); added++; } });
      renderChips(); draw();
      if (!res.fetched) ttStatus('Tidak ada komentar publik yang terambil dari video itu. Cek link-nya, atau komentarnya memang masih kosong.');
      else ttStatus('Selesai: ' + res.fetched + ' komentar terbaca' + (res.total != null ? ' dari total ±' + res.total : '') +
        ', ' + res.entries.length + ' username unik' + (keyword ? ' sesuai kata kunci' : '') +
        ', ' + added + ' baru masuk roda. Ketuk PUTAR! untuk mengundi.');
    }).catch(function (e) {
      ttStatus('Gagal mengambil komentator (' + (e && e.message ? e.message : 'jaringan') +
        '). Coba lagi sebentar lagi, atau tambah nama manual di bawah.');
    }).then(function () { ttBusy = false; btn.disabled = false; });
  }

  function init() {
    if (!$('rodaCard')) return;
    $('rodaMembers').addEventListener('click', function (e) {
      var b = e.target.closest('[data-roda-tag]'); if (!b || spinning) return;
      var tag = b.getAttribute('data-roda-tag');
      if (selected[tag]) delete selected[tag]; else selected[tag] = true;
      renderChips(); draw();
    });
    $('rodaManual').addEventListener('click', function (e) {
      var b = e.target.closest('[data-roda-manual]'); if (!b || spinning) return;
      manual.splice(Number(b.getAttribute('data-roda-manual')), 1);
      renderChips(); draw();
    });
    $('rodaAll').addEventListener('click', function () {
      members.forEach(function (m) { selected[m.tag] = true; }); renderChips(); draw();
    });
    $('rodaClear').addEventListener('click', function () {
      selected = {}; manual = []; lastWinner = null;
      $('rodaWinner').innerHTML = ''; $('rodaAfter').style.display = 'none';
      renderChips(); draw();
    });
    $('rodaAdd').addEventListener('click', function () {
      var ta = $('rodaNames');
      var names = ta.value.split(/[\n,;]+/).map(function (s) { return s.trim(); }).filter(Boolean);
      names.forEach(function (n) {
        n = n.slice(0, 60);
        if (!manualHas(n)) manual.push({ name: n, platform: '', username: n, comment: '', url: '' });
      });
      ta.value = ''; renderChips(); draw();
    });
    var ttBtn = $('rodaTtFetch');
    if (ttBtn) ttBtn.addEventListener('click', fetchCommenters);
    $('rodaSpin').addEventListener('click', spin);
    $('rodaAgain').addEventListener('click', spin);
    $('rodaRemoveSpin').addEventListener('click', removeWinnerAndSpin);
    $('rodaHistClear').addEventListener('click', function () { saveHistory([]); renderHistory(); });
    document.addEventListener('click', function (e) {
      var b = e.target.closest && e.target.closest('[data-roda-copy]');
      if (b) copyText(b.getAttribute('data-roda-copy'), b);
    });

    function setMembers(list) {
      members = (list || []).map(function (m) { return { tag: m.tag, name: m.name, th: m.th }; });
      renderChips(); draw();
    }
    var dash = (window.DASH && window.DASH.clans && window.DASH.clans['#LJVCL2R2']) || null;
    if (dash) setMembers(dash.memberList);
    fetch('data.json', { cache: 'no-store' }).then(function (r) { return r.json(); }).then(function (d) {
      var c = d && d.clans && d.clans['#LJVCL2R2'];
      if (c && c.memberList && c.memberList.length) setMembers(c.memberList);
    }).catch(function () { /* pakai cadangan DASH */ });
    renderChips(); renderHistory(); draw();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
  else init();
})();
