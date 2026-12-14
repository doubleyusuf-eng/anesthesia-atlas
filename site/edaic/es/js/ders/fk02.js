(function () {
  'use strict';
  const VIZ = window.VIZ;
  const ortada = { a: 'middle', c: 'b' };
  const secim = (ad, liste) => ({ id: 'secim', ad, liste: liste.map(([d, ad]) => ({ d, ad })) });
  const boyut = h => ({ vb: [640, h], vbDar: [360, h] });
  const sayi = n => n.toLocaleString('es-ES', { maximumFractionDigits: 2 });
  const nokta = (x, y, ad, metin) => ({ x, y, ad, metin });

  // Boya geçişleri parça yüzeyini, kontur ise kesitteki sınırı belirtir.
  const yol = (d, fill, stroke = 'none', w = 1) =>
    `<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"/>`;
  const grup = (transform, body) => `<g transform="${transform}">${body}</g>`;
  const tasima = (x, y, body) => grup(`translate(${x} ${y})`, body);
  const boya = id => `url(#fk02-${id})`;
  function gecis(S, id, renkler, radyal = false) {
    const tip = radyal ? 'radialGradient' : 'linearGradient';
    const yon = radyal ? 'cx="36%" cy="30%" r="75%"' : 'x2="0" y2="1"';
    const duraklar = renkler.map((r,i) =>
      `<stop offset="${i/(renkler.length-1)}" stop-color="${S.renk(r)}"/>`).join('');
    return `<defs><${tip} id="fk02-${id}" ${yon}>${duraklar}</${tip}></defs>`;
  }

  VIZ.fk02_hareket = el => SEKIL.sahne(el, {
    ...boyut(302), baslik: 'Vista superior de la rotonda y dos vectores unidos al vehículo', hareket: true, sure: 12,
    param: [{ id:'konum', ad:'Posición inicial (fracción de vuelta)', min:0, max:1, adim:0.01, deger:0 }],
    ciz(S,t,{konum}) {
      const c = S.w/2, y = 143, r = 84, derece = (konum+t/12)*360;
      const tasit = yol('M-19 -7 Q-18 -11 -10 -11 H11 Q20 -10 21 -4 V5 Q19 11 10 11 H-11 Q-20 10 -19 5Z', S.renk('accent'), S.renk('ink'), 1.4)
        + yol('M6 -9 Q12 -6 12 0 Q12 6 6 9 L3 6 V-6Z M-11 -7 L-7 -6 V6 L-11 7Z',S.renk('paper'))
        + yol('M-4 -8 H3 V8 H-4 Q-7 0 -4 -8Z',S.renk('accent-soft'));
      let zemin = '';
      for (const a of [0,90,180,270]) zemin += grup('rotate('+a+')',
        yol('M-19 -123 V-91 H19 V-123',S.renk('chip'),S.renk('line'),2)
        + yol('M0 -121 V-113', 'none',S.renk('muted'),2));
      return tasima(c,y,zemin + S.daire(0,0,106,{dolgu:'chip',renk:'line',w:2})
        + `<circle r="${r}" fill="none" stroke="${S.renk('muted')}" stroke-dasharray="9 9"/>`
        + S.daire(0,0,63,{dolgu:'ok-soft',renk:'line',w:3})
        + grup(`rotate(${derece}) translate(0 ${-r})`, tasit
          + S.ok([ [0,0],[60,0] ],{renk:'accent',w:4})
          + S.ok([ [0,0],[0,52] ],{renk:'clin',w:3,kesik:true})))
        + S.t(c,290,'Velocidad tangencial   ·   Flecha discontinua: fuerza neta',ortada);
    },
    metin: () => 'Mientras el vehículo gira a 20 km/h, la longitud de la flecha de velocidad permanece constante. La fuerza neta se dirige al centro de la rotonda. [[K6 s. 30]]',
  });

  VIZ.fk02_agirlik = el => SEKIL.grafik(el, {
    ...boyut(255), baslik: 'Rectas de peso frente a masa para la Tierra y la Luna',
    x: { min: 0, max: 70, ad: 'Masa (kg)', adimlar: [0,70] },
    y: { min: 0, max: 700, ad: 'Peso (N)', adimlar: [0,700] },
    param: [{ id: 'm', ad: 'Masa', min: 1, max: 70, adim: 1, deger: 70, birim: 'kg' }],
    egriler: [
      { ad: 'Tierra', f: m => m*9.81, renk: 'accent' },
      { ad: 'Luna', f: m => m*1.62, renk: 'clin', kesik: true },
    ],
    noktalar: ({ m }) => [{ x: m, y: m*9.81 }, { x: m, y: m*1.62, renk: 'clin' }],
    okuma: ({ m }) => `Para <b>${m} kg</b>, el peso es de ${sayi(m*9.81)} N en la Tierra y de ${sayi(m*1.62)} N en la Luna. [[K6 s. 31–32]]`,
  });

  VIZ.fk02_raptiye = el => SEKIL.cizim(el, {
    baslik: 'Corte lateral de una chincheta y de la tabla',
    giris: 'Seleccione la superficie ancha donde se aplica la fuerza y la superficie estrecha que obliga a la tabla a deformarse. [[K6 s. 32]]',
    gorunumler: [{ ad: 'Lateral', resim: '../img/fizik/02-raptiye.webp', en: 1024, boy: 683, noktalar: [
      nokta(527,208,'Pulgar','El pulgar aplica la fuerza presionando la parte posterior de la chincheta. [[K6 s. 32]]'),
      nokta(356,289,'Cabeza de chincheta','La cabeza ancha ofrece al pulgar un área de contacto amplia. [[K6 s. 32]]'),
      nokta(512,576,'Punta afilada','La fuerza transmitida a la tabla actúa sobre un área muy pequeña y genera una presión alta. [[K6 s. 32]]'),
      nokta(679,625,'Tabla','La superficie de la tabla se deforma por la presión que aplica la punta. [[K6 s. 32]]'),
    ] }],
  });

  VIZ.fk02_alan = el => SEKIL.grafik(el, {
    ...boyut(245), baslik: 'Área de contacto y presión con fuerza constante',
    x: { min: 0.5, max: 1, ad: 'Área / área inicial', adimlar: [0.5,1] },
    y: { min: 0, max: 2, ad: 'Presión / presión inicial', adimlar: [0,1,2] },
    param: [{ id: 'alan', ad: 'Área de contacto relativa', min: 0.5, max: 1, adim: 0.01, deger: 1 }],
    egriler: [{ f: a => 1/a }],
    noktalar: ({ alan }) => [{ x: alan, y: 1/alan }],
    okuma: ({ alan }) => `Cuando el área de contacto es ${sayi(alan)} veces el área inicial, la presión es ${sayi(1/alan)} veces el valor inicial. [[K6 s. 32]]`,
  });

  VIZ.fk02_valf = el => SEKIL.cizim(el, {
    baslik: 'Contacto entre el muelle y el diafragma en una válvula de presión con muelle',
    giris: 'Seleccione el muelle y el diafragma y observe en cada uno la relación entre presión y fuerza. [[K6 s. 32–33]]',
    gorunumler: [{ ad: 'Corte del mecanismo', resim: '../img/fizik/02-valf.webp', en: 1024, boy: 525, noktalar: [
      nokta(515,171,'Muelle','Dentro de los límites elásticos, la desviación del muelle respecto de su longitud de equilibrio determina la magnitud de la fuerza restauradora. [[K6 s. 32–33]]'),
      nokta(270,324,'Diafragma','La presión aplicada a la superficie del diafragma da lugar a una fuerza; las válvulas con diafragma y muelle aprovechan la ley de Hooke. [[K6 s. 32–33]]'),
    ] }],
  });

  VIZ.fk02_yay = el => SEKIL.sahne(el, {
    ...boyut(218), baslik:'Posición del extremo de un muelle helicoidal y su fuerza restauradora',
    param:[{id:'x',ad:'Desplazamiento relativo',min:-1,max:1,adim:0.05,deger:0.5}],
    ciz(S,t,{x}) {
      const sol=S.dar?44:95, denge=S.w*0.62, uc=denge+x*S.w*0.19;
      const govde=S.renk('muted'), isik=S.renk('paper');
      let tel='';
      for(let i=0;i<=240;i++) {
        const u=i/240, aci=u*Math.PI*16;
        tel += (i?'L':'M') + (sol+14+(uc-sol-28)*u+12*(Math.cos(aci)-1)).toFixed(1)+' '+(103-23*Math.sin(aci)).toFixed(1);
      }
      return gecis(S,'metal',['ink','line','paper','muted','ink'])
        + S.cizgi([ [sol-18,103],[S.w-22,103] ],{renk:'line',kesik:true})
        + yol(`M${sol-14} 60 h14 v86 h-14z`,boya('metal'),govde,2)
        + yol(`M${sol} 103 h14 M${uc-14} 103 h14`,'none',govde,6)
        + yol(tel,'none',govde,6)+yol(tel,'none',isik,1.3)
        + yol(`M${uc-4} 87 h8 v32 h-8z`,boya('metal'),govde,1.5)
        + S.cizgi([ [denge,48],[denge,182] ],{renk:'muted',kesik:true})
        + S.t(denge,32,'Posición de equilibrio',ortada)
        + (x ? S.ok([ [uc,152],[denge,152] ],{renk:'clin',w:3}) : '')
        + S.t(S.w/2,203,'Fuerza restauradora   F = −kx',ortada);
    },
    metin: ({x}) => (x<0?'El muelle comprimido empuja su extremo hacia la derecha.':x>0?'El muelle estirado tira de su extremo hacia la izquierda.':'En la longitud de equilibrio, la fuerza restauradora es cero.')+' [[K6 s. 32–33]]',
  });

  function eritrosit(S,x,y,aci,uzun,kalin) {
    return grup(`translate(${x} ${y}) rotate(${aci}) scale(${uzun} ${kalin})`,
      yol('M-11 0 C-12 -8 10 -10 12 -2 C15 7 -5 12 -11 3Z',S.renk('crit'),S.renk('ink'),0.7)
      + yol('M-6 1 C-5 -4 7 -5 7 -1 C5 4 -4 6 -6 1Z',S.renk('crit-soft'))
      + yol('M-5 1 Q0 -2 5 -1','none',S.renk('crit'),1.4));
  }

  function damar(S,id,kapanma,hucreler) {
    const c=S.w/2, kenar=c-12, omuz=kenar*0.68;
    function sinir(yon) {
      const y=107+yon*35, ic=107+yon*35*(1-kapanma);
      return `M12 ${y} H${c-omuz} C${c-omuz*.42} ${y} ${c-omuz*.38} ${ic} ${c} ${ic} S${c+omuz*.42} ${y} ${c+omuz} ${y} H${S.w-12}`;
    }
    const ust=sinir(-1), alt=sinir(1);
    // Simetrik alt konturu sağdan sola döndürerek kapalı lümen oluştur.
    const ic=107+35*(1-kapanma);
    const kapali=ust+` V142 H${c+omuz} C${c+omuz*.42} 142 ${c+omuz*.38} ${ic} ${c} ${ic} S${c-omuz*.42} 142 ${c-omuz} 142 H12Z`;
    return gecis(S,id,['crit-soft','paper','crit-soft'])
      + `<defs><clipPath id="fk02-${id}-ic"><path d="${kapali}"/></clipPath></defs>`
      + yol(kapali,boya(id))
      + `<g clip-path="${boya(id+'-ic')}">${hucreler}</g>`
      + [ust,alt].map((d,i)=> {
        const yon=i?1:-1;
        return tasima(0,yon*4,yol(d,'none',S.renk('clin'),9))
          + tasima(0,yon*5,yol(d,'none',S.renk('clin-soft'),3));
      }).join('');
  }

  VIZ.fk02_kan = el => SEKIL.sahne(el, {
    ...boyut(194), baslik:'Movimiento de los eritrocitos en un vaso',hareket:true,
    secenek:secim('Flujo',[ ['yavas','Flujo lento'],['hizli','Flujo rápido'] ]),
    ciz(S,t,{secim}) {
      const hizli=secim==='hizli', uzunluk=S.w+88;
      let kan='';
      for(let i=0;i<Math.ceil(uzunluk/66);i++) {
        const x=(i*75+t*(hizli?59:16))%uzunluk-44;
        if(hizli) {
          for(let j=0;j<3;j++) kan+=eritrosit(S,x+j*19,86+j*20,-4,1.45,0.60);
        } else {
          for(let j=0;j<4;j++) kan+=eritrosit(S,x+j*6,99+(i%2)*15+j*1.5,-56,1,0.77);
        }
      }
      return damar(S,'kan',0,kan)+S.ok([ [28,42],[S.w-30,42] ],{renk:'basic',w:2})
        +S.t(S.w/2,181,hizli?'Eritrocitos alineados con el flujo':'Agregados de eritrocitos',ortada);
    },
    metin:({secim})=>(secim==='yavas'?'Los eritrocitos se agrupan al intentar pasar unos sobre otros y espesan la sangre.':'En el flujo rápido, los eritrocitos se alargan y se alinean, y la viscosidad disminuye.')+' [[K6 s. 34]]',
  });

  VIZ.fk02_yuzey = el => SEKIL.sahne(el, {
    ...boyut(250), baslik:'Atracciones que actúan sobre una molécula de agua en un corte de una gota',
    secenek:secim('Molécula',[ ['ust','Superficie'],['ic','Interior'] ]),
    ciz(S,t,{secim}) {
      const ust=secim==='ust', x=S.w/2, y=ust?55:136;
      function molekul(dx,dy,vurgu=false) {
        return tasima(dx,dy,S.daire(-7,-6,4,{renk:'basic',dolgu:'paper'})
          +S.daire(7,-6,4,{renk:'basic',dolgu:'paper'})
          +S.daire(0,0,7,{renk:vurgu?'accent':'basic',dolgu:vurgu?'accent':'basic-soft'}));
      }
      let cevre='';
      for(let i=0;i<8;i++) {
        const a=i*Math.PI/4, dx=Math.cos(a), dy=Math.sin(a);
        if(ust && dy < -0.01) continue;
        const ky=y+dy*54+(ust && Math.abs(dy)<0.01 ? 13 : 0);
        cevre+=molekul(x+dx*54,ky)
          +S.ok([ [x+dx*13,y+dy*13],[x+dx*38,y+(ky-y)*0.70] ],{renk:'basic',w:2});
      }
      return gecis(S,'damla',['paper','basic-soft','line'],true)
        +tasima(x,0,yol('M0 47 C55 47 101 86 101 135 C101 184 55 221 0 221 C-55 221 -101 184 -101 135 C-101 86 -55 47 0 47Z',boya('damla'),S.renk('basic'),2))
        +cevre+molekul(x,y,true)
        +(ust ? S.ok([ [x,y+12],[x,y+48] ],{renk:'accent',w:4}) : '')
        +S.t(x,31,'Gota de agua en corte',ortada)
        +S.t(x,241,ust?'Atracción neta hacia dentro':'En el interior, las moléculas vecinas atraen en todas direcciones',ortada);
    },
    metin:({secim})=>(secim==='ust'?'En la superficie, las moléculas vecinas del lado del líquido atraen la molécula hacia dentro. La tensión superficial, en cambio, actúa paralela a la superficie.':'En el interior, la molécula está rodeada de moléculas de agua que la atraen en todas direcciones.')+' [[K6 s. 35–36]]',
  });

  const basinc = (rMm, T, katsayi) => katsayi*T/(rMm/1000);
  VIZ.fk02_laplace = el => SEKIL.grafik(el, {
    ...boyut(280), baslik: 'Diferencia de presión y radio con tensión constante',
    x: { min: 0.05, max: 0.1, ad: 'Radio (mm)', adimlar: [0.05,0.1] },
    y: { min: 0, max: 800, ad: 'Diferencia de presión (Pa)', adimlar: [0,400,800] },
    param: [{ id: 'r', ad: 'Radio', min: 0.05, max: 0.10, adim: 0.001, deger: 0.1, birim:'mm' }],
    egriler: [
      { ad: 'Esfera', f: r => basinc(r,0.02,2), renk:'accent', adYer:0.49 },
      { ad: 'Cilindro', f: r => basinc(r,0.02,1), renk:'clin', kesik:true, adYer:0.55 },
    ],
    noktalar: ({ r }) => [{ x:r,y:basinc(r,0.02,2) },{ x:r,y:basinc(r,0.02,1),renk:'clin' }],
    okuma: ({ r }) => `Con T = 0,02 N/m y r = ${r.toFixed(3).replace('.',',')} mm, ΔP es de ${sayi(basinc(r,0.02,2))} Pa en la esfera y de ${sayi(basinc(r,0.02,1))} Pa en el cilindro. [[K6 s. 36–37]] [[K6 s. 39–40]]`,
  });

  VIZ.fk02_kapanma = el => SEKIL.sahne(el, {
    ...boyut(215),baslik:'Corte longitudinal de un vaso sometido a presión',hareket:true,
    secenek:secim('Estado del vaso',[ ['acik','Luz abierta'],['kapali','Cierre crítico'] ]),
    ciz(S,t,{secim}) {
      const kapali=secim==='kapali', c=S.w/2;
      let kan='';
      for(let i=0;i<Math.ceil(S.w/43)+1;i++){
        const x=(i*43+(kapali?0:t*47))%(S.w+40)-20;
        if(!kapali || Math.abs(x-c)>S.w*0.18) kan+=eritrosit(S,x,106+Math.sin(i*2)*13,-13,0.95,0.73);
      }
      return damar(S,'damar',kapali?1:0,kan)
        +(kapali ? S.ok([ [c,45],[c,94] ],{renk:'accent',w:4})+S.ok([ [c,168],[c,121] ],{renk:'accent',w:4})
          : S.ok([ [c-52,45],[c+52,45] ],{renk:'basic',w:3}))
        +S.t(c,26,kapali?'Compresión externa':'Sentido del flujo',ortada)
        +S.t(c,201,kapali?'Las paredes se tocan · el flujo se detiene':'Paso abierto en toda la luz',ortada);
    },
    metin:({secim})=>(secim==='kapali'?'La presión fuera del vaso supera a la interna. Cuando las paredes se cierran por completo, cesa el paso de sangre.':'Los eritrocitos pasan por la luz abierta.')+' [[K6 s. 36–37]]',
  });

  VIZ.fk02_alveol = el => SEKIL.sahne(el, {
    ...boyut(260), baslik:'Presiones de inflado en dos alvéolos comunicados',hareket:true,
    secenek:secim('Surfactante',[ ['yok','Sin surfactante'],['var','Con surfactante'] ]),
    ciz(S,t,{secim}) {
      const varMi=secim==='var', c=S.w/2, ara=S.dar?85:128, r=32;
      let svg=gecis(S,'kese',['paper','basic-soft','clin-soft'],true);
      const hava=`M${c-ara} 128 V81 Q${c-ara} 64 ${c-ara+18} 64 H${c+ara-18} Q${c+ara} 64 ${c+ara} 81 V112`;
      svg+=yol(hava,'none',S.renk('clin'),18)+yol(hava,'none',S.renk('basic-soft'),13);
      for(const [x,rad,etiket,olcu] of [ [c-ara,r,varMi?'1':'15','0,005 mm'],[c+ara,2*r,varMi?'1':'7,5','0,01 mm'] ]) {
        const d=`M-7 ${-rad-9} Q-6 ${-rad+1} -13 ${-rad+3} A${rad} ${rad} 0 1 0 13 ${-rad+3} Q6 ${-rad+1} 7 ${-rad-9}`;
        svg+=tasima(x,154,yol(d,boya('kese'),S.renk('clin'),3));
        if(varMi) for(let i=0;i<(rad===r?14:19);i++){
          const a=0.08*Math.PI+i*(0.84*Math.PI/(rad===r?13:18));
          svg+=S.daire(x+(rad-5)*Math.cos(a),155+(rad-5)*Math.sin(a),2.4,{dolgu:'basic',renk:'basic'});
        }
        svg+=S.t(x,159,etiket,ortada)+S.t(x,245,'r = '+olcu,ortada);
      }
      if(!varMi) svg+=S.akis([ [c-ara,113],[c-ara,65],[c+ara,65],[c+ara,84] ],t,{n:5,hiz:0.28,r:3,renk:'accent'})
        + S.ok([ [c-23,64],[c+23,64] ],{renk:'accent',w:2});
      return svg+S.t(c,29,'Presión de inflado (mmHg)',ortada);
    },
    metin:({secim})=>(secim==='var'?'El surfactante está más concentrado en el saco pequeño. La presión de inflado de los dos sacos es de aproximadamente 1 mmHg.':'Con la misma tensión superficial, la presión es de unos 15 mmHg en el saco pequeño y de 7,5 mmHg en el grande. El aire se dirige al saco grande.')+' [[K6 s. 38–39]]',
  });

  const labParam=[
    {id:'r',ad:'Radio del saco izquierdo',min:0.05,max:0.10,adim:0.001,deger:0.05,birim:'mm'},
    {id:'T',ad:'Tensión superficial del saco izquierdo',min:0.01,max:0.02,adim:0.001,deger:0.02,birim:'N/m'},
  ];
  const solBasinc=p=>basinc(p.r,p.T,2);
  function labOkuma(p) {
    const sol=solBasinc(p), sag=basinc(0.10,0.02,2);
    const akis=Math.abs(sol-sag)<0.00001?'Las presiones son iguales; no hay flujo neto.':sol>sag?'El aire va de izquierda a derecha.':'El aire va de derecha a izquierda.';
    return `Saco izquierdo ${sayi(sol)} Pa, saco derecho ${sag} Pa. ${akis} En el saco derecho, r = 0,10 mm y T = 0,02 N/m son constantes. [[K6 s. 39–40]]`;
  }

  VIZ.fk02_laplace3b = el => SEKIL.uc(el, {
    baslik:'Presión de Laplace en dos sacos comunicados',param:labParam,
    gorus:{target:[0,0.41,0],dist:2.12,theta:0.15,phi:1.32,groundR:1.22,fitAspect:1.65},
    kur(K,G,A) {
      const {THREE,std,put,cylG,glass}=K;
      const h=0.39, x=0.41, rMax=0.25;
      const kopru=put(G,new THREE.Mesh(cylG(0.033,0.033,2*x,32,true),glass(0xaed9df,0.36)),0,h,0,0,0,Math.PI/2);
      const kabuk=std(0xd07868,0.27,0,{transparent:true,opacity:0.82,side:THREE.DoubleSide});
      // Meridyeni döndürerek küresel gövdeyi kısa bir açık boyuna bağla.
      const profil=[];
      for(let i=0;i<=32;i++){
        const aci=Math.PI*i/36;
        profil.push(new THREE.Vector2(Math.sin(aci),-Math.cos(aci)));
      }
      profil.push(new THREE.Vector2(0.20,1.02),new THREE.Vector2(0.14,1.12),new THREE.Vector2(0.14,1.20));
      const kese=new THREE.LatheGeometry(profil,56);
      const sol=put(G,new THREE.Mesh(kese,kabuk),-x,h,0,0,0,-Math.PI/2);
      const sag=put(G,new THREE.Mesh(kese,kabuk),x,h,0,0,0,Math.PI/2);
      sag.scale.setScalar(rMax);
      const yolcu=new THREE.SphereGeometry(0.014,16,12), mavi=std(0x176ba4,0.28);
      const hava=Array.from({length:7},()=>put(G,new THREE.Mesh(yolcu,mavi),0,h,0));
      const solEt=A.etiket('',[-x,0.77,0]), sagEt=A.etiket('400 Pa',[x,0.77,0]);
      return {upd(dt,t,p) {
        const rSol=rMax*p.r/0.1, fark=solBasinc(p)-400;
        sol.scale.setScalar(rSol);
        solEt.pos.y=h+rSol+0.055; sagEt.pos.y=h+rMax+0.055;
        solEt.el.textContent=sayi(solBasinc(p))+' Pa';
        const solUc=-x+rSol*1.12, sagUc=x-rMax*1.12;
        kopru.scale.y=(sagUc-solUc)/(2*x);
        kopru.position.x=(solUc+sagUc)/2;
        hava.forEach((m,i)=>{
          const u=(t*0.35+i/hava.length)%1;
          m.visible=Math.abs(fark)>0.00001;
          m.position.x=solUc+(sagUc-solUc)*(fark>0?u:1-u);
        });
      }};
    },
    metin:labOkuma,
    yedek(kutu) {
      function goster(){
        const p=Object.fromEntries([...el.querySelectorAll('input[data-k]')].map(e=>[e.dataset.k,+e.value]));
        const S=SEKIL.yardim(true), r=52*p.r/0.1, fark=solBasinc(p)-400;
        const sekil=S.cizgi([ [89,100],[266,100] ],{renk:'basic',w:9})
          +S.daire(89,100,r,{renk:'clin',dolgu:'clin-soft',w:3})
          +S.daire(266,100,52,{renk:'clin',dolgu:'clin-soft',w:3})
          +(Math.abs(fark)<0.00001?'':S.ok(fark>0?[ [154,100],[199,100] ]:[ [199,100],[154,100] ],{renk:'ink',w:3}))
          +S.t(89,183,sayi(solBasinc(p))+' Pa',ortada)+S.t(266,183,'400 Pa',ortada);
        kutu.innerHTML=`<svg viewBox="0 0 360 210" class="sk-svg" role="img" aria-label="Equilibrio de presiones en dos sacos">${sekil}</svg>`;
      }
      el.querySelector('.sk-oyn')?.remove();
      el.addEventListener('input',goster);
      goster();
    },
  });

  VIZ.fk02_meniskus = el => SEKIL.sahne(el, {
    ...boyut(243),baslik:'Corte longitudinal de un tubo de vidrio con la línea de contacto y el menisco',
    secenek:secim('Líquido',[ ['su','Agua'],['civa','Mercurio'],['duz','Superficie plana'] ]),
    ciz(S,t,{secim}) {
      const c=S.w/2, su=secim==='su',duz=secim==='duz',sol=c-79,sag=c+79;
      const kenar=duz?97:su?68:120, orta=duz?97:su?116:72;
      const yuzey=`M${sol} ${kenar} C${sol+9} ${orta} ${sag-9} ${orta} ${sag} ${kenar}`;
      const cam=S.renk('muted'), sivirenk=secim==='civa'?'ink':'basic';
      return gecis(S,'sivi',secim==='civa'?['muted','paper','muted','ink']:['basic-soft','paper','basic-soft','basic'])
        + yol(`M${sol-7} 39 V183 Q${sol-7} 198 ${sol+10} 198 H${sag-10} Q${sag+7} 198 ${sag+7} 183 V39 h-7 V181 Q${sag} 190 ${sag-10} 190 H${sol+10} Q${sol} 190 ${sol} 181 V39Z`,S.renk('line'),cam,1.4)
        + yol(yuzey+` V181 Q${sag} 190 ${sag-10} 190 H${sol+10} Q${sol} 190 ${sol} 181 Z`,boya('sivi'))
        + yol(yuzey,'none',S.renk(sivirenk),3)
        + S.cizgi([ [sag,kenar],[sag+19,kenar],[sag+19,34] ],{renk:'accent',w:1.4})
        + S.daire(sag,kenar,3.6,{renk:'accent',dolgu:'accent'})
        + S.t(sag+19,24,'Línea de contacto',{a:'end',c:'b'})
        + S.t(c,226,duz?'Superficie plana':su?'Menisco cóncavo':'Menisco convexo',ortada);
    },
    metin:({secim})=>({su:'El agua se adhiere al vidrio. El borde del líquido queda más alto que su centro.',civa:'En el mercurio predomina la atracción entre sus propios átomos. El centro queda más alto que la línea de contacto con el vidrio.',duz:'En un menisco plano, el centro y la línea de contacto con el vidrio están al mismo nivel.'}[secim])+' [[K6 s. 40–41]]',
  });
})();
