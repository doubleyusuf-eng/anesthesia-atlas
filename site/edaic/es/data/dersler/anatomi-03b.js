VERI.sorular = VERI.sorular || {};
VERI.sorular['an03b-1'] = {
  no: 1, kok: 'Decida si cada afirmación sobre los puntos de referencia superficiales del sacro y el conducto sacro es verdadera o falsa.', kagit: 'Part I · Anatomía', kaynak: '[[K5 s. 120–124]]',
  onermeler: [
    { t: 'El foramen posterior de S2 se sitúa lateralmente respecto a la espina ilíaca posterosuperior.', d: false, n: 'El foramen de S2 se sitúa aproximadamente 1 cm más medial y más abajo. [[K5 s. 122]]' },
    { t: 'El espacio epidural del conducto sacro se continúa con los forámenes sacros posteriores.', d: true, n: 'Los forámenes sacros posteriores comunican con el espacio epidural del conducto sacro; una inyección de pequeño volumen por ellos produce un bloqueo transsacro segmentario. [[K5 s. 122]]' },
    { t: 'La forma de cuña del sacro depende sobre todo del estrechamiento hacia abajo de las masas laterales.', d: true, n: 'Las filas de forámenes anteriores son casi paralelas, mientras que las masas laterales se estrechan con rapidez. [[K5 s. 120]]' },
    { t: 'El límite inferior del hiato sacro es la cara anterior del cuerpo de S5.', d: false, n: 'El límite inferior lo forma la cara posterior del cuerpo de S5. [[K5 s. 123]]' },
    { t: 'El saco dural se extiende hasta el hiato sacro.', d: false, n: 'El saco dural termina a la altura de S2; el espacio epidural se prolonga más abajo. [[K5 s. 123]]' },
  ],
};
VERI.sorular['an03b-2'] = {
  no: 2, kok: 'Decida si cada afirmación sobre el desarrollo vertebral y sus anomalías es verdadera o falsa.', kagit: 'Part I · Anatomía', kaynak: '[[K5 s. 125–126]]',
  onermeler: [
    { t: 'En la formación del cuerpo de una vértebra participan dos somitas vecinos.', d: true, n: 'Las mitades de dos somitas vecinos se unen y el cuerpo se desarrolla de forma intersegmentaria. [[K5 s. 125]]' },
    { t: 'En el meningocele, la médula espinal o las raíces entran en el saco.', d: false, n: 'En el meningocele solo protruyen las meninges; el saco que contiene médula o raíces es un mielomeningocele. [[K5 s. 125]]' },
    { t: 'En la lumbarización de S1, el primer segmento sacro puede quedar parcialmente separado.', d: true, n: 'La separación entre S1 y el resto del sacro puede ser parcial o completa. [[K5 s. 125]]' },
    { t: 'El vértice del hiato sacro puede llegar al tercio inferior del cuerpo de S2.', d: true, n: 'El vértice clásico se sitúa en el tercio inferior del cuerpo de S4; en el 45% de las personas el vértice está más arriba y puede alcanzar el tercio inferior de S2. [[K5 s. 126]]' },
    { t: 'En la espondilolistesis de L5, la apófisis espinosa se desplaza hacia delante junto con el cuerpo.', d: false, n: 'Mientras el cuerpo de L5 se desplaza hacia delante, la apófisis espinosa y las láminas permanecen unidas al sacro. [[K5 s. 126]]' },
  ],
};
VERI.sorular['an03b-3'] = {
  no: 3, kok: 'Decida si cada afirmación sobre las inserciones y las funciones de los ligamentos es verdadera o falsa.', kagit: 'Part I · Anatomía', kaynak: '[[K5 s. 128–130]]',
  onermeler: [
    { t: 'El ligamento amarillo une los vértices de las apófisis espinosas vecinas.', d: false, n: 'El ligamento amarillo une las láminas; el ligamento supraespinoso une los vértices de las apófisis espinosas. [[K5 s. 128]]' },
    { t: 'En los ancianos, la osificación del ligamento supraespinoso puede dificultar la punción en la línea media.', d: true, n: 'Esta columna fibrosa, que se extiende de C7 al sacro, puede osificarse. [[K5 s. 128]]' },
    { t: 'El ligamento transverso del atlas presiona la apófisis odontoides contra el arco anterior del atlas.', d: true, n: 'El ligamento, tendido entre las caras mediales de las masas laterales, mantiene la apófisis odontoides sobre la faceta posterior del arco anterior. [[K5 s. 130]]' },
    { t: 'Los ligamentos alares limitan la rotación excesiva de la cabeza.', d: true, n: 'Ligamentos cortos y fuertes unen los lados del vértice de la apófisis odontoides con la cara medial de los cóndilos occipitales. [[K5 s. 130]]' },
    { t: 'El quinto nervio sacro sale bajo la cubierta del ligamento sacrococcígeo lateral.', d: true, n: 'El nervio S5 pasa entre los cuernos sacro y coccígeo. [[K5 s. 130]]' },
  ],
};

