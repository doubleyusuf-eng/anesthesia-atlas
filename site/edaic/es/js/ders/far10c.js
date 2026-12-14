(function () {
  'use strict';
  const VIZ = window.VIZ;
  const path = (S, d, fill, stroke, width = 2) =>
    `<path d="${d}" fill="${S.renk(fill)}" stroke="${S.renk(stroke)}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round"/>`;
  const oval = (S, x, y, rx, ry, fill, stroke) =>
    `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${S.renk(fill)}" stroke="${S.renk(stroke)}"/>`;
  const group = (transform, body) => `<g transform="${transform}">${body}</g>`;
  const label = (S, x, y, str) => S.t(x, y, str, {a:'middle', c:'b'});
  function panels(S, left, right) {
    return S.dar ? group('translate(30 0)', left) + group('translate(30 208)', right)
      : group('translate(5 0)', left) + group('translate(325 0)', right);
  }
  function scene(el, title, control, states, draw) {
    return SEKIL.sahne(el, {
      baslik:title, vb:[640,208], vbDar:[360,416], hareket:true, sure:20,
      secenek:{id:'state', ad:control, liste:states.map(([d, ad]) => ({d, ad}))},
      metin:p => states.find(row => row[0] === p.state)[2],
      ciz:(S,t,p) => draw(S,t,p.state)
    });
  }

  function platelet(S, x, y, angle, active) {
    const edge = active ? 'M-11 -1Q-13 -3 -17 -5L-9 -4Q-6 -9 0 -6L5 -11 4 -6Q10 -6 11 -2L17 0 10 1Q10 7 1 6L-4 10 -3 5Q-10 6 -11 1L-16 2Z'
      : 'M-12 0C-11 -6 5 -7 12 -2C16 4 -5 9 -12 2Z';
    return group(`translate(${x} ${y}) rotate(${angle})`,
      path(S,edge,'clin-soft','clin') + oval(S,0,0,3,1.5,'clin','none'));
  }

  VIZ.a10c_denge = el => scene(el,'Productos de la COX, luz del vaso y plaquetas','Elija la vía',[
    ['tx','Plaqueta','La adenosina, el colágeno o la adrenalina activan la plaqueta. [[K3 s. 154]] El tromboxano (TXA₂) de la plaqueta contrae el vaso y favorece la agregación de las plaquetas. [[K3 s. 154]]'],
    ['pg','Endotelio','La prostaciclina (PGI₂), producida en el endotelio vascular a través de la COX-2, favorece la vasodilatación y limita la agregación. [[K3 s. 154]] [[K3 s. 156]]'],
    ['asa','Aspirina a dosis bajas','La aspirina inhibe de forma irreversible la COX en la plaqueta. Se conserva la síntesis en la pared vascular, el vaso permanece dilatado y la agregación disminuye. [[K3 s. 157–158]]']
  ], (S,t,state) => {
    const tx = state === 'tx', pg = state === 'pg';
    let synthesis = label(S,150,24,'Fosfolípidos de membrana');
    // Lipid tabakasından serbestleşen substrat ve girintili enzim cebi.
    for (let x=64;x<=236;x+=12) {
      synthesis += path(S,`M${x-2} 48l-2 12 3 6m2 -18 3 10 -1 8`,'none','muted',1.5)
        + oval(S,x,46,4.8,4.8,'basic-soft','basic')
        + oval(S,x,70,4.8,4.8,'basic-soft','basic');
    }
    synthesis += path(S,'M82 108C84 87 107 83 122 91L135 105Q147 117 156 101L164 89C192 80 211 99 209 119C205 145 178 149 156 141C126 149 79 142 82 108Z','basic-soft','basic');
    synthesis += label(S,146,133,pg ? 'COX-2' : 'COX-1');
    if (state === 'asa') synthesis += path(S,'M135 93l8 -8 12 5 2 9 -11 9Z','clin-soft','clin',3);
    else synthesis += S.akis([ [149,77],[148,102] ],t,{n:2,renk:'accent',r:3});
    synthesis += label(S,150,183,pg ? 'Endotelio · PGI₂' : tx ? 'Plaqueta · TXA₂' : 'Aspirina · TXA₂ ↓');
    let vessel = label(S,150,24,tx ? 'Vasoconstricción' : 'Vasodilatación');
    const bend = tx ? 43 : -8;
    for (const lower of [false,true]) {
      const wall = path(S,`M10 53Q77 50 110 ${52+bend/2}Q150 ${52+bend} 191 ${52+bend/2}Q233 50 290 53L290 67Q235 64 191 ${66+bend/2}Q150 ${66+bend} 110 ${66+bend/2}Q76 64 10 67Z`,'basic-soft','basic');
      vessel += lower ? group('translate(0 226) scale(1 -1)',wall) : wall;
    }
    for (let i=0;i<6;i++) {
      const drift = (t*19+i*47)%267;
      const x = tx ? 129+(i%3)*16+2*Math.sin(t+i) : 17+drift;
      const y = tx ? 103+Math.floor(i/3)*13 : 108+17*Math.sin(i*2+t*.5);
      vessel += platelet(S,x,y,i*19,tx);
    }
    return panels(S,synthesis,vessel+label(S,150,196,tx ? 'Agregación ↑' : 'Agregación ↓'));
  });

  VIZ.a10c_bobrek = el => scene(el,'Prostaglandinas y flujo sanguíneo en el riñón','Síntesis de prostaglandinas',[
    ['on','Conservada','Cuando la renina, la angiotensina y la noradrenalina están elevadas, la PGE₂ y la PGI₂ sostienen la perfusión renal. [[K3 s. 157]]'],
    ['off','Suprimida por AINE','Cuando se suprime la producción local de prostaglandinas, la perfusión puede disminuir y puede desarrollarse insuficiencia renal aguda. [[K3 s. 157]]']
  ], (S,t,state) => {
    const on = state === 'on';
    let kidney = label(S,150,24,'Corte del riñón') +
      path(S,'M164 51C140 25 94 43 82 79C65 121 80 158 112 174C145 192 181 170 170 146C165 132 145 128 148 110C151 94 176 91 177 75Q179 62 164 51Z','clin-soft','clin',3);
    kidney += path(S,'M210 156Q190 150 175 141L143 125Q127 118 119 105L139 113L130 91L148 106Q154 111 153 119Q170 127 182 137L213 149Z','warn-soft','warn');
    for (const [x,y,a] of [ [137,63,16],[111,75,-13],[98,104,-68],[106,136,-115],[140,154,178] ]) {
      kidney += group(`translate(${x} ${y}) rotate(${a})`,path(S,'M-10 0Q0 -6 11 0L4 23Q2 26 1 23Z','clin-soft','clin',1.4));
    }
    const arteries = 'M225 101Q180 96 148 106Q134 107 122 89M148 106Q139 122 117 134M138 103L116 103';
    kidney += path(S,arteries,'none','crit',7)+path(S,arteries,'none','crit-soft',3)
      + S.akis([ [223,101],[180,100],[147,106],[132,101],[122,89] ],t,{n:on?4:2,hiz:on?.24:.09,r:2.5,renk:'crit'});
    let bed = label(S,150,24,'Lecho vascular glomerular');
    const inlet = 'M15 112C62 112 80 88 128 104';
    bed += oval(S,177,102,57,54,'basic-soft','basic');
    const coil = 'M127 104C153 90 130 63 157 65C190 61 168 141 150 125C134 109 181 68 197 77C223 90 163 129 175 137C198 150 217 104 198 99C173 88 157 133 184 119Q206 108 230 119L277 130';
    bed += path(S,coil,'none','crit',8)+path(S,coil,'none','crit-soft',4)
      +path(S,inlet,'none','crit',on?19:11)+path(S,inlet,'none','crit-soft',on?14:6)
      +S.akis([ [16,112],[51,109],[88,100],[112,101],[129,104],[146,92],[148,75],[156,66] ],t,{renk:'crit',r:2.6,n:on?7:3,hiz:on?.3:.1});
    return panels(S,kidney+label(S,150,199,on?'PGE₂ y PGI₂ conservadas':'PGE₂ y PGI₂ disminuyen'),bed+label(S,150,193,on?'Perfusión conservada':'Puede bajar la perfusión'));
  });

  // İki iskelet formülünde aynı aromatik halka kullanılır.
  function molecule(S, aspirin) {
    const ring = 'M94 105l17 -10 17 10v20l-17 10 -17 -10Z M99 107l12 -7 M123 108v14 M99 123l12 7';
    let formula = path(S,ring,'none','ink',2.3);
    const atom = (x,y,str) => S.t(x,y,str,{a:'middle',c:'b',renk:'clin'});
    if (aspirin) {
      formula += path(S,'M111 95V77l-13 -8m16 6 -13 -9m10 11 12 -8 M128 105l12 -7 M156 96l15 8 16 -9 M169 107v15m5 -16v16','none','ink')
        +atom(91,68,'O')+atom(136,70,'OH')+atom(148,101,'O')+atom(172,138,'O');
    } else {
      formula += path(S,'M94 125l-15 9 M128 105l13 -8 M169 95l14 -8 18 10 M181 85V70m5 16V71','none','ink')
        +atom(64,145,'HO')+atom(155,101,'NH')+atom(184,65,'O');
    }
    return group('translate(-8 -18) scale(1.12)',formula);
  }

  VIZ.a10c_solunum = el => scene(el,'Aspirina, fosforilación oxidativa y ventilación','Estado',[
    ['early','Inicio','Se desacopla la fosforilación oxidativa. Aumentan el consumo de O₂ y la producción de CO₂. El aumento de la ventilación minuto mantiene inicialmente estable la PaCO₂. [[K3 s. 158]]'],
    ['adult','Evolución en el adulto','Un nivel alto de salicilato estimula directamente el centro respiratorio. A la alcalosis respiratoria puede añadirse acidosis metabólica en fases avanzadas. [[K3 s. 158–159]]'],
    ['child','Evolución en el niño','El centro respiratorio se deprime. La acidosis metabólica aparece antes y es más frecuente la acidosis mixta, respiratoria y metabólica. [[K3 s. 158]]']
  ], (S,t,state) => {
    const child = state === 'child';
    const chem = label(S,150,24,'Aspirina') + molecule(S,true)
      + label(S,150,193,'Consumo de O₂ ↑  ·  producción de CO₂ ↑');
    const breath = (1+Math.sin(t*(child?1.4:3.3)))/2;
    const scale = .92+breath*(child?.042:.14);
    let lungs = path(S,'M144 46v31l-16 16 5 6 17 -15 20 15 5 -7 -19 -15V46Z','warn-soft','warn');
    for (const flip of [false,true]) {
      const contour = flip
        ? 'M134 66C122 50 93 76 81 107C72 130 69 155 81 157Q103 156 129 147Q135 143 131 136Q119 127 131 115Q146 106 140 84Q139 71 134 66Z'
        : 'M134 66C122 50 93 76 81 107C72 130 69 155 81 157Q101 156 129 147C142 143 140 129 141 110Q142 76 134 66Z';
      let lobe = path(S,contour,'basic-soft','basic',2.5);
      lobe += path(S,'M136 91Q118 105 105 133m16 -26 -14 -2m10 9 4 14m-12 -3 -12 3','none','basic',2.5);
      lobe += path(S,flip?'M84 103Q95 128 123 147':'M84 102Q96 130 124 147M81 114Q91 116 98 122','none','basic',1);
      lungs += group(flip?'translate(300 0) scale(-1 1)':'',group(`translate(140 76) scale(${scale}) translate(-140 -76)`,lobe));
    }
    lungs += path(S,`M74 167Q146 ${137+breath*(child?4:16)} 225 167`,'none','clin',3);
    return panels(S,chem,label(S,150,24,child?'Centro respiratorio deprimido':state==='adult'?'Centro respiratorio estimulado':'Ventilación minuto ↑')+lungs+
      label(S,150,199,child?'Acidosis mixta':state==='adult'?'Alcalosis respiratoria':'PaCO₂ conservada'));
  });

  VIZ.a10c_glutatyon = el => scene(el,'Glutatión y metabolito tóxico en el hepatocito','Estado',[
    ['normal','Dosis terapéutica','El metabolito tóxico (NAPQI) se forma en pequeñas cantidades y se vuelve inocuo al conjugarse rápidamente con el glutatión hepático. [[K3 s. 160]]'],
    ['toxic','Dosis tóxica','Las vías normales de conjugación se saturan. El NAPQI acumulado agota el glutatión y puede unirse a los grupos sulfhidrilo del hepatocito. La muerte celular puede producir necrosis centrolobulillar. [[K3 s. 160]]'],
    ['met','Metionina','La metionina oral aumenta la síntesis hepática de glutatión. [[K3 s. 160]]'],
    ['nac','Acetilcisteína','La acetilcisteína oral o intravenosa se convierte por hidrólisis en cisteína, precursora del glutatión. Como los vómitos son frecuentes en la sobredosis de paracetamol, se prefiere la vía intravenosa. [[K3 s. 160]]']
  ], (S,t,state) => {
    const toxic = state==='toxic', therapy = state==='met'||state==='nac';
    const chem = label(S,150,24,'Paracetamol')+molecule(S,false)
      +label(S,150,193,toxic?'Vías de conjugación saturadas':'Metabolito tóxico · NAPQI');
    let cell = path(S,'M60 65Q67 43 105 44L186 43Q215 45 231 68L253 111Q258 124 242 143L217 163Q202 175 172 171L83 167Q64 164 54 144L41 109Q37 91 60 65Z','basic-soft','basic',2.6)
      +oval(S,82,123,23,20,'paper','basic')+oval(S,86,122,7,6,'basic-soft','basic');
    const target = toxic ? [207,130] : [173,96];
    // NAPQI üçgeni glutatyon cebine veya proteinin –SH ucuna ulaşır.
    const route = [ [84,76],[117,68],[143,72],target ];
    const particles = toxic?4:1;
    for (let i=0;i<particles;i++) {
      const [x,y] = S.boyunca(route,(t*.32+i/particles)%1);
      cell += group(`translate(${x} ${y})`,path(S,'M-5 4L0 -5 5 4Z','clin','clin',1));
    }
    const bound = (t*.32)%1 > .68;
    if (bound) cell += group(`translate(${target[0]} ${target[1]})`,path(S,'M-5 4L0 -5 5 4Z','clin','clin',1));
    if (!toxic) {
      cell += path(S,'M157 94l9 -6 7 11 7 -11 8 6 -9 16h-15Z','ok-soft','ok',2.5)
        +S.t(171,132,'GSH',{a:'middle',c:'b',renk:'ok'});
    } else {
      cell += path(S,'M146 143q8 -17 15 -5t15 0t14 1l11 -9','none','crit',4)
        +S.t(217,148,'–SH',{a:'middle',c:'b',renk:'crit'});
    }
    if (therapy) cell += S.akis([ [221,57],[203,68],[181,85] ],t,{n:3,r:3,renk:'ok'});
    const heading = state==='met'?'Metionina · síntesis de GSH ↑':state==='nac'?'Acetilcisteína → cisteína':'Hepatocito';
    const outcome = toxic?'Unión covalente a proteínas':therapy?'Se repone el glutatión':'Conjugación con glutatión';
    return panels(S,chem,label(S,150,24,heading)+cell+label(S,150,198,outcome));
  });
})();
