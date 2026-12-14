VERI.sorular = VERI.sorular || {};
VERI.sorular['kl03h-1'] = {
  no: 1, kok: 'Circulación tras el trasplante cardiaco', kagit: 'Paper B · Clínica', kaynak: '[[K7 s. 790–792]]',
  onermeler: [
    { t: 'En el injerto se pierde la autorregulación coronaria.', d: false, n: 'La autorregulación coronaria se conserva tras el trasplante. [[K7 s. 791]]' },
    { t: 'La frecuencia cardiaca en reposo puede ser de 100–120 lpm.', d: true, n: 'La pérdida de la influencia vagal eleva la frecuencia en reposo. [[K7 s. 790]]' },
    { t: 'La efedrina es más eficaz que los vasopresores de acción directa.', d: false, n: 'La efedrina es menos eficaz porque las terminaciones nerviosas del miocardio carecen de depósito de catecolaminas. [[K7 s. 791]]' },
    { t: 'El infarto de miocardio en el injerto puede cursar de forma silente.', d: true, n: 'Debido a la denervación, la isquemia y el infarto son casi siempre silentes. [[K7 s. 791]]' },
    { t: 'La insuficiencia del ventrículo derecho aumenta el flujo del dispositivo de asistencia del ventrículo izquierdo.', d: false, n: 'Si disminuye el llenado del corazón izquierdo, el flujo de la bomba puede caer. [[K7 s. 792]]' }
  ]
};
VERI.sorular['kl03h-2'] = {
  no: 2, kok: 'Síncope y trastorno de la conducción', kagit: 'Paper B · Clínica', kaynak: '[[K7 s. 796–798]]',
  onermeler: [
    { t: 'En la disfunción del nodo sinusal, el ECG inicial puede ser normal.', d: true, n: 'Si la pausa o el bloqueo de salida son intermitentes, pueden no verse en el registro inicial de 12 derivaciones. [[K7 s. 796]]' },
    { t: 'En el bloqueo de Mobitz I, el PR se alarga antes de la onda P no conducida.', d: true, n: 'El intervalo PR se prolonga progresivamente hasta que una onda P no va seguida de un complejo QRS. [[K7 s. 797]]' },
    { t: 'El bloqueo de Mobitz II suele limitarse al nodo AV.', d: false, n: 'El bloqueo se localiza casi siempre en el haz de His o por debajo. [[K7 s. 797]]' },
    { t: 'Durante la anestesia con agentes volátiles puede haber disociación AV sin bloqueo AV.', d: true, n: 'El enlentecimiento sinusal o la aceleración del ritmo de la unión pueden provocar esta disociación. [[K7 s. 798]]' },
    { t: 'La prolongación del intervalo PR establece con certeza la localización del bloqueo en el ECG de superficie.', d: false, n: 'El bloqueo de primer grado puede originarse en distintos niveles entre la aurícula y el sistema de His–Purkinje distal. [[K7 s. 797]]' }
  ]
};
VERI.sorular['kl03h-3'] = {
  no: 3, kok: 'Control perioperatorio del marcapasos', kagit: 'Paper B · Clínica', kaynak: '[[K7 s. 799–802]]',
  onermeler: [
    { t: 'Ver la espícula ventricular del marcapasos confirma la perfusión arterial.', d: false, n: 'Tras cada espícula hay que comprobar por separado el complejo QRS y el pulso arterial palpable. [[K7 s. 801]]' },
    { t: 'En los electrodos transvenosos, la corriente umbral suele ser inferior a 2 mA.', d: true, n: 'El umbral es la corriente más baja del electrodo que despolariza el miocardio. [[K7 s. 800]]' },
    { t: 'La hiperpotasemia puede causar pérdida de captura ventricular.', d: true, n: 'Tanto el potasio alto como el bajo pueden modificar el umbral de despolarización del electrodo. [[K7 s. 801]]' },
    { t: 'Con el electrocauterio, la onda de pulso arterial debe vigilarse de forma continua.', d: true, n: 'Como la señal del electrocauterio puede inhibir la estimulación del marcapasos, hay que confirmar que persiste la perfusión. [[K7 s. 801]]' },
    { t: 'Por lo general, debe determinarse la respuesta del marcapasos permanente al imán antes de la cirugía.', d: true, n: 'En algunos dispositivos, sobre todo durante el electrocauterio, el efecto del imán puede ser impredecible. [[K7 s. 802]]' }
  ]
};

