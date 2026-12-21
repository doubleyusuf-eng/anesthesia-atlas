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
    hareket:true, sure:11, secenek:sec('Error type',['Random','Systematic']),
    vb:[600,268], vbDar:[360,472],
    ciz(S,t,p) {
      const cx=S.dar?180:135, cy=132;
      const polar=(v,r)=>[cx+r*Math.sin(v*.44),cy-r*Math.cos(v*.44)];
      const values=[-1,2,-2,1,-1,0,2,-1,0,1,-1,0].map(v=>p.kip==='Random'?v:1.5);
      const u=Math.min(11,2+t), i=Math.floor(u), f=Math.min(1,(u-i)*3);
      const v=S.lerp(values[i],values[Math.min(11,i+1)],f*f*(3-2*f));
      let svg=S.daire(cx,cy,115,{renk:'muted',dolgu:'line',w:2})+
        S.daire(cx,cy,107,{renk:'ink',dolgu:'paper'})+
        S.cizgi(ornekle(-2.6,2.6,k=>polar(k,94)),{renk:'basic',w:4});
      for(let j=-10;j<=10;j++) svg+=S.cizgi([polar(j/4,91),polar(j/4,j%2?83:75)],{renk:j?'muted':'clin',w:j?1.5:4});
      const needle=[polar(v-3.57,5),polar(v,88),polar(v+3.57,5),polar(v,-25)];
      svg+=S.cizgi([...needle,needle[0]],{renk:'clin',dolgu:'clin'})+
        nokta(S,cx,cy,10,'ink')+nokta(S,cx,cy,5,'paper')+
        S.t(cx,192,'Measurement',orta)+S.t(cx-78,124,'−',orta)+S.t(cx+78,124,'+',orta);
      const left=S.dar?26:295, right=S.w-24, top=S.dar?291:56;
      const x=k=>(left+right)/2+k*(right-left)/5, y=k=>top+13*k;
      svg+=S.t(left,top-27,'Repeats ↓')+S.t(x(0),top-27,'Reference',orta)+
        ciz(S,x(0),top-18,x(0),y(11)+10,'muted',2,true);
      const means=[];
      let total=0;
      values.forEach((a,k)=>{
        if(k>i)return;
        total+=a;
        means.push([x(total/(k+1)),y(k)]);
        svg+=ciz(S,left,y(k),right,y(k),'line',1)+
          ciz(S,x(0),y(k),x(a),y(k),'basic',2)+nokta(S,x(a),y(k),4,'basic');
      });
      return svg+S.cizgi(means,{renk:'accent',w:3})+
        S.daire(...means[i],6,{renk:'accent',dolgu:'paper',w:3})+
        (i<11?nokta(S,x(v),y(i+1),5,'clin'):'');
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
      if (atama) svg += S.t(son, 50, 'Intervention', sag) + S.t(son, 194, 'Control', sag);
      return svg;
    }, metin: p => tasarimlar[p.kip],
  });

  VIZ.fk29_olum = el => sahne(el,'Deaths and reference population',{
    secenek:sec('Observed deaths',['Fewer','Equal','More']),
    ciz(S,t,p){
      const ratio={'Fewer':.5,'Equal':1,'More':1.5}[p.kip];
      const step=(S.w-48)/18, x=i=>24+step*i;
      let svg='';
      [1,ratio].forEach((a,k)=>{
        const y=53+k*83, renk=k?'clin':'basic';
        svg+=S.t(24,y-22,k?'Observed':'Expected',{c:'b'});
        for(let j=0;j<18;j++)svg+=S.kutu(x(j)+2,y,step-4,34,{r:3,renk:j<12*a?renk:'line',dolgu:j<12*a?renk:'paper'});
      });
      return svg+ciz(S,x(12),36,x(12),185,'ink',2,true)+
        S.t(S.w*.25,216,'SMR  '+tr(ratio),orta)+S.t(S.w*.73,216,'HSMR  '+tr(100*ratio),orta);
    }, metin:p=>('The observed number of deaths '+({'Fewer':'is below the expected number.','Equal':'equals the expected number.','More':'exceeds the expected number.'})[p.kip]+' In hospitals the same ratio is multiplied by 100. [[K6 s. 455–456]]'),
  });

  VIZ.fk29_kanit = el => sahne(el, 'Independent estimates and the combined effect', {
    secenek: sec('Study results', ['Close together', 'More scattered', 'Study C shifts to the right']),
    ciz(S, t, p) {
      const x=v=>100+(S.w-116)*v;
      const data=p.kip==='Close together'?[.4,.5,.6]:p.kip==='More scattered'?[.22,.5,.78]:[.4,.5,.78];
      const m=sum(data)/data.length;
      let svg='';
      [...data,m].forEach((v,k)=>{
        const y=44+46*k, r=k===3?'clin':'basic', sd=k===3 ? .085/Math.sqrt(3) : .085;
        const curve=a=>y-32*can((a-v)/sd);
        svg+=S.t(12,y-4,k===3?'Pooled':'Study '+'ABC'[k])+
          alan(S,x,h=>y-h,0,1,a=>y-curve(a),r+'-soft')+
          S.cizgi(ornekle(0,1,a=>[x(a),curve(a)]),{renk:r,w:2})+
          ciz(S,x(v),y,x(v),y-32,r,2)+nokta(S,x(v),y-32,4,r);
      });
      return svg+ciz(S,x(m),9,x(m),191,'ink',1.5,true)+
        S.ok([ [x(0),198],[x(1),198] ])+S.t(x(.5),225,'Effect size',orta);
    }, metin: () => 'Each peak shows one estimate. The dashed line marks the pooled estimate in an equally weighted scheme. [[K6 s. 456]]',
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
    secenek: sec('Distribution', ['Right-skewed','Left-skewed','Symmetrical','Bimodal','Multimodal']), x: degerEkseni, y: siklikEkseni,
    ek(S,p,X,Y) {
      const fn = bicimler[p.kip];
      const peaks=ornekle(-4,4,x=>x,400).filter(x=>fn(x)>fn(x-.02)&&fn(x)>=fn(x+.02));
      const skew=p.kip.includes('skewed'), side=p.kip==='Right-skewed'?1:-1;
      let svg='';
      for(let k=0;k<32;k++){
        const a=-4+k/4,b=a+.25,h=fn(a+.125);
        const tail=skew&&side*(a+b)>=0;
        svg+=S.kutu(X(a)+.5,Y(h),X(b)-X(a)-1,Y(0)-Y(h),{r:0,renk:'paper',dolgu:tail?'clin':'basic-soft',w:1});
      }
      if(skew)svg+=S.ok([ [X(.65*side),Y(.65)],[X(3.5*side),Y(.65)] ],{renk:'clin'})+
        S.t(X(2*side),Y(.72),'Long tail',orta);
      return svg+S.cizgi(ornekle(-4,4,x=>[X(x),Y(fn(x))]),{renk:'basic',w:3})+
        peaks.map(x=>ciz(S,X(x),Y(fn(x)),X(x),Y(0),'muted',1.5,true)+nokta(S,X(x),Y(fn(x)),5,'basic')).join('');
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
      let svg='';
      q.forEach((v,i)=>{
        const label=['Minimum','Lower quartile','Median','Upper quartile','Maximum'][i];
        svg+=S.t(x(i/4),i%2?49:24,label,{a:i===0?'start':i===4?'end':'middle'})+
          ciz(S,x(i/4),i%2?55:31,x(i/4),70,'muted',1,true);
        if(!i)return;
        const l=x(q[i-1]),r=x(v),u=x(.25*(i-1)),w=x(i*.25);
        const ink=q[i-1]>=a&&v<=b?'clin':'basic';
        svg+='<g opacity=".18">'+S.cizgi([ [u,90],[w,90],[r,135],[l,135],[u,90] ],{renk:ink,dolgu:ink})+'</g>'+
          cubuk(S,u+2,71,w-u-4,17,ink);
      });
      svg+=ciz(S,x(0),156,x(1),156,'ink',2)+
        S.kutu(x(q[1]),135,x(q[3])-x(q[1]),42,{r:0,renk:'basic',dolgu:'basic-soft',w:2})+
        ciz(S,x(q[2]),135,x(q[2]),177,'ink',3);
      veri.forEach(v=>{svg+=nokta(S,x(v),156,3.5,v>=a&&v<=b?'clin':'muted');});
      return svg+[0,1].map(v=>ciz(S,x(v),143,x(v),169,'ink',2)).join('')+
        ciz(S,x(a),196,x(b),196,'clin',4)+S.t(S.w/2,228,p.kip==='Middle half'?'Interquartile range':p.kip,orta);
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
      let svg=alan(S,X,Y,-3.6,3.6,can,'clin-soft');
      for(let i=-3;i<3;i++){
        const a=Math.max(i,-z),b=Math.min(i+1,z);
        if(b>a)svg+=alan(S,X,Y,a,b,can,Math.abs(i+.5)<1?'basic-soft':'accent-soft');
        svg+=ciz(S,X(i),Y(0),X(i),Y(can(i)),'muted',1,true);
      }
      return svg+S.cizgi(ornekle(-3.6,3.6,x=>[X(x),Y(can(x))]),{renk:'basic',w:3})+
        [-z,z].map(x=>ciz(S,X(x),Y(0),X(x),Y(1.04),'clin',1.7)+nokta(S,X(x),Y(can(x)),4,'clin')).join('')+
        ciz(S,X(-z),Y(1.04),X(z),Y(1.04),'clin',2)+S.t(X(0),Y(1.075),yuzde+'\x25',orta)+
        S.t(X(z===3?-2.2:-2.65),Y(.84),'−'+String(z),orta)+S.t(X(z===3?2.2:2.65),Y(.84),'+'+String(z),orta);
    }, okuma: p => 'Percentage of observations in the selected range: about ' + normalAlan(p.kip)[1] + '. [[K6 s. 460–461]]',
  });
  function normalAlan(kip) {
    return {'±1 SD':[1,'68'], '±1.96 SD':[1.96,'95'], '±2 SD':[2,'95.4'], '±3 SD':[3,'99.7']}[kip];
  }

  VIZ.fk29_karar = el => sahne(el,'The same decision boundary for both hypotheses',{
    vb:[600,328],vbDar:[360,330],
    secenek:sec('Threshold for rejecting H₀',['Medium','Lower','Higher']),
    ciz(S,t,p){
      const e={'Medium':1,'Lower':.4,'Higher':1.6}[p.kip];
      const X=x=>18+(x+4)*(S.w-36)/10;
      let svg=S.t(18,26,'H₀ not rejected')+S.t(S.w-18,26,'H₀ rejected',sag);
      [0,2].forEach((m,k)=>{
        const Y=h=>145+126*k-94*h, fn=x=>can(x-m), r=k?'basic':'clin';
        const a=k?-4:e,b=k?e:6;
        svg+=alan(S,X,Y,-4,6,fn,r+'-soft')+alan(S,X,Y,a,b,fn,r)+
          S.cizgi(ornekle(-4,6,x=>[X(x),Y(fn(x))]),{renk:r,w:2.5})+
          ciz(S,X(-4),Y(0),X(6),Y(0))+S.t(X(k?5.4:-3.4),Y(.8),k?'H₁':'H₀',orta);
        const d=k?-1:1;
        svg+=S.t(X(e+d*1.9),Y(.74),k?'β':'α',orta)+
          S.ok([ [X(e+d*1.9),Y(.64)],[X(e+d*.18),Y(fn(e+d*.18)*.6)] ],{renk:'ink'});
      });
      return svg+ciz(S,X(e),33,X(e),282,'ink',2,true)+S.t(S.w/2,313,'Test statistic →',orta);
    }, metin: p => (p.kip === 'Lower' ? 'When the threshold shifts to the left, the false-positive area (α) grows and the false-negative area (β) shrinks.' :
      p.kip === 'Higher' ? 'When the threshold shifts to the right, α shrinks and β grows.' : 'To the right of the threshold, the area under H₀ is α; to the left, the area under H₁ is β.') + ' [[K6 s. 463–465]]',
  });

  VIZ.fk29_guc = el => sahne(el, 'Target difference and total sample size', {
    vb:[600,340],vbDar:[360,340],param: [{id:'gun',ad:'Target time',min:90,max:98,adim:8,deger:90,birim:'days'}],
    ciz(S,t,p) {
      const total=p.gun===90?98:2474, step=(S.w-44)/50;
      let svg=S.t(22,26,'BMI −5 points',{c:'b'})+S.t(S.w-22,26,(100-p.gun)+' days\' difference',sag);
      const pos=d=>26+(S.w-52)*(d-90)/10;
      svg+=ciz(S,pos(90),54,pos(100),54,'line',6)+ciz(S,pos(p.gun),54,pos(100),54,'clin',6);
      for(const d of [90,98,100])svg+=nokta(S,pos(d),54,5,d===p.gun?'clin':'ink')+
        S.t(pos(d),81,String(d),orta);
      // İki matriste her küçük çizgi tek bir katılımcıdır.
      for(const [k,n] of [98,2474].entries()){
        const active=n===total, y=136;
        let path='';
        for(let j=0;j<n;j++){
          const x=22+(k*25+j%25)*step, top=y+Math.floor(j/25)*1.62;
          path+='M'+x+' '+top+'h'+(step-1)+'v1.22H'+x+'Z';
        }
        svg+=S.t(22+(k*25+12.5)*step,119,(k?'98':'90')+' days · '+tr(n),{...orta,renk:active?'clin':'muted'})+
          '<path fill="'+S.renk(active?'clin':'muted')+'" opacity="'+(active?1:.48)+'" d="'+path+'"/>';
      }
      return svg+ciz(S,S.w/2,100,S.w/2,301,'line')+S.t(S.w/2,325,'Required number of participants',orta);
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
      const colors=['basic','clin'];
      let svg=groups.map(([m,ss],i)=>alan(S,X,Y,-90,175,x=>yogunluk(x,m,ss),colors[i]+'-soft')).join('');
      svg+=alan(S,X,Y,-90,175,overlap,'accent-soft');
      groups.forEach(([m,ss],i)=>{
        const r=colors[i], h=.026-i*.0034;
        svg+=S.cizgi(ornekle(-90,175,x=>[X(x),Y(yogunluk(x,m,ss))]),{renk:r,kesik:!!i,w:3})+
          ciz(S,X(m),Y(0),X(m),Y(h),r,1,true)+
          ciz(S,X(m-ss),Y(h),X(m+ss),Y(h),r,3)+nokta(S,X(m),Y(h),5,r)+
          S.t(i?X(m+ss)+8:X(m-ss)-8,Y(h)+5,(i?'Placebo ':'Drug ')+m,{renk:r,c:'b',a:i?'start':'end'});
      });
      return svg;
    }, okuma: p => (p.kip === 'Overlap' ? 'Drug 10 ± 20, placebo 5 ± 30 (mean ± SD). The wider placebo curve overlaps the drug group (p = 0.16).' :
      'Drug 100 ± 20, placebo 2 ± 20 (mean ± SD). The curves have the same width and their centres are separate (p &lt; 0.0001).') + ' [[K6 s. 466–467]]',
  });

  VIZ.fk29_sprey = el => sahne(el, 'Two groups on the same risk axis', {
    secenek: sec('Sample',['20 000 seals','100 seals']),
    ciz(S,t,p) {
      const large=p.kip==='20 000 seals', n=large?10000:50;
      const counts=large?[680,600]:[4,2];
      let svg='';
      counts.forEach((a,k)=>{
        const x=S.w*(.25+.5*k),y=106,r=k?'clin':'basic',risk=a/n;
        const angle=2*Math.PI*risk;
        const arc=`M${x} ${y-52} A52 52 0 0 1 ${x+52*Math.sin(angle)} ${y-52*Math.cos(angle)}`;
        svg+=S.t(x,24,k?'Spray':'Placebo',orta)+
          S.daire(x,y,52,{renk:'line',dolgu:'paper',w:18})+
          '<path d="'+arc+'" fill="none" stroke="'+S.renk(r)+'" stroke-width="18" stroke-linecap="butt"/>'+
          S.t(x,y+6,tr(100*risk)+'\x25',orta)+S.t(x,194,tr(a)+' / '+tr(n),orta);
      });
      return svg+S.t(S.w/2,228,'Risk difference · '+tr(100*(counts[0]-counts[1])/n)+' percentage points',orta);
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
    secenek:sec('Display',['Linear fit','Means','Points only']),
    x:{min:-1.9,max:2.35,ad:'Age →'},y:{min:-4,max:5,ad:'Adjusted ear length'},
    ek(S,p,X,Y){
      const xs=Array(20).fill(0),ys=Array(20).fill(0);
      let svg='<g opacity=".6">';
      yas.forEach((x,i)=>{
        const y=.6*x+.8*kalan[i]*olcek;
        xs[Math.floor((x+1.8)/.18)]++;
        ys[Math.floor((y+4)/.4)]++;
        svg+=nokta(S,X(x),Y(y),2.4,'basic');
      });
      svg+='</g>';
      for(let i=0;i<20;i++){
        const a=-1.8+i*.18,b=-4+i*.4;
        if(xs[i])svg+=cubuk(S,X(a),Y(4+xs[i]/28),X(a+.18)-X(a)-1,Y(4)-Y(4+xs[i]/28),'basic');
        if(ys[i])svg+=cubuk(S,X(1.85),Y(b+.4),X(1.85+.44*ys[i]/Math.max(...ys))-X(1.85),Y(b)-Y(b+.4)-1,'basic');
      }
      if(p.kip==='Means')svg+=ciz(S,X(0),Y(-4),X(0),Y(4),'clin',2,true)+ciz(S,X(-1.8),Y(0),X(1.8),Y(0),'clin',2,true);
      if(p.kip==='Linear fit')svg+=ciz(S,X(-1.7),Y(-1.02),X(1.7),Y(1.02),'clin',3);
      return svg+S.t(X(-1.7),Y(3.18),'r = 0.6',{c:'b'});
    },okuma:p=>({'Linear fit':'The line shows the tendency of corrected ear length to increase with age.','Means':'The dashed lines cross at the means of age and corrected ear length.','Points only':'Each point represents one person.'})[p.kip]+' The study found r = 0.6. [[K6 s. 469–470]]',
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
