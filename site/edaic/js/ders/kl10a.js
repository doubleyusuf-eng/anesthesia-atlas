(function () {
  'use strict';
  const VIZ = window.VIZ;
  VIZ.kl10a_plak = el => SEKIL.cizim(el, {
    baslik:'Motor sinir ucu ve kas son plağı',
    giris:'Kas tarafındaki reseptörü ve kompleman hasarının etkilediği zarı bulun. [[K7 s. 1180]]',
    gorunumler:[{ad:'Kavşak kesiti',resim:'img/klinik/10a-son-plak.webp',en:1024,boy:683,noktalar:KL10A_PLAK}]
  });

  function satirlar(etiket) {
    const satir = [''];
    for (const kelime of etiket.split(' ')) {
      const son = satir.length - 1;
      if (satir[son].length + kelime.length > 25) satir.push(kelime);
      else satir[son] = (satir[son] + ' ' + kelime).trim();
    }
    return satir;
  }

  function dalSec(el, id, baslik) {
    const dallar = KL10A_DALLAR[id];
    return SEKIL.sahne(el, {
      baslik, vb:[540,172], vbDar:[320,172],
      secenek:{id:'dal',ad:baslik,liste:dallar.map(([ad],i)=>({ad,d:String(i)}))},
      ciz(S,t,p) {
        const [,bulgu,sonuc] = dallar[p.dal];
        const x = S.w / 2;
        return S.kutu(8,5,S.w-16,60,{dolgu:'basic-soft',renk:'basic',yazi:satirlar(bulgu)}) +
          S.ok([[x,66],[x,99]],{renk:'accent'}) +
          S.kutu(8,102,S.w-16,64,{dolgu:'clin-soft',renk:'clin',yazi:satirlar(sonuc)});
      },
      metin:p=>dallar[p.dal][3]
    });
  }
  VIZ.kl10a_sinif = el => dalSec(el,'sinif','MGFA sınıfını seçin');
  VIZ.kl10a_solunum = el => dalSec(el,'solunum','Bozulan işlevi seçin');
  VIZ.kl10a_kriz = el => dalSec(el,'kriz','Test yanıtını seçin');
  VIZ.kl10a_blok = el => dalSec(el,'blok','Anestezik yaklaşımı seçin');
  VIZ.kl10a_derlenme = el => dalSec(el,'derlenme','Klinik durumu seçin');
})();
