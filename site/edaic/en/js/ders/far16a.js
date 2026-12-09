(function () {
  'use strict';
  const VIZ = window.VIZ;
  const mid = { a: 'middle', c: 'b' };
  const note = { a: 'middle', c: 'k' };

  function path(S, d, fill, stroke, width = 2) {
    const paint = fill.startsWith('url(') ? fill : S.renk(fill);
    return `<path d="${d}" fill="${paint}" stroke="${S.renk(stroke)}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round"/>`;
  }
  function oval(S, x, y, rx, ry, fill, stroke, extra = '') {
    return `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${S.renk(fill)}" stroke="${S.renk(stroke)}" stroke-width="2" ${extra}/>`;
  }
  function place(x, y, body) {
    return `<g transform="translate(${x} ${y})">${body}</g>`;
  }
  function pair(S, first, second) {
    return S.dar ? place(180, 20, first) + place(180, 208, second)
      : place(151, 26, first) + place(469, 26, second);
  }
  function scene(el, title, readings, draw, size = {}) {
    return SEKIL.sahne(el, {
      baslik: title, vb: [620, 210], vbDar: [360, 398], ...size, hareket: true,
      secenek: { id: 'mode', ad: title, liste: Object.keys(readings).map(ad => ({ d: ad, ad })) },
      metin: p => readings[p.mode], ciz: (S, t, p) => draw(S, t, p.mode),
    });
  }

  // Damar duvarı, kas tabakası, endotel ve bikonkav eritrosit profilleri.
  function vessel(S, vein, gain, t, title, result) {
    const col = vein ? 'basic' : 'clin';
    const base = vein ? 52 : 33, aspect = vein ? 0.56 : 0.83;
    const r = base + gain * (0.55 + 0.45 * Math.min(t / 1.2, 1));
    const h = r * aspect + (vein ? (r - base) * 0.26 : 0);
    const wall = vein ? 7 : 17;
    let art = oval(S, 0, 0, r + wall, h + wall, col + '-soft', col)
      + oval(S, 0, 0, r + 3, h + 3, 'paper', col);
    for (let i = 0; i < (vein ? 10 : 16); i++) {
      const a = i * Math.PI * 2 / (vein ? 10 : 16);
      const x = Math.cos(a) * (r + wall * 0.61), y = Math.sin(a) * (h + wall * 0.61);
      art += oval(S, x, y, vein ? 3 : 4.5, 1, col, 'none', `transform="rotate(${a * 180 / Math.PI + 90} ${x} ${y})"`);
    }
    art += oval(S, 0, 0, base, base * aspect, 'none', 'muted', 'stroke-dasharray="4 4"');
    for (const [x, y, tilt] of [ [-0.35,-0.19,-18],[0.3,0.21,24],[-0.13,0.46,-9],[0.2,-0.48,10] ]) {
      art += `<g transform="translate(${x * r} ${y * h}) rotate(${tilt})">`
        + oval(S, 0, 0, 7, 4, 'clin-soft', 'clin') + oval(S, 0, 0, 2.8, 1.1, 'paper', 'none') + '</g>';
    }
    return S.t(0, 6, title, mid) + place(0, 83, art) + S.t(0, 164, result, mid);
  }
  VIZ.a16a_damar = el => scene(el, 'Arterial and venous response', {
    SNP: 'NO stimulates guanylate cyclase. As cGMP rises, Ca²⁺ entry falls, Ca²⁺ uptake into the smooth endoplasmic reticulum increases and smooth muscle relaxes. Arterial dilatation lowers systemic resistance and blood pressure. Venous dilatation increases capacitance and reduces preload. [[K3 s. 257]]',
    GTN: 'GTN uses the same NO–cGMP pathway. Although it dilates arteries to some extent, its effect is predominantly on veins, the capacitance vessels. Venous return, preload and ventricular end-diastolic pressure fall. [[K3 s. 259]]',
  }, (S, t, mode) => pair(S,
    vessel(S, false, mode === 'SNP' ? 20 : 6, t, 'Artery', mode === 'SNP' ? 'Systemic resistance ↓' : 'Mild dilatation'),
    vessel(S, true, 29, t, 'Vein', 'Capacitance ↑  ·  Preload ↓')));

  function redCell(S) {
    const gradient = '<radialGradient id="a16a-eritrosit" cx="48%" cy="40%" r="64%">' +
      ['paper','clin-soft','clin','clin-soft'].map((color, i) =>
        `<stop offset="${[0,0.43,0.83,1][i]}" stop-color="${S.renk(color)}"/>`).join('') + '</radialGradient>';
    return '<defs>' + gradient + '</defs>' + path(S, 'M-89 0 C-90 -35 -43 -54 11 -48 C64 -44 98 -19 89 10 C81 39 41 50 -10 45 C-59 41 -88 27 -89 0Z', 'url(#a16a-eritrosit)', 'clin', 3)
      + path(S, 'M-62 7 C-49 28 9 36 48 19 M-49 -11 C-40 -31 17 -31 45 -10 C65 7 28 18 0 12 C-25 7 -37 5 -49 -11Z', 'none', 'clin', 1.6);
  }
  function mitochondrion(S) {
    let art = path(S, 'M-89 4 C-90 -29 -57 -49 -20 -37 C9 -26 32 -42 59 -34 C101 -23 101 26 67 40 C39 55 6 36 -22 40 C-58 49 -89 38 -89 4Z', 'basic-soft', 'basic', 3);
    art += path(S, 'M-77 4 C-77 -18 -58 -33 -48 -29 C-39 -23 -51 -2 -42 4 C-32 9 -29 -18 -20 -22 C-10 -26 -15 13 -4 15 C8 17 5 -22 17 -22 C28 -22 15 5 27 8 C38 10 40 -24 50 -23 C66 -23 81 -15 80 5 C78 30 53 37 30 30 C6 23 -7 26 -24 30 C-52 37 -76 27 -77 4Z', 'paper', 'basic');
    return art;
  }
  function bindingSite(S, col) {
    return path(S, 'M-58 9 C-68 -12 -52 -29 -36 -28 C-19 -43 -5 -27 -2 -12 Q0 3 12 -3 L24 -19 C39 -38 68 -18 58 4 Q68 27 41 32 C20 49 5 30 -11 33 C-34 40 -54 30 -58 9Z', col + '-soft', col, 3);
  }
  const fates = {
    'Formation': 'In the erythrocyte, the reaction of SNP with oxyhaemoglobin produces methaemoglobin, NO and five CN⁻ ions. [[K3 s. 257]]',
    Methaemoglobin: 'In the erythrocyte, CN⁻ binding to methaemoglobin forms cyanomethaemoglobin, which is thought to be non-toxic. [[K3 s. 258]]',
    'Rhodanase': 'CN⁻ leaving the erythrocyte takes up a sulphydryl group via rhodanase in liver and kidney mitochondria and is converted to SCN. [[K3 s. 258]]',
    'B₁₂': 'When hydroxocobalamin binds CN⁻, cyanocobalamin is formed. This non-toxic store can be excreted in the urine. [[K3 s. 258]]',
    'Free CN⁻': 'CN⁻ can bind to cytochrome oxidase. When tissue O₂ utilisation is impaired, metabolic acidosis develops and mixed venous O₂ saturation rises. [[K3 s. 258]]',
  };
  VIZ.a16a_siyanur = el => scene(el, 'Formation and targets of cyanide', fates, (S, t, mode) => {
    const formation = mode === 'Formation', rh = mode === 'Rhodanase', toxic = mode === 'Free CN⁻';
    const source = S.t(0, 6, 'Erythrocyte', mid) + place(0, 83, redCell(S))
      + S.t(0, 158, 'SNP + oxyhaemoglobin', note);
    let target, title, result;
    if (formation) {
      title = 'Products formed in the erythrocyte';
      result = 'Methaemoglobin + NO + 5 CN⁻';
      const globin = 'M-15 -7 Q-19 -18 -6 -19 Q7 -25 14 -12 Q20 -4 12 6 Q16 16 3 18 Q-11 21 -15 11 Q-22 3 -15 -7Z';
      target = [ [-19,-16], [15,-14], [-17,13], [17,15] ].map(([x,y], i) =>
        place(x,y,path(S,globin,i % 3 ? 'clin-soft':'basic-soft',i % 3 ? 'clin':'basic'))).join('')
        + S.t(70, -32, 'NO', note);
      for (let i = 0; i < 5; i++) {
        const a = Math.PI * (0.12 + i * 0.37), rx = 79 + 5 * Math.sin(t * 1.4);
        target += S.t(rx * Math.cos(a), 55 * Math.sin(a), 'CN⁻', note);
      }
    } else {
      title = rh || toxic ? 'Mitochondrion' : mode === 'B₁₂' ? 'Hydroxocobalamin' : 'Methaemoglobin in the erythrocyte';
      target = rh || toxic ? mitochondrion(S) : bindingSite(S, 'accent');
      const ion = [ [-97,-46],[-67,-43],[-34,-25],[7,-9] ];
      target += S.ok(ion, {renk:'accent'}) + S.akis(ion, t, {n:1, renk:'accent'})
        + S.t(-94,-52,'CN⁻',note);
      if (rh) target += S.ok([ [16,10],[77,30],[100,33] ], {renk:'basic'}) + S.t(103,53,'SCN',note);
      result = rh ? 'Rhodanase · thiocyanate formation' : toxic ? 'Cytochrome oxidase inhibition' :
        mode === 'B₁₂' ? 'Cyanocobalamin' : 'Cyanomethaemoglobin';
    }
    const second = S.t(0, 6, title, mid) + place(0, 83, target) + S.t(0, 158, result, note);
    const link = S.dar ? [ [180,184],[180,201] ] : [ [255,108],[355,108] ];
    return pair(S, source, second) + S.ok(link, {renk:'accent'}) + S.akis(link, t, {n:1});
  });

  function absorption(S, sublingual) {
    if (sublingual) return path(S, 'M-42 13 Q-31 5 -28 -9 C-20 -36 12 -15 28 -17 Q38 -19 43 -28 Q43 2 28 13 Q0 29 -42 13Z', 'clin-soft', 'clin', 2.5)
      + path(S, 'M-43 20 Q-10 36 31 23 L43 16 M-37 24 Q-9 45 35 28', 'none','clin') + oval(S,-12,23,8,3,'accent','accent');
    const coils = 'M-39 -17 Q-44 -33 -25 -33 H24 Q42 -32 38 -20 Q35 -12 20 -13 L-20 -13 Q-34 -12 -28 -4 Q-25 0 -13 -1 L22 -2 Q43 -2 37 12 Q34 18 20 17 H-18 Q-32 17 -30 25 Q-29 33 -14 32 H28';
    return path(S,coils,'none','clin',12) + path(S,coils,'none','clin-soft',7);
  }
  function liver(S) {
    return path(S,'M-52 18 C-61 -8 -43 -33 -15 -34 C10 -36 39 -25 59 -26 C47 -13 31 -8 20 7 Q8 23 -10 19 C-21 14 -34 34 -47 33Z','clin-soft','clin',2.5)
      + path(S,'M7 -32 Q12 -12 -4 15 M-11 8 Q-22 0 -36 0 M-11 8 Q1 -2 21 -5','none','clin',1.6);
  }
  const routes = {
    'GTN · sublingual': 'Sublingual GTN takes effect within 3 minutes and lasts 30–60 minutes. [[K3 s. 260]]',
    'GTN · oral': 'Oral bioavailability is below 5%. In the liver, nitrate reductase, aided by tissue thiols, converts GTN to glycerol dinitrate and nitrite. NO is formed from nitrite. [[K3 s. 260]]',
    'ISDN · oral': 'Isosorbide 2-mononitrate and 5-mononitrate, formed by first-pass metabolism in the liver, probably account for most of the effect of ISDN. [[K3 s. 260]]',
    'ISMN · oral': 'The 5-mononitrate given as a drug does not undergo hepatic first-pass metabolism. Its oral bioavailability is 100%. [[K3 s. 260–261]]',
  };
  VIZ.a16a_nitrat = el => scene(el, 'Absorption and first pass', routes, (S,t,mode) => {
    const sub = mode === 'GTN · sublingual', ismn = mode === 'ISMN · oral', isdn = mode === 'ISDN · oral';
    const x = S.dar ? [72,255,160] : [85,310,530], y = S.dar ? [73,73,231] : [86,86,86];
    const incoming = [ [x[0]+45,y[0]], [x[1]-57,y[1]] ];
    const outgoing = S.dar ? [ [x[1],y[1]+58],[x[1],y[2]],[x[2]+40,y[2]] ] : [ [x[1]+64,y[1]],[x[2]-40,y[2]] ];
    const direct = S.dar ? [ [x[0],y[0]+58],[x[0],y[2]],[x[2]-40,y[2]] ] :
      [ [x[0],y[0]+56],[x[0],167],[x[2],167],[x[2],y[2]+55] ];
    const flow = pts => S.ok(pts,{renk:'accent'}) + S.akis(pts,t,{renk:'accent',n:2,hiz:0.35});
    const out = sub ? 'Within 3 min' : ismn ? '%100' : isdn ? 'Mononitrates' : '&lt; %5';
    return place(x[0],y[0],absorption(S,sub)) + S.t(x[0],y[0]-47,sub?'Sublingual':'Gut',mid)
      + `<g opacity="${sub ? 0.45 : 1}">` + place(x[1],y[1],liver(S)) + S.t(x[1],y[1]-47,'Liver',mid) + '</g>'
      + S.t(x[1],y[1]+53,sub?'First pass bypassed':ismn?'No conversion':'First pass',note)
      + place(x[2],y[2],path(S,'M-35 -17 Q0 -9 35 -17 L35 18 Q0 26 -35 18Z','basic-soft','basic')
        + oval(S,-12,2,8,4,'clin-soft','clin') + oval(S,14,6,8,4,'clin-soft','clin'))
      + S.t(x[2],y[2]-34,'Circulation',mid) + S.t(x[2],y[2]+43,out,mid)
      + (sub ? flow(direct) : flow(incoming) + flow(outgoing));
  }, {vbDar:[360,300]});

  function channel(S, x, open, col) {
    const gap = open ? 9 : 0;
    const half = `M-32 -33 Q-28 -46 -17 -37 C-8 -32 -17 -16 ${-gap-2} -5 Q${-gap+1} 0 ${-gap-2} 7 C-17 20 -9 35 -18 39 Q-31 45 -34 30 Q-26 8 -32 -12Z`;
    const side = path(S,half,col+'-soft',col,2.5);
    return place(x,0,side + '<g transform="scale(-1 1)">' + side + '</g>');
  }
  VIZ.a16a_kanal = el => scene(el, 'ATP-sensitive potassium channel', {
    'Ischaemia': 'When intracellular ATP falls, the K⁺ channel opens. K⁺ efflux hyperpolarises the membrane, Ca²⁺ channels close and less Ca²⁺ is available for contraction. [[K3 s. 261]]',
    'Normal cycle': 'In the normal cardiac cycle, the ATP-sensitive K⁺ channel is closed. [[K3 s. 261]]',
    'Nicorandil · K⁺': 'Nicorandil opens ATP-sensitive K⁺ channels in the heart and arterioles, causing K⁺ efflux. Hyperpolarisation closes Ca²⁺ channels. [[K3 s. 261]]',
    'Nicorandil · nitrate': 'The nitrate group of nicorandil stimulates guanylate cyclase in venous smooth muscle. cGMP rises and the venous capacitance vessels relax. [[K3 s. 261]]',
  }, (S,t,mode) => {
    if (mode === 'Nicorandil · nitrate') return pair(S,vessel(S,true,0,t,'Vein · baseline','Baseline lumen'),
      vessel(S,true,29,t,'Vein · nicorandil','cGMP ↑  ·  Relaxation'));
    const normal = mode === 'Normal cycle', w = S.w, k = w*0.29, ca = w*0.72;
    let membrane = '';
    for (let x=12; x<w-8; x+=10) {
      if (Math.abs(x-k)<33 || (!normal && Math.abs(x-ca)<33)) continue;
      for (const sign of [-1,1]) {
        membrane += path(S,`M${x-2} ${20*sign} l-1 ${-6*sign} l3 ${-8*sign} M${x+2} ${20*sign} l3 ${-8*sign} l-2 ${-7*sign}`,'none','muted',1.3)
          + oval(S,x,sign*22,4,3.5,'basic-soft','basic');
      }
    }
    const stream = [ [k,64],[k,25],[k,-30],[k,-62] ];
    let art = membrane + channel(S,k,!normal,'accent') + S.t(k,-75,'K⁺',mid)
      + S.t(k,88,normal?'K⁺ channel closed':'K⁺ efflux',mid);
    if (!normal) art += channel(S,ca,false,'clin') + S.t(ca,-75,'Ca²⁺',mid)
      + S.t(ca,88,'Ca²⁺ channel closed',mid) + S.ok(stream,{renk:'accent'}) + S.akis(stream,t,{renk:'accent',n:3})
      + S.ok([ [ca,-61],[ca,-19] ],{renk:'clin'}) + S.cizgi([ [ca-7,-16],[ca+7,-16] ],{renk:'clin',w:3});
    return S.t(12,20,'Extracellular',{c:'m k'}) + place(0,111,art) + S.t(12,230,'Intracellular',{c:'m k'});
  }, {vb: dar => dar ? [360, el.querySelector('.seg button[aria-pressed="true"]')?.dataset.s === 'Nicorandil · nitrate' ? 398 : 245] : [620,245]});
})();
