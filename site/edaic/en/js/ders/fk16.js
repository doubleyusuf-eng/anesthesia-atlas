(function () {
  'use strict';
  const VIZ = window.VIZ;
  const grafik = { vb: [640, 278], vbDar: [360, 252] };
  const sayi = n => n.toLocaleString('en-GB', { maximumFractionDigits: 2 });
  const oran = (id, ad, min, max, deger) => ({id, ad, min, max, deger, adim: 0.1});
  const eksen = (ad, min, max, adimlar = []) => ({ad, min, max, adimlar});

  VIZ.fk16_depo = el => SEKIL.grafik(el, {
    ...grafik, baslik: 'Relative flow and exponential washout in a fully mixed reservoir',
    x: eksen('Relative time', 0, 5), y: eksen('C / C₀', 0, 1, [0, 0.5, 1]),
    param: [oran('q','Relative flow',0.5,2,1)],
    egriler: [{f: (t,p) => Math.exp(-p.q*t)}],
    okuma: p => 'With initial concentration and reservoir volume held constant, relative flow ' + sayi(p.q)
      + ' gives a total washout area equal to ' + sayi(1/p.q) + ' times the initial area. [[K6 s. 276–277]]'
  });

  // Geliş gecikmesi ve yuvarlak tepe nitel, tepe sonrasındaki iniş üsteldir.
  function gecis(t) {
    if (t <= 0) return 0;
    if (t < 1) return Math.sin(Math.PI*t/2) ** 2;
    return Math.exp(-(t-1));
  }
  VIZ.fk16_gecis = el => SEKIL.grafik(el, {
    ...grafik, baslik:'Measured arterial curve and first-pass area',
    x: eksen('Time after injection',0,8), y: eksen('Dye concentration',0,1.12),
    secenek:{id:'kip',ad:'Curve',liste:[{d:'kayit',ad:'Arterial record'},{d:'alan',ad:'First-pass area'}]},
    egriler:[
      {f:t=>gecis(t-1)+0.38*gecis(t-4.2), renk:'muted'},
      {f:t=>gecis(t-1), renk:'accent', kesik:true, goster:p=>p.kip==='alan'}
    ],
    ek:(S,p,X,Y)=>{
      let s=S.t(X(0)+4,Y(1.01),'t₀')+S.t(X(1),Y(1.01),'t₁');
      if (p.kip==='alan') {
        const alan=Array.from({length:141},(_,i)=>{const t=1+i/20;return [X(t),Y(gecis(t-1))];});
        s+=S.cizgi([...alan,[X(8),Y(0)],[X(1),Y(0)]],{dolgu:'accent',renk:'none',soluk:true});
      }
      return s;
    },
    okuma:p=>p.kip==='alan'?'The shaded area belongs to the first pass; the dashed line continues the exponential decline beneath the second rise. [[K6 s. 279–280]]':'There is a transit delay between injection at t₀ and first detection at t₁. [[K6 s. 278]] The second rise comes from recirculating dye. [[K6 s. 278–279]]'
  });

  const nokta=(x,y,ad,metin)=>({x,y,ad,metin});
  const kateter={resim:'../img/fizik/16-kateter.webp',en:1024,boy:342};
  VIZ.fk16_kateter = el => SEKIL.cizim(el, {
    baslik:'Swan–Ganz catheter',giris:'Work from the proximal connections towards the distal tip. [[K6 s. 281]]',
    gorunumler:[
      {...kateter,ad:'Whole catheter',noktalar:[
        nokta(47,122,'Lumen connections','Drugs can be given, blood sampled and the balloon inflated through the proximal connections. [[K6 s. 281]]'),
        nokta(49,224,'Electrical connection','The thermistor signal is carried through a separate electrical connection. [[K6 s. 281]]'),
        nokta(574,159,'Injection port','The cold bolus is injected 20–30 cm proximal to the distal thermistor. [[K6 s. 281]]')
      ]},
      {...kateter,ad:'Distal tip',kirp:[840,95,184,130],noktalar:[
        nokta(897,159,'Thermistor','It records the fall in blood temperature just behind the balloon. [[K6 s. 281]]'),
        nokta(950,159,'Balloon','When the balloon is inflated with air, blood flow carries the catheter tip into the pulmonary artery. [[K6 s. 281]]'),
        nokta(1009,159,'Distal opening','The distal lumen can be connected to a pressure transducer to measure intravascular pressure. [[K6 s. 281]]')
      ]}
    ]
  });
  VIZ.fk16_soguma = el => SEKIL.grafik(el, {
    ...grafik, baslik:'Thermistor record after a cold bolus',
    x:eksen('Time after bolus',0,8), y:eksen('ΔT (°C)',-2,0.18,[-2,-1,0]),
    param:[{id:'dus',ad:'Maximum fall',min:1,max:2,adim:0.1,deger:1,birim:'°C'}],
    egriler:[{f:(t,p)=>-p.dus*gecis(t-0.7)}],
    okuma:p=>'In the selected record, temperature falls '+sayi(p.dus)+' °C below baseline and then returns towards it. [[K6 s. 281–282]]'
  });

  // Bütün izler kendi göreli zaman ve genlik eksenlerinde çizilir.
  function iz(S, sol, sag, taban, genlik, deger, renk) {
    const pts = Array.from({length:201}, (_, i) => {
      const u = i / 200;
      return [S.lerp(sol, sag, u), taban - genlik * deger(u)];
    });
    return S.cizgi([ [sol,taban-genlik-3],[sol,taban],[sag,taban] ], {renk:'line',w:1})
      + S.cizgi(pts, {renk, w:2.6});
  }

  function eritrosit(x,y,aci=0) {
    return `<g transform="translate(${x} ${y}) rotate(${aci})" fill="var(--c-clin)">
      <ellipse rx="6" ry="3.6"/><ellipse rx="2.8" ry="1.3" fill="var(--c-clin-soft)"/></g>`;
  }
  function damar(S,y,h,t) {
    const w = S.w;
    let s = `<path d="M8 ${y} Q${w/2} ${y+4} ${w-8} ${y} v${h} Q${w/2} ${y+h+4} 8 ${y+h}Z" fill="var(--c-clin-soft)"/>`;
    for (const dy of [0,h]) {
      s += `<path d="M8 ${y+dy} Q${w/2} ${y+dy+4} ${w-8} ${y+dy}" fill="none" stroke="var(--c-clin)" stroke-width="4"/>`;
    }
    for (let i=0;i<14;i++) {
      const x = 17 + ((t*23 + i*71) % (w-34));
      s += eritrosit(x,y+10+(i*17)%(h-19),i%3*12-10);
    }
    return s;
  }

  const darbeler = [ [0.08,0.16],[0.25,0.42],[0.59,0.65],[0.72,0.82] ];
  const isinma = u => u <= 0 ? 0 : 1-Math.exp(-20*u);
  const yanit = u => darbeler.reduce((top,[bas,son]) =>
    top+isinma(u-bas-0.035)-isinma(u-son-0.035),0);

  VIZ.fk16_isitma = el => SEKIL.sahne(el,{
    baslik:'Heating and thermal washout between two thermistors', vb:[640,326], vbDar:[360,326],
    hareket:true, sure:10,
    secenek:{id:'iz',ad:'Monitor',liste:[{d:'kayit',ad:'Command and response'},{d:'es',ad:'Equivalent washout'}]},
    ciz:(S,t,p)=>{
      const w=S.w, orta=w/2, u=t/10;
      const acik=darbeler.some(([a,b])=>u>=a && u<b);
      let s=damar(S,48,66,t)
        +S.t(w*.2,29,'Thermistor',{a:'middle',c:'b k'})+S.t(orta,29,'Filament',{a:'middle',c:'b k'})
        +S.t(w*.8,29,'Thermistor',{a:'middle',c:'b k'});
      for (const x of [w*.2,w*.8]) {
        s+=S.cizgi([ [x,34],[x,70] ],{renk:'muted',w:1});
      }
      s+=`<path d="M8 73 H${w-25} q18 0 16 8 q-1 5 -15 5 H8" fill="var(--paper)" stroke="var(--muted)" stroke-width="2"/>`;
      for (const x of [w*.2,w*.8]) s+=S.kutu(x-4,72,8,15,{r:2,dolgu:'basic',renk:'ink',w:1});
      for(let i=-4;i<=4;i++) {
        const x=orta+5*i;
        s+=`<path d="M${x-3} 72 q7 4 3 15" fill="none" stroke="${S.renk(acik?'warn':'muted')}" stroke-width="3"/>`;
      }
      s+=S.ok([ [w-85,131],[w-16,131] ],{renk:'clin'})
        +S.t(w-91,135,'Blood flow',{a:'end',c:'k'});
      const x0=20,x1=w-20;
      if(p.iz==='es') {
        return s + S.t(x0,172,'Equivalent response from cross-correlation',{c:'b k'})
          +iz(S,x0,x1,286,94,v=>gecis(8*v),'accent')+S.t(x1,311,'Time',{a:'end',c:'k'});
      }
      s+=S.t(x0,163,'Heating command',{c:'b k'});
      const komut=[ [x0,208] ];
      for(const [a,b] of darbeler) {
        const xa=S.lerp(x0,x1,a), xb=S.lerp(x0,x1,b);
        komut.push([xa,208],[xa,181],[xb,181],[xb,208]);
      }
      komut.push([x1,208]);
      const x=S.lerp(x0,x1,u);
      return s+S.cizgi(komut,{renk:'basic'})+S.t(x0,237,'Distal temperature rise',{c:'b k'})
        +iz(S,x0,x1,290,44,yanit,'accent')
        +S.cizgi([ [x,175],[x,212] ],{renk:'muted',kesik:true,w:1})
        +S.cizgi([ [x,243],[x,293] ],{renk:'muted',kesik:true,w:1})
        +S.daire(x,290-44*yanit(u),3.6,{dolgu:'accent',renk:'paper'})
        +S.t(x1,313,'Common time axis',{c:'k',a:'end'});
    },
    metin:p=>p.iz==='kayit'?'When the filament is switched on, the blood is warmed. The rise at the distal thermistor follows the command after a delay and fades when the filament is switched off. [[K6 s. 283]]':
      'The monitor combines the command sequence with the measured temperature rise by cross-correlation. It calculates cardiac output from a single equivalent washout curve. [[K6 s. 283]]'
  });

  VIZ.fk16_lityum = el => SEKIL.sahne(el,{
    baslik:'Lithium and pressure records from the radial artery line',vb:[640,265],vbDar:[360,265],
    hareket:true,sure:8,
    secenek:{id:'kip',ad:'Record',liste:[{d:'li',ad:'After bolus'},{d:'p',ad:'Between boluses'}]},
    ciz:(S,t,p)=>{
      const w=S.w, li=p.kip==='li', x=w*.46;
      let s=damar(S,69,41,t)+S.t(16,137,'Radial artery',{c:'k'});
      // Örnekleme kanülü ve lityum elektrodunun içinden geçen kesintisiz hat.
      const hat=[ [x-48,89],[x,47],[w-16,47] ];
      s+=S.cizgi(hat,{renk:'muted',w:11})+S.cizgi(hat,{renk:'paper',w:8})
        +S.cizgi(hat,{renk:'clin',w:3});
      if(li) s+=S.akis(hat,t,{n:4,r:3,renk:'accent',hiz:.18});
      const sensor=w*.74;
      s+=S.kutu(sensor-14,34,28,25,{r:5,renk:'muted',dolgu:'paper'})
        +S.cizgi([ [sensor-14,47],[sensor+14,47] ],{renk:'clin',w:4})
        +S.cizgi([ [sensor,34],[sensor,45] ],{renk:'basic',w:6})
        +S.t(sensor,23,'Li⁺ sensor',{c:'b k',a:'middle'});
      const dalga=u=>{
        const v=(u*4)%1;
        return 0.14+0.82*(1-Math.exp(-40*v))*Math.exp(-3.6*v)
          +0.12*Math.exp(-(((v-.41)/.06)**2));
      };
      return s+S.t(16,164,li?'Arterial lithium concentration':'Arterial pressure',{c:'b k'})
        +iz(S,17,w-17,230,56,li?v=>gecis(8*v-.7):dalga,li?'accent':'clin')
        +S.t(w-17,255,'Time',{c:'k',a:'end'});
    },
    metin:p=>p.kip==='li'?'After a venous bolus, blood drawn from the arterial line passes through the sensor. The cardiac output calculated from the first-pass curve is used for calibration. [[K6 s. 283]]':
      'Between two boluses, cardiac output is calculated continuously from the arterial pressure waveform. Lithium dilution provides recalibration every few hours. [[K6 s. 283]]'
  });

  const prob={resim:'../img/fizik/16-prob.webp',en:1024,boy:342};
  VIZ.fk16_prob = el => SEKIL.cizim(el,{
    baslik:'Continuous-wave pencil Doppler probe',giris:'Move from the monitor to the crystals at the probe tip. [[K6 s. 284–285]]',
    gorunumler:[
      {...prob,ad:'System',noktalar:[
        nokta(106,194,'Loudspeaker','The difference between transmitted and reflected frequencies is heard as sound from the loudspeaker. [[K6 s. 285]]'),
        nokta(591,171,'Pencil probe','The probe is angled on the skin, with impedance-matching gel applied in between. [[K6 s. 284]]')
      ]},
      {...prob,ad:'Probe tip',kirp:[755,80,269,180],noktalar:[
        nokta(976,142,'Transmitting crystal','The low-impedance transmitting crystal at the probe tip emits continuous ultrasound. [[K6 s. 284]]'),
        nokta(977,195,'Receiving crystal','The receiver in the same tip detects sound reflected from moving cells. [[K6 s. 284]]')
      ]}
    ]
  });
  VIZ.fk16_aci = el => SEKIL.sahne(el,{
    baslik:'Beam reaching the red cell and the component of flow along the beam direction',vb:[640,270],vbDar:[360,270],
    hareket:true,
    param:[{id:'aci',ad:'Beam–flow angle',min:0,max:90,adim:1,deger:45,birim:'°'}],
    ciz:(S,t,p)=>{
      const w=S.w, x=w*.57, y=135, a=p.aci*Math.PI/180, oran=Math.cos(a);
      let s=damar(S,106,59,t)+S.t(14,23,'Incident sound beam',{c:'b k',renk:'basic'})
        +S.ok([ [x+14,y],[w-20,y] ],{renk:'clin',w:3})
        +S.t(w-15,191,'Flow direction',{a:'end',c:'k'});
      // Hücre merkezli ayrıntı: gelen demetin doğrultusu döner, damar sabit kalır.
      s+=`<g transform="translate(${x} ${y}) rotate(${p.aci})">
        <path d="M-111 -17 L0 -4 V4 L-111 17Z" fill="var(--c-basic-soft)" stroke="var(--c-basic)" stroke-width="1"/>
        ${S.ok([ [-109,0],[-7,0] ],{renk:'basic'})}`;
      for(let i=0;i<5;i++) {
        const d=17+(i*18+92-(t*19)%90)%90, h=4+d*.1;
        s+=`<path d="M${-d} ${-h} q4 ${h} 0 ${2*h}" fill="none" stroke="var(--c-basic)" stroke-width="1.6"/>`;
      }
      s+='</g>'+S.cizgi([ [x-87,y],[x-4,y] ],{renk:'muted',kesik:true,w:1});
      const r=36;
      s+=`<path d="M${x-r} ${y} A${r} ${r} 0 0 1 ${x-r*oran} ${y-r*Math.sin(a)}" fill="none" stroke="var(--accent)" stroke-width="2.5"/>`
        +eritrosit(x,y,-14)+S.t(x+12,y-16,p.aci+'°',{c:'b k',renk:'accent'});
      const sol=16,sag=w-18;
      return s+S.t(sol,220,'Relative frequency shift',{c:'b k'})
        +S.t(sag,220,sayi(oran),{c:'b',a:'end',renk:'accent'})
        +S.kutu(sol,232,sag-sol,9,{r:4,dolgu:'chip',renk:'line'})
        +(oran>1e-8?S.kutu(sol,232,(sag-sol)*oran,9,{r:4,dolgu:'accent',renk:'accent'}):'')
        +S.t(sol,262,'0',{c:'k'})+S.t(sag,262,'1',{a:'end',c:'k'});
    },
    metin:p=>'At constant blood velocity, the shift at an angle of '+p.aci+'° is '
      +sayi(Math.cos(p.aci*Math.PI/180))+' times the shift measured with the beam parallel to the flow. [[K6 s. 284]]'
  });

  VIZ.fk16_derinlik = el => SEKIL.sahne(el,{
    baslik:'Pulse from the oesophageal probe to the descending aorta and the return of the selected echo',vb:[640,337],vbDar:[360,337],
    hareket:true,sure:6,
    param:[oran('derin','Relative depth within the vessel',0,1,0.5)],
    ciz:(S,t,p)=>{
      const w=S.w, prob=w*.22, yakin=w*.51, uzak=w*.83;
      const y0=97, egim=Math.min(.45,105/(uzak-prob)), Y=x=>y0+(x-prob)*egim;
      const hedef=S.lerp(yakin,uzak,p.derin), hedefY=Y(hedef);
      const gelis=(hedef-prob)/(uzak-prob);
      const gecen=t/6*2.4;
      const ilerleme=gecen<=gelis?gecen:2*gelis-gecen;
      let s=S.t(prob,24,'Oesophagus',{a:'middle',c:'b k'})
        +S.t((yakin+uzak)/2,24,'Descending aorta',{a:'middle',c:'b k'});
      // Yan yana uzanan organların boyuna kesiti. Prob, özofagus lümeninde kalır.
      s+=`<path d="M${prob-22} 35 q-8 46 -3 96 t-2 96 h52 q6 -55 0 -98 t0 -94Z"
          fill="var(--c-basic-soft)" stroke="var(--c-basic)" stroke-width="2"/>
        <path d="M${yakin} 35 V228 H${uzak} V35" fill="var(--c-clin-soft)"/>
        <path d="M${yakin} 35 V228 M${uzak} 35 V228" fill="none" stroke="var(--c-clin)" stroke-width="5"/>
        <path d="M${prob-8} 35 v51 q-3 8 -2 17 q1 12 11 11 q12 -1 11 -13 l-5 -17 V35" fill="var(--paper)" stroke="var(--muted)" stroke-width="2"/>
        <path d="M${prob+1} 94 l8 -3 l4 14 l-8 3Z" fill="var(--c-basic)"/>`;
      for(let i=0;i<10;i++) {
        const x=yakin+10+(i*23)%(uzak-yakin-20);
        s+=eritrosit(x,45+((t*16+i*41)%174),64+i%3*9);
      }
      s+=S.ok([ [uzak+16,68],[uzak+16,121] ],{renk:'clin'})
        +S.cizgi([ [prob+7,Y(prob+7)],[uzak+5,Y(uzak+5)] ],{renk:'basic',kesik:true,w:1.8});
      // Yankı kapısı ışın eksenine diktir. Ses paketi aynı yoldan geri döner.
      s+=`<g transform="translate(${hedef} ${hedefY}) rotate(${Math.atan(egim)*180/Math.PI})">
        <path d="M-4 -8 v16 M4 -8 v16" fill="none" stroke="var(--accent)" stroke-width="2.8"/></g>`;
      if(ilerleme>=0) {
        const x=prob+(uzak-prob)*ilerleme;
        s+=`<g transform="translate(${x} ${Y(x)}) rotate(${Math.atan(egim)*180/Math.PI})">
          <path d="M-5 -6 q3 6 0 12 M0 -7 q3 7 0 14 M5 -6 q3 6 0 12" fill="none" stroke="${S.renk(gecen<=gelis?'basic':'accent')}" stroke-width="2.5"/></g>`;
      }
      const sol=22,sag=w-22, kap=sol+(sag-sol)*gelis;
      s+=S.t(sol,253,'Transmission',{c:'k'})+S.t(sag,253,'Echo gate',{a:'end',c:'b k',renk:'accent'})
        +S.ok([ [sol,297],[sag+5,297] ],{renk:'muted',w:1.4})
        +S.cizgi([ [sol,296],[sol+3,267],[sol+6,296] ],{renk:'basic'})
        +S.kutu(kap-6,264,12,34,{renk:'accent',dolgu:'accent-soft',r:1})
        +S.cizgi([ [kap-4,296],[kap,274],[kap+4,296] ],{renk:'accent'})
        +S.t((sol+sag)/2,326,'Round-trip time',{a:'middle',c:'k'});
      return s;
    },
    metin:p=>p.derin===0?'The gate is set to the echo from the near wall. Echoes from within the vessel arrive later. [[K6 s. 286]]':
      p.derin===1?'A pulse travelling to the far wall covers a longer path. The echo from the opposite wall is selected later. [[K6 s. 286]]':
      'The same probe transmits the pulse and receives the echo. The gate delay determines the depth within the aorta at which cell velocity is sampled. [[K6 s. 286]]'
  });

  VIZ.fk16_lazer = el => SEKIL.cizim(el,{
    baslik:'Optical-fibre surface probe',giris:'Follow the light as it travels into the tissue and returns after scattering. [[K6 s. 287]]',
    gorunumler:[{ad:'Tissue contact',resim:'../img/fizik/16-lazer.webp',en:1024,boy:1024,noktalar:[
      nokta(469,332,'Fibre transmitting light','Laser light is sent into the tissue through an optical fibre. [[K6 s. 287]]'),
      nokta(555,553,'Fibre collecting light','Light scattered from the tissue is carried back through an optical fibre. [[K6 s. 287]]'),
      nokta(445,914,'Capillary red cell','Visible light scattered by a moving red cell undergoes a frequency shift. [[K6 s. 287]]')
    ]}]
  });
  VIZ.fk16_fluks = el => SEKIL.grafik(el,{
    ...grafik, baslik:'Dependence of relative flux on cell density and velocity',
    x:eksen('Relative cell velocity',0,1,[0,0.5,1]),y:eksen('Relative flux',0,1,[0,0.5,1]),
    param:[oran('c','Relative moving-cell concentration',0,1,1)],
    egriler:[{f:(v,p)=>v*p.c}],
    okuma:p=>p.c===0?'With no moving scatterers, flux is zero at every velocity. [[K6 s. 288]]':
      'At a relative cell velocity of 1, flux is '+sayi(p.c)+'. [[K6 s. 288]] The slope of the line is the concentration of moving red cells. [[K6 s. 288]]'
  });
})();
