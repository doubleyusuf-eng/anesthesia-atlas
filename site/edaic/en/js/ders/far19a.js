/* Farmakoloji 19a · K3 s. 295–300 */
(function () {
  'use strict';
  const VIZ = window.VIZ;
  const color = SEKIL.renk;
  const choices = (ad, names) => ({ id: 'mode', ad, liste: names.map(d => ({ d, ad: d })) });
  const path = (d, stroke, fill = 'none', width = 2) =>
    `<path d="${d}" fill="${color(fill)}" stroke="${color(stroke)}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round"/>`;
  const group = (x, y, body) => `<g transform="translate(${x} ${y})">${body}</g>`;
  const label = (S, x, y, name, shade = 'ink') => S.t(x, y, name, { a: 'middle', c: 'b', renk: shade });
  const layout = { vb: [480, 290], vbDar: [360, 290], hareket: true };
  const flow = (S, points, t, shade) => S.ok(points, { renk: shade, w: 2 })
    + S.akis(points, t, { renk: shade, r: 3, n: 2, hiz: 0.34 });

  function labyrinth() {
    const loops = 'M-7 3 C-34 -11 -31 -39 -20 -37 C-8 -36 -4 -12 -7 3 '
      + 'M-2 3 C-12 -20 4 -41 15 -34 C24 -26 14 -5 2 5 '
      + 'M0 5 C18 -8 35 -5 32 4 C28 14 10 15 2 10';
    return path(loops, 'basic', 'none', 7) + path(loops, 'basic-soft', 'none', 3)
      + path('M-10 -1 Q0 -7 9 0 Q18 8 8 16 Q-3 19 -10 10 Z', 'basic', 'basic-soft');
  }

  function brainstem() {
    return path('M-32 -30 Q-22 -18 -27 -8 C-46 8 -28 26 -17 30 Q-7 42 -4 63 L10 63 Q5 31 19 11 L31 -19 Q9 -12 -5 -34 Z', 'basic', 'basic-soft')
      + path('M-28 1 Q-18 7 -8 6 M-30 8 Q-18 14 -6 12 M-22 27 Q-10 29 -6 41 M16 -8 Q9 2 7 11', 'basic')
      + path('M16 10 Q23 0 25 -14 Q30 -8 35 -6 Q27 5 16 10Z', 'muted', 'paper')
      + path('M16 11 l5 -7', 'clin', 'none', 5);
  }

  VIZ.a19a_refleks = el => SEKIL.sahne(el, {
    ...layout, baslik: 'Two afferent pathways and the common motor pathways leaving the medulla',
    secenek: choices('Follow the afferent pathway', ['CTZ', 'Vestibular apparatus']),
    ciz: (S, t, { mode }) => {
      const x = S.w / 2, ctz = mode === 'CTZ';
      const left = x - 86, right = x + 80;
      let svg = label(S, left, 25, 'Vestibular apparatus') + label(S, right, 25, 'Area postrema')
        + group(left, 88, labyrinth()) + group(right, 76, brainstem())
        + label(S, left - 12, 132, 'ACh', 'basic') + label(S, right + 14, 158, 'D₂ · 5-HT', 'clin');
      const vestibular = [ [left + 10, 100], [left + 28, 121], [x - 6, 155] ];
      const chemical = [ [right + 17, 86], [right + 6, 108], [x + 6, 155] ];
      svg += S.cizgi(ctz ? vestibular : chemical, { renk: 'muted', kesik: true })
        + flow(S, ctz ? chemical : vestibular, t, ctz ? 'clin' : 'basic');
      for (const [dx, dy] of [ [-9, 3], [8, 4], [0, 18] ]) {
        svg += group(x + dx, 156 + dy, path('M0 -3 L-4 -10 L-3 -4 L-10 -6 L-4 0 L-10 4 L-3 2 Q0 9 3 2 L10 5 L4 -1 L9 -7 L2 -3Z', 'accent', 'accent-soft', 1.2));
      }
      svg += label(S, x, 203, 'Effector neurons in the medulla');
      for (const [dx, name] of [ [-106, 'Vagus'], [0, 'Phrenic nerve'], [106, ['Spinal motor', 'neurons']] ]) {
        svg += flow(S, [ [x, 212], [x + dx * 0.65, 225], [x + dx, 242] ], t, 'accent')
          + label(S, x + dx, 264, name);
      }
      return svg;
    },
    metin: ({ mode }) => mode === 'CTZ'
      ? 'The CTZ in the floor of the fourth ventricle lies functionally outside the blood–brain barrier. Input from this area, which is rich in D₂ and 5-HT receptors, reaches the effector neurons in the medulla. [[K3 s. 295]]'
      : 'Acetylcholine is important in transmission of vestibular input. Neurons in the medulla coordinate vomiting through the vagus, the phrenic nerves and the spinal motor pathways to the abdominal muscles. [[K3 s. 295]]',
  });

  function vessel(S, x, y, dilated, t) {
    const lumen = (dilated ? 44 : 29) + 0.8 * Math.sin(t * 3);
    let svg = S.daire(0, 0, 62, { renk: 'clin', dolgu: 'clin-soft' });
    for (let i = 0; i < 14; i++) {
      const r = (lumen + 62) / 2;
      svg += `<g transform="rotate(${i * 360 / 14})">`
        + path(`M-10 -${r} Q0 -${r + 7} 11 -${r} Q2 -${r - 5} -10 -${r}Z`, 'clin', 'paper', 1)
        + path(`M-3 -${r} q3 -2 6 0`, 'clin') + '</g>';
    }
    svg += S.daire(0, 0, lumen, { renk: 'basic', dolgu: 'basic-soft', w: 3 });
    for (const [dx, dy, angle] of [ [-10,-8,-20], [9,6,30], [-5,14,-5] ]) {
      svg += `<g transform="translate(${dx} ${dy}) rotate(${angle + 5 * Math.sin(t)})">`
        + path('M-7 0 C-7 -6 7 -6 7 0 C7 6 -7 6 -7 0Z', 'crit', 'crit-soft', 1.4)
        + path('M-3 0 Q0 2 3 0', 'crit', 'none', 1) + '</g>';
    }
    return group(x, y, svg);
  }

  VIZ.a19a_etkiler = el => SEKIL.sahne(el, {
    ...layout, vb: [480, 210], vbDar: [360, 210], baslik: 'Peripheral vessel lumen widened by α blockade',
    secenek: choices('Vascular tone', ['With chlorpromazine', 'Before blockade']),
    ciz: (S, t, { mode }) => {
      const mid = S.w / 2, offset = S.dar ? 85 : 112, block = mode === 'With chlorpromazine';
      return label(S, mid - offset, 28, 'Baseline') + label(S, mid + offset, 28, block ? 'α blockade' : 'Baseline tone')
        + vessel(S, mid - offset, 111, false, t) + vessel(S, mid + offset, 111, block, t)
        + S.ok([ [mid - 11, 111], [mid + 11, 111] ], { renk: 'accent' })
        + label(S, mid, 200, block ? 'Vessel lumen widens' : 'Vessel lumen unchanged in width');
    },
    metin: ({ mode }) => mode === 'With chlorpromazine'
      ? 'Chlorpromazine blocks peripheral α-adrenoceptors. Vasodilatation lowers blood pressure and increases heat loss. [[K3 s. 297]]'
      : 'The baseline cross-section is shown for comparison with the dilated vessel after α-adrenoceptor blockade. [[K3 s. 297]]',
  });

  VIZ.a19a_kbb = el => SEKIL.sahne(el, {
    ...layout, baslik: 'Drug passage from the capillary lumen into brain tissue',
    secenek: choices('Drug', ['Domperidone', 'Droperidol', 'Metoclopramide']),
    ciz: (S, t, { mode }) => {
      const w = S.w, x = w / 2, crosses = mode === 'Metoclopramide', stated = mode !== 'Droperidol';
      let svg = path(`M8 86 Q${x} 66 ${w-8} 84 L${w-8} 137 Q${x} 126 8 143Z`, 'none', 'crit-soft')
        + path(`M8 86 Q${x} 66 ${w-8} 84`, 'clin', 'none', 6)
        + label(S, x, 42, 'Capillary lumen');
      const cell = (w - 16) / 5;
      for (let i = 0; i < 5; i++) {
        const dy = 4 * Math.cos(i * Math.PI / 2);
        svg += group(8 + i * cell, 137, path(`M0 0 Q${cell*0.4} ${-11+dy} ${cell} 0 L${cell} 13 Q${cell*0.45} ${27+dy} 0 13Z`, 'basic', 'basic-soft')
          + path(`M${cell*.29} 8 q7 -8 18 0 q-7 6 -18 0Z`, 'basic', 'basic', 1));
      }
      const track = [ [x - 40, 94], [x - 17, 109], [x, 127] ];
      if (crosses) track.push([x + 12, 168], [x + 42, 207]);
      svg += flow(S, track, t, 'clin');
      if (!crosses) svg += path(`M${x-10} 130 h20`, 'clin', 'none', 4);
      const verdict = crosses ? 'Crosses the barrier' : stated ? 'Does not cross the barrier' : 'Barrier passage not stated in the source';
      svg += S.t(12, 182, 'Endothelium', { c: 'k', renk: 'basic' })
        + label(S, x, 245, 'Brain tissue') + label(S, x, 274, verdict, 'clin');
      return svg;
    },
    metin: ({ mode }) => ({
      'Domperidone': 'Domperidone does not cross the barrier. Extrapyramidal effects are less likely. [[K3 s. 299]]',
      'Droperidol': 'The source does not state whether droperidol crosses the barrier. Extrapyramidal effects are more frequent at higher doses and may develop more than 12 h after administration. [[K3 s. 298]]',
      'Metoclopramide': 'Metoclopramide crosses the barrier. Extrapyramidal effects may be seen up to 72 h after administration. [[K3 s. 299]]',
    })[mode],
  });

  VIZ.a19a_meto = el => SEKIL.sahne(el, {
    ...layout, baslik: 'Oral bioavailability range of metoclopramide',
    secenek: choices('Oral bioavailability', ['Lower end · 30%', 'Upper end · 90%']),
    ciz: (S, t, { mode }) => {
      const x = S.w / 2, high = mode === 'Upper end · 90%', fraction = high ? 0.9 : 0.3;
      const liver = path('M-58 -9 C-44 -32 -7 -35 14 -25 C32 -20 45 -23 59 -19 Q47 -1 20 5 Q0 8 -11 14 Q-27 33 -52 35 C-57 27 -65 6 -58 -9Z', 'clin', 'clin-soft')
        + path('M9 -25 Q-2 -9 -9 7 M-23 24 Q-11 13 1 10', 'clin')
        + path('M-27 24 Q-18 10 -23 -2 M-18 10 Q-7 1 4 -1 M-21 5 Q-33 -3 -41 -4', 'basic', 'none', 3);
      let svg = label(S, x, 25, 'Absorbed metoclopramide') + flow(S, [ [x, 38], [x, 60] ], t, 'clin')
        + group(x, 98, liver) + label(S, x, 160, 'First pass in the liver')
        + flow(S, [ [x, 172], [x, 192] ], t, 'clin') + label(S, x, 219, 'Fraction reaching the systemic circulation');
      const span = S.w - 76, start = 38;
      svg += path(`M${start} 245 h${span}`, 'line', 'none', 12)
        + path(`M${start} 245 h${span * fraction}`, 'clin', 'none', 12)
        + label(S, start + span * fraction, 277, high ? '%90' : '%30', 'clin');
      return svg;
    },
    metin: ({ mode }) => `Oral bioavailability is 30–90% because first-pass metabolism varies. At the selected end of the range, ${mode === 'Upper end · 90%' ? '90%' : '30%'} of the oral dose reaches the systemic circulation. [[K3 s. 299–300]]`,
  });
})();
