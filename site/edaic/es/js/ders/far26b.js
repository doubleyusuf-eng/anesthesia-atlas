/* K3 · Tiroit ve diğer hormon preparatları, s. 405–409. */
(function () {
  'use strict';
  const VIZ = window.VIZ;
  const secim = (ad, adlar) => ({ id: 'durum', ad, liste: adlar.map(d => ({ d, ad: d })) });
  const yol = (S, d, dolgu = 'none', renk = 'basic', w = 2) =>
    `<path d="${d}" fill="${S.renk(dolgu)}" stroke="${S.renk(renk)}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"/>`;
  const grup = (donusum, svg) => `<g transform="${donusum}">${svg}</g>`;
  const etiket = (S, x, y, ad, renk = 'ink') => S.t(x, y, ad, { a: 'middle', c: 'b', renk });
  function tiroit(S) {
    let trakea = yol(S,'M-9 -22 Q0 -25 9 -22 V30 H-9Z','paper','muted',1);
    for (let y = -16; y < 30; y += 7) trakea += yol(S,`M-8 ${y} q8 3 16 0`,'none','muted',1);
    return trakea + yol(S,'M-28 -24 C-20 -38 -16 -11 -9 -4 Q0 3 9 -4 C16 -11 20 -38 28 -24 C40 -9 36 29 20 29 Q11 27 10 10 Q0 5 -10 10 Q-12 28 -21 29 C-36 31 -40 -9 -28 -24Z','clin-soft','clin',2.5);
  }

  VIZ.a26b_t4 = el => SEKIL.sahne(el, {
    baslik:'Retroalimentación negativa de las hormonas tiroideas sobre el hipotálamo y la hipófisis',
    vb:[540,345], vbDar:[340,345], hareket:true,
    secenek:secim('Hormonas circulantes',['Nivel basal','Aumento T₃/T₄']),
    metin:({durum}) => durum === 'Nivel basal'
      ? 'La TRH liberada por el hipotálamo estimula la hipófisis y la TSH liberada por la hipófisis estimula el tiroides. [[K3 s. 405]]'
      : 'Cuando T₃ y T₄ aumentan, se suprime la liberación de TRH y de TSH. [[K3 s. 405–406]]',
    ciz:(S,t,{durum}) => {
      const x = S.w * .47, geri = S.w - 38, baskili = durum === 'Aumento T₃/T₄';
      const ileri = baskili ? 'muted' : 'basic', donus = baskili ? 'clin' : 'muted';
      // Sagital beyin tabanı, hipotalamik odak ve saplı hipofiz.
      let s = grup(`translate(${x} 55)`, yol(S,'M-55 4 C-68 -10 -57 -31 -43 -35 C-22 -57 13 -49 29 -42 C52 -39 63 -19 55 -1 Q51 12 35 13 Q22 13 22 23 L31 39 17 42 6 24 Q-2 13 -17 12 Q-39 18 -55 4Z','basic-soft')
        + yol(S,'M-48 -13 q5 -13 19 -12 m0 -9 q16 -7 27 0 m6 12 q17 -9 29 1 m-56 20 q18 -12 31 -8','none','basic',1)
        + yol(S,'M-22 4 Q-13 -6 -4 2 L-7 12 -17 15Z','clin','clin')
        + yol(S,'M-13 15 Q-14 28 -11 30 C-2 30 -4 42 -14 44 C-29 45 -31 32 -21 30 L-19 16Z','clin-soft','clin'));
      const h = x - 15;
      s += etiket(S,h,132,'Hipófisis') + S.t(8,32,'Hipotálamo',{c:'b'})
        + S.cizgi([ [22,40],[h-33,40],[h-4,59] ],{renk:'muted',w:1})
        + S.t(x-48,88,'TRH',{a:'end',renk:ileri})
        + S.ok([ [x-44,67],[x-44,81],[h-12,90] ],{renk:ileri});
      const tsh = [ [h,142],[h,183] ];
      s += S.ok(tsh,{renk:ileri}) + S.akis(tsh,t,{renk:ileri,n:baskili?1:3,hiz:baskili?.18:.42,r:3})
        + S.t(h+12,167,'TSH',{renk:ileri})
        + grup(`translate(${h} 225)`,tiroit(S)) + etiket(S,h,278,'Tiroides');
      const geriYolu = [ [h+40,231],[geri,231],[geri,63],[x-3,63] ];
      s += S.cizgi(geriYolu,{renk:donus,w:baskili?3:1.6})
        + S.akis(geriYolu,t,{renk:donus,n:baskili?7:3,r:3})
        + yol(S,`M${x-3} 56 v14 M${geri} 95 H${x-6} m0 -7 v14`,'none',donus,3)
        + etiket(S,(geri+h+40)/2,221,'T₃ / T₄',donus)
        + etiket(S,S.w/2,323,baskili?'La retroalimentación negativa aumenta':'Retroalimentación negativa',donus);
      return s;
    }
  });

  const hiper = {
    Carbimazol:'El tiamazol inhibe la peroxidasa. Se tarda semanas en alcanzar el eutiroidismo porque aún puede utilizarse la hormona almacenada. [[K3 s. 406]]',
    PTU:'Se impide la yodación de la tirosina. También se inhibe parcialmente la conversión periférica T₄ → T₃. [[K3 s. 407]]',
    'Propranolol':'Se inhibe la conversión periférica T₄ → T₃. El bloqueo β reduce además los efectos simpáticos de la crisis tirotóxica. [[K3 s. 407]]',
    'Yoduro a dosis altas':'Se suprimen la unión del yoduro y la proteólisis de la tiroglobulina. Disminuyen el efecto de la TSH y la vascularización de la glándula. [[K3 s. 407]]'
  };
  function folikul(S) {
    let s = S.daire(0,0,52,{dolgu:'clin-soft',renk:'clin'});
    for (let i=0;i<16;i++) {
      s += grup(`rotate(${i*22.5})`,yol(S,'M-12 -60 Q0 -66 12 -60 L8 -43 Q0 -39 -8 -43Z','basic-soft','basic',1.4)
        + S.daire(0,-54,3.5,{renk:'basic',dolgu:'basic'}));
    }
    for(let i=0;i<3;i++) s += grup(`translate(${-18+i*14} ${-12+i*10})`,
      yol(S,'M-6 0 q2 -8 7 -3 t8 1','none','clin',3));
    return s;
  }
  VIZ.a26b_hiper = el => SEKIL.sahne(el,{
    baslik:'Síntesis hormonal en el folículo y conversión periférica de T₄',vb:[540,301],vbDar:[340,301],hareket:true,
    secenek:secim('Fármaco',Object.keys(hiper)),metin:p=>hiper[p.durum],
    ciz:(S,t,{durum})=>{
      const x=S.w*.32, y=119, hedef=S.w*.77;
      const sentez=durum!=='Propranolol', perifer=durum==='PTU'||durum==='Propranolol';
      let s=etiket(S,x,28,'Folículo tiroideo') + grup(`translate(${x} ${y})`,folikul(S))
        + S.t(hedef,80,'Síntesis nueva',{a:'middle',c:'b'})
        + S.t(hedef,144,'Hormona almacenada',{a:'middle',c:'b'})
        + S.cizgi([ [x+22,130],[x+57,150],[hedef-10,150] ],{renk:'clin',w:1})
        + S.t(hedef,107,'Yodación',{a:'middle',renk:sentez?'crit':'basic'});
      const yolak=[ [hedef-46,95],[x+56,95] ];
      s+=S.ok(yolak,{renk:sentez?'muted':'basic'});
      if(sentez) s+=yol(S,`M${x+58} 85 v20`,'none','crit',4);
      else s+=S.akis(yolak,t,{renk:'basic',r:3,n:2});
      if(durum==='Yoduro a dosis altas') {
        s+=yol(S,`M${x+72} 141 v18`,'none','crit',4)
          +S.t(hedef,178,'Proteólisis ↓',{a:'middle',renk:'crit'});
      }
      s+=S.cizgi([ [20,201],[S.w-20,201] ],{renk:'line',w:1}) + S.t(20,227,'Conversión en tejido periférico',{c:'b'});
      const hat=[ [x-7,263],[hedef-24,263] ];
      s+=etiket(S,x-32,269,'T₄')+etiket(S,hedef+1,269,'T₃')+S.ok(hat,{renk:perifer?'muted':'basic'});
      if(durum!=='Propranolol') s+=S.akis(hat,t,{renk:'basic',n:perifer?1:4,r:3});
      if(perifer) s+=yol(S,`M${(hedef+x)/2} 252 v22`,'none','crit',4)
        + S.t((hedef+x)/2,294,durum==='PTU'?'Bloqueo parcial':'Bloqueo',{a:'middle',renk:'crit'});
      return s;
    }
  });

  VIZ.a26b_ocp = el => SEKIL.sahne(el,{
    baslik:'Pauta de toma de la píldora y ovulación en el ovario',vb:[540,272],vbDar:[340,272],
    secenek:secim('Preparado',['Combinada','Solo progesterona']),
    metin:({durum})=>durum==='Combinada'
      ? 'La píldora combinada se toma 21 días y después se hace una pausa de 7 días. La supresión de la liberación de GnRH y de gonadotropinas impide la ovulación. [[K3 s. 407]]'
      : 'La píldora se toma de forma continua. Se impide la ovulación en el 25% de las mujeres. El efecto parece deberse a la formación de un endometrio desfavorable para la implantación. [[K3 s. 407]]',
    ciz:(S,t,{durum})=>{
      const kombine=durum==='Combinada', x=S.w*.31, over=S.w*.76;
      let s=etiket(S,x,32,'Calendario')+etiket(S,over,32,'Ovario');
      s+=grup(`translate(${x-78} 61)`,yol(S,'M10 0 H146 Q156 0 156 10 V142 Q156 152 146 152 H10 Q0 152 0 142 V10 Q0 0 10 0Z','paper','line'));
      for(let i=0;i<28;i++){
        const aktif=!kombine||i<21;
        s+=grup(`translate(${x-63+(i%7)*21} ${85+Math.floor(i/7)*34}) rotate(24)`,
          aktif?yol(S,'M-6 -4 a6 6 0 0 1 12 0 v8 a6 6 0 0 1 -12 0Z','clin-soft','clin')+yol(S,'M-5 0 H5','none','clin',1):
          '<ellipse rx="6" ry="10" fill="none" stroke="var(--muted)" stroke-dasharray="3 3"/>');
      }
      s+=grup(`translate(${over} 123)`,
        yol(S,'M-47 4 C-45 -20 -12 -39 12 -34 Q45 -33 49 -10 C55 16 20 36 -10 34 Q-43 34 -47 4Z','basic-soft')
        +yol(S,'M-36 9 C-30 -10 -18 -17 -3 -21 M-27 20 Q-9 28 8 21','none','basic',1)
        +S.daire(-20,-8,5,{renk:'basic'})+S.daire(-5,5,8,{renk:'basic'})
        +S.daire(24,-7,15,{renk:'clin',dolgu:'clin-soft'})+S.daire(30,-13,4,{renk:'clin',dolgu:'clin'}));
      s+=S.ok([ [over+32,122],[over+37,142],[over+36,182] ],{renk:'muted'})
        +yol(S,`M${over+19} 173 l22 -8`,'none','crit',4)
        +etiket(S,over,208,'Ovulación')
        +S.t(over,230,kombine?'suprimida':'suprimida en el 25%',{a:'middle',renk:'crit'})
        +etiket(S,x,246,kombine?'21 días + 7 de pausa':'Toma continua','clin');
      return s;
    }
  });

  VIZ.a26b_hrt = el => {
    const adlar=['Con útero','Histerectomía'];
    return SEKIL.adim(el,{
      baslik:'Dos ramas para elegir el preparado de terapia hormonal sustitutiva según haya útero o no',vb:[540,236],vbDar:[340,236],oto:false,
      adimlar:adlar.map((ad,i)=>({ad,
        metin:i?'Tras la histerectomía, los estrógenos pueden usarse solos. [[K3 s. 408]]':
          'Si hay útero, se añade progesterona al estrógeno. Los estrógenos solos aumentan el riesgo de cáncer de endometrio. [[K3 s. 408]]',
        ciz:S=>{
          const m=S.w/2,l=m/2,r=S.w-l;
          let s=yol(S,`M${m} 10 l82 54 -82 54 -82 -54Z`,'basic-soft','basic')
            +etiket(S,m,60,'¿Hay')+etiket(S,m,81,'útero?');
          for (let k=0;k<2;k++){
            const x=k?r:l, renk=k===i?'clin':'muted';
            s+=S.ok([ [m+(k?82:-82),64],[x,64],[x,153] ],{renk,w:k===i?3:1.5})
              +S.t(x+9,129,k?'No':'Sí',{renk,c:'b'})
              +S.kutu(x-(S.dar?76:98),159,S.dar?152:196,58,{dolgu:k===i?'clin-soft':'paper',renk,
                yazi:k?'Solo estrógeno':['Estrógeno','+ progesterona']});
          }
          return s;
        }
      }))
    });
  };

  VIZ.a26b_oksitosik = el => SEKIL.sahne(el,{
    baslik:'Receptor de oxitocina y contracción en el miometrio',vb:[540,325],vbDar:[340,325],hareket:true,sure:4,
    secenek:secim('Receptor',['Con oxitocina','Sin estímulo']),
    metin:({durum})=>durum==='Con oxitocina'
      ? 'La oxitocina se une a su receptor acoplado a proteína G. Aumenta la liberación de calcio intracelular y se contrae el músculo liso uterino. [[K3 s. 409]]'
      : 'Cuando la oxitocina no se une al receptor, la liberación de calcio no aumenta y la fibra no se contrae (comparación esquemática). [[K3 s. 409]]',
    ciz:(S,t,{durum})=>{
      const m=S.w/2,aktif=durum==='Con oxitocina',evre=t%6;
      const baglanma=aktif?Math.min(1,evre/.9):0;
      const yanit=aktif?Math.max(0,Math.min(1,(evre-1)/1.2,(6-evre)/.8)):0;
      // Hücre zarının iki yaprağı ve zarı kat eden kıvrımlı reseptör.
      let s=yol(S,`M12 92 H${S.w-12} V121 H12Z`,'basic-soft','none');
      for(let x=18;x<S.w-14;x+=13){
        if(Math.abs(x-m)<31) continue;
        s+=yol(S,`M${x-2} 95 l-1 10 m4 -10 l2 10 M${x-2} 118 l-1 -9 m4 9 l2 -9`,'none','basic',1.2)
          +S.daire(x,92,3.8,{dolgu:'basic-soft',renk:'basic'})
          +S.daire(x,121,3.8,{dolgu:'basic-soft',renk:'basic'});
      }
      s+=grup(`translate(${m} 91)`,yol(S,'M-30 -11 Q-33 -2 -25 -2 V32 Q-22 39 -18 32 V0 Q-15 -7 -11 0 V32 Q-8 40 -4 32 V0 Q0 12 4 0 V32 Q7 39 11 32 V0 Q15 -8 18 0 V32 Q22 40 25 32 V0 Q30 -8 31 1 V39','none','clin',5));
      const ly=aktif?31+56*baglanma:30;
      if(aktif) s+=grup(`translate(${m} ${ly})`,yol(S,'M-9 -5 Q-7 -13 -1 -9 L5 -11 Q13 -8 9 -1 L4 2 1 6 -5 2Z','accent-soft','accent',2.5));
      s+=S.t(18,52,aktif?'Oxitocina':'Extracelular',{c:'b',renk:'accent'})
        +S.t(S.w-16,78,'Receptor',{a:'end',renk:'clin'})
        +yol(S,`M${S.w-20} 83 H${m+54} L${m+34} 94`,'none','clin',1)
        +S.t(18,168,'Ca²⁺',{c:'b',renk:'accent'});
      for(let i=0;i<9;i++){
        const a=(i+.6)*Math.PI/10;
        if(yanit>0) s+=S.daire(m+Math.cos(a)*(26+64*yanit),145+Math.sin(a)*35*yanit,3.5,{dolgu:'accent',renk:'accent'});
      }
      const uzunluk=(S.dar?147:202)*(1-.27*yanit), h=19+10*yanit;
      s+=grup(`translate(${m} 242) scale(${uzunluk} ${h})`,
        '<path d="M-1 0 C-.71 -.18 -.46 -1 .02 -1 C.48 -1 .69 -.28 1 0 C.63 .25 .42 1 -.02 1 C-.52 1 -.74 .16 -1 0Z" fill="var(--c-clin-soft)" stroke="var(--c-clin)" stroke-width="2" vector-effect="non-scaling-stroke"/>'
        +'<ellipse rx=".16" ry=".36" fill="var(--c-clin)"/>'
        +'<path d="M-.73 -.05 Q-.34 -.82 .37 -.47 M-.46 .45 Q.13 .89 .74 .06" fill="none" stroke="var(--c-clin)" stroke-width="1" vector-effect="non-scaling-stroke"/>');
      const tam=S.dar?147:202;
      s+=yol(S,`M${m-tam} 268 v11 m0 -5 H${m+tam} m0 -6 v11`,'none','muted',1)
        +etiket(S,m,305,'Fibra miometrial');
      return s;
    }
  });
})();
