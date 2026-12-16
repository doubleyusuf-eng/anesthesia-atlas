VERI.sorular = VERI.sorular || {};
VERI.sorular['ag01c-1'] = {
  no: 1, kok: 'Neuropatía por atrapamiento, punto gatillo y fibromialgia', kagit: 'Paper B · Dolor', kaynak: '[[K7 s. 2000–2004]]',
  onermeler: [
    {t:'El atrapamiento de un nervio puramente motor excluye la posibilidad de dolor.', d:false, n:'Las aferencias musculares y articulares pueden mediar un dolor mal definido incluso cuando se comprime un nervio considerado puramente motor. [[K7 s. 2001]]'},
    {t:'Los puntos gatillo glúteos pueden simular una radiculopatía S1.', d:true, n:'Los puntos gatillo del cuadrado lumbar y del glúteo medio causan lumbalgia; los puntos gatillo glúteos pueden simular una radiculopatía S1. [[K7 s. 2003]]'},
    {t:'En un punto gatillo latente desaparece el dolor a la palpación.', d:false, n:'Al pasar la fase aguda, el punto puede seguir doliendo a la palpación y reactivarse con un estrés posterior. [[K7 s. 2003]]'},
    {t:'La combinación de WPI 6 y SS 9 cumple la condición de puntuación indicada en el libro.', d:true, n:'Con un WPI de 3–6, la SS debe ser al menos 9. [[K7 s. 2003]]'},
    {t:'La naltrexona a dosis bajas figura en el libro entre los fármacos aprobados por la FDA para la fibromialgia.', d:false, n:'El libro presenta la naltrexona a dosis bajas entre los tratamientos en investigación. [[K7 s. 2004]]'}
  ]
};
VERI.sorular['ag01c-2'] = {
  no: 2, kok: 'Dolor irradiado a la región lumbar y a la pierna', kagit: 'Paper B · Dolor', kaynak: '[[K7 s. 2005–2013]]',
  onermeler: [
    {t:'La raíz L5 sale del saco dural a la altura del disco L4–L5.', d:true, n:'A este nivel la raíz está expuesta a compresión y abandona el canal más abajo, bajo el pedículo de L5. [[K7 s. 2005]]'},
    {t:'En la discografía, el dolor es concordante si la inyección reproduce el dolor habitual del paciente.', d:true, n:'La concordancia significa que el dolor sentido durante la inyección se parece al dolor habitual del paciente. [[K7 s. 2007]]'},
    {t:'Una hernia lateral L4–L5 afecta típicamente a la raíz S1.', d:false, n:'A este nivel, una hernia lateral puede comprimir la raíz L4. [[K7 s. 2012]]'},
    {t:'La aparición de dolor al elevar la pierna contraria sugiere compresión radicular.', d:true, n:'En la prueba cruzada, el dolor es un signo de compresión más fiable que el provocado al elevar la pierna afectada. [[K7 s. 2011]]'},
    {t:'En la claudicación neurógena, sentarse con la columna en flexión aumenta el dolor.', d:false, n:'El reposo, sobre todo sentado e inclinado hacia delante, puede aliviar el dolor de la estenosis. [[K7 s. 2013]]'}
  ]
};
VERI.sorular['ag01c-3'] = {
  no: 3, kok: 'Seguridad y diagnóstico diferencial en el dolor de columna', kagit: 'Paper B · Dolor', kaynak: '[[K7 s. 2014–2016]]',
  onermeler: [
    {t:'En las intervenciones cervicales, el esteroide en partículas es una opción segura.', d:false, n:'La inyección de esteroide en partículas en el cuello se asocia a resultados devastadores y debe evitarse. [[K7 s. 2014]]'},
    {t:'La raíz C8 sale bajo el pedículo de C7.', d:true, n:'El patrón por el que las raíces cervicales salen por encima de la vértebra del mismo nombre cambia a nivel de C8. [[K7 s. 2014]]'},
    {t:'La tuberculosis espinal puede cursar sin fiebre ni leucocitosis.', d:true, n:'El único síntoma manifiesto de una infección espinal puede ser una lumbalgia crónica. [[K7 s. 2015]]'},
    {t:'Si a una infección espinal aguda se suma debilidad de nueva aparición, se requiere cirugía urgente.', d:true, n:'El libro indica intervención quirúrgica urgente ante debilidad aguda y antibióticos sin demora ante signos de infección aguda. [[K7 s. 2015]]'},
    {t:'El tratamiento anti-TNF-α precoz puede reducir la progresión de la espondilitis anquilosante.', d:true, n:'El libro refiere este beneficio junto con un posible aumento del riesgo de infección y linfoma. [[K7 s. 2016]]'}
  ]
};

