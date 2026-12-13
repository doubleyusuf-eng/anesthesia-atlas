(function () {
  'use strict';
  const VIZ = window.VIZ;
  const middle = { a: 'middle', c: 'b' };
  const choice = (ad, pairs) => ({
    id: 'view', ad, liste: pairs.map(([d, label]) => ({ d, ad: label }))
  });

  VIZ.lt04_tani = (el) => SEKIL.sahne(el, {
    baslik: 'Section through an alveolus and an adjacent capillary', vb: [540, 264], vbDar: [360, 264],
    hareket: true, sure: 8,
    secenek: choice('Barrier', [ ['odem', 'Increased permeability'], ['normal', 'Intact barrier'] ]),
    ciz(S, t, p) {
      const leak = p.view === 'odem';
      const sac = 'M141 26 L141 46 C139 62 85 61 66 103 C44 153 77 192 127 199 C163 207 215 196 234 165 C263 115 230 72 191 59 Q173 54 173 39 L173 26';
      const y = 155 + 3 * Math.sin(t * Math.PI / 2);
      let s = '<defs><clipPath id="lt04-air"><path d="' + sac + 'Z"/></clipPath></defs>';
      s += '<path d="' + sac + '" fill="var(--c-basic-soft)" stroke="var(--c-basic)" stroke-width="5"/>';
      if (leak) {
        s += '<path d="M48 ' + y + ' q30 -13 62 -3 t66 0 t76 -3 v64 H48Z" clip-path="url(#lt04-air)" fill="var(--accent)" opacity=".55"/>';
      }
      const vessel = 'M35 166 C69 238 214 257 267 160';
      s += '<path d="' + vessel + '" fill="none" stroke="var(--c-clin)" stroke-width="29"/><path d="' + vessel + '" fill="none" stroke="var(--c-clin-soft)" stroke-width="24"/>';
      for (let i = 0; i < 8; i++) {
        const u = (i / 8 + t / 8) % 1, v = 1 - u;
        const x = v ** 3 * 35 + 3*v*v*u*69 + 3*v*u*u*214 + u ** 3 * 267;
        const cy = v ** 3 * 166 + 3*v*v*u*238 + 3*v*u*u*257 + u ** 3 * 160;
        const angle = Math.atan2(v*v*72 + 2*v*u*19 - u*u*97, v*v*34 + 2*v*u*145 + u*u*53) * 180 / Math.PI;
        s += '<g transform="translate(' + x + ' ' + cy + ') rotate(' + angle + ')"><ellipse rx="9" ry="4.8" fill="var(--c-clin)"/><ellipse rx="4" ry="1.7" fill="var(--c-clin-soft)"/></g>';
      }
      if (leak) {
        for (const x of [115, 145, 175]) {
          s += S.akis([ [x, 219], [x + 3, 193], [x - 2, 169] ], t, { n: 3, r: 3, renk: 'accent', hiz: .25 });
        }
      }
      s += S.t(157, 112, 'Alveolus', middle) + S.t(157, 256, 'Capillary', middle);
      if (leak) s += S.t(209, 143, 'Oedema', { a: 'end', c: 'b' });
      return '<g transform="translate(' + (S.w - 310) / 2 + ' 0)">' + s + '</g>';
    },
    metin: p => p.view === 'odem'
      ? 'Increased alveolar-capillary permeability leads to inflammatory oedema. Fluid fills part of the airspace while blood continues to flow through the capillaries. [[L09 s. 2]]'
      : 'An intact alveolar-capillary barrier separates capillary blood from the aerated alveolar space. [[L09 s. 2]]'
  });

  VIZ.lt04_fenotip = (el) => SEKIL.cizim(el, {
    baslik: 'Distribution of opacities on axial chest slices',
    giris: 'Compare the distribution of light-coloured opacities at the same slice level. The images are drawings that illustrate the radiological subphenotypes. [[L09 s. 5]]',
    gorunumler: [{ ad: 'Axial slice', resim: '../img/literatur/04-tutulum.webp', en: 1024, boy: 512,
      noktalar: [
        { x: 137, y: 372, ad: 'Focal involvement', metin: 'In the left slice, the increased density is confined to the dorsal region. [[L09 s. 5]]' },
        { x: 908, y: 244, ad: 'Diffuse involvement', metin: 'In the right slice, the opacities are spread across different regions of both lungs. In the LIVE trial, misclassification of involvement affected the choice of ventilation strategy. [[L09 s. 5]]' }
      ] }]
  });

  VIZ.lt04_oksijen = (el) => SEKIL.cizim(el, {
    baslik: 'High-flow nasal oxygen interface',
    giris: 'Follow the path of the heated, humidified gas from the tubing to the nose. [[L09 s. 6]]',
    gorunumler: [{ ad: 'HFNO', resim: '../img/literatur/04-hfno.webp', en: 1024, boy: 683,
      noktalar: [
        { x: 418, y: 535, ad: 'Inspiratory tubing', metin: 'The system can deliver heated, humidified gas at up to 60 L/min. [[L09 s. 6]]' },
        { x: 696, y: 323, ad: 'Nasal cannula', metin: 'High flow can reduce anatomical dead space. The positive pressure generated depends on the flow and the breathing pattern. [[L09 s. 6]]' }
      ] }]
  });

  const trials = {
    'Villar': [5, 8, 9, 11], 'Brower': [5, 8, 10, 12],
    'ARDS Net': [4, 8, 12, 12], 'Orme': [4, 8, 10, 15]
  };
  function rangeLabel(lo, hi) { return lo === hi ? String(lo) : lo + '–' + hi; }
  VIZ.lt04_ventilasyon = (el) => SEKIL.grafik(el, {
    baslik: 'Tidal volume in the trial arms', vb: [600, 235], vbDar: [360, 245],
    secenek: choice('Trial', Object.keys(trials).map(name => [name, name])),
    x: { min: 3, max: 16, ad: 'Tidal volume (mL/kg PBW)', adimlar: [4, 6, 8, 10, 12, 15] },
    y: { min: 0, max: 3, ad: '', adimlar: [] },
    ek(S, p, X, Y) {
      const [a, b, c, d] = trials[p.view];
      function interval(lo, hi, row, color, name) {
        const y = Y(row);
        return S.cizgi([ [X(lo), y], [X(hi), y] ], { renk: color, w: 7 })
          + [lo, hi].map(x => S.daire(X(x), y, 5, { dolgu: color, renk: color })).join('')
          + S.t((X(lo) + X(hi)) / 2, y - 15, name + ' · ' + rangeLabel(lo, hi), middle);
      }
      return interval(a, b, 2, 'basic', 'Intervention') + interval(c, d, .8, 'clin', 'Control');
    },
    okuma(p) {
      const [a, b, c, d] = trials[p.view];
      return p.view + ' trial: the target tidal volume in the intervention arm was ' + rangeLabel(a, b) + ', and in the control arm ' + rangeLabel(c, d) + ' mL/kg predicted body weight. [[L09 s. 10]]';
    }
  });

  VIZ.lt04_manevra = (el) => SEKIL.grafik(el, {
    baslik: 'Duration of high pressure in the trials', vb: [610, 265], vbDar: [360, 275],
    secenek: choice('Trial', [ ['lovs', 'LOVS · brief'], ['kung', 'Kung · prolonged'] ]),
    x: { min: 0, max: 125, ad: 'Time (s)', adimlar: [0, 40, 60, 120] },
    y: { min: 0, max: 50, ad: 'Pressure (cmH₂O)', adimlar: [0, 20, 35, 40] },
    dikey: () => [{ x: 60, renk: 'muted' }],
    ek(S, p, X, Y) {
      const brief = p.view === 'lovs', end = brief ? 40 : 120, pressure = brief ? 40 : 35;
      const color = brief ? 'basic' : 'clin';
      return S.cizgi([ [X(0), Y(pressure)], [X(end), Y(pressure)] ], { renk: color, w: 5 })
        + S.daire(X(end), Y(pressure), 5, { dolgu: color, renk: color })
        + S.t(X(end / 2), Y(pressure) - 12, end + ' s', middle)
        + S.t(X(60) + 6, Y(9), '1 min', { c: 'k m' });
    },
    okuma: p => p.view === 'lovs'
      ? 'In LOVS, airway pressure was held at 40 cmH₂O for 40 seconds. The guideline gives a weak recommendation against routine use of brief manoeuvres. [[L09 s. 15]]'
      : 'In the Kung trial, PEEP was held at 35 cmH₂O for two minutes. The guideline gives a strong recommendation against prolonged high-pressure manoeuvres. [[L09 s. 14–15]]'
  });

  VIZ.lt04_pozisyon = (el) => SEKIL.cizim(el, {
    baslik: 'Awake prone positioning in a non-intubated patient',
    giris: 'In awake prone positioning, note the orientation of the chest relative to the bed and that the patient is awake. [[L09 s. 18]]',
    gorunumler: [{ ad: 'Awake prone', resim: '../img/literatur/04-pron.webp', en: 1024, boy: 525,
      noktalar: [
        { x: 136, y: 232, ad: 'Awake patient', metin: 'In non-intubated patients with COVID-19-related AHRF, there is a weak recommendation for awake prone positioning to reduce the risk of intubation. [[L09 s. 18]]' },
        { x: 345, y: 213, ad: 'Prone trunk', metin: 'The chest faces the bed. The recommendation for uninterrupted sessions of at least 16 hours applies to a different group of patients: those who are intubated. [[L09 s. 17–18]]' }
      ] }]
  });

  VIZ.lt04_ekstra = (el) => SEKIL.sahne(el, {
    baslik: 'Gas exchange in a cross-section of a membrane fibre', vb: [560, 260], vbDar: [360, 260],
    hareket: true, sure: 8,
    secenek: choice('Support', [ ['ecmo', 'VV-ECMO'], ['co2', 'ECCO₂R'] ]),
    ciz(S, t, p) {
      const w = S.w, left = 22, right = w - 22, mid = w / 2;
      // Boyuna kesit: ortada lifin gaz lümeni, iki yanında kan.
      let s = '<rect x="' + left + '" y="32" width="' + (w - 44) + '" height="196" rx="22" fill="var(--c-clin-soft)"/>';
      s += '<path d="M22 99 Q' + mid + ' 87 ' + right + ' 99 V164 Q' + mid + ' 152 22 164Z" fill="var(--c-basic-soft)" stroke="var(--c-basic)" stroke-width="3"/>';
      for (let i = 0; i < 8; i++) {
        const x = left + 18 + ((i / 8 + t / 8) % 1) * (w - 80);
        const y = i % 2 ? 199 : 58;
        s += '<g transform="translate(' + x + ' ' + y + ') rotate(-12)"><ellipse rx="12" ry="6" fill="var(--c-clin)"/><ellipse rx="6" ry="2.5" fill="var(--c-clin-soft)"/></g>';
      }
      s += S.t(mid, 22, 'Blood', middle) + S.t(mid, 251, 'Blood', middle)
        + S.t(mid, 137, 'Gas inside the fibre', middle);
      function diffusion(x, from, to, name, color) {
        const pts = [ [x, from], [x, to] ];
        return S.ok(pts, { renk: color }) + S.akis(pts, t, { n: 2, hiz: .5, r: 3.5, renk: color })
          + S.t(x + 10, from + 11, name, { c: 'b', renk: color });
      }
      s += diffusion(w * .28, 66, 121, 'CO₂', 'clin');
      if (p.view === 'ecmo') s += diffusion(w * .66, 143, 196, 'O₂', 'basic');
      return s;
    },
    metin: p => p.view === 'ecmo'
      ? 'Across the fibre wall, O₂ passes into the blood and CO₂ passes to the gas side. VV-ECMO oxygenates venous blood and removes carbon dioxide. [[L09 s. 19–20]]'
      : 'The aim of ECCO₂R is CO₂ removal. Typical blood flow is 200–1500 mL/min. There is a strong recommendation against its use outside randomised trials to reduce mortality in ARDS. [[L09 s. 25–26]]'
  });
})();
