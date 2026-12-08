(function () {
  'use strict';
  const VIZ = window.VIZ;
  const ortada = { a: 'middle', c: 'b' };
  const secim = (ad, liste) => ({ id: 'secim', ad, liste: liste.map(([d, ad]) => ({ d, ad })) });
  const boyut = h => ({ vb: [640, h], vbDar: [360, h] });
  const sayi = n => n.toLocaleString('en-GB', { maximumFractionDigits: 2 });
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
    ...boyut(302), baslik: 'Top view of the roundabout and two vectors attached to the vehicle', hareket: true, sure: 12,
    param: [{ id:'konum', ad:'Starting position (fraction of a lap)', min:0, max:1, adim:0.01, deger:0 }],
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
        + S.t(c,290,'Tangential velocity   ·   Dashed arrow: net force',ortada);
    },
    metin: () => 'While the vehicle turns at 20 km/h, the length of the velocity arrow stays constant. The net force is directed towards the centre of the roundabout. [[K6 s. 30]]',
  });

  VIZ.fk02_agirlik = el => SEKIL.grafik(el, {
    ...boyut(255), baslik: 'Weight plotted against mass on Earth and on the Moon',
    x: { min: 0, max: 70, ad: 'Mass (kg)', adimlar: [0,70] },
    y: { min: 0, max: 700, ad: 'Weight (N)', adimlar: [0,700] },
    param: [{ id: 'm', ad: 'Mass', min: 1, max: 70, adim: 1, deger: 70, birim: 'kg' }],
    egriler: [
      { ad: 'Earth', f: m => m*9.81, renk: 'accent' },
      { ad: 'Moon', f: m => m*1.62, renk: 'clin', kesik: true },
    ],
    noktalar: ({ m }) => [{ x: m, y: m*9.81 }, { x: m, y: m*1.62, renk: 'clin' }],
    okuma: ({ m }) => `For <b>${m} kg</b> the weight is ${sayi(m*9.81)} N on Earth and ${sayi(m*1.62)} N on the Moon. [[K6 s. 31–32]]`,
  });

  VIZ.fk02_raptiye = el => SEKIL.cizim(el, {
    baslik: 'Cross-section of a drawing pin and board viewed from the side',
    giris: 'Select the broad surface to which the force is applied and the narrow surface that forces the board to deform. [[K6 s. 32]]',
    gorunumler: [{ ad: 'Side view', resim: '../img/fizik/02-raptiye.webp', en: 1024, boy: 683, noktalar: [
      nokta(527,208,'Thumb','The thumb applies force by pressing on the back of the pin. [[K6 s. 32]]'),
      nokta(356,289,'Head of the pin','The broad head offers the thumb a wide contact area. [[K6 s. 32]]'),
      nokta(512,576,'Sharp point','The force transmitted to the board acts on a very small area and produces a high pressure. [[K6 s. 32]]'),
      nokta(679,625,'Tahta','The surface of the board deforms under the pressure applied by the point. [[K6 s. 32]]'),
    ] }],
  });

  VIZ.fk02_alan = el => SEKIL.grafik(el, {
    ...boyut(245), baslik: 'Contact area and pressure under constant force',
    x: { min: 0.5, max: 1, ad: 'Area / starting area', adimlar: [0.5,1] },
    y: { min: 0, max: 2, ad: 'Pressure / starting pressure', adimlar: [0,1,2] },
    param: [{ id: 'alan', ad: 'Relative contact area', min: 0.5, max: 1, adim: 0.01, deger: 1 }],
    egriler: [{ f: a => 1/a }],
    noktalar: ({ alan }) => [{ x: alan, y: 1/alan }],
    okuma: ({ alan }) => `When the contact area is ${sayi(alan)} times the starting area, the pressure is ${sayi(1/alan)} times the starting value. [[K6 s. 32]]`,
  });

  VIZ.fk02_valf = el => SEKIL.cizim(el, {
    baslik: 'Contact between the spring and diaphragm in a spring-loaded pressure valve',
    giris: 'Select the spring and the diaphragm and follow the relationship between pressure and force for each. [[K6 s. 32–33]]',
    gorunumler: [{ ad: 'Section of the mechanism', resim: '../img/fizik/02-valf.webp', en: 1024, boy: 525, noktalar: [
      nokta(515,171,'Spring','The deviation of the spring from its equilibrium length determines the magnitude of the restoring force within the elastic limits. [[K6 s. 32–33]]'),
      nokta(270,324,'Diaphragm','The pressure applied to the surface of the diaphragm corresponds to a force; Hooke’s law is used in valves with a spring-loaded diaphragm. [[K6 s. 32–33]]'),
    ] }],
  });

  VIZ.fk02_yay = el => SEKIL.sahne(el, {
    ...boyut(218), baslik:'Position of the tip of a helical spring and its restoring force',
    param:[{id:'x',ad:'Relative displacement',min:-1,max:1,adim:0.05,deger:0.5}],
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
        + S.t(denge,32,'Equilibrium position',ortada)
        + (x ? S.ok([ [uc,152],[denge,152] ],{renk:'clin',w:3}) : '')
        + S.t(S.w/2,203,'Restoring force   F = −kx',ortada);
    },
    metin: ({x}) => (x<0?'The compressed spring pushes its end to the right.':x>0?'The extended spring pulls its end to the left.':'At the equilibrium length the restoring force is zero.')+' [[K6 s. 32–33]]',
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
    ...boyut(194), baslik:'Movement of erythrocytes in a vessel',hareket:true,
    secenek:secim('Flow',[ ['yavas','Slow flow'],['hizli','Fast flow'] ]),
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
        +S.t(S.w/2,181,hizli?'Erythrocytes aligned with the flow':'Red blood cell aggregates',ortada);
    },
    metin:({secim})=>(secim==='yavas'?'Red blood cells tend to aggregate as they try to slide past one another, increasing blood viscosity.':'In fast flow the erythrocytes elongate and align, and viscosity falls.')+' [[K6 s. 34]]',
  });

  VIZ.fk02_yuzey = el => SEKIL.sahne(el, {
    ...boyut(250), baslik:'Attractions acting on a water molecule in a section of a drop',
    secenek:secim('Molecule',[ ['ust','At the surface'],['ic','Inside'] ]),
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
        +S.t(x,31,'Section of a water drop',ortada)
        +S.t(x,241,ust?'Resultant attraction inwards':'Inside the drop, neighbouring molecules pull in all directions',ortada);
    },
    metin:({secim})=>(secim==='ust'?'At the surface, neighbours on the liquid side pull the molecule inwards. Surface tension, on the other hand, acts parallel to the surface.':'Inside, the molecule is surrounded by water molecules exerting attraction in every direction.')+' [[K6 s. 35–36]]',
  });

  const basinc = (rMm, T, katsayi) => katsayi*T/(rMm/1000);
  VIZ.fk02_laplace = el => SEKIL.grafik(el, {
    ...boyut(280), baslik: 'Pressure difference and radius at constant tension',
    x: { min: 0.05, max: 0.1, ad: 'Radius (mm)', adimlar: [0.05,0.1] },
    y: { min: 0, max: 800, ad: 'Pressure difference (Pa)', adimlar: [0,400,800] },
    param: [{ id: 'r', ad: 'Radius', min: 0.05, max: 0.10, adim: 0.001, deger: 0.1, birim:'mm' }],
    egriler: [
      { ad: 'Sphere', f: r => basinc(r,0.02,2), renk:'accent', adYer:0.49 },
      { ad: 'Cylinder', f: r => basinc(r,0.02,1), renk:'clin', kesik:true, adYer:0.55 },
    ],
    noktalar: ({ r }) => [{ x:r,y:basinc(r,0.02,2) },{ x:r,y:basinc(r,0.02,1),renk:'clin' }],
    okuma: ({ r }) => `For T = 0.02 N/m and r = ${r.toFixed(3)} mm, ΔP is ${sayi(basinc(r,0.02,2))} Pa for the sphere and ${sayi(basinc(r,0.02,1))} Pa for the cylinder. [[K6 s. 36–37]] [[K6 s. 39–40]]`,
  });

  VIZ.fk02_kapanma = el => SEKIL.sahne(el, {
    ...boyut(215),baslik:'Longitudinal section of a vessel under pressure',hareket:true,
    secenek:secim('Vessel state',[ ['acik','Open lumen'],['kapali','Critical closure'] ]),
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
        +S.t(c,26,kapali?'External compression':'Direction of flow',ortada)
        +S.t(c,201,kapali?'Walls in contact · flow stops':'Lumen open throughout',ortada);
    },
    metin:({secim})=>(secim==='kapali'?'The pressure outside the vessel exceeds the internal pressure. When the walls meet and the lumen closes completely, blood flow stops.':'Erythrocytes pass through the open lumen.')+' [[K6 s. 36–37]]',
  });

  VIZ.fk02_alveol = el => SEKIL.sahne(el, {
    ...boyut(260), baslik:'Inflation pressures in two connected alveoli',hareket:true,
    secenek:secim('Surfactant',[ ['yok','No surfactant'],['var','Surfactant present'] ]),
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
      return svg+S.t(c,29,'Inflation pressure (mmHg)',ortada);
    },
    metin:({secim})=>(secim==='var'?'Surfactant is more concentrated in the small sac. Each sac has an inflation pressure of about 1 mmHg.':'At equal surface tension, the pressure is about 15 mmHg in the small sac and 7.5 mmHg in the large sac. Air moves towards the large sac.')+' [[K6 s. 38–39]]',
  });

  const labParam=[
    {id:'r',ad:'Radius of the left sac',min:0.05,max:0.10,adim:0.001,deger:0.05,birim:'mm'},
    {id:'T',ad:'Surface tension of the left sac',min:0.01,max:0.02,adim:0.001,deger:0.02,birim:'N/m'},
  ];
  const solBasinc=p=>basinc(p.r,p.T,2);
  function labOkuma(p) {
    const sol=solBasinc(p), sag=basinc(0.10,0.02,2);
    const akis=Math.abs(sol-sag)<0.00001?'Pressures are equal, no net flow.':sol>sag?'Air moves from left to right.':'Air moves from right to left.';
    return `Left sac ${sayi(sol)} Pa, right sac ${sag} Pa. ${akis} In the right sac r = 0.10 mm and T = 0.02 N/m are fixed. [[K6 s. 39–40]]`;
  }

  VIZ.fk02_laplace3b = el => SEKIL.uc(el, {
    baslik:'Laplace pressure in two connected sacs',param:labParam,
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
        kutu.innerHTML=`<svg viewBox="0 0 360 210" class="sk-svg" role="img" aria-label="Pressure balance in two sacs">${sekil}</svg>`;
      }
      el.querySelector('.sk-oyn')?.remove();
      el.addEventListener('input',goster);
      goster();
    },
  });

  VIZ.fk02_meniskus = el => SEKIL.sahne(el, {
    ...boyut(243),baslik:'Longitudinal section of a glass tube showing the contact line and meniscus',
    secenek:secim('Liquid',[ ['su','Water'],['civa','Mercury'],['duz','Flat surface'] ]),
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
        + S.t(sag+19,24,'Contact line',{a:'end',c:'b'})
        + S.t(c,226,duz?'Flat surface':su?'Concave meniscus':'Convex meniscus',ortada);
    },
    metin:({secim})=>({su:'Water adheres to the glass. The edge of the liquid stays higher than its centre.',civa:'The attraction between mercury’s own atoms predominates. The centre is higher than the contact line with the glass.',duz:'In a flat meniscus the centre and the contact line with the glass are at the same level.'}[secim])+' [[K6 s. 40–41]]',
  });
})();
