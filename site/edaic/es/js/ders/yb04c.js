(function () {
  'use strict';
  const VIZ = window.VIZ;
  VIZ.yb04c_yatak = el => SEKIL.cizim(el, {
    baslik: 'Prevención de la neumonía asociada a la ventilación mecánica',
    giris: 'Elevar la cabecera de la cama reduce el reflujo. [[K7 s. 2488]]',
    gorunumler: [{ ad: 'Lateral', resim: '../img/yogun/04c-yatak.webp', en: 1024, boy: 525,
      noktalar: [
        { x: 187, y: 225, ad: 'Respaldo elevado', metin: 'Elevar la cabecera de la cama al menos 30° respecto a la horizontal reduce la probabilidad de neumonía asociada a la ventilación mecánica. [[K7 s. 2488]]' },
        { x: 239, y: 174, ad: 'Tronco superior elevado', metin: 'En esta posición, el mecanismo protector es la disminución del reflujo gastroesofágico. [[K7 s. 2488]]' }
      ]
    }]
  });

  const boyut = { vb: [452, 250], vbDar: [360, 250] };
  const ortala = (S, svg) => '<g transform="translate(' + (S.w - 360) / 2 + ' 0)">' + svg + '</g>';
  const etiket = (S, x, y, ad) => S.t(x, y, ad, { a: 'middle', c: 'b' });
  const yol = (S, d, dolgu, renk, w = 2) =>
    `<path d="${d}" fill="${S.renk(dolgu)}" stroke="${S.renk(renk)}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"/>`;
  const grup = (donus, svg) => `<g transform="${donus}">${svg}</g>`;
  const secenek = (ad, adlar) => ({ id: 'tip', ad, liste: adlar.map((ad, i) => ({ d: String(i), ad })) });

  // Önden görünümde hastanın sağ akciğeri çizimin solundadır.
  function akciger(S, genislik = 1, uzunluk = 1) {
    const sag = 'M77 36 C67 18 53 32 43 47 C24 72 13 106 12 139 Q12 151 23 147 Q44 136 70 137 C81 119 82 88 78 69 Z';
    const sol = 'M99 36 C110 19 126 36 138 56 Q162 98 163 141 Q163 151 153 147 Q133 136 110 137 Q100 124 107 113 Q113 103 103 94 Q94 86 98 67 Z';
    let cizim = yol(S, sag, 'clin-soft', 'clin') + yol(S, sol, 'clin-soft', 'clin');
    cizim += yol(S, 'M21 107 Q48 86 76 78 M33 85 Q48 84 56 88 M156 118 Q132 97 102 79', 'none', 'clin', 1);
    const bronslar = 'M88 9 V55 M88 54 Q74 68 62 77 M88 54 Q105 66 120 78';
    cizim += yol(S, bronslar, 'none', 'basic', 11) + yol(S, bronslar, 'none', 'basic-soft', 6);
    cizim += yol(S, 'M62 76 L47 63 M62 76 L47 103 L34 119 M49 101 L59 112 M121 79 L132 68 M121 79 L134 105 L147 122 M133 104 L124 117', 'none', 'basic', 3);
    for (let y = 14; y < 53; y += 7) cizim += yol(S, 'M84 '+y+' q4 2 8 0', 'none', 'basic', 1);
    return grup(`translate(88 9) scale(${genislik} ${uzunluk}) translate(-88 -9)`, cizim);
  }

  VIZ.yb04c_etken = el => SEKIL.sahne(el, {
    ...boyut, baslik: 'Ejemplos de patógenos en la neumonía según el contexto clínico',
    secenek: secenek('Contexto clínico', ['Comunidad', 'Asist. sanitaria', 'Neutropenia']),
    ciz(S, t, p) {
      const tip = Number(p.tip);
      const isimler = ['Neumococo', 'P. aeruginosa', 'Candida'];
      let svg = grup('translate(-3 25)', akciger(S));
      svg += S.daire(49, 120, 11, { renk: 'accent', dolgu: 'none' });
      svg += yol(S, 'M58 114 L202 65 M59 125 L201 154', 'none', 'muted');
      svg += S.daire(264, 111, 74, { renk: 'accent', dolgu: 'paper' });
      // Kapsüllü diplokok, çomak ve tomurcuklanan maya siluetleri.
      const hucre = [
        'M-20 0 Q-12 -18 -2 -10 Q4 -3 -4 4 Q-13 10 -20 0Z M1 8 Q6 -3 14 0 Q23 3 21 14 Q5 22 1 8Z',
        'M-20 -1 Q-20 -9 -13 -9 L14 -9 Q24 -8 23 0 Q22 8 14 8 L-12 8 Q-20 8 -20 -1Z',
        'M-17 1 C-19 -16 4 -21 11 -6 C22 12 -6 24 -15 11Z M10 -8 C8 -18 23 -23 25 -13 Q28 -2 15 -2Z'
      ][tip];
      for (const [x,y,r] of [ [243,83,-25], [280,117,30], [241,144,-15] ]) {
        svg += grup(`translate(${x} ${y}) rotate(${r})`, yol(S, hucre, 'accent-soft', 'accent') +
          (tip === 1 ? yol(S,'M23 0 Q30 -7 35 1 T46 1','none','accent',1.4) : ''));
      }
      return ortala(S, svg + etiket(S,83,212,'Foco de neumonía') + etiket(S,264,212,isimler[tip]));
    },
    metin: p => [
      'En la neumonía adquirida en la comunidad, en un paciente inmunocompetente, el neumococo es uno de los patógenos posibles. [[K7 s. 2485]]',
      'En la neumonía asociada a la atención sanitaria, Pseudomonas aeruginosa es uno de los patógenos posibles. [[K7 s. 2485]]',
      'En la neutropenia se suman hongos a los patógenos habituales. En la ampliación se ve un ejemplo de Candida. [[K7 s. 2485]]'
    ][p.tip]
  });

  VIZ.yb04c_dolasim = el => SEKIL.sahne(el, {
    ...boyut, hareket: true, baslik: 'Flujo sanguíneo y oxígeno venoso en el shock séptico',
    secenek: secenek('Patrón circulatorio', ['Hiperdinámico', 'Hipodinámico']),
    ciz(S,t,p) {
      const hizli = p.tip === '0';
      // Kıvrımlı damar merkez çizgisi hem lümeni hem hücrelerin izlediği yolu belirler.
      const dallar = [-1,0,1].map(dal => Array.from({length:65}, (_,i) => {
        const u = i/64;
        const ayrilma = Math.sin(Math.PI*u)**2;
        return [15+330*u,110 + ayrilma*(dal*56 + 8*Math.sin(4*Math.PI*u+dal))];
      }));
      let svg = '';
      for (const [x,y,r] of [ [151,78,-18], [203,87,12], [185,139,-12], [240,134,-22], [111,151,20] ]) {
        svg += grup(`translate(${x} ${y}) rotate(${r})`, yol(S,'M-17 1 Q-14 -8 2 -7 Q15 -8 19 -1 Q12 9 -1 7 Q-16 9 -17 1Z','basic-soft','basic',1) +
          yol(S,'M-4 0 Q0 -5 5 -2 Q9 3 1 4 Q-4 4 -4 0Z','basic','none'));
      }
      const kilcal = hizli ? 14 : 10;
      for (const [renk,w] of [ ['clin',kilcal], ['clin-soft',kilcal-3] ]) {
        for (const d of dallar) svg += S.cizgi(d,{renk,w});
      }
      for (const [k,d] of dallar.entries()) {
        for (let j=0;j<5;j++) {
          const u = (t*(hizli ? .19 : .075)+(j+k/3)/5)%1;
          const [x,y] = S.boyunca(d,u);
          const [x2,y2] = S.boyunca(d,Math.min(1,u+.012));
          const aci = Math.atan2(y2-y,x2-x)*180/Math.PI;
          svg += grup(`translate(${x} ${y}) rotate(${aci})`, yol(S,'M-5 0 C-5 -4 5 -4 5 0 S-5 4 -5 0Z', u>.70 && !hizli ? 'basic' : 'crit','none'));
        }
      }
      return ortala(S,svg + etiket(S,81,30,hizli ? 'GC normal / ↑' : 'GC ↓') +
        etiket(S,264,30,hizli ? 'RVS ↓↓' : 'RVS normal / ↓') +
        S.t(14,207,'Entrada arterial') + S.t(346,207,hizli ? 'O₂ venoso mixto ↑' : 'O₂ venoso mixto ↓',{a:'end',c:'b'}));
    },
    metin: p => p.tip === '0'
      ? 'El esquema muestra un flujo rápido y un lecho vascular amplio. Si no hay hipoxemia, el aumento del gasto cardiaco y un defecto de utilización celular del oxígeno pueden contribuir a una saturación venosa mixta alta. [[K7 s. 2490]]'
      : 'El flujo lento representa un gasto cardiaco bajo, y el cambio de color en el extremo venoso, una saturación venosa mixta baja. Este patrón puede aparecer en la hipovolemia grave o en la cardiopatía. [[K7 s. 2490]]'
  });

  VIZ.yb04c_bulgu = el => SEKIL.sahne(el, {
    ...boyut, hareket:true, baslik:'Balance de lactato en sepsis',
    secenek:secenek('Flujo de lactato', ['Producción tisular', 'Captación orgánica']),
    ciz(S,t,p) {
      const uretim = p.tip === '0';
      let svg = '';
      for(let i=0;i<4;i++) {
        const x=23+i*5, y=55+i*13;
        svg += grup(`translate(${x} ${y}) rotate(-15)`, yol(S,'M0 2 Q9 -7 22 -5 L61 -4 Q77 -4 84 0 Q68 8 50 7 L19 7 Q8 7 0 2Z','clin-soft','clin',1.5) +
          yol(S,'M20 -3 l-2 8 m11 -8 l-2 9 m13 -9 l-2 9 m13 -8 l-2 8','none','clin',1));
      }
      svg += yol(S,'M195 58 Q202 32 243 37 Q256 39 279 36 Q274 58 249 60 Q238 62 222 77 Q210 88 193 79Z','clin-soft','clin');
      svg += yol(S,'M241 40 Q245 51 234 65','none','clin',1);
      svg += yol(S,'M322 43 C306 32 290 48 289 65 C287 86 303 94 314 85 Q323 77 313 70 Q305 64 315 60 Q330 59 322 43Z','basic-soft','basic');
      svg += yol(S,'M313 64 Q327 59 326 82 L325 96','none','basic',2);
      svg += yol(S,'M10 143 Q90 134 174 142 T350 142 L350 168 Q255 177 174 167 T10 169Z','clin-soft','clin');
      svg += S.akis([ [15,155],[120,151],[235,159],[345,154] ],t,{n:10,renk:'accent',r:3.8,hiz:.10});
      const akisYollari=uretim ? [ [ [63,95],[71,119],[81,146] ], [ [87,91],[94,116],[105,145] ] ] :
        [ [ [218,147],[218,121],[220,85] ], [ [301,149],[301,123],[299,94] ] ];
      for(const d of akisYollari) svg += S.ok(d,{renk:'accent',kesik:!uretim}) + S.akis(d,t,{n:uretim?4:1,hiz:uretim?.43:.17,r:3,renk:'accent'});
      return ortala(S,svg + etiket(S,66,26,'Tejido') + etiket(S,227,26,'Hígado') + etiket(S,310,26,'Riñón') +
        etiket(S,180,209,uretim?'Tejido → sangre · prod. ↑':'Sangre → órgano · capt. ↓'));
    },
    metin:p => p.tip==='0' ? 'Con una perfusión insuficiente, el tejido produce más lactato. Los puntos muestran el paso del lactato a la circulación. [[K7 s. 2491]]' :
      'La captación de lactato de la circulación por el hígado y el riñón disminuye. Ambos mecanismos contribuyen a la elevación del lactato en sangre. [[K7 s. 2491]]'
  });

  // Her seçim, aynı ağacın kökünden farklı bir sonuca giden yolu gösterir.
  const kararlar = [
    { soru:['¿PAM &lt; 65 mmHg','o lactato','elevado?'], evet:'Noradrenalina', hayir:['No iniciar','vasopresor'] },
    { soru:['¿Respuesta','insuficiente con','volemia adecuada?'], evet:['Añadir inótropo','(p. ej., adrenalina)'], hayir:['No añadir','inótropo'] },
    { soru:['Pese a dos fármacos,','¿persiste la','hipotensión?'], evet:['Valorar','vasopresina'], hayir:['No añadir','vasopresina'] }
  ];
  VIZ.yb04c_destek = el => SEKIL.adim(el, {
    vb:[540,748], vbDar:[360,748], oto:false,
    baslik:'Opciones de tratamiento del shock séptico tras la fluidoterapia',
    adimlar:[
      { ad:'Respuesta a líquidos', metin:'Si la hipotensión y la hiperlactatemia se corrigen tras la fluidoterapia, dejan de cumplirse los criterios para iniciar vasopresores. [[K7 s. 2493]]' },
      { ad:'Noradrenalina', metin:'Si tras los líquidos la PAM sigue por debajo de 65 mmHg o persiste el lactato elevado, K7 prefiere la noradrenalina como primer vasopresor. [[K7 s. 2493]]' },
      { ad:'Inótropo', metin:'Si la respuesta a la noradrenalina es insuficiente pese a una volemia adecuada, se añade un inótropo positivo como la adrenalina. [[K7 s. 2493]]' },
      { ad:'Vasopresina', metin:'En la hipotensión resistente a la noradrenalina y a la adrenalina puede considerarse la vasopresina para elevar la presión arterial. [[K7 s. 2493]]' }
    ],
    ortak(S, son) {
      const x = S.dar ? 116 : 159, r = x-4;
      const sag = S.dar ? 294 : 444;
      const gen = S.dar ? 126 : 178;
      let svg = etiket(S,x,20,'Tras los líquidos');
      kararlar.forEach((d,i) => {
        const y = 101+i*247;
        const devam = i < son, bitis = i === son;
        const hat = secili => ({renk:secili?'accent':'muted', w:secili?3:1.5, kesik:!secili});
        const eylem = (cx,cy,w,yazi,secili) => S.kutu(cx-w/2,cy-25,w,50,{
          yazi, yc:'b k', renk:secili?'accent':'muted', dolgu:secili?'accent-soft':'paper', w:secili?2.5:1.5
        });
        svg += yol(S,`M${x} ${y-74} l${r} 74 l-${r} 74 l-${r} -74Z`,
          i<=son?'basic-soft':'paper',i<=son?'basic':'muted') +
          S.t(x,y-12,d.soru,{a:'middle',c:'b k'}) +
          S.ok([ [x+r,y],[sag,y],[sag,y+40] ],hat(bitis)) +
          S.t(sag,y-10,'No',{a:'middle',c:'b k'}) +
          eylem(sag,y+68,gen,d.hayir,bitis) +
          S.ok([ [x,y+74],[x,y+98] ],hat(devam)) +
          S.t(x+12,y+91,'Sí',{c:'b k'}) +
          eylem(x,y+126,gen+50,d.evet,devam);
        if(i<2) svg += S.ok([ [x,y+151],[x,y+171] ],hat(devam));
      });
      return svg;
    }
  });

  VIZ.yb04c_kanama = el => SEKIL.cizim(el,{
    baslik:'Localización de la hemorragia digestiva según los signos clínicos',
    giris:'La hematemesis, la melena y el color de las heces ayudan a estimar el origen del sangrado. Los puntos muestran ejemplos de posibles zonas. [[K7 s. 2493]]',
    gorunumler:[{ ad:'Frontal',resim:'../img/yogun/04c-sindirim.webp',en:1024,boy:1280,
      noktalar:[
        {x:665,y:268,ad:'Estómago · hematemesis',metin:'El vómito con sangre indica un origen proximal al ligamento de Treitz. El estómago está dentro de esta zona. [[K7 s. 2493]]'},
        {x:519,y:706,ad:'Intestino delgado · melena',metin:'La melena suele proceder de un punto proximal al ciego. El origen puede ser el tubo digestivo superior o el intestino delgado. [[K7 s. 2493]]'},
        {x:226,y:904,ad:'Ciego · heces granates',metin:'Las heces de color granate suelen indicar una zona entre el intestino delgado distal y el colon derecho. [[K7 s. 2493]]'},
        {x:744,y:793,ad:'Colon · hematoquecia',metin:'La sangre roja brillante por el recto procede con más frecuencia de un origen bajo. Si se acompaña de hipotensión, también es posible una hemorragia alta rápida. [[K7 s. 2493]]'}
      ]}]
  });

  VIZ.yb04c_bakim = el => SEKIL.cizim(el,{
    baslik:'Conversación al final de la vida en cuidados intensivos',
    giris:'El médico transmite la valoración conjunta del equipo y da tiempo a los familiares para que expresen los deseos del paciente y reflexionen sobre la información recibida. [[K7 s. 2496]]',
    gorunumler:[{ad:'Reunión familiar',resim:'../img/yogun/04c-gorusme.webp',en:1024,boy:683,noktalar:[
      {x:151,y:295,ad:'Portavoz del equipo',metin:'Que un solo médico actúe como portavoz ayuda a mantener la coherencia de la información entre las distintas reuniones. [[K7 s. 2496]]'},
      {x:341,y:412,ad:'Exponer la propuesta',metin:'El médico explica con lenguaje comprensible qué objetivo puede lograrse con el tratamiento y presenta su recomendación sin imponerla. [[K7 s. 2496]]'},
      {x:794,y:351,ad:'Escuchar a la familia',metin:'Los deseos del paciente orientan la decisión. Se concede a los familiares el tiempo necesario para asimilar la nueva información. [[K7 s. 2496]]'}
    ]}]
  });

  VIZ.yb04c_vaka = el => SEKIL.sahne(el,{
    ...boyut,hareket:true,baslik:'Ciclo respiratorio lento del caso',
    ciz(S,t) {
      const faz = (t*7/60)%1;
      const esneme = (1-Math.cos(2*Math.PI*faz))/2;
      const svg = grup('translate(7 9)',akciger(S,1+.07*esneme,1+.08*esneme)) +
        yol(S,`M13 ${178+7*esneme} Q44 ${140+22*esneme} 90 ${168+10*esneme} Q130 ${140+22*esneme} 181 ${177+7*esneme}`,'none','clin',4) +
        etiket(S,91,211,'Diafragma') + etiket(S,270,65,'7 resp/min') +
        S.t(270,93,faz<.5?'Inspiración':'Espiración',{a:'middle'}) +
        yol(S,'M207 139 H334','none','muted',3) +
        S.daire(207+127*faz,139,5,{dolgu:'accent',renk:'accent'}) +
        S.t(270,171,'Un ciclo respiratorio',{a:'middle',c:'m'});
      return ortala(S,svg);
    },
    metin:()=>'La frecuencia del ciclo se ajusta a las 7 resp/min del caso. [[K7 s. 2497]] Como la hidrocodona y el diazepam pueden deprimir juntos la respiración, K7 elige en este caso la intubación y la ventilación antes de la naloxona. [[K7 s. 2498]]'
  });
})();
