(function () {
  'use strict';
  const VIZ = window.VIZ;

  /* ---------- ortak yardımcılar ---------- */
  const elp = (S, x, y, rx, ry, o = {}) => `<ellipse cx="${S.f(x)}" cy="${S.f(y)}" rx="${S.f(rx)}" ry="${S.f(ry)}" style="fill:${S.renk(o.dolgu || 'none')};stroke:${S.renk(o.renk || 'ink')};stroke-width:${o.w || 1.6};opacity:${o.soluk ? 0.3 : 1}${o.kesik ? ';stroke-dasharray:5 4' : ''}"/>`;
  const kapali = (S, pts, o) => S.cizgi(pts.concat([pts[0]]), o);
  const sar = (s, n) => { const r = []; let c = ''; s.split(' ').forEach((w) => { if ((c + ' ' + w).trim().length > n) { r.push(c); c = w; } else c = (c + ' ' + w).trim(); }); if (c) r.push(c); return r; };
  const gs = (x, c, w, a) => a * Math.exp(-0.5 * ((x - c) / w) ** 2);

  const pth = (S, d, o = {}) => `<path d="${d}" style="fill:${S.renk(o.dolgu || 'none')};stroke:${S.renk(o.renk || 'ink')};stroke-width:${o.w || 1.8};opacity:${o.op == null ? 1 : o.op};stroke-linejoin:round;stroke-linecap:round${o.kesik ? ';stroke-dasharray:5 4' : ''}"/>`;
  const boru = (S, d, renk, w) => pth(S, d, { renk, w }) + pth(S, d, { renk: renk + '-soft', w: Math.max(1.5, w - 4.5) });
  const yumu = (u) => { const v = Math.max(0, Math.min(1, u)); return v * v * (3 - 2 * v); };

  /* ---------- ortak dolaşım şeması: kalp kesiti, akciğerler, venler, karaciğer, dalak, beyin damarları, bacak dokusu ----------
     Tasarım alanı 600×360; dar ekranda 0,58 ölçekle küçülür, yazılar ölçeklenmez. */
  const RA = 'M246 186 C244 166 284 160 296 172 L298 222 L248 222 C242 210 244 198 246 186 Z';
  const RV = 'M248 226 L298 226 L304 318 C272 296 250 262 248 226 Z';
  const LA = 'M304 172 C314 158 356 160 360 182 C362 198 360 210 358 222 L304 222 Z';
  const LAK = 'M358 180 C370 168 384 176 376 190 C370 196 362 194 359 190';
  const LV = 'M304 226 L358 226 C356 266 338 296 308 320 Z';
  const EMB = [[372, 184], [348, 206], [330, 240], [332, 222], [338, 140], [330, 100], [316, 86], [316, 48], [334, 27]];
  function dolasim(S, t, v = {}) {
    const dar = S.dar, k = dar ? 0.58 : 1, ox = dar ? 6 : 20, oy = dar ? 6 : 4;
    const W = (c) => (c ? 'warn' : 'muted');
    const olc = (on, cx, cy, f) => (on ? `<g transform="translate(${cx} ${cy}) scale(${f}) translate(${-cx} ${-cy})">` : '<g>');
    let s = `<g transform="translate(${ox},${oy}) scale(${k})">`;
    /* bacak dokusu (ayak bileği kesiti) */
    s += `<rect x="6" y="226" width="90" height="128" rx="14" style="fill:${S.renk('paper')};stroke:${S.renk('line')};stroke-width:1.5;stroke-dasharray:5 4"/>`;
    s += pth(S, 'M8 252 C40 244 64 258 94 248 L94 352 L8 352 Z', { dolgu: 'warn-soft', renk: 'line', w: 1 });
    s += boru(S, 'M8 300 C36 292 64 306 94 296', 'basic', v.pool ? 22 : 12);
    if (v.edema) [[22, 266], [40, 276], [58, 262], [76, 272], [26, 332], [46, 324], [66, 336], [84, 320]].forEach((q, i) => { s += S.daire(q[0], q[1], 3.2 + 1.2 * Math.sin(t * 3 + i), { dolgu: 'accent', renk: 'paper', w: 1 }); });
    if (v.pool) s += S.ok([[80, 254], [80, 284]], { renk: 'warn', w: 2.5 });
    /* akciğerler */
    [-1, 1].forEach((sd) => {
      const m = (x) => (sd < 0 ? x : 600 - x);
      s += pth(S, `M${m(222)} 62 C${m(200)} 44 ${m(160)} 58 ${m(146)} 100 C${m(134)} 140 ${m(136)} 178 ${m(150)} 196 C${m(170)} 204 ${m(200)} 196 ${m(222)} 186 C${m(214)} 160 ${m(214)} 120 ${m(222)} 62 Z`, { dolgu: 'basic-soft', renk: W(v.lung), w: v.lung ? 3 : 1.8 });
      s += pth(S, `M${m(150)} 160 C${m(175)} 146 ${m(198)} 124 ${m(216)} 104`, { renk: 'muted', w: 1, op: 0.6 });
      if (v.lung) [[160, 182], [174, 172], [190, 186], [204, 176], [168, 192], [196, 160]].forEach((q, i) => { s += S.daire(m(q[0]), q[1], 3 + 1.3 * Math.sin(t * 3 + i), { dolgu: 'accent', renk: 'paper', w: 1 }); });
    });
    /* damarlar (kalbin arkasında) */
    s += boru(S, 'M222 160 C258 150 296 160 318 182', v.pv ? 'warn' : 'crit', v.pv ? 14 : 9) + boru(S, 'M378 160 C366 166 356 172 346 182', v.pv ? 'warn' : 'crit', v.pv ? 14 : 9);
    s += boru(S, 'M258 214 C254 262 244 300 240 356', v.ivc ? 'warn' : 'basic', v.ivc ? 18 : 13);
    const lv = v.liver ? 1.12 : 1;
    s += `<g transform="translate(168 278) scale(${lv}) translate(-168 -278)">` + pth(S, 'M236 252 C200 240 140 246 110 262 C92 274 100 300 130 306 C170 312 210 304 236 290 Z', { dolgu: v.liver ? 'warn-soft' : 'clin-soft', renk: W(v.liver), w: v.liver ? 3 : 1.8 });
    if (v.kc) [[128, 272], [150, 292], [174, 266], [196, 290], [214, 274], [160, 280], [124, 292], [200, 262]].forEach((q) => { s += S.daire(q[0], q[1], 4.5, { dolgu: 'crit', renk: 'crit', w: 1, soluk: true }); });
    s += '</g>' + boru(S, 'M206 276 C222 272 236 270 250 272', v.ivc ? 'warn' : 'basic', v.ivc ? 9 : 7);
    s += olc(v.spleen, 426, 302, 1.25) + pth(S, 'M402 292 C420 280 448 284 452 300 C454 316 430 324 410 318 C398 312 396 302 402 292 Z', { dolgu: v.spleen ? 'warn-soft' : 'clin-soft', renk: W(v.spleen), w: v.spleen ? 3 : 1.8 }) + '</g>';
    /* juguler ven: kan sütununun yüksekliği */
    const pr = v.hjr ? Math.sin(Math.PI * Math.min(1, (t % 3) / 1.4)) * ((t % 3) < 1.4 ? 1 : 0) : 0;
    const lev = v.jvd ? 74 - 26 * pr : 140;
    s += boru(S, 'M262 178 L262 34', 'basic', v.jvd ? 20 : 13) + pth(S, `M262 178 L262 ${lev}`, { renk: 'basic', w: v.jvd ? 13 : 7, op: 0.8 });
    if (v.hjr) s += S.ok([[150, 212 + 8 * pr], [150, 238 + 8 * pr]], { renk: 'accent', w: 3 });
    /* pulmoner arter, aort, karotis, beyin damarları */
    const pa = v.pa ? 'warn' : 'basic';
    s += boru(S, 'M292 214 C292 172 298 140 300 122', pa, v.pa ? 15 : 11) + boru(S, 'M300 124 C272 112 246 112 222 120', pa, v.pa ? 13 : 9) + boru(S, 'M300 124 C328 112 354 112 378 120', pa, v.pa ? 13 : 9);
    s += boru(S, 'M332 222 C334 160 344 106 322 92 C306 80 288 86 284 102 L282 150', 'crit', 12) + boru(S, 'M316 86 L316 46', 'crit', 8);
    const tik = v.emboli && (t % 5) / 5 > 0.8;
    s += pth(S, 'M316 48 C314 34 300 28 284 22', { renk: 'crit', w: 3.5 }) + pth(S, 'M316 50 C306 44 294 42 284 44', { renk: 'crit', w: 3.5 }) + pth(S, 'M316 50 C326 44 338 42 350 44', { renk: 'crit', w: 3.5 });
    s += pth(S, 'M316 48 C318 38 324 30 334 27', { renk: 'crit', w: 3.5 }) + pth(S, 'M334 27 C340 25 344 23 348 22', { renk: tik ? 'muted' : 'crit', w: 3.5, kesik: tik });
    if (tik) s += S.daire(352, 22, 13, { dolgu: 'warn-soft', renk: 'warn', w: 1.5 });
    if (v.nerve) s += pth(S, 'M352 36 L350 122 C348 148 326 152 314 140 C306 130 306 90 306 40', { renk: 'accent', w: 3 });
    /* akım */
    const A = (pts, o) => S.akis(pts, t, { r: 4.5, ...o });
    s += A([[262, 40], [262, 176]], { renk: 'basic', n: 3, hiz: v.jvd ? 0.12 : 0.35 });
    s += A([[240, 352], [250, 280], [258, 216]], { renk: 'basic', n: 3, hiz: v.ivc || v.pool ? 0.1 : 0.35 });
    s += A([[8, 300], [94, 296]], { renk: 'basic', n: v.pool ? 7 : 3, hiz: v.pool ? 0.05 : 0.3 });
    s += A([[292, 214], [298, 140], [300, 124], [252, 112], [222, 120]], { renk: 'basic', n: 4, hiz: 0.3 }) + A([[300, 124], [352, 112], [378, 120]], { renk: 'basic', n: 2, hiz: 0.3 });
    s += A([[222, 160], [296, 160], [318, 182]], { renk: 'crit', n: 3, hiz: v.pv ? 0.1 : 0.35 }) + A([[378, 160], [346, 182]], { renk: 'crit', n: 2, hiz: v.pv ? 0.1 : 0.35 });
    s += A([[332, 222], [340, 120], [322, 92], [298, 84], [284, 104], [282, 150]], { renk: 'crit', n: v.lvK ? 3 : 5, hiz: 0.3 }) + A([[316, 86], [316, 48]], { renk: 'crit', n: 2, hiz: 0.3 });
    /* kalp: dört odacık */
    s += olc(v.rv, 272, 222, 1.12) + pth(S, RA, { dolgu: 'basic-soft', renk: W(v.rv), w: v.rv ? 3.5 : 2.5 }) + pth(S, RV, { dolgu: 'basic-soft', renk: W(v.rv), w: v.rv ? 3.5 : 2.5 }) + '</g>';
    s += olc(v.la, 332, 200, 1.22) + pth(S, LA, { dolgu: 'crit-soft', renk: W(v.la || v.pv), w: v.la || v.pv ? 3.5 : 2.5 }) + pth(S, LAK, { dolgu: 'crit-soft', renk: W(v.la || v.pv), w: 2 });
    if (v.emboli) s += S.daire(370, 183, 6, { dolgu: 'crit', renk: 'ink', w: 1.5 });
    s += '</g>' + olc(v.lvK, 330, 250, 0.8) + pth(S, LV, { dolgu: 'crit-soft', renk: v.lvK ? 'warn' : 'muted', w: v.lvK ? 3.5 : 2.5 }) + '</g>';
    if (v.tr) s += S.ok([[276, 248], [272, 196]], { renk: 'crit', w: 3 });
    if (v.nerve) s += S.daire(336, 148, 9, { dolgu: 'none', renk: 'warn', w: 3 });
    if (v.emboli) { const u = (t % 5) / 5; s += S.daire(...(u < 0.8 ? S.boyunca(EMB, u / 0.8) : EMB[EMB.length - 1]), 5, { dolgu: 'crit', renk: 'ink', w: 1.5 }); }
    s += '</g>';
    const X = (x) => ox + x * k, Y = (y) => oy + y * k, T = (x, y, m, o) => S.t(X(x), Y(y), m, o);
    s += T(272, 200, 'AD', { a: 'middle', c: 'k' }) + T(274, 268, 'VD', { a: 'middle', c: 'k' }) + T(330, 204, 'AI', { a: 'middle', c: 'k' }) + T(330, 268, 'VI', { a: 'middle', c: 'k' });
    s += T(178, 132, 'Pulmón', { a: 'middle', c: 'k m' }) + T(422, 132, 'Pulmón', { a: 'middle', c: 'k m' }) + T(166, 284, 'Hígado', { a: 'middle', c: 'k' }) + T(426, 346, 'Bazo', { a: 'middle', c: 'k m' });
    s += T(250, 46, 'Vena yugular', { a: 'end', c: 'k m' }) + T(362, 58, 'Vasos cerebrales', { c: 'k m' }) + T(51, 242, 'Pierna', { a: 'middle', c: 'k m' });
    const R = (x, y, m, c, l) => (l ? S.cizgi([[X(l[0]), Y(l[1])], [X(x), Y(y)]], { renk: c, w: 1.5 }) : '') + S.rozet(X(x), Y(y), m, { dolgu: c + '-soft', renk: c });
    return { s, R };
  }

  /* ---------- 1) değerlendirme: bulgunun dolaşımdaki kaynağı ---------- */
  const DEG = {
    sol: 'El galope S3 y los crepitantes pulmonares indican insuficiencia cardiaca izquierda. [[K7 s. 755]] En el esquema, la congestión de la aurícula izquierda y de las venas pulmonares se refleja en el pulmón.',
    sag: 'La ingurgitación venosa yugular, el reflujo hepatoyugular, la hepatoesplenomegalia y el edema de los pies indican insuficiencia cardiaca derecha. [[K7 s. 755]] En el esquema, la columna de sangre yugular se eleva; al comprimir el hígado, se eleva aún más.',
    noro: 'El déficit neurológico suele ser embólico y debe documentarse; algunas lesiones valvulares se asocian a episodios tromboembólicos. [[K7 s. 755]] En el esquema, el coágulo de la orejuela de la aurícula izquierda ocluye un vaso cerebral a través de la aorta y la carótida.',
    kc: 'En la insuficiencia derecha grave o crónica, la congestión pasiva causa disfunción hepática; las pruebas de función hepática la revelan. [[K7 s. 755–756]]',
    ort: 'Los vasodilatadores reducen la precarga, la poscarga o ambas; el tratamiento vasodilatador excesivo deteriora la capacidad de ejercicio y a menudo se manifiesta primero como hipotensión ortostática. [[K7 s. 755]] En el esquema, la sangre se acumula en las venas de la pierna.'
  };
  VIZ.kl03e_degerlendirme = (el) => SEKIL.sahne(el, {
    vb: [640, 370], vbDar: [360, 222], baslik: 'Origen circulatorio de los hallazgos de la exploración en un paciente con valvulopatía', hareket: true,
    secenek: { id: 'g', ad: 'Grupo de hallazgos', liste: [{ d: 'sol', ad: 'Insuf. izquierda' }, { d: 'sag', ad: 'Insuf. derecha' }, { d: 'noro', ad: 'Déficit neurológico' }, { d: 'kc', ad: 'Hígado' }, { d: 'ort', ad: 'Hipotensión ortostática' }] },
    ciz: (S, t, p) => {
      const g = p.g;
      const D = dolasim(S, t, { lung: g === 'sol', pv: g === 'sol', jvd: g === 'sag', hjr: g === 'sag', ivc: g === 'sag' || g === 'kc', liver: g === 'sag' || g === 'kc', kc: g === 'kc', spleen: g === 'sag', rv: g === 'sag', edema: g === 'sag', emboli: g === 'noro', pool: g === 'ort', lvK: g === 'ort' });
      let s = D.s;
      if (g === 'sol') s += D.R(520, 186, 'Crepitantes', 'crit', [446, 182]) + D.R(520, 262, 'Galope S3', 'crit', [352, 258]);
      if (g === 'sag') s += D.R(206, 92, 'IY', 'crit', [262, 80]) + D.R(110, 206, 'RHY', 'crit') + D.R(520, 300, 'HSM', 'crit', [456, 302]) + D.R(51, 338, 'Edema', 'crit');
      if (g === 'noro') s += D.R(450, 22, 'Émbolo', 'warn', [352, 22]) + D.R(520, 150, 'Trombo', 'warn', [372, 184]);
      if (g === 'kc') s += D.R(166, 334, 'PFH', 'warn');
      if (g === 'ort') s += D.R(92, 212, 'Vasodilatador', 'warn') + D.R(450, 80, 'PA ↓', 'crit', [338, 100]);
      return s;
    },
    metin: (p) => DEG[p.g]
  });

  /* ---------- 2) üfürümden karara: dallanan algoritma ---------- */
  const UFU = [
    ['Soplo detectado', 'El soplo nace de la sangre que se acelera al atravesar un orificio estrecho por estenosis o insuficiencia; a veces es el equipo de anestesia quien detecta un soplo no conocido. [[K7 s. 756–757]]'],
    ['Principal riesgo', 'Una estenosis aórtica crítica no reconocida puede provocar colapso hemodinámico con anestesia regional o general; en un estudio, la frecuencia de estenosis aórtica en pacientes mayores de 60 años con cirugía electiva fue del 2,4%. [[K7 s. 756]]'],
    ['Consulta al médico', 'Hablar con el médico del paciente ayuda a decidir si hace falta ecocardiografía; la prueba adicional se solicita solo si el resultado va a modificar el tratamiento o el desenlace. [[K7 s. 756–757]]'],
    ['Ecocardiografía', 'En muchos centros la ecocardiografía puede realizarse de inmediato en el área preoperatoria, a menudo por un miembro del equipo de anestesia. [[K7 s. 757]]'],
    ['Sospecha de EAC', 'La prueba adicional responde a las cinco preguntas del texto; las pruebas no invasivas con frecuencia hacen innecesario el cateterismo, aunque si se sospecha EAC puede seguir siendo necesario. [[K7 s. 756]]']
  ];
  const UFN = {
    A: { ilk: 0, yazi: 'Soplo nuevo', g: [80, 60, 120, 46], d: [180, 28, 200, 40] },
    B: { ilk: 2, yazi: 'Consulta médica', g: [235, 60, 130, 46], d: [180, 92, 200, 40] },
    D1: { ilk: 2, karar: true, yazi: ['¿El resultado', 'cambia el manejo?'], g: [410, 60, 92, 46], d: [180, 170, 104, 44] },
    E: { ilk: 2, yazi: ['Prueba', 'no indicada'], g: [575, 60, 110, 46], d: [290, 256, 130, 40] },
    F: { ilk: 3, yazi: 'Ecocardiografía', g: [410, 196, 150, 46], d: [110, 256, 170, 40] },
    D2: { ilk: 4, karar: true, yazi: ['¿Sospecha', 'de EAC?'], g: [225, 196, 80, 42], d: [110, 340, 90, 42] },
    G: { ilk: 4, yazi: 'Cateterismo', g: [70, 196, 110, 46], d: [110, 428, 170, 40] },
    H: { ilk: 4, yazi: ['Basta la prueba', 'no invasiva'], g: [225, 276, 150, 38], d: [290, 340, 130, 40] }
  };
  const UFK = [
    { h: 'B', g: [[140, 60], [170, 60]], d: [[180, 48], [180, 72]] },
    { h: 'D1', g: [[300, 60], [318, 60]], d: [[180, 112], [180, 126]] },
    { h: 'E', y: 'No', g: [[502, 60], [520, 60]], gy: [511, 46], d: [[284, 170], [290, 170], [290, 236]], dy: [300, 162] },
    { h: 'F', y: 'Sí', g: [[410, 106], [410, 173]], gy: [418, 144], d: [[180, 214], [180, 236]], dy: [188, 230] },
    { h: 'D2', g: [[335, 196], [305, 196]], d: [[110, 276], [110, 298]] },
    { h: 'G', y: 'Sí', g: [[145, 196], [125, 196]], gy: [135, 184], d: [[110, 382], [110, 408]], dy: [118, 400] },
    { h: 'H', y: 'No', g: [[225, 238], [225, 257]], gy: [233, 252], d: [[200, 340], [225, 340]], dy: [212, 330] }
  ];
  function ufAgac(S, i, t) {
    const dar = S.dar; let s = '';
    const durum = (n) => (n.ilk === i || (n === UFN.A && i < 2) ? 'a' : n.ilk < i ? 'g' : 'f');
    UFK.forEach((e) => {
      const st = durum(UFN[e.h]), pts = dar ? e.d : e.g;
      s += S.ok(pts, { renk: st === 'a' ? 'accent' : 'muted', w: st === 'a' ? 2.5 : 1.5, soluk: st === 'f' });
      if (e.y) { const q = dar ? e.dy : e.gy; s += S.t(q[0], q[1], e.y, { a: dar && e.y === 'No' && e.h === 'E' ? 'start' : 'middle', c: 'k b', renk: st === 'f' ? 'muted' : 'ink' }); }
    });
    Object.keys(UFN).forEach((k) => {
      const n = UFN[k], st = durum(n), [x, y, w, h] = dar ? n.d : n.g;
      const dolgu = st === 'a' ? 'accent-soft' : st === 'g' ? 'ok-soft' : 'paper', renk = st === 'a' ? 'accent' : st === 'g' ? 'ok' : 'line';
      if (n.karar) s += pth(S, `M${x} ${y - h} L${x + w} ${y} L${x} ${y + h} L${x - w} ${y} Z`, { dolgu, renk, w: st === 'a' ? 2.5 : 1.6, op: st === 'f' ? 0.45 : 1 }) + S.t(x, y - 3, n.yazi, { a: 'middle', c: 'k b', lh: 15, renk: st === 'f' ? 'muted' : 'ink' });
      else s += S.kutu(x - w / 2, y - h / 2, w, h, { yazi: n.yazi, dolgu, renk, soluk: st === 'f', yc: 'k b' });
    });
    const cx = dar ? 280 : 80, cy = dar ? 430 : 128;
    if (i === 0) {
      const w1 = [[cx - 62, cy - 22], [cx - 16, cy - 22], [cx - 6, cy - 4]], w2 = [[cx + 6, cy - 4], [cx + 16, cy - 22], [cx + 62, cy - 22]];
      s += S.cizgi(w1, { w: 4, renk: 'muted' }) + S.cizgi(w2, { w: 4, renk: 'muted' }) + S.cizgi(w1.map((q) => [q[0], 2 * cy - q[1]]), { w: 4, renk: 'muted' }) + S.cizgi(w2.map((q) => [q[0], 2 * cy - q[1]]), { w: 4, renk: 'muted' });
      s += S.akis([[cx - 58, cy], [cx + 58, cy]], t, { n: 6, hiz: 0.6, renk: 'accent', r: 3.5 });
    } else if (i === 1) {
      s += S.rozet(dar ? 280 : 240, dar ? 414 : 116, '¿EAo crítica?', { dolgu: 'warn-soft', renk: 'warn' }) + S.rozet(dar ? 280 : 240, dar ? 446 : 148, 'Riesgo de colapso', { dolgu: 'crit-soft', renk: 'crit' });
    }
    return s;
  }
  VIZ.kl03e_ufurum = (el) => SEKIL.adim(el, {
    vb: [640, 300], vbDar: [360, 465], baslik: 'Del soplo nuevo a la decisión: flujo ramificado', hareket: true, oto: false,
    ortak: () => '',
    adimlar: UFU.map(([ad, metin], i) => ({ ad, metin, ciz: (S, t) => ufAgac(S, i, t) }))
  });

  /* ---------- 3) MD akım ---------- */
  const KAPAK = { n: 2.2, b: 0.35, a: 0.25 };
  function mdModel(p) {
    const kap = p.k[0], af = p.k[1] === '1', a = KAPAK[kap];
    const d = S_clamp(0.75 - 0.0045 * (p.hr - 50), 0.35, 0.8);
    const q = p.co / (d * (af ? 0.75 : 1));
    const g = (q / a) ** 2;
    let fr = S_clamp(g / 60, 0, 1);
    if (kap === 'n') fr = Math.min(fr, 0.15);
    const la = S_clamp(0.1 + 0.9 * fr, 0, 1);
    return { kap, af, a, d, q, fr, la };
  }
  function S_clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }
  VIZ.kl03e_md_akim = (el) => SEKIL.sahne(el, {
    vb: [640, 320], vbDar: [360, 550], baslik: 'Flujo diastólico, gradiente y presión de la aurícula izquierda en la estenosis mitral', hareket: true,
    param: [{ id: 'hr', ad: 'FC', min: 50, max: 140, adim: 1, deger: 70, birim: 'lpm' }, { id: 'co', ad: 'Gasto cardiaco (relativo)', min: 1, max: 2, adim: 0.1, deger: 1 }],
    secenek: { id: 'k', ad: 'Área valvular y ritmo', liste: [{ d: 'n0', ad: 'Normal' }, { d: 'b0', ad: 'EM marcada' }, { d: 'a0', ad: 'EM grave' }, { d: 'n1', ad: 'Normal + FA' }, { d: 'b1', ad: 'Marcada + FA' }, { d: 'a1', ad: 'Grave + FA' }] },
    ciz: (S, t, p) => {
      const m = mdModel(p), P = (60 / p.hr) * 3, ph = (t % P) / P, sist = ph < 1 - m.d;
      const dar = S.dar, pw = dar ? 320 : 280, ow = m.kap === 'b' ? 14 : 8;
      const d = { a: 86, k: 1, laB: m.la, thick: m.kap !== 'n', ow, inflow: 0.35 + 0.9 * S_clamp(m.q / 7, 0, 1), trombus: m.af };
      let s = `<g transform="translate(${dar ? 52 : 10},${dar ? 0 : 4}) scale(${dar ? 0.85 : 0.98})">` + aygit(S, t, d, 0, 0, sist ? 1 : 0);
      if (m.af) s += S.t(78, 30, 'Trombo', { a: 'middle', c: 'k b', renk: 'crit' });
      s += S.t(150 + 96, 112, 'Válvula mitral', { c: 'k b' }) + '</g>';
      const px = dar ? 20 : 340, py = dar ? 256 : 14;
      s += `<g transform="translate(${px},${py})">`;
      s += S.t(0, 12, 'Un ciclo cardiaco (esquema)', { c: 'k m' });
      const ws = (1 - m.d) * pw;
      s += `<rect x="0" y="22" width="${S.f(ws)}" height="30" style="fill:${S.renk('line')}"/><rect x="${S.f(ws)}" y="22" width="${S.f(pw - ws)}" height="30" style="fill:${S.renk('accent-soft')}"/>`;
      if (!m.af) s += `<rect x="${S.f(pw - 0.2 * m.d * pw)}" y="22" width="${S.f(0.2 * m.d * pw)}" height="30" style="fill:${S.renk('ok')};opacity:.55"/>`;
      s += S.t(ws / 2, 42, 'Sístole', { a: 'middle', c: 'k' }) + S.t(ws + (pw - ws) / 2, 42, 'Diástole', { a: 'middle', c: 'k' });
      s += S.cizgi([[ph * pw, 18], [ph * pw, 56]], { renk: 'ink', w: 2.5 });
      s += S.t(0, 74, m.af ? 'Sin sístole auricular (FA)' : 'Verde: sístole auricular', { c: 'k', renk: m.af ? 'crit' : 'ok' });
      if (m.af) s += S.rozet(pw / 2, 96, 'Aporte auricular perdido (20–30%)', { dolgu: 'crit-soft', renk: 'crit' });
      const bars = [['Vel. del flujo diastólico', S_clamp(m.q / 8, 0, 1)], ['Gradiente transvalvular', m.fr], ['Presión de la AI', m.la]];
      bars.forEach(([ad, v], k) => {
        const y = 128 + k * 50, bad = k > 0 && v > 0.6;
        s += S.t(0, y, ad, { c: 'k' }) + `<rect x="0" y="${y + 8}" width="${pw}" height="16" rx="4" style="fill:${S.renk('line')};opacity:.5"/><rect x="0" y="${y + 8}" width="${S.f(Math.max(4, v * pw))}" height="16" rx="4" style="fill:${S.renk(bad ? 'crit' : 'accent')}"/>`;
      });
      if (m.la > 0.7) s += S.rozet(pw / 2, 276, 'Riesgo de edema pulmonar', { dolgu: 'crit-soft', renk: 'crit' });
      return s + '</g>';
    },
    metin: (p) => {
      const m = mdModel(p);
      let s = 'Cuanto mayor es la frecuencia cardiaca, más se acorta la diástole; el mismo volumen debe pasar en menos tiempo y el gradiente se eleva. [[K7 s. 757–758]]';
      if (m.af) s += ' La pérdida de la sístole auricular exige un flujo diastólico mayor para el mismo gasto; la estasis en la aurícula forma un trombo en la orejuela izquierda. [[K7 s. 758]]';
      if (m.kap === 'n') s += ' El orificio valvular normal es de 4–6 cm²; los síntomas suelen comenzar cuando el orificio desciende por debajo de 1,5 cm². [[K7 s. 757]]';
      return s;
    }
  });

  /* ---------- 4) MD zinciri: ortak dolaşım şemasında ---------- */
  const ZIN = [
    ['Capilares pulmonares', 'El aumento súbito de la presión de la aurícula izquierda se transmite a los capilares; si la presión capilar media se eleva de forma marcada, la trasudación produce edema pulmonar. [[K7 s. 758]]', { lung: true, pv: true, la: true }, (D) => D.R(512, 186, 'Trasudación', 'crit', [446, 182])],
    ['Vasos pulmonares', 'El aumento crónico es compensado un tiempo por el flujo linfático; al final la RVP aumenta de forma irreversible y se desarrolla hipertensión pulmonar; disminuye la distensibilidad y aumenta el trabajo respiratorio. [[K7 s. 758]]', { pa: true, la: true }, (D) => D.R(520, 112, 'RVP ↑', 'crit', [380, 120])],
    ['Corazón derecho', 'Al aumentar la poscarga del ventrículo derecho se desarrolla insuficiencia del VD; la dilatación marcada causa insuficiencia tricuspídea o pulmonar. [[K7 s. 758]]', { rv: true, pa: true, tr: true, la: true }, (D) => D.R(150, 226, 'Insuficiencia del VD', 'crit')],
    ['Émbolo', 'En la EM con FA los episodios embólicos son frecuentes; el coágulo que se desprende de la aurícula izquierda produce una embolia sistémica, por lo general en el cerebro. También aumentan la embolia pulmonar y el infarto pulmonar, la hemoptisis y la bronquitis recurrente. [[K7 s. 758]]', { emboli: true, la: true }, (D) => D.R(450, 22, 'Émbolo', 'warn', [352, 22]) + D.R(520, 150, 'Trombo', 'warn', [372, 184])],
    ['Dolor y voz', 'El dolor torácico sin EAC aparece en el 10–15% de los pacientes (puede deberse a embolia coronaria o a sobrecarga aguda de presión del VD); la AI dilatada puede comprimir el nervio laríngeo recurrente izquierdo y causar disfonía. [[K7 s. 758]]', { nerve: true, la: true }, (D) => D.R(486, 62, 'Disfonía', 'warn', [352, 70]) + D.R(520, 262, 'Dolor 10–15%', 'warn', [352, 258])],
    ['VI poco lleno', 'El VI está crónicamente poco lleno; la vasodilatación de la anestesia neuroaxial o general, con estancamiento venoso, reduce el llenado del VI y puede provocar colapso. La función del VI se conserva en la mayoría de los pacientes y está alterada hasta en el 25%. [[K7 s. 758–759]]', { lvK: true, pool: true, la: true }, (D) => D.R(520, 262, 'VI poco lleno', 'crit', [350, 262]) + D.R(112, 212, 'Vasodilatación', 'warn') + D.R(450, 80, 'Colapso', 'crit', [338, 100])]
  ];
  VIZ.kl03e_md_zincir = (el) => SEKIL.adim(el, {
    vb: [640, 370], vbDar: [360, 222], baslik: 'Repercusiones de las alteraciones de la aurícula izquierda en la estenosis mitral', hareket: true, oto: false,
    ortak: () => '',
    adimlar: ZIN.map(([ad, metin, v, r]) => ({ ad, metin, ciz: (S, t) => { const D = dolasim(S, t, v); return D.s + r(D); } }))
  });

  /* ---------- 5) izler ---------- */
  const dalga = {
    kama: (x) => 0.3 + gs(x, 0.12, 0.035, 0.16) + gs(x, 0.26, 0.02, 0.05) - gs(x, 0.34, 0.04, 0.08) + gs(x, 0.56, 0.05, 0.14) - gs(x, 0.8, 0.05, 0.12),
    kamaMD: (x) => 0.42 + gs(x, 0.12, 0.035, 0.4) + gs(x, 0.26, 0.02, 0.04) - gs(x, 0.34, 0.04, 0.06) + gs(x, 0.56, 0.06, 0.16) - gs(x, 0.82, 0.09, 0.04),
    cvp: (x) => 0.25 + gs(x, 0.12, 0.035, 0.12) + gs(x, 0.26, 0.02, 0.04) - gs(x, 0.34, 0.04, 0.07) + gs(x, 0.56, 0.05, 0.1) - gs(x, 0.8, 0.05, 0.1),
    cvpTY: (x) => 0.3 + gs(x, 0.12, 0.035, 0.1) + gs(x, 0.42, 0.13, 0.32) - gs(x, 0.84, 0.05, 0.13),
    ekg: (x) => 0.35 + gs(x, 0.125, 0.03, 0.12) - gs(x, 0.27, 0.006, 0.04) + gs(x, 0.3, 0.012, 0.55) - gs(x, 0.325, 0.01, 0.1) + gs(x, 0.55, 0.06, 0.12),
    ekgMD: (x) => 0.35 + gs(x, 0.105, 0.018, 0.12) + gs(x, 0.15, 0.018, 0.12) - gs(x, 0.27, 0.006, 0.04) + gs(x, 0.3, 0.012, 0.55) - gs(x, 0.325, 0.01, 0.1) + gs(x, 0.55, 0.06, 0.12)
  };
  const IZ = {
    kama: { ad: 'Presión de enclavamiento (ritmo sinusal)', n: 'kama', m: 'kamaMD', metin: 'En ritmo sinusal, la presión de enclavamiento muestra una onda a prominente y un descenso «y» atenuado; la presión de enclavamiento refleja el gradiente a través de la válvula y no siempre la presión telediastólica del VI. [[K7 s. 760]]' },
    cvp: { ad: 'Presión venosa central', n: 'cvp', m: 'cvpTY', metin: 'Una onda cv prominente suele indicar insuficiencia tricuspídea secundaria. [[K7 s. 760]]' },
    ekg: { ad: 'ECG (ritmo sinusal)', n: 'ekg', m: 'ekgMD', metin: 'En un paciente en ritmo sinusal es típica una onda P con muesca en el ECG. [[K7 s. 760]]' }
  };
  VIZ.kl03e_md_iz = (el) => SEKIL.sahne(el, {
    vb: [640, 300], vbDar: [360, 380], baslik: 'Trazados de presión de enclavamiento, presión venosa central y ECG en la estenosis mitral', hareket: true, sure: 4, dongu: false,
    secenek: { id: 'z', ad: 'Trazado', liste: [{ d: 'kama', ad: 'PCP' }, { d: 'cvp', ad: 'Presión venosa central' }, { d: 'ekg', ad: 'ECG' }] },
    ciz: (S, t, p) => {
      const c = IZ[p.z], u = Math.min(1, t / 3.2), X0 = 26, X1 = S.w - 26, bw = (X1 - X0) / 2, yb = S.dar ? 330 : 262, H = S.dar ? 210 : 170;
      const X = (b, ph) => X0 + (b + ph) * bw, Y = (v) => yb - v * H;
      let s = kapali(S, [[6, 6], [S.w - 6, 6], [S.w - 6, S.h - 6], [6, S.h - 6]], { dolgu: 'paper', renk: 'line', w: 2 });
      for (let k = 1; k < 8; k++) s += S.cizgi([[X0 + (k * (X1 - X0)) / 8, 40], [X0 + (k * (X1 - X0)) / 8, yb + 8]], { renk: 'line', w: 1, soluk: true });
      s += S.t(X0, 28, c.ad, { c: 'b' }) + S.t(S.w - 14, 28, 'trazos: normal', { a: 'end', c: 'k m' });
      const N = 240, norm = [], abn = [];
      for (let k = 0; k <= N; k++) { const b = (2 * k) / N, bt = Math.min(1, Math.floor(b)), ph = b - bt; if (b <= 2 * u) { abn.push([X(bt, ph), Y(dalga[c.m](ph))]); } norm.push([X(bt, ph), Y(dalga[c.n](ph))]); }
      s += S.cizgi(norm, { renk: 'muted', w: 2, kesik: true, soluk: false });
      if (abn.length > 1) s += S.cizgi(abn, { renk: p.z === 'cvp' ? 'clin' : p.z === 'kama' ? 'crit' : 'accent', w: 3.5 });
      const L = (ph, ad, v, o = {}) => (u * 2 >= ph ? S.t(X(0, ph), Y(v) + (o.alt || -10), ad, { a: 'middle', c: 'b', renk: o.renk }) : '');
      if (p.z === 'kama') {
        s += L(0.12, 'a', dalga.kamaMD(0.12), { renk: 'crit' }) + L(0.26, 'c', dalga.kamaMD(0.26), { renk: 'muted' }) + L(0.34, 'x', dalga.kamaMD(0.34), { alt: 20, renk: 'muted' }) + L(0.56, 'v', dalga.kamaMD(0.56), { renk: 'muted' }) + L(0.82, 'y', dalga.kamaMD(0.82), { alt: 22, renk: 'warn' });
        if (u > 0.2) s += S.t(X(0, 0.12) + 14, Y(0.9) - 6, 'Onda a alta', { c: 'k b', renk: 'crit' });
        if (u > 0.85) s += S.t(X(0, 0.82), Y(0.18) + 40, 'y: leve, lento', { a: 'middle', c: 'k b', renk: 'warn' });
      } else if (p.z === 'cvp') {
        s += L(0.12, 'a', dalga.cvpTY(0.12), { renk: 'muted' }) + L(0.42, 'cv', dalga.cvpTY(0.42), { renk: 'clin' }) + L(0.84, 'y', dalga.cvpTY(0.84), { alt: 20, renk: 'muted' });
        if (u > 0.4) s += S.t(X(0, 0.42), Y(0.7) - 22, 'c y v fusionadas', { a: 'middle', c: 'k b', renk: 'clin' });
      } else if (u * 2 >= 0.2) {
        s += S.daire(X(0, 0.127), Y(0.43), 22, { dolgu: 'none', renk: 'warn', w: 3 }) + S.t(X(0, 0.127), Y(0.43) - 32, 'P mellada', { a: 'middle', c: 'b', renk: 'warn' });
      }
      return s;
    },
    metin: (p) => IZ[p.z].metin
  });

  /* ---------- 6) yönetim: monitörde durum ve müdahalenin etkisi ---------- */
  const YON = [
    { d: 'tasi', ad: 'Taquicardia', ilac: 'Esmolol/opioide', mud: 'Profundice la anestesia con un opioide (salvo petidina) o administre un β-bloqueante: esmolol, metoprolol.', ger: 'El aumento de la frecuencia acorta la diástole y eleva el gradiente; reducirla lo revierte.', k: '[[K7 s. 757–758]] [[K7 s. 760]]', o: { hr: 2.2, kb: 0.45 }, s: { hr: 1.2, kb: 0.8 } },
    { d: 'af', ad: 'FA rápida', ilac: 'Control de frecuencia', mud: 'Controle la frecuencia ventricular.', ger: 'Se pierde la sístole auricular (20–30% del llenado); para el mismo gasto hacen falta un flujo diastólico y un gradiente mayores.', k: '[[K7 s. 758]] [[K7 s. 761]]', o: { hr: 2.0, kb: 0.45, af: true }, s: { hr: 1.25, kb: 0.72, af: true } },
    { d: 'svt', ad: 'TSV súbita, deterioro', ilac: 'Cardioversión', mud: 'Cardioversión.', ger: 'La TSV súbita provoca un deterioro hemodinámico marcado.', k: '[[K7 s. 761]]', o: { hr: 3.0, kb: 0.25, svt: true }, s: { hr: 1.2, kb: 0.8 }, sok: true },
    { d: 'hipo', ad: 'Hipotensión tras la inducción', ilac: 'Fenilefrina', mud: 'Utilice fenilefrina (no efedrina); también sirven vasopresina o noradrenalina.', ger: 'La fenilefrina carece de efecto agonista β-adrenérgico.', k: '[[K7 s. 760–761]]', o: { hr: 1.2, kb: 0.25 }, s: { hr: 1.2, kb: 0.78 } },
    { d: 'sivi', ad: 'Manejo de líquidos', ilac: 'Fluidos con cautela', mud: 'Utilice monitorización invasiva, ETE o un monitor no invasivo del gasto cardiaco; administre los líquidos con cuidado.', ger: 'El exceso causa edema pulmonar; el defecto deja el VI vacío.', k: '[[K7 s. 760]]', o: { hr: 1.45, kb: 0.38 }, s: { hr: 1.25, kb: 0.75 } }
  ];
  /* atım sayısı B(τ): τ=4 s’de müdahale, 4–5 s arasında doğrusal geçiş */
  const atim = (Y, u) => { const a = Y.o.hr, b = Y.s.hr; if (u < 4) return a * u; if (u < 5) { const d = u - 4; return 4 * a + a * d + ((b - a) * d * d) / 2; } return 4 * a + (a + b) / 2 + b * (u - 5); };
  function ekgV(ph, af, svt) {
    let v = af || svt ? 0 : gs(ph, 0.1, 0.025, 0.1);
    v += -gs(ph, 0.2, 0.006, 0.05) + gs(ph, 0.23, svt ? 0.008 : 0.01, 0.62) - gs(ph, 0.255, 0.01, 0.12) + gs(ph, svt ? 0.38 : 0.45, svt ? 0.04 : 0.05, 0.13);
    return v;
  }
  const kbV = (ph) => gs(ph, 0.36, 0.07, 1) + 0.32 * gs(ph, 0.56, 0.05, 1) + 0.15 * gs(ph, 0.2, 0.2, 1);
  VIZ.kl03e_md_yonetim = (el) => SEKIL.sahne(el, {
    vb: [640, 300], vbDar: [360, 380], baslik: 'Decisiones en el quirófano en un paciente con estenosis mitral: monitor antes y después', hareket: true, sure: 9,
    secenek: { id: 'y', ad: 'Situación', liste: [{ d: 'tasi', ad: 'Taquicardia' }, { d: 'af', ad: 'FA' }, { d: 'svt', ad: 'TSV súbita' }, { d: 'hipo', ad: 'Hipotensión' }, { d: 'sivi', ad: 'Líquidos' }] },
    ciz: (S, t, p) => {
      const Y = YON.find((q) => q.d === p.y), dar = S.dar;
      const xL = 16, xR = dar ? S.w - 16 : 470, Wd = xR - xL, pen = 4;
      const kan = [{ ad: 'ECG', y0: 34, h: dar ? 96 : 100, renk: 'ok' }, { ad: 'Presión arterial', y0: dar ? 162 : 160, h: dar ? 96 : 100, renk: 'crit' }];
      let s = kapali(S, [[6, 6], [S.w - 6, 6], [S.w - 6, S.h - 6], [6, S.h - 6]], { dolgu: 'paper', renk: 'line', w: 2 });
      kan.forEach((c, ci) => {
        s += S.t(xL, c.y0 - 10, c.ad, { c: 'k b', renk: c.renk });
        for (let g = 1; g < 8; g++) s += S.cizgi([[xL + (g * Wd) / 8, c.y0], [xL + (g * Wd) / 8, c.y0 + c.h]], { renk: 'line', w: 1, soluk: true });
        const pts = [];
        for (let n = 0; n <= 520; n++) {
          const u = t - pen + (pen * n) / 520, gec = yumu(u - 4), af = gec < 0.5 ? Y.o.af : Y.s.af, svt = gec < 0.5 && Y.o.svt;
          const B = atim(Y, u) + (af ? 0.1 * Math.sin(3.1 * u) + 0.07 * Math.sin(7.3 * u) : 0), ph = ((B % 1) + 1) % 1;
          let v;
          if (ci === 0) {
            v = 0.35 + ekgV(ph, af, svt) + (af ? 0.025 * Math.sin(37 * u) + 0.02 * Math.sin(53 * u) : 0);
            if (Y.sok && u > 4 && u < 4.08) v = 1.02;
          } else {
            const kb = S.lerp(Y.o.kb, Y.s.kb, gec);
            v = 0.08 + 0.55 * kb + (0.18 + 0.22 * kb) * kbV(ph);
          }
          pts.push([xL + (Wd * n) / 520, c.y0 + c.h * (1 - S.clamp(v, 0, 1.05))]);
        }
        s += S.cizgi(pts, { renk: c.renk, w: 2.4 });
      });
      const sonra = t >= 4;
      if (sonra && t - 4 < pen) {
        const xm = xR - ((t - 4) / pen) * Wd;
        s += S.cizgi([[xm, 26], [xm, kan[1].y0 + kan[1].h + 4]], { renk: 'accent', w: 2, kesik: true });
      }
      const rx = dar ? S.w / 2 : 552, ry = dar ? 292 : 70;
      s += S.rozet(rx, ry, sonra ? 'Después' : 'Antes', { dolgu: sonra ? 'ok-soft' : 'crit-soft', renk: sonra ? 'ok' : 'crit' });
      s += S.rozet(rx, ry + (dar ? 32 : 40), (sonra ? '✓ ' : '→ ') + Y.ilac, { dolgu: 'accent-soft', renk: 'accent' });
      if (!dar) {
        s += S.t(rx, 160, 'FC', { a: 'middle', c: 'k m' }) + S.t(rx, 184, Y.s.hr < Y.o.hr - 0.1 && sonra ? '↓' : Y.o.hr > 1.6 && !sonra ? '↑' : '=', { a: 'middle', c: 'b' });
        s += S.t(rx, 220, 'PA', { a: 'middle', c: 'k m' }) + S.t(rx, 244, sonra ? (Y.s.kb > Y.o.kb + 0.1 ? '↑' : '=') : Y.o.kb < 0.5 ? '↓' : '=', { a: 'middle', c: 'b' });
      }
      if (p.y === 'sivi') s += S.rozet(dar ? S.w / 2 : 552, dar ? 356 : 276, 'Exceso: edema', { dolgu: 'warn-soft', renk: 'warn' });
      return s;
    },
    metin: (p) => { const Y = YON.find((q) => q.d === p.y); return `<b>${Y.ad}.</b> ${Y.mud} ${Y.ger} ${Y.k}`; }
  });

  /* ---------- 7) MY nedenleri: uzun eksen kesitinde kapak aygıtı + atriyumdan bakış ---------- */
  const SIN = {
    rom: { sinif: 'IMi crónica', metin: 'Una de las causas principales de IMi crónica es la fiebre reumática, a menudo con estenosis mitral asociada. [[K7 s. 761]] Cuando la válvula no cierra por completo en la sístole, la sangre regurgita a la aurícula izquierda y disminuye el volumen sistólico anterógrado; los velos de movilidad restringida no pueden coaptar y el chorro es central. [[K7 s. 761]] [[K7 s. 764]]' },
    anu: { sinif: 'IMi crónica', metin: 'La dilatación, destrucción o calcificación del anillo mitral causa IMi crónica; las alteraciones congénitas o del desarrollo del aparato valvular también figuran entre las causas crónicas. [[K7 s. 761]]' },
    kor: { sinif: 'IMi aguda', metin: 'La IMi aguda se debe por lo general a isquemia o infarto de miocardio: rotura de cuerdas tendinosas o disfunción del músculo papilar. La endocarditis infecciosa y el traumatismo torácico también causan IMi aguda. [[K7 s. 761]] Cuando el velo sobrepasa el plano del anillo, el chorro se vuelve excéntrico. [[K7 s. 762–764]]' },
    pap: { sinif: 'IMi aguda', metin: 'En la isquemia o infarto de miocardio, la disfunción del músculo papilar causa IMi aguda. [[K7 s. 761]]' },
    pr: { sinif: 'IMi primaria', metin: 'Según el ACC/AHA, la IMi es primaria si uno o más componentes del aparato valvular contribuyen a la insuficiencia; corregir la estructura de la válvula corrige también el proceso de la enfermedad subyacente. [[K7 s. 761]] En el dibujo, el chorro desaparece tras la reparación.' },
    se: { sinif: 'IMi secundaria', metin: 'El ACC/AHA considera la IMi secundaria si la dilatación ventricular impide la coaptación de los velos; la reparación valvular por sí sola no es curativa y hay que abordar también la enfermedad subyacente. [[K7 s. 761]] En el dibujo, tras colocar el anillo el ventrículo sigue dilatado.' }
  };
  function myDurum(g, rep) {
    if (g === 'rom') return { a: 86, k: 1, laB: 1, thick: true, gap: 14, jet: 0.7, dir: 'c', et: 'Velos engrosados y adheridos', ep: [150, 124] };
    if (g === 'anu') return { a: 104, k: 1.05, laB: 1, calc: true, gap: 20, jet: 0.75, dir: 'c', et: 'Anillo dilatado y calcificado', ep: [254, 116] };
    if (g === 'kor') return { a: 86, k: 1, flail: true, broken: true, jet: 1, dir: 'l', et: 'Cuerda rota, velo batiente', ep: [190, 96] };
    if (g === 'pap') return { a: 86, k: 1, papIsk: true, gap: 8, pro: 10, jet: 0.55, dir: 'l', et: 'Músculo papilar isquémico', ep: [190, 232] };
    if (g === 'pr') return rep ? { a: 86, k: 1, jet: 0, et: 'Válvula reparada: sin chorro', ep: [170, 122] } : { a: 86, k: 1, pro: 30, gap: 6, jet: 0.9, dir: 'l', et: 'Velo posterior prolapsante', ep: [190, 84] };
    return rep ? { a: 80, k: 1.3, teth: true, gap: 4, ring: true, jet: 0.25, dir: 'c', et: 'Anillo colocado, VI aún dilatado', ep: [150, 250] } : { a: 100, k: 1.3, teth: true, gap: 20, jet: 0.8, dir: 'c', et: 'Velos traccionados', ep: [150, 146] };
  }
  const qb = (A, M, B, u) => [(1 - u) * (1 - u) * A[0] + 2 * (1 - u) * u * M[0] + u * u * B[0], (1 - u) * (1 - u) * A[1] + 2 * (1 - u) * u * M[1] + u * u * B[1]];
  const L2 = (P, Q, u) => [P[0] + (Q[0] - P[0]) * u, P[1] + (Q[1] - P[1]) * u];
  function aygit(S, t, d, ox, oy, cDis) {
    const a = d.a, k = d.k, sB = d.laB || 0, ph = (t % 1.4) / 1.4, ap = d.apex || 290;
    const c = cDis != null ? cDis : yumu(ph < 0.06 ? ph / 0.06 : ph < 0.46 ? 1 : ph < 0.56 ? 1 - (ph - 0.46) / 0.1 : 0);
    let s = `<g transform="translate(${ox},${oy})">`;
    const laD = `M${150 - a} 112 C${150 - a - 20 - 16 * sB} 80 ${66 - 24 * sB} ${12 - 6 * sB} 150 ${10 - 8 * sB} C${234 + 24 * sB} ${12 - 6 * sB} ${150 + a + 20 + 16 * sB} 80 ${150 + a} 112`;
    const lvD = `M${150 - a} 118 C${150 - a - 28 * k} 175 ${150 - 70 * k} ${ap - 28} 150 ${ap} C${150 + 70 * k} ${ap - 28} ${150 + a + 28 * k} 175 ${150 + a} 118`;
    s += pth(S, laD, { dolgu: 'crit-soft', renk: 'none' }) + pth(S, laD, { renk: 'crit', w: 7, op: 0.35 });
    s += pth(S, lvD, { dolgu: 'crit-soft', renk: 'none' }) + pth(S, lvD, { renk: 'crit', w: 14, op: 0.35 });
    s += S.cizgi([[150 - a - 10, 115], [150 + a + 10, 115]], { renk: 'muted', w: 1.2, kesik: true });
    /* papiller kaslar */
    const pap = [-1, 1].map((sd) => {
      const by = ap - 28, tx = 150 + sd * (k > 1.1 ? 58 : 40 * k), ty = by - (k > 1.1 ? 36 : 54), bx = 150 + sd * (k > 1.1 ? 64 : 50 * k);
      const isk = d.papIsk && sd > 0;
      s += pth(S, `M${bx - 14} ${by + 6} C${bx - 12} ${ty + 24} ${tx - 9} ${ty + 2} ${tx} ${ty} C${tx + 9} ${ty + 2} ${bx + 12} ${ty + 24} ${bx + 14} ${by + 6} Z`, { dolgu: isk ? 'line' : 'crit', renk: isk ? 'warn' : 'crit', w: isk ? 2 : 1, op: isk ? 1 : 0.55, kesik: isk });
      return [tx, ty];
    });
    /* yaprakçıklar: açık (diyastol) ve kapalı (sistol) konumları arasında */
    const yap = [-1, 1].map((sd) => {
      const H = [150 + sd * a, 115], g = (d.gap || 0) / 2;
      let Mo = [150 + sd * (a - 12), 150], To = [150 + sd * 26, Math.min(184, pap[sd < 0 ? 0 : 1][1] - 16)];
      if (d.thick) { Mo = [150 + sd * (a - 20), 138]; To = [150 + sd * (d.ow != null ? d.ow / 2 : 13), 158]; }
      let Mc = [150 + sd * a * 0.5, 128], Tc = [150 + sd * Math.max(2, g), 124];
      if (d.teth) { Mc = [150 + sd * a * 0.5, 140]; Tc = [150 + sd * Math.max(2, g), 150]; }
      if (sd > 0 && d.pro) { Mc = [150 + a * 0.45, 115 - d.pro * 1.4]; Tc = [150 + Math.max(3, g), 118 - d.pro * 0.2]; }
      if (sd > 0 && d.flail) { Mc = [204, 96]; Tc = [182, 64]; }
      return { H, M: L2(Mo, Mc, c), T: L2(To, Tc, c), sd };
    });
    yap.forEach((y, i) => {
      const P = pap[i];
      [0.5, 0.75, 1].forEach((u, j) => {
        const q = qb(y.H, y.M, y.T, u);
        if (d.broken && y.sd > 0 && j > 0) {
          s += pth(S, `M${q[0]} ${q[1]} q 4 12 -2 22`, { renk: 'warn', w: 1.6 });
          if (j === 2) s += S.cizgi([[P[0], P[1]], [P[0] + 6, P[1] - 18]], { renk: 'warn', w: 1.6 });
        } else s += S.cizgi([q, P], { renk: d.thick ? 'warn' : 'muted', w: d.thick ? 2.6 : 1.2 });
      });
    });
    yap.forEach((y) => {
      const kotu = d.thick || (y.sd > 0 && (d.pro > 20 || d.flail)) || d.teth;
      s += pth(S, `M${y.H[0]} ${y.H[1]} Q${y.M[0]} ${y.M[1]} ${y.T[0]} ${y.T[1]}`, { renk: kotu ? 'warn' : 'ink', w: d.thick ? 9 : 4.5 });
    });
    if (d.inflow && c < 0.2) s += S.akis([[150, 40], [150, 120], [150, 200]], t, { n: 4, hiz: d.inflow, renk: 'accent', r: 3.5 });
    if (d.trombus) s += S.daire(78, 52, 9, { dolgu: 'crit', renk: 'ink', w: 1.5 });
    if (d.calc) [[150 - a - 3, 118], [150 - a + 8, 121], [150 + a + 3, 118], [150 + a - 8, 121]].forEach((q, i) => { s += S.daire(q[0], q[1], i % 2 ? 4 : 6, { dolgu: 'muted', renk: 'ink', w: 1 }); });
    if (d.ring) [-1, 1].forEach((sd) => { s += S.daire(150 + sd * a, 115, 7, { dolgu: 'accent', renk: 'paper', w: 1.5 }); });
    /* jet (sistolde) */
    if (d.jet > 0 && c > 0.85) {
      const O = [150 + (d.dir === 'l' ? 8 : 0), d.teth ? 146 : 118], T = d.dir === 'l' ? [70, 44] : [150, 30];
      const dx = T[0] - O[0], dy = T[1] - O[1], L = Math.hypot(dx, dy), nx = -dy / L, ny = dx / L, w = 26 * d.jet;
      s += pth(S, `M${O[0] + nx * 3} ${O[1] + ny * 3} L${T[0] + nx * w} ${T[1] + ny * w} Q${T[0] + (dx / L) * 14} ${T[1] + (dy / L) * 14} ${T[0] - nx * w} ${T[1] - ny * w} L${O[0] - nx * 3} ${O[1] - ny * 3} Z`, { dolgu: 'accent', renk: 'accent', w: 1, op: 0.4 });
      s += S.akis([O, L2(O, T, 0.5), T], t, { n: 2 + Math.round(d.jet * 3), hiz: 1.4, renk: 'accent', r: 3.5 });
    }
    s += '</g>';
    s += S.t(ox + 228, oy + 40, 'Aurícula izquierda', { a: 'middle', c: 'k m' }) + S.t(ox + 150, oy + ap - 16, 'VI', { a: 'middle', c: 'k m' });
    if (!d.et) return s;
    s += S.cizgi([[ox + 150, oy + 302], [ox + d.ep[0], oy + d.ep[1]]], { renk: 'warn', w: 1.3 }) + S.daire(ox + d.ep[0], oy + d.ep[1], 3.5, { dolgu: 'warn', renk: 'paper', w: 1 });
    s += S.t(ox + 150, oy + 316, d.et, { a: 'middle', c: 'k b', renk: 'warn' });
    return s;
  }
  function onYuz(S, d, g, ex, ey, sc = 1) {
    const rx = d.a * sc, ry = 0.66 * d.a * sc, Ly = ey + 0.2 * ry, Lx = ex - 0.98 * rx, Rx = ex + 0.98 * rx, C = ey + 0.62 * ry;
    const yc = (x) => { const u = (x - Lx) / (Rx - Lx); return (1 - u) * (1 - u) * Ly + 2 * u * (1 - u) * C + u * u * Ly; };
    let s = elp(S, ex, ey, rx, ry, { dolgu: 'crit-soft', renk: 'muted', w: 3 });
    const tk = d.thick ? 'warn' : 'ink', tw = d.thick ? 3.5 : 1.6;
    s += pth(S, `M${Lx} ${Ly} A${rx} ${ry} 0 1 1 ${Rx} ${Ly} Q${ex} ${C} ${Lx} ${Ly} Z`, { dolgu: 'paper', renk: tk, w: tw });
    s += pth(S, `M${Lx} ${Ly} A${rx} ${ry} 0 0 0 ${Rx} ${Ly} Q${ex} ${C} ${Lx} ${Ly} Z`, { dolgu: 'paper', renk: tk, w: tw });
    [-0.34, 0.34].forEach((f) => { const x = ex + f * rx, yb = ey + ry * Math.sqrt(1 - f * f); s += S.cizgi([[x, yc(x) + 2], [x, yb - 3]], { renk: 'muted', w: 1.2 }); });
    const lens = (fx, Lf, h) => { const x0 = ex + fx * rx, y0 = yc(x0), L = Lf * rx; return pth(S, `M${x0 - L} ${yc(x0 - L)} Q${x0} ${y0 - h} ${x0 + L} ${yc(x0 + L)} Q${x0} ${y0 + h} ${x0 - L} ${yc(x0 - L)} Z`, { dolgu: 'accent', renk: 'crit', w: 1.4, op: 0.8 }); };
    if (g === 'kor' || (g === 'pr' && d.pro)) s += elp(S, ex, yc(ex) + 4, 0.24 * rx, 13, { dolgu: 'warn-soft', renk: 'warn', w: 2.5 }) + lens(0, 0.22, 7);
    else if (g === 'pap') s += lens(0.5, 0.22, 6 * (rx / d.a));
    else if (d.gap) s += lens(0, d.thick ? 0.3 : d.ring ? 0.3 : 0.6, d.gap * 0.6);
    if (d.thick) [Lx, Rx].forEach((x) => { s += S.daire(x + (x < ex ? 10 : -10), Ly + 4, 8, { dolgu: 'warn-soft', renk: 'warn', w: 2 }); });
    if (d.calc) [30, 65, 115, 150].forEach((deg) => { const r = (deg * Math.PI) / 180; s += S.daire(ex + rx * Math.cos(r), ey + ry * Math.sin(r), 5, { dolgu: 'muted', renk: 'ink', w: 1 }); });
    if (d.ring) s += elp(S, ex, ey, rx + 4, ry + 4, { renk: 'accent', w: 5 });
    s += S.t(ex, ey - 0.35 * ry, 'Velo anterior', { a: 'middle', c: 'k m' }) + S.t(ex, ey + 0.86 * ry, 'Post.', { a: 'middle', c: 'k m' });
    return s;
  }
  VIZ.kl03e_my_siniflama = (el) => SEKIL.sahne(el, {
    vb: [640, 330], vbDar: [360, 545], baslik: 'Causas de la insuficiencia mitral: ¿qué falla en el aparato valvular?', hareket: true,
    secenek: { id: 'g', ad: 'Causa / clase', liste: [{ d: 'rom', ad: 'Reumática' }, { d: 'anu', ad: 'Anillo' }, { d: 'kor', ad: 'Cuerda rota' }, { d: 'pap', ad: 'Músculo papilar' }, { d: 'pr', ad: 'Primaria' }, { d: 'se', ad: 'Secundaria' }] },
    ciz: (S, t, p) => {
      const dar = S.dar, rep = (p.g === 'pr' || p.g === 'se') && t % 8 >= 4, d = myDurum(p.g, rep);
      let s = aygit(S, t, d, dar ? 30 : 10, 6);
      const ex = dar ? 180 : 480, ey = dar ? 460 : 196;
      const sc = dar ? 1 : 1.3;
      s += S.t(ex, ey - 0.66 * 104 * sc - 14, 'Vista desde la aurícula en la sístole', { a: 'middle', c: 'k m' }) + onYuz(S, d, p.g, ex, ey, sc);
      s += S.rozet(dar ? 100 : 480, dar ? 350 : 30, SIN[p.g].sinif + (p.g === 'pr' || p.g === 'se' ? ' (ACC/AHA)' : ''), { dolgu: 'accent-soft', renk: 'accent' });
      if (p.g === 'pr' || p.g === 'se') s += S.rozet(dar ? 270 : 480, dar ? 350 : 62, rep ? 'Tras la reparación' : 'Antes de la reparación', { dolgu: rep ? 'ok-soft' : 'warn-soft', renk: rep ? 'ok' : 'warn' });
      return s;
    },
    metin: (p) => SIN[p.g].metin
  });

  /* ---------- 8) basınç–hacim halkası ---------- */
  const HAL = {
    n: { pts: [[0.3, 0.04], [0.6, 0.1], [0.6, 0.55], [0.55, 0.72], [0.45, 0.75], [0.35, 0.72], [0.3, 0.65]] },
    md: { pts: [[0.28, 0.03], [0.48, 0.07], [0.48, 0.5], [0.44, 0.68], [0.38, 0.72], [0.32, 0.68], [0.28, 0.6]], esv: 0.28, edv: 0.48, et: 'VI poco lleno, el volumen sistólico puede caer', ok: 'En la estenosis mitral el VI está crónicamente poco lleno y el volumen sistólico puede disminuir; el bucle se reduce y se desplaza a la izquierda. [[K7 s. 759]]' },
    my1: { pts: [[0.3, 0.04], [0.85, 0.1], [0.8, 0.4], [0.68, 0.6], [0.5, 0.62], [0.36, 0.45], [0.3, 0.12]], esv: 0.3, edv: 0.85, et: 'VTD ↑, VTS normal', ok: 'En la IMi crónica el VI se dilata y aumenta su volumen telediastólico; pese a la regurgitación, el volumen telesistólico se mantiene inicialmente normal. [[K7 s. 761]]' },
    my2: { pts: [[0.48, 0.06], [0.95, 0.14], [0.9, 0.42], [0.78, 0.56], [0.62, 0.58], [0.52, 0.4], [0.48, 0.2]], esv: 0.48, edv: 0.95, et: 'El VTS también aumenta, la contractilidad cae', ok: 'En la IMi crónica avanzada también aumenta el volumen telesistólico, lo que indica que la contractilidad ha disminuido. [[K7 s. 761–762]]' }
  };
  VIZ.kl03e_pvhalka = (el) => SEKIL.grafik(el, {
    vb: [640, 340], vbDar: [380, 380], baslik: 'Bucles presión–volumen',
    x: { min: 0, max: 1, ad: 'Volumen del ventrículo izquierdo (esquema)', adimlar: [] }, y: { min: 0, max: 0.9, ad: 'Presión del ventrículo izquierdo (esquema)', adimlar: [] },
    secenek: { id: 'h', ad: 'Bucle', liste: [{ d: 'n', ad: 'Normal' }, { d: 'md', ad: 'Estenosis mitral' }, { d: 'my1', ad: 'IMi crónica (precoz)' }, { d: 'my2', ad: 'IMi crónica (avanzada)' }] },
    ek: (S, p, X, Y) => {
      const H = HAL[p.h], poly = (pts, o) => kapali(S, pts.map((q) => [X(q[0]), Y(q[1])]), o);
      let s = p.h !== 'n' ? poly(HAL.n.pts, { renk: 'muted', w: 2, kesik: true }) : '';
      s += poly(H.pts, { renk: 'accent', dolgu: 'accent-soft', w: 3.5 });
      if (p.h === 'n') s += S.t(X(0.45), Y(0.4), 'Normal', { a: 'middle', c: 'b', renk: 'accent' });
      else {
        s += S.cizgi([[X(H.esv), Y(0)], [X(H.esv), Y(0.82)]], { renk: 'muted', w: 1.5, kesik: true }) + S.cizgi([[X(H.edv), Y(0)], [X(H.edv), Y(0.82)]], { renk: 'muted', w: 1.5, kesik: true });
        s += S.t(X(H.esv), Y(0.86), 'VTS', { a: 'middle', c: 'k b' }) + S.t(X(H.edv), Y(0.86), 'VTD', { a: 'middle', c: 'k b' });
        s += S.t(X(0.02), Y(0.3), sar(H.et, S.dar ? 14 : 22), { c: 'b', renk: 'accent' });
        s += S.t(X(0.55), Y(0.045), 'discontinua: bucle normal', { c: 'k m' });
      }
      return s;
    },
    okuma: (p) => (p.h === 'n' ? 'Bucle normal: llenado en la diástole, contracción isovolumétrica, eyección y relajación isovolumétrica. El bucle de la lesión elegida se compara con él mediante una línea discontinua. [[K7 s. 759]]' : HAL[p.h].ok)
  });

  /* ---------- 9) geri kaçan pay ---------- */
  VIZ.kl03e_my_fraksiyon = (el) => SEKIL.sahne(el, {
    vb: [640, 340], vbDar: [360, 420], baslik: 'Fracción regurgitante en la insuficiencia mitral', hareket: true,
    param: [{ id: 'svr', ad: 'RVS (% de lo normal)', min: 50, max: 150, adim: 5, deger: 100 }, { id: 'hr', ad: 'FC', min: 50, max: 110, adim: 1, deger: 75, birim: 'lpm' }, { id: 'or', ad: 'Orificio (0 pequeño, 1 medio, 2 grande)', min: 0, max: 2, adim: 1, deger: 1 }],
    secenek: { id: 'a', ad: 'Aurícula', liste: [{ d: 'ak', ad: 'Aguda (distensibilidad normal/reducida)' }, { d: 'kr', ad: 'Crónica (dilatada, distensible)' }] },
    ciz: (S, t, p) => {
      const RF = S_clamp(18 + 17 * p.or + 0.2 * (p.svr - 100) + 0.3 * (90 - p.hr), 5, 85), IP = 100 - RF;
      const dar = S.dar, cx = dar ? 120 : 190, ph = (t * 1.2) % 1, sq = 1 - 0.1 * Math.sin(Math.PI * Math.min(1, ph * 1.6));
      let s = elp(S, cx, 240, 62 * sq, 56 * sq, { dolgu: 'basic-soft', renk: 'muted', w: 2.5 }) + S.t(cx, 244, 'VI', { a: 'middle', c: 'k' });
      const kr = p.a === 'kr';
      s += elp(S, cx - (dar ? 60 : 92), 62, kr ? (dar ? 52 : 62) : 34, kr ? 40 : 28, { dolgu: 'basic-soft', renk: 'crit', w: kr ? 1.6 : 6 }) + S.t(cx - (dar ? 60 : 92), 66, 'Aurícula izquierda', { a: 'middle', c: 'k' });
      s += S.t(cx + (dar ? 70 : 100), 36, 'Aorta', { a: 'middle', c: 'k b' });
      const pf = [[cx + 22, 190], [cx + 56, 130], [cx + (dar ? 70 : 100), 54]], pb = [[cx - 22, 190], [cx - 50, 130], [cx - (dar ? 60 : 92), 92]];
      s += S.ok(pf, { renk: 'ok', w: 3 + (IP / 100) * 14 }) + S.ok(pb, { renk: 'crit', w: 3 + (RF / 100) * 14 });
      s += S.akis(pf, t, { n: 3, hiz: 0.5, renk: 'ok', r: 4 }) + S.akis(pb, t, { n: 1 + Math.round(RF / 25), hiz: 0.5, renk: 'crit', r: 4 });
      s += S.t(cx + (dar ? 58 : 84), 148, ['Anterógrado', Math.round(IP) + '\x25'], { c: 'b', renk: 'ok' }) + S.t(cx - (dar ? 58 : 84), 156, ['Retrógrado', Math.round(RF) + '\x25'], { a: 'end', c: 'b', renk: 'crit' });
      s += S.t(cx, 318, kr ? 'Predominan los signos de bajo gasto' : 'Predomina la congestión pulmonar', { a: 'middle', c: 'k b' });
      const bx = dar ? 262 : 520, by = 20, bh = 290, Yb = (v) => by + bh * (1 - v / 100);
      s += `<rect x="${bx}" y="${Yb(30)}" width="40" height="${S.f(bh * 0.3)}" style="fill:${S.renk('ok-soft')}"/><rect x="${bx}" y="${Yb(60)}" width="40" height="${S.f(bh * 0.3)}" style="fill:${S.renk('warn-soft')}"/><rect x="${bx}" y="${by}" width="40" height="${S.f(bh * 0.4)}" style="fill:${S.renk('crit-soft')}"/>`;
      s += S.t(bx - 6, Yb(30) + 5, '30', { a: 'end', c: 'k' }) + S.t(bx - 6, Yb(60) + 5, '60', { a: 'end', c: 'k' });
      s += S.t(bx + 48, Yb(15) + 5, 'leve', { c: 'k' }) + S.t(bx + 48, Yb(45) + 5, 'moderado', { c: 'k' }) + S.t(bx + 48, Yb(80) + 5, 'grave', { c: 'k' });
      s += S.cizgi([[bx - 8, Yb(RF)], [bx + 40, Yb(RF)]], { renk: 'ink', w: 4 }) + S.t(bx + 20, by - 6, 'Regurgitación %', { a: 'middle', c: 'k m' });
      return s;
    },
    metin: (p) => {
      const RF = S_clamp(18 + 17 * p.or + 0.2 * (p.svr - 100) + 0.3 * (90 - p.hr), 5, 85);
      let s = `<b>Nivel ${RF < 30 ? 'Leve' : RF <= 60 ? 'Moderado' : 'Grave'} (regurgitación de aproximadamente ${Math.round(RF)}%).</b> La disminución de la RVS reduce la regurgitación y aumenta el volumen sistólico anterógrado. [[K7 s. 762]] [[K7 s. 764]]`;
      if (p.hr < 80) s += ' La bradicardia aumenta el VTD y dilata el anillo, con lo que aumenta la regurgitación. [[K7 s. 764]]';
      else if (p.hr <= 100) s += ' La frecuencia cardiaca está dentro del intervalo objetivo del libro (80–100). [[K7 s. 764]]';
      s += p.a === 'ak' ? ' Aguda: predominan la congestión pulmonar y el edema. [[K7 s. 762]]' : ' Crónica: predominan los signos de bajo gasto cardiaco. [[K7 s. 762]]';
      return s;
    }
  });

  /* ---------- 10) yaprakçık hareketi ---------- */
  const YAP = {
    n: 'Con un movimiento normal, los velos se unen en el plano del anillo. [[K7 s. 762]]',
    p: 'En la sístole el velo sobrepasa el plano valvular y avanza hacia la AI; el chorro es excéntrico. [[K7 s. 762–764]]',
    r: 'Con movimiento restrictivo los velos no pueden coaptar; el chorro es central. [[K7 s. 764]]'
  };
  VIZ.kl03e_my_yaprak = (el) => SEKIL.sahne(el, {
    vb: [640, 320], vbDar: [360, 400], baslik: 'Movimiento del velo mitral, vista esquemática de ETE', hareket: true,
    secenek: { id: 'y', ad: 'Tipo de movimiento', liste: [{ d: 'n', ad: 'Normal' }, { d: 'p', ad: 'Prolapso' }, { d: 'r', ad: 'Restrictivo' }] },
    ciz: (S, t, p) => {
      const cx = S.w / 2, yp = 160, hw = S.dar ? 100 : 130;
      let s = kapali(S, [[cx, 6], [cx + hw + 40, 308], [cx - hw - 40, 308]], { dolgu: 'basic-soft', renk: 'line', w: 1.5 });
      s += S.cizgi([[cx - hw - 12, yp], [cx + hw + 12, yp]], { renk: 'muted', w: 1.5, kesik: true }) + S.t(cx + hw + 14, yp - 6, 'Plano del anillo', { a: 'end', c: 'k m' });
      s += S.t(cx, 60, 'Aurícula izquierda', { a: 'middle', c: 'k' }) + S.t(cx, 300, 'VI', { a: 'middle', c: 'k' });
      s += S.daire(cx - hw, yp, 6, { dolgu: 'ink', renk: 'paper' }) + S.daire(cx + hw, yp, 6, { dolgu: 'ink', renk: 'paper' });
      const jet = (pts) => S.akis(pts, t, { n: 4, hiz: 0.5, renk: 'crit', r: 4 }) + S.akis(pts, t + 1, { n: 4, hiz: 0.5, renk: 'accent', r: 3.5 });
      if (p.y === 'n') {
        s += S.cizgi([[cx - hw, yp], [cx - hw / 2, yp + 8], [cx, yp + 2]], { w: 5 }) + S.cizgi([[cx + hw, yp], [cx + hw / 2, yp + 8], [cx, yp + 2]], { w: 5 });
        s += S.t(cx, 215, 'Los velos se unen en el plano', { a: 'middle', c: 'k b' });
      } else if (p.y === 'p') {
        s += S.cizgi([[cx - hw, yp], [cx - hw / 2, yp + 8], [cx - 4, yp + 2]], { w: 5 }) + S.cizgi([[cx + hw, yp], [cx + hw * 0.72, yp - 38], [cx + hw * 0.3, yp - 42], [cx + 4, yp + 2]], { w: 5, renk: 'warn' });
        s += jet([[cx - 4, yp], [cx - 42, yp - 40], [cx - hw * 0.8, yp - 82]]);
        s += S.t(cx + hw * 0.5, yp - 56, 'Velo prolapsante', { a: 'middle', c: 'k b', renk: 'warn' }) + S.t(cx - hw * 0.8, yp - 94, 'Chorro excéntrico', { a: 'middle', c: 'k b', renk: 'crit' });
      } else {
        s += S.cizgi([[cx - hw, yp], [cx - hw * 0.55, yp + 38], [cx - 16, yp + 52]], { w: 5, renk: 'warn' }) + S.cizgi([[cx + hw, yp], [cx + hw * 0.55, yp + 38], [cx + 16, yp + 52]], { w: 5, renk: 'warn' });
        s += S.cizgi([[cx - 16, yp + 52], [cx - 34, 270]], { renk: 'muted', w: 1.5 }) + S.cizgi([[cx + 16, yp + 52], [cx + 34, 270]], { renk: 'muted', w: 1.5 });
        s += jet([[cx, yp + 52], [cx, yp - 10], [cx, yp - 66]]);
        s += S.t(cx + 30, yp + 90, 'Velos tensos, espacio entre ellos', { c: 'k b', renk: 'warn' }) + S.t(cx + 14, yp - 70, 'Chorro central', { c: 'k b', renk: 'crit' });
      }
      return s;
    },
    metin: (p) => YAP[p.y]
  });

  /* ---------- 11) hedefler tablosu ---------- */
  const HAD = ['FC', 'Precarga', 'Poscarga', 'Contractilidad', 'Ritmo'];
  const HED = {
    md: { ad: 'EM', satir: [
      { ok: 0, no: [2], n: 'Normal-baja; evitar la taquicardia, controlar la frecuencia en la FA.', k: '[[K7 s. 760–761]]' },
      { ok: 1, no: [0, 2], n: 'Ni hipovolemia ni sobrecarga de líquidos.', k: '[[K7 s. 760]]' },
      { ok: 1, no: [], n: 'Mantener el tono vascular; vasopresor (fenilefrina).', k: '[[K7 s. 760–761]]' },
      { ok: 1, no: [2], n: 'Evitar grandes aumentos del gasto.', k: '[[K7 s. 760]]' },
      { ok: 1, no: [], n: 'Mantener el ritmo sinusal; cardioversión si hay TSV súbita con deterioro.', k: '[[K7 s. 760–761]]' }] },
    my: { ad: 'IMi', satir: [
      { ok: 2, no: [0], n: 'Normal-alta, 80–100 lpm; evitar la bradicardia.', k: '[[K7 s. 764]]' },
      { soluk: true, n: 'El libro no da un objetivo aparte.' },
      { ok: 0, no: [2], n: 'Evitar aumentos súbitos; su disminución es beneficiosa.', k: '[[K7 s. 762]] [[K7 s. 764]]' },
      { ok: 2, no: [], n: 'Milrinona (inodilatador) si la función ventricular está alterada.', k: '[[K7 s. 765]]' },
      { soluk: true, n: 'El libro no da un objetivo aparte.' }] },
    mkp: { ad: 'PVM', satir: [
      { soluk: true, n: 'El libro no da un objetivo aparte.' },
      { ok: 1, no: [0], n: 'Evitar la hipovolemia.', k: '[[K7 s. 767]]' },
      { ok: 1, no: [0], n: 'Evitar su disminución; agonista α puro.', k: '[[K7 s. 767]]' },
      { ok: 1, no: [2], n: 'Evitar los factores que aumentan el vaciado.', k: '[[K7 s. 767]]' },
      { n: 'Lidocaína o β-bloqueante si hay arritmia ventricular.', k: '[[K7 s. 766]]' }] }
  };
  VIZ.kl03e_hedefler = (el) => SEKIL.sahne(el, {
    vb: [640, 350], vbDar: [360, 500], baslik: 'Objetivos hemodinámicos en las lesiones mitrales',
    secenek: { id: 'l', ad: 'Lesión', liste: [{ d: 'md', ad: 'EM' }, { d: 'my', ad: 'IMi' }, { d: 'mkp', ad: 'PVM' }] },
    ciz: (S, t, p) => {
      const L = HED[p.l], dar = S.dar, tx = dar ? [150, 200, 250] : [172, 214, 256], wr = dar ? 38 : 44;
      let s = ['↓', 'preservar', '↑'].map((a, k) => S.t(tx[k], 20, a, { a: 'middle', c: 'k m' })).join('');
      L.satir.forEach((r, k) => {
        const y = 36 + k * (dar ? 80 : 54), ym = y + 18, sl = r.soluk;
        s += S.t(10, ym + 5, HAD[k], { c: 'b', renk: sl ? 'muted' : 'ink' }) + S.cizgi([[tx[0], ym], [tx[2], ym]], { renk: 'line', w: 3 });
        tx.forEach((x) => { s += S.daire(x, ym, 4.5, { dolgu: 'paper', renk: 'line' }); });
        if (r.ok != null) s += S.daire(tx[r.ok], ym, 10, { dolgu: 'ok', renk: 'paper', w: 2.5 });
        (r.no || []).forEach((q) => { s += S.daire(tx[q], ym, 10, { dolgu: 'paper', renk: 'warn', w: 3 }) + S.t(tx[q], ym + 5, '×', { a: 'middle', c: 'b', renk: 'warn' }); });
        s += S.t(dar ? 10 : 292, dar ? y + 52 : y + 12, sar(r.n, wr), { c: 'k', lh: 16, renk: sl ? 'muted' : 'ink' });
      });
      const hy = dar ? 452 : 322;
      s += S.t(dar ? 10 : 10, hy, sar('Verde: objetivo; círculo tachado: sentido que debe evitarse. En la IMi y en el PVM las flechas de la poscarga van en sentidos opuestos.', dar ? 40 : 100), { c: 'k m', lh: 17 });
      return s;
    },
    metin: (p) => { const L = HED[p.l]; return `<b>${L.ad}.</b> ` + L.satir.map((r, k) => (r.k ? `${HAD[k]} ${r.k}` : '')).filter(Boolean).join('; ') + '.'; }
  });

  /* ---------- 12) prolabe kapak resmi ---------- */
  VIZ.kl03e_mkp_resim = (el) => SEKIL.cizim(el, {
    baslik: 'Válvula mitral prolapsante, corte lateral en la sístole', giris: 'Toque un número o un nombre. [[K7 s. 766]]',
    gorunumler: [{ ad: 'Corte lateral en la sístole', resim: '../img/klinik/03e-prolapsus.webp', en: 1024, boy: 683, noktalar: [
      { x: 88, y: 186, ad: 'Anillo (corte)', metin: 'El anillo también puede dilatarse; la línea que une los dos cortes del anillo es el plano del anillo. [[K7 s. 766]]' },
      { x: 300, y: 205, ad: 'Velo anterior', metin: 'El velo anterior se afecta con menos frecuencia que el posterior. [[K7 s. 766]]' },
      { x: 720, y: 135, ad: 'Velo posterior (parte prolapsante)', metin: 'En la sístole se abomba por encima del plano del anillo hacia la aurícula izquierda; es el velo que se afecta con más frecuencia en el prolapso. [[K7 s. 762]] [[K7 s. 766]]' },
      { x: 512, y: 243, ad: 'Zona de coaptación', metin: 'En el prolapso el borde libre del velo sobrepasa el plano del anillo y el chorro se vuelve excéntrico; quienes tienen soplo suelen presentar algún grado de insuficiencia. [[K7 s. 763–764]] [[K7 s. 766]]' },
      { x: 690, y: 360, ad: 'Cuerdas tendinosas', metin: 'En la mayoría de los pacientes hay redundancia de los velos o degeneración mixomatosa; en una pequeña parte la degeneración progresa. [[K7 s. 766]]' },
      { x: 258, y: 600, ad: 'Músculo papilar', metin: 'Los velos se unen a los músculos papilares mediante las cuerdas tendinosas; el prolapso aumenta a medida que el ventrículo se reduce. [[K7 s. 766–767]]' },
      { x: 938, y: 182, ad: 'Anillo (corte opuesto)', metin: 'El plano que une los dos cortes del anillo es el criterio de prolapso: que el velo lo sobrepase. [[K7 s. 762]]' }
    ] }]
  });

  /* ---------- 13) önyük ve prolapsus ---------- */
  const ONY = {
    s0: { ad: 'Inicio (lleno)', h: 0.8, metin: 'Desplace el deslizador a la izquierda para reducir el volumen ventricular, o elija un factor: a medida que el ventrículo se reduce, aumentan el prolapso y la regurgitación. [[K7 s. 766–767]]' },
    hv: { ad: 'Hipovolemia', h: 0.45, c: 'warn', metin: 'La hipovolemia reduce el volumen ventricular y aumenta el prolapso y la insuficiencia. [[K7 s. 766–767]]' },
    ay: { ad: 'Fármaco que reduce la poscarga', h: 0.55, c: 'warn', metin: 'La disminución de la poscarga y el mayor vaciado reducen el volumen ventricular. [[K7 s. 767]]' },
    ba: { ad: 'Vasopresor agonista β', h: 0.55, c: 'warn', metin: 'Puede preferirse un agonista α puro a los vasopresores de acción predominantemente β. [[K7 s. 767]]' },
    fe: { ad: 'Fenilefrina (α puro)', h: 0.85, c: 'ok', metin: 'Puede preferirse un agonista α puro. [[K7 s. 767]]' },
    sy: { ad: 'Estímulo simpático', h: null, c: 'warn', metin: 'Arritmia ventricular tras el estímulo simpático: lidocaína o β-bloqueante. [[K7 s. 766]]' }
  };
  VIZ.kl03e_mkp_onyuk = (el) => {
    let son = null;
    return SEKIL.sahne(el, {
      vb: [640, 320], vbDar: [360, 400], baslik: 'Volumen ventricular y prolapso de la válvula mitral', hareket: true,
      param: [{ id: 'hacim', ad: 'Volumen ventricular (pequeño ↔ lleno)', min: 0.4, max: 1, adim: 0.05, deger: 0.8 }],
      secenek: { id: 'o', ad: '¿Qué se ha hecho?', liste: Object.keys(ONY).map((d) => ({ d, ad: ONY[d].ad })) },
      ciz: (S, t, p) => {
        if (p.o !== son) {
          son = p.o;
          const h = ONY[p.o].h;
          if (h != null) { p.hacim = h; const r = el.querySelector('[data-k="hacim"]'), b = el.querySelector('[data-o="hacim"]'); if (r) r.value = h; if (b) b.textContent = h.toFixed(2).replace('.', ','); }
        }
        const cx = S.w / 2, ph = (t / 3) % 1, sist = ph < 0.45, sv = sist ? Math.sin(Math.PI * (ph / 0.45)) : 0;
        const D = 38 * (1 - p.hacim) * sv;
        const sc = S.dar ? 0.95 : 1, x0 = cx - 150 * sc, oy = S.dar ? 80 : 6, ap = 240 + 60 * p.hacim;
        const d = { a: 86, k: 0.75 + 0.35 * p.hacim, apex: ap, pro: D * 1.3, gap: D > 8 ? 4 : 0, jet: D > 8 ? Math.min(1, D / 20) : 0, dir: 'l' };
        let s = `<g transform="translate(${x0},${oy}) scale(${sc})">` + aygit(S, t, d, 0, 0, sist ? 1 : 0) + '</g>';
        if (!S.dar) s += S.t(x0 + 52 * sc, oy + 108 * sc, 'Plano del anillo', { a: 'end', c: 'k m' });
        if (sist && D > 8) s += S.t(x0 + 66 * sc, oy + 26 * sc, 'Chorro regurgitante', { a: 'end', c: 'k b', renk: 'crit' });
        s += S.t(S.w - 16, 22, sist ? 'Sístole' : 'Diástole', { a: 'end', c: 'b' });
        const o = ONY[p.o];
        if (p.o !== 's0') s += S.rozet(S.w - (S.dar ? 90 : 120), 52, o.ad, { dolgu: (o.c || 'accent') + '-soft', renk: o.c || 'accent', w: o.ad.length * 7.4 + 16 });
        if (p.o === 'sy') s += S.rozet(cx + 100 * sc, oy + (ap - 40) * sc, 'Arritmia ventricular', { dolgu: 'crit-soft', renk: 'crit' });
        return s;
      },
      metin: (p) => ONY[p.o].metin
    });
  };
})();
