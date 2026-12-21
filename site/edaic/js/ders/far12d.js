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
    ...sahne, baslik:'Edrofonyumun aktif bölgedeki iki teması',
    secenek:secenek('Aktif bölge',[ ['ilac','Edrofonyum'],['serbest','Serbest enzim'] ]),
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
      return svg+S.t(x-78,233,'Anyonik bölge',orta)+S.t(x+78,233,'Esteratik bölge',orta)
        + yol(S,`M${x-80} 212 L${x-48} 166 M${x+80} 212 L${x+42} 170`,'muted','none',1);
    },
    metin:p=>p.secim === 'ilac'
      ? 'N⁺ anyonik bölgeye çekilir. OH esteratik bölgeyle hidrojen bağı kurar. Edrofonyum bağlıyken ACh cebe erişemez. [[K3 s. 199]]'
      : 'Serbest enzimde ACh aktif bölgeye ulaşınca AChE tarafından hidrolize edilir. [[K3 s. 199]] Edrofonyumla kovalent bağ oluşmaz, bu yüzden ACh enzim için yarışabilir. [[K3 s. 199–200]]'
  });

  VIZ.a12d_karbamat = el => SEKIL.sahne(el,{
    ...sahne, baslik:'Asetil ve karbamil gruplarının enzim üzerinde kalışı',
    secenek:secenek('Substrat',[ ['karb','Karbamat esteri'],['ach','Asetilkolin'] ]),
    ciz:(S,t,p)=>{
      const karb = p.secim === 'karb', x = S.w/2;
      const varis = ilerle(t,0,1.4), ayrilma = ilerle(t,karb?6:2.6,karb?7.5:4.1);
      const y = 82+44*varis-40*ayrilma, gx = x+42+48*ayrilma;
      const bagli = varis===1 && ayrilma===0;
      const grupAdi = karb?'Karbamil':'Asetil';
      return grup(x,160,cep(S))
        + (bagli ? yol(S,`M${x+42} 165 v-39`,'clin','none',3) : '')
        + grup(gx,y,yol(S,'M0 0 l-20 -12 M-2 -2 v-18 M2 -2 v-18','clin')
          +S.t(0,-23,'O',orta)+S.t(-23,-17,karb?'(CH₃)₂N':'CH₃',{a:'end',c:'b'}))
        + S.t(x,33,grupAdi+' grubu',orta)
        + S.t(x,243,bagli ? (karb?'Karbamillenmiş AChE':'Asetillenmiş AChE') : 'Serbest AChE',orta);
    },
    metin:p=>p.secim==='karb'
      ? 'Karbamat esterinden aktarılan karbamil grubu yavaş hidrolize olur. Bu sırada enzim ACh’yi parçalayamaz. [[K3 s. 200–201]]'
      : 'ACh enzime asetil grubunu aktarır. Asetillenmiş enzim daha hızlı hidrolize olur ve yeniden kullanılabilir. [[K3 s. 200]]'
  });

  VIZ.a12d_fosfat = el => SEKIL.sahne(el,{
    ...sahne, baslik:'Kararlı kompleks ve enzim işlevinin geri kazanılması',
    secenek:secenek('Düzelme yolu',[ ['yeni','Yeni enzim sentezi'],['oksim','Oksimle reaktivasyon'] ]),
    ciz:(S,t,p)=>{
      const yeni=p.secim==='yeni', x=S.w/2, u=ilerle(t,1,4);
      const fosfat=yol(S,'M-9 0 l-13 -10 M9 0 l13 -10 M-2 -12 v-12 M2 -12 v-12','clin')
        +S.t(0,6,'P',orta)+S.t(0,-28,'O',orta);
      const aralik=S.dar?81:125;
      const sol=x-(yeni?aralik:0), y=143, olcek=yeni ? (S.dar?.50:.76) : .91;
      let kompleks=cep(S)+((yeni || !u)?yol(S,yeni?'M40 9 V-21':'M40 9 V-12','clin','none',3):'')
        + grup(40+(yeni?0:56*u),-(yeni?32:19)-(yeni?0:44*u),fosfat,yeni?1.55:1);
      let svg=grup(sol,y,kompleks,olcek);
      if (yeni) {
        svg+=`<g opacity="${.52+.48*u}">${grup(x+aralik,y,cep(S),olcek)}</g>`
          +S.t(sol,209,'İnhibe AChE',orta)+S.t(x+aralik,209,'Yeni AChE',orta);
      } else svg+=S.t(x,225,u===1?'Aktif cep yeniden açık':'Fosforillenmiş cep',orta);
      return svg+S.t(x,38,yeni?'Kararlı kompleks korunur':'Fosforil grubu ayrılır',orta);
    },
    metin:p=>p.secim==='yeni'
      ? 'Fosforillenmiş enzim hidrolize dirençlidir. İşlev pratikte yeni enzim senteziyle geri kazanılır. [[K3 s. 202]]'
      : 'Oksim hidrolizi destekler. Aynı enzimin esteratik bölgesi yeniden işlev kazanır. [[K3 s. 202–203]]'
  });

  const steroid = S => yol(S,'M-38 0 l7 -12 h14 l7 12 -7 12 h-14Z M-17 -12 l7 -12 h14 l7 12 -7 12 h-14 M4 0 l7 12 h14 l7 -12 -7 -12 H11 M25 -12 l12 -6 10 11 -5 12 -10 -5','clin','clin-soft');
  function halka(S,x,y,n,r) {
    const merkezler=Array.from({length:n},(_,i)=>[x+r*Math.sin(i*2*Math.PI/n),y-r*Math.cos(i*2*Math.PI/n)]);
    let svg=S.cizgi([...merkezler,merkezler[0]],{renk:'basic',w:3});
    const seker=yol(S,'M-22 -8 L-6 -16 L18 -10 L23 3 L7 15 L-15 10Z M-15 10 L-23 20 M18 -10 L24 -20','basic','basic-soft');
    merkezler.forEach(([cx,cy],i)=>{
      svg+='<g transform="translate('+cx+' '+cy+') rotate('+i*360/n+')">'+seker+'</g>';
    });
    return svg;
  }

  VIZ.a12d_halka = el => SEKIL.sahne(el,{
    ...sahne, baslik:'Siklodekstrin boşluğu ve aminosteroidin enkapsülasyonu',
    secenek:secenek('Halka',[ ['8','γ · Sugammadeks'],['7','β'],['6','α'] ]),
    ciz:(S,t,p)=>{
      const n=Number(p.secim), x=S.w/2, y=125, r=n*9;
      let svg=halka(S,x,y,n,r);
      if(n===8){
        const offset=110*(1-ilerle(t,0,3));
        svg+=grup(x+offset,y-offset*.43,steroid(S),.79);
      } else svg+=S.t(x,y+4,'Boşluk',{a:'middle'});
      return svg+S.t(x,28,n+' şeker birimi',orta)
        + S.t(x,237,n===8?'Rokuronyum':'Hidrofobik iç yüz',orta);
    },
    metin:p=>p.secim==='8'
      ? 'Şeker birimleri dışta hidrofilik bir yüz oluşturur. Sugammadeksin görece hidrofobik boşluğu rokuronyumu veya vekuronyumu içine alır. [[K3 s. 203]]'
      : 'Her çokgen bir şeker birimini gösterir. Halka büyüklüğü değişirken iç yüz görece hidrofobik, dış yüz hidrofilik kalır. [[K3 s. 203]]'
  });

  const dozlar=[
    {id:'t2',ad:'TOF’ta T2',doz:2,acik:'T2 yanıtı görüldüğünde rutin doz 2 mg/kg’dır. [[K3 s. 203]]'},
    {id:'post',ad:'Posttetanik seğirme',doz:4,acik:'Bir miktar posttetanik seğirme varsa rutin doz 4 mg/kg’dır. [[K3 s. 203]]'},
    {id:'acil',ad:'Acil',doz:16,acik:'1,2 mg/kg rokuronyumun hemen ardından acil geri döndürme için 16 mg/kg gerekir. [[K3 s. 204]]'}
  ];
  VIZ.a12d_doz = el=>SEKIL.sahne(el,{
    vb:[600,306],vbDar:[360,322],hareket:true,sure:8,
    baslik:'Sugammadeks dozu ve rokuronyumun plazmada yakalanması',
    secenek:secenek('Klinik durum',dozlar.map(k=>[k.id,k.ad])),
    ciz:(S,t,p)=>{
      const k=dozlar.find(d=>d.id===p.secim), w=S.w;
      const x=S.dar?88:145, hedef=w-x, y=157;
      const u=ilerle(t,.4,3.6), v=u*u*(3-2*u);
      const kayma=ilerle(t,4,7)*(S.dar?12:38);
      const cx=hedef+kayma, mx=x+(hedef-x)*v+kayma;
      const my=y-30*Math.sin(Math.PI*v);
      let svg=S.t(12,30,k.id==='acil'?'Acil':'Rutin',{c:'b'})
        +S.t(w-12,30,'Sugammadeks · '+k.doz+' mg/kg',{a:'end',c:'b',renk:'basic'});
      const konum=d=>12+(w-24)*d/16;
      svg+=yol(S,`M12 46 H${w-12}`,'line','none',5)
        +yol(S,`M12 46 H${konum(k.doz)}`,'basic','none',5);
      for(const d of dozlar){
        svg+=yol(S,`M${konum(d.doz)} 40 v12`,d===k?'basic':'muted');
      }
      // Plazma kesiti. Eritrositler yalnızca ortamı tanımlar.
      svg+=yol(S,`M4 72 Q${w/2} 52 ${w-4} 72 V243 Q${w/2} 263 4 243Z`,'line','paper')
        +yol(S,`M4 79 Q${w/2} 59 ${w-4} 79 M4 236 Q${w/2} 256 ${w-4} 236`,'basic','none',2);
      const eritrosit=yol(S,'M-26 0 C-26 -17 25 -19 26 -2 C28 17 -26 20 -26 0Z','crit','crit-soft')
        +yol(S,'M-14 0 C-12 -7 13 -8 14 -1 C13 5 -12 7 -14 0Z','crit','none',1);
      for(const [ex,ey,r] of [ [36,102,-23],[x+55,212,18],[x+70,94,10],[36,211,-14] ]){
        svg+=grup(ex+6*Math.sin(t*Math.PI/4),ey,`<g transform="rotate(${r})">${eritrosit}</g>`,.82);
      }
      svg+=grup(cx,y,halka(S,0,0,8,72),.73)
        +grup(mx,my,steroid(S),.7)
        +S.t(x,193,'Plazma',{...orta,c:'m',renk:'muted'});
      return svg+S.t(w/2,287,u===1?'Rokuronyum halka içinde':'Serbest rokuronyum',{...orta,renk:'clin'});
    },
    metin:p=>dozlar.find(k=>k.id===p.secim).acik
  });
})();
