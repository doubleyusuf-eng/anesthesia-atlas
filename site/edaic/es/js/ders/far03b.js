(function () {
  'use strict';
  const VIZ = window.VIZ;
  const secim = (ad, secenekler) => ({
    id: 'tur', ad, liste: Object.entries(secenekler).map(([d, ad]) => ({d, ad}))
  });
  const etiket = {c: 'b', a: 'middle'};
  function kontur(S, d, dolgu, renk, w = 2) {
    return '<path d="' + d + '" fill="' + S.renk(dolgu) + '" stroke="' + S.renk(renk) +
      '" stroke-width="' + w + '" stroke-linejoin="round" stroke-linecap="round"/>';
  }

  // Temsili proteinin iki lobu arasındaki girinti ligandın alt yüzüne uyar.
  function baglanmaCebi(S, x, y, oran, ad, yon) {
    const bagli = oran > .96;
    const zemin = kontur(S,
      'M-68 17C-75 -3 -58 -27 -39 -30C-24 -34 -24 -13 -18 -7Q-13 0 -5 -4Q2 -11 9 -5Q20 1 24 -13C27 -30 44 -34 57 -21C74 -6 70 17 55 24C45 29 42 45 27 48Q7 57 -9 48C-23 41 -36 49 -48 38Z',
      bagli ? 'clin-soft' : 'basic-soft','basic');
    const kat = kontur(S,'M-57 12Q-50 1 -38 7T-18 15M-37 33Q-25 27 -13 35M13 34Q30 41 38 24T56 7','none','basic',1.4);
    const ligand = kontur(S,'M-19 -12Q-25 -22 -16 -28Q-9 -35 -1 -29Q7 -25 13 -29Q23 -28 21 -17L18 -9Q15 -4 9 -8Q1 -14 -6 -7Q-14 -2 -19 -12Z','clin-soft','clin',2.5);
    const dx = (1-oran) * -26, dy = (1-oran) * -58;
    return '<g transform="translate('+x+' '+y+')">' + zemin + kat +
      '<g transform="translate('+dx+' '+dy+')">'+ligand+'</g></g>' +
      S.t(x,27,ad,etiket) + S.t(x,y+79,yon,{a:'middle',c:'k'});
  }
  VIZ.a03b_denge = el => SEKIL.sahne(el,{
    baslik:'Unión y disociación simultáneas en dos bolsillos del receptor', hareket:true, sure:6,
    vb:[620,260], vbDar:[360,260],
    secenek:secim('Velocidad examinada',{denge:'Equilibrio',ileri:'Asociación',geri:'Disociación'}),
    ciz(S,t,{tur}) {
      const u = S.clamp((t/6-.16)/.68,0,1), faz = u*u*(3-2*u);
      const cift = tur === 'denge';
      let s = '';
      if (tur !== 'geri') s += baglanmaCebi(S,S.w*(cift ? .25 : .5),140,faz,'Asociación','V₁ = k₁ · [L] · [R]');
      if (tur !== 'ileri') s += baglanmaCebi(S,S.w*(cift ? .75 : .5),140,1-faz,'Disociación','V₂ = k₂ · [LR]');
      if (cift) s += S.t(S.w/2,248,'V₁ = V₂',etiket);
      return s;
    },
    metin:({tur}) => ({
      denge:'Mientras un ligando entra en el bolsillo, otro sale. En el equilibrio, por unidad de tiempo se forman tantos complejos como se disocian. [[K3 s. 33]]',
      ileri:'El ligando y el receptor libre se combinan para formar el complejo LR. La velocidad de asociación depende de la concentración de ambos componentes libres. [[K3 s. 32–33]]',
      geri:'Cuando el ligando sale del bolsillo, el receptor queda libre. La velocidad de disociación es proporcional a la concentración del complejo unido. [[K3 s. 33]]'
    })[tur]
  });

  // Yatay koordinatlar şematik doz eksenini örnekler. Klinik doz gösterilmez.
  const doz = x => Math.exp(13*(x-.4));
  const yanit = (d,k=1) => d/(k+d);
  const referans = x => yanit(doz(x));
  const ters = d => .4 + Math.log(d)/13;
  function egri(f,renk,kesik=false,goster) { return {f,renk,kesik,goster}; }
  function grafik(el,baslik,ad,secenek,egriler,ek,okuma,rezerv=false) {
    return SEKIL.grafik(el,{
      baslik,vb:[620,rezerv ? 365 : 315],vbDar:[372,rezerv ? 355 : 305],secenek,egriler,
      x:{min:0,max:1,ad},y:{min:0,max:rezerv ? 1.48 : 1.14,ad:'Resp. relativa'},
      ek:(S,p,X,Y) => S.cizgi([ [X(0),Y(1)],[X(1),Y(1)] ],{renk:'line',kesik:true,w:1}) + ek(S,p,X,Y),
      okuma:({tur}) => okuma[tur]
    });
  }
  function nokta(S,x,y,renk) { return S.daire(x,y,4.8,{dolgu:renk,renk:'paper',w:1.5}); }
  function izdusus(S,X,Y,x,y) {
    return S.cizgi([ [X(0),Y(y)],[X(x),Y(y)],[X(x),Y(0)] ],{renk:'muted',kesik:true,w:1.2});
  }
  function aralik(S,X,Y,k) {
    const a = X(ters(1)), b = X(ters(k)), y = Y(.5);
    return izdusus(S,X,Y,ters(k),.5) +
      S.cizgi([ [a,Y(0)],[a,y] ],{renk:'muted',kesik:true,w:1}) +
      S.ok([ [a,y],[b,y] ],{renk:'accent'}) +
      nokta(S,a,y,'basic') + nokta(S,b,y,'clin');
  }
  VIZ.a03b_agonist = el => grafik(el,'Escala de dosis, potencia y eficacia','',
    secim('Comparación dosis-respuesta',{abc:'A, B y C',dogru:'Dosis lineal',log:'Log(dosis)',karisim:'A y mezcla'}),
    [egri((x,p)=>p.tur==='dogru'?yanit(12*x):referans(x),'basic'),
     egri(x=>yanit(doz(x),5),'clin',true,p=>p.tur==='abc'),
     egri(x=>.42*referans(x),'accent',false,p=>p.tur==='abc'),
     egri(x=>(doz(x)+.42*5)/(6+doz(x)),'clin',true,p=>p.tur==='karisim')],
    (S,{tur},X,Y) => {
      const dogru = tur==='dogru';
      let s = S.t(X(.5),Y(0)+42,dogru?'Dosis de agonista':'Log(dosis de agonista)',{a:'middle',c:'k'});
      if (tur==='abc') {
        return s + aralik(S,X,Y,5) +
          S.t(X(.26),Y(.24),'A',{renk:'basic',c:'b'}) +
          S.t(X(.61),Y(.69),'B',{renk:'clin',c:'b'}) +
          S.t(X(.9),Y(.45),'C',{renk:'accent',c:'b'});
      }
      if (tur==='karisim') {
        const x = ters(.42/.58);
        return s + nokta(S,X(x),Y(.42),'accent') +
          S.t(X(.02),Y(.42),'A + C',{renk:'clin',c:'b k'}) + S.t(X(.15),Y(.09),'A',{renk:'basic',c:'b k'});
      }
      const x = dogru ? 1/12 : ters(1);
      return s + izdusus(S,X,Y,x,.5) + nokta(S,X(x),Y(.5),'basic') +
        S.t(X(0)+4,Y(.5)-9,'50%',{c:'k'}) + S.t(X(x),Y(0)+20,'ED₅₀',{a:'middle',c:'k'});
    },{
      abc:'A y B alcanzan el mismo techo. La flecha indica que, para la misma respuesta, B requiere una dosis mayor que A. El techo más bajo de C refleja una diferencia de eficacia. [[K3 s. 34–35]]',
      dogru:'En el eje lineal, la respuesta aumenta de forma hiperbólica. La DE₅₀ es la dosis que produce la mitad de la respuesta máxima. [[K3 s. 34–35]]',
      log:'La misma relación dosis-respuesta tiene forma sigmoidea en el eje logarítmico. El punto marcado también corresponde a la mitad de la respuesta máxima. [[K3 s. 34–35]]',
      karisim:'Una dosis fija del agonista parcial C aumenta la respuesta a dosis bajas de A. Tras el cruce marcado, compite con A y la respuesta de la mezcla queda por debajo de la de A solo. [[K3 s. 34–36]]'
    });
  VIZ.a03b_blok = el => grafik(el,'Antagonismo reversible','Log(dosis de agonista)',
    secim('Antagonista',{yaris:'Competitivo',diger:'No competitivo'}),
    [egri(referans,'basic'),egri((x,p)=>p.tur==='yaris'?yanit(doz(x),2):.54*referans(x),'clin',true)],
    (S,{tur},X,Y) => {
      if (tur==='yaris') return aralik(S,X,Y,2) + S.t(X(.07),Y(.58),'RD = 2',{c:'b k'}) +
        S.t(X(.97),Y(1)-8,'Máximo común',{a:'end',c:'k'});
      return S.ok([ [X(.87),Y(.98)],[X(.87),Y(.56)] ],{renk:'clin'}) +
        S.t(X(.84),Y(.73),'Techo reducido',{a:'end',c:'b k'});
    },{
      yaris:'Los puntos marcados dan la misma respuesta. En el ejemplo con razón de dosis 2, en presencia del antagonista hay que duplicar la dosis del agonista. [[K3 s. 36–37]]',
      diger:'En el bloqueo no competitivo clásico, no se alcanza el máximo anterior aunque se aumente la dosis del agonista. La constante de disociación no cambia. [[K3 s. 36–37]]'
    });
  const blok = {az:2,artan:5,tukenmis:9};
  VIZ.a03b_yedek = el => grafik(el,'Reserva de receptores y respuesta a la ACh','Log(dosis de ACh)',
    secim('Ocupación irreversible',{az:'Bloqueo leve',artan:'Bloqueo creciente',tukenmis:'Más de tres cuartas partes'}),
    [egri(referans,'basic'),egri((x,{tur})=>yanit(doz(x),blok[tur])*(tur === 'tukenmis' ? .53 : 1),'clin',true)],
    (S,{tur},X,Y) => {
      let serit = '';
      const kapali = {az:1,artan:4,tukenmis:7}[tur];
      for (let i=0; i<8; i++) {
        serit += '<g transform="translate('+X(.08+i*.118)+' '+Y(1.34)+')">' +
          kontur(S,'M-10 -7Q-12 -13 -7 -12L-3 -5Q0 0 4 -5L7 -12Q12 -13 10 -6L5 4L4 11H-4L-5 4Z','basic-soft','basic',1.5) +
          (i<kapali ? kontur(S,'M-5 -12L0 -16L5 -12L2 -6H-2Z','clin','clin',1) : '') + '</g>';
      }
      if(tur!=='tukenmis') return serit + aralik(S,X,Y,blok[tur]) +
        S.t(X(.98),Y(1)-8,'Máximo conservado',{a:'end',c:'k'});
      return serit + S.ok([ [X(.92),Y(.98)],[X(.92),Y(.55)] ],{renk:'clin'}) +
        S.t(X(.89),Y(.72),'Reserva agotada',{a:'end',c:'b k'});
    },{
      az:'Cuando algunos receptores dejan de estar disponibles, se necesita más ACh para la misma respuesta. Los receptores de reserva conservan la respuesta máxima. [[K3 s. 38]]',
      artan:'A medida que aumenta la ocupación irreversible, se alarga la flecha que une respuestas iguales. Mientras queden suficientes receptores, se mantiene la respuesta máxima. [[K3 s. 38]]',
      tukenmis:'Cuando más de las tres cuartas partes de los receptores están bloqueadas, la pendiente disminuye. Aumentar la dosis de ACh no recupera el máximo anterior. [[K3 s. 38]]'
    },true);

  VIZ.a03b_tekrar = el => SEKIL.sahne(el,{
    baslik:'Reserva de noradrenalina y cantidad liberada tras dosis repetidas de efedrina',hareket:true,sure:5,
    vb:[620,260],vbDar:[360,260],secenek:secim('Administración de efedrina',{ilk:'Dosis inicial',tekrar:'Repetir al poco tiempo'}),
    ciz(S,t,{tur}) {
      const x=S.w*.5, dolu=tur==='ilk', u=Math.min(t/5,1);
      const uc=kontur(S,'M-19 4L-19 38C-20 58 -62 51 -80 81C-107 127 -74 150 -32 155Q0 163 32 155C81 148 101 128 83 93C70 60 26 58 21 40L21 4','basic-soft','basic',2.5);
      let s='<g transform="translate('+x+' 0)">'+uc+
        kontur(S,'M-12 16L-12 40Q-13 55 -33 62M61 134Q75 129 76 119','none','basic',1.4);
      for(const cx of [-46,0,46]) {
        s+=kontur(S,'M'+(cx-19)+' 110a19 17 0 1 0 38 0a19 17 0 1 0 -38 0Z','paper','basic',1.6);
        const depolar = dolu ? [ [-9,-3],[0,6],[8,-4],[0,-7] ] : [ [1,2] ];
        for(const [dx,dy] of depolar) s+=S.daire(cx+dx,110+dy,2.9,{renk:'clin',dolgu:'clin',w:1});
      }
      const adet=dolu?9:3;
      for(let i=0;i<adet;i++) {
        const p=(u+i/adet)%1;
        const dx=Math.sin(i*2.4)*(15+26*p);
        s+='<g opacity="'+Math.sin(Math.PI*p)+'">'+S.daire(dx,153+61*p,3.5,{renk:'clin',dolgu:'clin'})+'</g>';
      }
      s+='</g>';
      return s + S.t(x,82,'Noradrenalina',{a:'middle',c:'k b'}) +
        S.cizgi([ [x-95,221],[x+95,221] ],{renk:'basic',w:4}) +
        S.t(x,249,dolu?'Resp. a dosis inicial':'Misma dosis, menor respuesta',etiket);
    },
    metin:({tur})=>tur==='ilk'?'El efecto indirecto de la efedrina depende de las reservas de noradrenalina. [[K3 s. 38]]':
      'Si la dosis se repite a intervalos cortos, la resíntesis no compensa la pérdida de reservas. Con menos noradrenalina, la respuesta a la misma dosis de efedrina es menor. [[K3 s. 38]]'
  });
})();
