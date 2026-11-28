(function () {
  'use strict';
  const VIZ = window.VIZ;
  // Aynı dal içinde üst kutu gözlemi, alt kutu çıkarımı veya müdahaleyi gösterir.
  function ikili(S, ust, alt) {
    const x = 14, w = S.w - 2 * x, orta = S.w / 2;
    return S.kutu(x, 12, w, 52, {yazi: ust, dolgu: 'basic-soft', renk: 'basic'}) +
      S.ok([[orta, 65], [orta, 86]], {renk: 'accent'}) +
      S.kutu(x, 89, w, 56, {yazi: alt, dolgu: 'clin-soft', renk: 'clin'});
  }

  function dallar(el, id, baslik, kutular) {
    const secimler = KL26_OKUMA[id];
    return SEKIL.sahne(el, {
      vb: [390, 158], vbDar: [320, 158], baslik,
      secenek: {id: 'dal', ad: baslik, liste: secimler.map(([ad], i) => ({d: String(i), ad}))},
      ciz: (S, t, p) => ikili(S, ...kutular[p.dal]),
      metin: (p) => secimler[p.dal][1]
    });
  }

  VIZ.kl26_isi = (el) => SEKIL.adim(el, {
    baslik: 'Çekirdek sıcaklığın zamana göre örnek seyri', vb: [390, 200], vbDar: [320, 200], oto: false,
    adimlar: KL26_OKUMA.isi.map(([ad, metin]) => ({ad, metin})),
    ortak: (S, i) => {
      const w = S.w, noktalar = [[46, 43], [46 + (w - 70) / 7, 109], [46 + 4 * (w - 70) / 7, 142], [w - 24, 142]];
      const adlar = ['Çekirdekten perifere', 'Çevreye ısı kaybı', 'Üretim = kayıp'];
      return S.ok([[43, 157], [43, 32]], {renk: 'muted'}) +
        S.ok([[43, 157], [w - 12, 157]], {renk: 'muted'}) +
        S.t(20, 21, 'Çekirdek sıcaklık (°C)') + S.t(w - 8, 196, 'Saat', {a:'end'}) +
        [37,35,34].map((v,k) => S.t(36, [48,114,147][k], String(v), {a:'end'})).join('') +
        [1,4,7].map((v,k) => S.t(noktalar[k+1][0], 175, String(v), {a:'middle'})).join('') +
        S.cizgi(noktalar, {renk: 'line', w: 4}) +
        S.cizgi(noktalar.slice(i, i + 2), {renk: 'accent', w: 5}) +
        S.t(w - 15, 66, adlar[i], {a:'end', c:'b'});
    }
  });

  VIZ.kl26_isitma = (el) => SEKIL.cizim(el, {
    baslik:'Basınçlı sıcak hava sistemi', giris:'Cihazın ameliyat öncesi ve sonrası kullanımını görmek için bir nokta seçin. [[K7 s. 2295–2296]]',
    gorunumler:[{ad:'Isıtma sistemi', resim:'img/klinik/26-isitma.webp', en:1024, boy:512,
      noktalar:KL26_OKUMA.isitma.map(([ad, metin], i) => ({ad, metin, x: i ? 670 : 86, y: i ? 241 : 261}))}]
  });

  VIZ.kl26_kas = (el) => SEKIL.adim(el, {
    vb:[390, 157], vbDar:[320, 157], baslik:'Kalsiyum salınmasından metabolik krize', oto:false,
    adimlar: KL26_OKUMA.kas.map(([ad, metin], i) => ({
      ad, metin, ciz:(S) => ikili(S, ['Tetikleyici ajan','Hücre içinde Ca²⁺ artışı','Sürekli kasılma'][i],
        ['Retikulumdan Ca²⁺ salınması','Troponin inhibisyonunun kalkması',['ATPaz etkinliği ↑','O₂ tüketimi ↑  ·  CO₂ üretimi ↑']][i])
    }))
  });

  VIZ.kl26_bulgu = (el) => dallar(el,'bulgu','Bir monitör veya laboratuvar bulgusu seçin',[
    ['Ventilasyon değişmedi','Soluk sonu CO₂ iki–üç katına çıkar'],
    ['Sempatik aşırı etkinlik',['Taşiaritmi ve hipertansiyon','Ardından hipotansiyon olabilir']],
    ['Kas yıkımı',['Miyoglobinüri ve yüksek CK','CK zirvesi genellikle 12–18 saat']]
  ]);

  VIZ.kl26_kriz = (el) => dallar(el,'kriz','Krizde klinik durumu seçin',[
    ['MH şüphesi',['Tetikleyiciyi kes · Yardım çağır','%100 O₂ + dantrolen IV']],
    ['Süren metabolik asidoz',['İntravenöz sodyum bikarbonat','Hiperkarbi ağırlaşır']],
    ['Erişkinde ağır hiperkalemi',['Dekstroz 25–50 g IV','Regüler insülin 10–20 ünite IV']],
    ['Ateş',['Yüzeyden soğutma','Soğuk sıvı ve buzlu salinle lavaj']],
    ['Belirtiler kontrol altında',['Dantrolen 1 mg/kg IV','6 saatte bir, 24–48 saat']]
  ]);

  VIZ.kl26_doz = (el) => SEKIL.adim(el, {
    vb:[390, 170], vbDar:[320, 170], baslik:'Atak sürerken biriken akut dantrolen dozu', oto:false,
    adimlar:KL26_OKUMA.doz.map(([ad, metin]) => ({ad, metin})),
    ortak:(S, i) => {
      const w = (S.w - 48) / 4;
      let svg = S.t(14, 28, 'Her blok 2,5 mg/kg IV', {c:'b'});
      for (let j = 0; j < 4; j++) {
        svg += S.kutu(14 + j * (w + 6), 45, w, 42, {
          dolgu:j <= i ? 'accent-soft' : 'paper', renk:j <= i ? 'accent' : 'line',
          yazi:j <= i ? '2,5' : '—'
        });
      }
      return svg + S.t(14, 119, 'Toplam ' + ['2,5', '5', '7,5', '10'][i] + ' mg/kg', {c:'b'}) +
        S.t(14, 149, i === 0 ? 'İlk uygulama' : 'İlk dozdan ' + i * 5 + ' dakika sonra');
    }
  });

  VIZ.kl26_trismus = (el) => dallar(el,'trismus','Çene bulgusuna göre karar verin',[
    ['Ağız tam açılmıyor','Gevşetici dozu ve süre yeterli mi?'],
    ['Spazm var, başka MH bulgusu yok',['Olası yatkınlık','Tetikleyicisiz anesteziyle devam']],
    ['Spazm + açıklanamayan hiperkarbi',['MH olasılığı artar','Atak düşünülüyorsa hemen tedavi']]
  ]);

  VIZ.kl26_ayrim = (el) => dallar(el,'ayrim','Klinik bağlamı seçin',[
    ['Laparoskopik CO₂ insüflasyonu','Hiperkarbi + taşikardi'],
    ['Hipertiroidi ve ameliyat sonrası ateş',['Atriyal fibrilasyon','Hipokalemi sık']],
    ['Antidopaminerjik ilaç öyküsü',['Rijidite + diskinezi','Bilinç ve otonom işlev değişikliği']]
  ]);

  VIZ.kl26_hazirlik = (el) => SEKIL.adim(el, {
    vb:[390, 157], vbDar:[320, 157], baslik:'Tetikleyicisiz anestezi için hazırlık', oto:false,
    adimlar:KL26_OKUMA.hazirlik.map(([ad, metin], i) => ({
      ad, metin, ciz:(S) => ikili(S, ad, [
        'Çıkar veya kapalı konumda sabitle',
        ['Hava veya O₂ · 10 L/dk','En az 5 dakika'],
        ['CO₂ absorbanını değiştir','Solunum devresi hortumlarını değiştir']
      ][i])
    }))
  });
})();
