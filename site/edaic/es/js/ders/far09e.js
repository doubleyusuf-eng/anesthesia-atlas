(function () {
  'use strict';
  const VIZ = window.VIZ;
  const centered = {a:'middle', c:'b'};
  const join = (n, draw) => Array.from({length:n}, (_, i) => draw(i)).join('');
  const path = (S, d, fill, stroke, width = 2) =>
    `<path d="${d}" fill="${S.renk(fill)}" stroke="${S.renk(stroke)}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round"/>`;
  const group = (transform, svg) => `<g transform="${transform}">${svg}</g>`;
  const dot = (S, x, y, r, color) => S.daire(x,y,r,{renk:color,dolgu:color,w:1});
  const label = (S,x,y,value,color='ink') => S.t(x,y,value,{...centered,renk:color});
  function scene(el, title, control, height, draw, motion = true) {
    const rows = Array.from(el.querySelectorAll('[data-durum]'));
    const captions = Object.fromEntries(rows.map(row => [row.dataset.durum,row.innerHTML]));
    return SEKIL.sahne(el,{
      baslik:title, vb:[400,height], vbDar:[360,height], hareket:motion,
      secenek:{id:'state',ad:control,liste:rows.map(row=>({d:row.dataset.durum,ad:row.previousElementSibling.textContent}))},
      ciz:(S,t,p)=>group(`translate(${(S.w-360)/2} 0)`,draw(S,t,p.state)),
      metin:p=>captions[p.state]
    });
  }
  function vessel(S,d,width) {
    return path(S,d,'none','crit',width+5) + path(S,d,'none','crit-soft',width);
  }
  function liver(S) {
    return path(S,'M12 52 C14 24 29 10 64 10 Q91 8 115 20 Q133 24 154 16 Q145 40 116 46 Q93 46 75 68 Q52 94 25 95 Q14 93 12 77 Z','clin-soft','clin') +
      path(S,'M77 12 Q90 27 86 44 M86 44 Q68 41 52 32 M86 44 Q66 58 46 75 M87 43 Q111 39 126 30','none','clin',2);
  }

  const gasColors = ['accent','basic','clin'];
  VIZ.a09e_alveol = el => scene(el,'Volumen alveolar y composición del gas','N₂O inspirado',338,(S,t,state)=>{
    const high = state === 'yuksek';
    const mix = high ? [ [70,28,2],[54,43,3],[59.5,37.8,2.7] ] : [ [20,78,2],[11.1,86.7,2.2],[12,85.8,2.2] ];
    const stages = ['Inspirado','Tras la captación capilar','Al reponerse el volumen'];
    let svg = '';
    mix.forEach((row,i)=>{
      const y = i*94+4;
      const scale = i===1 ? Math.sqrt(high ? .65 : .90) : 1;
      const sac = path(S,'M29 5 L29 20 C28 28 12 25 8 43 C1 65 19 82 39 81 C63 85 82 62 73 43 C67 26 49 28 48 19 L48 5','basic-soft','basic',2.5);
      const cap = vessel(S,'M1 58 C7 91 54 103 77 72',6);
      svg += group(`translate(8 ${y}) scale(.92)`,cap + group(`translate(39 6) scale(${scale}) translate(-39 0)`,sac) +
        (i===1 ? S.akis([ [37,45],[36,73],[39,89],[66,82] ],t,{renk:'accent',n:high?5:2,r:3}) :
         S.akis([ [38,0],[38,23],[43,45] ],t,{renk:'basic',n:2,r:3})));
      svg += S.t(99,y+22,stages[i],{c:'b'});
      let x=100;
      row.forEach((n,j)=>{
        svg += path(S,`M${x} ${y+43}h${n*2.44}`,'none',gasColors[j],8);
        x+=n*2.44;
      });
      svg += S.t(99,y+70,row.map((n,j)=>['N₂O','O₂','Agente'][j]+' '+String(n).replace('.',',')+'\x25').join(' · '),{c:'k'});
    });
    return svg+label(S,180,320,high?'FA/FI = 59,5 / 70 = 0,85':'FA/FI = 12 / 20 = 0,60','accent');
  });

  VIZ.a09e_kobalt = el => scene(el,'Cofactor B₁₂ y metionina sintetasa','Exposición',257,(S,t,state)=>{
    if(state==='2') {
      // İlik alanı, trabeküller ve çekirdekli öncül hücreler.
      let marrow=path(S,'M13 48 Q55 23 91 41 T170 40 T252 38 Q294 21 347 41 V177 Q308 193 261 180 T174 185 T90 181 Q48 170 13 187 Z','clin-soft','warn',4);
      marrow+=path(S,'M18 53 Q43 75 47 106 T71 176 M48 101 Q70 87 84 48 M192 44 Q180 68 196 96 T213 179 M198 106 Q224 111 238 169 M291 39 Q267 80 294 107 T321 179','none','warn',6);
      marrow+=join(22,i=>{
        const x=27+(i*67)%301,y=62+(i*41)%99;
        const r=i===10?14:5+i%3;
        return S.daire(x,y,r,{renk:'clin',dolgu:'paper'})+dot(S,x+1,y,r*.53,'clin');
      });
      return marrow+label(S,180,22,'Médula ósea')+label(S,180,214,'Pocas horas · cambio megaloblástico')+label(S,180,239,'Días · posible agranulocitosis');
    }
    const active = state==='0';
    const color = active?'basic':'clin';
    const enzyme = path(S,'M59 144 C45 119 67 94 95 98 C115 69 143 87 146 108 Q149 134 169 135 Q191 137 202 107 C208 83 241 79 252 98 C290 94 307 121 293 144 Q314 166 290 183 C278 213 248 203 231 209 Q204 226 182 204 Q152 219 130 201 C93 212 62 193 65 171 Q46 158 59 144 Z','basic-soft','basic');
    const ring = group('translate(172 106)',path(S,'M-26 -5 L-17 -20 L-4 -16 L9 -22 L23 -14 L21 0 L29 12 L14 23 L2 18 L-11 23 L-24 15 Z','paper',color) + label(S,0,5,active?'Co(I)':'Co(II)',color));
    const route = [ [17,77],[77,77],[136,65],[180,66],[223,70],[286,74],[335,74] ];
    return enzyme+ring+label(S,180,172,'Metionina sintetasa')+
      label(S,78,29,['Homocisteína','+ metil-THF'])+label(S,287,29,['Metionina','+ THF'])+
      S.ok(route,{renk:color,kesik:!active})+
      S.akis(active?route:route.slice(0,3),t,{renk:color,n:active?4:2,r:3})+
      (!active?path(S,'M174 53 V77','none','clin',5):'')+
      label(S,180,245,active?'B₁₂ activa':'Síntesis de THF, timidina y ADN ↓',color);
  });

  VIZ.a09e_tup = el => scene(el,'Fases en la bala de Entonox y gas que sale de la válvula','Estado de la bala',258,(S,t,state)=>{
    const mixed = state==='karisik', end=state==='son';
    const level=end?179:135;
    const shell='M55 82 Q56 63 76 55 L78 40 H109 L111 55 Q133 65 134 83 V216 Q134 231 120 231 H69 Q55 230 55 217 Z';
    let svg = path(S,shell,'basic-soft','basic',4)+
      path(S,'M78 40 V30 H86 V17 H101 V28 H120 V39 H106 V44 Z','muted','ink')+
      path(S,'M74 14 H110','none','basic',7)+
      path(S,'M120 32 H181 Q197 32 207 48 L226 62 H320','none','muted',9)+
      path(S,'M120 32 H181 Q197 32 207 48 L226 62 H320','none','paper',5);
    svg+=`<defs><pattern id="far09e-omuz" patternUnits="userSpaceOnUse" width="14" height="14"><rect width="14" height="14" fill="var(--paper)"/><path d="M0 0h7v7H0z M7 7h7v7H7z" fill="${S.renk('basic')}"/></pattern></defs><path d="M58 78 Q61 65 77 57 L79 51 H108 L110 57 Q125 63 131 78 Z" fill="url(#far09e-omuz)"/>`;
    if(!mixed) svg+=path(S,`M58 ${level} Q75 ${level-5} 94 ${level} T131 ${level} V215 Q131 228 119 228 H70 Q58 228 58 215 Z`,'accent-soft','accent');
    const n=end?12:32;
    svg+=join(n,i=>{
      const x=66+(i*17%59), y=78+(i*31%142)+2*Math.sin(t+i);
      const color=mixed?(i%2?'accent':'basic'):(y>level||end?'accent':'basic');
      return dot(S,x,y,2.8,color);
    });
    const out=[ [126,32],[183,32],[205,46],[228,62],[316,62] ];
    svg+=S.akis(out,t,{renk:mixed||end?'accent':'basic',n:4,r:3.3});
    if(mixed) svg+=S.akis(out,t+.32,{renk:'basic',n:4,r:3.3});
    return svg+label(S,247,98,'Salida de la válvula')+label(S,246,126,mixed?'50:50 N₂O/O₂':end?'Se acerca al 100% de N₂O':'Rico en O₂',end?'accent':'basic')+
      label(S,93,252,mixed?'Gas homogéneo':'Mezcla separada')+
      dot(S,188,191,4,'accent')+S.t(199,196,'N₂O')+dot(S,259,191,4,'basic')+S.t(270,196,'O₂');
  });

  const profiles = {
    'Halotano':[.74,.38,1,'↓↓↓','↓↓','↓'], 'Isoflurano':[1.34,.8,2,'↓','↑↑','↓↓'],
    'Enflurano':[1.16,.58,1,'↓↓','↑','↓'], 'Desflurano':[1.16,.96,2,'Mínima','↑','↓↓'],
    'Sevoflurano':[1,.8,1,'↓','Sin cambios','↓']
  };
  VIZ.a09e_dolasim = el => scene(el,'Respuesta ventricular y arteriolar sistémica','Agente volátil',228,(S,t,state)=>{
    const [rate,amplitude,dilation,force,pulse,resistance]=profiles[state];
    const contraction=(1-Math.cos(t*rate*4))/2*amplitude;
    const width=1-contraction*.30;
    const lumen=13+dilation*5;
    const heart=path(S,'M78 41 Q78 29 96 33 Q124 37 137 68 C151 105 113 148 83 174 C70 178 45 140 35 116 Q12 70 41 49 Q55 35 78 41 Z','clin-soft','clin',3)+
      group(`translate(81 74) scale(${width} ${1-contraction*.24}) translate(-81 -74)`,
        path(S,'M79 59 C96 45 117 54 120 81 Q124 114 83 151 Q62 123 57 95 Q50 68 67 57 L74 69 Z','paper','clin',2))+
      path(S,'M94 50 L92 29 Q94 9 113 10 Q133 11 136 30 L135 46 L122 46 L122 29 Q118 19 111 24 Q105 28 110 49','crit-soft','crit',2);
    let svg=heart+vessel(S,'M179 86 C217 85 231 66 267 69 S310 83 342 68',lumen);
    svg+=S.akis([ [180,86],[213,82],[241,72],[269,69],[308,76],[341,68] ],t,{renk:'crit',r:3,hiz:.24*rate});
    return svg+label(S,250,123,'Arteriola sistémica')+label(S,250,149,'Resistencia '+resistance,'clin')+
      label(S,81,200,'Contracción '+force)+label(S,243,200,'FC '+pulse);
  });

  VIZ.a09e_perfuzyon = el => scene(el,'Distribución del flujo en las ramas coronarias','Perfusión',215,(S,t,state)=>{
    const steal=state==='varsayim';
    const top='M87 105 C130 102 145 57 188 52 S263 44 335 46';
    const bottom='M87 105 C135 111 144 150 191 155 S274 160 335 158';
    let svg=path(S,'M10 169 Q82 53 181 24 Q257 5 347 15 L347 186 Q261 179 190 198 Q76 211 10 191 Z','clin-soft','none');
    svg+=vessel(S,top,21)+vessel(S,bottom,14)+vessel(S,'M12 106 Q52 108 88 105',22);
    svg+=path(S,'M181 147 Q198 160 216 148 Q201 148 183 146 Z','warn','warn',1);
    const upper=[ [14,106],[88,105],[127,88],[160,63],[188,52],[247,46],[333,46] ];
    const lower=[ [89,105],[122,117],[155,141],[190,155],[250,159],[332,158] ];
    return svg+S.akis(upper,t,{renk:'crit',n:8,hiz:.23,r:3})+
      S.akis(lower,t,{renk:'clin',n:steal?2:5,hiz:steal?.13:.22,r:3})+
      label(S,245,28,'Arteriola dilatada')+label(S,240,190,'Lecho vascular enfermo');
  });

  VIZ.a09e_ortam = el => scene(el,'Productos de reacción del sevoflurano en distintos entornos','Entorno',214,(S,t,state)=>{
    let source,product,medium;
    if(state==='sise') {
      source=path(S,'M52 35 H93 V55 Q96 62 110 67 Q120 72 120 85 V159 Q120 170 109 170 H37 Q26 169 26 158 V84 Q26 72 39 66 Q52 60 52 54 Z','paper','basic',3)+
        path(S,'M31 100 Q52 94 74 100 T115 99 V156 Q115 165 108 165 H39 Q31 165 31 155 Z','basic-soft','basic')+
        path(S,'M50 33 H95 V17 H50 Z','muted','ink')+join(6,i=>path(S,`M${54+i*7} 20v9`,'none','paper',1))+
        path(S,'M116 105 l-6 8 5 5 -7 7 7 8','none','clin',3);
      medium='Superficie de vidrio'; product=['HF','Ácido fluorhídrico'];
    } else if(state==='karaciger') {
      source=group('translate(0 43)',liver(S));
      medium='Hígado · CYP2E1'; product=['Hexafluoroisopropanol','+ F⁻ inorgánico'];
    } else {
      source=path(S,'M30 48 H118 V151 L109 166 H39 L30 151 Z','paper','basic',3)+
        path(S,'M25 49 V38 H50 V24 H63 V38 H94 V24 H107 V38 H124 V49 Z','basic-soft','basic')+
        join(42,i=>{const x=40+(i%7)*11+(Math.floor(i/7)%2)*3, y=80+Math.floor(i/7)*13;
          return path(S,`M${x} ${y}l4 -3 5 2 1 6 -4 3 -5 -2 Z`,'warn-soft','warn',1);})+
        join(3,i=>path(S,`M${52+i*21} 74q-5 -5 0 -10t0 -10`,'none','clin',1.5));
      medium='Absorbente de CO₂'; product=['Compuestos A–E','Se libera calor'];
    }
    const route=[ [143,106],[200,106] ];
    return source+S.ok(route,{renk:'accent'})+S.akis(route,t,{renk:'accent',r:3,n:2})+
      label(S,273,107,product,'clin')+label(S,99,195,medium);
  });

  VIZ.a09e_karaciger = el => scene(el,'Unión de un metabolito del halotano a una proteína hepática','Vía metabólica',229,(S,t,state)=>{
    const ox=state==='oks';
    let svg=group('translate(3 57) scale(.8)',liver(S))+
      label(S,78,171,ox?'Vía oxidativa':'Hígado hipóxico');
    const route=[ [101,100],[151,100],[190,88],[217,91],[248,98] ];
    if(ox) {
      svg+=path(S,'M251 99 Q262 103 262 89 Q258 66 277 61 Q290 57 299 68 Q317 53 331 70 C351 83 333 98 345 108 C357 130 343 150 322 143 Q306 161 291 144 Q268 155 261 134 Q243 128 251 99 Z','basic-soft','basic')+
        path(S,'M276 87 Q290 70 303 88 T330 93 M274 127 Q288 113 300 128 T331 123','none','basic',2)+
        S.ok(route,{renk:'accent'})+S.akis(route,t,{renk:'accent',n:2,r:3})+
        path(S,'M248 98 l5 -6 7 2 1 8 -7 4 Z','accent','accent')+
        label(S,292,171,'Proteína hepática')+label(S,180,34,'Cloruro de trifluoroacetilo')+
        label(S,180,212,'Enlace covalente → posible acción como hapteno','clin');
    } else {
      svg+=S.ok(route.slice(0,3),{renk:'clin'})+
        S.akis(route.slice(0,3),t,{renk:'clin',n:3,r:3})+
        path(S,'M190 88 Q218 73 233 64 M190 88 Q213 102 231 119','none','clin')+
        label(S,272,65,'F⁻','clin')+label(S,285,121,['Metabolitos','reducidos'],'clin')+
        label(S,180,34,'Metabolismo reductivo');
    }
    return svg;
  });

  VIZ.a09e_eter = el => scene(el,'Enlace éter, halógenos y centro quiral','Agente',336,(S,t,state)=>{
    // Ortak CHF₂–O kolu solda. Yıldız dört farklı gruba bağlı karbonu izler.
    const enf=state==='enf';
    const atoms=[
      [44,102,'C'],[44,49,'H'],[17,146,'F'],[72,146,'F'],
      [112,74,'O'],[187,102,'C'],[187,47,enf?'F':'H'],[188,159,'F'],
      [268,75,'C'],[268,23,enf?'H':'F'],[319,75,enf?'Cl':'F'],[268,137,'F']
    ];
    const bonds=[ [0,1],[0,2],[0,3],[0,4],[4,5],[5,6],[5,7],[5,8],[8,9],[8,10],[8,11] ];
    const sticks=bonds.map(([a,b])=>{
      const [x,y]=atoms[a], [u,v]=atoms[b], length=Math.hypot(u-x,v-y);
      const dx=12*(u-x)/length,dy=12*(v-y)/length;
      return S.cizgi([ [x+dx,y+dy],[u-dx,v-dy] ],{renk:'muted',w:2.4});
    }).join('');
    let clinical;
    if(enf) {
      // Bir saniyelik pencerede üç diken ve ardından gelen yavaş dalga.
      const trace=Array.from({length:301},(_,i)=>{
        const phase=(i/100+3*t)%1;
        const spike=27*Math.exp(-(((phase-.17)/.026)**2));
        const trough=9*Math.exp(-(((phase-.23)/.048)**2));
        const wave=10*Math.exp(-(((phase-.55)/.17)**2));
        return [30+i,265-spike+trough-wave];
      });
      clinical=S.cizgi(trace,{renk:'clin',w:2.5})+path(S,'M30 281v5h300v-5','none','muted',1.4)+label(S,180,314,'EEG con concentración alta · 3 Hz');
    } else {
      const chamber=path(S,'M47 233 Q47 224 56 224 H142 Q150 224 150 233 V297 H47 Z','paper','basic',2.5)+
        path(S,'M50 267 Q74 262 98 267 T147 266 V294 H50 Z','basic-soft','basic')+
        path(S,'M48 301h103 M55 307h86','none','clin',3)+
        path(S,'M125 223v-9h37','none','basic',5)+
        S.akis([ [96,265],[98,250],[113,239],[126,231],[126,214],[162,214] ],t,{renk:'basic',r:2.8,n:4});
      clinical=chamber+label(S,245,249,'Tec 6')+label(S,247,278,'39 °C · 2 atmósferas');
    }
    return clinical+sticks+atoms.map(([x,y,atom])=>label(S,x,y+5,atom,atom==='O'?'clin':atom==='F'?'basic':atom==='Cl'?'accent':'ink')).join('')+
      label(S,enf?281:201,enf?66:97,'*','accent')+
      label(S,180,204,enf?'Enflurano · centro quiral CHClF':'Desflurano · centro quiral CHF');
  });
})();
