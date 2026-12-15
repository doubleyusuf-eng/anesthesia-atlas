VERI.sorular = VERI.sorular || {};
(() => {
  const soru = (no, kok, sayfa, onermeler) => ({
    no, kok, kagit: 'Paper B · Anestesia clínica', kaynak: '[[K7 s. ' + sayfa + ']]',
    onermeler: onermeler.map(([t, d, n]) => ({ t, d, n }))
  });
  VERI.sorular['kl23g-1'] = soru(1, 'Bloqueo del plexo cervical: objetivo y seguridad', '1940–1943', [
    ['La técnica superficial elimina el riesgo de parálisis del hemidiafragma.', false, 'Tanto en el bloqueo superficial como en el profundo puede producirse parálisis del hemidiafragma. [[K7 s. 1940]]'],
    ['Las cuatro ramas cutáneas convergen en el borde posterior del esternocleidomastoideo.', true, 'Las ramas se reúnen aproximadamente a mitad de la distancia entre la mastoides y la clavícula. [[K7 s. 1941]]'],
    ['En el bloqueo profundo se apunta directamente a la raíz de C1.', false, 'No se puede acceder directamente a C1; se espera que el anestésico inyectado en C2 se difunda hasta esa raíz. [[K7 s. 1943]]'],
    ['El tubérculo anterior prominente a nivel del cricoides ayuda a reconocer C6.', true, 'La apófisis transversa de C6 se reconoce con esta referencia y desde ahí se cuenta hacia la mastoides. [[K7 s. 1943]]'],
    ['Los estudios aleatorizados han mostrado la superioridad del bloqueo profundo en la endarterectomía carotídea.', false, 'No se ha demostrado superioridad en la calidad de la anestesia quirúrgica. [[K7 s. 1940]] [[K7 s. 1943]]']
  ]);
  VERI.sorular['kl23g-2'] = soru(2, 'Dermatomas torácicos y espacio paravertebral', '1946–1951', [
    ['En el bloqueo intercostal, con la misma dosis se alcanzan concentraciones sanguíneas más altas que en otros bloqueos nerviosos.', true, 'La mayor concentración sanguínea por unidad de dosis se observa en el bloqueo intercostal. [[K7 s. 1946]]'],
    ['El límite posterior del espacio paravertebral torácico lo forma la pleura parietal.', false, 'El límite posterior es el ligamento costotransverso superior; el anterolateral, la pleura parietal. [[K7 s. 1948]]'],
    ['En la mastectomía simple, las inyecciones paravertebrales en T3 y T5 pueden cubrir el área T2–T6.', true, 'En el ejemplo de mastectomía simple del libro se eligen conjuntamente estos dos niveles de inyección. [[K7 s. 1948]]'],
    ['Durante la inyección paravertebral se espera un desplazamiento anterior de la pleura.', true, 'En la imagen ecográfica, la inyección empuja la pleura hacia delante. [[K7 s. 1950–1951]]'],
    ['La difusión a los niveles vecinos desde un único catéter paravertebral es constante.', false, 'La difusión a varios niveles desde un solo catéter es variable. [[K7 s. 1948]]']
  ]);
  VERI.sorular['kl23g-3'] = soru(3, 'Planos fasciales de la pared torácica', '1951–1954', [
    ['En el bloqueo ESP, el líquido debe acumularse en la superficie del músculo erector de la columna.', false, 'El objetivo está entre la cara profunda del músculo y la apófisis transversa. [[K7 s. 1952]]'],
    ['El PECS I se dirige a los nervios pectorales medial y lateral.', true, 'Estos nervios son el objetivo de la inyección entre el pectoral mayor y el menor. [[K7 s. 1952]]'],
    ['En el PECS II, la inyección adicional se realiza entre el pectoral menor y el serrato anterior.', true, 'En el segundo plano se administran otros 10–15 mL de anestésico local. [[K7 s. 1952–1953]]'],
    ['En el bloqueo SAP, el objetivo está en la línea axilar media, profundo al dorsal ancho.', true, 'En esta línea, el dorsal ancho es superficial y el serrato anterior es profundo. [[K7 s. 1954]]'],
    ['Tras el bloqueo ESP se ha descrito neumotórax.', true, 'Se ha descrito esta complicación a pesar de la relativa sencillez de la técnica. [[K7 s. 1951]]']
  ]);

  const nav = [['boyun','Plexo cervical'],['yuzey','Bloqueo superficial'],['derin','Bloqueo profundo'],['govde','Analgesia del tronco'],['inter','Intercostal'],['pv','Paravertebral'],['esp','ESP'],['pecs','PECS'],['sap','SAP'],['p1','Part I'],['p2','Part II'],['ozet','Resumen']];
  const okumalar = {
    sap: [
      '<b>Hombro del lado del bloqueo.</b> Con el paciente en decúbito prono, el hombro del lado que se va a bloquear se coloca en abducción. [[K7 s. 1954]]',
      '<b>Posición del brazo.</b> El brazo del mismo lado se coloca detrás de la cabeza. [[K7 s. 1954]]',
      '<b>Sonda lineal.</b> Tras seguir la cuarta o la quinta costilla en corte transversal, la sonda se lleva a la línea axilar media y queda casi en plano coronal. [[K7 s. 1954–1955]]'
    ],
    pektoral: [
      '<b>Pectoral mayor.</b> La primera inyección se administra en el plano entre la cara profunda del pectoral mayor y el pectoral menor. [[K7 s. 1952]]',
      '<b>Plano del PECS I.</b> Los 10–15 mL inyectados aquí se dirigen a los nervios pectorales medial y lateral. [[K7 s. 1952]]',
      '<b>Pectoral menor.</b> Para llegar al segundo plano, la aguja atraviesa el pectoral menor tras la primera inyección. [[K7 s. 1952–1953]]',
      '<b>Plano adicional del PECS II.</b> Se administran otros 10–15 mL de anestésico local entre el pectoral menor y el serrato anterior. [[K7 s. 1952–1953]]',
      '<b>Serrato anterior.</b> El serrato anterior se identifica profundo a los músculos pectorales y superficial a las costillas. [[K7 s. 1952]]',
      '<b>Corte a nivel de las costillas.</b> Al seguir los músculos pectorales hacia sus inserciones, el serrato anterior se ve sobre la tercera y la cuarta costilla. [[K7 s. 1952]]'
    ],
    boyun: [
      'Piense en las ramas cutáneas desde su punto de emergencia común hacia la periferia: un bloqueo superficial en el lugar donde confluyen las cuatro ramas puede proporcionar analgesia en áreas cutáneas alejadas entre sí. [[K7 s. 1940–1941]]',
      'Al enumerar las ramas motoras, incluya también el nervio frénico. [[K7 s. 1940]] Aunque la cirugía afecte solo a la piel, con el abordaje superficial hay que tener en cuenta la posibilidad de parálisis del hemidiafragma. [[K7 s. 1940]]'
    ],
    yuzey: [
      'Con la cabeza girada hacia el lado contrario, localice primero la vena y después marque el borde posterior del músculo. [[K7 s. 1942]] El primer trayecto hacia la mastoides forma la mitad craneal de las dos infiltraciones subcutáneas realizadas desde el mismo punto medio. [[K7 s. 1942]]',
      'Cuando cambia la dirección de la aguja, el borde muscular de referencia sigue siendo el mismo. [[K7 s. 1942]] El segundo volumen, administrado hacia caudal, se distribuye por el área subcutánea del lado de la clavícula. [[K7 s. 1942]]',
      'Si se elige la ecografía, a diferencia de la infiltración de campo bidireccional guiada por referencias de superficie, se busca que el líquido inyectado abra el plano situado bajo el músculo, donde se encuentran los nervios redondeados e hipoecoicos. [[K7 s. 1942–1943]]'
    ],
    derin: [
      'Antes de empezar a contar hacia la mastoides, localice el tubérculo anterior prominente a la altura del cricoides. [[K7 s. 1943]] Esta referencia de C6 es el punto de partida para reconocer sucesivamente las apófisis transversas contiguas al desplazar la sonda hacia craneal. [[K7 s. 1943]]',
      'Distinga los niveles de exploración de los niveles de inyección. [[K7 s. 1943]] C5 se reconoce durante el recuento, mientras que el anestésico local se administra por separado junto a cada una de las raíces C2, C3 y C4. [[K7 s. 1943]]',
      'Se espera que la difusión observada alrededor de la raíz C2 llegue también a C1. [[K7 s. 1943]] Distinga esta difusión esperada de la difusión epidural o intratecal no deseada por el paso de la aguja a través del agujero. [[K7 s. 1943]]'
    ],
    govde: [
      'Considere si la cirugía afecta solo a la pared del tronco o también a los órganos que contiene. [[K7 s. 1944]] El área de cobertura del abordaje neuroaxial incluye las paredes del tórax, el abdomen y la pelvis junto con los órganos viscerales de estas cavidades. [[K7 s. 1944]]',
      'Al dirigir el bloqueo al nervio intercostal, cabe esperar un bloqueo intenso en un solo dermatoma torácico. [[K7 s. 1944]] Si el campo quirúrgico abarca varios dermatomas, se requiere una inyección por separado para el nervio que inerva cada uno. [[K7 s. 1946]]',
      'El objetivo de desarrollar las técnicas de plano fascial es conseguir analgesia en un área más amplia de la pared sin necesidad de realizar múltiples punciones a ambos lados. [[K7 s. 1944–1945]]'
    ],
    inter: [
      'En el surco situado bajo la costilla, la arteria, la vena y el nervio van juntos. [[K7 s. 1946]] El nervio que se desea bloquear suele ocupar la posición más baja del paquete. Esto explica por qué se toma como referencia el borde costal y por qué los vasos están tan cerca. [[K7 s. 1946–1947]]',
      'Primero se contacta con el hueso y después la aguja rebasa el borde inferior. [[K7 s. 1947]] Los 0,25 cm del esquema no indican la distancia entre la piel y la costilla, sino el avance aproximado a partir de ese punto. [[K7 s. 1947]]',
      'Al aspirar para comprobar si sale sangre o aire, recuerde las dos estructuras cercanas: el paquete vascular y la pleura situada en profundidad. [[K7 s. 1946–1947]] El volumen es para cada nivel objetivo; a medida que aumenta el número de niveles, cobra importancia el riesgo de concentraciones sanguíneas tóxicas. [[K7 s. 1946–1947]]'
    ],
    alan: [
      'Primero sitúe los dos extremos del campo quirúrgico y después las inyecciones. [[K7 s. 1948]] En la mastectomía simple, la elección de T3 y T5 aprovecha que el anestésico de una sola inyección suele difundirse a uno o dos dermatomas vecinos. [[K7 s. 1948]]',
      'Si además se va a realizar una disección de ganglios linfáticos axilares, no basta con los dos niveles elegidos para la mastectomía simple. [[K7 s. 1948]] En el ejemplo del libro se añade una inyección en T2, para intentar cubrir el área C7–T2. [[K7 s. 1948]]',
      'En el ejemplo de la hernia inguinal, el libro da como extremos del área que debe cubrirse T10 y L2. [[K7 s. 1948]] Aquí distinga un único punto de inyección del campo quirúrgico completo. [[K7 s. 1948]]',
      'En la hernia ventral importan tanto el nivel como el lado de la intervención. [[K7 s. 1948]] Las inyecciones se planifican al nivel correspondiente al campo quirúrgico y se aplican por separado a ambos lados de la pared. [[K7 s. 1948]]'
    ],
    pv: [
      'En la técnica basada en referencias de superficie, el contacto óseo es la primera información sobre la profundidad. [[K7 s. 1950]] Tras este contacto se dirige la aguja en sentido caudal, y al atravesar el ligamento costotransverso puede notarse un cambio de resistencia. [[K7 s. 1950]]',
      'En el corte parasagital, la dirección de entrada es de abajo arriba. [[K7 s. 1950]] Ver que la aguja atraviesa el ligamento costotransverso y que el líquido empuja la pleura hacia delante son dos signos de imagen complementarios. [[K7 s. 1950–1951]]',
      'Al girar la sonda hasta la posición transversal, la aguja avanza de fuera hacia dentro. [[K7 s. 1950]] Aunque cambie la dirección de la imagen, el objetivo buscado sigue siendo el espacio paravertebral, y la estructura cuyo movimiento se vigila con la inyección sigue siendo la pleura. [[K7 s. 1950–1951]]'
    ],
    esp: [
      'En el corte torácico superior, distinga de superficial a profundo los músculos trapecio, romboides y erector de la columna. [[K7 s. 1951–1952]] Para el bloqueo se apunta al plano entre el erector de la columna, el más profundo de estos músculos, y la apófisis ósea. [[K7 s. 1952]]',
      'Al bajar al tórax inferior, el dorsal ancho se encuentra en la superficie del grupo del erector de la columna. [[K7 s. 1951]] Aunque cambie la cobertura muscular, el objetivo sigue siendo el plano fascial entre el erector de la columna y la apófisis transversa. [[K7 s. 1951–1952]]',
      'Una vez que la aguja llega a la apófisis transversa, siga la cara profunda del músculo. [[K7 s. 1952]] Lo esperable es que el fármaco se difunda en sentido craneal y caudal desde el punto de entrada a lo largo de varios niveles espinales. [[K7 s. 1952]]'
    ],
    pecs: [
      'La difusión del líquido entre los dos músculos pectorales a nivel de la tercera costilla muestra dónde se ha administrado la primera inyección. [[K7 s. 1952]] Se elige este espacio para dirigir la inyección a los nervios pectorales medial y lateral. [[K7 s. 1952]]',
      'En el bloqueo modificado se mantiene el primer plano y la aguja atraviesa el pectoral menor. [[K7 s. 1952–1953]] La segunda colección de líquido queda entre el pectoral menor y el serrato, de modo que se suman objetivos adicionales al territorio nervioso del primer bloqueo. [[K7 s. 1952–1953]]'
    ]
  };
  const sekil = (id, ad) => `<div class="viz"><div class="viz-head"><h3>${ad}</h3></div><div data-viz="kl23g_${id}">${(okumalar[id] || []).map(m => `<p>${m}</p>`).join('')}</div><p class="viz-cap" aria-live="polite"></p></div>`;
  SAYFALAR['dersler/klinik/23g'] = {
    grup: 'dersler', eyebrow: 'Anestesia clínica · Capítulo 23 · Lección 23g',
    baslik: 'Bloqueos del plexo cervical y de la pared torácica (intercostal, paravertebral, ESP, PECS, SAP)',
    lede: 'En la cirugía carotídea, ¿qué se gana llegando hasta la raíz? En la pared torácica, ¿qué inyección cubre un dermatoma y cuál cubre varios niveles? Piense conjuntamente en el objetivo elegido, la difusión esperada y la estructura vecina de riesgo.',
    html: `
<nav class="wrap ders-nav" aria-label="En esta lección">${nav.map(([id,ad],i)=>`<button type="button" data-scroll="kl23g-${id}"><span>${String(i+1).padStart(2,'0')}</span>${ad}</button>`).join('')}</nav>
<section class="wrap blk ders-sec" id="kl23g-boyun"><h2>En el plexo cervical, ¿qué rama y qué objetivo?</h2>
<p class="intro">Las ramas anteriores de los nervios espinales C1–C4 forman el plexo cervical justo lateral a las apófisis transversas cervicales. [[K7 s. 1940]]</p>
${sekil('boyun','Siga las ramas del plexo')}
<ul><li><b>Cuatro ramas cutáneas.</b> Los nervios occipital menor, auricular mayor, cervical transverso y supraclaviculares conducen la sensibilidad de la mandíbula, el cuello, el occipucio, el hombro y parte del tórax. [[K7 s. 1940–1941]]</li>
<li><b>Tres ramas motoras principales.</b> Además del nervio frénico y del asa cervical, hay una rama sin nombre que va a los músculos posteriores del cuello. [[K7 s. 1940]]</li>
<li><b>Campo quirúrgico.</b> El bloqueo del plexo cervical puede utilizarse en cirugías unilaterales del cuello, como la endarterectomía carotídea. [[K7 s. 1940]] En la cirugía de clavícula u hombro puede complementar el bloqueo interescalénico con fines anestésicos o analgésicos. [[K7 s. 1940]]</li></ul>
<p>La técnica superficial se dirige a las ramas cutáneas y la profunda, a las raíces que salen de los agujeros intervertebrales. [[K7 s. 1940]] Como en ambas técnicas puede producirse parálisis del hemidiafragma, aquí también son válidas las <a href="#/dersler/klinik/23b">precauciones descritas para el bloqueo interescalénico</a>. [[K7 s. 1940]]</p></section>

<section class="wrap blk ders-sec" id="kl23g-yuzey"><h2>En el bloqueo cervical superficial, localice el borde posterior</h2>
<p class="intro">Las ramas cutáneas confluyen justo por detrás del esternocleidomastoideo, aproximadamente a mitad de su longitud entre la clavícula y la mastoides. [[K7 s. 1941]]</p>
${sekil('yuzey','Dos abordajes a la misma región')}
<div class="viz"><div class="viz-head"><h3>Borde posterior del esternocleidomastoideo y las cuatro ramas cutáneas</h3></div><div data-viz="kl23g_boyunresim"></div><p class="viz-cap" aria-live="polite">Las ramas cutáneas se hacen superficiales en el punto medio mastoides–clavícula del músculo; se distingue la vena yugular externa. [[K7 s. 1941–1942]]</p></div>
<p>Los nervios que parten de este punto de emergencia común se distribuyen por la piel de la mandíbula, el cuello, el occipucio y la parte medial del hombro. [[K7 s. 1941]] El bloqueo superficial proporciona analgesia cutánea para intervenciones de cuello, de la cara anterior del hombro y de la clavícula. [[K7 s. 1941]]</p>
<h3>Bloqueo de campo con referencias de superficie</h3><ol>
<li>Coloque al paciente en decúbito supino con la cabeza girada hacia el lado contrario al bloqueo. [[K7 s. 1942]] Identificar la vena yugular externa ayuda a evitar que la aguja penetre en ella. [[K7 s. 1942]]</li>
<li>Pida al paciente que gire la cabeza contra resistencia hacia el lado de la intervención y marque el borde posterior del esternocleidomastoideo, que se vuelve prominente. [[K7 s. 1942]]</li>
<li>Entre con una aguja corta aproximadamente a mitad de camino entre la mastoides y la clavícula e inyecte 5–10 mL de anestésico local por vía subcutánea hacia la mastoides. [[K7 s. 1942]] Siga el mismo borde hacia caudal e infiltre de nuevo 5–10 mL por vía subcutánea. [[K7 s. 1942]] Como se trata de un bloqueo de campo, es adecuada una solución diluida, por ejemplo bupivacaína al 0,25%. [[K7 s. 1942]]</li></ol>
<h3>Plano fascial con ecografía</h3><p>Con el paciente en la misma posición, coloque una sonda lineal de alta frecuencia transversalmente sobre el músculo, en el punto medio de la distancia mastoides–clavícula. [[K7 s. 1942]] En el plano fascial profundo al músculo, los nervios cutáneos pueden distinguirse como estructuras redondeadas e hipoecoicas. [[K7 s. 1942–1943]]</p>
<p>Dirija la aguja corta hacia este plano desde detrás de la sonda. [[K7 s. 1943]] Cuando aquí se administran 5–10 mL de anestésico local, se espera que el líquido separe las dos hojas de la fascia, es decir, una hidrodisección. [[K7 s. 1943]]</p><details class="kl23g-sina"><summary>¿Qué representan esos mismos 5–10 mL en las dos técnicas?</summary><p>Al trabajar con referencias de superficie, esta cantidad se administra hacia la mastoides y después se añade la misma cantidad hacia caudal. [[K7 s. 1942]] En la ecografía, en cambio, los 5–10 mL son el volumen que se administra para separar el único plano fascial visualizado profundo al músculo. [[K7 s. 1942–1943]]</p></details></section>

<section class="wrap blk ders-sec" id="kl23g-derin"><h2>En el bloqueo cervical profundo, reconozca la raíz y las estructuras vecinas</h2>
<p class="intro">Bloquear las raíces en su salida podría, en teoría, dar una analgesia más intensa en los tejidos profundos del cuello, pero en los estudios aleatorizados no se ha demostrado una mejor anestesia quirúrgica en la endarterectomía carotídea. [[K7 s. 1940]] [[K7 s. 1943]]</p>
${sekil('derin','De la referencia C6 a la inyección en la raíz')}
<ol><li>Coloque al paciente en la posición del bloqueo superficial y sitúe transversalmente, sobre la cara lateral del cuello, una sonda convexa pequeña. [[K7 s. 1943]] A la altura aproximada del cartílago cricoides, el tubérculo anterior prominente identifica la apófisis transversa de C6. [[K7 s. 1943]]</li>
<li>Avance hacia la mastoides y determine sucesivamente las apófisis transversas de C5 a C2. [[K7 s. 1943]] En cada uno de los niveles C2, C3 y C4, avance la aguja fina desde justo detrás de la sonda hasta junto a la raíz correspondiente. [[K7 s. 1943]]</li>
<li>Tras aspirar con cuidado en busca de sangre, administre 5 mL de anestésico local en cada nivel y compruebe que se extiende alrededor de la raíz. [[K7 s. 1943]] Se espera que la raíz de C1, a la que no se accede directamente, quede bloqueada por el fármaco que se difunde desde C2. [[K7 s. 1943]]</li></ol>
<ul><li><b>Agujero.</b> Si la aguja penetra en el agujero, el anestésico local puede difundirse al espacio epidural o intratecal. [[K7 s. 1943]] Seguir la aguja en el plano ecográfico puede reducir este riesgo. [[K7 s. 1943]]</li>
<li><b>Arteria vertebral.</b> La arteria está cerca de las raíces que se desea bloquear. Incluso una cantidad muy pequeña inyectada en esta arteria llega directamente al cerebro y es muy probable que provoque convulsiones. [[K7 s. 1943]]</li></ul></section>

<section class="wrap blk ders-sec" id="kl23g-govde"><h2>Elija el área de analgesia en la pared del tronco</h2>
<p class="intro">La anestesia neuroaxial abarca tanto las paredes como los órganos internos del tórax, el abdomen y la pelvis, y se considera el estándar de referencia en la anestesia y la analgesia de estas regiones. [[K7 s. 1944]]</p>
${sekil('govde','Al cambiar el objetivo, ¿cómo cambia la cobertura?')}
<ul><li><b>Límites de la vía neuroaxial.</b> K7 cita a los pacientes anticoagulados y la necesidad de analgesia en la cirugía ambulatoria entre las situaciones que limitan el uso del abordaje espinal o epidural. [[K7 s. 1944]] Los problemas posibles son la lesión de la médula o de las raíces, la isquemia medular o radicular por hematoma, la hipotensión grave y la infección epidural o meníngea. [[K7 s. 1944]]</li>
<li><b>Bloqueos segmentarios.</b> El bloqueo paravertebral, una de las primeras alternativas, aporta muchas ventajas de la analgesia epidural, pero conlleva riesgo de hipotensión marcada y de neumotórax. [[K7 s. 1944]] El bloqueo intercostal produce un efecto intenso en un solo dermatoma torácico, pero debe repetirse en cada uno y puede lesionar la pleura. [[K7 s. 1944]]</li>
<li><b>Planos fasciales.</b> El objetivo es conseguir, con una única inyección en cada lado, una analgesia prolongada y con pocos efectos adversos en la pared torácica, abdominal o pélvica. [[K7 s. 1944–1945]] Esta búsqueda ha avanzado a la par que la adopción de técnicas quirúrgicas menos invasivas y la generalización del alta el mismo día. [[K7 s. 1945]]</li></ul></section>

<section class="wrap blk ders-sec" id="kl23g-inter"><h2>En el bloqueo intercostal, valore cada nivel por separado</h2>
<p class="intro">Tras la cirugía torácica y de abdomen superior, y también en el dolor por fractura costal, herpes zóster o cáncer, puede realizarse una inyección intercostal independiente en cada uno de los dermatomas correspondientes. [[K7 s. 1945–1946]]</p>
${sekil('inter','Del borde inferior de la costilla al objetivo')}
<p>K7 relaciona el origen de los nervios intercostales con las ramas posteriores y anteriores de los nervios espinales torácicos. [[K7 s. 1946]] El nervio que sale por el agujero discurre por el surco inferior de la costilla correspondiente junto con la arteria y la vena intercostales. [[K7 s. 1946]] En el paquete situado entre los músculos intercostales interno e íntimo, la estructura más inferior suele ser el nervio. [[K7 s. 1946]] Las ramas que da a lo largo de su trayecto conducen la sensibilidad de su propio dermatoma. [[K7 s. 1946]]</p>
<div class="note plain"><b>Nota del Atlas.</b> El libro indica que los nervios intercostales proceden de las ramas posteriores y anteriores; lo correcto es que los nervios intercostales son la continuación de las ramas anteriores (ventrales) de los nervios espinales T1–T11, mientras que la rama posterior va a la espalda.</div>
<ol><li>El paciente puede estar en decúbito lateral, supino o prono. [[K7 s. 1947]] Palpe las costillas en las líneas axilares media y posterior y marque los niveles objetivo. [[K7 s. 1947]]</li>
<li>Toque con la aguja fina el hueso en el borde inferior de la costilla elegida; después rebase el borde por debajo y avance aproximadamente 0,25 cm. [[K7 s. 1947]] Compruebe mediante aspiración si sale sangre o aire y administre 3–5 mL de anestésico local en cada nivel. [[K7 s. 1947]]</li>
<li>Con guía ecográfica, reorientando una aguja larga, puede ser posible alcanzar varios niveles con una única entrada cutánea. [[K7 s. 1947–1948]]</li></ol>
<ul><li><b>Absorción sistémica.</b> A igual dosis, es el bloqueo nervioso con mayor concentración sanguínea de anestésico local. [[K7 s. 1946]] En la intervención a varios niveles debe tenerse en cuenta la posibilidad de alcanzar concentraciones sanguíneas tóxicas. [[K7 s. 1946]]</li>
<li><b>Vaso y pleura.</b> La arteria y la vena cercanas predisponen a la inyección intravascular, y la pleura situada justo por debajo, al neumotórax. [[K7 s. 1946]] Por ello, la tasa de complicaciones es una de las más altas entre los bloqueos periféricos. [[K7 s. 1946]]</li>
<li><b>Duración.</b> El elevado flujo sanguíneo hace que el fármaco se elimine rápidamente del tejido y que el efecto sea breve. [[K7 s. 1946]] Colocar un catéter perineural es difícil. [[K7 s. 1946]] Con la generalización de la ecografía y de los bloqueos de plano fascial, los abordajes que cubren una amplia área de la pared torácica con una sola inyección han sustituido en gran medida al bloqueo intercostal. [[K7 s. 1946]]</li></ul></section>

<section class="wrap blk ders-sec" id="kl23g-pv"><h2>En el bloqueo paravertebral, elija el nivel según el campo quirúrgico</h2>
<p class="intro">El anestésico inyectado en el espacio paravertebral suele difundirse uno o dos dermatomas por encima y por debajo del nivel de entrada, por lo que un campo quirúrgico amplio puede requerir varias inyecciones. [[K7 s. 1948]]</p>
${sekil('alan','Elija la cirugía y compare la cobertura')}
<p>En la cirugía de la pared torácica o abdominal puede proporcionarse anestesia quirúrgica o analgesia postoperatoria. [[K7 s. 1948]] Entre los ejemplos están la mastectomía, la reparación de hernia inguinal o abdominal y las intervenciones abdominales unilaterales más invasivas, como la nefrectomía abierta o la colecistectomía. [[K7 s. 1948]]</p>
<ul><li><b>Mastectomía simple.</b> Para los dermatomas T2–T6 se espera que basten las inyecciones en los niveles T3 y T5. [[K7 s. 1948]]</li>
<li><b>Disección de ganglios linfáticos axilares.</b> K7 describe una inyección adicional en T2 para cubrir los dermatomas C7–T2. [[K7 s. 1948]]</li>
<li><b>Hernia.</b> En la reparación de hernia inguinal debe cubrirse T10–L2. [[K7 s. 1948]] En la hernia ventral se necesitan inyecciones bilaterales que correspondan al nivel del campo quirúrgico. [[K7 s. 1948]]</li></ul>
<h3>Distribución del nervio y límites del espacio</h3>
<p>Al salir por el agujero, el nervio espinal se divide en dos. [[K7 s. 1948]] La rama anterior, más grande, va a la piel y los músculos de la pared anterolateral del tronco y de las extremidades; la rama posterior, más pequeña, va a la piel y los músculos de la espalda y el cuello. [[K7 s. 1948]]</p>
<p>El espacio paravertebral torácico está limitado por detrás por el ligamento costotransverso superior, anterolateralmente por la pleura parietal y medialmente por la vértebra y el agujero intervertebral. [[K7 s. 1948]] Las cabezas de las costillas forman los límites superior e inferior del espacio. [[K7 s. 1948]]</p>
<h3>Contar el nivel y determinar el punto de entrada</h3>
<p>El paciente se sienta y flexiona la columna. [[K7 s. 1949]] En el tórax, cuente a partir de la prominente apófisis espinosa de C7 y, para los niveles lumbares, tome como referencia las crestas ilíacas. [[K7 s. 1949]] Haga una marca 2,5 cm lateral al punto medio del borde superior de cada apófisis espinosa. [[K7 s. 1949]]</p>
<p>Como las apófisis espinosas torácicas están inclinadas hacia abajo, la raíz se busca lateral a la apófisis espinosa situada un nivel por encima. [[K7 s. 1949]] Por ejemplo, la raíz T4 está lateral a la apófisis espinosa de T3. [[K7 s. 1949]] En la ecografía, las apófisis transversas pueden contarse desde la primera costilla (T1) hacia abajo o desde la duodécima (T12) hacia arriba. [[K7 s. 1949]]</p>
${sekil('pv','Signos de entrada en el espacio paravertebral y de difusión en su interior')}
<div class="viz"><div class="viz-head"><h3>Bloqueo paravertebral torácico: referencias de superficie</h3></div><div data-viz="kl23g_pvresim"></div><p class="viz-cap" aria-live="polite">Contando desde C7, se coloca una aguja de Tuohy de 20 G 2,5 cm lateral al borde superior de la apófisis espinosa. [[K7 s. 1949–1950]]</p></div>
<ul><li><b>Entrada con referencias de superficie.</b> Desde cada marca, avance la aguja de Tuohy de 20 G perpendicular a la piel hasta tocar la apófisis transversa. [[K7 s. 1950]] Retire la aguja ligeramente, diríjala hacia caudal y avance 1 cm más. [[K7 s. 1949–1950]] Al atravesar el ligamento costotransverso puede notarse un chasquido o una pérdida de resistencia. [[K7 s. 1950]]</li>
<li><b>Signo de colocación.</b> Algunos profesionales usan la jeringa de pérdida de resistencia y otros, el movimiento de la pared torácica observado con un estimulador nervioso. [[K7 s. 1950]] En cada nivel se administran 5 mL de anestésico local. [[K7 s. 1950]] Como la profundidad de la apófisis transversa es una estimación, el riesgo de neumotórax es relativamente alto; medir la profundidad con ecografía antes de la entrada podría reducir este riesgo en teoría. [[K7 s. 1950]]</li>
<li><b>Entrada con ecografía.</b> Con una sonda convexa ancha, reconozca conjuntamente la apófisis transversa, la cabeza de la costilla, el ligamento costotransverso y la pleura. [[K7 s. 1950]] En la imagen parasagital se aborda de caudal a craneal y, en la transversal, de lateral a medial. [[K7 s. 1950]] Para valorar la colocación ayuda seguir en el plano el paso de la aguja a través del ligamento y, durante la inyección de 5–10 mL en cada nivel, el desplazamiento anterior de la pleura. [[K7 s. 1950–1951]]</li></ul>
<h3>Duración del efecto y complicaciones</h3>
<ul><li>Con un anestésico local de acción prolongada, el bloqueo dura aproximadamente 24 h. [[K7 s. 1948]] Puede colocarse un catéter perineural, pero la difusión a varios niveles desde un solo catéter es variable. [[K7 s. 1948]]</li>
<li>La principal complicación de la inyección torácica es el neumotórax; en la inyección lumbar, están en riesgo las estructuras retroperitoneales. [[K7 s. 1948]] El desarrollo de un bloqueo simpático en varios niveles torácicos puede causar hipotensión y bradicardia. [[K7 s. 1948]]</li></ul><details class="kl23g-sina"><summary>En la analgesia unilateral prolongada, ¿cómo se distinguen los abordajes intercostal y paravertebral?</summary><p>El elevado flujo sanguíneo de los tejidos intercostales elimina rápidamente el fármaco, y aquí es difícil colocar un catéter. [[K7 s. 1946]] En el abordaje paravertebral es posible una analgesia de aproximadamente un día con un fármaco de acción prolongada, o la administración por catéter, pero no puede suponerse que el anestésico administrado por un solo catéter llegue a todos los niveles quirúrgicos. [[K7 s. 1948]]</p></details></section>

<section class="wrap blk ders-sec" id="kl23g-esp"><h2>En el bloqueo ESP, siga la difusión en la cara profunda del músculo</h2>
<p class="intro">En el bloqueo del plano del erector de la columna (ESP), el objetivo es administrar una única inyección entre el músculo y la apófisis transversa para obtener una difusión longitudinal que abarque varios dermatomas. [[K7 s. 1951–1952]]</p>
${sekil('esp','Siga la cobertura muscular y la dirección de la difusión')}
<p>El bloqueo ESP, descrito por primera vez en 2016 para el dolor neuropático de la pared torácica, se generalizó rápidamente en los años siguientes. [[K7 s. 1951]] Puede ser una alternativa al bloqueo paravertebral en cirugías de la pared toracoabdominal y proporcionar analgesia en las fracturas costales. [[K7 s. 1951]]</p>
<ul><li><b>Grupo muscular.</b> Los músculos iliocostal, longísimo y espinoso extienden y rotan conjuntamente el esqueleto axial. [[K7 s. 1951]] En el tórax superior, superficiales a estos músculos están el trapecio y el romboides y, en el tórax inferior, el dorsal ancho. [[K7 s. 1951]]</li>
<li><b>Imagen y aguja.</b> Con una sonda lineal o convexa ancha colocada parasagitalmente sobre la espalda, vea las capas musculares sobre las apófisis transversas. [[K7 s. 1952]] La aguja larga puede dirigirse hacia arriba desde el extremo caudal de la sonda o hacia abajo desde el extremo craneal. [[K7 s. 1952]] Avance la aguja en el plano de la imagen hasta tocar la apófisis transversa. [[K7 s. 1952]]</li>
<li><b>Difusión.</b> Como con una sola inyección se pretende cubrir un área amplia, se usan 30–50 mL de anestésico local. [[K7 s. 1952]] Debe verse que el líquido se difunde por debajo del músculo, a varios niveles espinales tanto por encima como por debajo de la inyección. [[K7 s. 1952]]</li></ul>
<p>Aunque se ha propuesto la difusión al espacio paravertebral, el mecanismo de acción del ESP no está del todo aclarado. [[K7 s. 1951]] En los estudios aleatorizados, la analgesia ha resultado más débil que con el bloqueo paravertebral. [[K7 s. 1951]]</p>
<p>La sencillez de la técnica puede ser una ventaja para profesionales con experiencia limitada o para centros con medios restringidos para manejar las complicaciones paravertebrales. [[K7 s. 1951]] También en el bloqueo ESP se ha descrito neumotórax. [[K7 s. 1951]]</p></section>

<section class="wrap blk ders-sec" id="kl23g-pecs"><h2>En los bloqueos PECS I y II, ¿qué nervios se añaden al cambiar el espacio muscular?</h2>
<p class="intro">El alcance del bloqueo PECS, una alternativa menos invasiva al bloqueo paravertebral en la cirugía de la pared torácica, depende de entre qué músculos se administre el anestésico local. [[K7 s. 1952]]</p>
${sekil('pektoral','Localice los músculos y los dos planos de inyección')}
${sekil('pecs','Pase del PECS I al PECS II')}
<ul><li><b>PECS I.</b> En este bloqueo, descrito por primera vez en 2011, se apunta a nivel de la tercera costilla a los nervios pectorales medial y lateral entre el pectoral mayor y el menor. [[K7 s. 1952]]</li>
<li><b>PECS II.</b> En la técnica modificada, descrita al año siguiente, se añade a la primera inyección una segunda entre el pectoral menor y el serrato anterior. [[K7 s. 1952–1953]] Así se pretende bloquear también el nervio intercostobraquial, los nervios intercostales tercero a sexto y el nervio torácico largo. [[K7 s. 1952]]</li></ul>
<ol><li>Coloque la sonda lineal de alta frecuencia en la línea medioclavicular, oblicua al plano parasagital. [[K7 s. 1952]] Identifique los vasos axilares junto con los músculos pectoral mayor y menor. [[K7 s. 1952]]</li>
<li>Siga los músculos hacia sus inserciones. [[K7 s. 1952]] Podrá ver el serrato anterior profundo a los músculos pectorales y superficial a la tercera y la cuarta costilla. [[K7 s. 1952]]</li>
<li>Avance la aguja en el plano desde el borde lateral de la sonda y administre 10–15 mL entre el mayor y el menor, observando la difusión entre los músculos. [[K7 s. 1952]] Para el PECS II, atraviese el menor y administre otros 10–15 mL entre el menor y el serrato. [[K7 s. 1952–1953]]</li></ol></section>

<section class="wrap blk ders-sec" id="kl23g-sap"><h2>En el bloqueo SAP, apunte a las ramas cutáneas laterales</h2>
<p class="intro">El bloqueo del plano del serrato anterior (SAP) desplaza el objetivo del bloqueo pectoral en sentido proximal, entre el serrato anterior y el dorsal ancho. [[K7 s. 1953]]</p>
${sekil('sap','Posición del paciente y de la sonda para el SAP')}
<p>Esta región está cerca del punto donde las ramas cutáneas laterales de los nervios intercostales atraviesan el serrato anterior. [[K7 s. 1953]] El objetivo es bloquear, a través de estas ramas, la pared torácica del mismo lado. [[K7 s. 1953–1954]] El SAP, como el ESP y el PECS, es una opción más superficial que el bloqueo paravertebral para la anestesia o la analgesia unilateral de la pared torácica. [[K7 s. 1953–1954]]</p>
<ol><li>El paciente se coloca en decúbito prono, el hombro del lado del bloqueo en abducción y el brazo detrás de la cabeza. [[K7 s. 1954–1955]] Coloque la sonda lineal sagitalmente sobre el tórax y cuente hacia abajo para localizar la cuarta o la quinta costilla. [[K7 s. 1954]]</li>
<li>Manteniendo las costillas en corte transversal, deslice la sonda hacia la línea axilar media. [[K7 s. 1954]] Aquí la sonda queda casi en plano coronal y se ve el serrato anterior justo sobre las costillas y, encima de él, el dorsal ancho. [[K7 s. 1954]]</li>
<li>Entre por el lado superomedial de la sonda y dirija la aguja en dirección inferolateral, entre estos dos músculos. [[K7 s. 1954]] Mediante la hidrodisección del plano con la inyección, pueden depositarse 20–30 mL de anestésico local. [[K7 s. 1954]]</li></ol>
<p>Según el libro, incluso en personas obesas la profundidad del objetivo no debe superar 1–3 cm; el libro advierte del riesgo de lesionar la pleura si se avanza más allá. [[K7 s. 1954]] Hacen falta más estudios para comparar los nuevos bloqueos de la pared torácica entre sí y con el bloqueo paravertebral. [[K7 s. 1954]]</p><details class="kl23g-sina"><summary>Cuando ve el serrato anterior, ¿cómo distingue los planos del PECS II y del SAP?</summary><p>En la pared torácica anterior, para el PECS II reconozca el pectoral menor sobre el serrato. [[K7 s. 1952–1953]] En la línea axilar media, para el SAP se permanece de nuevo en la superficie del serrato, pero el músculo superior que el líquido separa es ahora el dorsal ancho. [[K7 s. 1954]]</p></details></section>

<section class="wrap blk ders-sec" id="kl23g-p1"><h2>Part I · Verdadero/falso múltiple</h2><p>Valore cada afirmación por separado.</p>
<div class="viz"><div data-viz="mtf" data-q="kl23g-1"></div></div>
<div class="viz"><div data-viz="mtf" data-q="kl23g-2"></div></div>
<div class="viz"><div data-viz="mtf" data-q="kl23g-3"></div></div></section>
<section class="wrap blk ders-sec" id="kl23g-p2"><h2>Part II · SOE 3 · Anestesia clínica</h2>
<div class="card soe-soru"><b>Pregunta inicial</b><p>Planifica un bloqueo paravertebral para una mastectomía simple. [[K7 s. 1948]] ¿Qué área cubre y cómo? Si se añade una disección de ganglios linfáticos axilares, ¿cómo cambia su plan?</p></div>
<h3>Esquema de respuesta</h3><ol class="iskelet"><li>Se necesita cubrir T2–T6 y espero una difusión de uno o dos dermatomas hacia arriba y hacia abajo desde cada inyección. [[K7 s. 1948]] Elijo T3 y T5; si se añade disección axilar, planifico una inyección adicional en T2 para cubrir C7–T2. [[K7 s. 1948]]</li>
<li>Con ecografía identifico la apófisis transversa, la cabeza de la costilla, el ligamento costotransverso y la pleura. [[K7 s. 1950]] Sigo la aguja en el plano y, al administrar 5–10 mL en cada nivel, busco el desplazamiento anterior de la pleura. [[K7 s. 1950–1951]]</li>
<li>Tengo en cuenta el riesgo de neumotórax y la hipotensión o la bradicardia debidas al bloqueo simpático a varios niveles. [[K7 s. 1948]]</li></ol>
<div class="note"><b>Dibuje/Explique.</b> En un corte de la pared torácica, ordene el pectoral mayor, el pectoral menor y el serrato anterior. Señale la inyección del PECS I y, después, muestre el plano añadido en el PECS II y los nervios objetivo. [[K7 s. 1952–1953]]</div>
<p><b>Posibles preguntas adicionales.</b> Al repetir las inyecciones intercostales a varios niveles, ¿qué riesgo sistémico cobra importancia? [[K7 s. 1946]] En el ESP, ¿dónde espera ver el líquido? [[K7 s. 1952]] En el SAP, ¿qué espacio muscular sigue para no acercarse a la pleura? [[K7 s. 1954]]</p></section>
<section class="wrap blk ders-sec" id="kl23g-ozet"><h2>Resumen</h2><ul class="ozet">
<li>En el plexo cervical, el abordaje superficial se dirige a las ramas cutáneas y el profundo, a las raíces, y ambos pueden causar parálisis del hemidiafragma. [[K7 s. 1940]]</li>
<li>El bloqueo intercostal se repite en cada dermatoma y la elevada absorción sistémica por unidad de dosis limita las inyecciones múltiples. [[K7 s. 1946]]</li>
<li>La cobertura paravertebral suele extenderse uno o dos dermatomas por encima y por debajo de la inyección. [[K7 s. 1948]] En el ESP, la difusión se observa en la cara profunda del músculo a lo largo de varios niveles espinales. [[K7 s. 1952]]</li>
<li>El plano del PECS I se sitúa entre el pectoral mayor y el menor; el plano adicional del PECS II, entre el menor y el serrato, y el plano del SAP, entre el dorsal ancho y el serrato. [[K7 s. 1952–1954]]</li></ul>
<div data-viz="tamam" data-modul="klinik" data-bolum="23g"></div>
<nav class="ders-gec" aria-label="Entre lecciones"><a href="#/dersler/klinik/23f">← Bloqueos del nervio ciático (parasacro, subglúteo, poplíteo), del tobillo y PENG</a><a href="#/dersler/klinik/23h">Siguiente: Bloqueos de la pared abdominal (TAP, vaina del recto y cuadrado lumbar) →</a></nav></section>`
  };
})();
