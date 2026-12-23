/* Fizyoloji Bölüm 20 · Akciğer kompliyansı (K1 İngilizce baskı s. 82–87).
   Ders metni, sorular ve bileşen açıklamaları bu atlas için yazılmıştır; kitaptan metin, tablo ya da şekil kopyalanmaz.
   Her olgusal bilgi K1 sayfa işaretiyle İngilizce özgün sayfaya bağlıdır. Bileşen tarifleri: docs/tasarim/fiz20.md */
VERI.sorular = VERI.sorular || {};
VERI.sorular['fiz20-1'] = {
  no: 1, kok: 'Respecto a la distensibilidad pulmonar, de la caja torácica y del sistema respiratorio:', kagit: 'Paper A · fisiología, Capítulo 20', kaynak: '[[K1 s. 82–83]]',
  onermeler: [
    { t: 'Si la distensibilidad pulmonar y la de la caja torácica son de 200 mL/cmH₂O cada una, la distensibilidad del sistema respiratorio es de 400 mL/cmH₂O.', d: false, n: 'Falso. Se suman los inversos de las distensibilidades en serie: 1/CSR = 1/200 + 1/200, es decir, CSR = 100 mL/cmH₂O. [[K1 s. 82]]' },
    { t: 'La distensibilidad del sistema respiratorio es inferior incluso a la menor de las distensibilidades pulmonar y de la caja torácica.', d: true, n: 'Verdadero. Como se suman los inversos, la distensibilidad total es menor que la suma de los componentes; de la misma ecuación se deduce que también es menor que cada uno de ellos (p. ej., 40 mL/cmH₂O para 200 y 50 mL/cmH₂O). [[K1 s. 82]]' },
    { t: 'En un pulmón con una distensibilidad de 200 mL/cmH₂O en la CRF, para un volumen corriente de 500 mL basta una presión transpulmonar de aproximadamente 2,5 cmH₂O.', d: true, n: 'Verdadero. ΔP = ΔV / C = 500 / 200 = 2,5 cmH₂O. El pulmón tiene su máxima distensibilidad en la CRF; por eso el trabajo respiratorio en reposo es mínimo. [[K1 s. 82]]' },
    { t: 'En el enfisema disminuye la distensibilidad pulmonar.', d: false, n: 'Falso. Como se destruye el tejido elástico del pulmón, la distensibilidad aumenta; en la edad avanzada ocurre un aumento similar por degeneración del tejido elástico. El precio de una distensibilidad alta es una menor retracción elástica y una espiración más difícil. [[K1 s. 82–83]]' },
    { t: 'En la obesidad disminuye la distensibilidad de la caja torácica.', d: true, n: 'Verdadero. El mayor peso de la pared torácica se opone a la expansión del tórax. El embarazo avanzado y las deformidades de la pared torácica, como la cifoescoliosis y la espondilitis anquilosante, también reducen la distensibilidad de la caja torácica. [[K1 s. 83]]' },
  ],
};
VERI.sorular['fiz20-2'] = {
  no: 2, kok: 'Respecto a la tensión superficial y el surfactante pulmonar:', kagit: 'Paper A · fisiología, Capítulo 20', kaynak: '[[K1 s. 83–84]]',
  onermeler: [
    { t: 'Con tensión superficial constante, la presión necesaria para mantener abierto el alvéolo aumenta a medida que disminuye el radio.', d: true, n: 'Verdadero. Ley de Laplace (esfera de una sola superficie): P = 2T/r. Para reexpandir un alvéolo que se hace más pequeño en la espiración se necesita una presión transmural mayor. [[K1 s. 83]]' },
    { t: 'El surfactante lo producen los neumocitos de tipo I.', d: false, n: 'Falso. El surfactante lo producen los neumocitos de tipo II de la pared alveolar: es una mezcla de fosfolípidos, sobre todo DPPC, y de las proteínas SP-A, SP-B y SP-C. [[K1 s. 84]]' },
    { t: 'El efecto del surfactante para reducir la tensión superficial es mayor en los alvéolos grandes que en los pequeños.', d: false, n: 'Falso. La reducción es mayor en los alvéolos pequeños: al disminuir el radio, las moléculas de DPPC se acercan y aumentan las fuerzas de repulsión entre ellas. Así se compensa la desventaja del alvéolo pequeño según la ley de Laplace. [[K1 s. 84]]' },
    { t: 'El surfactante reduce la trasudación de líquido intersticial al alvéolo.', d: true, n: 'Verdadero. La fuerza de la tensión superficial, dirigida hacia dentro, atrae líquido del intersticio al alvéolo a través de las fuerzas de filtración de Starling; como el surfactante reduce la tensión superficial, pasa menos líquido al alvéolo. [[K1 s. 83–84]]' },
    { t: 'En el síndrome de dificultad respiratoria del recién nacido aumenta la distensibilidad pulmonar.', d: false, n: 'Falso. Cuando el surfactante es insuficiente la distensibilidad es baja: los alvéolos colapsan y se llenan de líquido, aumenta el trabajo respiratorio y aparecen zonas de atelectasia y edema pulmonar. [[K1 s. 84]]' },
  ],
};
VERI.sorular['fiz20-3'] = {
  no: 3, kok: 'Respecto a la distensibilidad estática y dinámica, la histéresis y la ventilación regional:', kagit: 'Paper A · fisiología, Capítulo 20', kaynak: '[[K1 s. 84–87]]',
  onermeler: [
    { t: 'La distensibilidad estática se determina con mediciones de presión y volumen tomadas en pausas en las que se detiene el flujo de gas.', d: true, n: 'Verdadero. El paciente inspira en escalones de 500 mL; en la pausa entre escalones se detiene el flujo y la presión intrapleural se mide con un catéter con balón esofágico. [[K1 s. 84]]' },
    { t: 'El área del bucle presión–volumen representa el trabajo almacenado en el pulmón como energía potencial elástica.', d: false, n: 'Falso. El área del bucle es la energía que se disipa en forma de calor al vencer las fuerzas de resistencia. [[K1 s. 85]]' },
    { t: 'En el asma aguda la distensibilidad dinámica es claramente menor que la estática.', d: true, n: 'Verdadero. Las situaciones que aumentan la resistencia de la vía aérea reducen la distensibilidad dinámica y ensanchan el bucle; la diferencia entre la distensibilidad estática y la dinámica es una medida indirecta de la resistencia de las vías aéreas al flujo. [[K1 s. 85–86]]' },
    { t: 'En una persona en bipedestación, en la CRF los alvéolos del vértice pulmonar están más distendidos que los de la base.', d: true, n: 'Verdadero. Por la gravedad, la presión intrapleural es más negativa en el vértice (−10 frente a −3 cmH₂O); en la CRF los alvéolos del vértice están casi en su mayor volumen. Sin embargo, en la inspiración corriente el volumen de la base aumenta más, es decir, la base se ventila mejor. [[K1 s. 86–87]]' },
    { t: 'Si el punto de fin de espiración se mantiene por encima del punto de inflexión inferior, la respiración corriente se desplaza a la zona más distensible de la curva.', d: true, n: 'Verdadero. Para una PEEP óptima, la ventilación corriente debe situarse en el tramo más pronunciado de la curva: el fin de espiración por encima del punto de inflexión inferior y el fin de inspiración por debajo del punto de inflexión superior. [[K1 s. 87]]' },
  ],
};

