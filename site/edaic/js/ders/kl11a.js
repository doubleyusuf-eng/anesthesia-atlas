(function () {
  'use strict';
  const VIZ = window.VIZ;
  const dalMetin = (id, k) => {
    const D = typeof KL11A_DALLAR !== 'undefined' ? KL11A_DALLAR : (window.KL11A_DALLAR || {});
    return ((D[id] || [])[k] || [])[3] || '';
  };
  const mid = { a: 'middle' };
  const P = (S, d, fill, stroke, w = 2, ek = '') =>
    `<path d="${d}" style="fill:${S.renk(fill)};stroke:${S.renk(stroke)};stroke-width:${w};stroke-linejoin:round;stroke-linecap:round${ek}"/>`;
  const tup = (S, d, renk, w) => P(S, d, 'none', renk, w) + P(S, d, 'none', renk + '-soft', w - 4);
  const g = (x, y, ic, sc = 1) => `<g transform="translate(${x} ${y})${sc !== 1 ? ` scale(${sc})` : ''}">${ic}</g>`;
  const hale = (S, x, y, r, t) =>
    `<circle cx="${x}" cy="${y}" r="${S.f(r + 3 * Math.sin(t * 3))}" style="fill:${S.renk('accent-soft')};fill-opacity:.55;stroke:${S.renk('accent')};stroke-width:2.5;stroke-dasharray:6 4"/>`;
  // Böbrek (fasulye biçimi, hilus solda) ve karaciğer konturu, (0,0) merkezli
  const BOBREK = 'M0 -56C30 -56 46 -28 45 0C44 30 30 56 0 56C-22 56 -32 42 -26 26C-22 16 -34 10 -34 0C-34 -10 -22 -16 -26 -26C-32 -42 -22 -56 0 -56Z';
  const PIRAMIT = ['M22 -40L36 -22L-8 -6Z', 'M42 -8L42 10L-6 2Z', 'M36 22L22 40L-8 8Z'];
  const bobrek = (S, on) => P(S, BOBREK, 'clin-soft', on ? 'accent' : 'clin', on ? 3.5 : 2)
    + PIRAMIT.map((d) => P(S, d, 'paper', 'clin', 1.2)).join('')
    + P(S, 'M-26 -12C-16 -8 -16 8 -26 14', 'warn-soft', 'warn', 2);
  const KARACIGER = 'M-72 8C-74 -26 -30 -40 10 -36C50 -32 78 -18 72 0C50 6 20 20 -14 28C-44 34 -70 28 -72 8Z';

  /* ---------- 1) Nedene yönelik inceleme: şüphe → hedef doku → örnek ve test (Şekil 31–1) ---------- */
  const NEDEN = [
    { ad: 'Başlangıç', hedef: ['bobrek', 'ureter', 'mesane'], ornek: ['kan', 'idrar', 'usg'], test: ['Kan sayımı, idrar çubuğu,', 'sediment, renal USG,', 'serum kalsiyumu'] },
    { ad: 'İmmün neden', hedef: ['glom'], ornek: ['kan', 'biyopsi'], test: ['ANCA, ANA, anti-GBM, C3/C4,', 'anti-dsDNA, ENA, Ig,', 'hepatit/HIV ± biyopsi'] },
    { ad: 'İnterstisyel nefrit', hedef: ['inter'], ornek: ['kan', 'idrar', 'biyopsi'], test: ['Kanda ve idrarda', 'eozinofil', '± böbrek biyopsisi'] },
    { ad: 'Kompartman', hedef: ['mesane'], ornek: ['basinc'], test: ['Mesane içi basınç', '(abdominal kompartman', 'sendromu)'] },
    { ad: 'TTP / HÜS', hedef: ['dolasim'], ornek: ['kan'], test: ['Eritrosit fragmanı, LDH,', 'trombosit, retikülosit,', 'haptoglobin, bilirubin'] },
    { ad: 'Miyelom', hedef: ['bobrek'], ornek: ['kan', 'idrar', 'biyopsi'], test: ['Serum ve idrar', 'protein elektroforezi', '± böbrek biyopsisi'] },
    { ad: 'Sepsis', hedef: ['dolasim', 'mesane'], ornek: ['kan', 'idrar'], test: ['Kan ve idrar kültürleri,', 'inflamasyon belirteçleri'] },
    { ad: 'Kas hasarı', hedef: ['kas'], ornek: ['kan'], test: ['Kreatin kinaz (CK),', 'miyoglobin'] },
    { ad: 'Kalp', hedef: ['kalp'], ornek: ['kan', 'eko'], test: ['Troponin, CK-MB,', 'NT-proBNP,', 'kalp görüntülemesi'] }
  ];
  // Örnek simgeleri (yerel 0,0 sol üst; ≈34×50)
  const SIMGE = {
    kan: (S) => `<rect x="10" y="4" width="16" height="10" rx="2" style="fill:${S.renk('basic')}"/>`
      + `<rect x="10" y="12" width="16" height="40" rx="8" style="fill:${S.renk('paper')};stroke:${S.renk('ink')};stroke-width:1.5"/>`
      + `<rect x="12" y="28" width="12" height="22" rx="6" style="fill:${S.renk('crit')}"/>`,
    idrar: (S) => `<rect x="2" y="6" width="32" height="7" rx="2" style="fill:${S.renk('muted')}"/>`
      + P(S, 'M4 14L32 14L29 50L7 50Z', 'paper', 'ink', 1.5) + P(S, 'M6 28L30 28L29 49L7 49Z', 'warn-soft', 'none', 0)
      + P(S, 'M6 28L30 28', 'none', 'warn', 1.5),
    usg: (S) => P(S, 'M10 4L26 4L26 26C26 36 10 36 10 26Z', 'line', 'ink', 1.5) + P(S, 'M18 4L18 -4', 'none', 'ink', 2)
      + P(S, 'M10 34L2 52M18 36L18 54M26 34L34 52', 'none', 'accent', 1.5, ';stroke-dasharray:3 3'),
    eko: (S) => SIMGE.usg(S),
    biyopsi: (S) => P(S, 'M4 50L26 12', 'none', 'ink', 2) + `<rect x="22" y="2" width="12" height="16" rx="3" transform="rotate(30 28 10)" style="fill:${S.renk('accent-soft')};stroke:${S.renk('ink')};stroke-width:1.5"/>`,
    basinc: (S) => `<circle cx="18" cy="20" r="16" style="fill:${S.renk('paper')};stroke:${S.renk('ink')};stroke-width:1.5"/>`
      + P(S, 'M8 26A11 11 0 1 1 28 26', 'none', 'muted', 1.5) + P(S, 'M18 20L27 12', 'none', 'crit', 2.5)
      + P(S, 'M18 36L18 52', 'none', 'warn', 4)
  };
  const SIMGE_AD = { kan: 'Kan', idrar: 'İdrar', usg: 'USG', eko: 'Eko', biyopsi: 'Biyopsi', basinc: 'Basınç' };

  function anatomi(S, t, H) {
    const on = (k) => H.includes(k);
    let s = '';
    if (on('kalp')) s += hale(S, 68, 104, 52, t);
    if (on('bobrek')) s += hale(S, 266, 140, 64, t);
    if (on('mesane')) s += hale(S, 248, 290, 42, t);
    if (on('ureter')) s += hale(S, 242, 222, 30, t);
    if (on('kas')) s += hale(S, 62, 250, 56, t);
    // kalp (iki karıncıklı kontur) ve aort kavsi
    // kalp: atriyumlar üstte, tepe sol altta, interventriküler oluk
    s += P(S, 'M44 74C30 88 26 120 44 146C52 158 62 162 70 158C90 146 110 122 114 98C117 80 108 66 92 62C80 58 70 64 62 62C54 60 48 66 44 74Z', 'crit-soft', on('kalp') ? 'accent' : 'crit', on('kalp') ? 3.5 : 2)
      + P(S, 'M46 72C40 58 56 50 66 58M92 62C100 50 116 56 112 72', 'clin-soft', 'crit', 1.5)
      + P(S, 'M84 70C80 98 74 128 62 156', 'none', 'crit', 1.5, ';stroke-dasharray:4 3');
    const dol = on('dolasim');
    s += tup(S, 'M84 64C86 30 112 22 136 26C152 28 158 40 158 58L158 300', dol ? 'accent' : 'crit', 14);
    s += tup(S, 'M182 300L182 84C182 70 150 66 112 80', dol ? 'accent' : 'basic', 14);
    s += tup(S, 'M164 132L232 136', dol ? 'accent' : 'crit', 9) + tup(S, 'M188 150L232 146', dol ? 'accent' : 'basic', 9);
    // kas lifi demeti
    s += P(S, 'M14 250C30 224 96 224 112 250C96 276 30 276 14 250Z', 'crit-soft', on('kas') ? 'accent' : 'crit', on('kas') ? 3.5 : 2);
    for (let x = 30; x <= 96; x += 9) s += P(S, `M${x} ${238 + Math.abs(x - 63) / 5}L${x} ${262 - Math.abs(x - 63) / 5}`, 'none', 'crit', 1);
    s += P(S, 'M20 250C44 241 82 241 106 250M20 250C44 259 82 259 106 250', 'none', 'crit', 1);
    s += tup(S, 'M112 252L176 252', 'basic', 7);
    // böbrek, üreter, mesane
    s += g(266, 140, bobrek(S, on('bobrek')));
    s += tup(S, 'M240 158C232 196 252 230 246 270', on('ureter') ? 'accent' : 'warn', 8);
    s += P(S, 'M214 284C214 262 282 262 282 284C282 306 264 318 248 318C232 318 214 306 214 284Z', 'warn-soft', on('mesane') ? 'accent' : 'warn', on('mesane') ? 3.5 : 2)
      + P(S, 'M248 318L248 336', 'none', 'muted', 4);
    // akım
    s += S.akis([[158, 60], [158, 300]], t, { renk: 'crit', n: 4, r: 3, hiz: 0.25 })
      + S.akis([[164, 133], [228, 136]], t, { renk: 'crit', n: 2, r: 2.5, hiz: 0.5 })
      + S.akis([[182, 300], [182, 86]], t, { renk: 'basic', n: 4, r: 3, hiz: 0.25 })
      + S.akis([[240, 160], [236, 200], [248, 236], [246, 268]], t, { renk: 'warn', n: 3, r: 2.5, hiz: 0.3 });
    s += S.t(76, 116, 'Kalp', { ...mid, c: 'b k' }) + S.t(150, 330, 'Aort', { a: 'end', c: 'k m' }) + S.t(190, 330, 'VCI', { c: 'k m' })
      + S.t(266, 76, 'Böbrek', { ...mid, c: 'b k' }) + S.t(254, 230, 'Üreter', { c: 'k m' })
      + S.t(288, 314, 'Mesane', { c: 'b k' }) + S.t(62, 292, 'Kas', { ...mid, c: 'b k' });
    return s;
  }
  function nefron(S, t, H) {
    const on = (k) => H.includes(k);
    let s = `<rect x="0" y="0" width="280" height="204" rx="14" style="fill:${S.renk('paper')};stroke:${S.renk('line')};stroke-width:1.5"/>`;
    s += S.t(268, 22, 'Nefron, büyütülmüş', { a: 'end', c: 'k m' });
    const IC = [[120, 146], [142, 160], [166, 148], [134, 182], [176, 176], [196, 158], [150, 44], [184, 48], [120, 52], [246, 126], [238, 92], [108, 172]];
    IC.forEach(([x, y]) => { s += `<circle cx="${x}" cy="${y}" r="${on('inter') ? 5 : 3}" style="fill:${S.renk(on('inter') ? 'accent' : 'muted')};opacity:${on('inter') ? 0.9 : 0.35}"/>`; });
    if (on('glom')) s += hale(S, 70, 100, 44, t);
    const TUBUL = 'M96 104C112 88 120 122 136 104C150 88 160 120 176 104C190 92 202 96 206 110L206 168C206 188 228 188 228 168L228 74C228 58 250 58 252 72L258 196';
    if (on('tubul')) s += P(S, TUBUL, 'none', 'accent', 18, ';opacity:.45');
    s += tup(S, 'M8 124L50 108', 'crit', 9) + tup(S, 'M50 90L14 66', 'crit', 7)
      + P(S, 'M52 124C80 166 130 190 180 192C214 194 236 190 250 186', 'none', 'basic', 2.5);
    s += P(S, 'M100 88C96 64 76 54 60 58C38 64 32 92 38 112C46 134 72 144 92 132', 'basic-soft', on('glom') ? 'accent' : 'basic', on('glom') ? 3.5 : 3);
    [[64, 90, 9], [78, 102, 9], [60, 108, 8], [74, 84, 7], [84, 92, 7], [70, 116, 7]].forEach(([x, y, r]) => { s += S.daire(x, y, r, { dolgu: 'crit-soft', renk: on('glom') ? 'accent' : 'crit', w: 1.5 }); });
    s += tup(S, TUBUL, 'warn', 10);
    s += S.akis([[96, 104], [136, 104], [176, 104], [206, 110], [206, 176], [228, 176], [228, 70], [252, 72], [258, 196]], t, { renk: 'warn', n: 5, r: 2.5, hiz: 0.18 });
    s += S.t(70, 46, 'Glomerül', { ...mid, c: 'b k' }) + S.t(150, 80, 'Tübül', { ...mid, c: 'b k' }) + S.t(156, 140, 'İnterstisyum', { ...mid, c: 'k m' });
    return s;
  }
  function ornekPano(S, i) {
    const n = NEDEN[i];
    let s = S.t(0, 14, n.ad + ' · örnek ve test', { c: 'b', renk: 'accent' });
    n.ornek.forEach((k, j) => { s += g(j * 60 + 4, 24, SIMGE[k](S)) + S.t(j * 60 + 22, 96, SIMGE_AD[k], { ...mid, c: 'k m' }); });
    return s + S.t(0, 120, n.test, { c: 'k', lh: 18 });
  }
  VIZ.kl11a_neden = (el) => SEKIL.sahne(el, {
    baslik: 'Klinik şüpheye göre hedef doku ve inceleme', vb: [640, 392], vbDar: [360, 748], hareket: true,
    secenek: { id: 'n', ad: 'Klinik şüphe', liste: NEDEN.map((n, k) => ({ d: String(k), ad: n.ad })) },
    ciz(S, t, p) {
      const i = +p.n, H = NEDEN[i].hedef;
      if (!S.dar) {
        return g(0, 0, anatomi(S, t, H))
          + P(S, 'M300 104L352 12M300 176L352 214', 'none', 'muted', 1.2, ';stroke-dasharray:4 4')
          + g(352, 8, nefron(S, t, H)) + g(352, 226, ornekPano(S, i));
      }
      return g(16, 0, anatomi(S, t, H))
        + P(S, 'M292 194L40 346M300 194L320 346', 'none', 'muted', 1.2, ';stroke-dasharray:4 4')
        + g(40, 346, nefron(S, t, H)) + g(20, 566, ornekPano(S, i));
    },
    metin: (p) => `<b>${NEDEN[+p.n].ad}.</b> ${dalMetin('neden', +p.n)}`
  });

  /* ---------- 2) KDIGO evreleme: kreatinin oranı + idrar çıkışı süresi (Tablo 31–3) ---------- */
  const evreKr = (p) => { const m = p.baz * p.oran; if (p.rrt === 'var' || p.oran >= 3 || m >= 353.6) return 3; if (p.oran >= 2) return 2; if (p.oran >= 1.5 || m - p.baz >= 26.5) return 1; return 0; };
  const evreUo = (p) => { if ((p.uo === 0 && p.sure >= 12) || (p.uo < 0.3 && p.sure >= 24)) return 3; if (p.uo < 0.5 && p.sure > 12) return 2; if (p.uo < 0.5 && p.sure > 6) return 1; return 0; };
  const ROMA = ['yok', 'I', 'II', 'III'], EVRE_RENK = ['line', 'warn', 'clin', 'crit'];
  const sayi = (v, n = 1) => v.toLocaleString('tr-TR', { maximumFractionDigits: n });
  function kreatininPano(S, p) {
    const Y = (r) => 232 - (r - 1) / 3 * 196;
    let s = S.t(150, 16, 'Serum kreatinini', { ...mid, c: 'b' });
    [[1.5, 2, 'warn-soft', 'Evre I'], [2, 3, 'clin-soft', 'Evre II'], [3, 4, 'crit-soft', 'Evre III']].forEach(([a, b, r, ad]) => {
      s += `<rect x="56" y="${S.f(Y(b))}" width="200" height="${S.f(Y(a) - Y(b))}" style="fill:${S.renk(r)};opacity:.8"/>` + S.t(252, Y(b) + 18, ad, { a: 'end', c: 'b k' });
    });
    [1, 1.5, 2, 3, 4].forEach((r) => { s += P(S, `M52 ${S.f(Y(r))}L56 ${S.f(Y(r))}`, 'none', 'ink', 1.5) + S.t(48, Y(r) + 5, '×' + sayi(r), { a: 'end', c: 'k m' }); });
    s += P(S, 'M56 36L56 232L256 232', 'none', 'ink', 1.5);
    const kup = Y(p.oran);
    s += `<rect x="78" y="${S.f(kup)}" width="46" height="${S.f(232 - kup)}" rx="5" style="fill:${S.renk('accent')};opacity:.85"/>`
      + S.t(101, kup - 7, Math.round(p.baz * p.oran) + ' µmol/L', { ...mid, c: 'b k' });
    const r3 = 353.6 / p.baz, r1 = 1 + 26.5 / p.baz;
    if (r3 <= 4) s += P(S, `M56 ${S.f(Y(r3))}L256 ${S.f(Y(r3))}`, 'none', 'crit', 2, ';stroke-dasharray:6 4') + S.t(132, Y(r3) - 5, '≥353,6', { c: 'b k', renk: 'crit' });
    if (r1 <= 4) s += P(S, `M56 ${S.f(Y(r1))}L256 ${S.f(Y(r1))}`, 'none', 'warn', 2, ';stroke-dasharray:6 4') + S.t(132, Y(r1) + 15, '+26,5 (48 sa)', { c: 'b k' });
    if (p.rrt === 'var') s += S.rozet(156, 256, 'Replasman → Evre III', { dolgu: 'crit-soft', renk: 'crit' });
    return s;
  }
  function idrarPano(S, p) {
    const X = (h) => 52 + h / 36 * 262, Y = (v) => 232 - v * 190;
    let s = S.t(184, 16, 'İdrar çıkışı', { ...mid, c: 'b' });
    s += `<rect x="${X(6)}" y="${Y(0.5)}" width="${X(12) - X(6)}" height="${Y(0) - Y(0.5)}" style="fill:${S.renk('warn-soft')};opacity:.8"/>`
      + `<rect x="${X(12)}" y="${Y(0.5)}" width="${X(36) - X(12)}" height="${Y(0) - Y(0.5)}" style="fill:${S.renk('clin-soft')};opacity:.8"/>`
      + `<rect x="${X(24)}" y="${Y(0.3)}" width="${X(36) - X(24)}" height="${Y(0) - Y(0.3)}" style="fill:${S.renk('crit-soft')};opacity:.9"/>`;
    s += S.t((X(6) + X(12)) / 2, Y(0.5) - 6, 'I', { ...mid, c: 'b k' }) + S.t((X(12) + X(24)) / 2, Y(0.5) - 6, 'II', { ...mid, c: 'b k' })
      + S.t((X(24) + X(36)) / 2, Y(0.3) - 6, 'III', { ...mid, c: 'b k' });
    s += P(S, `M${X(12)} ${Y(0)}L${X(36)} ${Y(0)}`, 'none', 'crit', 5) + S.t(X(24), Y(0) - 8, 'anüri ≥12 sa → III', { ...mid, c: 'k', renk: 'crit' });
    [0.3, 0.5].forEach((v) => { s += P(S, `M${X(0)} ${Y(v)}L${X(36)} ${Y(v)}`, 'none', v === 0.3 ? 'crit' : 'warn', 1.5, ';stroke-dasharray:6 4'); });
    [0, 6, 12, 24, 36].forEach((h) => { s += S.t(X(h), 252, String(h), { ...mid, c: 'k m' }); });
    [0, 0.3, 0.5, 1].forEach((v) => { s += S.t(46, Y(v) + 5, sayi(v), { a: 'end', c: 'k m' }); });
    s += P(S, `M${X(0)} ${Y(1.05)}L${X(0)} ${Y(0)}L${X(36)} ${Y(0)}`, 'none', 'ink', 1.5);
    s += S.t(X(36), 270, 'saat', { a: 'end', c: 'k m' }) + S.t(X(0) + 6, Y(1) - 4, 'mL/kg/sa', { c: 'k m' });
    if (p.sure > 0) {
      const y = Y(p.uo);
      s += `<rect x="${X(0)}" y="${S.f(y)}" width="${S.f(X(p.sure) - X(0))}" height="${S.f(Y(0) - y)}" style="fill:${S.renk('basic')};opacity:.22"/>`
        + P(S, `M${X(0)} ${S.f(y)}L${S.f(X(p.sure))} ${S.f(y)}L${S.f(X(p.sure))} ${Y(0)}`, 'none', 'basic', 3)
        + S.daire(X(p.sure), y, 5.5, { dolgu: 'basic', renk: 'paper', w: 2 });
    }
    return s;
  }
  VIZ.kl11a_evre = (el) => SEKIL.sahne(el, {
    baslik: 'KDIGO evresi: kreatinin artışı ve oligürinin süresi', vb: [640, 336], vbDar: [360, 662],
    secenek: { id: 'rrt', ad: 'Böbrek replasman tedavisi', liste: [{ d: 'yok', ad: 'Replasman yok' }, { d: 'var', ad: 'Replasman başlandı' }] },
    param: [
      { id: 'baz', ad: 'Başlangıç kreatinini', min: 50, max: 200, adim: 5, deger: 80, birim: 'µmol/L' },
      { id: 'oran', ad: 'Kreatinin / başlangıç', min: 1, max: 4, adim: 0.1, deger: 1.6, birim: (document.documentElement.lang === 'tr' ? 'kat' : '×') },
      { id: 'uo', ad: 'İdrar çıkışı', min: 0, max: 1, adim: 0.05, deger: 0.4, birim: 'mL/kg/sa' },
      { id: 'sure', ad: 'Bu düzeyde geçen süre', min: 0, max: 36, adim: 1, deger: 8, birim: 'saat' }
    ],
    ciz(S, t, p) {
      const k = evreKr(p), u = evreUo(p), e = Math.max(k, u);
      const roz = (x, y, ad, v) => S.rozet(x, y, `${ad}: ${v ? 'Evre ' + ROMA[v] : 'ölçüt yok'}`, { dolgu: v ? EVRE_RENK[v] + '-soft' : 'paper', renk: v ? EVRE_RENK[v] : 'line' });
      if (!S.dar) {
        return g(0, 4, kreatininPano(S, p)) + g(286, 4, idrarPano(S, p))
          + roz(110, 316, 'Kreatinin', k) + roz(300, 316, 'İdrar', u) + roz(500, 316, 'Sonuç', e);
      }
      return g(36, 0, kreatininPano(S, p)) + g(8, 282, idrarPano(S, p))
        + roz(180, 580, 'Kreatinin', k) + roz(180, 612, 'İdrar', u) + roz(180, 644, 'Sonuç', e);
    },
    metin(p) {
      const k = evreKr(p), u = evreUo(p), e = Math.max(k, u);
      const kr = `Kreatinin ${Math.round(p.baz * p.oran)} µmol/L (başlangıcın ${sayi(p.oran)} katı, artış ${Math.round(p.baz * (p.oran - 1))} µmol/L)`;
      const sonuc = e ? `İki ölçütten yüksek olanı geçerli: <b>KDIGO evre ${ROMA[e]}</b>.` : 'Bu değerlerle KDIGO ölçütü karşılanmıyor.';
      return `${kr}, idrar ${sayi(p.uo, 2)} mL/kg/saat × ${p.sure} saat. ${sonuc} Evre I için 48 saatte ≥26,5 µmol/L artış ya da 1,5–1,9 kat veya 6 saatten uzun <0,5 mL/kg/saat; evre II için 2,0–2,9 kat veya 12 saatten uzun <0,5 mL/kg/saat; evre III için 3 kat, ≥353,6 µmol/L, replasman tedavisi, ≥24 saat <0,3 mL/kg/saat ya da 12 saat anüri gerekir. [[K7 s. 1262]]`;
    }
  });

  /* ---------- 3) Opioid: karaciğerde yıkım, böbrekten atılım, aktif metabolit birikimi ---------- */
  const OPIOID = [
    { d: 'morfin', ad: 'Morfin', met: 'Morfin-6-glukuronid', aktif: true, k: 0 },
    { d: 'meperidin', ad: 'Meperidin', met: 'Normeperidin', aktif: true, nobet: true, k: 1 },
    { d: 'fentanil', ad: 'Fentanil', met: 'Anlamlı aktif metabolit yok', aktif: false },
    { d: 'remi', ad: 'Remifentanil', met: 'Kanda ester hidrolizi', aktif: false, ester: true, k: 2 }
  ];
  function elips(cx, cy, rx, ry, n = 72) { const a = []; for (let k = 0; k <= n; k++) { const q = Math.PI + k / n * 2 * Math.PI; a.push([cx + rx * Math.cos(q), cy + ry * Math.sin(q)]); } return a; }
  function dolasim(S, t, p, L) {
    const o = OPIOID.find((z) => z.d === p.op), gfr = p.gfr / 100;
    const iz = elips(L.cx, L.cy, L.rx, L.ry);
    const d = S.d(iz);
    let s = P(S, d, 'none', 'basic', 18) + P(S, d, 'none', 'basic-soft', 13);
    // karaciğer (üstte) ve böbrek (sağ altta)
    const lx = L.cx, ly = L.cy - L.ry;
    s += g(lx, ly - 4, P(S, KARACIGER, 'warn-soft', 'warn', 2.5)) + S.t(lx, ly - 46, 'Karaciğer', { ...mid, c: 'b k' });
    const bx = L.cx + L.rx * 0.55, by = L.cy + L.ry * 0.83;
    s += g(bx, by + 6, bobrek(S, false), 0.6);
    const ur = [[bx - 8, by + 30], [bx + 4, by + 52], [bx + 30, by + 62]];
    s += tup(S, S.d(ur), 'warn', 7) + S.t(bx + 34, by + 20, 'Böbrek', { c: 'b k' });
    // enjektör (sol üst), damara iner
    const ix = L.cx - L.rx * 0.82, iy = L.cy - L.ry * 0.57;
    s += `<rect x="${S.f(ix - 9)}" y="${S.f(iy - 74)}" width="18" height="46" rx="3" style="fill:${S.renk('clin-soft')};stroke:${S.renk('ink')};stroke-width:1.5"/>`
      + P(S, `M${S.f(ix)} ${S.f(iy - 74)}L${S.f(ix)} ${S.f(iy - 90)}M${S.f(ix - 10)} ${S.f(iy - 90)}L${S.f(ix + 10)} ${S.f(iy - 90)}M${S.f(ix)} ${S.f(iy - 28)}L${S.f(ix)} ${S.f(iy - 4)}`, 'none', 'ink', 2)
      + S.t(ix, iy - 96, o.ad, { ...mid, c: 'b k', renk: 'clin' });
    s += S.akis([[ix, iy - 30], [ix, iy - 2]], t, { renk: 'clin', n: 1, r: 3.5, hiz: 0.6 });
    // kanda ester hidrolizi: damar boyunca enzimler
    if (o.ester) [0.12, 0.16, 0.2].forEach((u) => { const [x, y] = S.boyunca(iz, u); s += P(S, `M${S.f(x)} ${S.f(y)}l7 -4a8 8 0 1 0 0 8z`, 'accent', 'paper', 1); });
    // akan moleküller
    const n = Math.round(2 + 10 * (1 - gfr));
    s += S.akis(iz, t, { renk: 'clin', n: 3, r: 5, hiz: 0.06 });
    if (o.ester) s += S.akis(iz, t + 4, { renk: 'muted', n: 5, r: 4, hiz: 0.06 });
    else {
      s += S.akis(iz, t + 3, { renk: o.aktif ? 'crit' : 'muted', n, r: o.aktif ? 5 : 4, hiz: 0.06 });
      s += S.akis([[lx + 8, ly + 6], [lx + 8, ly + 22]], t, { renk: o.aktif ? 'crit' : 'muted', n: 2, r: 3, hiz: 0.7 });
    }
    s += S.akis(ur, t, { renk: o.aktif ? 'crit' : 'muted', n: Math.max(1, Math.round(4 * gfr)), r: 3, hiz: 0.08 + 0.5 * gfr });
    return { s, n, o, gfr };
  }
  function gosterge(S, R, w) {
    const { n, o, gfr } = R;
    const oran = o.aktif ? n / 12 : 0.08;
    let s = S.t(0, 14, 'Plazmada aktif metabolit', { c: 'b k' });
    s += `<rect x="0" y="24" width="${w}" height="20" rx="10" style="fill:${S.renk('paper')};stroke:${S.renk('line')};stroke-width:1.5"/>`
      + `<rect x="0" y="24" width="${S.f(w * oran)}" height="20" rx="10" style="fill:${S.renk(o.aktif ? 'crit' : 'muted')};opacity:.8"/>`;
    s += S.t(0, 66, o.met, { c: 'k', renk: o.aktif ? 'crit' : 'muted' });
    const roz = (y, ad, on, r) => S.rozet(w / 2, y, ad, { w, dolgu: on ? r + '-soft' : 'paper', renk: on ? r : 'line', yazi: on ? 'ink' : 'muted' });
    if (o.aktif) {
      s += roz(96, 'Solunum depresyonu uzar', gfr < 0.6, 'crit');
      if (o.nobet) s += roz(128, 'Nöbet eğilimi artar', gfr < 0.6, 'crit');
    } else s += roz(96, o.ester ? 'Böbrekten bağımsız' : 'Belirgin birikim yok', true, 'ok');
    s += S.t(0, 166, ['● ana ilaç', o.aktif ? '● aktif metabolit' : '● etkisiz ürün'], { c: 'k m', lh: 18 });
    s += `<circle cx="4" cy="161" r="4.5" style="fill:${S.renk('clin')}"/><circle cx="4" cy="179" r="4.5" style="fill:${S.renk(o.aktif ? 'crit' : 'muted')}"/>`;
    return s;
  }
  VIZ.kl11a_opioid = (el) => SEKIL.sahne(el, {
    baslik: 'Opioidin yıkımı, metabolitin atılımı ve birikimi', vb: [640, 320], vbDar: [360, 560], hareket: true,
    secenek: { id: 'op', ad: 'Opioid', liste: OPIOID.map((o) => ({ d: o.d, ad: o.ad })) },
    param: [{ id: 'gfr', ad: 'Böbrek işlevi (şematik)', min: 5, max: 100, adim: 5, deger: 20, birim: '%' }],
    ciz(S, t, p) {
      const L = S.dar ? { cx: 180, cy: 178, rx: 140, ry: 88 } : { cx: 236, cy: 178, rx: 176, ry: 92 };
      const R = dolasim(S, t, p, L);
      return R.s + (S.dar ? g(30, 344, gosterge(S, R, 300)) : g(452, 60, gosterge(S, R, 180)));
    },
    metin(p) {
      const o = OPIOID.find((z) => z.d === p.op);
      if (o.d === 'fentanil') return '<b>Fentanil.</b> Fentanil, sufentanil ve alfentanil de karaciğerde yıkılır, metabolitlerin bir kısmı idrarla atılır, ancak anlamlı aktif metabolit birikimi genellikle görülmez. [[K7 s. 1270]]';
      return `<b>${o.ad}.</b> ${dalMetin('opioid', o.k)}`;
    }
  });

  /* ---------- 4) Ağır anemi: uçucu ajan alımı ve çözünmüş oksijen ---------- */
  function kapiller(S, t, p, w) {
    let s = P(S, `M14 112C10 56 70 18 ${w / 2} 18C${w - 70} 18 ${w - 10} 56 ${w - 14} 112Z`, 'basic-soft', 'basic', 2)
      + S.t(w / 2, 50, 'Alveol', { ...mid, c: 'b k' });
    s += `<rect x="4" y="124" width="${w - 8}" height="52" rx="4" style="fill:${S.renk('crit-soft')};opacity:.55"/>`
      + P(S, `M4 124L${w - 4} 124M4 176L${w - 4} 176`, 'none', 'crit', 2) + S.t(w / 2, 198, 'Kapiller kan', { ...mid, c: 'k m' });
    const n = Math.round(p.hb), L = w - 30;
    for (let k = 0; k < n; k++) {
      const x = 16 + ((k / n) * L + t * 26) % L, y = k % 2 ? 140 : 160;
      s += `<ellipse cx="${S.f(x)}" cy="${y}" rx="12" ry="7" style="fill:${S.renk('crit')};opacity:.85"/><ellipse cx="${S.f(x)}" cy="${y}" rx="5" ry="3" style="fill:${S.renk('crit-soft')}"/>`;
      if (p.m === 'o2') [-7, 0, 7].forEach((dx) => { s += `<circle cx="${S.f(x + dx)}" cy="${y - 9}" r="2.4" style="fill:${S.renk('accent')}"/>`; });
    }
    if (p.m === 'uc') {
      [0.2, 0.4, 0.6, 0.8].forEach((u, k) => { s += S.akis([[w * u, 70], [w * u, 150], [w * u + 60, 150]], t + k, { renk: 'accent', n: 2, r: 4, hiz: 0.35 }); });
    } else {
      const m = Math.round(p.fio2 / 10);
      for (let k = 0; k < m; k++) { const x = 16 + ((k / m) * L + t * 26 + 13) % L; s += `<circle cx="${S.f(x)}" cy="${k % 2 ? 132 : 168}" r="3" style="fill:${S.renk('paper')};stroke:${S.renk('accent')};stroke-width:2"/>`; }
      s += S.akis([[w * 0.5, 70], [w * 0.5, 126]], t, { renk: 'accent', n: 3, r: 3, hiz: 0.5 });
    }
    return s;
  }
  function anemiPano(S, t, p, w) {
    const X = (hb) => 10 + (hb - 3) / 12 * (w - 20);
    let s = S.t(0, 14, 'Hemoglobin (g/dL)', { c: 'b k' });
    s += `<rect x="${X(3)}" y="40" width="${S.f(X(5) - X(3))}" height="14" style="fill:${S.renk('crit-soft')}"/><rect x="${S.f(X(5))}" y="40" width="${S.f(X(7) - X(5))}" height="14" style="fill:${S.renk('warn-soft')}"/>`
      + `<rect x="${S.f(X(7))}" y="40" width="${S.f(X(15) - X(7))}" height="14" style="fill:${S.renk('ok-soft')}"/>`;
    [3, 5, 7, 10, 15].forEach((v) => { s += S.t(X(v), 72, String(v), { ...mid, c: 'k m' }); });
    s += P(S, `M${S.f(X(p.hb))} 39l-7 -12h14z`, 'ink', 'ink', 1);
    if (p.m === 'uc') {
      const H = 108, Wd = w - 30, x0 = 26, y0 = 206;
      const k0 = 0.9, k = k0 * (1 + Math.max(0, 5 - p.hb) * 0.35);
      const f = (kk, x) => 0.9 * (1 - Math.exp(-kk * x));
      const egr = (kk) => { const a = []; for (let i = 0; i <= 60; i++) { const x = i / 10; a.push([x0 + x / 6 * Wd, y0 - f(kk, x) * H]); } return a; };
      s += P(S, `M${x0} ${y0 - H - 6}L${x0} ${y0}L${x0 + Wd} ${y0}`, 'none', 'ink', 1.5)
        + S.t(x0 - 6, y0 - H + 4, '1', { a: 'end', c: 'k m' }) + S.t(x0 - 6, y0 + 4, '0', { a: 'end', c: 'k m' })
        + S.t(x0 + 6, y0 - H + 4, 'F<tspan baseline-shift="sub" font-size="75%">A</tspan>/F<tspan baseline-shift="sub" font-size="75%">I</tspan>', { c: 'k m' }) + S.t(x0 + Wd, y0 + 20, 'zaman →', { a: 'end', c: 'k m' });
      s += S.cizgi(egr(k0), { renk: 'muted', w: 2, kesik: true });
      if (k > k0) s += S.cizgi(egr(k), { renk: 'accent', w: 3 });
      const xx = (t * 0.8) % 6, kk = k;
      s += S.daire(x0 + xx / 6 * Wd, y0 - f(kk, xx) * H, 5, { dolgu: 'accent', renk: 'paper', w: 2 });
      s += S.t(x0 + Wd, y0 - 12, k > k0 ? 'Hb <5: daha hızlı' : 'Alım değişmez', { a: 'end', c: 'b k', renk: k > k0 ? 'accent' : 'muted' });
    } else {
      const bag = p.hb / 15, coz = p.fio2 / 100 * 0.18, pay = coz / (bag + coz);
      const bar = (y, ad, v, r) => S.t(0, y, ad, { c: 'k' }) + `<rect x="0" y="${y + 8}" width="${S.f((w - 10) * v)}" height="16" rx="8" style="fill:${S.renk(r)}"/>`;
      s += bar(104, 'Hemoglobine bağlı O₂', bag, 'crit') + bar(150, 'Çözünmüş O₂ (FiO₂ ile artar)', coz, 'accent');
      s += S.t(0, 198, 'Çözünmüş O₂’nin taşınan O₂ içindeki payı', { c: 'k' })
        + `<rect x="0" y="206" width="${w - 10}" height="16" rx="8" style="fill:${S.renk('paper')};stroke:${S.renk('line')}"/><rect x="0" y="206" width="${S.f((w - 10) * Math.min(1, pay * 3))}" height="16" rx="8" style="fill:${S.renk(p.hb < 7 ? 'warn' : 'muted')}"/>`
        + S.t(0, 240, 'şematik oranlar', { c: 'k m' });
    }
    return s;
  }
  VIZ.kl11a_gaz = (el) => SEKIL.sahne(el, {
    baslik: 'Ağır anemide uçucu ajan alımı ve çözünmüş oksijen', vb: [640, 262], vbDar: [360, 470], hareket: true,
    secenek: { id: 'm', ad: 'Konu', liste: [{ d: 'uc', ad: 'Uçucu ajan alımı' }, { d: 'o2', ad: 'Oksijen ve N₂O' }] },
    param: [
      { id: 'hb', ad: 'Hemoglobin', min: 3, max: 15, adim: 0.5, deger: 4.5, birim: 'g/dL' },
      { id: 'fio2', ad: 'FiO₂ (oksijen kipinde)', min: 30, max: 100, adim: 5, deger: 50, birim: '%' }
    ],
    ciz(S, t, p) {
      if (!S.dar) return g(6, 10, kapiller(S, t, p, 300)) + g(344, 10, anemiPano(S, t, p, 290));
      return g(20, 0, kapiller(S, t, p, 320)) + g(26, 214, anemiPano(S, t, p, 310));
    },
    metin(p) {
      const hb = sayi(p.hb);
      if (p.m === 'uc') {
        return p.hb < 5
          ? `Hb ${hb} g/dL. ${dalMetin('gaz', 0)}`
          : `Hb ${hb} g/dL. Hafif ve orta derecede böbrek bozukluğunda uçucu ajanın alımı ve dağılımı değişmez, hızlanma kronik yetmezlikte Hb <5 g/dL olduğunda bildirilir. [[K7 s. 1271]]`;
      }
      if (p.hb < 7) {
        return p.fio2 >= 50
          ? `Hb ${hb} g/dL, FiO₂ %${p.fio2}. Hb <7 g/dL olduğunda çözünmüş oksijendeki küçük bir artış arteriyovenöz oksijen farkının anlamlı bir payını oluşturabilir, bu nedenle bazı klinisyenler N₂O’yu veya havayı sınırlayarak FiO₂’yi ≥%50 tutar. [[K7 s. 1271]]`
          : `Hb ${hb} g/dL, FiO₂ %${p.fio2}. Son dönem böbrek hastalığında ağır anemide bazı klinisyenler FiO₂’yi ≥%50 tutmak için N₂O’yu veya havayı sınırlar ya da kullanmaz. [[K7 s. 1271]]`;
      }
      return `Hb ${hb} g/dL. Kitap FiO₂’yi ≥%50 tutma gerekçesini özellikle Hb <7 g/dL olan son dönem hastalar için verir. [[K7 s. 1271]]`;
    }
  });

  /* ---------- 5) Süksinilkolin kararı: gerçek dallanan algoritma ---------- */
  VIZ.kl11a_potasyum = (el) => SEKIL.adim(el, {
    baslik: 'Böbrek yetmezliğinde süksinilkolin kararı', vb: [620, 360], vbDar: [360, 420], oto: false,
    ortak(S, i) {
      const dar = S.dar, cx = dar ? 116 : 250, ax = dar ? 288 : 500, dw = dar ? 104 : 118, aw = dar ? 136 : 180;
      const karar = (y, ad, on) => P(S, `M${cx} ${y - 36}L${cx + dw} ${y}L${cx} ${y + 36}L${cx - dw} ${y}Z`, on ? 'accent-soft' : 'paper', on ? 'accent' : 'muted', on ? 2.5 : 1.5)
        + S.t(cx, y - 3, ad, { ...mid, c: 'b k', lh: 17 });
      const kenar = (pts, on) => S.ok(pts, { renk: on ? 'accent' : 'muted', w: on ? 3 : 1.5, soluk: !on });
      const eylem = (x, y, h, ad, on, r) => S.kutu(x - aw / 2, y - h / 2, aw, h, { yazi: ad, yc: 'b k', renk: on ? r : 'line', dolgu: on ? r + '-soft' : 'paper' });
      const y1 = 108, y2 = dar ? 236 : 222, y3 = dar ? 360 : 318;
      const kac = i === 1 || i === 2, kul = i === 0;
      let s = S.kutu(cx - (dar ? 104 : 120), 8, dar ? 208 : 240, 34, { yazi: 'Böbrek yetmezliği · indüksiyon', yc: 'b k', dolgu: 'basic-soft', renk: 'basic' })
        + kenar([[cx, 42], [cx, y1 - 38]], true)
        + karar(y1, ['İndüksiyonda K⁺', 'biliniyor mu?'], true)
        + kenar([[cx + dw, y1], [ax, y1], [ax, (y1 + y2) / 2 - 30]], i === 2) + S.t(cx + dw + 8, y1 - 8, 'Hayır', { c: 'k' })
        + kenar([[cx, y1 + 36], [cx, y2 - 38]], i !== 2) + S.t(cx + 8, y1 + 56, 'Evet', { c: 'k' })
        + karar(y2, ['Hiperkalemi', 'var mı?'], i !== 2)
        + kenar([[cx + dw, y2], [ax, y2], [ax, (y1 + y2) / 2 + 30]], i === 1) + S.t(cx + dw + 8, y2 - 8, 'Evet', { c: 'k' })
        + kenar([[cx, y2 + 36], [cx, y3 - 24]], i === 0) + S.t(cx + 8, y2 + 56, 'Hayır', { c: 'k' })
        + eylem(ax, (y1 + y2) / 2, 58, ['Süksinilkolinden', 'kaçının'], kac, 'crit')
        + eylem(cx, y3, 44, ['Süksinilkolin', 'kullanılabilir'], kul, 'ok');
      // serum tüpü: seçili durumun K⁺ değeri
      const tx = dar ? 300 : 70, ty = dar ? 300 : 200, roz = ['K⁺ normal', 'K⁺ yüksek', 'K⁺ ?'][i];
      s += g(tx - 18, ty - 30, SIMGE.kan(S)) + S.rozet(tx, ty + 42, roz, { dolgu: i === 0 ? 'ok-soft' : 'crit-soft', renk: i === 0 ? 'ok' : 'crit' });
      if (!dar) s += S.t(cx + 110, y3 + 2, ['Diyaliz sonrası kolinesteraz ↓,', 'belirgin blok uzaması seyrek'], { c: 'k m', lh: 16 });
      return s;
    },
    adimlar: [
      { ad: 'Hiperkalemi yok', metin: dalMetin('potasyum', 0) + ' Diyaliz sonrası plazma kolinesterazı düşük bulunabilir, ancak belirgin blok uzaması seyrektir. [[K7 s. 1271]]' },
      { ad: 'Potasyum yüksek', metin: dalMetin('potasyum', 1) },
      { ad: 'Sonuç bilinmiyor', metin: dalMetin('potasyum', 2) }
    ]
  });

  /* ---------- 6) Kreatinin–GFR hiperbolü (Şekil 31–4): her iki katına çıkış GFR’yi yarıya indirir ---------- */
  VIZ.kl11a_egri = (el) => SEKIL.grafik(el, {
    baslik: 'Kararlı durumda kreatinin ile göreli GFR ilişkisi', vb: [600, 300], vbDar: [360, 320],
    x: { min: 1, max: 4, ad: 'Kreatinin / başlangıç kreatinini', adimlar: [1, 2, 3, 4] },
    y: { min: 0, max: 100, ad: 'Başlangıç GFR’si (%)', adimlar: [0, 25, 50, 75, 100] },
    param: [{ id: 'kat', ad: 'Kreatininin başlangıca oranı', min: 1, max: 4, adim: 0.1, deger: 2, birim: (document.documentElement.lang === 'tr' ? 'kat' : '×') }],
    egriler: [{ f: (x) => 100 / x, renk: 'basic' }],
    ek(S, p, X, Y) {
      const st = { renk: 'muted', w: 1.5, kesik: true };
      return S.cizgi([[X(1), Y(100)], [X(2), Y(100)]], st) + S.ok([[X(2), Y(100)], [X(2), Y(52)]], { renk: 'accent', w: 2 })
        + S.cizgi([[X(2), Y(50)], [X(4), Y(50)]], st) + S.ok([[X(4), Y(50)], [X(4), Y(27)]], { renk: 'accent', w: 2 })
        + S.t(X(2) + 8, Y(76), '×2 → %50', { c: 'b k', renk: 'accent' }) + S.t(X(4) - 8, Y(38), '×4 → %25', { a: 'end', c: 'b k', renk: 'accent' });
    },
    noktalar: (p) => [{ x: 1, y: 100 }, { x: 2, y: 50 }, { x: 4, y: 25 }].map((q) => ({ ...q, renk: 'muted' })).concat([{ x: p.kat, y: 100 / p.kat, renk: 'clin' }]),
    dikey: (p) => [{ x: p.kat }], yatay: (p) => [{ y: 100 / p.kat }],
    okuma: (p) => `Üretim sabitken kreatinin başlangıç değerinin ${p.kat.toLocaleString('tr-TR')} katına ulaştığında, yeni dengede GFR başlangıcın yaklaşık %${(100 / p.kat).toLocaleString('tr-TR', { maximumFractionDigits: 1 })}’idir. Her iki katına çıkış GFR’de %50 azalmayı gösterir, ancak yeni dengeye ulaşmak 48–72 saat sürer. [[K7 s. 1265–1266]]`
  });

  /* ---------- 7) İdrar sedimenti (GPT Image resmi, korunur) ---------- */
  VIZ.kl11a_sediment = el => SEKIL.cizim(el, {
    baslik: 'İdrar sedimentinde eritrosit silendiri ve serbest eritrosit',
    giris: 'Serbest eritrosit kanamayı düşündürürken eritrosit silendiri glomerüler hastalığa işaret edebilir. [[K7 s. 1261]] [[K7 s. 1268]]',
    gorunumler: [{ ad: 'Sediment', resim: 'img/klinik/11a-sediment.webp', en: 1024, boy: 683,
      noktalar: [
        { x: 357, y: 330, ad: 'Eritrosit silendiri', metin: 'Sediment mikroskopisinde eritrosit silendiri glomerülonefrit için tanısal bir ipucu olabilir. [[K7 s. 1261]]' },
        { x: 788, y: 338, ad: 'Serbest eritrosit', metin: 'Taş, tümör, enfeksiyon, koagülopati veya kateter travmasına bağlı kanamada serbest eritrosit görülebilir. [[K7 s. 1268]]' }
      ] }]
  });

  VIZ.kl11a_ustsistem = el => SEKIL.cizim(el, {
    baslik: 'Üriner sistem anatomisi ve mesane içi basınç ölçümü',
    giris: 'Koronal böbrek kesitini, üreterleri ve abdominal kompartman sendromunda kullanılan mesane içi basınç hattını tanıyın. [[K7 s. 1258]]',
    gorunumler: [{
      ad: 'Üriner sistem ve kateter',
      resim: 'img/klinik/11a-uriner-sistem.webp',
      en: 1024, boy: 687, kirp: [130, 2, 788, 683],
      noktalar: [
        { x: 332, y: 168, ad: 'Böbrek korteksi', metin: 'Böbrek işlev bozukluğunun nedenlerinden biri glomerüler işlev bozukluğudur. [[K7 s. 1259]]' },
        { x: 342, y: 215, ad: 'Medüller piramit', metin: 'Nedenlerden bir diğeri tübüler işlev bozukluğudur; tübüler hasar belirteçleri Şekil 31–3’te toplanır. [[K7 s. 1259, 1264]]' },
        { x: 382, y: 235, ad: 'Renal pelvis', metin: 'Üriner yol obstrüksiyonu, böbrek işlev bozukluğunun üçüncü nedenidir. [[K7 s. 1259]]' },
        { x: 575, y: 205, ad: 'Renal arter', metin: 'Kalp ve büyük aort rekonstrüksiyonu cerrahisinde böbrek yetmezliği sık görülür; renal kan akımının korunması önemlidir. [[K7 s. 1257]]' },
        { x: 588, y: 360, ad: 'Üreter', metin: 'Üreter ve alt yolun tıkanması üriner yol obstrüksiyonudur; tübüler akımı azaltır. [[K7 s. 1259]]' },
        { x: 512, y: 505, ad: 'Mesane', metin: 'Üriner yol obstrüksiyonu açısından değerlendirilir. [[K7 s. 1259]]' },
        { x: 512, y: 545, ad: 'Foley kateter', metin: 'Saatlik idrar çıkışı, KDIGO evrelemesinin kreatininle birlikte kullanılan ikinci ölçütüdür. [[K7 s. 1262]]' },
        { x: 788, y: 345, ad: 'Basınç dönüştürücü', metin: 'Mesane içi basınç ölçümü, ABH ayırıcı tanı incelemeleri arasında (Şekil 31–1) yer alır. [[K7 s. 1258]]' },
        { x: 530, y: 145, ad: 'Abdominal aort', metin: 'Büyük aort rekonstrüksiyonu, ameliyat sonrası böbrek yetmezliği sıklığı yüksek girişimlerdendir. [[K7 s. 1257]]' },
        { x: 472, y: 145, ad: 'Vena kava inferior', metin: 'Aort ile birlikte böbreğe giden ve dönen kan akımının ana yoludur; renal kan akımının korunması önemlidir. [[K7 s. 1257]]' }
      ]
    }]
  });

  VIZ.kl11a_idrarolcer = el => SEKIL.cizim(el, {
    baslik: 'Saatlik idrar ölçümü ve kapalı drenaj sistemi',
    giris: 'KDIGO, RIFLE ve AKIN evrelemesinde saatlik mL/kg/saat hesabının yapıldığı kapalı ölçüm sistemini inceleyin. [[K7 s. 1262]]',
    gorunumler: [{
      ad: 'Saatlik idrar ölçer',
      resim: 'img/klinik/11a-idrar-olcer.webp',
      en: 1024, boy: 1527,
      noktalar: [
        { x: 265, y: 305, ad: 'Kateter hortumu', metin: 'İdrarı ölçüm sistemine taşır; saatlik idrar çıkışı KDIGO, RIFLE ve AKIN’da evreleme ölçütüdür. [[K7 s. 1262]]' },
        { x: 245, y: 405, ad: 'Örnek alma portu', metin: 'İdrar örneği (sediment, idrar elektrolitleri) incelemeleri ABH ayırıcı tanısında yer alır. [[K7 s. 1258]]' },
        { x: 468, y: 515, ad: 'Damla odacığı', metin: 'İdrar ölçüm haznesine buradan iner; saatlik hacim hastanın kilosuna bölünerek mL/kg/saat bulunur. [[K7 s. 1262]]' },
        { x: 565, y: 540, ad: 'Saatlik ölçüm haznesi', metin: '6 saatten uzun <0,5 mL/kg/saat evre I, >12 saat evre II, ≥24 saat <0,3 mL/kg/saat veya 12 saat anüri evre III ölçütüdür. [[K7 s. 1262]]' },
        { x: 568, y: 745, ad: 'Boşaltma valfi', metin: 'Saatlik okuma kaydedildikten sonra hazne bu valften torbaya boşaltılır; evreleme saatlik değerlere dayanır. [[K7 s. 1262]]' },
        { x: 568, y: 1050, ad: 'Toplama torbası', metin: 'Boşaltılan idrarı toplar; evreleme için gereken 6, 12 ve 24 saatlik süreler saatlik kayıtlardan izlenir. [[K7 s. 1262]]' },
        { x: 695, y: 155, ad: 'Yatak askısı', metin: 'Sistem yatak kenarından asılır; idrar çıkışı saat saat izlenir. [[K7 s. 1262]]' }
      ]
    }]
  });
})();
