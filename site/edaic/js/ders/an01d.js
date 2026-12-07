(function () {
  'use strict';
  const VIZ = window.VIZ;

  function gorunum(ad, dosya, boy, noktalar, kirp) {
    return {
      ad, resim: 'img/anatomi/01d-' + dosya + '.webp', en: 1024, boy, kirp,
      noktalar: noktalar.map(([x, y, ad, metin]) => ({ x, y, ad, metin })),
    };
  }

  VIZ.an01d_duzey = el => SEKIL.cizim(el, {
    baslik: 'Krikoid, bifurkasyon ve omur düzeyleri',
    giris: 'Ön taraf soldadır. Krikoidin alt kenarını ve trakeanın çatallanmasını arkadaki omur gövdeleriyle eşleştirin. [[K5 s. 42]]',
    gorunumler: [gorunum('Yandan', 'duzey', 1536, [
      [351, 212, 'Krikoidin alt kenarı', 'Trakea burada, C6 düzeyinde başlar. [[K5 s. 42]]'],
      [595, 174, 'C6', 'Çizimdeki en üst omur gövdesi trakeanın başlangıç düzeyini gösterir. [[K5 s. 42]]'],
      [323, 1054, 'Bifurkasyon', 'Korunmuş kadavrada çatallanma manubriosternal bileşke ve T4 düzeyindedir. [[K5 s. 42]]'],
      [609, 1040, 'T4 · Kadavra', 'Bu omurdan öne doğru bakıldığında bifurkasyonla aynı düzeyde sternum açısı görülür. [[K5 s. 42]]'],
      [613, 1231, 'T5 · Ayakta', 'Dik çekilmiş oblik grafide trakeanın alt ucu T5’e kadar inebilir. [[K5 s. 42]]'],
      [618, 1414, 'T6 · Tam inspirasyon', 'Ayakta tam inspirasyonda bifurkasyon bu düzeye kadar inebilir. [[K5 s. 42]]'],
    ])],
  });

  VIZ.an01d_brons = el => SEKIL.cizim(el, {
    baslik: 'Lob dallarına kadar ana bronşlar',
    giris: 'Hastanın sağı görüntünün solundadır. Çatallanmadan başlayıp her iki tarafta ilk lob dalına kadar ilerleyin. [[K5 s. 43]] [[K5 s. 46–47]]',
    gorunumler: [gorunum('Önden', 'brons', 1024, [
      [506, 315, 'Distal trakea', 'Fibroelastik doku trakeanın C biçimli kıkırdaklarını birbirine bağlar. [[K5 s. 42]]'],
      [499, 433, 'Bifurkasyon', 'İki ana bronşun ayrıldığı yerde karina lümene doğru sagittal bir kabartı yapar. [[K5 s. 42–43]]'],
      [446, 475, 'Sağ ana bronş', 'Daha geniş ve kısa olan sağ ana bronş düşeyle 25° yapar. [[K5 s. 46]]'],
      [351, 498, 'Sağ üst lob bronşu', 'Sağ üst lob dalı bifurkasyondan yaklaşık 2,5 cm sonra ayrılır. [[K5 s. 46]]'],
      [597, 510, 'Sol ana bronş', 'Sol ana bronş düşeyle 45° yapar ve 5 cm uzunluğundadır. [[K5 s. 46–47]]'],
      [733, 546, 'Sol üst lob bronşu', 'Karina ile sol üst lob bronşu arasındaki 5 cm’lik mesafe, endobronşiyal tüpün kaflı ucuna yeterli yer bırakır. [[K5 s. 47]]'],
    ])],
  });

  const kaslar = [
    [298, 552, 'Eksternal interkostal', 'Dış tabakanın lifleri üst kaburgadan alt kaburgaya doğru öne ve aşağı iner. [[K5 s. 52]]'],
    [445, 558, 'İnternal interkostal', 'Orta tabakanın lifleri aşağı ve arkaya uzanır. [[K5 s. 52]]'],
    [600, 582, 'En iç interkostal', 'Yan duvarda demet, en iç tabakayı internal interkostal kastan ayırır. [[K5 s. 53]]'],
  ];
  const demet = [
    [577, 297, 'Ven', 'Kaburga oluğunda ven, arterin üstündedir. [[K5 s. 53–54]]'],
    [574, 363, 'Arter', 'Arter, ven ile sinir arasında seyreder. [[K5 s. 53]]'],
    [570, 429, 'Sinir', 'İnterkostal sinir demetin en altındadır. [[K5 s. 53]]'],
  ];
  VIZ.an01d_aralik = el => SEKIL.cizim(el, {
    baslik: 'İnterkostal kaslar ve kaburga oluğu',
    giris: 'Kesitte soldan sağa üç kas tabakasını, oluk ayrıntısında ise damarlarla sinirin sırasını izleyin. [[K5 s. 51–53]]',
    gorunumler: [
      gorunum('Kas katmanları', 'aralik', 1024, [
        [476, 155, 'Üst kaburga', 'Kaburganın alt kenarındaki oluk interkostal demeti korur. [[K5 s. 53]]'],
        ...kaslar,
      ], [135, 0, 650, 1024]),
      gorunum('Oluk ayrıntısı', 'aralik', 1024, demet, [365, 135, 368, 405]),
    ],
  });

  VIZ.an01d_damar = el => SEKIL.cizim(el, {
    baslik: 'Bir interkostal aralığın posterior ve anterior arterleri',
    giris: 'Bir aralığın düzeni gösteriliyor. Arkada aortadan ayrılan dalı, önde internal torasik arterden gelen iki dala kadar izleyin. [[K5 s. 54]]',
    gorunumler: [gorunum('İç yüzden', 'damar', 437, [
      [90, 195, 'Torasik aorta', 'Üçüncü ile on birinci posterior interkostal arterler torasik aortadan çıkar. [[K5 s. 54]]'],
      [171, 149, 'Posterior interkostal arter', 'Posterior arterden bir kollateral dal ayrılır. [[K5 s. 54]]'],
      [261, 251, 'Kollateral dal', 'Kollateral dal üst dokuz aralıkta anterior interkostal arterlerden biriyle birleşir. [[K5 s. 54]]'],
      [870, 166, 'Üst anterior dal', 'Önden gelen iki arterden biri posterior interkostal arterle birleşir. [[K5 s. 54]]'],
      [869, 275, 'Alt anterior dal', 'Diğer anterior dal kollateral dalla birleşir. [[K5 s. 54]]'],
      [952, 351, 'İnternal torasik arter', 'İlk altı aralıktaki anterior arter çiftleri internal torasik arterden çıkar. [[K5 s. 54]]'],
    ])],
  });

  VIZ.an01d_blok = el => SEKIL.cizim(el, {
    baslik: 'İnterkostal blokta iğne ve sinir komşuluğu',
    giris: 'Solda cilt, sağda plevra ve akciğer görülür. İğne ucunu kaburga oluğundaki sarı sinirle ilişkilendirin. [[K5 s. 51–53]] [[K5 s. 56]]',
    gorunumler: [gorunum('Kaburga açısında kesit', 'blok', 1024, [
      [324, 355, 'Palpasyon · Kaburga', 'Oturur, lateral veya pron hastada kaburga açısı düzeyi seçilir. Cilt altı infiltrasyonundan sonra alt kenar palpe edilir ve deri hafifçe sefalade kaydırılır. [[K5 s. 56]]'],
      [435, 433, 'Kemik teması · Alt kenar', 'Kısa hipodermik iğne kaburganın alt kenarına doğru kemikle temas edene kadar ilerletilir. [[K5 s. 56]]'],
      [577, 481, 'İğne · Alt kenarı geçiş', 'İğne alt kenardan sıyrıldıktan sonra hafifçe sefalade doğru 3–5 mm ilerletilir. [[K5 s. 56]]'],
      [624, 456, 'Sinir komşuluğu', 'Damar içi yerleşimi dışlamak için dikkatle aspirasyon yapılır, ardından 3–5 mL lokal anestezik verilir. [[K5 s. 56]]'],
      [649, 369, 'Üstteki damarlar', 'Olukta yukarıdan aşağıya ven, arter ve sinir sıralanır. [[K5 s. 53]]'],
    ])],
  });

  VIZ.an01d_yansima = el => SEKIL.cizim(el, {
    baslik: 'Plevra yansıması ve yüzey izdüşümleri',
    giris: 'Önce akciğerin alt kenarı ile plevranın alt kenarı arasındaki resesi bulun. Ardından üç kemik izdüşümünü ayrı görünümlerde inceleyin. [[K5 s. 48–49]]',
    gorunumler: [
      gorunum('Plevral reses', 'reses', 1088, [
        [532, 848, 'Akciğerin alt kenarı', 'Sakin solunumda akciğer plevral kesenin en alt bölümünü doldurmaz. [[K5 s. 49]]'],
        [646, 888, 'Kostodiyafragmatik reses', 'Kostal ve diyafragmatik plevranın temas ettiği yarık biçimli boşluktur. Zorlu inspirasyonda akciğerin genişlediği yedek alandır. [[K5 s. 49]]'],
        [401, 878, 'Diyafram kubbesi', 'Pariyetal plevranın alt kenarı diyaframın göğüs duvarına tutunma çizgisine kadar uzanmaz. [[K5 s. 49]]'],
      ]),
      gorunum('Ön', 'yansima', 428, [
        [90, 316, '8. kaburga', 'Önde plevranın alt kenarı midklaviküler hatta sekizinci kaburgayı keser. [[K5 s. 49]]'],
      ], [0, 0, 350, 428]),
      gorunum('Yan', 'yansima', 428, [
        [500, 361, '10. kaburga', 'Alt kenarın en alçak noktası midaksiller hatta onuncu kaburga düzeyindedir. [[K5 s. 49]]'],
      ], [355, 0, 295, 428]),
      gorunum('Arka', 'yansima', 428, [
        [832, 366, 'T12 spinöz çıkıntısı', 'Plevranın alt kenarı arkada T12 spinöz çıkıntısına ulaşır. Kostovertebral açıda kostal kenarın biraz altına sarkar. [[K5 s. 49]]'],
      ], [650, 0, 374, 428]),
    ],
  });

  VIZ.an01d_ucgen = el => SEKIL.cizim(el, {
    baslik: 'Yan göğüs duvarında güvenli üçgenin yüzey sınırları',
    giris: 'Ön taraf soldadır. Kolu kaldırılmış tarafta iki kas kenarını izleyin. Renkli alanın tabanı beşinci interkostal aralıktan geçer. [[K5 s. 50]]',
    gorunumler: [gorunum('Yan göğüs duvarı', 'ucgen', 1024, [
      [587, 326, 'Tepe · Aksillanın altı', 'Üçgenin tepesi aksillanın hemen altındadır. [[K5 s. 50]]'],
      [403, 469, 'Ön sınır · Pektoralis majör', 'Pektoralis majörün lateral kenarı üçgeni önden sınırlar. [[K5 s. 50]]'],
      [608, 470, 'Arka sınır · Latissimus dorsi', 'Latissimus dorsinin ön kenarı üçgeni arkadan sınırlar. [[K5 s. 50]]'],
      [480, 541, 'Taban · 5. interkostal aralık', 'Beşinci interkostal aralıktan geçen yatay çizgi üçgenin tabanını oluşturur. [[K5 s. 50]]'],
    ])],
  });
})();
