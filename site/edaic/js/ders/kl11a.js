(function () {
  'use strict';
  const VIZ = window.VIZ;

  function dallar(el, id, baslik) {
    const satirlar = KL11A_DALLAR[id];
    const satir = p => satirlar.find(([ad]) => ad === p.dal);
    return SEKIL.sahne(el, {
      baslik, vb: [600, 180], vbDar: [340, 180],
      secenek: { id: 'dal', ad: baslik, liste: satirlar.map(([ad]) => ({ d: ad, ad })) },
      ciz(S, t, p) {
        const [, ust, alt] = satir(p);
        const w = Math.min(S.w - 12, 440);
        const x = (S.w - w) / 2;
        const kutu = (y, yazi, renk) => S.kutu(x, y, w, 58, { yazi, dolgu: renk + '-soft', renk });
        let aralik;
        if (id === 'evre') {
          aralik = S.t(S.w / 2, 96, 'veya', { a: 'middle', c: 'm' });
        } else {
          const merkez = S.w / 2;
          aralik = S.ok([
            [merkez, 69], [merkez, 109]
          ], { renk: 'muted' });
        }
        return kutu(9, ust, 'basic') + aralik + kutu(113, alt, 'clin');
      },
      metin: p => satir(p)[3]
    });
  }
  VIZ.kl11a_neden = el => dallar(el, 'neden', 'Klinik şüpheye göre inceleme');
  VIZ.kl11a_evre = el => dallar(el, 'evre', 'KDIGO evresinin alternatif ölçütleri');
  VIZ.kl11a_opioid = el => dallar(el, 'opioid', 'Opioidin yıkımı ve klinik etkisi');
  VIZ.kl11a_gaz = el => dallar(el, 'gaz', 'Ağır anemide inhalasyon anestezisi');
  VIZ.kl11a_potasyum = el => dallar(el, 'potasyum', 'Potasyuma göre süksinilkolin kararı');
  VIZ.kl11a_egri = el => SEKIL.grafik(el, {
    baslik: 'Kararlı durumda kreatinin ile göreli GFR ilişkisi', vb: [600, 290], vbDar: [340, 280],
    x: { min: 1, max: 4, ad: 'Kreatinin / başlangıç kreatinini', adimlar: [1, 2, 3, 4] },
    y: { min: 0, max: 100, ad: 'Başlangıç GFR’si (%)', adimlar: [0, 25, 50, 75, 100] },
    param: [{ id: 'kat', ad: 'Kreatininin başlangıca oranı', min: 1, max: 4, adim: 0.1, deger: 2, birim: 'kat' }],
    egriler: [{ f: x => 100 / x, renk: 'basic' }],
    noktalar: p => [{ x: p.kat, y: 100 / p.kat, renk: 'clin' }],
    dikey: p => [{ x: p.kat }], yatay: p => [{ y: 100 / p.kat }],
    okuma: p => `Üretim sabitken kreatinin başlangıç değerinin ${p.kat.toLocaleString('tr-TR')} katına ulaştığında, yeni dengede GFR başlangıcın yaklaşık %${(100 / p.kat).toLocaleString('tr-TR', { maximumFractionDigits: 1 })}’idir. [[K7 s. 1265–1266]]`
  });
  VIZ.kl11a_sediment = el => SEKIL.cizim(el, {
    baslik: 'İdrar sedimentinde eritrosit silendiri ve serbest eritrosit',
    giris: 'Serbest eritrosit kanamayı düşündürürken eritrosit silendiri glomerüler hastalığa işaret edebilir. [[K7 s. 1261]] [[K7 s. 1268]]',
    gorunumler: [{ ad: 'Sediment', resim: 'img/klinik/11a-sediment.webp', en: 1024, boy: 683,
      noktalar: [
        { x: 357, y: 330, ad: 'Eritrosit silendiri', metin: 'Sediment mikroskopisinde eritrosit silendiri glomerülonefrit için tanısal bir ipucu olabilir. [[K7 s. 1261]]' },
        { x: 788, y: 338, ad: 'Serbest eritrosit', metin: 'Taş, tümör, enfeksiyon, koagülopati veya kateter travmasına bağlı kanamada serbest eritrosit görülebilir. [[K7 s. 1268]]' }
      ] }]
  });
})();
