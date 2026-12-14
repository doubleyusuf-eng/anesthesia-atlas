(() => {
  'use strict';
  const VIZ = window.VIZ;
  const sec = (ad, liste) => ({id:'kip', ad, liste:liste.map(d => ({d, ad:({Hava:'Air',Su:'Water'})[d]||d}))});
  const sayi = (n,hane=2) => n.toLocaleString('en-GB',{maximumFractionDigits:hane});
  const hiz = {'Average tissue':1540, Hava:330, Su:1480, 'Blood':1570, 'Bone':4000};
  const derinlik = (sure, ortam) => hiz[ortam]*sure/2000; // µs ve m/s → mm; gidiş-dönüş.
  VIZ.fk23_yanki = el => SEKIL.grafik(el,{
    baslik:'Depth versus round-trip time', vb:[640,300], vbDar:[360,275],
    secenek:sec('Medium',Object.keys(hiz)),
    x:{min:0,max:2,ad:'Round-trip time (µs)',adimlar:[0,1,2]},
    y:{min:0,max:4,ad:'Depth (mm)',adimlar:[0,2,4]},
    param:[{id:'sure',ad:'Example return time',min:0,max:2,adim:0.1,deger:2,birim:'µs'}],
    egriler:[{f:(t,p)=>derinlik(t,p.kip),renk:'accent'}],
    noktalar:p=>[{x:p.sure,y:derinlik(p.sure,p.kip)}],
    dikey:p=>[{x:p.sure}],
    okuma:p=>`<b>${({Hava:'Air',Su:'Water'})[p.kip]||p.kip}</b>: with a speed of sound of ${sayi(hiz[p.kip])} m/s, your chosen ${sayi(p.sure)} µs corresponds to a depth of ${sayi(derinlik(p.sure,p.kip),3)} mm. [[K6 s. 378]] [[K6 s. 387]]`
  });

  VIZ.fk23_prob = el => SEKIL.cizim(el,{
    baslik:'Section through a linear ultrasound probe',
    giris:'Select the row of ceramic elements first, then the surface in contact with the tissue. [[K6 s. 380]]',
    gorunumler:[{ad:'Probe head section',resim:'../img/fizik/23-prob.webp',en:1024,boy:936,kirp:[0,545,1024,391],noktalar:[
      {x:125,y:846,ad:'Ceramic element',metin:'The thickness of the thin piezoelectric slice corresponds to half a wavelength at the target resonant frequency. [[K6 s. 380]]'},
      {x:575,y:846,ad:'Linear array',metin:'Each of the transducers placed side by side can be excited and can receive echoes independently. [[K6 s. 380]]'},
      {x:742,y:886,ad:'Coating facing the tissue',metin:'A silicone rubber or similar coating improves sound transmission by providing an acoustic match with the tissue. [[K6 s. 380]]'}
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
    ...scene, vb:[520,325], vbDar:[360,325], baslik:'From electrical excitation to a steered wavefront',
    secenek:sec('Excitation timing',['Simultaneous','Short delay','Long delay']),
    ciz(S,t,p){
      const x=S.w/2, face=138, pitch=12, slope={'Simultaneous':0,'Short delay':.32,'Long delay':.58}[p.kip];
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
      return drawing+label(S,x,18,'Electrical pulses sent to the elements')+label(S,x,319,'Arcs · individual waves     Thick line · resultant wavefront');
    },metin:p=>p.kip==='Simultaneous'?'The resultant wavefront from waves emitted simultaneously is parallel to the probe face. [[K6 s. 380–381]]':'The wave from the crystal excited earlier reaches farther. As the delay between successive excitations increases, the beam deviates more from the axis. [[K6 s. 380–381]]'
  });

  // Aynı iki sınır, üç ekranın da sinyal kaynağıdır.
  const boundary=(u,t)=>.58+.1*Math.cos(2*Math.PI*t/4)+.07*Math.sin(2*Math.PI*(u-.5));
  VIZ.fk23_goruntu = el => SEKIL.sahne(el,{
    ...scene,baslik:'Three recordings of a moving tissue boundary',secenek:sec('Imaging mode',['A-mode','B-mode','M-mode']),
    ciz(S,t,p){
      const x=44,y=29,w=S.w-69,h=162, a=p.kip==='A-mode',m=p.kip==='M-mode';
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
      return s+label(S,x+w/2,222,a?'Depth →':m?'Time →':'Lateral position →')+S.t(16,112,a?'Amplitude':'Depth',{a:'middle',r:-90})+S.ok(a?[ [30,Y(1)],[30,y] ]:[ [30,y],[30,Y(1)] ],{renk:'muted',w:1});
    },metin:p=>({'A-mode':'The small peak of the stationary boundary stays in place. The strong echo of the moving boundary shifts along the depth axis. [[K6 s. 382]]','B-mode':'The position of the boundary gives its depth in the section, and the brightness gives the echo intensity. The dashed line is a single sampling line. [[K6 s. 381–382]]','M-mode':'In successive recordings of the same line, the stationary boundary leaves a straight trace and the moving boundary a wavy one. The newest recording is on the right. [[K6 s. 382]]'})[p.kip]
  });

  VIZ.fk23_doppler = el => SEKIL.sahne(el,{
    ...scene,baslik:'Doppler beam crossing two vessels',secenek:sec('Sampling',['Continuous wave','Pulsed · superficial','Pulsed · deep']),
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
      const cw=p.kip==='Continuous wave', mid=crossing(p.kip==='Pulsed · deep'?169:103);
      const lo=cw?57:mid-8,hi=cw?210:mid+8;
      return s+S.cizgi([ [beamX(lo),lo],[beamX(hi),hi] ],{renk:'accent',w:4})+path(S,`M${beamX(lo)-8} ${lo-3}l16 6 M${beamX(hi)-8} ${hi-3}l16 6`,'none','accent',2)+label(S,x,236,cw?'Whole line':'Selected volume');
    },metin:p=>p.kip==='Continuous wave'?'Flow signals from both vessels crossed by the beam appear on the same trace. [[K6 s. 383]]':`The sample gate is placed within the ${p.kip==='Pulsed · deep'?'deep vessel':'superficial vessel'}. Velocity information comes only from this volume. [[K6 s. 383]] The vessel angle in the figure is schematic. If the flow is perpendicular to the beam, the Doppler effect is lost. [[K6 s. 392]]`
  });

  VIZ.fk23_zayiflama = el => SEKIL.sahne(el,{
    ...scene,vb:[520,310],vbDar:[360,310],baslik:'Comparing two frequencies at the same depth',
    secenek:sec('Target',['Superficial','Deep']),
    ciz(S,t,p){
      const top=73, bottom=260, target=p.kip==='Deep'?227:124, span=(S.w-34)/2;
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
      return drawing+label(S,S.w/2,290,'Thick section · amplitude envelope remaining at the target');
    },metin:p=>`At the ${p.kip} target, compare the widths of the two envelopes. For the same starting amplitude, an 8 MHz wave is attenuated faster than a 2 MHz wave. The envelope is schematic. [[K6 s. 384–385]]`
  });

  const z={Hava:0.0004,'Fat':1.38,Su:1.48,'Blood':1.65,'Muscle':1.70,'Bone':7.80};
  const reflection=material=>((z[material]-z['Muscle'])/(z[material]+z['Muscle']))**2;
  VIZ.fk23_yansima = el => SEKIL.sahne(el,{
    ...scene,baslik:'How incident intensity is divided at a tissue boundary',secenek:sec('Second medium',['Bone','Muscle','Blood','Fat','Su','Hava']),
    ciz(S,t,p){
      const x=S.w*.52, left=16, right=S.w-16, y=118, r=reflection(p.kip);
      let drawing=tissue(S,left,49,x-left,121)+path(S,`M${x} 49H${right}v121H${x}Z`,'basic-soft');
      // Trabeculae, fat lobules or bubbles identify the selected far-side material.
      if(p.kip==='Muscle') drawing+=tissue(S,x,49,right-x,121);
      else for(let row=0;row<3;row++) for(let col=0;col<5;col++){
        const a=x+10+(right-x-20)*(col+.3*(row%2))/5, b=67+36*row;
        let mark='';
        if(p.kip==='Bone') mark=path(S,'M-6 -12L3 -4L0 7L12 14 M3 -4L18 -10','none','warn',3);
        if(p.kip==='Fat'||p.kip==='Hava') mark=path(S,'M-7 0Q-10 -9 0 -9Q12 -10 11 1Q9 10 0 10Q-7 9 -7 0Z','paper','basic',1.4);
        if(p.kip==='Blood') mark=path(S,'M-9 2Q-6 -6 5 -5Q14 -3 6 3Q-4 8 -9 2Z','clin','clin',1);
        drawing+=group(`translate(${a} ${b})`,faded(mark,.48));
      }
      drawing+=label(S,(left+x)/2,35,'Muscle')+label(S,(right+x)/2,35,({Hava:'Air',Su:'Water'})[p.kip]||p.kip)+path(S,`M${x} 48v123`,'none','ink',2);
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
      return drawing+S.t(left,222,'← Reflected '+sayi(r*100,3)+'\x25',{c:'b',renk:'clin'})+S.t(right,222,'Transmitted '+sayi((1-r)*100,3)+'\x25'+' →',{a:'end',c:'b',renk:'basic'});
    },metin:p=>`The impedance of muscle is 1.70 MRayl and that of the second medium is ${sayi(z[p.kip],4)} MRayl. The lower bar shows the reflected and transmitted fractions of the incident intensity. [[K6 s. 386–387]]`
  });

  VIZ.fk23_cozunurluk = el => SEKIL.sahne(el,{
    ...scene,vb:[520,290],vbDar:[360,290],baslik:'Under what condition can the echoes of two targets be separated?',
    secenek:sec('Examine',['Axial','Lateral','Near field · narrow probe','Near field · wide probe']),
    param:[{id:'f',ad:'Frequency',min:2,max:19,deger:8,adim:1,birim:'MHz'}],
    ciz(S,t,p){
      const x=S.w*.24, top=63, bottom=234, wide=p.kip==='Near field · wide probe';
      const aperture=wide?41:28, focus=82+3.4*p.f+(wide?40:0);
      const axial=p.kip==='Axial', field=wide||p.kip==='Near field · narrow probe';
      const radius=y=>y<focus?aperture-(aperture-7)*(y-top)/(focus-top):7+(y-focus)*.47;
      let d=tissue(S,9,top,S.w*.47,bottom-top)+head(S,x,top-3,aperture/48);
      const envelope=[top,focus,bottom].map(y=>[x-radius(y),y]);
      d+=S.cizgi([...envelope,...envelope.slice().reverse().map(([cx,y])=>[2*x-cx,y]),envelope[0]],{renk:'basic',dolgu:'basic-soft',w:1.8});
      const px=S.w*.55, w=S.w-px-16;
      if(field){
        d+=S.cizgi([ [x+8,focus],[px+w,focus] ],{renk:'muted',kesik:true});
        return d+S.t(px,(top+focus)/2,'Fresnel',{c:'b'})+S.t(px,(focus+bottom)/2+4,'Fraunhofer',{c:'b'})+label(S,S.w/2,272,'Dashed line · end of the near field');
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
      return d+label(S,px+w/2,104,'Echo profile')+label(S,px+w/2,222,axial?'Depth →':'Lateral position →')+label(S,S.w/2,272,axial?'Targets on the same axis':'Targets at the same depth');
    },metin:p=>p.kip==='Axial'?'Increasing the frequency shortens the two-cycle pulse, and successive echoes separate. [[K6 s. 388]]':p.kip==='Lateral'?'The narrower the beam at the depth of two side-by-side targets, the less their echo profiles overlap. [[K6 s. 388–389]]':'A wider probe or a higher frequency moves the end of the near field deeper. In the far field the beam widens. [[K6 s. 389]]'
  });

  const focalOptions=sec('Focal position',['Superficial','Deep']);
  const deep=p=>p.kip==='Deep';
  const beamText=p=>`The beam narrows at the ${deep(p)?'Deep':'Superficial'} focus. ${p.f} MHz is selected. As the frequency rises, the advancing pulse is attenuated more, and the part reflected from the boundary returns to the crystal array. [[K6 s. 380]] [[K6 s. 384–386]] [[K6 s. 388–389]]`;
  VIZ.fk23_transduser3b = el => SEKIL.uc(el,{
    baslik:'Probe section, beam focus and echo',secenek:focalOptions,
    param:[{id:'f',ad:'Probe frequency',min:2,max:19,adim:1,deger:8,birim:'MHz'}],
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
      const mark=A.etiket('Focus',[.12,.75,0]);
      A.etiket('Crystal array',[-.24,1.09,.10]);
      A.etiket('Tissue boundary',[.37,.17,.17]);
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
        const f=host.querySelector('[data-s][aria-pressed="true"]').dataset.s==='Deep'?150:100;
        const freq=Number(host.querySelector('input[data-k="f"]').value);
        const body=tissue(S,15,58,330,141)+head(S,x,55,.8)
          +path(S,`M${x-37} 59 L${x-5} ${f} L${x-22} 194 H${x+22} L${x+5} ${f} L${x+37} 59Z`,'basic-soft','basic',2)
          +faded(S.ok([ [x,192],[x,71] ],{renk:'warn',w:3}),Math.exp(-freq/20))
          +S.t(x+46,f,'Focus')+S.t(x+45,196,'Tissue boundary');
        kutu.innerHTML=`<svg viewBox="0 0 360 218" role="img" aria-label="Probe, focus and reflected pulse">${body}</svg>`;
      };
      host.addEventListener('input',draw);
      host.addEventListener('click',draw);
      draw();
    }
  });

  VIZ.fk23_kavitasyon = el => SEKIL.sahne(el,{
    ...scene,baslik:'Shock wave from a bubble in fluid to the stone surface',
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
      return s+group(`translate(${x+88} ${y})`,stone)+label(S,S.w/2,31,grow?'Low pressure · growth':collapse?'Pressure rise · collapse':'Shock wave')+label(S,x+86,228,'Stone')+label(S,x-34,228,'Fluid');
    },metin:()=> 'The bubble grows when the local pressure falls below the vapour pressure. When the pressure rises again, it collapses. A collapse near the stone can produce a shock wave that reaches the surface. [[K6 s. 390–391]]'
  });
  const heart={resim:'../img/fizik/23-kalp.webp',en:1024,boy:683};
  VIZ.fk23_kalp = el => SEKIL.cizim(el,{
    baslik:'Transthoracic and transoesophageal windows in a thorax model',
    giris:'The anterior chest wall is on the left and the spine on the right. Select a window and examine the relationship of the probe to the heart. [[K6 s. 390]]',
    gorunumler:[
      {...heart,ad:'TTE',noktalar:[
        {x:166,y:293,ad:'Probe on the chest wall',metin:'The probe head is placed against the outside of the rib cage. [[K6 s. 390]]'},
        {x:238,y:342,ad:'Rib',metin:'Bone limits the view. The approach through the chest wall is well suited to assessing anterior cardiac structures. [[K6 s. 390]]'}
      ]},
      {...heart,ad:'TOE',noktalar:[
        {x:677,y:303,ad:'Probe tip in the oesophagus',metin:'The head in the oesophagus lies immediately behind the left atrium. [[K6 s. 390]]'},
        {x:584,y:274,ad:'Left atrium',metin:'The proximity of this chamber to the probe allows detailed examination of the left atrium and its appendage. [[K6 s. 390]]'},
        {x:561,y:351,ad:'Mitral valve',metin:'The oesophageal approach offers a close window onto the mitral valve. [[K6 s. 390]]'}
      ]}
    ]
  });
})();
