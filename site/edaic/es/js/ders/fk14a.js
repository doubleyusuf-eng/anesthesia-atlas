(function () {
  'use strict';
  const VIZ = window.VIZ;
  const sec = (ad, adlar) => ({id:'kip', ad, liste:adlar.map(ad => ({ad, d:ad}))});
  const ortada = {a:'middle', c:'b'};
  const noktalar = [
    [108,131,'Ajuste APL','La presión de apertura de la válvula de la rama espiratoria cambia con el ajuste del resorte. [[K6 s. 239–240]]'],
    [223,188,'Entrada de gas fresco','El gas fresco se incorpora al circuito antes de la válvula inspiratoria. [[K6 s. 240]]'],
    [328,210,'Válvula unidireccional','La válvula unidireccional de cada rama hace que el gas circule en un solo sentido por el circuito. [[K6 s. 240]]'],
    [476,211,'Válvula de la otra rama','Cada una de las vías inspiratoria y espiratoria tiene una válvula. [[K6 s. 240]]'],
    [601,43,'Tubo corrugado','La estructura corrugada evita que el tubo se acode y el amplio diámetro interno reduce la resistencia. [[K6 s. 239]]'],
    [903,199,'Conexión al paciente','Es el extremo que conecta la vía aérea del paciente con el circuito. [[K6 s. 238]]'],
    [327,492,'Recipiente de cal sodada','El dióxido de carbono se absorbe cuando el gas espirado pasa por los gránulos. [[K6 s. 241–242]]'],
    [84,512,'Bolsa reservorio','La bolsa almacena gas para la inspiración y su movimiento permite vigilar el patrón de respiración espontánea. [[K6 s. 239]]']
  ];
  VIZ.fk14a_cihaz = el => SEKIL.cizim(el, {
    baslik:'Vista externa del sistema circular', giris:'Seleccione los componentes para examinar su función. [[K6 s. 239–241]]',
    gorunumler:[{ad:'Sistema circular', resim:'../img/fizik/14a-halka.webp', en:1024, boy:683,
      noktalar:noktalar.map(([x,y,ad,metin])=>({x,y,ad,metin}))}]
  });

  // Aynı gerilimde iki küre için Laplace oranı, mutlak torba ölçümü değildir.
  VIZ.fk14a_laplace = el => SEKIL.grafik(el, {
    baslik:'Relaciones de radios y de presiones con tensión de pared constante', vb:[510,275], vbDar:[350,275],
    x:{min:1,max:2,ad:'Relación de radios (r/r₀)',adimlar:[1,1.5,2]},
    y:{min:0,max:1,ad:'Relación de presiones (ΔP/ΔP₀)',adimlar:[0,0.5,1]},
    param:[{id:'oran',ad:'Radio relativo',min:1,max:2,adim:0.01,deger:1}],
    egriler:[{f:x=>1/x,renk:'accent'}],
    noktalar:p=>[{x:p.oran,y:1/p.oran}], dikey:p=>[{x:p.oran}],
    okuma:p=>'Para la relación de radios seleccionada '+p.oran.toFixed(2).replace('.',',')+
      ', la relación de presiones es '+(1/p.oran).toFixed(2).replace('.',',')+
      ' (modelo de esfera con tensión constante). [[K6 s. 239]]'
  });

  const siniflar={
    A:'En el Magill, el gas fresco entra por el extremo de la bolsa y la APL está cerca de la mascarilla. [[K6 s. 244–245]]',
    'A · Lack':'En el circuito de Lack, un tubo coaxial reproduce la disposición del Magill. La APL está junto a la bolsa. [[K6 s. 245]]',
    B:'La entrada de gas fresco está en el lado de la APL alejado del paciente; el tubo y la bolsa forman juntos un reservorio. [[K6 s. 245]]',
    C:'Es la disposición de Waters. Como funciona con un flujo muy alto, rara vez se usa para administrar gas anestésico; el balón-válvula-mascarilla de reanimación también es un tipo C. [[K6 s. 245–246]]',
    D:'El gas entra cerca del paciente; la bolsa y la APL están en el extremo distal de la rama espiratoria. [[K6 s. 246–247]]',
    E:'En la pieza en T de Ayre, el gas fresco llega al extremo del paciente y el gas espirado se aleja por la rama abierta. [[K6 s. 248–249]]',
    F:'En la disposición de Jackson-Rees se añade una bolsa con orificio al extremo distal de la pieza en T. [[K6 s. 248]]'
  };
  const fazlar={
    'A · Espontánea':[
      'La presión negativa cierra la APL; el gas de la bolsa y del circuito va al paciente. [[K6 s. 244]]',
      'Mientras la bolsa se llena de gas fresco, los primeros 150 mL de gas del espacio muerto vuelven al tubo. [[K6 s. 244]]',
      'A medida que la bolsa se llena, aumenta la resistencia; el gas alveolar sale por la APL, cercana al paciente. [[K6 s. 244]]',
      'El gas fresco encuentra una resistencia alta en dirección al paciente y barre hacia fuera el gas próximo a la APL. [[K6 s. 244]]'],
    'D · Espontánea':[
      'La bolsa se desinfla mientras el paciente aspira gas del circuito con presión negativa. [[K6 s. 246]]',
      'El gas que vuelve con la espiración avanza hacia la bolsa junto con el gas fresco que entra por el extremo del paciente. [[K6 s. 246]]',
      'En el extremo distal se mezclan el gas alveolar, el gas del espacio muerto y el gas fresco; al superarse el umbral de presión, el exceso de la mezcla sale por la APL. [[K6 s. 246]]',
      'El gas fresco que entra por el extremo del paciente barre la mezcla hacia la APL del extremo distal. [[K6 s. 246]]']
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
  const evre = sec('Fase respiratoria',['Inspiración','Espiración']);
  const halkaMetin = ({kip}) => kip==='Inspiración'
    ? 'El gas que pasa por el absorbente se une al gas fresco. El disco inspiratorio se levanta y el gas llega al paciente. [[K6 s. 240]]'
    : 'Mientras se levanta el disco espiratorio, el disco inspiratorio se asienta en su alojamiento. El gas vuelve al reservorio y, si se supera el límite de presión, sale por la APL. [[K6 s. 240–241]]';

  function disk(S,x,y,acik,ters) {
    return grup(x,y,yol(S,'M-36 8V-2H-27Q-27 -37 0 -38Q27 -37 27 -2H36V8H4V0H-11V8Z','paper')
      +yol(S,'M-18 7v-13h12v13','none','muted',2)
      +yol(S,`M-21 ${acik?-18:-7}h19`,'none',acik?'accent':'clin',4)
      +(acik?yol(S,'M-11 2v-13q0 -12 11 -10l17 11','none','accent',2):''),ters?-1:1,1);
  }
  function halkaKesiti(S,t,{kip}) {
    const ins=kip==='Inspiración', m=S.w*.54, r=S.w-68, x=53, y=184;
    const ust=boru(S,`M${x} 113V83Q${x} 66 70 66H${r-24}Q${r-12} 66 ${r-8} 85L${r+3} 120`,14);
    const alt=boru(S,`M${r+3} 120L${r-8} 163Q${r-13} ${y} ${r-25} ${y}H${x}V144`,14);
    const dolgu=ins?'accent':'clin';
    let c=ust+alt+boru(S,`M${r+3} 120h18`,13)+maske(S,r+34,120)
      +oluk(S,m+41,r-33,66,6)+oluk(S,m+41,r-33,y,6)
      +boru(S,'M53 183v31',12)+torba(S,x,213,ins?.73:1)
      +apl(S,104,y-7,false)+S.t(104,119,'APL',ortada)
      +boru(S,'M98 38v28',8)+flot(S,[ [98,35],[98,60] ],t,'accent',2)
      +S.t(97,24,'Gas fresco',ortada)
      +yol(S,'M32 102Q53 96 74 102V145Q53 152 32 145Z','paper')
      +tekrar(28,i=>S.daire(37+(i%7)*5.4,107+Math.floor(i/7)*10+(i%2)*2,2.6,{dolgu:'warn-soft',renk:'warn',w:1}))
      +yol(S,'M30 99Q53 93 76 99v6q-23 6 -46 0ZM30 143q23 6 46 0v6q-23 6 -46 0Z','basic-soft','muted',1.5)
      +disk(S,m,66,ins,false)+disk(S,m,y,!ins,true);
    const inlet=ins?[ [53,96],[53,78],[64,67],[m-36,66] ]:[ [r+4,126],[r-11,166],[r-23,y],[m+36,y] ];
    const outlet=ins?[ [m+36,66],[r-24,66],[r-12,82],[r+4,120],[r+16,120] ]:[ [m-36,y],[x,y],[x,211] ];
    if(ins) c+=flot(S,[ [x,210],[x,153] ],t,dolgu,2);
    c+=flot(S,inlet,t,dolgu,4)+flot(S,outlet,t,dolgu,4);
    const state=(acik)=>acik?'abierta':'cerrada';
    return c+S.t(m+13,15,'Inspiración',{a:'middle',c:'b'})
      +S.t(m+50,96,state(ins),{a:'middle',renk:ins?'accent':'muted'})
      +S.t(m+12,222,'Espiración',{a:'middle',c:'b'})
      +S.t(m+44,157,state(!ins),{renk:ins?'muted':'clin'})
      +S.t(8,83,'Absorbente',{c:'k b'})+S.t(x+34,261,'Reservorio',{c:'b'});
  }
  VIZ.fk14a_halka = el => SEKIL.sahne(el,{...sahne,vb:[520,288],vbDar:[360,288],baslik:'Corte de las válvulas unidireccionales',secenek:evre,ciz:halkaKesiti,metin:halkaMetin});

  VIZ.fk14a_denge = el => SEKIL.grafik(el,{
    baslik:'Balance neto de oxígeno según la entrada de oxígeno',vb:[530,330],vbDar:[365,320],
    x:{min:250,max:500,ad:'Entrada de O₂ (mL/min)',adimlar:[250,375,500]},
    y:{min:-250,max:250,ad:'O₂ neto (mL/min)',adimlar:[-250,0,250]},
    param:[{id:'tuketim',ad:'Consumo de oxígeno',min:250,max:500,adim:1,deger:375,birim:'mL/min'},
      {id:'giris',ad:'Entrada de O₂',min:250,max:500,adim:1,deger:250,birim:'mL/min'}],
    egriler:[{f:(x,p)=>x-p.tuketim}],yatay:()=>[{y:0}],
    noktalar:p=>[{x:p.giris,y:p.giris-p.tuketim}],
    okuma:p=>`Entrada − consumo = ${p.giris-p.tuketim} mL/min. ${p.giris===p.tuketim?'La entrada cubre el consumo.':p.giris<p.tuketim?'Disminuye el O₂ del circuito.':'La entrada supera el consumo.'} [[K6 s. 240–241]]`
  });

  const kimya = {
    'Ácido carbónico':'El CO₂ se combina con el agua. La formación de ácido carbónico es lenta y limita la velocidad. [[K6 s. 242]]',
    'Bicarbonato':'El ácido carbónico reacciona con el NaOH y el carbono pasa al bicarbonato. [[K6 s. 242]]',
    'Carbonato':'El carbono queda retenido en el CaCO₃. Se consume Ca(OH)₂, se regenera NaOH y se libera agua. [[K6 s. 242]]'
  };
  VIZ.fk14a_kimya = el => SEKIL.sahne(el,{
    ...sahne,baslik:'Retención del carbono en la superficie de la cal sodada',secenek:sec('Reacción',Object.keys(kimya)),
    ciz:(S,t,{kip})=>{
      const m=S.w/2,son=kip==='Carbonato',ilk=kip==='Ácido carbónico';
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
      return s+S.t(14,28,'Gas', {c:'b m'})+S.t(x+17,y+5,bilesik,{c:'b'})
        +S.t(S.w-15,98,'Película de agua',{a:'end',c:'k'})+S.t(16,208,'Gránulo de cal sodada',{c:'b'})
        +(son?tekrar(5,i=>yol(S,`M${m+i*9} 165l4 -7 6 3 -2 8Z`,'paper','warn')):'');
    },metin:({kip})=>kimya[kip]
  });

  function mapleson(S,t,tip,faz) {
    if(tip==='A · Lack') {
      const r=S.w-38;
      return boru(S,`M45 112H${r-10}`,41)+oluk(S,82,r-40,112,20)
        +boru(S,'M48 132v15',12)+torba(S,48,147)
        +boru(S,'M85 62v34',10)+flot(S,[ [85,61],[85,94] ],t,'accent',2)
        +flot(S,[ [91,99],[r-18,99] ],t,'accent',5)
        +boru(S,`M38 86v26H${r-9}`,11)+apl(S,38,86,true)
        +flot(S,[ [r-15,112],[38,112],[38,85] ],t,'clin',5)
        +maske(S,r,112)+S.t(38,23,'APL',ortada)+S.t(91,51,'Gas fresco',ortada)
        +S.t(91,204,'Bolsa',{c:'b'})+S.t(S.w*.63,164,'Tubo coaxial',ortada);
    }
    const r=S.w-36, y=105, b=tip==='C'?r-148:36;
    const g=tip==='A'?b+56:'BC'.includes(tip)?r-91:r-37;
    const v=tip==='D'?b+22:r-38;
    const acik=faz>=3, valf='ABCD'.includes(tip);
    let s=boru(S,`M${b} ${y}H${r-13}`,24);
    // Soluk gazları için işaretli lümen: erken dönüş, geç dönüş ve yıkama.
    const l=b+5, h=r-18, span=h-l;
    if(faz) {
      const bant=(left,right,col)=>yol(S,`M${left} ${y}H${right}`,'none',col,18);
      s+=bant(l,h,'accent-soft');
      if(faz>1 && faz<4) {
        if(tip==='A') {
          s+=bant(l+span*.54,h,'basic-soft');
          if(faz===3) s+=bant(v,h,'clin-soft');
        } else {
          s+=bant(l,h,'basic-soft');
          if(faz===3) s+=tekrar(15,i=>yol(S,`M${l+i*span/16} ${y+5}l6 -10`,'none','clin',2));
        }
      }
      if(faz===4 && tip==='D') s+=bant(l,v,'clin-soft');
    }
    if(tip!=='C') s+=oluk(S,b+10,Math.max(b+12,r-101),y,11);
    s+=maske(S,r,y)+boru(S,`M${g} ${y+45}v-43`,10)
      +flot(S,[ [g,y+45],[g,y+8] ],t,'accent',2)
      +S.t(g,y+70,'Gas fresco',ortada);
    if(valf) s+=apl(S,v,y-9,acik)+S.t(v,31,'APL',ortada);
    if(tip==='E') s+=S.ok([ [b+3,y],[b-23,y] ],{renk:'clin'})+S.t(b+2,191,'Extremo abierto',ortada);
    else s+=boru(S,`M${b+6} ${y}H${b}v23`,14)
      +torba(S,b,y+23,faz===1?.62:faz===2?.82:1,tip==='F')
      +S.t(b,222,tip==='F'?'Extremo abierto':'Bolsa',ortada);
    if(!faz) return s;
    const bas=faz===1?b:faz===4?g:r-18;
    const erkenA=tip==='A' && faz===2;
    const son=faz===1?r-19:acik?v:erkenA?l+span*.54:b;
    const col=faz===1||faz===4?'accent':faz===2?'basic':'clin';
    s+=flot(S,[ [bas,y],[son,y] ],t,col,5);
    if(acik) s+=flot(S,[ [v,y],[v,y-30],[v+19,y-37],[v+27,y-46] ],t,'clin',3);
    else if(erkenA) s+=flot(S,[ [g,y],[b,y],[b,y+24] ],t,'accent',3);
    else if(faz===2) s+=flot(S,[ [b,y],[b,y+24] ],t,'basic',2);
    const ad=['Inspiración','Espiración temprana','Espiración tardía','Pausa al final de la espiración'];
    return s+S.t(S.w/2,252,ad[faz-1],ortada);
  }
  VIZ.fk14a_sinif = el => SEKIL.sahne(el,{
    ...sahne,baslik:'Disposición de los componentes de los circuitos de Mapleson',secenek:sec('Clase de Mapleson',Object.keys(siniflar)),
    ciz:(S,t,{kip})=>mapleson(S,t,kip), metin:({kip})=>siniflar[kip]
  });
  VIZ.fk14a_faz = el => SEKIL.sahne(el,{
    ...sahne,vb:[520,265],vbDar:[360,265],baslik:'Flujo de gas en la respiración espontánea',secenek:sec('Circuito',Object.keys(fazlar)),
    param:[{id:'faz',ad:'Fase respiratoria',min:1,max:4,adim:1,deger:1}],
    ciz:(S,t,{kip,faz})=>mapleson(S,t,kip[0],faz),
    metin:({kip,faz})=>fazlar[kip][faz-1]
  });

  VIZ.fk14a_bain = el => SEKIL.sahne(el,{
    ...sahne,vb:[520,285],vbDar:[360,285],baslik:'Corte del tubo coaxial de Bain',secenek:sec('Conexión interna',['Conectada','Desconectada']),
    ciz:(S,t,{kip})=>{
      const r=S.w-24,kopuk=kip==='Desconectada',bas=kopuk?106:57;
      let s=yol(S,`M20 62H${r}v79H20Z`,'clin-soft','none')
        +oluk(S,75,r-16,101,38)
        +yol(S,`M15 58h55v10H15ZM15 136h55v10H15Z`,'basic-soft','muted')
        +yol(S,`M70 63H${r}M70 140H${r}`,'none','muted',3)
        +yol(S,'M8 82H61v20H8Z','paper','none')
        +yol(S,'M8 82H61M8 102H61','none','muted',2)
        +yol(S,`M${bas} ${kopuk?96:83}Q${bas+34} 83 ${bas+54} 83H${r}v18H${bas+54}Q${bas+34} 101 ${bas} ${kopuk?114:101}Z`,'paper','none')
        +yol(S,`M${bas} ${kopuk?96:83}Q${bas+34} 83 ${bas+54} 83H${r}M${bas} ${kopuk?114:101}Q${bas+34} 101 ${bas+54} 101H${r}`,'none','muted',2)
        +flot(S,[ [r-3,124],[27,124] ],t,'clin',7);
      const gaz=kopuk?[ [15,92],[60,92],[79,99],[87,112],[71,123] ]:[ [15,92],[r,92] ];
      s+=flot(S,gaz,t,'accent',kopuk?3:7)+S.t(14,31,'Extremo de la máquina',{c:'b'})+S.t(r,31,'Extremo del paciente',{a:'end',c:'b'});
      const cx=S.w*.28,cy=218;
      s+=S.daire(cx,cy,36,{renk:'muted',dolgu:'clin-soft',w:3})
        +S.daire(cx,cy,15,{renk:'basic',dolgu:'accent-soft',w:3})
        +yol(S,`M${cx+4} ${cy}h55l12 -16h17`,'none','accent',1.7)
        +yol(S,`M${cx+23} ${cy+20}h36l12 14h17`,'none','clin',1.7)
        +S.t(cx+92,cy-11,'Luz interna',{c:'b',renk:'accent'})
        +S.t(cx+92,cy+39,'Luz externa',{c:'b',renk:'clin'})
        +S.t(cx,275,'Corte transversal',ortada);
      if(kopuk) s+=yol(S,'M63 157v6h42v-6','none','clin',2)+S.t(111,167,'Desconexión',{renk:'clin'});
      return s;
    },metin:({kip})=>kip==='Conectada'?'El gas fresco va al paciente por la luz interna. El gas espirado vuelve a la máquina por la luz externa. [[K6 s. 247]]':'Si el tubo interno se desconecta, el gas fresco se mezcla con el gas de la rama externa. Un flujo alto no compensa el gran espacio muerto resultante. [[K6 s. 247]]'
  });

  VIZ.fk14a_atik = el => SEKIL.sahne(el,{
    ...sahne,baslik:'Corte de la línea de gas residual',secenek:sec('Método de evacuación',['Activa','Pasiva','Carbón activado']),
    ciz:(S,t,{kip})=>{
      const m=S.w/2,r=S.w-34,y=121,aktif=kip==='Activa',komur=kip==='Carbón activado';
      let s=boru(S,`M20 73v28q0 20 21 20H${r}`,15)
        +oluk(S,47,m-53,y,7)+S.t(12,48,'Escape del circuito',{c:'b'})
        +flot(S,[ [20,76],[20,105],[39,y],[m-44,y] ],t,'clin',4);
      if(aktif||komur) {
        s+=yol(S,`M${m-45} 114q12 0 16 -17v-9h58v9q4 17 16 17v14q-12 0 -16 18v9h-58v-9q-4 -18 -16 -18Z`,'paper')
          +S.t(komur?m:m-25,185,komur?'Cartucho de carbón':'Reservorio',ortada);
        if(komur) s+=tekrar(28,i=>yol(S,`M${m-25+i%7*7} ${100+Math.floor(i/7)*12+i%3}l4 -2 4 5 -5 3Z`,'muted','ink',1))
          +S.t(r,90,'N₂O',{a:'middle',renk:'basic'});
        else s+=yol(S,`M${m-18} 88v-15m12 15v-15`,'none','basic',3)
          +S.t(m,54,'Abertura de seguridad',ortada)
          +yol(S,`M${m+12} 99l6 6 -6 6 6 6 -6 6 6 6 -6 6 6 6`,'none','basic',2)
          +S.t(m+35,211,'Filtro bacteriano',ortada)
          +yol(S,`M${m+20} 148l16 46`,'none','muted',1);
      } else s+=flot(S,[ [m-45,y],[m+45,y] ],t,'clin',3)+S.t(m,180,'Presión residual del circuito',ortada);
      if(aktif) {
        s+=S.daire(r-19,y,22,{dolgu:'basic-soft',renk:'basic'})
          +grup(r-19,y,`<g transform="rotate(${t*100})">${tekrar(4,i=>`<g transform="rotate(${i*90})">${yol(S,'M0 0Q-12 -7 -5 -16Q4 -19 3 -10Z','basic','basic',1)}</g>`)}</g>`)
          +S.t(r-19,172,'Ventilador',ortada);
      }
      return s+flot(S,[ [m+48,y],[aktif?r-43:r+6,y] ],t,komur?'basic':'clin',3)
        +S.ok([ [r+3,y],[r+20,y] ],{renk:komur?'basic':'clin'});
    },metin:({kip})=>kip==='Activa'?'Un ventilador, una bomba o un sistema Venturi generan una presión negativa baja. Las aberturas de seguridad del reservorio y el filtro bacteriano están entre el circuito y el escape exterior. [[K6 s. 251]]':
      kip==='Pasiva'?'La presión residual del circuito empuja el gas por la línea de escape hacia el exterior. Los cambios en el flujo del circuito pueden perturbar la evacuación. [[K6 s. 250–251]]':
      'En el Cardiff Aldasorber pasivo, el carbón activado retiene los agentes volátiles y el N₂O atraviesa el cartucho. [[K6 s. 251]]'
  });

  VIZ.fk14a_halka3b = el => SEKIL.uc(el,{
    baslik:'Circuito circular unidireccional',secenek:evre,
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
      const tazeHat=hat([ [x-.15,.77,-.16],[x-.07,.68,-.15],[x,yi,-.13] ],.026,saydam);
      const torbaHat=hat([ [-.48,.51,.23],[-.63,.51,.30],[-.67,.43,.30] ],.03,saydam);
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
      const akim=(egri,mat,n=12)=>Array.from({length:n},(_,i)=>{
        const tane=goruntu(kure,mat,0,0,0);tane.scale.setScalar(.017);
        return (t,etkin)=>{tane.visible=etkin;if(etkin)tane.position.copy(egri.getPointAt((t*.20+i/n)%1));};
      });
      const ileri=akim(giris,matGaz),geri=akim(donus,matDonus);
      const besleme=akim(tazeHat,matGaz,3),depo=akim(torbaHat,matDonus,3);
      A.etiket('Gas fresco',[x-.14,.83,-.17]);A.etiket('APL',[aplX,.84,aplZ]);
      A.etiket('Absorbente de CO₂',[x,.10,0]);A.etiket('Paciente',[.70,.65,0]);
      return {upd(dt,t,p) {
        const ins=p.kip==='Inspiración';
        inspirasyon.position.y=yi+(ins?.066:.022);
        ekspirasyon.position.y=yi+(ins?.022:.066);
        balon.scale.x=balon.scale.z=ins?.72:1.08;
        ileri.forEach(f=>f(t,ins));geri.forEach(f=>f(t,!ins));
        besleme.forEach(f=>f(t,true));depo.forEach(f=>f(t,!ins));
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
      SEKIL.sahne(yer,{...sahne,vb:[520,288],vbDar:[360,288],hareket:false,baslik:'Circuito circular, corte bidimensional',secenek:evre,ciz:halkaKesiti,metin:halkaMetin});
    }
  });
})();