const D20_NAV = [
  ['d20-tanim', 'Definición'], ['d20-solunum', 'Sistema respiratorio'], ['d20-laplace', 'Laplace y surfactante'],
  ['d20-statik', 'Curva estática'], ['d20-dinamik', 'Distensibilidad dinámica'], ['d20-bolgesel', 'Vértice y base'],
  ['d20-peep', 'PEEP óptima'], ['d20-p1', 'Part I'], ['d20-p2', 'Part II'], ['d20-ozet', 'Resumen'],
];

SAYFALAR['dersler/fizyoloji/20'] = {
  grup: 'dersler', eyebrow: 'Fisiología · Parte 2 · Fisiología respiratoria · Capítulo 20', baslik: 'Distensibilidad pulmonar',
  lede: 'La distensibilidad determina cuánto varía el volumen pulmonar en respuesta a la presión aplicada; es la pendiente de la curva presión–volumen. Este capítulo trata la distensibilidad pulmonar, de la caja torácica y del sistema respiratorio, la tensión superficial y el surfactante, la distensibilidad estática y dinámica, la histéresis, la diferencia de ventilación entre el vértice y la base del pulmón y la elección de la PEEP óptima. [[K1 s. 82–87]]',
  html: `
<nav class="wrap ders-nav" aria-label="En este capítulo">${D20_NAV.map(([id, ad], i) => `<button type="button" data-scroll="${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="d20-tanim">
  <h2>Distensibilidad (compliancia): la pendiente de la curva presión–volumen</h2>
  <p class="intro">La distensibilidad es el cambio de volumen pulmonar que produce una variación unitaria de la presión transpulmonar, es decir, la pendiente de la curva presión–volumen: <b>distensibilidad = Δvolumen / Δpresión transpulmonar</b>. Determina cuánto se expanden los pulmones cuando se les aplica presión. [[K1 s. 82]]</p>
  <div class="viz">
    <div class="viz-head"><h3>Los mismos 500 mL con distinta presión: distensibilidad y equilibrio en la CRF</h3></div>
    <div data-viz="f20_tanim"></div>
    <p class="viz-cap" aria-live="polite">Seleccione un estado: cuanto más inclinada es la línea, menos presión se necesita para alcanzar 500 mL; el triángulo sombreado muestra el trabajo de expansión, es decir, el trabajo almacenado como energía elástica. El esquema de la derecha es el equilibrio de fuerzas en la CRF. [[K1 s. 82]]</p>
    <p class="viz-foot">La definición, los 200 mL/cmH₂O en la CRF y los 2,5 cmH₂O para 500 mL proceden del libro [[K1 s. 82]]. Los ejemplos de distensibilidad alta (500) y baja (50 mL/cmH₂O) son esquemáticos; las líneas rectas solo son válidas en el intervalo del volumen corriente. Más abajo se muestra la curva estática completa.</p>
  </div>
  <div class="blk-body">
    <p>La presión aplicada puede ser negativa (en la respiración espontánea) o positiva (en la ventilación con presión positiva intermitente, VPPI). En el paciente que respira espontáneamente, si la distensibilidad es <b>alta</b>, a los músculos respiratorios les basta generar una presión transpulmonar pequeña para el volumen corriente (V<sub>T</sub>); pero, como en la expansión se realiza poco trabajo, también es poco el trabajo almacenado como energía potencial elástica: la retracción elástica del pulmón disminuye y la espiración se dificulta. Si la distensibilidad es <b>baja</b>, el mismo V<sub>T</sub> exige una presión elevada; los músculos trabajan más en la inspiración y puede aparecer insuficiencia respiratoria. [[K1 s. 82]]</p>
    <p>La respiración corriente normal parte de la capacidad residual funcional (CRF): el punto de reposo en el que la retracción elástica del pulmón hacia dentro es igual y opuesta a la fuerza con que la caja torácica tiende a expandirse hacia fuera. Justo ahí el pulmón alcanza su máxima distensibilidad, por lo que el trabajo respiratorio en reposo es mínimo: en un paciente típico la distensibilidad en la CRF es de 200 mL/cmH₂O y para un V<sub>T</sub> de 500 mL bastan 2,5 cmH₂O. [[K1 s. 82]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d20-solunum">
  <h2>Distensibilidad del sistema respiratorio y situaciones que la modifican</h2>
  <p class="intro">La distensibilidad del sistema respiratorio (CSR) es la del conjunto pulmón–caja torácica; sus dos componentes, la distensibilidad pulmonar (CP) y la de la caja torácica (CCT), están en serie y se suman sus inversos: <b>1/CSR = 1/CP + 1/CCT</b>. [[K1 s. 82]]</p>
  <div class="viz">
    <div class="viz-head"><h3>El mismo volumen, presiones que se suman: distensibilidad del sistema respiratorio</h3></div>
    <div data-viz="f20_seri"></div>
    <p class="viz-cap" aria-live="polite">Seleccione un estado o ajuste las distensibilidades con los controles deslizantes: la presión necesaria para administrar 500 mL se reparte entre los dos componentes y la suma de ambas presiones da la variación de presión que se usa para calcular la distensibilidad del sistema respiratorio. [[K1 s. 82–83]]</p>
    <p class="viz-foot">La ecuación y los valores normales proceden del libro [[K1 s. 82]]; en los botones de situación, el sentido del cambio y el componente afectado proceden del libro [[K1 s. 82–83]], y las cifras son esquemáticas. Las presiones son los cambios estáticos (elásticos) necesarios para administrar 500 mL con presión positiva a un paciente relajado; no se muestra la parte debida a la resistencia de la vía aérea.</p>
  </div>
  <div class="blk-body">
    <p>Como el valor típico del pulmón y de la caja torácica es de 200 mL/cmH₂O cada uno, la CSR típica es de 100 mL/cmH₂O. Como se suman los inversos, la distensibilidad total siempre es menor que la suma de los componentes; de la misma ecuación se deduce que también es menor que el componente más pequeño (40 mL/cmH₂O para 200 y 50). [[K1 s. 82]]</p>
    <p>La distensibilidad de la caja torácica depende de la forma de la pared torácica (incluidas la columna y la caja costal) y del tono muscular; la distensibilidad pulmonar, en general, de la retracción elástica del tejido conectivo y de la tensión superficial de la interfaz aire–líquido de los alvéolos. La distensibilidad del sistema respiratorio cambia por factores fisiológicos y patológicos: [[K1 s. 82–83]]</p>
  </div>
  <div class="tbl-wrap" style="margin-top:10px">
    <table class="tbl">
      <thead><tr><th>Situación</th><th>Distensibilidad</th><th>Causa</th></tr></thead>
      <tbody>
        <tr><th>Enfisema</th><td>Pulmón ↑</td><td>Se destruye el tejido elástico del pulmón. [[K1 s. 83]]</td></tr>
        <tr><th>Edad avanzada</th><td>Pulmón ↑</td><td>El tejido elástico degenera; es parecido a un enfisema leve. [[K1 s. 83]]</td></tr>
        <tr><th>Enfermedad neuromuscular<br><span class="small muted">p. ej., enfermedad de la neurona motora</span></th><td>Caja torácica ↑</td><td>Disminuye el tono muscular y la caja torácica se expande con facilidad. [[K1 s. 83]]</td></tr>
        <tr><th>Decúbito supino</th><td>Pulmón ↓</td><td>En decúbito supino el pulmón suele ser menos distensible. [[K1 s. 83]]</td></tr>
        <tr><th>Embarazo avanzado</th><td>Caja torácica ↓</td><td>La distensibilidad pulmonar se afecta relativamente poco. [[K1 s. 83]]</td></tr>
        <tr><th>Líquido en el alvéolo o en el intersticio<br><span class="small muted">neumonía, edema pulmonar</span></th><td>Pulmón ↓</td><td>Por la tensión superficial, un alvéolo lleno de líquido se expande con una presión transmural mucho mayor que uno con aire; la distensibilidad disminuye de forma notable. [[K1 s. 83]]</td></tr>
        <tr><th>Atelectasia</th><td>Pulmón ↓</td><td>Los alvéolos colapsados, es decir, de radio pequeño, necesitan una presión transmural mucho mayor para vencer la tensión superficial (ley de Laplace, más abajo). [[K1 s. 83]]</td></tr>
        <tr><th>Hipertensión pulmonar</th><td>Pulmón ↓</td><td>Los capilares pulmonares congestionados de sangre impiden la expansión del alvéolo. [[K1 s. 83]]</td></tr>
        <tr><th>Fibrosis pulmonar</th><td>Pulmón ↓</td><td>El intersticio se endurece y es difícil de distender. [[K1 s. 83]]</td></tr>
        <tr><th>Valores extremos del volumen pulmonar</th><td>Pulmón ↓</td><td>A volumen alto, las fibras elásticas están estiradas hasta su límite; a volumen bajo aparece atelectasia. [[K1 s. 83]]</td></tr>
        <tr><th>Obesidad</th><td>Caja torácica ↓</td><td>El mayor peso de la pared torácica se opone a la expansión del tórax. [[K1 s. 83]]</td></tr>
        <tr><th>Deformidad o rigidez de la pared torácica<br><span class="small muted">cifoescoliosis, espondilitis anquilosante</span></th><td>Caja torácica ↓</td><td>Se impide la expansión de la caja torácica. [[K1 s. 83]]</td></tr>
      </tbody>
    </table>
  </div>
</section>

<section class="wrap blk ders-sec" id="d20-laplace">
  <h2>Tensión superficial, ley de Laplace y surfactante</h2>
  <p class="intro">La tensión superficial del líquido que recubre el alvéolo lo comprime hacia dentro y, según la ley de Laplace, exige más esfuerzo al alvéolo pequeño; el surfactante reduce la tensión superficial, más aún en el alvéolo pequeño, y así aumenta la distensibilidad pulmonar. [[K1 s. 83–84]]</p>
  <div class="viz">
    <div class="viz-head"><h3>Ley de Laplace: dos alvéolos, con y sin surfactante</h3></div>
    <div data-viz="f20_laplace"></div>
    <p class="viz-cap" aria-live="polite">Ajuste el radio del alvéolo pequeño: con tensión superficial constante, la presión necesaria aumenta según P = 2T/r. Con «Abrir la conexión» los dos alvéolos se unen a la misma vía aérea; después añada el surfactante y repita el experimento. [[K1 s. 83–84]]</p>
    <p class="viz-foot">La ley, los tres problemas y el mecanismo de la DPPC proceden del libro [[K1 s. 83–84]]. El radio, la tensión superficial y la presión están en unidades relativas; el modelo es esquemático: sin surfactante la tensión superficial se toma como constante y con surfactante como proporcional al radio, de modo que la presión necesaria se iguala en los dos alvéolos. El número de moléculas y de flechas es esquemático.</p>
  </div>
  <div class="blk-body">
    <p>La tensión superficial nace de las fuerzas de atracción entre las moléculas de agua; esas fuerzas convierten el agua en una gota esférica y tratan de reducir al mínimo la interfaz aire–líquido. Como la superficie interna del alvéolo está cubierta por una fina capa de líquido, se genera una fuerza hacia dentro; a ella se opone la presión transpulmonar del alvéolo. Un alvéolo aproximadamente esférico obedece a la ley de Laplace: para una esfera de una sola superficie, <b>P = 2T/r</b> (P es la presión transpulmonar necesaria para mantener abierto el alvéolo, T la tensión superficial y r el radio). [[K1 s. 83]]</p>
    <p>La tensión superficial plantea tres problemas: [[K1 s. 83–84]]</p>
    <ul>
      <li><b>El alvéolo pequeño tiene una distensibilidad baja.</b> En la espiración el radio disminuye; si T es constante, para reexpandir el alvéolo se necesita una presión transmural mayor.</li>
      <li><b>El alvéolo pequeño se vacía en el grande.</b> De dos alvéolos conectados, el más pequeño necesita una presión transpulmonar mayor para mantenerse abierto; como la presión de la vía aérea es la misma en todo el pulmón, el alvéolo pequeño colapsa y vacía su aire en el grande.</li>
      <li><b>Trasudación.</b> La tracción hacia dentro de la tensión superficial atrae líquido del intersticio al alvéolo a través de las fuerzas de filtración de Starling (capítulo 36).</li>
    </ul>
    <p>El <b>surfactante pulmonar</b> resuelve estos tres problemas. Se produce en los neumocitos de tipo II de la pared alveolar; es una mezcla de fosfolípidos (el más importante, la dipalmitoilfosfatidilcolina, DPPC) y de proteínas, en especial las apolipoproteínas del surfactante (SP-A, SP-B, SP-C). Al reducir la tensión superficial: (1) aumenta la distensibilidad global del pulmón y disminuye el trabajo de expansión; (2) por su forma de distribución actúa más en el alvéolo pequeño que en el grande, compensa la desventaja de Laplace y reduce la tendencia al colapso; (3) hace que pase menos líquido del intersticio al alvéolo. [[K1 s. 84]]</p>
    <p>Mecanismo del efecto que depende del radio: un extremo de los fosfolípidos es hidrófobo y el otro hidrófilo; por eso se alinean en la superficie del líquido que recubre el alvéolo. Las fuerzas de repulsión entre las moléculas de DPPC alineadas se oponen a la atracción entre las moléculas de agua y la tensión superficial baja. A medida que el radio disminuye, las moléculas se ven obligadas a acercarse, la repulsión aumenta y la tensión superficial desciende aún más. [[K1 s. 84]]</p>
  </div>
  <div class="card clin" style="margin-top:14px">
    <span class="tag clin">Relevancia clínica</span>
    <h3 style="margin-top:8px">Síndrome de dificultad respiratoria del recién nacido</h3>
    <p>Según el libro, el surfactante se sintetiza en el periodo intrauterino desde aproximadamente la semana 24, estimulado por la liberación de corticoides de la madre; la maduración pulmonar completa no se alcanza hasta aproximadamente la semana 35. El síndrome de dificultad respiratoria del recién nacido (SDRRN) se produce cuando un prematuro nace con una cantidad insuficiente de surfactante pulmonar: la distensibilidad es baja y los alvéolos colapsan y se llenan de líquido. Aparecen dificultad respiratoria por el mayor trabajo respiratorio que supone un pulmón de baja distensibilidad, zonas de atelectasia y de edema pulmonar. El tratamiento consiste, si hay tiempo, en administrar esteroides a la madre antes del parto para estimular la producción endógena, o en aplicar surfactante artificial al pulmón del recién nacido. En el semiahogamiento (near-drowning) se ve un cuadro parecido, porque el surfactante se lava y se elimina. [[K1 s. 84]]</p>
  </div>
  <div class="note plain" style="margin-top:12px"><b>Nota del Atlas.</b> El estímulo fisiológico principal para la síntesis de surfactante es el propio cortisol del feto; el cortisol de la madre se inactiva en gran parte en la placenta por la 11β-hidroxiesteroide deshidrogenasa de tipo 2. La betametasona y la dexametasona administradas a la madre atraviesan la placenta sin verse afectadas en gran medida por esta enzima; esa es la lógica del esteroide antenatal.</div>
</section>

<section class="wrap blk ders-sec" id="d20-statik">
  <h2>Distensibilidad estática e histéresis</h2>
  <p class="intro">La pendiente de la curva presión–volumen depende de la técnica de medida: la distensibilidad estática es la pendiente de la curva sigmoidea trazada a partir de mediciones sin flujo de gas (en estado estable). [[K1 s. 84]]</p>
  <div class="viz">
    <div class="viz-head"><h3>Construya punto a punto la curva estática presión–volumen</h3></div>
    <div data-viz="f20_statik"></div>
    <p class="viz-cap" aria-live="polite">Avance paso a paso: primero se registran los puntos de medida sin flujo y después se traza la curva sigmoidea. En el tercer paso puede leer la pendiente en cualquier punto de la curva, es decir, la distensibilidad; el cuarto paso muestra la histéresis estática. [[K1 s. 84–86]]</p>
    <p class="viz-foot">El método de medida, la forma de la curva, el rango normal y los 200 mL/cmH₂O en la CRF proceden del libro [[K1 s. 82, 84–85]]; VR 1,5 L, CRF 3,0 L y CPT 6,0 L son del capítulo 12 [[K1 s. 50]]. La fórmula de la curva, las presiones de los puntos de medida y la anchura del bucle de histéresis son esquemáticas. Sin flujo, la presión alveolar es igual a la atmosférica, por lo que la curva muestra la distensibilidad del propio pulmón (véase la nota de más abajo).</p>
  </div>
  <div class="blk-body">
    <p>El paciente inspira en escalones de 500 mL; en la pausa entre escalones se detiene el flujo de gas y la presión intrapleural se mide con un catéter con balón esofágico. El pulmón no se expande linealmente con una presión intrapleural cada vez más negativa: [[K1 s. 84]]</p>
    <ul>
      <li><b>Presión poco negativa (volumen bajo):</b> la curva tiene poca pendiente y la distensibilidad es baja. [[K1 s. 84]]</li>
      <li><b>Rango normal (−5 a −10 cmH₂O):</b> la curva alcanza su pendiente máxima; un pequeño cambio de la presión transpulmonar produce un gran cambio de volumen. En la respiración corriente normal el pulmón tiene su máxima distensibilidad en la CRF y el trabajo de la inspiración corriente es pequeño. [[K1 s. 84–85]]</li>
      <li><b>Presión muy negativa (volumen alto):</b> los alvéolos ya están bien distendidos, cerca de su límite elástico; para un pequeño aumento de volumen la presión intrapleural debe bajar mucho, y la distensibilidad vuelve a ser baja. [[K1 s. 85]]</li>
    </ul>
    <p>La <b>histéresis</b> consiste en que el valor medido difiere según se encuentre en la fase de aumento o de disminución. Cuando el volumen se traza por separado para la inspiración y la espiración, las dos ramas siguen caminos distintos y forman un bucle (paso 4 de la figura). El bucle es el resultado de la resistencia viscosa al cambio de volumen pulmonar; su área es la energía que se disipa en forma de calor al vencer las fuerzas de resistencia. La histéresis aparece tanto en la medición estática como en la dinámica. En la medición estática no hay contribución de la resistencia de la vía aérea porque el flujo se detiene; el libro atribuye la separación de las ramas, que persiste, a la resistencia viscosa del surfactante y del parénquima pulmonar. [[K1 s. 85–86]]</p>
  </div>
  <div class="note plain" style="margin-top:12px"><b>Nota del Atlas.</b> El libro indica que esta curva muestra la distensibilidad combinada de la caja torácica y el pulmón; sin embargo, sin flujo la presión alveolar es igual a la atmosférica, de modo que la curva trazada con la presión intrapleural es la distensibilidad del propio pulmón, mientras que la curva combinada (del sistema respiratorio) se traza con la presión (meseta) de la vía aérea, como en el paciente ventilado. La causa principal de la histéresis estática también es la tensión superficial: en un pulmón sin interfaz aire–líquido, lleno de suero fisiológico, la histéresis desaparece en gran medida.</div>
</section>

<section class="wrap blk ders-sec" id="d20-dinamik">
  <h2>Distensibilidad dinámica e histéresis dinámica</h2>
  <p class="intro">La distensibilidad dinámica es la pendiente de la recta que une los dos puntos en los que se detiene el flujo (fin de inspiración y fin de espiración) cuando la presión y el volumen se miden a lo largo del ciclo respiratorio sin pausas. [[K1 s. 85]]</p>
  <div class="viz">
    <div class="viz-head"><h3>Bucle dinámico: frecuencia respiratoria y resistencia de la vía aérea</h3></div>
    <div data-viz="f20_dinamik"></div>
    <p class="viz-cap" aria-live="polite">Cambie la frecuencia respiratoria y compare la vía aérea normal con el asma aguda. El bucle muestra la energía gastada para vencer la resistencia de la vía aérea; la línea que une los dos puntos sin flujo muestra la distensibilidad dinámica, y la línea discontinua es la pendiente estática. [[K1 s. 85–86]]</p>
    <p class="viz-foot">Las definiciones, el significado del área del bucle y el ejemplo del asma proceden del libro [[K1 s. 85–86]]. El modelo es esquemático: dos unidades pulmonares paralelas de igual distensibilidad (0,1 L/cmH₂O), una resistencia común y resistencias individuales en las vías aéreas, presión pleural sinusoidal; el volumen corriente es de 500 mL en todos los casos, y en la curva estática la presión intrapleural en la CRF es de −5 cmH₂O. Que en la vía aérea normal la distensibilidad dinámica no cambie con la frecuencia respiratoria difiere del libro y se explica en la nota de más abajo. El área del bucle se da como múltiplo respecto a 10/min con vía aérea normal.</p>
  </div>
  <div class="blk-body">
    <p>Según el libro, esta pendiente siempre es menor que la de la curva estática y la disminución se debe a la resistencia de la vía aérea; la diferencia entre la distensibilidad estática y la dinámica puede utilizarse como medida indirecta de la resistencia de las vías aéreas al flujo. [[K1 s. 85]]</p>
    <p>La resistencia de la vía aérea aumenta cuando el flujo de gas se acelera. El libro señala que el flujo en las vías aéreas de conducción es más rápido y más turbulento al principio de la inspiración y de la espiración, por lo que la resistencia es máxima, la distensibilidad mínima y la curva más plana. Si el volumen corriente se mantiene y aumenta la frecuencia respiratoria, la inspiración dura menos: el flujo se acelera, la resistencia aumenta y la distensibilidad dinámica disminuye. Situaciones que aumentan la resistencia de la vía aérea, como el asma aguda, reducen aún más la distensibilidad dinámica y ensanchan el bucle (ejemplos del libro: 10/min y, en el asma, 30/min). [[K1 s. 85–86]]</p>
  </div>
  <div class="note plain" style="margin-top:12px"><b>Nota del Atlas.</b> Como la distensibilidad dinámica se calcula a partir de los puntos en que el flujo es cero, en un pulmón sano es próxima al valor estático y no disminuye de forma apreciable con la frecuencia respiratoria; la caída se debe a que, como en el asma, las unidades con mayor resistencia no llegan a llenarse en una inspiración corta (dependencia de la distensibilidad con la frecuencia), y en ese sentido es válida la afirmación del libro de que «la diferencia es una medida de la resistencia». Al principio de la inspiración y de la espiración, además, el flujo no es el más rápido sino cero: lo plano del bucle en esos puntos se debe a que el volumen todavía no ha cambiado, y la pendiente instantánea del bucle no es la distensibilidad.</div>
</section>

<section class="wrap blk ders-sec" id="d20-bolgesel">
  <h2>Curva estática y ventilación regional: vértice y base</h2>
  <p class="intro">Por la gravedad, los alvéolos del vértice y de la base se sitúan en tramos distintos de la curva estática; la misma variación de presión distiende más la base, que está en el tramo pronunciado de la curva, y por eso la base se ventila mejor. [[K1 s. 86–87]]</p>
  <div class="viz">
    <div class="viz-head"><h3>Los mismos 3 cmH₂O, distinto volumen: vértice y base</h3></div>
    <div data-viz="f20_bolgesel"></div>
    <p class="viz-cap" aria-live="polite">Compare la CRF con el final de la inspiración o reproduzca la animación: las dos regiones se desplazan 3 cmH₂O hacia la derecha, pero el aumento de volumen en la base es mucho mayor. [[K1 s. 86–87]]</p>
    <p class="viz-foot">Los valores de presión proceden del libro [[K1 s. 86–87]]. La curva es esquemática para una sola región pulmonar; los volúmenes son un porcentaje del volumen máximo de esa región y no están a la misma escala que la curva del pulmón entero del componente de la curva estática.</p>
  </div>
  <div class="blk-body">
    <p>El parénquima pulmonar no se distribuye por igual de arriba abajo; la gravedad actúa sobre el parénquima y la presión intrapleural es más negativa en el vértice (típicamente −10 cmH₂O) y menos negativa en la base (típicamente −3 cmH₂O). En la CRF (fin de espiración corriente) los alvéolos del vértice están casi en su mayor volumen y los de la base están poco distendidos; por eso del vértice a veces se dice que está «más aireado». [[K1 s. 86–87]]</p>
    <p>En la inspiración corriente, los músculos inspiratorios hacen bajar la presión intrapleural 3 cmH₂O en toda la cavidad pleural: a −13 cmH₂O en el vértice y a −6 cmH₂O en la base. Este cambio produce un aumento de volumen mucho mayor en la base: la base tiene más distensibilidad (su curva es más pronunciada) y se ventila mejor que el vértice. [[K1 s. 87]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d20-peep">
  <h2>Relevancia clínica: la PEEP óptima</h2>
  <p class="intro">La curva de distensibilidad estática sirve en cuidados intensivos para determinar la presión positiva extrínseca al final de la espiración (PEEP) óptima: la ventilación corriente debe realizarse en el tramo de mayor distensibilidad de la curva, es decir, el más pronunciado. [[K1 s. 87]]</p>
  <div class="viz">
    <div class="viz-head"><h3>PEEP y volumen corriente: ¿en qué punto de la curva está la respiración?</h3></div>
    <div data-viz="f20_peep"></div>
    <p class="viz-cap" aria-live="polite">Cambie la PEEP y el volumen corriente: la línea gruesa es el tramo que ocupa la respiración corriente, desde la PEEP hasta la presión meseta, en una curva esquemática de SDRA. [[K1 s. 87]]</p>
    <p class="viz-foot">Las reglas y los 6 mL/kg proceden del libro [[K1 s. 87]]; el límite de 30 cmH₂O para la presión meseta es del capítulo 12 [[K1 s. 51]]. La curva de SDRA es esquemática: el volumen es el que hay por encima del volumen de reposo con PEEP cero; los puntos de inflexión son donde la pendiente cambia más deprisa (≈10 y ≈26 cmH₂O). Se supone un peso corporal predicho de 70 kg. Los ajustes son ilustrativos. Las presiones son presiones meseta, con el flujo detenido; no se muestra la parte debida a la resistencia de la vía aérea.</p>
  </div>
  <div class="blk-body">
    <p>Para ello, el punto de fin de espiración debe estar por encima del punto de inflexión inferior y el de fin de inspiración por debajo del punto de inflexión superior, para evitar la sobredistensión del pulmón. En el pulmón sano el punto de inflexión inferior está en torno a 5 cmH₂O, lo que coincide casi exactamente con la PEEP fisiológica que genera la laringe (capítulo 7). En enfermedades que reducen mucho la distensibilidad, como el SDRA, la curva cambia de forma notable; si la PEEP se ajusta justo por encima del punto de inflexión inferior, la respiración corriente se desplaza al tramo más distensible de la curva. [[K1 s. 87]]</p>
    <p>En la práctica esto es difícil: en un paciente con SDRA, la medición estática (escalones de 500 mL, con pausas para detener el flujo y medir la presión intrapleural) puede provocar una hipoxemia que ponga en peligro la vida; además, la distensibilidad dinámica no es ideal para encontrar el punto de inflexión inferior. Por eso la PEEP se aumenta con criterio clínico: el intensivista busca el punto en el que un volumen corriente de 6 mL/kg puede administrarse con presiones pico y meseta «seguras» en la vía aérea. [[K1 s. 87]] Los límites del capítulo 12: presión pico por debajo de 35 cmH₂O y presión meseta por debajo de 30 cmH₂O. [[K1 s. 51]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d20-p1">
  <h2>En Part I</h2>
  <p class="intro">Las preguntas MTF de este capítulo se centran sobre todo en los valores numéricos y el sentido de los cambios: la ecuación 1/CSR y los valores 200, 200 y 100 mL/cmH₂O, qué situación aumenta o disminuye la distensibilidad de qué componente, la ley de Laplace, el origen, la composición, las funciones y el mecanismo del surfactante, el SDRRN, cómo se miden la distensibilidad estática y la dinámica, el significado del bucle de histéresis, la diferencia entre el vértice y la base y la regla de la PEEP óptima. Las preguntas siguientes están escritas para este atlas; la explicación de cada afirmación remite a su página del libro.</p>
  <div class="viz"><div data-viz="mtf" data-q="fiz20-1"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="fiz20-2"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="fiz20-3"></div></div>
</section>

<section class="wrap blk ders-sec" id="d20-p2">
  <h2>En Part II (SOE 1)</h2>
  <div class="card soe-soru"><span class="tag basic">Pregunta inicial · ejemplo</span><p style="margin-top:10px;font-size:18px"><b>«Defina la distensibilidad pulmonar. ¿Cómo se miden la distensibilidad estática y la dinámica y cuál es la diferencia entre ellas? ¿Cómo utiliza la curva estática presión–volumen para ajustar la PEEP en cuidados intensivos?»</b></p><p class="small muted" style="margin-top:6px">Pregunta escrita para este atlas, parecida a la apertura de un SOE 1. Tiempo de preparación: 10 minutos.</p></div>
  <h3 style="margin:18px 0 10px">Esquema de respuesta</h3>
  <ol class="iskelet">
    <li><b>Definición.</b> Cambio de volumen producido por una variación unitaria de la presión transpulmonar; pendiente de la curva presión–volumen. Máxima en la CRF: 200 mL/cmH₂O, 2,5 cmH₂O para 500 mL. Distensibilidad alta: poca presión pero poca retracción elástica y espiración difícil. Distensibilidad baja: presión alta, trabajo aumentado, insuficiencia respiratoria. [[K1 s. 82]]</li>
    <li><b>Sistema respiratorio.</b> 1/CSR = 1/CP + 1/CCT; 200 y 200 → 100 mL/cmH₂O. Caja torácica: forma de la pared, tono muscular. Pulmón: retracción elástica, tensión superficial. Ejemplos: aumenta en el enfisema, con la edad y en la enfermedad neuromuscular; disminuye en la fibrosis, el edema, la atelectasia, la obesidad, el embarazo avanzado y la cifoescoliosis. [[K1 s. 82–83]]</li>
    <li><b>Tensión superficial y surfactante.</b> Laplace: P = 2T/r. Tres problemas: baja distensibilidad del alvéolo pequeño, vaciado del pequeño en el grande y trasudación. Surfactante: neumocito de tipo II, DPPC y SP-A/B/C; reduce T en general y más en el alvéolo pequeño, y evita la trasudación. SDRRN. [[K1 s. 83–84]]</li>
    <li><b>Distensibilidad estática.</b> Se mide sin flujo: escalones de 500 mL, pausa, presión intrapleural con catéter con balón esofágico. Curva sigmoidea: poca pendiente a volúmenes bajos, pendiente máxima entre −5 y −10 cmH₂O y de nuevo poca pendiente a volúmenes altos. [[K1 s. 84–85]]</li>
    <li><b>Distensibilidad dinámica.</b> Medición continua; se unen los dos puntos de flujo cero (fin de inspiración y fin de espiración). Es menor que la estática; la diferencia es una medida indirecta de la resistencia de la vía aérea; disminuye claramente en el asma aguda. Añada que en el pulmón sano es próxima a la estática (nota del Atlas). [[K1 s. 85–86]]</li>
    <li><b>Histéresis.</b> Camino distinto al aumentar y al disminuir; el área del bucle es la energía que se disipa en forma de calor. Dinámica: resistencia de la vía aérea, bucle ancho con respiración rápida y en el asma. Estática: existe también sin flujo (libro: resistencia viscosa del surfactante y del parénquima). Diferencia regional: en la CRF, vértice −10 y base −3 cmH₂O; la base se ventila mejor. [[K1 s. 85–87]]</li>
    <li><b>Termine con la clínica: la PEEP óptima.</b> La respiración corriente en el tramo más pronunciado de la curva: fin de espiración por encima del punto de inflexión inferior y fin de inspiración por debajo del punto de inflexión superior. En la práctica, en el SDRA la medición estática es peligrosa; la PEEP se ajusta con criterio clínico, con 6 mL/kg y presiones pico y meseta seguras. [[K1 s. 87]]</li>
  </ol>
  <div class="cols" style="margin-top:16px">
    <div class="note"><b>Dibuje.</b> La guía recomienda empezar la respuesta con un diagrama [[S6 s. 11]]. Aquí el dibujo más útil es la curva estática presión–volumen: en el eje horizontal la presión intrapleural (de +5 hacia la derecha hasta −30 cmH₂O), en el vertical el volumen pulmonar; con VR, CRF y CPT marcados, una sigmoide pronunciada en el centro y plana en los dos extremos; en la CRF el triángulo de 500 mL / 2,5 cmH₂O; y los puntos del vértice (−10 → −13) y de la base (−3 → −6). Como segundo dibujo, muestre el bucle dinámico y la línea que une los dos puntos de flujo cero, con un bucle más ancho y una línea más plana en el asma.</div>
    <div class="note plain"><b>Posibles preguntas adicionales.</b> ¿Cómo se calcula la distensibilidad del sistema respiratorio y por qué es menor que cualquiera de sus dos componentes? Escriba la ley de Laplace; ¿por qué 2T/r en el alvéolo? ¿Dónde se produce el surfactante, de qué está formado y cómo y por qué reduce la tensión superficial más en el alvéolo pequeño? ¿Cómo se desarrolla el SDRRN y cómo se trata? ¿Por qué disminuye la distensibilidad dinámica en el asma? ¿Qué muestra el área del bucle de histéresis? ¿Por qué se ventila mejor la base que el vértice? ¿Con qué criterio ajusta la PEEP? Todas las respuestas están más arriba. [[K1 s. 82–87]]</div>
  </div>
</section>

<section class="wrap blk ders-sec" id="d20-ozet">
  <h2>Resumen</h2>
  <ul class="ozet">
    <li>Distensibilidad = Δvolumen / Δpresión transpulmonar, es decir, la pendiente de la curva presión–volumen. Si es alta, se necesita poca presión pero disminuye la retracción elástica y la espiración se dificulta; si es baja, se necesitan presión alta y mayor trabajo, y puede aparecer insuficiencia respiratoria. [[K1 s. 82]]</li>
    <li>El pulmón tiene su máxima distensibilidad en la CRF: 200 mL/cmH₂O, 2,5 cmH₂O para 500 mL. 1/CSR = 1/CP + 1/CCT; para 200 y 200 mL/cmH₂O, la CSR es de 100 mL/cmH₂O. [[K1 s. 82]]</li>
    <li>Aumentan la distensibilidad: enfisema, edad avanzada, enfermedad neuromuscular. La disminuyen: decúbito supino, embarazo avanzado, líquido en el alvéolo o el intersticio, atelectasia, hipertensión pulmonar, fibrosis pulmonar, valores extremos del volumen pulmonar, obesidad, deformidad de la pared torácica. [[K1 s. 83]]</li>
    <li>Ley de Laplace, P = 2T/r: el alvéolo pequeño tiene menor distensibilidad y se vacía en el grande; la tensión superficial atrae líquido intersticial al alvéolo (trasudación). [[K1 s. 83–84]]</li>
    <li>El surfactante se produce en los neumocitos de tipo II (DPPC; SP-A, SP-B, SP-C). Reduce la tensión superficial en general y más en el alvéolo pequeño, y evita la trasudación. Su insuficiencia provoca el SDRRN: la síntesis empieza hacia la semana 24 y la maduración se completa hacia la semana 35; el tratamiento es la administración prenatal de corticoides o el uso de surfactante artificial. [[K1 s. 84]]</li>
    <li>La distensibilidad estática se mide sin flujo (escalones de 500 mL, balón esofágico); la curva es sigmoidea y alcanza su pendiente máxima entre −5 y −10 cmH₂O. La distensibilidad dinámica se calcula a partir de los dos puntos de flujo cero y es menor que la estática; la diferencia refleja la resistencia de la vía aérea y se acentúa en el asma. [[K1 s. 84–86]]</li>
    <li>El área del bucle de histéresis es la energía que se disipa en forma de calor; aparece en la medición dinámica y en la estática. En la CRF el vértice está más distendido (−10 cmH₂O) y la base menos (−3 cmH₂O); en la inspiración la base se expande más y se ventila mejor. [[K1 s. 85–87]]</li>
    <li>PEEP óptima: fin de espiración por encima del punto de inflexión inferior y fin de inspiración por debajo del punto de inflexión superior. En la práctica se ajusta con criterio clínico, con un volumen corriente de 6 mL/kg y presiones pico y meseta seguras. [[K1 s. 87]]</li>
  </ul>
  <div data-viz="tamam" data-bolum="20"></div>
  <nav class="ders-gec" aria-label="Entre capítulos">
    <a href="#/dersler/fizyoloji/19">← Capítulo 19 · Cascada del oxígeno</a>
    <a href="#/dersler/fizyoloji/21">Siguiente: Capítulo 21 · Trabajo respiratorio →</a>
  </nav>
</section>`,
};
