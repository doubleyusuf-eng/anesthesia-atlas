(function () {
  'use strict';
  const VIZ = window.VIZ;

  function dalSec(el, id, baslik, soru) {
    const dallar = AG01H_DALLAR[id];
    return SEKIL.sahne(el, {
      baslik, vb:[620, 216], vbDar:[344, 216],
      secenek:{id:'dal', ad:soru, liste:dallar.map(([ad], i) => ({ad, d:String(i)}))},
      ciz(S, t, p) {
        const [, baslangic, bulgu, sonuc] = dallar[p.dal];
        const orta = S.w / 2;
        const genislik = Math.min(400, S.w - 14);
        const x = orta - genislik / 2;
        const kutu = (y, yazi, ton) => S.kutu(x, y, genislik, 46, {
          yazi, renk:ton, dolgu:ton+'-soft'
        });
        const ok = y => S.ok([ [orta,y], [orta,y+21] ], {renk:'muted'});
        return kutu(6, baslangic, 'basic') + ok(53) +
          kutu(76, bulgu, 'clin') + ok(123) + kutu(146, sonuc, 'accent');
      },
      metin:p => dallar[p.dal][4]
    });
  }

  VIZ.ag01h_yayilim = el => dalSec(el, 'yayilim', 'İğne hedefi ve solüsyonun yayılması', 'Yaklaşımı seçin');
  VIZ.ag01h_epidural = el => dalSec(el, 'epidural', 'Enjeksiyon yanıtına göre izlem', 'İlk enjeksiyonun sonucunu seçin');
  VIZ.ag01h_termal = el => dalSec(el, 'termal', 'Termal yöntemlerin etkisi', 'Yöntem');
  VIZ.ag01h_noroliz = el => dalSec(el, 'noroliz', 'Malignite ağrısında nöroliz hedefi', 'Ağrının kaynağı');
  VIZ.ag01h_ayrim = el => dalSec(el, 'ayrim', 'Diferansiyel epidural blok yanıtı', 'Muayene basamağı');
  VIZ.ag01h_rehab = el => dalSec(el, 'rehab', 'Rehabilitasyonda yöntem seçimi', 'Klinik bulgu');

  VIZ.ag01h_deneme = el => SEKIL.adim(el, {
    baslik:'SCS denemesini izleyin', vb:[600,155], vbDar:[344,155], oto:false,
    adimlar:AG01H_DENEME,
    ortak(S, i) {
      const x = k => 28 + (S.w - 56) * k / (AG01H_DENEME.length - 1);
      const merkez = S.w / 2;
      let yol = S.cizgi([ [x(0),32], [x(3),32] ], {renk:'line'});
      AG01H_DENEME.forEach((evre, k) => {
        yol += S.daire(x(k),32,k === i ? 10 : 6,{
          renk:k <= i ? 'accent' : 'line', dolgu:k <= i ? 'accent' : 'paper'
        });
      });
      return yol + S.t(merkez,76,AG01H_DENEME[i].ad,{a:'middle',c:'b'}) +
        S.kutu(10,92,S.w-20,46,{yazi:AG01H_DENEME[i].sonuc,renk:'clin',dolgu:'clin-soft'});
    }
  });

  function resim(el, dosya, baslik, giris, noktalar) {
    return SEKIL.cizim(el, {baslik, giris, gorunumler:[{
      ad:baslik, resim:dosya, en:1024, boy:683,
      noktalar:noktalar.map(([x,y,ad,metin]) => ({x,y,ad,metin}))
    }]});
  }
  VIZ.ag01h_tens = el => resim(el, 'img/agri/01h-tens.webp', 'TENS üreteci ve yüzey elektrotları',
    AG01H_RESIM.tens.giris, AG01H_RESIM.tens.noktalar);
  VIZ.ag01h_scs = el => resim(el, 'img/agri/01h-scs.webp', 'Posterior epidural elektrotlar',
    AG01H_RESIM.scs.giris, AG01H_RESIM.scs.noktalar);
  VIZ.ag01h_balon = el => resim(el, 'img/agri/01h-kifoplasti.webp', 'Vertebra gövdesinde kifoplasti balonu',
    AG01H_RESIM.balon.giris, AG01H_RESIM.balon.noktalar);
})();
