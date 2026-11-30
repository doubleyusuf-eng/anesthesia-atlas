(function () {
  'use strict';
  const VIZ = window.VIZ;
  const sec = (ad, adlar) => ({id:'kip', ad, liste:adlar.map(ad => ({ad, d:ad}))});
  const ortada = {a:'middle', c:'b'};
  const noktalar = [
    [108,131,'APL ayarı','Ekspirasyon kolundaki valfin açılma basıncı yay ayarıyla değişir. [[K6 s. 239–240]]'],
    [223,188,'Taze gaz girişi','Taze gaz inspirasyon valfinden önce devreye katılır. [[K6 s. 240]]'],
    [328,210,'Tek yönlü valf','Her koldaki tek yönlü valf, gazın halka boyunca tek yönde dolaşmasını sağlar. [[K6 s. 240]]'],
    [476,211,'Diğer kolun valfi','İnspirasyon ve ekspirasyon yollarının her birinde bir valf vardır. [[K6 s. 240]]'],
    [601,43,'Körüklü hortum','Körüklenme katlanmayı önler, geniş iç çap direnci azaltır. [[K6 s. 239]]'],
    [903,199,'Hasta bağlantısı','Hastanın hava yolunu devreye bağlayan uçtur. [[K6 s. 238]]'],
    [327,492,'Soda kireci kabı','Ekspirasyon gazı granüllerden geçerken karbondioksit emilir. [[K6 s. 241–242]]'],
    [84,512,'Rezervuar torbası','Torba inspirasyon için gaz depolar ve spontan solunum paterni hareketinden izlenebilir. [[K6 s. 239]]']
  ];
  VIZ.fk14a_cihaz = el => SEKIL.cizim(el, {
    baslik:'Halka sistemin dıştan görünümü', giris:'Parçaları seçerek görevlerini inceleyin. [[K6 s. 239–241]]',
    gorunumler:[{ad:'Halka sistem', resim:'img/fizik/14a-halka.webp', en:1024, boy:683,
      noktalar:noktalar.map(([x,y,ad,metin])=>({x,y,ad,metin}))}]
  });

  // Aynı gerilimde iki küre için Laplace oranı, mutlak torba ölçümü değildir.
  VIZ.fk14a_laplace = el => SEKIL.grafik(el, {
    baslik:'Sabit duvar geriliminde yarıçap ve basınç oranı', vb:[510,275], vbDar:[350,275],
    x:{min:1,max:2,ad:'Yarıçap oranı (r/r₀)',adimlar:[1,1.5,2]},
    y:{min:0,max:1,ad:'Basınç oranı (ΔP/ΔP₀)',adimlar:[0,0.5,1]},
    param:[{id:'oran',ad:'Referansa göre yarıçap',min:1,max:2,adim:0.01,deger:1}],
    egriler:[{f:x=>1/x,renk:'accent'}],
    noktalar:p=>[{x:p.oran,y:1/p.oran}], dikey:p=>[{x:p.oran}],
    okuma:p=>'Seçilen yarıçap oranı '+p.oran.toFixed(2).replace('.',',')+
      ' için basınç oranı '+(1/p.oran).toFixed(2).replace('.',',')+
      ' olur (sabit gerilimli küre modeli). [[K6 s. 239]]'
  });

  const siniflar={
    A:'Magill’de taze gaz torba ucundan girer ve APL maskeye yakındır. [[K6 s. 244–245]]',
    B:'Taze gaz girişi APL’nin hastadan uzak tarafındadır; hortum ve torba birlikte rezervuar oluşturur. [[K6 s. 245]]',
    C:'Waters düzenidir. Çok yüksek akımla çalıştığı için anestezik gaz vermede nadiren kullanılır, resüsitasyon balon-valf-maskesi de bir C türüdür. [[K6 s. 245–246]]',
    D:'Gaz hastaya yakın girer; torba ve APL ekspirasyon kolunun uzak ucundadır. [[K6 s. 246–247]]',
    E:'Ayre T-parçasında taze gaz hasta ucuna gelir, ekspirasyon gazı açık koldan uzaklaşır. [[K6 s. 248–249]]',
    F:'Jackson-Rees düzeninde T-parçasının uzak ucuna delikli torba eklenmiştir. [[K6 s. 248]]'
  };
  const fazlar={
    'A · Spontan':[
      'Negatif basınç APL’yi kapatır; torba ve devredeki gaz hastaya gider. [[K6 s. 244]]',
      'Torba taze gazla dolarken ilk 150 mL ölü boşluk gazı hortuma döner. [[K6 s. 244]]',
      'Torba doldukça direnç artar; alveol gazı hastaya yakın APL’den çıkar. [[K6 s. 244]]',
      'Taze gaz, hasta yönünde yüksek dirençle karşılaşır ve APL yakınındaki gazı dışarı süpürür. [[K6 s. 244]]'],
    'D · Spontan':[
      'Hasta negatif basınçla devreden gaz çekerken torba söner. [[K6 s. 246]]',
      'Solukla geri dönen gaz, hasta ucundan giren taze gazla birlikte torbaya ilerler. [[K6 s. 246]]',
      'Uzak uçta alveol, ölü boşluk ve taze gaz karışır; basınç eşiği geçildiğinde karışımın fazlası APL’den çıkar. [[K6 s. 246]]',
      'Hasta ucundan giren taze gaz karışımı uzak uçtaki APL’ye doğru süpürür. [[K6 s. 246]]']
  };

  // Aynı bağlantı parçaları, devreler karşılaştırılırken aynı silueti korur.
  const sahne = {vb:[520,235], vbDar:[360,235], hareket:true};
  const yol = (S,d,dolgu='none',kenar='muted',w=2) =>
    `<path d="${d}" fill="${S.renk(dolgu)}" stroke="${S.renk(kenar)}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"/>`;
  const grup = (x,y,icerik,sx=1,sy=sx) =>
    `<g transform="translate(${x} ${y}) scale(${sx} ${sy})">${icerik}</g>`;
  const tekrar = (n,fn) => Array.from({length:n},(_,i)=>fn(i)).join('');
  function boru(S,d,cap=16) {
    return yol(S,d,'none','muted',cap+3)+yol(S,d,'none','paper',cap);
  }
  function oluk(S,x1,x2,y,r) {
    return tekrar(Math.max(0,Math.floor((x2-x1)/7)),i=>
      yol(S,`M${x1+i*7} ${y-r}q4 ${r} 0 ${2*r}`,'none','line',2));
  }
  function torba(S,x,y,genislik=1,acik=false) {
    return grup(x,y,yol(S,'M-7 0H7V9C7 19 24 22 23 46C22 64 9 69 5 73L4 78H-4L-5 73C-9 69 -22 64 -23 46C-24 22 -7 19 -7 9Z','basic-soft','basic')
      +yol(S,'M-5 22Q-17 47 -8 60','none','basic',1.6)
      +(acik?boru(S,'M0 76v9',6):''),genislik,.83);
  }
  function maske(S,x,y) {
    return grup(x,y,yol(S,'M-20 -6H-10Q-5 -8 2 -22Q7 -31 13 -24L25 13Q27 20 19 22L3 23Q-2 23 -7 10L-12 6H-20Z','basic-soft','basic')
      +yol(S,'M12 -25Q18 -15 26 14Q29 22 21 24','none','muted',5));
  }
  function apl(S,x,y,acik) {
    const h=acik?-6:0;
    return grup(x,y,boru(S,'M0 0v-15',9)+yol(S,'M-14 -15V-40H14V-30H22V-22H14V-15Z','paper')
      +yol(S,'M-11 -42h22v-6h-22Z','muted')
      +yol(S,`M0 -40l-5 3 10 4 -10 4 5 ${12+h}`,'none','muted',1.6)
      +yol(S,`M-9 ${-17+h}h18`,'none','clin',3));
  }
  function flot(S,pts,t,col='accent',n=5) {
    return S.akis(pts,t,{renk:col,hiz:.23,n,r:3.6})+S.ok(pts.slice(-2),{renk:col,w:1.6});
  }
  const evre = sec('Solunum evresi',['İnspirasyon','Ekspirasyon']);
  const halkaMetin = ({kip}) => kip==='İnspirasyon'
    ? 'Absorbandan geçen gaz taze gazla birleşir. İnspirasyon diski kalkar ve gaz hastaya ulaşır. [[K6 s. 240]]'
    : 'Ekspirasyon diski kalkarken inspirasyon diski yuvasına oturur. Gaz rezervuara döner, basınç sınırı aşılırsa APL’den çıkar. [[K6 s. 240–241]]';

  function disk(S,x,y,acik,ters) {
    return grup(x,y,yol(S,'M-36 8V-2H-27Q-27 -37 0 -38Q27 -37 27 -2H36V8H4V0H-11V8Z','paper')
      +yol(S,'M-18 7v-13h12v13','none','muted',2)
      +yol(S,`M-21 ${acik?-18:-7}h19`,'none',acik?'accent':'clin',4)
      +(acik?yol(S,'M-11 2v-13q0 -12 11 -10l17 11','none','accent',2):''),ters?-1:1,1);
  }
  function halkaKesiti(S,t,{kip}) {
    const ins=kip==='İnspirasyon', m=S.w/2, r=S.w-60;
    let s=boru(S,`M58 160V75Q58 61 73 61H${r-20}L${r+3} 113L${r-20} 169H75Q58 169 58 160`,12)
      +boru(S,`M${r+3} 113h23`,12)+maske(S,r+32,113)
      +S.kutu(34,93,48,45,{dolgu:'paper',renk:'muted',r:7})
      +tekrar(21,i=>S.daire(41+(i%7)*5.6,101+Math.floor(i/7)*10+(i%2)*2,2.6,{dolgu:'warn-soft',renk:'warn',w:1}))
      +disk(S,m,61,ins,false)+disk(S,m,169,!ins,true);
    const p=ins?[ [59,88],[59,63],[m-32,61] ]:[ [r+2,116],[r-19,168],[m+33,169] ];
    const q=ins?[ [m+32,61],[r-20,61],[r+2,111] ]:[ [m-33,169],[60,169],[59,141] ];
    return s+flot(S,p,t,ins?'accent':'clin',3)+flot(S,q,t,ins?'accent':'clin',3)
      +S.t(m,16,'İnspirasyon valfi',ortada)+S.t(m,206,'Ekspirasyon valfi',ortada)
      +S.t(58,225,'CO₂ emici',ortada);
  }
  VIZ.fk14a_halka = el => SEKIL.sahne(el,{...sahne,baslik:'Tek yönlü valflerin kesiti',secenek:evre,ciz:halkaKesiti,metin:halkaMetin});

  VIZ.fk14a_denge = el => SEKIL.grafik(el,{
    baslik:'Oksijen girişine göre net oksijen dengesi',vb:[530,330],vbDar:[365,320],
    x:{min:250,max:500,ad:'Oksijen girişi (mL/dk)',adimlar:[250,375,500]},
    y:{min:-250,max:250,ad:'Net O₂ (mL/dk)',adimlar:[-250,0,250]},
    param:[{id:'tuketim',ad:'Oksijen tüketimi',min:250,max:500,adim:1,deger:375,birim:'mL/dk'},
      {id:'giris',ad:'Oksijen girişi',min:250,max:500,adim:1,deger:250,birim:'mL/dk'}],
    egriler:[{f:(x,p)=>x-p.tuketim}],yatay:()=>[{y:0}],
    noktalar:p=>[{x:p.giris,y:p.giris-p.tuketim}],
    okuma:p=>`Giriş − tüketim = ${p.giris-p.tuketim} mL/dk. ${p.giris===p.tuketim?'Giriş tüketimi karşılar.':p.giris<p.tuketim?'Halkadaki oksijen azalır.':'Giriş tüketimi aşar.'} [[K6 s. 240–241]]`
  });

  const kimya = {
    'Karbonik asit':'CO₂ suyla birleşir. Karbonik asit oluşumu yavaş ve hız sınırlayıcıdır. [[K6 s. 242]]',
    'Bikarbonat':'Karbonik asit NaOH ile tepkimeye girer ve karbon bikarbonata geçer. [[K6 s. 242]]',
    'Karbonat':'Karbon CaCO₃ içinde tutulur. Ca(OH)₂ tüketilir, NaOH yeniden oluşur ve su açığa çıkar. [[K6 s. 242]]'
  };
  VIZ.fk14a_kimya = el => SEKIL.sahne(el,{
    ...sahne,baslik:'Soda kireci yüzeyinde karbonun tutulması',secenek:sec('Tepkime',Object.keys(kimya)),
    ciz:(S,t,{kip})=>{
      const m=S.w/2,son=kip==='Karbonat',ilk=kip==='Karbonik asit';
      const sinir=`M4 158Q${m*.55} 86 ${m} 123T${S.w-4} 115`;
      let s=yol(S,sinir+`V211H4Z`,'basic-soft','basic')
        +yol(S,`M4 190Q${m*.55} 121 ${m} 154T${S.w-4} 148V211H4Z`,'warn-soft','warn')
        +tekrar(15,i=>yol(S,`M${20+i*(S.w-40)/15} ${187+i%3*6}l5 -3 5 2`,'none','warn',1.3));
      const u=(t*.22)%1, x=m-68+86*u;
      const y=ilk?42+92*u:son?131+37*u:131+5*u;
      const bilesik=ilk?(u<.78?'CO₂':'H₂CO₃'):son?(u<.65?'HCO₃⁻':'CaCO₃'):(u<.45?'H₂CO₃':'HCO₃⁻');
      // İşaret yalnız karbon atomunu izler; bütün molekülün yapısal formülü değildir.
      s+=grup(x,y,S.daire(0,0,10,{dolgu:'clin-soft',renk:'clin'})+
        S.t(0,4,'C',{a:'middle',c:'k b',renk:'clin'}));
      return s+S.t(14,28,'Gaz', {c:'b m'})+S.t(x+17,y+5,bilesik,{c:'b'})
        +S.t(S.w-15,98,'Su filmi',{a:'end',c:'k'})+S.t(16,208,'Soda kireci granülü',{c:'b'})
        +(son?tekrar(5,i=>yol(S,`M${m+i*9} 165l4 -7 6 3 -2 8Z`,'paper','warn')):'');
    },metin:({kip})=>kimya[kip]
  });

  function mapleson(S,t,tip,faz) {
    const r=S.w-38,b=tip==='C'?r-110:42,y=121;
    const g=tip==='A'?b+12:'BC'.includes(tip)?r-74:r-35;
    const v=tip==='D'?b+19:r-40;
    const valf='ABCD'.includes(tip),acik=faz>=3,son=tip==='F';
    let s=boru(S,`M${b} ${y}H${r-12}`,19)
      +(tip==='C'?'':oluk(S,b+8,r-85,y,9))
      +maske(S,r,y)+boru(S,`M${g} ${y-52}v50`,9)
      +flot(S,[ [g,y-54],[g,y-10] ],t,'accent',2)
      +S.t(g,52,'Taze gaz',ortada);
    if(valf) s+=apl(S,v,y-8,acik)+S.t(v+4,50,'APL',{a:'start',c:'b'});
    if(tip==='E') s+=S.ok([ [b+6,y],[b-24,y] ],{renk:'clin'})+S.t(b,166,'Açık uç',ortada);
    else s+=boru(S,`M${b+8} ${y}H${b}v18`,12)
      +torba(S,b,y+18,faz===1?.62:faz===2?.84:1,son)
      +S.t(b,228,son?'Açık uç':'Torba',ortada);
    if(faz) {
      let yol1;
      if(faz===1) yol1=[ [b,y+16],[b,y],[r-16,y] ];
      else if(tip==='A' && faz===4) yol1=[ [g,y],[v,y],[v,y-25] ];
      else if(tip==='A' && faz===3) yol1=[ [r-16,y],[v,y],[v,y-25] ];
      else yol1=[ [faz===4?g:r-16,y],[faz===4?v:b,y],[faz===4?v:b,faz===4?y-25:y+16] ];
      s+=flot(S,yol1,t,faz===1||faz===4?'accent':'clin',6);
      if(acik) s+=flot(S,[ [v+17,y-34],[v+30,y-34],[v+35,y-46] ],t,'clin',2);
    }
    return s;
  }
  VIZ.fk14a_sinif = el => SEKIL.sahne(el,{
    ...sahne,baslik:'Mapleson devrelerinin parça yerleşimi',secenek:sec('Mapleson sınıfı',Object.keys(siniflar)),
    ciz:(S,t,{kip})=>mapleson(S,t,kip), metin:({kip})=>siniflar[kip]
  });
  VIZ.fk14a_faz = el => SEKIL.sahne(el,{
    ...sahne,baslik:'Spontan solunumda gaz akımı',secenek:sec('Devre',Object.keys(fazlar)),
    param:[{id:'faz',ad:'Solunum evresi',min:1,max:4,adim:1,deger:1}],
    ciz:(S,t,{kip,faz})=>mapleson(S,t,kip[0],faz)+S.t(12,21,['İnspirasyon','Erken ekspirasyon','Geç ekspirasyon','Ekspirasyon sonu bekleme'][faz-1],{c:'b'}),
    metin:({kip,faz})=>fazlar[kip][faz-1]
  });

  VIZ.fk14a_bain = el => SEKIL.sahne(el,{
    ...sahne,baslik:'Bain koaksiyel hortumunun kesiti',secenek:sec('İç bağlantı',['Bağlı','Ayrılmış']),
    ciz:(S,t,{kip})=>{
      const r=S.w-29,kopuk=kip==='Ayrılmış',x=kopuk?98:48;
      let s=yol(S,`M17 86H${r+6}V154H17Z`,'paper','none',0)
        +yol(S,`M17 86H${r+6}M17 154H${r+6}`,'none','muted',3)
        +oluk(S,60,r-30,120,33)
        +yol(S,`M47 98H${r-15}V143H47Z`,'paper','none',0)
        +boru(S,`M15 112H51`,16)+boru(S,`M${x} ${kopuk?118:112}Q${x+20} 112 ${x+40} 112H${r}`,14)
        +flot(S,[ [r-5,139],[31,139] ],t,'clin',6);
      const gaz=kopuk?[ [17,112],[52,112],[74,123],[63,135],[35,139] ]:[ [17,112],[r,112] ];
      return s+flot(S,gaz,t,'accent',kopuk?4:7)+S.t(15,42,'Makine ucu',{c:'b'})+S.t(S.w-15,42,'Hasta ucu',{a:'end',c:'b'})
        +S.t(S.w/2,191,kopuk?'Ayrılma yerinde karışım':'İç lümen → hasta',ortada)
        +S.t(S.w/2,214,'Dış lümen → makine',{a:'middle',renk:'clin'});
    },metin:({kip})=>kip==='Bağlı'?'Taze gaz iç lümenden hastaya gider. Ekspirasyon gazı dış lümenden makineye döner. [[K6 s. 247]]':'İç hortum ayrılınca taze gaz dış kola karışır. Yüksek akım oluşan büyük ölü boşluğu telafi edemez. [[K6 s. 247]]'
  });

  VIZ.fk14a_atik = el => SEKIL.sahne(el,{
    ...sahne,baslik:'Atık gaz hattının kesiti',secenek:sec('Uzaklaştırma yöntemi',['Aktif','Pasif','Aktif kömür']),
    ciz:(S,t,{kip})=>{
      const m=S.w/2,r=S.w-34,y=121,aktif=kip==='Aktif',komur=kip==='Aktif kömür';
      let s=boru(S,`M20 73v28q0 20 21 20H${r}`,15)
        +oluk(S,47,m-53,y,7)+S.t(12,48,'Devre egzozu',{c:'b'})
        +flot(S,[ [20,76],[20,105],[39,y],[m-44,y] ],t,'clin',4);
      if(aktif||komur) {
        s+=yol(S,`M${m-45} 114q12 0 16 -17v-9h58v9q4 17 16 17v14q-12 0 -16 18v9h-58v-9q-4 -18 -16 -18Z`,'paper')
          +S.t(komur?m:m-25,185,komur?'Kömür kartuşu':'Rezervuar',ortada);
        if(komur) s+=tekrar(28,i=>yol(S,`M${m-25+i%7*7} ${100+Math.floor(i/7)*12+i%3}l4 -2 4 5 -5 3Z`,'muted','ink',1))
          +S.t(r,90,'N₂O',{a:'middle',renk:'basic'});
        else s+=yol(S,`M${m-18} 88v-15m12 15v-15`,'none','basic',3)
          +S.t(m,54,'Emniyet açıklığı',ortada)
          +yol(S,`M${m+12} 99l6 6 -6 6 6 6 -6 6 6 6 -6 6 6 6`,'none','basic',2)
          +S.t(m+35,211,'Bakteri filtresi',ortada)
          +yol(S,`M${m+20} 148l16 46`,'none','muted',1);
      } else s+=flot(S,[ [m-45,y],[m+45,y] ],t,'clin',3)+S.t(m,180,'Devrede kalan basınç',ortada);
      if(aktif) {
        s+=S.daire(r-19,y,22,{dolgu:'basic-soft',renk:'basic'})
          +grup(r-19,y,`<g transform="rotate(${t*100})">${tekrar(4,i=>`<g transform="rotate(${i*90})">${yol(S,'M0 0Q-12 -7 -5 -16Q4 -19 3 -10Z','basic','basic',1)}</g>`)}</g>`)
          +S.t(r-19,172,'Fan',ortada);
      }
      return s+flot(S,[ [m+48,y],[aktif?r-43:r+6,y] ],t,komur?'basic':'clin',3)
        +S.ok([ [r+3,y],[r+20,y] ],{renk:komur?'basic':'clin'});
    },metin:({kip})=>kip==='Aktif'?'Fan, pompa veya Venturi sistemi düşük negatif basınç oluşturur. Rezervuarın emniyet açıklıkları ve bakteri filtresi devre ile dış egzoz arasındadır. [[K6 s. 251]]':
      kip==='Pasif'?'Devrenin artık basıncı gazı egzoz hattından dış ortama iter. Devre akımındaki değişiklikler uzaklaştırmayı aksatabilir. [[K6 s. 250–251]]':
      'Pasif Cardiff Aldasorber’de aktif kömür uçucu ajanları tutar, N₂O kartuştan geçer. [[K6 s. 251]]'
  });

  VIZ.fk14a_halka3b = el => SEKIL.uc(el,{
    baslik:'Tek yönlü halka devresi',secenek:evre,
    gorus:{target:[0,.43,0],dist:2.42,theta:.16,phi:.90,fitAspect:1.60,groundR:1.45},
    kur(K,G,A) {
      const {THREE:T,put,MAT,std,glass}=K;
      const matGaz=std(0x168ac4,.35),matDonus=std(0xc36a38,.35);
      const saydam=glass(0x97c7d2,.22),kapak=std(0x697682,.38);
      const goruntu=(geometri,mat,x,y,z)=>put(G,new T.Mesh(geometri,mat),x,y,z);
      const silindir=(r,h,mat,x,y,z)=>goruntu(new T.CylinderGeometry(r,r,h,36),mat,x,y,z);
      const kure=new T.SphereGeometry(1,20,14);
      function hat(pts,r,mat,koruk=false) {
        const egri=new T.CatmullRomCurve3(pts.map(p=>new T.Vector3(...p)));
        if(koruk) put(G,K.corrugated(egri,r,mat));
        else goruntu(new T.TubeGeometry(egri,60,r,14,false),mat,0,0,0);
        return egri;
      }
      const x=-.42,yi=.59;
      silindir(.132,.35,saydam,x,.34,0);
      silindir(.146,.045,kapak,x,.15,0);
      silindir(.146,.045,kapak,x,.53,0);
      const granuller=new T.InstancedMesh(kure,std(0xe0d4ad,.84),176);
      const tas=new T.Object3D();
      for(let i=0;i<176;i++) {
        const a=i*2.4,r=.102*Math.sqrt((i%22+.5)/22);
        tas.position.set(x+r*Math.cos(a),.189+.040*Math.floor(i/22),r*Math.sin(a));
        tas.scale.set(.021,.025,.018);tas.updateMatrix();granuller.setMatrixAt(i,tas.matrix);
      }
      G.add(granuller);
      const giris=hat([ [x,.55,0],[x,yi,-.13],[-.31,yi,-.23],[-.15,yi,-.23],[.25,.62,-.26],[.50,.54,-.16],[.64,.53,0] ],.037,saydam,true);
      const donus=hat([ [.64,.53,0],[.50,.54,.16],[.25,.62,.26],[-.15,yi,.23],[-.32,yi,.23],[-.48,.51,.23],[-.57,.23,.19],[x,.15,0] ],.037,saydam,true);
      hat([ [.64,.53,0],[.72,.53,0],[.79,.53,0] ],.045,MAT.shell);
      hat([ [x-.15,.77,-.16],[x-.07,.68,-.15],[x,yi,-.13] ],.026,matGaz);
      hat([ [-.48,.51,.23],[-.63,.51,.30],[-.67,.43,.30] ],.03,kapak);
      const profil=[ [0,-.29],[.015,-.27],[.058,-.22],[.088,-.14],[.092,-.09],[.075,-.02],[.031,.045],[.021,.08] ];
      const balon=goruntu(new T.LatheGeometry(profil.map(v=>new T.Vector2(...v)),40),std(0x19675d,.52),-.67,.35,.30);
      const aplX=-.34,aplZ=.23;
      silindir(.049,.13,kapak,aplX,.66,aplZ);
      silindir(.058,.052,MAT.dark,aplX,.752,aplZ);
      hat([ [aplX,.67,aplZ],[aplX-.04,.67,aplZ+.05],[aplX-.06,.66,aplZ+.10] ],.021,kapak);
      function valf(z,mat) {
        silindir(.066,.031,kapak,-.15,yi,z);
        silindir(.063,.090,saydam,-.15,yi+.058,z);
        return silindir(.051,.010,mat,-.15,yi+.024,z);
      }
      const inspirasyon=valf(-.23,matGaz),ekspirasyon=valf(.23,matDonus);
      const akim=(egri,mat)=>Array.from({length:12},(_,i)=>{
        const tane=goruntu(kure,mat,0,0,0);tane.scale.setScalar(.017);
        return (t,etkin)=>{tane.visible=etkin;if(etkin)tane.position.copy(egri.getPointAt((t*.20+i/12)%1));};
      });
      const ileri=akim(giris,matGaz),geri=akim(donus,matDonus);
      A.etiket('Taze gaz',[x-.14,.83,-.17]);A.etiket('APL',[aplX,.84,aplZ]);
      A.etiket('CO₂ emici',[x,.10,0]);A.etiket('Hasta',[.70,.65,0]);
      return {upd(dt,t,p) {
        const ins=p.kip==='İnspirasyon';
        inspirasyon.position.y=yi+(ins?.066:.022);
        ekspirasyon.position.y=yi+(ins?.022:.066);
        balon.scale.x=balon.scale.z=ins?.72:1.08;
        ileri.forEach(f=>f(t,ins));geri.forEach(f=>f(t,!ins));
      }};
    },
    metin:halkaMetin,
    yedek:kutu=>{
      // Üst kitin kontrolleri aynı kaptadır; yedekte yalnız yerel kontroller çalışır.
      const ust=kutu.parentElement;
      ust.querySelector('.sk-ust').hidden=true;
      ust.querySelector('.sk-alt').hidden=true;
      const yer=document.createElement('div');kutu.appendChild(yer);
      yer.addEventListener('click',e=>e.stopPropagation());
      SEKIL.sahne(yer,{...sahne,hareket:false,baslik:'Halka devresi, iki boyutlu kesit',secenek:evre,ciz:halkaKesiti,metin:halkaMetin});
    }
  });
})();
