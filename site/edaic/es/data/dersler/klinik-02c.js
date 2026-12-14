VERI.sorular = VERI.sorular || {};
VERI.sorular['kl02c-1'] = {
  no: 1, kagit: 'Paper B · Anestesia clínica', kok: 'Preparación para la laringoscopia directa y paso del tubo', kaynak: '[[K7 s. 599–602]]',
  onermeler: [
    {t:'Todo paciente que recibe anestesia general necesita intubación traqueal.', d:false, n:'En procedimientos breves y menores, la ventilación con mascarilla o mascarilla laríngea suele ser suficiente. [[K7 s. 599]]'},
    {t:'Si la luz se apaga y vuelve al mover la bombilla del laringoscopio, hay que pensar en un defecto de contacto.', d:true, n:'Un contacto defectuoso interrumpe la luz, mientras que la luz se debilita gradualmente cuando la pila se agota. [[K7 s. 599]]'},
    {t:'La punta de una hoja curva suele colocarse en la vallécula.', d:true, n:'La punta de la hoja curva se sitúa en la vallécula, mientras que la hoja recta levanta directamente la epiglotis. [[K7 s. 602]]'},
    {t:'La firmeza del balón piloto al tacto indica de forma fiable que la presión del balón es adecuada.', d:false, n:'La palpación con el dedo no permite distinguir de forma fiable una presión del balón insuficiente o excesiva. [[K7 s. 602]]'},
    {t:'En la posición de olfateo, la columna cervical inferior está en extensión.', d:false, n:'El soporte de la cabeza produce flexión en la región cervical inferior, y la extensión se da en la articulación atlantooccipital. [[K7 s. 600]]'}
  ]
};
VERI.sorular['kl02c-2'] = {
  no: 2, kagit: 'Paper B · Anestesia clínica', kok: 'Confirmación de la posición del tubo y elección de la estrategia ante las dificultades', kaynak:'[[K7 s. 603–611]]',
  onermeler: [
    {t:'Si no hay gasto cardiaco, puede que no se detecte CO₂ teleespiratorio.', d:true, n:'Si no hay flujo sanguíneo pulmonar, tampoco se obtiene CO₂ teleespiratorio a través del tubo traqueal. [[K7 s. 603]]'},
    {t:'Un capnograma continuo descarta la intubación endobronquial.', d:false, n:'También puede detectarse CO₂ espirado con un tubo que ha avanzado hasta un bronquio. [[K7 s. 603]]'},
    {t:'Un signo precoz de intubación endobronquial puede ser el aumento de la presión inspiratoria máxima.', d:true, n:'Según el libro, el aumento de la presión suele ser la primera pista. [[K7 s. 603]]'},
    {t:'Si se ve la glotis pero no se logra dirigir el tubo, puede usarse una bujía junto con el videolaringoscopio.', d:true, n:'La bujía puede ayudar a pasar el tubo a través de la abertura laríngea visualizada. [[K7 s. 611]]'},
    {t:'Cuando la ventilación con mascarilla también se vuelve difícil, debe continuarse con el mismo intento de intubación fallido.', d:false, n:'En esta situación se pasa de inmediato a métodos alternativos de manejo de la vía aérea. [[K7 s. 606]]'}
  ]
};
VERI.sorular['kl02c-3'] = {
  no: 3, kagit: 'Paper B · Anestesia clínica', kok: 'Vía nasal e intubación con fibroscopio flexible', kaynak:'[[K7 s. 612–616]]',
  onermeler: [
    {t:'El bisel de un tubo nasotraqueal se orienta hacia los cornetes.', d:false, n:'El bisel se orienta lateralmente, en dirección opuesta a los cornetes. [[K7 s. 612]]'},
    {t:'En la técnica nasal a ciegas, el tubo se avanza durante la inspiración en la dirección en que el ruido respiratorio es más intenso.', d:true, n:'En el paciente que respira espontáneamente, los ruidos respiratorios sirven de guía hacia la glotis. [[K7 s. 613]]'},
    {t:'La apertura bucal limitada favorece la vía fibroscópica nasal.', d:true, n:'Cuando la boca no puede abrirse lo suficiente, el broncoscopio flexible puede avanzarse por la nariz. [[K7 s. 614]]'},
    {t:'Mantener el cuerpo del broncoscopio relativamente recto facilita el control de la dirección de la punta.', d:true, n:'Al girar el mango, el extremo distal gira en una medida similar y en el mismo sentido. [[K7 s. 615]]'},
    {t:'En el adulto, antes de retirar el broncoscopio, puede verse que la punta del tubo está 3 cm por encima de la carina.', d:true, n:'El libro describe cómo confirmar la posición final mediante visión directa a esta distancia. [[K7 s. 616]]'}
  ]
};

