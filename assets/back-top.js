/* Tombol melayang dua arah (permintaan Raikhan 14 Des 2026):
   - di dekat atas halaman panjang: panah bawah, ketuk = langsung ke bawah
   - setelah scroll jauh (>600px): panah atas, ketuk = kembali ke atas
   - disembunyikan hanya bila halaman pendek / tidak bisa scroll */
(function () {
  if (document.getElementById('backTopBtn')) return;
  var btn = document.createElement('button');
  btn.id = 'backTopBtn';
  btn.type = 'button';
  btn.className = 'back-top is-hidden';
  btn.setAttribute('aria-label', 'Langsung ke bawah');
  btn.title = 'Langsung ke bawah';
  btn.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg>';
  document.body.appendChild(btn);

  var mode = 'down'; // 'down' | 'up'
  var ticking = false;

  function maxScroll() {
    var d = document.documentElement;
    return Math.max(0, d.scrollHeight - window.innerHeight);
  }

  function update() {
    ticking = false;
    var max = maxScroll();
    var y = window.scrollY || document.documentElement.scrollTop || 0;
    if (max <= 200) { // halaman pendek, tidak perlu tombol
      btn.classList.add('is-hidden');
      return;
    }
    btn.classList.remove('is-hidden');
    var next = (y > 600 || y >= max - 4) ? 'up' : 'down';
    if (next !== mode) {
      mode = next;
      btn.querySelector('path').setAttribute('d', mode === 'up' ? 'M6 15l6-6 6 6' : 'M6 9l6 6 6-6');
      var label = mode === 'up' ? 'Kembali ke atas' : 'Langsung ke bawah';
      btn.setAttribute('aria-label', label);
      btn.title = label;
    }
  }

  function queue() {
    if (!ticking) { ticking = true; requestAnimationFrame(update); }
  }

  btn.addEventListener('click', function () {
    var reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: mode === 'up' ? 0 : maxScroll(), behavior: reduce ? 'auto' : 'smooth' });
  });

  window.addEventListener('scroll', queue, { passive: true });
  window.addEventListener('resize', queue);
  window.addEventListener('load', queue);
  // Konten dimuat asinkron (data klan, ganti pane) -> tinggi halaman berubah
  // tanpa event scroll; cek berkala ringan supaya arah/visibilitas tetap benar.
  setInterval(queue, 800);
  update();
})();
