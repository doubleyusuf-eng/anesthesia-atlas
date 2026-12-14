(function () {
  'use strict';
  const VIZ = window.VIZ;
  const sin = Math.sin;
  const mix = (a, b, u) => a + (b - a) * u;
  const ramp = (t, a, b) => Math.min(1, Math.max(0, (t - a) / (b - a)));
  const group = (x, y, content, sx = 1, sy = sx) =>
    `<g transform="translate(${x} ${y}) scale(${sx} ${sy})">${content}</g>`;
  function path(S, d, fill, stroke, width = 2) {
    return `<path d="${d}" fill="${S.renk(fill)}" stroke="${S.renk(stroke)}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round"/>`;
  }
  const label = (S, x, y, value) => S.t(x, y, value, {a:'middle', c:'b'});
  const dot = (S, x, y, r, color) => S.daire(x, y, r, {dolgu:color, renk:'paper', w:1});
  function protein(S, x, y, color, size = 1) {
    const shape = path(S, 'M-26 1C-30-14-19-25-7-21Q1-16 9-22C23-24 30-13 24-4Q15 4 24 10C22 23 8 26-2 20Q-9 15-16 20C-27 21-32 10-26 1Z', color+'-soft', color)
      + path(S, 'M-21-6Q-19-17-10-15M1 14Q11 20 16 13', 'none', color, 1.4);
    return group(x, y, shape, size);
  }
  // İki yaprağın başları dışa, hidrofobik kuyrukları birbirine bakar.
  function bilayer(S, y) {
    let tails = '', heads = '';
    for (let x = 9; x < S.w-5; x += 14) {
      tails += `M${x-2} ${y+3}l-2 8 3 5m3 -13l2 7 -2 7M${x-2} ${y+31}l-2 -7 3 -6m3 13l2 -7 -2 -7`;
      heads += `M${x-4} ${y}a4 4 0 1 0 8 0a4 4 0 1 0 -8 0M${x-4} ${y+34}a4 4 0 1 0 8 0a4 4 0 1 0 -8 0`;
    }
    return path(S, tails, 'none', 'line', 1.6) + path(S, heads, 'basic-soft', 'basic', 1);
  }
  function scene(el, title, options, draw, height = 260) {
    const descriptions = Object.fromEntries(Array.from(el.closest('.viz').querySelectorAll('template'),
      node => [node.dataset.aciklama, node.innerHTML]));
    return SEKIL.sahne(el, {
      baslik:title, vb:[600,height], vbDar:[360,height], hareket:true, sure:6,
      secenek:{id:'mode', ad:title, liste:Object.entries(options).map(([d,ad]) => ({d,ad}))},
      ciz:(S,t,p) => draw(S,t,p.mode), metin:p => descriptions[p.mode]
    });
  }

  function peptide(S, x, y, short, color) {
    const d = short ? 'M-10 0q5-12 10-2t10-1' : 'M-20 1q5-14 11-3t11 0t11-1t10 2';
    return group(x,y,path(S,d,'none',color,5));
  }
  VIZ.a03a_ace = el => scene(el,'Conversión de sustrato por ECA',{anj:'Angiotensina I', bra:'Bradicinina'},(S,t,mode) => {
    const cx = S.w/2, dx = S.dar ? 108 : 174;
    const substrate = mode === 'anj' ? 'Angiotensina I' : 'Bradicinina';
    const product = mode === 'anj' ? 'Angiotensina II' : 'Fragmentos inactivos';
    function row(y, blocked) {
      const u = ramp(t,0.3,2.6), v = ramp(t,3,5.7);
      const enzyme = path(S,'M-43 6Q-46-12-30-24Q-23-31-16-19L-9-9Q-3-3 5-10L18-24Q26-32 36-17C55 4 38 35 15 35Q3 29-9 34C-29 41-43 28-43 6Z','basic-soft','basic')
        + path(S,'M-35 8Q-33 26-18 26M20 26Q31 23 34 13','none','basic',1.5);
      let s = group(cx,y,enzyme) + label(S,cx,y+20,'ECA');
      s += peptide(S,cx-dx,y-9,false,'accent');
      if (blocked) {
        s += peptide(S,mix(cx-dx,cx-56,u),y-26,false,'accent')
          + group(cx,y-16,path(S,'M-17-7Q-10-16-3-9L5-13L17-7L5 6Q0 11-6 6Z','clin','clin'))
          + label(S,cx+dx,y+4,'Prod. ↓');
      } else {
        if (t < 3) s += peptide(S,mix(cx-dx,cx,u),mix(y-10,y-17,u),false,'accent');
        s += peptide(S,cx+dx,y-8,true,'basic');
        if (t >= 3) s += peptide(S,mix(cx,cx+dx,v),y-22,true,'basic');
        if (mode === 'bra') s += peptide(S,cx+dx+15,y+5,true,'basic');
      }
      return s + label(S,cx-dx,y+38,substrate+(blocked?' ↑':'')) +
        (!blocked ? label(S,cx+dx,y+38,product) : '');
    }
    return S.t(12,24,'ECA activa',{c:'b'}) + row(64,false)
      + S.cizgi([ [10,120],[S.w-10,120]],{renk:'line',w:1})
      + S.t(12,148,'Con ramipril',{c:'b'}) + row(192,true);
  });

  const channels = {
    ach:['Acetilcolina','Na⁺'], gaba:['GABA','Cl⁻'],
    nmda:['Glutamato + glicina','Na⁺ · K⁺ · Ca²⁺'], atp:['ATP','Na⁺ · K⁺ · Ca²⁺']
  };
  VIZ.a03a_kanal = el => scene(el,'Canal iónico activado por ligando',
    {ach:'Nicotínico',gaba:'GABA-A',nmda:'NMDA',atp:'Purinérgico'},(S,t,mode) => {
      const x = S.w/2, bind = ramp(t,0,1.6), open = ramp(t,1.4,2.5);
      const wall = path(S,'M-8 8C-20-4-40 0-42 16Q-44 25-34 29Q-25 32-32 43C-39 60-29 70-32 82Q-38 98-26 101Q-9 103-12 85L-5 63Q2 54-3 40Q-12 24-8 8Z','basic-soft','basic')
        + path(S,'M-25 49q9 11 0 28m6-29q8 12-1 31','none','basic',2);
      let s = bilayer(S,109) + group(x,91,path(S,'M-40 13H40V62H-40Z','paper','none'));
      for (const side of [-1,1]) {
        const edge = x + side*(2+13*open);
        const gate = path(S,'M-8 45Q-2 47 2 53Q2 58-5 59L-11 56Z','basic','basic',1);
        s += group(edge,68,wall+gate,-side,1);
        if (side === -1 || mode === 'ach' || mode === 'nmda')
          s += group(edge+side*(39+15*(1-bind)),mix(51,96,bind),
            path(S,'M-7-4L0-9L7-5L6 3L0 7L-7 3Z','clin','clin'));
      }
      if (open > 0.5) {
        const mixed = mode==='nmda' || mode==='atp';
        const flowX = mixed ? x-5 : x;
        s += S.akis([ [flowX,46],[flowX,190]],t,{renk:'accent',n:4,hiz:0.35,r:4});
        if (mixed) s += S.akis([ [x+5,190],[x+5,46]],t,{renk:'basic',n:3,hiz:0.35,r:4});
      }
      return s + label(S,x,25,channels[mode][0]) + label(S,x,218,channels[mode][1])
        + S.t(12,95,'Extracelular',{c:'k m'}) + S.t(12,170,'Citosol',{c:'k m'})
        + label(S,x,248,open > 0.5 ? 'Poro abierto' : 'Poro cerrado');
    });

  function gpcr(S,x,y,active) {
    let loops = '', folds = '';
    for (let i=0; i<7; i++) {
      const a = i*9-30;
      if (i<6) loops += i%2 ? `M${a} -3q4 -14 9 0` : `M${a} 44q4 14 9 0`;
      folds += group(a,0,path(S,`M-1-6Q6-10 7-2L${active && i===5 ? 10 : 4} 44Q0 52-4 43Z`,'basic-soft','basic',1.5)
        + path(S,'M0 4l4 4m-5 4l5 5m-5 4l5 5m-6 4l5 5','none','basic',1));
    }
    return group(x,y,path(S,loops,'none','basic')+folds);
  }
  VIZ.a03a_dongu = el => scene(el,'RAPG y ciclo de la proteína G',
    {'Reposo':'Reposo','Intercambio':'Intercambio','Disociación':'Disociación','Reasociación':'Reasociación'},(S,t,mode) => {
      const rx=S.w*.32, ex=S.w*.78, rest=mode==='Reposo', change=mode==='Intercambio', back=mode==='Reasociación';
      const u=ramp(t,0,3), shift=rest||change ? 0 : back ? 1-u : u;
      const ax=mix(rx+30,ex-37,shift), ay=mix(160,144,shift);
      const gtp=change ? t>1.8 : mode==='Disociación';
      let s=bilayer(S,84)+gpcr(S,rx,80,!rest && !back)+label(S,rx,35,'RAPG');
      if (!rest && !back) s+=protein(S,rx,change ? mix(47,67,u) : 67,'clin',.34);
      s+=protein(S,ex,131,'clin',1.1)+S.t(ex+19,182,'Efector',{a:'middle',c:'b'})
        +protein(S,rx-9,146,'basic',.83)+label(S,rx-12,150,'β')
        +group(rx-32,130,path(S,'M0 0q-12-6-16 4t6 16q8-2 11-12Z','basic-soft','basic'))
        +label(S,rx-42,144,'γ')
        +protein(S,ax,ay,'accent',1.12)+label(S,ax,ay+2,'α')
        +messenger(S,ax,ay+16,'clin')
        +label(S,ax,ay+46,gtp?'GTP':'GDP');
      if (change) s+=label(S,rx+69,245,'GDP → GTP');
      if (back) s+=label(S,rx+69,245,'GTP → GDP');
      return s;
    });

  function messenger(S,x,y,color='accent') {
    return group(x,y,path(S,'M-5-2L0-6L6-3L5 4L-1 6L-6 2Z',color+'-soft',color,1.6));
  }
  function release(S,x,y,t,count) {
    let s='';
    for(let i=0;i<count;i++) {
      const u=(t/4+i/count)%1;
      s+=messenger(S,x+u*(S.dar?48:78)+sin(i*3)*u*15,y+55*u);
    }
    return s;
  }
  VIZ.a03a_yollar = el => scene(el,'Seleccione el efector de la proteína G',{gs:'Gs',gi:'Gi',gq:'Gq'},(S,t,mode) => {
    const x=S.w*.56, q=mode==='gq', slow=mode==='gi';
    let s=bilayer(S,77)+protein(S,x-54,145,'accent',.93)+label(S,x-54,150,q?'Gq':slow?'Gi':'Gs');
    if (q) {
      const u=ramp(t,1.2,4.5);
      s+=protein(S,x,140,'basic',1.2)
        +path(S,`M${x+33} 91l6 22 8 0 5-23`,'none','clin',4)
        +messenger(S,x+40+u*32,122+u*53)
        +label(S,x+45,60,u>.25?'DAG':'PIP₂')+label(S,x+73,208,u>.25?'IP₃':'')
        +label(S,x-28,241,'Fosfolipasa C');
    } else {
      s+=group(x,69,path(S,'M-22 4Q-14-4-8 6L-9 49Q2 66 10 48L9 6Q19-6 24 5L26 58Q39 74 24 89Q17 96 8 89L-1 83Q-17 103-28 89Q-40 75-25 59Z','basic-soft','basic'))
        +release(S,x+4,155,t,slow?1:7)+label(S,x,43,'Adenilil ciclasa')
        +label(S,x+32,240,slow?'AMPc ↓':'AMPc ↑');
    }
    return s;
  });

  VIZ.a03a_enzimler = el => scene(el,'Enzima y ubicación celular',{anp:'PNA',no:'Óxido nítrico',insulin:'Insulina'},(S,t,mode) => {
    const x=S.w*.49, u=ramp(t,0,2.5), insulin=mode==='insulin', no=mode==='no';
    let s=bilayer(S,94)+S.t(12,76,'Extracelular',{c:'k m'})+S.t(12,155,'Citosol',{c:'k m'});
    if(insulin) {
      for(const side of [-1,1]){
        s+=group(x+side*22,93,path(S,'M-5-17Q0-24 5-17L6 43Q22 50 18 65Q12 79-3 70Q-15 62-7 48Z','basic-soft','basic'))
          +protein(S,x+side*24,71,'basic',.76)+label(S,x+side*24,75,'α')
          +label(S,x+side*22,154,'β');
        if(u>.6) s+=dot(S,x+side*32,165,5,'accent');
      }
      s+=protein(S,x,mix(38,61,u),'clin',.36)+protein(S,x+71,201,'basic',.8)
        + (t>2.8 ? dot(S,x+59,182,5,'accent') : '')
        +label(S,x+48,246,t>2.8?'Diana fosforilada':'Proteína diana');
    } else {
      const y=no?174:151;
      if(!no) s+=group(x,75,path(S,'M-8 65L-7 20Q-27 18-24-3Q-20-12-10-3Q0 9 9-3Q23-14 25-3Q30 14 8 21L8 65Z','basic-soft','basic'));
      s+=protein(S,x,y,'basic',1.04)
        +protein(S,no?mix(x-36,x-20,u):x,no?mix(69,y-20,u):mix(45,72,u),'clin',.35)
        +release(S,x+20,y+4,t,5)+label(S,x-45,239,'Guanilil ciclasa')+label(S,S.w*.83,239,'GMPc');
    }
    return s+label(S,x,22,insulin?'Insulina':no?'NO':'PNA');
  });

  function dna(S,x,y) {
    let rungs='', a='', b='';
    for(let i=0;i<=90;i+=2){
      const h=sin(i*Math.PI/30)*9;
      a+=(i?'L':'M')+(x+i)+' '+(y+h);
      b+=(i?'L':'M')+(x+i)+' '+(y-h);
      if(i%6===0) rungs+=`M${x+i} ${y-h}v${2*h}`;
    }
    return path(S,rungs,'none','muted',1.6)+path(S,a,'none','basic',3)+path(S,b,'none','accent',3);
  }
  VIZ.a03a_gen = el => scene(el,'Receptor de esteroides y ADN',
    {'Espera':'Espera','Unión':'Unión','Transcripción':'Transcripción'},(S,t,mode) => {
      const edge=S.w*.53, promoter=S.w*.75, cyt=S.w*.27, u=ramp(t,0,3.2);
      const rest=mode==='Espera', trans=mode==='Transcripción';
      const x=trans?mix(edge-25,promoter,u):cyt, y=trans?mix(118,148,u):115;
      const boundary=`M${edge+29} 24Q${edge-2} 49 ${edge-5} 91M${edge-8} 144Q${edge-12} 210 ${edge+23} 249`;
      let s=path(S,boundary,'none','basic',6)+group(8,0,path(S,boundary,'none','basic',2))
        +label(S,cyt,33,'Citoplasma')+label(S,promoter+8,33,'Núcleo')
        +dna(S,promoter-40,174)+label(S,promoter,211,trans?'Promotor del ADN':'ADN')
        +protein(S,x,y,'basic',rest?1.05:.92);
      if(!trans) s+=protein(S,cyt-27-(rest?0:20*u),130+(rest?0:36*u),'accent',.68)
        +label(S,cyt,210,'Proteína inhibidora');
      if(!rest) s+=protein(S,trans?x+15:mix(cyt+50,cyt+15,u),trans?y-13:mix(61,102,u),'clin',.33);
      if(trans){
        const length=ramp(t,3,5.7)*59;
        let strand='M'+(promoter+20)+' 168';
        for(let i=2;i<=length;i+=2) strand+='l'+(sin(i*.25)*1.6+0.4)+' -2';
        s+=path(S,strand,'none','clin',3)+ (length>4 ? label(S,promoter+27,89,'mRNA') : '');
      } else s+=label(S,cyt,75,rest?'Receptor':'Esteroide');
      return s;
    });
})();
