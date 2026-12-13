(() => {
  'use strict';
  const VIZ = window.VIZ;
  const nokta = (x,y,ad,metin) => ({x,y,ad,metin});
  function resim(el, ad, dosya, boy, giris, noktalar) {
    return SEKIL.cizim(el,{baslik:ad,giris,gorunumler:[{ad,resim:dosya,en:1024,boy,noktalar}]});
  }
  VIZ.rs02b_ped = el => resim(el,'Anterior electrode placement','../img/resus/02b-ped.webp',936,'Locate the two pads using the right clavicle and the left axilla as references. [[K7 s. 2394]]',[
    nokta(434,235,'Right upper pad','The pad lies beside the right upper sternal border, just below the clavicle. [[K7 s. 2394]]'),
    nokta(768,444,'Left lateral pad','The pad lies lateral to the left nipple, with its upper edge a few inches below the axilla. [[K7 s. 2394]]')
  ]);
  const e7 = d => Math.max(0,100-7*d), e10 = d => Math.max(0,100-10*d);
  VIZ.rs02b_zaman = el => SEKIL.grafik(el,{baslik:'Shock delay and chance of success',vb:[560,245],vbDar:[324,240],
    x:{min:0,max:15,ad:'Time to shock (min)',adimlar:[0,5,10,15]},
    y:{min:0,max:100,ad:'Chance of success (%, schematic)',adimlar:[0,50,100]},
    param:[{id:'dk',ad:'Delay',min:0,max:15,adim:1,deger:5,birim:'min'}],
    egriler:[{f:e7,ad:'7%/min',adYer:0.45},{f:e10,ad:'10%/min',adYer:0.69,renk:'basic',kesik:true}],noktalar:p=>[{x:p.dk,y:e7(p.dk)},{x:p.dk,y:e10(p.dk),renk:'basic'}],
    dikey:p=>[{x:p.dk}],okuma:p=>`Selected delay: ${p.dk} min. With a fall of 7–10% per minute, the remaining chance is about ${e10(p.dk)}–${e7(p.dk)}%; the lines are schematic. [[K7 s. 2392–2393]]`
  });
  VIZ.rs02b_tibia = el => resim(el,'Section of the proximal tibia','../img/resus/02b-tibia.webp',1121,'Watch the needle move away from the growth plate as it advances from the entry point to the marrow cavity. [[K7 s. 2398–2399]]',[
    nokta(495,398,'Epiphyseal plate','The needle is advanced away from the epiphyseal plate. [[K7 s. 2398–2399]]'),
    nokta(284,455,'Tibial tuberosity','The entry site is chosen 2–3 cm distal to the tibial tuberosity. [[K7 s. 2398]]'),
    nokta(331,610,'Cortical entry','The book gives the angle of entry into the tibia as 45°. [[K7 s. 2398]]'),
    nokta(530,810,'Medullary tip','Being able to aspirate marrow through the needle and infuse fluid freely confirms correct placement. [[K7 s. 2398]]')
  ]);
  const ortada = {a:'middle',c:'b'};
  const ritimler = {
    af: {ad:'AF', enerji:'120–200 J', tepeler:[0.14,0.38,0.56,0.84]},
    flutter: {ad:'Flutter', enerji:'50–100 J', tepeler:[0.15,0.38,0.61,0.84]},
    psvt: {ad:'PSVT', enerji:'50–100 J', tepeler:[0.15,0.34,0.53,0.72,0.91]},
    vt: {ad:'Monomorphic VT', enerji:'100 J', tepeler:[0.15,0.34,0.53,0.72,0.91]},
    vf: {ad:'VF', enerji:'120–200 J'},
    pvt: {ad:'Polymorphic VT', enerji:'120–200 J'}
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
    baslik:'ECG and shock timing',vb:[590,210],vbDar:[350,210],hareket:true,sure:4,
    secenek:{id:'ritim',ad:'Rhythm',liste:Object.entries(ritimler).map(([d,r])=>({d,ad:r.ad}))},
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
      return s+S.t(S.w/2,184,r.tepeler?'Shock synchronised with the QRS':'Unsynchronised shock',ortada);
    },
    metin:p=>{
      const r=ritimler[p.ritim];
      const durum=p.ritim==='vt'?'If cardioversion is needed in stable monomorphic VT with a pulse:':r.ad+':';
      return durum+' the initial shock energy shown is '+r.enerji+'. '+(r.tepeler?'The arrow marks the selected QRS complex.':'A biphasic shock is delivered without waiting for the QRS.')+' The trace is schematic. [[K7 s. 2394]] [[K7 s. 2397]]';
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
    {ad:'First shock',islem:'IV/IO access',metin:'In VF or pulseless VT, give CPR for two minutes immediately after a single shock and obtain IV/IO access. [[K7 s. 2401–2402]]'},
    {ad:'Second shock',islem:'Adrenaline',metin:'During CPR after the second shock, give adrenaline 1 mg IV/IO every 3–5 min. Consider an advanced airway and capnography. [[K7 s. 2401–2402]]'},
    {ad:'Third shock',islem:'Antiarrhythmic',metin:'During CPR after the third shock, give amiodarone 300 mg IV/IO, with a second dose of 150 mg if needed. Avoid the additional dose if infarction is suspected. The alternative is lidocaine 1–1.5 mg/kg, with a second dose of 0.5–0.75 mg/kg IV/IO. Treat reversible causes. [[K7 s. 2401–2402]]'}
  ];
  VIZ.rs02b_dongu = el => SEKIL.adim(el,{
    baslik:'Rhythm check in adult cardiac arrest',vb:[590,352],vbDar:[360,352],oto:false,
    adimlar:soklar.map(({ad,islem,metin})=>({ad,metin:metin+' In asystole or PEA, start CPR without a shock. Give adrenaline early and repeat it every 3–5 min. Consider IV/IO access, an advanced airway, capnography and reversible causes. If circulation returns, proceed to post-arrest care. [[K7 s. 2401]]',
      ciz:S=>{
        const x=S.w/2,a=x/2,b=x+a,w=Math.min(x-18,205);
        return kararNoktasi(S,x,54,80,40,['Rhythm','shockable?'])
          +dallar(S,54,80,'Yes','No',124)
          +eylem(S,a,124,w,80,['VF / pulseless VT',ad+' → CPR','2 min · '+islem], 'clin')
          +eylem(S,b,124,w,80,['Asystole / PEA','CPR · 2 min','Early adrenaline'],'basic')
          +S.ok([ [a,204],[a,257],[x-70,257] ],{renk:'clin'})
          +S.ok([ [b,204],[b,257],[x+70,257] ],{renk:'basic'})
          +kararNoktasi(S,x,257,70,34,'ROSC?')
          +S.ok([ [x,291],[x,314] ],{renk:'basic'})
          +S.t(x+8,311,'Yes',{c:'k'})
          +S.t(x,339,'Post-arrest care',ortada)
          +S.ok([ [x-42,271],[x-62,286],[5,286],[5,6],[x,6],[x,13] ],{renk:'muted',kesik:true,w:1.4})
          +S.t(a-6,306,'No · Rhythm check',{a:'middle',c:'k'});
      }
    }))
  });

  VIZ.rs02b_amiodaron = el => SEKIL.grafik(el,{
    baslik:'Adult loading infusion in tachycardia with preserved perfusion',vb:[590,268],vbDar:[350,252],
    x:{min:0,max:10,ad:'Loading time (min)',adimlar:[0,5,10]},
    y:{min:0,max:150,ad:'Amiodarone given (mg)',adimlar:[0,75,150]},
    param:[{id:'dk',ad:'Infusion time',min:0,max:10,adim:1,deger:10,birim:'min'}],
    egriler:[{f:x=>15*x,renk:'clin'}],noktalar:p=>[{x:p.dk,y:p.dk*15,renk:'clin'}],
    dikey:p=>[{x:p.dk}],okuma:p=>'When the 150 mg loading dose for tachycardia with preserved perfusion in an adult is spread evenly over 10 minutes, at minute '+p.dk+', '+(p.dk*15)+' mg has been given. [[K7 s. 2396]]'
  });

  VIZ.rs02b_destek = el => SEKIL.sahne(el,{
    baslik:'Bicarbonate and carbon dioxide at the cell membrane',vb:[590,260],vbDar:[350,260],hareket:true,sure:5,
    secenek:{id:'madde',ad:'Substance',liste:[{d:'gaz',ad:'Carbon dioxide'},{d:'iyon',ad:'Bicarbonate'}]},
    ciz:(S,t,p)=>{
      const gaz=p.madde==='gaz', x=S.w*0.58, orta=S.w/2;
      const renk=gaz?'clin':'basic';
      let s=S.t(14,25,'Plasma',{c:'b'})+S.t(14,245,'Intracellular',{c:'b'});
      s+=S.t(orta,56,'H⁺ + HCO₃⁻ → H₂CO₃ → CO₂ + H₂O',{a:'middle',c:'b'});
      for(let i=12;i<S.w-6;i+=15){
        for(const yon of [-1,1]){
          const y=148+yon*16;
          s+=S.cizgi([ [i-2,y],[i-3,y-yon*7],[i-1,y-yon*13] ],{renk:'muted',w:1.6})
            +S.cizgi([ [i+2,y],[i+1,y-yon*8],[i+4,y-yon*13] ],{renk:'muted',w:1.6})
            +S.daire(i,y,4.2,{renk:'basic',dolgu:'basic-soft',w:1.4});
        }
      }
      s+=S.t(14,112,'Cell membrane',{c:'k'})+S.cizgi([ [48,116],[57,129] ],{renk:'muted',w:1.2});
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
    metin:p=>p.madde==='gaz'?'The CO₂ released when bicarbonate reacts with H⁺ crosses the cell membrane easily. Arterial hypercapnia can cause intracellular acidosis. [[K7 s. 2403]]':'The charged bicarbonate ion does not cross the cell membrane easily. Unlike CO₂, bicarbonate also does not cross the blood–brain barrier easily. [[K7 s. 2403]]'
  });

  VIZ.rs02b_gebelik = el => SEKIL.adim(el,{
    baslik:'Arrest in the second half of pregnancy',vb:[590,263],vbDar:[360,263],oto:false,
    adimlar:[
      {ad:'Circulation',metin:'Call the caesarean team as soon as the arrest begins. If there is no ROSC despite good-quality CPR, airway management and leftward displacement of the uterus, attempt resuscitative hysterotomy within 5 min of the arrest if suitable staff are available. [[K7 s. 2405]]'},
      {ad:'Trauma',metin:'Trauma incompatible with life is also an indication for delivery. Resuscitative hysterotomy is attempted within 5 min of the arrest if suitable staff are available. [[K7 s. 2405]]'}
    ],
    ortak:(S,i)=>{
      const x=S.w/2,a=x/2,b=x+a,w=Math.min(x-12,210);
      const travma=i===1;
      return S.t(x,24,'CPR · Displace the uterus to the left',ortada)
        +S.ok([ [x,34],[x,56] ],{renk:'muted'})
        +kararNoktasi(S,x,104,84,46,travma?['Incompatible with life','trauma?']:'ROSC?')
        +dallar(S,104,84,travma?'No':'Yes',travma?'Yes':'No',177)
        +eylem(S,a,177,w,64,travma?['Assess ROSC','status']:['Post-arrest','care'],'basic')
        +eylem(S,b,177,w,64,['If a suitable team is available','hysterotomy ≤5 min'],'clin');
    }
  });
  VIZ.rs02b_pacing = el => resim(el,'Anterior and posterior pacing pads','../img/resus/02b-pacing.webp',512,'Locate the negative electrode on the front of the chest and the positive electrode on the back. [[K7 s. 2404]]',[
    nokta(299,230,'Anterior · negative electrode','The anterior negative electrode is placed at the position of lead V₂. [[K7 s. 2404]]'),
    nokta(705,252,'Posterior · positive electrode','The positive electrode lies on the left, below the scapula and lateral to the spine. [[K7 s. 2404]]')
  ]);
})();
