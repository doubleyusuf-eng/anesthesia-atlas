/* Fizyoloji Bölüm 18 · Alveoler gaz denklemi (K1 İngilizce baskı s. 77–79).
   Ders metni, sorular ve bileşen açıklamaları bu atlas için yazılmıştır; kitaptan metin, tablo ya da şekil kopyalanmaz.
   Her olgusal bilgi K1 sayfa işaretiyle İngilizce özgün sayfaya bağlıdır. */
VERI.sorular = VERI.sorular || {};
VERI.sorular['fiz18-1'] = {
  no: 1, kok: 'Sobre la ecuación simplificada del gas alveolar y el cociente respiratorio:', kagit: 'Paper A · fisiología, Capítulo 18', kaynak: '[[K1 s. 77–78]]',
  onermeler: [
    { t: 'La presión parcial alveolar de O₂ (PAO₂) se mide directamente en la gasometría arterial.', d: false, n: 'Falso. La PAO₂ no puede medirse directamente: se estima con la ecuación del gas alveolar a partir de variables fáciles de medir. La gasometría arterial mide la PO₂ arterial (PaO₂). [[K1 s. 77–78]]' },
    { t: 'La presión de vapor saturado del agua utilizada en la ecuación es de 6,3 kPa a la temperatura corporal.', d: true, n: 'Verdadero. Cuando el aire inspirado llega a la carina está totalmente saturado de vapor de agua; a la temperatura corporal la presión de este vapor es de 6,3 kPa y se resta de la PB. [[K1 s. 77]]' },
    { t: 'En una persona que se alimenta solo de hidratos de carbono, el cociente respiratorio es 1,0.', d: true, n: 'Verdadero. En el metabolismo aerobio de la glucosa (C₆H₁₂O₆ + 6 O₂ → 6 CO₂ + 6 H₂O) se producen seis moléculas de CO₂ por cada seis moléculas de O₂ consumidas: R = 6/6 = 1,0. [[K1 s. 77]]' },
    { t: 'Para una misma PaCO₂, cuanto mayor es el cociente respiratorio, menor es la PAO₂ calculada.', d: false, n: 'Falso. El término que se resta en la ecuación es PaCO₂/R: cuando R aumenta, este término disminuye y la PAO₂ aumenta. Con PaCO₂ de 5,3 kPa, la PAO₂ resulta ≈ 12,3 kPa con R 0,7 y ≈ 14,6 kPa con R 1,0 (calculado con la ecuación del libro). [[K1 s. 77]]' },
    { t: 'En un paciente que respira aire ambiente a nivel del mar, con PaCO₂ de 5,3 kPa y R de 0,8, la PAO₂ calculada es de unos 13,3 kPa.', d: true, n: 'Verdadero. PAO₂ = 20,93% × (101,325 − 6,3) − 5,3/0,8 = 19,9 − 6,6 ≈ 13,3 kPa. [[K1 s. 78]]' },
  ],
};
VERI.sorular['fiz18-2'] = {
  no: 2, kok: 'Sobre el gradiente alvéolo-arterial (A–a) de O₂:', kagit: 'Paper A · fisiología, Capítulo 18', kaynak: '[[K1 s. 78]]',
  onermeler: [
    { t: 'En un adulto joven sano, el gradiente A–a normal es menor de 1,5 kPa.', d: true, n: 'Verdadero. El gradiente A–a normal se considera <1,5 kPa en el adulto joven sano; aumenta con la edad porque, en el pulmón que envejece, se deteriora el acoplamiento V̇/Q̇. [[K1 s. 78]]' },
    { t: 'En un pulmón normal con un acoplamiento V̇/Q̇ perfecto, la PaO₂ es igual a la PAO₂.', d: false, n: 'Falso. La PaO₂ es siempre inferior a la PAO₂: incluso con un acoplamiento V̇/Q̇ perfecto, el pequeño cortocircuito anatómico formado por las venas bronquiales y de Tebesio genera un pequeño gradiente A–a. [[K1 s. 78]]' },
    { t: 'La hipoventilación alveolar pura, como la depresión respiratoria por opioides, aumenta el gradiente A–a.', d: false, n: 'Falso. En la hipoventilación alveolar el gradiente A–a es normal: la ecuación ya tiene en cuenta la ventilación alveolar a través de la PaCO₂, y la PaO₂ desciende junto con la PAO₂. [[K1 s. 78]]' },
    { t: 'Respirar una mezcla de gases hipóxica procedente de un equipo de anestesia averiado aumenta el gradiente A–a.', d: false, n: 'Falso. Con mezclas hipóxicas el gradiente A–a es normal: lo que está bajo es el O₂ inspirado, y la transferencia pulmonar de O₂ no está alterada. [[K1 s. 78]]' },
    { t: 'El desajuste V̇/Q̇ es, con diferencia, la causa más frecuente de un gradiente A–a aumentado.', d: true, n: 'Verdadero. Algunos ejemplos son la neumonía, el SDRA y la atelectasia. Otras causas son el cortocircuito derecha-izquierda (malformación arteriovenosa pulmonar, cortocircuito intracardiaco) y el trastorno grave de la difusión (fibrosis pulmonar terminal). [[K1 s. 78]]' },
  ],
};
VERI.sorular['fiz18-3'] = {
  no: 3, kok: 'Sobre la gran altitud, la hiperventilación y la administración de O₂:', kagit: 'Paper A · fisiología, Capítulo 18', kaynak: '[[K1 s. 77–79]]',
  onermeler: [
    { t: 'A gran altitud, la fracción de O₂ del aire inspirado es menor que a nivel del mar.', d: false, n: 'Falso. La proporción de O₂ en el aire es la misma en altitud (la FiO₂ no cambia); lo que desciende es la presión barométrica. [[K1 s. 78]]' },
    { t: 'A una altitud en la que la PB es de 65 kPa, si la PaCO₂ se mantiene en 5,3 kPa, la PAO₂ calculada es de unos 5,7 kPa.', d: true, n: 'Verdadero. PAO₂ = 20,93% × (65 − 6,3) − 5,3/0,8 = 12,3 − 6,6 ≈ 5,7 kPa. El cortocircuito fisiológico reduce la PaO₂ aún más: hipoxemia marcada. [[K1 s. 78]]' },
    { t: 'A la misma altitud, si con la hiperventilación la PaCO₂ baja a 3,0 kPa, la PAO₂ calculada sube a unos 8,5 kPa.', d: true, n: 'Verdadero. PAO₂ = 20,93% × (65 − 6,3) − 3,0/0,8 = 12,3 − 3,8 ≈ 8,5 kPa. La hiperventilación proporciona una PAO₂ suficiente para vivir en altitud. [[K1 s. 78–79]]' },
    { t: 'El precio de la hiperventilación crónica en altitud es una alcalosis respiratoria crónica.', d: true, n: 'Verdadero. La hiperventilación eleva la PAO₂ hasta un nivel suficiente para vivir en altitud, pero a costa de una alcalosis respiratoria crónica. [[K1 s. 79]]' },
    { t: 'Para aumentar la PAO₂, la hiperventilación es mucho más eficaz que administrar O₂ adicional.', d: false, n: 'Falso, es al contrario. Debido a la relación hiperbólica entre la V̇A y la PaCO₂, aumentar la V̇A por encima de unos 10 L/min reduce poco la PaCO₂ y la PAO₂ alcanza una meseta; en cambio, administrar O₂ aumenta mucho más la PAO₂ (y la PaO₂). [[K1 s. 79]]' },
  ],
};

