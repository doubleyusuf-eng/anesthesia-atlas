/* Kitap rehberi bileşenleri (data/rehber.js). js/viz.js'ten sonra yüklenir.
   Yerel okuyucu (site/yerel/, git dışında) yalnız bu bilgisayarda vardır; yayındaki sitede bağlantısı gösterilmez. */
(function () {
  'use strict';
  const { esc, REF } = window.VIZ_YARDIM;
  const VIZ = window.VIZ;
  const YEREL = /^(localhost|127\.0\.0\.1|\[::1\])$/.test(location.hostname);
  let yerelVar = null;
  const yerelMi = () => (yerelVar ??= YEREL
    ? fetch('yerel/kitap.html', { method: 'HEAD' }).then((r) => r.ok).catch(() => false)
    : Promise.resolve(false));

  /* Kitabın kendisi yayımlanmaz; bu bilgisayarda yerel okuyucu varsa ona bağlantı verilir. */
  VIZ.yerelkitap = (el) => {
    el.innerHTML = `<div class="card"><h3>El libro en sí</h3><p>${REF('El texto del libro, sus preguntas y las respuestas modelo no se publican en este sitio. Esta guía muestra cómo usar el libro; para el libro en sí, acuda a la editorial. [[K4]]')}</p><p class="yerel-baglanti" hidden></p></div>`;
    yerelMi().then((ok) => {
      if (!ok || !el.isConnected) return;
      const p = el.querySelector('.yerel-baglanti');
      p.hidden = false;
      p.innerHTML = '<a class="btn" href="yerel/kitap.html">Abrir la traducción de estudio al turco</a> <span class="small muted">Solo visible en este equipo; no se publica.</span>';
    });
  };

  /* Bölüm haritası: data-kisim="2,3" → o kısımların bölümleri */
  VIZ.bolumharita = (el) => {
    const K = String(el.dataset.kisim || '').split(',').map(Number);
    const B = window.VERI.rehber.bolumler.filter((b) => K.includes(b.kisim));
    el.innerHTML = `<div class="bharita">${B.map((b) => `<article class="card bh-bol">
      <p class="no">Capítulo ${b.no} · ${esc(b.kagit)} · <span class="bh-s" data-s="${b.s}">p. ${b.s}–${b.son}</span></p>
      <h3>${esc(b.ad)}</h3>
      <p>${REF(b.ozet)}</p>
      ${b.odak && b.odak.length ? `<ul class="small">${b.odak.map((o) => `<li>${REF(o)}</li>`).join('')}</ul>` : ''}
      ${b.rota ? `<p class="small"><a href="#/${b.rota}">Módulo de lecciones en el atlas →</a></p>` : ''}
    </article>`).join('')}</div>`;
    yerelMi().then((ok) => {
      if (!ok || !el.isConnected) return;
      el.querySelectorAll('.bh-s').forEach((s) => { s.outerHTML = `<a href="yerel/kitap.html#s${s.dataset.s}" title="Abrir en el lector local">${s.textContent}</a>`; });
    });
  };
})();
