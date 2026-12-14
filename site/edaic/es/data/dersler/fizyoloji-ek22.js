/* Fizyoloji Ek ders (Bölüm 22 ardından) · Nefes tutma, egzersiz ve anestezik ajanların ventilasyon kontrolüne etkisi
   (K2 = Power & Kam, Principles of Physiology for the Anaesthetist, 3. baskı, İngilizce özgün s. 109–110).
   Ders metni, sorular ve bileşen açıklamaları bu atlas için yazılmıştır; kitaptan metin, tablo ya da şekil kopyalanmaz.
   Her olgusal bilgi kaynak sayfa işaretiyle İngilizce özgün sayfaya bağlıdır. Bileşen tarifleri: docs/tasarim/fizek22.md */
VERI.sorular = VERI.sorular || {};
VERI.sorular['fizek22-1'] = {
  no: 1, kok: 'Sobre la apnea voluntaria:', kagit: 'Paper A · fisiología, lección complementaria · tras el capítulo 22', kaynak: '[[K2 s. 109–110]]',
  onermeler: [
    { t: 'Con la vía aérea obstruida, la PO₂ alveolar desciende en un minuto hasta aproximadamente la PO₂ venosa mixta.', d: true, n: 'Verdadero. En la apnea con la vía aérea obstruida el oxígeno sigue pasando del alvéolo a la sangre, pero no se repone gas; el gas alveolar se aproxima con rapidez al equilibrio con la sangre venosa mixta. [[K2 s. 109]]' },
    { t: 'Tras respirar aire, durante la apnea voluntaria la PCO₂ aumenta aproximadamente 0,4–0,8 kPa (3–6 mmHg) por minuto.', d: true, n: 'Verdadero. Durante la apnea la producción de CO₂ continúa; K1 da la misma velocidad de aumento en la apnea. [[K2 s. 109]] [[K1 s. 39]]' },
    { t: 'Tras respirar aire, el punto de ruptura aparece con una PCO₂ de aproximadamente 8 kPa.', d: false, n: 'Falso. El punto de ruptura se sitúa en una PCO₂ de aproximadamente 6,7 kPa (50 mmHg). Este valor tampoco significa que la PCO₂ sea el factor dominante: es probable que la hipoxia concomitante sea más importante. [[K2 s. 110]]' },
    { t: 'La duración de la apnea voluntaria es proporcional al volumen pulmonar con el que se empieza a contener la respiración.', d: true, n: 'Verdadero. Un volumen pulmonar grande supone una mayor reserva de oxígeno y, además, prolonga el tiempo a través de las aferencias nerviosas procedentes del pulmón y de la pared torácica. [[K2 s. 110]]' },
    { t: 'Respirar oxígeno antes de la apnea voluntaria adelanta el punto de ruptura.', d: false, n: 'Falso. Respirar oxígeno previamente prolonga la apnea porque retrasa el inicio de la hipoxia. Con hiperventilación y preoxigenación se pueden lograr tiempos muy largos. [[K2 s. 110]]' },
  ],
};
VERI.sorular['fizek22-2'] = {
  no: 2, kok: 'Sobre el control de la ventilación durante el ejercicio:', kagit: 'Paper A · fisiología, lección complementaria · tras el capítulo 22', kaynak: '[[K2 s. 109]]',
  onermeler: [
    { t: 'Durante el ejercicio disminuye la PCO₂ venosa sistémica.', d: false, n: 'Falso. En el ejercicio la PCO₂ venosa sistémica aumenta y la PO₂ venosa disminuye; los valores arteriales apenas cambian con ejercicio de intensidad moderada. [[K2 s. 109]]' },
    { t: 'En el ejercicio moderado la ventilación aumenta junto con la demanda metabólica tisular, sin cambios significativos en los gases arteriales.', d: true, n: 'Verdadero. La ventilación se ajusta muy bien a la demanda metabólica sin que varíen la PCO₂, la PO₂ ni la concentración de iones hidrógeno en sangre arterial. Por eso sigue sin estar claro qué señal regula la ventilación durante el ejercicio. [[K2 s. 109]]' },
    { t: 'Los receptores articulares y musculares que detectan el movimiento de las extremidades aumentan la ventilación enviando información aferente al bulbo raquídeo.', d: true, n: 'Verdadero. Es uno de los mecanismos propuestos para explicar el aumento de la ventilación durante el ejercicio. Según K1, la actividad de los husos musculares podría iniciar la respuesta ventilatoria al ejercicio. [[K2 s. 109]] [[K1 s. 95]]' },
    { t: 'La PCO₂ arterial desciende en el ejercicio intenso por el estímulo ventilatorio adicional que ejercen la PO₂ baja y el aumento de la concentración de iones hidrógeno a través de los quimiorreceptores periféricos.', d: true, n: 'Verdadero. En el ejercicio intenso el músculo esquelético obtiene parte de su energía por metabolismo anaeróbico; el ácido láctico y los iones hidrógeno liberados estimulan los quimiorreceptores periféricos y la ventilación sobrepasa la demanda metabólica, con lo que baja la PCO₂ arterial. [[K2 s. 109]]' },
    { t: 'En el ejercicio el consumo de oxígeno puede, como máximo, duplicar el valor en reposo.', d: false, n: 'Falso. El consumo de oxígeno pasa de 250 mL/min en reposo a 3–4 L/min en deportistas; la ventilación minuto llega también a 120 L/min. [[K2 s. 109]]' },
  ],
};
VERI.sorular['fizek22-3'] = {
  no: 3, kok: 'Sobre el efecto de los agentes anestésicos y los opioides en el control de la ventilación:', kagit: 'Paper A · fisiología, lección complementaria · tras el capítulo 22', kaynak: '[[K2 s. 109]]',
  onermeler: [
    { t: 'Los anestésicos volátiles deprimen la curva de respuesta ventilatoria a la hipoxia solo a concentraciones altas.', d: false, n: 'Falso. Los agentes volátiles deprimen la curva de respuesta hipóxica (PO₂/ventilación) incluso a concentraciones muy bajas. [[K2 s. 109]]' },
    { t: 'Los agentes anestésicos elevan la PCO₂ arterial a la que se reanuda la respiración espontánea tras la hiperventilación (umbral apneico).', d: true, n: 'Verdadero. Los agentes volátiles, los barbitúricos y los analgésicos opioides reducen la pendiente de la curva de ventilación minuto en función de la PCO₂ y elevan el umbral apneico. [[K2 s. 109]]' },
    { t: 'Los opioides desplazan a la derecha la curva de respuesta al CO₂.', d: true, n: 'Verdadero. K1 señala que los opioides no alteran la respuesta de los quimiorreceptores periféricos ni centrales a la hipoxemia y la hipercapnia, sino que deprimen de forma notable el centro respiratorio del bulbo, y que como resultado la curva de respuesta al CO₂ se desplaza a la derecha. [[K1 s. 96]]' },
    { t: 'El efecto depresor de estos agentes sobre las respuestas ventilatorias termina al acabar la anestesia.', d: false, n: 'Falso. Los efectos se prolongan hasta el periodo postoperatorio precoz y aumentan el riesgo de desarrollar hipoxia. [[K2 s. 109]]' },
    { t: 'El estimulante respiratorio doxapram actúa sobre los quimiorreceptores periféricos.', d: true, n: 'Verdadero. K1 indica que el doxapram actúa sobre los quimiorreceptores periféricos, aunque su mecanismo no está claro. [[K1 s. 96]]' },
  ],
};

