(function () {
  'use strict';
  const VIZ = window.VIZ;

  function yol(d, c, fill = 'none', width = 2) {
    return `<path d="${d}" fill="${SEKIL.renk(fill)}" stroke="${SEKIL.renk(c)}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round"/>`;
  }
  function grup(x, y, s, body) {
    return `<g transform="translate(${x} ${y}) scale(${s})">${body}</g>`;
  }
  const etiket = (S, x, y, ad) => S.t(x, y, ad, {a: 'middle', c: 'b'});
  function sahne(el, ad, durumlar, ciz) {
    return SEKIL.sahne(el, {
      baslik: ad, hareket: true, vb: [520, 220], vbDar: [360, 220],
      secenek: {id: 'kip', ad, liste: Object.entries(durumlar).map(([d, v]) => ({d, ad: v[0]}))},
      ciz: (S, t, p) => ciz(S, t, p.kip), metin: p => durumlar[p.kip][1]
    });
  }

  // Ventriküllerin boşlukları, miyokart içinde sistolde birlikte küçülür.
  function kalp(S, x, y, t, tempo, guc, koroner = false) {
    const vurus = Math.pow(Math.max(0, Math.sin(t * tempo)), 2);
    let d = yol('M-30 -26 Q-36 -44 -29 -59 L-20 -60 L-16 -33 M1 -31 Q-5 -64 8 -67 Q27 -73 30 -53 L28 -40 L18 -41 Q21 -60 12 -57 Q4 -56 10 -32', 'clin', 'clin-soft', 3)
      + yol('M-42 -20 C-55 -38 -34 -47 -18 -40 Q-7 -51 8 -39 C32 -50 52 -31 47 -8 C44 17 24 48 9 58 C-9 55 -46 24 -47 -3 Q-50 -14 -42 -20Z', 'clin', 'clin-soft', 3)
      + yol('M-36 -20 Q-44 -36 -28 -36 Q-15 -37 -11 -24 L-18 -16Z M4 -23 Q15 -40 32 -31 Q40 -24 30 -15Z','clin','paper');
    d += grup(0, 0, 1 - guc * vurus,
      yol('M-37 -10 Q-23 -16 -13 -8 Q-9 17 3 38 Q-28 26 -37 -10Z M1 -10 Q19 -18 32 -7 Q29 11 11 39 Q-1 16 1 -10Z','clin','paper',2));
    if (koroner) {
      const arter = [ [36,-18],[23,-11],[10,1],[9,18],[12,30] ];
      d += S.cizgi(arter,{renk:'accent',w:4}) + yol('M23 -11 Q31 -5 34 4 M10 1 Q0 6 -7 5','accent')
        + S.akis(arter,t,{renk:'accent-soft',n:3});
    }
    return grup(x, y, 0.88 - vurus * guc * 0.12, d);
  }

  // Boyuna damar kesiti: kas tabakası kalınlaştıkça iç yüzey lümene yaklaşır.
  function damar(S, x, y, aciklik, ven = false) {
    const c = ven ? 'basic' : 'clin';
    let d = yol('M-70 -19 Q0 -13 70 -19 L70 19 Q0 13 -70 19Z','none',c + '-soft');
    for (const taraf of [-1,1]) {
      let duvar = yol(`M-70 -27 C-34 -27 30 -25 70 -27 L70 -17 C36 -16 30 -${aciklik} 0 -${aciklik} S-40 -17 -70 -17Z`, c, c+'-soft');
      for (const a of [-50,-25,0,25,50]) {
        const b = -22 + (17-aciklik) * (1-Math.abs(a)/72)*0.4;
        duvar += yol(`M${a-8} ${b} q8 -5 16 0 q-8 4 -16 0Z`,c,c,0.6);
      }
      d += `<g transform="scale(1 ${taraf})">${duvar}</g>`;
    }
    return grup(x,y,1,d);
  }
  function hemati(S,x,y,t,ters=false) {
    let d = '';
    for(let i=0;i<4;i++) {
      const a = ((t*0.23+i/4)%1-0.5)*124*(ters?-1:1);
      d += grup(a, Math.sin(i*3+a/36)*3, 1, yol('M-6 0 Q-4 -4 1 -3 Q8 -3 6 0 Q3 4 -2 3 Q-7 3 -6 0Z','clin','clin-soft',1.4));
    }
    return grup(x,y,1,d);
  }
  function kas(S,x,y) {
    let d = '';
    for(const b of [-12,0,12]) d += yol(`M-27 ${b} q17 -13 54 0 q-20 12 -54 0Z`,'clin','clin-soft')
      + yol(`M-4 ${b} q4 -3 9 0 q-4 3 -9 0Z`,'clin','clin');
    return grup(x,y,1,d);
  }
  function sinirUcu() {
    return yol('M-44 -15 C-23 -13 -17 -11 -4 -19 C15 -33 28 -26 30 -8 Q35 10 20 17 Q7 21 -7 10 Q-18 2 -44 2','basic','basic-soft',2.5)
      + [-7,5,16].map((x,i)=>grup(x, i===1?-13:0, 1, yol('M-4 0 a4 4 0 1 0 8 0 a4 4 0 1 0 -8 0','basic','paper'))).join('');
  }

  VIZ.a13a_yollar = el => sahne(el,'Autonomic pathway',{
    pns:['Parasympathetic','The ganglion lies close to the target. All preganglionic fibres are myelinated and release ACh onto a nicotinic receptor. The second fibre also releases ACh. [[K3 s. 206–208]]'],
    sns:['Sympathetic','A fibre leaving at T1–L2 synapses here in the sympathetic chain. The synapse occurs in the chain or in a prevertebral ganglion; the first fibre enters by the white ramus, and the unmyelinated second fibre passes by the grey ramus to the adjacent spinal nerve. ACh is released in the ganglion and noradrenaline at the target. [[K3 s. 206–209]]'],
    ter:['Sweat gland','In the sympathetic pathway to the sweat gland, ACh is released both in the ganglion and in the gland. [[K3 s. 208–209]]'],
    adrenal:['Adrenal medulla','The first fibre stimulates the chromaffin cell with ACh. The adrenaline secreted by the cell enters the blood. [[K3 s. 208–209]]']
  },(S,t,kip)=>{
    const son=S.w-42, adrenal=kip==='adrenal', gang=kip==='pns'?son-72:adrenal?son-87:92;
    let d=etiket(S,46,32,kip==='pns'?'Craniosacral':'T1–L2') + etiket(S, gang,176,adrenal?'Chromaffin cell':'Ganglion');
    d+=yol('M12 91 Q24 110 29 100 L34 81 Q34 102 41 106 L53 114 L40 117 Q34 123 32 133 L29 122 Q26 116 12 125 L24 113Z','basic','basic-soft')
      +S.cizgi([ [38,113],[gang-16,113] ],{renk:'basic',w:3});
    for(let x=47;x<gang-24;x+=18) d+=yol(`M${x} 109 q-4 4 0 8 h8 q4 -4 0 -8Z`, 'basic', 'basic-soft', 1.5);
    d+=S.akis([ [40,113],[gang-18,113] ],t,{renk:'accent',n:2})
      +grup(gang,113,1,yol('M-16 -7 Q-16 -20 -2 -19 Q14 -22 19 -6 Q25 12 11 20 Q-4 25 -16 12 Q-21 3 -16 -7Z','basic','basic-soft')
      + (adrenal ? S.daire(-3,0,6,{renk:'basic',dolgu:'paper'})
        + [1,8,13].map((x,i)=>S.daire(x,8-i*6,1.8,{renk:'clin',dolgu:'clin'})).join('')
        : yol('M-16 -3 Q-8 1 -3 -7 Q0 -11 7 -7 Q12 -3 10 4 L17 6 L7 7 Q0 13 -5 6Z','basic','paper')));
    d+=S.t(gang-22,86,'ACh',{a:'end',renk:'basic'});
    if(adrenal) {
      d+=grup(son,112,1,yol('M-12 -39 Q-4 -15 -10 8 T-8 42 M7 -39 Q16 -15 9 8 T12 42','clin','none',3))
        +S.akis([ [gang+17,113],[son-1,113],[son,148] ],t,{renk:'clin',n:4})
        +etiket(S,son,67,'Blood');
    } else {
      d+=yol(`M${gang+17} 113 H${son-44} q9 0 15 -10 M${son-44} 113 l14 9`,'basic','none',3)
        +S.akis([ [gang+19,113],[son-32,113] ],t,{renk:'accent',n:2});
      if(kip==='ter') d+=grup(son,111,1,yol('M-8 -34 V-9 Q-28 -8 -23 7 C-17 30 22 20 20 4 C18 -12 -13 -14 -14 3 C-15 15 13 15 12 3 Q10 -6 -4 -2 Q-13 5 4 8','clin','none',5));
      else d+=kas(S,son,113);
      d+=etiket(S,son-6,67,kip==='ter'?'Sweat gland':'Smooth muscle')
        +S.t(son+26,184,kip==='sns'?'Noradrenaline':'ACh',{a:'end',renk:'clin'});
    }
    return d;
  });

  VIZ.a13a_sinyal = el => sahne(el,'Receptor',{
    alfa1:['α₁','Gq activates phospholipase C. IP₃, released by PIP₂ hydrolysis, increases the amount of available intracellular Ca²⁺. [[K3 s. 210]]'],
    gi:['α₂ / D₂','Gi inhibits adenylate cyclase. Intracellular cAMP falls. [[K3 s. 210]]'],
    gs:['β₁ / β₃ / D₁','Gs stimulates adenylate cyclase and cAMP rises. With β-receptor stimulation, this rise leads to phosphorylation that varies with receptor location. [[K3 s. 210]]'],
    beta2:['β₂','The Gs-mediated rise in cAMP increases Na⁺/K⁺ ATPase activity and leads to hyperpolarisation. [[K3 s. 210]]']
  },(S,t,k)=>{
    const plc=k==='alfa1', inhibe=k==='gi', r=72, e=S.w-97;
    let d='';
    for(let x=10;x<S.w-5;x+=12) {
      for(const [y,isaret] of [ [68,1],[102,-1] ]) {
        d+=yol(`M${x-1} ${y} l-2 ${isaret*13} M${x+1} ${y} l3 ${isaret*8} l-1 ${isaret*5}`,'line')
          +S.daire(x,y,3.4,{renk:'muted',dolgu:'basic-soft',w:1});
      }
    }
    for(let i=0;i<7;i++) {
      const x=r-27+i*8;
      d+=yol(`M${x} 105 l4 -40`,'basic','none',6);
      if(i<6) d+=yol(i%2?`M${x} 105 q4 9 8 0`:`M${x+4} 65 q4 -9 8 0`,'basic');
    }
    d+=etiket(S,r,29,plc?'α₁':inhibe?'α₂ / D₂':k==='beta2'?'β₂':'β₁ / β₃ / D₁')
      +grup(r,50+4*Math.sin(t*2),1,yol('M-6 -1 L-3 -6 L4 -6 L7 0 L3 5 L-4 4Z','clin','clin-soft'))
      +grup(r+14,125,1,yol('M-17 -8 Q-8 -21 1 -12 Q15 -19 19 -5 Q24 7 13 12 Q2 19 -12 10 Q-24 7 -17 -8Z','basic','basic-soft'))
      +etiket(S,r+14,131,plc?'Gq':inhibe?'Gi':'Gs');
    const akim=[ [r+42,124],[e-36,124] ];
    d+=inhibe?S.cizgi(akim,{renk:'clin'})+yol(`M${e-36} 116v16`,'clin','none',4):S.ok(akim,{renk:'accent'})+S.akis(akim,t,{renk:'accent',n:2});
    d+=grup(e,plc?122:95,1,plc?yol('M-28 -10 Q-21 -28 -6 -17 L1 -8 L12 -17 Q28 -17 27 -1 Q25 19 7 20 Q-13 29 -25 15 Q-35 6 -28 -10Z','clin','clin-soft'):yol('M-22 -31 Q-10 -39 -9 -24 L-10 7 Q0 19 8 5 L8 -26 Q16 -40 23 -25 L21 10 Q36 38 14 47 Q-5 55 -21 40 Q-31 30 -21 8Z','clin','clin-soft'))
      +etiket(S,e,29,plc?'Phospholipase C':'Adenylate cyclase');
    if(plc) d+=S.t(e+35,131,'PIP₂',{renk:'clin'})+yol(`M${e+40} 112 v-7`,'clin');
    const n=inhibe?2:8;
    for(let i=0;i<n;i++) {
      const u=(t*0.35+i/n)%1;
      d+=S.daire(e+(i%3-1)*22*u,149+u*27,2.7,{dolgu:'accent',renk:'accent'});
    }
    return d+etiket(S,e,202,plc?'IP₃ ↑ · Ca²⁺ ↑':inhibe?'cAMP ↓':'cAMP ↑')+S.t(13,203,'Cytoplasm',{c:'m'});
  });

  VIZ.a13a_adrenalin = el => sahne(el,'Adrenaline dose',{
    dusuk:['Low dose','Through β effects, cardiac output and myocardial oxygen consumption rise and the arrhythmia threshold falls. Coronary arteries dilate. Peripheral vasodilatation may lower resistance and diastolic pressure. [[K3 s. 210–211]]'],
    yuksek:['High dose','With a high-dose infusion or a 1 mg bolus during cardiac arrest, the α₁ effect predominates. Vasoconstriction increases systemic vascular resistance. [[K3 s. 211]]']
  },(S,t,k)=>{
    const dusuk=k==='dusuk', x=S.w*0.23, y=S.w*0.73;
    return etiket(S,x,32,'Heart')+etiket(S,y,32,'Peripheral arteriole')
      +kalp(S,x,112,t,5,dusuk?0.35:0.22,dusuk)
      +damar(S,y,111,dusuk?19:6)+hemati(S,y,111,t)
      +etiket(S,x,194,dusuk?'Output ↑':'')+etiket(S,y,194,dusuk?'Resistance may fall':'Resistance ↑');
  });

  VIZ.a13a_noradrenalin = el => sahne(el,'Source of noradrenaline',{
    endojen:['Endogenous release','Noradrenaline released from the nerve terminal causes tachycardia and an increase in cardiac output. [[K3 s. 212]]'],
    infuzyon:['Systemic infusion','Peripheral vasoconstriction raises systolic and diastolic pressure. Reflex bradycardia may develop and cardiac output may fall. [[K3 s. 212]]']
  },(S,t,k)=>{
    const yerel=k==='endojen', x=S.w*0.25, h=S.w*0.75;
    let d=kalp(S,h,111,t,yerel?7:3,0.28)
      +etiket(S,h,33,'Heart')+etiket(S,h,193,yerel?'Rate and output ↑':['Reflex bradycardia','may develop']);
    if(yerel) {
      d+=yol(`M12 97 Q${x} 95 ${h-103} 97 L${h-103} 111 Q${x} 109 12 111`,'basic','basic-soft')
        +grup(h-80,109,0.85,sinirUcu())
        +S.akis([ [h-53,106],[h-39,108] ],t,{renk:'clin',n:2})
        +etiket(S,x,33,'Nerve terminal')+etiket(S,x,193,'Local release');
    } else {
      d+=damar(S,x,115,6)+hemati(S,x,115,t)
        +etiket(S,x,33,'Peripheral arteriole')+etiket(S,x,193,'Pressure ↑');
    }
    return d;
  });

  VIZ.a13a_dopamin = el => sahne(el,'Dopamine infusion rate',{
    dusuk:['≤ 10 µg/kg/min','Up to 10 µg/kg/min, the β₁ effect predominates. Contractility, heart rate, cardiac output and coronary flow increase. The response varies between patients. [[K3 s. 213]]'],
    yuksek:['> 10 µg/kg/min','Above 10 µg/kg/min, α effects tend to predominate. Systemic vascular resistance and venous return increase. [[K3 s. 213]]']
  },(S,t,k)=>{
    const x=S.w*0.25, sag=S.w*0.75;
    if(k==='yuksek') return etiket(S,x,33,'Arteriole')+etiket(S,sag,33,'Vein')
      +damar(S,x,111,6)+hemati(S,x,111,t)
      +damar(S,sag,111,15,true)+hemati(S,sag,111,t,true)
      +S.ok([ [sag+39,154],[sag-39,154] ],{renk:'basic'})
      +etiket(S,x,195,'Systemic resistance ↑')+etiket(S,sag,195,'Venous return ↑');
    const merkez=S.w*0.41;
    return kalp(S,merkez,110,t,7,0.4,true)+etiket(S,merkez,30,'β₁')
      +S.cizgi([ [merkez+21,102],[merkez+59,83],[S.w-24,83] ],{renk:'accent'})
      +S.t(S.w-24,75,'Coronary flow ↑',{a:'end',renk:'accent'})
      +etiket(S,S.w/2,195,'Contractility and heart rate ↑');
  });
})();
