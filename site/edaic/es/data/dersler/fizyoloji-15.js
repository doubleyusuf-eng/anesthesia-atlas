/* Fizyoloji Bölüm 15 · Ventilasyon–perfüzyon ilişkileri (K1 İngilizce baskı s. 68–70).
   Ders metni, sorular ve bileşen açıklamaları bu atlas için yazılmıştır; kitaptan metin, tablo ya da şekil kopyalanmaz.
   Her olgusal bilgi K1 sayfa işaretiyle İngilizce özgün sayfaya bağlıdır. Komşu bölümlere yapılan atıflar (Bölüm 12, 14, 20)
   o bölümlerin K1 sayfalarıyla işaretlidir. Bileşenlerin tarifi: docs/tasarim/fiz15.md */
VERI.sorular = VERI.sorular || {};
VERI.sorular['fiz15-1'] = {
  no: 1, kok: 'Sobre el efecto de la gravedad en el flujo sanguíneo y la ventilación pulmonar de un adulto sano en bipedestación:', kagit: 'Paper A · fisiología, Capítulo 15', kaynak: '[[K1 s. 68]]',
  onermeler: [
    { t: 'La presión intrapleural es más negativa en la base del pulmón que en el vértice.', d: false, n: 'Falso. Por el peso del parénquima pulmonar, la presión intrapleural es más negativa en el vértice; los valores típicos del Capítulo 20 son de aproximadamente −10 cmH₂O en el vértice y −3 cmH₂O en la base a la CRF. [[K1 s. 68, 86]]' },
    { t: 'La diferencia de presión hidrostática entre el vértice y la base es mayor que la presión arterial pulmonar media.', d: true, n: 'Verdadero. Una columna de sangre de 30 cm crea una diferencia de unos 30 cmH₂O, es decir, 22 mmHg, mientras que la PAPm es típicamente de solo 15 mmHg. Como la circulación pulmonar es de baja presión, esta diferencia es determinante en la distribución del flujo sanguíneo. [[K1 s. 68]]' },
    { t: 'En un paciente en decúbito supino, la parte posterior del pulmón recibe más perfusión que la anterior.', d: true, n: 'Verdadero. En decúbito supino desaparece la diferencia vertical vértice–base; esta vez la parte anterior del pulmón queda por encima de la posterior y, por la misma razón hidrostática, la parte posterior recibe más sangre. [[K1 s. 68]]' },
    { t: 'Durante el ejercicio, al aumentar el gasto cardíaco, la diferencia de flujo sanguíneo entre el vértice y la base se hace más marcada.', d: false, n: 'Falso. Al aumentar el gasto cardíaco también sube la PAPm; la diferencia de presión hidrostática se vuelve relativamente poco importante y la sangre se distribuye de forma más uniforme por todo el pulmón. [[K1 s. 68]]' },
    { t: 'A la CRF, los alvéolos basales son más distensibles que los apicales.', d: true, n: 'Verdadero. Los alvéolos basales están menos distendidos por el peso del parénquima y se encuentran en la parte de mayor pendiente de la curva presión–volumen; una variación unitaria de presión produce en ellos un mayor aumento de volumen. Los alvéolos apicales están casi totalmente insuflados a la CRF. [[K1 s. 68]]' },
  ],
};
VERI.sorular['fiz15-2'] = {
  no: 2, kok: 'Sobre el cociente ventilación–perfusión (V̇/Q̇):', kagit: 'Paper A · fisiología, Capítulo 15', kaynak: '[[K1 s. 68–69]]',
  onermeler: [
    { t: 'El cociente V̇/Q̇ medio se obtiene dividiendo la ventilación minuto (V̇E) entre el gasto cardíaco.', d: false, n: 'Falso. En el cociente se utiliza la ventilación alveolar: V̇A ≈ 4 L/min, Q̇ ≈ 5 L/min (gasto cardíaco), cociente 0,8. La V̇E es de unos 5 L/min, pero aproximadamente una quinta parte es ventilación del espacio muerto y no participa en el intercambio gaseoso. [[K1 s. 68]]' },
    { t: 'En bipedestación, el cociente V̇/Q̇ en las bases pulmonares es de aproximadamente 0,6.', d: true, n: 'Verdadero. En la base la perfusión supera a la ventilación; se extrae más O₂ de los alvéolos y la PAO₂ es baja. En el vértice, en cambio, el cociente es superior a 3. [[K1 s. 69]]' },
    { t: 'En bipedestación, la PACO₂ de los alvéolos apicales es mayor que la de los basales.', d: false, n: 'Falso. En el vértice la ventilación es proporcionalmente mayor que la perfusión: la PAO₂ es alta y la PACO₂ baja. [[K1 s. 69]]' },
    { t: 'La sangre que sale del vértice está totalmente oxigenada, pero en el vértice el intercambio gaseoso es escaso.', d: true, n: 'Verdadero. Como V̇/Q̇ > 3, la sangre que sale de los capilares apicales está totalmente oxigenada; pero, como junto a los alvéolos apicales pasa poca sangre, su contribución al intercambio gaseoso total es pequeña. [[K1 s. 69]]' },
    { t: 'La pendiente vértice–base de la perfusión pulmonar es más plana que la de la ventilación.', d: false, n: 'Falso. La gravedad afecta más a la perfusión que a la ventilación; la pendiente de la recta de perfusión es más pronunciada. Por eso el cociente V̇/Q̇ aumenta de la base hacia el vértice. [[K1 s. 69]]' },
  ],
};
VERI.sorular['fiz15-3'] = {
  no: 3, kok: 'Sobre las causas, las consecuencias y la corrección del desajuste V̇/Q̇:', kagit: 'Paper A · fisiología, Capítulo 15', kaynak: '[[K1 s. 69–70]]',
  onermeler: [
    { t: 'El taponamiento pericárdico puede provocar un cociente V̇/Q̇ alto.', d: true, n: 'Verdadero. El taponamiento, la hipovolemia y el infarto del ventrículo derecho reducen el volumen sistólico del ventrículo derecho; la perfusión disminuye respecto a la ventilación y V̇/Q̇ aumenta. El otro ejemplo de este grupo es la embolia pulmonar. [[K1 s. 69]]' },
    { t: 'La PACO₂ aumenta en los alvéolos distales a una embolia pulmonar.', d: false, n: 'Falso. Más allá de la obstrucción, la ventilación continúa, pero la perfusión se detiene: no llega sangre que aporte CO₂ a estos alvéolos. La PAO₂ sube y la PACO₂ baja; lo que aumenta es el espacio muerto alveolar. [[K1 s. 70]]' },
    { t: 'La PaCO₂ baja de un paciente con TEP se explica por el aumento de la ventilación minuto debido a la estimulación de los receptores J.', d: true, n: 'Verdadero. La embolia estimula los receptores J de la pared alveolar; aparece sensación de falta de aire y aumenta la V̇E. Según el libro, esta es la explicación de la PaCO₂ baja observada en la TEP. [[K1 s. 70]]' },
    { t: 'La vasoconstricción pulmonar hipóxica desvía la sangre de las zonas bien ventiladas hacia las mal ventiladas.', d: false, n: 'Falso. El sentido es el contrario: en la zona mal ventilada la PAO₂ es baja y las arteriolas pulmonares se estrechan; la sangre se dirige hacia las zonas bien ventiladas, donde los capilares se abren y se dilatan para dar cabida al volumen adicional. El cociente V̇/Q̇ de ambas zonas se acerca a lo normal. [[K1 s. 70]]' },
    { t: 'La hipoxemia debida a un cociente V̇/Q̇ bajo responde al tratamiento con oxígeno.', d: true, n: 'Verdadero. En los alvéolos mal ventilados pero perfundidos la PAO₂ es baja; al aumentar la FiO₂ suben la PAO₂ y el gradiente alvéolo-capilar de O₂, y la sangre que sale del capilar se oxigena mejor. Según el Capítulo 14, esta respuesta disminuye a medida que V̇/Q̇ se acerca a cero y el cuadro se parece a un cortocircuito. [[K1 s. 69–70, 65]]' },
  ],
};

