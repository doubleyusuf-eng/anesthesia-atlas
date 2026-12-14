(function () {
  'use strict';

  VERI.sorular = VERI.sorular || {};

  function sekil(id, baslik, ekstra) {
    const ic = Array.isArray(ekstra)
      ? `<p class="viz-alt-metin">${baslik}:</p><ul>${ekstra.map((m) => `<li>${m}</li>`).join('')}</ul>`
      : `<p class="viz-alt-metin">${ekstra || baslik}</p>`;
    return `<div class="viz"><div class="viz-baslik">${baslik}</div><div data-viz="${id}">${ic}</div><p class="viz-cap" aria-live="polite"></p></div>`;
  }

  SAYFALAR['dersler/klinik/18e'] = {
    grup: 'dersler',
    eyebrow: 'Anestesia clínica · Capítulo 18 · Lección 18e',
    baslik: 'Reanimación fetal y neonatal y cirugía no obstétrica en la gestante',
    lede: 'Interpretación de la frecuencia cardiaca fetal y reanimación intrauterina, puntuación de Apgar y manejo del meconio, algoritmo de reanimación neonatal de la AHA, fármacos neonatales, periodos teratogénicos y caso de apendicitis en la gestante.',
    html: `
<nav class="wrap ders-nav" aria-label="En esta lección">
  <a href="#/dersler/klinik/18e" data-scroll="kl18e-fetal">Reanimación fetal y FCF</a>
  <a href="#/dersler/klinik/18e" data-scroll="kl18e-apgar">Cuidados del recién nacido, Apgar y meconio</a>
  <a href="#/dersler/klinik/18e" data-scroll="kl18e-nrp">Recién nacido deprimido y NRP</a>
  <a href="#/dersler/klinik/18e" data-scroll="kl18e-ilac">Acceso vascular, líquidos y fármacos</a>
  <a href="#/dersler/klinik/18e" data-scroll="kl18e-nonobstetrik">Cirugía no obstétrica y teratogenicidad</a>
  <a href="#/dersler/klinik/18e" data-scroll="kl18e-olgu">Discusión del caso: apendicitis en la gestante</a>
  <a href="#/dersler/klinik/18e" data-scroll="kl18e-p1">Part I</a>
  <a href="#/dersler/klinik/18e" data-scroll="kl18e-p2">Part II</a>
  <a href="#/dersler/klinik/18e" data-scroll="kl18e-ozet">Resumen</a>
</nav>

<section class="wrap blk ders-sec" id="kl18e-fetal">
  <h2>Reanimación fetal y monitorización de la frecuencia cardiaca fetal (FCF)</h2>
  <p class="intro">La reanimación del recién nacido comienza ya durante el trabajo de parto; cualquier alteración de la circulación uteroplacentaria puede producir asfixia fetal, y la asfixia intrauterina es la causa más frecuente de depresión neonatal.</p>

  <p>La monitorización fetal durante el trabajo de parto sirve para identificar los fetos en riesgo, detectar el sufrimiento fetal y valorar la respuesta a las intervenciones agudas aplicadas [[K7 s. 1650]]. Estas intervenciones agudas incluyen corregir la hipotensión materna con líquidos o vasopresores, administrar oxígeno suplementario a la madre y reducir la contracción uterina excesiva (suspender la oxitocina o administrar un tocolítico) [[K7 s. 1650]]. Según algunos estudios, un feto normal puede compensar una hipoxia relativa hasta <code>45 minutos</code>; en este periodo, denominado estrés fetal, el flujo sanguíneo se redistribuye de forma marcada sobre todo hacia el corazón, el cerebro y las glándulas suprarrenales [[K7 s. 1650–1651]]. Sin embargo, con el tiempo la acidosis láctica y la asfixia progresivas generan un sufrimiento fetal creciente que obliga a un parto urgente [[K7 s. 1651]].</p>

  <p>La monitorización de la <strong>frecuencia cardiaca fetal (FCF)</strong> es hoy el método más útil para vigilar el bienestar fetal; sin embargo, como por sí sola tiene una tasa de falsos positivos del <code>35–50%</code> para predecir el deterioro fetal, se emplea sobre todo el término «FCF no tranquilizadora» en lugar de «sufrimiento fetal» [[K7 s. 1651]]. El registro más preciso se obtiene con electrodos en el cuero cabelludo fetal, que exigen la rotura de las membranas y pueden conllevar riesgo de amnionitis o de lesión fetal; se valoran tres parámetros: la frecuencia cardiaca basal, la variabilidad basal y la relación con las contracciones (patrones de desaceleración) [[K7 s. 1651]].</p>

  <div class="card">
    <p><strong>Sistema de valoración de la FCF en tres categorías y parámetros básicos:</strong></p>
    <ul>
      <li><strong>Trazados de categoría I, II y III:</strong> los trazados de categoría I son normales; los de categoría II son indeterminados y no predicen un estado ácido–base fetal anormal; los de categoría III son anormales, presentan ausencia de variabilidad basal acompañada de desaceleraciones tardías recurrentes, desaceleraciones variables recurrentes o bradicardia, o bien un patrón sinusoidal, y predicen un estado ácido–base anormal [[K7 s. 1651]].</li>
      <li><strong>Frecuencia cardiaca basal (normal 110–160 lpm):</strong> aumenta en la prematuridad, la hipoxia fetal leve, la corioamnionitis, la fiebre materna, con la administración de fármacos a la madre (anticolinérgicos o β-agonistas) y, raramente, el hipertiroidismo; disminuye en el embarazo postérmino, el bloqueo cardiaco fetal y la asfixia fetal [[K7 s. 1651]].</li>
      <li><strong>Variabilidad basal y patrón sinusoidal:</strong> la variabilidad latido a latido (R–R) se clasifica en mínima (<code>&lt;5</code>), moderada (<code>6–25</code>) o marcada (<code>&gt;25 lpm</code>); refleja la integridad del sistema nervioso autónomo, y su reducción mantenida es un fuerte indicador de asfixia fetal [[K7 s. 1651–1652]]. Los depresores del SNC (opioides, barbitúricos, anestésicos volátiles, benzodiazepinas, sulfato de magnesio), la atropina, la prematuridad, las arritmias fetales y la anencefalia también reducen la variabilidad [[K7 s. 1652]]. El patrón sinusoidal, similar a una onda sinusal regular, se asocia a depresión fetal (hipoxia, fármacos, anemia secundaria a isoinmunización Rh) [[K7 s. 1652]].</li>
      <li><strong>Aceleraciones:</strong> son aumentos de <code>≥15 lpm</code> que duran más de <code>15 segundos</code>; suelen asociarse a los movimientos fetales a partir de la semana 32 (<code>15–40</code> veces por hora) y, producidas por el aumento de catecolaminas y la disminución del tono vagal, reflejan una oxigenación normal [[K7 s. 1652]]. El sueño fetal, los opioides, el magnesio, la atropina y la hipoxia reducen las aceleraciones; obtener una aceleración con la estimulación del cuero cabelludo o vibroacústica es tranquilizador, mientras que la ausencia conjunta de variabilidad y de aceleraciones indica deterioro fetal [[K7 s. 1652]].</li>
    </ul>
  </div>

  <table class="tablo kl18e-tablo">
    <thead>
      <tr>
        <th>Desaceleración / monitorización</th>
        <th>Mecanismo y aspecto</th>
        <th>Interpretación clínica y tratamiento</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>Desaceleración precoz (tipo I)</td>
        <td>Respuesta vagal a la compresión de la cabeza fetal o al estiramiento del cuello durante la contracción; suele ser un descenso de <code>10–40 lpm</code> y una imagen especular exacta de la contracción [[K7 s. 1652]]</td>
        <td>Aparece durante el descenso de la cabeza y por lo general no se asocia a sufrimiento fetal [[K7 s. 1652]]</td>
      </tr>
      <tr>
        <td>Desaceleración tardía (tipo II)</td>
        <td>Enlentecimiento que aparece en el pico de la contracción o después de ese pico (a veces de tan solo <code>5 lpm</code>), debido al efecto de la PO2 descendente sobre los quimiorreceptores auriculares en el contexto de una insuficiencia placentaria [[K7 s. 1652–1653]]</td>
        <td>Con variabilidad normal puede aparecer tras una hipotensión o hipoxemia agudas y se corrige con el tratamiento; asociada a variabilidad disminuida indica asfixia prolongada y puede ser indicación de toma de muestra del cuero cabelludo fetal; la pérdida completa de la variabilidad es un signo ominoso que exige el parto inmediato [[K7 s. 1653]]</td>
      </tr>
      <tr>
        <td>Desaceleración variable (tipo III)</td>
        <td>Es el tipo más frecuente; su inicio, duración y magnitud (a menudo <code>&gt;30 lpm</code>) son variables, comienza de forma brusca y se debe a la compresión del cordón umbilical con descenso intermitente del flujo del cordón [[K7 s. 1654–1655]]</td>
        <td>Se asocia típicamente a asfixia fetal cuando la FCF baja a <code>&lt;60 lpm</code>, cuando la bradicardia fetal dura <code>&gt;60 segundos</code> o cuando el patrón de bradicardia recurrente se prolonga <code>&gt;30 minutos</code> [[K7 s. 1655]]</td>
      </tr>
      <tr>
        <td>pH del cuero cabelludo fetal y tratamiento intrauterino</td>
        <td>La experiencia con el lactato del cuero cabelludo, la pulsioximetría fetal y el análisis del segmento ST es limitada; el pH de la sangre del cuero cabelludo fetal, medido tras la rotura de las membranas, es el método complementario más extendido, aunque puede dar resultados falsos negativos o positivos [[K7 s. 1655]]</td>
        <td>Un <code>pH &gt;7,20</code> en el cuero cabelludo se asocia por lo general a un recién nacido vigoroso, y un <code>pH &lt;7,20</code> con frecuencia (no siempre) a un recién nacido deprimido; se interpreta junto con la FCF y exige un parto operatorio rápido [[K7 s. 1655]]. El tratamiento intrauterino consiste en cambio de posición (DUI), O2, líquidos IV/efedrina y reducción de la oxitocina; si el estrés y la acidosis no se corrigen, se requiere un parto urgente [[K7 s. 1655]]</td>
      </tr>
    </tbody>
  </table>

  ${sekil('kl18e_fkh', 'Cardiotocografía: registro simultáneo de la FCF y la contracción uterina', [
    'Arriba la FCF, abajo la contracción uterina: la desaceleración precoz es la imagen especular de la contracción; la tardía comienza después del pico de la contracción.',
    'La desaceleración variable comienza de forma brusca; se asocia a asfixia si la FCF es <60 lpm o la bradicardia dura >60 s.',
    'El patrón sinusoidal no tiene variabilidad (categoría III); la frecuencia basal normal es de 110–160 lpm.'
  ])}
</section>

<section class="wrap blk ders-sec" id="kl18e-apgar">
  <h2>Cuidados generales del recién nacido, puntuación de Apgar y manejo del meconio</h2>
  <p class="intro">En cada parto debe estar presente un reanimador cualificado cuya única responsabilidad sea el recién nacido; la puntuación de Apgar al minuto 1 y al minuto 5 y la presencia de meconio determinan la primera intervención en el momento del nacimiento.</p>

  <p>Mientras sale la cabeza se aspiran la nariz, la boca y la faringe con una pera, y una vez nacido el tronco se seca la piel con una toalla estéril [[K7 s. 1656]]. Cuando cesa la pulsación del cordón umbilical o el recién nacido empieza a respirar, se pinza el cordón y se coloca al bebé en una cuna con calentador radiante inclinada en ligero Trendelenburg [[K7 s. 1656]]. En cambio, si el bebé está claramente deprimido, se pinza el cordón de forma precoz y la reanimación se inicia de inmediato [[K7 s. 1656]]. Normalmente la respiración comienza en <code>30 segundos</code> y se regulariza en <code>90 segundos</code>; la frecuencia respiratoria debe ser de <code>30–60/min</code> (por auscultación torácica) y la frecuencia cardiaca de <code>120–160 lpm</code> (por palpación de la base del cordón o auscultación del precordio), y el recién nacido debe mantenerse siempre caliente [[K7 s. 1656]].</p>

  <p>Además de la respiración y la frecuencia cardiaca se valoran el color, el tono muscular y la irritabilidad refleja; <code>1 y 5 minutos</code> después del nacimiento se registra la <strong>puntuación de Apgar (Tabla 41–7)</strong>, que sigue siendo la valoración clínica más valiosa del recién nacido [[K7 s. 1657]]. La <code>puntuación del minuto 1</code> se relaciona estrechamente con la supervivencia, mientras que la <code>puntuación del minuto 5</code> tiene una relación limitada con los resultados neurológicos a largo plazo [[K7 s. 1657]]. En los recién nacidos vigorosos con una puntuación de <code>8–10</code> solo se necesitan estímulos suaves, como golpecitos en las plantas de los pies, frotar la espalda y secar un poco más; después se pasa con suavidad una sonda por ambas fosas nasales para descartar atresia de coanas y por la boca para aspirar el estómago y descartar atresia de esófago [[K7 s. 1658]].</p>

  <table class="tablo kl18e-tablo">
    <thead>
      <tr>
        <th>Signo de Apgar (Tabla 41–7)</th>
        <th>0 puntos / 1 punto</th>
        <th>2 puntos y significado clínico</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>Frecuencia cardiaca (lpm) &amp; esfuerzo respiratorio</td>
        <td>FC: <code>0</code> (ausente) · <code>1</code> (&lt;100/min); respiración: <code>0</code> (ausente) · <code>1</code> (lenta, irregular) [[K7 s. 1658]]</td>
        <td>FC <code>2</code> (&gt;100/min); respiración <code>2</code> (buena, llanto fuerte); la frecuencia cardiaca y la respiración son los indicadores básicos para decidir la reanimación [[K7 s. 1656, 1658]]</td>
      </tr>
      <tr>
        <td>Tono muscular &amp; irritabilidad refleja</td>
        <td>Tono: <code>0</code> (flácido) · <code>1</code> (cierta flexión); reflejo: <code>0</code> (sin respuesta) · <code>1</code> (mueca) [[K7 s. 1658]]</td>
        <td>Tono <code>2</code> (movimiento activo); reflejo <code>2</code> (llanto) [[K7 s. 1658]]</td>
      </tr>
      <tr>
        <td>Color</td>
        <td><code>0</code> (azul o pálido en todo el cuerpo) · <code>1</code> (tronco rosado, extremidades azules) [[K7 s. 1658]]</td>
        <td><code>2</code> (rosado en todo el cuerpo); la valoración de la cianosis central es importante para decidir la oxigenación [[K7 s. 1658, 1660]]</td>
      </tr>
    </tbody>
  </table>

  <p>La presencia o ausencia de <strong>meconio</strong> en el líquido amniótico (en aproximadamente el <code>10–12%</code> de los partos) influye directamente en el manejo inicial del recién nacido en el parto [[K7 s. 1658]]. Sobre todo después de la <code>semana 42 de gestación</code>, el sufrimiento fetal se acompaña con frecuencia de la emisión de meconio espeso al líquido amniótico [[K7 s. 1658]]. Los movimientos respiratorios fetales de tipo jadeo que se producen durante el estrés hacen que entre en los pulmones abundante líquido amniótico con meconio; cuando el bebé empieza a respirar al nacer, el meconio avanza desde la tráquea y las vías aéreas grandes hacia la periferia del pulmón [[K7 s. 1658]]. El meconio espeso o con partículas obstruye las vías aéreas pequeñas y puede causar dificultad respiratoria grave en el <code>15%</code> de los recién nacidos teñidos de meconio, y en estos bebés puede aparecer circulación fetal persistente [[K7 s. 1658]]. Además, la frecuencia de neumotórax aumenta de forma notable en los recién nacidos con aspiración de meconio (<code>10%</code> frente al <code>1%</code> de todos los partos vaginales) [[K7 s. 1659]]. Si el bebé respira y no presenta depresión respiratoria, en caso de meconio fluido no se necesita ninguna aspiración adicional, salvo aspirar con cuidado la orofaringe con una pera cuando la cabeza sale por el periné o por el útero en la cesárea [[K7 s. 1659]]. En el meconio espeso, algunos clínicos intuban antes de la primera respiración y practican una aspiración traqueal con un dispositivo especial mientras retiran el tubo (como máximo <code>3 veces</code>, hasta que deje de salir meconio); sin embargo, la evidencia reciente ha puesto en duda el beneficio de este procedimiento incluso en el bebé deprimido [[K7 s. 1659]]. A continuación se aspira el estómago para evitar la regurgitación pasiva, se administra oxígeno suplementario con mascarilla facial y se observa de cerca al bebé [[K7 s. 1659]].</p>

  ${sekil('kl18e_apgar', 'Anillo de Apgar: cinco signos, puntuación total y clasificación al minuto 1', [
    'Cinco signos (frecuencia cardiaca, respiración, tono, reflejo, color) puntúan 0–2; total 0–10.',
    '8–10 estimulación suave; 5–7 estimulación + O2 al 100% sobre la cara; 3–4 VPP con bolsa y mascarilla; 0–2 intubación inmediata ± compresiones.'
  ])}
</section>

<section class="wrap blk ders-sec" id="kl18e-nrp">
  <h2>Atención al recién nacido deprimido, ventilación y compresiones torácicas</h2>
  <p class="intro">Aproximadamente el 6% de los recién nacidos necesita soporte vital avanzado; como la asfixia intrauterina es la causa más frecuente, la reanimación se centra en una ventilación pulmonar eficaz y en la oxigenación.</p>

  <p>En la reanimación de los recién nacidos deprimidos, la mayoría de menos de <code>1500 g</code>, participan al menos dos profesionales que manejan la vía aérea y la ventilación y, cuando es necesario, practican compresiones torácicas; la presencia de un tercero facilita en gran medida la colocación de un catéter intravascular y la administración de líquidos o fármacos [[K7 s. 1659]]. El anestesiólogo que atiende a la madre solo puede ayudar de forma breve y siempre que no ponga en peligro a la madre; por ello, la reanimación neonatal recae principalmente en un equipo aparte [[K7 s. 1659]].</p>

  <p>Dado que la causa más frecuente de depresión neonatal es la asfixia intrauterina, la reanimación se centra en la respiración y la oxigenación; además, la <strong>hipovolemia</strong> contribuye de manera importante [[K7 s. 1659]]. El pinzamiento precoz del cordón umbilical, mantener al bebé por encima del nivel del introito antes del pinzamiento, la prematuridad, la hemorragia materna, el corte de la placenta durante la cesárea, la sepsis y la transfusión feto-fetal son causas de hipovolemia del recién nacido [[K7 s. 1659]]. Si el bebé no responde con rapidez a los esfuerzos respiratorios, se debe canalizar un acceso vascular, obtener una gasometría y considerar el neumotórax (frecuencia del <code>1%</code>) y anomalías de la vía aérea como la fístula traqueoesofágica (<code>1:3000–5000</code>) o la hernia diafragmática congénita (<code>1:2000–4000</code>) [[K7 s. 1659–1660]].</p>

  <p><strong>La clasificación según la puntuación de Apgar del minuto 1</strong> agiliza la decisión de reanimar: en los recién nacidos con asfixia leve (Apgar <code>5–7</code>) basta la estimulación táctil mientras se sopla <code>oxígeno al 100%</code> sobre la cara; en los de asfixia moderada (Apgar <code>3–4</code>) se necesita ventilación asistida transitoria con presión positiva mediante bolsa y mascarilla; los recién nacidos gravemente deprimidos (Apgar <code>0–2</code>) deben intubarse de inmediato y, si es necesario, iniciarse las compresiones torácicas [[K7 s. 1660]]. Además, la saturación de oxígeno se vigila con un pulsioxímetro en la palma de la mano y la colocación endotraqueal se confirma con capnografía; los sensores transcutáneos de oxígeno son útiles para mostrar la oxigenación tisular, aunque tardan en alcanzar el equilibrio al principio [[K7 s. 1661]].</p>

  <div class="card">
    <p><strong>Normas de la ventilación con presión positiva (VPP) y de la intubación:</strong></p>
    <ul>
      <li><strong>Indicaciones de la VPP:</strong> apnea, respiración agónica (boqueadas), cianosis central persistente a pesar de <code>oxígeno al 100%</code> o una frecuencia cardiaca mantenida <code>&lt;100 lpm</code> [[K7 s. 1660]].</li>
      <li><strong>Objetivos de la Figura 41–5:</strong> ante respiración laboriosa o cianosis persistente se considera la posición, la limpieza de la vía aérea, la monitorización de SpO2 y, si es necesario, O2 suplementario y CPAP; la SpO2 preductal objetivo es <code>60–65%</code> en el minuto 1, <code>65–70%</code> en el 2, <code>70–75%</code> en el 3, <code>75–80%</code> en el 4, <code>80–85%</code> en el 5 y <code>85–95%</code> en el 10 [[K7 s. 1656–1657]].</li>
      <li><strong>Posición y presiones:</strong> como la flexión o extensión excesiva del cuello causa obstrucción, se coloca bajo los hombros una toalla de <code>1 pulgada (~2,5 cm)</code> de altura [[K7 s. 1660]]. La VPP con bolsa y mascarilla se administra con <code>O2 al 100%</code> a <code>30–60 resp/min</code>; aunque las primeras insuflaciones pueden llegar a <code>40 cm H2O</code>, las presiones posteriores no deben superar <code>30 cm H2O</code>, y la descompresión gástrica con una sonda de <code>8F</code> facilita la ventilación; la eficacia se comprueba por auscultación y por el movimiento torácico [[K7 s. 1660]].</li>
      <li><strong>Indicaciones y material de la intubación:</strong> una ventilación con mascarilla ineficaz o prolongada, la necesidad de administrar fármacos o una FC que permanece en el límite de las compresiones requieren intubación [[K7 s. 1660]]. Con palas rectas (<code>Miller 00, 0 o 1</code> y palas neonatales de videolaringoscopio) se coloca un TET de <code>2,5 mm</code> para <code>&lt;1 kg</code>, de <code>3,0 mm</code> para <code>1–2 kg</code> y de <code>3,5 mm</code> para <code>&gt;2 kg</code> [[K7 s. 1660]]. La presión sobre el hueso hioides con el dedo meñique hace visible la laringe; el calibre correcto se confirma con una ligera fuga a una presión de <code>20 cm H2O</code>, y la profundidad a nivel del labio suele confirmarse con la regla <code>6 cm + peso (kg)</code> [[K7 s. 1660–1661]]. Son imprescindibles el pulsioxímetro en la palma, la capnografía y descartar la intubación del bronquio derecho; en recién nacidos con vía aérea difícil y peso <code>&gt;2,5 kg</code> (por ejemplo, Pierre Robin) puede ser útil una <code>ML n.º 1</code> [[K7 s. 1661]].</li>
    </ul>
  </div>

  <p>Si tras una ventilación adecuada de <code>30 segundos con oxígeno al 100%</code> la FC permanece <code>&lt;60 lpm</code> (o, como indica el texto de K7, entre <code>60–80 lpm</code> sin aumentar), se inician las compresiones torácicas; si la FC está entre <code>60–80</code> y aumenta, se mantiene la ventilación y se observa al bebé [[K7 s. 1660–1662]]. La <strong>técnica de los dos pulgares</strong>, con las manos rodeando el tórax y los pulgares colocados justo por debajo de la línea de los pezones, suele preferirse a la de los dos dedos porque genera presiones sistólicas máximas y de perfusión coronaria más altas; en la técnica alternativa de los dos dedos, estos se colocan perpendiculares al tercio inferior del esternón [[K7 s. 1662–1663]]. K7 da una frecuencia de compresión de <code>120/min</code> y, en las figuras, una profundidad de compresión esternal de aproximadamente <code>1 cm</code> [[K7 s. 1662–1663]]. El tórax debe comprimirse hasta aproximadamente <strong>un tercio</strong> del diámetro anteroposterior del tórax y con fuerza suficiente para producir un pulso palpable; la compresión se alterna con la ventilación en una relación de <code>3:1</code>, con <code>90 compresiones y 30 ventilaciones</code> por minuto, y las compresiones se detienen cuando la FC espontánea supera los <code>80 lpm</code> [[K7 s. 1662–1663]].</p>

  <p class="atlas-not"><strong>Nota del Atlas:</strong> el texto de K7 recomienda las compresiones también con una FC de <code>60–80</code> que no aumenta (en la Figura 41–5 el umbral es <code>&lt;60</code>); la recomendación actual de la AHA/AAP 2025 es, si la FC es &lt;60/min pese a 30 s de ventilación eficaz, una relación de 3:1 con 90 compresiones + 30 insuflaciones por minuto (120 eventos/min en total) y una profundidad de 1/3 del diámetro anteroposterior.</p>

  <p class="atlas-not"><strong>Nota del Atlas:</strong> K7 recomienda la VPP y la estimulación con O2 al 100%; la recomendación actual de la AHA/AAP y del ERC es empezar con O2 al 21% en el recién nacido a término y al 21–30% en el prematuro (&lt;35 sem), titular según los objetivos de SpO2 preductal y reservar el O2 al 100% para las compresiones torácicas.</p>

  ${sekil('kl18e_nrp', 'Algoritmo de reanimación neonatal y umbrales de frecuencia cardiaca', [
    'Tras los pasos iniciales, si hay apnea, respiración agónica o FC <100/min: VPP (30–60/min, presión inicial ≤40, después ≤30 cm H2O).',
    'Si a los 30 s la FC es <60/min: intubación y compresiones 3:1 (90 compresiones + 30 resp/min); se suspenden las compresiones cuando la FC supera los 80.',
    'Si la FC <60 persiste: adrenalina 0,01–0,03 mg/kg IV; calibre del TET según el peso: <1 kg 2,5, 1–2 kg 3, >2 kg 3,5 mm.'
  ])}
  ${sekil('kl18e_nrp_res', 'Técnicas de intubación endotraqueal y de compresión torácica en el recién nacido', 'La Vista 1 muestra la intubación con toalla enrollada bajo los hombros y pala Miller recta, y la Vista 2 la compresión torácica con dos pulgares y con dos dedos. [[K7 s. 1660–1663]]')}
</section>

<section class="wrap blk ders-sec" id="kl18e-ilac">
  <h2>Acceso vascular, reanimación con volumen y fármacos en el recién nacido</h2>
  <p class="intro">En la bradicardia o la asistolia que no responden a la ventilación eficaz y a las compresiones torácicas, el acceso vascular por la vena umbilical, la expansión de volumen y la farmacoterapia dirigida salvan la vida.</p>

  <p>La vía vascular más fácil y preferida es la canalización de la vena umbilical con un catéter de <code>3,5F o 5F</code> [[K7 s. 1663]]. La punta del catéter debe quedar <strong>justo por debajo del nivel de la piel</strong> y permitir un reflujo libre de sangre; si se introduce más, la infusión de soluciones hipertónicas directamente en el hígado puede dañarlo [[K7 s. 1663–1664]]. Las vías alternativas para los fármacos son una vena periférica o el tubo endotraqueal [[K7 s. 1663]]. La canalización de una de las arterias umbilicales permite la monitorización continua de la presión arterial, los gases en sangre y la oxigenación, pero es técnicamente más difícil; nunca debe introducirse aire ni en la arteria ni en la vena [[K7 s. 1663]].</p>

  <p>Aproximadamente <strong>dos tercios</strong> de los prematuros que requieren reanimación son hipovolémicos al nacer; el diagnóstico se establece por la exploración física y la mala respuesta a la reanimación, y como la presión arterial se correlaciona con el volumen intravascular, se mide de forma rutinaria (valor normal <code>50/25 mm Hg</code> en el bebé de <code>1–2 kg</code> y <code>70/40 mm Hg</code> en el de <code>&gt;3 kg</code>) [[K7 s. 1664]]. Cuando se detectan presión arterial baja y palidez, se expande el volumen con <code>10 mL/kg</code> de lactato de Ringer, suero fisiológico o sangre O Rh negativa con pruebas cruzadas con la sangre materna; la hipocalcemia, la hipermagnesemia y la hipoglucemia son causas más raras de hipotensión [[K7 s. 1664]].</p>

  <table class="tablo kl18e-tablo">
    <thead>
      <tr>
        <th>Fármaco / solución</th>
        <th>Dosis y velocidad de administración</th>
        <th>Indicación y advertencia crítica</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>Adrenalina</td>
        <td><code>0,01–0,03 mg/kg</code> (<code>0,1–0,3 mL/kg</code> de la solución 1:10 000) cada <code>3–5 min</code>; si no hay acceso vascular, por el TET en <code>1 mL de suero fisiológico</code> [[K7 s. 1664]]</td>
        <td>Se administra si persisten la asistolia o una FC espontánea <code>&lt;60 lpm</code> pese a una ventilación y unas compresiones torácicas adecuadas [[K7 s. 1664]]</td>
      </tr>
      <tr>
        <td>Naloxona</td>
        <td><code>0,1 mg/kg IV</code> o <code>0,2 mg/kg IM</code> [[K7 s. 1664]]</td>
        <td>Revierte la depresión respiratoria por opioides administrados a la madre en las últimas 4 horas del parto; en los bebés de madres con consumo crónico de opioides puede desencadenar síntomas de abstinencia [[K7 s. 1664]]</td>
      </tr>
      <tr>
        <td>Bicarbonato sódico (<code>4,2%</code>; <code>0,5 mEq/mL</code>)</td>
        <td><code>2 mEq/kg</code>; velocidad máxima de infusión <code>1 mEq/kg/min</code> [[K7 s. 1664]]</td>
        <td>Solo cuando se logra una ventilación adecuada y en caso de acidosis metabólica grave documentada por gasometría (o en una reanimación prolongada de <code>&gt;5 min</code>); la infusión rápida conlleva riesgo de hipertonicidad y de hemorragia intracraneal, y el CVU no debe estar en el hígado [[K7 s. 1664]]</td>
      </tr>
      <tr>
        <td>Gluconato de calcio, glucosa, dopamina y surfactante</td>
        <td>Gluconato de calcio <code>100 mg/kg</code> (CaCl2 <code>30 mg/kg</code>); glucosa al <code>10%</code> <code>8 mg/kg/min</code>; dopamina <code>5 mcg/kg/min</code>; surfactante por el TET en el SDR [[K7 s. 1664–1665]]</td>
        <td>El calcio solo en caso de hipocalcemia documentada o intoxicación materna por Mg; la glucosa solo en caso de hipoglucemia documentada (<code>&lt;35 mg/dL</code>) [[K7 s. 1664–1665]]</td>
      </tr>
    </tbody>
  </table>

  <p>Como la hipoglucemia del recién nacido (glucemia <code>&lt;35 mg/dL</code>) puede aparecer en proporciones de hasta el <code>10%</code>, sobre todo en los bebés nacidos por cesárea, siempre debe medirse la glucosa en sangre; sin embargo, como la hiperglucemia agrava el déficit neurológico hipóxico, la <code>glucosa al 10% (8 mg/kg/min)</code> solo debe administrarse en caso de hipoglucemia documentada [[K7 s. 1665]]. De forma similar, el gluconato de calcio (<code>100 mg/kg</code>) o el cloruro de calcio (<code>30 mg/kg</code>) solo deben administrarse en caso de hipocalcemia documentada o ante la sospecha de hipermagnesemia (aspecto hipotenso, hipotónico y vasodilatado) por tratamiento materno con magnesio [[K7 s. 1664–1665]].</p>

  ${sekil('kl18e_ilac', 'Catéter de vena umbilical y dosis de reanimación según el peso', [
    'La punta del CVU queda justo por debajo del nivel de la piel, con reflujo libre de sangre; no se avanza hasta el hígado.',
    'Jeringas según el peso: adrenalina 0,1–0,3 mL/kg (1:10 000), volumen 10 mL/kg, bicarbonato al 4,2% 4 mL/kg.'
  ])}
</section>

<section class="wrap blk ders-sec" id="kl18e-nonobstetrik">
  <h2>Cirugía no obstétrica en la gestante y sensibilidad teratogénica</h2>
  <p class="intro">Entre el 1% y el 2% de las mujeres embarazadas necesitan cirugía durante la gestación; el manejo se centra en reconocer los signos de abdomen agudo enmascarados por el embarazo y en proteger la perfusión uteroplacentaria y la organogénesis temprana.</p>

  <p>En el primer trimestre el procedimiento más frecuente es la laparoscopia; a lo largo de todo el embarazo, las intervenciones de cirugía general más habituales son la apendicectomía (<code>1:1500</code> embarazos) y la colecistectomía (<code>1:2000–10 000</code> embarazos), y en algunas pacientes puede ser necesario un cerclaje por insuficiencia cervical [[K7 s. 1665]]. Como los efectos fisiológicos del embarazo modifican las manifestaciones clínicas de la enfermedad aguda y dificultan el diagnóstico, las pacientes pueden consultar con un cuadro avanzado o complicado; además, la carga fisiológica del embarazo aumenta el riesgo de morbilidad y mortalidad de la gestante [[K7 s. 1665]]. Para la fisiología del embarazo y la transferencia placentaria de fármacos pueden consultarse las lecciones <a href="#/dersler/fizyoloji/82">Fisiología 82</a> y <a href="#/dersler/fizyoloji/83">Fisiología 83</a>.</p>

  <p>La cirugía y la anestesia pueden tener efectos adversos tanto tempranos como a largo plazo sobre el feto [[K7 s. 1665]]. La hipotensión, la hipovolemia, la anemia grave, la hipoxemia y el aumento marcado del tono simpático de la gestante alteran de forma importante el paso de oxígeno y nutrientes por la circulación uteroplacentaria y predisponen a la asfixia fetal intrauterina [[K7 s. 1665–1666]]. Además, el estrés de la intervención quirúrgica y de la enfermedad aguda subyacente puede desencadenar el trabajo de parto prematuro, sobre todo tras las cirugías intraabdominales cercanas al útero [[K7 s. 1666]]. No obstante, la laparoscopia puede realizarse con seguridad durante el embarazo; lograr una hiperventilación materna leve–moderada y limitar tanto la presión de insuflación como la duración del procedimiento reduce el grado de acidosis fetal [[K7 s. 1666]].</p>

  <div class="card">
    <p><strong>Los tres periodos de sensibilidad teratogénica y la elección del agente:</strong></p>
    <ul>
      <li><strong>Primeras 2 semanas:</strong> con la regla del «todo o nada», los teratógenos o bien tienen un efecto letal sobre el embrión o bien no tienen ningún efecto [[K7 s. 1666]].</li>
      <li><strong>Semanas 3–8 (periodo más crítico):</strong> es la fase en la que se produce la organogénesis; la exposición a fármacos durante ella puede causar anomalías estructurales y del desarrollo mayores [[K7 s. 1666]].</li>
      <li><strong>A partir de la semana 8:</strong> la organogénesis ha terminado y continúa el crecimiento de los órganos; aunque la exposición suele causar solo anomalías morfológicas menores, puede producir trastornos fisiológicos importantes y retraso del crecimiento [[K7 s. 1666]].</li>
      <li><strong>Teratogenicidad de los anestésicos:</strong> pese a haber sido muy estudiados en animales, los estudios retrospectivos en humanos no han dado resultados concluyentes; aunque no se han confirmado las antiguas preocupaciones sobre la posible teratogenicidad del óxido nitroso y de las benzodiazepinas, la exposición a todos los agentes debe mantenerse al nivel más bajo y, como señalan los autores de K7, solo deben administrarse los agentes necesarios (en la práctica de los autores, el óxido nitroso no se necesita nunca y las benzodiazepinas raramente) [[K7 s. 1666]].</li>
    </ul>
  </div>

  ${sekil('kl18e_teratojen', 'Calendario de sensibilidad a teratógenos y flujo uteroplacentario de oxígeno', [
    'Semanas 0–2 todo o nada; semanas 3–8 organogénesis (la más crítica); después de la semana 8, retraso del crecimiento y trastorno fisiológico.',
    'La hipotensión, la hipovolemia, la hipoxemia/anemia y el aumento del tono simpático alteran el paso de oxígeno uteroplacentario; en la laparoscopia se limitan la presión y la duración.'
  ])}
</section>

<section class="wrap blk ders-sec" id="kl18e-olgu">
  <h2>Discusión del caso: apendicitis en una gestante de 24 semanas y plan quirúrgico</h2>
  <p class="intro">El caso de apendicitis aguda en una gestante de 31 años y 24 semanas, al final del capítulo 41 de K7, concreta las decisiones sobre la elección de la técnica anestésica, la monitorización fetal perioperatoria y el momento de la cirugía.</p>

  <p>Hacia el final del segundo trimestre (<code>después de las semanas 20–24 de gestación</code>) ya se han producido la mayoría de los cambios fisiológicos mayores propios del embarazo [[K7 s. 1666]]. Cuando es posible, se prefiere la anestesia regional a la general para reducir los riesgos de aspiración pulmonar del contenido gástrico y de intubación fallida, y para minimizar la exposición del feto a los fármacos [[K7 s. 1666]]. Con la paciente en decúbito supino debe mantenerse siempre el desplazamiento uterino lateral a la izquierda [[K7 s. 1666]]. La exposición fetal total a fármacos es mínima con la <strong>anestesia espinal</strong>; además, esta puede ser ventajosa porque, a diferencia de la epidural, no conlleva el riesgo de inyección intravascular involuntaria ni de administración intratecal accidental de dosis epidurales grandes [[K7 s. 1666–1667]].</p>

  <p>Por otra parte, la anestesia general asegura el confort de la paciente y, si se usa un agente volátil, puede incluso suprimir las contracciones uterinas pretérmino; en cambio, se ha descrito que el óxido nitroso administrado solo, sin un anestésico halogenado, reduce el flujo sanguíneo uterino [[K7 s. 1667]]. Aunque en la mayoría de los casos se prefiere la anestesia regional, el método debe individualizarse según la paciente, el anestesiólogo y la naturaleza de la cirugía: la <strong>anestesia espinal</strong> suele bastar para las apendicectomías abiertas, mientras que la <strong>anestesia general</strong> es adecuada para todos los procedimientos laparoscópicos, incluida la apendicectomía laparoscópica [[K7 s. 1667]].</p>

  <div class="card">
    <p><strong>Monitorización perioperatoria, momento de la cirugía e hipotensión controlada:</strong></p>
    <ul>
      <li><strong>Monitorización especial (≥24 semanas):</strong> además de los monitores estándar, en una mujer con un embarazo de <code>24 semanas</code> o más, la frecuencia cardiaca fetal y la actividad uterina deben vigilarse con Doppler y tocodinamómetro inmediatamente antes de la cirugía y durante la recuperación de la anestesia [[K7 s. 1667]]. Cuando se detectan contracciones uterinas regulares y organizadas, el tratamiento precoz con un β-agonista adrenérgico como la ritodrina suele detener el trabajo de parto prematuro; el sulfato de magnesio y la indometacina oral o rectal también pueden usarse como tocolíticos [[K7 s. 1667]].</li>
      <li><strong>Momento de la cirugía electiva frente a semielectiva:</strong> durante el embarazo todas las operaciones electivas deben aplazarse hasta <strong>6 semanas después del parto</strong>, y de forma rutinaria solo se realizan las intervenciones urgentes para tratar situaciones que amenazan directamente a la madre o al feto [[K7 s. 1667]]. El momento de los procedimientos semielectivos o urgentes por cáncer, valvulopatía o aneurisma intracraneal, se individualiza equilibrando la amenaza para la salud materna con el bienestar fetal [[K7 s. 1667]].</li>
      <li><strong>Hipotensión controlada y circulación extracorpórea:</strong> en la anestesia con hipotensión controlada (deliberada) para reducir la pérdida de sangre en cirugías oncológicas extensas, el nitroprusiato, la nitroglicerina y la hidralazina se han usado durante el embarazo sin deterioro fetal evidente; sin embargo, como el hígado inmaduro del feto puede tener una capacidad limitada para metabolizar el cianuro resultante de la degradación del nitroprusiato, deben evitarse las dosis altas y las infusiones prolongadas de <strong>nitroprusiato</strong> [[K7 s. 1667]]. En las gestantes también se ha aplicado con éxito la circulación extracorpórea [[K7 s. 1667]].</li>
    </ul>
  </div>

  <p class="atlas-not"><strong>Nota del Atlas:</strong> mientras K7 subraya que todas las cirugías electivas se aplazan hasta 6 semanas después del parto, en las intervenciones semielectivas que no pueden aplazarse se considera en la práctica que el segundo trimestre, ya fuera del periodo de organogénesis de las semanas 3–8, es la ventana más segura.</p>

  ${sekil('kl18e_apandisit', 'Apendicitis en la gestante: decisiones sobre momento, técnica, monitorización y tocólisis', [
    'Cirugía electiva 6 semanas después del parto; espinal en la apendicectomía abierta, anestesia general en la laparoscópica; desplazamiento uterino a la izquierda en decúbito supino.',
    'En gestantes de ≥24 semanas, FCF por Doppler + tocodinamómetro antes de la cirugía y en la recuperación; en caso de contracciones regulares, ritodrina, MgSO4 o indometacina.'
  ])}
  ${sekil('kl18e_lud_res', 'Desplazamiento uterino a la izquierda y monitorización Doppler–toco en una gestante de 24 semanas', 'Desplazamiento a la izquierda con una cuña bajo la cadera derecha, fondo uterino a nivel del ombligo y sondas abdominales del tocodinamómetro y del Doppler para medir la FCF. [[K7 s. 1666–1667]]')}
</section>

<section class="wrap blk ders-sec" id="kl18e-p1">
  <h2>Part I · Práctica de MTF (Multiple True–False)</h2>
  <p class="intro">3 preguntas V/F de cinco ítems basadas en la reanimación fetal–neonatal y la cirugía no obstétrica en la gestante del capítulo 41 de K7.</p>
  <div class="soru-kutu" data-viz="mtf" data-q="kl18e-1"></div>
  <div class="soru-kutu" data-viz="mtf" data-q="kl18e-2"></div>
  <div class="soru-kutu" data-viz="mtf" data-q="kl18e-3"></div>
</section>

<section class="wrap blk ders-sec" id="kl18e-p2">
  <h2>Part II · SOE 3 · Anestesia clínica</h2>
  <div class="card soe-soru">
    <p><strong>Escenario.</strong> Una paciente de 30 años con un embarazo de 26 semanas es llevada de urgencia a una apendicectomía laparoscópica con diagnóstico de apendicitis aguda. En la valoración preoperatoria presenta una taquicardia leve, y el resto de los hallazgos sistémicos son normales. Antes de la cirugía, la FCF es de 140 lpm y reactiva.</p>
    <p><strong>Pregunta.</strong> Resuma los principales riesgos fetales de la cirugía no obstétrica en la gestante, la técnica anestésica y el manejo de la ventilación y la posición para la apendicectomía laparoscópica en esta paciente, y los pasos de reanimación durante los primeros 60 segundos de vida si se produce un parto prematuro.</p>
  </div>
  <h3>Esquema de respuesta</h3>
  <ol class="iskelet">
    <li><strong>Momento de la cirugía y riesgos fetales:</strong> aunque las operaciones electivas se aplazan hasta la semana 6 posparto, la apendicitis aguda supone una amenaza materna y fetal, por lo que se opera de urgencia [[K7 s. 1667]]. Se ha superado el periodo teratogénico de organogénesis (semanas 3–8); sin embargo, la hipotensión, la hipovolemia, la anemia, la hipoxemia y el aumento del tono simpático maternos alteran la transferencia uteroplacentaria y pueden desencadenar asfixia fetal y trabajo de parto prematuro [[K7 s. 1665–1666]].</li>
    <li><strong>Técnica anestésica y manejo de la laparoscopia:</strong> aunque en la apendicectomía abierta se prefiere la espinal, en la apendicectomía laparoscópica es adecuada la anestesia general [[K7 s. 1667]]. En decúbito supino se aplica desplazamiento uterino a la izquierda; para limitar la acidosis fetal se logra una hiperventilación materna leve–moderada, se limitan la presión de insuflación y la duración del procedimiento y se evita el uso innecesario de N2O y benzodiazepinas [[K7 s. 1666]].</li>
    <li><strong>Monitorización especial perioperatoria (≥24 semanas):</strong> inmediatamente antes de la cirugía y durante la recuperación de la anestesia se monitorizan la FCF con Doppler y la actividad uterina con tocodinamómetro; si comienzan contracciones regulares, se aplica tocólisis con un β-agonista (ritodrina), MgSO4 o indometacina oral/rectal [[K7 s. 1667]].</li>
    <li><strong>Pasos de reanimación del recién nacido pretérmino:</strong> un equipo aparte asegura la vía aérea con calentador radiante, secado y una toalla de 2,5 cm bajo los hombros; si hay apnea o una FC &lt;100/min, se inicia VPP con O2 al 100% a 30–60/min (presión inicial ≤40, después ≤30 cm H2O); si tras 30 s de VPP la FC es &lt;60/min, se aplican compresiones torácicas con los dos pulgares en relación 3:1 y, si es necesario, 0,01–0,03 mg/kg de adrenalina + 10 mL/kg de líquido [[K7 s. 1656, 1660–1664]].</li>
  </ol>
  <div class="note"><b>Dibuje/Explique.</b> En el examen exprese con claridad la relación temporal de las desaceleraciones precoz (tipo I), tardía (tipo II) y variable (tipo III) de la FCF con la contracción uterina, y la fórmula de profundidad del TET del bebé (6 cm + peso en kg).</div>
  <div class="note plain"><b>Posibles preguntas adicionales.</b> El examinador puede preguntar por qué la infusión de glucosa en el bebé pretérmino debe administrarse solo en caso de hipoglucemia documentada (&lt;35 mg/dL) o por qué no debe introducirse en profundidad el catéter de la vena umbilical.</div>
</section>

<section class="wrap blk ders-sec" id="kl18e-ozet">
  <h2>Resumen</h2>
  <ul class="ozet">
    <li>La reanimación fetal comienza intraútero con DUI, O2, líquidos/efedrina y reducción de la oxitocina; la FCF por sí sola da un <code>35–50%</code> de falsos positivos, y las desaceleraciones tardías con pérdida de variabilidad y un <code>pH &lt;7,20</code> en el cuero cabelludo exigen un parto urgente [[K7 s. 1651–1655]].</li>
    <li>Un Apgar de <code>8–10</code> solo requiere estimulación suave y descartar atresias; el meconio aparece en el <code>10–12%</code> de los partos, en la aspiración de meconio el riesgo de neumotórax asciende al <code>10%</code> y la evidencia actual cuestiona la aspiración traqueal sistemática incluso en el bebé deprimido [[K7 s. 1658–1659]].</li>
    <li>Cuando está indicada, la VPP se administra con <code>O2 al 100%</code> a <code>30–60/min</code> (≤30 cm H2O); los calibres del TET son <code>2,5/3,0/3,5 mm</code>, la profundidad <code>(6 + peso en kg) cm</code> y la relación de las compresiones torácicas <code>3:1</code> (se detienen con FC &gt;80) [[K7 s. 1660–1663]].</li>
    <li>El CVU se mantiene justo por debajo del nivel de la piel; en la hipovolemia del prematuro se administran <code>10 mL/kg</code>, en la asistolia <code>0,01–0,03 mg/kg de adrenalina</code>; la glucosa solo en caso de hipoglucemia documentada (<code>&lt;35 mg/dL</code>) y el bicarbonato solo en la acidosis grave (≤1 mEq/kg/min) [[K7 s. 1663–1665]].</li>
    <li>La sensibilidad teratogénica es máxima en las <code>semanas 3–8</code>; las cirugías electivas se aplazan hasta la semana 6 posparto, y para la apendicectomía abierta se prefiere la anestesia espinal y para la laparoscópica, anestesia general + DUI + baja presión de insuflación [[K7 s. 1666–1667]].</li>
  </ul>
  <div data-viz="tamam" data-modul="klinik" data-bolum="18e"></div>
  <nav class="ders-gec" aria-label="Entre lecciones">
    <a href="#/dersler/klinik/18d">← Anterior: Embarazo complicado: preeclampsia/HELLP, hemorragia anteparto–posparto y ELA</a>
    <a href="#/dersler/klinik/19a">Siguiente: Desarrollo anatomofisiológico pediátrico y diferencias farmacológicas →</a>
  </nav>
</section>
`,
  };

  function soru(no, kok, kaynak, onermeler) {
    return { no, kok, kaynak, kagit: 'Paper B · Anestesia clínica', onermeler };
  }

  VERI.sorular['kl18e-1'] = soru(
    1,
    '¿Cuáles de las siguientes afirmaciones sobre la monitorización de la frecuencia cardiaca fetal (FCF) y la reanimación intrauterina son verdaderas?',
    'K7 Capítulo 41 · Anestesia obstétrica',
    [
      {
        t: 'Las desaceleraciones precoces (tipo I) reflejan insuficiencia placentaria y comienzan después del pico de la contracción.',
        d: false,
        n: 'Falso. La desaceleración precoz es una respuesta vagal a la compresión de la cabeza o al estiramiento del cuello, es la imagen especular de la contracción y por lo general no se asocia a sufrimiento; la insuficiencia placentaria y el descenso posterior al pico son característicos de la desaceleración tardía (tipo II) [[K7 s. 1652–1653]].'
      },
      {
        t: 'Si las desaceleraciones tardías (tipo II) se acompañan de la desaparición completa de la variabilidad basal, indican una descompensación grave y la necesidad de un parto urgente.',
        d: true,
        n: 'Verdadero. En las desaceleraciones tardías por insuficiencia placentaria, la desaparición completa de la variabilidad es un signo de mal pronóstico y exige un parto inmediato [[K7 s. 1652–1653]].'
      },
      {
        t: 'La tasa de falsos positivos de la monitorización de la frecuencia cardiaca fetal por sí sola para predecir el deterioro fetal es inferior al 5%.',
        d: false,
        n: 'Falso. La monitorización de la FCF por sí sola tiene una elevada tasa de falsos positivos del 35–50%; por eso puede apoyarse en datos adicionales como el pH del cuero cabelludo fetal [[K7 s. 1651, 1655]].'
      },
      {
        t: 'Las desaceleraciones variables (tipo III) se asocian a compresión del cordón umbilical; si la FCF desciende por debajo de 60/min o la bradicardia dura más de 60 s, típicamente se asocian a asfixia fetal.',
        d: true,
        n: 'Verdadero. Las desaceleraciones variables se deben a compresión del cordón y se asocian a asfixia fetal si la FCF es <60 lpm, si la bradicardia dura >60 s o si se repite durante >30 min [[K7 s. 1654–1655]].'
      },
      {
        t: 'Un pH de sangre del cuero cabelludo fetal superior a 7,20 es una indicación absoluta de cesárea urgente.',
        d: false,
        n: 'Falso. Un pH del cuero cabelludo >7,20 suele asociarse a un recién nacido vigoroso y activo; el umbral que exige un parto operatorio es un pH <7,20 [[K7 s. 1655]].'
      }
    ]
  );

  VERI.sorular['kl18e-2'] = soru(
    2,
    '¿Cuáles de las siguientes afirmaciones sobre la reanimación neonatal, la intubación, las compresiones torácicas y los fármacos del recién nacido son verdaderas?',
    'K7 Capítulo 41 · Anestesia obstétrica',
    [
      {
        t: 'Tras la ventilación con presión positiva, la profundidad correcta del tubo endotraqueal a nivel del labio suele ser igual a 6 cm más el peso del bebé en kilogramos.',
        d: true,
        n: 'Verdadero. La profundidad del TET «de la punta al labio» se calcula típicamente con la fórmula 6 cm + peso (kg), y el calibre del tubo se elige según el peso: <1 kg 2,5 mm, 1–2 kg 3,0 mm, >2 kg 3,5 mm [[K7 s. 1660–1661]].'
      },
      {
        t: 'La punta del catéter de vena umbilical (3,5F o 5F) debe avanzarse hasta el nivel del hígado para que los fármacos lleguen directamente al hígado.',
        d: false,
        n: 'Falso. La punta debe quedar justo por debajo del nivel de la piel y dar un reflujo libre de sangre; avanzar demasiado el catéter puede causar daño hepático directo con las soluciones hipertónicas [[K7 s. 1663–1664]].'
      },
      {
        t: 'En los recién nacidos prematuros debe iniciarse sistemáticamente una infusión de glucosa en dosis altas, sin medir la glucemia, para prevenir el déficit neuronal hipóxico.',
        d: false,
        n: 'Falso. Como la hiperglucemia empeora los déficits neurológicos hipóxicos, la glucosa (10% a 8 mg/kg/min) solo se administra en caso de hipoglucemia documentada (<35 mg/dL) [[K7 s. 1665]].'
      },
      {
        t: 'Los recién nacidos gravemente deprimidos con una puntuación de Apgar de 0–2 registrada 1 minuto después del nacimiento deben intubarse de inmediato y, si es necesario, recibir compresiones torácicas.',
        d: true,
        n: 'Verdadero. Apgar 5–7 es el grupo de estimulación+O2, 3–4 el de VPP con mascarilla y 0–2 el de intubación inmediata (± compresiones) [[K7 s. 1660]].'
      },
      {
        t: 'Para revertir la depresión respiratoria neonatal debida a opioides administrados a la madre en las últimas 4 horas del parto, puede administrarse naloxona 0,1 mg/kg IV o 0,2 mg/kg IM.',
        d: true,
        n: 'Verdadero. Estas dosis figuran en el libro; en cambio, en los bebés de madres con consumo crónico de opioides la naloxona puede desencadenar síntomas de abstinencia [[K7 s. 1664]].'
      }
    ]
  );

  VERI.sorular['kl18e-3'] = soru(
    3,
    '¿Cuáles de las siguientes afirmaciones sobre la cirugía no obstétrica en la gestante, los periodos de sensibilidad teratogénica y el manejo del caso son verdaderas?',
    'K7 Capítulo 41 · Anestesia obstétrica',
    [
      {
        t: 'La exposición a teratógenos durante las primeras 2 semanas de la vida intrauterina típicamente solo provoca anomalías morfológicas menores.',
        d: false,
        n: 'Falso. Las primeras 2 semanas son el periodo del todo o nada, las semanas 3–8 el periodo de organogénesis más crítico y después de la semana 8 el de alteraciones del crecimiento y de las funciones fisiológicas [[K7 s. 1666]].'
      },
      {
        t: 'Si se realiza laparoscopia durante el embarazo, una hiperventilación materna leve–moderada y la limitación de la presión de insuflación y de la duración reducen la acidosis fetal.',
        d: true,
        n: 'Verdadero. La laparoscopia puede realizarse con seguridad durante el embarazo y estas medidas limitan el grado de acidosis fetal [[K7 s. 1666]].'
      },
      {
        t: 'La anestesia general es una técnica adecuada para la apendicectomía laparoscópica; en la apendicectomía abierta, en cambio, suele bastar la anestesia espinal.',
        d: true,
        n: 'Verdadero. Mientras que la anestesia espinal suele bastar para las apendicectomías abiertas, la anestesia general es adecuada para los procedimientos laparoscópicos, incluida la apendicectomía laparoscópica [[K7 s. 1667]].'
      },
      {
        t: 'Todas las cirugías electivas deben aplazarse hasta 6 semanas después del parto; en una gestante de 24 semanas o más, la FCF y la actividad uterina deben monitorizarse antes de la cirugía urgente y durante la recuperación.',
        d: true,
        n: 'Verdadero. La cirugía electiva se aplaza hasta 6 semanas después; en la gestante de ≥24 semanas se monitoriza antes de la operación y en la recuperación con Doppler y tocodinamómetro [[K7 s. 1667]].'
      },
      {
        t: 'Cuando se necesita anestesia con hipotensión controlada en la gestante, la infusión de nitroprusiato sódico en dosis altas y de larga duración es la primera opción porque el hígado fetal elimina rápidamente el fármaco.',
        d: false,
        n: 'Falso. Como el hígado inmaduro del feto puede tener dificultad para metabolizar el cianuro resultante de la degradación del nitroprusiato, se evitan las infusiones de nitroprusiato en dosis altas y de larga duración [[K7 s. 1667]].'
      }
    ]
  );
})();