const KL02C_SEKILLER = {
  oral_res: [
    ['Punta de hoja y vallécula','La punta de la hoja curva se apoya en la vallécula, entre la base de la lengua y la epiglotis. [[K7 s. 602]]'],
    ['Epiglotis','La punta de la hoja curva se coloca en la vallécula, por delante de la epiglotis, mientras que la punta de la hoja recta cubre la epiglotis. [[K7 s. 602]]'],
    ['Cuerdas vocales','El tubo pasa entre las cuerdas vocales abiertas. [[K7 s. 602]]'],
    ['Lengua','La pestaña de la hoja desplaza la lengua hacia la izquierda y abre el campo visual. [[K7 s. 602]]'],
    ['Incisivos sup.','Deje un espacio entre la hoja y los incisivos superiores. [[K7 s. 602]]'],
    ['Mango','El mango se eleva hacia arriba y lejos del paciente, en un plano perpendicular a la mandíbula. [[K7 s. 602]]'],
    ['Entrada del esófago','La faringe se abre al esófago a la altura del cricoides. [[K7 s. 564]]']
  ],
  membran_res: [
    ['Cartílago tiroides','Forma el borde superior de la membrana cricotiroidea. [[K7 s. 568–569]]'],
    ['Membrana cricotiroidea','Se extiende entre los cartílagos tiroides y cricoides. [[K7 s. 568–569]]'],
    ['Cartílago cricoides','La tráquea comienza inmediatamente por debajo de este cartílago. [[K7 s. 569]]'],
    ['Anillos traqueales','Los anillos cartilaginosos sostienen la tráquea por delante. [[K7 s. 569]]'],
    ['Istmo tiroideo','En la ilustración, el tejido entre los dos lóbulos es translúcido. Detrás se ven los anillos cartilaginosos de la tráquea. [[K7 s. 569]]'],
    ['Hueso hioides','En la exploración de la vía aérea se valora la distancia entre el mentón y el hioides. [[K7 s. 628]]'],
    ['Escotadura supraesternal','El balón del tubo puede valorarse mediante palpación a la altura de esta escotadura. [[K7 s. 603–604]]']
  ],
  stile: [
    ['Conector','Encaje firmemente el conector en el tubo para reducir la posibilidad de desconexión del circuito respiratorio. [[K7 s. 599]]'],
    ['Fiador','Tras introducir el fiador en el tubo, dé a la punta forma de palo de hockey. [[K7 s. 599–600]]'],
    ['Curvatura distal','En una laringe anterior, esta curvatura facilita dirigir la punta del tubo hacia la glotis. [[K7 s. 599]]'],
    ['Balón','Infle el balón con una jeringa y retire la jeringa. [[K7 s. 599]] Si se mantiene la presión, el balón y la válvula funcionan. [[K7 s. 599]]'],
    ['Balón piloto','Apretar el balón piloto no permite decidir si la presión aplicada a la mucosa traqueal es segura. [[K7 s. 602]]']
  ],
  pozisyon: [
    ['Apoyo cefálico','Coloque una almohada o un soporte blando bajo el occipucio y eleve la cabeza 5–10 cm sobre la mesa quirúrgica. [[K7 s. 600]]'],
    ['Región cervical inferior','El soporte flexiona la columna cervical inferior. [[K7 s. 600]]'],
    ['Extensión de la cabeza','La posición de olfateo se obtiene cuando a la flexión de la región cervical inferior se añade la extensión en la articulación atlantooccipital. [[K7 s. 600]]']
  ],
  oral: [
    ['Boca','Abra la boca y, sujetando el laringoscopio con la mano izquierda, avance la hoja por el lado derecho de la orofaringe sin tocar los dientes. [[K7 s. 602]] Desplace la lengua hacia la izquierda y hacia arriba con el borde de la hoja para despejar el campo visual al introducir el tubo. [[K7 s. 602]]'],
    ['Epiglotis','Coloque la punta de la hoja curva generalmente en la vallécula; con la hoja recta, levante directamente la epiglotis. [[K7 s. 602]] Con ambas hojas, eleve el mango hacia arriba y lejos del paciente, en un plano perpendicular a la mandíbula, para ver las cuerdas vocales. [[K7 s. 602]]'],
    ['Glotis','Para llevar a la línea de visión una glotis anterior, el operador o su ayudante puede aplicar presión externa sobre la laringe hacia atrás, arriba y a la derecha (BURP). [[K7 s. 602]] Pase la punta del tubo, sujeto con la mano derecha, entre las cuerdas vocales abiertas. [[K7 s. 602]]'],
    ['Balón','Deje el balón más allá de la laringe, en la tráquea superior, y retire la hoja protegiendo los dientes. [[K7 s. 602]] Infle el balón con el mínimo aire que evite la fuga en la ventilación con presión positiva. [[K7 s. 602]]']
  ],
  kontrol: [
    ['Persiste CO₂','La persistencia del CO₂ espirado en respiraciones sucesivas es la confirmación más sólida de la colocación traqueal, pero no descarta que el tubo haya avanzado hasta un bronquio. [[K7 s. 603]]'],
    ['Sin CO₂','Si no hay gasto cardiaco, tampoco se detecta CO₂ teleespiratorio. [[K7 s. 603]] Si no está claro si el tubo está en el esófago o en la tráquea, repita la laringoscopia y compruebe su posición. [[K7 s. 603]]'],
    ['Subió la presión pico','En la intubación endobronquial, el primer cambio llamativo suele ser el aumento de la presión inspiratoria máxima. [[K7 s. 603]]'],
    ['Balón alto','Un balón que se palpa por encima del cartílago cricoides está demasiado alto. [[K7 s. 604]] Que el balón permanezca en la laringe durante mucho tiempo puede causar disfonía posoperatoria y aumenta el riesgo de extubación accidental. [[K7 s. 604]]']
  ],
  asa: [
    ['Con paciente despierto','En el paciente despierto puede planificarse la intubación no invasiva o el acceso invasivo. [[K7 s. 607]] Si el intento no invasivo fracasa, se valoran la cancelación del procedimiento, otras opciones anestésicas y la viabilidad del acceso invasivo. [[K7 s. 607–608]]'],
    ['Basta la mascarilla','Si la intubación fracasa tras la inducción, considere pedir ayuda, volver a la respiración espontánea y despertar al paciente. [[K7 s. 607]] Mientras la ventilación con mascarilla siga siendo adecuada, en la vía no urgente puede intentarse otro método de intubación. [[K7 s. 607–608]] Si en esta vía la ventilación con mascarilla y con DSG también resulta inadecuada, se pasa a la vía urgente. [[K7 s. 607]]'],
    ['No basta la mascarilla','Si la intubación fracasa y la ventilación con mascarilla es inadecuada, pruebe un dispositivo supraglótico (DSG). [[K7 s. 607]] Si se logra una ventilación adecuada con el DSG, se gana tiempo para valorar métodos alternativos de intubación. [[K7 s. 607–608]]'],
    ['Tampoco basta el DSG','Si no puede colocarse el DSG o la ventilación sigue siendo inadecuada, pida ayuda y pase al manejo urgente de la vía aérea. [[K7 s. 607]] Para la ventilación urgente no invasiva se usa el DSG y, si con él tampoco se logra ventilar, se requiere acceso invasivo urgente. [[K7 s. 607–608]]']
  ],
  das: [
    ['Plan A','Ventile con mascarilla, corrija la posición de la cabeza y el cuello, y asegure la preoxigenación y un bloqueo neuromuscular adecuado. [[K7 s. 609]] Ante dificultades, pida ayuda y respete el límite de 3 + 1 intentos en la laringoscopia directa o con videolaringoscopio. [[K7 s. 609]] Valore manipular externamente la laringe, usar una bujía y retirar la presión cricoidea si se está aplicando. [[K7 s. 609]] Mantenga la oxigenación y la anestesia, y confirme el éxito con capnografía. [[K7 s. 609]]'],
    ['Plan B','Comunique al equipo el fracaso de la intubación e intente oxigenar con un DSG de segunda generación. [[K7 s. 609]] Haga como máximo tres intentos en total, cambiando el dispositivo o su tamaño. [[K7 s. 609]] Si se logra ventilar, deténgase y sopese los riesgos. [[K7 s. 609]] Las opciones son despertar al paciente, intubar a través del dispositivo, continuar sin intubación o realizar una traqueostomía o una cricotirotomía. [[K7 s. 609–610]]'],
    ['Plan C','Comunique el fracaso de la ventilación con DSG e intente por última vez la ventilación con mascarilla entre dos personas y con dispositivos auxiliares. [[K7 s. 609]] Si la ventilación con mascarilla es imposible, asegure el bloqueo neuromuscular. [[K7 s. 609]] Si se logra ventilar, despierte al paciente. [[K7 s. 609–610]]'],
    ['Plan D','Declare la situación de «no intubable, no oxigenable» (NINO) y pida ayuda. [[K7 s. 609–610]] Mientras sigue administrando oxígeno al 100% por la vía aérea superior, asegure el bloqueo neuromuscular, ponga el cuello en extensión y proceda a la cricotirotomía con bisturí. [[K7 s. 610–611]]']
  ],
  membran: [
    ['Preparación','Si la intubación y la oxigenación fracasan en un paciente anestesiado y paralizado, pida ayuda para el acceso frontal urgente del cuello. [[K7 s. 610]] En el plan de la DAS del libro, el material necesario es un bisturí del n.º 10, una bujía y un tubo de 6 mm de diámetro interno con balón. [[K7 s. 610–611]] Determine la posición de la membrana cricotiroidea agarrando la laringe con la mano. [[K7 s. 611]]'],
    ['No palpable','Haga una incisión cutánea vertical de 8–10 cm, de caudal a craneal. [[K7 s. 611]] Separe los tejidos de forma roma con los dedos de ambas manos, identifique y fije la laringe, y pase al paso descrito para la membrana palpable. [[K7 s. 611]]'],
    ['Palpable','Haga una incisión transversal a través de la membrana cricotiroidea y gire el bisturí 90° para que el filo mire hacia caudal. [[K7 s. 611]] Deslice la punta curva de la bujía a lo largo de la hoja y colóquela en la tráquea. [[K7 s. 611]]'],
    ['Tubo y control','Deslice sobre la bujía un tubo de 6 mm con balón, previamente lubricado, hasta introducirlo en la tráquea. [[K7 s. 611]] Ventile, infle el balón, confirme la posición del tubo con capnografía y fíjelo. [[K7 s. 611]]']
  ],
  nazal: [
    ['Suelo nasal','Avance el tubo, lubricado con gel hidrosoluble, a lo largo del suelo de la nariz en dirección perpendicular a la cara. [[K7 s. 612]] Tirar del extremo proximal hacia la cabeza ayuda a que el extremo distal siga el suelo. [[K7 s. 612]]'],
    ['Cornete inf.','El tubo pasa por debajo del cornete inferior y su bisel se orienta lateralmente, lejos de los cornetes. [[K7 s. 612]]'],
    ['Punta en orofaringe','Avance el tubo despacio hasta ver la punta en la orofaringe y luego localice con el laringoscopio las cuerdas vocales abiertas. [[K7 s. 612]] La punta suele avanzar directamente; si es necesario, se dirige entre las cuerdas con una pinza de Magill sin dañar el balón. [[K7 s. 612]]']
  ],
  secim: [
    ['Mascarilla difícil','Si se prevé que no se podrá ventilar con mascarilla o si la vía aérea superior está obstruida, se elige la intubación con fibroscopio en paciente despierto. [[K7 s. 614]]'],
    ['Mascarilla fácil','Si se espera una intubación difícil pero la ventilación con mascarilla parece fácil, puede considerarse el intento con fibroscopio bajo anestesia. [[K7 s. 614]] Este enfoque también puede usarse tras una intubación fallida. [[K7 s. 614]]'],
    ['Movilidad cervical','En el traumatismo y en la artritis reumatoide, minimizar el movimiento cervical es una de las razones para elegir el método con fibroscopio. [[K7 s. 614]] En un paciente que no acepta el procedimiento despierto, puede considerarse con el mismo fin la intubación con fibroscopio bajo anestesia. [[K7 s. 614]]'],
    ['Cara o cráneo','La deformidad facial y el traumatismo facial son situaciones adecuadas para el método con fibroscopio. [[K7 s. 614]] En una lesión de la cara o del cráneo se elige la boca como vía de entrada. [[K7 s. 614]]'],
    ['Apertura bucal escasa','Cuando la apertura bucal es escasa, puede preferirse la vía nasal para la intubación con fibroscopio. [[K7 s. 614]]']
  ],
  fob: [
    ['Oxigenación','Puede administrarse oxígeno al canal a través del puerto de aspiración del broncoscopio. [[K7 s. 614]] Este flujo, además de apoyar la oxigenación, puede alejar las secreciones de la punta óptica. [[K7 s. 614]]'],
    ['Pasar las cuerdas','Introduzca el cuerpo lubricado del broncoscopio en la luz del tubo endotraqueal y manténgalo lo más recto posible. [[K7 s. 615]] Así, al girar el mango, la punta distal gira en una medida similar y en el mismo sentido. [[K7 s. 615]] Siguiendo la epiglotis o la glotis que se ven al salir la punta del tubo, pase el broncoscopio entre las cuerdas abiertas. [[K7 s. 615]]'],
    ['Hallar la carina','Avance el broncoscopio hasta que la carina entre en el campo de visión. [[K7 s. 616]] Ver a la vez los anillos traqueales y la carina demuestra que el broncoscopio está en la tráquea. [[K7 s. 616]]'],
    ['Avanzar el tubo','Manteniendo el broncoscopio como guía, avance el tubo sobre él. [[K7 s. 616]] El ángulo cerrado alrededor de los aritenoides y la epiglotis puede impedir el paso. [[K7 s. 616]] Un tubo armado, más flexible lateralmente y con un ángulo distal más amplio, suele reducir esta dificultad. [[K7 s. 616]]'],
    ['Posición final','Antes de retirar el broncoscopio, valore la punta del tubo en la misma imagen que la carina. [[K7 s. 616]] Confirme que, en el adulto, la punta del tubo está 3 cm por encima de la carina. [[K7 s. 616]]']
  ]
};

