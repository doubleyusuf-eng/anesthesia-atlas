(function () {
  'use strict';
  const VIZ = window.VIZ;

  /* ---------- Ortak çizim yardımcıları (gerçek biçimli parçalar) ---------- */
  const f = (v) => Math.round(v * 10) / 10;
  const P = (S, d, dolgu, renk, w = 1.6, ek = '') =>
    `<path d="${d}" style="fill:${S.renk(dolgu || 'none')};stroke:${S.renk(renk || 'none')};stroke-width:${w};stroke-linejoin:round;stroke-linecap:round${ek}"/>`;
  const E = (S, cx, cy, rx, ry, dolgu, renk, w = 1.6, ek = '') =>
    `<ellipse cx="${f(cx)}" cy="${f(cy)}" rx="${f(rx)}" ry="${f(ry)}" style="fill:${S.renk(dolgu)};stroke:${S.renk(renk)};stroke-width:${w}${ek}"/>`;
  const G = (tr, s) => `<g transform="${tr}">${s}</g>`;
  /* boru: dış duvar + iç (lümen/mukoza) — damar, bronş, özofagus */
  const boru = (S, pts, w, dis, ic) => S.cizgi(pts, { renk: dis, w }) + S.cizgi(pts, { renk: ic, w: Math.max(1, w - 5) });
  const rr = (x, y, w, h, r) => {
    r = Math.min(r, w / 2, h / 2);
    return `M${f(x + r)} ${f(y)}H${f(x + w - r)}A${f(r)} ${f(r)} 0 0 1 ${f(x + w)} ${f(y + r)}V${f(y + h - r)}A${f(r)} ${f(r)} 0 0 1 ${f(x + w - r)} ${f(y + h)}H${f(x + r)}A${f(r)} ${f(r)} 0 0 1 ${f(x)} ${f(y + h - r)}V${f(y + r)}A${f(r)} ${f(r)} 0 0 1 ${f(x + r)} ${f(y)}Z`;
  };
  const rnd = (i) => { const x = Math.sin(i * 127.1 + 31.7) * 43758.5453; return x - Math.floor(x); };
  /* çoklu çizginin u (0–1) kadarlık baş kısmı (ilerleyen bronkoskop/buji/tüp) */
  function kismi(pts, u) {
    const L = [0];
    for (let i = 1; i < pts.length; i++) L.push(L[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]));
    const h = Math.max(0, Math.min(1, u)) * L[L.length - 1], out = [pts[0]];
    for (let i = 1; i < pts.length; i++) {
      if (L[i] <= h) { out.push(pts[i]); continue; }
      const k = (h - L[i - 1]) / ((L[i] - L[i - 1]) || 1);
      out.push([pts[i - 1][0] + (pts[i][0] - pts[i - 1][0]) * k, pts[i - 1][1] + (pts[i][1] - pts[i - 1][1]) * k]);
      break;
    }
    if (out.length < 2) out.push(pts[0]);
    return out;
  }
  const zig = (x, y1, y2, a = 4) => { const p = []; for (let y = y1, k = 0; y <= y2; y += 4, k++) p.push([x + (k % 2 ? a : -a), y]); return p; };
  const carpi = (S, x, y, r = 6, renk = 'crit') =>
    S.cizgi([[x - r, y - r], [x + r, y + r]], { renk, w: 3 }) + S.cizgi([[x - r, y + r], [x + r, y - r]], { renk, w: 3 });
  const numara = (S, x, y, n, renk = 'accent') =>
    S.daire(x, y, 10, { dolgu: renk, renk: 'paper', w: 2 }) + S.t(x, y + 4.5, String(n), { a: 'middle', c: 'b k', renk: 'paper' });
  /* lejant satırları: numaralı ya da renkli nokta + kısa etiket */
  const satirlar = (S, x, y, rows, lh = 24) => rows.map((r, i) =>
    (r.n ? numara(S, x + 10, y + i * lh - 5, r.n, r.renk || 'accent') : S.daire(x + 10, y + i * lh - 5, 5, { dolgu: r.renk || 'accent', renk: 'paper', w: 1 }))
    + S.t(x + 26, y + i * lh, r.y, { c: 'k' + (r.b ? ' b' : '') })).join('');
  const cubuk = (S, x, y, ad, v, renk, gen = 150) =>
    S.t(x, y + 10, ad, { c: 'k' }) + P(S, rr(x + 100, y, gen, 12, 6), 'paper', 'line', 1) + P(S, rr(x + 100, y, Math.max(12, gen * v), 12, 6), renk, 'none', 0);

  /* ---------- 1) Akciğer nakli indüksiyonu: TEE dört boşluk + pulmoner arteriyol ---------- */
  const NK_METIN = {
    koru: 'Ventilación protectora: ventilación controlada por presión con volumen corriente <code>&lt; 6 mL/kg</code> y O₂ inspirado ajustado para una <code>SaO₂ &gt; 92%</code>; se adopta una estrategia de hipercapnia permisiva. Para evitar la hipotensión brusca en la inducción se usa ketamina, etomidato, un opioide o una combinación de ellos, y un BNM para la laringoscopia. [[K7 s. 1062]]',
    hiper: 'La hipercarbia y la acidosis pueden provocar vasoconstricción pulmonar e insuficiencia cardiaca derecha aguda: la arteriola se estrecha, el ventrículo derecho se dilata y se contrae débilmente. Con un FOP, la presión elevada de la aurícula derecha genera riesgo de embolia paradójica por el paso de derecha a izquierda; la ETE vigila la función del ventrículo derecho y el tabique interauricular. [[K7 s. 1062]]',
    ino: 'Mientras persisten la hipercarbia y la acidosis puede ser necesario el soporte hemodinámico con inotrópicos; además, la ETE evalúa el flujo venoso pulmonar tras la anastomosis. [[K7 s. 1062]]'
  };

  VIZ.kl06d_nakil_akis = (el) => SEKIL.sahne(el, {
    baslik: 'Inducción en el trasplante de pulmón: ventilación protectora, corazón derecho y FOP',
    vb: [640, 300],
    vbDar: [360, 612],
    hareket: true,
    secenek: { id: 'd', ad: 'Estado', liste: [{ d: 'koru', ad: 'Ventilación protectora' }, { d: 'hiper', ad: 'Hipercarbia / acidosis' }, { d: 'ino', ad: 'Soporte inotrópico' }] },
    metin: (p) => NK_METIN[p.d],
    ciz: (S, t, p) => S.dar
      ? G('translate(14 0)', kalp4(S, p.d, t)) + G('translate(40 312)', arteriyol(S, p.d, t))
      : kalp4(S, p.d, t) + G('translate(352 2)', arteriyol(S, p.d, t))
  });

  function kalp4(S, d, t) {
    const k = d === 'koru' ? 0 : d === 'hiper' ? 1 : 0.65;
    const atim = d === 'hiper' ? 0.35 : d === 'ino' ? 0.8 : 1;
    const b = 0.5 + 0.5 * Math.sin(t * 2 * Math.PI * 1.1);
    const c = b * atim, dx = -18 * k + 10 * c, lw = 8 * b, op = 1 - b;
    const R = 282, a = 34 * Math.PI / 180, ax = 170, ay = 14;
    const x1 = ax - R * Math.sin(a), y1 = ay + R * Math.cos(a), x2 = ax + R * Math.sin(a);
    let s = P(S, `M${ax} ${ay}L${f(x1)} ${f(y1)}A${R} ${R} 0 0 0 ${f(x2)} ${f(y1)}Z`, 'ink', 'line', 1, ';fill-opacity:.06');
    s += S.t(184, 26, 'Sonda ETE', { c: 'k m' });
    // miyokard
    s += P(S, `M${f(90 - 14 * k + dx * 0.6)} 120C${f(84 - 22 * k + dx)} 178 ${f(116 - 25 * k + dx * 0.5)} 258 210 278C${f(256 - lw)} 262 ${f(268 - lw)} 180 ${f(260 - lw * 0.5)} 116Z`, 'warn-soft', 'warn', 1.6);
    const sc = 176 + 30 * k;
    // sağ ventrikül (septum + serbest duvar) ve sol ventrikül
    s += P(S, `M164 124Q${f(sc - 6)} 200 202 258C${f(132 - 25 * k + dx * 0.5)} 242 ${f(100 - 22 * k + dx)} 172 ${f(104 - 14 * k + dx * 0.6)} 124Z`, 'basic-soft', 'basic', 1.4);
    s += P(S, `M178 124Q${f(sc + 6)} 200 214 258C${f(240 - lw)} 246 ${f(250 - lw)} 170 ${f(246 - lw * 0.5)} 124Z`, 'crit-soft', 'crit', 1.4);
    // atriyumlar
    const rax = 128 - 8 * k;
    s += E(S, rax, 86, 38 + 8 * k, 30 + 4 * k, 'basic-soft', 'warn', 3);
    s += E(S, 212, 86, 36, 30, 'crit-soft', 'warn', 3);
    // interatriyal septum + PFO flebi
    s += S.cizgi([[171, 56], [171, 78]], { renk: 'warn', w: 5 }) + S.cizgi([[171, 93], [171, 116]], { renk: 'warn', w: 5 });
    s += d === 'koru' ? S.cizgi([[174, 77], [174, 94]], { renk: 'warn', w: 2.5 }) : S.cizgi([[174, 77], [188, 96]], { renk: 'warn', w: 2.5 });
    // triküspit ve mitral yaprakçıklar (diyastolde açık)
    const yap = (hx, hy, kx, ky, ax2, ay2) => S.cizgi([[hx, hy], [S.lerp(kx, ax2, op), S.lerp(ky, ay2, op)]], { renk: 'warn', w: 2.5 });
    s += yap(106, 120, 134, 126, 112, 150) + yap(162, 120, 136, 126, 156, 150);
    s += yap(180, 120, 211, 126, 186, 150) + yap(244, 120, 213, 126, 238, 150);
    // kan akımı
    s += S.akis([[rax, 72], [134, 120], [140, 190], [178, 240]], t, { renk: 'basic', n: 4, hiz: 0.22 * atim + 0.05, r: 3.5 });
    s += S.akis([[212, 72], [212, 120], [218, 190], [210, 240]], t, { renk: 'crit', n: 4, hiz: 0.3, r: 3.5 });
    if (d !== 'koru') {
      s += S.akis([[150, 86], [171, 86], [198, 92]], t, { renk: 'basic', n: 2, hiz: d === 'hiper' ? 0.6 : 0.3, r: 3.5 });
      s += S.ok([[232, 40], [184, 82]], { renk: 'crit', w: 1.5 }) + S.t(236, 42, 'FOP: D → I', { c: 'k b', renk: 'crit' });
    }
    const mid = { a: 'middle', c: 'b' };
    s += S.t(rax, 92, 'AD', mid) + S.t(212, 92, 'AI', mid) + S.t(140 - 8 * k, 198, 'VD', mid) + S.t(224, 198, 'VI', mid);
    s += S.t(8, 296, d === 'koru' ? 'VD de tamaño normal, contracción potente' : d === 'hiper' ? 'VD dilatado, VS ↓' : 'Puede requerirse soporte inotrópico', { c: 'k m' });
    return s;
  }

  function arteriyol(S, d, t) {
    const r = d === 'koru' ? 17 : 8, wd = d === 'koru' ? 7 : 11, y = 64;
    let s = S.t(0, 16, 'Arteriola pulmonar', { c: 'b k' });
    s += S.rozet(236, 12, d === 'koru' ? 'RVP normal' : 'RVP ↑', { dolgu: d === 'koru' ? 'ok-soft' : 'crit-soft', renk: d === 'koru' ? 'ok' : 'crit' });
    s += P(S, rr(8, y - r - wd, 264, 2 * (r + wd), r + wd), 'crit-soft', 'crit', 1.4);
    for (let x = 22; x < 262; x += 12) {
      s += S.cizgi([[x, y - r - wd + 2], [x, y - r - 1]], { renk: 'crit', w: 1.2, soluk: true }) + S.cizgi([[x, y + r + 1], [x, y + r + wd - 2]], { renk: 'crit', w: 1.2, soluk: true });
    }
    s += P(S, rr(8, y - r, 264, 2 * r, r), 'paper', 'crit', 1);
    s += S.akis([[14, y], [266, y]], t, { renk: 'basic', n: 6, hiz: d === 'koru' ? 0.35 : d === 'hiper' ? 0.1 : 0.2, r: Math.min(5, r * 0.5) });
    // alveoller ve CO₂
    const nC = d === 'koru' ? 2 : d === 'hiper' ? 6 : 5;
    [60, 140, 220].forEach((ax, j) => {
      s += E(S, ax, 138, 28, 24, 'accent-soft', 'accent', 1.4);
      for (let i = 0; i < nC; i++) {
        const an = rnd(j * 10 + i) * 6.283 + t * 0.6, rd = 5 + rnd(j * 10 + i + 5) * 14;
        s += S.daire(ax + Math.cos(an) * rd, 138 + Math.sin(an) * rd * 0.8, 3, { dolgu: 'warn', renk: 'paper', w: 0.8 });
      }
    });
    s += S.t(140, 182, d === 'koru' ? 'Ventilación protectora (VCP)' : 'CO₂ ↑ · pH ↓ → vasoconstricción', { a: 'middle', c: 'k b', renk: 'warn' });
    s += cubuk(S, 0, 196, 'RVP', d === 'koru' ? 0.3 : 0.88, 'crit', 170) + cubuk(S, 0, 216, 'VS del VD', d === 'koru' ? 0.85 : d === 'hiper' ? 0.35 : 0.68, 'basic', 170);
    // PCV basınç dalgası
    s += S.t(0, 262, 'VCP', { c: 'b k' });
    const dal = [];
    for (let x = 40; x <= 276; x += 2) { const ph = ((((x - 40) / 60 - t * 0.5) % 1) + 1) % 1; dal.push([x, ph < 0.4 ? 244 : 266]); }
    s += S.cizgi(dal, { renk: 'accent', w: 2 });
    s += S.rozet(62, 286, 'VT < 6 mL/kg', { dolgu: 'accent-soft', renk: 'accent' }) + S.rozet(196, 286, 'SaO₂ > 92%', { dolgu: 'ok-soft', renk: 'ok' });
    return s;
  }

  /* ---------- 2) Tek akciğer nakli: hilus anastomozları ve kesilen 3 sistem ---------- */
  const GREFT_SEC = [
    { d: 'anastomoz', ad: '3 anastomosis' },
    { d: 'kpb', ad: 'CEC / ECMO' },
    { d: 'noron', ad: 'Denervación' },
    { d: 'lenf', ad: 'Pérdida linfática' },
    { d: 'brons', ad: 'Vaso bronquial' }
  ];
  const GREFT_METIN = {
    anastomoz: 'Tras extirpar el pulmón del receptor se anastomosan la arteria pulmonar, el manguito auricular izquierdo que incluye las venas pulmonares y el bronquio; la línea de sutura bronquial se inspecciona mediante broncoscopia flexible. El trasplante corazón-pulmón, en cambio, se realiza mediante esternotomía media con CEC. [[K7 s. 1063]]',
    kpb: 'Se vigila la respuesta del paciente cuando se colapsa el pulmón que se va a sustituir y se pinza su arteria pulmonar; la hipoxemia persistente (<code>SpO₂ &lt; 88%</code>) o la insuficiencia cardiaca derecha pueden requerir CEC/ECMO. Se usan milrinona y NO inhalado; cada vez se prefiere más la ECMO. [[K7 s. 1063]]',
    noron: 'Pese a la denervación, el patrón respiratorio y la vasoconstricción pulmonar hipóxica (VPH) siguen siendo normales; en cambio, se pierde el reflejo tusígeno por debajo de la carina y en algunos pacientes aparece hiperreactividad bronquial. [[K7 s. 1063–1064]]',
    lenf: 'La interrupción del drenaje linfático aumenta el agua pulmonar extravascular y predispone al injerto al edema pulmonar; por ello debe evitarse la sobrecarga de líquidos. [[K7 s. 1064]]',
    brons: 'La interrupción de la circulación de la arteria bronquial predispone la línea de sutura bronquial a la dehiscencia isquémica; la presión inspiratoria máxima se mantiene en el nivel más bajo posible, y el O₂ inspirado en el más bajo que permita una <code>PaO₂ &gt; 60 mmHg</code>. [[K7 s. 1063–1064]]'
  };
  const GREFT_LEJ = {
    anastomoz: [{ n: 1, renk: 'basic', y: 'Arteria pulmonar' }, { n: 2, renk: 'crit', y: 'Manguito de la AI (VP)' }, { n: 3, renk: 'accent', y: 'Bronquio' }, { renk: 'ink', y: 'Broncoscopio: línea de sutura' }, { renk: 'muted', y: 'Corazón-pulmón: esternotomía + CEC' }],
    kpb: [{ renk: 'crit', y: 'Si persiste SpO₂ < 88%', b: 1 }, { renk: 'crit', y: 'o hay IC derecha' }, { renk: 'accent', y: '→ CEC o ECMO' }, { renk: 'accent', y: 'Cada vez se prefiere más la ECMO' }, { renk: 'clin', y: 'Milrinona · NO inhalado' }],
    noron: [{ renk: 'warn', y: 'Nervios seccionados', b: 1 }, { renk: 'ok', y: 'Patrón respiratorio: normal' }, { renk: 'ok', y: 'VPH: normal' }, { renk: 'crit', y: 'Tos bajo la carina: ausente' }, { renk: 'warn', y: 'Posible hiperreactividad' }],
    lenf: [{ renk: 'ok', y: 'Drenaje linfático interrumpido', b: 1 }, { renk: 'basic', y: 'Agua extravascular ↑' }, { renk: 'crit', y: 'Riesgo de edema pulmonar' }, { renk: 'accent', y: 'Evitar sobrecarga hídrica' }],
    brons: [{ renk: 'crit', y: 'Arteria bronquial seccionada', b: 1 }, { renk: 'warn', y: 'Isquemia de la sutura bronquial' }, { renk: 'accent', y: 'Presión pico mínima' }, { renk: 'accent', y: 'PaO₂ > 60 mmHg: FiO₂ mínima' }]
  };

  VIZ.kl06d_greft = (el) => SEKIL.sahne(el, {
    baslik: 'Hilio en el trasplante de un solo pulmón: 3 anastomosis y 3 sistemas seccionados',
    vb: [640, 300],
    vbDar: [360, 400],
    hareket: true,
    secenek: { id: 'g', ad: 'Examinar', liste: GREFT_SEC },
    metin: (p) => GREFT_METIN[p.g],
    ciz: (S, t, p) => S.dar
      ? G('scale(.9)', hilus(S, p.g, t)) + satirlar(S, 8, 284, GREFT_LEJ[p.g], 23)
      : G('translate(0 6) scale(.95)', hilus(S, p.g, t)) + satirlar(S, 396, 60, GREFT_LEJ[p.g], 30)
  });

  function hilus(S, g, t) {
    const kpb = g === 'kpb';
    let s = '';
    // karşı (sağ) akciğer ve aort
    s += P(S, 'M10 70C26 36 64 40 74 88C82 140 78 200 68 248C52 282 16 274 10 240Z', 'clin-soft', 'clin', 1.4, ';opacity:.8');
    s += boru(S, [[162, 262], [160, 140], [164, 84], [186, 62], [208, 74], [214, 110], [214, 290]], 22, 'crit', 'crit-soft');
    // sol akciğer (donör ya da kollabe alıcı) + iç dallar
    const akc = 'M264 40C330 2 396 60 392 168C390 248 350 290 292 286C262 282 250 252 258 212C262 182 250 152 256 120C258 84 254 56 264 40Z';
    let ic = S.cizgi([[262, 182], [300, 150], [338, 110]], { renk: 'muted', w: 4 }) + S.cizgi([[262, 182], [306, 204], [346, 236]], { renk: 'muted', w: 4 })
      + S.cizgi([[300, 150], [328, 166]], { renk: 'muted', w: 3 }) + S.cizgi([[306, 204], [322, 226]], { renk: 'muted', w: 3 })
      + S.cizgi([[262, 136], [312, 150], [352, 186]], { renk: 'basic', w: 4 }) + S.cizgi([[262, 136], [304, 106], [344, 78]], { renk: 'basic', w: 4 })
      + boru(S, [[262, 240], [300, 234]], 10, 'crit', 'crit-soft') + boru(S, [[262, 266], [300, 272]], 10, 'crit', 'crit-soft');
    if (g === 'noron') [[338, 110], [346, 236], [328, 166]].forEach(([x, y]) => { ic += carpi(S, x, y, 4); });
    const akcS = P(S, akc, kpb ? 'line' : 'clin-soft', kpb ? 'muted' : 'clin', 1.4, kpb ? ';opacity:.75' : '') + ic;
    s += kpb ? G('translate(262 170) scale(.72) translate(-262 -170)', akcS) : akcS;
    s += S.t(334, 20, kpb ? 'Pulmón colapsado del receptor' : 'Pulmón donante', { a: 'middle', c: 'k b' });
    // trakea ve ana bronşlar
    s += boru(S, [[110, -2], [110, 114]], 26, 'muted', 'paper');
    for (let y = 8; y < 108; y += 10) s += S.cizgi([[99, y], [121, y]], { renk: 'line', w: 2 });
    s += boru(S, [[110, 108], [86, 130], [60, 150]], 18, 'muted', 'paper');
    s += boru(S, [[110, 108], [150, 150], [200, 178], [229, 184]], 18, 'muted', 'paper');
    s += boru(S, [[231, 184], [262, 182]], 18, g === 'brons' ? 'warn' : 'muted', g === 'brons' ? 'warn-soft' : 'paper');
    // pulmoner arter ve sol atriyum manşeti
    s += boru(S, [[178, 292], [176, 222], [190, 160], [229, 138]], 20, 'basic', 'basic-soft') + boru(S, [[231, 138], [262, 136]], 18, 'basic', 'basic-soft');
    s += E(S, 176, 270, 36, 18, 'crit-soft', 'crit', 1.6);
    s += boru(S, [[200, 264], [229, 260]], 24, 'crit', 'crit-soft');
    s += boru(S, [[231, 252], [262, 240]], 11, 'crit', 'crit-soft') + boru(S, [[231, 268], [262, 266]], 11, 'crit', 'crit-soft');
    s += S.t(186, 52, 'Ao', { a: 'middle', c: 'k m' }) + S.t(176, 275, 'AI', { a: 'middle', c: 'k b' }) + S.t(122, 12, 'Tráquea', { c: 'k m' });
    // vagus dalları
    const sOn = g === 'noron';
    s += S.cizgi([[130, 0], [132, 60], [142, 100], [182, 120], [229, 128]], { renk: 'warn', w: sOn ? 3.5 : 2 });
    s += S.cizgi([[231, 128], [262, 126]], { renk: 'warn', w: 2, kesik: !kpb, soluk: !kpb && !sOn });
    // lenfatikler ve lenf nodları
    const lOn = g === 'lenf';
    s += S.cizgi([[229, 210], [200, 214], [150, 200], [128, 150]], { renk: 'ok', w: lOn ? 3 : 2 });
    s += S.cizgi([[262, 212], [231, 210]], { renk: 'ok', w: lOn ? 3 : 2, kesik: !kpb, soluk: !kpb && !lOn });
    s += S.daire(150, 200, 6, { dolgu: 'ok-soft', renk: 'ok' }) + S.daire(128, 150, 6, { dolgu: 'ok-soft', renk: 'ok' });
    // bronşiyal arter
    const bOn = g === 'brons';
    s += S.cizgi([[214, 196], [222, 194], [229, 194]], { renk: 'crit', w: bOn ? 3 : 2 });
    s += S.cizgi([[231, 194], [258, 193]], { renk: 'crit', w: 2, kesik: !kpb, soluk: !kpb && !bOn });
    // anastomoz sütür hatları
    if (!kpb) {
      const sr = g === 'anastomoz' ? 'accent' : 'ink', sw = g === 'anastomoz' ? 2 : 1.2;
      s += S.cizgi(zig(230, 172, 194), { renk: sr, w: sw }) + S.cizgi(zig(230, 128, 148), { renk: sr, w: sw }) + S.cizgi(zig(230, 246, 274), { renk: sr, w: sw });
    }
    if (g === 'anastomoz') {
      s += numara(S, 248, 138, 1, 'basic') + numara(S, 248, 258, 2, 'crit') + numara(S, 248, 184, 3, 'accent');
      const u = Math.min(1, (t % 6) / 4);
      const sk = kismi([[110, -4], [110, 108], [150, 150], [200, 178], [222, 184]], u);
      const uc = sk[sk.length - 1];
      s += S.cizgi(sk, { renk: 'ink', w: 4 }) + S.daire(uc[0], uc[1], 4, { dolgu: 'accent', renk: 'paper', w: 1 });
    }
    if (kpb) {
      s += S.cizgi([[200, 126], [205, 160]], { renk: 'ink', w: 5 }) + S.cizgi([[205, 160], [213, 190]], { renk: 'ink', w: 3 }) + S.daire(214, 196, 5, { dolgu: 'paper', renk: 'ink', w: 2 });
      s += S.t(222, 112, 'Pinza de AP', { c: 'k b' });
    }
    if (sOn) s += carpi(S, 230, 128);
    if (lOn) {
      s += carpi(S, 230, 211);
      const n = Math.min(38, 6 + Math.floor(t * 5));
      for (let i = 0; i < n; i++) s += S.daire(292 + rnd(i) * 80, 70 + rnd(i + 50) * 190, 3, { dolgu: 'basic', renk: 'paper', w: 0.6 });
    }
    if (bOn) {
      s += carpi(S, 230, 194, 5);
      s += E(S, 247, 183, 22, 14, 'warn', 'none', 0, `;opacity:${f(0.2 + 0.15 * Math.sin(t * 3))}`);
    }
    return s;
  }

  /* ---------- 3) Özofagus hastalıkları: sagittal kesitte aspirasyon ve hava yolu riski ---------- */
  const OZ_SEC = [
    { d: 'tumor', ad: 'Tumor / cáncer' },
    { d: 'reflu', ad: 'ERGE / Barrett' },
    { d: 'motilite', ad: 'Acalasia / Zenker' },
    { d: 'buji', ad: 'TDL y bujía' }
  ];
  const OZ_METIN = {
    tumor: 'La mayoría de los tumores esofágicos son carcinomas de células escamosas; la mayoría se localizan en el esófago distal. Además de la anemia y la pérdida de peso, dados los antecedentes de tabaquismo y consumo de alcohol, deben investigarse EPOC, EAC y disfunción hepática. [[K7 s. 1064–1065]]',
    reflu: 'La esofagitis refractaria, la estenosis, la aspiración recurrente o el esófago de Barrett son indicaciones quirúrgicas (Nissen, Belsey, Hill, Collis–Nissen). En decúbito supino aumentan la regurgitación y la tos; la aspiración crónica puede causar fibrosis pulmonar. Se administra profilaxis antirreflujo y se realiza una inducción de secuencia rápida. [[K7 s. 1065]]',
    motilite: 'La acalasia suele ser aislada; en la esclerosis sistémica (esclerodermia) se evalúa la afectación renal, cardiaca y pulmonar, así como el fenómeno de Raynaud. La disfunción cricofaríngea con frecuencia produce un divertículo de Zenker. [[K7 s. 1065]]',
    buji: 'En las intervenciones que incluyen toracoscopia o toracotomía se usa un tubo de doble luz; cuando el cirujano solicita avanzar una bujía de gran calibre por el esófago, debe evitarse la lesión faríngea o esofágica. [[K7 s. 1065–1066]]'
  };
  const OZ_LEJ = {
    tumor: [{ n: 1, renk: 'clin', y: 'Mayoría distal; predomina el carcinoma escamoso' }, { n: 2, renk: 'muted', y: 'Tabaco → EPOC' }, { n: 3, renk: 'crit', y: 'EAC; alcohol → disfunción hepática' }, { renk: 'warn', y: 'Disfagia · anemia · pérdida de peso' }],
    reflu: [{ n: 1, renk: 'warn', y: 'Esfínter inferior incompetente: reflujo' }, { n: 2, renk: 'crit', y: 'Aspiración; fibrosis si es crónica' }, { renk: 'warn', y: 'Regurgitación y tos en decúbito' }, { renk: 'accent', y: 'Inducción de secuencia rápida (ISR)' }, { renk: 'accent', y: 'Metoclopramida, anti-H₂, citrato de Na, IBP' }],
    motilite: [{ n: 1, renk: 'basic', y: 'Acalasia: esófago dilatado' }, { n: 2, renk: 'crit', y: 'Esfínter inferior estrecho, retención' }, { n: 3, renk: 'clin', y: 'Trastorno cricofaríngeo → Zenker' }, { renk: 'warn', y: 'Esclerodermia: riñón, corazón, pulmón' }, { renk: 'warn', y: 'Raynaud frecuente' }],
    buji: [{ n: 1, renk: 'accent', y: 'Toracoscopia/toracotomía: TDL' }, { n: 2, renk: 'ink', y: 'Bujía de gran calibre' }, { n: 3, renk: 'crit', y: 'Cuidado con la lesión faríngea/esofágica' }]
  };

  VIZ.kl06d_ozofagus_risk = (el) => SEKIL.sahne(el, {
    baslik: 'Corte sagital: enfermedad esofágica, vía de aspiración y riesgo para la vía aérea',
    vb: [640, 304],
    vbDar: [360, 450],
    hareket: true,
    secenek: { id: 'o', ad: 'Grupo de pacientes', liste: OZ_SEC },
    metin: (p) => OZ_METIN[p.o],
    ciz: (S, t, p) => S.dar
      ? G('translate(30 0)', ozofagus(S, p.o, t)) + satirlar(S, 6, 330, OZ_LEJ[p.o], 24)
      : G('translate(10 0)', ozofagus(S, p.o, t)) + satirlar(S, 334, 70, OZ_LEJ[p.o], 34)
  });

  function ozofagus(S, o, t) {
    let s = '';
    // omurga (arka), kalp (ön), diyafram, mide
    for (let i = 0; i < 10; i++) s += P(S, rr(226, 6 + i * 29, 30, 23, 6), 'line', 'muted', 1, ';opacity:.7');
    s += P(S, 'M58 182C56 156 92 146 120 152C146 158 156 176 148 196C140 212 104 214 80 208C66 204 58 196 58 182Z', 'crit-soft', 'crit', 1.2, ';opacity:.6');
    s += P(S, 'M24 222C80 196 200 196 296 226', 'none', 'warn', 5);
    s += P(S, 'M182 236C196 252 214 252 236 244C268 234 292 254 288 276C284 296 244 300 216 292C196 286 186 270 184 256Z', 'crit-soft', 'crit', 1.6);
    // farinks, epiglot, larinks–trakea
    s += boru(S, [[140, -2], [150, 30], [166, 58]], 24, 'crit', 'crit-soft');
    s += boru(S, [[150, 40], [128, 54], [122, 64]], 18, 'muted', 'paper');
    s += P(S, 'M138 40C130 32 128 22 134 18C140 26 142 32 140 40Z', 'warn-soft', 'warn', 1.2);
    s += boru(S, [[122, 60], [124, 110], [126, 158]], 20, 'muted', 'paper');
    for (let y = 72; y < 152; y += 10) s += S.cizgi([[115, y], [133, y + 1]], { renk: 'line', w: 2 });
    s += boru(S, [[126, 156], [112, 178]], 12, 'muted', 'paper') + boru(S, [[126, 156], [140, 178]], 12, 'muted', 'paper');
    // özofagus gövdesi (genişlik profili)
    const cx = (y) => 170 + (y - 60) * 0.04;
    const wd = (y) => {
      let w = 16;
      if (o === 'motilite') w += 22 * Math.exp(-Math.pow((y - 150) / 48, 2));
      if (y > 222) w = o === 'motilite' ? 7 : o === 'reflu' ? 18 : 13;
      return w;
    };
    const lum = (y) => {
      let w = wd(y) / 2 - 4;
      if (o === 'tumor' && y > 182 && y < 214) w = 1.5;
      if (y > 222 && o !== 'reflu') w = o === 'motilite' ? 0.6 : 1.5;
      return Math.max(0.6, w);
    };
    const L = [], R = [], l1 = [], r1 = [];
    for (let y = 60; y <= 238; y += 4) { L.push([cx(y) - wd(y) / 2, y]); R.unshift([cx(y) + wd(y) / 2, y]); l1.push([cx(y) - lum(y), y]); r1.unshift([cx(y) + lum(y), y]); }
    s += P(S, S.d(L.concat(R)) + 'Z', 'crit-soft', 'crit', 1.6);
    s += P(S, S.d(l1.concat(r1)) + 'Z', 'paper', 'none', 0);
    s += boru(S, [[177, 236], [186, 248]], 13, 'crit', o === 'reflu' ? 'paper' : 'crit-soft');
    // krikofaringeus ve alt sfinkter
    s += S.cizgi([[cx(64) - 11, 64], [cx(64) + 11, 64]], { renk: 'crit', w: o === 'motilite' ? 6 : 4 });
    if (o === 'reflu') s += S.cizgi([[cx(230) - 13, 230], [cx(230) - 7, 230]], { renk: 'crit', w: 4 }) + S.cizgi([[cx(230) + 7, 230], [cx(230) + 13, 230]], { renk: 'crit', w: 4 });
    else s += S.cizgi([[cx(230) - 9, 230], [cx(230) + 9, 230]], { renk: 'crit', w: o === 'motilite' ? 7 : 4 });
    s += S.t(16, 214, 'Diafragma', { c: 'k m' }) + S.t(272, 300, 'Estómago', { a: 'end', c: 'k m' }) + S.t(64, 232, 'Corazón', { c: 'k m', renk: 'crit' });
    s += S.t(252, 12, 'Columna', { a: 'end', c: 'k m' });

    if (o === 'tumor') {
      s += P(S, 'M164 180C170 170 190 172 194 182C200 192 196 206 190 214C182 222 166 218 162 208C158 198 160 188 164 180Z', 'clin-soft', 'clin', 1.6, ';opacity:.92');
      for (let i = 0; i < 4; i++) s += S.daire(cx(170) + Math.sin(i * 2.1) * 2, 172 - i * 9 + Math.sin(t * 3 + i) * 1.5, 3.2, { dolgu: 'warn', renk: 'paper', w: 0.8 });
      s += numara(S, 206, 196, 1, 'clin') + numara(S, 104, 110, 2, 'muted') + numara(S, 100, 182, 3, 'crit');
    } else if (o === 'reflu') {
      s += S.akis([[214, 262], [186, 248], [177, 236], [174, 190], [172, 120], [170, 66], [160, 50], [136, 52], [124, 72], [125, 140]], t, { renk: 'warn', n: 7, hiz: 0.12, r: 3.5 });
      s += numara(S, 206, 226, 1, 'warn') + numara(S, 104, 110, 2, 'crit');
    } else if (o === 'motilite') {
      // tutulan sıvı düzeyi
      const yuz = 132 + Math.sin(t * 2) * 1.5, al = [], ar = [];
      for (let y = 136; y <= 222; y += 4) { al.push([cx(y) - lum(y), y]); ar.unshift([cx(y) + lum(y), y]); }
      s += P(S, `M${f(cx(yuz) - lum(yuz))} ${f(yuz)}` + 'L' + S.d(al.concat(ar)).slice(1) + `L${f(cx(yuz) + lum(yuz))} ${f(yuz)}Z`, 'basic-soft', 'basic', 1);
      s += P(S, 'M178 48C196 38 214 46 210 66C206 82 188 82 180 70Z', 'crit-soft', 'crit', 1.6);
      s += numara(S, 206, 150, 1, 'basic') + numara(S, 204, 230, 2, 'crit') + numara(S, 212, 40, 3, 'clin');
    } else {
      s += boru(S, [[112, -2], [118, 40], [122, 80], [124, 150], [134, 172]], 9, 'accent', 'accent-soft');
      s += E(S, 123, 128, 10, 6, 'accent-soft', 'accent', 1.2, ';opacity:.8') + E(S, 132, 168, 6, 4, 'basic-soft', 'basic', 1.2);
      const u = Math.min(1, (t % 7) / 5);
      const bj = kismi([[150, -6], [154, 26], [168, 56], [172, 110], [175, 180], [178, 232]], u);
      s += S.cizgi(bj, { renk: 'ink', w: 9 }) + S.cizgi(bj, { renk: 'muted', w: 4 });
      s += E(S, 160, 44, 18, 14, 'crit', 'none', 0, `;opacity:${f(0.16 + 0.12 * Math.sin(t * 4))}`);
      s += numara(S, 100, 100, 1, 'accent') + numara(S, 200, 140, 2, 'ink') + numara(S, 194, 30, 3, 'crit');
    }
    return s;
  }

  /* ---------- 4) Özofajektomi: yollar, künt diseksiyonda bası, kolon grefti, sıvı ---------- */
  const OZJ_AD = ['1. Abordajes', '2. Disección roma', '3. Injerto cólico', '4. Líquidos y posop.'];
  const OZJ_METIN = [
    'En el abordaje transhiatal se practican incisiones en la parte superior del abdomen y en el lado izquierdo del cuello; en el torácico, toracotomía posterolateral más incisiones abdominal y cervical izquierda; la vía mínimamente invasiva combina laparoscopia y toracoscopia. Tras la resección, se eleva el estómago hasta el tórax o se usa el colon; está indicada la monitorización directa de la presión arterial. [[K7 s. 1064–1066]]',
    'En la esofagectomía transhiatal, los separadores subesternal y diafragmático pueden alterar la función cardiaca; durante la disección roma a ciegas, la mano del cirujano puede impedir transitoriamente el llenado cardiaco y causar hipotensión profunda y marcada estimulación vagal. [[K7 s. 1066]]',
    'En la interposición cólica, se lleva el injerto pediculado de colon hasta el cuello por el mediastino posterior; para la viabilidad del injerto deben mantenerse presión arterial, gasto cardiaco y hemoglobina adecuados, y la acidosis metabólica progresiva puede ser un signo precoz de isquemia. [[K7 s. 1066]]',
    'Tanto el exceso como el defecto de líquidos empeoran los resultados; la fluidoterapia dirigida por objetivos, con mediciones como la variación del volumen sistólico, puede ser útil. En el posoperatorio se aplican ventilación pulmonar protectora y analgesia multimodal. [[K7 s. 1066]]'
  ];
  const KALP = 'M104 136C112 114 172 110 200 128C224 146 216 190 180 206C150 216 116 202 106 180C98 162 98 148 104 136Z';
  const KOLON = [[236, 264], [206, 252], [178, 232], [166, 200], [162, 130], [160, 60], [160, 2]];

  VIZ.kl06d_ozofajektomi = (el) => SEKIL.adim(el, {
    baslik: 'Abordajes de la esofagectomía, compresión cardiaca en la disección roma, interposición cólica y líquidos',
    vb: [640, 300],
    vbDar: [360, 590],
    hareket: true,
    oto: false,
    adimlar: OZJ_AD.map((ad, i) => ({
      ad,
      metin: OZJ_METIN[i],
      ciz: (S, t) => S.dar
        ? G('translate(30 0)', ozjSema(S, i, t)) + G('translate(36 300)', ozjPanel(S, i, t))
        : G('translate(14 4)', ozjSema(S, i, t)) + G('translate(340 8)', ozjPanel(S, i, t))
    }))
  });

  function govde(S, ad, kalpTr, arka = '') {
    let s = '';
    s += P(S, 'M16 222C70 190 128 196 158 210C192 196 246 190 296 222', 'none', 'warn', 5);
    if (ad === 'normal') s += boru(S, [[160, -2], [160, 120], [162, 200], [166, 226]], 14, 'crit', 'crit-soft');
    else s += S.cizgi([[160, 0], [160, 120], [162, 200], [166, 226]], { renk: 'crit', w: 2, kesik: true, soluk: true });
    s += boru(S, [[140, -2], [140, 96]], 22, 'muted', 'paper') + boru(S, [[140, 92], [112, 122]], 14, 'muted', 'paper') + boru(S, [[140, 92], [168, 122]], 14, 'muted', 'paper');
    for (let y = 8; y < 90; y += 10) s += S.cizgi([[131, y], [149, y]], { renk: 'line', w: 2 });
    if (ad === 'mide') s += boru(S, [[214, 262], [184, 240], [168, 212], [162, 140], [160, 60], [160, 2]], 22, 'crit', 'crit-soft');
    s += arka;
    const k = P(S, KALP, 'crit-soft', 'crit', 1.6, ';fill-opacity:.9');
    s += kalpTr ? G(kalpTr, k) : k;
    if (ad === 'mide') {
      s += S.t(176, 60, ['Plastia gástrica', '(mediastino posterior)'], { c: 'k b', renk: 'crit' });
    } else {
      s += P(S, 'M166 222C176 238 202 238 224 230C262 216 288 238 282 262C274 290 222 292 198 280C180 270 170 252 166 236Z', 'crit-soft', 'crit', 1.6);
    }
    s += S.t(124, 186, 'Corazón', { a: 'middle', c: 'k m' }) + S.t(18, 210, 'Diafragma', { c: 'k m' });
    return s;
  }
  const bas = (tau) => {
    const q = ((tau % 5) + 5) % 5;
    if (q < 1 || q > 3.6) return 0;
    if (q < 1.6) return (q - 1) / 0.6;
    if (q > 3) return (3.6 - q) / 0.6;
    return 1;
  };
  const nabiz = (ph) => (ph < 0.12 ? ph / 0.12 : Math.exp(-(ph - 0.12) * 3.2) * (1 + 0.18 * Math.exp(-Math.pow((ph - 0.42) / 0.04, 2))));

  function ozjPanel(S, i, t) {
    let s = '';
    if (i === 0) {
      const ph = Math.floor(t / 3.5) % 3;
      s += S.t(0, 16, 'Vía quirúrgica (bucle)', { c: 'b k' });
      s += satirlar(S, 0, 50, [
        { renk: ph === 0 ? 'accent' : 'line', y: 'Transhiatal: abdomen superior + lado izq. del cuello', b: ph === 0 },
        { renk: ph === 1 ? 'accent' : 'line', y: 'Torácico: toracotomía + abdomen + cuello', b: ph === 1 },
        { renk: ph === 2 ? 'accent' : 'line', y: 'EMI: laparoscopia + toracoscopia', b: ph === 2 },
        { renk: 'crit', y: 'Reconstrucción: estómago o colon' },
        { renk: 'basic', y: 'Monitorización directa de la presión arterial' }
      ], 32);
      return s;
    }
    if (i === 1) {
      s += S.t(0, 16, 'Presión arterial invasiva', { c: 'b k' });
      s += P(S, rr(0, 28, 284, 150, 8), 'paper', 'line', 1);
      const W = 270, pts = [];
      for (let x = 0; x <= W; x += 2) {
        const tau = t - 5 + (x / W) * 5, pr = bas(tau);
        const ph = (((tau * 1.2) % 1) + 1) % 1;
        pts.push([x + 7, 132 + 30 * pr - 70 * (1 - 0.65 * pr) * nabiz(ph)]);
      }
      for (let x = 0; x <= W; x += 6) { const tau = t - 5 + (x / W) * 5; if (bas(tau) > 0.5) s += P(S, rr(x + 7, 30, 6, 146, 0), 'crit-soft', 'none', 0, ';opacity:.6'); }
      s += S.cizgi(pts, { renk: 'crit', w: 2.2 });
      const on = bas(t) > 0.5;
      s += S.rozet(78, 202, on ? 'Hipotensión profunda' : 'Sin compresión', { dolgu: on ? 'crit-soft' : 'ok-soft', renk: on ? 'crit' : 'ok' });
      if (on) s += S.rozet(222, 202, 'Estimulación vagal', { dolgu: 'warn-soft', renk: 'warn' });
      s += satirlar(S, 0, 238, [{ renk: 'muted', y: 'Separador subesternal / diafragmático' }, { renk: 'muted', y: 'Mano del cirujano en la disección roma a ciegas' }], 24);
      return s;
    }
    if (i === 2) {
      s += S.t(0, 16, 'Viabilidad del injerto', { c: 'b k' });
      s += cubuk(S, 0, 34, 'Presión arterial', 0.8, 'ok', 160) + cubuk(S, 0, 60, 'Gasto cardiaco', 0.8, 'ok', 160) + cubuk(S, 0, 86, 'Hemoglobina', 0.8, 'ok', 160);
      // metabolik asidoz eğilimi
      s += S.t(0, 136, 'Si progresa la acidosis metabólica', { c: 'b k', renk: 'crit' });
      s += P(S, rr(0, 146, 284, 100, 8), 'paper', 'line', 1);
      const u = 0.15 + 0.85 * ((t % 8) / 8), tr = [];
      for (let k2 = 0; k2 <= 40; k2++) { const x = k2 / 40; if (x > u) break; tr.push([10 + 264 * x, 162 + 70 * x * x]); }
      if (tr.length > 1) s += S.cizgi(tr, { renk: 'crit', w: 2.4 });
      s += S.t(12, 240, 'Tiempo →', { c: 'k m' }) + S.t(272, 162, 'pH / base', { a: 'end', c: 'k m' });
      if (u > 0.6) s += S.rozet(190, 268, '¿Isquemia del injerto?', { dolgu: 'crit-soft', renk: 'crit' });
      return s;
    }
    // 4: U eğrisi
    s += S.t(0, 16, 'Volumen de líquidos y resultado adverso', { c: 'b k' });
    const X = (x) => 34 + 240 * x, Y = (y) => 176 - 140 * y;
    s += P(S, rr(X(0.4), 30, X(0.6) - X(0.4), 146, 4), 'accent-soft', 'none', 0, ';opacity:.8');
    s += S.ok([[34, 178], [34, 28]], { renk: 'muted', w: 1.4 }) + S.ok([[34, 178], [282, 178]], { renk: 'muted', w: 1.4 });
    const cu = [];
    for (let k2 = 0; k2 <= 40; k2++) { const x = k2 / 40; cu.push([X(x), Y(Math.min(0.98, 0.12 + 3.2 * (x - 0.5) * (x - 0.5)))]); }
    s += S.cizgi(cu, { renk: 'crit', w: 2.6 });
    const xd = 0.5 + 0.4 * Math.cos(t * 1.2) * Math.exp(-0.25 * (t % 12));
    s += S.daire(X(xd), Y(0.12 + 3.2 * (xd - 0.5) * (xd - 0.5)), 6, { dolgu: 'accent', renk: 'paper', w: 2 });
    s += S.t(48, 44, 'Insuficiente', { c: 'k b', renk: 'warn' }) + S.t(270, 44, 'Excesivo', { a: 'end', c: 'k b', renk: 'warn' });
    s += S.t(X(0.5), 196, 'Meta según VVS', { a: 'middle', c: 'k b', renk: 'accent' });
    s += S.t(282, 214, 'Líquido administrado →', { a: 'end', c: 'k m' }) + S.t(24, 104, 'Resultado adverso', { a: 'middle', c: 'k m', r: -90 });
    s += satirlar(S, 0, 244, [{ renk: 'ok', y: 'Ventilación pulmonar protectora' }, { renk: 'ok', y: 'Analgesia perioperatoria multimodal' }], 24);
    return s;
  }

  function ozjSema(S, i, t) {
    if (i === 0) {
      const ph = Math.floor(t / 3.5) % 3;
      let s = govde(S, 'normal');
      const ins = (d) => P(S, d, 'none', 'accent', 4, ';stroke-dasharray:7 4');
      if (ph < 2) s += ins('M188 18C198 30 202 44 200 58') + S.t(206, 36, 'Cuello izq.', { c: 'k b', renk: 'accent' });
      if (ph === 0) {
        s += ins('M128 240V290') + S.t(120, 284, 'Abdomen superior', { a: 'end', c: 'k b', renk: 'accent' });
        s += S.ok([[164, 270], [164, 214], [161, 150]], { renk: 'accent', w: 2.5 }) + S.ok([[196, 62], [166, 76], [161, 110]], { renk: 'accent', w: 2.5 });
      } else if (ph === 1) {
        s += ins('M24 112C30 146 40 172 58 194') + S.t(22, 104, 'Toracotomía', { c: 'k b', renk: 'accent' });
        s += ins('M128 240V290');
        s += S.ok([[52, 160], [150, 160]], { renk: 'accent', w: 2.5 });
      } else {
        [[124, 252], [196, 262], [236, 248], [160, 284], [40, 130], [50, 166], [44, 98]].forEach(([x, y]) => { s += S.daire(x, y, 6, { dolgu: 'accent-soft', renk: 'accent', w: 2 }); });
        s += S.t(20, 82, 'Toracoscopia', { c: 'k b', renk: 'accent' }) + S.t(240, 286, 'Laparoscopia', { a: 'end', c: 'k b', renk: 'accent' });
      }
      return s;
    }
    if (i === 1) {
      const pr = bas(t);
      let s = govde(S, 'normal', `translate(152 160) scale(${f(1 + 0.06 * pr)} ${f(1 - 0.18 * pr)}) translate(-152 -160)`);
      s += P(S, rr(114, 210 - 18 * pr, 76, 18, 9), 'line', 'muted', 1.6) + S.ok([[152, 248 - 18 * pr], [152, 230 - 18 * pr]], { renk: 'crit', w: 2.5 });
      s += S.t(108, 250 - 18 * pr, 'Mano / separador', { a: 'end', c: 'k b', renk: 'crit' });
      return s;
    }
    if (i === 2) {
      let k = boru(S, KOLON, 20, 'warn', 'warn-soft');
      for (let u = 0.03; u < 0.98; u += 0.045) {
        const a = S.boyunca(KOLON, u), b = S.boyunca(KOLON, u + 0.01), an = Math.atan2(b[1] - a[1], b[0] - a[0]) + Math.PI / 2;
        k += S.cizgi([[a[0] - 9 * Math.cos(an), a[1] - 9 * Math.sin(an)], [a[0] + 9 * Math.cos(an), a[1] + 9 * Math.sin(an)]], { renk: 'warn', w: 1.4 });
      }
      k += S.akis(KOLON, t, { renk: 'crit', n: 6, hiz: 0.15, r: 3 });
      let s = govde(S, 'kolon', null, k);
      s += S.cizgi([[276, 296], [256, 280], [238, 268]], { renk: 'crit', w: 4 });
      s += S.t(178, 40, ['Injerto cólico', '(mediastino posterior)'], { c: 'k b', renk: 'warn' }) + S.t(300, 296, 'Pedículo', { a: 'end', c: 'k b', renk: 'crit' });
      return s;
    }
    return govde(S, 'mide');
  }

  /* ---------- 5) Mediastinal kitle: GPT Image resmi + numaralı noktalar ---------- */
  const nokta = (x, y, ad, metin) => ({ x, y, ad, metin });
  VIZ.kl06d_mediasten_anatomi = (el) => SEKIL.cizim(el, {
    baslik: 'Masa mediastínica anterior y estructuras comprimidas',
    giris: 'Dibujo esquemático. Toque los puntos numerados para ver las estructuras que comprime la masa y los riesgos de la inducción. [[K7 s. 1066–1067]]',
    gorunumler: [{
      ad: 'Corte anterior',
      resim: '../img/klinik/06d-mediasten-kitle.webp',
      en: 1024,
      boy: 1024,
      noktalar: [
        nokta(454, 372, 'Masa mediastínica anterior', 'Los linfomas son la causa más frecuente; también pueden originarla neoplasias pulmonares o mediastínicas primarias. Ante una compresión marcada puede considerarse corticoterapia empírica, RT o QT antes del diagnóstico tisular. [[K7 s. 1067–1068]]'),
        nokta(404, 425, 'Vena cava superior', 'La compresión de la cava produce congestión venosa y edema en cabeza, cuello y brazos (síndrome de la VCS); como el drenaje venoso de las extremidades superiores deja de ser fiable, se canaliza una vía IV de gran calibre en una extremidad inferior. [[K7 s. 1067–1068]]'),
        nokta(508, 398, 'Tráquea distal y carina', 'El punto de obstrucción suele estar distal a la punta del tubo traqueal; la compresión proximal causa disnea y la distal, tos seca, y la pérdida de la respiración espontánea puede desencadenar una obstrucción completa. [[K7 s. 1066–1067]]'),
        nokta(700, 468, 'Bronquios principales', 'Incluso una compresión asintomática puede progresar a obstrucción grave tras la inducción; la TC de tórax, los bucles flujo–volumen y la broncoscopia flexible determinan la localización y la gravedad de la compresión. [[K7 s. 1067–1068]]'),
        nokta(642, 395, 'Cayado aórtico y grandes vasos', 'La masa mediastínica es contigua a los grandes vasos; la compresión de las venas de la parte superior del cuerpo y la ventilación con presión positiva pueden, en conjunto, desencadenar un colapso cardiovascular profundo. [[K7 s. 1067, 1069]]'),
        nokta(565, 558, 'Salida de la arteria pulmonar y corazón derecho', 'La compresión mecánica directa del corazón y la obstrucción del retorno venoso de la parte superior del cuerpo reducen notablemente el gasto cardiaco. [[K7 s. 1067]]'),
        nokta(545, 705, 'Corazón y espacio pericárdico', 'En las neoplasias malignas, la invasión pericárdica y el derrame reducen aún más el gasto cardiaco; el ecocardiograma es útil para evaluar la función cardiaca y el líquido pericárdico. [[K7 s. 1067]]')
      ]
    }]
  });

  /* ---------- 6) Mediastinal kitlede 6 adım: trakea basısı, plevral basınç, venöz dönüş ---------- */
  const MK_AD = ['1. Premedicación', '2. Monitor / IV', '3. Vía aérea', '4. Inducción', '5. Mantenimiento', '6. Extubación'];
  const MK_METIN = [
    'Si se administra premedicación, solo un anticolinérgico; como el decúbito aumenta la compresión, el paciente se traslada al quirófano semiincorporado y con oxígeno suplementario. [[K7 s. 1068]]',
    'Además de los monitores estándar es útil un catéter arterial, pero en un niño pequeño se coloca tras la inducción; como el drenaje de la parte superior del cuerpo no es fiable, se coloca al menos un catéter IV de gran calibre en una extremidad inferior. [[K7 s. 1068]]',
    'En un paciente colaborador, la intubación con el paciente despierto y un tubo espiralado tras la preoxigenación puede ser la opción más segura; toser o pujar puede desencadenar una obstrucción total, y avanzar el tubo espiralado más allá de la compresión la resuelve. [[K7 s. 1068]]',
    'Se mantienen la ventilación espontánea y la estabilidad hemodinámica, y antes del BNM se confirma que se puede ventilar; con O₂ al 100% se administran ketamina IV, sevoflurano o dosis pequeñas y crecientes de propofol/etomidato, y se aporta volumen antes de la inducción. [[K7 s. 1069]]',
    'La técnica de mantenimiento se adapta al estado hemodinámico del paciente; tras la intubación se emplea el bloqueo neuromuscular para evitar la tos y el pujo. [[K7 s. 1069]]',
    'Al final del procedimiento, el paciente permanece intubado hasta confirmar que la obstrucción se ha resuelto, mediante broncoscopia flexible o comprobando la fuga de aire alrededor del tubo al desinflar el balón. [[K7 s. 1069]]'
  ];
  const MK_SATIR = [
    [{ renk: 'ok', y: 'Semiincorporado + O₂ extra' }, { renk: 'ok', y: 'Solo anticolinérgico, si es necesario' }, { renk: 'crit', y: 'El decúbito aumenta la compresión' }],
    [{ renk: 'crit', y: 'Venas del brazo: compresión de VCS, no fiables' }, { renk: 'ok', y: '≥ 1 vía IV de gran calibre en extremidad inferior' }, { renk: 'accent', y: 'Catéter arterial útil' }, { renk: 'accent', y: 'En niño pequeño: tras la inducción' }],
    [{ renk: 'ok', y: 'Paciente colaborador: preoxigenación,' }, { renk: 'ok', y: 'intubación en vigilia, tubo espiralado' }, { renk: 'crit', y: 'Tos/pujo: presión pleural +' }, { renk: 'accent', y: 'Se avanza el tubo más allá de la compresión' }, { renk: 'warn', y: 'No colaborador: sevoflurano' }],
    [{ renk: 'ok', y: 'O₂ al 100%; se conserva la respiración espontánea' }, { renk: 'ok', y: 'Ketamina, sevoflurano o dosis pequeñas' }, { renk: 'ok', y: 'crecientes de propofol / etomidato' }, { renk: 'crit', y: 'Confirmar la ventilación antes del BNM' }, { renk: 'basic', y: 'La carga previa de líquidos compensa en parte' }],
    [{ renk: 'accent', y: 'Técnica según la hemodinámica' }, { renk: 'ok', y: 'BNM tras la intubación' }, { renk: 'ok', y: 'Se evitan la tos y el pujo' }],
    [{ renk: 'ok', y: 'Balón desinflado: fuga alrededor del tubo' }, { renk: 'ok', y: 'o broncoscopia flexible' }, { renk: 'crit', y: 'Intubado hasta demostrar la resolución' }]
  ];

  VIZ.kl06d_mediasten_yonetim = (el) => SEKIL.adim(el, {
    baslik: '6 pasos en la masa mediastínica: compresión traqueal, presión pleural y retorno venoso',
    vb: [640, 300],
    vbDar: [360, 580],
    hareket: true,
    oto: false,
    adimlar: MK_AD.map((ad, i) => ({
      ad,
      metin: MK_METIN[i],
      ciz: (S, t) => S.dar
        ? G('translate(20 0)', mkSema(S, i, t)) + G('translate(30 306)', mkPanel(S, i, t))
        : G('translate(6 0)', mkSema(S, i, t)) + G('translate(346 14)', mkPanel(S, i, t))
    }))
  });

  function mkDurum(i, t) {
    const sp = 0.5 + 0.5 * Math.sin(t * 2);
    if (i === 0) return { c: 0.38, v: -0.2 - 0.4 * sp, vr: 0.7 };
    if (i === 1) return { c: 0.5, v: -0.2 - 0.4 * sp, vr: 0.55, iv: true };
    if (i === 2) {
      const tt = t % 8, tip = Math.min(200, 20 + tt * 45);
      const ok = tip < 186 ? Math.pow(Math.max(0, Math.sin(tt * 3)), 4) : 0;
      return { c: 0.5 + 0.48 * ok, v: -0.2 + 1.1 * ok, vr: 0.55, tip, kaf: tip >= 200 ? 'dolu' : null, oks: ok > 0.3 };
    }
    if (i === 3) return { c: 0.56 - 0.12 * sp, v: -0.2 - 0.5 * sp, vr: 0.6, hayalet: true };
    if (i === 4) return { c: 0.55, v: 0.3 + 0.25 * Math.sin(t * 1.6), vr: 0.5, tip: 200, kaf: 'dolu' };
    return { c: 0.5, v: 0.25 * Math.sin(t * 1.6), vr: 0.55, tip: 200, kaf: 'bos', kacak: true };
  }

  function trakeaYol(c, tip) {
    const L = [], R = [], l1 = [], r1 = [];
    for (let y = 8; y <= 198; y += 4) {
      let hw = 11 * (1 - c * Math.exp(-Math.pow((y - 162) / 22, 2)));
      if (tip && y < tip) hw = Math.max(hw, 9);
      hw = Math.max(hw, 0.6);
      const ow = Math.max(hw + 6, 7);
      L.push([170 - ow, y]); R.unshift([170 + ow, y]); l1.push([170 - hw, y]); r1.unshift([170 + hw, y]);
    }
    return { dis: 'M' + L.concat(R).map((p) => f(p[0]) + ' ' + f(p[1])).join('L') + 'Z', ic: 'M' + l1.concat(r1).map((p) => f(p[0]) + ' ' + f(p[1])).join('L') + 'Z' };
  }

  function mkSema(S, i, t) {
    const D = mkDurum(i, t);
    let s = '';
    // venler: brakiyosefalikler, SVK (basılı), RA, VKİ
    s += boru(S, [[0, 40], [40, 40], [72, 42]], 12, 'basic', 'basic-soft') + boru(S, [[252, 26], [190, 32], [120, 40], [78, 42]], 12, 'basic', 'basic-soft');
    const sl = [], sr = [];
    for (let y = 36; y <= 244; y += 4) { const w = 9 * (1 - 0.6 * Math.exp(-Math.pow((y - 160) / 26, 2))); sl.push([74 - w, y]); sr.unshift([74 + w, y]); }
    s += P(S, S.d(sl.concat(sr)) + 'Z', 'basic-soft', 'basic', 1.6);
    s += boru(S, [[84, 304], [84, 280]], 18, 'basic', 'basic-soft') + E(S, 84, 262, 34, 20, 'basic-soft', 'basic', 1.6);
    s += S.t(84, 267, 'AD', { a: 'middle', c: 'k b' }) + S.t(56, 100, 'VCS', { a: 'end', c: 'k b', renk: 'basic' });
    // trakea + bronşlar
    s += boru(S, [[170, 196], [134, 250]], 18, 'muted', 'paper') + boru(S, [[170, 196], [208, 250]], 18, 'muted', 'paper');
    const tr = trakeaYol(D.c, D.tip);
    s += P(S, tr.dis, 'line', 'muted', 1.5) + P(S, tr.ic, 'paper', 'none', 0);
    if (D.hayalet) s += P(S, trakeaYol(0.97).ic, 'none', 'crit', 1.4, ';stroke-dasharray:4 4');
    s += S.t(194, 24, 'Tráquea', { c: 'k m' });
    // spiralli tüp
    if (D.tip) {
      s += boru(S, [[170, -4], [170, D.tip]], 14, 'accent', 'accent-soft');
      for (let y = 0; y < D.tip - 4; y += 6) s += S.cizgi([[164, y], [176, y + 4]], { renk: 'accent', w: 1 });
      if (D.kaf) s += E(S, 170, D.tip - 16, D.kaf === 'dolu' ? 13 : 8, 7, 'accent-soft', 'accent', 1.2, ';opacity:.85');
      s += S.t(186, D.tip - 30, 'Tubo espiralado', { c: 'k b', renk: 'accent' });
    }
    // hava akımı
    const nA = D.c > 0.88 ? 0 : 5;
    if (nA) s += S.akis([[170, 10], [170, 196], [148, 234]], t, { renk: 'accent', n: nA, hiz: 0.12 + 0.35 * (1 - D.c), r: 3 });
    if (D.kacak) s += S.akis([[181, D.tip - 22], [181, 10]], t, { renk: 'ok', n: 3, hiz: 0.5, r: 3 }) + S.akis([[159, D.tip - 22], [159, 10]], t + 0.7, { renk: 'ok', n: 3, hiz: 0.5, r: 3 });
    // kitle (önde, yarı saydam)
    s += P(S, 'M52 140C60 112 104 108 128 116C150 104 196 112 204 140C214 168 196 200 168 206C140 214 104 212 80 200C58 190 46 166 52 140Z', 'clin-soft', 'clin', 1.6, ';fill-opacity:.62');
    s += S.t(112, 200, 'Masa mediastínica anterior', { a: 'middle', c: 'k b', renk: 'clin' });
    // damar yolları
    if (D.iv) {
      s += S.akis([[0, 40], [72, 42], [74, 128]], t, { renk: 'warn', n: 3, hiz: 0.07, r: 3.5 }) + carpi(S, 14, 58, 5);
      s += S.akis([[84, 300], [84, 266]], t, { renk: 'ok', n: 3, hiz: 0.7, r: 3.5 });
      s += S.t(4, 76, 'IV brazo', { c: 'k b', renk: 'crit' }) + S.t(98, 296, 'IV pierna ✓', { c: 'k b', renk: 'ok' });
    } else {
      s += S.akis([[0, 40], [72, 42], [74, 236]], t, { renk: 'basic', n: 3, hiz: 0.12 * D.vr, r: 3 });
    }
    if (D.oks) s += S.rozet(250, 130, '¡Tos!', { dolgu: 'crit-soft', renk: 'crit' });
    if (D.hayalet) s += S.t(206, 176, 'Con BNM/VPP', { c: 'k b', renk: 'crit' }) + S.t(206, 194, 'colapso', { c: 'k b', renk: 'crit' });
    return s;
  }

  function mkPanel(S, i, t) {
    const D = mkDurum(i, t);
    let s = '';
    // plevral basınç kadranı
    s += P(S, 'M18 72A52 52 0 0 1 70 20', 'none', 'basic', 8, ';opacity:.55') + P(S, 'M70 20A52 52 0 0 1 122 72', 'none', 'crit', 8, ';opacity:.55');
    const v = Math.max(-1, Math.min(1, D.v)), fi = Math.PI / 2 * (1 - v);
    s += S.cizgi([[70, 72], [70 + 44 * Math.cos(fi), 72 - 44 * Math.sin(fi)]], { renk: 'ink', w: 3 }) + S.daire(70, 72, 5, { dolgu: 'ink', renk: 'paper', w: 1 });
    s += S.t(12, 92, '−', { a: 'middle', c: 'b' }) + S.t(128, 92, '+', { a: 'middle', c: 'b' }) + S.t(70, 96, 'Presión pleural', { a: 'middle', c: 'k' });
    s += S.t(150, 26, 'Permeabilidad traqueal', { c: 'k b' }) + P(S, rr(150, 34, 120, 12, 6), 'paper', 'line', 1) + P(S, rr(150, 34, Math.max(12, 120 * (D.tip ? Math.max(1 - D.c, 0.8) : 1 - D.c)), 12, 6), 'accent', 'none', 0);
    s += S.t(150, 72, 'Retorno venoso', { c: 'k b' }) + P(S, rr(150, 80, 120, 12, 6), 'paper', 'line', 1) + P(S, rr(150, 80, 120 * D.vr, 12, 6), 'basic', 'none', 0);
    s += satirlar(S, 0, 130, MK_SATIR[i], 24);
    return s;
  }

})();
