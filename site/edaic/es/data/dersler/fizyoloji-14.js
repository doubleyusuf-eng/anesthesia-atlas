/* Fizyoloji Bölüm 14 · Hipoksi ve şantlar (K1 İngilizce baskı s. 63–67). Ders sayfası ve soruları.
   Metinler, sorular ve bileşen açıklamaları bu atlas için yazılmıştır; kitaptan metin, tablo ya da şekil kopyalanmaz.
   Her olgusal bilgi K1 sayfa işaretiyle İngilizce özgün sayfaya bağlıdır. Bileşen tarifleri: docs/tasarim/fiz14.md. */
VERI.sorular = VERI.sorular || {};
VERI.sorular['fiz14-1'] = {
  no: 1, kok: 'Sobre hipoxia e hipoxemia:', kagit: 'Paper A · fisiología, Capítulo 14', kaynak: '[[K1 s. 63]]',
  onermeler: [
    { t: 'En la hipoxia anémica la PaO₂ está baja.', d: false, n: 'Falso. En la hipoxia anémica la PaO₂ es normal; lo que está alterado es la capacidad de la sangre para transportar O₂. El tipo en el que la PaO₂ está baja es la hipoxia hipoxémica. [[K1 s. 63]]' },
    { t: 'La intoxicación por monóxido de carbono es un ejemplo de hipoxia anémica.', d: true, n: 'Verdadero. El libro cita como ejemplos de hipoxia anémica la anemia grave y la intoxicación por monóxido de carbono: PaO₂ normal, capacidad de transporte de O₂ reducida. [[K1 s. 63]]' },
    { t: 'La intoxicación por cianuro es un ejemplo de hipoxia circulatoria (por estasis).', d: false, n: 'Falso. La intoxicación por cianuro, junto con la sepsis grave, es un ejemplo de hipoxia citotóxica: la PaO₂, la capacidad de transporte y el aporte de O₂ son normales, pero la mitocondria no puede utilizar el O₂. Los ejemplos de hipoxia circulatoria son el shock cardiogénico y la isquemia aguda de una extremidad tras una embolia arterial. [[K1 s. 63]]' },
    { t: 'La hipoventilación causa hipoxemia al reducir la PO₂ alveolar.', d: true, n: 'Verdadero. En la hipoventilación la PaCO₂ aumenta; según la ecuación del gas alveolar, la PAO₂ disminuye, el gradiente de O₂ a través de la barrera alvéolo-capilar se reduce y la PaO₂ baja. [[K1 s. 63]]' },
    { t: 'En el pulmón normal, la PO₂ alveolar y la PO₂ capilar pulmonar se equilibran antes de que el eritrocito haya recorrido un tercio del capilar.', d: true, n: 'Verdadero. Por eso la limitación de la difusión rara vez causa hipoxemia; una barrera engrosada, una presión inspirada de O₂ baja o el ejercicio cuando estas situaciones son leves pueden agotar ese margen. [[K1 s. 63–64]]' },
  ],
};
VERI.sorular['fiz14-2'] = {
  no: 2, kok: 'Sobre los cortocircuitos:', kagit: 'Paper A · fisiología, Capítulo 14', kaynak: '[[K1 s. 64]]',
  onermeler: [
    { t: 'Aproximadamente la mitad del cortocircuito fisiológico normal es anatómica y la otra mitad, funcional.', d: true, n: 'Verdadero. La fracción normal de cortocircuito fisiológico es del 2–5%; aproximadamente la mitad es anatómica (circulación bronquial, venas de Tebesio) y la otra mitad, funcional (alvéolos basales mal ventilados). [[K1 s. 64]]' },
    { t: 'La sangre venosa coronaria que drena en la aurícula derecha a través de las venas de Tebesio contribuye al cortocircuito anatómico.', d: false, n: 'Falso. Las venas de Tebesio drenan en las cuatro cavidades cardíacas, pero solo la sangre que drena en la aurícula izquierda y el ventrículo izquierdo forma parte del cortocircuito anatómico; la sangre que drena en las cavidades derechas es retorno venoso normal. [[K1 s. 64]]' },
    { t: 'En una comunicación interventricular, la sangre normalmente fluye de derecha a izquierda.', d: false, n: 'Falso. Como la presión del ventrículo izquierdo es normalmente mayor que la del derecho, el flujo va de izquierda a derecha. Si aumenta la presión del ventrículo derecho (síndrome de Eisenmenger, obstrucción del tracto de salida del ventrículo derecho en la tetralogía de Fallot), el flujo puede invertirse y pasar de derecha a izquierda y producir un cortocircuito patológico. [[K1 s. 64]]' },
    { t: 'En una malformación arteriovenosa pulmonar, la sangre fluye de derecha a izquierda.', d: true, n: 'Verdadero. Como la presión de la arteria pulmonar es mayor que la de la vena pulmonar, la sangre elude los capilares y pasa de derecha a izquierda: cortocircuito patológico. Las numerosas MAV de la cirrosis hepática provocan el síndrome hepatopulmonar. [[K1 s. 64]]' },
    { t: 'La causa más frecuente de cortocircuitos patológicos son los cortocircuitos intracardíacos.', d: false, n: 'Falso. Con diferencia, la causa más frecuente de cortocircuitos patológicos son los cortocircuitos intrapulmonares: alvéolos llenos de líquido en el edema pulmonar o la neumonía, obstrucción de la vía aérea proximal en la obstrucción bronquial o la ventilación unipulmonar. [[K1 s. 64]]' },
  ],
};
VERI.sorular['fiz14-3'] = {
  no: 3, kok: 'Sobre el cortocircuito y el desequilibrio ventilación–perfusión:', kagit: 'Paper A · fisiología, Capítulo 14', kaynak: '[[K1 s. 65–67]]',
  onermeler: [
    { t: 'En la hipoxemia por cortocircuito, administrar O₂ adicional no aumenta en absoluto la PaO₂.', d: false, n: 'Falso. La respuesta es débil, pero no nula: aunque la sangre del cortocircuito nunca pasa por alvéolos aireados, la pequeña cantidad de O₂ adicional disuelto en la sangre que atraviesa los alvéolos ventilados eleva algo la PaO₂. [[K1 s. 65]]' },
    { t: 'En las zonas con cociente V̇/Q̇ mayor que 1 aumenta el espacio muerto alveolar.', d: true, n: 'Verdadero. Parte de la ventilación que excede a la perfusión se desaprovecha; esto aumenta el espacio muerto alveolar y el trabajo respiratorio. La PaO₂ de la sangre que sale de estas zonas es normal. [[K1 s. 65]]' },
    { t: 'En presencia de cortocircuito, la PaCO₂ suele mantenerse en el intervalo normal porque aumenta la ventilación alveolar.', d: true, n: 'Verdadero. La sangre del cortocircuito no puede liberar su CO₂, pero el centro respiratorio responde a cualquier aumento de la PaCO₂ incrementando la V̇A. [[K1 s. 65]]' },
    { t: 'En la ecuación del cortocircuito, el contenido de O₂ de la sangre al final del capilar se mide en una muestra obtenida mediante un catéter de arteria pulmonar.', d: false, n: 'Falso. El contenido de O₂ de la sangre al final del capilar no se puede medir directamente; se estima asumiendo una saturación del 100% y una PO₂ igual a la PAO₂ (PAO₂ calculada con la ecuación del gas alveolar a partir de la PaCO₂). Para determinar el CvO₂ en sangre venosa verdaderamente mixta, la muestra se obtiene mediante un catéter de arteria pulmonar. [[K1 s. 66]]' },
    { t: 'A medida que aumenta la fracción de cortocircuito, disminuye el efecto del aumento de la FiO₂ sobre la PaO₂.', d: true, n: 'Verdadero. La sangre que elude los alvéolos ventilados no se encuentra con el O₂ adicional administrado; al crecer el cortocircuito aumenta la proporción de esa sangre y una FiO₂ alta afecta cada vez menos a la PaO₂. [[K1 s. 67]]' },
  ],
};

