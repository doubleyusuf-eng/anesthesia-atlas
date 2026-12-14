(() => {
  'use strict';
  const VIZ = window.VIZ;
  const sec = (ad, liste) => ({id:'secili', ad, liste:liste.map(ad => ({ad,d:ad}))});
  const ortada = {a:'middle', c:'b'};
  const nokta = (x,y,ad,metin) => ({x,y,ad,metin});
  const ayrinti = {
    valf: {ad:'Cara de conexión', kirp:[290,270,445,440], parcalar:[1,2,3], sayfa:'222–223'},
    entonox: {ad:'Entrada inferior', kirp:[267,1440,490,580], parcalar:[3,4], sayfa:'229–230'},
    vie: {ad:'Doble pared', kirp:[252,260,257,370], parcalar:[0,1,2], sayfa:'232–233'}
  };
  function resim(el, ad, dosya, boy, noktalar) {
    const detay = ayrinti[dosya];
    const tam = {ad:'Vista general', resim:'../img/fizik/13-'+dosya+'.webp', en:1024, boy, noktalar};
    return SEKIL.cizim(el, {
      baslik:ad, giris:'Pase a la vista detallada o seleccione una pieza para leer su función. [[K6 s. '+detay.sayfa+']]',
      gorunumler:[tam, {...tam, ad:detay.ad, kirp:detay.kirp, noktalar:detay.parcalar.map(i=>noktalar[i])}]
    });
  }
  const valfResmi = el => resim(el,'Cara de conexión de la botella','valf',1089,[
    nokta(512,105,'Vástago de la válvula','La válvula controla el flujo del gas que sale de la botella. [[K6 s. 222]]'),
    nokta(512,423,'Salida de gas','Al abrir la válvula, el contenido pasa de la salida al equipo. [[K6 s. 221–222]]'),
    nokta(412,619,'Orificio del índice de pines','El pin del yugo del equipo encaja en el orificio correspondiente de la válvula de la botella. [[K6 s. 222]]'),
    nokta(613,575,'Otro orificio coincidente','La disposición conjunta de los orificios es específica de cada gas. [[K6 s. 222]]'),
    nokta(380,854,'Hombro','El hombro de la botella lleva un código de color que ayuda a identificar el gas. [[K6 s. 223]]')
  ]);
  const entonoxResmi = el => resim(el,'Botella de Entonox enfriada','entonox',2159,[
    nokta(507,229,'Válvula','La mezcla que sale de la botella pasa por la válvula. En las botellas grandes, el tubo de inmersión lleva aquí una muestra del líquido del fondo. [[K6 s. 229–230]]'),
    nokta(412,763,'Fase gaseosa superior','Tras la estratificación, el gas de arriba es inicialmente rico en oxígeno. [[K6 s. 229]]'),
    nokta(510,1040,'Tubo de inmersión','Que el tubo llegue hasta el líquido retrasa la administración de una mezcla hipóxica. [[K6 s. 229–230]]'),
    nokta(637,1620,'Fase líquida inferior','En el N₂O que se licúa en el fondo hay disuelto aproximadamente un 20% de oxígeno. [[K6 s. 229]]'),
    nokta(510,1915,'Entrada inferior','Cuando el líquido se agota, el tubo de inmersión ya no evita la mezcla hipóxica. [[K6 s. 229]]')
  ]);
  VIZ.fk13_vie = el => resim(el,'Paredes del depósito VIE','vie',1024,[
    nokta(302,326,'Envoltura exterior','La envoltura exterior del depósito es de acero al carbono. [[K6 s. 232]]'),
    nokta(325,440,'Cámara de vacío','El vacío entre los dos recipientes proporciona aislamiento térmico. [[K6 s. 232–233]]'),
    nokta(341,555,'Envoltura interior','El recipiente interior que contiene el oxígeno líquido es de acero inoxidable. [[K6 s. 232]]'),
    nokta(508,653,'Oxígeno líquido','El oxígeno se almacena en estado líquido a unos 7 bar y entre −180 y −150 °C. [[K6 s. 232]]')
  ]);

  // Ortak cihaz parçaları kendi koordinatlarında çizilir.
  const orta = {a:'middle'};
  const yol = (S,d,dolgu='none',renk='ink',w=2) =>
    `<path d="${d}" fill="${S.renk(dolgu)}" stroke="${S.renk(renk)}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
  const konum = (x,y,k,icerik) => `<g transform="translate(${x} ${y}) scale(${k})">${icerik}</g>`;
  function boru(S,pts) {
    return S.cizgi(pts,{renk:'muted',w:8}) + S.cizgi(pts,{renk:'paper',w:4});
  }
  function tup(S,x,y,k,seviye=0,t=0,tanecik=0) {
    const taban=130, yuzey=taban-seviye;
    let govde=yol(S,'M25 27V19H41V27C41 32 60 33 61 52V119Q61 132 49 134H17Q5 132 5 119V52C6 33 25 32 25 27Z','basic-soft');
    govde+=yol(S,'M25 19V8H41V19ZM31 8V3H36V8M22 2H45M41 11H49V16H41','muted');
    govde+=yol(S,'M10 116V55Q10 42 23 37M56 54V117Q56 125 50 128','none','muted',1);
    if(seviye) govde+=yol(S,`M8 ${yuzey}Q33 ${yuzey+3} 58 ${yuzey}V119Q58 130 49 131H17Q8 130 8 119Z`,'clin-soft','clin',1);
    for(let i=0;i<tanecik;i++) {
      const px=13+(i*13)%40+2*Math.sin(t+i), py=46+((i*17)%71)/71*(yuzey-51)+2*Math.cos(t+i);
      govde+=S.daire(px,py,1.6,{renk:'basic',dolgu:'basic',w:1});
    }
    return konum(x,y,k,govde);
  }
  function kadran(S,x,y,r,oran) {
    let g=S.daire(0,0,24,{dolgu:'paper',renk:'muted',w:3});
    for(let i=0;i<=8;i++) {
      const a=(135+27*i)*Math.PI/180;
      g+=S.cizgi([ [17*Math.cos(a),17*Math.sin(a)],[20*Math.cos(a),20*Math.sin(a)] ],{renk:'muted',w:1.3});
    }
    const a=(135+216*oran)*Math.PI/180;
    return konum(x,y,r/24,g+S.cizgi([ [0,0],[16*Math.cos(a),16*Math.sin(a)] ],{renk:'accent',w:2.5})+S.daire(0,0,2,{dolgu:'ink'}));
  }
  // Aynı bileşende mekanizma ile gerçek parçaların noktalı görünümü arasında geçiş.
  function gorunumSec(el, mekanizma, parcalar) {
    el.innerHTML = '<div class="seg" role="group" aria-label="Vista de la figura"><button type="button" aria-pressed="true">Mecanismo</button><button type="button" aria-pressed="false">Buscar las piezas</button></div>';
    const dugmeler = [...el.querySelectorAll('button')];
    let alan = document.createElement('div');
    el.append(alan);
    let kapat = mekanizma(alan);
    dugmeler.forEach((dugme,i) => dugme.onclick = () => {
      if (dugme.getAttribute('aria-pressed') === 'true') return;
      kapat();
      const yeni = document.createElement('div');
      alan.replaceWith(yeni);
      alan = yeni;
      dugmeler.forEach(b => b.setAttribute('aria-pressed', String(b === dugme)));
      kapat = (i ? parcalar : mekanizma)(alan);
    });
    return () => kapat();
  }

  VIZ.fk13_valf = el => gorunumSec(el, alan => SEKIL.sahne(alan,{
    baslik:'Corte lateral de la cara de la válvula y de los pines del yugo', vb:[360,218], vbDar:[360,218],
    secenek:sec('Disposición de los pines',['Coincide','No coincide']),
    ciz:(S,t,{secili})=>{
      const uyum=secili==='Coincide';
      const dx=uyum?0:26, alt=uyum?149:164;
      // Valfin düz yüzünde bir gaz kanalı ve iki kör yuva; karşı yüz ayrı parçadır.
      let g=yol(S,'M71 50H97V66H124Q134 66 134 76V173H72V76H71Z','basic-soft')+
        yol(S,'M80 66V41H94V66ZM80 41V31H94V41','line')+
        yol(S,'M74 173H128V183Q153 188 159 206H44Q51 188 74 183Z','line')+
        yol(S,'M92 172V91H134V105H104V172','paper','basic')+
        yol(S,'M134 121H113V128H134M134 146H113V153H134','paper','muted');
      g+=konum(dx,0,1,yol(S,'M138 73H172L185 84V111L172 119V170H138Z','clin-soft','clin')+
        yol(S,'M138 90H226V105H138','paper','basic')+
        yol(S,'M138 86H134V92H138M138 104H134V110H138','ink')+
        yol(S,'M138 121H116Q112 124 116 128H138Z','muted')+
        yol(S,`M138 ${alt-3}H116Q112 ${alt} 116 ${alt+4}H138Z`,'muted'));
      if(uyum) g+=S.ok([ [98,147],[98,98],[217,98] ],{renk:'basic',w:2});
      else g+=S.cizgi([ [135,161],[142,168] ],{renk:'crit',w:3})+S.cizgi([ [142,161],[135,168] ],{renk:'crit',w:3});
      return g+S.t(96,19,'Válvula de la botella',orta)+S.t(223,56,'Yugo',orta)+
        S.t(240,146,uyum?['Pines','en sus orificios']:['Pin inferior','toca la cara']);
    },
    metin:({secili})=>secili==='Coincide'?'Los pines del yugo entran en los orificios de la válvula. Cuando las dos caras se unen, la salida de gas encaja en la entrada del equipo. [[K6 s. 222]]':'Uno de los pines no puede entrar en el orificio. Queda un espacio entre las caras de conexión y no se logra la estanqueidad. [[K6 s. 222]]'
  }),valfResmi);

  const entonoxHalleri=['Mezclado','Estratificado','Líquido agotado'];
  VIZ.fk13_entonox = el => gorunumSec(el, alan => SEKIL.sahne(alan,{
    baslik:'Fase que entra en el tubo de inmersión en un corte de la botella de Entonox',vb:[360,247],vbDar:[360,247],hareket:true,
    secenek:sec('Contenido de la botella',entonoxHalleri),
    ciz:(S,t,{secili})=>{
      const i=entonoxHalleri.indexOf(secili), sivi=i===1;
      const yolNoktalari=[ [105,202],[105,44],[137,44],[156,44] ];
      let g=tup(S,54,22,1.55,sivi?54:0,t,14)+
        boru(S,yolNoktalari)+S.akis(yolNoktalari,t,{renk:sivi?'clin':'basic',n:6,r:2});
      g+=S.cizgi([ [119,72],[161,72],[177,85] ],{renk:'muted',w:1})+
        S.t(184,88,sivi?'Gas rico en O₂':i?'Vapor pobre en O₂':'O₂ + N₂O', {c:'b'});
      g+=S.cizgi([ [108,202],[160,202],[177,183] ],{renk:'muted',w:1})+
        S.t(184,181,sivi?['N₂O líquido','≈ 20% O₂']:['En el tubo de inmersión','entra gas']);
      return g;
    },
    metin:({secili})=>[
      'En la botella, la mezcla de 50% de O₂ y 50% de N₂O está en estado gaseoso. [[K6 s. 228]]',
      'Por debajo de −5,5 °C puede producirse estratificación. En una botella grande, el tubo de inmersión toma una muestra del líquido del fondo y retrasa la administración de una mezcla hipóxica. [[K6 s. 228–230]]',
      'Cuando el líquido se agota, el tubo de inmersión conduce vapor con menos oxígeno. [[K6 s. 229–230]]'
    ][entonoxHalleri.indexOf(secili)]
  }),entonoxResmi);

  const gazlar = {
    'O₂':[137,false,'224'], 'CO₂':[50,true,'224–225'], 'N₂O':[44,true,'225'],
    'Aire medicinal':[137,false,'225'], 'Entonox':[137,false,'225'], 'Heliox':[137,false,'225']
  };
  VIZ.fk13_gaz = el => SEKIL.sahne(el,{
    baslik:'Fases y presión de la botella',vb:[360,211],vbDar:[360,211],hareket:true,
    secenek:sec('Gas',Object.keys(gazlar)),
    ciz:(S,t,{secili})=>{
      const [p,sivi]=gazlar[secili];
      let g=tup(S,15,22,1.17,sivi?52:0,t,16)+boru(S,[ [71,38],[94,38],[94,57] ])+
        kadran(S,94,70,17,p/137)+S.t(62,205,sivi?'Líquido + vapor':'Gas',orta);
      g+=S.t(139,24,'Presión de almacenamiento (bar)',{c:'b'});
      Object.entries(gazlar).forEach(([ad,[bar]],i)=>{
        const y=49+i*26,son=202+bar*.74,renk=ad===secili?'accent':'muted';
        g+=S.t(192,y+4,ad,{a:'end',c:'k'})+
          S.cizgi([ [203,y],[son,y] ],{renk,w:ad===secili?7:3})+S.t(son+8,y+4,String(bar),{c:'k'});
      });
      return g;
    },
    metin:({secili})=>{const [p,sivi,s]=gazlar[secili];return secili+' se almacena a temperatura ambiente a '+p+' bar en '+(sivi?'forma de líquido y vapor':'forma de gas')+'. [[K6 s. '+s+']]';}
  });

  const sicakliklar=['20 °C','36,6 °C','40 °C'];
  const izotermMetni=[
    'A 20 °C, el volumen disminuye y el vapor se condensa en la meseta de 52 bar. Cuando todo se ha licuado, la presión aumenta con rapidez. [[K6 s. 226]]',
    'El punto crítico es 36,6 °C y 72 bar. [[K6 s. 225]]',
    'A 40 °C, durante la compresión la presión sube de forma continua y no se forma fase líquida. [[K6 s. 225]]'
  ];
  // Hacimler boyutsuz çizim koordinatlarıdır. Yalnız kaynakta verilen iki basınç işaretlidir.
  function izoterm(i,v) {
    if(i===0) return v<0.18 ? 52+38*(1-v/0.18)**2 : v<0.58 ? 52 : 52/(1+2.3*(v-0.58));
    if(i===1) return v<0.33 ? 72+21*((0.33-v)/0.33)**3 : 72/(1+2.7*(v-0.33)**2);
    return 96/(1+1.05*v*v+0.18*v);
  }
  VIZ.fk13_izoterm = el => SEKIL.grafik(el,{
    baslik:'Diagrama presión–volumen del N₂O',vb:[550,285],vbDar:[360,272],
    x:{min:0,max:1,ad:'Volumen → (cual.)'},y:{min:0,max:100,ad:'Presión (bar)',adimlar:[52,72]},
    secenek:sec('Isoterma',sicakliklar),
    egriler:sicakliklar.map((ad,i)=>({f:v=>izoterm(i,v),kesik:true,renk:'muted',w:1.4,goster:p=>p.secili!==ad}))
      .concat(sicakliklar.map((ad,i)=>({f:v=>izoterm(i,v),renk:'accent',goster:p=>p.secili===ad}))),
    noktalar:p=>p.secili===sicakliklar[1]?[{x:.33,y:72,ad:'Punto crítico'}]:[],
    ek:(S,p,X,Y)=>p.secili===sicakliklar[0]?S.t(X(.38),Y(52)-10,'Líquido + vapor',orta):'',
    okuma:p=>izotermMetni[sicakliklar.indexOf(p.secili)]
  });
  const evreler=['A · Mucho líquido','B · Poco líquido','C · Última gota','D · Solo gas'];
  VIZ.fk13_bosalma = el => SEKIL.sahne(el,{
    baslik:'Nivel de líquido, manómetro y curva de presión',vb:[360,239],vbDar:[360,239],hareket:true,
    secenek:sec('Fase de vaciado',evreler),
    ciz:(S,t,{secili})=>{
      const i=evreler.indexOf(secili), x=[142,192,239,302][i];
      const basinc=x=>x<=239?1:Math.exp(-(x-239)/45);
      const py=x=>177-92*basinc(x);
      const egri=Array.from({length:108},(_,j)=>[129+2*j,py(129+2*j)]);
      const seviye=[64,27,3,0][i], yuzey=187-seviye;
      let g=tup(S,8,57,1,seviye,t,[8,14,18,6][i])+boru(S,[ [55,70],[80,70],[80,48] ])+
        kadran(S,80,41,21,basinc(x))+boru(S,[ [80,70],[101,70] ])+
        S.akis([ [44,107],[41,78],[47,70],[101,70] ],t,{n:i===3?2:4,r:2.1,renk:'basic'});
      if(seviye) {
        for(const px of [27,40,53]) {
          g+=S.akis([ [px,yuzey],[px+2,yuzey-11],[px-1,yuzey-22] ],t+px,{n:1,r:2.2,renk:'clin'});
        }
      }
      g+=S.ok([ [125,180],[125,43] ])+S.ok([ [125,180],[346,180] ])+S.t(130,33,'Presión')+
        S.cizgi(egri,{renk:'accent',w:3})+S.cizgi([ [239,85],[239,180] ],{renk:'muted',kesik:true,w:1});
      [142,192,239,302].forEach((xx,j)=>{
        g+=S.daire(xx,py(xx),j===i?5:3,{dolgu:j===i?'accent':'paper',renk:'accent'})+
          S.t(xx,py(xx)-11,'ABCD'[j],{a:'middle',c:j===i?'b':'m'});
      });
      return g+S.t(295,207,'Tiempo →',orta);
    },
    metin:({secili})=>secili===evreler[3]?'En la situación D el líquido se ha agotado. Mientras continúa la salida de gas, la presión disminuye de forma exponencial. [[K6 s. 228]]':'A medida que el líquido se evapora, repone el vapor extraído. A temperatura constante, de A a C el manómetro marca la misma presión. [[K6 s. 227–228]]'
  });
  VIZ.fk13_manifold = el => SEKIL.sahne(el,{
    baslik:'Suministro de oxígeno con dos baterías',vb:[360,240],vbDar:[360,240],hareket:true,
    secenek:sec('Estado de la batería activa',['Suministrando','Presión baja']),
    ciz:(S,t,{secili})=>{
      const etkin=secili==='Suministrando'?0:1;
      let g='';
      [0,1].forEach(i=>{
        const sol=i?218:13, son=i?170:148;
        for(let j=0;j<3;j++) {
          const x=sol+40*j;
          g+=tup(S,x,115,.52)+boru(S,[ [x+25,122],[x+31,122],[x+31,100] ]);
        }
        const hat=[ [sol+31,100],[sol+111,100] ];
        const bag=[ [sol+71,100],[sol+71,73],[son,73] ];
        g+=boru(S,hat)+boru(S,bag);
        if(etkin===i) {
          for(let j=0;j<3;j++) {
            const x=sol+31+j*40;
            g+=S.akis([ [x,121],[x,100],[sol+71,100] ],t,{renk:'accent',n:2,r:2.3});
          }
          g+=S.akis(bag,t,{renk:'accent',n:4,r:3});
        }
        g+=S.t(sol+62,212,i?'Batería de reserva':'Primera batería',orta);
      });
      const cikis=[ [160,65],[160,39],[310,39] ];
      return g+boru(S,cikis)+S.akis(cikis,t,{n:5,r:3})+
        yol(S,'M145 64H174V82H145ZM151 64V57Q160 47 168 57V64','clin-soft','clin')+
        S.t(298,24,'Línea · 4 bar',orta)+S.t(163,133,['Presión','(reductor)'],orta);
    },
    metin:({secili})=>secili==='Suministrando'?'La primera batería suministra oxígeno. La presión de 137 bar de la botella llena se reduce a 4 bar en la línea central. [[K6 s. 231–232]]':'Cuando baja la presión de la primera batería, la batería de reserva entra en funcionamiento de forma automática y alimenta la misma línea. [[K6 s. 231–232]]'
  });
  const tr = value => value.toLocaleString('es-ES',{maximumFractionDigits:4});
  VIZ.fk13_dayanim = el => SEKIL.grafik(el,{
    baslik:'Presión de llenado y de diseño', vb:[640,300], vbDar:[360,290],
    x:{min:0,max:137,ad:'Presión de llenado (bar)',adimlar:[0,44,137]},
    y:{min:0,max:227.42,ad:'Diseño (bar)',adimlar:[0,137]},
    param:[{id:'basinc',ad:'Presión de llenado',min:44,max:137,adim:1,deger:137,birim:'bar'}],
    egriler:[{f:x=>1.66*x}],noktalar:p=>[{x:p.basinc,y:p.basinc*1.66}],
    okuma:p=>tr(p.basinc)+' bar × 1,66 = '+tr(1.66*p.basinc)+' bar de presión de diseño. [[K6 s. 221]]'
  });
  const oran = p => p.secili==='Clima cálido' ? 0.67 : 0.75;
  VIZ.fk13_dolum = el => SEKIL.grafik(el,{
    baslik:'Capacidad de agua y masa de gas', vb:[640,300], vbDar:[360,290],
    secenek:sec('Relación de llenado',['Reino Unido','Clima cálido']),
    x:{min:0,max:1,ad:'Capacidad de agua (kg)',adimlar:[0,0.5,1]},
    y:{min:0,max:0.75,ad:'Masa de gas (kg)',adimlar:[0,0.75]},
    param:[{id:'su',ad:'Capacidad de agua',min:0,max:1,adim:0.01,deger:1,birim:'kg'}],
    egriler:[{f:(x,p)=>x*oran(p)}],noktalar:p=>[{x:p.su,y:p.su*oran(p)}],
    okuma:p=>tr(p.su)+' kg × '+tr(oran(p))+' = '+tr(p.su*oran(p))+' kg de gas. [[K6 s. 227]]'
  });
  VIZ.fk13_verim = el => SEKIL.grafik(el,{
    baslik:'Volúmenes de oxígeno líquido y gaseoso',vb:[640,280],vbDar:[360,270],
    x:{min:0,max:1,ad:'Oxígeno líquido (L)',adimlar:[0,0.5,1]},
    y:{min:0,max:842,ad:'Gas · STP (L)',adimlar:[0,421,842]},
    param:[{id:'hacim',ad:'Oxígeno líquido',min:0,max:1,adim:0.01,deger:1,birim:'L'}],
    egriler:[{f:v=>842*v}],noktalar:p=>[{x:p.hacim,y:842*p.hacim}],
    okuma:p=>p.hacim.toLocaleString('es-ES')+' L de líquido × 842 = '+(842*p.hacim).toLocaleString('es-ES',{maximumFractionDigits:2})+' L de gas (STP). [[K6 s. 232]]'
  });
  const vakumYollari=['Aspirado','Protección de la fuente','Eliminación del gas'];
  VIZ.fk13_vakum = el => SEKIL.sahne(el,{
    baslik:'Vías líquida y gaseosa del aspirador',vb:[360,234],vbDar:[360,234],hareket:true,
    secenek:sec('Recorrido',vakumYollari),
    ciz:(S,t,{secili})=>{
      const aspirat=[ [16,90],[34,76],[69,76],[83,90],[83,128],[83,160] ];
      const emme=[ [118,123],[118,78],[170,78],[219,78],[219,105],[246,105] ];
      const egzoz=[ [280,105],[303,105],[303,70],[344,70] ];
      const filtre=(x,y)=>konum(x,y,1,yol(S,'M-14 -4L-8 -10H8L14 -4V4L8 10H-8L-14 4Z','paper','clin')+
        yol(S,'M-6 6L-3 -6L0 6L3 -6L6 6','none','clin',1.3));
      let g=yol(S,'M67 111H135L132 180Q132 191 122 191H79Q69 191 69 180Z','basic-soft')+
        yol(S,'M71 161Q88 157 103 161T132 161L130 181Q129 188 122 188H80Q72 188 72 181Z','clin-soft','clin',1)+
        boru(S,aspirat.slice(0,5))+boru(S,emme)+boru(S,egzoz)+
        yol(S,'M65 107H137V116H65Z','muted')+
        yol(S,'M237 91Q243 82 260 82Q283 82 287 103V126H237Z','basic-soft')+
        S.daire(261,105,13,{renk:'basic',dolgu:'paper'})+
        yol(S,'M253 109Q251 97 261 96Q274 98 268 109Q260 117 257 106Q256 101 262 101','none','basic')+
        boru(S,[ [219,79],[219,59] ])+kadran(S,219,44,18,.32)+filtre(174,78)+filtre(303,82);
      const i=vakumYollari.indexOf(secili);
      g+=S.akis([aspirat,emme,egzoz][i],t,{renk:i?'basic':'clin',r:3.2,n:5});
      return g+S.t(32,61,'Punta',orta)+S.t(99,216,'Reservorio',orta)+
        S.t(164,111,['Línea','(filtro)'],orta)+S.t(260,153,'Bomba',orta)+S.t(304,39,['Bacteriano','(filtro)'],orta);
    },
    metin:({secili})=>({
      'Aspirado':'La manguera de luz ancha lleva el aspirado hasta el recipiente colector. [[K6 s. 234]]',
      'Protección de la fuente':'El gas aspirado desde la parte superior del reservorio pasa por el filtro de línea, que protege la fuente de vacío. [[K6 s. 234]]',
      'Eliminación del gas':'El gas que la bomba expulsa a la atmósfera pasa por el filtro bacteriano. [[K6 s. 234]]'
    })[secili]
  });

  const koseler=['Los tres a la vez','Quitar combustible','Quitar el comburente','Suprimir la ignición'];
  VIZ.fk13_yangin = el => SEKIL.sahne(el,{
    baslik:'Los tres elementos necesarios para la combustión',vb:[360,246],vbDar:[360,246],hareket:true,
    secenek:sec('Condición',koseler),
    ciz:(S,t,{secili})=>{
      const eksik=koseler.indexOf(secili)-1;
      const xy=[ [180,48],[76,176],[284,176] ];
      const simgeler=[
        yol(S,'M-7 -20H7V-10L12 -6V14Q12 18 8 18H-8Q-12 18 -12 14V-6L-7 -10ZM-8 -24H8V-20H-8Z','clin-soft','clin')+
          yol(S,'M-9 1Q-4 -2 2 1T9 1V14H-9Z','clin','clin',1),
        S.daire(-6,-2,11,{dolgu:'basic-soft',renk:'basic'})+S.daire(9,4,11,{dolgu:'basic-soft',renk:'basic'}),
        yol(S,'M-21 13L-8 -2L12 -19Q17 -21 21 -15L5 2L-5 7Z','paper','warn')+
          yol(S,'M-23 14L-28 17M-25 9L-30 8M-19 17L-20 22','none','warn')
      ];
      let g='';
      for(let i=0;i<3;i++) {
        const j=(i+1)%3;
        g+=S.cizgi([xy[i],xy[j]],{renk:'muted',kesik:eksik===i||eksik===j,soluk:eksik===i||eksik===j});
      }
      xy.forEach(([x,y],i)=>{
        g+=konum(x,y,1,S.daire(0,0,31,{dolgu:'paper',renk:eksik===i?'muted':['clin','basic','warn'][i]})+simgeler[i]+
          (eksik===i?yol(S,'M-22 22L22 -22','none','ink',3):''));
      });
      if(eksik<0) {
        const h=5*Math.sin(4*t);
        g+=konum(180,144,1,yol(S,`M0 13C-24 11 -22 -5 -11 -18Q-12 -8 -6 -9Q1 -17 0 ${-32+h}Q16 -21 13 -9Q21 -12 19 -16Q27 5 10 12Z`,'warn-soft','warn')+
          yol(S,'M0 10Q-7 5 -4 -1Q1 -5 3 -13Q15 3 5 10Z','warn','warn'));
      }
      return g+S.t(232,47,'Combustible')+S.t(78,230,'Comburente',orta)+S.t(277,230,'Ignición',orta);
    },
    metin:({secili})=>[
      'Para que la combustión se mantenga, deben coincidir el combustible, el comburente y una fuente de ignición. [[K6 s. 235]]',
      'Se ha quitado el vértice del combustible. El vapor del alcohol usado para limpiar la piel puede acumularse en espacios cerrados. [[K6 s. 236]]',
      'Se ha quitado el vértice del comburente. El circuito cerrado, la evacuación de gases residuales y la ventilación reducen la acumulación de oxígeno en el entorno. [[K6 s. 235–236]]',
      'Se ha quitado el vértice de la ignición. El electrobisturí, el arco eléctrico y la descarga estática pueden ser fuentes de ignición. [[K6 s. 236]]'
    ][koseler.indexOf(secili)]
  });

  VIZ.fk13_regulator3b = el => {
    let yedekAlan, giris=137;
    const altBasinc=137/2;
    // Aynı kaydırıcı WebGL bulunmadığında kesiti de günceller.
    function yedegiCiz() {
      if(!yedekAlan) return;
      const S=SEKIL.yardim(true), aciklik=(137-giris)/(137-altBasinc), dy=8*aciklik;
      const govde=yol(S,'M134 133V79Q134 57 155 54H213Q234 57 234 79V157H134Z','basic-soft')+
        yol(S,'M139 135H176L182 141L189 135H230M182 135V111','none','muted',4)+
        yol(S,`M136 103Q161 101 182 ${106+dy}Q207 102 232 103M182 ${106+dy}V${138+dy}M174 ${146+dy}L182 ${138+dy}L190 ${146+dy}Z`,'clin-soft','clin',3)+
        yol(S,`M182 58L169 64L195 70L169 76L195 83L169 90L194 96L182 ${104+dy}`,'none','ink',2);
      yedekAlan.innerHTML='<svg viewBox="0 0 360 218" role="img" aria-label="Corte de un regulador con muelle, diafragma y válvula">'+
        tup(S,9,47,.96)+boru(S,[ [55,60],[94,60],[94,149],[134,149] ])+boru(S,[ [232,120],[324,120] ])+
        govde+S.t(32,207,tr(giris)+' bar')+S.t(291,146,'4 bar',orta)+S.t(248,72,'Muelle')+S.t(248,99,'Diafragma')+S.t(166,185,'Válvula',orta)+'</svg>';
    }
    return SEKIL.uc(el,{
      baslik:'Corte de la botella de oxígeno y del regulador de presión',gorus:{target:[0,.66,0],dist:3.25,theta:.06,phi:1.42,fitAspect:1.24},
      param:[{id:'giris',ad:'Presión de la botella',min:altBasinc,max:137,adim:.5,deger:137,birim:'bar'}],
      kur(K,G,A) {
        const {THREE:T,MAT,put,std,lathe,cylG}=K;
        const pirinc=std(0xBA9354,.45,.45), diyaframRenk=std(0x237884,.54), valfRenk=std(0xD48238,.45);
        const silindir=(x,y,r1,r2,h,mat,rz=0)=>put(G,new T.Mesh(cylG(r1,r2,h,48),mat),x,y,0,0,0,rz);
        // Tüpün bombeli omzu, boyun valfi ve regülatöre giden rijit giriş.
        put(G,lathe([ [.01,.02],[.18,.02],[.215,.06],[.22,.12],[.22,.72] ],MAT.dark),-.53,0,0);
        put(G,lathe([ [.22,.72],[.219,.77],[.20,.82],[.16,.87],[.07,.90],[.055,.93],[.055,.97] ],MAT.o2),-.53,0,0);
        silindir(-.53,1,.066,.066,.10,pirinc);
        silindir(-.53,1.08,.027,.027,.07,MAT.chrome);
        silindir(-.53,1.13,.092,.092,.035,MAT.dark);
        function hat(pts,r,mat) {
          const egri=new T.CatmullRomCurve3(pts.map(p=>new T.Vector3(...p)));
          return put(G,new T.Mesh(new T.TubeGeometry(egri,64,r,12,false),mat));
        }
        hat([ [-.48,1,0],[-.31,1,0],[-.22,.91,0],[-.22,.53,0],[-.13,.48,0],[.045,.48,0] ],.031,pirinc);
        const cx=.28;
        const cidar=MAT.shell2.clone(); cidar.side=T.DoubleSide;
        // Arka yarı ve iki kesit kenarı açık ön yüzden mekanizmayı görünür kılar.
        const profil=[ [.005,.37],[.21,.37],[.242,.40],[.242,1.04],[.21,1.10],[.09,1.13],[.01,1.13] ];
        put(G,new T.Mesh(new T.LatheGeometry(profil.map(v=>new T.Vector2(...v)),56,Math.PI/2,Math.PI),cidar),cx,0,0);
        for(const yon of [-1,1]) hat(profil.map(([r,y])=>[cx+yon*r,y,0]),.009,MAT.metal);
        silindir(cx,1.14,.078,.078,.045,MAT.dark);
        hat([ [cx+.23,.67,0],[cx+.39,.67,0],[cx+.53,.67,0] ],.037,MAT.chrome);
        silindir(cx+.47,.67,.055,.055,.07,pirinc,Math.PI/2);
        // Sabit valf yuvası ortada açıktır. Konik tapa alçaldıkça giriş aralığı genişler.
        const halka=new T.RingGeometry(.055,.235,64,1,0,Math.PI);
        const yuva=put(G,new T.Mesh(halka,cidar),cx,.55,0,-Math.PI/2);
        yuva.material.side=T.DoubleSide;
        const tapa=silindir(cx,.525,.016,.072,.065,valfRenk);
        const mil=silindir(cx,.65,.014,.014,.25,MAT.chrome);
        // Merkez yayla hareket ederken diyaframın dış çemberi gövdeye sabit kalır.
        const zarProfil=[ [.001,0],[.072,0],[.102,0],[.147,0],[.19,0],[.235,0] ];
        const zarMat=diyaframRenk.clone();
        zarMat.side=T.DoubleSide;
        const zar=put(G,lathe(zarProfil,zarMat,48),cx,.783,0);
        const zarKonumu=zar.geometry.attributes.position;
        let sonGiris;

        const pul=silindir(cx,.799,.098,.098,.022,MAT.dark);
        const tur=5;
        const yay=hat(Array.from({length:101},(_,i)=>{
          const a=2*Math.PI*tur*i/100;
          return [.075*Math.cos(a),.28*i/100,.075*Math.sin(a)];
        }),.011,pirinc);
        yay.position.set(cx,.81,0);
        // Hareket çizim ölçeğindedir. Akım renkleri yüksek ve düşük basınç taraflarını ayırır.
        const akisYolu=new T.CatmullRomCurve3([ [-.46,1,.002],[-.31,1,.002],[-.22,.91,.002],[-.22,.53,.002],
          [-.13,.48,.002],[cx-.05,.48,.002],[cx+.046,.52,.002],[cx+.04,.58,.002],[cx+.10,.65,.002],[cx+.24,.67,.002],[cx+.53,.67,.002] ].map(p=>new T.Vector3(...p)));
        const parcaciklar=Array.from({length:9},()=>put(G,new T.Mesh(new T.SphereGeometry(.013,12,8),diyaframRenk)));
        const gEt=A.etiket('',[-.53,.55,.22]);
        A.etiket('4 bar',[cx+.49,.76,0]);
        return {upd(dt,t,p){
          const d=.045*(137-p.giris)/(137-altBasinc);
          tapa.position.y=.525-d; mil.position.y=.65-d; pul.position.y=.799-d;
          if(sonGiris!==p.giris){
            for(let i=0;i<zarKonumu.count;i++){
              const r=Math.hypot(zarKonumu.getX(i),zarKonumu.getZ(i));
              zarKonumu.setY(i,-d*(1-Math.min(1,r/.235)**2));
            }
            zarKonumu.needsUpdate=true;
            zar.geometry.computeVertexNormals();
            sonGiris=p.giris;
          }
          yay.position.y=.81-d; yay.scale.y=1+d/.28;
          gEt.el.textContent=tr(p.giris)+' bar';
          parcaciklar.forEach((m,i)=>m.position.copy(akisYolu.getPointAt((i/parcaciklar.length+t*.18)%1)));
        }};
      },
      metin:p=>{
        giris=p.giris; yedegiCiz();
        return 'Entrada '+tr(giris)+' bar, línea 4 bar. [[K6 s. 231–232]] El diafragma turquesa situado bajo el muelle dorado detecta la presión de salida. Cuando la presión de salida baja, la abertura de la válvula naranja aumenta; cuando vuelve al valor deseado, se estrecha. [[K6 s. 107]] El límite inferior del deslizador es solo ilustrativo.';
      },
      yedek:alan=>{yedekAlan=alan; yedegiCiz();}
    });
  };
})();
