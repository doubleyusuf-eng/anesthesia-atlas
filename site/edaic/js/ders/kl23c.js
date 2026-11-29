(function () {
  'use strict';
  const VIZ = window.VIZ;
  const boyut = {vb:[560,148], vbDar:[320,148]};

  function yolCiz(S,yol) {
    const w = Math.min(S.w - 44, 290), x = (S.w - w) / 2;
    return S.kutu(x,7,w,43,{yazi:yol[0],renk:'basic',dolgu:'basic-soft'}) +
      S.ok([ [S.w/2,53],[S.w/2,82] ],{renk:'clin'}) +
      S.kutu(x,88,w,44,{yazi:yol[1],renk:'clin',dolgu:'clin-soft'});
  }

  function dallar(el, id, soru) {
    const secimler = KL23C_YOLLAR[id];
    return SEKIL.sahne(el, {
      ...boyut, baslik:soru,
      secenek:{id:'dal', ad:soru, liste:secimler.map(s=>({ad:s.ad, d:s.ad}))},
      ciz(S, t, p) {
        const yol = secimler.find(s=>s.ad === p.dal).yol;
        return yolCiz(S,yol);
      },
      metin:p=>secimler.find(s=>s.ad === p.dal).metin
    });
  }
  VIZ.kl23c_omuz = el=>dallar(el,'omuz','Ultrason penceresi');
  VIZ.kl23c_onkol = el=>dallar(el,'onkol','Önkolda hangi siniri arıyorsunuz?');
  VIZ.kl23c_tamamlama = el=>dallar(el,'tamamlama','Duyarlı kalan alan');

  VIZ.kl23c_kurtarma = el=>dallar(el,'kurtarma','Elde cerrahi alan');

  VIZ.kl23c_hazirlik = el=>SEKIL.adim(el,{
    ...boyut, baslik:'IVRA hazırlığı', oto:false,
    adimlar:KL23C_YOLLAR.hazirlik.map(s=>({ad:s.ad, metin:s.metin, ciz:S=>yolCiz(S,s.yol)}))
  });
  VIZ.kl23c_zaman = el=>SEKIL.adim(el,{
    vb:[560,200], vbDar:[320,200], baslik:'Turnike yönetimi', oto:false,
    adimlar:KL23C_YOLLAR.zaman.map((s,i)=>({
      ad:s.ad, metin:s.metin,
      ciz(S) {
        const degisim = i === 1;
        const w = (S.w-40)/2;
        function manset(x, ad, durum, sisik) {
          return S.t(x+w/2,30,ad,{a:'middle',c:'b'}) +
            S.kutu(x,46,w,54,{yazi:durum,renk:sisik?'clin':'muted',dolgu:sisik?'clin-soft':'paper'});
        }
        if (i === 3) {
          return S.kutu(12,32,S.w-24,55,{yazi:'Şişik manşeti yavaş indir',renk:'clin',dolgu:'clin-soft'}) +
            S.t(S.w/2,140,'Toplam en az 15–20 dk',{a:'middle',c:'b'});
        }
        return manset(12,'Proksimal',i===0?'Şişik':degisim?'Sonra indir':'İnik',i===0) +
          manset(28+w,'Distal',i===0?'İnik':degisim?'Önce şişir':i===2?'Şişik':'Yavaş indir',i===1||i===2) +
          S.t(S.w/2,151,['Anestezi · 5–10 dk','Turnike ağrısı · 20–30 dk','Ek tolerans · 15–20 dk','Toplam en az 15–20 dk'][i],{a:'middle',c:'b'});
      }
    }))
  });


  function resim(el, ad) {
    const r = KL23C_RESIM[ad];
    return SEKIL.cizim(el,{baslik:r.baslik,giris:r.giris,gorunumler:[{
      ad:r.baslik, resim:r.resim, en:1024, boy:r.boy, noktalar:r.noktalar
    }]});
  }
  VIZ.kl23c_pozisyon = el=>resim(el,'pozisyon');
  VIZ.kl23c_bier = el=>resim(el,'bier');
  VIZ.kl23c_parmak = el=>resim(el,'parmak');
})();
