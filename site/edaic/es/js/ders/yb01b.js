(function () {
  'use strict';
  const VIZ = window.VIZ;
  const tr = (n, d = 2) => n.toLocaleString('es-ES', {maximumFractionDigits: d});
  const merkez = {a:'middle', c:'b'};
  const kucuk = {a:'middle', c:'k'};
  const secim = id => ({
    id:'dal', ad:'Situación clínica',
    liste:YB01B_DALLAR[id].map((d,i) => ({d:String(i), ad:d.ad}))
  });
  const yorum = (id,p) => YB01B_DALLAR[id][+p.dal].metin;
  const yol = (S,d,dolgu,renk,w=2) =>
    '<path d="'+d+'" fill="'+S.renk(dolgu)+'" stroke="'+S.renk(renk)+'" stroke-width="'+w+'" stroke-linejoin="round" stroke-linecap="round"/>';
  const grup = (donusum, ic) => '<g transform="'+donusum+'">'+ic+'</g>';
  const soluk = (acik, ic) => acik ? ic : '<g opacity=".34">'+ic+'</g>';
  const n1 = v => (Math.round(v*10)/10).toFixed(1);

  // Noktalardan yumuşak kapalı eğri (hücre zarı gibi düzensiz konturlar için).
  function kapali(pts) {
    const n = pts.length, orta = i => [(pts[i][0]+pts[(i+1)%n][0])/2, (pts[i][1]+pts[(i+1)%n][1])/2];
    const b = orta(n-1);
    let d = 'M'+n1(b[0])+' '+n1(b[1]);
    for (let i=0;i<n;i++) { const q = orta(i); d += ' Q'+n1(pts[i][0])+' '+n1(pts[i][1])+' '+n1(q[0])+' '+n1(q[1]); }
    return d+'Z';
  }
  function hucreYolu(cx,cy,r,faz) {
    const pts = [];
    for (let i=0;i<10;i++) {
      const a = i/10*Math.PI*2, rr = r*(1+.08*Math.sin(3*a+faz)+.05*Math.cos(5*a+2*faz));
      pts.push([cx+rr*Math.cos(a), cy+rr*.8*Math.sin(a)]);
    }
    return kapali(pts);
  }
  function hucre(S,cx,cy,r,faz) {
    return yol(S,hucreYolu(cx,cy,r,faz),'warn-soft','warn',2)+
      '<ellipse cx="'+n1(cx-r*.12)+'" cy="'+n1(cy+r*.05)+'" rx="'+n1(r*.3)+'" ry="'+n1(r*.24)+'" fill="'+S.renk('warn')+'" opacity=".45"/>';
  }
  // Serum torbası: askı, gövde, sıvı düzeyi, port, damla odası ve set.
  function torba(S,x,y,s,{dolu=.8,sivi='basic-soft',renk='basic',na=0}={}) {
    const ust=-44, alt=30, L=alt-(alt-ust)*S.clamp(dolu,0,1);
    const govde='M-22 -40 Q-22 -48 -14 -48 H14 Q22 -48 22 -40 V24 Q22 34 10 38 L4 40 H-4 L-10 38 Q-22 34 -22 24Z';
    const sv='M-21 '+n1(L)+' H21 V24 Q21 33 10 37 L4 39 H-4 L-10 37 Q-21 33 -21 24Z';
    let ic = yol(S,'M-7 -60 H7 V-48 H-7Z','paper',renk,1.5)+'<circle cx="0" cy="-55" r="2.4" fill="'+S.renk('paper')+'" stroke="'+S.renk(renk)+'"/>'+
      yol(S,govde,'paper','none')+(dolu>0?yol(S,sv,sivi,'none'):'');
    const yer=[ [-12,12],[2,20],[12,4],[-6,-4],[9,-16],[-13,-20],[0,-30],[13,26] ];
    for (let j=0;j<na;j++) if (yer[j][1]>L+3) ic += '<circle cx="'+yer[j][0]+'" cy="'+yer[j][1]+'" r="3" fill="'+S.renk('clin')+'"/>';
    ic += yol(S,govde,'none',renk,2.2)+yol(S,'M14 -34 H19 M14 -20 H19 M14 -6 H19 M14 8 H19','none',renk,1.2)+
      yol(S,'M-4 40 H4 V49 H-4Z','paper',renk,1.5)+yol(S,'M-6 49 H6 V63 Q6 68 0 68 Q-6 68 -6 63Z','paper',renk,1.5)+
      yol(S,'M0 68 V86','none',renk,2);
    return grup('translate('+n1(x)+' '+n1(y)+') scale('+s+')',ic);
  }
  // Su bardağı; yasak=true ise üzerinde kısıtlama işareti.
  function bardak(S,x,y,s,yasak) {
    let ic = yol(S,'M-13.4 -6 Q0 -3 13.4 -6 L10.8 25 Q10.4 29 7 29 H-7 Q-10.4 29 -10.8 25Z','basic-soft','none')+
      yol(S,'M-15 -27 L15 -27 L11 26 Q10.5 30 7 30 H-7 Q-10.5 30 -11 26Z','none','muted',2)+
      yol(S,'M-13.4 -6 Q0 -3 13.4 -6','none','basic',1.6);
    if (yasak) ic += '<circle cx="0" cy="1" r="31" fill="none" stroke="'+S.renk('crit')+'" stroke-width="3.5"/>'+yol(S,'M-21 23 L21 -21','none','crit',3.5);
    return grup('translate('+n1(x)+' '+n1(y)+') scale('+s+')',ic);
  }
  function kapsul(S,x,y,s) {
    return grup('translate('+n1(x)+' '+n1(y)+') scale('+s+') rotate(-35)',
      yol(S,'M0 -9 H-13 A9 9 0 0 0 -13 9 H0Z','warn-soft','warn')+yol(S,'M0 -9 H13 A9 9 0 0 1 13 9 H0Z','paper','warn'));
  }
  function tablet(S,x,y,s) {
    const bir = (dx,dy) => '<circle cx="'+dx+'" cy="'+dy+'" r="12" fill="'+S.renk('ok-soft')+'" stroke="'+S.renk('ok')+'" stroke-width="2"/>'+yol(S,'M'+(dx-8)+' '+dy+' H'+(dx+8),'none','ok',1.6);
    return grup('translate('+n1(x)+' '+n1(y)+') scale('+s+')',bir(-7,6)+bir(8,-6));
  }
  // Damar kesiti: lümen yarıçapı damar içi hacimle değişir, kesikli halka normal boyuttur.
  function damar(S,x,y,hacim,t) {
    const R0=15, R=R0*Math.sqrt(hacim);
    let s = '<circle cx="'+n1(x)+'" cy="'+n1(y)+'" r="'+(R0+5)+'" fill="none" stroke="'+S.renk('muted')+'" stroke-dasharray="3 3"/>'+
      S.daire(x,y,R+5,{dolgu:'paper',renk:'crit',w:2})+S.daire(x,y,R,{dolgu:'crit-soft',renk:'crit',w:1});
    for (let j=0;j<3;j++) {
      const a=t*.8+j*2.1, rr=R*.48;
      s += '<ellipse cx="'+n1(x+rr*Math.cos(a))+'" cy="'+n1(y+rr*Math.sin(a))+'" rx="3.6" ry="2.2" fill="'+S.renk('crit')+'" opacity=".7"/>';
    }
    return s;
  }
  // Koronal böbrek kesiti: korteks, medüller piramitler, pelvis ve üreter.
  function bobrek(S,x,y,s=1) {
    let ic = yol(S,'M15 -65 C-51 -96 -92 -32 -77 30 C-67 84 -9 82 18 47 C36 22 5 21 1 6 C-5 -12 23 -14 31 -38 Q39 -56 15 -65Z','clin-soft','clin',3);
    for (const a of [-75,-35,5,45,82]) {
      ic += '<g transform="rotate('+a+' -8 1)">'+yol(S,'M-59 -10 Q-65 -1 -59 10 Q-42 10 -24 4 Q-19 2 -24 0 Q-39 -6 -59 -10Z','clin','none')+'</g>';
    }
    ic += yol(S,'M-23 -18 Q-7 -7 3 -12 L15 -22 Q13 -8 6 -1 Q27 -3 31 14 L50 60 L40 65 L22 20 Q17 9 2 10 Q-11 14 -19 24 L-13 7 L-28 2 L-12 -1Z','warn-soft','warn');
    return grup('translate('+n1(x)+' '+n1(y)+') scale('+s+')',ic);
  }
  // Basit eksen takımı (sahne içindeki küçük grafikler için).
  function eksen(S,{x0,y0,w,h,xr,yr,xt,yt,xad,yad}) {
    const X = v => x0+(v-xr[0])/(xr[1]-xr[0])*w, Y = v => y0+h-(v-yr[0])/(yr[1]-yr[0])*h;
    let s = '';
    xt.forEach(v => { s += '<line x1="'+n1(X(v))+'" x2="'+n1(X(v))+'" y1="'+y0+'" y2="'+(y0+h)+'" class="sk-izgara"/>'+S.t(X(v),y0+h+18,tr(v),{a:'middle',c:'k m'}); });
    yt.forEach(v => { s += '<line x1="'+x0+'" x2="'+(x0+w)+'" y1="'+n1(Y(v))+'" y2="'+n1(Y(v))+'" class="sk-izgara"/>'+S.t(x0-7,Y(v)+5,tr(v),{a:'end',c:'k m'}); });
    s += '<path d="M'+x0+' '+y0+'V'+(y0+h)+'H'+(x0+w)+'" class="sk-eksen"/>'+
      S.t(x0+w/2,y0+h+38,xad,kucuk)+S.t(x0-(S.dar?38:44),y0+h/2,yad,{a:'middle',c:'k',r:-90});
    return {X,Y,s};
  }

  VIZ.yb01b_hiper = el => SEKIL.cizim(el, {
    baslik:'Sodio unido en los tejidos', giris:'La concentración plasmática de Na⁺ no refleja por sí sola el depósito total de sodio. [[K7 s. 2147–2149]]',
    gorunumler:[{ad:'Cortes de tejido',resim:'../img/yogun/01b-depolar.webp',en:1024,boy:683,noktalar:[
      {x:186,y:381,ad:'Piel',metin:'El sodio unido a proteoglucanos en la piel puede intercambiarse con el sodio de la solución. [[K7 s. 2148–2149]]'},
      {x:726,y:333,ad:'Hueso',metin:'El hueso es uno de los tejidos en los que se almacena el sodio corporal total. [[K7 s. 2147–2149]]'},
      {x:845,y:609,ad:'Cartílago articular',metin:'En el cartílago, el sodio también puede encontrarse unido a proteoglucanos. [[K7 s. 2148–2149]]'}
    ]}]
  });
  VIZ.yb01b_di = el => SEKIL.cizim(el, {
    baslik:'Respuesta a la ADH en el conducto colector', giris:'Que la orina se concentre tras administrar ADH exógena indica que el túbulo responde a la hormona. [[K7 s. 2150]]',
    gorunumler:[{ad:'Conducto colector abierto longitudinalmente',resim:'../img/yogun/01b-toplayici-kanal.webp',en:1024,boy:525,noktalar:[
      {x:661,y:350,ad:'Epitelio tubular',metin:'En la DI nefrogénica, aunque circule ADH, la respuesta de los túbulos a la hormona es insuficiente. [[K7 s. 2150]]'},
      {x:475,y:215,ad:'Luz tubular',metin:'En la DI central, la osmolalidad urinaria aumenta cuando se administra la ADH que falta. [[K7 s. 2150]]'}
    ]},{ad:'Efecto de la ADH en la célula principal',resim:'../img/yogun/01b-esas-hucre.webp',en:1024,boy:683,noktalar:[
      {x:181,y:239,ad:'Capilar peritubular',metin:'La ADH circulante llega a los túbulos renales por la sangre. [[K7 s. 2149]]'},
      {x:355,y:285,ad:'Receptor basolateral de ADH',metin:'En la DI nefrogénica, aunque la secreción de ADH sea normal, la respuesta del túbulo a la hormona es insuficiente. [[K7 s. 2150]]'},
      {x:541,y:298,ad:'Vesículas con canales de agua',metin:'Las estructuras moradas representan los canales de agua. En la DI nefrogénica, aunque la ADH sea normal, el túbulo no responde a la hormona y la orina no puede concentrarse. [[K7 s. 2150]]'},
      {x:739,y:269,ad:'Canales de agua apicales',metin:'La respuesta del túbulo a la ADH permite concentrar la orina. Si la respuesta se altera, la orina permanece diluida. [[K7 s. 2149–2150]]'},
      {x:869,y:340,ad:'Luz tubular',metin:'En la DI central, la osmolalidad urinaria aumenta cuando se administra la ADH que falta. [[K7 s. 2150]]'}
    ]}]
  });

  // Hacim durumuna göre üç dallı tedavi algoritması (karar eşkenar dörtgeni, damar kesiti, sıvı/ilaç simgeleri).
  function algoritma(el,id,{ust,soru,kolon,alt}) {
    return SEKIL.sahne(el,{baslik:ust,vb:[600,416],vbDar:[360,490],hareket:true,sure:6,secenek:secim(id),
      ciz(S,t,p) {
        const k=+p.dal, W=S.w, d=S.dar, cx=[W*.17,W*.5,W*.83], dy=76, rx=d?96:124, ry=32, y1=132;
        let svg=S.t(W/2,22,ust,merkez)+S.ok([ [W/2,30],[W/2,dy-ry-1] ],{renk:'clin',w:2})+
          S.cizgi([ [W/2-rx,dy],[W/2,dy-ry],[W/2+rx,dy],[W/2,dy+ry],[W/2-rx,dy] ],{renk:'clin',dolgu:'clin-soft',w:2})+
          S.t(W/2,dy+6,soru,merkez);
        const iz=[
          [ [W/2-rx,dy],[cx[0],dy],[cx[0],y1] ], [ [W/2,dy+ry],[W/2,y1] ], [ [W/2+rx,dy],[cx[2],dy],[cx[2],y1] ]
        ];
        kolon.forEach((c,i) => {
          const sec=i===k, x=cx[i], o=d?26:36, s=d?.5:.6;
          svg += S.ok(iz[i],{renk:sec?'clin':'muted',w:sec?3:1.4})+(sec?S.akis(iz[i],t,{renk:'clin',n:3,hiz:.4,r:4}):'');
          let ic = damar(S,x,158,c.hacim,t)+S.t(x,206,c.bas,merkez)+S.t(x,224,c.alt,kucuk);
          ic += c.ikon(S,x,o,s);
          ic += S.t(x,d?382:358,c.yazi,{a:'middle',c:'k',lh:d?18:16});
          svg += soluk(sec,ic);
        });
        if (alt) svg += S.t(W/2,d?452:408,d?alt[1]:alt[0],{a:'middle',c:'k',renk:'muted',lh:18});
        return svg;
      },metin:p=>yorum(id,p)
    });
  }
  VIZ.yb01b_su = el => algoritma(el,'su',{
    ust:'Hipernatremia · Na⁺ >145 mEq/L', soru:'¿Volemia?',
    kolon:[
      {hacim:.55, bas:'Hipovolemia', alt:'Depósito de Na⁺ ↓', yazi:['1 Isotónico','2 Hipotónico'],
        ikon:(S,x,o,s)=>torba(S,x-o,292,s,{sivi:'clin-soft',renk:'clin',na:8})+torba(S,x+o,292,s,{dolu:.65,na:2})},
      {hacim:1, bas:'Euvolemia', alt:'Depósito de Na⁺ =', yazi:['Agua enteral','/ dextrosa al 5%'],
        ikon:(S,x,o,s)=>bardak(S,x-o,300,s*1.5)+torba(S,x+o,292,s,{dolu:.75})},
      {hacim:1.5, bas:'Hipervolemia', alt:'Depósito de Na⁺ ↑', yazi:['Diurético +','Dextrosa al 5%'],
        ikon:(S,x,o,s)=>kapsul(S,x-o,300,s*1.8)+torba(S,x+o,292,s,{dolu:.75})}
    ],
    alt:['Déficit de agua cubierto en 48 h · descenso del Na⁺ ≤0,5 mEq/L/h',['Déficit de agua cubierto en 48 h','Descenso del Na⁺ ≤0,5 mEq/L/h']]
  });
  VIZ.yb01b_su_res = el => SEKIL.cizim(el, {
    baslik:'Administración de líquidos por vía intravenosa y enteral',
    gorunumler:[{ad:'Administración de líquidos a pie de cama',resim:'../img/yogun/01b-sivi-yolu.webp',en:1024,boy:683,noktalar:[
      {x:380,y:116,ad:'Bolsa de líquido isotónico',metin:'En la hipernatremia hipovolémica, el volumen plasmático se corrige primero con líquido isotónico. [[K7 s. 2151]]'},
      {x:545,y:112,ad:'Bolsa de dextrosa al 5% en agua',metin:'Si el déficit de agua se cubre por vía intravenosa, puede usarse dextrosa al 5% en agua. [[K7 s. 2151]]'},
      {x:536,y:325,ad:'Bomba de infusión volumétrica',metin:'En el ejemplo del libro con un déficit de 5,3 L, la velocidad de la infusión de 48 horas es de unos 110 mL/h. [[K7 s. 2153]]'},
      {x:820,y:496,ad:'Jeringa enteral y conexión nasogástrica',metin:'En el paciente adecuado, se prefiere la vía enteral para el agua libre. [[K7 s. 2151]]'},
      {x:767,y:435,ad:'Recipiente graduado',metin:'En el ejemplo del libro, el agua enteral se da en pequeñas porciones repartidas en 48 horas. [[K7 s. 2153]]'}
    ]}]
  });
  VIZ.yb01b_tedavi = el => algoritma(el,'tedavi',{
    ust:'Hiponatremia hipotónica', soru:'¿Na⁺ total?',
    kolon:[
      {hacim:.55, bas:'Disminuido', alt:'Hipovolemia', yazi:['Solución salina isotónica','Na⁺ urinario >20','o <10'],
        ikon:(S,x,o,s)=>torba(S,x,292,s,{sivi:'clin-soft',renk:'clin',na:8})},
      {hacim:1, bas:'Normal', alt:'Euvolemia', yazi:['Limitar agua','± hormona','Na⁺ urinario >20'],
        ikon:(S,x,o,s)=>bardak(S,x-o,296,s*1.5,true)+tablet(S,x+o,300,s*1.6)},
      {hacim:1.5, bas:'Aumentado', alt:'Edema', yazi:['Limitar agua','± diurético','Na⁺ urinario <20'],
        ikon:(S,x,o,s)=>bardak(S,x-o,296,s*1.5,true)+kapsul(S,x+o,300,s*1.8)}
    ],
    alt:['Al corregirse el déficit de volumen, la diuresis acuosa espontánea normaliza el Na⁺ plasmático',['Al corregirse el déficit de volumen','comienza la diuresis acuosa espontánea']]
  });

  // SIADH ve serebral tuz kaybı: aynı laboratuvar, farklı damar içi hacim ve tedavi.
  VIZ.yb01b_noral = el => SEKIL.sahne(el,{
    baslik:'SIADH y pérdida cerebral de sal',vb:[600,340],vbDar:[360,520],hareket:true,sure:8,dongu:true,secenek:secim('noral'),
    ciz(S,t,p) {
      const tuz=+p.dal===1, d=S.dar, r=tuz?10:20, vy=54, W=S.w;
      const x0=d?8:16, x1=d?W-8:W*.66;
      // Boyuna damar kesiti
      let svg='<path d="M'+x0+' '+(vy-17)+' H'+x1+' M'+x0+' '+(vy+17)+' H'+x1+'" stroke="'+S.renk('muted')+'" stroke-dasharray="4 4" fill="none"/>'+
        yol(S,'M'+x0+' '+(vy-r)+' H'+x1+' V'+(vy+r)+' H'+x0+'Z','crit-soft','none')+
        yol(S,'M'+x0+' '+(vy-r-3)+' H'+x1+' M'+x0+' '+(vy+r+3)+' H'+x1,'none','crit',5)+
        S.akis([ [x0,vy],[x1,vy] ],t,{renk:'crit',n:7,hiz:.18,r:3.4});
      const kx=d?96:150, ky=200, ks=d?.82:.95;
      // Renal arter dalı damardan hilusa iner
      const ax=kx+(d?60:72);
      svg += yol(S,'M'+ax+' '+(vy+r)+' Q'+ax+' '+(ky-40)+' '+(kx+20)+' '+(ky-10),'none','crit',5)+bobrek(S,kx,ky,ks);
      // Üreter ve idrar torbası
      const bx=d?270:360, by=d?226:232, dolum=(t%8)/8, akim=tuz?1:.45;
      const ux=kx+44*ks, uy=ky+62*ks;
      const ur=[ [ux,uy],[ux+20,uy+38],[bx-40,uy+38],[bx-40,by-56],[bx,by-56],[bx,by-44] ];
      svg += S.cizgi(ur,{renk:'warn',w:4})+S.akis(ur,t,{renk:'clin',n:tuz?6:3,hiz:.25*akim+.1,r:3.2});
      const L=26-70*Math.min(1,.15+dolum*akim);
      svg += grup('translate('+bx+' '+by+')',
        yol(S,'M-30 -40 H30 V22 Q30 34 18 36 H-18 Q-30 34 -30 22Z','paper','none')+
        yol(S,'M-28 '+n1(Math.max(-38,L))+' H28 V22 Q28 32 18 34 H-18 Q-28 32 -28 22Z','warn-soft','none')+
        [ [-14,20],[8,26],[16,8],[-6,4],[-18,-10],[10,-14] ].slice(0,tuz?6:4).map(q=>q[1]>L+4?'<circle cx="'+q[0]+'" cy="'+q[1]+'" r="3" fill="'+S.renk('clin')+'"/>':'').join('')+
        yol(S,'M-30 -40 H30 V22 Q30 34 18 36 H-18 Q-30 34 -30 22Z','none','warn',2.2)+
        yol(S,'M18 -30 H26 M18 -14 H26 M18 2 H26 M18 18 H26','none','warn',1.2)+
        yol(S,'M-4 36 V48 H4 V36','paper','warn',1.5));
      svg += S.t(bx,by+68,tuz?'Poliuria':'Orina',merkez);
      // ADH etkisi: su böbrekten damara geri döner (SIADH)
      if (!tuz) {
        const gs=[ [kx-30,ky-40],[kx-46,ky-90],[kx-46,vy+r+4] ];
        svg += S.ok(gs,{renk:'basic',w:2})+S.akis(gs,t,{renk:'basic',n:3,hiz:.35,r:3.6})+
          (d?S.t(kx-38,ky-104,['Se reabsorbe','agua'],{c:'k',renk:'basic'}):S.t(kx-56,ky-72,['Se reabsorbe agua','(ADH)'],{a:'end',c:'k',renk:'basic'}));
      } else {
        svg += S.t(ux+22,uy+60,d?'Pérdida de Na⁺':'Pérdida de Na⁺ y agua',{a:'start',c:'k',renk:'clin'});
      }
      svg += S.t(d?W-10:x1,vy-r-12,tuz?'Volumen intravascular ↓':'Volumen normal o algo ↑',{a:'end',c:'b',renk:tuz?'crit':'ink'});
      // Ortak laboratuvar ve tedavi
      const lab=[ ['Osm sérica','↓'],['Osm urinaria','↑'],['Na⁺ urinario','↑'] ];
      const lx=d?20:W*.72, ly=d?344:110;
      lab.forEach((l,i)=>{
        const yy=d?ly:ly+i*30, xx=d?lx+i*112:lx;
        svg += S.t(xx,yy,l[0],{c:'k'})+S.t(xx+(d?88:110),yy,l[1],{a:'end',c:'b',renk:'clin'});
      });
      svg += S.t(d?20:lx,d?370:206,'Hallazgos comunes',{c:'k m'});
      const tx=d?70:W*.78, ty=d?440:270;
      svg += (tuz?torba(S,tx,ty-6,.6,{sivi:'clin-soft',renk:'clin',na:8}):bardak(S,tx,ty,1.2,true))+
        S.t(tx+(d?50:44),ty-6,tuz?['Volumen y Na⁺','0,9% / hipertónica']:['Restringir','agua libre'],{c:'b',lh:18});
      return svg;
    },metin:p=>yorum('noral',p)
  });

  VIZ.yb01b_beyin = el => SEKIL.sahne(el,{
    baslik:'Movimiento de agua en la célula cerebral',vb:[600,260],vbDar:[360,260],
    hareket:true,sure:6,secenek:secim('beyin'),
    ciz(S,t,p) {
      const k=+p.dal, x=S.w/2, y=125, u=Math.min(t/4,1);
      const olcek=[1-.26*u,.74+.26*u,1+.19*u][k];
      const govde='M-65 -22 Q-48 -23 -66 -56 Q-31 -37 -14 -44 Q4 -47 21 -73 Q15 -43 39 -39 Q53 -38 77 -48 Q48 -24 57 -6 Q65 12 86 19 Q55 16 48 30 Q39 44 48 62 Q19 42 3 47 Q-16 48 -37 67 Q-26 44 -45 36 Q-59 29 -84 36 Q-60 14 -64 -1 Q-68 -11 -85 -18Z';
      let svg='<g transform="translate('+x+' '+y+')">';
      svg+= '<g opacity=".42" stroke-dasharray="4 4">'+yol(S,govde,'none','muted')+'</g>';
      svg+='<g transform="scale('+olcek+')">'+yol(S,govde,'basic-soft','basic',3)+
        '<ellipse cx="-5" cy="3" rx="18" ry="14" fill="'+S.renk('basic')+'" opacity=".55"/>';
      const n=k===0?5:k===1?5+Math.floor(10*u):15;
      for(let j=0;j<n;j++) {
        const a=j*2.4;
        svg+=S.daire(36*Math.cos(a),28*Math.sin(a),2.9,{dolgu:'clin',renk:'clin'});
      }
      svg+='</g></g>';
      for(const yan of [-1,1]) {
        const iz=[ [x+yan*53*olcek,y],[x+yan*(S.dar?146:197),y] ];
        if(k!==0) iz.reverse();
        svg+=S.ok(iz,{renk:'accent'})+S.akis(iz,t,{renk:'accent',n:3,hiz:.32});
      }
      return svg+S.t(x,23,['Pérdida aguda de agua','Adaptación a las 24–48 h','Edema en la corrección rápida'][k],merkez)+
        S.t(x,229,'Borde discontinuo: volumen normal inicial',{a:'middle',c:'k'})+
        S.t(x,249,'Puntos: solutos intracelulares',{a:'middle',c:'k',renk:'clin'});
    },metin:p=>yorum('beyin',p)
  });

  // Doku penceresi: kapiller (plazma), interstisyum (hücre dışı sıvı) ve hücreler (hücre içi sıvı).
  VIZ.yb01b_hacim = el => SEKIL.sahne(el,{
    baslik:'Cambio relativo de agua y sodio',vb:[600,316],vbDar:[360,486],hareket:true,sure:8,secenek:secim('hacim'),
    ciz(S,t,p) {
      const k=+p.dal, d=S.dar, u=Math.min(t/4,1), ease=u*u*(3-2*u);
      const hedef=[.72,1.08,1.6][k], vol=1+(hedef-1)*ease;
      const naHedef=[10,16,24][k], naN=Math.round(16+(naHedef-16)*ease);
      const x0=d?10:16, x1=d?S.w-10:388, yc=52, rc=13*Math.sqrt(vol);
      const it=yc+18, H=96*vol, ib=it+H;
      let svg = S.t(x0,20,'Corte de tejido',{c:'b'});
      // interstisyum
      svg += yol(S,'M'+x0+' '+n1(it)+' H'+x1+' V'+n1(ib)+' Q'+((x0+x1)/2)+' '+n1(ib+8)+' '+x0+' '+n1(ib)+'Z','basic-soft','basic',1.2)+
        '<path d="M'+x0+' '+(it+96)+' H'+x1+'" stroke="'+S.renk('muted')+'" stroke-dasharray="4 4" fill="none"/>';
      // kapiller
      svg += yol(S,'M'+x0+' '+n1(yc-rc)+' H'+x1+' V'+n1(yc+rc)+' H'+x0+'Z','crit-soft','none')+
        yol(S,'M'+x0+' '+n1(yc-rc-2)+' H'+x1+' M'+x0+' '+n1(yc+rc+2)+' H'+x1,'none','crit',4)+
        S.akis([ [x0,yc],[x1,yc] ],t,{renk:'crit',n:6,hiz:.15,r:3});
      // hücreler: hipotonik ortamda hepsi biraz şişer
      const n=d?4:5, adim=(x1-x0)/n, cr=Math.min(22,H*.36)*(1+.1*ease);
      const cy=it+H/2;
      for (let i=0;i<n;i++) {
        const cx=x0+adim*(i+.5);
        svg += '<path d="'+hucreYolu(cx,cy,Math.min(22,H*.36),i)+'" fill="none" stroke="'+S.renk('muted')+'" stroke-dasharray="3 3"/>'+hucre(S,cx,cy,cr,i);
        if (t<5) svg += S.akis([ [cx+adim*.5,cy-cr*.2],[cx+cr*.7,cy] ],t,{renk:'basic',n:1,hiz:.5,r:2.6});
      }
      // Na⁺ hücre dışında, hücreler arasındaki boşluklarda
      for (let j=0;j<naN;j++) {
        const gx=x0+adim*((j%n)+1)-(j%n===n-1?adim*.5:0), sat=Math.floor(j/n);
        const xx=(j%n===n-1)?x0+adim*.06+6:gx+((sat%2)?-6:6);
        const yy=it+8+((sat*29+j*7)%Math.max(10,H-14));
        svg += '<circle cx="'+n1(xx)+'" cy="'+n1(yy)+'" r="3.2" fill="'+S.renk('clin')+'"/>';
      }
      const mek=[d?'ADH ↑ · déficit de volumen 5–10%':'ADH ↑ al acercarse el déficit de volumen al 5–10%',d?'Sin edema ni hipovolemia':'Sin edema ni hipovolemia',d?'ADH ↑ · dilución distal ↓':'ADH ↑ · poco líquido llega al segmento de dilución distal'][k];
      svg += S.t(x0,ib+28,mek,{c:'k',renk:'muted'});
      // Çubuklar: toplam Na⁺, hücre dışı hacim ve plazma [Na⁺]
      const deg=[ [[.62,1,1.5][k],'Na⁺ total'],[hedef,'Vol. de LEC'],[[.86,.93,.94][k],'[Na⁺] plasmático'] ];
      const bx=d?14:420, bw=d?S.w-28:170, by=d?330:70, aralik=d?48:62, olc=bw/1.7;
      deg.forEach(([v,ad],i) => {
        const vv=1+(v-1)*ease, yy=by+i*aralik;
        svg += S.t(bx,yy,ad,{c:'k'})+S.t(bx+bw,yy,v>1.02?'↑':v<.98?'↓':'≈',{a:'end',c:'b',renk:i===2?'crit':'clin'})+
          '<rect x="'+bx+'" y="'+(yy+8)+'" width="'+bw+'" height="14" rx="7" fill="'+S.renk('line')+'" opacity=".45"/>'+
          '<rect x="'+bx+'" y="'+(yy+8)+'" width="'+n1(vv*olc)+'" height="14" rx="7" fill="'+S.renk(i===2?'crit':i===1?'basic':'clin')+'"/>'+
          '<path d="M'+n1(bx+olc)+' '+(yy+4)+' V'+(yy+26)+'" stroke="'+S.renk('ink')+'" stroke-width="2"/>';
      });
      svg += S.t(bx,by+3*aralik,'Línea vertical: inicio (esquemático)',{c:'k',renk:'muted'});
      return svg;
    },metin:p=>yorum('hacim',p)
  });

  VIZ.yb01b_idrar = el => SEKIL.sahne(el,{
    baslik:'Paso de iones del riñón a la orina',vb:[600,242],vbDar:[360,242],hareket:true,sure:8,secenek:secim('idrar'),
    ciz(S,t,p) {
      const k=+p.dal, x=S.w/2-54;
      let svg=bobrek(S,x,102);
      const iz=[ [x+42,158],[x+54,182],[x+90,182] ];
      svg+=S.ok(iz,{renk:'clin'})+S.akis(iz,t,{renk:'clin',n:k===1?1:4,hiz:.33});
      const bilgi=[['Na⁺ >20 mEq/L'],['Na⁺ &lt;10 mEq/L'],['Na⁺ puede ser >20','Cl⁻ &lt;10 mEq/L']][k];
      return svg+S.t(x-24,213,'Riñón',{a:'middle',c:'b'})+
        S.t(x+113,82,'Orina',{a:'middle',c:'b'})+S.t(x+113,110,bilgi,{a:'middle',lh:23})+
        S.t(S.w/2,238,k===2?'El Na⁺ se elimina junto con el bicarbonato.':'Puntos: eliminación urinaria de Na⁺ (esquemático)',{a:'middle',c:'k'});
    },metin:p=>yorum('idrar',p)
  });

  // Su açığı: eğri + iki su tankı (normal ve şimdiki toplam vücut suyu).
  function silindir(S,x,taban,w,h,dolgu,renk,kesik) {
    const a=w/2, ust=taban-h;
    return '<path d="M'+n1(x-a)+' '+n1(ust)+' V'+n1(taban)+' A'+a+' 6 0 0 0 '+n1(x+a)+' '+n1(taban)+' V'+n1(ust)+'" fill="'+S.renk(dolgu)+'" stroke="'+S.renk(renk)+'" stroke-width="2"'+(kesik?' stroke-dasharray="5 4"':'')+'/>'+
      '<ellipse cx="'+n1(x)+'" cy="'+n1(ust)+'" rx="'+a+'" ry="6" fill="'+S.renk(kesik?'paper':dolgu)+'" stroke="'+S.renk(renk)+'" stroke-width="2"'+(kesik?' stroke-dasharray="5 4"':'')+'/>';
  }
  VIZ.yb01b_acik = el => SEKIL.sahne(el,{
    baslik:'Déficit de agua y Na⁺ medido',vb:[600,330],vbDar:[360,540],
    secenek:{id:'cins',ad:'Agua corporal total',liste:[{d:'e',ad:'Varón · 60%'},{d:'k',ad:'Mujer · 50%'}]},
    param:[{id:'na',ad:'Na⁺ medido',min:145,max:170,adim:1,deger:160,birim:'mEq/L'},{id:'kg',ad:'Peso',min:40,max:120,adim:1,deger:70,birim:'kg'}],
    ciz(S,t,p) {
      const d=S.dar, f=p.cins==='e'?.6:.5, nor=p.kg*f, simdi=nor*140/p.na, acik=nor-simdi;
      const A=eksen(S,{x0:d?56:70,y0:16,w:d?288:270,h:d?190:232,xr:[140,170],yr:[0,15],xt:[140,150,160,170],yt:[0,5,10,15],xad:'Na⁺ medido (mEq/L)',yad:'Déficit de agua (L)'});
      let svg=A.s; const pts=[];
      for (let na=140;na<=170;na+=.5) pts.push([A.X(na),A.Y(nor-nor*140/na)]);
      svg += yol(S,S.d(pts),'none','basic',3)+
        S.cizgi([ [A.X(p.na),A.Y(0)],[A.X(p.na),A.Y(acik)],[A.X(140),A.Y(acik)] ],{renk:'clin',w:1.5,kesik:true})+
        S.daire(A.X(p.na),A.Y(acik),6,{dolgu:'clin',renk:'paper',w:2})+
        S.t(A.X(p.na)+(p.na>163?-10:10),A.Y(acik)-12,tr(acik,1)+' L',{a:p.na>163?'end':'start',c:'b',renk:'clin'});
      // tanklar
      const taban=d?470:276, hmax=d?150:210, sc=hmax/72, tw=d?56:62, t1=d?110:430, t2=d?210:530;
      svg += silindir(S,t1,taban,tw,nor*sc,'basic-soft','basic')+
        silindir(S,t2,taban,tw,nor*sc,'crit-soft','crit',true)+
        silindir(S,t2,taban,tw,simdi*sc,'basic-soft','basic');
      svg += S.t(t1,taban-nor*sc-14,tr(nor,1)+' L',merkez)+S.t(t2,taban-nor*sc-14,tr(simdi,1)+' L',merkez)+
        S.t(t2+tw/2+6,taban-nor*sc+Math.max(14,acik*sc/2+5),'déficit',{c:'k',renk:'crit'})+
        S.t(t1,taban+24,'Normal',kucuk)+S.t(t2,taban+24,'Ahora',kucuk)+
        S.t((t1+t2)/2,taban+44,'Agua corporal total',{a:'middle',c:'k',renk:'muted'});
      if (d) svg += S.t(306,taban-80,['En 48 h','≈ '+Math.round(acik*1000/48),'mL/h'],{a:'middle',c:'b',lh:20});
      else svg += S.t(t1-tw/2-10,taban-hmax-8,'En 48 h ≈ '+Math.round(acik*1000/48)+' mL/h',{c:'b'});
      return svg;
    },
    metin:p=>{
      const f=p.cins==='e'?.6:.5, nor=p.kg*f, simdi=nor*140/p.na, acik=nor-simdi, kitap=p.cins==='e'&&p.kg===70&&p.na===160;
      return 'Suponiendo solo pérdida de agua, quedan '+tr(nor,1)+' × 140 / '+p.na+' = '+tr(simdi,1)+' L de agua y el déficit es de '+tr(acik,2)+' L. [[K7 s. 2152]] '+
        'Repartido en 48 horas, con dextrosa al 5% se necesitan unos '+Math.round(acik*1000/48)+' mL/h. [[K7 s. 2153]]'+
        (kitap?' En el mismo ejemplo, el libro da 36,7 L, 5,3 L y 110 mL/h. [[K7 s. 2152–2153]]':'')+
        (p.cins==='k'?' En la mujer, el agua corporal total es aproximadamente el 50% del peso. [[K7 s. 2160]]':' En el varón, el agua corporal total se toma como el 60% del peso. [[K7 s. 2152]]');
    }
  });

  // Hiperglisemi: hücre dışına su çekilir, hücre küçülür, plazma Na⁺ seyrelir.
  VIZ.yb01b_osmol = el => SEKIL.sahne(el,{
    baslik:'Hiperglucemia, desplazamiento de agua y natremia',vb:[600,316],vbDar:[360,560],hareket:true,
    param:[{id:'g',ad:'Aumento de la glucosa plasmática',min:0,max:500,adim:25,deger:300,birim:'mg/dL'}],
    ciz(S,t,p) {
      const d=S.dar, g=p.g, oran=g/500, x0=d?10:16, x1=d?S.w-10:336, y0=34, y1=d?262:282;
      const cx=(x0+x1)/2, cy=(y0+y1)/2, r0=d?84:80, r=r0*(1-.16*oran);
      let svg=S.t(x0,22,'Líquido extracelular',{c:'b',renk:'basic'})+
        yol(S,'M'+x0+' '+y0+' H'+x1+' V'+y1+' H'+x0+'Z','basic-soft','basic',1.2)+
        '<path d="'+hucreYolu(cx,cy,r0,1)+'" fill="none" stroke="'+S.renk('muted')+'" stroke-dasharray="4 4"/>'+hucre(S,cx,cy,r,1)+
        S.t(cx,cy+r*.8+22,'Célula',{a:'middle',c:'b',renk:'warn'});
      // su hücreden dışarı
      if (g>0) for (let i=0;i<6;i++) {
        const a=i/6*Math.PI*2+.3, iz=[ [cx+r*.55*Math.cos(a),cy+r*.45*Math.sin(a)],[cx+(r+30)*Math.cos(a),cy+(r*.8+26)*Math.sin(a)] ];
        svg += S.akis(iz,t,{renk:'basic',n:1,hiz:.25+.5*oran,r:3.4});
      }
      // glukoz (altıgen) ve Na⁺ (nokta) hücre dışında
      const yer=[];
      for (let j=0;j<24;j++) {
        const a=j*2.39996, rr=r0+18+((j*37)%Math.max(20,(d?60:50)));
        const xx=S.clamp(cx+rr*1.25*Math.cos(a),x0+10,x1-10), yy=S.clamp(cy+rr*.85*Math.sin(a),y0+10,y1-10);
        yer.push([xx,yy]);
      }
      const nG=Math.round(oran*12);
      yer.forEach((q,j) => {
        if (j%2===0) svg += '<circle cx="'+n1(q[0])+'" cy="'+n1(q[1])+'" r="3.4" fill="'+S.renk('clin')+'"/>';
        else if ((j-1)/2<nG) {
          let h='M'; for (let m=0;m<6;m++) { const b=m/6*Math.PI*2; h+=(m?' L':'')+n1(q[0]+6*Math.cos(b))+' '+n1(q[1]+6*Math.sin(b)); }
          svg += '<path d="'+h+'Z" fill="'+S.renk('accent-soft')+'" stroke="'+S.renk('accent')+'" stroke-width="1.6"/>';
        }
      });
      // sağda küçük grafik: Na⁺ düşüşü
      const A=eksen(S,{x0:d?60:410,y0:d?318:40,w:d?270:170,h:d?150:180,xr:[0,500],yr:[0,8],xt:[0,250,500],yt:[0,4,8],xad:'Aumento de glucosa (mg/dL)',yad:'Descenso del Na⁺ (mEq/L)'});
      const dus=g*1.6/100;
      svg += A.s+S.cizgi([ [A.X(0),A.Y(0)],[A.X(500),A.Y(8)] ],{renk:'clin',w:3})+
        S.cizgi([ [A.X(g),A.Y(0)],[A.X(g),A.Y(dus)] ],{renk:'clin',w:1.5,kesik:true})+
        S.daire(A.X(g),A.Y(dus),6,{dolgu:'clin',renk:'paper',w:2})+
        S.t(A.X(g)+(g>300?-10:10),A.Y(dus)-12,'−'+tr(dus,1),{a:g>300?'end':'start',c:'b',renk:'clin'});
      svg += S.t(d?S.w/2:x1-8,y0+22,'Osmolalidad ↑ · Na⁺ ↓',{a:d?'middle':'end',c:'b'});
      return svg;
    },
    metin:p=>'Cuando la glucosa aumenta '+p.g+' mg/dL, el agua pasa del interior de la célula al espacio extracelular y el Na⁺ plasmático desciende unos '+tr(p.g*1.6/100,1)+' mEq/L (1,6 mEq/L por cada 100 mg/dL). [[K7 s. 2147]] Puede medirse un Na⁺ bajo con la osmolalidad plasmática elevada. [[K7 s. 2154]]'
  });

  // Sodyum açığı: Na⁺ cetveli, serum torbası ve infüzyon süresi.
  VIZ.yb01b_sodyum = el => SEKIL.sahne(el,{
    baslik:'Déficit de sodio según el objetivo',vb:[600,330],vbDar:[360,520],hareket:true,sure:6,
    secenek:{id:'cins',ad:'Agua corporal total',liste:[{d:'k',ad:'Mujer · 50%'},{d:'e',ad:'Varón · 60%'}]},
    param:[{id:'m',ad:'Na⁺ actual',min:105,max:128,adim:1,deger:118,birim:'mEq/L'},{id:'h',ad:'Na⁺ objetivo',min:120,max:135,adim:1,deger:130,birim:'mEq/L'},
      {id:'kg',ad:'Peso',min:40,max:120,adim:1,deger:80,birim:'kg'},{id:'hiz',ad:'Velocidad de aumento',min:.5,max:1.5,adim:.5,deger:.5,birim:'mEq/L/h'}],
    ciz(S,t,p) {
      const d=S.dar, f=p.cins==='e'?.6:.5, tbw=p.kg*f, fark=Math.max(0,p.h-p.m), acik=tbw*fark, L=acik/154, sure=fark/p.hiz, u=(t%6)/6;
      // dikey Na⁺ cetveli
      const gx=d?52:70, ya=d?290:300, yu=d?40:26, Y=v=>ya-(v-105)/(140-105)*(ya-yu);
      let svg=yol(S,'M'+(gx-11)+' '+yu+' H'+(gx+11)+' V'+ya+' Q'+(gx+11)+' '+(ya+12)+' '+gx+' '+(ya+12)+' Q'+(gx-11)+' '+(ya+12)+' '+(gx-11)+' '+ya+'Z','paper','muted',1.6)+
        '<rect x="'+(gx-8)+'" y="'+n1(Y(p.m))+'" width="16" height="'+n1(ya+8-Y(p.m))+'" rx="6" fill="'+S.renk('clin-soft')+'"/>';
      const ust=p.m+fark*u;
      if (fark>0) svg += '<rect x="'+(gx-8)+'" y="'+n1(Y(ust))+'" width="16" height="'+n1(Y(p.m)-Y(ust))+'" fill="'+S.renk('clin')+'"/>';
      const esik=[ [110,d?'<110 NaCl 3%':'<110 · puede considerarse NaCl al 3%'],[120,d?'<120 grave':'<120 · signos graves'],[125,d?'>125 síntomas ↓':'>125 · los síntomas disminuyen'],[130,d?'>130 electiva':'>130 · anestesia electiva'] ];
      esik.forEach(([v,ad]) => { svg += '<path d="M'+(gx-14)+' '+n1(Y(v))+' H'+(gx+16)+'" stroke="'+S.renk('ink')+'" stroke-width="1.6"/>'+S.t(gx+22,Y(v)+5,ad,{c:'k'}); });
      [105,140].forEach(v => { svg += S.t(gx-18,Y(v)+5,String(v),{a:'end',c:'k m'}); });
      svg += S.t(gx-18,Y(p.m)+5,String(p.m),{a:'end',c:'b',renk:'clin'})+S.t(gx-18,Y(p.h)+5,String(p.h),{a:'end',c:'b',renk:'clin'});
      // serum torbası
      const tx=d?272:330, ty=d?96:118;
      svg += torba(S,tx,ty,d?.8:1.05,{dolu:.9*(1-u),sivi:'clin-soft',renk:'clin',na:8})+
        S.t(tx,ty+(d?96:118),'NaCl al 0,9% · 154 mEq/L',{a:'middle',c:'k'})+S.t(tx,ty+(d?118:140),tr(L,2)+' L',merkez);
      // sonuç ve zaman çubuğu
      const rx=d?20:420, ry=d?344:60;
      svg += S.t(rx,ry,'Déficit de Na⁺',{c:'k',renk:'muted'})+S.t(rx,ry+30,Math.round(acik)+' mEq',{c:'b'})+
        S.t(rx,ry+54,tr(tbw,1)+' L × ('+p.h+' − '+p.m+')',{c:'k'});
      const zx=d?20:420, zy=d?440:180, zw=d?S.w-40:160, zmax=48;
      svg += S.t(zx,zy,'Duración de la infusión',{c:'k',renk:'muted'})+
        '<rect x="'+zx+'" y="'+(zy+10)+'" width="'+zw+'" height="14" rx="7" fill="'+S.renk('line')+'" opacity=".45"/>'+
        '<rect x="'+zx+'" y="'+(zy+10)+'" width="'+n1(Math.min(1,sure/zmax)*zw)+'" height="14" rx="7" fill="'+S.renk('basic')+'"/>'+
        S.t(zx,zy+44,'0',{c:'k m'})+S.t(zx+zw,zy+44,'48 h',{a:'end',c:'k m'})+
        S.t(zx,zy+(d?68:70),fark>0?tr(sure,1)+' h · '+Math.round(L*1000/sure)+' mL/h':'El objetivo debe ser mayor que el valor actual',{c:'b'});
      return svg;
    },
    metin:p=>{
      const f=p.cins==='e'?.6:.5, tbw=p.kg*f, fark=p.h-p.m;
      if (fark<=0) return 'El Na⁺ objetivo debe elegirse por encima del valor actual. Déficit de Na⁺ = agua corporal total × (Na⁺ objetivo − Na⁺ actual). [[K7 s. 2160]]';
      const acik=tbw*fark, L=acik/154, sure=fark/p.hiz, kitap=p.cins==='k'&&p.kg===80&&p.m===118&&p.h===130&&p.hiz===.5;
      return 'Agua corporal total '+tr(tbw,1)+' L × '+fark+' mEq/L = '+Math.round(acik)+' mEq de sodio. Como la solución salina isotónica contiene 154 mEq/L, esto equivale a '+tr(L,2)+' L. [[K7 s. 2160]] '+
        p.hiz.toString().replace('.',',')+' mEq/L/h, la duración es de '+tr(sure,1)+' horas y la infusión es de unos '+Math.round(L*1000/sure)+' mL/h. [[K7 s. 2160]]'+
        (kitap?' El ejemplo del libro da 480 mEq, 3,12 L y 130 mL/h en 24 horas. [[K7 s. 2160]]':'')+
        ' El déficit de volumen isotónico concomitante no entra en este cálculo. [[K7 s. 2160]]';
    }
  });

  // Düzeltme hızı: 24 saatlik Na⁺ eğrisi, üç üst hız ve klinik eşikler.
  VIZ.yb01b_hiz = el => SEKIL.grafik(el,{vb:[610,300],vbDar:[360,330],baslik:'Velocidad de corrección de la hiponatremia',
    x:{min:0,max:24,ad:'Tiempo transcurrido (h)',adimlar:[0,6,12,18,24]},y:{min:108,max:136,ad:'Na⁺ plasmático (mEq/L)',adimlar:[110,115,120,125,130,135]},
    secenek:secim('hiz'),
    param:[{id:'b',ad:'Na⁺ inicial',min:110,max:124,adim:1,deger:118,birim:'mEq/L'}],
    egriler:[.5,1,1.5].flatMap((h,i) => {
      const f=(x,p)=>{ const y=p.b+h*x; return y>135.5?NaN:y; };
      return [{f,renk:'muted',kesik:true,w:1.6,goster:p=>+p.dal!==i},
        {f,renk:'clin',w:4,goster:p=>+p.dal===i}];
    }),
    yatay:()=>[{y:125,ad:'125 · los síntomas disminuyen',renk:'ok'},{y:130,ad:'130 · anestesia electiva',renk:'basic'}],
    ek:(S,p,X,Y)=>{ const h=(+p.dal+1)*.5, x=Math.min(4,(134-p.b)/h); return S.t(X(x)+8,Y(p.b+h*x)+22,String(h).replace('.',',')+' mEq/L/h',{c:'b k',renk:'clin'}); },
    noktalar:p=>{ const h=(+p.dal+1)*.5, x=(125-p.b)/h; return x>0&&x<=24?[{x,y:125,renk:'clin'}]:[]; },
    okuma:p=>{
      const h=(+p.dal+1)*.5, a=(125-p.b)/h, c=(130-p.b)/h, s=v=>v<=0?'el momento inicial':tr(v,1)+' h';
      return yorum('hiz',p)+' Partiendo de '+p.b+' mEq/L y a esta velocidad máxima, se alcanzan los 125 mEq/L como muy pronto en '+s(a)+', y 130 mEq/L en '+s(c)+'. Para aliviar los síntomas suele bastar un valor superior a 125 mEq/L. [[K7 s. 2160]] Para la anestesia electiva, el objetivo es superar 130 mEq/L. [[K7 s. 2161]]';
    }
  });
})();
