(function () {
  'use strict';
  const VIZ = window.VIZ;
  const middle = { a: 'middle' };
  const freq = field => field * (21.3 / 0.5);
  const fmt = n => n.toLocaleString('es-ES', { maximumFractionDigits: 1 });

  VIZ.fk25_tarayici = el => SEKIL.cizim(el, {
    baslik: 'Corte del escáner de RM',
    giris: 'Localice la bobina y el refrigerante que la rodea. [[K6 s. 403]]',
    gorunumler: [{ ad: 'Corte parcial', resim: '../img/fizik/25-tarayici.webp', en: 1024, boy: 683, noktalar: [
      { x: 700, y: 181, ad: 'Bobina superconductora', metin: 'La corriente que circula de forma continua por la bobina genera el campo magnético principal. [[K6 s. 403]]' },
      { x: 790, y: 172, ad: 'Baño de helio líquido', metin: 'El helio mantiene la bobina a la baja temperatura en la que persiste la superconductividad. [[K6 s. 403]]' },
      { x: 525, y: 297, ad: 'Túnel', metin: 'La estrechez de la abertura puede provocar claustrofobia en algunos pacientes. [[K6 s. 410]]' },
      { x: 311, y: 450, ad: 'Camilla', metin: 'La camilla introduce y extrae lentamente al paciente durante la exploración. [[K6 s. 410]]' }
    ] }]
  });

  VIZ.fk25_larmor = el => SEKIL.grafik(el, {
    baslik: 'Frecuencia de Larmor del hidrógeno e intensidad del campo', vb: [600, 270], vbDar: [360, 266],
    x: { min: 0.5, max: 3, ad: 'Densidad de flujo magnético (T)', adimlar: [0.5, 1.5, 3] },
    y: { min: 21.3, max: 128, ad: 'Frecuencia (MHz)', adimlar: [21.3, 128] },
    param: [{ id: 'b', ad: 'Campo B₀', min: 0.5, max: 3, adim: 0.1, deger: 1.5, birim: 'T' }],
    egriler: [{ f: freq, renk: 'basic' }], noktalar: p => [{ x: p.b, y: freq(p.b) }],
    dikey: p => [{ x: p.b }], yatay: p => [{ y: freq(p.b) }],
    okuma: p => fmt(p.b) + ' T: la frecuencia de precesión del hidrógeno es de aproximadamente ' + fmt(freq(p.b)) + ' MHz. [[K6 s. 404]]'
  });

  const tau = 2 * Math.PI;
  const samples = (n, fn) => Array.from({ length: n + 1 }, (_, i) => fn(i / n));
  const path = (d, fill, stroke, width = 2) =>
    `<path d="${d}" fill="${SEKIL.renk(fill)}" stroke="${SEKIL.renk(stroke)}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round"/>`;
  const group = (transform, svg) => `<g transform="${transform}">${svg}</g>`;
  const choice = (id, ad, items) => ({ id, ad, liste: items.map(([d, ad]) => ({ d, ad })) });
  const label = (S, x, y, text, color = 'ink') => S.t(x, y, text, { ...middle, renk: color, c: 'b' });
  const base = { vb: [400, 216], vbDar: [380, 216], hareket: true };
  const loop = (cx, cy, rx, ry) => samples(64, u => [cx + rx * Math.cos(tau*u), cy + ry * Math.sin(tau*u)]);

  VIZ.fk25_presesyon = el => SEKIL.sahne(el, {
    ...base, baslik: 'Precesión del eje de una peonza y de un dipolo protónico',
    ciz(S, t) {
      const a = t * 1.65, pivot = 159;
      return [S.w * .25, S.w * .75].map((x, i) => {
        const dx = 40 * Math.cos(a), dy = -94 + 11 * Math.sin(a);
        const angle = Math.atan2(dx, -dy) * 180 / Math.PI;
        const body = i ? S.daire(0, -42, 14, { dolgu: 'clin-soft', renk: 'clin' }) :
          path('M0 0 Q-3 -11 -19 -23 Q-37 -34 -27 -42 Q-24 -48 -6 -52 L-4 -68 Q0 -73 4 -68 L6 -52 Q24 -48 27 -42 Q37 -34 19 -23 Q3 -11 0 0Z','basic-soft','basic') +
          path('M-28 -39 Q0 -27 28 -39 M-20 -46 Q0 -37 20 -46','none','basic');
        return S.ok([ [x,pivot+6],[x,32] ], {renk:'muted', kesik:true}) +
          S.cizgi(loop(x,65,40,11),{renk:'muted',kesik:true}) +
          group(`translate(${x} ${pivot}) rotate(${angle})`, body + S.ok([ [0,0],[0,-Math.hypot(dx,dy)] ],{renk:i?'clin':'basic',w:3})) +
          label(S,x,195,i?'Dipolo protónico':'Peonza') + (i?S.t(x+8,36,'B₀',{renk:'muted'}):'');
      }).join('');
    },
    metin: () => 'El eje inclinado de la peonza gira alrededor de la vertical. El eje del dipolo del protón también describe un cono alrededor de B₀. El movimiento se ha ralentizado. [[K6 s. 404]]'
  });

  // Diz profili ile büyütülmüş doku alanı aynı işaretle eşleştirilir.
  const knee = () => path('M28 10 L69 10 Q64 53 82 82 Q99 102 84 123 Q71 143 73 198 L35 198 Q47 149 38 129 Q26 104 32 82 Q38 53 28 10Z','clin-soft','muted') +
    path('M42 10 L57 10 Q52 59 67 80 Q80 97 66 103 Q54 109 47 97 Q40 90 44 78 Q50 52 42 10Z M44 115 Q58 107 69 113 Q69 125 61 138 L58 198 L48 198 Q56 147 44 123Z M78 86 Q87 89 84 101 Q80 113 75 107 Q71 98 78 86Z','paper','muted');

  const stages = choice('phase','Campo y excitación',[ ['off','Sin campo'],['on','B₀ activo'],['rf','Pulso de RF'],['relax','Retorno'] ]);
  VIZ.fk25_dipol = el => SEKIL.sahne(el, {
    ...base, baslik:'Orientación de los dipolos en el tejido de la rodilla e intercambio de RF', secenek:stages,
    ciz(S,t,p) {
      const field = p.phase !== 'off', excited = p.phase === 'rf', relax = p.phase === 'relax';
      let svg = knee() + S.daire(64,94,9,{renk:'accent',dolgu:'none'}) +
        path('M72 89 L150 47 M72 100 L150 145','none','line') +
        path('M133 90 Q130 54 170 42 Q212 29 267 42 Q315 46 326 87 Q338 127 304 144 Q261 163 191 152 Q137 150 133 111Z','basic-soft','basic');
      for (let j=0;j<15;j++) {
        const x=164+32*(j%5), y=68+32*Math.floor(j/5), selected=j===7;
        let angle = field ? (j%2 && !selected ? 180 : 0) : (j*137+37)%360;
        if (field && j===14) angle=180;
        if (selected && (excited || relax)) angle=180*(excited?Math.min(t,1):Math.max(0,1-t));
        svg += group(`translate(${x} ${y}) rotate(${angle})`, S.ok([ [0,9],[0,-10] ],{renk:selected?'accent':'basic',w:selected?4:2}));
      }
      if(field) svg += S.ok([ [354,138],[354,56] ],{renk:'basic',w:3}) + label(S,354,43,'B₀','basic');
      if(excited || relax) {
        const wave=samples(80,u=>[142+70*u,183+5*Math.sin(tau*(u*4-t))]);
        svg+=S.cizgi(wave,{renk:'clin'})+S.ok(excited?[ [199,170],[220,154] ]:[ [220,154],[199,170] ],{renk:'clin'})+
          S.t(230,189,excited?'Emisor de RF':'Receptor de RF',{renk:'clin'});
      } else svg+=label(S,233,189,'Tejido de rodilla');
      return svg;
    },
    metin:p=>({off:'Sin campo principal, los dipolos apuntan en direcciones distintas. [[K6 s. 404–405]]',on:'Al aplicar B₀ aparecen orientaciones paralelas y antiparalelas. La orientación paralela predomina por escaso margen. [[K6 s. 404–405]]',rf:'El protón seleccionado absorbe energía del pulso de RF en resonancia y pasa al estado antiparalelo. [[K6 s. 404–406]]',relax:'La bobina receptora detecta la energía de RF liberada cuando el protón seleccionado vuelve al estado de baja energía. [[K6 s. 406]]'})[p.phase]
  });

  VIZ.fk25_konum = el => SEKIL.sahne(el, {
    ...base,baslik:'Campo local y frecuencia a lo largo del corte',secenek:choice('g','Gradiente',[ ['on','Con gradiente'],['off','Sin gradiente'] ]),
    ciz(S,t,p){
      const on=p.g==='on';
      let svg=path('M35 85 Q23 48 77 32 Q138 18 186 29 Q244 15 299 30 Q363 43 349 82 Q339 111 276 113 Q220 124 184 112 Q117 127 69 110 Q43 105 35 85Z','basic-soft','basic') +
        path('M65 65 Q86 41 148 48 Q177 51 158 78 Q130 100 92 89 Q65 87 65 65Z M210 54 Q233 37 291 47 Q330 59 308 81 Q277 104 237 90 Q205 85 210 54Z','paper','line');
      [79,190,301].forEach((x,i)=>{
        const cycles=on?2+i*1.5:3.5;
        svg+=S.daire(x,70,6,{renk:'clin',dolgu:'clin'})+
          S.cizgi([ [x,80],[x,134] ],{renk:'muted',kesik:true})+
          S.cizgi(samples(100,u=>[x-46+92*u,151-10*Math.sin(tau*(u*cycles-t*.55))]),{renk:'clin'})+
          label(S,x,190,on?['f baja','f media','f alta'][i]:'f igual');
      });
      return svg;
    },
    metin:p=>p.g==='on'?'En este corte el gradiente refuerza el campo hacia la derecha. La señal que realiza más ciclos en el mismo tiempo procede del tejido situado a la derecha. [[K6 s. 407]]':'Con el gradiente desactivado, el campo y la frecuencia de Larmor son iguales en las tres posiciones. [[K6 s. 404]] [[K6 s. 407]]'
  });

  VIZ.fk25_gevseme = el => SEKIL.sahne(el, {
    ...base,hareket:false, baslik:'Magnetización relativa y tiempo tras el pulso de RF',secenek:choice('gd','Tejido',[ ['plain','Sin contraste'],['gd','Cerca del gadolinio'] ]),
    ciz(S,t,p){
      const x=61,y=166,w=S.w-90,h=100;
      const up=u=>y-h*(1-Math.exp(-(p.gd==='gd'?7:3.3)*u)), down=u=>y-h*Math.exp(-4*u);
      return S.ok([ [x,y],[x,36] ],{renk:'muted'})+S.ok([ [x,y],[x+w+10,y] ],{renk:'muted'})+
        S.t(17,23,'Magnetización relativa')+S.t(x,194,'Fin de RF')+S.t(x+w,194,'Tiempo',{a:'end'})+
        S.cizgi(samples(90,u=>[x+w*u,up(u)]),{renk:'basic',w:3})+
        S.cizgi(samples(90,u=>[x+w*u,down(u)]),{renk:'clin',kesik:true,w:3})+
        S.t(x+w,54,'Long. (T1)',{a:'end',renk:'basic'})+
        S.t(x+w,148,'Transv. (T2)',{a:'end',renk:'clin'});
    },
    metin:p=>p.gd==='gd'?'Cerca del gadolinio, el T1 se acorta. La magnetización longitudinal alcanza antes el mismo nivel. [[K6 s. 408]]':'Al interrumpirse la RF, la magnetización longitudinal se aproxima al equilibrio mientras la transversal disminuye. [[K6 s. 407]]'
  });

  // Tarayıcı önden, tünel içi ve hasta masasının öne çıkan ucu.
  function scanner(S){
    return path('M-55 59 L-55 -12 C-55 -81 46 -83 59 -23 L59 57 Q55 67 40 67 L-39 67 Q-53 67 -55 59Z','basic-soft','basic')+
      path('M-49 50 L-49 -13 C-48 -72 44 -72 49 -12 L49 50','none','line')+
      S.cizgi(loop(0,-5,29,35),{renk:'basic',dolgu:'paper',w:3})+
      path('M-23 14 Q-24 -12 -12 -26 Q1 -39 13 -30','none','line')+
      path('M-19 21 L15 21 L2 41 L-34 41Z M-32 42 L0 42 L0 58 L-32 58Z','paper','muted');
  }
  VIZ.fk25_risk = el => SEKIL.sahne(el,{
    ...base,baslik:'Movimiento de un soporte de suero libre y de uno fijo en el campo principal',sure:4,
    secenek:choice('stand','Portasueros',[ ['free','Libre'],['fixed','Fijo'] ]),
    ciz(S,t,p){
      const u=p.stand==='free'?Math.min(1,t/3)**2:0;
      const stand=path('M0 27 L0 -53 Q0 -60 -7 -60 L-15 -60 Q-21 -60 -19 -54 M0 -54 Q0 -60 8 -60 L15 -60 Q22 -60 19 -53 M-16 36 L0 27 L18 36 M0 27 L0 39','none','ink',3)+
        S.daire(-16,38,3,{dolgu:'muted'})+S.daire(18,38,3,{dolgu:'muted'})+
        path('M-18 -52 L-12 -52 L-10 -47 L-10 -33 Q-14 -28 -21 -33 L-21 -47Z','clin-soft','clin');
      return group('translate(292 103)',scanner(S))+
        S.cizgi([ [24,174],[363,174] ],{renk:'line'})+
        group(`translate(${55+163*u} ${132-36*u}) rotate(${34*u})`,stand)+
        (p.stand==='free'?S.ok([ [101,96],[193,96] ],{renk:'accent'}):
          path('M34 173 L76 173 M38 170 L34 177 M48 170 L44 177 M58 170 L54 177 M68 170 L64 177','none','muted'))+
        label(S,284,200,'Imán principal');
    },
    metin:p=>p.stand==='free'?'Un soporte ferromagnético libre puede acelerarse hacia el imán y golpear a quien se encuentre en su trayectoria. [[K6 s. 403]] [[K6 s. 408]]':'El libro solo indica que puede proyectarse un objeto ferromagnético libre; en este caso el soporte permanece en su sitio. Los objetos ferromagnéticos no se introducen en la sala de exploración. [[K6 s. 408]]'
  });

  VIZ.fk25_quench = el => SEKIL.sahne(el,{
    ...base,baslik:'Recorrido del vapor frío de helio durante el quench',
    secenek:choice('vent','Tubo de evacuación',[ ['open','Tubo abierto'],['blocked','Tubo obstruido'] ]),
    ciz(S,t,p){
      const clear=p.vent==='open';
      const pipe=[ [117,104],[117,52],[316,52] ];
      const escape=clear?[...pipe,[355,43]]:[ [117,104],[117,59],[153,59],[164,89],[189,118],[220,145],[243,165] ];
      let svg=path('M21 178 L21 25 L273 25 L273 44 M273 62 L273 178 L21 178','none','muted',3)+
        group('translate(117 131) scale(.67)',scanner(S))+
        S.cizgi(pipe,{renk:'muted',w:12})+S.cizgi(pipe,{renk:'paper',w:8});
      if(!clear) svg+=path('M212 44 L221 60 M221 44 L230 60','none','crit',4);
      svg+=S.akis(escape,t,{n:12,renk:'clin',r:3.3,hiz:.22});
      const cx=clear?325:207,cy=clear?52:121;
      for(let i=0;i<16;i++){
        const u=(t*.29+i/16)%1,dx=clear?32:47;
        const x=cx+u*dx+Math.sin(i*2.4)*9*u, y=cy+(clear?-16:36)*u+Math.cos(i*1.8)*14*u;
        svg+=`<circle cx="${x}" cy="${y}" r="${4+10*u}" fill="${SEKIL.renk('clin')}" opacity="${.32*(1-u)}"/>`;
      }
      return svg+label(S,111,202,'Sala del escáner')+label(S,322,94,'Exterior');
    },
    metin:p=>p.vent==='open'?'El criógeno que enfría la bobina hierve con rapidez. Un tubo de evacuación abierto conduce el vapor frío al exterior. [[K6 s. 409–410]]':'Si se obstruye la evacuación, el vapor puede difundirse por la sala. Al desplazar el aire, el vapor reduce la concentración de oxígeno y puede provocar asfixia. [[K6 s. 410]]'
  });

  const mrModes=choice('mode','Excitación',[ ['rest','Precesión'],['pulse','Pulso de RF'],['return','Retorno'] ]);
  const mrCaption=p=>({
    rest:'La bobina superconductora genera el campo B₀ a lo largo del túnel. El dipolo protónico ampliado realiza la precesión alrededor de este eje. [[K6 s. 403–404]]',
    pulse:'El campo de RF perpendicular a B₀ hace que el protón en resonancia pase a la orientación de mayor energía. [[K6 s. 404–406]]',
    return:'Al interrumpirse el pulso, el protón vuelve a su orientación de baja energía. La bobina detecta la energía de RF liberada. [[K6 s. 406]]'
  })[p.mode];
  const tilt=(mode,u)=>.43+(Math.PI-.86)*(mode==='pulse'?u:mode==='return'?1-u:0);

  VIZ.fk25_mr3b = el => {
    let release;
    const stop=SEKIL.uc(el,{
      baslik:'Precesión y resonancia en el imán de RM',secenek:mrModes,
      gorus:{target:[0,.58,0],dist:3.65,theta:.36,phi:1.34,groundR:1.65,fitAspect:1.55},
      kur(K,G,A){
        const {THREE:T,put,std}=K, y=.63;
        // Mıknatısın ön sektörü açık bırakılır. Tünel ekseni x, RF alanı ona diktir.
        const ring=(x,r,tube,mat,arc,turn=0)=>{
          const m=put(G,new T.Mesh(new T.TorusGeometry(r,tube,12,70,arc),mat),x,y,0);
          m.rotation.order='YXZ'; m.rotation.y=Math.PI/2; m.rotation.z=turn;
          return m;
        };
        const winding=std(0x69a4b4,.4),rim=std(0xb6cbd4,.45), rfMat=std(0xc57838,.46);
        const arc=1.55*Math.PI, turn=-.76*Math.PI;
        for(let j=0;j<17;j++) ring(-.65+.081*j,.52,.017,winding,arc,turn);
        [-.70,.70].forEach(x=>ring(x,.52,.052,rim,arc,turn));
        [-.31,.31].forEach(x=>ring(x,.39,.014,rfMat,arc,turn));
        const origin=new T.Vector3(0,y,0), axis=new T.Vector3(1,0,0);
        const arrow=(d,len,color)=>{
          const a=new T.ArrowHelper(d,origin,len,color,.095,.07);
          const shaft=new T.Mesh(new T.CylinderGeometry(.009,.009,len-.08,12),
            new T.MeshBasicMaterial({color}));
          shaft.position.y=(len-.08)/2;
          a.add(shaft); a.line.visible=false; G.add(a); return a;
        };
        arrow(axis,.98,0x1580bc);
        const spin=arrow(axis,.49,0xc53e62), rf=arrow(new T.Vector3(0,1,0),.49,0xd68d23);
        put(G,new T.Mesh(new T.SphereGeometry(.05,24,18),std(0xc53e62,.35)),0,y,0);
        A.etiket('B₀',[1.02,y,0]); A.etiket('Bobina',[-.63,1.22,0]);
        const rfLabel=A.etiket('RF',[0,y+.59,0]);
        const dir=new T.Vector3();
        let mode=null,elapsed=0;
        return {upd(dt,t,p){
          if(mode!==p.mode){mode=p.mode;elapsed=0;}
          elapsed+=dt;
          const a=tilt(mode,A.RM?1:Math.min(1,elapsed/1.5)),phase=t*2.1;
          spin.setDirection(dir.set(Math.cos(a),Math.sin(a)*Math.cos(phase),Math.sin(a)*Math.sin(phase)));
          rf.visible=mode==='pulse';
          rfLabel.el.style.display=rf.visible?'':'none';
        }};
      },
      metin:mrCaption,
      yedek(container){
        el.classList.add('fk25-yedek');
        release=SEKIL.sahne(container,{
          ...base,baslik:'Eje del campo de RM y proyección del dipolo sobre el plano',secenek:mrModes,
          ciz(S,t,p){
            const a=tilt(p.mode,Math.min(1,t/1.5)),x=190,y=112;
            let svg='';
            for(let j=0;j<11;j++) svg+=S.cizgi(loop(100+j*16,y,10,59),{renk:'basic',soluk:true});
            return svg+S.ok([ [80,y],[315,y] ],{renk:'basic'})+label(S,333,y+4,'B₀')+
              S.ok([ [x,y],[x+72*Math.cos(a),y-72*Math.sin(a)*Math.cos(t*2)] ],{renk:'crit',w:4})+
              (p.mode==='pulse'?S.ok([ [x,y],[x,y-54] ],{renk:'warn'})+label(S,x,43,'RF'):'')+
              label(S,188,198,'Corte a lo largo del eje del túnel');
          },metin:mrCaption
        });
      }
    });
    return ()=>{if(release)release();stop();};
  };
})();
