(function () {
  'use strict';
  const VIZ = window.VIZ;

  // Dar ekranda bile uzun etiketler iki satırda kalır.
  function satirlar(ad) {
    const satir = [''];
    for (const kelime of ad.split(' ')) {
      const i = satir.length - 1;
      if (satir[i] && satir[i].length + kelime.length > 23) satir.push(kelime);
      else satir[i] += (satir[i] ? ' ' : '') + kelime;
    }
    return satir;
  }

  function akis(S, dugum) {
    const x = S.w / 2;
    return dugum.map((ad, i) => {
      const y = 10 + i * 75;
      const ok = i ? S.ok([ [x, y - 23], [x, y - 2] ], { renk: 'accent' }) : '';
      return ok + S.kutu(x - 146, y, 292, 50, {
        yazi: satirlar(ad), dolgu: i === 2 ? 'accent-soft' : 'paper', renk: i === 2 ? 'accent' : 'line',
      });
    }).join('');
  }

  function dallan(el, key, baslik, ciz = (S, d) => akis(S, d.dugum)) {
    const dallar = AG01A_DALLAR[key];
    return SEKIL.sahne(el, {
      baslik, vb: [480, 220], vbDar: [340, 220],
      secenek: { id: 'dal', ad: baslik, liste: dallar.map((d, i) => ({ d: String(i), ad: d.ad })) },
      ciz: (S, t, p) => ciz(S, dallar[p.dal]),
      metin: (p) => dallar[p.dal].metin,
    });
  }

  VIZ.ag01a_basvuru = (el) => dallan(el, 'basvuru', 'Başvurudan sonra klinik seyir');
  VIZ.ag01a_sinif = (el) => dallan(el, 'sinif', 'Sınıflama ölçütü');
  VIZ.ag01a_kaynak = (el) => dallan(el, 'kaynak', 'Ağrının doku kaynağı');
  VIZ.ag01a_yansima = (el) => SEKIL.sahne(el, {
    baslik: 'Pariyetal ağrının yansıması', vb: [480, 220], vbDar: [340, 220],
    secenek: { id: 'yer', ad: 'Diyafram yüzeyi', liste: [
      { d: 'merkez', ad: 'Merkez' }, { d: 'cevre', ad: 'Çevre' },
    ] },
    ciz: (S, t, p) => akis(S, p.yer === 'merkez'
      ? ['Merkezi pariyetal yüzey', 'Yansıyan ağrı', 'Boyun ve omuz · C4']
      : ['Periferik pariyetal yüzey', 'Yansıyan ağrı', 'Göğüs veya üst karın duvarı']),
    metin: p => p.yer === 'merkez'
      ? 'Diyafram merkezindeki pariyetal ağrı boyun ve omuza yansıyabilir. [[K7 s. 1972]] Kutanöz karşılığı C4’tür. [[K7 s. 1973]]'
      : 'Periferik pariyetal yüzeylerden gelen ağrı göğüs veya üst karın duvarında hissedilebilir. [[K7 s. 1972]]',
  });
  VIZ.ag01a_kronik = (el) => dallan(el, 'kronik', 'Kronik ağrıda mekanizma');
  VIZ.ag01a_yol = (el) => SEKIL.adim(el, {
    baslik: 'Klasik yolda üç nöron', vb: [480, 220], vbDar: [340, 220], oto: false,
    adimlar: AG01A_DALLAR.yol.map(d => ({ ad: d.ad, metin: d.metin, ciz: S => akis(S, d.dugum) })),
  });
  VIZ.ag01a_lif = (el) => dallan(el, 'lif', 'Arka boynuza gelen lifler', (S, dal) => {
    const x = S.w / 2;
    const sol = x - 80;
    const sag = x + 80;
    return S.kutu(x - 105, 16, 210, 48, { yazi: dal.dugum[0] })
      + S.ok([ [x, 64], [x, 90], [sol, 90], [sol, 125] ], { renk: 'accent', w: 3 })
      + S.ok([ [x, 90], [sag, 90], [sag, 125] ], { renk: 'muted', kesik: true })
      + S.kutu(sol - 72, 128, 144, 54, { yazi: dal.dugum[1], renk: 'accent', dolgu: 'accent-soft' })
      + S.kutu(sag - 72, 128, 144, 54, { yazi: dal.dugum[2] });
  });
  VIZ.ag01a_hedef = (el) => dallan(el, 'hedef', 'Spinotalamik hedefler');
  VIZ.ag01a_ipuclari = (el) => dallan(el, 'ipuclari', 'Klinik değerlendirme');
  VIZ.ag01a_korteks = (el) => SEKIL.cizim(el, {
    baslik: 'Sol hemisferin dış yüzü', giris: 'Ön kutbu solda gösterilen hemisferde renkli kıvrımı ve ön komşusunu seçin. [[K7 s. 1977]]',
    gorunumler: [{ ad: 'Sol lateral', resim: 'img/agri/01a-korteks.webp', en: 1024, boy: 683,
      noktalar: [
        { x: 549, y: 217, ad: 'Postsantral girus', metin: 'Pariyetal lobdaki bu kıvrım primer somatosensoriyel alanı taşır. [[K7 s. 1977]]' },
        { x: 480, y: 217, ad: 'Presantral girus', metin: 'Santral sulkusun önündeki bu kıvrım primer motor alanı taşır. [[K7 s. 1977]]' },
        { x: 570, y: 106, ad: 'Santral sulkus', metin: 'Rolando oluğu, öndeki motor kıvrımı arkadaki duyusal kıvrımdan ayırır. [[K7 s. 1977]]' },
      ],
    }],
  });
})();
