(function () {
  'use strict';
  const VIZ = window.VIZ;
  const mid = {a:'middle', c:'b'};
  const label = {a:'middle'};
  const path = (S, d, stroke, fill = 'none', width = 2) =>
    `<path d="${d}" stroke="${S.renk(stroke)}" fill="${S.renk(fill)}" stroke-width="${width}" stroke-linejoin="round" stroke-linecap="round"/>`;
  const group = (transform, content) => `<g transform="${transform}">${content}</g>`;
  function scene(el, title, options, draw, caption, height) {
    return SEKIL.sahne(el, {
      baslik:title, vb:[480,height + 10], vbDar:[400,height], hareket:true,
      secenek:{id:'state', ad:title, liste:options.map(([d,ad]) => ({d,ad}))},
      ciz:(S,t,p) => group(S.dar ? 'translate(0 0)' : 'translate(40 5)', draw(S,t,p.state)),
      metin:p => caption(p.state)
    });
  }
  function fibre(S, points, active, t, color, width) {
    return S.cizgi(points, {renk:color, w:width, soluk:!active}) +
      (active ? S.akis(points,t,{renk:color,n:3,r:3.8,hiz:.32}) : '');
  }

  VIZ.a10a_kapi = el => scene(el, 'C-fibre input in the dorsal horn', [
    ['c','C fibre'],['touch','C + touch'],['down','C + descending pathway']
  ], (S,t,state) => {
    const open = state === 'c';
    const axon = [ [247,180],[276,172],[302,147],[328,124],[376,105] ];
    // Yakın plan: ayrı sinaptik uçlar, dendritler ve projeksiyon nöronunun aksonu.
    return path(S,'M60 237 C83 209 88 172 126 127 C155 93 151 62 187 44 C215 29 256 31 294 51 C329 77 352 129 385 160 L385 237Z','line','basic-soft',1) +
      fibre(S,[ [18,180],[90,180],[151,174],[191,174] ],true,t,'clin',3) +
      path(S,'M186 173 Q199 160 204 174 Q204 185 188 177Z','clin','clin-soft') +
      fibre(S,[ [18,66],[67,66],[92,76],[126,93] ],state==='touch',t,'basic',5) +
      fibre(S,[ [218,22],[206,51],[177,78],[153,91] ],state==='down',t,'basic',4) +
      path(S,'M124 82 Q138 98 148 80 L145 94 L163 94 Q147 99 145 108 L151 121 L136 109 L122 118 L131 101 L116 96 L132 95Z','basic','basic-soft') +
      fibre(S,[ [143,106],[156,125],[182,136],[196,159] ],!open,t,'basic',3) +
      path(S,'M189 162 L204 155','basic','none',open ? 2 : 5) +
      path(S,'M208 176 L221 179 Q232 175 231 162 L225 148 L240 162 L246 148 L245 166 Q244 174 258 176 L272 175 L251 184 Q241 186 239 197 L242 214 L230 197 L220 208 L225 190 L210 188 L222 183Z','clin','clin-soft') +
      fibre(S,axon,open,t,'clin',4) +
      S.t(20,49,'Aβ · touch') + S.t(234,28,'Descending pathway') +
      S.t(18,205,'C fibre') + S.t(77,133,'Interneuron',label) +
      S.t(294,82,'To higher centres',label) +
      S.t(202,260,open ? 'Gate open · impulse transmitted' : 'Gate closed · transmission suppressed',mid);
  }, state => state === 'c' ? 'In the substantia gelatinosa, C-fibre input is relayed to the second-order neuron. [[K3 s. 139–140]]' :
    (state === 'touch' ? 'The Aβ fibre carrying touch' : 'Descending pathway') + ' stimulates the inhibitory interneuron. Impulses continue to travel along the C fibre, but transmission to higher centres is suppressed. [[K3 s. 139–140]]', 277);

  function channel(S,x,closed,color) {
    return group('translate('+x+' 0)',path(S,'M-18 86 Q-7 84 -6 98 L-5 116 Q-10 128 -19 121 Q-12 105 -18 86Z M18 86 Q7 84 6 98 L5 116 Q10 128 19 121 Q12 105 18 86Z',color,color+'-soft') +
      (closed ? path(S,'M-7 99 L7 105',color,'none',5) : ''));
  }
  VIZ.a10a_sinyal = el => scene(el, 'µ receptor and synaptic release', [
    ['on','Morphine bound'],['off','No agonist']
  ], (S,t,state) => {
    const on = state === 'on';
    let receptor = 'M36 81';
    for (let i=0;i<7;i++) {
      const x=40+i*8, end=i%2 ? 82 : 126;
      receptor += ' Q'+x+' '+(i%2 ? 129 : 78)+' '+x+' '+(i%2 ? 120 : 88)+' L'+(x+2)+' '+end;
    }
    return path(S,'M10 92 H390 V162 Q390 198 345 206 Q199 224 58 207 Q10 200 10 161Z','basic','basic-soft') +
      path(S,'M12 116 H388','basic','none',1) +
      path(S,'M10 252 Q179 233 390 251 L390 267 Q179 250 10 267Z','basic','basic-soft') +
      path(S,receptor,'clin','none',4) +
      (on ? path(S,'M54 69 l6 -5 8 3 2 8 -7 5 -8 -3Z','clin','clin-soft') : '') +
      channel(S,211,on,'basic') + channel(S,324,false,'accent') +
      (on ? S.akis([ [324,143],[324,66] ],t,{renk:'accent',n:3,r:3.3}) :
        S.akis([ [211,68],[211,144] ],t,{renk:'basic',n:3,r:3.3})) +
      S.t(68,46,'µ receptor',mid) + S.t(211,46,'Ca²⁺',mid) + S.t(324,46,'K⁺',mid) +
      S.t(67,154,'G protein',label) + S.t(69,185,on ? 'cAMP ↓' : 'cAMP',mid) +
      S.t(295,178,on ? 'Hyperpolarisation' : 'Nerve terminal',label) +
      [150,186,222].map((x,i) => S.daire(x,189+i%2*7,9,{renk:'clin',dolgu:'clin-soft'}) +
        S.daire(x-2,189+i%2*7,2,{renk:'clin',dolgu:'clin'})).join('') +
      S.akis([ [186,207],[189,222],[201,240] ],t,{renk:'clin',n:on ? 1 : 5,hiz:on ? .13 : .5,r:3}) +
      S.t(200,292,on ? 'Transmitter release decreases' : 'Transmitter release',mid);
  }, state => state === 'on' ? 'When morphine binds the µ receptor, Ca²⁺ channels close via the inhibitory G protein, and K⁺ efflux hyperpolarises the cell. Adenylyl cyclase is inhibited and cAMP falls. [[K3 s. 140]]' :
    'The view without agonist is the reference state for Ca²⁺ entry and synaptic release. When morphine binds, Ca²⁺ entry and release are suppressed. [[K3 s. 140]]',310);

  VIZ.a10a_yol = el => SEKIL.cizim(el,{
    baslik:'Absorption and first-pass metabolism of oral morphine',
    giris:'Follow the route of oral morphine by selecting the stomach, small intestine and liver in turn. [[K3 s. 144]]',
    gorunumler:[{ad:'Front view',resim:'../img/farmakoloji/10a-ilk-gecis.webp',en:1024,boy:936,noktalar:[
      {x:736,y:320,ad:'Stomach',metin:'In an acidic environment morphine is ionised and its absorption is delayed. [[K3 s. 144]]'},
      {x:515,y:669,ad:'Small intestine',metin:'In the relatively alkaline environment morphine becomes non-ionised and is absorbed. [[K3 s. 144]]'},
      {x:293,y:210,ad:'Liver',metin:'Because of hepatic first-pass metabolism, the bioavailability of oral morphine is 30%. [[K3 s. 144]]'}
    ]}]
  });

  function lung(S,mirror,expansion) {
    const outline='M-12 9 C-20 -13 -37 -8 -53 13 C-79 46 -87 89 -85 119 Q-84 132 -66 122 Q-45 111 -18 113 C-4 108 -12 87 -18 81 Q-26 72 -18 56 Q-9 37 -12 9Z';
    return group('scale('+mirror+' '+expansion+')',path(S,outline,'basic','basic-soft') +
      path(S,'M-5 36 Q-26 44 -44 70 L-60 100 M-32 55 L-45 42 M-44 70 L-64 71 M-48 78 L-40 99','basic','none',2.6));
  }
  VIZ.a10a_solunum = el => scene(el,'Respiration after morphine',[
    ['hyp','Hypoxic stimulus present'],['o2','Stimulus removed by supplemental O₂']
  ],(S,t,state) => {
    const reduced = state==='o2';
    const period = reduced ? 4.8 : 2.8;
    const breath = phase => (1-Math.cos(phase*2*Math.PI/period))/2;
    const expansion = .92 + breath(t)*(reduced ? .07 : .11);
    const points = Array.from({length:121},(_,i) => [19+3*i,245-breath(t-(120-i)/14)*(reduced ? 22 : 29)]);
    return group('translate(200 48)',lung(S,1,expansion) + lung(S,-1,expansion) +
      path(S,'M-5 -26 V20 Q-5 28 -21 38 L-18 45 L0 32 L20 45 L23 38 Q5 28 5 20 V-26Z','basic','paper') +
      path(S,'M-4 -17 H4 M-4 -10 H4 M-4 -3 H4 M-4 4 H4 M-4 11 H4','basic','none',1)) +
      S.t(200,193,'Tidal volume',mid) +
      path(S,'M18 250 H383','line') + S.cizgi(points,{renk:'clin',w:3}) +
      S.t(377,275,'Time →',{a:'end'});
  },state => state==='hyp' ? 'Morphine reduces the sensitivity of the brainstem to CO₂. The response to hypoxia is relatively preserved. Respiratory rate falls more than tidal volume. [[K3 s. 143]]' :
    'If supplemental O₂ removes the hypoxic stimulus, respiratory depression may worsen. The schematic trace shows less frequent breaths. [[K3 s. 143]]',290);

  VIZ.a10a_metabolit = el => scene(el,'Excretion of morphine glucuronides',[
    ['normal','Renal excretion'],['failure','Renal failure']
  ],(S,t,state) => {
    const impaired = state==='failure';
    const blood = [ [23,93],[79,93],[119,95],[167,96],[221,96] ];
    const out = [ [232,130],[209,151],[202,181],[201,220] ];
    const kidney = 'M246 38 C276 11 326 33 338 69 C354 111 343 163 317 186 C294 208 263 199 253 177 C245 158 260 150 267 137 C273 120 260 107 245 108 C223 106 222 64 246 38Z';
    return path(S,'M18 72 Q105 68 171 75 L245 76 L247 112 Q113 105 18 115Z','clin','clin-soft') +
      path(S,kidney,'basic','basic-soft',3) +
      path(S,'M271 51 Q304 35 320 66 M324 84 Q334 115 316 144 M306 158 Q289 187 273 172','basic','none',2) +
      path(S,'M288 85 Q286 105 275 111 L291 114 Q279 124 270 125 Q261 138 246 140 Q211 148 207 182 L207 220 H195 L196 183 Q198 150 218 138 Q246 123 254 114 L262 96 L266 107Z','accent','accent-soft') +
      ['clin','accent'].map((color,i)=> S.akis(blood.map(([x,y])=>[x,y-8+16*i]),t+i*.3,
        {renk:color,n:impaired ? 9 : 4,hiz:impaired ? .07 : .18,r:4}) +
        S.akis(out.map(([x,y])=>[x+i*3,y]),t+i,{renk:color,n:impaired ? 1 : 3,hiz:impaired ? .08 : .26,r:3})).join('') +
      S.t(90,52,'Circulation',mid) + S.t(292,222,'Kidney',mid) +
      S.t(201,248,'Urine',label) +
      S.daire(32,279,5,{renk:'clin',dolgu:'clin'}) + S.t(44,284,'3-glucuronide') +
      S.daire(217,279,5,{renk:'accent',dolgu:'accent'}) + S.t(229,284,'6-glucuronide');
  },state => state==='failure' ? 'In renal failure both main glucuronides of morphine accumulate. [[K3 s. 144]]' :
    'Morphine 3-glucuronide and morphine 6-glucuronide are excreted in the urine. [[K3 s. 144]]',300);
})();
