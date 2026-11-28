(() => {
  function resim(el, id) {
    const r = KL23H_RESIM[id];
    return SEKIL.cizim(el, {
      baslik: r.ad, giris: r.giris,
      gorunumler: [{ ad: r.ad, resim: 'img/klinik/23h-' + r.dosya + '.webp',
        en: 1024, boy: r.boy, noktalar: r.noktalar }],
    });
  }
  VIZ.kl23h_tap_resim = el => resim(el, 'tap_resim');
  VIZ.kl23h_rektus_resim = el => resim(el, 'rektus_resim');
  VIZ.kl23h_ql_resim = el => resim(el, 'ql_resim');

  // Düğümler bir anatomik ölçek yerine klinik sırayı gösterir.
  function akis(S, dugumler) {
    const genislik = Math.min(322, S.w - 16);
    const x = (S.w - genislik) / 2;
    return dugumler.map((ad, i) => {
      const y = 8 + i * 67;
      const son = i === dugumler.length - 1;
      return S.kutu(x, y, genislik, 47, { yazi: ad, renk: son ? 'accent' : 'line',
        dolgu: son ? 'accent-soft' : 'paper' }) +
        (son ? '' : S.ok([
          [S.w / 2, y + 48], [S.w / 2, y + 64],
        ], {renk: 'accent'}));
    }).join('');
  }

  function adim(el, id, baslik, yollar) {
    return SEKIL.adim(el, {
      baslik, vb: [460, 195], vbDar: [350, 195], oto: false,
      adimlar: KL23H_ADIM[id].map(([ad, metin], i) => ({
        ad, metin, ciz: S => akis(S, yollar[i]),
      })),
    });
  }
  VIZ.kl23h_tap_adim = el => adim(el, 'tap', 'TAP bloğunda yerleşim ve hedef', [
    ['Tercih edilen pozisyon', 'Lateral dekübit', 'Hareket kısıtlıysa supin'],
    ['Spina iliaca anterior superior', 'Hemen üstünde tarama', 'Prob inguinal ligamana paralel'],
    ['Lateral (posterior) giriş', 'Görüntü düzlemi içinde ilerleme', 'İki derin kasın fasya sınırı'],
    ['İnternal oblik ile transversus arası', 'Yaklaşık 30 mL', 'Fasyalar arasında eliptik ayrılma'],
  ]);
  VIZ.kl23h_rektus_adim = el => adim(el, 'rektus', 'Rektus kılıfında tarama ve hidrodiseksiyon', [
    ['Supin pozisyon', 'Orta hatta enine lineer prob', 'Hiperekoik linea alba'],
    ['Orta hattan laterale tarama', 'İğ biçimli hipoekoik rektus', 'Yüzeyel ve derin parlak fasya'],
    ['Probun lateralinden giriş', 'Yatık iğne açısı', 'Ani harekette derin girişi sınırlama'],
    ['Rektusun derin yüzü', '20 mL lokal anestezik', 'Kılıf ile transversalis fasyası ayrılır'],
  ]);
  const qlYollari = [
    ['Anterolateral giriş', 'Posterior aponevrozu geç', 'QL’nin lateral yüzü'],
    ['Lateral giriş', 'Görüntü düzleminde ilerle', 'QL ile erektör spina arası'],
    ['Posteromedial giriş', 'Erektör spinayı, ardından QL’yi geç', 'QL ile psoas arası'],
  ];
  VIZ.kl23h_ql_sec = el => SEKIL.sahne(el, {
    baslik: 'QL yaklaşımına göre giriş, yol ve hedef', vb: [460,195], vbDar: [350,195],
    secenek: {id: 'yol', ad: 'QL yaklaşımı', liste: KL23H_ADIM.ql.map(([ad], i) => ({d: String(i), ad}))},
    ciz: (S, t, p) => akis(S, qlYollari[p.yol]),
    metin: p => KL23H_ADIM.ql[p.yol][1],
  });
})();
