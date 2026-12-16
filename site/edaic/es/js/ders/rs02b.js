(() => {
  'use strict';
  const VIZ = window.VIZ;
  const nokta = (x,y,ad,metin) => ({x,y,ad,metin});
  function resim(el, ad, dosya, boy, giris, noktalar) {
    return SEKIL.cizim(el,{baslik:ad,giris,gorunumler:[{ad,resim:dosya,en:1024,boy,noktalar}]});
  }
  VIZ.rs02b_ped = el => resim(el,'Electrodos en vista anterior','../img/resus/02b-ped.webp',936,'Tome como referencia la clavícula derecha y la axila izquierda para localizar los dos parches. [[K7 s. 2394]]',[
    nokta(434,235,'Parche sup. dcho.','El parche se sitúa junto al borde esternal superior derecho, justo debajo de la clavícula. [[K7 s. 2394]]'),
    nokta(768,444,'Parche lat. izq.','El parche queda lateral al pezón izquierdo, con su borde superior unas pulgadas por debajo de la axila. [[K7 s. 2394]]')
  ]);
  const e7 = d => Math.max(0,100-7*d), e10 = d => Math.max(0,100-10*d);
  VIZ.rs02b_zaman = el => SEKIL.grafik(el,{baslik:'Retraso de la descarga y probabilidad de éxito',vb:[560,245],vbDar:[324,240],
    x:{min:0,max:15,ad:'Tiempo hasta la descarga (min)',adimlar:[0,5,10,15]},
    y:{min:0,max:100,ad:'Probabilidad de éxito (%, esquema)',adimlar:[0,50,100]},
    param:[{id:'dk',ad:'Retraso',min:0,max:15,adim:1,deger:5,birim:'min'}],
    egriler:[{f:e7,ad:'7%/min',adYer:0.45},{f:e10,ad:'10%/min',adYer:0.69,renk:'basic',kesik:true}],noktalar:p=>[{x:p.dk,y:e7(p.dk)},{x:p.dk,y:e10(p.dk),renk:'basic'}],
    dikey:p=>[{x:p.dk}],okuma:p=>`Retraso elegido: ${p.dk} min. Con un descenso del 7–10% por minuto, la probabilidad restante es de aproximadamente ${e10(p.dk)}–${e7(p.dk)}%; las líneas son esquemáticas. [[K7 s. 2392–2393]]`
  });
  VIZ.rs02b_tibia = el => resim(el,'Corte de la tibia proximal','../img/resus/02b-tibia.webp',1121,'Al avanzar desde el punto de entrada hacia la cavidad medular, observe cómo la aguja se aleja de la placa de crecimiento. [[K7 s. 2398–2399]]',[
    nokta(495,398,'Placa epifisaria','La aguja se avanza alejándose de la placa epifisaria. [[K7 s. 2398–2399]]'),
    nokta(284,455,'Tuberosidad tibial','Para la entrada se elige un punto 2–3 cm distal a la tuberosidad tibial. [[K7 s. 2398]]'),
    nokta(331,610,'Entrada cortical','El libro indica un ángulo de entrada de 45° en la tibia. [[K7 s. 2398]]'),
    nokta(530,810,'Punta medular','Poder aspirar médula por la aguja e infundir el líquido con fluidez confirma la colocación correcta. [[K7 s. 2398]]')
  ]);
  const ortada = {a:'middle',c:'b'};
  const ritimler = {
    af: {ad:'FA', enerji:'120–200 J', tepeler:[0.14,0.38,0.56,0.84]},
    flutter: {ad:'Flúter', enerji:'50–100 J', tepeler:[0.15,0.38,0.61,0.84]},
    psvt: {ad:'TSVP', enerji:'50–100 J', tepeler:[0.15,0.34,0.53,0.72,0.91]},
    vt: {ad:'TV monomorfa', enerji:'100 J', tepeler:[0.15,0.34,0.53,0.72,0.91]},
    vf: {ad:'FV', enerji:'120–200 J'},
    pvt: {ad:'TV polimorfa', enerji:'120–200 J'}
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
    baslik:'ECG y momento de la descarga',vb:[590,210],vbDar:[350,210],hareket:true,sure:4,
    secenek:{id:'ritim',ad:'Ritmo',liste:Object.entries(ritimler).map(([d,r])=>({d,ad:r.ad}))},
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
      return s+S.t(S.w/2,184,r.tepeler?'Descarga síncrona con el QRS':'Descarga no sincronizada',ortada);
    },
    metin:p=>{
      const r=ritimler[p.ritim];
      const durum=p.ritim==='vt'?'Si en la TV monomorfa estable con pulso se necesita cardioversión,':r.ad+':';
      return durum+' la energía inicial mostrada es '+r.enerji+'. '+(r.tepeler?'La flecha señala el complejo QRS seleccionado.':'La descarga bifásica se administra sin esperar al QRS.')+' El trazado es esquemático. [[K7 s. 2394]] [[K7 s. 2397]]';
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
    {ad:'Primera descarga',islem:'Acceso IV/IO',metin:'En la FV o la TV sin pulso, inicie la RCP inmediatamente después de una sola descarga, manténgala durante dos minutos y obtenga una vía IV/IO. [[K7 s. 2401–2402]]'},
    {ad:'Segunda descarga',islem:'Adrenalina',metin:'Durante la RCP posterior a la segunda descarga, administre adrenalina 1 mg IV/IO cada 3–5 minutos. Valore la vía aérea avanzada y la capnografía. [[K7 s. 2401–2402]]'},
    {ad:'Tercera descarga',islem:'Antiarrítmico',metin:'Durante la RCP posterior a la tercera descarga se administran 300 mg IV/IO de amiodarona y, si es necesario, una segunda dosis de 150 mg. Si se sospecha infarto, se evita una dosis adicional. La alternativa es lidocaína 1–1,5 mg/kg, con una segunda dosis de 0,5–0,75 mg/kg IV/IO. Trate las causas corregibles. [[K7 s. 2401–2402]]'}
  ];
  VIZ.rs02b_dongu = el => SEKIL.adim(el,{
    baslik:'Control del ritmo en la parada cardiaca del adulto',vb:[590,352],vbDar:[360,352],oto:false,
    adimlar:soklar.map(({ad,islem,metin})=>({ad,metin:metin+' En la asistolia o la AESP, inicie la RCP sin administrar descarga. Administre la adrenalina pronto y repítala cada 3–5 minutos. Valore el acceso IV/IO, la vía aérea avanzada, la capnografía y las causas corregibles. Si vuelve la circulación, pase a los cuidados posparada. [[K7 s. 2401]]',
      ciz:S=>{
        const x=S.w/2,a=x/2,b=x+a,w=Math.min(x-18,205);
        return kararNoktasi(S,x,54,80,40,['Ritmo','¿Desfibrilable?'])
          +dallar(S,54,80,'Sí','No',124)
          +eylem(S,a,124,w,80,['FV / TV sin pulso',ad+' → RCP','2 min · '+islem], 'clin')
          +eylem(S,b,124,w,80,['Asistolia / AESP','RCP · 2 min','Adrenalina precoz'],'basic')
          +S.ok([ [a,204],[a,257],[x-70,257] ],{renk:'clin'})
          +S.ok([ [b,204],[b,257],[x+70,257] ],{renk:'basic'})
          +kararNoktasi(S,x,257,70,34,'¿RCE?')
          +S.ok([ [x,291],[x,314] ],{renk:'basic'})
          +S.t(x+8,311,'Sí',{c:'k'})
          +S.t(x,339,'Cuidados posparada',ortada)
          +S.ok([ [x-42,271],[x-62,286],[5,286],[5,6],[x,6],[x,13] ],{renk:'muted',kesik:true,w:1.4})
          +S.t(a-6,306,'No · Control del ritmo',{a:'middle',c:'k'});
      }
    }))
  });

  VIZ.rs02b_amiodaron = el => SEKIL.grafik(el,{
    baslik:'Infusión de carga del adulto en la taquicardia con perfusión',vb:[590,268],vbDar:[350,252],
    x:{min:0,max:10,ad:'Tiempo de carga (min)',adimlar:[0,5,10]},
    y:{min:0,max:150,ad:'Amiodarona administrada (mg)',adimlar:[0,75,150]},
    param:[{id:'dk',ad:'Tiempo de infusión',min:0,max:10,adim:1,deger:10,birim:'min'}],
    egriler:[{f:x=>15*x,renk:'clin'}],noktalar:p=>[{x:p.dk,y:p.dk*15,renk:'clin'}],
    dikey:p=>[{x:p.dk}],okuma:p=>'Si en el adulto con taquicardia con perfusión la carga de 150 mg se reparte de forma uniforme en 10 minutos, en el minuto '+p.dk+' se habrán administrado '+(p.dk*15)+' mg. [[K7 s. 2396]]'
  });

  VIZ.rs02b_destek = el => SEKIL.sahne(el,{
    baslik:'Bicarbonato y dióxido de carbono en la membrana celular',vb:[590,260],vbDar:[350,260],hareket:true,sure:5,
    secenek:{id:'madde',ad:'Sustancia',liste:[{d:'gaz',ad:'Dióxido de carbono'},{d:'iyon',ad:'Bicarbonato'}]},
    ciz:(S,t,p)=>{
      const gaz=p.madde==='gaz', x=S.w*0.58, orta=S.w/2;
      const renk=gaz?'clin':'basic';
      let s=S.t(14,25,'Plasma',{c:'b'})+S.t(14,245,'Intracelular',{c:'b'});
      s+=S.t(orta,56,'H⁺ + HCO₃⁻ → H₂CO₃ → CO₂ + H₂O',{a:'middle',c:'b'});
      for(let i=12;i<S.w-6;i+=15){
        for(const yon of [-1,1]){
          const y=148+yon*16;
          s+=S.cizgi([ [i-2,y],[i-3,y-yon*7],[i-1,y-yon*13] ],{renk:'muted',w:1.6})
            +S.cizgi([ [i+2,y],[i+1,y-yon*8],[i+4,y-yon*13] ],{renk:'muted',w:1.6})
            +S.daire(i,y,4.2,{renk:'basic',dolgu:'basic-soft',w:1.4});
        }
      }
      s+=S.t(14,112,'Membrana celular',{c:'k'})+S.cizgi([ [48,116],[57,129] ],{renk:'muted',w:1.2});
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
    metin:p=>p.madde==='gaz'?'El CO₂ liberado en la reacción del bicarbonato con el H⁺ atraviesa con facilidad la membrana celular. La hipercapnia arterial puede provocar acidosis intracelular. [[K7 s. 2403]]':'El ion bicarbonato, con carga, no atraviesa con facilidad la membrana celular. A diferencia del CO₂, tampoco atraviesa con facilidad la barrera hematoencefálica. [[K7 s. 2403]]'
  });

  VIZ.rs02b_gebelik = el => SEKIL.adim(el,{
    baslik:'Parada en la segunda mitad del embarazo',vb:[590,263],vbDar:[360,263],oto:false,
    adimlar:[
      {ad:'Circulación',metin:'En cuanto empiece la parada, avise al equipo de cesárea. Si, pese a una RCP de calidad, el manejo de la vía aérea y el desplazamiento del útero hacia la izquierda, no hay RCE, y si hay personal adecuado, se intenta la histerotomía de reanimación en los 5 minutos siguientes al inicio de la parada. [[K7 s. 2405]]'},
      {ad:'Traumatismo',metin:'Un traumatismo incompatible con la vida también es indicación de intentar el parto. Si hay personal adecuado, la histerotomía de reanimación se intenta en los 5 minutos siguientes al inicio de la parada. [[K7 s. 2405]]'}
    ],
    ortak:(S,i)=>{
      const x=S.w/2,a=x/2,b=x+a,w=Math.min(x-12,210);
      const travma=i===1;
      return S.t(x,24,'RCP · Desplazar útero a la izq.',ortada)
        +S.ok([ [x,34],[x,56] ],{renk:'muted'})
        +kararNoktasi(S,x,104,84,46,travma?['¿Traumatismo incompatible','con la vida?']:'¿RCE?')
        +dallar(S,104,84,travma?'No':'Sí',travma?'Sí':'No',177)
        +eylem(S,a,177,w,64,travma?['Evaluar','la RCE']:['Cuidados','posparada'],'basic')
        +eylem(S,b,177,w,64,['Con equipo adecuado','histerotomía ≤5 min'],'clin');
    }
  });
  VIZ.rs02b_pacing = el => resim(el,'Parches de marcapasos anterior y posterior','../img/resus/02b-pacing.webp',512,'Localice el electrodo negativo en la parte anterior del tórax y el positivo en la espalda. [[K7 s. 2404]]',[
    nokta(299,230,'Electrodo anterior (−)','El electrodo negativo anterior se coloca en la posición de la derivación V₂. [[K7 s. 2404]]'),
    nokta(705,252,'Electrodo posterior (+)','El electrodo positivo se sitúa a la izquierda, bajo la escápula y lateral a la columna. [[K7 s. 2404]]')
  ]);
})();
