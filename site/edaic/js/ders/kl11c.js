(function () {
  'use strict';
  const VIZ = window.VIZ;
  const boyut = { vb: [560, 218], vbDar: [320, 218] };

  function kutu(S, y, yazi, renk, yukseklik = 46) {
    const en = Math.min(S.w - 12, 360);
    return S.kutu((S.w - en) / 2, y, en, yukseklik, { yazi, renk, dolgu: renk + '-soft' });
  }
  function ok(S, y1, y2) {
    const x = S.w / 2;
    return S.ok([[x, y1], [x, y2]], { renk: 'muted' });
  }
  function yol(S, dugumler) {
    return kutu(S, 3, dugumler[0], 'basic') + ok(S, 50, 78) +
      kutu(S, 80, dugumler[1], 'accent') + ok(S, 127, 155) +
      kutu(S, 157, dugumler[2], 'clin', 54);
  }
  function secimli(el, ad, baslik, secim, dallar) {
    return SEKIL.sahne(el, {
      ...boyut, baslik,
      secenek: { id: 'dal', ad: secim, liste: dallar.map(([etiket], i) => ({ ad: etiket, d: String(i) })) },
      ciz: (S, t, p) => yol(S, dallar[p.dal][1]),
      metin: p => KL11C_OKUMA[ad][p.dal]
    });
  }
  VIZ.kl11c_entubasyon = el => secimli(el, 'entubasyon', 'Potasyuma göre entübasyon', 'Klinik dal', [
    ['Hiperkalemi yok', ['Hiperkalemi yok', 'Süksinilkolin', '1,5 mg/kg']],
    ['Hiperkalemi var', ['Hiperkalemi var', 'Nondepolarizan blok', ['Roküronyum · veküronyum', 'veya sisatraküryum']]],
    ['Gevşeticisiz seçenek', ['Hiperkalemi var', 'Propofol + lidokain', 'Gevşeticisiz entübasyon']]
  ]);
  VIZ.kl11c_ventilasyon = el => SEKIL.sahne(el, {
    ...boyut, baslik: 'Solunumsal değişimin paralel etkileri',
    secenek: { id: 'denge', ad: 'Solunumsal değişim', liste: [{ ad: 'Asidoz', d: 'asidoz' }, { ad: 'Alkaloz', d: 'alkaloz' }] },
    ciz(S, t, p) {
      const asidoz = p.denge === 'asidoz';
      const sonuclar = asidoz
        ? [['Dolaşım ağır', 'baskılanabilir'], ['Serum K⁺', 'yükselebilir']]
        : [['O₂ eğrisi', 'sola kayar'], ['Hipokalsemi', 'ağırlaşabilir'], ['Serebral akım', 'azalabilir']];
      const orta = S.w / 2;
      const en = S.w / sonuclar.length;
      let svg = kutu(S, 20, asidoz ? ['CO₂ birikimi', 'Asidemide ağırlaşma'] : 'Solunumsal alkaloz', 'basic', 54);
      sonuclar.forEach((satir, i) => {
        const x = (i + 0.5) * en;
        svg += S.ok([[orta, 75], [orta, 96], [x, 96], [x, 125]], { renk: 'muted' });
        svg += S.kutu(i * en + 2, 128, en - 4, 68, { yazi: satir, renk: 'clin', dolgu: 'clin-soft' });
      });
      return svg;
    },
    metin: p => KL11C_OKUMA.ventilasyon[p.denge === 'asidoz' ? 0 : 1]
  });
  VIZ.kl11c_sivi = el => secimli(el, 'sivi', 'İntraoperatif sıvı seçimi', 'Klinik durum', [
    ['Yüzeysel işlem', ['Düşük fizyolojik yük', 'Hissedilmeyen kayıp', 'Kaybı karşıla']],
    ['Büyük hacim', ['İdame veya resüsitasyon', 'Klorür yükünü gözet', ['Dengeli kristalloid', 'tercih edilebilir']]],
    ['Hipokloremik alkaloz', ['Alkaloz ve klorür eksikliği', 'Kristalloid seçimi', '%0,9 salin tercih edilir']],
    ['Hiperkalemi', ['Büyük hacim gereksinimi', 'Laktatlı Ringer: K⁺ 4 mEq/L', ['Hiperkalemide bu', 'çözeltiden kaçın']]]
  ]);
  VIZ.kl11c_rezerv = el => secimli(el, 'rezerv', 'Klirens ve böbrek rezervi', 'Klirens (mL/dk)', [
    ['120 → 60', ['Filtrasyon hızı azalır', 'İşlevsel rezerv', 'Belirti görülmeyebilir']],
    ['40–60', ['Hafif bozukluk', 'Genellikle belirtisiz', ['Normovolemi ve', 'normal perfüzyon']]],
    ['25–40', ['Orta derecede bozukluk', 'Azotemi vardır', 'Hipertansiyon ve anemi sık']]
  ]);
  VIZ.kl11c_perfuzyon = el => {
    const evreler = [
      ['İndüksiyon', 'Hipovolemi + indüksiyon'],
      ['Uyarı', ['Önce hipotansiyon', 'Ardından vazokonstriksiyon']],
      ['Süren hipoperfüzyon', 'Postoperatif işlev kaybı riski']
    ];
    return SEKIL.adim(el, {
      ...boyut, baslik: 'Renal hipoperfüzyonun seyri', oto: false,
      adimlar: evreler.map(([ad], i) => ({
        ad, metin: KL11C_OKUMA.perfuzyon[i],
        ciz(S) {
          let cizim = '';
          for (let j = 0; j <= i; j++) {
            const y = 6 + j * 74;
            if (j) cizim += ok(S, y - 27, y - 2);
            cizim += kutu(S, y, evreler[j][1], j === i ? 'clin' : 'basic');
          }
          return cizim;
        }
      }))
    });
  };
  VIZ.kl11c_darlik = el => SEKIL.cizim(el, {
    baslik: 'Sol renal arterde proksimal aterom', giris: KL11C_OKUMA.darlik[0],
    gorunumler: [{ ad: 'Önden sol böbrek', resim: 'img/klinik/11c-renal-arter.webp', en: 1024, boy: 683,
      noktalar: [
        { x: 285, y: 337, ad: 'Proksimal aterom plağı', metin: KL11C_OKUMA.darlik[1] },
        { x: 554, y: 342, ad: 'Distal renal arter', metin: KL11C_OKUMA.darlik[2] },
        { x: 754, y: 303, ad: 'Sol böbrek', metin: KL11C_OKUMA.darlik[3] }
      ]
    }]
  });
  VIZ.kl11c_girisim = el => secimli(el, 'girisim', 'Revaskülarizasyonda izlem', 'Girişim ve dönem', [
    ['Stent', ['İzole renal arter darlığı', 'Perkütan girişim', 'Lokal anestezi + sedasyon']],
    ['Açık cerrahi', ['Retroperitoneal diseksiyon', 'Kan kaybı ve sıvı kaymaları', ['Geniş lümenli damar yolu', 'Sürekli intraarteriyel izlem']]],
    ['Ameliyat sonrası', ['Erken postoperatif dönem', 'Labil arter basıncı', 'Yakın hemodinamik izleme devam']]
  ]);
})();
