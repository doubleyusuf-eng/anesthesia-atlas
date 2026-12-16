VERI.sorular = VERI.sorular || {};
VERI.sorular['ag01h-1'] = {
  no: 1, kagit: 'Paper B · Dolor', kok: 'Dolor radicular e infiltración epidural', kaynak: '[[K7 s. 2070–2075]]',
  onermeler: [
    {t:'Añadir un opioide al esteroide epidural aumenta el beneficio analgésico.', d:false, n:'La administración simultánea de un opioide no aporta beneficio adicional y puede aumentar notablemente el riesgo. [[K7 s. 2072]]'},
    {t:'Si el dolor desaparece por completo con la primera infiltración, una sola infiltración es suficiente.', d:true, n:'Solo cabe plantearse repetir la infiltración tras una respuesta buena pero transitoria. [[K7 s. 2072–2073]]'},
    {t:'En el bloqueo selectivo de raíz, el objetivo es que el contraste se extienda al espacio epidural.', d:false, n:'En el bloqueo selectivo el líquido avanza a lo largo del nervio y no pasa al espacio epidural. [[K7 s. 2073]]'},
    {t:'Avanzar por vía caudal un catéter con estilete por encima de S2 puede perforar el saco dural.', d:true, n:'El catéter que facilita llegar al objetivo conlleva riesgo de perforación tecal por encima de S2. [[K7 s. 2075]]'},
    {t:'Se ha demostrado un beneficio persistente del esteroide epidural más allá de los tres meses.', d:false, n:'Los estudios a largo plazo no han podido demostrar un beneficio que se mantenga después de tres meses. [[K7 s. 2070]]'}
  ]
};
VERI.sorular['ag01h-2'] = {
  no: 2, kagit: 'Paper B · Dolor', kok: 'Neurólisis térmica y química', kaynak: '[[K7 s. 2076–2078]]',
  onermeler: [
    {t:'En la ablación por radiofrecuencia térmica, la respuesta motora se explora a 2 Hz.', d:true, n:'Se usan 2 Hz para la prueba motora y 50 Hz para la sensitiva. [[K7 s. 2076]]'},
    {t:'La expansión del gas a presión en la punta de la criosonda produce el enfriamiento.', d:true, n:'Cuando el dióxido de carbono o el óxido nitroso a alta presión se expanden, la punta de la sonda se enfría con rapidez. [[K7 s. 2076]]'},
    {t:'El fenol neurolítico respeta las fibras motoras.', d:false, n:'El fenol y el alcohol afectan de forma no selectiva a las fibras viscerales, sensitivas y motoras. [[K7 s. 2077]]'},
    {t:'El fenol en glicerina es hiperbárico.', d:true, n:'En la administración subaracnoidea, el fenol en glicerina es hiperbárico y el alcohol es hipobárico. [[K7 s. 2078]]'},
    {t:'Tras administrar el agente neurolítico, se purga la luz antes de retirar la aguja.', d:true, n:'La purga con aire o suero salino pretende evitar que el agente neurolítico lesione las estructuras superficiales. [[K7 s. 2078]]'}
  ]
};
VERI.sorular['ag01h-3'] = {
  no: 3, kagit: 'Paper B · Dolor', kok: 'Estimulación, aumento vertebral y rehabilitación', kaynak: '[[K7 s. 2081–2089]]',
  onermeler: [
    {t:'La frecuencia de la TENS convencional es inferior a 10 Hz.', d:false, n:'En la aplicación convencional la frecuencia es de 80–100 Hz y en la de baja frecuencia es inferior a 10 Hz. [[K7 s. 2081]]'},
    {t:'En la primera prueba de estimulación medular puede usarse un generador de pulsos externo.', d:true, n:'Durante la prueba, los electrodos epidurales posteriores se conectan a un generador externo. [[K7 s. 2081]]'},
    {t:'En la cifoplastia el balón se infla después de inyectar el cemento.', d:false, n:'Primero se infla y se desinfla el balón y después se inyecta el cemento en la cavidad creada. [[K7 s. 2086]]'},
    {t:'La tensión muscular puede monitorizarse con biorretroalimentación electromiográfica.', d:true, n:'Al observar su tensión muscular, el paciente puede aprender a regular la respuesta fisiológica que aumenta el dolor. [[K7 s. 2088]]'},
    {t:'El ejercicio en el agua puede proporcionar resistencia continua.', d:true, n:'En el agua el arco de movimiento puede aumentar y se ofrece resistencia durante todo el movimiento. [[K7 s. 2089]]'}
  ]
};

