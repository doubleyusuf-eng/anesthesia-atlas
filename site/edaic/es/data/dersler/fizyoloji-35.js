/* Fizyoloji Bölüm 35 · Arteriyel basınç dalga biçimleri (K1 İngilizce baskı s. 155–157).
   Ders metni, sorular ve bileşen açıklamaları bu atlas için yazılmıştır; kitaptan metin, tablo ya da şekil kopyalanmaz.
   Her olgusal bilgi K1 sayfa işaretiyle İngilizce özgün sayfaya bağlıdır. */
VERI.sorular = VERI.sorular || {};
VERI.sorular['fiz35-1'] = {
  no: 1, kok: 'Sobre el efecto Windkessel y la onda de presión arterial:', kagit: 'Paper A · fisiología, Capítulo 35', kaynak: '[[K1 s. 155]]',
  onermeler: [
    { t: 'El pulso que se palpa con el dedo sobre la arteria radial es la onda de flujo sanguíneo.', d: false, n: 'Falso. Lo que se palpa como pulso es la onda de presión que se genera por la distensión de la pared aórtica en la sístole; no es la onda de flujo. [[K1 s. 155]]' },
    { t: 'La velocidad de propagación de la onda de presión por el árbol arterial es muy superior a la velocidad media de la sangre en la aorta.', d: true, n: 'Verdadero. La onda de presión viaja a unos 4 m/s, mientras que la velocidad media de la sangre en la aorta es de 20 cm/s. [[K1 s. 155]]' },
    { t: 'En la diástole, el retroceso elástico de la pared aórtica convierte la energía potencial almacenada en energía cinética y mantiene el flujo sanguíneo.', d: true, n: 'Verdadero. Es el efecto Windkessel; mantiene el flujo anterógrado en la diástole y, con ello, la presión diastólica. [[K1 s. 155]]' },
    { t: 'Con la edad aumenta la distensibilidad de la pared aórtica; esto explica la hipertensión diastólica del anciano.', d: false, n: 'Falso. Con la edad la elastina se degenera y disminuye la distensibilidad aórtica; el volumen sistólico produce un mayor aumento de presión y en el anciano se desarrolla hipertensión sistólica. [[K1 s. 155]]' },
    { t: 'El cierre de la válvula aórtica produce la incisura dicrota en la rama descendente de la onda aórtica.', d: true, n: 'Verdadero. En la aorta, el descenso regular de la curva se interrumpe con la incisura dicrota al cerrarse la válvula aórtica. [[K1 s. 155]]' },
  ],
};
VERI.sorular['fiz35-2'] = {
  no: 2, kok: 'Cuando el lugar de medida pasa de la aorta a las arterias periféricas, en la onda de presión arterial:', kagit: 'Paper A · fisiología, Capítulo 35', kaynak: '[[K1 s. 156]]',
  onermeler: [
    { t: 'La presión diastólica disminuye.', d: true, n: 'Verdadero. En sentido distal la presión diastólica disminuye. [[K1 s. 156]]' },
    { t: 'La presión sistólica disminuye.', d: false, n: 'Falso. Hacia la periferia, el ascenso se hace más pronunciado y la presión sistólica aumenta. [[K1 s. 156]]' },
    { t: 'La presión arterial media disminuye de forma marcada.', d: false, n: 'Falso. La PAM es relativamente constante con independencia del lugar de medida; este es uno de los motivos por los que la PAM se considera la medida más importante de la presión arterial. [[K1 s. 156]]' },
    { t: 'La incisura dicrota se desplaza hacia abajo en la curva y, en lugar de una muesca brusca, se convierte en una onda dicrota.', d: true, n: 'Verdadero. La onda dicrota periférica no se debe al cierre de la válvula aórtica, sino a las reflexiones de la onda de presión. [[K1 s. 156]]' },
    { t: 'La onda dicrota de la arteria femoral se debe principalmente al cierre de la válvula aórtica.', d: false, n: 'Falso. El cambio de forma y de posición de la onda dicrota en la periferia se debe a que esta se origina por las reflexiones de la onda de presión. [[K1 s. 156]]' },
  ],
};
VERI.sorular['fiz35-3'] = {
  no: 3, kok: 'Sobre la información que puede obtenerse de la onda de presión arterial:', kagit: 'Paper A · fisiología, Capítulo 35', kaynak: '[[K1 s. 156–157]]',
  onermeler: [
    { t: 'Una onda delgada y puntiaguda, con descenso pronunciado y una incisura dicrota baja, sugiere RVS alta.', d: false, n: 'Falso. El descenso pronunciado y la incisura dicrota baja indican RVS baja; una incisura dicrota alta significa RVS alta. [[K1 s. 156]]' },
    { t: 'En la estenosis aórtica la pendiente del ascenso puede estar reducida y la presión de pulso disminuye.', d: true, n: 'Verdadero. En la estenosis aórtica la pendiente del ascenso a veces disminuye; en la onda, la presión de pulso es baja. [[K1 s. 156–157]]' },
    { t: 'En la insuficiencia aórtica la onda puede tener aspecto bisferiens (de doble pico) y la presión de pulso está aumentada.', d: true, n: 'Verdadero. En la insuficiencia aórtica la contractilidad suele ser normal; la onda puede tener doble pico y la presión de pulso es amplia. [[K1 s. 156–157]]' },
    { t: 'En un paciente ventilado con presión positiva, la variación respiratoria de la presión sistólica de un latido a otro es un indicador de hipovolemia.', d: true, n: 'Verdadero. La variación se debe a que la precarga cambia a lo largo del ciclo respiratorio. [[K1 s. 156]]' },
    { t: 'El volumen sistólico es proporcional al área bajo la parte diastólica de la onda.', d: false, n: 'Falso. El volumen sistólico es proporcional al área bajo la parte sistólica; el análisis del contorno del pulso calcula el gasto cardiaco a partir de ella. [[K1 s. 156]]' },
  ],
};

