/* Fizyoloji Bölüm 70 · Asit–baz fizyolojisi (K1 İngilizce baskı s. 329–337).
   Ders metni, sorular ve bileşen açıklamaları bu atlas için yazılmıştır; kitaptan metin, tablo ya da şekil kopyalanmaz.
   Her olgusal bilgi K1 sayfa işaretiyle İngilizce özgün sayfaya bağlıdır. */
VERI.sorular = VERI.sorular || {};
VERI.sorular['fiz70-1'] = {
  no: 1, kok: 'Para la química ácido-base y la ecuación de Henderson–Hasselbalch:', kagit: 'Paper A · fisiología, capítulo 70', kaynak: '[[K1 s. 329–330]]',
  onermeler: [
    { t: 'Un ácido fuerte es un ácido que solo se disocia parcialmente en solución.', d: false, n: 'Falso. Un ácido fuerte se disocia por completo en solución; el que se disocia parcialmente es el ácido débil. [[K1 s. 329]]' },
    { t: 'Si el pH arterial baja de 7,4 a 7,0, la concentración de H⁺ sube de 40 a 100 nmol/L.', d: true, n: 'Verdadero. Como el pH es logarítmico, un descenso de 0,4 unidades supone que [H⁺] aumente más del doble. [[K1 s. 329]]' },
    { t: 'Cuanto más bajo es el pKa de un ácido, más fuerte es el ácido.', d: true, n: 'Verdadero. Una Ka alta implica más disociación, es decir, más H⁺ libre; como pKa = −log₁₀Ka, un pKa bajo indica un ácido fuerte. [[K1 s. 330]]' },
    { t: 'El pKa del equilibrio HCO₃⁻/H₂CO₃ es 7,4.', d: false, n: 'Falso. El pKa es 6,1; 7,4 es el pH plasmático normal. [[K1 s. 330]]' },
    { t: 'Al introducir HCO₃⁻ 24 mmol/L y PaCO₂ 5,3 kPa en la ecuación de Henderson–Hasselbalch se obtiene un pH de 7,4.', d: true, n: 'Verdadero. pH = 6,1 + log₁₀[24 / (0,23 × 5,3)] ≈ 7,4. [[K1 s. 330]]' },
  ],
};
VERI.sorular['fiz70-2'] = {
  no: 2, kok: 'Para los trastornos ácido-base, el exceso de bases y el hiato aniónico:', kagit: 'Paper A · fisiología, capítulo 70', kaynak: '[[K1 s. 330–332]]',
  onermeler: [
    { t: 'El exceso de bases es negativo en la acidosis metabólica.', d: true, n: 'Verdadero. En la acidosis metabólica el EB es negativo y en la alcalosis metabólica positivo; el intervalo normal va de −2 a +2 mEq/L. [[K1 s. 331]]' },
    { t: 'La insuflación de CO₂ en laparoscopia es una causa de acidosis metabólica.', d: false, n: 'Falso. El CO₂ procedente del exterior es un ácido volátil; produce acidosis hipercápnica, es decir, respiratoria. [[K1 s. 331]]' },
    { t: 'La pérdida gastrointestinal crónica de HCO₃⁻ produce acidosis metabólica con hiato aniónico elevado.', d: false, n: 'Falso. La pérdida digestiva de HCO₃⁻ y la acidosis tubular renal causan acidosis metabólica con hiato aniónico normal. [[K1 s. 332]]' },
    { t: 'La hipoalbuminemia reduce el hiato aniónico; por eso puede pasar inadvertida una acidosis metabólica.', d: true, n: 'Verdadero. La albúmina es el principal anión no medido; en el paciente de cuidados intensivos puede haber acidosis metabólica aunque el hiato aniónico parezca normal. [[K1 s. 332]]' },
    { t: 'En la transfusión masiva, el metabolismo del citrato produce acidosis metabólica.', d: false, n: 'Falso. El citrato se metaboliza a HCO₃⁻ y produce alcalosis metabólica. [[K1 s. 331]]' },
  ],
};
VERI.sorular['fiz70-3'] = {
  no: 3, kok: 'Para la regulación del pH y las consecuencias de los trastornos ácido-base:', kagit: 'Paper A · fisiología, capítulo 70', kaynak: '[[K1 s. 333–336]]',
  onermeler: [
    { t: 'Alrededor del 80% del HCO₃⁻ filtrado se reabsorbe en el túbulo colector.', d: false, n: 'Falso. Cerca del 80% se reabsorbe en el túbulo contorneado proximal, con independencia del pH plasmático; el resto se reabsorbe en el túbulo distal y el túbulo colector. [[K1 s. 333–334]]' },
    { t: 'La única vía para eliminar los ácidos fijos del organismo es la filtración y excreción renal.', d: true, n: 'Verdadero. Los ácidos fijos, como el ácido fosfórico, el ácido sulfúrico y los cetoácidos, no pueden eliminarse por el pulmón. [[K1 s. 333]]' },
    { t: 'La alcalosis aumenta la fracción de Ca²⁺ ionizado en el plasma.', d: false, n: 'Falso. En la alcalosis se une más Ca²⁺ a la albúmina, la fracción ionizada disminuye y aparece hipocalcemia efectiva; en la acidosis el H⁺ desplaza al Ca²⁺ de la albúmina y aumenta la fracción ionizada. [[K1 s. 335]]' },
    { t: 'Por cada 1 °C que desciende la temperatura corporal, el pH sanguíneo aumenta aproximadamente 0,015.', d: true, n: 'Verdadero. Además, en la hipotermia aumenta la solubilidad del CO₂ en sangre y la PaCO₂ desciende. [[K1 s. 336]]' },
    { t: 'Cuando coinciden acidosis e hipercapnia, el aumento de la ventilación alveolar es aproximadamente el doble del que produce la acidosis sola.', d: true, n: 'Verdadero. La hipercapnia es un estímulo potente que activa tanto los quimiorreceptores periféricos como los centrales. [[K1 s. 333]]' },
  ],
};

