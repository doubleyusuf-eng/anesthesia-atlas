(function () {
  'use strict';

  // Bazı seçimler bir nedenin iki sonucunu, diğerleri üç basamaklı bir yolu gösterir.
  const dallar = new Set(['Ameliyat sabahı', 'Tanı', 'Ses değişikliği', 'Ağır', 'PTH', 'Primer']);
  function akis(el, ad, baslik) {
    return SEKIL.adim(el, {
      baslik, oto: false, vb: [660, 184], vbDar: [320, 195],
      adimlar: KL14B_AKIS[ad].map(([etiket, ilk, orta, son, metin]) => ({
        ad: etiket, metin,
        ciz(S) {
          const dal = dallar.has(etiket);
          const kutu = (x, y, w, h, yazi, vurgu) => S.kutu(x, y, w, h, {
            yazi, dolgu: vurgu ? 'clin-soft' : 'paper', renk: vurgu ? 'clin' : 'line'
          });
          const ok = (noktalar) => S.ok(noktalar, { renk: 'clin' });
          if (S.dar) {
            const bag = dal
              ? ok([[90, 49], [90, 75]]) + ok([[230, 49], [230, 62], [306, 62], [306, 164], [288, 164]])
              : ok([[160, 49], [160, 75]]) + ok([[160, 119], [160, 142]]);
            return bag + kutu(16, 5, 272, 44, ilk, true) + kutu(16, 75, 272, 44, orta) + kutu(16, 142, 272, 44, son);
          }
          if (dal) {
            return ok([[266, 90], [302, 90], [302, 48], [345, 48]]) +
              ok([[266, 90], [302, 90], [302, 136], [345, 136]]) +
              kutu(12, 62, 254, 56, ilk, true) + kutu(345, 20, 300, 56, orta) + kutu(345, 108, 300, 56, son);
          }
          const satirlar = (s) => {
            if (s.length < 20) return s;
            const bosluklar = [...s.matchAll(/ /g)].map(m => m.index);
            const kes = bosluklar.reduce((a, b) => Math.abs(b - s.length / 2) < Math.abs(a - s.length / 2) ? b : a);
            return [s.slice(0, kes), s.slice(kes + 1)];
          };
          return ok([[202, 92], [235, 92]]) + ok([[425, 92], [458, 92]]) +
            kutu(12, 57, 190, 70, satirlar(ilk), true) + kutu(235, 57, 190, 70, satirlar(orta)) +
            kutu(458, 57, 190, 70, satirlar(son));
        }
      }))
    });
  }

  VIZ.kl14b_hormon = el => akis(el, 'hormon', 'Tiroit hormonunun sentezi, dönüşümü ve denetimi');
  VIZ.kl14b_hazirlik = el => akis(el, 'hazirlik', 'Hipertiroidide ameliyat kararı');
  VIZ.kl14b_firtina = el => akis(el, 'firtina', 'Tiroit fırtınasında tanı ve tedavi');
  VIZ.kl14b_boyun = el => akis(el, 'boyun', 'Tiroidektomi sonrası komplikasyonlar');
  VIZ.kl14b_hipo = el => akis(el, 'hipo', 'Hipotiroidinin ağırlığına göre yaklaşım');
  VIZ.kl14b_eksen = el => akis(el, 'eksen', 'Kalsiyum ve fosfatı düzenleyen hormonlar');
  VIZ.kl14b_yuksek = el => akis(el, 'yuksek', 'Hiperkalsemi ve PTH artışının nedenleri');
  VIZ.kl14b_albumin = el => SEKIL.grafik(el, {
    baslik: 'Albümin azalınca toplam ve iyonize kalsiyumdaki düşüş',
    vb: [540, 250], vbDar: [330, 240],
    x: { min: 0, max: 1, ad: 'Albümin düşüşü (g/dL)', adimlar: [0, 1] },
    y: { min: 0, max: 0.8, ad: 'Ca düşüşü (mg/dL)', adimlar: [0, 0.8] },
    param: [{ id: 'azalma', ad: 'Albümin düşüşü', min: 0, max: 1, adim: 0.1, deger: 1, birim: 'g/dL' }],
    egriler: [
      { f: x => 0.8 * x, renk: 'clin', ad: 'Toplam', adYer: 0.65 },
      { f: () => 0, renk: 'muted', ad: 'İyonize', kesik: true, adYer: 0.76 }
    ],
    noktalar: p => [{ x: p.azalma, y: 0.8 * p.azalma, renk: 'clin' }, { x: p.azalma, y: 0, renk: 'muted' }],
    okuma: p => `Albümin ${p.azalma.toLocaleString('tr-TR')} g/dL azalırsa toplam kalsiyumdaki hesaplanan düşüş <b>${(0.8 * p.azalma).toLocaleString('tr-TR', { maximumFractionDigits: 2 })} mg/dL</b> olur, iyonize kalsiyum değişmez. [[K7 s. 1425]]`
  });

  VIZ.kl14b_trousseau = el => SEKIL.cizim(el, {
    baslik: 'Trousseau bulgusunda üst kol manşonu ve karpal spazm',
    giris: 'Üst koldaki manşonu ve elin aldığı duruşu seçin. [[K7 s. 1425]]',
    gorunumler: [{
      ad: 'Üst ekstremite', resim: 'img/klinik/14b-trousseau.webp', en: 1024, boy: 512,
      noktalar: [
        { x: 130, y: 248, ad: 'Üst kol manşonu', metin: 'Manşon sistolik kan basıncının üzerinde 3 dakika şişirilir. [[K7 s. 1425]]' },
        { x: 838, y: 255, ad: 'Karpal spazm', metin: 'Manşon şişirildikten sonra elde karpal spazm gelişmesi Trousseau bulgusudur. [[K7 s. 1425]]' }
      ]
    }]
  });
})();
