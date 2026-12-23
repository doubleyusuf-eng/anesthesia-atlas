VERI.sorular = VERI.sorular || {};
VERI.sorular['kl04f-1'] = {
  no: 1, kagit: 'Paper B · Anestesia clínica', kok: 'Distinguir las lesiones de la aorta', kaynak: '[[K7 s. 886–888]]',
  onermeler: [
    {t:'La disección DeBakey tipo II comienza distal a la arteria subclavia izquierda.', d:false, n:'El tipo II afecta a la aorta ascendente y no sobrepasa la arteria braquiocefálica. [[K7 s. 886]]'},
    {t:'Administrar solo nitroprusiato puede aumentar la velocidad de ascenso de la presión aórtica.', d:true, n:'Aunque la presión sistólica baje, la dP/dt puede aumentar, por lo que el bloqueo beta es importante. [[K7 s. 886]]'},
    {t:'En el seudoaneurisma, la media mantiene intacta la pared externa.', d:false, n:'La íntima y la media están desgarradas y el límite externo lo forman la adventicia o un coágulo. [[K7 s. 887]]'},
    {t:'La lesión aórtica por traumatismo cerrado es más frecuente justo distal a la arteria subclavia izquierda.', d:true, n:'La fuerza de cizallamiento es máxima en la transición entre el cayado, relativamente fijo, y la aorta descendente, móvil. [[K7 s. 888]]'},
    {t:'En la coartación preductal, la mitad inferior del cuerpo recibe sangre sobre todo de la aorta.', d:false, n:'La mitad inferior del cuerpo se nutre principalmente de la arteria pulmonar y puede ser cianótica. [[K7 s. 888]]'}
  ]
};
VERI.sorular['kl04f-2'] = {
  no: 2, kagit: 'Paper B · Anestesia clínica', kok: 'Pinzamiento y perfusión en la aorta torácica', kaynak:'[[K7 s. 889–892]]',
  onermeler: [
    {t:'En la cirugía de la aorta torácica descendente, la posibilidad de pinzar la arteria subclavia izquierda respalda la monitorización radial derecha.', d:true, n:'La arteria radial derecha queda fuera del territorio que se vería afectado si se pinzara la arteria subclavia izquierda. [[K7 s. 890]]'},
    {t:'En el pinzamiento torácico sin cortocircuito, el volumen telediastólico del ventrículo izquierdo disminuye.', d:false, n:'Con el aumento brusco de la poscarga, disminuye el GC mientras la presión y el volumen telediastólicos aumentan. [[K7 s. 890]]'},
    {t:'En el síndrome de la arteria espinal anterior puede conservarse la sensibilidad vibratoria.', d:true, n:'En el cuadro clásico se pierden la función motora y la sensibilidad al pinchazo, mientras que se conservan la sensibilidad vibratoria y la posicional. [[K7 s. 891]]'},
    {t:'En la circulación extracorpórea parcial, la heparinización puede aumentar la pérdida de sangre.', d:true, n:'La CEC parcial requiere heparinización, lo que aumenta la hemorragia. [[K7 s. 891]]'},
    {t:'La presión de perfusión medular es la suma de la presión arterial media y la presión del LCR.', d:false, n:'A la presión arterial media se le resta la presión del líquido cefalorraquídeo (LCR). [[K7 s. 892]]'}
  ]
};
VERI.sorular['kl04f-3'] = {
  no: 3, kagit:'Paper B · Anestesia clínica', kok:'Riñón, catéter epidural y cuidados posoperatorios', kaynak:'[[K7 s. 892–893]]',
  onermeler: [
    {t:'Se ha demostrado de forma convincente que el manitol previo al pinzamiento mejora los resultados renales.',d:false,n:'No se ha podido demostrar tal beneficio para los fármacos probados, incluido el manitol a 0,5 g/kg antes del pinzamiento. [[K7 s. 892]]'},
    {t:'Aunque el pinzamiento infrarrenal altera poco la hemodinámica sistémica, puede reducir el flujo sanguíneo renal.',d:true,n:'La reducción del flujo renal durante la oclusión infrarrenal puede contribuir a la insuficiencia renal posoperatoria. [[K7 s. 892–893]]'},
    {t:'Para retirar el catéter epidural se espera a que se revierta la anticoagulación.',d:true,n:'Los datos de seguridad del libro se refieren a catéteres colocados de forma atraumática previamente y retirados una vez revertida la anticoagulación. [[K7 s. 893]]'},
    {t:'Al final de la cirugía abierta de la aorta abdominal puede ser posible la extubación.',d:true,n:'Tras la reparación abdominal abierta, el paciente puede extubarse al final de la operación. [[K7 s. 893]]'},
    {t:'Al colocar un stent aórtico puede no ser necesaria la intubación.',d:true,n:'En el paciente con stent puede no ser necesaria la intubación ni durante el procedimiento ni después. [[K7 s. 893]]'}
  ]
};

