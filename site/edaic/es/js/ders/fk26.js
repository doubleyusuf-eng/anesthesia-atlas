(function () {
  'use strict';
  const VIZ = window.VIZ;
  const sahne = { vb: [360, 218], vbDar: [360, 218], hareket: true, sure: 5 };
  const orta = { a: 'middle', c: 'b' };
  const secim = (ad, adlar) => ({
    id: 'secim', ad, liste: adlar.map((etiket, i) => ({ d: String(i), ad: etiket }))
  });
  const nokta = (x, y, ad, metin) => ({ x, y, ad, metin });
  const yuzde = t => 100 * Math.pow(0.5, t / 110);
  const yol = (S, d, dolgu, renk = 'none', w = 1.5) =>
    '<path fill-rule="evenodd" d="' + d + '" fill="' + S.renk(dolgu) + '" stroke="' + S.renk(renk) +
    '" stroke-width="' + w + '" stroke-linejoin="round" stroke-linecap="round"/>';
  const grup = (donus, ic) => '<g transform="' + donus + '">' + ic + '</g>';
  const saydam = (op, ic) => '<g opacity="' + op + '">' + ic + '</g>';
  const dizi = (n, ciz) => Array.from({ length: n }, (_, i) => ciz(i)).join('');
  const konum = (x, y) => 'translate(' + x + ' ' + y + ')';
  const daire = (S, x, y, r, renk) => S.daire(x, y, r, { dolgu: renk, renk });
  const parcacik = (S, x, y, r, renk) => daire(S, x, y, r, renk) +
    saydam(.55, yol(S, 'M' + (x-r*.64) + ' ' + (y-r*.12) + ' q0 -' + r*.52 + ' ' + r*.52 + ' -' + r*.52, 'none', 'paper', 2));

  VIZ.fk26_izotop = el => SEKIL.sahne(el, {
    ...sahne, baslik: 'Compare los núcleos de los isótopos del hidrógeno',
    secenek: secim('Isótopo resaltado', ['Hidrógeno-1', 'Deuterio', 'Tritio']),
    ciz: (S, t, p) => {
      const atom = i => {
        const x = 60 + 120*i, y = 88;
        const a = t * Math.PI*2/5;
        const renk = i === +p.secim ? 'accent' : 'muted';
        const cekirdek = (i ? parcacik(S,7,-5,10,'muted') : '') +
          (i === 2 ? parcacik(S,6,10,10,'muted') : '') +
          parcacik(S,i ? -8 : 0,0,10,'clin');
        return grup(konum(x,y),
          S.daire(0,0,47,{dolgu:'basic-soft',renk,w:i === +p.secim ? 2.8 : 1}) +
          yol(S,'M-45 0 C-45 -22 45 -22 45 0 S-45 22 -45 0Z','none','basic') +
          cekirdek + parcacik(S,45*Math.cos(a),16.5*Math.sin(a),4,'basic')) +
          S.t(x,157,['¹H','²H','³H'][i],orta) + S.t(x,179,i+' neutr.',{a:'middle'});
      };
      return dizi(3,atom) + daire(S,81,204,5,'clin') + S.t(92,209,'Protón') +
        daire(S,163,204,5,'muted') + S.t(174,209,'Neutrón') +
        daire(S,247,204,4,'basic') + S.t(258,209,'Electrón');
    },
    metin: p => ['El núcleo del hidrógeno-1 contiene un solo protón. [[K6 s. 412]]',
      'El núcleo estable del deuterio contiene un protón y un neutrón. [[K6 s. 412–413]]',
      'El núcleo del tritio contiene un protón y dos neutrones. Este isótopo es radiactivo. [[K6 s. 413]]'][p.secim]
  });

  VIZ.fk26_engel = el => SEKIL.sahne(el, {
    ...sahne, baslik:'Poder de penetración en papel, aluminio y plomo',
    secenek:secim('Barreras',['Todas','Papel','Papel + Al']),
    ciz:(S,t,p) => {
      const adet = [3,1,2][+p.secim];
      const xler = [96,182,279];
      const levha = (x,kalin,renk,dolgu) => grup(konum(x,38),
        yol(S,'M0 0 l20 -13 v133 l-20 13Z',dolgu,renk) +
        yol(S,'M0 0 h'+kalin+' v133 H0Z',dolgu,renk) +
        yol(S,'M'+kalin+' 0 l20 -13 v133 l-20 13Z',renk,renk) +
        yol(S,'M0 0 l20 -13 h'+kalin+' l-20 13Z',dolgu,renk));
      const levhalar = [levha(96,1,'muted','paper'),levha(182,5,'basic','basic-soft'),
        levha(279,31,'muted','line')];
      const iz = i => {
        const y = 62 + i*42, durur = i < adet;
        const son = durur ? xler[i]+[0,3,21][i] : 342;
        const renk = ['clin','basic','accent'][i];
        const x = 35 + (t/5)*332;
        const paket = i===0 ? parcacik(S,-3,-3,3,'clin')+parcacik(S,3,-3,3,'muted')+
          parcacik(S,-3,3,3,'muted')+parcacik(S,3,3,3,'clin') : i===1 ? parcacik(S,0,0,4,'basic') :
          yol(S,'M-10 0 q2 -8 5 0 t5 0 t5 0 t5 0','none','accent',2);
        return S.t(16,y+5,['α','β','γ'][i],orta) +
          S.cizgi([ [34,y],[son,y] ],{renk,w:2,kesik:true}) +
          (durur ? grup(konum(son,y),yol(S,'M-3 -4 l6 8 m0 -8 l-6 8','none',renk,2)) :
            S.ok([ [son-11,y],[son,y] ],{renk})) +
          (x < son ? grup(konum(x,y),paket) : '');
      };
      return levhalar.slice(0,adet).join('') + dizi(3,iz) +
        dizi(adet,i=>S.t(xler[i]+10,195,['Papel','Aluminio','Plomo'][i],orta));
    },
    metin:p => ['El papel detiene las partículas alfa y el aluminio, las beta. Para la radiación gamma se necesita una capa gruesa de plomo. Las trayectorias y los grosores son esquemáticos. [[K6 s. 413–414]]',
      'El papel detiene la partícula alfa. Las partículas beta y la radiación gamma atraviesan el papel. [[K6 s. 413–414]]',
      'Unos milímetros de aluminio pueden detener la partícula beta que ha atravesado el papel. La radiación gamma atraviesa ambas barreras. [[K6 s. 413–414]]'][p.secim]
  });

  VIZ.fk26_yari = (el) => SEKIL.grafik(el, {
    baslik: 'Desintegración exponencial del flúor-18', vb: [550, 310], vbDar: [360, 290],
    x: { min: 0, max: 330, ad: 'Tiempo (min)', adimlar: [0,110,220,330] },
    y: { min: 0, max: 100, ad: 'Restante (%)', adimlar: [0,25,50,75,100] },
    param: [{ id: 'sure', ad: 'Tiempo', min: 0, max: 330, deger: 110, adim: 1, birim: 'min' }],
    egriler: [{ f: yuzde, renk: 'accent' }],
    noktalar: p => [{ x: p.sure, y: yuzde(p.sure) }],
    dikey: p => [{ x: p.sure }], yatay: p => [{ y: yuzde(p.sure) }],
    okuma: p => p.sure + ' min después, la fracción de núcleos iniciales de flúor-18 que quedan (en %) es aproximadamente ' +
      yuzde(p.sure).toLocaleString('es-ES', { maximumFractionDigits: 1 }) + '. [[K6 s. 415–416]] [[K6 s. 423]]'
  });

  VIZ.fk26_iyon = el => SEKIL.sahne(el, {
    ...sahne, baslik:'Arranque de un electrón de la capa externa',
    secenek:secim('Fotón',['Rayos X / gamma','Luz visible']),
    ciz:(S,t,p) => {
      const yuksek = p.secim === '0';
      const ilerleme = S.clamp((t-2)/1.6,0,1);
      const serbest = yuksek && t >= 2;
      const x = 117 + (serbest ? 108*ilerleme : 0);
      const y = 84 - (serbest ? 50*ilerleme : 0);
      const frekans = yuksek ? 7 : 18;
      const foton = dizi(24,i => (i ? ' L' : 'M')+(i-23)+' '+(4*Math.sin(i*2*Math.PI/frekans)));
      return S.daire(180,113,69,{dolgu:'basic-soft',renk:'basic'}) +
        parcacik(S,180,113,13,'clin') + S.t(180,118,'+',orta) +
        S.t(180,207,serbest ? 'Ion positivo' : 'Átomo neutro',orta) +
        S.cizgi([ [27,84],[117,84] ],{kesik:true,renk:'muted',w:1}) +
        (!yuksek || t<2 ? grup(konum(yuksek ? 34+83*t/2 : 34+290*t/5,84),yol(S,foton,'none','accent',2.5)) : '') +
        (serbest ? S.cizgi([ [117,84],[x,y] ],{kesik:true,renk:'basic'}) : '') +
        parcacik(S,x,y,7,'basic') + S.t(x+13,y-6,'e⁻',{c:'b'}) +
        S.t(19,116,'Fotón') + (serbest ? S.t(237,65,'Electrón arrancado',{c:'k'}) : '');
    },
    metin:p => p.secim === '0' ?
      'Un fotón de alta energía puede arrancar un electrón externo. Las reacciones químicas que desencadena el ion formado pueden dañar la célula o el ADN. [[K6 s. 417]]' :
      'En la luz visible la energía del fotón es baja. En este ejemplo el electrón externo permanece unido al átomo. [[K6 s. 416–417]]'
  });

  // Aksiyel toraks: göğüs duvarı, iki akciğer, mediasten ve arkada omur.
  function toraks(S) {
    const akciger = 'M-13 -29 C-32 -47 -68 -28 -72 -3 C-77 17 -60 33 -34 30 Q-15 29 -13 13 Q-24 -3 -13 -17Z';
    return yol(S,'M0 -40 C35 -48 77 -37 84 -8 C96 20 67 40 30 42 Q0 46 -30 42 C-67 40 -96 20 -84 -8 C-77 -37 -35 -48 0 -40Z','clin-soft','clin',2) +
      yol(S,akciger,'basic-soft','basic') + grup('scale(-1 1)',yol(S,akciger,'basic-soft','basic')) +
      yol(S,'M-9 -17 C0 -25 21 -19 26 -5 Q33 13 13 20 Q-4 22 -13 9 Q-21 -2 -9 -17Z','clin-soft','clin') +
      yol(S,'M-10 25 Q0 19 10 25 L9 34 L3 35 L0 42 L-3 35 L-9 34Z','paper','muted') +
      dizi(2,i => grup('scale('+(i?-1:1)+' 1)',yol(S,'M-20 -1 l-18 -7 -13 -9 m13 9 l-13 5 M-20 -1 l-22 12 -13 1','none','basic',1.4)));
  }

  VIZ.fk26_tedavi = el => SEKIL.sahne(el, {
    ...sahne, baslik:'Irradiación externa en un corte de tórax',
    secenek:secim('Campo del haz',['Varios ángulos','Un haz']),
    ciz:(S,t,p) => {
      const acilar = p.secim === '0' ? [-128,180,128] : [180];
      const alan = a => {
        const cikis = a === 180 ? 150 : 87;
        return grup('translate(216 111) rotate('+a+')',
        saydam(.20,yol(S,'M-100 -5 L'+cikis+' -12 V12 L-100 5Z','accent')) +
        yol(S,'M-119 -14 h13 l9 7 v14 l-9 7 h-13 q-5 -14 0 -28Z','muted','ink') +
        yol(S,'M-106 -7 h9 v14 h-9Z','paper','muted') +
        S.akis([ [-96,0],[cikis,0] ],t,{n:3,r:2,hiz:.36,renk:'accent'}));
      };
      return grup('translate(180 111) scale(1.28)',toraks(S)) + acilar.map(alan).join('') +
        grup('translate(216 111)',yol(S,'M-9 -4 Q-8 -12 0 -9 Q6 -13 10 -5 Q15 2 7 8 Q2 14 -5 9 Q-14 9 -9 -4Z','warn-soft','warn',2)) +
        S.cizgi([ [212,119],[175,182],[106,182] ],{renk:'muted',w:1}) + S.t(100,187,'Tumor',{a:'end',c:'b'}) +
        S.t(14,20,'Tórax · corte transversal',{c:'k'});
    },
    metin:p => p.secim === '0' ? 'Los haces que llegan desde distintas direcciones se superponen en el tumor. La diana recibe una dosis mayor que el tejido circundante. [[K6 s. 418]]' :
      'El haz que llega desde una sola dirección apunta al tumor. El libro describe el cruce de haces desde varios ángulos para obtener en la diana una dosis mucho mayor que en el entorno. Los anchos de campo son esquemáticos. [[K6 s. 418]]'
  });

  VIZ.fk26_tup = (el) => SEKIL.cizim(el, {
    baslik: 'Corte del tubo de rayos X', giris: 'Partiendo del filamento, localice la diana del electrón y la vía de salida de los rayos X. [[K6 s. 419]]',
    gorunumler: [{ ad:'Corte lateral', resim:'../img/fizik/26-tup.webp', en:1024, boy:525, noktalar:[
      nokta(332,163,'Filamento de tungsteno','Al calentarse, el cátodo libera electrones al vacío. [[K6 s. 419]]'),
      nokta(450,150,'Vacío','Los electrones se aceleran en el vacío hacia el ánodo positivo. [[K6 s. 419]]'),
      nokta(562,205,'Diana anódica inclinada','Los rayos X se producen en la diana metálica donde chocan los electrones. [[K6 s. 419]]'),
      nokta(836,172,'Refrigeración','Hay que eliminar el calor liberado cuando los electrones se frenan en la diana. [[K6 s. 419]]'),
      nokta(256,305,'Blindaje de Pb','El blindaje grueso busca limitar la fuga de radiación del tubo. [[K6 s. 419]]'),
      nokta(538,346,'Ventana de salida','La pequeña abertura del blindaje deja pasar el haz. [[K6 s. 419]]'),
      nokta(550,445,'Serie de filtros','El haz estrecho atraviesa una serie de filtros a la salida. [[K6 s. 419]]')
    ] }]
  });

  VIZ.fk26_spect = el => SEKIL.sahne(el, {
    ...sahne, baslik:'Distribución del trazador en un corte de órgano y gammacámara',
    secenek:secim('Exploración',['Cerebro','Miocardio en estrés']),
    ciz:(S,t,p) => {
      const beyin = p.secim === '0';
      const yarim = 'M-3 -41 C-21 -50 -51 -32 -51 -4 C-56 29 -34 47 -10 43 Q-3 43 -2 30Z';
      const kivrim = 'M-6 -29 q-10 -5 -16 8 t-16 7 M-7 -8 q-9 9 -20 1 M-41 4 q9 -4 15 7 t17 6 M-33 28 q11 -1 18 8';
      const doku = beyin ? dizi(2,i => grup('scale('+(i?-1:1)+' 1)',yol(S,yarim,'basic-soft','basic') +
        yol(S,kivrim,'none','basic',1.4))) :
        yol(S,'M-46 -8 C-44 -41 -12 -48 18 -38 C49 -29 54 4 35 29 C17 51 -21 50 -40 29 Q-51 14 -46 -8Z M-22 -4 Q-19 -26 4 -22 Q28 -20 26 2 Q24 27 0 26 Q-25 24 -22 -4Z','clin-soft','clin');
      const izler = [];
      for(let i=0;i<48;i++) {
        const a=i*2.4, r=beyin ? Math.sqrt((i+.5)/48) : .68+.28*((i*7)%13)/12;
        const x=(beyin?48:45)*Math.cos(a)*r, y=40*Math.sin(a)*r;
        if ((beyin && Math.abs(x)<4) || (!beyin && x>15 && i%4)) continue;
        izler.push([x,y]);
      }
      const gorus = Math.floor(t)%5;
      const kaynak = izler[Math.floor((gorus+.5)*izler.length/5)];
      const aci = [-28,-14,0,14,28][gorus], radyan=aci*Math.PI/180;
      // Paralel kolimatör kanallarıyla hizalı fotonun kamera düzlemindeki konumu.
      const kanal = kaynak[0]*Math.cos(radyan)+kaynak[1]*Math.sin(radyan);
      const derinlik = -kaynak[0]*Math.sin(radyan)+kaynak[1]*Math.cos(radyan);
      const faz = t%1;
      const kamera = yol(S,'M-64 -69 h128 l-6 -13 h-35 l-6 -7 h-36 l-6 7 h-34Z','muted','ink') +
        yol(S,'M-63 -69 h126 v6 H-63Z','basic-soft','basic') +
        dizi(32,i=>yol(S,'M'+(-62+4*i)+' -63 v9','none','muted',2)) +
        S.cizgi([ [kanal,derinlik],[kanal,-67] ],{renk:'accent',kesik:true,w:1}) +
        (faz<.82 ? parcacik(S,kanal,S.lerp(derinlik,-67,faz/.82),3.5,'accent') :
          parcacik(S,kanal,-67,5,'warn'));
      const tutulum = izler.map(([x,y])=>saydam(.19,daire(S,x,y,5.2,'accent'))+
        daire(S,x,y,1.9,'accent')).join('');
      return grup('translate(180 112)',doku+tutulum+grup('rotate('+aci+')',kamera)) +
        S.t(180,201,beyin?'Captación cerebral del trazador':'Captación regional en el miocardio',orta);
    },
    metin:p => p.secim === '0' ? 'Los puntos representan el trazador. La velocidad de captación del ⁹⁹ᵐTc-HMPAO por el tejido cerebral es proporcional al flujo sanguíneo. La cámara detecta los fotones gamma emitidos. [[K6 s. 421]]' :
      'Bajo estrés, la región del miocardio con menor riego capta menos trazador. Esa región se identifica por la menor densidad de puntos. [[K6 s. 421]]'
  });

  VIZ.fk26_pet = el => SEKIL.sahne(el, {
    ...sahne, vbDar:[360,267], vb:[360,267], baslik:'Aniquilación y registro simultáneo del par de detectores',
    secenek:secim('Detección',['Par simultáneo','Registro único']),
    param:[{id:'yon',ad:'Dirección del par',min:0,max:180,adim:10,deger:20,birim:'°'}],
    ciz:(S,t,p) => {
      const u=S.clamp((t-.85)/2.0,0,1), cift=p.secim==='0';
      const indis=Math.round(p.yon/10)%36;
      const halka=dizi(36,i => {
        const etkin=u===1 && (i===indis || (cift && i===(indis+18)%36));
        return grup('rotate('+i*10+')',yol(S,'M81 -6 L93 -7 V7 L81 6Z',
          etkin?'accent':'basic-soft',etkin?'accent':'basic',1));
      });
      const izler=dizi(2,i => grup('rotate('+(p.yon+180*i)+')',
        S.cizgi([ [0,0],[81,0] ],{renk:'accent',w:1.4,kesik:true}) +
        (t>=.85 ? parcacik(S,u*81,0,3.5,'accent') : '')));
      const carp = t<.85 ? parcacik(S,-10*(1-t/.85),0,3,'clin') + parcacik(S,9*(1-t/.85),0,3,'basic') :
        yol(S,'M-4 -4 l8 8 m0 -8 l-8 8','none','warn',2);
      const kayit = (y,alinan,ad) => {
        const taban = [ [88,y],[224,y] ];
        const iz = u===1 && alinan ? [ [88,y],[150,y],[154,y-11],[158,y],[224,y] ] : taban;
        return S.t(76,y+4,ad,{a:'end',c:'k'}) + S.cizgi(iz,{renk:alinan?'basic':'muted',w:2});
      };
      return grup('translate(180 99)',grup('scale(.77)',toraks(S))+halka+izler+carp) +
        kayit(208,true,'Un extremo') + kayit(228,cift,'Extremo opuesto') +
        S.t(237,224,'Tiempo →',{c:'k'}) +
        S.t(180,257,u===1 ? (cift?'Par simultáneo registrado':'Registro único sin pareja') : (t<.85?'Positrón y electrón':'Fotones gamma en sentidos opuestos'),orta);
    },
    metin:p=>p.secim==='0' ? 'Cuando el positrón y el electrón se aniquilan, dos fotones gamma salen en sentidos opuestos. El par de fotones que llega a la vez a los dos detectores confirma su origen. [[K6 s. 422]]' :
      'La aniquilación vuelve a producir dos fotones. Si solo un detector da señal, no se registra coincidencia. [[K6 s. 422]]'
  });

  VIZ.fk26_tarama = el => SEKIL.sahne(el, {
    ...sahne, vb:[360,300], vbDar:[360,300], hareket:false, baslik:'Haz en abanico que atraviesa un corte de tórax',
    param:[{id:'aci',ad:'Ángulo del tubo en el anillo',min:0,max:360,adim:1,deger:0,birim:'°'}],
    ciz:(S,t,p) => {
      // Aynı yelpazedeki her ışının gövde ve akciğer elipsleri içinde kalan kirişleri.
      const aci = p.aci*Math.PI/180, cos=Math.cos(aci), sin=Math.sin(aci);
      const dondur = (x,y) => [x*cos-y*sin,x*sin+y*cos];
      const [sx,sy] = dondur(0,-85);
      function kiris(dx,dy,cx,cy,rx,ry) {
        const x=(sx-cx)/rx, y=(sy-cy)/ry, u=dx/rx, v=dy/ry;
        const a=u*u+v*v, b=x*u+y*v, delta=b*b-a*(x*x+y*y-1);
        return delta>0 ? 2*Math.sqrt(delta)/a : 0;
      }
      const hucreler = 31;
      const ornekler = Array.from({length:hucreler},(_,i)=>{
        const derece=(i-15)*4, r=derece*Math.PI/180;
        const x=88*Math.sin(r), y=88*Math.cos(r);
        const [ex,ey]=dondur(x,y), uzunluk=Math.hypot(ex-sx,ey-sy);
        const dx=(ex-sx)/uzunluk, dy=(ey-sy)/uzunluk;
        const govde=kiris(dx,dy,0,0,65,32);
        const hava=kiris(dx,dy,-32,0,20,21)+kiris(dx,dy,32,0,20,21);
        const kemik=kiris(dx,dy,0,21,7,6);
        return {x,y,derece,gecis:Math.exp(-(govde-.75*hava+2*kemik)/80)};
      });
      const demet = saydam(.13,yol(S,'M0 -85 L76 44 A88 88 0 0 1 -76 44Z','accent')) +
        ornekler.filter((_,i)=>i%3===0).map(n=>S.cizgi([ [0,-85],[n.x,n.y] ],{renk:'accent',w:.65})).join('');
      const cihaz = yol(S,'M-17 -99 h34 l4 6 -12 7 H-9 l-12 -7Z','muted','ink') +
        ornekler.map(n=>grup('rotate('+(-n.derece)+')',yol(S,'M-2.9 88 h5.8 l.2 7 h-6.2Z','basic-soft','basic',.7) +
          saydam(n.gecis,yol(S,'M-2.5 89 h5 v5 h-5Z','basic')))).join('');
      const profil = ornekler.map((n,i)=>[62+i*7.85,269-38*n.gecis]);
      return grup('translate(180 103)',S.daire(0,0,95,{dolgu:'none',renk:'line',w:7}) +
        grup('scale(.76)',toraks(S)) + grup('rotate('+p.aci+')',demet+cihaz)) +
        S.t(180,223,'Intensidad relativa que llega al detector',orta) +
        S.cizgi([ [62,230],[62,269],[298,269] ],{renk:'muted',w:1}) +
        S.cizgi(profil,{renk:'basic',w:2.5}) + S.t(180,288,'Posición en el detector',{a:'middle',c:'k'});
    },
    metin:p=>'Ángulo elegido '+p.aci+'°. El tubo y el detector opuesto giran juntos. La curva muestra de forma esquemática la intensidad que llega al detector según la densidad del tejido y el recorrido del haz en él. [[K6 s. 420]] [[K6 s. 423–424]]'
  });

  VIZ.fk26_bt = (el) => SEKIL.cizim(el, {
    baslik:'Corte frontal del anillo de TC', giris:'Localice el tubo y después seleccione el detector del lado opuesto del anillo. [[K6 s. 424]]',
    gorunumler:[{ad:'Frontal',resim:'../img/fizik/26-bt.webp',en:1024,boy:936,noktalar:[
      nokta(511,157,'Tubo de rayos X','Durante la exploración, el tubo gira alrededor del paciente. [[K6 s. 424]]'),
      nokta(697,698,'Detector','El detector gira con el tubo y permanece frente a él. [[K6 s. 424]]'),
      nokta(509,646,'Mesa del paciente','Cuando el paciente avanza en la mesa respecto al anillo, se obtiene una exploración helicoidal continua. [[K6 s. 424]]'),
      nokta(858,460,'Anillo del escáner','Durante la exploración, el paciente atraviesa la abertura del anillo. [[K6 s. 424]]')
    ]}]
  });
})();