const D70_NAV = [
  ['d70-ph', 'Ácido, base, pH'], ['d70-hh', 'Henderson–Hasselbalch'], ['d70-sinif', 'Trastornos'], ['d70-be', 'Exceso de bases'],
  ['d70-ag', 'Hiato aniónico'], ['d70-tampon', 'Tampones'], ['d70-solunum', 'Regulación respiratoria'], ['d70-hco3', 'Riñón: HCO₃⁻'],
  ['d70-amonyak', 'Amoniogénesis'], ['d70-sistem', 'Efectos sistémicos'], ['d70-elektrolit', 'Electrolitos, SNC, hueso'],
  ['d70-isi', 'Temperatura y pH'], ['d70-stewart', 'Enfoque de Stewart'],
  ['d70-p1', 'Part I'], ['d70-p2', 'Part II'], ['d70-ozet', 'Resumen'],
];

SAYFALAR['dersler/fizyoloji/70'] = {
  grup: 'dersler', eyebrow: 'Fisiología · Parte 6 · Capítulo 70', baslik: 'Fisiología ácido-base',
  lede: 'El pH del organismo se mantiene en un intervalo estrecho, 7,35–7,45; los tampones actúan de inmediato, el pulmón en minutos y el riñón en días. Este capítulo trata la clasificación de los trastornos, el exceso de bases, el hiato aniónico y el enfoque de Stewart. [[K1 s. 329–337]]',
  html: `
<nav class="wrap ders-nav" aria-label="En este capítulo">${D70_NAV.map(([id, ad], i) => `<button type="button" data-scroll="${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="d70-ph">
  <h2>Ácido, base y pH</h2>
  <p class="intro">Un ácido es una sustancia que cede protones (H⁺) y una base es una sustancia que los acepta; el pH es la medida logarítmica de la concentración de H⁺ libre. [[K1 s. 329]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>¿Cuánto cambia el H⁺ cuando cambia el pH?</h3></div>
    <div data-viz="f70_ph"></div>
    <p class="viz-cap" aria-live="polite"><b>pH 7,40.</b> [H⁺] 40 nmol/L: pH corporal normal. Mueva el control deslizante del pH. [[K1 s. 329]]</p>
    <p class="viz-foot">Los valores de [H⁺] se calculan con la definición pH = −log₁₀[H⁺]; 40 y 100 nmol/L proceden del libro.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>La palabra «ácido» viene del latín <i>acidus</i> (agrio). Los químicos antiguos definían el ácido como la sustancia cuya solución acuosa es agria, enrojece el tornasol y libera hidrógeno inflamable con algunos metales, y la base como la de solución amarga, que vira el tornasol a azul y forma sales con los ácidos. [[K1 s. 329]]</p>
    <p><b>Brønsted–Lowry:</b> en solución acuosa, la reacción ácido-base es la transferencia de H⁺ de una molécula a otra. En la reacción HA + B ⇌ BH⁺ + A⁻, HA es el ácido, B la base, BH⁺ el ácido conjugado y A⁻ la base conjugada. Un <b>ácido fuerte</b> se disocia por completo en solución y un <b>ácido débil</b>, solo en parte. [[K1 s. 329]]</p>
    <p><b>pH = −log₁₀[H⁺]</b>; no tiene unidades. Como la escala es logarítmica, un pequeño cambio de pH es un gran cambio de [H⁺]: bajar de 7,4 a 7,0 aumenta [H⁺] más del doble. Si el pH arterial es &lt; 7,35 hay <b>acidemia</b> y si es &gt; 7,45, <b>alcalemia</b>. [[K1 s. 329]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d70-hh">
  <h2>Ka, pKa y ecuación de Henderson–Hasselbalch</h2>
  <p class="intro">El pKa indica cuánto se disocia un ácido débil; la ecuación de Henderson–Hasselbalch relaciona el pH con el pKa y con el cociente base conjugada/ácido. [[K1 s. 329–330]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>pH a partir del HCO₃⁻ y la PaCO₂</h3></div>
    <div data-viz="f70_hh"></div>
    <p class="viz-cap" aria-live="polite"><b>Plasma normal.</b> HCO₃⁻ 24 mmol/L, PaCO₂ 5,3 kPa: 6,1 + log₁₀(24 / 1,22) ≈ 7,4. Cambie el HCO₃⁻ o la PaCO₂. [[K1 s. 330]]</p>
    <p class="viz-foot">El pH se calcula con la ecuación; en este modelo no hay compensación y los dos valores se modifican de forma independiente.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p><b>Ka</b> es la constante de ionización del equilibrio HA ⇌ H⁺ + A⁻: cuando las velocidades directa (k₁) e inversa (k₂) se igualan, Ka = k₁/k₂ = [H⁺][A⁻]/[HA]. <b>pKa = −log₁₀Ka</b>; es igual al pH cuando el ácido y su base conjugada tienen la misma concentración y suele usarse para describir ácidos débiles. Una Ka alta (pKa bajo) significa más disociación y un ácido más fuerte; una Ka baja (pKa alto), un ácido más débil; un pequeño descenso del pKa aumenta mucho la acidez. [[K1 s. 329–330]]</p>
    <p>Al tomar el logaritmo negativo de [H⁺] = Ka·[HA]/[A⁻] se obtiene la ecuación: <b>pH = pKa + log₁₀([base conjugada]/[ácido])</b>. [[K1 s. 330]]</p>
    <p>El tampón fisiológico más importante es el sistema <b>CO₂ + H₂O ⇌ H₂CO₃ ⇌ H⁺ + HCO₃⁻</b>: el H₂CO₃ es el ácido, el agua la base, el HCO₃⁻ la base conjugada y el H₃O⁺ el ácido conjugado. El pKa es 6,1 y [H₂CO₃] se relaciona con la PaCO₂ (kPa) mediante el coeficiente de solubilidad 0,23: <b>pH = 6,1 + log₁₀(HCO₃⁻ / (0,23 × PaCO₂))</b>. [[K1 s. 330]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d70-sinif">
  <h2>Clasificación de los trastornos ácido-base</h2>
  <p class="intro">Los trastornos se clasifican en cuatro tipos según la dirección del cambio de pH (acidosis o alcalosis) y su origen (respiratorio o metabólico). [[K1 s. 330]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Cuatro trastornos: cambio primario, causas y compensación</h3></div>
    <div data-viz="f70_sinif"></div>
    <p class="viz-cap" aria-live="polite"><b>Acidosis respiratoria.</b> La V̇A disminuye: pH &lt; 7,35, PaCO₂ &gt; 6,0 kPa. Si dura días, el riñón aumenta la reabsorción de HCO₃⁻. Seleccione un trastorno. [[K1 s. 330–331]]</p>
    <p class="viz-foot">Esquemático; los umbrales y las listas de causas proceden del libro, y la longitud de las flechas es representativa.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>El ácido de origen respiratorio es el CO₂; como puede eliminarse en forma de gas, se llama <b>ácido volátil</b>. Los ácidos que no pueden eliminarse en forma de gas, como el láctico, son <b>ácidos fijos</b>. [[K1 s. 330]]</p>
    <p>La <b>acidosis respiratoria</b> se debe a la hipoventilación: depresión del centro respiratorio (opioides, síndrome de hipoventilación por obesidad), enfermedad neuromuscular (Guillain–Barré, miastenia grave), de la pared torácica (tórax inestable), de la vía aérea (asma, EPOC) y del parénquima (SDRA). En anestesia también producen acidosis hipercápnica la ventilación mecánica insuficiente (hipercapnia permisiva deliberada en el SDRA), el aumento de la producción de CO₂ en la hipertermia maligna y la entrada de CO₂ externo (reinhalación del gas espirado, insuflación en laparoscopia). Un HCO₃⁻ &gt; 26 mmol/L por compensación metabólica se ve en la EPOC, el SDRA y la hipoventilación por obesidad. [[K1 s. 330–331]]</p>
    <p>La <b>acidosis metabólica</b> es un aumento de ácido fijo endógeno (láctico) o exógeno (salicilato); como el ácido se tampona con HCO₃⁻, el HCO₃⁻ es &lt; 22 mmol/L y el pH &lt; 7,35. El pulmón aumenta con rapidez la V̇A y reduce la PaCO₂ (compensación respiratoria). La <b>alcalosis respiratoria</b> (PaCO₂ &lt; 4,7 kPa, pH &gt; 7,45) se debe a causas centrales (traumatismo craneal, dolor, ansiedad, progesterona en el embarazo, intoxicación por salicilatos), al estímulo de los quimiorreceptores periféricos en la hipoxemia (gran altitud), al estímulo de los receptores J en la embolia y el edema pulmonares y a la ventilación mecánica excesiva. La <b>alcalosis metabólica</b> (HCO₃⁻ &gt; 26 mmol/L sin acidosis respiratoria primaria) aparece por aporte externo de álcali (bicarbonato sódico, citrato que se convierte en HCO₃⁻ en la transfusión masiva) o por pérdida endógena de ácido (vómitos intensos, drenaje nasogástrico; por el riñón con diuréticos). [[K1 s. 331]]</p>
  </div>
  <div class="note plain" style="margin-top:12px"><b>Nota del Atlas.</b> El libro presenta la alcalosis metabólica como el menos frecuente de los trastornos principales; sin embargo, es uno de los trastornos ácido-base más habituales en pacientes hospitalizados, sobre todo quirúrgicos y de cuidados intensivos (drenaje nasogástrico, diuréticos, transfusión).</div>
</section>

<section class="wrap blk ders-sec" id="d70-be">
  <h2>Exceso de bases</h2>
  <p class="intro">En un trastorno mixto, el enfoque de Henderson–Hasselbalch no separa el componente metabólico del respiratorio; el exceso de bases (EB) cuantifica el componente metabólico. [[K1 s. 331]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>¿Cómo se define el EB y cómo se usa?</h3></div>
    <div data-viz="f70_be"></div>
    <p class="viz-cap" aria-live="polite"><b>1 · Muestra.</b> Se extrae una muestra de sangre. Pulse «Siguiente». [[K1 s. 331]]</p>
    <p class="viz-foot">Titulación esquemática; el caso de ejemplo con pH 7,2, EB −8 mEq/L y lactato 3 mmol/L procede del libro.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>El EB es la cantidad de ácido o base que hay que añadir para llevar la sangre a pH 7,40 tras corregirla a una PaCO₂ de 5,3 kPa y a 37 °C. Así se excluye del cálculo el componente respiratorio: en sangre con pH 7,40 y PaCO₂ 5,3 kPa el EB es 0; es negativo en la acidosis metabólica y positivo en la alcalosis metabólica. El intervalo normal va de −2 a +2 mEq/L. [[K1 s. 331]]</p>
    <p>El EB sirve para buscar la causa de una acidosis metabólica. Si en un paciente con neumonía el pH es 7,2, el EB −8 mEq/L y el lactato 3 mmol/L, el lactato explica solo 3 del déficit; los 5 mEq/L restantes deben proceder de otra fuente de ácido. Según la historia clínica, podría ser una lesión renal aguda en la que no se eliminan los ácidos fijos. [[K1 s. 331]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d70-ag">
  <h2>Hiato aniónico</h2>
  <p class="intro">El hiato aniónico es la diferencia aparente entre los cationes medidos y los aniones medidos, y sirve para distinguir la causa de una acidosis metabólica. [[K1 s. 331–332]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Columnas de cationes y aniones: ¿por qué aumenta o disminuye el hiato?</h3></div>
    <div data-viz="f70_ag"></div>
    <p class="viz-cap" aria-live="polite"><b>Normal.</b> (Na⁺ + K⁺) − (Cl⁻ + HCO₃⁻) = 10–20 mEq/L; el hiato lo ocupan aniones no medidos, como el sulfato, el fosfato y las proteínas plasmáticas. Seleccione una situación. [[K1 s. 332]]</p>
    <p class="viz-foot">Las alturas de las columnas son representativas; solo el intervalo normal de 10–20 mEq/L procede del libro.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>El analizador de gases mide solo los iones más frecuentes: <b>hiato aniónico = (Na⁺ + K⁺) − (Cl⁻ + HCO₃⁻)</b>, con un valor normal de 10–20 mEq/L. [[K1 s. 332]]</p>
    <p>La acidosis metabólica con <b>hiato aniónico elevado</b> se debe a un aumento de aniones endógenos (ácido láctico en el metabolismo anaerobio, ácidos fijos acumulados en la lesión renal aguda, cetoácidos en la cetoacidosis diabética) o de aniones exógenos (salicilato, etanol, metanol, etilenglicol). La acidosis metabólica con <b>hiato aniónico normal</b> es mucho menos frecuente: pérdida gastrointestinal crónica de HCO₃⁻ o acidosis tubular renal. [[K1 s. 332]]</p>
    <p>El principal anión no medido es la albúmina. La hipoalbuminemia, frecuente en cuidados intensivos, reduce el hiato aniónico; por eso, en un paciente con acidosis metabólica el hiato puede parecer normal y la acidosis pasar inadvertida. [[K1 s. 332]]</p>
  </div>
  <div class="note plain" style="margin-top:12px"><b>Nota del Atlas.</b> El etanol en sí no es un anión; cuando se consume alcohol, la cetoacidosis alcohólica y el lactato aumentan el hiato. En el caso del metanol y del etilenglicol, son sus metabolitos ácidos (formiato, glicolato, oxalato) los que aumentan el hiato.</div>
</section>

<section class="wrap blk ders-sec" id="d70-tampon">
  <h2>Regulación del pH: tampones</h2>
  <p class="intro">El pH se protege con tres mecanismos: los tampones, de inmediato; la respiración, en minutos; el riñón, en días. Como la acidosis es mucho más frecuente que la alcalosis, los tres limitan sobre todo el daño de la acidosis. [[K1 s. 332]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Tampón de HCO₃⁻: ¿por qué es bueno frente al ácido y débil frente al álcali?</h3></div>
    <div data-viz="f70_tampon"></div>
    <p class="viz-cap" aria-live="polite"><b>pH 7,4.</b> Estamos 1,3 unidades por encima del pKa de 6,1: la mayor parte del sistema está en forma de HCO₃⁻, lista para unirse al H⁺ añadido. Pulse «Añadir ácido» o «Añadir base». [[K1 s. 332]]</p>
    <p class="viz-foot">La curva se dibuja con la ecuación de Henderson–Hasselbalch (pKa 6,1); se comporta como un sistema cerrado y no se muestra la eliminación del CO₂ por el pulmón.</p>
  </div>
  <div class="tbl-wrap" style="margin-top:16px"><table class="tbl">
    <thead><tr><th>Tampón</th><th>Localización</th><th>Énfasis del libro</th></tr></thead>
    <tbody>
      <tr><td><b>H₂CO₃/HCO₃⁻</b></td><td>Extracelular</td><td>El tampón extracelular más importante: el HCO₃⁻ es abundante en el plasma y el CO₂ puede eliminarse por el pulmón. Como su pKa es 6,1, a pH 7,4 es un buen tampón frente al ácido y débil frente al álcali.</td></tr>
      <tr><td><b>Hemoglobina</b></td><td>Extracelular (sangre)</td><td>Las cadenas laterales de histidina fijan H⁺; la desoxihemoglobina los fija mejor que la oxihemoglobina (efecto Haldane, capítulo 9).</td></tr>
      <tr><td><b>Fosfato (H₂PO₄⁻/HPO₄²⁻)</b></td><td>Intracelular, orina</td><td>Es insignificante en el medio extracelular, donde hay poco; es importante en el líquido intracelular y en la orina, donde su concentración es alta.</td></tr>
      <tr><td><b>Proteínas</b></td><td>Intracelular</td><td>Los grupos amino de las cadenas laterales tamponan el ácido y los grupos carboxilo, el álcali. El papel de las proteínas plasmáticas es pequeño; dentro de la célula su concentración es alta.</td></tr>
    </tbody>
  </table></div>
  <div class="blk-body" style="margin-top:16px">
    <p>Un tampón es una sustancia que, al añadir ácido o base al plasma, se opone con rapidez al cambio de pH según el principio de Le Chatelier. Los tampones son sales de ácidos o bases débiles: liberan H⁺ al añadir una base más fuerte y lo fijan al añadir un ácido más fuerte. En el embarazo se espera una ligera alcalosis fisiológica (capítulo 82). [[K1 s. 332]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d70-solunum">
  <h2>Regulación respiratoria</h2>
  <p class="intro">La PaCO₂ es inversamente proporcional a la ventilación alveolar y determina el pH: si la V̇A aumenta, el pH sube; si disminuye, baja. El centro respiratorio responde a la alteración del pH en minutos. [[K1 s. 332–333]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Estímulo, sensor y respuesta ventilatoria</h3></div>
    <div data-viz="f70_solunum"></div>
    <p class="viz-cap" aria-live="polite"><b>Acidosis metabólica.</b> Los cuerpos carotídeos detectan la acidosis; la V̇A aumenta en proporción al grado de acidosis, sobre todo a expensas del VT (respiración de Kussmaul). Seleccione un estímulo. [[K1 s. 333]]</p>
    <p class="viz-foot">Esquemático; solo la proporción «el doble» procede del libro, y el resto de las longitudes de barra son representativas.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>En la acidosis metabólica la frecuencia respiratoria cambia poco y el volumen corriente aumenta; esta forma de respirar, frecuente en la cetoacidosis diabética, se llama <b>respiración de Kussmaul</b> (quimiorreceptores: capítulo 22). Los quimiorreceptores periféricos y los centrales detectan la hipercapnia, que es un estímulo potente: cuando coinciden acidosis e hipercapnia, el aumento de la V̇A es el doble del de la acidosis sola. [[K1 s. 333]]</p>
    <p>La alcalemia reduce el estímulo de los cuerpos carotídeos, pero la V̇A solo disminuye de forma limitada: la ventilación debe mantenerse para conservar la PAO₂. [[K1 s. 333]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d70-hco3">
  <h2>Riñón: eliminación de ácido fijo y reabsorción de HCO₃⁻</h2>
  <p class="intro">El riñón corrige la alteración del pH en días por tres vías: elimina los ácidos fijos, reabsorbe de forma controlada el HCO₃⁻ filtrado y forma HCO₃⁻ nuevo mediante la amoniogénesis. [[K1 s. 333]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Reabsorción de HCO₃⁻ en el túbulo proximal: cinco pasos</h3></div>
    <div data-viz="f70_pct"></div>
    <p class="viz-cap" aria-live="polite"><b>Inicio.</b> El HCO₃⁻ se filtra libremente en el glomérulo, pero no puede atravesar directamente la membrana apical del túbulo. Pulse «Siguiente». [[K1 s. 333]]</p>
    <p class="viz-foot">Célula esquemática del TCP; los números de los pasos coinciden con la Figura 70.1 del libro y no se muestra la estequiometría de los transportadores.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p><b>Eliminación de ácido fijo.</b> La única vía para eliminar el ácido fosfórico, el ácido sulfúrico y los cetoácidos es la filtración y excreción renal. [[K1 s. 333]]</p>
    <p><b>Reabsorción de HCO₃⁻.</b> Alrededor del 80% del HCO₃⁻ filtrado se reabsorbe en el túbulo contorneado proximal (TCP), con independencia del pH plasmático. El H⁺ liberado a la luz se combina con el HCO₃⁻; el CO₂ formado por la anhidrasa carbónica (AC) del borde en cepillo, al ser liposoluble, pasa a la célula, donde la AC realiza la reacción inversa. La secreción de H⁺ es un transporte activo secundario: el antiportador Na⁺/H⁺ aprovecha el gradiente de Na⁺ que establece la Na⁺/K⁺-ATPasa basolateral; el HCO₃⁻ sale a la sangre por el cotransportador de bicarbonato sódico. Así el HCO₃⁻ del filtrado vuelve a la sangre. [[K1 s. 333–334]]</p>
    <p>El HCO₃⁻ restante lo reabsorben en el túbulo contorneado distal y en los túbulos colectores las células intercaladas de tipo A y las células principales, por una vía similar que también depende de la secreción de H⁺. Normalmente se reabsorbe casi todo el HCO₃⁻ filtrado; en la alcalemia se reabsorbe menos, aumenta el HCO₃⁻ en la orina y sube el pH urinario. [[K1 s. 334]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d70-amonyak">
  <h2>Amoniogénesis</h2>
  <p class="intro">En la acidosis, el riñón produce a partir de la glutamina tanto HCO₃⁻ nuevo como NH₄⁺, que se elimina por la orina; elimina H⁺ con una capacidad muy alta incluso en un filtrado ácido. [[K1 s. 334]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Del hígado al túbulo colector: el recorrido del NH₄⁺</h3></div>
    <div data-viz="f70_nh4"></div>
    <p class="viz-cap" aria-live="polite"><b>1 · Hígado.</b> En la acidosis, el hígado forma glutamina en lugar de convertir NH₄⁺ y HCO₃⁻ en urea. Pulse «Siguiente». [[K1 s. 334]]</p>
    <p class="viz-foot">Nefrona esquemática; el número de moléculas es representativo.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>La glutamina llega por la sangre a las células del TCP y se desdobla en NH₄⁺ y HCO₃⁻. El NH₄⁺ se libera a la luz a cambio de Na⁺ (de nuevo mediante la Na⁺/K⁺-ATPasa basolateral) y el HCO₃⁻ pasa a la sangre a cambio de Cl⁻ y corrige la acidosis. Después el riñón debe eliminar el NH₄⁺: en la rama ascendente gruesa del asa de Henle, el NH₄⁺ se reabsorbe ocupando el lugar del K⁺ en el transportador Na⁺/K⁺/2Cl⁻; en el intersticio medular pierde un H⁺ y se convierte en NH₃, que difunde al interior del túbulo colector medular, permeable a él. En la acidosis persistente, el abundante H⁺ del líquido tubular se une al NH₃ y forma de nuevo NH₄⁺; como el túbulo colector no es permeable al NH₄⁺, este se elimina por la orina. Por cada molécula de glutamina metabolizada se excreta un H⁺ al filtrado. [[K1 s. 334]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d70-sistem">
  <h2>Consecuencias sistémicas: molécula, aparato cardiovascular y respiración</h2>
  <p class="intro">El pH modifica la función de las enzimas, la ionización de las moléculas y los canales iónicos; los efectos clínicos se evalúan por sistemas. [[K1 s. 334]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Corazón, vasos y pulmón en la acidosis y la alcalosis</h3></div>
    <div data-viz="f70_etki"></div>
    <p class="viz-cap" aria-live="polite"><b>Acidosis leve.</b> La depresión miocárdica directa reduce el volumen sistólico, pero las catecolaminas liberadas por la médula suprarrenal lo compensan. Seleccione una situación o un órgano. [[K1 s. 334]]</p>
    <p class="viz-foot">Esquemático; solo el umbral de pH 7,0 procede del libro, y el grosor de las flechas es representativo.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p><b>Nivel molecular.</b> Fuera de un intervalo estrecho de pH, las enzimas se desnaturalizan; la ionización de las moléculas modifica su paso a través de las membranas, su forma y su función; cuando cambia la permeabilidad de los canales iónicos de la membrana neuronal, se alteran el potencial de membrana en reposo (PMR) y el potencial de acción. [[K1 s. 334]]</p>
    <p><b>Aparato cardiovascular.</b> Es difícil separar los efectos de la acidosis y de la hipercapnia. La hipercapnia provoca la liberación de catecolaminas por la médula suprarrenal. Por debajo de pH 7,0, el inotropismo negativo de la acidosis supera el efecto positivo de la adrenalina; el aumento de la actividad parasimpática se opone al efecto de las catecolaminas sobre la frecuencia cardiaca y produce bradicardia. Con estos dos efectos el gasto cardiaco desciende. [[K1 s. 334]]</p>
    <p>Las extrasístoles ventriculares y la fibrilación auricular son frecuentes en la acidosis, sea cual sea su origen, por el aumento de adrenalina y la alteración de los electrolitos. [[K1 s. 334]] La acidosis contrae las arteriolas, mientras que la hipercapnia dilata muchos lechos, como la piel y el cerebro (pulso saltón del paciente hipercápnico). La alcalosis aumenta la respuesta del miocardio a las catecolaminas y con ello la contracción y la necesidad de O₂; la vasoconstricción coronaria y el desplazamiento a la izquierda de la curva de la oxihemoglobina reducen el aporte de O₂. [[K1 s. 335]]</p>
    <p><b>Respiración.</b> El efecto principal de la acidosis es el aumento de la V̇A: los cuerpos carotídeos estimulan el centro respiratorio del bulbo cuando el pH es bajo y los quimiorreceptores centrales lo estimulan en la hipercapnia (capítulo 22). La acidosis desplaza la curva de la oxihemoglobina a la derecha y la alcalosis a la izquierda (capítulo 8). La hipercapnia produce broncodilatación por el efecto directo del CO₂ sobre el músculo liso y broncoconstricción por el aumento de la actividad parasimpática; en el paciente hipercápnico sano predomina el efecto indirecto, y aumentan la resistencia de la vía aérea y el trabajo respiratorio. [[K1 s. 335]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d70-elektrolit">
  <h2>Electrolitos, sistema nervioso central y hueso</h2>
  <p class="intro">El pH modifica el K⁺ plasmático y el Ca²⁺ ionizado; como el CO₂ pasa con facilidad al cerebro, los signos neurológicos son especialmente llamativos en los trastornos respiratorios. [[K1 s. 335]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>K⁺ y Ca²⁺ ionizado cuando cambia el pH</h3></div>
    <div data-viz="f70_kca"></div>
    <p class="viz-cap" aria-live="polite"><b>pH 7,40.</b> K⁺ en su nivel basal; el Ca²⁺ unido a la albúmina y el ionizado están en equilibrio. Mueva el control deslizante del pH. [[K1 s. 335]]</p>
    <p class="viz-foot">El K⁺ basal de 4,0 mmol/L es representativo; 0,6 mmol/L por cada 0,1 unidades de pH procede del libro. Las proporciones de Ca²⁺ son esquemáticas.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p><b>Potasio.</b> La hiperpotasemia, frecuente en la acidosis, puede producir arritmias: cada descenso de 0,1 unidades de pH aumenta el K⁺ plasmático 0,6 mmol/L. Antes se pensaba que el H⁺ se intercambiaba con el K⁺ intracelular; hoy se cree que la acidosis altera la Na⁺/K⁺-ATPasa y hace que el K⁺ salga de la célula. Cuando el K⁺ plasmático es alto, el K⁺ corporal total suele estar disminuido; si no se repone el K⁺ al tratar la acidosis, puede aparecer hipopotasemia. [[K1 s. 335]]</p>
    <p><b>Calcio.</b> El Ca²⁺ plasmático existe en forma ionizada, biológicamente activa, y en forma unida a proteínas, no ionizada (capítulo 81). En la acidosis, el H⁺ compite por los mismos sitios de unión de la albúmina, desplaza al Ca²⁺ y aumenta la fracción ionizada; la alcalosis reduce la fracción ionizada y produce hipocalcemia efectiva. La hipocalcemia aumenta la permeabilidad de la membrana neuronal al Na⁺ y desestabiliza el PMR: aparecen parestesias cuando se despolarizan espontáneamente los receptores sensitivos y tetania cuando lo hacen las neuronas motoras. [[K1 s. 335]]</p>
    <p><b>SNC.</b> El H⁺, al estar cargado, no atraviesa la barrera hematoencefálica; el CO₂, muy liposoluble, sí. El flujo sanguíneo cerebral (FSC) es directamente proporcional a la PaCO₂ entre 3,5 y 8,0 kPa (capítulo 49); en la acidosis respiratoria hay cefalea, confusión, alteración de la conciencia, respuesta plantar extensora y asterixis (temblor aleteante por CO₂). La hipocapnia produce alcalosis en el cerebro; el PMR de las neuronas se desestabiliza y la alcalosis respiratoria puede desencadenar convulsiones. <b>Hueso.</b> En la acidosis metabólica crónica, el fosfato óseo se consume para tamponar el H⁺ y el hueso se descalcifica; en la insuficiencia renal crónica esto contribuye a la osteodistrofia renal. [[K1 s. 335]]</p>
  </div>
  <div class="note plain" style="margin-top:12px"><b>Nota del Atlas.</b> La regla de 0,6 mmol/L por 0,1 unidades se cumple sobre todo en la acidosis metabólica mineral (hiperclorémica). En las acidosis orgánicas, como la acidosis láctica y la cetoacidosis, y en la acidosis respiratoria, el K⁺ cambia mucho menos.</div>
</section>

<section class="wrap blk ders-sec" id="d70-isi">
  <h2>Temperatura y pH; circulación extracorpórea (CEC) hipotérmica</h2>
  <p class="intro">Al bajar la temperatura, el agua se disocia menos; el pH de la sangre sube y la PaCO₂ baja, mientras que el analizador de gases mide siempre la muestra a 37 °C. [[K1 s. 336]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Valores medidos a 37 °C y valores reales a la temperatura del paciente</h3></div>
    <div data-viz="f70_isi"></div>
    <p class="viz-cap" aria-live="polite"><b>37 °C.</b> Los valores medidos y los reales coinciden: pH 7,40, PaCO₂ 5,3 kPa. Baje la temperatura o seleccione una estrategia de CEC. [[K1 s. 336]]</p>
    <p class="viz-foot">La variación del pH de 0,015/°C procede del libro; la curva de la PaCO₂ es una interpolación ilustrativa que pasa por los puntos de 37 °C (5,3 kPa) y 27 °C (3,3 kPa).</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>En el agua pura, el equilibrio H₂O ⇌ H⁺ + OH⁻ se desplaza a la izquierda con el frío, el H⁺ libre disminuye y el pH aumenta. El pH de la sangre también aumenta 0,015 por cada 1 °C que baja la temperatura; la solubilidad del CO₂ en sangre aumenta y la PaCO₂ desciende. Si el paciente está cerca de 37 °C, el pH medido se aproxima al real; en la hipotermia, el pH medido a 37 °C es claramente inferior al real y la PaCO₂ es superior, y los valores pueden corregirse matemáticamente. Por ejemplo, en un paciente a 27 °C, 7,4 y 5,3 kPa medidos a 37 °C pasan a ser 7,55 y 3,3 kPa una vez corregidos. [[K1 s. 336]]</p>
    <p><b>Importancia clínica.</b> En la CEC hipotérmica, el perfusionista determina la PaCO₂ y, por tanto, el pH. En el <b>pH-stat</b> se añade CO₂ al circuito y los valores corregidos a la temperatura del paciente se mantienen normales; se postula que así se compensa el desplazamiento a la izquierda causado por la hipotermia y mejora el aporte de O₂. Pero el aumento de la PaCO₂ dilata los vasos cerebrales, aumenta el FSC y suprime la autorregulación cerebral; el aumento del FSC puede aumentar la carga embólica y el riesgo de disfunción cognitiva postoperatoria e ictus. [[K1 s. 336]]</p>
    <p>En el <b>alfa-stat</b> se permite el desplazamiento alcalino debido a la hipotermia, los valores medidos a 37 °C se mantienen normales y se acepta que el pH real sea &gt; 7,45; se cree que conserva la autorregulación cerebral y la neutralidad electroquímica de la célula y, con ella, la función enzimática. A pesar de numerosos estudios, no está claro cuál es superior en la CEC hipotérmica ni en la parada circulatoria con hipotermia profunda. [[K1 s. 336]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d70-stewart">
  <h2>Enfoque de Stewart</h2>
  <p class="intro">El enfoque tradicional explica la mayoría de las situaciones clínicas, pero se queda corto en los trastornos complejos de cuidados intensivos; el enfoque de Stewart relaciona el pH con tres variables independientes. [[K1 s. 336]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Calculadora de Stewart–Fencl–Story</h3></div>
    <div data-viz="f70_stewart"></div>
    <p class="viz-cap" aria-live="polite"><b>Valores normales.</b> Na⁺ 140, Cl⁻ 102 mmol/L, albúmina 42 g/L: ambos EB son 0. Cambie los valores o cargue el caso de UCI. [[K1 s. 337]]</p>
    <p class="viz-foot">Los valores iniciales de Na⁺ y Cl⁻ son representativos; las ecuaciones, los 42 g/L y los valores del caso proceden del libro.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>El enfoque de Stewart, desarrollado en la década de 1980, era académicamente sólido pero se consideró demasiado complejo para el uso rutinario; en 2004 recuperó interés en cuidados intensivos con la versión simplificada de Story y colaboradores. Tiene tres variables independientes: la <b>PaCO₂</b>, que depende del equilibrio entre la producción de CO₂ y la ventilación alveolar; los <b>iones fuertes</b>, siempre completamente disociados (Na⁺, K⁺, Cl⁻; en el plasma los cationes fuertes superan a los aniones fuertes, y esa diferencia se denomina <b>diferencia de iones fuertes</b>); y las proteínas plasmáticas, que se disocian solo en parte y en su mayoría son albúmina, es decir, los <b>ácidos débiles</b>. [[K1 s. 336]]</p>
    <p>El modelo simple consta de dos ecuaciones: <b>EB<sub>NaCl</sub> = [Na⁺] − [Cl⁻] − 38</b> (déficit-exceso de bases por Na⁺/Cl⁻/agua libre, mEq/L) y <b>EB<sub>Alb</sub> = 0,25 × (42 − [albúmina, g/L])</b>. El EB<sub>NaCl</sub> equivale al EB tradicional: &gt; 0 indica alcalemia y &lt; 0 acidemia, y su magnitud es el grado del trastorno. Como la albúmina tiene carga negativa, la hipoalbuminemia produce alcalosis metabólica; su grado lo da el EB<sub>Alb</sub>. Estas ecuaciones simples concuerdan sorprendentemente bien con las ecuaciones originales de Stewart. [[K1 s. 337]]</p>
    <p><b>Caso.</b> Paciente ventilado durante días con sepsis grave tras una laparotomía por perforación intestinal: pH 7,45, PaO₂ 12,1, PaCO₂ 5,0 kPa, HCO₃⁻ 26 mmol/L, Na⁺ 147, Cl⁻ 115 mmol/L, albúmina 12 g/L. Según Henderson–Hasselbalch parece que no hay trastorno; sin embargo, el EB<sub>NaCl</sub> = −6 mEq/L indica una acidosis metabólica hiperclorémica y el EB<sub>Alb</sub> = +7,5 mEq/L, la alcalosis de la hipoalbuminemia grave. [[K1 s. 337]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d70-p1">
  <h2>En la Part I</h2>
  <p class="intro">Lo que se pregunta en las MTF: la relación entre pH y [H⁺], el pKa, la ecuación de Henderson–Hasselbalch y los valores normales, los umbrales y las causas de los cuatro trastornos, el exceso de bases, el hiato aniónico y el efecto de la hipoalbuminemia, los tampones, la reabsorción de HCO₃⁻ y la amoniogénesis, los cambios de K⁺ y Ca²⁺, la corrección por temperatura, el pH-stat y el alfa-stat, y las ecuaciones de Stewart. Las preguntas siguientes se han escrito para este atlas.</p>
  <div class="viz"><div data-viz="mtf" data-q="fiz70-1"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="fiz70-2"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="fiz70-3"></div></div>
</section>

<section class="wrap blk ders-sec" id="d70-p2">
  <h2>En la Part II (SOE 1)</h2>
  <div class="card soe-soru"><span class="tag basic">Pregunta de apertura · ejemplo</span><p style="margin-top:10px;font-size:18px"><b>«Defina el pH. ¿Cómo mantiene el organismo el pH frente a una carga de ácido añadida? Explique cómo recupera el riñón el HCO₃⁻.»</b></p><p class="small muted" style="margin-top:6px">Pregunta escrita para este atlas, similar a una apertura de SOE 1. Tiempo de preparación: 10 minutos.</p></div>
  <h3 style="margin:18px 0 10px">Esquema de respuesta</h3>
  <ol class="iskelet">
    <li><b>Definición.</b> pH = −log₁₀[H⁺]; 7,4 = 40 nmol/L; a 7,0, 100 nmol/L. Acidemia &lt; 7,35, alcalemia &gt; 7,45. [[K1 s. 329]]</li>
    <li><b>Ecuación.</b> pH = 6,1 + log₁₀(HCO₃⁻ / (0,23 × PaCO₂)); 24 mmol/L y 5,3 kPa → 7,4. [[K1 s. 330]]</li>
    <li><b>Tampones (inmediato).</b> Extracelulares: HCO₃⁻ (abundante, el CO₂ se elimina por el pulmón, pKa 6,1 → bueno frente al ácido) e histidinas de la Hb; intracelulares: fosfato y proteínas. [[K1 s. 332]]</li>
    <li><b>Respiración (minutos).</b> Los cuerpos carotídeos detectan la acidosis y los quimiorreceptores centrales y periféricos la hipercapnia; el aumento de la V̇A se debe sobre todo al VT (Kussmaul). [[K1 s. 333]]</li>
    <li><b>Riñón (días).</b> Eliminación de ácido fijo (única vía), reabsorción de HCO₃⁻, amoniogénesis. [[K1 s. 333–334]]</li>
    <li><b>Mecanismo en el TCP.</b> Secreción de H⁺ por el antiportador Na⁺/H⁺ → CO₂ por la AC en la luz → difusión a la célula → H⁺ + HCO₃⁻ por la AC en la célula → HCO₃⁻ a la sangre con Na⁺; el 80% de lo filtrado, con independencia del pH. [[K1 s. 333–334]]</li>
    <li><b>Amoniogénesis.</b> Glutamina → NH₄⁺ + HCO₃⁻ nuevo; el NH₃ fija H⁺ en el túbulo colector y queda atrapado como NH₄⁺; se excreta un H⁺ por cada glutamina. [[K1 s. 334]]</li>
  </ol>
  <div class="cols" style="margin-top:16px">
    <div class="note"><b>Dibuje.</b> La guía recomienda empezar la respuesta con un diagrama [[S6 s. 11]]. Dibuje un rectángulo de tres compartimentos: luz tubular, célula del TCP y sangre. En la luz, HCO₃⁻ + H⁺ → H₂CO₃ → CO₂ + H₂O (AC); una flecha del CO₂ a la célula; en la célula, la reacción inversa (AC); en la membrana apical, el antiportador Na⁺/H⁺; en la basolateral, la Na⁺/K⁺-ATPasa y el cotransportador Na⁺–HCO₃⁻; numere los pasos 1–5. [[K1 s. 333–334]]</div>
    <div class="note plain"><b>Posibles preguntas adicionales.</b> ¿Qué es el exceso de bases y cómo se interpreta? ¿Cuáles son las causas de la acidosis con hiato aniónico elevado y cómo afecta la hipoalbuminemia al hiato? ¿Cómo cambian el K⁺ y el Ca²⁺ en la acidosis? ¿Qué diferencia hay entre el pH-stat y el alfa-stat en la CEC hipotérmica? ¿Cuáles son las variables independientes del enfoque de Stewart? [[K1 s. 331–337]]</div>
  </div>
</section>

<section class="wrap blk ders-sec" id="d70-ozet">
  <h2>Resumen</h2>
  <ul class="ozet">
    <li>El ácido cede protones y la base los acepta; pH = −log₁₀[H⁺], 7,4 = 40 nmol/L; acidemia &lt; 7,35, alcalemia &gt; 7,45. Un pKa bajo indica un ácido fuerte. [[K1 s. 329–330]]</li>
    <li>pH = 6,1 + log₁₀(HCO₃⁻ / (0,23 × PaCO₂)): con 24 mmol/L y 5,3 kPa resulta 7,4. [[K1 s. 330]]</li>
    <li>Umbrales: acidosis respiratoria PaCO₂ &gt; 6,0 kPa, alcalosis &lt; 4,7 kPa; acidosis metabólica HCO₃⁻ &lt; 22 mmol/L, alcalosis &gt; 26 mmol/L. [[K1 s. 330–331]]</li>
    <li>EB: ácido o base que lleva a pH 7,40 la sangre corregida a PaCO₂ 5,3 kPa y 37 °C; normal de −2 a +2 mEq/L. Hiato aniónico (Na⁺ + K⁺) − (Cl⁻ + HCO₃⁻) = 10–20 mEq/L; la hipoalbuminemia lo reduce. [[K1 s. 331–332]]</li>
    <li>Tampones: HCO₃⁻ y Hb en el medio extracelular, fosfato y proteínas en el intracelular; la respiración corrige en minutos y el riñón en días. [[K1 s. 332–333]]</li>
    <li>Riñón: única vía de eliminación del ácido fijo; el 80% del HCO₃⁻ se reabsorbe en el TCP con la AC y el antiportador Na⁺/H⁺; la amoniogénesis excreta un H⁺ por glutamina y forma HCO₃⁻ nuevo. [[K1 s. 333–334]]</li>
    <li>Acidosis: con pH &lt; 7,0 el gasto cardiaco desciende, las arritmias son frecuentes, el K⁺ sube 0,6 mmol/L por cada descenso de 0,1 unidades de pH y el Ca²⁺ ionizado aumenta; la alcalosis puede causar hipocalcemia efectiva y la alcalosis respiratoria puede causar convulsiones. El FSC aumenta de forma lineal con la PaCO₂ entre 3,5 y 8,0 kPa. [[K1 s. 334–335]]</li>
    <li>En la sangre que se enfría, el pH sube 0,015/°C y la PaCO₂ baja; el pH-stat añade CO₂ y el alfa-stat permite el desplazamiento alcalino. Stewart: EB<sub>NaCl</sub> = Na⁺ − Cl⁻ − 38, EB<sub>Alb</sub> = 0,25 × (42 − albúmina). [[K1 s. 336–337]]</li>
  </ul>
  <div data-viz="tamam" data-bolum="70"></div>
  <nav class="ders-gec" aria-label="Entre capítulos">
    <a href="#/dersler/fizyoloji/69">← Capítulo 69 · Regulación renal del equilibrio hidroelectrolítico</a>
    <a href="#/dersler/fizyoloji/ek70">Siguiente: Lección complementaria · Compensación ácido-base: tampones intracelulares y rectas de amortiguación in vitro e in vivo →</a>
  </nav>
</section>`,
};
