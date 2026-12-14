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
    { ad: 'Cooperative', metin: 'If an airway problem is suspected, IV induction may be avoided; in a cooperative patient, awake direct or fibreoptic laryngoscopy is chosen. If a tracheostomy has not been performed before induction, an emergency tracheostomy set and a competent team must be ready. [[K7 s. 1478]]' },
    { ad: 'Not cooperative', metin: 'In a non-cooperative patient, inhalation induction that preserves spontaneous ventilation can be followed by direct or fibreoptic intubation; preparation for emergency tracheostomy is still mandatory. [[K7 s. 1478]]' },
    { ad: 'Elective tracheostomy', metin: 'Because many head and neck cancer operations end with a temporary or permanent tracheostomy anyway, elective tracheostomy under local anaesthesia before induction of general anaesthesia is often a prudent option. [[K7 s. 1478]]' }
  ];
  VIZ.kl16b_havayolu = (el) => SEKIL.adim(el, {
    baslik: 'Airway decision flow in head and neck cancer',
    vb: [640, 372],
    vbDar: [360, 500],
    oto: false,
    ortak: (S, i) => {
      const dar = S.dar;
      const tr = i === 2, ib = i === 0, iy = i === 1;
      const L = dar ? {
        bas: [10, 8, 340, 64, ['Suspected airway problem', '(tumour, radiation-induced fibrosis)', '→ avoid IV induction']],
        e0: [ [180, 72], [180, 88] ], d0: [180, 128, 130, 38],
        eT: [ [310, 128], [340, 128], [340, 184] ], T: [196, 186, 156, 64, ['Elective under LA', 'trakeostomi', '→ general anaesthesia']],
        eH: [ [180, 166], [180, 262] ], d1: [180, 300, 130, 36],
        eA: [ [50, 300], [30, 300], [30, 350] ], A: [10, 352, 166, 80, ['Awake direct', 'or fibreoptic', 'laryngoscopy']],
        eB: [ [310, 300], [330, 300], [330, 350] ], B: [184, 352, 166, 80, ['Spontaneous ventilation', 'inhalation ind. →', 'direct / fibreoptic', 'intubation']],
        eAb: [ [92, 432], [92, 442] ], eBb: [266, 432], bar: [10, 444, 340, 52, ['If no tracheostomy: emergency', 'tracheostomy set + team ready']],
        ev: [318, 118], hy: [172, 206], ev1: [24, 290], hy1: [336, 290]
      } : {
        bas: [110, 8, 420, 46, ['Suspected airway problem (tumour, radiation-induced fibrosis)', '→ avoid IV induction']],
        e0: [ [320, 54], [320, 68] ], d0: [320, 106, 140, 38],
        eT: [ [460, 106], [550, 106], [550, 138] ], T: [470, 140, 160, 60, ['Elective under LA', 'tracheostomy, then', 'general anaesthesia']],
        eH: [ [320, 144], [320, 178] ], d1: [320, 214, 130, 36],
        eA: [ [190, 214], [110, 214], [110, 254] ], A: [10, 256, 200, 62, ['Awake direct or', 'fibreoptic', 'laryngoscopy']],
        eB: [ [450, 214], [530, 214], [530, 254] ], B: [410, 256, 220, 62, ['Maintain spontaneous ventilation', 'during inhalational induction → direct or', 'fibreoptic intubation']],
        eAb: [ [110, 318], [110, 330] ], eBb: [530, 318], bar: [10, 332, 620, 34, ['If no tracheostomy: emergency tracheostomy set + competent team ready at induction']],
        ev: [468, 98], hy: [312, 166], ev1: [180, 206], hy1: [458, 206]
      };
      let s = eylem(S, ...L.bas.slice(0, 4), L.bas[4], true, 'warn');
      s += kenar(S, L.e0, true);
      s += elmas(S, L.d0[0], L.d0[1], L.d0[2], L.d0[3], dar ? ['Will the operation end with', 'a tracheostomy?'] : ['Will the operation already end', 'with a tracheostomy?'], true);
      s += kenar(S, L.eT, tr) + eylem(S, ...L.T.slice(0, 4), L.T[4], tr, 'ok');
      s += kenar(S, L.eH, !tr) + elmas(S, L.d1[0], L.d1[1], L.d1[2], L.d1[3], ['Is the patient', 'cooperative?'], !tr);
      s += kenar(S, L.eA, ib) + eylem(S, ...L.A.slice(0, 4), L.A[4], ib);
      s += kenar(S, L.eB, iy) + eylem(S, ...L.B.slice(0, 4), L.B[4], iy);
      s += kenar(S, L.eAb, ib) + kenar(S, [L.eBb, [L.eBb[0], L.bar[1] - 2]], iy);
      s += eylem(S, ...L.bar.slice(0, 4), L.bar[4], !tr, 'crit');
      s += S.t(L.ev[0], L.ev[1], 'Yes', { c: 'b k', renk: tr ? 'accent' : 'muted' });
      s += S.t(L.hy[0], L.hy[1], 'No', { a: 'end', c: 'b k', renk: !tr ? 'accent' : 'muted' });
      s += S.t(L.ev1[0], L.ev1[1], 'Yes', { c: 'b k', renk: ib ? 'accent' : 'muted' });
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
    s += S.t(84, 252, 'Thyroid', { a: 'end', c: 'k', renk: 'clin' }) + (S.dar ? '' : S.t(100, 160, 'Cricothyroid', { a: 'end', c: 'k', renk: 'warn' }));
    s += S.ok([ [240, 318], [240, 340] ], { renk: 'warn', w: 3 });
    // sinir uyarısı akışı
    s += S.akis([ [240, 0], [240, 330] ], t, { renk: 'warn', n: 4, r: 3.2, hiz: 0.25 });
    s += S.akis([ [239, 58], [208, 78], [200, 120], [178, 152] ], t, { renk: 'warn', n: 2, r: 3, hiz: 0.4 });
    s += S.akis([ [240, 300], [236, 324], [206, 316], [192, 268], [184, 184] ], t, { renk: 'crit', n: 3, r: 3, hiz: 0.35 });
    [ [256, 34, 1], [198, 24, 2], [180, 64, 3], [204, 112, 4], [222, 322, 5], [258, 322, 6]].forEach(([x, y, n]) => { s += rozetNo(S, x, y, n); });
    return s;
  }
  const VAGUS_L = [
    ['Vagus nerve (X)', 'medulla → vagal ganglia'],
    ['Pharyngeal plexus', 'first major branch of the vagus'],
    ['SLN · internal branch', 'mucosal sensation above the cords'],
    ['SLN · external branch', 'cricothyroid: tenses the cord, pitch ↑'],
    ['Recurrent laryngeal nerve', 'behind the thyroid · remaining laryngeal muscles'],
    ['Distal vagus', 'thoracic and abdominal viscera']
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
        ? [ ['b', 'Non-depolarising NMB → EMG silent', 'crit'], ['k', 'Even if the nerve is stimulated, there is no muscle response;'], ['k', 'hence contraindicated.'], ['k', 'Intubation: suxamethonium or', 'ok'], ['k', 'propofol without a relaxant', 'ok']]
        : [ ['b', 'Electrode band = vocal cord level', 'accent'], ['k', '• Slightly larger ETT → mucosal contact'], ['k', '• Tube fixed in the midline'], ['k', '• No local anaesthetic in the lubricant'], ['k', '• Suxamethonium or no relaxant']];
      sat.forEach(([c, y, r], k) => { s += S.t(20, 474 + k * 26, y, { c, renk: r }); });
      return s;
    }
    s += g(nimLarinks(S, t), 10, 14);
    s += P(S, 'M180 14 C200 -6 300 10 330 60', 'none', 'accent', 1.6);
    s += monitor(S, 330, 30, 290, 150, t, !nmb);
    if (nmb) {
      s += S.rozet(475, 214, 'Non-depolarising NMB → EMG silent', { dolgu: 'crit-soft', renk: 'crit', w: 290 });
      s += S.t(332, 252, ['Even if the nerve is stimulated, no muscle response occurs;', 'monitoring is lost → contraindicated.'], { c: 'k' });
      s += S.rozet(475, 314, 'Suxamethonium or propofol without a relaxant ✓', { dolgu: 'ok-soft', renk: 'ok', w: 290 });
    } else {
      s += S.cizgi([ [190, 164], [326, 210] ], { renk: 'accent', w: 1.4 });
      s += S.t(332, 214, 'Electrode band = vocal cord level', { c: 'b', renk: 'accent' });
      s += S.t(332, 246, ['• Slightly larger ETT → mucosal contact', '• Tube fixed in the midline', '• No local anaesthetic in the lubricant', '• Suxamethonium or no relaxant'], { c: 'k', lh: 22 });
    }
    s += S.cizgi([ [214, 252], [282, 262] ], { renk: 'accent', w: 1.2 }) + S.t(286, 267, 'cuff (in trachea)', { c: 'k', renk: 'accent' });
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
      s += S.rozet(96, 240, 'large leak', { dolgu: 'warn-soft', renk: 'warn' });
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
    ['Suction; if cautery is used', 'FiO₂ ≤ 30% (best not to use cautery)'],
    ['Deflate the cuff (so the scalpel does not puncture it)', 'tracheal wall is incised'],
    ['ETT tip just above the incision', 'large leak → ventilation difficult'],
    ['Cuffed tracheostomy tube, inflate the cuff', 'capnography + auscultate both sides → remove ETT']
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
      return S.t(14, 30, 'Baseline BP · normothermia · Hct 27–30%', { c: 'b k', renk: 'ok' })
        + flepSira(S, 14, 200, 200, 120, 140, true, t)
        + S.t(14, 238, 'Phenylephrine or hypothermia', { c: 'b k', renk: 'crit' }) + S.t(14, 258, '→ vasoconstriction, flap perfusion ↓', { c: 'k', renk: 'crit' })
        + flepSira(S, 14, 200, 200, 340, 140, false, t)
        + S.t(14, 452, ['Avoid: vasodilators (nitroprusside,', 'hydralazine) → perfusion pressure ↓;', 'excessive diuresis → graft perfusion ↓'], { c: 'k', lh: 20 });
    }
    return S.t(30, 26, 'Baseline blood pressure · normothermia · Hct 27–30%', { c: 'b k', renk: 'ok' })
      + flepSira(S, 30, 380, 380, 90, 210, true, t)
      + S.t(30, 186, 'Phenylephrine or hypothermia → vasoconstriction → flap perfusion ↓', { c: 'b k', renk: 'crit' })
      + flepSira(S, 30, 380, 380, 252, 210, false, t)
      + S.t(30, 336, 'Avoid: vasodilators (nitroprusside, hydralazine) → perfusion pressure ↓ · excessive diuresis → graft perfusion ↓', { c: 'k' });
  }
  VIZ.kl16b_nim = (el) => SEKIL.adim(el, {
    baslik: 'Vagus branches, NIM tube, tracheostomy and free flap',
    vb: [640, 350],
    vbDar: [360, 610],
    hareket: true,
    oto: false,
    adimlar: [
      {
        ad: 'Vagus branches',
        metin: 'The vagus leaves the medulla and, after the ganglia in the neck, gives off the pharyngeal plexus, the superior laryngeal nerve (internal branch: sensation above the cords; external branch: cricothyroid) and the recurrent laryngeal nerve, which passes just behind the thyroid. Superior laryngeal injury can cause hoarseness and reduced voice volume, unilateral recurrent injury a change in the voice, and bilateral injury aphonia and respiratory distress. [[K7 s. 1480–1481]]',
        ciz: (S, t) => {
          if (S.dar) return g(vagusAnat(S, t), -30, 6) + liste(S, 14, 368, 40, VAGUS_L, -1);
          return g(vagusAnat(S, t), -20, 6) + liste(S, 346, 32, 52, VAGUS_L, -1);
        }
      },
      {
        ad: 'NIM tube',
        metin: 'On the NIM EMG tube, the electrode band is placed at the level of the vocal cords; a slightly larger tube is chosen to increase mucosal contact, the tube is fixed in the midline, and the lubricant must not contain local anaesthetic. Nerve integrity is monitored continuously by EMG. [[K7 s. 1481–1482]]',
        ciz: (S, t) => nimSahne(S, t, false)
      },
      {
        ad: 'Non-depolarising NMB',
        metin: 'Non-depolarising muscle relaxants are contraindicated because they interfere with EMG monitoring; intubation is performed with suxamethonium or with no relaxant at all (e.g. propofol). In neck dissection, thyroidectomy and parotidectomy the surgeon may also ask for no NMB so that the spinal accessory and facial nerves can be stimulated. [[K7 s. 1481–1482]]',
        ciz: (S, t) => nimSahne(S, t, true)
      },
      {
        ad: 'Tracheostomy',
        metin: 'Before the trachea is entered, the tube and hypopharynx are suctioned, and if cautery is used FiO₂ is lowered to 30% or less; the cuff is deflated, and when the trachea is incised the ETT tip is withdrawn just cephalad to the incision. Once the cuffed tracheostomy tube is confirmed by capnography and bilateral auscultation, the ETT is removed; a rise in PIP immediately afterwards suggests incorrect position, bronchospasm, debris/secretions or, rarely, pneumothorax. [[K7 s. 1482]]',
        ciz: (S, t) => {
          const r = trakeo(S, t);
          if (S.dar) return g(r.s, 50, 4, 0.95) + liste(S, 14, 360, 52, TR_L, r.ph) + S.t(14, 578, ['Then PIP ↑: incorrect position, bronchospasm,', 'debris/secretions, rarely pneumothorax'], { c: 'k m', lh: 19 });
          return g(r.s, 20, 8) + liste(S, 300, 40, 64, TR_L, r.ph) + S.t(300, 300, ['Immediately after: PIP ↑: incorrect position, bronchospasm,', 'debris/secretions, rarely pneumothorax'], { c: 'k m' });
        }
      },
      {
        ad: 'Free flap',
        metin: 'After the anastomosis, blood pressure is kept at baseline; vasoconstrictors such as phenylephrine are minimised and vasodilators such as nitroprusside and hydralazine are avoided. For rheological reasons a haematocrit of 27–30% is desired and excessive diuresis is avoided; hypothermia-induced vasoconstriction also impairs flap perfusion. [[K7 s. 1479]][[K7 s. 1483]]',
        ciz: (S, t) => flep(S, t)
      }
    ]
  });

  /* ---------- 3) Maksillofasiyal cerrahi: Le Fort, nazal tüpler, paylaşılan hava yolu ---------- */
  const LF_METIN = {
    lf1: 'A Le Fort I fracture separates the maxilla horizontally below the nasal aperture (schematic). The book\'s skull base warning applies to Le Fort II and III; in every nasal intubation, pressure on the nasal opening is avoided. [[K7 s. 1485]][[K7 s. 1487]]',
    lf2: 'In the schematic drawing, a Le Fort II (pyramidal) fracture runs from the nasal bridge to the orbital floor; because a skull base fracture may accompany it, the possibility of nasal intubation is carefully considered. [[K7 s. 1485]][[K7 s. 1487]]',
    lf3: 'In the schematic drawing, a Le Fort III fracture separates the midface from the skull; if a skull base fracture is also present, nasal intubation is contraindicated. [[K7 s. 1485]][[K7 s. 1487]]',
    tup: 'In dental and oral surgery, a straight tube cut at nostril level and fitted with a flexible-angle connector (A) or a nasal RAE tube with a preformed right-angle bend at nose level (B) is directed cephalad over the forehead; in long operations, pressure at the nasal opening can cause tissue necrosis. [[K7 s. 1484–1486]]',
    imf: 'When the head is turned 90°–180° away from the anaesthetist, the risk of the tube kinking, disconnecting or being punctured by an instrument increases; monitor ETCO₂ and PIP, and listen to breath sounds with an oesophageal stethoscope. Confirm throat pack removal before IMF and again before extubation. Keep suction and wire cutters at the bedside if the jaws are wired shut. [[K7 s. 1487–1488]]'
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
    let s = S.t(x, y, 'Fracture', { c: 'k b m' }) + S.t(x + 120, y, 'Skull base fracture', { c: 'k b m' });
    [ ['lf1', 'Le Fort I', '—'], ['lf2', 'Le Fort II', 'may be present'], ['lf3', 'Le Fort III', 'may be present']].forEach(([d, ad, kt], k) => {
      const yy = y + 34 + k * 38, on = d === lf, r = LF_HAT[d].renk;
      if (on) s += S.kutu(x - 8, yy - 22, S.dar ? 336 : 282, 34, { dolgu: r + '-soft', renk: r, r: 8 });
      s += S.cizgi([ [x, yy - 5], [x + 26, yy - 5] ], { renk: r, w: 4 }) + S.t(x + 34, yy, ad, { c: on ? 'b k' : 'k' }) + S.t(x + 120, yy, kt, { c: on ? 'b k' : 'k', renk: kt === '—' ? 'muted' : 'crit' });
    });
    return s;
  }
  // Nazal tüp paneli (yerel ≈ 0–300 × 0–320); tip 'a' kesilmiş düz tüp + konnektör, 'b' nazal RAE
  function nazalTup(S, tip) {
    let s = S.t(150, 18, tip === 'a' ? 'A · Cut straight ETT + flexible connector' : 'B · Nasal RAE tube', { a: 'middle', c: 'b k' });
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
      s += S.t(96, 80, ['flexible-angle', 'connector'], { c: 'k b', renk: 'clin', lh: 16 });
      s += S.t(150, 136, 'cut straight tube', { a: 'start', c: 'k m' });
    } else {
      s += S.kutu(72, 42, 16, 20, { dolgu: 'paper', renk: 'ink', r: 3 }) + P(S, 'M80 42 L80 20', 'none', 'line', 9);
      s += P(S, 'M80 140 C80 154 92 160 106 160', 'none', 'accent', 2.5, ';stroke-dasharray:3 3');
      s += S.t(96, 80, ['preformed right-angle', 'bend'], { c: 'k b', renk: 'accent', lh: 16 });
      s += S.t(150, 136, 'single-piece tube', { a: 'start', c: 'k m' });
    }
    s += S.ok([ [22, 200], [22, 64] ], { renk: 'muted', w: 2 }) + S.t(14, 132, 'cephalad · over the forehead', { a: 'middle', c: 'k m', r: -90 });
    s += S.daire(120, 150, 15, { dolgu: 'none', renk: 'crit', w: 2.2 }) + P(S, 'M120 116 L120 184', 'none', 'crit', 1.2, ';stroke-dasharray:4 4');
    s += S.t(120, 206, 'nostril', { a: 'middle', c: 'k b', renk: 'crit' }) + S.t(120, 224, 'pressure → necrosis', { a: 'middle', c: 'k', renk: 'crit' });
    s += S.t(232, 318, 'cuff', { a: 'end', c: 'k', renk: 'accent' });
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
    s += S.t(51, 240, ['Anaesthetist', 'machine'], { a: 'middle', c: 'k m', lh: 16 });
    s += `<g transform="translate(${cx} ${cy}) rotate(${ang.toFixed(1)})">`
      + `<rect x="-104" y="-34" width="208" height="68" rx="14" style="fill:${S.renk('basic-soft')};stroke:${S.renk('basic')};stroke-width:2"/>`
      + `<rect x="-98" y="-24" width="34" height="48" rx="10" style="fill:${S.renk('paper')};stroke:${S.renk('basic')};stroke-width:1.5"/></g>`;
    const risk = ang > 60;
    const devre = `M86 150 C130 150 ${(hx + 86) / 2} ${hy - 70} ${hx} ${hy}`;
    s += P(S, devre, 'none', risk ? 'warn' : 'muted', 9) + P(S, devre, 'none', 'paper', 4);
    s += S.daire(hx, hy, 7, { dolgu: 'accent', renk: 'paper', w: 2 });
    s += S.t(Math.min(Math.max(hx, 46), (dar ? 360 : 340) - 46), hy - 14, 'head · ETT', { a: 'middle', c: 'b k', renk: 'accent' });
    s += S.rozet(cx, 288, `Head ≈ ${Math.round(ang)}° away`, { dolgu: risk ? 'warn-soft' : 'accent-soft', renk: risk ? 'warn' : 'accent' });
    s += S.t(cx, 318, risk ? 'kinking · disconnection · puncture risk ↑' : 'Monitor: ETCO₂ · PIP · oesophageal stethoscope', { a: 'middle', c: 'k', renk: risk ? 'warn' : 'ink' });
    const aktif = Math.floor((t % 12) / 3);
    const TL = [
      ['Throat pack placed', 'blood/debris do not reach the larynx'],
      ['Before IMF: is the pack out?', 'ask before the jaws are wired'],
      ['Before extubation: ask again', 'a retained pack causes severe obstruction'],
      ['At the bedside: suction + wire cutters', 'if oedema is present: observe with tube in place / extubate over tube exchanger']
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
    baslik: 'Le Fort fractures, nasal tubes and the shared airway',
    vb: [640, 340],
    vbDar: [360, 610],
    hareket: true,
    sure: 12,
    secenek: {
      id: 'gor',
      ad: 'View',
      liste: [
        { d: 'lf1', ad: 'Le Fort I' },
        { d: 'lf2', ad: 'Le Fort II' },
        { d: 'lf3', ad: 'Le Fort III' },
        { d: 'tup', ad: 'Nasal tubes' },
        { d: 'imf', ad: 'Pack & IMF' }
      ]
    },
    ciz: (S, t, p) => {
      const dar = S.dar;
      if (p.gor === 'tup') {
        if (dar) return g(nazalTup(S, 'a'), 26, 0, 0.92) + g(nazalTup(S, 'b'), 26, 300, 0.92);
        return g(nazalTup(S, 'a'), 0, 8) + g(nazalTup(S, 'b'), 330, 8) + P(S, 'M318 30 L318 320', 'none', 'line', 1, ';stroke-dasharray:4 6');
      }
      if (p.gor === 'imf') return imf(S, t);
      const ad = { lf1: 'Le Fort I · horizontal fracture', lf2: 'Le Fort II · pyramidal fracture', lf3: 'Le Fort III · craniofacial separation' }[p.gor];
      const kt = p.gor !== 'lf1';
      if (dar) {
        return g(kafatasi(S, p.gor, t), 180, 128, 0.84) + S.t(90, 113, 'skull base', { a: 'end', c: 'k m' }) + P(S, 'M92 108 L158 108', 'none', 'muted', 1)
          + S.t(180, 330, ad, { a: 'middle', c: 'b' }) + lfTablo(S, 20, 368, p.gor)
          + S.rozet(180, 520, kt ? 'Nasal intubation: evaluate carefully' : 'With every nasal tube, avoid pressure on the nose', { dolgu: kt ? 'crit-soft' : 'accent-soft', renk: kt ? 'crit' : 'accent' });
      }
      return g(kafatasi(S, p.gor, t), 170, 132, 0.92) + S.t(72, 115, 'skull base', { a: 'end', c: 'k m' }) + P(S, 'M76 110 L146 110', 'none', 'muted', 1)
        + S.t(352, 42, ad, { c: 'b' }) + lfTablo(S, 360, 92, p.gor)
        + S.rozet(494, 252, kt ? 'Nasal intubation: evaluate carefully' : 'With every nasal tube, avoid pressure on the nose', { dolgu: kt ? 'crit-soft' : 'accent-soft', renk: kt ? 'crit' : 'accent' })
        + S.t(494, 292, kt ? 'Skull base fracture → nasal route contraindicated' : 'Skull base warning applies to II and III', { a: 'middle', c: 'k', renk: kt ? 'crit' : 'muted' });
    },
    metin: (p) => LF_METIN[p.gor]
  });

  /* ---------- 4) Orta kulak koronal anatomisi (SEKIL.cizim) ---------- */
  VIZ.kl16b_ortakulak = (el) => SEKIL.cizim(el, {
    baslik: 'Coronal anatomy of the middle ear and temporal bone',
    giris: 'Schematic drawing. Touch the numbered structures of the middle ear and temporal bone to explore their anaesthetic and surgical relationships. [[K7 s. 1488–1490]]',
    gorunumler: [{
      ad: 'Coronal section',
      resim: '../img/klinik/16b-orta-kulak.webp',
      en: 1024,
      boy: 765,
      noktalar: [
        { x: 245, y: 400, ad: 'External auditory meatus', metin: 'With the head up, the arterial pressure transducer is zeroed at the level of the external auditory meatus (brain) to measure cerebral perfusion pressure. [[K7 s. 1482]][[K7 s. 1487]]' },
        { x: 472, y: 415, ad: 'Tympanic membrane and graft plane', metin: 'In tympanoplasty, once the surgeon places the graft, the middle ear becomes a closed space; subsequent N₂O diffusion can generate positive pressure, and stopping N₂O can generate negative pressure. Either can displace the graft. [[K7 s. 1489]]' },
        { x: 510, y: 285, ad: 'Middle ear cavity and ossicles', metin: 'In stapedectomy, stapedotomy and tympanoplasty, 15° head-up tilt, 1:50 000–1:200 000 adrenaline, controlled hypotension and cough-free deep extubation are used to preserve the microscopic view. [[K7 s. 1488–1489]]' },
        { x: 725, y: 530, ad: 'Eustachian tube', metin: 'Normally it balances the N₂O-related rise in middle ear pressure through passive gas escape; but if it is blocked in chronic otitis media or sinusitis, N₂O can cause hearing loss or membrane rupture. [[K7 s. 1488–1489]]' },
        { x: 590, y: 292, ad: 'Facial nerve (CN VII) and bony canal', metin: 'It is identified by direct nerve stimulation in procedures such as glomus tumour or acoustic neuroma resection; no neuromuscular blocker is used without discussion with the surgical team. [[K7 s. 1489]]' },
        { x: 788, y: 432, ad: 'Inner ear (cochlea and semicircular canals)', metin: 'Because the inner ear is linked to the sense of balance, postoperative vertigo and PONV may occur; management includes maintenance of anaesthesia with propofol, dexamethasone, a 5-HT₃ receptor antagonist and observation for falls during mobilisation. [[K7 s. 1489–1490]]' }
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
    baslik: 'Nitrous oxide and middle ear pressure in tympanoplasty',
    vb: [640, 320],
    vbDar: [380, 360],
    x: { min: 0, max: 90, ad: 'Surgical time (min · graft at min 45)', adimlar: [0, 15, 30, 45, 60, 75, 90] },
    y: { min: -3, max: 3, ad: 'Relative middle ear pressure', adimlar: [-3, 0, 3] },
    secenek: {
      id: 'kip',
      ad: 'N₂O strategy',
      liste: [
        { d: 'yok', ad: 'N₂O not used (preferred)' },
        { d: 'erken', ad: 'Stop before graft' },
        { d: 'devam', ad: 'Continue after graft' },
        { d: 'gec', ad: 'Stop after graft' }
      ]
    },
    param: [{ id: 'kes', ad: 'Time from stopping N₂O to graft placement (min, for early discontinuation)', min: 0, max: 35, adim: 5, deger: 20, birim: 'min' }],
    egriler: [{ f: n2oBasinc, ad: 'Pressure trend', renk: 'accent', w: 3, adYer: 0.9 }],
    dikey: (p) => {
      const l = [{ x: 45, ad: 'Graft placement', renk: 'clin' }];
      if (p.kip === 'erken') l.push({ x: 45 - p.kes, ad: 'N₂O stopped', renk: 'ok' });
      if (p.kip === 'gec') l.push({ x: 55, ad: 'Stopped late', renk: 'crit' });
      return l;
    },
    yatay: () => [{ y: 0, ad: '', renk: 'muted' }],
    bolgeler: () => [{ x1: 45, x2: 90, ad: 'Closed space', renk: 'warn-soft' }],
    ek: (S, p, X, Y) => S.t(X(15), Y(0) + 16, 'Atmospheric equilibrium', { a: 'middle', c: 'k m' }),
    okuma: (p) => {
      if (p.kip === 'yok') return 'No nitrous oxide is given (the authors\' preference): the middle ear is not exposed to pressure fluctuation after the graft. [[K7 s. 1489]]';
      if (p.kip === 'erken') {
        return p.kes < 15
          ? `Stopped only ${p.kes} min before the graft: this may be insufficient, since 15–30 min is generally recommended for washout. [[K7 s. 1489]]`
          : `Stopped ${p.kes} min before the graft: because the recommended 15–30 min washout window is met, the pressure change after the graft is limited. [[K7 s. 1489]]`;
      }
      if (p.kip === 'devam') return 'If N₂O is continued after the graft, the gas diffuses into the closed space faster than nitrogen is absorbed, pressure rises, and the graft may be displaced. [[K7 s. 1488–1489]]';
      return 'If N₂O is stopped after the graft is placed, rapid absorption of the gas creates negative middle ear pressure and may again displace the graft. [[K7 s. 1489]]';
    }
  });

  /* ---------- 6) Oral cerrahi: lokal anestezik hacim sınırları (enjektör) ---------- */
  const LA = {
    lid: { ad: '2% lidocaine + 1:100 000 adrenaline', sinir: 12, metin: 'Most oral surgeons use 2% lidocaine with 1:100 000 adrenaline in adults in volumes not exceeding 12 mL. [[K7 s. 1490]]' },
    bup: { ad: '0.5% bupivacaine + 1:200 000 adrenaline', sinir: 8, metin: 'In adults, 0.5% bupivacaine with 1:200 000 adrenaline is generally used in volumes not exceeding 8 mL. [[K7 s. 1490]]' },
    art: { ad: 'Articaine (common in Europe)', sinir: null, metin: 'Articaine is widely used in Europe; the book gives no volume limit for articaine. [[K7 s. 1490]]' }
  };
  VIZ.kl16b_oral = (el) => SEKIL.sahne(el, {
    baslik: 'Local anaesthetic volume limits in oral surgery',
    vb: [640, 250],
    vbDar: [360, 290],
    secenek: { id: 'ilac', ad: 'Local anaesthetic', liste: [{ d: 'lid', ad: '2% lidocaine' }, { d: 'bup', ad: '0.5% bupivacaine' }, { d: 'art', ad: 'Articaine' }] },
    param: [{ id: 'v', ad: 'Volume in the syringe (to be injected)', min: 0, max: 15, adim: 0.5, deger: 6, birim: 'mL' }],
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
        s += S.t(xs, y0 + bh + 34, `Adult upper limit ${L.sinir} mL`, { a: 'middle', c: 'b k', renk: 'crit' });
      } else s += S.t(W / 2, y0 + bh + 34, 'The book gives no volume limit', { a: 'middle', c: 'k m' });
      const vv = S.f(v);
      const yaz = L.sinir == null ? `${vv} mL articaine` : asim ? `${vv} mL > ${L.sinir} mL: limit exceeded` : `${vv} mL ≤ ${L.sinir} mL`;
      s += S.rozet(W / 2, dar ? 222 : 192, yaz, { dolgu: asim ? 'crit-soft' : 'ok-soft', renk: asim ? 'crit' : 'ok' });
      s += S.t(W / 2, dar ? 262 : 232, dar ? ['Child: risk of LA toxicity from overdose or', 'intravascular injection'] : 'Child: risk of LA toxicity from overdose or accidental intravascular injection', { a: 'middle', c: 'k', renk: 'warn', lh: 19 });
      return s;
    },
    metin: (p) => {
      const L = LA[p.ilac], asim = L.sinir != null && p.v > L.sinir;
      return (asim ? '<b>The selected volume exceeds the adult upper limit given in the book.</b> ' : '') + L.metin
        + ' The surgeon informs the anaesthetist of the drug, concentration and volume; children are particularly vulnerable to LA toxicity from overdose or accidental intravascular injection. [[K7 s. 1490]]';
    }
  });

  /* ---------- 7) Olgu: sinüs cerrahisi sonrası stridor ve kanama (dallanan algoritma) ---------- */
  const OLGU = [
    { ad: 'Stridor', metin: 'A 50-year-old man develops inspiratory stridor with a coughing fit in the PACU after endoscopic sinus surgery, followed by haemoptysis. Differential diagnosis: laryngospasm, laryngeal oedema, foreign body aspiration and vocal cord dysfunction. [[K7 s. 1491]]' },
    { ad: 'Unconscious', metin: 'A patient with depressed consciousness gags and coughs, raising venous pressure and worsening bleeding, and may aspirate blood; the airway is secured immediately by awake intubation or rapid sequence induction. [[K7 s. 1492]]' },
    { ad: 'Awake patient', metin: 'In a patient who can cough and swallow and is not aspirating blood, the head of the bed is raised, systolic hypertension is treated aggressively with IV drugs, sedation is avoided to preserve reflexes, and the surgeon and the operating theatre are alerted. [[K7 s. 1492]]' },
    { ad: 'Reoperation', metin: 'If bleeding continues, hypovolaemia is corrected before induction (swallowed blood can mask the extent of hypovolaemia, so assess vital signs, postural hypotension and haematocrit), and cross-matched blood and a second large-bore IV line are prepared. The patient now has a full stomach, is hypovolaemic and is difficult to intubate. Prepare for emergency tracheostomy, perform RSI with ketamine or etomidate, then insert an orogastric tube. [[K7 s. 1492]]' },
    { ad: 'Extubation', metin: 'The nose is supplied by the internal maxillary and anterior ethmoid arteries; they may need to be ligated in uncontrolled epistaxis. Because the aspiration risk persists, the patient is not extubated until fully awake with reflexes returned; IV lidocaine or dexmedetomidine can reduce coughing and straining. [[K7 s. 1493]]' }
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
    baslik: 'Stridor and bleeding after sinus surgery: decision flow',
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
        n0: [10, 8, 222, 62, ['PACU: cough', '→ stridor', '→ haemoptysis']], gl: [296, 40, 0.95],
        cips: [ [10, 78], [186, 78], [10, 112], [186, 112]], cw: 164,
        e1: [ [180, 70], [180, 152] ], d1: [180, 190, 130, 36],
        eA1: [ [50, 190], [30, 190], [30, 240] ], A1: [10, 242, 162, 82, ['Secure the airway', 'immediately:', 'awake', 'intubation / RSI']],
        eA2: [ [310, 190], [330, 190], [330, 240] ], A2: [186, 242, 164, 100, ['Head up', 'SBP → IV treatment', 'no sedation', 'surgeon + theatre', 'theatre alerted']],
        eD2: [ [268, 342], [268, 354] ], d2: [268, 388, 88, 32],
        eT: [ [180, 388], [152, 388] ], T: [10, 366, 140, 44, ['Surgery', 'gerekmez']],
        eA3: [ [268, 420], [268, 438] ], A3: [10, 440, 340, 84, ['Reoperation: correct hypovolaemia,', 'cross-matched blood + 2nd large-bore IV →', 'RSI (ketamine / etomidate), emergency', 'tracheostomy ready, then OGT']],
        eA4: [ [180, 524], [180, 538] ], A4: [10, 540, 340, 64, ['Extubation: fully awake + reflexes;', 'for coughing IV lidocaine / dexmedetomidine']],
        roz: [180, 626], rozY: 'Arterial ligation in uncontrolled epistaxis',
        ev: [22, 180], hy: [338, 180], ev2: [276, 432], hy2: [176, 380]
      } : {
        n0: [10, 8, 400, 46, ['PACU: coughing fit → inspiratory stridor', 'haemoptysis with the next cough']], gl: [520, 62, 1.1],
        cips: [ [10, 62], [212, 62], [10, 96], [212, 96] ], cw: 188,
        e1: [ [205, 54], [205, 132], [320, 132], [320, 136] ], d1: [320, 174, 120, 36],
        eA1: [ [200, 174], [110, 174], [110, 222] ], A1: [10, 224, 220, 62, ['Secure the airway', 'immediately: awake', 'intubation or RSI']],
        eA2: [ [440, 174], [515, 174], [515, 222] ], A2: [400, 224, 230, 80, ['Head up · systolic HT', 'IV treatment · no sedation', 'surgeon + theatre', 'alerted']],
        eD2: [ [515, 304], [515, 318] ], d2: [515, 352, 110, 32],
        eT: [ [405, 352], [374, 352] ], T: [236, 334, 136, 36, ['Surgery not needed']],
        eA3: [ [515, 384], [515, 406] ], A3: [300, 408, 330, 62, ['Reoperation: correct hypovolaemia · cross-matched blood', '+ 2nd large-bore IV → RSI (ketamine / etomidate)', 'emergency tracheostomy ready · then OGT']],
        eA4: [ [300, 439], [282, 439] ], A4: [10, 408, 270, 62, ['Extubation: fully awake +', 'reflexes returned · for coughing', 'IV lidocaine / dexmedetomidine']],
        roz: [320, 492], rozY: 'Uncontrolled epistaxis: internal maxillary + anterior ethmoid arteries may be ligated',
        ev: [150, 166], hy: [490, 166], ev2: [523, 398], hy2: [400, 344]
      };
      let s = eylem(S, ...L.n0.slice(0, 4), L.n0[4], on.n0, 'warn');
      s += g(glottis(S, t, on.cips), ...L.gl) + (dar ? '' : S.t(L.gl[0], L.gl[1] + 58, 'narrow glottis → stridor', { a: 'middle', c: 'k', renk: on.cips ? 'crit' : 'muted' }));
      ['Laryngospasm', 'Laryngeal oedema', 'Foreign body', 'Vocal cord dysf.'].forEach((a, k) => {
        const [x, y] = L.cips[k];
        s += S.kutu(x, y, L.cw, 28, { yazi: a, yc: 'k', dolgu: on.cips ? 'crit-soft' : 'paper', renk: on.cips ? 'crit' : 'line', r: 14, w: on.cips ? 2 : 1.2 });
      });
      const ok = (pts, a) => S.ok(pts, { renk: a ? 'accent' : 'muted', w: a ? 3 : 1.5 });
      s += ok(L.e1, on.e1) + elmas(S, L.d1[0], L.d1[1], L.d1[2], L.d1[3], ['Consciousness', 'depressed?'], on.d1);
      s += kenar(S, L.eA1, on.eA1) + eylem(S, ...L.A1.slice(0, 4), L.A1[4], on.A1, 'crit');
      s += kenar(S, L.eA2, on.eA2) + eylem(S, ...L.A2.slice(0, 4), L.A2[4], on.A2, 'ok');
      s += kenar(S, L.eD2, on.eD2) + elmas(S, L.d2[0], L.d2[1], L.d2[2], L.d2[3], ['Bleeding', 'continuing?'], on.d2);
      s += kenar(S, L.eT, false) + eylem(S, ...L.T.slice(0, 4), L.T[4], false);
      s += kenar(S, L.eA3, on.eA3) + eylem(S, ...L.A3.slice(0, 4), L.A3[4], on.A3, 'warn');
      s += kenar(S, L.eA4, on.eA4) + eylem(S, ...L.A4.slice(0, 4), L.A4[4], on.A4, 'ok');
      s += S.t(L.ev[0], L.ev[1], 'Yes', { c: 'b k', renk: on.eA1 ? 'accent' : 'muted', a: dar ? 'start' : 'middle' });
      s += S.t(L.hy[0], L.hy[1], 'No', { c: 'b k', renk: on.eA2 ? 'accent' : 'muted', a: dar ? 'end' : 'middle' });
      s += S.t(L.ev2[0], L.ev2[1], 'Yes', { c: 'b k', renk: on.eA3 ? 'accent' : 'muted' });
      s += S.t(L.hy2[0], L.hy2[1], 'No', { c: 'b k', renk: 'muted', a: 'end' });
      if (i === 4) s += S.rozet(L.roz[0], L.roz[1], L.rozY, { dolgu: 'basic-soft', renk: 'basic' });
      return s;
    },
    adimlar: OLGU.map((o) => ({ ad: o.ad, metin: o.metin }))
  });
})();
