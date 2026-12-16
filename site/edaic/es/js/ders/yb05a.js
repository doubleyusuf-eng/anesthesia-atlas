(() => {
  'use strict';
  const VIZ = window.VIZ;
  const orta = {a:'middle'};
  const sec = (ad, adlar) => ({id:'secim', ad, liste:adlar.map((ad,i) => ({ad,d:String(i)}))});
  const kesit = {vb:[420,215], vbDar:[360,215], hareket:true};
  const ortala = (S, svg) => `<g transform="translate(${(S.w-360)/2} 0)">${svg}</g>`;
  function yol(S, d, dolgu, kenar, w=2) {
    return `<path d="${d}" fill="${S.renk(dolgu)}" stroke="${S.renk(kenar)}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
  }
  function eritrosit(S,x,y,aci=0) {
    return `<g transform="translate(${x} ${y}) rotate(${aci})">` +
      yol(S,'M-10 0 C-11 -7 -2 -8 5 -6 C15 -4 12 4 6 6 C-1 9 -9 7 -10 0Z','crit-soft','crit',1.4) +
      yol(S,'M-5 0 Q0 -4 6 0 Q1 4 -5 0Z','crit','none')+'</g>';
  }
  function kanda(S,t,rota,n,hiz) {
    let svg='';
    for(let i=0;i<n;i++) {
      const [x,y]=S.boyunca(rota,(i/n+t*hiz)%1);
      svg+=eritrosit(S,x,y);
    }
    return svg;
  }
  const hucre = 'M224 142 C215 120 233 94 259 91 C281 77 324 90 334 111 C347 133 334 157 308 164 C274 176 237 166 224 142Z';
  function mitokondri(S) {
    return yol(S,'M256 131 C255 117 272 108 286 114 C296 118 299 134 286 141 C272 150 258 145 256 131Z','clin-soft','clin')+
      yol(S,'M261 131 Q266 112 269 124 T276 121 T283 125 T290 124','none','clin',1.6);
  }
  VIZ.yb05a_hipoksi = el => SEKIL.sahne(el,{...kesit,baslik:'Transporte de oxígeno del alvéolo a la célula',
    secenek:sec('Tipo de hipoxia',YB05A.hipoksi.map(row=>row[0])),
    ciz(S,t,p) {
      const i=Number(p.secim);
      const kan=[ [16,86],[62,91],[112,74],[170,70],[232,65],[304,65],[343,69] ];
      let s=yol(S,'M41 11 V29 C40 36 20 37 19 55 C18 70 36 79 51 78 C70 82 93 69 92 52 C91 40 71 35 68 28 V11','basic-soft','basic')+
        yol(S,'M15 74 C59 91 78 77 110 63 S176 64 216 56 S301 52 344 57 L344 82 C290 76 262 75 222 82 S145 75 111 88 S54 111 15 98','crit-soft','crit')+
        yol(S,hucre,'basic-soft','basic')+mitokondri(S)+
        kanda(S,t,kan,i===2?3:7,i===1?.035:.12);
      s+=S.akis([ [55,36],[54,64],[54,89] ],t,{renk:'basic',n:i===0?1:3,r:3})+
        S.akis([ [244,70],[242,88],[248,103],[255,116] ],t,{renk:'basic',n:i===0||i===2?1:3,r:3});
      if(i!==4) s+=S.akis([ [253,117],[263,127],[277,131] ],t,{renk:'clin',n:i===3?5:2,r:3,hiz:i===3?.8:.3});
      // Eritrositin taşıdığı O₂ de hücreyle birlikte kapiller boyunca ilerler.
      const adet=i===2?3:7, hiz=i===1?.035:.12;
      for(let j=0;j<adet;j++) {
        const [rx,ry]=S.boyunca(kan,(j/adet+t*hiz)%1);
        if(rx>54 && rx<244 && (i!==0 || j%3===0))
          s+=S.daire(rx,ry-2,2.6,{dolgu:'basic',renk:'paper',w:.8});
      }
      const tasiyici=S.boyunca(kan,(1/3+t*hiz)%1);
      const yerl=[ [55,61],[177,70],tasiyici,[290,141],[274,128] ];
      const [x,y]=yerl[i];
      s+=`<ellipse cx="${x}" cy="${y}" rx="22" ry="16" fill="none" stroke="${S.renk('warn')}" stroke-width="3" stroke-dasharray="5 3"/>`+
        S.t(82,22,'Alvéolo')+S.t(213,41,'Capilar')+
        S.daire(25,197,3,{dolgu:'basic',renk:'basic'})+S.t(35,202,'O₂')+S.t(278,188,'Célula tisular',orta)+
        S.t(14,147,'Hipoxia '+YB05A.hipoksi[i][0].toLowerCase(),{c:'b'})+S.t(14,170,YB05A.hipoksi[i][1]);
      return ortala(S,s);
    },metin:p=>YB05A.hipoksi[p.secim][2]
  });

  VIZ.yb05a_karar = el => SEKIL.adim(el,{vb:[430,320],vbDar:[360,320],oto:false,baslik:'Elección del dispositivo de oxígeno',
    adimlar:YB05A.karar.map(([ad,,,metin])=>({ad,metin})),
    ortak(S,i) {
      const yuksek=i!==2;
      const dal = (pts,etkin) => S.ok(pts,{renk:etkin?'clin':'muted',w:etkin?3:1.5});
      let s=yol(S,'M180 6 L309 61 L180 116 L51 61Z','basic-soft','basic')+
        S.t(180,47,'¿Se necesita una FiO₂ fija',{...orta,c:i===0?'b':''})+
        S.t(180,65,'o el flujo inspiratorio es',orta)+
        S.t(180,83,'>40 L/min?',{...orta,c:i===1?'b':''})+
        dal([ [51,61],[47,61],[47,239],[73,239] ],yuksek)+S.t(16,146,'Sí')+
        dal([ [214,102],[240,124] ],!yuksek)+S.t(243,109,'No')+
        yol(S,'M247 120 L351 164 L247 208 L143 164Z','basic-soft','basic')+
        S.t(247,157,['¿Respiración estable','y criterios cumplidos?'],{...orta,lh:16})+
        dal([ [247,208],[247,269] ],!yuksek)+S.t(254,233,'Sí')+
        dal([ [143,164],[105,164],[105,184] ],false)+S.t(99,156,'No',orta)+
        S.t(105,199,'Bajo flujo no adecuado',orta)+
        S.kutu(74,218,125,42,{yazi:'Alto flujo',renk:yuksek?'clin':'line',dolgu:yuksek?'clin-soft':'paper'})+
        S.kutu(150,271,199,42,{yazi:'Valorar el bajo flujo',renk:!yuksek?'clin':'line',dolgu:!yuksek?'clin-soft':'paper'});
      return ortala(S,s);
    }
  });

  const sayi = v=>Number(String(v).replace(',','.'));
  function veriCizgisi(S,veri,kolon,X,Y,renk,kesik=false) {
    return S.cizgi(veri.map(row=>[X(sayi(row[0])),Y(sayi(row[kolon]))]),{renk,kesik,w:2.5});
  }
  VIZ.yb05a_bebek = el => SEKIL.grafik(el,{vb:[550,245],vbDar:[360,245],baslik:'FiO₂ hipofaríngea medida en lactantes',
    x:{min:.2,max:1.05,ad:'Flujo de la cánula (L/min)',adimlar:[.25,.5,.75,1]},y:{min:.3,max:.75,ad:'FiO₂ media',adimlar:[.35,.45,.6,.68]},
    secenek:sec('Flujo por cánula',YB05A.bebek.map(row=>row[0]+' L/min')),
    ek:(S,p,X,Y)=>veriCizgisi(S,YB05A.bebek,1,X,Y,'basic'),
    noktalar:p=>YB05A.bebek.map(([akim,fio],i)=>({x:sayi(akim),y:sayi(fio),renk:i===Number(p.secim)?'clin':'basic'})),
    dikey:p=>[{x:sayi(YB05A.bebek[p.secim][0])}],
    okuma:p=>{const [akim,fio]=YB05A.bebek[p.secim];return `A ${akim} L/min, la FiO₂ media medida es ${fio}. Los puntos muestran cuatro mediciones distintas. [[K7 s. 2509]]`;}
  });
  function cihaz(el,ad,resim,boy,noktalar,giris) {
    return SEKIL.cizim(el,{baslik:ad,giris,gorunumler:[{ad,resim,en:1024,boy,
      noktalar:noktalar.map(([x,y,ad,metin])=>({x,y,ad,metin}))}]});
  }
  VIZ.yb05a_maske = el => cihaz(el,'Mascarilla sin reinhalación','../img/yogun/05a-maske.webp',1536,YB05A.maske,'Localice la bolsa, su conexión y la válvula espiratoria. [[K7 s. 2510]]');
  VIZ.yb05a_jet = el => cihaz(el,'Mascarilla Venturi','../img/yogun/05a-venturi.webp',1536,YB05A.jet,'Siga el recorrido desde la entrada de oxígeno hasta la ventana de arrastre de aire. [[K7 s. 2512]]');
  VIZ.yb05a_baslik = el => cihaz(el,'Campana neonatal','../img/yogun/05a-baslik.webp',512,YB05A.baslik,'Localice la entrada de gas y la abertura del cuello. [[K7 s. 2514–2515]]');
  VIZ.yb05a_akim = el => SEKIL.grafik(el,{vb:[550,290],vbDar:[360,290],baslik:'Flujo de entrada y total en la mascarilla Venturi',
    x:{min:.21,max:1.04,ad:'FiO₂ ajustada',adimlar:[.24,.4,.5,.7,.8,1]},
    y:{min:0,max:110,ad:'Flujo (L/min)',adimlar:[0,25,50,75,100]},
    secenek:sec('Ajuste de FiO₂',YB05A.venturi.map(row=>row[0])),
    dikey:p=>[{x:sayi(YB05A.venturi[p.secim][0])}],
    ek(S,p,X,Y) {
      let s=veriCizgisi(S,YB05A.venturi,2,X,Y,'basic')+veriCizgisi(S,YB05A.venturi,1,X,Y,'clin',true);
      for(const [fio,giris,toplam] of YB05A.venturi) {
        const x=X(sayi(fio)), r=fio===YB05A.venturi[p.secim][0]?6:3.5;
        s+=S.daire(x,Y(toplam),r,{renk:'basic',dolgu:'basic'})+
          yol(S,`M${x} ${Y(giris)-r}l${r} ${r}l-${r} ${r}l-${r} -${r}Z`,'paper','clin',1.5);
      }
      return s+S.t(X(.58),Y(62),'Flujo total',{renk:'basic'})+S.t(X(.56),Y(1),'Entrada de O₂',{renk:'clin'});
    },
    okuma:p=>{const [fio,giris,toplam]=YB05A.venturi[p.secim];return `FiO₂ ${fio} · Entrada mínima de O₂ ${giris} L/min · Flujo de salida total ${toplam} L/min. [[K7 s. 2512]]`;}
  });

  VIZ.yb05a_sis = el => SEKIL.sahne(el,{...kesit,baslik:'Inspiración con pieza en T',
    secenek:sec('Flujo del equipo',['Cubre la demanda','Demanda no cubierta']),
    ciz(S,t,p) {
      const yeter=p.secim==='0';
      let s=yol(S,'M14 64 H262 V98 H165 V152 H132 V98 H14Z','basic-soft','basic')+
        yol(S,'M12 61 H95 Q100 61 100 65 V98 Q100 102 95 102 H12Z','basic-soft','basic')+
        yol(S,'M128 141 H169 V155 H163 V170 H138 V155 H128Z','paper','basic');
      for(let x=19;x<95;x+=8) s+=yol(S,`M${x} 63q-4 18 0 37`,'none','basic',1);
      s+=yol(S,'M263 62 C256 62 256 100 263 100 C271 100 271 62 263 62Z','paper','basic')+
        S.akis([ [13,81],[113,81],[145,83],[149,109],[150,167] ],t,{n:11,r:3,renk:'basic'});
      if(yeter) {
        for(let j=-2;j<=2;j++) s+=S.akis([ [153,80+j*2],[241,82+j*3],[268,81+j*4],[333,78+j*10] ],t+j+3,{n:6,r:2.4,renk:'basic'});
      } else s+=S.akis([ [326,82],[263,81],[182,81],[153,92],[150,164] ],t,{n:7,r:3,renk:'clin'});
      return ortala(S,s+S.t(13,43,'Del nebulizador')+S.t(262,43,'Abertura distal',orta)+
        S.t(305,132,yeter?'Salida de niebla':'Aire ambiente',orta)+S.t(150,194,'Al paciente',orta));
    },metin:p=>p.secim==='0'?'Durante la inspiración, el flujo que excede la demanda del paciente sale por el extremo distal. La niebla sigue visible. [[K7 s. 2513–2514]]':
      'Cuando la demanda supera el flujo suministrado, la niebla distal desaparece. Puede aspirarse aire ambiente por el extremo abierto. [[K7 s. 2513–2514]]'
  });

  function darHavaYolu(S,t) {
    let s=yol(S,'M26 70 C66 66 90 66 115 79 C140 98 154 100 178 99 C204 98 215 74 239 69 Q279 65 333 71 L333 146 Q279 150 244 145 C215 141 209 123 178 123 C147 123 137 123 114 136 Q87 151 26 147Z','clin-soft','clin')+
      yol(S,'M26 78 Q84 70 113 88 C137 104 147 107 178 106 C210 107 216 82 242 78 Q287 74 333 79 L333 138 Q275 141 245 137 C213 132 211 113 177 115 C142 114 135 117 111 129 Q85 140 26 138Z','paper','clin',1.3);
    for(let j=-1;j<=1;j++) {
      const hat=[ [29,109+j*18],[88,107+j*17],[143,110+j*4],[179,111+j*2],[219,108+j*9],[270,106+j*17],[331,110+j*16] ];
      s+=S.cizgi(hat,{renk:'basic',w:1,soluk:true})+S.akis(hat,t+j+2,{renk:'basic',n:6,r:2.5});
    }
    return s+S.t(181,55,'Vía aérea superior estrechada',orta)+S.t(180,183,'He 79%  ·  O₂ 21%',orta);
  }
  function pulmonerDamar(S,t) {
    const gen=8*(1+Math.sin(t*1.5))/2;
    const ust=111-gen,alt=140+gen;
    let s=yol(S,'M143 16 V31 C141 38 102 37 100 64 C94 88 127 100 157 97 C191 105 222 93 225 67 C228 46 202 39 186 33 V16','basic-soft','basic')+
      yol(S,`M26 106 C86 105 97 ${ust} 147 ${ust} S268 106 334 106 V147 C274 147 248 ${alt} 174 ${alt} S80 148 26 148Z`,'crit-soft','crit')+
      kanda(S,t,[ [35,127],[136,126],[222,126],[321,127] ],7,.12);
    for(let j=0;j<3;j++) s+=S.akis([ [150+j*13,42],[147+j*15,71],[143+j*17,ust] ],t,{n:3,renk:'clin',r:2.6});
    return s+S.t(14,61,'NO inhalado')+S.t(177,185,'Vasodilatación pulmonar',orta);
  }
  function basincOdasi(S,t) {
    let s=yol(S,'M45 135 C12 133 10 68 45 59 Q53 56 68 56 H288 C343 52 350 144 293 145 H67 Q53 145 45 135Z','basic-soft','basic',3)+
      yol(S,'M58 64 C24 75 29 128 61 136 H286 C330 136 335 65 288 64Z','paper','basic')+
      yol(S,'M59 144 L54 158 H75 L82 144 M277 145 L284 158 H303 L296 144','basic-soft','basic')+
      yol(S,'M73 123 H288 L298 130 H64Z','muted','muted')+
      yol(S,'M80 118 Q75 108 83 103 Q92 96 104 104 L111 105 L116 112 Q132 113 145 105 Q176 96 204 109 L244 113 L266 116 L279 111 Q288 109 286 121 H95Z','clin-soft','clin');
    for(let x=87;x<279;x+=43) s+=S.akis([ [x,69],[x+8,78],[x+9,92] ],t,{renk:'basic',n:2,r:2.5});
    return s+S.t(180,35,'Cámara hiperbárica monoplaza',orta)+S.t(180,190,'Presurización con O₂',orta);
  }
  VIZ.yb05a_gaz = el => SEKIL.sahne(el,{...kesit,baslik:'Lugares de acción de los gases medicinales',
    secenek:sec('Gas',YB05A.gaz.map(r=>r[0])),
    ciz:(S,t,p)=>ortala(S,[darHavaYolu,pulmonerDamar,basincOdasi][p.secim](S,t)),
    metin:p=>YB05A.gaz[p.secim][3]+[
      ' En la obstrucción parcial de la vía aérea superior, la baja densidad puede reducir el trabajo respiratorio. [[K7 s. 2505]]',
      '', ' La cámara monoplaza suele presurizarse con oxígeno puro. [[K7 s. 2515]]'
    ][p.secim]
  });

  VIZ.yb05a_atel = el => SEKIL.sahne(el,{...kesit,baslik:'Del lavado de nitrógeno al colapso',
    secenek:sec('Fase',YB05A.atel.map(row=>row[0])),
    ciz(S,t,p) {
      const i=Number(p.secim), yukseklik=[1,.59,.12][i], taban=132;
      let s='<g transform="translate(0 -11)">'+yol(S,'M34 111 C77 111 74 142 134 147 C201 155 239 145 273 130 Q309 116 335 125 L335 146 Q308 140 278 154 C226 178 166 179 123 168 C67 156 65 138 34 136Z','crit-soft','crit')+
        kanda(S,t,[ [41,124],[74,136],[105,151],[147,160],[191,163],[230,157],[273,143],[307,134],[328,136] ],8,.10)+'</g>';
      const boyun=taban-105*yukseklik;
      s+=yol(S,`M147 14 L147 ${boyun} M180 14 L180 ${boyun}`,'none','basic')+
        `<g transform="translate(0 ${taban*(1-yukseklik)}) scale(1 ${yukseklik})">`+
        yol(S,'M147 27 C146 46 124 36 106 53 C82 74 94 99 110 109 C125 132 155 135 177 131 C212 137 245 122 247 99 C264 73 239 49 215 47 C195 40 181 44 180 27','basic-soft','basic')+
        yol(S,'M100 80 Q96 104 119 113 M135 124 Q154 132 174 125 M202 127 Q230 121 236 105','none','basic',1)+'</g>';
      if(i===0) {
        s+=S.akis([ [156,22],[155,50],[138,72],[129,94] ],t,{renk:'basic',n:4,r:3.5})+
          S.akis([ [205,99],[191,71],[172,49],[172,16] ],t,{renk:'clin',n:3,r:3.5})+
          S.t(113,25,'O₂ ↓',{renk:'basic'})+S.t(195,25,'N₂ ↑',{renk:'clin'});
      } else if(i===1) {
        for(let j=0;j<3;j++) s+=S.akis([ [133+j*25,95],[135+j*25,121],[140+j*25,154] ],t,{renk:'basic',n:3,r:3});
        s+=S.t(227,81,'Absorción de O₂',orta);
      } else s+=S.t(245,91,'Alvéolo colapsado',orta);
      return ortala(S,s+S.t(180,195,i===2?'Cortocircuito: sin ventilación, la perfusión continúa':'Flujo sanguíneo capilar pulmonar →',orta));
    },metin:p=>YB05A.atel[p.secim][3]
  });
})();
