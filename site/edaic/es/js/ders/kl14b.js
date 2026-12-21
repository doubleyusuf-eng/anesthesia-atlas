(function () {
  'use strict';
  const VIZ = window.VIZ;
  const r1 = (v) => Math.round(v * 10) / 10;
  const M = { a: 'middle' };
  const MB = { a: 'middle', c: 'b' };
  const MK = { a: 'middle', c: 'k' };
  const MKM = { a: 'middle', c: 'k m' };

  /* ---------- ortak çizim parçaları ---------- */
  const yol = (S, d, dolgu, cizgi, w = 2, ek = '') =>
    `<path d="${d}" style="fill:${S.renk(dolgu)};stroke:${S.renk(cizgi)};stroke-width:${w};stroke-linejoin:round;stroke-linecap:round${ek}"/>`;
  const boru = (S, d, renk, w) => yol(S, d, 'none', renk, w) + yol(S, d, 'none', renk + '-soft', w - 4);
  const sol = (s, o) => `<g style="opacity:${o}">${s}</g>`;
  const kay = (x, y, s, k = 1) => `<g transform="translate(${r1(x)} ${r1(y)})${k !== 1 ? ` scale(${k})` : ''}">${s}</g>`;
  // Yerel koordinatlı pano: şekil ölçeklenir, yazı ölçeklenmez.
  const pano = (S, ox, oy, k = 1) => ({
    g: (s) => kay(ox, oy, s, k),
    t: (x, y, s, o) => S.t(ox + k * x, oy + k * y, s, o),
    x: (x) => ox + k * x, y: (y) => oy + k * y
  });
  // İki nokta arasında uçları kırpılmış düz ok yolu.
  const hat = (a, b, k1 = 0, k2 = 0) => {
    const L = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, ux = (b[0] - a[0]) / L, uy = (b[1] - a[1]) / L;
    return [ [a[0] + ux * k1, a[1] + uy * k1], [b[0] - ux * k2, b[1] - uy * k2] ];
  };

  // Tiroit bezi (önden ya da arkadan), iki lob + istmus.
  function tiroitD(cx, cy, s = 1) {
    const q = (x, y) => `${r1(cx + x * s)} ${r1(cy + y * s)}`;
    const lob = (m) => `M${q(6 * m, -6)} C${q(14 * m, -30)} ${q(22 * m, -52)} ${q(34 * m, -50)} C${q(48 * m, -48)} ${q(56 * m, -20)} ${q(54 * m, 6)} C${q(52 * m, 32)} ${q(36 * m, 44)} ${q(22 * m, 38)} C${q(12 * m, 34)} ${q(8 * m, 18)} ${q(6 * m, 10)} Z`;
    return lob(1) + lob(-1) + `M${q(-8, -6)} Q${q(0, -11)} ${q(8, -6)} L${q(8, 10)} Q${q(0, 15)} ${q(-8, 10)} Z`;
  }
  function trakea(S, cx, y1, y2, w = 15) {
    let s = yol(S, `M${cx - w} ${y1} V${y2} M${cx + w} ${y1} V${y2}`, 'none', 'muted', 1.6);
    for (let y = y1 + 6; y < y2; y += 11) s += yol(S, `M${cx - w} ${y} Q${cx} ${y + 5} ${cx + w} ${y}`, 'none', 'line', 3);
    return s;
  }
  function tiroit(S, cx, cy, s = 1, o = {}) {
    return trakea(S, cx, cy - 62 * s, cy + 62 * s, 14 * s) + yol(S, tiroitD(cx, cy, s), o.dolgu || 'clin-soft', o.renk || 'clin', 2);
  }
  // Arkadan görünümde dört paratiroit bezi; r: her bezin yarıçapı.
  function paratiroit(S, cx, cy, s, rr, o = {}) {
    const yer = [[-34, -26], [34, -26], [-34, 24], [34, 24]];
    return yer.map(([x, y], i) => {
      const r = Array.isArray(rr) ? rr[i] : rr;
      return `<ellipse cx="${r1(cx + x * s)}" cy="${r1(cy + y * s)}" rx="${r1(r)}" ry="${r1(r * 0.78)}" style="fill:${S.renk(o.dolgu || 'warn-soft')};stroke:${S.renk(o.renk || 'warn')};stroke-width:2${o.kesik ? ';stroke-dasharray:4 3' : ''}"/>`;
    }).join('');
  }
  function bobrek(S, x, y, s = 1, o = {}) {
    const q = (a, b) => `${r1(x + a * s)} ${r1(y + b * s)}`;
    return yol(S, `M${q(-12, 4)} C${q(-24, 14)} ${q(-26, 48)} ${q(-30, 58)}`, 'none', 'line', 3)
      + yol(S, `M${q(0, -36)} C${q(26, -38)} ${q(34, -10)} ${q(30, 10)} C${q(26, 34)} ${q(6, 42)} ${q(-6, 36)} C${q(-14, 32)} ${q(-10, 18)} ${q(-16, 10)} C${q(-22, 2)} ${q(-22, -4)} ${q(-16, -10)} C${q(-10, -16)} ${q(-14, -34)} ${q(0, -36)} Z`, o.dolgu || 'clin-soft', o.renk || 'clin', 2)
      + yol(S, `M${q(-8, -14)} C${q(4, -22)} ${q(18, -16)} ${q(18, 0)} M${q(-8, 14)} C${q(4, 22)} ${q(16, 18)} ${q(20, 6)}`, 'none', o.renk || 'clin', 1, ';opacity:.5');
  }
  function kemik(S, x, y, s = 1, o = {}) {
    const q = (a, b) => `${r1(x + a * s)} ${r1(y + b * s)}`;
    return yol(S, `M${q(-46, -8)} C${q(-54, -24)} ${q(-78, -22)} ${q(-76, -6)} C${q(-88, 2)} ${q(-80, 22)} ${q(-62, 16)} C${q(-56, 14)} ${q(-50, 10)} ${q(-46, 8)} L${q(46, 8)} C${q(50, 10)} ${q(56, 14)} ${q(62, 16)} C${q(80, 22)} ${q(88, 2)} ${q(76, -6)} C${q(78, -22)} ${q(54, -24)} ${q(46, -8)} Z`, o.dolgu || 'paper', o.renk || 'muted', 2)
      + yol(S, `M${q(-40, -2)} H${q(40, -2).split(' ')[0]} M${q(-40, 3)} H${q(40, 3).split(' ')[0]}`, 'none', 'line', 1.2);
  }
  function bagirsak(S, x, y, s = 1, renk = 'basic') {
    const q = (a, b) => `${r1(x + a * s)} ${r1(y + b * s)}`;
    return boru(S, `M${q(-48, -6)} C${q(-48, -30)} ${q(-22, -30)} ${q(-22, -6)} C${q(-22, 16)} ${q(4, 16)} ${q(4, -6)} C${q(4, -30)} ${q(30, -30)} ${q(30, -6)} C${q(30, 14)} ${q(50, 14)} ${q(50, -4)}`, renk, 14 * s);
  }
  function karaciger(S, x, y, s = 1, o = {}) {
    const q = (a, b) => `${r1(x + a * s)} ${r1(y + b * s)}`;
    return yol(S, `M${q(-48, -8)} C${q(-46, -28)} ${q(30, -32)} ${q(48, -20)} C${q(42, -4)} ${q(20, 16)} ${q(-28, 20)} C${q(-44, 18)} ${q(-50, 6)} ${q(-48, -8)} Z`, o.dolgu || 'warn-soft', o.renk || 'warn', 2)
      + yol(S, `M${q(-6, -24)} C${q(-2, -10)} ${q(-8, 4)} ${q(-14, 14)}`, 'none', o.renk || 'warn', 1.2, ';opacity:.6');
  }
  function deri(S, x, y, s = 1, isik = 1) {
    const q = (a, b) => `${r1(x + a * s)} ${r1(y + b * s)}`;
    let g = '';
    for (let k = 0; k < 8; k++) {
      const a = k * Math.PI / 4;
      g += yol(S, `M${q(-26 + 16 * Math.cos(a), -34 + 16 * Math.sin(a))} L${q(-26 + 22 * Math.cos(a), -34 + 22 * Math.sin(a))}`, 'none', 'warn', 2);
    }
    return sol(g + `<circle cx="${q(-26, -34).split(' ')[0]}" cy="${q(-26, -34).split(' ')[1]}" r="${r1(11 * s)}" style="fill:${S.renk('warn-soft')};stroke:${S.renk('warn')};stroke-width:2"/>`, isik)
      + yol(S, `M${q(-44, 2)} C${q(-30, -6)} ${q(-16, 8)} ${q(0, 0)} C${q(16, -8)} ${q(30, 6)} ${q(44, -2)} L${q(44, 18)} L${q(-44, 18)} Z`, 'clin-soft', 'clin', 1.6)
      + yol(S, `M${q(-44, 9)} C${q(-30, 2)} ${q(-16, 14)} ${q(0, 7)} C${q(16, 0)} ${q(30, 12)} ${q(44, 5)}`, 'none', 'clin', 1, ';opacity:.5');
  }
  function kalp(S, x, y, s = 1, atim = 0) {
    const k = s * (1 - 0.06 * atim);
    const q = (a, b) => `${r1(x + a * k)} ${r1(y + b * k)}`;
    return boru(S, `M${q(-2, -26)} C${q(-4, -52)} ${q(26, -58)} ${q(30, -34)} V${q(0, -20).split(' ')[1]}`, 'crit', 12 * s)
      + yol(S, `M${q(-30, -12)} C${q(-42, 18)} ${q(-12, 48)} ${q(12, 54)} C${q(30, 42)} ${q(40, 14)} ${q(36, -10)} C${q(30, -30)} ${q(-20, -32)} ${q(-30, -12)} Z`, 'crit-soft', 'crit', 2.2)
      + yol(S, `M${q(4, -24)} C${q(-6, 0)} ${q(-2, 30)} ${q(12, 52)}`, 'none', 'crit', 1.3, ';opacity:.55');
  }
  function elmas(S, cx, cy, hw, hh, yazi, acik) {
    return yol(S, `M${cx} ${cy - hh} L${cx + hw} ${cy} L${cx} ${cy + hh} L${cx - hw} ${cy} Z`, acik ? 'accent-soft' : 'paper', acik ? 'accent' : 'muted', acik ? 2.2 : 1.5)
      + S.t(cx, cy - (yazi.length - 1) * 8 + 5, yazi, { a: 'middle', c: 'k b', lh: 16 });
  }
  const kutu = (S, x, y, w, h, yazi, acik, tur = 'clin') => S.kutu(x, y, w, h, {
    yazi, yc: 'k b', lh: 16, renk: acik ? tur : 'line', dolgu: acik ? tur + '-soft' : 'paper', soluk: !acik
  });
  const kol = (S, pts, acik) => S.ok(pts, { renk: acik ? 'accent' : 'muted', w: acik ? 3 : 1.5, soluk: !acik });

  /* ---------- 1) İyottan etkin hormona: sentez, dönüşüm, denetim ---------- */
  function panoDenetim(S, P, t, on) {
    let s = yol(S, 'M50 34 C56 6 154 6 160 34 C164 52 140 60 105 60 C70 60 46 52 50 34 Z', 'basic-soft', 'basic', 2)
      + yol(S, 'M100 60 C100 72 102 80 104 88 M110 60 C110 72 108 80 106 88', 'none', 'basic', 2)
      + yol(S, 'M92 100 C92 86 118 86 118 100 C118 114 110 120 105 120 C100 120 92 114 92 100 Z', 'basic-soft', 'basic', 2)
      + tiroit(S, 105, 228, 0.9);
    s += S.ok([ [105, 122], [105, 168] ], { renk: 'basic', w: 2.4 })
      + yol(S, 'M168 224 C200 190 200 70 164 40', 'none', 'clin', 2, ';stroke-dasharray:6 5')
      + S.ok([ [176, 112], [124, 104] ], { renk: 'clin', w: 2, kesik: true });
    if (on) s += S.akis([ [105, 64], [105, 88] ], t, { renk: 'basic', n: 2, r: 3, hiz: 0.6 })
      + S.akis([ [105, 124], [105, 166] ], t, { renk: 'basic', n: 3, r: 3, hiz: 0.5 })
      + S.akis([ [168, 224], [190, 160], [188, 80], [164, 40] ], t, { renk: 'clin', n: 4, r: 3, hiz: 0.25 });
    return P.g(s) + P.t(105, 38, 'Hipotálamo', MK) + P.t(72, 82, 'TRH', { a: 'end', c: 'k b', renk: 'basic' })
      + P.t(74, 106, ['Hipófisis', 'anterior'], { a: 'end', c: 'k', lh: 15 }) + P.t(98, 150, 'TSH', { a: 'end', c: 'k b', renk: 'basic' })
      + P.t(105, 296, 'Tiroides', MK) + P.t(200, 132, '−', { a: 'middle', c: 'b', renk: 'clin' });
  }
  function panoSentez(S, P, t, on) {
    const cx = 120, cy = 160;
    let s = boru(S, 'M24 26 V290', 'crit', 18);
    s += `<circle cx="${cx}" cy="${cy}" r="50" style="fill:${S.renk('warn-soft')};stroke:none"/>`;
    for (let k = 0; k < 14; k++) {
      const a1 = k * 2 * Math.PI / 14, a2 = (k + 1) * 2 * Math.PI / 14, R1 = 52, R2 = 74;
      const p = (a, R) => `${r1(cx + R * Math.cos(a))} ${r1(cy + R * Math.sin(a))}`;
      s += yol(S, `M${p(a1, R1)} L${p(a1, R2)} A${R2} ${R2} 0 0 1 ${p(a2, R2)} L${p(a2, R1)} A${R1} ${R1} 0 0 0 ${p(a1, R1)} Z`, 'clin-soft', 'clin', 1.3);
      const am = (a1 + a2) / 2;
      s += `<circle cx="${r1(cx + 64 * Math.cos(am))}" cy="${r1(cy + 64 * Math.sin(am))}" r="3.4" style="fill:${S.renk('clin')}"/>`;
    }
    s += boru(S, 'M30 12 C60 12 70 34 96 34 C122 34 132 12 160 12 C186 12 196 30 210 30', 'basic', 13);
    if (on) s += S.akis([ [150, 16], [96, 30], [40, 30], [24, 60], [24, 150], [46, 160], [100, 160] ], t, { renk: 'accent', n: 6, r: 3.2, hiz: 0.18 })
      + S.akis([ [112, 142], [128, 150], [118, 170], [134, 176] ], t, { renk: 'clin', n: 3, r: 3.6, hiz: 0.25 });
    return P.g(s) + P.t(176, 50, 'Intestino', MK) + P.t(150, 74, 'yodo → yoduro', { a: 'middle', c: 'k m' })
      + P.t(36, 300, 'Capilar', { c: 'k' }) + P.t(cx, cy - 6, 'Coloide', { a: 'middle', c: 'k b' })
      + P.t(cx, cy + 14, 'tirosina + I', MK) + P.t(cx, cy + 30, 'T₃ y T₄ unidas a proteínas', MKM)
      + P.t(cx, 260, ['Transporte activo', 'y almacenamiento'], { a: 'middle', c: 'k', lh: 15 }) + P.t(cx, 296, 'Folículo tiroideo', MB);
  }
  function panoDonusum(S, P, t, on) {
    let s = boru(S, 'M4 60 H206', 'crit', 30);
    const T = (x, y, n) => {
      let g = `<circle cx="${r1(x)}" cy="${r1(y)}" r="6" style="fill:${S.renk(n === 4 ? 'basic' : 'clin')}"/>`;
      for (let k = 0; k < n; k++) { const a = k * 2 * Math.PI / n - 1; g += `<circle cx="${r1(x + 8 * Math.cos(a))}" cy="${r1(y + 8 * Math.sin(a))}" r="2.6" style="fill:${S.renk('accent')}"/>`; }
      return g;
    };
    const hz = on ? 0.12 : 0;
    for (let k = 0; k < 5; k++) { const x = ((t * hz + k / 5) % 1) * 200 + 4; s += T(x, 58, k === 2 ? 3 : 4); }
    s += yol(S, 'M40 140 C40 110 70 100 105 100 C150 100 176 116 176 160 C176 214 150 240 105 240 C60 240 34 214 40 140 Z', 'basic-soft', 'basic', 2)
      + `<ellipse cx="128" cy="186" rx="22" ry="17" style="fill:${S.renk('paper')};stroke:${S.renk('basic')};stroke-width:1.6"/>`;
    const u = on ? (t * 0.3) % 1 : 0.6;
    const p = S.boyunca([ [60, 66], [70, 128], [100, 152], [124, 182] ], u);
    s += T(p[0], p[1], u < 0.45 ? 4 : 3);
    if (u >= 0.45) { const v = (u - 0.45) / 0.55; s += `<circle cx="${r1(p[0] - 20 * v - 8)}" cy="${r1(p[1] - 30 * v)}" r="2.6" style="fill:${S.renk('accent')};opacity:${r1(1 - v)}"/>`; }
    return P.g(s) + P.t(105, 30, 'Sangre: más T₄, poca T₃', MK)
      + P.t(70, 126, 'T₄ → T₃', { a: 'middle', c: 'k b', renk: 'clin' }) + P.t(128, 218, 'Núcleo', MKM)
      + P.t(105, 262, 'Consumo de O₂ ↑, CO₂ ↑', MK) + P.t(105, 280, 'FC y contractilidad ↑', MK) + P.t(105, 298, 'Célula diana', MB);
  }
  const HORMON = {
    sentez: 'El yodo ingerido con los alimentos se absorbe en el intestino, se convierte en yoduro y entra en el tiroides por transporte activo. [[K7 s. 1416]] En la glándula, el yodo se une a la tirosina y la T₃ y la T₄ formadas se almacenan unidas a proteínas. [[K7 s. 1416]]',
    donusum: 'La glándula secreta sobre todo T₄, pero la T₃ es más potente y se une menos a proteínas. [[K7 s. 1416]] La mayor parte de la T₃ circulante se forma en la periferia cuando la T₄ pierde un átomo de yodo. [[K7 s. 1416]] A medida que el metabolismo se acelera, aumentan el consumo de oxígeno y la producción de CO₂, y se elevan la frecuencia cardiaca y la fuerza de contracción. [[K7 s. 1416]]',
    denetim: 'La TRH hipotalámica estimula la secreción de TSH en la hipófisis anterior. La TSH estimula la síntesis de hormona tiroidea, regulada por la retroalimentación de este eje. [[K7 s. 1416]] La autorregulación de la glándula y la suficiencia de la ingesta de yodo también determinan la síntesis. [[K7 s. 1416]]'
  };
  VIZ.kl14b_hormon = (el) => SEKIL.sahne(el, {
    baslik: 'Hormona tiroidea: síntesis en el folículo, conversión en la periferia y control por el eje',
    vb: [660, 316], vbDar: [360, 450], hareket: true, sure: 20,
    secenek: { id: 'b', ad: 'Paso', liste: [{ d: 'sentez', ad: 'Síntesis' }, { d: 'donusum', ad: 'Conversión' }, { d: 'denetim', ad: 'Control' }] },
    ciz(S, t, p) {
      const P = { sentez: panoSentez, donusum: panoDonusum, denetim: panoDenetim };
      if (S.dar) return P[p.b](S, pano(S, 26, 10, 1.43), t, true);
      const sira = ['sentez', 'donusum', 'denetim'];
      return sira.map((ad, i) => {
        const on = ad === p.b;
        return sol((on ? yol(S, `M${8 + i * 220} 4 h214 v308 h-214 Z`, 'accent-soft', 'none', 0, ';opacity:.35') : '')
          + P[ad](S, pano(S, 10 + i * 220, 4), t, on), on ? 1 : 0.38);
      }).join('');
    },
    metin: (p) => HORMON[p.b]
  });

  /* ---------- 2) Hipertiroidide ameliyat kararı (gerçek dallanma) ---------- */
  VIZ.kl14b_hazirlik = (el) => SEKIL.adim(el, {
    baslik: 'Hipertiroidismo: ¿puede esperar la cirugía? ¿Es eutiroideo el paciente?', vb: [640, 300], vbDar: [360, 520], oto: false,
    ortak(S, i) {
      const ac = (k) => k.includes(i);
      if (S.dar) {
        return elmas(S, 150, 52, 100, 44, ['¿Puede esperar', 'la cirugía?'], true)
          + kol(S, [ [150, 96], [150, 146] ], ac([0, 1])) + S.t(158, 128, 'Sí', { c: 'k b' })
          + elmas(S, 150, 192, 100, 44, ['¿Eutiroidismo clínico', 'y bioquímico?'], ac([0, 1]))
          + S.t(160, 256, ['T₃–T₄ normales,', 'sin taquicardia'], { c: 'k m', lh: 15 })
          + kol(S, [ [150, 236], [150, 286] ], ac([1]))
          + kutu(S, 20, 290, 280, 56, ['Sí → cirugía electiva;', 'los fármacos se mantienen la mañana de la operación'], ac([1]), 'ok')
          + kol(S, [ [250, 192], [330, 192], [330, 399], [302, 399] ], ac([0])) + S.t(262, 184, 'No', { c: 'k b' })
          + kutu(S, 20, 372, 280, 54, ['Posponer: tratamiento médico', 'hasta el eutiroidismo'], ac([0]), 'warn')
          + kol(S, [ [250, 52], [346, 52], [346, 481], [302, 481] ], ac([2])) + S.t(262, 44, 'No', { c: 'k b' })
          + kutu(S, 20, 452, 280, 62, ['Urgente: infusión de esmolol,', 'vigilar circulación y Tª'], ac([2]), 'clin');
      }
      return elmas(S, 110, 100, 100, 46, ['¿Puede esperar', 'la cirugía?'], true)
        + kol(S, [ [210, 100], [228, 100] ], ac([0, 1])) + S.t(219, 90, 'Sí', { a: 'middle', c: 'k b' })
        + elmas(S, 330, 100, 100, 46, ['¿Eutiroidismo clínico', 'y bioquímico?'], ac([0, 1]))
        + S.t(330, 20, ['T₃–T₄ normales,', 'sin taquicardia en reposo'], { a: 'middle', c: 'k m', lh: 15 })
        + kol(S, [ [430, 100], [478, 100] ], ac([1])) + S.t(454, 90, 'Sí', { a: 'middle', c: 'k b' })
        + kutu(S, 480, 64, 152, 72, ['Cirugía electiva;', 'mantener medicación', 'la mañana de la operación'], ac([1]), 'ok')
        + kol(S, [ [330, 146], [330, 208] ], ac([0])) + S.t(338, 184, 'No', { c: 'k b' })
        + kutu(S, 250, 210, 160, 64, ['Posponer: tratamiento', 'médico hasta el eutiroidismo'], ac([0]), 'warn')
        + kol(S, [ [110, 146], [110, 208] ], ac([2])) + S.t(118, 184, 'No', { c: 'k b' })
        + kutu(S, 20, 210, 180, 72, ['Cirugía urgente: esmolol', 'en infusión, vigilar', 'circulación y Tª'], ac([2]), 'clin');
    },
    adimlar: [
      { ad: 'Sin eutiroidismo', metin: 'Todas las intervenciones electivas, incluida la tiroidectomía subtotal, se posponen hasta que el paciente sea eutiroideo clínica y bioquímicamente con tratamiento médico. [[K7 s. 1417]] No debe quedar taquicardia en reposo y la T₃ y la T₄ deben alcanzar valores normales. [[K7 s. 1417]]' },
      { ad: 'Eutiroideo', metin: 'Los fármacos antitiroideos y los β-bloqueantes se mantienen, incluida la mañana de la operación. [[K7 s. 1417]] Como la semivida del propiltiouracilo y del tiamazol es corta, no deben omitirse dosis. [[K7 s. 1417]]' },
      { ad: 'Urgente', metin: 'Si la cirugía no puede esperar a pesar del hipertiroidismo clínico, la circulación hiperdinámica puede controlarse con una infusión intraoperatoria de esmolol. [[K7 s. 1418]] En pacientes con antecedentes de hipertiroidismo, se vigilan de cerca la función cardiovascular y la temperatura corporal. [[K7 s. 1418]]' }
    ]
  });

  /* ---------- 3) Tiroit fırtınası: tedavinin hedefleri ve sırası ---------- */
  const FIRTINA = [
    'La tormenta tiroidea cursa con hiperpirexia, taquicardia, alteración de la conciencia (agitación, síndrome confusional agudo, coma) e hipotensión. [[K7 s. 1418]] Suele comenzar 6–24 h después de la intervención; si comienza durante la cirugía, imita una hipertermia maligna. [[K7 s. 1418]]',
    'En esta urgencia, que exige tratamiento intensivo y vigilancia, a la hidratación y el enfriamiento se añade un β-bloqueante intravenoso. [[K7 s. 1418]] Por lo general, la infusión de esmolol se ajusta para que la frecuencia cardiaca baje de 100 lpm. [[K7 s. 1418]]',
    'El propiltiouracilo, 250–500 mg cada 6 h por vía oral o por sonda nasogástrica, detiene la síntesis de hormona nueva. [[K7 s. 1417–1418]]',
    'Tras el propiltiouracilo se administra 1 g de yoduro sódico por vía intravenosa a lo largo de 12 h; el yoduro bloquea la liberación de la hormona almacenada. [[K7 s. 1417–1418]]',
    'Frente a la posible supresión suprarrenal asociada se administran 100–200 mg de hidrocortisona cada 8 h o un equivalente. [[K7 s. 1418]] También se corrige el desencadenante, como una infección. [[K7 s. 1418]]'
  ];
  VIZ.kl14b_firtina = (el) => SEKIL.sahne(el, {
    baslik: 'Tormenta tiroidea: ¿qué paso bloquea cada fármaco?', vb: [640, 320], vbDar: [360, 520], hareket: true, sure: 12,
    secenek: { id: 'n', ad: 'Tratamiento', liste: [{ d: '0', ad: 'Tormenta' }, { d: '1', ad: '+ Líquidos, enfriamiento, esmolol' }, { d: '2', ad: '+ propiltiouracilo' }, { d: '3', ad: '+ yoduro sódico' }, { d: '4', ad: '+ hidrocortisona' }] },
    ciz(S, t, p) {
      const n = +p.n, D = S.dar;
      const L = D ? { g: [84, 96], k: [250, 112], th: [330, 34], ekg: [24, 226, 312], ad: [84, 330], zx: [30, 330], zy: 468, dam: [ [120, 96], [196, 96], [208, 112] ] }
        : { g: [92, 100], k: [400, 110], th: [600, 34], ekg: [300, 200, 280], ad: [92, 262], zx: [220, 620], zy: 286, dam: [ [140, 100], [300, 100], [354, 110] ] };
      let s = tiroit(S, L.g[0], L.g[1], 1);
      // Sentez: bez içinde parlayan foliküller (PTU ile söner)
      for (let k = 0; k < 6; k++) {
        const a = k * 1.05, x = L.g[0] + (k % 2 ? 30 : -30) + 8 * Math.cos(a), y = L.g[1] - 16 + (k % 3) * 16;
        const yan = n >= 2 ? 0.15 : 0.5 + 0.5 * Math.sin(t * 4 + k);
        s += `<circle cx="${r1(x)}" cy="${r1(y)}" r="5" style="fill:${S.renk('warn')};opacity:${r1(yan)}"/>`;
      }
      // Salım: bezden kalbe giden damar
      s += boru(S, S.d(L.dam), 'crit', 14);
      if (n < 3) s += S.akis(L.dam, t, { renk: 'warn', n: n >= 2 ? 2 : 5, r: 3.4, hiz: 0.35 });
      if (n >= 3) s += yol(S, `M${L.dam[0][0] + 14} ${L.dam[0][1] - 13} v26 M${L.dam[0][0] + 22} ${L.dam[0][1] - 13} v26`, 'none', 'ok', 4);
      if (n >= 2) s += S.rozet(L.g[0], L.g[1] + 58, 'PTU: síntesis ✕', { dolgu: 'ok-soft', renk: 'ok' });
      if (n >= 3) s += S.rozet(D ? 186 : L.dam[0][0] + 18, D ? 60 : L.dam[0][1] - 26, 'NaI: liberación ✕', { dolgu: 'ok-soft', renk: 'ok' });
      // Kalp: hız fırtınada yüksek, esmololle düşer
      const per = n >= 1 ? 0.75 : 0.4, faz = (t % per) / per, atim = faz < 0.18 ? Math.sin(faz / 0.18 * Math.PI) : 0;
      s += kalp(S, L.k[0], L.k[1], D ? 0.95 : 1.05, atim);
      if (n >= 1) s += S.rozet(L.k[0], L.k[1] + 74, 'β-bloqueante: esmolol', { dolgu: 'ok-soft', renk: 'ok' });
      // EKG şeridi
      const [ex, ey, ew] = L.ekg;
      let pts = [];
      for (let x = 0; x <= ew; x += 2) {
        const tt = x / ew * 3 - t, f2 = ((tt % per) + per) % per / per;
        const y = f2 < 0.04 ? -22 * Math.sin(f2 / 0.04 * Math.PI) : f2 < 0.1 ? 6 * Math.sin((f2 - 0.04) / 0.06 * Math.PI) : f2 > 0.3 && f2 < 0.45 ? -6 * Math.sin((f2 - 0.3) / 0.15 * Math.PI) : 0;
        pts.push([ex + x, ey + 20 + y]);
      }
      s += S.kutu(ex - 4, ey - 8, ew + 8, 50, { dolgu: 'paper', renk: 'line' }) + S.cizgi(pts, { renk: n >= 1 ? 'ok' : 'crit', w: 1.8 })
        + S.t(ex + ew, ey - 14, n >= 1 ? 'objetivo < 100 lpm' : 'taquicardia', { a: 'end', c: 'k b', renk: n >= 1 ? 'ok' : 'crit' });
      // Termometre
      const [tx, ty] = L.th, sev = n >= 1 ? 0.45 : 0.9;
      s += yol(S, `M${tx - 7} ${ty} a7 7 0 0 1 14 0 V${ty + 110} a13 13 0 1 1 -14 0 Z`, 'paper', 'muted', 2)
        + yol(S, `M${tx} ${ty + 120} V${r1(ty + 110 - 100 * sev)}`, 'none', n >= 1 ? 'warn' : 'crit', 6)
        + `<circle cx="${tx}" cy="${ty + 121}" r="9" style="fill:${S.renk(n >= 1 ? 'warn' : 'crit')}"/>`;
      // Böbreküstü
      const [ax, ay] = L.ad;
      s += bobrek(S, ax, ay + 6, 0.8) + yol(S, `M${ax - 22} ${ay - 18} C${ax - 14} ${ay - 40} ${ax + 10} ${ay - 44} ${ax + 22} ${ay - 22} C${ax + 8} ${ay - 26} ${ax - 8} ${ay - 22} ${ax - 22} ${ay - 18} Z`, n >= 4 ? 'ok-soft' : 'warn-soft', n >= 4 ? 'ok' : 'warn', 2);
      if (n >= 4) s += S.rozet(ax + (D ? 120 : 0), ay + (D ? -10 : -60), 'hidrocortisona', { dolgu: 'ok-soft', renk: 'ok' });
      // Zaman çizelgesi
      const [z1, z2] = L.zx, zy = L.zy, X = (h) => z1 + (z2 - z1) * h / 30;
      s += `<rect x="${r1(X(6))}" y="${zy - 12}" width="${r1(X(24) - X(6))}" height="24" rx="6" style="fill:${S.renk('crit-soft')}"/>`
        + S.cizgi([ [z1, zy], [z2, zy] ], { renk: 'muted', w: 1.6 });
      [0, 6, 12, 24, 30].forEach((h) => { s += S.cizgi([ [X(h), zy - 4], [X(h), zy + 4] ], { renk: 'muted', w: 1.4 }) + S.t(X(h), zy + 22, h + (h === 30 ? ' h' : ''), MKM); });
      s += S.t((X(6) + X(24)) / 2, zy + 5, 'inicio típico', { a: 'middle', c: 'k b' })
        + `<circle cx="${r1(X(0))}" cy="${zy}" r="5" style="fill:${S.renk('crit')}"/>` + S.t(z1, zy - 18, 'Cirugía (imita la HM)', { c: 'k' });
      return s + S.t(L.g[0], L.g[1] - 72, 'Tiroides', MB) + S.t(L.k[0], L.k[1] - 70, 'Corazón', MB)
        + S.t(tx, ty - 12, 'Temperatura', MB) + S.t(ax, ay + (D ? 62 : 58), 'Suprarrenal', D ? MB : MKM);
    },
    metin: (p) => FIRTINA[+p.n]
  });

  /* ---------- 4) Tiroidektomi sonrası: glottis, trakea basısı, hipokalsemi ---------- */
  function glottis(S, cx, cy, aSag, aSol, t, felcSag, felcSol) {
    const on = [cx, cy - 58];
    const arS = [cx - aSag, cy + 40], arL = [cx + aSol, cy + 40];
    let s = yol(S, `M${cx - 78} ${cy + 10} C${cx - 84} ${cy - 50} ${cx - 50} ${cy - 92} ${cx} ${cy - 92} C${cx + 50} ${cy - 92} ${cx + 84} ${cy - 50} ${cx + 78} ${cy + 10} C${cx + 72} ${cy + 64} ${cx + 40} ${cy + 80} ${cx} ${cy + 80} C${cx - 40} ${cy + 80} ${cx - 72} ${cy + 64} ${cx - 78} ${cy + 10} Z`, 'clin-soft', 'clin', 2)
      + yol(S, `M${cx - 46} ${cy - 84} C${cx - 30} ${cy - 112} ${cx + 30} ${cy - 112} ${cx + 46} ${cy - 84} C${cx + 26} ${cy - 94} ${cx - 26} ${cy - 94} ${cx - 46} ${cy - 84} Z`, 'warn-soft', 'warn', 2);
    s += yol(S, `M${on[0]} ${on[1]} L${arS[0]} ${arS[1]} L${arL[0]} ${arL[1]} Z`, 'ink', 'ink', 1, ';opacity:.82');
    const kord = (ar, m, felc) => yol(S, `M${on[0]} ${on[1]} L${ar[0]} ${ar[1]} L${ar[0] - m * 26} ${ar[1] - 2} L${cx - m * 18} ${cy - 52} Z`, 'paper', felc ? 'crit' : 'muted', felc ? 2.4 : 1.6);
    s += kord(arS, 1, felcSag) + kord(arL, -1, felcSol)
      + `<ellipse cx="${r1(arS[0] - 8)}" cy="${r1(arS[1] + 12)}" rx="14" ry="11" style="fill:${S.renk('clin-soft')};stroke:${S.renk('clin')};stroke-width:1.6"/>`
      + `<ellipse cx="${r1(arL[0] + 8)}" cy="${r1(arL[1] + 12)}" rx="14" ry="11" style="fill:${S.renk('clin-soft')};stroke:${S.renk('clin')};stroke-width:1.6"/>`;
    const ac = (aSag + aSol) / 2;
    s += S.akis([ [cx, cy - 120], [cx, cy + 10] ], t, { renk: 'accent', n: Math.max(1, Math.round(ac / 6)), r: 3, hiz: 0.25 + ac / 100 });
    return s;
  }
  function kesit(S, cx, cy, g, acik) {
    let s = yol(S, `M${cx - 128} ${cy - 6} C${cx - 128} ${cy - 86} ${cx + 128} ${cy - 86} ${cx + 128} ${cy - 6} C${cx + 128} ${cy + 66} ${cx + 66} ${cy + 96} ${cx} ${cy + 96} C${cx - 66} ${cy + 96} ${cx - 128} ${cy + 66} ${cx - 128} ${cy - 6} Z`, 'paper', 'muted', 2)
      + yol(S, `M${cx - 30} ${cy + 66} C${cx - 30} ${cy + 46} ${cx + 30} ${cy + 46} ${cx + 30} ${cy + 66} C${cx + 30} ${cy + 86} ${cx - 30} ${cy + 86} ${cx - 30} ${cy + 66} Z`, 'line', 'muted', 1.6)
      + `<ellipse cx="${cx}" cy="${cy + 30}" rx="${r1(20 + 4 * g)}" ry="${r1(8 - 2 * g)}" style="fill:${S.renk('warn-soft')};stroke:${S.renk('warn')};stroke-width:1.6"/>`;
    [-1, 1].forEach((m) => {
      s += `<circle cx="${cx + m * 74}" cy="${cy + 14}" r="11" style="fill:${S.renk('crit-soft')};stroke:${S.renk('crit')};stroke-width:1.6"/>`
        + `<ellipse cx="${cx + m * 98}" cy="${cy + 8}" rx="14" ry="10" style="fill:${S.renk('basic-soft')};stroke:${S.renk('basic')};stroke-width:1.6"/>`;
    });
    // Hematom önden basar
    const hy = cy - 52, hr = 10 + 38 * g;
    if (g > 0.02) s += yol(S, `M${r1(cx - hr * 1.5)} ${r1(hy)} C${r1(cx - hr * 1.4)} ${r1(hy - hr)} ${r1(cx + hr * 1.4)} ${r1(hy - hr)} ${r1(cx + hr * 1.5)} ${r1(hy)} C${r1(cx + hr)} ${r1(hy + hr * 0.75)} ${r1(cx - hr)} ${r1(hy + hr * 0.75)} ${r1(cx - hr * 1.5)} ${r1(hy)} Z`, 'crit-soft', 'crit', 2);
    const ty = cy - 10 + 6 * g, ry = 22 - 14 * g;
    s += `<ellipse cx="${cx}" cy="${r1(ty)}" rx="25" ry="${r1(ry + 4)}" style="fill:${S.renk('ink')};opacity:.08"/>`
      + yol(S, `M${cx - 24} ${r1(ty + 6)} C${cx - 30} ${r1(ty - ry - 6)} ${cx + 30} ${r1(ty - ry - 6)} ${cx + 24} ${r1(ty + 6)}`, 'none', 'basic', 6)
      + yol(S, `M${cx - 24} ${r1(ty + 6)} C${cx - 10} ${r1(ty + 10)} ${cx + 10} ${r1(ty + 10)} ${cx + 24} ${r1(ty + 6)}`, 'none', 'basic', 2)
      + `<ellipse cx="${cx}" cy="${r1(ty + 1)}" rx="18" ry="${r1(Math.max(2, ry - 6))}" style="fill:${S.renk('ink')};opacity:.7"/>`;
    s += yol(S, acik ? `M${cx - 50} ${cy - 84} Q${cx} ${cy - 66} ${cx + 50} ${cy - 84}` : `M${cx - 50} ${cy - 80} H${cx + 50}`, 'none', acik ? 'ok' : 'muted', acik ? 3 : 2, ';stroke-dasharray:6 4');
    return s;
  }
  const BOYUN = {
    normal: 'En la visión laringoscópica, la comisura anterior queda arriba y los aritenoides abajo (orientación de la figura). Ambas cuerdas se mueven. Inmediatamente después de la extubación profunda puede valorarse la movilidad de las cuerdas con laringoscopia, aunque rara vez es necesario. [[K7 s. 1419]]',
    tek: 'La parálisis unilateral del nervio laríngeo recurrente causa disfonía. [[K7 s. 1418–1419]] La inmovilidad de una cuerda puede exigir reintubación y exploración de la herida. [[K7 s. 1419]]',
    iki: 'La parálisis bilateral causa afonía y estridor. [[K7 s. 1418–1419]] La inmovilidad de ambas cuerdas puede exigir reintubación y exploración de la herida. [[K7 s. 1419]]',
    hematom: 'El hematoma de la herida puede comprimir la tráquea y obstruir la vía aérea; el riesgo es mayor en la traqueomalacia. [[K7 s. 1419]] La intubación puede ser difícil por la distorsión de la anatomía. [[K7 s. 1419]] Se abre la herida de inmediato, se evacua el coágulo y se reevalúa la necesidad de intubación. Si no hay cirujano, el equipo de anestesia debe estar preparado para abrir la herida. [[K7 s. 1419]]',
    ca: 'La extirpación accidental de las cuatro glándulas paratiroides causa déficit de parathormona e hipocalcemia aguda en las 12–72 h siguientes a la operación. [[K7 s. 1419]]'
  };
  VIZ.kl14b_boyun = (el) => SEKIL.sahne(el, {
    baslik: 'Tras la tiroidectomía: glotis, compresión traqueal y paratiroides', vb: [640, 300], vbDar: [360, 430], hareket: true, sure: 9,
    secenek: { id: 'd', ad: 'Hallazgo', liste: [{ d: 'normal', ad: 'Glotis normal' }, { d: 'tek', ad: 'Parálisis unilateral' }, { d: 'iki', ad: 'Parálisis bilateral' }, { d: 'hematom', ad: 'Hematoma' }, { d: 'ca', ad: 'Paratiroides' }] },
    ciz(S, t, p) {
      const D = S.dar, cx = D ? 180 : 190, cy = D ? 150 : 158;
      const bx = D ? 180 : 500, by = D ? 300 : 70;
      const bilgi = (satirlar) => satirlar.map(([yazi, renk], k) => S.rozet(bx, by + k * (D ? 34 : 40), yazi, { dolgu: renk + '-soft', renk })).join('');
      if (p.d === 'hematom') {
        const g = t < 4 ? t / 4 : t < 5.5 ? 1 : Math.max(0, 1 - (t - 5.5) / 2.5), acik = t >= 5.5;
        return kesit(S, cx, cy - 4, g, acik)
          + S.t(cx, cy - 4 - 52 - 10 - 38 * g, g > 0.2 ? 'Hematoma' : '', { a: 'middle', c: 'k b', renk: 'crit' })
          + S.t(cx - 34, cy - 18, 'Tráquea', { a: 'end', c: 'k b' }) + S.t(cx + 26, cy + 46, 'Esófago', { c: 'k m' }) + S.t(cx, cy + 67, 'Vértebra', MKM)
          + S.t(cx - 92, cy + (D ? 78 : 66), 'Vasos del cuello', MKM)
          + bilgi(acik ? [['Abrir herida, evacuar coágulo', 'ok'], ['Reevaluar la intubación', 'ok']] : [['La luz se estrecha', 'crit'], ['Anatomía distorsionada: intubación difícil', 'warn']]);
      }
      if (p.d === 'ca') {
        let s = tiroit(S, cx, cy - 6, 1.35, { dolgu: 'clin-soft' }) + paratiroit(S, cx, cy - 6, 1.35, 9, { kesik: true, dolgu: 'paper', renk: 'crit' });
        [[-34, -26], [34, -26], [-34, 24], [34, 24]].forEach(([x, y]) => { const X = cx + x * 1.35, Y = cy - 6 + y * 1.35; s += yol(S, `M${r1(X - 6)} ${r1(Y - 6)} l12 12 M${r1(X + 6)} ${r1(Y - 6)} l-12 12`, 'none', 'crit', 2.2); });
        const z1 = D ? 30 : 400, z2 = D ? 330 : 620, zy = D ? 330 : 190, X = (h) => z1 + (z2 - z1) * h / 96;
        s += `<rect x="${r1(X(12))}" y="${zy - 14}" width="${r1(X(72) - X(12))}" height="28" rx="6" style="fill:${S.renk('crit-soft')}"/>` + S.cizgi([ [z1, zy], [z2, zy] ], { renk: 'muted', w: 1.6 });
        [0, 12, 72, 96].forEach((h) => { s += S.cizgi([ [X(h), zy - 4], [X(h), zy + 4] ], { renk: 'muted' }) + S.t(X(h), zy + 24, h + (h === 96 ? ' h' : ''), MKM); });
        const m = X(Math.min(96, t / 9 * 96));
        s += S.t((X(12) + X(72)) / 2, zy + 5, 'hipocalcemia aguda', { a: 'middle', c: 'k b' }) + S.ok([ [m, zy - 34], [m, zy - 16] ], { renk: 'accent' })
          + S.t(D ? 180 : 510, D ? 290 : 120, ['Si se extirpan las cuatro', 'Sin PTH → el Ca baja'], { a: 'middle', c: 'k b', lh: 17 });
        return s + S.t(cx, cy - 104, 'Vista posterior', MKM);
      }
      const nefes = 0.5 + 0.5 * Math.sin(t * 2 * Math.PI / 3);
      const ac = 14 + 22 * nefes, f = 6;
      const aSag = p.d === 'iki' ? f : ac, aSol = p.d === 'normal' ? ac : f;
      const ses = { normal: [['Voz normal', 'ok'], ['Sin estridor', 'ok']], tek: [['Disfonía', 'warn'], ['Sin estridor', 'ok']], iki: [['Afonía', 'crit'], ['Estridor', 'crit']] }[p.d];
      return glottis(S, cx, cy + 10, aSag, aSol, t, p.d === 'iki', p.d !== 'normal')
        + S.t(cx, cy - 116, 'Visión laringoscópica', MKM) + S.t(cx - 94, cy + 6, ['Cuerda', 'derecha'], { a: 'end', c: 'k', lh: 15 })
        + S.t(cx + 94, cy + 6, ['Cuerda', 'izquierda'], { c: 'k', lh: 15 }) + S.t(cx, cy + 112, 'Aritenoides', MKM)
        + bilgi(ses);
    },
    metin: (p) => BOYUN[p.d]
  });

  /* ---------- 5) Hipotiroidide ağırlığa göre karar (gerçek dallanma) ---------- */
  VIZ.kl14b_hipo = (el) => SEKIL.adim(el, {
    baslik: 'Hipotiroidismo: gravedad de la enfermedad y urgencia de la intervención', vb: [640, 316], vbDar: [360, 370], oto: false,
    ortak(S, i) {
      const ac = (k) => k.includes(i);
      if (S.dar) {
        return elmas(S, 180, 50, 100, 44, ['Hipotiroidismo', '¿Qué gravedad tiene?'], true)
          + kol(S, [ [80, 50], [40, 50], [40, 98] ], ac([0])) + S.t(46, 84, 'Leve–moderado', { c: 'k b' })
          + kutu(S, 8, 100, 162, 64, ['La cirugía necesaria', 'puede realizarse'], ac([0]), 'ok')
          + kol(S, [ [280, 50], [320, 50], [320, 98] ], ac([3])) + S.t(314, 84, 'Mixedema', { a: 'end', c: 'k b' })
          + kutu(S, 190, 100, 162, 80, ['T₃ IV', 'hidrocortisona', 'ECG, respiración, Tª'], ac([3]), 'crit')
          + kol(S, [ [180, 94], [180, 184] ], ac([1, 2])) + S.t(174, 180, 'Grave', { a: 'end', c: 'k b' })
          + elmas(S, 180, 230, 90, 42, ['¿La intervención', 'es electiva?'], ac([1, 2]))
          + kol(S, [ [90, 230], [40, 230], [40, 298] ], ac([1])) + S.t(46, 290, 'Sí', { c: 'k b' })
          + kutu(S, 8, 300, 162, 58, ['Electiva:', 'posponer'], ac([1]), 'warn')
          + kol(S, [ [270, 230], [320, 230], [320, 298] ], ac([2])) + S.t(314, 290, 'No', { a: 'end', c: 'k b' })
          + kutu(S, 190, 300, 162, 58, ['Urgente:', 'primero T₃ IV'], ac([2]), 'clin');
      }
      return elmas(S, 320, 52, 110, 44, ['Hipotiroidismo', '¿Qué gravedad tiene?'], true)
        + kol(S, [ [210, 52], [100, 52], [100, 94] ], ac([0])) + S.t(155, 44, 'Leve–moderado', { a: 'middle', c: 'k b' })
        + kutu(S, 10, 96, 180, 62, ['La cirugía necesaria puede realizarse', '(ideal: eutiroidismo)'], ac([0]), 'ok')
        + kol(S, [ [430, 52], [540, 52], [540, 94] ], ac([3])) + S.t(485, 44, 'Mixedema', { a: 'middle', c: 'k b' })
        + kutu(S, 450, 96, 180, 62, ['T₃ IV, hidrocortisona,', 'ECG, ventilación, Tª'], ac([3]), 'crit')
        + kol(S, [ [320, 96], [320, 136] ], ac([1, 2])) + S.t(328, 122, 'Grave', { c: 'k b' })
        + elmas(S, 320, 180, 95, 42, ['¿La intervención', 'es electiva?'], ac([1, 2]))
        + kol(S, [ [225, 180], [100, 180], [100, 244] ], ac([1])) + S.t(162, 172, 'Sí', { a: 'middle', c: 'k b' })
        + kutu(S, 10, 246, 180, 58, ['Cirugía electiva:', 'posponer'], ac([1]), 'warn')
        + kol(S, [ [415, 180], [540, 180], [540, 244] ], ac([2])) + S.t(478, 172, 'No', { a: 'middle', c: 'k b' })
        + kutu(S, 450, 246, 180, 58, ['Urgente o emergente:', 'primero T₃ IV'], ac([2]), 'clin');
    },
    adimlar: [
      { ad: 'Leve–moderado', metin: 'El hipotiroidismo leve o moderado no es un impedimento absoluto para una intervención necesaria, aunque el eutiroidismo sigue siendo el objetivo ideal. [[K7 s. 1420]] Por ejemplo, en el paciente que necesita una derivación coronaria urgente no se espera a que se alcance el eutiroidismo. [[K7 s. 1420]]' },
      { ad: 'Grave · electiva', metin: 'En el hipotiroidismo grave o el coma mixedematoso no se realiza cirugía electiva. [[K7 s. 1420]]' },
      { ad: 'Grave · urgente', metin: 'Si es necesaria una intervención urgente o emergente, K7 recomienda administrar T₃ intravenosa antes de la operación a estos pacientes. [[K7 s. 1420]]' },
      { ad: 'Coma mixedematoso', metin: 'K7 describe el uso de T₃ intravenosa para no depender de la conversión periférica. [[K7 s. 1420]] Dada la frecuente supresión suprarrenal asociada, se administran, por ejemplo, 100 mg de hidrocortisona IV cada 8 h y se monitoriza el ECG para detectar isquemia y arritmias. [[K7 s. 1420]] Algunos pacientes precisan soporte ventilatorio y calentamiento externo. [[K7 s. 1420]]' }
    ]
  });

  /* ---------- 6) Paratiroit–D vitamini–kemik–böbrek ekseni ---------- */
  const EKSEN = {
    pth: 'La parathormona (PTH) es el principal regulador del equilibrio del calcio: aumenta la resorción de calcio de los huesos y los dientes y reduce la pérdida renal de calcio. [[K7 s. 1421]] Al estimular en el riñón la síntesis de vitamina D, aumenta de forma indirecta la absorción intestinal. [[K7 s. 1421]] Como incrementa la excreción renal de fosfato, el fosfato sérico disminuye. [[K7 s. 1421]]',
    fgf: 'El FGF23, de origen óseo, aumenta la fosfaturia en el riñón y reduce la producción de vitamina D₃. [[K7 s. 1421]] Para este efecto, la α-klotho debe activar el receptor de FGF. [[K7 s. 1421]]',
    d: 'La vitamina D puede ingerirse con los alimentos o sintetizarse a partir de derivados del colesterol; la luz ultravioleta facilita la conversión del 7-dehidrocalciferol en D₃. [[K7 s. 1422]] La hidroxilación en el hígado y el riñón forma la 1,25(OH)₂D₃ activa. Esta molécula favorece el crecimiento y la remodelación del hueso y aumenta la absorción intestinal de calcio. [[K7 s. 1421–1422]]',
    kal: 'La calcitonina se libera de las células C parafoliculares del tiroides, suprime la resorción osteoclástica y reduce la reabsorción renal de calcio y fosfato. [[K7 s. 1421–1422]] Es eficaz como fármaco en el ser humano, pero su papel en la fisiología normal parece insignificante. [[K7 s. 1421–1422]]'
  };
  VIZ.kl14b_eksen = (el) => SEKIL.sahne(el, {
    baslik: 'Calcio y fosfato: origen de la hormona, órgano diana y efecto en la sangre', vb: [640, 340], vbDar: [360, 545], hareket: true, sure: 20,
    secenek: { id: 'h', ad: 'Hormona', liste: [{ d: 'pth', ad: 'PTH' }, { d: 'fgf', ad: 'FGF23' }, { d: 'd', ad: 'Vitamina D' }, { d: 'kal', ad: 'Calcitonina' }] },
    ciz(S, t, p) {
      const D = S.dar, h = p.h;
      const O = D ? { tir: [64, 86], deri: [182, 76], kc: [298, 88], bag: [286, 196], kem: [96, 370], bob: [270, 372], vy: 270, bar: [40, 490, 280] }
        : { tir: [80, 92], deri: [236, 72], kc: [372, 84], bag: [540, 86], kem: [120, 272], bob: [500, 270], vy: 178, bar: [220, 300, 230] };
      const aktif = { pth: ['tir', 'kem', 'bob', 'bag'], fgf: ['kem', 'bob'], d: ['deri', 'kc', 'bob', 'bag', 'kem'], kal: ['tir', 'kem', 'bob'] }[h];
      const op = (k) => (aktif.includes(k) ? 1 : 0.3);
      let s = boru(S, `M${D ? 10 : 20} ${O.vy} H${D ? 350 : 620}`, 'crit', 30);
      // Kandaki Ca ve P parçacıkları
      for (let k = 0; k < 10; k++) {
        const x = (D ? 14 : 24) + (((t * 0.05 + k / 10) % 1) * (D ? 330 : 590));
        s += `<circle cx="${r1(x)}" cy="${O.vy + (k % 2 ? -6 : 6)}" r="${k % 2 ? 3 : 4}" style="fill:${S.renk(k % 2 ? 'basic' : 'accent')}"/>`;
      }
      s += sol(tiroit(S, O.tir[0], O.tir[1], 0.78) + paratiroit(S, O.tir[0], O.tir[1], 0.78, 6), op('tir'))
        + sol(deri(S, O.deri[0], O.deri[1], 0.9, h === 'd' ? 1 : 0.5), op('deri'))
        + sol(karaciger(S, O.kc[0], O.kc[1], 0.9), op('kc'))
        + sol(bagirsak(S, O.bag[0], O.bag[1], 0.9), op('bag'))
        + sol(kemik(S, O.kem[0], O.kem[1], 0.95), op('kem'))
        + sol(bobrek(S, O.bob[0], O.bob[1], 0.95), op('bob'));
      // Sinyal okları (hormon) ve kalsiyum/fosfat akışı
      const sinyal = (a, b, k1 = 34, k2 = 38) => { const h2 = hat(O[a], O[b], k1, k2); return S.ok(h2, { renk: 'accent', w: 2.4, kesik: true }) + S.akis(h2, t, { renk: 'accent', n: 2, r: 3, hiz: 0.35 }); };
      const iyon = (a, yon, renk, n = 3) => { const o = O[a], y1 = o[1] + (o[1] < O.vy ? 22 : -26), y2 = O.vy + (o[1] < O.vy ? -16 : 16), pts = yon > 0 ? [ [o[0] + 22, y1], [o[0] + 22, y2] ] : [ [o[0] + 22, y2], [o[0] + 22, y1] ]; return S.cizgi(pts, { renk, w: 1.4, kesik: true }) + S.akis(pts, t, { renk, n, r: 3.6, hiz: 0.3 }); };
      let etki = [];
      if (h === 'pth') {
        s += sinyal('tir', 'kem') + sinyal('tir', 'bob') + sinyal('bob', 'bag', 36, 40)
          + iyon('kem', 1, 'accent') + iyon('bob', 1, 'accent', 2) + iyon('bag', 1, 'accent', 2) + iyon('bob', -1, 'basic', 3);
        etki = [['Ca ↑', 'accent'], ['Fosfato ↓', 'basic']];
      } else if (h === 'fgf') {
        s += sinyal('kem', 'bob', 60, 40) + iyon('bob', -1, 'basic', 4)
          + S.rozet(O.bob[0], O.bob[1] + 54, 'α-klotho', { dolgu: 'clin-soft', renk: 'clin' });
        etki = [['Fosfaturia ↑', 'basic'], ['Producción de D₃ ↓', 'warn']];
      } else if (h === 'd') {
        s += sinyal('deri', 'kc', 40, 46) + sinyal('kc', 'bob', 40, 40) + sinyal('bob', 'bag', 36, 40) + sinyal('bob', 'kem', 36, 60)
          + iyon('bag', 1, 'accent', 3);
        etki = [['Absorción de Ca ↑', 'accent'], ['Remodelación ósea', 'ok']];
      } else {
        s += sinyal('tir', 'kem') + sinyal('tir', 'bob') + iyon('bob', -1, 'accent', 2) + iyon('bob', -1, 'basic', 2);
        etki = [['Osteoclastos ↓', 'warn'], ['Papel mínimo en humanos', 'muted']];
      }
      const ex = D ? 180 : 320, ey = D ? 150 : 140;
      if (D) s += etki.map(([y, r], k) => S.rozet(k ? 256 : 100, 150, y, { dolgu: (r === 'muted' ? 'paper' : r + '-soft'), renk: r })).join('');
      else s += etki.map(([y, r], k) => S.rozet(ex + (k ? 90 : -40), ey, y, { dolgu: (r === 'muted' ? 'paper' : r + '-soft'), renk: r })).join('');
      // Kandaki kalsiyumun dağılımı
      const [bx, by, bw] = O.bar;
      s += `<rect x="${bx}" y="${by}" width="${r1(bw * 0.4)}" height="20" rx="4" style="fill:${S.renk('muted')};opacity:.45"/>`
        + `<rect x="${r1(bx + bw * 0.4)}" y="${by}" width="${r1(bw * 0.6)}" height="20" rx="4" style="fill:${S.renk('accent')};opacity:.75"/>`
        + S.t(bx + bw * 0.2, by + 36, '40% unido', MKM) + S.t(bx + bw * 0.7, by + 36, '60% ionizado/complejos', MK)
        + S.t(bx + bw / 2, by - (D ? 26 : 10), D ? ['Ca en sangre', '(99% del Ca corporal está en el esqueleto)'] : 'Ca en sangre (99% del Ca corporal está en el esqueleto)', { a: 'middle', c: 'k', lh: 16 });
      const ad = (k, yazi, dx = 0, dy = 48) => S.t(O[k][0] + dx, O[k][1] + dy, yazi, { a: 'middle', c: 'k b' });
      return s + ad('tir', h === 'kal' ? 'Célula C del tiroides' : 'Paratiroides', 0, D ? -62 : -58) + ad('deri', 'Piel + UV', 0, 34)
        + ad('kc', 'Hígado', 0, D ? 34 : 32) + ad('bag', 'Intestino', 0, 30) + ad('kem', 'Hueso', 0, D ? 40 : 38) + ad('bob', 'Riñón', D ? 0 : 64, D ? 64 : 4)
        + S.t(D ? 14 : 30, O.vy - 22, 'Sangre', { c: 'k m' });
    },
    metin: (p) => EKSEN[p.h]
  });

  /* ---------- 7) Hiperkalseminin nedenleri ---------- */
  const YUKSEK = {
    adenom: 'Las causas del hiperparatiroidismo primario son el adenoma, la hiperplasia glandular y algunos carcinomas. [[K7 s. 1423]] En la enfermedad primaria esporádica, la extirpación de un único adenoma cura a muchos pacientes. [[K7 s. 1423]]',
    hiper: 'En la hiperplasia paratiroidea aumentan de tamaño las cuatro glándulas y a menudo es necesario extirpar las cuatro. [[K7 s. 1423]]',
    sek: 'La enfermedad renal terminal o la malabsorción intestinal causan hipocalcemia, y las glándulas aumentan la secreción de PTH como respuesta adaptativa a esa caída. [[K7 s. 1423]]',
    tumor: 'En los pacientes hospitalizados, la causa más frecuente de hipercalcemia es la neoplasia maligna. [[K7 s. 1423]] Un carcinoma de pulmón o de hígado puede secretar péptido relacionado con la PTH, y la invasión ósea en el mieloma, el linfoma y la leucemia puede causar hipercalcemia osteolítica. [[K7 s. 1423]]'
  };
  VIZ.kl14b_yuksek = (el) => SEKIL.sahne(el, {
    baslik: 'Hiperparatiroidismo e hipercalcemia: ¿qué órgano es el origen?', vb: [640, 300], vbDar: [360, 510], hareket: true, sure: 20,
    secenek: { id: 'c', ad: 'Causa', liste: [{ d: 'adenom', ad: 'Primario · adenoma' }, { d: 'hiper', ad: 'Primario · hiperplasia' }, { d: 'sek', ad: 'Secundario' }, { d: 'tumor', ad: 'Tumor' }] },
    ciz(S, t, p) {
      const D = S.dar, c = p.c;
      const G = D ? [96, 120] : [120, 140], O = D ? [272, 120] : [340, 140], kem = D ? [180, 290] : [340, 250];
      const rr = { adenom: [7, 7, 18, 7], hiper: 13, sek: 13, tumor: 6 }[c];
      let s = tiroit(S, G[0], G[1], D ? 1.05 : 1.3) + paratiroit(S, G[0], G[1], D ? 1.05 : 1.3, rr, c === 'tumor' ? { dolgu: 'paper', renk: 'muted' } : {});
      const pthYol = hat(G, kem, D ? 70 : 84, 44);
      if (c !== 'tumor') s += S.ok(pthYol, { renk: 'warn', w: 2.2, kesik: true }) + S.akis(pthYol, t, { renk: 'warn', n: 3, r: 3.4, hiz: 0.3 });
      // Kemik ve kemikten salınan kalsiyum
      s += kemik(S, kem[0], kem[1], D ? 0.95 : 1.05);
      if (c === 'tumor') [[-30, -2], [-8, 2], [18, -1]].forEach(([x, y]) => { s += `<ellipse cx="${kem[0] + x}" cy="${kem[1] + y}" rx="7" ry="4" style="fill:${S.renk('crit-soft')};stroke:${S.renk('crit')};stroke-width:1.4"/>`; });
      const caYol = [ [kem[0] + 40, kem[1] - 12], [kem[0] + 40, kem[1] - 60] ];
      if (c !== 'sek') s += S.ok(caYol, { renk: 'accent', w: 1.6 }) + S.akis(caYol, t, { renk: 'accent', n: 3, r: 3.6, hiz: 0.35 });
      if (c === 'sek') {
        s += sol(bobrek(S, O[0] - 28, O[1], 0.9, { dolgu: 'paper', renk: 'muted' }), 0.8) + sol(bagirsak(S, O[0] + 40, O[1] + 6, 0.75, 'muted'), 0.8)
          + S.ok(hat(O, G, 52, D ? 72 : 86), { renk: 'accent', w: 2.2, kesik: true }) + S.t(O[0], O[1] - 52, 'Ca ↓', { a: 'middle', c: 'b', renk: 'accent' });
      }
      if (c === 'tumor') {
        const [lx, ly] = O;
        s += yol(S, `M${lx} ${ly - 46} C${lx - 24} ${ly - 46} ${lx - 40} ${ly} ${lx - 40} ${ly + 30} C${lx - 40} ${ly + 48} ${lx - 10} ${ly + 48} ${lx + 2} ${ly + 38} C${lx + 8} ${ly + 16} ${lx + 8} ${ly - 24} ${lx} ${ly - 46} Z`, 'basic-soft', 'basic', 2)
          + yol(S, `M${lx + 10} ${ly - 46} C${lx + 34} ${ly - 46} ${lx + 50} ${ly} ${lx + 50} ${ly + 30} C${lx + 50} ${ly + 48} ${lx + 20} ${ly + 48} ${lx + 8} ${ly + 38}`, 'basic-soft', 'basic', 2)
          + `<circle cx="${lx - 18}" cy="${ly + 4}" r="9" style="fill:${S.renk('crit-soft')};stroke:${S.renk('crit')};stroke-width:2"/>`;
        const py = hat([lx - 18, ly + 4], kem, 14, 30);
        s += S.ok(py, { renk: 'crit', w: 2.2, kesik: true }) + S.akis(py, t, { renk: 'crit', n: 3, r: 3.4, hiz: 0.3 });
      }
      // Göstergeler
      const gx = D ? 150 : 530, gy = D ? 372 : 60, sev = { adenom: [0.85, 0.8], hiper: [0.85, 0.8], sek: [0.85, 0.25], tumor: [null, 0.85] }[c];
      const bar = (x, ad, v, renk) => {
        let g = S.kutu(x - 12, gy, 24, 100, { dolgu: 'paper', renk: 'line', r: 6 }) + S.cizgi([ [x - 18, gy + 50], [x + 18, gy + 50] ], { renk: 'muted', kesik: true });
        if (v != null) g += `<rect x="${x - 9}" y="${r1(gy + 100 - 100 * v)}" width="18" height="${r1(100 * v - 3)}" rx="4" style="fill:${S.renk(renk)};opacity:.8"/>`;
        else g += S.t(x, gy + 56, '?', { a: 'middle', c: 'b m' });
        return g + S.t(x, gy + 120, ad, MB);
      };
      s += bar(gx, 'PTH', sev[0], 'warn') + bar(gx + 60, 'Ca', sev[1], 'accent');
      const tani = { adenom: 'Una glándula grande: adenoma', hiper: 'Cuatro glándulas grandes: hiperplasia', sek: 'Aumento adaptativo de PTH', tumor: 'Péptido relacionado con la PTH, osteólisis' }[c];
      s += S.t(D ? 180 : 320, D ? 30 : 30, tani, { a: 'middle', c: 'b' });
      const ad = c === 'sek' ? ['Riñón, intestino', O[0], O[1] + 58] : c === 'tumor' ? ['Tumor de pulmón', O[0] + 5, O[1] - 56] : null;
      return s + S.t(G[0], G[1] + (D ? 82 : 98), 'Paratiroides', MKM) + S.t(kem[0] - (D ? 0 : 0), kem[1] + 38, c === 'tumor' ? 'Hueso: foco osteolítico' : 'Hueso', MKM)
        + (ad ? S.t(ad[1], ad[2], ad[0], MKM) : '') + (D ? '' : S.t(gx + 30, gy - 14, 'Nivel en sangre', MKM)) + (D ? S.t(gx + 30, gy - 14, 'Nivel en sangre', MKM) : '');
    },
    metin: (p) => YUKSEK[p.c]
  });

  /* ---------- 8) Albümin düşüşü ve kalsiyum ---------- */
  VIZ.kl14b_albumin = (el) => SEKIL.grafik(el, {
    baslik: 'Descenso del calcio total e ionizado cuando disminuye la albúmina',
    vb: [560, 280], vbDar: [360, 300],
    x: { min: 0, max: 2, ad: 'Caída de albúmina (g/dL)', adimlar: [0, 0.5, 1, 1.5, 2] },
    y: { min: 0, max: 1.6, ad: 'Caída de Ca (mg/dL)', adimlar: [0, 0.4, 0.8, 1.2, 1.6] },
    param: [{ id: 'azalma', ad: 'Caída de albúmina', min: 0, max: 2, adim: 0.1, deger: 1, birim: 'g/dL' }],
    egriler: [
      { f: (x) => 0.8 * x, renk: 'clin', ad: 'Ca total', adYer: 0.7 },
      { f: () => 0.02, renk: 'accent', ad: 'Ca ionizado', kesik: true, adYer: 0.8 }
    ],
    ek: (S, p, X, Y) => S.cizgi([ [X(p.azalma), Y(0)], [X(p.azalma), Y(0.8 * p.azalma)], [X(0), Y(0.8 * p.azalma)] ], { renk: 'clin', kesik: true, w: 1.4 })
      + S.t(X(1) + 6, Y(0.8) - 8, '1 g/dL → 0,8 mg/dL', { c: 'k b', renk: 'clin' }),
    noktalar: (p) => [{ x: p.azalma, y: 0.8 * p.azalma, renk: 'clin' }, { x: p.azalma, y: 0.02, renk: 'accent' }],
    okuma: (p) => `Si la albúmina disminuye ${p.azalma.toLocaleString('es-ES')} g/dL, el descenso calculado del calcio total es de <b>${(0.8 * p.azalma).toLocaleString('es-ES', { maximumFractionDigits: 2 })} mg/dL</b>; el calcio ionizado efectivo no cambia. [[K7 s. 1425]]`
  });

  VIZ.kl14b_trousseau = (el) => SEKIL.cizim(el, {
    baslik: 'Manguito en el brazo y espasmo carpiano en el signo de Trousseau',
    giris: 'Seleccione el manguito del brazo y la postura que adopta la mano. [[K7 s. 1425]]',
    gorunumler: [{
      ad: 'Miembro superior', resim: '../img/klinik/14b-trousseau.webp', en: 1024, boy: 512,
      noktalar: [
        { x: 130, y: 248, ad: 'Manguito del brazo', metin: 'El manguito se infla durante 3 min por encima de la presión arterial sistólica. [[K7 s. 1425]]' },
        { x: 838, y: 255, ad: 'Espasmo carpiano', metin: 'La aparición de espasmo carpiano en la mano tras inflar el manguito es el signo de Trousseau. [[K7 s. 1425]]' }
      ]
    }]
  });

  VIZ.kl14b_boyun_res = (el) => SEKIL.cizim(el, {
    baslik: 'Anatomía de la cirugía tiroidea: paratiroides, nervios y glotis',
    giris: 'Examine las glándulas paratiroides y los nervios recurrentes en la cara posterior del tiroides y el aspecto de la glotis en la laringoscopia directa. [[K7 s. 1418–1419]]',
    gorunumler: [
      {
        ad: 'Cara posterior del tiroides y nervios', resim: '../img/klinik/14b-tiroit-arka.webp', en: 1024, boy: 1024, kirp: [106, 70, 818, 852],
        noktalar: [
          { x: 705, y: 590, ad: 'Lóbulo tiroideo derecho', metin: 'La tiroidectomía es la operación en la que se extirpa esta glándula; sus complicaciones son la parálisis nerviosa, el hematoma de la herida y el hipoparatiroidismo. [[K7 s. 1418–1419]]' },
          { x: 318, y: 590, ad: 'Lóbulo tiroideo izquierdo', metin: 'Tras la tiroidectomía, el hematoma de la herida puede comprimir la tráquea y obstruir con rapidez la vía aérea; puede ser necesario retirar de inmediato los puntos de sutura. [[K7 s. 1419]]' },
          { x: 360, y: 598, ad: 'Paratiroides superior', metin: 'Si se extirpan accidentalmente las cuatro glándulas paratiroides, se produce hipoparatiroidismo. [[K7 s. 1419]]' },
          { x: 655, y: 768, ad: 'Paratiroides inferior', metin: 'La extirpación involuntaria de las cuatro glándulas causa hipocalcemia aguda en 12–72 h. [[K7 s. 1419]]' },
          { x: 618, y: 550, ad: 'Nervio laríngeo recurrente', metin: 'La parálisis del nervio laríngeo recurrente causa disfonía si es unilateral, y afonía y estridor si es bilateral. [[K7 s. 1418–1419]]' },
          { x: 765, y: 650, ad: 'Arteria tiroidea', metin: 'La hemorragia de la herida puede formar un hematoma y comprimir la tráquea; el hematoma puede distorsionar la anatomía de la vía aérea y dificultar la intubación. [[K7 s. 1419]]' },
          { x: 512, y: 695, ad: 'Esófago y tráquea', metin: 'El hematoma de la herida puede comprimir la tráquea y obstruir la vía aérea, sobre todo en la traqueomalacia. Primero se abre la herida, se evacua el coágulo y después se valora la necesidad de reintubación. [[K7 s. 1419]]' }
        ]
      },
      {
        ad: 'Glotis en la laringoscopia directa', resim: '../img/klinik/14b-glottis.webp', en: 1024, boy: 1024,
        noktalar: [
          { x: 512, y: 175, ad: 'Epiglotis', metin: 'La función de las cuerdas puede valorarse con laringoscopia tras la «extubación profunda»; rara vez es necesario. [[K7 s. 1419]]' },
          { x: 575, y: 480, ad: 'Cuerda vocal verdadera derecha', metin: 'La parálisis unilateral del nervio recurrente causa disfonía; la inmovilidad de una o de ambas cuerdas puede exigir reintubación y exploración de la herida. [[K7 s. 1418–1419]]' },
          { x: 450, y: 480, ad: 'Cuerda vocal verdadera izquierda', metin: 'La parálisis bilateral causa afonía y estridor. [[K7 s. 1418–1419]]' },
          { x: 512, y: 560, ad: 'Hendidura glótica', metin: 'Esta imagen muestra una glotis normal y abierta; en el paciente con inmovilidad de las cuerdas el aspecto cambia. [[K7 s. 1419]]' },
          { x: 618, y: 760, ad: 'Cartílagos aritenoides', metin: 'La inmovilidad de las cuerdas puede exigir reintubación y exploración de la herida. [[K7 s. 1419]]' },
          { x: 360, y: 455, ad: 'Pliegue ventricular (cuerda falsa)', metin: 'La cuerda falsa es el pliegue rosado situado junto a la cuerda verdadera; con esta imagen se valora la función de las cuerdas en la laringoscopia. [[K7 s. 1419]]' }
        ]
      }
    ]
  });
})();