(() => {
  const nav = [
    ['greft', 'Corazón trasplantado'], ['destek', 'Asistencia ventricular'], ['vaka', 'Caso de síncope'],
    ['iletim', 'ECG y bloqueo'], ['zaman', 'Decisión quirúrgica'], ['elektrot', 'Estimulación temporal'],
    ['mod', 'Modos del marcapasos'], ['izlem', 'Control del marcapasos'], ['ariza', 'Pérdida de estimulación'],
    ['p1', 'Part I'], ['p2', 'Part II'], ['ozet', 'Resumen']
  ];
  // Şekil kurulmadan da bütün dallar ve kaynakları okunabilir.
  const sekil = (id, baslik, dallar) => `<figure class="viz kl03h-sekil"><div class="viz-head"><h3>${baslik}</h3></div>
    <div data-viz="kl03h_${id}">${dallar.map(([ad, metin]) => `<p><b>${ad}</b> <span>${metin}</span></p>`).join('')}</div>
    <figcaption class="viz-cap" aria-live="polite"></figcaption></figure>`;
  SAYFALAR['dersler/klinik/03h'] = {
    grup: 'dersler', eyebrow: 'Anestesia clínica · Capítulo 3 · Lección 03h',
    baslik: 'Anestesia en el paciente con trasplante cardiaco y evaluación perioperatoria del síncope',
    lede: '¿Cómo responde el corazón trasplantado a la hipotensión? ¿Cómo modifican el plan anestésico los antecedentes de síncope y un PR largo en una paciente que llega con fractura de cadera?',
    html: `
<nav class="wrap ders-nav" aria-label="En esta lección">${nav.map(([id, ad]) => `<button type="button" data-scroll="kl03h-${id}">${ad}</button>`).join('')}</nav>
<section class="wrap blk ders-sec" id="kl03h-greft"><h2>¿Cómo responde el corazón trasplantado a los cambios de carga?</h2>
<p class="intro">En el corazón trasplantado, la formación y la conducción del impulso son normales, pero la denervación completa elimina los efectos autonómicos directos. [[K7 s. 790]]</p>
${sekil('greft','Cambie la condición y observe la respuesta del injerto', [
  ['Reposo','Al perderse la influencia vagal, la frecuencia en reposo es relativamente alta (100–120 lpm), mientras que el gasto cardiaco suele situarse en el límite inferior del rango normal. [[K7 s. 790]]'],
  ['Ejercicio','Como las fibras simpáticas están seccionadas, el gasto cardiaco solo aumenta cuando se elevan las catecolaminas circulantes y lo hace con relativa lentitud. [[K7 s. 790]] Por el aumento de la densidad de receptores, la respuesta a estas catecolaminas puede ser normal o incluso mayor. [[K7 s. 790]]'],
  ['Llenado','Se conserva la relación de Starling entre el volumen telediastólico y el gasto cardiaco, por lo que el injerto se considera dependiente de la precarga. [[K7 s. 790–791]]'],
  ['Vasodilatación','Como no aparece taquicardia refleja cuando los vasos se dilatan rápidamente, el paciente puede ser especialmente sensible a este cambio. [[K7 s. 791]]']
])}
<p>A medida que aumenta la frecuencia de trasplantes y se prolonga la supervivencia posterior, estos pacientes se ven con más frecuencia en el quirófano. [[K7 s. 790]] En el periodo temprano puede ser necesaria una exploración mediastínica o un retrasplante; más tarde, la incisión y el drenaje de un foco infeccioso, cirugía ortopédica u otra cirugía. [[K7 s. 790]]</p>
<h3>Antes de la cirugía, evalúe el injerto y los efectos del tratamiento</h3><ul>
<li><b>Función del injerto y rechazo.</b> Las arritmias en los primeros 6 meses o, con el tiempo, la menor tolerancia al ejercicio por el deterioro del rendimiento miocárdico pueden anunciar el rechazo. [[K7 s. 791]] En el seguimiento es habitual la ecocardiografía periódica; el método más fiable es la biopsia endomiocárdica. [[K7 s. 791]]</li>
<li><b>Circulación coronaria.</b> La autorregulación coronaria se conserva, pero es frecuente la aterosclerosis acelerada, que limita la vida del injerto. [[K7 s. 791]] Como la denervación hace que la isquemia y el infarto sean casi siempre silentes, se requiere una evaluación periódica que incluya la angiografía. [[K7 s. 791]]</li>
<li><b>Inmunosupresión.</b> Pueden usarse ciclosporina, tacrolimus y prednisona. [[K7 s. 791]] Deben buscarse nefrotoxicidad, supresión de la médula ósea, hepatotoxicidad, infecciones oportunistas y osteoporosis. [[K7 s. 791]] La hipertensión y la retención de líquidos son frecuentes y a menudo requieren un diurético y un inhibidor de la enzima convertidora de angiotensina (IECA). [[K7 s. 791]]</li></ul>
<details><summary>Si disminuye la tolerancia al ejercicio, ¿qué dos problemas del injerto hay que considerar?</summary><p>Si el paciente ya no puede mantener un esfuerzo que antes toleraba, la disminución progresiva del rendimiento miocárdico puede sugerir rechazo. [[K7 s. 791]] Por otro lado, la isquemia causada por la aterosclerosis acelerada de las coronarias del injerto puede avanzar sin que el paciente la perciba ni la comunique. [[K7 s. 791]] Por ello, la ecocardiografía y, si es necesario, la biopsia para el rechazo, y la evaluación angiográfica para la enfermedad coronaria responden a preguntas clínicas distintas. [[K7 s. 791]]</p></details>
<h3>Durante la anestesia</h3><ul>
<li>Se ha usado con éxito casi cualquier técnica, incluida la anestesia regional; se busca mantener la precarga normal o alta. [[K7 s. 791]] <a href="#/dersler/fizyoloji/30">Estudie la relación de Starling →</a></li>
<li>Como las terminaciones nerviosas del miocardio carecen de depósito de catecolaminas, los vasopresores indirectos como la efedrina son menos eficaces que los agentes de acción directa. [[K7 s. 791]] Debe tenerse preparada una perfusión de adrenalina o de isoprenalina, hoy difícil de conseguir, por si hay que aumentar la frecuencia cardiaca. [[K7 s. 791]] Los betabloqueantes solo deben usarse con mucha cautela. [[K7 s. 791]]</li>
<li>Se necesita monitorización electrocardiográfica para detectar isquemia. [[K7 s. 791]] En el ECG suelen verse dos series de ondas P, una originada en el nodo sinusal del donante y otra en el del receptor, que se deja in situ. [[K7 s. 791]] Aunque el nodo del receptor pueda responder a estímulos autonómicos, no determina la función del injerto. [[K7 s. 791]]</li>
<li>En cirugía mayor debe monitorizarse la presión arterial de forma directa, con una asepsia estricta al colocar la línea arterial. [[K7 s. 791–792]]</li></ul></section>

<section class="wrap blk ders-sec" id="kl03h-destek"><h2>Del ventrículo derecho a la bomba de asistencia</h2>
<p class="intro">El ventrículo derecho del corazón recién trasplantado puede no ser capaz de vencer la resistencia vascular pulmonar. [[K7 s. 792]] Si aparece insuficiencia ventricular derecha perioperatoria, pueden ser necesarios óxido nítrico inhalado, inotrópicos y, a veces, un dispositivo de asistencia del ventrículo derecho. [[K7 s. 792]]</p>
${sekil('lvad','Siga el recorrido de la sangre en el dispositivo de asistencia del ventrículo izquierdo',[
  ['Entrada apical','El dispositivo toma la sangre oxigenada del vértice del ventrículo izquierdo. [[K7 s. 792–793]]'],
  ['Bomba','El dispositivo de asistencia del ventrículo izquierdo (DAVI) impulsa la sangre hacia delante con flujo no pulsátil. [[K7 s. 792]]'],
  ['Conexión aórtica','La sangre que sale de la bomba llega a la aorta y se restablece el aporte de sangre a los tejidos. [[K7 s. 792–793]]']
])}
<p>Como el número de corazones disponibles para trasplante es limitado, el uso del DAVI va en aumento. [[K7 s. 792]] Para prevenir la trombosis de la bomba se necesita anticoagulación. [[K7 s. 792]]</p>
<p><b>Cuando disminuye el flujo, evalúe el llenado.</b> Para que la sangre que la bomba debe impulsar llegue al corazón izquierdo, la función del corazón derecho debe estar conservada. [[K7 s. 792]] La hipovolemia, la hipertensión pulmonar o la insuficiencia cardiaca derecha pueden reducir el llenado del corazón izquierdo y, con ello, el flujo del dispositivo. [[K7 s. 792]]</p>
<details><summary>¿Por qué puede disminuir el flujo con la bomba en funcionamiento?</summary><p>Esta vez lea la figura de la salida hacia atrás. La cantidad de sangre que se puede enviar a la aorta depende de cuánta sangre llega desde el ventrículo izquierdo a la entrada apical del dispositivo. [[K7 s. 792]] Si el corazón derecho no envía suficiente sangre a la circulación pulmonar, el llenado del lado izquierdo puede disminuir, lo que puede manifestarse como un flujo bajo en el dispositivo. [[K7 s. 792]] La hipovolemia y la hipertensión pulmonar son también distintos puntos de partida de este mismo camino hacia un llenado insuficiente. [[K7 s. 792]]</p></details>
<p>De la atención de los pacientes con DAVI que acuden a cirugía no cardiaca suelen encargarse anestesistas cardiacos que conocen el funcionamiento del dispositivo y tienen experiencia en ecocardiografía perioperatoria avanzada. [[K7 s. 792]]</p></section>

<section class="wrap blk ders-sec" id="kl03h-vaka"><h2>Caso · El último instante antes de la caída</h2>
<div class="kl03h-vaka"><p>Una mujer de 71 años acude para la reducción abierta y fijación interna de una fractura de cadera izquierda. [[K7 s. 793–794]] Hace unos días tuvo dos episodios de mareo. [[K7 s. 794]] Recuerda que hoy estaba de pie cepillándose los dientes en el baño y que luego despertó en el suelo con dolor de cadera. [[K7 s. 794]]</p><p><b>ECG</b> · Ritmo sinusal, PR 220 ms y bloqueo de rama derecha. [[K7 s. 794]]</p></div>
<div class="tbl-wrap"><table class="tbl"><thead><tr><th>Grupo</th><th>Causas de síncope</th></tr></thead><tbody>
<tr><th>Arritmia</th><td>Taquiarritmia (por lo general &gt;180 lpm), bradiarritmia (por lo general &lt;40 lpm) [[K7 s. 794]]</td></tr>
<tr><th>Eyección del ventrículo izquierdo</th><td>Estenosis aórtica, miocardiopatía hipertrófica, infarto de miocardio masivo, mixoma auricular [[K7 s. 794]]</td></tr>
<tr><th>Gasto del ventrículo derecho</th><td>Tetralogía de Fallot, hipertensión pulmonar primaria, embolia pulmonar, estenosis de la válvula pulmonar [[K7 s. 794–795]]</td></tr>
<tr><th>Ambos ventrículos</th><td>Taponamiento cardiaco, infarto de miocardio masivo [[K7 s. 795]]</td></tr>
<tr><th>Reflejo aumentado</th><td>Reflejo vasodepresor (síncope vasovagal), hipersensibilidad del seno carotídeo, neuralgias [[K7 s. 795]]</td></tr>
<tr><th>Hipotensión postural</th><td>Hipovolemia, simpatectomía, disfunción autonómica [[K7 s. 795]]</td></tr>
<tr><th>Otras</th><td>Maniobra de Valsalva prolongada, enfermedad cerebrovascular, convulsiones [[K7 s. 795]]</td></tr>
<tr><th>Metabólicas</th><td>Hipoxia, hipocapnia marcada, hipoglucemia [[K7 s. 795]]</td></tr></tbody></table></div>
${sekil('senkop','Elija dónde se altera la circulación',[
  ['Ritmo','El síncope cardiaco suele deberse a una arritmia súbita que reduce de forma brusca el gasto cardiaco y altera la perfusión cerebral. [[K7 s. 794]]'],
  ['Bomba','Aunque el ritmo no se altere, puede fallar la eyección del ventrículo izquierdo, el gasto del ventrículo derecho o la función de ambos ventrículos. [[K7 s. 794–795]]'],
  ['Reflejo y postura','Los dos grandes grupos de causas no cardiacas son el aumento de los reflejos y la hipotensión postural. [[K7 s. 795]]'],
  ['Otras causas','La maniobra de Valsalva, la enfermedad cerebrovascular, las convulsiones y las causas metabólicas también entran en el diagnóstico diferencial. [[K7 s. 795]]']
])}
<p>Un antecedente de síncope en edad avanzada debe hacer pensar en una arritmia y en una cardiopatía estructural subyacente. [[K7 s. 794]] La arritmia puede aparecer sola, pero ambas situaciones coexisten con frecuencia. [[K7 s. 794]] El mareo y el presíncope pueden ser signo de un deterioro más leve de la perfusión cerebral. [[K7 s. 794]]</p>
<details><summary>¿Qué detalle de los antecedentes del caso cambia la evaluación?</summary>
<p>La paciente no describe solo el dolor causado por la fractura: no recuerda lo que ocurrió entre el último momento en que estaba de pie y el momento en que recuperó la conciencia en el suelo. [[K7 s. 794]] Junto con los dos episodios previos de mareo, estos antecedentes justifican buscar un trastorno del ritmo que reduzca transitoriamente el gasto cardiaco. [[K7 s. 794]] Que el ECG al ingreso muestre ritmo sinusal no descarta una bradiarritmia intermitente. [[K7 s. 795–796]]</p></details>
<h3>¿De dónde procede el ritmo lento?</h3>
<p>Puede alterarse la formación del impulso en el nodo sinusal, o el impulso puede retrasarse o interrumpirse en cualquier nivel entre el nodo sinusal y el sistema de His–Purkinje distal. [[K7 s. 795]]</p>
<ul><li><b>Causas reversibles.</b> Se investigan el tono vagal anormal, las alteraciones electrolíticas, la toxicidad farmacológica, la hipotermia y la isquemia miocárdica. [[K7 s. 795]]</li>
<li><b>Trastorno permanente.</b> Puede ser intermitente al principio; refleja una alteración aislada del sistema de conducción o una cardiopatía subyacente, por lo general hipertensiva, coronaria o valvular. [[K7 s. 795]]</li></ul>
<p><b>Paro sinusal y bloqueo de salida.</b> El primero es una interrupción de la producción de impulsos por el nodo; el segundo, la imposibilidad intermitente de que el impulso generado se conduzca al tejido circundante. [[K7 s. 796]] El ECG inicial de 12 derivaciones puede ser normal. [[K7 s. 796]] Los síntomas suelen aparecer cuando la pausa supera los 3 segundos o cuando la frecuencia ventricular efectiva cae por debajo de 40 lpm. [[K7 s. 796]]</p>
<ul><li><b>Síntomas.</b> Pueden verse mareo intermitente, síncope, confusión, fatiga o disnea. [[K7 s. 796]]</li>
<li><b>¿En qué condiciones se manifiesta la enfermedad?</b> Los betabloqueantes, los antagonistas del calcio, la digoxina o la quinidina pueden desenmascarar una disfunción sintomática del nodo sinusal (síndrome del seno enfermo). [[K7 s. 796]]</li>
<li><b>Síndrome de taquicardia–bradicardia.</b> A una taquiarritmia paroxística, por lo general aleteo auricular o fibrilación auricular, le sigue una pausa sinusal o una bradicardia. [[K7 s. 796]] Una posible explicación es que el nodo sinusal, suprimido por la taquiarritmia, no recupera de inmediato su automatismo normal. [[K7 s. 796]]</li></ul></section>

<section class="wrap blk ders-sec" id="kl03h-iletim"><h2>¿Qué QRS sigue a cada onda P?</h2>
<p class="intro">La importancia de un trastorno de la conducción depende del nivel del bloqueo, de la probabilidad de progresión a bloqueo completo y de que un foco más distal pueda proporcionar un ritmo de escape estable y suficiente (>40 lpm). [[K7 s. 796]]</p>
${sekil('blok','Observe los mismos impulsos auriculares en distintos bloqueos', [
  ['Primer grado','Cada P se conduce al ventrículo, pero el intervalo PR supera los 200 ms. [[K7 s. 796–797]] Como el retraso puede estar en cualquier punto entre la aurícula y el sistema de His–Purkinje distal, el ECG de superficie por sí solo no indica su localización. [[K7 s. 797]]'],
  ['Mobitz I','En el bloqueo de segundo grado, algunos impulsos auriculares no consiguen despolarizar el ventrículo. [[K7 s. 796]] En el Mobitz I, el PR se alarga progresivamente y, al final, tras una onda P no se genera QRS. [[K7 s. 797]] El bloqueo suele estar en el nodo AV, puede aparecer por intoxicación digitálica o isquemia miocárdica y rara vez progresa a bloqueo completo. [[K7 s. 797]]'],
  ['Mobitz II','De forma intermitente una onda P no se conduce al ventrículo, pero antes el PR no se alarga progresivamente. [[K7 s. 797]] El QRS suele ser ancho y el bloqueo está casi siempre en el haz de His o por debajo. [[K7 s. 797]] La progresión a bloqueo completo es frecuente, sobre todo tras un infarto anteroseptal agudo. [[K7 s. 797]]'],
  ['Bloqueo completo','En el bloqueo de tercer grado ninguno de los impulsos auriculares llega al ventrículo, y las aurículas y los ventrículos funcionan de forma independiente. [[K7 s. 797]]']
])}
<p class="viz-foot">Arriba, la tira de ECG; abajo, el diagrama de escalera: A representa la aurícula, AV el intervalo de conducción y V el ventrículo; la línea discontinua que termina en una barra es el impulso no conducido. [[K7 s. 796–797]] Los intervalos de tiempo son esquemáticos. [[K7 s. 797]]</p>
<h3>Ritmo de escape y anchura del QRS</h3>
${sekil('kacis','Cuando se interrumpe la conducción, ¿quién mantiene el ritmo ventricular?', [
  ['Bloqueo suprahisiano','Aunque el impulso auricular no llegue al haz de His, un haz de His intacto puede asumir el ritmo del corazón. [[K7 s. 796]] Si el impulso se propaga desde ahí por las vías intraventriculares normales, el QRS conserva su forma habitual en el ECG de superficie. [[K7 s. 796]]'],
  ['Bloqueo a nivel del His','Si el bloqueo incluye también el haz de His, un foco más distal inicia la despolarización de los ventrículos y el QRS se ensancha. [[K7 s. 797–798]] En ese caso, en la evaluación clínica importa si el ritmo de escape es lo bastante rápido y estable para mantener la circulación. [[K7 s. 796]]'],
  ['Solo se sabe que el QRS es ancho','El mismo hallazgo de superficie tiene otra explicación: con el haz de His intacto, el impulso puede encontrar más abajo un bloqueo en la rama derecha o izquierda. [[K7 s. 798]] Por eso, a partir de un QRS ancho no podemos afirmar con certeza que el foco de escape esté por debajo del haz de His. [[K7 s. 796–798]]']
])}
<ul><li><b>Escape desde el haz de His.</b> El foco más bajo capaz de proporcionar un ritmo estable suele ser el haz de His (por lo general 40–60 lpm). [[K7 s. 796]] Si el bloqueo está más arriba y la conducción distal está intacta, el foco hisiano puede mantener el ritmo con un QRS normal. [[K7 s. 796]] En el bloqueo completo a nivel del nodo AV, la frecuencia ventricular suele aumentar con la atropina. [[K7 s. 797]]</li>
<li><b>Escape distal.</b> En el bloqueo que afecta al haz de His, el ritmo que nace más abajo produce un QRS ancho, suele ser lento (&lt;40 lpm) y con frecuencia es inestable. [[K7 s. 796–798]] Un QRS ancho no descarta un haz de His intacto; también puede deberse a un bloqueo de rama más distal. [[K7 s. 798]]</li></ul>
<h3>Distinga el bloqueo de rama de la afectación fascicular</h3>
<ul><li><b>Rama derecha.</b> El retraso o el bloqueo en la rama derecha produce un QRS en forma de M en V1 o con aspecto rSR′; puede ser congénito o indicar una cardiopatía estructural. [[K7 s. 797]]</li>
<li><b>Rama izquierda.</b> En el bloqueo de la rama izquierda principal se observa en V5 una onda R ancha de ascenso tardío, y casi siempre existe una cardiopatía subyacente. [[K7 s. 797]] El bloqueo aislado del fascículo anterior o posterior izquierdo se llama hemibloqueo. [[K7 s. 797]] Si el PR es normal y no hay infarto agudo, el bloqueo aislado de rama derecha o izquierda rara vez progresa a bloqueo completo. [[K7 s. 797]]</li>
<li><b>Bloqueo bifascicular.</b> Hay bloqueo completo o parcial en dos de los tres componentes: rama derecha, fascículo anterior izquierdo y fascículo posterior izquierdo. [[K7 s. 798]] Si un fascículo está completamente bloqueado y la conducción de otro está parcialmente alterada, el bloqueo de rama puede acompañarse de bloqueo AV de primer o segundo grado. [[K7 s. 798]]</li>
<li><b>Bloqueo trifascicular.</b> Se afectan las tres vías; el bloqueo parcial en las tres puede manifestarse como PR prolongado o como bloqueo alternante de rama derecha e izquierda. [[K7 s. 798]] La interrupción completa en las tres vías produce un bloqueo AV de tercer grado. [[K7 s. 798]]</li></ul>
<h3>¿La disociación AV es siempre un bloqueo completo?</h3>
<p>Durante la anestesia con agentes volátiles, la bradicardia sinusal o un ritmo de la unión AV acelerado pueden causar disociación sin bloqueo AV. [[K7 s. 798]] En el tipo isorrítmico, las frecuencias de los dos ritmos independientes son cercanas, la onda P suele quedar justo antes o justo después del QRS y esta relación suele mantenerse. [[K7 s. 798]]</p>
<p>En el tipo por interferencia, el ritmo de la unión es más rápido que el sinusal y cada impulso sinusal llega al nodo AV cuando este aún está refractario. [[K7 s. 798]] <a href="#/dersler/fizyoloji/58">Fundamentos del electrocardiograma →</a></p></section>

<section class="wrap blk ders-sec" id="kl03h-zaman"><h2>¿Cuánto puede esperar la fractura de cadera?</h2>
<p class="intro">El bloqueo AV de primer grado y el bloqueo de rama derecha del caso sugieren afectación bifascicular, pero para precisar la localización del retraso de conducción se necesita un registro eléctrico intracardiaco. [[K7 s. 798]]</p>
${sekil('karar','Elija la preparación según el momento de la cirugía', [
  ['Reparación urgente','La fractura de cadera debe repararse sin demora. [[K7 s. 799]] En esta paciente sintomática, antes de iniciar la anestesia general o regional está indicado un catéter de estimulación transvenoso temporal o un marcapasos transcutáneo. [[K7 s. 799]]'],
  ['Puede esperar 24–48 h','Si la cirugía puede aplazarse 24–48 h, pueden realizarse monitorización continua del ECG, ecocardiografía, ECG seriados de 12 derivaciones y determinación de biomarcadores cardiacos. [[K7 s. 799]] El objetivo es buscar isquemia o infarto, valvulopatía, insuficiencia cardiaca congestiva y otras situaciones que puedan empeorar el resultado quirúrgico. [[K7 s. 799]]']
])}
<p>Es probable una enfermedad extensa del sistema de conducción, y los episodios de síncope y presíncope hacen pensar en el riesgo de un bloqueo de tercer grado que pueda poner en peligro la vida. [[K7 s. 798]] El bloqueo bifascicular sintomático requiere una evaluación cardiaca. [[K7 s. 799]]</p></section>

<section class="wrap blk ders-sec" id="kl03h-elektrot"><h2>¿Qué electrodo para la estimulación temporal?</h2>
<p class="intro">La bradiarritmia sintomática documentada, el bloqueo AV de Mobitz II y el de tercer grado son las indicaciones recomendadas de estimulación temporal, y por lo general requieren estimular el ventrículo. [[K7 s. 799]]</p>
${sekil('elektrot','Electrodo transvenoso y parches de estimulación transcutánea', [
  ['Cable de estimulación','Para la estimulación transvenosa temporal pueden usarse un cable o un catéter con balón; el cable debe colocarse con fluoroscopia. [[K7 s. 799]]'],
  ['VD','El catéter dirigido por el flujo puede colocarse en el ventrículo derecho con monitorización de la presión. [[K7 s. 799]]'],
  ['Punta del electrodo','Si el paciente tiene ritmo propio, la elevación del ST en el ECG intracavitario al contactar el electrodo con el endocardio del ventrículo derecho confirma la posición con ambos tipos de electrodo. [[K7 s. 799]]'],
  ['Parche ant.','El parche adhesivo anterior contacta con la pared torácica. [[K7 s. 799]]'],
  ['Parche post.','La figura muestra el segundo parche en la espalda; el libro solo menciona parches adhesivos grandes colocados sobre el tórax. [[K7 s. 799]]'],
  ['Posición del corazón','La silueta cardiaca muestra la posición de los ventrículos respecto al parche anterior. [[K7 s. 799]]'],
  ['Cables','Los cables llevan el impulso del generador externo a los parches. [[K7 s. 799–800]]']
])}
<p>La taquiarritmia supraventricular refractaria es también una indicación recomendada de estimulación temporal, pero requiere electrodos auriculares y un generador auricular programable capaz de emitir impulsos rápidos. [[K7 s. 799]]</p>
<ul><li><b>Transvenosa.</b> Suele ser la vía más fiable para la estimulación temporal. [[K7 s. 799]]</li>
<li><b>Transcutánea.</b> Los parches grandes adheridos al tórax pueden estimular el ventrículo; esta vía debe usarse si no puede conseguirse de inmediato la estimulación transvenosa. [[K7 s. 799]]</li>
<li><b>Epicárdica.</b> Los electrodos suelen usarse durante la cirugía cardiaca. [[K7 s. 799]]</li>
<li><b>Transesofágica.</b> Estimular la aurícula izquierda con un electrodo esofágico es sencillo y relativamente poco invasivo, pero solo es útil en la bradicardia sinusal sintomática y para terminar algunas taquiarritmias supraventriculares. [[K7 s. 799]]</li></ul></section>

<section class="wrap blk ders-sec" id="kl03h-mod"><h2>¿Qué estimula y qué detecta el marcapasos?</h2>
<p class="intro">El generador conectado a los electrodos emite impulsos con la frecuencia y la intensidad programadas, y la mayoría de los dispositivos también detectan la actividad eléctrica espontánea del corazón. [[K7 s. 800]]</p>
${sekil('mod','Cambie el modo de estimulación', [
  ['Asíncrono','El umbral de detección puede ajustarse para proporcionar una estimulación a frecuencia fija (asíncrona). [[K7 s. 800]]'],
  ['Modo a demanda','Al aumentar la sensibilidad, el generador suele detectar la actividad eléctrica propia del ventrículo e inhibir su siguiente impulso. [[K7 s. 800]]'],
  ['Secuencial AV','Si solo se estimula el ventrículo, se pierde la contribución auricular al llenado y el gasto cardiaco suele disminuir. [[K7 s. 800]] En la enfermedad del sistema de conducción AV, estimular secuencialmente la aurícula y el ventrículo con electrodos separados conserva la contracción auricular. [[K7 s. 800]] El retraso entre ambos impulsos determina el intervalo PR y suele ajustarse a 150–200 ms. [[K7 s. 800]]']
])}
<p>El <b>umbral de captura</b> es la corriente más baja que, administrada a través del electrodo, puede despolarizar el miocardio; en un electrodo transvenoso suele ser inferior a 2 mA. [[K7 s. 800]]</p>
<h3>Lea de izquierda a derecha el código de cinco letras del libro</h3>
<div class="tbl-wrap"><table class="tbl"><thead><tr><th>Posición</th><th>Significado</th><th>Letras</th></tr></thead><tbody>
<tr><th>I</th><td>Cavidad estimulada</td><td>O ninguna · A aurícula · V ventrículo · D ambas [[K7 s. 800]]</td></tr>
<tr><th>II</th><td>Cavidad detectada</td><td>O ninguna · A aurícula · V ventrículo · D ambas [[K7 s. 800]]</td></tr>
<tr><th>III</th><td>Respuesta a la detección</td><td>O ninguna · T disparo · I inhibición · D ambas [[K7 s. 800]]</td></tr>
<tr><th>IV</th><td>Programabilidad</td><td>O ninguna · P simple · M múltiple · C comunicación · R modulación de frecuencia [[K7 s. 800]]</td></tr>
<tr><th>V</th><td>Función antitaquiarritmia</td><td>O ninguna · P estimulación · S descarga · D ambas [[K7 s. 800]]</td></tr></tbody></table></div>
${sekil('kod','Descifre los códigos VVI y DDD posición a posición en el corazón', [
  ['Estimulación','El VVI estimula solo el ventrículo; el DDD puede estimular tanto la aurícula como el ventrículo. [[K7 s. 800]]'],
  ['Detección','En el VVI la cavidad detectada es el ventrículo; en el DDD puede detectarse la actividad de la aurícula y del ventrículo. [[K7 s. 800]]'],
  ['Respuesta','La I del VVI indica que la señal detectada en el ventrículo inhibe el siguiente impulso; la D del DDD significa disparo o inhibición. [[K7 s. 800]]'],
  ['Programación','La cuarta posición indica la programabilidad; al escribir VVI y DDD, las dos últimas letras suelen omitirse. [[K7 s. 800]]'],
  ['Antitaquiarritmia','La quinta posición es la función antitaquiarritmia; aquí la D no se refiere a las dos cavidades, sino a ambas funciones, la estimulación y la descarga. [[K7 s. 800]]']
])}
<p>Los modos más usados son el VVI y el DDD; las dos últimas letras suelen omitirse. [[K7 s. 800]] El modo VVI estimula el ventrículo e inhibe el impulso cuando detecta actividad eléctrica ventricular. [[K7 s. 800]] El DDD puede estimular y detectar ambas cavidades y responder a la detección con disparo o inhibición. [[K7 s. 800]] <a href="#/dersler/fizik/21b">Principios del funcionamiento eléctrico del marcapasos →</a></p></section>

<section class="wrap blk ders-sec" id="kl03h-izlem"><h2>De la espícula del marcapasos en el ECG al pulso arterial</h2>
<p class="intro">Al evaluar la función de un marcapasos en modo a demanda, compare primero la frecuencia propia del paciente con la frecuencia programada del marcapasos. [[K7 s. 801]]</p>
${sekil('izlem','Elija la interpretación según el hallazgo en el monitor', [
  ['Ritmo propio lento','Si el ritmo del paciente es más lento que la frecuencia programada, se esperan espículas del marcapasos en el ECG. [[K7 s. 801]] La frecuencia de las espículas debe ser igual al ajuste del marcapasos temporal o a la frecuencia programada del permanente (en el libro, por lo general 72 lpm); una frecuencia menor puede indicar que la batería se está agotando. [[K7 s. 801]]'],
  ['Ritmo propio rápido','Cuando la frecuencia cardiaca supera el ajuste del marcapasos y la detección es correcta, no se ven espículas. [[K7 s. 801]] En este caso, la captura ventricular no puede evaluarse a menos que se aumente la frecuencia del marcapasos o disminuya la del paciente. [[K7 s. 801]]'],
  ['Hay espícula','Cada espícula que estimula el ventrículo debe ir seguida de un QRS (captura del 100%), y tras cada impulso debe palparse el pulso arterial. [[K7 s. 801]]']
])}
<p>Reduciendo brevemente la frecuencia del marcapasos temporal puede determinarse el ritmo de escape subyacente. [[K7 s. 801]]</p>
<details><summary>Si no se ve la espícula, ¿puede decir que la estimulación está alterada?</summary><p>Compare primero el ritmo espontáneo con la frecuencia programada: un ritmo espontáneo rápido puede inhibir adecuadamente los impulsos de un generador que trabaja en modo a demanda. [[K7 s. 800–801]] Como en ese momento el marcapasos no emite impulsos, los QRS que se observan no demuestran que el electrodo permita lograr la captura ventricular. [[K7 s. 801]] En cambio, cuando la frecuencia espontánea desciende por debajo del ajuste, la respuesta puede leerse en tres hallazgos distintos: la espícula del generador, el QRS del ventrículo y el pulso arterial palpable. [[K7 s. 801]]</p></details>
<h3>¿Qué altera la estimulación o la captura en el quirófano?</h3>
<ul><li><b>Electrocauterio.</b> El generador puede interpretar la interferencia eléctrica como actividad del miocardio y dejar de emitir impulsos. [[K7 s. 801]] Este problema puede reducirse con aplicaciones breves, con baja potencia, colocando la placa de retorno lo más lejos posible del generador y usando cauterio bipolar. [[K7 s. 801]]</li>
<li><b>Perfusión.</b> Durante el electrocauterio debe vigilarse continuamente la onda de presión arterial, el pletismograma o la señal de pulso del oxímetro para confirmar que se mantiene la circulación. [[K7 s. 801]]</li>
<li><b>Cambio del umbral.</b> La hipopotasemia y la hiperpotasemia pueden modificar la corriente umbral e impedir la estimulación del ventrículo. [[K7 s. 801]] La isquemia miocárdica, el infarto o la cicatriz también pueden elevar el umbral y causar pérdida de captura. [[K7 s. 801]]</li></ul></section>

<section class="wrap blk ders-sec" id="kl03h-ariza"><h2>Si el marcapasos falla durante la cirugía</h2>
<p class="intro">Cuando el marcapasos temporal pierde su función, aumente al 100% la concentración de oxígeno inspirado y compruebe que el sistema genera impulsos y los conduce al ventrículo. [[K7 s. 801–802]]</p>
${sekil('ariza','Pasos para recuperar la captura en el marcapasos temporal', [
  ['Generador','Compruebe todas las conexiones y la batería del generador. [[K7 s. 801]] La mayoría de los dispositivos tienen un indicador del nivel de batería y una luz que parpadea con cada impulso. [[K7 s. 801]]'],
  ['Ajuste y contacto','Cambie al modo asíncrono y ajuste la salida ventricular al máximo. [[K7 s. 801–802]] La causa más frecuente de pérdida de captura en el electrodo transvenoso temporal es que la punta se aleje del endocardio; avanzar con cuidado y lentamente el catéter o el cable mientras se estimula suele restablecer la captura. [[K7 s. 802]]'],
  ['Soporte circulatorio','Hasta que se resuelva el problema, pueden ser útiles la atropina, la isoprenalina o la adrenalina. [[K7 s. 802]] Si los agonistas adrenérgicos no consiguen una presión arterial suficiente, debe aplicarse reanimación cardiopulmonar hasta colocar un nuevo electrodo o conseguir un nuevo generador. [[K7 s. 802]] También puede usarse la estimulación transcutánea. [[K7 s. 802]]']
])}
${sekil('ariza_res','Conexiones, ajustes y punta del electrodo del marcapasos temporal', [
  ['Terminales','Los electrodos colocados se conectan al generador de impulsos eléctricos. [[K7 s. 800]]'],
  ['Frecuencia','Ajusta el número de impulsos por minuto. [[K7 s. 801]]'],
  ['Dial de salida','Ajusta la corriente (mA) que se administra al ventrículo. [[K7 s. 800–802]]'],
  ['Dial de sensibilidad','Ajusta el umbral con el que el generador detecta la actividad eléctrica del corazón. [[K7 s. 800]]'],
  ['Luz de impulso','Parpadea cada vez que el generador emite un impulso. [[K7 s. 801]]'],
  ['Indicador de batería','Muestra el nivel de carga de la batería. [[K7 s. 801]]'],
  ['Cable en la vena cava superior','El cable atraviesa la aurícula derecha y llega al ventrículo derecho. [[K7 s. 799]]'],
  ['Punta en contacto con el endocardio','Que la punta se separe del endocardio puede causar pérdida de captura ventricular. [[K7 s. 802]]']
])}
<details><summary>La luz de impulso parpadea, pero no hay QRS tras cada espícula. ¿Qué dos posibilidades distingue?</summary><p>Si el electrodo transvenoso temporal se ha desplazado, aunque el generador siga produciendo impulsos, la punta puede haber perdido el contacto con el endocardio. [[K7 s. 801–802]] Aunque el electrodo siga en su sitio, una alteración del potasio o una lesión miocárdica pueden hacer que la corriente administrada ya no baste para despolarizar. [[K7 s. 801]] Cuando se recupere la captura, busque la respuesta eléctrica en el ECG y la respuesta mecánica en el pulso arterial que corresponde a cada impulso. [[K7 s. 801]]</p></details>
<p><b>En el marcapasos permanente</b>, si la función se altera, por ejemplo durante el electrocauterio, por lo general debe pasarse al modo asíncrono. [[K7 s. 802]] Algunos dispositivos detectan el fallo y cambian por sí solos; en otros hay que colocar un imán externo sobre el generador o, preferiblemente, un programador. [[K7 s. 802]]</p><p>Como el efecto del imán es impredecible en algunos marcapasos, sobre todo durante el electrocauterio, por lo general debe determinarse la respuesta antes de la cirugía. [[K7 s. 802]]</p>
<p><b>Elección del anestésico.</b> En los pacientes con marcapasos se han usado con seguridad todos los anestésicos, y ni siquiera los agentes volátiles parecen afectar al umbral del electrodo. [[K7 s. 802]] Al implantar un marcapasos permanente suele combinarse anestesia local con sedación intravenosa moderada o profunda. [[K7 s. 802]]</p></section>

<section class="wrap blk ders-sec" id="kl03h-p1"><h2>Part I · Verdadero–falso múltiple</h2><p>Evalúe cada afirmación por separado.</p>
<div class="viz"><div data-viz="mtf" data-q="kl03h-1"></div></div>
<div class="viz"><div data-viz="mtf" data-q="kl03h-2"></div></div>
<div class="viz"><div data-viz="mtf" data-q="kl03h-3"></div></div></section>
<section class="wrap blk ders-sec" id="kl03h-p2"><h2>Part II · SOE 3 · Anestesia clínica</h2>
<p>Una paciente de 71 años con fractura de cadera no recuerda el momento de la caída; el ECG muestra PR 220 ms y bloqueo de rama derecha. [[K7 s. 794]] ¿Qué riesgo abordaría antes de la inducción?</p>
<details><summary>Esquema de respuesta</summary><ol>
<li>Relaciono los dos episodios previos de presíncope con los antecedentes de la caída y busco una arritmia y una cardiopatía estructural asociada. [[K7 s. 794]]</li>
<li>El ECG sugiere enfermedad bifascicular y los episodios hacen pensar en riesgo de bloqueo completo; con el ECG de superficie no puedo precisar la localización del retraso. [[K7 s. 798]]</li>
<li>Planifico la evaluación cardiaca y, en la reparación urgente, aseguro la estimulación temporal transvenosa o transcutánea antes de la anestesia general o regional. [[K7 s. 799]]</li>
<li>Con la estimulación ventricular busco el QRS tras cada espícula y el pulso palpable, y durante el electrocauterio vigilo de forma continua la onda de pulso arterial. [[K7 s. 801]]</li></ol></details>
<p><b>Dibuje/Explique.</b> Dibuje las secuencias de ondas P y complejos QRS en los bloqueos de tipo Mobitz I y II. ¿Cómo cambia el PR antes de la P no conducida? Si la reparación de la fractura pudiera esperar 24–48 h, ¿cómo ampliaría la evaluación?</p>
<h3>Preguntas adicionales</h3><ul><li>¿Desde qué foco de escape esperaría un ritmo estable con QRS estrecho?</li><li>Si en un marcapasos transvenoso la luz de impulso parpadea pero desaparece el QRS, ¿qué comprueba?</li><li>En un paciente con trasplante cardiaco que desarrolla una vasodilatación rápida con la inducción, ¿cómo cambia la respuesta de la frecuencia cardiaca?</li></ul></section>
<section class="wrap blk ders-sec" id="kl03h-ozet"><h2>Resumen</h2><ul class="ozet">
<li>La denervación elimina el aumento reflejo de la frecuencia, pero se conserva la respuesta del injerto al llenado y a las catecolaminas circulantes. [[K7 s. 790–791]]</li>
<li>Para el flujo del DAVI debe llegar suficiente sangre al ventrículo izquierdo, por lo que la función del ventrículo derecho es importante. [[K7 s. 792]]</li>
<li>El síncope del caso y el posible bloqueo bifascicular requieren estimulación temporal antes de la reparación urgente de la cadera. [[K7 s. 798–799]]</li>
<li>Compruebe que a cada espícula del marcapasos le siguen un QRS y un pulso, y vigile la perfusión con la onda arterial, sobre todo durante el electrocauterio. [[K7 s. 801]]</li></ul>
<div data-viz="tamam" data-modul="klinik" data-bolum="03h"></div>
<nav class="kl03h-gecis" aria-label="Transición entre lecciones"><a href="#/dersler/klinik/03g">← Cardiopatías congénitas</a><a href="#/dersler/klinik/04a">Siguiente: Circulación extracorpórea: circuito, hipotermia, cardioplejía y efectos fisiológicos →</a></nav></section>`
  };
})();