// Her durumdaki kısa yol SVG'de, ayrıntılı gerekçesi alt yazıda gösterilir.
const KL02C_YOLLAR = {
  oral: [
    ['Hoja por la derecha','Lengua a la izquierda'], ['Punta de hoja en sitio','Se eleva el mango'],
    ['Cuerdas abiertas','El tubo pasa las cuerdas'], ['Balón en tráquea sup.','Inflar hasta sellar']
  ],
  kontrol: [
    ['CO₂ en cada respiración','Comprobar la profundidad por separado'], ['No se detecta CO₂','Valorar el gasto cardiaco y la posición del tubo'],
    ['Subió la presión pico','Valorar avance a un bronquio'], ['Balón sobre el cricoides','Posición intralaríngea']
  ],
  asa: [
    ['Intubación con paciente despierto','Si fracasa, cambiar el plan'], ['Basta la mascarilla','Otro método de intubación'],
    ['No basta la mascarilla','Ventilar con un DSG'], ['Sin oxigenación con DSG','Acceso invasivo urgente']
  ],
  das: [
    ['Mascarilla y laringoscopia','Éxito → capnografía','Fracaso → B'],
    ['Dispositivo supraglótico','Éxito → parar y pensar','Fracaso → C'],
    ['Último intento con mascarilla','Éxito → despertar','NINO → D'],
    ['Acceso frontal urgente del cuello','Cricotirotomía con bisturí','Capnografía y monitorización']
  ],
  membran: [
    ['Declarar NINO y pedir ayuda','Palpar la membrana'], ['Membrana no claramente palpable','Localizar y fijar la laringe'],
    ['Membrana claramente palpable','Bisturí y bujía'], ['Tubo sobre la bujía','Ventilación y capnografía']
  ],
  secim: [
    ['Se prevé mascarilla difícil','Intubación con fibroscopio en paciente despierto'], ['Intubación difícil, mascarilla fácil','Intento bajo anestesia'],
    ['Limitar la movilidad cervical','Bajo anestesia si el paciente rechaza el procedimiento despierto'], ['Traumatismo facial o craneal','Vía oral con fibroscopio'],
    ['Apertura bucal limitada','Vía nasal con fibroscopio']
  ],
  fob: [
    ['Fuente de oxígeno','Canal de aspiración del broncoscopio'], ['Epiglotis o glotis visible','El broncoscopio pasa las cuerdas'],
    ['Anillos traqueales y carina','Broncoscopio en tráquea'], ['Guiado por el broncoscopio','El tubo avanza hacia la tráquea'],
    ['Punta del tubo visible','3 cm por encima de la carina en el adulto']
  ]
};

