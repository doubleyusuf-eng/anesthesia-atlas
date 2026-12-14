/* Bölüm 72: yalnız SEKIL kiti ayarları ve kit yardımcılarıyla özgün çizimler. */
(function () {
  'use strict';
  const VIZ = window.VIZ;
  // Dikey okuma: telefon ve masaüstünde aynı sıra, yalnız kutu genişliği değişir.
  const zincir = (S, satirlar, vurgu = -1, bagla = true) => {
    const w = S.dar ? 308 : 480, x = (S.w - w) / 2, cx = S.w / 2;
    return satirlar.map((yazi, i) => {
      const y = 18 + i * 92;
      return (i && bagla ? S.ok([[cx, y - 23], [cx, y - 4]], {renk:'accent'}) : '') +
        S.kutu(x,y,w,66,{yazi,renk:i===vurgu?'accent':'line',dolgu:i===vurgu?'accent-soft':'paper'});
    }).join('');
  };
  const sec = (liste) => ({id:'durum',ad:'Mecanismo a mostrar',liste:liste.map(([d,ad])=>({d,ad}))});

  VIZ.f72_denge = (el) => SEKIL.sahne(el, {
    baslik:'Comparación entre endotelio íntegro y vaso lesionado',vb:[640,396],vbDar:[360,396],
    secenek:sec([['saglam','Endotelio íntegro'],['hasar','Lesión del vaso']]),
    ciz:(S,t,p)=>zincir(S,p.durum==='saglam' ? [
      ['NO + PGI₂; ADPasa','Activación plaquetaria ↓'],
      ['Heparán → antitrombina','Inhibición del Xa y la trombina'],
      ['Trombomodulina → proteína C/S','Inhibición del Va y el VIIIa'],
      ['t-PA → plasmina','Lisis de fibrina superficial']
    ] : [
      ['Colágeno + FvW + FT','Inicio de respuesta local'],
      ['Vasoconstricción','Flujo y pérdida de sangre ↓'],
      ['Agregación plaquetaria','Tapón blando'],
      ['Trombina → red de fibrina','Coágulo estable']
    ],p.durum==='saglam'?0:3,p.durum!=='saglam'),
    metin:p=>p.durum==='saglam' ? 'No son pasos sucesivos, sino frenos simultáneos: inhibición plaquetaria, anticoagulación y fibrinólisis. [[K1 s. 341]]' : 'Menor flujo → tapón plaquetario → soporte de fibrina; la respuesta debe limitarse a la zona lesionada. [[K1 s. 341–342]]'
  });

  const tikacCiz = (S,i) => {
    const cx=S.w/2, xs=[cx-100,cx,cx+100];
    let s=S.t(cx,28,['Luz del vaso',i===0?'Colágeno expuesto':'Respuesta plaquetaria'],{a:'middle',c:'b'});
    s+=S.kutu(18,280,S.w-36,52,{yazi:'Colágeno subendotelial',dolgu:'basic-soft',renk:'basic'});
    s+=S.cizgi([[18,260],[cx-128,260]],{w:8,renk:'clin'})+S.cizgi([[cx+128,260],[S.w-18,260]],{w:8,renk:'clin'});
    xs.forEach((x,k)=>{
      if (i===0 && k!==1) return;
      s+=S.daire(x,208,27,{dolgu:i?'accent-soft':'paper',renk:'accent'});
      if(i>0) for(let n=0;n<8;n++) {const a=n*Math.PI/4;s+=S.cizgi([[x+28*Math.cos(a),208+28*Math.sin(a)],[x+36*Math.cos(a),208+36*Math.sin(a)]],{renk:'accent'});}
      s+=S.t(x,213,'T',{a:'middle',c:'b'});
      if(k===1) s+=S.cizgi([[x,240],[x,280]],{renk:'basic',w:4})+S.t(x+12,270,'FvW',{c:'b'});
    });
    if(i===0) s+=S.ok([[cx,86],[cx,168]],{renk:'accent'})+S.t(cx+12,120,['Adhesión','Puente de FvW'],{c:'k'});
    if(i===1) s+=S.kutu(cx-140,76,280,62,{yazi:['ADP → nuevas plaquetas','5-HT + TXA₂ → constricción'],dolgu:'warn-soft',renk:'warn'})+S.ok([[cx,142],[cx,165]],{renk:'warn'});
    if(i>=2) {
      s+=S.cizgi([[xs[0]+30,208],[xs[1]-30,208]],{renk:'clin',w:5})+S.cizgi([[xs[1]+30,208],[xs[2]-30,208]],{renk:'clin',w:5});
      s+=S.t(cx,100,['Sobre la Gp IIb/IIIa','puentes de fibrinógeno + FvW'],{a:'middle',c:'b'});
    }
    if(i===3) {
      for(let k=0;k<4;k++) s+=S.cizgi([[cx-133,167+k*19],[cx+133,239-k*19]],{renk:'ok',w:2});
      s+=S.t(cx,363,['Trombina → fibrina','XIIIa → enlace cruzado'],{a:'middle',c:'b',renk:'ok'});
    } else s+=S.t(cx,363,i===2?'Tapón blando':i===1?'La activación aumenta':'Se fija la primera capa',{a:'middle',c:'b'});
    return s;
  };
  VIZ.f72_tikac = (el) => SEKIL.adim(el, {
    baslik:'Los cuatro pasos del tapón plaquetario',vb:[640,410],vbDar:[360,410],oto:false,
    adimlar:[
      {ad:'Adhesión',metin:'El FvW fija las primeras plaquetas al colágeno expuesto; la corrección de los receptores figura más abajo. [[K1 s. 342–343]]',ciz:S=>tikacCiz(S,0)},
      {ad:'Activación',metin:'El ADP activa nuevas plaquetas; aparece la forma estrellada y la serotonina y el tromboxano contraen el vaso. [[K1 s. 342]]',ciz:S=>tikacCiz(S,1)},
      {ad:'Agregación',metin:'Los puentes de fibrinógeno/FvW a través de la Gp IIb/IIIa unen las plaquetas vecinas: este paso es la agregación. [[K1 s. 342–343]]',ciz:S=>tikacCiz(S,2)},
      {ad:'Soporte de fibrina',metin:'La trombina forma fibrina; los enlaces cruzados que forma el XIIIa consolidan el tapón blando. [[K1 s. 342, 345]]',ciz:S=>tikacCiz(S,3)}
    ]
  });

  const anti = {
    aspirin:{sat:[['Fosfolípidos de membrana','Vía de síntesis del tromboxano'],['Aspirina ⊣ COX','Inhibición irreversible'],['Tromboxano A₂ ↓','Activación y constricción ↓']],metin:'El endotelio renueva la COX en horas; en la plaqueta el efecto de la aspirina dura unos 7 días. [[K1 s. 343–344]]'},
    adp:{sat:[['Clopidogrel / ticagrelor','Prasugrel'],['Receptor de ADP bloqueado','Menor señal de activación'],['Respuesta de Gp IIb/IIIa ↓','Agregación ↓']],metin:'El bloqueo del ADP reduce la activación de nuevas plaquetas y la respuesta de la Gp IIb/IIIa. [[K1 s. 344]]'},
    gp:{sat:[['Tirofibán / abciximab','Inhibición de la Gp IIb/IIIa'],['Unión de fibrinógeno ↓','Puentes entre células ↓'],['Agregación plaquetaria ↓']],metin:'El bloqueo de la Gp IIb/IIIa impide los puentes de fibrinógeno. [[K1 s. 344]]'},
    pde:{sat:[['Dipiridamol ⊣ PDE','Degradación de AMPc ↓'],['AMPc plaquetario ↑','Liberación de ADP ↓'],['Agregación ↓','Síntesis de tromboxano ↓']],metin:'Uno de los posibles mecanismos del dipiridamol: inhibición de la PDE → aumento del AMPc → menor liberación de ADP. [[K1 s. 344]]'}
  };
  VIZ.f72_antiagregan = (el) => SEKIL.sahne(el, {
    baslik:'Pasos sobre los que actúan los antiagregantes',vb:[640,302],vbDar:[360,302],secenek:sec([['aspirin','Aspirina'],['adp','Bloqueo del ADP'],['gp','Gp IIb/IIIa'],['pde','Dipiridamol']]),
    ciz:(S,t,p)=>zincir(S,anti[p.durum].sat,1),metin:p=>anti[p.durum].metin
  });

  VIZ.f72_caglayan = (el) => SEKIL.adim(el, {
    baslik:'Vías clásicas de la coagulación y retroalimentación',vb:[640,396],vbDar:[360,396],oto:false,
    adimlar:[
      {ad:'Extrínseca',metin:'El FT la inicia activando el VII; el FT–VIIa activa el X. El TP evalúa esta entrada y la vía común. [[K1 s. 344, 346–347]]',ciz:S=>zincir(S,[['Lesión → contacto con FT'],['VII → VIIa','Complejo FT–VIIa'],['X → Xa'],['Vía común','II → IIa → fibrina']],1)},
      {ad:'Intrínseca',metin:'En la vía de contacto se activan sucesivamente XII, XI y IX; el IXa–VIIIa activa el X con Ca²⁺ y PF3. El TTPa evalúa esta vía y la vía común. [[K1 s. 344, 347]]',ciz:S=>zincir(S,[['Contacto con superficie (−)','XII → XIIa'],['XI → XIa','IX → IXa'],['IXa + VIIIa + Ca²⁺ + PF3','X → Xa'],['Vía común','II → IIa → fibrina']],2)},
      {ad:'Vía común',metin:'El complejo Xa–Va produce trombina; la trombina convierte el fibrinógeno en fibrina y activa el XIII. El XIIIa establece enlaces cruzados covalentes. [[K1 s. 344–345]]',ciz:S=>zincir(S,[['Xa + Va + Ca²⁺ + PF3'],['Protrombina (II)','Se forma trombina (IIa)'],['Fibrinógeno → fibrina','La trombina convierte además XIII → XIIIa'],['Enlace cruzado por XIIIa','Coágulo de fibrina estable']],3)},
      {ad:'Retroalimentación',metin:'El par superior amplifica y el inferior limita; el efecto de la trombina depende de la superficie a la que se une. [[K1 s. 341, 345]]',ciz:S=>{
        const w=S.dar?308:480,x=(S.w-w)/2,cx=S.w/2;
        let s='';
        [['Trombina → activación de V y VIII'],['Más trombina','Retroalimentación positiva'],['Trombina + trombomodulina','Activación de la proteína C'],['Proteína C activada + S','Inhibición del Va y el VIIIa']].forEach((a,i)=>{
          const y=18+i*92;
          if(i===1||i===3)s+=S.ok([[cx,y-23],[cx,y-4]],{renk:i===1?'warn':'ok'});
          s+=S.kutu(x,y,w,66,{yazi:a,dolgu:i<2?'warn-soft':'ok-soft',renk:i<2?'warn':'ok'});
        });return s;
      }}
    ]
  });

  const hucre = (S,i) => {
    const cx=S.w/2,w=S.dar?316:520,x=(S.w-w)/2;
    let s=S.kutu(x,45,w,118,{dolgu:i===0?'accent-soft':'paper',renk:'accent',r:24});
    s+=S.t(cx,72,'Superficie celular con FT',{a:'middle',c:'b'});
    s+=S.t(cx,104,['FT–VIIa → IXa y Xa','Xa + Va → poca trombina'],{a:'middle'});
    s+=S.ok([[cx,170],[cx,232]],{renk:'accent',w:3});
    s+=S.t(cx+12,194,i===0?'Poca trombina':'Señal de preparación',{c:'k'});
    s+=S.kutu(x,243,w,124,{dolgu:i>0?'clin-soft':'paper',renk:'clin',r:28,soluk:i===0});
    s+=S.t(cx,270,'Superficie de plaqueta activada',{a:'middle',c:'b'});
    s+=S.t(cx,300,i===0?['Preparación para la fase siguiente']:i===1?['Activación de V y VIII','Se acumulan IXa / VIIIa / Xa / Va']:['IXa–VIIIa → Xa','Xa–Va → abundante trombina'],{a:'middle'});
    s+=S.t(cx,401,i===2?['Fibrina + XIIIa','Coágulo entrecruzado']:i===1?['Para producir mucho','factores en la misma superficie']:['Iniciación','Se forma poca trombina'],{a:'middle',c:'b',renk:i===2?'ok':'ink'});
    return s;
  };
  VIZ.f72_hucre = (el) => SEKIL.adim(el, {
    baslik:'Las tres fases de la coagulación basada en células',vb:[640,450],vbDar:[360,450],oto:false,
    adimlar:[
      {ad:'Iniciación',metin:'La superficie portadora de FT genera una pequeña cantidad de trombina y comienza a preparar las plaquetas. [[K1 s. 345–346]]',ciz:S=>hucre(S,0)},
      {ad:'Amplificación',metin:'La primera trombina activa plaquetas y factores. La superficie de la plaqueta activada se prepara para una producción abundante de trombina. [[K1 s. 345–346]]',ciz:S=>hucre(S,1)},
      {ad:'Propagación',metin:'Sobre la superficie de la plaqueta activada se forma abundante trombina; la fibrina y el XIIIa consolidan el coágulo. [[K1 s. 346]]',ciz:S=>hucre(S,2)}
    ]
  });

  VIZ.f72_kalitsal = (el) => SEKIL.sahne(el, {
    baslik:'Funciones alteradas en la hemofilia A y en la enfermedad de von Willebrand',vb:[640,302],vbDar:[360,302],secenek:sec([['a','Hemofilia A'],['v','von Willebrand']]),
    ciz:(S,t,p)=>zincir(S,p.durum==='a' ? [['Déficit de factor VIII'],['Se forma el tapón plaquetario','Soporte de fibrina insuficiente'],['Sangrado prolongado','Hemorragia articular / cerebral']] : [['FvW escaso o disfuncional'],['Puente colágeno–plaqueta ↓','Protección del VIII ↓'],['Se afectan tapón + coagulación','Hemorragia mucosa / hematomas']],1),
    metin:p=>p.durum==='a'?'El déficit de VIII altera el soporte de fibrina; se administra VIII en los casos graves y DDAVP en los leves cuando está indicada. [[K1 s. 345]]':'Las dos funciones del FvW fallan a la vez; puede utilizarse DDAVP cuando esté indicada y, en caso de hemorragia grave, un concentrado de VIII con FvW. [[K1 s. 345]]'
  });

  const testler={
    pt:{s:[['Plasma + factor tisular'],['Vía extrínseca + común','VII; II, X y fibrinógeno'],['Medición: tiempo de coagulación','TP → estandarización como INR']],m:'TP: puede prolongarse con warfarina, déficit de vitamina K, hepatopatía y CID; la corrección del INR por el ISI se da en la nota sobre fármacos más abajo. [[K1 s. 346–347]]'},
    aptt:{s:[['Plasma + fosfolípido','Activador de contacto como la sílice'],['Vía intrínseca + común','VIII, IX, XI, XII; II, X, I'],['Medición: tiempo de coagulación','TTPa']],m:'TTPa: puede prolongarse con HNF, déficit de VIII/IX, descenso del VIII por déficit de FvW y CID; con la HBPM no suele prolongarse. Las listas de factores son las que el libro cita expresamente, no un inventario completo. [[K1 s. 347]]'},
    tt:{s:[['Plasma + trombina'],['Fibrinógeno → fibrina'],['Medición: tiempo de coagulación','TT']],m:'El TT evalúa la conversión del fibrinógeno; se prolonga en el déficit de fibrinógeno, por ejemplo en la CID. [[K1 s. 347]]'},
    kanama:{s:[['Incisión estándar'],['Se forma el tapón plaquetario'],['Medición: cese de la hemorragia','Tiempo de hemorragia']],m:'El tiempo de hemorragia evalúa la función plaquetaria; se realiza poco porque no predice la hemorragia quirúrgica. [[K1 s. 347]]'}
  };
  VIZ.f72_test = (el) => SEKIL.sahne(el, {
    baslik:'Reactivo y función medida en las pruebas de coagulación',vb:[640,302],vbDar:[360,302],secenek:sec([['pt','TP'],['aptt','TTPa'],['tt','TT'],['kanama','Tiempo de hemorragia']]),
    ciz:(S,t,p)=>zincir(S,testler[p.durum].s,1),metin:p=>testler[p.durum].m
  });

  const ilac={
    v:{s:[['Warfarina','Antagonismo de la vitamina K'],['II, VII, IX, X funcionales ↓','Proteínas C y S ↓'],['Reversión en hemorragia grave','Vitamina K + CCP']],m:'La warfarina se controla con TP/INR; en pacientes con válvula mecánica es la opción oral que indica el libro. [[K1 s. 347]]'},
    d:{s:[['Dabigatrán'],['Inhibición directa de la trombina'],['Opciones de reversión','Idarucizumab / hemodiálisis']],m:'El dabigatrán actúa sobre la trombina; el idarucizumab es el agente de reversión específico y el libro menciona también la hemodiálisis. [[K1 s. 347–348]]'},
    x:{s:[['Rivaroxabán / apixabán','Edoxabán'],['Inhibición directa del Xa'],['2019: nota al pie (andexanet)','Rivaroxabán / apixabán']],m:'La nota al pie sobre andexanet es histórica; la actualización figura más abajo y el libro no indica ningún agente de reversión para el edoxabán. [[K1 s. 347–348]]'}
  };
  VIZ.f72_antikoagulan = (el) => SEKIL.sahne(el, {
    baslik:'Dianas de los anticoagulantes orales y agentes de reversión que indica el libro',vb:[640,302],vbDar:[360,302],secenek:sec([['v','Warfarina'],['d','Dabigatrán'],['x','Inhibidores del Xa']]),
    ciz:(S,t,p)=>zincir(S,ilac[p.durum].s,1),metin:p=>ilac[p.durum].m
  });

  const tegCiz=(S,i)=>{
    const cx=S.w/2,left=30,right=S.w-26,mid=255, end=[0.34,0.72,1][i];
    let s=S.kutu(cx-132,18,264,76,{yazi:['Cubeta giratoria ↔ fibrina ↔ pasador','Se mide la torsión del alambre'],renk:'basic',dolgu:'basic-soft'});
    s+=S.t(left,132,'Resistencia mecánica del coágulo',{c:'b'});
    s+=S.cizgi([[left,mid],[right,mid]],{renk:'line',kesik:true});
    s+=S.ok([[left,359],[right,359]],{renk:'muted'})+S.t(right,384,'Tiempo (esquemático)',{a:'end'});
    const ust=[],alt=[];
    for(let k=0;k<=100;k++) {const u=k/100;if(u>end)break;const gen=u<0.18?0:u<0.6?75*(1-Math.exp(-(u-0.18)*9)):75*Math.exp(-(u-0.6)*2.2);const x=left+u*(right-left);ust.push([x,mid-gen]);alt.push([x,mid+gen]);}
    s+=S.cizgi(ust,{renk:'accent',w:3})+S.cizgi(alt,{renk:'accent',w:3});
    s+=S.t(cx,424,[['Retraso del inicio','Trazo aún fino'],['Coágulo más firme','El trazo se ensancha'],['Fibrinólisis','El trazo se estrecha']][i],{a:'middle',c:'b'});
    return s;
  };
  VIZ.f72_teg=(el)=>SEKIL.adim(el,{
    baslik:'Formación esquemática de un tromboelastograma',vb:[640,470],vbDar:[360,470],oto:false,
    adimlar:[
      {ad:'Inicio',metin:'Mientras la fibrina no une la cubeta con el pasador, la torsión transmitida es baja. [[K1 s. 348]]',ciz:S=>tegCiz(S,0)},
      {ad:'Fortalecimiento',metin:'Los enlaces de fibrina más fuertes transmiten más torsión al alambre; el trazo se ensancha. [[K1 s. 348]]',ciz:S=>tegCiz(S,1)},
      {ad:'Lisis',metin:'En la fibrinólisis el trazo se estrecha; del dibujo esquemático no puede extraerse un umbral clínico numérico. [[K1 s. 348]]',ciz:S=>tegCiz(S,2)}
    ]
  });

  VIZ.f72_fibrinoliz = (el) => SEKIL.sahne(el, {
    baslik:'Efectos trombolíticos y antifibrinolíticos sobre la vía de la fibrinólisis',vb:[640,440],vbDar:[360,440],
    secenek:sec([['dogal','Fisiológica'],['tromboliz','Trombólisis'],['txa','Ácido tranexámico']]),
    ciz:(S,t,p)=>{
      const cx=S.w/2,w=S.dar?308:480,x=(S.w-w)/2;
      let s=S.kutu(x,15,w,62,{yazi:['Hígado → plasminógeno','Se une a la red del coágulo'],dolgu:'basic-soft',renk:'basic'});
      s+=S.ok([[cx,82],[cx,162]],{renk:p.durum==='txa'?'line':'accent',kesik:p.durum==='txa'});
      s+=S.t(cx+13,108,p.durum==='txa'?['TXA','inhibe']:p.durum==='tromboliz'?['Alteplasa /','estreptoquinasa ↑']:['Endotelio','t-PA'],{c:'b'});
      if(p.durum==='txa')s+=S.cizgi([[cx-12,124],[cx+12,124]],{renk:'crit',w:4});
      s+=S.kutu(x,172,w,55,{yazi:'Plasmina',dolgu:'accent-soft',renk:'accent'});
      s+=S.ok([[cx,232],[cx,267]],{renk:'accent'});
      const boz=p.durum==='txa'?0:p.durum==='tromboliz'?4:2;
      for(let k=0;k<5;k++) {
        s+=S.cizgi([[cx-115,282+k*13],[cx+(k<boz?-20:115),334-k*13]],{renk:'ok',w:2});
        if(k<boz)s+=S.cizgi([[cx+62,282+k*13],[cx+90,292+k*13]],{renk:'warn',w:2});
      }
      s+=S.t(cx,375,p.durum==='txa'?['Se conserva más la red de fibrina','Fibrinólisis ↓']:['Se degrada la fibrina con enlaces cruzados','PDF → incluido el dímero D'],{a:'middle',c:'b'});
      return s;
    },
    metin:p=>p.durum==='txa'?'El ácido tranexámico impide la activación del plasminógeno; reduce la disolución de la red de fibrina ya formada. [[K1 s. 348–349]]':p.durum==='tromboliz'?'La alteplasa y la estreptoquinasa disuelven la fibrina existente al aumentar la formación de plasmina. [[K1 s. 348]]':'El t-PA endotelial permite la formación de plasmina; la fibrinólisis lenta deja tiempo para la cicatrización. [[K1 s. 348]]'
  });
})();