const AG01H_DALLAR = {
  yayilim: [
    ['Transforaminal', 'Foramen de la raíz afectada', 'El contraste pasa al espacio epidural', 'Descarte además la difusión intravascular', 'En este abordaje la aguja se dirige bajo fluoroscopia al foramen de la raíz nerviosa afectada. [[K7 s. 2073]] Antes de administrar el esteroide, utilice el contraste para responder a dos preguntas. [[K7 s. 2073]] ¿El líquido se extiende al espacio epidural y hay inyección intravascular involuntaria? [[K7 s. 2073]]'],
    ['Bloq. radicular selectivo', 'Aguja fuera del foramen', 'La solución avanza a lo largo del nervio', 'Información diagnóstica para determinar el nivel quirúrgico', 'En el bloqueo selectivo de raíz no se pretende que la solución llegue al espacio epidural desde el foramen. [[K7 s. 2073]] El cirujano que planifica una foraminotomía en un nivel concreto puede interpretar la respuesta al anestésico local administrado a lo largo del nervio junto con las imágenes y los hallazgos clínicos iniciales. [[K7 s. 2073]]'],
    ['Caudal', 'Anatomía alterada tras la cirugía', 'La difusión hasta el objetivo puede ser limitada', 'Riesgo tecal al dirigir el catéter', 'Aunque los cambios posquirúrgicos que dificultan el abordaje lumbar justifican la entrada caudal, la alteración del espacio epidural también puede limitar aquí la distribución del fármaco. [[K7 s. 2075]] El posible beneficio del catéter dirigido con estilete se sopesa frente al riesgo de perforación tecal al superar S2. [[K7 s. 2075]]']
  ],
  epidural: [
    ['Respuesta completa','Primera infiltración','El dolor desapareció por completo','Una sola infiltración es suficiente','Si el dolor ha desaparecido por completo con la primera infiltración, no se planifica una serie rutinaria. [[K7 s. 2072–2073]] La decisión tras el primer procedimiento se basa en la respuesta del paciente. Las infiltraciones más frecuentes aumentan el riesgo de supresión suprarrenal y efectos adversos sistémicos. [[K7 s. 2073]]'],
    ['Respuesta transitoria','Primera infiltración','Buena respuesta y después recurrencia','Puede valorarse repetir la infiltración a las 2–4 semanas','Cuando se obtiene una respuesta buena pero transitoria, puede valorarse una segunda infiltración a las 2–4 semanas. [[K7 s. 2073]] No confunda este plazo con el intervalo entre el inicio del dolor y la primera infiltración: el beneficio de la primera aplicación es más evidente en las dos primeras semanas del dolor. [[K7 s. 2070]]'],
    ['Dolor precoz','Inmediatamente después de la infiltración','El dolor puede aumentar de forma transitoria','El efecto del esteroide suele aparecer en 12–48 h','Justo después de la infiltración puede intensificarse de forma transitoria el dolor que motivó la consulta. [[K7 s. 2072]] Mientras el anestésico local de la mezcla proporciona una analgesia más precoz, el efecto antiinflamatorio del esteroide suele aparecer en 12–48 h. [[K7 s. 2072]]']
  ],
  termal: [
    ['ARF térmica','Motor 2 Hz · Sensitivo 50 Hz','60–90 °C · 1–3 min','El dolor puede volver con la regeneración','Durante la colocación bajo fluoroscopia se evalúan las respuestas a la estimulación y se mide la impedancia. [[K7 s. 2076]] La temperatura y el tiempo se ajustan al objetivo para ablacionar el nervio limitando el daño innecesario al tejido circundante. [[K7 s. 2076]]'],
    ['ARF refrigerada','Refrigeración de la aguja con agua estéril','Puede reducirse la carbonización','La lesión puede ser mayor','La extensión de la lesión térmica no depende solo de la temperatura en la punta de la aguja; también influyen el grosor de la aguja y el tiempo de calentamiento. [[K7 s. 2076]] Una aguja refrigerada puede producir una lesión mayor incluso trabajando a menor temperatura. [[K7 s. 2076]]'],
    ['Crioneurólisis','Motor 2–5 Hz · Sensitivo 50–100 Hz','Congelación y descongelación','Al menos dos ciclos · 2 min por ciclo','Las frecuencias de estimulación motora y sensitiva que se usan para verificar la posición de la sonda son independientes del mecanismo que congela el tejido. [[K7 s. 2076]] La expansión del gas a alta presión produce el descenso de temperatura en la punta; la analgesia puede durar de semanas a meses. [[K7 s. 2076]]']
  ],
  noroliz: [
    ['Abdomen superior','Neoplasia intraabdominal','Plexo celíaco / nervio esplácnico','Primero, bloqueo diagnóstico con anestésico local','En el cáncer de páncreas, el dolor abdominal superior puede responder a la neurólisis del plexo celíaco o del nervio esplácnico. [[K7 s. 2077]] El bloqueo diagnóstico ayuda a valorar cuánto puede reducirse el dolor transmitido por la vía elegida y qué funciones pueden perderse con el bloqueo. [[K7 s. 2078]]'],
    ['Pelvis','Tumor pélvico','Cadena simpática lumbar / plexo hipogástrico / ganglio impar','Bloqueo en silla de montar: disfunción intestinal y vesical','En los tumores pélvicos hay varios objetivos simpáticos. [[K7 s. 2077]] En el dolor refractario, el bloqueo en silla de montar también puede aliviar, pero al comentar esta opción debe informarse al paciente de que la disfunción intestinal y vesical es un resultado esperable. [[K7 s. 2077]]'],
    ['Costilla','Metástasis costal dolorosa','Objetivo intercostal','Valore juntos el beneficio y la morbilidad','La neurólisis intercostal puede ser útil en el dolor por metástasis costales. [[K7 s. 2077–2078]] Que el dolor desaparezca al principio no garantiza el éxito duradero: con el tiempo puede reaparecer el dolor inicial o surgir un dolor nuevo por lesión nerviosa. [[K7 s. 2077]]']
  ],
  ayrim: [
    ['Suero salino','Fase de placebo','El dolor desapareció con suero salino','Pregunte cuánto duró el efecto','El K7 asocia la respuesta de corta duración con el efecto placebo y la respuesta profunda y prolongada con un mecanismo psicógeno. [[K7 s. 2079]] La solidez de esta interpretación es limitada: en el bloqueo diferencial es difícil demostrar con certeza qué vías se han afectado. [[K7 s. 2078]]'],
    ['Simpático','La presión arterial descendió','Alivio solo con signos simpáticos','Mediación simpática posible','Se observa con qué cambio de función coincide la desaparición del dolor. [[K7 s. 2079]] Por ejemplo, si el dolor cede con un descenso de la presión arterial mientras se conservan la sensibilidad al pinchazo y al tacto ligero y la función motora, se considera una contribución simpática. [[K7 s. 2079]]'],
    ['Somático','Se desarrolló bloqueo somatosensitivo','El primer alivio ocurre en esta fase','Mediación somática posible','Si no hay analgesia antes de que aparezcan cambios en la exploración sensitiva y el dolor cede al instaurarse el bloqueo somatosensitivo, cabe pensar que interviene la vía somática. [[K7 s. 2079]] Tras cada inyección se reevalúan las mismas funciones clínicas. [[K7 s. 2079]]'],
    ['Motor','Se desarrolló bloqueo motor','Bloqueo en los dermatomas dolorosos','Si el dolor persiste, considere un origen central','Si el dolor persiste incluso tras el bloqueo motor, el K7 plantea un mecanismo central o psicógeno. [[K7 s. 2079]] Si el dolor sigue siendo marcado con el bloqueo confirmado en varios dermatomas, es poco probable que un bloqueo nervioso posterior resulte útil. [[K7 s. 2080]]']
  ],
  rehab: [
    ['Tensión muscular','Tensión muscular que aumenta con el dolor','Retroalimentación electromiográfica','Aprendizaje de la respuesta de relajación','El paciente intenta regular una variable fisiológica normalmente involuntaria observando su tensión muscular. [[K7 s. 2088]] A medida que desarrolla esta habilidad, puede usar con más eficacia la respuesta de relajación y las estrategias de afrontamiento frente a la tensión muscular que aumenta el dolor. [[K7 s. 2088]]'],
    ['Edema agudo','Lesión aguda y edema','Aplicación de frío','La vasoconstricción puede reducir el edema','Tanto el calor como el frío pueden reducir el espasmo; los hallazgos que acompañan al dolor orientan la elección. [[K7 s. 2088]] El frío es especialmente eficaz en la lesión aguda y el edema, mientras que en los dolores musculares y articulares profundos destacan los métodos de calentamiento profundo. [[K7 s. 2088]]'],
    ['Movilidad limitada','No se toleran otros ejercicios','Ejercicio en el agua','Arco de movimiento y resistencia continua','Cuando la fisioterapia previa no ha sido útil, se reconsideran los métodos empleados, las sesiones actuales y la adecuación del programa domiciliario. [[K7 s. 2088–2089]] El movimiento en el agua puede ofrecer a un paciente que no puede participar en otros ejercicios la posibilidad de aumentar el arco de movimiento articular mientras trabaja contra una resistencia continua. [[K7 s. 2089]]']
  ]
};
const ag01hOkuma = id => AG01H_DALLAR[id].map(([, , , , metin]) => '<p>'+metin+'</p>').join('');

