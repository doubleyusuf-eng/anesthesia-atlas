(function () {
  'use strict';
  const { VIZ, SEKIL } = window;
  const sayfa = {
    30: ' [[K8 C1 s. 1630]]',
    31: ' [[K8 C1 s. 1631]]',
    32: ' [[K8 C1 s. 1632]]',
    33: ' [[K8 C1 s. 1633]]',
    34: ' [[K8 C1 s. 1634]]',
    35: ' [[K8 C1 s. 1635]]',
    36: ' [[K8 C1 s. 1636]]',
    37: ' [[K8 C1 s. 1637]]',
    38: ' [[K8 C1 s. 1638]]',
    39: ' [[K8 C1 s. 1639]]',
    40: ' [[K8 C1 s. 1640]]',
    41: ' [[K8 C1 s. 1641]]',
  };
  const K = n => sayfa[n];
  const renk = SEKIL.renk;
  const kan = '#b74951', koyu = '#832f46', acik = '#f3a09a';
  const sari = '#f2c46d', cam = '#aed3e2', metal = '#668599';
  const f = x => Math.round(x * 10) / 10;
  const tr = x => String(x).replace('.', ',');
  const tekrar = (n, fn) => Array.from({length:n}, (_,i)=>fn(i)).join('');
  const grup = (x,y,ic,s=1,a=0) =>
    `<g transform="translate(${x} ${y}) rotate(${a}) scale(${s})">${ic}</g>`;
  const soluk = (o,ic) => `<g opacity="${o}">${ic}</g>`;
  const yol = (d,c='ink',w=2,dolgu='none',kesik='') =>
    `<path d="${d}" fill="${renk(dolgu)}" stroke="${renk(c)}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round" ${kesik?'stroke-dasharray="'+kesik+'"':''}/>`;
  const elips = (x,y,rx,ry,dolgu,c='none',w=1.5) =>
    `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${renk(dolgu)}" stroke="${renk(c)}" stroke-width="${w}"/>`;
  const levha = (x,y,w,h,r,d,c='none',sw=1.5) =>
    `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${renk(d)}" stroke="${renk(c)}" stroke-width="${sw}"/>`;
  const T = (x,y,s,c='ink',boy=16,a='middle') =>
    `<text x="${x}" y="${y}" fill="${renk(c)}" text-anchor="${a}" font-size="${boy}" font-weight="600" font-family="system-ui,sans-serif">${s}</text>`;
  const kilavuz = (x,y,a,b,c='muted') =>
    yol(`M${x} ${y} L${a} ${b}`,c,1.5)+elips(x,y,3,3,c);
  function ok(x,y,u,v,c='basic',w=2) {
    return yol(`M${x} ${y}L${u} ${v}`,c,w)
      +grup(u,v,yol('M-9 -4L0 0L-9 4',c,w),1,Math.atan2(v-y,u-x)*180/Math.PI);
  }
  function sahne(el,baslik,adlar,ciz,metin,hareket=false,param) {
    return SEKIL.sahne(el,{
      baslik, vb:[640,360],vbDar:[360,510], hareket,sure:6,param,
      secenek:{id:'kip',ad:baslik,liste:adlar.map((ad,i)=>({ad,d:'k'+i}))},
      ciz:(S,t,p)=>ciz(S,+p.kip.slice(1),window.VIZ_YARDIM.RM ? .85 : t%6/6,p),
      metin:p=>metin(+p.kip.slice(1),p)
    });
  }
  // Her iki görünümde de aynı büyüklükte iki inceleme alanı.
  function ikili(S,a,b,ust,alt) {
    const x=S.w/2;
    return T(x,24,ust,'basic',18)
      +(S.dar ? grup(20,31,a)+yol('M16 248H344','line')+grup(20,251,b)
        : grup(0,65,a)+yol('M320 45V307','line')+grup(320,65,b))
      +yol(`M16 ${S.h-40}H${S.w-16}`,'line',1.5)
      +T(x,S.h-14,alt,'clin',16);
  }

  function alyuvar(x,y,s=1,a=0) {
    return grup(x,y,elips(0,2,14,9,koyu)+elips(0,0,14,9,kan,koyu)
      +elips(0,0,8,4,'#e17978')+elips(0,1,6,3,'#aa3c4a')
      +yol('M-11 -3Q-5 -9 5 -6',acik,1.5),s,a);
  }
  function pul(x,y,s=1,a=0,aktif=true) {
    const kenar=aktif?'M-12 -4L-21 -12L-9 -8Q-6 -14 0 -9L7 -18L5 -7L18 -10L11 -3Q17 1 10 5L16 13L5 8L0 16L-3 9Q-12 12 -12 5L-21 6L-11 1Z':
      'M-14 0C-13 -13 15 -11 14 0C13 12 -14 11 -14 0Z';
    return grup(x,y,yol(kenar,'#945421',1.3,sari)+elips(-4,-1,4,3,'#cc803b')
      +elips(4,3,2,2,'#ab6227')+elips(5,-3,2,2,'#fff2be'),s,a);
  }
  // Duvarın iki yanında ayrı endotel sırası ve düz kas tabakası.
  function damar(t=0,n=10) {
    const duvar = yol('M5 0Q148 10 315 0V25Q174 34 5 25Z',koyu,1.5,'#d48476')
      +yol('M6 8Q145 17 314 8','#ffe0bd',3)
      +tekrar(9,i=>grup(22+34.3*i,21+4*Math.sin(i*Math.PI/8),
        elips(0,0,17,5,'#f8b59c','#ae5657')+elips(0,0,6,2,koyu)));
    return grup(0,38,duvar)+`<g transform="translate(0 164) scale(1 -1)">${duvar}</g>`
      +soluk(.13,levha(5,64,310,74,0,kan))
      +tekrar(n,i=>alyuvar(19+(i*73+t*280)%280,78+(i*29)%48,.64+(i%3)*.13,32*i));
  }
  function ag(x,y,w,h,n=7,c='basic') {
    return grup(x,y,tekrar(n,i=>{
      const u=f((i+.5)*w/n), v=f((i*3%n+.5)*w/n);
      return yol(`M${u} 0Q${f(w/2)} ${f(i*h/n)} ${v} ${h}`,c,1.8)
        +yol(`M0 ${f((i+.5)*h/n)}Q${u} ${f(h*.5)} ${w} ${f(((i*2)%n)*h/n)}`,c,1.2);
    }));
  }
  function tup(x,y,renkli,pıhti=false,s=1) {
    const govde='M-24 0V112C-24 146 24 146 24 112V0';
    return grup(x,y,soluk(.34,yol(govde,metal,4,cam))
      +yol(govde,metal,2)+yol('M-20 48V112C-20 140 20 140 20 112V48Z',renkli,1,renkli)
      +elips(0,48,20,5,renkli,metal)+elips(0,0,27,6,'paper',metal,3)
      +elips(0,0,22,3,cam,metal)+yol('M-15 13V109','#ffffff',3)
      +(pıhti?ag(-17,58,34,55,6,'#fff0ce')+pul(3,87,.6):''),s);
  }
  function kadran(x,y,oran,s=1) {
    return grup(x,y,levha(-10,-64,20,10,3,metal)+elips(0,0,54,54,cam,metal,3)
      +elips(0,0,47,47,'paper',metal)
      +tekrar(24,i=>grup(0,0,yol('M0 -42V'+(i%3?'-38':'-33'),'muted',2),1,i*15))
      +grup(0,0,yol('M0 8V-36','clin',4),1,oran*300)
      +elips(0,0,5,5,'accent'),s);
  }
  function sinyal(S,ad,pts,son,c='basic') {
    return T(160,21,ad)+levha(12,39,296,126,12,'chip','line')
      +tekrar(9,i=>yol('M'+(40+i*30)+' 45v114','line',1))
      +tekrar(4,i=>yol('M20 '+(60+i*28)+'h280','line',1))
      +yol(S.d(pts),c,3)+elips(...pts[pts.length-1],4,4,c)
      +ok(20,176,300,176,'muted')+T(158,202,son,c);
  }

  VIZ.kl34c_lab = el => sahne(el,'Mezcla con plasma normal',
    ['Déficit de factor','Inhibidor'],(S,i,t)=>{
      const x=i?263:166;
      const a=tup(57,50,'#d4a452',false,.79)+tup(263,50,'#efc36a',false,.79)
        +T(57,29,'Paciente')+T(263,29,'Donante')
        +ok(85,77,126,102)+ok(235,77,194,102)
        +tup(160,92,'#d9af54',false,.68)+(i?'':ag(149,133,22,35,5,'#fff0ce'))+T(160,209,'Mezcla')
        +tekrar(3,n=>grup(43+n*13,104+8*(n%2),i?
          yol('M-4 -5L0 0V6M0 0L4 -5','clin',2.5):elips(0,0,3,3,'paper')))
        +tekrar(3,n=>elips(250+n*13,104+8*(n%2),4,4,'basic'))
        +(i?tekrar(3,n=>grup(151+n*9,134+8*(n%2),yol('M-4 -5L0 0V6M0 0L4 -5','clin',2.5))):'')
        +tekrar(2,j=>grup(160+(j?1:-1)*(64-56*t),79+t*11,
           yol('M0 -7Q-10 7 0 7Q10 7 0 -7',metal,1,sari)));
      const b=T(160,24,'Tiempo hasta el coágulo')
        +T(15,58,'Plasma normal','muted',15,'start')
        +yol(S.d([ [17,78],[166,78] ]),'muted',7)
        +yol('M166 60V173','muted',1.5,'none','4 4')
        +T(15,122,'Mezcla','ink',15,'start')
        +yol('M17 144H'+x,i?'clin':'basic',8)
        +kadran(x,144,i?.86:.48,.50)
        +T(160,205,i?'El retraso persiste':'Tiempo corregido');
      return ikili(S,a,b,'TP prolongado',i?'El inhibidor puede seguir activo':'Déficit corregido');
    },i=>(i?'Si el tiempo sigue prolongado pese a añadir plasma normal, cabe pensar en un anticuerpo antifosfolípido o en productos de degradación de la fibrina.':
      'El plasma del donante aporta el factor deficitario y el tiempo de coagulación de la mezcla se normaliza.')+K(30),true);

  VIZ.kl34c_act = el => sahne(el,'Punto final del ACT',
    ['Imán · libre','Imán · coágulo','Émbolo · libre','Émbolo · coágulo'],(S,i,t)=>{
      const optik=i>1, p=i%2, u=(1-Math.cos(t*Math.PI*2))/2;
      const y=optik?80+u*(p?32:69):p?108:153;
      const sensor=levha(195,137,44,31,6,metal,'ink')
        +levha(195,144,9,16,2,p?'warn':'ok')+yol('M239 151H254V176H279',metal,4);
      const a=levha(81,175,162,12,5,metal)+tup(158,39,kan,p)
        +sensor+yol(S.d([ [195,152],[171,152] ]),p?'warn':'ok',3,'none','3 4')
        +(optik?yol('M158 5V'+y,metal,5)+grup(158,y,yol('M-12 -15H12V4L0 14L-12 4Z','ink',1.5,cam))
          :grup(p?150:166,y,levha(-12,-6,24,12,3,cam,'ink')+levha(-12,-6,10,12,2,'#324f70'),1,p?55:0))
        +kilavuz(optik?158:p?150:166,y,83,96)+T(48,91,optik?'Émbolo':'Imán')
        +kilavuz(216,141,256,104)+T(261,97,optik?'Óptico':'Proximidad')
        +T(160,209,optik?'Movimiento vertical':'Tubo giratorio · 37 °C');
      const b=sinyal(S,optik?'Descenso del émbolo':'Contacto con el sensor',optik?
        [ [25,55],[90,145],[99,55],[164,145],[173,55],[p?288:238,p?105:145] ]:
        [ [25,65],[160,65],[164,p?142:65],[288,p?142:65] ],
        p?'Señal de fin':'Medición en curso',p?'clin':'basic');
      return ikili(S,a,b,optik?'Hepcon HMS Plus':'Hemochron Response','ACT normal · 107 ± 13 s');
    },i=>['Mientras el tubo gira, el imán libre mantiene el contacto con el sensor de proximidad.',
      'La fibrina atrapa el imán y, al perderse el contacto, el aparato muestra el ACT.',
      'El émbolo sube y baja libremente en la sangre con el activador de contacto.',
      'El coágulo frena el descenso y el detector óptico da por terminada la medición.'][i]+K(31),true);

  VIZ.kl34c_titre = el => sahne(el,'Titulación heparina–protamina',
    ['Menos heparina','Más heparina'],(S,i)=>{
      const j=i?3:1;
      const a=T(160,24,'Muestras de la misma sangre')+tekrar(5,k=>
        tup(38+61*k,57,kan,k===j,.84)+tekrar(k+1,n=>elips(26+61*k+n*6,42,2.8,3,'clin')))
        +grup(38+61*j,167,yol('M-17 -4Q0 7 17 -4','clin',3)
          +yol('M-5 1L0 7L5 1','clin',2))
        +ok(21,183,299,183)+T(160,208,'Protamina creciente');
      const b=T(160,24,'Tiempo de coagulación')+ok(24,172,24,42,'muted')
        +ok(24,172,302,172,'muted')+T(161,205,'Cantidad de protamina')
        +yol(S.d(Array.from({length:j+1},(_,n)=>[42+60*n,54+88*n/j])),'basic',3)
        +yol('M'+(42+60*j)+' 142V172','clin',2,'none','3 4')
        +tekrar(j,n=>elips(42+n*60,54+88*n/j,4,4,'basic'))
        +tekrar(j+1,n=>yol('M'+(42+n*60)+' 172V'+(54+88*n/j),'line',1,'none','3 5'))
        +elips(42+60*j,142,7,7,'clin')+T(i?236:150,108,'Primer coágulo','clin');
      return ikili(S,a,b,'Titulación de protamina','1 mg de protamina ≈ 100 UI de heparina');
    },i=>(i?'Al aumentar la heparina, el primer coágulo se desplaza a la muestra con más protamina; esta comparación permite estimar la concentración.':
      'El coágulo más precoz aparece en la muestra en que las cantidades de protamina y de heparina son más próximas, pero en el déficit de AT la concentración por sí sola puede no reflejar el efecto anticoagulante.')+K(31));

  VIZ.kl34c_cihaz = el => SEKIL.cizim(el,{
    baslik:'Sistema de medida TEG 5000',
    giris:'Siga con los puntos cómo el pistón transmite el movimiento de la cubeta al registrador.'+K(31),
    gorunumler:[{ad:'Sistema de medida',resim:'../img/klinik/34c-teg.webp',en:1024,boy:1024,
      noktalar:[
        {x:261,y:553,ad:'Cubeta desechable',metin:'La cubeta se mantiene a 37 °C y gira unos 5°.'+K(31)},
        {x:642,y:821,ad:'Muestra de sangre',metin:'En la muestra de 0,35 mL, el caolín o la celita suelen iniciar la activación.'+K(31)},
        {x:398,y:693,ad:'Unión de fibrina',metin:'Un tapón de fibrina y plaquetas sujeta el pistón.'+K(31)},
        {x:512,y:604,ad:'Pistón sensor',metin:'A medida que se forma el coágulo, el pistón sumergido en la sangre empieza a moverse con la cubeta.'+K(31)},
        {x:512,y:358,ad:'Hilo de torsión',metin:'El movimiento del pistón se transmite al registrador a través de este hilo.'+K(31)},
        {x:512,y:120,ad:'Registrador electrónico',metin:'La resistencia mecánica se convierte en una forma de onda medible.'+K(32)}
      ]}]
  });


  // Şekil 50.5. R ve MA kaynak verisi. Ara örnekler yalnız biçimi gösterir.
  const kayitlar = [
    {ad:'Normal',r:5.8,k:'1,9',aci:'65,2',ma:55.9,ly:'0',c:'basic'},
    {ad:'Hipofibrinogenemia',r:9.2,k:'9,1',aci:'31,1',ma:30.9,ly:'0',c:'clin'},
    {ad:'Hiperfibrinólisis',r:5.9,k:'—',aci:'24,4',ma:7.7,ly:'89,4',c:'accent'}
  ];
  function genlik(i,u) {
    if(u<=0)return 0;
    if(i===2)return u<.10?Math.sin(u/.10*Math.PI/2)**2:.4/7.7+(1-.4/7.7)*Math.exp(-((u-.10)**2)/.006);
    const hiz=i===0?9:4.2;
    return (1-Math.exp(-u*hiz))/(1-Math.exp(-hiz));
  }
  function iz(S,i,x,y,w,olcek,renk,faz=1) {
    const v=kayitlar[i], bas=v.r*w/46;
    const pts=Array.from({length:121},(_,k)=>{
      const xx=w*k*faz/120;
      return [x+xx,genlik(i,(xx-bas)/(w-bas))*v.ma*olcek/2];
    });
    const ust=pts.map(([a,b])=>[a,y-b]),alt=pts.map(([a,b])=>[a,y+b]);
    return soluk(.13,yol(S.d(ust.concat(alt.slice().reverse()))+'Z','none',0,renk))
      +yol(S.d(ust),renk,2.5)+yol(S.d(alt),renk,2.5);
  }
  // Düşey kumpasın açıklığı MA ile, yatay parantezin boyu R ile orantılı.
  function kumpas(x,y,uz,c) {
    return yol(`M${x} ${y-uz/2}v${uz}`,c,1.8)
      +tekrar(2,n=>grup(x,y+(n-.5)*uz,yol('M-6 0H6',c,2)
        +yol(n?'M-3 6L0 1L3 6':'M-3 -6L0 -1L3 -6',c,2)));
  }
  function olcum(S,i,x,y,uz,bas,v) {
    const maX=i===2?bas+(x+uz-bas)*.10:x+uz-6;
    const kDeger=i===2?null:Number(v.k.replace(',','.'));
    const b=y-81;
    const r=yol(`M${x} ${b-5}v10M${x} ${b}H${bas}M${bas} ${b-5}v10`,'clin',2);
    const k=kDeger?yol(`M${bas} ${y+65}v10M${bas} ${y+70}h${uz*kDeger/46}v-5`,'basic',2)
      +T(bas+uz*kDeger/92,y+60,'K','basic',15):'';
    const aci=v.aci.replace(',','.')*Math.PI/180;
    const yatay=23*Math.cos(aci),dusey=23*Math.sin(aci);
    const g=grup(x+uz*.45,y+115,yol('M0 0H24M0 0L'+yatay+' '+(-dusey),'accent',1.6)
      +yol(`M14 0A14 14 0 0 0 ${14*Math.cos(aci)} ${-14*Math.sin(aci)}`,'accent',2)
      +T(34,-2,'α','accent',16));
    return r+k+g+kumpas(maX,y,v.ma*2.5,v.c);
  }
  VIZ.kl34c_iz = el => sahne(el,'TEG 5000 con caolín',kayitlar.map(k=>k.ad),(S,i)=>{
    const {w,h,dar}=S,v=kayitlar[i],x=24,uz=w-48,y=dar?148:118;
    const bas=x+uz*v.r/46;
    const alan=tekrar(11,j=>yol('M'+(x+uz*j/10)+' 43V'+(y+80),'line',1))
      +tekrar(5,j=>yol('M24 '+(y+(j-2)*30)+'H'+(w-24),'line',1))
      +yol(S.d([ [x,y],[w-24,y] ]),'muted',1.4)
      +iz(S,i,24,y,uz,2.5,v.c)
      +yol(`M${bas} 48V${y+80}`,'clin',1.6,'none','4 4')
      +T(24,25,'R '+tr(v.r)+' min','clin',16,'start')
      +T(w-20,25,'MA '+tr(v.ma)+' mm',v.c,16,'end')
      +olcum(S,i,x,y,uz,bas,v)
      +ok(24,y+88,w-24,y+88,'muted')
      +T(w-18,y+110,'Tiempo (min)','muted',15,'end')
      +T(20,y+110,'Amplitud (mm)','muted',15,'start');
    const bilgiler=['K '+v.k+(i===2?'':' min'),'α '+v.aci+'°','LY30 '+v.ly+'\x25'];
    const alt=bilgiler.map((ad,j)=>T((j+.5)*w/3,y+143,ad,v.c,15)).join('');
    const diger=kayitlar.map((k,j)=>{
      const a=dar?16:12+j*211,b=dar?330+j*58:316;
      return grup(a,b,(i===j?levha(0,-25,dar?328:194,52,8,'chip','line'):'')
        +iz(S,j,9,0,dar?124:71,.65,k.c)
        +T(dar?146:87,5,['Normal','Fibrinógeno ↓','Lisis rápida'][j],k.c,15,'start'));
    }).join('');
    return alan+alt+diger;
  },i=>['El trazado se abre con rapidez y mantiene su anchura.','Mientras R permanece dentro del intervalo de referencia, K se alarga, el ángulo se reduce y la MA disminuye.',
     'El trazado se estrecha justo después de abrirse, K no puede medirse y LY30 es 89,4%.'][i]+K(33));

  VIZ.kl34c_yorum = el => sahne(el,'Elija el problema del trazado',
    ['Inicio tardío','Desarrollo lento','Fuerza baja','Lisis rápida'],(S,i)=>{
      const j=[0,1,1,2][i],x=[118,112,298,109][i];
      const a=T(160,22,['R / CT','K / CFT y α','MA / MCF','LY30 (%) / LT (s)'][i])
        +tekrar(5,n=>yol('M12 '+(63+n*24)+'H308','line',1))
        +yol(S.d([ [12,111],[308,111] ]),'muted',1)
        +soluk(.38,iz(S,0,12,111,296,1.8,'muted'))
        +(i===0?yol('M12 111H91','clin',3)+iz(S,0,91,111,217,1.8,'clin'):
          iz(S,j,12,111,296,1.8,'clin'))
        +yol(`M${x} 47V175`,'accent',2,'none','5 4')
        +T(160,203,['Primera separación','Ritmo de apertura','Máxima apertura','Nuevo estrechamiento'][i],'clin');
      const b=T(160,22,['Activación','Formación de fibrina','Plaquetas y fibrina','Pérdida de fibrina'][i])
        +damar(0,7)+(i===0?'':ag(99,66,i===3?34:114,70,i===3?3:i===1?5:4))
        +tekrar([1,3,2,1][i],n=>pul(108+n*41,89+27*(n%2),.86,n*22))
        +(i===3?tekrar(6,n=>yol(`M${154+n*20} ${80+(n%3)*19}l11 -7`,'basic',3)):'')
        +T(160,203,['Déficit de factor o heparina','Déficit de factor o heparina','Separe ambos aportes','Evalúe la fibrinólisis'][i]);
      return ikili(S,a,b,'TEG y ROTEM · Localice la fase',['¿Por qué se retrasó el inicio?','¿A qué ritmo crece el coágulo?',
        '¿Fibrinógeno o plaquetas?','¿Se mantiene el coágulo?'][i]);
    },i=>['Cuando R se prolonga, se consideran el déficit de factores y los inhibidores como la heparina.'+' [[K8 C1 s. 1631–1632]]'+' Si se confirma un efecto de la HNF, la protamina puede revertirlo.'+K(36),
      'K y α reflejan la velocidad de formación del coágulo.'+K(32)+' En la muestra con hipofibrinogenemia, K se alarga y α se reduce.'+K(33),
      'Cambiar el activador puede separar la contribución de la fibrina y de las plaquetas.'+K(32)+' En la hipofibrinogenemia, algunos centros usan estas mediciones para orientar la administración de concentrado de fibrinógeno.'+K(39),
      'La pérdida rápida de amplitud ilustra la hiperfibrinólisis.'+K(33)+' El ATX suprime la fibrinólisis a través del plasminógeno.'+K(38)][i]);

  VIZ.kl34c_trombosit = el => sahne(el,'Medir la función plaquetaria',
    ['Óptico','Multiplate','PFA-100'],(S,i,t)=>{
      const u=Math.min(1,t*1.6),s=i===2?1-u:u;
      const a=T(160,21,['Luz transmitida','Electrodos de platino','Cizallamiento elevado'][i])
        +(i===2?levha(48,41,224,122,14,'chip',metal,3)
          +yol(S.d([ [50,93],[137,93] ]),metal,12)+yol(S.d([ [183,93],[270,93] ]),metal,12)
          +tekrar(3,n=>ok(103+n*57,53,140+n*20,82,'clin'))
          +tekrar(3,n=>soluk(s,ok(148+n*12,113,148+n*12,146,'clin')))
          :tup(160,42,i===0?'#e0aa51':kan,false,1.08))
        +(i===0?levha(26,106,54,29,6,metal)+elips(78,120,7,12,sari)
          +levha(242,97,32,47,5,metal)+levha(237,103,8,35,3,cam)
          +yol('M84 120H135','#ef9328',6)+soluk(.2+.8*u,yol('M138 120H237','#ef9328',6))
          :i===1?yol('M148 149V43H95V72M172 149V43H229V72',metal,6)
            +elips(95,77,7,7,'clin')+elips(229,77,7,7,'basic'):'')
        +tekrar(12,n=>{
          const x=i===2?58+n*18:143+n%4*11,y=i===2?62+n%3*30:102+n%5*14;
          const xx=i===2?140+n%6*8:i===0?153+n%3*7:148+n%2*24;
          const yy=i===2?89+8*(n%2):i===0?144+n%4*6:97+9*Math.floor(n/2);
          return pul(x+(xx-x)*u,y+(yy-y)*u,.38,n*15,u>.5);
        })+T(160,211,['37 °C · Plasma','Sangre total','Apertura'][i]);
      const b=sinyal(S,['Luz transmitida','Impedancia','Sección aún abierta'][i],
        Array.from({length:48},(_,n)=>[24+265*n/47,145-88*(i===2?1:0)+(i===2?1:-1)*88*Math.min(u,n/47)]),
        ['La turbidez disminuye','La resistencia aumenta','Tiempo de cierre'][i]);
      return ikili(S,a,b,'Respuesta plaquetaria',['Fotocélula','Superficie del electrodo','ADP o adrenalina'][i]);
    },i=>['La agregación reduce la turbidez y la fotocélula recibe más luz.',
      'Las plaquetas que recubren los electrodos aumentan la impedancia.',
      'Se mide el tiempo hasta que el tapón plaquetario cierra la apertura.'][i]+K(32),true);

  function reseptor(x,y,a,kapali) {
    return grup(x,y,yol('M0 9V-5L-8 -14M0 -5L8 -14','basic',5)
      +(kapali?levha(-12,-21,24,10,5,'clin','paper'):'') ,1,a);
  }
  function buyukPul(x,y,a,kapali) {
    return grup(x,y,yol('M-42 7Q-62 -13 -33 -30L-41 -48L-20 -37Q5 -51 28 -32L48 -44L39 -21Q53 -7 42 11L60 19L33 22Q15 48 -13 32L-27 45L-24 29Q-42 27 -42 7Z','#ab632f',2,sari)
      +elips(-6,0,23,18,'#e39a43')+tekrar(7,n=>elips(Math.sin(n*3)*24,Math.cos(n*4)*20,4,3,'#a35b32'))
      +reseptor(44,0,90,kapali)+reseptor(0,-39,0,false),1,a);
  }
  VIZ.kl34c_anti = el => sahne(el,'Diana de la agregación',
    ['Sin fármaco','Aspirina','Bloqueo de P2Y12','Bloqueo de GPIIb/IIIa'],(S,i)=>{
      const x=i?76:93;
      const a=T(160,22,'Uniones entre plaquetas')
        +buyukPul(x,115,0,i===3)+buyukPul(320-x,115,180,i===3)
        +(i===0?yol(S.d([ [149,115],[157,107],[164,123],[171,115] ]),'basic',5):
          yol('M146 86Q159 72 171 88','muted',4))
        +T(160,202,i?'Agregación suprimida':'Puente de fibrinógeno');
      const b=T(160,22,['Plaqueta activada','COX-1','Receptor de ADP','GPIIb/IIIa'][i])
        +yol('M17 140Q145 89 303 140V169H17Z','#b76f35',2,sari)
        +tekrar(19,n=>elips(20+n*15.5,140-25*Math.sin(n*Math.PI/18),6,5,'#df8b44','#aa612f'))
        +(i===1?grup(157,135,yol('M-36 -14Q-23 -43 7 -23L6 -8L23 -22Q54 4 19 26Q-21 38 -36 -14Z','basic',2,'basic-soft')
          +levha(-1,-34,24,19,7,'clin')):reseptor(160,114,0,i>1))
        +(!i?yol('M142 77Q158 64 177 77L160 88Z','basic',2,'basic-soft'):'')+kilavuz(i===1?168:160,i===1?110:i===0?77:98,206,60)+T(213,61,['FvW','AAS','Bloqueo','Bloqueo'][i],'clin',15,'start')
        +T(160,202,['Unión','TXA₂ disminuye','Menor respuesta al ADP','FvW y fibrinógeno'][i]);
      return ikili(S,a,b,'Superficie plaquetaria',['Se forma el puente','Inhibición irreversible','Inhibición mediada por receptor','Se impide la unión'][i]);
    },i=>['El receptor GPIIb/IIIa de la plaqueta activada se une al fibrinógeno y al FvW.'+K(35),
      'La aspirina acetila la COX-1 y así bloquea la formación de tromboxano A₂.'+K(34),
      'El antagonismo de P2Y12 reduce la agregación plaquetaria mediada por ADP.'+K(35),
      'Los antagonistas de GPIIb/IIIa impiden la unión del FvW y del fibrinógeno.'+K(35)][i]);

  function protein(x,y,ad,c,acik=true) {
    return grup(x,y,yol('M-37 4Q-45 -34 -10 -31L0 -20L12 -33Q46 -31 39 -2Q44 20 22 23Q6 39 -14 26Q-35 29 -37 4Z',c,2,c+'-soft')
      +yol('M-29 7Q-25 21 -13 18M22 -22Q34 -18 30 -7',c,3)
      +T(1,6,ad,c,16)+(acik?'':yol('M-11 -34L10 -15M-11 -15L10 -34','crit',5)));
  }
  VIZ.kl34c_hep = el => sahne(el,'AT y longitud de la cadena',
    ['HNF','HBPM ≥18','HBPM corta','Fondaparinux','ITD'],(S,i)=>{
      const n=[35,18,12,5,0][i],trombin=i<2||i===4;
      const a=T(160,23,i===4?'Unión directa':'Interacción con AT')
        +yol(S.d([ [25,161],[296,161] ]),'line',1)
        +(i===4?'':protein(77,103,'AT','basic')+
          tekrar(n,k=>grup(36+k*(i===0?7:i===1?12:10),137+4*Math.sin(k*.7),
            yol('M-6 0L-3 -6H3L6 0L3 6H-3Z','basic',1.5,k%2?'basic-soft':'basic'),i===0?.58:i===1?1:.83)))
        +protein(231,103,'IIa','clin',!trombin)
        +(i===4?levha(212,49,38,18,8,'clin')+T(158,61,'ITD','clin')+ok(182,56,206,56):'')
        +T(160,197,['35–45 unidades','≥18 unidades','Menos de 18','5 unidades','No necesita cofactor'][i]);
      const b=T(160,23,'Inhibición')
        +(i===4?ag(155,68,137,68,7):protein(80,106,'Xa','basic',false))
        +protein(226,106,'IIa','clin',!trombin)
        +(i===4?protein(80,106,'IIa','clin',false):'')
        +T(160,197,i===4?'Libre y unida a fibrina':trombin?'Xa y trombina':'Solo Xa');
      return ikili(S,a,b,'Dianas de los anticoagulantes',['Protamina · completa','Reversión parcial de la HBPM','Puede persistir el efecto anti-Xa','Protamina ineficaz','La trombina se inhibe directamente'][i]);
    },i=>['La HNF inhibe la trombina y el Xa a través de la AT.',
      'Los fragmentos largos de HBPM también pueden inhibir la trombina y neutralizarse con protamina.',
      'Los fragmentos cortos inhiben el Xa; la protamina no elimina todo el efecto de la HBPM.',
      'El pentasacárido no alcanza la longitud necesaria para que se una la protamina.',
      'Los inhibidores directos también alcanzan la trombina unida a fibrina.'][i]+K(36));


  VIZ.kl34c_lizis = el => sahne(el,'Distribución de la fibrinólisis',
    ['Inicio','Específica de fibrina','Estreptocinasa'],(S,i,t)=>{
      const u=i?Math.min(t*1.8,1):0;
      const a=T(160,20,'Fibrina en el sitio ocluido')+damar(t,9)
        +soluk(1-u*.92,ag(118,68,86,66,11,'basic')
          +tekrar(8,n=>pul(125+(n*31)%71,78+n%3*23,.75,n*24)))
        +tekrar(8,n=>soluk(u,yol(`M${145+u*n*19} ${77+n%4*15}l10 6`,'basic',2)))
        +kilavuz(167,134,126,180)+T(119,202,i?'La red se degrada':'Coágulo');
      const b=T(160,20,'Fibrinógeno circulante')+damar(t,5)
        +tekrar(7,n=>{
          const dx=i===2?u*9:0;
          return grup(38+39*n,84+n%2*37,
            yol(S.d([ [-12-dx,-6],[-dx,0] ]),'basic',4)
            +yol('M'+dx+' 0l12 -6','basic',4)
            +elips(-13-dx,-6,4,4,'basic')+elips(13+dx,-6,4,4,'basic'));
        })+T(160,202,['Circulación','Se espera menos consumo','Fibrinólisis sistémica'][i]);
      return ikili(S,a,b,'Efecto de la plasmina',['Red de fibrina intacta','Alteplasa · reteplasa · tenecteplasa','Agente no específico de fibrina'][i]);
    },i=>['La plasmina, formada por la activación del plasminógeno, degrada la fibrina y el fibrinógeno.',
      'Se espera que los agentes específicos de fibrina consuman menos fibrinógeno en ausencia de fibrina.',
      'La estreptocinasa también puede causar fibrinólisis en la circulación.'][i]+K(37),true);

  // Ölçek her çalışma içinde iki kola ortaktır. Yüzdeler doğrudan çalışmalardan.
  function karsilastir(S,baslik,kollar,veri,alt) {
    const {w,h,dar}=S;
    const tavan=Math.max(...veri.flatMap(r=>r.slice(1)));
    const bas=dar?26:65,son=w-(dar?74:92);
    const satir=(h-119)/veri.length;
    const x=v=>bas+(son-bas)*v/tavan;
    const renkler=['basic','clin'];
    const anahtar=kollar.map((s,i)=>{
      const cx=w*(i?.72:.24);
      return grup(cx,57,levha(-58,-9,12,12,3,renkler[i])+T(6,3,s,renkler[i],15));
    }).join('');
    const satirlar=veri.map(([ad,a,b],n)=>{
      const y=79+n*satir;
      const bar=[a,b].map((v,i)=>{
        const yy=26+(i+.5)*(satir-26)/2;
        const c=renkler[i],xx=x(v);
        return yol(`M${bas} ${yy}H${son}`,'line',1)
          +levha(bas,yy-6,xx-bas,12,3,c)
          +levha(xx+4,yy-10,61,21,4,'paper')+T(xx+9,yy+5,tr(v)+'\x25',c,16,'start');
      }).join('');
      return grup(0,y,T(bas,14,ad,'ink',16,'start')+bar);
    }).join('');
    return T(w/2,24,baslik,'ink',17)+anahtar+satirlar
      +yol(S.d([ [14,h-36],[w-14,h-36] ]),'line',1.5)
      +T(w/2,h-12,alt,'muted',15);
  }

  VIZ.kl34c_txa = el => sahne(el,'Subgrupo de CRASH-2',
    ['≤1 h','Tras 1 h–3 h','>3 h','Tasas de mortalidad'],(S,i)=>{
      if(i===3)return karsilastir(S,'CRASH-2 · Trauma',['ATX','Control'],[
        ['Mortalidad por cualquier causa',14.5,16],
        ['Muerte por hemorragia',4.9,5.8]
      ],'Tasas de mortalidad en todo el grupo');
      const veri=[
        {etiket:'≤1 h',rr:.68,alt:.57,ust:.82,p:'p &lt; 0,0001'},
        {etiket:'&gt;1–3 h',rr:.79,alt:.64,ust:.97,p:'p = 0,03'},
        {etiket:'&gt;3 h',rr:1.44,alt:1.12,ust:null,p:'p = 0,004'}
      ];
      const {w,h,dar}=S, adim=dar?82:56;
      const X=r=>94+(r-.57)*(w-134)/.87;
      const y=j=>94+j*adim;
      const v=veri[i];
      const zaman=veri.map((a,j)=>{
        const c=j===2?'clin':'basic',b=y(j);
        return (i===j?levha(5,b-24,w-10,49,9,'chip'):'')
          +T(12,b+5,a.etiket,c,15,'start')
          +(a.ust?yol(S.d([ [X(a.alt),b],[X(a.ust),b] ]),c,3)
            +yol(`M${X(a.alt)} ${b-7}v14M${X(a.ust)} ${b-7}v14`,c,2):'')
          +grup(X(a.rr),b,yol('M-8 0L0 -8L8 0L0 8Z',c,2,c))
          +T(X(a.rr),b-13,tr(a.rr),c);
      }).join('');
      const b=y(2)+31;
      return T(w/2,23,'Muerte por hemorragia · RR','ink',18)
        +T(16,51,'Menor','basic',15,'start')+T(w-16,51,'Mayor','clin',15,'end')
        +zaman+yol(`M${X(1)} 58V${b}`,'muted',1.5,'none','5 5')
        +T(X(1),b+19,'RR = 1','muted',15)
        +yol(`M15 ${b+32}H${w-15}`,'line',1)
        +kadran(dar?54:88,h-55,[.2,.5,.85][i],dar?.66:.62)
        +T(dar?217:366,h-73,v.etiket+' · RR '+tr(v.rr),i===2?'clin':'basic',17)
        +T(dar?217:366,h-48,v.ust?'IC 95% '+tr(v.alt)+'–'+tr(v.ust):'Límite superior incierto')
        +T(dar?217:366,h-24,v.p,'muted',15);
    },i=>['En el subgrupo de la primera hora, el intervalo de confianza queda por completo del lado de menor riesgo.',
      'También en el grupo de entre una y tres horas el riesgo de muerte por hemorragia es menor.',
      'Pasadas las tres horas el riesgo aumenta; como el límite superior del intervalo impreso es incierto, solo se muestra el RR.',
      'Las muertes por hemorragia y las muertes totales se evalúan por separado; en ambas comparaciones la tasa es menor en el grupo de ATX.'][i]+K(38));

  VIZ.kl34c_faktor = el => sahne(el,'Reposición en la lesión vascular',
    ['Lesión','rFVIIa','Fibrinógeno','Riesgo de trombosis','Tipos de CCP'],(S,i,t)=>{
      if(i===3)return karsilastir(S,'Uso fuera de indicación',['rFVIIa','Placebo'],[
        ['Tromboembolia arterial',5.5,3.2],
        ['Evento coronario',2.9,1.1]
      ],'Frecuencia de eventos · El riesgo aumenta con la edad y la dosis');
      if(i===4)return pcc(S);
      const u=i?Math.min(1,t*2):0;
      const a=T(160,22,'Pared vascular')+damar(0,7)
        +yol('M112 135L133 150L140 142L158 163L178 151L187 158L208 135','paper',9)
        +tekrar(5,n=>pul(109+n*23,129-14*Math.sin(n*.77),.82,n*17))
        +soluk(u,ag(99,86,121,54,9))
        +(i===1?tekrar(4,n=>elips(119+24*n,105-n%2*11,6,6,'clin','paper')):'')
        +kilavuz(156,143,124,178)+T(160,204,'Sitio de la lesión');
      const b=T(160,22,['Superficie plaquetaria','Activación de X','Red de fibrina'][i])
        +elips(160,114,130,77,'chip','line',3)
        +buyukPul(110,121,14,false)
        +(i===1?protein(222,120,u>.45?'Xa':'X','basic')+protein(164,74,'VIIa','clin')
          +ok(198,78,211,88,'clin')+soluk(u,ag(151,151,63,21,5)):
          i===2?soluk(u,ag(112,67,122,86,9))+pul(222,106,1.35):'')
        +yol(S.d([ [247,157],[281,187],[284,186] ]),metal,9);
      return ikili(S,a,b,'Aporte a la formación del coágulo',['Plaquetas activadas','Aumento de trombina y fibrina','Reposición en la hipofibrinogenemia'][i]);
    },i=>['En el sitio de la lesión, el factor tisular y la superficie de la plaqueta activada son los puntos de unión del rFVIIa.'+K(38),
      'El rFVIIa aumenta la activación del factor X y, después, la generación de trombina.'+K(38),
      'En la hipofibrinogenemia, el concentrado permite administrar una cantidad estándar de fibrinógeno en poco volumen.'+K(39),
      'La frecuencia de tromboembolia arterial y de eventos coronarios es mayor que en el grupo placebo.'+K(38),
      'Lo que distingue los concentrados de tres y de cuatro factores es la cantidad de VII; el FEIBA contiene VII activado.'+K(39)][i],true);

  function flakon(x,y,ad,etkin=false) {
    const c=etkin?'clin':'basic';
    return grup(x,y,
      levha(-22,-72,44,27,6,cam,metal)
      +yol('M-23 -53C-25 -41 -42 -48 -43 -26V52Q-43 65 -27 65H27Q43 65 43 52V-26C42 -48 25 -41 23 -53Z',metal,2,'paper')
      +yol('M-38 0Q-26 -7 4 -2T38 -2V51Q38 60 26 60H-26Q-38 60 -38 51Z','none',0,c+'-soft')
      +levha(-28,-77,56,16,4,metal)
      +tekrar(9,n=>yol('M'+(-22+n*5)+' -74v9',cam,1.5))
      +yol('M-33 -27V48',cam,3)
      +levha(-43,-22,86,42,3,c+'-soft',c)
      +T(0,5,ad,c,16)
      +tekrar(3,n=>elips(18*n-18,37+n%2*8,5,4,c)));
  }
  function pcc(S) {
    const {w,dar}=S;
    const y=dar?131:126;
    const adlar=['CCP-3F','CCP-4F','FEIBA'];
    const set=adlar.map((ad,i)=>flakon(w*(i+.5)/3,y,ad,i===2)).join('');
    const a=w/6,b=w/2,c=w*5/6;
    return T(w/2,26,'Concentrados de complejo protrombínico','ink',17)
      +set+yol(`M${a} ${y+76}v15H${b}v-15`,'basic',2)
      +T((a+b)/2,y+115,'Cantidad de VII','basic',16)
      +kilavuz(c,y+74,c,y+96,'clin')+T(c,y+115,'VII activado','clin',16)
      +grup(w/2,dar?355:294,
        protein(-63,0,'II','basic')
        +yol('M-20 0H20','muted',2)
        +protein(64,0,'AT','clin'))
      +T(w/2,S.h-12,'Equilibrio entre el factor II y los inhibidores','muted',16);
  }

  function enjektor(x,y,s=1,a=0) {
    return grup(x,y,yol('M-65 -18V18M-64 0H-33',metal,6)
      +levha(-36,-14,79,28,3,'paper',metal,2)
      +levha(-17,-11,58,22,2,cam)+levha(-23,-12,6,24,1,metal)
      +yol('M-37 -21V21M44 -6H55V6H44Z',metal,3,cam)
      +yol('M56 0H94',metal,2)
      +tekrar(8,n=>yol('M'+(-12+7*n)+' -12v'+(n%2?6:10),metal,1.5)),s,a);
  }
  function torba(x,y,s=1) {
    return grup(x,y,yol('M-30 -42L-13 -52H13L30 -42V28L9 42H-9L-30 28Z',metal,2,'paper')
      +yol('M-25 -17Q-7 -24 9 -18L25 -19V26L6 38H-6L-25 26Z',cam,1,cam)
      +elips(0,-45,5,3,'none',metal)+yol('M-6 42V52H6V42',metal,3,cam)
      +tekrar(5,n=>yol('M13 '+(-24+n*12)+'h11',metal,2))
      +yol('M0 54V64Q0 75 15 75H36',metal,2),s);
  }
  function bisturi(x,y) {
    return grup(x,y,levha(-7,-53,14,67,5,metal,'ink')
      +tekrar(5,n=>yol('M-5 '+(-32+6*n)+'h10',cam,2))
      +yol('M-5 14V49Q13 41 8 13Z',metal,2,cam)
      +yol('M-3 36V20',metal,1.5),.85,35);
  }
  VIZ.kl34c_kopru = el => sahne(el,'Terapia puente y riesgo de hemorragia quirúrgica',
    ['HNF','HNF · riesgo alto','HBPM','HBPM · riesgo alto'],(S,i)=>{
      const {w,dar}=S,orta=w/2,y=dar?241:174;
      const son=i<2?'4–6 h':'24 h',ilk=i%2?'48–72 h':i===0?'≤12 h':'24 h';
      const once=orta*(i>=2?.29:.57),sonra=orta*(i%2?1.72:i===0?1.39:1.5);
      const aralik=(x,u,b,ad,c)=>yol(S.d([ [x,b-8],[x,b+8],[x,b],[u,b],[u,b-8],[u,b+8] ]),c,2)
        +T((x+u)/2,b+28,ad,c,16);
      return T(orta,25,i<2?'Infusión de HNF':'Inyección de HBPM','basic',18)
        +T(orta,53,i%2?'Riesgo alto de hemorragia':'Riesgo bajo de hemorragia','clin')
        +bisturi(orta,y-54)+yol(`M${orta} ${y-12}V${y+84}`,'muted',2,'none','5 4')
        +(i<2?torba(once-18,y-65,.65)+torba(sonra-16,y-65,.65):
          enjektor(once-10,y-63,.58,72)+enjektor(sonra-12,y-63,.58,72))
        +ok(12,y,w-12,y,'muted')+yol('M16 '+y+'H'+once,'basic',7)
        +yol('M'+sonra+' '+y+'H'+(w-26),'basic',7)
        +elips(once,y,7,7,'clin')+elips(sonra,y,7,7,'clin')
        +aralik(once,orta,y+25,son,'basic')+aralik(orta,sonra,y+68,ilk,'clin')
        +T(orta,y+134,'Cirugía')+T(orta/2,y+134,'Suspender')+T(orta*1.5,y+134,'Iniciar')
        +T(orta,S.h-20,i%2?'Primero, hemostasia adecuada':i===0?'Reiniciar sin bolo':'24 h entre la última dosis y la cirugía','clin');
    },i=>['Con riesgo bajo de hemorragia, la infusión de HNF se suspende 4–6 h antes y se reinicia sin bolo como máximo 12 h después de la cirugía.',
      'Si el riesgo es alto, se puede esperar 48–72 h hasta lograr una hemostasia adecuada antes de reiniciar la HNF.',
      'En la terapia puente con HBPM, la última dosis se da 24 h antes y, con riesgo bajo, se reinicia 24 h después.',
      'Si el riesgo de hemorragia es alto, la HBPM se reinicia 48–72 h después de la cirugía.'][i]+K(39));

  function kateter(x,y,a=0) {
    return grup(x,y,yol('M-46 -37C-67 64 37 55 32 -6Q29 -45 -8 -23T-4 18Q13 13 11 -1',metal,6)
      +yol('M-46 -37C-67 64 37 55 32 -6Q29 -45 -8 -23T-4 18Q13 13 11 -1',cam,3)
      +levha(-54,-52,16,26,4,cam,metal,2)+levha(-58,-56,24,9,3,metal)
      +tekrar(4,n=>yol('M'+(-46+n*4)+' '+(3+7*n)+'l4 -3','ink',1.5)),.85,a);
  }
  VIZ.kl34c_nor = el => sahne(el,'Intervalos de catéter de la UCSF en Miller',
    ['Heparina ×3','Enoxaparina ×1','Warfarina','Dabigatrán','Apixabán','Clopidogrel'],(S,i)=>{
      const on=['4 h','12 h','5 días','5 días','3 días','7 días'][i],son=['2 h','4 h','2 h','6 h','6 h','2 h'][i];
      const {w,dar}=S;
      const doz=(x,y,a)=>i<2 ? enjektor(x,y,.6,a) :
        grup(x,y,levha(-32,-13,64,26,13,'paper',metal,2)
          +yol('M0 -13H19A13 13 0 0 1 19 13H0Z',metal,2,cam),1,-32);
      const panel=(y,ad,ilk,aralik,alt,ters)=>{
        const u=dar?68:112,v=w-u;
        return T(w/2,y,ad,'basic',17)
          +(ters?kateter(u+5,y+76,-12)+doz(v,y+65,48):
            doz(u-9,y+65,38)+kateter(v+7,y+75,12))
          +ok(u+49,y+75,v-50,y+75,'clin')
          +T(w/2,y+56,aralik,'clin',18)
          +T(u,y+137,ilk)+T(v,y+137,alt);
      };
      const y=dar?292:184;
      return panel(24,'Antes de la colocación','Última dosis',on,'Catéter',false)
        +yol(S.d([ [12,y-12],[w-12,y-12] ]),'line',1)
        +panel(y+10,'Tras la retirada','Retirada',son,'Primera dosis',true)
        +(dar?T(w/2,225,i===2?'También se exige INR &lt;1,5':'Intervalos mínimos de espera','muted'):'')
        +T(w/2,S.h-9,['Colocación → dosis 2 h · Dosis → retirada 4 h','Colocación → dosis 6 h · Dosis → retirada 12 h','INR &lt;1,5 · No se administra con catéter colocado',
          'No se administra con el catéter colocado','No se administra con el catéter colocado','No se administra con el catéter colocado'][i],'clin',15);
    },i=>['En la tabla de la UCSF, con tres dosis subcutáneas al día se dejan 2 h entre la colocación y el fármaco y 4 h entre la última dosis y la retirada.',
      'La tabla antigua de la UCSF, con una dosis al día, da 6 h entre la colocación y el fármaco y 12 h entre la última dosis y la retirada.',
      'Con warfarina, antes de la colocación deben haber transcurrido 5 días y el INR debe ser &lt;1,5.',
      'Para el dabigatrán, esta tabla local da 5 días antes de la colocación y 6 h después de la retirada.',
      'Los tiempos de espera locales del apixabán y del rivaroxabán son iguales.',
      'El clopidogrel se considera contraindicado con el catéter colocado.'][i]+K(40));

  function baglanma(S,xa,ad) {
    // İki sahnede de aynı ilaç simgesi önce doğal hedefine, sonra antidota oturur.
    const ilac=(x,y)=>grup(x,y,
      yol('M-12 -5L-5 -15L8 -11L13 -1L0 11Z','clin',2,'clin-soft')
      +elips(-3,-6,4,3,'clin'));
    const hedef=grup(160,123,protein(0,0,xa?'Xa':'IIa','basic'),1.28);
    const once=T(160,18,'Diana natural')
      +hedef+ilac(160,86)
      +kilavuz(170,80,199,49,'clin')
      +T(195,44,xa?'Inhibidor':'Dabigatrán','clin',15,'start')
      +T(160,203,xa?'Inhibición del Xa':'Inhibición de la trombina');
    const fragman=grup(160,100,
      yol('M-31 -30Q-12 -43 0 -24V49Q-32 57 -31 27Z','basic',2,'basic-soft')
      +yol('M31 -30Q12 -43 0 -24V49Q32 57 31 27Z','basic',2,'basic-soft')
      +yol('M-30 6H30','basic',2)+ilac(0,-35));
    const taklit=grup(160,122,
      yol('M-58 8Q-55 -52 -16 -42L0 -26L15 -43Q60 -39 58 6Q46 48 3 36Q-40 54 -58 8Z',
        'basic',2,'basic-soft')
      +yol('M-28 4Q-1 31 29 4','basic',3)+ilac(0,-37));
    const sonra=T(160,18,xa?'Diana señuelo':'Fragmento de anticuerpo')
      +(xa?taklit:fragman)
      +T(160,203,xa?'Andexanet alfa':'Idarucizumab');
    return ikili(S,once,sonra,ad,xa?'Test anti-Xa específico del fármaco':'Tiempo de trombina · Indica presencia');
  }

  // İlaç, test ve seçenekler HTML Tablo 50.5’te birlikte verilir.
  VIZ.kl34c_acil = el => sahne(el,'Hemorragia aguda en Miller',
    ['Warfarina','Dabigatrán','Apixabán','Rivaroxabán','Edoxabán','ITD i.v.','CCP y PFC'],(S,i)=>{
      if(i>=1 && i<=3)return baglanma(S,i>1,['','Dabigatrán','Apixabán','Rivaroxabán'][i]);
      if(i===6)return karsilastir(S,'AVK · Reversión antes de un procedimiento',['CCP-4F','PFC'],[
        ['Hemostasia eficaz',90,75],['Sobrecarga de líquidos',3,13],['Tromboembolia',7,8]
      ],'Ensayo aleatorizado · Frecuencia de eventos');
      if(i===0)return ikili(S,
        T(160,22,'Reposición rápida de factores')+flakon(160,110,'CCP-4F')+T(160,205,'Corrección transitoria'),
        T(160,22,'Vitamina K simultánea')+kadran(160,111,.79)
          +T(160,205,'Carboxilación en el hígado'),
        'Warfarina · TP e INR','Los dos efectos se complementan');
      const xa=i===4;
      return ikili(S,
        T(160,22,xa?'Edoxabán':'Inhibidor directo de la trombina i.v.')
          +grup(160,113,protein(0,0,xa?'Xa':'IIa','basic',false),1.4)
          +T(160,205,xa?'Inhibición del Xa':'Inhibición de la trombina'),
        T(160,22,xa?'Anti-Xa específico del fármaco':'TTPa o ACT')
          +(xa?tup(160,39,sari):kadran(160,108,.42))
          +T(160,205,xa?'Calibración según el fármaco':'Tiempo y tratamiento de soporte'),
        'Miller · Tabla 50.5',xa?'Fuera de la indicación del andexanet':'Sin antídoto específico');
    },i=>[
      'En los AVK, la vitamina K simultánea mantiene la corrección lograda con rapidez con el CCP-4F.'+K(41),
      'La afinidad del idarucizumab por el dabigatrán es 350 veces la de la trombina. El idarucizumab puede revertir el efecto del dabigatrán en minutos.'+K(41),
      ...['Apixabán','Rivaroxabán'].map(ad=>ad+': la prueba anti-Xa se calibra según el fármaco.'+K(37)+' Miller describe el andexanet alfa en la hemorragia aguda como una diana señuelo.'+K(41)),
      'La medición de anti-Xa se calibra según el edoxabán.'+K(37)+' La indicación del andexanet que recoge el libro no abarca el edoxabán.'+K(41),
      'Con los ITD i.v., por su semivida corta, el tiempo y el tratamiento de soporte suelen bastar.'+K(41),
      'Con el CCP-4F se logró hemostasia con más frecuencia y con menos sobrecarga de líquidos; la frecuencia de tromboembolia fue similar.'+K(41)
    ][i]);
  /* dar ekran tablo etiketi: çeviride de doğru dil için sütun başlığından alınır */
  const etiketle = () => document.querySelectorAll('table.kl34c-tbl').forEach(t => {
    const b = [...t.querySelectorAll('thead th')].map(h => h.textContent.trim());
    if (b.length) t.querySelectorAll('tbody tr').forEach(r => [...r.children].forEach((c, i) => { if (b[i]) c.setAttribute('data-ad', b[i]); }));
  });
  etiketle(); setTimeout(etiketle, 0);
})();
