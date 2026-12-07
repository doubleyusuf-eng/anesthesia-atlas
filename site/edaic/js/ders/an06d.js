(function () {
  'use strict';
  const VIZ = window.VIZ;

  function gorunum(dosya, boy, ad, noktalar, kirp) {
    return { ad, resim: 'img/anatomi/06d-' + dosya + '.webp', en: 1024, boy, noktalar, kirp };
  }

  VIZ.an06d_orbita = el => SEKIL.cizim(el, {
    baslik: 'Abdusensin iki komşuluğu',
    giris: 'Orbitada kasın derin yüzüne giren VI’yı, kavernöz sinüste karotisin lateralinde bulun. [[K5 s. 275]]',
    gorunumler: [
      gorunum('orbita', 437, 'Orbita', [
        { x: 332, y: 216, ad: 'Lateral rektus', metin: 'Abdusensin tek kas hedefidir. [[K5 s. 275]]' },
        { x: 671, y: 211, ad: 'Abdusens', metin: 'Kas kaldırıldığında sinirin derin yüze giriş yeri görülür. [[K5 s. 275]]' },
        { x: 172, y: 164, ad: 'Göz küresi', metin: 'VI hasarında bu göz dışa dönemez. [[K5 s. 275]]' }
      ]),
      gorunum('kavernoz', 683, 'Kavernöz sinüs', [
        { x: 467, y: 302, ad: 'İnternal karotis arteri', metin: 'VI, arterin lateralinde seyreder. [[K5 s. 275]]' },
        { x: 675, y: 316, ad: 'Abdusens', metin: 'Sinüs içindeki VI, karotis ile dış duvardaki sinirler arasındadır. [[K5 s. 275]]' },
        { x: 861, y: 167, ad: 'Okülomotor sinir', metin: 'VI, III’ün medialinde kalır. [[K5 s. 275]]' },
        { x: 851, y: 249, ad: 'Troklear sinir', metin: 'VI, IV’ün de medialindedir. [[K5 s. 275]]' },
        { x: 842, y: 348, ad: 'Trigeminal sinirin dalı', metin: 'VI, sinüsün dış duvarındaki trigeminal dalların medialinde seyreder. [[K5 s. 275]]' }
      ])
    ]
  });

  VIZ.an06d_pons = el => SEKIL.cizim(el, {
    baslik: 'Fasiyal kollikulusun yüzeyi ve kesiti',
    giris: 'Yüzeydeki kabartıyı enine kesitte VI çekirdeğini dolanan VII lifleriyle eşleştirin. [[K5 s. 275–276]]',
    gorunumler: [
      gorunum('pons', 1536, 'Ventrikül tabanı', [
        { x: 488, y: 522, ad: 'Dördüncü ventrikül tabanı', metin: 'Abdusens çekirdeği tabanın hemen derininde yer alır. [[K5 s. 275]]' },
        { x: 572, y: 651, ad: 'Fasiyal kollikulus', metin: 'Fasiyal motor liflerin VI çekirdeği üzerinden dönüşü bu kabartıyı oluşturur. [[K5 s. 276]]' }
      ], [250, 325, 525, 690]),
      gorunum('pons-kesit', 683, 'Enine kesit', [
        { x: 223, y: 296, ad: 'VII motor çekirdeği', metin: 'Motor lifleri buradan VI çekirdeğine doğru ilerler. [[K5 s. 276]]' },
        { x: 414, y: 199, ad: 'VI çekirdeği', metin: 'Dördüncü ventrikül tabanının hemen derinindedir. [[K5 s. 275]]' },
        { x: 388, y: 154, ad: 'VII’nin iç dirseği', metin: 'Sarı lifin VI çekirdeği üzerinden dönüşü tabandaki fasiyal kollikulusu oluşturur. [[K5 s. 276]]' },
        { x: 440, y: 395, ad: 'VI lifleri', metin: 'Açık renkli lifler pontin tegmentumu geçerek pons ile medullanın birleşiminde çıkar. [[K5 s. 275]]' },
        { x: 189, y: 472, ad: 'VII motor lifleri', metin: 'Dirsekten sonra öne ve aşağı yönelerek ponsun alt kenarından çıkarlar. [[K5 s. 276]]' }
      ])
    ]
  });

  VIZ.an06d_temporal = el => SEKIL.cizim(el, {
    baslik: 'Fasiyal kanal ve kemik çıkışı',
    giris: 'Kemik yüzündeki çıkış yerinden kanal içindeki inen gövdeye ve dallarına geçin. [[K5 s. 276–277]]',
    gorunumler: [
      gorunum('temporal', 683, 'Kemik yüzeyi', [
        { x: 488, y: 377, ad: 'Stilomastoid foramen', metin: 'VII burada temporal kemiği terk eder. [[K5 s. 276–277]]' },
        { x: 416, y: 459, ad: 'Stiloid çıkıntı', metin: 'Ana gövde bu çıkıntının lateralinden geçer. [[K5 s. 277]]' },
        { x: 639, y: 506, ad: 'Mastoid çıkıntı', metin: 'Posterior auriküler sinir mastoid üzerinden arkaya döner. [[K5 s. 277]]' },
        { x: 858, y: 254, ad: 'Kemik dış işitme kanalı', metin: 'Ana gövde bu kanal ile mastoid çıkıntı arasındaki aralıkta cerrahi olarak bulunabilir. [[K5 s. 277]]' }
      ]),
      gorunum('fasiyal-kanal', 683, 'Kanal içi seyir', [
        { x: 351, y: 120, ad: 'Genu ve genikulat ganglion', metin: 'VII burada keskin bir dönüşle arkaya yönelir. [[K5 s. 276]]' },
        { x: 204, y: 132, ad: 'Büyük petrozal sinir', metin: 'Genudan ayrılan dal lakrimal bezin sekretomotor liflerini taşır. [[K5 s. 276]]' },
        { x: 729, y: 357, ad: 'İnen fasiyal sinir', metin: 'Gövde timpanik boşluğun arka duvarı içinde aşağıya iner. [[K5 s. 276]]' },
        { x: 453, y: 350, ad: 'Korda timpani', metin: 'Ana gövdeden çıkışa yakın ayrılır ve orta kulağı öne doğru geçer. [[K5 s. 276]]' },
        { x: 717, y: 635, ad: 'Stilomastoid foramenden çıkış', metin: 'Kemikten çıkan ana gövde yalnız motor lif taşır. [[K5 s. 277]]' }
      ])
    ]
  });

  VIZ.an06d_parotis = el => SEKIL.cizim(el, {
    baslik: 'Parotis dalları ve derin damarlar',
    giris: 'Yüzdeki dalları izledikten sonra yatay kesitte sinirden derine doğru ven ve arteri bulun. [[K5 s. 277–279]]',
    gorunumler: [
      gorunum('parotis', 936, 'Terminal dallar', [
        { x: 705, y: 405, ad: 'Parotis', metin: 'Bez dokusu gelişim sırasında sinirin iki bölümü arasına uzanır ve dalları sarar. [[K5 s. 277]]' },
        { x: 510, y: 287, ad: 'Temporal dallar', metin: 'Zigomatik arkı geçip kulak kaslarına, oksipitofrontalisin frontal karnına ve orbikülaris okuliye ulaşırlar. [[K5 s. 278]]' },
        { x: 405, y: 346, ad: 'Zigomatik dallar', metin: 'Zigomatik kemiği aşıp orbikülaris okuliye giderler. [[K5 s. 278]]' },
        { x: 463, y: 514, ad: 'Bukkal dallar', metin: 'Öne yatay ilerleyerek buksinatörü ve dudak kaslarını uyarırlar. [[K5 s. 278]]' },
        { x: 412, y: 688, ad: 'Mandibular dal', metin: 'Mandibula üzerinden öne uzanıp alt dudak ve çene kaslarına ulaşır. [[K5 s. 278]]' },
        { x: 580, y: 726, ad: 'Servikal dal', metin: 'Boyunda aşağı ve öne yönelerek platismayı uyarır. [[K5 s. 278]]' }
      ]),
      gorunum('parotis-kesit', 936, 'Yatay kesit', [
        { x: 563, y: 632, ad: 'Fasiyal sinir', metin: 'Sarı sinir, bez içindeki ven ve arterin yüzeyelindedir. [[K5 s. 278–279]]' },
        { x: 430, y: 623, ad: 'Retromandibular ven', metin: 'Mavi ven fasiyal dalların derininde kalır. [[K5 s. 278–279]]' },
        { x: 261, y: 597, ad: 'Eksternal karotis arteri', metin: 'Kırmızı arter, fasiyal sinirin derinindeki diğer damardır. [[K5 s. 278–279]]' },
        { x: 443, y: 204, ad: 'Mandibula', metin: 'Kemik kesiti parotisin ön komşuluğunda görülür. [[K5 s. 279]]' },
        { x: 709, y: 192, ad: 'Masseter', metin: 'Mandibulanın lateralindeki kas, kesitte yön bulmayı sağlar. [[K5 s. 279]]' }
      ])
    ]
  });

  VIZ.an06d_yuz = el => SEKIL.cizim(el, {
    baslik: 'Fasiyal paralizide üst ve alt yüz',
    giris: 'İki görünümde de hastanın solu resmin sağındadır. Ağız köşesi düşükken alın çizgilerinin hangi görünümde korunduğunu karşılaştırın. [[K5 s. 276–279]]',
    gorunumler: [
      gorunum('yuz', 1121, 'Nükleer / infranükleer', [
        { x: 650, y: 321, ad: 'Sol üst yüz', metin: 'Üst yüzün de etkilenmesi, nükleer ya da infranükleer tutulumla uyumludur. [[K5 s. 278–279]]' },
        { x: 610, y: 820, ad: 'Sol alt yüz', metin: 'Tam fasiyal paralizide aynı tarafta alt yüz kasları da etkilenir. [[K5 s. 278]]' }
      ]),
      gorunum('ust-yuz', 1074, 'Supranükleer', [
        { x: 668, y: 156, ad: 'Sol alında korunmuş hareket', metin: 'Üst yüz iki hemisferden uyarı aldığı için alın hareketi iki tarafta da korunur. [[K5 s. 276–279]]' },
        { x: 648, y: 785, ad: 'Sol ağız köşesi', metin: 'İstemli gülümsemede sol alt yüz güçsüzlüğü sağ kortikobulber yol tutulumuyla uyumludur. [[K5 s. 276–279]]' },
        { x: 336, y: 718, ad: 'Sağ ağız köşesi', metin: 'Sağ alt yüz sağlamdır; supranükleer lezyon karşı taraf alt yüzü etkiler. [[K5 s. 276–279]]' }
      ])
    ]
  });

  VIZ.an06d_labirent = el => SEKIL.cizim(el, {
    baslik: 'VIII. sinirin periferik ve santral bağlantıları',
    giris: 'İç kulaktaki iki dalı ayırt edin. Santral görünümde koklear liflerin başlıca çapraz bağlantısını ve kortekse uzanan yolu izleyin. [[K5 s. 279–281]]',
    gorunumler: [
      gorunum('labirent', 683, 'İç kulak', [
        { x: 622, y: 524, ad: 'Koklea', metin: 'Koklear lifler bipolar spiral ganglion hücrelerinin merkezi uzantılarıdır. [[K5 s. 280]]' },
        { x: 758, y: 392, ad: 'Koklear bölüm', metin: 'Lezyonunda işitme kaybına tinnitus eşlik edebilir. [[K5 s. 281]]' },
        { x: 698, y: 333, ad: 'Vestibüler bölüm', metin: 'Denge bilgisini medulladaki vestibüler çekirdeklere taşır. [[K5 s. 281]]' },
        { x: 465, y: 338, ad: 'Vestibüler labirent', metin: 'Bu bölgede veya vestibüloserebellar yolda lezyon vertigo, ataksi ve nistagmus yapar. [[K5 s. 281]]' }
      ]),
      gorunum('isitme-yolu', 683, 'Santral işitme yolu', [
        { x: 349, y: 578, ad: 'Koklear liflerin girişi', metin: 'Lifler medullanın lateralinde dorsal ve ventral koklear çekirdeklere ulaşır. [[K5 s. 280]]' },
        { x: 484, y: 554, ad: 'Trapezoid cisim', metin: 'Ventral koklear çekirdekten gelen lifler ponsun ventral bölümünde karşıya geçer. [[K5 s. 280]]' },
        { x: 583, y: 450, ad: 'Lateral lemniskus', metin: 'İşitme lifleri inferior kollikulusa veya medial genikulat cisme doğru yükselir. [[K5 s. 280]]' },
        { x: 616, y: 277, ad: 'Medial genikulat cisim', metin: 'Buradan çıkan lifler işitme radyasyonuna katılır. [[K5 s. 280–281]]' },
        { x: 795, y: 312, ad: 'İşitme radyasyonu', metin: 'Lifler laterale yelpazelenerek süperior temporal girustaki işitme korteksine ulaşır. [[K5 s. 280–281]]' }
      ])
    ]
  });
})();
