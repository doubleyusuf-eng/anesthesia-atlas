(() => {
  'use strict';
  const VIZ = window.VIZ;
  const nokta = (x,y,ad,metin) => ({x,y,ad,metin});
  function resim(el, ad, dosya, boy, giris, noktalar) {
    return SEKIL.cizim(el,{baslik:ad,giris,gorunumler:[{ad,resim:dosya,en:1024,boy,noktalar}]});
  }
  VIZ.rs02b_ped = el => resim(el,'Önden elektrot yerleşimi','img/resus/02b-ped.webp',936,'Sağ klavikulayı ve sol koltuk altını referans alarak iki pedi bulun. [[K7 s. 2394]]',[
    nokta(434,235,'Sağ üst ped','Ped sağ üst sternal kenarın yanında, klavikulanın hemen altında durur. [[K7 s. 2394]]'),
    nokta(768,444,'Sol yan ped','Ped sol meme başının lateralindedir, üst kenarı koltuk altının birkaç inç aşağısına gelir. [[K7 s. 2394]]')
  ]);
  const e7 = d => Math.max(0,100-7*d), e10 = d => Math.max(0,100-10*d);
  VIZ.rs02b_zaman = el => SEKIL.grafik(el,{baslik:'Şok gecikmesi ve başarı şansı',vb:[560,245],vbDar:[324,240],
    x:{min:0,max:15,ad:'Şoka kadar geçen süre (dk)',adimlar:[0,5,10,15]},
    y:{min:0,max:100,ad:'Başarı şansı (%, şematik)',adimlar:[0,50,100]},
    param:[{id:'dk',ad:'Gecikme',min:0,max:15,adim:1,deger:5,birim:'dk'}],
    egriler:[{f:e7,ad:'%7/dk',adYer:0.45},{f:e10,ad:'%10/dk',adYer:0.69,renk:'basic',kesik:true}],noktalar:p=>[{x:p.dk,y:e7(p.dk)},{x:p.dk,y:e10(p.dk),renk:'basic'}],
    dikey:p=>[{x:p.dk}],okuma:p=>`Seçilen gecikme: ${p.dk} dakika. Dakikada %7–10 düşüşle kalan şans yaklaşık %${e10(p.dk)}–${e7(p.dk)}; doğrular şematiktir. [[K7 s. 2392–2393]]`
  });
  VIZ.rs02b_tibia = el => resim(el,'Proksimal tibia kesiti','img/resus/02b-tibia.webp',1121,'Giriş noktasından ilik boşluğuna ilerlerken iğnenin büyüme plağından uzaklaşmasını izleyin. [[K7 s. 2398–2399]]',[
    nokta(495,398,'Epifiz plağı','İğne epifiz plağından uzaklaşacak şekilde ilerletilir. [[K7 s. 2398–2399]]'),
    nokta(284,455,'Tibial tüberozite','Giriş için tibial tüberozitenin 2–3 cm distali seçilir. [[K7 s. 2398]]'),
    nokta(331,610,'Kortikal giriş','Kitap tibiaya giriş açısını 45° olarak verir. [[K7 s. 2398]]'),
    nokta(530,810,'Medüller uç','İğneden ilik aspire edilebilmesi ve sıvının düzgün infüze edilmesi doğru yerleşimi doğrular. [[K7 s. 2398]]')
  ]);
  const ortada = {a:'middle',c:'b'};
  const ritimler = {
    af: {ad:'AF', enerji:'120–200 J', tepeler:[0.14,0.38,0.56,0.84]},
    flutter: {ad:'Flutter', enerji:'50–100 J', tepeler:[0.15,0.38,0.61,0.84]},
    psvt: {ad:'PSVT', enerji:'50–100 J', tepeler:[0.15,0.34,0.53,0.72,0.91]},
    vt: {ad:'Monomorfik VT', enerji:'100 J', tepeler:[0.15,0.34,0.53,0.72,0.91]},
    vf: {ad:'VF', enerji:'120–200 J'},
    pvt: {ad:'Polimorfik VT', enerji:'120–200 J'}
  };
  // Şematik monitör şeritleri. Yatay eksen zaman kalibrasyonu içermez.
  function sapma(u, id, tepeler) {
    if (id === 'vf') return (16+7*Math.sin(19*u))*Math.sin(97*u+2*Math.sin(25*u))+7*Math.sin(165*u);
    if (id === 'pvt') return (23*Math.cos(5*u)*Math.sin(93*u)+6*Math.sin(186*u));
    const dalga = (x,genislik) => Math.exp(-Math.pow(x/genislik,2));
    const taban = id === 'flutter' ? 7*((u*17)%1) : id === 'af' ? 2*Math.sin(150*u)+Math.sin(216*u) : 0;
    const genis = id === 'vt';
    return tepeler.reduce((y,r)=>{
      const d=u-r;
      return y-6*dalga(d+0.014,0.006)+34*dalga(d,genis?0.024:0.006)
        -15*dalga(d-0.021,genis?0.018:0.007)+6*dalga(d-0.07,0.022);
    },taban);
  }
  VIZ.rs02b_enerji = el => SEKIL.sahne(el,{
    baslik:'EKG ve şokun zamanlaması',vb:[590,210],vbDar:[350,210],hareket:true,sure:4,
    secenek:{id:'ritim',ad:'Ritim',liste:Object.entries(ritimler).map(([d,r])=>({d,ad:r.ad}))},
    ciz:(S,t,p)=>{
      const id=p.ritim, r=ritimler[id], x=u=>16+u*(S.w-32);
      const an=r.tepeler?r.tepeler[1]:0.46;
      let s=S.t(16,25,r.ad,{c:'b'})+S.t(S.w-16,25,r.enerji,{a:'end',c:'b',renk:'clin'});
      for(let gx=16;gx<S.w-15;gx+=16) s+=S.cizgi([ [gx,48],[gx,140] ],{renk:'line',w:0.8});
      for(let gy=48;gy<=140;gy+=16) s+=S.cizgi([ [16,gy],[S.w-16,gy] ],{renk:'line',w:0.8});
      const iz=Array.from({length:650},(_,i)=>[x(i/649),99-sapma(i/649,id,r.tepeler)]);
      s+=S.cizgi(iz,{renk:'basic',w:2.6});
      s+=S.ok([ [x(an),153],[x(an),r.tepeler?71:113] ],{renk:'clin',kesik:true});
      const u=t>=4?an:Math.min(t/3.25,1);
      const y=99-sapma(u,id,r.tepeler);
      s+=S.daire(x(u),y,4,{renk:'basic',dolgu:'paper'});
      if(Math.abs(u-an)<0.045) s+=S.daire(x(an),99-sapma(an,id,r.tepeler),9,{renk:'clin',dolgu:'none',w:2});
      return s+S.t(S.w/2,184,r.tepeler?'QRS ile senkronize şok':'Senkronize olmayan şok',ortada);
    },
    metin:p=>{
      const r=ritimler[p.ritim];
      const durum=p.ritim==='vt'?'Nabızlı, stabil monomorfik VT’de kardiyoversiyon gerekiyorsa':r.ad+' için';
      return durum+' başlangıç enerjisi '+r.enerji+' olarak gösterilmiştir. '+(r.tepeler?'Ok seçilen QRS kompleksini gösterir.':'Bifazik şok QRS beklenmeden verilir.')+' Şerit şematiktir. [[K7 s. 2394]] [[K7 s. 2397]]';
    }
  });

  function kararNoktasi(S,x,y,rx,ry,yazi) {
    return S.cizgi([ [x,y-ry],[x+rx,y],[x,y+ry],[x-rx,y],[x,y-ry] ],{renk:'basic',dolgu:'basic-soft'})
      +S.t(x,y+(Array.isArray(yazi)?-3:5),yazi,ortada);
  }
  function dallar(S,y,rx,sol,sag,hedefY) {
    const x=S.w/2, a=S.w/4, b=S.w-a;
    return S.ok([ [x-rx,y],[a,y],[a,hedefY] ],{renk:'clin'})
      +S.ok([ [x+rx,y],[b,y],[b,hedefY] ],{renk:'basic'})
      +S.t(a-7,y+24,sol,{a:'end',c:'k'})+S.t(b+7,y+24,sag,{c:'k'});
  }
  function eylem(S,x,y,w,h,yazi,renk) {
    return S.kutu(x-w/2,y,w,h,{yazi,renk,dolgu:renk+'-soft',yc:'b',r:8});
  }
  const soklar=[
    {ad:'İlk şok',islem:'IV/IO erişim',metin:'VF veya nabızsız VT’de tek şoktan hemen sonra iki dakika KPR yapın ve IV/IO yol açın. [[K7 s. 2401–2402]]'},
    {ad:'İkinci şok',islem:'Adrenalin',metin:'İkinci şok sonrası KPR sırasında 3–5 dakikada bir 1 mg IV/IO adrenalin verin. İleri hava yolu ve kapnografiyi değerlendirin. [[K7 s. 2401–2402]]'},
    {ad:'Üçüncü şok',islem:'Antiaritmik',metin:'Üçüncü şok sonrası KPR sırasında amiodaron 300 mg IV/IO, gerekirse ikinci doz 150 mg verilir. Enfarktüs şüphesinde ek dozdan kaçınılır. Alternatif lidokain 1–1,5 mg/kg, ikinci doz 0,5–0,75 mg/kg IV/IO’dur. Düzeltilebilir nedenleri tedavi edin. [[K7 s. 2401–2402]]'}
  ];
  VIZ.rs02b_dongu = el => SEKIL.adim(el,{
    baslik:'Erişkin arrestinde ritim kontrolü',vb:[590,352],vbDar:[360,352],oto:false,
    adimlar:soklar.map(({ad,islem,metin})=>({ad,metin:metin+' Asistoli veya NEA’da şok vermeden KPR’ye başlayın. Adrenalini erken verin ve 3–5 dakikada bir tekrarlayın. IV/IO erişimi, ileri hava yolunu, kapnografiyi ve düzeltilebilir nedenleri değerlendirin. Dolaşım geri dönerse arrest sonrası bakıma geçilir. [[K7 s. 2401]]',
      ciz:S=>{
        const x=S.w/2,a=x/2,b=x+a,w=Math.min(x-18,205);
        return kararNoktasi(S,x,54,80,40,['Ritim','şoklanabilir mi?'])
          +dallar(S,54,80,'Evet','Hayır',124)
          +eylem(S,a,124,w,80,['VF / nabızsız VT',ad+' → KPR','2 dk · '+islem], 'clin')
          +eylem(S,b,124,w,80,['Asistoli / NEA','KPR · 2 dk','Erken adrenalin'],'basic')
          +S.ok([ [a,204],[a,257],[x-70,257] ],{renk:'clin'})
          +S.ok([ [b,204],[b,257],[x+70,257] ],{renk:'basic'})
          +kararNoktasi(S,x,257,70,34,'ROSC var mı?')
          +S.ok([ [x,291],[x,314] ],{renk:'basic'})
          +S.t(x+8,311,'Evet',{c:'k'})
          +S.t(x,339,'Arrest sonrası bakım',ortada)
          +S.ok([ [x-42,271],[x-62,286],[5,286],[5,6],[x,6],[x,13] ],{renk:'muted',kesik:true,w:1.4})
          +S.t(a-6,306,'Hayır · Ritim kontrolü',{a:'middle',c:'k'});
      }
    }))
  });

  VIZ.rs02b_amiodaron = el => SEKIL.grafik(el,{
    baslik:'Perfüzyonlu taşikardide erişkin yükleme infüzyonu',vb:[590,268],vbDar:[350,252],
    x:{min:0,max:10,ad:'Yükleme süresi (dk)',adimlar:[0,5,10]},
    y:{min:0,max:150,ad:'Verilen amiodaron (mg)',adimlar:[0,75,150]},
    param:[{id:'dk',ad:'İnfüzyon süresi',min:0,max:10,adim:1,deger:10,birim:'dk'}],
    egriler:[{f:x=>15*x,renk:'clin'}],noktalar:p=>[{x:p.dk,y:p.dk*15,renk:'clin'}],
    dikey:p=>[{x:p.dk}],okuma:p=>'Erişkinde perfüzyonlu taşikardi için 150 mg yükleme 10 dakikaya eşit dağıtıldığında '+p.dk+'. dakikada '+(p.dk*15)+' mg verilmiş olur. [[K7 s. 2396]]'
  });

  VIZ.rs02b_destek = el => SEKIL.sahne(el,{
    baslik:'Hücre zarında bikarbonat ve karbondioksit',vb:[590,260],vbDar:[350,260],hareket:true,sure:5,
    secenek:{id:'madde',ad:'Madde',liste:[{d:'gaz',ad:'Karbondioksit'},{d:'iyon',ad:'Bikarbonat'}]},
    ciz:(S,t,p)=>{
      const gaz=p.madde==='gaz', x=S.w*0.58, orta=S.w/2;
      const renk=gaz?'clin':'basic';
      let s=S.t(14,25,'Plazma',{c:'b'})+S.t(14,245,'Hücre içi',{c:'b'});
      s+=S.t(orta,56,'H⁺ + HCO₃⁻ → H₂CO₃ → CO₂ + H₂O',{a:'middle',c:'b'});
      for(let i=12;i<S.w-6;i+=15){
        for(const yon of [-1,1]){
          const y=148+yon*16;
          s+=S.cizgi([ [i-2,y],[i-3,y-yon*7],[i-1,y-yon*13] ],{renk:'muted',w:1.6})
            +S.cizgi([ [i+2,y],[i+1,y-yon*8],[i+4,y-yon*13] ],{renk:'muted',w:1.6})
            +S.daire(i,y,4.2,{renk:'basic',dolgu:'basic-soft',w:1.4});
        }
      }
      s+=S.t(14,112,'Hücre zarı',{c:'k'})+S.cizgi([ [48,116],[57,129] ],{renk:'muted',w:1.2});
      const bitis=gaz?216:121;
      s+=S.ok([ [x,77],[x,bitis] ],{renk,kesik:true,w:1.5});
      if(!gaz) s+=S.cizgi([ [x-13,123],[x+13,123] ],{renk,w:3});
      const u=gaz?(t%5)/5:Math.sin(Math.PI*t/5);
      const y=79+(bitis-81)*u;
      if(gaz){
        s+=S.cizgi([ [x-9,y],[x+9,y] ],{renk,w:3});
        for(const dx of [-10,0,10]) s+=S.daire(x+dx,y,4.5,{renk,dolgu:dx?'clin-soft':'clin'});
      } else {
        for(const [dx,dy] of [ [-6,-3],[6,-3],[0,6] ]) s+=S.daire(x+dx,y+dy,4.5,{renk,dolgu:'basic-soft'});
      }
      return s+S.t(x+21,y+4,gaz?'CO₂':'HCO₃⁻',{c:'b',renk});
    },
    metin:p=>p.madde==='gaz'?'Bikarbonatın H⁺ ile tepkimesinde açığa çıkan CO₂ hücre zarını kolayca geçer. Arteriyel hiperkapni hücre içi asidoza yol açabilir. [[K7 s. 2403]]':'Yüklü bikarbonat iyonu hücre zarını kolayca geçemez. CO₂’nin aksine bikarbonat kan–beyin bariyerini de kolayca geçemez. [[K7 s. 2403]]'
  });

  VIZ.rs02b_gebelik = el => SEKIL.adim(el,{
    baslik:'Gebeliğin ikinci yarısında arrest',vb:[590,263],vbDar:[360,263],oto:false,
    adimlar:[
      {ad:'Dolaşım',metin:'Arrest başlar başlamaz sezaryen ekibini çağırın. Kaliteli KPR, hava yolu yönetimi ve uterusu sola kaydırmaya rağmen ROSC yoksa, uygun personel varsa arrestten itibaren 5 dakika içinde resüsitatif histerotomi denenir. [[K7 s. 2405]]'},
      {ad:'Travma',metin:'Yaşamla bağdaşmayan travma da doğum girişimi için bir endikasyondur. Uygun personel varsa resüsitatif histerotomi arrestten itibaren 5 dakika içinde denenir. [[K7 s. 2405]]'}
    ],
    ortak:(S,i)=>{
      const x=S.w/2,a=x/2,b=x+a,w=Math.min(x-12,210);
      const travma=i===1;
      return S.t(x,24,'KPR · Uterusu sola kaydır',ortada)
        +S.ok([ [x,34],[x,56] ],{renk:'muted'})
        +kararNoktasi(S,x,104,84,46,travma?['Yaşamla bağdaşmaz','travma?']:'ROSC var mı?')
        +dallar(S,104,84,travma?'Hayır':'Evet',travma?'Evet':'Hayır',177)
        +eylem(S,a,177,w,64,travma?['ROSC durumunu','değerlendir']:['Arrest sonrası','bakım'],'basic')
        +eylem(S,b,177,w,64,['Uygun ekip varsa','histerotomi ≤5 dk'],'clin');
    }
  });
  VIZ.rs02b_pacing = el => resim(el,'Önden ve arkadan pacing pedleri','img/resus/02b-pacing.webp',512,'Negatif elektrodu önde, pozitif elektrodu sırtta bulun. [[K7 s. 2404]]',[
    nokta(299,230,'Ön · negatif elektrot','Öndeki negatif elektrot V₂ derivasyonunun konumuna yerleştirilir. [[K7 s. 2404]]'),
    nokta(705,252,'Arka · pozitif elektrot','Pozitif elektrot solda, skapulanın altında ve omurganın lateralinde yer alır. [[K7 s. 2404]]')
  ]);
})();
