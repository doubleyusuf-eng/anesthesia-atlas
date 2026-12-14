(function () {
  'use strict';
  const VIZ = window.VIZ;
  const middle = {a:'middle', c:'b'};
  const scene = {vb:[600,260], vbDar:[360,260], hareket:true};
  function path(S, d, fill, stroke, width = 2) {
    return `<path d="${d}" fill="${S.renk(fill)}" stroke="${S.renk(stroke)}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round"/>`;
  }
  function group(x, y, drawing, scale = 1) {
    return `<g transform="translate(${x} ${y}) scale(${scale})">${drawing}</g>`;
  }
  function choice(id, ad, pairs) {
    return {id, ad, liste:pairs.map(([d, label]) => ({d, ad:label}))};
  }

  // İki panel aynı zamanı paylaşır. İletkenlikler için örneklenmiş veri yoktur.
  VIZ.a11a_lif = el => SEKIL.sahne(el,{
    ...scene, vb:[600,350], vbDar:[360,350], sure:10,
    baslik:'Potencial de membrana y conductancias al Na⁺ (temprana) y al K⁺ (tardía)',
    ciz(S,t) {
      const X = ms => 48 + (S.w-70)*ms/5;
      const Y = mv => 145-(mv+80)*0.94;
      const axis = {renk:'line',w:1};
      let s = S.t(14,20,'Potencial de membrana (mV)',{c:'b'});
      for (const v of [30,0,-50,-80]) {
        s += S.cizgi([ [X(0),Y(v)],[X(5),Y(v)] ],axis) +
          S.t(40,Y(v)+4,String(v).replace('-','−'),{a:'end',c:'k m'});
      }
      for (let ms=0;ms<=5;ms++) {
        s += S.cizgi([ [X(ms),32],[X(ms),298] ],{...axis,soluk:true}) +
          S.t(X(ms),317,String(ms),{a:'middle',c:'k'});
      }
      const P = (ms,v) => X(ms)+' '+Y(v);
      s += path(S,`M${P(0,-80)} H${X(0.65)} Q${P(0.98,-80)} ${P(1.16,-50)}
        C${P(1.26,-27)} ${P(1.32,30)} ${P(1.48,30)} S${P(1.81,-14)} ${P(2,-46)}
        S${P(2.45,-80)} ${P(2.65,-80)} H${X(5)}`,'none','ink',3);
      s += S.t(14,183,'Conductancia (cual.)',{c:'b'}) +
        S.t(X(1.42),205,'Na⁺',{...middle,renk:'basic'}) +
        S.t(X(2.65),232,'K⁺',{...middle,renk:'clin'});
      const base = 295;
      s += path(S,`M${X(0)} ${base} H${X(.82)} C${X(1.15)} 295 ${X(1.22)} 214 ${X(1.48)} 214
        S${X(1.8)} 295 ${X(2.45)} 295 H${X(5)}`,'none','basic',3);
      s += path(S,`M${X(0)} 291 H${X(1.2)} C${X(1.7)} 291 ${X(1.95)} 242 ${X(2.48)} 242
        S${X(3.45)} 291 ${X(4.75)} 291 H${X(5)}`,'none','clin',3);
      const scan = X(t/2);
      return s + S.cizgi([ [scan,32],[scan,298] ],{renk:'accent',kesik:true,w:1.8}) +
        S.t(S.w/2,343,'Tiempo (ms)',middle);
    },
    metin:(p,t)=>{
      if (t<2.3) return 'El potencial de membrana, de −80 mV en reposo, asciende con el estímulo hasta un umbral de unos −50 mV. [[K3 s. 170]]';
      if (t<3.2) return 'Los canales de Na⁺ se abren. El potencial de membrana se acerca al valor de equilibrio del Na⁺ (+67 mV) y alcanza su pico en +30 mV. [[K3 s. 170]]';
      return 'Los canales de Na⁺ se inactivan. La salida de K⁺ devuelve el potencial al reposo. El número de iones que atraviesan la membrana es pequeño y la Na⁺/K⁺ ATPasa restablece los gradientes. [[K3 s. 170–171]]';
    }
  });

  function bilayer(S, channel) {
    let s = '';
    for (let x=9;x<S.w-5;x+=13) {
      if (Math.abs(x-channel)<39) continue;
      for (const [y,sign] of [ [101,1],[153,-1] ]) {
        s += path(S,`M${x-2} ${y} q-4 ${sign*11} 1 ${sign*22} M${x+2} ${y} l4 ${sign*10} -2 ${sign*12}`,'none','basic',1.3) +
          S.daire(x,y,5,{dolgu:'basic-soft',renk:'basic'});
      }
    }
    for (const sign of [-1,1]) {
      const lobe = path(S,'M-43 4 C-46 -12 -24 -16 -20 -2 Q-19 9 -10 17 Q-6 25 -12 37 Q-20 49 -17 58 C-14 73 -34 77 -40 62 Q-45 53 -40 38 Q-36 23 -43 4 Z','clin-soft','clin') +
        path(S,'M-33 1 Q-29 17 -22 25 Q-31 42 -29 57','none','clin',1);
      s += `<g transform="translate(${channel} 98) scale(${sign} 1)">${lobe}</g>`;
    }
    return s;
  }
  VIZ.a11a_blok = el => SEKIL.sahne(el,{
    ...scene, sure:8, dongu:false, baslik:'De la bicapa fosfolipídica a la boca interna del canal de Na⁺',
    secenek:choice('drug','Estado del canal',[ ['la','Con anestésico local'],['open','Sin fármaco'] ]),
    ciz(S,t,p) {
      const ch = S.w*.70, entry=S.w*.25, bound=p.drug==='la' && t>=6;
      let s = S.t(12,26,'Extracelular',{c:'m'}) + S.t(12,246,'Axoplasma',{c:'m'}) +
        bilayer(S,ch) + S.t(ch,49,'Canal de Na⁺',middle);
      const ions = [ [ch,62],[ch,191] ];
      if (!bound) s += S.ok(ions,{renk:'basic',w:1}) + S.akis(ions,t,{renk:'basic',n:4});
      if (p.drug==='la') {
        const route = [ [entry,55],[entry,191],[ch-32,208],[ch,159] ];
        s += S.cizgi(route,{renk:'muted',kesik:true,w:1.2});
        const xyt = S.boyunca(route,Math.min(1,t/6));
        s += S.rozet(...xyt,xyt[1]>166 || xyt[0]>entry+2?'BH⁺':'B',{renk:'clin',dolgu:'clin-soft'});
      }
      return s;
    },
    metin:(p,t)=>p.drug==='open'?'El canal abierto permite la entrada de Na⁺. [[K3 s. 170]]':
      t<6?'La forma sin carga B atraviesa la membrana. En el axoplasma capta un protón y se convierte en BH⁺. [[K3 s. 171–172]]':
      'BH⁺ se une al canal desde el lado interno e impide que salga del estado inactivo. [[K3 s. 171–172]]'
  });

  const basePercent = ph => 100/(1+10**(7.9-ph));
  VIZ.a11a_ph = el => SEKIL.grafik(el,{
    vb:[600,285],vbDar:[360,305],baslik:'Ionización de la lidocaína según el pH',
    x:{min:7.1,max:7.9,ad:'pH tisular',adimlar:[7.1,7.4,7.9]},
    y:{min:0,max:100,ad:'Lidocaína (%)',adimlar:[0,25,50,75,100]},
    secenek:choice('ph','Ejemplo del libro',[ ['7.4','pH 7,4'],['7.1','pH 7,1'] ]),
    egriler:[{f:basePercent,ad:'B',adYer:.65,renk:'basic'},
      {f:x=>100-basePercent(x),ad:'BH⁺',adYer:.65,renk:'clin',kesik:true}],
    dikey:p=>[{x:+p.ph}],
    noktalar:p=>[{x:+p.ph,y:basePercent(+p.ph),renk:'basic'},{x:+p.ph,y:100-basePercent(+p.ph),renk:'clin'}],
    okuma:p=>p.ph==='7.4'?'En el ejemplo redondeado del libro, B, que puede atravesar la membrana, es el 25% y BH⁺ el 75%. [[K3 s. 174]]':
      'En tejido ácido, B desciende al 14% y BH⁺ sube al 86%. Disminuye la cantidad de lidocaína que puede penetrar en el nervio. [[K3 s. 173–174]]'
  });

  function neuron(S,x,y,scale,color) {
    const dendrites = 'M-7 -4 Q-22 -11 -32 -28 l-13 -3 M-31 -27 l0 -14 M-16 -11 l-17 2 -7 -7 M2 -9 Q-2 -26 9 -40 l-1 -10 M4 -31 l-9 -9 M-9 5 Q-31 13 -43 8 l-11 7 M-28 12 l-7 13 M0 9 Q-7 26 -20 31 l-3 11 M-12 25 l1 10';
    return group(x,y,path(S,dendrites,'none',color,2.5) +
      path(S,'M-21 -14 Q-5 -7 -1 -22 Q1 -4 11 -1 L26 5 Q8 5 3 14 Q1 9 -9 22 Q-5 9 -21 10 Q-9 2 -21 -14Z',color+'-soft',color) +
      S.daire(-2,2,3.5,{dolgu:color,renk:color}),scale);
  }
  VIZ.a11a_sss = el => SEKIL.sahne(el,{
    ...scene, baslik:'Actividad en la interneurona inhibidora y en la neurona diana',
    secenek:choice('stage','Efecto en SNC',[ ['early','Excitación'],['late','Depresión generalizada'] ]),
    ciz(S,t,p) {
      const a=S.w*.21,b=S.w*.62, late=p.stage==='late', out=late?'muted':'clin';
      const inhib=[ [a+24,108],[a+47,115],[b-46,126],[b-24,131] ];
      const output=[ [b+23,144],[b+45,149],[S.w-32,138],[S.w-14,121] ];
      let s = S.t(15,29,'Interneurona inhibidora',{c:'b'}) + S.t(S.w-16,224,'Neurona diana',{a:'end',c:'b'}) +
        neuron(S,a,104,1,'basic') + neuron(S,b,140,1,out) +
        S.cizgi(inhib,{renk:'basic'}) + S.cizgi(output,{renk:out,w:3}) +
        path(S,`M${S.w-35} 139 q12 8 22 5 m-22 -5 q12 16 20 18`,'none',out) +
        path(S,`M${b-27} 137 l6 -13`,'none','basic',4);
      const cross=S.boyunca(inhib,.53);
      s += group(...cross,path(S,'M-5 -7 l10 14 M5 -7 l-10 14','none','crit',3.5));
      if (!late) s += S.akis(output,t,{renk:'clin',hiz:.75,n:3});
      return s + S.t(a,183,'Bloqueo',{...middle,renk:'basic'}) +
        S.t(S.w-15,251,late?'Actividad suprimida':'Actividad aumentada',{a:'end',renk:out});
    },
    metin:p=>p.stage==='early'?'Cuando se bloquea la interneurona inhibidora, disminuye el efecto supresor y aparece la excitación. [[K3 s. 174–175]]':
      'En la depresión generalizada se suprime la actividad de las neuronas centrales. Pueden aparecer coma y apnea. [[K3 s. 175]]'
  });

  function vessel(S,y,r) {
    const w=S.w, mid=w*.48;
    const left=13, right=w-15;
    const wall = d => path(S,d,'none','clin',1);
    return path(S,`M${left} ${y-22} C${w*.19} ${y-36} ${w*.3} ${y-r} ${mid} ${y-r}
      S${w*.77} ${y-30} ${right} ${y-25} Q${w+4} ${y} ${right} ${y+25}
      C${w*.76} ${y+20} ${w*.63} ${y+r} ${mid} ${y+r} S${w*.19} ${y+21} ${left} ${y+28}
      Q0 ${y+6} ${left} ${y-22} Z`,'clin-soft','clin',2.6) +
      wall(`M${left} ${y-18} C${w*.19} ${y-31} ${w*.3} ${y-r+4} ${mid} ${y-r+4}
        S${w*.77} ${y-26} ${right} ${y-21}`) +
      wall(`M${right} ${y-25} Q${right-15} ${y-1} ${right} ${y+25}`);
  }
  function bloodCell(S,x,y) {
    return group(x,y,path(S,'M-12 0 C-12 -9 10 -10 13 -2 C15 6 -8 11 -12 0Z','clin-soft','clin') +
      path(S,'M-6 1 Q0 4 7 -2','none','clin',1.4));
  }
  VIZ.a11a_emilim = el => SEKIL.sahne(el,{
    ...scene, baslik:'Depósito tisular y absorción vascular',
    secenek:choice('tone','Solución inyectable',[ ['plain','Agente solo'],['narrow','Con vasoconstrictor'] ]),
    ciz(S,t,p) {
      const x=S.w*.44, narrow=p.tone==='narrow';
      let s = S.t(15,26,'Depósito tisular del fármaco',{c:'b'}) +
        path(S,`M${x-68} 76 q8 -34 57 -26 q43 -15 68 12 q26 28 -16 44 q-32 17 -70 3 q-47 5 -39 -33Z`,'basic-soft','basic',1.6);
      for(let k=0;k<14;k++) {
        const a=k*2.4, r=8+3*k;
        s += S.daire(x+Math.cos(a)*r,80+Math.sin(a)*r*.47,3.4,{dolgu:'accent',renk:'accent'});
      }
      s += vessel(S,180,narrow?12:29);
      for(let k=0;k<3;k++) s += bloodCell(S,20+((k/3+t*.09)%1)*(S.w-42),181);
      const route=[ [x+14,99],[x+32,123],[x+12,146],[x+22,172],[S.w-16,171] ];
      return s + S.akis(route,t,{renk:'accent',n:narrow?2:6,hiz:narrow?.08:.2}) +
        S.t(15,242,'Circulación sistémica →',{c:'b',renk:'clin'});
    },
    metin:p=>p.tone==='plain'?'El fármaco pasa del lugar de administración a la circulación. La absorción varía según el agente y el sitio de inyección. [[K3 s. 175]]':
      'El vasoconstrictor se añade para retrasar la absorción desde el sitio de inyección y prolongar la duración del efecto. [[K3 s. 171]]'
  });

  VIZ.a11a_lipit = el => SEKIL.sahne(el,{
    ...scene,sure:8,dongu:false,baslik:'Paso del fármaco del tejido diana a las gotas lipídicas intravasculares',
    secenek:choice('lipid','Emulsión lipídica en la circulación',[ ['on','Con emulsión'],['off','Sin emulsión'] ]),
    ciz(S,t,p) {
      let s = S.t(12,28,'Tejido diana',{c:'b'});
      const w=S.w;
      for(let k=0;k<3;k++) {
        const x=w*(.16+.33*k);
        s += group(x,79,path(S,'M-49 -6 Q-32 -24 0 -19 Q25 -23 50 -9 Q59 1 42 14 Q19 24 -10 18 Q-40 22 -49 9 Q-55 3 -49 -6 Z','basic-soft','basic')+
          path(S,'M-15 1 Q-3 -12 9 -6 Q22 2 6 8 Q-6 12 -15 1Z','paper','basic',1.2));
      }
      s += vessel(S,177,29)+bloodCell(S,w*.08,180)+bloodCell(S,w*.90,180);
      const on=p.lipid==='on';
      for(let k=0;k<3;k++) {
        const x=w*(.23+.245*k);
        if(on) s += S.daire(x,177,19,{dolgu:'warn-soft',renk:'warn',w:2.5}) +
          path(S,`M${x-13} 175 q2 -10 10 -11`,'none','warn',2);
        for(let j=0;j<5;j++) {
          const a=j*2.4, u=on?S.clamp((t-.65*j-.3*k)/4,0,1):0;
          const px=S.lerp(w*(.16+.33*k)+Math.cos(a)*28,x+Math.cos(a)*9,u);
          const py=S.lerp(80+Math.sin(a)*12,178+Math.sin(a)*10,u);
          s += S.daire(px,py,3.7,{dolgu:'accent',renk:'accent'});
        }
      }
      return s+S.t(12,241,on?'Gotas lipídicas en el plasma':'Plasma',{c:'b'}) +
        S.t(w-12,28,'● Anestésico local',{a:'end',renk:'accent'});
    },
    metin:p=>p.lipid==='on'?'Las gotas lipídicas circulantes se unen al anestésico local. El fármaco se redistribuye del tejido diana hacia este reservorio lipídico. [[K3 s. 176]]':
      'Antes de administrar la emulsión, el anestésico local que se muestra se encuentra en el tejido diana. [[K3 s. 176]]'
  });
})();