// Her seçenek bir neden, mekanizma ve klinik sonuç içerir.
const KL04F_DALLAR = {
  segment: [
    ['Aorta ascendente','Válvula aórtica','Aorta ascendente','Arteria braquiocefálica','La lesión que se extiende desde la válvula hasta la arteria braquiocefálica (innominada) afecta a la aorta ascendente. [[K7 s. 885]]'],
    ['Cayado','Arteria braquiocefálica','Cayado aórtico','Arteria subclavia izquierda','La lesión del cayado se sitúa entre la arteria braquiocefálica y la arteria subclavia izquierda. [[K7 s. 885]]'],
    ['Torácica descendente','Arteria subclavia izquierda','Aorta torácica descendente','Diafragma','El segmento distal a la arteria subclavia izquierda y por encima del diafragma es la aorta torácica descendente. [[K7 s. 885–886]]'],
    ['Abdominal','Diafragma','Aorta abdominal','Bifurcación','La lesión por debajo del diafragma está en la aorta abdominal; la oclusión aterosclerótica es más frecuente cerca de la bifurcación. [[K7 s. 886–887]]']
  ],
  sinif: [
    ['Proximal','Afectación de la aorta ascendente','Stanford A · DeBakey I o II','Casi siempre quirúrgica','Lo más frecuente es la disección proximal, y estos pacientes casi siempre se tratan quirúrgicamente. [[K7 s. 886]]'],
    ['Límite del tipo II','Aorta ascendente','No sobrepasa la arteria braquiocefálica','Stanford A · DeBakey II','Que la disección de la aorta ascendente no se extienda más allá de la arteria braquiocefálica es lo que distingue el tipo II de DeBakey. [[K7 s. 886]]'],
    ['Distal','Inicio distal a la subclavia izquierda','Solo progresión distal','Stanford B · DeBakey III','La disección distal descrita en el libro comienza después de la arteria subclavia izquierda y puede vigilarse con tratamiento médico. [[K7 s. 886]]']
  ],
  anevrizma: [
    ['Diámetro normal','Aorta del adulto','2–3 cm','Más ancha hacia la cabeza','En el adulto, el diámetro normal no es constante a lo largo de la aorta y es mayor en los segmentos más próximos a la cabeza. [[K7 s. 887]]'],
    ['Reparación electiva','Aneurisma abdominal ≥5 cm','Tratamiento electivo en la mayoría','Stent si la anatomía lo permite','El libro indica tratamiento electivo para los aneurismas de 5 cm o más en la mayoría de los pacientes, con preferencia por el stent si la anatomía es adecuada. [[K7 s. 887]]'],
    ['Riesgo de rotura','Aneurisma abdominal ≥6 cm','Seguimiento sin tratamiento','50% de roturas en un año','Si el diámetro del aneurisma abdominal es de 6 cm o más, la mitad de los pacientes sufre rotura en un año. [[K7 s. 887]]'],
    ['Fuga','Expansión aguda con fuga','Dolor súbito e intenso','Posible rotura inminente','El dolor súbito e intenso sugiere que el aneurisma se expande rápidamente con fuga y que puede ser inminente la rotura. [[K7 s. 887]]']
  ],
  diger: [
    ['Oclusión','Placa y trombosis','Bifurcación aórtica','Síndrome de Leriche','La trombosis añadida a una placa aterosclerótica ocluye la luz aórtica, por lo general cerca de la bifurcación. [[K7 s. 887]]'],
    ['Traumatismo cerrado','Desaceleración brusca','Cayado fijo / aorta descendente móvil','Desgarro distal a la subclavia','En la desaceleración brusca a gran velocidad, el cizallamiento se concentra en la transición del cayado a la aorta descendente. [[K7 s. 888]]'],
    ['Preductal','Estenosis proximal al orificio del ductus','Sangre de la arteria pulmonar a la mitad inferior','Cianosis de la mitad inferior en el lactante','Mientras la aorta nutre la mitad superior del cuerpo, la sangre de la mitad inferior procede sobre todo de la arteria pulmonar; la diferencia de perfusión llama la atención en la lactancia. [[K7 s. 888]]'],
    ['Posductal','Estenosis distal al orificio del ductus','Circulación colateral a la mitad inferior','Hipertensión en la mitad superior','El grado de desarrollo de los vasos colaterales y la gravedad de la estenosis determinan el cuadro clínico, y el diagnóstico puede retrasarse hasta la edad adulta. [[K7 s. 888]]']
  ],
  proksimal: [
    ['Aorta ascendente','Esternotomía media','Circulación extracorpórea','Parada circulatoria si es necesario','En la cirugía de la aorta ascendente suelen emplearse esternotomía media y circulación extracorpórea (CEC), y puede ser necesaria la parada circulatoria con hipotermia profunda. [[K7 s. 889]]'],
    ['Raíz y válvula','Reparación de la raíz aórtica','Sustitución de la válvula aórtica','Reimplantación de las coronarias','Con frecuencia es necesario sustituir la válvula aórtica y reimplantar las arterias coronarias (procedimiento de Bentall). [[K7 s. 889]]'],
    ['Riesgo de la esternotomía','Posibilidad de rotura en la esternotomía','Vena y arteria femorales','Considerar CEC parcial previa','Si el aneurisma puede romperse al abrir el esternón, puede considerarse iniciar antes la CEC parcial con la vena y la arteria femorales. [[K7 s. 889]]'],
    ['Cayado','Esternotomía media y CEC','Enfriamiento sistémico y tópico','Parada circulatoria con hipotermia profunda','En las intervenciones sobre el cayado, para proteger el cerebro se pasa por lo general a parada circulatoria con hipotermia profunda una vez establecida la CEC. [[K7 s. 889]]']
  ],
  klemp: [
    ['Pinzamiento','Sin shunt ni CEC','Hipertensión por encima','Hipotensión por debajo','Al colocar pinzas por encima y por debajo de la lesión, si no hay una vía que mantenga el flujo distal, las presiones de ambas zonas cambian en sentido opuesto. [[K7 s. 890]]'],
    ['Ventrículo','Poscarga del VI ↑','Presión y volumen telediastólicos ↑','Gasto cardiaco ↓','Las consecuencias del aumento brusco de la poscarga son más marcadas si la función ventricular está alterada, y puede aparecer isquemia, sobre todo en la enfermedad coronaria. [[K7 s. 890]]'],
    ['Liberación','Descenso brusco de la poscarga y hemorragia','Metabolitos ácidos del tejido isquémico','Hipotensión sistémica grave','Al liberar la pinza, los metabolitos ácidos vasodilatadores de la mitad inferior se suman al efecto de la pérdida de sangre y del descenso de la poscarga. [[K7 s. 890]]'],
    ['Respuesta','Aligerar la anestesia y administrar volumen','Liberar la pinza de forma lenta o parcial','Bolo de vasopresor si es necesario','Administrar una carga de volumen, reducir la profundidad anestésica y retirar la pinza de forma controlada ayudan a evitar la hipotensión grave. [[K7 s. 890–891]]']
  ],
  kord: [
    ['Pinza','Pinzamiento aórtico experimental','Presión del LCR ↑','Presión de perfusión medular ↓','Durante el pinzamiento experimental, la presión del líquido cefalorraquídeo (LCR) aumenta y, si la presión arterial es constante, se estrecha el gradiente de perfusión. [[K7 s. 892]]'],
    ['Drenaje de LCR','Drenaje de LCR con catéter lumbar','Presión del LCR ↓','La presión de perfusión puede aumentar','El posible efecto protector del drenaje de LCR por catéter lumbar podría explicarse porque reduce la presión alrededor de la médula espinal. [[K7 s. 891–892]]'],
    ['Manitol','Puede disminuir la producción de LCR','La presión del LCR puede bajar','El gradiente de perfusión puede ampliarse','El posible efecto protector espinal del manitol se atribuye a la menor producción de LCR y, por tanto, a una menor presión. [[K7 s. 892]]'],
    ['Vasodilatador','Vasodilatación excesiva','Presión arterial distal ↓','Riesgo de isquemia medular','Si el fármaco también actúa por debajo de la pinza, puede agravar la hipotensión distal; se evita reducir en exceso la presión proximal. [[K7 s. 892]]']
  ],
  abdomen: [
    ['Stent','Paciente despierto, bajo sedación','Catéter por la arteria femoral','Puede no ser necesaria la intubación durante el procedimiento','El stent abdominal suele colocarse por vía arterial femoral en un paciente despierto pero sedado, y puede no ser necesaria la intubación. [[K7 s. 892–893]]'],
    ['Reparación abierta','Nivel de pinzamiento según la lesión','Supracelíaco / suprarrenal / infrarrenal','Cuanto más distal, menor efecto sobre la poscarga','En la cirugía abierta, la pinza puede colocarse por encima de la arteria celíaca, por encima de las arterias renales o por debajo de ellas. [[K7 s. 892]]'],
    ['Pinza infrarrenal','El cambio sistémico puede ser leve','Aun así, disminuye el flujo sanguíneo renal','Riesgo renal posoperatorio','Una pinza colocada por debajo de las arterias renales altera poco la poscarga del ventrículo izquierdo, pero reduce el flujo sanguíneo del riñón. [[K7 s. 892–893]]'],
    ['Liberar la pinza','Retirada de la pinza','Hipotensión frecuente','Volumen y liberación controlada','Aunque el efecto circulatorio de la oclusión infrarrenal sea pequeño, al retirar la pinza suele aparecer hipotensión. [[K7 s. 892]]']
  ],
  derlenme: [
    ['Stent','Reparación endovascular','Puede no requerir intubación','También válido tras la operación','El paciente con stent puede no necesitar intubación tampoco después del procedimiento. [[K7 s. 893]]'],
    ['Torácica abierta','Aorta ascendente, cayado o aorta torácica','La mayoría de los pacientes siguen intubados','Ventilación habitual de 1–24 h','En los cuidados iniciales tras la reparación torácica abierta, lo prioritario es vigilar la estabilidad hemodinámica y la hemorragia quirúrgica. [[K7 s. 893]]'],
    ['Abdominal abierta','Reparación abdominal abierta','Final de la operación','Extubación posible','Al paciente sometido a cirugía abierta de la aorta abdominal se le puede retirar el tubo al final de la intervención. [[K7 s. 893]]']
  ]
};

