/* Banner Pengumuman Leader — BIG COMBAT
   Teks pengumuman dibaca dari file "pengumuman.txt" di root situs.
   Itulah satu-satunya file yang perlu diedit leader untuk mengganti
   pengumuman. File kosong / tidak ada = banner tidak tampil.
   Perilaku: tampil penuh 6 detik -> menyusut jadi strip tipis ->
   strip bisa diketuk untuk membuka lagi -> tombol X menyembunyikan
   sampai teks pengumuman diganti (versi baru selalu tampil lagi). */
(function () {
  'use strict';
  var LS_KEY = 'bc_pengumuman_ditutup';
  var TAMPIL_MS = 6000;

  function hash(s) {
    var h = 5381;
    for (var i = 0; i < s.length; i++) h = ((h << 5) + h + s.charCodeAt(i)) | 0;
    return 'v' + (h >>> 0).toString(16);
  }
  function fmtTgl(d) {
    try { return d.toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' }); }
    catch (e) { return ''; }
  }
  function injectCss() {
    if (document.getElementById('bcAnnCss')) return;
    var st = document.createElement('style');
    st.id = 'bcAnnCss';
    st.textContent =
      '.bc-ann{margin:0 0 12px;font-family:inherit}' +
      '.bc-ann-full{position:relative;border:1px solid var(--yellow,#ffc857);border-radius:var(--r-md,16px);' +
      'background:linear-gradient(135deg,rgba(255,200,87,.20),rgba(255,200,87,.06));color:var(--text,#f3f0fa);' +
      'padding:12px 34px 12px 14px;overflow:hidden;transition:opacity .55s ease,max-height .55s ease,padding .55s ease,margin .55s ease,border-width .55s ease}' +
      '.bc-ann-head{display:flex;align-items:center;gap:7px;margin-bottom:6px}' +
      '.bc-ann-title{font-size:11px;font-weight:800;letter-spacing:.08em;color:var(--yellow,#ffc857)}' +
      '.bc-ann-body{font-size:14px;line-height:1.55;white-space:pre-line;word-wrap:break-word}' +
      '.bc-ann-meta{font-size:11px;opacity:.75;margin-top:7px}' +
      '.bc-ann-x{position:absolute;top:6px;right:8px;background:transparent;border:none;color:var(--yellow,#ffc857);' +
      'font-size:15px;line-height:1;cursor:pointer;padding:5px}' +
      '.bc-ann-strip{display:none;align-items:center;justify-content:space-between;gap:8px;cursor:pointer;' +
      'border:1px solid var(--yellow,#ffc857);border-radius:12px;background:rgba(255,200,87,.10);' +
      'color:var(--yellow,#ffc857);padding:8px 10px;font-size:12.5px;font-weight:700}' +
      '.bc-ann-strip .bc-ann-x{position:static;padding:3px}';
    document.head.appendChild(st);
  }
  var MEGA = '<svg width="16" height="16" viewBox="0 0 24 24" fill="#ffc857" aria-hidden="true"><path d="M3 10v4a1 1 0 001 1h2l3.5 4.2c.4.5 1.5.2 1.5-.5V5.3c0-.7-1.1-1-1.5-.5L6 9H4a1 1 0 00-1 1zm13.5 2a3.5 3.5 0 00-2-3.15v6.3a3.5 3.5 0 002-3.15zM18.6 5.6a6 6 0 010 12.8l-1.2-1.05a4.6 4.6 0 000-10.7l1.2-1.05z"/></svg>';

  function tampil(pane, teks, versi, lastMod) {
    injectCss();
    var wrap = document.createElement('div');
    wrap.className = 'bc-ann';
    wrap.id = 'bcPengumuman';

    var full = document.createElement('div');
    full.className = 'bc-ann-full';
    var head = document.createElement('div');
    head.className = 'bc-ann-head';
    head.innerHTML = MEGA + '<span class="bc-ann-title">PENGUMUMAN LEADER</span>';
    var body = document.createElement('div');
    body.className = 'bc-ann-body';
    body.textContent = teks;
    var meta = document.createElement('div');
    meta.className = 'bc-ann-meta';
    var tgl = lastMod ? fmtTgl(new Date(lastMod)) : '';
    meta.textContent = '— dari Leader BIG COMBAT' + (tgl ? ' • diperbarui ' + tgl : '');
    var x1 = document.createElement('button');
    x1.className = 'bc-ann-x';
    x1.setAttribute('aria-label', 'Tutup pengumuman');
    x1.innerHTML = '&#10005;';
    full.appendChild(head); full.appendChild(body); full.appendChild(meta); full.appendChild(x1);

    var strip = document.createElement('div');
    strip.className = 'bc-ann-strip';
    var sLeft = document.createElement('span');
    sLeft.style.cssText = 'display:flex;align-items:center;gap:7px';
    sLeft.innerHTML = MEGA + '<span>Pengumuman leader — ketuk untuk membaca</span>';
    var x2 = document.createElement('button');
    x2.className = 'bc-ann-x';
    x2.setAttribute('aria-label', 'Sembunyikan pengumuman');
    x2.innerHTML = '&#10005;';
    strip.appendChild(sLeft); strip.appendChild(x2);

    wrap.appendChild(full); wrap.appendChild(strip);
    pane.insertBefore(wrap, pane.firstChild);

    var timer = null, selesai = false;
    function tutup() {
      selesai = true;
      if (timer) clearTimeout(timer);
      try { localStorage.setItem(LS_KEY, versi); } catch (e) {}
      if (wrap.parentNode) wrap.parentNode.removeChild(wrap);
    }
    function susut() {
      if (selesai) return;
      full.style.opacity = '0';
      full.style.maxHeight = '0px';
      full.style.paddingTop = '0px';
      full.style.paddingBottom = '0px';
      full.style.borderWidth = '0px';
      setTimeout(function () {
        if (selesai) return;
        full.style.display = 'none';
        strip.style.display = 'flex';
      }, 580);
    }
    function buka() {
      if (timer) clearTimeout(timer);
      strip.style.display = 'none';
      full.style.display = 'block';
      full.style.maxHeight = '600px';
      requestAnimationFrame(function () {
        full.style.opacity = '1';
        full.style.paddingTop = '12px';
        full.style.paddingBottom = '12px';
        full.style.borderWidth = '1px';
      });
    }
    x1.addEventListener('click', function (e) { e.stopPropagation(); tutup(); });
    x2.addEventListener('click', function (e) { e.stopPropagation(); tutup(); });
    strip.addEventListener('click', function () { buka(); });
    full.addEventListener('click', function () { if (timer) { clearTimeout(timer); timer = null; } });
    // max-height awal untuk animasi menyusut
    full.style.maxHeight = '600px';
    timer = setTimeout(susut, TAMPIL_MS);
  }

  function mulai() {
    var pane = document.querySelector('section[data-pane="overview"]');
    if (!pane || document.getElementById('bcPengumuman')) return;
    var bust = Math.floor(Date.now() / 3600000);
    fetch('pengumuman.txt?v=' + bust, { cache: 'no-store' })
      .then(function (r) {
        if (!r.ok) throw new Error('no');
        var lm = r.headers.get('Last-Modified');
        return r.text().then(function (t) { return { t: t, lm: lm }; });
      })
      .then(function (res) {
        var teks = (res.t || '').replace(/^\s+|\s+$/g, '');
        if (!teks) return;
        var versi = hash(teks);
        var ditutup = null;
        try { ditutup = localStorage.getItem(LS_KEY); } catch (e) {}
        if (ditutup === versi) return;
        tampil(pane, teks, versi, res.lm);
      })
      .catch(function () {});
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', mulai);
  else mulai();
})();
