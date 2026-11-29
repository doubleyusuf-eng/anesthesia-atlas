(() => {
  'use strict';
  const boyut = {vb: [560, 155], vbDar: [300, 155]};
  function karsilastir(el, id, baslik) {
    const satirlar = KL27B_SEMA[id];
    return SEKIL.sahne(el, {
      ...boyut, baslik,
      secenek: {id:'secim', ad:'Karşılaştırma', liste:satirlar.map(([ad], i) => ({d:String(i), ad}))},
      ciz(S, t, p) {
        const [,ad1,deger1,ad2,deger2] = satirlar[p.secim];
        function cubuk(y, ad, deger, renk) {
          const sinir = deger === '>50';
          const oran = sinir ? 50 : deger;
          const uzunluk = (S.w-28)*oran/100;
          const yuzde = sinir ? '>%50' : '%'+oran;
          const etiket = S.t(14,y,ad,{c:'b'}) + S.t(S.w-14,y,yuzde,{a:'end',c:'b'});
          const iz = S.kutu(14,y+9,S.w-28,16,{dolgu:'chip',renk:'line'});
          const dolgu = S.kutu(14,y+9,uzunluk,16,{dolgu:renk,renk});
          // Açık ok yalnız kaynakta alt sınır olarak verilen değeri gösterir.
          return etiket + iz + dolgu + (sinir ? S.ok([ [14+uzunluk,y+17],[29+uzunluk,y+17] ],{renk}) : '');
        }
        return cubuk(31,ad1,deger1,'basic') + cubuk(102,ad2,deger2,'clin');
      },
      metin:p => satirlar[p.secim][5],
    });
  }
  function yollar(el,id,baslik) {
    return SEKIL.adim(el,{
      vb:[480,156], vbDar:[300,156], baslik, oto:false,
      adimlar:KL27B_SEMA[id].map(([ad,ilk,son,metin]) => ({
        ad, metin, ciz(S) {
          const x = S.w/2, w = Math.min(S.w-24,350);
          return S.kutu(x-w/2,8,w,48,{yazi:ilk,renk:'basic',dolgu:'basic-soft'}) +
            S.ok([ [x,57],[x,91] ],{renk:'muted'}) +
            S.kutu(x-w/2,94,w,48,{yazi:son,renk:'clin',dolgu:'clin-soft'});
        },
      })),
    });
  }
  function resim(el,id) {
    const g = KL27B_RESIM[id];
    return SEKIL.cizim(el,{baslik:g.ad,giris:g.noktalar[0].metin,
      gorunumler:[{ad:g.ad,resim:g.resim,en:1024,boy:g.boy,noktalar:g.noktalar}]});
  }
  VIZ.kl27b_mortalite = el => karsilastir(el,'mortalite','Ölüm ve beyin hasarıyla ilgili dava oranları');
  VIZ.kl27b_juguler = el => resim(el,'juguler');
  VIZ.kl27b_obstetri = el => yollar(el,'obstetri','Obstetrik sonuçların veri kaynağı');
  VIZ.kl27b_bolgesel = el => yollar(el,'bolgesel','Periferik blok davalarında hasar');
  VIZ.kl27b_cocuk = el => karsilastir(el,'cocuk','Çocuklarda dava ve arrest kayıtları');
  VIZ.kl27b_bakim = el => yollar(el,'bakim','Monitörize anestezi bakımında iki risk');
  VIZ.kl27b_ekipman = el => yollar(el,'ekipman','Hazırlık, ilaç seçimi, izlem ve devir');
  VIZ.kl27b_cihaz = el => resim(el,'cihaz');
  VIZ.kl27b_perforasyon = el => yollar(el,'perforasyon','Hava yolu girişiminden sonra perforasyon bulguları');
  VIZ.kl27b_noropati = el => yollar(el,'noropati','Ameliyat sonrası nöropatinin değerlendirilmesi');
  VIZ.kl27b_temas = el => yollar(el,'temas','Pozisyona özgü kontrol noktaları');
  VIZ.kl27b_pozisyon = el => resim(el,'pozisyon');
})();
