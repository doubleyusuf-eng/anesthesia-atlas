VERI.sorular = VERI.sorular || {};
VERI.sorular['kl15b-1'] = {
  no: 1, kok: 'Diana y efecto en los bloqueos oftálmicos', kagit: 'Paper B · Clínica', kaynak: '[[K7 s. 1455–1459]]',
  onermeler: [
    {t:'En el bloqueo peribulbar la punta de la aguja se coloca dentro del cono muscular.', d:false, n:'En el bloqueo peribulbar la aguja queda fuera del cono. [[K7 s. 1457]]'},
    {t:'Que el ojo bloqueado no se mueva al girar la cabeza concuerda con un bloqueo retrobulbar eficaz.', d:true, n:'La anestesia se acompaña de acinesia y de pérdida del reflejo oculocefálico. [[K7 s. 1455]]'},
    {t:'El bloqueo peribulbar se instaura más rápido que el retrobulbar.', d:false, n:'El bloqueo peribulbar tiene un inicio más lento. [[K7 s. 1457]]'},
    {t:'En la inyección sub-Tenon el anestésico local se difunde a las vainas de los músculos extraoculares.', d:true, n:'El fármaco en el espacio epiescleral rodea la esclerótica y alcanza las vainas musculares. [[K7 s. 1458]]'},
    {t:'El objetivo del bloqueo facial es abolir la sensibilidad del globo ocular.', d:false, n:'El objetivo es evitar el cierre forzado de los párpados y facilitar la colocación del blefarostato. [[K7 s. 1459]]'}
  ]
};
VERI.sorular['kl15b-2'] = {
  no: 2, kok: 'Hallazgos tras el bloqueo y sedación', kagit: 'Paper B · Clínica', kaynak: '[[K7 s. 1456–1460]]',
  onermeler: [
    {t:'Tras una inyección a presión en la arteria oftálmica puede aparecer una convulsión inmediata.', d:true, n:'El flujo retrógrado puede llevar el anestésico local al cerebro. [[K7 s. 1456]]'},
    {t:'La apnea tras un bloqueo retrobulbar puede explicarse por la difusión al líquido cefalorraquídeo a través de la vaina del nervio óptico.', d:true, n:'El libro lo presenta como un posible mecanismo. [[K7 s. 1456–1457]]'},
    {t:'Si se sospecha alergia a la hialuronidasa, también se investiga una hemorragia retrobulbar.', d:true, n:'La hemorragia forma parte del diagnóstico diferencial. [[K7 s. 1457]]'},
    {t:'La sedación profunda utilizada al realizar el bloqueo se prefiere también durante toda la cirugía.', d:false, n:'Durante la cirugía se prefiere la sedación ligera por el riesgo de apnea, aspiración y movimiento inesperado. [[K7 s. 1459–1460]]'},
    {t:'La anestesia tópica es más adecuada para la cirugía que no requiere acinesia.', d:true, n:'El cirujano que trabaja con una técnica rápida y delicada obtiene los mejores resultados con este método. [[K7 s. 1459]]'}
  ]
};
VERI.sorular['kl15b-3'] = {
  no: 3, kok: 'Lesión de globo abierto y estómago lleno', kagit: 'Paper B · Clínica', kaynak: '[[K7 s. 1460–1464]]',
  onermeler: [
    {t:'Los antagonistas de los receptores H₂ elevan el pH del ácido ya presente en el estómago.', d:false, n:'Suprimen la nueva secreción ácida, pero no modifican el pH del contenido gástrico existente. [[K7 s. 1462]]'},
    {t:'El dolor y la ansiedad tras un traumatismo pueden retrasar el vaciamiento gástrico.', d:true, n:'Por ello es importante el tiempo entre la última comida y la lesión. [[K7 s. 1460]]'},
    {t:'El propofol previene por completo el aumento de la presión intraocular por la laringoscopia.', d:false, n:'Aunque el propofol reduce la presión intraocular, la respuesta a la intubación puede persistir. [[K7 s. 1463]]'},
    {t:'Con independencia del relajante muscular elegido, para intubar se espera una parálisis que evite la tos.', d:true, n:'Una relajación suficiente reduce el riesgo de tos con el tubo. [[K7 s. 1463]]'},
    {t:'El paciente con riesgo persistente de aspiración se extuba despierto cuando regresan los reflejos de la vía aérea.', d:true, n:'La deglución espontánea y la tos con el tubo indican que han regresado los reflejos protectores. [[K7 s. 1464]]'}
  ]
};

