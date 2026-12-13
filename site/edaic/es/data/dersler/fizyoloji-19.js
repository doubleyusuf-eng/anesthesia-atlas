/* Fizyoloji Bölüm 19 · Oksijen kaskadı (K1 İngilizce baskı s. 80–81).
   Ders metni, sorular ve bileşen açıklamaları bu atlas için yazılmıştır; kitaptan metin, tablo ya da şekil kopyalanmaz.
   Her olgusal bilgi K1 sayfa işaretiyle İngilizce özgün sayfaya bağlıdır. Bileşen tarifleri: docs/tasarim/fiz19.md */
VERI.sorular = VERI.sorular || {};
VERI.sorular['fiz19-1'] = {
  no: 1, kok: 'Sobre los escalones de la cascada del oxígeno desde la atmósfera hasta el alvéolo:', kagit: 'Paper A · fisiología, Capítulo 19', kaynak: '[[K1 s. 80–81]]',
  onermeler: [
    { t: 'La caída de la PO₂ en la tráquea se debe a la absorción de oxígeno por la mucosa de la vía aérea.', d: false, n: 'Falso. Este escalón se llama humidificación. Cuando el aire inspirado llega a la carina está totalmente saturado de vapor de agua; a 37 °C los 6,3 kPa de vapor de agua ocupan parte de la presión total y la fracción de O₂ se aplica solo a la presión restante: (101,325 − 6,3) × 20,93% = 19,9 kPa. [[K1 s. 80]]' },
    { t: 'La PO₂ del aire atmosférico seco a nivel del mar es de unos 21,2 kPa.', d: true, n: 'Verdadero. PO₂ = PB × FiO₂ = 101,325 × 20,93% = 21,2 kPa (≈159 mmHg). [[K1 s. 80]]' },
    { t: 'En un paciente que respira aire ambiente, con PaCO₂ de 5,3 kPa y R de 0,8, la PO₂ cae unos 6,6 kPa de la tráquea al alvéolo.', d: true, n: 'Verdadero. En la tráquea 19,9 kPa; en el alvéolo 20,93% × (101,325 − 6,3) − 5,3/0,8 = 13,3 kPa. La diferencia es el término PaCO₂/R de la ecuación del gas alveolar: 5,3/0,8 = 6,6 kPa. [[K1 s. 80–81]]' },
    { t: 'La PO₂ alveolar es independiente de la fracción inspirada de O₂; solo la determinan la presión barométrica y la ventilación alveolar.', d: false, n: 'Falso. La PAO₂ depende sobre todo de tres variables: FiO₂, PB y ventilación alveolar (V̇A). La FiO₂ es directamente un factor multiplicador de la ecuación. [[K1 s. 80]]' },
    { t: 'La presión de vapor saturado del agua a 37 °C es de 6,3 kPa.', d: true, n: 'Verdadero. Este valor se resta de la presión barométrica al calcular la PO₂ tanto en la carina como en el alvéolo. [[K1 s. 80]]' },
  ],
};
VERI.sorular['fiz19-2'] = {
  no: 2, kok: 'Sobre el escalón de PO₂ entre el alvéolo y la arteria sistémica:', kagit: 'Paper A · fisiología, Capítulo 19', kaynak: '[[K1 s. 81]]',
  onermeler: [
    { t: 'En un pulmón normal, la PAO₂ y la PO₂ capilar pulmonar se equilibran en 13,3 kPa y la transferencia de O₂ está limitada por la perfusión.', d: true, n: 'Verdadero. Normalmente hay tiempo suficiente para que el O₂ atraviese la barrera alvéolo-capilar y ambas presiones se equilibran. En este caso la transferencia no la limita la velocidad de difusión, sino la cantidad de sangre que pasa por el capilar (Capítulo 10). [[K1 s. 41, 81]]' },
    { t: 'El cortocircuito fisiológico incluye solo el cortocircuito anatómico; la parte debida al desajuste V̇/Q̇ se cuenta aparte.', d: false, n: 'Falso. La fracción de cortocircuito fisiológico es la suma de los cortocircuitos anatómico y funcional; la parte funcional procede del desajuste V̇/Q̇. [[K1 s. 81]]' },
    { t: 'La circulación bronquial y las venas de Tebesio producen normalmente un pequeño cortocircuito anatómico derecha-izquierda.', d: true, n: 'Verdadero. La mayor parte de la sangre venosa de las vías aéreas de gran calibre drena directamente en las venas pulmonares; una parte de la sangre venosa coronaria drena en las cavidades cardiacas por las venas de Tebesio y la que llega a la aurícula y el ventrículo izquierdos contribuye al cortocircuito. [[K1 s. 64, 81]]' },
    { t: 'Las zonas pulmonares con perfusión relativamente alta respecto a su ventilación no reducen la PaO₂; solo aumentan el espacio muerto.', d: false, n: 'Falso. Estas zonas se comportan como un cortocircuito funcional derecha-izquierda y reducen aún más la PaO₂. Lo que aumenta el espacio muerto alveolar es lo contrario: las zonas con ventilación alta respecto a la perfusión (V̇/Q̇ alto). [[K1 s. 70, 81]]' },
    { t: 'La fracción normal de cortocircuito fisiológico es de aproximadamente el 10–15% del gasto cardiaco.', d: false, n: 'Falso. La fracción normal de cortocircuito fisiológico es del 2–5%; con este cortocircuito, la PaO₂ desciende a 13,0 kPa. [[K1 s. 81]]' },
  ],
};
VERI.sorular['fiz19-3'] = {
  no: 3, kok: 'Sobre la oxigenación tisular y el punto de Pasteur:', kagit: 'Paper A · fisiología, Capítulo 19', kaynak: '[[K1 s. 81]]',
  onermeler: [
    { t: 'En los capilares tisulares la PO₂ se mantiene constante desde el extremo arterial hasta el venoso; la caída solo ocurre en la vénula.', d: false, n: 'Falso. A medida que los tejidos captan O₂, la PO₂ desciende progresivamente desde el extremo arterial del capilar hacia el venoso. [[K1 s. 81]]' },
    { t: 'Parte de la sangre arteriolar pasa directamente a las vénulas por anastomosis arteriovenosas sin entrar en los capilares.', d: true, n: 'Verdadero. Los esfínteres precapilares controlan cuánta sangre entra en cada red capilar; el resto de la sangre evita los capilares. Esta sangre, que elude la superficie de intercambio, no cede O₂ al tejido (Nota del Atlas). [[K1 s. 81]]' },
    { t: 'En el músculo esquelético en ejercicio la PO₂ mitocondrial aumenta, lo que acelera la difusión de O₂ desde el capilar hasta la mitocondria.', d: false, n: 'Falso. Como el consumo de O₂ es alto, la PO₂ mitocondrial desciende mucho. La velocidad de difusión aumenta porque crece el gradiente de presión parcial entre la sangre capilar y la mitocondria. [[K1 s. 81]]' },
    { t: 'Si la PO₂ mitocondrial cae por debajo de un umbral crítico de 0,15–0,3 kPa, el metabolismo anaerobio pasa a predominar en la producción de ATP.', d: true, n: 'Verdadero. La presión de O₂ resulta insuficiente para el metabolismo aerobio; este umbral crítico se llama punto de Pasteur (≈1–2 mmHg). [[K1 s. 81]]' },
    { t: 'A gran altitud solo desciende la PO₂ atmosférica; desde el alvéolo en adelante los escalones se mantienen en sus valores a nivel del mar.', d: false, n: 'Falso. La altitud reduce el punto de partida de la cascada y todos los escalones siguientes quedan por debajo de los del nivel del mar. Por ejemplo, con PB de 65 kPa y PaCO₂ que se mantiene en 5,3 kPa, la PAO₂ es de solo 5,7 kPa. [[K1 s. 78, 81]]' },
  ],
};

