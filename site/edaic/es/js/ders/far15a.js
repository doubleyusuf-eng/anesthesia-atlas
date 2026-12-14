(function () {
  'use strict';
  const VIZ = window.VIZ;
  const size = { vb: [580, 250], vbDar: [360, 250] };
  const mid = { a: 'middle', c: 'b' };
  const options = (ad, names) => ({ id: 'mode', ad, liste: names.map(d => ({ d, ad: d })) });
  const path = (S, d, color, width, fill = 'none') =>
    `<path d="${d}" fill="${S.renk(fill)}" stroke="${S.renk(color)}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round"/>`;
  const line = (S, x1, y1, x2, y2, renk, w, kesik = false) =>
    S.cizgi([ [x1, y1], [x2, y2] ], { renk, w, kesik });

  // Eğrinin yatay koordinatları göreli zamandır. Sayısal zaman ölçeği kullanılmaz.
  function curve(S, X, Y, segments, color, width) {
    const d = segments.map(([op, ...coords]) => op + coords.map((n, i) => i % 2 ? Y(n) : X(n)).join(' ')).join(' ');
    return path(S, d, color, width);
  }
  function graph(el, baslik, names, render, caption, ticks = []) {
    return SEKIL.grafik(el, { ...size, baslik, secenek: options('Vista', names),
      x: { min: 0, max: 1, ad: 'Tiempo →' },
      y: { min: -92, max: 38, ad: ticks.length ? 'Potencial (mV)' : 'Potencial de membrana', adimlar: ticks },
      ek: (S, p, X, Y) => render(S, p.mode, X, Y), okuma: p => caption[p.mode] });
  }
  const muscle = [
    ['M', 0,-80], ['L',.16,-80], ['C',.17,-80,.173,12,.18,20],
    ['C',.19,20,.20,5,.23,6], ['C',.34,10,.50,3,.58,-2],
    ['C',.67,-7,.69,-78,.79,-80], ['L',1,-80]
  ];
  const pacemaker = [
    ['M',0,-65], ['Q',.19,-60,.36,-40], ['C',.42,-30,.43,14,.51,14],
    ['C',.62,14,.63,-65,.76,-65], ['Q',.87,-63,1,-51]
  ];

  const phaseText = {
    'Nodo SA': 'En el prepotencial aumenta la conductancia al Ca²⁺. A −40 mV se abren los canales L y la conductancia al Na⁺ casi no cambia. Cuando los canales de Ca²⁺ se cierran y aumenta la conductancia al K⁺, comienza la repolarización. [[K3 s. 238]]',
    'Fase 0': 'Cuando se abren los canales de Na⁺ dependientes de voltaje, el ascenso rápido dura menos de 1 ms. El Ca²⁺ también puede contribuir. [[K3 s. 238]]',
    'Fase 1': 'Tras el ascenso rápido sigue un breve descenso. Los canales de Na⁺ se cierran. El libro describe en esta fase una salida de Cl⁻. [[K3 s. 238]]',
    'Fase 2': 'La entrada de Ca²⁺ por los canales L mantiene la meseta hasta 150 ms. Durante el período refractario absoluto no puede producirse una nueva despolarización, lo que evita la tetanización del miocardio. [[K3 s. 238]]',
    'Fase 3': 'Los canales de Ca²⁺ se inactivan y aumenta la conductancia al K⁺. En el período refractario relativo se necesita un estímulo más fuerte para la contracción. [[K3 s. 238]]',
    'Fase 4': 'La Na⁺/K⁺ ATPasa mantiene los gradientes iónicos. El miocito permanece en torno a −80 mV; el nivel de la despolarización diastólica espontánea puede variar. [[K3 s. 238]]'
  };
  VIZ.a15a_potansiyel = el => graph(el, 'Potencial del nodo y del miocito', Object.keys(phaseText), (S, mode, X, Y) => {
    if (mode === 'Nodo SA') return line(S,X(0),Y(-40),X(1),Y(-40),'muted',1,true) +
      curve(S,X,Y,pacemaker,'basic',3.5) + S.daire(X(.36),Y(-40),5,{ dolgu:'clin', renk:'paper' }) +
      S.t(X(.31),Y(-29),'Umbral',{a:'end',c:'k'});
    const i = Number(mode.slice(-1)) + 2;
    const prev = muscle[i-1].slice(-2);
    return curve(S,X,Y,muscle,'muted',2) + curve(S,X,Y,[ ['M',...prev], muscle[i] ],'clin',5) +
      S.t(X(.6),Y(23),mode,mid);
  },phaseText,[-80,-40]);

  const circuitText = {
    'Latido normal':'El impulso desciende por dos ramas. El que llega por la rama rápida pasa al ventrículo. El de la rama lenta encuentra refractaria la vía común y se extingue. [[K3 s. 240]]',
    'Latido precoz':'El impulso precoz encuentra refractaria la rama rápida. Al descender por la rama lenta, pasa al ventrículo y además puede conducirse hacia atrás por la rama rápida ya recuperada. Si la rama lenta puede volver a excitarse, el circuito continúa. [[K3 s. 240]]'
  };
  VIZ.a15a_devre = el => SEKIL.sahne(el, { ...size, baslik:'Las dos vías de conducción del nodo AV', hareket:true, sure:8,
    secenek: options('Impulso auricular',Object.keys(circuitText)), metin:p=>circuitText[p.mode],
    ciz:(S,t,p)=>{
      const c=S.w/2, r=S.dar?68:110, early=p.mode==='Latido precoz';
      const arm = sign => Array.from({length:31},(_,i)=>{
        const a=Math.PI*i/30;
        return [c+sign*r*Math.sin(a),115-58*Math.cos(a)];
      });
      const fast=arm(-1), slow=arm(1), stem=[ [c,33],[c,57] ], exit=[ [c,173],[c,215] ];
      let svg='';
      for(const points of [stem,fast,slow,exit]){
        svg+=S.cizgi(points,{renk:'basic',w:16})+S.cizgi(points,{renk:'basic-soft',w:12})+
          S.cizgi(points,{renk:'basic',w:1,kesik:true});
      }
      function pulse(points, start, duration) {
        const u=(t-start)/duration;
        if(u<0 || u>1) return '';
        const tail=Array.from({length:8},(_,i)=>S.boyunca(points,Math.max(0,u-.20+i*.20/7)));
        return S.cizgi(tail,{renk:'accent',w:8})+S.daire(...S.boyunca(points,u),5,{renk:'accent',dolgu:'paper'});
      }
      const barrier=(x,y)=>path(S,`M${x-6} ${y-5}l12 10m-12 0l12 -10`,'clin',3);
      svg+=pulse(stem,0,.65);
      if(early){
        svg+=pulse(slow,.65,2.5)+pulse(exit,3.15,.65)+pulse([...fast].reverse(),3.15,1.2)+
          pulse(slow,4.35,2.5)+pulse(exit,6.85,.65)+pulse([...fast].reverse(),6.85,1.15);
        if(t<2.5) svg+=barrier(...fast[5]);
      } else {
        svg+=pulse(fast,.65,1.3)+pulse(slow,.65,3.2)+pulse(exit,1.95,.8);
        if(t>2.8 && t<5) svg+=barrier(c,181);
      }
      const arrow=(points,i)=>S.ok(points.slice(i,i+3),{renk:'basic',w:2});
      return svg+arrow(early?[...fast].reverse():fast,16)+arrow(slow,16)+
        S.t(c,22,'Aurícula',mid)+S.t(c,238,'Ventrículo',mid)+
        S.t(c-r-14,120,'Rápida',{a:'end',c:'b'})+S.t(c+r+14,120,'Lenta',{c:'b'})+
        S.t(c,113,['AV','nodo'],{a:'middle',c:'k m'});
    } });

  const classEffect={Ia:'uzar', Ib:'se acorta', Ic:'no cambia'};
  function interval(S,x,end,y,color) {
    return line(S,x,y,end,y,color,5)+line(S,x,y-7,x,y+7,color,2)+line(S,end,y-7,end,y+7,color,2);
  }
  VIZ.a15a_sinif = el => SEKIL.sahne(el,{...size,baslik:'Fin del período refractario',secenek:options('Subclase',Object.keys(classEffect)),
    ciz:(S,t,p)=>{
      const x=30, span=S.w-66, ref=x+span*.62, end=x+span*({Ia:.92,Ib:.39,Ic:.62}[p.mode]);
      const row=(y,stop,label,color)=>S.t(x,y-33,label,{c:'b'})+
        path(S,`M${x} ${y}v-8l4 16 5 -30 6 22`,color,2)+interval(S,x+17,stop,y,color);
      return row(73,ref,'Sin fármaco','basic')+row(164,end,'Clase '+p.mode,'clin')+
        line(S,ref,83,ref,194,'muted',1,true)+S.t(x,218,'Estímulo',{c:'k'})+
        S.t(S.w-24,218,'Tiempo →',{a:'end',c:'k'});
    },metin:p=>'La barra muestra el tiempo que el músculo cardíaco permanece refractario tras el estímulo. Con la clase '+p.mode+', este período '+classEffect[p.mode]+'. [[K3 s. 241]]'});

  // Fosfolipit çift tabakası. Protein kesiti için ortada bir açıklık bırakılır.
  function membrane(S) {
    let svg='';
    const c=S.w/2;
    for(let x=12;x<S.w-4;x+=12){
      if(Math.abs(c-x)<43) continue;
      for(const [y,sign] of [ [99,1],[133,-1] ]){
        const d=`M${x-2} ${y}l-2 ${7*sign} 2 ${7*sign}m3 ${-14*sign}l2 ${7*sign} -1 ${7*sign}`;
        svg+=path(S,d,'muted',1.4)+S.daire(x,y,4,{renk:'basic',dolgu:'basic-soft',w:1.4});
      }
    }
    return svg;
  }
  function protein(S,pump) {
    const c=S.w/2;
    const lobe=pump?'M-47 96 C-60 74 -36 59 -20 78 Q-11 88 -3 85 C10 77 18 91 10 109 Q-2 123 8 144 C19 177 -23 189 -38 164 Q-52 152 -44 132 Z':
      'M-48 91 C-54 72 -34 67 -24 80 Q-15 95 -8 99 L-6 128 Q-17 133 -19 149 C-28 170 -54 156 -47 137 Q-39 113 -48 91 Z';
    const shape=path(S,lobe,'basic',2.5,'basic-soft');
    const right=pump?path(S,'M18 82 Q38 67 48 84 C56 96 39 115 44 129 Q52 152 36 158 C16 166 19 139 14 127 Q6 103 18 82Z','basic',2,'basic-soft'):
      '<g transform="scale(-1 1)">'+shape+'</g>';
    return `<g transform="translate(${c} 0)">${shape}${right}</g>`;
  }
  function ligand(S,x,y) {
    return path(S,`M${x-12} ${y-3}l6 -8 12 2 6 9 -9 7 -12 -2Z`,'clin',2,'clin-soft');
  }
  const drugChoices=drug=>options('Estado',[drug,'Sin fármaco']);
  VIZ.a15a_digoksin = el => SEKIL.sahne(el,{...size,baslik:'Digoxina y membrana del miocito',hareket:true,
    secenek:drugChoices('Digoxina'),ciz:(S,t,p)=>{
      const c=S.w/2, blocked=p.mode==='Digoxina';
      let svg=membrane(S)+protein(S,true);
      if(blocked) {
        svg+=ligand(S,c-7,83)+line(S,c+9,76,c+51,56,'clin',1.3)+S.t(c+55,56,'Digoxina',{c:'k',renk:'clin'});
      }
      else {
        svg+=S.akis([ [c-21,163],[c-21,70] ],t,{renk:'accent',n:2})+
          S.akis([ [c+28,68],[c+28,156] ],t,{renk:'basic',n:2});
      }
      // Aynı hücre içi alanı iki durumda karşılaştır. Sembol sayısı nitel yoğunluktur.
      const pools = [
        {label:'Na⁺', color:'accent', count:blocked ? 6 : 3},
        {label:'K⁺', color:'basic', count:blocked ? 3 : 6},
        {label:'Ca²⁺', color:'clin', count:blocked ? 6 : 3}
      ];
      pools.forEach((pool,i)=>{
        const x=S.w*(i+0.5)/3;
        for(let k=0;k<pool.count;k++){
          const px=x-18+(k%3)*16+2*Math.sin(t+k);
          const py=186+Math.floor(k/3)*10+2*Math.cos(t+k+i);
          svg+=S.daire(px,py,3,{renk:pool.color,dolgu:pool.color,w:1});
        }
        svg+=S.t(x,225,pool.label+(blocked?(i===1?' ↓':' ↑'):''),mid);
      });
      return svg+S.t(14,30,'Extracelular',{c:'k m'})+S.t(c,57,'Na⁺/K⁺ ATPasa',mid)+
        S.t(14,163,'Miocito',{c:'k m'});
    },metin:p=>p.mode==='Digoxina'?'Al inhibirse la bomba, en el interior de la célula aumentan el Na⁺ y el Ca²⁺ disponible y disminuye el K⁺. La contracción se hace más fuerte. En el nodo AV y el haz de His, el efecto directo y el aumento de la liberación vagal de ACh enlentecen la conducción y prolongan el período refractario. [[K3 s. 241]]':'La Na⁺/K⁺ ATPasa mantiene los gradientes iónicos en el miocito. [[K3 s. 238]]'});

  // Nitel ritim şeritlerinde iki pencere aynı zaman aralığını temsil eder.
  VIZ.a15a_adenozin = el => {
    const captions={
      'Reentrada nodal':'Si se interrumpe el circuito que depende del nodo AV, puede volver el ritmo sinusal. La tira inferior muestra esta posibilidad. [[K3 s. 243]]',
      'Aleteo':'Mientras persisten las ondas de aleteo, la respuesta ventricular se enlentece. En la FA, el enlentecimiento de la respuesta ventricular también facilita el diagnóstico. [[K3 s. 243]]',
      'VT':'En la taquicardia ventricular la frecuencia se mantiene. [[K3 s. 243]]'
    };
    return SEKIL.sahne(el,{...size,baslik:'Ritmo antes y después de la adenosina',secenek:options('Ritmo basal',Object.keys(captions)),
      ciz:(S,t,p)=>{
        const rhythm=p.mode, width=S.w-38;
        function strip(y,after){
          const vt=rhythm==='VT', flutter=rhythm==='Aleteo', sinus=after && !vt && !flutter;
          const period = after && !vt ? .32 : .16;
          const points=Array.from({length:Math.ceil(width*2)},(_,i)=>{
            const u=i/(Math.ceil(width*2)-1), a=(u%period)/period;
            const peak=(center,spread)=>Math.exp(-Math.pow((a-center)/spread,2));
            const qrs=vt?29*peak(.38,.11)-18*peak(.55,.12):34*peak(.39,.023)-6*peak(.355,.018)-9*peak(.425,.024);
            const atrial=flutter?8*((u/.08)%1):sinus?5*peak(.19,.043):0;
            return [19+u*width,y-qrs-atrial-(vt?-7:7)*peak(.70,.09)];
          });
          return S.t(19,y-43,after?'Tras la adenosina':'Inicio',{c:'b'})+
            line(S,19,y,S.w-19,y,'line',1)+S.cizgi(points,{renk:after?'clin':'basic',w:2.3});
        }
        return strip(76,false)+strip(181,true)+S.t(S.w-18,230,'Tiempo →',{a:'end',c:'k'});
      },metin:p=>captions[p.mode]});
  };

  VIZ.a15a_verapamil = el => SEKIL.sahne(el,{...size,baslik:'Entrada de calcio por el canal de tipo L',hareket:true,
    secenek:drugChoices('Verapamilo'),ciz:(S,t,p)=>{
      const c=S.w/2, blocked=p.mode==='Verapamilo';
      const flow=[ [c,49],[c,89],[c,blocked?102:181] ];
      return membrane(S)+protein(S,false)+S.ok(flow,{renk:'basic',w:2})+
        S.akis(flow,t,{renk:'accent',n:3,r:4})+(blocked?ligand(S,c,113):'')+
        S.t(14,30,'Extracelular',{c:'k m'})+S.t(c,34,'Ca²⁺',mid)+
        S.t(14,179,'Intracelular',{c:'k m'})+S.t(c,219,blocked?'Canal L · bloqueado':'Canal L · abierto',mid);
    },metin:p=>p.mode==='Verapamilo'?'Al disminuir la entrada de Ca²⁺, se reduce el automatismo nodal y se enlentece la conducción AV. El efecto en la meseta del miocito es más débil. El músculo liso vascular puede relajarse y las arterias coronarias y cerebrales pueden dilatarse. [[K3 s. 244]]':'El Ca²⁺ que entra por los canales L lentos contribuye a la despolarización en el nodo y a la meseta de la fase 2 en el miocito contráctil. [[K3 s. 238]]'});

  VIZ.a15a_beta = el => graph(el,'Despolarización diastólica con bloqueo β',['Bloqueo β','Sin fármaco'],(S,mode,X,Y)=>{
    function beats(slow,color,width){
      const rise = slow ? .27 : .15, cycle = rise + .17;
      let d=[ ['M',0,-65] ];
      for(let x=0;x<1;x+=cycle){
        d.push(['Q',x+rise*.53,-60,x+rise,-40],['C',x+rise+.03,-31,x+rise+.038,14,x+rise+.063,14],
          ['C',x+rise+.112,14,x+rise+.125,-65,x+cycle,-65]);
      }
      return curve(S,X,Y,d,color,width);
    }
    const id='a15a-beta-plot';
    return `<defs><clipPath id="${id}"><rect x="${X(0)}" y="${Y(38)}" width="${X(1)-X(0)}" height="${Y(-92)-Y(38)}"/></clipPath></defs><g clip-path="url(#${id})">`+
      beats(false,mode==='Sin fármaco'?'basic':'muted',2)+(mode==='Bloqueo β'?beats(true,'clin',3.5):'')+'</g>';
  },{'Bloqueo β':'La curva gris muestra el ritmo sin fármaco. Con el bloqueo β se alarga la fase 4, el umbral se supera más tarde y los latidos se espacian. También se prolonga el tiempo de conducción AV y la fuerza de contracción disminuye. [[K3 s. 245]]',
    'Sin fármaco':'Cuando el prepotencial alcanza el umbral, comienza un nuevo potencial de acción. [[K3 s. 238]]'});

  VIZ.a15a_kinidin = el => graph(el,'Efecto de la quinidina sobre la fase 0 y el período refractario',['Quinidina','Sin fármaco'],(S,mode,X,Y)=>{
    const drug=mode==='Quinidina', altered=muscle.map(s=>s.slice());
    altered[2]=['C',.19,-65,.23,14,.28,20];
    altered[3]=['C',.29,20,.30,5,.33,6];
    altered[4]=['C',.40,9,.51,3,.58,-2];
    const x=X(.16),end=X(drug ? .82 : .66);
    return curve(S,X,Y,muscle,drug?'muted':'basic',2.4)+(drug?curve(S,X,Y,altered,'clin',3.2):'')+
      interval(S,x,end,Y(31),drug?'clin':'basic')+S.t(X(.51),Y(-45),'Período refractario',{a:'middle',c:'k m'})+
      line(S,X(.51),Y(-33),X(.51),Y(29),'muted',1,true);
  },{'Quinidina':'La curva gris muestra el miocito sin fármaco. Con el bloqueo de los canales de Na⁺, el ascenso de la fase 0 se enlentece y el umbral se eleva. En la descripción del libro, el período refractario se prolonga mientras se conserva la duración del potencial de acción. [[K3 s. 246]]',
    'Sin fármaco':'La entrada rápida de Na⁺ en el miocito genera el ascenso brusco de la fase 0. [[K3 s. 238]] La barra superior muestra el período refractario que se mantiene durante la meseta. [[K3 s. 238]]'});
})();
