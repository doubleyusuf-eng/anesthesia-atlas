(function () {
  'use strict';
  const VIZ = window.VIZ;
  const orta = {a:'middle', c:'b k'};

  VIZ.a12a_uc = el => SEKIL.cizim(el, {
    baslik:'Arriba, una sola placa motora; abajo, terminales nerviosos repartidos a lo largo de la fibra',
    giris:'En la fibra superior el contacto se concentra en un solo surco. En la inferior, siga los terminales nerviosos a lo largo del músculo. [[K3 s. 182]]',
    gorunumler:[{ad:'Sup. muscular', resim:'../img/farmakoloji/12a-innervasyon.webp', en:1024, boy:512,
      noktalar:[
        {x:495,y:216,ad:'En plaque',metin:'El único terminal de una neurona Aα rápida se aloja en el surco central de la fibra. [[K3 s. 182]]'},
        {x:541,y:422,ad:'En grappe',metin:'Los terminales de neuronas Aγ más lentas se reparten por la superficie muscular. [[K3 s. 182]]'},
        {x:460,y:145,ad:'Tramo final amielínico',metin:'El breve segmento final del axón motor carece de mielina. [[K3 s. 182]]'}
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
    vb:[520,310], vbDar:[360,310], baslik:'Liberación de ACh desde el terminal nervioso hacia el canal postsináptico',
    hareket:true, sure:6,
    secenek:{id:'uyari',ad:'Term. nervioso',liste:[{d:'impuls',ad:'Impulso recibido'},{d:'depo',ad:'Preliberación'}]},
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
      s += S.t(142,65,'Terminal nervioso',orta)+S.t(306,80,'Ca²⁺',orta);
      s += S.t(13,170,'Hendidura sináptica',{c:'k m'});
      s += S.t(171,279,'Fibra musc.',orta);
      s += S.t(221,231,'Canal de ACh',{c:'k'});
      s += S.cizgi([ [215,226],[193,215],[181,198] ],{renk:'muted',w:1});
      return s+'</g>';
    },
    metin:p => p.uyari === 'depo' ? 'La ACh, sintetizada a partir de acetil-coenzima A y colina, se almacena en vesículas del terminal nervioso. [[K3 s. 182]]' :
      'La entrada de Ca²⁺ desencadena la liberación de ACh por la vesícula. [[K3 s. 182]] Cuando la ACh se une a las dos subunidades α, el canal se abre. [[K3 s. 182–183]]'
  });

  // Her seğirmede hızlı yükseliş ve daha yavaş gevşeme. Kuvvetler çizim ölçeğindedir.
  function segirme(S,x,y,w,h,renk) {
    return '<g transform="translate('+x+' '+y+') scale('+w+' '+h+')"><path d="M0 0 C.07 0 .08 -1 .22 -1 C.38 -1 .34 -.05 .79 -.012 Q.92 0 1 0" fill="none" stroke="'+S.renk(renk)+'" stroke-width="2.6" vector-effect="non-scaling-stroke"/></g>';
  }
  const bloklar = {
    kontrol:{ilk:[1,1,1,1], tetani:[1,1], sonra:[1,1,1,1],metin:'En el control, las cuatro sacudidas tienen la misma altura y la contracción tetánica se mantiene. [[K3 s. 184–185]]'},
    dep:{ilk:[.52,.52,.52,.52], tetani:[.53,.53],sonra:[.52,.52,.52,.52],metin:'En el bloqueo despolarizante parcial la respuesta disminuye. La fuerza se mantiene durante el tétanos y en el último TOF no hay potenciación. [[K3 s. 184–185]]'},
    non:{ilk:[.69,.52,.39,.27], tetani:[.74,.27],sonra:[.94,.75,.59,.45],metin:'En el bloqueo no despolarizante parcial disminuyen las sacudidas sucesivas y la fuerza tetánica. Compare la primera sacudida tras el tétanos con la primera de la serie anterior. [[K3 s. 184–185]]'}
  };
  VIZ.a12a_sonme = el => SEKIL.grafik(el,{
    vb:[620,280],vbDar:[376,265],baslik:'Cambio de la fuerza muscular a lo largo del tiempo con estimulación en tren de cuatro y tetánica',
    x:{min:0,max:3,ad:'Serie de estím. →'}, y:{min:0,max:1.32,ad:'Fuerza de contracción (cual.)'},
    secenek:{id:'blok',ad:'Tipo de bloq.',liste:[{d:'non',ad:'No despolarizante'},{d:'dep',ad:'Despolarizante'},{d:'kontrol',ad:'Control'}]},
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
      return s+S.t(X(.5),Y(1.15),'TOF',orta)+S.t(X(1.5),Y(1.15),'Tétanos',orta)+S.t(X(2.5),Y(1.15),'TOF repetido',orta);
    },
    okuma:p=>bloklar[p.blok].metin
  });

  const esikler = [
    {d:'erken',ad:'>70%',h:[1,.98,.96,.93],metin:'T4 empieza a disminuir. [[K3 s. 186]]'},
    {d:'orta',ad:'75–80%',h:[1,.92,.84,.75],metin:'T4 es un 25% menor que al inicio. A este nivel T1 también empieza a disminuir. [[K3 s. 186]]'},
    {d:'derin',ad:'>90%',h:[.25,.16,.08,0],metin:'Cuando T4 desaparece, T1 es aproximadamente el 25% de su altura inicial. [[K3 s. 186]]'},
    {d:'tek',ad:'95%',h:[.12,0,0,0],metin:'En respuesta a los cuatro estímulos solo se distingue T1. El recuento TOF es uno. [[K3 s. 186]]'}
  ];
  VIZ.a12a_tof = el => SEKIL.grafik(el,{
    vb:[620,280],vbDar:[376,265],baslik:'Registro de sacudidas ante los mismos cuatro estímulos según la ocupación de receptores',
    x:{min:0,max:4,ad:'Tren de cuatro · 2 Hz'},y:{min:0,max:1.29,ad:'Altura de la sacudida (cualitativa)'},
    secenek:{id:'isgal',ad:'Receptores ocupados',liste:esikler},
    yatay:()=>[{y:1,ad:'Altura basal'}],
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