const D18_NAV = [
  ['d18-denklem', 'Ecuación'], ['d18-uc', 'Tres variables'], ['d18-rq', 'Cociente respiratorio'], ['d18-aa', 'Gradiente A–a'],
  ['d18-vent', 'Hipoventilación y altitud'], ['d18-p1', 'Part I'], ['d18-p2', 'Part II'], ['d18-ozet', 'Resumen'],
];

SAYFALAR['dersler/fizyoloji/18'] = {
  grup: 'dersler', eyebrow: 'Fisiología · Parte 2 · Fisiología respiratoria · Capítulo 18', baslik: 'Ecuación del gas alveolar',
  lede: 'La presión de O₂ en el alvéolo no puede medirse directamente; la ecuación del gas alveolar la estima a partir de valores fáciles de medir. Este capítulo trata la ecuación y sus términos, el cociente respiratorio, el diagnóstico diferencial de la hipoxemia con el gradiente A–a, la hipoventilación, la adaptación a la altitud y el límite de la hiperventilación. [[K1 s. 77–79]]',
  html: `
<nav class="wrap ders-nav" aria-label="En este capítulo">${D18_NAV.map(([id, ad], i) => `<button type="button" data-scroll="${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="d18-denklem">
  <h2>La PAO₂ no puede medirse directamente, se calcula: la ecuación del gas alveolar</h2>
  <p class="intro">La presión parcial alveolar de O₂ (PAO₂) no puede medirse directamente; la <b>ecuación del gas alveolar</b> (EGA) la estima a partir de variables fáciles de medir. [[K1 s. 77]]</p>
  <div class="card basic f18-denklem" role="img" aria-label="PAO₂ es igual a FiO₂ por la diferencia entre PB y PVS agua, menos PaCO₂ dividido entre R" style="margin-bottom:14px">
    <span class="tag basic">Ecuación básica · EGA simplificada</span>
    <p style="margin-top:10px;font:700 clamp(18px,2.4vw,24px)/1.3 var(--f-mono)">PAO₂ = FiO₂ × (PB − PVS agua) − PaCO₂ / R</p>
  </div>
  <div class="viz">
    <div class="viz-head"><h3>Resuelva la ecuación paso a paso</h3></div>
    <div data-viz="f18_basamak"></div>
    <p class="viz-cap" aria-live="polite">Empiece por la presión barométrica: reste la presión de vapor de agua, multiplique el resultado por la fracción de O₂ y reste PaCO₂/R. Puede pasar de uno a otro de los cuatro ejemplos resueltos del libro. [[K1 s. 77–78]]</p>
    <p class="viz-foot">Los valores son del libro [[K1 s. 77–78]]; el valor intermedio de la PIO₂ procede del Capítulo 19 [[K1 s. 80]]. Las barras son proporcionales a la presión; la parte del O₂ se muestra a escala ampliada.</p>
  </div>
  <div class="tbl-wrap" style="margin-top:14px">
    <table class="tbl">
      <thead><tr><th>Término</th><th>Significado</th><th class="num">Valor</th></tr></thead>
      <tbody>
        <tr><th>FiO₂</th><td>Fracción inspirada de O₂, aire seco [[K1 s. 77]]</td><td class="num">20,93%</td></tr>
        <tr><th>PB</th><td>Presión barométrica, nivel del mar [[K1 s. 77]]</td><td class="num">101,325 kPa</td></tr>
        <tr><th>PVS agua</th><td>Presión de vapor saturado del agua, temperatura corporal [[K1 s. 77]]</td><td class="num">6,3 kPa</td></tr>
        <tr><th>PaCO₂</th><td>Presión parcial arterial de CO₂ (kPa), paciente típico [[K1 s. 77–78]]</td><td class="num">5,3 kPa</td></tr>
        <tr><th>R</th><td>Cociente respiratorio (respiratory quotient) [[K1 s. 77]]</td><td class="num">normalmente 0,8</td></tr>
      </tbody>
    </table>
  </div>
  <div class="blk-body" style="margin-top:14px">
    <p>Cuando el aire inspirado llega a la carina está totalmente saturado de vapor de agua; por eso la fracción de O₂ se aplica a la presión una vez restada la parte del vapor de agua. El primer término es la PO₂ del gas humidificado en la carina (PIO₂; 19,9 kPa a nivel del mar). [[K1 s. 77, 80]] En un paciente típico que respira aire ambiente y se alimenta con normalidad: PAO₂ = 19,9 − 5,3/0,8 = <b>13,3 kPa</b> (≈100 mmHg). [[K1 s. 78]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d18-uc">
  <h2>Las tres variables que determinan la PAO₂</h2>
  <p class="intro">Según la EGA, la PAO₂ depende sobre todo de tres variables: la FiO₂, la presión barométrica y la ventilación alveolar. [[K1 s. 77]]</p>
  <div class="viz">
    <div class="viz-head"><h3>Tres variables: ¿qué aumenta y qué reduce la PAO₂?</h3></div>
    <div data-viz="f18_uc"></div>
    <p class="viz-cap" aria-live="polite">Toque una variable: se resaltan su término en la ecuación y su efecto sobre la PAO₂ y la difusión de O₂. [[K1 s. 77]]</p>
    <p class="viz-foot">Dibujo esquemático. Los valores de PAO₂ del ejemplo son del libro; el valor con FiO₂ 0,3 se ha calculado con la ecuación del libro [[K1 s. 77–78]].</p>
  </div>
  <div class="blk-body" style="margin-top:14px">
    <p>La diferencia de presión de O₂ entre el alvéolo y el capilar pulmonar es uno de los principales determinantes de la velocidad de difusión del O₂ a través de la barrera alvéolo-capilar (Capítulo 10); las tres variables modifican esta diferencia a través de la PAO₂. [[K1 s. 77]]</p>
    <p>Cuando la FiO₂ aumenta, la PAO₂ y el gradiente crecen y, según la ley de Fick, la difusión de O₂ se acelera. La PB disminuye de forma exponencial con la altitud (Capítulo 87); la PAO₂ y la velocidad de difusión se reducen. La PaCO₂ es inversamente proporcional a la ventilación alveolar (V̇A) (Capítulo 11): la hiperventilación reduce la PaCO₂ y aumenta la PAO₂ y la difusión; la hipoventilación hace lo contrario. [[K1 s. 77]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d18-rq">
  <h2>Cociente respiratorio: ¿por qué cambia según el alimento?</h2>
  <p class="intro">El cociente respiratorio R es la relación entre la velocidad de producción de CO₂ y la velocidad de consumo de O₂ (<b>R = CO₂ producido / O₂ consumido</b>) y es distinto para la grasa, la proteína y los hidratos de carbono. [[K1 s. 77]]</p>
  <div class="viz">
    <div class="viz-head"><h3>Cociente respiratorio: O₂ consumido, CO₂ producido</h3></div>
    <div data-viz="f18_rq"></div>
    <p class="viz-cap" aria-live="polite">Seleccione un sustrato: se cuentan las moléculas de O₂ que entran en la célula y las de CO₂ que salen para calcular R. La franja inferior muestra cómo R modifica la PAO₂ calculada. [[K1 s. 77–78]]</p>
    <p class="viz-foot">Los valores de R y la reacción de la glucosa son del libro [[K1 s. 77–78]]; en los demás sustratos las fichas son paquetes esquemáticos de 10 O₂ que muestran la relación. La PAO₂ se ha calculado con aire ambiente, con PaCO₂ de 5,3 kPa y con la ecuación del libro [[K1 s. 77]].</p>
  </div>
  <div class="blk-body" style="margin-top:14px">
    <p>R se calcula, para cada sustrato, a partir de la fórmula química de la reacción global del metabolismo aerobio. En la glucosa (C₆H₁₂O₆ + 6 O₂ → 6 CO₂ + 6 H₂O) corresponden seis CO₂ a seis O₂: con una alimentación solo a base de hidratos de carbono, R = 1,0; solo con grasa, 0,7; solo con proteína, 0,9. En la ecuación se usa el valor de una dieta occidental equilibrada, 0,8. [[K1 s. 77–78]]</p>
    <p>Como la PaCO₂ se divide entre R, cuanto menor es R, mayor es el término que se resta y, con la misma PaCO₂, menor es la PAO₂. [[K1 s. 77]]</p>
  </div>
  <div class="note plain" style="margin-top:12px"><b>Nota del Atlas.</b> El libro da para la proteína una R de 0,9; la mayoría de las fuentes de fisiología usan aproximadamente 0,8 para la proteína. Los valores de los hidratos de carbono (1,0) y de la grasa (0,7) no se discuten.</div>
</section>

<section class="wrap blk ders-sec" id="d18-aa">
  <h2>Importancia clínica: el gradiente alvéolo-arterial (A–a)</h2>
  <p class="intro">El gradiente A–a es la diferencia entre la PAO₂ calculada con la EGA y la PaO₂ medida en la gasometría arterial; en la clínica se usa para distinguir la causa de la hipoxemia. [[K1 s. 78]]</p>
  <div class="viz">
    <div class="viz-head"><h3>Distinga la causa de la hipoxemia con el gradiente A–a</h3></div>
    <div data-viz="f18_aa"></div>
    <p class="viz-cap" aria-live="polite">Seleccione un caso o desplace los valores de la gasometría: se calcula el gradiente A–a y se ilumina la rama correspondiente del algoritmo diagnóstico. [[K1 s. 78]]</p>
    <p class="viz-foot">El límite normal, los grupos de causas y las enfermedades de ejemplo son del libro; la PaCO₂ del caso del opioide (9 kPa) es el ejemplo del libro [[K1 s. 78]]. Los demás valores de PaO₂ y la FiO₂ de la mezcla hipóxica (0,14) son ejemplos del atlas; el cálculo se hace a nivel del mar, con R 0,8 [[K1 s. 77]]. Como umbral de «PaCO₂ alta» se ha tomado el límite superior de la normalidad, 6,0 kPa.</p>
  </div>
  <div class="blk-body" style="margin-top:14px">
    <p>En un pulmón normal, la PAO₂ y la PO₂ capilar pulmonar son aproximadamente iguales: antes de que el eritrocito salga del capilar, los dos lados de la barrera se equilibran (Capítulo 10). Aun así, la PaO₂ es siempre inferior a la PAO₂, porque incluso con un acoplamiento V̇/Q̇ perfecto las venas bronquiales y de Tebesio forman un pequeño cortocircuito (shunt) anatómico (Capítulo 14). En el adulto joven sano el gradiente normal es &lt;1,5 kPa; aumenta con la edad porque, en el pulmón que envejece, se deteriora el acoplamiento V̇/Q̇. [[K1 s. 78]]</p>
    <p>Un gradiente aumentado indica que el O₂ del alvéolo no se transfiere por completo a la sangre arterial: desajuste V̇/Q̇ (con diferencia, la causa más frecuente; neumonía, SDRA, atelectasia), cortocircuito derecha-izquierda (malformación arteriovenosa pulmonar, cortocircuito intracardiaco) o trastorno grave de la difusión (fibrosis pulmonar terminal). [[K1 s. 78]]</p>
    <p>Con una mezcla hipóxica (p. ej., un equipo de anestesia averiado) y en la hipoventilación alveolar (obstrucción de la vía aérea, enfermedad neuromuscular, depresión respiratoria por fármacos) el gradiente es normal, porque la FiO₂ baja o la PaCO₂ alta ya se reflejan en la PAO₂ calculada. [[K1 s. 78]]</p>
  </div>
  <div class="note plain" style="margin-top:12px"><b>Nota del Atlas.</b> El límite de 1,5 kPa es para aire ambiente; al aumentar la FiO₂, el gradiente crece incluso en un pulmón normal. En un paciente que recibe una FiO₂ alta no se puede interpretar con este límite.</div>
</section>

<section class="wrap blk ders-sec" id="d18-vent">
  <h2>Importancia clínica: hipoventilación, altitud y límite de la hiperventilación</h2>
  <p class="intro">La V̇A modifica la PAO₂ en los dos sentidos a través de la PaCO₂: la hipoventilación la reduce y la hiperventilación la aumenta, pero solo hasta un límite. [[K1 s. 77–79]]</p>
  <div class="viz">
    <div class="viz-head"><h3>¿Ventilación u O₂? La meseta de la PAO₂</h3></div>
    <div data-viz="f18_ventilasyon"></div>
    <p class="viz-cap" aria-live="polite">Ajuste la V̇A con el control deslizante o seleccione los puntos del libro: arriba, la PaCO₂ desciende a lo largo de la hipérbola; abajo, la PAO₂ se acerca a la meseta. «Comparar» muestra en paralelo los efectos de duplicar la V̇A y de aumentar la FiO₂ a 0,3. [[K1 s. 77–79]]</p>
    <p class="viz-foot">Modelo: PaCO₂ = 5,3 kPa × 5/V̇A; con el metabolismo constante, duplicar la V̇A reduce la PaCO₂ a la mitad [[K1 s. 46–47]]. La V̇A normal de 5 L/min es esquemática; la PAO₂ se calcula con la ecuación del libro [[K1 s. 77]].</p>
  </div>
  <div class="blk-body" style="margin-top:14px">
    <p><b>Sobredosis de opioides.</b> Se traslada inconsciente a un paciente con antecedentes conocidos de consumo de drogas por vía intravenosa tras una sobredosis de opioides: saturación de Hb 91%, PaCO₂ 9 kPa. El opiáceo deprime el centro respiratorio del bulbo, la V̇A disminuye y la PaCO₂ aumenta. Con aire ambiente, según la EGA: PAO₂ = 19,9 − 9/0,8 = 8,6 kPa, que corresponde a una SaO₂ de aproximadamente 91%. [[K1 s. 78]]</p>
    <p><b>Altitud.</b> En altitud la proporción de O₂ del aire es la misma (la FiO₂ no cambia) y la PB desciende: 65 kPa en la meseta del Tíbet, uno de los lugares habitados más elevados del mundo. Si la PaCO₂ se mantuviera en 5,3 kPa, la PAO₂ sería 5,7 kPa; el cortocircuito fisiológico reduce aún más la PaO₂ y se desarrolla una hipoxemia marcada. La hiperventilación, un mecanismo fisiológico importante, reduce la PaCO₂ hasta, por ejemplo, 3,0 kPa y la PAO₂ sube a 8,5 kPa: basta para vivir en altitud, y el precio es una alcalosis respiratoria crónica. [[K1 s. 78–79]]</p>
    <p><b>Límite.</b> La relación entre la V̇A y la PaCO₂ es hiperbólica (Capítulo 11): más allá de un aumento moderado de la V̇A (unos 10 L/min), para reducir un poco más la PaCO₂ hay que aumentar mucho la V̇A y la PAO₂ alcanza una meseta. Por eso administrar O₂ aumenta la PAO₂ (y la PaO₂) mucho más que la hiperventilación (Figura 18.1). [[K1 s. 79]]</p>
  </div>
  <div class="note plain" style="margin-top:12px"><b>Nota del Atlas.</b> Las curvas de FiO₂ 0,3 y 0,4 de la Figura 18.1 del libro quedan por debajo de lo que da su propia ecuación: con una PaCO₂ normal, la ecuación da ≈ 21,9 y 31,4 kPa; fíjese en la forma de las curvas de la figura (la meseta). Además, el eje horizontal de la figura es la ventilación minuto, mientras que los 10 L/min del texto son ventilación alveolar.</div>
</section>

<section class="wrap blk ders-sec" id="d18-p1">
  <h2>En la Part I</h2>
  <p class="intro">Las preguntas MTF de este capítulo se centran sobre todo en los valores numéricos y el sentido de los cambios: los valores de la ecuación (FiO₂ 20,93%, PB 101,325 kPa, PVS 6,3 kPa, R 0,8) y el resultado de 13,3 kPa; la R según los sustratos; si la PAO₂ aumenta o disminuye al variar R, FiO₂, PB y V̇A; el valor normal del gradiente A–a y en qué causas de hipoxemia aumenta; y que en altitud la FiO₂ no cambia. Las preguntas siguientes se han escrito para este atlas; la explicación de cada afirmación remite a su página del libro.</p>
  <div class="viz"><div data-viz="mtf" data-q="fiz18-1"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="fiz18-2"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="fiz18-3"></div></div>
</section>

<section class="wrap blk ders-sec" id="d18-p2">
  <h2>En la Part II (SOE 1)</h2>
  <div class="card soe-soru"><span class="tag basic">Pregunta de apertura · ejemplo</span><p style="margin-top:10px;font-size:18px"><b>«Escriba la ecuación del gas alveolar y explique sus términos. ¿Cómo utilizaría esta ecuación para evaluar a un paciente hipoxémico?»</b></p><p class="small muted" style="margin-top:6px">Pregunta escrita para este atlas, similar a una apertura de SOE 1. Tiempo de preparación: 10 minutos.</p></div>
  <h3 style="margin:18px 0 10px">Esquema de respuesta</h3>
  <ol class="iskelet">
    <li><b>¿Por qué es necesaria?</b> El gradiente alvéolo-capilar de O₂ es uno de los principales determinantes de la velocidad de difusión; la PAO₂ no puede medirse directamente y la EGA la estima a partir de variables fáciles de medir. [[K1 s. 77]]</li>
    <li><b>Ecuación y valores.</b> PAO₂ = FiO₂ × (PB − PVS agua) − PaCO₂/R. En el aire seco, FiO₂ 20,93%; a nivel del mar, PB 101,325 kPa; humidificación completa en la carina y PVS 6,3 kPa; R 0,8. Paciente típico (PaCO₂ 5,3 kPa): 13,3 kPa. [[K1 s. 77–78]]</li>
    <li><b>Tres determinantes.</b> FiO₂ (al aumentar, sube la PAO₂), PB (desciende de forma exponencial en altitud), V̇A (inversamente proporcional a la PaCO₂: la hiperventilación aumenta la PAO₂ y la hipoventilación la reduce). [[K1 s. 77]]</li>
    <li><b>Cociente respiratorio.</b> CO₂ producido / O₂ consumido. Según la reacción de la glucosa, R = 1,0; grasa 0,7; proteína 0,9 (libro); dieta occidental 0,8. [[K1 s. 77–78]]</li>
    <li><b>Gradiente A–a.</b> PAO₂ calculada − PaO₂ medida. Normalmente es pequeño (venas bronquiales y de Tebesio), en el adulto joven &lt;1,5 kPa, y aumenta con la edad. Aumentado: desajuste V̇/Q̇ (lo más frecuente), cortocircuito derecha-izquierda, trastorno grave de la difusión. Normal: mezcla hipóxica, hipoventilación alveolar. [[K1 s. 78]]</li>
    <li><b>Ejemplos clínicos.</b> Sobredosis de opioides: PaCO₂ 9 kPa → PAO₂ 8,6 kPa, A–a normal. Meseta del Tíbet (PB 65 kPa): 5,7 kPa con PaCO₂ de 5,3; con hiperventilación, 8,5 kPa con PaCO₂ de 3,0; el precio es una alcalosis respiratoria crónica. [[K1 s. 78–79]]</li>
    <li><b>Termine con el límite.</b> La relación V̇A–PaCO₂ es hiperbólica: por encima de unos 10 L/min la PAO₂ alcanza una meseta; para aumentar la PAO₂, administrar O₂ es mucho más eficaz que hiperventilar. [[K1 s. 79]]</li>
  </ol>
  <div class="cols" style="margin-top:16px">
    <div class="note"><b>Dibuje.</b> La guía recomienda empezar la respuesta con un diagrama [[S6 s. 11]]. En este caso, lo más útil es dibujar una gráfica con la ventilación alveolar en el eje horizontal y la PAO₂ en el vertical: la curva de FiO₂ 0,21 pasa por 13,3 kPa y se aplana en meseta por debajo del techo de 19,9 kPa; la curva de FiO₂ 0,3 queda por completo por encima. Como segundo dibujo, muestre los escalones desde la PB hasta la PIO₂ (19,9 kPa), la PAO₂ (13,3 kPa) y la PaO₂, marcando el último escalón como gradiente A–a.</div>
    <div class="note plain"><b>Posibles preguntas adicionales.</b> ¿Por qué no puede medirse la PAO₂? ¿Por qué se resta la presión de vapor de agua de la PB? ¿Por qué R cambia con la dieta y cómo afecta a la PAO₂? ¿Por qué el gradiente A–a no es cero y por qué aumenta con la edad? ¿En qué dos causas de hipoxemia el gradiente A–a es normal? ¿Cómo explica la hipoxemia en una sobredosis de opioides? ¿Qué se gana con la hiperventilación en altitud y cuál es su precio? ¿Por qué la ganancia de la hiperventilación es limitada? Todas las respuestas están más arriba. [[K1 s. 77–79]]</div>
  </div>
</section>

<section class="wrap blk ders-sec" id="d18-ozet">
  <h2>Resumen</h2>
  <ul class="ozet">
    <li>La PAO₂ no se mide, se calcula con la EGA; la PaO₂ se mide en la gasometría arterial. [[K1 s. 77–78]]</li>
    <li>PAO₂ = FiO₂ × (PB − PVS agua) − PaCO₂/R. FiO₂ 20,93%, PB 101,325 kPa, PVS 6,3 kPa (humidificación completa en la carina), R 0,8; en el paciente típico la PAO₂ es 13,3 kPa. [[K1 s. 77–78]]</li>
    <li>La PAO₂ la determinan sobre todo la FiO₂, la PB y la ventilación alveolar a través de la PaCO₂. [[K1 s. 77]]</li>
    <li>R = CO₂ producido / O₂ consumido: hidratos de carbono 1,0, proteína 0,9 (valor del libro), grasa 0,7, dieta de tipo occidental 0,8. [[K1 s. 77–78]]</li>
    <li>Gradiente A–a = PAO₂ calculada − PaO₂ medida; en el adulto joven &lt;1,5 kPa, y aumenta con la edad. Aumentado: desajuste V̇/Q̇ (lo más frecuente), cortocircuito derecha-izquierda, trastorno grave de la difusión. Normal: mezcla hipóxica, hipoventilación alveolar. [[K1 s. 78]]</li>
    <li>En la sobredosis de opioides, con PaCO₂ de 9 kPa y PAO₂ de 8,6 kPa, la hipoxemia puede explicarse sin enfermedad pulmonar, con un gradiente A–a normal. [[K1 s. 78]]</li>
    <li>En altitud la FiO₂ es la misma y la PB es baja. Con PB de 65 kPa y PaCO₂ de 5,3 kPa, la PAO₂ es 5,7 kPa; con hiperventilación (PaCO₂ 3,0 kPa), 8,5 kPa; el precio es una alcalosis respiratoria crónica. [[K1 s. 78–79]]</li>
    <li>Cuando la V̇A supera unos 10 L/min, la PAO₂ alcanza una meseta; administrar O₂ aumenta la PAO₂ mucho más que la hiperventilación. [[K1 s. 79]]</li>
  </ul>
  <div data-viz="tamam" data-bolum="18"></div>
  <nav class="ders-gec" aria-label="Entre capítulos">
    <a href="#/dersler/fizyoloji/17">← Capítulo 17 · Aporte y demanda de oxígeno</a>
    <a href="#/dersler/fizyoloji/19">Siguiente: Capítulo 19 · Cascada del oxígeno →</a>
  </nav>
</section>`,
};
