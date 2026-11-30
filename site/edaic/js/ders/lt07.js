(function () {
  'use strict';
  const VIZ = window.VIZ;
  const middle = { a: 'middle', c: 'b' };

  VIZ.lt07_yer = (el) => karar(el, 'Blok sınıfı ve ilaç aralığı', ['Blok yüzeyel', 'grupta mı?'], [
    ['Yüzeyel', ['Tedavi sürerken', 'blok düşünülebilir'], 'Femoral ve popliteal siyatik blok yüzeyel gruptadır. Kanama halinde ponksiyon yerine bası uygulanabilmesi değerlendirilir. [[L05 s. 4, 10]]'],
    ['Derin / nöroaksiyel', ['İlaca özgü aralığı', 've hedefi uygula'], 'Lomber pleksus ve proksimal siyatik blok için nöroaksiyel girişim kuralları geçerlidir. Cilt ile sinir arasındaki uzaklık tek başına risk sınıfını belirlemez. [[L05 s. 4, 10]]']
  ]);

  // Her satırın başlangıcı aynı olayı, uç işareti asgari süreyi gösterir.
  function sureler(baslik, secenek, adlar, eksen, satirlar, metin) {
    return {
      baslik, vb: [640, 310], vbDar: [360, 310],
      secenek: { id: 'mod', ad: secenek, liste: adlar.map((ad, i) => ({ ad, d: String(i) })) },
      x: { min: 0, max: 48, ad: eksen, adimlar: [0, 12, 24, 36, 48] },
      y: { min: 0, max: 1, ad: '', adimlar: [] },
      ek(S, p, X, Y) {
        const rows = satirlar[Number(p.mod)];
        const start = X(0);
        let svg = '';
        rows.forEach(([ad, h], i) => {
          const y = Y(0.84 - i * (rows.length === 2 ? 0.64 : 0.32));
          const col = ['basic', 'clin', 'accent'][i];
          svg += S.t(start, y - 16, ad, { c: 'b' })
            + S.cizgi([ [start, y], [X(h), y] ], { renk: col, w: 7 })
            + S.daire(X(h), y, 5, { dolgu: 'paper', renk: col, w: 3 })
            + S.t(X(h), y + 22, h ? '≥ ' + h + ' sa' : 'Hemen',
              { a: h === 48 ? 'end' : h === 0 ? 'start' : 'middle', renk: col, c: 'b k' });
        });
        return svg;
      },
      okuma: (p) => metin[Number(p.mod)]
    };
  }
  VIZ.lt07_oral = (el) => SEKIL.grafik(el, sureler('Düşük doz DOAK için asgari süreler', 'Kreatinin klirensi',
    ['CrCl ≥30 mL/dk', 'CrCl &lt;30 mL/dk'], 'Son dozdan itibaren (saat)',
    [24, 30].map(h => [ ['Rivaroksaban / edoksaban', h], ['Apiksaban', 36], ['Dabigatran', 48] ]),
    ['Düşük dozda son doz ile girişim arasındaki en kısa süre ilaca göre 24, 36 veya 48 saattir. [[L05 s. 7]]',
      'CrCl 30 mL/dk altında olduğunda rivaroksaban ve edoksaban için alt sınır 30 saate çıkar. [[L05 s. 7]]']));
  VIZ.lt07_heparin = (el) => SEKIL.grafik(el, sureler('DMAH için asgari süreler', 'Kreatinin klirensi',
    ['CrCl ≥30 mL/dk', 'CrCl &lt;30 mL/dk'], 'Son dozdan itibaren (saat)',
    [1, 2].map(k => [ ['Düşük doz DMAH', 12 * k], ['Yüksek doz DMAH', 24 * k] ]),
    ['Yüksek doz sınırı günde 50 anti-Xa IU/kg üzeridir. Girişim öncesi en kısa ara düşük dozda 12, yüksek dozda 24 saattir. [[L05 s. 8]]',
      'CrCl 30 mL/dk altında dozu yarılama veya bekleme süresini ikiye katlama seçenekleri vardır. Grafik, doz yarılanmadığında gereken aralığı gösterir. [[L05 s. 8]]']));
  VIZ.lt07_trombosit = (el) => SEKIL.grafik(el, sureler('P2Y12 tedavisine dönüş', 'Klopidogrel dozu',
    ['75 mg idame', '300 mg yükleme'], 'Kateter çıkarıldıktan sonra (saat)',
    [0, 48].map((h, i) => [ [i ? 'Klopidogrel · 300 mg' : 'Klopidogrel · 75 mg', h], ['Prasugrel / tikagrelor', 24] ]),
    ['Kateter çıkarılınca 75 mg klopidogrel gecikmeden verilebilir. Prasugrel ve tikagrelor için en az 24 saat geçmelidir. [[L05 s. 9]]',
      '300 mg klopidogrel için en az 2 gün gerekir. Ölçekte bu aralık 48 saat olarak gösterilmiştir. [[L05 s. 9]]']));

  VIZ.lt07_olcum = (el) => karar(el, 'Yüksek doz doğrudan Xa inhibitöründe kalıntı etki', ['Ölçüm ilaç', 'düzeyi mi?'], [
    ['İlaç düzeyi', ['İlaca kalibre test', '&lt;30 ng/mL'], 'Yüksek doz doğrudan Xa inhibitörü kullanan hastada nöroaksiyel veya derin girişim için kalibre ilaç düzeyi hedefi 30 ng/mL’nin altıdır. [[L05 s. 9]]'],
    ['Anti-Xa aktivitesi', ['Anti-Xa aktivitesi', '≤0,1 IU/mL'], 'Alternatif hedef anti-Xa aktivitesinin 0,1 IU/mL veya altında olmasıdır. Ölçüm, son doz ile girişim arasındaki süreyi değiştirebilir. [[L05 s. 9]]']
  ]);

  // İki olası sonuç birlikte görünür. Seçim, izlenen karar dalını vurgular.
  function karar(el, baslik, soru, dallar) {
    return SEKIL.adim(el, {
      baslik, vb: [640, 250], vbDar: [360, 250], oto: false,
      adimlar: dallar.map(([ad, , metin], i) => ({
        ad, metin,
        ciz(S) {
          const m = S.w / 2;
          const dx = S.dar ? 87 : 115;
          const koseler = [ [m, 9], [m + dx, 62], [m, 115], [m - dx, 62] ];
          let svg = '<path d="' + S.d(koseler) + 'Z" fill="' + S.renk('basic-soft')
            + '" stroke="' + S.renk('basic') + '" stroke-width="2"/>' + S.t(m, 56, soru, middle);
          dallar.forEach((dal, j) => {
            const x = S.w * (j ? 0.75 : 0.25);
            const renk = i === j ? 'accent' : 'muted';
            svg += S.ok([ [m, 115], [m, 130], [x, 130], [x, 178] ], { renk: renk, w: i === j ? 3 : 1.5 })
              + S.t(x + 9, 155, j ? 'Hayır' : 'Evet', { renk: renk })
              + S.kutu(x - (S.dar ? 82 : 124), 181, S.dar ? 164 : 248, 55,
                { yazi: dal[1], renk: renk, dolgu: i === j ? 'accent-soft' : 'paper' });
          });
          return svg;
        }
      }))
    });
  }
  VIZ.lt07_acil = (el) => SEKIL.sahne(el, {
    baslik: 'İdarusizumabın dabigatranı bağlaması', vb: [640, 256], vbDar: [360, 250],
    hareket: true, sure: 5, dongu: false,
    secenek: { id: 'durum', ad: 'Geri çevirme', liste: [
      { d: 'fab', ad: 'İdarusizumab' }, { d: 'pcc', ad: 'PCC / aPCC' }
    ] },
    ciz(S, t, p) {
      const ozgul = p.durum === 'fab';
      const cx = S.w / 2, cy = 143;
      const u = S.clamp(t / 3, 0, 1);
      const x = ozgul ? S.lerp(51, cx + 2, u) : 51 + 15 * Math.sin(t);
      const y = ozgul ? S.lerp(67, cy - 39, u) : 67;
      const pat = (d, fill, stroke) => '<path d="' + d + '" fill="' + S.renk(fill) + '" stroke="' + S.renk(stroke) + '" stroke-width="2.5"/>';
      let svg = '<g transform="translate(' + cx + ' ' + cy + ')">';
      if (ozgul) {
        // İki zincirin değişken uçları arasındaki cep, küçük molekülü karşılar.
        svg += pat('M-4 70 C-25 77 -47 62 -42 43 Q-55 29 -43 12 C-63 -4 -58 -32 -43 -45 Q-49 -58 -35 -63 Q-18 -64 -18 -51 L-18 -40 Q-15 -25 -2 -25 L5 -10 Q12 15 0 28 Q12 51 -4 70Z','basic-soft','basic')
          + pat('M2 69 Q-9 49 4 28 Q16 13 7 -11 L1 -25 Q18 -27 20 -37 L18 -47 Q17 -60 29 -60 Q43 -59 43 -46 C61 -36 60 -8 48 4 Q58 23 44 37 Q48 61 28 70 Q13 77 2 69Z','clin-soft','clin');
        svg += '<g fill="none" stroke-linecap="round" opacity=".55">'
          + pat('M-43 -32 Q-54 -7 -32 -4 Q-13 -1 -23 13 M-35 19 Q-11 19 -18 38 Q-32 52 -16 60', 'none', 'basic')
          + pat('M33 -41 Q51 -26 37 -11 Q23 -2 33 9 M36 17 Q12 8 18 33 Q34 45 19 60', 'none', 'clin')
          + '</g>';
      } else {
        for (const [dx,dy,angle] of [ [-28,1,-20],[19,21,12],[46,-23,44] ]) {
          svg += '<g transform="translate('+dx+' '+dy+') rotate('+angle+')">'
            + pat('M-13 -20 Q-4 -31 9 -21 Q24 -19 17 -4 Q26 8 14 18 Q2 26 -7 15 Q-22 17 -21 4 Q-29 -9 -13 -20Z','basic-soft','basic') + '</g>';
        }
      }
      svg += '</g><g transform="translate('+x+' '+y+')">'
        + pat('M-15 -3 L-9 -12 L0 -11 L6 -5 L14 -8 L18 -1 L12 6 L3 5 L-3 12 L-11 8Z','warn-soft','warn') + '</g>';
      return svg + S.t(18, 25, 'Dabigatran', {c:'b', renk:'warn'})
        + S.t(cx, 239, ozgul ? 'İdarusizumab · antikor parçası' : 'Özgül olmayan hemostatik ajanlar', middle);
    },
    metin: p => p.durum === 'fab'
      ? 'İdarusizumab dabigatranı bağlayan özgül antikor parçasıdır. Antikoagülan etki tümüyle geri çevrilirse acil nöroaksiyel veya derin girişim düşünülebilir. [[L05 s. 9, 22]]'
      : 'PCC veya aPCC uygulanması dabigatran için öngörülen ilaçsız aralığı değiştirmez. [[L05 s. 9]]'
  });
  VIZ.lt07_izlem = (el) => SEKIL.cizim(el, {
    baslik: 'Torakal kanalda epidural hematom', giris: 'Aksiyel kesitte ön taraf üsttedir. Nöroaksiyel işlem sonrası yeni veya ilerleyici nörolojik bulgu hematom kuşkusu doğurur. [[L05 s. 10]]',
    gorunumler: [{ ad: 'Aksiyel kesit', resim: 'img/literatur/07-hematom.webp', en: 1024, boy: 683,
      noktalar: [
        { x: 571, y: 358, ad: 'Epidural hematom', metin: 'Mor koleksiyon duranın arkasındadır. Hematom düşündüren nörolojik defisitte acil görüntüleme gerekir. Tercih edilen yöntem MRG’dir. [[L05 s. 10, 28]]' },
        { x: 497, y: 288, ad: 'Omurilik', metin: 'Omurilik üzerindeki bası bacaklarda güçsüzlük veya uyuşma ve sfinkter işlev bozukluğuyla belirti verebilir. Endikasyon varsa cerrahi dekompresyon 6 saat içinde yapılmalıdır. [[L05 s. 10, 28]]' }
      ] }]
  });
})();
