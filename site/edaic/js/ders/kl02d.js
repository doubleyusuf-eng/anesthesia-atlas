(() => {
  'use strict';
  const VIZ = window.VIZ;
  const boyut = {vb:[580,208], vbDar:[320,208]};
  const orta = {a:'middle', c:'b'};

  function yolCiz(S, [bulgu, yorum, sonuc]) {
    const genislik = Math.min(360,S.w-16);
    const x = (S.w-genislik)/2;
    const satir = (y,metin,renk,dolgu) => S.kutu(x,y,genislik,43,{yazi:metin,renk,dolgu});
    const merkez = S.w/2;
    const ok = y => S.ok([[merkez,y],[merkez,y+23]],{renk:'muted'});
    return satir(6,bulgu,'basic','basic-soft')+ok(51)+
      satir(77,yorum,'line','paper')+ok(122)+satir(148,sonuc,'clin','clin-soft');
  }
  function dallar(el,id,baslik) {
    const yollar = KL02D_SEMALAR[id];
    return SEKIL.sahne(el,{...boyut,baslik,
      secenek:{id:'dal',ad:baslik,liste:yollar.map(([ad],i)=>({ad,d:String(i)}))},
      ciz:(S,t,p)=>yolCiz(S,yollar[p.dal]),metin:p=>yollar[p.dal][3]
    });
  }
  function sira(el,id,baslik) {
    return SEKIL.adim(el,{...boyut,baslik,oto:false,
      adimlar:KL02D_SEMALAR[id].map(satir=>({
        ad:satir[0],metin:satir[3],ciz:S=>yolCiz(S,satir)
      }))
    });
  }
  VIZ.kl02d_tel = el=>sira(el,'tel','Tel üzerinden hava yolu');
  VIZ.kl02d_monitor = el=>dallar(el,'monitor','Hangi monitör bulgusu değişti?');
  VIZ.kl02d_derinlik = el=>dallar(el,'derinlik','Tüpün yerleşimi');
  VIZ.kl02d_duzey = el=>dallar(el,'duzey','Hastanın yanıtı');
  VIZ.kl02d_cikis = el=>sira(el,'cikis','Ekstübasyondan nakle');
  VIZ.kl02d_zaman = el=>sira(el,'zaman','Komplikasyon hangi dönemde?');
  VIZ.kl02d_perfuzyon = el=>dallar(el,'perfuzyon','Kaf temasında kan akımı');
  VIZ.kl02d_spazm = el=>sira(el,'spazm','Laringospazmın seyri');
  VIZ.kl02d_vaka = el=>dallar(el,'vaka','Hangi vaka bulgusu planı değiştirir?');
  VIZ.kl02d_blok = el=>dallar(el,'blok','Hedeflenen duyu alanı');
  VIZ.kl02d_kurtarma = el=>dallar(el,'kurtarma','Başarısız girişimden sonra');

  VIZ.kl02d_hareket = el=>SEKIL.sahne(el,{vb:[480,212],vbDar:[320,212],baslik:'Baş pozisyonu ve tüp ucunun göreli hareketi',
    secenek:{id:'yon',ad:'Baş pozisyonu',liste:[{d:'fleksiyon',ad:'Fleksiyon'},{d:'ekstansiyon',ad:'Ekstansiyon'},{d:'rotasyon',ad:'Yana rotasyon'}]},
    ciz(S,t,p){
      const x=S.w/2, yakin=p.yon==='fleksiyon', uc=yakin?126:62;
      const duvar=(noktalar)=>S.cizgi(noktalar,{renk:'muted',w:3});
      return duvar([[x-24,15],[x-24,126],[x-78,171]])+
        duvar([[x+24,15],[x+24,126],[x+78,171]])+
        duvar([[x-61,194],[x,145],[x+61,194]])+
        S.cizgi([[x,15],[x,uc]],{renk:'clin',w:12})+
        S.ok([[x+44,94],[x+44,uc]],{renk:'clin',w:3})+
        S.t(x-47,52,'Tüp',{a:'end'})+S.t(x,195,'Karina',orta);
    },
    metin:p=>p.yon==='fleksiyon'
      ? 'Boynun fleksiyonu tüp ucunu çoğunlukla karinaya doğru ilerletir. [[K7 s. 624]]'
      : 'Ekstansiyon ve yana rotasyon çoğunlukla tüpü karinadan uzaklaştırır. [[K7 s. 624]]'
  });

  VIZ.kl02d_boyun = el=>SEKIL.cizim(el,KL02D_RESIMLER.boyun);
  VIZ.kl02d_stabilizasyon = el=>SEKIL.cizim(el,KL02D_RESIMLER.stabilizasyon);
  VIZ.kl02d_maske = el=>SEKIL.cizim(el,KL02D_RESIMLER.maske);
})();
