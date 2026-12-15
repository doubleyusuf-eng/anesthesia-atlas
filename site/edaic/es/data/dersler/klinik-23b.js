VERI.sorular = VERI.sorular || {};
VERI.sorular['kl23b-1'] = {
  no: 1, kagit: 'Paper B · Anestesia clínica', kok: 'Evalúe el abordaje interescalénico en la cirugía de hombro.', kaynak: '[[K7 s. 1876–1881]]',
  onermeler: [
    {t:'El nervio cubital es uno de los nervios que se bloquean con mayor intensidad.', d:false, n:'Las fibras C8 y T1 del nervio cubital suelen quedar respetadas. [[K7 s. 1876]]'},
    {t:'El bloqueo interescalénico bilateral está absolutamente contraindicado.', d:true, n:'El nervio frénico ipsilateral se afecta casi siempre con el bloqueo, y su aplicación bilateral está absolutamente contraindicada. [[K7 s. 1878]]'},
    {t:'El síndrome de Horner se debe al bloqueo del nervio laríngeo recurrente.', d:false, n:'El síndrome de Horner aparece por el bloqueo de las fibras simpáticas que van al ganglio cervicotorácico. [[K7 s. 1878]]'},
    {t:'La probabilidad de bloqueo frénico aumenta a medida que crece el volumen inyectado.', d:true, n:'Cuanto mayor es el volumen administrado en el espacio interescalénico, más probable es que se bloquee también el nervio frénico. [[K7 s. 1881]]'},
    {t:'Para la anestesia quirúrgica de todo el hombro, el nervio intercostobraquial puede darse por bloqueado con certeza.', d:false, n:'El nervio intercostobraquial, de origen T2, a menudo debe bloquearse por separado. [[K7 s. 1878]]'}
  ]
};
VERI.sorular['kl23b-2'] = {
  no: 2, kagit: 'Paper B · Anestesia clínica', kok: 'Compare las estructuras que se ven por encima y por debajo de la clavícula.', kaynak: '[[K7 s. 1883–1888]]',
  onermeler: [
    {t:'En el corte supraclavicular, el plexo suele situarse posterolateral a la arteria subclavia.', d:true, n:'El grupo de discos hipoecoicos se observa inmediatamente superficial y posterolateral a la arteria. [[K7 s. 1883]]'},
    {t:'El movimiento respiratorio ayuda a distinguir la pleura de la primera costilla contigua.', d:true, n:'Junto a la primera costilla, la pleura se mueve con la respiración. [[K7 s. 1883]]'},
    {t:'En el corte infraclavicular, el fascículo lateral se ve caudal a la arteria.', d:false, n:'El fascículo lateral se sitúa en posición cefálica y el medial en posición caudal. [[K7 s. 1888]]'},
    {t:'El objetivo del catéter perineural infraclavicular está detrás de la arteria axilar.', d:true, n:'El catéter se coloca entre la arteria axilar y el fascículo posterior. [[K7 s. 1888]]'},
    {t:'El bloqueo infraclavicular respeta el territorio intercostobraquial T2.', d:true, n:'El bloqueo a nivel de los fascículos no abarca el nervio intercostobraquial. [[K7 s. 1885]]'}
  ]
};
VERI.sorular['kl23b-3'] = {
  no: 3, kagit: 'Paper B · Anestesia clínica', kok: 'Valore las afirmaciones sobre la cobertura y la técnica del abordaje axilar.', kaynak: '[[K7 s. 1889–1892]]',
  onermeler: [
    {t:'El nervio axilar se origina distalmente al punto de inyección del bloqueo axilar.', d:false, n:'El nervio axilar suele quedar respetado porque se origina proximalmente al lugar de inyección. [[K7 s. 1889]]'},
    {t:'La compartimentación fascial puede hacer necesarias varias inyecciones independientes.', d:true, n:'La fascia que rodea los nervios terminales puede limitar el acceso del fármaco a los demás nervios. [[K7 s. 1889–1891]]'},
    {t:'El nervio musculocutáneo termina como nervio cutáneo lateral del antebrazo.', d:true, n:'Esta continuidad obliga a bloquear también el nervio musculocutáneo en la cirugía de la cara lateral del antebrazo. [[K7 s. 1892]]'},
    {t:'El catéter axilar proporciona mejor analgesia que la infusión infraclavicular.', d:false, n:'La infusión infraclavicular proporciona mejor analgesia. [[K7 s. 1891]]'},
    {t:'Las venas pequeñas lesionadas por la aguja pueden permitir el paso del anestésico local a la circulación.', d:true, n:'La densa red vascular de la axila conlleva este riesgo de absorción. [[K7 s. 1891]]'}
  ]
};