const DEK22_NAV = [
  ['dek22-tutma', 'Apnea voluntaria'], ['dek22-kirilma', 'Punto de ruptura'], ['dek22-egzersiz', 'Ejercicio'],
  ['dek22-ajan', 'Agentes anestésicos'], ['dek22-p1', 'Part I'], ['dek22-p2', 'Part II'], ['dek22-ozet', 'Resumen'],
];

SAYFALAR['dersler/fizyoloji/ek22'] = {
  grup: 'dersler', eyebrow: 'Fisiología · Lección complementaria · tras el capítulo 22', baslik: 'Efectos de la apnea voluntaria, el ejercicio y los anestésicos sobre el control de la ventilación',
  lede: 'El bucle de control del capítulo 22 en tres situaciones: ¿qué ocurre con los gases en sangre al contener la respiración y qué pone fin a la apnea? ¿Qué aumenta la ventilación durante el ejercicio? ¿Cómo debilitan los agentes anestésicos este control? [[K2 s. 109–110]]',
  html: `
<nav class="wrap ders-nav" aria-label="En este capítulo">${DEK22_NAV.map(([id, ad], i) => `<button type="button" data-scroll="${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="dek22-tutma">
  <h2>Apnea voluntaria: ¿qué ocurre con el gas alveolar y los gases en sangre?</h2>
  <p class="intro">Al contener la respiración la ventilación se detiene, pero el metabolismo continúa; la evolución de los gases en sangre depende de que la vía aérea esté abierta y de la composición del gas ambiental. [[K2 s. 109]]</p>

  <div class="viz">
    <div class="viz-head"><h3>Apnea voluntaria: el gas alveolar en tres escenarios</h3></div>
    <div data-viz="fek22_apne"></div>
    <p class="viz-cap" aria-live="polite">Seleccione un escenario y avance el tiempo: a la izquierda, observe la evolución de la PO₂ y la PCO₂; en la columna de la derecha, la composición del gas alveolar. [[K2 s. 109–110]]</p>
    <p class="viz-foot">Modelo esquemático; los valores intermedios unen los valores extremos del libro. La columna de gas se dibuja con PB 101 kPa, vapor de agua 6,3 kPa y PO₂ venosa mixta 5,3 kPa [[K1 s. 66]]. Valores de anclaje de K1: respirando aire, a los 2 minutos SaO₂ 70% (PO₂ 5,0 kPa); tras la desnitrogenación, la reserva de oxígeno supera los 3 L, a los 5 minutos SaO₂ 100%, PaCO₂ ≈ 10 kPa [[K1 s. 39]]; 1800 mL de O₂ en una CRF llena de oxígeno [[K1 s. 52]]. La SaO₂ del modelo (P50 3,5 kPa) es 72% a 5,0 kPa. [[K1 s. 30, 32]]</p>
  </div>

  <div class="blk-body" style="margin-top:14px">
    <p>Tras respirar aire, el gas alveolar alcanza en pocos minutos el equilibrio con la sangre venosa mixta. Como se siguen consumiendo ≈ 250 mL de oxígeno y produciendo 200 mL de dióxido de carbono por minuto, la PCO₂ aumenta 0,4–0,8 kPa (3–6 mmHg) por minuto en las tres situaciones; lo que difiere es el oxígeno. [[K2 s. 109]] [[K1 s. 39]]</p>
  </div>
  <div class="tbl-wrap" style="margin:12px 0 0">
    <table class="tbl">
      <thead><tr><th>Situación</th><th>¿Qué ocurre en el alvéolo?</th><th>Resultado</th></tr></thead>
      <tbody>
        <tr><th>1 · Vía aérea obstruida</th><td>El oxígeno sigue pasando a la sangre y no entra gas que lo reponga.</td><td>La PAO₂ desciende en un minuto hasta ≈ la PO₂ venosa mixta (5,3 kPa). [[K2 s. 109]] [[K1 s. 66]]</td></tr>
        <tr><th>2 · Vía aérea abierta, gas ambiental: aire</th><td>Los primeros cambios son los mismos; pero como la captación de oxígeno supera a la salida de dióxido de carbono, el volumen pulmonar se reduce, entra un volumen de aire ambiente equivalente a esa diferencia y el nitrógeno del aire se acumula en el alvéolo.</td><td>Hipoxia tras unos dos minutos. [[K2 s. 109]]</td></tr>
        <tr><th>3 · Vía aérea abierta, gas ambiental: oxígeno</th><td>El oxígeno captado se repone con oxígeno por flujo masivo; no se añade nitrógeno al gas alveolar.</td><td>La PAO₂ desciende solo a la velocidad a la que aumenta la PCO₂ (0,4–0,8 kPa/min); durante unos minutos no hay hipoxia grave, mientras que la PCO₂ sigue subiendo. [[K2 s. 110]]</td></tr>
      </tbody>
    </table>
  </div>
</section>

<section class="wrap blk ders-sec" id="dek22-kirilma">
  <h2>Punto de ruptura: ¿qué pone fin a la apnea y qué la prolonga?</h2>
  <p class="intro">El punto de ruptura es el momento en que el impulso a respirar supera el esfuerzo voluntario por contener la respiración. [[K2 s. 110]]</p>

  <div class="viz">
    <div class="viz-head"><h3>Punto de ruptura: esfuerzo voluntario frente al impulso a respirar</h3></div>
    <div data-viz="fek22_kirilma"></div>
    <p class="viz-cap" aria-live="polite">Cambie la condición inicial: ¿cómo se desplaza el momento en que el impulso, formado por los componentes de PCO₂ y de hipoxia, corta la línea del esfuerzo voluntario, es decir, el punto de ruptura? [[K2 s. 110]] [[K1 s. 95]]</p>
    <p class="viz-foot">Dibujo esquemático: el tiempo y los componentes del impulso no tienen unidades; el libro solo da una cifra para el punto de ruptura tras respirar aire (PCO₂ 6,7 kPa). [[K2 s. 110]]</p>
  </div>

  <div class="blk-body" style="margin-top:14px">
    <p>La corteza cerebral puede suprimir de forma voluntaria durante un tiempo las aferencias que llegan al centro respiratorio; la estimulación de los quimiorreceptores por la hipoxemia o la hipercapnia acaba superando este control. [[K1 s. 95]] Tras respirar aire, este momento llega con una PCO₂ ≈ 6,7 kPa (50 mmHg); aun así, el factor dominante no es la PCO₂: es probable que la hipoxia concomitante sea más importante. [[K2 s. 110]]</p>
    <p>Respirar oxígeno previamente prolonga el tiempo porque retrasa la hipoxia. La duración es también proporcional al volumen pulmonar al inicio de la apnea: un volumen grande aumenta la reserva de oxígeno, y además intervienen las aferencias nerviosas del pulmón y de la pared torácica. Los tiempos más largos se logran combinando hiperventilación y preoxigenación. [[K2 s. 110]]</p>
    <p>Su equivalente en anestesia es la preoxigenación: tradicionalmente se hace respirar oxígeno al 100% durante 3 minutos. En un adulto en decúbito supino, la CRF llena de oxígeno (≈ 1800 mL de O₂) proporciona ≈ 8 minutos para asegurar la vía aérea; respirando aire, este tiempo es algo superior a 1 minuto. [[K1 s. 52]]</p>
  </div>
  <div class="note warn" style="margin-top:12px"><b>Nota del Atlas.</b> La hiperventilación por sí sola reduce la PCO₂ y retrasa el punto de ruptura, pero no aumenta la reserva de oxígeno; por eso la hipoxia puede causar pérdida de conciencia antes de que se intensifique el impulso a respirar (pérdida de conciencia bajo el agua en el buceo libre). K1 también señala que, en el buceo en apnea, un ascenso rápido a la superficie hace caer la PO₂ alveolar y puede provocar hipoxia cerebral y pérdida de conciencia. [[K1 s. 435]]</div>
</section>

<section class="wrap blk ders-sec" id="dek22-egzersiz">
  <h2>¿Qué controla la ventilación en el ejercicio?</h2>
  <p class="intro">En el ejercicio la ventilación aumenta al ritmo de la demanda metabólica; como en el ejercicio moderado los gases arteriales no cambian de manera significativa, no está claro qué la gobierna. [[K2 s. 109]]</p>

  <div class="viz">
    <div class="viz-head"><h3>Ventilación en el ejercicio: ¿qué señal actúa y cuándo?</h3></div>
    <div data-viz="fek22_egzersiz"></div>
    <p class="viz-cap" aria-live="polite">Aumente la intensidad del ejercicio: mientras V̇<sub>E</sub> y V̇O₂ aumentan en paralelo, observe los gases arteriales y venosos y las señales que entran en juego. [[K2 s. 109]]</p>
    <p class="viz-foot">Modelo esquemático; el eje de intensidad no tiene unidades (K1 solo dice «reposo · leve · moderado · intenso» [[K1 s. 181]]). Cifras del libro: V̇O₂ 250 mL/min → 3–4 L/min, V̇<sub>E</sub> hasta 120 L/min, con [H⁺] 40 → 46 nmol/L V̇<sub>E</sub> ≈ 5 → 15 L/min [[K2 s. 109]]; V̇<sub>E</sub> 5 → 100 L/min (20 veces), gasto cardiaco 5 veces [[K1 s. 181]]. La posición del umbral anaeróbico, los rangos de las señales y los valores venosos son esquemáticos.</p>
  </div>

  <div class="blk-body" style="margin-top:14px">
    <p>El consumo de oxígeno pasa de 250 mL/min en reposo a 3–4 L/min en deportistas, y la producción de dióxido de carbono del músculo también aumenta; la ventilación minuto sube hasta 120 L/min, con lo que aporta más oxígeno y elimina más dióxido de carbono. [[K2 s. 109]] La reserva respiratoria es mayor que la cardiaca (V̇<sub>E</sub> 20 veces, gasto cardiaco 5 veces); en un pulmón sano, normalmente la respiración no limita el ejercicio. [[K1 s. 181]]</p>
    <p>En el ejercicio aeróbico normal la PCO₂ arterial desciende ligeramente, y la PO₂ y la concentración de iones hidrógeno no cambian; lo que cambia es la sangre venosa: la PCO₂ sube y la PO₂ baja. En el ejercicio intenso la PO₂ arterial puede descender; el músculo obtiene parte de su energía por metabolismo anaeróbico y libera a la sangre ácido láctico e iones hidrógeno (K1 llama a este punto <b>umbral anaeróbico</b> [[K1 s. 182]]). El estímulo adicional que ejercen la PO₂ baja y el aumento de iones hidrógeno a través de los quimiorreceptores periféricos incrementa la ventilación y la PCO₂ arterial desciende. [[K2 s. 109]] En la curva del libro, cuando la [H⁺] en sangre pasa de 40 a 46 nmol/L (pH 7,40 → ≈ 7,34), la ventilación minuto aumenta de ≈ 5 a 15 L/min. [[K2 s. 109]]</p>
    <p>Otras señales que se cree que aumentan la ventilación: [[K2 s. 109]]</p>
    <ul>
      <li><b>Los impulsos descendentes de la corteza motora</b> estimulan el centro respiratorio del bulbo; podrían explicar el aumento brusco al comienzo del ejercicio.</li>
      <li><b>Los receptores articulares y musculares</b> detectan el movimiento de las extremidades y envían información aferente al bulbo (según K1, se cree que la respuesta se inicia por los husos musculares [[K1 s. 95]]).</li>
      <li><b>Los quimiorreceptores periféricos</b> podrían detectar la oscilación de la PCO₂ arterial dentro del ciclo respiratorio, que se amplía al aumentar el volumen corriente.</li>
      <li><b>La liberación de adrenalina y noradrenalina</b> y <b>el aumento de la temperatura de la sangre</b>.</li>
    </ul>
  </div>
  <div class="note plain" style="margin-top:12px"><b>Nota del Atlas.</b> K2 indica que la PO₂ arterial puede descender en el ejercicio intenso [[K2 s. 109]]; K1, en cambio, dice que en un pulmón normal a nivel del mar el paso de oxígeno no está limitado por la difusión y que la PaO₂ se mantiene normal incluso en el ejercicio intenso [[K1 s. 182]]. Los conocimientos actuales respaldan lo expuesto en K1: la hipoxemia arterial inducida por el ejercicio es una excepción que se ve en deportistas de élite y en la enfermedad pulmonar.</div>
</section>

<section class="wrap blk ders-sec" id="dek22-ajan">
  <h2>¿Cómo modifican los agentes anestésicos el control de la ventilación?</h2>
  <p class="intro">Los anestésicos volátiles, los barbitúricos y los analgésicos opioides deprimen la respuesta ventilatoria a la hipercapnia, la hipoxia y la acidosis. [[K2 s. 109]]</p>

  <div class="viz">
    <div class="viz-head"><h3>Curvas de respuesta al CO₂ y a la hipoxia: ¿cómo cambia el agente la curva?</h3></div>
    <div data-viz="fek22_yanit"></div>
    <p class="viz-cap" aria-live="polite">Elija un agente y una dosis: en la vista de CO₂, compare con lo normal la pendiente y el umbral apneico en que la curva corta el eje horizontal; en la vista de hipoxia, compare la magnitud de la respuesta hipóxica. [[K2 s. 109]]</p>
    <p class="viz-foot">Modelo esquemático. Del libro: la respuesta al CO₂ es lineal entre 5 y 10 kPa y disminuye en la hipercapnia profunda (experimentos en animales), y la ventilación aumenta de forma notable con una PaO₂ por debajo de 8 kPa [[K1 s. 95–96]]; la pendiente disminuye, el umbral apneico se eleva y la respuesta hipóxica se deprime incluso con trazas de anestésico volátil [[K2 s. 109]]. La pendiente (normal 4,5 L·min⁻¹·kPa⁻¹), el umbral apneico (≈ 4,0 kPa) y la magnitud de los efectos de la dosis son esquemáticos; en la vista de hipoxia, la V̇<sub>E</sub> en reposo se mantiene fija en 6 L/min para poder comparar.</p>
  </div>

  <div class="blk-body" style="margin-top:14px">
    <p>La pendiente de la curva de respuesta al CO₂ disminuye, es decir, la ventilación minuto aumenta más despacio al subir la PCO₂; el <b>umbral apneico</b> (la PCO₂ arterial a la que se reanuda la respiración espontánea tras la hiperventilación) se eleva. Los agentes volátiles deprimen la curva de respuesta hipóxica (PO₂/ventilación) incluso a concentraciones muy bajas. [[K2 s. 109]]</p>
    <p>Según K1, los agentes anestésicos deprimen tanto el centro respiratorio como los quimiorreceptores periféricos, y la curva de respuesta al CO₂ se desplaza a la derecha. Los opioides no alteran la respuesta de los quimiorreceptores, sino que deprimen el centro respiratorio del bulbo; el resultado es de nuevo el desplazamiento a la derecha. El estimulante respiratorio doxapram actúa sobre los quimiorreceptores periféricos y su mecanismo no está claro. [[K1 s. 96]]</p>
  </div>
  <div class="card clin" style="margin-top:14px">
    <span class="tag clin">Relevancia clínica</span>
    <p style="margin-top:8px">Estos efectos se prolongan hasta el periodo postoperatorio precoz y aumentan el riesgo de hipoxia. [[K2 s. 109]] En la recuperación anestésica la respuesta a la hipoxia es débil incluso con trazas de agente volátil, y la respiración espontánea tras la hiperventilación tarda en reanudarse. En un paciente con EPOC e hipercapnia crónica, cuya ventilación se mantiene en gran parte por el impulso hipoxémico, la atenuación de este impulso tiene aún mayor relevancia clínica. [[K1 s. 94]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="dek22-p1">
  <h2>En Part I</h2>
  <p class="intro">Los puntos más preguntados de esta lección complementaria en MTF: la velocidad de aumento de la PCO₂ en la apnea (0,4–0,8 kPa/min), la distinción entre los tres escenarios (vía aérea obstruida, vía aérea abierta + aire, vía aérea abierta + oxígeno), el valor del punto de ruptura (6,7 kPa) y que la hipoxia es más importante, los factores que prolongan la apnea voluntaria, las cifras del ejercicio (V̇O₂ 250 mL/min → 3–4 L/min, V̇E 120 L/min) y que los gases arteriales no cambian en el ejercicio moderado, las señales que se cree que aumentan la ventilación en el ejercicio, el efecto de los agentes sobre la pendiente de la curva de respuesta al CO₂ y sobre el umbral apneico, que los agentes volátiles deprimen la respuesta hipóxica incluso a concentraciones muy bajas y que los efectos persisten en el postoperatorio. Las preguntas siguientes se han escrito para este atlas.</p>
  <div class="viz"><div data-viz="mtf" data-q="fizek22-1"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="fizek22-2"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="fizek22-3"></div></div>
</section>

<section class="wrap blk ders-sec" id="dek22-p2">
  <h2>En Part II (SOE 1)</h2>
  <div class="card soe-soru"><span class="tag basic">Pregunta inicial · ejemplo</span><p style="margin-top:10px;font-size:18px"><b>«¿Qué ocurre con el gas alveolar y los gases en sangre cuando un paciente contiene la respiración? ¿Qué pone fin a la apnea y qué prolonga su duración? ¿Cómo modifican los agentes anestésicos el control de la ventilación?»</b></p><p class="small muted" style="margin-top:6px">Pregunta escrita para este atlas, similar a la apertura de un SOE 1. Tiempo de preparación: 10 minutos.</p></div>
  <h3 style="margin:18px 0 10px">Esquema de respuesta</h3>
  <ol class="iskelet">
    <li><b>El metabolismo continúa.</b> En la apnea se consumen aproximadamente 250 mL de oxígeno por minuto y se producen 200 mL de dióxido de carbono; el gas alveolar se aproxima en pocos minutos al equilibrio con la sangre venosa mixta y la PCO₂ aumenta 0,4–0,8 kPa (3–6 mmHg) por minuto. [[K2 s. 109]] [[K1 s. 39]]</li>
    <li><b>Distinga los tres escenarios.</b> Vía aérea obstruida: la PO₂ alveolar desciende en un minuto hasta aproximadamente la PO₂ venosa mixta. Vía aérea abierta + aire ambiente: como el volumen pulmonar se reduce, entra aire, el nitrógeno se acumula en el alvéolo y aparece hipoxia en unos dos minutos. Vía aérea abierta + oxígeno: como no se añade nitrógeno, la PO₂ desciende solo a la velocidad a la que aumenta la PCO₂ y durante unos minutos no hay hipoxia grave. [[K2 s. 109–110]]</li>
    <li><b>Muéstrelo con un gráfico y dé las cifras.</b> Respirando aire, la SaO₂ desciende al 70% (PO₂ 5,0 kPa) en dos minutos; tras la desnitrogenación la reserva supera los 3 L, a los 5 minutos la SaO₂ se mantiene en el 100% y la PaCO₂ se acerca a 10 kPa. En un adulto en decúbito supino, la CRF llena de oxígeno (≈ 1800 mL) proporciona unos 8 minutos; respirando aire, la misma CRF dura algo más de 1 minuto. [[K1 s. 39]] [[K1 s. 52]]</li>
    <li><b>Punto de ruptura.</b> El punto en que el impulso a respirar supera el esfuerzo voluntario; tras respirar aire ocurre con una PCO₂ de aproximadamente 6,7 kPa (50 mmHg), pero el factor dominante no es la PCO₂: es probable que la hipoxia concomitante sea más importante. En K1 el mismo suceso es la superación del control cortical voluntario por la estimulación de los quimiorreceptores. [[K2 s. 110]] [[K1 s. 95]]</li>
    <li><b>Qué prolonga la apnea.</b> Respirar oxígeno antes (retrasa la hipoxia), empezar con un volumen pulmonar grande (mayor reserva + aferencias del pulmón y de la pared torácica) y combinar hiperventilación y preoxigenación. Su equivalente en anestesia es la preoxigenación; añada que la hiperventilación por sí sola es engañosa y peligrosa (Nota del Atlas). [[K2 s. 110]] [[K1 s. 52]]</li>
    <li><b>Establezca el contraste con el ejercicio.</b> En el ejercicio el V̇O₂ pasa de 250 mL/min a 3–4 L/min y la V̇E llega a 120 L/min; sin embargo, con ejercicio moderado los gases arteriales apenas cambian: no está claro qué señal gobierna el control. Se citan los impulsos descendentes de la corteza motora, los receptores articulares y musculares, la detección de la oscilación de la PCO₂, las catecolaminas y la temperatura de la sangre; por encima del umbral anaeróbico, el ion hidrógeno estimula los cuerpos carotídeos. [[K2 s. 109]] [[K1 s. 182]]</li>
    <li><b>Termine con los agentes.</b> Los agentes volátiles, los barbitúricos y los opioides deprimen la respuesta a la hipercapnia, la hipoxia y la acidosis: disminuye la pendiente de la curva de respuesta al CO₂, la curva se desplaza a la derecha y el umbral apneico se eleva; los agentes volátiles deprimen la respuesta hipóxica incluso a concentraciones muy bajas, y los efectos se prolongan hasta el periodo postoperatorio precoz y aumentan el riesgo de hipoxia. El efecto de los opioides reside en el centro respiratorio del bulbo y no en los quimiorreceptores; el doxapram actúa sobre los quimiorreceptores periféricos. [[K2 s. 109]] [[K1 s. 96]]</li>
  </ol>
  <div class="cols" style="margin-top:16px">
    <div class="note"><b>Dibuje.</b> La guía recomienda empezar la respuesta con un diagrama [[S6 s. 11]]. Aquí, el gráfico más útil es la curva temporal del gas alveolar durante la apnea: eje horizontal, tiempo (minutos); eje vertical, presión parcial (kPa); una única recta ascendente de PCO₂ (0,4–0,8 kPa/min) y tres curvas distintas de PO₂ (vía aérea obstruida, vía aérea abierta + aire, vía aérea abierta + oxígeno). Añada la línea del punto de ruptura a 6,7 kPa y la de hipoxemia a 8 kPa. Si preguntan por los agentes, el segundo dibujo es la curva de respuesta al CO₂: eje horizontal, PaCO₂ (kPa); eje vertical, ventilación minuto; trace la curva normal lineal entre 5 y 10 kPa, muestre la curva con agente más plana y desplazada a la derecha, y marque como umbral apneico el punto en que corta el eje horizontal.</div>
    <div class="note plain"><b>Posibles preguntas adicionales.</b> En un paciente apneico con la vía aérea abierta al que se administra oxígeno al 100%, ¿por qué se retrasa la hipoxia y qué ocurre con el dióxido de carbono? ¿Cuánto prolonga la preoxigenación el tiempo de apnea segura? ¿Por qué la duración de la apnea voluntaria es proporcional al volumen pulmonar? Si la PCO₂ arterial no cambia en el ejercicio moderado, ¿qué aumenta la ventilación? ¿Por qué desciende la PCO₂ arterial por encima del umbral anaeróbico? ¿Qué es el umbral apneico y por qué es importante al final de la cirugía? En un paciente con EPOC e hipercapnia crónica, ¿qué impulso debilita un agente volátil? Todas las respuestas están en las secciones anteriores. [[K2 s. 109–110]] [[K1 s. 94]] [[K1 s. 96]]</div>
  </div>
</section>

<section class="wrap blk ders-sec" id="dek22-ozet">
  <h2>Resumen</h2>
  <ul class="ozet">
    <li>Si se contiene la respiración tras respirar aire, el gas alveolar alcanza en pocos minutos el equilibrio con la sangre venosa mixta y la PCO₂ aumenta 0,4–0,8 kPa (3–6 mmHg) por minuto; en la apnea se siguen consumiendo 250 mL/min de oxígeno y produciendo 200 mL/min de dióxido de carbono. [[K2 s. 109]] [[K1 s. 39]]</li>
    <li>La evolución de los gases en sangre depende de la permeabilidad de la vía aérea y del gas ambiental: con la vía aérea obstruida, la PO₂ alveolar desciende en un minuto aproximadamente hasta el nivel venoso mixto; con la vía aérea abierta + aire ambiente, el nitrógeno se acumula en el alvéolo y aparece hipoxia en unos dos minutos; con la vía aérea abierta + oxígeno, la PO₂ desciende solo a la velocidad a la que sube la PCO₂ y durante unos minutos no hay hipoxia grave. [[K2 s. 109–110]]</li>
    <li>Respirando aire, en la apnea la SaO₂ desciende al 70% (PO₂ 5,0 kPa) en dos minutos; tras la desnitrogenación la reserva supera los 3 L, a los 5 minutos la SaO₂ se mantiene en el 100% y la PaCO₂ se acerca a 10 kPa. En un adulto en decúbito supino, la CRF llena de oxígeno (≈1800 mL) proporciona unos 8 minutos y, respirando aire, la misma CRF proporciona algo más de 1 minuto. [[K1 s. 39]] [[K1 s. 52]]</li>
    <li>El punto de ruptura es aquel en que el impulso a respirar supera el esfuerzo voluntario; tras respirar aire aparece con una PCO₂ ≈ 6,7 kPa (50 mmHg), pero el factor dominante no es la PCO₂ sino, probablemente, la hipoxia concomitante. Prolongan el tiempo respirar oxígeno antes, empezar con un volumen pulmonar grande y combinar hiperventilación y preoxigenación. [[K2 s. 110]] [[K1 s. 95]]</li>
    <li>En el ejercicio el consumo de oxígeno pasa de 250 mL/min a 3–4 L/min en deportistas y la ventilación minuto llega a 120 L/min; la reserva del sistema respiratorio es mayor que la del gasto cardiaco (V̇E 20 veces, gasto cardiaco 5 veces). [[K2 s. 109]] [[K1 s. 181]]</li>
    <li>No está claro qué controla la ventilación en el ejercicio: con ejercicio moderado, la PCO₂ arterial, la PO₂ y la concentración de iones hidrógeno no cambian de forma significativa (la PCO₂ venosa sube y la PO₂ venosa baja). Los impulsos descendentes de la corteza motora, los receptores articulares y musculares, la detección de la oscilación de la PCO₂ dentro del ciclo respiratorio, las catecolaminas y la temperatura de la sangre son los mecanismos propuestos. [[K2 s. 109]]</li>
    <li>En el ejercicio intenso el metabolismo anaeróbico libera ácido láctico e iones hidrógeno; la estimulación de los quimiorreceptores periféricos lleva la ventilación más allá de la demanda metabólica y hace descender la PCO₂ arterial. Cuando la concentración de iones hidrógeno pasa de 40 a 46 nmol/L (pH 7,40 → ≈7,34), la ventilación aumenta de aproximadamente 5 a 15 L/min. [[K2 s. 109]] [[K1 s. 182]]</li>
    <li>Los agentes volátiles, los barbitúricos y los opioides deprimen la respuesta a la hipercapnia, la hipoxia y la acidosis: disminuye la pendiente de la curva de respuesta al CO₂, la curva se desplaza a la derecha y el umbral apneico se eleva; los agentes volátiles deprimen la respuesta hipóxica incluso a concentraciones muy bajas. Los efectos se prolongan hasta el periodo postoperatorio precoz y aumentan el riesgo de hipoxia. El efecto de los opioides reside en el centro respiratorio, mientras que el doxapram actúa sobre los quimiorreceptores periféricos. [[K2 s. 109]] [[K1 s. 96]]</li>
  </ul>
  <div data-viz="tamam" data-bolum="ek22"></div>
  <nav class="ders-gec" aria-label="Entre capítulos">
    <a href="#/dersler/fizyoloji/22">← Capítulo 22 · Control de la ventilación</a>
    <a href="#/dersler/fizyoloji/23">Siguiente: Capítulo 23 · Circulación pulmonar →</a>
  </nav>
</section>`,
};
