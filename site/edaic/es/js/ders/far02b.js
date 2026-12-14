(function () {
  'use strict';
  const VIZ = window.VIZ;

  function path(S, d, fill, stroke, width = 1.6) {
    return `<path d="${d}" fill="${S.renk(fill)}" stroke="${S.renk(stroke)}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round"/>`;
  }
  function at(x, y, svg, scale = 1) {
    return `<g transform="translate(${x} ${y}) scale(${scale})">${svg}</g>`;
  }
  function label(S, x, y, text) {
    return S.t(x, y, text, { a: 'middle', c: 'b' });
  }
  function drug(S, x, y, product = false, scale = 1) {
    const d = product ? 'M-6 0 L-2 -6 L5 -4 L6 2 L1 6 Z' : 'M-6 -3 L0 -7 L6 -3 L6 3 L0 7 L-6 3 Z';
    return at(x, y, path(S, d, product ? 'basic' : 'clin', 'paper', 1), scale);
  }
  function enzyme(S, x, y, scale = 1) {
    return at(x, y, path(S, 'M-28 -17 Q-20 -34 -9 -24 L-6 -13 Q0 -5 7 -14 L13 -24 Q30 -31 34 -12 Q40 1 29 10 Q34 28 13 30 Q0 40 -13 29 Q-34 32 -32 12 Q-44 0 -28 -17Z', 'basic-soft', 'basic', 2.4)
      + path(S, 'M-23 5 Q-12 -1 -7 9 T10 16 M18 -8 Q29 -5 23 4 M-16 19 Q-10 24 -3 21', 'none', 'basic'), scale);
  }
  function cell(S, x, y, angle = 0) {
    return at(x, y, `<g transform="rotate(${angle})">`
      + path(S, 'M-14 1 C-16 -8 -4 -11 7 -8 C22 -4 14 8 3 9 C-5 11 -13 7 -14 1Z', 'clin-soft', 'clin')
      + path(S, 'M-7 0 Q-2 5 7 -1', 'none', 'clin') + '</g>');
  }
  function scene(el, title, options, draw, height = 220) {
    return SEKIL.sahne(el, {
      baslik: title, vb: [480, height], vbDar: [360, height], hareket: true,
      secenek: { id: 'mode', ad: title, liste: options.map(([d, ad]) => ({ d, ad })) },
      ciz: (S, t, p) => draw(S, t, p.mode),
      metin: p => options.find(([d]) => d === p.mode)[2],
    });
  }

  function tissue(S, i) {
    if (i === 0) return path(S, 'M-5 -25 C23 -32 31 -5 21 13 C12 35 -6 32 -10 19 Q-14 10 -3 5 Q5 1 -6 -3 C-23 -6 -22 -20 -5 -25Z', 'clin-soft', 'clin', 2)
      + path(S, 'M-4 -20 Q17 -24 19 -4 M-2 5 Q14 -5 11 -14 M0 6 Q13 10 11 20', 'none', 'clin');
    if (i === 1) return path(S, 'M-31 13 Q-21 7 -15 -4 Q-6 -19 15 -14 L32 -17 Q25 -9 17 0 Q6 18 -14 13Z', 'clin-soft', 'clin', 2)
      + path(S, 'M-19 9 Q-5 -10 18 -12 M-9 10 Q4 -5 20 -8 M-9 -7 l6 9 M-2 -11 l7 10 M5 -13 l6 9', 'none', 'clin');
    return [ [-12,-9],[8,-13],[16,6],[-4,13],[-19,8]].map(([x,y]) => at(x,y,
      path(S,'M-10 -5 Q-8 -14 2 -12 Q13 -10 12 1 Q12 12 1 12 Q-13 12 -10 -5Z','warn-soft','warn')
      + path(S,'M-7 2 Q-9 8 -3 9','none','warn',2.3))).join('');
  }
  VIZ.a02b_perfuzyon = el => scene(el, 'Resalte un grupo de tejidos', [
    ['renal','Flujo alto','El riñón es un ejemplo de órgano de flujo alto, al que llega primero el fármaco que sale del plasma. [[K3 s. 15]]'],
    ['muscle','Flujo medio','El músculo capta el fármaco después de los órganos de flujo alto. [[K3 s. 15]]'],
    ['fat','Flujo muy bajo','El flujo sanguíneo al tejido adiposo es muy bajo. El fármaco se distribuye a este grupo en último lugar. [[K3 s. 15]]'],
  ], (S,t,mode) => {
    const end = S.w - 112;
    let svg = label(S, 68, 21, 'Circulación');
    [54,126,198].forEach((y,i) => {
      const pts = [ [16,126], [58,126], [101,y], [end,y] ];
      const selected = ['renal','muscle','fat'][i] === mode;
      svg += S.cizgi(pts,{renk:'clin',w:17-i*3}) + S.cizgi(pts,{renk:'clin-soft',w:13-i*3})
        + S.akis(pts,t,{n:8-i*3,hiz:[0.25,0.14,0.065][i],r:3,renk:'clin'})
        + at(end+15,y,tissue(S,i)) + S.t(end+49,y+5,['Riñón','Músculo','Grasa'][i],{c:selected?'b':'m'});
      if (selected) {
        const route = pts.concat([ [end+9,y], [end+20,y-7] ]);
        const phase = (0.7+t*[0.29,0.17,0.08][i])%1;
        const [x,drugY] = S.boyunca(route,phase);
        svg += drug(S,x,drugY,false,0.9) + path(S,`M${end+48} ${y+12}h45`,'none','accent',3);
      }
    });
    return svg + drug(S,22,222,false,0.8) + S.t(36,227,'Fármaco hacia el tejido elegido');
  },240);

  VIZ.a02b_bariyer = el => scene(el,'Fármaco y estado de la barrera',[
    ['diff','Anestésico','Los anestésicos pequeños y liposolubles atraviesan la barrera íntegra por difusión simple. [[K3 s. 16]]'],
    ['stop','Relajante muscular','Los relajantes musculares grandes y polares permanecen en el lado sanguíneo y no ejercen efecto central. [[K3 s. 16]]'],
    ['healthy','Penicilina con barrera íntegra','La penicilina atraviesa mal la barrera hematoencefálica sana. [[K3 s. 16]]'],
    ['infl','Penicilina en la meningitis','El paso de la penicilina, que atraviesa mal la barrera sana, aumenta en la meningitis. [[K3 s. 16]]'],
  ], (S,t,mode) => {
    const w = S.w, mid = w/2;
    const inflamed = mode === 'infl';
    let svg = path(S,`M4 26 Q${mid} 12 ${w-4} 26 V109 H4Z`,'clin-soft','none')
      + label(S,60,51,'Sangre') + cell(S,54,76,-12) + cell(S,w-45,61,18);
    for(let i=0;i<3;i++){
      const a=5+i*(w-10)/3, b=a+(w-10)/3-2, c=(a+b)/2;
      svg += path(S,`M${a} 105 Q${c-12} 107 ${c} 99 Q${c+10} 94 ${c+23} 102 Q${b-12} 106 ${b} 104 l1 16 Q${c} 117 ${a} 122Z`,inflamed?'warn-soft':'basic-soft',inflamed?'warn':'basic')
        + at(c+6,106,path(S,'M-10 0 Q-2 -9 10 -2 Q14 3 3 4 Q-6 5 -10 0Z','basic','none'));
    }
    svg += path(S,'M10 188 Q33 181 43 167 L30 151 L48 161 Q54 151 65 149 L55 164 L78 161 L58 173 Q46 185 50 198 Q40 184 18 198Z','basic-soft','basic')
      + label(S,mid,205,'Tejido cerebral')
      + S.t(w-10,148,inflamed?'Inflamación':'Barrera íntegra',{a:'end',c:'k'});
    for(let i=0;i<4;i++){
      const u=(t*0.19+i/4)%1;
      const blocked=mode==='stop'||(mode==='healthy'&&i!==0);
      const y=blocked? 49+44*Math.sin(Math.PI*u):40+143*u;
      svg += drug(S,mid-20+i*13+5*Math.sin(u*5),y,false,mode==='stop'?1.35:0.85);
    }
    return svg;
  });

  VIZ.a02b_plasenta = el => scene(el,'Lado donde aumenta la unión a proteínas',[
    ['maternal','Aumento materno','Cuanto más fármaco unido a proteínas hay en la sangre materna, menos fármaco libre queda y el paso al feto se enlentece. [[K3 s. 16]]'],
    ['fetal','Aumento fetal','La elevada unión en la sangre fetal mantiene bajo el nivel de fármaco libre. El gradiente entre la sangre materna y la fetal aumenta el paso de la madre al feto. [[K3 s. 16]]'],
  ], (S,t,mode) => {
    const w=S.w, m=w/2, fetal=mode==='fetal';
    let svg=path(S,`M4 39 H${w-4} V177 H4Z`,'clin-soft','none')
      +path(S,`M${w-4} 45 C${m+42} 65 ${m+2} 29 ${m-17} 76 C${m-50} 154 ${m+11} 163 ${m+64} 152 Q${w-47} 143 ${w-4} 169`,'warn-soft','warn',3)
      +path(S,`M${w-4} 62 C${m+63} 79 ${m+17} 44 ${m-4} 82 C${m-27} 141 ${m+19} 148 ${m+64} 138 Q${w-47} 129 ${w-4} 154`,'basic-soft','basic',2)
      +label(S,68,26,'Sangre materna')+label(S,w-80,26,'Capilar fetal')
      +cell(S,39,67,-14)+cell(S,w-39,100,15);
    const protein=path(S,'M-16 1 Q-21 -10 -12 -13 Q-7 -19 -1 -12 L3 -6 L10 -10 Q20 -11 19 0 Q26 12 9 14 Q0 19 -5 13 Q-16 15 -16 1Z','basic-soft','basic',2);
    [0.17,0.34,0.68,0.81].forEach((f,i)=>{
      const x=w*f,y=[137,72,99,118][i];
      svg+=at(x,y,protein,0.8);
      if ((i>=2)===fetal) svg+=drug(S,x+3,y-8,false,0.7);
    });
    const n=fetal?5:2;
    for(let i=0;i<n;i++){
      const u=(t*(fetal?0.18:0.09)+i/n+0.24)%1;
      svg+=drug(S,48+(w*0.67-48)*u,103+9*Math.sin(u*6+i),false,0.65);
    }
    return svg+at(27,202,protein,0.66)+S.t(45,206,'Proteína')+drug(S,m+8,201,false,0.82)+S.t(m+23,206,'Fármaco libre');
  });

  VIZ.a02b_etkinlik = el => scene(el,'Actividad relativa',[
    ['less','Menor efecto','El metabolismo suele generar un producto menos activo que el fármaco original. [[K3 s. 18]]'],
    ['pro','Profármaco','El enalapril se transforma por metabolismo en el producto activo, el enalaprilato. [[K3 s. 18]]'],
    ['equal','Efecto equivalente','El metabolito puede ser tan activo como el fármaco original. En ese caso, la duración del efecto no puede deducirse del nivel plasmático del fármaco original. [[K3 s. 18]]'],
  ], (S,t,mode)=>{
    const m=S.w/2, left=m*0.43,right=S.w-left;
    let svg=label(S,left,28,mode==='pro'?'Enalapril':'Fármaco original')+label(S,right,28,mode==='pro'?'Enalaprilato':'Metabolito')
      +enzyme(S,m,93,0.86)+S.ok([ [left,69],[m-34,69] ],{renk:'muted'})+S.ok([ [m+34,69],[right,69] ],{renk:'muted'});
    for(let i=0;i<3;i++){
      const u=(t*0.16+i/3)%1;
      svg+=drug(S,left+(right-left)*u,67+15*Math.sin(Math.PI*u)**8,u>=0.5,0.92);
    }
    const bars=(x,h)=>path(S,`M${x-30} 175 h60 v-${h} h-60Z`,'accent-soft','accent',2);
    svg+=bars(left,mode==='pro'?0:48)+bars(right,mode==='less'?17:48)
      +label(S,left,198,mode==='pro'?'Sin actividad':'Activo')+label(S,right,198,mode==='less'?'Menos activo':mode==='equal'?'Equivalente':'Activo');
    return svg;
  });

  VIZ.a02b_konjugasyon = el => scene(el,'Elija el sustrato de la fase II',[
    ['met','Fase I y luego II','El metabolito quinol del propofol se conjuga por sulfatación; se añade un grupo sulfato. [[K3 s. 19]] La conjugación aumenta la hidrosolubilidad. [[K3 s. 19–20]]'],
    ['parent','Solo fase II','El propofol puede sufrir glucuronidación directa. [[K3 s. 19]] La conjugación aumenta la hidrosolubilidad. [[K3 s. 19–20]]'],
  ], (S,t,mode)=>{
    const m=S.w/2, met=mode==='met', u=(t*0.18+0.7)%1;
    // İskelet formülü: izopropil yan dalları ve fenolik oksijen korunur.
    const core=path(S,'M0 -18 L16 -9 V9 L0 18 L-16 9 V-9Z M-11 -7 L-1 -13 M11 -6 V6 M-12 6 L-2 12 M16 -9 L30 -17 L42 -10 M30 -17 V-30 M-16 -9 L-30 -17 L-42 -10 M-30 -17 V-30 M0 -18 V-31','none','clin',2.6);
    function molecule(x,attached){
      let s=core+label(S,0,-36,attached?'O': 'OH');
      if(met) s+=path(S,'M0 18 v10','none','clin',2)+label(S,0,44,'OH');
      if(attached) {
        const approach = Math.min(u/0.48,1);
        const dx = (1-approach)*-37, dy = (1-approach)*-27;
        if(approach===1) s+=path(S,'M8 -45 l8 -9','none','basic',2);
        s+=S.t(19+dx,-51+dy,met?'SO₃⁻':'GlcA',{renk:'basic',c:'b'});
      }
      return at(x,131,s);
    }
    const left=m*0.47,right=S.w-left;
    return label(S,left,30,met?'Metabolito quinol':'Propofol')+label(S,right,30,'Conjugado')
      +molecule(left,false)+molecule(right,true)
      +S.ok([ [left+47,130],[right-49,130] ],{renk:'basic'})
      +label(S,m,207,met?'Grupo añadido · Sulfato':'GlcA · Residuo de ácido glucurónico');
  });

  VIZ.a02b_etkilesim = el => scene(el,'Consumo de alcohol',[
    ['acute','Consumo agudo','El consumo agudo inhibe las enzimas microsomales. Al metabolizarse más lentamente el fármaco, su nivel plasmático puede aumentar. [[K3 s. 20–21]]'],
    ['chronic','Abuso crónico','El abuso crónico induce las enzimas microsomales. Al acelerarse el metabolismo, el nivel plasmático del fármaco puede disminuir. [[K3 s. 20–21]]'],
  ], (S,t,mode)=>{
    const fast=mode==='chronic',w=S.w;
    let svg=label(S,w/2,27,fast?'Inducción enzimática':'Inhibición enzimática')
      +path(S,`M4 143 Q${w*0.28} 127 ${w*0.54} 145 T${w-4} 141 v17 Q${w*0.76} 169 ${w*0.54} 160 T4 160Z`,'basic-soft','basic',2);
    [0.21,0.5,0.79].forEach((f,i)=>{
      const x=w*f,y=120+(i===1?4:0);
      svg+=enzyme(S,x,y,0.74);
      const converts=fast||i===1;
      const u=(t*(fast?0.24:0.09)+i/3+0.21)%1;
      const px=x+(u-0.5)*57,py=56+50*Math.sin(Math.PI*u);
      svg+=drug(S,px,py,converts&&u>0.5,0.85);
      if(!converts) svg+=path(S,`M${x-10} ${y-16} l19 0`,'none','warn',5);
    });
    return svg+drug(S,30,188)+S.t(43,193,'Fármaco')+drug(S,w/2+13,188,true)+S.t(w/2+27,193,'Metabolito')
      +label(S,w/2,224,'Membrana del retículo endoplásmico');
  },240);
})();
