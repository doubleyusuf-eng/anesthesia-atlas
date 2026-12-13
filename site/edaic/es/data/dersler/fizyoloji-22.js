/* Fizyoloji Bölüm 22 · Ventilasyonun kontrolü (K1 İngilizce baskı s. 93–96).
   Ders metni, sorular ve bileşen açıklamaları bu atlas için yazılmıştır; kitaptan metin, tablo ya da şekil kopyalanmaz.
   Her olgusal bilgi K1 sayfa işaretiyle İngilizce özgün sayfaya bağlıdır. Bileşen tarifleri: docs/tasarim/fiz22.md */
VERI.sorular = VERI.sorular || {};
VERI.sorular['fiz22-1'] = {
  no: 1, kok: 'Sobre el centro respiratorio y el bucle de retroalimentación de la ventilación:', kagit: 'Paper A · fisiología, Capítulo 22', kaynak: '[[K1 s. 93–95]]',
  onermeler: [
    { t: 'El grupo respiratorio dorsal controla sobre todo el diafragma y es responsable de la inspiración en reposo.', d: true, n: 'Verdadero. El grupo respiratorio dorsal (GRD), una de las cuatro regiones del centro respiratorio, controla el diafragma y genera la inspiración en reposo. [[K1 s. 93]]' },
    { t: 'El complejo de pre-Boetzinger, considerado el marcapasos de la respiración, se encuentra dentro del grupo respiratorio dorsal.', d: false, n: 'Falso. El complejo de pre-Boetzinger se encuentra dentro del grupo respiratorio ventral (GRV). El GRV controla además los músculos intercostales, inicia la espiración forzada y aumenta la fuerza de la inspiración. [[K1 s. 93]]' },
    { t: 'El centro neumotáxico aumenta la profundidad de la inspiración al modificar los impulsos del GRD.', d: false, n: 'Falso. El centro neumotáxico reduce la profundidad de la inspiración y ajusta con precisión el patrón respiratorio; en cambio, puede aumentar la frecuencia respiratoria. [[K1 s. 93]]' },
    { t: 'El centro apnéustico modifica la actividad de las neuronas del GRD para evitar la sobredistensión de los pulmones.', d: true, n: 'Verdadero. Esa es la función del centro apnéustico; los impulsos de los receptores de estiramiento pulmonar, transmitidos por el vago, también llegan a este centro (reflejo de Hering–Breuer). [[K1 s. 93, 95]]' },
    { t: 'En el bucle de retroalimentación de la ventilación, los efectores son los núcleos respiratorios del tronco encefálico.', d: false, n: 'Falso. Los núcleos respiratorios del tronco encefálico son el centro de control; los efectores son los músculos respiratorios. Los sensores son los quimiorreceptores centrales y periféricos, los receptores de estiramiento pulmonar, los receptores J, los receptores irritantes y los propioceptores articulares. [[K1 s. 93]]' },
  ],
};
VERI.sorular['fiz22-2'] = {
  no: 2, kok: 'Sobre los quimiorreceptores periféricos:', kagit: 'Paper A · fisiología, Capítulo 22', kaynak: '[[K1 s. 93–94]]',
  onermeler: [
    { t: 'Los impulsos aferentes de los cuerpos carotídeos son transportados por el nervio vago.', d: false, n: 'Falso. Las aferencias de los cuerpos carotídeos viajan por el nervio glosofaríngeo; las que viajan por el vago son las de los cuerpos aórticos. [[K1 s. 93]]' },
    { t: 'Los cuerpos aórticos y carotídeos son los únicos quimiorreceptores del organismo que responden a la hipoxemia.', d: true, n: 'Verdadero. Los quimiorreceptores centrales no se estimulan con la hipoxemia; solo los quimiorreceptores periféricos detectan la hipoxemia. [[K1 s. 93–94]]' },
    { t: 'En la anemia grave se estimulan los quimiorreceptores periféricos porque disminuye el contenido de oxígeno de la sangre.', d: false, n: 'Falso. Lo que estimula los quimiorreceptores periféricos es la presión parcial arterial de oxígeno baja, no el contenido bajo de oxígeno; ni la anemia ni la intoxicación por monóxido de carbono estimulan los quimiorreceptores. [[K1 s. 93]]' },
    { t: 'Los quimiorreceptores periféricos son responsables de aproximadamente el 20% de la respuesta ventilatoria del organismo a la hipercapnia.', d: true, n: 'Verdadero. El 80% restante corresponde a los quimiorreceptores centrales. En cambio, los que responden más rápido son los quimiorreceptores periféricos: 1–3 segundos. [[K1 s. 93]]' },
    { t: 'Entre los quimiorreceptores periféricos, los únicos que se estimulan con la acidemia (pH < 7,35) son los cuerpos carotídeos.', d: true, n: 'Verdadero. Los cuerpos aórticos no se estimulan con la acidemia. En la acidosis metabólica profunda (p. ej., cetoacidosis diabética), la estimulación de la ventilación a través de los cuerpos carotídeos origina la respiración de Kussmaul. [[K1 s. 93–94]]' },
  ],
};
VERI.sorular['fiz22-3'] = {
  no: 3, kok: 'Sobre los quimiorreceptores centrales, las respuestas ventilatorias y los fármacos:', kagit: 'Paper A · fisiología, Capítulo 22', kaynak: '[[K1 s. 94–96]]',
  onermeler: [
    { t: 'La acidosis respiratoria estimula los quimiorreceptores centrales más que la acidosis metabólica.', d: true, n: 'Verdadero. El CO₂ puede atravesar la barrera hematoencefálica; los iones H⁺ no. En la acidosis metabólica profunda, la vía que estimula la ventilación son los cuerpos carotídeos. [[K1 s. 94]]' },
    { t: 'Los cambios del pH plasmático estimulan directamente los quimiorreceptores centrales.', d: false, n: 'Falso. Los iones H⁺ y HCO₃⁻ no atraviesan la barrera hematoencefálica, por lo que el pH plasmático no afecta directamente a la ventilación. Lo que atraviesa la barrera es el CO₂; lo que estimula los quimiorreceptores es el H⁺ que este genera allí. [[K1 s. 94]]' },
    { t: 'La baja concentración de proteínas del LCR hace que su pH sea más sensible que el del plasma a los pequeños cambios de PCO₂.', d: true, n: 'Verdadero. En el LCR el efecto tampón es muy escaso; por eso un pequeño aumento de la PCO₂ reduce el pH del LCR más que el del plasma. [[K1 s. 94]]' },
    { t: 'Cuando la hipercapnia se cronifica, la secreción de HCO₃⁻ al LCR normaliza el pH del LCR, pero el aumento de la ventilación minuto persiste.', d: false, n: 'Falso. El aumento de la V̇E no se mantiene y la V̇E vuelve a un nivel cercano al normal: cuando el pH del LCR se normaliza, los quimiorreceptores centrales ya no se estimulan, y la mayor reabsorción renal de HCO₃⁻ también normaliza el pH arterial y reduce el estímulo de los cuerpos carotídeos. El resultado es la pérdida de la sensibilidad al CO₂. [[K1 s. 94]]' },
    { t: 'Los opioides desplazan a la derecha la curva de respuesta al CO₂.', d: true, n: 'Verdadero. El marcado efecto depresor de los opioides sobre el centro respiratorio bulbar atenúa la respuesta tanto a la hipoxemia como a la hipercapnia y desplaza a la derecha la curva de respuesta al CO₂. Los agentes anestésicos también desplazan la curva a la derecha. [[K1 s. 96]]' },
  ],
};

