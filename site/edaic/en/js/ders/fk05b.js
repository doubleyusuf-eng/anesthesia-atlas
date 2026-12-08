(function () {
  'use strict';
  const VIZ = window.VIZ;
  const frame = { vb: [640, 260], vbDar: [360, 240] };
  const cycle = 2 * Math.PI;
  const choice = (ad, labels) => ({ id: 'mod', ad, liste: labels.map(ad => ({ ad, d: ad })) });
  const range = (id, ad, min, max, adim, deger) => ({ id, ad, min, max, adim, deger });
  const ratio = n => n.toLocaleString('en-GB', { maximumFractionDigits: 3 });

  VIZ.fk05b_hareket = el => SEKIL.grafik(el, {
    ...frame, baslik: 'Pendulum length and oscillation period',
    x: { min: 0, max: 4, ad: 'Time / initial period', adimlar: [0, 1, 2, 3, 4] },
    y: { min: -1, max: 1, ad: 'Displacement / amplitude', adimlar: [-1, 0, 1] },
    param: [range('L', 'Length / initial length', 1, 4, 1, 1)],
    egriler: [{ f: (x, p) => Math.sin(cycle * x / Math.sqrt(p.L)) }],
    okuma: p => 'The period is <b>' + ratio(Math.sqrt(p.L)) + '</b> times its initial value and the frequency is <b>' +
      ratio(1 / Math.sqrt(p.L)) + '</b> times its initial value. [[K6 s. 87]]',
  });

  VIZ.fk05b_sonum = el => SEKIL.grafik(el, {
    ...frame, baslik: 'Return to equilibrium from the same displacement',
    secenek: choice('Damping', ['Light', 'Critical', 'Heavy']),
    x: { min: 0, max: 12, adimlar: [], ad: 'Time →' },
    y: { min: -1, max: 1, adimlar: [0], ad: 'Displacement' },
    yatay: () => [{ y: 0 }],
    ek: (S, p, X, Y) => S.t(X(0) + 6, Y(0) + 18, 'Equilibrium', { c: 'k m' }),
    egriler: [{ f: (x, p) => {
      // Aynı başlangıç konumu ve sıfır başlangıç hızı için nitel karşılaştırma.
      if (p.mod === 'Critical') return (1 + x) * Math.exp(-x);
      if (p.mod === 'Heavy') return (4 * Math.exp(-x / 4) - 0.25 * Math.exp(-4 * x)) / 3.75;
      return Math.exp(-0.14 * x) * (Math.cos(x) + 0.14 * Math.sin(x));
    } }],
    okuma: p => ({
      'Light': 'The mass passes through equilibrium repeatedly, and each peak is smaller than the one before. [[K6 s. 88–89]]',
      'Critical': 'Critical damping is an important consideration in device design; light damping leads to overshoot, and heavy damping to a very slow return. [[K6 s. 88–89]]',
      'Heavy': 'The oscillation is suppressed, but the system takes a long time to return to equilibrium. [[K6 s. 88–89]]',
    })[p.mod],
  });

  VIZ.fk05b_transduser = el => SEKIL.cizim(el, {
    baslik: 'Arterial catheter and transducer diaphragm',
    giris: 'Find the parts that can start the oscillation and those that contribute to damping. [[K6 s. 89]]',
    gorunumler: [{ ad: 'Longitudinal section', resim: '../img/fizik/05b-transduser.webp', en: 1024, boy: 512,
      kirp: [0, 120, 1024, 300], noktalar: [
        { x: 320, y: 269, ad: 'Catheter', metin: 'Friction inside the catheter damps the oscillation. [[K6 s. 89]]' },
        { x: 822, y: 270, ad: 'Transducer diaphragm', metin: 'The diaphragm tends to oscillate; if there is too little or too much damping, the recorded waveform is distorted and the pressure measurement is inaccurate. [[K6 s. 89]]' },
      ] }],
  });

  VIZ.fk05b_tel = el => SEKIL.sahne(el, {
    baslik: 'Four modes of vibration of a string fixed at both ends', vb: [640, 300], vbDar: [360, 300],
    hareket: true, sure: 4,
    param: [range('n', 'Highlighted harmonic', 1, 4, 1, 1)],
    ciz: (S, t, { n }) => {
      const left = 53, right = S.w - 26;
      let svg = S.t(left, 20, 'Vibration between the fixed ends', { c: 'k m' });
      for (let mode = 1; mode <= 4; mode++) {
        const y = 60 + (mode - 1) * 66;
        const selected = mode === n;
        const points = phase => Array.from({ length: 97 }, (_, i) => [
          S.lerp(left, right, i / 96), y - 22 * Math.sin(mode * Math.PI * i / 96) * phase
        ]);
        const ink = selected ? 'accent' : 'muted';
        if (selected) {
          svg += S.cizgi([...points(1), ...points(-1).reverse()], { renk: 'none', dolgu: 'accent-soft' });
          svg += S.cizgi(points(1), { renk: ink, kesik: true, w: 1, soluk: true }) +
            S.cizgi(points(-1), { renk: ink, kesik: true, w: 1, soluk: true });
        }
        svg += S.t(left - 16, y + 5, mode === 1 ? 'f' : mode + 'f', { a: 'end', c: 'b', renk: ink });
        for (const x of [left, right]) {
          svg += S.kutu(x - 3, y - 10, 6, 20, { r: 1, dolgu: 'line', renk: 'muted' });
        }
        svg += S.cizgi([ [left, y], [right, y] ], { renk: 'line', kesik: true, w: 1 }) +
          S.cizgi(points(Math.cos(cycle * mode * t / 4)), { renk: ink, w: selected ? 3.5 : 2 });
        for (let j = 0; j <= mode; j++) {
          svg += S.daire(S.lerp(left, right, j / mode), y, selected ? 4 : 3,
            { renk: ink, dolgu: 'paper', w: 2 });
        }
      }
      return svg;
    },
    metin: ({ n }) => 'The frequency of the highlighted string is <b>' + (n === 1 ? 'f' : n + 'f') +
      '</b>. Including the two ends, <b>' + (n + 1) + ' nodes</b> stay in place throughout the vibration. [[K6 s. 89–90]]',
  });

  VIZ.fk05b_fourier = el => SEKIL.grafik(el, {
    ...frame, baslik: 'From components to waveform',
    x: { min: 0, max: 1, ad: 'One cardiac cycle', adimlar: [0, 1] },
    y: { min: -2, max: 2, ad: 'Relative amplitude', adimlar: [0] },
    param: [range('a', 'Relative amplitude of the second component', 0, 1, 0.1, 0.5)],
    egriler: [
      { f: x => Math.sin(cycle * x), renk: 'basic', kesik: true, w: 2 },
      { f: (x, p) => p.a * Math.sin(2 * cycle * x), renk: 'clin', kesik: true, w: 2 },
      { f: (x, p) => Math.sin(cycle * x) + p.a * Math.sin(2 * cycle * x) },
    ],
    okuma: p => p.a === 0 ? 'When the second component is zero, the sum coincides with the fundamental sine wave. [[K6 s. 90–91]]' :
      'The dashed lines show the fundamental and the second harmonic; the solid line shows their sum at each moment. [[K6 s. 90–91]]',
  });

  VIZ.fk05b_spektrum = el => SEKIL.grafik(el, {
    baslik: 'Line spectrum of arterial pressure', vb: [640, 280], vbDar: [360, 285],
    secenek: choice('Components shown', ['Heart and respiration', 'Heart']),
    x: { min: 0, max: 4.15, ad: 'Frequency (Hz)', adimlar: [0.15, 1.25, 2.5, 3.75] },
    y: { min: 0, max: 1.22, ad: 'Relative amplitude', adimlar: [] },
    ek: (S, p, X, Y) => {
      const peaks = [
        { hz: 1.25, height: 1, label: 'Heart', color: 'accent' },
        { hz: 2.5, height: 0.55, label: '2f', color: 'basic' },
        { hz: 3.75, height: 0.27, label: '3f', color: 'basic' },
      ];
      if (p.mod === 'Heart and respiration') peaks.push({ hz: 0.15, height: 0.18, label: 'Respiration', color: 'clin' });
      return peaks.map(({ hz, height, label, color }) =>
        S.cizgi([ [X(hz), Y(0)], [X(hz), Y(height)] ], { renk: color, w: 4 }) +
        S.daire(X(hz), Y(height), 4, { renk: color, dolgu: 'paper' }) +
        S.t(X(hz), Y(height) - 10, label, { a: hz < 1 ? 'start' : 'middle', c: 'b k', renk: color })
      ).join('');
    },
    okuma: p => '75 beats/min corresponds to a fundamental frequency of <b>1.25 Hz</b>. The harmonics are at 2.5 and 3.75 Hz. [[K6 s. 91]]' +
      (p.mod === 'Heart and respiration' ? ' Ventilation is identified by the <b>0.15 Hz</b> peak. [[K6 s. 91]]' : ''),
  });

  function ambulance(S, x, y, direction) {
    const wheel = dx => S.daire(dx, -3, 7, { dolgu: 'ink' }) + S.daire(dx, -3, 2.5, { dolgu: 'paper' });
    return `<g transform="translate(${x} ${y}) scale(${direction || 1} 1)">
      <path d="M-28 -5 V-27 Q-28 -31 -24 -31 H8 L19 -26 L27 -15 L32 -12 V-5 Z"
        fill="${S.renk('paper')}" stroke="${S.renk('ink')}" stroke-width="2"/>
      <path d="M8 -27 L17 -23 L22 -16 H8 Z" fill="${S.renk('basic-soft')}" stroke="${S.renk('basic')}"/>
      <path d="M-24 -11 H27" stroke="${S.renk('clin')}" stroke-width="3"/>
      <path d="M-16 -22 H-6 M-11 -27 V-17" stroke="${S.renk('clin')}" stroke-width="3"/>
      <rect x="-4" y="-36" width="8" height="5" rx="2" fill="${S.renk('accent')}"/>
      ${wheel(-17)}${wheel(18)}</g>`;
  }

  function listener(S, x, y, facing) {
    return `<g transform="translate(${x} ${y}) scale(${facing} 1)" fill="${S.renk('basic-soft')}"
      stroke="${S.renk('basic')}" stroke-linejoin="round" stroke-width="2">
      <path d="M-5 -21 Q-10 -25 -8 -32 Q-6 -39 1 -37 Q6 -36 6 -31 L9 -27 L6 -26 Q7 -21 2 -21 V-17 H-5 Z"/>
      <path d="M-5 -18 Q-12 -16 -12 -5 V0 H8 V-8 Q8 -16 2 -18 Z"/></g>`;
  }

  VIZ.fk05b_doppler = el => SEKIL.sahne(el, {
    baslik: 'Sound spreading from an ambulance siren', vb: [640, 235], vbDar: [360, 235],
    hareket: true, sure: 8,
    secenek: choice('Movement of the source', ['To the right', 'Stationary', 'To the left']),
    ciz: (S, t, p) => {
      const dir = p.mod === 'Stationary' ? 0 : p.mod === 'To the right' ? 1 : -1;
      const speed = S.w * 0.035, sound = S.w * 0.105, road = 143, sirenY = road - 41;
      const position = time => S.w / 2 + dir * speed * (time - 4);
      let svg = S.kutu(0, road, S.w, 12, { r: 0, renk: 'none', dolgu: 'line' });
      // Her cephe, sirenin yayım anındaki konumundan aynı hızla genişler.
      svg += '<g clip-path="url(#fk05b-ses-alani)"><defs><clipPath id="fk05b-ses-alani"><rect width="' +
        S.w + '" height="169"/></clipPath></defs>';
      for (let emission = Math.floor(t) - 10; emission <= t; emission++) {
        svg += S.daire(position(emission), sirenY, (t - emission) * sound,
          { dolgu: 'none', renk: 'basic', w: 1.4 });
      }
      svg += '</g>' + ambulance(S, position(t), road - 5, dir) +
        listener(S, 22, road, 1) + listener(S, S.w - 22, road, -1);
      const pitch = side => dir === 0 ? 'Same pitch' : dir === side ? 'High pitch' : 'Low pitch';
      return svg + S.t(13, 198, pitch(-1), { c: 'b' }) +
        S.t(S.w - 13, 198, pitch(1), { a: 'end', c: 'b' });
    },
    metin: p => p.mod === 'Stationary' ? 'When the siren is stationary, the wavefronts reach both listeners at the same rate. [[K6 s. 92]]' :
      'The wavefronts reach the listener the siren is approaching more often, and the listener it is moving away from less often. The speed of sound is the same. [[K6 s. 92]]',
  });

  VIZ.fk05b_isik = el => SEKIL.grafik(el, {
    ...frame, baslik: 'Power received per unit area as a function of distance',
    x: { min: 1, max: 4, ad: 'Relative distance (r/r₀)', adimlar: [1, 2, 3, 4] },
    y: { min: 0, max: 1, ad: 'Relative irradiance', adimlar: [0, 1] },
    param: [range('r', 'Distance / initial distance', 1, 4, 1, 2)],
    egriler: [{ f: r => 1 / (r * r) }],
    noktalar: p => [{ x: p.r, y: 1 / (p.r * p.r) }],
    okuma: p => 'At a distance of <b>' + p.r + 'r₀</b>, the same power spreads over <b>' + p.r ** 2 +
      '</b> times the original area, and the ratio of the new irradiance to its initial value is <b>1/' + p.r ** 2 + '</b> of its starting value. [[K6 s. 93]]',
  });
})();