(() => {
  const bolumler = [
    ['sakrum', 'Caras del sacro'], ['hiatus', 'Hiato y bloqueo caudal'], ['anomali', 'Defectos del arco'], ['gecis', 'Anomalías de segmentación'],
    ['bag', 'Discos y ligamentos'], ['ust', 'Conexiones con el cráneo'], ['p1', 'Part I'], ['p2', 'Part II'], ['ozet', 'Resumen'],
  ];
  const sekil = (ad, baslik) => `<div class="viz"><div class="viz-head"><h3>${baslik}</h3></div><div data-viz="an03b_${ad}"></div><p class="viz-cap" aria-live="polite"></p></div>`;
  SAYFALAR['dersler/anatomi/03b'] = {
    grup: 'dersler', eyebrow: 'Anatomía · Capítulo 3 · Lección 03b', baslik: 'Sacro, anomalías vertebrales y ligamentos intervertebrales',
    lede: 'La cara posterior del sacro presenta dos accesos distintos. [[K5 s. 120–123]] Los forámenes posteriores dan paso al bloqueo segmentario, y el hiato situado entre los cuernos, al bloqueo epidural caudal. [[K5 s. 122–124]]',
    html: `<nav class="wrap ders-nav" aria-label="En esta lección">${bolumler.map(([id,ad],i) => `<button type="button" data-scroll="an03b-${id}"><span>${String(i+1).padStart(2,'0')}</span>${ad}</button>`).join('')}</nav>
<section class="wrap blk ders-sec" id="an03b-sakrum">
<h2>¿Cómo se distinguen las dos caras del sacro?</h2>
<p class="intro">En la cara anterior cóncava del sacro, formado por la fusión de cinco vértebras, se ven los límites de los cuerpos; en la posterior convexa, las huellas de los arcos que cubren el conducto. [[K5 s. 120]]</p>
${sekil('kemik','Puntos óseos de referencia en las caras anterior y posterior')}
<h3>De la cara anterior a la posterior</h3>
<ul class="ozet">
<li><b>Cara anterior.</b> En los extremos de las cuatro líneas transversas se sitúan los forámenes sacros anteriores. [[K5 s. 120]] Los orificios forman dos filas casi paralelas; lo que más determina el estrechamiento de la cuña hacia abajo es la rápida reducción de las masas laterales situadas por fuera de ellos. [[K5 s. 120]] Por aquí salen las ramas primarias anteriores de los cuatro primeros nervios sacros, que dejan surcos sobre las masas laterales. [[K5 s. 120]]</li>
<li><b>Cara posterior.</b> En el centro de los arcos fusionados que forman el techo del conducto hay pequeños tubérculos espinosos y, a ambos lados, las láminas fusionadas. [[K5 s. 120]] Hacia fuera se observan primero la cresta tuberculada de las facetas articulares, después los cuatro forámenes posteriores enfrentados a los anteriores y, en el extremo externo, la cara posterior de la masa lateral. [[K5 s. 120–122]] Las apófisis transversas fusionadas forman la cresta lateral y sus extremos constituyen los tubérculos de esta cresta. [[K5 s. 122]]</li>
<li><b>Base.</b> La cara superior recuerda a una vértebra modificada. [[K5 s. 123]] El borde anterior del cuerpo oval forma el promontorio; los pedículos muy cortos y las láminas largas dan al conducto una sección triangular. [[K5 s. 123]] En el ala situada sobre la masa lateral se encuentra el surco del tronco lumbosacro (L4–5), que se une al plexo sacro. [[K5 s. 123]]</li>
<li><b>Superficies articulares.</b> La amplia superficie auricular de la parte superoexterna de la masa lateral se articula con el ilion, y en la zona rugosa amplia situada detrás se inserta el potente ligamento sacroilíaco posterior. [[K5 s. 122–123]] La faceta superior de S1 mira hacia atrás y medialmente y recibe la faceta inferior de L5. [[K5 s. 123]]</li>
</ul>
<div class="note plain"><b>Nota del Atlas.</b> El libro denomina «superior auricular facet» a la superficie que se articula con L5. [[K5 s. 123]] Según la corrección de la nota de traducción, se trata de la faceta articular superior de S1. [[K5 s. 123]]</div>
<h3>¿Dónde se proyectan los forámenes posteriores en la superficie?</h3>
<p>Localice la espina ilíaca posterosuperior, en lo profundo de la fosita sacra, y siga la fila vertical de forámenes. [[K5 s. 122]] Entre orificios vecinos hay unos 2 cm. [[K5 s. 122]]</p>
<dl class="an03b-dizi">
<dt>S1</dt><dd>Aproximadamente 1 cm por encima de la fosita y medial a ella. [[K5 s. 122]]</dd>
<dt>S2</dt><dd>Es el foramen más fácil de encontrar: se sitúa aproximadamente 1 cm por debajo de la espina ilíaca y 1 cm en dirección medial. [[K5 s. 122]]</dd>
<dt>S3 y S4</dt><dd>Están, respectivamente, 2 y 4 cm por debajo de S2 en sentido vertical. [[K5 s. 122]]</dd></dl>
<p>Las pequeñas ramas posteriores que salen por los forámenes posteriores dan sensibilidad a una estrecha zona de piel sobre el sacro y el cóccix. [[K5 s. 122]] Estos orificios comunican con el espacio epidural sacro y, para una localización exacta, se recomienda el intensificador de imagen. [[K5 s. 122]]</p>
<div class="note"><b>Bloqueo transsacro.</b> Un pequeño volumen de anestésico local produce un bloqueo segmentario unilateral y puede aliviar temporalmente el dolor debido a irritación o compresión de raíces. [[K5 s. 122]] Si en el dolor de origen maligno se logra así un alivio temporal, puede aplicarse un bloqueo neurolítico. [[K5 s. 122]]</div>
</section>
<section class="wrap blk ders-sec" id="an03b-hiatus">
<h2>Hiato, cóccix y espacio epidural caudal</h2>
<p class="intro">El saco dural termina en S2, pero el espacio epidural continúa hasta el hiato sacro. [[K5 s. 123]]</p>
${sekil('kaudal','De la superficie al conducto sacro')}
<h3>Límites de la abertura triangular</h3>
<p>La falta de unión de las láminas de S5 deja una abertura oblicua en la cara posterior inferior del sacro. [[K5 s. 123]] A veces faltan varios arcos. [[K5 s. 120]] [[K5 s. 123]]</p>
<dl class="an03b-dizi"><dt>Superior</dt><dd>Lo forman las láminas unidas de S4 y la apófisis espinosa del mismo nivel; si el defecto es mayor, el límite está más arriba. [[K5 s. 123]]</dd>
<dt>Laterales</dt><dd>En el extremo inferior de los bordes de las láminas incompletas de S5 se encuentran los dos cuernos sacros, donde terminan las crestas articulares. [[K5 s. 120–123]]</dd>
<dt>Inferior</dt><dd>En la base de la abertura se ve la cara posterior del cuerpo de S5. [[K5 s. 123]]</dd>
<dt>Cubierta</dt><dd>De fuera adentro hay piel, tejido adiposo subcutáneo y el ligamento sacrococcígeo posterior, de aproximadamente 1–3 mm de grosor. [[K5 s. 123]] Cuanto más gruesa es la capa grasa, más difícil resulta la palpación. [[K5 s. 123]]</dd></dl>
<p>El hiato suele hallarse inmediatamente en profundidad respecto al extremo superior del surco interglúteo, unos 5 cm por encima del vértice del cóccix. [[K5 s. 123]] En un paciente delgado, la mejor referencia superficial es palpar directamente la depresión entre los cuernos, que se notan uno junto a otro. [[K5 s. 123–124]]</p>
<h3>Conexiones con el cóccix</h3>
<p>Cuatro vértebras rudimentarias se fusionan para formar el cóccix, aunque el primer segmento suele quedar separado. [[K5 s. 123]] Las apófisis transversas de este segmento están poco desarrolladas y sus apófisis articulares superiores forman los cuernos coccígeos. [[K5 s. 123]]</p>
<ul class="ozet"><li><b>Disco y ligamento anterior.</b> Entre las caras sacra y coccígea enfrentadas hay un disco fibrocartilaginoso delgado y, entre las caras anteriores, algunas fibras longitudinales débiles. [[K5 s. 130]]</li>
<li><b>Ligamento posterior.</b> El ligamento que une los cuernos de ambos huesos se extiende, cubre el hiato y cierra la abertura inferior del conducto. [[K5 s. 130]]</li>
<li><b>Ligamento lateral.</b> En cada lado une el ángulo inferoexterno del sacro con la apófisis transversa del cóccix y cubre el nervio S5, que sale entre los cuernos. [[K5 s. 130]]</li></ul>
<h3>Correspondencia anatómica del bloqueo caudal</h3>
<p>El anestésico local administrado desde el hiato al espacio epidural actúa primero sobre las raíces sacras y produce anestesia o analgesia en el periné. [[K5 s. 123]] Un volumen mayor alcanza las raíces lumbares bajas. [[K5 s. 123]] En los niños, por esta vía se hace avanzar a veces un catéter hasta la región lumbar e incluso torácica; la técnica también se ha descrito en adultos. [[K5 s. 123]]</p>
<p>La aguja puede quedar en el tejido subcutáneo, bajo el periostio dentro o fuera del conducto o en una vena epidural, y, si se avanza demasiado, puede atravesar la duramadre. [[K5 s. 124]]</p>
<p>El libro insiste en aspirar antes de inyectar para detectar una posible posición intravascular o subaracnoidea y en comprobar si la inyección se realiza con facilidad. [[K5 s. 124]] Si se utiliza el intensificador de imagen, la posición suele confirmarse con contraste radiopaco. [[K5 s. 124]]</p>
</section>
<section class="wrap blk ders-sec" id="an03b-anomali">
<h2>¿Qué estructura afecta el defecto del desarrollo?</h2>
<p class="intro">La formación del cuerpo vertebral, el cierre del arco neural y la separación de los segmentos son etapas distintas; las anomalías de estas etapas pueden dificultar el bloqueo espinal o epidural, e incluso hacerlo imposible. [[K5 s. 125]]</p>
${sekil('defekt','Contenido del saco en un defecto del arco')}
<ul class="ozet"><li><b>Arco neural.</b> La falta de unión de los dos centros del arco causa espina bífida. [[K5 s. 125]] En la forma oculta no suele haber anomalía neurológica, pero una fosita, un lipoma o un mechón de pelo pueden ser indicio del defecto subyacente. [[K5 s. 125]] Con menor frecuencia hay un defecto evidente en uno o varios arcos, por el que protruyen la médula espinal o sus envolturas. [[K5 s. 125]]</li></ul>
<p>La espina bífida puede aparecer a cualquier nivel, pero en su gran mayoría se sitúa en L5 o en la región sacra superior. [[K5 s. 125]] La fuente indica una frecuencia del 6% en L5 y del 11% en los dos primeros segmentos sacros. [[K5 s. 125]]</p>
<h3>¿Cabe esperar el vértice del hiato al mismo nivel en todos los pacientes?</h3>
<dl class="an03b-dizi"><dt>35%</dt><dd>En la disposición clásica, el vértice está en el tercio inferior del cuerpo de S4. [[K5 s. 126]]</dd><dt>20%</dt><dd>El vértice es más bajo y puede descender hasta el borde inferior de S5. [[K5 s. 126]]</dd><dt>45%</dt><dd>El vértice es más alto y puede alcanzar el tercio inferior del cuerpo de S2. [[K5 s. 126]]</dd></dl>
<p>La pared posterior rara vez está abierta de extremo a extremo. [[K5 s. 126]] Entre los límites superior e inferior puede quedar una abertura en la línea media, en un lado o en ambos. [[K5 s. 126]] Aunque el hiato parezca normal, las láminas sacras superiores y las apófisis espinosas pueden ser defectuosas. [[K5 s. 126]]</p>
<p>El conducto puede obstruirse parcial o totalmente por tres vías. [[K5 s. 126]] En la pared posterior, un pliegue transversal puede ir acompañado de una protrusión anterior del cuerpo al mismo nivel; el cuerpo sacro puede invadir el conducto hacia atrás, o un crecimiento óseo excesivo puede cubrir el hiato. [[K5 s. 126]]</p>
</section>
<section class="wrap blk ders-sec" id="an03b-gecis">
<h2>Cuerpo vertebral y límites de los segmentos</h2>
<p class="intro">Dos o más vértebras pueden fusionarse parcial o completamente. Esto se observa sobre todo en la región sacra. [[K5 s. 125]]</p>
${sekil('gecis','¿L5 se une al sacro o S1 se separa?')}
<p>Los somitas mesodérmicos se condensan alrededor de la notocorda y del tubo neural. [[K5 s. 125]] El cuerpo vertebral es intersegmentario porque se forma al fusionarse la mitad de un somita con la mitad del somita adyacente. [[K5 s. 125]] Los centros primarios de osificación son uno a cada lado del arco y uno en el cuerpo; a veces el cuerpo presenta dos centros vecinos sin unir. [[K5 s. 125]]</p>
<ul class="ozet"><li><b>Formación del cuerpo.</b> Puede desarrollarse una vértebra supernumeraria o una hemivértebra que cause escoliosis congénita. [[K5 s. 125]] Si los dos centros del cuerpo permanecen separados, se produce una espina bífida anterior, sobre todo en las regiones cervical y lumbar. [[K5 s. 125]] Pueden faltar vértebras; la ausencia del sacro inferior y del cóccix suele acompañarse de incontinencia rectal y urinaria. [[K5 s. 125]]</li></ul>
<h3>Espondilolistesis</h3>
<p>Un defecto del arco neural de L5 separa dos grupos de huesos; a veces se afecta L4. [[K5 s. 126]] Según una posible explicación, los dos centros de osificación no se fusionan y el tejido fibroso que queda entre ellos puede distenderse con el tiempo y permitir el desplazamiento anterior. [[K5 s. 126]]</p>
<dl class="an03b-dizi"><dt>Parte que se desplaza hacia delante</dt><dd>La columna se desplaza hacia delante sobre el sacro con el cuerpo de L5, sus pedículos y sus apófisis articulares superiores. [[K5 s. 126–127]]</dd><dt>Parte que queda atrás</dt><dd>Las láminas, la apófisis espinosa y las apófisis articulares inferiores de L5 permanecen unidas al sacro. [[K5 s. 126]]</dd></dl>
</section>
<section class="wrap blk ders-sec" id="an03b-bag">
<h2>Discos y ligamentos intervertebrales</h2>
<p class="intro">Las facetas y los ligamentos de las vértebras vecinas permiten una pequeña cantidad de flexión, extensión y rotación; la suma de estos pequeños movimientos confiere flexibilidad a la columna. [[K5 s. 127–128]]</p>
${sekil('baglar','¿Qué dos superficies une cada ligamento?')}
<h3>Examine el disco desde el centro hacia la periferia</h3>
<p>Los discos, principal unión entre los cuerpos, constituyen aproximadamente el 25% de la longitud de la columna. [[K5 s. 128]]</p>
<dl class="an03b-dizi"><dt>Núcleo</dt><dd>El núcleo pulposo es blando, de consistencia gelatinosa y elástico, y procede de la notocorda embrionaria. [[K5 s. 128]]</dd>
<dt>Anillo</dt><dd>En el anillo fibroso, el tejido fibroso y el fibrocartílago forman anillos concéntricos alrededor del núcleo. [[K5 s. 128]]</dd>
<dt>Inserción</dt><dd>El disco se inserta, arriba y abajo, en el cartílago articular hialino del cuerpo vecino y, delante y detrás, en el ligamento longitudinal correspondiente. [[K5 s. 128]]</dd></dl>
<p>Los discos torácicos tienen un grosor uniforme y la forma de los cuerpos vertebrales determina la curvatura torácica. [[K5 s. 128]] Los discos en forma de cuña contribuyen en gran medida a las curvaturas cervical y lumbar. Esta forma es especialmente marcada en L5/S1. [[K5 s. 128]] En la vejez, la atrofia discal y la osteoporosis vertebral producen en conjunto una pérdida de estatura y una deformidad cifótica. [[K5 s. 128]]</p>
<h3>¿Cómo influye en la punción el cambio del tejido conjuntivo con la edad?</h3>
<ul class="ozet"><li><b>Ligamento amarillo.</b> Las fibras elásticas verticales entre las láminas se engrosan hacia abajo. [[K5 s. 128]] Por eso, el rebote elástico que se nota en la jeringa cuando la aguja está en el ligamento es más evidente en la región lumbar que en la torácica. [[K5 s. 128]] En la vejez la elasticidad tiende a disminuir y el ligamento puede calcificarse. [[K5 s. 128]]</li>
<li><b>Ligamento supraespinoso.</b> Esta columna fibrosa fuerte, que puede osificarse con la edad, puede impedir la punción espinal por la línea media. [[K5 s. 128]]</li>
<li><b>Ligamento nucal.</b> La prolongación superficial del ligamento supraespinoso se extiende de C7 a la protuberancia occipital externa. [[K5 s. 128]] De él parte una lámina fibrosa que se inserta en el hueso occipital y en las apófisis espinosas cervicales. [[K5 s. 128]]</li></ul>
</section>
<section class="wrap blk ders-sec" id="an03b-ust">
<h2>Occipucio, atlas y axis</h2>
<p class="intro">El movimiento de «sí» se produce en la articulación atlantooccipital y el de «no», en la atlantoaxoidea. [[K5 s. 128–129]]</p>
${sekil('dens','Conexiones que mantienen la apófisis odontoides en su sitio')}
<p>A las facetas enfrentadas del occipucio, el atlas y el axis se suma la articulación entre la apófisis odontoides y el arco anterior del atlas. [[K5 s. 128]] En la articulación atlantooccipital la cabeza puede inclinarse también algo hacia un lado. [[K5 s. 129]] Los ligamentos próximos al eje del movimiento son cortos y fuertes; los que unen en la periferia los arcos y las apófisis articulares son más débiles. [[K5 s. 129]]</p>
<h3>Membranas que van de la columna al cráneo</h3>
<dl class="an03b-dizi"><dt>Membrana tectoria</dt><dd>El ligamento longitudinal posterior se extiende desde el axis hasta el occipucio como una membrana fuerte y cubre el atlas. [[K5 s. 130]]</dd>
<dt>Membrana atlantooccipital anterior</dt><dd>El ligamento longitudinal anterior asciende al occipucio en la línea media como un cordón y, a los lados, se extiende y se convierte en una membrana fina. [[K5 s. 130]]</dd>
<dt>Membrana atlantooccipital posterior</dt><dd>Esta membrana, equivalente del ligamento amarillo, une el arco posterior del atlas con el occipucio. [[K5 s. 130]] La arteria vertebral perfora la membrana al avanzar hacia delante y arriba, en dirección al foramen magno. [[K5 s. 130]]</dd></dl>
<p>En la vista posterior se distinguen el arco posterior del atlas, la rama dorsal de C1, la arteria vertebral y la membrana atlantoaxoidea. [[K5 s. 129]] Al retirar las láminas cervicales superiores y la parte posterior del occipucio pueden examinarse los ligamentos profundos. [[K5 s. 129]]</p>
</section>
<section class="wrap blk ders-sec" id="an03b-p1"><h2>Part I · Verdadero/falso múltiple</h2><p>Valore cada afirmación de forma independiente y, después, abra su justificación.</p>
<div class="viz"><div data-viz="mtf" data-q="an03b-1"></div></div>
<div class="viz"><div data-viz="mtf" data-q="an03b-2"></div></div>
<div class="viz"><div data-viz="mtf" data-q="an03b-3"></div></div>
</section>
<section class="wrap blk ders-sec" id="an03b-p2"><h2>Part II · SOE 1 · Anatomía aplicada</h2>
<div class="card soe-soru"><h3>Pregunta inicial</h3><p>¿Cómo localiza el hiato sacro para un bloqueo caudal? Muestre en un corte el objetivo de la aguja y los compartimentos en que puede colocarse por error.</p></div>
<h3>Esquema de respuesta</h3><ol class="iskelet">
<li>En decúbito lateral o prono, las dos espinas ilíacas posterosuperiores y el hiato forman aproximadamente un triángulo equilátero. [[K5 s. 123]]</li>
<li>En el extremo superior del surco interglúteo se palpa la depresión entre los cuernos. [[K5 s. 123–124]]</li>
<li>Bajo la piel y la capa grasa se encuentra el ligamento sacrococcígeo posterior, que cubre el hiato. [[K5 s. 123]]</li>
<li>En la técnica descrita en el libro, se entra en la piel con un ángulo de unos 45° y, tras atravesar el ligamento, se baja el pabellón de la aguja para orientarla de forma más paralela al conducto. [[K5 s. 124]]</li>
<li>El objetivo es el espacio epidural sacro; el saco dural, que termina en S2, puede interponerse en la trayectoria de una aguja demasiado avanzada. [[K5 s. 123–124]]</li>
<li>Son posibles las colocaciones subcutánea, subperióstica dentro o fuera del conducto, venosa y transdural. [[K5 s. 124]]</li></ol>
<div class="cols"><div class="note"><b>Dibuje.</b> En la vista posterior, señale los cuernos y el hiato entre ellos; en el corte longitudinal, el conducto bajo el ligamento y el extremo del saco dural en S2. [[K5 s. 123–124]]</div>
<div class="note plain"><b>Posibles preguntas adicionales.</b> ¿Hasta qué altura puede llegar el vértice del hiato? ¿En qué se diferencian los puntos de entrada hacia el objetivo en el bloqueo transsacro y en el caudal? ¿En qué región es más evidente el rebote del ligamento amarillo? [[K5 s. 122–124]] [[K5 s. 126]] [[K5 s. 128]]</div></div></section>
<section class="wrap blk ders-sec" id="an03b-ozet"><h2>Resumen</h2><ul class="ozet">
<li>De los forámenes sacros anteriores salen las ramas anteriores y de los posteriores, las ramas posteriores. [[K5 s. 120–122]]</li>
<li>La entrada caudal está entre los cuernos; el espacio epidural se extiende más abajo del final del saco dural. [[K5 s. 123]]</li>
<li>En la espina bífida, lo que distingue los subtipos es si en el defecto óseo participan las meninges o el tejido nervioso. [[K5 s. 125]]</li>
<li>En la espondilolistesis, los pedículos y las apófisis articulares superiores de L5 se desplazan hacia delante junto con el cuerpo vertebral. [[K5 s. 126]]</li>
<li>El ligamento supraespinoso une los vértices de las apófisis espinosas y el ligamento amarillo, las láminas vecinas. [[K5 s. 128]]</li>
<li>El ligamento transverso del atlas presiona la apófisis odontoides contra el arco anterior del atlas; los ligamentos alares limitan la rotación excesiva del cráneo. [[K5 s. 130]]</li></ul>
<div data-viz="tamam" data-modul="anatomi" data-bolum="03b"></div>
<nav class="ders-gec" aria-label="Entre lecciones"><a href="#/dersler/anatomi/03a">← Vértebras cervicales, torácicas y lumbares</a><a href="#/dersler/anatomi/03c">Siguiente: Meninges espinales, LCR y médula espinal →</a></nav>
</section>`,
  };
})();