const KL23B_OKUMA = {
  dallar: [
    'En el borde lateral del pectoral menor, del fascículo lateral sale la rama lateral hacia el nervio mediano y el fascículo continúa como nervio musculocutáneo. [[K7 s. 1875]]',
    'A ese mismo nivel, el fascículo medial da su rama medial al nervio mediano y continúa como nervio cubital. [[K7 s. 1875]]',
    'El nervio axilar es una rama colateral importante del fascículo posterior, que se continúa como nervio radial. [[K7 s. 1875]]',
    'El anestésico local se deposita a lo largo del plexo según el efecto deseado: el nivel interescalénico para el hombro y el húmero proximal; los niveles supraclavicular, infraclavicular y axilar para las intervenciones distales a la mitad del húmero. [[K7 s. 1875]]'
  ],
  halkalar: [
    'En el eje corto, los tres anillos oscuros de borde brillante entre los músculos escalenos anterior y medio pueden ser las raíces C5, C6 y C7. [[K7 s. 1879]] Según esta lectura, el espacio elegido para la analgesia del hombro queda entre C5 y C6, las dos raíces más cercanas a la superficie. [[K7 s. 1879]]',
    'Una segunda explicación de la misma imagen es que en el corte se vean la raíz C5 y dos radículas distintas de C6. [[K7 s. 1879]] Por tanto, contar tres anillos separados no implica por sí solo que se vean tres raíces espinales distintas. [[K7 s. 1879]]',
    'Con menor frecuencia, los tres anillos del corte corresponden a los troncos superior, medio e inferior. [[K7 s. 1879]] Si hace falta determinar su identidad anatómica, se puede seguir la continuación de las estructuras en sentido proximal, aunque el libro señala que este seguimiento no es necesario de forma rutinaria. [[K7 s. 1879]]'
  ],
  yayilim: [
    'Para la analgesia tras la cirugía de hombro puede bastar un volumen de tan solo 10 mL si la ecografía muestra que el anestésico llega a los nervios diana. [[K7 s. 1881]]',
    'Para la anestesia quirúrgica, el libro indica 20–30 mL como volumen de uso frecuente. [[K7 s. 1881]] A medida que aumenta el volumen, también crece la probabilidad de afectar al nervio frénico ipsilateral. [[K7 s. 1881]]'
  ],
  pencere: [
    'Localice la arteria subclavia y reconozca la primera costilla siguiendo la línea brillante justo por debajo de la arteria. [[K7 s. 1883]] La pleura junto a la costilla se mueve con la respiración. [[K7 s. 1883]]',
    'Los discos oscuros superficiales y posterolaterales a la arteria recuerdan un racimo de uvas. [[K7 s. 1883]] Aunque la anatomía puede variar, los discos suelen ser las divisiones anterior y posterior de los troncos superior, medio e inferior. [[K7 s. 1883–1884]]',
    'Se ha descrito como importante objetivo de inyección el bolsillo en ángulo delimitado por la arteria, el plexo y la primera costilla. [[K7 s. 1885]] Se ha sugerido que mantener el fármaco en este bolsillo podría lograr la anestesia quirúrgica de la extremidad superior y reducir la frecuencia de bloqueo frénico. [[K7 s. 1885]]'
  ],
  kose: [
    'El borde superior de la primera costilla se ve justo por debajo de la arteria y forma el límite óseo del bolsillo en ángulo. [[K7 s. 1883–1885]]',
    'La arteria subclavia se reconoce con facilidad; la aguja se avanza hacia el plexo con la punta en el lado externo de la arteria. [[K7 s. 1883–1885]]',
    'Las divisiones anterior y posterior de los troncos superior, medio e inferior pueden formar un haz posterolateral a la arteria. [[K7 s. 1883–1884]]',
    'La aguja en plano avanza de posterolateral a anteromedial; una vez visible la punta, se aspira y se inyecta el fármaco de forma gradual mientras se observa su difusión alrededor del plexo. [[K7 s. 1884–1885]]'
  ],
  secim: [
    'Evalúe conjuntamente las zonas óseas y cutáneas del hombro. [[K7 s. 1876–1878]] El bloqueo interescalénico se dirige al hombro y al húmero proximal, pero el nervio cutáneo supraclavicular se origina en C3–C4. [[K7 s. 1876]] Cuando se desea anestesia quirúrgica de todo el hombro, puede ser necesario un bloqueo adicional de este nervio y del nervio intercostobraquial T2. [[K7 s. 1878]]',
    'En la cirugía de codo, el abordaje supraclavicular puede proporcionar una anestesia intensa, pero las fibras del tronco inferior pueden quedar fuera del área de difusión del fármaco. [[K7 s. 1881–1882]] La rama distal que se respeta con más frecuencia es el nervio cubital. [[K7 s. 1881]] En lugar de examinar el plexo en un solo corte, se recomienda seguirlo con la sonda en dirección cefálica y caudal para identificar el tronco inferior y asegurar que el anestésico llegue a este objetivo. [[K7 s. 1881]]',
    'En una intervención distal al codo, si además de la anestesia quirúrgica se busca analgesia continua, el bloqueo a nivel de los fascículos puede servir para ambos fines. [[K7 s. 1885–1888]] El espacio de inyección entre la arteria axilar y el fascículo posterior es también el objetivo del catéter, y la infusión en ese punto proporciona mejor analgesia que en las otras dos localizaciones distales del catéter. [[K7 s. 1888]]',
    'En el abordaje axilar, si el campo quirúrgico se extiende por la cara externa del antebrazo, localizar los nervios terminales alrededor de la arteria puede no ser suficiente. [[K7 s. 1889–1892]] Como el nervio musculocutáneo se origina más arriba, la inyección habitual lo respeta, y su rama terminal, que lleva la sensibilidad de la cara lateral del antebrazo, entra en el campo quirúrgico. [[K7 s. 1889–1892]] Por ello debe visualizarse y bloquearse por separado entre los músculos. [[K7 s. 1891–1892]]'
  ],
  kordlar: [
    'Localice la arteria axilar en el eje corto y describa la posición de los fascículos respecto a este vaso. [[K7 s. 1887–1888]]',
    'La vena axilar también se reconoce en el corte transversal junto a la arteria. [[K7 s. 1888]]',
    'En el corte parasagital, el fascículo lateral aparece como un haz hiperecoico en el lado cefálico de la arteria axilar. [[K7 s. 1887–1888]]',
    'En el mismo corte, el fascículo medial se ve en el lado caudal de la arteria axilar. [[K7 s. 1888]]',
    'El fascículo posterior está detrás de la arteria, y para la inyección se apunta al espacio entre la arteria y este fascículo. [[K7 s. 1888]]'
  ],
  pozisyon: [
    'El paciente se coloca en decúbito supino con la cabeza girada hacia el lado contrario a la intervención. [[K7 s. 1891]]',
    'El brazo se lleva a 90° de abducción o se coloca la mano del lado operado detrás de la cabeza. [[K7 s. 1891]]',
    'En la axila se palpa el pulso arterial y se marca su posición como referencia para la exploración ecográfica. [[K7 s. 1891]]'
  ]
};
const kl23bSekilNotu = {
  dallar:'Plexo esquemático: las divisiones posteriores y el fascículo posterior detrás de la arteria se dibujan en tono pálido. Raíces, troncos, divisiones, fascículos y ramas [[K7 s. 1874–1875]].',
  halkalar:'Vista ecográfica esquemática en eje corto (sonda lineal, aguja en plano desde lateral); ✱ objetivo para la analgesia del hombro. [[K7 s. 1879–1881]]',
  yayilim:'El corte representa de forma cualitativa la extensión de la difusión y el volumen con el que el anestésico alcanza el nervio frénico. El libro no especifica ningún umbral. El libro señala que el bloqueo interescalénico bien realizado bloquea casi siempre el nervio frénico ipsilateral, y que con algunas técnicas ecográficas de bajo volumen esto ocurre con menor frecuencia. [[K7 s. 1878]] Los volúmenes (10 mL, 20–30 mL) proceden del libro. [[K7 s. 1881]]',
  pencere:'Vista ecográfica esquemática en eje corto (aguja en plano desde lateral). [[K7 s. 1883–1885]]',
  kose:'Corte esquemático que muestra la dirección de la aguja y los límites del bolsillo en ángulo. [[K7 s. 1884–1885]]',
  kordlar:'El corte esquemático en color muestra la posición de los fascículos respecto a la arteria. [[K7 s. 1888]]',
  secim:'Esquema: la línea discontinua roja indica el nervio que suele quedar respetado, y la naranja el que puede requerir bloqueo adicional o no se bloquea de forma fiable. [[K7 s. 1876–1892]]'
};
const kl23bSekil = (id, ad) => `<div class="viz kl23b-sekil"><div class="viz-head"><h3>${ad}</h3></div><div data-viz="kl23b_${id}">${KL23B_OKUMA[id].map(s => '<p>'+s+'</p>').join('')}</div><p class="viz-cap" aria-live="polite"></p>${kl23bSekilNotu[id] ? '<p class="viz-foot">'+kl23bSekilNotu[id]+'</p>' : ''}</div>`;
const kl23bNav = [['anatomi','Plexo'],['interskalen','Interescalénico'],['supra','Supraclavicular'],['infra','Infraclavicular'],['aksiller','Axilar'],['secim','Elección del bloqueo'],['p1','Part I'],['p2','Part II'],['ozet','Resumen']];

