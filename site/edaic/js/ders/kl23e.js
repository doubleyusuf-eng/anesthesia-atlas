(function () {
  'use strict';
  const VIZ = window.VIZ;
  const O = KL23E_OKUMA;
  const orta = {a:'middle', c:'b'};
  const boyut = {vb:[520,230], vbDar:[340,230]};
  const nokta = (x,y,ad,metin) => ({x,y,ad,metin});
  const resim = (el, baslik, dosya, boy, noktalar, giris) => SEKIL.cizim(el,{
    baslik, giris, gorunumler:[{ad:baslik, resim:dosya, en:1024, boy, noktalar}]
  });

  VIZ.kl23e_dallar = el => resim(el,'Medial uylukta kas katları','img/klinik/23e-dallar.webp',525,[
    nokta(510,83,'Adduktor longus','Yüzeydeki longusun derin sınırı ön dalı aramak için ilk işarettir. [[K7 s. 1919]]'),
    nokta(425,173,'Anterior dal',O.dallar[0]),
    nokta(504,230,'Adduktor brevis','Brevis iki dalın arasında kalır. [[K7 s. 1919]]'),
    nokta(633,284,'Posterior dal',O.dallar[1]),
    nokta(495,398,'Adduktor magnus','Magnusun brevise bakan yüzünde arka dal aranır. [[K7 s. 1919]]')
  ],'Şematik kas kesitinde iki ince dalı bulun. [[K7 s. 1919]]');

  VIZ.kl23e_durus = el => resim(el,'Posterior yaklaşımda yan yatış','img/klinik/23e-durus.webp',512,[
    nokta(470,248,'Lateral dekübitus',O.durus[0]),
    nokta(498,101,'Üstteki taraf',O.durus[1])
  ],'Yüzey işaretleriyle yaklaşım için yan yatış. [[K7 s. 1921]]');

  VIZ.kl23e_yuzey = el => SEKIL.adim(el,{
    ...boyut, oto:false, baslik:'Yüzey işaretleri ve kemik teması',
    adimlar:['Orta hat','Giriş yeri','Motor yanıt','Kemik teması'].map((ad,i)=>({ad,metin:O.yuzey[i]})),
    ortak(S,i) {
      const m=S.w/2, sol=m-102, sag=m+90, giris=sol+(sag-sol)*2/3;
      if (i<2) {
        let c=S.cizgi([ [sol,35],[sol,189] ],{renk:'basic',w:3})+
          S.cizgi([ [sol-38,108],[sag+40,108] ],{renk:'clin',w:3})+
          S.t(sol,26,'Orta hat',orta)+S.t(m,216,'Krestler çizgisi ≈ L4',orta);
        if(i===1) c+=S.cizgi([ [sag,35],[sag,189] ],{renk:'basic',kesik:true})+
          S.t(sag,26,'Paralel çizgi',orta)+S.daire(giris,108,7,{dolgu:'accent'})+
          S.t(giris,150,'Giriş',orta)+S.t(sag,185,'SİPS',orta);
        return c;
      }
      const adlar=i===2?['Giriş noktasından anteriora','Femoral motor yanıt','Kuadriseps kasılması']:
        ['Transvers çıkıntıya temas','Geri çek → kaudalden geç','İlk temas derinliği + en çok 3 cm'];
      return akis(S,adlar,i===2?'clin':'warn');
    }
  });

  function akis(S,adlar,renk) {
    const w=Math.min(S.w-16,390), x=(S.w-w)/2, m=S.w/2;
    return adlar.map((ad,i)=>S.kutu(x,9+i*79,w,47,{yazi:ad,renk,dolgu:i===2?renk+'-soft':'paper'})+
      (i<2?S.ok([ [m,57+i*79],[m,84+i*79] ],{renk}):'')).join('');
  }

  VIZ.kl23e_ultrason = el => SEKIL.adim(el,{
    ...boyut, oto:false, baslik:'Üç transvers çıkıntı ve kök planı',
    adimlar:['Kemik işaretleri','Psoas ve pleksus','İğne aralığı'].map((ad,i)=>({ad,metin:O.ultrason[i]})),
    ortak(S,i) {
      const m=S.w/2;
      const c=[-101,0,101].map((dx,k)=>S.kutu(m+dx-14,49,28,86,{renk:'muted',dolgu:'line',r:3})+
        S.t(m+dx,35,'L'+(k+2),orta)).join('');
      let alt=S.t(m,207,'Transvers çıkıntıların gölgeleri',orta);
      if(i>0) alt=S.kutu(m-150,151,300,47,{yazi:'Psoas · posterior kök planı',renk:'clin',dolgu:'clin-soft'});
      if(i===2) alt+=S.ok([ [m+51,50],[m+51,144] ],{renk:'accent',w:4})+
        S.t(m,222,'L3–L4 aralığı → 20 mL',orta);
      return c+alt;
    }
  });

  VIZ.kl23e_safen = el => {
    const adlar=['Sinir görülüyor','Sinir seçilemiyor','Tibial tüberozite','Medial malleol'];
    const yollar=[
      ['Diz üstü · kanal distali','Sartorius ile vastus medialis arası','Görülen siniri hedefle · 5–10 mL'],
      ['Diz üstü · kanal distali','Sartorius ile vastus medialis arası','Planı hidrodiseke et · 5–10 mL'],
      ['Tibial tüberozitenin 2 cm distali','Mediale, bacağın arkasına doğru','İlerlerken infiltre et · 5–10 mL'],
      ['Ayak bileği','Medial malleolü bul','Medial hat boyunca infiltre et · 5 mL']
    ];
    return SEKIL.sahne(el,{...boyut, baslik:'Safen blokta düzey ve hedef seçimi',
      secenek:{id:'yol',ad:'Yaklaşım veya ultrason bulgusu',liste:adlar.map((ad,i)=>({ad,d:String(i)}))},
      ciz:(S,t,p)=>akis(S,yollar[p.yol],'clin'), metin:p=>O.safen[p.yol]
    });
  };

  VIZ.kl23e_yurume = el => {
    const gruplar=['Blok yok','Femoral blok','Sürekli kanal kateteri'];
    const sonuc=[
      ['Ağrı','Yürüyüş mesafesi sınırlı'],
      ['Kas güçsüzlüğü','Yürüyüş mesafesi sınırlı'],
      ['Kuadriseps daha az etkilenir','İlk gün daha uzun yürüyüş']
    ];
    return SEKIL.sahne(el,{...boyut, baslik:'Diz artroplastisi sonrası ilk gün',
      secenek:{id:'grup',ad:'Analjezi yaklaşımı',liste:gruplar.map((ad,i)=>({ad,d:String(i)}))},
      ciz:(S,t,p)=>akis(S,[gruplar[p.grup],...sonuc[p.grup]],'basic'), metin:p=>O.yurume[p.grup]
    });
  };

  VIZ.kl23e_konum = el => resim(el,'Adduktor kanal için hasta ve prob','img/klinik/23e-konum.webp',1121,[
    nokta(760,490,'Hafif fleksiyondaki diz',O.konum[0]),
    nokta(576,381,'Transvers lineer prob',O.konum[1])
  ],'Medial uylukta probun eksenini ve dizin konumunu inceleyin. [[K7 s. 1926]]');
})();