const D19_NAV = [
  ['d19-kaskad', 'Cascada'], ['d19-gaz', 'Fase gaseosa'], ['d19-arter', 'Escalón A–a'],
  ['d19-doku', 'Tejido y mitocondria'], ['d19-pasteur', 'Punto de Pasteur'],
  ['d19-p1', 'Part I'], ['d19-p2', 'Part II'], ['d19-ozet', 'Resumen'],
];

SAYFALAR['dersler/fizyoloji/19'] = {
  grup: 'dersler', eyebrow: 'Fisiología · Parte 2 · Fisiología respiratoria · Capítulo 19', baslik: 'Cascada del oxígeno',
  lede: 'La presión parcial del oxígeno desciende escalón a escalón desde la atmósfera hasta la mitocondria. Este capítulo reúne en un solo esquema los temas de los capítulos anteriores: el valor de cada escalón y su causa, el nivel tisular y el metabolismo anaerobio que aparece cuando se altera un escalón (punto de Pasteur). [[K1 s. 80–81]]',
  html: `
<nav class="wrap ders-nav" aria-label="En este capítulo">${D19_NAV.map(([id, ad], i) => `<button type="button" data-scroll="${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="d19-kaskad">
  <h2>Cascada del oxígeno: de la atmósfera a la mitocondria</h2>
  <p class="intro">La <b>cascada del oxígeno</b> es el descenso escalonado de la presión parcial (PO₂) del O₂ a medida que pasa del ambiente a los tejidos: 21,2 kPa en la atmósfera, &lt;5 kPa en la mitocondria. [[K1 s. 80]]</p>
  <div class="viz">
    <div class="viz-head"><h3>De la atmósfera a la mitocondria: escalón a escalón</h3></div>
    <div data-viz="f19_kaskad"></div>
    <p class="viz-cap" aria-live="polite"><b>1 · Atmósfera.</b> A nivel del mar la PB es de 101,325 kPa y la FiO₂ del aire seco es del 20,93%: PO₂ = 101,325 × 20,93% = 21,2 kPa. Este es el punto de partida de la cascada. [[K1 s. 80]]</p>
    <p class="viz-foot">Los valores proceden del libro [[K1 s. 30, 80–81]]; el nivel mitocondrial es esquemático. 1 kPa ≈ 7,5 mmHg.</p>
  </div>
  <div class="blk-body" style="margin-top:14px">
    <p>El destino del O₂ es la mitocondria, porque la vía más eficiente de producción de energía del organismo es el metabolismo aerobio. Es un tema muy frecuente en el examen porque reúne los temas de los capítulos anteriores: una sola pregunta puede abarcar varios contenidos. [[K1 s. 80]]</p>
  </div>
  <div class="note plain" style="margin-top:12px"><b>Nota del Atlas.</b> En la Figura 19.1 del libro, la PO₂ de la sangre venosa es de 6,3 kPa, pero el texto no especifica ningún valor; el atlas usa los 5,3 kPa del Capítulo 8 [[K1 s. 30]]. No confunda los 6,3 kPa con la presión de vapor de agua de la misma página.</div>
</section>

<section class="wrap blk ders-sec" id="d19-gaz">
  <h2>De la atmósfera al alvéolo: vapor de agua y PaCO₂/R</h2>
  <p class="intro">En la fase gaseosa dos factores reducen la PO₂: en la carina el vapor de agua ocupa parte de la presión total (humidificación) y en el alvéolo se resta el término PaCO₂/R de la ecuación del gas alveolar. [[K1 s. 80]]</p>
  <div class="viz">
    <div class="viz-head"><h3>Contribución del O₂ a la presión total</h3></div>
    <div data-viz="f19_pay"></div>
    <p class="viz-cap">En la carina la FiO₂ se aplica solo a la presión que queda al restar la presión de vapor de agua: (101,325 − 6,3) × 20,93% = 19,9 kPa. En el alvéolo, con una PaCO₂ típica (5,3 kPa) y R (0,8): PAO₂ = FiO₂ × (PB − P<sub>VS</sub> agua) − PaCO₂/R = 19,9 − 6,6 = 13,3 kPa. [[K1 s. 80–81]]</p>
    <p class="viz-foot">Esquemático; las longitudes son proporcionales a la presión. Se omiten los demás gases alveolares.</p>
  </div>
  <div class="blk-body" style="margin-top:14px">
    <p>Cuando el aire llega a la carina está totalmente saturado de vapor de agua; la presión de vapor saturado del agua a 37 °C (P<sub>VS</sub> agua) es de 6,3 kPa. [[K1 s. 80]]</p>
    <p>La PAO₂ depende sobre todo de la FiO₂, la PB y la ventilación alveolar (V̇A); la V̇A entra en la ecuación a través de la PaCO₂ (<a href="#/dersler/fizyoloji/18">Capítulo 18</a>). [[K1 s. 80]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d19-arter">
  <h2>Del alvéolo a la arteria: el escalón A–a</h2>
  <p class="intro">El pequeño escalón de PO₂ entre el alvéolo y la arteria sistémica, es decir, el gradiente A–a, se debe a tres factores: difusión, cortocircuito (shunt) y desajuste V̇/Q̇. [[K1 s. 81]]</p>
  <div class="viz">
    <div class="viz-head"><h3>Del alvéolo a la arteria: de 13,3 a 13,0</h3></div>
    <div data-viz="f19_aa"></div>
    <p class="viz-cap" aria-live="polite"><b>1 · Difusión.</b> En el pulmón normal la PO₂ de la sangre se iguala a la PO₂ alveolar antes de que la sangre llegue al final del capilar pulmonar, donde la PO₂ también es de 13,3 kPa. Esta parte del escalón normalmente no existe. [[K1 s. 81]]</p>
    <p class="viz-foot">Los valores normales proceden del libro [[K1 s. 81]]; la división del cortocircuito a partes iguales, del Capítulo 14 [[K1 s. 64]]; los escalones en la enfermedad son esquemáticos.</p>
  </div>
  <div class="blk-body" style="margin-top:14px">
    <p><b>Difusión.</b> Como el equilibrio se completa, la transferencia de O₂ está normalmente <b>limitada por la perfusión</b> (<a href="#/dersler/fizyoloji/10">Capítulo 10</a>). Si la barrera se engrosa o disminuye la superficie alveolar, pasa a estar <b>limitada por la difusión</b>; la PO₂ capilar pulmonar queda un escalón por debajo de la PAO₂. [[K1 s. 81]]</p>
    <p><b>Cortocircuitos.</b> La circulación bronquial y las venas de Tebesio producen normalmente un pequeño cortocircuito anatómico derecha-izquierda (<a href="#/dersler/fizyoloji/14">Capítulo 14</a>). <b>Desajuste V̇/Q̇.</b> Toda zona con perfusión relativamente alta respecto a su ventilación se comporta como un cortocircuito funcional derecha-izquierda y reduce aún más la PaO₂ (<a href="#/dersler/fizyoloji/15">Capítulo 15</a>). [[K1 s. 81]]</p>
    <p>La suma del cortocircuito anatómico y el funcional es el <b>cortocircuito fisiológico</b>: su fracción normal es del 2–5% y la PaO₂ desciende a 13,0 kPa. [[K1 s. 81]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d19-doku">
  <h2>Capilares tisulares y mitocondria</h2>
  <p class="intro">En los capilares tisulares la PO₂ desciende de forma gradual, sin un salto brusco; la PO₂ mitocondrial la determina la actividad metabólica del tejido. [[K1 s. 81]]</p>
  <div class="viz">
    <div class="viz-head"><h3>Lecho tisular: caída a lo largo del capilar, gradiente y flujo</h3></div>
    <div data-viz="f19_doku"></div>
    <p class="viz-cap" aria-live="polite"><b>Reposo.</b> La sangre entra en los capilares a 13,0 kPa; a medida que se cede O₂ a los tejidos, la PO₂ desciende hacia el extremo venoso. La PO₂ mitocondrial es mucho más baja que la de la sangre arterial y existe un gradiente del capilar a la mitocondria. Aumente con el deslizador la actividad metabólica del tejido. [[K1 s. 81]]</p>
    <p class="viz-foot">Salvo los valores de los extremos del capilar y la banda de Pasteur, las magnitudes son esquemáticas [[K1 s. 30, 81]]; el libro no da cifras para el ejercicio.</p>
  </div>
  <div class="blk-body" style="margin-top:14px">
    <p>No toda la sangre arteriolar pasa por los capilares: los <b>esfínteres precapilares</b> controlan la sangre que entra en cada red capilar y el resto fluye directamente a las vénulas por <b>anastomosis arteriovenosas</b>. Según el libro, en el ser humano estas corresponden muy probablemente a lechos capilares dilatados del músculo esquelético. [[K1 s. 81]]</p>
    <p>En el músculo en ejercicio el consumo de O₂ es alto y la PO₂ mitocondrial cae mucho: el gradiente crece y la difusión de O₂ se acelera. Los metabolitos (H⁺, CO₂) también dilatan las arteriolas y aumentan el flujo local y el aporte de O₂. [[K1 s. 81]]</p>
  </div>
  <div class="note plain" style="margin-top:12px"><b>Nota del Atlas.</b> En el ser humano, las anastomosis arteriovenosas anatómicas son más frecuentes en la piel acral (termorregulación); la interpretación del libro describe un flujo que elude funcionalmente los capilares. La sangre que elude los capilares no cede O₂ al tejido.</div>
</section>

<section class="wrap blk ders-sec" id="d19-pasteur">
  <h2>Importancia clínica: punto de Pasteur y metabolismo anaerobio</h2>
  <p class="intro">Si la PO₂ mitocondrial desciende por debajo de un umbral crítico, el <b>punto de Pasteur</b> (0,15–0,3 kPa), ya no queda presión de O₂ suficiente para el metabolismo aerobio y el metabolismo anaerobio pasa a predominar en la producción de ATP. [[K1 s. 81]]</p>
  <div class="viz">
    <div class="viz-head"><h3>Cuando se altera un escalón: la cascada se desplaza hacia abajo</h3></div>
    <div data-viz="f19_bozulma"></div>
    <p class="viz-cap" aria-live="polite"><b>Nivel del mar, pulmón sano.</b> 21,2 → 19,9 → 13,3 → 13,0 kPa; hay gradiente suficiente del capilar a la mitocondria. Elija una situación y observe en qué escalón empieza la alteración y cómo se propaga hacia abajo. [[K1 s. 80–81]]</p>
    <p class="viz-foot">Los valores de PAO₂ de 5,7 / 8,5 / 8,6 kPa son ejemplos del Capítulo 18 [[K1 s. 78]]; el Atlas ha calculado los valores de PO₂ en la atmósfera y en la carina a gran altitud y la PaCO₂ de 5,3 kPa en la neumonía es una suposición. Los escalones inferiores y el «Caso grave» solo indican la dirección.</p>
  </div>
  <div class="blk-body" style="margin-top:14px">
    <p>Para que llegue suficiente O₂ a la mitocondria, la PO₂ de la sangre capilar debe bastar para que el O₂ difunda fácilmente a los tejidos; la sangre capilar bien oxigenada depende a su vez de todos los escalones anteriores. Por eso la alteración de cualquier escalón puede conducir al metabolismo anaerobio. [[K1 s. 81]]</p>
    <p>Ejemplos del libro: la <b>gran altitud</b> reduce el punto de partida y todos los escalones siguientes quedan bajos; la <b>hipoventilación</b> aumenta la PaCO₂ y reduce la PAO₂ (<a href="#/dersler/fizyoloji/18">Capítulo 18</a>); la <b>neumonía</b> reduce la PaO₂ por desajuste V̇/Q̇. [[K1 s. 81]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d19-p1">
  <h2>En Part I</h2>
  <p class="intro">Las preguntas MTF de este capítulo se centran sobre todo en las cifras y en las causas de cada escalón: 21,2 / 19,9 / 13,3 / 13,0 kPa, la presión de vapor saturado del agua a 37 °C (6,3 kPa) y la humidificación completa en la carina, las tres variables determinantes de la PAO₂, las tres causas del escalón A–a, la fracción de cortocircuito fisiológico (2–5%), la caída a lo largo del capilar, los esfínteres precapilares y las anastomosis arteriovenosas, la PO₂ mitocondrial en el ejercicio y el punto de Pasteur (0,15–0,3 kPa). Las preguntas siguientes están escritas para este atlas.</p>
  <div class="viz"><div data-viz="mtf" data-q="fiz19-1"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="fiz19-2"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="fiz19-3"></div></div>
</section>

<section class="wrap blk ders-sec" id="d19-p2">
  <h2>En Part II (SOE 1)</h2>
  <div class="card soe-soru"><span class="tag basic">Pregunta inicial · ejemplo</span><p style="margin-top:10px;font-size:18px"><b>«Dibuje la cascada del oxígeno. Explique por qué la PO₂ desciende en cada escalón, de la atmósfera a la mitocondria. ¿Qué ocurre a nivel celular si se altera un escalón de la cascada?»</b></p><p class="small muted" style="margin-top:6px">Pregunta escrita para este atlas, similar a la pregunta inicial de SOE 1. Tiempo de preparación: 10 minutos.</p></div>
  <h3 style="margin:18px 0 10px">Esquema de respuesta</h3>
  <ol class="iskelet">
    <li><b>Definición.</b> El metabolismo aerobio es la vía energética más eficiente; la PO₂ es de 21,2 kPa en la atmósfera y &lt;5 kPa en la mitocondria. La cascada es el descenso escalonado de la PO₂ a medida que el O₂ pasa del ambiente a los tejidos. [[K1 s. 80]]</li>
    <li><b>Atmósfera y tráquea.</b> PB × FiO₂ = 101,325 × 20,93% = 21,2 kPa. En la carina el aire está totalmente saturado de vapor de agua (6,3 kPa a 37 °C): (101,325 − 6,3) × 20,93% = 19,9 kPa. Este escalón se llama humidificación. [[K1 s. 80]]</li>
    <li><b>Alvéolo.</b> La PAO₂ depende de la FiO₂, la PB y la V̇A. EGA: PAO₂ = FiO₂ × (PB − P<sub>VS</sub> agua) − PaCO₂/R; con PaCO₂ de 5,3 kPa y R de 0,8, 13,3 kPa. Escalón = PaCO₂/R = 6,6 kPa. [[K1 s. 80–81]]</li>
    <li><b>Sangre arterial: escalón A–a.</b> Difusión (normalmente equilibrio en 13,3 kPa, limitada por la perfusión; limitada por la difusión si la barrera es gruesa o la superficie es escasa), cortocircuito anatómico (bronquial, Tebesio), desajuste V̇/Q̇ (cortocircuito funcional). Cortocircuito fisiológico 2–5% → PaO₂ 13,0 kPa. [[K1 s. 81]]</li>
    <li><b>Capilares tisulares.</b> La PO₂ desciende progresivamente del extremo arterial al venoso (venosa ≈5,3 kPa, Capítulo 8). Los esfínteres precapilares controlan la distribución; la sangre restante elude los capilares por anastomosis arteriovenosas. [[K1 s. 30, 81]]</li>
    <li><b>Mitocondria.</b> La PO₂ depende de la actividad metabólica; en el músculo en ejercicio cae mucho, el gradiente crece y la difusión se acelera; el H⁺ y el CO₂ aumentan el flujo por vasodilatación arteriolar. [[K1 s. 81]]</li>
    <li><b>Termine con la conexión clínica.</b> Punto de Pasteur (0,15–0,3 kPa): por debajo predomina el metabolismo anaerobio. La alteración de cualquier escalón puede conducir a ello: altitud (PB de 65 kPa; si la PaCO₂ se mantiene en 5,3 kPa, PAO₂ de 5,7 kPa), hipoventilación (PaCO₂ de 9 kPa → PAO₂ de 8,6 kPa), neumonía (desajuste V̇/Q̇ → desciende la PaO₂). [[K1 s. 78, 81]]</li>
  </ol>
  <div class="cols" style="margin-top:16px">
    <div class="note"><b>Dibuje.</b> La guía recomienda empezar la respuesta con un diagrama [[S6 s. 11]]. El diagrama de esta pregunta es la propia cascada: en el eje vertical la PO₂ (kPa) y en el horizontal las localizaciones. Dibuje los escalones con sus valores (21,2 → 19,9 → 13,3 → 13,3 → 13,0), escriba junto a cada descenso su causa (humidificación, EGA, difusión, cortocircuito fisiológico), después añada una pendiente que baja a 5,3 kPa en los capilares tisulares y, en la parte inferior, la mitocondria. Muestre el punto de Pasteur con una línea discontinua en la base del eje. Si hay tiempo, dibuje la cascada en altitud como una segunda escalera más abajo en el mismo eje.</div>
    <div class="note plain"><b>Posibles preguntas adicionales.</b> ¿Por qué se resta la presión de vapor de agua de la PB y cuánto desciende la PO₂ en la tráquea? ¿Qué variable aumenta el escalón alveolar? ¿Por qué la PaO₂ nunca es igual a la PAO₂? ¿Cuándo está limitada por la difusión la transferencia de O₂? ¿Qué es el cortocircuito fisiológico y cuál es su valor normal? ¿Por qué aumenta la difusión de O₂ en el músculo en ejercicio? ¿Qué es el punto de Pasteur? ¿Qué escalón de la cascada alteran la altitud, la hipoventilación y la neumonía? Todas las respuestas están más arriba. [[K1 s. 78, 80–81]]</div>
  </div>
</section>

<section class="wrap blk ders-sec" id="d19-ozet">
  <h2>Resumen</h2>
  <ul class="ozet">
    <li>Cascada: la PO₂ desciende escalón a escalón desde 21,2 kPa en la atmósfera hasta &lt;5 kPa en la mitocondria; reúne varios temas en una sola pregunta. [[K1 s. 80]]</li>
    <li>Atmósfera: 101,325 × 20,93% = 21,2 kPa. Tráquea: humidificación completa en la carina, P<sub>VS</sub> agua 6,3 kPa (37 °C): (101,325 − 6,3) × 20,93% = 19,9 kPa. [[K1 s. 80]]</li>
    <li>Alvéolo: PAO₂ = FiO₂ × (PB − P<sub>VS</sub> agua) − PaCO₂/R; depende de la FiO₂, la PB y la V̇A; con PaCO₂ de 5,3 kPa y R de 0,8, 13,3 kPa. [[K1 s. 80–81]]</li>
    <li>Arteria: las causas del escalón A–a son la difusión (normalmente limitada por la perfusión), el cortocircuito anatómico (bronquial, Tebesio) y el desajuste V̇/Q̇ (cortocircuito funcional); cortocircuito fisiológico 2–5% → PaO₂ 13,0 kPa. [[K1 s. 81]]</li>
    <li>Capilares tisulares: la PO₂ desciende gradualmente; los esfínteres precapilares controlan la distribución y la sangre restante elude los capilares por anastomosis arteriovenosas. [[K1 s. 81]]</li>
    <li>Mitocondria: la PO₂ depende de la actividad metabólica; en el músculo en ejercicio cae mucho y aumentan el gradiente y la velocidad de difusión; el H⁺ y el CO₂ aumentan el aporte de O₂ por vasodilatación arteriolar. [[K1 s. 81]]</li>
    <li>Punto de Pasteur 0,15–0,3 kPa: por debajo predomina el metabolismo anaerobio en la producción de ATP. La alteración de cualquier escalón (altitud, hipoventilación, neumonía) puede conducir a ello. [[K1 s. 81]]</li>
  </ul>
  <div data-viz="tamam" data-bolum="19"></div>
  <nav class="ders-gec" aria-label="Entre capítulos">
    <a href="#/dersler/fizyoloji/18">← Capítulo 18 · Ecuación del gas alveolar</a>
    <a href="#/dersler/fizyoloji/20">Siguiente: Capítulo 20 · Distensibilidad pulmonar →</a>
  </nav>
</section>`,
};
