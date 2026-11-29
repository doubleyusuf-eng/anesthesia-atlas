(function () {
  'use strict';

  function resim(el, ad) {
    const { baslik, giris, noktalar, dosya } = KL04F_RESIM[ad];
    return SEKIL.cizim(el, {
      baslik, giris, gorunumler: [{
        ad: baslik, resim: dosya, en: 1024, boy: 1024, noktalar
      }]
    });
  }

  function satirlara(metin, sinir) {
    const satirlar = [''];
    for (const sozcuk of metin.split(' ')) {
      const i = satirlar.length - 1;
      if (satirlar[i] && satirlar[i].length + sozcuk.length + 1 > sinir) satirlar.push(sozcuk);
      else satirlar[i] += (satirlar[i] ? ' ' : '') + sozcuk;
    }
    return satirlar;
  }

  // Soldaki soru, seçilen dalın mekanizması ve sonucu dar ekranda yukarıdan aşağı okunur.
  function yol(S, dal) {
    const renkler = ['basic', 'clin', 'accent'];
    return dal.slice(1, 4).map((etiket, i) => {
      const x = S.dar ? 10 : 8 + i * 208;
      const y = S.dar ? 8 + i * 72 : 25;
      const w = S.dar ? 320 : 188;
      const h = S.dar ? 49 : 78;
      const bag = S.dar ? [[170, y - 21], [170, y - 3]] : [[x - 19, 64], [x - 3, 64]];
      return (i ? S.ok(bag, {renk:'muted'}) : '') +
        S.kutu(x,y,w,h,{yazi:satirlara(etiket, S.dar ? 30 : 18),renk:renkler[i],dolgu:renkler[i]+'-soft',lh:19});
    }).join('');
  }

  function secim(el, ad, ozelCizim, olculer) {
    const dallar = KL04F_DALLAR[ad];
    const baslik = el.closest('.viz').querySelector('h3').textContent;
    return SEKIL.sahne(el, {
      baslik, vb:olculer || [620,130], vbDar:olculer || [340,206],
      secenek:{id:'dal',ad:baslik,liste:dallar.map((dal,i) => ({d:String(i),ad:dal[0]}))},
      ciz:(S,t,p) => ozelCizim ? ozelCizim(S,Number(p.dal),dallar[p.dal]) : yol(S,dallar[p.dal]),
      metin:p => dallar[p.dal][4]
    });
  }

  function aort(S, i, dal) {
    const adlar = ['Çıkan aort', 'Arkus', 'İnen torasik', 'Abdominal'];
    const yollar = [
      [[33,110],[33,59]],
      [[33,59],[39,42],[52,33],[66,33],[81,41],[88,58]],
      [[88,58],[88,125]],
      [[88,125],[88,174]]
    ];
    let c = yollar.map((p,j) => S.cizgi(p,{renk:j === i ? 'clin' : 'line',w:13})).join('');
    c += S.cizgi([[88,174],[72,192]],{renk:'line',w:8}) + S.cizgi([[88,174],[105,192]],{renk:'line',w:8});
    c += S.t(121,42,dal[1],{c:'m'});
    c += S.ok([[134,54],[134,78]],{renk:'muted'});
    c += S.t(121,108,adlar[i],{c:'b',renk:'clin'});
    c += S.ok([[134,122],[134,145]],{renk:'muted'});
    return c + S.t(121,174,dal[3],{c:'b'});
  }

  function kord(S, i, dal) {
    const renk = i === 0 || i === 3 ? 'warn' : 'ok';
    const durum = [['OAB','BOS ↑'],['OAB','BOS ↓'],['OAB','BOS ↓'],['OAB ↓','BOS']];
    const [arter,bos] = durum[i];
    return S.t(170,25,'Omurilik perfüzyon basıncı',{a:'middle',c:'b'}) +
      S.kutu(24,45,118,47,{yazi:arter,renk:'clin',dolgu:'clin-soft'}) +
      S.t(170,76,'−',{c:'b',a:'middle'}) +
      S.kutu(198,45,118,47,{yazi:bos,renk:'basic',dolgu:'basic-soft'}) +
      S.ok([[170,98],[170,123]],{renk:'muted'}) +
      S.kutu(10,131,320,57,{yazi:satirlara(dal[3],30),renk,dolgu:renk+'-soft'});
  }

  function klemp(S, i, dal) {
    if (i !== 0) return yol(S,dal);
    const orta = S.w / 2;
    const sol = orta - 140;
    return S.cizgi([[sol + 20,10],[sol + 20, S.h - 12]],{renk:'clin',w:16}) +
      S.t(sol+47, S.h * 0.24, 'Proksimal basınç ↑',{c:'b'}) +
      S.cizgi([[sol,S.h/2],[sol+40,S.h/2]],{renk:'ink',w:8}) +
      S.t(sol+47,S.h/2+5,'Kapalı klemp',{c:'m'}) +
      S.t(sol+47,S.h*0.83,'Distal basınç ↓',{c:'b'});
  }

  VIZ.kl04f_segment = el => secim(el,'segment',aort,[340,206]);
  VIZ.kl04f_diseksiyon = el => resim(el,'diseksiyon');
  VIZ.kl04f_sinif = el => secim(el,'sinif');
  VIZ.kl04f_anevrizma = el => secim(el,'anevrizma');
  VIZ.kl04f_diger = el => secim(el,'diger');
  VIZ.kl04f_proksimal = el => secim(el,'proksimal');
  VIZ.kl04f_radyal = el => resim(el,'radyal');
  VIZ.kl04f_klemp = el => secim(el,'klemp',klemp);
  VIZ.kl04f_kord = el => secim(el,'kord',kord,[340,200]);
  VIZ.kl04f_abdomen = el => secim(el,'abdomen');
  VIZ.kl04f_derlenme = el => secim(el,'derlenme');
})();
