(function () {
  'use strict';
  const VIZ = window.VIZ;
  const orta = { a: 'middle', c: 'b' };
  const kucuk = { a: 'middle', c: 'k' };
  const fmt = (v) => (Math.round(+v * 10) / 10).toString().replace('.', ',');
  const sec = (id, ad, list) => ({ id, ad, liste: list.map(([d, l]) => ({ d, ad: l })) });

  // SVG parçaları kitin tema renklerini kullanır; koordinatlar yerel parça eksenindedir.
  function yol(S, d, dolgu = 'none', renk = 'ink', w = 1.8) {
    return `<path d="${d}" fill="${S.renk(dolgu)}" stroke="${S.renk(renk)}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
  }
  const tası = (x, y, svg) => `<g transform="translate(${x} ${y})">${svg}</g>`;

  VIZ.fk19_pusula = (el) => SEKIL.sahne(el, {
    baslik: 'Sección del extremo del cable y extremo norte de la brújula', vb: [640, 238], vbDar: [360, 228],
    secenek: sec('devre', 'Interruptor', [ ['kapali', 'Cerrado'], ['acik', 'Abierto'] ]),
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
        + S.t(merkez-62, 201, aktif ? 'Corriente hacia usted' : 'Sin corriente', kucuk)
        + S.t(merkez+75, 216, 'Brújula', orta);
    },
    metin: ({devre}) => devre === 'kapali'
      ? 'El punto en la sección del cable indica corriente hacia el observador. El campo alrededor del cable desvía el extremo norte de la brújula. [[K6 s. 316]]'
      : 'Con el circuito abierto, el extremo norte de la brújula apunta al norte magnético. [[K6 s. 316]]',
  });

  const maddeler = {
    ferro: ['Hierro', -26, 'Atracción fuerte', 'El hierro, el níquel y el cobalto pueden conservar parte de la magnetización al retirar el campo. [[K6 s. 317–318]]'],
    para: ['Oxígeno', -9, 'Atracción débil', 'El oxígeno es atraído débilmente hacia el campo externo. [[K6 s. 318]]'],
    diya: ['Cobre', 9, 'Repulsión débil', 'El cobre es repelido débilmente por el campo externo. [[K6 s. 318]]'],
  };
  VIZ.fk19_alan = (el) => SEKIL.sahne(el, {
    baslik: 'Desviación de la muestra suspendida junto al imán', vb: [640, 244], vbDar: [360, 244], hareket:true, sure:4, dongu:false,
    secenek: sec('sinif', 'Material', [ ['ferro','Ferromagnético'], ['para','Paramagnético'], ['diya','Diamagnético'] ]),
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
        + S.t(218,185,ad,orta) + S.t(218,211,etki,kucuk) + S.t(69,211,'Imán de barra',kucuk));
    },
    metin: p => maddeler[p.sinif][3],
  });

  VIZ.fk19_dinamo = (el) => SEKIL.sahne(el, {
    baslik: 'Bobina giratoria entre piezas polares', vb:[640,272], vbDar:[360,272], hareket:true, sure:4,
    secenek: sec('kip','Modo',[ ['dinamo','Dinamo'],['motor','Motor'] ]),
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
        + S.t(0,30,'Eje',kucuk) + (kip === 'dinamo' ? gosterge+S.t(0,260,'Tensión inducida',kucuk)
          : S.t(0,224,'La bobina con corriente hace girar el eje',kucuk)));
    },
    metin: p => p.kip === 'dinamo' ? 'Al girar el eje, la aguja del indicador completa un ciclo por vuelta. [[K6 s. 319–320]]'
      : 'En modo motor, la corriente aplicada a la bobina crea una fuerza electromagnética que hace girar el eje. [[K6 s. 318–319]]',
  });
  const sebeke = sec('ulke', 'Red', [ ['bk', 'Reino Unido'], ['ka', 'Norteamérica']]);
  const etkin = p => p.ulke === 'bk' ? 240 : 120;
  const frekans = p => p.ulke === 'bk' ? 50 : 60;
  const gerilim = (ms, p) => etkin(p) * Math.SQRT2 * Math.sin(2 * Math.PI * frekans(p) * ms / 1000);
  VIZ.fk19_ac = (el) => SEKIL.grafik(el, {
    baslik: 'Tensión instantánea de red', vb: [640, 310], vbDar: [360, 310],
    x: { min: 0, max: 40, ad: 'Tiempo (ms)', adimlar: [0, 10, 20, 30, 40] },
    y: { min: -340, max: 340, ad: 'V', adimlar: [-240, 0, 240] },
    secenek: sebeke,
    param: [{ id: 'ms', ad: 'Tiempo', min: 0, max: 40, adim: 0.5, deger: 5, birim: 'ms' }],
    egriler: [{ f: gerilim, renk: 'accent' }],
    noktalar: p => [{ x: p.ms, y: gerilim(p.ms, p) }],
    yatay: p => [{ y: etkin(p), renk: 'ok', ad: 'Tensión eficaz' }],
    okuma: p => `Para ${frekans(p)} Hz y ${etkin(p)} V RMS, el pico es de ${fmt(etkin(p) * Math.SQRT2)} V y la tensión en el instante marcado es de ${fmt(gerilim(p.ms, p))} V. [[K6 s. 320–321]] [[K6 s. 325]]`,
  });

  const kare = ms => (240 * Math.SQRT2 * Math.sin(ms * Math.PI / 10)) ** 2;
  VIZ.fk19_rms = (el) => SEKIL.grafik(el, {
    baslik: 'Media de los cuadrados de la tensión en un ciclo', vb:[640,296], vbDar:[380,312],
    x:{min:0,max:20,ad:'Tiempo (ms)',adimlar:[0,5,10,15,20]},
    y:{min:0,max:120,ad:'',adimlar:[0,57.6,115.2]},
    param:[{id:'ms',ad:'Instante de muestreo',min:0,max:20,adim:0.5,deger:15,birim:'ms'}],
    egriler:[{f:x=>kare(x)/1000,renk:'basic'}],
    yatay:()=>[{y:57.6,renk:'clin'}],
    noktalar:p=>[{x:p.ms,y:kare(p.ms)/1000}],
    ek(S,p,X,Y) {
      const alan = Array.from({length:121},(_,i)=>[X(i/6),Y(kare(i/6)/1000)]);
      return `<path d="${S.d(alan)} L${X(20)} ${Y(0)} Z" fill="${S.renk('basic')}" opacity=".10"/>`
        + S.t(X(0)+4,Y(116),'10³ V²',{c:'k'})
        + S.t(X(10),Y(57.6)-6,'Media',{...kucuk,renk:'clin'});
    },
    okuma:p=>`En el instante elegido, la tensión es de ${fmt(240*Math.SQRT2*Math.sin(p.ms*Math.PI/10))} V y su cuadrado, de ${Math.round(kare(p.ms)).toLocaleString('es-ES')} V². [[K6 s. 321]] La media de los cuadrados en un ciclo es de 57 600 V², cuya raíz cuadrada es 240 V RMS. [[K6 s. 321]]`,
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
    baslik:'Flujo variable en el núcleo entre los dos devanados',vb:[640,238],vbDar:[360,238],hareket:true,sure:4,
    param:[{id:'oran',ad:'Relación de espiras secundario / primario',min:0.5,max:2,adim:0.5,deger:0.5}],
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
        + S.t(0,104,['Flujo','magnético'],kucuk)
        + S.t(-84,200,['Primario','240 V'],orta)+S.t(84,200,['Secundario',fmt(240*oran)+' V'],orta));
    },
    metin:({oran})=>`Con una relación de espiras de ${fmt(oran)}, la tensión del secundario es de ${fmt(240*oran)} V y la corriente de salida ideal es ${(1/oran).toLocaleString('es-ES',{maximumFractionDigits:2})} veces la de entrada. [[K6 s. 322–323]]`,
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
    baslik:'Central, elevador, línea aérea y transformador reductor',vb:[640,246],vbDar:[360,252],hareket:true,sure:5,
    secenek:sec('yuk','Consumidor',[ ['ev','Casa'],['hastane','Equipo hospitalario potente'] ]),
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
      return S.t(ortaX,26,'Línea de transporte · ≈ 400 kV',orta)
        + direk(S,a,44)+direk(S,b,44)+teller+santral+hatTrafosu(S,sol)+hatTrafosu(S,sag)
        + tası(w-28,0,tuketici)+yol(S,`M49 143H${sol-14} M${sag+14} 143H${w-48}`,'none','basic',2)
        + S.t(9,178,'Central',{c:'b'})+S.t(w-9,178,yuk==='ev'?'Casa':'Hospital',{a:'end',c:'b'})
        + S.t(9,199,'Unos cientos de V',{c:'k'})+S.t(w-9,199,yuk==='ev'?'240 V':'415 V',{a:'end',c:'k'})
        + S.t(ortaX,233,'Transformador elevador → Línea → Transformador reductor',kucuk);
    },
    metin:({yuk})=>`Al elevar la tensión en la central, la misma potencia se transporta con menos corriente y la pérdida en la línea disminuye. [[K6 s. 324]] El transformador reductor alimenta ${yuk==='ev'?'la vivienda a 240 V':'algunos equipos hospitalarios de alta potencia a 415 V'}. [[K6 s. 324–325]]`,
  });
  VIZ.fk19_kayip = (el) => SEKIL.grafik(el, {
    baslik: 'Corriente y pérdidas por efecto Joule en el mismo cable', vb: [640, 260], vbDar: [360, 260],
    x: { min: 0, max: 1, ad: 'Intensidad / valor inicial', adimlar: [0, 0.5, 1] },
    y: { min: 0, max: 1, ad: 'Pérdida relativa', adimlar: [0, 0.5, 1] },
    param: [{ id: 'akim', ad: 'Corriente / valor inicial', min: 0, max: 1, adim: 0.05, deger: 0.5 }],
    egriler: [{ f: x => x * x, renk: 'accent' }],
    noktalar: p => [{ x: p.akim, y: p.akim ** 2 }],
    okuma: p => `Con la resistencia del cable constante, la corriente es el ${(100 * p.akim).toLocaleString('es-ES')}% de la inicial. [[K6 s. 324]] La pérdida de energía en forma de calor en el cable es el ${(100 * p.akim ** 2).toLocaleString('es-ES')}% de la pérdida inicial. [[K6 s. 324]]`,
  });

  // 6) BS 1363 fiş bağlantıları (SEKIL.cizim)
  VIZ.fk19_fis = (el) => SEKIL.cizim(el, {
    baslik: 'Estructura interna de un enchufe de red BS 1363 de tres espigas',
    giris: 'Pulse las espigas, los hilos de colores y el fusible. [[K6 s. 325–327]]',
    gorunumler: [{
      ad: 'Vista interior', resim: '../img/fizik/19-fis.webp', en: 1024, boy: 1024,
      noktalar: [
        { x: 503, y: 170, ad: 'Espiga de tierra', metin: 'La espiga de tierra se conecta a la toma de tierra local, que suele ser una pica metálica enterrada fuera del edificio. [[K6 s. 326]]' },
        { x: 264, y: 241, ad: 'Hilo de tierra (amarillo-verde)', metin: 'Por seguridad, conduce a tierra las corrientes de avería o de fuga. [[K6 s. 326–327]]' },
        { x: 332, y: 575, ad: 'Espiga del neutro', metin: 'Por la espiga inferior izquierda, la corriente regresa del aparato a la subestación. [[K6 s. 326–327]]' },
        { x: 470, y: 596, ad: 'Hilo neutro (azul)', metin: 'Es el camino de retorno pasivo; sin carga permanece a 0 V y es como la conexión a tierra de la subestación. [[K6 s. 326–327]]' },
        { x: 744, y: 488, ad: 'Fusible de cartucho', metin: 'El fusible está dentro del cuerpo del enchufe BS 1363. [[K6 s. 325]]' },
        { x: 636, y: 689, ad: 'Hilo de fase/activo (marrón)', metin: 'Es la conexión activa procedente de la central y el hilo más peligroso, porque al tocarlo provoca una descarga eléctrica. [[K6 s. 326–327]]' },
        { x: 648, y: 575, ad: 'Espiga de fase', metin: 'Esta espiga une el aparato al contacto activo de fase de la toma. [[K6 s. 325–327]]' },
      ],
    }],
  });
})();