const KL04F_RESIM = {
  radyal_res: {
    dosya:'../img/klinik/04f-torakotomi.webp', boy:768, baslik:'Posición del paciente y de las vías para la toracotomía izquierda',
    noktalar:[
      {x:197,y:327,ad:'Tubo de doble luz',metin:'La ventilación unipulmonar facilita la visión quirúrgica en la toracotomía izquierda. [[K7 s. 890]]'},
      {x:228,y:543,ad:'Cánula radial derecha',metin:'Como puede pinzarse la arteria subclavia izquierda, la presión se monitoriza en la muñeca derecha. [[K7 s. 890]]'},
      {x:518,y:270,ad:'Línea de toracotomía izquierda',metin:'A la aorta torácica descendente se puede acceder por toracotomía izquierda. [[K7 s. 889]]'},
      {x:319,y:460,ad:'Cánulas IV de gran calibre y línea del calentador',metin:'Para compensar la pérdida de sangre pueden usarse varias cánulas venosas de 14 G y un calentador de sangre. [[K7 s. 890]]'},
      {x:625,y:357,ad:'Decúbito lateral derecho',metin:'En el dibujo, el hemitórax izquierdo queda arriba; el libro describe el acceso por toracotomía izquierda. [[K7 s. 889–890]]'}
    ]
  },
  kord_res: {
    dosya:'../img/klinik/04f-bos-dren.webp', boy:1024, baslik:'Posición del catéter en el drenaje lumbar de LCR',
    noktalar:[
      {x:380,y:549,ad:'Catéter lumbar',metin:'El drenaje de LCR por el catéter lumbar puede favorecer la perfusión medular. [[K7 s. 892]]'},
      {x:415,y:395,ad:'Espacio intratecal del LCR',metin:'Si aumenta la presión en este espacio, con la misma presión arterial media disminuye la presión de perfusión medular. [[K7 s. 892]]'},
      {x:410,y:332,ad:'Cono medular',metin:'En el dibujo, la punta del cono queda por encima de la entrada del catéter; el libro describe el drenaje de LCR con catéter lumbar. [[K7 s. 892]]'},
      {x:913,y:731,ad:'Cámara de drenaje y transductor',metin:'La cámara recoge el LCR drenado. El objetivo del drenaje es reducir la presión del LCR. [[K7 s. 891–892]]'},
      {x:173,y:548,ad:'Aorta y arteria segmentaria',metin:'Las ramas de la aorta torácica y abdominal contribuyen a la irrigación de la médula espinal. [[K7 s. 891]]'}
    ]
  },
  abdomen_res: {
    dosya:'../img/klinik/04f-stent.webp', boy:1366, baslik:'Colocación de la endoprótesis en el aneurisma infrarrenal',
    noktalar:[
      {x:617,y:400,ad:'Arterias renales',metin:'En el dibujo, el nivel del injerto es esquemático; el libro describe que el stent se coloca con un catéter por la arteria femoral. [[K7 s. 892]]'},
      {x:505,y:539,ad:'Cuerpo de la endoprótesis',metin:'En el dibujo, el injerto atraviesa el aneurisma; el libro describe la colocación de los stents mediante un catéter. [[K7 s. 892]]'},
      {x:415,y:831,ad:'Ramas ilíacas',metin:'En el dibujo, las dos ramas del injerto llegan a las dos arterias ilíacas comunes; el detalle es esquemático. [[K7 s. 892]]'},
      {x:579,y:634,ad:'Saco aneurismático excluido',metin:'En el dibujo, el saco aparece pálido fuera del injerto; el detalle es esquemático. [[K7 s. 892]]'},
      {x:234,y:1192,ad:'Acceso arterial femoral dcho.',metin:'El stent suele colocarse con un catéter que se introduce por la arteria femoral. [[K7 s. 892]]'}
    ]
  },
  diseksiyon: {
    dosya:'../img/klinik/04f-diseksiyon.webp', baslik:'Disección en un corte de la aorta', giris:'El desgarro de la íntima permite que la sangre se abra un camino nuevo dentro de la media. [[K7 s. 886]]',
    noktalar:[
      {x:415,y:512,ad:'Luz verdadera',metin:'La sangre de la luz propia de la aorta puede pasar a la pared del vaso por el desgarro de la íntima. [[K7 s. 886]]'},
      {x:765,y:510,ad:'Colgajo intimal',metin:'Tras el desgarro de la íntima, la sangre avanza dentro de la media y separa la luz verdadera de la nueva vía de flujo. [[K7 s. 886]]'},
      {x:834,y:512,ad:'Luz falsa',metin:'Esta segunda vía se ha abierto en la capa media de la pared aórtica. [[K7 s. 886]]'},
      {x:722,y:232,ad:'Desgarro de la íntima',metin:'La disección comienza con un desgarro de la íntima y la sangre entra en la pared por esa abertura. [[K7 s. 886]]'},
      {x:205,y:819,ad:'Media',metin:'La necrosis quística de la media es la degeneración de esta capa y predispone a la disección en muchos pacientes. [[K7 s. 886]]'},
      {x:512,y:40,ad:'Adventicia',metin:'En el seudoaneurisma, cuando se desgarran la íntima y la media, solo la adventicia o un coágulo limitan la sangre por fuera. [[K7 s. 887]]'}
    ]
  },
  radyal: {
    dosya:'../img/klinik/04f-radyal.webp', baslik:'Línea arterial en la cirugía de la aorta torácica descendente',giris:'Como puede ser necesario pinzar la arteria subclavia izquierda, la presión arterial se monitoriza en la arteria radial derecha. [[K7 s. 890]]',
    noktalar:[
      {x:446,y:567,ad:'Cánula radial derecha',metin:'En la reparación de la aorta torácica descendente, la cánula radial derecha sirve para monitorizar la presión arterial proximal. [[K7 s. 890]]'},
      {x:456,y:828,ad:'Línea de presión',metin:'En el pinzamiento sin cortocircuito, la presión alta medida por esta línea puede acompañarse de hipotensión por debajo de la pinza. [[K7 s. 890]]'}
    ]
  }
};
const KL04F_NAV = [['yer','Localización de la lesión'],['dis','Disección'],['anev','Aneurisma'],['diger','Otras lesiones'],['ark','Aorta ascendente y cayado'],['toraks','Preparación torácica'],['klemp','Pinzamiento y despinzamiento'],['kord','Médula espinal'],['abd','Aorta abdominal y riñón'],['sonra','Recuperación'],['p1','Part I'],['p2','Part II'],['ozet','Resumen']];
function kl04fSekil(ad,baslik,alt = '') {
  const resim = KL04F_RESIM[ad];
  const aciklamalar = resim ? resim.noktalar.map(n => '<b>'+n.ad+'.</b> '+n.metin) : KL04F_DALLAR[ad].map(d => '<b>'+d.slice(1,4).join(' → ')+'</b> '+d[4]);
  return `<div class="viz kl04f-sekil"><div class="viz-head"><h3>${baslik}</h3></div><div data-viz="kl04f_${ad}">${aciklamalar.map(s => '<p>'+s+'</p>').join('')}</div><p class="viz-cap" aria-live="polite"></p>${alt ? '<p class="viz-foot">'+alt+'</p>' : ''}</div>`;
}
SAYFALAR['dersler/klinik/04f'] = {
  grup:'dersler', eyebrow:'Clínica · Capítulo 4 · Lección 04f', baslik:'Cirugía aórtica: aneurisma, disección y protección de órganos',
  lede:'¿Por qué puede disminuir la irrigación de la médula espinal mientras sube la presión en la arteria radial derecha? ¿Qué cambio debe prever al liberar la pinza?',
  html:`
<nav class="wrap ders-nav" aria-label="En esta lección">${KL04F_NAV.map(([id,ad]) => '<button type="button" data-scroll="kl04f-'+id+'">'+ad+'</button>').join('')}</nav>
<section class="wrap blk ders-sec" id="kl04f-yer"><h2>Primero, localice la lesión</h2>
<p class="intro">En la cirugía aórtica abierta se afrontan dos problemas a la vez: la pinza interrumpe el flujo sanguíneo y durante la operación puede perderse una gran cantidad de sangre. [[K7 s. 885]]</p>
${kl04fSekil('segment','¿Entre qué dos límites sitúa la lesión?', 'Los límites de los segmentos se muestran de forma esquemática. [[K7 s. 885–886]]')}
<p>La intervención aórtica puede deberse a disección, aneurisma, enfermedad oclusiva, traumatismo o coartación. [[K7 s. 885]] Que muchas lesiones puedan tratarse con stent elimina parte de las dificultades de la cirugía abierta. [[K7 s. 885]]</p>
<ul><li><b>Por encima de la pinza.</b> Si no se usa circulación extracorpórea, el ventrículo izquierdo se enfrenta de golpe a una resistencia alta y pueden aparecer hipertensión grave, isquemia miocárdica, insuficiencia ventricular o insuficiencia aórtica. [[K7 s. 885]]</li>
<li><b>Por debajo de la pinza.</b> La interrupción del flujo puede causar paraplejía por falta de riego medular, insuficiencia renal e infarto intestinal. [[K7 s. 885]]</li>
<li><b>Intervención urgente.</b> En el paciente crítico, la hipovolemia aguda puede acompañarse de cardiopatía, neumopatía y nefropatía previas, hipertensión o diabetes. [[K7 s. 885]]</li></ul></section>

<section class="wrap blk ders-sec" id="kl04f-dis"><h2>¿Qué camino sigue la disección?</h2>
<p class="intro">Cuando se desgarra la íntima, la sangre entra en la pared de la aorta; para decidir si se opera, lo fundamental es saber si está afectada la aorta ascendente. [[K7 s. 886]]</p>
${kl04fSekil('diseksiyon','Localice en el corte la luz verdadera y la vía dentro de la pared')}
<p>La necrosis quística de la media es una degeneración que predispone a la disección en muchos pacientes. [[K7 s. 886]] Este cambio, que aparece en trastornos hereditarios del tejido conjuntivo como los síndromes de Marfan o de Ehlers–Danlos, aumenta el riesgo. [[K7 s. 886]] También pueden ser punto de partida una hemorragia dentro de una placa ateromatosa o el sitio de canulación aórtica tras una cirugía cardiaca. [[K7 s. 886]]</p>
${kl04fSekil('sinif','Elija la vía de tratamiento según el inicio y la extensión','Stanford A afecta a la aorta ascendente (DeBakey I y II); Stanford B comienza distal a la arteria subclavia izquierda (DeBakey III). Las extensiones son esquemáticas. [[K7 s. 886]]')}
<ul><li><b>Ostio de una rama.</b> La disección puede ocluir el origen de cualquier arteria que nazca directamente de la aorta. [[K7 s. 886]]</li>
<li><b>Raíz aórtica.</b> Si la raíz está afectada, puede alterarse el cierre valvular y aparecer insuficiencia aórtica. [[K7 s. 886]]</li>
<li><b>Rotura hacia el exterior.</b> La apertura al pericardio puede causar taponamiento cardiaco y la apertura a la pleura, hemotórax. [[K7 s. 886]]</li></ul>
<p>La ecocardiografía transesofágica (ETE) es importante tanto para el diagnóstico como para valorar la extensión de la disección. [[K7 s. 886]] La hipertensión es frecuente y se piensa que el desgarro progresa por las fuerzas hemodinámicas de cizallamiento. [[K7 s. 886]]</p>
<p><b>En cuanto surge la sospecha</b>, se empieza a reducir el estrés sobre la pared aórtica tanto en la disección proximal como en la distal, y la presión sistólica suele bajarse a 90–120 mmHg. [[K7 s. 886]] Al nicardipino o al nitroprusiato intravenosos se añade esmolol u otro betabloqueante de acción más prolongada. [[K7 s. 886]] Administrado en monoterapia, el nitroprusiato puede aumentar la velocidad de ascenso de la presión (dP/dt), y el bloqueo beta reduce la fuerza de cizallamiento asociada a esa velocidad. [[K7 s. 886]]</p></section>

<section class="wrap blk ders-sec" id="kl04f-anev"><h2>Aneurisma: diámetro, dolor y signos de compresión</h2>
<p class="intro">En el aneurisma aórtico sin tratar, el mayor peligro es la hemorragia por rotura, y en la aorta abdominal el diámetro orienta sobre la probabilidad de rotura. [[K7 s. 887]]</p>
${kl04fSekil('anevrizma','¿Qué pregunta responden el diámetro y el dolor?','Los umbrales del eje son los datos del libro para el aneurisma abdominal; el dibujo del vaso es esquemático y 2,5 cm se muestra como punto medio del intervalo normal (2–3 cm). [[K7 s. 887]]')}
<p>El aneurisma es más frecuente en la aorta abdominal que en la torácica, y la gran mayoría de los casos se debe a aterosclerosis. [[K7 s. 887]] En el aneurisma torácico, la necrosis quística de la media es otra causa importante, y el aneurisma sifilítico afecta característicamente a la aorta ascendente. [[K7 s. 887]] Las enfermedades del tejido conjuntivo y el traumatismo también figuran en la etiología. [[K7 s. 887]]</p>
<ul><li><b>Válvula y vía aérea.</b> La dilatación de la raíz produce con frecuencia insuficiencia aórtica, y al crecer el aneurisma torácico superior la tráquea o los bronquios pueden comprimirse o desplazarse. [[K7 s. 887]] Pueden aparecer hemoptisis y síndrome de la vena cava superior. [[K7 s. 887]]</li>
<li><b>Voz y dificultad técnica.</b> La compresión del nervio laríngeo recurrente izquierdo causa ronquera y parálisis de la cuerda vocal izquierda. [[K7 s. 887]] La distorsión de la anatomía puede dificultar la intubación traqueal o endobronquial y la canulación de la vena yugular interna y de la subclavia. [[K7 s. 887]]</li>
<li><b>Seudoaneurisma.</b> La íntima y la media están desgarradas, y la capa externa que contiene la sangre la forman solo la adventicia o un coágulo. [[K7 s. 887]]</li></ul>
<p>Cuando la anatomía lo permite se prefiere el stent intravascular, de menor riesgo, y el injerto protésico mediante cirugía abierta se usa con menos frecuencia. [[K7 s. 887]] El libro sitúa la mortalidad quirúrgica en torno al 2–5% en pacientes de bajo riesgo y por encima del 50% si ya hay fuga o rotura. [[K7 s. 887]]</p></section>

<section class="wrap blk ders-sec" id="kl04f-diger"><h2>Distinga oclusión, traumatismo y coartación</h2>
<p class="intro">Para hallar el sitio donde se altera el flujo, se mira la bifurcación en la aterosclerosis, el final del cayado en el traumatismo cerrado y el conducto arterioso en la coartación. [[K7 s. 887–888]]</p>
${kl04fSekil('diger','Del mecanismo al hallazgo distintivo','El vaso azul muestra la arteria pulmonar y las vías verdes discontinuas, la circulación colateral. [[K7 s. 887–888]]')}
<ul><li><b>Enfermedad oclusiva.</b> La aterosclerosis suele ser generalizada y afecta también a las arterias cerebrales, coronarias y renales. [[K7 s. 887]] Puede colocarse un stent o realizarse una derivación aortobifemoral con injerto mediante cirugía abierta, y puede ser necesaria además una tromboendarterectomía proximal. [[K7 s. 887–888]]</li>
<li><b>Traumatismo.</b> Tanto las lesiones penetrantes como las cerradas pueden causar hemorragia masiva y requerir cirugía urgente. [[K7 s. 888]] La lesión penetrante suele ser evidente, mientras que la cerrada puede pasar inadvertida si no se sospecha ni se investiga. [[K7 s. 888]]</li>
<li><b>Diagnóstico en el traumatismo.</b> En una caída desde altura o en un accidente en que el conductor golpea el tórax contra el volante, el daño va desde un desgarro parcial hasta la rotura completa de la aorta. [[K7 s. 888]] El hallazgo inicial más constante es el ensanchamiento del mediastino en la radiografía de tórax, y el diagnóstico definitivo puede establecerse con TC, RM o ETE. [[K7 s. 888]]</li>
<li><b>Coartación.</b> En el tipo preductal (infantil) de esta estenosis congénita suelen coexistir otras cardiopatías. [[K7 s. 888]] En el tipo posductal pueden desarrollarse colaterales desde las arterias mamaria interna, subescapular y torácica lateral hacia las arterias intercostales. [[K7 s. 888]]</li>
<li><b>Hallazgos posductales.</b> Suele haber hipertensión en la mitad superior del cuerpo y puede acompañarse de insuficiencia del ventrículo izquierdo. [[K7 s. 888]] Los vasos colaterales intercostales dilatados pueden producir muescas costales en la radiografía de tórax. [[K7 s. 888]]</li></ul></section>

<section class="wrap blk ders-sec" id="kl04f-ark"><h2>Preparación para la reparación de la aorta ascendente y del cayado</h2>
<p class="intro">En la aorta ascendente, el plan anestésico viene determinado por el pinzamiento prolongado y la gran pérdida de sangre; en el cayado, por la protección del cerebro durante la parada circulatoria. [[K7 s. 889]]</p>
${kl04fSekil('proksimal','Plan de CEC y protección según la zona quirúrgica','El circuito de CEC es esquemático: la sangre venosa pasa al reservorio, atraviesa la bomba y el oxigenador y vuelve al paciente por la cánula arterial. En el libro solo figuran la meta de 15 °C y la de EEG plano; el inicio a 37 °C y la curva de enfriamiento son esquemáticos. [[K7 s. 889]]')}
<ul><li><b>Monitorización y hemorragia.</b> La anestesia es similar a la de otras cirugías cardiacas con CEC, y la ETE es especialmente valiosa. [[K7 s. 889]] El ácido épsilon-aminocaproico o el ácido tranexámico pueden reducir la pérdida de sangre. [[K7 s. 889]] <a href="#/dersler/klinik/04b">ETE perioperatoria y monitorización</a></li>
<li><b>Elección de la cánula.</b> Elija el lado de la canulación radial según la posibilidad de que se pince la arteria subclavia o la braquiocefálica. [[K7 s. 889]] En la disección, la cánula arterial de la CEC que devuelve la sangre al paciente se coloca en la arteria femoral. [[K7 s. 889]]</li>
<li><b>Presión y frecuencia.</b> La presión puede ajustarse con precisión con nicardipino o nitroprusiato y, en la disección, también se aplica bloqueo beta. [[K7 s. 889]] Se evita la bradicardia porque empeora la insuficiencia aórtica concomitante. [[K7 s. 889]]</li>
<li><b>Cayado y cerebro.</b> El libro describe el enfriamiento hasta 15 °C y una infusión de fármaco que mantenga el EEG isoeléctrico. [[K7 s. 889]] También se usan con frecuencia metilprednisolona o dexametasona, manitol y fenitoína, pero la evidencia de eficacia de estas medidas es muy limitada. [[K7 s. 889]]</li>
<li><b>Recalentamiento.</b> Un recalentamiento prolongado probablemente contribuya a la pérdida excesiva de sangre, frecuente tras la CEC. [[K7 s. 889]]</li></ul></section>

<section class="wrap blk ders-sec" id="kl04f-toraks"><h2>Monitorización y acceso quirúrgico en la aorta torácica descendente</h2>
<p class="intro">A la aorta descendente se accede por toracotomía izquierda y puede ser necesario pinzar también la arteria subclavia izquierda, por lo que para monitorizar la presión arterial se elige la arteria radial derecha. [[K7 s. 889–890]]</p>
${kl04fSekil('radyal','¿Dónde se monitoriza la presión proximal a la pinza?','Los trazados de presión son esquemáticos y no muestran valores numéricos. [[K7 s. 890]]')}
${kl04fSekil('radyal_res', KL04F_RESIM.radyal_res.baslik)}
<p>Si la lesión se limita a la aorta torácica descendente, puede hacerse una toracotomía izquierda sin CEC. [[K7 s. 889–890]] El cirujano puede limitarse a pinzar y reparar, o colocar un cortocircuito (shunt) temporal recubierto de heparina entre el vértice del ventrículo izquierdo y la arteria femoral. [[K7 s. 889–891]] La otra opción es una CEC parcial desde la aurícula derecha a la arteria femoral, y el stent, en un caso adecuado, puede evitar una intervención abierta compleja. [[K7 s. 890]]</p>
<ul><li><b>Campo visual.</b> Si la lesión llega a la aorta abdominal se necesita una incisión toracoabdominal, y la ventilación unipulmonar facilita claramente la visión quirúrgica. [[K7 s. 890]] Puede hacer falta un tubo de doble luz o un bloqueador bronquial con un tubo traqueal estándar, y con la anatomía alterada la colocación correcta puede ser difícil incluso con un fibrobroncoscopio. [[K7 s. 890]]</li>
<li><b>Preparación para la hemorragia.</b> El acceso venoso adecuado y la monitorización intraoperatoria son esenciales; resultan útiles varios catéteres intravenosos de gran calibre (14 G), preferiblemente con un calentador de sangre. [[K7 s. 890]]</li>
<li><b>Recuperación de la sangre.</b> Para la autotransfusión se usa de forma rutinaria un recuperador de sangre. Puede ser útil un antifibrinolítico profiláctico y con frecuencia se añade ETE a la monitorización. [[K7 s. 890]]</li></ul>
<p><a href="#/dersler/fizik/06b">Vea cómo mide la presión la línea arterial.</a></p></section>

<section class="wrap blk ders-sec" id="kl04f-klemp"><h2>¿Qué cambia al colocar y al retirar la pinza?</h2>
<p class="intro">Colocar la pinza torácica dificulta que el ventrículo expulse la sangre hacia delante, y la mayor inestabilidad circulatoria se observa tras retirarla. [[K7 s. 890]]</p>
${kl04fSekil('klemp','Observe la presión y la respuesta ventricular a ambos lados de la pinza', 'Los trazados son esquemáticos; la línea discontinua indica el nivel previo al pinzamiento. El libro no da valores numéricos. [[K7 s. 890]]')}
<p><b>Antes del pinzamiento.</b> Si la función ventricular es buena, puede ser útil profundizar la anestesia justo antes, y para evitar una elevación excesiva de la presión suele hacer falta una infusión de vasodilatador. [[K7 s. 890]] Cuanto más distal está la pinza, más leve es su efecto hemodinámico, y el cortocircuito y la CEC parcial también reducen la carga. [[K7 s. 890]]</p>
<p><b>Durante el pinzamiento.</b> En quienes ya tienen disfunción ventricular o enfermedad coronaria pueden aparecer insuficiencia aguda del ventrículo izquierdo e isquemia miocárdica, y puede agravarse una insuficiencia aórtica existente. [[K7 s. 890]]</p>
<ul><li><b>Al liberar la pinza.</b> La hipotensión grave puede acompañarse, con menor frecuencia, de hiperpotasemia. [[K7 s. 890]]</li>
<li><b>Acidosis.</b> El libro indica que el bicarbonato sódico se administra con frecuencia de forma profiláctica y también en la acidosis metabólica grave (pH &lt;7,20) que persiste con la hipotensión. [[K7 s. 890–891]]</li>
<li><b>Transfusión masiva.</b> Si aparece hipocalcemia sintomática tras los hemoderivados citratados, puede hacer falta cloruro de calcio. [[K7 s. 891]]</li></ul></section>

<section class="wrap blk ders-sec" id="kl04f-kord"><h2>Mantenga el gradiente de presión que permite la perfusión medular</h2>
<p class="intro">La presión de perfusión medular se obtiene restando la presión del LCR a la presión arterial media. [[K7 s. 892]]</p>
${kl04fSekil('kord','¿Qué cambio estrecha el gradiente de perfusión?', 'PAM indica la presión arterial media, LCR el líquido cefalorraquídeo y PPM la presión de perfusión medular; las alturas de las columnas son esquemáticas. Los porcentajes de origen de la arteria de Adamkiewicz proceden del libro. [[K7 s. 891–892]]')}
${kl04fSekil('kord_res', KL04F_RESIM.kord_res.baslik)}
<p>Tras el pinzamiento torácico se ha descrito déficit neurológico transitorio en el 11% de los casos y paraplejía en el 6%. [[K7 s. 891]] Un pinzamiento de más de 30 min, una disección quirúrgica extensa y la operación urgente aumentan el riesgo. [[K7 s. 891]]</p>
<ul><li><b>Exploración clásica.</b> En el síndrome de la arteria espinal anterior se pierden la función motora y la sensibilidad al pinchazo, y se conservan la sensibilidad vibratoria y la propiocepción. [[K7 s. 891]]</li>
<li><b>Irrigación variable.</b> La médula recibe sangre de las arterias vertebrales y de la aorta torácica y abdominal, y una arteria anterior y dos posteriores descienden a lo largo de la médula. [[K7 s. 891]] En la región torácica superior, las arterias intercostales contribuyen tanto al sistema anterior como al posterior. [[K7 s. 891]] <a href="#/dersler/anatomi/03c">Anatomía de la médula espinal y las meninges</a></li>
<li><b>Arteria de Adamkiewicz.</b> La gran arteria toracolumbar única que nutre la arteria espinal anterior en la médula torácica inferior y lumbar no se identifica en todas las personas. [[K7 s. 891]] Cuando existe, casi siempre nace del lado izquierdo y puede lesionarse en la disección quirúrgica o quedar sin flujo por la pinza aórtica. [[K7 s. 891]]</li></ul>
<table class="kl04f-tablo"><caption>Nivel de origen aórtico de la arteria de Adamkiewicz [[K7 s. 891]]</caption><thead><tr><th scope="col">Origen</th><th scope="col">Distribución descrita</th></tr></thead><tbody><tr><th scope="row">T5–T8</th><td>15% [[K7 s. 891]]</td></tr><tr><th scope="row">T9–T12</th><td>60% [[K7 s. 891]]</td></tr><tr><th scope="row">L1–L2</th><td>25% [[K7 s. 891]]</td></tr></tbody></table>
<p>La variabilidad de los vasos dificulta prever la aparición y el tipo del déficit. [[K7 s. 891]] Puede ser útil monitorizar los potenciales evocados motores y somatosensoriales, y los factores más importantes para evitar la paraplejía son la técnica quirúrgica y la rapidez. [[K7 s. 891]]</p>
<p>El cortocircuito temporal recubierto de heparina o la CEC parcial con hipotermia reducen la frecuencia de paraplejía, hipertensión e insuficiencia ventricular al mantener la perfusión distal. [[K7 s. 891]] La heparinización necesaria en la CEC parcial aumenta la pérdida de sangre, mientras que el cortocircuito apicofemoral recubierto de heparina no exige heparina sistémica. [[K7 s. 891]]</p>
<p>La metilprednisolona, la hipotermia leve, el manitol y el drenaje de LCR son otros métodos que pueden proteger la médula. [[K7 s. 891–892]] Al corregir la hipertensión por encima de la pinza, una caída excesiva de la presión por debajo puede dejar sin flujo suficiente la médula que se quiere proteger. [[K7 s. 892]]</p></section>

<section class="wrap blk ders-sec" id="kl04f-abd"><h2>Nivel de pinzamiento en la aorta abdominal y riesgo renal</h2>
<p class="intro">Que al colocar la pinza infrarrenal se observen muy pocos cambios circulatorios no indica que se conserve el flujo sanguíneo renal. [[K7 s. 892–893]]</p>
${kl04fSekil('abdomen','De la intervención al nivel de pinzamiento y al efecto en los órganos','Los niveles de pinzamiento se nombran en relación con las arterias celíaca y renales; el dibujo es esquemático. [[K7 s. 892–893]]')}
${kl04fSekil('abdomen_res', KL04F_RESIM.abdomen_res.baslik)}
<p>En la cirugía abierta, se puede acceder a la aorta por vía transperitoneal anterior o retroperitoneal anterolateral. [[K7 s. 892]] Por lo general se administra heparina antes del pinzamiento, y la presión arterial puede monitorizarse de forma invasiva en cualquiera de las dos extremidades superiores. [[K7 s. 892]]</p>
<ul><li><b>Necesidad de líquidos.</b> La incisión amplia y la disección retroperitoneal extensa elevan la necesidad de líquidos por encima de lo que explicaría la pérdida de sangre. [[K7 s. 892–893]] La reposición puede guiarse con la presión venosa central o, mejor, con la monitorización no invasiva del volumen sistólico o con ETE. [[K7 s. 893]]</li>
<li><b>Insuficiencia renal aguda.</b> La operación urgente, el pinzamiento prolongado y los periodos largos de hipotensión aumentan el riesgo, y quienes ya tienen nefropatía son especialmente sensibles. [[K7 s. 892]] La reducción del flujo renal que causa la pinza infrarrenal puede contribuir a la insuficiencia renal posoperatoria. [[K7 s. 893]]</li>
<li><b>Límites de los fármacos.</b> Se han probado la infusión de manitol a 0,5 g/kg antes del pinzamiento, la furosemida y el fenoldopam o la dopamina a dosis bajas, sin pruebas convincentes de que mejoren los resultados renales. [[K7 s. 892]] Ni la anestesia epidural ni el bloqueo del sistema renina–angiotensina evitan el descenso del flujo renal con la pinza infrarrenal. [[K7 s. 893]]</li>
<li><b>Analgesia y anticoagulación.</b> En algunos centros, añadir anestesia epidural continua a la anestesia general reduce la necesidad de anestésico general y proporciona una analgesia posoperatoria eficaz. [[K7 s. 893]] En la heparinización sistémica preocupa la paraplejía por hematoma epidural. [[K7 s. 893]]</li></ul>
<p>En los estudios que recoge el libro, cuando el catéter se colocó de forma atraumática con suficiente antelación a la heparinización y se retiró tras revertir la anticoagulación, no se observó un aumento del riesgo de hematoma neuroaxial. [[K7 s. 893]]</p></section>

<section class="wrap blk ders-sec" id="kl04f-sonra"><h2>Ventilación y vigilancia tras la reparación</h2>
<p class="intro">Tras la reparación torácica abierta, la mayoría de los pacientes siguen intubados, y en los cuidados iniciales lo prioritario es mantener estable la circulación y vigilar la hemorragia. [[K7 s. 893]]</p>
${kl04fSekil('derlenme','Elija la reparación realizada y compare la ventilación prevista','Los tiempos son los intervalos que da el libro. [[K7 s. 893]]')}
<p>Tras la cirugía abierta de la aorta ascendente, el cayado o la aorta torácica, la ventilación mecánica suele durar 1–24 h. [[K7 s. 893]] En la intervención abdominal abierta es posible extubar al final de la operación, mientras que en el paciente con stent puede no ser necesaria la intubación desde el principio. [[K7 s. 893]]</p></section>

<section class="wrap blk ders-sec" id="kl04f-p1"><h2>Part I · Verdadero–falso múltiple</h2><p>Valore cada afirmación por separado.</p>
<div class="viz"><div data-viz="mtf" data-q="kl04f-1"></div></div>
<div class="viz"><div data-viz="mtf" data-q="kl04f-2"></div></div>
<div class="viz"><div data-viz="mtf" data-q="kl04f-3"></div></div></section>

<section class="wrap blk ders-sec" id="kl04f-p2"><h2>Part II · SOE 3 · Anestesia clínica</h2>
<div class="card soe-soru"><span class="tag clin">Apertura del caso</span><p>En la reparación de la aorta torácica descendente no se utiliza ningún cortocircuito y hay pinzas por encima y por debajo de la lesión. [[K7 s. 890]] Cuando el cirujano está a punto de retirar la pinza, ¿qué cambio circulatorio espera y cómo se prepara?</p></div>
<h3>Esquema de respuesta</h3><ol class="iskelet">
<li>Primero explico qué muestra la presión radial derecha: puede haber hipertensión por encima de la pinza e hipotensión por debajo. [[K7 s. 890]]</li>
<li>El periodo más inestable es tras la liberación: la poscarga disminuye y a la hemorragia se suma el efecto vasodilatador de los metabolitos ácidos que vuelven del tejido isquémico. [[K7 s. 890]]</li>
<li>Administro volumen, reduzco la profundidad anestésica, planifico con el cirujano una liberación parcial o lenta y, si hace falta, doy un bolo de vasopresor. [[K7 s. 890–891]]</li>
<li>Valoro la posibilidad de hiperpotasemia, la acidosis metabólica grave que persiste con la hipotensión y la hipocalcemia sintomática tras una transfusión masiva de hemoderivados citratados. [[K7 s. 890–891]]</li></ol>
<div class="note"><b>Dibuje/Explique.</b> Dibuje los dos lados de la pinza, muestre con flechas separadas cómo cambia la presión a cada lado con la pinza cerrada y explique los tres factores que reducen la presión sistémica al liberarla. [[K7 s. 890]]</div>
<h3>Posibles preguntas adicionales</h3><ul><li>¿Qué hallazgos motores y sensitivos sugieren un síndrome de la arteria espinal anterior? [[K7 s. 891]]</li><li>¿Qué gradiente de presión puede modificar el drenaje de LCR? [[K7 s. 892]]</li><li>¿Por qué un cambio hemodinámico leve tras el pinzamiento infrarrenal no garantiza que se preserve la perfusión renal? [[K7 s. 892–893]]</li></ul></section>
<section class="wrap blk ders-sec" id="kl04f-ozet"><h2>Resumen</h2><ul class="ozet">
<li>En la disección, la afectación de la aorta ascendente determina la orientación del tratamiento, y se empieza a reducir el estrés sobre la pared en cuanto surge la sospecha. [[K7 s. 886]]</li>
<li>Al colocar la pinza aumenta la poscarga del corazón, y al liberarla hay que prepararse para la hipotensión. [[K7 s. 890]]</li>
<li>La presión arterial distal y la presión del LCR determinan conjuntamente la perfusión medular, y el flujo sanguíneo renal puede disminuir incluso con la pinza infrarrenal. [[K7 s. 892–893]]</li></ul>
<div data-viz="tamam" data-modul="klinik" data-bolum="04f"></div>
<nav class="ders-gec" aria-label="Entre lecciones"><a href="#/dersler/klinik/04e">← Cirugía cardiaca pediátrica, trasplante cardiaco y enfermedades del pericardio</a><a href="#/dersler/klinik/04g">Siguiente: NORA cardiaca, cirugía carotídea y cardioversión →</a></nav></section>`
};
