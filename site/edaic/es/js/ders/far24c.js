/* Farmakoloji 24c · Molekül yüzeyleri ve lifler nitel şemalardır. */
(function () {
  'use strict';
  const VIZ = window.VIZ;
  const scene = { vb: [640, 240], vbDar: [380, 240], hareket: true, sure: 6 };
  const choices = (ad, names) => ({ id: 'mode', ad, liste: names.map(ad => ({ ad, d: ad })) });
  const label = (S, x, y, name, color = 'ink') => S.t(x, y, name, { a: 'middle', c: 'b', renk: color });
  const path = (S, d, fill, stroke, width = 2) =>
    '<path d="' + d + '" fill="' + S.renk(fill) + '" stroke="' + S.renk(stroke) +
    '" stroke-width="' + width + '" stroke-linecap="round" stroke-linejoin="round"/>';
  const placed = (x, y, svg, scale = 1) => '<g transform="translate(' + x + ' ' + y +
    ') scale(' + scale + ')">' + svg + '</g>';
  const progress = (S, t, start, end) => S.clamp((t - start) / (end - start), 0, 1);

  // Protein yüzeyindeki açık cep soldan gelen ligandı karşılar.
  function pocket(S, x, y, scale = 1) {
    return placed(x, y,
      path(S, 'M-32 -12 Q-53 -16 -46 -37 Q-42 -50 -28 -47 Q-17 -66 1 -55 Q18 -63 30 -47 Q56 -46 53 -24 Q69 -10 55 8 Q60 29 40 34 Q37 54 17 50 Q1 64 -14 51 Q-39 57 -42 37 Q-61 28 -47 11 L-28 11 Q-16 8 -22 0 Q-18 -10 -32 -12Z', 'basic-soft', 'basic') +
      path(S, 'M-37 -37 Q-26 -27 -16 -36 T7 -36 M10 -48 Q26 -33 17 -22 T30 -5 M45 -21 Q31 -18 35 -11 M-31 33 Q-21 20 -7 31 T15 33 M18 13 Q1 9 5 -4', 'none','basic',1.4),
      scale);
  }
  function ligand(S, x, y, scale = 1) {
    return placed(x, y, path(S,'M-14 -4 L-9 -10 L-2 -9 L2 -5 L8 -6 L14 0 L9 6 L2 5 L-3 10 L-10 8 L-13 3Z','clin','clin'),scale);
  }
  VIZ.a24c_dabigatran = el => SEKIL.sahne(el, {
    ...scene, baslik:'Activación del dabigatrán y unión a la trombina',
    secenek: choices('Trombina', ['Con dabigatrán','Sin fármaco']),
    ciz(S,t,p) {
      const on = p.mode === 'Con dabigatrán', x = S.w * .72, start = S.w * .19;
      const u = progress(S,t,1,3.8), dx = S.lerp(start,x-35,u);
      let svg = pocket(S,x,123);
      if (on) {
        // Sabit ön ilaç örneği, hareketli ürün cebe ulaştığında da karşılaştırılabilir.
        svg += placed(start,91,ligand(S,0,0) +
          path(S,'M-12 0 L-21 -5 L-30 0 L-39 -6','none','clin',4));
        svg += placed(start,155,path(S,'M-36 -9 Q-25 -18 -17 -8 Q-8 3 -2 -6 Q6 -16 14 -9 Q28 -19 38 -7 Q44 6 29 13 Q20 24 6 16 Q-9 26 -24 15 Q-42 13 -36 -9Z','accent-soft','accent'));
        svg += ligand(S,dx,123);
        const rem = 1-progress(S,t,0,1.2);
        svg += '<g opacity="'+rem+'">'+placed(dx-19,120-16*(1-rem),
          path(S,'M6 1 L-2 -4 L-11 1 L-19 -6 L-28 -2','none','clin',4))+'</g>';
        svg += label(S,start,50,'Profármaco') + label(S,start,199,'Esterasas','accent');
      }
      svg += label(S,x,39,'Trombina','basic') + label(S,x,211,on ? 'Dabigatrán → bolsillo' : 'Bolsillo libre');
      return svg;
    },
    metin:p=>p.mode==='Sin fármaco' ? 'La diana del dabigatrán es la trombina, que actúa en la vía común final. [[K3 s. 380]]' :
      'Las esterasas plasmáticas y hepáticas convierten el etexilato en dabigatrán activo. El dabigatrán inhibe la trombina de forma competitiva. [[K3 s. 380]]'
  });

  VIZ.a24c_xa = el => SEKIL.sahne(el,{
    ...scene, baslik:'Eflujo de edoxabán mediado por la glucoproteína P',
    secenek:choices('P-gp',['Inhibición','Inducción']),
    ciz(S,t,p) {
      const x=S.w*.47, induced=p.mode==='Inducción';
      let svg='';
      for(let xx=12;xx<S.w-8;xx+=13) {
        if(Math.abs(xx-x)<37) continue;
        svg+=path(S,'M'+xx+' 105 l-2 12 3 6 m-1 13 l3 -8 -2 -5','none','basic',1.6);
        for(const yy of [102,139]) svg+=S.daire(xx,yy,4,{dolgu:'basic-soft',renk:'basic',w:1.2});
      }
      for(const sign of [-1,1]) {
        svg+='<g transform="translate('+x+' 119) scale('+sign+' 1)">'+
          path(S,'M9 -38 Q25 -51 31 -34 C37 -16 23 -4 30 14 Q50 42 27 52 Q12 58 7 39 Q1 26 9 10 C18 -10 0 -23 9 -38Z','accent-soft','accent')+
          path(S,'M18 -29 Q24 -13 18 0 T22 29','none','accent',1.5)+'</g>';
      }
      if(induced) {
        for(let i=0;i<3;i++){
          const u=(t/3+i/3)%1;
          svg+=ligand(S,x+Math.max(0,u-.62)*95,180-u*135,.48);
        }
      } else {
        svg+=path(S,'M-15 -7 L-4 -13 L6 -9 L14 -3 L7 8 L-5 11 L-14 5Z','clin-soft','clin')
          .replace('<path ','<path transform="translate('+x+' 100)" ');
        svg+=ligand(S,x-2,171+3*Math.sin(t*2),.5);
      }
      return svg+label(S,x,31,'Eflujo','accent')+label(S,x+45,66,'P-gp','accent')+
        label(S,S.w/2,213,induced?'El nivel de edoxabán baja':'El nivel de edoxabán sube','clin');
    },
    metin:p=>p.mode==='Inhibición'?'El ketoconazol, la eritromicina, el verapamilo y la ciclosporina inhiben la P-gp. El nivel plasmático de edoxabán aumenta claramente. [[K3 s. 382]]':
      'La rifampicina induce la P-gp. Al administrarse juntos, el nivel plasmático de edoxabán disminuye claramente. [[K3 s. 382]]'
  });

  VIZ.a24c_izlem = el=>SEKIL.adim(el,{
    baslik:'Evaluación antes del bloqueo neuroaxial',vb:[640,250],vbDar:[380,250],oto:false,
    ortak(S,i) {
      const x=S.w/2, l=S.w*.24, r=S.w-l;
      let svg=placed(x,66,path(S,'M0 -54 L104 0 L0 54 L-104 0Z','accent-soft','accent'))+
        label(S,x,71,'¿Warfarina?');
      const branches=[
        {x:l, edge:x-104, name:'Sí', lines:['Evaluar','el INR'], color:'basic'},
        {x:r, edge:x+104, name:'No · ACOD', lines:['No hay prueba fiable;','consultar la guía actual'],color:'clin'}
      ];
      for(const [j,b] of branches.entries()){
        const active=i===j,color=active?b.color:'muted';
        svg+=S.ok([ [b.edge,66],[b.x,66],[b.x,166] ],{renk:color,w:active?3:1.5})+
          S.t(b.x+(j?-8:8),145,b.name,{a:j?'end':'start',renk:color,c:'b'})+
          S.kutu(b.x-(S.dar?87:106),174,S.dar?174:212,60,{yazi:b.lines,renk:color,dolgu:active?b.color+'-soft':'paper'});
      }
      return svg;
    },
    adimlar:[
      {ad:'Warfarina',metin:'El libro usa el INR para evaluar el efecto de la warfarina antes del bloqueo neuroaxial. [[K3 s. 383]]'},
      {ad:'ACOD',metin:'No existe una prueba rutinaria fiable. El tiempo de suspensión se valora con la guía actual según la dosis, la indicación, la semivida y la función renal. [[K3 s. 383–384]]'}
    ]
  });

  function antibody(S,x,y) {
    const domain = path(S,'M-12 -19 Q0 -29 12 -18 Q19 -10 12 -1 Q18 10 10 19 Q0 24 -10 17 Q-18 7 -12 -1 Q-19 -10 -12 -19Z','basic-soft','basic')+
      path(S,'M-7 -12 Q7 -18 5 -9 L-5 7 Q-6 16 6 12','none','basic',1.3);
    return placed(x,y,placed(-18,-27,domain)+placed(14,-20,domain)+placed(-18,16,domain)+placed(14,23,domain));
  }
  VIZ.a24c_antidot = el=>SEKIL.sahne(el,{
    ...scene,baslik:'Unión del antídoto a su diana',secenek:choices('Antídoto',['Idarucizumab','Andexanet alfa']),
    ciz(S,t,p) {
      const fab=p.mode==='Idarucizumab',x=S.w*.57,y=128,u=progress(S,t,0,3.5);
      const endX=fab?x-3:x-34,endY=fab?y-45:y;
      return (fab?antibody(S,x,y):pocket(S,x,y))+
        ligand(S,S.lerp(S.w*.18,endX,u),S.lerp(74,endY,u),fab?.64:.95)+
        label(S,S.w*.27,40,fab?'Dabigatrán':'Inhibidor del Xa','clin')+
        label(S,x,211,fab?'Fragmento de Ac':'Xa inactivo','basic');
    },
    metin:p=>p.mode==='Idarucizumab'?'El fragmento de anticuerpo del idarucizumab se une de forma específica e irreversible al dabigatrán y a sus metabolitos. [[K3 s. 383]]':
      'El andexanet alfa retiene al inhibidor con una afinidad similar a la del Xa nativo. El Xa modificado no tiene actividad enzimática. [[K3 s. 383]]'
  });

  function fibrin(S,x,y,lysis) {
    let svg='';
    // Farklı yönlerdeki liflerde açılan aralıklar ağın sürekliliğini bozar.
    const cell=path(S,'M-13 -2 C-14 -9 -4 -13 6 -10 C15 -8 17 0 11 6 C3 14 -10 9 -13 -2Z','crit-soft','crit',1.5)+
      path(S,'M-7 -1 Q-2 -6 4 -4 Q9 -2 5 1 Q1 5 -5 3Z','none','crit',1);
    svg+=placed(22-lysis*15,34,cell)+placed(75+lysis*23,66,cell,.86);
    for(let i=0;i<20;i++){
      const a=(i*37)%94, b=(i*29+23)%94;
      const d=i%2?'M0 '+a+' Q47 '+(b+8)+' 101 '+b:'M'+a+' 0 Q'+(b-7)+' 45 '+b+' 94';
      const gap=lysis*(16+i%4*7);
      svg+=path(S,d,'none',i%3?'basic':'accent',i%3?1.7:2.5)
        .replace('<path ','<path pathLength="100" stroke-dasharray="'+(50-gap/2)+' '+gap+' 100" ');
    }
    return placed(x,y,svg);
  }
  VIZ.a24c_fibrinolitik = el=>SEKIL.sahne(el,{
    ...scene,baslik:'Degradación de la red de fibrina por la plasmina',secenek:choices('Activador',['Alteplasa','Estreptocinasa']),
    ciz(S,t,p){
      const alt=p.mode==='Alteplasa',x=S.w*.63,y=86, u=progress(S,t,0,2);
      const cx=S.lerp(S.w*.24,alt?x+12:S.w*.29,u),cy=S.lerp(109,alt?105:128,u);
      const destination=progress(S,t,2,4.2);
      const enzyme=path(S,'M-16 -4 Q-17 -17 -4 -14 Q7 -21 11 -10 Q23 -8 16 2 Q21 12 8 12 Q-1 22 -9 11 Q-22 9 -16 -4Z','clin-soft','clin');
      const protein=path(S,'M-15 0 Q-21 -12 -10 -14 Q2 -20 5 -9 Q17 -13 17 -2 Q23 10 10 13 Q4 22 -5 11 Q-15 15 -15 0Z','warn-soft','warn');
      const px=S.lerp(alt?x+15:cx+20,x+55,destination);
      const plasmin=path(S,'M-16 0 Q-21 -13 -10 -14 Q2 -20 5 -9 Q18 -14 17 -2 L8 0 L14 9 Q4 22 -5 11 Q-15 15 -16 0Z','warn','warn');
      return fibrin(S,x,y,progress(S,t,3,5.8))+
        placed(cx,cy,enzyme)+(!alt?placed(cx+18,cy+10,protein,.82):'')+
        placed(px,S.lerp(cy+23,y+43,destination),t>=2?plasmin:protein,.85)+
        label(S,S.w*.25,43,alt?'Alteplasa':'Estreptocinasa','clin')+
        label(S,x+42,43,'Red de fibrina','basic')+
        label(S,S.w/2,214,'Plasminógeno → plasmina','warn');
    },
    metin:p=>p.mode==='Alteplasa'?'La alteplasa se activa al unirse a la fibrina y convierte el plasminógeno en plasmina. La plasmina degrada la red de fibrina. [[K3 s. 384]]':
      'La estreptocinasa forma un complejo con el plasminógeno. El complejo facilita la conversión de otras moléculas de plasminógeno en plasmina y el coágulo se disuelve. [[K3 s. 384]]'
  });
})();