const D15_NAV = [
  ['d15-kan', 'Flujo sanguíneo'], ['d15-vent', 'Ventilación'], ['d15-oran', 'Cociente V̇/Q̇'], ['d15-neden', 'Causas'],
  ['d15-tedavi', 'Manejo de la hipoxemia'], ['d15-pe', 'Clínica: TEP'], ['d15-esleme', 'No gravitacional'],
  ['d15-p1', 'Part I'], ['d15-p2', 'Part II'], ['d15-ozet', 'Resumen'],
];

SAYFALAR['dersler/fizyoloji/15'] = {
  grup: 'dersler', eyebrow: 'Fisiología · Parte 2 · Fisiología respiratoria · Capítulo 15', baslik: 'Relaciones ventilación-perfusión',
  lede: 'La eficiencia del intercambio gaseoso depende del grado de ajuste entre la ventilación y la perfusión de cada alvéolo. Este capítulo trata de cómo la gravedad distribuye el flujo sanguíneo y la ventilación, de cómo cambia el cociente V̇/Q̇ del vértice a la base, de las causas del desajuste y su tratamiento, del mecanismo de la hipoxemia en la embolia pulmonar y de los factores no gravitacionales que favorecen el ajuste entre ventilación y perfusión. [[K1 s. 68–70]]',
  html: `
<nav class="wrap ders-nav" aria-label="En este capítulo">${D15_NAV.map(([id, ad], i) => `<button type="button" data-scroll="${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="d15-kan">
  <h2>¿Cómo afecta la gravedad al flujo sanguíneo pulmonar?</h2>
  <p class="intro">En una persona en bipedestación, el flujo sanguíneo pulmonar (perfusión, Q̇) aumenta linealmente de arriba abajo; la causa es el peso de la columna de sangre. [[K1 s. 68]]</p>
  <div class="viz">
    <div class="viz-head"><h3>Columna de sangre: ¿cómo distribuyen la perfusión la posición y el ejercicio?</h3></div>
    <div data-viz="f15_kan"></div>
    <p class="viz-cap" aria-live="polite"><b>Bipedestación.</b> El vértice está unos 30 cm por encima de la base: la columna de sangre intermedia crea una diferencia de 30 cmH₂O ≈ 22 mmHg, mientras que la presión arterial pulmonar media es de solo 15 mmHg. La perfusión aumenta de arriba abajo. [[K1 s. 68]]</p>
    <p class="viz-foot">Modelo esquemático; los 30 cm, los 22 mmHg y los 15 mmHg proceden del libro [[K1 s. 68]]. La intensidad del color indica la perfusión relativa; el libro no da la magnitud del aumento de la PAPm en el ejercicio ni el perfil más plano en decúbito supino.</p>
  </div>
  <div class="blk-body" style="margin-top:14px">
    <p>Compare las dos barras de la figura: la diferencia hidrostática es mayor que la presión arterial pulmonar media (PAPm). Como la circulación pulmonar es de baja presión, esta diferencia es determinante y al vértice llega poca sangre; los detalles están en el Capítulo 16. [[K1 s. 68]]</p>
    <p>Dos factores modifican la distribución. En el ejercicio aumentan el gasto cardíaco (GC) y la PAPm, la diferencia hidrostática, que permanece constante, se vuelve relativamente menor y la sangre se distribuye de forma más uniforme. En decúbito supino desaparece la diferencia vértice–base, la parte anterior del pulmón queda por encima de la posterior y esta última recibe más sangre. En decúbito lateral recibe más sangre el pulmón inferior (declive). [[K1 s. 68]]</p>
  </div>
  <div class="note plain" style="margin-top:12px"><b>Nota del Atlas.</b> El libro también atribuye la diferencia al efecto de la gravedad sobre el volumen alveolar; la fuente principal es el propio peso de la sangre: la presión intravascular aumenta aproximadamente 1 cmH₂O por cada centímetro por debajo del nivel del corazón. La compresión de los capilares por la presión alveolar es el segundo factor y es materia de las zonas de West (Capítulo 16).</div>
</section>

<section class="wrap blk ders-sec" id="d15-vent">
  <h2>¿Cómo afecta la gravedad a la ventilación alveolar?</h2>
  <p class="intro">La ventilación alveolar (V̇A) también aumenta hacia la base, porque los alvéolos basales, menos distendidos, son más distensibles. [[K1 s. 68]]</p>
  <div class="viz">
    <div class="viz-head"><h3>La misma caída de presión, distinto aumento de volumen</h3></div>
    <div data-viz="f15_alveol"></div>
    <p class="viz-cap" aria-live="polite"><b>CRF.</b> La presión intrapleural es de aproximadamente −10 cmH₂O en el vértice y −3 cmH₂O en la base. El alvéolo apical está casi totalmente insuflado, en la parte superior plana de la curva; el alvéolo basal se encuentra al comienzo de la parte de mayor pendiente de la curva. [[K1 s. 68, 86]]</p>
    <p class="viz-foot">La curva y los porcentajes de volumen son esquemáticos; las presiones intrapleurales a la CRF y al final de la inspiración (−10/−3 y −13/−6 cmH₂O) proceden del libro [[K1 s. 86–87]].</p>
  </div>
  <div class="blk-body" style="margin-top:14px">
    <p>El peso del parénquima hace la presión intrapleural más negativa en el vértice; por eso, a la capacidad residual funcional (CRF), los alvéolos apicales están casi totalmente insuflados y los basales muy poco. Los alvéolos basales se expanden más por unidad de presión, lo que indica una mayor distensibilidad (compliancia). En la inspiración la presión intrapleural desciende en la misma medida en todas partes, pero el volumen de la base aumenta más; los detalles están en el Capítulo 20. [[K1 s. 68, 86–87]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d15-oran">
  <h2>Cociente ventilación–perfusión</h2>
  <p class="intro">V̇/Q̇ es el cociente entre la ventilación alveolar de una región y su perfusión; en el pulmón sano su media es de 0,8 y aumenta de la base al vértice. [[K1 s. 68–69]]</p>
  <div class="viz">
    <div class="viz-head"><h3>Del vértice a la base: V̇, Q̇ y V̇/Q̇</h3></div>
    <div data-viz="f15_egim"></div>
    <p class="viz-cap" aria-live="polite">Seleccione una porción del pulmón. Al subir de la base al vértice, la perfusión disminuye más deprisa que la ventilación; por eso el cociente V̇/Q̇ es de aproximadamente 0,6 en la base y supera 3 en el vértice. [[K1 s. 68–69]]</p>
    <p class="viz-foot">Modelo esquemático: base ≈ 0,6, vértice &gt; 3 y media 0,8 proceden del libro [[K1 s. 68–69]]; las porciones intermedias se calculan con una pendiente lineal (media del modelo ≈ 0,81).</p>
  </div>
  <div class="blk-body" style="margin-top:14px">
    <p>En el intercambio gaseoso ideal, la ventilación de cada alvéolo basta justo para oxigenar por completo la sangre que pasa a su lado: V̇/Q̇ = 1. Si la ventilación es escasa, la sangre se oxigena solo en parte; si es excesiva, el esfuerzo respiratorio se desperdicia. En todo el pulmón V̇A ≈ 4 L/min y Q̇ (gasto cardíaco) ≈ 5 L/min, por lo que el cociente es de 0,8. No se utiliza la ventilación minuto (V̇E ≈ 5 L/min) porque aproximadamente una quinta parte es ventilación del espacio muerto (Capítulo 11). [[K1 s. 68]]</p>
    <p>La gravedad aumenta ambas hacia la base, pero la pendiente de la perfusión es más pronunciada. En la base (≈ 0,6) se extrae más O₂ de los alvéolos, la PAO₂ desciende y parte de la sangre puede salir sin oxigenarse por completo; el libro lo llama cortocircuito (shunt) de derecha a izquierda, y el nombre en el Capítulo 14 es cortocircuito funcional. En el vértice (&gt; 3) la sangre se oxigena por completo, pero, como pasa poca sangre, el intercambio gaseoso es escaso: PAO₂ alta, PACO₂ baja. [[K1 s. 69, 64]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d15-neden">
  <h2>Causas de un cociente V̇/Q̇ anormal</h2>
  <p class="intro">Hay dos tipos de desajuste patológico: si la ventilación se altera, V̇/Q̇ disminuye; si se altera la perfusión, aumenta. [[K1 s. 69]]</p>
  <div class="viz">
    <div class="viz-head"><h3>Mapa de causas: ¿ventilación o perfusión?</h3></div>
    <div data-viz="f15_neden"></div>
    <p class="viz-cap" aria-live="polite"><b>Dos grupos.</b> Las situaciones que alteran la ventilación reducen V̇/Q̇ y las que alteran la perfusión lo aumentan. Pulse una causa para ver dónde actúa y en qué sentido cambia el valor de V̇/Q̇ en la escala. [[K1 s. 69]]</p>
    <p class="viz-foot">Mapa esquemático; las ubicaciones son simbólicas. Las causas y los grupos proceden del libro [[K1 s. 69]]; los extremos de la escala, del Capítulo 14 [[K1 s. 64–65]].</p>
  </div>
  <div class="cols" style="margin-top:14px">
    <div class="card"><span class="tag crit">V̇/Q̇ bajo · problema de ventilación</span><h3>La causa más frecuente de hipoxemia</h3><p>Obstrucción de la vía aérea superior, aspiración de cuerpo extraño, neumonía, neumotórax, atelectasia, síndrome de distrés respiratorio agudo (SDRA), enfisema, ventilación unipulmonar, envejecimiento normal, aumento de la capacidad de cierre en la obesidad. [[K1 s. 69]]</p></div>
    <div class="card"><span class="tag clin">V̇/Q̇ alto · problema de perfusión</span><h3>La ventilación se desperdicia</h3><p>Embolia pulmonar (TEP); disminución del volumen sistólico del ventrículo derecho: hipovolemia, infarto del ventrículo derecho, taponamiento pericárdico. [[K1 s. 69]]</p></div>
  </div>
  <div class="blk-body" style="margin-top:14px">
    <p>Según el Capítulo 14, si el alvéolo se llena por completo de líquido (neumonía, edema) o se obstruye la vía aérea proximal (obstrucción bronquial, ventilación unipulmonar), V̇/Q̇ = 0: cortocircuito intrapulmonar. En una zona con perfusión reducida la sangre sigue pasando por alvéolos ventilados; la PaO₂ se mantiene normal, pero aumentan el espacio muerto alveolar y el trabajo respiratorio. [[K1 s. 64–65]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d15-tedavi">
  <h2>¿Cómo se maneja la hipoxemia debida a un desajuste V̇/Q̇?</h2>
  <p class="intro">La causa más frecuente de hipoxemia es el V̇/Q̇ bajo; el tratamiento tiene dos pilares: administrar O₂ y revertir la causa del desajuste. [[K1 s. 69–70]]</p>
  <div class="viz">
    <div class="viz-head"><h3>¿V̇/Q̇ bajo o cortocircuito? Respuesta al oxígeno</h3></div>
    <div data-viz="f15_o2"></div>
    <p class="viz-cap" aria-live="polite">Modifique el cociente V̇/Q̇ de una región del pulmón y la FiO₂. En una región con V̇/Q̇ bajo, el aumento de la FiO₂ incrementa notablemente la PAO₂ y la oxigenación de la sangre al final del capilar; en el cortocircuito (V̇/Q̇ = 0) la sangre que sale de la región sigue siendo sangre venosa mixta. [[K1 s. 69–70, 65]]</p>
    <p class="viz-foot">Modelo esquemático de dos compartimentos: balance de masas del O₂; Hb 15 g/dL, PO₂ venosa mixta 5,3 kPa y ecuación del contenido proceden del libro [[K1 s. 65–66]]. La saturación se aproxima con la ecuación de Hill; no se muestran el CO₂ ni los cambios dependientes del tiempo.</p>
  </div>
  <div class="blk-body" style="margin-top:14px">
    <p>El O₂ es útil porque en un alvéolo mal ventilado pero con perfusión normal la PAO₂ es baja: al aumentar la FiO₂ suben la PAO₂ de ese alvéolo y el gradiente alvéolo-capilar de O₂, y la sangre se oxigena mejor. Ejemplos de reversión de la causa: antibióticos en la neumonía, presión positiva al final de la espiración (PEEP) en la atelectasia. [[K1 s. 69–70]]</p>
    <p>A medida que V̇/Q̇ se acerca a cero, el desajuste responde mal al O₂, como un cortocircuito: la sangre del cortocircuito no pasa por el alvéolo ventilado, y el O₂ adicional solo añade algo de O₂ disuelto a la sangre procedente de los alvéolos ventilados. [[K1 s. 65]]</p>
  </div>
  <p class="small muted" style="margin-top:10px">Aquí el libro define la hipoxemia como PaO₂ &lt; 8 kPa; en el Capítulo 14 la hipoxemia es la disminución de la PaO₂, y 8 kPa es el valor a partir del cual la saturación empieza a caer abruptamente. [[K1 s. 69, 63]]</p>
</section>

<section class="wrap blk ders-sec" id="d15-pe">
  <h2>Importancia clínica: hipoxemia en la embolia pulmonar</h2>
  <p class="intro">En la TEP, el V̇/Q̇ alto distal a la obstrucción no basta por sí solo para causar hipoxemia; la hipoxemia se explica por las zonas de V̇/Q̇ bajo que crea la embolia. [[K1 s. 70]]</p>
  <div class="viz">
    <div class="viz-head"><h3>Hipoxemia en la TEP: paso a paso</h3></div>
    <div data-viz="f15_pe"></div>
    <p class="viz-cap" aria-live="polite"><b>Inicio.</b> En las tres zonas del pulmón la ventilación y la perfusión están bien ajustadas; la PaO₂, la PaCO₂ y la V̇E son normales. En el paso siguiente un émbolo ocluirá una rama de la arteria pulmonar. [[K1 s. 70]]</p>
    <p class="viz-foot">Dibujo esquemático; el mecanismo y el orden proceden del libro [[K1 s. 70]]. Los mecanismos adicionales del último paso (flujo desviado, PO₂ venosa mixta baja, foramen oval permeable) no figuran en el libro: Nota del Atlas.</p>
  </div>
  <div class="blk-body" style="margin-top:14px">
    <p>Cuando una o más ramas grandes del árbol arterial pulmonar se ocluyen por un coágulo, gas, grasa o líquido amniótico, distalmente la ventilación continúa y la perfusión se detiene: la PAO₂ sube y la PACO₂ baja. El cuadro esperado es una V̇E aumentada, por el mayor espacio muerto alveolar, y una PaO₂ normal; sin embargo, los pacientes son hipoxémicos. La explicación más aceptada de esta diferencia, discutida durante mucho tiempo, tiene tres eslabones. [[K1 s. 70]]</p>
  </div>
  <div class="cols cols-3" style="margin-top:12px">
    <div class="card"><span class="tag clin">1 · Obstrucción mecánica</span><p class="small">Distalmente el flujo sanguíneo se detiene: V̇/Q̇ alto, aumento del espacio muerto alveolar. [[K1 s. 70]]</p></div>
    <div class="card"><span class="tag basic">2 · Receptores J</span><p class="small">Se estimulan en la pared alveolar con la embolia: disnea y aumento de la V̇E; esto explica la PaCO₂ baja. [[K1 s. 70]]</p></div>
    <div class="card"><span class="tag crit">3 · Mediadores</span><p class="small">Broncoconstricción en las vías aéreas pequeñas, edema pulmonar por lesión de la barrera y atelectasia por disminución del surfactante: los tres producen V̇/Q̇ bajo e hipoxemia. [[K1 s. 70]]</p></div>
  </div>
</section>

<section class="wrap blk ders-sec" id="d15-esleme">
  <h2>¿Es la gravedad el único factor que determina el emparejamiento V̇/Q̇?</h2>
  <p class="intro">No: el modelo gravitacional, utilizado desde hace unos 50 años, no puede explicar algunos hallazgos; al emparejamiento contribuyen dos factores no gravitacionales. [[K1 s. 70]]</p>
  <div class="viz">
    <div class="viz-head"><h3>Ramificación emparejada y VPH</h3></div>
    <div data-viz="f15_esleme"></div>
    <p class="viz-cap" aria-live="polite"><b>Ramificación emparejada.</b> La vía aérea y el vaso se ramifican en los mismos puntos y sus calibres se corresponden. Como la ramificación es asimétrica, la ventilación y la perfusión varían de una unidad terminal a otra, pero se mantienen bien ajustadas en cada unidad. [[K1 s. 70]]</p>
    <p class="viz-foot">Modelo esquemático; las proporciones de ramificación y el grado de VPH son ilustrativos, y la «ramificación sin correspondencia» es hipotética. La ramificación conjunta y el sentido de la VPH proceden del libro [[K1 s. 70]].</p>
  </div>
  <div class="blk-body" style="margin-top:14px">
    <p>Lo que el modelo no explica: regiones situadas a la misma altura vertical pueden tener un V̇/Q̇ distinto, y ni siquiera en gravedad cero la distribución es homogénea. [[K1 s. 70]]</p>
    <p><b>Ramificación conjunta:</b> las vías aéreas y los vasos se desarrollan juntos en el período embrionario; por eso sus calibres se corresponden y, a nivel alveolar, la ventilación y la perfusión son similares. <b>Vasoconstricción pulmonar hipóxica (VPH):</b> en una región poco ventilada, la PAO₂ baja estrecha las arteriolas y reduce la perfusión. La sangre se dirige hacia las regiones bien ventiladas; allí los capilares se abren (reclutamiento) y se dilatan para dar cabida a este volumen, y el cociente de ambas regiones se acerca a lo normal (Capítulo 23). [[K1 s. 70]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d15-p1">
  <h2>En la Part I</h2>
  <p class="intro">Las preguntas MTF de este capítulo se centran sobre todo en el sentido de los cambios y en las cifras: en qué sentido aumentan la perfusión y la ventilación y cuál tiene la pendiente más pronunciada; 30 cm, 22 mmHg y 15 mmHg; media 0,8, base 0,6, vértice por encima de 3; cómo son la PAO₂ y la PACO₂ en el vértice; qué situación produce V̇/Q̇ bajo y cuál alto; por qué en la TEP los gases sanguíneos difieren de lo esperado; hacia dónde dirige la sangre la VPH. Las preguntas siguientes se han escrito para este atlas; la explicación de cada afirmación remite a su página del libro.</p>
  <div class="viz"><div data-viz="mtf" data-q="fiz15-1"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="fiz15-2"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="fiz15-3"></div></div>
</section>

<section class="wrap blk ders-sec" id="d15-p2">
  <h2>En la Part II (SOE 1)</h2>
  <div class="card soe-soru"><span class="tag basic">Pregunta de apertura · ejemplo</span><p style="margin-top:10px;font-size:18px"><b>«¿Qué es el cociente ventilación–perfusión? En una persona en bipedestación, ¿cómo cambian la ventilación, la perfusión y V̇/Q̇ desde el vértice hasta la base del pulmón? Explíquelo con un dibujo. ¿Cómo trataría la hipoxemia debida a un desajuste V̇/Q̇?»</b></p><p class="small muted" style="margin-top:6px">Pregunta escrita para este atlas, similar a la apertura de un SOE 1. Tiempo de preparación: 10 minutos.</p></div>
  <h3 style="margin:18px 0 10px">Esquema de respuesta</h3>
  <ol class="iskelet">
    <li><b>Definición y cifras.</b> Cociente entre la ventilación alveolar y la perfusión. En condiciones ideales de ajuste, el cociente es 1; en todo el pulmón V̇A ≈ 4 L/min, Q̇ ≈ 5 L/min (gasto cardíaco), media 0,8. Se utiliza V̇A, no V̇E (≈ 5 L/min); aproximadamente una quinta parte de la V̇E es espacio muerto. [[K1 s. 68]]</li>
    <li><b>Perfusión.</b> En bipedestación aumenta linealmente de arriba abajo. Causa: 30 cm de columna de sangre ≈ 30 cmH₂O ≈ 22 mmHg, con una PAPm de solo 15 mmHg en una circulación de baja presión. El ejercicio (aumentan el GC y la PAPm) iguala la distribución; en decúbito supino recibe más sangre la parte posterior del pulmón y en decúbito lateral el pulmón inferior. [[K1 s. 68]]</li>
    <li><b>Ventilación.</b> El peso del parénquima hace la presión intrapleural más negativa en el vértice (a la CRF ≈ −10 cmH₂O, y −3 cmH₂O en la base). Los alvéolos apicales están casi totalmente insuflados; los basales, menos insuflados y más distensibles; la caída de 3 cmH₂O en la inspiración produce un mayor aumento de volumen en la base. [[K1 s. 68, 86–87]]</li>
    <li><b>Cociente.</b> La pendiente de la perfusión es más pronunciada, por lo que V̇/Q̇ aumenta hacia arriba. Base ≈ 0,6: PAO₂ baja, parte de la sangre sale sin oxigenarse por completo (cortocircuito funcional). Vértice &gt; 3: la sangre se oxigena por completo pero pasa poca; PAO₂ alta, PACO₂ baja. [[K1 s. 69, 64]]</li>
    <li><b>Causas.</b> Extremos del espectro: cortocircuito (V̇/Q̇ = 0) y espacio muerto alveolar (∞). V̇/Q̇ bajo (problemas de ventilación; la causa más frecuente de hipoxemia): obstrucción de la vía aérea superior, cuerpo extraño, neumonía, neumotórax, atelectasia, SDRA, enfisema, ventilación unipulmonar, envejecimiento, aumento de la capacidad de cierre en la obesidad. V̇/Q̇ alto (problemas de perfusión): TEP, disminución del volumen sistólico del ventrículo derecho. [[K1 s. 69, 65]]</li>
    <li><b>Tratamiento.</b> O₂: aumenta la PAO₂ y el gradiente alvéolo-capilar en el alvéolo mal ventilado. Revierta la causa: antibióticos en la neumonía, PEEP en la atelectasia. A medida que V̇/Q̇ se acerca a cero y en el cortocircuito la respuesta al O₂ es débil. [[K1 s. 69–70, 65]]</li>
    <li><b>Termine con la relación clínica y los factores no gravitacionales.</b> TEP: el V̇/Q̇ alto distal no basta por sí solo para causar hipoxemia; la hipoxemia procede de las zonas de V̇/Q̇ bajo creadas por los mediadores, y la PaCO₂ baja se debe al aumento de la V̇E por estimulación de los receptores J. También contribuyen al emparejamiento la ramificación conjunta y la VPH. [[K1 s. 70]]</li>
  </ol>
  <div class="cols" style="margin-top:16px">
    <div class="note"><b>Dibuje.</b> La guía recomienda empezar la respuesta con un diagrama [[S6 s. 11]]. Aquí el dibujo más eficaz es el gráfico de la ventilación y la perfusión regionales: en el eje horizontal, la altura del pulmón (base a la izquierda, vértice a la derecha); en el eje vertical izquierdo, el flujo. La recta de perfusión desciende de la base al vértice de forma pronunciada y la de ventilación con menos pendiente; la curva de V̇/Q̇ del eje vertical derecho asciende acelerándose hacia el vértice. Marque el nivel en que se cruzan las dos rectas como V̇/Q̇ = 1 y los extremos como 0,6 y &gt; 3.</div>
    <div class="note plain"><b>Posibles preguntas adicionales.</b> ¿Cómo cambia la distribución en decúbito supino y lateral? Si la PAO₂ del vértice es alta, ¿por qué su contribución a la sangre arterial es pequeña? ¿Cuál es la diferencia entre el V̇/Q̇ bajo y el cortocircuito, y por qué responden de forma distinta al O₂? ¿Qué situaciones producen V̇/Q̇ alto? ¿Por qué un paciente con TEP es hipoxémico e hipocápnico? ¿Cómo contribuye la VPH al emparejamiento V̇/Q̇? ¿Qué hallazgos no explica el modelo gravitacional? Todas las respuestas están más arriba. [[K1 s. 68–70]]</div>
  </div>
</section>

<section class="wrap blk ders-sec" id="d15-ozet">
  <h2>Resumen</h2>
  <ul class="ozet">
    <li>En bipedestación, la perfusión pulmonar aumenta linealmente de arriba abajo: 30 cm de columna de sangre ≈ 30 cmH₂O ≈ 22 mmHg, con una PAPm de solo 15 mmHg. El ejercicio (aumentan el GC y la PAPm) iguala la distribución; en decúbito supino recibe más sangre la parte posterior del pulmón y en decúbito lateral el pulmón inferior. [[K1 s. 68]]</li>
    <li>La ventilación también aumenta hacia la base: el peso del parénquima hace la presión intrapleural más negativa en el vértice (a la CRF ≈ −10 y −3 cmH₂O); los alvéolos basales, menos distendidos, son más distensibles y se expanden más en la inspiración. [[K1 s. 68, 86–87]]</li>
    <li>V̇/Q̇ medio = V̇A 4 L/min / Q̇ 5 L/min = 0,8 (V̇A, no V̇E). Como la pendiente de la perfusión es más pronunciada, el cociente aumenta hacia arriba: base ≈ 0,6 (PAO₂ baja), vértice &gt; 3 (PAO₂ alta, PACO₂ baja, poca sangre, poco intercambio gaseoso). [[K1 s. 68–69]]</li>
    <li>El V̇/Q̇ bajo (problemas de ventilación: obstrucción de la vía aérea, neumonía, atelectasia, SDRA, ventilación unipulmonar, envejecimiento, obesidad …) es la causa más frecuente de hipoxemia. El V̇/Q̇ alto corresponde a problemas de perfusión: TEP y disminución del volumen sistólico del ventrículo derecho. [[K1 s. 69]]</li>
    <li>Tratamiento: O₂ (en el alvéolo mal ventilado aumentan la PAO₂ y el gradiente) y corregir la causa (antibióticos en la neumonía, PEEP en la atelectasia). El cortocircuito y el V̇/Q̇ cercano a cero responden mal al O₂. [[K1 s. 69–70, 65]]</li>
    <li>TEP: distalmente V̇/Q̇ es alto, la PAO₂ sube y la PACO₂ baja, y esto no basta por sí solo para causar hipoxemia. La hipoxemia procede de las zonas de V̇/Q̇ bajo creadas por la broncoconstricción, el edema y la atelectasia; la PaCO₂ baja se debe al aumento de la V̇E por estimulación de los receptores J. [[K1 s. 70]]</li>
    <li>La gravedad no es el único factor: regiones situadas a la misma altura pueden mostrar V̇/Q̇ distintos, y ni siquiera en gravedad cero la distribución es homogénea. La ramificación de las vías aéreas y los vasos en los mismos puntos y la VPH favorecen el emparejamiento. [[K1 s. 70]]</li>
  </ul>
  <div data-viz="tamam" data-bolum="15"></div>
  <nav class="ders-gec" aria-label="Entre capítulos">
    <a href="#/dersler/fizyoloji/14">← Capítulo 14 · Hipoxia y cortocircuitos</a>
    <a href="#/dersler/fizyoloji/16">Siguiente: Capítulo 16 · Zonas de ventilación–perfusión en el pulmón →</a>
  </nav>
</section>`,
};
