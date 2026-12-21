/* Farmakoloji 25b · K3 s. 393–398. Akışlar nitel gösterimdir. */
(function () {
  'use strict';
  const VIZ = window.VIZ;
  const group = (x, y, svg) => `<g transform="translate(${x} ${y})">${svg}</g>`;
  const shape = (S, d, fill, stroke, width = 2) =>
    `<path d="${d}" fill="${S.renk(fill)}" stroke="${S.renk(stroke)}" stroke-width="${width}" stroke-linejoin="round" stroke-linecap="round"/>`;
  const label = (S, x, y, s, color = 'ink') => S.t(x, y, s, { a: 'middle', c: 'b', renk: color });
  const flow = (S, pts, t, color, n = 3) =>
    S.ok(pts, { renk: color }) + S.akis(pts, t, { renk: color, n, r: 3.7, hiz: 0.32 });
  const scene = (el, title, options, captions, draw) => SEKIL.sahne(el, {
    baslik: title, vb: [460, 245], vbDar: [360, 245], hareket: true,
    secenek: { id: 'mode', ad: title, liste: options.map((ad, i) => ({ ad, d: String(i) })) },
    ciz: (S, t, p) => group((S.w - 360) / 2, 0, draw(S, t, Number(p.mode))),
    metin: p => captions[Number(p.mode)],
  });

  function liverKidney(S) {
    return shape(S, 'M0 22 Q5 0 34 5 Q53 10 77 9 Q72 23 51 25 Q36 26 27 40 Q18 51 2 52 Q-3 39 0 22Z', 'clin-soft', 'clin')
      + shape(S, 'M37 8 Q35 21 28 32', 'none', 'clin', 1.4)
      + shape(S, 'M65 38 C85 32 91 56 78 70 C65 85 51 69 60 61 Q70 56 60 51 Q55 43 65 38Z', 'basic-soft', 'basic')
      + shape(S, 'M65 56 Q77 57 74 78 L74 87', 'none', 'basic');
  }
  VIZ.a25b_biguanid = el => scene(el, 'Lactate production and clearance', ['Physiological balance', 'Effect of metformin'], [
    'Pyruvate formed in glycolysis is in equilibrium with lactate. The liver and kidney can use lactate in gluconeogenesis. [[K3 s. 393–394]]',
    'Metformin increases peripheral glucose utilisation. While lactate production rises, suppression of hepatic and renal gluconeogenesis reduces clearance. [[K3 s. 393–394]]',
  ], (S, t, drug) => {
    const count = drug ? 7 : 3;
    return shape(S, 'M12 71 C23 55 91 54 112 72 Q124 98 110 128 C90 147 25 144 13 129 Q2 106 12 71Z', 'basic-soft', 'basic')
      + shape(S, 'M20 118 Q36 105 56 116 T102 118 M20 124 Q36 111 56 122 T102 124', 'none', 'basic', 1)
      + label(S, 62, 28, 'Glucose') + flow(S, [ [61, 36], [61, 76] ], t, 'basic', drug ? 4 : 2)
      + label(S, 62, 99, 'Pyruvate') + label(S, 64, 165, 'Peripheral tissue')
      + flow(S, [ [113, 96], [166, 96] ], t, 'basic', count)
      + shape(S, 'M145 116 Q191 107 234 115 L234 140 Q188 132 145 141Z', 'clin-soft', 'clin')
      + S.akis([ [148, 129], [230, 127] ], t, { n: count, renk: 'clin', hiz: 0.22 })
      + S.ok([ [168, 99], [180, 113] ], { renk: 'basic' })
      + label(S, 188, 165, 'Lactate') + flow(S, [ [235, 126], [264, 110] ], t, 'clin', drug ? 1 : 3)
      + group(268, 59, liverKidney(S)) + label(S, 300, 176, ['Liver', 'and kidney'])
      + label(S, 180, 227, drug ? 'Production ↑   ·   Clearance ↓' : 'Production and clearance in balance', drug ? 'clin' : 'basic');
  });

  // Hücre zarı kesiti. Kanal boşluklarında lipit çizilmez.
  function membrane(S, gaps = []) {
    let svg = shape(S, 'M9 139 Q179 136 351 139 L351 212 Q180 228 9 212Z', 'basic-soft', 'none');
    for (let x = 12; x < 350; x += 8) {
      if (gaps.some(center => Math.abs(x - center) < 16)) continue;
      svg += shape(S, `M${x} 133 l-2 7 3 5 m-1 5 2-4 -2-4`, 'none', 'basic', 1.3)
        + S.daire(x, 131, 2.7, { dolgu: 'basic-soft', renk: 'basic', w: 1 })
        + S.daire(x, 152, 2.7, { dolgu: 'basic-soft', renk: 'basic', w: 1 });
    }
    return svg;
  }
  function receptor(S, x, y, color = 'clin') {
    return group(x, y, shape(S, 'M-18 -21 Q-9 -25 -7 -15 Q0 -2 7 -15 Q11 -25 18 -21 Q21 -10 10 1 L7 22 Q3 28 -2 21 L-6 4 Q-20 -3 -18 -21Z', color + '-soft', color));
  }
  function peptide(S, x, y, color) {
    return group(x, y, shape(S, 'M-8 -2 Q-9 -7 -5 -7 L0 -3 Q6 -6 8 -2 Q10 2 5 4 L1 8 Q-2 10 -5 5Z', color + '-soft', color));
  }
  VIZ.a25b_inkretin = el => scene(el, 'Two targets of incretin signalling', ['GLP-1', 'Agonist', 'Gliptin'], [
    'Endogenous GLP-1 increases insulin secretion from the β-cell. DPP-4 rapidly inactivates the hormone. [[K3 s. 394–395]]',
    'The agonist stimulates the GLP-1 receptor on the β-cell. Its effect lasts longer than that of endogenous GLP-1. [[K3 s. 395]]',
    'The gliptin inhibits DPP-4. Endogenous GLP-1 stays active for longer. [[K3 s. 395]]',
  ], (S, t, mode) => {
    const inhibited = mode === 2, agonist = mode === 1;
    const u = Math.min(1, ((t * 0.32) % 1) / (agonist || inhibited ? 0.48 : 0.82));
    const path = [ [178, 53], [222, 70], [257, 119] ];
    const color = agonist ? 'clin' : 'basic';
    return membrane(S, [257]) + receptor(S, 257, 135)
      + group(84, 75, shape(S, 'M-25 -12 Q-18 -32 0 -25 Q8 -24 9 -15 L-2 -4 L12 1 Q25 -10 30 5 Q34 23 13 27 Q-7 36 -21 20 Q-34 6 -25 -12Z', 'warn-soft', 'warn'))
      + (inhibited ? peptide(S, 89, 70, 'clin') : '')
      + label(S, 83, 30, inhibited ? 'DPP-4 inhibited' : 'DPP-4', 'warn')
      + (inhibited || agonist ? '' : flow(S, [ [161, 53], [104, 69] ], t, 'basic', 2))
      + label(S, 197, 29, agonist ? 'Agonist' : 'GLP-1', color)
      + S.ok(path, { renk: color })
      + peptide(S, ...S.boyunca(path, u), color)
      + label(S, 261, 179, 'GLP-1 receptor') + label(S, 83, 194, 'β-cell')
      + label(S, 253, 213, 'Insulin secretion ↑', 'basic');
  });

  function channel(S, x, closed) {
    const span = closed ? 4 : 11;
    const half = shape(S, 'M-10 -23 Q-18 -20 -13 -8 L-10 15 Q-10 24 -3 22 Q3 21 1 11 L-1 0 Q1 -8 1 -15 Q2 -23 -10 -23Z', 'clin-soft', 'clin');
    return group(x, 142, group(-span, 0, half) + `<g transform="translate(${span} 0) scale(-1 1)">${half}</g>`
      + (closed ? shape(S, 'M-7 -6 Q0 -12 8 -5 L5 1 -6 2Z', 'clin', 'clin') : ''));
  }
  function granule(S, x, y) {
    return group(x, y, S.daire(0, 0, 10, { dolgu: 'paper', renk: 'basic' })
      + shape(S, 'M-4 -2 L0 -5 5 -1 3 4 -2 5Z', 'basic', 'basic'));
  }
  function secretion(S, t, x) {
    const u = (t * 0.35) % 1;
    return granule(S, x - 22, 188) + granule(S, x, 179 - u * 29)
      + shape(S, `M${x - 11} 131 q2 18 11 18 t11 -18`, 'paper', 'basic')
      + flow(S, [ [x, 137], [x + 1, 105], [x + 15, 79] ], t, 'basic');
  }
  VIZ.a25b_meg_sglt2 = el => scene(el, 'Channel closure and transporter inhibition', ['Meglitinide', 'SGLT-2 inhibitor'], [
    'The meglitinide closes the ATP-dependent K⁺ channel. The Ca²⁺ channel opens, and Ca²⁺ entering the cell triggers insulin secretion. [[K3 s. 395]]',
    'SGLT-2 inhibition reduces glucose reabsorption in the proximal tubule. More glucose remains in the tubular fluid. [[K3 s. 396]]',
  ], (S, t, renal) => {
    if (!renal) return membrane(S, [62, 174, 288]) + channel(S, 62, true) + channel(S, 174, false)
      + label(S, 64, 52, ['ATP-dependent', 'K⁺ channel']) + label(S, 172, 70, 'Ca²⁺')
      + flow(S, [ [173, 82], [174, 134], [174, 183] ], t, 'clin', 4)
      + label(S, 285, 62, 'Insulin') + secretion(S, t, 288)
      + label(S, 61, 189, 'Closed', 'clin') + label(S, 176, 216, 'β-cell');
    let brush = '';
    for (let x = 16; x < 347; x += 10) {
      if (Math.abs(x - 166) > 26) brush += shape(S, `M${x} 130 q-2 -11 0 -23 q3 -5 5 0 l1 23`, 'basic-soft', 'basic', 1.3);
    }
    const carrier = group(166, 139,
      shape(S, 'M-21 -15 Q-27 -30 -13 -26 Q-5 -23 -6 -12 Q-7 -6 0 -4 Q10 -1 11 9 Q12 23 0 22 Q-16 22 -18 11Z', 'clin-soft', 'clin')
      + shape(S, 'M4 -25 Q18 -33 23 -19 Q28 -8 21 3 Q18 12 22 18 Q14 25 10 15 Q7 8 13 0 Q18 -8 7 -12 Q-2 -14 4 -25Z', 'clin-soft', 'clin')
      + peptide(S, 0, -16, 'warn'));
    return membrane(S, [166]) + brush + carrier
      + label(S, 95, 30, 'Tubular lumen') + label(S, 254, 32, 'Glucose')
      + flow(S, [ [26, 67], [127, 67], [217, 76], [329, 65] ], t, 'basic', 8)
      + label(S, 60, 178, 'Epithelium') + label(S, 203, 181, 'SGLT-2 inhibited', 'clin')
      + label(S, 180, 219, 'Glucose reabsorption ↓');
  });

  VIZ.a25b_su_tzd = el => scene(el, 'Secretion and insulin sensitivity', ['Sulfonylurea', 'Pioglitazone'], [
    'The sulfonylurea causes insulin release from functioning β-cells. [[K3 s. 396]]',
    'Pioglitazone activates PPARγ in the nucleus. Regulation of genes involved in glucose and lipid metabolism increases insulin sensitivity. The full effect may take weeks. [[K3 s. 397]]',
  ], (S, t, nuclear) => {
    if (!nuclear) return membrane(S, [200]) + secretion(S, t, 200)
      + granule(S, 150, 177) + granule(S, 244, 192)
      + label(S, 201, 56, 'Insulin release ↑', 'basic')
      + label(S, 71, 186, 'β-cell') + label(S, 202, 232, 'Insulin granules');
    const u = (t * 0.32) % 1;
    let dna = '';
    for (let x = 142; x < 276; x += 6) {
      const y = 10 * Math.sin((x - 142) * Math.PI / 36);
      dna += S.cizgi([ [x, 153 - y], [x, 153 + y] ], { renk: 'basic', w: 1.4 });
    }
    return shape(S, 'M50 127 C48 73 105 53 169 55 C244 49 310 63 315 124 C322 182 256 201 185 197 C103 202 52 179 50 127Z', 'basic-soft', 'basic')
      + shape(S, 'M56 128 C52 80 112 59 169 60 C243 55 303 68 309 125', 'none', 'basic', 1)
      + label(S, 105, 119, 'Nucleus') + dna
      + shape(S, 'M142 153 q18 -20 36 0 t36 0 t36 0 t28 6 M142 153 q18 20 36 0 t36 0 t36 0 t28 -6', 'none', 'basic')
      + receptor(S, 217, 125) + label(S, 270, 112, 'PPARγ')
      + label(S, 175, 27, 'Pioglitazone', 'clin')
      + S.ok([ [183, 37], [215, 101] ], { renk: 'clin' }) + peptide(S, 183 + u * 32, 38 + u * 62, 'clin')
      + label(S, 202, 179, 'DNA') + label(S, 182, 228, 'Insulin sensitivity ↑', 'basic');
  });

  // Şırınga pompası ve damar kesiti. Akış hızı ve ölçek nitel.
  function infusion(S, t, active) {
    const c = active ? 'clin' : 'muted';
    const line = [ [213, 91], [237, 91], [249, 96], [258, 110], [292, 146] ];
    const piston = active ? 75 + 24 * ((t / 12) % 1) : 75;
    let ticks = '';
    for (let x = 103; x < 186; x += 9) {
      ticks += shape(S, `M${x} 78 v${x % 2 ? 7 : 4}`, 'none', c, 1.3);
    }
    return label(S, 180, 22, active ? 'VRIII usually needed' : 'Usually no VRIII', c)
      + shape(S, 'M21 59 Q21 41 37 41 H186 Q199 41 199 55 V118 Q199 126 190 126 H31 Q21 126 21 116Z', 'basic-soft', 'basic')
      + shape(S, 'M34 49 H111 V68 H34Z', 'paper', 'basic', 1.5)
      + (active ? S.akis([ [40, 58], [105, 58] ], t, { renk: c, n: 5, hiz: 0.38 })
        : shape(S, 'M67 54 v9 M76 54 v9', 'none', c, 3))
      + S.daire(179, 58, 10, { dolgu: 'paper', renk: 'basic' })
      + shape(S, 'M179 58 l5 -5 M130 56 h9 M148 56 h9 M32 115 H187', 'none', 'basic')
      + shape(S, 'M65 72 V110 M65 77 H189 L196 86 H213 V96 H196 L189 105 H65Z', 'paper', c)
      + shape(S, `M${piston} 79 H188 L194 88 H211 V94 H194 L188 103 H${piston}Z`, active ? 'clin-soft' : 'paper', 'none')
      + ticks + shape(S, `M30 73 V109 H44 V95 H${piston} V87 H44 V73Z M${piston} 79 v24 h5 V79Z`, c, c)
      + shape(S, 'M16 145 Q174 138 344 145 V171 Q177 165 16 171Z', 'crit-soft', 'crit')
      + S.akis([ [23, 157], [336, 157] ], t, { renk: 'crit', n: 7, hiz: 0.2 })
      + (active ? S.cizgi(line, { renk: c, w: 8 }) + S.cizgi(line, { renk: 'paper', w: 5 })
        + shape(S, 'M267 126 l7 -7 14 16 -7 7Z M284 138 L299 152 H320', 'paper', c, 3)
        + S.akis(line.concat([ [299, 152], [320, 152] ]), t, { renk: c, n: 6, hiz: 0.35, r: 2.6 })
        : shape(S, 'M214 84 v14', 'none', c, 4));
  }

  function basal(S, active) {
    const c = 'basic';
    return label(S, 180, 25, 'Long-acting insulin', c)
      + shape(S, 'M25 72 H65 L79 65 H172 V79 H79 L65 72 M172 55 H285 Q295 55 295 72 Q295 89 285 89 H172Z', 'basic-soft', c)
      + shape(S, 'M65 66 H80 V78 H65Z M80 59 H172 V85 H80Z M295 61 H319 V83 H295Z M319 65 H328 V79 H319Z', 'paper', c)
      + shape(S, 'M85 64 H147 V80 H85Z M148 62 H154 V82 H148Z M175 57 H185 V87 H175Z', c, c)
      + shape(S, 'M154 72 H171 M303 64 v16 M309 64 v16 M315 64 v16 M207 61 h64 q6 0 6 6', 'none', c)
      + label(S, 180, 121, active ? 'Continue alongside VRIII' : 'The day before', c)
      + label(S, 180, 147, active ? 'Reduce dose by 20%' : 'May reduce dose by 20%', 'clin');
  }

  VIZ.a25b_periop = el => SEKIL.sahne(el, {
    baslik: 'Infusion and long-acting insulin by number of meals missed', hareket: true,
    vb: [640, 188], vbDar: [360, 343],
    secenek: { id: 'fast', ad: 'Meals to be missed', liste: [
      { d: 'long', ad: 'More than one meal' }, { d: 'short', ad: 'One meal' },
    ] },
    ciz: (S, t, p) => {
      const active = p.fast === 'long';
      const pump = infusion(S, t, active), pen = basal(S, active);
      return S.dar ? pump + group(0, 181, pen)
        : `<g transform="translate(0 10) scale(.89)">${pump}</g><g transform="translate(320 21) scale(.89)">${pen}</g>`;
    },
    metin: p => p.fast === 'long'
      ? 'If the patient already takes long-acting insulin, continuing it at a reduced dose during a VRIII aims to limit rebound hyperglycaemia when the infusion ends. [[K3 s. 397]] Withhold non-insulin drugs except GLP-1 agonists. [[K3 s. 398]]'
      : 'During a short fast, the timing of surgery affects the insulin dose. [[K3 s. 397]] GLP-1 agonists, DPP-4 inhibitors and pioglitazone may be taken as usual on the day of surgery. See the exception for metformin below. [[K3 s. 397–398]]',
  });
})();