SAYFALAR['dersler/klinik/23b'] = {
  grup:'dersler', eyebrow:'Anestesia clínica · Capítulo 23 · Lección 23b',
  baslik:'Bloqueos del plexo braquial (interescalénico, supraclavicular, infraclavicular, axilar)',
  lede:'En las intervenciones de hombro y húmero proximal se accede al plexo en el cuello; en la cirugía del codo y distal a él puede elegirse la región clavicular o la axila. [[K7 s. 1875–1876]] [[K7 s. 1881]] [[K7 s. 1885]] [[K7 s. 1889]]',
  html:`
<nav class="wrap ders-nav" aria-label="En esta lección">${kl23bNav.map(([id,ad])=>'<button type="button" data-scroll="kl23b-'+id+'">'+ad+'</button>').join('')}</nav>
<section class="wrap blk ders-sec" id="kl23b-anatomi"><h2>De la raíz al nervio terminal</h2>
<p class="intro">Las ramas anteriores de los nervios espinales C5–C8 y T1, que salen por los agujeros intervertebrales, forman el plexo braquial; la contribución de C4 y T2 suele ser escasa o inexistente. [[K7 s. 1874]]</p>
${kl23bSekil('dallar','Seleccione un fascículo y siga sus dos ramas')}
<ol><li><b>Espacio interescalénico.</b> Las raíces se unen entre los músculos escalenos anterior y medio y forman tres troncos, llamados superior, medio e inferior según su posición vertical. [[K7 s. 1874]]</li>
<li><b>Primera costilla y clavícula.</b> Cada tronco pasa bajo la clavícula al cruzar el borde lateral de la primera costilla y se divide en una división anterior y otra posterior. [[K7 s. 1874]]</li>
<li><b>Por debajo de la clavícula.</b> Las fibras de las divisiones se reúnen de nuevo y forman los fascículos lateral, medial y posterior, denominados según su relación con la arteria axilar. [[K7 s. 1874–1875]]</li></ol>
<p>El nivel del plexo en el que se deposita el anestésico local depende del campo quirúrgico. [[K7 s. 1875]] El abordaje interescalénico se dirige al hombro y al húmero proximal; los otros tres abordajes, a las intervenciones distales a la mitad del húmero. [[K7 s. 1875]]</p>
<a href="#/dersler/anatomi/04b">Anatomía 04b · Formación del plexo braquial y sus relaciones</a></section>

<section class="wrap blk ders-sec" id="kl23b-interskalen"><h2>Bloqueo interescalénico · Hombro y brazo</h2>
<p class="intro">El bloqueo es más intenso en las raíces C5–C7, y el nervio cubital, de origen C8–T1, suele quedar respetado. [[K7 s. 1876]] Por ello, el abordaje interescalénico no es adecuado para las intervenciones a nivel del codo o distales a él. [[K7 s. 1876]]</p>
${kl23bSekil('yayilim','Compare el volumen para analgesia o anestesia quirúrgica')}
<h3>¿Qué zonas del hombro se valoran por separado?</h3>
<p>Para la anestesia quirúrgica de todo el hombro suele ser necesario bloquear por separado el nervio supraclavicular (C3–C4) y el nervio intercostobraquial (T2). [[K7 s. 1878]] Para la analgesia tras la reducción y fijación de la clavícula puede hacer falta además un bloqueo del plexo cervical que abarque la rama cutánea supraclavicular. [[K7 s. 1876]] El bloqueo interescalénico continuo proporciona una analgesia potente tras la cirugía de hombro. [[K7 s. 1878]]</p>
<h3>Del nivel del cricoides al espacio diana</h3>
<ol><li>Con el paciente en decúbito supino y la cabeza girada al lado contrario como máximo 30°, palpe el espacio interescalénico a nivel del cartílago cricoides (C6). [[K7 s. 1878–1879]] La vena yugular externa suele cruzar el surco a este nivel. [[K7 s. 1878]] Pedir al paciente que levante y gire la cabeza contra resistencia puede marcar los bordes musculares. [[K7 s. 1878]]</li>
<li>Una vez identificados el músculo esternocleidomastoideo y el surco, coloque la sonda lineal de alta frecuencia perpendicular al trayecto de los músculos escalenos para visualizar el plexo y los dos músculos en eje corto. [[K7 s. 1879]] El esternocleidomastoideo se adelgaza en superficie hacia su borde posterior, y la arteria carótida y la vena yugular interna pueden verse por delante del músculo escaleno anterior. [[K7 s. 1879–1880]]</li>
<li>Los tres anillos hipoecoicos de borde hiperecoico suelen corresponder a las raíces C5, C6 y C7 o a la raíz C5 y dos radículas de C6. [[K7 s. 1879]] Con menor frecuencia se ven los tres troncos, y la identidad de las estructuras puede determinarse, si hace falta, siguiéndolas en sentido proximal. [[K7 s. 1879]] Para la analgesia del hombro, el objetivo es el espacio entre los dos nervios más superficiales (por lo general C5 y C6). [[K7 s. 1879]]</li>
<li>Por lo general se usa la técnica en plano, y para confirmar el objetivo puede emplearse una aguja aislada conectada a un neuroestimulador. [[K7 s. 1879]] La aguja, que se introduce justo por el lado posterolateral de la sonda, avanza en dirección anteromedial paralela al haz de ultrasonidos. [[K7 s. 1880]]</li>
<li>Mientras la aguja atraviesa el músculo escaleno medio y su fascia anterior hasta llegar al surco, deben verse tanto la punta como el cuerpo durante todo el procedimiento. [[K7 s. 1881]] Para dejar sitio al movimiento de la mano, se puede girar un poco al paciente de lado, con el lado operado hacia arriba, o apoyar la cabeza y el hombro del lado de la intervención con campos doblados. [[K7 s. 1881]]</li></ol>
${kl23bSekil('halkalar','Cambie las posibles correspondencias de los tres anillos')}
<div class="viz kl23b-sekil"><div class="viz-head"><h3>Posición del paciente para el bloqueo interescalénico y colocación de la sonda</h3></div><div data-viz="kl23b_interskalen_poz"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">El borde posterior del esternocleidomastoideo a nivel del cricoides C6, la vena yugular externa, la sonda lineal transversal y la inserción de la aguja en plano desde el lado posterolateral son esquemáticos. [[K7 s. 1878–1880]]</p></div>
<h3>Selección del paciente y difusión no deseada</h3>
<ul><li><b>Contraindicaciones.</b> La negativa del paciente, la infección en el punto de entrada, la coagulopatía grave y la alergia al anestésico local son contraindicaciones. [[K7 s. 1878]] El bloqueo interescalénico bilateral está absolutamente contraindicado. [[K7 s. 1878]]</li>
<li><b>Diafragma.</b> El nervio frénico ipsilateral se bloquea casi siempre; con la técnica de estimulación el bloqueo es completo, y con algunas técnicas ecográficas de bajo volumen puede ser más limitado. [[K7 s. 1878]] En la enfermedad pulmonar grave o con parálisis previa del nervio frénico contralateral, este riesgo debe sopesarse con cuidado. [[K7 s. 1878]] La paresia del hemidiafragma puede causar disnea, hipercapnia e hipoxemia. [[K7 s. 1878]]</li>
<li><b>Signos oculares y de la voz.</b> La difusión proximal del fármaco afecta con frecuencia a las fibras simpáticas que van al ganglio cervicotorácico y produce síndrome de Horner, con miosis, ptosis y anhidrosis. [[K7 s. 1878]] La afectación del nervio laríngeo recurrente causa a menudo disfonía, y si hay parálisis de la cuerda vocal contralateral puede aparecer dificultad respiratoria. [[K7 s. 1878]]</li>
<li><b>Convulsión inmediata.</b> Si la convulsión comienza inmediatamente con la inyección, debe pensarse en una inyección en la arteria vertebral; incluso 1 mL de anestésico local en esta arteria puede desencadenarla. [[K7 s. 1878]]</li>
<li><b>Estructuras profundas.</b> Es posible la difusión intratecal, subdural o epidural, y tras la inyección intramedular se ha descrito una cavidad siringomiélica cervical. [[K7 s. 1878]] La proximidad de la pleura apical conlleva riesgo de neumotórax; las inyecciones intravasculares y neuroaxiales y el neumotórax se han descrito sobre todo en procedimientos realizados sin ecografía. [[K7 s. 1878]]</li></ul></section>

<section class="wrap blk ders-sec" id="kl23b-supra"><h2>Bloqueo supraclavicular · Plexo, arteria y primera costilla</h2>
<p class="intro">El bloqueo supraclavicular se ha llamado «la anestesia espinal del brazo» porque puede proporcionar una anestesia rápida, intensa y fiable en el codo y distal a él. [[K7 s. 1881–1882]]</p>
${kl23bSekil('pencere','Lea el corte y localice el bolsillo en ángulo')}
<p>La frecuencia relativamente alta de neumotórax cuando se realizaba con parestesias o estimulación nerviosa había reducido el uso de este abordaje. [[K7 s. 1881]] El uso de este abordaje se ha generalizado de nuevo gracias a la guía ecográfica, que puede reducir considerablemente el riesgo de neumotórax, aunque no lo elimina. [[K7 s. 1881]]</p>
<h3>Obtener el corte y vigilar la inyección</h3>
<ol><li>Coloque al paciente en decúbito supino con la cabeza girada 30° hacia el lado contrario. [[K7 s. 1883]] Sitúe la sonda lineal de alta frecuencia en la fosa supraclavicular, por encima de la clavícula, e inclínela ligeramente hacia el tórax. [[K7 s. 1883]]</li>
<li>Tomando como referencia la arteria subclavia, fácil de identificar, mueva la sonda en dirección cefálica y caudal, reconozca el tronco inferior y confirme que el anestésico llega también a él. [[K7 s. 1881–1883]] Así se puede evitar que las ramas distales, sobre todo el nervio cubital, queden fuera del bloqueo. [[K7 s. 1881]]</li>
<li>Haga avanzar la aguja desde el lado posterolateral de la sonda, paralela al haz de ultrasonidos, en dirección anteromedial. [[K7 s. 1884]] Diríjala hacia medial hasta que la punta se vea cerca del plexo, inmediatamente lateral y superficial a la arteria. [[K7 s. 1884–1885]]</li>
<li>Con aspiración cuidadosa e inyección gradual, vigile cómo se difunde el anestésico local alrededor del plexo. [[K7 s. 1885]] Para ello suele ser necesaria la inyección en varios puntos, y el volumen total empleado es variable (20–30 mL). [[K7 s. 1885]]</li></ol>
${kl23bSekil('kose','Localice la punta de la aguja respecto a la arteria, el plexo y la costilla')}
<h3>Cobertura y riesgos</h3>
<ul><li><b>Hombro.</b> Como el nervio supraescapular no se bloquea de forma fiable, este abordaje no es ideal para la cirugía de hombro salvo que se añada un bloqueo del nervio supraescapular. [[K7 s. 1881]]</li>
<li><b>Respiración.</b> Al seleccionar al paciente, aquí también rigen las precauciones del abordaje interescalénico. [[K7 s. 1883]] En cerca de la mitad de los pacientes aparece paresia del nervio frénico ipsilateral; la ecografía puede reducir esta proporción al permitir el uso de volúmenes menores. [[K7 s. 1883]]</li>
<li><b>Otras estructuras vecinas.</b> Pueden aparecer síndrome de Horner y parálisis del nervio laríngeo recurrente. [[K7 s. 1883]] Con guía ecográfica el neumotórax y la punción de la arteria subclavia son teóricamente menos probables, pero ambos son posibles. [[K7 s. 1883]]</li>
<li><b>Catéter.</b> El catéter perineural supraclavicular se desplaza con más frecuencia con el movimiento y proporciona peor analgesia que la infusión infraclavicular. [[K7 s. 1881]]</li></ul></section>

<section class="wrap blk ders-sec" id="kl23b-infra"><h2>Bloqueo infraclavicular · Fascículos y objetivo del catéter</h2>
<p class="intro">El bloqueo a nivel de los fascículos, cuando el plexo pasa la primera costilla y se dirige a la axila, proporciona una potente anestesia quirúrgica para las intervenciones en el codo y distales a él. [[K7 s. 1885]]</p>
${kl23bSekil('kordlar','Corte parasagital · Cefálico a la izquierda, caudal a la derecha')}
<p>El brazo y el hombro no quedan anestesiados por completo; como en los demás bloqueos del plexo, se respeta el territorio del nervio intercostobraquial T2. [[K7 s. 1885–1886]] Aunque la punción vascular y el neumotórax son menos frecuentes que con el abordaje supraclavicular, siguen siendo riesgos de este procedimiento. [[K7 s. 1885]] Si hay un catéter vascular subclavio o un marcapasos transvenoso en el mismo lado, es razonable considerar otro abordaje. [[K7 s. 1885]]</p>
<h3>Conciliar la imagen con el ángulo de la aguja</h3>
<ol><li>Con el paciente en decúbito supino, localice la apófisis coracoides y coloque la sonda 2 cm medial y 2 cm caudal a ella en un plano parasagital. [[K7 s. 1887]]</li>
<li>La sonda lineal de alta frecuencia muestra los nervios diana con alta resolución. [[K7 s. 1887]] Sobre todo en pacientes corpulentos, una sonda curvilínea pequeña puede mostrar mejor la aguja que avanza con una inclinación pronunciada. [[K7 s. 1887]]</li>
<li>La abducción del brazo a 90° mejora de forma notable la visibilidad de la arteria axilar y del plexo. [[K7 s. 1887]] En la fractura de codo o de radio, la férula puede dificultar o impedir esta posición. [[K7 s. 1887]] Si está previsto retirar la férula en quirófano, cabe consultar con el equipo quirúrgico la posibilidad de retirarla antes del bloqueo. [[K7 s. 1887]] Para poder colocar el brazo fracturado puede hacer falta analgesia adicional con opioides o ketamina. [[K7 s. 1887]]</li>
<li>Con una aguja de 10 cm de longitud, el punto de entrada se sitúa a 1–3 cm de la sonda en dirección cefálica. [[K7 s. 1888]] Los 30 mL administrados en una sola inyección entre la arteria axilar y el fascículo posterior son tan eficaces como las inyecciones independientes dirigidas a cada fascículo. [[K7 s. 1888]]</li></ol>
<p>Para el bloqueo continuo, la punta del catéter se coloca en el mismo espacio, detrás de la arteria axilar. [[K7 s. 1888]] Se ha demostrado que la infusión perineural a este nivel proporciona mejor analgesia que la infusión supraclavicular y que la axilar. [[K7 s. 1888]]</p></section>

<section class="wrap blk ders-sec" id="kl23b-aksiller"><h2>Bloqueo axilar · Valoración individual de cada nervio terminal</h2>
<p class="intro">Las grandes ramas terminales que se forman en el borde lateral del pectoral menor se disponen alrededor de la arteria axilar, pero la posición de los nervios es variable. [[K7 s. 1889]]</p>
${kl23bSekil('pozisyon','Posición del paciente que expone la axila')}
<p>El nervio axilar, el nervio musculocutáneo y el nervio cutáneo medial del brazo se separan del plexo antes del lugar de inyección y por ello suelen quedar respetados. [[K7 s. 1889–1890]] Los compartimentos fasciales entre los nervios mediano, radial y cubital pueden limitar la difusión de una inyección al nervio vecino. [[K7 s. 1889–1892]]</p>
<h3>Para un bloqueo fiable distal al codo</h3>
<ol><li>Tomando como referencia el pulso arterial marcado, visualice en eje corto, con una sonda lineal de alta frecuencia, la arteria axilar y la vena o las venas contiguas. [[K7 s. 1891]] Identifique una por una las ramas del plexo alrededor de la arteria. [[K7 s. 1891–1892]]</li>
<li>Introduzca la aguja por el lado superior (lateral) de la sonda y hágala avanzar bajo visión directa hacia el lado inferior (medial), hacia el plexo. [[K7 s. 1891]] Alrededor de cada nervio diana, separado por fascia, se administran por separado 5–10 mL de anestésico local. [[K7 s. 1889–1891]]</li>
<li>Si el campo quirúrgico incluye la cara lateral del antebrazo, localice y bloquee por separado el nervio musculocutáneo. [[K7 s. 1891–1892]] El nervio puede seguirse entre las dos cabezas del músculo coracobraquial o entre este y el bíceps braquial, y termina como nervio cutáneo lateral del antebrazo. [[K7 s. 1891–1892]]</li></ol>
<h3>Valoración propia de la axila</h3>
<ul><li><b>Punto de entrada.</b> Hay pocas contraindicaciones para el bloqueo axilar, pero deben tenerse en cuenta la infección local, la neuropatía y el riesgo de hemorragia. [[K7 s. 1891]]</li>
<li><b>Red vascular.</b> En la axila abundan los vasos, y el anestésico local puede pasar a la circulación a través de pequeñas venas lesionadas al colocar la aguja. [[K7 s. 1891]]</li>
<li><b>Analgesia continua.</b> La infusión axilar proporciona una analgesia claramente peor que la infraclavicular. [[K7 s. 1891]] El riesgo teóricamente mayor de infección y de desplazamiento del catéter hace además que la axila sea poco favorable para el catéter perineural. [[K7 s. 1891]]</li></ul></section>

<section class="wrap blk ders-sec" id="kl23b-secim"><h2>Elección según el campo quirúrgico y el objetivo analgésico</h2>
<p class="intro">Del hombro hacia el antebrazo cambian tanto el nivel del plexo al que se apunta como las ramas que pueden respetarse por haberse separado antes de ese nivel. [[K7 s. 1875–1876]] [[K7 s. 1881]] [[K7 s. 1889–1892]]</p>
${kl23bSekil('secim','Elija el campo quirúrgico y siga la rama que podría quedar sin cubrir o el objetivo del catéter')}
<h3>¿Qué hallazgo cambia el plan?</h3>
<dl class="kl23b-karsilastirma">
<dt>Parálisis previa del nervio frénico contralateral antes de la cirugía de hombro</dt><dd>Como el bloqueo interescalénico puede afectar también al hemidiafragma ipsilateral, una parálisis contralateral ya existente es importante en la selección del paciente. [[K7 s. 1878]] Si preocupa la función respiratoria del paciente, al valorar el abordaje supraclavicular hay que tener en cuenta que también a este nivel se afecta el nervio frénico ipsilateral en aproximadamente uno de cada dos pacientes. [[K7 s. 1883]]</dd>
<dt>Parálisis previa de la cuerda vocal contralateral</dt><dd>La disfonía de nueva aparición tras un bloqueo interescalénico puede deberse a la afectación del nervio laríngeo recurrente ipsilateral. [[K7 s. 1878]] Si la cuerda contralateral ya está paralizada, la misma afectación puede causar dificultad respiratoria. [[K7 s. 1878]]</dd>
<dt>Marcapasos transvenoso en el mismo lado en la cirugía de codo</dt><dd>Aunque el bloqueo a nivel de los fascículos tenga una cobertura adecuada para el codo, el dispositivo en la región subclavia es motivo para considerar otro abordaje. [[K7 s. 1885]] Si se prefiere el bloqueo supraclavicular, se tiene en cuenta la proximidad de la pleura y de la arteria subclavia. [[K7 s. 1883]]</dd>
<dt>Deseo de analgesia continua tras una cirugía distal</dt><dd>En la elección importan el posible desplazamiento del catéter supraclavicular con el movimiento, y la analgesia más débil y el riesgo teórico de infección del catéter axilar. [[K7 s. 1881]] [[K7 s. 1891]] De estas tres ubicaciones comparadas, la mejor analgesia se ha descrito con la infusión infraclavicular. [[K7 s. 1888]]</dd></dl>
<details><summary>¿Cómo se comparan los volúmenes en los cuatro abordajes?</summary>
<ul><li><b>Interescalénico.</b> Los dos ejemplos del libro tienen objetivos distintos. [[K7 s. 1881]] Si se busca analgesia tras la cirugía de hombro, pueden usarse 10 mL según la difusión visualizada. [[K7 s. 1881]] Con 20–30 mL, de uso frecuente cuando se busca anestesia quirúrgica, aumenta también la probabilidad de difusión al nervio frénico. [[K7 s. 1881]]</li>
<li><b>Supraclavicular.</b> Aquí, 20–30 mL es el volumen que puede repartirse en varios puntos para rodear el plexo. [[K7 s. 1885]] Lo que se observa en cada fase de la inyección es cómo se distribuye el fármaco alrededor del plexo. [[K7 s. 1885]]</li>
<li><b>Infraclavicular.</b> El ejemplo para la inyección única entre la arteria y el fascículo posterior es de 30 mL. [[K7 s. 1888]] Visualizar los tres fascículos no obliga a dividir el fármaco entre tres puntos de inyección distintos para lograr el mismo efecto. [[K7 s. 1888]]</li>
<li><b>Axilar.</b> Aquí, 5–10 mL es el volumen que se administra a cada nervio diana separado de sus vecinos por los compartimentos fasciales. [[K7 s. 1889–1891]] Una vez completada la inyección alrededor de la arteria, se valora si el nervio musculocutáneo está cubierto por separado para la cirugía de la cara lateral del antebrazo. [[K7 s. 1891–1892]]</li></ul></details>
<details><summary>¿Qué hallazgo ecográfico cambia al pasar de un corte a otro?</summary>
<ol><li>En el cuello, los nervios entre los músculos tienen el centro hipoecoico y la periferia hiperecoica. [[K7 s. 1879]] Al elegir el espacio entre las dos estructuras más superficiales, recuerde que los tres anillos no siempre son C5, C6 y C7. [[K7 s. 1879]]</li>
<li>Por encima de la clavícula, el punto de referencia es la arteria subclavia; justo por debajo de esta se ve la línea brillante de la costilla, y la pleura contigua se distingue por su movimiento con la respiración. [[K7 s. 1883]] Ver juntos los discos hipoecoicos posterolaterales a la arteria es típico de este nivel. [[K7 s. 1883]]</li>
<li>Por debajo de la clavícula se buscan fascículos hiperecoicos alrededor de la arteria axilar. [[K7 s. 1888]] Para nombrar un fascículo en este corte, determine primero en qué lado de la arteria está y después si esa dirección es cefálica, caudal o posterior en el paciente. [[K7 s. 1888]]</li>
<li>En la axila, las estructuras que rodean la arteria son ya nervios terminales, y su disposición anatómica puede variar. [[K7 s. 1889–1892]] Si el objetivo principal es la cara lateral del antebrazo, tras explorar los nervios que rodean la arteria, examine con la sonda el espacio entre las cabezas del coracobraquial y la zona de contacto de este músculo con el bíceps. [[K7 s. 1891–1892]]</li></ol></details></section>

<section class="wrap blk ders-sec" id="kl23b-p1"><h2>Part I · Verdadero/Falso múltiple</h2><p>Responda cada afirmación por separado.</p>
<div class="viz"><div data-viz="mtf" data-q="kl23b-1"></div></div>
<div class="viz"><div data-viz="mtf" data-q="kl23b-2"></div></div>
<div class="viz"><div data-viz="mtf" data-q="kl23b-3"></div></div></section>
<section class="wrap blk ders-sec" id="kl23b-p2"><h2>Part II · SOE 3 · Anestesia clínica</h2>
<div class="card soe-soru"><h3>Fractura de radio con férula</h3><p>Se planea la cirugía de una fractura de radio y la férula impide la abducción del brazo. [[K7 s. 1887]] ¿Cómo justifica el abordaje infraclavicular y cómo determina la posición y el objetivo del catéter?</p></div>
<h3>Esquema de respuesta</h3><ol class="iskelet"><li>El bloqueo a nivel de los fascículos es adecuado para la cirugía del codo y distal a él; un catéter subclavio o un marcapasos transvenoso en el mismo lado hacen pensar en otro abordaje. [[K7 s. 1885]]</li>
<li>La abducción del brazo a 90° mejora la imagen; puede ser necesario comentar con el equipo quirúrgico la retirada de la férula y proporcionar analgesia adicional para colocar al paciente. [[K7 s. 1887]]</li>
<li>Obtenga un corte parasagital 2 cm medial y 2 cm caudal a la coracoides, localice la arteria y la vena y denomine los fascículos según su posición respecto a la arteria. [[K7 s. 1887–1888]]</li>
<li>Puede administrarse una sola inyección de 30 mL entre la arteria y el fascículo posterior, y el catéter se coloca en el mismo espacio. [[K7 s. 1888]]</li></ol>
<div class="note"><b>Dibuje/Explique.</b> En el corte parasagital, marque la dirección cefálica, sitúe la arteria y los tres fascículos y señale la punta del catéter. [[K7 s. 1887–1888]]</div>
<div class="note plain"><b>Preguntas adicionales</b><ul><li>¿Qué sonda puede mejorar la visibilidad de una aguja que avanza con una inclinación pronunciada? [[K7 s. 1887]]</li><li>¿Cuál es el inconveniente del catéter supraclavicular relacionado con el movimiento? [[K7 s. 1881]]</li><li>Si se elige el abordaje axilar, ¿qué nervio buscaría además para la cara lateral del antebrazo? [[K7 s. 1892]]</li></ul></div></section>
<section class="wrap blk ders-sec" id="kl23b-ozet"><h2>Resumen</h2><ul class="ozet">
<li>En el hombro, el bloqueo interescalénico es potente, pero para todo el hombro puede hacer falta un bloqueo adicional en los territorios C3–C4 y T2. [[K7 s. 1876–1878]]</li>
<li>En el corte supraclavicular, seguir el tronco inferior ayuda a evitar que se respete el territorio cubital. [[K7 s. 1881]]</li>
<li>Para el catéter infraclavicular, el objetivo está detrás de la arteria axilar. [[K7 s. 1888]]</li>
<li>En el abordaje axilar, los compartimentos fasciales pueden exigir inyecciones separadas, y para la cara lateral del antebrazo se apunta además al nervio musculocutáneo. [[K7 s. 1889–1892]]</li></ul>
<div data-viz="tamam" data-modul="klinik" data-bolum="23b"></div>
<nav class="ders-gec" aria-label="Entre lecciones"><a href="#/dersler/klinik/23a">← Bloqueos nerviosos periféricos: principios, ecografía, catéteres y planos fasciales</a><a href="#/dersler/klinik/23c">Siguiente: Bloqueos de los nervios terminales de la extremidad superior y ARIV (bloqueo de Bier) →</a></nav></section>`
};