const KL15B_NAV = [
  ['blok','Elección del bloqueo'], ['risk','Complicaciones del bloqueo'], ['tenon','Bloqueos sub-Tenon y facial'],
  ['topikal','Anestesia tópica y sedación'], ['vaka','Globo abierto y estómago lleno'],
  ['induksiyon','De la inducción al despertar'], ['p1','Part I'], ['p2','Part II'], ['ozet','Resumen']
];
// Son alan hem etkileşimli açıklama hem de bileşen yüklenmeden önceki okuma metnidir.
const KL15B_NOKTA = {
  goz: [
    [300,357,'Entrada inferotemporal','Para la primera inyección del bloqueo peribulbar se localiza el punto medio entre el limbo lateral y el canto externo, y se entra por la conjuntiva al retraer el párpado inferior. [[K7 s. 1457]]'],
    [785,298,'Carúncula lagrimal','La carúncula del canto medial ayuda a localizar el punto de entrada cuando se necesita una segunda inyección peribulbar para la acinesia. [[K7 s. 1457–1458]]'],
    [738,320,'Pliegue semilunar','El pliegue semilunar de la conjuntiva y la carúncula lagrimal se muestran por separado en el mapa de los puntos de entrada del libro. [[K7 s. 1458]]'],
    [815,310,'Entrada peribulbar medial','La segunda inyección peribulbar puede hacerse por el lado medial de la carúncula: el trayecto es paralelo a la pared medial de la órbita, hacia atrás y ligeramente en dirección cefálica. [[K7 s. 1457]]'],
    [670,366,'Entrada epiescleral inferonasal','En el bloqueo sub-Tenon, las dos capas que se elevan juntas con las pinzas en este cuadrante son la conjuntiva y la fascia de Tenon. [[K7 s. 1458]]']
  ],
  orbita: [
    [480,315,'Dentro del cono','El interior del cono formado por los músculos extraoculares, detrás del globo ocular, es la diana de la inyección retrobulbar de anestésico local. [[K7 s. 1454–1455]]'],
    [436,440,'Fuera del cono','En la técnica peribulbar el fármaco se deposita fuera del cono y se puede lograr acinesia del ojo sin que la aguja penetre en el cono. [[K7 s. 1457]]'],
    [653,272,'Nervio óptico','Durante la entrada retrobulbar puede producirse una lesión del nervio óptico, y la inyección en su vaina puede explicar la difusión del anestésico local al LCR. [[K7 s. 1456]]']
  ],
  kanul: [
    [520,640,'Conjuntiva y fascia de Tenon','Tras la anestesia tópica, en el cuadrante inferonasal se elevan juntas con las pinzas la conjuntiva y la fascia de Tenon. [[K7 s. 1458]]'],
    [580,598,'Incisión inferonasal','Con unas tijeras de punta roma se practica una pequeña incisión y se prepara una vía epiescleral que sigue la curvatura del globo y supera el ecuador. [[K7 s. 1458]]'],
    [720,678,'Cuerpo curvo y romo','La cánula especial, roma y adaptada a la curvatura del globo, se avanza bajo la fascia de Tenon hasta superar el ecuador. [[K7 s. 1458]]'],
    [895,880,'Conector de la cánula y jeringa','Mientras el ojo se mantiene fijo con las pinzas, se inyectan 3–4 mL de anestésico local a través de la cánula. [[K7 s. 1458]]'],
    [450,240,'Blefarostato','El bloqueo facial permite colocar el blefarostato. [[K7 s. 1459]]']
  ],
  fasiyal: [
    [343,390,'Bloqueo de Van Lint','Es la técnica de bloqueo facial señalada con (1) en la Figura 36–3; su principal complicación es la hemorragia subcutánea. [[K7 s. 1459]]'],
    [313,525,'Bloqueo de Atkinson','Es la técnica de bloqueo facial señalada con (2) en la Figura 36–3; su principal complicación es la hemorragia subcutánea. [[K7 s. 1459]]'],
    [616,543,'Bloqueo de O\'Brien','Es la técnica de bloqueo facial señalada con (3) en la Figura 36–3; su principal complicación es la hemorragia subcutánea. [[K7 s. 1459]]'],
    [607,686,'Bloqueo de Nadbath (no recomendado)','Se apunta al nervio facial cuando sale por el agujero estilomastoideo, bajo el conducto auditivo externo; está cerca del vago y del glosofaríngeo. La técnica no se recomienda por el riesgo de parálisis de las cuerdas vocales, laringoespasmo y disfagia. [[K7 s. 1459]]'],
    [455,508,'Ramas del nervio facial','El bloqueo facial impide que el paciente apriete los párpados y permite colocar el blefarostato. [[K7 s. 1459]]']
  ]
};
const KL15B_DALLAR = {
  damla: [
    ['Instilar','Anestesia tópica','Proparacaína al 0,5%','Primera aplicación','En la cirugía de la cámara anterior o del glaucoma, el régimen tópico de ejemplo del libro comienza con gotas de proparacaína. [[K7 s. 1459]] La proximetacaína es otro nombre del mismo fármaco. [[K7 s. 1459]]'],
    ['Repetir','La misma gota','Cada cinco minutos','Cinco aplicaciones en total','Entre dos instilaciones transcurren cinco minutos. En total se realizan cinco aplicaciones, incluida la primera. [[K7 s. 1459]]'],
    ['Aplicar el gel','Serie de gotas completada','Lidocaína y metilcelulosa al 2%','Sacos conjuntivales inferior y superior','Tras las gotas, aplique el gel con un bastoncillo de algodón en ambos sacos conjuntivales. [[K7 s. 1459]] En esta formulación, el 2% corresponde a la concentración de metilcelulosa en el gel. [[K7 s. 1459]]']
  ],
  mide: [
    ['Reducir el volumen','Metoclopramida','Se acelera el vaciamiento gástrico','Disminuye el volumen de líquido','Además de acelerar el vaciamiento gástrico, la metoclopramida aumenta el tono del esfínter esofágico inferior y tiene efecto antiemético, lo que se tiene en cuenta al planificar la prevención de la aspiración. [[K7 s. 1462]]'],
    ['Suprimir la secreción','Antagonista del receptor H₂','Disminuye la nueva secreción ácida','El pH del líquido existente no cambia','Antes de una reparación urgente, suprimir la secreción ácida y reducir la acidez del contenido gástrico existente son objetivos distintos: el antagonista del receptor H₂ solo actúa sobre la secreción nueva. [[K7 s. 1462]]'],
    ['Neutralizar el ácido','Antiácido sin partículas','Efecto inmediato','Aumenta el volumen gástrico','El efecto inmediato del antiácido sin partículas supone una ventaja antes de una inducción urgente, pero el beneficio es breve y la administración oral añade volumen al estómago. [[K7 s. 1462]]']
  ],
  yayilim: [
    ['Convulsión súbita','Arteria oftálmica','Flujo retrógrado hacia el cerebro','Convulsión repentina','Si la convulsión comienza a la vez que la inyección, piense en una inyección a presión en la arteria oftálmica: el flujo retrógrado del fármaco hasta el cerebro explica esta cronología. [[K7 s. 1456]]'],
    ['Apnea','Vaina del nervio óptico','Posible difusión al LCR','Soporte ventilatorio','Cuando aparece apnea, en lugar de esperar la recuperación espontánea, mantener la oxigenación con ventilación con presión positiva busca prevenir la hipoxia, la bradicardia y la parada cardiaca. [[K7 s. 1457]]']
  ],
  sedasyon: [
    ['Realización del bloqueo','Miedo al bloqueo o dolor','Propofol en incrementos','Pérdida de consciencia breve','En el paciente que teme la aguja del bloqueo, el propofol en pequeños incrementos puede usarse para inducir una breve pérdida de consciencia solo mientras se realiza el bloqueo. [[K7 s. 1460]]'],
    ['Si se elige un opioide','Analgesia durante el bloqueo','Remifentanilo o alfentanilo','Considerar un antiemético','La opción del opioide durante el bloqueo busca una analgesia intensa y breve, y su uso obliga a valorar la necesidad de un antiemético. [[K7 s. 1460]]'],
    ['Durante la cirugía','Necesidad de inmovilidad','Sedación ligera','Pequeños incrementos de dosis','Durante la cirugía, la sedación profunda también puede provocar movimientos inesperados: el libro recomienda una sedación ligera con pequeños incrementos según la necesidad cambiante del paciente. [[K7 s. 1459–1460]]']
  ],
  denge: [
    ['Bloqueo regional','Bloqueo con sedación mínima','Presión sobre el globo abierto','Anestesia general','El abordaje regional que normalmente se consideraría para reducir la probabilidad de aspiración aquí plantea un problema: la inyección retrobulbar puede hacer salir más contenido ocular por la herida. [[K7 s. 1461]]'],
    ['Sonda gástrica','Vaciar el estómago con el paciente despierto','Arcadas o tos','Aumento de la PIO','La sonda nasogástrica destinada a vaciar el estómago lleno puede provocar arcadas y un aumento brusco de la presión intraocular en el herido despierto o sedado. [[K7 s. 1462]]'],
    ['Extubación profunda','Reducir la tos con el tubo','Vía aérea desprotegida','Extubación en vigilia','La extubación profunda, que parece atractiva por la presión intraocular, no es adecuada con el estómago lleno por el peligro de vómito y aspiración. [[K7 s. 1461]] [[K7 s. 1464]]']
  ],
  hava: [
    ['Sin acceso IV','Niño que llora','Sedación con reflejos conservados','Canalización de una vía IV','El llanto aumenta la presión intraocular y la sedación deprime los reflejos de la vía aérea. Ambos factores limitan las opciones. Lo ideal es administrar sin dolor la sedación suficiente para canalizar la vía y mantener un nivel de consciencia que permita conservar los reflejos. [[K7 s. 1464]]'],
    ['Intubación','Inducción rápida','Relajación muscular suficiente','Intubación sin tos','Se busca una inducción rápida, pero, sea cual sea el relajante muscular, no se pasa a intubar sin lograr una parálisis de profundidad suficiente para evitar la tos con el tubo. [[K7 s. 1462–1463]]'],
    ['Despertar','El riesgo de aspiración persiste','Vigilia y recuperación de los reflejos','Retirada del tubo','La deglución espontánea y la tos con el tubo indican que los reflejos de la vía aérea han regresado: ni el antiemético ni la aspiración gástrica eliminan la necesidad de esta valoración clínica. [[K7 s. 1464]]']
  ]
};
function kl15bSekil(id, baslik, aciklama) {
  const satirlar = KL15B_NOKTA[id] || KL15B_DALLAR[id];
  const okuma = satirlar.map(satir => '<li>'+satir[satir.length-1]+'</li>').join('');
  return '<figure class="viz kl15b-sekil"><h3>'+baslik+'</h3><div data-viz="kl15b_'+id+'"><ul>'+okuma+'</ul></div><figcaption class="viz-cap">'+aciklama+'</figcaption></figure>';
}
SAYFALAR['dersler/klinik/15b'] = {
  grup:'dersler', eyebrow:'Clínica · Capítulo 15 · Lección 15b', baslik:'Bloqueos regionales oftálmicos y lesión de globo ocular abierto',
  lede:'¿Necesita el cirujano que el globo ocular esté inmóvil o que los párpados estén abiertos? ¿Cómo cambia este plan cuando se abre la pared del ojo y el estómago está lleno?',
  html:`
<nav class="wrap ders-nav" aria-label="En esta lección">${KL15B_NAV.map(([id,ad])=>'<button type="button" data-scroll="kl15b-'+id+'">'+ad+'</button>').join('')}</nav>
<section class="wrap blk ders-sec" id="kl15b-blok"><h2>Elección del bloqueo: dentro y fuera del cono muscular</h2>
<p class="intro">En la cirugía ocular, la anestesia local altera menos las funciones fisiológicas que la anestesia general y se asocia a menos náuseas y vómitos posoperatorios. [[K7 s. 1454]]</p>
${kl15bSekil('goz','Localice los puntos de entrada en la superficie del ojo','Las referencias de superficie de las entradas peribulbares y epiesclerales son distintas. [[K7 s. 1457–1458]]')}
<p>Las opciones son la aplicación tópica y los bloqueos retrobulbar, peribulbar y sub-Tenon (epiescleral), y cada una de estas opciones se combina con frecuencia con sedación intravenosa (IV). [[K7 s. 1454]] Es posible que el bloqueo no alivie lo suficiente el dolor o no logre una acinesia ocular completa, o que el paciente no pueda permanecer inmóvil durante todo el procedimiento. [[K7 s. 1454]] Se debe disponer del personal y del material necesarios para tratar las complicaciones e iniciar la anestesia general si es preciso. [[K7 s. 1454]]</p>
${kl15bSekil('orbita','Lea la profundidad en relación con el cono muscular','En la inyección retrobulbar la diana es el interior del cono; en la peribulbar la aguja queda fuera del cono. [[K7 s. 1454–1457]]')}
<h3>Bloqueo retrobulbar</h3>
<ol><li><b>Entrada.</b> La diana es el cono formado por los músculos extraoculares, detrás del globo ocular. [[K7 s. 1454]] Una aguja de punta roma de 25 G entra por el párpado inferior, en la unión de los tercios medio y externo de la órbita. [[K7 s. 1454–1455]] Este punto suele situarse 0,5 cm medial al canto externo. [[K7 s. 1455]]</li>
<li><b>Dirección.</b> En la descripción del libro, el paciente despierto mira hacia arriba y hacia la nariz. [[K7 s. 1455]] La aguja avanza 1,5 cm a lo largo de la pared inferotemporal de la órbita y después se dirige hacia arriba y hacia la nariz para entrar en el cono muscular en dirección al vértice. [[K7 s. 1455]] Durante el bloqueo también se aplica con frecuencia una sedación profunda breve con etomidato o propofol, o una anestesia general. [[K7 s. 1455]]</li>
<li><b>Inyección.</b> Tras aspirar para descartar la posición intravascular de la aguja, se inyectan 2–5 mL de anestésico local y se retira la aguja. [[K7 s. 1455]] Las opciones habituales son lidocaína al 2%, bupivacaína al 0,75% o ropivacaína al 0,75%. [[K7 s. 1455]] Añadir adrenalina puede reducir el sangrado y prolongar la duración de la anestesia. [[K7 s. 1455]]</li>
<li><b>Valore el efecto.</b> En un bloqueo eficaz, la anestesia y la acinesia se acompañan de pérdida del reflejo oculocefálico: al girar la cabeza, el ojo bloqueado no se mueve. [[K7 s. 1455]] Para evitar el parpadeo se añade un bloqueo facial. [[K7 s. 1454]]</li></ol>
<h3>Bloqueo peribulbar</h3>
<ol><li><b>Preparación.</b> El paciente se coloca en decúbito supino y mira al frente; si hace falta, se aplica una sedación profunda breve. [[K7 s. 1457]] Tras anestesiar la conjuntiva por vía tópica, se realizan una o dos inyecciones a través de la conjuntiva. [[K7 s. 1457]]</li>
<li><b>Entrada inferotemporal.</b> Se retrae el párpado y se entra por el punto medio entre el canto externo y el limbo lateral. [[K7 s. 1457]] La aguja avanza bajo el ojo, paralela al suelo de la órbita. [[K7 s. 1457]] Al superar el ecuador se orienta 20° hacia medial y 10° en dirección cefálica, y se inyectan 5 mL de anestésico local fuera del cono. [[K7 s. 1457]]</li>
<li><b>Segunda entrada, si hace falta.</b> Para la acinesia se pueden inyectar otros 5 mL atravesando la conjuntiva por el lado medial de la carúncula. [[K7 s. 1457]] La aguja se dirige hacia atrás, paralela a la pared medial de la órbita, y ligeramente hacia arriba (20°). [[K7 s. 1457]]</li></ol>
<p>Ambos bloqueos logran una acinesia del ojo con un éxito similar. [[K7 s. 1457]] En la entrada peribulbar la inyección es menos dolorosa y el riesgo de penetrar en el globo ocular, el nervio óptico o una arteria es menor. [[K7 s. 1457]] En cambio, el efecto tarda más en aparecer y la probabilidad de equimosis es mayor. [[K7 s. 1457]]</p></section>

<section class="wrap blk ders-sec" id="kl15b-risk"><h2>¿Convulsión o apnea tras la inyección retrobulbar?</h2>
<p class="intro">La convulsión de aparición brusca durante la inyección y la apnea que surge tras el bloqueo pueden explicarse porque el anestésico local alcanza el sistema nervioso central por vías distintas. [[K7 s. 1456–1457]]</p>
${kl15bSekil('yayilim','Posición de la punta de la aguja y vía de difusión','La inyección en la vaina del nervio óptico es una posible explicación de la apnea tras el bloqueo. [[K7 s. 1456–1457]]')}
<ul><li><b>Inyección intravascular.</b> La inyección intravascular puede causar convulsiones. [[K7 s. 1456]] En especial, el fármaco inyectado a presión en la arteria oftálmica puede llegar al cerebro en sentido contrario al flujo y provocar una convulsión inmediata. [[K7 s. 1456]]</li>
<li><b>Vaina del nervio óptico.</b> La difusión al líquido cefalorraquídeo (LCR) del fármaco que ha entrado en la vaina puede exponer el sistema nervioso central a una concentración alta de anestésico local. [[K7 s. 1456–1457]] La alteración de la consciencia puede progresar hasta la pérdida de consciencia; la apnea aparece en los primeros 20 minutos y se resuelve en el plazo de una hora. [[K7 s. 1457]]</li>
<li><b>Apoye la respiración.</b> La ventilación con presión positiva busca prevenir la hipoxia, la bradicardia y la parada cardiaca. [[K7 s. 1457]] Tras la anestesia retrobulbar debe vigilarse de forma continua que la ventilación sea adecuada. [[K7 s. 1457]]</li>
<li><b>Otras complicaciones.</b> Pueden aparecer hemorragia retrobulbar, perforación del globo ocular, lesión del nervio óptico, reflejo oculocardiaco, bloqueo del nervio trigémino, parada respiratoria y, rara vez, edema pulmonar neurogénico agudo. [[K7 s. 1456]] <a href="#/dersler/klinik/15a">Mecanismo del reflejo oculocardiaco</a> · <a href="#/dersler/farmakoloji/11a">Toxicidad de los anestésicos locales</a></li></ul>
<h3>¿En qué pacientes cambia el riesgo?</h3>
<ul><li><b>Trastorno de la coagulación o tratamiento anticoagulante.</b> Por el riesgo de hemorragia retrobulbar, este bloqueo no suele realizarse. [[K7 s. 1457]]</li>
<li><b>Miopía alta.</b> Como el globo alargado aumenta la probabilidad de que la aguja lo perfore, suele evitarse la inyección retrobulbar. [[K7 s. 1457]]</li>
<li><b>Lesión de globo abierto.</b> Inyectar líquido detrás del globo puede aumentar la presión y expulsar el contenido ocular por la herida. [[K7 s. 1457]]</li>
<li><b>Hialuronidasa.</b> Se añade con frecuencia a la solución para aumentar la difusión y la intensidad del bloqueo; rara vez puede causar una reacción alérgica. [[K7 s. 1457]] Si se sospecha alergia, deben descartarse hemorragia retrobulbar, celulitis, lesión oculta y alergia de contacto a las gotas tópicas. [[K7 s. 1457]]</li></ul></section>

<section class="wrap blk ders-sec" id="kl15b-tenon"><h2>Bloqueo sub-Tenon y control de los párpados</h2>
<p class="intro">La fascia de Tenon envuelve el globo ocular y los músculos extraoculares. [[K7 s. 1458]] El fármaco inyectado en el espacio epiescleral situado bajo ella se difunde alrededor de la esclerótica y por las vainas musculares. [[K7 s. 1458]]</p>
${kl15bSekil('kanul','Forma de la cánula epiescleral','En el bloqueo sub-Tenon se usa una cánula especial, curva y de punta roma. [[K7 s. 1458]]')}
<figure class="viz kl15b-sekil"><h3>Cánula en el espacio epiescleral</h3><div data-viz="kl15b_tenon"></div><figcaption class="viz-cap">La cánula sigue la curvatura del globo bajo la fascia de Tenon y el fármaco rodea la esclerótica. [[K7 s. 1458]]</figcaption></figure>
<ol><li>Tras la anestesia tópica, en el cuadrante inferonasal se elevan juntas con unas pinzas la conjuntiva y la fascia de Tenon. [[K7 s. 1458]]</li>
<li>Con unas tijeras de punta roma se practica una pequeña incisión y se introducen las tijeras por debajo para preparar un trayecto que sigue la curvatura del ojo y supera el ecuador. [[K7 s. 1458]]</li>
<li>Con el ojo todavía fijo con las pinzas, se coloca la cánula y se inyectan 3–4 mL de anestésico local. [[K7 s. 1458]]</li></ol>
<p>En el bloqueo sub-Tenon las complicaciones son claramente menos frecuentes que con las técnicas retrobulbar y peribulbar. [[K7 s. 1458]] Aun así, se han descrito perforación ocular, hemorragia, celulitis, pérdida visual permanente y difusión del fármaco al LCR. [[K7 s. 1458]]</p>
<h3>Bloqueo facial para el blefarostato</h3>
${kl15bSekil('fasiyal','Puntos de bloqueo del nervio facial','En las técnicas de Van Lint, Atkinson y O\'Brien la principal complicación es la hemorragia subcutánea; la de Nadbath no se recomienda. [[K7 s. 1459]]')}
<p>El bloqueo facial impide que el paciente apriete los párpados y permite colocar el blefarostato. [[K7 s. 1459]] En las técnicas de Van Lint, Atkinson y O'Brien la principal complicación es la hemorragia subcutánea. [[K7 s. 1459]]</p>
<p>En la técnica de Nadbath se apunta al nervio facial cuando sale por el agujero estilomastoideo, bajo el conducto auditivo externo. [[K7 s. 1459]] Los nervios vago y glosofaríngeo están cerca. [[K7 s. 1459]] Esta técnica no se recomienda porque se asocia a parálisis de las cuerdas vocales, laringoespasmo, disfagia y dificultad respiratoria. [[K7 s. 1459]]</p></section>

<section class="wrap blk ders-sec" id="kl15b-topikal"><h2>Anestesia tópica y momento de la sedación</h2>
<p class="intro">En los procedimientos de la cámara anterior, como la cirugía de cataratas, y en la cirugía del glaucoma, la anestesia tópica se usa cada vez más en lugar de la inyección. [[K7 s. 1459]]</p>
${kl15bSekil('sedasyon','Durante la realización del bloqueo y la cirugía','La profundidad de la sedación varía según la fase del procedimiento. [[K7 s. 1459–1460]]')}
${kl15bSekil('damla','Aplique el régimen tópico en secuencia','Tras las gotas de proparacaína se aplica el gel en los sacos conjuntivales. [[K7 s. 1459]]')}
<ul><li><b>Adecuación al procedimiento.</b> El método tópico da los mejores resultados con una técnica quirúrgica rápida y delicada que no requiere acinesia. [[K7 s. 1459]] No es adecuado para la cirugía de la cámara posterior, como la reparación del desprendimiento de retina con indentación escleral. [[K7 s. 1459]]</li>
<li><b>Gotas y gel.</b> En el régimen de ejemplo se instila proparacaína al 0,5% (proximetacaína) cinco veces en total, con un intervalo de cinco minutos. [[K7 s. 1459]] A continuación se aplica en los sacos conjuntivales inferior y superior, con un bastoncillo de algodón, un gel que contiene lidocaína y metilcelulosa al 2%. [[K7 s. 1459]] Otra opción es la tetracaína oftálmica al 0,5%. [[K7 s. 1459]]</li>
<li><b>Durante el bloqueo.</b> Para aliviar el miedo y la molestia puede lograrse una pérdida de consciencia breve con pequeñas dosis incrementales de propofol. [[K7 s. 1460]] Algunos profesionales emplean en su lugar, para una analgesia intensa y breve, un bolo de remifentanilo 0,1–0,5 µg/kg o de alfentanilo 375–500 µg. [[K7 s. 1460]] Si se administra un opioide, debe considerarse un antiemético. [[K7 s. 1460]]</li>
<li><b>Durante la cirugía.</b> Más importante que el fármaco elegido es la dosis. [[K7 s. 1459]] La sedación profunda casi nunca se usa durante la cirugía por el riesgo de apnea, aspiración y movimiento involuntario. [[K7 s. 1459]] Para la sedación ligera se recomiendan dosis bajas de midazolam, solo o con fentanilo o sufentanilo. [[K7 s. 1459–1460]] Como la necesidad varía entre pacientes, el fármaco se administra en incrementos pequeños. [[K7 s. 1460]]</li></ul>
<p>Sea cual sea la técnica, deben aplicarse los estándares básicos de monitorización de la Sociedad Americana de Anestesiólogos, y los fármacos y el equipo para el manejo de la vía aérea y la reanimación deben estar al alcance inmediato. [[K7 s. 1460]]</p></section>

<section class="wrap blk ders-sec" id="kl15b-vaka"><h2>Caso: lesión de globo abierto y estómago lleno</h2>
<div class="card"><p>Un niño de 12 años con una lesión ocular por perdigón llega a urgencias. [[K7 s. 1460]] El oftalmólogo observa salida de contenido ocular por la herida y planea una reparación urgente. [[K7 s. 1460]]</p><b>¿Qué suceso tomaría como referencia al preguntar por la hora de la última comida?</b></div>
${kl15bSekil('denge','¿La misma medida beneficia al ojo o al estómago?','Algunas maniobras que limitan la presión intraocular aumentan el peligro de aspiración con el estómago lleno. [[K7 s. 1461–1462]]')}
<p>Además de la anamnesis y la exploración física, determine el momento de la última ingesta oral antes y después del traumatismo. [[K7 s. 1460]] Si la lesión ocurrió en las 8 horas posteriores a la última comida, el estómago se considera lleno aunque el niño no haya comido durante horas después. [[K7 s. 1460]] El dolor y la ansiedad posteriores al traumatismo retrasan el vaciamiento gástrico. [[K7 s. 1460]]</p>
<h3>Prevenir la aspiración protegiendo el contenido ocular</h3>
<ul><li><b>Presión directa.</b> Proteja el ojo con el escudo de Fox, sostenga la mascarilla facial sin presionar el globo y evite la inyección retrobulbar o peribulbar. [[K7 s. 1461]] Aunque la anestesia regional con sedación mínima pueda reducir el riesgo de aspiración, en una lesión penetrante la inyección detrás del globo está relativamente contraindicada. [[K7 s. 1461]] Como el aumento de presión puede expulsar el contenido ocular por la herida, se aplica anestesia general teniendo en cuenta el riesgo de aspiración. [[K7 s. 1461]]</li>
<li><b>Presión venosa.</b> Evite la posición con la cabeza hacia abajo y la tos durante la inducción o la intubación. [[K7 s. 1461]] El libro recomienda también evitar los fármacos que aumentan la presión intraocular. [[K7 s. 1461]] Con el estómago lleno, no se recomienda profundizar la anestesia y esperar a que se produzca la relajación antes de la laringoscopia ni extubar bajo anestesia profunda con el único fin de proteger el ojo. [[K7 s. 1461]]</li>
<li><b>Asegurar la vía aérea.</b> La tabla de inducción de secuencia rápida del libro indica aplicar presión cricoidea, inducir la anestesia y lograr la parálisis rápidamente, evitar la ventilación a presión positiva mediante mascarilla e intubar lo antes posible. [[K7 s. 1461–1462]] Para intubar debe lograrse una relajación que evite la tos. [[K7 s. 1463]]</li>
<li><b>Vaciar el estómago.</b> En el paciente despierto o sedado, la sonda nasogástrica puede aumentar notablemente la presión intraocular por la tos y las arcadas. [[K7 s. 1462]] En la lesión ocular penetrante no se recomienda vaciar el estómago por esta vía antes de la cirugía. [[K7 s. 1461–1462]]</li></ul>
<h3>Volumen y acidez gástricos: opciones que da el libro</h3>
${kl15bSekil('mide','¿Qué característica del estómago quiere modificar?','Los efectos de los fármacos sobre el líquido gástrico presente, la nueva secreción ácida y el volumen gástrico son distintos. [[K7 s. 1462]]')}
<div class="kl15b-kartlar"><article class="card"><h4>Metoclopramida</h4><p>Aumenta el tono del esfínter esofágico inferior, acelera el vaciamiento gástrico, reduce el volumen del líquido gástrico y tiene efecto antiemético. [[K7 s. 1462]] El libro describe una dosis de 10 mg IV administrada lo antes posible y repetida cada 2–4 horas hasta la cirugía. [[K7 s. 1462]]</p></article>
<article class="card"><h4>Antagonistas de los receptores H₂</h4><p>Las opciones IV del libro son ranitidina 50 mg, cimetidina 300 mg y famotidina 20 mg. [[K7 s. 1462]] Suprimen la nueva secreción ácida, pero, como no modifican el pH del líquido ya presente en el estómago, su utilidad en la cirugía urgente es limitada. [[K7 s. 1462]]</p></article>
<article class="card"><h4>Antiácido sin partículas</h4><p>Los preparados de citrato sódico, citrato potásico y ácido cítrico actúan de inmediato, pero aumentan el volumen gástrico. [[K7 s. 1462]] Como su eficacia disminuye en 30–60 minutos, el libro describe la administración de 15–30 mL por vía oral justo antes de la inducción. [[K7 s. 1462]]</p></article></div></section>

<section class="wrap blk ders-sec" id="kl15b-induksiyon"><h2>¿Qué riesgo es prioritario, de la inducción al despertar?</h2>
<p class="intro">Con el estómago lleno, el inicio rápido del efecto es importante para limitar el riesgo de regurgitación; con el globo abierto, también se tiene en cuenta el efecto de la laringoscopia y de la tos provocada por el tubo sobre la presión intraocular. [[K7 s. 1461–1463]]</p>
${kl15bSekil('hava','Dos amenazas, desde la vía venosa hasta la extubación','El riesgo de aspiración no termina con la inducción: continúa durante el despertar. [[K7 s. 1464]]')}
<h3>Hipnótico y respuesta a la laringoscopia</h3>
<ul><li><b>Propofol y etomidato.</b> Ambos actúan con una rapidez similar y reducen la presión intraocular. [[K7 s. 1463]] En algunos pacientes con cardiopatía el etomidato puede ser útil, pero la frecuencia de mioclonías es del 10–60%. [[K7 s. 1463]] Se ha descrito que, en un paciente con reserva cardiovascular limitada y lesión de globo abierto, una mioclonía intensa pudo contribuir a un desprendimiento de retina completo y a un prolapso del vítreo. [[K7 s. 1463]]</li>
<li><b>Ketamina.</b> Los estudios sobre su efecto en la presión intraocular son contradictorios. [[K7 s. 1463]] No se recomienda en la lesión penetrante por el aumento del riesgo de blefaroespasmo y nistagmo. [[K7 s. 1463]]</li>
<li><b>Laringoscopia.</b> El propofol no impide por completo la respuesta hipertensiva a la laringoscopia y a la intubación ni el aumento acompañante de la presión intraocular. [[K7 s. 1463]]</li></ul>
<div class="card"><h4>Fármacos previos para reducir la respuesta</h4><p>El libro indica que las siguientes opciones reducen la respuesta en grado variable. [[K7 s. 1463]]</p>
<ul><li>Fentanilo 1–3 µg/kg. [[K7 s. 1463]]</li><li>Remifentanilo 0,5–1 µg/kg. [[K7 s. 1463]]</li><li>Alfentanilo 20 µg/kg. [[K7 s. 1463]]</li><li>Esmolol 0,5–1,5 mg/kg. [[K7 s. 1463]]</li><li>Lidocaína 1,5 mg/kg. [[K7 s. 1463]]</li></ul></div>
<h3>Elección del relajante muscular</h3>
<p>La succinilcolina aumenta moderadamente la presión intraocular, pero al lograr una relajación profunda en poco tiempo reduce el riesgo de aspiración y de respuesta de Valsalva durante la intubación. [[K7 s. 1463]] Quienes defienden su uso señalan que no hay pruebas de que cause un daño ocular adicional en la lesión de globo abierto. [[K7 s. 1463]] Los no despolarizantes no aumentan la presión intraocular, pero la relajación profunda llega más tarde que con la succinilcolina. [[K7 s. 1463]]</p>
<h3>Niño agitado sin acceso venoso</h3>
<p>El llanto y los gritos pueden aumentar notablemente la presión intraocular. [[K7 s. 1464]] Un intento de sedación con supositorio rectal o inyección intramuscular puede aumentar la agitación y agravar el daño ocular. [[K7 s. 1464]] La sedación puede aumentar el riesgo de aspiración al deprimir los reflejos protectores de la vía aérea, pero a menudo permite canalizar una vía para la inducción de secuencia rápida. [[K7 s. 1464]]</p>
<p>El objetivo ideal es administrar, sin dolor, la sedación justa para canalizar la vía y mantener un nivel de consciencia que conserve los reflejos de la vía aérea. [[K7 s. 1464]] No hay una solución perfecta: el libro da prioridad a todas las medidas razonables para evitar la aspiración, incluso a costa de un posible daño ocular adicional. [[K7 s. 1464]]</p>
<h3>Extubación</h3>
<p>Posponga la extubación hasta que el paciente despierte y vuelvan los reflejos de la vía aérea, como la deglución espontánea y la tos con el tubo. [[K7 s. 1464]] La extubación profunda aumenta el riesgo de vómito y aspiración. [[K7 s. 1464]] Administrar un antiemético durante la cirugía y aspirar con una sonda nasogástrica u orogástrica puede reducir el vómito al despertar, pero no garantiza que el estómago esté vacío. [[K7 s. 1464]]</p></section>
<section class="wrap blk ders-sec" id="kl15b-p1"><h2>Part I · Verdadero/falso múltiple</h2><p>Valore cada enunciado por separado.</p>
<div class="viz"><div data-viz="mtf" data-q="kl15b-1"></div></div>
<div class="viz"><div data-viz="mtf" data-q="kl15b-2"></div></div>
<div class="viz"><div data-viz="mtf" data-q="kl15b-3"></div></div></section>
<section class="wrap blk ders-sec" id="kl15b-p2"><h2>Part II · SOE 3 · Anestesia clínica</h2>
<div class="card soe-soru"><b>Pregunta inicial</b><p>Un niño de doce años va a ser sometido a una reparación urgente por una lesión con perdigón, con salida de contenido ocular por la herida. [[K7 s. 1460]] ¿Cómo preguntaría por la última comida, cómo decidiría si realizar un bloqueo y cómo planificaría la extubación?</p></div>
<h3>Esquema de respuesta</h3><ol class="iskelet"><li>Determino en la anamnesis y la exploración el intervalo entre la comida y el traumatismo: una lesión en las 8 horas posteriores a la última comida obliga a considerar el estómago lleno. [[K7 s. 1460]]</li>
<li>Protejo el ojo con el escudo de Fox, evito la presión con la mascarilla y la inyección tras el globo, y planifico una anestesia general. [[K7 s. 1461]]</li>
<li>Valoro las opciones dirigidas al volumen y la acidez gástricos y evito en el paciente despierto una sonda que pueda provocar arcadas. [[K7 s. 1462]]</li>
<li>En la inducción de secuencia rápida limito la respuesta a la laringoscopia y confirmo una relajación que evite la tos con el tubo. [[K7 s. 1462–1463]]</li>
<li>Para la extubación con el paciente despierto espero a que regresen los reflejos protectores, como la deglución espontánea y la tos con el tubo. [[K7 s. 1464]]</li></ol>
<div class="note"><b>Dibuje / Explique.</b> Escriba «globo abierto» en una columna y «estómago lleno» en la otra. Indique con flechas con qué objetivo entran en conflicto la inyección tras el globo, la sonda gástrica en el paciente despierto y la extubación profunda. [[K7 s. 1461–1464]]</div>
<div class="note plain"><b>Posibles preguntas adicionales</b><ul><li>¿Qué efecto del etomidato preocupa desde el punto de vista ocular? [[K7 s. 1463]]</li><li>¿Qué ventaja de la succinilcolina sopesaría junto con su efecto sobre la presión intraocular? [[K7 s. 1463]]</li><li>¿Qué determina el límite de la sedación en un niño que llora y no tiene acceso venoso? [[K7 s. 1464]]</li></ul></div></section>
<section class="wrap blk ders-sec" id="kl15b-ozet"><h2>Resumen</h2><ul class="ozet"><li>La diana retrobulbar está dentro del cono muscular, la peribulbar fuera de él y la sub-Tenon bajo la fascia. [[K7 s. 1454–1458]]</li>
<li>Tras un bloqueo retrobulbar vigile de forma continua la ventilación: la apnea puede aparecer en los primeros 20 minutos. [[K7 s. 1457]]</li>
<li>El método tópico es adecuado para la cirugía de la cámara anterior que no requiere acinesia, y durante la cirugía la sedación se mantiene ligera. [[K7 s. 1459–1460]]</li>
<li>El bloqueo facial evita el cierre forzado de los párpados; el abordaje de Nadbath no se recomienda por las complicaciones relacionadas con los nervios vecinos. [[K7 s. 1459]]</li>
<li>Con globo abierto y estómago lleno, evite la presión sobre el globo, asegure la vía aérea con una relajación muscular rápida y suficiente, y extube con el paciente despierto. [[K7 s. 1461–1464]]</li></ul>
<div data-viz="tamam" data-modul="klinik" data-bolum="15b"></div>
<nav class="ders-gec" aria-label="Entre lecciones"><a href="#/dersler/klinik/15a">← Presión intraocular, reflejo oculocardiaco, gases intraoculares y anestesia general</a><a href="#/dersler/klinik/16a">Siguiente: Endoscopia de la vía aérea, seguridad con láser y cirugía nasosinusal →</a></nav></section>`
};
