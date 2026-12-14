/* Diyabet ve insülinler · K3 s. 389–392 */
(function () {
  'use strict';
  const VIZ = window.VIZ;
  const choice = (ad, labels) => ({
    id: 'mode', ad, liste: labels.map(label => ({ d: label, ad: label })),
  });
  const path = (S, d, stroke, fill = 'none', width = 2) =>
    `<path d="${d}" fill="${S.renk(fill)}" stroke="${S.renk(stroke)}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round"/>`;
  const label = (S, x, y, text, renk = 'ink') => S.t(x, y, text, { a: 'middle', c: 'b', renk });
  const group = (x, y, body) => `<g transform="translate(${x} ${y})">${body}</g>`;

  VIZ.a25a_dm = el => SEKIL.sahne(el, {
    baslik: 'Origen de la insulina, circulación y célula diana',
    vb: [640, 260], vbDar: [360, 260], hareket: true,
    secenek: choice('Estado metabólico', ['Tipo 1', 'Tipo 2', 'Respuesta fisiológica']),
    ciz(S, t, { mode }) {
      const lost = mode === 'Tipo 1', normal = mode === 'Respuesta fisiológica';
      const w = S.w, left = w * 0.25, right = w * 0.75;
      let svg = path(S, `M10 128 Q${w / 2} 123 ${w - 10} 128 V179 Q${w / 2} 174 10 179Z`, 'clin', 'clin-soft');
      // Damarın uzun ekseninde ince endotel tabakası ve yassı çekirdekler.
      for (let x = 21; x < w - 34; x += 64) {
        svg += group(x, 129, path(S, 'M0 0q8 -6 18 -1q-7 4 -18 1Z', 'clin', 'clin-soft', 1));
        svg += group(x + 9, 175, path(S, 'M0 0q10 -4 19 1q-9 4 -19 -1Z', 'clin', 'clin-soft', 1));
      }
      // Hücre zarı ve çekirdek; Tip 1'de kesintili hat yıkılmış hücrenin yerini gösterir.
      const cell = 'M-55 24 C-68 5 -52 -26 -27 -29 C-8 -42 25 -33 45 -20 Q70 1 50 25 C25 43 -32 46 -55 24Z';
      let beta = lost
        ? '<g stroke-dasharray="7 7">' + path(S, cell, 'muted') + '</g>' + path(S, 'M-41 -3q6 -7 13 -6l-3 12 -8 4Z M-7 -21q8 -4 14 1l-8 8Z M8 17l9 -10 11 7 -6 8Z M-17 17l8 2 -3 7Z', 'muted', 'chip', 1.4)
        : path(S, cell, 'basic', 'basic-soft') + S.daire(-18, -6, 12, { renk: 'basic', dolgu: 'paper' });
      if (!lost) {
        for (let k = 0; k < 6; k++) beta += S.daire(4 + (k % 3) * 10, 8 + Math.floor(k / 3) * 10, 3, { renk: 'basic', dolgu: 'basic' });
      }
      if (!lost) beta += path(S, 'M-39 -4q-1 19 19 21 M-44 -2q0 22 22 26 M-4 -18q12 -7 22 -2 M-3 -13q10 -6 20 -2', 'basic', 'none', 1.4);
      const target = path(S, cell, 'basic', 'basic-soft')
        + path(S, 'M9 -16c8 -10 25 -6 27 5s-8 18 -19 14S3 -8 9 -16Z', 'basic', 'paper')
        + S.daire(23, -11, 3, { renk: 'basic', dolgu: 'basic' })
        + path(S, 'M-38 -7q6 -11 15 -7t-2 12q-10 6 -13 -5Z M-33 -6l4 -5 1 5 4 -5 M-12 12q7 -7 14 -2t-4 10q-9 3 -10 -8Z M-8 13l4 -2 1 4 3 -3', 'basic', 'none', 1.4)
        + path(S, 'M29 11q11 -1 16 -11 M30 16q14 -2 20 -14', 'basic', 'none', 1.4);
      svg += group(left, 74, beta) + group(right, 74, target);
      svg += label(S, left, 23, lost ? 'Pérdida de células β' : 'Célula β') + label(S, right, 23, 'Célula diana');
      if (!lost) {
        const route = [ [left, 107], [left, 143], [right - 23, 143], [right - 23, 111] ];
        svg += S.akis(route, t, { renk: 'basic', n: 6, r: 4, hiz: 0.15 });
      }
      const count = normal ? 5 : 12;
      for (let k = 0; k < count; k++) {
        const x = 19 + ((k / count + t * 0.045) % 1) * (w - 38);
        svg += group(x, 159 + 5 * Math.sin(k), path(S, 'M-5 0l2.5 -4.5h5L5 0l-2.5 4.5h-5Z', 'clin', 'clin'));
      }
      if (!lost) {
        const uptake = [ [right + 15, 144], [right + 15, 90] ];
        svg += S.ok(uptake, { renk: 'clin', w: normal ? 4 : 1, kesik: !normal });
        const [gx, gy] = S.boyunca(uptake, (t * (normal ? 0.75 : 0.18)) % 1);
        svg += group(gx, gy, path(S, 'M-5 0l2.5 -4.5h5L5 0l-2.5 4.5h-5Z', 'clin', 'clin'));
      }
      return svg + label(S, w / 2, 203, normal ? 'Captación de glucosa sanguínea' : 'Hiperglucemia persistente', 'clin')
        + S.daire(w / 2 - 92, 237, 4, { renk: 'basic', dolgu: 'basic' }) + S.t(w / 2 - 80, 242, 'Insulina')
        + group(w / 2 + 15, 237, path(S, 'M-5 0l2.5 -4.5h5L5 0l-2.5 4.5h-5Z', 'clin', 'clin')) + S.t(w / 2 + 27, 242, 'Glucosa');
    },
    metin: ({ mode }) => ({
      'Tipo 1': 'La destrucción de las células β del islote conduce a un déficit absoluto de insulina y a hiperglucemia grave. [[K3 s. 389]]',
      'Tipo 2': 'Aunque la insulina llega a la célula diana, la respuesta del tejido está reducida. La hiperglucemia persiste junto con la resistencia a la insulina. [[K3 s. 389]]',
      'Respuesta fisiológica': 'La insulina liberada por la célula β aumenta la captación de glucosa de la sangre por el hígado y otros tejidos. [[K3 s. 389–390]]',
    })[mode],
  });

  VIZ.a25a_fizyoloji = el => SEKIL.sahne(el, {
    baslik: 'Procesamiento de la proinsulina y puentes disulfuro de la insulina madura',
    vb: [640, 280], vbDar: [360, 265], hareket: true, sure: 5, dongu: false,
    secenek: choice('Molécula', ['Ver conversión', 'Proinsulina', 'Insulina madura']),
    ciz(S, t, { mode }) {
      const u = mode === 'Proinsulina' ? 0 : mode === 'Insulina madura' ? 1 : S.clamp((t - 1) / 2, 0, 1);
      const cx = S.w / 2;
      // C peptidi, B zincirinin ucu ile A zincirinin başlangıcını birleştirir.
      const A = 'M-49 95 C-39 85 -41 67 -26 67 S-15 99 3 95 S30 75 52 89 S72 101 83 93';
      const B = 'M-52 147 C-39 138 -31 154 -12 149 S20 128 46 144 S75 151 92 135';
      const C = 'M-49 95 C-58 91 -65 79 -77 88 S-79 117 -91 118 S-105 136 -94 143 S-64 133 -52 147';
      let molecule = group(-36 * u, 9 * u, path(S, C, 'clin', 'none', 7));
      molecule += path(S, A, 'basic', 'none', 9) + path(S, B, 'accent', 'none', 9);
      const bridges = 'M-39 82L-12 84 M0 95L0 145 M52 89L52 146';
      molecule += '<g stroke-dasharray="2 5">' + path(S, bridges, 'ink', 'none', 3) + '</g>';
      molecule += label(S, -99 - 20 * u, 179 + 5 * u, 'Péptido C', 'clin')
        + label(S, 74, 65, 'Cadena A', 'basic') + label(S, 72, 178, 'Cadena B', 'accent');
      return label(S, cx, 29, u === 0 ? 'Proinsulina' : u < 1 ? 'Separación del péptido C' : 'Insulina madura y péptido C libre')
        + group(cx, 9, molecule)
        + group(cx - 80, 224, '<g stroke-dasharray="2 5">' + path(S, 'M0 0h29', 'ink', 'none', 3) + '</g>')
        + S.t(cx - 40, 229, 'Puente disulfuro');
    },
    metin: ({ mode }, t) => (mode === 'Proinsulina' || (mode === 'Ver conversión' && t <= 1))
      ? 'En la proinsulina, el péptido C une las cadenas A y B. [[K3 s. 389–390]]'
      : 'Se separa el péptido C. En la insulina madura se conservan dos puentes disulfuro entre A y B y uno dentro de la propia cadena A. [[K3 s. 389–390]]',
  });

  const profiles = {
    'Acción intermedia': { rows: [ [1, 2, '1–2 h'], [3, 12, '3–12 h'], [11, 24, '11–24 h'] ], note: 'La insulina de acción intermedia comienza a las 1–2 h, alcanza el pico a las 3–12 h y dura 11–24 h. [[K3 s. 391]]' },
    'Análogo rápido': { rows: [ [0, 0.25, '≤15 min'], null, [5, 5, '≤5 h'] ], note: 'El efecto de los análogos rápidos comienza en un máximo de 15 min y dura hasta 5 h. [[K3 s. 391]]' },
    'Humana soluble': { rows: [ [0.5, 0.5, '30 min'], null, null ], note: 'La insulina humana soluble empieza a actuar a los 30 min por vía SC. Para esta vía no se indican valores numéricos de pico ni de duración. [[K3 s. 391]]' },
    'Acción prolongada': { rows: [null, null, [36, 36, '≤36 h']], note: 'La insulina de acción prolongada comienza lentamente y dura hasta 36 h. En el estado estable, los picos y valles, si existen, son pequeños. [[K3 s. 392]]' },
  };
  VIZ.a25a_preparat = el => SEKIL.grafik(el, {
    baslik: 'Intervalos de inicio, pico y duración de las insulinas subcutáneas',
    vb: [640, 252], vbDar: [360, 252],
    secenek: choice('Preparado', Object.keys(profiles)),
    x: { min: 0, max: 36, ad: 'Tras la inyección subcutánea (h)', adimlar: [0, 12, 24, 36] },
    y: { min: 0, max: 3, ad: '', adimlar: [] },
    ek(S, { mode }, X, Y) {
      return profiles[mode].rows.map((range, i) => {
        const y = Y(2.38 - i), color = ['basic', 'clin', 'accent'][i];
        let row = S.t(X(0) + 4, y - 12, ['Inicio', 'Pico', 'Duración'][i], { c: 'b' });
        if (!range) return row + S.t(X(0) + 4, y + 9, 'Sin valor numérico', { c: 'k m' });
        const [lo, hi, display] = range;
        row += S.cizgi([ [X(lo), y + 5], [X(hi), y + 5] ], { renk: color, w: 6 });
        for (const value of new Set([lo, hi])) row += path(S, `M${X(value)} ${y}v10`, color);
        return row + S.t(X(36) - 2, y - 12, display, { a: 'end', c: 'b', renk: color });
      }).join('');
    },
    okuma: ({ mode }) => profiles[mode].note,
  });

  // Eşit hacimde aynı büyüklükteki simgeler derişim oranını gösterir.
  function vial(S, x, concentration) {
    let drawing = path(S, 'M-21 24v15q0 6 -12 12q-8 4 -8 14v79q0 8 9 8h64q9 0 9 -8V65q0 -10 -8 -14q-12 -6 -12 -12V24Z', 'muted', 'paper', 2.4)
      + path(S, 'M-38 78q20 -4 38 0t38 0v65q0 6 -6 6h-64q-6 0 -6 -6Z', 'clin', 'clin-soft')
      + path(S, 'M-25 15q0 -3 3 -3h44q3 0 3 3v13h-50Z', 'muted', 'chip')
      + path(S, 'M-24 23h48M-19 34h38', 'muted');
    const rows = 2 * concentration / 100;
    for (let i = 0; i < rows; i++) {
      for (let j = 0; j < 4; j++) {
        drawing += S.daire(-23 + 15 * j + (i % 2) * 2, 84 + (i + 0.5) * 58 / rows, 2.7, { renk: 'clin', dolgu: 'clin' });
      }
    }
    return group(x, 44, drawing);
  }
  VIZ.a25a_guvenlik = el => SEKIL.sahne(el, {
    baslik: 'Insulina estándar y de alta concentración en el mismo volumen',
    vb: [640, 250], vbDar: [360, 250],
    secenek: choice('Preparado comparado', ['200 unidades/mL', '300 unidades/mL']),
    ciz(S, t, { mode }) {
      const x = S.w * 0.27, other = S.w - x;
      return label(S, x, 30, 'Estándar británico') + label(S, other, 30, 'Concentrado')
        + vial(S, x, 100) + vial(S, other, parseInt(mode, 10))
        + label(S, x, 225, '100 unidades/mL') + label(S, other, 225, mode, 'clin');
    },
    metin: ({ mode }) => `En el mismo volumen, el preparado de ${mode} contiene ${mode.startsWith('200') ? 'iki' : 'tres'} veces la cantidad de insulina del preparado estándar de 100 unidades/mL. Por ello es importante la calibración de la jeringa. [[K3 s. 392]]`,
  });
})();
