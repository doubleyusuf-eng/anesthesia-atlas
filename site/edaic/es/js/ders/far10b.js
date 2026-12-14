(function () {
  'use strict';
  const VIZ = window.VIZ;
  const label = (S,x,y,s) => S.t(x,y,s,{a:'middle',c:'b'});
  function path(d, stroke, fill='none', w=2) {
    const color = x => x === 'none' ? x : 'var(--'+(/^(basic|clin)/.test(x) ? 'c-' : '')+x+')';
    return `<path d="${d}" fill="${color(fill)}" stroke="${color(stroke)}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
  }
  const group = (x,y,svg) => `<g transform="translate(${x} ${y})">${svg}</g>`;
  const repeat = (n,fn) => Array.from({length:n},(_,i)=>fn(i)).join('');
  function tube(d,width=16) {
    return path(d,'basic','none',width+4)+path(d,'basic-soft','none',width);
  }
  function drug(x,y,product=false) {
    return group(x,y,product ? path('M0 -5 L5 0 0 5 -5 0Z','accent','accent',1)
      : path('M-4 -3 Q0 -6 4 -3 L4 2 Q0 6 -4 2Z','clin','clin',1));
  }
  function stream(S,points,t,n,product=false) {
    return repeat(n,i=>drug(...S.boyunca(points,(t/5+(i+0.5)/n)%1),product));
  }
  function scene(el,title,choices,captions,draw) {
    return SEKIL.sahne(el,{
      baslik:title,vb:[450,242],vbDar:[360,242],hareket:true,sure:10,
      secenek:{id:'choice',ad:title,liste:choices.map((ad,i)=>({ad,d:String(i)}))},
      ciz:(S,t,p)=>group((S.w-360)/2,0,draw(S,t,+p.choice)),
      metin:p=>captions[+p.choice]
    });
  }
  VIZ.a10b_kodein = el => scene(el,'Fenotipo de CYP2D6',['Lentos','Rápidos'],[
    'En los metabolizadores lentos se forma poca morfina y el alivio del dolor es mínimo. [[K3 s. 146]]',
    'En los metabolizadores rápidos aumentan la formación de morfina y los efectos adversos asociados a ella. [[K3 s. 146]]'
  ],(S,t,i)=>{
    const branches = [ [ [122,120],[161,54],[219,54] ], [ [122,120],[219,120] ], [ [122,120],[161,190],[219,190] ] ];
    let svg = label(S,55,108,'Codeína')+tube('M20 124 H121',8)
      +stream(S,[ [26,124],[119,124] ],t,3);
    const names=['Codeína-6-','Norcodeína','Morfina'];
    branches.forEach((pts,k)=>{
      svg+=S.ok(pts,{renk:k===2?'accent':'basic',w:k===0?5:2})+stream(S,pts,t,k===2 ? (i?4:1) : (k===0?5:2),true)
        +label(S,282,pts[pts.length-1][1]-4,names[k]);
    });
    return svg+label(S,282,69,'glucurónido')+label(S,282,141,'10–20%')
      +label(S,282,211,'hasta 15%')+S.t(98,217,'CYP2D6',{c:'b',renk:'accent'})
      +path('M145 202 L155 184','accent');
  });

  function tissue(x,y) {
    return group(x,y,path('M-18 -13 Q-9 -25 8 -20 Q23 -17 24 -1 Q23 17 7 21 Q-12 25 -21 11 Q-26 -1 -18 -13Z','basic','basic-soft',1.5)
      +path('M-12 -3 Q-6 -11 0 -5 Q5 2 -2 6 Q-11 12 -12 -3Z','basic','paper',1));
  }
  VIZ.a10b_infuzyon = el => scene(el,'Fármaco y administración',['Fentanilo · bolo a dosis baja','Fentanilo · perfusión prolongada','Alfentanilo · perfusión','Remifentanilo · perfusión'],[
    'Con una dosis intravenosa baja de fentanilo (< 3 µg/kg), la distribución pone fin al efecto. [[K3 s. 147]]',
    'Tras una administración prolongada, los tejidos se saturan y la duración del efecto aumenta de forma considerable. [[K3 s. 147]]',
    'La duración del efecto del alfentanilo se alarga de forma notable cuando se perfunde para sedación. [[K3 s. 148]]',
    'Las esterasas del plasma y de los tejidos degradan rápidamente el remifentanilo. La semivida de eliminación es de 3–10 minutos. [[K3 s. 149]]'
  ],(S,t,i)=>{
    let svg = label(S,80,30,'Capilar')+tube('M12 82 C110 72 228 91 347 77',43)
      +repeat(4,k=>group(44+k*82,82,path('M-11 0 Q-9 -7 0 -6 Q14 -6 13 0 Q12 7 1 6 Q-10 7 -11 0Z','basic','paper',1.4)
      +path('M-5 0 Q0 3 6 -1','basic','none',1)))
      +repeat(6,k=>tissue(37+57*k,164+(k%2)*9));
    const split=i===3;
    svg+=stream(S,[ [15,73],[132,75],[split?175:341,73] ],t,i===0?3:8);
    if(i!==0) svg+=tube('M110 17 V36 Q110 43 121 49 L153 68',5)
      +stream(S,[ [110,18],[110,38],[150,67] ],t,2);
    if(i===0) svg+=S.ok([ [170,92],[155,146] ],{renk:'clin'})+stream(S,[ [170,92],[155,146] ],t,2);
    if(i===1) svg+=repeat(6,k=>drug(41+k*57,158+k%2*9)+drug(48+k*57,167+k%2*9));
    if(split) svg+= repeat(2,k=>group(184,75+k*89,path('M-12 -8 Q-2 -21 11 -8 L3 -3 12 4 Q5 18 -10 9Z','accent','accent-soft')))
      +repeat(5,k=>group(208+25*k,72+4*(k%2),path('M-3 -3 l3 2 -2 3 M3 3 l3 2','accent')))
      +label(S,245,33,'Esterasa');
    return svg+label(S,180,222,['Paso al tejido','Saturación tisular','Mayor duración en perfusión','Degradación en plasma y tejido'][i]);
  });

  function liver(x,y) {
    return group(x,y,path('M-59 16 C-59 -15 -47 -42 -18 -41 C8 -39 24 -31 56 -30 C48 -13 37 -4 22 1 C11 6 3 17 -10 16 C-26 13 -37 35 -51 34 Q-59 32 -59 16Z','clin','clin-soft')
      +path('M4 -35 Q7 -16 -3 6 M-20 15 Q-15 5 -6 4','clin')
      +path('M-6 11 Q-18 -4 -38 -13 M-6 11 Q-4 -5 17 -18 M-25 -6 L-23 -19','basic','none',3));
  }
  VIZ.a10b_ilkgecis = el => scene(el,'Combinación oral',['Oxicodona','Naloxona'],[
    'El 85% de la oxicodona oral alcanza la circulación sistémica. [[K3 s. 149]]',
    'La naloxona actúa localmente en el intestino. El fármaco absorbido sufre un marcado primer paso hepático. [[K3 s. 149–150]]'
  ],(S,t,i)=>{
    const portal=[ [95,145],[126,136],[155,110],[181,96] ];
    return tube('M53 100 C24 106 29 126 51 125 L77 122 C93 122 94 138 78 141 L57 144 Q38 148 46 160 Q50 168 71 164 L98 157',15)
      +tube('M95 145 Q127 141 144 119 T181 96',9)+tube('M212 85 C248 96 266 120 344 115',15)
      +liver(190,90)+label(S,185,30,'Hígado')+label(S,66,196,'Intestino')+label(S,287,155,['Circulación','sistémica'])
      +stream(S,portal,t,3)+stream(S,[ [48,145],[62,143],[83,139] ],t,i?4:2)
      +(i?path('M170 76 l8 8 m-1 -9 l-7 10 M199 68 l6 6 m0 -7 l-6 8','accent')
        :stream(S,[ [218,89],[261,106],[295,115],[341,115] ],t,5))
      +label(S,i?177:289,i?220:82,i?'Fuerte primer paso':'85%');
  });

  VIZ.a10b_birikim = el => scene(el,'Sitio de acumulación',['Feto','Insuficiencia renal'],[
    'La norpetidina fetal alcanza su pico unas 4 horas después de la primera dosis intramuscular materna. El bajo aclaramiento fetal triplica la semivida de ambos fármacos. [[K3 s. 150]]',
    'La norpetidina formada en el hígado se acumula en la insuficiencia renal. Se ha asociado a alucinaciones y convulsiones tonicoclónicas generalizadas. [[K3 s. 150]]'
  ],(S,t,i)=>{
    const pool=repeat(12,k=>drug(227+(k%4)*17,118+Math.floor(k/4)*15,true));
    if(i) return liver(72,97)+tube('M89 114 C149 147 181 107 248 122',18)
      +stream(S,[ [91,115],[147,128],[209,118] ],t,3,true)
      +group(302,111,path('M-6 -43 C15 -52 35 -28 34 -1 C36 29 18 47 -2 42 C-23 37 -26 13 -11 8 C2 4 0 -5 -9 -10 C-24 -19 -22 -37 -6 -43Z','clin','clin-soft')
      +path('M9 -29 Q28 -18 21 6 Q16 27 3 29 M5 -9 Q13 2 -2 11 L-4 55','clin'))
      +pool+label(S,70,174,'Hígado')+label(S,290,191,'Riñón')+label(S,180,226,'Acumulación de norpetidina');
    return path('M10 66 H345 V169 H10Z','none','clin-soft')
      +path('M345 57 H301 Q280 58 274 78 C266 95 225 74 205 93 C180 117 142 88 126 112 C116 139 146 160 174 146 Q207 128 235 148 Q279 171 310 151 L345 141Z','basic','basic-soft')
      +tube('M342 77 Q309 80 289 99 C251 123 228 99 197 115 S158 133 150 124',10)
      +stream(S,[ [43,137],[82,128],[122,127],[151,123],[197,117] ],t,4)
      +stream(S,[ [197,117],[232,110],[265,112],[291,98],[314,84],[340,78] ],t,5,true)+label(S,70,48,'Sangre materna')+label(S,270,41,'Lado fetal')
      +label(S,150,201,'Vellosidad placentaria')+path('M148 182 L144 151','muted')
      +label(S,262,209,['Norpetidina fetal','pico ≈ 4 h']);
  });

  function membrane(y) {
    return group(0,y,path('M8 0 H352 V16 H8Z','none','basic-soft')
      +repeat(43,k=>group(11+8*k,0,path('M-2 1 l2 6 -1 2 M2 15 l-2 -5 1 -2','basic','none',1)
      +'<circle r="2.5" fill="var(--c-basic)"/><circle cy="16" r="2.5" fill="var(--c-basic)"/>')));
  }
  function receptor(x,y,active=true) {
    const col=active?'clin':'muted';
    return group(x,y,path('M-17 -12 Q-20 -30 -11 -27 Q-8 -26 -6 -18 Q0 -10 6 -19 Q11 -30 16 -25 Q22 -20 16 -8 L13 17 Q11 26 5 20 L2 13 Q-2 8 -4 20 Q-10 30 -13 19Z',col,active?'clin-soft':'paper')
      +path('M-10 -9 l4 22 M-3 -8 l3 16 M5 -9 l3 22 M12 -10 l-2 17',col,'none',1.5));
  }
  VIZ.a10b_ikiliyol = el => scene(el,'Analgésico',['Tramadol','Tapentadol'],[
    'El tramadol estimula especialmente el receptor µ. Reduce la recaptación de noradrenalina y de 5-HT y aumenta la liberación presináptica de 5-HT. [[K3 s. 151]]',
    'El tapentadol es un agonista µ y reduce la recaptación de noradrenalina. Su efecto sobre la recaptación de 5-HT es débil. [[K3 s. 152]]'
  ],(S,t,i)=>{
    let svg=path('M15 18 Q53 27 89 24 Q123 16 139 34 Q155 54 208 43 Q248 29 285 40 Q327 49 344 72 Q345 104 310 101 C263 93 235 115 199 99 Q160 83 112 96 Q52 108 17 83Z','basic','basic-soft')
      +label(S,83,57,'Terminal nervioso')+membrane(171)+receptor(68,170)+drug(68,149)
      +label(S,67,224,'Agonismo µ');
    for(const [x,ad] of [ [180,'Noradrenalina'],[292,'5-HT'] ]) {
      svg+=group(x,94,path('M-12 -8 Q-17 -21 -8 -20 L0 -5 L8 -20 Q18 -22 13 -9 L6 5 Q0 14 -6 4Z','basic','paper'))
        +S.ok([ [x,151],[x,107] ],{renk:'basic',kesik:true})
        +path('M'+(x-9)+' 124 h18','clin','none',i&&x===292?2:5)
        +label(S,x,224,ad);
    }
    svg+= S.daire(240,79,13,{renk:'basic',dolgu:'paper'})+repeat(3,k=>drug(234+k*5,78+k%2*4,true));
    if(!i) svg+=S.ok([ [239,96],[239,148] ],{renk:'accent'})+stream(S,[ [239,98],[239,149] ],t,3,true);
    return svg;
  });

  // İşaret yanıtın niteliğini gösterir. Boş konum kaynakta sınıflandırılmamış reseptördür.
  const profiles=[
    ['ant','ant','ant',''],['ant','ago','',''],['ant','pars','pars',''],
    ['pars','ant','ant','weak'],['partAnt','pars','','']
  ];
  VIZ.a10b_reseptor = el => scene(el,'Perfil de receptores',['Naloxona','Nalorfina','Pentazocina','Buprenorfina','Nalbufina'],[
    'La naloxona es antagonista de los receptores µ, κ y δ. Su afinidad es máxima por el receptor µ. [[K3 s. 152]]',
    'La nalorfina es agonista κ y antagonista µ. [[K3 s. 153]]',
    'La pentazocina es agonista parcial κ y δ y antagonista µ. [[K3 s. 153]]',
    'La buprenorfina es agonista parcial de µ y NOP. Su efecto sobre NOP es muy débil. Es antagonista de los receptores κ y δ. [[K3 s. 153]]',
    'La nalbufina es agonista parcial en κ y antagonista parcial en µ. [[K3 s. 153]]'
  ],(S,t,i)=>membrane(100)+profiles[i].map((type,k)=>{
    const x=47+88*k, name=['µ','κ','δ','NOP'][k];
    let svg=label(S,x,34,name)+receptor(x,100,!!type);
    if(!type) return svg+label(S,x,202,'—');
    svg+=drug(x,80-Math.max(0,Math.cos(t*1.26))*16);
    const text={ant:['Antagonista'],ago:['Agonista'],pars:['Agonista','parcial'],weak:['Agonista','parcial','muy débil'],partAnt:['Antagonista','parcial']};
    if(type==='ant'||type==='partAnt') svg+=path('M'+x+' 127 v25 m-9 0 h18','clin','none',type==='ant'?4:2);
    else svg+=S.ok([ [x,127],[x,type==='ago'?176:type==='weak'?139:155] ],{renk:'accent',w:3});
    return svg+S.t(x,195,text[type],{a:'middle',c:'k',lh:16});
  }).join(''));
})();