const D22_NAV = [
  ['d22-merkez', 'Bucle y centro respiratorio'], ['d22-periferik', 'Quimiorreceptores periféricos'],
  ['d22-merkezi', 'Quimiorreceptores centrales'], ['d22-girdiler', 'Otras aferencias'],
  ['d22-hipoksi', 'Respuesta a la hipoxemia'], ['d22-co2', 'Hipercapnia y fármacos'],
  ['d22-p1', 'Part I'], ['d22-p2', 'Part II'], ['d22-ozet', 'Resumen'],
];

SAYFALAR['dersler/fizyoloji/22'] = {
  grup: 'dersler', eyebrow: 'Fisiología · Parte 2 · Fisiología respiratoria · Capítulo 22', baslik: 'Control de la ventilación',
  lede: 'Centro respiratorio, quimiorreceptores y otras aferencias; respuesta ventilatoria a la hipoxemia y a la hipercapnia, y cómo la modifican los fármacos. [[K1 s. 93–96]]',
  html: `
<nav class="wrap ders-nav" aria-label="En este capítulo">${D22_NAV.map(([id, ad], i) => `<button type="button" data-scroll="${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="d22-merkez">
  <h2>Bucle de retroalimentación y centro respiratorio</h2>
  <p class="intro">La ventilación se controla mediante bucles neuronales de retroalimentación: sensores → núcleos respiratorios del tronco encefálico (centro de control) → músculos respiratorios (efectores). [[K1 s. 93]]</p>
  <div class="viz">
    <div class="viz-head"><h3>El bucle y las cuatro regiones: ¿qué hace cada una?</h3></div>
    <div data-viz="f22_devre"></div>
    <p class="viz-cap" aria-live="polite"><b>Bucle.</b> Sensor → centro de control → músculos respiratorios; el aumento de la ventilación alveolar reduce la PaCO₂. Use los botones para ver cómo contribuye cada una de las cuatro regiones. [[K1 s. 93]]</p>
    <p class="viz-foot">Dibujo esquemático; las curvas del patrón respiratorio también son esquemáticas (el libro no da cifras). [[K1 s. 93, 95]]</p>
  </div>
  <div class="blk-body">
    <p>Sensores: quimiorreceptores centrales y periféricos, receptores de estiramiento pulmonar, receptores J, receptores irritantes y propioceptores articulares. Las principales aferencias al centro proceden de los quimiorreceptores periféricos y centrales, de los mecanorreceptores y de los receptores bronquiales sensibles a irritantes. [[K1 s. 93]]</p>
    <ul>
      <li><b>Grupo respiratorio dorsal (GRD):</b> controla sobre todo el diafragma; inspiración en reposo.</li>
      <li><b>Grupo respiratorio ventral (GRV):</b> músculos intercostales; inicia la espiración forzada y aumenta la fuerza de la inspiración. Contiene el <b>complejo de pre-Boetzinger</b>, considerado el marcapasos (nota: estas neuronas poseen canales activados por hiperpolarización y regulados por nucleótidos cíclicos, como los del nódulo sinoauricular).</li>
      <li><b>Centro apnéustico:</b> modifica la actividad del GRD para evitar la sobredistensión del pulmón.</li>
      <li><b>Centro neumotáxico:</b> modifica los impulsos del GRD, reduce la profundidad de la inspiración y ajusta con precisión el patrón; puede aumentar la frecuencia respiratoria. [[K1 s. 93]]</li>
    </ul>
  </div>
</section>

<section class="wrap blk ders-sec" id="d22-periferik">
  <h2>Quimiorreceptores periféricos</h2>
  <p class="intro">Los quimiorreceptores periféricos son los sensores más rápidos que vigilan la sangre arterial y los únicos quimiorreceptores que responden a la hipoxemia. [[K1 s. 93]]</p>
  <div class="viz">
    <div class="viz-head"><h3>Quimiorreceptores periféricos: elija el estímulo y observe la respuesta</h3></div>
    <div data-viz="f22_periferik"></div>
    <p class="viz-cap" aria-live="polite"><b>Reposo.</b> Los cuerpos carotídeos y aórticos emiten un flujo basal de impulsos. Elija un estímulo. [[K1 s. 93–94]]</p>
    <p class="viz-foot">Frecuencias de impulsos esquemáticas; el libro no da frecuencias de descarga. [[K1 s. 93–94]]</p>
  </div>
  <div class="blk-body">
    <p>Los <b>cuerpos carotídeos</b> están en la bifurcación carotídea y sus aferencias viajan por el <b>nervio glosofaríngeo</b>; son los más importantes en las respuestas respiratorias. Los <b>cuerpos aórticos</b> están en el cayado aórtico y sus aferencias viajan por el <b>vago</b>; son más importantes en las respuestas cardiovasculares. En relación con su peso, su flujo sanguíneo es muy alto. [[K1 s. 93]]</p>
    <p>Estímulos: <b>PaO₂ baja</b> (el estímulo es la presión parcial, no el contenido: la anemia y la intoxicación por monóxido de carbono no estimulan); <b>PaCO₂ alta</b> (solo el 20% de la respuesta a la hipercapnia, el 80% restante es central; pero es la más rápida, 1–3 s); <b>acidemia</b> (pH &lt; 7,35; solo los carotídeos); <b>hipotensión</b> (cuando disminuye la perfusión aumenta la descarga; por eso la frecuencia respiratoria aumenta durante el desarrollo de un shock séptico sin alteración del intercambio gaseoso). [[K1 s. 93–94]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d22-merkezi">
  <h2>Quimiorreceptores centrales e hipercapnia crónica</h2>
  <p class="intro">Los quimiorreceptores centrales detectan el CO₂ a través del H⁺ que este genera en el tronco encefálico y aportan la mayor parte (80%) de la respuesta a la hipercapnia. [[K1 s. 93–94]]</p>
  <div class="viz">
    <div class="viz-head"><h3>¿Cómo se convierte el CO₂ en señal? Sangre, LCR y quimiorreceptor</h3></div>
    <div data-viz="f22_merkezi"></div>
    <p class="viz-cap" aria-live="polite"><b>1 · Pasa el CO₂.</b> El CO₂ atraviesa libremente la barrera hematoencefálica; el H⁺ y el HCO₃⁻ no. Siga los pasos. [[K1 s. 94]]</p>
    <p class="viz-foot">Corte esquemático. El pH normal del LCR es 7,32 y el del plasma 7,4 [[K1 s. 199]]; los demás valores de pH y V̇<sub>E</sub> son esquemáticos. [[K1 s. 94]]</p>
  </div>
  <div class="blk-body">
    <p>Los receptores están en la superficie ventral del bulbo, cerca del GRV pero separados de él, y solo se estimulan cuando baja el pH del LCR. Como el H⁺ y el HCO₃⁻ no atraviesan la barrera, el pH plasmático no afecta directamente a la ventilación. El CO₂ pasa de la sangre al LCR y al LEC que rodea al receptor; CO₂ + H₂O → H₂CO₃ → H⁺ + HCO₃⁻; el H⁺ estimula el receptor. Así, el pH del LEC es una medida indirecta de la PaCO₂: a mayor PaCO₂, mayor V̇<sub>E</sub>. [[K1 s. 94]]</p>
    <ul>
      <li>En el LCR hay pocas proteínas y poco efecto tampón: el LCR es más sensible que el plasma a los pequeños cambios de PCO₂.</li>
      <li>La acidosis respiratoria estimula con más fuerza que la metabólica (el CO₂ atraviesa la barrera, el H⁺ no). En la acidosis metabólica profunda (cetoacidosis diabética) la vía son los cuerpos carotídeos: respiración de Kussmaul.</li>
      <li>Según el libro, la vasodilatación cerebral en la hipercapnia aumenta el flujo sanguíneo bulbar y refuerza el mecanismo.</li>
      <li>No se estimulan con la hipoxemia; si faltan los quimiorreceptores periféricos, la hipoxemia <b>deprime</b> el centro.</li>
      <li>Las aferencias periféricas y centrales son sinérgicas: la respuesta a hipoxemia + hipercapnia es mayor que la suma de ambos efectos. [[K1 s. 94]]</li>
    </ul>
    <p><b>Hipercapnia crónica</b> (un subgrupo de pacientes con EPOC, paso 5 de la figura): se secreta activamente HCO₃⁻ al LCR y el pH del LCR vuelve a la normalidad; los riñones también reabsorben HCO₃⁻ y normalizan el pH arterial, y disminuye el estímulo carotídeo. La V̇<sub>E</sub> no se mantiene elevada y vuelve a un nivel cercano al normal; se pierde la sensibilidad al CO₂ y el paciente pasa a depender del estímulo hipóxico. Por eso el libro pide precaución al administrar oxígeno: en teoría la respiración podría detenerse. [[K1 s. 94]]</p>
  </div>
  <div class="note plain" style="margin-top:12px"><b>Nota del Atlas · vasodilatación cerebral.</b> Los datos experimentales muestran lo contrario: el aumento del flujo sanguíneo arrastra el CO₂ producido en el tejido (<i>washout</i>), limita el aumento de H⁺ alrededor del quimiorreceptor y atenúa la respuesta central. Cuando se reduce la respuesta vascular cerebral con un fármaco (indometacina), aumenta la respuesta ventilatoria al CO₂.</div>
  <div class="note plain" style="margin-top:10px"><b>Nota del Atlas · oxígeno en la EPOC.</b> En el aumento de la PaCO₂ con oxígeno también intervienen la pérdida de la vasoconstricción pulmonar hipóxica (desajuste V/Q) y el efecto Haldane. El enfoque correcto no es negar el oxígeno, sino titularlo (objetivo de SpO₂ típicamente 88–92%).</div>
</section>

<section class="wrap blk ders-sec" id="d22-girdiler">
  <h2>Mecanorreceptores y otras aferencias</h2>
  <p class="intro">Además de los quimiorreceptores, el centro respiratorio recibe aferencias del pulmón, de los músculos y de los centros superiores del cerebro; la mayoría aumenta la ventilación. [[K1 s. 94–95]]</p>
  <div class="viz">
    <div class="viz-head"><h3>Otras aferencias al centro respiratorio</h3></div>
    <div data-viz="f22_girdiler"></div>
    <p class="viz-cap">Toque una aferencia: su localización, su vía y su efecto sobre la ventilación. [[K1 s. 94–95]]</p>
    <p class="viz-foot">Dibujo esquemático; las posiciones no son anatómicas.</p>
  </div>
  <div class="blk-body">
    <p>La contribución de los <b>mecanorreceptores</b> es discutida: los pulmones trasplantados desnervados muestran una respuesta ventilatoria normal. Los <b>receptores de estiramiento pulmonar</b> están en el músculo liso bronquial; la sobredistensión se transmite por el vago al centro apnéustico y disminuye la profundidad de la inspiración (<b>reflejo de Hering–Breuer</b>). Es poco probable que se active en la respiración normal; puede ser importante en el recién nacido y en el paciente ventilado. Se cree que los <b>husos musculares</b> inician la respuesta ventilatoria al ejercicio. [[K1 s. 94–95]]</p>
    <p>Los <b>receptores J</b> son fibras C amielínicas de la pared alveolar: producen aumento de la ventilación, disnea, bradicardia e hipotensión; se cree que se estimulan en el edema pulmonar y en la embolia. Los <b>receptores irritantes</b> (epitelio de la vía aérea) producen broncoconstricción con los gases nocivos y estimulan la ventilación. El <b>dolor</b>, el <b>tálamo</b> (expresión del libro; el aumento de la temperatura central estimula la ventilación y el centro termorregulador está en el hipotálamo) y el <b>sistema límbico</b> (emoción extrema → hiperventilación) estimulan la ventilación. La <b>corteza cerebral</b> puede suprimir temporalmente de forma voluntaria las demás aferencias; pero tras una breve apnea, el estímulo quimiorreceptor de la hipoxemia o de la hipercapnia supera el control voluntario: el <b>punto de ruptura</b>. [[K1 s. 95]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d22-hipoksi">
  <h2>Respuesta ventilatoria a la hipoxemia</h2>
  <p class="intro">Cuando la PaO₂ cae por debajo de <b>8 kPa</b>, los quimiorreceptores periféricos estimulan con rapidez el centro respiratorio y la V̇<sub>E</sub> aumenta de forma notable. [[K1 s. 95]]</p>
  <div class="viz">
    <div class="viz-head"><h3>Respuesta ventilatoria a la hipoxemia: umbral de 8 kPa y sinergia</h3></div>
    <div data-viz="f22_hipoksi"></div>
    <p class="viz-cap" aria-live="polite"><b>Normocapnia.</b> Con una PaCO₂ de 5,3 kPa, si la PaO₂ supera los 8 kPa, la V̇<sub>E</sub> casi no cambia y por debajo aumenta de forma pronunciada. Añada la curva de hipercapnia. [[K1 s. 95]]</p>
    <p class="viz-foot">Modelo esquemático; el umbral de 8 kPa, la normocapnia de 5,3 y la hipercapnia de 8 kPa proceden de la figura del libro. [[K1 s. 95]]</p>
  </div>
  <p style="margin-top:12px">La hipercapnia refuerza esta respuesta (la curva se eleva). En cambio, la hipoxemia grave y prolongada deprime el centro respiratorio y provoca apnea. [[K1 s. 95]]</p>
</section>

<section class="wrap blk ders-sec" id="d22-co2">
  <h2>Respuesta a la hipercapnia y fármacos</h2>
  <p class="intro">La respuesta de la ventilación al CO₂ es lineal dentro de los límites clínicos normales (PaCO₂ <b>5–10 kPa</b>); los agentes anestésicos y los opioides desplazan esta curva a la derecha. [[K1 s. 96]]</p>
  <div class="viz">
    <div class="viz-head"><h3>Curva de respuesta al CO₂: zona lineal, depresión y desplazamiento a la derecha</h3></div>
    <div data-viz="f22_co2"></div>
    <p class="viz-cap" aria-live="polite"><b>Respuesta normal.</b> Tramo lineal de 5–10 kPa; más arriba la respuesta alcanza un pico y desciende. Use los botones de los fármacos para ver el desplazamiento a la derecha. [[K1 s. 96]]</p>
    <p class="viz-foot">Modelo esquemático; la pendiente, el pico y la magnitud del desplazamiento (1,5 y 2,5 kPa) no figuran como cifras en el libro. [[K1 s. 95–96]]</p>
  </div>
  <div class="blk-body">
    <p>En la hipercapnia el centro se estimula por tres vías: <b>PaCO₂ alta</b> (ambos quimiorreceptores periféricos), <b>pH arterial bajo</b> (carotídeos) y <b>PCO₂ alta del LCR</b> (baja el pH del LEC, quimiorreceptores centrales). En experimentos con animales, en la hipercapnia avanzada la V̇<sub>E</sub> disminuye. [[K1 s. 95–96]]</p>
    <p><b>Todos los agentes anestésicos</b> deprimen el centro respiratorio y los quimiorreceptores periféricos; disminuyen las respuestas a la hipercapnia y a la hipoxemia. Según el libro, los <b>opioides</b> no afectan a la respuesta de los quimiorreceptores, pero deprimen de forma notable el centro respiratorio bulbar; ambas respuestas se atenúan. El estimulante respiratorio <b>doxapram</b> actúa en los quimiorreceptores periféricos; según el libro su mecanismo es incierto. [[K1 s. 96]]</p>
  </div>
  <div class="note plain" style="margin-top:12px"><b>Nota del Atlas.</b> El cuerpo carotídeo tiene receptores µ-opioides; los opioides atenúan también el quimiorreflejo periférico. El doxapram actúa inhibiendo los canales de potasio TASK de las células glómicas; a dosis altas tiene también efecto central.</div>
</section>

<section class="wrap blk ders-sec" id="d22-p1">
  <h2>En Part I</h2>
  <p class="intro">Las preguntas MTF de este capítulo se centran sobre todo en asociaciones y cifras: las cuatro regiones del tronco encefálico y sus funciones, la localización del complejo de pre-Boetzinger, qué nervio transporta la aferencia de cada cuerpo, el único grupo de quimiorreceptores que responde a la hipoxemia, la distinción entre presión parcial y contenido (la anemia y el monóxido de carbono no estimulan), el reparto 20%–80% y el tiempo de respuesta de 1–3 segundos, la estimulación por acidemia solo de los cuerpos carotídeos, el paso del CO₂ y no del H⁺ por la barrera hematoencefálica, la baja capacidad tampón del LCR, la adaptación del HCO₃⁻ en la hipercapnia crónica, el umbral de 8 kPa, el rango lineal de 5–10 kPa y el desplazamiento a la derecha de la curva por los fármacos. Las preguntas siguientes se han escrito para este atlas.</p>
  <div class="viz"><div data-viz="mtf" data-q="fiz22-1"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="fiz22-2"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="fiz22-3"></div></div>
</section>

<section class="wrap blk ders-sec" id="d22-p2">
  <h2>En Part II (SOE 1)</h2>
  <div class="card soe-soru"><span class="tag basic">Pregunta de apertura · ejemplo</span><p style="margin-top:10px;font-size:18px"><b>«¿Cómo se controla la ventilación? Dibuje la respuesta ventilatoria a la hipercapnia y explique cómo modifican esta curva los agentes anestésicos y los opioides.»</b></p><p class="small muted" style="margin-top:6px">Pregunta escrita para este atlas, similar a la apertura de un SOE 1. Tiempo de preparación: 10 minutos.</p></div>
  <h3 style="margin:18px 0 10px">Esquema de respuesta</h3>
  <ol class="iskelet">
    <li><b>Establezca el marco.</b> La ventilación se controla mediante bucles neuronales de retroalimentación: sensores (quimiorreceptores centrales y periféricos, receptores de estiramiento pulmonar, receptores J, receptores irritantes, propioceptores articulares), centro de control (núcleos respiratorios del tronco encefálico) y efectores (músculos respiratorios). [[K1 s. 93]]</li>
    <li><b>Describa el centro de control con las cuatro regiones.</b> GRD: diafragma, inspiración en reposo. GRV: músculos intercostales, espiración forzada y fuerza de la inspiración; se considera que el complejo de pre-Boetzinger es el marcapasos. Centro apnéustico: evita la sobredistensión. Centro neumotáxico: reduce la profundidad de la inspiración, ajusta con precisión el patrón, puede aumentar la frecuencia respiratoria. [[K1 s. 93]]</li>
    <li><b>Quimiorreceptores periféricos.</b> Cuerpos carotídeos (bifurcación, nervio glosofaríngeo, principales en las respuestas respiratorias) y cuerpos aórticos (cayado aórtico, vago, mayor papel en las respuestas cardiovasculares). Estímulos: PaO₂ baja (presión parcial, no contenido), PaCO₂ alta (el 20% de la respuesta, pero la más rápida, con 1–3 s), acidemia (solo los carotídeos), hipotensión. [[K1 s. 93–94]]</li>
    <li><b>Quimiorreceptores centrales.</b> Superficie ventral del bulbo, cerca del GRV pero separados de él. El CO₂ atraviesa la barrera; el H⁺ y el HCO₃⁻ no; CO₂ + H₂O → H₂CO₃ → H⁺ + HCO₃⁻; el H⁺ estimula el receptor. En el LCR el efecto tampón es escaso, por lo que la sensibilidad es alta. La acidosis respiratoria estimula con más fuerza que la metabólica; no se estimulan con la hipoxemia y, si faltan los quimiorreceptores periféricos, la hipoxemia deprime el centro. Las aferencias son sinérgicas. Si se pregunta por la vasodilatación cerebral, mencione a la vez la afirmación del libro («refuerza») y el efecto de arrastre de la Nota del Atlas anterior. [[K1 s. 94]]</li>
    <li><b>Pase brevemente por las demás aferencias.</b> La contribución de los mecanorreceptores es discutida (en los pulmones trasplantados desnervados la respuesta es normal); reflejo de Hering–Breuer, husos musculares; receptores J, receptores irritantes, dolor, tálamo (temperatura), sistema límbico, corteza cerebral y punto de ruptura. [[K1 s. 94–95]]</li>
    <li><b>Defina las dos respuestas.</b> Hipoxemia: con PaO₂ por debajo de 8 kPa los quimiorreceptores periféricos estimulan rápidamente el centro respiratorio; la hipercapnia refuerza la respuesta; la hipoxemia grave y prolongada deprime el centro y provoca apnea. Hipercapnia: la PaCO₂ alta, el pH arterial bajo y la PCO₂ alta en el LCR estimulan el centro respiratorio; la respuesta es lineal en el intervalo de 5–10 kPa y disminuye en la hipercapnia avanzada. [[K1 s. 95–96]]</li>
    <li><b>Termine con los fármacos y la clínica.</b> Todos los agentes anestésicos deprimen el centro respiratorio y los quimiorreceptores periféricos; los opioides deprimen sobre todo el centro respiratorio bulbar; ambos desplazan a la derecha la curva de respuesta al CO₂. El doxapram actúa en los quimiorreceptores periféricos. En la hipercapnia crónica (un subgrupo de pacientes con EPOC), la secreción de HCO₃⁻ al LCR y la adaptación renal hacen perder la sensibilidad al CO₂; el paciente pasa a depender del estímulo hipóxico y se requiere precaución al administrar oxígeno. [[K1 s. 94, 96]]</li>
  </ol>
  <div class="cols" style="margin-top:16px">
    <div class="note"><b>Dibuje.</b> La guía recomienda empezar la respuesta con un diagrama [[S6 s. 11]]. Aquí son eficaces dos dibujos. El primero es el esquema del bucle: sensores → centro de control (nombre las cuatro regiones dentro de un recuadro) → músculos respiratorios → ventilación alveolar → PaCO₂, con una flecha de retroalimentación hacia los sensores. El segundo es la curva de respuesta al CO₂: eje horizontal PaCO₂ (kPa), eje vertical V̇<sub>E</sub> (L/min); trace una recta en el intervalo de 5–10 kPa, en el extremo de PaCO₂ alta haga que la curva alcance un pico y descienda («depresión respiratoria») y añada al lado una curva discontinua desplazada a la derecha, rotulada «agentes anestésicos y opioides». Si se pide, dibuje también la curva de hipoxemia: un aumento que se hace pronunciado por debajo de 8 kPa y una segunda curva desplazada hacia arriba por la hipercapnia. [[K1 s. 95–96]]</div>
    <div class="note plain"><b>Posibles preguntas adicionales.</b> ¿Por qué nervios viajan las aferencias de los cuerpos carotídeos y aórticos? ¿Por qué no se estimulan los quimiorreceptores periféricos en un paciente anémico? Cuando baja el pH plasmático, ¿cómo aumenta la ventilación y a través de qué receptor? En la cetoacidosis diabética, ¿cuál es la vía de la respiración de Kussmaul? Al administrar oxígeno a un paciente con EPOC e hipercapnia crónica, ¿a qué presta atención? ¿Cómo afecta a la respuesta central el aumento del flujo sanguíneo cerebral en la hipercapnia? ¿Qué determina el punto de ruptura de la apnea voluntaria? ¿Dónde actúa el doxapram? Todas las respuestas están en las secciones anteriores. [[K1 s. 93–96]]</div>
  </div>
</section>

<section class="wrap blk ders-sec" id="d22-ozet">
  <h2>Resumen</h2>
  <ul class="ozet">
    <li>La ventilación se controla mediante bucles de retroalimentación: sensores (quimiorreceptores centrales y periféricos, receptores de estiramiento pulmonar, receptores J, receptores irritantes, propioceptores articulares), centro de control (núcleos respiratorios del tronco encefálico) y efectores (músculos respiratorios). [[K1 s. 93]]</li>
    <li>Cuatro regiones: el GRD controla el diafragma y la inspiración en reposo; el GRV, los músculos intercostales, la espiración forzada y la fuerza de la inspiración (contiene el complejo de pre-Boetzinger, considerado el marcapasos); el centro apnéustico evita la sobredistensión; el centro neumotáxico reduce la profundidad y ajusta con precisión el patrón. [[K1 s. 93]]</li>
    <li>Los cuerpos carotídeos (nervio glosofaríngeo) son el principal sensor de las respuestas respiratorias; los cuerpos aórticos (vago) intervienen más en las respuestas cardiovasculares. [[K1 s. 93]]</li>
    <li>Los quimiorreceptores periféricos se estimulan con PaO₂ baja, PaCO₂ alta, acidemia (solo los carotídeos) e hipotensión; el estímulo es la presión parcial, no el contenido (la anemia y la intoxicación por CO no estimulan). Son responsables del 20% de la respuesta a la hipercapnia, pero son los que responden más rápido, en 1–3 segundos. [[K1 s. 93–94]]</li>
    <li>Los quimiorreceptores centrales están en la superficie ventral del bulbo y solo se estimulan cuando baja el pH del LCR: el CO₂ atraviesa la barrera; el H⁺ y el HCO₃⁻ no. El bajo contenido proteico del LCR reduce el efecto tampón y aumenta la sensibilidad; la acidosis respiratoria estimula con más fuerza que la metabólica (en la acidosis metabólica profunda la vía son los cuerpos carotídeos: respiración de Kussmaul). [[K1 s. 94]]</li>
    <li>Los quimiorreceptores centrales no se estimulan con la hipoxemia; si faltan los quimiorreceptores periféricos, la hipoxemia deprime el centro respiratorio. Las aferencias periféricas y centrales son sinérgicas. [[K1 s. 94]]</li>
    <li>En la hipercapnia crónica, la secreción de HCO₃⁻ al LCR y la reabsorción renal de HCO₃⁻ normalizan los pH; se pierde la sensibilidad al CO₂, el paciente pasa a depender del estímulo hipóxico y se requiere precaución al administrar oxígeno. [[K1 s. 94]]</li>
    <li>Con PaO₂ por debajo de 8 kPa los quimiorreceptores periféricos aumentan con rapidez la V̇<sub>E</sub> (la hipercapnia refuerza esta respuesta); la hipoxemia grave y prolongada provoca apnea. La respuesta al CO₂ es lineal en el intervalo de 5–10 kPa y disminuye en la hipercapnia avanzada; los agentes anestésicos y los opioides desplazan la curva a la derecha; el doxapram actúa en los quimiorreceptores periféricos. [[K1 s. 95–96]]</li>
  </ul>
  <div data-viz="tamam" data-bolum="22"></div>
  <nav class="ders-gec" aria-label="Entre capítulos">
    <a href="#/dersler/fizyoloji/21">← Capítulo 21 · Trabajo respiratorio</a>
    <a href="#/dersler/fizyoloji/ek22">Siguiente: Lección complementaria · Efecto de la apnea voluntaria, el ejercicio y los agentes anestésicos sobre el control de la ventilación →</a>
  </nav>
</section>`,
};
