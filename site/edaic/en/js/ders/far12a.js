(function () {
  'use strict';
  const VIZ = window.VIZ;
  const orta = {a:'middle', c:'b k'};

  VIZ.a12a_uc = el => SEKIL.cizim(el, {
    baslik:'A single end plate above, nerve terminals spread along the fibre below',
    giris:'In the upper fibre, the contact is concentrated in a single groove. In the lower fibre, follow the nerve terminals along the muscle. [[K3 s. 182]]',
    gorunumler:[{ad:'Muscle surface', resim:'../img/farmakoloji/12a-innervasyon.webp', en:1024, boy:512,
      noktalar:[
        {x:495,y:216,ad:'En plaque',metin:'The single terminal of a fast Aα neuron sits in the groove at the middle of the fibre. [[K3 s. 182]]'},
        {x:541,y:422,ad:'En grappe',metin:'The terminals of slower Aγ neurons are spread over the muscle surface. [[K3 s. 182]]'},
        {x:460,y:145,ad:'Unmyelinated terminal segment',metin:'The short final part of the motor axon is unmyelinated. [[K3 s. 182]]'}
      ]}]
  });

  function bicim(S, d, dolgu, kenar, kalinlik = 2) {
    return `<path d="${d}" fill="${S.renk(dolgu)}" stroke="${S.renk(kenar)}" stroke-width="${kalinlik}" stroke-linejoin="round" stroke-linecap="round"/>`;
  }
  function vezikul(S,x,y) {
    let s = S.daire(x,y,14,{dolgu:'paper',renk:'basic'});
    for (const [dx,dy] of [ [-4,-4],[5,-1],[-2,6] ]) {
      s += S.daire(x+dx,y+dy,2.4,{renk:'clin',dolgu:'clin'});
    }
    return s;
  }
  VIZ.a12a_dongu = el => SEKIL.sahne(el,{
    vb:[520,310], vbDar:[360,310], baslik:'ACh release from the nerve terminal and binding at the postsynaptic channel',
    hareket:true, sure:6,
    secenek:{id:'uyari',ad:'Nerve terminal',liste:[{d:'impuls',ad:'Impulse arrived'},{d:'depo',ad:'Before release'}]},
    ciz:(S,t,p) => {
      const aktif = p.uyari === 'impuls', u = aktif ? t/6 : 0;
      const ac = u > 0.45, bagli = u > 0.8;
      const kenar = (S.w-360)/2;
      let s = '<g transform="translate('+kenar+' 0)">';
      const govde = 'M-4 26 C45 25 67 49 111 41 C155 30 208 35 244 60 C270 78 282 121 263 139 C248 153 202 147 180 148 ';
      const agiz = ac ? 'C174 146 183 124 170 122 C155 120 159 139 160 148 ' : 'L160 148 ';
      s += bicim(S,govde+agiz+'C99 151 78 137 63 100 C48 73 18 67 -4 67 Z','basic-soft','basic');
      let zar = 'M-3 182 Q24 182 43 188 ';
      for (const x of [55,125,209,280]) {
        zar += `Q${x} 189 ${x+1} 209 C${x+2} 241 ${x+3} 254 ${x+9} 253 C${x+17} 253 ${x+13} 215 ${x+17} 202 Q${x+19} 187 ${x+33} 187 `;
      }
      s += bicim(S,zar+'Q335 185 363 180 V302 H-3 Z','clin-soft','clin');
      s += vezikul(S,104,105)+vezikul(S,144,85)+vezikul(S,209,99);
      if (!ac) s += vezikul(S,170,111+u*49);
      const gap = bagli ? 5 : 1;
      for (const dir of [-1,1]) {
        s += '<g transform="translate('+(170+dir*gap)+' 186) scale('+dir+' 1)">';
        s += bicim(S,'M0 -6 Q1 -18 9 -18 Q18 -17 15 -8 L10 2 L9 15 Q5 21 2 15 Z','accent-soft','accent')+'</g>';
      }
      if (aktif) {
        // Dışarıdan terminale kalsiyum girişi, ardından vezikül füzyonu.
        if (u < 0.46) {
          s += S.akis([ [304,93],[274,98],[246,105],[211,120] ],t,{n:3,renk:'basic'});
        }
        if (ac) {
          const yol = S.clamp((u-0.45)/0.35,0,1);
          for (const dir of [-1,1]) {
            s += S.daire(170+dir*(3+9*yol),140+29*yol,3.2,{renk:'clin',dolgu:'clin'});
          }
        }
        if (bagli) s += S.akis([ [170,175],[170,208],[170,228] ],t,{renk:'accent',n:2});
      }
      s += S.t(142,65,'Nerve terminal',orta)+S.t(306,80,'Ca²⁺',orta);
      s += S.t(13,170,'Synaptic cleft',{c:'k m'});
      s += S.t(171,279,'Muscle fibre',orta);
      s += S.t(221,231,'ACh channel',{c:'k'});
      s += S.cizgi([ [215,226],[193,215],[181,198] ],{renk:'muted',w:1});
      return s+'</g>';
    },
    metin:p => p.uyari === 'depo' ? 'ACh synthesised from acetyl-coenzyme A and choline is stored in vesicles in the nerve terminal. [[K3 s. 182]]' :
      'Ca²⁺ entry triggers the vesicle to release ACh. [[K3 s. 182]] When ACh binds to the two α subunits, the channel opens. [[K3 s. 182–183]]'
  });

  // Her seğirmede hızlı yükseliş ve daha yavaş gevşeme. Kuvvetler çizim ölçeğindedir.
  function segirme(S,x,y,w,h,renk) {
    return '<g transform="translate('+x+' '+y+') scale('+w+' '+h+')"><path d="M0 0 C.07 0 .08 -1 .22 -1 C.38 -1 .34 -.05 .79 -.012 Q.92 0 1 0" fill="none" stroke="'+S.renk(renk)+'" stroke-width="2.6" vector-effect="non-scaling-stroke"/></g>';
  }
  const bloklar = {
    kontrol:{ilk:[1,1,1,1], tetani:[1,1], sonra:[1,1,1,1],metin:'In the control, the four twitches are of equal height and tetanic contraction is sustained. [[K3 s. 184–185]]'},
    dep:{ilk:[.52,.52,.52,.52], tetani:[.53,.53],sonra:[.52,.52,.52,.52],metin:'In partial depolarising block, the response is reduced. Force is maintained throughout tetanus, and no potentiation is seen in the final TOF. [[K3 s. 184–185]]'},
    non:{ilk:[.69,.52,.39,.27], tetani:[.74,.27],sonra:[.94,.75,.59,.45],metin:'In partial non-depolarising block, successive twitches and tetanic force decrease. Compare the first twitch after tetanus with the first of the previous sequence. [[K3 s. 184–185]]'}
  };
  VIZ.a12a_sonme = el => SEKIL.grafik(el,{
    vb:[620,280],vbDar:[376,265],baslik:'Change in muscle force over time with train-of-four and tetanic stimulation',
    x:{min:0,max:3,ad:'Stimulus sequence →'}, y:{min:0,max:1.32,ad:'Contraction force (qualitative)'},
    secenek:{id:'blok',ad:'Block type',liste:[{d:'non',ad:'Non-depolarising'},{d:'dep',ad:'Depolarising'},{d:'kontrol',ad:'Control'}]},
    bolgeler:()=>[{x1:1,x2:2,renk:'basic-soft'}],
    ek:(S,p,X,Y) => {
      const v = bloklar[p.blok], y = Y(0), olcek = y-Y(.83);
      let s = '';
      for (const [alan,tepe] of [ [0,v.ilk],[2,v.sonra] ]) {
        tepe.forEach((h,i) => {
          const x = X(alan+.04+i*.24);
          s += segirme(S,x,y,X(.20)-X(0),olcek*h,'clin');
        });
      }
      const a = X(1.07), b = X(1.93), w = b-a;
      const ilk = Y(v.tetani[0]), son = Y(v.tetani[1]);
      s += bicim(S,`M${a} ${y} C${a+w*.04} ${y} ${a+w*.02} ${ilk} ${a+w*.11} ${ilk} C${a+w*.24} ${ilk} ${a+w*.42} ${son} ${a+w*.88} ${son} C${b-w*.08} ${son} ${b-w*.08} ${y} ${b} ${y}`,'none','basic',2.8);
      return s+S.t(X(.5),Y(1.15),'TOF',orta)+S.t(X(1.5),Y(1.15),'Tetanus',orta)+S.t(X(2.5),Y(1.15),'Repeat TOF',orta);
    },
    okuma:p=>bloklar[p.blok].metin
  });

  const esikler = [
    {d:'erken',ad:'>%70',h:[1,.98,.96,.93],metin:'T4 begins to decrease. [[K3 s. 186]]'},
    {d:'orta',ad:'%75–80',h:[1,.92,.84,.75],metin:'T4 height is 25% below baseline. At this level, T1 also begins to decrease. [[K3 s. 186]]'},
    {d:'derin',ad:'>%90',h:[.25,.16,.08,0],metin:'As T4 disappears, T1 is about 25% of its baseline height. [[K3 s. 186]]'},
    {d:'tek',ad:'%95',h:[.12,0,0,0],metin:'Only T1 is detectable in response to the four stimuli. The TOF count is one. [[K3 s. 186]]'}
  ];
  VIZ.a12a_tof = el => SEKIL.grafik(el,{
    vb:[620,280],vbDar:[376,265],baslik:'Twitch responses to the same four stimuli at different levels of receptor occupancy',
    x:{min:0,max:4,ad:'Train-of-four · 2 Hz'},y:{min:0,max:1.29,ad:'Twitch height (qualitative)'},
    secenek:{id:'isgal',ad:'Receptor occupancy',liste:esikler},
    yatay:()=>[{y:1,ad:'Baseline height'}],
    ek:(S,p,X,Y) => {
      const esik = esikler.find(e=>e.d === p.isgal);
      return esik.h.map((h,i)=>{
        const x = X(i+.16), w = X(.69)-X(0), y = Y(0);
        let s = S.t(X(i+.4),y+21,'T'+(i+1),orta);
        s += S.cizgi([ [x,y],[x,y+5] ],{renk:'ink'});
        if (h) s += segirme(S,x,y,w,y-Y(h),'clin');
        else s += S.cizgi([ [x,y],[x+w,y] ],{renk:'clin',w:2.6});
        return s;
      }).join('');
    },
    okuma:p=>esikler.find(e=>e.d === p.isgal).metin
  });
})();
