(function () {
  'use strict';
  const VIZ = window.VIZ;
  const orta = { a: 'middle', c: 'b' };
  const secim = (ad, adlar) => ({ id: 'gorunum', ad, liste: adlar.map(ad => ({ d: ad, ad })) });
  const boyut = { vb: [640, 240], vbDar: [360, 240] };

  // Boyutsuz çizim koordinatları. Eksenlere klinik değer atanmaz.
  function grafik(S, etiket) {
    const X = u => 56 + u * (S.w - 82);
    const Y = v => 195 - v * 138;
    const eksen = S.ok([ [X(0), Y(0)], [X(1), Y(0)]], { renk: 'muted' })
      + S.ok([ [X(0), Y(0)], [X(0), 39]], { renk: 'muted' })
      + S.t(X(0), 24, etiket, { c: 'b' }) + S.t(X(1), 226, 'Time', { a: 'end' });
    function egri(fn, renk = 'accent', kesik = false, son = 1) {
      const noktalar = Array.from({ length: 91 }, (_, i) => {
        const u = i * son / 90;
        return [X(u), Y(fn(u))];
      });
      return S.cizgi(noktalar, { renk, kesik, w: kesik ? 2 : 3 });
    }
    return { X, Y, eksen, egri };
  }

  VIZ.a06b_bolus = el => SEKIL.sahne(el, {
    ...boyut, baslik: 'Post-bolus concentration, natural logarithm and initial tangent',
    secenek: secim('View', ['Time constant', 'Concentration', 'Natural logarithm']),
    ciz(S, t, { gorunum }) {
      const log = gorunum === 'Natural logarithm';
      const { X, Y, eksen, egri } = grafik(S, log ? 'ln C' : 'Plasma concentration');
      let svg = eksen + egri(log ? u => 1 - 0.91 * u : u => Math.exp(-3 * u))
        + S.t(X(0) - 6, Y(1) + 4, log ? 'ln C₀' : 'C₀', { a: 'end' });
      if (log) return svg + S.t(X(0.53), Y(0.64), 'Slope −k', { c: 'b' });
      if (gorunum === 'Time constant') {
        const x = X(1 / 3), y = Y(1 / Math.E);
        svg += S.cizgi([ [X(0), Y(1)], [x, Y(0)]], { renk: 'clin', kesik: true })
          + S.cizgi([ [X(0), y], [x, y], [x, Y(0)]], { renk: 'muted', kesik: true })
          + S.t(x + 10, y - 10, '%37', { c: 'b', renk: 'accent' })
          + S.daire(x, y, 4, { dolgu: 'accent' }) + S.t(x, 218, 'τ', orta)
          + S.t(X(0) - 5, y + 4, 'C₀/e', { a: 'end' });
      }
      return svg;
    },
    metin: ({ gorunum }) => ({
      'Concentration': 'Start at C₀, the concentration immediately after the bolus. The concentration falls rapidly at first, then progressively more slowly. [[K3 s. 57–60]]',
      'Natural logarithm': 'The time axis stays the same; when ln C is used on the vertical axis, the curve becomes a straight line. [[K3 s. 59–60]]',
      'Time constant': 'At the moment the initial tangent cuts the time axis, the real curve is still at the level C₀/e. [[K3 s. 61]]',
    })[gorunum],
  });

  const zaman = { min: 0, max: 1, ad: 'Time' };
  const boyGrafik = { vb: [640, 308], vbDar: [380, 310] };

  VIZ.a06b_infuzyon = el => SEKIL.grafik(el, {
    ...boyGrafik, baslik: 'Concentration fluctuation at the same mean drug input',
    x: zaman, y: { min: 0, max: 1.68, ad: 'Plasma concentration' },
    secenek: secim('Bolus interval', ['Infrequent boluses', 'Frequent boluses']),
    egriler: [{ f: x => -Math.expm1(-5 * x), renk: 'basic', w: 3 }],
    yatay: () => [{ y: 1, renk: 'muted' }],
    ek(S, { gorunum }, X, Y) {
      // Zaman ve konsantrasyon boyutsuz. Aralık kısalırken ortalama giriş sabit tutulur.
      const n = gorunum === 'Frequent boluses' ? 12 : 5;
      const aralik = 5 / n;
      const iz = [ [X(0), Y(0)] ];
      let kalan = 0;
      for (let i = 0; i < n; i++) {
        const tepe = kalan + aralik;
        for (let j = 0; j <= 20; j++) {
          kalan = tepe * Math.exp(-aralik * j / 20);
          iz.push([X((i + j / 20) / n), Y(kalan)]);
        }
      }
      return S.cizgi(iz, { renk: 'clin', w: 2 })
        + S.t(X(0) - 4, Y(1) + 5, 'Cₛₛ', { a: 'end', c: 'b k' })
        + S.t(X(0.97), Y(1.64), 'Intermittent boluses', { a: 'end', renk: 'clin', c: 'b k' })
        + S.t(X(0.97), Y(0.39), 'Constant infusion', { a: 'end', renk: 'basic', c: 'b k' });
    },
    okuma: ({ gorunum }) => (gorunum === 'Frequent boluses'
      ? 'In the plot the mean input stays the same. As the bolus interval shortens, the difference between peak and trough concentrations narrows.'
      : 'Each bolus raises the plasma level by a step. Between two doses the level falls exponentially.')
      + ' [[K3 s. 59–60]] The constant-infusion curve approaches the level Cₛₛ, where input and output are equal. [[K3 s. 60–61]]',
  });

  // Şeffaf karışım haznesinin menisküsü ve iç doku, kinetik hacmi simgeler.
  function hazne(S, x, y, r, h, renk) {
    const boya = S.renk(renk), ton = S.renk(renk + '-soft');
    const ust = '<ellipse rx="' + r + '" ry="8"';
    let cam = '<path d="M-' + r + ' 0v' + h + 'a' + r + ' 8 0 0 0 ' + (2*r) + ' 0V0" fill="' + S.renk('paper') + '" stroke="' + boya + '"/>';
    cam += '<path d="M-' + r + ' 18v' + (h-18) + 'a' + r + ' 8 0 0 0 ' + (2*r) + ' 0V18Z" fill="' + ton + '" stroke="' + boya + '"/>';
    cam += ust + ' cy="18" fill="' + ton + '" stroke="' + boya + '"/>' + ust + ' fill="none" stroke="' + boya + '"/>';
    for (let i = 0; i < 10; i++) {
      const dx = (((i * 7 + i*i) % 17) / 16 - 0.5) * r * 1.5;
      const dy = 28 + ((i * 3 % 10) / 10) * (h - 31);
      cam += S.daire(dx, dy, 2.3, { dolgu: renk, renk });
    }
    return '<g transform="translate(' + x + ' ' + y + ')">' + cam + '</g>';
  }

  function kanal(S, yol, renk, t, hiz, etkin = true) {
    return S.cizgi(yol, { renk: 'line', w: 11 }) + S.cizgi(yol, { renk: 'paper', w: 7 })
      + S.ok(yol, { renk: etkin ? renk : 'muted', w: 1.6 })
      + (etkin ? S.akis(yol, t, { renk, hiz, n: 3, r: 3.3 }) : '');
  }

  VIZ.a06b_gecis = el => SEKIL.sahne(el, {
    vb: [640, 250], vbDar: [380, 250], hareket: true,
    baslik: 'Drug transfer between two kinetic volumes and elimination from the central compartment',
    secenek: secim('Pathway followed', ['Distribution', 'Return', 'Elimination']),
    ciz(S, t, { gorunum }) {
      const a = S.w * 0.2, b = S.w - a, r = S.dar ? 34 : 49;
      const ortaX = S.w / 2;
      return hazne(S, a, 63, r, 83, 'basic') + hazne(S, b, 63, r, 83, 'clin')
        + S.t(a, 28, 'Central · V₁', orta) + S.t(b, 28, 'Periphery · V₂', orta)
        + kanal(S, [ [a+r, 94], [b-r, 94] ], 'accent', t, 0.26, gorunum === 'Distribution')
        + kanal(S, [ [b-r, 125], [a+r, 125] ], 'clin', t, 0.26, gorunum === 'Return')
        + kanal(S, [ [a, 155], [a, 206] ], 'accent', t, 0.31, gorunum === 'Elimination')
        + S.t(ortaX, 81, 'k₁₂ · X₁', orta) + S.t(ortaX, 152, 'k₂₁ · X₂', orta)
        + S.t(a+15, 189, 'k₁₀ · X₁', { c: 'b' }) + S.t(a, 237, 'Outside the body', orta);
    },
    metin: ({ gorunum }) => ({
      'Distribution': 'Drug moves from V₁ to V₂. This transfer contributes −k₁₂X₁ to the rate of change of the central amount and leaves the total amount of drug in the system unchanged. [[K3 s. 62–63]]',
      'Return': 'Drug in V₂ returns to V₁. The rate of increase of the central amount is given by k₂₁X₂. [[K3 s. 63]]',
      'Elimination': 'Drug leaves the system via the central compartment. The total amount of drug falls at a rate of k₁₀X₁. [[K3 s. 62–63]]',
    })[gorunum],
  });

  // Örnekleme penceresi ve katsayılar yalnız eğri biçimini belirler.
  const hizli = u => Math.log(0.72) - 8 * u;
  const terminal = u => Math.log(0.28) - 1.55 * u;
  const toplam = u => Math.log(Math.exp(hizli(u)) + Math.exp(terminal(u)));
  VIZ.a06b_faz = el => SEKIL.grafik(el, {
    ...boyGrafik, baslik: 'Total curve and intercepts of the components in bi-exponential decay',
    x: zaman, y: { min: -3.5, max: 0.55, ad: 'ln C' },
    secenek: secim('Component examined', ['Both components', 'Rapid phase', 'Terminal phase']),
    egriler: [
      { f: toplam, renk: 'accent', ad: 'ln C', adYer: 0.52 },
      { f: x => hizli(x) >= -3.5 ? hizli(x) : NaN, renk: 'clin', kesik: true, w: 2,
        goster: p => p.gorunum !== 'Terminal phase' },
      { f: terminal, renk: 'basic', kesik: true, w: 2, goster: p => p.gorunum !== 'Rapid phase' },
    ],
    ek(S, { gorunum }, X, Y) {
      const etiket = (v, ad, renk, ofset) => S.daire(X(0), Y(v), 3.5, { dolgu: renk, renk })
        + S.t(X(0)-5, Y(v)+ofset, ad, { a: 'end', c: 'k', renk });
      let s = etiket(0, 'ln C₀', 'accent', -4);
      if (gorunum !== 'Terminal phase') s += etiket(hizli(0), 'ln A', 'clin', 7)
        + S.t(X(0.23), Y(hizli(0.29)) + 20, '−α', { c: 'b', renk: 'clin' });
      if (gorunum !== 'Rapid phase') s += etiket(terminal(0), 'ln B', 'basic', 5)
        + S.t(X(0.75), Y(terminal(0.75)) + 23, '−β', { c: 'b', renk: 'basic' });
      return s;
    },
    okuma: ({ gorunum }) => ({
      'Both components': 'First the concentrations of the two components are added, then the logarithm is taken. The total curve starts at the point ln(A + B). [[K3 s. 63]]',
      'Rapid phase': 'The line of the rapid component starts at ln A. The steep slope (−α) shows the rapid early fall. [[K3 s. 62–64]]',
      'Terminal phase': 'The line of the terminal component starts at ln B. As the rapid component shrinks, the slope of the total curve approaches −β. [[K3 s. 62–64]]',
    })[gorunum],
  });

  VIZ.a06b_hedef = el => SEKIL.sahne(el, {
    vb: [640, 360], vbDar: [380, 370], hareket: true,
    baslik: 'The three kinetic volumes of propofol and blood–brain equilibration',
    secenek: secim('Relationship followed', ['Distribution', 'Effect site']),
    ciz(S, t, { gorunum }) {
      const m = S.w / 2, a = S.w * 0.15, b = S.w - a, r = S.dar ? 29 : 40;
      const dagilim = gorunum === 'Distribution';
      let s = S.t(m, 22, 'Infusion', orta)
        + kanal(S, [ [m, 32], [m, 62] ], 'basic', t, 0.4)
        + hazne(S, m, 72, r, 64, 'basic')
        + S.t(m, 167, 'V₁ · Central', orta)
        + hazne(S, a, 74, r, 62, 'clin') + hazne(S, b, 74, r, 62, 'clin')
        + S.t(a, 167, ['V₂ · Periphery', 'Rapid'], orta)
        + S.t(b, 167, ['V₃ · Periphery', 'Slow'], orta);
      for (const [x, yon, hiz] of [ [a, -1, 0.4], [b, 1, 0.12] ]) {
        const ic = m + yon*r, dis = x - yon*r;
        s += kanal(S, [ [ic, 101], [dis, 101] ], 'clin', t, hiz, dagilim)
          + kanal(S, [ [dis, 124], [ic, 124] ], 'clin', t, hiz, dagilim);
      }
      s += S.ok([ [m+r, 86], [m+r+16, 64], [b, 45] ], { renk: 'muted' })
        + S.t(b, 32, 'Elimination', orta);
      // Basamak biçiminde plazma değişimine hacimsiz etki bölgesinin yanıtı.
      const x0 = S.dar ? 52 : 76, sag = S.w - 25, taban = 320, ust = 227;
      const X = u => x0 + (sag-x0) * u;
      const Y = u => taban - (taban-ust) * u;
      const yanit = u => -Math.expm1(-4.5*u);
      const iz = Array.from({ length: 71 }, (_, i) => [X(i/70), Y(yanit(i/70))]);
      s += S.t(x0, 210, 'Blood–brain equilibration', { c: 'b' })
        + S.cizgi([ [x0-8, taban], [sag, taban] ], { renk: 'muted', w: 1 })
        + S.cizgi([ [x0-8, taban], [x0, taban], [x0, ust], [sag, ust] ], { renk: 'basic', w: 2, kesik: true })
        + S.cizgi(iz, { renk: 'clin', w: 3 })
        + S.t(sag, ust - 8, 'Plasma', { a: 'end', renk: 'basic', c: 'k b' })
        + S.t(X(0.48), Y(yanit(0.48))+25, 'Effect site · kₑ₀', { c: 'k b', renk: 'clin' })
        + S.t(x0-15, (taban+ust)/2, 'Concentration', { a: 'middle', c: 'k', r: -90 })
        + S.t(sag, taban+23, 'Time', { a: 'end', c: 'k' });
      if (!dagilim) {
        const u = (t % 6) / 6;
        s += S.cizgi([ [X(u), ust], [X(u), Y(yanit(u))] ], { renk: 'muted', kesik: true })
          + S.daire(X(u), ust, 4, { dolgu: 'basic' }) + S.daire(X(u), Y(yanit(u)), 5, { dolgu: 'clin' });
      }
      return s;
    },
    metin: ({ gorunum }) => gorunum === 'Distribution'
      ? 'Drug enters V₁ and is eliminated from it. Exchange with V₂ is faster than exchange with V₃. [[K3 s. 58]] [[K3 s. 64]]'
      : 'When the plasma concentration rises and then remains constant, the concentration at the effect site, which has no volume, approaches the same level after a lag. The vertical distance between the two markers is the concentration difference. [[K3 s. 65]] With plasma targeting, the plot tracks the central compartment concentration. With effect-site targeting, it tracks the effect-site concentration. [[K3 s. 64–65]]',
  });
})();
