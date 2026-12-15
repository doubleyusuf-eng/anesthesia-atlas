VERI.sorular = VERI.sorular || {};
VERI.sorular['kl22a-1'] = {
  no: 1, kok: 'Elección del bloqueo neuroaxial y seguridad', kagit: 'Paper B · Anestesia clínica', kaynak: '[[K7 s. 1784–1788]]',
  onermeler: [
    {t:'Si se elige la anestesia neuroaxial, no puede aplicarse anestesia general en la misma operación.',d:false,n:'El bloqueo puede aplicarse solo o acompañar a la anestesia general. [[K7 s. 1784]]'},
    {t:'Administrar una carga de líquidos antes del bloqueo a un paciente sano sin hipovolemia previa evita de forma fiable la hipotensión.',d:false,n:'En estas condiciones, la administración de 10–20 mL/kg de líquido intravenoso no evitó la hipotensión. [[K7 s. 1785]]'},
    {t:'En el anciano con disfunción diastólica, el gran volumen de líquido administrado durante el bloqueo puede provocar sobrecarga de líquidos cuando se resuelve el bloqueo simpático.',d:true,n:'Los grandes volúmenes intravenosos administrados durante el bloqueo pueden provocar sobrecarga de líquidos, sobre todo cuando se recupera el tono simpático. [[K7 s. 1787]]'},
    {t:'Una anestesia general demasiado superficial para la intensidad del estímulo puede aumentar el consumo de oxígeno del miocardio.',d:true,n:'Con una profundidad anestésica insuficiente pueden aparecer hipertensión y taquicardia, y ambas aumentan el consumo de oxígeno del miocardio. [[K7 s. 1787–1788]]'},
    {t:'El metaanálisis de 2017 sobre cirugía mayor de tronco y de miembros inferiores mostró una mayor supervivencia con la técnica neuroaxial.',d:false,n:'En el análisis no se demostró una ventaja en la supervivencia, aunque algunos resultados, como las complicaciones pulmonares, fueron menos frecuentes. [[K7 s. 1788]]'}
  ]
};
VERI.sorular['kl22a-2'] = {
  no: 2, kok: 'Límites del canal vertebral', kagit: 'Paper B · Anestesia clínica', kaynak: '[[K7 s. 1792–1798]]',
  onermeler: [
    {t:'Las escotaduras pediculares forman, junto con la vértebra vecina, el agujero de salida del nervio espinal.',d:true,n:'Las escotaduras pediculares superior e inferior participan en la formación del agujero intervertebral. [[K7 s. 1792]]'},
    {t:'El espacio situado inmediatamente por dentro del ligamento amarillo es el espacio subdural.',d:false,n:'En el abordaje posterior, el primer espacio que se alcanza tras atravesar el ligamento amarillo es el epidural. [[K7 s. 1794]]'},
    {t:'La falta de fusión de las láminas de S5 contribuye a la formación del hiato sacro.',d:true,n:'La falta de fusión de las láminas de S5 y de una parte o la totalidad de las de S4 forma la abertura caudal. [[K7 s. 1792]]'},
    {t:'El filum terminal es la continuación de la piamadre.',d:true,n:'Esta prolongación de la piamadre atraviesa la duramadre y fija el cono medular al periostio del cóccix. [[K7 s. 1798]]'},
    {t:'En el adulto, el saco dural normalmente termina al mismo nivel que la médula espinal.',d:false,n:'La médula espinal suele terminar a nivel de L1, mientras que el saco dural suele extenderse hasta S2. [[K7 s. 1797–1798]]'}
  ]
};
VERI.sorular['kl22a-3'] = {
  no: 3, kok: 'Trayecto de las raíces y circulación de la médula espinal', kagit: 'Paper B · Anestesia clínica', kaynak: '[[K7 s. 1797–1800]]',
  onermeler: [
    {t:'Dos arterias espinales anteriores irrigan la parte anterior de la médula espinal.',d:false,n:'La arteria anterior es única e irriga los dos tercios anteriores en el corte transversal de la médula espinal. [[K7 s. 1799–1800]]'},
    {t:'El nervio espinal T1 sale por debajo de la vértebra correspondiente.',d:true,n:'A partir de T1, los nervios espinales salen por debajo de la vértebra correspondiente. [[K7 s. 1797]]'},
    {t:'Las arterias espinales posteriores discurren medialmente a las raíces dorsales.',d:true,n:'El par de arterias espinales posteriores desciende por la cara posterior de la médula espinal, medialmente a las raíces dorsales. [[K7 s. 1799]]'},
    {t:'La arteria de Adamkiewicz es típicamente unilateral y suele nacer del lado izquierdo.',d:true,n:'Esta gran arteria radicular nace de la aorta, es típicamente unilateral y, según el libro, procede casi siempre del lado izquierdo. [[K7 s. 1799]]'},
    {t:'Un bloqueo cercano al agujero intervertebral puede provocar una inyección subaracnoidea.',d:true,n:'La vaina dural acompaña a la mayoría de las raíces una corta distancia también fuera del canal. [[K7 s. 1798]]'}
  ]
};

