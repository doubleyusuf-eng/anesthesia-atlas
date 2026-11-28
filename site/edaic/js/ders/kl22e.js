(function () {
  'use strict';
  const VIZ = window.VIZ;

  function akisiGoster(el, konu, baslik) {
    return SEKIL.adim(el, {
      baslik, oto: false, vb: [360, 190],
      adimlar: KL22E_AKIS[konu].map(([ad, ilk, ara, sonuc, metin]) => ({
        ad, metin,
        ciz: S => S.kutu(12, 6, 336, 42, { yazi: ilk, dolgu: 'chip' }) +
          S.ok([[180, 49], [180, 70]], { renk: 'muted' }) +
          S.kutu(12, 73, 336, 42, { yazi: ara, dolgu: 'paper' }) +
          S.ok([[180, 116], [180, 137]], { renk: 'accent' }) +
          S.kutu(12, 140, 336, 42, { yazi: sonuc, renk: 'accent', dolgu: 'accent-soft' })
      }))
    });
  }

  VIZ.kl22e_risk = el => akisiGoster(el, 'risk', 'Komplikasyonun kaynağını seçin');
  VIZ.kl22e_yuksek = el => akisiGoster(el, 'yuksek', 'Yüksek blokta bulgudan desteğe');
  VIZ.kl22e_yer = el => akisiGoster(el, 'yer', 'Enjeksiyon yerine göre klinik örüntü');
  VIZ.kl22e_bas = el => akisiGoster(el, 'bas', 'Dural kaçaktan baş ağrısına');
  VIZ.kl22e_agri = el => akisiGoster(el, 'agri', 'Ağrıya eşlik eden bulgularla ayırıcı tanı');
  VIZ.kl22e_apse = el => akisiGoster(el, 'apse', 'Epidural apsenin klinik evreleri');
  VIZ.kl22e_yama = el => akisiGoster(el, 'yama', 'Kan yamasında düzey, etki ve yanıt');
  VIZ.kl22e_kateter = el => akisiGoster(el, 'kateter', 'İğne ve kateterle ilişkili uyarıya göre karar');
  VIZ.kl22e_vaka = el => akisiGoster(el, 'vaka', 'Kazara dura ponksiyonunda üç seçenek');
  VIZ.kl22e_oran = el => SEKIL.adim(el, {
    baslik: 'Üç klinik durumda PDPH olasılığı', vb: [360, 140], oto: false,
    adimlar: KL22E_RISKLER.map(r => ({
      ad: r.ad, metin: r.aciklama,
      ciz: S => {
        const x = deger => 30 + deger * 6;
        const y = 74;
        return S.t(180, 26, r.oran, { a: 'middle', c: 'b' }) +
          S.cizgi([[30,y], [330,y]], { renk: 'line', w: 4 }) +
          S.cizgi([[x(r.alt),y], [x(r.ust),y]], { renk: 'accent', w: 10 }) +
          S.daire(x(r.ust), y, 5, { renk: 'accent', dolgu: r.alt === 0 ? 'paper' : 'accent' }) +
          [1, 20, 50].map(v => S.t(x(v), 108, '%' + v, { a: 'middle' })).join('');
      }
    }))
  });
  VIZ.kl22e_igne = el => SEKIL.cizim(el, {
    baslik: 'Spinal iğnelerin uç biçimleri',
    giris: 'Aynı çaptaki iki iğnenin ucunu seçerek PDPH riskiyle ilişkisini karşılaştırın. [[K7 s. 1851]]',
    gorunumler: [{
      ad: 'Uçların yandan görünümü', resim: 'img/klinik/22e-igne-uclari.webp',
      en: 1024, boy: 512, kirp: [560, 105, 368, 300],
      noktalar: [
        { x: 802, y: 185, ad: 'Kesici uç', metin: 'Aynı çapta karşılaştırıldığında kesici uçlu iğneyle dura ponksiyonu sonrası baş ağrısı daha sık görülür. [[K7 s. 1851]]' },
        { x: 842, y: 341, ad: 'Kalem uç', metin: 'Kalem biçimli uç daha düşük PDPH sıklığıyla ilişkilidir, hastaya ait etkenler ve iğnenin çapı da riski belirler. [[K7 s. 1851]]' }
      ]
    }]
  });
})();
