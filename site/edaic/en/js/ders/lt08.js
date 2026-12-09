(function () {
  'use strict';
  const VIZ = window.VIZ;
  const orta = { a: 'middle', c: 'b' };

  function karar(S, x, y, rx, ry, etiket) {
    return S.cizgi([ [x - rx, y], [x, y - ry], [x + rx, y], [x, y + ry], [x - rx, y] ],
      { renk: 'basic', dolgu: 'basic-soft' }) + S.t(x, y + (Array.isArray(etiket) ? -3 : 5), etiket, orta);
  }

  VIZ.lt08_tarama = (el) => SEKIL.adim(el, {
    baslik: 'Two search periods in selecting publications', vb: [640, 360], vbDar: [360, 360], oto: false,
    adimlar: [
      { ad: '2015–2020', ciz: S => secimAkisi(S, 2291, 173, 875),
        metin: 'In the April 2015–November 2020 search, 1243 of 2291 publications went forward for detailed review. [[L06 s. 3]]' },
      { ad: '2020–2022', ciz: S => secimAkisi(S, 979, 62, 392),
        metin: 'In the December 2020–February 2022 search, 525 of 979 publications went forward for detailed review. [[L06 s. 3]]' }
    ]
  });

  function secimAkisi(S, toplam, cocuk, ilgisiz) {
    const x = S.w * 0.34, yan = S.w * 0.78;
    let svg = S.t(x, 22, toplam + ' publications', orta);
    const dal = (y, soru, dislanan) => {
      return karar(S, x, y, 80, 31, soru)
        + S.ok([ [x + 80, y], [yan, y], [yan, y + 26] ], { renk: 'muted' })
        + S.t(yan, y - 8, 'No', { a: 'middle', c: 'm' })
        + S.t(yan, y + 47, dislanan, { a: 'middle' })
        + S.ok([ [x, y + 32], [x, y + 69] ], { renk: 'basic' })
        + S.t(x + 10, y + 56, 'Yes', { renk: 'basic' });
    };
    svg += S.ok([ [x, 29], [x, 46] ], { renk: 'basic' })
      + dal(78, 'Adult?', cocuk + ' paediatric')
      + S.t(x, 168, (toplam - cocuk) + ' publications', orta)
      + S.ok([ [x, 175], [x, 193] ], { renk: 'basic' })
      + dal(225, 'Relevant?', ilgisiz + ' not relevant')
      + S.kutu(x - 97, 297, 194, 48, { yazi: [String(toplam - cocuk - ilgisiz) + ' publications', 'Take forward for detailed review'], renk: 'accent', dolgu: 'accent-soft' });
    return svg;
  }

  VIZ.lt08_risk = (el) => SEKIL.cizim(el, {
    baslik: 'Sensory and functional needs in geriatric assessment',
    giris: 'At the interview, sensory loss and limitations in daily function are explored. Select a point to see which need to assess. [[L06 s. 5, 10]]',
    gorunumler: [
      { ad: 'Sensory loss', resim: '../img/literatur/08-duyu.webp', en: 1024, boy: 683, noktalar: [
        { x: 285, y: 258, ad: 'Vision', metin: 'Spectacles are a cue to ask about the patient\'s visual difficulty at the interview. [[L06 s. 5]]' },
        { x: 652, y: 266, ad: 'Hearing', metin: 'For patients who use hearing aids, assess hearing loss as part of the geriatric assessment. [[L06 s. 5]]' }
      ] },
      { ad: 'Functional capacity', resim: '../img/literatur/08-islev.webp', en: 1024, boy: 683, noktalar: [
        { x: 293, y: 385, ad: 'Needing support to stand up', metin: 'Rising from a chair is an example of daily function. At the interview the patient\'s functional capacity is assessed. [[L06 s. 10]]' },
        { x: 786, y: 195, ad: 'Clinical interview', metin: 'The patient\'s individual needs are addressed at the anaesthetic consultation. [[L06 s. 10]]' }
      ] }
    ]
  });

  const bakim = [
    ['Deeken 2022', .85, .70, 1.03], ['Guo 2016', .39, .20, .76],
    ['Hempenius 2013', .66, .33, 1.31], ['Marcantonio 2001', .65, .42, 1],
    ['Olotu 2022', .76, .51, 1.13], ['Partridge 2017', .44, .21, .90],
    ['Vidán 2005', .84, .63, 1.11], ['Wang 2020', .14, .05, .38]
  ];
  const eeg = [
    ['Zhou 2018', .54, .19, 1.58], ['Evered 2021', .58, .38, .88],
    ['Chan 2013', .58, .42, .81], ['Whitlock 2014', .60, .35, 1.02],
    ['Radtke 2013', .73, .54, .98], ['Tang 2020', .83, .41, 1.70],
    ['Wan 2021', .89, .34, 2.32], ['Wildes 2019', 1.18, .91, 1.53]
  ];

  // Her satırın güven aralığı logaritmik eksende gerçek uçlarına yerleşir.
  function orman(baslik, oran, gruplar) {
    const sayi = v => v.toFixed(2);
    const satirSayisi = Math.max(...gruplar.map(g => g.veri.length));
    const yukseklik = 94 + satirSayisi * 48;
    return {
      baslik, vb: [640, yukseklik], vbDar: [360, yukseklik],
      secenek: { id: 'grup', ad: 'Data shown', liste: gruplar.map((g, i) => ({ d: String(i), ad: g.ad })) },
      x: { min: Math.log(.04), max: Math.log(4), ad: oran + ' (logarithmic scale)' },
      y: { min: 0, max: 1, ad: '' },
      ek(S, p, X, Y) {
        const g = gruplar[p.grup], sol = X(Math.log(.04)), sag = X(Math.log(4));
        const x = v => X(Math.log(v));
        let svg = '';
        for (const v of [.05, .25, 1, 4]) {
          svg += S.cizgi([ [x(v), Y(1)], [x(v), Y(0)] ], { renk: v === 1 ? 'muted' : 'line', kesik: v === 1, w: 1 })
            + S.t(x(v), Y(0) + 18, String(v), { a: 'middle', c: 'k' });
        }
        g.veri.forEach(([ad, etki, alt, ust], i) => {
          const y = Y(1 - (i + .65) / g.veri.length);
          const toplu = ad === 'Pooled';
          svg += S.t(sol + 2, y - 13, ad, { c: 'b k' })
            + S.t(sag, y - 13, sayi(etki) + ' (' + sayi(alt) + '–' + sayi(ust) + ')', { a: 'end', c: 'k' });
          if (toplu) {
            svg += S.cizgi([ [x(alt), y], [x(etki), y - 6], [x(ust), y], [x(etki), y + 6], [x(alt), y] ], { renk: 'accent', dolgu: 'accent' });
          } else {
            svg += S.cizgi([ [x(alt), y], [x(ust), y] ], { renk: 'basic' })
              + S.kutu(x(etki) - 4, y - 4, 8, 8, { r: 0, dolgu: 'basic', renk: 'basic' });
            for (const uc of [alt, ust]) svg += S.cizgi([ [x(uc), y - 4], [x(uc), y + 4] ], { renk: 'basic' });
          }
        });
        return svg;
      },
      okuma: p => gruplar[p.grup].metin
    };
  }

  VIZ.lt08_profilaksi = (el) => SEKIL.grafik(el, orman('Benefits and harms of dexmedetomidine', 'OR', [
    { ad: 'Delirium', veri: [
      ['Non-cardiac', .55, .43, .70], ['Cardiac', .79, .42, 1.49], ['Mixed', .28, .08, .92], ['Pooled', .59, .45, .76]
    ], metin: 'POD odds ratios are shown for dexmedetomidine versus placebo. The values in parentheses are 95% confidence intervals. In cardiac surgery the interval includes 1. [[L06 s. 6]]' },
    { ad: 'Adverse effects', veri: [
      ['Bradycardia', 1.60, 1.30, 1.96], ['Hypotension', 1.23, 1.04, 1.45]
    ], metin: 'In the pooled analysis, the 95% confidence interval stayed above 1 for both adverse effects. If dexmedetomidine is considered, these are weighed together with the possible benefit. [[L06 s. 7–8]]' }
  ]));

  VIZ.lt08_bakim = (el) => SEKIL.grafik(el, orman('Multicomponent care and POD', 'RR', [
    { ad: 'All studies', veri: [...bakim, ['Pooled', .62, .41, .92]],
      metin: 'In eight studies, patients receiving the bundle had a lower POD risk than with usual care. Lines show the 95% confidence interval; the diamond shows the pooled result. [[L06 s. 11–12]]' },
    { ad: 'Individualised care', veri: [...bakim.filter(([ad]) => !['Guo 2016', 'Olotu 2022'].includes(ad)), ['Pooled', .60, .34, 1.09]],
      metin: 'In the six studies in which care was individualised by geriatric assessment, the pooled RR was 0.60. The 95% confidence interval included 1. [[L06 s. 11–12]]' }
  ]));

  VIZ.lt08_eeg = (el) => SEKIL.grafik(el, orman('EEG guidance and POD', 'OR', [
    { ad: 'Eight studies', veri: [...eeg, ['Pooled', .78, .60, 1.01]],
      metin: 'The guideline pooled eight studies that compared EEG guidance with usual care or compared different depths of anaesthesia. The lines show 95% confidence intervals. [[L06 s. 13–14]]' },
    { ad: 'Intervals that include 1', veri: [...eeg.filter(([, , alt, ust]) => alt <= 1 && ust >= 1), ['Pooled', .78, .60, 1.01]],
      metin: 'Although the pooled OR is 0.78, the upper limit of the 95% confidence interval is 1.01. A statistically significant reduction in the incidence of POD could not be shown. [[L06 s. 13–14]]' }
  ]));

  VIZ.lt08_tedavi = (el) => SEKIL.adim(el, {
    baslik: 'Benzodiazepine decision in delirium', vb: [640, 235], vbDar: [360, 235], oto: false,
    ortak(S, i) {
      const x = S.w / 2;
      let svg = karar(S, x, 54, 119, 44, ['Alcohol withdrawal', 'delirium?']);
      const sonlar = [ ['Give a benzodiazepine', 'as the first choice'], ['Routine benzodiazepine use', 'is not recommended'] ];
      sonlar.forEach((yazi, j) => {
        const merkez = S.w * (j ? .75 : .25), renk = j === i ? 'accent' : 'muted';
        svg += S.ok([ [x, 97], [x, 113], [merkez, 113], [merkez, 157] ], { renk })
          + S.t(merkez + 10, 142, j ? 'No' : 'Yes', { renk })
          + S.kutu(merkez - 86, 161, 172, 57, { yazi, renk, dolgu: j === i ? 'accent-soft' : 'paper', yc: 'k b' });
      });
      return svg;
    },
    adimlar: [
      { ad: 'Withdrawal present', metin: 'In alcohol withdrawal delirium, long-acting benzodiazepines are the first choice. [[L06 s. 16, 20]]' },
      { ad: 'No withdrawal', metin: 'Benzodiazepines are not recommended in routine POD treatment. Of the symptoms listed, anxiety alone is an indication for a short-acting benzodiazepine given in low-dose boluses. [[L06 s. 16, 20]]' }
    ]
  });
})();
