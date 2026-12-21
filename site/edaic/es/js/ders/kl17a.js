(function () {
  'use strict';
  const VIZ = window.VIZ;

  VIZ.kl17a_femur_atlas22 = el => SEKIL.cizim(el, {
    baslik: 'Fémur proximal y cápsula articular',
    giris: 'Siga la inserción anterior de la cápsula para comparar los niveles de fractura. [[K7 s. 1506–1507]]',
    gorunumler: [{ ad: 'Fémur proximal y cápsula articular', resim: '../img/klinik/17a-kalca-kapsul.webp', en: 1024, boy: 1024,
      noktalar: [
        { x: 514, y: 296, ad: 'Cabeza femoral', metin: 'La superficie articular redondeada se aloja en el acetábulo. [[K7 s. 1506–1507]]' },
        { x: 362, y: 430, ad: 'Cuello femoral', metin: 'Una fractura transcervical atraviesa el cuello. [[K7 s. 1506–1507]]' },
        { x: 438, y: 206, ad: 'Cápsula articular', metin: 'La capa azul translúcida representa la cápsula. [[K7 s. 1506–1507]]' },
        { x: 184, y: 366, ad: 'Trocánter mayor', metin: 'Es la prominencia lateral del fémur. [[K7 s. 1506–1507]]' },
        { x: 292, y: 536, ad: 'Línea intertrocantérica', metin: 'Siga la línea de inserción anterior de la cápsula. [[K7 s. 1506–1507]]' },
        { x: 386, y: 638, ad: 'Trocánter menor', metin: 'Se sitúa bajo el cuello, en el lado medial. [[K7 s. 1506–1507]]' },
        { x: 246, y: 774, ad: 'Región subtrocantérica', metin: 'Esta región queda por debajo del trocánter menor. [[K7 s. 1506–1507]]' }
      ]
    }]
  });

  VIZ.kl17a_turnike_atlas22 = el => SEKIL.cizim(el, {
    baslik: 'Sistema de torniquete neumático',
    giris: 'Siga la conexión entre el manguito y la unidad de control. [[K7 s. 1501]]',
    gorunumler: [{ ad: 'Sistema de torniquete neumático', resim: '../img/klinik/17a-turnike.webp', en: 1024, boy: 683,
      noktalar: [
        { x: 186, y: 398, ad: 'Manguito del torniquete', metin: 'El manguito ancho rodea la parte proximal del muslo. [[K7 s. 1501]]' },
        { x: 328, y: 226, ad: 'Tubo de aire', metin: 'El tubo conecta el manguito con la fuente de presión. [[K7 s. 1501]]' },
        { x: 548, y: 124, ad: 'Unidad de control', metin: 'La unidad regula la presión del manguito. [[K7 s. 1501]]' },
        { x: 716, y: 450, ad: 'Extremidad distal', metin: 'Observe la zona distal al manguito y la posición de la rodilla. [[K7 s. 1501]]' }
      ]
    }]
  });

  VIZ.kl17a_bcis_atlas22 = el => SEKIL.cizim(el, {
    baslik: 'Fijación del vástago femoral',
    giris: 'El vástago cementado está a la izquierda y el no cementado a la derecha. Los colores son esquemáticos. [[K7 s. 1500]]',
    gorunumler: [{ ad: 'Fijación del vástago femoral', resim: '../img/klinik/17a-kalca-protezi.webp', en: 1024, boy: 1024,
      noktalar: [
        { x: 252, y: 372, ad: 'Vástago femoral', metin: 'El vástago metálico penetra en el canal medular. [[K7 s. 1500]]' },
        { x: 206, y: 264, ad: 'Manto de cemento', metin: 'La capa turquesa representa el cemento entre el vástago y el hueso. [[K7 s. 1500]]' },
        { x: 132, y: 220, ad: 'Hueso esponjoso', metin: 'Observe el patrón trabecular de la metáfisis. [[K7 s. 1500]]' },
        { x: 240, y: 932, ad: 'Canal medular', metin: 'Siga el canal por debajo de la punta del vástago. [[K7 s. 1500]]' },
        { x: 732, y: 328, ad: 'Superficie porosa', metin: 'La porción rugosa del vástago derecho contacta directamente con el hueso. [[K7 s. 1500]]' },
        { x: 884, y: 96, ad: 'Cabeza protésica', metin: 'La cabeza esférica se asienta en el cuello de la prótesis. [[K7 s. 1500]]' }
      ]
    }]
  });


  /* ---------- ortak çizim yardımcıları ---------- */
  const P = (S, d, o = {}) => `<path d="${d}" style="fill:${S.renk(o.f || 'none')};stroke:${S.renk(o.s || 'ink')};stroke-width:${o.w ?? 1.6};opacity:${o.op ?? 1};stroke-linejoin:round;stroke-linecap:round${o.kesik ? ';stroke-dasharray:6 5' : ''}"/>`;
  const G = (x, y, k, ic) => `<g transform="translate(${x},${y}) scale(${k})">${ic}</g>`;
  const tup = (S, d, r, w) => P(S, d, { s: r, w }) + P(S, d, { s: r + '-soft', w: w - 4 });
  const sm = (a, b, x) => { const u = Math.max(0, Math.min(1, (x - a) / (b - a))); return u * u * (3 - 2 * u); };
  const pl = (pts) => 'M' + pts.map((p) => p[0].toFixed(1) + ' ' + p[1].toFixed(1)).join('L');
  const kabarcik = (S, x, y, tip, r = 4) => {
    const rr = { yag: ['warn-soft', 'warn'], ilik: ['crit-soft', 'crit'], cim: ['accent-soft', 'accent'], hava: ['paper', 'muted'] }[tip];
    return S.daire(x, y, r, { dolgu: rr[0], renk: rr[1], w: 1.4 });
  };
  const TIPLER = ['yag', 'ilik', 'cim', 'hava'];

  /* ---- monitör: süpürmeli dalga izleri (EKG, SpO2, arter, PAB, kapnogram) ---- */
  function ekg(ph, mod, k) {
    const b = ((ph % 1) + 1) % 1;
    const p = b > 0.06 && b < 0.18 ? 0.16 * Math.sin(Math.PI * (b - 0.06) / 0.12) : 0;
    if (mod === 'bloqueo' && k > 0.8) return 0;                       // sinüs arresti
    if (mod === 'bloqueo' && k > 0.42) return p;                      // P var, QRS yok (kalp bloğu)
    let q = 0;
    if (b > 0.27 && b < 0.3) q = -0.15; else if (b >= 0.3 && b < 0.335) q = 1; else if (b >= 0.335 && b < 0.37) q = -0.32;
    let st = 0, T = 0;
    if (mod === 'st') { if (b >= 0.37 && b < 0.5) st = -0.28 * k; }
    if (b > 0.5 && b < 0.68) T = (mod === 'st' ? 0.3 - 0.55 * k : 0.3) * Math.sin(Math.PI * (b - 0.5) / 0.18);
    return p + q + st + T;
  }
  const nabiz = (ph) => { const b = ((ph % 1) + 1) % 1; return b < 0.18 ? Math.sin(Math.PI * b / 0.36) : Math.max(0, Math.sin(Math.PI / 2) * Math.exp(-(b - 0.18) * 4.2)) + (b > 0.32 && b < 0.42 ? 0.1 * Math.sin(Math.PI * (b - 0.32) / 0.1) : 0); };
  const kapno = (ph, yuk) => { const b = ((ph % 1) + 1) % 1; if (b < 0.08) return yuk * b / 0.08; if (b < 0.5) return yuk * (1 + 0.06 * (b - 0.08)); if (b < 0.56) return yuk * (1 - (b - 0.5) / 0.06); return 0; };

  function monitor(S, x, y, w, satirlar, t) {
    const rh = 64, h = satirlar.length * rh + 8, lx = 92, tx = x + lx, tw = w - lx - 8;
    let s = S.kutu(x, y, w, h, { dolgu: 'paper', renk: 'line', r: 10 });
    const imlec = (t * 0.16) % 1;
    satirlar.forEach((r, i) => {
      const y0 = y + 8 + i * rh, orta = y0 + rh / 2 - 4;
      s += S.t(x + 10, y0 + 22, r.ad, { c: 'b k', renk: r.renk }) + S.t(x + 10, y0 + 42, r.yon, { c: 'k', renk: r.renk });
      const N = 140; const a = [], b = [];
      for (let j = 0; j <= N; j++) {
        const u = j / N, k = sm(0.3, 0.85, u);
        const v = r.f(u, k);
        const pt = [tx + u * tw, orta - v * 22];
        if (u <= imlec) a.push(pt); else if (u > imlec + 0.04) b.push(pt);
      }
      if (b.length > 1) s += P(S, pl(b), { s: r.renk, w: 1.6, op: 0.28 });
      if (a.length > 1) s += P(S, pl(a), { s: r.renk, w: 2 });
      if (i) s += S.cizgi([[x + 8, y0], [x + w - 8, y0]], { renk: 'line', w: 1 });
    });
    return s;
  }

  /* ---------- 1) BCIS: femur boylamsal kesiti + basınç + emboli + klinik ---------- */
  const iL = (y) => 54 + (y - 80) * (24 / 105), iR = (y) => 140 - (y - 60) * (18 / 125);
  const mL = (y) => 56 + (y - 80) * (26 / 176), mR = (y) => 132 - (y - 64) * (22 / 192);
  const SPONG = (() => { const a = []; for (let y = 88; y <= 186; y += 9) for (let x = 58; x <= 140; x += 9) { const xx = x + ((y / 9) % 2) * 4; if (xx > iL(y) + 4 && xx < iR(y) - 4 && (xx < mL(y) - 4 || xx > mR(y) + 4)) a.push([xx, y]); } return a; })();

  function femurKesit(S, o) {
    const off = o.off || 0;
    let s = '';
    // kortikal kemik + iç boşluk
    s += P(S, 'M40 70 C52 110 62 140 64 180 L66 316 Q83 326 101 316 Q118 306 136 316 L136 180 C138 130 150 90 156 50 C158 36 148 28 136 30 C124 32 112 46 104 60 Z', { f: 'chip', s: 'muted', w: 2 });
    s += P(S, 'M54 80 C64 112 74 145 78 185 L80 314 L122 314 L122 185 C124 140 134 96 140 58 C140 48 132 44 126 48 C118 54 110 62 104 70 Z', { f: 'paper', s: 'muted', w: 1.2 });
    s += P(S, 'M78 190 L80 314 L122 314 L122 190 Z', { f: 'warn-soft', s: 'none', w: 0, op: 0.9 });
    SPONG.forEach(([x, y]) => { s += S.daire(x, y, 2.6, { dolgu: 'paper', renk: 'muted', w: 0.9 }); });
    [[90, 232], [108, 250], [96, 276], [113, 292], [88, 300]].forEach(([x, y]) => { s += kabarcik(S, x, y, 'yag', 3.2); });
    if (o.vent) {
      s += S.daire(129, 292, 5.5, { dolgu: 'paper', renk: 'ink', w: 1.4 });
      s += S.ok([[134, 292], [168, 300]], { renk: 'ok', w: 2.4 });
    }
    if (o.lavaj) {
      const ph = (o.t || 0) * 1.4;
      s += S.kutu(92, -8, 18, 40, { dolgu: 'line', renk: 'muted', r: 4 }) + S.cizgi([[101, 32], [101, 58]], { renk: 'muted', w: 4 });
      for (let k = 0; k < 4; k++) { const u = (ph + k / 4) % 1; s += S.cizgi([[101, 62 + u * 150], [101, 74 + u * 150]], { renk: 'basic', w: 2.4 }); s += S.cizgi([[96 - u * 6, 66 + u * 150], [92 - u * 8, 76 + u * 150]], { renk: 'basic', w: 1.4 }); }
    }
    if (o.cimento) s += P(S, 'M56 80 C68 118 79 160 82 256 Q96 284 110 256 C114 182 121 120 132 64 L110 62 Z', { f: 'accent-soft', s: 'accent', w: 1.4 });
    if (o.sap) {
      let g = '';
      g += S.cizgi([[90, 72], [44, 28]], { renk: 'muted', w: 11 }) + S.cizgi([[90, 72], [44, 28]], { renk: 'line', w: 7 });
      g += S.daire(36, 20, 22, { dolgu: 'line', renk: 'muted', w: 2 });
      const sapD = o.gozenek ? 'M56 82 C70 120 80 160 84 254 Q96 278 108 254 C112 182 118 120 130 66 L110 60 Z' : 'M60 82 C74 118 84 160 88 252 Q96 270 104 252 C108 180 114 120 124 70 L110 62 Z';
      g += P(S, sapD, { f: 'line', s: 'muted', w: 2 });
      if (o.gozenek) for (let y = 78; y < 150; y += 7) for (let x = mL(y) + 4; x < mR(y) - 3; x += 7) g += S.daire(x, y, 1.6, { dolgu: 'muted', renk: 'muted', w: 0.4 });
      s += `<g transform="translate(0,${-off})">${g}</g>`;
    }
    return s;
  }

  function basincSaati(S, cx, cy, r, v, tasma) {
    const a0 = 150, sw = 240, A = (val) => (a0 + sw * val / 600) * Math.PI / 180;
    const pt = (val, rr) => [cx + rr * Math.cos(A(val)), cy + rr * Math.sin(A(val))];
    const yay = (v1, v2, rr) => { const p1 = pt(v1, rr), p2 = pt(v2, rr); return `M${p1[0].toFixed(1)} ${p1[1].toFixed(1)} A${rr} ${rr} 0 ${sw * (v2 - v1) / 600 > 180 ? 1 : 0} 1 ${p2[0].toFixed(1)} ${p2[1].toFixed(1)}`; };
    let s = S.daire(cx, cy, r + 8, { dolgu: 'paper', renk: 'muted', w: 2 });
    s += P(S, yay(0, 500, r - 6), { s: 'line', w: 8 }) + P(S, yay(500, 600, r - 6), { s: 'crit', w: 8 });
    [0, 200, 400, 600].forEach((val) => { const a = pt(val, r - 14), b = pt(val, r + 2), c = pt(val, r - 28); s += S.cizgi([a, b], { renk: 'ink', w: 1.6 }) + S.t(c[0], c[1] + 5, String(val), { a: 'middle', c: 'k m' }); });
    const n = pt(v, r - 12);
    s += S.cizgi([[cx, cy], n], { renk: tasma ? 'crit' : 'ink', w: 3 }) + S.daire(cx, cy, 6, { dolgu: 'ink', renk: 'ink' });
    return s;
  }

  function bcisPanel(S, i, t) {
    let s = '';
    if (i === 0) {
      const pr = sm(0, 3.2, t % 5.5);
      // toz + monomer → ekzotermik
      for (let k = 0; k < 26; k++) { const x = 18 + (k * 37) % 62, y = 52 - ((k * 17) % 22) * Math.sin(Math.PI * ((x - 18) / 62)); s += S.daire(x, y, 2.2, { dolgu: 'muted', renk: 'muted', w: 0.4 }); }
      s += P(S, 'M12 56 Q49 18 86 56 Z', { f: 'chip', s: 'muted', w: 1.4, op: 0.6 });
      s += S.t(49, 78, 'Polvo de PMMA', { a: 'middle', c: 'k' }) + S.t(104, 44, '+', { a: 'middle', c: 'b' });
      s += P(S, 'M124 14 L146 14 L146 22 L152 30 L152 60 Q152 64 148 64 L122 64 Q118 64 118 60 L118 30 L124 22 Z', { f: 'paper', s: 'muted', w: 1.6 });
      s += P(S, 'M119 42 L151 42 L151 60 Q151 63 148 63 L122 63 Q119 63 119 60 Z', { f: 'basic-soft', s: 'none', w: 0 });
      s += S.t(135, 78, 'Monómero', { a: 'middle', c: 'k' });
      s += S.ok([[166, 40], [198, 40]], { renk: 'muted' });
      for (let k = 0; k < 3; k++) { const x = 214 + k * 16, f = 0.5 + 0.5 * Math.sin(t * 3 + k); s += P(S, `M${x} 60 q-6 -8 0 -16 q6 -8 0 -16 q-6 -8 0 -16`, { s: 'warn', w: 2.2, op: 0.4 + 0.6 * f }); }
      s += S.t(230, 78, 'Calor + expansión', { a: 'middle', c: 'k', renk: 'warn' });
      s += basincSaati(S, 180, 186, 74, pr * 560, pr * 560 > 500);
      s += S.t(180, 286, 'Presión intramedular (mmHg)', { a: 'middle', c: 'b k' });
      if (pr * 560 > 500) s += S.rozet(180, 236, '>500 mmHg', { dolgu: 'crit-soft', renk: 'crit' });
    } else if (i === 1) {
      // pulmoner kapiller yatak
      [[120, 26, 22], [175, 26, 22], [230, 26, 22], [148, 80, 18], [203, 80, 18], [120, 134, 22], [175, 134, 22], [230, 134, 22]].forEach(([x, y, r]) => { s += S.daire(x, y, r, { dolgu: 'basic-soft', renk: 'basic', w: 1.4 }); });
      const giris = [[0, 80], [70, 80]], kA = [[70, 80], [96, 56], [264, 56], [292, 80]], kB = [[70, 80], [96, 104], [264, 104], [292, 80]], cik = [[292, 80], [350, 80]];
      s += tup(S, pl(giris), 'basic', 14) + tup(S, pl(kA), 'crit', 9) + tup(S, pl(kB), 'crit', 9) + tup(S, pl(cik), 'crit', 13);
      s += P(S, pl([[152, 56], [264, 56], [292, 80]]), { s: 'muted', w: 5, op: 0.55 });
      [[140, 'yag'], [149, 'cim'], [131, 'ilik']].forEach(([x, tp]) => { s += kabarcik(S, x, 56, tp, 4.4); });
      for (let k = 0; k < 4; k++) { const u = (t * 0.35 + k / 4) % 1, pp = S.boyunca([[0, 80], [70, 80], [96, 56], [146, 56]], u); s += kabarcik(S, pp[0], pp[1], TIPLER[k], 3.8); }
      s += S.akis(kB, t, { renk: 'crit', n: 4, hiz: 0.35, r: 2.6 });
      s += S.t(4, 176, 'Los émbolos obstruyen los capilares → RVP ↑, shunt ↑', { c: 'b k', renk: 'crit' });
      // sistemik arteriyol: monomer vazodilatasyonu
      const gen = 11 + 6 * (0.5 + 0.5 * Math.sin(t * 1.3));
      s += S.t(4, 202, 'Monómero residual → vasodilatación, RVS ↓', { c: 'b k', renk: 'basic' });
      s += P(S, `M10 ${236 - gen} C120 ${236 - gen - 3} 240 ${236 - gen - 3} 350 ${236 - gen} L350 ${236 + gen} C240 ${236 + gen + 3} 120 ${236 + gen + 3} 10 ${236 + gen} Z`, { f: 'crit-soft', s: 'none', w: 0 });
      s += P(S, `M10 ${236 - gen} C120 ${236 - gen - 3} 240 ${236 - gen - 3} 350 ${236 - gen}`, { s: 'crit', w: 4 }) + P(S, `M10 ${236 + gen} C120 ${236 + gen + 3} 240 ${236 + gen + 3} 350 ${236 + gen}`, { s: 'crit', w: 4 });
      for (let k = 0; k < 5; k++) { const u = (t * 0.2 + k / 5) % 1, x = 14 + u * 200; s += P(S, `M${x} 232 l4 -4 l4 4 l-4 4 Z`, { f: 'accent', s: 'accent', w: 1 }); }
      [[262, 234], [270, 229], [270, 240], [279, 234], [286, 228], [286, 241]].forEach(([x, y]) => { s += `<ellipse cx="${x}" cy="${y}" rx="5" ry="3.2" style="fill:${S.renk('warn-soft')};stroke:${S.renk('warn')};stroke-width:1.2"/>`; });
      s += S.t(4, 284, 'Tromboplastina → agregados plaquetarios', { c: 'b k', renk: 'warn' });
    } else if (i === 2) {
      s += monitor(S, 0, 0, 360, [
        { ad: 'ECG', yon: 'bloqueo / parada', renk: 'ok', f: (u, k) => ekg(u * 7, 'bloqueo', k) },
        { ad: 'SpO₂', yon: '↓ shunt', renk: 'basic', f: (u, k) => (1 - 0.65 * k) * nabiz(u * 7) - 0.4 },
        { ad: 'PA', yon: '↓ RVS, GC', renk: 'crit', f: (u, k) => (1 - 0.6 * k) * 1.1 * nabiz(u * 7 - 0.05) - 0.5 - 0.5 * k },
        { ad: 'PAP', yon: '↑ RVP', renk: 'warn', f: (u, k) => (0.5 + 0.4 * k) * nabiz(u * 7 - 0.05) - 0.4 + 0.75 * k }
      ], t);
    } else {
      s += G(14, 6, 0.5, femurKesit(S, { sap: true, cimento: true }));
      s += G(186, 6, 0.5, femurKesit(S, { sap: true, gozenek: true }));
      s += S.t(54, 186, 'Cementada', { a: 'middle', c: 'b k', renk: 'accent' }) + S.t(54, 204, '>80 años, osteoporosis', { a: 'middle', c: 'k' });
      s += S.t(226, 186, 'No cementada', { a: 'middle', c: 'b k' }) + S.t(226, 204, 'joven, buena calidad ósea', { a: 'middle', c: 'k' });
      // anestezi önlemleri: O2 akımölçer, IV torba, arter izi
      s += S.kutu(20, 222, 16, 58, { dolgu: 'paper', renk: 'muted', r: 6 }) + S.daire(28, 236 + 8 * Math.sin(t * 2), 5, { dolgu: 'ok', renk: 'ok' });
      s += S.t(44, 250, 'FiO₂ ↑', { c: 'b k', renk: 'ok' }) + S.t(44, 268, 'antes de cementar', { c: 'k' });
      s += P(S, 'M176 222 L204 222 Q210 222 210 230 L210 262 Q210 270 202 270 L178 270 Q170 270 170 262 L170 230 Q170 222 176 222 Z', { f: 'basic-soft', s: 'basic', w: 1.6 }) + S.cizgi([[190, 270], [190, 290]], { renk: 'basic', w: 2 });
      s += S.t(220, 250, 'Euvolemia', { c: 'b k', renk: 'basic' }) + S.t(220, 268, 'Control de PA', { c: 'k' });
    }
    return s;
  }

  const BCIS_AD = ['Polimerización', 'Émbolos y monómero', 'Cuadro clínico', 'Prevención'];
  const BCIS_METIN = [
    'Al mezclar el polvo de PMMA con el monómero líquido se inicia una polimerización exotérmica; el cemento, al endurecerse y expandirse, se ancla en el hueso esponjoso. Al avanzar el vástago, la presión intramedular puede superar los 500 mmHg. [[K7 s. 1500]]',
    'La presión elevada empuja grasa, médula ósea, cemento y aire hacia las venas medulares; los émbolos quedan atrapados en los capilares pulmonares. El monómero residual reduce la RVS por vasodilatación sistémica; la tromboplastina tisular forma agregados plaquetarios y microtrombos. [[K7 s. 1500]]',
    'Signos del SICO en el monitor: hipoxia por aumento del cortocircuito, hipotensión, hipertensión pulmonar por aumento de la RVP, gasto cardiaco bajo y arritmias, como el bloqueo cardiaco o la parada sinusal. La embolia es más frecuente al colocar el componente femoral; la mayoría de los pacientes no presenta una respuesta adversa. [[K7 s. 1497]][[K7 s. 1500]]',
    'Medida quirúrgica: orificio de ventilación en el fémur distal y lavado a alta presión del canal femoral; también puede elegirse un componente femoral no cementado. Anestesia: se aumenta la FiO₂ antes de cementar y se vigilan la euvolemia y la presión arterial. La prótesis cementada se prefiere en pacientes de >80 años con osteoporosis; la no cementada, en pacientes jóvenes con buena calidad ósea. [[K7 s. 1500–1501]]'
  ];

  VIZ.kl17a_bcis = (el) => SEKIL.adim(el, {
    baslik: 'Pasos del síndrome de implantación de cemento óseo',
    vb: [640, 340], vbDar: [360, 676], hareket: true, oto: false,
    adimlar: BCIS_AD.map((ad, i) => ({
      ad, metin: BCIS_METIN[i],
      ciz: (S, t) => {
        const dar = S.dar;
        const K = 0.85, fx = dar ? 112 : 34, fy = dar ? 62 : 56;
        const off = i === 0 ? 60 * (1 - sm(0, 3.2, t % 5.5)) : 0;
        let s = G(fx, fy, K, femurKesit(S, { sap: i !== 3, cimento: i !== 3, off, vent: i === 3, lavaj: i === 3, t }));
        // venöz çıkış ve emboli yolu
        const ex = fx + 136 * K, ey = fy + 228 * K;
        if (i === 1 || i === 2) {
          const yol = dar ? [[ex - 12, ey], [ex + 26, ey], [ex + 26, 352], [8, 352], [8, 372 + 80], [12, 372 + 80]] : [[ex - 12, ey], [ex + 26, ey], [ex + 26, 98], [236, 98]];
          if (i === 1) s += tup(S, pl(yol), 'basic', 12);
          else s += tup(S, pl(yol.slice(0, 3)), 'basic', 12);
          for (let k = 0; k < 5; k++) { const u = (t * 0.22 + k / 5) % 1, pp = S.boyunca(i === 1 ? yol : yol.slice(0, 3), u); s += kabarcik(S, pp[0], pp[1], TIPLER[k % 4], 3.6); }
        }
        if (i === 0) {
          const pr = sm(0, 3.2, t % 5.5);
          const ok = pr > 0.85;
          s += S.t(fx + 150 * K, fy + 250 * K, ok ? ['Presión', '>500 mmHg'] : ['Vástago', 'avanza'], { c: 'b k', renk: ok ? 'crit' : 'ink', lh: 16 });
        }
        if (i === 3) {
          s += S.t(fx + 172 * K, fy + 284 * K, ['Orificio', 'de ventilación'], { c: 'b k', renk: 'ok', lh: 15 });
          s += S.t(fx + 118 * K, fy - 4, 'Lavado', { c: 'b k', renk: 'basic' });
        }
        const px = dar ? 0 : 236, py = dar ? 372 : 10, k = dar ? 1 : 1.1;
        return s + G(px, py, k, bcisPanel(S, i, t));
      }
    }))
  });

  /* ---------- 2) Pnömatik turnike: manşon + damarlar + zaman izi ---------- */
  const TUR_METIN = {
    sis: 'La exanguinación y el inflado (PAS + ~100 mmHg) desplazan rápidamente la sangre de la extremidad a la circulación central. Con la exanguinación bilateral de miembros inferiores aumentan la PVC y la presión arterial; puede tolerarse mal en pacientes con baja distensibilidad ventricular y disfunción diastólica. En cirugía pediátrica de miembros inferiores puede subir la temperatura corporal. [[K7 s. 1501]]',
    uzun: 'En el paciente despierto el dolor aparece en pocos minutos; aunque el bloqueo regional cubra la incisión, el dolor aumenta progresivamente y puede requerir analgesia i.v. adicional o AG. Bajo AG, tras ~1 h la PAM sube de forma gradual (hipertensión, taquicardia, sudoración). Influyen la duración, la técnica, la extensión del bloqueo, la elección y dosis del AL y los coadyuvantes; un inflado de >2 h conlleva riesgo de isquemia muscular, rabdomiólisis y neuropatía. [[K7 s. 1501–1502]]',
    ind: 'El desinflado alivia de inmediato el dolor y la hipertensión; la PVC y la presión arterial pueden caer bruscamente, la frecuencia cardiaca aumenta y la temperatura central desciende. El paso a la circulación de los metabolitos acumulados en la extremidad isquémica eleva la PaCO₂, el ETCO₂, el lactato y el K⁺ (en ventilación espontánea, ↑ ventilación minuto; rara vez, arritmia). La estasis puede causar TVP; en la ETE se ven émbolos miliares y, rara vez, TEP masivo. [[K7 s. 1502]]',
    orak: 'En la drepanocitosis el torniquete se ha usado con seguridad; sin embargo, deben mantenerse con cuidado la oxigenación, la normocapnia o hipocapnia, la hidratación y la normotermia. [[K7 s. 1502]]'
  };

  function turUst(S, t, p, W) {
    const dar = S.dar, f = p.d, dk = p.dk, sisik = f !== 'ind';
    const isk = f === 'ind' ? 0.15 : f === 'sis' ? 0.1 : Math.min(1, dk / 150);
    let s = '';
    const x0 = dar ? 12 : 170, x1 = W - 12, ya = dar ? 168 : 66, yv = dar ? 204 : 104;
    const cx0 = dar ? 140 : 310, cx1 = cx0 + (dar ? 70 : 80), cy0 = ya - 34, cy1 = yv + 34;
    // distal iskemik doku zemini
    s += S.kutu(cx1 + 6, cy0 + 6, x1 - cx1 - 6, cy1 - cy0 - 12, { dolgu: 'crit-soft', renk: 'none', r: 14 }).replace('opacity:1', `opacity:${(0.15 + 0.75 * isk).toFixed(2)}`);
    s += S.kutu(x0, cy0 + 6, cx0 - x0 - 6, cy1 - cy0 - 12, { dolgu: 'ok-soft', renk: 'none', r: 14 }).replace('opacity:1', 'opacity:0.35');
    // damarlar: manşon altında daralır
    const sik = sisik ? 1 : 0;
    const damar = (y, r, rk) => {
      const n = sik ? 2 : r;
      return P(S, `M${x0} ${y - r} L${cx0 - 4} ${y - r} C${cx0 + 10} ${y - r} ${cx0 + 10} ${y - n} ${cx0 + 20} ${y - n} L${cx1 - 20} ${y - n} C${cx1 - 10} ${y - n} ${cx1 - 10} ${y - r} ${cx1 + 4} ${y - r} L${x1} ${y - r} L${x1} ${y + r} L${cx1 + 4} ${y + r} C${cx1 - 10} ${y + r} ${cx1 - 10} ${y + n} ${cx1 - 20} ${y + n} L${cx0 + 20} ${y + n} C${cx0 + 10} ${y + n} ${cx0 + 10} ${y + r} ${cx0 - 4} ${y + r} L${x0} ${y + r} Z`, { f: rk + '-soft', s: rk, w: 2 });
    };
    s += damar(ya, 9, 'crit') + damar(yv, 11, 'basic');
    // sinir (manşon altında ezilir)
    s += P(S, `M${x0} ${(ya + yv) / 2} L${x1} ${(ya + yv) / 2}`, { s: 'warn', w: 3, op: 0.8 });
    // akış
    if (f === 'sis') {
      s += S.akis([[x1 - 6, yv], [x0 + 6, yv]], t, { renk: 'basic', n: 6, hiz: 0.45, r: 3.6 });
      s += S.ok([[x0 + 60, cy0 - 10], [x0 + 8, cy0 - 10]], { renk: 'basic', w: 2.4 });
    } else if (f === 'ind') {
      s += S.akis([[x1 - 6, yv], [x0 + 6, yv]], t, { renk: 'crit', n: 7, hiz: 0.5, r: 3.6 });
      s += S.akis([[x0 + 6, ya], [x1 - 6, ya]], t, { renk: 'crit', n: 5, hiz: 0.45, r: 3 });
    } else s += S.akis([[x0 + 6, ya], [cx0 - 8, ya]], t, { renk: 'crit', n: 3, hiz: 0.4, r: 3 });
    // metabolit birikimi (CO2, K+, laktat)
    const nm = f === 'ind' ? 0 : f === 'sis' ? 0 : Math.round(3 + 12 * isk);
    for (let k = 0; k < nm; k++) { const xx = cx1 + 18 + ((k * 53) % Math.max(40, x1 - cx1 - 36)), yy = cy0 + 14 + ((k * 29) % (cy1 - cy0 - 28)); s += S.daire(xx, yy, 3, { dolgu: 'warn', renk: 'warn', w: 0.8 }); }
    if (f === 'ind') for (let k = 0; k < 6; k++) { const u = (t * 0.3 + k / 6) % 1; s += S.daire(x1 - 20 - u * (x1 - x0 - 30), cy0 + 12 + (k % 3) * 10, 3, { dolgu: 'warn', renk: 'warn', w: 0.8 }); }
    // manşon
    const kal = sisik ? 1 : 0.35;
    s += S.kutu(cx0, cy0 - 6 * kal, cx1 - cx0, cy1 - cy0 + 12 * kal, { dolgu: sisik ? 'clin-soft' : 'paper', renk: sisik ? 'clin' : 'muted', r: 12, w: 2.4, kesik: !sisik }).replace('opacity:1', 'opacity:0.72');
    s += S.kutu(cx0 + 8, cy0 + 4, cx1 - cx0 - 16, cy1 - cy0 - 8, { dolgu: 'none', renk: sisik ? 'clin' : 'line', r: 8, w: 1 });
    // kontrol ünitesi + hortum
    const ux = dar ? 12 : 14, uy = dar ? 10 : 14, uw = dar ? 132 : 128, uh = 74;
    s += S.kutu(ux, uy, uw, uh, { dolgu: 'paper', renk: 'muted', r: 10, w: 2 });
    s += S.kutu(ux + 10, uy + 10, uw - 20, 32, { dolgu: sisik ? 'clin-soft' : 'chip', renk: 'line', r: 5 });
    s += S.t(ux + uw / 2, uy + 32, sisik ? 'PAS + 100' : '0 mmHg', { a: 'middle', c: 'b', renk: sisik ? 'clin' : 'muted' });
    s += S.daire(ux + 22, uy + 58, 7, { dolgu: 'chip', renk: 'muted' }) + S.daire(ux + 44, uy + 58, 7, { dolgu: 'chip', renk: 'muted' });
    s += S.t(ux + 60, uy + 63, f === 'ind' ? 'desinflado' : dk + ' min', { c: 'b k', renk: dk > 120 && f !== 'ind' ? 'crit' : 'ink' });
    s += P(S, `M${ux + uw} ${uy + 40} C${cx0 - 20} ${uy + 40} ${(cx0 + cx1) / 2} ${uy + 30} ${(cx0 + cx1) / 2} ${cy0 - 6 * kal}`, { s: 'muted', w: 4 });
    // etiketler
    s += S.t(x0 + 4, cy1 + 22, 'proximal', { c: 'k m' }) + S.t(x1 - 4, cy1 + 22, 'distal', { a: 'end', c: 'k m' });
    if (!dar) s += S.t(x0 + 4, cy0 - 18, f === 'sis' ? 'paso a la circulación central' : 'arteria · nervio · vena', { c: 'k', renk: f === 'sis' ? 'basic' : 'muted' });
    else if (f === 'sis') s += S.t(x0 + 70, cy0 - 6, 'flujo central', { c: 'k', renk: 'basic' });
    if (f === 'uzun' || f === 'orak') s += S.t(x1 - 8, cy0 - 4 + (dar ? 0 : 0), dk > 120 ? 'isquemia: CO₂, K⁺, lactato' : 'se acumulan CO₂, K⁺, lactato', { a: 'end', c: 'b k', renk: dk > 120 ? 'crit' : 'warn' });
    if (f === 'ind') s += S.t(x1 - 8, cy0 - 4, 'lavado metabólico →', { a: 'end', c: 'b k', renk: 'crit' });
    return s;
  }

  function turGrafik(S, t, p, gx, gy, gw, gh) {
    const f = p.d, dk = p.dk;
    const X = (m) => gx + m / 150 * gw, Y = (v) => gy + gh - v * gh;
    let s = '';
    s += P(S, `M${X(120)} ${gy} L${X(150)} ${gy} L${X(150)} ${gy + gh} L${X(120)} ${gy + gh} Z`, { f: 'crit-soft', s: 'none', w: 0, op: 0.6 });
    s += S.cizgi([[gx, gy], [gx, gy + gh], [gx + gw, gy + gh]], { renk: 'muted', w: 1.4 });
    [0, 30, 60, 90, 120, 150].forEach((m) => { s += S.cizgi([[X(m), gy + gh], [X(m), gy + gh + 5]], { renk: 'muted', w: 1 }) + S.t(X(m), gy + gh + 20, String(m), { a: 'middle', c: 'k m' }); });
    s += S.t(gx + gw, gy + gh + 38, 'tiempo de inflado (min)', { a: 'end', c: 'k m' });
    s += S.cizgi([[X(60), gy], [X(60), gy + gh]], { renk: 'warn', w: 1.4, kesik: true }) + S.t(X(60) + 4, gy + 12, '~1 h', { c: 'b k', renk: 'warn' });
    s += S.t(X(120) + 4, gy + 12, '>2 h', { c: 'b k', renk: 'crit' });
    const egri = (fn, rk, o = {}) => { const a = []; for (let m = 0; m <= 150; m += 1.5) { const v = fn(m); if (v != null) a.push([X(m), Y(v)]); } return a.length > 1 ? P(S, pl(a), { s: rk, w: o.w || 2.6, kesik: o.kesik }) : ''; };
    const oab = (m) => 0.32 + 0.42 * sm(55, 140, m);
    if (f === 'sis') {
      s += egri((m) => (m < 2 ? 0.3 : 0.52 - 0.04 * sm(2, 150, m)), 'basic') + egri((m) => 0.3, 'muted', { w: 1.6, kesik: true }) + S.t(X(150) - 4, Y(0.3) + 18, 'basal', { a: 'end', c: 'k m' });
      s += S.t(X(10), Y(0.52) - 10, 'PVC / PA (exanguinación bilateral)', { c: 'b k', renk: 'basic' });
    } else if (f === 'uzun' || f === 'orak') {
      if (f === 'orak') s += P(S, `M${X(0)} ${Y(0.45)} L${X(150)} ${Y(0.45)} L${X(150)} ${Y(0.15)} L${X(0)} ${Y(0.15)} Z`, { f: 'ok-soft', s: 'none', w: 0, op: 0.5 });
      s += egri(oab, 'crit');
      s += S.t(X(64), Y(oab(64)) - 12 - (S.dar ? 22 : 0), 'PAM (AG)', { c: 'b k', renk: 'crit' });
      if (f === 'uzun') {
        s += egri((m) => 0.18 + 0.62 * (1 - Math.exp(-m / 6)), 'warn', { w: 2, kesik: true });
        s += egri((m) => 0.12 + 0.5 * sm(10, 150, m), 'clin', { w: 2, kesik: true });
        s += S.t(X(14), Y(0.84) - 6, 'dolor: despierto', { c: 'k', renk: 'warn' }) + S.t(X(150) - 4, Y(0.62) + 18, 'regional', { a: 'end', c: 'k', renk: 'clin' });
      } else {
        s += S.t(X(4), Y(0.15) - 6, 'Objetivos: O₂ · CO₂ · hidratación · Tª', { c: 'b k', renk: 'ok' });
      }
    } else {
      const ind = Math.max(dk, 15);
      s += egri((m) => (m < ind ? oab(m) : 0.12 + (oab(ind) - 0.12) * 0 + 0.2 * sm(ind + 4, ind + 30, m) + Math.max(0, oab(ind) - 0.12) * Math.exp(-(m - ind) * 1.2)), 'crit');
      s += egri((m) => (m < ind ? 0.2 : 0.2 + 0.32 * Math.exp(-(m - ind) / 14) * sm(ind, ind + 2, m)), 'warn', { w: 2.2 });
      s += S.cizgi([[X(ind), gy], [X(ind), gy + gh]], { renk: 'ok', w: 2 }) + S.t(X(ind) + 4, gy + 30, 'desinflado', { c: 'b k', renk: 'ok' });
      s += S.t(X(Math.min(ind + 6, 112)), Y(0.56) - 4, 'ETCO₂ ↑', { c: 'b k', renk: 'warn' });
      s += S.t(X(Math.min(ind + 6, 112)), Y(0.08) + 4, 'PA ↓', { c: 'b k', renk: 'crit' });
    }
    if (f !== 'ind') s += S.cizgi([[X(dk), gy], [X(dk), gy + gh]], { renk: 'accent', w: 2 }) + S.daire(X(dk), gy + gh, 5, { dolgu: 'accent', renk: 'accent' });
    s += S.t(gx - 8, gy + 4, 'relativo', { a: 'end', c: 'k m' });
    return s;
  }

  VIZ.kl17a_turnike = (el) => SEKIL.sahne(el, {
    baslik: 'Efectos del torniquete neumático según la fase',
    vb: [640, 400], vbDar: [380, 600], hareket: true,
    secenek: { id: 'd', ad: 'Fase del torniquete', liste: [{ d: 'sis', ad: 'Exanguinación' }, { d: 'uzun', ad: 'Inflado prolongado' }, { d: 'ind', ad: 'Tras el desinflado' }, { d: 'orak', ad: 'Drepanocitosis' }] },
    param: [{ id: 'dk', ad: 'Tiempo de inflado', min: 0, max: 150, adim: 15, deger: 60, birim: 'min' }],
    ciz: (S, t, p) => {
      const W = S.w;
      return turUst(S, t, p, W) + (S.dar ? turGrafik(S, t, p, 54, 300, W - 74, 220) : turGrafik(S, t, p, 66, 186, W - 90, 150));
    },
    metin: (p) => TUR_METIN[p.d]
  });

  /* ---------- 3) Yağ embolisi sendromu ---------- */
  function uzunKemik(S, o = {}) {   // yerel 300×90, kırık ortada
    let s = '';
    s += P(S, 'M6 26 C50 21 100 21 146 24 L140 36 L152 46 L142 58 L148 70 C100 73 50 73 6 68 C2 60 10 54 4 47 C10 40 2 33 6 26 Z', { f: 'chip', s: 'muted', w: 2 });
    s += P(S, 'M294 26 C250 21 200 21 158 24 L150 36 L162 46 L152 58 L158 70 C200 73 250 73 294 68 C298 60 290 54 296 47 C290 40 298 33 294 26 Z', { f: 'chip', s: 'muted', w: 2 });
    s += P(S, 'M10 35 C60 32 110 33 141 34 L146 46 L140 60 C110 61 60 62 10 59 Z', { f: 'warn-soft', s: 'none', w: 0 }) + P(S, 'M290 35 C240 32 190 33 156 34 L160 46 L154 60 C190 61 240 62 290 59 Z', { f: 'warn-soft', s: 'none', w: 0 });
    s += P(S, 'M10 35 C60 32 110 33 141 34 M10 59 C60 62 110 61 140 60 M290 35 C240 32 190 33 156 34 M290 59 C240 62 190 61 154 60', { s: 'muted', w: 1, op: 0.6 });
    [[70, 42], [92, 52], [112, 40], [128, 50], [180, 42], [204, 52], [226, 44]].forEach(([x, y]) => { s += kabarcik(S, x, y, 'yag', 4); });
    if (o.plak) {
      s += S.kutu(70, 10, 160, 10, { dolgu: 'line', renk: 'muted', r: 4, w: 1.6 });
      [86, 116, 184, 214].forEach((x) => { s += S.cizgi([[x, 6], [x, 66]], { renk: 'muted', w: 4 }) + S.daire(x, 15, 4, { dolgu: 'paper', renk: 'muted' }); });
    }
    return s;
  }
  function alveolBirim(S, t, o = {}) {   // yerel 240×170
    let s = '';
    const r = o.cpap ? 58 + 3 * Math.sin(t * 2) : 54;
    s += S.daire(120, 74, r, { dolgu: 'basic-soft', renk: 'basic', w: 2 });
    if (o.odem) { const sv = o.cpap ? 0.15 : 0.45; s += P(S, `M${120 - r + 6} ${74 + r * (1 - 2 * sv)} Q120 ${74 + r * (1 - 2 * sv) + 6} ${120 + r - 6} ${74 + r * (1 - 2 * sv)} A${r - 2} ${r - 2} 0 0 1 ${120 - r + 6} ${74 + r * (1 - 2 * sv)} Z`, { f: 'basic', s: 'none', w: 0, op: 0.35 }); }
    const kap = [[6, 150], [60, 140], [120, 138], [180, 140], [234, 150]];
    s += tup(S, pl(kap), 'crit', 16);
    if (o.emboli) { s += kabarcik(S, 120, 139, 'yag', 6) + kabarcik(S, 108, 140, 'yag', 4.5); s += S.akis([[6, 150], [60, 140], [100, 139]], t, { renk: 'warn', n: 3, hiz: 0.3, r: 3.6 }); }
    else s += S.akis(kap, t, { renk: 'crit', n: 4, hiz: 0.3, r: 3 });
    if (o.ffa) for (let k = 0; k < 6; k++) { const u = (t * 0.4 + k / 6) % 1; s += S.daire(80 + k * 14, 132 - u * 34, 2.4, { dolgu: 'warn', renk: 'warn', w: 0.6 }); }
    if (o.cpap) { [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([a, b]) => { s += S.ok([[120 + a * 22, 74 + b * 16], [120 + a * 40, 74 + b * 30]], { renk: 'ok', w: 2.4 }); }); }
    return s;
  }
  function serebralKap(S, t, odem) {   // yerel 200×70
    let s = '';
    if (odem) s += `<ellipse cx="100" cy="36" rx="96" ry="${26 + 2 * Math.sin(t * 2)}" style="fill:${S.renk('basic-soft')};opacity:0.8"/>`;
    s += tup(S, 'M6 36 C60 28 140 44 194 36', 'crit', 14) + S.akis([[6, 36], [100, 36], [194, 36]], t, { renk: 'crit', n: 4, hiz: 0.3, r: 2.6 });
    return s;
  }
  function deri(S) {   // yerel 120×60, peteşi
    let s = P(S, 'M4 18 C40 10 80 26 116 16 L116 56 L4 56 Z', { f: 'warn-soft', s: 'warn', w: 1.6 });
    [[20, 30], [34, 40], [48, 28], [60, 44], [74, 34], [88, 46], [98, 30], [28, 50], [80, 26]].forEach(([x, y]) => { s += S.daire(x, y, 2.2, { dolgu: 'crit', renk: 'crit', w: 0.4 }); });
    return s;
  }
  function siringa(S, x, y, rk, k = 1) {
    return G(x, y, k, S.kutu(0, -6, 30, 12, { dolgu: rk + '-soft', renk: rk, r: 2 }) + S.cizgi([[-10, 0], [0, 0]], { renk: rk, w: 3 }) + S.cizgi([[-12, -6], [-12, 6]], { renk: rk, w: 3 }) + S.cizgi([[30, 0], [44, 0]], { renk: 'muted', w: 1.4 }));
  }

  const FES_AD = ['Patogenia', 'Tríada clásica', 'Diagnóstico y AG', 'Manejo'];
  const FES_METIN = [
    'Según la teoría mecánica, los glóbulos de las células grasas del hueso fracturado pasan a la circulación por las venas medulares desgarradas; según la otra teoría, los ácidos grasos libres circulantes se agrupan y forman quilomicrones. El aumento de ácidos grasos libres altera la membrana capilar–alveolar y, con la liberación de aminas vasoactivas y prostaglandinas, conduce al SDRA; el daño capilar cerebral y el edema causan los signos neurológicos (que la hipoxia agrava). También puede verse tras RCP, nutrición parenteral con infusión de lípidos y liposucción. [[K7 s. 1502–1503]]',
    'Toda fractura de hueso largo produce cierta embolia grasa; el síndrome es menos frecuente, pero tiene una mortalidad del 10–20%. Clásicamente aparece en las 72 h (1–3 días) siguientes a una fractura de hueso largo o de pelvis, con la tríada de disnea, confusión y petequias (tórax, miembro superior, axila, conjuntiva). [[K7 s. 1502–1503]]',
    'Bajo anestesia general descienden el ETCO₂ y la saturación arterial y aumentan las presiones arteriales pulmonares; en el ECG pueden verse cambios isquémicos del ST y sobrecarga del corazón derecho. Puede haber glóbulos grasos en la retina, la orina o el esputo, trombocitopenia, prolongación de los tiempos de coagulación y un aumento de la lipasa que no predice la gravedad. La radiografía de tórax, inicialmente normal, pasa a mostrar opacidades difusas. [[K7 s. 1503]]',
    'La estabilización precoz de la fractura reduce el riesgo de SEG y de complicaciones pulmonares. La hipoxia se previene con O₂ y CPAP; si aparece SDRA, se aplica una estrategia ventilatoria especial; en la hipotensión se usa un vasopresor y en la hipertensión pulmonar, un vasodilatador pulmonar selectivo. El papel de los corticoides es controvertido. [[K7 s. 1503]]'
  ];

  function fesCiz(S, i, t) {
    const dar = S.dar, W = S.w;
    let s = '';
    if (i === 0) {
      const bx = dar ? 30 : 14, by = dar ? 8 : 22;
      s += G(bx, by, 1, uzunKemik(S));
      // yırtık medüller ven → akciğer
      const yol = dar ? [[bx + 150, by + 78], [bx + 150, by + 112], [12, by + 112], [12, 250 + 150 * 0.9], [(W - 240 * 0.9) / 2 + 6, 250 + 150 * 0.9]] : [[bx + 150, by + 76], [bx + 150, by + 130], [330, by + 130], [330, 64 + 150 * 1.1], [362, 64 + 150 * 1.1]];
      s += tup(S, pl(yol), 'basic', 12);
      for (let k = 0; k < 4; k++) { const u = (t * 0.25 + k / 4) % 1, pp = S.boyunca(yol, u); s += kabarcik(S, pp[0], pp[1], 'yag', 4); }
      // biyokimyasal: serbest yağ asidi → şilomikron
      const kx = dar ? 20 : 60, ky = dar ? 150 : 178;
      for (let k = 0; k < 7; k++) { const a = k / 7 * Math.PI * 2 + t * 0.6, rr = 22 - 14 * ((t * 0.3) % 1); s += S.daire(kx + 40 + rr * Math.cos(a), ky + 30 + rr * Math.sin(a), 2.4, { dolgu: 'warn', renk: 'warn', w: 0.6 }); }
      s += kabarcik(S, kx + 40, ky + 30, 'yag', 3 + 4 * ((t * 0.3) % 1));
      s += S.t(kx + 76, ky + 26, ['Ácidos grasos libres', '→ quilomicrón'], { c: 'k', renk: 'warn', lh: 15 });
      s += S.t(bx + 158, by + 100, ['Mecánica: desgarro', 'de la vena medular'], { c: 'k', renk: 'basic', lh: 15 });
      const ax = dar ? (W - 240 * 0.9) / 2 : 356, ay = dar ? 250 : 64, ak = dar ? 0.9 : 1.1;
      s += G(ax, ay, ak, alveolBirim(S, t, { emboli: true, ffa: true, odem: true }));
      s += S.t(ax + 120 * ak, ay - 12, 'Daño capilar–alveolar → SDRA', { a: 'middle', c: 'b k', renk: 'crit' });
      const sx = dar ? 80 : 60, sy = dar ? 432 : 262;
      s += G(sx, sy, dar ? 1 : 1.1, serebralKap(S, t, true));
      s += S.t(sx + (dar ? 100 : 110), sy + (dar ? 92 : 96), 'Daño capilar cerebral + edema', { a: 'middle', c: 'b k', renk: 'basic' });
      if (!dar) s += S.t(470, 300, ['Otras causas: RCP,', 'infusión de lípidos, liposucción'], { a: 'middle', c: 'k m', lh: 16 });
      else s += S.t(W / 2, 540, 'Otras: RCP · infusión de lípidos · liposucción', { a: 'middle', c: 'k m' });
    } else if (i === 1) {
      const gx = dar ? 24 : 60, gw = dar ? W - 48 : 520, gy = dar ? 330 : 214;
      const X = (h) => gx + h / 96 * gw;
      s += S.kutu(X(24), gy - 30, X(72) - X(24), 30, { dolgu: 'accent-soft', renk: 'accent', r: 6 });
      s += S.t((X(24) + X(72)) / 2, gy - 10, '1–3 días', { a: 'middle', c: 'b k', renk: 'accent' });
      s += S.cizgi([[gx, gy], [gx + gw, gy]], { renk: 'muted', w: 1.6 });
      [0, 24, 48, 72, 96].forEach((h) => { s += S.cizgi([[X(h), gy], [X(h), gy + 6]], { renk: 'muted', w: 1 }) + S.t(X(h), gy + 22, h + ' sa', { a: 'middle', c: 'k m' }); });
      s += S.cizgi([[X(72), gy - 44], [X(72), gy]], { renk: 'crit', w: 2, kesik: true }) + S.t(X(72) + 6, gy - 10, '≤72 h', { c: 'b k', renk: 'crit' });
      s += P(S, `M${X(0)} ${gy} l-6 -18 l12 0 Z`, { f: 'ink', s: 'ink', w: 1 }) + S.t(X(0), gy - 26, 'fractura', { a: 'middle', c: 'b k' });
      // üçlü
      const kol = dar ? [[20, 8], [20, 106], [20, 206]] : [[24, 10], [234, 10], [444, 10]];
      const ad = [['Disnea', 'hipoxia → SDRA'], ['Confusión', 'agitación → coma'], ['Petequias', 'tórax, axila, conj.']];
      kol.forEach(([x, y], k) => {
        if (k === 0) s += G(x, y + (dar ? 4 : 0), dar ? 0.5 : 0.62, alveolBirim(S, t, { odem: true }));
        if (k === 1) s += G(x, y + (dar ? 26 : 36), dar ? 0.62 : 0.8, serebralKap(S, t, true));
        if (k === 2) s += G(x + (dar ? 0 : 10), y + (dar ? 20 : 30), dar ? 0.9 : 1.1, deri(S));
        const lx = dar ? x + 140 : x + 86, ly = dar ? y + 36 : y + 130;
        s += S.t(lx, ly, (k + 1) + '. ' + ad[k][0], { a: dar ? 'start' : 'middle', c: 'b', renk: ['crit', 'basic', 'warn'][k] }) + S.t(lx, ly + 20, ad[k][1], { a: dar ? 'start' : 'middle', c: 'k' });
      });
      // mortalite çubuğu
      const my = dar ? 400 : 286, mx = dar ? 24 : 60, mw = dar ? W - 48 : 520;
      s += S.kutu(mx, my, mw, 14, { dolgu: 'chip', renk: 'line', r: 7 });
      s += S.kutu(mx + mw * 0.1, my, mw * 0.1, 14, { dolgu: 'crit', renk: 'crit', r: 3 });
      s += S.kutu(mx, my, mw * 0.1, 14, { dolgu: 'crit-soft', renk: 'crit', r: 3 });
      s += S.t(mx, my + 34, 'Mortalidad 10–20%', { c: 'b k', renk: 'crit' }) + S.t(mx + mw, my + 34, '100%', { a: 'end', c: 'k m' });
    } else if (i === 2) {
      const mw = dar ? W - 20 : 380;
      s += monitor(S, 10, 8, mw, [
        { ad: 'ETCO₂', yon: '↓', renk: 'warn', f: (u, k) => (kapno(u * 3.5, 1.3 - 0.8 * k)) - 0.6 },
        { ad: 'SpO₂', yon: '↓', renk: 'basic', f: (u, k) => (1 - 0.6 * k) * nabiz(u * 7) - 0.4 },
        { ad: 'PAP', yon: '↑', renk: 'crit', f: (u, k) => (0.5 + 0.4 * k) * nabiz(u * 7 - 0.05) - 0.4 + 0.7 * k },
        { ad: 'ECG', yon: 'ST, sobrecarga dcha.', renk: 'ok', f: (u, k) => ekg(u * 7, 'st', k) }
      ], t);
      const lx = dar ? 10 : 410, ly = dar ? 290 : 22;
      const lab = [['Glóbulo graso', 'retina · orina · esputo', 'warn'], ['Plaquetas ↓', 'coagulación prolongada', 'crit'], ['Lipasa ↑', 'no predice gravedad', 'muted'], ['Rx de tórax', 'normal → opacidad difusa', 'basic']];
      lab.forEach(([a, b, rk], k) => {
        const yy = ly + k * (dar ? 64 : 70);
        s += S.kutu(lx, yy, dar ? W - 20 : 220, dar ? 54 : 60, { dolgu: rk === 'muted' ? 'paper' : rk + '-soft', renk: rk === 'muted' ? 'line' : rk, r: 10 });
        if (k === 0) { s += kabarcik(S, lx + 20, yy + 20, 'yag', 6) + kabarcik(S, lx + 32, yy + 34, 'yag', 4.5); }
        if (k === 1) { [[16, 20], [28, 30], [18, 38]].forEach(([x, y]) => { s += `<ellipse cx="${lx + x}" cy="${yy + y}" rx="5" ry="3" style="fill:${S.renk('warn-soft')};stroke:${S.renk('warn')};stroke-width:1"/>`; }); }
        if (k === 2) s += S.t(lx + 24, yy + 34, 'U/L', { a: 'middle', c: 'b k', renk: 'muted' });
        if (k === 3) { s += S.kutu(lx + 10, yy + 10, 32, dar ? 34 : 40, { dolgu: 'ink', renk: 'muted', r: 3 }); for (let q = 0; q < 6; q++) s += S.daire(lx + 18 + (q % 3) * 8, yy + 22 + Math.floor(q / 3) * 12, 3, { dolgu: 'paper', renk: 'paper', w: 0.5 }); }
        s += S.t(lx + 54, yy + (dar ? 22 : 25), a, { c: 'b k', renk: rk === 'muted' ? 'ink' : rk }) + S.t(lx + 54, yy + (dar ? 42 : 45), b, { c: 'k' });
      });
    } else {
      const bx = dar ? 30 : 14, by = dar ? 16 : 26;
      s += G(bx, by, 1, uzunKemik(S, { plak: true }));
      s += S.t(bx + 150, by + 106, 'Estabilización precoz → riesgo de SEG ↓', { a: 'middle', c: 'b k', renk: 'ok' });
      const ax = dar ? (W - 240 * 0.85) / 2 : 360, ay = dar ? 160 : 40, ak = dar ? 0.85 : 1.05;
      s += G(ax, ay, ak, alveolBirim(S, t, { cpap: true }));
      s += S.t(ax + 120 * ak, ay + 186 * ak + 6, 'O₂ + CPAP: alvéolos abiertos', { a: 'middle', c: 'b k', renk: 'ok' });
      const iy = dar ? 370 : 200, ix = dar ? 30 : 30;
      const sat = [['Hipotensión', 'vasopresor', 'crit'], ['HTP', 'vasodilatador pulmonar selectivo', 'basic'], ['SDRA', 'estrategia ventilatoria especial', 'warn']];
      sat.forEach(([a, b, rk], k) => {
        const yy = iy + k * (dar ? 46 : 40);
        s += siringa(S, ix + 12, yy + 10, rk) + S.t(ix + 66, yy + 6, a, { c: 'b k', renk: rk }) + S.t(ix + 66, yy + 24, b, { c: 'k' });
      });
      s += S.rozet(dar ? W / 2 : 210, dar ? 520 : 330, 'Corticoide: controvertido', { dolgu: 'warn-soft', renk: 'warn' });
    }
    return s;
  }

  VIZ.kl17a_fes = (el) => SEKIL.adim(el, {
    baslik: 'Desarrollo, diagnóstico y manejo del síndrome de embolia grasa',
    vb: [640, 350], vbDar: [360, 556], hareket: true, oto: false,
    adimlar: FES_AD.map((ad, i) => ({ ad, metin: FES_METIN[i], ciz: (S, t) => fesCiz(S, i, t) }))
  });

  /* ---------- 4) Antikoagülan ve nöroaksiyel zamanlama: saat ekseni ---------- */
  const ASRA = {
    lufh: { ad: 'HNF 5000 U s.c. (2–3 veces/día)', rk: 'ok', dozlar: [-22, -14, -6], kat: 1, ayrac: [[-6, 0, '4–6 h'], [0, 1, '1 h']], sonra: [1],
      metin: 'En el paciente que recibe 5000 U de HNF 2–3 veces al día, el bloqueo neuroaxial o la retirada del catéter se realizan 4–6 h después de la dosis previa; la siguiente dosis puede darse 1 h después de retirar el catéter. También se aplica a los bloqueos profundos de nervios periféricos y plexos. [[K7 s. 1505]]' },
    lmwh1: { ad: 'HBPM profiláctica, 1 vez al día', rk: 'basic', dozlar: [-12], kat: 1, ayrac: [[-12, 0, '≥12 h'], [0, 4, '4 h']], sonra: [4],
      metin: 'Tras la dosis profiláctica preoperatoria de HBPM se esperan al menos 12 h antes del bloqueo. Con la pauta posoperatoria de 1 vez al día el catéter puede quedar colocado; se retira al menos 12 h después de la dosis previa y la siguiente dosis se da 4 h después. [[K7 s. 1498]][[K7 s. 1505]]' },
    lmwh2: { ad: 'HBPM profiláctica, 2 veces al día', rk: 'warn', dozlar: [], kat: 2, ayrac: [[0, 4, '≥4 h']], sonra: [4],
      metin: 'En el paciente que recibirá HBPM profiláctica 2 veces al día en el posoperatorio no se deja el catéter neuroaxial; se retira al menos 4 h antes de la primera dosis de HBPM. [[K7 s. 1498]][[K7 s. 1505]]' },
    lmwht: { ad: 'HBPM a dosis terapéutica', rk: 'crit', dozlar: [-24], kat: 0, ayrac: [[-24, 0, '24 h']], sonra: [],
      metin: 'En el paciente que recibe HBPM a dosis terapéutica se esperan 24 h tras la última dosis antes de cualquier técnica neuroaxial; si continúa con HBPM terapéutica, no se recomienda la anestesia neuroaxial. [[K7 s. 1498]][[K7 s. 1505]]' },
    varf: { ad: 'Warfarina', rk: 'warn',
      metin: 'En el paciente con warfarina no se realiza el bloqueo neuroaxial si el INR no es normal; el catéter se retira con un INR de 1,5 o menos. [[K7 s. 1505]]' },
    yasak: { ad: 'Fármacos no recomendados', rk: 'crit',
      metin: 'Como el riesgo de hematoma espinal o epidural es inaceptable, no se recomienda la anestesia neuroaxial en el paciente que recibe antiagregantes, trombolíticos, fondaparinux, inhibidores directos de la trombina o HBPM terapéutica; estas recomendaciones se aplican también a los bloqueos profundos de nervios periféricos/plexos. Los nuevos ACOD (inhibidores del factor Xa o de la trombina) actúan con rapidez y se eliminan por vía renal; requieren una valoración especial. Se aconseja consultar ASRA Coags para los intervalos actualizados. [[K7 s. 1504–1505]]' }
  };

  function omurKesit(S, t) {   // yerel 220×200, posterior yukarıda
    let s = '';
    s += P(S, 'M40 150 C40 118 70 106 110 106 C150 106 180 118 180 150 C180 184 150 196 110 196 C70 196 40 184 40 150 Z', { f: 'chip', s: 'muted', w: 2 });
    s += P(S, 'M66 112 C60 80 62 52 84 40 L102 6 L118 6 L136 40 C158 52 160 80 154 112 L140 112 C144 86 140 62 110 60 C80 62 76 86 80 112 Z', { f: 'chip', s: 'muted', w: 2 });
    s += S.daire(110, 86, 22, { dolgu: 'basic-soft', renk: 'basic', w: 1.6 });
    s += S.daire(110, 92, 10, { dolgu: 'warn-soft', renk: 'warn', w: 1.2 });
    const k = 0.8 + 0.2 * Math.sin(t * 1.5);
    s += P(S, `M88 74 C96 ${62 - 4 * k} 124 ${62 - 4 * k} 132 74 C124 ${68 + 4 * k} 96 ${68 + 4 * k} 88 74 Z`, { f: 'crit', s: 'crit', w: 1.4, op: 0.85 });
    return s;
  }

  function asraCiz(S, t, p) {
    const dar = S.dar, W = S.w, d = ASRA[p.r];
    let s = S.rozet(W / 2, 20, d.ad, { dolgu: d.rk + '-soft', renk: d.rk });
    if (p.r === 'varf') {
      const gx = dar ? 24 : 70, gw = dar ? W - 48 : 500, gy = dar ? 170 : 150;
      const X = (v) => gx + (v - 1) / 2 * gw;
      s += S.kutu(X(1), gy, X(1.5) - X(1), 26, { dolgu: 'ok-soft', renk: 'ok', r: 4 });
      s += S.kutu(X(1.5), gy, X(3) - X(1.5), 26, { dolgu: 'crit-soft', renk: 'crit', r: 4 });
      [1, 1.5, 2, 2.5, 3].forEach((v) => { s += S.cizgi([[X(v), gy + 26], [X(v), gy + 32]], { renk: 'muted', w: 1 }) + S.t(X(v), gy + 48, String(v).replace('.', ','), { a: 'middle', c: v === 1.5 ? 'b k' : 'k m', renk: v === 1.5 ? 'ok' : undefined }); });
      s += S.t(gx + gw, gy + 68, 'INR', { a: 'end', c: 'b k' });
      s += S.cizgi([[X(1.5), gy - 40], [X(1.5), gy + 26]], { renk: 'ok', w: 2.4 });
      s += S.t(X(1.5) + 6, gy - 30, 'retirada del catéter: INR ≤ 1,5', { c: 'b k', renk: 'ok' });
      s += S.t(X(2.25), gy + 18, 'no retirar ni bloquear', { a: 'middle', c: 'b k', renk: 'crit' });
      s += S.ok([[X(1.08), gy - 70], [X(1.08), gy - 4]], { renk: 'basic', w: 2 }) + S.t(X(1.02), gy - 76, 'bloqueo: se exige INR normal', { c: 'b k', renk: 'basic' });
      // tablet
      s += `<ellipse cx="${W / 2 - 30}" cy="${gy + 110}" rx="20" ry="11" style="fill:${S.renk('warn-soft')};stroke:${S.renk('warn')};stroke-width:1.6"/>` + S.cizgi([[W / 2 - 30, gy + 99], [W / 2 - 30, gy + 121]], { renk: 'warn', w: 1.2 });
      s += S.t(W / 2, gy + 116, 'incluye bloqueos profundos', { c: 'k m' });
      return s;
    }
    if (p.r === 'yasak') {
      const ox = dar ? (W - 220) / 2 : 30, oy = 44;
      s += G(ox, oy, 1, omurKesit(S, t));
      s += S.t(ox + 110, oy + 220, 'Riesgo inaceptable de hematoma espinal/epidural', { a: 'middle', c: 'b k', renk: 'crit' });
      const ajan = ['Antiagregantes', 'Trombolíticos', 'Fondaparinux', 'Inh. directos de trombina', 'HBPM terapéutica'];
      const cx = dar ? 20 : 300, cy = dar ? 290 : 50;
      ajan.forEach((a, k) => {
        const yy = cy + k * 36;
        s += S.kutu(cx, yy, dar ? W - 40 : 300, 28, { dolgu: 'crit-soft', renk: 'crit', r: 14 }) + S.t(cx + 30, yy + 19, a, { c: 'b k' });
        s += S.cizgi([[cx + 10, yy + 8], [cx + 22, yy + 20]], { renk: 'crit', w: 2.4 }) + S.cizgi([[cx + 22, yy + 8], [cx + 10, yy + 20]], { renk: 'crit', w: 2.4 });
      });
      const yy = cy + 5 * 36 + 6;
      s += S.kutu(cx, yy, dar ? W - 40 : 300, 46, { dolgu: 'warn-soft', renk: 'warn', r: 12 }) + S.t(cx + 14, yy + 19, 'ACOD (Xa / trombina):', { c: 'b k', renk: 'warn' }) + S.t(cx + 14, yy + 37, 'inicio rápido, eliminación renal', { c: 'k' });
      return s;
    }
    // saat ekseni
    const gx = dar ? 24 : 120, gw = dar ? W - 40 : 500, hmin = -26, hmax = 14;
    const X = (h) => gx + (h - hmin) / (hmax - hmin) * gw;
    const yA = dar ? 92 : 78, yB = dar ? 198 : 168, yE = dar ? 268 : 232;
    if (!dar) { s += S.t(gx - 12, yA + 5, 'Anticoagulante', { a: 'end', c: 'b k' }) + S.t(gx - 12, yB + 5, 'Neuroaxial', { a: 'end', c: 'b k' }); }
    else { s += S.t(gx, yA - 30, 'Dosis de anticoagulantes', { c: 'b k' }) + S.t(gx, yB - 30, 'Catéter neuroaxial', { c: 'b k' }); }
    s += S.cizgi([[gx, yA], [gx + gw, yA]], { renk: 'line', w: 1 }) + S.cizgi([[gx, yB], [gx + gw, yB]], { renk: 'line', w: 1 });
    s += S.cizgi([[gx, yE], [gx + gw, yE]], { renk: 'muted', w: 1.4 });
    [-24, -18, -12, -6, 0, 6, 12].forEach((h) => { s += S.cizgi([[X(h), yE], [X(h), yE + 6]], { renk: 'muted', w: 1 }) + S.t(X(h), yE + 22, (h > 0 ? '+' : '') + h, { a: 'middle', c: h === 0 ? 'b k' : 'k m' }); });
    s += S.t(gx + gw, yE + 42, 'horas (0 = bloqueo / retirada del catéter)', { a: 'end', c: 'k m' });
    s += S.cizgi([[X(0), yA - 26], [X(0), yE]], { renk: 'accent', w: 1.6, kesik: true });
    // kateter
    if (d.kat === 1) s += tup(S, `M${X(-26)} ${yB} L${X(0)} ${yB}`, 'accent', 10);
    if (d.kat === 2) { s += tup(S, `M${X(-4)} ${yB} L${X(0)} ${yB}`, 'accent', 10); s += P(S, `M${X(0)} ${yB} L${X(14)} ${yB}`, { s: 'crit', w: 3, kesik: true }); s += S.t(X(7), yB + 26, 'no se deja colocado', { a: 'middle', c: 'b k', renk: 'crit' }); }
    // iğne / çekim simgesi
    s += S.cizgi([[X(0), yB - 16], [X(0), yB + 8]], { renk: 'ink', w: 2.6 }) + S.kutu(X(0) - 6, yB - 26, 12, 10, { dolgu: 'accent-soft', renk: 'accent', r: 3 });
    if (p.r === 'lmwht') { s += S.cizgi([[X(0) - 14, yB - 14], [X(0) + 14, yB + 14]], { renk: 'crit', w: 2.6 }); s += S.t(X(0) + 18, yB + 30, ['no se recomienda', 'si sigue la pauta terapéutica'], { c: 'b k', renk: 'crit', lh: 15 }); }
    // dozlar
    const dozlar = d.dozlar.concat(d.sonra);
    dozlar.forEach((h) => { if (h >= hmin && h <= hmax) s += siringa(S, X(h) - 22, yA, d.sonra.includes(h) ? 'ok' : d.rk, dar ? 0.8 : 1); });
    // ayraçlar
    d.ayrac.forEach(([a, b, et], k) => {
      const yy = (yA + yB) / 2 + (k ? 6 : -12);
      s += S.ok([[X(a), yy], [X(b), yy]], { renk: k ? 'ok' : d.rk, w: 2, cift: true });
      s += k ? S.t(X(b) + 6, yy + 5, et, { c: 'b k', renk: 'ok' }) : S.t((X(a) + X(b)) / 2, yy - 8, et, { a: 'middle', c: 'b k', renk: d.rk });
    });
    if (p.r === 'lmwh1') s += S.t(X(-25), dar ? yB + 26 : yB - 14, 'el catéter puede quedar colocado', { c: 'k', renk: 'accent' });
    if (p.r === 'lmwh2') s += S.t(X(-25), yA + 30, 'bloqueo ≥12 h tras dosis preop.', { c: 'k m' });
    return s;
  }

  VIZ.kl17a_asra = (el) => SEKIL.sahne(el, {
    baslik: 'Momento del bloqueo neuroaxial y profundo según el régimen anticoagulante',
    vb: [640, 300], vbDar: [380, 520], hareket: true,
    secenek: { id: 'r', ad: 'Régimen anticoagulante', liste: [{ d: 'lufh', ad: 'HNF 5000 U' }, { d: 'lmwh1', ad: 'HBPM 1×1' }, { d: 'lmwh2', ad: 'HBPM 2×1' }, { d: 'lmwht', ad: 'HBPM terapéutica' }, { d: 'varf', ad: 'Warfarina' }, { d: 'yasak', ad: 'No recomendados' }] },
    ciz: asraCiz,
    metin: (p) => ASRA[p.r].metin
  });

  /* ---------- 5) Proksimal femur kırığı: kapsül, hematom, implant ---------- */
  const FEM = {
    subkap: { ad: 'Subcapital', kan: 1, ic: true, cizgi: [[130, 80], [126, 146]], implant: 'vida', cer: ['No desplazada: tornillo canulado / clavo', 'Desplazada: fijación, hemiartroplastia, ATC'],
      metin: 'La fractura subcapital es intracapsular: la cápsula articular actúa como un torniquete y el hematoma queda limitado dentro de la cápsula. Si no está desplazada, se realiza una fijación percutánea con clavo o una fijación con tornillo canulado en decúbito supino; si está desplazada, fijación interna, hemiartroplastia o ATC. [[K7 s. 1506–1508]]' },
    trans: { ad: 'Transcervical', kan: 1, ic: true, cizgi: [[160, 88], [138, 178]], implant: 'vida', cer: ['No desplazada: tornillo canulado / clavo', 'Desplazada: fijación, hemiartroplastia, ATC'],
      metin: 'La fractura transcervical también es intracapsular y produce menos pérdida oculta de sangre que las extracapsulares. La hemiartroplastia y la ATC se realizan en decúbito lateral, duran más y sangran más; se necesita una vía venosa que permita una transfusión rápida. [[K7 s. 1506–1509]]' },
    taban: { ad: 'Base del cuello femoral', kan: 2, ic: false, cizgi: [[202, 100], [160, 206]], implant: 'plak', cer: ['Implante extramedular', '(tornillo deslizante + placa) o clavo'],
      metin: 'La fractura de la base del cuello femoral es extracapsular; el hematoma no queda limitado por la cápsula. La pérdida de sangre es mayor que en las fracturas intracapsulares y menor que en las intertrocantéreas y subtrocantéreas. [[K7 s. 1506–1508]]' },
    inter: { ad: 'Intertrocantérea', kan: 3, ic: false, cizgi: [[236, 150], [150, 220]], implant: 'plak', cer: ['Habitual: tornillo de compresión de cadera', '+ placa lateral'],
      metin: 'La fractura intertrocantérea queda fuera de la cápsula y pertenece al grupo con mayor pérdida oculta de sangre; la hemoconcentración puede enmascarar la pérdida con un hematocrito normal. Lo más habitual es usar un tornillo de compresión de cadera con placa lateral. [[K7 s. 1506–1508]]' },
    subtrok: { ad: 'Subtrocantérea', kan: 3, ic: false, cizgi: [[168, 262], [232, 250]], implant: 'civi', cer: ['Clavo intramedular o', 'implante extramedular'],
      metin: 'La fractura subtrocantérea, junto con la intertrocantérea, pertenece al grupo con mayor pérdida oculta de sangre; estos pacientes suelen estar hipovolémicos por la pérdida oculta y la ingesta oral insuficiente. Las fracturas extracapsulares se fijan con clavo intramedular o tornillo deslizante con placa. [[K7 s. 1506–1508]]' }
  };
  const SIRA = ['subkap', 'trans', 'taban', 'inter', 'subtrok'];

  function zig(a, b, n, amp) {
    const pts = []; const dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy), nx = -dy / L, ny = dx / L;
    for (let k = 0; k <= n; k++) { const u = k / n, s = k === 0 || k === n ? 0 : (k % 2 ? amp : -amp); pts.push([a[0] + dx * u + nx * s, a[1] + dy * u + ny * s]); }
    return pts;
  }
  function blob(S, cx, cy, R, rk, op) {
    const pts = []; for (let k = 0; k < 14; k++) { const a = k / 14 * Math.PI * 2, r = R * (0.82 + 0.18 * Math.sin(k * 2.3) * Math.cos(k * 1.7)); pts.push([cx + r * Math.cos(a), cy + r * 1.15 * Math.sin(a)]); }
    let d = `M${pts[0][0].toFixed(1)} ${pts[0][1].toFixed(1)}`;
    for (let k = 0; k < pts.length; k++) { const p1 = pts[k], p2 = pts[(k + 1) % pts.length]; d += ` Q${p1[0].toFixed(1)} ${p1[1].toFixed(1)} ${((p1[0] + p2[0]) / 2).toFixed(1)} ${((p1[1] + p2[1]) / 2).toFixed(1)}`; }
    return P(S, d + 'Z', { f: rk + '-soft', s: rk, w: 1.2, op });
  }
  function femurOn(S, t, k) {
    const d = FEM[k], pr = sm(0, 2.2, t);
    const HC = [90, 110];
    let s = '';
    const mx = (d.cizgi[0][0] + d.cizgi[1][0]) / 2, my = (d.cizgi[0][1] + d.cizgi[1][1]) / 2;
    // asetabulum
    const A = (deg, r) => [HC[0] + r * Math.cos(deg * Math.PI / 180), HC[1] + r * Math.sin(deg * Math.PI / 180)];
    const a1 = A(125, 58), a2 = A(318, 58), b2 = A(318, 46), b1 = A(125, 46);
    s += P(S, `M${a1[0].toFixed(1)} ${a1[1].toFixed(1)} A58 58 0 0 1 ${a2[0].toFixed(1)} ${a2[1].toFixed(1)} L${b2[0].toFixed(1)} ${b2[1].toFixed(1)} A46 46 0 0 0 ${b1[0].toFixed(1)} ${b1[1].toFixed(1)} Z`, { f: 'chip', s: 'muted', w: 2 });
    // femur
    s += P(S, 'M120 80 C150 86 176 92 194 94 C198 78 208 70 220 72 C236 78 246 104 244 136 C242 166 236 190 232 220 L226 336 L170 336 L168 266 C168 252 162 242 150 236 C140 230 134 220 148 212 C140 196 128 172 119 142 Z', { f: 'chip', s: 'muted', w: 2 });
    s += S.daire(HC[0], HC[1], 42, { dolgu: 'chip', renk: 'muted', w: 2 });
    s += P(S, 'M196 98 C200 140 186 170 172 214', { s: 'muted', w: 1, op: 0.6 }) + P(S, 'M234 152 C210 176 180 200 152 222', { s: 'muted', w: 1.2, op: 0.7 });
    s += P(S, 'M186 260 L190 334 M212 248 L210 334', { s: 'muted', w: 1, op: 0.45 });
    if (!d.ic) s += blob(S, mx + 4, my + 4, (d.kan === 2 ? 56 : 82) * (0.25 + 0.75 * pr), 'crit', 0.5);
    // kapsül
    const kps = `M112 56 C150 60 180 74 190 100 L150 198 C130 196 100 180 64 160 A58 58 0 0 1 112 56 Z`;
    s += P(S, kps, { f: d.ic ? 'crit-soft' : 'accent-soft', s: 'none', w: 0, op: d.ic ? 0.25 + 0.4 * pr : 0.18 });
    s += P(S, 'M112 56 C150 60 180 74 190 100 L150 198 C130 196 100 180 64 160', { s: 'accent', w: 2.6, kesik: true });
    // kırık
    s += P(S, pl(zig(d.cizgi[0], d.cizgi[1], 7, 4)), { s: 'crit', w: 3.6 });
    // implant
    const imp = (x0, y0, x1, y1, w) => S.cizgi([[x0, y0], [x1, y1]], { renk: 'muted', w: w + 3 }) + S.cizgi([[x0, y0], [x1, y1]], { renk: 'line', w });
    const ux = -0.9, uy = -0.43, nx = 0.43, ny = -0.9;
    let g = '';
    if (d.implant === 'vida') [-16, 0, 16].forEach((o) => { const x0 = 238 + nx * o, y0 = 176 + ny * o; g += imp(x0, y0, x0 + ux * 160, y0 + uy * 160, 5); });
    if (d.implant === 'plak') { g += imp(240, 184, 240 + ux * 160, 184 + uy * 160, 9); g += S.kutu(234, 176, 12, 130, { dolgu: 'line', renk: 'muted', r: 4, w: 1.8 }); [204, 236, 268, 296].forEach((y) => { g += S.cizgi([[244, y], [178, y]], { renk: 'muted', w: 3.4, soluk: false }) + S.daire(240, y, 4, { dolgu: 'paper', renk: 'muted' }); }); }
    if (d.implant === 'civi') { g += P(S, 'M214 74 C206 140 200 220 198 330', { s: 'muted', w: 17 }) + P(S, 'M214 74 C206 140 200 220 198 330', { s: 'line', w: 12 }); g += imp(236, 160, 236 + ux * 150, 160 + uy * 150, 8); }
    s += `<g style="opacity:${(0.3 + 0.7 * sm(1.2, 2.4, t)).toFixed(2)}">${g}</g>`;
    return s;
  }

  function femurCizelge(S, k, x, y, w, rh) {
    let s = S.t(x, y, 'Pérdida oculta de sangre (orden relativo)', { c: 'b k' });
    const bx = x + (S.dar ? 140 : 150), bw = w - (S.dar ? 140 : 150);
    SIRA.forEach((id, j) => {
      const d = FEM[id], yy = y + 18 + j * rh + (j >= 2 ? 24 : 0), on = id === k, rk = ['ok', 'warn', 'crit'][d.kan - 1];
      s += S.t(x, yy + 15, d.ad, { c: on ? 'b k' : 'k', renk: on ? 'ink' : 'muted' });
      s += S.kutu(bx, yy + 3, bw, 16, { dolgu: 'chip', renk: 'none', r: 8 });
      s += S.kutu(bx, yy + 3, bw * d.kan / 3, 16, { dolgu: on ? rk : rk + '-soft', renk: on ? 'accent' : rk, r: 8, w: on ? 2.4 : 1.2 });
    });
    const ay = y + 18 + 2 * rh + 10;
    s += S.t(x, ay + 5, 'límite de la cápsula', { c: 'b k', renk: 'accent' }) + S.cizgi([[x + 104, ay], [x + w, ay]], { renk: 'accent', w: 1.6, kesik: true });
    return s;
  }

  VIZ.kl17a_femur = (el) => SEKIL.sahne(el, {
    baslik: 'Localización de la fractura de fémur proximal, pérdida oculta de sangre y opciones quirúrgicas',
    vb: [640, 350], vbDar: [360, 650], hareket: true, sure: 2.6, dongu: false,
    secenek: { id: 'k', ad: 'Localización', liste: [{ d: 'subkap', ad: 'Subcapital' }, { d: 'trans', ad: 'Transcervical' }, { d: 'taban', ad: 'Base del cuello' }, { d: 'inter', ad: 'Intertrocantérea' }, { d: 'subtrok', ad: 'Subtrocantérea' }] },
    ciz: (S, t, p) => {
      const dar = S.dar, W = S.w, d = FEM[p.k];
      let s = dar ? G(40, 6, 1.06, femurOn(S, t, p.k)) : G(18, 6, 1, femurOn(S, t, p.k));
      const kx = dar ? 40 + 112 * 1.06 : 18 + 112, ky = dar ? 6 + 40 * 1.06 : 6 + 40;
      s += S.t(dar ? 8 : 8, ky - 22, 'Cápsula articular', { c: 'b k', renk: 'accent' });
      s += S.cizgi([[dar ? 60 : 60, ky - 16], [kx - 6, ky + 8]], { renk: 'accent', w: 1 });
      const cx = dar ? 12 : 300, cy = dar ? 384 : 34, cw = dar ? W - 24 : 320;
      s += femurCizelge(S, p.k, cx, cy, cw, dar ? 32 : 34);
      const iy = dar ? 584 : 270;
      s += S.kutu(cx, iy, cw, 56, { dolgu: d.ic ? 'ok-soft' : 'crit-soft', renk: d.ic ? 'ok' : 'crit', r: 10 });
      s += S.t(cx + 12, iy + 23, d.cer[0], { c: 'b k' }) + S.t(cx + 12, iy + 43, d.cer[1], { c: 'k' });
      return s;
    },
    metin: (p) => FEM[p.k].metin
  });
})();
