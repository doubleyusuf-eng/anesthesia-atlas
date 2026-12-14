(() => {
  'use strict';
  const VIZ = window.VIZ;
  const sec = (ad, liste) => ({id:'kip', ad, liste:liste.map(d => ({d, ad:({Hava:'Aire',Su:'Agua'}[d] ?? d)}))});
  const sayi = (n,hane=2) => n.toLocaleString('es-ES',{maximumFractionDigits:hane});
  const hiz = {'Tejido medio':1540, Hava:330, Su:1480, 'Sangre':1570, 'Hueso':4000};
  const derinlik = (sure, ortam) => hiz[ortam]*sure/2000; // µs ve m/s → mm; gidiş-dönüş.
  VIZ.fk23_yanki = el => SEKIL.grafik(el,{
    baslik:'Tiempo de ida y vuelta y profundidad', vb:[640,300], vbDar:[360,275],
    secenek:sec('Medio',Object.keys(hiz)),
    x:{min:0,max:2,ad:'Tiempo de ida y vuelta (µs)',adimlar:[0,1,2]},
    y:{min:0,max:4,ad:'Profundidad (mm)',adimlar:[0,2,4]},
    param:[{id:'sure',ad:'Ejemplo de tiempo de retorno',min:0,max:2,adim:0.1,deger:2,birim:'µs'}],
    egriler:[{f:(t,p)=>derinlik(t,p.kip),renk:'accent'}],
    noktalar:p=>[{x:p.sure,y:derinlik(p.sure,p.kip)}],
    dikey:p=>[{x:p.sure}],
    okuma:p=>`Con una velocidad del sonido de ${sayi(hiz[p.kip])} m/s para <b>${({Hava:'Aire',Su:'Agua'}[p.kip] ?? p.kip)}</b>, el tiempo de ${sayi(p.sure)} µs que ha seleccionado corresponde a una profundidad de ${sayi(derinlik(p.sure,p.kip),3)} mm. [[K6 s. 378]] [[K6 s. 387]]`
  });

  VIZ.fk23_prob = el => SEKIL.cizim(el,{
    baslik:'Corte de una sonda ecográfica lineal',
    giris:'Seleccione primero la fila de elementos cerámicos y después la superficie en contacto con el tejido. [[K6 s. 380]]',
    gorunumler:[{ad:'Corte del cabezal',resim:'../img/fizik/23-prob.webp',en:1024,boy:936,kirp:[0,545,1024,391],noktalar:[
      {x:125,y:846,ad:'Elemento cerámico',metin:'El grosor de la fina lámina piezoeléctrica equivale a media longitud de onda a la frecuencia de resonancia objetivo. [[K6 s. 380]]'},
      {x:575,y:846,ad:'Matriz lineal',metin:'Cada uno de los transductores colocados lado a lado puede excitarse de forma independiente y recibir eco. [[K6 s. 380]]'},
      {x:742,y:886,ad:'Capa hacia el tejido',metin:'El recubrimiento de caucho de silicona o similar se acopla acústicamente al tejido y aumenta la transmisión del sonido. [[K6 s. 380]]'}
    ]}]
  });

  const scene = {vb:[500,240],vbDar:[360,240],hareket:true,sure:4};
  const path = (S,d,fill,stroke='none',width=1) =>
    `<path d="${d}" fill="${S.renk(fill)}" stroke="${S.renk(stroke)}" stroke-width="${width}" stroke-linejoin="round"/>`;
  const group = (transform,shape) => `<g transform="${transform}">${shape}</g>`;
  const samples = (n,fn) => Array.from({length:n},(_,i)=>fn(i/(n-1)));
  const label = (S,x,y,text) => S.t(x,y,text,{a:'middle',c:'b'});
  const faded = (shape,opacity) => `<g opacity="${opacity}">${shape}</g>`;
  function head(S,x,y,scale=1,angle=0) {
    let shape=path(S,'M-12 -49 H12 Q12 -29 26 -24 L43 -19 Q49 -17 49 -10 V-2 H-49 V-10 Q-49 -17 -43 -19 L-26 -24 Q-12 -29 -12 -49Z','chip','muted',1.5);
    for(let i=0;i<12;i++) shape+=path(S,`M${i*8-47} -13 h6 v10 h-6Z`,'warn','muted',0.6);
    shape+=path(S,'M-49 -3 Q0 -1 49 -3 L48 2 Q0 5 -48 2Z','basic','muted');
    return group(`translate(${x} ${y}) rotate(${angle}) scale(${scale})`,shape);
  }
  function tissue(S,x,y,w,h) {
    let marks='';
    for(let i=0;i<9;i++){
      const v=h*(i+.5)/9;
      marks+=path(S,`M0 ${v} q${w*.23} -7 ${w*.5} 0 t${w*.5} 0`,'none','clin',1);
    }
    return group(`translate(${x} ${y})`,path(S,`M0 0h${w}v${h}H0Z`,'clin-soft')+faded(marks,.22));
  }
  VIZ.fk23_dizi = el => SEKIL.sahne(el,{
    ...scene, vb:[520,325], vbDar:[360,325], baslik:'De la excitación eléctrica al frente de onda dirigido',
    secenek:sec('Tiempos de excitación',['Simultánea','Retardo corto','Retardo largo']),
    ciz(S,t,p){
      const x=S.w/2, face=138, pitch=12, slope={'Simultánea':0,'Retardo corto':.32,'Retardo largo':.58}[p.kip];
      const normal=Math.sqrt(1-slope*slope), distance=((t/4+.56)%1)*180-42;
      let drawing=tissue(S,10,face,S.w-20,156);
      drawing+=head(S,x,face-3,1.5);
      const envelope=[];
      for(let i=0;i<12;i++){
        const dx=(i-5.5)*pitch, cx=x+dx, delay=(dx+5.5*pitch)*slope;
        const radius=distance-delay;
        // Each channel has its own electrical trace, aligned with its ceramic element.
        const peak=34+delay*.44;
        drawing+=path(S,`M${cx} 25V${peak}h3v5h-3V${face-23}`,'none',radius>=0?'warn':'muted',1.4);
        if(radius<=0) continue;
        const arc=path(S,`M${cx-radius} ${face}a${radius} ${radius} 0 0 0 ${2*radius} 0`,'none','basic',1.4);
        drawing+=faded(arc,.44);
        envelope.push([cx+radius*slope,face+radius*normal]);
      }
      if(envelope.length>1){
        const mid=envelope[Math.floor(envelope.length/2)];
        drawing+=S.cizgi(envelope,{renk:'accent',w:3.5})+S.ok([mid,[mid[0]+19*slope,mid[1]+19*normal]],{renk:'accent'});
      }
      return drawing+label(S,x,18,'Impulsos eléctricos a los elementos')+label(S,x,319,'Arcos · ondas individuales     Línea gruesa · frente común');
    },metin:p=>p.kip==='Simultánea'?'El frente común de las ondas que parten a la vez es paralelo a la cara de la sonda. [[K6 s. 380–381]]':'La onda del cristal excitado antes llega más lejos. Cuanto mayor es el retardo entre excitaciones sucesivas, más se desvía el haz del eje. [[K6 s. 380–381]]'
  });

  // Aynı iki sınır, üç ekranın da sinyal kaynağıdır.
  const boundary=(u,t)=>.58+.1*Math.cos(2*Math.PI*t/4)+.07*Math.sin(2*Math.PI*(u-.5));
  VIZ.fk23_goruntu = el => SEKIL.sahne(el,{
    ...scene,baslik:'Tres registros de un límite tisular en movimiento',secenek:sec('Modo de imagen',['Modo A','Modo B','Modo M']),
    ciz(S,t,p){
      const x=44,y=29,w=S.w-69,h=162, a=p.kip==='Modo A',m=p.kip==='Modo M';
      const Y=v=>y+v*h, X=u=>x+u*w;
      let s=`<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="rgb(21 28 33)"/>`;
      if(a){
        const pulse=(u,c)=>Math.exp(-((u-c)**2)/.00013);
        s+=S.cizgi(samples(320,u=>[X(u),Y(.92-.33*pulse(u,.25)-.73*pulse(u,boundary(.5,t)))]),{renk:'#95e2dc',w:2.7});
      }else{
        s+=`<defs><pattern id="fk23-speckle" width="41" height="29" patternUnits="userSpaceOnUse">`;
        for(let k=0;k<54;k++){
          const v=Math.sin(k*12.73)*7843, brightness=.12+.37*(.5+.5*Math.cos(k*1.8));
          s+=`<ellipse cx="${41*(v-Math.floor(v))}" cy="${(k*17)%29}" rx="1.4" ry=".7" fill="white" opacity="${brightness}"/>`;
        }
        s+=`</pattern></defs><rect x="${x}" y="${y}" width="${w}" height="${h}" fill="url(#fk23-speckle)"/>`;
        for(let k=0;k<12;k++){
          const depth=k/13+.035;
          s+=faded(S.cizgi(samples(70,u=>[X(u),Y(depth+.012*Math.sin(u*32+k))]),{renk:'#b8c0c5',kesik:true,w:1}),.24);
        }
        for(const v of [0,1]){
          const curve=samples(130,u=>[X(u),Y(v?(m?boundary(.5,t+(u-1)*6):boundary(u,t)):.25+(m?0:.035*Math.sin((u-.5)*4)))]);
          s+=faded(S.cizgi(curve,{renk:'#e8eef0',w:v?6:3}),v?.29:.23)+S.cizgi(curve,{renk:v?'#f5f7f7':'#aab4b8',w:v?2.6:1.5});
        }
        if(!m) s+=S.cizgi([ [X(.5),y],[X(.5),Y(1)] ],{renk:'#8fd6d2',kesik:true,w:1.4});
      }
      return s+label(S,x+w/2,222,a?'Profundidad →':m?'Tiempo →':'Posición lateral →')+S.t(16,112,a?'Amplitud':'Profundidad',{a:'middle',r:-90})+S.ok(a?[ [30,Y(1)],[30,y] ]:[ [30,y],[30,Y(1)] ],{renk:'muted',w:1});
    },metin:p=>({'Modo A':'El pequeño pico del límite fijo permanece en su sitio. El eco intenso del límite en movimiento se desplaza en el eje de profundidad. [[K6 s. 382]]','Modo B':'La posición del límite da su profundidad en el corte, y el brillo, la intensidad del eco. La línea discontinua es la única línea de muestreo. [[K6 s. 381–382]]','Modo M':'En los registros sucesivos de la misma línea, el límite fijo deja un trazo recto y el límite en movimiento, un trazo ondulado. El registro más reciente está a la derecha. [[K6 s. 382]]'})[p.kip]
  });

  VIZ.fk23_doppler = el => SEKIL.sahne(el,{
    ...scene,baslik:'Haz Doppler que corta dos vasos',secenek:sec('Muestreo',['Onda continua','Pulsado · superficial','Pulsado · profundo']),
    ciz(S,t,p){
      const x=S.w/2, w=S.w-40;
      let s=tissue(S,20,57,w,155);
      for(const [i,y] of [103,169].entries()){
        let lumen=path(S,`M${-w/2} -10 Q0 -14 ${w/2} -10 V10 Q0 7 ${-w/2} 10Z`,'clin-soft','clin',3);
        lumen+=path(S,`M${-w/2} -7 Q0 -11 ${w/2} -7 M${-w/2} 7 Q0 4 ${w/2} 7`,'none','clin',.9);
        for(let j=0;j<15;j++){
          const u=(j/15+(i?-1:1)*t*(i?.14:.22)+2)%1;
          lumen+=`<ellipse cx="${(u-.5)*(w-12)}" cy="${3*Math.sin(j)}" rx="5.8" ry="3.2" fill="${S.renk('clin')}"/>`;
          lumen+=`<ellipse cx="${(u-.5)*(w-12)}" cy="${3*Math.sin(j)-.2}" rx="2.8" ry="1.1" fill="${S.renk('clin-soft')}" opacity=".65"/>`;
        }
        s+=group(`translate(${x} ${y}) rotate(-9)`,lumen);
      }
      const origin=x+47, beamX=y=>origin-.4*(y-56);
      const crossing=y=>(y-Math.tan(Math.PI/20)*(origin-x+.4*56))/(1-.4*Math.tan(Math.PI/20));
      s+=head(S,origin,52,.83,22)+S.cizgi([ [origin,56],[beamX(211),211] ],{renk:'muted',kesik:true});
      const cw=p.kip==='Onda continua', mid=crossing(p.kip==='Pulsado · profundo'?169:103);
      const lo=cw?57:mid-8,hi=cw?210:mid+8;
      return s+S.cizgi([ [beamX(lo),lo],[beamX(hi),hi] ],{renk:'accent',w:4})+path(S,`M${beamX(lo)-8} ${lo-3}l16 6 M${beamX(hi)-8} ${hi-3}l16 6`,'none','accent',2)+label(S,x,236,cw?'Haz entero':'Vol. seleccionado');
    },metin:p=>p.kip==='Onda continua'?'El flujo de los dos vasos que corta el haz entra en el mismo registro. [[K6 s. 383]]':`La puerta de muestreo se sitúa en ${p.kip==='Pulsado · profundo'?'el vaso profundo':'el vaso superficial'}. La información de velocidad procede solo de este volumen. [[K6 s. 383]] El ángulo del vaso en la figura es esquemático. Si el flujo es perpendicular al haz, el efecto Doppler desaparece. [[K6 s. 392]]`
  });

  VIZ.fk23_zayiflama = el => SEKIL.sahne(el,{
    ...scene,vb:[520,310],vbDar:[360,310],baslik:'Comparación de dos frecuencias a la misma profundidad',
    secenek:sec('Objetivo',['Superficial','Profundo']),
    ciz(S,t,p){
      const top=73, bottom=260, target=p.kip==='Profundo'?227:124, span=(S.w-34)/2;
      let drawing='';
      for(const [i,f] of [2,8].entries()){
        const left=12+i*(span+10), x=left+span/2, depth=(target-top)/(bottom-top);
        drawing+=tissue(S,left,top,span,bottom-top)+head(S,x,top-3,.73);
        const amplitude=u=>span*.36*Math.exp(-u*f/4);
        for(const sign of [-1,1]) drawing+=S.cizgi(samples(60,u=>[x+sign*amplitude(u),top+u*(bottom-top)]),{renk:'muted',kesik:true,w:1.1});
        drawing+=S.cizgi(samples(300,u=>[x+amplitude(u)*Math.sin(2*Math.PI*(u*f*1.4-t*f/4)),top+u*(bottom-top)]),{renk:'basic',w:2});
        drawing+=path(S,`M${left+4} ${target}h${span-8}`,'none','warn',1.4);
        drawing+=S.cizgi([ [x-amplitude(depth),target],[x+amplitude(depth),target] ],{renk:'warn',w:5});
        drawing+=label(S,x,22,f+' MHz');
      }
      return drawing+label(S,S.w/2,290,'Corte grueso · envolvente de amplitud que llega al objetivo');
    },metin:p=>`Compare la anchura de las dos envolventes en el objetivo ${p.kip}. Con la misma amplitud inicial, la onda de 8 MHz se atenúa más deprisa que la de 2 MHz. La envolvente es esquemática. [[K6 s. 384–385]]`
  });

  const z={Hava:0.0004,'Grasa':1.38,Su:1.48,'Sangre':1.65,'Músculo':1.70,'Hueso':7.80};
  const reflection=material=>((z[material]-z['Músculo'])/(z[material]+z['Músculo']))**2;
  VIZ.fk23_yansima = el => SEKIL.sahne(el,{
    ...scene,baslik:'Reparto de la intensidad en el límite tisular',secenek:sec('Segundo medio',['Hueso','Músculo','Sangre','Grasa','Su','Hava']),
    ciz(S,t,p){
      const x=S.w*.52, left=16, right=S.w-16, y=118, r=reflection(p.kip);
      let drawing=tissue(S,left,49,x-left,121)+path(S,`M${x} 49H${right}v121H${x}Z`,'basic-soft');
      // Trabeculae, fat lobules or bubbles identify the selected far-side material.
      if(p.kip==='Músculo') drawing+=tissue(S,x,49,right-x,121);
      else for(let row=0;row<3;row++) for(let col=0;col<5;col++){
        const a=x+10+(right-x-20)*(col+.3*(row%2))/5, b=67+36*row;
        let mark='';
        if(p.kip==='Hueso') mark=path(S,'M-6 -12L3 -4L0 7L12 14 M3 -4L18 -10','none','warn',3);
        if(p.kip==='Grasa'||p.kip==='Hava') mark=path(S,'M-7 0Q-10 -9 0 -9Q12 -10 11 1Q9 10 0 10Q-7 9 -7 0Z','paper','basic',1.4);
        if(p.kip==='Sangre') mark=path(S,'M-9 2Q-6 -6 5 -5Q14 -3 6 3Q-4 8 -9 2Z','clin','clin',1);
        drawing+=group(`translate(${a} ${b})`,faded(mark,.48));
      }
      drawing+=label(S,(left+x)/2,35,'Músculo')+label(S,(right+x)/2,35,({Hava:'Aire',Su:'Agua'}[p.kip] ?? p.kip))+path(S,`M${x} 48v123`,'none','ink',2);
      const phase=(t/4+.66)%1, u=phase<.5?phase*2:phase*2-1;
      const incident=x-(1-u)*(x-left-18);
      function fronts(cx,energy,color,dir){
        const half=29*Math.sqrt(energy);
        if(!energy) return '';
        let lines='';
        for(let i=0;i<3;i++) lines+=path(S,`M${cx-i*dir*4} ${y-half}q${dir*6} ${half} 0 ${2*half}`,'none',color,2.2);
        return lines;
      }
      drawing+=phase<.5?fronts(incident,1,'accent',1):
        fronts(x-u*(x-left-16),r,'clin',-1)+fronts(x+u*(right-x-16),1-r,'basic',1);
      const bar=right-left;
      drawing+=path(S,`M${left} 187h${bar}v9h-${bar}Z`,'basic')+path(S,`M${left} 187h${bar*r}v9h-${bar*r}Z`,'clin');
      return drawing+S.t(left,222,'← Reflejado '+sayi(r*100,3)+'\x25',{c:'b',renk:'clin'})+S.t(right,222,'Transmitido '+sayi((1-r)*100,3)+'\x25'+' →',{a:'end',c:'b',renk:'basic'});
    },metin:p=>`La impedancia del músculo es 1,70 MRayl y la del segundo medio, ${sayi(z[p.kip],4)} MRayl. La banda inferior muestra las fracciones reflejada y transmitida de la intensidad incidente. [[K6 s. 386–387]]`
  });

  VIZ.fk23_cozunurluk = el => SEKIL.sahne(el,{
    ...scene,vb:[520,290],vbDar:[360,290],baslik:'¿Cuándo se distinguen los ecos de dos objetivos?',
    secenek:sec('Examinar',['Axial','Lateral','Fresnel · sonda estrecha','Fresnel · sonda ancha']),
    param:[{id:'f',ad:'Frecuencia',min:2,max:19,deger:8,adim:1,birim:'MHz'}],
    ciz(S,t,p){
      const x=S.w*.24, top=63, bottom=234, wide=p.kip==='Fresnel · sonda ancha';
      const aperture=wide?41:28, focus=82+3.4*p.f+(wide?40:0);
      const axial=p.kip==='Axial', field=wide||p.kip==='Fresnel · sonda estrecha';
      const radius=y=>y<focus?aperture-(aperture-7)*(y-top)/(focus-top):7+(y-focus)*.47;
      let d=tissue(S,9,top,S.w*.47,bottom-top)+head(S,x,top-3,aperture/48);
      const envelope=[top,focus,bottom].map(y=>[x-radius(y),y]);
      d+=S.cizgi([...envelope,...envelope.slice().reverse().map(([cx,y])=>[2*x-cx,y]),envelope[0]],{renk:'basic',dolgu:'basic-soft',w:1.8});
      const px=S.w*.55, w=S.w-px-16;
      if(field){
        d+=S.cizgi([ [x+8,focus],[px+w,focus] ],{renk:'muted',kesik:true});
        return d+S.t(px,(top+focus)/2,'Fresnel',{c:'b'})+S.t(px,(focus+bottom)/2+4,'Fraunhofer',{c:'b'})+label(S,S.w/2,272,'Línea discontinua · fin del campo cercano');
      }
      const depth=150, targets=axial?[ [x,depth-13],[x,depth+13] ]:[ [x-10,depth],[x+10,depth] ];
      const center=top+15+((t/4+.32)%1)*(bottom-top-30), half=8+20*(19-p.f)/17;
      d+=S.cizgi(samples(80,u=>[x+7*Math.sin(4*Math.PI*u)*Math.sin(Math.PI*u),center+half*(2*u-1)]),{renk:'accent',w:2});
      for(const [cx,cy] of targets) d+=path(S,`M${cx-5} ${cy}q1 -5 7 -4l4 4q-2 5 -8 4Z`,'warn','ink',1);
      const sigma=axial?half/120:radius(depth)/120;
      const peak=(u,c)=>Math.exp(-.5*((u-c)/sigma)**2);
      const baseline=192;
      d+=S.ok([ [px,baseline],[px+w,baseline] ],{renk:'muted',w:1.4});
      d+=S.cizgi(samples(120,u=>[px+u*w,baseline-44*(peak(u,.34)+peak(u,.66))]),{renk:'accent',w:2.8});
      for(const u of [.34,.66]) d+=path(S,`M${px+u*w} ${baseline+2}v6`,'none','warn',3);
      return d+label(S,px+w/2,104,'Perfil del eco')+label(S,px+w/2,222,axial?'Profundidad →':'Posición lateral →')+label(S,S.w/2,272,axial?'Objetivos en el mismo eje':'Objetivos a igual profundidad');
    },metin:p=>p.kip==='Axial'?'Al aumentar la frecuencia, el pulso de dos ciclos se acorta y los ecos sucesivos se separan. [[K6 s. 388]]':p.kip==='Lateral'?'A medida que el haz se estrecha a la profundidad de los dos objetivos contiguos, los perfiles de eco se solapan menos. [[K6 s. 388–389]]':'Una sonda ancha o una frecuencia más alta lleva el final del campo cercano a mayor profundidad. En el campo lejano el haz se ensancha. [[K6 s. 389]]'
  });

  const focalOptions=sec('Posición focal',['Superficial','Profundo']);
  const deep=p=>p.kip==='Profundo';
  const beamText=p=>`En el foco ${deep(p)?'Profundo':'Superficial'} el haz se estrecha. Frecuencia seleccionada: ${p.f} MHz. Al aumentar la frecuencia, el pulso que avanza se atenúa más, y la parte reflejada en el límite vuelve a la matriz de cristales. [[K6 s. 380]] [[K6 s. 384–386]] [[K6 s. 388–389]]`;
  VIZ.fk23_transduser3b = el => SEKIL.uc(el,{
    baslik:'Corte de la sonda, foco del haz y eco',secenek:focalOptions,
    param:[{id:'f',ad:'Frec. de la sonda',min:2,max:19,adim:1,deger:8,birim:'MHz'}],
    gorus:{target:[0,.82,0],dist:3.55,theta:.35,phi:1.37,fov:32,fitAspect:1.15,groundR:1.0},
    kur(K,G,A){
      const {THREE:T,put,std}=K;
      const mesh=(geo,mat,x,y,z)=>put(G,new T.Mesh(geo,mat),x,y,z);
      const block=(w,h,d,mat,x,y,z)=>mesh(new T.BoxGeometry(w,h,d),mat,x,y,z);
      const tint=(color,opacity)=>new T.MeshBasicMaterial({color,transparent:true,opacity,depthWrite:false,side:T.DoubleSide});
      const casing=new T.Shape();
      casing.moveTo(-.31,0);casing.lineTo(.31,0);casing.quadraticCurveTo(.33,.1,.23,.15);
      casing.quadraticCurveTo(.11,.21,.105,.41);casing.lineTo(-.105,.41);
      casing.quadraticCurveTo(-.11,.21,-.23,.15);casing.quadraticCurveTo(-.33,.1,-.31,0);
      mesh(new T.ExtrudeGeometry(casing,{depth:.14,bevelSize:.015,bevelThickness:.012,bevelSegments:3,steps:1}),std(0xdbdfde,.42),0,1.13,-.07);
      block(.17,.065,.12,std(0x77858b,.6),0,1.57,0);
      const wire=new T.CatmullRomCurve3([new T.Vector3(0,1.59,0),new T.Vector3(.025,1.65,0),new T.Vector3(.14,1.69,0)]);
      mesh(new T.TubeGeometry(wire,18,.031,10,false),std(0x667782,.65),0,0,0);
      const gold=std(0xe6a242,.42);
      for(let i=0;i<16;i++) block(.034,.055,.165,gold,(i-7.5)*.039,1.089,0);
      block(.65,.02,.17,std(0x529da7,.37),0,1.052,0);
      block(1.05,.89,.52,tint(0xe6ad97,.10),0,.595,0);
      block(1.05,.14,.52,tint(0xbe9284,.28),0,.08,0);
      block(1.05,.016,.52,tint(0xd9a28d,.7),0,.15,0);
      const beamMat=tint(0x1688b8,.38);
      const segment=(top,bottom)=>mesh(new T.CylinderGeometry(top,bottom,1,48,1,true),beamMat,0,0,0);
      const above=segment(.31,.055), below=segment(.055,.18);
      const rings=[0,1,2].map(()=>mesh(new T.TorusGeometry(1,.056,8,48),tint(0x007bb5,.93),0,0,0));
      const echo=mesh(new T.TorusGeometry(1,.095,8,48),tint(0xe77f25,.95),0,0,0);
      const through=mesh(new T.TorusGeometry(1,.075,8,48),tint(0x007bb5,.85),0,0,0);
      through.rotation.x=Math.PI/2;
      const mark=A.etiket('Foco',[.12,.75,0]);
      A.etiket('Matriz de cristales',[-.24,1.09,.10]);
      A.etiket('Límite tisular',[.37,.17,.17]);
      const top=1.043,end=.157;
      function placeRing(obj,y,f){
        const r=y>f?.055+(.31-.055)*(y-f)/(top-f):.055+(.18-.055)*(f-y)/(f-end);
        obj.position.y=y;obj.rotation.x=Math.PI/2;obj.scale.set(r,r*.42,r);
      }
      return {upd(dt,t,p){
        const f=deep(p)?.47:.77;
        for(const [obj,hi,lo] of [ [above,top,f],[below,f,end] ]){
          obj.position.y=(hi+lo)/2;obj.scale.set(1,hi-lo,.42);
        }
        mark.pos.y=f;
        const phase=(t*.34+.2)%1;
        rings.forEach((ring,i)=>{
          const u=phase*2-i*.035;
          ring.visible=u>=0&&u<=1;
          if(ring.visible){placeRing(ring,top-(top-end)*u,f);ring.material.opacity=.98*Math.exp(-u*(.35+p.f/13));}
        });
        const travel=(phase-.5)*2*(top-end);
        through.visible=travel>=0&&travel<.14;
        if(through.visible){
          through.position.y=end-travel;
          through.scale.set(.18+travel*.2,.076+travel*.08,.18);
          through.material.opacity=.85*Math.exp(-(1+travel)*(.35+p.f/13));
        }
        echo.visible=phase>=.5;
        if(echo.visible){const u=phase*2-1;placeRing(echo,end+(top-end)*u,f);echo.material.opacity=.88*Math.exp(-(1+u)*(.35+p.f/13));}
      }};
    },metin:beamText,
    yedek(kutu){
      // Aynı denetimleri kullanarak WebGL olmadan bir kesit çiz.
      const host=kutu.closest('.sk-uc');
      const oynat=host.querySelector('.sk-oyn');
      if(oynat) oynat.hidden=true;
      const draw=()=>{
        const S=SEKIL.yardim(true), x=145;
        const f=host.querySelector('[data-s][aria-pressed="true"]').dataset.s==='Profundo'?150:100;
        const freq=Number(host.querySelector('input[data-k="f"]').value);
        const body=tissue(S,15,58,330,141)+head(S,x,55,.8)
          +path(S,`M${x-37} 59 L${x-5} ${f} L${x-22} 194 H${x+22} L${x+5} ${f} L${x+37} 59Z`,'basic-soft','basic',2)
          +faded(S.ok([ [x,192],[x,71] ],{renk:'warn',w:3}),Math.exp(-freq/20))
          +S.t(x+46,f,'Foco')+S.t(x+45,196,'Límite tisular');
        kutu.innerHTML=`<svg viewBox="0 0 360 218" role="img" aria-label="Sonda, foco y pulso reflejado">${body}</svg>`;
      };
      host.addEventListener('input',draw);
      host.addEventListener('click',draw);
      draw();
    }
  });

  VIZ.fk23_kavitasyon = el => SEKIL.sahne(el,{
    ...scene,baslik:'Onda de choque desde la burbuja en el líquido hasta la superficie del cálculo',
    ciz(S,t){
      const u=(t/4+.16)%1, x=S.w*.48, y=124;
      const grow=u<.58,collapse=u>=.58&&u<.68;
      const r=grow?3+28*u/.58:collapse?31*(.68-u)/.1:0;
      let s=path(S,`M15 48H${S.w-15}v155H15Z`,'basic-soft');
      for(let i=0;i<8;i++)s+=faded(path(S,`M16 ${65+i*17}q35 -6 71 0t71 0t71 0t71 0`,'none','basic'),.20);
      if(r>0) s+=group(`translate(${x} ${y}) scale(${r/30})`,path(S,'M-30 0C-31 -17 -17 -32 1 -30C19 -31 31 -15 30 1C30 19 17 31 -1 30C-18 30 -29 17 -30 0Z','paper','basic',2)+path(S,'M-21 -5Q-18 -20 -3 -22','none','basic',3));
      if(!grow&&!collapse){
        const front=(u-.68)/.32*100;
        for(const offset of [0,7,14]) if(front>offset)s+=faded(path(S,`M${x} ${y-front+offset}a${front-offset} ${front-offset} 0 0 1 0 ${2*(front-offset)}`,'none','accent',2),.84);
      }
      let grain='';
      for(let i=0;i<62;i++){
        const a=i*2.4, radius=Math.sqrt((i+.5)/62);
        const dx=6+31*radius*Math.cos(a),dy=46*radius*Math.sin(a);
        grain+=path(S,`M${dx} ${dy}l2 -1.3l2 .8`,'none','warn',1);
      }
      const stone=path(S,'M-18 -51Q2 -69 24 -53L42 -37L48 -12L41 16L44 37L20 58L-6 55L-27 38L-34 15L-29 0L-35 -19Z','warn-soft','warn',2.8)
        +path(S,'M-18 -51L-6 -25L17 -12L24 -53 M-29 0L-6 -25 M17 -12L6 15L20 58 M6 15L-27 38 M6 15L41 16','none','warn',1.4)+faded(grain,.45);
      return s+group(`translate(${x+88} ${y})`,stone)+label(S,S.w/2,31,grow?'Presión baja · crecimiento':collapse?'Aumento de presión · colapso':'Onda de choque')+label(S,x+86,228,'Cálculo')+label(S,x-34,228,'Líquido');
    },metin:()=> 'Cuando la presión local cae por debajo de la presión de vapor, la burbuja crece. Cuando la presión vuelve a subir, colapsa. El colapso cerca del cálculo puede producir una onda de choque que alcanza la superficie. [[K6 s. 390–391]]'
  });
  const heart={resim:'../img/fizik/23-kalp.webp',en:1024,boy:683};
  VIZ.fk23_kalp = el => SEKIL.cizim(el,{
    baslik:'Ventanas transtorácica y transesofágica en un modelo de tórax',
    giris:'La pared torácica anterior está a la izquierda y la columna a la derecha. Seleccione la ventana y examine la relación de la sonda con el corazón. [[K6 s. 390]]',
    gorunumler:[
      {...heart,ad:'ETT',noktalar:[
        {x:166,y:293,ad:'Sonda en la pared torácica',metin:'El cabezal externo se coloca en la cara externa de la caja torácica. [[K6 s. 390]]'},
        {x:238,y:342,ad:'Costilla',metin:'El hueso limita la visión. El abordaje por la pared torácica es adecuado para valorar las estructuras cardiacas anteriores. [[K6 s. 390]]'}
      ]},
      {...heart,ad:'ETE',noktalar:[
        {x:677,y:303,ad:'Punta de sonda en esófago',metin:'El cabezal situado en el esófago queda justo detrás de la aurícula izquierda. [[K6 s. 390]]'},
        {x:584,y:274,ad:'Aurícula izquierda',metin:'La proximidad de esta cavidad a la sonda permite examinar con detalle la aurícula izquierda y su orejuela. [[K6 s. 390]]'},
        {x:561,y:351,ad:'Válvula mitral',metin:'El abordaje desde el esófago ofrece una ventana próxima a la válvula mitral. [[K6 s. 390]]'}
      ]}
    ]
  });
})();
