(function () {
  'use strict';
  const VIZ = window.VIZ;
  const mid = { a: 'middle', c: 'k b' };
  const P = (S, d, fill, stroke, w = 2, ek = '') =>
    `<path d="${d}" fill="${S.renk(fill)}" stroke="${S.renk(stroke)}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"${ek}/>`;
  const tup = (S, d, renk, w) => P(S, d, 'none', renk, w) + P(S, d, 'none', renk + '-soft', Math.max(1, w - 4));
  const g = (x, y, k, ic) => `<g transform="translate(${x} ${y}) scale(${k})">${ic}</g>`;
  const pul = (S, x, y, r, renk, op = 1) => `<circle cx="${S.f(x)}" cy="${S.f(y)}" r="${r}" style="fill:${S.renk(renk)};opacity:${op}"/>`;
  const elips = (S, x, y, rx, ry, dolgu, renk, w = 1.6, op = 1) =>
    `<ellipse cx="${S.f(x)}" cy="${S.f(y)}" rx="${S.f(rx)}" ry="${S.f(ry)}" style="fill:${S.renk(dolgu)};stroke:${S.renk(renk)};stroke-width:${w};opacity:${op}"/>`;
  const yum = (u) => (u <= 0 ? 0 : u >= 1 ? 1 : u * u * (3 - 2 * u));
    const dal = (id, p) => KL11B_DALLAR[id][+p.dal][4];

  /* ---------- 1) Akut yetmezliğin üç yeri: perfüzyon, doku, idrar yolu ---------- */
  function anatomi(S, t, d) {
    let s = '';
    // aort ve iliyak dallar
    s += tup(S, 'M330 6 V194', 'clin', d === '0' ? 20 : 26);
    s += tup(S, 'M330 188 Q318 232 266 298', 'clin', 15) + tup(S, 'M330 188 Q342 232 394 298', 'clin', 15);
    // renal arter
    s += tup(S, 'M320 108 C288 108 262 114 228 124', 'clin', d === '0' ? 9 : 13);
    s += S.akis([[330, 8], [330, 104], [318, 109], [262, 115], [230, 124]], t, { n: d === '0' ? 2 : 6, hiz: d === '0' ? 0.12 : 0.3, r: 3.4, renk: 'clin' });
    // böbrek: korteks, piramitler
    s += P(S, 'M150 30 C95 30 70 80 70 130 C70 185 100 235 150 235 C195 235 215 212 212 190 C210 170 226 160 226 132 C226 104 210 94 212 76 C215 52 195 30 150 30 Z', 'clin-soft', 'clin', 3);
    for (const a of [128, 152, 180, 208, 232]) {
      const r = (a * Math.PI) / 180, cx = 214, cy = 132;
      const ax = cx + 34 * Math.cos(r), ay = cy + 34 * Math.sin(r), bx = cx + 92 * Math.cos(r), by = cy + 92 * Math.sin(r);
      const nx = -Math.sin(r) * 15, ny = Math.cos(r) * 15;
      s += P(S, `M${S.f(ax)} ${S.f(ay)} L${S.f(bx + nx)} ${S.f(by + ny)} Q${S.f(bx - Math.cos(r) * 6)} ${S.f(by - Math.sin(r) * 6)} ${S.f(bx - nx)} ${S.f(by - ny)} Z`, 'clin', 'clin', 1, ' opacity=".32"');
    }
    if (d === '1') {
      for (const [x, y, r] of [[100, 92, 9], [92, 150, 11], [126, 200, 8], [118, 58, 7], [150, 112, 6]]) s += pul(S, x, y, r, 'crit', 0.55);
      s += S.rozet(120, 268, 'Daño tisular', { dolgu: 'crit-soft', renk: 'crit' });
    }
    // pelvis ve üreter
    const gen = d === '2';
    s += gen
      ? P(S, 'M172 92 C202 96 222 112 230 136 C222 160 202 172 172 176 C186 158 196 150 184 134 C196 118 186 104 172 92 Z', 'warn-soft', 'warn', 2.4)
      : P(S, 'M182 106 C202 112 214 122 222 136 C214 150 202 158 182 164 C194 146 194 126 182 106 Z', 'warn-soft', 'warn', 2.2);
    const ur = [[222, 138], [244, 166], [256, 204], [276, 236], [298, 254]];
    const tas = S.boyunca(ur, 0.58);
    if (gen) {
      s += tup(S, `M222 138 C240 158 252 186 ${S.f(tas[0])} ${S.f(tas[1])}`, 'warn', 15);
      s += tup(S, `M${S.f(tas[0])} ${S.f(tas[1])} C280 238 290 248 298 254`, 'warn', 7);
      s += elips(S, tas[0], tas[1], 8, 6, 'muted', 'ink', 1.6);
      s += S.akis(ur.slice(0, 3).concat([tas]), t, { n: 6, hiz: 0.04, r: 3, renk: 'warn' });
      s += S.rozet(tas[0] + 66, tas[1] - 4, 'Obstrucción', { dolgu: 'crit-soft', renk: 'crit' });
    } else {
      s += tup(S, 'M222 138 C244 160 250 200 268 226 C280 244 292 250 298 254', 'warn', 9);
      s += S.akis(ur, t, { n: d === '1' ? 1 : 2, hiz: 0.18, r: 3, renk: 'warn' });
    }
    // mesane
    s += P(S, 'M290 252 C290 230 370 230 370 252 C372 282 350 294 330 294 C310 294 288 282 290 252 Z', 'warn-soft', 'warn', 2.4);
    if (d === '0') s += S.rozet(272, 66, 'Perfusión ↓', { dolgu: 'crit-soft', renk: 'crit' });
    s += S.t(150, 20, 'Riñón', mid) + S.t(344, 40, 'Aorta', { c: 'k b' }) + S.t(272, 98, 'Arteria renal', mid)
      + S.t(264, 190, 'Uréter', { c: 'k' }) + S.t(330, 270, 'Vejiga', mid);
    if (d !== '1') s += S.t(10, 262, ['Revierte si se corrige pronto', 'Si se retrasa, daño intrínseco'], { c: 'k', lh: 16 });
    return s;
  }
  function nefron(S, t, d) {
    let s = S.t(100, 16, 'Nefrona ampliada', mid);
    s += tup(S, 'M8 40 C28 40 38 50 48 64', 'clin', d === '0' ? 6 : 9) + tup(S, 'M72 64 C82 50 92 40 112 38', 'clin', 7);
    s += S.akis([[8, 40], [30, 42], [48, 64]], t, { n: d === '0' ? 1 : 3, hiz: d === '0' ? 0.15 : 0.4, r: 2.6, renk: 'clin' });
    s += elips(S, 60, 82, 30, 28, 'paper', 'basic', 2.4);
    for (const [x, y] of [[52, 76], [64, 72], [70, 84], [58, 90], [48, 88], [62, 82]]) s += elips(S, x, y, 7, 6, 'clin-soft', 'clin', 1.2);
    const yol = 'M60 110 C60 140 115 128 112 155 C109 182 70 180 72 205 L72 262 Q87 284 102 262 L102 215 C102 196 140 198 145 175 C150 150 175 150 175 170 L175 294';
    s += tup(S, yol, d === '1' ? 'crit' : 'basic', d === '2' ? 18 : 11);
    const pts = [[60, 110], [80, 136], [112, 155], [80, 185], [72, 205], [72, 262], [87, 278], [102, 262], [102, 215], [140, 195], [160, 158], [175, 172], [175, 294]];
    s += S.akis(pts, t, { n: d === '2' ? 9 : 2, hiz: d === '2' ? 0.02 : 0.16, r: 2.8, renk: 'warn' });
    if (d === '1') for (const [x, y] of [[112, 155], [72, 232], [102, 240], [175, 220]]) s += `<rect x="${x - 4}" y="${y - 9}" width="8" height="18" rx="4" style="fill:${S.renk('crit')};opacity:.6"/>`;
    if (d === '2') s += S.ok([[192, 280], [192, 200]], { renk: 'crit', w: 2.4 }) + S.t(4, 226, ['Presión', 'retrógrada'], { c: 'k', renk: 'crit', lh: 15 });
    if (d === '0') s += S.t(118, 70, ['Poca sangre,', 'poco filtrado'], { c: 'k', renk: 'crit', lh: 15 });
    s += S.t(96, 100, 'Glomérulo', { c: 'k' }) + S.t(122, 238, 'Túbulo', { c: 'k' });
    return s;
  }
  VIZ.kl11b_neden = (el) => SEKIL.sahne(el, {
    baslik: 'Localización del problema en la insuficiencia aguda', vb: [640, 300], vbDar: [360, 566], hareket: true,
    secenek: { id: 'dal', ad: 'Causa', liste: ([{ d: '0', ad: 'Prerrenal' }, { d: '1', ad: 'Intrínseca' }, { d: '2', ad: 'Posrenal' }]) },
    ciz: (S, t, p) => S.dar
      ? g(0, 0, 0.857, anatomi(S, t, p.dal)) + g(80, 262, 1, nefron(S, t, p.dal))
      : anatomi(S, t, p.dal) + S.cizgi([[425, 20], [425, 290]], { renk: 'line', kesik: true, w: 1.2 }) + g(434, 0, 1, nefron(S, t, p.dal)),
    metin: (p) => dal('neden', p)
  });

  /* ---------- 2) Oligürik ve nonoligürik seyir ---------- */
  const idrar = (x, o) => o
    ? (x < 2 ? 220 : x < 3.5 ? 220 + 2780 * yum((x - 2) / 1.5) : x < 6.5 ? 1500 + 1500 * (1 - yum((x - 3.5) / 3)) : 1500)
    : 700 + 800 * yum(x / 5);
  const gfr = (x, o) => o
    ? (x < 0.4 ? 100 - 86 * yum(x / 0.4) : x < 2 ? 14 : 14 + 52 * yum((x - 2) / 8))
    : (x < 0.4 ? 100 - 60 * yum(x / 0.4) : 40 + 40 * yum((x - 0.4) / 9.6));
  const NONOLIG = 'En la evolución no oligúrica, la diuresis diaria supera los 400 mL, pero su calidad está alterada. [[K7 s. 1274]] La TFG se conserva relativamente, la pérdida de función es más leve y a menudo no se observa una fase diurética marcada. [[K7 s. 1274]]';
  VIZ.kl11b_seyir = (el) => SEKIL.grafik(el, {
    baslik: 'Diuresis y función renal en la insuficiencia aguda intrínseca', vb: [640, 340], vbDar: [380, 390],
    secenek: { id: 'tip', ad: 'Evolución', liste: ([{ d: 'o', ad: 'Oligúrica' }, { d: 'n', ad: 'No oligúrica' }]) },
    param: [{ id: 'h', ad: 'Tiempo', min: 0, max: 10, adim: 0.5, deger: 1, birim: 'semana' }],
    x: { min: 0, max: 10, ad: 'Tiempo (semanas)', adimlar: [0, 2, 4, 6, 8, 10] },
    y: { min: 0, max: 4000, ad: 'Orina (mL/día)', adimlar: [0, 400] },
    bolgeler: (p) => p.tip === 'o'
      ? [{ x1: 0, x2: 2, ad: 'Oliguria', renk: 'crit-soft' }, { x1: 2, x2: 6, ad: 'Diuresis', renk: 'warn-soft' }, { x1: 6, x2: 10, ad: 'Recuperación', renk: 'ok-soft' }]
      : [{ x1: 0, x2: 10, ad: 'A menudo sin fase diurética', renk: 'basic-soft' }],
    egriler: [
      { f: (x, p) => idrar(x, p.tip === 'o'), ad: 'Orina', renk: 'clin', adYer: 0.45 },
      { f: (x, p) => gfr(x, p.tip === 'o') * 40, ad: 'TFG (relativa)', renk: 'basic', kesik: true, adYer: 0.93 }
    ],
    yatay: () => [{ y: 400, ad: '400 mL/día', renk: 'crit' }],
    dikey: (p) => [{ x: p.h, renk: 'accent' }],
    noktalar: (p) => [{ x: p.h, y: idrar(p.h, p.tip === 'o'), renk: 'clin' }],
    ek: (S, p, X, Y) => {
      let s = '';
      if (p.tip === 'o') s += S.ok([[X(0.05), Y(900)], [X(1.95), Y(900)]], { renk: 'crit', cift: true, w: 1.6 }) + S.t(X(1), Y(900) - 8, '≈ 2 semanas', { a: 'middle', c: 'k b', renk: 'crit' });
      return s + S.t(X(10) - 6, Y(1000), 'La TFG puede tardar 1 año en normalizarse', { a: 'end', c: 'k', renk: 'basic' });
    },
    okuma: (p) => p.tip === 'n' ? NONOLIG : KL11B_DALLAR.seyir[p.h < 2 ? 0 : p.h < 6 ? 1 : 2][4]
  });

  /* ---------- 3) Diyaliz ve geçici bulgular ---------- */
  function diyalizor(S, t, d) {
    let s = '';
    s += tup(S, 'M75 40 V14 H150', 'clin', 9) + tup(S, 'M75 260 V286 H150', 'clin', 9);
    s += tup(S, 'M35 226 H6', 'basic', 8) + tup(S, 'M35 76 H6', 'basic', 8);
    s += P(S, 'M35 62 H115 V238 H35 Z', 'paper', 'muted', 2.2);
    s += P(S, 'M35 62 C35 46 50 40 75 40 C100 40 115 46 115 62 Z', 'clin-soft', 'clin', 2.2) + P(S, 'M35 238 C35 254 50 260 75 260 C100 260 115 254 115 238 Z', 'clin-soft', 'clin', 2.2);
    const hiz = d === '2' ? 0.6 : 0.3;
    for (let k = 0; k < 7; k++) {
      const x = 44 + k * 10.3;
      s += tup(S, `M${S.f(x)} 62 V238`, 'clin', 6);
      s += S.akis([[x, 62], [x, 238]], t + k * 0.37, { n: 2, hiz, r: 2, renk: 'clin' });
      if (k < 6) s += S.akis([[x + 5, 236], [x + 5, 64]], t + k * 0.21, { n: 2, hiz: 0.22, r: 1.8, renk: 'basic' });
      if (d === '0' && k % 2 === 0) s += S.akis([[x, 110 + k * 12], [x + 5, 110 + k * 12]], t + k, { n: 1, hiz: 0.8, r: 1.8, renk: 'basic' });
      if (d === '1' && k % 2 === 1) for (const y of [96, 168]) s += S.daire(x + 3, y + k * 6, 4.5, { dolgu: 'paper', renk: 'ink', w: 1.2 });
    }
    s += S.akis([[150, 14], [75, 14], [75, 40]], t, { n: 2, hiz, r: 3, renk: 'clin' }) + S.akis([[75, 260], [75, 286], [150, 286]], t, { n: 2, hiz, r: 3, renk: 'clin' });
    s += S.t(130, 150, 'Dializador', { a: 'middle', c: 'k b', r: -90 }) + S.t(16, 150, 'Dializado', { a: 'middle', c: 'k', r: -90, renk: 'basic' });
    return s;
  }
  function etki(S, t, d) {
    let s = '';
    if (d === '0') {
      const r = 12 + 7 * yum((Math.sin(t * 0.9) + 1) / 2);
      s += S.t(150, 22, 'Arteriola: vasodilatación por el dializado', mid);
      s += P(S, `M20 ${S.f(80 - r)} H300 V${S.f(80 + r)} H20 Z`, 'clin-soft', 'none', 0);
      s += P(S, `M20 ${S.f(80 - r)} H300 M20 ${S.f(80 + r)} H300`, 'none', 'clin', 3);
      for (let x = 34; x < 300; x += 22) s += elips(S, x, 80, 4, r + 3, 'none', 'clin', 1.2, 0.5);
      s += S.akis([[24, 80], [296, 80]], t, { n: 3, hiz: 0.25, r: 3.4, renk: 'clin' });
      s += P(S, 'M20 118 C60 108 80 128 120 118 M140 118 C170 110 190 126 210 118 M236 118 C260 110 280 126 300 118', 'none', 'warn', 2.2);
      s += S.t(160, 140, 'Neuropatía autonómica: respuesta refleja débil', { a: 'middle', c: 'k', renk: 'warn' });
      s += S.ok([[318, 80], [372, 80]], { renk: 'basic', w: 2.4 }) + S.t(380, 74, ['Extracción', 'rápida de', 'líquido'], { c: 'k', renk: 'basic', lh: 15 });
      // arter basıncı izi: düşen ortalama ve nabız basıncı
      s += S.t(20, 172, 'Presión arterial', { c: 'k b' });
      const imlec = RMsiz(t) % 400, nok = [];
      for (let x = 0; x <= 400; x += 2) {
        const ph = (x % 50) / 50, v = ph < 0.12 ? ph / 0.12 : Math.exp(-(ph - 0.12) * 3.2) + 0.14 * Math.exp(-(((ph - 0.42) / 0.05) ** 2));
        nok.push([20 + x, 214 + 42 * (x / 400) - 34 * (1 - 0.45 * x / 400) * v]);
      }
      s += S.cizgi(nok, { renk: 'clin', w: 2.4 });
      const ni = nok[Math.min(nok.length - 1, Math.round(imlec / 2))];
      s += S.daire(ni[0], ni[1], 5, { dolgu: 'accent', renk: 'paper' });
      s += S.cizgi([[20, 282], [420, 282]], { renk: 'line', w: 1 });
      s += S.rozet(350, 292, 'Hipotensión', { dolgu: 'crit-soft', renk: 'crit' });
    } else if (d === '1') {
      s += S.t(70, 22, 'Leucocitos en sangre', mid);
      for (let k = 0; k < 5; k++) s += lokosit(S, 26 + k * 22, 50, k < 2 ? 1 : 0.25);
      s += S.rozet(70, 86, 'Neutropenia transitoria', { dolgu: 'warn-soft', renk: 'warn' });
      s += S.ok([[140, 50], [196, 50]], { renk: 'muted' });
      // alveol ve pulmoner kapiller
      s += P(S, 'M200 150 C200 60 250 26 310 26 C370 26 420 60 420 150 Z', 'paper', 'basic', 2.6);
      s += S.t(310, 76, 'Alvéolo', mid);
      s += P(S, 'M150 150 H430 V196 H150 Z', 'clin-soft', 'none', 0) + P(S, 'M150 150 H430 M150 196 H430', 'none', 'clin', 2.6);
      for (const x of [214, 262, 330, 392]) s += lokosit(S, x, 173, 1);
      s += S.akis([[160, 173], [430, 173]], t, { n: 3, hiz: 0.15, r: 3.6, renk: 'clin' });
      for (const x of [250, 330, 390]) s += S.akis([[x, 100], [x, 168]], t + x, { n: 1, hiz: 0.35, r: 2.6, renk: 'accent' });
      s += S.t(160, 222, 'Capilar pulmonar: disfunción mediada por leucocitos', { c: 'k' });
      s += S.rozet(130, 270, 'Empeora la función pulmonar', { dolgu: 'warn-soft', renk: 'warn' }) + S.ok([[226, 270], [262, 270]], { renk: 'muted' })
        + S.rozet(330, 270, 'Hipoxemia', { dolgu: 'crit-soft', renk: 'crit' });
    } else {
      const sis = 1 + 0.16 * yum(((t * 0.25) % 1.2) / 1);
      s += S.t(220, 22, 'Capilares cerebrales', mid);
      s += P(S, 'M10 36 H430 V70 H10 Z', 'clin-soft', 'none', 0) + P(S, 'M10 36 H430 M10 70 H430', 'none', 'clin', 2.6);
      s += S.akis([[12, 53], [428, 53]], t, { n: 4, hiz: 0.45, r: 3.4, renk: 'clin' });
      const hucre = [[60, 120], [140, 112], [220, 124], [300, 114], [380, 122], [100, 182], [190, 188], [280, 184], [360, 186]];
      hucre.forEach(([x, y], k) => {
        s += `<g transform="translate(${x} ${y}) scale(${S.f(sis)})">` + P(S, 'M-30 -6 C-28 -26 -6 -30 10 -26 C30 -22 34 -4 30 10 C26 28 4 30 -12 28 C-30 24 -32 8 -30 -6 Z', 'basic-soft', 'basic', 1.8) + pul(S, 0, 0, 6, 'basic', 0.7) + '</g>';
        if (k < 5) s += S.akis([[x + 14, 72], [x + 10, y - 14]], t + k * 0.4, { n: 1, hiz: 0.5, r: 2.2, renk: 'basic' });
      });
      s += S.t(10, 228, 'Tejido cerebral: entra agua, las células se hinchan', { c: 'k' });
      s += S.rozet(80, 262, 'Diálisis agresiva', { dolgu: 'warn-soft', renk: 'warn' }) + S.ok([[150, 262], [176, 262]], { renk: 'muted' })
        + S.rozet(240, 262, 'Edema cerebral', { dolgu: 'crit-soft', renk: 'crit' }) + S.ok([[240, 276], [240, 286]], { renk: 'muted' })
        + S.t(240, 300, 'Alteración de la consciencia · signo focal', { a: 'middle', c: 'k b', renk: 'crit' });
    }
    return s;
  }
  const RMsiz = (t) => (t > 90 ? 399 : t * 60);
  const lokosit = (S, x, y, op) => `<g opacity="${op}">` + S.daire(x, y, 8, { dolgu: 'paper', renk: 'ink', w: 1.3 })
    + P(S, `M${x - 4} ${y - 1} q2 -4 4 0 q2 4 4 0`, 'none', 'accent', 2.4) + '</g>';
  VIZ.kl11b_diyaliz = (el) => SEKIL.sahne(el, {
    baslik: 'Hallazgos transitorios durante la diálisis', vb: [640, 310], vbDar: [360, 520], hareket: true,
    secenek: { id: 'dal', ad: 'Hallazgo', liste: (KL11B_DALLAR.diyaliz.map(([ad], i) => ({ d: String(i), ad }))) },
    ciz: (S, t, p) => S.dar
      ? g(105, 0, 0.8, diyalizor(S, t, p.dal)) + g(0, 252, 0.818, etki(S, t, p.dal))
      : diyalizor(S, t, p.dal) + g(186, 0, 1, etki(S, t, p.dal)),
    metin: (p) => dal('diyaliz', p)
  });

  /* ---------- 4) Potasyum: yük ile atılımın dengesi ---------- */
  const kDuzey = (p) => S_clamp(p.yuk === 'ek' ? 0.3 + 0.5 * Math.pow(15 / p.k, 0.8) : p.k < 5 ? Math.max(0.8, 0.3 + 0.5 * (5 / p.k)) : Math.min(0.7, 0.3 + 0.5 * (5 / p.k)), 0, 1);
  const S_clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  function kaynak(S, tur, x, y, on) {
    let s = `<g opacity="${on ? 1 : 0.28}">`;
    if (tur === 'travma') {
      s += P(S, `M${x - 26} ${y - 10} H${x - 4} L${x} ${y - 4} L${x - 3} ${y + 2} L${x + 2} ${y + 10} H${x - 26} Z`, 'clin-soft', 'clin', 1.6)
        + P(S, `M${x + 6} ${y - 10} H${x + 26} V${y + 10} H${x + 8} L${x + 4} ${y + 3} L${x + 9} ${y - 3} Z`, 'clin-soft', 'clin', 1.6);
      for (let k = -22; k < 26; k += 6) if (Math.abs(k) > 4) s += P(S, `M${x + k} ${y - 9} V${y + 9}`, 'none', 'clin', 1, ' opacity=".5"');
    } else if (tur === 'hemoliz') {
      s += P(S, `M${x - 18} ${y} C${x - 18} ${y - 14} ${x - 2} ${y - 14} ${x - 3} ${y - 4} L${x + 2} ${y + 3} L${x - 4} ${y + 12} C${x - 14} ${y + 12} ${x - 18} ${y + 8} ${x - 18} ${y} Z`, 'clin-soft', 'clin', 1.6)
        + P(S, `M${x + 4} ${y - 10} C${x + 18} ${y - 12} ${x + 22} ${y + 10} ${x + 6} ${y + 12} L${x + 9} ${y + 2} Z`, 'clin-soft', 'clin', 1.6);
    } else if (tur === 'enf') {
      for (const [dx, dy, r] of [[-12, -4, -20], [6, -8, 30], [2, 8, -10]]) s += `<rect x="${x + dx - 9}" y="${y + dy - 4}" width="18" height="8" rx="4" transform="rotate(${r} ${x + dx} ${y + dy})" style="fill:${S.renk('ok-soft')};stroke:${S.renk('ok')};stroke-width:1.4"/>`;
    } else {
      s += P(S, `M${x - 11} ${y - 18} H${x + 11} V${y + 6} Q${x} ${y + 14} ${x - 11} ${y + 6} Z`, 'basic-soft', 'basic', 1.6) + P(S, `M${x} ${y + 10} V${y + 20}`, 'none', 'basic', 2.4);
    }
    return s + '</g>';
  }
  VIZ.kl11b_metabolik = (el) => SEKIL.sahne(el, {
    baslik: 'Equilibrio entre la carga de potasio y la excreción renal', vb: [640, 300], vbDar: [360, 470], hareket: true,
    secenek: { id: 'yuk', ad: 'Carga de potasio', liste: ([{ d: 'ol', ad: 'Carga habitual' }, { d: 'ek', ad: 'Carga grande' }]) },
    param: [{ id: 'k', ad: 'Aclaramiento de creatinina', min: 1, max: 30, adim: 1, deger: 12, birim: 'mL/min' }],
    ciz(S, t, p) {
      const D = S.dar, L = kDuzey(p), ek = p.yuk === 'ek';
      const kay = [['travma', 'Traumatismo'], ['hemoliz', 'Hemólisis'], ['enf', 'Infección'], ['iv', 'Aporte de K⁺']];
      const vx1 = D ? 20 : 170, vx2 = D ? 262 : 466, vy = D ? 150 : 132, bx = D ? 300 : 512;
      let s = '';
      kay.forEach(([tur, ad], i) => {
        const x = D ? 45 + i * 90 : 60, y = D ? 36 : 40 + i * 58;
        s += kaynak(S, tur, x, y, ek) + S.t(x + (D ? 0 : 34), y + (D ? 34 : 5), ad, { a: D ? 'middle' : 'start', c: 'k', renk: ek ? 'ink' : 'muted' });
        if (ek) s += S.akis(D ? [[x, y + 40], [x, vy - 10]] : [[x + 34 + (ad.length * 6.4), y], [vx1 + 6, vy]], t + i * 0.3, { n: 2, hiz: 0.35, r: 3, renk: 'accent' });
      });
      s += S.ok(D ? [[6, vy], [vx1 + 4, vy]] : [[118, 262], [148, 262], [vx1 + 6, vy + 18]], { renk: 'muted' });
      s += S.t(D ? 6 : 104, D ? vy + 40 : 284, 'Ingesta habitual', { c: 'k m' });
      // plazma: damar
      s += P(S, `M${vx1} ${vy - 26} H${vx2} V${vy + 26} H${vx1} Z`, 'clin-soft', 'none', 0) + P(S, `M${vx1} ${vy - 26} H${vx2} M${vx1} ${vy + 26} H${vx2}`, 'none', 'clin', 2.8);
      s += S.akis([[vx1 + 4, vy - 8], [vx2 - 4, vy - 8]], t, { n: Math.round(3 + 10 * L), hiz: 0.12, r: 3.4, renk: 'accent' })
        + S.akis([[vx1 + 4, vy + 10], [vx2 - 4, vy + 10]], t + 3, { n: Math.round(2 + 8 * L), hiz: 0.1, r: 3.4, renk: 'accent' });
      s += S.t((vx1 + vx2) / 2, vy - 34, 'Plasma', mid);
      // böbrek ve idrar
      s += P(S, `M${bx} ${vy - 46} C${bx - 34} ${vy - 46} ${bx - 46} ${vy - 18} ${bx - 46} ${vy + 4} C${bx - 46} ${vy + 34} ${bx - 30} ${vy + 50} ${bx} ${vy + 50} C${bx + 24} ${vy + 50} ${bx + 34} ${vy + 34} ${bx + 30} ${vy + 18} C${bx + 26} ${vy + 8} ${bx + 18} ${vy + 8} ${bx + 18} ${vy} C${bx + 18} ${vy - 10} ${bx + 30} ${vy - 14} ${bx + 30} ${vy - 22} C${bx + 30} ${vy - 38} ${bx + 18} ${vy - 46} ${bx} ${vy - 46} Z`, 'clin-soft', 'clin', 2.6);
      const uy2 = D ? 300 : 290;
      s += tup(S, `M${bx + 18} ${vy + 4} C${bx + 40} ${vy + 30} ${bx + 24} ${vy + 70} ${bx + 24} ${uy2}`, 'warn', 9);
      s += S.akis([[bx - 10, vy], [bx + 18, vy + 4], [bx + 32, vy + 34], [bx + 24, vy + 70], [bx + 24, uy2]], t, { n: 1 + Math.round(p.k / 5), hiz: 0.1 + p.k / 70, r: 3, renk: 'accent' });
      s += S.t(bx - 8, vy + 70, ['Excreción', 'urinaria'], { a: 'end', c: 'k', lh: 15 });
      // klirens ölçeği (5 mL/dk sınırı)
      const sx1 = D ? 20 : 170, sx2 = D ? 262 : 440, sy = D ? 342 : 236, X = (v) => sx1 + (v / 30) * (sx2 - sx1);
      s += `<rect x="${sx1}" y="${sy - 5}" width="${S.f(X(5) - sx1)}" height="10" rx="3" style="fill:${S.renk('crit-soft')}"/>` + S.cizgi([[sx1, sy], [sx2, sy]], { renk: 'muted', w: 2 });
      for (const v of [0, 5, 30]) s += S.cizgi([[X(v), sy - 6], [X(v), sy + 6]], { renk: 'muted', w: 1.4 }) + S.t(X(v), sy + 22, String(v), { a: 'middle', c: 'k m' });
      s += S.t(sx1, sy - 14, 'Aclaramiento de creatinina (mL/min)', { c: 'k' }) + `<path d="M${S.f(X(p.k))} ${sy - 4} l-6 -10 h12 Z" style="fill:${S.renk('accent')}"/>`;
      // plazma K⁺ göstergesi (şematik)
      if (D) {
        const gx1 = 20, gx2 = 340, gy = 410, w = (gx2 - gx1) * L;
        s += S.t(gx1, gy - 14, 'Acumulación de K⁺ plasmático (esquemática)', { c: 'k b' });
        s += `<rect x="${gx1 + (gx2 - gx1) * 0.75}" y="${gy}" width="${(gx2 - gx1) * 0.25}" height="18" style="fill:${S.renk('crit-soft')}"/>`;
        s += `<rect x="${gx1}" y="${gy}" width="${S.f(w)}" height="18" rx="4" style="fill:${S.renk(L >= 0.75 ? 'crit' : 'accent')}"/>` + `<rect x="${gx1}" y="${gy}" width="${gx2 - gx1}" height="18" rx="4" style="fill:none;stroke:${S.renk('muted')}"/>`;
        s += S.t(gx2, gy + 38, 'Hiperpotasemia', { a: 'end', c: 'k b', renk: 'crit' });
      } else {
        const gx = 592, gy1 = 44, gy2 = 262, h = (gy2 - gy1) * L;
        s += S.t(gx + 14, 26, ['K⁺ plasmático', '(esquemático)'], { a: 'middle', c: 'k b', lh: 15 });
        s += `<rect x="${gx}" y="${gy1}" width="28" height="${(gy2 - gy1) * 0.25}" style="fill:${S.renk('crit-soft')}"/>`;
        s += `<rect x="${gx}" y="${S.f(gy2 - h)}" width="28" height="${S.f(h)}" rx="4" style="fill:${S.renk(L >= 0.75 ? 'crit' : 'accent')}"/>` + `<rect x="${gx}" y="${gy1}" width="28" height="${gy2 - gy1}" rx="4" style="fill:none;stroke:${S.renk('muted')}"/>`;
        s += S.t(gx - 6, gy1 + 14, 'Hiper-', { a: 'end', c: 'k', renk: 'crit' }) + S.t(gx - 6, gy1 + 30, 'potasemia', { a: 'end', c: 'k', renk: 'crit' });
      }
      return s;
    },
    metin(p) {
      const L = kDuzey(p), yuk = p.yuk === 'ek';
      const ilk = 'La hiperpotasemia suele aparecer cuando el aclaramiento de creatinina desciende por debajo de 5 mL/min. [[K7 s. 1278]]';
      if (yuk) return `Una carga elevada por traumatismo, hemólisis, infección o aporte de potasio puede provocar rápidamente hiperpotasemia incluso con un aclaramiento mayor. [[K7 s. 1278]] ${L >= 0.75 ? 'Con este aclaramiento la excreción no cubre la carga (esquemático).' : 'Con este aclaramiento la excreción aún cubre la carga (esquemático).'}`;
      return `${ilk} ${p.k < 5 ? 'El aclaramiento está por debajo del umbral y el potasio se acumula.' : 'Con una carga habitual, este aclaramiento suele bastar para eliminar el potasio.'} La hiperpotasemia puede poner en peligro la vida. [[K7 s. 1278]]`;
    }
  });

  /* ---------- 5) Alveol–kapiller birim: anemi, hacim yükü, geçirgenlik ---------- */
  VIZ.kl11b_organ = (el) => SEKIL.sahne(el, {
    baslik: 'Anemia, sobrecarga de volumen y permeabilidad en la unidad alveolocapilar', vb: [640, 300], vbDar: [360, 340], hareket: true,
    secenek: { id: 'dal', ad: 'Efecto orgánico', liste: (KL11B_DALLAR.organ.map(([ad], i) => ({ d: String(i), ad }))) },
    ciz(S, t, p) {
      const W = S.w, d = p.dal, an = d === '0', hy = d === '1', ge = d === '2';
      const th = hy ? 40 : ge ? 34 : 16, c1 = 110 + th, ch = hy ? 70 : 52, c2 = c1 + ch, cy = (c1 + c2) / 2;
      let s = '';
      s += P(S, `M24 110 C24 40 90 16 ${W / 2} 16 C${W - 90} 16 ${W - 24} 40 ${W - 24} 110 Z`, 'paper', 'basic', 2.6);
      if (hy || ge) s += P(S, `M30 110 C30 98 ${W * 0.3} ${hy ? 92 : 98} ${W / 2} ${hy ? 94 : 100} C${W * 0.7} ${hy ? 92 : 98} ${W - 30} 98 ${W - 30} 110 Z`, 'basic-soft', 'basic', 1.2);
      s += S.t(W / 2, 50, 'Alvéolo', mid);
      s += `<rect x="24" y="110" width="${W - 48}" height="${th}" style="fill:${S.renk('basic-soft')};opacity:.55"/>`;
      s += S.t(34, 110 + th / 2 + 5, 'Intersticio', { c: 'k' });
      s += P(S, `M10 ${c1} H${W - 10} V${c2} H10 Z`, 'clin-soft', 'none', 0);
      s += P(S, `M10 ${c1} H${W - 10}`, 'none', ge ? 'crit' : 'clin', 2.8, ge ? ' stroke-dasharray="26 9"' : '') + P(S, `M10 ${c2} H${W - 10}`, 'none', 'clin', 2.8);
      const n = an ? 3 : 7, hiz = an ? 0.24 : 0.1;
      for (let k = 0; k < n; k++) {
        const u = ((t * hiz) + k / n) % 1, x = -20 + u * (W + 40);
        s += elips(S, x, cy, 12, 6.5, 'clin', 'clin', 1) + elips(S, x, cy, 6, 2.6, 'clin-soft', 'none', 0);
      }
      const oks = an ? [0.2, 0.5, 0.8] : hy || ge ? [0.3, 0.7] : [0.2, 0.4, 0.6, 0.8];
      oks.forEach((u, k) => { s += S.akis([[W * u, 62], [W * u, c1 + 8]], t + k * 0.5, { n: 1, hiz: hy || ge ? 0.18 : 0.4, r: 3, renk: 'accent' }); });
      if (hy || ge) {
        const xs = ge ? [W * 0.18, W * 0.42, W * 0.66, W * 0.86] : [W * 0.25, W * 0.5, W * 0.75];
        xs.forEach((x, k) => { s += S.akis([[x, c1 + 6], [x + 6, 104]], t + k * 0.7, { n: 2, hiz: 0.3, r: 2.6, renk: 'basic' }); });
      }
      s += S.t(W - 20, c2 + 20, 'Capilar pulmonar', { a: 'end', c: 'k b', renk: 'clin' });
      const roz = an ? [['Hb 6–8 g/dL', 'crit'], ['GC ↑', 'accent'], ['2,3-DPG ↑ · acidosis', 'accent']]
        : hy ? [['Retención de Na⁺ y agua', 'warn'], ['Presión capilar ↑', 'crit'], ['Edema', 'crit']]
          : [['Presión capilar normal', 'basic'], ['Fuga por la barrera', 'crit'], ['Gradiente A–a O₂ ↑', 'crit']];
      roz.forEach(([y, r], k) => {
        const x = S.dar ? (k < 2 ? W * (0.27 + 0.48 * k) : W / 2) : W * (0.18 + 0.32 * k), yy = S.dar ? (k < 2 ? 270 : 306) : 274;
        s += S.rozet(x, yy, y, { dolgu: r + '-soft', renk: r });
      });
      return s;
    },
    metin: (p) => dal('organ', p)
  });

  /* ---------- 6) Ameliyat öncesi inceleme: ne gösterir? ---------- */
  function vent(S, W) {
    const ab = [['Oxigenación · ventilación', 'basic'], ['Hemoglobina', 'clin'], ['Ácido–base', 'warn']];
    let s = S.t(20, 26, 'Volumen respiratorio–tiempo', { c: 'k b' });
    const iz = (y0, A, T, renk, ad, yy) => {
      const pts = [];
      for (let x = 0; x <= W - 150; x += 3) pts.push([130 + x, y0 - A * (0.5 - 0.5 * Math.cos((2 * Math.PI * x) / T))]);
      return S.cizgi(pts, { renk, w: 2.6 }) + S.t(20, yy, ad, { c: 'k', renk });
    };
    s += iz(110, 34, 120, 'muted', 'Habitual', 98) + iz(220, 56, 66, 'accent', ['Compensación', 'de la acidosis'], 196);
    s += S.rozet(W - 110, 138, 'Ventilación minuto ↑', { dolgu: 'accent-soft', renk: 'accent' });
    s += S.t(20, S.dar ? 248 : 266, 'Gasometría:', { c: 'k b' });
    ab.forEach(([y, r], k) => { s += S.rozet(S.dar ? [130, 90, 240][k] : [210, 370, 490][k], S.dar ? (k < 1 ? 268 : 302) : 262, y, { dolgu: r + '-soft', renk: r }); });
    return s;
  }
  function ekg(S, W, t) {
    const D = S.dar, by = D ? 170 : 160, bw = D ? 180 : 200, b0 = W / 2 - 78;
    const tek = (u) => {
      const gs = (c, w, h) => h * Math.exp(-(((u - c) / w) ** 2));
      return gs(30, 7, 9) - gs(62, 2.5, 8) + gs(70, 3, 72) - gs(78, 2.5, 16) + gs(128, 12, 20);
    };
    const pts = [];
    for (let x = 10; x <= W - 10; x += 1.5) {
      let u = ((x - b0) % bw + bw) % bw;
      pts.push([x, by - tek(u)]);
    }
    let s = '';
    const bol = (a, b, renk) => `<rect x="${b0 + a}" y="${by - 96}" width="${b - a}" height="118" style="fill:${S.renk(renk)};opacity:.75"/>`;
    s += bol(20, 84, 'basic-soft') + bol(84, 110, 'crit-soft') + bol(110, 152, 'warn-soft');
    s += S.cizgi(pts, { renk: 'ink', w: 2.2 });
    const im = 10 + ((t * 90) % (W - 20));
    s += `<rect x="${S.f(im)}" y="${by - 100}" width="16" height="130" style="fill:${S.renk('paper')};opacity:.85"/>`;
    s += S.ok([[b0 + 70, by + 6], [b0 + 70, by - 72]], { renk: 'accent', cift: true, w: 1.6 });
    s += S.cizgi([[b0 + 60, by + 34], [b0 + 152, by + 34]], { renk: 'clin', w: 2 }) + S.cizgi([[b0 + 60, by + 28], [b0 + 60, by + 40]], { renk: 'clin', w: 2 }) + S.cizgi([[b0 + 152, by + 28], [b0 + 152, by + 40]], { renk: 'clin', w: 2 });
    s += S.t(b0 + 40, by - 104, ['PR · QRS', 'bloqueo de conducción'], { a: 'middle', c: 'k b', renk: 'basic', lh: 15 })
      + S.t(b0 + 97, by + 88, ['ST', 'isquemia'], { a: 'middle', c: 'k b', renk: 'crit', lh: 15 })
      + S.t(b0 + 140, by - 104, ['Onda T', 'K⁺, Ca²⁺'], { a: 'middle', c: 'k b', renk: 'warn', lh: 15 })
      + S.t(b0 + 106, by + 52, 'QT', { a: 'middle', c: 'k b', renk: 'clin' })
      + S.t(b0 + 78, by - 52, ['Voltaje de R', 'hipertrofia'], { c: 'k', renk: 'accent', lh: 15 });
    return s;
  }
  function eko(S, W, t) {
    const x0 = W / 2, ap = 22, R = 262, a = 0.86, k = 1 + 0.035 * Math.sin(t * 5);
    let s = P(S, `M${x0} ${ap} L${S.f(x0 - R * Math.sin(a))} ${S.f(ap + R * Math.cos(a))} A${R} ${R} 0 0 0 ${S.f(x0 + R * Math.sin(a))} ${S.f(ap + R * Math.cos(a))} Z`, 'line', 'muted', 1.2, ' fill-opacity=".35"');
    s += `<rect x="${x0 - 22}" y="4" width="44" height="18" rx="7" style="fill:${S.renk('muted')}"/>`;
    s += P(S, `M${x0} 50 C${x0 + 112} 58 ${x0 + 124} 200 ${x0 + 96} 258 L${x0 - 96} 258 C${x0 - 124} 200 ${x0 - 112} 58 ${x0} 50 Z`, 'basic-soft', 'basic', 2.6, ' fill-opacity=".55"');
    s += `<g transform="translate(${x0} 160) scale(${S.f(k)}) translate(${-x0} -160)">`;
    s += P(S, `M${x0 + 4} 76 C${x0 + 56} 86 ${x0 + 80} 140 ${x0 + 72} 196 L${x0 + 8} 196 Z`, 'clin-soft', 'clin', 12);
    s += P(S, `M${x0 - 4} 80 C${x0 - 40} 96 ${x0 - 76} 150 ${x0 - 70} 196 L${x0 - 8} 196 Z`, 'clin-soft', 'clin', 5);
    s += elips(S, x0 + 40, 224, 32, 24, 'clin-soft', 'clin', 3) + elips(S, x0 - 40, 224, 32, 24, 'clin-soft', 'clin', 3) + '</g>';
    s += S.t(x0 + 38, 150, 'VI', mid) + S.t(x0 - 38, 150, 'VD', mid) + S.t(x0, 276, 'Aurículas', { a: 'middle', c: 'k' });
    const sol = S.dar ? 12 : x0 - 250, sag = S.dar ? W - 12 : x0 + 250;
    s += S.t(sol, S.dar ? 288 : 70, ['Líquido', 'pericárdico'], { c: 'k b', renk: 'basic', lh: 15 }) + S.ok([[sol + (S.dar ? 30 : 64), S.dar ? 278 : 76], [x0 - 100, 230]], { renk: 'basic', w: 1.4 });
    s += S.t(sag, S.dar ? 288 : 70, ['Pared del VI', 'engrosada'], { a: 'end', c: 'k b', renk: 'clin', lh: 15 }) + S.ok([[sag - (S.dar ? 30 : 64), S.dar ? 278 : 76], [x0 + 80, 150]], { renk: 'clin', w: 1.4 });
    if (!S.dar) s += S.t(x0 + 250, 196, ['Movilidad parietal', 'y función'], { a: 'end', c: 'k', lh: 15 });
    return s;
  }
  VIZ.kl11b_inceleme = (el) => SEKIL.sahne(el, {
    baslik: 'Qué muestra cada prueba según la pregunta clínica', vb: [640, 300], vbDar: [360, 330], hareket: true,
    secenek: { id: 'dal', ad: 'Pregunta clínica', liste: (KL11B_DALLAR.inceleme.map(([ad], i) => ({ d: String(i), ad }))) },
    ciz: (S, t, p) => p.dal === '0' ? vent(S, S.w) : p.dal === '1' ? ekg(S, S.w, t) : eko(S, S.w, t),
    metin: (p) => dal('inceleme', p)
  });

  VIZ.kl11b_erisim = (el) => SEKIL.cizim(el, {
    baslik: 'Acceso venoso temporal para hemodiálisis',
    giris: 'Localice las venas utilizables para el catéter temporal de hemodiálisis. [[K7 s. 1281]]',
    gorunumler: [{ ad: 'Cuello, clavícula e ingle', resim: '../img/klinik/11b-venler.webp', en: 1024, boy: 683, noktalar: KL11B_VENLER }]
  });

  VIZ.kl11b_diyalizor = (el) => SEKIL.cizim(el, {
    baslik: 'Estructura del hemodializador de fibras huecas',
    giris: 'Examine los compartimentos de sangre y dializado y el contacto con la membrana. [[K7 s. 1277]]',
    gorunumler: [{
      ad: 'Corte del dializador', resim: '../img/klinik/11b-diyalizor.webp', en: 1024, boy: 687,
      noktalar: [
        { x: 88, y: 366, ad: 'Entrada de sangre', metin: 'La sangre entra por este extremo en el haz de fibras del dializador; la diálisis pone la sangre del paciente en contacto con la membrana. [[K7 s. 1277]]' },
        { x: 500, y: 366, ad: 'Fibras huecas', metin: 'Cuando la sangre atraviesa numerosas fibras huecas, el contacto con la membrana puede causar interacción leucocitaria y neutropenia transitoria. [[K7 s. 1277]]' },
        { x: 229, y: 248, ad: 'Entrada / salida del dializado', metin: 'El efecto vasodilatador del dializado, que circula por el compartimento exterior a las fibras, puede contribuir a la hipotensión durante la hemodiálisis. [[K7 s. 1277]]' },
        { x: 936, y: 366, ad: 'Salida de sangre', metin: 'Por aquí la sangre vuelve al paciente; la extracción rápida de líquido durante la diálisis contribuye a la hipotensión. [[K7 s. 1277]]' },
        { x: 742, y: 165, ad: 'Ampliación del corte', metin: 'En el corte ampliado la sangre está dentro de la fibra y el dializado fuera de su pared; el contacto de la sangre con la membrana de diálisis puede causar neutropenia. [[K7 s. 1277]]' }
      ]
    }]
  });

  VIZ.kl11b_fistul = (el) => SEKIL.cizim(el, {
    baslik: 'Fístula arteriovenosa de diálisis en el antebrazo',
    giris: 'Examine la anastomosis de la fístula, la vena dilatada y las agujas de diálisis. [[K7 s. 1281]]',
    gorunumler: [{
      ad: 'Vista del antebrazo', resim: '../img/klinik/11b-fistul.webp', en: 1024, boy: 687,
      noktalar: [
        { x: 445, y: 326, ad: 'Anastomosis arteriovenosa', metin: 'Los pacientes con ERC acuden con frecuencia para la creación o revisión de una fístula bajo anestesia local o regional. [[K7 s. 1281]]' },
        { x: 645, y: 302, ad: 'Vena cefálica dilatada', metin: 'En el brazo de la fístula no se mide la presión arterial con manguito por el riesgo de trombosis. [[K7 s. 1284]]' },
        { x: 563, y: 302, ad: 'Aguja y línea arteriales', metin: 'La imagen muestra la conexión de la línea de diálisis; en el brazo de la fístula no se mide la presión arterial con manguito. [[K7 s. 1284]]' },
        { x: 773, y: 268, ad: 'Aguja y línea venosas', metin: 'La imagen muestra la segunda aguja y línea; el libro no da detalles de la aguja, y en el brazo de la fístula no se usa manguito. [[K7 s. 1284]]' }
      ]
    }]
  });
})();
