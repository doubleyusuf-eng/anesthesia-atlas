(function () {
  'use strict';
  const VIZ = window.VIZ;
  const rad = Math.PI / 180;
  const kritik = Math.asin(1 / 1.5) / rad;
  const derece = aci => aci.toLocaleString('es-ES', { maximumFractionDigits: 1 }) + '°';
  const secim = (ad, adlar) => ({ id: 'secili', ad, liste: adlar.map(ad => ({ d: ad, ad })) });
  const ortala = { a: 'middle', c: 'b' };

  // Cepheler iki ortamda aynı frekanstadır. Sınırda faz süreklidir.
  function dalga(S, merkez, yon, gelen, aralik, faz, renk, kirp) {
    const ux = Math.sin(yon * rad), uy = -Math.cos(yon * rad);
    const boy = gelen ? 80 : 108, yariEn = 13 * Math.abs(uy);
    const nokta = (d, h) => [merkez[0] + d * ux - h * uy, merkez[1] + d * uy + h * ux];
    const yonIsareti = gelen ? -1 : 1;
    const uzak = boy * yonIsareti, yakin = -boy * yonIsareti;
    let svg = S.cizgi([nokta(yakin,-yariEn), nokta(uzak,-yariEn), nokta(uzak,yariEn),
      nokta(yakin,yariEn)], {renk:'none',dolgu:renk,soluk:true});
    for (let k = -Math.ceil(boy/aralik); k <= Math.ceil(boy/aralik); k++) {
      const mesafe = ((faz % 1) + k) * aralik;
      if (Math.abs(mesafe) > boy) continue;
      svg += S.cizgi([nokta(mesafe,-yariEn),nokta(mesafe,yariEn)],{renk,w:1.6});
    }
    const bas = gelen ? nokta(uzak,0) : merkez;
    const son = gelen ? merkez : nokta(uzak,0);
    return '<g clip-path="url(#' + kirp + ')">' + svg + S.ok([bas,son],{renk,w:2.4}) + '</g>';
  }

  // Yerel koordinatlarda sıfır yukarıyı, 180° aşağıyı gösterir.
  const polar = (a,r) => [r*Math.sin(a*rad), -r*Math.cos(a*rad)];
  const yay = (a,b,r) => Array.from({length:33}, (_,i)=>polar(a+(b-a)*i/32,r));
  function levha(S,id,x,y,w,h) {
    return `<defs><linearGradient id="fk15a-${id}" x2="0" y2="1">
      <stop stop-color="${S.renk('basic')}" stop-opacity=".27"/>
      <stop offset=".09" stop-color="${S.renk('basic-soft')}"/>
      <stop offset="1" stop-color="${S.renk('basic')}" stop-opacity=".13"/>
      </linearGradient></defs>
      <path d="M${x} ${y}h${w}v${h}h-${w}Z" fill="url(#fk15a-${id})"/>` +
      S.cizgi([ [x,y],[x+w,y] ],{renk:'basic',w:1.6});
  }
  function snell(S,t,aci) {
    const x=S.w/2, y=181, kirilma=Math.asin(Math.sin(aci*rad)/1.5)/rad;
    const merkez=[0,0], cikis=180-kirilma;
    let svg=levha(S,'levha',5,y,S.w-10,143) +
      S.t(9,24,'Aire · n ≈ 1',{c:'b'}) +
      S.t(S.w-9,24,'Incidencia '+derece(aci),{a:'end',c:'b',renk:'accent'}) +
      S.t(9,348,'Vidrio · n ≈ 1,5',{c:'b'}) +
      S.t(S.w-9,348,'Refracción '+derece(kirilma),{a:'end',c:'b',renk:'clin'}) +
      `<g transform="translate(${x} ${y})"><defs>
        <clipPath id="fk15a-ust"><rect x="-150" y="-145" width="300" height="145"/></clipPath>
        <clipPath id="fk15a-alt"><rect x="-150" width="300" height="141"/></clipPath>
      </defs>`;
    // Aynı aralıklı iki ölçek üzerinde normalden sapmayı karşılaştır.
    for(const bas of [0,180]){
      svg+=S.cizgi(yay(bas,bas-90,119),{renk:'muted',w:1});
      for(let d=0;d<=90;d+=5){
        const a=bas-d;
        svg+=S.cizgi([polar(a,119),polar(a,d%15?115:110)],{renk:'muted',w:1});
        if(d && d%30===0 && d<90) svg+=S.t(...polar(a,143).map((v,i)=>v+5*i),d+'°',{a:'middle',c:'k m'});
      }
    }
    svg+=S.cizgi([ [0,-145],[0,139] ],{renk:'muted',kesik:true,w:1.4})+
      S.t(12,-119,'Normal',{c:'m k'})+
      S.cizgi([merkez,polar(180-aci,105)],{renk:'muted',kesik:true,w:1.7});
    for(const [a,b,r,renk] of [ [0,-aci,48,'accent'],[180,cikis,60,'clin'] ]){
      svg+=S.cizgi([merkez,...yay(a,b,r),merkez],{renk:'none',dolgu:renk,soluk:true})+
        S.cizgi(yay(a,b,r),{renk,w:2})+S.cizgi([polar(b,110),polar(b,122)],{renk,w:4});
    }
    svg+=dalga(S,merkez,180-aci,true,22.5,t,'accent','fk15a-ust')+
      dalga(S,merkez,cikis,false,15,t,'clin','fk15a-alt');
    // Döner kaynağın çıkış penceresi doğrudan geliş ışınına bakar.
    return svg+`<g transform="rotate(${-aci}) scale(${Math.min(1,7*Math.cos(aci*rad))} 1)">
      <path d="M-10 -84V-103L-7 -108H7L10 -103V-84L7 -80H-7Z" fill="${S.renk('muted')}" stroke="${S.renk('ink')}"/>
      <path d="M-6 -102V-86M-1 -102V-86" stroke="${S.renk('paper')}" opacity=".55" stroke-width="2"/>
      <ellipse cy="-80" rx="8" ry="3" fill="${S.renk('accent')}"/></g></g>`;
  }
  VIZ.fk15a_snell = el => SEKIL.sahne(el, {
    baslik: 'Rayo que pasa del aire al vidrio', hareket: true, vb: [480, 360], vbDar: [350, 360],
    param: [{ id: 'aci', ad: 'Ángulo de incidencia', min: 0, max: 89, adim: 1, deger: 30, birim: '°' }],
    ciz: (S, t, p) => snell(S,t,p.aci),
    metin: p => 'Incidencia ' + derece(p.aci) + ' · Refracción ' + derece(Math.asin(Math.sin(p.aci * rad) / 1.5) / rad) +
      ' (aire ≈ 1, vidrio ≈ 1,5). [[K6 s. 261–262]]'
  });

  const esikler = ['Por debajo del ángulo crítico', 'En el ángulo crítico', 'Por encima del ángulo crítico'];
  function esikIsini(secili) {
    if (secili === esikler[1]) return { gelis: kritik, cikis: 90, yansir: false };
    if (secili === esikler[2]) {
      const gelis = (kritik + 90) / 2;
      return { gelis, cikis: gelis, yansir: true };
    }
    const gelis = kritik / 2;
    return { gelis, cikis: Math.asin(1.5 * Math.sin(gelis * rad)) / rad, yansir: false };
  }
  // Her deneyin ara yüzü aynı ölçekte. Mobilde okumalar ışının sağında.
  function deney(S,t,i,secili) {
    const {gelis,cikis,yansir}=esikIsini(esikler[i]);
    const etkin=secili===esikler[i], x=S.dar?103:108+i*216, y=S.dar?91+i*184:129;
    const ad=['Refracción','Ángulo crítico','Reflexión total'][i];
    const tx=S.dar?166:0, ty=S.dar?-42:-103;
    const aci=yansir?180-cikis:cikis, gelen=polar(180+gelis,78), giden=polar(aci,86);
    const merkez=[0,0], renk=etkin?'clin':'muted';
    let svg=`<g transform="translate(${x} ${y})">`+
      levha(S,'cam-'+i,-99,0,198,83)+
      S.t(tx,ty,ad,{...ortala,renk:etkin?'clin':'ink'})+
      S.t(tx,S.dar?30:110,'Incidencia '+derece(gelis),{a:'middle',renk:'accent'})+
      S.t(tx,S.dar?54:134,(yansir?'Reflexión ':'Salida ')+derece(cikis),{a:'middle',renk:'clin'})+
      S.cizgi([ [0,-82],[0,81] ],{kesik:true,renk:'muted',w:1.3})+
      S.cizgi(yay(180,180+gelis,33),{renk:'accent'})+
      S.cizgi(yay(yansir?180:0,aci,39),{renk:'clin'});
    if(!i || S.dar) svg+=S.t(-92,-60,'Aire',{c:'m k'})+S.t(-92,18,'Vidrio',{c:'m k'});
    for(const [a,b,c] of [ [gelen,merkez,'accent'],[merkez,giden,'clin'] ]){
      svg+=S.cizgi([a,b],{renk:c,w:etkin?11:6,soluk:true})+
        S.ok([a,b],{renk:c,w:etkin?3:1.8});
      if(etkin) svg+=S.akis([a,b],t,{renk:c,n:3,hiz:0.38,r:3.6});
    }
    return svg+S.daire(0,0,4,{renk,dolgu:'paper',w:2})+'</g>';
  }
  VIZ.fk15a_esik = el => SEKIL.sahne(el, {
    baslik: 'Ángulo crítico en el paso del vidrio al aire', hareket: true, vb: [648, 279], vbDar: [342, 552],
    secenek: secim('Elija el ángulo de incidencia', esikler),
    ciz: (S,t,p) => esikler.map((_,i)=>deney(S,t,i,p.secili)).join(''),
    metin: p => {
      const a = esikIsini(p.secili);
      const sonuc = a.yansir ? 'El rayo se refleja por completo hacia el vidrio' :
        p.secili === esikler[1] ? 'El rayo refractado avanza a lo largo de la superficie (90°)' : 'El rayo sale al aire con un ángulo de ' + derece(a.cikis) + '';
      return 'Incidencia ' + derece(a.gelis) + ' · ' + sonuc + '. [[K6 s. 261–264]]';
    }
  });

  // Ters okumada çıkış açısı seçilir. Eğrinin son noktası kritik geliş açısıdır.
  VIZ.fk15a_egri = el => SEKIL.grafik(el, {
    baslik: 'Límite de la refracción del vidrio al aire', vb: [530, 285], vbDar: [332, 260],
    x: { min: 0, max: kritik, ad: 'Ángulo de incidencia en el vidrio (°)', adimlar: [0, 15, 30] },
    y: { min: 0, max: 90, ad: 'Ángulo de refracción en el aire (°)', adimlar: [0, 45, 90] },
    param: [{ id: 'cikis', ad: 'Ángulo de refracción en el aire', min: 0, max: 90, adim: 1, deger: 45, birim: '°' }],
    egriler: [{ f: x => Math.asin(Math.min(1, 1.5 * Math.sin(x * rad))) / rad }],
    noktalar: p => [{ x: Math.asin(Math.sin(p.cikis * rad) / 1.5) / rad, y: p.cikis }],
    ek: (S, p, X, Y) => {
      const x = X(Math.asin(Math.sin(p.cikis * rad) / 1.5) / rad), y = Y(p.cikis);
      return S.cizgi([ [X(0), y], [x,y], [x,Y(0)] ], { renk:'clin', w:1.3, kesik:true }) +
        S.t(X(kritik),Y(0)+20,derece(kritik).replace('°',''),{a:'end',c:'k'});
    },
    okuma: p => 'En el aire, ' + derece(p.cikis) + ': ángulo de incidencia en el vidrio ≈ ' +
      derece(Math.asin(Math.sin(p.cikis * rad) / 1.5) / rad) + '. [[K6 s. 261–264]]'
  });

  const katlar = ['Núcleo', 'Revestimiento de vidrio', 'Protector primario'];
  const renkler = ['accent', 'basic', 'muted'];
  const katMetni = [
    'La luz avanza por el núcleo de sílice transparente mediante reflexiones internas totales sucesivas en el límite núcleo–revestimiento. [[K6 s. 264–265]]',
    'El revestimiento de vidrio, con un índice de refracción menor que el del núcleo, forma el límite en el que se refleja la luz. [[K6 s. 265]]',
    'La capa plástica más externa protege el frágil revestimiento de vidrio. [[K6 s. 265]]'
  ];
  function yol(S, d, dolgu, renk, w = 1.5) {
    return '<path d="' + d + '" fill="' + S.renk(dolgu) + '" stroke="' + S.renk(renk) +
      '" stroke-width="' + w + '" stroke-linecap="round" stroke-linejoin="round"/>';
  }
  function silindir(S, x, son, y, r, govde, kenar) {
    const rx = r * 0.34;
    return yol(S, 'M' + x + ' ' + (y-r) + 'H' + son + 'a' + rx + ' ' + r +
      ' 0 0 1 0 ' + (2*r) + 'H' + x + 'a' + rx + ' ' + r + ' 0 0 1 0 ' + (-2*r) + 'Z',
      govde, kenar) +
      '<ellipse cx="' + son + '" cy="' + y + '" rx="' + rx + '" ry="' + r +
      '" fill="' + S.renk(govde) + '" stroke="' + S.renk(kenar) + '"/>' +
      S.cizgi([ [x+5, y-r*0.64], [son-3, y-r*0.64] ], {renk:kenar, soluk:true});
  }

  VIZ.fk15a_lif = el => SEKIL.sahne(el, {
    baslik: 'Fibra con las capas desplegadas y trayectoria de la luz en el núcleo', hareket:true,
    vb:[560,284], vbDar:[352,284], secenek:secim('Seleccione la capa', katlar),
    ciz: (S,t,p) => {
      const w = S.w, i = katlar.indexOf(p.secili);
      const bitis = [w-99, w*0.48, w*0.27], yaricap = [13,25,37];
      const bas = [bitis[1],bitis[2],26];
      let svg = '';
      for (let k=2; k>=0; k--) {
        svg += silindir(S, bas[k], bitis[k], 84, yaricap[k],
          ['clin-soft','basic-soft','chip'][k], renkler[k]);
      }
      const merkez = w-51;
      for (let k=2; k>=0; k--) {
        svg += S.daire(merkez,84,yaricap[k],{dolgu:['clin-soft','basic-soft','chip'][k],
          renk:renkler[k],w:k===i?3:1});
      }
      svg += S.t(merkez,145,'Corte transversal',{a:'middle'});
      const x = Math.max(58,(bas[i]+bitis[i])/2);
      svg += S.t(i===2?12:x,23,katlar[i],i===2?{c:'b'}:ortala) +
        S.cizgi([ [x,29], [x,84-yaricap[i]+3] ], {renk:renkler[i]}) +
        S.t(14,158,'Corte longitudinal', {c:'b'});
      for (let k=2; k>=0; k--) {
        const r = [15,25,33][k];
        svg += S.kutu(15,219-r,w-30,r*2,{r:0, dolgu:['clin-soft','basic-soft','chip'][k],renk:renkler[k],w:1});
      }
      const pts = [219,204,234,204,234,219].map((y,k) =>
        [15+(w-30)*[0,0.125,0.375,0.625,0.875,1][k],y]);
      return svg + S.ok(pts,{renk:'accent'}) + S.akis(pts,t,{renk:'accent',n:3,hiz:0.17,r:3.5});
    },
    metin:p => katMetni[katlar.indexOf(p.secili)]
  });

  const darbeAraliklari = [ [0.08,0.15],[0.25,0.32],[0.35,0.42],[0.63,0.7],[0.78,0.85] ];
  const olcumler = ['Salida del emisor','Entrada del repetidor','Salida del repetidor'];
  VIZ.fk15a_iletim = el => SEKIL.sahne(el, {
    baslik:'Intensidad del pulso en el enlace óptico', vb:[560,273], vbDar:[352,273], hareket:true,
    secenek:secim('Punto de observación de la señal', olcumler),
    ciz:(S,t,p) => {
      const w=S.w, orta=w/2, sol=44, sag=w-44, y=90;
      let svg = S.t(sol,33,'Emisor',ortala) + S.t(orta,33,'Repetidor',ortala) + S.t(sag,33,'Receptor',ortala);
      // Elektrik izleri optik bağlantının iki ucunda sinyal biçimini gösterir.
      for (const x of [sol,sag]) {
        const iz = Array.from({length:49},(_,k)=>{
          const u=k/48;
          return [x-27+54*u,54-8*Math.sin(Math.PI*u)*Math.sin(5*Math.PI*u)];
        });
        svg += S.cizgi(iz,{renk:'accent',w:2}) +
          S.ok(x===sol ? [ [x,62],[x,75] ] : [ [x,75],[x,62] ],{renk:'muted',w:1});
      }
      // Metal bağlantı bilezikleri arasındaki iki optik segment.
      for (const [a,b] of [ [sol+13,orta-21], [orta+21,sag-13] ]) {
        svg += silindir(S,a,b,y,7,'basic-soft','basic');
        // Aynı zaman dizisi sağa ilerler. Her darbe lif boyunca sönükleşir.
        for (const [bas,son] of darbeAraliklari) {
          const u = ((t*0.22 - son) % 1 + 1) % 1;
          for (const solUc of [u-1,u]) {
            const ilk = Math.max(0,solUc), sonUc = Math.min(1,solUc+son-bas);
            if (sonUc <= ilk) continue;
            svg += '<g opacity="'+(1-0.77*ilk)+'">'+
              S.cizgi([ [a+(b-a)*ilk,y],[a+(b-a)*sonUc,y] ],{renk:'clin',w:5})+'</g>';
          }
        }
      }
      for (const [x,r] of [ [sol,13], [orta,21], [sag,13] ]) {
        svg += silindir(S,x-r,x+r,y,13,'chip','muted');
        for (const dx of [-r+3,r-4]) svg += S.cizgi([ [x+dx,y-11],[x+dx,y+11] ],{renk:'muted'});
      }
      // Ortada optik giriş ve güçlendirilmiş çıkışı aynı ölçekte göster.
      svg += S.cizgi([ [orta-16,y+5],[orta-16,y+1],[orta-10,y+1],[orta-10,y+5],[orta-3,y+5] ],{renk:'clin',w:2}) +
        S.cizgi([ [orta+2,y+5],[orta+6,y+5],[orta+6,y-6],[orta+13,y-6],[orta+13,y+5],[orta+17,y+5] ],{renk:'clin',w:2});
      const i=olcumler.indexOf(p.secili), x=[sol+20,orta-27,orta+27][i];
      svg += S.daire(x,y,9,{dolgu:'none',renk:'clin',w:2}) + S.cizgi([ [x,99],[x,121],[orta,121],[orta,136] ],{renk:'clin',kesik:true,w:1.4}) +
        S.t(18,161,'Intensidad del pulso óptico',{c:'b'}) +
        S.cizgi([ [22,176],[22,236],[w-18,236] ],{renk:'muted',w:1.2}) +
        S.t(w-18,259,'Tiempo',{a:'end'});
      const iz=[ [23,235] ], yuk=i===1 ? 15 : 46;
      for (const [a,b] of darbeAraliklari) {
        const x1=23+a*(w-45), x2=23+b*(w-45);
        iz.push([x1,235],[x1,235-yuk],[x2,235-yuk],[x2,235]);
      }
      iz.push([w-20,235]);
      return svg+S.cizgi(iz,{renk:'clin',w:2.6});
    },
    metin:p => ({
      'Salida del emisor':'El emisor convierte la señal eléctrica analógica en pulsos digitales de láser infrarrojo. [[K6 s. 264]]',
      'Entrada del repetidor':'La intensidad de los pulsos disminuye a lo largo de la fibra. [[K6 s. 264]]',
      'Salida del repetidor':'Aproximadamente cada 200 km, un repetidor refuerza la señal. [[K6 s. 264]] El detector del receptor convierte de nuevo la luz en señal eléctrica. [[K6 s. 264]]'
    })[p.secili]
  });

  // Dairesel demette A desenini örnekle. Her çıkış ucuna tek bir giriş bağlanır.
  const uclar = [];
  const desen = ['00100','01010','10001','11111','10001','10001','10001'];
  for (let sat=-4; sat<=4; sat++) {
    for (let sut=-4; sut<=4; sut++) {
      if (sat*sat+sut*sut<=17) uclar.push({sut,sat,acik:desen[sat+3]?.[sut+2]==='1'});
    }
  }
  const izlenen = uclar.findIndex(u => u.sat===-3 && u.sut===0);
  VIZ.fk15a_demet = el => SEKIL.sahne(el, {
    baslik:'Fibras que muestrean el patrón A y su disposición en los dos extremos', hareket:true,
    vb:[580,220], vbDar:[352,210], secenek:secim('Haz de fibras',['Ordenado','Desordenado']),
    ciz:(S,t,p) => {
      const w=S.w, r=S.dar?53:68, sol=r+9, sag=w-sol, y=110, adim=r/5;
      const cikis=i=>p.secili==='Ordenado'?i:(i*17+11)%uclar.length;
      let svg='';
      for(let k=-3;k<=3;k++){
        const h=k*r/5, hedef=p.secili==='Ordenado'?h:((k+6)%7-3)*r/5;
        svg+=yol(S,'M'+sol+' '+(y+h)+' C'+(w*0.43)+' '+(y+h+25)+' '+(w*0.57)+' '+(y+hedef+25)+' '+sag+' '+(y+hedef),'none','basic',4);
      }
      const cizYuz=(x,son)=>{
        let yuz=S.daire(x,y,r,{dolgu:'chip',renk:'muted',w:3});
        uclar.forEach((u,i)=>{
          const yer=uclar[son?cikis(i):i];
          yuz+=S.daire(x+yer.sut*adim,y+yer.sat*adim,adim*0.43,{
            dolgu:i===izlenen?'clin':u.acik?'accent':'paper', renk:u.acik?'ink':'line',w:0.8});
        });
        return yuz;
      };
      const a=uclar[izlenen], b=uclar[cikis(izlenen)];
      const start=[sol+a.sut*adim,y+a.sat*adim], end=[sag+b.sut*adim,y+b.sat*adim];
      const pts=Array.from({length:33},(_,k)=>{
        const u=k/32;
        return [S.lerp(sol+Math.sqrt(r*r-(start[1]-y)**2)-1,sag-Math.sqrt(r*r-(end[1]-y)**2)+1,u),S.lerp(start[1],end[1],u)+14*Math.sin(Math.PI*u)];
      });
      return svg+S.cizgi(pts,{renk:'clin',w:3})+S.akis(pts,t,{renk:'clin',n:2,hiz:0.25,r:3})+
        cizYuz(sol,false)+cizYuz(sag,true)+
        S.t(sol,24,'Cara de entrada',ortala)+S.t(sag,24,'Cara de salida',ortala);
    },
    metin:p=>p.secili==='Ordenado'?'Cada fibra transporta un elemento de la imagen. [[K6 s. 266]] Si se conserva la disposición de los extremos, la letra A también se lee en la salida. [[K6 s. 266]]':
      'Las mismas fibras transportan luz, pero al cambiar de lugar en la salida no puede distinguirse la letra A. [[K6 s. 266]] El haz desordenado se utiliza en la iluminación. [[K6 s. 266]]'
  });

  VIZ.fk15a_transduser = el => SEKIL.cizim(el, {
    baslik: 'Corte longitudinal del sensor de presión en la punta del catéter',
    giris: 'Localice el extremo en el que la luz incide sobre la membrana reflectante. [[K6 s. 265–266]]',
    gorunumler: [{ ad: 'Corte longitudinal', resim: '../img/fizik/15a-transduser.webp', en: 1024, boy: 342, kirp: [180, 48, 840, 256], noktalar: [
      { x: 571, y: 177, ad: 'Haz de fibras ópticas', metin: 'El sensor consta de un haz de fibras ópticas y una membrana metálica reflectante. [[K6 s. 265]]' },
      { x: 960, y: 173, ad: 'Membrana metálica reflectante', metin: 'Cuando la presión externa flexiona la membrana, cambia la intensidad de la luz que regresa. [[K6 s. 265]]' }
    ] }]
  });
  VIZ.fk15a_bronkoskop = el => SEKIL.cizim(el, {
    baslik: 'Broncoscopio de fibra óptica y su extremo distal',
    giris: 'Localice las vías en el extremo distal y después seleccione en la vista general el punto por donde la imagen llega al observador. [[K6 s. 266–267]]',
    gorunumler: [{ ad: 'Extremo distal', resim: '../img/fizik/15a-bronkoskop.webp', en: 1024, boy: 683, kirp: [160, 38, 840, 630], noktalar: [
      { x: 378, y: 261, ad: 'Ventana de imagen', metin: 'La imagen se enfoca en la cara distal del haz ordenado. [[K6 s. 266]]' },
      { x: 577, y: 273, ad: 'Ventana de iluminación', metin: 'El haz desordenado de fibras lleva a la vía respiratoria la luz de una fuente externa. [[K6 s. 266–267]]' },
      { x: 457, y: 472, ad: 'Canal de aspiración', metin: 'Por este canal puede aspirarse mucosidad o introducirse una pinza de biopsia. [[K6 s. 267]]' },
      { x: 829, y: 138, ad: 'Funda externa', metin: 'La funda flexible e impermeable protege los componentes internos de los líquidos corporales. [[K6 s. 267]]' }
    ] }, { ad: 'Vista general', resim: '../img/fizik/15a-govde.webp', en: 1024, boy: 683, noktalar: [
      { x: 43, y: 46, ad: 'Ocular', metin: 'La imagen puede observarse por el ocular. [[K6 s. 267]]' },
      { x: 82, y: 234, ad: 'Rueda de control', metin: 'Al girar la rueda, los cables finos del interior del cuerpo cambian la orientación de la parte flexible del extremo distal. [[K6 s. 267]]' },
      { x: 747, y: 107, ad: 'Guía de luz', metin: 'La luz de una fuente externa se conduce al campo visual. [[K6 s. 266]]' },
      { x: 555, y: 630, ad: 'Cuerpo', metin: 'El cuerpo mantiene juntos el haz de imagen, la guía de luz y los tubos auxiliares. [[K6 s. 266]]' },
      { x: 995, y: 543, ad: 'Extremo orientable', metin: 'Flexionar la punta permite seguir la rama elegida del árbol bronquial. [[K6 s. 267]]' }
    ] }]
  });
})();
