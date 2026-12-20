/* EDAIC’e Hazırlık Atlası · Soru bankası ve deneme sınavı (#/sorular).
   Sorular derslerdeki MTF'lerden toplanır: node tools/soru-bankasi.cjs → data/soru-bankasi.js (dil klasörü başına; sayfa açılınca yüklenir).
   İlerleme tarayıcıda saklanır (localStorage 'edaic-soru-v1'). Arayüz yazıları aşağıdaki üç dilli tablodadır. */
(function () {
  'use strict';
  const DIL = ({ en: 'en', es: 'es' })[document.documentElement.lang] || 'tr';
  const T = {
    tr: {
      nav: 'Soru bankası', eyebrow: 'Part I · MTF pratiği', baslik: 'Soru bankası ve deneme sınavı',
      lede: 'Atlastaki derslerin bütün çoktan doğru–yanlış (MTF) soruları tek yerde. Konu seçip pratik yapın ya da süreli bir deneme çözün; yanlış yaptıklarınız ayrıca listelenir. Sorular bu atlas için yazılmıştır, resmi sınav sorusu değildir.',
      yukleniyor: 'Sorular yükleniyor…', yuklenemedi: 'Sorular yüklenemedi. Bağlantınızı kontrol edip sayfayı yenileyin.',
      kagit: 'Kâğıt', ikisi: 'İkisi', konu: 'Konular', havuz: 'Hangi sorular', tum: 'Tümü', yeni: 'Hiç çözmediklerim', yanlis: 'Tam puan alamadıklarım',
      sayi: 'Soru sayısı', kip: 'Kip', pratik: 'Pratik · her sorudan sonra cevap', deneme: 'Deneme · süreli, puan sonda',
      sure: 'Süre', bilgisayar: 'Bilgisayar · 1,5 dk/soru', kagitS: 'Kâğıt · 2 dk/soru', suresiz: 'Süresiz',
      sureNot: 'Gerçek sınavda her kâğıt 60 sorudur; bilgisayarda 90, kâğıt üzerinde 120 dakika sürer.',
      basla: 'Başla', yok: 'Bu seçimde soru yok.', secili: (n) => `Seçime uyan ${n} soru`,
      ozet: (c, t, y) => `Çözülen ${c} / ${t} soru · tam puan alınamayan ${y}`,
      sifirla: 'İlerlemeyi sıfırla', emin: 'Emin misiniz? Tekrar basın',
      soru: (i, n) => `Soru ${i} / ${n}`, D: 'D', Y: 'Y', Dt: 'Doğru', Yt: 'Yanlış',
      kontrol: 'Kontrol et', sonraki: 'Sonraki →', onceki: '← Önceki', bitir: 'Sınavı bitir', sonuc: 'Sonucu gör',
      derse: 'Derse git', bos: 'boş · 0', yanlisP: 'yanlış · 0',
      puan: 'Puan', dogru: 'Doğru', yanlisK: 'Yanlış', bosK: 'Boş', sureBitti: 'Süre doldu.',
      puanNot: 'Her doğru önerme +1; yanlış ve boş 0 puandır, negatif puan yoktur. Gerçek sınavın geçme eşiği her yıl ayrıca belirlenir; burada eşik verilmez.',
      konuBasina: 'Konuya göre', tekrar: 'Tam puan alamadıklarımı yeniden çöz', yeniOturum: 'Yeni oturum', cevaplar: 'Sorular ve açıklamalar',
      kalan: 'kalan süre', ornek: 'ÖRNEK · bu atlas için yazıldı, resmi soru değildir',
    },
    en: {
      nav: 'Question bank', eyebrow: 'Part I · MTF practice', baslik: 'Question bank and mock exam',
      lede: 'Every multiple true–false (MTF) question from the atlas lessons in one place. Pick topics and practise, or sit a timed mock; the questions you got wrong are listed separately. The questions were written for this atlas and are not official exam questions.',
      yukleniyor: 'Loading questions…', yuklenemedi: 'The questions could not be loaded. Check your connection and refresh the page.',
      kagit: 'Paper', ikisi: 'Both', konu: 'Topics', havuz: 'Which questions', tum: 'All', yeni: 'Not yet answered', yanlis: 'Not fully correct',
      sayi: 'Number of questions', kip: 'Mode', pratik: 'Practice · answers after each question', deneme: 'Mock · timed, score at the end',
      sure: 'Time', bilgisayar: 'Computer · 1.5 min/question', kagitS: 'Paper · 2 min/question', suresiz: 'Untimed',
      sureNot: 'In the real exam each paper has 60 questions and lasts 90 minutes on computer or 120 minutes on paper.',
      basla: 'Start', yok: 'No questions match this selection.', secili: (n) => `${n} questions match`,
      ozet: (c, t, y) => `Answered ${c} / ${t} questions · not fully correct ${y}`,
      sifirla: 'Reset progress', emin: 'Are you sure? Press again',
      soru: (i, n) => `Question ${i} / ${n}`, D: 'T', Y: 'F', Dt: 'True', Yt: 'False',
      kontrol: 'Check', sonraki: 'Next →', onceki: '← Previous', bitir: 'Finish exam', sonuc: 'See result',
      derse: 'Go to lesson', bos: 'blank · 0', yanlisP: 'wrong · 0',
      puan: 'Score', dogru: 'Correct', yanlisK: 'Wrong', bosK: 'Blank', sureBitti: 'Time is up.',
      puanNot: 'Each correct statement scores +1; wrong and blank answers score 0, with no negative marking. The real pass mark is set separately each year; no threshold is given here.',
      konuBasina: 'By topic', tekrar: 'Retry the ones not fully correct', yeniOturum: 'New session', cevaplar: 'Questions and explanations',
      kalan: 'time left', ornek: 'EXAMPLE · written for this atlas, not an official question',
    },
    es: {
      nav: 'Banco de preguntas', eyebrow: 'Part I · práctica MTF', baslik: 'Banco de preguntas y examen de prueba',
      lede: 'Todas las preguntas de verdadero–falso múltiple (MTF) de las lecciones del atlas en un solo lugar. Elija temas y practique, o haga un examen de prueba cronometrado; las preguntas falladas se listan aparte. Las preguntas se escribieron para este atlas y no son preguntas oficiales del examen.',
      yukleniyor: 'Cargando preguntas…', yuklenemedi: 'No se pudieron cargar las preguntas. Compruebe la conexión y recargue la página.',
      kagit: 'Paper', ikisi: 'Ambos', konu: 'Temas', havuz: 'Qué preguntas', tum: 'Todas', yeni: 'Sin responder', yanlis: 'Sin puntuación completa',
      sayi: 'Número de preguntas', kip: 'Modo', pratik: 'Práctica · respuestas tras cada pregunta', deneme: 'Prueba · cronometrada, nota al final',
      sure: 'Tiempo', bilgisayar: 'Ordenador · 1,5 min/pregunta', kagitS: 'Papel · 2 min/pregunta', suresiz: 'Sin tiempo',
      sureNot: 'En el examen real cada paper tiene 60 preguntas y dura 90 minutos en ordenador o 120 minutos en papel.',
      basla: 'Empezar', yok: 'Ninguna pregunta coincide con esta selección.', secili: (n) => `${n} preguntas coinciden`,
      ozet: (c, t, y) => `Respondidas ${c} / ${t} preguntas · sin puntuación completa ${y}`,
      sifirla: 'Reiniciar progreso', emin: '¿Seguro? Pulse otra vez',
      soru: (i, n) => `Pregunta ${i} / ${n}`, D: 'V', Y: 'F', Dt: 'Verdadero', Yt: 'Falso',
      kontrol: 'Comprobar', sonraki: 'Siguiente →', onceki: '← Anterior', bitir: 'Terminar examen', sonuc: 'Ver resultado',
      derse: 'Ir a la lección', bos: 'en blanco · 0', yanlisP: 'incorrecta · 0',
      puan: 'Puntuación', dogru: 'Correctas', yanlisK: 'Incorrectas', bosK: 'En blanco', sureBitti: 'Se acabó el tiempo.',
      puanNot: 'Cada afirmación correcta suma +1; las incorrectas y en blanco valen 0, sin puntuación negativa. El aprobado real se fija aparte cada año; aquí no se da umbral.',
      konuBasina: 'Por tema', tekrar: 'Repetir las que no tuvieron puntuación completa', yeniOturum: 'Nueva sesión', cevaplar: 'Preguntas y explicaciones',
      kalan: 'tiempo restante', ornek: 'EJEMPLO · escrita para este atlas, no es una pregunta oficial',
    },
  }[DIL];
  const MOD = {
    tr: { fizyoloji: 'Fizyoloji', farmakoloji: 'Farmakoloji', fizik: 'Fizik ve klinik ölçüm', anatomi: 'Anatomi', klinik: 'Klinik anesteziyoloji', yogun: 'Yoğun bakım', resus: 'Resüsitasyon ve acil tıp', agri: 'Ağrı', literatur: 'Güncel literatür' },
    en: { fizyoloji: 'Physiology', farmakoloji: 'Pharmacology', fizik: 'Physics and clinical measurement', anatomi: 'Anatomy', klinik: 'Clinical anaesthesiology', yogun: 'Intensive care', resus: 'Resuscitation and emergency medicine', agri: 'Pain', literatur: 'Current literature' },
    es: { fizyoloji: 'Fisiología', farmakoloji: 'Farmacología', fizik: 'Física y medición clínica', anatomi: 'Anatomía', klinik: 'Anestesia clínica', yogun: 'Cuidados intensivos', resus: 'Reanimación y urgencias', agri: 'Dolor', literatur: 'Literatura actual' },
  }[DIL];
  const PAPER = { A: ['fizyoloji', 'farmakoloji', 'fizik', 'anatomi'], B: ['klinik', 'yogun', 'resus', 'agri', 'literatur'] };
  const SIRA = PAPER.A.concat(PAPER.B);
  const L = 'ABCDE';
  const yuz = (n) => (DIL === 'tr' ? '%' + n : DIL === 'es' ? n + ' %' : n + '%');
  const BAS = /^(Doğru|Yanlış|True|False|Verdadero|Falso)\s*[.:,;]\s*/; // açıklamanın başındaki etiket: kendi etiketimiz yazılır
  const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  const REF = (s) => (window.REF ? window.REF(s) : s);
  const mmss = (s) => { s = Math.max(0, Math.ceil(s)); return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); };

  /* ilerleme: { soruId: [görülme, son puan 0–5] } */
  const ANAH = 'edaic-soru-v1';
  const oku = () => { try { return JSON.parse(localStorage.getItem(ANAH)) || {}; } catch (e) { return {}; } };
  const yaz = (d) => { try { localStorage.setItem(ANAH, JSON.stringify(d)); } catch (e) { /* gizli pencere: ilerleme saklanmaz */ } };
  function kaydet(q, puan) { const d = oku(); const r = d[q.i] || [0, 0]; d[q.i] = [r[0] + 1, puan]; yaz(d); }

  /* veriyi bir kez yükle */
  let yukPromise = null;
  function yukle() {
    if (window.SORU_BANKASI) return Promise.resolve();
    if (yukPromise) return yukPromise;
    return (yukPromise = new Promise((ok, no) => {
      const s = document.createElement('script'); s.src = 'data/soru-bankasi.js'; s.async = true;
      s.onload = ok; s.onerror = () => { yukPromise = null; no(new Error('soru-bankasi')); }; document.head.appendChild(s);
    }));
  }

  /* oturum, sayfadan çıkıp dönünce sürsün diye bileşenin dışında tutulur */
  const ayar = { paper: 'A', konular: null, havuz: 'tum', sayi: 20, kip: 'pratik', sure: 90 };
  let O = null; // { sorular, cevap[[]], kontrol[], i, kip, bitis(ms)|0, bitti }

  const havuzSay = (mods) => {
    const d = oku();
    return window.SORU_BANKASI.filter((q) => mods.includes(q.m) && (ayar.havuz === 'tum' || (ayar.havuz === 'yeni' ? !d[q.i] : d[q.i] && d[q.i][1] < 5)));
  };
  const secMods = () => (ayar.konular || PAPER.A.concat(PAPER.B)).filter((m) => ayar.paper === 'AB' || PAPER[ayar.paper].includes(m));
  const karistir = (a) => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const puanla = (q, c) => q.o.reduce((t, o, k) => t + (c[k] !== null && c[k] === o[1] ? 1 : 0), 0);

  function baslat(liste) {
    const sec = liste || karistir(havuzSay(secMods())).slice(0, ayar.sayi);
    if (!sec.length) return false;
    O = { sorular: sec, cevap: sec.map(() => [null, null, null, null, null]), kontrol: sec.map(() => false), i: 0, kip: ayar.kip, bitti: false,
      bitis: ayar.kip === 'deneme' && ayar.sure ? Date.now() + sec.length * ayar.sure * 1000 : 0 };
    return true;
  }
  function bitir() {
    if (!O || O.bitti) return;
    O.bitti = true;
    O.sorular.forEach((q, k) => { if (O.cevap[k].some((v) => v !== null)) kaydet(q, puanla(q, O.cevap[k])); }); // yalnız deneme; hiç işaretlenmeyen soru 'çözülmemiş' kalır
  }

  const seg = (ad, secenek, deger) => `<div class="seg" role="group" data-ayar="${ad}">${secenek.map(([v, t]) => `<button type="button" data-v="${v}" aria-pressed="${String(v) === String(deger)}">${t}</button>`).join('')}</div>`;

  function kurHtml() {
    const tumMods = ayar.paper === 'AB' ? PAPER.A.concat(PAPER.B) : PAPER[ayar.paper];
    const secili = secMods(), d = oku(), S = window.SORU_BANKASI;
    const n = havuzSay(secili).length;
    const cozulen = S.filter((q) => d[q.i]).length, eksik = S.filter((q) => d[q.i] && d[q.i][1] < 5).length;
    const say = (m) => S.filter((q) => q.m === m).length;
    return `<div class="sb-kur card">
      <div class="sb-satir"><span class="sb-et">${T.kagit}</span>${seg('paper', [['A', 'Paper A'], ['B', 'Paper B'], ['AB', T.ikisi]], ayar.paper)}</div>
      <div class="sb-satir"><span class="sb-et">${T.konu}</span><div class="sb-cips">${tumMods.map((m) => `<label class="sb-cip"><input type="checkbox" data-konu="${m}"${secili.includes(m) ? ' checked' : ''}> ${MOD[m]} <span class="muted">${say(m)}</span></label>`).join('')}</div></div>
      <div class="sb-satir"><span class="sb-et">${T.havuz}</span>${seg('havuz', [['tum', T.tum], ['yeni', T.yeni], ['yanlis', T.yanlis]], ayar.havuz)}</div>
      <div class="sb-satir"><span class="sb-et">${T.sayi}</span>${seg('sayi', [[10, 10], [20, 20], [30, 30], [60, 60]], ayar.sayi)}</div>
      <div class="sb-satir"><span class="sb-et">${T.kip}</span>${seg('kip', [['pratik', T.pratik], ['deneme', T.deneme]], ayar.kip)}</div>
      ${ayar.kip === 'deneme' ? `<div class="sb-satir"><span class="sb-et">${T.sure}</span><div>${seg('sure', [[90, T.bilgisayar], [120, T.kagitS], [0, T.suresiz]], ayar.sure)}<p class="small muted sb-not">${T.sureNot}</p></div></div>` : ''}
      <div class="btn-row sb-basla"><button type="button" class="btn" data-a="basla"${n ? '' : ' disabled'}>${T.basla}</button><span class="muted">${n ? T.secili(n) : T.yok}</span></div>
    </div>
    <p class="small muted sb-ozet">${T.ozet(cozulen, S.length, eksik)} · <button type="button" class="sb-link" data-a="sifirla">${T.sifirla}</button></p>`;
  }

  function soruHtml(q, k, sonuc) {
    const c = O.cevap[k], acik = sonuc || O.kontrol[k];
    return `<div class="mtf${acik ? ' scored' : ''}" data-k="${k}">
      <div class="mtf-meta">${T.ornek} · Paper ${esc(q.p)} · ${esc(MOD[q.m])}${q.s ? ' · ' + REF(esc(q.s)) : ''}</div>
      <div class="mtf-stem">${k + 1}. ${esc(q.k)}</div>
      ${q.o.map((o, j) => {
        let res = '';
        if (acik) res = c[j] === null ? `<span class="res bos">${T.bos}</span>` : c[j] === o[1] ? '<span class="res ok">+1</span>' : `<span class="res no">${T.yanlisP}</span>`;
        const dogru = acik ? ` <b class="sb-dc">${o[1] ? T.Dt : T.Yt}</b>` : '';
        return `<div class="mtf-row" data-j="${j}"><span class="let">${L[j]}</span><span class="txt">${esc(o[0])}${res}</span><span class="tf" role="group" aria-label="${L[j]}"><button type="button" data-v="1" aria-pressed="${c[j] === 1}" title="${T.Dt}"${acik ? ' disabled' : ''}>${T.D}</button><button type="button" data-v="0" aria-pressed="${c[j] === 0}" title="${T.Yt}"${acik ? ' disabled' : ''}>${T.Y}</button></span><span class="why">${dogru} ${REF(esc(o[2].replace(BAS, '')))}</span></div>`;
      }).join('')}
      ${acik ? `<p class="sb-ders"><a href="#/dersler/${encodeURIComponent(q.m)}/${encodeURIComponent(q.d)}" target="_blank" rel="noopener">${T.derse}: ${esc(q.b || MOD[q.m])} ↗</a></p>` : ''}
    </div>`;
  }

  function calismaHtml() {
    const q = O.sorular[O.i], n = O.sorular.length, son = O.i === n - 1;
    const ust = `<div class="sb-ust"><b>${T.soru(O.i + 1, n)}</b>${O.bitis ? `<span class="sb-saat" aria-label="${T.kalan}">⏱ <span data-saat>${mmss((O.bitis - Date.now()) / 1000)}</span></span>` : ''}<div class="sb-bar"><i style="width:${((O.i + 1) / n) * 100}%"></i></div></div>`;
    let alt;
    if (O.kip === 'pratik') {
      alt = O.kontrol[O.i]
        ? `<button type="button" class="btn" data-a="${son ? 'sonuc' : 'sonraki'}">${son ? T.sonuc : T.sonraki}</button>`
        : `<button type="button" class="btn" data-a="kontrol">${T.kontrol}</button>`;
      if (O.kontrol[O.i]) { const p = puanla(q, O.cevap[O.i]); alt += `<span class="sb-puan"><b>${p}/5</b></span>`; }
      if (!(son && O.kontrol[O.i]) && (O.kontrol.some(Boolean) || O.cevap[O.i].some((v) => v !== null))) alt += `<button type="button" class="btn ghost sb-sag" data-a="sonuc">${T.sonuc}</button>`;
    } else {
      alt = `${O.i ? `<button type="button" class="btn ghost" data-a="onceki">${T.onceki}</button>` : ''}${son ? '' : `<button type="button" class="btn ghost" data-a="sonraki">${T.sonraki}</button>`}<button type="button" class="btn" data-a="bitir">${T.bitir}</button>`;
    }
    const izgara = O.kip === 'deneme' && n > 1 ? `<div class="sb-izgara">${O.sorular.map((_, k) => `<button type="button" data-git="${k}" class="${O.cevap[k].some((v) => v !== null) ? 'dolu' : ''}" aria-current="${k === O.i}">${k + 1}</button>`).join('')}</div>` : '';
    return `<div class="sb-calis">${ust}${soruHtml(q, O.i)}<div class="btn-row sb-alt">${alt}</div>${izgara}</div>`;
  }

  function sonucHtml() {
    const n = O.sorular.length;
    let ok = 0, yan = 0, bos = 0; const km = {};
    O.sorular.forEach((q, k) => {
      const c = O.cevap[k]; const r = km[q.m] || (km[q.m] = [0, 0]);
      q.o.forEach((o, j) => { if (c[j] === null) bos++; else if (c[j] === o[1]) ok++; else yan++; });
      r[0] += puanla(q, c); r[1] += 5;
    });
    const yuzde = Math.round((ok / (5 * n)) * 100), eksik = O.sorular.filter((q, k) => puanla(q, O.cevap[k]) < 5).length;
    return `<div class="sb-sonuc card">${O.zaman ? `<p class="muted">${T.sureBitti}</p>` : ''}
      <div class="mtf-score"><span class="big">${ok}/${5 * n}</span><span><b>${yuz(yuzde)}</b> · ${T.dogru} ${ok} · ${T.yanlisK} ${yan} · ${T.bosK} ${bos}</span><span class="small muted" style="flex-basis:100%">${T.puanNot}</span></div>
      ${Object.keys(km).length > 1 ? `<h3 class="sb-h">${T.konuBasina}</h3><div class="sb-konular">${Object.entries(km).sort((a, b) => SIRA.indexOf(a[0]) - SIRA.indexOf(b[0])).map(([m, [p, t]]) => `<div class="sb-konu"><span>${MOD[m]}</span><span class="sb-bar"><i style="width:${(p / t) * 100}%"></i></span><b>${yuz(Math.round((p / t) * 100))}</b></div>`).join('')}</div>` : ''}
      <div class="btn-row" style="margin-top:16px">${eksik ? `<button type="button" class="btn" data-a="tekrar">${T.tekrar} (${eksik})</button>` : ''}<button type="button" class="btn ghost" data-a="yeni">${T.yeniOturum}</button></div>
    </div>
    <h3 class="wrap-h sb-h">${T.cevaplar}</h3>
    ${O.sorular.map((q, k) => `<div class="sb-kart">${soruHtml(q, k, true)}</div>`).join('')}`;
  }

  window.VIZ = window.VIZ || {};
  window.VIZ.soruBankasi = (el) => {
    let saat = null, sifirOnay = false;
    let kapandi = false;
    const sureDoldu = () => { if (O && !O.bitti && O.bitis && Date.now() >= O.bitis) { O.zaman = true; bitir(); return true; } return false; };
    const ciz = () => {
      sifirOnay = false; sureDoldu();
      if (!O) el.innerHTML = kurHtml();
      else if (O.bitti) el.innerHTML = sonucHtml();
      else el.innerHTML = calismaHtml();
    };
    const tik = () => {
      if (!O || O.bitti || !O.bitis) return;
      const k = (O.bitis - Date.now()) / 1000, s = el.querySelector('[data-saat]');
      if (s) s.textContent = mmss(k);
      if (k <= 0) { sureDoldu(); ciz(); window.scrollTo(0, el.offsetTop - 80); }
    };
    el.innerHTML = `<p class="muted">${T.yukleniyor}</p>`;
    yukle().then(() => { if (kapandi) return; ciz(); saat = setInterval(tik, 1000); }).catch(() => { el.innerHTML = `<p>${T.yuklenemedi}</p>`; });
    const ustaGit = () => { const r = el.getBoundingClientRect(); if (r.top < 0) window.scrollTo(0, window.scrollY + r.top - 90); };

    el.addEventListener('click', (e) => {
      if (sureDoldu()) { ciz(); return; }
      const sg = e.target.closest('[data-ayar] button');
      if (sg) {
        const ad = sg.parentElement.dataset.ayar, v = sg.dataset.v;
        ayar[ad] = ad === 'sayi' || ad === 'sure' ? +v : v;
        if (ad === 'paper') ayar.konular = null;
        ciz(); return;
      }
      const tf = e.target.closest('.tf button');
      if (tf && O && !O.bitti) {
        const j = +tf.closest('.mtf-row').dataset.j, v = +tf.dataset.v, c = O.cevap[O.i];
        if (O.kontrol[O.i]) return;
        c[j] = c[j] === v ? null : v; ciz(); return;
      }
      const g = e.target.closest('[data-git]');
      if (g) { O.i = +g.dataset.git; ciz(); ustaGit(); return; }
      const a = e.target.closest('[data-a]'); if (!a) return;
      const act = a.dataset.a;
      if (act === 'basla') { if (baslat()) { ciz(); ustaGit(); } return; }
      if (act === 'sifirla') {
        if (!sifirOnay) { sifirOnay = true; a.textContent = T.emin; return; }
        try { localStorage.removeItem(ANAH); } catch (er) { /* yok */ }
        ciz(); return;
      }
      if (act === 'kontrol') { O.kontrol[O.i] = true; kaydet(O.sorular[O.i], puanla(O.sorular[O.i], O.cevap[O.i])); ciz(); return; }
      if (act === 'sonraki') { O.i++; ciz(); ustaGit(); return; }
      if (act === 'onceki') { O.i--; ciz(); ustaGit(); return; }
      if (act === 'bitir' || act === 'sonuc') {
        if (O.kip === 'pratik') { // pratikte yalnız kontrol edilen sorular sonuca girer; işaretlenmiş açık soru önce kontrol edilir
          if (!O.kontrol[O.i] && O.cevap[O.i].some((v) => v !== null)) { O.kontrol[O.i] = true; kaydet(O.sorular[O.i], puanla(O.sorular[O.i], O.cevap[O.i])); }
          const k = O.sorular.map((_, i) => i).filter((i) => O.kontrol[i]);
          if (!k.length) { O = null; ciz(); return; }
          O.sorular = k.map((i) => O.sorular[i]); O.cevap = k.map((i) => O.cevap[i]); O.kontrol = k.map(() => true); O.bitti = true;
        } else bitir();
        ciz(); ustaGit(); return;
      }
      if (act === 'tekrar') { const l = O.sorular.filter((q, k) => puanla(q, O.cevap[k]) < 5); baslat(l); ciz(); ustaGit(); return; }
      if (act === 'yeni') { O = null; ciz(); ustaGit(); }
    });
    el.addEventListener('change', (e) => {
      const cb = e.target.closest('[data-konu]'); if (!cb) return;
      const tum = ayar.paper === 'AB' ? PAPER.A.concat(PAPER.B) : PAPER[ayar.paper];
      ayar.konular = tum.filter((m) => (m === cb.dataset.konu ? cb.checked : secMods().includes(m)));
      ciz();
    });
    return () => { kapandi = true; if (saat) clearInterval(saat); };
  };

  window.SAYFALAR = window.SAYFALAR || {};
  window.SAYFALAR.sorular = { grup: 'sorular', eyebrow: T.eyebrow, baslik: T.baslik, lede: T.lede, html: '<section class="wrap sb"><div data-viz="soruBankasi"></div></section>' };
  /* üst menüye bağlantı (her dilde aynı dosya; index.html'e ayrı çeviri gerekmez) */
  const nav = document.querySelector('.topnav a[data-tab="dersler"]');
  if (nav && !document.querySelector('.topnav a[data-tab="sorular"]')) {
    const a = document.createElement('a'); a.href = '#/sorular'; a.dataset.tab = 'sorular'; a.textContent = T.nav; nav.after(a);
  }
})();
