(function () {
  'use strict';
  const VIZ = window.VIZ;

  /* ---------- ortak yardımcılar ---------- */
  const yol = (S, d, dolgu, cizgi, w = 1.8, ekstra = '') =>
    `<path d="${d}" style="fill:${S.renk(dolgu)};stroke:${S.renk(cizgi)};stroke-width:${w};stroke-linejoin:round;stroke-linecap:round${ekstra}"/>`;
  const karar = (S, cx, cy, hw, hh, yazi, acik) =>
    yol(S, `M${cx - hw} ${cy}L${cx} ${cy - hh}L${cx + hw} ${cy}L${cx} ${cy + hh}Z`, acik ? 'accent-soft' : 'paper', acik ? 'accent' : 'muted', acik ? 2.4 : 1.6)
    + S.t(cx, cy + 5 - ((yazi.length - 1) * 16) / 2, yazi, { a: 'middle', c: 'b k', lh: 16 });
  const eylem = (S, x, y, w, h, yazi, ren, acik, lh = 16) =>
    S.kutu(x, y, w, h, { yazi, yc: 'k', lh, renk: acik ? ren : 'line', dolgu: acik ? ren + '-soft' : 'paper', w: acik ? 2.2 : 1.4 });
  const dal = (S, pts, acik, ren = 'accent') => S.ok(pts, { renk: acik ? ren : 'muted', w: acik ? 3 : 1.4, soluk: false });
  // Her iki kadranda bir tur aynı süreyi gösterir.
  function saat(S, x, y, ad, dk, esik, renk, aktif) {
    const aci = v => v * 15;
    const ton = dk > esik ? 'crit' : renk;
    let g = `<g transform="translate(${x} ${y})">`
      + S.t(0, -109, ad, { a:'middle', c:'b' })
      + S.kutu(-7,-89,14,15,{r:2,renk:'muted'})
      + S.kutu(-13,-95,26,9,{r:3,renk:'muted',dolgu:'line'})
      + S.daire(0,0,78,{renk:'muted',dolgu:'line'})
      + S.daire(0,0,73,{renk:'paper',w:3});
    const yay = (r, v, c, w) => `<circle r="${r}" transform="rotate(-90)" stroke-dasharray="${v*Math.PI*r/12} ${2*Math.PI*r}" style="fill:none;stroke:${S.renk(c)};stroke-width:${w}"/>`;
    g += yay(64,24,'line',9) + yay(64,esik,renk+'-soft',9);
    for (let k=0;k<24;k++) {
      g += `<g transform="rotate(${aci(k)})">` + S.cizgi([ [0,-70],[0,k%3 ? -66 : -60] ],{renk:'muted',w:1.4}) + '</g>';
    }
    g += yay(53,dk,ton,6)
      + `<g transform="rotate(${aci(esik)})">` + yol(S,'M-6 -76 H6 L0 -60 Z',renk,renk) + '</g>'
      + `<g transform="rotate(${aci(dk)})">` + yol(S,'M-3 10 L0 -56 L3 10 Z',ton,ton) + '</g>'
      + S.daire(0,0,5,{renk:ton,w:3})
      + S.t(0,102,aktif ? dk.toFixed(1).replace('.',',')+' min' : 'En espera',{a:'middle',c:'b',renk:ton})
      + S.t(0,124,'Umbral  '+esik+' min',{a:'middle',c:'b k',renk});
    return g+'</g>';
  }

  VIZ.kl18c_secim = (el) => SEKIL.sahne(el, {
    baslik:'Tiempo desde la inducción y desde la incisión uterina hasta el parto',
    vb:[640,335], vbDar:[360,333], hareket:true, sure:9,
    secenek:{id:'teknik',ad:'Anestesia',liste:[{d:'ga',ad:'General'},{d:'rej',ad:'Regional'}]},
    param:[
      {id:'once',ad:'Inducción → incisión',min:1,max:14,adim:1,deger:6,birim:'min'},
      {id:'ins',ad:'Incisión → parto',min:0.5,max:8,adim:0.5,deger:2,birim:'min'}
    ],
    ciz:(S,t,p)=>{
      const ga=p.teknik==='ga', bas=ga?p.once:0, son=bas+p.ins;
      const dk=son*Math.min(1,t/6), w=S.w, orta=w/2;
      const x=v=>34+(w-68)*v/son;
      let g=ga?saat(S,w/4,135,'Inducción',dk,10,'basic',true):'';
      g+=saat(S,ga?w*0.75:orta,135,S.dar?'Corte uterino':'Incisión uterina',Math.max(0,dk-bas),3,'clin',dk>=bas);
      if(ga) g+=S.cizgi([ [34,284],[x(bas),284] ],{renk:'basic',w:7});
      return g+S.cizgi([ [x(bas),284],[w-34,284] ],{renk:'clin',w:7})
        +S.daire(x(bas),284,5,{renk:'clin'})
        +S.daire(x(dk),284,8,{renk:'ink',w:3})
        +S.t(orta,317,dk>=son?'Parto':dk<bas?'Antes de incidir':'Tras la incisión',{a:'middle',c:'b'});
    },
    metin:p=>{
      const n=p.once+p.ins, fmt=v=>String(v).replace('.',',');
      el.querySelector('[data-k="once"]').closest("label").hidden=p.teknik==='rej';
      const a=p.teknik==='rej'?'La exposición fetal a fármacos es menor con anestesia regional [[K7 s. 1625]]. ':
        '<b>De la inducción al parto: '+fmt(n)+' dk.</b> '+(n<=10?'En los primeros 10 minutos, la depresión fetal por fármacos suele carecer de relevancia clínica':'El intervalo supera los 10 minutos. La fuente no cuantifica el riesgo en este intervalo')+' [[K7 s. 1626]]. ';
      return a+'<b>De la incisión al parto: '+fmt(p.ins)+' dk.</b> '+(p.ins>3?'Este intervalo supera los 3 minutos. Con ambas técnicas, las puntuaciones de Apgar y el pH son más bajos en este grupo':'Este intervalo no supera el umbral de 3 minutos a partir del cual se observan puntuaciones de Apgar y valores de pH más bajos')+' [[K7 s. 1626]].';
    }
  });

  VIZ.kl18c_lud = (el) => SEKIL.cizim(el, {
    baslik: 'Desplazamiento uterino izquierdo (DUI) y descompresión aortocava en la cesárea',
    giris: 'Toque los puntos numerados para ver cómo la cuña bajo la cadera derecha desplaza el útero hacia la izquierda y libera la compresión vascular [[K7 s. 1626, 1633]].',
    gorunumler: [
      {
        ad: 'Corte axial esquemático',
        resim: '../img/klinik/18c-lud.webp',
        en: 1024,
        boy: 765,
        noktalar: [
          { x: 180, y: 560, ad: 'Cuña bajo cadera dcha.', metin: 'La cuña colocada bajo la cadera derecha de la paciente inclina el tronco hacia la izquierda y consigue el desplazamiento uterino izquierdo (DUI) [[K7 s. 1626, 1633]].' },
          { x: 429, y: 443, ad: 'Vena cava inferior (descomprimida)', metin: 'En la gestante en decúbito supino se desplaza el útero hacia la izquierda mediante una cuña bajo la cadera derecha [[K7 s. 1626, 1633]]. El corte es esquemático [[K7 s. 1626, 1633]].' },
          { x: 649, y: 511, ad: 'Aorta abdominal', metin: 'La aorta se sitúa delante de la columna y algo a su izquierda (corte esquemático); el útero se desplaza hacia la izquierda para reducir la compresión aortocava [[K7 s. 1626, 1633]].' },
          { x: 610, y: 300, ad: 'Útero gestante desplazado a la izquierda', metin: 'Tras la inyección espinal se mantiene a la paciente en decúbito supino con el útero desplazado a la izquierda y debe administrarse un 40–50% de oxígeno adicional [[K7 s. 1626]].' },
          { x: 520, y: 471, ad: 'Cuerpo vertebral lumbar', metin: 'Los grandes vasos se sitúan delante del cuerpo vertebral lumbar; con la cuña, la pelvis se eleva por el lado derecho (corte esquemático) [[K7 s. 1633]].' },
          { x: 830, y: 675, ad: 'Nivel de la mesa quirúrgica', metin: 'En la anestesia regional, un Trendelenburg leve puede facilitar alcanzar el nivel sensitivo T4; un Trendelenburg excesivo puede alterar el intercambio gaseoso [[K7 s. 1626]].' }
        ]
      }
    ]
  });

  VIZ.kl18c_hava_res = (el) => SEKIL.cizim(el, {
    baslik: 'Posiciones supina plana y en rampa en la gestante obesa',
    giris: 'Compare la relación mentón-cuello del panel superior con la posición que se obtiene en el panel inferior al apoyar los hombros [[K7 s. 1629–1630]].',
    gorunumler: [{
      ad: 'Comparación lateral', resim: '../img/klinik/18c-rampa.webp', en: 1024, boy: 768,
      noktalar: [
        { x: 128, y: 102, ad: 'Cabeza · en plano', metin: 'El decúbito supino plano puede limitar la extensión de la cabeza [[K7 s. 1630]].' },
        { x: 202, y: 208, ad: 'Región atlantooccipital · en plano', metin: 'La extensión de esta articulación de la base del cráneo puede quedar limitada [[K7 s. 1629–1630]].' },
        { x: 357, y: 313, ad: 'Mesa plana bajo hombros', metin: 'En el panel superior no hay soporte adicional que eleve los hombros [[K7 s. 1630]].' },
        { x: 265, y: 180, ad: 'Cuello · en plano', metin: 'El cuello corto es uno de los hallazgos que predicen una intubación difícil [[K7 s. 1629]].' },
        { x: 791, y: 108, ad: 'Abdomen gestante · en plano', metin: 'El contorno abdominal puede verse en ambas posiciones. La variable que se compara es la posición de la cabeza y el cuello [[K7 s. 1629–1630]].' },
        { x: 124, y: 430, ad: 'Cabeza · rampa', metin: 'Al elevar los hombros, la cabeza alcanza la extensión con más facilidad [[K7 s. 1630]].' },
        { x: 193, y: 508, ad: 'Región atlantooccipital · rampa', metin: 'La elevación del mentón muestra la extensión en la base del cráneo [[K7 s. 1630]].' },
        { x: 289, y: 660, ad: 'Apoyo bajo hombros', metin: 'El apoyo inclinado eleva los hombros [[K7 s. 1630]].' },
        { x: 271, y: 488, ad: 'Cuello · rampa', metin: 'Con la columna cervical en ligera flexión, la cabeza alcanza la extensión [[K7 s. 1629–1630]].' },
        { x: 723, y: 548, ad: 'Abdomen gestante · rampa', metin: 'No hay soporte a nivel abdominal. La rampa eleva la parte superior del tronco [[K7 s. 1630]].' }
      ]
    }]
  });

  VIZ.kl18c_alg_res = (el) => SEKIL.cizim(el, {
    baslik: 'Carro de vía aérea difícil obstétrica',
    giris: 'Examine los instrumentos que se mantienen disponibles para la vía aérea difícil [[K7 s. 1629–1631]].',
    gorunumler: [{
      ad: 'Equipamiento del carro', resim: '../img/klinik/18c-havayolu-arabasi.webp', en: 1024, boy: 768,
      noktalar: [
        { x: 277, y: 91, ad: 'Videolaringoscopio', metin: 'El laringoscopio con pantalla se mantiene preparado para la intubación difícil [[K7 s. 1629–1630]].' },
        { x: 478, y: 145, ad: 'Laringoscopio de mango corto', metin: 'Las mamas grandes pueden limitar el movimiento de un mango largo. Se dejan preparados el mango corto y distintas palas [[K7 s. 1629]].' },
        { x: 260, y: 248, ad: 'TET 6 mm con fiador', metin: 'Se prepara al menos un tubo endotraqueal de 6 mm de repuesto con el fiador colocado [[K7 s. 1629]].' },
        { x: 480, y: 268, ad: 'Pinza de Magill', metin: 'Ayuda a dirigir el tubo en la intubación nasal [[K7 s. 1629]].' },
        { x: 603, y: 278, ad: 'Mascarilla laríngea (ML)', metin: 'Puede usarse para ventilar si fracasa la intubación [[K7 s. 1631]].' },
        { x: 741, y: 285, ad: 'ML de intubación', metin: 'Esta mascarilla laríngea está diseñada para la intubación [[K7 s. 1629]].' },
        { x: 194, y: 352, ad: 'Fibrobroncoscopio', metin: 'Si se prevé una vía aérea difícil, puede considerarse la intubación con fibrobroncoscopio con la paciente despierta [[K7 s. 1630]].' },
        { x: 460, y: 341, ad: 'Equipo de ventilación jet transtraqueal', metin: 'El equipamiento para vía aérea difícil debe permitir la ventilación jet transtraqueal [[K7 s. 1630]].' },
        { x: 669, y: 367, ad: 'Combitube esofagotraqueal', metin: 'Es un dispositivo de vía aérea que puede mantenerse accesible de inmediato cuando se precise [[K7 s. 1629–1630]].' },
        { x: 640, y: 455, ad: 'Kit de cricotirotomía', metin: 'Si no se logra ventilar, puede ser necesaria una vía aérea quirúrgica [[K7 s. 1631]].' }
      ]
    }]
  });

  VIZ.kl18c_hava = (el) => SEKIL.sahne(el,{
    baslik:'Distancia entre el mentón y el tórax y apoyo bajo los hombros',
    vb:[640,465],vbDar:[360,279],
    secenek:{id:'konum',ad:'Posición',liste:[{d:'r',ad:'Rampa'},{d:'d',ad:'Supino plano'}]},
    ciz:(S,t,p)=>{
      const r=p.konum==='r', k=S.w/640, y=r?334:0;
      const boy=r?420:334;
      const nokta=(x,b,u,v,ad)=>S.cizgi([ [x,b],[u,v] ],{renk:'paper',w:5}) + S.cizgi([ [x,b],[u,v] ],{renk:'ink',w:2})
        +S.daire(x,b,5,{renk:'ink',dolgu:'paper'})
        +S.kutu(u-32,v-25,64,23,{dolgu:'paper',renk:'paper'})+S.t(u,v-8,ad,{a:'middle',c:'b'});
      return `<svg width="${S.w}" height="${boy*k}" viewBox="0 ${y} 640 ${boy}" overflow="hidden"><image href="../img/klinik/18c-rampa.webp" width="1024" height="768"/></svg>`
        +nokta((r?310:325)*k,(r?65:109)*k,S.w*.65,34,'Mentón')
        +(r?nokta(272*k,352*k,98*k,401*k,'Cuña'):'')
        +S.t(S.w/2,boy*k+29,r?'Extensión de la cabeza con apoyo bajo los hombros':'Mentón junto al tórax',{a:'middle',c:'b',renk:r?'basic':'clin'});
    },
    metin:p=>p.konum==='r'?'Al elevar los hombros, el cuello se flexiona ligeramente. La extensión de la cabeza en la articulación atlantooccipital facilita la intubación [[K7 s. 1630]].':'En la gestante obesa de cuello corto, el decúbito supino plano puede limitar la extensión de la cabeza [[K7 s. 1629–1630]].'
  });

  /* ---------- 4) Başarısız entübasyon algoritması (Şekil 41–3 mantığı) ---------- */
  VIZ.kl18c_alg = (el) => SEKIL.adim(el, {
    baslik: 'Algoritmo obstétrico de intubación fallida',
    vb: [640, 340],
    vbDar: [360, 370],
    oto: false,
    ortak: (S, i) => {
      const d = S.dar;
      const yol0 = i <= 1; // ventilasyon yeterli dalı
      const etk = (x, y, a, ak) => S.t(x, y, a, { c: 'b k', renk: ak ? 'accent' : 'muted', a: 'middle' });
      if (!d) {
        return eylem(S, 150, 6, 340, 44, ['Intubación fallida:', 'presión cricoidea + ventilación con mascarilla o ML'], 'warn', true)
          + dal(S, [ [320, 50], [320, 74] ], true)
          + karar(S, 320, 110, 124, 36, ['¿Ventilación','adecuada?'], true)
          + dal(S, [ [196, 110], [165, 110], [165, 158] ], yol0, 'ok') + etk(180, 102, 'Sí', yol0)
          + karar(S, 165, 194, 120, 36, ['¿Hay sufrimiento', 'fetal?'], yol0)
          + dal(S, [ [45, 194], [45, 266] ], i === 0, 'basic') + etk(75, 236, 'No', i === 0)
          + dal(S, [ [285, 194], [285, 266] ], i === 1, 'crit') + etk(312, 236, 'Sí', i === 1)
          + eylem(S, 2, 266, 166, 56, ['Despertar', 'Intubar despierta'], 'basic', i === 0)
          + eylem(S, 174, 266, 166, 56, ['O₂ + volátil','Iniciar parto'], 'crit', i === 1)
          + dal(S, [ [444,110],[510,110],[510,178] ], i===2,'crit') + etk(486,100,'No',i===2)
          + eylem(S,392,178,236,72,['Ventilación jet o','cricotirotomía urgente','o traqueostomía'],'crit',i===2);
      }
      return eylem(S, 2, 4, 236, 44, ['Intubación fallida:', 'presión cricoidea + mascarilla/ML'], 'warn', true)
        + dal(S, [ [120, 48], [120, 70] ], true)
        + karar(S, 120, 106, 100, 36, ['¿Ventilación','adecuada?'], true)
        + dal(S, [ [120, 142], [120, 176] ], yol0, 'ok') + etk(146, 164, 'Sí', yol0)
        + karar(S, 120, 212, 100, 36, ['¿Hay sufrimiento', 'fetal?'], yol0)
        + dal(S, [ [20, 212], [20, 292] ], i === 0, 'basic') + etk(46, 262, 'No', i === 0)
        + dal(S, [ [220, 212], [220, 292] ], i === 1, 'crit') + etk(196, 262, 'Sí', i === 1)
        + eylem(S, 2, 292, 176, 64, ['Despertar','Intubar despierta'], 'basic', i === 0)
        + eylem(S, 184, 292, 174, 64, ['O₂ + volátil','Iniciar parto'], 'crit', i === 1)
        + dal(S, [ [220,106],[291,106],[291,138] ], i===2,'crit') + etk(258,96,'No',i===2)
        + eylem(S,228,138,130,124,['Ventilación jet','o de urgencia','krikotirotomi','o','trakeostomi'],'crit',i===2,19);
    },
    adimlar: [
      { ad: 'Ventilación adecuada, sin sufrimiento fetal', metin: 'Si la ventilación es adecuada y no hay sufrimiento fetal, se despierta a la paciente. Se procede a la intubación con la paciente despierta bajo anestesia local tópica o regional [[K7 s. 1631]].' },
      { ad: 'Ventilación adecuada, con sufrimiento fetal', metin: 'Si la ventilación es adecuada pero hay sufrimiento fetal, se inicia el parto con oxígeno y un anestésico volátil potente (puede elegirse sevoflurano por su menor efecto depresor respiratorio). Tras el parto se añade N2O y se reduce la concentración del agente volátil. Entre los dispositivos que deben estar preparados figura la Fastrach (ML de intubación) [[K7 s. 1629–1631]].' },
      { ad: 'Ventilación inadecuada', metin: 'Si tampoco se consigue ventilar con mascarilla o ML, se requiere ventilación jet transtraqueal o una cricotirotomía o traqueostomía inmediata [[K7 s. 1631]]. El Combitube debe estar disponible [[K7 s. 1630]]. ' }
    ]
  });

  /* ---------- 5) 10 adımlık GA: anestezi kaydı çizelgesi ---------- */
  VIZ.kl18c_rsi = (el) => SEKIL.sahne(el, {
    baslik:'Registro de anestesia general y concentraciones de los agentes según el momento del parto y la presencia de atonía',
    vb:[640,345],vbDar:[360,362],
    secenek:{id:'atoni',ad:'Útero',liste:[{d:'yok',ad:'Contracción normal'},{d:'var',ad:'Atonía'}]},
    param:[{id:'faz',ad:'Fase',min:1,max:6,adim:1,deger:4,birim:'/6'}],
    ciz:(S,t,p)=>{
      const at=p.atoni==='var', w=S.w, a=p.faz-1;
      const ad=['Preparación','RSI','Mantenimiento','Tras el parto','Tono','Despertar'];
      const x=i=>w*(i+.5)/6;
      const met=(u,v,b,c='ink')=>S.t(u,v,b,{a:'middle',c:'b k',renk:c});
      let g=S.cizgi([ [x(0),22],[x(5),22] ],{renk:'line',w:4});
      ad.forEach((z,i)=>{
        g+=S.daire(x(i),22,7,{dolgu:i===a?'accent':'paper',renk:i===a?'accent':'muted',w:3})
          +met(x(i),51,i===3 && S.dar?['Parto','concluido']:z,i===a?'accent':'muted');
      });
      // Ayrı birimler, ayrı ölçekler. Boş alanlar sıfır ölçümü değildir.
      const merkez=i=>w*(i+.5)/3;
      const seri=(i,y,v,etiket,renk)=>{
        const u=merkez(i), h=v*53;
        return S.kutu(u-w/10,y-h,w/5,Math.max(1,h),{r:3,dolgu:renk+'-soft',renk,w:2})
          +met(u,y-h-8,etiket,renk);
      };
      if(a>=2 && a<=4) g+=`<rect x="${(a-2)*w/3}" y="79" width="${w/3}" height="261" rx="9" style="fill:${S.renk('accent-soft')};opacity:.55"/>`;
      return g+met(merkez(0),104,'Hasta el parto')+met(merkez(1),104,'Tras el parto')+met(merkez(2),104,at?'Atonía':'Buen tono')
        +S.cizgi([ [8,199],[w-8,199] ],{renk:'line'})
        +seri(0,199,1,'≤1 CAM','clin')+seri(1,199,.75,'0,75 CAM','clin')
        +(at?seri(2,199,0,'Suspender','crit'):met(merkez(2),171,['Sin paso','adicional'],'muted'))
        +met(w/2,221,'Agente volátil','clin')
        +seri(1,306,.7,'≤70%','basic')
        +S.cizgi([ [8,307],[w-8,307] ],{renk:'line'})
        +met(w/2,331,'Se puede añadir N₂O','basic');
    },
    metin: (p) => {
      const a = +p.faz, atoni = p.atoni === 'var';
      const m = [
        'La paciente está en decúbito supino, con el útero desplazado a la izquierda mediante una cuña bajo la cadera derecha; debe haber recibido 30 mL de citrato sódico 0,3 M 30–45 min antes de la inducción; mientras se conectan los monitores se realiza desnitrogenación con O2 al 100% durante 3–5 min y se cubre el campo quirúrgico [[K7 s. 1629, 1633]].',
        'Cuando los cirujanos están listos, con presión cricoidea se administran propofol 2 mg/kg (ketamina 1–2 mg/kg en la hipovolemia) + succinilcolina 1,5 mg/kg; no se inicia la cirugía sin confirmar la posición del tubo y se evita que la hiperventilación reduzca la PaCO2 a <25 mm Hg [[K7 s. 1633]].',
        'Hasta el nacimiento del bebé se usa aire al 50% en O2 con un agente volátil a un máximo de 1 CAM; se emplea un relajante de acción intermedia (en las pacientes que reciben magnesio el bloqueo puede prolongarse) [[K7 s. 1633]].',
        'Tras el parto se añade N2O hasta un 70% y el volátil baja a 0,75 CAM (conserva la amnesia sin alterar la contracción uterina). En un caso electivo de bajo riesgo se administra en 1 min un bolo lento de 0,3–1 UI de oxitocina, seguido de una infusión de 5–10 UI/h durante 4 h [[K7 s. 1633]].',
        atoni
          ? 'Si el útero no se contrae con facilidad, se administra un opioide y se suspende el agente halogenado; puede añadirse metilergometrina 0,2 mg (en 100 mL de suero fisiológico en 10 min) o 15-metil PGF2α 0,25 mg IM [[K7 s. 1633–1634]].'
          : 'Si el útero se contrae bien, se omite este paso. En caso contrario, se administra un opioide, se suspende el agente halogenado y se añade metilergometrina o 15-metil PGF2α [[K7 s. 1633–1634]]. ',
        'Antes del despertar se aspira el estómago con una sonda orogástrica; se revierte por completo el bloqueo neuromuscular, se retira la sonda y se extuba a la paciente totalmente despierta [[K7 s. 1634]].'
      ];
      return `<b>Etapa ${a}.</b> Los espacios en blanco del registro esquemático no representan mediciones [[K7 s. 1633–1634]]. ${m[a - 1]}`;
    }
  });

  /* ---------- 6) Acil sezaryen karar ağacı ---------- */
  VIZ.kl18c_acil = (el) => SEKIL.adim(el, {
    baslik: 'Cesárea urgente: ¿urgencia real o hay tiempo adicional?',
    vb: [640, 344],
    vbDar: [360, 348],
    oto: false,
    ortak: (S, i) => {
      const d = S.dar;
      const GA = i === 0 || i === 2, RJ = i === 1;
      const etk = (x, y, a, ak) => S.t(x, y, a, { c: 'b k', renk: ak ? 'accent' : 'muted', a: 'middle' });
      if (!d) {
        return eylem(S, 130, 6, 380, 38, ['Cesárea urgente: comunicación inmediata con el obstetra'], 'warn', true)
          + dal(S, [ [320, 44], [320, 62] ], true)
          + karar(S, 320, 98, 132, 36, ['¿Riesgo inmediato','fetal?'], true)
          + dal(S, [ [452, 98], [536, 98], [536, 150] ], i === 0, 'crit') + etk(494, 90, 'Sí', i === 0)
          + dal(S, [ [188, 98], [150, 98], [150, 132] ], i !== 0, 'accent') + etk(168, 90, 'No', i !== 0)
          + karar(S, 150, 170, 128, 38, ['Más tiempo','fetal?'], i !== 0)
          + dal(S, [ [150, 208], [150, 252] ], RJ, 'ok') + etk(172, 236, 'Sí', RJ)
          + dal(S, [ [278, 170], [370, 170], [370, 196], [436, 196] ], i === 2, 'crit') + etk(322, 162, 'No', i === 2)
          + eylem(S,436,150,200,92,['AG rápida','(ISR)'],'crit',GA)
          + eylem(S,2,252,300,64,['Valorar anestesia regional','Epidural o raquídea'],'ok',RJ);
      }
      return eylem(S, 10, 4, 340, 44, ['Cesárea urgente:', 'comunicación inmediata con el obstetra'], 'warn', true)
        + dal(S, [ [110, 48], [110, 64] ], true)
        + karar(S, 110, 100, 104, 36, ['¿Riesgo inmediato','fetal?'], true)
        + dal(S, [ [214, 100], [232, 100] ], i === 0, 'crit') + etk(200, 88, 'Sí', i === 0)
        + eylem(S,232,60,126,128,['AG rápida','anestezi','(ISR)'],'crit',GA,19)
        + dal(S, [ [110, 136], [110, 170] ], i !== 0, 'accent') + etk(134, 158, 'No', i !== 0)
        + karar(S, 110, 206, 104, 36, ['¿Hay más', 'tiempo?'], i !== 0)
        + dal(S, [ [214, 206], [290, 206], [290, 190] ], i === 2, 'crit') + etk(252, 226, 'No', i === 2)
        + dal(S, [ [110, 242], [110, 276] ], RJ, 'ok') + etk(134, 266, 'Sí', RJ)
        + eylem(S,4,276,352,58,['Valorar anestesia regional','Epidural o raquídea'],'ok',RJ,19);
    },
    adimlar: [
      { ad: 'Urgencia real', metin: 'Si la madre, el feto o ambos corren peligro inmediato (hemorragia masiva, prolapso de cordón, sufrimiento fetal grave) se elige anestesia general: 4 respiraciones máximas con O2 al 100% mientras se conectan los monitores, ketamina 1 mg/kg en lugar de propofol en la paciente hipotensa/hipovolémica; se dejan preparados el videolaringoscopio y el material alternativo de vía aérea [[K7 s. 1634]].' },
      { ad: 'Hay tiempo: regional', metin: 'Si no es imprescindible el parto inmediato y la monitorización en el quirófano indica que hay tiempo adicional, puede ser adecuada la anestesia epidural (cloroprocaína al 3% o lidocaína al 2% alcalinizada) o la espinal; se recomienda considerar la anestesia regional sobre todo si hay una vía aérea difícil o un alto riesgo de aspiración y puede ser problemática en la hipovolemia grave o la hipotensión [[K7 s. 1634–1635]].' },
      { ad: 'No hay tiempo: AG', metin: 'Los patrones de frecuencia cardiaca fetal tienen una tasa alta de falsos positivos; el pH del cuero cabelludo fetal o la pulsioximetría fetal y la monitorización mantenida en el quirófano pueden reducir la anestesia general innecesaria, pero si no hay tiempo adicional se aplica AG rápida [[K7 s. 1634–1635]].' }
    ]
  });
})();
