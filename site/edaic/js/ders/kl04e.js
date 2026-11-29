(function () {
  'use strict';
  const VIZ = window.VIZ;
  const basliklar = {
    hazirlik:'Çocuğun ameliyat öncesi değerlendirilmesi', sant:'Lezyona göre dolaşım hedefleri',
    kpb:'Pediatrik baypasın evreleri', aday:'Pulmoner direncin nakil adaylığına etkisi',
    greft:'Nakilde implantasyon sırası', pompa:'Sol kalp desteğinde akım ve şant',
    birikim:'Perikard sıvısının birikme hızı', drenaj:'Tamponadda drenaj yolu',
    trase:'Santral venöz basınçta x ve y inişleri',
  };
  const boyut = {vb:[460,188], vbDar:[320,188]};
  function akis(S, kutular) {
    const orta = S.w/2;
    return kutular.map((yazi,i) => {
      const y = 4 + i*66;
      const ok = i ? S.ok([[orta,y-25],[orta,y-3]],{renk:'muted'}) : '';
      return ok + S.kutu(10,y,S.w-20,40,{yazi, dolgu:i===2?'accent-soft':'paper', renk:i===2?'accent':'line'});
    }).join('');
  }
  function karar(el, ad, ciz = akis) {
    const secimler = KL04E_SEKILLER[ad];
    return SEKIL.sahne(el, {...boyut, baslik:basliklar[ad],
      secenek:{id:'dal',ad:basliklar[ad],liste:secimler.map(([etiket],i)=>({ad:etiket,d:String(i)}))},
      ciz:(S,t,p)=>ciz(S,secimler[p.dal][1],Number(p.dal)),
      metin:p=>secimler[p.dal][2],
    });
  }
  function evreler(el,ad) {
    return SEKIL.adim(el,{...boyut,baslik:basliklar[ad],oto:false,
      adimlar:KL04E_SEKILLER[ad].map(([etiket,kutular,metin])=>({ad:etiket,metin,ciz:S=>akis(S,kutular)}))});
  }
  VIZ.kl04e_hazirlik = el => karar(el,'hazirlik');
  VIZ.kl04e_sant = el => karar(el,'sant',(S,kutular,kip) => {
    if (kip === 2) return akis(S,kutular);
    const sol = S.w*0.25, sag = S.w*0.75, orta = S.w/2;
    const bas = kip === 0 ? sol : sag, son = kip === 0 ? sag : sol;
    return S.kutu(sol-59,16,118,44,{yazi:'Sağ kalp',dolgu:'basic-soft'}) +
      S.kutu(sag-59,16,118,44,{yazi:'Sol kalp',dolgu:'clin-soft'}) +
      S.ok([[bas,60],[bas,89],[son,89],[son,61]],{renk:'accent',w:3}) +
      S.t(orta,118,kip===0?'Sağdan sola şant':'Soldan sağa şant',{a:'middle',c:'b'}) +
      S.kutu(8,136,S.w-16,38,{yazi:kutular[2],dolgu:'accent-soft'});
  });
  VIZ.kl04e_kpb = el => evreler(el,'kpb');
  VIZ.kl04e_aday = el => karar(el,'aday');
  VIZ.kl04e_greft = el => evreler(el,'greft');
  VIZ.kl04e_pompa = el => karar(el,'pompa');
  VIZ.kl04e_birikim = el => karar(el,'birikim',(S,kutular,kip) => {
    const x = 35, y = 134, w = S.w-70;
    const iz = kip ? [[0,0],[.25,.01],[.54,.035],[.76,.08],[.96,.14]]
      : [[0,0],[.08,.03],[.15,.14],[.20,.39],[.24,.84]];
    const yol = iz.map(([u,v])=>[x+u*w,y-v*98]);
    return S.t(14,20,'Perikard basıncı · şematik') +
      S.ok([[x,31],[x,y],[S.w-14,y]],{renk:'muted'}) +
      S.cizgi(yol,{renk:'accent',w:3}) +
      S.t(S.w-18,156,'Biriken hacim',{a:'end'}) +
      S.t(S.w/2,183,kutular[0],{a:'middle',c:'b'});
  });
  VIZ.kl04e_drenaj = el => karar(el,'drenaj');
  VIZ.kl04e_trase = el => karar(el,'trase',(S,kutular,kip) => {
    const y = kip ? 131 : 61;
    const X = u => 16+(S.w-36)*u;
    const iz = [[0,76],[.08,62],[.14,45],[.2,71],[.24,65],[.35,116],[.4,119],
      [.53,78],[.62,53],[.72,y],[.8,y-2],[.94,71],[1,66]].map(([u,v])=>[X(u),v]);
    return S.t(16,22,'Santral venöz basınç') + S.ok([[16,34],[16,155],[S.w-12,155]],{renk:'muted'}) +
      S.cizgi(iz,{renk:'accent',w:3}) + S.t(X(.37),143,'x',{a:'middle',c:'b'}) +
      S.t(X(.76),kip?149:93,kip?'y belirgin':'y silik',{a:'middle',c:'b'}) +
      S.t(S.w-14,180,'Zaman',{a:'end'});
  });
  function resim(el, dosya, baslik, boy, giris, noktalar) {
    return SEKIL.cizim(el,{baslik,giris,gorunumler:[{ad:baslik,resim:dosya,
      en:1024,boy,noktalar:noktalar.map(([x,y,ad,metin])=>({x,y,ad,metin}))}]});
  }
  VIZ.kl04e_lvad = el => resim(el,'img/klinik/04e-lvad.webp','Sol ventrikül destek cihazı',952,
    'Sol ventrikülden başlayın ve pompadan çıkan kanın aorta izlediği yolu bulun. [[K7 s. 878–879]]',[
      [707,780,'Ventrikülden giriş','Cihaz sol ventriküldeki kanı alır, dolum yetersizse pompa akımı düşer. [[K7 s. 878–879]]'],
      [663,867,'Sürekli akımlı pompa','Gösterilen destek tipinde kan pulsatil olmayan akımla pompalanır. [[K7 s. 878]]'],
      [268,490,'Aorta giden hat','Sol ventrikülden alınan kan bu yolla aortaya taşınır. [[K7 s. 878–879]]'],
      [448,222,'Çıkan aorta','Sol ventrikül destek cihazı sistemik dolaşıma kanı aortadan verir. [[K7 s. 878–879]]'],
    ]);
  VIZ.kl04e_subksifoid = el => resim(el,'img/klinik/04e-subksifoid.webp','Subksifoid drenajın yüzey anatomisi',683,
    'Sternum ile basit drenaj için tarif edilen subksifoid bölgeyi ayırt edin. [[K7 s. 883]]',[
      [517,327,'Sternum','Drenajla birlikte biyopsi veya perikardiyektomi gerektiğinde median sternotomi kullanılabilir. [[K7 s. 883]]'],
      [518,487,'Subksifoid bölge','Ksifoidin altındaki bu bölgeden basit drenaj lokal anesteziyle yapılabilir. [[K7 s. 883]]'],
    ]);
  VIZ.kl04e_mikroaksiyel = el => resim(el,'img/klinik/04e-mikroaksiyel.webp','Perkütan mikroaksiyel kan pompası',342,
    'İki açıklığı bulun ve her birinin aort kapağının hangi tarafında işlev gördüğünü söyleyin. [[K7 s. 879–880]]',[
      [211,182,'Ventrikülden kan girişi','Perkütan pompanın giriş bölümü kanı sol ventrikülden alır. [[K7 s. 879–880]]'],
      [765,182,'Aortaya kan çıkışı','Pompa aort kapağının ötesine kan vererek sol ventrikül işlevini geçici olarak destekler. [[K7 s. 879–880]]'],
    ]);
})();
