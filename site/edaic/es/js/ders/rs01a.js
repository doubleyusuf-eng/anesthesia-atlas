(function () {
  'use strict';
  const VIZ = window.VIZ;
  const alan = {vb:[600,250], vbDar:[360,250]};
  const orta = {a:'middle', c:'b'};
  const okuma = (id,i) => RS01A_OKUMA[id][i][1];
  const secenek = id => ({id:'durum',ad:'Vista',liste:RS01A_OKUMA[id].map(([ad],i)=>({ad,d:String(i)}))});

  // Yakın planlar aynı 1024 piksellik resmin koordinatlarını kullanır.
  function resim(el,id,baslik,sayfa,boy,yerler,kadrajlar) {
    const noktalar=yerler.map(([x,y,ad,metin],i)=>({x,y,ad:ad || RS01A_OKUMA[id][i][0],metin:metin || okuma(id,i)}));
    return SEKIL.cizim(el,{baslik,giris:'Elija una vista y un número. [[K7 s. '+sayfa+']]',
      gorunumler:kadrajlar.map(([ad,kirp,sira])=>({ad,kirp,resim:'../img/resus/01a-'+id+'.webp',en:1024,boy,
        noktalar:sira?sira.map(i=>noktalar[i]):noktalar}))});
  }
  VIZ.rs01a_tarama = el=>resim(el,'tarama','Puntos clave de la valoración primaria','1531–1535',342,
    [ [136,158],[288,122],[397,282],[90,182],[566,182] ],[
      ['General',[20,0,767,342]],['Cara',[20,98,163,125],[0,3]],['Tronco y brazo',[176,15,450,308],[1,2,4]]
    ]);
  VIZ.rs01a_boyun = el=>resim(el,'boyun','Estabilización manual en línea','1532',683,
    [ [350,242],[504,258],[502,395] ],[
      ['Cabeza y tronco',[60,0,904,570]],['Ambas manos',[277,45,447,355],[0,1]]
    ]);
  VIZ.rs01a_king = el=>resim(el,'king','King LT y entrada de la laringe','1532–1533',683,
    [ [551,270],[580,385],[591,503] ],[
      ['Colocación',[72,95,710,485]],['Nivel de la glotis',[355,175,326,382]]
    ]);
  VIZ.rs01a_toraks = el=>resim(el,'toraks','Referencias de superficie en la pared torácica anterior','1534',768,
    [ [306,51],[306,172],[718,51,'Línea medioclavicular izquierda',okuma('toraks',0)],
      [718,172,'Segundo espacio izquierdo',okuma('toraks',1)] ],[
      ['Ambos lados',[105,0,812,393]],['Derecha del paciente',[139,0,376,308],[0,1]],['Izquierda del paciente',[510,0,376,308],[2,3]]
    ]);

  VIZ.rs01a_fast = el=>{
    const yerler = [
      [301,659,'Espacio perihepático'],[733,603,'Espacio perisplénico'],
      [583,451,'Pericardio'],[512,1092,'Pelvis']
    ].map(([x,y,ad])=>[x,y,ad,'En esta región se busca líquido libre mediante ecografía. [[K7 s. 1536]]']);
    const kapat=resim(el,'fast','Las cuatro regiones de la exploración FAST','1536',1366,yerler,[
      ['Cuatro regiones',[172,235,678,1020]],['Abdomen superior',[180,465,662,357],[0,1]],
      ['Corazón',[350,175,345,321],[2]],['Pelvis',[302,893,420,396],[3]]
    ]);
    const form=document.createElement('fieldset');
    form.className='rs01a-fast-sec';
    form.innerHTML='<legend>Seleccione los hallazgos de riesgo</legend>'+['Líquido libre','Lesión penetrante','Presión sistólica &lt;90 mmHg','FC &gt;120 lpm'].map((ad,i)=>
      '<label><input type="checkbox" '+(i<3?'checked':'')+'> '+ad+'</label>').join('')+'<p aria-live="polite"></p>';
    el.append(form);
    const yenile=()=>{
      const [sivi,...ek]=form.querySelectorAll('input');
      form.querySelector('p').innerHTML=window.REF(sivi.checked && ek.filter(b=>b.checked).length>=2
        ? 'Patrón de alto riesgo. El control quirúrgico de la hemorragia es urgente. [[K7 s. 1536]]'
        : 'No se cumple la combinación de líquido libre y al menos dos criterios adicionales. [[K7 s. 1536]]');
    };
    form.addEventListener('change',yenile); yenile();
    return ()=>{form.removeEventListener('change',yenile); kapat();};
  };

  // Yatay dal eyleme, ilk dikey dal ikinci soruya gider.
  function karar(el,id,giris,sorular,sonlar,ters=false) {
    return SEKIL.adim(el,{vb:[600,404],vbDar:[398,404],baslik:giris,oto:false,
      adimlar:sonlar.map(([ad,metin],i)=>({ad,metin,ciz:S=>{
        const x=S.dar?89:145, r=x-6, sol=S.dar?221:360, w=S.w-sol-6;
        const dal=(pts,on,tx,ty,yanit)=>{
          const renk=on?'clin':'muted';
          return S.ok(pts,{renk,w:on?3:1.4,kesik:!on})+
            S.t(tx,ty,yanit,{...orta,c:'k b',renk});
        };
        const soru=(y,k)=>{
          const on=!k||i>0;
          return S.cizgi([ [x-r,y],[x,y-56],[x+r,y],[x,y+56],[x-r,y] ],
            {renk:on?'basic':'line',dolgu:on?'basic-soft':'paper',w:on?2:1.5})+
            S.t(x,y+(sorular[k].length===1?5:-4),sorular[k],{...orta,c:'k b',renk:on?'ink':'muted'});
        };
        const son=(k,y)=>{
          const l=k===2?6:sol, gen=k===2?2*x-12:w, cx=l+gen/2;
          const ek=id==='arrest'&&k===1?ritim(S,cx,y-21):
            id==='uyum'&&k!==2?torba(S,cx,y-21,k):'';
          const h=ek?104:68, on=k===i;
          const etiket=sonlar[k][2], ilk=y+(ek?18:0)+5-9*(etiket.length-1);
          return S.kutu(l,y-h/2,gen,h,{renk:on?'clin':'line',w:on?2.6:1.4,dolgu:on?'clin-soft':'paper',r:10})+
            (on?S.cizgi([ [cx-22,y-h/2],[cx+22,y-h/2] ],{renk:'clin',w:6}):'')+
            ek+S.t(cx,ilk,etiket,{...orta,lh:18,c:'k b',renk:on?'clin':'ink'});
        };
        const yatay=(y,k,yanit)=>dal([ [x+r,y],[sol-3,y] ],i===k,(x+r+sol)/2,y-9,yanit);
        return S.t(S.w/2,19,giris,orta)+soru(89,0)+yatay(89,0,ters?'No':'Sí')+son(0,89)+
          dal([ [x,145],[x,170] ],i>0,x+32,162,ters?'Sí':'No')+
          soru(229,1)+yatay(229,1,'Sí')+son(1,229)+
          dal([ [x,285],[x,318] ],i===2,x+32,306,'No')+son(2,355);
      }}))});
  }
  // Organize ritim örneği, zaman ve voltaj ölçeği yok.
  function ritim(S,x,y) {
    const atim='h5 q3 -5 6 0 h4 l2 3 3 -18 3 23 2 -8 h4 q5 -10 11 0 h4 ';
    return yol(S,'M'+(x-44)+' '+y+atim+atim,'none','clin',1.8);
  }
  function torba(S,x,y,k) {
    const urun=dx=>'<g transform="translate('+(x+dx)+' '+y+')">'+
      yol(S,'M-12 -9 Q-12 -14 -5 -14 Q0 -21 5 -14 Q12 -14 12 -9 L10 9 Q9 13 2 13 V17 H-2 V13 Q-9 13 -10 9 Z','paper','muted',1.5)+
      yol(S,'M-9 -4 Q-3 -7 0 -4 T9 -4 L8 8 Q0 13 -8 8 Z','crit','crit',1)+
      (dx<0?'':dx>0?yol(S,'M-5 2 L-1 6 L5 -1','none','paper',2):
        oval(S,-3,3,3.5,4,'paper')+oval(S,-3,3,1.8,2.4,'crit')+yol(S,'M2 3 H7','none','paper',1.8))+'</g>';
    return k?urun(-32)+S.ok([ [x-14,y],[x+13,y] ],{renk:'clin'})+urun(32):urun(0);
  }
  VIZ.rs01a_arrest = el=>karar(el,'arrest','Sin pulso ni presión arterial',[ ['¿Traumatismo','cerrado?'],['¿Ritmo','organizado?'] ],[
    ['Traumatismo cerrado',okuma('arrest',0),['Toracotomía urgente','no recomendada']],
    ['Penetrante · ritmo organizado',okuma('arrest',1),['Valorar','toracotomía']],
    ['Penetrante · sin ritmo organizado','En el grupo de traumatismo penetrante en que K7 describe un posible beneficio hay un ritmo organizado. [[K7 s. 1534]]',['Criterio de beneficio','no cumplido']]
  ]);
  VIZ.rs01a_uyum = el=>karar(el,'uyum','O Rh negativo sin pruebas cruzadas',[ ['¿Más de 8','unidades?'],['¿Ha disminuido','la urgencia?'] ],[
    ['Más de ocho unidades',okuma('uyum',2),['Continuar con','O Rh negativo']],
    ['Urgencia menor',okuma('uyum',1),['Del mismo grupo','→ cruce compatible']],
    ['Dispensación urgente',okuma('uyum',0),['Reevaluar','la urgencia']]
  ]);
  VIZ.rs01a_mtp = el=>karar(el,'mtp','Decisión de activar el PTM',[ ['¿PTM activo?'],['¿Continúa','el sangrado?'] ],[
    ['Iniciar',okuma('mtp',0),['Avisar al banco','de sangre']],
    ['Mantener',okuma('mtp',1),['Mantener soporte','hemostático']],
    ['Control logrado',okuma('mtp',2),['Avisar al equipo','Revisar el ritmo','de transfusión']]
  ],true);

  function yol(S,d,dolgu,renk='none',w=2) {
    return '<path d="'+d+'" fill="'+S.renk(dolgu)+'" stroke="'+S.renk(renk)+'" stroke-width="'+w+'" stroke-linejoin="round" stroke-linecap="round"/>';
  }
  function oval(S,x,y,rx,ry,renk) {
    return '<ellipse cx="'+x+'" cy="'+y+'" rx="'+rx+'" ry="'+ry+'" fill="'+S.renk(renk)+'"/>';
  }
  function alyuvar(S,x,y,ac=0) {
    return '<g transform="translate('+x+' '+y+') rotate('+ac+')">'+oval(S,0,0,12,7,'crit')+oval(S,0,-1,6,2.8,'crit-soft')+'</g>';
  }
  function sahne(el,id,baslik,ciz,hareket=true) {
    return SEKIL.sahne(el,{...alan,baslik,hareket,sure:6,secenek:secenek(id),
      ciz:(S,t,p)=>ciz(S,t,+p.durum),metin:p=>okuma(id,+p.durum)});
  }
  VIZ.rs01a_kayip = el=>sahne(el,'kayip','Respuesta vascular a la pérdida de sangre',(S,t,i)=>{
    const x=S.w/2, y=121, daralma=[0,18,18,18][i];
    const yaricap=u=>42-daralma*Math.sin(Math.PI*u)**4;
    const duvar=(yon,d)=>Array.from({length:65},(_,j)=>[8+(S.w-16)*j/64,y+yon*(yaricap(j/64)+d)]);
    let svg=S.t(x,22,['&lt;15%','15–30%','30–40%','&gt;40%'][i]+' de pérdida de sangre',orta);
    svg+=S.cizgi(duvar(-1,0).concat(duvar(1,0).reverse()),{dolgu:'crit-soft',renk:'none',soluk:true});
    for(const yon of [-1,1]){
      svg+=S.cizgi(duvar(yon,9),{renk:'clin-soft',w:18});
      for(const d of [0,18]) svg+=S.cizgi(duvar(yon,d),{renk:'clin',w:2});
      for(let j=0;j<14;j++){
        const u=(j+.5)/14, a=yon*Math.atan2(yaricap(u+.01)-yaricap(u-.01),.02*(S.w-16));
        svg+='<g transform="translate('+(8+u*(S.w-16))+' '+(y+yon*(yaricap(u)+9))+') rotate('+(a*180/Math.PI)+')">'+
          oval(S,0,0,(S.w-16)/32,4,'clin')+oval(S,0,0,4,1.7,'paper')+'</g>';
      }
    }
    const n=[12,12,8,5][i];
    for(let j=0;j<n;j++){
      const u=(j/n+t*[2,2,1,1][i]/6)%1;
      svg+=alyuvar(S,14+u*(S.w-28),y+Math.sin(2.4*j+u*3)*(yaricap(u)-11),18*Math.sin(j+u*3));
    }
    return svg+S.t(x,211,['Perfusión conservada','Vasoconstricción','Compensación insuficiente','Hipoperfusión profunda'][i],orta)+
      S.t(x,235,'Flujo esquemático · '+['Presión mantenida','Presión diastólica ↑','Presión ↓','Hipotensión profunda'][i],{a:'middle',c:'m'});
  });
  VIZ.rs01a_hacim = el=>SEKIL.grafik(el,{...alan,vbDar:[360,280],baslik:'Pérdida sanguínea en adulto de 80 kg',
    x:{min:0,max:50,ad:'Pérdida del volumen inicial (%)',adimlar:[0,15,30,40,50]},
    y:{min:0,max:2800,ad:'',adimlar:[0,840,1680,2240]},
    ek:(S,p,X,Y)=>S.t(X(0)+6,Y(2420),'Pérdida (mL)',{c:'k'}),
    param:[{id:'oran',ad:'Pérdida de sangre',min:0,max:50,adim:1,deger:30,birim:'%'}],
    egriler:[{f:x=>56*x,renk:'basic'}],noktalar:p=>[{x:p.oran,y:56*p.oran}],
    bolgeler:()=>[0,15,30,40].map((x1,i)=>({x1,x2:[15,30,40,50][i],renk:['basic-soft','clin-soft','warn-soft','crit-soft'][i],ad:['I','II','III','IV'][i]})),
    dikey:p=>[{x:p.oran}],okuma:p=>'5.600 mL × '+p.oran+'\x25'+' = <b>'+(p.oran*56).toLocaleString('es-ES')+' mL</b> de pérdida de sangre. [[K7 s. 1536–1537]]'
  });

  // İki gözlem grubu arasında sürekli bir doz-yanıt eğrisi varsayılmaz.
  VIZ.rs01a_baz = el=>SEKIL.grafik(el,{...alan,vbDar:[360,290],baslik:'Coagulopatía según el déficit de bases',
    secenek:{...secenek('baz'),liste:[{ad:'&lt;6 mEq/L',d:'0'},{ad:'>6 mEq/L',d:'1'}]},
    x:{min:0,max:4,ad:'Déficit de bases (mEq/L)'},y:{min:0,max:24,ad:'Coagulopatía (%)',adimlar:[0,10,20]},
    ek:(S,p,X,Y)=>[2,20].map((v,k)=>{
      const x=X(1+2*k), w=X(.85)-X(0), renk=k===+p.durum?'clin':'muted';
      return S.kutu(x-w/2,Y(v),w,Y(0)-Y(v),{r:2,renk,dolgu:renk})+
        S.t(x,Y(v)-10,v+'\x25',{...orta,renk})+S.t(x,Y(0)+21,k?'&gt;6':'&lt;6',orta);
    }).join(''),okuma:p=>okuma('baz',+p.durum)
  });

  function fibrin(S,x,y,cozulme) {
    let svg='';
    for(let i=0;i<7;i++){
      const xx=x+i*9, gap=cozulme*(6+i%3*4);
      svg+=yol(S,'M'+xx+' '+y+' q14 18 19 '+(26-gap)+' m'+gap+' '+(2*gap)+' q4 12 17 25','none','basic',2.5);
      svg+=yol(S,'M'+(xx+34)+' '+y+' l-17 '+(24-gap)+' m-'+gap+' '+(2*gap)+' l-19 25','none','basic',2.2);
    }
    return svg;
  }
  VIZ.rs01a_tic = el=>sahne(el,'tic','Trombina y fibrina en la superficie endotelial',(S,t,i)=>{
    const x=S.w/2, dalga=Math.min(1,t/2);
    let svg='';
    for(let j=0;j<6;j++){
      const w=(S.w-16)/6, xx=8+j*w;
      svg+=yol(S,'M'+xx+' 179 q'+w/2+' -17 '+w+' 0 l-3 27 q-'+w/2+' 9 -'+(w-6)+' 0 Z','basic-soft','basic');
      svg+=oval(S,xx+w/2,191,9,3,'basic');
    }
    svg+=S.t(x,235,'Endotelio',{a:'middle',c:'m'});
    const a=x-83,b=x+53;
    // TM'nin çentiğine yaklaşan trombin ile sağdaki fibrin ağı aynı alanda görünür.
    svg+=yol(S,'M'+(a-25)+' 145 q-13 -19 -4 -40 l12 6 q3 22 16 10 l10 -12 11 8 q-4 31 -28 34 Z','clin-soft','clin',3);
    const ty= i===0 ? 64+40*dalga:105;
    svg+=yol(S,'M'+(a-13)+' '+ty+' q-5 -13 9 -16 q10 -9 18 3 q12 5 2 16 l-11 13 q-12 -2 -18 -16 Z','warn-soft','warn',3);
    svg+=S.t(a,30,'Trombina',orta)+S.t(a,165,'Trombomodulina',{a:'middle',c:'k'});
    if(i===1){
      const u=Math.min(t/3,1);
      svg+=S.ok([ [a+28,112],[b-20,84] ],{renk:'clin'});
      svg+=oval(S,b+22,75,32,21,u<.5?'basic-soft':'accent-soft')+
        S.t(b+22,80,u<.5?'PC':'PCa',orta)+S.t(b+22,30,'Proteína C',orta);
      if(u>=.5) svg+=S.ok([ [b+22,98],[b+22,116] ],{renk:'accent'})+
        S.t(b+22,132,'V y VIII ↓',orta)+S.t(b+22,155,'Trombina ↓',orta);
    } else if(i===2){
      const u=Math.min(1,t/4);
      svg+=S.t(b+14,25,'aPC ↑   PAI-1 ↓',orta)+S.t(b+14,49,'tPA ↑',orta);
      svg+=S.ok([ [b+14,55],[b+14,72] ],{renk:'clin'})+
        S.t(b+14,90,u<.35?'Plasminógeno':'Plasmina',orta);
      svg+=fibrin(S,b-30,106,Math.max(0,u-.35)*2);
    } else {
      svg+=S.t(b+16,30,'Fibrinógeno',orta)+fibrinogen(S,b+16,54);
      svg+=S.ok([ [b+16,70],[b+16,124] ],{renk:'muted'});
      svg+=S.cizgi([ [b-6,98],[b+38,98] ],{renk:'crit',w:5})+S.t(b+16,150,'Fibrina nueva ↓',orta);
    }
    return svg;
  });
  VIZ.rs01a_txa = el=>SEKIL.grafik(el,{...alan,vbDar:[360,275],baslik:'Dosis acumulada de infusión en CRASH-II',
    x:{min:0,max:490,ad:'Tras el inicio de la infusión (min)',adimlar:[10,250,490]},
    y:{min:0,max:2.2,ad:'ATX administrado (g)',adimlar:[0,1,2]},
    param:[{id:'dk',ad:'Duración de la infusión',min:0,max:490,adim:1,deger:10,birim:'min'}],
    ek:(S,p,X,Y)=>S.cizgi([ [X(0),Y(0)],[X(10),Y(1)],[X(490),Y(2)] ],{renk:'clin',w:3}),
    noktalar:p=>[{x:p.dk,y:p.dk<=10?p.dk/10:1+(p.dk-10)/480}],
    okuma:p=>(p.dk<=10?'Carga · 1 g en 10 minutos.':'Mantenimiento · 1 g en las 8 horas siguientes.')+' Total calculado con una velocidad de infusión constante: '+(p.dk<=10?p.dk/10:1+(p.dk-10)/480).toLocaleString('es-ES',{maximumFractionDigits:2})+' g. En el estudio se observó beneficio cuando el tratamiento se iniciaba en las 3 primeras horas tras la lesión. [[K7 s. 1539–1540]]'
  });

  VIZ.rs01a_urun = el=>sahne(el,'urun','Contenido del producto transfundido',(S,t,i)=>{
    const x=S.w/2-75, buyut=S.w/2+70, renk=['crit','warn','clin'][i];
    let svg='<g transform="translate('+x+' 33)">';
    svg+=yol(S,'M-36 25 Q-40 10 -25 9 L-8 6 Q0 -8 8 6 L26 9 Q40 10 37 25 L33 111 Q30 124 7 126 L7 141 H-5 V126 Q-30 125 -33 112 Z','paper','muted',2.6);
    svg+=yol(S,'M-32 42 Q-15 36 0 42 T33 42 L29 108 Q28 121 0 122 Q-26 121 -29 108 Z',renk+'-soft',renk);
    svg+=S.daire(0,9,3,{renk:'muted'})+yol(S,'M1 142 v15 q1 15 20 12','none','muted',3)+'</g>';
    svg+=S.cizgi([ [x+36,103],[buyut-54,82] ],{renk:'muted',kesik:true});
    svg+=S.daire(buyut,106,60,{renk,dolgu:'paper',w:2});
    if(i===0){
      for(let j=0;j<6;j++) svg+=alyuvar(S,buyut-28+(j%3)*26,89+Math.floor(j/3)*30+3*Math.sin(t+j),j*24);
    }else if(i===1){
      svg+=fibrinogen(S,buyut,86+3*Math.sin(t))+S.t(buyut,127,'V · VIII',orta);
    }else{
      const sol=S.w/4, sag=S.w-sol;
      svg=S.daire(sol,106,58,{renk:'clin',dolgu:'clin-soft'})+
        S.daire(sag,106,58,{renk:'basic',dolgu:'basic-soft'});
      for(let j=0;j<7;j++){
        const xx=sol-28+(j%3)*24, yy=82+Math.floor(j/3)*22+2*Math.sin(t+j);
        svg+=yol(S,'M'+xx+' '+yy+' l5 -6 6 2 2 6 -4 5 -8 -1 Z','clin','clin');
      }
      for(let j=0;j<3;j++) svg+=fibrinogen(S,sag,83+j*21+2*Math.sin(t+j));
      return svg+S.t(sol,196,'Plaquetas',orta)+S.t(sag,196,'Crioprecipitado',orta)+
        S.t(sol,220,'Componente celular',{a:'middle',c:'m'})+S.t(sag,220,'Fibrinógeno',{a:'middle',c:'m'});
    }
    return svg+S.t(S.w/2,228,['Hematíes · transporte de oxígeno','Plasma · fibrinógeno y factores','Plaquetas y crioprecipitado'][i],orta);
  });
  function fibrinogen(S,x,y) {
    return S.cizgi([ [x-31,y+3],[x,y-2],[x+31,y+3] ],{renk:'basic',w:4})+
      [-30,0,30].map(dx=>oval(S,x+dx,y+(dx?3:-2),8,5,'basic')).join('');
  }

  function genlik(u,erken) {
    if(u<=0.19) return 0;
    if(u<0.58) return Math.sin((u-0.19)/0.39*Math.PI/2);
    const bas=erken?0.58:0.78;
    return 1-0.82*Math.pow(Math.max(0,(u-bas)/(1-bas)),1.45);
  }
  VIZ.rs01a_teg = el=>SEKIL.grafik(el,{...alan,vbDar:[360,260],baslik:'Tromboelastograma esquemático',
    secenek:secenek('teg'),x:{min:0,max:1,ad:'Tiempo → (esquemático)'},y:{min:-1.35,max:1.35,ad:'Amplitud'},
    egriler:[-1,1].flatMap(yon=>[
      {f:u=>yon*genlik(u,false),renk:'muted',kesik:true,goster:p=>+p.durum===3},
      {f:(u,p)=>yon*genlik(u,+p.durum===3),renk:'clin'}
    ]),
    ek:(S,p,X,Y)=>{
      const i=+p.durum, x=X(.19), y=Y(0);
      let svg=S.cizgi([ [X(0),y],[X(1),y] ],{renk:'muted',w:1,kesik:true});
      if(i===0) svg+=S.ok([ [X(.005),y+21],[x,y+21] ],{cift:true,renk:'basic'})+S.t(X(.1),y+44,'R',orta);
      if(i===1){
        const dx=X(.30)-x,dy=Y(.11*Math.PI/.78)-y, a=Math.atan2(-dy,dx);
        svg+=S.cizgi([ [x,y],[x+dx*2,y+dy*2] ],{renk:'basic'})+
          yol(S,'M'+(x+27)+' '+y+' A27 27 0 0 0 '+(x+27*Math.cos(a))+' '+(y-27*Math.sin(a)),'none','basic')+
          S.t(x+41,y-6,'α',orta);
      }
      if(i===2) svg+=S.ok([ [X(.59),Y(1)],[X(.59),Y(-1)] ],{cift:true,renk:'basic'})+S.t(X(.68),y-6,'MA',orta);
      if(i===3) svg+=S.t(X(.72),Y(1.13),'Lisis precoz',{...orta,renk:'clin'});
      return svg;
    },okuma:p=>okuma('teg',+p.durum)+(+p.durum===3?' La traza discontinua muestra la lisis habitual como comparación. [[K7 s. 1543]]':'')
  });
})();
