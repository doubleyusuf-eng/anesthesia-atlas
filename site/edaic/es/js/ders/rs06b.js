(function () {
  'use strict';
  const VIZ = window.VIZ;
  const sec = (ad, ...liste) => ({ id: 'kip', ad, liste: liste.map((ad, i) => ({ ad, d: String(i) })) });
  const pin = (x,y,ad,metin) => ({x,y,ad,metin});
  const dizi = (n, f) => Array.from({length:n}, (_,i)=>f(i)).join('');
  const seri = (n, f) => Array.from({length:n+1}, (_,i)=>f(i/n));
  const sayi = n => +n.toFixed(2);
  const tr = x => String(sayi(x)).replace('.',',');
  const renk = r => r && r.startsWith('color-mix') ? r : SEKIL.renk(r);
  const ton = (r, oran, zemin='paper') => `color-mix(in srgb, ${renk(r)} ${oran}%, ${renk(zemin)})`;
  const et = ton('crit',38,'warn-soft'), koyu = ton('crit',65,'warn');
  const deri = ton('warn',29,'crit-soft'), yag = ton('warn',27);
  const celik = ton('muted',68,'basic'), cam = ton('basic',14);
  const d = p => 'M'+p.map(([x,y])=>sayi(x)+' '+sayi(y)).join('L');
  const yol = (sekil,ic='none',hat='none',w=1.5) =>
    `<path d="${sekil}" fill="${renk(ic)}" stroke="${renk(hat)}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"/>`;
  const iz = (s,r,w) => yol(s,'none',r,w);
  const oval = (x,y,a,b,ic,hat='none',w=1.3) =>
    `<ellipse cx="${sayi(x)}" cy="${sayi(y)}" rx="${sayi(a)}" ry="${sayi(b)}" fill="${renk(ic)}" stroke="${renk(hat)}" stroke-width="${w}"/>`;
  const g = (x,y,ic,k=1,h=k) => `<g transform="translate(${sayi(x)} ${sayi(y)}) scale(${k} ${h})">${ic}</g>`;
  const don = (a,ic) => `<g transform="rotate(${a})">${ic}</g>`;
  const soluk = (a,ic) => `<g opacity="${a}">${ic}</g>`;
  const yazi = (x,y,ad,r='ink',a='middle',b=650,boy=16) =>
    `<text x="${x}" y="${y}" text-anchor="${a}" fill="${renk(r)}" font-size="${boy}" font-weight="${b}" class="rs06b-y">${ad}</text>`;
  const etiket = (x,y,ad,r='muted',a='middle') => yazi(x,y,ad,r,a,570,15);
  const kilavuz = (p,r='muted') => iz(d(p),r,1.3)+oval(...p[0],3,3,r,'paper',1);
  const boru = (s,w,r,ic=ton(r,27)) => iz(s,r,w+3)+iz(s,ic,w)+iz(s,ton(r,12),w*.46);
  const alyuvar = (x,y,k=1,a=0) => g(x,y,don(a,
    oval(0,0,9,6,ton('crit',72),'crit')+oval(0,-.4,4.8,2.6,ton('crit',36),'crit',.75)
    +iz('M-6 -2Q-3 -5 2 -4','crit-soft',1.2)),k);
  const akim = (S,hat,t,n,hiz,r='crit',boy=3) => S.akis(hat,t,{n,hiz,renk:r,r:boy});
  const atim = t => Math.pow(.5-.5*Math.cos(2*Math.PI*t),2);

  // İki çizim aynı yerel koordinatları kullanır. Dar görünümde ikincisi alta geçer.
  function ikili(S, sol, sag) {
    const dar=S.dar;
    const pano = ([bas,ic,son,vurgu='clin'],i) =>
      g(dar?26:6+320*i,dar?i*280:0,
        yazi(154,dar?18:27,bas,'ink','middle',700,17)
        +g(0,dar?26:51,ic,1,dar ? .96 : 1)
        +yazi(154,dar?268:319,son,vurgu));
    const ayir = dar ? 'M14 278H346' : 'M320 25V318';
    return iz(ayir,'line',1)+pano(sol,0)+pano(sag,1);
  }
  function sahne(el,baslik,secenek,ciz,metin,sure) {
    return SEKIL.sahne(el,{
      baslik,secenek,hareket:true,sure,dongu:false,vb:[640,340],vbDar:[360,560],
      ciz:(S,t,p)=>ciz(S,t,Number(p.kip)),metin:p=>metin[Number(p.kip)]
    });
  }

  // Deri kesiti. Yüzey y=40, fasya y=184. Eksizyon penceresi kıl ve bezlerin arasında.
  function kasLifi(x,y,en,kisalma=0) {
    const a=en*kisalma/2, w=en-2*a;
    return g(x+a,y,
      yol(`M7 0H${w-7}Q${w} 0 ${w} 7T${w-7} 14H7Q0 14 0 7T7 0Z`,ton('crit',42),koyu,1)
      +iz(`M5 3H${w-5}M5 10H${w-5}`,ton('crit',70),2)
      +dizi(Math.max(1,Math.floor(en/17)),i=>{
        const xx=7+(i+.5)*(w-14)/Math.floor(en/17);
        return iz(`M${xx} 1v12`,koyu,1.5)+iz(`M${xx+3} 2v10`,'crit-soft',1);
      })
      +oval(9,7,5,2.4,koyu)+oval(w-12,6,5,2.3,koyu));
  }
  function kil() {
    return yol('M-9 43C-4 65 6 86 1 103C-5 123 17 130 20 111C23 90 7 69 2 43Z',deri,koyu)
      +yol('M7 108C13 98 0 62 -8 35Q-14 16 -26 6Q-8 13 -2 33C11 71 19 97 15 110Q11 119 7 108Z','muted','ink',1)
      +oval(12,114,4,3,'crit-soft',koyu)
      +yol('M8 77C21 80 27 67 19 64C23 55 12 55 11 61Q2 58 8 77Z',yag,'warn',1.1)
      +iz('M12 67l5 -3M13 70l6 1','warn',1.2);
  }
  function terBezi() {
    const kanal='M0 42q-5 5 0 11t0 11q-5 5 0 11V97C-31 112 16 127 12 106S-16 111 -7 118S17 96 5 97S-5 119 3 116S-3 96 -13 106';
    return iz(kanal,koyu,5)+iz(kanal,'warn-soft',2.5)+oval(0,40,3,2,koyu);
  }
  function epidermis(x,w) {
    const n=Math.ceil(w/15),a=w/n;
    return g(x,40,yol(`M0 0h${w}v17H0Z`,et,koyu,1)
      +dizi(n,i=>g(i*a,0,
        yol(`M0 9q${a/2} -4 ${a} 0v10q${-a/2} ${i%2?12:5} -${a} 0Z`,'crit-soft',koyu,1)
        +oval(a/2,15,2.9,2,koyu)+oval(a/2,4,a*.39,1.8,'warn-soft')))
      +iz(`M0 0h${w}`,'warn',3));
  }
  function eskar() {
    return yol('M78 40Q94 34 121 39T172 38T231 40L229 81L199 85L178 82L147 88L122 82L100 85L79 80Z',
      ton('warn',53,'muted'),'warn',1.6)
      +yol('M79 43Q99 36 118 41T166 40T230 42L228 56L200 52L188 60L132 52L99 58L80 52Z',ton('muted',75,'warn'))
      +iz('M103 39l8 10 -4 9 10 8M181 42l-8 14 6 5 -9 13M173 56l-16 1M205 40l6 13 -7 6',ton('ink',70,'warn'),2)
      +dizi(7,i=>oval(90+i*21,70+4*Math.cos(i*4),7,2.7,ton('warn',52,'muted'),'warn-soft',.7));
  }
  function cilt(tip='eskar',derinlik=0) {
    let s=kasLifi(5,193,298)+kasLifi(5,209,298)
      +yol('M5 40H303V185H5Z','warn-soft','warn')
      +dizi(2,j=>dizi(13,i=>{
        const x=17+i*22.8,y=147+23*j+2*Math.cos(i+j);
        return oval(x,y,10.6,11.7,yag,'warn',.85)+oval(x-2,y-2,6.7,7.8,'warn-soft')+oval(x+5,y+6,2.5,1.8,'warn');
      }))
      +yol('M5 40H303V134Q279 127 254 134T204 133T154 135T103 133T52 134T5 132Z',deri,'warn',1)
      +dizi(3,j=>dizi(8,i=>g(13+i*36,74+j*21+4*Math.cos(i*7+j),
        iz('M0 2q7 -6 14 -2t15 0M3 6q5 -4 11 -2t12 1',ton('warn',48,'crit-soft'),1.2))))
      +boru('M8 133Q55 125 97 132T187 132T300 132',4,'basic')
      +boru('M8 124Q55 117 99 123T191 123T300 123',5,'crit')
      +dizi(5,i=>g(44+i*51,0,iz('M0 121Q8 108 4 98T10 86','crit',2)+iz('M10 86Q16 89 13 101T16 130','basic',1.8)))
      +epidermis(5,298)+g(34,0,kil())+g(65,0,terBezi())+g(277,0,kil(),-1,1)+g(243,0,terBezi());
    if(tip==='eskar') s+=eskar();
    if(tip==='herida') s+=yol('M78 39C98 38 99 77 130 77S168 92 201 66Q218 44 230 39L229 36H79Z','paper')
      +yol('M78 40Q103 50 121 57T164 61T230 40Q198 89 160 82T108 69Z',ton('crit',60),'crit',2)
      +iz('M104 57Q138 89 198 64','crit-soft',3);
    if(tip==='epitelio') s+=yol('M78 39H231V66Q152 58 78 65Z',deri)
      +dizi(12,i=>oval(84+i*12.7,45,6.8,5,'crit-soft',koyu,1));
    if(derinlik>0) s+=yol(`M78 31H230V${40+derinlik}H78Z`,'paper')
      +iz(`M78 40V${40+derinlik}H230V40`,koyu,2.2);
    return s+yol('M5 184H303V192H5Z','basic-soft','basic',1.3)
      +dizi(12,i=>iz(`M${8+i*24} 190l16 -4`,celik,1));
  }
  function gazliBez() {
    return yol('M0 1Q69 -7 149 2L145 24Q72 18 2 24Z','paper',celik)
      +dizi(17,i=>iz(`M${6+i*8.4} 3l-1 16`,'line',1.7))
      +dizi(4,i=>iz(`M4 ${3+5*i}Q72 ${-2+5*i} 144 ${4+5*i}`,ton('basic',36),1.1))
      +iz('M3 24Q70 18 144 24','muted',2);
  }
  function damar() {
    const duvar=yol('M3 0H305V19H3Z',et,koyu,1.2)
      +dizi(8,i=>g(3+i*37.75,0,
        yol('M0 10Q19 4 37.75 10V19Q19 28 0 19Z','crit-soft',koyu,1)
        +oval(19,16,6,2.6,koyu)+oval(9,5,6,1.8,'crit')));
    return yol('M3 0H305V117H3Z',ton('crit',8))+duvar+g(0,117,duvar,1,-1);
  }
  VIZ.rs06b_cocuk = el => SEKIL.cizim(el, {
    baslik:'Traqueotomía en un maniquí pediátrico con edema facial y cervical',
    giris:'Examine la decisión de traqueotomía precoz de la figura 87.4 junto con los hallazgos de la cara y el cuello. [[K8 C2 s. 1203]]',
    gorunumler:[{ad:'Frontal',resim:'../img/resus/06b-trakeostomi.webp',en:1024,boy:1024,kirp:[60,64,904,820],noktalar:[
      pin(745,284,'Cara','La quemadura de la cara y el cuello se acompañó de un edema grave de la vía aérea. [[K8 C2 s. 1203]]'),
      pin(612,520,'Cuello edematoso','El edema y la distorsión anatómica también pueden dificultar la vía aérea quirúrgica. [[K8 C2 s. 1203]]'),
      pin(513,717,'Cánula de traqueotomía','En este niño, la tumefacción excesiva condujo a una traqueotomía precoz. [[K8 C2 s. 1203]]')
    ]}]
  });

  VIZ.rs06b_enf = el => sahne(el,'Llegada del fármaco a la superficie de la herida',sec('Vía','Sistémica','Tópica'),(S,t,k)=>{
    let deriKesiti=cilt()+dizi(8,i=>oval(93+i*17,102+5*Math.sin(i),7,5,'basic-soft','basic',1))
      +boru('M15 124Q90 116 154 124T292 124',12,'crit')
      +dizi(4,i=>alyuvar(138+i*8,123+2*Math.sin(i),.67,i*53))
      +oval(150,124,25,18,'none','ink',1.6)
      +kilavuz([ [174,130],[207,151],[207,164] ])
      +S.kutu(170,155,74,25,{r:12,renk:'muted',dolgu:'paper'})+yazi(207,173,'Coágulo');
    if(k) {
      deriKesiti+=g(80,8,gazliBez())+iz('M88 36Q153 41 221 35','clin',6)
        +dizi(9,i=>akim(S,[ [92+i*15,20],[92+i*15,47] ],t,2,.56,'clin',3.4));
    } else {
      deriKesiti+=akim(S,[ [14,124],[80,120],[133,123] ],t,7,.3,'clin',3.7)
        +akim(S,[ [115,117],[118,99] ],t,1,.26,'clin',3.4)
        +etiket(154,17,'Escara')+kilavuz([ [154,49],[154,23] ]);
    }
    let kesit=g(0,90,damar())+etiket(42,18,'Edema','basic')
      +kilavuz([ [55,54],[42,25] ],'basic')
      +dizi(10,i=>oval(17+i*30,58+9*Math.sin(i*5),11,8,'basic-soft','basic',1.1))
      +dizi(9,i=>alyuvar(17+i*13,150+21*Math.sin(i*2),.95,i*31))
      +dizi(3,i=>alyuvar(220+i*35,140+19*Math.sin(i*2),1,i*33))
      +yol('M134 113L151 105L171 114L187 109L195 128L184 154L193 170L188 187L163 192L145 182L127 185L138 163L130 144Z',et,koyu)
      +dizi(10,i=>alyuvar(145+(i%3)*17,121+Math.floor(i/3)*17,1.05,i*46))
      +dizi(6,i=>iz(`M${132+i*8} 111l${16-i*3} 75M130 ${121+i*10}l60 ${i*4-9}`,'warn-soft',1.6))
      +kilavuz([ [164,114],[181,82],[205,82] ])+etiket(212,86,'Microtrombo','ink','start');
    if(k) kesit+=iz('M105 23Q190 12 300 22','clin-soft',18)
      +dizi(15,i=>akim(S,[ [107+i*13,8],[107+i*13,32] ],t,2,.3,'clin',3.7));
    else kesit+=akim(S,[ [8,143],[65,134],[121,150] ],t,5,.21,'clin',4.6)
      +akim(S,[ [13,161],[120,169] ],t,4,.24,'clin',4.6)
      +akim(S,[ [98,126],[91,84],[105,60] ],t,1,.16,'clin',4)
      +S.ok([ [90,82],[90,35] ],{renk:'clin',kesik:true,w:1.5});
    return ikili(S,[k?'Apósito medicado':'De la sangre a la herida',deriKesiti,k?'Fármaco concentrado en superficie':'El fármaco pasa con dificultad'],
      ['Lecho de la herida · ampliación',kesit,k?'La penetración en la escara depende del agente':'Paso al tejido limitado',k?'clin':'crit']);
  },[
    'En el esquema, la obstrucción de los vasos pequeños y el edema limitan el paso del fármaco sistémico a la herida. [[K8 C2 s. 1200]]',
    'La aplicación en superficie puede lograr una alta concentración de principio activo en la zona, pero la capacidad de atravesar la escara depende del agente. [[K8 C2 s. 1200]]'
  ]);

  // Dört boşluk, kapak yaprakları ve çıkış yolları. Kasılmada ventrikül boşlukları daralır.
  function kalp(t,guc=1) {
    const a=atim(t)*guc, duvar=ton('crit',72,'warn-soft'), ven=ton('basic',45);
    let s=boru('M27 15V107',14,'basic')
      +boru('M86 55Q103 43 128 40M95 61L130 55',8,'crit')
      +boru('M90 79C84 55 67 28 91 20S130 16 130 44V129',15,'crit')
      +dizi(3,i=>boru(`M${88+13*i} 18l${-4+3*i} -14`,5,'crit'))
      +yol('M16 45C25 26 48 31 61 40C79 27 111 33 117 58C125 88 113 136 94 146C74 151 30 125 17 102C7 85 5 60 16 45Z',duvar,koyu,2)
      +yol('M15 85Q36 119 74 126Q110 139 118 82C115 122 106 140 94 145Q37 137 15 85Z',ton('crit',84))
      +yol('M20 45Q35 29 49 46Q60 61 46 74Q26 80 17 67Q12 57 20 45Z',ven,'basic',2)
      +yol('M76 44Q104 31 110 52Q114 66 98 69Q74 74 71 59Q69 49 76 44Z','crit-soft','crit',2)
      +boru('M49 88Q58 75 55 53Q52 27 20 29L9 29',11,'basic')
      +boru('M56 48Q57 31 73 30L81 30',9,'basic')
      +iz('M19 42Q34 31 44 43M81 44Q100 34 107 49','paper',2);
    const bosluk=(x,y,ic)=>g(x,y,g(-x,-y,ic),1-.29*a,1-.17*a);
    s+=bosluk(51,82,yol('M23 83Q32 77 54 80C61 97 66 119 80 132C55 123 29 106 23 83Z',ven,'basic',2)
      +iz('M28 85L40 99L39 88M52 85L55 108L45 91','basic',1.3))
      +bosluk(87,77,yol('M70 77Q86 72 104 74Q112 105 92 132Q76 112 70 77Z','crit-soft','crit',2)
        +iz('M74 80L83 103L85 84M99 79L96 107L91 86','crit',1.4))
      +iz(a>.45?'M24 77Q40 72 53 77M72 72Q87 67 104 71':'M24 77L35 87M53 77L44 87M72 72L82 84M104 71L93 83','paper',3)
      +iz('M62 76Q66 106 86 135M12 57Q7 89 29 104','crit-soft',1.6);
    return s;
  }
  function ibre(S,x,y,r,u,vurgu) {
    const nokta=(a,b)=>[x-r*b*Math.cos(a*Math.PI),y-r*b*Math.sin(a*Math.PI)];
    return S.cizgi(seri(54,v=>nokta(v,1)),{w:13,renk:'line'})
      +S.cizgi(seri(54,v=>nokta(u*v,1)),{w:13,renk:vurgu})
      +dizi(11,i=>iz(d([nokta(i/10,.8),nokta(i/10,.89)]),'muted',1.3))
      +yol(d([nokta(u-.5,.075),nokta(u,.95),nokta(u+.5,.075)])+'Z','ink','ink')
      +oval(x,y,8,8,'ink')+oval(x,y,3,3,'paper');
  }
  VIZ.rs06b_enerji = el => sahne(el,'Valores descritos respecto a la tasa metabólica normal',sec('Fase','Ingreso','Cicatrización completa'),(S,t,k)=>{
    const v=k?150:180,r=k?'clin':'crit';
    let doku=g(4,1,kalp(t,.8),1.03)
      +kilavuz([ [103,95],[160,67],[183,67] ])
      +yazi(192,56,'Miocardio','ink','start')
      +etiket(192,78,'Consumo de O₂ ↑','crit','start')
      +dizi(3,i=>kasLifi(9,169+i*17,287-i*9,.02*atim(t)))
      +dizi(5,i=>akim(S,[ [177+i*24,168],[187+i*24,118] ],t,2,.25,'warn',3.6))
      +etiket(232,110,'Proteólisis','warn');
    let grafik=ibre(S,154,123,94,v/200,r)
      +iz('M154 17V48','ink',2.6)+etiket(154,12,'Normal 100%','ink')
      +yazi(154,149,'&gt;%'+v,r,'middle',740,18);
    [180,150].forEach((n,i)=>{
      const y=178+34*i,c=i===k?r:'muted',x=110+n*.94;
      grafik+=etiket(101,y+5,i?'Cicatrización completa':'Ingreso',c,'end')
        +iz(`M110 ${y}H${x}`,i===k?ton(c,45):'chip',14)
        +iz(`M204 ${y-10}v20`,'ink',1.6)
        +S.ok([ [x-10,y],[x+17,y] ],{renk:c,w:2.4});
    });
    return ikili(S,['Hipermetabolismo',doku,'SCTQ superior al 40%','warn'],
      ['Tasa metabólica en reposo',grafik,k?'Puede superar el 150% al cicatrizar':'Puede superar el 180% al ingreso',r]);
  },[
    'Al ingreso, la tasa metabólica puede superar el 180% de lo normal; el indicador representa un valor posible. [[K8 C2 s. 1201]]',
    'Se han descrito tasas superiores al 150% de lo normal incluso cuando la herida ha cicatrizado por completo. [[K8 C2 s. 1201]]'
  ]);

  VIZ.rs06b_hava = el => SEKIL.cizim(el, {
    baslik:'Contractura cervical y mascarilla laríngea',
    giris:'Examine el efecto de la flexión fija de la figura 87.3 sobre el espacio de trabajo entre la boca y el tórax. [[K8 C2 s. 1202]]',
    gorunumler:[{ad:'Lateral',resim:'../img/resus/06b-lma.webp',en:1024,boy:683,kirp:[126,80,780,603],noktalar:[
      pin(351,452,'Apertura bucal','La microstomía puede impedir el avance de la ML hacia la orofaringe. [[K8 C2 s. 1202]]'),
      pin(544,445,'Contractura cervical','La cicatriz puede limitar la extensión del cuello y el avance de la mandíbula. [[K8 C2 s. 1202]]'),
      pin(278,519,'Tubo de la ML','La ML puede usarse como rescate o como ayuda para la intubación con fibroscopio. [[K8 C2 s. 1202]]'),
      pin(314,596,'Pared torácica','Con el cuello fijo en flexión, el dispositivo puede apoyarse en la pared torácica y dificultar su colocación. [[K8 C2 s. 1202]]')
    ]}]
  });

  // Maske, yastıkçığı ve bağlantı dirseği. Fiberoskobun kontrol gövdesi ve bükülen ucu.
  function maske() {
    const cevre='M12 89C7 68 34 24 57 15Q81 4 99 27C116 49 143 86 119 108C99 127 23 123 12 89Z';
    return yol(cevre,cam,celik,3)
      +iz('M17 89C10 71 45 19 65 19Q84 14 100 41L121 80Q133 109 76 112T17 89Z','paper',8)
      +yol('M22 84L50 44Q66 27 85 42L112 82Q119 101 68 102T22 84Z',ton('basic',21),celik,1.5)
      +iz('M33 83Q55 56 61 51M78 54L97 95','paper',3)
      +oval(68,68,26,23,cam,celik,2)
      +yol('M52 68V38Q52 19 70 19H104V46H79V68Q69 82 52 68Z',cam,celik,2)
      +iz('M58 65V39Q58 27 69 26H98','paper',4)
      +yol('M93 16H121V49H93Z',ton('clin',30),'clin',1.8)
      +dizi(4,i=>iz(`M${97+i*6} 18v29`,'clin',1.2))
      +oval(121,32.5,5,16.5,'clin-soft','clin')+oval(121,32.5,2.6,12,'muted')
      +yol('M20 97L9 107L13 114L29 107Z',yag,'warn');
  }
  function endoskop() {
    const hortum='M37 89C4 154 166 143 120 85Q106 68 89 86L78 100';
    return iz(hortum,'ink',8)+iz(hortum,celik,5)+iz(hortum,cam,1.4)
      +yol('M29 25H57Q64 43 54 68L43 91L31 88L23 55Z',celik,'ink',1.7)
      +yol('M28 25L26 53L34 80L39 81L39 32Z',cam)
      +yol('M26 28L31 10L54 11L56 31Z',cam,celik)
      +yol('M26 9H60V17H26Z','muted','ink')
      +oval(43,9,17,4,'ink',celik)+oval(43,9,11,2,'basic')
      +oval(47,44,12,12,'muted','ink')+oval(47,44,8,8,cam,celik)
      +iz('M48 43L62 31H70','ink',4)
      +yol('M27 61L12 49L7 55L30 78Z',celik,'ink')
      +iz('M6 54l6 -7','clin',6)+iz('M32 90l10 2','accent',4)
      +dizi(4,i=>iz(`M${87+i*3} ${84-i*2}l4 6`,'line',1))
      +oval(78,100,6,5,'ink',celik)+oval(77,100,2.6,2.4,'clin-soft');
  }
  function kararAgaci(S,k) {
    const dugum=(x,y,dx,dy,ad,on)=>{
      const r=on?'clin':'muted';
      return yol(`M${x-dx} ${y}l${dx} -${dy} ${dx} ${dy} -${dx} ${dy}Z`,on?'clin-soft':'paper',r,on?2.4:1.2)
        +S.t(x,y-4,ad,{a:'middle',c:'b',renk:on?'ink':r,lh:18});
    };
    const dal=(sol,y,y2,on,ad)=>{
      const x=sol?35:325,r=on?'clin':'muted';
      return S.ok([ [sol?82:278,y],[x,y],[x,y2] ],{renk:r,kesik:!on,w:on?2.8:1.3})
        +etiket(x,y-10,ad,r)+(on?oval(x,(y+y2)/2,4.5,4.5,r,'paper'):'');
    };
    const son=(x,y,ad,on)=>S.kutu(x,y,164,53,{r:9,renk:on?'clin':'line',dolgu:on?'clin-soft':'paper',w:on?2:1.2})
      +S.t(x+82,y+22,ad,{a:'middle',lh:18,c:on?'b':'',renk:on?'ink':'muted'});
    return dugum(180,45,98,42,['¿Será difícil','ventilar con mascarilla?'],true)
      +dal(true,45,98,!k,'No')+dal(false,45,98,k,'Sí')
      +son(5,100,['Confirmar','la ventilación'],!k)+son(191,100,['Conservar','la respiración espontánea'],k)
      +S.ok([ [273,153],[273,166],[180,166],[180,181] ],{renk:k?'clin':'muted',kesik:!k})
      +dugum(180,224,98,41,['¿Colabora','el paciente?'],k)
      +dal(true,224,279,k===1,'Sí')+dal(false,224,279,k===2,'No')
      +son(5,281,['Considerar','la vía fibroscópica'],k===1)
      +son(191,281,['Inhalación','o ketamina'],k===2);
  }
  VIZ.rs06b_karar = el => SEKIL.sahne(el,{
    baslik:'Opciones cuando la ventilación con mascarilla es dudosa',vb:[640,372],vbDar:[360,552],
    secenek:sec('Valoración inicial','Ventilación eficaz','Hay dudas','Sin colaboración'),
    ciz:(S,t,p)=>{
      const k=+p.kip, dar=S.dar;
      const cihaz=(a,x,y,res,metin)=>{
        const secili=a===!!k;
        return g(x,y,soluk(secili?1:.65,res)+yazi(68,151,metin,secili?'clin':'muted')
          +(secili?iz('M11 161H125','clin',3):''));
      };
      let s=cihaz(false,dar?16:18,9,maske(),'Mascarilla')+cihaz(true,dar?209:114,dar?9:186,endoskop(),'Fibroscopio');
      if(!dar) s+=iz('M271 18V353','line',1)+etiket(206,84,'Almohadilla')
        +kilavuz([ [133,106],[167,91],[205,91] ])
        +etiket(63,277,'Punta flexible')+kilavuz([ [192,286],[142,295],[64,295] ]);
      return s+g(dar?0:277,dar?203:16,kararAgaci(S,k));
    },
    metin:p=>[
      'Siga la rama que indica cómo confirmar que la ventilación con mascarilla es suficiente antes de administrar el fármaco que provoca apnea. [[K8 C2 s. 1202]]',
      'Si hay dudas sobre la ventilación con mascarilla, también se puede comprobar si es suficiente antes de la apnea. [[K8 C2 s. 1202]] Si persisten las dudas sobre la permeabilidad de la vía aérea, la movilidad o la ventilación con mascarilla, se considera la intubación con fibroscopio conservando la respiración espontánea. [[K8 C2 s. 1202]]',
      'Si no hay colaboración, se puede facilitar el avance del fibroscopio mediante inducción inhalatoria o ketamina, manteniendo la respiración espontánea. [[K8 C2 s. 1203]]'
    ][+p.kip]
  });

  function trakea(S,t,k) {
    const r=k===2?30:64,a=k?25:64;
    let s='';
    for(const yon of [-1,1]) {
      const duvar=yol(`M86 14H62C60 46 ${r} 51 ${r} 85V150Q${r} 186 61 214H86Z`,k===2?et:deri,koyu)
        +dizi(8,i=>g(0,19+24*i,
          yol('M66 0Q72 -4 86 0Q92 7 86 14Q73 18 66 14Z',cam,celik,1.3)
          +iz('M71 3Q77 1 85 4','paper',2)))
        +iz(`M60 14C58 49 ${r-1} 52 ${r-1} 86V150Q${r-1} 185 60 214`,'crit',3.3)
        +dizi(5,i=>oval(r+5,76+18*i,2.6,6,koyu))
        +yol(`M17 68Q${a} ${k?68:45} ${a} 89V140Q${a} ${k?158:177} 17 159Z`,ton('clin',27),'clin',2)
        +iz(k?'M19 76l4 23 -4 21 3 26':'M25 71Q55 64 56 89V119','paper',3);
      s+=g(154,0,duvar,yon,1);
      if(k===1) s+=S.ok([ [154+yon*37,205],[154+yon*44,163],[154+yon*44,24] ],{renk:'accent',w:1.8})
        +akim(S,[ [154+yon*37,204],[154+yon*44,159],[154+yon*44,28] ],t,6,.44,'accent',4);
      if(k===2) s+=akim(S,[ [154+yon*35,201],[154+yon*27,154],[154+yon*27,82] ],t,2,.12,'accent',1.7);
    }
    s+=yol('M137 5H171V202L137 181Z',cam,'basic',2)
      +yol('M143 6H165V197L143 183Z','paper','basic',1)
      +oval(168,175,2.6,7,'paper','basic',1)
      +iz('M140 69V28Q133 5 99 6H55','clin',2)
      +oval(46,6,14,5,k?'clin-soft':'clin','clin')+iz('M32 6H24','muted',5)
      +dizi(6,i=>iz(`M166 ${18+i*7}h5`,'basic',1.5));
    const adres=k===2?'Edema':'Tráquea';
    s+=etiket(4,68,adres,'ink','start')+kilavuz([ [k===2?112:82,81],[49,81],[36,73] ])
      +etiket(301,105,'Balón','ink','end')+kilavuz([ [154+a-4,125],[252,125],[277,111] ])
      +etiket(4,213,'Tubo','basic','start')+kilavuz([ [138,178],[50,193],[31,202] ],'basic');
    return s+akim(S,[ [154,10],[154,186],[160,216] ],t,k?4:8,k?.23:.42,'basic',4);
  }
  function kafEnine(S,t,k) {
    const r=k===2?35:74,a=k?30:74;
    let s=oval(154,109,101,101,deri,koyu,2)
      +iz('M84 169A92 92 0 1 1 224 169',celik,15)
      +iz('M84 169A92 92 0 1 1 224 169',cam,12)
      +iz('M81 170Q154 207 227 170',koyu,4)
      +oval(154,109,83,83,k===2?et:'crit-soft',koyu)
      +dizi(18,i=>g(154,109,don(i*20,oval(0,-(r+5),6,2.2,koyu))))
      +oval(154,109,r,r,'paper','crit',2)
      +oval(154,109,a,a,ton('clin',33),'clin',2)
      +dizi(8,i=>g(154,109,don(i*45,iz(k?'M-4 -28L0 -23L3 -29':'M-16 -66Q0 -71 15 -66','clin',1.5))))
      +oval(154,109,24,24,cam,'basic',2)+oval(154,109,17,17,'paper','basic',1.7)
      +oval(174,109,2.5,2.5,'clin');
    if(k) s+=dizi(k===1?12:4,i=>g(154,109,don(i*(k===1?30:90),
      oval(0,k===1?-52:-32.5,k===1?5+2*Math.sin(t*5+i):1.5,k===1?5+2*Math.sin(t*5+i):1.5,'accent'))));
    return s+etiket(2,22,'Cartílago','muted','start')+kilavuz([ [89,45],[76,29],[40,29] ])
      +etiket(304,210,k?'Espacio':'Contacto','ink','end')
      +kilavuz([ [154+(k===1?37:k?23:53),109+(k===1?37:k?23:53)],[248,190],[279,190] ]);
  }
  VIZ.rs06b_kaf = el => sahne(el,'Fuga entre el balón y la pared de la vía aérea',sec('Balón y edema','Balón inflado','Desinflado','Edema marcado'),(S,t,k)=>
    ikili(S,['Tráquea · eje largo',trakea(S,t,k),['Ventilación por el tubo','Flujo alrededor del balón','Mucosa edematosa'][k],'basic'],
      ['Corte transversal a nivel del balón',kafEnine(S,t,k),['El balón contacta con la pared','Vía de fuga abierta','La fuga puede ser limitada'][k],k===2?'crit':'clin']),
    [
    'En el esquema, el balón se apoya en la pared; a medida que cambia el edema, hay que reevaluar la presión. [[K8 C2 s. 1203]]',
    'Cuando se desinfla el balón, el paso de suficiente aire alrededor del tubo es un indicio indirecto de permeabilidad glótica. [[K8 C2 s. 1204]]',
    'Si hay edema, la permeabilidad glótica puede valorarse directamente con laringoscopia o con un broncoscopio flexible. [[K8 C2 s. 1204]]'
  ]);

  function karaciger() {
    return yol('M3 50C-1 21 20 4 56 4Q94 2 143 19Q163 28 136 39Q103 52 88 63Q74 75 56 68C36 68 24 91 10 84Q1 81 3 50Z',ton('warn',38,'crit-soft'),koyu,2)
      +yol('M5 49Q11 84 40 65Q57 55 78 60Q97 60 119 47Q94 58 85 66Q77 73 57 68Q44 68 25 82Q1 96 5 49Z',et)
      +iz('M84 7C80 33 79 53 87 62M60 67Q63 57 75 56',koyu)
      +iz('M12 36Q20 13 54 11','warn-soft',4)
      +yol('M60 58Q57 66 49 68C40 72 42 83 53 79Q60 77 60 58Z',ton('ok',60,'warn-soft'),'ok',1.2)
      +boru('M110 70Q79 60 63 39L41 32',5,'basic')
      +iz('M63 38L59 24M55 36L26 46M74 51L97 36','basic',2)
      +boru('M118 61Q88 54 61 48L31 57',4,'crit')
      +iz('M56 49L43 43M79 52L97 44M70 50L63 57','crit',1.8);
  }
  function bobrek() {
    const piramit=g(0,0,yol('M-10 -7Q0 -14 10 -7L3 11Q0 15 -3 11Z',ton('crit',65,'warn'),koyu,1)
      +iz('M-5 -6L-1 9M0 -8V10M5 -6L1 9',et,1));
    return yol('M19 6C55 -11 81 25 78 65C75 104 48 125 22 116C7 110 4 93 13 82Q28 60 12 42Q-5 20 19 6Z',et,koyu,2)
      +iz('M12 24Q21 0 49 13M70 73Q64 99 48 105','crit-soft',3)
      +yol('M18 42C20 25 36 20 52 34Q74 60 48 89Q27 101 14 83Q26 60 18 42Z','warn-soft','warn')
      +[ [28,25,-18],[50,34,42],[58,59,86],[50,84,138],[26,98,192] ].map(([x,y,a])=>g(x,y,don(a,piramit))).join('')
      +boru('M32 59Q7 70 6 90L4 128',6,'warn','warn-soft')
      +yol('M20 69L30 49L27 38L38 45L43 42L38 55L47 60L37 65L41 75L31 72L26 83L25 72Z',yag,'warn')
      +iz('M-6 52Q25 48 37 30M21 51Q42 48 57 46M27 50Q45 62 48 75','crit',2.2)
      +iz('M-5 61Q21 65 28 77M14 60Q27 58 39 43','basic',2.2);
  }
  function dolasim(S,t,k) {
    const hiz=k?.5:.14;
    const ana=[ [171,42],[182,42],[182,210] ],kc=[ [182,151],[154,151],[113,161],[80,152] ],
      renal=[ [182,171],[205,171],[223,159],[243,159] ];
    let s=g(80,2,kalp(t,k?1:.45),.7)+g(9,108,karaciger(),.88)+g(229,116,bobrek(),.83)
      +boru('M99 66H68V104Q68 108 74 108L142 119V204',10,'basic')
      +boru('M105 169Q126 169 142 162',7,'basic')
      +boru('M242 167Q225 184 209 184H142',7,'basic')
      +boru(d(ana),12,'crit')+boru(d(kc),7,'crit')+boru(d(renal),7,'crit');
    for(const hat of [ana,kc,renal]) s+=akim(S,hat,t,k?8:3,hiz,'crit',3.5);
    s+=akim(S,[ [241,167],[211,184],[142,184],[142,119],[70,108],[68,66],[96,66] ],t,k?12:5,hiz*.65,'basic',3)
      +etiket(7,20,'Corazón','ink','start')+kilavuz([ [100,48],[58,26],[8,26] ])
      +etiket(302,90,'Riñón','ink','end')+kilavuz([ [275,125],[262,97],[295,97] ])
      +etiket(8,226,'Hígado','ink','start')+kilavuz([ [31,156],[19,206],[39,210] ])
      +etiket(212,42,'Aorta','crit','start')+kilavuz([ [182,65],[209,49],[238,49] ],'crit');
    return s;
  }
  function glomerul(S,t,k) {
    const yumak='M79 72C103 62 89 29 119 32C135 33 132 57 149 46S175 12 192 37S181 64 174 78S161 109 138 89S111 109 86 90L61 83';
    let s=yol('M77 57C99 -19 220 -13 221 74Q223 106 267 94L275 117Q228 129 205 107C159 158 76 126 77 82Z','warn-soft','warn',1.8)
      +yol('M87 62C101 1 197 0 206 61C215 116 122 141 87 84Z','paper','warn',1)
      +boru('M8 54Q45 51 79 72',13,'crit')
      +boru(yumak,9,'crit')+boru('M116 39C90 68 167 79 163 42M109 92Q135 54 158 70Q184 90 194 55',7,'crit')
      +boru('M76 86Q38 103 9 95',8,'crit')
      +akim(S,[ [9,54],[45,55],[81,72],[103,46],[120,36] ],t,k?8:3,k?.53:.15,'crit',3.5)
      +akim(S,[ [166,98],[196,91],[226,103],[271,106] ],t,k?8:2,k?.51:.12,'clin',3)
      +etiket(4,25,'Sangre','crit','start')+kilavuz([ [26,53],[31,33] ],'crit')
      +etiket(301,63,'Filtrado','clin','end')+kilavuz([ [249,105],[262,71],[288,71] ],'clin');
    ['Flujo hepático','Filtración'].forEach((ad,i)=>{
      const y=165+42*i;
      s+=etiket(6,y+5,ad,'ink','start')+iz(`M136 ${y}H297`,'line',12)
        +iz(`M136 ${y}h${k?145:43}`,i?'clin':'crit',12)
        +oval(k?281:179,y,6.5,6.5,i?'clin':'crit','paper',2);
    });
    return s;
  }
  VIZ.rs06b_pk = el => sahne(el,'Cambio de la perfusión de los órganos según la fase',sec('Circulación','Aguda','Hiperdinámica'),(S,t,k)=>
    ikili(S,[k?'Posreanimación':'Fase aguda · 0–48 h',dolasim(S,t,k),k?'Aumenta el GC':'Disminuye el GC',k?'clin':'crit'],
      ['Glomérulo · ampliación',glomerul(S,t,k),k?'El aclaramiento dependiente del flujo puede aumentar':'La eliminación puede disminuir',k?'clin':'crit']),
    [
    'En el esquema, el flujo de los órganos disminuye junto con el gasto cardiaco y puede reducirse el aclaramiento de propofol y fentanilo. [[K8 C2 s. 1204]]',
    'Tras la reanimación, cuando aumentan el flujo hepático y la filtración glomerular, algunos fármacos se eliminan más rápido. [[K8 C2 s. 1204]]'
  ]);

  const ilac=(x,y,k=1)=>g(x,y,
    yol('M-8 -2L-4 -8L4 -8L8 -2L5 6L-3 8L-8 4Z','accent','paper',1.5)
    +oval(-2,-3,3,1.8,'accent-soft'),k);
  function protein(k) {
    const r=k?'clin':'basic';
    let s=yol(k?'M-37 13C-52 -14 -31 -43 -11 -34C7 -51 43 -34 38 -16Q35 -10 22 -12C5 -20 -1 -4 9 6Q16 13 32 9C51 18 30 41 6 34C-16 45 -39 32 -37 13Z':
      'M-34 13C-57 1 -36 -43 -11 -31C8 -47 37 -33 36 -12L23 -9C0 -21 -1 10 21 10L35 7C48 29 22 42 7 33C-5 42 -37 37 -34 13Z',ton(r,28),r,1.7)
      +yol('M-35 11C-45 -12 -20 -39 -13 -21C-11 -12 -33 -12 -21 -1S-6 24 -18 26Q-31 27 -35 11Z',ton(r,50),r,1.3)
      +yol('M-7 -18Q9 -38 28 -24Q35 -12 21 -13Q6 -17 3 -5Q1 18 29 15Q34 24 21 28C-8 33 -17 2 -7 -18Z',ton(r,44),r,1.4)
      +iz('M-27 11C-38 -15 -19 -12 -19 -24M-2 -11Q9 -24 21 -20M-3 9Q3 23 21 22','paper',2);
    if(k) s+=dizi(3,i=>g(-32+i*22,-27,don(-33+i*25,iz('M0 0V-15L-7 -23M0 -15L7 -23',r,2)
      +oval(-7,-23,4,4,'clin-soft',r)+oval(7,-23,4,4,'clin-soft',r))));
    return s+ilac(19,0);
  }
  VIZ.rs06b_bag = el => sahne(el,'Proteínas plasmáticas y fármacos catiónicos',sec('Proteína','Albúmina','AAG'),(S,t,k)=>{
    const r=k?'clin':'basic', n=k?5:2, p=protein(k);
    let kan=g(0,30,damar(),1,1.48)
      +dizi(4,i=>alyuvar(35+i*76,174-6*(i%2),1.1,15-i*13))
      +dizi(n,i=>g(34+240*i/(n-1),103+6*Math.cos(i*4),p,.59))
      +dizi(8-n,i=>ilac(14+280*((t*.12+i/(8-n))%1),140+7*Math.sin(t+i),.84))
      +etiket(14,16,'Fármaco unido',r,'start')+kilavuz([ [45,102],[76,45],[76,22] ],r)
      +etiket(296,225,'Fármaco libre','accent','end')
      +ilac(190,220,.85);
    const zoom=oval(139,111,102,102,ton(r,5),r,1.5)
      +g(132,117,p,1.85)
      +kilavuz([ [167,116],[221,77],[288,77] ],'accent')
      +etiket(290,68,'Fármaco','accent','end')
      +kilavuz([ [108,148],[56,202],[11,202] ],r)
      +etiket(8,221,k?'AAG':'Albúmina',r,'start')
      +ilac(267+10*Math.cos(t*2),145+17*Math.sin(t),1.8)
      +etiket(264,194,'Libre','accent');
    return ikili(S,[k?'Aumenta la AAG':'Baja la albúmina',kan,k?'Baja la fracción libre':'Menos sitios de unión',r],
      ['Bolsillo de unión · ampliación',zoom,k?'Fármacos catiónicos':'Fármacos ácidos y neutros',r]);
  },[
    'La albúmina fija sobre todo fármacos ácidos y neutros; tras la quemadura, su nivel desciende. [[K8 C2 s. 1204]]',
    'El aumento de la AAG reduce la fracción libre de algunos opioides y relajantes musculares; las partículas son una representación cualitativa. [[K8 C2 s. 1204]]'
  ]);

  // Afferent uçlar dermis boyunca dallanır. Uyarılar merkezi yöne ilerler.
  function sinirler(S,t,cevre,hiz,kasima=false) {
    let s='';
    for(let i=0;i<3;i++){
      const x=75+i*79,y=i===1&&!kasima?92:68,on=cevre||i===1,r=on?'crit':'muted';
      const lif=[ [x,y],[x-4,112],[x+5,145],[154,171],[154,218] ];
      s+=iz(d(lif),'paper',6)+iz(d(lif),r,3)
        +g(x,y,iz('M-3 38Q-9 16 -24 12L-30 4M-19 13L-18 2M-4 40Q7 22 21 13L27 2M19 15L28 14M0 17L8 5',r,2.3)
        +dizi(3,j=>oval(j*27-27,4,3.5,3.5,r,'paper',1)));
      if(on) s+=akim(S,lif,t,cevre?7:4,hiz,'crit',4);
    }
    return s;
  }
  function eksen(f,maxX,maxY,xt,yt,en=300) {
    const x=v=>43+v/maxX*(en-43), y=v=>188-v/maxY*158;
    let s=etiket(6,14,f,'ink','start');
    for(const v of xt) s+=iz(`M${x(v)} 30V188`,'line',1)+etiket(x(v),207,tr(v));
    for(const v of yt) s+=iz(`M43 ${y(v)}H${en}`,'line',1)+etiket(35,y(v)+5,tr(v),'muted','end');
    return {x,y,s:s+iz(`M43 30V188H${en}`,'ink',1.5)};
  }
  VIZ.rs06b_opioid = el => sahne(el,'Patrones de dolor',sec('Estímulo','Continuo','Dolor irruptivo','Cura'),(S,t,k)=>{
    const u=t/7%1;
    const taban=v=>143+3*Math.cos(v*17);
    const ek=v=>k===2?93*Math.exp(-Math.pow((v-.56)/.205,8))*(.93+.07*Math.cos(65*v)):
      k===1?99*Math.exp(-Math.pow((v-.41)/.05,2))+70*Math.exp(-Math.pow((v-.8)/.04,2)):0;
    const X=v=>20+275*v, Y=v=>taban(v)-ek(v);
    const hat=seri(150,v=>[X(v),Y(v)]),alt=seri(100,v=>[X(v),taban(v)]);
    let grafik=etiket(10,14,'Intensidad del dolor','ink','start')
      +dizi(4,i=>iz(`M18 ${41+i*36}H296`,'line',1))
      +yol(d([ [20,187],...alt,[295,187] ])+'Z','basic-soft')
      +yol(d([...hat,...alt.slice().reverse()])+'Z','crit-soft')
      +S.cizgi(alt,{renk:'basic',kesik:true,w:2.4})
      +S.cizgi(hat,{renk:k?'crit':'basic',w:3})
      +S.ok([ [16,188],[16,24] ])+S.ok([ [16,188],[304,188] ])
      +S.cizgi([ [X(u),Y(u)],[X(u),187] ],{kesik:true,renk:'accent',w:1.4})
      +oval(X(u),Y(u),6,6,'accent','paper',2)
      +S.kutu(107,153,92,24,{dolgu:'basic-soft',renk:'none'})+etiket(153,170,'Dolor de fondo','basic')+etiket(298,212,'Tiempo','ink','end');
    if(!k) grafik+=kilavuz([ [137,138],[159,86],[209,86] ],'basic')+yazi(171,76,'Dolor continuo','basic');
    if(k===2) grafik+=iz('M118 36V27H230V36','crit',2)+etiket(174,19,'Cura','crit');
    let saha=cilt('herida')+sinirler(S,t,false,.36)
      +soluk(.12+.55*ek(u)/100,oval(154,75,66,33,'crit'));
    if(k===2) saha+=g(79,4+22*ek(u)/100,don(-2,gazliBez()));
    else saha+=kilavuz([ [151,63],[151,28] ])+etiket(151,20,'Lecho de la herida','ink');
    if(k===1) saha+=dizi(2,j=>g(113+j*70,78,yol('M-5 1L4 -14L3 -4H11L-3 13L0 1Z','accent','paper',1)));
    return ikili(S,[ ['Estímulo continuo','Dolor irruptivo','Cambio de apósito'][k],saha,'Aferencia cutánea','crit'],
      ['Evolución del dolor en el tiempo',grafik,['Analgesia prolongada','Episodios añadidos al dolor de fondo','Analgesia rápida y de acción corta'][k],k?'crit':'basic']);
  },[
    'En el esquema cualitativo, siga el dolor de fondo al que se dirigen los fármacos de acción prolongada en el dolor continuo. [[K8 C2 s. 1205]]',
    'Sobre el dolor de fondo pueden superponerse episodios irruptivos intermitentes; la altura de la línea y los intervalos son un ejemplo. [[K8 C2 s. 1210]]',
    'En el dolor que aumenta con la cura pueden considerarse analgésicos rápidos y de acción corta; el esquema no es una curva de dosis. [[K8 C2 s. 1205]]'
  ]);

  // Hücre zarının çift tabakası ve kontraktil lifler.
  function zar(y) {
    const baslar=dizi(30,i=>g(8+i*10,0,
      iz('M-2 0V9M2 0L3 9',celik,1)+oval(0,0,4.3,3.8,cam,'basic',1)));
    return g(0,y,yol('M4 3H304V110H4Z',ton('crit',12),koyu,1)
      +yol('M4 0H304V18H4Z','basic-soft')+baslar+g(0,18,baslar,1,-1));
  }
  function beta(aktif) {
    const r=aktif?'clin':'muted';
    return yol('M-15 -22Q0 -8 15 -22L12 14Q9 29 1 27Q-13 28 -13 9Z',ton(r,32),r,1.7)
      +dizi(4,i=>g(-10+i*6,0,iz('M0 -8Q-4 2 0 8T1 20',r,3.8)+iz('M-1 -6Q-4 3 0 7','paper',1)))
      +iz('M-15 -22Q0 -7 15 -22',r,3)+oval(0,30,7,4.5,ton(r,50),r,1);
  }
  function basinc(S,t,k) {
    const ekran='var(--screen)',kalem='var(--rs06b-iz)';
    const egri=u=>{
      const b=u*4%1;
      const darbe=Math.exp(-Math.pow((b-.17)/(b<.17?.08:.34),2))
        -.14*Math.exp(-Math.pow((b-.42)/.036,2))+.15*Math.exp(-Math.pow((b-.5)/.1,2));
      const dusus=k?Math.min(1,Math.max(0,(u-.25)*3)):0;
      return 64+15*dusus-(40-16*dusus)*darbe;
    };
    const u=t/4%1;
    const izler=seri(280,v=>[16+276*v,egri(v)]);
    return S.kutu(0,0,308,101,{r:12,dolgu:'var(--rs06b-metal)',renk:'muted'})
      +S.kutu(6,6,296,89,{r:8,dolgu:ekran,renk:ekran})
      +dizi(13,i=>iz(`M${16+i*23} 19V85`,'var(--screen-line)',1))
      +dizi(4,i=>iz(`M13 ${24+i*18}H295`,'var(--screen-line)',1))
      +iz(d(izler),kalem,2.1)
      +oval(16+276*u,egri(u),4,4,kalem,ekran)
      +S.cizgi([ [85,10],[85,86] ],{renk:'var(--screen-ink)',kesik:true,w:1.3})
      +yazi(93,20,'Bolo','var(--screen-ink)','start',600,14);
  }
  VIZ.rs06b_ketamin = el => sahne(el,'Ketamina y respuesta de los receptores beta',sec('Respuesta de los receptores','Conservada','Desensibilizada'),(S,t,k)=>{
    const s=atim(t)*(k?.034:.145);
    let hucre=zar(91)+dizi(3,i=>kasLifi(8,151+i*17,292,s))
      +etiket(154,14,'Catecolaminas','clin');
    for(let i=0;i<5;i++) {
      const x=34+i*60;
      hucre+=akim(S,[ [x+6,25],[x-7,49],[x,71] ],t,3,.52,'clin',4.3);
      if(!k||i===2) {
        hucre+=g(x,91,beta(!k));
        if(!k) hucre+=akim(S,[ [x,125],[x,147] ],t,2,.6,'basic',3.4);
      }
    }
    if(k) hucre+=etiket(154,144,'Menor respuesta β','crit');
    hucre+=etiket(154,221,'Fibras miocárdicas','ink');
    let kalpVeIz=g(14,-1,kalp(t,k?.23:1),.78)
      +kilavuz([ [90,87],[156,55],[190,55] ],'crit')
      +etiket(193,42,'Ventrículo izquierdo','ink','start')
      +etiket(292,109,'Presión arterial','muted','end')
      +g(0,125,basinc(S,t,k));
    return ikili(S,['Miocardio · receptores β',hucre,k?'Disminuyen el número de receptores y la respuesta':'Respuesta adrenérgica conservada',k?'crit':'clin'],
      ['Bolo de ketamina',kalpVeIz,k?'La presión puede bajar':'La circulación puede conservarse',k?'crit':'clin']);
  },[
    'En el esquema se conserva el efecto de las catecolaminas y la ketamina puede asociarse a estabilidad circulatoria. [[K8 C2 s. 1206]]',
    'La estimulación continua puede reducir el número y la respuesta de los receptores β, y con el bolo puede aparecer hipotensión. [[K8 C2 s. 1206]]'
  ]);

  function sinirUcu() {
    return yol('M48 3V22C45 39 7 37 6 66Q1 93 59 86Q112 92 119 71C127 42 77 40 76 22V3',cam,'basic',2)
      +iz('M53 6V28Q46 37 32 43M69 5V27Q71 37 95 45','paper',3.5)
      +yol('M37 50C22 49 16 68 34 66S53 50 37 50Z',yag,'warn')
      +iz('M25 59Q34 49 31 60T39 55','warn',1.3)
      +[ [22,75],[48,70],[63,49],[80,63],[101,69],[67,78] ].map(([x,y])=>
        oval(x,y,7,7,'paper','basic')+oval(x-2,y,2,2,'clin')+oval(x+2,y+2,1.7,1.7,'clin')+oval(x+1,y-3,1.5,1.5,'clin')).join('')
      +iz('M11 78Q27 89 48 85T85 85Q106 85 114 78','basic',2.3);
  }
  function kanal(renkKanal,acik,blok,uzaklik=0) {
    const kiris=yol('M-14 -13Q-7 -19 -4 -7L-2 15Q-1 24 -9 26L-12 14Z',ton(renkKanal,34),renkKanal,1.6)
      +iz('M-11 -9L-7 16','paper',2.2);
    const off=acik?2:-1;
    let s=g(-off,0,kiris)+g(off,0,kiris,-1,1);
    if(blok) s+=g(0,-uzaklik,yol('M-14 -19L-5 -24L7 -24L15 -17L10 -8L4 -10L1 0L-5 -11L-13 -9Z','clin','paper',1.7)
      +iz('M-9 -18L-3 -21H5L10 -17','clin-soft',1.3));
    if(acik) s+=oval(-13,-14,4,4,'clin','paper')+oval(12,-14,4,4,'clin','paper');
    return s;
  }
  const potasyum = (x,y) => oval(x,y,5,5,'crit','paper',1)+iz(`M${x-2.5} ${y}h5M${x} ${y-2.5}v5`,'paper',1.4);
  function kavsak(S,t,k) {
    let s=zar(121)+g(0,0,sinirUcu())+dizi(3,i=>kasLifi(8,169+18*i,292))
      +dizi(3,i=>g(41+i*38,141,iz('M-5 0V12Q0 23 5 12V0','basic',2)));
    for(let i=0;i<(k?8:3);i++){
      const x=23+i*37;
      const yaklasma=i===4 ? Math.max(0,Math.cos(t*2))*10 : 0;
      s+=g(x,121,kanal(i<3?'basic':'accent',k===1,k>=2&&i%2===0,yaklasma));
      if(k===1) s+=dizi(2,j=>potasyum(x,161-((t*.49+j*.5)%1)*68));
      if(i<3 && k!==1) s+=akim(S,[ [x,86],[x,k&&i!==1?96:110] ],t,2,.44,'clin',2.7);
    }
    if(k) s+=iz('M126 86V78H298V86','accent',2)
      +yazi(211,68,'Extrajuncional','accent');
    else s+=kilavuz([ [82,42],[143,24],[169,24] ],'basic')+yazi(176,29,'Terminal nervioso','basic','start')
      +kilavuz([ [96,119],[146,88],[178,88] ])+etiket(183,93,'Receptor','ink','start');
    return s;
  }
  function kanalBuyut(S,t,k) {
    const filtre=k===1,blok=k>=2,r=k?'accent':'basic';
    let s=oval(154,113,111,111,ton(r,5),r,1.6)
      +yol('M49 90Q154 77 259 90V144Q154 133 49 144Z',cam,celik,1.4)
      +dizi(12,i=>{
        const x=55+i*18, y=86+6*Math.pow((x-154)/100,2);
        return iz(`M${x} ${y}v21M${x} ${y+30}v20`,celik,3.2)
          +oval(x,y,7,5,'basic-soft','basic')+oval(x,y+50,7,5,'basic-soft','basic');
      })
      +g(154,92,kanal(r,filtre,blok,blok?7*Math.max(0,Math.cos(t*2)):0),2.65);
    if(filtre) s+=dizi(5,i=>potasyum(154,199-173*((t*.29+i/5)%1)))
      +S.ok([ [218,173],[218,56] ],{renk:'crit',w:2.4})
      +yazi(248,54,'K⁺','crit');
    if(!k) s+=dizi(5,i=>oval(132+i*12,38+8*Math.cos(i),5,5,'clin','paper'));
    if(blok) s+=kilavuz([ [163,46-18.55*Math.max(0,Math.cos(t*2))],[230,23],[296,23] ],'clin')+etiket(302,16,'Bloqueante','clin','end');
    if(k===3) s+=yazi(154,187,'Día 463','ink','middle',720,18);
    else s+=etiket(filtre?208:154,185,filtre?'Salida de K⁺':'Dentro del músculo','ink');
    return s;
  }
  VIZ.rs06b_nmb = el => sahne(el,'Membrana muscular y receptores extrajuncionales',sec('Situación','Unión','Succinilcolina','No despolarizante','Día 463'),(S,t,k)=>
    ikili(S,[k?'Membrana muscular tras la quemadura':'Placa motora terminal',kavsak(S,t,k),['Concentrados en la unión','Despolarización generalizada','Receptores no ocupados','Bloqueo no despolarizante'][k],k?'accent':'basic'],
      [ ['Receptor de la unión','Canal abierto','Unión del bloqueante','Observación tardía'][k],kanalBuyut(S,t,k),
        ['Receptor de acetilcolina','Riesgo de hiperpotasemia','El bloqueo puede debilitarse','Resistencia descrita en un niño'][k],k?'crit':'basic']),
    [
    'Localice primero los receptores situados frente al terminal nervioso y compárelos después con el resto de la membrana tras la quemadura. [[K8 C2 s. 1207]]',
    'Con la despolarización generalizada, el potasio sale del músculo y surge el riesgo de hiperpotasemia. [[K8 C2 s. 1207]]',
    'El aumento de receptores contribuye a la resistencia; los símbolos no indican el número real ni la proporción de unión. [[K8 C2 s. 1207]]',
    'El día 463 se observó en un niño resistencia a los relajantes musculares no despolarizantes; no significa que en esa fecha se haya demostrado una hiperpotasemia mortal con succinilcolina. [[K8 C2 s. 1207]]'
  ]);

  function tofMonitor(S) {
    const z='var(--screen)',v='var(--screen-ink)',c='var(--rs06b-sinyal)';
    return S.kutu(2,0,304,96,{dolgu:'var(--rs06b-metal)',renk:'muted',r:13})
      +S.kutu(10,7,240,81,{dolgu:z,renk:z,r:8})
      +dizi(12,i=>iz(`M${20+i*19} 16V81`,'var(--screen-line)',1))
      +dizi(4,i=>iz(`M17 ${27+i*15}H242`,'var(--screen-line)',1))
      +yazi(22,27,'Estímulo nervioso',v,'start',600,15)
      +yazi(235,27,'2 Hz',c,'end',650,15)
      +dizi(4,i=>g(24+i*54,0,iz('M0 73H18V40H23V73H54',c,2.5)))
      +oval(278,30,17,17,'muted','ink')+oval(278,30,13,13,'line','paper')
      +iz('M278 30L283 20','ink',3)
      +S.kutu(262,57,32,21,{r:6,dolgu:'chip',renk:'muted'})
      +oval(278,67,5.5,5.5,'clin','paper');
  }
  VIZ.rs06b_roku = el => {
    // Şekil 87.5'in azalan izleri. Ara değerler klinik ölçüm olarak sunulmaz.
    const izler = [
      [100,80,60,25,10,6,2,1,0,0,0,0,0,0,0,0,0],
      [91,91,87,82,72,60,43,33,24,16,10,8,7,5,4,3,3],
      [100,99,77,55,39,28,11,7,4,3,3,2,2,1,1,1,1]
    ];
    const oku = (i,x) => {
      const u=x/15, j=Math.min(15,Math.floor(u));
      return izler[i][j]+(izler[i][j+1]-izler[i][j])*(u-j);
    };
    return SEKIL.sahne(el,{
      vb:[640,340],vbDar:[360,560],baslik:'Figura 87.5 · Respuesta muscular residual',
      secenek:sec('Dosis de rocuronio','Control 0,9 mg/kg','Quemadura 0,9 mg/kg','Quemadura 1,5 mg/kg'),
      param:[{id:'sn',ad:'Punto de comparación',min:30,max:240,adim:30,deger:90,birim:'s'}],
      ciz:(S,t,p)=>{
        const k=+p.kip, sn=p.sn, r=['clin','crit','basic'];
        const {x,y,s}=eksen('Cociente TOF (%)',240,100,[0,60,120,180,240],[0,20,40,60,80,100],293);
        let grafik=s+etiket(169,224,'Tiempo (s)','ink')
          +S.cizgi([ [x(sn),26],[x(sn),188] ],{kesik:true,renk:'accent',w:1.6})
          +yazi(296,14,sn+' s','accent','end');
        for(const i of [0,1,2].filter(i=>i!==k).concat(k)){
          const hat=izler[i].map((v,j)=>[x(j*15),y(v)]);
          grafik+=S.cizgi(hat,{renk:r[i],w:i===k?3.6:1.7,kesik:i!==k})
            +oval(x(sn),y(oku(i,sn)),i===k?5.8:3.8,i===k?5.8:3.8,r[i],'paper',1.4);
        }
        const cihaz=tofMonitor(S)+etiket(154,119,sn+' s · respuesta residual','ink')
          +dizi(3,i=>{
            const yy=143+34*i,w=115*oku(i,sn)/100;
            return iz(`M7 ${yy}h16`,r[i],i===k?4:2)
              +yazi(30,yy+5,['Control · 0,9','Quemadura · 0,9','Quemadura · 1,5'][i],i===k?r[i]:'ink','start',i===k?740:500,15)
              +iz(`M173 ${yy}h115`,'chip',13)
              +(w?yol(`M173 ${yy-6}h${w}v12h-${w}Z`,r[i]):'')
              +iz(`M${173+w} ${yy-8}v16`,r[i],2.4);
          });
        return ikili(S,['Rocuronio · Figura 87.5',grafik,['Control · 0,9 mg/kg','Quemadura · 0,9 mg/kg','Quemadura · 1,5 mg/kg'][k],r[k]],
          ['Tren de cuatro',cihaz,'Inicio '+['≤60 s','&gt;120 s','&gt;90 s'][k],r[k]]);
      },
      metin:p=>['Control · 0,9 mg/kg: inicio ≤60 s.','Quemadura · 0,9 mg/kg: inicio &gt;120 s.','Quemadura · 1,5 mg/kg: inicio &gt;90 s.'][+p.kip]+
        ' [[K8 C2 s. 1208]] La curva seleccionada es continua y las curvas discontinuas muestran de forma aproximada la evolución de los demás grupos. [[K8 C2 s. 1208]]'
    });
  };

  VIZ.rs06b_kan = el => SEKIL.sahne(el,{
    vb:[640,340],vbDar:[360,560],baslik:'Pérdida de volumen sanguíneo por cada 1% de superficie corporal total escindida',
    param:[{id:'alan',ad:'Superficie escindida',min:0,max:1,adim:.1,deger:1,birim:'%'}],
    ciz:(S,t,p)=>{
      const a=p.alan, alt=3.5*a, ust=5*a;
      const {x,y,s}=eksen('Volemia perdida (%)',1,5,[0,.5,1],[0,3.5,5]);
      let grafik=s+etiket(167,224,'Escisión (% corporal)','ink')
        +yol(d([ [x(0),y(0)],[x(a),y(alt)],[x(a),y(ust)] ])+'Z','crit-soft')
        +S.cizgi([ [x(a),y(0)],[x(a),25] ],{kesik:true,renk:'accent',w:1.6});
      for(const [m,r] of [ [5,'crit'],[3.5,'basic'] ]) {
        grafik+=iz(d([ [x(0),y(0)],[x(1),y(m)] ]),r,2.8)
          +S.cizgi([ [x(0),y(a*m)],[x(a),y(a*m)] ],{renk:r,kesik:true,w:1})
          +oval(x(a),y(a*m),5.3,5.3,r,'paper',1.5);
      }
      let kesit=cilt();
      if(a>0){
        const w=152*a;
        kesit+=yol(`M78 31h${w}V98H78Z`,'paper')
          +iz(`M78 41V98h${w}V40`,'crit',2)
          +dizi(Math.ceil(a*9),i=>g(84+i*16,96,yol('M-4 0Q-4 -4 0 -10Q4 -4 4 0Q0 4 -4 0Z','crit')))
          +iz(`M78 23V16h${w}v7`,'accent',2);
      }
      return ikili(S,['Superficie escindida',kesit,tr(a)+'\x25'+' corporal','accent'],
        ['Estimación mín. y máx.',grafik,a?'Volemia perdida '+tr(alt)+'–'+tr(ust)+'\x25':'Pérdida estimada 0%','crit']);
    },
    metin:p=>{
      const f=x=>Number(x.toFixed(2)).toString().replace('.',',');
      return 'Con la estimación proporcional, en la escisión del '+f(p.alan)+'% de la superficie corporal total puede perderse hasta el '+f(3.5*p.alan)+'–'+f(5*p.alan)+'% del volumen sanguíneo total. [[K8 C2 s. 1208]] Esta estimación por sí sola no justifica una decisión de transfusión. [[K8 C2 s. 1208]]';
    }
  });

  // Yara yüzeyi üstten görünür. Kaldırılan dokunun sınırını aynı hat üzerinde ilerlet.
  function kesitIsareti(t,y) {
    const x=46+216*Math.min(1,t/3);
    return oval(x,y,8,8,'paper','ink',1.6)+oval(x,y,4.5,4.5,'accent');
  }
  function ustten(S,t,k) {
    const yatak='M44 73Q53 42 90 48C113 23 148 43 166 39C199 25 260 54 255 83Q283 121 254 141C252 177 206 196 165 184C130 199 101 170 78 173Q42 164 46 136C26 121 23 92 44 73Z';
    const koyuEskar=ton('warn',52,'muted');
    let s=yol('M6 25Q153 11 302 25V201Q153 219 6 201Z',deri,'warn')
      +dizi(13,i=>g(16+22*i,28+3*Math.sin(i),
        iz('M0 9L-2 2M1 159L4 151',koyu,1.3)+oval(0,10,2,1.2,koyu)+oval(1,160,2,1.2,koyu)))
      +iz(yatak,ton('crit',41),13)
      +yol(yatak,k===2?'basic-soft':et,koyu,2);
    if(k===2) {
      // Fasya boyunca uzanan lifler ve damar dalları.
      s+=dizi(8,i=>g(0,62+15*i,
        iz(`M${i===0||i===7?76:56} 0Q124 -10 232 1`,ton('basic',35),2)))
        +boru('M48 124Q99 98 141 120T249 138',4,'crit')
        +boru('M81 166Q118 143 158 148T227 152',3,'basic')
        +iz('M90 112Q101 83 145 68M124 112Q177 85 217 92M157 127Q199 125 226 110M195 93L217 72M123 77L132 53','crit',2)
        +iz('M163 150Q183 164 209 170M107 154L101 133M188 151L213 140','basic',2);
    } else {
      s+=dizi(5,j=>dizi(9,i=>g(63+i*22+4*Math.sin(j),68+22*j+6*Math.cos(i),
        oval(0,0,7,4,ton('crit',31))+oval(1,-1,2.4,2,'crit'))));
    }
    const id='rs06b-eskar';
    const u=k?Math.min(1,t/3):0,asama=k===1?Math.floor(4*u):0;
    const x=22+258*(k===1&&u<1?4*u-asama:u);
    if(u<1) {
      const parca=yol(yatak,koyuEskar,'warn',2)
        +yol('M49 91Q78 44 119 54Q142 80 178 56L209 75L245 81L233 110L196 123L178 103L113 143L91 106L48 112Z',ton('muted',65,'warn'))
        +iz('M89 48L111 84L98 101L109 127L84 144M110 83L141 86L174 65L173 40M139 86L164 111L188 104L222 129L252 119M164 112L157 158L187 181M157 157L127 169M222 128L213 156M209 60L194 90',ton('ink',68,'warn'),2)
        +dizi(4,j=>dizi(6,i=>g(70+i*30,72+24*j,don((i-j)*31,oval(0,0,8,2.6,ton('warn',65,'muted'))))));
      s+=`<defs><clipPath id="${id}"><rect x="${x}" y="19" width="280" height="191"/></clipPath></defs>`
        +`<g clip-path="url(#${id})">${soluk(1-asama*.2,parca)}</g>`;
      if(k) s+=iz(`M${x} 28V190`,'paper',4)+iz(`M${x} 28V190`,'accent',2)
        +S.ok([ [x-19,17],[x+19,17] ],{renk:'accent',w:2.5});
    }
    s+=S.cizgi([ [9,114],[299,114] ],{renk:'ink',kesik:true,w:1.5})
      +iz('M10 107v14M298 107v14','ink',3);
    if(!k) s+=kesitIsareti(t,114);
    return s;
  }
  function cikart(S,t,k) {
    const u=Math.min(1,t/3),kat=Math.min(3,Math.floor(4*u));
    const derinlik=k===1?12*(kat+1):k===2?144*u:0;
    let s=cilt('eskar',derinlik);
    if(!k) {
      s+=kilavuz([ [132,51],[160,17],[179,17] ])+etiket(185,21,'Escara','ink','start')
        +iz('M78 88H228','clin',2.5)
        +S.cizgi([ [78,93],[78,182],[230,182],[230,93] ],{kesik:true,renk:'basic',w:2.2})
        +kesitIsareti(t,40);
    } else if(k===1) {
      // Ayrılan ince tabakanın serbest ucu kıvrılarak yükseğe taşınır.
      const pay=u===1?1:u*4-kat, x=80+145*pay,y=40+derinlik-12;
      if(u<1){
        s+=yol(`M${x} ${y}H230v11H${x}Z`,ton('warn',55,'muted'),'warn')
          +yol(`M${x} ${y+11}q-12 -20 -44 -21q-26 -2 -34 -22l7 -7q8 14 26 16q36 2 45 23Z`,yag,'warn')
          +iz(`M${x-9} ${y}q-8 -10 -37 -15`,koyu,2.3);
      } else s+=dizi(6,i=>oval(90+i*25,87,3.6,3,'crit'));
      s+=dizi(3-kat,i=>iz(`M80 ${40+derinlik+12*(i+1)}H229`,deri,1.6));
    } else {
      const y=40+derinlik;
      s+=iz(`M79 ${y}H229`,'clin',3)+S.ok([ [154,Math.max(24,y-36)],[154,y-3] ],{renk:'clin',w:2.4});
      if(u>.55) s+=etiket(154,63,u<1?'Subcutáneo':'Fascia','ink');
    }
    return s;
  }
  VIZ.rs06b_cerrahi = el => sahne(el,'Profundidad de la escisión',sec('Abordaje','Escara','Tangencial','Fascial'),(S,t,k)=>
    ikili(S,[ ['Escara · vista desde arriba','Escisión tangencial','Escisión fascial'][k],ustten(S,t,k),
      ['Línea discontinua · nivel del corte','La escara se retira por capas','También se retira el tejido subcutáneo'][k]],
      [ ['Niveles de escisión','Capas finas','Escisión de espesor total'][k],cikart(S,t,k),
        ['Verde · lecho viable / Azul · fascia','Se conserva el tejido subcutáneo','Lecho de injerto más profundo'][k],'basic']),
    [
    'El esquema muestra arriba la escara y, debajo, la fascia que cubre el músculo. [[K8 C2 s. 1209]]',
    'La escisión tangencial se detiene en el lecho viable del injerto; el número de capas y los grosores son representativos. [[K8 C2 s. 1209]]',
    'En la escisión fascial se retira el tejido subcutáneo junto con la piel y la pérdida del contorno puede ser más evidente. [[K8 C2 s. 1209]]'
  ],3);

  function omurilik(S,t,k) {
    // Arka kök ve gangliondan arka boynuza giren afferent lifler.
    let s=yol('M209 52C153 24 106 73 117 133C121 175 156 205 200 197L209 174L218 197C271 204 301 166 302 126Q304 24 216 52Z',
      'warn-soft','warn',2.2)
      +yol('M210 56Q129 29 124 119C122 166 165 197 201 191L209 167L219 191Q289 188 295 126Q300 32 215 56Z',ton('warn',22),'warn',1)
      +iz('M212 53V119M209 164V135','warn',1.3)
      +yol('M202 116C178 111 166 72 144 68C139 86 167 105 165 122C161 134 131 132 147 160Q162 178 183 157C194 142 190 130 211 134C232 130 226 149 239 160C259 175 283 152 274 141C260 125 247 137 258 105L277 67C247 68 238 112 221 116Z',
        et,koyu,1.7)
      +oval(211,125,4,4,'paper','warn')
      +iz('M135 157Q111 161 97 134T67 111L18 111','warn',6)
      +iz('M135 157Q111 161 97 134T67 111L18 111','warn-soft',3)
      +boru('M10 95Q42 97 57 90Q88 77 106 69L145 70',10,'warn','warn-soft')
      +oval(76,82,20,12,yag,'warn',1.8)
      +dizi(4,i=>oval(65+i*7,83+4*Math.cos(i*2),4,3,'warn-soft','warn',1))
      +kilavuz([ [73,74],[54,47],[13,47] ])+etiket(8,39,'Raíz posterior','ink','start')
      +kilavuz([ [154,80],[167,27],[191,27] ])+etiket(197,31,'Asta posterior','ink','start');
    const aff=[ [10,95],[54,94],[105,70],[145,70],[161,85] ];
    s+=iz(d(aff),'crit',2)+akim(S,aff,t,k===1?9:4,.38,'crit',3.6);
    const r=k===1?25:13;
    s+=soluk(.25+.12*atim(t),oval(164,90,r,r,'crit'))
      +g(164,90,yol('M0 -8L9 -14L6 -3L16 1L7 5L3 15L-4 6L-13 8L-8 -3L-10 -10Z',ton('crit',56),'crit'))
      +oval(164,90,3.5,3.5,'paper')
      +iz('M172 95Q188 101 182 117T179 146','crit',2.3)
      +akim(S,[ [172,95],[185,106],[180,145] ],t,k===1?6:2,.48,'crit',3.4)
      +etiket(6,155,'Aδ y C','crit','start')+kilavuz([ [26,96],[15,126],[15,138] ],'crit')
      +etiket(210,221,'Corte medular','muted');
    return s;
  }
  VIZ.rs06b_agri = el => sahne(el,'Conducción de estímulos sensitivos desde la piel',sec('Situación','Herida','Sensibilización','Rascado'),(S,t,k)=>{
    let deriKesiti=cilt(k===2?'epitelio':'herida');
    if(k===2) {
      deriKesiti+=dizi(3,i=>g(115+i*36,41,yol('M-8 -5L-4 13L3 22L8 -5Z','paper','crit',2.2)))
        +S.ok([ [109,17],[192,32] ],{renk:'crit',w:3});
    } else {
      deriKesiti+=dizi(11,i=>oval(109+i*9,84+8*Math.sin(i*7),3,3,'crit','paper',.9))
        +etiket(154,19,k?'Piel circundante':'Zona lesionada','ink');
      if(k===1) deriKesiti+=kilavuz([ [53,52],[74,17],[106,17] ],'crit')+kilavuz([ [252,52],[231,17],[202,17] ],'crit');
      else deriKesiti+=kilavuz([ [154,67],[154,27] ]);
    }
    deriKesiti+=sinirler(S,t,k===1,k===1?.49:.32,k===2);
    return ikili(S,[ ['Lesión tisular','Sensibilización','Arañazos en el epitelio nuevo'][k],deriKesiti,
      ['Estímulo desde la herida','Estímulo también desde la piel sana','Nueva lesión tisular'][k],'crit'],
      ['Conducción sensitiva',omurilik(S,t,k),k===1?'La respuesta del asta posterior puede aumentar':'Entrada sensitiva al asta posterior','crit']);
  },[
    'La inflamación que comienza con la lesión del tejido y de los nervios puede sensibilizar las fibras Aδ y C. [[K8 C2 s. 1210]]',
    'En el esquema, el estímulo se hace evidente también en la piel circundante, y puede aparecer hipersensibilidad incluso en la piel sana. [[K8 C2 s. 1210]]',
    'Rascarse puede lesionar el epitelio nuevo o el injerto, de modo que el dolor puede aumentar en la zona que cicatriza. [[K8 C2 s. 1211]]'
  ]);
})();
