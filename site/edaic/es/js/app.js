/* EDAIC’e Hazırlık Atlası · yönlendirici. #/grup/sekme adreslerini data/sayfalar.js'teki sayfalara bağlar,
   [data-viz] alanlarına js/viz.js bileşenlerini kurar, kaynak işaretleri için açılır kutu gösterir. */
(function () {
  'use strict';
  const view = document.getElementById('view');
  const SITE = 'Atlas de preparación para el EDAIC';
  const VARSAYILAN = { sinav: 'sinav/genel', hazirlik: 'hazirlik/bilgi', rehber: 'rehber/genel' };
  let temizle = [];

  const ham = () => decodeURIComponent(location.hash.replace(/^#\/?/, '')).replace(/\/+$/, '');
  /* ders modülleri: adres öneki → dosya öneki ve hazır listesi (data/dersler/hazir.js) */
  const MODUL = {
    fizyoloji: { on: 'fiz', hazir: () => window.FIZ_HAZIR || [] },
    farmakoloji: { on: 'far', hazir: () => window.FAR_HAZIR || [] },
    anatomi: { on: 'an', hazir: () => window.AN_HAZIR || [] },
    fizik: { on: 'fk', hazir: () => window.FK_HAZIR || [] },
    klinik: { on: 'kl', hazir: () => window.KL_HAZIR || [] },
    yogun: { on: 'yb', hazir: () => window.YB_HAZIR || [] },
    resus: { on: 'rs', hazir: () => window.RS_HAZIR || [] },
    agri: { on: 'ag', hazir: () => window.AG_HAZIR || [] },
    literatur: { on: 'lt', hazir: () => window.LT_HAZIR || [] },
  };
  const BOLUM = /^dersler\/(fizyoloji|farmakoloji|anatomi|fizik|klinik|yogun|resus|agri|literatur)\/(ek\d\d|\d\d[a-h]?)$/;
  function anahtar() {
    const h = ham();
    if (!h) return 'giris';
    if (VARSAYILAN[h]) return VARSAYILAN[h];
    if (SAYFALAR[h]) return h;
    const m = h.match(BOLUM);
    return m ? 'dersler/' + m[1] : 'giris'; // henüz yazılmamış bölüm → modülün içindekileri
  }

  /* bölüm dosyaları yalnız o bölüm açılınca yüklenir (data/dersler/hazir.js) */
  const yuklenen = {}, yuklendi = {}; // yuklendi: dosyalar geldi (sayfa yine yoksa içindekilere düşülür)
  function bolumYukle(modul, id) {
    const on = MODUL[modul].on, anah = on + id;
    if (yuklenen[anah]) return yuklenen[anah];
    /* çeviri sürümü (site/en/): ortak dosyalar bir üst klasörde; çevrilmemiş bölüm Türkçe dosyalarla açılır */
    const kok = window.EDAIC_KOK || '', tr = window.CEVRILEN && !window.CEVRILEN.includes(anah) ? (window.EDAIC_YEDEK ? window.EDAIC_YEDEK.yol : kok) : '';
    const ekle = (tag, a) => new Promise((ok, no) => {
      const e = document.createElement(tag); if (tag === 'script') e.async = false; Object.assign(e, a);
      e.onload = ok; e.onerror = () => no(new Error(a.src || a.href)); document.head.appendChild(e);
    });
    return (yuklenen[anah] = Promise.all([
      ekle('link', { rel: 'stylesheet', href: `${kok}css/${on}${id}.css` }),
      ekle('script', { src: `${tr}data/dersler/${modul}-${id}.js` }),
      ekle('script', { src: `${tr}js/ders/${on}${id}.js` }),
    ]).catch((e) => { delete yuklenen[anah]; throw e; }));
  }

  function sekmeler(grup, aktif) {
    const G = GRUPLAR[grup];
    if (!G) return '';
    return `<nav class="subtabs" aria-label="${G.ad}">${G.sekmeler.map(([id, ad]) => `<a href="#/${grup}/${id}"${grup + '/' + id === aktif ? ' aria-current="page"' : ''}>${ad}</a>`).join('')}</nav>`;
  }

  function ciz() {
    temizle.forEach((f) => { try { f(); } catch (e) { /* bileşen zaten durmuş */ } });
    temizle = [];
    kapatPop();
    const h = ham(), m = h.match(BOLUM);
    if (m && !SAYFALAR[h] && !yuklendi[h] && MODUL[m[1]].hazir().includes(m[2])) {
      view.innerHTML = '<div class="page"><p class="wrap muted" style="padding:64px 0">Cargando el capítulo…</p></div>';
      bolumYukle(m[1], m[2]).then(() => { yuklendi[h] = true; if (ham() === h) ciz(); })
        .catch(() => { if (ham() === h) view.innerHTML = `<div class="page"><p class="wrap" style="padding:64px 0">No se pudo cargar el capítulo. Compruebe su conexión y recargue la página. <a href="#/dersler/${m[1]}">Índice →</a></p></div>`; });
      return;
    }
    const k = anahtar(), S = SAYFALAR[k];
    const bas = S.grup
      ? `<header class="wrap page-head"><p class="eyebrow">${S.eyebrow || ''}</p><h1>${S.baslik}</h1>${S.lede ? `<p class="lede">${REF(S.lede)}</p>` : ''}${sekmeler(S.grup, S.sekme || k)}</header>`
      : '';
    /* çeviri sürümünde henüz çevrilmemiş ders yedek dilde açılır (EDAIC_YEDEK): kısa not */
    const Y = window.EDAIC_YEDEK, cevrilmedi = Y && m && window.CEVRILEN && !window.CEVRILEN.includes(MODUL[m[1]].on + m[2])
      ? `<p class="wrap cev-not" role="note">${Y.not}</p>` : '';
    view.innerHTML = `<div class="page">${cevrilmedi}${bas}${REF(S.html)}</div>`;
    view.querySelectorAll('[data-viz]').forEach((el) => {
      const f = VIZ[el.dataset.viz];
      if (!f) { el.textContent = 'Componente no encontrado: ' + el.dataset.viz; return; }
      try { temizle.push(f(el) || (() => {})); } catch (e) { console.error('[EDAIC] ' + el.dataset.viz, e); el.textContent = 'No se pudo cargar este componente.'; }
    });
    /* ders sayıları (ana sayfa): data/dersler/hazir.js listelerinden */
    view.querySelectorAll('[data-sayi]').forEach((el) => {
      const ad = el.dataset.sayi, n = ad === 'toplam' ? Object.values(MODUL).reduce((t, m) => t + m.hazir().length, 0) : (window[ad] || []).length;
      if (n) el.textContent = n;
    });
    document.querySelectorAll('.topnav a[data-tab]').forEach((a) => { if (a.dataset.tab === S.grup) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current'); });
    document.title = k === 'giris' ? SITE : S.baslik + ' · ' + SITE;
    window.scrollTo(0, 0);
  }

  /* kaynak açılır kutusu */
  let pop = null;
  function kapatPop() { if (pop) { pop.remove(); pop = null; } }
  function acPop(btn) {
    kapatPop();
    const K = KAYNAKLAR[btn.dataset.k];
    if (!K) return;
    pop = document.createElement('div');
    pop.className = 'ref-pop'; pop.setAttribute('role', 'dialog'); pop.setAttribute('aria-label', 'Fuente');
    pop.innerHTML = `<b>${btn.dataset.k}${btn.dataset.s ? ' · ' + btn.dataset.s : ''}</b><div>${K.ad}</div><div class="muted">${K.tur} · ${K.tarih}</div>${K.url ? `<a href="${K.url}" target="_blank" rel="noopener">Abrir el documento ↗</a> · ` : ''}<a href="#/kaynaklar">Todas las fuentes</a>`;
    document.body.appendChild(pop);
    const r = btn.getBoundingClientRect(), w = pop.offsetWidth;
    const left = Math.max(12, Math.min(window.scrollX + r.left - 20, window.scrollX + document.documentElement.clientWidth - w - 12));
    pop.style.left = left + 'px';
    pop.style.top = window.scrollY + r.bottom + 8 + 'px';
  }
  document.addEventListener('click', (e) => {
    const b = e.target.closest('.ref');
    if (b) { e.stopPropagation(); if (pop && pop.dataset.for === b.dataset.k + b.dataset.s) { kapatPop(); return; } acPop(b); if (pop) pop.dataset.for = b.dataset.k + b.dataset.s; return; }
    if (pop && !e.target.closest('.ref-pop')) kapatPop();
  });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') kapatPop(); });
  /* sayfa içi bağlantılar: adres çubuğundaki #/rota bozulmasın diye kaydırma düğmeyle yapılır */
  document.addEventListener('click', (e) => {
    const b = e.target.closest('[data-scroll]'); if (!b) return;
    const h = document.getElementById(b.dataset.scroll); if (h) h.scrollIntoView({ behavior: 'smooth', block: 'start' });
  });
  window.addEventListener('resize', kapatPop);

  window.addEventListener('hashchange', ciz);
  ciz();
  // dil seçici: öteki dile geçerken aynı sayfada kal (rota korunur)
  document.querySelectorAll('.lang-switch a').forEach((a) => a.addEventListener('click', () => { a.href = a.getAttribute('href').split('#')[0] + location.hash; }));
  window.EDAIC_APP = { ciz };
})();