const D14_NAV = [
  ['d14-hipoksi', 'Hipoxia e hipoxemia'], ['d14-nedenler', 'Causas de hipoxemia'], ['d14-sant', 'Cortocircuitos'],
  ['d14-vq', '¿Cortocircuito o desequilibrio?'], ['d14-co2', 'PaCO₂ en el cortocircuito'], ['d14-denklem', 'Ecuación del cortocircuito'],
  ['d14-fio2', 'Cortocircuito y FiO₂'], ['d14-p1', 'Part I'], ['d14-p2', 'Part II'], ['d14-ozet', 'Resumen'],
];

SAYFALAR['dersler/fizyoloji/14'] = {
  grup: 'dersler', eyebrow: 'Fisiología · Parte 2 · Fisiología respiratoria · Capítulo 14', baslik: 'Hipoxia y cortocircuitos',
  lede: 'La diferencia entre hipoxia e hipoxemia, los cuatro tipos de hipoxia y las cuatro causas de hipoxemia; después los cortocircuitos: sus tipos fisiológicos y patológicos, su diferencia con el desequilibrio V̇/Q̇, la ecuación del cortocircuito y por qué el oxígeno adicional pierde eficacia a medida que el cortocircuito crece. [[K1 s. 63–67]]',
  html: `
<nav class="wrap ders-nav" aria-label="En este capítulo">${D14_NAV.map(([id, ad], i) => `<button type="button" data-scroll="${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="d14-hipoksi">
  <h2>Hipoxia e hipoxemia no son lo mismo</h2>
  <p class="intro">La <b>hipoxia</b> es la incapacidad de los tejidos para realizar metabolismo aerobio; la <b>hipoxemia</b> es únicamente una presión arterial de O₂ (PaO₂) baja y es una de las causas de hipoxia. [[K1 s. 63]]</p>
  <div class="viz">
    <div class="viz-head"><h3>Cadena del oxígeno: ¿qué eslabón se ha roto?</h3></div>
    <div data-viz="f14_zincir"></div>
    <p class="viz-cap" aria-live="polite">Para que la célula pueda utilizar el O₂ deben estar intactos cuatro eslabones: la sangre que sale del pulmón está suficientemente oxigenada (PaO₂), la concentración de Hb es adecuada (capacidad de transporte), el gasto cardíaco y el flujo arterial llevan el O₂ al tejido y la mitocondria lo utiliza de forma eficaz. Seleccione un tipo o, en el modo «Predicción», averigüe qué eslabón rompe cada ejemplo. [[K1 s. 63]]</p>
    <p class="viz-foot">Esquemático; el flujo de partículas es cualitativo y la curva interior solo muestra el umbral de 8 kPa. Condiciones, tipos y ejemplos según [[K1 s. 63]]; el color rojo brillante de la sangre venosa en la intoxicación por cianuro, del Capítulo 8 [[K1 s. 36]].</p>
  </div>
  <div class="blk-body">
    <p>La hipoxia surge cuando el O₂ no puede llegar al tejido o no puede utilizarse; el tipo se denomina según el eslabón roto. En el tipo hipoxémico, cuando la PaO₂ cae por debajo de 8 kPa se entra en el tramo empinado de la curva de disociación y la saturación de Hb baja con rapidez (Capítulo 8, Figura 8.2). [[K1 s. 63]]</p>
  </div>
  <div class="tbl-wrap" style="margin-bottom:14px">
    <table class="tbl">
      <thead><tr><th>Tipo</th><th>Alterado · se mantiene normal</th><th>Ejemplos</th></tr></thead>
      <tbody>
        <tr><th>Hipoxémica</th><td>PaO₂ baja</td><td>Cuatro causas, más abajo [[K1 s. 63]]</td></tr>
        <tr><th>Anémica</th><td>Capacidad de transporte de O₂ · PaO₂ normal</td><td>Anemia grave, intoxicación por monóxido de carbono (Capítulo 8) [[K1 s. 63]]</td></tr>
        <tr><th>Circulatoria</th><td>Circulación insuficiente, aporte de O₂ al tejido reducido · PaO₂ y [Hb] normales</td><td>Shock cardiogénico, isquemia aguda de una extremidad tras una embolia arterial [[K1 s. 63]]</td></tr>
        <tr><th>Citotóxica</th><td>La mitocondria no puede utilizar el O₂ · PaO₂, capacidad de transporte y aporte de O₂ normales</td><td>Sepsis grave, intoxicación por cianuro [[K1 s. 63]]</td></tr>
      </tbody>
    </table>
  </div>
  <div class="note plain"><b>Nota del Atlas.</b> El libro indica que el descenso de la saturación cuando la PaO₂ baja de 8 kPa reduce la capacidad de transporte de O₂; en términos precisos, lo que disminuye es el <b>contenido</b> de O₂ de la sangre. La capacidad de transporte (1,34 × Hb capaz de unir O₂) solo disminuye en el tipo anémico; eso es lo que distingue el tipo hipoxémico del anémico.</div>
</section>

<section class="wrap blk ders-sec" id="d14-nedenler">
  <h2>Las cuatro causas de hipoxemia</h2>
  <p class="intro">Cuatro causas reducen la PaO₂: hipoventilación, limitación de la difusión, cortocircuito (shunt) y desequilibrio V̇/Q̇; las dos primeras se tratan en sus propios capítulos y las dos últimas son el tema de este. [[K1 s. 63]]</p>
  <div class="viz">
    <div class="viz-head"><h3>Cuatro causas, cuatro unidades pulmonares</h3></div>
    <div data-viz="f14_nedenler"></div>
    <p class="viz-cap" aria-live="polite">Cada panel muestra un alvéolo y el capilar que pasa por debajo; el color de la sangre que sale del capilar indica cuánto se ha oxigenado. La curva del panel de difusión muestra que la PO₂ capilar normalmente alcanza la PAO₂ en el primer tercio del capilar. [[K1 s. 63–65]]</p>
    <p class="viz-foot">Esquemático; los grosores y las intensidades de color son solo para una comparación cualitativa. Las causas y condiciones proceden del libro [[K1 s. 63–65]].</p>
  </div>
  <div class="blk-body">
    <p><b>Hipoventilación</b> (Capítulo 18): la V̇A y la PaCO₂ son inversamente proporcionales (Capítulo 11), por lo que la PaCO₂ aumenta. Según la ecuación del gas alveolar (EGA), la PAO₂ disminuye, el gradiente de O₂ a través de la barrera se reduce y la PaO₂ baja. [[K1 s. 63]]</p>
    <p>La <b>limitación de la difusión</b> (Capítulo 10) es una causa rara, porque el equilibrio se alcanza antes de que el eritrocito haya recorrido un tercio del capilar. La hipoxemia solo aparece cuando la barrera se engrosa (fibrosis pulmonar, edema pulmonar grave), cuando baja la presión inspirada de O₂ (gran altitud; la altitud también puede causar edema pulmonar, Capítulo 87) o durante el ejercicio cuando estas situaciones son leves. [[K1 s. 63–64]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d14-sant">
  <h2>Cortocircuito: fisiológico y patológico</h2>
  <p class="intro">El <b>cortocircuito</b> es el paso de sangre del lado derecho al izquierdo del corazón sin participar en el intercambio gaseoso: la sangre venosa desoxigenada se mezcla con la arterial y reduce la PaO₂. [[K1 s. 64]]</p>
  <div class="viz">
    <div class="viz-head"><h3>Mapa de cortocircuitos: ¿dónde elude la sangre el intercambio gaseoso?</h3></div>
    <div data-viz="f14_harita"></div>
    <p class="viz-cap" aria-live="polite">Pulse una localización del cortocircuito. Los números 1–3 son cortocircuitos fisiológicos presentes en toda persona sana; los números 4–7 son cortocircuitos patológicos y se clasifican según su localización. En la CIV y el CAP, cambie la presión para invertir el sentido del flujo. [[K1 s. 64]]</p>
    <p class="viz-foot">Esquemático; el tamaño de las cavidades y los vasos y las cantidades de flujo no están a escala. Las localizaciones, los sentidos de flujo y los ejemplos proceden del libro [[K1 s. 64]].</p>
  </div>
  <div class="blk-body">
    <p>El <b>cortocircuito fisiológico</b> normalmente es el 2–5% del gasto cardíaco; aproximadamente la mitad es anatómica y la otra mitad, funcional. El cortocircuito anatómico tiene dos fuentes: la mayor parte de la sangre venosa de las vías aéreas grandes drena desde la circulación bronquial directamente en las venas pulmonares; una pequeña parte de la sangre venosa coronaria drena en las cuatro cavidades cardíacas a través de las venas de Tebesio y solo la parte que drena en la aurícula izquierda y el ventrículo izquierdo (VI) es cortocircuito. El cortocircuito funcional es la sangre que atraviesa los alvéolos mal ventilados de la base pulmonar y no se oxigena por completo (desequilibrio V̇/Q̇ local, Capítulo 15). [[K1 s. 64]]</p>
    <p>El cortocircuito fisiológico es el equivalente, en el lado sanguíneo, del espacio muerto fisiológico: el cortocircuito anatómico corresponde al espacio muerto anatómico y el funcional, al espacio muerto alveolar. El <b>cortocircuito patológico</b> se clasifica según su localización; en las comunicaciones intracardíacas y entre grandes vasos, el sentido lo determina la diferencia de presión entre ambos lados. [[K1 s. 64]]</p>
  </div>
  <div class="tbl-wrap" style="margin-bottom:14px">
    <table class="tbl">
      <thead><tr><th>Localización</th><th>Ejemplo</th><th>Sentido del flujo</th></tr></thead>
      <tbody>
        <tr><th>Intracardíaco</th><td>Comunicación interventricular (CIV)</td><td>Normalmente de izquierda a derecha (la presión del VI es mayor que la del ventrículo derecho). Si aumenta la presión del ventrículo derecho (síndrome de Eisenmenger; obstrucción del tracto de salida del ventrículo derecho en la tetralogía de Fallot), de derecha a izquierda: cortocircuito patológico [[K1 s. 64]]</td></tr>
        <tr><th>Grandes vasos</th><td>Malformación arteriovenosa (MAV) pulmonar: arteria pulmonar → vena pulmonar</td><td>Siempre de derecha a izquierda (la presión de la arteria pulmonar es mayor que la de la vena pulmonar). Congénita o adquirida; las numerosas MAV de la cirrosis provocan el síndrome hepatopulmonar [[K1 s. 64]]</td></tr>
        <tr><th>Grandes vasos</th><td>Conducto arterioso persistente (CAP): arteria pulmonar ↔ aorta</td><td>Generalmente de izquierda a derecha (la presión aórtica es mayor). En la hipertensión arterial pulmonar, p. ej. en el recién nacido por vasoconstricción pulmonar hipóxica, el flujo puede invertirse y pasar de derecha a izquierda [[K1 s. 64]]</td></tr>
        <tr><th>Grandes vasos · iatrogénico</th><td>Cortocircuito de Blalock–Taussig (paliación de la tetralogía de Fallot)</td><td>Como en la CIV, depende de la diferencia de presión [[K1 s. 64]]</td></tr>
        <tr><th>Intrapulmonar · con diferencia el más frecuente</th><td>Alvéolo perfundido que no puede participar en el intercambio gaseoso</td><td>Alvéolo lleno de líquido (edema pulmonar, neumonía) o vía aérea proximal obstruida (obstrucción bronquial, ventilación unipulmonar) [[K1 s. 64]]</td></tr>
      </tbody>
    </table>
  </div>
  <div class="note plain"><b>Nota del Atlas.</b> La sangre venosa de los bronquios grandes próximos al hilio en realidad vuelve al sistema ácigos, es decir, al corazón derecho; lo que forma parte del cortocircuito es la sangre de las vías aéreas intrapulmonares que drena en las venas pulmonares. La lesión básica del síndrome hepatopulmonar es la dilatación vascular intrapulmonar difusa más que las MAV aisladas; en el cortocircuito de Blalock–Taussig, la sangre fluye de la arteria subclavia a la arteria pulmonar, de izquierda a derecha.</div>
</section>

<section class="wrap blk ders-sec" id="d14-vq">
  <h2>¿Cortocircuito o desequilibrio ventilación–perfusión?</h2>
  <p class="intro">Lo que distingue el cortocircuito del desequilibrio ventilación–perfusión (V̇/Q̇) es la respuesta al oxígeno adicional. [[K1 s. 65]]</p>
  <div class="viz">
    <div class="viz-head"><h3>Prueba del oxígeno: ¿mejora la oxigenación de la sangre que sale de la unidad?</h3></div>
    <div data-viz="f14_vq"></div>
    <p class="viz-cap" aria-live="polite">Seleccione una unidad pulmonar y después aumente la FiO₂. En la unidad con V̇/Q̇ &lt; 1, el O₂ alveolar aumenta y la sangre que sale se oxigena mejor; en el cortocircuito (V̇/Q̇ = 0), como no entra gas en el alvéolo, la sangre que sale no cambia. [[K1 s. 65]]</p>
    <p class="viz-foot">Esquemático: una sola unidad pulmonar; las intensidades de color y los grosores de las flechas son solo para una comparación cualitativa. Los patrones de respuesta proceden del libro [[K1 s. 65]].</p>
  </div>
  <div class="blk-body">
    <p>Idealmente, la ventilación de una zona (V̇, L/min) es aproximadamente igual a su perfusión (Q̇, L/min) y V̇/Q̇ = 1. En una zona con <b>V̇/Q̇ &gt; 1</b> se produce intercambio gaseoso y la PaO₂ es normal; pero parte de la ventilación excesiva se desaprovecha: aumentan el espacio muerto alveolar y el trabajo respiratorio. En una zona con <b>V̇/Q̇ &lt; 1</b>, parte de la sangre atraviesa alvéolos no ventilados; la sangre venosa se mezcla con la sangre arterial (<b>mezcla venosa</b>, venous admixture), la PaO₂ disminuye y la sangre arterial se desatura. [[K1 s. 65]]</p>
  </div>
  <div class="tbl-wrap" style="margin-bottom:14px">
    <table class="tbl">
      <thead><tr><th>Causa</th><th>Respuesta al O₂</th><th>¿Por qué?</th></tr></thead>
      <tbody>
        <tr><th>Cortocircuito patológico</th><td>Débil</td><td>Por definición, la sangre del cortocircuito elude los alvéolos aireados. El pequeño aumento de la PaO₂ procede de la escasa cantidad de O₂ adicional disuelto en la sangre. [[K1 s. 65]]</td></tr>
        <tr><th>Desequilibrio leve</th><td>Presente</td><td>Al aumentar la FiO₂, según la EGA, sube la PAO₂; hay más O₂ para difundir en el alvéolo mal ventilado y la PaO₂ aumenta. [[K1 s. 65]]</td></tr>
        <tr><th>Desequilibrio grave <span class="num">(V̇/Q̇ → 0)</span></th><td>Débil</td><td>Se comporta como un cortocircuito de derecha a izquierda. La diferencia es en gran medida académica: en la clínica, ninguno de los dos responde a la oxigenoterapia. [[K1 s. 65]]</td></tr>
      </tbody>
    </table>
  </div>
</section>

<section class="wrap blk ders-sec" id="d14-co2">
  <h2>¿Por qué no aumenta la PaCO₂ en el cortocircuito?</h2>
  <p class="intro">El cortocircuito reduce la PaO₂, pero la PaCO₂ suele mantenerse normal; el precio es una ventilación alveolar (V̇A) aumentada. [[K1 s. 65]]</p>
  <div class="viz">
    <div class="viz-head"><h3>El centro respiratorio compensa el CO₂ del cortocircuito</h3></div>
    <div data-viz="f14_co2"></div>
    <p class="viz-cap" aria-live="polite">(1) La sangre del cortocircuito se mezcla con la arterial sin liberar su CO₂ y (2) la PaCO₂ tiende a aumentar. (3) El centro respiratorio incrementa la V̇A; (4) los alvéolos ventilados eliminan más CO₂ y la PaCO₂ se mantiene normal. [[K1 s. 65]]</p>
    <p class="viz-foot">Esquemático; los flujos y las cantidades de ventilación no están a escala. El mecanismo procede del libro [[K1 s. 65]].</p>
  </div>
  <div class="blk-body">
    <p>La PaCO₂ depende de dos tasas: la producción de CO₂, determinada por la tasa metabólica, y la eliminación de CO₂, que depende de la V̇A. En el cortocircuito, el CO₂ no puede difundir desde la sangre desviada, pero el centro respiratorio responde a cualquier aumento de la PaCO₂ incrementando la V̇A (Capítulo 22). [[K1 s. 65]]</p>
  </div>
  <div class="note plain"><b>Nota del Atlas.</b> La misma compensación no funciona para el O₂: como la curva de disociación del CO₂ es casi lineal en el intervalo fisiológico, el exceso de ventilación reduce la PCO₂ de la sangre que sale de los alvéolos ventilados y compensa el exceso de CO₂ procedente del cortocircuito. La parte superior de la curva de la oxihemoglobina, en cambio, es plana; la sangre que sale de los alvéolos ventilados ya está casi totalmente saturada y el exceso de ventilación le añade muy poco O₂.</div>
</section>

<section class="wrap blk ders-sec" id="d14-denklem">
  <h2>Ecuación del cortocircuito</h2>
  <p class="intro">La ecuación del cortocircuito calcula la proporción del gasto cardíaco que pasa del sistema venoso al arterial sin intercambio (<b>fracción de cortocircuito</b>) a partir del contenido de O₂ de tres tipos de sangre. [[K1 s. 65]]</p>
  <div class="card" style="margin-bottom:14px;text-align:center"><span class="tag gold">Ecuación fundamental</span><p style="margin-top:10px;font-size:21px"><b>Q̇S / Q̇T = (CcO₂ − CaO₂) / (CcO₂ − CvO₂)</b></p><p class="small muted" style="margin-top:6px">Q̇S es el flujo que pasa por el cortocircuito y Q̇T el flujo total, es decir, el gasto cardíaco (L/min); CcO₂, CaO₂ y CvO₂ representan los contenidos de O₂ de la sangre al final del capilar, de la sangre arterial y de la sangre venosa mixta, respectivamente (mL de O₂/100 mL de sangre). [[K1 s. 65]]</p></div>
  <div class="viz">
    <div class="viz-head"><h3>Ecuación del cortocircuito: dedúzcala y calcule la fracción de cortocircuito</h3></div>
    <div data-viz="f14_denklem"></div>
    <p class="viz-cap" aria-live="polite">En el modo Deducción, construya la ecuación paso a paso sobre el esquema de dos canales: primero los flujos, después el O₂ que transporta cada canal y por último el balance de masas. En el modo Cálculo, empiece con el ejemplo del libro y modifique los valores. [[K1 s. 65–67]]</p>
    <p class="viz-foot">Las ecuaciones, las suposiciones y los valores de ejemplo proceden del libro [[K1 s. 65–66]]. La PAO₂ se calcula con la ecuación del gas alveolar con PB 101 kPa, presión de vapor de agua 6,3 kPa y R 0,8 [[K1 s. 66]].</p>
  </div>
  <div class="blk-body">
    <p>La <b>deducción</b> se basa en el balance de O₂: una parte Q̇S del Q̇T pasa por alvéolos no ventilados con CvO₂, la parte Q̇T − Q̇S pasa por alvéolos ventilados con CcO₂, y el O₂ de la vena pulmonar es la suma de ambos: Q̇T × CaO₂ = (Q̇T − Q̇S) × CcO₂ + Q̇S × CvO₂. Al desarrollar el producto y agrupar a un lado los términos con Q̇S se obtiene Q̇S (CcO₂ − CvO₂) = Q̇T (CcO₂ − CaO₂); después se dividen ambos lados entre Q̇T (CcO₂ − CvO₂). [[K1 s. 66–67]]</p>
  </div>
  <div class="tbl-wrap" style="margin-bottom:14px">
    <table class="tbl">
      <thead><tr><th>Contenido</th><th>Cálculo</th><th>¿De dónde?</th></tr></thead>
      <tbody>
        <tr><th>CaO₂</th><td>[Hb] × 1,34 × SaO₂ + PaO₂ × 0,023</td><td>Gasometría arterial periférica (ecuación del contenido de O₂, Capítulo 8) [[K1 s. 65]]</td></tr>
        <tr><th>CvO₂</th><td>[Hb] × 1,34 × SvO₂ + PvO₂ × 0,023</td><td>Catéter venoso central para la muestra venosa. Para obtener sangre venosa verdaderamente mixta se requiere un catéter de arteria pulmonar. SvO₂ y PvO₂ son la saturación venosa y la presión de O₂ venosa [[K1 s. 65–66]]</td></tr>
        <tr><th>CcO₂</th><td>[Hb] × 1,34 × 100% + PAO₂ × 0,023</td><td>No se puede medir: como la sangre acaba de salir del alvéolo, se asume una saturación del 100% y PO₂ = PAO₂; la PAO₂ se calcula con la EGA a partir de la PaCO₂ (Capítulo 18) [[K1 s. 66]]</td></tr>
      </tbody>
    </table>
  </div>
  <p style="max-width:80ch;margin-bottom:10px">Así, la fracción de cortocircuito se calcula a partir de la gasometría arterial y venosa central y de la concentración de Hb. <b>Ejemplo del libro:</b> [Hb] 15 g/dL; PaO₂ 13,0 kPa, SaO₂ 99%; PvO₂ 5,3 kPa, saturación venosa 75%; PaCO₂ 5,3 kPa; PB 101 kPa, presión de vapor saturado del agua 6,3 kPa, cociente respiratorio R 0,8; aire ambiente (FiO₂ 0,21). [[K1 s. 66]]</p>
  <div class="tbl-wrap" style="margin-bottom:14px">
    <table class="tbl">
      <thead><tr><th>Paso</th><th>Cálculo y resultado</th></tr></thead>
      <tbody>
        <tr><th>CaO₂</th><td>15 × 1,34 × 0,99 + 13,0 × 0,023 = <b>20,2 mL/100 mL</b></td></tr>
        <tr><th>CvO₂</th><td>15 × 1,34 × 0,75 + 5,3 × 0,023 = <b>15,2 mL/100 mL</b></td></tr>
        <tr><th>PAO₂ (EGA)</th><td>0,21 × (101 − 6,3) − 5,3 / 0,8 = <b>13,3 kPa</b></td></tr>
        <tr><th>CcO₂</th><td>15 × 1,34 × 1,00 + 13,3 × 0,023 = <b>20,4 mL/100 mL</b></td></tr>
        <tr><th>Fracción de cortocircuito</th><td>(20,4 − 20,2) / (20,4 − 15,2) × 100 = <b>≈ 4%</b>: bastante típico de un pulmón sano [[K1 s. 66]]</td></tr>
      </tbody>
    </table>
  </div>
</section>

<section class="wrap blk ders-sec" id="d14-fio2">
  <h2>A medida que el cortocircuito crece, el oxígeno pierde eficacia</h2>
  <p class="intro">Cuanto mayor es la fracción de cortocircuito, menor es la capacidad de un aumento de la FiO₂ para elevar la PaO₂. [[K1 s. 67]]</p>
  <div class="viz">
    <div class="viz-head"><h3>Líneas de igual fracción de cortocircuito: ¿cuánto eleva la PaO₂ un aumento de la FiO₂?</h3></div>
    <div data-viz="f14_izosant"></div>
    <p class="viz-cap" aria-live="polite">Modifique la fracción de cortocircuito y la FiO₂. Sin cortocircuito, la PaO₂ sube junto con la PAO₂; al crecer el cortocircuito las líneas se aplanan y, con un cortocircuito alto, incluso el O₂ al 100% eleva muy poco la PaO₂. [[K1 s. 67]]</p>
    <p class="viz-foot">Modelo: PAO₂ = FiO₂ × (101 − 6,3) − 5,3 / 0,8; [Hb] 15 g/dL; PO₂ del extremo del capilar = PAO₂; diferencia de contenido de O₂ entre la sangre arterial y la venosa mixta constante de 5,0 mL/100 mL (20,2 − 15,2 del ejemplo del libro) [[K1 s. 66]]. La saturación se aproxima con la ecuación de Hill (n = 2,7; P50 3,5 kPa) [[K1 s. 32]]. Solo se modela el cortocircuito verdadero; los valores son esquemáticos y reproducen el patrón de la Figura 14.2 del libro [[K1 s. 67]].</p>
  </div>
  <div class="blk-body">
    <p>Al aumentar la FiO₂, según la EGA, la PAO₂ sube, el gradiente de O₂ a través de la barrera alvéolo-capilar aumenta y una difusión más rápida eleva la PaO₂. La sangre que elude los alvéolos ventilados, en cambio, nunca se encuentra con el O₂ adicional administrado; al crecer el cortocircuito aumenta la proporción de esa sangre (Figura 14.2 del libro). [[K1 s. 67]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d14-p1">
  <h2>En la Part I</h2>
  <p class="intro">Las preguntas MTF de este capítulo se centran sobre todo en definiciones, clasificaciones y sentidos de flujo: los cuatro tipos de hipoxia y sus ejemplos, las cuatro causas de hipoxemia, los componentes del cortocircuito fisiológico y su proporción del 2–5%, el sentido del flujo en la CIV, el CAP y la MAV pulmonar, la causa más frecuente de cortocircuito patológico, la respuesta al oxígeno del cortocircuito y del desequilibrio V̇/Q̇, la PaCO₂ en el cortocircuito y las variables de la ecuación del cortocircuito. Las preguntas siguientes están escritas para este atlas; la explicación de cada enunciado remite a su página del libro.</p>
  <div class="viz"><div data-viz="mtf" data-q="fiz14-1"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="fiz14-2"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="fiz14-3"></div></div>
</section>

<section class="wrap blk ders-sec" id="d14-p2">
  <h2>En la Part II (SOE 1)</h2>
  <div class="card soe-soru"><span class="tag basic">Pregunta inicial · ejemplo</span><p style="margin-top:10px;font-size:18px"><b>«¿Qué es un cortocircuito? Clasifique los cortocircuitos, deduzca la ecuación del cortocircuito y explique el efecto de administrar oxígeno sobre la PaO₂ en un paciente con cortocircuito.»</b></p><p class="small muted" style="margin-top:6px">Pregunta escrita para este atlas, similar a una apertura de SOE 1. Tiempo de preparación: 10 minutos.</p></div>
  <h3 style="margin:18px 0 10px">Esquema de respuesta</h3>
  <ol class="iskelet">
    <li><b>Empiece por una visión general.</b> Diferencia entre hipoxia (los tejidos no pueden realizar metabolismo aerobio) e hipoxemia (PaO₂ baja); cuatro tipos de hipoxia: hipoxémica, anémica, circulatoria (por estasis), citotóxica. El cortocircuito es una de las cuatro causas de hipoxemia (hipoventilación, limitación de la difusión, cortocircuito, desequilibrio V̇/Q̇). [[K1 s. 63]]</li>
    <li><b>Definición.</b> Paso de sangre del lado derecho al izquierdo del corazón sin participar en el intercambio gaseoso; la sangre desoxigenada se mezcla con la sangre arterial y reduce la PaO₂. [[K1 s. 64]]</li>
    <li><b>Cortocircuito fisiológico.</b> Anatómico (circulación bronquial; venas de Tebesio que se abren a la aurícula y al ventrículo izquierdos) y funcional (alvéolos mal ventilados de la base pulmonar); total 2–5%, aproximadamente mitad y mitad. Analogía con el espacio muerto fisiológico. [[K1 s. 64]]</li>
    <li><b>Cortocircuito patológico, según su localización.</b> Intracardíaco (CIV; de derecha a izquierda en el síndrome de Eisenmenger y la tetralogía de Fallot), grandes vasos (MAV pulmonar siempre de derecha a izquierda, síndrome hepatopulmonar en la cirrosis; CAP normalmente de izquierda a derecha, puede invertirse en la hipertensión pulmonar; Blalock–Taussig), intrapulmonar (el más frecuente: edema pulmonar, neumonía, obstrucción bronquial, ventilación unipulmonar). [[K1 s. 64]]</li>
    <li><b>Dibuje y deduzca la ecuación del cortocircuito.</b> Esquema de dos canales: Q̇T − Q̇S por los alvéolos ventilados (CcO₂), Q̇S por el cortocircuito (CvO₂). Q̇T × CaO₂ = (Q̇T − Q̇S) × CcO₂ + Q̇S × CvO₂ → Q̇S/Q̇T = (CcO₂ − CaO₂)/(CcO₂ − CvO₂). Para el CcO₂, saturación del 100% y PAO₂ (EGA); para el CvO₂, idealmente una muestra de arteria pulmonar. En el pulmón sano ≈ 4%. [[K1 s. 65–67]]</li>
    <li><b>Respuesta al oxígeno.</b> El aumento de la FiO₂ eleva la PAO₂, pero la sangre del cortocircuito no se encuentra con ese O₂; al crecer el cortocircuito disminuye el efecto de la FiO₂ (líneas de igual fracción de cortocircuito). El desequilibrio V̇/Q̇ leve, en cambio, responde al O₂; cuando V̇/Q̇ tiende a cero se comporta como un cortocircuito. [[K1 s. 65, 67]]</li>
    <li><b>Termine con la PaCO₂.</b> En el cortocircuito la PaCO₂ suele ser normal, porque el centro respiratorio aumenta la V̇A. [[K1 s. 65]]</li>
  </ol>
  <div class="cols" style="margin-top:16px">
    <div class="note"><b>Dibuje.</b> La guía recomienda empezar la respuesta con un diagrama [[S6 s. 11]]. Aquí son eficaces dos dibujos: primero el esquema del cortocircuito con dos canales que parten de la arteria pulmonar y confluyen en la vena pulmonar (escriba los flujos y los contenidos de O₂ sobre cada canal) y después varias líneas de igual fracción de cortocircuito en los ejes FiO₂–PaO₂ (líneas que se aplanan al crecer el cortocircuito, con el aire ambiente marcado).</div>
    <div class="note plain"><b>Posibles preguntas adicionales.</b> ¿Por qué no aumenta la PaCO₂ en el cortocircuito? ¿Qué parte del drenaje de las venas de Tebesio contribuye al cortocircuito? ¿Cuándo pasa el flujo en la CIV a ser de derecha a izquierda? ¿Qué es el síndrome hepatopulmonar? ¿Por qué no se puede medir el contenido de O₂ de la sangre al final del capilar y cómo se estima? ¿De dónde debe tomarse la sangre venosa mixta? ¿Cómo se distingue un desequilibrio V̇/Q̇ grave de un cortocircuito? Todas las respuestas están en las secciones anteriores. [[K1 s. 63–67]]</div>
  </div>
</section>

<section class="wrap blk ders-sec" id="d14-ozet">
  <h2>Resumen</h2>
  <ul class="ozet">
    <li>Hipoxia: los tejidos no pueden realizar metabolismo aerobio; hipoxemia: la PaO₂ está baja. Cuatro condiciones (PaO₂, capacidad de transporte, gasto cardíaco y flujo, mitocondria) corresponden a cuatro tipos: hipoxémica, anémica (anemia grave, CO), circulatoria (shock cardiogénico, embolia arterial), citotóxica (sepsis grave, cianuro). [[K1 s. 63]]</li>
    <li>Cuatro causas de hipoxemia: hipoventilación (la PaCO₂ aumenta, la PAO₂ disminuye), limitación de la difusión (rara; el equilibrio se alcanza en el primer tercio del capilar; barrera gruesa, altitud, ejercicio), cortocircuito, desequilibrio V̇/Q̇. [[K1 s. 63–64]]</li>
    <li>Cortocircuito: paso de sangre de derecha a izquierda sin participar en el intercambio gaseoso. El cortocircuito fisiológico es del 2–5%: aproximadamente la mitad anatómica (circulación bronquial, venas de Tebesio que se abren a las cavidades izquierdas) y la mitad funcional (alvéolos basales mal ventilados); equivale al espacio muerto fisiológico. [[K1 s. 64]]</li>
    <li>Cortocircuito patológico: intracardíaco (CIV, de derecha a izquierda cuando aumenta la presión derecha), de grandes vasos (MAV pulmonar siempre de derecha a izquierda; CAP normalmente de izquierda a derecha, puede invertirse en la hipertensión pulmonar) y, el más frecuente, intrapulmonar (edema, neumonía, obstrucción bronquial, ventilación unipulmonar). [[K1 s. 64]]</li>
    <li>V̇/Q̇ &gt; 1 aumenta el espacio muerto alveolar y el trabajo respiratorio; V̇/Q̇ &lt; 1 produce mezcla venosa y reduce la PaO₂. El desequilibrio V̇/Q̇ leve responde al O₂; el cortocircuito y el desequilibrio con V̇/Q̇ tendiendo a cero responden mal. [[K1 s. 65]]</li>
    <li>En el cortocircuito la PaCO₂ suele ser normal, porque el centro respiratorio aumenta la V̇A. [[K1 s. 65]]</li>
    <li>Q̇S/Q̇T = (CcO₂ − CaO₂)/(CcO₂ − CvO₂); para el CcO₂ se asume una saturación del 100% y PO₂ = PAO₂ (EGA); en el ejemplo del libro, con 20,2, 15,2 y 20,4 mL/100 mL, ≈ 4%. [[K1 s. 65–67]]</li>
    <li>A medida que aumenta la fracción de cortocircuito, disminuye el efecto del aumento de la FiO₂ sobre la PaO₂; con un cortocircuito alto, incluso el O₂ al 100% eleva muy poco la PaO₂. [[K1 s. 67]]</li>
  </ul>
  <div data-viz="tamam" data-bolum="14"></div>
  <nav class="ders-gec" aria-label="Entre capítulos">
    <a href="#/dersler/fizyoloji/13">← Capítulo 13 · Espirometría</a>
    <a href="#/dersler/fizyoloji/15">Siguiente: Capítulo 15 · Relaciones ventilación–perfusión →</a>
  </nav>
</section>`,
};
