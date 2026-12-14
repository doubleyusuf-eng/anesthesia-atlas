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
  VIZ.a25b_biguanid = el => scene(el, 'Producción y aclaramiento de lactato', ['Equilibrio fisiológico', 'Efecto de la metformina'], [
    'El piruvato formado en la glucólisis está en equilibrio con el lactato. El hígado y el riñón pueden usar el lactato en la gluconeogénesis. [[K3 s. 393–394]]',
    'La metformina aumenta la utilización periférica de glucosa. Mientras la producción de lactato aumenta, la inhibición de la gluconeogénesis hepática y renal reduce el aclaramiento. [[K3 s. 393–394]]',
  ], (S, t, drug) => {
    const count = drug ? 7 : 3;
    return shape(S, 'M12 71 C23 55 91 54 112 72 Q124 98 110 128 C90 147 25 144 13 129 Q2 106 12 71Z', 'basic-soft', 'basic')
      + shape(S, 'M20 118 Q36 105 56 116 T102 118 M20 124 Q36 111 56 122 T102 124', 'none', 'basic', 1)
      + label(S, 62, 28, 'Glucosa') + flow(S, [ [61, 36], [61, 76] ], t, 'basic', drug ? 4 : 2)
      + label(S, 62, 99, 'Piruvato') + label(S, 64, 165, 'Tejido periférico')
      + flow(S, [ [113, 96], [166, 96] ], t, 'basic', count)
      + shape(S, 'M145 116 Q191 107 234 115 L234 140 Q188 132 145 141Z', 'clin-soft', 'clin')
      + S.akis([ [148, 129], [230, 127] ], t, { n: count, renk: 'clin', hiz: 0.22 })
      + S.ok([ [168, 99], [180, 113] ], { renk: 'basic' })
      + label(S, 188, 165, 'Lactato') + flow(S, [ [235, 126], [264, 110] ], t, 'clin', drug ? 1 : 3)
      + group(268, 59, liverKidney(S)) + label(S, 300, 176, ['Hígado', 'y riñón'])
      + label(S, 180, 227, drug ? 'Producción ↑ · Aclaramiento ↓' : 'Equilibrio producción/aclaramiento', drug ? 'clin' : 'basic');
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
  VIZ.a25b_inkretin = el => scene(el, 'Las dos dianas de la señal de incretina', ['GLP-1', 'Agonista', 'Gliptina'], [
    'El GLP-1 endógeno aumenta la secreción de insulina en la célula β. La DPP-4 inactiva rápidamente la hormona. [[K3 s. 394–395]]',
    'El agonista estimula el receptor de GLP-1 de la célula β. Su efecto dura más que el del GLP-1 endógeno. [[K3 s. 395]]',
    'La gliptina inhibe la DPP-4. El GLP-1 endógeno permanece activo más tiempo. [[K3 s. 395]]',
  ], (S, t, mode) => {
    const inhibited = mode === 2, agonist = mode === 1;
    const u = (t * 0.32) % 1;
    const color = agonist ? 'clin' : 'basic';
    return membrane(S, [257]) + receptor(S, 257, 135)
      + group(84, 75, shape(S, 'M-25 -12 Q-18 -32 0 -25 Q8 -24 9 -15 L-2 -4 L12 1 Q25 -10 30 5 Q34 23 13 27 Q-7 36 -21 20 Q-34 6 -25 -12Z', 'warn-soft', 'warn'))
      + (inhibited ? peptide(S, 89, 70, 'clin') : '')
      + label(S, 83, 30, inhibited ? 'DPP-4 inhibida' : 'DPP-4', 'warn')
      + (inhibited || agonist ? '' : flow(S, [ [161, 53], [104, 69] ], t, 'basic', 2))
      + label(S, 197, 29, agonist ? 'Agonista' : 'GLP-1', color)
      + S.ok([ [178, 53], [222, 70], [254, 110] ], { renk: color })
      + peptide(S, 178 + u * 76, 51 + u * 57, color)
      + label(S, 261, 179, 'Receptor de GLP-1') + label(S, 83, 194, 'Célula β')
      + label(S, 253, 213, 'Secreción de insulina ↑', 'basic');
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
  VIZ.a25b_meg_sglt2 = el => scene(el, 'Cierre del canal e inhibición del transportador', ['Meglitinida', 'Inhibidor de SGLT-2'], [
    'La meglitinida cierra el canal de K⁺ dependiente de ATP. Se abre el canal de Ca²⁺ y el Ca²⁺ que entra en la célula desencadena la secreción de insulina. [[K3 s. 395]]',
    'La inhibición de SGLT-2 reduce la reabsorción de glucosa en el túbulo proximal. Más glucosa permanece en el líquido tubular. [[K3 s. 396]]',
  ], (S, t, renal) => {
    if (!renal) return membrane(S, [62, 174, 288]) + channel(S, 62, true) + channel(S, 174, false)
      + label(S, 64, 52, ['Canal de K⁺', 'dependiente de ATP']) + label(S, 172, 70, 'Ca²⁺')
      + flow(S, [ [173, 82], [174, 134], [174, 183] ], t, 'clin', 4)
      + label(S, 285, 62, 'Insulina') + secretion(S, t, 288)
      + label(S, 61, 189, 'Cerrado', 'clin') + label(S, 176, 216, 'Célula β');
    let brush = '';
    for (let x = 16; x < 347; x += 10) {
      if (Math.abs(x - 166) > 26) brush += shape(S, `M${x} 130 q-2 -11 0 -23 q3 -5 5 0 l1 23`, 'basic-soft', 'basic', 1.3);
    }
    const carrier = group(166, 139,
      shape(S, 'M-21 -15 Q-27 -30 -13 -26 Q-5 -23 -6 -12 Q-7 -6 0 -4 Q10 -1 11 9 Q12 23 0 22 Q-16 22 -18 11Z', 'clin-soft', 'clin')
      + shape(S, 'M4 -25 Q18 -33 23 -19 Q28 -8 21 3 Q18 12 22 18 Q14 25 10 15 Q7 8 13 0 Q18 -8 7 -12 Q-2 -14 4 -25Z', 'clin-soft', 'clin')
      + peptide(S, 0, -16, 'warn'));
    return membrane(S, [166]) + brush + carrier
      + label(S, 95, 30, 'Luz tubular') + label(S, 254, 32, 'Glucosa')
      + flow(S, [ [26, 67], [127, 67], [217, 76], [329, 65] ], t, 'basic', 8)
      + label(S, 60, 178, 'Epitelio') + label(S, 203, 181, 'SGLT-2 inhibido', 'clin')
      + label(S, 180, 219, 'Reabsorción de glucosa ↓');
  });

  VIZ.a25b_su_tzd = el => scene(el, 'Secreción y sensibilidad a la insulina', ['Sulfonilurea', 'Pioglitazona'], [
    'La sulfonilurea provoca la liberación de insulina de las células β funcionantes. [[K3 s. 396]]',
    'La pioglitazona activa el PPARγ en el núcleo. La regulación de los genes del metabolismo de la glucosa y de los lípidos aumenta la sensibilidad a la insulina. El efecto completo puede tardar semanas. [[K3 s. 397]]',
  ], (S, t, nuclear) => {
    if (!nuclear) return membrane(S, [200]) + secretion(S, t, 200)
      + granule(S, 150, 177) + granule(S, 244, 192)
      + label(S, 201, 56, 'Liberación de insulina ↑', 'basic')
      + label(S, 71, 186, 'Célula β') + label(S, 202, 232, 'Gránulos de insulina');
    const u = (t * 0.32) % 1;
    let dna = '';
    for (let x = 142; x < 276; x += 6) {
      const y = 10 * Math.sin((x - 142) * Math.PI / 36);
      dna += S.cizgi([ [x, 153 - y], [x, 153 + y] ], { renk: 'basic', w: 1.4 });
    }
    return shape(S, 'M50 127 C48 73 105 53 169 55 C244 49 310 63 315 124 C322 182 256 201 185 197 C103 202 52 179 50 127Z', 'basic-soft', 'basic')
      + shape(S, 'M56 128 C52 80 112 59 169 60 C243 55 303 68 309 125', 'none', 'basic', 1)
      + label(S, 105, 119, 'Núcleo') + dna
      + shape(S, 'M142 153 q18 -20 36 0 t36 0 t36 0 t28 6 M142 153 q18 20 36 0 t36 0 t36 0 t28 -6', 'none', 'basic')
      + receptor(S, 217, 125) + label(S, 270, 112, 'PPARγ')
      + label(S, 175, 27, 'Pioglitazona', 'clin')
      + S.ok([ [183, 37], [215, 101] ], { renk: 'clin' }) + peptide(S, 183 + u * 32, 38 + u * 62, 'clin')
      + label(S, 202, 179, 'ADN') + label(S, 182, 228, 'Sensibilidad a la insulina ↑', 'basic');
  });

  function decision(S, longer) {
    const mid = S.w / 2, left = mid / 2, right = S.w - left;
    const branch = (x, active, answer, action) => {
      const color = active ? 'clin' : 'muted';
      const start = mid + (x < mid ? -81 : 81);
      return S.ok([ [start, 54], [x, 54], [x, 117] ], { renk: color, w: active ? 3 : 1.5 })
        + label(S, x + (x < mid ? 26 : -25), 95, answer, color)
        + S.kutu(x - 70, 119, 140, 55, { yazi: action, renk: color, dolgu: active ? 'clin-soft' : 'paper', yc: 'k b' });
    };
    return shape(S, `M${mid} 7 l82 47 -82 47 -82 -47Z`, 'basic-soft', 'basic')
      + label(S, mid, 50, ['¿Más de una', 'comida?'])
      + branch(left, !longer, 'No', ['Habitualmente', 'no precisa VRIII'])
      + branch(right, longer, 'Sí', ['Habitualmente', 'precisa VRIII']);
  }
  VIZ.a25b_periop = el => SEKIL.adim(el, {
    baslik: 'Necesidad de VRIII según el número de comidas omitidas', vb: [460, 188], vbDar: [360, 188], oto: false,
    adimlar: [
      { ad: 'Una comida', ciz: S => decision(S, false), metin: 'Según K3, si se omite una sola comida, no suele ser necesaria la VRIII. La insulina de acción prolongada puede reducirse un 20% el día anterior. [[K3 s. 397]]' },
      { ad: 'Más de una comida', ciz: S => decision(S, true), metin: 'Según K3, la mayoría de los pacientes necesita VRIII. Si la VRIII está indicada, se mantiene la insulina de acción prolongada habitual junto con la infusión y se reduce un 20% la dosis de esa insulina. [[K3 s. 397]]' },
    ],
  });
})();
