(function () {
  'use strict';
  const VIZ = window.VIZ;

  VIZ.lt01_yenilik = (el) => SEKIL.cizim(el, {
    baslik: 'Önden ve sol yandan görülen göğüste anterolateral ped çifti',
    giris: 'İlk şok için göğsün ön yüzündeki pedi ve sol koltuk altının hizasındaki lateral pedi bulun. [[L01 s. 7, 19–20]]',
    gorunumler: [{
      ad: 'Anterolateral', resim: 'img/literatur/01-ped.webp', en: 1024, boy: 683,
      noktalar: [
        { x: 290, y: 268, ad: 'Sağ infraklaviküler ped', metin: 'Hastanın sağında, klavikulanın altında ve sternumun lateralindedir. [[L01 s. 19–20]]' },
        { x: 629, y: 478, ad: 'Sol midaksiller ped', metin: 'Apikal ped sol yan göğüs duvarında, koltuk altının hemen altında midaksiller hat üzerindedir. [[L01 s. 7, 19–20]]' }
      ]
    }]
  });

  VIZ.lt01_havayolu = (el) => SEKIL.cizim(el, {
    baslik: 'Balon-maske düzeneğinde maske, hasta valfi ve sıkma balonu',
    giris: 'Maskeden başlayarak soluk veren düzeneğin parçalarını seçin. [[L01 s. 8, 25]]',
    gorunumler: [{
      ad: 'Balon-maske', resim: 'img/literatur/01-maske.webp', en: 1024, boy: 512,
      noktalar: [
        { x: 125, y: 333, ad: 'Yüz maskesi', metin: 'Yüzle sızdırmaz temas ve açık bir hava yolu etkili ventilasyon için gereklidir. [[L01 s. 8, 25]]' },
        { x: 169, y: 217, ad: 'Hasta valfi', metin: 'İki kişilik teknikte bir uygulayıcı iki eliyle maskeyi oturtur ve hava yolunu açık tutar. [[L01 s. 8, 25]]' },
        { x: 450, y: 220, ad: 'Sıkma balonu', metin: 'Diğer uygulayıcı balonu sıkar. Soluğu yaklaşık bir saniyede, göğsü görünür biçimde kaldıracak kadar verir. [[L01 s. 8, 25]]' }
      ]
    }]
  });

  // İki dal da görünür kalır. Seçilen olguda izlenecek yol kalın çizilir.
  function karar(S, baslangic, soru, yollar, secili) {
    const orta = S.w / 2;
    const kanat = S.dar ? 92 : 148;
    const etiket = (x, y, s) => S.t(x, y, s, { a: 'middle', c: 'b' });
    let svg = etiket(orta, 22, baslangic)
      + S.ok([ [orta, 32], [orta, 51] ], { renk: 'muted' })
      + S.cizgi([ [orta, 54], [orta + kanat, 103], [orta, 152], [orta - kanat, 103], [orta, 54] ],
        { dolgu: 'basic-soft', renk: 'basic' })
      + etiket(orta, 99, soru);
    yollar.forEach((dal, i) => {
      const yon = i === 0 ? -1 : 1;
      const x = orta + yon * S.w * 0.25;
      const renk = i === secili ? 'clin' : 'muted';
      const gen = S.w * 0.47;
      svg += S.ok([ [orta + yon * kanat, 103], [x, 103], [x, 184] ], { renk, w: i === secili ? 3.5 : 1.5 })
        + S.t(x + yon * 9, 166, dal[0], { a: i === 0 ? 'end' : 'start', renk, c: 'b k' })
        + S.kutu(x - gen / 2, 188, gen, 62, { yazi: dal[1], dolgu: i === secili ? 'clin-soft' : 'paper', renk, yc: 'b k' });
    });
    return svg;
  }

  function kararAkisi(el, baslik, olgular) {
    return SEKIL.adim(el, {
      baslik, vb: [640, 264], vbDar: [380, 264], oto: false,
      adimlar: olgular.map((o) => ({
        ad: o.ad, metin: o.metin, ciz: (S) => karar(S, o.giris, o.soru, o.yollar, o.dal)
      }))
    });
  }

  const yasam = {
    giris: 'Yardım çağır ve hastayı değerlendir',
    soru: ['Yaşam bulgusu', 'var mı?'],
    yollar: [ ['Hayır¹', ['KPR başlat', 'Arrest ekibini çağır']], ['Evet', ['ABCDE ile değerlendir', 've tedavi et']] ]
  };
  VIZ.lt01_onleme = (el) => kararAkisi(el, 'Hastanede ilk değerlendirme', [
    { ...yasam, ad: 'Yaşam bulgusu var', dal: 1, metin: 'Akut kötüleşmede ABCDE ile sorunları tanıyıp tedavi edin, monitörizasyon sağlayın ve gerekirse acil müdahale ekibini çağırın. [[L01 s. 14]]' },
    { ...yasam, ad: 'Arrest şüphesi', dal: 0, metin: '¹ Yaşam bulgusu yoksa veya şüphe varsa arrest yolunu izleyin. KPR, ekip çağrısı ve defibrilatörün getirilmesi eşzamanlı yürütülür. [[L01 s. 14]]' }
  ]);

  const ritim = {
    giris: 'KPR sürerken defibrilatörü bağla',
    soru: ['Şoklanabilir', 'ritim mi?'],
    yollar: [ ['Evet', ['Tek şok ver', 'Hemen 2 dk KPR']], ['Hayır', ['Hemen 2 dk KPR', 'Erken adrenalin']] ]
  };
  VIZ.lt01_als = (el) => kararAkisi(el, 'Arrest sürerken ritme göre şok kararı', [
    { ...ritim, ad: 'VF / nabızsız VT', dal: 0, metin: 'Şoktan sonra ritmi yeniden kontrol etmeyi beklemeden basıya dönün. İki dakikalık KPR döngüsünün sonunda ritmi tekrar değerlendirin. [[L01 s. 5, 7]]' },
    { ...ritim, ad: 'NEA / asistoli', dal: 1, metin: 'Basıyı hemen sürdürün ve mümkün olan en kısa sürede 1 mg adrenalin verin. Arrest sürerken her iki dalda da geri döndürülebilir nedenleri araştırıp tedavi edin. [[L01 s. 5, 8]]' }
  ]);

  const sonuclar = [
    { ad: 'Kalıcı ROSC', or: 0.89, alt: 0.80, ust: 0.99, yorum: 'IO önceliği ile kalıcı ROSC olasılığı daha düşük olabilir.' },
    { ad: '30 günlük sağkalım', or: 0.99, alt: 0.84, ust: 1.17, yorum: '30 günlük sağkalımda IO önceliğinin üstünlüğü gösterilmemiştir.' },
    { ad: 'İyi nörolojik sonuç', or: 1.07, alt: 0.88, ust: 1.30, yorum: 'Otuzuncu günde veya taburculukta iyi nörolojik sonuçla sağkalım için güven aralığı 1’i içerir.' }
  ];
  const sayi = (n) => n.toFixed(2).replace('.', ',');
  VIZ.lt01_ilac = (el) => SEKIL.grafik(el, {
    baslik: 'IO öncelikli ve IV öncelikli erişim için odds oranları ve %95 güven aralıkları',
    vb: [640, 316], vbDar: [380, 316],
    secenek: { id: 'sonuc', ad: 'Sonucu incele', liste: sonuclar.map((s, i) => ({ d: String(i), ad: s.ad })) },
    x: { min: 0.76, max: 1.34, ad: 'Odds oranı (IO öncelikli / IV öncelikli)', adimlar: [0.8, 0.9, 1, 1.1, 1.2, 1.3] },
    y: { min: 0, max: 3.4, ad: '' },
    dikey: () => [{ x: 1, renk: 'muted' }],
    ek(S, p, X, Y) {
      return sonuclar.map((s, i) => {
        const y = Y(2.65 - i);
        const renk = i === +p.sonuc ? 'clin' : 'muted';
        return S.t(X(0.78), y - 18, s.ad + ' · ' + sayi(s.or), { c: 'b k', renk })
          + S.cizgi([ [X(s.alt), y], [X(s.ust), y] ], { renk, w: 3 })
          + [s.alt, s.ust].map((n) => S.cizgi([ [X(n), y - 5], [X(n), y + 5] ], { renk })).join('')
          + S.kutu(X(s.or) - 5, y - 5, 10, 10, { r: 0, renk, dolgu: renk });
      }).join('');
    },
    okuma(p) {
      const s = sonuclar[p.sonuc];
      return s.ad + ' için OR ' + sayi(s.or) + ' (%95 GA ' + sayi(s.alt) + '–' + sayi(s.ust) + '). ' + s.yorum + ' [[L01 s. 28–29]]';
    }
  });

  const tasi = {
    giris: 'Nabızlı peri-arrest taşiaritmi',
    soru: ['İnstabilite¹', 'var mı?'],
    yollar: [ ['Evet', ['Senkronize', 'kardiyoversiyon']], ['Hayır', ['QRS genişliğini ve', 'düzenini değerlendir']] ]
  };
  const bradi = {
    giris: 'Bradikardi · instabilite yok veya giderildi',
    soru: ['Asistoli riski', 'var mı?'],
    yollar: [ ['Evet', ['Geçici destek', 'Pacing için uzman çağır']], ['Hayır', ['Hastayı izle']] ]
  };
  VIZ.lt01_aritmi = (el) => kararAkisi(el, 'Peri-arrest aritmilerde tedavi yolunun seçimi', [
    { ...tasi, ad: 'İnstabil taşiaritmi', dal: 0, metin: '¹ Şok, ağır veya süren hipotansiyonla senkop, miyokard iskemisi, ağır kalp yetersizliği ya da ROSC’nin hemen sonrası senkronize şok dalına yönlendirir. Bilinçli hastada sedasyon veya anestezi sağlayın. [[L01 s. 37]]' },
    { ...tasi, ad: 'Stabil taşiaritmi', dal: 1, metin: 'QRS süresi 0,12 saniyenin altındaysa dar, bu değerde veya üstündeyse geniş QRS dalını izleyin. Her iki dalda da düzenli ve düzensiz ritimlerin tedavileri ayrılır. [[L01 s. 37]]' },
    { ...bradi, ad: 'Yüksek riskli bradikardi', dal: 0, metin: 'Yakın zamanda asistoli, Mobitz II blok, geniş QRS’li tam blok veya 3 saniyeyi aşan ventriküler duraklama asistoli riski taşır. Geçici destek sağlarken transvenöz pacing için uzman yardımı isteyin. [[L01 s. 38]]' },
    { ...bradi, ad: 'Düşük riskli bradikardi', dal: 1, metin: 'Yaşamı tehdit eden bulgu yoksa veya başlangıç tedavisine yeterli yanıt alınmışsa asistoli riskini değerlendirin. Risk bulgusu yoksa hastayı gözlemleyin. [[L01 s. 38]]' }
  ]);
})();