const D35_NAV = [
  ['d35-windkessel', 'Windkessel'], ['d35-dalga', 'Onda de presión'], ['d35-aort', 'Onda aórtica'],
  ['d35-periferik', 'Arterias periféricas'], ['d35-bilgi', 'Qué revela la onda'], ['d35-p1', 'Part I'], ['d35-p2', 'Part II'], ['d35-ozet', 'Resumen'],
];

SAYFALAR['dersler/fizyoloji/35'] = {
  grup: 'dersler', eyebrow: 'Fisiología · Parte 3 · Fisiología cardiovascular · Capítulo 35', baslik: 'Formas de onda de la presión arterial',
  lede: 'La frecuencia y las características del pulso se utilizan en el diagnóstico desde hace miles de años; la canulación arterial, además, permite obtener información numérica de la onda. [[K1 s. 155]]',
  html: `
<nav class="wrap ders-nav" aria-label="En este capítulo">${D35_NAV.map(([id, ad], i) => `<button type="button" data-scroll="${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="d35-windkessel">
  <h2>Efecto Windkessel: la aorta elástica es un depósito de presión</h2>
  <p class="intro">La aorta se distiende en la sístole y almacena el volumen sistólico; en la diástole retrocede elásticamente y lo impulsa hacia delante, de modo que el bombeo intermitente del corazón genera una presión continua en los tejidos. [[K1 s. 155]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>La aorta se distiende y luego retrocede</h3></div>
    <div data-viz="f35_windkessel"></div>
    <p class="viz-cap" aria-live="polite"><b>Aorta joven y elástica.</b> En la sístole el VI expulsa un volumen sistólico de unos 70 mL; la aorta se dilata y la presión sube de 80 solo hasta 120 mmHg. En la diástole la pared retrocede y el flujo continúa. Reduzca la distensibilidad (compliancia). [[K1 s. 155]]</p>
    <p class="viz-foot">Modelo esquemático. Los 70 mL, los 120/80 mmHg y la hipertensión sistólica con la edad proceden del libro [[K1 s. 155]]; los valores de presión en la aorta rígida son representativos.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>La sangre expulsada transporta energía cinética; en la pared aórtica distendida, en cambio, se almacena energía potencial. En la diástole, el retroceso de la pared convierte de nuevo esa energía potencial en energía cinética: se mantienen el flujo anterógrado y la presión arterial diastólica (PAD). Junto con las válvulas cardiacas, este efecto convierte la onda de presión sinusoidal del corazón en una presión positiva y constante en los tejidos, como la conversión de corriente alterna en corriente continua. [[K1 s. 155]]</p>
    <p>Con la edad, la elastina de la pared aórtica se degenera y la distensibilidad disminuye. Una aorta rígida no puede acomodar el volumen sistólico sin un gran aumento de presión; esta es la causa de la hipertensión sistólica en el anciano. [[K1 s. 155]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d35-dalga">
  <h2>La onda de presión es más rápida que la onda de flujo</h2>
  <p class="intro">La eyección de sangre a la aorta genera dos ondas: una onda de presión y una onda de flujo; lo que se palpa como pulso es la onda de presión. [[K1 s. 155]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>La carrera de las dos ondas</h3></div>
    <div data-viz="f35_yayilim"></div>
    <p class="viz-cap" aria-live="polite"><b>Un latido.</b> La onda de presión (el abombamiento de la pared) avanza a ≈ 4 m/s, mientras que la sangre lo hace a una media de 20 cm/s. Cuando la onda de presión ya ha llegado al dedo que palpa el pulso en la muñeca, la sangre aún no ha salido de la aorta. [[K1 s. 155]]</p>
    <p class="viz-foot">Las velocidades proceden del libro [[K1 s. 155]]; la longitud de la arteria y los tiempos son esquemáticos.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>La onda de presión se origina por la distensión de la pared elástica de la aorta en la sístole y se propaga a lo largo de la pared por el árbol arterial. La sangre fluye mucho más despacio; por eso el pulso radial refleja la onda de presión y no la de flujo. [[K1 s. 155]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d35-aort">
  <h2>Onda en la aorta: ascenso, pico, incisura dicrota</h2>
  <p class="intro">La onda aórtica se lee a partir del final de la diástole: cuando el VI expulsa la sangre, la presión asciende hasta el pico sistólico y luego desciende hasta el valle diastólico; el descenso lo interrumpe el cierre de la válvula aórtica. [[K1 s. 155]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Presión aórtica en un ciclo cardiaco</h3></div>
    <div data-viz="f35_aort"></div>
    <p class="viz-cap" aria-live="polite"><b>1 · Final de la diástole.</b> La presión está en el valle, PAD 80 mmHg. La válvula aórtica está a punto de abrirse. Siga el ciclo paso a paso con el botón Siguiente. [[K1 s. 155]]</p>
    <p class="viz-foot">Las presiones (120/80 mmHg) proceden del libro [[K1 s. 155]]; la forma de la curva y los tiempos son esquemáticos.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>En el ascenso la sangre entra en la aorta y la presión aumenta; el pico es la presión arterial sistólica (PAS). Cuando se cierra la válvula aórtica, el descenso regular se interrumpe con una breve muesca: la incisura dicrota. En la diástole, a medida que la sangre sale de la aorta, la presión desciende hasta la PAD. [[K1 s. 155]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d35-periferik">
  <h2>En las arterias periféricas la onda cambia, la PAM no</h2>
  <p class="intro">Cuanto más distal es el punto de medición, más puntiaguda se vuelve la onda: la PAS aumenta, la PAD disminuye, pero la presión arterial media (PAM) permanece relativamente constante. [[K1 s. 156]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Onda desde la aorta hasta la arteria dorsal del pie</h3></div>
    <div data-viz="f35_bolge"></div>
    <p class="viz-cap" aria-live="polite"><b>Aorta.</b> Ascenso relativamente lento, incisura dicrota nítida y alta; se origina por el cierre de la válvula aórtica. Seleccione un punto de medición más distal. [[K1 s. 155–156]]</p>
    <p class="viz-foot">Esquemático. Los lugares de medida y el sentido de los cambios proceden del libro [[K1 s. 156]]; los valores de presión en cada lugar son representativos.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>En sentido distal el ascenso se hace más pronunciado; la incisura dicrota baja en la curva y deja de ser una interrupción brusca para convertirse en una onda dicrota. El motivo es que la onda dicrota periférica no se origina por el cierre de la válvula aórtica, sino por las reflexiones de la onda de presión. [[K1 s. 156]]</p>
    <p>Que la PAM permanezca casi igual con independencia del lugar de medida es otro motivo por el que se considera la medida más importante de la presión arterial. [[K1 s. 156]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d35-bilgi">
  <h2>¿Qué más se puede leer en la onda?</h2>
  <p class="intro">La línea arterial se usa a menudo solo para la PAS, la PAD, la PAM y la frecuencia cardiaca; sin embargo, el ascenso, el descenso, la oscilación respiratoria y el área de la onda aportan información sobre la contractilidad, la RVS, el estado volémico y el volumen sistólico. [[K1 s. 156]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Ondas características</h3></div>
    <div data-viz="f35_morfoloji"></div>
    <p class="viz-cap" aria-live="polite"><b>«Normal».</b> La pendiente del ascenso refleja la contractilidad; la forma del descenso y la altura de la incisura dicrota reflejan la RVS. Seleccione una situación. [[K1 s. 156–157]]</p>
    <p class="viz-foot">Ondas esquemáticas; el sentido de los cambios y las etiquetas proceden del libro [[K1 s. 156–157]], los valores numéricos son representativos.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p><b>Contractilidad.</b> La pendiente del ascenso indica la presión generada por unidad de tiempo: un ascenso pronunciado sugiere una contracción más fuerte. En la estenosis aórtica (EAo) la pendiente a veces disminuye y la presión de pulso es baja. En la insuficiencia aórtica (IAo) la contractilidad suele ser normal; la onda con frecuencia tiene aspecto bisferiens (de doble pico) y la presión de pulso está aumentada. [[K1 s. 156–157]]</p>
    <p><b>Resistencia vascular sistémica (RVS).</b> El descenso refleja la RVS. Un descenso pronunciado y una incisura dicrota baja indican RVS baja; la onda parece delgada y puntiaguda. Una incisura dicrota alta sugiere RVS alta. [[K1 s. 156–157]]</p>
  </div>
  <div class="viz" style="margin-top:18px">
    <div class="viz-head"><h3>Oscilación respiratoria durante la ventilación con presión positiva (VPP)</h3></div>
    <div data-viz="f35_solunum"></div>
    <p class="viz-cap" aria-live="polite"><b>Normovolemia.</b> Los picos sistólicos varían poco con la respiración. Reduzca el volumen: entre la inspiración y la espiración aumenta la diferencia latido a latido. El área 1 corresponde al mayor volumen sistólico y el área 2, al menor. [[K1 s. 156–157]]</p>
    <p class="viz-foot">Esquemático: el patrón de 0–15 s, inspiración–espiración–inspiración, procede del libro [[K1 s. 157]]; las magnitudes de la oscilación y los valores de VVS son representativos.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p><b>Hipovolemia.</b> En un paciente ventilado con presión positiva, la oscilación respiratoria de la onda arterial es un indicador de hipovolemia: como la precarga cambia a lo largo del ciclo respiratorio, la presión sistólica varía de un latido a otro. [[K1 s. 156]]</p>
    <p><b>Análisis del contorno del pulso.</b> El volumen sistólico es proporcional al área bajo la parte sistólica de la onda; el análisis del contorno del pulso calcula el gasto cardiaco a partir de ella (Capítulo 29). La variación del volumen sistólico (VVS) se obtiene a partir del menor (área 2) y del mayor (área 1) volumen sistólico. [[K1 s. 156]]</p>
  </div>
  <div class="note plain" style="margin-top:12px"><b>Nota del Atlas.</b> El libro define la VVS como «el menor volumen sistólico dividido por el mayor»; eso es un cociente, no una variación. Los monitores clínicos calculan la VVS como (VSmáx − VSmín) / VSmedio × 100%.</div>
</section>

<section class="wrap blk ders-sec" id="d35-p1">
  <h2>En Part I</h2>
  <p class="intro">Las preguntas MTF de este capítulo abordan el efecto Windkessel y la hipertensión sistólica con la edad, la diferencia entre la onda de presión (≈ 4 m/s) y la velocidad del flujo (20 cm/s), el origen de la incisura dicrota, el cambio de PAS–PAD–PAM en sentido distal y la lectura clínica de la onda (EAo, IAo, RVS, oscilación respiratoria, análisis del contorno del pulso). Las preguntas siguientes se han escrito para este atlas.</p>
  <div class="viz"><div data-viz="mtf" data-q="fiz35-1"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="fiz35-2"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="fiz35-3"></div></div>
</section>

<section class="wrap blk ders-sec" id="d35-p2">
  <h2>En Part II (SOE 1)</h2>
  <div class="card soe-soru"><span class="tag basic">Pregunta inicial · ejemplo</span><p style="margin-top:10px;font-size:18px"><b>«Dibuje la onda que aparece en el monitor de un paciente con una cánula en la arteria radial y explique sus partes. ¿En qué se diferencia de la onda medida en la aorta y qué otra información puede obtener de esta onda?»</b></p><p class="small muted" style="margin-top:6px">Pregunta escrita para este atlas, similar a la apertura de un SOE 1. Tiempo de preparación: 10 minutos.</p></div>
  <h3 style="margin:18px 0 10px">Esquema de respuesta</h3>
  <ol class="iskelet">
    <li><b>Windkessel.</b> El VI expulsa ≈ 70 mL; la aorta elástica se distiende y la presión sube de 80 a 120 mmHg. En la diástole el retroceso convierte la energía potencial en energía cinética y mantiene el flujo y la PAD: la bomba intermitente produce una presión constante en los tejidos (CA → CC). Con la edad, la pérdida de elastina → hipertensión sistólica. [[K1 s. 155]]</li>
    <li><b>Onda de presión.</b> Se origina por la distensión de la pared y se propaga a ≈ 4 m/s; la velocidad media de la sangre en la aorta es de 20 cm/s. El pulso es la onda de presión. [[K1 s. 155]]</li>
    <li><b>Onda aórtica.</b> Final de la diástole → se abre la válvula, ascenso → PAS → descenso → se cierra la válvula aórtica: incisura dicrota → descenso hasta la PAD en la diástole. [[K1 s. 155]]</li>
    <li><b>Diferencia en la periferia.</b> Ascenso más pronunciado, PAS más alta, PAD más baja, PAM relativamente constante; la incisura dicrota baja y se convierte en onda dicrota, porque se origina por reflexiones. [[K1 s. 156]]</li>
    <li><b>Información adicional.</b> La pendiente del ascenso indica la contractilidad (en la EAo disminuye, con presión de pulso baja; en la IAo, bisferiens, con presión de pulso amplia); el descenso y la incisura dicrota indican la RVS (incisura baja, RVS baja; incisura alta, RVS alta). [[K1 s. 156–157]]</li>
    <li><b>Volumen y gasto.</b> En la VPP, la oscilación respiratoria de la presión sistólica indica hipovolemia (variación de la precarga); el área sistólica es proporcional al volumen sistólico → gasto cardiaco por análisis del contorno del pulso y VVS (área 1 la mayor, área 2 la menor). [[K1 s. 156–157]]</li>
  </ol>
  <div class="cols" style="margin-top:16px">
    <div class="note"><b>Dibuje.</b> La guía recomienda empezar la respuesta con un diagrama [[S6 s. 11]]. Eje y: 60–120 mmHg; eje x: tiempo (s). Dibuje una onda aórtica: PAS 120, PAD 80, con una incisura dicrota nítida rotulada «se cierra la válvula aórtica». Añada al lado la onda radial: pico más pronunciado y alto, valle más bajo y una onda dicrota suave por debajo; y una línea horizontal de PAM que atraviese ambas.</div>
    <div class="note plain"><b>Posibles preguntas adicionales.</b> ¿Por qué se debilita el efecto Windkessel en el anciano y cuál es la consecuencia? ¿Por qué el pulso no es la onda de flujo? ¿Por qué la incisura dicrota baja en la periferia? ¿Qué aspecto tiene la onda con RVS baja? ¿Cómo se deducen el estado volémico y el volumen sistólico a partir de la onda arterial? Todas las respuestas están en las secciones anteriores. [[K1 s. 155–157]]</div>
  </div>
</section>

<section class="wrap blk ders-sec" id="d35-ozet">
  <h2>Resumen</h2>
  <ul class="ozet">
    <li>Windkessel: la aorta se distiende en la sístole y almacena ≈ 70 mL (80 → 120 mmHg); en la diástole retrocede y mantiene el flujo y la PAD; junto con las válvulas convierte la presión pulsátil en una presión constante en los tejidos. [[K1 s. 155]]</li>
    <li>La degeneración de la elastina con la edad reduce la distensibilidad aórtica; la consecuencia es la hipertensión sistólica del anciano. [[K1 s. 155]]</li>
    <li>El pulso es la onda de presión, que se propaga a ≈ 4 m/s; la velocidad media de la sangre en la aorta es de solo 20 cm/s. [[K1 s. 155]]</li>
    <li>En la aorta, la incisura dicrota se debe al cierre de la válvula aórtica; en la periferia baja y se convierte en una onda dicrota originada por reflexiones. [[K1 s. 155–156]]</li>
    <li>Hacia la periferia: el ascenso se hace más pronunciado, la PAS aumenta, la PAD disminuye y la PAM permanece relativamente constante. [[K1 s. 156]]</li>
    <li>La pendiente del ascenso indica la contractilidad (en la EAo disminuye; en la IAo, bisferiens y presión de pulso amplia); el descenso y la altura de la incisura indican la RVS. [[K1 s. 156–157]]</li>
    <li>En la VPP, la oscilación respiratoria indica hipovolemia; el área sistólica es proporcional al volumen sistólico: análisis del contorno del pulso, gasto cardiaco, VVS. [[K1 s. 156–157]]</li>
  </ul>
  <div data-viz="tamam" data-bolum="35"></div>
  <nav class="ders-gec" aria-label="Entre capítulos">
    <a href="#/dersler/fizyoloji/34">← Capítulo 34 · Sistema arterial</a>
    <a href="#/dersler/fizyoloji/36">Siguiente: Capítulo 36 · Capilares y endotelio →</a>
  </nav>
</section>`,
};
