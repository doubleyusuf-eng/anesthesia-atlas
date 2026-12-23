(function () {
  'use strict';
  const VIZ = window.VIZ;
  const SEKIL = window.SEKIL;
  const r1 = v => Math.round(v * 10) / 10;
  const r3 = v => Math.round(v * 1000) / 1000;
  const cl = (v, a, b) => Math.max(a, Math.min(b, v));

  /* ---------- ortak çizim yardımcıları ---------- */
  // Nokta dizisinden yumuşak eğri (Catmull-Rom → kübik Bezier)
  function yumusak(p) {
    if (p.length < 3) return 'M' + p.map(q => r1(q[0]) + ' ' + r1(q[1])).join('L');
    let d = `M${r1(p[0][0])} ${r1(p[0][1])}`;
    for (let i = 0; i < p.length - 1; i++) {
      const a = p[i - 1] || p[i], b = p[i], c = p[i + 1], e = p[i + 2] || c;
      d += ` C${r1(b[0] + (c[0] - a[0]) / 6)} ${r1(b[1] + (c[1] - a[1]) / 6)} ${r1(c[0] - (e[0] - b[0]) / 6)} ${r1(c[1] - (e[1] - b[1]) / 6)} ${r1(c[0])} ${r1(c[1])}`;
    }
    return d;
  }
  // Model alanını (M: x0,y0,w,h) görünümdeki kutuya (K) oranı koruyarak yerleştirir.
  function alan(S, M, K) {
    K = K || { x: 8, y: 8, w: S.w - 16, h: S.h - 16 };
    const k = Math.min(K.w / M.w, K.h / M.h);
    const ox = K.ox != null ? K.ox : K.x + (K.w - M.w * k) / 2;
    const oy = K.oy != null ? K.oy : K.y + (K.h - M.h * k) / 2;
    const x0 = M.x0 || 0, y0 = M.y0 || 0;
    return {
      k,
      P: (x, y) => [ox + (x - x0) * k, oy + (y - y0) * k],
      g: s => `<g transform="translate(${r1(ox - x0 * k)} ${r1(oy - y0 * k)}) scale(${r3(k)})">${s}</g>`
    };
  }
  const yol = (S, d, dolgu, cizgi, w, ek) =>
    `<path d="${d}" style="fill:${S.renk(dolgu || 'none')};stroke:${S.renk(cizgi || 'none')};stroke-width:${w || 1.6}${ek || ''}" vector-effect="non-scaling-stroke" stroke-linejoin="round" stroke-linecap="round"/>`;
  const elips = (S, x, y, rx, ry, dolgu, cizgi, w, ek) =>
    `<ellipse cx="${r1(x)}" cy="${r1(y)}" rx="${r1(Math.max(rx, 0.1))}" ry="${r1(Math.max(ry, 0.1))}" style="fill:${S.renk(dolgu || 'none')};stroke:${S.renk(cizgi || 'none')};stroke-width:${w || 1.4}${ek || ''}" vector-effect="non-scaling-stroke"/>`;
  const sinir = (S, pts, renk, w, ek) => yol(S, yumusak(pts), 'none', renk, w || 5, ek);
  // Etiket: model noktası (x,y) → görünümde (dx,dy) uzağa yazı + ince gösterge çizgisi
  function etiket(S, A, x, y, dx, dy, yazi, o) {
    o = o || {};
    const p = A.P(x, y), tx = p[0] + dx, ty = p[1] + dy;
    const a = o.a || (dx < -6 ? 'end' : dx > 6 ? 'start' : 'middle');
    const ux = a === 'end' ? tx + 3 : a === 'start' ? tx - 3 : tx;
    const cizgi = Math.abs(dx) + Math.abs(dy) > 16 ? S.cizgi([ [p[0], p[1]], [ux, ty - 5] ], { renk: o.cizgi || 'muted', w: 1 }) : '';
    return cizgi + S.t(tx, ty, yazi, { a: a === 'start' ? undefined : a, c: o.c || 'k', renk: o.renk });
  }
  const nabiz = (S, x, y, r, t, renk) => {
    const u = (t % 1.6) / 1.6;
    return `<circle cx="${r1(x)}" cy="${r1(y)}" r="${r1(r + 14 * u)}" style="fill:none;stroke:${S.renk(renk || 'clin')};stroke-width:2;opacity:${r3(1 - u)}"/>`;
  };
  const igne = (S, A, from, to, renk) => {
    const a = A.P(from[0], from[1]), b = A.P(to[0], to[1]);
    return S.cizgi([ a, b ], { renk: 'paper', w: 5.5 }) + S.cizgi([ a, b ], { renk: renk || 'ink', w: 2.4 }) +
      `<circle cx="${r1(b[0])}" cy="${r1(b[1])}" r="2.6" style="fill:${S.renk(renk || 'ink')}"/>`;
  };
  // Kısmi yol: nokta dizisinin ilk u (0–1) kesri
  function kismi(pts, u) {
    if (u <= 0) return [ pts[0], pts[0] ];
    const seg = []; let L = 0;
    for (let i = 1; i < pts.length; i++) { const d = Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]); seg.push(d); L += d; }
    let s = Math.min(u, 1) * L; const out = [ pts[0] ];
    for (let i = 0; i < seg.length; i++) {
      if (s >= seg[i]) { out.push(pts[i + 1]); s -= seg[i]; continue; }
      const k = s / seg[i]; out.push([ pts[i][0] + (pts[i + 1][0] - pts[i][0]) * k, pts[i][1] + (pts[i + 1][1] - pts[i][1]) * k ]); break;
    }
    return out;
  }

  /* ---------- 1) Siyatik sinirin seyri ve blok düzeyleri (arkadan, sağ alt ekstremite) ---------- */
  VIZ.kl23f_duzey = el => SEKIL.sahne(el, {
    baslik: 'Trayecto del nervio ciático y niveles de bloqueo', vb: [640, 400], vbDar: [360, 540], hareket: true, sure: 3.2,
    secenek: { id: 'dal', ad: 'Campo quirúrgico', liste: KL23F_YOLLAR.duzey.map((s, i) => ({ d: String(i), ad: s.ad })) },
    ciz: (S, t, p) => {
      const sec = +p.dal, D = DZ_DUZ[sec];
      const A = alan(S, { w: 262, h: 666 }, S.dar ? { x: 4, y: 22, w: 262, h: 512, ox: 4 } : { x: 0, y: 6, w: 640, h: 388, ox: 236 });
      let g = yol(S, DZ.femur, 'chip', 'muted', 1.4) + yol(S, DZ.tibia, 'chip', 'muted', 1.4) + yol(S, DZ.fibula, 'chip', 'muted', 1.4) +
        yol(S, DZ.topuk, 'chip', 'muted', 1.4) + yol(S, DZ.kalca, 'chip', 'muted', 1.4) + yol(S, DZ.sakrum, 'chip', 'muted', 1.4);
      [ [34,66], [36,92], [36,118], [32,142] ].forEach(q => { g += elips(S, q[0], q[1], 5, 4, 'paper', 'muted', 1); });
      // Sinirler: sarı = bloke değil, turuncu = blok alanı
      const blokKok = sec === 0;
      DZ_KOK.forEach(k => { g += sinir(S, k, blokKok ? 'clin' : 'warn', 3.5); });
      g += sinir(S, DZ_SAF, sec === 2 ? 'clin' : 'muted', sec === 2 ? 4.5 : 2.5, sec === 2 ? '' : ';stroke-dasharray:5 5');
      g += sinir(S, DZ_PFK, sec === 2 ? 'warn' : 'clin', 2.6, sec === 1 ? ';stroke-dasharray:6 4' : '');
      g += sinir(S, DZ_SIY, 'warn', 6) + sinir(S, DZ_TIB, 'warn', 5) + sinir(S, DZ_PER, 'warn', 4.5);
      g += sinir(S, DZ_SIY.slice(D.i), 'clin', 6) + sinir(S, DZ_TIB, 'clin', 5) + sinir(S, DZ_PER, 'clin', 4.5);
      let s = A.g(g);
      // Enjeksiyon düzeyleri
      DZ_DUZ.forEach((d, j) => {
        const q = A.P(d.x, d.y);
        s += S.daire(q[0], q[1], j === sec ? 7 : 5, { dolgu: j === sec ? 'clin' : 'paper', renk: j === sec ? 'clin' : 'muted', w: 2 });
      });
      s += nabiz(S, ...A.P(D.x, D.y), 7, t, 'clin');
      // Etiketler
      const sagX = A.P(262, 0)[0] + 10;
      const sag = (x, y, yazi, o) => etiket(S, A, x, y, sagX - A.P(x, y)[0], 5, yazi, { a: 'start', ...o });
      if (S.dar) {
        DZ_DUZ.forEach((d, j) => { s += sag(d.x, d.y, d.ad, { c: j === sec ? 'b' : 'k m', renk: j === sec ? 'clin' : undefined }); });
      } else {
        const solX = A.P(0, 0)[0] - 14;
        DZ_DUZ.forEach((d, j) => { s += etiket(S, A, d.x, d.y, solX - A.P(d.x, d.y)[0], 5, d.ad + ' bloqueo', { a: 'end', c: j === sec ? 'b' : 'k m', renk: j === sec ? 'clin' : undefined }); });
      }
      s += sag(52, 104, 'Plexo sacro') + sag(150, 262, S.dar ? 'NCFP' : 'Cutáneo femoral posterior') +
        sag(200, 300, 'Nervio ciático') + sag(248, 456, 'Peroneo común') + sag(196, 536, 'Tibial') +
        sag(176, 600, S.dar ? 'Safeno' : 'Safeno (rama femoral)', { renk: sec === 2 ? 'clin' : undefined });
      // Lejant
      const lx = S.dar ? 8 : 432, ly = S.dar ? 12 : 22;
      s += S.cizgi([ [lx, ly], [lx + 22, ly] ], { renk: 'clin', w: 5 }) + S.t(lx + 28, ly + 5, 'Zona bloqueada', { c: 'k' }) +
        S.cizgi([ [lx + 118, ly], [lx + 140, ly] ], { renk: 'warn', w: 5 }) + S.t(lx + 146, ly + 5, 'Se preserva', { c: 'k' });
      if (sec === 1) s += S.t(S.dar ? 8 : 420, S.dar ? 532 : 380, S.dar ? 'A trazos: NCFP variable' : 'Línea discontinua: el NCFP se bloquea de forma variable', { c: 'k m' });
      return s;
    },
    metin: p => KL23F_YOLLAR.duzey[+p.dal].metin
  });
  const DZ = {
    sakrum: 'M8 30 C26 26 44 34 52 50 C58 80 56 120 46 150 C40 168 30 178 18 182 C12 150 8 90 8 30 Z',
    kalca: 'M54 44 C80 6 176 -2 222 30 C240 46 236 82 214 104 C196 122 184 136 190 158 C196 182 190 214 170 230 C152 244 126 240 116 222 C108 206 118 190 110 174 C100 160 84 164 70 152 C56 138 50 92 54 44 Z',
    femur: 'M168 138 C180 128 198 134 206 146 L222 150 C238 152 244 172 236 188 L226 200 C222 260 218 330 220 392 C234 398 242 412 238 428 C230 440 214 440 206 432 C198 440 182 440 172 430 C164 416 170 400 186 394 C192 330 194 262 196 204 C186 190 174 176 166 164 C160 154 160 144 168 138 Z',
    tibia: 'M176 452 C190 444 222 444 234 452 L228 472 C220 520 216 570 214 604 C214 620 200 628 188 622 C178 618 176 606 184 596 C190 560 192 510 186 472 Z',
    fibula: 'M240 452 C250 448 258 456 254 466 C248 520 248 570 252 616 C254 630 240 634 236 622 C238 570 242 520 242 468 Z',
    topuk: 'M192 634 C204 626 238 628 246 640 C250 654 234 662 216 662 C198 662 186 650 192 634 Z'
  };
  const DZ_KOK = [ [ [62,22], [80,92], [96,160] ], [ [40,66], [72,124], [96,162] ], [ [42,92], [74,140], [96,163] ], [ [42,118], [78,152], [96,164] ], [ [38,142], [96,166] ] ];
  const DZ_SIY = [ [96,164], [128,178], [160,196], [184,216], [196,252], [200,300], [202,345], [204,380] ];
  const DZ_TIB = [ [204,380], [205,420], [203,462], [198,520], [190,570], [180,604], [170,628] ];
  const DZ_PER = [ [204,380], [222,404], [238,430], [250,456], [246,480] ];
  const DZ_PFK = [ [92,170], [118,194], [148,222], [164,262], [170,312], [176,360], [182,404] ];
  const DZ_SAF = [ [178,404], [172,452], [176,520], [176,580], [172,628] ];
  const DZ_DUZ = [ { ad: 'Parasacro', x: 96, y: 164, i: 0 }, { ad: 'Subglúteo', x: 184, y: 216, i: 3 }, { ad: 'Poplíteo', x: 202, y: 345, i: 6 } ];

  /* ---------- 2) Parasakral blok: yüzey çizgisi, 6 cm giriş, ≈7 cm derinlik ---------- */
  VIZ.kl23f_parasakral = el => SEKIL.adim(el, {
    baslik: 'Bloqueo parasacro: línea de superficie, entrada y profundidad', vb: [640, 322], vbDar: [360, 604], hareket: true, oto: false,
    ortak: (S, i, t) => psCiz(S, i, t),
    adimlar: [
      { ad: 'Línea cutánea', metin: 'El paciente se coloca en decúbito lateral con el lado quirúrgico arriba; se traza la línea vertical que une la espina ilíaca posterosuperior (EIPS) con la tuberosidad isquiática. [[K7 s. 1929–1930]]' },
      { ad: 'Punción a 6 cm', metin: 'La aguja de estimulación larga entra sobre esta línea, 6 cm por debajo de la EIPS, en el plano parasagital y perpendicular al eje del cuerpo. [[K7 s. 1930]]' },
      { ad: 'Respuesta a ≈7 cm', metin: 'La aguja se avanza hasta obtener respuesta motora en la pierna o el pie; la respuesta suele aparecer a unos 7 cm de profundidad. Se requiere cuidado por la posible lesión de órganos pélvicos. [[K7 s. 1930]]' }
    ]
  });
  const PS = {
    sakrum: 'M122 58 C134 50 166 50 178 58 C184 108 176 160 160 196 L150 216 L140 196 C124 160 116 108 122 58 Z',
    kalca: 'M180 62 C200 20 268 14 292 46 C302 64 296 96 278 114 C262 130 252 146 256 168 C260 190 254 222 234 236 C216 248 196 242 190 226 C184 210 192 196 186 182 C180 168 176 150 174 130 C174 104 176 80 180 62 Z',
    femur: 'M246 160 C256 148 280 150 288 166 L298 172 C310 180 310 200 300 210 L292 214 L290 270 L266 270 L268 214 C258 200 250 184 246 172 Z'
  };
  const PS_SIPS = [184, 72], PS_IT = [222, 242];
  const PS_GIR = [PS_SIPS[0] + 0.44 * (PS_IT[0] - PS_SIPS[0]), PS_SIPS[1] + 0.44 * (PS_IT[1] - PS_SIPS[1])];
  function psCiz(S, i, t) {
    const K1 = S.dar ? { x: 8, y: 26, w: 344, h: 262 } : { x: 6, y: 28, w: 304, h: 286 };
    const K2 = S.dar ? { x: 8, y: 330, w: 344, h: 268 } : { x: 330, y: 28, w: 304, h: 286 };
    const A = alan(S, { w: 300, h: 272 }, K1);
    let g = yol(S, PS.femur, 'chip', 'muted', 1.3) + `<g transform="translate(300 0) scale(-1 1)">${yol(S, PS.femur, 'chip', 'muted', 1.3) + yol(S, PS.kalca, 'chip', 'muted', 1.3)}</g>` +
      yol(S, PS.kalca, i === 0 ? 'accent-soft' : 'chip', i === 0 ? 'accent' : 'muted', 1.4) + yol(S, PS.sakrum, 'chip', 'muted', 1.3);
    let s = S.t(K1.x + K1.w / 2, K1.y - 10, 'Vista posterior · lado quirúrgico a la derecha', { a: 'middle', c: 'k m' }) + A.g(g);
    const a = A.P(...PS_SIPS), b = A.P(...PS_IT), c = A.P(...PS_GIR);
    s += S.cizgi([ a, b ], { renk: 'accent', w: 2.2, kesik: true });
    s += S.daire(a[0], a[1], 5, { dolgu: 'accent', renk: 'accent', w: 1 }) + S.daire(b[0], b[1], 5, { dolgu: 'accent', renk: 'accent', w: 1 });
    s += etiket(S, A, ...PS_SIPS, S.dar ? 34 : 40, -18, 'EIPS', { c: 'b' }) + etiket(S, A, ...PS_IT, 30, 14, 'Tuberosidad isquiática', { c: 'k b' });
    if (i >= 1) {
      // 6 cm parantezi: çizginin solunda
      const n = [-(b[1] - a[1]), b[0] - a[0]], L = Math.hypot(...n), o = [n[0] / L * 16, n[1] / L * 16];
      s += S.ok([ [a[0] + o[0], a[1] + o[1]], [c[0] + o[0], c[1] + o[1]] ], { renk: 'clin', w: 1.6, cift: true }) +
        S.t(a[0] + o[0] * 2.6, (a[1] + c[1]) / 2 + 5, '6 cm', { a: 'end', c: 'b', renk: 'clin' });
      s += `<circle cx="${r1(c[0])}" cy="${r1(c[1])}" r="7" style="fill:${S.renk('clin')};stroke:${S.renk('paper')};stroke-width:2"/>`;
      s += etiket(S, A, ...PS_GIR, 46, 4, 'Entrada', { c: 'b', renk: 'clin' });
    }
    // Derinlik paneli (parasagittal)
    const B = alan(S, { w: 300, h: 272 }, K2);
    const cm = 24, cilt = 40, Y = d => cilt + d * cm;
    let h = `<rect x="20" y="${cilt}" width="270" height="${9.4 * cm}" rx="10" style="fill:${S.renk('bg')};stroke:${S.renk('line')}" vector-effect="non-scaling-stroke"/>` +
      yol(S, `M20 ${cilt} H290 V${cilt + 16} H20 Z`, 'warn-soft', 'none') +
      yol(S, `M20 ${cilt + 16} H290 V150 C230 158 90 158 20 150 Z`, 'crit-soft', 'none') +
      yol(S, 'M20 150 C90 158 230 158 290 150 V182 C230 188 90 188 20 182 Z', 'crit-soft', 'none', 1, ';opacity:.55') +
      elips(S, 150, Y(7), 92, 9, 'warn', 'ink', 1.2) +
      elips(S, 170, Y(8.7), 96, 14, 'basic-soft', 'basic', 1.2) +
      yol(S, `M20 ${cilt} H290`, 'none', 'ink', 2);
    for (let k = 0; k <= 9; k++) h += yol(S, `M30 ${Y(k)} H${k % 3 === 0 ? 44 : 38}`, 'none', 'muted', 1.2);
    h += yol(S, `M30 ${Y(0)} V${Y(9)}`, 'none', 'muted', 1.2) + yol(S, `M30 ${Y(7)} H250`, 'none', 'clin', 1.2, ';stroke-dasharray:4 4');
    s += S.t(K2.x + K2.w / 2, K2.y - 10, 'Trayecto parasagital · aguja perpendicular al eje del cuerpo', { a: 'middle', c: 'k m' }) + B.g(h);
    [0, 3, 6, 9].forEach(k => { const q = B.P(52, Y(k)); s += S.t(q[0], q[1] + 5, k + (k === 9 ? ' cm' : ''), { c: 'k m' }); });
    s += etiket(S, B, 250, Y(0.4), 0, 0, 'Piel', { a: 'middle', c: 'k' }) + etiket(S, B, 236, 104, 0, 0, 'Músculos glúteos', { a: 'middle', c: 'k' }) +
      etiket(S, B, 236, Y(7) + 5, 0, 0, 'Plexo sacro', { a: 'middle', c: 'k b' }) + etiket(S, B, 218, Y(8.7) + 5, 0, 0, 'Órganos pélvicos', { a: 'middle', c: 'k' });
    s += etiket(S, B, 30, Y(7), -8, 5, '≈7', { a: 'end', c: 'b', renk: 'clin' });
    if (i >= 1) {
      const d = i === 1 ? 0.25 : Math.min(7, Math.max(0.25, t * 2.6));
      s += igne(S, B, [150, cilt - 26], [150, Y(d)]);
      const hub = B.P(150, cilt - 26);
      s += `<rect x="${r1(hub[0] - 7)}" y="${r1(hub[1] - 16)}" width="14" height="16" rx="3" style="fill:${S.renk('clin-soft')};stroke:${S.renk('clin')};stroke-width:1.4"/>`;
      if (i === 2) {
        s += S.t(B.P(150, 0)[0] + 12, B.P(0, Y(d))[1] - 8, S.f(d).replace('.', ',') + ' cm', { c: 'b' });
        if (d >= 7) {
          s += nabiz(S, ...B.P(150, Y(7)), 8, t, 'clin');
          const q = B.P(150, Y(4.4));
          s += S.rozet(q[0] + (S.dar ? 70 : 76), q[1], 'Respuesta motora en pierna/pie', { dolgu: 'clin-soft', renk: 'clin' });
        }
      }
    }
    return s;
  }

  /* ---------- 3) Subgluteal ultrason kesiti (konveks prob) ---------- */
  VIZ.kl23f_subgluteal = el => SEKIL.adim(el, {
    baslik: 'Corte ecográfico en un bloqueo subglúteo', vb: [640, 330], vbDar: [360, 384], hareket: true, oto: false,
    ortak: (S, i, t) => sgCiz(S, i, t),
    adimlar: KL23F_YOLLAR.subgluteal.map(s => ({ ad: s.ad, metin: s.metin }))
  });
  const SG_AC = 28 * Math.PI / 180;
  const sgP = (r, a) => [180 + r * Math.sin(a), -90 + r * Math.cos(a)];
  const SG_SEKTOR = (() => {
    const a = sgP(130, SG_AC), b = sgP(130, -SG_AC), c = sgP(350, -SG_AC), d = sgP(350, SG_AC);
    return `M${r1(a[0])} ${r1(a[1])} A130 130 0 0 0 ${r1(b[0])} ${r1(b[1])} L${r1(c[0])} ${r1(c[1])} A350 350 0 0 1 ${r1(d[0])} ${r1(d[1])} Z`;
  })();
  const SG = {
    kas: 'M0 0 H360 V134 C290 128 230 144 180 146 C140 148 70 128 0 140 Z',
    fasya: 'M0 140 C70 128 140 148 180 146 C230 144 290 128 360 134',
    kf: 'M60 170 C120 162 240 162 300 172 L300 206 C240 198 120 198 60 206 Z',
    bt: 'M0 178 C30 162 70 166 92 186 C102 198 100 214 92 226',
    it: 'M360 188 C330 172 292 176 272 196 C264 206 264 222 270 232',
    sinir: 'M160 150 C174 146 198 146 210 150 C206 162 196 172 186 177 C176 171 164 160 160 150 Z'
  };
  function sgCiz(S, i, t) {
    const A = alan(S, { x0: 0, y0: -16, w: 360, h: 282 }, S.dar ? { x: 4, y: 30, w: 352, h: 346 } : { x: 4, y: 26, w: 632, h: 300 });
    const vurgu = (n) => (i === n ? 'accent' : 'ink');
    let g = `<clipPath id="kl23f-sg-kirp"><path d="${SG_SEKTOR}"/></clipPath>`;
    let ic = `<rect x="0" y="0" width="360" height="270" style="fill:${S.renk('chip')}"/>` +
      yol(S, SG.kas, 'crit-soft', 'none') + yol(S, 'M0 22 H360 V46 H0 Z', 'warn-soft', 'none', 1, ';opacity:.7');
    for (let k = 0; k < 6; k++) ic += yol(S, `M${10 + k * 60} ${70 + (k % 2) * 10} l46 ${18 - (k % 3) * 6}`, 'none', 'muted', 1, ';opacity:.35');
    ic += yol(S, SG.kf, 'crit-soft', i === 1 ? 'accent' : 'none', 1.2, ';opacity:.85');
    ic += yol(S, SG.bt + ' L92 270 L0 270 Z', 'line', 'none') + yol(S, SG.it + ' L270 270 L360 270 Z', 'line', 'none');
    ic += yol(S, SG.bt, 'none', vurgu(0), i === 0 ? 4.5 : 3.5) + yol(S, SG.it, 'none', vurgu(0), i === 0 ? 4.5 : 3.5);
    // Lokal anestezik yayılımı (3. adım)
    const u = i === 2 ? cl(t / 2.2, 0, 1) : 0, sY = i === 2 ? cl((t - 2.2) / 2, 0, 1) : 0;
    if (sY > 0) ic += elips(S, 186, 160, 16 + 22 * sY, 12 + 14 * sY, 'clin-soft', 'clin', 1.4, ';opacity:.9');
    ic += yol(S, SG.fasya, 'none', i === 1 ? 'accent' : 'ink', i === 1 ? 3.2 : 2);
    ic += yol(S, SG.sinir, 'warn', i === 1 ? 'accent' : 'ink', i === 1 ? 2.4 : 1.4);
    [ [176,153], [188,152], [198,154], [186,163] ].forEach(q => { ic += elips(S, q[0], q[1], 4, 3.4, 'warn-soft', 'none'); });
    ic += elips(S, 228, 138, 7, 5, 'warn', 'ink', 1.1) + elips(S, 248, 138, 5.5, 5.5, 'crit-soft', 'crit', 1.6) + elips(S, 261, 136, 6.5, 5, 'basic-soft', 'basic', 1.4);
    g += `<g clip-path="url(#kl23f-sg-kirp)">${ic}</g>` + yol(S, SG_SEKTOR, 'none', 'muted', 1.4);
    // Konveks prob
    const pa = sgP(130, SG_AC), pb = sgP(130, -SG_AC);
    g += yol(S, `M${r1(pa[0])} ${r1(pa[1])} A130 130 0 0 0 ${r1(pb[0])} ${r1(pb[1])} L232 -12 L128 -12 Z`, 'paper', 'ink', 1.6);
    let s = A.g(g);
    s += S.t(A.P(0, 0)[0] + (S.dar ? 4 : 30), 18, 'Lateral', { c: 'k m' }) + S.t(A.P(360, 0)[0] - (S.dar ? 4 : 30), 18, 'Medial', { a: 'end', c: 'k m' });
    if (i === 0) {
      s += S.cizgi([ A.P(180, 40), A.P(180, 250) ], { renk: 'accent', w: 1.4, kesik: true }) + etiket(S, A, 180, 252, 0, 6, 'punto medio', { a: 'middle', c: 'k b', renk: 'accent' });
      s += etiket(S, A, 50, 172, 0, -14, 'Trocánter mayor', { a: 'middle', c: 'b' }) + etiket(S, A, 316, 180, 0, -14, S.dar ? 'Tub. isquiática' : 'Tuberosidad isquiática', { a: 'middle', c: 'b' });
    } else {
      s += etiket(S, A, 180, 100, 0, 0, 'Glúteo mayor', { a: 'middle', c: 'k' }) + etiket(S, A, 180, 186, 0, 0, 'Cuadrado femoral', { a: 'middle', c: 'k' });
      s += etiket(S, A, 50, 200, 0, 0, S.dar ? 'BT' : 'Troc. mayor', { a: 'middle', c: 'k m' }) + etiket(S, A, 316, 210, 0, 0, S.dar ? 'TI' : 'Tub. isquiática', { a: 'middle', c: 'k m' });
    }
    if (i === 1) {
      s += etiket(S, A, 120, 140, S.dar ? -20 : -40, -40, 'Fascia profunda', { c: 'b', renk: 'accent' }) +
        etiket(S, A, 186, 168, S.dar ? -60 : -100, 46, 'Nervio ciático (triangular)', { c: 'b' }) +
        etiket(S, A, 228, 136, S.dar ? 10 : 30, -44, 'NCFP', { c: 'k b' }) + etiket(S, A, 254, 140, S.dar ? 28 : 70, -10, S.dar ? 'a. / v.' : 'a. / v. glútea inf.', { c: 'k' });
    }
    if (i === 2) {
      const tip = [-6 + 160 * u, 28 + 118 * u];
      s += igne(S, A, [-14, 22], tip);
      s += etiket(S, A, -10, 24, 0, -12, 'Aguja', { a: 'start', c: 'k b' });
      if (sY > 0.3) s += etiket(S, A, 220, 172, S.dar ? 10 : 40, 40, 'Anestésico local', { c: 'b', renk: 'clin' });
    }
    return s;
  }

  /* ---------- 4) Popliteal ultrason kesiti ve yayılım hedefleri ---------- */
  VIZ.kl23f_popliteal = el => SEKIL.sahne(el, {
    baslik: 'Distribución del anestésico local en el bloqueo poplíteo', vb: [640, 360], vbDar: [360, 330], hareket: true, sure: 7, dongu: false,
    secenek: { id: 'amac', ad: 'Objetivo de la inyección', liste: KL23F_YOLLAR.popliteal.map((s, i) => ({ ad: s.ad, d: String(i) })) },
    ciz: (S, t, p) => {
      const sec = +p.amac;
      const A = alan(S, { x0: 0, y0: -14, w: 380, h: 284 }, S.dar ? { x: 4, y: 10, w: 352, h: 316 } : { x: 4, y: 6, w: 632, h: 348 });
      const Y = c => PP.ust + c * PP.cm;
      let g = `<rect x="20" y="20" width="320" height="236" style="fill:${S.renk('chip')};stroke:${S.renk('line')}" vector-effect="non-scaling-stroke"/>` +
        yol(S, 'M20 20 H340 V40 H20 Z', 'warn-soft', 'none', 1, ';opacity:.7') +
        yol(S, 'M20 40 L118 40 C130 74 126 116 108 146 C84 160 44 160 20 150 Z', 'crit-soft', 'muted', 1.2) +
        elips(S, 296, 62, 24, 16, 'crit-soft', 'muted', 1.2) + elips(S, 284, 116, 34, 26, 'crit-soft', 'muted', 1.2) +
        yol(S, 'M40 236 C120 210 240 210 330 232 L330 256 L40 256 Z', 'line', 'none') + yol(S, 'M40 236 C120 210 240 210 330 232', 'none', 'ink', 3.5);
      // yayılım fazları
      let derin = 0, yuzey = 0, halka = 0, kilif = 0, uc;
      const D = [150, 142], Yz = [150, 72], Ic = [150, 107], G = [10, 10];
      const yaklas = (hedef, u) => [G[0] + (hedef[0] - G[0]) * u, G[1] + (hedef[1] - G[1]) * u];
      if (sec === 0) {
        if (t < 1.5) uc = yaklas(D, t / 1.5);
        else if (t < 3) { uc = D; derin = (t - 1.5) / 1.5; }
        else if (t < 4.5) { derin = 1; const u = (t - 3) / 1.5; uc = [D[0] + (Yz[0] - D[0]) * u, D[1] + (Yz[1] - D[1]) * u]; }
        else if (t < 6) { derin = 1; uc = Yz; yuzey = (t - 4.5) / 1.5; }
        else { derin = yuzey = 1; uc = Yz; halka = cl(t - 6, 0, 1); }
      } else if (sec === 1) {
        uc = t < 1.5 ? yaklas(D, t / 1.5) : D; derin = cl((t - 1.5) / 2, 0, 1);
      } else {
        uc = t < 1.8 ? yaklas(Ic, t / 1.8) : Ic; kilif = cl((t - 1.8) / 2.2, 0, 1);
      }
      if (halka > 0) g += elips(S, 150, 107, 46 + 12 * halka, 30 + 12 * halka, 'clin-soft', 'clin', 1.2, `;opacity:${r3(halka)}`);
      if (derin > 0) g += elips(S, 150, 142, 16 + 28 * derin, 5 + 8 * derin, 'clin-soft', 'clin', 1.2);
      if (yuzey > 0) g += elips(S, 150, 72, 16 + 28 * yuzey, 5 + 8 * yuzey, 'clin-soft', 'clin', 1.2);
      g += elips(S, 150, 107, 44, 28, kilif > 0 ? 'clin-soft' : 'none', sec === 2 ? 'accent' : 'muted', 1.6, `;stroke-dasharray:5 4${kilif > 0 ? ';fill-opacity:' + r3(kilif) : ''}`);
      g += elips(S, 166, 110, 15 - 1.5 * kilif, 15 - 1.5 * kilif, 'warn', 'ink', 1.2) + elips(S, 132 - 3 * kilif, 103, 11 - kilif, 11 - kilif, 'warn', 'ink', 1.2);
      [ [161,105], [171,106], [165,116], [129,101], [135,107] ].forEach(q => { g += elips(S, q[0], q[1], 3.4, 3, 'warn-soft', 'none'); });
      const ar = 10 + 1.6 * Math.sin(t * 7.5);
      g += elips(S, 204, 150, 15, 11, 'basic-soft', 'basic', 1.6) + S.daire(238, 162, ar, { dolgu: 'crit-soft', renk: 'crit', w: 2 });
      // derinlik cetveli
      for (let c = 0; c <= 6; c++) g += yol(S, `M340 ${Y(c)} H${c % 2 === 0 ? 352 : 347}`, 'none', 'muted', 1.2);
      g += yol(S, `M358 ${Y(2)} V${Y(6)}`, 'none', 'accent', 2.5);
      // lineer prob
      g += yol(S, 'M40 20 H320 V4 C300 -10 60 -10 40 4 Z', 'paper', 'ink', 1.6);
      let s = A.g(g);
      s += igne(S, A, G, uc, 'ink');
      const kisa = S.dar;
      s += etiket(S, A, 66, 104, 0, 4, kisa ? 'Bíceps' : 'Bíceps femoral', { a: 'middle', c: 'k' }) +
        etiket(S, A, 296, 64, 0, 4, kisa ? 'Semitend.' : 'Semitendinoso', { a: 'middle', c: 'k' }) +
        etiket(S, A, 284, 122, 0, 4, kisa ? 'Semimemb.' : 'Semimembranoso', { a: 'middle', c: 'k' }) +
        etiket(S, A, 166, 110, 0, 5, 'T', { a: 'middle', c: 'b' }) + etiket(S, A, 132 - 3 * kilif, 103, 0, 5, 'P', { a: 'middle', c: 'b' }) +
        etiket(S, A, 204, 150, 0, 5, 'V', { a: 'middle', c: 'b', renk: 'basic' }) + etiket(S, A, 238, 162, 0, 5, 'A', { a: 'middle', c: 'b', renk: 'crit' }) +
        etiket(S, A, 186, 236, 0, 0, 'Fémur', { a: 'middle', c: 'k' }) +
        etiket(S, A, 196, 90, kisa ? 2 : 18, -14, kisa ? 'Vaina' : 'Vaina paraneural', { c: 'k', renk: sec === 2 ? 'accent' : undefined });
      const cet = A.P(352, Y(4));
      s += S.t(cet[0] + 8, cet[1] + 5, '2–6 cm', { c: 'k b', renk: 'accent', r: 90, a: 'middle' });
      s += S.t(A.P(26, 0)[0], A.P(0, 204)[1], 'Lateral', { c: 'k m' }) + S.t(A.P(334, 0)[0], A.P(0, 204)[1], 'Medial', { a: 'end', c: 'k m' });
      if (sec === 2 && kilif > 0.5) s += etiket(S, A, 166, 110, kisa ? 30 : 70, -66, 'No dentro del fascículo', { c: 'b', renk: 'crit' });
      if (sec === 1 && derin > 0.8) s += etiket(S, A, 150, 148, kisa ? -40 : -70, 26, 'Inyección única (profunda)', { c: 'b', renk: 'clin' });
      if (sec === 0 && halka > 0.5) s += etiket(S, A, 104, 120, kisa ? -10 : -40, 34, 'Difusión circunferencial', { c: 'b', renk: 'clin' });
      return s;
    },
    metin: p => KL23F_YOLLAR.popliteal[+p.amac].metin
  });
  const PP = { cm: 36, ust: 20 };

  /* ---------- 5) Ayak bileği enine kesiti: beş sinir, giriş yolları ---------- */
  VIZ.kl23f_bilek = el => SEKIL.sahne(el, {
    baslik: 'Corte transversal del tobillo: cinco nervios y vías de entrada', vb: [640, 360], vbDar: [360, 430], hareket: true, sure: 4, dongu: false,
    secenek: { id: 'sn', ad: 'Nervio', liste: BL_SIRA.map((k, i) => ({ d: String(i), ad: KL23F_YOLLAR.bilek[i].ad })).concat([{ d: '5', ad: 'Los cinco juntos' }]) },
    ciz: (S, t, p) => {
      const sec = +p.sn, hepsi = sec === 5, sk = BL_SIRA[sec];
      const A = alan(S, { x0: 50, y0: 20, w: 266, h: 280 }, S.dar ? { x: 26, y: 50, w: 308, h: 330 } : { x: 160, y: 30, w: 320, h: 324 });
      let g = yol(S, BL.deri, 'warn-soft', 'muted', 1.6, ';fill-opacity:.55') + yol(S, BL.tibia, 'chip', 'ink', 1.5) + yol(S, BL.fibula, 'chip', 'ink', 1.5);
      // tendonlar (TA, EHL, EDL önde; TP, FDL, FHL arkada; Aşil)
      [ [120,56,9,6], [154,50,7,5.5], [208,52,9,5.5], [96,188,6,5], [108,202,5,4.5], [150,230,6,5] ].forEach(q => { g += elips(S, q[0], q[1], q[2], q[3], 'paper', 'muted', 1.2); });
      g += elips(S, 180, 268, 24, 12, 'paper', 'muted', 1.3);
      g += yol(S, BL.eRet, 'none', 'muted', 1.4, ';stroke-dasharray:5 3') + yol(S, BL.fRet, 'none', sk === 'tib' || hepsi ? 'accent' : 'muted', 1.6, ';stroke-dasharray:5 3');
      // damarlar
      g += elips(S, 178, 52, 5, 5, 'crit-soft', 'crit', 1.6) + elips(S, 122, 210, 5.5, 5.5, 'crit-soft', 'crit', 1.6) +
        elips(S, 88, 80, 6, 5, 'basic-soft', 'basic', 1.3) + elips(S, 246, 228, 5, 4, 'basic-soft', 'basic', 1.3);
      // yayılım
      const u = hepsi ? 1 : cl((t - 1.2) / 2.2, 0, 1);
      (hepsi ? BL_SIRA : [sk]).forEach(k => { if (u > 0) g += blKabarcik(S, k, u); });
      // sinirler
      BL_SIRA.forEach(k => { const q = BL_SINIR[k], on = hepsi || k === sk; g += elips(S, q[0], q[1], on ? 5.5 : 4.2, on ? 5.5 : 4.2, on ? 'warn' : 'warn-soft', on ? 'ink' : 'muted', on ? 1.6 : 1); });
      let s = A.g(g);
      // iğne
      if (!hepsi) {
        const Yl = BL_YOL[sk];
        let uc;
        if (sk === 'dp') {
          const inis = cl(t / 1.2, 0, 1), cik = cl((t - 1.2) / 2.2, 0, 1);
          uc = [186, 31 + 45 * inis - 30 * cik];
          if (inis >= 1 && cik < 0.25) s += S.rozet(...A.P(186, 96).map((v, j) => v + (j ? 4 : 0)), 'Contacto óseo', { dolgu: 'accent-soft', renk: 'accent' });
        } else {
          const q = S.boyunca(Yl, cl(t / 1.2, 0, 1) * 0.35 + 0.65 * u);
          uc = q;
        }
        const bas = sk === 'tib' ? [56, 236] : sk === 'sur' ? [290, 262] : [186, 6];
        s += igne(S, A, bas, uc);
        if (u > 0.6) { const q = A.P(...BL_SINIR[sk]); s += S.rozet(q[0] + (sk === 'saf' || sk === 'tib' ? -10 : 10), q[1] + (sk === 'dp' || sk === 'sp' ? -30 : 34), '5 mL', { dolgu: 'clin-soft', renk: 'clin' }); }
      } else {
        [ [186, 30, '1'], [82, 224, '2'], [262, 240, '3'] ].forEach(q => { const z = A.P(q[0], q[1]); s += S.rozet(z[0], z[1], q[2], { w: 24, dolgu: 'accent-soft', renk: 'accent' }); });
      }
      // etiketler
      s += etiket(S, A, 132, 122, 0, 0, S.dar ? 'Maléolo med.' : 'Maléolo medial', { a: 'middle', c: 'k b' }) +
        etiket(S, A, 266, 160, 0, 0, S.dar ? 'Lat. mall.' : 'Maléolo lateral', { a: 'middle', c: 'k b' }) +
        etiket(S, A, 180, 268, 0, 5, 'Aquiles', { a: 'middle', c: 'k' });
      s += S.t(8, 16, S.dar ? 'Anterior arriba · medial a la izquierda' : 'Corte a nivel de los maléolos · anterior arriba · medial a la izquierda', { c: 'k m' });
      const L = S.dar ? {
        dp: [-8, -44, 'end'], sp: [24, -30, 'start'], saf: [-4, -40, 'end'], tib: [-10, 46, 'end'], sur: [20, 44, 'start']
      } : {
        dp: [-40, -40, 'end'], sp: [80, -24, 'start'], saf: [-70, -10, 'end'], tib: [-80, 30, 'end'], sur: [80, 30, 'start']
      };
      BL_SIRA.forEach(k => {
        const on = hepsi || k === sk, q = BL_SINIR[k], l = L[k];
        if (on) s += etiket(S, A, q[0], q[1], l[0], l[1], BL_AD[k], { a: l[2], c: 'b' });
      });
      if (sk === 'dp') s += etiket(S, A, 178, 52, S.dar ? -64 : -110, S.dar ? -14 : -4, S.dar ? 'a. pedia' : 'a. dorsal del pie', { c: 'k', renk: 'crit', a: 'end' }) +
        etiket(S, A, 154, 50, S.dar ? -40 : -86, 30, 'EHL', { c: 'k', a: 'end' }) + etiket(S, A, 208, 52, S.dar ? 40 : 80, 18, 'EDL', { c: 'k', a: 'start' });
      if (sk === 'sp') s += etiket(S, A, 230, 44, S.dar ? 30 : 70, 24, S.dar ? 'Retín. extensor' : 'Retináculo extensor', { c: 'k', a: 'start' });
      if (sk === 'tib') s += etiket(S, A, 122, 210, S.dar ? 54 : 110, -26, S.dar ? 'a. tibial post.' : 'a. tibial posterior', { c: 'k', renk: 'crit', a: 'start' }) +
        etiket(S, A, 150, 238, S.dar ? 40 : 90, 30, S.dar ? 'Retín. flexor' : 'Retináculo flexor', { c: 'k', renk: 'accent', a: 'start' });
      return s;
    },
    metin: p => +p.sn === 5
      ? 'Para anestesiar todo el pie hay que bloquear los cinco nervios. Desde la entrada anterior única se alcanzan los nervios peroneo profundo, peroneo superficial y safeno (1); para el tibial (2) y el sural (3) se hace una entrada más para cada uno. [[K7 s. 1938–1939]]'
      : KL23F_YOLLAR.bilek[+p.sn].metin
  });
  const BL = {
    deri: 'M60 120 C60 60 120 30 180 30 C250 30 300 60 304 120 C306 170 290 210 260 236 C236 258 214 286 180 290 C146 286 124 258 100 236 C70 210 58 170 60 120 Z',
    tibia: 'M74 120 C74 92 100 72 140 70 C176 70 200 86 204 112 C206 140 190 160 160 166 C134 170 112 168 98 176 C84 184 70 160 74 120 Z',
    fibula: 'M250 128 C266 120 290 132 290 156 C290 182 272 196 256 190 C242 184 236 160 240 144 C242 136 246 130 250 128 Z',
    eRet: 'M104 44 C140 36 210 36 244 46',
    fRet: 'M86 182 C90 214 120 236 158 240'
  };
  const BL_SINIR = { dp: [188, 58], sp: [226, 40], saf: [80, 92], tib: [134, 222], sur: [236, 238] };
  const BL_YOL = {
    dp: [ [186, 31], [186, 76] ],
    sp: [ [186, 36], [228, 40], [258, 56], [284, 84], [294, 110] ],
    saf: [ [186, 36], [144, 38], [110, 58], [84, 76], [74, 96] ],
    tib: [ [72, 230], [126, 221] ],
    sur: [ [274, 252], [242, 238] ]
  };
  const BL_SIRA = ['dp', 'sp', 'saf', 'tib', 'sur'];
  const BL_AD = { dp: 'Peroneo profundo', sp: 'Peroneo superficial', saf: 'Safeno', tib: 'Tibial', sur: 'Sural' };
  function blKabarcik(S, k, u) {
    const Yl = BL_YOL[k];
    if (k === 'dp') return elips(S, 186, 60, 6 + 6 * u, 4 + 14 * u, 'clin-soft', 'clin', 1.2, `;opacity:${r3(0.4 + 0.6 * u)}`);
    if (k === 'tib') return elips(S, 128, 218, 8 + 10 * u, 6 + 8 * u, 'clin-soft', 'clin', 1.2);
    if (k === 'sur') return elips(S, 240, 236, 7 + 10 * u, 5 + 7 * u, 'clin-soft', 'clin', 1.2);
    return yol(S, yumusak(kismi(Yl, u)), 'none', 'clin-soft', 12) + yol(S, yumusak(kismi(Yl, u)), 'none', 'clin', 1.2, ';stroke-dasharray:3 4');
  }

  /* ---------- 6) PENG: önden sağ kalça — kapsül, iliopsoas, femoral ve obturator eklem dalları ---------- */
  VIZ.kl23f_peng = el => SEKIL.sahne(el, {
    baslik: 'Bloqueo PENG: cápsula anterior de la cadera y ramas articulares', vb: [640, 362], vbDar: [360, 470], hareket: true, sure: 4, dongu: false,
    secenek: { id: 'g', ad: 'Vista', liste: KL23F_YOLLAR.peng.map((s, i) => ({ d: String(i), ad: s.ad })) },
    ciz: (S, t, p) => {
      const sec = +p.g, dar = S.dar;
      const A = alan(S, { x0: 10, y0: 0, w: 310, h: 350 }, dar ? { x: 4, y: 76, w: 352, h: 384 } : { x: 150, y: 6, w: 340, h: 350 });
      const u = sec === 1 ? 1 : cl(t / 2.4, 0, 1), dal = u > 0.6;
      // Kemikler: hemipelvis (obturator foramen boşluklu) + proksimal femur
      let g = `<path d="${PG.pelvis}" fill-rule="evenodd" style="fill:${S.renk('chip')};stroke:${S.renk('muted')};stroke-width:1.4" vector-effect="non-scaling-stroke" stroke-linejoin="round"/>` +
        yol(S, PG.fossa, 'none', 'muted', 1, ';opacity:.45') +
        yol(S, PG.femur, 'paper', 'muted', 1.4) + yol(S, PG.trokanter, 'none', 'muted', 1, ';opacity:.6') +
        elips(S, 112, 196, 28, 28, 'paper', 'muted', 1.4) + yol(S, PG.rim, 'none', 'muted', 3);
      // Ön kapsül ve fasyal düzlemde yayılım (iliopsoasın derininde)
      g += yol(S, PG.kapsul, 'accent-soft', 'accent', 1.6, ';fill-opacity:.5;stroke-dasharray:5 4');
      g += elips(S, 160, 192, 12 + 30 * u, 8 + 20 * u, 'clin-soft', 'clin', 1.2, `;opacity:${r3(0.25 + 0.7 * u)}`);
      g += yol(S, PG.psoas, 'crit-soft', 'crit', 1, ';fill-opacity:.35;stroke-opacity:.45');
      // Sinirler: obturator pelvis içinde kemiğin arkasında (kesik), kanaldan çıkınca önde
      g += sinir(S, PG_OB_IC, 'warn', 4, ';stroke-dasharray:6 5;opacity:.8') + sinir(S, PG_OB_ON, sec === 1 ? 'muted' : 'warn', 3.4) + sinir(S, PG_OB_ARK, sec === 1 ? 'muted' : 'warn', 3);
      g += sinir(S, PG_FN, 'warn', 5);
      PG_FM.forEach(m => { g += sinir(S, m, sec === 1 ? 'muted' : 'warn', 3, sec === 1 ? ';stroke-dasharray:5 4' : ''); });
      PG_FA.forEach(a => { g += sinir(S, a, dal ? 'clin' : 'warn', 2.6); });
      g += sinir(S, PG_OA, dal ? 'clin' : 'warn', 2.6);
      let s = A.g(g);
      if (dal && sec === 0) s += nabiz(S, ...A.P(160, 192), 10, t, 'clin');
      // Etiketler: geniş ekranda sağ/sol sütun, dar ekranda çizim üzerinde kısa adlar
      const sagX = A.P(320, 0)[0] + 10, solX = A.P(10, 0)[0] - 12;
      const sag = (x, y, yazi, o) => etiket(S, A, x, y, sagX - A.P(x, y)[0], o && o.dy || 5, yazi, { a: 'start', c: 'b', ...o });
      const sol = (x, y, yazi, o) => etiket(S, A, x, y, solX - A.P(x, y)[0], o && o.dy || 5, yazi, { a: 'end', c: 'b', ...o });
      const kapsulR = { renk: 'accent' }, dalR = { renk: dal ? 'clin' : undefined };
      if (dar) {
        s += etiket(S, A, 112, 200, 0, 0, 'Cabeza femoral', { a: 'middle', c: 'k' }) +
          etiket(S, A, 60, 236, -8, 40, 'Cápsula anterior', { a: 'middle', c: 'b', ...kapsulR }) +
          etiket(S, A, 147, 30, 40, -14, 'Nervio femoral', { a: 'start', c: 'b' }) +
          etiket(S, A, 226, 120, 6, -30, 'n. obturador', { a: 'start', c: 'b' }) +
          etiket(S, A, 120, 166, -30, -70, 'Ramas articulares', { a: 'end', c: 'b', ...dalR }) +
          etiket(S, A, 186, 236, 60, 60, 'Rama articular', { a: 'middle', c: 'b', ...dalR }) +
          etiket(S, A, 176, 90, 0, 0, 'Iliopsoas', { a: 'middle', c: 'k m' }) +
          etiket(S, A, 138, 330, -40, 6, sec === 1 ? 'Ramas motoras: pueden respetarse' : 'Ramas motoras', { a: 'end', c: 'k' });
        if (u > 0.5 && sec === 0) s += etiket(S, A, 176, 196, 70, 6, 'Plano fascial', { a: 'start', c: 'b', renk: 'clin' });
      } else {
        s += etiket(S, A, 112, 200, 0, 0, 'Cabeza femoral', { a: 'middle', c: 'k' }) +
          sol(60, 240, 'Cápsula ant. de cadera', kapsulR) +
          sol(122, 167, 'Ramas articulares femorales', dalR) +
          sol(42, 200, 'Trocánter mayor', { c: 'k m' }) +
          sol(98, 268, 'Trocánter menor', { c: 'k m' }) +
          sol(128, 318, sec === 1 ? 'Ramas motoras · posiblemente respetadas' : 'Ramas motoras femorales', { c: 'k', renk: sec === 1 ? 'muted' : undefined }) +
          sag(147, 40, 'Nervio femoral') + sag(222, 70, 'Nervio obturador (dentro de la pelvis)', { c: 'k' }) +
          sag(190, 60, 'Iliopsoas', { c: 'k m', dy: 34 }) +
          sag(178, 234, 'Rama articular del n. obturador', dalR) +
          sag(250, 262, 'Agujero obturador', { c: 'k m' }) +
          sag(304, 250, 'Sínfisis', { c: 'k m', dy: 34 });
        if (u > 0.5 && sec === 0) s += sag(176, 194, 'Plano fascial: distribución', { renk: 'clin' });
      }
      if (sec === 1) {
        const x = dar ? 180 : 76, y = dar ? 22 : 34;
        s += S.rozet(x, y, 'Evidencia: series de casos', { dolgu: 'warn-soft', renk: 'warn' }) + S.rozet(x, y + 32, 'Estudios clínicos en curso', { dolgu: 'paper', renk: 'muted' });
      }
      return s;
    },
    metin: p => KL23F_YOLLAR.peng[+p.g].metin
  });
  const PG = {
    pelvis: 'M46 118 C36 82 58 42 100 28 C142 14 196 22 222 44 C238 58 242 82 232 102 C214 128 192 160 180 182 C204 190 252 196 290 204 C304 208 312 222 308 238 L306 276 C296 288 270 286 252 292 C230 300 208 314 190 314 C168 316 154 300 158 282 C162 264 154 246 142 236 C120 238 92 236 78 226 C66 214 64 188 70 172 C74 160 64 150 58 146 C50 140 44 130 46 118 Z ' +
      'M208 226 C236 214 272 220 276 240 C280 262 254 276 226 276 C200 276 186 258 190 244 C192 234 198 228 208 226 Z',
    fossa: 'M62 104 C70 70 110 46 150 44 C186 44 214 60 222 84',
    femur: 'M94 176 C78 180 62 182 48 184 C34 184 26 198 30 214 C34 232 40 246 44 264 L52 345 L90 345 L92 292 C94 282 100 276 106 272 C114 268 114 258 106 254 C100 250 98 244 104 234 C112 224 122 218 130 214 Z',
    trokanter: 'M48 244 C70 248 92 252 104 252',
    rim: 'M84 184 C88 166 104 158 120 160 C134 162 142 170 146 180',
    kapsul: 'M84 168 C106 156 140 162 150 182 C158 204 146 232 122 254 C102 270 66 266 52 244 C42 226 52 194 84 168 Z',
    psoas: 'M152 0 C148 60 142 120 132 164 C122 200 104 236 94 262 C94 272 104 276 110 270 C134 244 164 214 182 180 C196 140 202 60 200 0 Z'
  };
  const PG_FN = [ [148,0], [147,60], [144,120], [141,170], [139,220], [137,254] ];
  const PG_FM = [ [ [137,254], [124,300], [112,345] ], [ [137,254], [136,345] ], [ [137,254], [150,300], [162,345] ] ];
  const PG_FA = [ [ [144,122], [130,144], [120,166] ], [ [141,178], [130,188], [122,198] ] ];
  const PG_OB_IC = [ [214,0], [222,60], [226,120], [222,180], [214,224] ];
  const PG_OB_ON = [ [214,224], [222,262], [238,302], [250,345] ];
  const PG_OB_ARK = [ [214,226], [206,280], [200,345] ];
  const PG_OA = [ [212,228], [186,236], [150,236] ];

  /* ---------- 7) Resimler: GPT Image + numaralı noktalar ---------- */
  VIZ.kl23f_yan = el => SEKIL.cizim(el, resimAyar(el, 'yan'));
  VIZ.kl23f_prob = el => SEKIL.cizim(el, resimAyar(el, 'prob'));
  VIZ.kl23f_ayak = el => SEKIL.cizim(el, resimAyar(el, 'ayak'));

  VIZ.kl23f_sims = el => SEKIL.cizim(el, {
    baslik: 'Posición de Sims, sonda convexa y entrada de la aguja en el bloqueo subglúteo',
    giris: 'Observe la colocación de la sonda convexa en el punto medio entre el trocánter mayor y la tuberosidad isquiática y la entrada lateral en plano. [[K7 s. 1930–1931]]',
    gorunumler: [{
      ad: 'Posición de Sims', resim: '../img/klinik/23f-sims.webp', en: 1024, boy: 765,
      noktalar: [
        { x: 465, y: 275, ad: '1. Trocánter mayor', metin: 'Es la referencia ósea lateral; la sonda convexa se coloca entre el trocánter mayor y la tuberosidad isquiática. [[K7 s. 1930–1931]]' },
        { x: 454, y: 389, ad: '2. Tuberosidad isquiática', metin: 'Es la referencia ósea medial; en el corte subglúteo el nervio ciático se busca entre los dos huesos. [[K7 s. 1930–1931]]' },
        { x: 512, y: 345, ad: '3. Sonda convexa (punto medio)', metin: 'La sonda curvilínea de campo amplio se coloca transversalmente en el punto medio entre los dos huesos; ambos deben verse en la misma imagen. [[K7 s. 1930–1931]]' },
        { x: 531, y: 294, ad: '4. Entrada de la aguja (lateral, en plano)', metin: 'La aguja entra justo lateral a la sonda, cerca del trocánter mayor; se avanza hasta ver la punta bajo el glúteo mayor, junto al nervio ciático. [[K7 s. 1932]]' },
        { x: 380, y: 325, ad: '5. Cadera que queda arriba (lado quirúrgico)', metin: 'El paciente se coloca en posición de Sims o en decúbito prono; el lado a intervenir queda arriba. [[K7 s. 1930]]' }
      ]
    }]
  });

  VIZ.kl23f_pengprob = el => SEKIL.cizim(el, {
    baslik: 'Bloqueo PENG: posición del paciente, referencias de superficie y sonda convexa',
    giris: 'Observe la posición esquemática del paciente para el bloqueo de plano fascial dirigido a la cápsula anterior de la cadera; el libro no especifica referencias de superficie ni el ángulo de la sonda. [[K7 s. 1939]]',
    gorunumler: [{
      ad: 'Vista anterior de la colocación de la sonda y la aguja', resim: '../img/klinik/23f-peng-prob.webp', en: 1024, boy: 765,
      noktalar: [
        { x: 330, y: 327, ad: '1. Espina ilíaca anterosuperior', metin: 'En el esquema del Atlas se muestra como referencia general de superficie; el libro no describe esta referencia para el PENG.' },
        { x: 558, y: 346, ad: '2. Tubérculo púbico', metin: 'En el esquema del Atlas se muestra como referencia general de superficie; el libro no describe esta referencia para el PENG.' },
        { x: 503, y: 333, ad: '3. Región inguinal (pulso femoral, medial)', metin: 'En el esquema del Atlas señala la región anterior de la cadera; el objetivo son las ramas articulares de los nervios femoral y obturador que van a la cápsula anterior. [[K7 s. 1939]]' },
        { x: 441, y: 322, ad: '4. Sonda (sobre la cápsula anterior de la cadera)', metin: 'La posición de la sonda sobre la cara anterior de la articulación de la cadera se muestra de forma esquemática; el libro no indica el tipo ni el ángulo de la sonda. El objetivo del bloqueo son las ramas que discurren por el plano fascial hacia la cápsula anterior. [[K7 s. 1939]]' },
        { x: 403, y: 378, ad: '5. Entrada de la aguja (lateral)', metin: 'El trayecto de la aguja es esquemático; el libro no describe su dirección. El objetivo es la analgesia de cadera sin bloqueo motor. [[K7 s. 1939–1940]]' }
      ]
    }]
  });
  function resimAyar(el, id) {
    const r = KL23F_RESIMLER[id];
    const giris = el.closest('.viz').querySelector('.viz-cap').innerHTML;
    return { baslik: r.ad, giris, gorunumler: [{ ad: r.ad, resim: r.resim, en: 1024, boy: r.boy, kirp: id === 'ayak' ? [92, 150, 852, 1220] : undefined, noktalar: r.noktalar }] };
  }
})();