function kl02cSekil(id, baslik, foot) {
  const icerik = KL02C_SEKILLER[id].map(([ad, metin], i) => {
    const yol = KL02C_YOLLAR[id]?.[i];
    return '<p><b>' + (yol ? yol.join(' → ') : ad) + '</b> · ' + metin + '</p>';
  }).join('');
  return '<div class="viz kl02c-sekil"><div class="viz-head"><h3>' + baslik + '</h3></div><div data-viz="kl02c_' + id + '">' + icerik + '</div><p class="viz-cap" aria-live="polite"></p>' + (foot ? '<p class="viz-foot">' + foot + '</p>' : '') + '</div>';
}

const KL02C_NAV = [
  ['hazirlik','Decisión y preparación'], ['pozisyon','Posición'], ['oral','Vía orotraqueal'],
  ['kontrol','Posición del tubo'], ['asa','Intento fallido'], ['das','Planes de la DAS'],
  ['nazal','Vía nasotraqueal'], ['secim','Elección de la vía con fibroscopio'], ['fob','Avance con el broncoscopio'],
  ['p1','Part I'], ['p2','Part II'], ['ozet','Resumen']
];
SAYFALAR['dersler/klinik/02c'] = {
  grup:'dersler', eyebrow:'Clínica · Capítulo 2 · Lección 02c',
  baslik:'Intubación directa, nasotraqueal y con fibroscopio flexible',
  lede:'Si ve la glotis pero el tubo no pasa, ¿qué cambia? Una vez pasado el tubo, ¿cómo demuestra que está en la tráquea y que su punta permanece a la profundidad correcta?',
  html:`
<nav class="wrap ders-nav" aria-label="En esta lección">${KL02C_NAV.map(([id,ad])=>`<button type="button" data-scroll="kl02c-${id}">${ad}</button>`).join('')}</nav>
<section class="wrap blk ders-sec" id="kl02c-hazirlik"><h2>¿En qué paciente se necesita la intubación?</h2>
<p class="intro">La intubación traqueal es frecuente en la anestesia general, pero el procedimiento conlleva riesgos y no es necesario en todos los pacientes. [[K7 s. 598–599]]</p>
${kl02cSekil('stile','Prepare el tubo con fiador')}
<div class="cols"><div class="card"><h3>Protección y acceso a la vía aérea</h3><p>El riesgo de aspiración, la cirugía que afecta a cavidades corporales y las intervenciones de cabeza y cuello se cuentan entre las indicaciones de intubación. [[K7 s. 599]] En decúbito prono, o cuando la cabeza del paciente se gira en dirección opuesta a la estación de trabajo de anestesia, el acceso a la vía aérea queda limitado y la intubación está indicada. [[K7 s. 599]]</p></div>
<div class="card"><h3>Procedimientos breves y menores</h3><p>En la cistoscopia, la exploración bajo anestesia, la reparación de una hernia inguinal o la cirugía de las extremidades, la mascarilla facial o la mascarilla laríngea (ML) suele ser suficiente. [[K7 s. 599]] El libro señala que el campo de uso de los dispositivos supraglóticos en anestesia se está ampliando. [[K7 s. 599]]</p></div></div>
<h3>En la mesa, antes de la inducción</h3><ul>
<li><b>Tubo endotraqueal (TET).</b> Inspeccione el tubo y complete la comprobación del balón y de la válvula. [[K7 s. 599]] Algunos anestesistas acortan el tubo a una longitud predeterminada para reducir el espacio muerto, la posibilidad de que avance hasta un bronquio o el riesgo de obstrucción por acodamiento. [[K7 s. 599]]</li>
<li><b>Laringoscopio.</b> Fije la hoja elegida al mango y compruebe que la luz se mantiene estable moviendo suavemente la bombilla. [[K7 s. 599]] El parpadeo indica un problema de contacto eléctrico, y el debilitamiento gradual de la luz indica que la pila se está agotando. [[K7 s. 599]]</li>
<li><b>Material de reserva y aspiración.</b> Deben estar al alcance un mango y una hoja de repuesto, un TET de una talla menos que el previsto, un fiador y una bujía de intubación. [[K7 s. 599]] Compruebe que el aspirador funciona para poder eliminar secreciones, sangre o vómito inesperados. [[K7 s. 599]]</li></ul></section>

<section class="wrap blk ders-sec" id="kl02c-pozisyon"><h2>La línea de visión desde la boca hasta la glotis</h2>
<p class="intro">En la laringoscopia directa se desplazan los tejidos blandos de la faringe y se abre una línea de visión directa desde la boca hasta la glotis. [[K7 s. 600]]</p>
${kl02cSekil('pozisyon','Cabeza y cuello en posición de olfateo')}
<p>Ver bien la glotis depende con frecuencia de la posición inicial. [[K7 s. 600]] Para que el operador no fuerce innecesariamente la espalda, la cabeza del paciente debe estar a la altura de la cintura del anestesista o más arriba. [[K7 s. 600]]</p>
<ul><li><b>Preparación para la apnea.</b> Antes de la inducción se realiza de forma rutinaria la preoxigenación. [[K7 s. 601]] En el paciente que no tolera la mascarilla puede omitirse este paso, pero aumenta el riesgo de desaturación rápida tras la apnea. [[K7 s. 601]] En este caso, tras la inducción de la anestesia general y antes de la intubación, se puede preoxigenar al paciente mediante ventilación con bolsa y mascarilla. [[K7 s. 601]] <a href="#/dersler/klinik/02a">Preoxigenación y ventilación con mascarilla</a></li>
<li><b>Protección de los ojos.</b> La anestesia general suprime el reflejo corneal protector. [[K7 s. 602]] Para evitar abrasiones corneales durante la manipulación de la vía aérea, los párpados se cierran con cinta lo antes posible, a menudo tras aplicar pomada oftálmica. [[K7 s. 602]]</li></ul></section>

<section class="wrap blk ders-sec" id="kl02c-oral"><h2>Intubación orotraqueal</h2>
<p class="intro">Cuando la lengua se desplaza hacia la izquierda, el operador puede ver tanto la glotis como el paso del tubo, que avanza con la mano derecha, entre las cuerdas vocales. [[K7 s. 602]]</p>
${kl02cSekil('oral','Desde la entrada de la hoja hasta el inflado del balón','Izquierda: glotis vista por el operador con hoja curva; derecha: posición de la hoja, del BURP y del balón. [[K7 s. 602–603]]')}
${kl02cSekil('oral_res','Posición de la hoja curva en la vallécula')}
<p>No permita que la hoja toque directamente los dientes ni que el labio quede atrapado entre la hoja y los dientes. [[K7 s. 602]] La presión que un balón excesivamente inflado transmite a la mucosa traqueal puede bloquear el flujo sanguíneo capilar y causar daño tisular. [[K7 s. 602]]</p>
<div class="note"><b>Si el paciente está despierto</b><p>Esta secuencia se describe para el paciente inconsciente; los pacientes despiertos y en buen estado general suelen tolerar mal la intubación oral. [[K7 s. 605]] La sedación intravenosa, el espray de anestésico local en la orofaringe, el bloqueo nervioso regional y una comunicación que tranquilice al paciente durante todo el procedimiento facilitan el intento. [[K7 s. 605]]</p></div></section>

<section class="wrap blk ders-sec" id="kl02c-kontrol"><h2>¿Está el tubo en la tráquea y a la profundidad adecuada?</h2>
<p class="intro">Inmediatamente después de la intubación, durante la ventilación manual, ausculte ambos vértices pulmonares y el epigastrio, y vigile al mismo tiempo el trazado del capnograma. [[K7 s. 603–605]]</p>
${kl02cSekil('kontrol','Seleccione un hallazgo y vea qué pregunta responde','Laringe, tráquea y esófago vistos de frente. El capnograma y la barra de presión máxima muestran una tendencia, no un valor numérico. [[K7 s. 603–604]]')}
<p>Ver los anillos traqueales y la carina a través del TET con un broncoscopio también confirma la posición. [[K7 s. 603]] Si el tubo está bien colocado, se fija con esparadrapo o con una cinta de sujeción. [[K7 s. 603]] <a href="#/dersler/fizik/11a">Principio de medida de la capnografía</a></p>
<p>Apretar el balón piloto con una mano mientras con la otra se palpa el balón en la escotadura supraesternal ayuda a volver a comprobar el nivel del tubo. [[K7 s. 603–604]] La posición del tubo también puede documentarse con una radiografía de tórax o con ecografía a pie de cama. [[K7 s. 604]]</p></section>

<section class="wrap blk ders-sec" id="kl02c-asa"><h2>Si el intento fracasa, ¿qué condición ha cambiado?</h2>
<p class="intro">En lugar de repetir el intento fallido en las mismas condiciones, valore si se puede ventilar al paciente y cambie el método del siguiente intento. [[K7 s. 606–608]]</p>
${kl02cSekil('asa','Elección de la vía según la ventilación en el enfoque de la ASA','Algoritmo de la ASA para la vía aérea difícil. Versión simplificada de las ramas con el paciente despierto y tras la inducción. [[K7 s. 607–608]]')}
<p>El esquema de la Sociedad Americana de Anestesiólogos (ASA) recogido en el libro valora primero las dificultades para conseguir la colaboración y el consentimiento del paciente, la ventilación con mascarilla, la colocación del DSG, la laringoscopia, la intubación y el acceso quirúrgico. [[K7 s. 607]] La probabilidad y las consecuencias clínicas de cada dificultad se tienen en cuenta al determinar la estrategia inicial y la de reserva. [[K7 s. 607]]</p>
<p>Valore si conviene realizar el intento con el paciente despierto o tras la inducción, empezar con una técnica invasiva o no invasiva, usar la videolaringoscopia como primera opción y mantener la ventilación espontánea. [[K7 s. 607]] Aproveche en todo el proceso las oportunidades de administrar oxígeno suplementario y confirme con CO₂ espirado la ventilación, la colocación del DSG o la intubación. [[K7 s. 607]]</p>
<ul><li><b>Visión o paso del tubo insuficientes.</b> Corregir la posición, usar un tubo más pequeño, un fiador, otra hoja o un laringoscopio indirecto, optar por la vía nasal y pedir ayuda a otro anestesista son los primeros cambios posibles. [[K7 s. 606]] Si la glotis se ve bien pero no se logra dirigir el tubo, el uso de una bujía junto con el videolaringoscopio suele facilitar el paso. [[K7 s. 611–612]]</li>
<li><b>Intubación alternativa.</b> La videolaringoscopia, otras hojas de laringoscopio, la intubación con fibroscopio, el paso con o sin guía fibroscópica a través de una ML estándar o apta para la intubación, el intercambiador de tubos, el fiador de intubación, el fiador luminoso y la intubación oral o nasal a ciegas son las opciones del esquema. [[K7 s. 608]]</li>
<li><b>Se mantiene la ventilación pero la intubación fracasa.</b> Si las alternativas tampoco dan resultado, se valora recurrir al acceso invasivo, despertar al paciente y volver a prepararlo para intubarlo estando despierto o cancelar la cirugía. [[K7 s. 607–608]] Continuar la cirugía con mascarilla, ML, ML de intubación o tubo laríngeo, la infiltración local o el bloqueo regional son otras opciones. [[K7 s. 607–608]] Estas suelen suponer que la ventilación con mascarilla no planteará problemas y su utilidad puede ser limitada en la vía urgente. [[K7 s. 608]]</li>
<li><b>La ventilación también es difícil.</b> Recurra de inmediato a alternativas como un DSG de segunda generación, la ventilación jet a través de un catéter traqueal percutáneo, la cricotirotomía o la traqueostomía. [[K7 s. 606]] Si se recupera la ventilación con un intento urgente no invasivo, se reconsidera despertar al paciente, la viabilidad de otras opciones o el acceso invasivo. [[K7 s. 607–608]] El esquema de la ASA incluye entre las vías invasivas el acceso quirúrgico y percutáneo, la ventilación jet y la intubación retrógrada. [[K7 s. 608]]</li></ul></section>

<section class="wrap blk ders-sec" id="kl02c-das"><h2>Planes de la DAS en la intubación difícil imprevista</h2>
<p class="intro">El esquema de la Difficult Airway Society (DAS) de 2015 recogido en el libro avanza del plan A al plan D en el adulto manteniendo la oxigenación, en lugar de repetir el método que ha fracasado. [[K7 s. 608–611]]</p>
${kl02cSekil('das','En cada plan, siga el objetivo y la vía de salida','Flujo general de la DAS 2015: la franja de la izquierda muestra que la oxigenación continúa en todos los planes. [[K7 s. 609–611]]')}
${kl02cSekil('membran','Plan D: siguientes pasos según se palpe o no la membrana','Izquierda: esqueleto laríngeo visto de frente; derecha: corte sagital en la línea media. [[K7 s. 610–611]]')}
${kl02cSekil('membran_res','Membrana cricotiroidea en la cara anterior del cuello')}
<p><b>Después del procedimiento.</b> Tras una cricotirotomía, si no hay una urgencia vital inmediata, se pospone la cirugía y se valora con urgencia desde el punto de vista quirúrgico el lugar del procedimiento. [[K7 s. 611]] Planifique el manejo de la vía aérea en el periodo siguiente, vigile las complicaciones y cumplimente el formulario de alerta de vía aérea. [[K7 s. 609]] Informe al paciente cara a cara y por escrito, y envíe una notificación escrita a su médico de atención primaria y al sistema de registro local. [[K7 s. 609]]</p></section>

<section class="wrap blk ders-sec" id="kl02c-nazal"><h2>Intubación nasotraqueal</h2>
<p class="intro">En la vía nasal, antes de la laringoscopia, el TET se avanza por la nariz hasta la nasofaringe y de ahí a la orofaringe. [[K7 s. 612]]</p>
${kl02cSekil('nazal','Trayecto interno desde el suelo de la nariz hasta la orofaringe')}
<ul><li><b>Preparación.</b> Elija y prepare la fosa nasal por la que el paciente respire mejor. [[K7 s. 612]] Las gotas nasales de fenilefrina al 0,5% o al 0,25%, o de tolazolina, reducen el volumen de la mucosa por vasoconstricción. [[K7 s. 612]] En el paciente despierto, se puede aplicar pomada en la fosa nasal con una cánula nasofaríngea untada con pomada de anestésico local, y añadir espray orofaríngeo y bloqueos nerviosos. [[K7 s. 612]]</li>
<li><b>Traumatismo del tercio medio facial.</b> En el traumatismo grave del tercio medio facial, pasar por la nariz un tubo, una cánula o una sonda nasogástrica conlleva riesgo de colocación intracraneal. [[K7 s. 612]] Examine en la tarjeta siguiente el ejemplo radiográfico de una fractura de la base del cráneo. [[K7 s. 613]]</li>
<li><b>Técnica nasal a ciegas.</b> En este método, de uso menos frecuente, el paciente respira espontáneamente. [[K7 s. 613]] Tras aplicar anestesia tópica en la fosa nasal y la faringe, el tubo se pasa por la nasofaringe y se dirige hacia la glotis siguiendo los ruidos respiratorios. [[K7 s. 613]] Donde el ruido se oye con más intensidad, se intenta avanzar el tubo hacia la tráquea durante la inspiración. [[K7 s. 613]]</li></ul><aside class="card"><h3>Caso radiográfico · Fractura de la base del cráneo</h3><p>En la radiografía de K7, un tubo endotraqueal de 7,0 mm atraviesa la lámina cribosa y penetra en la cavidad craneal en un paciente con fractura de la base del cráneo. [[K7 s. 613]] En este ejemplo, lo que cambia la elección de la vía es la lesión de la cara o del cráneo; si se planifica una intubación con fibroscopio, se elige la vía oral. [[K7 s. 613–614]]</p></aside></section>

<section class="wrap blk ders-sec" id="kl02c-secim"><h2>Elección del paciente y de la vía para la intubación con fibroscopio</h2>
<p class="intro">La intubación con fibroscopio flexible puede realizarse en la vía aérea difícil con el paciente despierto o sedado y, en casos seleccionados, también bajo anestesia general. [[K7 s. 613–614]]</p>
<table class="tbl"><thead><tr><th>Situación</th><th>Enfoque con fibroscopio</th></tr></thead><tbody>
<tr><td>Se prevé dificultad de ventilación con mascarilla, vía aérea superior obstruida</td><td>Despierto [[K7 s. 614]]</td></tr>
<tr><td>Intubación fallida o difícil esperada, con ventilación fácil con mascarilla</td><td>Bajo anestesia [[K7 s. 614]]</td></tr>
<tr><td>Minimizar el movimiento del cuello (traumatismo, artritis reumatoide)</td><td>Método con fibroscopio adecuado; bajo anestesia si el paciente rechaza el procedimiento despierto [[K7 s. 614]]</td></tr>
<tr><td>Deformidad o traumatismo facial</td><td>Método con fibroscopio adecuado [[K7 s. 614]]</td></tr>
<tr><td>Lesión de la cara o del cráneo</td><td>Vía oral [[K7 s. 614]]</td></tr>
<tr><td>Apertura bucal limitada</td><td>Vía nasal [[K7 s. 614]]</td></tr></tbody></table>
${kl02cSekil('secim','Determine el enfoque seleccionando la situación clínica','Luces de la vía aérea vistas de lado: las vías nasal y oral confluyen en la faringe, con las vértebras cervicales detrás. [[K7 s. 614]]')}
<p>La obstrucción de la vía aérea superior por angioedema o por una masa tumoral es uno de los ejemplos en que este método resulta especialmente adecuado. [[K7 s. 614]] Explique al paciente en la entrevista de consentimiento informado por qué es necesario intubarlo mientras está despierto. [[K7 s. 614]] Planificar con antelación la preparación evita prolongar innecesariamente el tiempo de anestesia previo a la cirugía. [[K7 s. 614]]</p>
<p>Anestesie la vía aérea con espray de anestésico local y aplique la sedación que tolere el paciente. [[K7 s. 614]] La ventaja de la dexmedetomidina es que proporciona sedación preservando la respiración. [[K7 s. 614]]</p></section>

<section class="wrap blk ders-sec" id="kl02c-fob"><h2>Avance del broncoscopio y del tubo</h2>
<p class="intro">Con el fibrobroncoscopio flexible (FBC), compruebe primero que está dentro de la tráquea y luego compruebe la posición del tubo respecto a la carina tras avanzarlo sobre el broncoscopio. [[K7 s. 615–616]]</p>
${kl02cSekil('fob','Secuencia de confirmación desde la punta óptica hasta la punta del tubo','Izquierda: tráquea vista de frente, con el broncoscopio y el TET sobre él; derecha: sección e imagen del broncoscopio. [[K7 s. 598, 615–616]]')}
<div class="cols"><div class="card"><h3>Oxígeno en la entrada nasal</h3><p>Prepare ambas fosas nasales con un espray vasoconstrictor y determine por cuál respira con más facilidad el paciente. [[K7 s. 614]] Como alternativa al oxígeno por el canal del broncoscopio, puede colocarse en la otra fosa nasal una cánula nasofaríngea ancha, por ejemplo de 36 Fr. [[K7 s. 614]]</p>
<p>El circuito respiratorio puede conectarse directamente a esta cánula para administrar oxígeno al 100% durante la laringoscopia. [[K7 s. 614]] En el paciente inconsciente y sin respiración espontánea, puede intentarse la ventilación por una sola cánula nasal con la boca cerrada. [[K7 s. 614]] La adecuación de la ventilación y de la oxigenación debe confirmarse con capnografía y pulsioximetría. [[K7 s. 615]]</p></div>
<div class="card"><h3>Si se pierde la imagen</h3><p>Que un ayudante empuje la mandíbula hacia delante o aplique presión cricoidea puede mejorar la imagen en los casos difíciles. [[K7 s. 616]] Sujetar la lengua con una gasa y tirar de ella hacia delante también ayuda a abrir el campo de visión. [[K7 s. 616]] El intento oral con fibroscopio sigue una secuencia similar; las cánulas orofaríngeas guían el broncoscopio hacia la glotis y reducen la obstrucción del campo visual por la lengua. [[K7 s. 616]]</p></div></div></section>

<section class="wrap blk ders-sec" id="kl02c-p1"><h2>Part I · Verdadero–falso múltiple</h2><p>Valore cada afirmación por separado.</p>
<div class="viz"><div data-viz="mtf" data-q="kl02c-1"></div></div><div class="viz"><div data-viz="mtf" data-q="kl02c-2"></div></div><div class="viz"><div data-viz="mtf" data-q="kl02c-3"></div></div></section>
<section class="wrap blk ders-sec" id="kl02c-p2"><h2>Part II · SOE 3 · Anestesia clínica</h2>
<div class="card soe-soru"><h3>Pregunta inicial</h3><p>Prevé que la ventilación con mascarilla será difícil en un paciente con una masa tumoral en la vía aérea superior. [[K7 s. 614]] ¿Cómo planifica la intubación, cómo mantiene la visión y cómo confirma la posición final del tubo?</p></div>
<h3>Esquema de respuesta</h3><ol class="iskelet"><li>Justifique la elección de la intubación con fibroscopio en paciente despierto por la obstrucción de la vía aérea superior y la dificultad de ventilación prevista, y explique la entrevista de consentimiento. [[K7 s. 614]]</li>
<li>Elija la vía de entrada teniendo en cuenta la apertura bucal y las lesiones de la cara o del cráneo. [[K7 s. 614]]</li>
<li>Explique la anestesia tópica, la sedación tolerada y la importancia de preservar la respiración. [[K7 s. 614]]</li>
<li>Describa cómo puede administrarse el oxígeno por el canal del broncoscopio, el uso alternativo de la fosa nasal contralateral en la entrada nasal y la monitorización. [[K7 s. 614–615]]</li>
<li>Mantenga el cuerpo del broncoscopio relativamente recto, pase las cuerdas y localice los anillos traqueales y la carina. [[K7 s. 615–616]]</li>
<li>Tras avanzar el tubo sobre el broncoscopio, compruebe que en el adulto la punta está 3 cm por encima de la carina y retire el broncoscopio. [[K7 s. 616]]</li></ol>
<div class="note"><b>Dibuje/Explique.</b> Marque por separado las puntas del broncoscopio y del tubo, y explique en qué dos fases se toma la carina como referencia. [[K7 s. 616]]</div>
<div class="note plain"><b>Preguntas adicionales.</b> Si la lengua tapa la visión, ¿qué pide a su ayudante? [[K7 s. 616]] Si el tubo se atasca en el aritenoides, ¿qué característica del tubo armado ayuda? [[K7 s. 616]] Con un capnograma continuo, ¿por qué se comprueba además por separado la profundidad del tubo? [[K7 s. 603]]</div></section>
<section class="wrap blk ders-sec" id="kl02c-ozet"><h2>Resumen</h2><ul class="ozet">
<li>La decisión de intubar tiene en cuenta conjuntamente el riesgo de aspiración, la localización de la cirugía y el acceso a la vía aérea durante el procedimiento. [[K7 s. 599]]</li>
<li>La posición de olfateo combina la flexión de la región cervical inferior mediante un apoyo cefálico con la extensión de la articulación atlantooccipital. [[K7 s. 600]]</li>
<li>Un capnograma continuo apoya la colocación traqueal, pero también puede verse con un tubo que ha avanzado hasta un bronquio. [[K7 s. 603]]</li>
<li>Tras un intento fallido, la ventilación y la oxigenación determinan para qué alternativa hay tiempo. [[K7 s. 606–611]]</li>
<li>El trayecto del tubo nasal discurre por debajo del cornete inferior, a lo largo del suelo de la nariz. [[K7 s. 612]]</li>
<li>En el método con fibroscopio, la carina sirve primero para confirmar la posición del broncoscopio y después la profundidad de la punta del TET. [[K7 s. 616]]</li></ul>
<div data-viz="tamam" data-modul="klinik" data-bolum="02c"></div>
<nav class="ders-gec" aria-label="Entre lecciones"><a href="#/dersler/klinik/02b">← Dispositivos supraglóticos para la vía aérea, laringoscopios y videolaringoscopia</a><a href="#/dersler/klinik/02d">Siguiente: Vía aérea quirúrgica, extubación, complicaciones y manejo de la vía aérea difícil →</a></nav></section>`
};