// Aynı açıklama, şekil yüklenmeden önce de okura sunulur.
const KL22A_SEKIL = {
  teknik: [
    ['Inyección única','El bloqueo raquídeo, epidural o caudal puede realizarse con una sola inyección. [[K7 s. 1786]]'],
    ['Bolo intermitente','Si se deja el catéter colocado, el fármaco puede administrarse en bolos intermitentes. [[K7 s. 1786]]'],
    ['Perfusión continua','La administración puede mantenerse mediante perfusión por el catéter y proporcionar analgesia postoperatoria. [[K7 s. 1784–1786]]']
  ],
  sonuc: [
    ['Respiración','Al disminuir la restricción de los movimientos respiratorios por el dolor, la oxigenación puede mejorar. [[K7 s. 1787]] El menor uso de opioides puede reducir la atelectasia; la atelectasia del dibujo muestra esquemáticamente esta posibilidad. [[K7 s. 1787]]'],
    ['Coagulación','La disminución de la hipercoagulabilidad provocada por la cirugía y el aumento del flujo sanguíneo tisular son mecanismos de protección propuestos. [[K7 s. 1787]] El dibujo muestra de forma esquemática las diferencias en la velocidad del flujo y en la formación de coágulos. El libro no aporta cifras. [[K7 s. 1787]]'],
    ['Intestino','El aumento del peristaltismo y la menor necesidad de opioides sistémicos pueden contribuir a una recuperación más temprana de la función intestinal. [[K7 s. 1787]]']
  ],
  kalp: [
    ['Bloqueo raquídeo','Con el bloqueo simpático puede descender la presión arterial, y este descenso puede acompañarse de bradicardia. [[K7 s. 1784]]'],
    ['AG profunda','La mayoría de los anestésicos generales deprimen el miocardio y muchos provocan vasodilatación. [[K7 s. 1788]] Al profundizar la anestesia puede aparecer una hipotensión marcada. [[K7 s. 1788]]'],
    ['AG superficial','Una profundidad anestésica insuficiente para el estímulo quirúrgico puede provocar hipertensión y taquicardia. [[K7 s. 1788]]']
  ],
  kemik: [
    ['Cuerpo vertebral','El gran cuerpo cilíndrico de la vértebra lumbar forma el límite anterior del canal. [[K7 s. 1792]]'],
    ['Pedículo','El pedículo se extiende entre el cuerpo y la apófisis transversa y participa en la pared lateral del anillo óseo. [[K7 s. 1792]]'],
    ['Apófisis transversa','Las apófisis transversas se extienden hacia ambos lados, y las articulaciones facetarias están cerca de ellas. [[K7 s. 1792]]'],
    ['Carilla art. sup.','Se ve una de las superficies de las dos facetas que se articulan con la vértebra superior. [[K7 s. 1792]]'],
    ['Lámina','La lámina se extiende entre la apófisis transversa y la apófisis espinosa y participa en la parte posterior del anillo óseo. [[K7 s. 1792]]'],
    ['Apófisis espinosa','La apófisis espinosa se sitúa en la línea media, en la parte posterior del anillo. [[K7 s. 1792]]'],
    ['Agujero vertebral','Cuando las vértebras se superponen, las aberturas centrales de los anillos forman el canal que alberga la médula espinal y sus membranas. [[K7 s. 1792]]']
  ],
  sakrum: [
    ['Vértebras sacras fusionadas','El sacro tiene aspecto de un solo hueso porque las cinco vértebras sacras normalmente se fusionan entre sí. [[K7 s. 1789–1792]]'],
    ['Agujero posterior','Pese a la fusión de las vértebras sacras, los agujeros anteriores y posteriores de cada nivel permanecen separados. [[K7 s. 1792]]'],
    ['Hiato sacro','Los límites óseos de la abertura caudal de la línea media los determinan las láminas sin fusionar a nivel de S5 y, parcial o totalmente, de S4. [[K7 s. 1792–1793]]']
  ],
  katman: [
    ['Ligamentos dorsales','La vía de la línea media va del ligamento supraespinoso al interespinoso y de este al ligamento amarillo. [[K7 s. 1793–1794]]'],
    ['Espacio epidural','Al atravesar la aguja el ligamento amarillo, la resistencia a la inyección de aire o de suero salino se pierde de forma brusca. [[K7 s. 1785]]'],
    ['Espacio subaracnoideo','En el abordaje raquídeo, la aguja atraviesa el espacio epidural, perfora la duramadre y la aracnoides y se observa un flujo libre de líquido cefalorraquídeo. [[K7 s. 1785]]']
  ],
  yas: [
    ['Adulto','La médula espinal suele terminar en L1 y el saco dural, por lo general, en S2. [[K7 s. 1797–1798]]'],
    ['Niño','La médula espinal termina aproximadamente en L3, y con el crecimiento el nivel de terminación asciende. [[K7 s. 1797–1798]] El saco dural, en cambio, suele llegar en el niño hasta S3. [[K7 s. 1798]]']
  ],
  damar: [
    ['Circ. anterior','La arteria espinal anterior única, que nace de la arteria vertebral en la base del cráneo, desciende por la cara anterior de la médula espinal. [[K7 s. 1799]]'],
    ['Circ. posterior','Las dos arterias espinales posteriores nacen de las arterias cerebelosas posteroinferiores y descienden medialmente a las raíces dorsales. [[K7 s. 1799]]'],
    ['Aporte radicular','La sangre procedente de las arterias intercostales en el tórax y de las lumbares en el abdomen refuerza el flujo de la arteria espinal anterior y de las espinales posteriores. [[K7 s. 1799]]']
  ]
};
const kl22aFig = (id, baslik, dip) => `<figure class="viz"><div class="viz-head"><h3>${baslik}</h3></div><div data-viz="kl22a_${id}"><ul>${KL22A_SEKIL[id].map(([ad,m])=>`<li><b>${ad}</b> · ${m}</li>`).join('')}</ul></div><p class="viz-cap" aria-live="polite"></p><figcaption class="viz-foot">${dip}</figcaption></figure>`;
const KL22A_NAV = [
  ['teknik','Administración'],['sonuc','Resultados'],['kalp','Selección del paciente'],['kemik','Canal óseo'],
  ['katman','Ligamentos y membranas'],['yas','Niveles de terminación'],['damar','Irrigación'],['p1','Part I'],['p2','Part II'],['ozet','Resumen']
];
SAYFALAR['dersler/klinik/22a'] = {
  grup:'dersler', eyebrow:'Anestesia clínica · Capítulo 22 · Lección 22a', baslik:'Papel de los bloqueos neuroaxiales y anatomía del canal vertebral y la médula espinal',
  lede:'En un anciano con fractura de cadera, ¿qué riesgos modifica la anestesia raquídea? ¿Por qué importan por separado los niveles en que terminan la médula espinal y el saco dural en los abordajes lumbar y caudal?',
  html:`
<nav class="wrap ders-nav" aria-label="En esta lección">${KL22A_NAV.map(([id,ad])=>`<button type="button" data-scroll="kl22a-${id}">${ad}</button>`).join('')}</nav>
<section class="wrap blk ders-sec" id="kl22a-teknik"><h2>¿Cuándo y cómo se utiliza el bloqueo neuroaxial?</h2>
<p class="intro">El término «anestesia neuroaxial» engloba la anestesia raquídea, la epidural y la caudal. [[K7 s. 1786]] El bloqueo puede bastar por sí solo para la cirugía, combinarse con anestesia general o proporcionar analgesia después de la operación. [[K7 s. 1784]]</p>
${kl22aFig('teknik','Elija el modo de administración del fármaco','A la izquierda, la aguja o el catéter en un corte sagital de la línea media; a la derecha, la línea temporal, que no indica dosis ni intervalo. [[K7 s. 1784–1786]]')}
<p>En la figura, seleccione primero la inyección única y después las opciones con catéter. [[K7 s. 1786]] Por el catéter, el fármaco se administra en dosis separadas si se usan bolos repetidos y de forma continua si se usa una perfusión. [[K7 s. 1786]] Las marcas de la línea temporal representan el modo de administración y no determinan la dosis ni el intervalo de los bolos. [[K7 s. 1786]]</p>
<p>Estos bloqueos empezaron a usarse en cirugía a principios del siglo XX y se extendieron por todo el mundo. [[K7 s. 1786]] Las notificaciones de daño neurológico permanente, sobre todo en el Reino Unido, generaron preocupación por la seguridad. [[K7 s. 1786]] En un amplio estudio epidemiológico de la década de 1950 se demostró que, con profesionales experimentados, medidas de asepsia y nuevos anestésicos locales más seguros, las complicaciones eran infrecuentes. [[K7 s. 1786]]</p>
<ul><li><b>Campos de uso.</b> La analgesia del parto, la cesárea, la cirugía ortopédica, la analgesia perioperatoria y el tratamiento del dolor crónico son los ejemplos principales. [[K7 s. 1786]] La anestesia epidural caudal es una técnica regional de uso frecuente en niños. [[K7 s. 1786]]</li>
<li><b>Alcance de la epidural.</b> La administración epidural continua ofrece un campo de uso más amplio que la raquídea de dosis única y puede realizarse a nivel lumbar, torácico o cervical. [[K7 s. 1785]] Se utiliza para la anestesia quirúrgica y también para la analgesia obstétrica, el dolor postoperatorio y el tratamiento del dolor crónico. [[K7 s. 1785]]</li>
<li><b>Inicio e intensidad.</b> El bloqueo epidural tarda 10–20 min en instaurarse, más que el raquídeo. Un bloqueo menos intenso puede ser clínicamente útil. [[K7 s. 1785]]</li>
<li><b>Dosis y espacio equivocado.</b> La cantidad de anestésico local necesaria para la anestesia epidural es mayor que para la raquídea, y la determinan tanto el volumen como la concentración. [[K7 s. 1785]] Si la dosis epidural completa se administra por error por vía intratecal o intravascular, los efectos tóxicos son casi inevitables. [[K7 s. 1785]]</li></ul>
<p>Los efectos no deseados abarcan desde una dorsalgia transitoria hasta el déficit neurológico grave y permanente y la muerte. [[K7 s. 1786]] El profesional debe conocer la anatomía, la farmacología del fármaco y sus dosis tóxicas, mantener con rigor la técnica estéril y responder con rapidez a las alteraciones fisiológicas que aparezcan. [[K7 s. 1786]]</p></section>

<section class="wrap blk ders-sec" id="kl22a-sonuc"><h2>¿Qué resultados perioperatorios pueden cambiar?</h2>
<p class="intro">En algunos estudios, el bloqueo, solo o añadido a la anestesia general, se asoció con una menor morbilidad postoperatoria. [[K7 s. 1786–1787]] La evidencia de los estudios que sugieren que la mortalidad perioperatoria podría disminuir es más débil. [[K7 s. 1787]]</p>
${kl22aFig('sonuc','Del posible mecanismo al resultado clínico','El mismo órgano sin bloqueo y con bloqueo, lado a lado; los dibujos muestran esquemáticamente los mecanismos propuestos. [[K7 s. 1787]]')}
<ul><li><b>Circulación y hemorragia.</b> La trombosis venosa, la embolia pulmonar, la oclusión del injerto vascular y las complicaciones cardiacas en pacientes de alto riesgo pueden ser menos frecuentes. [[K7 s. 1787]] También pueden disminuir la hemorragia y la necesidad de transfusión. [[K7 s. 1787]]</li>
<li><b>Respiración.</b> En la enfermedad pulmonar crónica, la neumonía y la depresión respiratoria tras cirugía abdominal alta o torácica pueden reducirse. [[K7 s. 1787]] Tras una cirugía abdominal o torácica mayor, la analgesia epidural puede reducir de forma notable la necesidad de ventilación mecánica y su duración. [[K7 s. 1787]]</li>
<li><b>Carga farmacológica sistémica.</b> El bloqueo neuroaxial puede reducir la necesidad de dosis sistémicas más altas de anestésicos y opioides. [[K7 s. 1787]] El menor uso de opioides puede disminuir la frecuencia de atelectasia, hipoventilación y neumonía por aspiración, y acortar la duración del íleo. [[K7 s. 1787]]</li>
<li><b>Respuesta al estrés.</b> La supresión de la respuesta neuroendocrina a la cirugía figura también entre los mecanismos propuestos para explicar los mejores resultados. [[K7 s. 1787]]</li></ul></section>

<section class="wrap blk ders-sec" id="kl22a-kalp"><h2>Elección en el anciano con cardiopatía y en obstetricia</h2>
<p class="intro">En un anciano con enfermedad coronaria grave o fracción de eyección baja, que en la consulta se haya recomendado la anestesia raquídea no demuestra que esta técnica sea más segura en todos los casos. [[K7 s. 1787]]</p>
${kl22aFig('kalp','¿Qué carga cambia para el miocardio?','El trazado de la presión arterial y la balanza entre aporte y consumo de O₂ son esquemáticos y no contienen valores numéricos. [[K7 s. 1787–1788]]')}
<p>El objetivo es evitar que la hipotensión reduzca la presión de perfusión miocárdica y que la hipertensión o la taquicardia aumenten el consumo de oxígeno del miocardio. [[K7 s. 1787]] La anestesia raquídea con muy poca sedación intravenosa o sin ella puede reducir la probabilidad de delirium o deterioro cognitivo postoperatorio. [[K7 s. 1787]] Sin embargo, en muchos pacientes se necesita sedación para asegurar el confort y la colaboración. [[K7 s. 1787]]</p>
<div class="kl22a-kartlar"><div class="card"><h3>Antes del bloqueo</h3><p>La falta de consentimiento del paciente, los trastornos de la coagulación, la hipovolemia grave, la hipertensión intracraneal y la infección en el lugar de punción son las principales contraindicaciones. [[K7 s. 1785]]</p></div>
<div class="card"><h3>Durante el bloqueo</h3><p>Hay que anticipar la hipotensión y limitar su gravedad. [[K7 s. 1785]] En el paciente sano sin hipovolemia inicial, administrar 10–20 mL/kg de líquido intravenoso antes del bloqueo no evitó la hipotensión. [[K7 s. 1785]] Se utiliza atropina en caso de bradicardia excesiva o sintomática y un vasopresor en la hipotensión. [[K7 s. 1785]]</p></div>
<div class="card"><h3>Al resolverse el bloqueo</h3><p>En el anciano con disfunción diastólica, administrar un gran volumen de líquido intravenoso puede provocar sobrecarga de líquidos, sobre todo después de la operación, cuando se resuelve el bloqueo simpático. [[K7 s. 1787]]</p></div></div>
<details><summary>¿Cómo distinguiría los datos sobre fluidoterapia en pacientes sanos de los obtenidos en pacientes con disfunción diastólica?</summary><p>La primera observación se refiere a si el líquido administrado antes del bloqueo a un paciente sin hipovolemia inicial evitó la hipotensión. [[K7 s. 1785]] La segunda se refiere al resultado de los grandes volúmenes en un anciano con disfunción diastólica una vez resuelto el bloqueo. [[K7 s. 1787]] En un caso el resultado medido es la hipotensión; en el otro, el peligro al que hay que prestar atención es la sobrecarga de líquidos. [[K7 s. 1785]] [[K7 s. 1787]]</p></details>
<h3>¿Cómo se interpreta la evidencia en la fractura de cadera?</h3>
<p>Los hallazgos sobre el efecto de la elección de la técnica en la supervivencia son contradictorios en intervenciones mayores como la reducción abierta y fijación interna de la fractura de cuello femoral. [[K7 s. 1788]] En una cohorte de 2018 con datos de Canadá, la supervivencia fue mejor en los hospitales que utilizaron anestesia neuroaxial en el 20–25% de los pacientes con fractura de cadera. [[K7 s. 1788]] Esta relación puede reflejar diferencias de atención a nivel hospitalario, como que equipos experimentados lleven al paciente a quirófano con rapidez. [[K7 s. 1788]]</p>
<p>En el metaanálisis de 2017 no se demostró que la anestesia neuroaxial mejorara la supervivencia en cirugía mayor de tronco o de miembros inferiores, y se observó que la anestesia general podría proteger frente al infarto de miocardio. [[K7 s. 1788]] En cambio, en quienes recibieron bloqueo neuroaxial, solo o con anestesia general, se notificaron menos complicaciones pulmonares, ingresos en cuidados intensivos, episodios tromboembólicos e infecciones del sitio quirúrgico. [[K7 s. 1788]]</p>
<details><summary>¿Qué pregunta responde el porcentaje de la cohorte?</summary><p>El denominador son los pacientes tratados por fractura de cadera en un hospital, y el porcentaje indica en cuántos de ellos se utilizó la técnica neuroaxial. [[K7 s. 1788]] De esta observación no podemos deducir en qué porcentaje aumentará la supervivencia de un paciente individual, porque los grupos comparados en el estudio son hospitales. [[K7 s. 1788]]</p></details>
<h3>¿Qué resultado importa en el parto?</h3>
<p>La analgesia epidural es frecuente en el trabajo de parto y en el parto vaginal. [[K7 s. 1788]] La cesárea se realiza con mayor frecuencia con anestesia raquídea o epidural, y con ambas técnicas la madre puede permanecer despierta y vivir el nacimiento. [[K7 s. 1788]]</p>
<p>En grandes estudios poblacionales del Reino Unido y de EE. UU., la anestesia regional en la cesárea se asoció con una menor morbilidad y mortalidad maternas que la anestesia general. [[K7 s. 1788]] Que la aspiración y la intubación fallida sean menos frecuentes puede explicar gran parte de la diferencia. [[K7 s. 1788]] La difusión de los videolaringoscopios también puede reducir los resultados adversos debidos a una vía aérea difícil en la cesárea con anestesia general. [[K7 s. 1788]]</p></section>

<section class="wrap blk ders-sec" id="kl22a-kemik"><h2>¿Cómo se convierte el anillo óseo en un canal?</h2>
<p class="intro">Los cuerpos vertebrales y los discos situados entre ellos sostienen el cuerpo, mientras que la columna permite el movimiento en varios planos. [[K7 s. 1789]] Los anillos óseos superpuestos forman una vía protegida para la médula espinal y los nervios. [[K7 s. 1789–1792]]</p>
${kl22aFig('kemik','Vértebra lumbar vista desde arriba','El cuerpo está delante y la apófisis espinosa detrás. [[K7 s. 1792]]')}
<ul><li><b>Región cervical.</b> El atlas, la primera de las siete vértebras cervicales, carece de cuerpo. [[K7 s. 1789–1792]] Las articulaciones del atlas con la base del cráneo y con la segunda vértebra son especiales, por lo que las superficies articulares del axis, la segunda vértebra, también son atípicas. [[K7 s. 1792]]</li>
<li><b>Tórax y región lumbar.</b> Cada una de las doce vértebras torácicas se articula con las costillas correspondientes, y en la región lumbar hay cinco vértebras lumbares. [[K7 s. 1789–1792]] Los discos intervertebrales unen los cuerpos de las vértebras vecinas. [[K7 s. 1792]]</li>
<li><b>Articulación y salida nerviosa.</b> Cada vértebra tiene cuatro pequeñas articulaciones facetarias sinoviales, dos que se articulan con la vértebra superior y dos con la inferior. [[K7 s. 1792]] Las escotaduras superior e inferior de los pedículos vecinos se unen para formar los agujeros intervertebrales, por los que los nervios espinales salen del canal a ambos lados. [[K7 s. 1792]]</li>
<li><b>Sacro y cóccix.</b> Las cinco vértebras sacras se fusionan en un solo hueso, pero los agujeros anteriores y posteriores permanecen separados en cada nivel. [[K7 s. 1789–1792]] Por debajo del sacro hay pequeñas vértebras coccígeas rudimentarias. [[K7 s. 1789]] Las láminas de S5 y una parte o la totalidad de las de S4 normalmente no se fusionan y forman el hiato sacro, la abertura caudal del canal. [[K7 s. 1792–1793]]</li></ul>
${kl22aFig('sakrum','Distinga las aberturas de la cara posterior del sacro','Siga hacia abajo los agujeros posteriores laterales y después localice en la línea media la abertura caudal del canal. [[K7 s. 1792–1793]]')}
<p>Compare la amplia abertura de la vértebra lumbar vista desde arriba con la abertura del extremo inferior del sacro visto desde atrás. [[K7 s. 1792–1793]] En la primera se mira hacia el canal a través del anillo de una sola vértebra; en la segunda se ve el extremo inferior del canal formado por las vértebras sacras fusionadas. [[K7 s. 1792–1793]]</p>
<p>La columna vista de lado tiene forma de doble C, con la convexidad de las regiones cervical y lumbar dirigida hacia delante. [[K7 s. 1793]] Los ligamentos aportan sostén y, junto con los músculos, mantienen esta forma. [[K7 s. 1793]]</p>
<p>Lecciones de anatomía relacionadas · <a href="#/dersler/anatomi/03a">Vértebras cervicales, torácicas y lumbares</a> · <a href="#/dersler/anatomi/03b">Sacro y ligamentos intervertebrales</a></p></section>

<section class="wrap blk ders-sec" id="kl22a-katman"><h2>¿A qué espacio se llega por la línea media?</h2>
<p class="intro">En el abordaje por la línea media se utiliza la abertura oval entre las láminas y las apófisis espinosas de las vértebras vecinas. [[K7 s. 1793]] Lo que distingue el abordaje epidural del raquídeo es la membrana que atraviesa la aguja y el hallazgo que se observa en la punta. [[K7 s. 1785]]</p>
${kl22aFig('katman','De los ligamentos posteriores al líquido cefalorraquídeo','Corte sagital de la línea media lumbar; los grosores de las capas no están a escala y el trazado de la resistencia es cualitativo. [[K7 s. 1785]] [[K7 s. 1793–1794]]')}
<figure class="viz"><div class="viz-head"><h3>Anatomía sagital de la línea media en L3–L4</h3></div><div data-viz="kl22a_katman_resim"></div><p class="viz-cap" aria-live="polite"></p><figcaption class="viz-foot">Las capas anatómicas desde el tejido subcutáneo hasta el saco dural y la colocación de la aguja de Tuohy son esquemáticas. [[K7 s. 1785]] [[K7 s. 1793–1794]]</figcaption></figure>
<p>En la parte anterior de la columna, los ligamentos longitudinales anterior y posterior unen y sostienen los cuerpos vertebrales y los discos. [[K7 s. 1793]] El ligamento supraespinoso, el ligamento interespinoso y el ligamento amarillo contribuyen a la estabilidad de la parte posterior. [[K7 s. 1793]] Además de la médula espinal y las meninges, en el canal hay tejido adiposo y el plexo venoso. [[K7 s. 1794]]</p>
<ul><li><b>Epidural.</b> Entre la duramadre y el ligamento amarillo hay un espacio potencial de límites relativamente definidos. [[K7 s. 1794]]</li>
<li><b>Subdural.</b> La aracnoides, situada justo por dentro de la duramadre gruesa y densa, suele estar adherida a ella. [[K7 s. 1794]] El espacio subdural entre ambas es un espacio potencial de límites difíciles de distinguir. [[K7 s. 1794]]</li>
<li><b>Subaracnoideo.</b> El espacio entre la piamadre, firmemente adherida a la superficie de la médula espinal, y la aracnoides contiene el líquido cefalorraquídeo (LCR). [[K7 s. 1794]] Cada una de estas tres membranas es la continuación de su homóloga craneal. [[K7 s. 1794]]</li></ul>
<h3>Bloqueo a nivel de la raíz</h3><p>Se considera que el lugar principal de acción al inicio del bloqueo es la raíz nerviosa. [[K7 s. 1784]] La interrupción de la conducción autónoma eferente en las raíces espinales produce el bloqueo simpático. [[K7 s. 1784]] El bloqueo simpático, valorado mediante la sensibilidad térmica, puede alcanzar dos o más segmentos por encima del bloqueo sensitivo, valorado mediante el dolor y el tacto ligero. [[K7 s. 1784]] El bloqueo sensitivo también suele extenderse varios segmentos por encima del bloqueo motor. [[K7 s. 1784]]</p>
<p><a href="#/dersler/klinik/22b">Fisiología del bloqueo y selección del paciente</a> · <a href="#/dersler/anatomi/03c">Meninges, LCR y anatomía de la médula espinal</a></p></section>

<section class="wrap blk ders-sec" id="kl22a-yas"><h2>¿Cono medular o saco dural?</h2>
<p class="intro">En la punción lumbar importa el extremo inferior de la médula espinal, y en el abordaje caudal, el del saco dural. [[K7 s. 1797–1798]] Con la edad, ambos niveles de terminación cambian. [[K7 s. 1797–1798]]</p>
${kl22aFig('yas','Cambie la edad y compare los dos niveles de terminación','Corte sagital de las vértebras lumbares y el sacro. El cono medular es el extremo inferior de la médula espinal; el filum terminal lo fija al cóccix. [[K7 s. 1798]] Los intervalos entre niveles son esquemáticos.')}
<p>Lea la figura de arriba abajo. [[K7 s. 1797–1798]] La marca de la médula queda atrás, pero la línea del saco dural continúa, porque dentro del saco también hay raíces que se dirigen a niveles inferiores. [[K7 s. 1797–1798]] Al seleccionar al niño, observe que ambas marcas descienden y decida cuál debe tener en cuenta en el abordaje caudal. [[K7 s. 1797–1798]]</p>
<p>La médula espinal comienza en el agujero magno y en el adulto suele llegar hasta el nivel L1. [[K7 s. 1797]] En cada nivel espinal se unen la raíz anterior y la posterior, y los nervios espinales, de C1 a S5, salen por los agujeros intervertebrales. [[K7 s. 1797]] Los nervios cervicales salen por encima de la vértebra correspondiente. A partir de T1, los nervios espinales salen por debajo de la vértebra correspondiente. Hay ocho raíces cervicales para siete vértebras cervicales. [[K7 s. 1797]]</p>
<ul><li><b>Cauda equina.</b> En las raíces cervicales y torácicas superiores, el nivel en que se separan de la médula y el nivel en que salen del canal están próximos. [[K7 s. 1797]] Las raíces inferiores, en cambio, descienden dentro del canal para alcanzar sus propios agujeros y forman la cauda equina, con aspecto de cola de caballo. [[K7 s. 1797]]</li>
<li><b>Punción lumbar.</b> Realizar la punción subaracnoidea por debajo de L1 en el adulto y de L3 en el niño suele evitar que la aguja lesione la médula espinal. [[K7 s. 1784]] Como las raíces inferiores, que se mueven libremente en el líquido dentro del saco dural, pueden desplazarse hacia un lado cuando se acerca la aguja, la probabilidad de lesión de la cauda equina es baja. [[K7 s. 1797]]</li>
<li><b>Abordaje caudal.</b> Los espacios subaracnoideo y subdural, junto con el saco dural, se extienden en el adulto generalmente hasta S2 y en el niño con frecuencia hasta S3. [[K7 s. 1798]] Esta diferencia de nivel es importante para evitar la punción dural accidental en la anestesia caudal. [[K7 s. 1798]]</li>
<li><b>Bloqueo próximo al agujero.</b> La vaina de duramadre que rodea la mayoría de las raíces nerviosas continúa una corta distancia después de que la raíz sale del canal. [[K7 s. 1798]] Por ello, en un bloqueo cercano al agujero el fármaco puede llegar al espacio subdural o subaracnoideo. [[K7 s. 1798]]</li></ul>
<p>El filum terminal, que se extiende desde el extremo inferior de la médula espinal, se origina en la piamadre, atraviesa la duramadre y fija el cono medular al periostio del cóccix. [[K7 s. 1798]]</p></section>

<section class="wrap blk ders-sec" id="kl22a-damar"><h2>Contribución de la circulación anterior y posterior</h2>
<p class="intro">En la irrigación de la médula espinal y de las raíces participan una arteria espinal anterior y dos posteriores. [[K7 s. 1799–1800]] En el corte transversal, la arteria anterior irriga los dos tercios anteriores y el par de arterias posteriores, el tercio posterior. [[K7 s. 1799]]</p>
${kl22aFig('damar','Del origen de la arteria al territorio que irriga','A la izquierda, vista anterior de la médula espinal; a la derecha, corte transversal (anterior abajo). Distinga la proporción irrigada en el corte transversal de la extensión del territorio irrigado a lo largo de la parte inferior de la médula. [[K7 s. 1799–1800]]')}
<p>La arteria de Adamkiewicz (arteria radicular magna) nace de la aorta y suele ser de mayor calibre que las demás arterias radiculares. [[K7 s. 1799]] Típicamente es unilateral, procede casi siempre del lado izquierdo y aporta el flujo principal a la parte anterior de los dos tercios inferiores de la médula en sentido longitudinal. [[K7 s. 1799]] La lesión de este vaso puede causar un síndrome de la arteria espinal anterior. [[K7 s. 1799]]</p>
<div class="note plain"><b>Nota del Atlas.</b> El libro afirma que la arteria de Adamkiewicz nace casi siempre del lado izquierdo; en realidad, en la mayoría de los casos (aproximadamente tres cuartas partes) está a la izquierda y en algunos casos, a la derecha.</div>
<details><summary>¿Cómo representa en un dibujo la expresión «dos tercios»?</summary><p>Dibuje primero un corte transversal y marque por delante el territorio que irriga la arteria espinal anterior única. [[K7 s. 1799–1800]] Después dibuje la médula en sentido longitudinal y señale la parte anterior de los dos tercios inferiores, a la que contribuye principalmente la arteria de Adamkiewicz. [[K7 s. 1799]] En el primer dibujo, la proporción expresa la distribución del área del corte; en el segundo, la ubicación longitudinal de la parte irrigada. [[K7 s. 1799]]</p></details></section>

<section class="wrap blk ders-sec" id="kl22a-p1"><h2>Part I · Verdadero–falso múltiple</h2><p>Valore cada enunciado por separado.</p>
<div class="viz"><div data-viz="mtf" data-q="kl22a-1"></div></div>
<div class="viz"><div data-viz="mtf" data-q="kl22a-2"></div></div>
<div class="viz"><div data-viz="mtf" data-q="kl22a-3"></div></div></section>
<section class="wrap blk ders-sec" id="kl22a-p2"><h2>Part II · SOE 3 · Anestesia clínica</h2>
<div class="card soe-soru"><h3>Pregunta inicial</h3><p>En la consulta se indica que un anciano con cardiopatía grave «puede operarse con anestesia raquídea». [[K7 s. 1787]] ¿Cómo valora esta opinión? Explique la importancia de la hipotensión y de la carga de líquidos.</p></div>
<h3>Esquema de respuesta</h3><ol class="iskelet">
<li>En ambas técnicas, el objetivo es preservar la perfusión miocárdica y evitar la hipertensión y la taquicardia, que aumentan el consumo de oxígeno. [[K7 s. 1787–1788]]</li>
<li>El bloqueo raquídeo puede causar hipotensión y bradicardia, y la necesidad de sedación también debe tenerse en cuenta al valorar el posible beneficio cognitivo en el anciano. [[K7 s. 1787]]</li>
<li>En la disfunción diastólica, los grandes volúmenes pueden provocar sobrecarga de líquidos al resolverse el bloqueo. [[K7 s. 1787]] Se utiliza atropina en la bradicardia sintomática o excesiva y un vasopresor en la hipotensión. [[K7 s. 1785]]</li>
<li>En la anestesia general valoro la profundidad junto con el estímulo quirúrgico y, en la cirugía mayor, no prometo una mayor supervivencia con la técnica neuroaxial. [[K7 s. 1788]]</li></ol>
<div class="note"><b>Dibuje/Explique.</b> Partiendo de la línea media por detrás, ordene los tres ligamentos dorsales, deténgase en el espacio epidural y después atraviese la duramadre y la aracnoides hasta llegar al LCR. [[K7 s. 1785]] [[K7 s. 1793–1794]] Indique el hallazgo esperado en cada uno de los dos objetivos. [[K7 s. 1785]]</div>
<h3>Posibles preguntas adicionales</h3><ul><li>¿Qué diferencia de atención puede reflejar la relación a nivel hospitalario en la cohorte de fractura de cadera? [[K7 s. 1788]]</li><li>¿Por qué se consideran niveles de terminación distintos para la punción lumbar y para el bloqueo caudal? [[K7 s. 1797–1798]]</li><li>¿A qué dos espacios puede extenderse un bloqueo próximo al agujero? [[K7 s. 1798]]</li></ul></section>
<section class="wrap blk ders-sec" id="kl22a-ozet"><h2>Resumen</h2><ul class="ozet">
<li>El bloqueo neuroaxial puede proporcionar anestesia quirúrgica o analgesia; en el anciano cardiópata, la elección exige sopesar los efectos circulatorios de ambas técnicas. [[K7 s. 1786–1788]]</li>
<li>Tras el ligamento amarillo, la pérdida de resistencia corresponde al espacio epidural, y tras la duramadre y la aracnoides, el flujo libre de LCR corresponde al espacio subaracnoideo. [[K7 s. 1785]]</li>
<li>Los niveles típicos de terminación son L1 para el cono y S2 para el saco en el adulto, y aproximadamente L3 y con frecuencia S3 en el niño. [[K7 s. 1797–1798]]</li>
<li>La arteria espinal anterior irriga los dos tercios anteriores del corte transversal, y la arteria de Adamkiewicz aporta la contribución principal a la circulación anterior de la médula inferior. [[K7 s. 1799]]</li></ul>
<div data-viz="tamam" data-modul="klinik" data-bolum="22a"></div>
<nav class="ders-gec"><a href="#/dersler/klinik/21b">← Anestesia fuera del quirófano (NORA): RM, endoscopia y unidades intervencionistas</a><a href="#/dersler/klinik/22b">Siguiente: Fisiología del bloqueo neuroaxial, indicaciones–contraindicaciones y guías de anticoagulantes →</a></nav></section>`
};
