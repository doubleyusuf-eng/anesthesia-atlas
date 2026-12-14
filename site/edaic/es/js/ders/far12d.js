(function () {
  'use strict';
  const VIZ = window.VIZ;
  const sahne = { vb:[520,250], vbDar:[360,250], hareket:true, sure:8 };
  const orta = { a:'middle', c:'b' };
  const grup = (x,y,icerik,olcek=1) =>
    `<g transform="translate(${x} ${y}) scale(${olcek})">${icerik}</g>`;
  const yol = (S,d,renk,dolgu='none',w=2) =>
    `<path d="${d}" fill="${S.renk(dolgu)}" stroke="${S.renk(renk)}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"/>`;
  const ilerle = (t,a,b) => Math.min(1,Math.max(0,(t-a)/(b-a)));

  // Aynı kesit, üç sahnede de aktif bölgenin konumunu sabit tutar.
  function cep(S) {
    return yol(S,'M-147 25 Q-159 -5 -136 -30 Q-116 -51 -91 -43 Q-75 -41 -66 -18 Q-58 3 -42 4 Q-30 9 -15 5 Q5 -2 20 5 Q41 13 54 3 Q63 -2 68 -24 Q74 -46 96 -44 Q127 -47 143 -25 Q160 -3 146 23 Q133 50 104 49 Q84 45 64 54 Q40 67 11 57 Q-13 48 -36 58 Q-63 69 -89 54 Q-98 48 -112 49 Q-136 48 -147 25Z','basic','basic-soft')
      + yol(S,'M-137 13 Q-128 34 -105 32 Q-83 29 -68 43 M96 -31 Q125 -34 136 -14 M16 41 Q39 51 61 38','basic','none',1)
      + yol(S,'M-59 -3 Q-52 7 -40 5 M28 8 Q42 13 53 4','accent','none',4);
  }
  function secenek(ad,ciftler) {
    return { id:'secim', ad, liste:ciftler.map(([d,ad])=>({d,ad})) };
  }
  VIZ.a12d_enzim = el => SEKIL.sahne(el,{
    ...sahne, baslik:'Los dos contactos del edrofonio en el sitio activo',
    secenek:secenek('Sitio activo',[ ['ilac','Edrofonio'],['serbest','Enzima libre'] ]),
    ciz:(S,t,p)=>{
      const ilac = p.secim === 'ilac';
      const x = S.w/2, y = 154;
      const inis = ilac ? ilerle(t+1,0,3) : ilerle(t,0,4);
      const dy = -52+45*inis;
      let svg = grup(x,y,cep(S));
      if (ilac) {
        const halka = yol(S,'M-20 -11 L-10 -29 H11 L21 -11 L11 7 H-10Z M-14 -12 L-7 -24 M10 -23 L15 -13 M7 2 H-7 M-20 -11 L-32 -6 M11 7 L25 7','clin');
        svg += grup(x,y+dy-23,halka+S.t(-46,1,'N⁺',orta)+S.t(42,13,'OH',orta));
        if (inis > .9) svg += S.cizgi([ [x-46,y-22],[x-46,y+1] ],{renk:'accent',kesik:true})
          + S.cizgi([ [x+42,y-14],[x+42,y+5] ],{renk:'accent',kesik:true});
      }
      svg += grup(x+(ilac ? -96 : 0),ilac ? 44 : 60+77*inis,
        yol(S,'M-22 0 l9 -6 10 6 10 -6 12 6','clin')+S.t(0,-12,'ACh',orta));
      return svg+S.t(x-78,233,'Sitio aniónico',orta)+S.t(x+78,233,'Sitio esterático',orta)
        + yol(S,`M${x-80} 212 L${x-48} 166 M${x+80} 212 L${x+42} 170`,'muted','none',1);
    },
    metin:p=>p.secim === 'ilac'
      ? 'El N⁺ es atraído hacia el sitio aniónico. El OH forma un enlace de hidrógeno con el sitio esterático. Con el edrofonio unido, la ACh no puede acceder a la cavidad. [[K3 s. 199]]'
      : 'En la enzima libre, cuando la ACh llega al sitio activo, la AChE la hidroliza. [[K3 s. 199]] Con el edrofonio no se forma un enlace covalente, por lo que la ACh puede competir por la enzima. [[K3 s. 199–200]]'
  });

  VIZ.a12d_karbamat = el => SEKIL.sahne(el,{
    ...sahne, baslik:'Permanencia de los grupos acetilo y carbamilo en la enzima',
    secenek:secenek('Sustrato',[ ['karb','Éster de carbamato'],['ach','Acetilcolina'] ]),
    ciz:(S,t,p)=>{
      const karb = p.secim === 'karb', x = S.w/2;
      const varis = ilerle(t,0,1.4), ayrilma = ilerle(t,karb?6:2.6,karb?7.5:4.1);
      const y = 82+44*varis-40*ayrilma, gx = x+42+48*ayrilma;
      const bagli = varis===1 && ayrilma===0;
      const grupAdi = karb?'Carbamilo':'Acetilo';
      return grup(x,160,cep(S))
        + (bagli ? yol(S,`M${x+42} 165 v-39`,'clin','none',3) : '')
        + grup(gx,y,yol(S,'M0 0 l-20 -12 M-2 -2 v-18 M2 -2 v-18','clin')
          +S.t(0,-23,'O',orta)+S.t(-23,-17,karb?'(CH₃)₂N':'CH₃',{a:'end',c:'b'}))
        + S.t(x,33,grupAdi+' (grupo)',orta)
        + S.t(x,243,bagli ? (karb?'AChE carbamilada':'AChE acetilada') : 'AChE libre',orta);
    },
    metin:p=>p.secim==='karb'
      ? 'El grupo carbamilo transferido desde el éster de carbamato se hidroliza lentamente. Mientras tanto, la enzima no puede degradar la ACh. [[K3 s. 200–201]]'
      : 'La ACh transfiere el grupo acetilo a la enzima. La enzima acetilada se hidroliza más rápido y puede volver a utilizarse. [[K3 s. 200]]'
  });

  VIZ.a12d_fosfat = el => SEKIL.sahne(el,{
    ...sahne, baslik:'Complejo estable y recuperación de la función enzimática',
    secenek:secenek('Cómo se recupera',[ ['yeni','Síntesis de enzima nueva'],['oksim','Reactivación con oxima'] ]),
    ciz:(S,t,p)=>{
      const yeni=p.secim==='yeni', x=S.w/2, u=ilerle(t,1,4);
      const fosfat=yol(S,'M-9 0 l-13 -10 M9 0 l13 -10 M-2 -12 v-12 M2 -12 v-12','clin')
        +S.t(0,6,'P',orta)+S.t(0,-28,'O',orta);
      const sol=x-(yeni?81:0), y=143, olcek=yeni ? .50 : .91;
      let kompleks=cep(S)+((yeni || !u)?yol(S,'M40 9 V-12','clin','none',3):'')
        + grup(40+(yeni?0:56*u),-19-(yeni?0:44*u),fosfat);
      let svg=grup(sol,y,kompleks,olcek);
      if (yeni) {
        svg+=`<g opacity="${.52+.48*u}">${grup(x+81,y,cep(S),.50)}</g>`
          +S.t(sol,209,'AChE inhibida',orta)+S.t(x+81,209,'AChE nueva',orta);
      } else svg+=S.t(x,225,u===1?'Cavidad activa reabierta':'Cavidad fosforilada',orta);
      return svg+S.t(x,38,yeni?'El complejo estable persiste':'Se separa el grupo fosforilo',orta);
    },
    metin:p=>p.secim==='yeni'
      ? 'La enzima fosforilada es resistente a la hidrólisis. En la práctica, la función se recupera con la síntesis de enzima nueva. [[K3 s. 202]]'
      : 'La oxima favorece la hidrólisis. El sitio esterático de la misma enzima recupera su función. [[K3 s. 202–203]]'
  });

  VIZ.a12d_halka = el => SEKIL.sahne(el,{
    ...sahne, baslik:'Cavidad de la ciclodextrina y encapsulación del aminoesteroide',
    secenek:secenek('Anillo',[ ['8','γ · Sugammadex'],['7','β'],['6','α'] ]),
    ciz:(S,t,p)=>{
      const n=Number(p.secim), x=S.w/2, y=125, r=n*9;
      const merkezler=Array.from({length:n},(_,i)=>[x+r*Math.sin(i*2*Math.PI/n),y-r*Math.cos(i*2*Math.PI/n)]);
      let svg=S.cizgi([...merkezler,merkezler[0]],{renk:'basic',w:3});
      for(let i=0;i<n;i++){
        const a=i*2*Math.PI/n;
        const seker=yol(S,'M-22 -8 L-6 -16 L18 -10 L23 3 L7 15 L-15 10Z M-15 10 L-23 20 M18 -10 L24 -20','basic','basic-soft');
        svg+=`<g transform="translate(${x+r*Math.sin(a)} ${y-r*Math.cos(a)}) rotate(${i*360/n})">${seker}</g>`;
      }
      if(n===8){
        const offset=110*(1-ilerle(t,0,3));
        svg+=grup(x+offset,y-offset*.43,yol(S,'M-38 0 l7 -12 h14 l7 12 -7 12 h-14Z M-17 -12 l7 -12 h14 l7 12 -7 12 h-14 M4 0 l7 12 h14 l7 -12 -7 -12 H11 M25 -12 l12 -6 10 11 -5 12 -10 -5','clin','clin-soft'),.79);
      } else svg+=S.t(x,y+4,'Cavidad',{a:'middle'});
      return svg+S.t(x,28,n+' unidades de azúcar',orta)
        + S.t(x,237,n===8?'Rocuronio':'Interior hidrófobo',orta);
    },
    metin:p=>p.secim==='8'
      ? 'Las unidades de azúcar forman una cara hidrófila externa. La cavidad relativamente hidrófoba del sugammadex encierra el rocuronio o el vecuronio. [[K3 s. 203]]'
      : 'Cada polígono representa una unidad de azúcar. Al variar el tamaño del anillo, el interior sigue siendo relativamente hidrófobo y el exterior hidrófilo. [[K3 s. 203]]'
  });

  const dozlar=[
    {id:'t2',ad:'T2 en el TOF',doz:2,acik:'Cuando se observa la respuesta T2, la dosis habitual es de 2 mg/kg. [[K3 s. 203]]'},
    {id:'post',ad:'Contracción postetánica',doz:4,acik:'Si se observa alguna contracción postetánica, la dosis habitual es de 4 mg/kg. [[K3 s. 203]]'},
    {id:'acil',ad:'Urgencia',doz:16,acik:'Para la reversión urgente inmediatamente después de 1,2 mg/kg de rocuronio se necesitan 16 mg/kg. [[K3 s. 204]]'}
  ];
  VIZ.a12d_doz = el=>SEKIL.sahne(el,{
    vb:[520,220],vbDar:[360,220],baslik:'Dosis de sugammadex según la situación clínica',
    secenek:secenek('Situación clínica',dozlar.map(k=>[k.id,k.ad])),
    ciz:(S,t,p)=>{
      const x=18, en=S.w-86;
      return S.t(x,24,'Sugammadex (mg/kg)',{c:'b'})+dozlar.map((k,i)=>{
        const y=53+i*60, renk=k.id===p.secim?'clin':'muted', son=x+en*k.doz/16;
        return S.t(x,y,k.ad,{c:'k'})+yol(S,`M${x} ${y+17} H${son} V${y+29} H${x}Z`,renk,renk)
          + S.t(son+10,y+29,String(k.doz),{c:'b',renk});
      }).join('');
    },
    metin:p=>dozlar.find(k=>k.id===p.secim).acik
  });
})();
