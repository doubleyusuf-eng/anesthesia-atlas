(() => {
  'use strict';
  const path = (S, d, stroke, fill = 'none', width = 2) =>
    `<path d="${d}" fill="${S.renk(fill)}" stroke="${S.renk(stroke)}" stroke-width="${width}" stroke-linejoin="round" stroke-linecap="round"/>`;
  const dot = (S,x,y,r,color) => S.daire(x,y,r,{renk:color,dolgu:color});
  const label = (S,x,y,s,renk='ink') => S.t(x,y,s,{a:'middle',renk,c:'b'});
  const choices = (ad,...names) => ({id:'tip',ad,liste:names.map(name=>({d:name,ad:name}))});
  const scene = (el,h,cfg) => SEKIL.sahne(el,{vb:[520,h],vbDar:[360,h],...cfg});

  // A paired outline keeps the axon visible even in the gaps between myelin segments.
  function fiber(S,y,left,right,{sheaths=false,gap=false}={}) {
    let svg = path(S,`M${left} ${y-3} H${right} v6 H${left} Z`,'basic','basic-soft');
    if (sheaths) {
      const step=(right-left)/6;
      for(let i=0;i<6;i++) {
        if(gap && (i===2 || i===3)) continue;
        const x=left+i*step+2, w=step-6;
        svg+=path(S,`M${x} ${y-5} q3 -8 10 -7 h${w-16} q7 1 6 12 q0 13 -7 13 h-${w-16} q-10 0 -9 -18 Z`,'basic','basic-soft')
          +path(S,`M${x+9} ${y-9} q-5 8 -1 18`,'basic');
      }
    }
    return svg;
  }

  VIZ.ag01b_uc = el => scene(el,210,{
    baslik:'Conducción en una fibra Aδ y en una fibra C tras un pinchazo',hareket:true,sure:5,
    ciz(S,t) {
      const end=S.w-28;
      let svg=path(S,'M12 43 Q23 37 32 43 T54 43 V178 Q33 183 12 177 Z','clin','clin-soft')
        +path(S,'M27 8 l9 1 -4 35 Z','muted','paper')
        +S.t(12,202,'Piel');
      for(const [y,name,speed,myelin] of [ [83,'Aδ · primer dolor',.60,true],[151,'C · segundo dolor',.24,false] ]) {
        svg+=path(S,`M31 ${y-28} Q30 ${y-9} 59 ${y} M20 ${y-12} Q36 ${y-7} 45 ${y-3} M26 ${y+15} Q38 ${y+2} 57 ${y}`,'basic')
          +fiber(S,y,56,end,{sheaths:myelin})+S.t(70,y-21,name,{c:'b'})
          +dot(S,56+(end-56)*Math.min(1,t*speed),y,5,'accent');
      }
      return svg+S.t(end,202,'Hacia el SNC →',{a:'end',c:'m'});
    },
    metin:()=> 'El primer dolor del mismo pinchazo, agudo y bien localizado, llega por la fibra Aδ con un retraso de unos 0,1 segundos. El dolor sordo que transporta la fibra C se percibe más tarde. El movimiento es esquemático. [[K7 s. 1984–1985]]'
  });

  VIZ.ag01b_kimya = el => scene(el,205,{
    baslik:'Liberación sináptica de sustancia P en el asta dorsal',hareket:true,sure:5,
    ciz(S,t) {
      const m=S.w/2;
      let svg=path(S,`M10 65 H${m-78} C${m-42} 65 ${m-55} 33 ${m-19} 44 Q${m+7} 57 ${m-10} 109 Q${m-20} 135 ${m-49} 117 Q${m-68} 91 ${m-84} 92 H10 Z`,'basic','basic-soft')
        +path(S,`M${m+59} 35 Q${m+34} 95 ${m+57} 146 L${S.w-12} 159 V27 Z`,'clin','clin-soft');
      for(const [dx,y] of [ [-43,69],[-48,94],[-27,85] ]) {
        svg+=S.daire(m+dx,y,8,{renk:'basic',dolgu:'paper'})+dot(S,m+dx-2,y,2,'accent')+dot(S,m+dx+2,y+3,2,'accent');
      }
      svg+=path(S,`M${m+51} 79 l-12 -8 -6 5 13 13 -10 10 5 5 13 -11`,'clin','paper',3)
        +S.akis([ [m-12,90],[m+7,86],[m+38,89] ],t,{renk:'accent',n:3,r:3.6})
        +S.t(13,25,'Aferente primario',{c:'b'})+S.t(S.w-13,184,'Neurona del asta dorsal',{a:'end',c:'b'})
        +label(S,m-35,155,'Sustancia P','accent')+label(S,m+85,105,'NK-1','clin');
      return svg;
    },
    metin:()=> 'La sustancia P liberada en el extremo del aferente primario atraviesa el espacio sináptico. Al activar el receptor NK-1, facilita la transmisión en el asta dorsal. [[K7 s. 1987–1988]]'
  });

  VIZ.ag01b_cevre = el => scene(el,250,{
    baslik:'Productos de las fosfolipasas de la membrana',hareket:true,sure:4,
    secenek:choices('Fosfolipasa','PLA₂','PLC'),
    ciz(S,t,p) {
      const m=S.w/2, plc=p.tip==='PLC';
      let svg='';
      for(let x=14;x<S.w-8;x+=12) {
        const focus=Math.abs(x-m)<16, c=focus?'accent':'basic';
        for(const [y,dir] of [ [51,1],[92,-1] ]) {
          svg+=path(S,`M${x-2} ${y} l-2 ${7*dir} 3 ${10*dir} m3 0 l-2 ${-10*dir} 2 ${-7*dir}`,c,'none',1.4)
            +dot(S,x,y,4,c);
        }
      }
      svg+=label(S,m,29,plc?'PIP₂':'Fosfatidilcolina')
        +path(S,`M${m-32} 112 q4 -17 15 -14 q9 13 20 0 q16 -5 23 9 q8 18 -11 26 q-26 12 -43 -3 Z`,'clin','clin-soft')
        +label(S,m,124,p.tip,'clin');
      if(plc) {
        const dag=m-83, ip=m+78;
        // DAG remains in the bilayer while the soluble head group enters the cytosol.
        svg+=path(S,`M${dag-3} 89 l-2 -9 3 -9 M${dag+3} 89 l2 -9 -2 -9`,'accent','none',3)
          +S.ok([ [m-28,115],[dag+8,99] ],{renk:'accent'})
          +label(S,dag,128,'DAG')+S.ok([ [dag,136],[dag,167] ],{renk:'muted'})
          +label(S,dag,191,'PKC')
          +S.ok([ [m+25,135],[ip,159] ],{renk:'accent'})
          +S.akis([ [m+25,135],[ip,159] ],t,{n:2,r:3})
          +label(S,ip,182,'IP₃')+S.ok([ [ip,188],[ip,201] ],{renk:'muted'})
          +label(S,ip,225,'Se libera Ca²⁺');
      } else {
        const pts=[ [m,140],[m,166] ];
        svg+=S.ok(pts,{renk:'accent'})+S.akis(pts,t,{n:2,r:3})
          +label(S,m,188,'Ácido araquidónico');
        for(const [offset,name] of [ [-78,'COX'],[78,'Lipooxigenasa'] ]) {
          svg+=S.ok([ [m,195],[m+offset,212] ],{renk:'muted'})+label(S,m+offset,235,name);
        }
      }
      return svg;
    },
    metin:p=>p.tip==='PLC'?'La PLC escinde el PIP₂ en dos productos. El DAG, que permanece en la membrana, activa la vía de la proteína cinasa C. El IP₃ libera calcio de los depósitos intracelulares. [[K7 s. 1989]]':'La PLA₂ libera ácido araquidónico de la fosfatidilcolina de la membrana. Este ácido graso es el sustrato inicial común de las vías de la COX y de la lipooxigenasa. [[K7 s. 1989]]'
  });

  VIZ.ag01b_merkez = el => scene(el,210,{
    baslik:'Eje temporal común de la entrada C y de la descarga de la neurona WDR',hareket:true,sure:6,
    secenek:choices('Estímulo en fibra C','Estímulo repetido','Estímulo único'),
    ciz(S,t,p) {
      const x=u=>18+(S.w-36)*u, repeated=p.tip==='Estímulo repetido';
      const events=repeated?[.12,.34,.56]:[.12];
      const out=repeated?[.15,.37,.39,.59,.61,.63,.65,.69,.76,.85]:[.15];
      const trace=(y,positions,color)=>{
        const points=[ [x(0),y] ];
        for(const u of positions) points.push([x(u)-2,y],[x(u),y-24],[x(u)+2,y+4],[x(u)+4,y]);
        points.push([x(1),y]);return S.cizgi(points,{renk:color,w:2.4});
      };
      const last=x(events[events.length-1])+4;
      return S.kutu(last,95,x(1)-last,70,{r:0,dolgu:'accent-soft',renk:'none'})
        +S.t(18,26,'Entrada de fibra C',{c:'b'})+trace(73,events,'basic')
        +S.t(18,112,'Respuesta WDR',{c:'b'})+trace(154,out,'accent')
        +S.cizgi([ [last,43],[last,168] ],{kesik:true,renk:'muted'})
        +S.cizgi([ [x(t/6),44],[x(t/6),166] ],{renk:'clin',w:1})
        +S.t(x(1),192,'Tiempo →',{a:'end'});
    },
    metin:p=>p.tip==='Estímulo único'?'Compare una única entrada de fibra C con la respuesta de la neurona de segundo orden que la sigue. Los trazados son esquemáticos. [[K7 s. 1990]]':'Aunque las entradas sean iguales, la descarga de la neurona WDR se hace más frecuente. El área coloreada muestra la descarga que persiste tras la última entrada. Los trazados son esquemáticos. [[K7 s. 1990]]'
  });

  VIZ.ag01b_kronik = el => scene(el,210,{
    baslik:'Transmisión efáptica de una fibra sensitiva vecina a una fibra nociceptiva',hareket:true,sure:5,
    secenek:choices('Estado de la mielina','Pérdida de mielina','Mielina intacta'),
    ciz(S,t,p) {
      const gap=p.tip==='Pérdida de mielina', left=17,right=S.w-17,m=S.w/2;
      let svg=S.t(left,30,'Fibra táctil',{c:'b'})+fiber(S,70,left,right,{sheaths:true,gap})
        +fiber(S,142,left,right)+S.t(left,187,'Fibra nociceptiva',{c:'b'});
      const pulse=Math.min(1,t/3);
      svg+=dot(S,left+(right-left)*pulse,70,5,'accent');
      if(gap) {
        const cross=[ [m,74],[m-5,93],[m+5,103],[m-3,117],[m,138] ];
        svg+=S.ok(cross,{renk:'clin'})+S.t(m+17,108,'Transmisión efáptica',{renk:'clin'});
        if(t>=1.5) svg+=dot(S,m+(right-m)*Math.min(1,(t-1.5)/2),142,5,'clin');
      }
      return svg;
    },
    metin:p=>p.tip==='Pérdida de mielina'?'Cuando se pierde el aislamiento en la zona lesionada, un estímulo inocuo de la fibra vecina puede activar también la fibra nociceptiva. [[K7 s. 1993]]':'Con el aislamiento intacto, la entrada táctil avanza por su propia fibra. La comparación localiza el cortocircuito que puede aparecer con la pérdida de mielina. [[K7 s. 1993]]'
  });

  function clinicalImage(el,resim,baslik,giris,noktalar) {
    return SEKIL.cizim(el,{baslik,giris,gorunumler:[{
      ad:baslik,resim,en:1024,boy:683,noktalar
    }]});
  }

  VIZ.ag01b_stres = el => clinicalImage(el,'../img/agri/01b-stres.webp','Efecto del dolor de la incisión abdominal sobre la respiración',
    'Localice la incisión y la pared torácica cuyo movimiento queda limitado. [[K7 s. 1995]]',[
      {x:506,y:354,ad:'Zona de incisión abdominal',metin:'Por el dolor de la incisión, el paciente protege el tronco y limita el movimiento respiratorio. [[K7 s. 1995]]'},
      {x:621,y:281,ad:'Pared torácica',metin:'Cuando la pared torácica se mueve menos, disminuyen el volumen corriente y la capacidad residual funcional. Se favorecen la atelectasia y el cortocircuito (shunt). [[K7 s. 1995]]'}
    ]);
  VIZ.ag01b_psiko = el => clinicalImage(el,'../img/agri/01b-psiko.webp','Entrevista psicosocial en el dolor crónico',
    'Examine qué evalúan el relato del paciente, la entrevista clínica y las escalas. [[K7 s. 1996–1998]]',[
      {x:238,y:197,ad:'Relato del paciente',metin:'Además de las características del dolor, explore el malestar emocional y su repercusión en la vida diaria. [[K7 s. 1996–1998]]'},
      {x:808,y:204,ad:'Entrevista clínica',metin:'La evaluación psicosocial aclara la contribución de los factores conductuales. El MMPI ayuda a contrastar la impresión clínica sobre esa contribución. [[K7 s. 1998]]'},
      {x:685,y:296,ad:'Formulario de evaluación',metin:'El instrumento se elige según la pregunta clínica. El inventario de Beck ayuda a evaluar la depresión mayor, y herramientas como el PDI y el ODI, la pérdida de función. [[K7 s. 1998]]'}
    ]);

  const groups=[
    {name:'Sensorial',count:10,color:'basic'}, {name:'Afectivo',count:5,color:'clin'},
    {name:'Evaluativo',count:1,color:'accent'}, {name:'Otros',count:4,color:'muted'}
  ];
  VIZ.ag01b_olcum = el => scene(el,218,{
    baslik:'Los 20 grupos de palabras del cuestionario de McGill',secenek:choices('Grupo de palabras',...groups.map(g=>g.name)),
    ciz(S,t,p) {
      let svg='';
      const step=(S.w-185)/10;
      groups.forEach((g,i)=>{
        const y=34+45*i;
        svg+=S.t(12,y+4,g.name,{c:g.name===p.tip?'b':''});
        for(let j=0;j<g.count;j++) {
          const x=137+j*step;
          svg+=path(S,`M${x} ${y-11} h10 l4 4 v19 h-14 Z m10 0 v4 h4`,g.color,g.name===p.tip?g.color:'paper',1.5);
        }
        svg+=S.t(S.w-15,y+4,String(g.count),{a:'end',c:'b',renk:g.color});
      });
      return svg+S.t(12,211,'Cada hoja es un grupo de palabras',{c:'m'});
    },
    metin:p=>`De los 20 grupos del Cuestionario de dolor de McGill, la categoría «${p.tip}» incluye ${groups.find(g=>g.name===p.tip).count}. El paciente elige las palabras que mejor describen su dolor. [[K7 s. 1997]]`
  });

  VIZ.ag01b_vas = el => scene(el,192,{
    baslik:'Marca del paciente en la EVA y medición con regla',
    secenek:choices('Vista','Medir con regla','Marca del paciente'),
    param:[{id:'mesafe',ad:'Posición de la marca',min:0,max:10,adim:0.1,deger:5,birim:'cm'}],
    ciz(S,t,p) {
      const a=24,b=S.w-24,step=(b-a)/10,x=a+p.mesafe*step,read=p.tip==='Medir con regla';
      let svg=S.t(a,36,'Sin dolor',{c:'b'})+S.t(b,36,'Peor dolor',{a:'end',c:'b'})
        +path(S,`M${a} 73 v9 H${b} v-9`,'ink')
        +path(S,`M${x-4} 89 l8 -17`,'accent','none',3);
      if(!read) {
        const sign=x>S.w-65?-1:1;
        svg+=`<g transform="translate(${x} 71) scale(${sign} 1)">`
          +path(S,'M0 0 l4 -17 30 -33 8 7 -31 34 Z','ink','warn-soft')
          +path(S,'M0 0 l2 -7 4 4 Z','ink','ink')+'</g>';
        return svg;
      }
      svg+=S.kutu(a-7,101,b-a+14,48,{r:3,renk:'basic',dolgu:'basic-soft'});
      for(let i=0;i<=100;i++) {
        const tick=a+i*step/10, major=i%10===0;
        svg+=path(S,`M${tick} 102 v${major?15:i%5===0?10:5}`,'basic','none',1);
        if(major) svg+=label(S,tick,139,String(i/10),'basic');
      }
      svg+=S.cizgi([ [x,90],[x,118] ],{renk:'accent',kesik:true})
        +label(S,S.w/2,179,`${p.mesafe.toFixed(1).replace('.',',')} cm`,'accent');
      return svg;
    },
    metin:p=>p.tip==='Medir con regla'?`La distancia entre el extremo sin dolor y la marca es de ${p.mesafe.toFixed(1).replace('.',',')} cm. En la práctica real, la línea mide 10 cm. [[K7 s. 1997]]`:'El paciente marca la intensidad del dolor sobre la línea sin graduar que une los dos extremos. [[K7 s. 1997]]'
  });

  const readings={
    'Latencia':'El tiempo entre el estímulo y el inicio de la respuesta informa sobre la conducción de las fibras motoras más rápidas.',
    'Amplitud':'La amplitud medida desde la línea de base hasta el pico refleja el número de unidades motoras funcionales.',
    'Duración':'La duración de la respuesta refleja la distribución de las velocidades de conducción de las fibras.',
    'Estimulación en dos puntos':'En el registro del mismo músculo, la latencia de la estimulación proximal es mayor. La velocidad de conducción se obtiene a partir de la distancia entre los dos puntos de estimulación y la diferencia de latencia.'
  };
  VIZ.ag01b_motor = el => scene(el,285,{
    baslik:'Estimulación del nervio motor y respuesta muscular compuesta',secenek:choices('Medición',...Object.keys(readings)),
    ciz(S,t,p) {
      const w=S.w,muscle=w-75, distal=w*.44,prox=45,two=p.tip==='Estimulación en dos puntos';
      let svg=S.t(12,21,'Nervio motor',{c:'b'})+S.t(w-12,21,'Registro muscular',{a:'end',c:'b'})
        +fiber(S,66,12,muscle-16,{sheaths:true})
        +path(S,`M${muscle-26} 67 q22 -27 52 -15 q16 9 34 10 v6 q-20 1 -37 12 q-29 10 -49 -13 Z`,'clin','clin-soft');
      for(const dy of [-7,0,7]) svg+=path(S,`M${muscle-18} 67 q22 ${dy*1.8} 48 ${dy*.6}`,'clin','none',1);
      svg+=path(S,`M${muscle+1} 50 v-8 h14 v9 Z M${muscle+7} 41 Q${muscle+9} 28 ${muscle+27} 31`,'ink','paper');
      for(const [x,name,color] of [ [prox,'Proximal','clin'],[distal,'Distal','basic'] ]) {
        svg+=S.t(x,105,name,{a:'middle',renk:color});
        if(two || x===distal) svg+=path(S,`M${x-5} 35 h10 l-6 9 h6 l-11 13 3 -11 h-5 Z`,color,color);
      }
      const X=u=>17+(w-34)*u,y=185;
      const wave=(start,c,dashed)=>{
        const dx=(w-34)*.34,x=X(start),end=x+dx;
        const d=`M${X(0)} ${y} H${x} C${x+dx*.12} ${y} ${x+dx*.16} ${y-49} ${x+dx*.30} ${y-49} S${x+dx*.56} ${y+27} ${x+dx*.69} ${y+21} S${x+dx*.89} ${y} ${end} ${y} H${X(1)}`;
        return dashed?`<g stroke-dasharray="6 4">${path(S,d,c)}</g>`:path(S,d,c,'none',2.8);
      };
      svg+=wave(.26,'basic',false);
      if(two) svg+=wave(.51,'clin',true);
      svg+=S.t(X(0),144,'Estímulo',{c:'m'})+S.ok([ [X(.04),150],[X(.04),181] ],{renk:'muted'});
      if(p.tip==='Amplitud') {
        svg+=S.cizgi([ [X(.26),y],[X(.43),y] ],{kesik:true,renk:'muted'})
          +S.ok([ [X(.362),y],[X(.362),y-49] ],{renk:'accent',cift:true});
      } else {
        const start=p.tip==='Latencia'?.04:.26,end=two?.51:p.tip==='Duración'?.60:.26;
        for(const u of [start,end]) svg+=S.cizgi([ [X(u),y+1],[X(u),237] ],{kesik:true,renk:'muted'});
        svg+=S.ok([ [X(start),231],[X(end),231] ],{renk:'accent',cift:true});
      }
      return svg+S.t(15,267,two?'Δ latencia':p.tip,{renk:'accent',c:'b'})+S.t(w-15,267,'Tiempo →',{a:'end'});
    },
    metin:p=>`${readings[p.tip]} Los trazados son esquemáticos. [[K7 s. 2000]]`
  });
  VIZ.ag01b_emg = el => SEKIL.cizim(el,{
    baslik:'Sitio de registro del electrodo de aguja dentro del músculo',
    giris:'El electrodo de aguja registra la actividad eléctrica del músculo seleccionado. [[K7 s. 2000]]',
    gorunumler:[{ad:'Registro muscular',resim:'../img/agri/01b-emg.webp',en:1024,boy:683,
      noktalar:[
        {x:511,y:184,ad:'Electrodo de aguja',metin:'En el EMG con aguja, el electrodo registra los potenciales de un único músculo. [[K7 s. 2000]]'},
        {x:511,y:464,ad:'Punta intramuscular',metin:'El músculo donde se encuentra el electrodo se evalúa primero en reposo y después mientras el paciente lo mueve. [[K7 s. 2000]]'},
        {x:710,y:530,ad:'Músculo examinado',metin:'En un trastorno muscular pueden verse cambios de amplitud y de duración, así como potenciales polifásicos. [[K7 s. 2000]]'}
      ]}]
  });
})();
