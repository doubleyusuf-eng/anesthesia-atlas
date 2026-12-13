(function () {
  'use strict';
  const VIZ = window.VIZ;
  const orta = { a: 'middle', c: 'b' };
  const sag = { a: 'end' };
  const tr = x => x.toLocaleString('en-GB', { maximumFractionDigits: 1 });
  const sec = (ad, adlar) => ({ id: 'kip', ad, liste: adlar.map(ad => ({ ad, d: ad })) });
  const sahne = (el, baslik, ayar) => SEKIL.sahne(el, { baslik, vb: [600, 242], vbDar: [360, 242], ...ayar });
  const grafik = (el, baslik, ayar) => SEKIL.grafik(el, { baslik, vb: [600, 308], vbDar: [360, 290], ...ayar });
  const ciz = (S, x, y, u, v, renk = 'muted', w = 1.5, kesik = false) =>
    S.cizgi([ [x, y], [u, v] ], { renk, w, kesik });
  const nokta = (S, x, y, r, renk) => S.daire(x, y, r, { renk, dolgu: renk, w: 1 });
  const cubuk = (S, x, y, w, h, renk) => S.kutu(x, y, w, h, { r: 1, dolgu: renk, renk, w: 1 });
  const ornekle = (a, b, fn, n = 100) => Array.from({ length: n + 1 }, (_, i) => fn(a + (b - a) * i / n));
  const can = z => Math.exp(-z * z / 2);
  const yogunluk = (x, m, ss) => can((x - m) / ss) / (ss * Math.sqrt(2 * Math.PI));
  const degerEkseni = { min: -4, max: 4, ad: 'Measured value →' };
  const siklikEkseni = { min: 0, max: 1.18, ad: 'Relative frequency' };

  VIZ.fk29_hata = el => sahne(el, 'From the needle to the distribution of measurements', {
    hareket: true, sure: 9, secenek: sec('Error type', ['Random', 'Systematic']),
    vb: [600,260], vbDar: [360,355],
    ciz(S,t,p) {
      const cx = S.dar ? 180 : 144, cy = S.dar ? 141 : 169;
      const radius = S.dar ? 96 : 104;
      const polar = (angle,r) => [cx + r*Math.sin(angle), cy - r*Math.cos(angle)];
      const readings = [-1,1,0,-2,1,0,2,-1,0,1,-1,0];
      const count = Math.min(readings.length, 3 + Math.floor(t*1.5));
      const value = i => p.kip === 'Systematic' ? 1.6 : readings[i];
      const theta = v => v*.40;
      let svg = S.cizgi([ [cx-radius-9,cy+10], ...ornekle(-Math.PI/2,Math.PI/2,a=>polar(a,radius+9)), [cx+radius+9,cy+10], [cx-radius-9,cy+10] ], {renk:'muted',dolgu:'paper',w:3});
      svg += S.cizgi(ornekle(-1.15,1.15,a=>polar(a,radius-4)),{renk:'basic',w:3});
      for(let i=-5;i<=5;i++) svg += S.cizgi([polar(i*.22,radius-4),polar(i*.22,radius-(i%2 ? 12 : 18))],{renk:i?'muted':'clin'});
      const a = theta(value(count-1));
      svg += S.cizgi([polar(a-Math.PI/2,5),polar(a,radius-20),polar(a+Math.PI/2,5),polar(a-Math.PI/2,5)],{renk:'basic',dolgu:'basic'}) +
        nokta(S,cx,cy,8,'ink') + S.t(cx,cy-radius-18,'Reference',orta);
      const left=S.dar ? 35 : 310, right=S.w-30, mid=(left+right)/2, base=S.dar ? 314 : 197;
      const x=v=>mid+v*(right-left)/5;
      svg += ciz(S,left,base,right,base) + ciz(S,mid,base-102,mid,base,'clin',1.5,true) +
        S.t(mid,base+28,'Measured value →',orta) + S.t(mid,base-116,'Accumulating readings',orta);
      const stacks=new Map();
      for(let i=0;i<count;i++) {
        const v=value(i), level=stacks.get(v)||0;
        svg += nokta(S,x(v),base-5-level*8,3.8,i===count-1?'clin':'basic');
        stacks.set(v,level+1);
      }
      return svg;
    }, metin: p => (p.kip==='Random' ? 'The needle deviates on both sides of the reference. The centre of repeated readings approaches the reference.' :
      'When calibration drifts, the needle always deviates in the same direction. Repeated readings cluster at the same biased value.')+' [[K6 s. 453]]',
  });

  const tasarimlar = {
    'Cross-sectional': 'Disease status and other characteristics are measured together at a single point in time. [[K6 s. 454]]',
    'Case-control': 'Cases and controls are selected today. Their past exposures are investigated. [[K6 s. 454]]',
    'Cohort': 'A group with defined exposure is followed forward in time and new cases are identified. [[K6 s. 454]]',
    'Randomised': 'Participants are randomly assigned to two arms. At the end of follow-up, the outcomes of intervention and control are compared. [[K6 s. 455]]',
  };
  VIZ.fk29_tasarim = el => sahne(el, 'Study timelines', {
    secenek: sec('Design', Object.keys(tasarimlar)),
    ciz(S, t, p) {
      const sol = 34, son = S.w - 34, ortaX = S.w / 2;
      const kesit = p.kip === 'Cross-sectional', geri = p.kip === 'Case-control', atama = p.kip === 'Randomised';
      let svg = S.ok([ [sol, 203], [son, 203] ]) + S.t(sol, 229, 'Before') + S.t(son, 229, 'After', sag);
      if (kesit) svg += cubuk(S, ortaX - 10, 46, 20, 140, 'basic-soft') + S.t(ortaX, 31, 'Time of measurement', orta);
      else {
        svg += S.t(sol, 31, geri ? 'Exposure history' : atama ? 'Assignment' : 'Exposure') +
          S.t(son, 31, geri ? 'Case / control' : 'Outcome', sag);
      }
      for (let i = 0; i < 6; i++) {
        const y = 62 + i * 22, renk = i < 3 ? 'basic' : 'clin';
        const yol = atama ? [ [sol, 116], [sol + 33, 116], [ortaX - 15, y], [son, y] ] : [ [sol, y], [son, y] ];
        svg += kesit ? S.cizgi(yol, { renk: 'line' }) : S.ok(geri ? yol.slice().reverse() : yol, { renk, w: 2 });
        svg += nokta(S, kesit ? ortaX : geri ? son : sol, atama ? 116 : y, 5, renk);
      }
      // Daire katılımcıyı, baklava izlemde saptanan olayı gösterir.
      for (let i=0; i<6; i++) {
        const y=62+i*22, event=geri ? i<3 : i===0 || i===3 || i===4;
        const x=kesit ? ortaX : geri ? son : son-12;
        if(event) svg+=S.cizgi([ [x,y-6],[x+6,y],[x,y+6],[x-6,y],[x,y-6] ],{renk:'clin',dolgu:'clin'});
        else svg+=S.daire(x,y,4.5,{renk:'basic',dolgu:'paper'});
      }
      if (atama) svg += S.t(son, 53, 'Intervention', sag) + S.t(son, 194, 'Control', sag);
      return svg;
    }, metin: p => tasarimlar[p.kip],
  });

  const oranlar = { 'Equal': 1, 'Fewer': 0.5, 'More': 1.5 };
  VIZ.fk29_olum = el => sahne(el, 'Two scales of the mortality ratio', {
    secenek: sec('Observed deaths', Object.keys(oranlar)),
    ciz(S, t, p) {
      const ratio=oranlar[p.kip], x=v=>36+(S.w-72)*v/1.5;
      const stop=x(ratio), ref=x(1);
      let svg=S.t(24,28,'SMR · observed / expected') + S.t(24,223,'HSMR · hospital scale');
      for(const v of [0,.5,1,1.5]) {
        svg+=ciz(S,x(v),75,x(v),165,'line',1,true) + S.t(x(v),58,tr(v),orta) + S.t(x(v),190,tr(100*v),orta);
      }
      svg+=ciz(S,x(0),75,x(1.5),75)+ciz(S,x(0),165,x(1.5),165)+
        ciz(S,ref,75,ref,165,'muted',2,true)+ciz(S,stop,75,stop,165,'clin',3)+
        nokta(S,stop,75,6,'clin')+nokta(S,stop,165,6,'clin');
      if(ratio!==1) svg+=S.ok([ [ref,119],[stop,119] ],{renk:'basic',w:3});
      return svg;
    }, metin: p => 'Observed / expected = ' + tr(oranlar[p.kip]) + '. On the hospital scale the same ratio is multiplied by 100. [[K6 s. 455–456]]',
  });

  VIZ.fk29_kanit = el => sahne(el, 'Independent estimates and the combined effect', {
    secenek: sec('Study results', ['Close together', 'More scattered', 'Study C shifts to the right']),
    ciz(S, t, p) {
      const x = f => 122 + (S.w - 157) * f;
      const tahmin = p.kip === 'Close together' ? [0.48, 0.57, 0.66] : p.kip === 'More scattered' ? [0.25,0.57,0.89] : [0.48,0.57,0.89];
      const pooled=tahmin.reduce((a,b)=>a+b,0)/tahmin.length;
      let svg = ciz(S, x(pooled), 34, x(pooled), 183, 'muted', 1.5, true);
      tahmin.forEach((v, i) => {
        const y = 42 + i * 39;
        svg += S.t(16, y + 5, 'Study ' + ['A', 'B', 'C'][i]) +
          ciz(S, x(v - .1), y, x(v + .1), y, 'basic', 2.5) +
          cubuk(S, x(v) - 5, y - 5, 10, 10, 'basic');
      });
      const m = x(pooled), y = 169, yariGenislik = (x(.1)-x(0))/Math.sqrt(tahmin.length);
      return svg + ciz(S, 15, 143, S.w - 15, 143, 'line') + S.t(16, y + 5, 'Pooled estimate') +
        S.cizgi([ [m-yariGenislik,y], [m,y-7], [m+yariGenislik,y], [m,y+7], [m-yariGenislik,y] ], { renk: 'clin', dolgu: 'clin' }) +
        S.ok([ [x(0), 201], [x(1), 201] ]) + S.t((x(0) + x(1)) / 2, 230, 'Effect size', orta);
    }, metin: () => 'The squares show the estimates of the independent studies and the horizontal lines show uncertainty. In this equally weighted schematic, the pooled estimate lies at the centre of the diamond. [[K6 s. 456]]',
  });

  VIZ.fk29_veri = el => sahne(el, 'Ratio and ordinal scales', {
    secenek: sec('Scale', ['Weight', 'Pain score']),
    ciz(S, t, p) {
      if (p.kip === 'Weight') {
        const step = S.dar ? 63 : 82;
        return [1,3].map((count,row) => {
          const y=77+row*96, left=S.w/2-step;
          let drawing=S.t(20,y+3,count*40+' kg',{c:'b'});
          for(let j=0;j<count;j++) {
            const x=left+j*step;
            drawing+=S.daire(x,y-20,10,{renk:'basic',dolgu:'paper',w:5})+
              S.cizgi([ [x-15,y-13],[x+15,y-13],[x+24,y+20],[x-24,y+20],[x-15,y-13] ],{renk:'basic',dolgu:'basic-soft'})+
              ciz(S,x-19,y+14,x+19,y+14,'basic');
          }
          return drawing+ciz(S,left-30,y+24,left+(count-1)*step+30,y+24,'muted');
        }).join('');
      }
      let svg = '';
      for (let i = 0; i <= 5; i++) {
        const x = 27 + i * (S.w - 54) / 5, y = 105, renk = i === 2 || i === 4 ? 'clin' : 'muted';
        svg += S.daire(x, y, 18, { renk, dolgu: 'paper' }) + nokta(S,x-6,y-5,1.5,renk) + nokta(S,x+6,y-5,1.5,renk) +
          S.cizgi(ornekle(-1, 1, u => [x + 9*u, y+5+(1-u*u)*(5-2*i)], 16), { renk }) + S.t(x, 146, String(i), orta);
      }
      const pos = i => 27 + i * (S.w - 54) / 5;
      return svg + S.ok([ [pos(4), 166], [pos(2), 166] ], { renk: 'clin' }) + S.t(S.w/2, 212, 'Down two ranks', orta);
    }, metin: p => p.kip === 'Weight' ? '120 kg is three times 40 kg. Each segment represents the same mass. [[K6 s. 457]]' :
      'The score falls from 4 to 2. A change in rank does not mean that pain intensity has halved. [[K6 s. 457–458]]',
  });

  const bicimler = {
    'Symmetrical': x => can(x),
    'Right-skewed': x => can((x + 1.4) / (x < -1.4 ? .53 : 1.75)),
    'Left-skewed': x => can((x - 1.4) / (x > 1.4 ? .53 : 1.75)),
    'Bimodal': x => can((x+1.45)/.66) + .86*can((x-1.5)/.78),
    'Multimodal': x => .8*can((x+2.1)/.48) + can(x/.53) + .68*can((x-2.2)/.52),
  };
  function alan(S, X, Y, a, b, fn, renk) {
    return S.cizgi([ [X(a), Y(0)], ...ornekle(a,b,x => [X(x),Y(fn(x))]), [X(b),Y(0)] ],
      { dolgu: renk, renk, w: 1 });
  }
  VIZ.fk29_dagilim = el => grafik(el, 'Frequency and the shape of the distribution', {
    secenek: sec('Distribution', Object.keys(bicimler)), x: degerEkseni, y: siklikEkseni,
    ek(S,p,X,Y) {
      const fn = bicimler[p.kip];
      let bins='';
      for(let k=0;k<28;k++) {
        const lo=-4+8*k/28, hi=lo+8/28, h=fn((lo+hi)/2);
        bins+=cubuk(S,X(lo)+1,Y(h),X(hi)-X(lo)-2,Y(0)-Y(h),'basic-soft');
      }
      return bins + S.cizgi(ornekle(-4,4,x => [X(x),Y(fn(x))]), { renk: 'basic', w: 3 });
    }, okuma: p => ({
      'Symmetrical': 'The frequencies on either side of the centre mirror each other.',
      'Right-skewed': 'The peak is on the left and the long tail points towards high values.',
      'Left-skewed': 'The peak is on the right and the long tail points towards low values.',
      'Bimodal': 'Frequency rises around two separate values.',
      'Multimodal': 'More than two local peaks are seen along the curve.',
    })[p.kip] + ' [[K6 s. 459]]',
  });

  VIZ.fk29_kutu = el => sahne(el, 'Ordered measurements and five positions', {
    secenek: sec('Highlighted section', ['Middle half', 'Lower quartile', 'Upper quartile', 'Range']),
    ciz(S,t,p) {
      const x = v => 26 + v*(S.w-52);
      const veri = [0,.10,.15,.20,.23,.27,.34,.38,.43,.46,.49,.52,.55,.59,.63,.65,.69,.75,.8,.89,1];
      const q = [veri[0],veri[5],veri[10],veri[15],veri[20]];
      const sinir = {'Middle half':[1,3], 'Lower quartile':[0,1], 'Upper quartile':[3,4], 'Range':[0,4]}[p.kip];
      const a = q[sinir[0]], b = q[sinir[1]];
      let svg = S.t(22,30,'Ordered measurements') + ciz(S,x(0),65,x(1),65,'line');
      veri.forEach(v => { svg += nokta(S,x(v),65,3.4,v>=a && v<=b ? 'clin' : 'muted'); });
      q.forEach(v => { svg += ciz(S,x(v),76,x(v),132,'line',1.5,true); });
      svg+=S.t(x(q[2]),101,'Median',orta);
      return svg + ciz(S,x(0),141,x(1),141) + cubuk(S,x(q[1]),121,x(q[3])-x(q[1]),40,'basic-soft') +
        ciz(S,x(q[1]),121,x(q[1]),161,'basic') + ciz(S,x(q[3]),121,x(q[3]),161,'basic') +
        ciz(S,x(q[2]),121,x(q[2]),161,'ink',3) +
        [0,1].map(v => ciz(S,x(v),129,x(v),153)).join('') + ciz(S,x(a),185,x(b),185,'clin',4) + [a,b].map(v=>ciz(S,x(v),179,x(v),191,'clin',2)).join('') +
        S.t(S.w/2,222,p.kip === 'Middle half' ? 'Interquartile range' : p.kip,orta);
    }, metin: p => ({
      'Middle half':'The box spans the lower to the upper quartile. The inner line is the median.',
      'Lower quartile':'The highlighted section extends from the smallest value to the lower quartile.',
      'Upper quartile':'The highlighted section extends from the upper quartile to the largest value.',
      'Range':'In this display, the ends of the whiskers are the smallest and largest measurements.',
    })[p.kip] + ' [[K6 s. 458–459]]',
  });

  VIZ.fk29_normal = el => grafik(el, 'Central area of the IQ distribution', {
    secenek: sec('Distance from the mean', ['±1 SD','±1.96 SD','±2 SD','±3 SD']),
    x: { min:-3.6,max:3.6,ad:'IQ · distance from the mean (SD)',adimlar:[-3,-2,-1,0,1,2,3] }, y: siklikEkseni,
    ek(S,p,X,Y) {
      const [z, yuzde] = normalAlan(p.kip);
      return alan(S,X,Y,-3.6,3.6,can,'clin-soft') + alan(S,X,Y,-z,z,can,'basic-soft') +
        ciz(S,X(0),Y(.54),X(0),Y(1),'muted',1.5,true) + S.cizgi(ornekle(-3.6,3.6,x => [X(x),Y(can(x))]),{renk:'basic',w:3}) +
        [-z,z].map(v => ciz(S,X(v),Y(0),X(v),Y(can(v)),'clin',2)).join('') + S.t(X(0),Y(.45),yuzde + '\x25',orta);
    }, okuma: p => 'Between the chosen limits lie approximately ' + normalAlan(p.kip)[1] + '% of observations. [[K6 s. 460–461]]',
  });
  function normalAlan(kip) {
    return {'±1 SD':[1,'68'], '±1.96 SD':[1.96,'95'], '±2 SD':[2,'95'], '±3 SD':[3,'99.7']}[kip];
  }

  VIZ.fk29_karar = el => grafik(el, 'Decision threshold and the two error areas', {
    secenek: sec('Threshold for rejecting H₀',['Medium','Lower','Higher']),
    x: {min:-4,max:6,ad:'Test statistic →'}, y:{min:0,max:1.32,ad:'Relative frequency'},
    ek(S,p,X,Y) {
      const esik = {'Medium':1,'Lower':.4,'Higher':1.6}[p.kip];
      const alternatif = x => can(x-2);
      return alan(S,X,Y,esik,6,can,'clin-soft') + alan(S,X,Y,-4,esik,alternatif,'basic-soft') +
        S.cizgi(ornekle(-4,6,x => [X(x),Y(can(x))]),{renk:'clin',w:3}) +
        S.cizgi(ornekle(-4,6,x => [X(x),Y(alternatif(x))]),{renk:'basic',w:3,kesik:true}) +
        S.t(X(0),Y(1.06),'H₀',orta) + S.t(X(2),Y(1.06),'H₁',orta) +
        ciz(S,X(esik),Y(0),X(esik),Y(1.18),'muted',1.5) + S.t(X(esik),Y(1.21),'Threshold',orta) +
        S.t(X(esik)-7,Y(.044),'β',sag) + S.t(X(esik)+7,Y(.044),'α') +
        S.ok([ [X(esik)-5,Y(1.16)],[X(-3.4),Y(1.16)] ],{renk:'basic'}) +
        S.ok([ [X(esik)+5,Y(1.16)],[X(5.4),Y(1.16)] ],{renk:'clin'});
    }, okuma: p => (p.kip === 'Lower' ? 'When the threshold shifts to the left, the false-positive area (α) grows and the false-negative area (β) shrinks.' :
      p.kip === 'Higher' ? 'When the threshold shifts to the right, α shrinks and β grows.' : 'To the right of the threshold, the area under H₀ is α; to the left, the area under H₁ is β.') + ' [[K6 s. 463–465]]',
  });

  VIZ.fk29_guc = el => sahne(el, 'Target difference and total sample size', {
    param: [{id:'gun',ad:'Target time',min:90,max:98,adim:8,deger:90,birim:'days'}],
    ciz(S,t,p) {
      const target=p.gun, total=target===90 ? 98 : 2474;
      const left=32, right=S.w-32, pos=d=>left+(right-left)*(d-90)/10;
      let svg=S.t(left,26,'Time to the same fall in BMI') +
        ciz(S,left,68,right,68,'line',4)+ciz(S,pos(target),68,right,68,'clin',6) +
        nokta(S,pos(target),68,6,'clin')+nokta(S,right,68,6,'ink') +
        S.t(left,98,'90 days') + S.t(right,98,'100 days',sag);
      const width=right-left, arm=total/2/2474*width;
      svg+=S.t(left,136,'Total sample size required')+S.t(right,136,tr(total),{a:'end',c:'b'})+
        cubuk(S,left,151,width,25,'line') + cubuk(S,left,151,arm,25,'basic') +
        cubuk(S,left+arm,151,arm,25,'clin') + S.t(left,210,'Two equal arms') + S.t(right,210,'End of scale · 2,474',sag);
      return svg;
    }, metin: p => (p.gun===90 ? 'For a 10-day difference, a total of 98 people are needed across the two arms (49 per arm).' :
      'The calculated total sample size to detect a 2-day difference is 2474 people.') + ' [[K6 s. 470–471]]',
  });

  const inhaler = kip => kip === 'Clear separation' ? [ [100,20],[2,20] ] : [ [10,20],[5,30] ];
  VIZ.fk29_inhaler = el => grafik(el, 'Distribution of the change in PEFR', {
    secenek: sec('Trial result',['Clear separation','Overlap']),
    x:{min:-90,max:175,ad:'Change in PEFR',adimlar:[0,50,100,150]}, y:{min:0,max:.027,ad:'Probability density'},
    ek(S,p,X,Y) {
      const groups=inhaler(p.kip);
      const overlap=x=>Math.min(...groups.map(([m,ss])=>yogunluk(x,m,ss)));
      const shade=alan(S,X,Y,-90,175,overlap,'basic-soft');
      const curves=groups.map(([m,ss],i)=>S.cizgi(ornekle(-90,175,x=>[X(x),Y(yogunluk(x,m,ss))]),{renk:i?'clin':'basic',kesik:!!i,w:3})).join('');
      return shade + curves + groups.map(([m,ss],i) => {
        const renk = i ? 'clin' : 'basic', y = yogunluk(m,m,ss);
        return ciz(S,X(m),Y(0),X(m),Y(y),renk,1,true) +
          S.t(X(m)+(p.kip==='Overlap' && i ? -28 : 0),Y(y)-10,i ? 'Placebo' : 'Drug',{a:'middle',renk,c:'b'});
      }).join('');
    }, okuma: p => (p.kip === 'Overlap' ? 'Drug 10 ± 20, placebo 5 ± 30 (mean ± SD). The wider placebo curve overlaps the drug group (p = 0.16).' :
      'Drug 100 ± 20, placebo 2 ± 20 (mean ± SD). The curves have the same width and their centres are separate (p &lt; 0.0001).') + ' [[K6 s. 466–467]]',
  });

  VIZ.fk29_sprey = el => sahne(el, 'Two groups on the same risk axis', {
    secenek: sec('Sample',['20 000 seals','100 seals']),
    ciz(S,t,p) {
      const buyuk = p.kip === '20 000 seals', n = buyuk ? 10000 : 50;
      const sayilar = buyuk ? [680,600] : [4,2], x = v => 29 + v*(S.w-65)/8;
      let svg = '';
      const risk = sayilar.map(v => 100*v/n);
      sayilar.forEach((v,i) => {
        const y = 59+i*70, renk = i ? 'clin' : 'basic';
        svg += S.t(22,y-18,(i ? 'Spray' : 'Placebo')+' · '+tr(v)+' / '+tr(n)) +
          cubuk(S,x(0),y-5,x(8)-x(0),10,'line') + cubuk(S,x(0),y-5,x(risk[i])-x(0),10,renk) + nokta(S,x(risk[i]),y,6,renk) +
          ciz(S,x(risk[i]),y+8,x(risk[i]),171,renk,1,true);
      });
      svg += ciz(S,x(risk[1]),171,x(risk[0]),171,'ink',3);
      return svg + ciz(S,x(0),194,x(8),194,'muted') +
        [0,2,4,6,8].map(v => ciz(S,x(v),191,x(v),198) + S.t(x(v),216,v+'\x25',orta)).join('') +
        S.t(S.w/2,234,'Risk difference · '+tr(risk[0]-risk[1])+' percentage points',orta);
    }, metin: p => (p.kip === '20 000 seals' ? 'The risk of attack is 6.8% with placebo and 6.0% with spray (p = 0.02).' :
      'The risk of attack is 8% with placebo and 4% with spray. In the small sample, p = 0.4.') + ' [[K6 s. 468–469]]',
  });

  // Şematik koordinatlar: kalıntıyı yaş eksenine dikleştirerek r = 0,6 elde et.
  const yas = Array.from({length:400},(_,i) => (i-199.5)/117);
  const sum = a => a.reduce((s,v) => s+v,0);
  let tohum = 29;
  const gurultu = yas.map(() => {
    tohum = (Math.imul(tohum, 1664525) + 1013904223) >>> 0;
    const u = (tohum + 1) / 4294967297;
    tohum = (Math.imul(tohum, 1664525) + 1013904223) >>> 0;
    return Math.sqrt(-2*Math.log(u))*Math.cos(2*Math.PI*tohum/4294967296);
  });
  const ort = sum(gurultu)/yas.length, xx = sum(yas.map(x => x*x));
  const egim = sum(yas.map((x,i) => x*(gurultu[i]-ort)))/xx;
  const kalan = gurultu.map((v,i) => v-ort-egim*yas[i]);
  const olcek = Math.sqrt(xx/sum(kalan.map(v => v*v)));
  VIZ.fk29_kulak = el => grafik(el, 'Height-adjusted ear length and age', {
    secenek: sec('Display',['Points and line','Points only']),
    x:{min:-1.9,max:1.9,ad:'Age →'}, y:{min:-4,max:4,ad:'Adjusted ear length'},
    ek(S,p,X,Y) {
      const bulut = yas.map((x,i) => nokta(S,X(x),Y(.6*x+.8*kalan[i]*olcek),2.1,'basic')).join('');
      return bulut + (p.kip==='Points only' ? '' : ciz(S,X(-1.7),Y(-1.02),X(1.7),Y(1.02),'clin',3)) +
        S.t(X(-1.7),Y(3.5),'r = 0.6',{c:'b'});
    }, okuma: () => 'Height-adjusted ear length tends to increase with age. The study reported r = 0.6. [[K6 s. 469–470]]',
  });

  const olculer = {
    'Sensitivity':[30,5,'Patients who pulled out their tube','Delirium present'],
    'Specificity':[45,20,'Patients who did not pull out their tube','No delirium'],
    'PPV':[30,20,'Delirium present','Pulled out the tube'],
    'NPV':[45,5,'No delirium','Did not pull out the tube'],
  };
  VIZ.fk29_tup = el => sahne(el,'Numerator and denominator among one hundred patients', {
    secenek: sec('Measure',Object.keys(olculer)),
    ciz(S,t,p) {
      const [a,b,grup]=olculer[p.kip];
      // Sabit dört hücre. Sadece seçilen pay ve paydanın vurgusu değişir.
      const cells=[30,20,5,45], highlight={'Sensitivity':[0,2],'Specificity':[3,1],'PPV':[0,1],'NPV':[3,2]}[p.kip];
      const step=Math.min(13,(S.w-120)/21), start=S.w*.28, col=(S.w-start)/2;
      let svg=S.t(start+col*.5,27,'Removed',orta)+S.t(start+col*1.5,27,'Did not remove',orta)+
        S.t(14,70,['Delirium','var'])+S.t(14,151,['Delirium','absent'])+
        ciz(S,14,113,S.w-16,113,'line')+ciz(S,start+col,36,start+col,190,'line');
      cells.forEach((count,k)=>{
        const left=start+col*((k%2)+.5)-4.5*step, top=k<2?52:132;
        const ink=k===highlight[0]?'clin':k===highlight[1]?'basic':'line';
        for(let i=0;i<count;i++) svg+=S.daire(left+(i%10)*step,top+Math.floor(i/10)*12,step*.32,{renk:ink,dolgu:k===highlight[0]?ink:'paper',w:1.6});
      });
      return svg+S.t(S.w/2,222,grup+' · '+a+' / '+(a+b)+' ≈ '+tr(100*a/(a+b))+'\x25',orta);
    }, metin: p => 'The filled dots show the numerator. Adding the coloured rings to them gives the denominator. Each marker is one patient. [[K6 s. 471–472]]',
  });
})();
