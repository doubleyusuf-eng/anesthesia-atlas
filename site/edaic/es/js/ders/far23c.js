/* K3 s. 347–359 · Moleküler etki yerleri. Çizimler ölçekli değildir. */
(function () {
  'use strict';
  const path = (S, d, stroke, fill = 'none', width = 2) =>
    `<path d="${d}" fill="${S.renk(fill)}" stroke="${S.renk(stroke)}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round"/>`;
  const at = (x, y, shape, scale = 1) => `<g transform="translate(${x} ${y}) scale(${scale})">${shape}</g>`;
  const progress = (t, start, end) => Math.min(1, Math.max(0, (t - start) / (end - start)));
  const label = (S, x, y, title, anchor = 'middle') => S.t(x, y, title, { a: anchor, c: 'b' });
  const ligand = S => path(S, 'M-9 -2 Q-10 -8 -5 -9 L0 -6 Q6 -12 10 -5 L8 0 Q14 6 7 9 L1 6 Q-7 12 -9 5 Z', 'clin', 'clin-soft');
  function scene(el, title, modes, readings, draw) {
    return SEKIL.sahne(el, {
      baslik: title, vb: [480, 275], vbDar: [340, 232], sure: 7, hareket: true,
      secenek: { id: 'mod', ad: 'Vista', liste: modes.map((ad, i) => ({ ad, d: String(i) })) },
      metin: p => readings[Number(p.mod)],
      ciz: (S, t, p) => {
        const scale = S.dar ? 1 : 1.18;
        return at((S.w - 340 * scale) / 2, 0, draw(S, t, Number(p.mod)), scale);
      },
    });
  }

  // Glikan omurgasında ardışık şekerler ve peptit yan dalları.
  function glycan(S, x, y, odd) {
    const sugar = path(S, 'M-13 0 L-7 -11 H7 L13 0 L7 11 H-7 Z', 'basic', odd ? 'basic-soft' : 'paper');
    const branch = path(S, 'M0 12 l5 8 -4 9 7 8', 'accent', 'none', 3);
    return at(x, y, sugar + (odd ? branch : ''));
  }
  VIZ.a23c_gliko = el => scene(el, 'Glucopéptido y precursor del peptidoglucano',
    ['Con glucopéptido', 'Sin fármaco'], [
      'El glucopéptido se une al precursor. El precursor no puede incorporarse a la cadena en crecimiento. [[K3 s. 347]]',
      'El precursor libre se incorpora a la cadena de peptidoglucano de la pared. [[K3 s. 347]]',
    ], (S, t, mode) => {
      const x = 231 - (mode ? 82 : 25) * progress(t, 1.7, 5.1);
      let art = label(S, 18, 30, 'Cadena de peptidoglucano', 'start');
      for (let row = 0; row < 2; row++) {
        for (let i = 0; i < (row ? 8 : 4); i++) art += glycan(S, 28 + i * 27, 85 + row * 71, i % 2);
      }
      for (const i of [1, 3]) art += path(S, `M${36 + i * 27} 122 q7 14 -3 24`, 'accent');
      art += glycan(S, x - 13, 85, false) + glycan(S, x + 14, 85, true);
      art += label(S, 237, 52, 'Precursor') + path(S, `M233 58 L${x + 7} 70`, 'muted', 'none', 1);
      if (!mode) {
        const shift = 43 * (1 - progress(t, 0, 1.7));
        art += at(x + 20 + shift, 119 + shift, path(S, 'M-13 -10 Q-22 -5 -16 6 Q-18 17 -5 18 Q2 24 11 16 Q24 14 22 3 Q20 -9 8 -9 L6 -2 Q8 6 0 7 Q-8 7 -7 0 Z', 'clin', 'clin-soft'));
        art += label(S, 322, 195, 'Glucopéptido', 'end') + path(S, `M284 175 L${x + 40 + shift} ${130 + shift}`, 'clin', 'none', 1);
      }
      return art;
    });

  function ribosome(S) {
    const large = path(S, 'M-66 -7 C-80 -22 -70 -47 -55 -49 C-50 -71 -25 -67 -18 -61 C-2 -78 14 -67 21 -58 C41 -68 57 -53 54 -42 C74 -37 74 -15 59 -7 Q37 1 24 -7 Q10 -16 3 -6 Q-7 5 -18 -5 Q-40 -13 -48 -4 Z', 'basic', 'basic-soft');
    const folds = path(S, 'M-53 -39 Q-42 -52 -29 -46 T-9 -48 M7 -47 Q17 -37 32 -43 M-54 -23 Q-44 -31 -30 -23 M26 -21 Q40 -30 54 -22', 'basic', 'none', 1.4);
    const small = path(S, 'M-65 9 Q-52 -1 -31 5 Q-10 13 0 5 Q16 -3 37 5 Q47 -2 58 5 Q72 16 56 28 Q42 41 22 33 Q3 45 -18 34 Q-45 43 -61 27 Q-70 21 -65 9 Z', 'accent', 'accent-soft');
    let strand = path(S, 'M-129 3 Q-104 -5 -80 1 T-24 2 T37 1 T91 3 Q108 8 130 -1', 'ink', 'none', 3);
    for (let i = -125; i < 130; i += 7) strand += path(S, `M${i} 3 l2 5`, 'ink', 'none', 1);
    return large + folds + small + strand + label(S, -29, -29, '50S') + label(S, -27, 25, '30S');
  }
  function membrane(S, y, gap, lps = false) {
    let art = '';
    for (let i = 0; i < 21; i++) {
      const offset = (i - 10) * 15;
      const dx = Math.sign(offset || 1) * gap * Math.max(0, 1 - Math.abs(offset) / 80);
      const x = 170 + offset + dx;
      if (i === 10 && gap > 10) continue;
      for (const face of [1, -1]) {
        const tails = path(S, 'M-2 3 l-2 8 3 5 -1 4 M2 3 l3 7 -2 6 2 4', 'basic', 'none', 1.8);
        art += `<g transform="translate(${x} ${y + (face === 1 ? 0 : 42)}) scale(1 ${face})">${tails}${S.daire(0, 0, 5, { renk: 'basic', dolgu: 'basic-soft' })}</g>`;
      }
      if (lps && i % 3 === 1) art += at(x, y - 4, path(S, 'M0 0 l-3 -8 6 -6 -5 -7 5 -7 M1 -14 l7 -2', 'accent', 'none', 3));
    }
    return art;
  }
  VIZ.a23c_amino = el => scene(el, 'Ciclo que aumenta la entrada del aminoglucósido en la célula',
    ['Con aminoglucósido', 'Sin fármaco'], [
      'El fármaco que se une a 30S provoca lecturas erróneas. La proteína defectuosa daña la membrana y entra más fármaco en la célula. [[K3 s. 349]]',
      'Sin fármaco, el ribosoma lee el ARNm y la cadena proteica se alarga. [[K3 s. 349]]',
    ], (S, t, mode) => {
      const damage = mode ? 0 : progress(t, 3.1, 4.5);
      let art = membrane(S, 49, damage * 22) + at(114, 176, ribosome(S), .73);
      const peptide = path(S, 'M0 0 q-7 -10 0 -14 t4 -13 q7 -6 10 0 t10 0', mode ? 'basic' : 'crit', 'none', 4);
      art += at(114 + 38 * damage, 133 - 50 * damage, peptide, .65 + .35 * progress(t, 1, 3));
      if (!mode) {
        art += at(135, 193, ligand(S), .76);
        for (let i = 0; i < 3; i++) {
          const flow = progress(t, 4 + i * .5, 5.8 + i * .45);
          art += at(170 + i * 14 * (1 - flow) + (i - 1) * 14 * flow * flow, 30 - 7 * i + 101 * flow, ligand(S), .55);
        }
      }
      return art + label(S, 17, 25, 'Extracelular', 'start') + label(S, 324, 112, 'Citoplasma', 'end')
        + label(S, 324, 158, mode ? 'Proteína' : 'Proteína defectuosa', 'end')
        + path(S, `M233 151 L${135 + 38 * damage} ${115 - 50 * damage}`, mode ? 'basic' : 'crit', 'none', 1);
    });

  VIZ.a23c_protein = el => scene(el, 'Dos puntos de detención distintos en el ribosoma',
    ['Tetraciclina', 'Cloranfenicol'], [
      'La tetraciclina se une a 30S. El complejo ARNt–aminoácido no puede unirse al ribosoma. [[K3 s. 351]]',
      'El cloranfenicol se une a 50S. No puede formarse el enlace peptídico entre el nuevo aminoácido y la cadena en crecimiento. [[K3 s. 351]]',
    ], (S, t, mode) => {
      const approach = progress(t, 0, 3.5);
      const x = 242 - approach * (mode ? 78 : 36);
      const y = 78 + approach * (mode ? 49 : 31);
      let art = at(145, 150, ribosome(S));
      const trna = path(S, 'M-9 -27 h9 v25 h22 v10 H-8 Q-15 6 -13 -3 Z', 'warn', 'warn-soft', 2.5);
      art += at(x, y, trna + S.daire(-5, -33, 6, { renk: 'warn', dolgu: 'warn-soft' }));
      art += at(mode ? 146 : 180, mode ? 126 : 164, ligand(S));
      art += path(S, 'M135 112 q-8 -8 -3 -17 t-6 -17 q-8 -3 -7 -13', 'basic', 'none', 4);
      return art + label(S, 321, 25, 'Aminoacil-ARNt', 'end')
        + path(S, `M282 32 L${x + 8} ${y - 15}`, 'muted', 'none', 1)
        + label(S, 19, 52, 'Péptido', 'start') + path(S, 'M60 50 L111 63', 'basic', 'none', 1)
        + label(S, 286, 185, 'ARNm') + path(S, 'M278 169 l-9 -14', 'muted', 'none', 1)
        + label(S, 146, 219, mode ? 'Sin enlace peptídico' : 'El ARNt no se une');
    });

  VIZ.a23c_membran = el => scene(el, 'Integridad de la membrana y separación de cargas eléctricas',
    ['Polimixina', 'Daptomicina'], [
      'La polimixina se une al LPS y a los fosfolípidos de la membrana externa de la bacteria gramnegativa y altera su integridad. [[K3 s. 354]]',
      'La daptomicina se une a componentes de la membrana celular de la bacteria sensible. La diferencia de potencial entre las dos caras de la membrana disminuye con rapidez. [[K3 s. 355]]',
    ], (S, t, mode) => {
      const dock = progress(t, 0, 2.6), change = progress(t, 2.6, 4.7);
      let art = membrane(S, 112, mode ? 0 : change * 20, !mode);
      const drug = path(S, 'M-15 -4 Q-19 -14 -8 -15 Q-4 -22 5 -15 Q18 -15 18 -6 Q24 2 15 10 Q10 18 1 13 Q-11 18 -15 7 Z M-8 -4 Q-5 -11 2 -8 Q11 -9 11 -2 Q14 6 5 8 Q-5 10 -8 4 Z', 'clin', 'clin-soft')
        + path(S, 'M4 13 l5 8 -4 8 6 6', 'clin', 'none', 3);
      art += at(169, 48 + dock * 54, drug);
      if (mode) {
        for (const sign of [1, -1]) {
          art += `<g opacity="${1 - change}">`;
          for (const x of [39, 68, 95, 237, 265, 295]) art += S.t(x, sign > 0 ? 93 : 182, sign > 0 ? '+' : '−', { c: 'b', renk: 'accent' });
          art += '</g>';
        }
      } else art += label(S, 42, 64, 'LPS') + path(S, 'M41 68 l-6 12', 'accent', 'none', 1);
      return art + label(S, 322, 31, mode ? 'Daptomicina' : 'Polimixina', 'end')
        + path(S, `M244 35 L193 ${48 + dock * 54}`, 'clin', 'none', 1)
        + label(S, 170, 216, mode ? 'Membrana celular · G+' : 'Membrana externa · G−');
    });

  // Bağlanma cebi: substrat ve inhibitör aynı açıklığa yönelir.
  function enzyme(S, x, y) {
    return at(x, y, path(S, 'M-28 -21 Q-26 -34 -11 -30 Q-4 -37 8 -30 Q20 -32 24 -18 L11 -16 Q1 -16 2 -6 Q2 3 14 1 L29 -2 Q37 14 23 22 Q20 35 3 30 Q-11 36 -21 24 Q-36 22 -31 7 Q-40 -7 -28 -21 Z', 'basic', 'basic-soft')
      + path(S, 'M-22 -11 Q-19 -21 -8 -21 M-18 15 Q-8 23 0 19', 'basic', 'none', 1.4));
  }
  VIZ.a23c_nukleik = el => scene(el, 'Dos dianas sucesivas en la vía del folato',
    ['Sulfametoxazol', 'Trimetoprima'], [
      'El sulfametoxazol compite con el PABA. Se inhibe la síntesis de ácido fólico. [[K3 s. 356–357]]',
      'La trimetoprima inhibe de forma reversible la dihidrofolato reductasa. Disminuye la formación de tetrahidrofolato. [[K3 s. 356–357]]',
    ], (S, t, mode) => {
      const x = mode ? 216 : 77, dock = progress(t, 0, 3);
      let art = enzyme(S, 77, 117) + enzyme(S, 216, 117);
      for (const start of [113, 253]) {
        art += S.ok([ [start, 120], [start + 40, 120] ], { renk: 'muted' });
      }
      const block = mode ? 265 : 125;
      art += `<g opacity="${dock}">${path(S, `M${block} 110 v20`, 'crit', 'none', 4)}</g>`;
      art += at(x + 22 + 21 * (1 - dock), 109 - 45 * (1 - dock), ligand(S), .92);
      art += label(S, x + 20, 37, mode ? 'Trimetoprima' : 'Sulfametoxazol')
        + path(S, `M${x + 23} 44 l${14 * (1 - dock)} ${14 + 42 * dock}`, 'clin', 'none', 1);
      art += label(S, 78, 174, 'Uso de PABA') + label(S, 222, 174, 'Dihidrofolato')
        + label(S, 222, 192, 'reductasa');
      art += label(S, 331, 125, 'THF', 'end');
      return art + label(S, 170, 222, 'THF · Tetrahidrofolato');
    });

  function helix(S, start, end) {
    const y = (x, sign) => 143 + sign * 14 * Math.sin((x - 18) * Math.PI / 37);
    let art = '';
    for (let x = start + 4; x < end; x += 6) art += path(S, `M${x} ${y(x, 1)} L${x} ${y(x, -1)}`, 'muted', 'none', 1.8);
    for (const sign of [1, -1]) {
      let d = '';
      for (let x = start; x <= end; x += 2) d += `${x === start ? 'M' : 'L'}${x} ${y(x, sign)} `;
      art += path(S, d, sign > 0 ? 'basic' : 'accent', 'none', 3.5);
    }
    return art;
  }
  VIZ.a23c_diger = el => scene(el, 'Reducción del metronidazol y daño al ADN',
    ['Con reducción', 'Sin reducción'], [
      'En el anaerobio estricto, el metronidazol capta electrones. Los productos citotóxicos y los radicales libres resultantes provocan la rotura de la cadena de ADN. [[K3 s. 358]]',
      'Si no se produce la reducción, por esta vía no se forman radicales que dañen el ADN. [[K3 s. 358]]',
    ], (S, t, mode) => {
      const activated = mode ? 0 : progress(t, 1, 2.5);
      const split = mode ? 0 : progress(t, 3.8, 5.2);
      let art = at(181, 70, ligand(S), 1.2);
      art += label(S, 181, 37, 'Metronidazol') + label(S, 51, 95, 'Electrón');
      art += S.t(59 + 97 * activated, 73, 'e⁻', { renk: 'accent', c: 'b' });
      if (activated) {
        for (const dx of [-12, 3, 17]) {
          const u = progress(t, 2.4, 3.9);
          art += at(181 + dx * u, 82 + 47 * u, path(S, 'M-3 -4 L0 -1 l4 -2 -2 4 2 3 -4 -1 -3 2 1 -5 Z', 'crit', 'crit-soft', 1), activated);
        }
      }
      art += helix(S, 18, 182 - Math.round(split * 7)) + at(split * 5, split * 5, helix(S, 182 + Math.round(split * 7), 316));
      return art + label(S, 27, 189, 'DNA', 'start') + path(S, 'M50 174 l10 -18', 'muted', 'none', 1)
        + (split ? label(S, 205, 193, 'Rotura de cadena') + path(S, 'M198 176 l-12 -22', 'crit', 'none', 1) : '');
    });
})();
