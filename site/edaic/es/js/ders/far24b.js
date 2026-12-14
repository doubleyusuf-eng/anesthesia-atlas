/* K3, s. 376–380. Molekül yüzeyleri ve zincir uzunlukları şematiktir. */
(function () {
  'use strict';
  const VIZ = window.VIZ;
  const group = (x, y, svg) => `<g transform="translate(${x} ${y})">${svg}</g>`;
  const path = (S, d, stroke, fill = 'none', width = 2) =>
    `<path d="${d}" fill="${S.renk(fill)}" stroke="${S.renk(stroke)}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round"/>`;
  const label = (S, x, y, value, color = 'ink') => S.t(x, y, value, { a: 'middle', c: 'b', renk: color });
  const choice = (ad, items) => ({ id: 'mode', ad, liste: items.map(d => ({ d, ad: d })) });
  const progress = t => Math.min(1, Math.max(0, (t - 0.35) / 3.5));

  // Glikozidik bağlarla birleşen halkalar ve dışa uzanan sülfat yan grupları.
  function heparin(S, x, y, rings) {
    let svg = '';
    for (let i = 0; i < rings; i++) {
      const dy = Math.sin(i * 0.8) * 4;
      let unit = path(S, 'M-7 -2 L-3 -8 L5 -7 L9 0 L4 7 L-4 6 Z', 'clin', 'clin-soft');
      if (i + 1 < rings) unit += path(S, 'M8 1 l6 3 5 -4', 'clin');
      unit += path(S, i % 2 ? 'M4 7 l3 6 4 1' : 'M-3 -8 l-4 -5 -4 0', 'clin', 'none', 1.5);
      svg += group(i * 24, dy, unit);
    }
    return group(x, y, svg);
  }

  const surfaces = {
    at: ['basic', 'M-42 9 C-47 -6 -37 -19 -25 -18 C-20 -34 -4 -36 6 -25 Q17 -19 21 -23 C33 -28 39 -15 33 -6 Q26 2 38 9 C48 21 34 32 22 28 Q14 38 1 31 C-15 37 -22 27 -23 23 Q-40 28 -42 9Z',
      'M-32 6 Q-33 -8 -23 -8 Q-12 -7 -12 -17 M-15 19 Q-5 8 5 17 T25 18 M0 -15 Q13 -10 18 -15'],
    thrombin: ['accent', 'M-28 -6 Q-32 -23 -17 -25 Q-7 -33 3 -23 C19 -31 31 -16 25 -6 Q38 3 28 14 Q28 27 13 24 C0 33 -11 20 -17 18 Q-33 18 -27 6 L-19 1 Z',
      'M-17 -15 Q-8 -21 0 -13 T15 -13 M-9 10 Q1 2 10 12 L18 10'],
    xa: ['ok', 'M-29 -7 Q-34 -19 -18 -23 Q-7 -32 2 -20 L12 -24 Q28 -22 23 -9 C38 -6 36 9 23 13 Q20 28 8 21 Q-6 32 -15 19 Q-29 21 -28 9 L-19 2 Z',
      'M-20 -13 Q-11 -20 -5 -11 T10 -11 M-10 12 Q-2 6 5 12 T18 10'],
  };
  function protein(S, x, y, type) {
    const [color, outline, folds] = surfaces[type];
    return group(x, y, path(S, outline, color, color + '-soft') + path(S, folds, color, 'none', 1.6));
  }

  // Aynı ölçekte iki görünüm. Telefonda yukarıdan aşağıya okunur.
  function pair(S, first, second) {
    return S.dar
      ? group(20, 0, first) + S.cizgi([ [20, 171], [340, 171] ], { renk: 'line', w: 1 }) + group(20, 179, second)
      : group(5, 4, first) + S.cizgi([ [320, 14], [320, 165] ], { renk: 'line', w: 1 }) + group(335, 4, second);
  }
  const paired = { vb: [640, 179], vbDar: [360, 352], hareket: true, sure: 6 };

  function binding(S, heading, target, rings, approach, outcome) {
    const x = 215 - 56 * approach;
    return label(S, 150, 24, heading)
      + heparin(S, 46, 124, rings)
      + protein(S, 102, 95, 'at') + protein(S, x, 89 - 17 * (1 - approach), target)
      + label(S, 100, 55, 'AT-III', 'basic')
      + label(S, x + 12, 45, target === 'xa' ? 'Xa' : 'IIa', target === 'xa' ? 'ok' : 'accent')
      + label(S, 150, 157, outcome);
  }
  VIZ.a24b_ufh = el => SEKIL.sahne(el, {
    ...paired, baslik: 'Unión de la antitrombina y la trombina sobre la heparina',
    ciz: (S, t) => pair(S,
      binding(S, 'Antes de la unión', 'thrombin', 9, 0, 'Cadena larga de heparina'),
      binding(S, 'Se forma el complejo', 'thrombin', 9, progress(t), 'AT-III–trombina inactivo')),
    metin: () => 'La cadena larga de heparina facilita la unión de la antitrombina III y la trombina (IIa). El complejo inactivo se forma 1000 veces más rápido. [[K3 s. 376]]',
  });

  VIZ.a24b_lmwh = el => SEKIL.sahne(el, {
    ...paired, baslik: 'Inhibición del factor Xa y de la trombina por las cadenas de HNF y HBPM',
    secenek: choice('Diana', ['Factor Xa', 'Trombina']),
    ciz: (S, t, { mode }) => {
      const xa = mode === 'Factor Xa', target = xa ? 'xa' : 'thrombin', u = progress(t);
      return pair(S,
        binding(S, 'HNF', target, 9, u, xa ? 'Inhibición de Xa' : 'Complejo con trombina'),
        binding(S, 'HBPM', target, 4, xa ? u : u * 0.35, xa ? 'Predomina anti-Xa' : 'Menor formación del complejo'));
    },
    metin: ({ mode }) => mode === 'Factor Xa'
      ? 'Las cadenas cortas que resultan de la fragmentación de la heparina son más eficaces para inhibir el factor Xa a través de la antitrombina. [[K3 s. 377–378]]'
      : 'Las cadenas cortas no favorecen la formación del complejo antitrombina–trombina tanto como la HNF. [[K3 s. 378]]',
  });

  function protamine(S, x, y) {
    const ribbon = 'M-47 8 C-60 -9 -37 -24 -26 -13 S-30 17 -16 17 S-16 -17 1 -17 S0 13 17 14 S23 -14 37 -11 Q48 -10 49 -1';
    return group(x, y, path(S, ribbon, 'accent', 'none', 10) + path(S, ribbon, 'accent-soft', 'none', 5));
  }
  function charges(S, x, y, sign, color) {
    return [-35, 0, 35].map(offset => label(S, x + offset, y, sign, color)).join('');
  }
  VIZ.a24b_protamin = el => SEKIL.sahne(el, {
    ...paired, baslik: 'Unión de la protamina positiva y la heparina negativa',
    ciz: (S, t) => {
      const u = progress(t);
      function state(heading, fraction, foot) {
        const y = 65 + 42 * fraction;
        return label(S, 150, 24, heading) + heparin(S, 66, 118, 8)
          + charges(S, 150, 140, '−', 'clin') + protamine(S, 150, y)
          + charges(S, 150, y - 16, '+', 'accent') + label(S, 150, 162, foot);
      }
      return pair(S, state('Moléculas libres', 0, 'Protamina (+) · Heparina (−)'), state('Neutralización', 0.45 + 0.55 * u, u === 1 ? 'Complejo inactivo' : 'Cargas opuestas se acercan'));
    },
    metin: () => 'La protamina básica se une a la heparina aniónica. El sistema reticuloendotelial elimina el complejo inactivo resultante. [[K3 s. 378]]',
  });

  // K vitamini çekirdeği ve hidrofobik kuyruğu, döngünün iki redoks durumu.
  function vitamin(S, x, y, oxidized) {
    const color = oxidized ? 'accent' : 'basic';
    const core = 'M-33 -8 L-20 -15 -7 -8 -7 8 -20 15 -33 8 Z M-7 -8 L6 -15 19 -8 19 8 6 15 -7 8';
    const side = 'M19 8 l9 5 8 -5 7 4 M19 -8 l6 -7 M-29 -6 v12 M-20 -11 l8 5 M-20 11 l8 -5';
    const redox = oxidized
      ? 'M5 -15 v-7 M8 -15 v-7 M5 15 v7 M8 15 v7 M19 -8 l10 8 -10 8'
      : 'M6 -15 v-7 M6 15 v7 M16 -6 v12';
    const atom = (x, y, symbol) => `<text x="${x}" y="${y}" text-anchor="middle" font-size="11" font-weight="bold" fill="${S.renk(color)}" stroke="${S.renk('bg')}" stroke-width="2" paint-order="stroke">${symbol}</text>`;
    const oxygen = oxidized ? 'O' : 'OH';
    return group(x, y, path(S, core, color, color + '-soft') + path(S, side, color) + path(S, redox, color)
      + atom(6, -23, oxygen) + atom(6, 31, oxygen) + (oxidized ? atom(30, 4, 'O') : ''));
  }
  VIZ.a24b_varfarin = el => SEKIL.sahne(el, {
    vb: [640, 250], vbDar: [360, 260], hareket: true, sure: 6,
    baslik: 'Paso de reducción del ciclo de la vitamina K bloqueado por la warfarina',
    secenek: choice('En el hígado', ['Con warfarina', 'Sin warfarina']),
    ciz: (S, t, { mode }) => {
      const block = mode === 'Con warfarina', mid = S.w / 2, r = S.dar ? 104 : 151;
      const left = mid - r, right = mid + r;
      const arc = (top, u) => {
        const angle = Math.PI * (top ? 1 - u : u);
        return [mid + r * Math.cos(angle), 130 + (top ? -60 : 64) * Math.sin(angle)];
      };
      function route(top, end, color) {
        const points = Array.from({ length: 31 }, (_, i) => arc(top, 0.18 + (end - 0.18) * i / 30));
        return S.ok(points, { renk: color }) + S.akis(points, t, { renk: color, n: 2, hiz: 0.25, r: 4 });
      }
      return label(S, mid, 22, 'Precursores de II, VII, IX y X')
        + label(S, mid, 45, 'γ-karboksilasyon', 'basic')
        + route(true, 0.82, 'basic') + route(false, block ? 0.46 : 0.82, block ? 'accent' : 'basic')
        + vitamin(S, left, 131, false) + vitamin(S, right, 131, true)
        + label(S, left, 201, 'K reducida') + label(S, right, 201, 'Epóxido de K')
        + (block ? path(S, `M${mid} 184 v21`, 'crit', 'none', 5) : '')
        + label(S, mid, 220, 'VKORC1')
        + label(S, mid, 243, block ? 'La warfarina bloquea el reciclaje' : 'Se regenera la K reducida', block ? 'crit' : 'basic');
    },
    metin: ({ mode }) => mode === 'Con warfarina'
      ? 'La warfarina impide la regeneración de la vitamina K reducida. Como los factores circulantes no se ven afectados, el efecto completo puede retrasarse hasta 72 h. [[K3 s. 379–380]]'
      : 'Durante la γ-carboxilación de los precursores, la vitamina K reducida se oxida. La epóxido reductasa permite reutilizar la vitamina. [[K3 s. 379–380]]',
  });
})();
