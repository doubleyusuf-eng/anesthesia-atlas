(function () {
  'use strict';
  const VIZ = window.VIZ;
  const sec = (ad, liste) => ({ id: 'secim', ad, liste: liste.map(([d, ad]) => ({ d, ad })) });
  const nokta = (x, y, ad, metin) => ({ x, y, ad, metin });
  const boyut = { vb: [360, 232], vbDar: [360, 232], hareket: true };
  const tr = v => v.toLocaleString('es-ES', { maximumFractionDigits: 1 });
  const ajanlar = { 'Sevoflurano': [21, 58.6], 'Halotano': [32, 50.2], 'Isoflurano': [33, 48.5], 'Desflurano': [88.5, 22.8] };
  const oran = { id: 'oran', ad: 'Flujo cámara / flujo derivación', min: 0, max: 2, adim: 0.1, deger: 0.2 };
  const etiket = (S, x, y, ad) => S.t(x, y, ad, { a: 'middle', c: 'k b' });
  function bicim(S, d, dolgu = 'none', kenar = 'muted', w = 2) {
    return `<path d="${d}" fill="${S.renk(dolgu)}" stroke="${S.renk(kenar)}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"/>`;
  }
  function boru(S, yol, w = 15) {
    return S.cizgi(yol, { renk: 'muted', w }) + S.cizgi(yol, { renk: 'basic-soft', w: w - 3 });
  }
  function akis(S, yol, t, renk = 'basic', n = 7, hiz = 0.22) {
    return n ? S.akis(yol, t, { renk, n, hiz, r: 3 }) : '';
  }

  VIZ.fk12_denge = el => SEKIL.sahne(el, {
    ...boyut, baslik: 'Intercambio de moléculas en la superficie del líquido',
    secenek: sec('Recipiente', [ ['acik', 'Botella abierta'], ['kapali', 'Equilibrio en recipiente cerrado'] ]),
    ciz(S, t, p) {
      const kapali = p.secim === 'kapali';
      let s = bicim(S, 'M128 52 V82 C128 99 88 97 88 123 V201 Q88 214 102 214 H220 Q234 214 234 201 V123 C234 97 194 99 194 82 V52', 'basic-soft');
      s += bicim(S, 'M91 158 Q121 151 161 157 T231 157 V200 Q231 211 220 211 H102 Q91 211 91 200Z', 'warn-soft', 'warn');
      for (let i = 0; i < 36; i++) {
        const x = 100 + (i % 12) * 11 + 2 * Math.sin(i + t);
        s += S.daire(x, 168 + Math.floor(i / 12) * 15 + 2 * Math.cos(i - t), 3, { dolgu: 'warn', renk: 'warn' });
      }
      s += bicim(S, 'M124 52 H132 M190 52 H198', 'none', 'muted', 5);
      if (kapali) s += bicim(S, 'M122 49 V39 Q122 35 127 35 H195 Q200 35 200 40 V49Z', 'muted');
      for (let i = 0; i < 5; i++) {
        const yol = kapali ? [ [105+i*22,155], [119+i*18,118], [137+i*10,68], [130+i*17,116], [119+i*22,155] ] :
          [ [105+i*22,155], [118+i*19,119], [138+i*11,78], [138+i*11,49], [86+i*41,12] ];
        s += akis(S, yol, t+i, 'warn', 2, 0.19);
      }
      return s + etiket(S, 288, 115, 'Vapor') + etiket(S, 289, 184, 'Líquido') +
        bicim(S, 'M240 110 H259 M240 179 H259', 'none', 'line');
    },
    metin: p => p.secim === 'acik' ? 'Las moléculas que abandonan la superficie se difunden por el entorno desde la boca de la botella. [[K6 s. 211–212]]' :
      'En el recipiente cerrado, las fases líquida y gaseosa alcanzan el equilibrio. La presión de vapor medida en el equilibrio es la presión de vapor saturado (PVS). [[K6 s. 212]]',
  });

  VIZ.fk12_konum = el => SEKIL.sahne(el, {
    ...boyut, baslik: 'Entrada del gas fresco y posición del vaporizador',
    secenek: sec('Ubicación', [ ['vic','En el circuito · VIC'], ['voc','Fuera del circuito · VOC'] ]),
    ciz(S,t,p) {
      const ic = p.secim === 'vic';
      const x = ic ? 202 : 61, y = ic ? 81 : 121;
      const giris = [ [12,121],[117,121],[133,81],[271,81],[290,117] ];
      const donus = [ [290,117],[266,177],[137,177],[117,121] ];
      const hasta = [ [290,117],[315,117],[315,137] ];
      let s = bicim(S,'M106 48 Q106 37 119 37 H339 Q351 37 351 50 V192 Q351 205 339 205 H118 Q106 205 106 192Z','basic-soft','line');
      s += etiket(S,221,25,'Circuito respiratorio') + etiket(S,51,182,'Gas fresco');
      s += boru(S,giris) + boru(S,donus) + boru(S,hasta);
      const once = ic ? [ [12,121],[117,121],[133,81],[x-21,81] ] : [ [12,121],[x-21,121] ];
      const sonra = ic ? [ [x+21,81],[271,81],[290,117] ] : [ [x+21,121],[117,121],[133,81],[271,81],[290,117] ];
      s += akis(S,once,t,'basic',ic?8:2) + akis(S,sonra,t,'clin',ic?4:9) + akis(S,hasta,t,'clin',3) + akis(S,donus,t,'clin',8);
      s += bicim(S,'M312 134 Q307 130 300 140 Q291 151 292 165 Q292 170 300 167 L311 162Z M318 134 Q326 132 334 150 Q340 171 331 168 L320 163Z','clin-soft','clin');
      s += bicim(S,'M315 128 V144 M315 140 L305 151 M315 140 L325 151','none','muted',3);
      s += `<g transform="translate(${x} ${y})">` +
        bicim(S,'M-23 -8 Q-21 -14 -14 -14 H14 Q22 -14 23 -7 V25 Q23 32 16 32 H-16 Q-23 32 -23 25Z','paper') +
        bicim(S,'M-19 14 Q-9 11 2 14 T19 14 V25 Q19 28 15 28 H-15 Q-19 28 -19 25Z','warn-soft','warn') +
        bicim(S,'M-22 -2 H22 M-7 -14 V-19 H7 V-14','none','muted',3) +
        bicim(S,'M-11 -20 V-25 H11 V-20Z','muted') + '</g>';
      return s + etiket(S,x,ic?y+48:y-32,ic?'OMV':'Plenum') + etiket(S,316,192,'Paciente') +
        bicim(S,'M106 144 V156','none','basic') + etiket(S,111,225,'Límite del circuito') +
        bicim(S,'M106 205 V211','none','basic');
    },
    metin: p => p.secim === 'vic' ? 'El gas entra en el circuito, después atraviesa el vaporizador y llega al paciente. [[K6 s. 212–213]]' : 'El vaporizador añade vapor al gas fresco antes de su entrada en el circuito. [[K6 s. 212–213]]',
  });

  function bolunme(S,t,r,kabarcik = false) {
    const pay = r/(1+r);
    const ust = [ [60,83],[81,55],[274,55],[298,83] ];
    const alt = kabarcik ? [ [60,83],[89,104],[99,185],[112,185],[117,166],[130,140],[259,135],[274,104],[298,83] ] : [ [60,83],[86,103],[99,115],[259,115],[274,104],[298,83] ];
    let s = bicim(S,'M56 89 L73 111 V191 Q73 204 86 204 H270 Q283 204 283 191 V111 L302 89 L295 77 L267 99 H89 L64 77Z','basic-soft','none');
    s += bicim(S,'M77 169 Q126 162 180 169 T279 169 V191 Q279 200 268 200 H88 Q77 200 77 191Z','warn-soft','warn');
    if (kabarcik) {
      s += boru(S,[ [89,104],[99,185],[111,185] ],10);
      if (r) {
        for (let i=0; i<4; i++) {
          const u = (t*.48+i/4)%1;
          s += S.daire(113+6*u+2*Math.sin(u*9),185-18*u,2+3*u,{dolgu:'basic-soft',renk:'basic',w:1});
        }
      }
    } else for (const x of [122,158,194,230]) {
      s += bicim(S,`M${x} 186 v-64 q4 -4 8 0 v64Z`,'warn-soft','warn');
      for (let y=129; y<183; y+=7) s += bicim(S,`M${x+1} ${y+4} l6 -4`,'none','warn',1);
    }
    s += boru(S,ust) + boru(S,[ [14,83],[60,83] ]) + boru(S,[ [298,83],[345,83] ]);
    s += bicim(S,'M56 89 L73 111 V191 Q73 204 86 204 H270 Q283 204 283 191 V111 L302 89 M64 77 L89 99 H267 L295 77');
    s += akis(S,[ [14,83],[60,83] ],t) + akis(S,ust,t,'basic',Math.round(15*(1-pay))) + akis(S,alt,t,'basic',Math.round(15*pay));
    if (r) {
      const yuzey = kabarcik ? [ [119,166],[129,144] ] : [ [162,123],[175,113] ];
      s += akis(S,[ ...yuzey,[254,115],[274,104],[298,83],[345,83] ],t,'warn',Math.ceil(8*pay));
    }
    return s + akis(S,[ [298,83],[345,83] ],t,'basic',4) + etiket(S,180,34,'Derivación '+tr(100*(1-pay))+'\x25') + etiket(S,179,226,'Cámara '+tr(100*pay)+'\x25');
  }
  VIZ.fk12_bolunme = el => SEKIL.sahne(el, {
    ...boyut, baslik: 'División del gas fresco en dos ramas', param: [oran],
    secenek: sec('Cámara', [ ['fitil','Con mechas'],['kabarcik','De burbujeo'] ]),
    ciz: (S,t,p) => bolunme(S,t,p.oran,p.secim === 'kabarcik'),
    metin: p => 'El '+tr(100*p.oran/(1+p.oran))+'% del gas fresco entrante '+(p.secim === 'kabarcik' ? 'se dirige al interior del líquido y asciende en forma de burbujas.' : 'pasa sobre las mechas empapadas por el líquido.')+' Las dos ramas se reúnen a la salida. [[K6 s. 213–214]]',
  });

  VIZ.fk12_plenum3b = el => {
    let yedek, sonParam;
    function yedekCiz() {
      if (yedek && sonParam) {
        yedek.innerHTML = '<svg viewBox="0 0 360 232" role="img" aria-label="Proporciones del flujo en la derivación y en la cámara con mechas">' +
          bolunme(SEKIL.yardim(true), 0, sonParam.oran) + '</svg>';
      }
    }
    return SEKIL.uc(el, {
      baslik: 'Flujo en el interior del vaporizador de derivación variable',
      gorus: { target: [0,.43,0], dist: 2.45, theta: .14, phi: 1.32, fitAspect: 1.75 },
      param: [oran], secenek: sec('Agente a 20 °C', Object.keys(ajanlar).filter(a => a !== 'Desflurano').map(a => [a,a])),
      yedek: kutu => {
        yedek = kutu;
        const oynatma = el.querySelector('.sk-oyn');
        if (oynatma) oynatma.hidden = true;
        yedekCiz();
      },
      metin(p) {
        sonParam = p; yedekCiz();
        const svp = ajanlar[p.secim][0], hazne = p.oran/(1+p.oran);
        const buhar = hazne * svp / (101.3 - svp);
        return `La PVS de ${p.secim} es ${tr(svp)} kPa. [[K6 s. 216–217]] Los puntos azules representan el gas fresco y los ámbar, el vapor que se incorpora desde las mechas. Suponiendo una cámara saturada a 101,3 kPa, la salida contiene ${tr(100*buhar/(1+buhar))}% de agente en volumen. [[K6 s. 212–214]]`;
      },
      kur(K,G) {
        const { THREE:T, put, MAT, glass, std, cylG } = K;
        const kutu = (w,h,d,m,x,y,z) => put(G,new T.Mesh(new T.BoxGeometry(w,h,d),m),x,y,z);
        const govde = glass(0xc6e4eb,.16), sivi = glass(0xedaa44,.70), fitil = std(0xc9af85,.94);
        const taban = kutu(.99,.05,.48,MAT.dark,0,.045,0);
        kutu(.95,.09,.43,sivi,0,.115,0);
        for (const z of [-.23,.23]) kutu(.98,.50,.012,govde,0,.32,z);
        for (const x of [-.48,.48]) kutu(.016,.50,.46,govde,x,.32,0);
        // İki yan port taşıyıcı gaza açık kalır.
        kutu(.70,.045,.47,MAT.metal,0,.58,0);
        for (const z of [-.155,.155]) {
          for (const x of [-.422,.422]) kutu(.145,.045,.15,MAT.metal,x,.58,z);
        }
        put(G,new T.Mesh(cylG(.028,.028,.19,18),MAT.chrome),0,.70,.12);
        for (const x of [-.3,-.1,.1,.3]) {
          kutu(.034,.28,.29,fitil,x,.25,0);
          for (let y=.14; y<.39; y+=.032) kutu(.038,.005,.295,fitil,x,y,0);
        }
        const kadran = put(G,new T.Mesh(cylG(.11,.12,.08,32),MAT.dark),0,.821,.12);
        put(kadran,new T.Mesh(new T.BoxGeometry(.011,.003,.065),MAT.chrome),0,.042,.058);
        for (let i=0; i<16; i++) {
          const aci = i*Math.PI/8;
          put(kadran,new T.Mesh(cylG(.008,.008,.055,8),MAT.dark),.115*Math.sin(aci),0,.115*Math.cos(aci));
        }
        const yollar = [
          [ [-.89,.67],[-.55,.67] ],
          [ [-.55,.67],[-.39,.76],[.39,.76],[.55,.67] ],
          [ [-.55,.67],[-.4,.53],[-.37,.45],[0,.41],[.37,.45],[.4,.53],[.55,.67] ],
          [ [0,.31],[.04,.42],[.37,.45],[.4,.53],[.55,.67] ],
          [ [.55,.67],[.89,.67] ],
        ].map(yol => new T.CatmullRomCurve3(yol.map(([x,y]) => new T.Vector3(x,y,0))));
        for (const i of [0,1,4]) put(G,new T.Mesh(new T.TubeGeometry(yollar[i],48,.042,12,false),govde));
        for (const yon of [-1,1]) {
          const dirsek = new T.CatmullRomCurve3([ [.55,.67],[.47,.62],[.42,.58],[.4,.53] ]
            .map(([x,y]) => new T.Vector3(yon*x,y,0)));
          put(G,new T.Mesh(new T.TubeGeometry(dirsek,20,.042,12,false),govde));
        }
        const halka = new T.TorusGeometry(.044,.009,10,28);
        for (const x of [-.87,.87,-.55,.55]) {
          put(G,new T.Mesh(halka,MAT.chrome),x,.67,0,0,Math.PI/2,0);
        }
        // Saydam kesitte üst parçaların zemine düşen gölgeleri iç yapı gibi görünmesin.
        G.traverse(parca => { if (parca.isMesh) parca.castShadow = parca === taban; });
        const tane = new T.SphereGeometry(.014,10,8), gaz = std(0x347feb,.35), ajan = std(0xe09119,.4);
        const konum = new T.Vector3(), matris = new T.Matrix4();
        function dizi(yol,malzeme,ofset=0) {
          const grup = new T.InstancedMesh(tane,malzeme,40);
          grup.frustumCulled = false; G.add(grup);
          return (n,t) => {
            grup.count = n;
            for (let i=0;i<n;i++) {
              yol.getPointAt((t*.24+i/n+ofset)%1,konum);
              matris.makeTranslation(konum.x,konum.y,konum.z+ofset*.1);
              grup.setMatrixAt(i,matris);
            }
            grup.instanceMatrix.needsUpdate = true;
          };
        }
        const ciz = yollar.map((y,i) => dizi(y,i===3 ? ajan : gaz));
        const cikis = dizi(yollar[4],ajan,.2);
        return { upd(dt,t,p) {
          const pay = p.oran/(1+p.oran), svp = ajanlar[p.secim][0], buhar = pay*svp/(101.3-svp);
          kadran.rotation.y = -1 + p.oran;
          const adet = [7, Math.round(22*(1-pay)), Math.round(32*pay), Math.ceil(35*buhar), 7];
          ciz.forEach((g,i)=>g(adet[i],t)); cikis(Math.ceil(10*buhar),t);
        } };
      },
    });
  };

  VIZ.fk12_telafi = el => SEKIL.sahne(el, {
    ...boyut, baslik: 'Asiento de la válvula y elemento sensible a la temperatura',
    secenek: sec('Elemento', [ ['cubuk','Varilla metálica'],['koruk','Fuelle con líquido'],['serit','Banda bimetálica'] ]),
    param: [{id:'isi',ad:'Calentamiento relativo',min:0,max:1,adim:.1,deger:.5}],
    ciz(S,t,p) {
      const u = p.isi, serit = p.secim === 'serit', koruk = p.secim === 'koruk';
      // Alttaki tek açıklık bütün gazı hazneye taşır. Isınma elemanı yatağa yaklaştırır.
      const ucY = 128 + 27*u, yatakY = 163;
      let s = bicim(S,'M22 99 H137 V46 Q137 36 148 36 H184 Q196 36 196 47 V99 H332 V111 H190 V52 H145 V111 H22Z','basic-soft','muted');
      s += bicim(S,'M22 172 H143 L157 163 H179 L192 172 H332 V183 H22Z','basic-soft','muted');
      if (serit) {
        s += bicim(S,'M145 52 H154 V69 H145Z','muted');
        s += bicim(S,`M150 65 Q158 68 170 ${ucY-48}`,'none','basic',7) +
          bicim(S,`M146 67 Q153 71 165 ${ucY-48}`,'none','warn',5);
      } else {
        s += bicim(S,'M147 48 H187 V59 H147Z','muted');
        if (koruk) {
          const sag = Array.from({length:15},(_,i)=>[i%2?185:180,59+(ucY-107)*i/14]);
          const sol = sag.map(([x,y])=>[334-x,y]).reverse();
          s += S.cizgi([...sag,...sol,sag[0]],{dolgu:'clin-soft',renk:'clin'});
        } else {
          s += bicim(S,`M160 59 H174 V${ucY-48} H160Z`,'basic-soft','basic');
        }

      }
      s += bicim(S,`M160 ${ucY-48} H174 V${ucY-8} L170 ${ucY} H164 L160 ${ucY-8}Z`,'muted');
      s += bicim(S,'M138 99 H158 V110 H138Z M176 99 H196 V110 H176Z','basic-soft','muted');
      const gecis = (ucY+yatakY)/2;
      const yol = [ [24,137],[107,137],[143,gecis],[168,gecis],[188,gecis],[215,143],[332,143] ];
      s += akis(S,yol,t,'basic',Math.round(12-6*u));
      return s + etiket(S,62,92,'Gas portador') + etiket(S,290,92,'A la cámara →') +
        etiket(S,170,211,serit?'Banda bimetálica':koruk?'Fuelle con líquido':'Varilla metálica');
    },
    metin: p => ({cubuk:'Al alargarse la varilla calentada, la punta de la válvula se acerca al asiento.',koruk:'Al dilatarse el líquido del fuelle, los pliegues se abren y la punta de la válvula avanza.',serit:'La distinta dilatación de las dos capas curva la banda y cambia la abertura por la que puede pasar el gas.'})[p.secim]+' Al subir la temperatura, disminuye la proporción de flujo que necesita la cámara. [[K6 s. 215–216]]',
  });

  // SVP eğrisi: ln SVP, 1/T ile doğrusal kabul edilerek her ajanın iki kaynak noktasından (20 °C ve normal kaynama noktası) geçirilir; ara değerler kitapta sayısal verilmez.
  const svpEgri = ([svp,kay]) => { const a = 1/293.15, b = 1/(kay+273.15), m = Math.log(101.3/svp)/(b-a); return T => T > kay ? NaN : svp*Math.exp(m*(1/(T+273.15)-a)); };
  VIZ.fk12_ajan = el => SEKIL.grafik(el, {
    vb:[640,310], vbDar:[360,300], baslik:'Temperatura y presión de vapor saturado',
    x:{min:16,max:64,ad:'Temperatura (°C)',adimlar:[20,40,60]},
    y:{min:0,max:118,ad:'PVS (kPa)',adimlar:[0,50,100]},
    secenek:sec('Agente',Object.keys(ajanlar).map(a=>[a,a])),
    yatay:()=>[{y:101.3,ad:'Presión atmosférica'}],
    egriler:Object.keys(ajanlar).flatMap(a => [
      { f:svpEgri(ajanlar[a]), renk:'muted', w:1.5, goster:p=>p.secim!==a },
      { f:svpEgri(ajanlar[a]), renk:'accent', w:3.5, goster:p=>p.secim===a },
    ]),
    ek:(S,p,X,Y)=>S.t(X(61),Y(17),p.secim,{a:'end',c:'k b',renk:'accent'}),
    noktalar:p=>[{x:20,y:ajanlar[p.secim][0],renk:'basic'},{x:ajanlar[p.secim][1],y:101.3,renk:'warn'}],
    okuma:p=>`La PVS de ${p.secim} a 20 °C es ${tr(ajanlar[p.secim][0])} kPa. A ${tr(ajanlar[p.secim][1])} °C, la PVS alcanza la presión atmosférica (101,3 kPa) y el agente hierve. [[K6 s. 212]] [[K6 s. 216–217]] La PVS aumenta con la temperatura. [[K6 s. 215]] [[K6 s. 217]] Los valores intermedios se han calculado de forma aproximada a partir de estos dos puntos de referencia. [[K6 s. 216–217]]`,
  });

  VIZ.fk12_sunum = el => SEKIL.sahne(el, {
    ...boyut, baslik:'Punto donde el agente se une al gas fresco',
    secenek:sec('Método',[ ['enj','Inyección directa'],['cift','Doble circuito'] ]),
    param:[{id:'akim',ad:'Flujo relativo de gas fresco',min:1,max:3,adim:1,deger:1}],
    ciz(S,t,p) {
      const cift = p.secim==='cift', ana = [ [20,174],[340,174] ], hiz = .12*p.akim;
      let s = boru(S,ana,29);
      s += bicim(S,'M74 157 V143 H94 V157 M82 143 V130 M70 130 H94','none','muted',4) +
        bicim(S,'M74 159 L91 181 L86 185 L69 163Z','muted');
      const x = cift ? 255 : 222;
      s += bicim(S,`M${x-29} 82 V50 Q${x-29} 35 ${x} 35 Q${x+29} 35 ${x+29} 50 V82 Q${x+29} 96 ${x} 96 Q${x-29} 96 ${x-29} 82Z`,'paper');
      s += bicim(S,`M${x-26} 70 Q${x-14} 66 ${x} 70 T${x+26} 70 V82 Q${x+26} 92 ${x} 92 Q${x-26} 92 ${x-26} 82Z`,'warn-soft','warn');
      if (cift) {
        const yan = [ [280,52],[316,52],[316,174] ];
        s += boru(S,yan,11) + akis(S,yan,t,'warn',4+p.akim,hiz);
        s += bicim(S,'M306 94 L326 108 V94 L306 108Z','paper','clin');
        s += bicim(S,'M231 101 q4 -7 8 0 t8 0 t8 0 t8 0 t8 0','none','warn',3);
        s += S.cizgi([ [119,160],[119,113],[143,113] ],{kesik:true,renk:'muted'}) +
          S.cizgi([ [316,140],[166,140],[166,131] ],{kesik:true,renk:'muted'}) +
          S.ok([ [183,111],[212,111],[212,121],[294,121],[302,105] ],{kesik:true,renk:'clin'});
        s += S.daire(163,111,19,{dolgu:'paper',renk:'clin'}) + bicim(S,'M150 114 Q156 103 163 112 T177 108','none','clin');
        s += etiket(S,120,82,'Transductor') + etiket(S,241,21,'39 °C · 200 kPa');
      } else {
        s += boru(S,[ [x,96],[x,133] ],14) + bicim(S,'M208 133 H236 L226 155 H218Z','muted');
        for (let i=0;i<3+p.akim;i++) {
          const a = i/(2+p.akim);
          s += akis(S,[ [222,156],[213+31*a,165],[219+43*a,180] ],t+i,'warn',2,hiz*2);
        }
        s += etiket(S,222,22,'Agente líquido') + etiket(S,283,139,'Boquilla');
      }
      s += akis(S,ana,t,'basic',8+p.akim*2,hiz);
      s += akis(S,[ [cift?316:249,176],[340,176] ],t+.3,'warn',cift?2:4,hiz);
      return s + etiket(S,65,210,'Gas fresco') + etiket(S,295,210,'Mezcla →');
    },
    metin:p=>p.secim==='cift'?'El desflurano se mantiene en la cámara a 39 °C y 200 kPa. [[K6 s. 218]] El vapor de la cámara calentada llega por una rama aparte. El transductor mide la diferencia de presión entre ambas ramas y controla la válvula de corrección de la rama de vapor. [[K6 s. 218–219]]':'La válvula graduada regula el flujo de gas fresco. Cuando el flujo aumenta, la boquilla pulveriza más líquido y se mantiene la concentración administrada. [[K6 s. 218]]',
  });

  VIZ.fk12_kesit = (el) => SEKIL.cizim(el, {
    baslik: 'Corte del vaporizador de derivación variable', giris: 'Mientras el gas portador atraviesa la cámara, el gas de la derivación sigue el canal superior. [[K6 s. 213–214]]',
    gorunumler: [{ ad: 'Plenum', resim: '../img/fizik/12-plenum.webp', en: 1024, boy: 525, noktalar: [
      nokta(90, 155, 'Entrada del gas fresco', 'La presión positiva de la máquina hace pasar el gas por el vaporizador. [[K6 s. 214]]'),
      nokta(490, 157, 'Canal de derivación', 'Una parte del gas fresco va a la salida sin pasar por la cámara. [[K6 s. 213]]'),
      nokta(495, 315, 'Cámara de vaporización', 'Aquí se añade vapor anestésico al gas portador. [[K6 s. 213–214]]'),
      nokta(315, 354, 'Mecha', 'La mecha que absorbe el líquido amplía la superficie de evaporación. [[K6 s. 214]]'),
      nokta(535, 445, 'Agente líquido', 'El vapor arrastrado se repone desde el depósito de líquido. [[K6 s. 214]]'),
      nokta(595, 79, 'Carcasa metálica', 'La carcasa conduce calor del entorno al anestésico. [[K6 s. 215]]'),
      nokta(943, 155, 'Salida de la mezcla', 'El gas de la derivación y el procedente de la cámara se unen y van al paciente. [[K6 s. 213]]'),
    ] }],
  });

  VIZ.fk12_boyle = (el) => SEKIL.cizim(el, {
    baslik: 'Botella de Boyle y baño de agua tibia', giris: 'La cubierta dirige el gas entrante hacia la superficie del líquido. [[K6 s. 214]]',
    gorunumler: [{ ad: 'Botella de Boyle', resim: '../img/fizik/12-boyle.webp', en: 1024, boy: 1121, noktalar: [
      nokta(509, 122, 'Pistón de ajuste manual', 'El movimiento del pistón determina cuánto se acerca el gas a la superficie del líquido. [[K6 s. 214]]'),
      nokta(496, 790, 'Cubierta direccional', 'La cubierta hace pasar el gas sobre el líquido volátil. [[K6 s. 214]]'),
      nokta(573, 933, 'Anestésico líquido', 'El agente pierde calor al evaporarse dentro de la botella. [[K6 s. 214]]'),
      nokta(167, 899, 'Baño de agua tibia', 'La botella podía colocarse en agua tibia para compensar la pérdida de calor por evaporación. [[K6 s. 214–215]]'),
    ] }],
  });

  VIZ.fk12_doygunluk = (el) => SEKIL.grafik(el, {
    vb: [640, 315], vbDar: [360, 290], baslik: 'Presión parcial y porcentaje en el gas de la cámara',
    x: { min: 21, max: 88.5, ad: 'Presión parcial del agente (kPa)', adimlar: [21, 33, 88.5] },
    y: { min: 0, max: 100, ad: 'Vapor en la cámara (%)', adimlar: [0, 50, 100] },
    param: [{ id: 'kismi', ad: 'Presión parcial del vapor', min: 21, max: 88.5, adim: 0.1, deger: 21, birim: 'kPa' }],
    egriler: [{ f: (basinc) => 100 * basinc / 101.3 }],
    noktalar: (p) => [{ x: p.kismi, y: 100 * p.kismi / 101.3 }],
    okuma: (p) => 'A la presión parcial seleccionada, la proporción de vapor en el gas de la cámara se calcula en aproximadamente ' + tr(100 * p.kismi / 101.3) + '%. [[K6 s. 216–217]] [[K6 s. 219]]',
  });

  // C / C₀ = P₀ / P. İki eksen de deniz seviyesi değerine göre normalleştirilir.
  const bagil = (basincYuzdesi) => 10000 / basincYuzdesi;
  VIZ.fk12_basinc = (el) => SEKIL.grafik(el, {
    vb: [640, 310], vbDar: [360, 290], baslik: 'Presión ambiente y concentración relativa de vapor',
    x: { min: 50, max: 200, ad: 'Presión (% del nivel del mar)', adimlar: [50, 100, 200] },
    y: { min: 50, max: 200, ad: 'Concentración relativa (%)', adimlar: [50, 100, 200] },
    param: [{ id: 'oran', ad: 'Presión respecto al nivel del mar', min: 50, max: 200, adim: 1, deger: 100, birim: '%' }],
    egriler: [{ f: bagil }], noktalar: (p) => [{ x: p.oran, y: bagil(p.oran) }],
    okuma: (p) => 'Con una presión ambiente de ' + tr(101.3 * p.oran / 100) + ' kPa, y considerando el nivel del mar como 100%, la concentración relativa a la misma presión parcial es de ' + tr(bagil(p.oran)) + '%. [[K6 s. 219]]',
  });
})();
