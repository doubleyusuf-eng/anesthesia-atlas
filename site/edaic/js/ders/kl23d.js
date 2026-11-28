(function () {
  'use strict';
  const VIZ = window.VIZ;
  function satirlar(yazi) {
    const satir = [''];
    for (const kelime of yazi.split(' ')) {
      const i = satir.length - 1;
      if ((satir[i] + ' ' + kelime).trim().length > 27) satir.push(kelime);
      else satir[i] = (satir[i] + ' ' + kelime).trim();
    }
    return satir;
  }
  function karar(el, id, baslik, soru) {
    const dallar = KL23D_DALLAR[id];
    return SEKIL.sahne(el, {
      baslik, vb:[530,246], vbDar:[340,246],
      secenek:{id:'dal', ad:soru, liste:dallar.map((d,i)=>({d:String(i),ad:d[0]}))},
      ciz(S,t,p) {
        const dal = dallar[p.dal];
        const orta = S.w / 2;
        const renkler = ['basic','accent','clin'];
        return dal.slice(1,4).map((yazi,i)=>{
          const y = 8 + 84 * i;
          const ok = i ? S.ok([[orta,y-24],[orta,y-4]],{renk:'muted'}) : '';
          return ok + S.kutu(15,y,S.w-30,56,{yazi:satirlar(yazi), renk:renkler[i], dolgu:renkler[i]+'-soft', lh:20});
        }).join('');
      },
      metin:p=>dallar[p.dal][4]
    });
  }
  function resim(el,id,baslik,boy) {
    return SEKIL.cizim(el,{baslik,giris:KL23D_GIRIS[id],gorunumler:[{
      ad:baslik,resim:'img/klinik/23d-'+id+'.webp',en:1024,boy,
      noktalar:KL23D_NOKTA[id].map(([x,y,ad,metin])=>({x,y,ad,metin}))
    }]});
  }
  VIZ.kl23d_kok = el => karar(el,'kok','Kökten işleve','Sinir veya pleksus');
  VIZ.kl23d_greft = el => karar(el,'greft','Donör alanına göre blok','Donör alanı');
  VIZ.kl23d_tani = el => karar(el,'tani','Femoral kesitte bulgunun anlamı','Görüntülenecek bölge');
  VIZ.kl23d_duzlem = el => karar(el,'duzlem','Hedeften yayılıma','Yaklaşım');
  VIZ.kl23d_kesit = el => resim(el,'kesit','Femoral blok kesiti',342);
  VIZ.kl23d_papyon = el => resim(el,'papyon','Suprainguinal düzlem',342);
  VIZ.kl23d_pozisyon = el => resim(el,'pozisyon','Prob ve lateral iğne girişi',683);
})();
