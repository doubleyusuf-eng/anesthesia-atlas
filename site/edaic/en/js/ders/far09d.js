(function () {
  'use strict';
  const VIZ = window.VIZ;
  const secim = (ad, adlar) => ({id: 'secim', ad, liste: adlar.map(ad => ({d: ad, ad}))});
  const ortada = {a: 'middle', c: 'b k'};
  const sayi = n => n.toLocaleString('en-GB', {maximumFractionDigits: 5});

  // Yatay konum yalnız yönü gösterir; kaynakta maruziyete göre sayısal MAK farkı yoktur.
  function esik(madde, kronik) {
    const saga = (madde === 'Amphetamine') !== kronik;
    return saga ? 0.67 : 0.33;
  }
  const fazlar = [
    {ad: 'Acute', renk: 'clin', kronik: false},
    {ad: 'Chronic', renk: 'accent', kronik: true}
  ];
  VIZ.a09d_mak = el => SEKIL.grafik(el, {
    baslik: 'Threshold for no response in fifty per cent of subjects after acute or chronic exposure',
    vb: [630, 270], vbDar: [390, 270],
    x: {min: 0, max: 1, ad: 'Alveolar partial pressure →'},
    y: {min: 0, max: 100, ad: 'Subjects with no response to incision (%)', adimlar: [50]},
    secenek: secim('Exposure', ['Opioid', 'Alcohol', 'Amphetamine']),
    egriler: fazlar.map(faz => ({
      renk: faz.renk, kesik: faz.kronik,
      f: (x, p) => 100 / (1 + Math.exp(-13 * (x - esik(p.secim, faz.kronik))))
    })),
    ek: (S, p, X, Y) => fazlar.map(faz => {
      const x = X(esik(p.secim, faz.kronik));
      return S.cizgi([ [x, Y(50)], [x, Y(0)] ], {renk: faz.renk, kesik: true, w: 1})
        + S.daire(x, Y(50), 5, {dolgu: faz.renk, renk: 'paper'})
        + S.t(x, Y(0) + 18, faz.ad, {...ortada, renk: faz.renk});
    }).join(''),
    okuma: p => p.secim === 'Amphetamine'
      ? 'Acute amphetamine use raises the partial pressure needed to prevent a response in 50% of subjects. Chronic use lowers it. [[K3 s. 119–120]]'
      : p.secim + ' use lowers the partial pressure needed to prevent a response in 50% of subjects when use is acute and raises it when use is chronic. [[K3 s. 119–120]]'
  });

  const gazlar = {
    'Desflurane': 2540, 'Isoflurane': 510, 'Nitrous oxide': 298, 'Sevoflurane': 130
  };
  VIZ.a09d_cevre = el => SEKIL.grafik(el, {
    baslik: 'Mass of gas released and its hundred-year CO₂ equivalent',
    vb: [640, 302], vbDar: [390, 290],
    x: {min: 0, max: 1, ad: 'Gas released (kg)', adimlar: [0, 0.5, 1]},
    y: {min: 0, max: 2800, ad: 'CO₂ equivalent (kg)', adimlar: [510, 2540]},
    secenek: secim('Agent', Object.keys(gazlar)),
    param: [{id: 'kutle', ad: 'Mass released', min: 0, max: 1, adim: 0.01, deger: 1, birim: 'kg'}],
    egriler: [{renk: 'accent', f: (x, p) => x * gazlar[p.secim]}],
    noktalar: p => [{x: p.kutle, y: p.kutle * gazlar[p.secim]}],
    ek: (S, p, X, Y) => {
      const sonuc = p.kutle * gazlar[p.secim];
      return S.cizgi([ [X(p.kutle), Y(0)], [X(p.kutle), Y(sonuc)] ], {renk: 'muted', kesik: true, w: 1})
        + S.t(X(0.04), Y(2450), p.secim + ' · GWP₁₀₀ ' + sayi(gazlar[p.secim]), {c: 'b k'});
    },
    okuma: p => sayi(p.kutle) + ' kg × ' + sayi(gazlar[p.secim]) + ' = <b>' + sayi(p.kutle * gazlar[p.secim])
      + ' kg CO₂ equivalent</b> (100 years). [[K3 s. 120–121]]'
  });

  // Katsayılar yalnız çizim geometrisidir; zaman kalibrasyonu veya sayısal kinetik tahmini değildir.
  const egriGruplari = [
    {ad: 'N₂O', hiz: 6.8, renk: 'accent', kesik: true},
    {ad: 'Desflurane', hiz: 4.6, renk: 'clin'},
    {ad: 'N₂O', hiz: 3.65, renk: 'accent', kesik: true},
    {ad: 'Sevoflurane', hiz: 2.95, renk: 'basic'},
    {ad: 'Isoflurane', hiz: 2.05, renk: 'warn'},
    {ad: 'Halothane', hiz: 1.45, renk: 'crit'}
  ];
  const kinetikOran = (x, hiz) => 1 - Math.exp(-hiz * Math.pow(x, 0.76));
  VIZ.a09d_kinetik = el => SEKIL.grafik(el, {
    baslik: 'Rise of the FA/FI ratio over time for inhalational agents',
    vb: [640, 300], vbDar: [390, 300],
    x: {min: 0, max: 1.4, ad: 'Time →'}, y: {min: 0, max: 1.06, ad: 'FA / FI', adimlar: [0.5, 1]},
    secenek: secim('Comparison', ['All', 'Volatile agents', 'N₂O', 'FRC']),
    ek: (S, p, X, Y) => {
      const frcEgrileri = [
        {ad: 'Small FRC', hiz: 4.6, renk: 'clin'},
        {ad: 'Large FRC', hiz: 1.45, renk: 'basic', kesik: true}
      ];
      const gorunen = p.secim === 'FRC' ? frcEgrileri : egriGruplari.filter(e => p.secim === 'All' || (p.secim === 'N₂O') === (e.ad === 'N₂O'));
      return gorunen.map((e, i) => {
        const noktalar = Array.from({length: 101}, (_, j) => [X(j / 100), Y(kinetikOran(j / 100, e.hiz))]);
        const son = noktalar[noktalar.length - 1];
        const etiketY = Y(1) + 4 + 25 * i;
        return S.cizgi(noktalar, {renk: e.renk, kesik: e.kesik, w: 2.8})
          + S.cizgi([son, [X(1.065), etiketY - 4]], {renk: e.renk, w: 1})
          + S.t(X(1.08), etiketY, e.ad, {c: 'b k', renk: e.renk});
      }).join('');
    },
    okuma: p => p.secim === 'FRC'
      ? 'The same agent is diluted less in a small FRC. Alveolar partial pressure rises faster than with a large FRC. [[K3 s. 122]]'
      : p.secim === 'N₂O'
      ? 'Both dashed curves belong to nitrous oxide. The book refers to Figure 9.9 for the explanation of the two curves; the details are in the nitrous oxide section. [[K3 s. 122]] [[K3 s. 123]]'
      : 'Among volatile agents, desflurane reaches the same alveolar/inspired concentration ratio first, followed by sevoflurane, isoflurane and halothane. [[K3 s. 122]]'
  });

  // Enzim kesitinde bağ ve atomlar aynı koordinat sisteminde hareket eder.
  const cep = 'M20 110 C18 80 44 54 75 60 C95 36 125 41 145 59 C157 46 170 54 178 70 '
    + 'C189 87 191 105 207 106 C220 106 225 91 234 83 C253 63 279 77 280 97 '
    + 'C310 106 311 137 293 151 C298 175 277 191 249 186 C233 207 206 201 188 191 '
    + 'C168 205 139 199 124 186 C97 202 72 188 66 172 C39 173 20 152 27 132 Q15 123 20 110 Z';
  VIZ.a09d_bag = el => SEKIL.sahne(el, {
    baslik: 'Metabolism of the carbon–halogen bond in the CYP2E1 pocket', vb: [540, 245], vbDar: [360, 246],
    secenek: secim('Bond', ['C–Cl', 'C–Br', 'C–F']), hareket: true, sure: 7,
    ciz: (S, t, p) => {
      const atom = p.secim.slice(2), ayrilir = atom !== 'F';
      const adim = S.clamp(t / 2, 0, 1);
      const ayrilma = ayrilir ? S.clamp((t - 3) / 1.8, 0, 1) : 0;
      const dx = (1 - adim) * 38, dy = (1 - adim) * -48;
      const cx = 193 + dx, cy = 84 + dy, hx = cx + 32 + 54 * ayrilma, hy = cy - 9 - 51 * ayrilma;
      let svg = '<path d="' + cep + '" fill="var(--c-basic-soft)" stroke="var(--c-basic)" stroke-width="2.6"/>';
      for (const d of [
        'M40 111 C38 90 57 75 78 80 S105 93 124 78 S152 64 162 79',
        'M46 142 C62 120 77 138 95 127 S116 97 139 104 S169 138 190 123',
        'M76 161 C98 182 127 149 143 153 S163 179 188 174',
        'M201 157 C227 158 220 127 244 117 S265 104 266 98',
        'M212 181 C248 192 239 148 267 145 Q281 144 283 133'
      ]) svg += '<path d="' + d + '" fill="none" stroke="var(--c-basic)" stroke-opacity=".32" stroke-width="6" stroke-linecap="round"/>';
      svg += S.t(109, 151, 'CYP2E1', {...ortada, renk: 'basic'})
        + S.cizgi([ [cx - 32, cy - 11], [cx - 16, cy + 1], [cx, cy] ], {renk: 'clin', w: 3});
      if (ayrilma < 0.08) svg += S.cizgi([ [cx, cy], [hx, hy] ], {renk: 'clin', w: 4});
      svg += S.daire(cx, cy, 12, {renk: 'clin', dolgu: 'clin-soft'})
        + S.t(cx, cy + 5, 'C', ortada)
        + S.daire(hx, hy, 16, {renk: 'accent', dolgu: 'accent-soft'})
        + S.t(hx, hy + 5, atom + (ayrilma > 0.08 ? '⁻' : ''), ortada);
      return '<g transform="translate(' + (S.w - 320) / 2 + ' 6)">' + svg + '</g>'
        + S.t(S.w / 2, 230, ayrilir ? 'Bond cleavage and ion release' : 'The C–F bond is mostly preserved', ortada);
    },
    metin: p => p.secim === 'C–F' ? 'The C–F bond is stable and is metabolised very little. [[K3 s. 123]]'
      : p.secim + ' bond cleavage releases a ' + (p.secim === 'C–Cl' ? 'chloride' : 'bromide') + ' ion. [[K3 s. 123]]'
  });
})();
