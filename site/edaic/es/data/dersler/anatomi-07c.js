VERI.sorular = VERI.sorular || {};
VERI.sorular['an07c-1'] = {
  no: 1, kok: 'Referencias de superficie y músculos', kagit: 'Paper A · Anatomía', kaynak: '[[K5 s. 314–318]]',
  onermeler: [
    { t: 'El plano subcostal pasa por el cuerpo de L1.', d: false, n: 'El plano subcostal está a la altura de L3 y el plano transpilórico a la de L1. [[K5 s. 315]]' },
    { t: 'Las intersecciones tendinosas del recto se adhieren a la vaina anterior.', d: true, n: 'Estas adherencias limitan la difusión del anestésico local en el compartimento anterior. [[K5 s. 315]]' },
    { t: 'El piramidal se sitúa por detrás del recto.', d: false, n: 'Cuando existe, se extiende del pubis a la línea alba por delante del recto. [[K5 s. 315]]' },
    { t: 'Por encima de la cresta, las fibras del oblicuo interno se dirigen hacia arriba y medialmente.', d: true, n: 'A este nivel el oblicuo externo se dirige hacia abajo y medialmente, y el oblicuo interno hacia arriba y medialmente. [[K5 s. 317]]' },
    { t: 'En la espiración forzada, los músculos abdominales tiran de las costillas inferiores hacia arriba.', d: false, n: 'Al llevar las costillas inferiores hacia abajo y medialmente, aumentan la presión intraabdominal. [[K5 s. 318]]' },
  ],
};
VERI.sorular['an07c-2'] = {
  no: 2, kok: 'Vaina del recto y vasos epigástricos', kagit: 'Paper A · Anatomía', kaynak: '[[K5 s. 315–319]]',
  onermeler: [
    { t: 'Por encima del reborde costal, el recto se apoya directamente sobre los cartílagos costales.', d: true, n: 'A este nivel, la cubierta anterior la forma solo la aponeurosis del oblicuo externo. [[K5 s. 315]]' },
    { t: 'Por debajo de la línea de Douglas, la aponeurosis del transverso pasa por detrás del recto.', d: false, n: 'A este nivel las tres aponeurosis pasan por delante del recto. [[K5 s. 316]]' },
    { t: 'En el bloqueo de la vaina del recto, la diana está justo por delante de la vaina posterior.', d: true, n: 'El objetivo es depositar el anestésico local dentro de la vaina, por detrás del recto. [[K5 s. 318]]' },
    { t: 'La arteria epigástrica inferior rodea el anillo inguinal profundo por su lado medial.', d: true, n: 'Nace de la arteria ilíaca externa y, medialmente al anillo, se dirige por debajo de la línea arqueada. [[K5 s. 319]]' },
    { t: 'La arteria epigástrica superior es una rama terminal de la arteria torácica interna.', d: true, n: 'Entra en la vaina por detrás del séptimo cartílago costal. [[K5 s. 319]]' },
  ],
};
VERI.sorular['an07c-3'] = {
  no: 3, kok: 'Segmentos y nervios inguinales', kagit: 'Paper A · Anatomía', kaynak: '[[K5 s. 319–320]]',
  onermeler: [
    { t: 'La piel del ombligo corresponde al segmento T7.', d: false, n: 'T7 corresponde a la piel del xifoides y T10 a la del ombligo. [[K5 s. 319]]' },
    { t: 'La rama cutánea lateral de T12 desciende hasta la parte superolateral de la nalga.', d: true, n: 'Las ramas laterales de los nervios subcostal e iliohipogástrico llegan a esta piel sin dividirse. [[K5 s. 320]]' },
    { t: 'El nervio ilioinguinal discurre en el conducto inguinal por detrás del cordón espermático.', d: false, n: 'Recorre el conducto por la cara anterior del cordón. [[K5 s. 320]]' },
    { t: 'L1 se divide por delante del cuadrado lumbar en los nervios iliohipogástrico e ilioinguinal.', d: true, n: 'Ambas ramas perforan el transverso y se sitúan entre el oblicuo interno y el transverso. [[K5 s. 320]]' },
    { t: 'Las ramas terminales del nervio iliohipogástrico llegan a la piel suprapúbica.', d: true, n: 'El nervio avanza por encima del conducto inguinal, profundo al músculo oblicuo externo. [[K5 s. 320]]' },
  ],
};

