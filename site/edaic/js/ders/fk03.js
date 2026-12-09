(() => {
  'use strict';
  const VIZ = window.VIZ;
  const n = (v) => v.toLocaleString('tr-TR', { maximumFractionDigits: 4 });
  const eksen = (max, ad, adimlar) => ({ min: 0, max, ad, adimlar });
  const grafik = { vb: [570, 285], vbDar: [340, 265] };
  const oran = { id: 'u', ad: 'Basınç eksenindeki konum', min: 0, max: 1, adim: 0.01, deger: 0.5 };
  const secim = (ad, liste) => ({ id: 'tur', ad, liste: liste.map(([d, ad]) => ({ d, ad })) });

  // Seçilen ölçümü iki eksene izdüşür.
  const izd = (S, X, Y, x, y) => S.cizgi([ [X(0), Y(y)], [X(x), Y(y)], [X(x), Y(0)] ],
    { renk: 'muted', kesik: true, w: 1.3 });

  VIZ.fk03_is = (el) => SEKIL.grafik(el, {
    ...grafik, baslik: 'Sabit 1 N kuvvet altında iş',
    x: eksen(1, 'Alınan yol (m)', [0, 1]), y: eksen(1, 'İş (J)', [0, 1]),
    param: [{ id: 'd', ad: 'Alınan yol', min: 0, max: 1, deger: 1, adim: 0.01, birim: 'm' }],
    ek: (S, { d }, X, Y) => izd(S, X, Y, d, d)
      + S.t(X(0.42), Y(0.65), 'W = F · d', { a: 'middle', c: 'b k', renk: 'accent' }),
    egriler: [{ f: (d) => d }], noktalar: ({ d }) => [{ x: d, y: d }],
    okuma: ({ d }) => `1 N × ${n(d)} m = <b>${n(d)} J</b> iş. [[K6 s. 43–46]]`,
  });

  const verim = {
    ampul: [2, 'Görünür ışık', '[[K6 s. 45]]'], kas: [10, 'Mekanik iş', '[[K6 s. 51]]'], kalp: [10, 'Mekanik iş', '[[K6 s. 54]]'],
  };
  const yararli = (girdi, tur) => girdi * verim[tur][0] / 100;
  VIZ.fk03_verim = (el) => SEKIL.grafik(el, {
    ...grafik, baslik: 'Girdi enerjisinin yararlı çıktıya ve ısıya dönüşümü',
    x: eksen(1, 'Girdi enerjisi (J)', [0, 1]), y: eksen(1, 'Çıktı enerjisi (J)', [0, 1]),
    secenek: secim('Sistem', [ ['ampul', 'Tungsten ampul'], ['kas', 'Solunum kasları'], ['kalp', 'Kalp'] ]),
    param: [{ id: 'girdi', ad: 'Girdi enerjisi', min: 0, max: 1, adim: 0.01, deger: 1, birim: 'J' }],
    egriler: [
      { f: (x, p) => x - yararli(x, p.tur), ad: 'Isı', renk: 'clin', kesik: true, adYer: 0.58 },
      { f: (x, p) => yararli(x, p.tur), renk: 'accent' },
    ],
    noktalar: ({ girdi, tur }) => [
      { x: girdi, y: girdi - yararli(girdi, tur), renk: 'clin' },
      { x: girdi, y: yararli(girdi, tur) },
    ],
    ek: (S, { tur }, X, Y) => S.t(X(0.52), Y(yararli(0.52, tur)) - 10, verim[tur][1],
      { a: 'middle', c: 'b k', renk: 'accent' }),
    okuma: ({ girdi, tur }) => {
      const [pay, ad, kaynak] = verim[tur], cikti = yararli(girdi, tur);
      return `${n(girdi)} J girdi için ${ad.toLocaleLowerCase(document.documentElement.lang || 'tr')} ≈ <b>${n(cikti)} J</b> (%${pay}), ısı ≈ <b>${n(girdi - cikti)} J</b> (%${100 - pay}). ${kaynak}`;
    },
  });

  VIZ.fk03_koruk = (el) => SEKIL.cizim(el, {
    baslik: 'Körük ile akciğer arasındaki bağlantı', giris: 'Bir parçaya dokunup inspirasyondaki rolünü okuyun. [[K6 s. 46–48]]',
    gorunumler: [{ ad: 'İnspirasyon düzeneği', resim: 'img/fizik/03-koruk.webp', en: 1024, boy: 683, noktalar: [
      { x: 185, y: 230, ad: 'Hareketli yüz', metin: 'Yüzeye etki eden kuvvetin yüzey alanına oranı körük basıncını verir. [[K6 s. 46]]' },
      { x: 195, y: 365, ad: 'Körük', metin: 'Körüğün kesit alanıyla hareket mesafesinin çarpımı verilen gaz hacmidir. [[K6 s. 46–47]]' },
      { x: 742, y: 116, ad: 'Gaz yolu', metin: 'İnspirasyonda basınç farkı gazı ventilatörden akciğere doğru hareket ettirir. [[K6 s. 46–47]]' },
      { x: 909, y: 459, ad: 'Akciğer', metin: 'Hava yolu direnci nedeniyle akciğerdeki basınç körüktekinden daha yavaş yükselir. [[K6 s. 47–48]]' },
    ] }],
  });

  VIZ.fk03_alan = (el) => SEKIL.grafik(el, {
    ...grafik, baslik: 'Körüğün yaptığı iş', x: eksen(0.8, 'Körük basıncı (kPa)', [0, 0.8]),
    y: eksen(450, 'Hacim (mL)', [0, 450]),
    param: [{ id: 'v', ad: 'Verilen hacim', min: 0, max: 450, deger: 450, adim: 1, birim: 'mL' }],
    ek: (S, { v }, X, Y) => {
      const ust = Y(v), alt = Y(0);
      return S.cizgi([ [X(0), alt], [X(0.8), alt], [X(0.8), ust], [X(0), ust], [X(0), alt] ],
        { dolgu: 'accent-soft', renk: 'accent' })
        + S.t(X(0.4), alt - ust > 45 ? (ust + alt) / 2 : ust - 12, `W = ${n(0.8 * v / 1000)} J`, { a: 'middle', c: 'b' })
        + (alt - ust > 25 ? S.ok([ [X(0.8), alt - 2], [X(0.8), (alt + ust) / 2] ], { renk: 'accent' }) : '');
    },
    okuma: ({ v }) => `0,8 kPa × ${n(v / 1000)} L = <b>${n(0.8 * v / 1000)} J</b>. [[K6 s. 46–48]]`,
  });

  // Ortak uçları olan iki nitel dal. Eğriler hastaya ait örneklenmiş veri değildir.
  const dal = (u, isaret) => u + isaret * 0.65 * u * (1 - u);
  VIZ.fk03_dongu = (el) => SEKIL.grafik(el, {
    ...grafik, baslik: 'Körük dikdörtgeni ve akciğer döngüsü', x: eksen(1, 'Basınç (göreli)', []),
    y: eksen(1, 'Hacim (göreli)', []), param: [oran],
    ek: (S, p, X, Y) => {
      const kol = (sign) => Array.from({ length: 61 }, (_, i) => [X(i/60), Y(dal(i/60, sign))]);
      const ust = kol(1), alt = kol(-1);
      return S.kutu(X(0), Y(1), X(1)-X(0), Y(0)-Y(1), { r: 0, renk: 'warn', dolgu: 'warn-soft' })
        + S.cizgi([...ust, ...alt.slice().reverse()], { dolgu: 'clin-soft', renk: 'none' })
        + S.cizgi(ust, { renk: 'clin' })
        + S.cizgi(alt, { renk: 'accent', kesik: true })
        + S.cizgi([[X(p.u), Y(0)], [X(p.u), Y(1)]], { renk: 'muted', kesik: true, w: 1 })
        + [1, -1].map((sign) => S.daire(X(p.u), Y(dal(p.u, sign)), 5, { dolgu: sign === 1 ? 'clin' : 'accent' })).join('');
    },
    okuma: ({ u }) => u === 0 || u === 1 ? 'Uç noktada akım durur; körük ve akciğer basınçları eşittir. [[K6 s. 48]]' :
      'Dikey çizgi aynı basınçta kesikli inspirasyon kolunu aşağıda, sürekli ekspirasyon kolunu yukarıda keser. [[K6 s. 48–49]]',
  });

  VIZ.fk03_egim = (el) => SEKIL.grafik(el, {
    ...grafik, baslik: 'Kompliyans ve gereken basınç', x: eksen(1, 'Basınç değişimi (göreli)', []),
    y: eksen(1, 'Hacim değişimi (göreli)', []),
    secenek: secim('Kompliyans', [['y', 'Yüksek'], ['d', 'Düşük']]),
    egriler: [
      { f: (x) => x, renk: 'accent' },
      { f: (x) => x * 0.5, renk: 'clin', kesik: true },
    ],
    ek: (S, { tur }, X, Y) => {
      const x = X(tur === 'y' ? 0.45 : 0.9);
      return S.t(X(0.65), Y(0.85), 'Yüksek C', { a: 'middle', c: 'b k', renk: 'accent' })
        + S.t(X(0.67), Y(0.16), 'Düşük C', { a: 'middle', c: 'b k', renk: 'clin' })
        + S.t(X(0.03), Y(0.45) - 7, 'Hedef hacim', { c: 'k m' })
        + S.ok([ [x, Y(0.45)], [x, Y(0)] ], { renk: tur === 'y' ? 'accent' : 'clin' });
    },
    yatay: () => [{ y: 0.45 }], noktalar: ({ tur }) => [{ x: tur === 'y' ? 0.45 : 0.9, y: 0.45, renk: tur === 'y' ? 'accent' : 'clin' }],
    okuma: ({ tur }) => tur === 'y' ? 'Dik eğimde hedef hacme daha küçük bir basınç artışıyla ulaşılır. [[K6 s. 49–50]]' :
      'Eğim azaldığında aynı hacme ulaşmak için basıncı daha fazla artırmak gerekir. [[K6 s. 49–50]]',
  });

  VIZ.fk03_soluk = (el) => SEKIL.grafik(el, {
    ...grafik, baslik: 'Mekanik solunum gücü', x: eksen(15, 'Solunum sayısı (/dk)', [0, 15]),
    y: eksen(900, 'Güç (mW)', [0, 90, 900]),
    param: [{ id: 'f', ad: 'Solunum sayısı', min: 0, max: 15, deger: 15, adim: 1, birim: '/dk' }],
    egriler: [
      { f: (f) => 60 * f, renk: 'clin', kesik: true },
      { f: (f) => 6 * f, ad: 'Mekanik çıktı', adYer: 0.58 },
    ],
    ek: (S, p, X, Y) => S.t(X(7), Y(670), 'Metabolik girdi', { a: 'middle', c: 'b k', renk: 'clin' }),
    noktalar: ({ f }) => [{ x: f, y: 6 * f }, { x: f, y: 60 * f, renk: 'clin' }],
    okuma: ({ f }) => `Mekanik çıktı <b>${6*f} mW</b>; yaklaşık %10 verimde gereken metabolik girdi <b>${60*f} mW</b>. [[K6 s. 51]]`,
  });

  VIZ.fk03_akim = (el) => SEKIL.grafik(el, {
    ...grafik, baslik: 'Akım katına göre güç katı', x: { min: 1, max: 2, ad: 'Akım / başlangıç akımı', adimlar: [1, 2] },
    y: eksen(8, 'Güç / başlangıç gücü', [1, 4, 8]),
    param: [{ id: 'q', ad: 'Akım oranı', min: 1, max: 2, deger: 2, adim: 0.05 }],
    egriler: [{ f: (x) => x ** 2, renk: 'accent' }, { f: (x) => x ** 3, renk: 'clin', kesik: true }],
    ek: (S, p, X, Y) => S.t(X(1.71), Y(1.7), 'Laminer · Q²', { a: 'middle', c: 'k', renk: 'accent' })
      + S.t(X(1.65), Y(6.6), 'Türbülanslı · Q³', { a: 'middle', c: 'k', renk: 'clin' }),
    noktalar: ({ q }) => [{ x: q, y: q ** 2 }, { x: q, y: q ** 3, renk: 'clin' }],
    okuma: ({ q }) => `Akım ${n(q)} katına çıktığında güç, laminer akımda (sürekli) ${n(q ** 2)} katına, türbülanslı akımda (kesikli) ${n(q ** 3)} katına çıkar; aşağıdaki düzeltmeye bakın. [[K6 s. 52]]`,
  });

  // Hacim ve basınç göreli. Kaydırıcı dört dalı sırayla tarar, zaman ölçeği vermez.
  const evreler = ['Dolum', 'Sabit hacimde kasılma', 'Ejeksiyon', 'Sabit hacimde gevşeme'];
  function kalpNoktasi(evre, u) {
    switch (evre) {
      case 0: return [0.12 + 0.75 * u, 0.08 + 0.09 * u ** 3];
      case 1: return [0.87, 0.17 + 0.58 * u];
      case 2: return [0.87 - 0.75 * u, 0.75 - 0.13 * u + 0.83 * u * (1 - u)];
      default: return [0.12, 0.62 - 0.54 * u];
    }
  }
  const kalpEvresi = (sira) => Math.min(3, Math.floor(sira * 4));
  VIZ.fk03_kalp = (el) => SEKIL.grafik(el, {
    ...grafik, baslik: 'Sol ventrikül basınç–hacim döngüsü', x: eksen(1, 'Ventrikül hacmi', []), y: eksen(1, 'Ventrikül basıncı', []),
    param: [{ id: 'sira', ad: 'Çevrim boyunca ilerle', min: 0, max: 1, deger: 0, adim: 0.01 }],
    ek: (S, { sira }, X, Y) => {
      const evre = kalpEvresi(sira);
      const nokta = (i, u) => {
        const [x, y] = kalpNoktasi(i, u);
        return [X(x), Y(y)];
      };
      const dallar = evreler.map((_, i) => Array.from({ length: 31 }, (_, k) => nokta(i, k / 30)));
      const [x, y] = nokta(evre, sira * 4 - evre);
      return S.cizgi(dallar.flat(), { dolgu: 'clin-soft', renk: 'clin' })
        + S.cizgi(dallar[evre], { renk: 'accent', w: 4 })
        + dallar.map((dal, i) => S.ok(dal.slice(13, 16), { renk: i === evre ? 'accent' : 'clin' })).join('')
        + S.t(X(0.5), Y(0.4), evreler[evre], { a: 'middle', c: 'b k' })
        + S.daire(x, y, 6, { dolgu: 'accent', renk: 'paper' });
    },
    okuma: ({ sira }) => [
      'Dolum sırasında nokta sağa ilerler ve ventrikül hacmi artar.',
      'Kasılmanın başında hacim sabit kalırken basınç yükselir.',
      'Kan ventrikülden çıkarken nokta üst dal boyunca sola ilerler.',
      'Gevşemenin başında hacim sabit kalırken basınç düşer.',
    ][kalpEvresi(sira)] + ' [[K6 s. 53]]',
  });
})();
