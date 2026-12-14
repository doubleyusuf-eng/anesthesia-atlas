(function () {
  'use strict';
  const VIZ = window.VIZ;

  /* ---------- ortak çizim yardımcıları ---------- */
  const P = (S, d, dolgu, renk, w = 2, ek = '') =>
    `<path d="${d}" style="fill:${S.renk(dolgu)};stroke:${S.renk(renk)};stroke-width:${w};stroke-linejoin:round;stroke-linecap:round${ek}"/>`;
  const g = (ic, x, y, sc = 1) => `<g transform="translate(${x} ${y}) scale(${sc})">${ic}</g>`;
  const elmas = (S, cx, cy, hw, hh, yazi, on) =>
    P(S, `M${cx} ${cy - hh}L${cx + hw} ${cy}L${cx} ${cy + hh}L${cx - hw} ${cy}Z`, on ? 'accent-soft' : 'paper', on ? 'accent' : 'line', on ? 2.4 : 1.5)
    + S.t(cx, cy + 5 - ((yazi.length - 1) * (S.dar ? 18 : 16)) / 2, yazi, { a: 'middle', c: 'b k', lh: S.dar ? 18 : 16 });
  const eylem = (S, x, y, w, h, yazi, on, renk = 'accent') =>
    S.kutu(x, y, w, h, { yazi, yc: on ? 'k b' : 'k', renk: on ? renk : 'line', dolgu: on ? renk + '-soft' : 'paper', w: on ? 2.2 : 1.4, lh: S.dar ? 18 : 16 });
  const kenar = (S, pts, on) => S.ok(pts, { renk: on ? 'accent' : 'muted', w: on ? 3 : 1.5 });
  const rozetNo = (S, x, y, n, on = true) => S.daire(x, y, 10, { dolgu: on ? 'accent' : 'paper', renk: on ? 'paper' : 'muted', w: 1.6 })
    + S.t(x, y + 4.5, String(n), { a: 'middle', c: 'b k', renk: on ? 'paper' : 'muted' });

  /* ---------- 1) Baş-boyun kanseri: hava yolu karar akışı (gerçek dallanma) ---------- */
  const HY = [
    { ad: 'Colabora', metin: 'Si se sospecha un problema de la vía aérea, puede evitarse la inducción IV; si el paciente colabora, se opta por la laringoscopia directa o con fibroscopio mientras permanece despierto. Si no se abrió una traqueostomía antes de la inducción, deben estar listos el material de traqueostomía urgente y personal cualificado. [[K7 s. 1478]]' },
    { ad: 'No colabora', metin: 'En el paciente que no colabora, tras una inducción inhalatoria que conserve la ventilación espontánea puede realizarse una intubación directa o con fibroscopio; la preparación para la traqueostomía urgente sigue siendo obligatoria. [[K7 s. 1478]]' },
    { ad: 'Traqueostomía electiva', metin: 'Como muchas operaciones de cáncer de cabeza y cuello terminan de todos modos con una traqueostomía temporal o permanente, la traqueostomía electiva con anestesia local antes de la inducción de la anestesia general suele ser una opción prudente. [[K7 s. 1478]]' }
  ];
  VIZ.kl16b_havayolu = (el) => SEKIL.adim(el, {
    baslik: 'Algoritmo de decisión de la vía aérea en el cáncer de cabeza y cuello',
    vb: [640, 372],
    vbDar: [360, 500],
    oto: false,
    ortak: (S, i) => {
      const dar = S.dar;
      const tr = i === 2, ib = i === 0, iy = i === 1;
      const L = dar ? {
        bas: [10, 8, 340, 64, ['Posible problema de vía aérea', '(tumor, fibrosis por radioterapia)', '→ evitar la inducción IV']],
        e0: [ [180, 72], [180, 88] ], d0: [180, 128, 130, 38],
        eT: [ [310, 128], [340, 128], [340, 184] ], T: [196, 186, 156, 64, ['Traqueostomía', 'electiva con AL', '→ anestesia general']],
        eH: [ [180, 166], [180, 262] ], d1: [180, 300, 130, 36],
        eA: [ [50, 300], [30, 300], [30, 350] ], A: [10, 352, 166, 80, ['Laringoscopia directa', 'o con fibroscopio', 'en vigilia']],
        eB: [ [310, 300], [330, 300], [330, 350] ], B: [184, 352, 166, 80, ['Resp. espontánea', 'ind. inhalatoria →', 'intubación directa', 'o con fibroscopio']],
        eAb: [ [92, 432], [92, 442] ], eBb: [266, 432], bar: [10, 444, 340, 52, ['Sin traqueostomía: material', 'de traqueostomía urgente y personal listos']],
        ev: [318, 118], hy: [172, 206], ev1: [24, 290], hy1: [336, 290]
      } : {
        bas: [110, 8, 420, 46, ['Sospecha de problema de la vía aérea (tumor, fibrosis por radioterapia)', '→ evitar la inducción IV']],
        e0: [ [320, 54], [320, 68] ], d0: [320, 106, 140, 38],
        eT: [ [460, 106], [550, 106], [550, 138] ], T: [470, 140, 160, 60, ['Traq. electiva con AL', 'y después,', 'anestesia general']],
        eH: [ [320, 144], [320, 178] ], d1: [320, 214, 130, 36],
        eA: [ [190, 214], [110, 214], [110, 254] ], A: [10, 256, 200, 62, ['Laringoscopia directa o', 'con fibroscopio', 'en vigilia']],
        eB: [ [450, 214], [530, 214], [530, 254] ], B: [410, 256, 220, 62, ['Ind. inhalatoria con resp. espontánea', '→ intubación directa o', 'con fibroscopio']],
        eAb: [ [110, 318], [110, 330] ], eBb: [530, 318], bar: [10, 332, 620, 34, ['Si no hay traqueostomía: equipo de traqueostomía urgente + personal competente listos en la inducción']],
        ev: [468, 98], hy: [312, 166], ev1: [180, 206], hy1: [458, 206]
      };
      let s = eylem(S, ...L.bas.slice(0, 4), L.bas[4], true, 'warn');
      s += kenar(S, L.e0, true);
      s += elmas(S, L.d0[0], L.d0[1], L.d0[2], L.d0[3], dar ? ['¿La operación terminará', 'en traqueostomía?'] : ['¿Está previsto acabar', 'con una traqueostomía?'], true);
      s += kenar(S, L.eT, tr) + eylem(S, ...L.T.slice(0, 4), L.T[4], tr, 'ok');
      s += kenar(S, L.eH, !tr) + elmas(S, L.d1[0], L.d1[1], L.d1[2], L.d1[3], ['¿Colabora', 'el paciente?'], !tr);
      s += kenar(S, L.eA, ib) + eylem(S, ...L.A.slice(0, 4), L.A[4], ib);
      s += kenar(S, L.eB, iy) + eylem(S, ...L.B.slice(0, 4), L.B[4], iy);
      s += kenar(S, L.eAb, ib) + kenar(S, [L.eBb, [L.eBb[0], L.bar[1] - 2]], iy);
      s += eylem(S, ...L.bar.slice(0, 4), L.bar[4], !tr, 'crit');
      s += S.t(L.ev[0], L.ev[1], 'Sí', { c: 'b k', renk: tr ? 'accent' : 'muted' });
      s += S.t(L.hy[0], L.hy[1], 'No', { a: 'end', c: 'b k', renk: !tr ? 'accent' : 'muted' });
      s += S.t(L.ev1[0], L.ev1[1], 'Sí', { c: 'b k', renk: ib ? 'accent' : 'muted' });
      s += S.t(L.hy1[0], L.hy1[1], 'No', { a: dar ? 'end' : 'start', c: 'b k', renk: iy ? 'accent' : 'muted' });
      return s;
    },
    adimlar: HY.map((h) => ({ ad: h.ad, metin: h.metin }))
  });

  /* ---------- 2) Vagus dalları, NIM tüpü, trakeostomi ve serbest flep ---------- */
  // Boyun önden: larinks, tiroit, vagus ve dalları (yerel koordinat ≈ 80–300 × 0–335)
  function vagusAnat(S, t) {
    let s = '';
    const arter = (d) => P(S, d, 'none', 'crit', 13) + P(S, d, 'none', 'crit-soft', 9);
    s += arter('M214 60 L214 298') + arter('M178 322 Q214 292 300 304');
    s += P(S, 'M98 62 Q150 44 202 62', 'none', 'muted', 8) + P(S, 'M98 62 Q150 44 202 62', 'none', 'paper', 4);
    s += P(S, 'M106 82 Q100 72 102 64 M194 82 Q200 72 198 64', 'none', 'line', 1.5);
    s += P(S, 'M104 82 L142 82 L150 94 L158 82 L196 82 L190 118 Q174 146 150 152 Q126 146 110 118 Z', 'basic-soft', 'basic', 2);
    s += P(S, 'M116 136 L140 150 L136 170 L114 166 Z', 'warn-soft', 'warn', 1.5) + P(S, 'M184 136 L160 150 L164 170 L186 166 Z', 'warn-soft', 'warn', 1.5);
    s += P(S, 'M112 166 Q150 180 188 166 L188 180 Q150 194 112 180 Z', 'basic-soft', 'basic', 2);
    for (let y = 198; y <= 310; y += 14) s += P(S, `M120 ${y} Q150 ${y + 7} 180 ${y} L180 ${y + 8} Q150 ${y + 15} 120 ${y + 8} Z`, 'paper', 'line', 1.3);
    // vagus ve dalları
    s += P(S, 'M240 0 L240 334', 'none', 'warn', 4.5);
    s += P(S, 'M240 18 C251 18 251 50 240 50 C229 50 229 18 240 18 Z', 'warn-soft', 'warn', 2);
    s += P(S, 'M238 46 Q200 28 166 38', 'none', 'warn', 3);
    s += P(S, 'M239 58 Q226 70 208 78', 'none', 'warn', 3);
    s += P(S, 'M208 78 Q194 70 182 74 L170 88', 'none', 'warn', 2.5) + P(S, 'M170 88 Q160 98 150 102', 'none', 'warn', 2, ';stroke-dasharray:4 4');
    s += P(S, 'M208 78 Q204 118 178 152', 'none', 'warn', 2.5);
    s += P(S, 'M240 300 C246 326 212 330 204 312 C196 290 188 240 184 184', 'none', 'crit', 3);
    // tiroit bezi (rekürren sinirin önünde)
    const lob = 'M120 196 C92 194 84 242 98 270 C108 288 124 276 126 252 L126 202 Z';
    s += P(S, lob, 'clin-soft', 'clin', 1.6, ';opacity:.86') + P(S, 'M180 196 C208 194 216 242 202 270 C192 288 176 276 174 252 L174 202 Z', 'clin-soft', 'clin', 1.6, ';opacity:.86');
    s += P(S, 'M126 214 Q150 222 174 214 L174 234 Q150 242 126 234 Z', 'clin-soft', 'clin', 1.4, ';opacity:.86');
    s += S.t(84, 252, 'Tiroides', { a: 'end', c: 'k', renk: 'clin' }) + (S.dar ? '' : S.t(100, 160, 'Cricotiroideo', { a: 'end', c: 'k', renk: 'warn' }));
    s += S.ok([ [240, 318], [240, 340] ], { renk: 'warn', w: 3 });
    // sinir uyarısı akışı
    s += S.akis([ [240, 0], [240, 330] ], t, { renk: 'warn', n: 4, r: 3.2, hiz: 0.25 });
    s += S.akis([ [239, 58], [208, 78], [200, 120], [178, 152] ], t, { renk: 'warn', n: 2, r: 3, hiz: 0.4 });
    s += S.akis([ [240, 300], [236, 324], [206, 316], [192, 268], [184, 184] ], t, { renk: 'crit', n: 3, r: 3, hiz: 0.35 });
    [ [256, 34, 1], [198, 24, 2], [180, 64, 3], [204, 112, 4], [222, 322, 5], [258, 322, 6]].forEach(([x, y, n]) => { s += rozetNo(S, x, y, n); });
    return s;
  }
  const VAGUS_L = [
    ['Nervio vago (X)', 'bulbo → ganglios vagales'],
    ['Plexo faríngeo', 'primera rama mayor del vago'],
    ['NLS · rama interna', 'sensibilidad mucosa supraglótica'],
    ['NLS · rama externa', 'cricotiroideo: tensa la cuerda, tono ↑'],
    ['Nervio laríngeo recurrente', 'tras la tiroides · resto de músculos laríngeos'],
    ['Vago distal', 'vísceras torácicas y abdominales']
  ];
  // Larinks koronal kesit + NIM tüpü (yerel ≈ 40–260 × 0–330)
  function nimLarinks(S, t) {
    let s = '';
    s += P(S, 'M40 0 L84 0 C88 50 96 92 112 120 L128 150 L112 168 C100 196 98 240 98 330 L40 330 Z', 'crit-soft', 'crit', 1.5);
    s += P(S, 'M260 0 L216 0 C212 50 204 92 188 120 L172 150 L188 168 C200 196 202 240 202 330 L260 330 Z', 'crit-soft', 'crit', 1.5);
    s += P(S, 'M108 136 L128 150 L108 164', 'none', 'paper', 4) + P(S, 'M192 136 L172 150 L192 164', 'none', 'paper', 4);
    s += P(S, 'M128 -4 L128 312 L172 296 L172 -4 Z', 'paper', 'muted', 2, ';opacity:.95');
    s += P(S, 'M136 -4 L136 306 M164 -4 L164 300', 'none', 'line', 1);
    s += P(S, 'M128 214 C96 218 96 258 128 262 Z', 'accent-soft', 'accent', 1.5) + P(S, 'M172 214 C204 218 204 258 172 262 Z', 'accent-soft', 'accent', 1.5);
    s += P(S, 'M123 132 L131 132 L131 168 L123 168 Z', 'accent', 'accent', 1) + P(S, 'M169 132 L177 132 L177 168 L169 168 Z', 'accent', 'accent', 1);
    s += P(S, 'M130 132 L130 -4 M170 132 L170 -4', 'none', 'accent', 1.2);
    s += P(S, 'M150 -4 L150 330', 'none', 'muted', 1, ';stroke-dasharray:3 5');
    s += S.akis([ [128, 150], [128, 132], [130, 60], [130, -4] ], t, { renk: 'accent', n: 2, r: 2.6, hiz: 0.5 });
    return s;
  }
  function emgIz(S, x0, y0, w, h, t, aktif) {
    const pts = [];
    for (let k = 0; k <= 140; k++) {
      const u = (k / 140 + t * 0.3) % 1, b = u % 0.5;
      const amp = aktif ? (b < 0.1 ? h * 0.42 * Math.sin(k * 2.1) * Math.sin((b / 0.1) * Math.PI) : h * 0.03 * Math.sin(k * 1.7)) : 0;
      pts.push([x0 + (w * k) / 140, y0 - amp]);
    }
    return S.cizgi(pts, { renk: aktif ? 'ok' : 'muted', w: 1.7 });
  }
  function monitor(S, x, y, w, h, t, aktif) {
    let s = S.kutu(x, y, w, h, { dolgu: 'paper', renk: 'ink', r: 10, w: 2 });
    s += S.kutu(x + 10, y + 10, w - 20, h - 42, { dolgu: 'basic-soft', renk: 'line', r: 4 });
    s += emgIz(S, x + 16, y + 10 + (h - 42) / 2, w - 32, h - 42, t, aktif);
    s += S.t(x + 14, y + h - 12, 'EMG · NIM-Response 3.0', { c: 'k b' });
    s += S.daire(x + w - 30, y + h - 17, 6, { dolgu: aktif ? 'ok' : 'muted', renk: 'paper' });
    return s;
  }
  function nimSahne(S, t, nmb) {
    const dar = S.dar;
    let s = '';
    if (dar) {
      s += g(nimLarinks(S, t), 30, 4, 0.9);
      s += P(S, 'M183 0 C220 -4 300 20 300 60 L300 312', 'none', 'accent', 1.4, ';opacity:0');
      s += monitor(S, 30, 312, 300, 132, t, !nmb);
      const sat = nmb
        ? [ ['b', 'BNM no despolarizante → EMG silencioso', 'crit'], ['k', 'Aunque se estimule el nervio, no hay respuesta muscular;'], ['k', 'por eso está contraindicado.'], ['k', 'Intubación: succinilcolina o', 'ok'], ['k', 'propofol sin relajante', 'ok']]
        : [ ['b', 'Banda de electrodos = nivel de las cuerdas', 'accent'], ['k', '• TET algo mayor → contacto con la mucosa'], ['k', '• Tubo fijado en la línea media'], ['k', '• Sin anestésico local en el lubricante'], ['k', '• Succinilcolina o sin relajante']];
      sat.forEach(([c, y, r], k) => { s += S.t(20, 474 + k * 26, y, { c, renk: r }); });
      return s;
    }
    s += g(nimLarinks(S, t), 10, 14);
    s += P(S, 'M180 14 C200 -6 300 10 330 60', 'none', 'accent', 1.6);
    s += monitor(S, 330, 30, 290, 150, t, !nmb);
    if (nmb) {
      s += S.rozet(475, 214, 'BNM no despolarizante → EMG silencioso', { dolgu: 'crit-soft', renk: 'crit', w: 290 });
      s += S.t(332, 252, ['Aunque se estimule el nervio, no se produce respuesta muscular;', 'se pierde la monitorización → contraindicado.'], { c: 'k' });
      s += S.rozet(475, 314, 'Succinilcolina o propofol sin relajante ✓', { dolgu: 'ok-soft', renk: 'ok', w: 290 });
    } else {
      s += S.cizgi([ [190, 164], [326, 210] ], { renk: 'accent', w: 1.4 });
      s += S.t(332, 214, 'Banda de electrodos = nivel de las cuerdas', { c: 'b', renk: 'accent' });
      s += S.t(332, 246, ['• TET algo mayor → contacto con la mucosa', '• Tubo fijado en la línea media', '• Sin anestésico local en el lubricante', '• Succinilcolina o sin relajante'], { c: 'k', lh: 22 });
    }
    s += S.cizgi([ [214, 252], [282, 262] ], { renk: 'accent', w: 1.2 }) + S.t(286, 267, 'balón traqueal', { c: 'k', renk: 'accent' });
    return s;
  }
  // Trakeostomi geçişi: sagital kesit, dört evre (yerel ≈ 0–250 × 0–330)
  function trakeo(S, t) {
    const ph = t >= 90 ? 3 : Math.floor((t % 14) / 3.5);
    let s = '';
    s += P(S, 'M40 -6 C36 110 44 220 52 336 L150 336 L150 -6 Z', 'warn-soft', 'none', 0);
    s += P(S, 'M40 -6 C36 110 44 220 52 336', 'none', 'muted', 2);
    s += P(S, 'M150 40 C140 20 130 8 120 -6', 'none', 'muted', 3) + P(S, 'M232 40 C236 20 240 8 244 -6', 'none', 'muted', 3);
    s += P(S, 'M232 40 L232 336', 'none', 'muted', 3);
    [60, 86, 112, 138, 164, 216, 242, 268, 294, 320].forEach((y) => { s += S.kutu(144, y, 12, 16, { dolgu: 'basic-soft', renk: 'basic', r: 4 }); });
    if (ph >= 2) s += P(S, 'M38 184 L152 184 L152 212 L40 212 Z', 'paper', 'none', 0) + P(S, 'M38 184 L152 184 M40 212 L152 212', 'none', 'crit', 2);
    else if (ph === 1) s += P(S, 'M146 190 L156 206', 'none', 'crit', 3) + P(S, 'M96 150 L136 188', 'none', 'ink', 2.5) + P(S, 'M88 138 L100 154', 'none', 'muted', 6);
    // endotrakeal tüp
    const uc = ph <= 1 ? 316 : 172, op = ph === 3 ? ';opacity:.25' : '';
    s += P(S, `M178 -6 L178 ${uc} L204 ${uc - 8} L204 -6 Z`, 'paper', 'muted', 2, op);
    const k1 = uc - 44, k2 = uc - 14, gen = ph === 0 ? 26 : 5;
    if (ph !== 3) s += P(S, `M178 ${k1} C${178 - gen} ${k1 + 3} ${178 - gen} ${k2 - 3} 178 ${k2} Z M204 ${k1} C${204 + gen} ${k1 + 3} ${204 + gen} ${k2 - 3} 204 ${k2} Z`, 'accent-soft', 'accent', 1.4);
    if (ph === 0) {
      s += P(S, 'M191 -6 L191 300', 'none', 'clin', 2) + S.akis([ [191, 300], [191, -6] ], t, { renk: 'crit', n: 4, r: 3, hiz: 0.5 });
      s += S.rozet(96, 40, 'FiO₂ ≤ 30%', { dolgu: 'crit-soft', renk: 'crit' });
    }
    if (ph === 2) {
      s += S.ok([ [176, 198], [34, 198] ], { renk: 'warn', w: 2 }) + S.akis([ [176, 198], [30, 198] ], t, { renk: 'warn', n: 5, r: 3, hiz: 0.7 });
      s += S.rozet(96, 240, 'gran fuga', { dolgu: 'warn-soft', renk: 'warn' });
    }
    if (ph === 3) {
      const yol = 'M0 198 L150 198 C176 198 192 214 192 240 L192 310';
      s += P(S, yol, 'none', 'muted', 24) + P(S, yol, 'none', 'paper', 19);
      s += P(S, 'M36 172 L36 224', 'none', 'ink', 6);
      s += P(S, 'M179 276 C154 279 154 299 179 302 Z M205 276 C230 279 230 299 205 302 Z', 'accent-soft', 'accent', 1.4);
      s += S.akis([ [192, 300], [192, 240], [150, 198], [0, 198] ], t, { renk: 'ok', n: 4, r: 3, hiz: 0.5 });
      s += S.rozet(96, 250, 'ETCO₂ ✓', { dolgu: 'ok-soft', renk: 'ok' });
    }
    return { s, ph };
  }
  const TR_L = [
    ['Aspiración; si se usa cauterio', 'FiO₂ ≤ 30% (lo mejor es no usar cauterio)'],
    ['Desinflar el balón (para que el bisturí no lo perfore)', 'se incide la pared traqueal'],
    ['punta del TET justo por encima de la incisión', 'gran fuga → ventilación difícil'],
    ['Tubo de traqueostomía con balón, inflar el balón', 'capnografía + auscultar ambos lados → retirar TET']
  ];
  function liste(S, x, y, dy, L, aktif, no = true) {
    let s = '';
    L.forEach(([a, b], k) => {
      const on = aktif < 0 || k === aktif;
      if (no) s += rozetNo(S, x + 10, y + k * dy - 5, k + 1, on);
      s += S.t(x + (no ? 28 : 0), y + k * dy, a, { c: 'k b', renk: on ? 'ink' : 'muted' }) + S.t(x + (no ? 28 : 0), y + k * dy + (S.dar ? 19 : 17), b, { c: 'k', renk: on ? 'ink' : 'muted' });
    });
    return s;
  }
  // Serbest flep: anastomoz ve perfüzyon karşılaştırması
  function flepSira(S, x0, x1, xf, y, fw, iyi, t) {
    let s = '';
    const xa = (x0 + x1) / 2;
    const tup = (a, b, r) => P(S, `M${a} ${y}L${b} ${y}`, 'none', 'crit', 2 * r + 6) + P(S, `M${a} ${y}L${b} ${y}`, 'none', 'crit-soft', 2 * r);
    s += tup(x0, xa, 11) + tup(xa, xf + 6, iyi ? 11 : 5);
    for (let k = -2; k <= 2; k++) s += P(S, `M${xa - 4} ${y + k * 6}L${xa + 4} ${y + k * 6 + 3}`, 'none', 'ink', 1.4);
    const fx = (v) => xf + (v * fw) / 210;
    s += P(S, `M${fx(0)} ${y - 48} C${fx(60)} ${y - 70} ${fx(170)} ${y - 62} ${fx(200)} ${y - 20} C${fx(216)} ${y + 30} ${fx(150)} ${y + 62} ${fx(80)} ${y + 56} C${fx(20)} ${y + 50} ${fx(-6)} ${y + 20} ${fx(0)} ${y - 48} Z`,
      iyi ? 'crit-soft' : 'paper', iyi ? 'crit' : 'muted', 2, iyi ? '' : ';stroke-dasharray:6 4');
    const dallar = [ [ [fx(0), y], [fx(70), y - 30], [fx(150), y - 36] ], [ [fx(0), y], [fx(90), y], [fx(180), y - 4] ], [ [fx(0), y], [fx(70), y + 28], [fx(140), y + 36] ] ];
    dallar.forEach((d) => { s += S.cizgi(d, { renk: iyi ? 'crit' : 'muted', w: iyi ? 2.4 : 1.2 }); s += S.akis(d, t, { renk: 'crit', n: iyi ? 3 : 1, r: iyi ? 3 : 2.4, hiz: iyi ? 0.5 : 0.15 }); });
    s += S.akis([ [x0, y], [xf, y] ], t, { renk: 'crit', n: iyi ? 6 : 2, r: iyi ? 4 : 3, hiz: iyi ? 0.45 : 0.12 });
    s += S.t(xa, y + 34, 'anastomosis', { a: 'middle', c: 'k m' });
    return s;
  }
  function flep(S, t) {
    const dar = S.dar;
    if (dar) {
      return S.t(14, 30, 'PA basal · normotermia · Hto 27–30%', { c: 'b k', renk: 'ok' })
        + flepSira(S, 14, 200, 200, 120, 140, true, t)
        + S.t(14, 238, 'Fenilefrina o hipotermia', { c: 'b k', renk: 'crit' }) + S.t(14, 258, '→ vasoconstricción, perfusión del colgajo ↓', { c: 'k', renk: 'crit' })
        + flepSira(S, 14, 200, 200, 340, 140, false, t)
        + S.t(14, 452, ['Evitar: vasodilatadores (nitroprusiato,', 'hidralazina) → presión de perfusión ↓;', 'diuresis excesiva → perfusión del injerto ↓'], { c: 'k', lh: 20 });
    }
    return S.t(30, 26, 'Presión arterial basal · normotermia · Hto 27–30%', { c: 'b k', renk: 'ok' })
      + flepSira(S, 30, 380, 380, 90, 210, true, t)
      + S.t(30, 186, 'Fenilefrina o hipotermia → vasoconstricción → perfusión del colgajo ↓', { c: 'b k', renk: 'crit' })
      + flepSira(S, 30, 380, 380, 252, 210, false, t)
      + S.t(30, 336, 'Evitar: vasodilatadores (nitroprusiato, hidralazina) → presión de perfusión ↓ · diuresis excesiva → perfusión del injerto ↓', { c: 'k' });
  }
  VIZ.kl16b_nim = (el) => SEKIL.adim(el, {
    baslik: 'Ramas del vago, tubo NIM, traqueostomía y colgajo libre',
    vb: [640, 350],
    vbDar: [360, 610],
    hareket: true,
    oto: false,
    adimlar: [
      {
        ad: 'Ramas del vago',
        metin: 'El vago sale del bulbo y, tras los ganglios del cuello, da el plexo faríngeo, el nervio laríngeo superior (rama interna: sensibilidad por encima de las cuerdas vocales; rama externa: cricotiroideo) y el nervio laríngeo recurrente, que pasa justo por detrás de la tiroides. La lesión del laríngeo superior puede causar ronquera y disminución de la intensidad de la voz; la lesión unilateral del recurrente, cambio de la voz, y la bilateral, afonía y dificultad respiratoria. [[K7 s. 1480–1481]]',
        ciz: (S, t) => {
          if (S.dar) return g(vagusAnat(S, t), -30, 6) + liste(S, 14, 368, 40, VAGUS_L, -1);
          return g(vagusAnat(S, t), -20, 6) + liste(S, 346, 32, 52, VAGUS_L, -1);
        }
      },
      {
        ad: 'Tubo NIM',
        metin: 'En el tubo EMG NIM la banda de electrodos se coloca a la altura de las cuerdas vocales; para aumentar el contacto con la mucosa se elige un tubo algo mayor, el tubo se fija en la línea media y el lubricante no contiene anestésico local. La integridad nerviosa se monitoriza con EMG continuo. [[K7 s. 1481–1482]]',
        ciz: (S, t) => nimSahne(S, t, false)
      },
      {
        ad: 'BNM no despolarizante',
        metin: 'Los relajantes musculares no despolarizantes están contraindicados porque impiden la monitorización EMG; la intubación se hace con succinilcolina o sin administrar ningún relajante (p. ej., propofol). En la disección del cuello, la tiroidectomía y la parotidectomía, el cirujano puede pedir también que no se administren BNM para estimular el nervio accesorio espinal y el facial. [[K7 s. 1481–1482]]',
        ciz: (S, t) => nimSahne(S, t, true)
      },
      {
        ad: 'Traqueostomía',
        metin: 'Antes de entrar en la tráquea se aspiran el tubo y la hipofaringe y, si se usa cauterio, se reduce la FiO₂ al 30% o menos; se desinfla el balón y, al cortar la tráquea, se retrae el TET hasta que su punta queda justo por encima de la incisión. El TET se retira cuando se confirma la posición del tubo de traqueostomía con balón con capnografía y auscultación bilateral; inmediatamente después, un aumento de la PIP sugiere una posición incorrecta, broncoespasmo, restos o secreciones o, rara vez, un neumotórax. [[K7 s. 1482]]',
        ciz: (S, t) => {
          const r = trakeo(S, t);
          if (S.dar) return g(r.s, 50, 4, 0.95) + liste(S, 14, 360, 52, TR_L, r.ph) + S.t(14, 578, ['Después PIP ↑: posición incorrecta, broncoespasmo,', 'restos/secreciones, rara vez neumotórax'], { c: 'k m', lh: 19 });
          return g(r.s, 20, 8) + liste(S, 300, 40, 64, TR_L, r.ph) + S.t(300, 300, ['Justo después: PIP ↑: posición incorrecta, broncoespasmo,', 'restos/secreciones, rara vez neumotórax'], { c: 'k m' });
        }
      },
      {
        ad: 'Colgajo libre',
        metin: 'Tras la anastomosis la presión arterial se mantiene en el nivel basal; se minimizan los vasoconstrictores como la fenilefrina y se evitan los vasodilatadores como el nitroprusiato y la hidralazina. Por razones reológicas se desea un hematocrito de 27–30% y se evita la diuresis excesiva; la vasoconstricción por hipotermia también perjudica la perfusión del colgajo. [[K7 s. 1479]][[K7 s. 1483]]',
        ciz: (S, t) => flep(S, t)
      }
    ]
  });

  /* ---------- 3) Maksillofasiyal cerrahi: Le Fort, nazal tüpler, paylaşılan hava yolu ---------- */
  const LF_METIN = {
    lf1: 'La fractura de Le Fort I separa el maxilar de forma horizontal por debajo de la abertura nasal (esquemático). La advertencia del libro sobre la base de cráneo se refiere a Le Fort II y III; en toda intubación nasal debe evitarse la presión sobre la abertura nasal. [[K7 s. 1485]][[K7 s. 1487]]',
    lf2: 'La fractura de Le Fort II (piramidal) se extiende, en el dibujo esquemático, del puente nasal al suelo de la órbita; como puede acompañarse de una fractura de base de cráneo, debe valorarse con cuidado la posibilidad de intubación nasal. [[K7 s. 1485]][[K7 s. 1487]]',
    lf3: 'La fractura de Le Fort III separa, en el dibujo esquemático, el tercio medio de la cara del cráneo; la fractura de base de cráneo que puede acompañarla contraindica la intubación nasal. [[K7 s. 1485]][[K7 s. 1487]]',
    tup: 'En cirugía dental y oral se dirige en sentido cefálico, por encima de la frente, un tubo recto cortado a la altura de la fosa nasal y con un conector acodado flexible (A) o un tubo RAE nasal con una curva en ángulo recto preformada a la altura de la nariz (B); en cirugías largas, la presión sobre la abertura nasal puede causar necrosis tisular. [[K7 s. 1484–1486]]',
    imf: 'Cuando se gira la cabeza 90°–180° en dirección opuesta al anestesiólogo, aumenta el riesgo de que el tubo se acode, se desconecte o sea perforado por un instrumento; se monitorizan el ETCO₂ y la PIP y se auscultan los ruidos respiratorios con un estetoscopio esofágico. Se comprueba que se haya retirado el taponamiento faríngeo antes de la FIM y antes de la extubación; en el paciente con alambres, el aspirador y el cortaalambres están junto a la cama. [[K7 s. 1487–1488]]'
  };
  const LF_HAT = {
    lf1: { renk: 'accent', cizgi: [ [-67, 100], [67, 100] ], bolge: [ [-67, 100], [67, 100], [62, 113], [40, 124], [0, 127], [-40, 124], [-62, 113] ] },
    lf2: { renk: 'warn', cizgi: [ [-66, 104], [-48, 58], [-36, 30], [-22, 10], [-10, -8], [0, -12], [10, -8], [22, 10], [36, 30], [48, 58], [66, 104] ],
      bolge: [ [-66, 104], [-48, 58], [-36, 30], [-22, 10], [-10, -8], [0, -12], [10, -8], [22, 10], [36, 30], [48, 58], [66, 104], [62, 113], [0, 127], [-62, 113] ] },
    lf3: { renk: 'crit', cizgi: [ [-100, 40], [-72, -14], [-60, 12], [-30, 16], [-14, -8], [0, -14], [14, -8], [30, 16], [60, 12], [72, -14], [100, 40] ],
      bolge: [ [-100, 40], [-72, -14], [-60, 12], [-30, 16], [-14, -8], [0, -14], [14, -8], [30, 16], [60, 12], [72, -14], [100, 40], [98, 54], [72, 78], [64, 112], [0, 127], [-64, 112], [-72, 78], [-98, 54] ] }
  };
  // Önden kafatası (yerel koordinat, merkez 0; ≈ −105…105 × −130…196)
  function kafatasi(S, lf, t) {
    let s = '';
    s += P(S, 'M-84 64 L-80 136 C-66 174 -30 196 0 196 C30 196 66 174 80 136 L84 64 L72 70 L66 130 L-66 130 L-72 70 Z', 'warn-soft', 'muted', 2);
    s += P(S, 'M-92 10 C-102 -70 -60 -128 0 -128 C60 -128 102 -70 92 10 L100 40 C98 58 84 68 72 78 L64 112 C40 124 -40 124 -64 112 L-72 78 C-84 68 -98 58 -100 40 Z', 'warn-soft', 'muted', 2);
    s += P(S, 'M-72 -8 C-74 -36 -20 -40 -14 -12 C-10 10 -22 28 -44 28 C-64 28 -70 12 -72 -8 Z M72 -8 C74 -36 20 -40 14 -12 C10 10 22 28 44 28 C64 28 70 12 72 -8 Z', 'muted', 'muted', 1.5, ';fill-opacity:.5');
    s += P(S, 'M0 34 C-12 34 -22 62 -20 80 C-18 92 -8 96 0 92 C8 96 18 92 20 80 C22 62 12 34 0 34 Z', 'muted', 'muted', 1.5, ';fill-opacity:.5');
    s += P(S, 'M-5 -12 L-9 34 M5 -12 L9 34 M-72 30 C-86 34 -96 40 -100 40 M72 30 C86 34 96 40 100 40', 'none', 'line', 1.4);
    for (let k = -5; k < 5; k++) { const x = k * 10 + 1, y = 112 - Math.pow(Math.abs(x + 4) / 50, 2) * 6; s += `<rect x="${x}" y="${y}" width="8.5" height="15" rx="3" style="fill:${S.renk('paper')};stroke:${S.renk('line')};stroke-width:1"/>`; }
    for (let k = -4; k < 4; k++) { const x = k * 10 + 1; s += `<rect x="${x}" y="129" width="8.5" height="13" rx="3" style="fill:${S.renk('paper')};stroke:${S.renk('line')};stroke-width:1"/>`; }
    s += P(S, 'M-26 -24 L26 -24', 'none', lf === 'lf1' ? 'line' : 'crit', 1.6, ';stroke-dasharray:4 4');
    const H = LF_HAT[lf], dy = 2.2 * Math.sin(t * 2.4);
    s += `<g transform="translate(0 ${dy.toFixed(1)})">${S.cizgi(H.bolge, { renk: 'none', dolgu: H.renk + '-soft' }).replace('opacity:1', 'opacity:.55')}</g>`;
    s += S.cizgi(H.cizgi, { renk: H.renk, w: 4 });
    return s;
  }
  function lfTablo(S, x, y, lf) {
    let s = S.t(x, y, 'Fractura', { c: 'k b m' }) + S.t(x + 120, y, 'Fractura de base de cráneo', { c: 'k b m' });
    [ ['lf1', 'Le Fort I', '—'], ['lf2', 'Le Fort II', 'puede coexistir'], ['lf3', 'Le Fort III', 'puede coexistir']].forEach(([d, ad, kt], k) => {
      const yy = y + 34 + k * 38, on = d === lf, r = LF_HAT[d].renk;
      if (on) s += S.kutu(x - 8, yy - 22, S.dar ? 336 : 282, 34, { dolgu: r + '-soft', renk: r, r: 8 });
      s += S.cizgi([ [x, yy - 5], [x + 26, yy - 5] ], { renk: r, w: 4 }) + S.t(x + 34, yy, ad, { c: on ? 'b k' : 'k' }) + S.t(x + 120, yy, kt, { c: on ? 'b k' : 'k', renk: kt === '—' ? 'muted' : 'crit' });
    });
    return s;
  }
  // Nazal tüp paneli (yerel ≈ 0–300 × 0–320); tip 'a' kesilmiş düz tüp + konnektör, 'b' nazal RAE
  function nazalTup(S, tip) {
    let s = S.t(150, 18, tip === 'a' ? 'A · TET recto cortado + conector flexible' : 'B · Tubo RAE nasal', { a: 'middle', c: 'b k' });
    const ic = 'M120 150 L190 150 C236 150 250 186 250 226 L250 300';
    const dis = tip === 'a' ? '' : 'M120 150 L100 150 C86 150 80 142 80 128 L80 62';
    const yol = ic + (dis ? ' ' + dis : '');
    s += P(S, yol, 'none', 'muted', 16) + P(S, yol, 'none', 'paper', 11);
    s += P(S, 'M243 300 L257 308 L257 300', 'paper', 'muted', 1.5);
    s += P(S, 'M236 258 C230 262 230 288 236 292 L264 292 C270 288 270 262 264 258 Z', 'accent-soft', 'accent', 1.5);
    s += P(S, 'M262 262 C276 230 278 160 280 70', 'none', 'accent', 1.2) + P(S, 'M280 44 C290 44 290 66 280 66 C270 66 270 44 280 44 Z', 'accent-soft', 'accent', 1.2);
    if (tip === 'a') {
      s += P(S, 'M120 140 L120 160', 'none', 'ink', 2.5);
      const kon = 'M120 150 L94 150 C72 150 64 132 64 110 L64 72';
      s += P(S, kon, 'none', 'clin', 14) + P(S, kon, 'none', 'clin-soft', 10, ';stroke-dasharray:3 2');
      s += S.kutu(55, 52, 18, 20, { dolgu: 'paper', renk: 'ink', r: 3 }) + P(S, 'M64 52 L64 24', 'none', 'line', 9);
      s += S.t(96, 80, ['conector', 'acodado flexible'], { c: 'k b', renk: 'clin', lh: 16 });
      s += S.t(150, 136, 'tubo recto cortado', { a: 'start', c: 'k m' });
    } else {
      s += S.kutu(72, 42, 16, 20, { dolgu: 'paper', renk: 'ink', r: 3 }) + P(S, 'M80 42 L80 20', 'none', 'line', 9);
      s += P(S, 'M80 140 C80 154 92 160 106 160', 'none', 'accent', 2.5, ';stroke-dasharray:3 3');
      s += S.t(96, 80, ['preformado', 'en ángulo recto'], { c: 'k b', renk: 'accent', lh: 16 });
      s += S.t(150, 136, 'tubo de una pieza', { a: 'start', c: 'k m' });
    }
    s += S.ok([ [22, 200], [22, 64] ], { renk: 'muted', w: 2 }) + S.t(14, 132, 'cefálico · sobre la frente', { a: 'middle', c: 'k m', r: -90 });
    s += S.daire(120, 150, 15, { dolgu: 'none', renk: 'crit', w: 2.2 }) + P(S, 'M120 116 L120 184', 'none', 'crit', 1.2, ';stroke-dasharray:4 4');
    s += S.t(120, 206, 'fosa nasal', { a: 'middle', c: 'k b', renk: 'crit' }) + S.t(120, 224, 'presión → necrosis', { a: 'middle', c: 'k', renk: 'crit' });
    s += S.t(232, 318, 'balón', { a: 'end', c: 'k', renk: 'accent' });
    return s;
  }
  // Paylaşılan hava yolu: ameliyat masası 0°→90°→180° döner (yukarıdan bakış)
  function masaAci(t) {
    const tt = t % 12, seg = Math.floor(tt / 4), hedef = [0, 90, 180][seg], once = [180, 0, 90][seg];
    const u = Math.min(1, (tt % 4) / 1.2), e = u < 0.5 ? 2 * u * u : 1 - Math.pow(-2 * u + 2, 2) / 2;
    return once + (hedef - once) * e;
  }
  function imf(S, t) {
    const dar = S.dar, ang = masaAci(t), rad = (ang * Math.PI) / 180;
    const cx = 220, cy = 168, hx = cx - 84 * Math.cos(rad), hy = cy - 84 * Math.sin(rad);
    let s = S.kutu(16, 110, 70, 110, { dolgu: 'paper', renk: 'ink', r: 8, w: 2 }) + S.kutu(24, 120, 54, 34, { dolgu: 'basic-soft', renk: 'line', r: 3 });
    s += S.daire(36, 176, 7, { dolgu: 'paper', renk: 'muted' }) + S.daire(64, 176, 7, { dolgu: 'paper', renk: 'muted' });
    s += S.t(51, 240, ['Aparato de', 'anestesia'], { a: 'middle', c: 'k m', lh: 16 });
    s += `<g transform="translate(${cx} ${cy}) rotate(${ang.toFixed(1)})">`
      + `<rect x="-104" y="-34" width="208" height="68" rx="14" style="fill:${S.renk('basic-soft')};stroke:${S.renk('basic')};stroke-width:2"/>`
      + `<rect x="-98" y="-24" width="34" height="48" rx="10" style="fill:${S.renk('paper')};stroke:${S.renk('basic')};stroke-width:1.5"/></g>`;
    const risk = ang > 60;
    const devre = `M86 150 C130 150 ${(hx + 86) / 2} ${hy - 70} ${hx} ${hy}`;
    s += P(S, devre, 'none', risk ? 'warn' : 'muted', 9) + P(S, devre, 'none', 'paper', 4);
    s += S.daire(hx, hy, 7, { dolgu: 'accent', renk: 'paper', w: 2 });
    s += S.t(Math.min(Math.max(hx, 46), (dar ? 360 : 340) - 46), hy - 14, 'cabeza · TET', { a: 'middle', c: 'b k', renk: 'accent' });
    s += S.rozet(cx, 288, `Giro de cabeza ≈ ${Math.round(ang)}°`, { dolgu: risk ? 'warn-soft' : 'accent-soft', renk: risk ? 'warn' : 'accent' });
    s += S.t(cx, 318, risk ? 'riesgo de acodamiento · desconexión · perforación ↑' : 'Vigilar: ETCO₂ · PIP · estetoscopio esofágico', { a: 'middle', c: 'k', renk: risk ? 'warn' : 'ink' });
    const aktif = Math.floor((t % 12) / 3);
    const TL = [
      ['Colocar tapón faríngeo', 'sin paso de sangre ni restos a la laringe'],
      ['Antes de la FIM: ¿se ha retirado el taponamiento?', 'preguntar antes del cerclaje'],
      ['Antes de la extubación: preguntar de nuevo', 'si queda el taponamiento, obstrucción grave'],
      ['Junto a la cama: aspirador + cortaalambres', 'edema: vigilancia con TET / intercambiador']
    ];
    const x0 = dar ? 22 : 372, y0 = dar ? 372 : 46, dy = dar ? 58 : 76;
    s += S.cizgi([ [x0, y0 - 6], [x0, y0 + 3 * dy] ], { renk: 'line', w: 3 });
    TL.forEach(([a, b], k) => {
      const on = k <= aktif, y = y0 + k * dy;
      s += S.daire(x0, y - 5, 11, { dolgu: on ? (k === 1 || k === 2 ? 'crit' : 'ok') : 'paper', renk: on ? 'paper' : 'muted', w: 2 });
      s += S.t(x0, y, k === 1 || k === 2 ? '?' : '✓', { a: 'middle', c: 'b k', renk: on ? 'paper' : 'muted' });
      s += S.t(x0 + 20, y, a, { c: 'k b', renk: on ? 'ink' : 'muted' }) + S.t(x0 + 20, y + (dar ? 19 : 18), b, { c: 'k', renk: on ? 'ink' : 'muted' });
    });
    return s;
  }
  VIZ.kl16b_lefort = (el) => SEKIL.sahne(el, {
    baslik: 'Fracturas de Le Fort, tubos nasales y vía aérea compartida',
    vb: [640, 340],
    vbDar: [360, 610],
    hareket: true,
    sure: 12,
    secenek: {
      id: 'gor',
      ad: 'Vista',
      liste: [
        { d: 'lf1', ad: 'Le Fort I' },
        { d: 'lf2', ad: 'Le Fort II' },
        { d: 'lf3', ad: 'Le Fort III' },
        { d: 'tup', ad: 'Tubos nasales' },
        { d: 'imf', ad: 'Tapón y FIM' }
      ]
    },
    ciz: (S, t, p) => {
      const dar = S.dar;
      if (p.gor === 'tup') {
        if (dar) return g(nazalTup(S, 'a'), 26, 0, 0.92) + g(nazalTup(S, 'b'), 26, 300, 0.92);
        return g(nazalTup(S, 'a'), 0, 8) + g(nazalTup(S, 'b'), 330, 8) + P(S, 'M318 30 L318 320', 'none', 'line', 1, ';stroke-dasharray:4 6');
      }
      if (p.gor === 'imf') return imf(S, t);
      const ad = { lf1: 'Le Fort I · fractura horizontal', lf2: 'Le Fort II · fractura piramidal', lf3: 'Le Fort III · disyunción craneofacial' }[p.gor];
      const kt = p.gor !== 'lf1';
      if (dar) {
        return g(kafatasi(S, p.gor, t), 180, 128, 0.84) + S.t(90, 113, 'base de cráneo', { a: 'end', c: 'k m' }) + P(S, 'M92 108 L158 108', 'none', 'muted', 1)
          + S.t(180, 330, ad, { a: 'middle', c: 'b' }) + lfTablo(S, 20, 368, p.gor)
          + S.rozet(180, 520, kt ? 'Intubación nasal: valorar con cuidado' : 'Con todo tubo nasal, evitar la presión sobre la nariz', { dolgu: kt ? 'crit-soft' : 'accent-soft', renk: kt ? 'crit' : 'accent' });
      }
      return g(kafatasi(S, p.gor, t), 170, 132, 0.92) + S.t(72, 115, 'base de cráneo', { a: 'end', c: 'k m' }) + P(S, 'M76 110 L146 110', 'none', 'muted', 1)
        + S.t(352, 42, ad, { c: 'b' }) + lfTablo(S, 360, 92, p.gor)
        + S.rozet(494, 252, kt ? 'Intubación nasal: valorar con cuidado' : 'Con todo tubo nasal, evitar la presión sobre la nariz', { dolgu: kt ? 'crit-soft' : 'accent-soft', renk: kt ? 'crit' : 'accent' })
        + S.t(494, 292, kt ? 'Fractura de base de cráneo → vía nasal contraindicada' : 'La advertencia sobre la base de cráneo es para II y III', { a: 'middle', c: 'k', renk: kt ? 'crit' : 'muted' });
    },
    metin: (p) => LF_METIN[p.gor]
  });

  /* ---------- 4) Orta kulak koronal anatomisi (SEKIL.cizim) ---------- */
  VIZ.kl16b_ortakulak = (el) => SEKIL.cizim(el, {
    baslik: 'Anatomía coronal del oído medio y del hueso temporal',
    giris: 'Dibujo esquemático. Toque las estructuras numeradas del oído medio y del hueso temporal para ver su relación con la anestesia y la cirugía. [[K7 s. 1488–1490]]',
    gorunumler: [{
      ad: 'Corte coronal',
      resim: '../img/klinik/16b-orta-kulak.webp',
      en: 1024,
      boy: 765,
      noktalar: [
        { x: 245, y: 400, ad: 'Conducto auditivo externo', metin: 'Con la cabeza elevada, para medir la presión de perfusión cerebral el transductor de presión arterial se pone a cero a la altura del conducto auditivo externo (cerebro). [[K7 s. 1482]][[K7 s. 1487]]' },
        { x: 472, y: 415, ad: 'Membrana timpánica y plano del injerto', metin: 'Cuando el cirujano coloca el injerto en la timpanoplastia, el oído medio pasa a ser una cavidad cerrada; tanto la presión positiva generada por la difusión del N₂O como la presión negativa que aparece al suspenderlo pueden desplazar el injerto. [[K7 s. 1489]]' },
        { x: 510, y: 285, ad: 'Cavidad del oído medio y huesecillos', metin: 'En la estapedectomía, la estapedotomía y la timpanoplastia, para conservar la visión microscópica se emplean elevación de la cabeza de 15°, adrenalina 1:50 000–1:200 000, hipotensión controlada y extubación profunda sin tos. [[K7 s. 1488–1489]]' },
        { x: 725, y: 530, ad: 'Trompa de Eustaquio', metin: 'Normalmente compensa con la salida pasiva de gas el aumento de presión del oído medio causado por el N₂O; pero si está obstruida por una otitis media crónica o una sinusitis, el N₂O puede causar pérdida de audición o rotura de la membrana. [[K7 s. 1488–1489]]' },
        { x: 590, y: 292, ad: 'Nervio facial (NC VII) y canal óseo', metin: 'En procedimientos como la resección de un tumor glómico o de un neurinoma del acústico se reconoce mediante estimulación nerviosa directa; no se usan bloqueantes neuromusculares sin consultar con el equipo quirúrgico. [[K7 s. 1489]]' },
        { x: 788, y: 432, ad: 'Oído interno (cóclea y conductos semicirculares)', metin: 'Como el oído interno está relacionado con la sensación de equilibrio, tras la operación pueden aparecer vértigo y NVPO; se mantiene la anestesia con propofol, se administran dexametasona y un antagonista de 5-HT₃ y se vigila el riesgo de caídas al caminar. [[K7 s. 1489–1490]]' }
      ]
    }]
  });

  /* ---------- 5) Orta kulakta N2O dinamiği (SEKIL.grafik) ---------- */
  function n2oBasinc(x, p) {
    if (p.kip === 'yok') return 0;
    const greft = 45;
    if (p.kip === 'erken') {
      const stopT = greft - p.kes;
      if (x <= stopT) return 0.35 * (1 - Math.exp(-x / 10));
      const rem = Math.max(0, 0.35 * Math.exp(-(greft - stopT) / 10));
      if (x < greft) return 0.35 * Math.exp(-(x - stopT) / 10);
      // greft kapandıktan sonra kalan N2O azalırsa hafif negatif sapma
      return -rem * (1 - Math.exp(-(x - greft) / 12)) * 2.2;
    }
    if (p.kip === 'devam') {
      if (x < greft) return 0.35 * (1 - Math.exp(-x / 10));
      return 0.35 + 2.65 * (1 - Math.exp(-(x - greft) / 14));
    }
    // greft sonrası kesildi -> negatif basınç
    if (x < greft) return 0.35 * (1 - Math.exp(-x / 10));
    if (x < greft + 10) return 0.35 + 1.1 * (1 - Math.exp(-(x - greft) / 8));
    const peak = 0.35 + 1.1 * (1 - Math.exp(-10 / 8));
    return peak - 3.6 * (1 - Math.exp(-(x - (greft + 10)) / 12));
  }
  VIZ.kl16b_n2o = (el) => SEKIL.grafik(el, {
    baslik: 'Óxido nitroso y presión del oído medio en la timpanoplastia',
    vb: [640, 320],
    vbDar: [380, 360],
    x: { min: 0, max: 90, ad: 'Tiempo quirúrgico (min · injerto = min 45)', adimlar: [0, 15, 30, 45, 60, 75, 90] },
    y: { min: -3, max: 3, ad: 'Presión relativa del oído medio', adimlar: [-3, 0, 3] },
    secenek: {
      id: 'kip',
      ad: 'Estrategia con N₂O',
      liste: [
        { d: 'yok', ad: 'Sin N₂O (opción preferida)' },
        { d: 'erken', ad: 'Suspender antes del injerto' },
        { d: 'devam', ad: 'Continuar tras el injerto' },
        { d: 'gec', ad: 'Suspender tras el injerto' }
      ]
    },
    param: [{ id: 'kes', ad: 'Minutos entre la suspensión del N₂O y el injerto (si se suspende antes)', min: 0, max: 35, adim: 5, deger: 20, birim: 'min' }],
    egriler: [{ f: n2oBasinc, ad: 'Tendencia de la presión', renk: 'accent', w: 3, adYer: 0.9 }],
    dikey: (p) => {
      const l = [{ x: 45, ad: 'Colocación del injerto', renk: 'clin' }];
      if (p.kip === 'erken') l.push({ x: 45 - p.kes, ad: 'N₂O suspendido', renk: 'ok' });
      if (p.kip === 'gec') l.push({ x: 55, ad: 'Suspendido tarde', renk: 'crit' });
      return l;
    },
    yatay: () => [{ y: 0, ad: '', renk: 'muted' }],
    bolgeler: () => [{ x1: 45, x2: 90, ad: 'Cavidad cerrada', renk: 'warn-soft' }],
    ek: (S, p, X, Y) => S.t(X(15), Y(0) + 16, 'Equilibrio con la atmósfera', { a: 'middle', c: 'k m' }),
    okuma: (p) => {
      if (p.kip === 'yok') return 'No se utiliza nunca óxido nitroso (preferencia de los autores): el oído medio no queda expuesto a fluctuaciones de presión tras el injerto. [[K7 s. 1489]]';
      if (p.kip === 'erken') {
        return p.kes < 15
          ? `Se suspendió solo ${p.kes} min antes del injerto: como para la eliminación suelen recomendarse 15–30 min, este tiempo puede resultar insuficiente. [[K7 s. 1489]]`
          : `Se suspendió ${p.kes} min antes del injerto: como se cumple la ventana de eliminación recomendada de 15–30 min, el cambio de presión tras el injerto es limitado. [[K7 s. 1489]]`;
      }
      if (p.kip === 'devam') return 'Si el N₂O continúa tras el injerto, el gas difunde hacia la cavidad cerrada más rápido de lo que se absorbe el nitrógeno, la presión aumenta y el injerto puede desplazarse. [[K7 s. 1488–1489]]';
      return 'Si se suspende el N₂O después de colocar el injerto, la rápida absorción del gas genera una presión negativa en el oído medio y también puede desplazar el injerto. [[K7 s. 1489]]';
    }
  });

  /* ---------- 6) Oral cerrahi: lokal anestezik hacim sınırları (enjektör) ---------- */
  const LA = {
    lid: { ad: 'Lidocaína 2% + adrenalina 1:100 000', sinir: 12, metin: 'La mayoría de los cirujanos orales utilizan en el adulto lidocaína al 2% con adrenalina 1:100 000 en un volumen que no supera los 12 mL. [[K7 s. 1490]]' },
    bup: { ad: 'Bupivacaína 0,5% + adrenalina 1:200 000', sinir: 8, metin: 'En el adulto, la bupivacaína al 0,5% con adrenalina 1:200 000 suele usarse en un volumen que no supera los 8 mL. [[K7 s. 1490]]' },
    art: { ad: 'Articaína (frecuente en Europa)', sinir: null, metin: 'En Europa la articaína se usa mucho; el libro no da un límite de volumen para la articaína. [[K7 s. 1490]]' }
  };
  VIZ.kl16b_oral = (el) => SEKIL.sahne(el, {
    baslik: 'Límites de volumen de anestésico local en cirugía oral',
    vb: [640, 250],
    vbDar: [360, 290],
    secenek: { id: 'ilac', ad: 'Anestésico local', liste: [{ d: 'lid', ad: 'Lidocaína 2%' }, { d: 'bup', ad: 'Bupivacaína 0,5%' }, { d: 'art', ad: 'Articaína' }] },
    param: [{ id: 'v', ad: 'Volumen en la jeringa (que se va a inyectar)', min: 0, max: 15, adim: 0.5, deger: 6, birim: 'mL' }],
    ciz: (S, t, p) => {
      const dar = S.dar, W = S.w, L = LA[p.ilac], v = p.v;
      const xl = dar ? 46 : 100, xr = dar ? 280 : 520, y0 = dar ? 96 : 76, bh = dar ? 46 : 56, k = (xr - xl) / 15, ym = y0 + bh / 2;
      const asim = L.sinir != null && v > L.sinir;
      let s = S.t(W / 2, 26, L.ad, { a: 'middle', c: 'b' });
      const xp = xr - v * k;
      if (v > 0) s += `<rect x="${S.f(xp)}" y="${y0 + 3}" width="${S.f(xr - xp)}" height="${bh - 6}" style="fill:${S.renk(asim ? 'crit-soft' : 'clin-soft')}"/>`;
      s += S.kutu(xl, y0, xr - xl, bh, { dolgu: 'none', renk: 'ink', r: 6, w: 2 });
      s += S.kutu(xl - 10, y0 - 3, 10, bh + 6, { dolgu: 'line', renk: 'ink', r: 3 });
      s += `<path d="M${xr} ${y0 + 12}L${xr + 18} ${ym - 5}L${xr + 18} ${ym + 5}L${xr} ${y0 + bh - 12}Z" style="fill:${S.renk('paper')};stroke:${S.renk('ink')};stroke-width:1.6"/>`;
      s += `<path d="M${xr + 18} ${ym}L${W - 10} ${ym - 1}L${W - 10} ${ym + 1}Z" style="fill:${S.renk('muted')};stroke:${S.renk('muted')};stroke-width:1.4"/>`;
      const sol = Math.max(4, xp - 12 - (dar ? 90 : 150));
      s += S.kutu(sol, ym - 4, xp - 12 - sol, 8, { dolgu: 'line', renk: 'muted', r: 2, w: 1 });
      s += S.kutu(sol - 4, ym - (dar ? 18 : 22), 8, dar ? 36 : 44, { dolgu: 'muted', renk: 'ink', r: 3, w: 1 });
      s += S.kutu(xp - 12, y0 + 3, 12, bh - 6, { dolgu: 'ink', renk: 'ink', r: 2, w: 1 });
      for (let m = 0; m <= 15; m++) {
        const x = xr - m * k, uz = m % 5 === 0;
        s += P(S, `M${S.f(x)} ${y0} L${S.f(x)} ${y0 + (uz ? 16 : 9)}`, 'none', 'ink', uz ? 1.6 : 1);
        if (dar ? uz : true) s += S.t(x, y0 - 8, String(m), { a: 'middle', c: 'k m' });
      }
      s += S.t(xr + 4, y0 - 26, 'mL', { c: 'k m' });
      if (L.sinir != null) {
        const xs = xr - L.sinir * k;
        s += P(S, `M${S.f(xs)} ${y0 - 22} L${S.f(xs)} ${y0 + bh + 16}`, 'none', 'crit', 2.4, ';stroke-dasharray:6 4');
        s += S.t(xs, y0 + bh + 34, `Máximo en adultos: ${L.sinir} mL`, { a: 'middle', c: 'b k', renk: 'crit' });
      } else s += S.t(W / 2, y0 + bh + 34, 'El libro no indica volumen máx.', { a: 'middle', c: 'k m' });
      const vv = S.f(v).replace('.', ',');
      const yaz = L.sinir == null ? `${vv} mL de articaína` : asim ? `${vv} mL > ${L.sinir} mL: límite superado` : `${vv} mL ≤ ${L.sinir} mL`;
      s += S.rozet(W / 2, dar ? 222 : 192, yaz, { dolgu: asim ? 'crit-soft' : 'ok-soft', renk: asim ? 'crit' : 'ok' });
      s += S.t(W / 2, dar ? 262 : 232, dar ? ['Niños: riesgo de toxicidad por AL', 'por sobredosis o inyección intravascular'] : 'Niño: riesgo de toxicidad por AL por sobredosis o por inyección intravascular accidental', { a: 'middle', c: 'k', renk: 'warn', lh: 19 });
      return s;
    },
    metin: (p) => {
      const L = LA[p.ilac], asim = L.sinir != null && p.v > L.sinir;
      return (asim ? '<b>El volumen seleccionado supera el límite superior para adultos que da el libro.</b> ' : '') + L.metin
        + ' El cirujano comunica al anestesiólogo el fármaco, la concentración y el volumen; los niños están especialmente expuestos a la toxicidad por AL por sobredosis o por inyección intravascular accidental. [[K7 s. 1490]]';
    }
  });

  /* ---------- 7) Olgu: sinüs cerrahisi sonrası stridor ve kanama (dallanan algoritma) ---------- */
  const OLGU = [
    { ad: 'Estridor', metin: 'En un varón de 50 años, tras una cirugía endoscópica de senos paranasales, aparecen en la URPA un estridor inspiratorio con un acceso de tos y, después, hemoptisis. Diagnóstico diferencial: laringoespasmo, edema laríngeo, aspiración de un cuerpo extraño y disfunción de las cuerdas vocales. [[K7 s. 1491]]' },
    { ad: 'Inconsciente', metin: 'El paciente con consciencia deprimida, con arcadas y tos, aumenta la presión venosa y el sangrado y puede aspirar sangre; la vía aérea se asegura de inmediato mediante intubación con el paciente despierto o inducción de secuencia rápida. [[K7 s. 1492]]' },
    { ad: 'Está despierto', metin: 'En el paciente que puede toser y tragar y no aspira sangre, se eleva la cabecera de la cama, se trata de forma agresiva la hipertensión sistólica con fármacos IV, se evita la sedación para conservar los reflejos y se alerta al cirujano y al quirófano. [[K7 s. 1492]]' },
    { ad: 'Reintervención', metin: 'Si el sangrado continúa, se corrige la hipovolemia antes de la inducción (la sangre deglutida la enmascara; guían las constantes vitales, la hipotensión postural y el hematocrito), y se preparan sangre con pruebas cruzadas y una segunda vía IV de gran calibre. El paciente ahora tiene el estómago lleno, está hipovolémico y su intubación es difícil: ISR con ketamina o etomidato, preparación para la traqueostomía urgente y, después, sonda orogástrica. [[K7 s. 1492]]' },
    { ad: 'Extubación', metin: 'La nariz está irrigada por las arterias maxilar interna y etmoidal anterior; en una epistaxis incontrolada puede ser necesario ligarlas. Como el riesgo de aspiración persiste, no se extuba hasta que el paciente esté completamente despierto y recupere los reflejos; la lidocaína IV o la dexmedetomidina pueden reducir la tos y el esfuerzo contra el tubo. [[K7 s. 1493]]' }
  ];
  // Koronal mini larinks: daralan glottiste türbülanslı inspiratuar akım (stridor)
  function glottis(S, t, on) {
    const w = 3 + 7 * (0.5 + 0.5 * Math.sin(t * 2.2));
    let s = `<path d="M-52 -36L-46 -36C-40 -14 -30 -4 ${-w} 0L-30 8C-36 16 -40 26 -42 36L-52 36Z" style="fill:${S.renk('crit-soft')};stroke:${S.renk('crit')};stroke-width:1.4"/>`;
    s += `<path d="M52 -36L46 -36C40 -14 30 -4 ${w} 0L30 8C36 16 40 26 42 36L52 36Z" style="fill:${S.renk('crit-soft')};stroke:${S.renk('crit')};stroke-width:1.4"/>`;
    s += S.cizgi([ [-26, -3], [-w, 0], [-26, 5] ], { renk: 'paper', w: 2.5 }) + S.cizgi([ [26, -3], [w, 0], [26, 5] ], { renk: 'paper', w: 2.5 });
    s += S.akis([ [0, -36], [0, 0], [-8, 14], [6, 24], [-4, 36] ], t, { renk: on ? 'accent' : 'muted', n: 4, r: 2.6, hiz: 0.7 });
    s += S.akis([ [-14, -36], [-3, -2], [10, 16], [-12, 36] ], t, { renk: on ? 'accent' : 'muted', n: 2, r: 2.2, hiz: 0.55 });
    return s;
  }
  VIZ.kl16b_olgu = (el) => SEKIL.adim(el, {
    baslik: 'Estridor y sangrado tras cirugía de senos paranasales: algoritmo de decisión',
    vb: [640, 508],
    vbDar: [360, 644],
    hareket: true,
    oto: false,
    ortak: (S, i, t) => {
      const dar = S.dar;
      const on = {
        n0: true, cips: i === 0, e1: i === 1 || i === 2, d1: i === 1 || i === 2, eA1: i === 1, A1: i === 1, eA2: i === 2 || i === 3, A2: i === 2 || i === 3,
        eD2: i === 3, d2: i === 3, eA3: i === 3, A3: i === 3 || i === 4, eA4: i === 4, A4: i === 4
      };
      const L = dar ? {
        n0: [10, 8, 222, 62, ['URPA: tos', '→ estridor', '→ hemoptisis']], gl: [296, 40, 0.95],
        cips: [ [10, 78], [186, 78], [10, 112], [186, 112]], cw: 164,
        e1: [ [180, 70], [180, 152] ], d1: [180, 190, 130, 36],
        eA1: [ [50, 190], [30, 190], [30, 240] ], A1: [10, 242, 162, 82, ['Asegurar la', 'vía aérea ya:', 'intubación en', 'vigilia / ISR']],
        eA2: [ [310, 190], [330, 190], [330, 240] ], A2: [186, 242, 164, 100, ['Cabeza alta', 'PAS → terapia IV', 'sin sedación', 'avisar al cirujano', 'y al quirófano']],
        eD2: [ [268, 342], [268, 354] ], d2: [268, 388, 88, 32],
        eT: [ [180, 388], [152, 388] ], T: [10, 366, 140, 44, ['No se requiere', 'cirugía']],
        eA3: [ [268, 420], [268, 438] ], A3: [10, 440, 340, 84, ['Reintervención: corregir la hipovolemia,', 'sangre cruzada + 2.ª vía IV de gran calibre →', 'ISR (ketamina / etomidato), traqueostomía', 'urgente preparada, después SOG']],
        eA4: [ [180, 524], [180, 538] ], A4: [10, 540, 340, 64, ['Extubación: completamente despierto + reflejos;', 'para la tos, lidocaína IV / dexmedetomidina']],
        roz: [180, 626], rozY: 'Ligadura arterial en la epistaxis incontrolada',
        ev: [22, 180], hy: [338, 180], ev2: [276, 432], hy2: [176, 380]
      } : {
        n0: [10, 8, 400, 46, ['URPA: acceso de tos → estridor inspiratorio', 'hemoptisis al volver a toser']], gl: [520, 62, 1.1],
        cips: [ [10, 62], [212, 62], [10, 96], [212, 96] ], cw: 188,
        e1: [ [205, 54], [205, 132], [320, 132], [320, 136] ], d1: [320, 174, 120, 36],
        eA1: [ [200, 174], [110, 174], [110, 222] ], A1: [10, 224, 220, 62, ['Asegurar la vía aérea', 'de inmediato: intubación', 'en vigilia o ISR']],
        eA2: [ [440, 174], [515, 174], [515, 222] ], A2: [400, 224, 230, 80, ['Cabeza elevada · HTA sistólica', 'tratamiento IV · sin sedación', 'cirujano + quirófano', 'alertados']],
        eD2: [ [515, 304], [515, 318] ], d2: [515, 352, 110, 32],
        eT: [ [405, 352], [374, 352] ], T: [236, 334, 136, 36, ['No precisa cirugía']],
        eA3: [ [515, 384], [515, 406] ], A3: [300, 408, 330, 62, ['Reintervención: corregir la hipovolemia · sangre con pruebas cruzadas', '+ 2.ª vía IV de gran calibre → ISR (ketamina / etomidato)', 'traqueostomía urgente preparada · después SOG']],
        eA4: [ [300, 439], [282, 439] ], A4: [10, 408, 270, 62, ['Extubar: del todo despierto +', 'reflejos recuperados · para la tos', 'lidocaína IV / dexmedetomidina']],
        roz: [320, 492], rozY: 'Epistaxis incontrolada: pueden ligarse la arteria maxilar interna + la etmoidal anterior',
        ev: [150, 166], hy: [490, 166], ev2: [523, 398], hy2: [400, 344]
      };
      let s = eylem(S, ...L.n0.slice(0, 4), L.n0[4], on.n0, 'warn');
      s += g(glottis(S, t, on.cips), ...L.gl) + (dar ? '' : S.t(L.gl[0], L.gl[1] + 58, 'glotis estrecha → estridor', { a: 'middle', c: 'k', renk: on.cips ? 'crit' : 'muted' }));
      ['Laringoespasmo', 'Edema laríngeo', 'Cuerpo extraño', 'Disf. cuerdas vocales'].forEach((a, k) => {
        const [x, y] = L.cips[k];
        s += S.kutu(x, y, L.cw, 28, { yazi: a, yc: 'k', dolgu: on.cips ? 'crit-soft' : 'paper', renk: on.cips ? 'crit' : 'line', r: 14, w: on.cips ? 2 : 1.2 });
      });
      const ok = (pts, a) => S.ok(pts, { renk: a ? 'accent' : 'muted', w: a ? 3 : 1.5 });
      s += ok(L.e1, on.e1) + elmas(S, L.d1[0], L.d1[1], L.d1[2], L.d1[3], ['¿Consciencia', 'deprimida?'], on.d1);
      s += kenar(S, L.eA1, on.eA1) + eylem(S, ...L.A1.slice(0, 4), L.A1[4], on.A1, 'crit');
      s += kenar(S, L.eA2, on.eA2) + eylem(S, ...L.A2.slice(0, 4), L.A2[4], on.A2, 'ok');
      s += kenar(S, L.eD2, on.eD2) + elmas(S, L.d2[0], L.d2[1], L.d2[2], L.d2[3], ['¿Continúa', 'el sangrado?'], on.d2);
      s += kenar(S, L.eT, false) + eylem(S, ...L.T.slice(0, 4), L.T[4], false);
      s += kenar(S, L.eA3, on.eA3) + eylem(S, ...L.A3.slice(0, 4), L.A3[4], on.A3, 'warn');
      s += kenar(S, L.eA4, on.eA4) + eylem(S, ...L.A4.slice(0, 4), L.A4[4], on.A4, 'ok');
      s += S.t(L.ev[0], L.ev[1], 'Sí', { c: 'b k', renk: on.eA1 ? 'accent' : 'muted', a: dar ? 'start' : 'middle' });
      s += S.t(L.hy[0], L.hy[1], 'No', { c: 'b k', renk: on.eA2 ? 'accent' : 'muted', a: dar ? 'end' : 'middle' });
      s += S.t(L.ev2[0], L.ev2[1], 'Sí', { c: 'b k', renk: on.eA3 ? 'accent' : 'muted' });
      s += S.t(L.hy2[0], L.hy2[1], 'No', { c: 'b k', renk: 'muted', a: 'end' });
      if (i === 4) s += S.rozet(L.roz[0], L.roz[1], L.rozY, { dolgu: 'basic-soft', renk: 'basic' });
      return s;
    },
    adimlar: OLGU.map((o) => ({ ad: o.ad, metin: o.metin }))
  });
})();