const AG01C_OKUMA = {
  "sinir": [
    'Empiece por delimitar la zona de entumecimiento: cuando se comprime un nervio sensitivo, el dolor y el entumecimiento suelen sentirse distalmente al paso estrecho, en el territorio de ese nervio. [[K7 s. 2001]]',
    'Observe qué músculos concretos pierden fuerza; en la compresión de un nervio motor, son los músculos que inerva el nervio afectado. [[K7 s. 2001]] Las aferencias musculares o articulares pueden contribuir a un dolor mal definido. [[K7 s. 2001]]',
    'Un nervio mixto también puede quedar atrapado en un paso anatómico; se valoran conjuntamente la distribución de los síntomas sensitivos y la fuerza de los músculos implicados. [[K7 s. 2000–2001]]'
  ],
  "tetik": [
    'Un traumatismo grave o microtraumatismos repetidos pueden intervenir al inicio; el dolor aparece cuando se estimula el punto gatillo activo que sigue a una lesión aguda. [[K7 s. 2003]]',
    'Al dolor que parte del punto activo se suma un espasmo muscular; la persistencia del espasmo contribuye a mantener el dolor. [[K7 s. 2003]]',
    'Cuando cede el síntoma agudo, el punto que genera el dolor puede quedar latente; aunque el paciente ya no note el mismo dolor, la zona sigue siendo dolorosa a la palpación. [[K7 s. 2003]]',
    'Un nuevo estrés puede reactivar el punto latente; por ello, la resolución del primer episodio no siempre significa que el punto gatillo haya desaparecido. [[K7 s. 2003]]'
  ],
  "puan": [
    'Con un WPI de 3–6, el umbral de la SS es 9; aunque se alcance, además se exige un nivel similar de síntomas durante al menos tres meses y la ausencia de otra explicación. [[K7 s. 2003]]',
    'Con un WPI de al menos 7, basta una SS de 5 puntos; de los tres criterios diagnósticos, esta combinación solo cumple el de puntuación. [[K7 s. 2003]]'
  ],
  "patrick": [
    'Con el paciente en decúbito supino, observe el movimiento de la cadera explorada y el contacto del talón con la pierna contraria. [[K7 s. 2004]]',
    'El talón de la pierna explorada se apoya sobre la rodilla contraria; esta posición permite abrir hacia fuera la rodilla flexionada. [[K7 s. 2004]]',
    'En esa posición, con el talón sobre la rodilla contraria, el explorador presiona hacia abajo la rodilla del mismo lado. [[K7 s. 2004]]',
    'Que aparezca dolor en la cadera o en la articulación sacroilíaca es un signo de Patrick positivo y ayuda a investigar el origen de la lumbalgia. [[K7 s. 2004]]'
  ],
  "bazivertebral": [
    'La imagen muestra de forma esquemática la vía de ablación transpedicular desde el pedículo L4 derecho hasta el cuerpo vertebral. [[K7 s. 2007–2008]]',
    'En el ejemplo de fluoroscopia anteroposterior del libro, el trocar avanza por el pedículo L4 derecho; el objetivo está dentro del cuerpo vertebral. [[K7 s. 2008]]',
    'La punta de la sonda curva cruza la línea media y alcanza el territorio del nervio basivertebral. [[K7 s. 2008]]',
    'En la imagen del caso, la punta de la sonda queda 1 cm por delante del punto medio de la cara posterior del cuerpo vertebral. [[K7 s. 2008]]'
  ],
  "bacak": [
    'Con el paciente en decúbito supino, se eleva la pierna explorada con la rodilla extendida; al aparecer el dolor se registra el ángulo de la pierna. [[K7 s. 2011]]',
    'La rodilla del lado afectado se mantiene en extensión completa; en la prueba se observa en el paciente el ángulo en que empieza el dolor. [[K7 s. 2011]]',
    'Con la pierna elevada, la dorsiflexión del tobillo aumenta la tracción sobre el plexo lumbosacro y suele intensificar el dolor. [[K7 s. 2011]]',
    'El dolor al elevar la pierna contraria sugiere compresión de la raíz nerviosa y es un signo más fiable que el dolor al elevar la pierna afectada. [[K7 s. 2011]]'
  ],
  "konum": [
    'La raíz L5, que sale del saco dural a la altura de L4–L5, desciende y se dirige lateralmente; una hernia L4–L5 central puede comprimir la raíz durante este trayecto. [[K7 s. 2005]] [[K7 s. 2012]]',
    'En una hernia L4–L5 lateral puede afectarse la raíz L4, que sale al mismo nivel; el nombre del espacio discal por sí solo no basta para identificar la raíz comprimida. [[K7 s. 2012]]'
  ],
  "stenoz": [
    'En la estenosis leve–moderada, los síntomas radiculares pueden responder al esteroide epidural; uno de los objetivos es que el paciente tolere la fisioterapia. [[K7 s. 2013]]',
    'En la estenosis moderada–grave puede valorarse la idoneidad para MILD; el remodelado percutáneo de la lámina y del ligamento amarillo busca reducir la compresión central. [[K7 s. 2013]]',
    'Si hay síntomas graves en varios niveles, puede ser necesaria la descompresión quirúrgica. [[K7 s. 2013]]'
  ],
  "enfeksiyon": [
    'En el dolor crónico, la ausencia de fiebre y leucocitosis no descarta, en particular, la tuberculosis espinal. [[K7 s. 2015]]',
    'La discitis aguda, la osteomielitis y el absceso epidural pueden presentarse con fiebre y elevación de los marcadores inflamatorios; el tratamiento antibiótico se inicia sin demora. [[K7 s. 2015]]',
    'Si a una infección aguda se suma debilidad aguda, además del tratamiento antibiótico se requiere intervención quirúrgica urgente. [[K7 s. 2015]]'
  ]
};
const AG01C_NAV = [
  ['tuzak','Neuropatías por atrapamiento'], ['kas','Punto gatillo'], ['fibro','Fibromialgia'], ['bel','Región lumbar y cadera'],
  ['disk','Disco y platillo vertebral'], ['kok','Compresión radicular'], ['stenoz','Estenosis y facetas'], ['diger','Otras causas'],
  ['p1','Part I'], ['p2','Part II'], ['ozet','Resumen']
];
const ag01cSekil = (id, baslik, aciklama) => `<div class="viz"><div class="viz-head"><h3>${baslik}</h3></div><div data-viz="ag01c_${id}">${AG01C_OKUMA[id].map(m => '<p>'+m+'</p>').join('')}</div><p class="viz-cap" aria-live="polite">${aciklama}</p></div>`;
SAYFALAR['dersler/agri/01c'] = {
  grup:'dersler', eyebrow:'Dolor · Capítulo 1 · Lección 01c',
  baslik:'Síndromes de atrapamiento, dolor miofascial, fibromialgia y lumbalgia',
  lede:'¿Qué estructura sugiere la distribución del dolor? ¿Qué hallazgo de la exploración cambia su primera decisión?',
  html: `
<nav class="wrap ders-nav" aria-label="En esta lección">${AG01C_NAV.map(([id,ad],i)=>`<button type="button" data-scroll="ag01c-${id}"><span>${String(i+1).padStart(2,'0')}</span>${ad}</button>`).join('')}</nav>
<section class="wrap blk ders-sec" id="ag01c-tuzak"><h2>Neuropatía por atrapamiento: buscar el dolor en el territorio del nervio</h2>
<p class="intro">Un nervio sensitivo, motor o mixto que atraviesa un paso anatómico estrecho puede quedar comprimido. [[K7 s. 2000]] La distribución del dolor y los músculos que pierden fuerza ayudan a localizar el punto de compresión. [[K7 s. 2001]]</p>
${ag01cSekil('sinir','¿Qué fibras afecta la compresión?','Compare la zona sensitiva, la fuerza muscular y la localización del dolor respecto al punto de compresión. [[K7 s. 2001]]')}
<p>La predisposición genética junto con traumatismos repetidos, grandes o pequeños, puede intervenir. [[K7 s. 2000]] La inflamación de la vaina tendinosa vecina es una causa frecuente de compresión. [[K7 s. 2000]] Cuando se afecta un nervio sensitivo, el paciente suele describir dolor y entumecimiento distalmente al atrapamiento, en el territorio del nervio. [[K7 s. 2001]] Con menos frecuencia, el dolor se irradia en sentido proximal. [[K7 s. 2001]]</p>
<p>Disminuye la fuerza de los músculos que inerva el nervio motor. [[K7 s. 2001]] Incluso cuando se comprime un nervio considerado puramente motor, las aferencias musculares y articulares pueden mediar un dolor mal localizado. [[K7 s. 2001]] El atrapamiento del nervio ciático puede causar síntomas parecidos a los de una hernia discal. [[K7 s. 2001]]</p>
<h3>¿Qué paso estrecho, qué distribución del dolor?</h3>
<div class="ag01c-kartlar">
<div><h4>Cabeza, cuello y hombro</h4><ul>
<li><b>Síndrome de Eagle.</b> La apófisis estiloides o el ligamento estilohioideo pueden afectar a los nervios craneales VII, IX y X; el dolor se siente en el mismo lado, en la amígdala, la base de la lengua, la articulación temporomandibular y el oído. [[K7 s. 2002]]</li>
<li><b>Plexo braquial.</b> La compresión a nivel del músculo escaleno anterior o de una costilla cervical causa dolor en el lado cubital del brazo y del antebrazo (síndrome del escaleno anterior). [[K7 s. 2002]]</li>
<li><b>Nervio supraescapular.</b> Cuando se comprime en la escotadura supraescapular, el dolor se distribuye por la cara posterior y externa del hombro. [[K7 s. 2002]]</li></ul></div>
<div><h4>Antebrazo y mano</h4><ul>
<li><b>Nervio mediano.</b> A nivel del pronador redondo duelen la parte proximal del antebrazo y la cara palmar de los tres primeros dedos (síndrome del pronador); en el túnel carpiano, el dolor está en la cara palmar de los tres primeros dedos (síndrome del túnel carpiano). [[K7 s. 2002]]</li>
<li><b>Nervio cubital.</b> La compresión en la fosa cubital del codo (síndrome del túnel cubital) y en el canal de Guyon de la muñeca puede causar dolor en los dedos cuarto y quinto. [[K7 s. 2002]]</li></ul></div>
<div><h4>Pelvis y muslo</h4><ul>
<li><b>Nervio cutáneo femoral lateral.</b> La compresión bajo el ligamento inguinal, a la altura de la espina ilíaca anterior, causa dolor en la cara anteroexterna del muslo (meralgia parestésica). [[K7 s. 2002]]</li>
<li><b>Nervio obturador.</b> El dolor del atrapamiento en el canal obturador se localiza en la parte superointerna del muslo. [[K7 s. 2002]]</li>
<li><b>Nervio safeno.</b> La compresión en el túnel subsartorial (canal de los aductores) se siente en la cara interna de la pantorrilla. [[K7 s. 2002]]</li>
<li><b>Nervio ciático.</b> A nivel de la escotadura ciática, el dolor puede irradiarse a la región glútea y a la pierna (síndrome del piriforme). [[K7 s. 2002]]</li></ul></div>
<div><h4>Pierna y pie</h4><ul>
<li><b>Nervio peroneo común.</b> La compresión en el cuello del peroné causa dolor en la parte inferoexterna de la pierna y en el pie. [[K7 s. 2002]]</li>
<li><b>Nervio peroneo profundo.</b> La compresión en el túnel tarsiano anterior se siente en el dedo gordo o en el pie. [[K7 s. 2002]]</li>
<li><b>Nervio peroneo superficial.</b> La compresión a nivel de la fascia profunda sobre el tobillo causa dolor en la cara anterior del tobillo y en el dorso del pie. [[K7 s. 2002]]</li>
<li><b>Nervio tibial posterior.</b> En la compresión del túnel tarsiano posterior duele la planta del pie (síndrome del túnel tarsiano). [[K7 s. 2002]]</li>
<li><b>Nervio interdigital.</b> La compresión a nivel del ligamento tarsiano transverso profundo se siente entre los dedos y en el pie (neuroma de Morton). [[K7 s. 2002]]</li></ul></div></div>
<p>La electromiografía y los estudios de conducción nerviosa suelen confirmar el diagnóstico. [[K7 s. 2001]] El bloqueo nervioso con anestésico local, añadiendo corticoide si procede, puede contribuir al diagnóstico y dar analgesia transitoria. [[K7 s. 2001]] El tratamiento suele comenzar con analgésicos orales e inmovilización temporal; con el tiempo puede ser necesaria la descompresión quirúrgica. [[K7 s. 2001]] Si se desarrolla un síndrome de dolor regional complejo, el bloqueo simpático puede ser beneficioso. [[K7 s. 2001]]</p></section>

<section class="wrap blk ders-sec" id="ag01c-kas"><h2>Dolor miofascial: reproducir el dolor conocido</h2>
<p class="intro">Si al presionar una zona pequeña y claramente dolorosa de un músculo o de su tejido conjuntivo reaparece el dolor del paciente, se sospecha un punto gatillo miofascial. [[K7 s. 2002–2003]] La irradiación sigue un patrón reproducible, pero no respeta los límites de los dermatomas. [[K7 s. 2002]]</p>
${ag01cSekil('tetik','De la lesión al punto gatillo latente','Siga el comportamiento del punto gatillo entre la lesión aguda, el espasmo y el nuevo estrés. [[K7 s. 2003]]')}
<p>Los principales síntomas de este cuadro frecuente son dolor muscular sordo, espasmo, rigidez y debilidad. [[K7 s. 2002]] Pueden afectarse varios músculos; a la palpación puede notarse sobre el punto gatillo una banda tensa, como una cuerda. [[K7 s. 2002]] A veces hay signos autonómicos en la zona, como vasoconstricción o piloerección. [[K7 s. 2002]]</p>
<p>Una lesión importante o microtraumatismos repetidos pueden ser importantes al inicio, pero el mecanismo no está del todo aclarado. [[K7 s. 2003]] La estimulación del punto activado tras una lesión aguda produce dolor y el espasmo posterior lo mantiene. [[K7 s. 2003]] Al ceder el episodio, el punto puede seguir doloroso, no genera dolor espontáneo y puede reactivarse con un estrés posterior. [[K7 s. 2003]]</p>
<ul><li><b>¿Dónde buscarlo?</b> El elevador de la escápula, el masetero, el cuadrado lumbar y el glúteo medio son localizaciones frecuentes. [[K7 s. 2003]] En la lumbalgia deben considerarse siempre los dos últimos; un punto gatillo glúteo puede simular una radiculopatía S1. [[K7 s. 2003]]</li>
<li><b>Objetivo en el punto activo.</b> Aunque el síndrome puede resolverse sin secuelas, muchos pacientes conservan puntos latentes. [[K7 s. 2003]] En la fase activa el objetivo es recuperar la longitud y la elasticidad del músculo; la inyección de 1–3 mL de anestésico local en el punto gatillo puede dar analgesia. [[K7 s. 2003]]</li>
<li><b>Rango de movimiento.</b> El enfriamiento superficial con un espray de cloruro de etilo o de fluorocarbono (fluorometano) puede inducir una relajación refleja y facilitar el estiramiento, el masaje y el tratamiento con ultrasonidos. [[K7 s. 2003]] La fisioterapia busca recuperar y mantener el rango normal de movimiento; la biorretroalimentación también puede ayudar. [[K7 s. 2003]]</li></ul></section>

<section class="wrap blk ders-sec" id="ag01c-fibro"><h2>Fibromialgia: dos puntuaciones, tres condiciones</h2>
<p class="intro">En los criterios del Colegio Americano de Reumatología que recoge el libro se valoran conjuntamente la extensión del dolor, la gravedad de los síntomas, la duración y la existencia de otra explicación. [[K7 s. 2003]]</p>
${ag01cSekil('puan','¿Basta la misma puntuación SS en los dos rangos de WPI?','Al cambiar el rango de WPI, también cambia el umbral de gravedad de los síntomas que debe alcanzarse. [[K7 s. 2003]]')}
<ol><li><b>Condición de puntuación.</b> Si el índice de dolor generalizado (WPI) es de al menos 7, la puntuación de gravedad de los síntomas (SS) debe ser de al menos 5. [[K7 s. 2003]] Si el WPI está entre 3 y 6, la SS necesaria es de al menos 9. [[K7 s. 2003]]</li>
<li><b>Duración.</b> Los síntomas deben persistir a un nivel similar durante al menos 3 meses. [[K7 s. 2003]]</li>
<li><b>Explicación alternativa.</b> No debe haber otra enfermedad que explique el dolor; las tres condiciones juntas sugieren el diagnóstico de fibromialgia. [[K7 s. 2003]]</li></ol>
<p>El tratamiento puede incluir ejercicios de acondicionamiento cardiovascular y de fuerza, higiene del sueño, terapia cognitivo-conductual, tai chi y educación del paciente. [[K7 s. 2004]] El libro enumera como fármacos con aprobación de la FDA para la fibromialgia en EE. UU. la pregabalina, la duloxetina y el milnaciprán. [[K7 s. 2004]] La naltrexona a dosis bajas se encontraba en investigación en el momento de la publicación del libro. [[K7 s. 2004]]</p></section>

<section class="wrap blk ders-sec" id="ag01c-bel"><h2>Diferenciar el dolor lumbar, sacroilíaco y de cadera</h2>
<p class="intro">La lumbalgia es frecuente y una causa importante de pérdida funcional; se asocia sobre todo a la distensión lumbosacra, la enfermedad degenerativa discal y los síndromes miofasciales. [[K7 s. 2004]] La enfermedad de la cadera también puede simular un dolor de origen lumbar. [[K7 s. 2004]]</p>
${ag01cSekil('patrick','Prueba de Patrick: talón, rodilla y localización del dolor','La aparición de dolor en la cadera o en la articulación sacroilíaca durante la exploración sugiere que la lumbalgia se origina en esas estructuras. [[K7 s. 2004]]')}
<p>Con el paciente en decúbito supino, el talón del lado explorado se coloca sobre la rodilla contraria y se presiona hacia abajo la rodilla flexionada. [[K7 s. 2004]] Si entonces aparece dolor en la cadera o en la articulación sacroilíaca, el signo de Patrick es positivo. [[K7 s. 2004]] El nombre FABERE describe, por orden, flexión, abducción, rotación externa y extensión. [[K7 s. 2004]]</p>
<p>Con o sin dolor en la pierna, también se valoran causas congénitas, traumáticas, degenerativas, inflamatorias, infecciosas, metabólicas, psicológicas y neoplásicas. [[K7 s. 2004]] Las enfermedades de estructuras retroperitoneales como el páncreas, el riñón, el uréter y la aorta pueden causar dolor referido a la región lumbar. [[K7 s. 2004]] En la pelvis, el útero y los anexos, la próstata o el colon rectosigmoide pueden ser el origen del dolor. [[K7 s. 2004]]</p>
<h3>¿Qué estructuras pueden transmitir dolor?</h3>
<p>Por delante, los cuerpos vertebrales cilíndricos se unen mediante los discos y se refuerzan con los ligamentos longitudinales anterior y posterior. [[K7 s. 2004]] Por detrás, el arco óseo que parte de cada cuerpo presenta dos pedículos, dos apófisis transversas, dos láminas y una apófisis espinosa. [[K7 s. 2004]] En las apófisis transversas y espinosas se insertan los músculos que mueven y protegen la columna; las vértebras vecinas se unen por detrás mediante dos articulaciones facetarias deslizantes. [[K7 s. 2004]] <a href="#/dersler/anatomi/03a">Vértebras cervicales, torácicas y lumbares</a></p>
<p>La rama sinuvertebral sale antes de que el nervio espinal se divida en ramas anterior y posterior, y regresa al agujero intervertebral. [[K7 s. 2005]] Lleva fibras sensitivas al ligamento longitudinal posterior, a la parte posterior del anillo fibroso, al periostio, a la duramadre y a los vasos epidurales. [[K7 s. 2005]] La rama posterior primaria inerva las estructuras paraespinales; cada articulación facetaria recibe fibras de las ramas mediales de las ramas posteriores de los niveles inmediatamente superior e inferior. [[K7 s. 2005]]</p>
<h3>¿Distensión o dolor articular?</h3>
<ul><li><b>Esguince agudo y distensión repetida.</b> Alrededor del 80–90% de los casos de lumbalgia se deben a un esguince o a una distensión relacionados con levantar peso, una caída o un movimiento súbito e inusual de la columna. [[K7 s. 2005]] El libro emplea el término <i>esguince</i> para una lesión aguda evidente y <i>distensión</i> para el dolor más crónico por pequeñas lesiones repetidas. [[K7 s. 2005]]</li>
<li><b>Músculo y ligamento.</b> La lesión del músculo o del ligamento paravertebral causa espasmo reflejo; puede acompañarse de un punto gatillo. [[K7 s. 2005]] El dolor sordo y continuo a veces se irradia a la región glútea o a las caderas. [[K7 s. 2005]] El esguince agudo suele resolverse espontáneamente en 1–2 semanas; el reposo y los analgésicos orales constituyen el tratamiento sintomático. [[K7 s. 2005]]</li>
<li><b>Articulación sacroilíaca.</b> Esta articulación, una de las mayores del cuerpo, transmite la carga del tronco a las extremidades inferiores y es vulnerable a lesiones por rotación. [[K7 s. 2005]] Un traumatismo agudo o crónico puede causar subluxación; el dolor se extiende desde el ilion posterior a la cadera, a la cara posterior del muslo y a la rodilla. [[K7 s. 2005]]</li>
<li><b>Comprobar el origen sacroilíaco.</b> Sugieren el diagnóstico el dolor a la palpación, sobre todo medial a la espina ilíaca posterosuperior, y el dolor con la compresión articular. [[K7 s. 2005]] Que el dolor desaparezca tras inyectar 3 mL de anestésico local en la articulación es diagnóstico y también puede ser terapéutico. [[K7 s. 2005–2006]] Puede considerarse un esteroide intraarticular. [[K7 s. 2006]]</li>
<li><b>Prolongar la analgesia.</b> Si hubo buena respuesta inicial a la inyección articular o a la inyección diagnóstica de los nervios correspondientes, puede considerarse la ablación por radiofrecuencia de la rama dorsal de L5 y de las ramas laterales de S1, S2 y S3. [[K7 s. 2006]]</li></ul>
<h3>Región glútea y cóccix</h3>
<p>Un traumatismo del cóccix o de los ligamentos circundantes puede causar coccigodinia. [[K7 s. 2006]] La fisioterapia, los bloqueos de los nervios coccígeos a los lados del cóccix, la ablación o la neuromodulación pueden aliviar el dolor. [[K7 s. 2006]] En el síndrome del piriforme, el dolor glúteo puede acompañarse de entumecimiento y hormigueo en la distribución ciática; no es imprescindible que exista un verdadero atrapamiento nervioso. [[K7 s. 2006]]</p>
<p>La inyección de anestésico local en el cuerpo del músculo piriforme o en los puntos gatillo de su origen e inserción puede ser beneficiosa. [[K7 s. 2006]] El dolor glúteo puede causar una pérdida funcional marcada; la estenosis espinal y la enfermedad discal también pueden producir dolor en esta región. [[K7 s. 2006]]</p></section>
<section class="wrap blk ders-sec" id="ag01c-disk"><h2>¿Disco o platillo vertebral?</h2>
<p class="intro">En el dolor lumbar axial persistente, el aumento de las molestias al permanecer mucho tiempo sentado, de pie o en la misma posición puede sugerir un componente de origen discal. [[K7 s. 2006–2007]] Si hay degeneración del platillo vertebral, también se valora un dolor vertebrogénico. [[K7 s. 2007]]</p>
${ag01cSekil('bazivertebral','Vía transpedicular en el dolor vertebrogénico','Siga el trayecto desde el pedículo derecho de L4 hasta el territorio del nervio basivertebral en el cuerpo vertebral. [[K7 s. 2008]]')}
<h3>¿Cómo cambia el disco que soporta la carga?</h3>
<p>Los discos soportan al menos un tercio de la carga que recibe la columna. [[K7 s. 2006]] El núcleo pulposo, de consistencia gelatinosa en la juventud, se degenera y se fibrosa con la edad y los traumatismos. [[K7 s. 2006]] El anillo fibroso que lo rodea es más delgado por detrás; sus límites superior e inferior los forman los platillos cartilaginosos. [[K7 s. 2006]]</p>
<ul><li><b>Desplazamiento hacia atrás.</b> La protrusión o extrusión posterior del núcleo es uno de los dos mecanismos principales del dolor discogénico. [[K7 s. 2006]]</li>
<li><b>Pérdida de altura.</b> A medida que el disco colapsa, pueden formarse salientes óseos reactivos (osteofitos) en los bordes de los cuerpos vertebrales vecinos que miran al disco. [[K7 s. 2006]]</li></ul>
<p>El amplio rango de movimiento de la región lumbar y el hecho de que el ligamento longitudinal posterior sea más fino en el tramo L2–L5 explican que la degeneración sea frecuente aquí. [[K7 s. 2006]] El sobrepeso y el tabaco también pueden influir. [[K7 s. 2006]] Sin embargo, la contribución del disco a la lumbalgia crónica no está clara en todos los pacientes. [[K7 s. 2006–2007]]</p>
<h3>Presión en la discografía y naturaleza del dolor</h3>
<ol><li><b>Inicio.</b> A veces se busca una pista objetiva de si un disco concreto es la fuente del dolor; con una aguja colocada dentro del disco puede medirse la presión de apertura. [[K7 s. 2007]]</li>
<li><b>Contraste.</b> La inyección de radiocontraste suele elevar la presión intradiscal; puede provocar el dolor del paciente y mostrar en la imagen el desgarro dentro del disco. [[K7 s. 2007]]</li>
<li><b>Interpretación.</b> El dolor provocado es concordante si se parece al dolor habitual del paciente y discordante si no se parece. [[K7 s. 2007]] Si la presión al final de la inyección apenas supera el valor de apertura, existe la posibilidad de una fisura que se extiende al espacio epidural. [[K7 s. 2007]]</li></ol>
<p>En el dolor discogénico hay opciones como el tratamiento conservador, el esteroide intradiscal, el calentamiento del anillo posterior con radiofrecuencia, la extracción quirúrgica de los fragmentos herniados o la fusión con injerto óseo o implante. [[K7 s. 2007]] El éxito es variable; tanto la evaluación como el tratamiento son controvertidos y están en investigación. [[K7 s. 2007]]</p>
<div class="note plain"><b>Ficha de caso a partir de la imagen.</b> En el ejemplo del libro de ablación de dos niveles, la diana considerada para el dolor axial y los cambios degenerativos del platillo es el nervio basivertebral intraóseo. [[K7 s. 2007–2009]] La radiofrecuencia transpedicular cuenta con respaldo de estudios clínicos y puede eliminar la necesidad de discografía diagnóstica. [[K7 s. 2007]]</div>
<ul><li><b>Fluoroscopia anteroposterior.</b> El trocar avanza por el pedículo L4 derecho; la sonda curva cruza la línea media y termina 1 cm por delante del punto medio de la cara posterior del cuerpo vertebral. [[K7 s. 2008]]</li>
<li><b>RM sagital T2.</b> Tras el procedimiento se ven lesiones esféricas de 1 cm en L3 y L4; los cambios de Modic están en el platillo inferior de L3 y el superior de L4. [[K7 s. 2009]]</li>
<li><b>Secuencia STIR.</b> Suprime la señal de la grasa y hace más evidente la señal del tejido neoplásico e inflamatorio. [[K7 s. 2010]] La inflamación de los platillos correspondientes de L3 y L4 indica en este ejemplo degeneración activa. [[K7 s. 2010]]</li></ul></section>

<section class="wrap blk ders-sec" id="ag01c-kok"><h2>Hernia discal: encontrar la raíz y fijar la prioridad</h2>
<p class="intro">Cuando se debilitan el anillo fibroso y el ligamento longitudinal posterior, el núcleo pulposo puede herniarse hacia atrás, hacia el canal espinal. [[K7 s. 2010]] El 90% de las hernias se sitúan en L4–L5 o L5–S1. [[K7 s. 2010–2011]]</p>
${ag01cSekil('bacak','¿Qué hallazgo se registra en la elevación de la pierna recta?','Con el paciente en decúbito supino y la rodilla en extensión completa, se registra el ángulo en que empieza el dolor. [[K7 s. 2011]]')}
<p>Los síntomas suelen aparecer tras una lesión por flexión o tras levantar una carga pesada; el disco puede presentar abombamiento, protrusión o extrusión. [[K7 s. 2011]] La hernia suele ser posterolateral y la compresión de la raíz vecina causa dolor radicular a lo largo del dermatoma correspondiente. [[K7 s. 2011]] Se denomina ciática al dolor que se irradia a lo largo del nervio ciático por compresión de una raíz lumbar baja. [[K7 s. 2011]]</p>
<p>Cuando el material discal supera el anillo y el ligamento longitudinal posterior, pueden quedar fragmentos libres atrapados en el canal o en el agujero intervertebral. [[K7 s. 2011]] Un gran abombamiento posterior o grandes fragmentos extruidos, con menor frecuencia, comprimen la cola de caballo dentro del saco dural. [[K7 s. 2011]] El dolor en ambos lados y la retención urinaria, y más raramente la incontinencia fecal, sugieren esta posibilidad. [[K7 s. 2011]]</p>
<p>El dolor aumenta al inclinarse, levantar peso o permanecer sentado mucho tiempo y con maniobras que elevan la presión intraabdominal, como toser, estornudar o pujar; acostarse suele aliviarlo. [[K7 s. 2011]] El abombamiento hacia el ligamento longitudinal posterior también puede causar dolor irradiado de la región lumbar a la cadera o a la región glútea. [[K7 s. 2011]] El entumecimiento o la debilidad sugieren afectación radicular. [[K7 s. 2011]]</p>
<p>En la prueba, la dorsiflexión del tobillo al elevar la pierna afectada aumenta la tracción sobre el plexo lumbosacro y suele agravar el dolor. [[K7 s. 2011]] La aparición de dolor al elevar la pierna contraria es un hallazgo más fiable de compresión radicular. [[K7 s. 2011]]</p>
<h3>Correlacionar la distribución del dolor con la fuerza muscular y el reflejo</h3>
<div class="ag01c-kartlar"><div><h4>Disco L3–L4 · raíz L4</h4><p>El dolor se extiende desde la cara anteroexterna del muslo hasta la cara anterointerna de la pierna y el tobillo. [[K7 s. 2011]] El cuádriceps se debilita y el reflejo rotuliano se afecta. [[K7 s. 2011]]</p></div>
<div><h4>Disco L4–L5 · raíz L5</h4><p>El dolor se irradia a la parte lateral del muslo, la cara anterolateral de la pierna y la parte medial del dorso del pie, sobre todo entre los dos primeros dedos. [[K7 s. 2011]] Se debilita la dorsiflexión del pie; no hay reflejo afectado. [[K7 s. 2011]]</p></div>
<div><h4>Disco L5–S1 · raíz S1</h4><p>Pueden doler la región glútea, la cara posterior del muslo, la cara posterolateral de la pierna, la parte externa del dorso del pie y la planta; se afecta sobre todo el espacio entre los dedos cuarto y quinto. [[K7 s. 2011]] Se debilita la flexión plantar y se afecta el reflejo aquíleo. [[K7 s. 2011]]</p></div></div>
${ag01cSekil('konum','Cambie la posición de la hernia en el disco L4–L5','Las hernias central y lateral del mismo disco pueden comprimir raíces distintas. [[K7 s. 2012]]')}
<p>La raíz nerviosa lumbar desciende lateralmente 1–2 cm desde que sale del saco dural hasta alcanzar su agujero intervertebral. [[K7 s. 2005]] Por ejemplo, la raíz L5 sale del saco a la altura del disco L4–L5 y aquí es más vulnerable a la compresión; sale del canal bajo el pedículo de L5, frente al disco L5–S1. [[K7 s. 2005]] La hernia central suele afectar a la raíz inferior, y la lateral, a la raíz del mismo nivel que el disco. [[K7 s. 2012]]</p>
<h3>¿Quién necesita pruebas de imagen?</h3>
<p>Según la recomendación de la Sociedad Americana del Dolor que recoge el libro, en la lumbalgia inespecífica no se solicitan pruebas de imagen rutinarias ni otras pruebas diagnósticas. [[K7 s. 2012]] Con el aumento del uso de la RM, las cirugías lumbares se han multiplicado varias veces, pero los resultados de los pacientes no han mejorado. [[K7 s. 2012]] Hasta el 30–40% de las personas sin síntomas pueden presentar una anomalía estructural en la TC o la RM. [[K7 s. 2012]]</p>
<p>Que el paciente conozca estos hallazgos puede influir en su percepción de su salud y de su capacidad funcional. [[K7 s. 2012]] Si hay un déficit neurológico grave o progresivo o se sospecha una enfermedad subyacente grave, son necesarias las pruebas de imagen y otras exploraciones. [[K7 s. 2012]] La prueba más sensible para valorar una compresión nerviosa sutil es la mielografía por TC; si el patrón de dolor y los hallazgos clínicos no concuerdan, puede considerarse la discografía. [[K7 s. 2012]]</p>
<h3>Evolución y tratamiento</h3>
<ol><li><b>Objetivo.</b> La evolución de la hernia discal suele ser buena; el dolor normalmente dura menos de 2 meses. [[K7 s. 2012]] En más del 75% de quienes reciben tratamiento no quirúrgico, incluidos los que tienen radiculopatía, el dolor desaparece por completo o casi por completo. [[K7 s. 2012]] El objetivo es reducir el dolor y lograr el mejor nivel funcional posible y, si trabaja, la reincorporación laboral. [[K7 s. 2012]]</li>
<li><b>Dolor agudo.</b> La modificación de la actividad, los antiinflamatorios no esteroideos (AINE) y el paracetamol son las opciones iniciales. [[K7 s. 2012]] En el dolor intenso puede considerarse un tratamiento breve con opioides. [[K7 s. 2012]] <a href="#/dersler/farmakoloji/10c">AINE y paracetamol</a> · <a href="#/dersler/farmakoloji/10a">Farmacología de los opioides</a></li>
<li><b>Rehabilitación.</b> Cuando ceden los síntomas agudos, el fisioterapeuta puede enseñar ejercicios lumbares. [[K7 s. 2012]] Debe abandonarse el tabaco; la nicotina puede deteriorar aún más la irrigación del disco, que ya es relativamente avascular. [[K7 s. 2012]]</li>
<li><b>Descompresión.</b> La extracción percutánea de una pequeña cantidad de material del núcleo puede reducir la compresión radicular. [[K7 s. 2012]] Si hay debilidad aguda acorde con el nivel de la hernia, debe considerarse el tratamiento quirúrgico. [[K7 s. 2012]]</li>
<li><b>Síntomas de más de tres meses de duración.</b> El dolor puede considerarse crónico y puede requerir un abordaje multidisciplinar. [[K7 s. 2012–2013]] La fisioterapia es una parte importante de la rehabilitación; los AINE y los antidepresivos pueden ser útiles y pueden valorarse intervenciones percutáneas. [[K7 s. 2013]] No se recomiendan los soportes lumbares, porque pueden debilitar los músculos paraespinales. [[K7 s. 2013]]</li></ol></section>

<section class="wrap blk ders-sec" id="ag01c-stenoz"><h2>Estenosis, facetas y dolor cervical</h2>
<p class="intro">El dolor que empieza al estar de pie o caminar mucho tiempo y se alivia al sentarse inclinado hacia delante sugiere claudicación neurógena. [[K7 s. 2013]] En el dolor facetario, en cambio, la hiperextensión y la rotación lateral de la columna intensifican el dolor. [[K7 s. 2013–2014]]</p>
<p>Con la edad, la degeneración del núcleo reduce la altura del disco y se forman osteofitos en los platillos de las vértebras vecinas (espondilosis). [[K7 s. 2013]] Cuando se suman la hipertrofia facetaria y la hipertrofia y calcificación del ligamento amarillo, el canal y los agujeros intervertebrales se estrechan progresivamente. [[K7 s. 2013]] La compresión radicular puede simular una hernia discal; osteofitos extensos pueden comprimir más de una raíz y causar dolor en ambos lados. [[K7 s. 2013]]</p>
<p>El dolor que va de la región lumbar a la cadera, el muslo y la pierna aumenta con el esfuerzo y disminuye con el reposo. [[K7 s. 2013]] El alivio al sentarse, sobre todo con la columna inclinada hacia delante, es el signo del «carrito de la compra»; este dolor también se llama seudoclaudicación. [[K7 s. 2013]] La sospecha clínica se confirma con RM, TC o mielografía; la electromiografía y los estudios de conducción nerviosa pueden ayudar a valorar el grado de afectación neurológica. [[K7 s. 2013]]</p>
<ul><li><b>Estenosis leve–moderada, síntomas radiculares.</b> La inyección epidural de un corticoide por vía transforaminal, interlaminar o caudal puede ser beneficiosa y hacer más tolerable la fisioterapia. [[K7 s. 2013]]</li>
<li><b>Estenosis moderada–grave.</b> En la descompresión lumbar mínimamente invasiva (MILD), la lámina y el ligamento amarillo se remodelan por vía percutánea para reducir la compresión sobre el canal central. [[K7 s. 2013]]</li>
<li><b>Síntomas graves en varios niveles.</b> Puede ser necesaria la descompresión quirúrgica. [[K7 s. 2013]]</li></ul>
${ag01cSekil('stenoz','¿Qué estructuras estrechan el canal espinal?','En el corte axial, siga el límite del canal mientras las facetas y el ligamento amarillo se engrosan. [[K7 s. 2013]]')}
<h3>Articulación facetaria y rama medial</h3>
<p>El dolor degenerativo de la articulación cigapofisaria puede sentirse cerca de la línea media, irradiarse a la región glútea, al muslo y a la rodilla, y acompañarse de espasmo muscular. [[K7 s. 2013]] El alivio tras inyectar anestésico local en la articulación afectada o tras bloquear la rama medial de la rama posterior que la inerva puede confirmar el diagnóstico. [[K7 s. 2014]]</p>
<p>Estudios a largo plazo sugieren que los bloqueos de la rama medial pueden ser más eficaces que la inyección intraarticular. [[K7 s. 2014]] La rizotomía de la rama medial puede dar analgesia prolongada. [[K7 s. 2014]]</p>
<h3>Raíces cervicales y seguridad de las intervenciones</h3>
<p>La enfermedad discal, la estenosis y la degeneración facetaria producen dolor con más frecuencia en la región lumbar y en las extremidades inferiores, pero los mismos procesos pueden darse también en el cuello. [[K7 s. 2014]] Hasta C7, las raíces cervicales salen por encima de la vértebra del mismo nombre; la raíz cervical adicional C8 pasa bajo el pedículo de C7. [[K7 s. 2014]] A partir de ahí, la denominación vuelve al orden torácico y lumbar. [[K7 s. 2014]]</p>
<p>Un bloqueo selectivo puede confirmar la afectación de la raíz identificada en la exploración como posible origen del dolor. [[K7 s. 2014]] En las intervenciones cervicales percutáneas, el anestésico local o el esteroide pueden inyectarse accidentalmente en un vaso. [[K7 s. 2014]] <strong>La inyección de esteroide en partículas en el cuello se asocia a resultados devastadores y debe evitarse.</strong> [[K7 s. 2014]]</p>
<p>En el dolor cervical predominantemente axial que se extiende a la cabeza o a los hombros, los bloqueos de la rama medial cervical pueden aclarar el diagnóstico. [[K7 s. 2014]] La ablación por radiofrecuencia de las ramas mediales que inervan las articulaciones facetarias puede dar analgesia prolongada. [[K7 s. 2014]]</p></section>
<section class="wrap blk ders-sec" id="ag01c-diger"><h2>Causas congénitas, neoplásicas, infecciosas y reumatológicas</h2>
<p class="intro">La ausencia de fiebre en el dolor crónico no descarta una infección espinal; en cambio, si a los signos de infección aguda se suma debilidad, cambia la prioridad quirúrgica. [[K7 s. 2015]]</p>
${ag01cSekil('enfeksiyon','¿Qué hallazgo cambia el abordaje en una infección espinal?','En la infección aguda, tras iniciar el antibiótico, observe cómo influye la debilidad en la decisión quirúrgica. [[K7 s. 2015]]')}
<h3>Anomalías congénitas</h3>
<p>Una anomalía silente durante años altera la mecánica de la columna y predispone al dolor y, a veces, a una deformidad progresiva. [[K7 s. 2014]] El diagnóstico se establece con imagen radiográfica; si hay síntomas progresivos e inestabilidad de la columna, puede ser necesaria la fusión. [[K7 s. 2015]] <a href="#/dersler/anatomi/03b">Sacro, anomalías vertebrales y ligamentos intervertebrales</a></p>
<ul><li><b>Sacralización y lumbarización.</b> En la sacralización, el cuerpo de L5 está fusionado con el sacro; en la lumbarización, S1 funciona como una sexta vértebra lumbar. [[K7 s. 2014]]</li>
<li><b>Espondilólisis.</b> Se rompe la continuidad de la porción interarticular. [[K7 s. 2014]]</li>
<li><b>Espondilolistesis.</b> Por una interrupción de los elementos posteriores, generalmente en la porción interarticular, un cuerpo vertebral se desplaza hacia delante respecto al inferior. [[K7 s. 2014–2015]]</li>
<li><b>Espondiloptosis.</b> Como resultado de una subluxación, uno de los cuerpos vertebrales queda por delante del otro. [[K7 s. 2015]]</li></ul>
<h3>Tumor e infección</h3>
<p>Muchos tumores, benignos o malignos, pueden causar lumbalgia. [[K7 s. 2015]] Cuando la imagen establece el diagnóstico de un tumor, el tratamiento corresponde a neurocirugía, oncología radioterápica y/u oncología médica, no al especialista en dolor. [[K7 s. 2015]]</p>
<p>Bacterias piógenas o el agente de la tuberculosis pueden afectar a la columna; la infección suele comenzar como discitis y progresar a osteomielitis. [[K7 s. 2015]] En la tuberculosis espinal puede haber dolor crónico sin fiebre ni leucocitosis. [[K7 s. 2015]] En la discitis aguda, la osteomielitis o el absceso epidural, el dolor agudo puede acompañarse de fiebre, leucocitosis, velocidad de sedimentación globular elevada y proteína C reactiva elevada. [[K7 s. 2015]]</p>
<p>En este cuadro agudo, el tratamiento antibiótico se inicia de inmediato. [[K7 s. 2015]] Si además hay debilidad aguda, se requiere intervención quirúrgica urgente. [[K7 s. 2015]]</p>
<h3>De la rigidez matutina a la limitación progresiva del movimiento</h3>
<p>La espondilitis anquilosante tiene carácter familiar y se asocia al antígeno HLA-B27. [[K7 s. 2015]] El inicio típico es una lumbalgia insidiosa en un varón joven con rigidez a primera hora de la mañana; al principio puede aliviarse con el movimiento. [[K7 s. 2015]] En el curso de meses o años el dolor se intensifica y el movimiento de la columna se limita progresivamente. [[K7 s. 2015]]</p>
<p>El diagnóstico precoz puede ser difícil, pero la radiografía suele mostrar sacroilitis. [[K7 s. 2015]] En fases avanzadas la columna adquiere aspecto de caña de bambú; en algunos pacientes se desarrolla artritis de cadera y hombro o signos inflamatorios extraarticulares. [[K7 s. 2015]] El objetivo básico del tratamiento es mantener una postura funcional. [[K7 s. 2015]]</p>
<ul><li><b>Analgesia.</b> Los AINE reducen el dolor y la rigidez matutina. [[K7 s. 2015–2016]]</li>
<li><b>Progresión de la enfermedad.</b> Los fármacos anti-TNF-α administrados precozmente (infliximab, etanercept, adalimumab, golimumab) reducen la progresión; puede aumentar el riesgo de infección y linfoma. [[K7 s. 2016]]</li>
<li><b>Otras artritis.</b> En el síndrome de Reiter, la artritis psoriásica y la enfermedad inflamatoria intestinal puede haber lumbalgia, pero suelen predominar los signos extravertebrales. [[K7 s. 2016]] En la artritis reumatoide, salvo las articulaciones facetarias cervicales, la columna suele estar respetada. [[K7 s. 2016]]</li></ul></section>

<section class="wrap blk ders-sec" id="ag01c-p1"><h2>Part I · Verdadero/falso múltiple</h2><p>Valore cada afirmación por separado.</p>
<div class="viz"><div data-viz="mtf" data-q="ag01c-1"></div></div>
<div class="viz"><div data-viz="mtf" data-q="ag01c-2"></div></div>
<div class="viz"><div data-viz="mtf" data-q="ag01c-3"></div></div></section>
<section class="wrap blk ders-sec" id="ag01c-p2"><h2>Part II · SOE 3–4 · Dolor que se irradia desde la región lumbar a la pierna</h2>
<div class="card soe-soru"><span class="tag basic">Pregunta inicial</span><p>Se describe un dolor que aparece tras levantar una carga pesada, aumenta con la tos y se irradia al dorso del pie. [[K7 s. 2011]] En la exploración, ¿qué movimiento y qué distribución sensitiva busca? ¿Qué hallazgo adicional cambiaría su decisión sobre las pruebas de imagen o la valoración quirúrgica?</p></div>
<h3>Esquema de respuesta</h3><ol class="iskelet">
<li>Pregunto si el dolor está en la parte medial del dorso del pie, sobre todo entre los dos primeros dedos, y exploro la fuerza de dorsiflexión del pie; esta combinación es compatible con afectación de L5. [[K7 s. 2011]]</li>
<li>Con el paciente en decúbito supino, elevo la pierna con la rodilla totalmente extendida y registro el ángulo en que empieza el dolor; investigo el efecto de la dorsiflexión y de elevar la pierna contraria sobre el dolor. [[K7 s. 2011]]</li>
<li>Ante dolor en ambos lados, retención urinaria o incontinencia fecal, pienso en compresión de la cola de caballo. [[K7 s. 2011]] Se requieren pruebas de imagen si hay un déficit grave o progresivo o se sospecha una enfermedad grave. [[K7 s. 2012]]</li>
<li>Si la pérdida motora aguda es acorde con el nivel de la hernia, valoro la cirugía; las demás opciones iniciales son la modificación de la actividad, los AINE y el paracetamol. [[K7 s. 2012]] Pasada la fase aguda, el objetivo es recuperar el movimiento y la función. [[K7 s. 2012]]</li></ol>
<div class="note"><b>Dibuje / Explique.</b> Dibuje la raíz L5 que sale del saco a la altura del disco L4–L5 y su salida más abajo; explique la relación de la compresión central con la raíz L5 y de la lateral con la raíz L4 en el mismo disco. [[K7 s. 2005]] [[K7 s. 2012]]</div>
<div class="note plain"><b>Preguntas adicionales.</b> ¿El punto gatillo de qué músculo glúteo puede simular una afectación de S1? [[K7 s. 2003]] ¿Cómo cambia la valoración un dolor que empieza al caminar y cede al sentarse inclinado hacia delante? [[K7 s. 2013]] ¿Qué regla de seguridad se aplica al esteroide en partículas en el cuello? [[K7 s. 2014]]</div></section>
<section class="wrap blk ders-sec" id="ag01c-ozet"><h2>Resumen</h2>
<ul class="ozet"><li>En la compresión nerviosa orientan la zona sensitiva y la fuerza muscular; en el dolor miofascial, el punto gatillo que reproduce a la palpación el dolor conocido. [[K7 s. 2001–2003]]</li>
<li>En la fibromialgia se valoran conjuntamente la combinación de WPI y SS, un nivel similar de síntomas durante al menos tres meses y la ausencia de otra explicación. [[K7 s. 2003]]</li>
<li>En el dolor radicular, correlacione el patrón de sensibilidad, fuerza y reflejos de la raíz con los hallazgos de imagen; también las personas asintomáticas pueden tener anomalías estructurales. [[K7 s. 2011–2012]]</li>
<li>En la estenosis, el alivio con la flexión y, en el dolor facetario, el aumento con la extensión y la rotación orientan sobre el origen. [[K7 s. 2013–2014]]</li>
<li>En la infección espinal aguda no se retrasa el antibiótico; la debilidad aguda es indicación de cirugía urgente. [[K7 s. 2015]]</li></ul>
<div data-viz="tamam" data-modul="agri" data-bolum="01c"></div>
<nav class="ders-gec" aria-label="Entre lecciones"><a href="#/dersler/agri/01b">← Fisiología de la nocicepción, fisiopatología del dolor crónico y evaluación del dolor</a><a href="#/dersler/agri/01d">Siguiente: Dolor neuropático, herpes zóster, cefalea, dolor abdominal y dolor oncológico →</a></nav></section>`
};