const AG01H_DENEME = [
  {ad:'Colocación', sonuc:'Espacio epidural posterior', metin:'Los electrodos temporales se colocan en el espacio epidural posterior bajo fluoroscopia. [[K7 s. 2081–2083]] En el ejemplo con dos electrodos, en la imagen anteroposterior puede seguirse por separado el avance de los electrodos derecho e izquierdo, y la imagen lateral permite valorar la entrada epidural. [[K7 s. 2083]]'},
  {ad:'Prueba', sonuc:'5–7 días con generador externo', metin:'Antes de implantar todo el sistema se valora la respuesta clínica obtenida con el generador externo. [[K7 s. 2081–2082]] El intervalo típico de estimulación con electrodo temporal es de cinco a siete días. [[K7 s. 2081]]'},
  {ad:'Respuesta funcional', sonuc:'Participación en la fisioterapia', metin:'Si un paciente con SDRC que no tolera bien la fisioterapia puede trabajar con más intensidad durante la prueba, esta puede prolongarse. [[K7 s. 2082]] En el SDRC de la extremidad inferior, el otro objetivo que puede facilitar la participación en la fisioterapia es el ganglio de la raíz dorsal. [[K7 s. 2083]]'},
  {ad:'Sistema permanente', sonuc:'Implantación tras una respuesta favorable', metin:'Si la prueba es favorable, se pasa del dispositivo temporal con generador externo a un sistema totalmente implantable. [[K7 s. 2081–2082]] El éxito precoz no significa que la eficacia a largo plazo se mantenga: en algunos pacientes el efecto analgésico se debilita con el tiempo. [[K7 s. 2082]]'}
];
const AG01H_RESIM = {
  tens: {giris:'La TENS convencional aplica estimulación externa mediante electrodos sobre el dermatoma doloroso. [[K7 s. 2081]]', noktalar:[
      [125,462,'Generador externo','El generador aplica de forma convencional una estimulación de 10–30 mA, con anchura de pulso de 50–80 µs y frecuencia de 80–100 Hz. [[K7 s. 2081]]'],
      [737,382,'Electrodo de superficie','El electrodo se coloca sobre el dermatoma donde se siente el dolor. [[K7 s. 2081]]'],
      [891,382,'Otro electrodo de superficie','En la aplicación convencional, los electrodos cutáneos se estimulan típicamente durante 30 min varias veces al día. [[K7 s. 2081]]']
    ]},
  scs: {giris:'Los electrodos temporales de EME se colocan en el espacio epidural posterior. [[K7 s. 2081]]', noktalar:[
      [548,179,'Electrodo derecho','En el ejemplo con dos electrodos, la punta del electrodo derecho está en su posición final a la altura del borde superior de T10. [[K7 s. 2083]]'],
      [462,255,'Electrodo izquierdo','En el ejemplo de colocación que muestra el libro, el electrodo izquierdo se introduce en el espacio epidural a través de la aguja de Tuohy. [[K7 s. 2083]]'],
      [545,386,'Cuerpo del electrodo','En la primera prueba, los electrodos temporales se conectan al generador de pulsos externo. [[K7 s. 2081]]']
    ]},
  balon: {giris:'Tras inflar y desinflar el balón se inyecta PMMA. [[K7 s. 2086]]', noktalar:[
      [568,149,'Balón inflado','En la cifoplastia, el balón se hace avanzar por el trócar y se infla en el cuerpo vertebral. [[K7 s. 2086]]'],
      [768,415,'Trócar','El trócar por el que pasará el balón se coloca por vía percutánea; durante la colocación puede producirse una lesión nerviosa directa. [[K7 s. 2086]]'],
      [402,176,'Cuerpo vertebral','Una vez desinflado el balón, se inyecta PMMA en la cavidad creada en el cuerpo vertebral. [[K7 s. 2086]]']
    ]}
};
const ag01hResimOkuma = id => AG01H_RESIM[id].noktalar.map(([, , ad, metin]) => '<p><b>'+ad+'.</b> '+metin+'</p>').join('');
const ag01hNav = [
  ['enj','Bier y epidural'], ['termal','Calor y frío'], ['kimya','Neurólisis química'],
  ['ayir','Bloqueo diferencial'], ['uyar','Neuromodulación'], ['kemik','Aumento vertebral'],
  ['ekip','Tratamiento multidisciplinar'], ['p1','Part I'], ['p2','Part II'], ['ozet','Resumen']
];
SAYFALAR['dersler/agri/01h'] = {
  grup:'dersler', eyebrow:'Dolor · Capítulo 1 · Lección 01h',
  baslik:'Bloqueo regional intravenoso, técnicas neurolíticas, neuromodulación y tratamiento multidisciplinar',
  lede:'¿Cómo se explora el origen del dolor con un bloqueo? ¿En qué paciente el alivio transitorio justifica otra intervención y en cuál permite ganar tiempo para la rehabilitación?',
  html: `
<nav class="wrap ders-nav" aria-label="En esta lección">${ag01hNav.map(([id,ad]) => '<button type="button" data-scroll="ag01h-'+id+'">'+ad+'</button>').join('')}</nav>
<section class="wrap blk ders-sec" id="ag01h-enj"><h2>Bloqueo simpático de la extremidad e infiltración epidural en el dolor radicular</h2>
<p class="intro">El bloqueo de Bier puede interrumpir la inervación simpática de la extremidad, mientras que el esteroide epidural pretende reducir el dolor que irradia desde la raíz nerviosa comprimida. [[K7 s. 2070]]</p>
<div class="viz"><div class="viz-head"><h3>¿Cómo se procede tras la primera infiltración epidural?</h3></div><div data-viz="ag01h_epidural">${ag01hOkuma('epidural')}</div><p class="viz-cap" aria-live="polite"></p></div>
<h3>Elección del fármaco en el bloqueo de Bier</h3>
<ul>
<li>En el bloqueo regional intravenoso, la administración típica es de 50 mL de lidocaína al 0,5% en total. [[K7 s. 2070]]</li>
<li>El anestésico local puede usarse solo o combinarse con 150 µg de clonidina; en algunos casos se añaden también 15–30 mg de ketorolaco. [[K7 s. 2070]]</li>
</ul>
<p>Para la técnica, véase <a href="#/dersler/klinik/23c">la lección sobre la extremidad superior y el bloqueo de Bier</a>.</p>
<h3>¿En qué tipo de dolor es útil el esteroide epidural?</h3>
<p>Tras una hernia discal puede desarrollarse inflamación alrededor de la raíz, y la mejoría clínica parece asociarse a la resolución del edema radicular. [[K7 s. 2070]] En el dolor radicular, el esteroide epidural es más eficaz que el anestésico local solo. [[K7 s. 2070]]</p>
<p>El beneficio es más evidente en las dos primeras semanas desde el inicio del dolor; si no hay compresión ni irritación nerviosa, la ganancia esperada es escasa. [[K7 s. 2070]] La infiltración puede adelantar el alivio, pero los estudios a largo plazo no han mostrado un beneficio persistente después de tres meses. [[K7 s. 2070]]</p>
<h3>Preparado, volumen y fármacos acompañantes</h3>
<ul>
<li><b>Esteroide.</b> Dos preparados de uso frecuente son el acetato de metilprednisolona y el diacetato de triamcinolona, con una dosis de 40–80 mg para cada uno. [[K7 s. 2071]] El uso de dexametasona va en aumento por sus partículas, más pequeñas que un hematíe; si las suspensiones con partículas más grandes entran en un vaso, pueden provocar complicaciones embólicas. [[K7 s. 2071]]</li>
<li><b>Volumen.</b> El esteroide puede administrarse diluido con suero salino o con anestésico local; se usan 6–10 mL en la infiltración lumbar y 10–20 mL en la caudal. [[K7 s. 2071–2072]]</li>
<li><b>Espasmo muscular.</b> En el espasmo marcado el anestésico local puede ser útil y proporciona analgesia precoz hasta que comienza el efecto antiinflamatorio del esteroide, generalmente en 12–48 h. [[K7 s. 2072]] El dolor que motivó la consulta puede intensificarse de forma transitoria tras la infiltración. [[K7 s. 2072]]</li>
<li><b>Seguridad.</b> La difusión intratecal o subdural del anestésico local puede causar debilidad en las piernas y caídas, y también es posible la inyección intravascular. [[K7 s. 2072]] La administración simultánea de un opioide no aporta beneficio adicional y puede aumentar notablemente el riesgo. [[K7 s. 2072]]</li>
<li><b>Final del procedimiento.</b> Para evitar la formación de un trayecto fistuloso y el cambio de color de la piel, se purga el esteroide que queda en la luz antes de retirar la aguja. [[K7 s. 2072]] Dosis más altas o repeticiones más frecuentes aumentan el riesgo de supresión suprarrenal y de efectos adversos sistémicos. [[K7 s. 2073]]</li>
</ul>
<h3>Llegar al objetivo</h3>
<ul><li><b>Abordaje caudal</b> · ${AG01H_DALLAR.yayilim[2][4]}</li></ul>
<div class="viz"><div class="viz-head"><h3>Difusión de la solución dentro y fuera del foramen</h3></div><div data-viz="ag01h_yayilim">${ag01hOkuma('yayilim')}</div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">En el esquema anteroposterior, los puntos móviles muestran el camino que sigue la solución. [[K7 s. 2073–2075]]</p></div>
<p>La infiltración puede ser más eficaz cuando se realiza en el nivel de la lesión. [[K7 s. 2072]] La mayoría de los profesionales usa fluoroscopia y confirma la colocación administrando contraste radiopaco. [[K7 s. 2073]]</p>
<ul>
<li><b>Infiltración epidural transforaminal de corticoides (TFESI).</b> Bajo fluoroscopia, la aguja se dirige al foramen de la raíz afectada; antes del esteroide se comprueba con contraste que hay difusión epidural y que no hay paso a un vaso. [[K7 s. 2073]] En el dolor radicular puede ser más eficaz que el abordaje interlaminar estándar, mientras que el abordaje interlaminar parasagital, técnicamente más sencillo, puede dar un resultado similar. [[K7 s. 2073]]</li>
<li><b>Bloqueo selectivo de la raíz nerviosa.</b> La aguja no entra en el foramen y la solución avanza a lo largo del nervio, quedando fuera del espacio epidural. [[K7 s. 2073]] Al valorar el nivel de la foraminotomía, el cirujano puede usar esta respuesta diagnóstica junto con las imágenes y los hallazgos clínicos. [[K7 s. 2073]]</li>
<li><b>Abordaje caudal.</b> Cuando la cicatriz que deja una cirugía lumbar previa dificulta el acceso lumbar, puede elegirse la vía caudal, aunque la anatomía alterada también puede impedir que el esteroide llegue al objetivo. [[K7 s. 2075]] El uso de un catéter con estilete para orientar la administración a través del conducto sacro y del espacio epidural puede mejorar el resultado, pero por encima de S2 existe riesgo de perforación del saco tecal. [[K7 s. 2075]]</li>
<li><b>Esteroide intratecal.</b> Como el conservante etilenglicol de la suspensión se ha asociado con aracnoiditis tras una inyección subaracnoidea involuntaria, no se recomienda esta vía. [[K7 s. 2075]]</li>
</ul>
<div class="card"><h3>Caso breve · Dolor radicular derecho</h3><p>En el ejemplo de enfermedad discal degenerativa del K7, para la infiltración C7–T1 la aguja de Tuohy está justo a la derecha de la línea media en la imagen anteroposterior. [[K7 s. 2072]] En la imagen lateral el contraste confirma la posición epidural, y la fluoroscopia en directo ayuda a reducir el riesgo de inyección intravascular involuntaria. [[K7 s. 2074]]</p><p>En el ejemplo lumbar, el anestésico local y el esteroide que siguen al contraste se extienden a varios niveles epidurales y al foramen neural. [[K7 s. 2075]]</p></div>
</section>
<section class="wrap blk ders-sec" id="ag01h-termal"><h2>Interrupción de la conducción nerviosa con calor y frío</h2>
<p class="intro">En la ablación por radiofrecuencia (ARF), la corriente que pasa por el electrodo activo de la punta de una aguja especial genera calor; en la crioneurólisis, en cambio, el tejido se congela y se descongela de forma sucesiva. [[K7 s. 2075–2076]]</p>
<div class="viz"><div class="viz-head"><h3>¿Cómo cambia el tejido alrededor de la punta activa?</h3></div><div data-viz="ag01h_termal">${ag01hOkuma('termal')}</div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">El tamaño de la lesión y la velocidad de la animación son esquemáticos. [[K7 s. 2076]]</p></div>
<h3>Ablación por radiofrecuencia</h3>
<ul>
<li><b>Verificación de la posición.</b> La aguja se coloca con fluoroscopia; antes de la ablación se mide la impedancia a través del electrodo y se busca la respuesta a la estimulación eléctrica. [[K7 s. 2076]] La respuesta motora se explora a 2 Hz y la sensitiva a 50 Hz. [[K7 s. 2076]]</li>
<li><b>Límite de la lesión.</b> Según el objetivo, el electrodo se mantiene a 60–90 °C durante 1–3 min, con lo que se intenta limitar el daño al tejido circundante. [[K7 s. 2076]] La lesión térmica suele ser ovalada, y su tamaño depende del grosor de la aguja, la temperatura de la punta y el tiempo de calentamiento. [[K7 s. 2076]]</li>
<li><b>Aplicación refrigerada y pulsada.</b> Refrigerar la aguja con agua estéril puede reducir la carbonización y generar una lesión más extensa a menor temperatura. [[K7 s. 2076]] También se investiga la radiofrecuencia pulsada a 42 °C en diversos cuadros dolorosos. [[K7 s. 2076]]</li>
<li><b>Objetivos.</b> La rizotomía trigeminal y la rizotomía de las ramas mediales que inervan las articulaciones facetarias son aplicaciones frecuentes; la ARF también se ha usado en la rizotomía de la raíz dorsal y en la simpatectomía lumbar. [[K7 s. 2076]] Por la regeneración nerviosa, el alivio suele limitarse a 3–12 meses. [[K7 s. 2076]]</li>
</ul>
<h3>Crioneurólisis y dolor intercostal</h3>
<ul>
<li><b>Sonda.</b> Cuando el dióxido de carbono o el óxido nitroso a presión se expanden, la punta de la sonda se enfría con rapidez hasta alcanzar una temperatura de entre −50 y −70 °C; la sonda se pasa por un catéter de 12–16 G. [[K7 s. 2076]]</li>
<li><b>Estimulación y ciclo.</b> La posición se verifica con 2–5 Hz para la respuesta motora y 50–100 Hz para la sensitiva; generalmente se aplican al menos dos ciclos de congelación y descongelación de 2 min. [[K7 s. 2076]]</li>
<li><b>Efecto.</b> La crioanalgesia, que puede durar semanas o meses, se usa sobre todo en los nervios periféricos para un bloqueo prolongado y puede ser especialmente útil tras la toracotomía. [[K7 s. 2076]]</li>
</ul>
<p>Tras la toracotomía y procedimientos similares, el dolor neuropático es frecuente. [[K7 s. 2076]] Un bloqueo intercostal diagnóstico con anestésico local puede mostrar qué nervios contribuyen al dolor torácico o abdominal crónico, y también puede usarse para obtener una analgesia más prolongada. [[K7 s. 2076]]</p>
<p>Los principales riesgos del bloqueo intercostal son el neumotórax y la toxicidad por anestésico local. [[K7 s. 2076]] En la neuralgia intercostal, la ARF puede ofrecer un beneficio paliativo, pero puede provocar dolor por desaferenciación. [[K7 s. 2076]]</p>
<p>Lecciones relacionadas · <a href="#/dersler/klinik/23g">Bloqueos de la pared torácica</a> · <a href="#/dersler/farmakoloji/11a">Toxicidad por anestésicos locales</a>.</p>
</section>
<section class="wrap blk ders-sec" id="ag01h-kimya"><h2>Elegir al paciente y el objetivo en la neurólisis química</h2>
<p class="intro">Cuando en el dolor oncológico intenso y refractario el tratamiento habitual resulta insuficiente o provoca efectos adversos intolerables, puede considerarse un bloqueo neurolítico. [[K7 s. 2077]] En el paciente con cáncer, los más frecuentes son los bloqueos del plexo celíaco, de la cadena simpática lumbar, del plexo hipogástrico y del ganglio impar. [[K7 s. 2077]]</p>
<ul>${AG01H_DALLAR.noroliz.map(([ad, , , , metin]) => '<li><b>'+ad+'</b> · '+metin+'</li>').join('')}</ul>
<div class="viz"><div class="viz-head"><h3>Alcohol y fenol en glicerina en el espacio subaracnoideo</h3></div><div data-viz="ag01h_noroliz"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">El corte es esquemático. La flecha indica la dirección de la gravedad. [[K7 s. 2078]]</p></div>
<p>En la neuralgia benigna refractaria se recurre ocasionalmente a la neurólisis química, y rara vez en la enfermedad vascular periférica. [[K7 s. 2077]] Deben sopesarse de antemano las vías alternativas de analgesia, porque la pérdida de función motora y sensitiva puede ser grave. [[K7 s. 2077]]</p>
<p>Aunque la respuesta inicial sea muy buena, en la mayoría de los pacientes el dolor original puede reaparecer en semanas o meses, o puede aparecer un nuevo dolor por desaferenciación o de origen central. [[K7 s. 2077]]</p>
<h3>¿Qué tipo de lesión se produce?</h3>
<p>El alcohol y el fenol destruyen de forma transitoria las fibras nerviosas o los ganglios, y afectan de manera similar a las fibras viscerales, sensitivas y motoras. [[K7 s. 2077]]</p>
<ul>
<li><b>Alcohol etílico al 50–100%.</b> Elimina los fosfolípidos de la membrana y precipita las lipoproteínas en los axones y las células de Schwann. [[K7 s. 2077]] Como la inyección es muy dolorosa, generalmente se administra antes un anestésico local. [[K7 s. 2077]] Puede usarse sin diluir en el nervio periférico y, cuando el bloqueo simpático requiere un gran volumen, mezclado 1:1 con bupivacaína. [[K7 s. 2077]]</li>
<li><b>Fenol al 6–12%.</b> Coagula las proteínas y generalmente se administra sin dolor. [[K7 s. 2077]] Su solución acuosa puede ser al 6% o al 8%, también puede administrarse en glicerol, y la solución al 12% puede prepararse con contraste radiopaco. [[K7 s. 2077]]</li>
</ul>
<h3>Dianas y riesgos en el tratamiento del dolor oncológico</h3>
<ul>
<li>En los tumores intraabdominales dolorosos, sobre todo en el cáncer de páncreas, la neurólisis del plexo celíaco o del nervio esplácnico puede ser eficaz. [[K7 s. 2077]] En el bloqueo celíaco muchos clínicos prefieren el alcohol y en el bloqueo simpático lumbar el fenol. [[K7 s. 2078]]</li>
<li>En el dolor por tumor pélvico pueden elegirse como objetivo la cadena simpática lumbar, el plexo hipogástrico y el ganglio impar. [[K7 s. 2077]] En el dolor refractario por neoplasia pélvica, el bloqueo neurolítico en silla de montar puede aliviar, pero se espera disfunción intestinal y vesical. [[K7 s. 2077]]</li>
<li>En las metástasis costales dolorosas, la neurólisis intercostal puede ser útil. [[K7 s. 2077–2078]] En la paliación al final de la vida también pueden considerarse la adenólisis hipofisaria o la cordotomía. [[K7 s. 2078]]</li>
</ul>
<h3>Del bloqueo diagnóstico a la neurólisis</h3>
<p>Primero se realiza al menos un bloqueo diagnóstico solo con anestésico local, de modo que se valoren la vía responsable, la analgesia esperada y la posible pérdida de función. [[K7 s. 2078]] Justo antes de administrar el agente neurolítico se vuelve a aplicar anestésico local bajo fluoroscopia. [[K7 s. 2078]] Antes de retirar la aguja se purga la luz con aire o suero salino para proteger las estructuras superficiales. [[K7 s. 2078]]</p>
<p>El paciente oncológico con alto riesgo de tromboembolia venosa puede haber suspendido su anticoagulante para el bloqueo diagnóstico. [[K7 s. 2078]] Obtener de antemano el consentimiento para la neurólisis puede facilitar pasar directamente a la neurólisis química en la misma sesión si el bloqueo diagnóstico elimina el dolor. [[K7 s. 2078]]</p>
<p>En la neurólisis subaracnoidea se usa un volumen muy pequeño (0,1 mL); el alcohol es hipobárico y el fenol en glicerina es hiperbárico. [[K7 s. 2078]] Se coloca al paciente de forma que la solución avance hasta el nivel adecuado y quede limitada alrededor del asta dorsal. [[K7 s. 2078]]</p>
</section>
<section class="wrap blk ders-sec" id="ag01h-ayir"><h2>Interpretar la respuesta en el bloqueo diferencial</h2>
<p class="intro">El bloqueo diferencial, propuesto para distinguir los mecanismos somático, simpático y psicógeno, se usa poco porque es difícil determinar qué fibras se han bloqueado realmente. [[K7 s. 2078]]</p>
<div class="viz"><div class="viz-head"><h3>¿En qué paso cambió el dolor?</h3></div><div data-viz="ag01h_ayrim">${ag01hOkuma('ayrim')}</div><p class="viz-cap" aria-live="polite"></p></div>
<h3>¿Qué pueden distinguir la concentración y la anatomía?</h3>
<p>El abordaje farmacológico se basa en la suposición de que las fibras pueden tener distinta sensibilidad al anestésico local. [[K7 s. 2078]] El orden de sensibilidad descrito es: fibras simpáticas B preganglionares, Aδ que transportan el dolor, Aβ somatosensitivas, Aα motoras y, por último, C. [[K7 s. 2078]]</p>
<p>Cambiar la concentración puede conservar algunas fibras y bloquear otras, pero la concentración crítica necesaria para el bloqueo simpático varía de una persona a otra. [[K7 s. 2078–2079]] Además del diámetro de la fibra, influyen en el bloqueo de la conducción el tiempo de contacto, la longitud del nervio expuesta al fármaco y la frecuencia de los impulsos. [[K7 s. 2079]] Por ello muchos clínicos prefieren la distinción anatómica. [[K7 s. 2079]]</p>
<ul>
<li><b>Objetivo simpático.</b> Para el dolor de cabeza, cuello o brazo puede emplearse el bloqueo del ganglio estrellado. Para el dolor abdominal puede bloquearse el plexo celíaco y para el pélvico, el hipogástrico. Para el dolor de la pierna puede usarse el bloqueo simpático paravertebral lumbar. [[K7 s. 2079]]</li>
<li><b>Objetivo somático.</b> Pueden elegirse los bloqueos selectivos de raíz nerviosa, del nervio intercostal o de los plexos cervical, braquial o lumbosacro. [[K7 s. 2079]]</li>
</ul>
<h3>Prueba epidural en el dolor torácico</h3>
<p>Si la técnica de bloqueo simpático en el tórax conlleva un riesgo importante de neumotórax, puede considerarse el bloqueo epidural diferencial. [[K7 s. 2079]] En la tabla del K7 también se indica que puede usarse cloroprocaína en lugar de lidocaína. [[K7 s. 2080]]</p>
<div class="ag01h-dozlar">
<div class="card"><h4>Placebo</h4><p>Se administra suero salino y se valora cómo cambia el dolor antes del anestésico local. [[K7 s. 2079–2080]]</p></div>
<div class="card"><h4>Paso simpaticolítico</h4><p>El objetivo son las fibras simpáticas; en la tabla figura lidocaína al 0,5%. [[K7 s. 2080]]</p></div>
<div class="card"><h4>Paso somático</h4><p>La solución que se administra para el bloqueo somático es lidocaína al 1%. [[K7 s. 2080]]</p></div>
<div class="card"><h4>Todas las fibras</h4><p>La solución indicada para todas las fibras, valorando también la función motora, es lidocaína al 2%. [[K7 s. 2079–2080]]</p></div>
</div>
<p>Tras cada inyección se valoran conjuntamente el dolor, los signos simpáticos como el descenso de la presión arterial, la sensibilidad al pinchazo y al tacto ligero, y la función motora. [[K7 s. 2079]]</p>
<ul>
<li>El libro asocia el alivio profundo y prolongado tras el suero salino con un componente psicógeno y el alivio breve con el efecto placebo; la interpretación de la técnica es discutible. [[K7 s. 2078–2079]]</li>
<li>Si la analgesia coincide solo con los signos simpáticos, es posible la mediación simpática; si aparece por primera vez con el bloqueo somatosensitivo, es posible la mediación somática. [[K7 s. 2079]] El dolor que persiste a pesar de desarrollarse el bloqueo motor puede sugerir un origen supraespinal o psicógeno. [[K7 s. 2079]]</li>
<li>A los riesgos de la intervención neuroaxial se suman la hipotensión y el bloqueo de las fibras aceleradoras cardiacas T1–T4, por lo que el nivel no debe sobrepasar el dermatoma T5. [[K7 s. 2080]] Tras colocar el catéter, las inyecciones y el resto del procedimiento se continúan con monitorización. [[K7 s. 2080]]</li>
</ul>
<h3>Otra vía en el dolor abdominal</h3>
<p>Si persiste un dolor marcado a pesar de que varios dermatomas de la zona dolorosa están bloqueados, puede considerarse un dolor predominantemente central, y es poco probable que un nuevo bloqueo nervioso sea útil. [[K7 s. 2080]]</p>
<p>Si se piensa en un dolor originado en la pared abdominal anterior, el bloqueo del plano del músculo transverso del abdomen (TAP) guiado por ecografía puede ofrecer un alivio breve o prolongado y ser una alternativa al bloqueo epidural diferencial. [[K7 s. 2080]] <a href="#/dersler/klinik/23h">Bloqueos de la pared abdominal</a></p>
<p>El dolor que no responde al bloqueo TAP puede ser de origen visceral o central. [[K7 s. 2080]] El dolor visceral puede responder al bloqueo celíaco o esplácnico y después a la ARF esplácnica o a la neurólisis química; en el dolor central predominante puede ser útil el tratamiento multidisciplinar con asesoramiento y biorretroalimentación. [[K7 s. 2080]]</p>
</section>
<section class="wrap blk ders-sec" id="ag01h-uyar"><h2>Neuromodulación: ¿dónde se aplica la estimulación?</h2>
<p class="intro">En el dolor agudo y crónico, la estimulación eléctrica puede proporcionar analgesia a través de la piel, con electrodos epidurales o con electrodos colocados en el sistema nervioso central. [[K7 s. 2080]]</p>
<div class="viz"><div class="viz-head"><h3>Estimulación a través de la piel · Localice el generador y los electrodos</h3></div><div data-viz="ag01h_tens">${ag01hResimOkuma('tens')}</div><p class="viz-cap" aria-live="polite"></p></div>
<h3>Estimulación nerviosa eléctrica transcutánea (TENS)</h3>
<p>La TENS puede ser útil en el dolor agudo leve y moderado, la lumbalgia crónica, la artritis y el dolor neuropático. [[K7 s. 2081]] Según la teoría de la compuerta, las señales de las fibras aferentes epicríticas de gran calibre compiten con las de las fibras nociceptivas de pequeño calibre. [[K7 s. 2081]] Una explicación alternativa es que la estimulación rápida bloquea la conducción en las fibras aferentes nociceptivas de pequeño calibre. [[K7 s. 2081]]</p>
<ul>
<li><b>TENS convencional.</b> Los electrodos se colocan sobre el dermatoma doloroso y el generador administra corriente continua de forma intermitente; la aplicación típica es de 30 min varias veces al día. [[K7 s. 2081]] La corriente es de 10–30 mA, la anchura de pulso de 50–80 µs y la frecuencia de 80–100 Hz. [[K7 s. 2081]]</li>
<li><b>TENS de baja frecuencia.</b> Algunos pacientes resistentes al tratamiento convencional responden a una estimulación de tipo acupuntura; la anchura de pulso supera los 200 µs, la frecuencia es inferior a 10 Hz y la duración de 5–15 min. [[K7 s. 2081]] A diferencia de la aplicación convencional, la naloxona puede revertir parcialmente su efecto, lo que sugiere un papel de los opioides endógenos. [[K7 s. 2081]]</li>
</ul>
<div class="viz"><div class="viz-head"><h3>Electrodos de estimulación en el espacio epidural posterior</h3></div><div data-viz="ag01h_scs">${ag01hResimOkuma('scs')}</div><p class="viz-cap" aria-live="polite"></p></div>
<h3>Estimulación de la médula espinal (EME)</h3>
<ul>${AG01H_DENEME.slice(0,2).map(adim => '<li>'+adim.metin+'</li>').join('')}</ul>
<div class="viz"><div class="viz-head"><h3>De la prueba a la implantación</h3></div><div data-viz="ag01h_deneme">${AG01H_DENEME.map(adim => '<p>'+adim.metin+'</p>').join('')}</div><p class="viz-cap" aria-live="polite"></p></div>
<p>El nombre de estimulación de las columnas dorsales procede de la explicación que atribuye la analgesia a la estimulación directa de las fibras Aβ grandes de estas columnas. [[K7 s. 2081]] En la prueba se colocan electrodos temporales en el espacio epidural posterior, se conectan a un generador de pulsos externo y el beneficio se observa durante 5–7 días. [[K7 s. 2081]]</p>
<p>En el síndrome de dolor regional complejo (SDRC), la prueba puede prolongarse si el paciente puede tolerar una fisioterapia más intensa. [[K7 s. 2081–2082]] Con una respuesta favorable se pasa al sistema totalmente implantado; en algunos pacientes la eficacia disminuye con el tiempo. [[K7 s. 2082]]</p>
<ul>
<li><b>Dolor neuropático y segmentario.</b> La EME puede ser eficaz en el dolor de mediación simpática, la lesión medular con dolor segmentario localizado, el dolor del miembro fantasma, la aracnoiditis adhesiva y las neuropatías periféricas. [[K7 s. 2081]]</li>
<li><b>Otros posibles beneficiarios.</b> En este grupo están el dolor isquémico de la pierna por enfermedad vascular periférica, el dolor tras la toracotomía, la neuralgia intercostal o postherpética, la angina y el dolor visceral abdominal o pélvico. [[K7 s. 2081]]</li>
<li><b>Tras la cirugía lumbar.</b> El dolor que persiste a pesar de la operación suele tener componentes nociceptivos y neuropáticos, y estos pacientes también pueden beneficiarse de la EME. [[K7 s. 2081]]</li>
<li><b>Orientación en la imagen.</b> En el ejemplo de colocación fluoroscópica, el electrodo derecho llega al borde superior de T10 mientras que el izquierdo avanza por la aguja de Tuohy; la imagen lateral muestra la entrada epidural. [[K7 s. 2082–2083]]</li>
</ul>
<h3>Ganglio de la raíz dorsal, nervio periférico y cerebro</h3>
<ul>
<li><b>Ganglio de la raíz dorsal (GRD).</b> Puede ser una alternativa eficaz a la EME en el SDRC de la extremidad inferior y mejorar la tolerancia a la fisioterapia. [[K7 s. 2083]] En el ejemplo del K7 se estimulan T11 derecho y T12 en ambos lados; la aguja de Tuohy entra en el espacio epidural lateral un nivel por debajo del electrodo que sale por el foramen contralateral. [[K7 s. 2084]] Tanto en la EME como en la estimulación del GRD pueden observarse infección, migración y rotura del electrodo. [[K7 s. 2084]]</li>
<li><b>Estimulación nerviosa periférica (ENP).</b> El electrodo se coloca cerca del nervio lesionado por vía percutánea, con o sin ecografía, o bajo visión directa en cirugía. [[K7 s. 2084]] El uso de electrodos menos invasivos, que pueden colocarse y retirarse, con un generador de pulsos externo ha ampliado el campo de aplicación del método. [[K7 s. 2084]]</li>
<li><b>Nervio occipital.</b> La estimulación puede ser útil en la neuralgia occipital y en la cefalea migrañosa. [[K7 s. 2084]] En la imagen anteroposterior del libro, el electrodo derecho está por debajo de la línea nucal y el izquierdo avanza por la aguja introductora. [[K7 s. 2085]]</li>
<li><b>Estimulación cerebral profunda (ECP).</b> Se usa en el dolor oncológico refractario y en el dolor neuropático refractario no maligno. [[K7 s. 2085]] En el dolor nociceptivo, generalmente en pacientes con cáncer o lumbalgia crónica, el objetivo estereotáctico es la sustancia gris periacueductal y periventricular. [[K7 s. 2085]]</li>
<li><b>Objetivo talámico y riesgo.</b> En el dolor neuropático se eligen con frecuencia los núcleos ventral posterolateral y ventral posteromedial del tálamo. [[K7 s. 2085]] La ECP también puede ser útil en los trastornos del movimiento, la cefalea y las enfermedades neuropsiquiátricas; sus complicaciones más graves son la hemorragia intracraneal y la infección. [[K7 s. 2085]]</li>
</ul></section>
<section class="wrap blk ders-sec" id="ag01h-kemik"><h2>Aumento vertebral: ¿dónde se inyecta el cemento?</h2>
<p class="intro">En la fractura vertebral por compresión patológica u osteoporótica, el aumento vertebral con cemento de polimetilmetacrilato (PMMA) puede ser útil. [[K7 s. 2086]]</p>
<div class="viz"><div class="viz-head"><h3>Cifoplastia · Fase previa a la inyección del cemento</h3></div><div data-viz="ag01h_balon">${ag01hResimOkuma('balon')}</div><p class="viz-cap" aria-live="polite"></p></div>
<ul>
<li><b>Vertebroplastia.</b> El cemento se inyecta directamente a través de la aguja del trócar colocada en el objetivo. [[K7 s. 2086]]</li>
<li><b>Cifoplastia.</b> El balón que se hace avanzar por el trócar percutáneo se infla en el cuerpo vertebral y, una vez desinflado, se inyecta cemento en la cavidad formada. [[K7 s. 2086]] En los ejemplos anteroposterior y lateral del libro se ven balones inflados en L2 y, en L3, PMMA en la cavidad de un procedimiento previo con balón bilateral. [[K7 s. 2086]]</li>
<li><b>Kiva.</b> Para aumentar la altura vertebral tras una nueva fractura por compresión, se hace avanzar una espiral en el cuerpo y a través de ella puede colocarse un implante de polieteretercetona (PEEK). [[K7 s. 2086]] En la imagen anteroposterior se observa que la espiral alcanza la anchura adecuada para el implante, la imagen lateral muestra la formación de la cavidad y después puede inyectarse PMMA dentro del implante. [[K7 s. 2086–2087]]</li>
<li><b>Sacroplastia.</b> En la fractura sacra por insuficiencia, el cemento puede ayudar a estabilizarla. [[K7 s. 2086]]</li>
</ul>
<p>La fluoroscopia anteroposterior y lateral facilita inyectar el cemento en el lugar adecuado. [[K7 s. 2086]] La lesión nerviosa directa con el trócar, la hemorragia, la fuga del cemento fuera del hueso y los eventos embólicos son posibles complicaciones. [[K7 s. 2086]]</p>
</section>
<section class="wrap blk ders-sec" id="ag01h-ekip"><h2>Objetivo y método en el tratamiento multidisciplinar</h2>
<p class="intro">Las estrategias de afrontamiento del dolor pueden enseñarse de forma individual o en grupo, y el ejercicio debe formar parte de todo programa de rehabilitación del dolor crónico. [[K7 s. 2087–2088]]</p>
<ul>${AG01H_DALLAR.rehab.map(([ad, , , , metin]) => '<li><b>'+ad+'</b> · '+metin+'</li>').join('')}</ul>
<div class="viz"><div class="viz-head"><h3>Respuesta vascular a la aplicación de calor y frío</h3></div><div data-viz="ag01h_rehab"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">El calibre vascular y la velocidad del flujo se muestran de forma esquemática. [[K7 s. 2088]]</p></div>
<h3>Intervenciones psicológicas</h3>
<ul>
<li><b>Tratamiento cognitivo.</b> La actitud del paciente ante el dolor puede influir en cómo lo percibe, y las actitudes desadaptativas aumentan el sufrimiento y la pérdida de función. [[K7 s. 2087]] La distracción y la visualización mental son estrategias de afrontamiento que se enseñan con frecuencia. [[K7 s. 2087]]</li>
<li><b>Tratamiento conductual (operante).</b> Este enfoque reconoce que la conducta de dolor crónico se moldea por sus propias consecuencias. [[K7 s. 2087]] El libro cita la atención que muestra la pareja como ejemplo de refuerzo positivo capaz de mantener la conducta de dolor. [[K7 s. 2087]] El terapeuta, junto con la familia y el equipo sanitario, apoya las consecuencias que reducen el dolor, que el libro define como refuerzo negativo, y procura reducir los refuerzos positivos que fortalecen la conducta de dolor. [[K7 s. 2087]]</li>
<li><b>Relajación.</b> Se enseña a modificar la respuesta de activación y de aumento del tono simpático que acompaña al dolor; el método más usado es la relajación muscular progresiva. [[K7 s. 2088]]</li>
<li><b>Biorretroalimentación.</b> El paciente aprende a regular una variable fisiológica involuntaria observándola; a medida que desarrolla la habilidad, puede producir una respuesta de relajación y reducir la tensión muscular que aumenta el dolor. [[K7 s. 2088]] Las variables que se monitorizan con más frecuencia son la tensión muscular, mediante electromiografía, y la temperatura, mediante retroalimentación térmica. [[K7 s. 2088]]</li>
<li><b>Hipnosis.</b> En este método, estrechamente relacionado con la biorretroalimentación, se enseña a alejarse de la experiencia dolorosa centrándose en otras sensaciones, sintiendo el dolor en otro lugar y recurriendo a la visualización mental. [[K7 s. 2088]] La eficacia varía notablemente de una persona a otra; quienes más se benefician de las técnicas de relajación son los pacientes con cefalea crónica o enfermedades musculoesqueléticas. [[K7 s. 2088]]</li>
</ul>
<h3>Calor, frío y movimiento en la fisioterapia</h3>
<p>El calor y el frío pueden proporcionar analgesia al aliviar el espasmo muscular, efecto que la teoría de la compuerta puede explicar en parte. [[K7 s. 2088]] El calor reduce la rigidez articular y aumenta el flujo sanguíneo, y el frío puede reducir el edema tisular mediante vasoconstricción. [[K7 s. 2088]]</p>
<ul>
<li><b>Calor superficial.</b> El libro da como ejemplos de calentamiento por contacto las compresas calientes, el baño de parafina y la termoterapia con partículas sólidas en lecho fluidizado; de convección, la hidroterapia; y de radiación, los rayos infrarrojos. [[K7 s. 2088]]</li>
<li><b>Calor profundo.</b> La diatermia por ultrasonidos, onda corta y microondas es más eficaz en los dolores de origen articular y muscular profundo. [[K7 s. 2088]]</li>
<li><b>Frío.</b> Es especialmente eficaz en el dolor por lesión aguda y edema, y puede aliviar el espasmo. [[K7 s. 2088]] Pueden usarse compresas frías, masaje con hielo o un espray refrigerante que contenga cloruro de etilo o fluorometano. [[K7 s. 2088]]</li>
<li><b>Ejercicio gradual.</b> Previene la rigidez articular, la atrofia muscular y las contracturas, que contribuyen al dolor y a la pérdida de función. [[K7 s. 2088]] En el desplazamiento del disco lumbar, los ejercicios de McKenzie son especialmente útiles. [[K7 s. 2088]]</li>
<li><b>Si la fisioterapia previa no fue útil.</b> Se valoran conjuntamente el efecto del método anterior, la adecuación de las sesiones actuales al paciente y el programa de ejercicios domiciliario. [[K7 s. 2088–2089]] En quienes no toleran otros tratamientos, la terapia en el agua puede ser especialmente útil porque aumenta el arco de movimiento y proporciona resistencia continua. [[K7 s. 2089]]</li>
</ul>
<h3>Acupuntura</h3>
<p>Puede ser una opción complementaria en el dolor musculoesquelético crónico y la cefalea. [[K7 s. 2089]] Las agujas se insertan en puntos específicos definidos por los meridianos y se hacen girar o se estimulan con una corriente eléctrica leve; la relación de los puntos de entrada con la anatomía nerviosa clásica no es evidente. [[K7 s. 2089]]</p>
<p>El mecanismo de acción y su lugar en el tratamiento son discutibles; en algunos estudios, el hecho de que la naloxona pueda antagonizar el efecto sugiere una liberación de opioides endógenos. [[K7 s. 2089]]</p>
</section>
<section class="wrap blk ders-sec" id="ag01h-p1"><h2>Part I · Verdadero–falso múltiple</h2><p>Valore cada afirmación de forma independiente.</p>
<div class="viz"><div data-viz="mtf" data-q="ag01h-1"></div></div>
<div class="viz"><div data-viz="mtf" data-q="ag01h-2"></div></div>
<div class="viz"><div data-viz="mtf" data-q="ag01h-3"></div></div></section>
<section class="wrap blk ders-sec" id="ag01h-p2"><h2>Part II · SOE 3–4</h2>
<div class="card soe-soru"><h3>SDRC en la extremidad inferior</h3><p>En un paciente con síndrome de dolor regional complejo en la extremidad inferior, el dolor limita la fisioterapia intensa. [[K7 s. 2081–2083]] ¿Qué métodos de estimulación discutiría? ¿Cómo aprovecharía la mejoría clínica observada durante la prueba?</p></div>
<h3>Esquema de respuesta</h3><ol class="iskelet">
<li>El dolor neuropático de mediación simpática puede responder a la estimulación medular. [[K7 s. 2081]]</li>
<li>Primero, conecte los electrodos epidurales posteriores a un generador de pulsos externo y valore la eficacia en una prueba de 5–7 días. [[K7 s. 2081]]</li>
<li>Que el paciente pueda participar en una fisioterapia más intensa puede justificar prolongar la prueba. [[K7 s. 2082]]</li>
<li>Con una respuesta favorable, comente la opción de un sistema totalmente implantable; la eficacia puede disminuir con el tiempo. [[K7 s. 2082]]</li>
<li>En el SDRC de la extremidad inferior, la estimulación del ganglio de la raíz dorsal también puede mejorar la tolerancia a la fisioterapia. [[K7 s. 2083]] Explique la posibilidad de infección, migración y rotura del electrodo con ambos métodos. [[K7 s. 2084]]</li>
</ol><div class="note"><b>Dibuje / Explique.</b> Dibuje la conexión del electrodo epidural posterior temporal con el generador externo y explique el paso al sistema permanente tras una prueba favorable. [[K7 s. 2081–2082]]</div>
<div class="note plain"><b>Posibles preguntas adicionales.</b> Si se eligiera como objetivo un nervio periférico lesionado, ¿dónde se colocaría el electrodo? [[K7 s. 2084]] ¿Cuáles son las dos ventajas de la terapia en el agua en un paciente que no tolera otros ejercicios? [[K7 s. 2089]]</div></section>
<section class="wrap blk ders-sec" id="ag01h-ozet"><h2>Resumen</h2><ul class="ozet">
<li>Para la administración epidural de corticoides, la selección del paciente se basa en la irritación o compresión de la raíz, y la decisión de repetir, en la duración de la respuesta a la primera infiltración. [[K7 s. 2070–2073]]</li>
<li>En la ablación térmica y la crioneurólisis, la posición puede comprobarse con estimulación motora y sensitiva antes de producir la lesión tisular. [[K7 s. 2076]]</li>
<li>Antes de la neurólisis química, el bloqueo diagnóstico es una oportunidad para valorar tanto la expectativa analgésica como la posible pérdida de función. [[K7 s. 2078]]</li>
<li>El dolor que persiste a pesar de un bloqueo dermatomal suficiente puede sugerir un mecanismo central. [[K7 s. 2080]]</li>
<li>En la prueba de estimulación medular también importa en qué medida el dolor limita la participación en la fisioterapia. [[K7 s. 2081–2082]]</li>
<li>En el aumento vertebral, la distribución del cemento se sigue con imágenes anteroposterior y lateral. [[K7 s. 2086]]</li>
<li>En el dolor crónico, las estrategias de afrontamiento y el ejercicio gradual completan la rehabilitación. [[K7 s. 2087–2088]]</li></ul>
<div data-viz="tamam" data-modul="agri" data-bolum="01h"></div>
<nav class="ders-gec" aria-label="Entre lecciones"><a href="#/dersler/agri/01g">← Bloqueos de la rama medial, transsacro, pudendo y simpáticos</a><a href="#/dersler/agri">Índice →</a></nav></section>`
};
