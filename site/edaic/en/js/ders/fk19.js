(function () {
  'use strict';
  const VIZ = window.VIZ;
  const orta = { a: 'middle', c: 'b' };
  const kucuk = { a: 'middle', c: 'k' };
  const fmt = (v) => (Math.round(+v * 10) / 10).toString();
  const sec = (id, ad, list) => ({ id, ad, liste: list.map(([d, l]) => ({ d, ad: l })) });

  // SVG parçaları kitin tema renklerini kullanır; koordinatlar yerel parça eksenindedir.
  function yol(S, d, dolgu = 'none', renk = 'ink', w = 1.8) {
    return `<path d="${d}" fill="${S.renk(dolgu)}" stroke="${S.renk(renk)}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
  }
  const tası = (x, y, svg) => `<g transform="translate(${x} ${y})">${svg}</g>`;

  VIZ.fk19_pusula = (el) => SEKIL.sahne(el, {
    baslik: 'End-on view of the wire and the north end of the compass needle', vb: [640, 238], vbDar: [360, 228],
    secenek: sec('devre', 'Switch', [ ['kapali', 'Closed'], ['acik', 'Open'] ]),
    ciz(S, t, { devre }) {
      const aktif = devre === 'kapali', merkez = S.w / 2;
      let halka = '';
      if (aktif) for (const r of [32, 54, 78]) {
        halka += S.daire(0, 0, r, { dolgu: 'none', renk: 'basic' })
          + yol(S, `M4 ${-r-4} l-8 4 8 4`, 'none', 'basic');
      }
      const tel = S.daire(0, 0, 16, { dolgu: 'warn-soft', renk: 'warn', w: 4 })
        + S.daire(0, 0, 5, { dolgu: aktif ? 'ink' : 'paper', renk: aktif ? 'ink' : 'paper' });
      let kadran = S.daire(0, 0, 42, { dolgu: 'paper', renk: 'muted', w: 5 });
      for (let a = 0; a < 360; a += 30) kadran += `<g transform="rotate(${a})">${yol(S, 'M0 -33v-5','none','muted')}</g>`;
      kadran += `<g transform="rotate(${aktif ? 28 : 0})">`
        + yol(S,'M0 -31L7 0 0 5 -7 0Z','clin','clin') + yol(S,'M0 31L7 0 0 -4 -7 0Z','basic-soft','basic')
        + '</g>' + S.daire(0,0,3,{dolgu:'ink'});
      return tası(merkez-55, 101, halka + tel) + tası(merkez+44, 139, kadran)
        + S.t(merkez-62, 201, aktif ? 'Current towards the observer' : 'No current', kucuk)
        + S.t(merkez+75, 216, 'Compass', orta);
    },
    metin: ({devre}) => devre === 'kapali'
      ? 'The dot in the cross-section of the wire indicates current towards the observer. The field around the wire deflects the north end of the compass needle. [[K6 s. 316]]'
      : 'When the circuit is open, the north end of the compass needle points to magnetic north. [[K6 s. 316]]',
  });

  const maddeler = {
    ferro: ['Iron', -26, 'Strong attraction', 'Iron, nickel and cobalt may retain part of their magnetisation when the field is removed. [[K6 s. 317–318]]'],
    para: ['Oxygen', -9, 'Weak attraction', 'Oxygen is weakly attracted towards the external field. [[K6 s. 318]]'],
    diya: ['Copper', 9, 'Weak repulsion', 'Copper is weakly repelled by the external field. [[K6 s. 318]]'],
  };
  VIZ.fk19_alan = (el) => SEKIL.sahne(el, {
    baslik: 'Deflection of the sample suspended next to the magnet', vb: [640, 244], vbDar: [360, 244], hareket:true, sure:4, dongu:false,
    secenek: sec('sinif', 'Material', [ ['ferro','Ferromagnetic'], ['para','Paramagnetic'], ['diya','Diamagnetic'] ]),
    ciz(S,t,{sinif}) {
      const [ad, aci, etki] = maddeler[sinif];
      let alan = '';
      for (const r of [27,49,69]) {
        alan += yol(S,`M110 120 C${116+r} ${120-r},${10-r/2} ${120-r*1.6},22 120 M110 122 C${116+r} ${122+r},${10-r/2} ${122+r*1.6},22 122`,'none','basic',1.2);
      }
      const miknatis = yol(S,'M20 105l9 -6h86l-7 6Z','chip','muted')
        + yol(S,'M20 105h45v34H20Z','basic-soft','basic') + yol(S,'M65 105h44v34H65Z','clin-soft','clin')
        + yol(S,'M109 105l7 -6v33l-7 7Z','clin','clin')
        + S.t(42,128,'S',orta) + S.t(88,128,'N',orta);
      const ornek = sinif === 'para'
        ? yol(S,'M-8 -16h16v8q12 15 8 22q-2 6 -16 6t-16 -6q-4 -7 8 -22Z','basic-soft','basic')
        : yol(S,'M-13 -12l7 -5h20v25l-7 6h-20Z',sinif === 'diya' ? 'warn-soft' : 'chip','ink')
          + yol(S,'M-13 -12H7l7 -5 M7 -12v26','none','muted');
      return tası((S.w-320)/2,0,alan + miknatis + yol(S,'M185 23h69m-60 -5l-5 5m17 -5l-5 5m17 -5l-5 5','none','muted')
        + S.cizgi([ [217,24],[217,165] ],{kesik:true,renk:'line'})
        + `<g transform="rotate(${-aci * Math.min(1, t / 1.3)} 217 25)">` + yol(S,'M217 25v95','none','ink')
        + tası(217,133,ornek) + '</g>' + S.daire(217,25,3,{dolgu:'ink'})
        + S.t(218,185,ad,orta) + S.t(218,211,etki,kucuk) + S.t(69,211,'Bar magnet',kucuk));
    },
    metin: p => maddeler[p.sinif][3],
  });

  VIZ.fk19_dinamo = (el) => SEKIL.sahne(el, {
    baslik: 'Rotating coil between pole pieces', vb:[640,272], vbDar:[360,272], hareket:true, sure:4,
    secenek: sec('kip','Operating mode',[ ['dinamo','Dynamo'],['motor','Motor'] ]),
    ciz(S,t,{kip}) {
      const a = t*Math.PI/2, dx = 37*Math.cos(a), dy = 13*Math.sin(a);
      const kutup = (x, harf, renk, yon) => tası(x,0,
        `<g transform="scale(${yon} 1)">` + yol(S,'M0 67h32l12 -10v103l-12 -9H0Z',renk+'-soft',renk)
        + yol(S,'M0 67l9 -9h25l10 -1 -12 10Z','chip',renk) + '</g>' + S.t(yon*17,117,harf,orta));
      let alan = '';
      for (const y of [82,108,134]) alan += S.ok([ [-78,y],[78,y] ],{renk:'basic',w:1,soluk:true});
      let bobin = '';
      for (let n = 0; n < 3; n++) {
        const w = dx*(1-n*.09), h = 37-n*2;
        bobin += yol(S,`M${-w} ${104-h-dy}l${2*w} ${2*dy}v${2*h}l${-2*w} ${-2*dy}Z`,'none','warn',2.8);
      }
      const ibre = 33*Math.sin(a+Math.PI/2);
      const gosterge = yol(S,'M-54 237a54 54 0 0 1 108 0Z','paper','muted')
        + yol(S,'M-39 228l5 -3 M0 195v5 M39 228l-5 -3','none','muted')
        + yol(S,`M0 235l${ibre} ${-Math.sqrt(40**2-ibre**2)}`,'none','accent',3)
        + S.daire(0,235,3,{dolgu:'ink'});
      return tası(S.w/2,0,kutup(-126,'N','clin',1)+kutup(126,'S','basic',-1)+alan
        + yol(S,'M-3 45h6v129h-6Z','chip','muted')+bobin
        + S.t(0,30,'Shaft',kucuk) + (kip === 'dinamo' ? gosterge+S.t(0,260,'Induced voltage',kucuk)
          : S.t(0,224,'The winding supplied with current turns the shaft',kucuk)));
    },
    metin: p => p.kip === 'dinamo' ? 'When the shaft is turned, the pointer of the indicator completes one cycle per revolution. [[K6 s. 319–320]]'
      : 'In motor mode, the current supplied to the coil creates an electromagnetic force that turns the shaft. [[K6 s. 318–319]]',
  });
  const sebeke = sec('ulke', 'Mains', [ ['bk', 'United Kingdom'], ['ka', 'North America']]);
  const etkin = p => p.ulke === 'bk' ? 240 : 120;
  const frekans = p => p.ulke === 'bk' ? 50 : 60;
  const gerilim = (ms, p) => etkin(p) * Math.SQRT2 * Math.sin(2 * Math.PI * frekans(p) * ms / 1000);
  VIZ.fk19_ac = (el) => SEKIL.grafik(el, {
    baslik: 'Instantaneous mains voltage', vb: [640, 310], vbDar: [360, 310],
    x: { min: 0, max: 40, ad: 'Time (ms)', adimlar: [0, 10, 20, 30, 40] },
    y: { min: -340, max: 340, ad: 'V', adimlar: [-240, 0, 240] },
    secenek: sebeke,
    param: [{ id: 'ms', ad: 'Time', min: 0, max: 40, adim: 0.5, deger: 5, birim: 'ms' }],
    egriler: [{ f: gerilim, renk: 'accent' }],
    noktalar: p => [{ x: p.ms, y: gerilim(p.ms, p) }],
    yatay: p => [{ y: etkin(p), renk: 'ok', ad: 'RMS voltage' }],
    okuma: p => `For ${frekans(p)} Hz and ${etkin(p)} V RMS, the peak is ${fmt(etkin(p) * Math.SQRT2)} V and the voltage at the marked instant is ${fmt(gerilim(p.ms, p))} V. [[K6 s. 320–321]] [[K6 s. 325]]`,
  });

  const kare = ms => (240 * Math.SQRT2 * Math.sin(ms * Math.PI / 10)) ** 2;
  VIZ.fk19_rms = (el) => SEKIL.grafik(el, {
    baslik: 'Mean of the squares of the voltage over one cycle', vb:[640,296], vbDar:[380,312],
    x:{min:0,max:20,ad:'Time (ms)',adimlar:[0,5,10,15,20]},
    y:{min:0,max:120,ad:'',adimlar:[0,57.6,115.2]},
    param:[{id:'ms',ad:'Sampling instant',min:0,max:20,adim:0.5,deger:15,birim:'ms'}],
    egriler:[{f:x=>kare(x)/1000,renk:'basic'}],
    yatay:()=>[{y:57.6,renk:'clin'}],
    noktalar:p=>[{x:p.ms,y:kare(p.ms)/1000}],
    ek(S,p,X,Y) {
      const alan = Array.from({length:121},(_,i)=>[X(i/6),Y(kare(i/6)/1000)]);
      return `<path d="${S.d(alan)} L${X(20)} ${Y(0)} Z" fill="${S.renk('basic')}" opacity=".10"/>`
        + S.t(X(0)+4,Y(116),'10³ V²',{c:'k'})
        + S.t(X(10),Y(57.6)-6,'Mean',{...kucuk,renk:'clin'});
    },
    okuma:p=>`At the selected instant the voltage is ${fmt(240*Math.SQRT2*Math.sin(p.ms*Math.PI/10))} V and its square is ${Math.round(kare(p.ms)).toLocaleString('en-GB')} V². [[K6 s. 321]] The mean of the squares over one cycle is 57 600 V², and its square root is 240 V RMS. [[K6 s. 321]]`,
  });

  function sargi(S,x,yon,adet,renk) {
    const ust=69, adim=82/adet;
    const dis = yon*20, ic = -dis;
    let tel = yol(S,`M${yon*63} ${ust}H${dis} M${dis} ${ust+82}H${yon*63}`,'none',renk,3.5);
    for (let i=0;i<adet;i++) {
      const y=ust+i*adim, arka=y+adim/2, alt=y+adim;
      // Arka yarım tur yalnızca çekirdeğin iki yanından görünür.
      tel += yol(S,`M${dis} ${y} Q${dis} ${y-3} ${yon*13} ${y-3} M${-yon*13} ${arka-3} Q${ic} ${arka-3} ${ic} ${arka}`,'none',renk,3.5);
      const on = `M${ic} ${arka} C${ic} ${arka+4} ${dis} ${alt+4} ${dis} ${alt}`;
      tel += yol(S,on,'none',renk,3.5)+yol(S,on,'none','paper',0.7);
    }
    return tası(x,0,tel);
  }
  VIZ.fk19_trafo = (el) => SEKIL.sahne(el, {
    baslik:'Core flux changing between the two windings',vb:[640,238],vbDar:[360,238],hareket:true,sure:4,
    param:[{id:'oran',ad:'Secondary / primary turns ratio',min:0.5,max:2,adim:0.5,deger:0.5}],
    ciz(S,t,{oran}) {
      let sac='';
      for (let i=-2;i<=2;i++) {
        const pay=i*4;
        sac+=yol(S,`M${-84-pay} ${44-pay}h${168+2*pay}v${118+2*pay}h${-168-2*pay}Z`,'none','muted',1);
      }
      const genlik=Math.cos(t*Math.PI/2);
      const yon=genlik>0 ? 1 : -1;
      return tası(S.w/2,0,yol(S,'M-84 44H84V162H-84Z','none','chip',27)+sac
        + `<g opacity="${Math.abs(genlik)}">` + S.ok([ [-47*yon,44],[47*yon,44] ],{renk:'accent',w:3})
        + S.ok([ [47*yon,162],[-47*yon,162] ],{renk:'accent',w:3})+'</g>'
        + sargi(S,-84,-1,8,'basic')+sargi(S,84,1,8*oran,'clin')
        + S.t(0,104,['Magnetic','flux'],kucuk)
        + S.t(-84,200,['Primary','240 V'],orta)+S.t(84,200,['Secondary',fmt(240*oran)+' V'],orta));
    },
    metin:({oran})=>`When the turns ratio is ${fmt(oran)}, the secondary voltage is ${fmt(240*oran)} V, and the ideal output current is ${(1/oran).toLocaleString('en-GB',{maximumFractionDigits:2})} times the input current. [[K6 s. 322–323]]`,
  });

  function direk(S,x,y) {
    return tası(x,y,yol(S,'M-16 83L0 0 16 83 M-10 61l21 12 -18 -29 14 7 -10 -25 M10 61l-21 12 18 -29 -14 7 10 -25 M-22 25L0 14l22 11Z M-16 12L0 4l16 8Z','none','muted',1.8)
      + yol(S,'M-21 26v6m42 -6v6m-36 -20v5m30 -5v5','none','basic',3));
  }
  function hatTrafosu(S,x) {
    let govde=yol(S,'M-14 128h28v24h-28Z','basic-soft','basic')
      + yol(S,'M-9 128v-15m18 15v-15m-22 2h8m-8 4h8m10 -4h8m-8 4h8','none','basic',2);
    for (let i=-8;i<=8;i+=4) govde+=yol(S,`M${i} 134v12`,'none','basic',1);
    return tası(x,0,govde);
  }
  VIZ.fk19_iletim = (el) => SEKIL.sahne(el,{
    baslik:'Power station, step-up transformer, overhead line and step-down transformer',vb:[640,246],vbDar:[360,252],hareket:true,sure:5,
    secenek:sec('yuk','Consumer',[ ['ev','Home'],['hastane','High-power hospital equipment'] ]),
    ciz(S,t,{yuk}) {
      const w=S.w, sol=S.dar?74:128, sag=w-sol, ortaX=w/2, aciklik=S.dar?42:93;
      const a=ortaX-aciklik,b=ortaX+aciklik;
      const santral=yol(S,'M7 150l5 -50h10l4 36 12 -8v9l11 -8v23H7Z','chip','ink')
        + yol(S,'M13 109h9m-10 5h11M32 143h4m6 0h4','none','muted',2);
      const tuketici=yuk==='ev'
        ? yol(S,'M-23 132l21 -21 22 21h-5v20H-17v-20Z','clin-soft','clin')+yol(S,'M-5 152v-15h9v15','none','clin')
        : yol(S,'M-22 152v-35h13v-13h27v48Z','clin-soft','clin')+yol(S,'M-1 117h11m-5 -5v10M-15 130h5m11 0h6m-22 9h5m11 0h6','none','clin',3);
      let teller='';
      for (const [ofset, kot] of [ [-21,76],[-15,61] ]) {
        const ilk = a+ofset, son = b+ofset;
        const d = `M${sol+8} 113 Q${ilk} 102 ${ilk} ${kot} Q${(ilk+son)/2} ${kot+20} ${son} ${kot} Q${son+16} 96 ${sag-8} 113`;
        teller += yol(S,d,'none','basic',1.8);
        if (kot === 61) {
          const u = t/5;
          teller += S.daire(ilk+(son-ilk)*u,kot+40*u*(1-u),3.5,{dolgu:'accent',renk:'paper'});
        }
      }
      return S.t(ortaX,26,'Transmission line · ≈ 400 kV',orta)
        + direk(S,a,44)+direk(S,b,44)+teller+santral+hatTrafosu(S,sol)+hatTrafosu(S,sag)
        + tası(w-28,0,tuketici)+yol(S,`M49 143H${sol-14} M${sag+14} 143H${w-48}`,'none','basic',2)
        + S.t(9,178,'Power station',{c:'b'})+S.t(w-9,178,yuk==='ev'?'Home':'Hospital',{a:'end',c:'b'})
        + S.t(9,199,'A few hundred V',{c:'k'})+S.t(w-9,199,yuk==='ev'?'240 V':'415 V',{a:'end',c:'k'})
        + S.t(ortaX,233,'Step-up transformer → Line → Step-down transformer',kucuk);
    },
    metin:({yuk})=>`When the voltage is raised at the power-station end, the same power is carried with a lower current and the line loss falls. [[K6 s. 324]] The step-down transformer supplies ${yuk==='ev'?'the home at 240 V':'some high-power hospital equipment at 415 V'}. [[K6 s. 324–325]]`,
  });
  VIZ.fk19_kayip = (el) => SEKIL.grafik(el, {
    baslik: 'Current and heat loss in the same cable', vb: [640, 260], vbDar: [360, 260],
    x: { min: 0, max: 1, ad: 'Current / initial current', adimlar: [0, 0.5, 1] },
    y: { min: 0, max: 1, ad: 'Loss ratio', adimlar: [0, 0.5, 1] },
    param: [{ id: 'akim', ad: 'Current relative to its initial value', min: 0, max: 1, adim: 0.05, deger: 0.5 }],
    egriler: [{ f: x => x * x, renk: 'accent' }],
    noktalar: p => [{ x: p.akim, y: p.akim ** 2 }],
    okuma: p => `With the cable resistance constant, the current is at ${(100 * p.akim).toLocaleString('en-GB')}% of the starting value. [[K6 s. 324]] The heat loss in the cable becomes ${(100 * p.akim ** 2).toLocaleString('en-GB')}% of the initial loss. [[K6 s. 324]]`,
  });

  // 6) BS 1363 fiş bağlantıları (SEKIL.cizim)
  VIZ.fk19_fis = (el) => SEKIL.cizim(el, {
    baslik: 'Internal structure of a three-pin BS 1363 mains plug',
    giris: 'Tap the pins, coloured wires and fuse in the diagram. [[K6 s. 325–327]]',
    gorunumler: [{
      ad: 'Internal view', resim: '../img/fizik/19-fis.webp', en: 1024, boy: 1024,
      noktalar: [
        { x: 503, y: 170, ad: 'Earth pin', metin: 'The earth pin goes to the local earth connection, which is usually a metal stake buried outside the building. [[K6 s. 326]]' },
        { x: 264, y: 241, ad: 'Earth wire (yellow-green)', metin: 'For safety, it conducts fault or leakage currents to earth. [[K6 s. 326–327]]' },
        { x: 332, y: 575, ad: 'Neutral pin', metin: 'Current returns from the appliance to the substation via the lower left pin. [[K6 s. 326–327]]' },
        { x: 470, y: 596, ad: 'Neutral wire (blue)', metin: 'It is the passive return path; it stays at 0 V when unloaded and is like the earth connection at the substation. [[K6 s. 326–327]]' },
        { x: 744, y: 488, ad: 'Cartridge fuse', metin: 'The fuse is inside the body of the BS 1363 plug. [[K6 s. 325]]' },
        { x: 636, y: 689, ad: 'Live/phase wire (brown)', metin: 'It is the active connection from the power station and the most dangerous wire, causing electric shock when touched. [[K6 s. 326–327]]' },
        { x: 648, y: 575, ad: 'Live/phase pin', metin: 'This pin connects the appliance to the live terminal in the socket. [[K6 s. 325–327]]' },
      ],
    }],
  });
})();
