(function () {
  'use strict';
  const VIZ = window.VIZ;
  const orta = { a: 'middle', c: 'b' };

  function karar(S, x, y, rx, ry, etiket) {
    return S.cizgi([ [x - rx, y], [x, y - ry], [x + rx, y], [x, y + ry], [x - rx, y] ],
      { renk: 'basic', dolgu: 'basic-soft' }) + S.t(x, y + (Array.isArray(etiket) ? -3 : 5), etiket, orta);
  }

  VIZ.lt08_tarama = (el) => SEKIL.adim(el, {
    baslik: 'Yayın seçiminde iki tarama dönemi', vb: [640, 360], vbDar: [360, 360], oto: false,
    adimlar: [
      { ad: '2015–2020', ciz: S => secimAkisi(S, 2291, 173, 875),
        metin: 'Nisan 2015–Kasım 2020 taramasında 2291 yayının 1243’ü ayrıntılı incelemeye kaldı. [[L06 s. 3]]' },
      { ad: '2020–2022', ciz: S => secimAkisi(S, 979, 62, 392),
        metin: 'Aralık 2020–Şubat 2022 taramasında 979 yayının 525’i ayrıntılı incelemeye kaldı. [[L06 s. 3]]' }
    ]
  });

  function secimAkisi(S, toplam, cocuk, ilgisiz) {
    const x = S.w * 0.34, yan = S.w * 0.78;
    let svg = S.t(x, 22, toplam + ' yayın', orta);
    const dal = (y, soru, dislanan) => {
      return karar(S, x, y, 80, 31, soru)
        + S.ok([ [x + 80, y], [yan, y], [yan, y + 26] ], { renk: 'muted' })
        + S.t(yan, y - 8, 'Hayır', { a: 'middle', c: 'm' })
        + S.t(yan, y + 47, dislanan, { a: 'middle' })
        + S.ok([ [x, y + 32], [x, y + 69] ], { renk: 'basic' })
        + S.t(x + 10, y + 56, 'Evet', { renk: 'basic' });
    };
    svg += S.ok([ [x, 29], [x, 46] ], { renk: 'basic' })
      + dal(78, 'Erişkin mi?', cocuk + ' pediatrik')
      + S.t(x, 168, (toplam - cocuk) + ' yayın', orta)
      + S.ok([ [x, 175], [x, 193] ], { renk: 'basic' })
      + dal(225, 'İlgili mi?', ilgisiz + ' ilgisiz')
      + S.kutu(x - 97, 297, 194, 48, { yazi: [String(toplam - cocuk - ilgisiz) + ' yayın', 'Ayrıntılı incelemeye al'], renk: 'accent', dolgu: 'accent-soft' });
    return svg;
  }

  VIZ.lt08_risk = (el) => SEKIL.cizim(el, {
    baslik: 'Geriyatrik değerlendirmede duyusal ve işlevsel gereksinimler',
    giris: 'Görüşmede duyusal kayıp ve günlük işlevlerdeki kısıtlılık araştırılır. Bir noktayı seçerek hangi gereksinimi değerlendireceğinizi görün. [[L06 s. 5, 10]]',
    gorunumler: [
      { ad: 'Duyusal kayıp', resim: 'img/literatur/08-duyu.webp', en: 1024, boy: 683, noktalar: [
        { x: 285, y: 258, ad: 'Görme', metin: 'Gözlük, hastanın görme güçlüğünü görüşmede sorgulamak için bir ipucudur. [[L06 s. 5]]' },
        { x: 652, y: 266, ad: 'İşitme', metin: 'İşitme cihazı kullanan hastada işitme kaybı geriyatrik değerlendirmenin bir parçasıdır. [[L06 s. 5]]' }
      ] },
      { ad: 'İşlevsel kapasite', resim: 'img/literatur/08-islev.webp', en: 1024, boy: 683, noktalar: [
        { x: 293, y: 385, ad: 'Kalkarken destek alma', metin: 'Sandalyeden kalkma günlük işlevlere bir örnektir. Görüşmede hastanın işlevsel kapasitesi değerlendirilir. [[L06 s. 10]]' },
        { x: 786, y: 195, ad: 'Klinik görüşme', metin: 'Hastanın bireysel gereksinimleri anestezi konsültasyonunda ele alınır. [[L06 s. 10]]' }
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
    const sayi = v => v.toFixed(2).replace('.', ',');
    const satirSayisi = Math.max(...gruplar.map(g => g.veri.length));
    const yukseklik = 94 + satirSayisi * 48;
    return {
      baslik, vb: [640, yukseklik], vbDar: [360, yukseklik],
      secenek: { id: 'grup', ad: 'Gösterilen veri', liste: gruplar.map((g, i) => ({ d: String(i), ad: g.ad })) },
      x: { min: Math.log(.04), max: Math.log(4), ad: oran + ' (logaritmik ölçek)' },
      y: { min: 0, max: 1, ad: '' },
      ek(S, p, X, Y) {
        const g = gruplar[p.grup], sol = X(Math.log(.04)), sag = X(Math.log(4));
        const x = v => X(Math.log(v));
        let svg = '';
        for (const v of [.05, .25, 1, 4]) {
          svg += S.cizgi([ [x(v), Y(1)], [x(v), Y(0)] ], { renk: v === 1 ? 'muted' : 'line', kesik: v === 1, w: 1 })
            + S.t(x(v), Y(0) + 18, String(v).replace('.', ','), { a: 'middle', c: 'k' });
        }
        g.veri.forEach(([ad, etki, alt, ust], i) => {
          const y = Y(1 - (i + .65) / g.veri.length);
          const toplu = ad === 'Birleşik';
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

  VIZ.lt08_profilaksi = (el) => SEKIL.grafik(el, orman('Deksmedetomidinin yarar ve zararları', 'OR', [
    { ad: 'Deliryum', veri: [
      ['Kalp dışı', .55, .43, .70], ['Kalp', .79, .42, 1.49], ['Karma', .28, .08, .92], ['Birleşik', .59, .45, .76]
    ], metin: 'Deksmedetomidin ve plasebo karşılaştırmasında POD odds oranları gösteriliyor. Parantezler %95 güven aralığıdır. Kalp cerrahisinde aralık 1’i içerir. [[L06 s. 6]]' },
    { ad: 'İstenmeyen etkiler', veri: [
      ['Bradikardi', 1.60, 1.30, 1.96], ['Hipotansiyon', 1.23, 1.04, 1.45]
    ], metin: 'Birleşik analizde her iki istenmeyen etki için de %95 güven aralığı 1’in üzerinde kaldı. Deksmedetomidin düşünülürse bunlar olası yararla birlikte tartılır. [[L06 s. 7–8]]' }
  ]));

  VIZ.lt08_bakim = (el) => SEKIL.grafik(el, orman('Çok bileşenli bakım ve POD', 'RR', [
    { ad: 'Tüm çalışmalar', veri: [...bakim, ['Birleşik', .62, .41, .92]],
      metin: 'Sekiz çalışmada paketi alanların POD riski olağan bakıma göre daha düşüktü. Çizgiler %95 güven aralığını, eşkenar dörtgen birleşik sonucu gösterir. [[L06 s. 11–12]]' },
    { ad: 'Bireyselleştirilmiş bakım', veri: [...bakim.filter(([ad]) => !['Guo 2016', 'Olotu 2022'].includes(ad)), ['Birleşik', .60, .34, 1.09]],
      metin: 'Geriyatrik değerlendirmeyle bakımın bireyselleştirildiği altı çalışmada birleşik RR 0,60 idi. %95 güven aralığı 1’i içeriyordu. [[L06 s. 11–12]]' }
  ]));

  VIZ.lt08_eeg = (el) => SEKIL.grafik(el, orman('EEG rehberliği ve POD', 'OR', [
    { ad: 'Sekiz çalışma', veri: [...eeg, ['Birleşik', .78, .60, 1.01]],
      metin: 'Kılavuz EEG rehberliği ile olağan bakımı ya da farklı anestezi derinliklerini karşılaştıran sekiz çalışmayı birleştirdi. Çizgiler %95 güven aralıklarıdır. [[L06 s. 13–14]]' },
    { ad: 'Aralığı 1’i içerenler', veri: [...eeg.filter(([, , alt, ust]) => alt <= 1 && ust >= 1), ['Birleşik', .78, .60, 1.01]],
      metin: 'Birleşik OR 0,78 olsa da %95 güven aralığının üst sınırı 1,01’dir. POD sıklığında istatistiksel olarak anlamlı azalma gösterilemedi. [[L06 s. 13–14]]' }
  ]));

  VIZ.lt08_tedavi = (el) => SEKIL.adim(el, {
    baslik: 'Deliryumda benzodiazepin kararı', vb: [640, 235], vbDar: [360, 235], oto: false,
    ortak(S, i) {
      const x = S.w / 2;
      let svg = karar(S, x, 54, 119, 44, ['Alkol yoksunluğu', 'deliryumu mu?']);
      const sonlar = [ ['Benzodiazepini', 'ilk seçenek olarak ver'], ['Rutin benzodiazepin', 'önerilmez'] ];
      sonlar.forEach((yazi, j) => {
        const merkez = S.w * (j ? .75 : .25), renk = j === i ? 'accent' : 'muted';
        svg += S.ok([ [x, 97], [x, 113], [merkez, 113], [merkez, 157] ], { renk })
          + S.t(merkez + 10, 142, j ? 'Hayır' : 'Evet', { renk })
          + S.kutu(merkez - 86, 161, 172, 57, { yazi, renk, dolgu: j === i ? 'accent-soft' : 'paper', yc: 'k b' });
      });
      return svg;
    },
    adimlar: [
      { ad: 'Yoksunluk var', metin: 'Alkol yoksunluğu deliryumunda uzun etkili benzodiazepinler ilk seçenektir. [[L06 s. 16, 20]]' },
      { ad: 'Yoksunluk yok', metin: 'Olağan POD tedavisinde benzodiazepin önerilmez. Belirtiye yönelik seçenekler içinde yalnız anksiyete için düşük doz boluslarla kısa etkili benzodiazepin sayılır. [[L06 s. 16, 20]]' }
    ]
  });
})();
