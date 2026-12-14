(function () {
  'use strict';
  const VIZ = window.VIZ;
  const mid = { a: 'middle', c: 'b' };
  const group = (x, y, svg) => `<g transform="translate(${x} ${y})">${svg}</g>`;
  function path(S, d, fill, stroke, w = 2) {
    return `<path d="${d}" fill="${S.renk(fill)}" stroke="${S.renk(stroke)}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"/>`;
  }
  function dot(S, x, y, r, color) {
    return S.daire(x,y,r,{ dolgu: color, renk: color });
  }
  function scene(el, title, choices, draw, caption, moving = true) {
    return SEKIL.sahne(el, {
      baslik: title, vb: [640,220], vbDar: [360,400], hareket: moving,
      secenek: { id:'mod', ad:title, liste:choices.map(ad => ({ ad, d:ad })) },
      ciz: (S,t,p) => {
        const [a,b] = draw(S,t,p.mod);
        return S.dar ? group(30,0,a) + group(30,195,b) : group(10,9,a) + group(330,9,b);
      },
      metin: p => caption[p.mod]
    });
  }

  // Kesitte çift yapraklı lipit tabaka ve içinden geçen serbest ilaç.
  function membrane(S) {
    let svg = '';
    for (let y=48; y<=148; y+=10) {
      for (const side of [-1,1]) {
        const x = 151 + side * 18;
        for (const d of [-2,2]) {
          svg += path(S,`M${x} ${y+d} l${-side*7} 0 l${-side*4} 2 l${-side*5} -1`,'none','basic',1.3);
        }
        svg += dot(S,x,y,3.3,'basic');
      }
    }
    return svg;
  }
  function brain(S) {
    return path(S,'M43 125 Q26 120 31 101 Q21 85 37 72 Q36 56 55 51 Q62 32 83 38 Q99 23 118 32 Q136 20 154 31 Q180 26 193 43 Q213 44 222 62 Q247 70 242 94 Q254 116 234 129 Q218 141 182 138 L167 155 Q149 150 145 136 Q126 146 105 139 Q84 152 68 136 Q50 143 43 125Z','basic-soft','basic',2.6)
      + path(S,'M40 88 Q66 91 61 71 Q58 57 80 53 M53 120 Q78 123 79 99 Q82 82 105 80 M91 44 Q110 51 101 65 M112 120 Q101 102 126 89 Q145 79 145 60 Q142 45 161 41 M146 132 Q147 112 177 103 Q195 97 196 78 M167 62 Q183 60 186 48 M195 123 Q217 122 226 103 M214 62 Q204 77 225 85','none','basic',2);
  }
  VIZ.a09b_ideal = el => scene(el,'Examine el paso',['No ionizado','Ionizado'],(S,t,mode)=>{
    const passes = mode === 'No ionizado';
    let a = membrane(S) + S.t(66,31,'Sangre',mid) + S.t(229,31,'Tejido cerebral',mid);
    for (let i=0; i<5; i++) {
      const u = (t*0.15+i/5)%1;
      const x = passes ? 34+228*u : 38+77*Math.sin(Math.PI*u);
      a += dot(S,x,64+i*16,5,'clin');
      if (!passes) a += S.daire(x,64+i*16,8,{dolgu:'none',renk:'clin',w:1});
    }
    a += S.t(151,179,'Bicapa lipídica',mid);
    let b = brain(S);
    if (passes) for (let i=0;i<7;i++) b += dot(S,72+i*21,76+17*Math.sin(i*2+t*.5),4,'clin');
    return [a,b+S.t(144,179,passes?'Paso rápido al cerebro':'Paso limitado',mid)];
  },{
    'No ionizado':'Que el agente ideal no esté ionizado en su mayor parte a pH fisiológico y sea liposoluble favorece un inicio rápido. [[K3 s. 109]]',
    'Ionizado':'La fracción no ionizada atraviesa con facilidad la barrera lipídica. [[K3 s. 109]]'
  });

  function vial(S,t) {
    let svg = path(S,'M110 40 H164 V55 C164 66 181 66 182 82 V146 Q182 156 172 156 H102 Q92 156 92 146 V82 C93 66 110 66 110 55Z','paper','basic',2.8)
      + path(S,'M95 94 Q116 88 138 94 T179 94 V144 Q179 152 171 152 H103 Q95 152 95 144Z','basic-soft','basic',1.3)
      + path(S,'M104 33 H170 V46 H104Z','basic-soft','basic')
      + path(S,'M108 31 V26 H166 V31Z','muted','muted');
    for (let i=0;i<14;i++) svg+=dot(S,102+(i*17)%70,103+(i*9)%40+2*Math.sin(t+i),2,'clin');
    return svg;
  }
  function vessel(S,t,artery) {
    let svg = path(S,'M16 67 C92 65 135 71 192 87 Q225 96 283 96 V127 Q229 127 189 123 C120 114 88 134 16 135Z','clin-soft','clin',2.4)
      + path(S,'M16 75 C92 73 141 79 189 94 Q232 105 283 103 M16 127 C89 126 137 108 190 116 Q231 121 283 120','none','clin',1.3);
    if (!artery) {
      svg = path(S,'M16 84 Q58 83 87 84 L52 48 L74 38 L125 78 Q162 88 283 66 V142 Q207 138 148 125 Q106 116 16 121Z','basic-soft','basic',2.4)
        + path(S,'M17 90 Q65 89 99 91 L62 50 M73 45 L119 83 Q152 97 282 73 M17 115 Q104 110 151 119 Q205 133 282 135','none','basic',1.3)
        + S.akis([ [65,44],[103,83],[142,98],[231,103] ],t,{renk:'basic',r:2.6,n:5,hiz:.18});
      for (let i=0;i<14;i++) {
        const u=(i/14+t*.13)%1;
        const x=18+263*(u*.35+u*u*.65);
        svg+=dot(S,x,103+Math.sin(i*2.4+u)*(5+16*u),2.4,'clin');
      }
      return svg;
    }
    for(let i=0;i<15;i++) {
      const u=(i/15+t*.13)%1;
      svg+=dot(S,20+192*u,103+Math.sin(i*3+u*2)*9*(1-u)+u*7,2.4,'clin');
    }
    for(let i=0;i<8;i++) {
      const x=205+i*4, y=104+(i%3)*4;
      svg+=path(S,`M${x-6} ${y+3} l6 -9 l5 3 l-6 10Z`,'warn-soft','warn',1.6);
    }
    return svg;
  }
  VIZ.a09b_ortam = el => scene(el,'Medio vascular',['Arteria','Vena'],(S,t,mode)=>{
    const artery=mode==='Arteria';
    return [S.t(139,17,'Vial · pH 10,5',mid)+vial(S,t)+S.t(139,182,'Solución al 2,5% · enol',mid),
      S.t(150,30,artery?'Sangre arterial · pH 7,4':'Sangre venosa',mid)+vessel(S,t,artery)
      +S.t(150,175,artery?'Forma ceto · precipitación de cristales':'Dilución continua',mid)];
  },{
    'Arteria':'En el vial alcalino se disuelve la forma enol. [[K3 s. 110]] Dentro de la arteria, al bajar el pH aumenta la forma ceto. Los cristales precipitados quedan atrapados en los vasos pequeños y causan isquemia y dolor. [[K3 s. 112]]',
    'Vena':'La sangre venosa diluye el fármaco de forma continua y no se observa precipitación. La inyección perivascular es dolorosa y una dosis grande puede producir necrosis tisular. [[K3 s. 112]]'
  });

  function ventricle(S,phase) {
    const squeeze=6*(1-Math.cos(phase*2*Math.PI));
    return path(S,'M113 58 Q119 44 112 28 L129 24 Q142 45 135 59 L152 64 Q169 54 162 34 Q156 17 170 14 Q195 7 205 29 L193 37 Q184 19 177 28 Q185 57 175 71 Q198 106 164 153 Q151 172 128 179 Q127 149 104 126 Q78 87 96 65Z','clin-soft','clin',2.6)
      +path(S,`M112 72 Q124 76 133 66 L151 76 L166 69 Q${190-squeeze} 111 138 ${160-squeeze} Q133 136 ${113+squeeze} 112 Q101 91 112 72Z`,'paper','clin',2)
      +path(S,'M112 71 l9 12 l12 -16 M152 75 q7 5 14 -6 M121 84 l-2 24 M127 80 l9 36','none','clin',1.4);
  }
  VIZ.a09b_dolasim = el => scene(el,'Agente de inducción',['Tiopental','Propofol'],(S,t,mode)=>{
    const fast=mode==='Tiopental', period=fast?.9:1.65;
    const pts=[];
    for(let x=15;x<=285;x+=2) {
      const u=((x/110-t)/period%1+1)%1;
      const amplitude=u<.14 ? u/.14 : Math.exp(-5*(u-.14))+.095*Math.exp(-Math.pow((u-.53)/.065,2));
      pts.push([x,125-64*amplitude]);
    }
    return [ventricle(S,t/period%1)+S.t(146,198,'VI',mid),
      S.t(150,32,'Pulso arterial',mid)+S.cizgi(pts,{renk:'clin',w:3})+
      S.ok([ [16,145],[284,145] ],{renk:'muted',w:1})+S.t(277,166,'Tiempo',{a:'end',c:'k'})+
      S.t(150,192,fast?'Puede aparecer taquicardia':'Bradicardia, sobre todo con opioide',mid)];
  },{
    'Tiopental':'El volumen sistólico, el gasto cardiaco y la resistencia vascular sistémica disminuyen según la dosis. Si aparece taquicardia compensadora, se acorta el intervalo entre pulsos. [[K3 s. 111]]',
    'Propofol':'La resistencia vascular sistémica y la presión arterial descienden. La taquicardia refleja es poco frecuente y, sobre todo junto con un opioide, puede aparecer bradicardia. [[K3 s. 113]]'
  });

  function slice(S,start,end,color) {
    const pt = v => [150+70*Math.sin(v*2*Math.PI),94-70*Math.cos(v*2*Math.PI)].join(' ');
    return path(S,`M150 94 L${pt(start)} A70 70 0 ${end-start>.5?1:0} 1 ${pt(end)} Z`,color,'paper',2);
  }
  VIZ.a09b_fraksiyon = el => scene(el,'Fracción plasmática',['Unión','Ionización'],(S,t,mode)=>{
    const detail=mode==='Ionización';
    let a = slice(S,0,.8,'basic')+(detail?slice(S,.8,.88,'warn')+slice(S,.88,1,'clin'):slice(S,.8,1,'clin'))+
      S.t(150,191,'Tiopental plasmático total',mid);
    // Ortadaki büyütme, oransal halkanın içinde bağlı–serbest değişimini gösterir.
    a += S.daire(150,94,42,{renk:'paper',dolgu:'paper'});
    a += path(S,'M118 92 Q116 76 130 74 Q142 72 148 82 L141 88 Q138 96 148 99 L155 96 Q160 112 146 117 Q134 122 128 113 Q116 111 118 100Z','basic-soft','basic');
    const exchange = (1-Math.cos(t*1.4))/2;
    a += dot(S,146+29*exchange,92-8*exchange,4.5,'clin');
    const rows=detail?[ [ 'basic','Unido a proteínas','80%'],['warn','Libre, ionizado','8%'],['clin','Libre, no ionizado','12%']]:
      [ ['basic','Unido a proteínas','80%'],['clin','Libre','20%'] ];
    let b='';
    rows.forEach(([color,label,value],i)=>{
      const y=55+i*43;
      b+=dot(S,10,y-5,5,color)+S.t(24,y,label,{c:'k'})+S.t(287,y,value,{a:'end',c:'b'});
    });
    return [a,b];
  },{
    'Unión':'El 80% del tiopental plasmático está unido a proteínas y el 20% está libre. La ampliación central muestra el equilibrio dinámico entre ambas fracciones. [[K3 s. 111–112]]',
    'Ionización':'Con un pKa de 7,6, el 60% del fármaco libre no está ionizado. Esto equivale al 12% del fármaco total, disponible de inmediato. [[K3 s. 111–112]]'
  });

  function mitochondrion(S,t,impaired) {
    let svg=path(S,'M25 100 C18 66 53 38 92 44 C137 52 157 54 195 42 C230 31 265 46 275 77 C291 126 251 151 210 146 C163 139 148 156 108 154 C69 152 36 141 25 100Z','basic-soft','basic',3)
      +path(S,'M34 95 Q30 58 65 54 Q77 51 76 62 L66 91 Q65 101 71 101 Q78 103 84 81 L90 61 Q94 53 106 58 L128 63 Q134 66 123 90 L117 108 Q116 117 122 118 Q130 120 139 93 L147 69 Q151 59 165 59 Q178 56 178 64 L166 95 Q163 107 170 108 Q178 109 187 83 L197 57 Q201 48 215 48 Q247 44 261 65 Q281 109 249 129 Q226 144 208 136 Q200 134 207 113 L216 87 Q218 78 212 77 Q206 75 197 97 L183 128 Q179 138 168 137 L150 140 Q141 140 147 121 Q148 113 142 115 Q137 116 130 134 Q125 147 111 144 Q63 144 47 122 Q36 112 34 95Z','paper','basic',2);
    const route=[ [40,89],[49,70],[65,61],[71,61],[64,87],[64,98],[71,104],[79,97],[90,68],[96,59],[109,62],[125,66] ];
    svg+=S.akis(impaired?route.slice(0,4):route,t,{renk:'accent',hiz:impaired?.07:.25,n:impaired?2:5,r:3.5});
    if(impaired) svg+=path(S,'M68 53 l11 15 M80 53 l-12 15','none','crit',3);
    return svg;
  }
  function fibers(S,injured) {
    let svg='';
    for(let i=0;i<4;i++) {
      const y=60+i*21, gap=injured?12+i*2:0;
      const band=(x,end)=>path(S,`M${x} ${y} Q${x+18} ${y-5} ${end} ${y-1} l-4 6 l5 6 Q${x+25} ${y+9} ${x} ${y+13}Z`,'clin-soft','clin',1.4);
      svg+=gap?band(25,141-gap+i*3)+band(141+gap+i*3,274):band(25,274);
      for(let x=35; x<267;x+=9) {
        if(gap && Math.abs(x-141-i*3)<gap+6) continue;
        svg+=path(S,`M${x} ${y+1} l-2 8`,'none','clin',1.5);
      }
    }
    return svg;
  }
  VIZ.a09b_pris = el => scene(el,'Modelo de miocito',['PRIS','Comparación'],(S,t,mode)=>{
    const impaired=mode==='PRIS';
    return [S.t(150,22,'Mitocondria',mid)+mitochondrion(S,t,impaired)+S.t(150,183,impaired?'Se altera el transporte de e⁻':'Transporte de e⁻',mid),
      S.t(150,22,'Fibra muscular',mid)+fibers(S,impaired)+S.t(150,183,impaired?'Necrosis muscular':'Integridad miofibrilar',mid)];
  },{
    PRIS:'En los modelos, el propofol altera la transferencia de electrones y la fosforilación oxidativa. Cuando el uso de energía no cubre la demanda, puede aparecer necrosis muscular. [[K3 s. 115]]',
    'Comparación':'En el miocito, la transferencia de electrones y la fosforilación oxidativa sustentan la producción de energía. [[K3 s. 115]]'
  });
})();
