(function () {
  'use strict';
  const VIZ = window.VIZ;
  const middle = {a:'middle', c:'b k'};
  const end = {a:'end', c:'k'};
  const sizes = {vb:[620,270], vbDar:[360,270]};
  const choice = (ad, names) => ({id:'mode', ad, liste:names.map(d => ({d, ad:d}))});
  const axis = ad => ({ad, min:0, max:1});
  const ordinateLabel = (S,Y,label) => S.t(20,Y(.5),label,{a:'middle',r:-90,c:'k'});
  const dot = (S,x,y,color) => S.daire(x,y,5,{renk:'paper', dolgu:color});
  const line = (S,x,y,a,b,color='muted',dashed=false) =>
    S.cizgi([ [x,y],[a,b] ],{renk:color,kesik:dashed,w:1.5});
  function trace(X,Y,fn,start=0,stop=1) {
    return Array.from({length:81}, (_,i) => {
      const u = start + (stop-start)*i/80;
      return [X(u),Y(fn(u))];
    });
  }
  function area(S,X,Y,fn,color,start=0,stop=1) {
    return S.cizgi([ [X(start),Y(0)], ...trace(X,Y,fn,start,stop), [X(stop),Y(0)] ],
      {renk:'none',dolgu:color});
  }

  VIZ.a06c_alan = el => {
    const concentration = u => Math.exp(-5*u);
    const moment = u => 5*u*concentration(u);
    return SEKIL.grafik(el,{
      ...sizes,baslik:'Effect of time weighting on the area under the curve',
      x:axis('Time'),y:axis(''),secenek:choice('Vertical axis',['AUC','AUMC']),
      ek:(S,p,X,Y) => {
        const weighted = p.mode === 'AUMC';
        const fn = weighted ? moment : concentration;
        // Each ordinate has its own units and display scale.
        const ordinate = v => Y(weighted ? 2.3*v : .88*v);
        let svg = area(S,X,ordinate,fn,'basic-soft');
        svg += S.cizgi(trace(X,ordinate,fn),{renk:'basic',w:3});
        for (const [u,label] of [ [.09,'Early'],[.55,'Late'] ]) {
          const y=ordinate(fn(u));
          svg += line(S,X(u),Y(0),X(u),y,'clin',true) + dot(S,X(u),y,'clin');
          svg += S.t(X(u),Y(0)+19,label,middle);
        }
        return svg + ordinateLabel(S,Y,weighted?'Time × concentration':'Concentration')
          + S.t(X(.98),Y(.77),weighted?'MRT = AUMC / AUC':'Cl = dose / AUC',end);
      },
      okuma:p => p.mode === 'AUC'
        ? 'For the AUC, the height of the curve at each time point is the plasma concentration. [[K3 s. 65]]'
        : 'For the AUMC, multiply the same measurements by time. The contribution at the start is zero, and late measurements receive a larger time multiplier. [[K3 s. 65]]'
    });
  };

  VIZ.a06c_hacim = el => {
    const c = u => .75*Math.exp(-9*u) + .25*Math.exp(-1.2*u);
    const linearLog = c => .94 + .31*Math.log(c);
    return SEKIL.grafik(el,{
      ...sizes,baslik:'Reading the volume of distribution estimate from the curve',
      x:axis('Time'),y:axis(''),secenek:choice('Volume method',['Vextrap','Varea','Vss']),
      ek:(S,p,X,Y) => {
        if (p.mode === 'Vextrap') {
          const terminal = u => linearLog(.25) - .31*1.2*u;
          return S.cizgi(trace(X,Y,u=>linearLog(c(u))),{renk:'basic',w:3.4})
            + S.cizgi(trace(X,Y,terminal),{renk:'clin',kesik:true})
            + dot(S,X(0),Y(terminal(0)),'clin') + S.t(X(0)+8,Y(terminal(0))+25,'ln M',{c:'b k'})
            + ordinateLabel(S,Y,'ln C') + S.t(X(.97),Y(.7),'Vextrap = X / M',end);
        }
        const weighted = p.mode === 'Vss';
        const fn = weighted ? u => 8*u*c(u) : c;
        const label = weighted ? 't × C' : 'C';
        return area(S,X,Y,fn,'basic-soft') + S.cizgi(trace(X,Y,fn),{renk:'basic',w:3})
          + ordinateLabel(S,Y,label)
          + S.t(X(.96),Y(.81),weighted?'Vss = Cl × MRT':'Varea = Cl / β',end)
          + S.t(X(.43),Y(fn(.43)/2)+3,weighted?'AUMC':'AUC',middle);
      },
      okuma:p => ({
        'Vextrap':'Trace the dashed terminal line back to the left. The intercept is ln M. Divide the dose by M to obtain the volume. [[K3 s. 66–67]]',
        'Varea':'Find the clearance from the shaded AUC. In a two-compartment model, divide this clearance by the terminal rate constant β. [[K3 s. 67]]',
        Vss:'Dividing the time-weighted area by the AUC gives the MRT. The product of clearance and MRT is Vss. [[K3 s. 65–67]]'
      })[p.mode]
    });
  };

  VIZ.a06c_klirens = el => SEKIL.sahne(el,{
    ...sizes,baslik:'From the central volume to the equivalent volume cleared per minute',
    secenek:choice('Volume shown',['Clearance','Central volume']),
    ciz:(S,t,p) => {
      const clearance = p.mode === 'Clearance';
      const left=22, unit=(S.w-48)/16;
      let svg = S.t(left,26,clearance?'Equivalent volume cleared in one minute':'Central compartment volume',{c:'b'});
      const drugs = [
        {name:'Propofol',v:16,k:.12,volume:'16 L',rate:'0,12',cl:'≈ 2 L'},
        {name:'Remifentanil',v:5.1,k:.5,volume:'5,1 L',rate:'0,5',cl:'≈ 2,5 L'}
      ];
      drugs.forEach((d,i) => {
        const y=78+i*95;
        svg += S.t(left,y-12,d.name,{c:'b'}) + S.t(S.w-24,y-12,clearance?'V₁ ≈ '+d.volume:'',end);
        svg += S.kutu(left,y,unit*d.v,23,{r:2,renk:'basic',dolgu:'basic-soft'});
        if (clearance) svg += S.kutu(left,y,unit*d.v*d.k,23,{r:2,renk:'clin',dolgu:'clin'});
        svg += S.t(left,y+45,clearance?d.rate+' × '+d.volume+' '+d.cl:d.volume,{c:'b k',renk:clearance?'clin':'basic'});
      });
      return svg + line(S,left,235,left+unit*16,235)
        + S.t(left,255,'0',{c:'k'}) + S.t(left+unit*16,255,'16 L',end);
    },
    metin:p => p.mode === 'Clearance'
      ? 'The coloured portion is determined by V₁ × k₁₀. The two calculations give similar clearances: 16 × 0.12 for propofol and 5.1 × 0.5 for remifentanil. [[K3 s. 67]]'
      : 'The two bars are on the same litre scale. The central volume of propofol is about 16 L and that of remifentanil about 5.1 L. [[K3 s. 67]]'
  });

  VIZ.a06c_doyma = el => {
    const b=.46;
    const conc = u => u<=b ? 1-Math.exp(-2*u) : 1-Math.exp(-2*b)+2*Math.exp(-2*b)*(u-b);
    return SEKIL.sahne(el,{
      vb:[620,345],vbDar:[360,355],baslik:'Plasma level and enzyme occupancy during the infusion',
      secenek:choice('Infusion phase',['A · Start','B · Capacity exceeded']),hareket:true,sure:8,dongu:false,
      ciz:(S,t,p) => {
        const late=p.mode.startsWith('B');
        const u=late ? b+(1-b)*t/8 : t/8;
        const X=v=>30+(S.w-65)*v, Y=v=>182-136*v;
        let svg=S.t(X(0),22,'Plasma concentration',{c:'b'})
          + line(S,X(0),33,X(0),Y(0)) + line(S,X(0),Y(0),X(1),Y(0))
          + S.cizgi(trace(X,Y,conc),{renk:'muted',kesik:true,w:1.6})
          + S.cizgi(trace(X,Y,conc,0,Math.min(b,u)),{renk:'basic',w:3.5});
        if(u>b) svg+=S.cizgi(trace(X,Y,conc,b,u),{renk:'clin',w:3.5});
        svg+=line(S,X(b),Y(0),X(b),Y(conc(b)),'muted',true)
          + S.t(X(0),204,'A',middle) + S.t(X(b),204,'B',middle)
          + S.t(X(1),204,'Time',end) + dot(S,X(u),Y(conc(u)),u>=b?'clin':'basic')
          + S.t(X(0),244,u>=b?'Enzymes saturated':'Enzyme occupancy',{c:'b'});
        // Enzyme silhouettes share a concave binding pocket fitting the substrate.
        for(let i=0;i<5;i++) {
          const x=X((i+.5)/5), y=308;
          svg+='<g transform="translate('+x+' '+y+')"><path d="M-21 -9 Q-22 -20 -13 -20 C-8 -20 -10 -5 -2 -4 Q5 -1 8 -14 Q11 -24 19 -16 C28 -9 24 8 16 15 C9 23 -1 15 -9 17 Q-25 15 -21 -9Z" fill="'+S.renk('basic-soft')+'" stroke="'+S.renk('basic')+'" stroke-width="2"/></g>';
          if(u/b*5>i+.24) {
            // Repeated binding cycles continue at capacity after B.
            const phase=(t*.85+i*.31)%1;
            const approach=Math.min(1,phase/.32);
            svg+=S.daire(x-10*(1-approach),y-12-35*(1-approach),6,{renk:'clin',dolgu:'clin'});
          }
        }
        const free=Math.floor(Math.max(0,(u-b)/(1-b))*11);
        for(let i=0;i<free;i++) {
          const x=X(.07+.86*((i*.37+t*.034)%1));
          svg+=S.daire(x,265+9*Math.sin(i*2+t),4,{renk:'clin',dolgu:'clin'});
        }
        return svg;
      },
      metin:(p,t) => p.mode.startsWith('B') || t/8>=b
        ? 'After B the enzymes work at full capacity. Because the input rate exceeds elimination, free substrate accumulates and the plasma level rises linearly. [[K3 s. 68–69]]'
        : 'At A a constant-rate infusion begins. The enzymes are not yet saturated. As the plasma level rises, the slope gradually decreases. [[K3 s. 68–69]]'
    });
  };

  VIZ.a06c_log = el => SEKIL.sahne(el,{
    ...sizes,baslik:'Multiplication and division on a logarithmic scale',secenek:choice('Operation',['Multiplication','Division']),
    ciz:(S,t,p) => {
      const multiply=p.mode==='Multiplication', first=1.1139, result=multiply?3.5239:-1.2961;
      const X=z=>26+(S.w-52)*(z+1.6)/5.5;
      const y=140;
      let svg=S.t(20,24,'log₁₀ scale',{c:'b'})
        + line(S,X(-1.55),y,X(3.85),y)
        + S.ok([ [X(0),76],[X(first),76] ],{renk:'basic',w:3})
        + S.t((X(0)+X(first))/2,62,'log 13',middle)
        + S.ok([ [X(first),109],[X(result),109] ],{renk:'clin',w:3})
        + S.t((X(first)+X(result))/2,97,multiply?'+ log 257':'− log 257',middle);
      for (let i=-15;i<=38;i++) {
        const x=X(i/10);
        svg+=line(S,x,y,x,y+(i%10===0?10:4),'muted');
      }
      for (const [v,label] of [ [0,'0'],[first,'1,1139'],[result,multiply?'3,5239':'−1,2961'] ]) {
        svg+=line(S,X(v),v===0?76:109,X(v),y,'muted',true) + S.t(X(v),170,label,middle);
      }
      svg+=line(S,X(-1.55),190,X(3.85),190);
      for(const [v,label] of [ [0,'1'],[first,'13'],[result,multiply?'3341':'0,05057'] ]) {
        svg+=line(S,X(v),185,X(v),196,'clin') + S.t(X(v),215,label,middle);
      }
      return svg + S.t(S.w/2,252,multiply?'13 × 257 = 3341':'13 / 257 ≈ 0,05057',middle);
    },
    metin:p => p.mode==='Multiplication'
      ? 'The two lengths are added towards the right. The logarithm of the end point is 3.5239, and the corresponding product is 3341. [[K3 s. 69–70]]'
      : 'The second arrow goes to the left and crosses zero. The antilogarithm of −1.2961 is about 0.05057. [[K3 s. 70]]'
  });

  VIZ.a06c_egim = el => SEKIL.grafik(el,{
    ...sizes,baslik:'The same two concentrations shown on three axes',
    x:axis('Time'),y:axis(''),secenek:choice('Vertical axis',['C','ln C','log C']),
    ek:(S,p,X,Y) => {
      const linear=p.mode==='C', natural=p.mode==='ln C';
      // A single underlying concentration function; logarithmic views share a scale.
      const exponent=u=>2-2*u;
      const fn=u=>linear ? .9*Math.exp(exponent(u)-2) : .1+.4*exponent(u)*(natural?1:Math.LOG10E);
      const t1=.22, t2=t1+Math.LN2/2;
      let svg=ordinateLabel(S,Y,p.mode) + S.cizgi(trace(X,Y,fn),{renk:'basic',w:3})
        + S.t(X(.98),Y(.94),linear?'C₀ e⁻ᵏᵗ':natural?'ln C₀ − kt':'log C₀ − 0,434kt',end);
      for(const [u,label] of [ [t1,'t₁'],[t2,'t₂'] ]) {
        svg+=line(S,X(u),Y(fn(u)),X(u),Y(0),'muted',true) + S.t(X(u),Y(0)+18,label,middle);
      }
      svg+=line(S,X(t1),Y(fn(t1)),X(t2),Y(fn(t1)),'clin',true)
        + line(S,X(t2),Y(fn(t1)),X(t2),Y(fn(t2)),'clin')
        + dot(S,X(t1),Y(fn(t1)),'basic') + dot(S,X(t2),Y(fn(t2)),'clin')
        + S.t(X(t1)-3,Y(fn(t1))-12,linear?'C':p.mode,middle)
        + S.t(X(t2)-8,Y(fn(t2))+17,linear?'C/2':p.mode.replace('C','(C/2)'),end)
        + S.t((X(t1)+X(t2))/2,Y(0)+35,'t½',middle);
      return svg;
    },
    okuma:p => ({
      C:'Between the two marked measurements the concentration halves. The horizontal distance is one half-life. [[K3 s. 72–73]]',
      'ln C':'Over the same time interval the vertical decrease is ln 2. The slope of the line is −k. [[K3 s. 72–73]]',
      'log C':'On the base-ten scale the vertical difference between the same two measurements is smaller. The slope of the line is about −0.434k. [[K3 s. 72–73]]'
    })[p.mode]
  });
})();
