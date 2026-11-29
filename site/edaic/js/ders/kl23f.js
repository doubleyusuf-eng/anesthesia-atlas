(function () {
  'use strict';
  const VIZ = window.VIZ;
  const kit = window.SEKIL;

  function yolCiz(S, satirlar) {
    const orta = S.w / 2;
    const en = Math.min(S.w - 16, 440);
    return satirlar.map((satir, i) => {
      const y = 8 + i * 68;
      const kutu = S.kutu(orta - en / 2, y, en, 46, {
        yazi:satir, renk:i === 2 ? 'clin' : 'line', dolgu:i === 2 ? 'clin-soft' : 'paper'
      });
      return kutu + (i < 2 ? S.ok([ [orta,y+47], [orta,y+65] ], {renk:'muted'}) : '');
    }).join('');
  }

  function secim(el, id, baslik) {
    const secimler = KL23F_YOLLAR[id];
    return kit.sahne(el, {
      baslik, vb:[600,200], vbDar:[360,200],
      secenek:{id:'dal', ad:baslik, liste:secimler.map((s,i)=>({d:String(i),ad:s.ad}))},
      ciz:(S,t,p)=>yolCiz(S,secimler[p.dal].yol),
      metin:p=>secimler[p.dal].metin
    });
  }

  function resim(el, id) {
    const r = KL23F_RESIMLER[id];
    const giris = el.closest('.viz').querySelector('.viz-cap').innerHTML;
    return kit.cizim(el, {
      baslik:r.ad, giris,
      gorunumler:[{ad:r.ad, resim:r.resim, en:1024, boy:r.boy, noktalar:r.noktalar}]
    });
  }

  VIZ.kl23f_duzey = el => secim(el,'duzey','Cerrahi alan ve blok seçimi');
  VIZ.kl23f_yan = el => resim(el,'yan');
  VIZ.kl23f_subgluteal = el => kit.adim(el,{
    baslik:'Subgluteal blokta görüntüyü okuyun', vb:[600,200], vbDar:[360,200], oto:false,
    adimlar:KL23F_YOLLAR.subgluteal.map(s=>({ad:s.ad,metin:s.metin,ciz:S=>yolCiz(S,s.yol)}))
  });
  VIZ.kl23f_prob = el => resim(el,'prob');
  VIZ.kl23f_popliteal = el => kit.sahne(el,{
    baslik:'Popliteal blokta lokal anesteziğin yayılımı', vb:[520,210], vbDar:[360,210],
    secenek:{id:'amac',ad:'Enjeksiyon hedefi',liste:KL23F_YOLLAR.popliteal.map((s,i)=>({ad:s.ad,d:String(i)}))},
    ciz:(S,t,p)=>{
      const x = S.w/2;
      const halka = S.daire(x,85,51,{renk:'line',dolgu:'paper'});
      const sinir = S.daire(x,85,26,{renk:'ink',dolgu:'warn-soft'}) + S.t(x,90,'Sinir',{a:'middle',c:'b'});
      let yayilim;
      if (p.amac === '0') {
        yayilim = S.daire(x,85,56,{renk:'clin',dolgu:'clin-soft'}) + halka;
      } else if (p.amac === '1') {
        yayilim = halka + S.cizgi([ [x-29,133],[x-15,139],[x,141],[x+15,139],[x+29,133] ],{renk:'clin',w:8});
      } else {
        yayilim = halka + S.daire(x,85,40,{renk:'clin',dolgu:'clin-soft'});
      }
      const etiketler = ['Sinirin çevresinde yayılım','Derinde tek enjeksiyon örneği','Paranöral kılıf içinde yayılım'];
      return yayilim + sinir + S.t(x,169,etiketler[p.amac],{a:'middle',c:'b'}) +
        S.t(x,194,'Şematik enine kesit',{a:'middle',c:'m'});
    },
    metin:p=>KL23F_YOLLAR.popliteal[p.amac].metin
  });
  VIZ.kl23f_ayak = el => resim(el,'ayak');
  VIZ.kl23f_bilek = el => secim(el,'bilek','Ayak bileğinde sinir, yüzey işareti ve enjeksiyon');
  VIZ.kl23f_peng = el => secim(el,'peng','PENG bloğunda anatomik hedef ve kanıt');
})();