const AN07C_NAV = [
  ['yuzey', 'Referencias de superficie'], ['rektus', 'Recto'], ['kilif', 'Capas de la vaina'],
  ['katman', 'Pared lateral'], ['damar', 'Vasos'], ['kesit', 'Bloqueo del recto'],
  ['kasik', 'Nervios inguinales'], ['p1', 'Part I'], ['p2', 'Part II'], ['ozet', 'Resumen'],
];

SAYFALAR['dersler/anatomi/07c'] = {
  grup: 'dersler', eyebrow: 'Anatomía · Capítulo 7 · Lección 07c', baslik: 'Pared abdominal',
  lede: 'Para elegir el lugar del bloqueo en la pared abdominal hay que valorar conjuntamente la referencia en superficie, el plano muscular profundo y los nervios que discurren por él. [[K5 s. 314–320]]',
  html: `
<nav class="wrap ders-nav" aria-label="En esta lección">${AN07C_NAV.map(([id, ad], i) => `<button type="button" data-scroll="an07c-${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>
<section class="wrap blk ders-sec" id="an07c-yuzey">
  <h2>De la superficie al nivel vertebral</h2>
  <p class="intro">El xifoides, el reborde costal y las crestas ilíacas ayudan a estimar el nivel de las estructuras profundas. [[K5 s. 314–315]]</p>
  <div class="viz"><div data-viz="an07c_yuzey"></div><p class="viz-cap" aria-live="polite"></p></div>
  <dl class="an07c-satir">
    <dt>Xifoides</dt><dd>Se sitúa a la altura del cuerpo de T9. [[K5 s. 314]]</dd>
    <dt>Plano transpilórico</dt><dd>Pasa por el punto medio entre la escotadura yugular y el pubis, a nivel de L1. [[K5 s. 315]] Puede localizarse aproximadamente a una distancia equivalente al ancho de una mano por debajo del xifoides. [[K5 s. 315]]</dd>
    <dt>Plano subcostal</dt><dd>El reborde costal se extiende desde el xifoides hacia abajo y lateralmente hasta el borde inferior de la 10.ª costilla. [[K5 s. 315]] Su límite inferior está a la altura de L3; las costillas 11.ª y 12.ª, más cortas, no alcanzan el reborde costal. [[K5 s. 315]]</dd>
    <dt>Ombligo</dt><dd>Suele corresponder al espacio L3–L4; en niños, personas obesas y gestantes está más abajo. [[K5 s. 315]]</dd>
    <dt>Línea intercrestal</dt><dd>Al unir los puntos más altos de las crestas ilíacas, la línea suele pasar por L4. [[K5 s. 315]] Como en el adulto la médula espinal suele terminar en la unión L1–L2, esta línea puede indicar un nivel seguro para la punción lumbar. [[K5 s. 315]]</dd>
  </dl>
</section>
<section class="wrap blk ders-sec" id="an07c-rektus">
  <h2>Pared anterior y recto del abdomen</h2>
  <p class="intro">El recto se ensancha desde el pubis hacia arriba y se inserta en los cartílagos costales. [[K5 s. 315]]</p>
  <div class="viz"><div data-viz="an07c_rektus"></div><p class="viz-cap" aria-live="polite"></p></div>
  <div class="cols"><div class="card"><h3>Fascia superficial</h3>
  <p>No existe una fascia profunda que rodee el tronco; una cubierta así impediría la respiración profunda y la expansión del abdomen. [[K5 s. 315]] En el abdomen inferior, la parte grasa de la fascia superficial se denomina de Camper y la parte que se vuelve fibrosa en profundidad, de Scarpa. [[K5 s. 315]] Entre ambas no hay un límite nítido. [[K5 s. 315]]</p></div>
  <div class="card"><h3>Inserción y línea media</h3>
  <p>El origen del recto en la cresta del pubis y la sínfisis mide 2,5 cm de ancho, y su inserción en los cartílagos costales 5.º–7.º, 7,5 cm. [[K5 s. 315]] Las aponeurosis de la vaina se unen en la línea media y forman la línea alba, casi avascular, que va del pubis al xifoides. [[K5 s. 317]] Esta línea es estrecha y difícil de distinguir abajo, y se ensancha por encima del ombligo. [[K5 s. 317]]</p></div></div>
  <p>Las tres intersecciones tendinosas, restos del origen embrionario segmentario, se encuentran en el xifoides, en el ombligo y a medio camino entre ambos. [[K5 s. 315]] A veces se observa una cuarta intersección por debajo del ombligo. [[K5 s. 315]] Estas intersecciones, presentes solo en la cara anterior, se adhieren a la vaina anterior; por ello el anestésico local no puede difundirse libremente entre los compartimentos por delante, mientras que sí puede hacerlo por detrás. [[K5 s. 315]]</p>
  <p>El pequeño músculo piramidal, triangular y no siempre presente, se extiende del pubis a la línea alba por delante del recto. [[K5 s. 315]]</p>
</section>
<section class="wrap blk ders-sec" id="an07c-kilif">
  <h2>¿Qué hay detrás del recto?</h2>
  <p class="intro">El lecho posterior del recto, de arriba abajo, está formado por cartílago, músculo, aponeurosis y tejido areolar laxo. [[K5 s. 316]]</p>
  <div class="viz"><div data-viz="an07c_kilif"></div><p class="viz-cap" aria-live="polite"></p></div>
  <ol class="iskelet">
    <li><b>Por encima del reborde costal.</b> El recto se apoya directamente sobre el cartílago. [[K5 s. 315]] Como el oblicuo interno y el transverso no ascienden por encima del reborde costal, por delante solo hay aponeurosis del oblicuo externo. [[K5 s. 315]]</li>
    <li><b>Epigastrio superior.</b> Hasta 5–8 cm por debajo del reborde costal, las fibras musculares del transverso se acercan a la línea media y se distinguen en la pared posterior de la vaina. [[K5 s. 315–316]]</li>
    <li><b>Mayor parte de la vaina.</b> La aponeurosis del oblicuo interno se divide en dos hojas que envuelven el recto. [[K5 s. 315]] La aponeurosis del oblicuo externo refuerza la hoja anterior y la del transverso refuerza la posterior. [[K5 s. 315]]</li>
    <li><b>Por debajo de la línea arqueada de Douglas.</b> Por debajo de esta línea, situada a medio camino entre el ombligo y el pubis, las tres aponeurosis están por delante del recto. [[K5 s. 316]] Por detrás del músculo quedan, en este orden, la fascia transversalis, la grasa extraperitoneal y el peritoneo. [[K5 s. 316]]</li>
  </ol>
</section>
<section class="wrap blk ders-sec" id="an07c-katman">
  <h2>Los tres músculos de la pared lateral y el plano nervioso</h2>
  <p class="intro">Para buscar los nervios en la pared lateral, siga el plano entre el segundo y el tercer músculo desde la superficie. [[K5 s. 319]]</p>
  <div class="viz"><div data-viz="an07c_katman"></div><p class="viz-cap" aria-live="polite"></p></div>
  <p>El territorio de los tres músculos está limitado por delante por el recto, por detrás por los músculos lumbares, por arriba por el reborde costal y por abajo por la cresta ilíaca. [[K5 s. 317]] Sus prolongaciones mediales se incorporan a la vaina del recto y se unen en la línea alba. [[K5 s. 317]]</p>
  <dl class="an07c-satir">
    <dt>Por encima de la cresta ilíaca</dt><dd>Las fibras del oblicuo externo se dirigen hacia abajo y medialmente, las del oblicuo interno hacia arriba y medialmente, y las del transverso transversalmente. [[K5 s. 317]]</dd>
    <dt>Por debajo de la cresta</dt><dd>Los tres músculos son aponeuróticos y sus fibras, dirigidas hacia abajo y medialmente, participan en la estructura del conducto inguinal. [[K5 s. 317]]</dd>
    <dt>En la respiración</dt><dd>En la espiración forzada y al toser, los músculos abdominales aumentan la presión intraabdominal y llevan las costillas inferiores hacia abajo y medialmente. [[K5 s. 318]] La electromiografía no ha demostrado que participen en la inspiración. [[K5 s. 318]]</dd>
  </dl>
  <h3>Del tórax a la piel abdominal</h3>
  <p>La pared abdominal está inervada por las ramas primarias anteriores de T7–L1. [[K5 s. 319]] Los nervios intercostales T7–T11 y el nervio subcostal T12 entran en la pared entre las digitaciones musculares entrelazadas del diafragma y del transverso. [[K5 s. 319]] Los nervios que en el tórax discurren entre el músculo intercostal interno y el íntimo avanzan en el abdomen entre el oblicuo interno y el transverso. [[K5 s. 319]] Se dirigen medialmente hacia la parte posterior del recto, lo perforan y alcanzan la piel que lo cubre. [[K5 s. 319]]</p>
  <p><b>Referencias cutáneas.</b> El xifoides corresponde a T7, el ombligo a T10 y la ingle a L1. [[K5 s. 319]]</p>
  <p>Para seguir las capas en una disección, se puede doblar la vaina anterior medialmente; al levantar el oblicuo externo queda expuesto el oblicuo interno. [[K5 s. 316]] En la disección más profunda del libro, al levantar el recto se muestra la vaina posterior y, al abrir una ventana en el oblicuo interno, los nervios intercostales inferiores, el nervio subcostal y el primer nervio lumbar sobre el transverso. [[K5 s. 317]] En la pared torácica, la disección superficial llega a los intercostales internos; en una vista más profunda se distinguen la capa intercostal íntima y la pleura. [[K5 s. 316–317]]</p>
  <h3>Ramas cutáneas laterales</h3>
  <ul><li>Todos los nervios, salvo el ilioinguinal, emiten una rama cutánea lateral en la línea axilar media. [[K5 s. 320]]</li>
  <li>Las ramas laterales de T7–T11 se dividen en ramas anterior y posterior e inervan la piel desde el borde lateral del recto hasta el erector de la columna. [[K5 s. 320]]</li>
  <li>Las ramas laterales de T12 y del nervio iliohipogástrico descienden sin dividirse y llegan a la cara superolateral de la nalga. [[K5 s. 320]]</li>
  <li>Cada uno de los nervios T7–T12 va acompañado de una pequeña rama colateral paralela. [[K5 s. 320]] El libro considera el nervio ilioinguinal como colateral del iliohipogástrico, lo que explica que no tenga rama cutánea lateral. [[K5 s. 320]]</li></ul>
  <a href="https://atlas.anesthesiabriefs.com/nerve-block/?blok=tap">Atlas de bloqueos nerviosos · Bloqueo TAP lateral</a>
</section>
<section class="wrap blk ders-sec" id="an07c-damar">
  <h2>Siga los vasos epigástricos</h2>
  <p class="intro">En la rica red vascular de la pared abdominal, los vasos epigástricos inferiores y superiores de la vaina posterior son especialmente importantes para el bloqueo del recto. [[K5 s. 319]]</p>
  <div class="viz"><div data-viz="an07c_damar"></div><p class="viz-cap" aria-live="polite"></p></div>
  <dl class="an07c-satir">
    <dt>De abajo arriba</dt><dd>La arteria epigástrica inferior nace de la ilíaca externa, rodea medialmente el anillo inguinal profundo y entra en la vaina posterior por debajo de la línea arqueada. [[K5 s. 319]]</dd>
    <dt>De arriba abajo</dt><dd>La arteria epigástrica superior, más pequeña, es una rama terminal de la arteria torácica interna. [[K5 s. 319]] Entra en la vaina por detrás del séptimo cartílago costal, desciende verticalmente y se anastomosa con la epigástrica inferior. [[K5 s. 319]]</dd>
  </dl>
  <p>Trace la proyección en superficie desde el pulso femoral en la ingle, con una ligera curva hasta un punto situado a un través de dedo del ombligo en dirección lateral y, desde allí, en vertical hasta el reborde costal. [[K5 s. 319]] El trayecto puede variar notablemente; en la vaina posterior suelen existir ramas arteriales grandes que ascienden en dirección superomedial. [[K5 s. 319]] La aguja o un instrumento trazador pueden desgarrar cualquiera de estas ramas. [[K5 s. 319]]</p>
</section>
<section class="wrap blk ders-sec" id="an07c-kesit">
  <h2>Diana en el bloqueo de la vaina del recto</h2>
  <p class="intro">Para la analgesia en una incisión de la pared abdominal anterior, el anestésico local puede depositarse dentro de la vaina, justo por delante de la hoja posterior. [[K5 s. 318]]</p>
  <div class="viz"><div data-viz="an07c_kesit"></div><p class="viz-cap" aria-live="polite"></p></div>
  <ol class="iskelet">
    <li><b>Referencia de superficie.</b> El libro describe, entre las distintas técnicas, inyecciones múltiples por encima y por debajo del ombligo, a 2–5 cm lateralmente a él. [[K5 s. 318–319]]</li>
    <li><b>Vaina anterior.</b> La pared anterior es firme y ofrece una resistencia evidente a la aguja en toda su longitud. [[K5 s. 316]] Con una aguja de bisel corto o roma, al atravesar la vaina puede notarse un «pop». [[K5 s. 319]]</li>
    <li><b>Vaina posterior.</b> La sensación de raspado al mover la aguja hacia delante y hacia atrás puede ayudar a reconocer la vaina posterior. [[K5 s. 319]] El músculo blando del epigastrio superior y la ausencia de pared aponeurótica posterior sobre el pubis dificultan esta distinción. [[K5 s. 316]]</li>
  </ol>
  <p>Cuando se hacen varias inyecciones, sobre todo si se combinan los bloqueos del recto e ilioinguinal para una incisión del abdomen inferior, debe tenerse en cuenta la dosis total de anestésico local. [[K5 s. 319]]</p>
  <a href="https://atlas.anesthesiabriefs.com/nerve-block/?blok=rektus">Atlas de bloqueos nerviosos · Bloqueo de la vaina del recto</a>
</section>
<section class="wrap blk ders-sec" id="an07c-kasik">
  <h2>De L1 a la ingle</h2>
  <p class="intro">L1 se divide en dos ramas por delante del cuadrado lumbar; los nervios iliohipogástrico e ilioinguinal perforan el transverso y se sitúan entre el oblicuo interno y el transverso. [[K5 s. 320]]</p>
  <div class="viz"><div data-viz="an07c_kasik"></div><p class="viz-cap" aria-live="polite"></p></div>
  <dl class="an07c-satir"><dt>Iliohipogástrico</dt><dd>Perfora el oblicuo interno justo por encima y por delante de la espina ilíaca anterosuperior. [[K5 s. 320]] Avanza justo por encima del conducto inguinal, profundo al oblicuo externo, y llega a la piel suprapúbica. [[K5 s. 320]]</dd>
  <dt>Ilioinguinal</dt><dd>Tras perforar el oblicuo interno, atraviesa el conducto inguinal por delante del cordón espermático. [[K5 s. 320]] Sale por el anillo superficial o por la aponeurosis adyacente del oblicuo externo e inerva la piel del escroto o del labio mayor y de la parte superior adyacente del muslo. [[K5 s. 320]]</dd></dl>
  <h3>Reparación de la hernia inguinal</h3>
  <p>El bloqueo de estos dos nervios puede proporcionar anestesia o analgesia posoperatoria en la reparación de la hernia inguinal; si se necesita anestesia, debe bloquearse también la rama genital del nervio genitofemoral. [[K5 s. 320]]</p>
  <ol class="iskelet">
    <li><b>Entrada.</b> Según el libro, la aguja de bisel corto o roma se introduce desde un punto situado 2 cm en dirección medial y 2 cm por debajo de la espina ilíaca anterosuperior, en dirección al pubis, con un ángulo de 45–60°. [[K5 s. 320]]</li>
    <li><b>Primera inyección.</b> El paso a través de la aponeurosis del oblicuo externo puede reconocerse por un «pop» o una pérdida brusca de resistencia; aquí se administran 7–10 mL de anestésico local. [[K5 s. 320]]</li>
    <li><b>Segunda inyección.</b> Se avanza 1–2 cm más en el oblicuo interno, que ofrece menor resistencia y se administran otros 7–10 mL. [[K5 s. 320]]</li>
    <li><b>Rama genital.</b> Puede bloquearse con 10 mL de anestésico local por debajo del ligamento inguinal, justo lateralmente al tubérculo del pubis. [[K5 s. 320]]</li>
  </ol>
  <a href="https://atlas.anesthesiabriefs.com/nerve-block/?blok=ql">Atlas de bloqueos nerviosos · Bloqueo transmuscular del cuadrado lumbar</a>
</section>
<section class="wrap blk ders-sec" id="an07c-p1">
  <h2>Part I · Verdadero/falso múltiple</h2><p>Indique si cada afirmación es verdadera o falsa y después abra la justificación.</p>
  <div class="viz"><div data-viz="mtf" data-q="an07c-1"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="an07c-2"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="an07c-3"></div></div>
</section>
<section class="wrap blk ders-sec" id="an07c-p2">
  <h2>Part II · SOE 1 · Anatomía aplicada</h2>
  <div class="card soe-soru"><span class="tag basic">Pregunta inicial</span><p>Está planteando un bloqueo de la vaina del recto para una incisión periumbilical. ¿Cómo mostraría la diana en un corte? ¿Cómo cambian las capas que reconoce a medida que la incisión se acerca al pubis?</p></div>
  <h3>Esquema de respuesta</h3><ol class="iskelet">
  <li>Sitúo el ombligo aproximadamente a la altura del espacio L3–L4 y lo relaciono con el dermatoma T10. [[K5 s. 315]] [[K5 s. 319]]</li>
  <li>Muestro las dos hojas de la aponeurosis del oblicuo interno que envuelven el recto, con la aportación del oblicuo externo por delante y del transverso por detrás. [[K5 s. 315]]</li>
  <li>Marco la diana justo por delante de la vaina posterior y explico que las intersecciones tendinosas limitan la difusión en el compartimento anterior. [[K5 s. 315]] [[K5 s. 318]]</li>
  <li>Señalo los vasos epigástricos en la vaina posterior y las ramas superomediales que la aguja puede encontrar. [[K5 s. 319]]</li>
  <li>Indico que por debajo de la línea arqueada, a medio camino entre el ombligo y el pubis, las tres aponeurosis pasan por delante. [[K5 s. 316]]</li>
  <li>Enumero aquí, por detrás del recto, la fascia transversalis, la grasa extraperitoneal y el peritoneo. [[K5 s. 316]]</li></ol>
  <div class="cols"><div class="note"><b>Dibuje.</b> Dibuje un corte transversal por encima y otro por debajo de la línea arqueada. Siga las aponeurosis desde los tres músculos laterales hasta la línea media y marque la diana del bloqueo en el corte superior. [[K5 s. 315–316]] [[K5 s. 318]]</div>
  <div class="note plain"><b>Posibles preguntas adicionales.</b> ¿Entre qué dos músculos se sitúa el nervio procedente del tórax? [[K5 s. 319]] ¿Cómo distingue los nervios ilioinguinal e iliohipogástrico por su relación con el conducto y el cordón? [[K5 s. 320]]</div></div>
</section>
<section class="wrap blk ders-sec" id="an07c-ozet">
  <h2>Resumen</h2><ul class="ozet">
  <li>El nivel óseo del xifoides es T9, y el segmento cutáneo de la misma región es T7. [[K5 s. 314]] [[K5 s. 319]]</li>
  <li>Al estimar el nivel del ombligo, recuerde que su posición puede cambiar con la edad, la obesidad y el embarazo. [[K5 s. 315]]</li>
  <li>El tejido por detrás del recto depende del nivel; por debajo de la línea arqueada no hay vaina aponeurótica. [[K5 s. 316]]</li>
  <li>En el bloqueo del recto, al apuntar a la zona anterior a la vaina posterior pueden encontrarse los vasos epigástricos y sus ramas. [[K5 s. 318–319]]</li>
  <li>El plano común de paso de los nervios toracoabdominales y de las ramas de L1 es el comprendido entre el oblicuo interno y el transverso. [[K5 s. 319–320]]</li>
  <li>En la ingle, busque el nervio iliohipogástrico por encima del conducto y el ilioinguinal dentro del conducto, por delante del cordón. [[K5 s. 320]]</li></ul>
  <div data-viz="tamam" data-modul="anatomi" data-bolum="07c"></div>
  <nav class="ders-gec" aria-label="Entre lecciones"><a href="#/dersler/anatomi/07b">← Órbita y su contenido</a><a href="#/dersler/anatomi/08">Siguiente: Anatomía del dolor →</a></nav>
</section>
`,
};
