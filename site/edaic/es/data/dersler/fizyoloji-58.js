/* Fizyoloji Bölüm 58 · Elektrokardiyogram (K1 İngilizce baskı s. 262–266).
   Ders metni, sorular ve bileşen açıklamaları bu atlas için yazılmıştır; kitaptan metin, tablo ya da şekil kopyalanmaz.
   Her olgusal bilgi K1 sayfa işaretiyle İngilizce özgün sayfaya bağlıdır. */
VERI.sorular = VERI.sorular || {};
VERI.sorular['fiz58-1'] = {
  no: 1, kok: 'Sobre el papel de ECG estándar (25 mm/s) y los intervalos normales del ECG:', kagit: 'Paper A · fisiología, Capítulo 58', kaynak: '[[K1 s. 262]]',
  onermeler: [
    { t: 'Un cuadrado pequeño corresponde a 40 ms y un cuadrado grande a 0,2 s.', d: true, n: 'Verdadero. A 25 mm/s, el cuadrado pequeño de 1 mm equivale a 40 ms; el cuadrado grande, formado por cinco cuadrados pequeños, equivale a 0,2 s. [[K1 s. 262]]' },
    { t: 'En un ritmo regular, si hay 4 cuadrados grandes entre complejos QRS sucesivos, la frecuencia cardíaca es de 60 lpm.', d: false, n: 'Falso. La frecuencia es 300 / 4 = 75 lpm; para 60 lpm se necesitan 5 cuadrados grandes. [[K1 s. 262]]' },
    { t: 'El intervalo PR se mide desde el inicio de la onda P hasta el pico de la onda R.', d: false, n: 'Falso. Por convención se mide desde el inicio de la P hasta el inicio de la onda Q; lo normal es 0,12–0,2 s (3–5 cuadrados pequeños). [[K1 s. 262]]' },
    { t: 'La onda δ del síndrome de Wolff–Parkinson–White acorta el intervalo PR.', d: true, n: 'Verdadero. El bloqueo AV de primer grado, en cambio, alarga el intervalo PR. [[K1 s. 262]]' },
    { t: 'En la calibración del voltaje, +1 mV se representa con una deflexión positiva de 5 mm.', d: false, n: 'Falso. +1 mV es una deflexión positiva de 10 mm. [[K1 s. 262]]' },
  ],
};
VERI.sorular['fiz58-2'] = {
  no: 2, kok: 'Sobre las ondas del ECG y su correlato clínico:', kagit: 'Paper A · fisiología, Capítulo 58', kaynak: '[[K1 s. 262–263]]',
  onermeler: [
    { t: 'En la fibrilación auricular las ondas P aumentan de tamaño y presentan dos picos.', d: false, n: 'Falso. En la FA la despolarización auricular no está coordinada y no hay onda P; en la estenosis mitral, la hipertrofia de la aurícula izquierda se manifiesta con una onda P grande, a veces con dos picos. [[K1 s. 262]]' },
    { t: 'El segmento ST corresponde a la fase de meseta del potencial de acción cardíaco.', d: true, n: 'Verdadero. Es el segmento isoeléctrico que sigue al QRS; desciende en la isquemia y se eleva en el infarto. [[K1 s. 262]]' },
    { t: 'Como la repolarización es más rápida que la despolarización, la onda T es más estrecha que el QRS.', d: false, n: 'Falso. La repolarización no es tan rápida como la despolarización; por eso la onda T es más ancha que el QRS. [[K1 s. 262]]' },
    { t: 'Una onda Q de duración superior a 40 ms (un cuadrado pequeño) es patológica.', d: true, n: 'Verdadero. También es patológica una amplitud superior al 25% de la onda R siguiente; sus causas son la embolia pulmonar (S1Q3T3) y el infarto de miocardio antiguo. [[K1 s. 262]]' },
    { t: 'Un paciente con QTc de 0,48 s tiene mayor tendencia a la taquiarritmia ventricular.', d: true, n: 'Verdadero. El QTc normal es < 0,44 s (11 cuadrados pequeños); un QTc prolongado se asocia a predisposición a taquiarritmias ventriculares. [[K1 s. 263]]' },
  ],
};
VERI.sorular['fiz58-3'] = {
  no: 3, kok: 'Sobre las derivaciones del ECG y el eje cardíaco:', kagit: 'Paper A · fisiología, Capítulo 58', kaynak: '[[K1 s. 263–266]]',
  onermeler: [
    { t: 'Las derivaciones torácicas (precordiales) miran el corazón en el plano coronal.', d: false, n: 'Falso. Las que miran en el plano coronal son las derivaciones de las extremidades y las aumentadas; las torácicas miran el corazón en un corte transversal. [[K1 s. 263]]' },
    { t: 'DIII registra la diferencia de potencial entre los electrodos del brazo izquierdo y la pierna izquierda.', d: true, n: 'Verdadero. DI registra la diferencia entre brazo derecho y brazo izquierdo, y DII entre brazo derecho y pierna izquierda. [[K1 s. 263]]' },
    { t: 'Con DII isoeléctrica, si el QRS de aVL es claramente positivo, el eje cardíaco es +150°.', d: false, n: 'Falso. Los dos ejes perpendiculares a DII son −30° y +150°; si aVL (−30°) es positiva, el eje es −30°, justo dentro de lo normal. [[K1 s. 265–266]]' },
    { t: 'La hipertrofia del ventrículo derecho puede causar desviación del eje a la izquierda.', d: false, n: 'Falso. La hipertrofia del ventrículo derecho produce desviación del eje a la derecha (> +90°); las causas de la desviación del eje a la izquierda (más negativo que −30°) son la hipertrofia del ventrículo izquierdo y el desplazamiento del corazón hacia la izquierda en el embarazo. [[K1 s. 265]]' },
    { t: 'El eje cardíaco normal está entre −30° y +90°.', d: true, n: 'Verdadero. Como la despolarización neta desciende en diagonal desde el nodo SA hacia el vértice, el eje típico es de unos 45°. [[K1 s. 265]]' },
  ],
};

const D58_NAV = [
  ['d58-kagit', 'Papel y frecuencia cardíaca'], ['d58-dalga', 'Ondas e intervalos'], ['d58-qt', 'QT y QTc'],
  ['d58-kaynak', 'Cómo se origina la señal'], ['d58-deriv', 'Derivaciones'], ['d58-qrs', 'Forma del QRS'], ['d58-aks', 'Eje cardíaco'],
  ['d58-p1', 'Part I'], ['d58-p2', 'Part II'], ['d58-ozet', 'Resumen'],
];

SAYFALAR['dersler/fizyoloji/58'] = {
  grup: 'dersler', eyebrow: 'Fisiología · Parte 4 · Capítulo 58', baslik: 'Electrocardiograma',
  lede: 'El ECG es la suma de la actividad eléctrica del corazón registrada con electrodos extracelulares colocados en la superficie del cuerpo. Esta lección no explica el diagnóstico de enfermedades, sino la base eléctrica del ECG normal. [[K1 s. 262]]',
  html: `
<nav class="wrap ders-nav" aria-label="En este capítulo">${D58_NAV.map(([id, ad], i) => `<button type="button" data-scroll="${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="d58-kagit">
  <h2>Papel de ECG y frecuencia cardíaca</h2>
  <p class="intro">Los cuadrados del papel miden tanto el tiempo como el voltaje; en el ritmo regular, la frecuencia cardíaca es 300 dividido por el número de cuadrados grandes entre complejos QRS sucesivos. [[K1 s. 262]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Del número de cuadrados grandes a la frecuencia cardíaca</h3></div>
    <div data-viz="f58_hiz"></div>
    <p class="viz-cap" aria-live="polite"><b>5 cuadrados grandes.</b> R–R = 5 × 0,2 s = 1 s; frecuencia 300 / 5 = 60 lpm. Cambie el intervalo R–R con el deslizador. [[K1 s. 262]]</p>
    <p class="viz-foot">Registro esquemático de DII. La regla rápida solo es válida en ritmo regular y a la velocidad estándar del papel en el Reino Unido (25 mm/s).</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>El papel avanza a 25 mm/s: el cuadrado pequeño de 1 mm equivale a 40 ms y el cuadrado grande, formado por cinco cuadrados pequeños, a 0,2 s. En la calibración del voltaje, +1 mV se registra como una deflexión positiva de 10 mm. [[K1 s. 262]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d58-dalga">
  <h2>ECG normal: ondas, intervalos y sus alteraciones</h2>
  <p class="intro">Cada parte del ECG normal registrado en DII representa un fenómeno eléctrico del corazón. Su duración normal se mide contando cuadrados pequeños. [[K1 s. 262–263]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>ECG normal en DII: toque una parte</h3></div>
    <div data-viz="f58_dalga"></div>
    <p class="viz-cap" aria-live="polite"><b>Onda P.</b> Despolarización auricular; duración &lt; 100 ms (&lt; 2,5 cuadrados pequeños). Al elegir «Alteración» se dibuja un ejemplo clínico. [[K1 s. 262]]</p>
    <p class="viz-foot">Dibujo esquemático; las duraciones normales proceden del libro y la forma de los ejemplos de alteración es representativa.</p>
  </div>
  <div class="tbl-wrap" style="margin-top:16px"><table class="tbl">
    <thead><tr><th>Parte</th><th>Qué muestra · normal</th><th>Alteración</th></tr></thead>
    <tbody>
      <tr><td><b>Onda P</b></td><td>Despolarización auricular; <b>&lt; 100 ms (&lt; 2,5 cp)</b></td><td>Ausente en la fibrilación auricular; grande, a veces con dos picos, en la estenosis mitral (hipertrofia de la aurícula izquierda)</td></tr>
      <tr><td><b>Intervalo PR</b></td><td>Retraso del nodo AV; del inicio de la P al inicio de la Q (no de la R); <b>0,12–0,2 s (3–5 cp)</b></td><td>Largo: bloqueo AV de primer grado; corto: onda δ del síndrome de WPW</td></tr>
      <tr><td><b>QRS</b></td><td>Despolarización ventricular y su propagación; <b>&lt; 0,12 s (3 cp)</b></td><td>Ancho: bloqueo de rama derecha o izquierda. Q patológica (&gt; 40 ms o &gt; 25% de la R): embolia pulmonar (S1Q3T3 clásico), infarto de miocardio antiguo</td></tr>
      <tr><td><b>Segmento ST</b></td><td>Segmento isoeléctrico tras el QRS; meseta del potencial de acción; <b>isoeléctrico</b></td><td>Descenso en la isquemia, elevación en el infarto</td></tr>
      <tr><td><b>Onda T</b></td><td>Repolarización ventricular; <b>más ancha que el QRS</b></td><td>Invertida en la isquemia ventricular</td></tr>
      <tr><td><b>Intervalo QT</b></td><td>Del inicio de la despolarización ventricular al final de la repolarización; <b>QTc &lt; 0,44 s (11 cp)</b></td><td>QTc largo: tendencia a taquiarritmia ventricular</td></tr>
    </tbody>
  </table></div>
  <p class="small muted" style="margin-top:8px">cp: cuadrado pequeño (40 ms). [[K1 s. 262–263]]</p>
  <div class="blk-body" style="margin-top:12px">
    <p>Como la masa muscular de las aurículas es menor que la de los ventrículos, la onda P es más pequeña que el QRS. Como la repolarización no es tan rápida como la despolarización, la onda T es más ancha que el QRS. [[K1 s. 262]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d58-qt">
  <h2>Intervalo QT y QTc</h2>
  <p class="intro">El QT es la duración del potencial de acción cardíaco; como el potencial de acción se acorta al aumentar la frecuencia cardíaca, el QT se corrige de forma rutinaria según la frecuencia (QTc). [[K1 s. 262–263]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Fórmula de Bazett: QT y QTc al cambiar la frecuencia</h3></div>
    <div data-viz="f58_qtc"></div>
    <p class="viz-cap" aria-live="polite"><b>60 lpm.</b> R–R = 1 s, QT = 0,40 s → QTc = 0,40 / √1 = 0,40 s: normal (&lt; 0,44 s). Cambie la frecuencia y el QT. [[K1 s. 262–263]]</p>
    <p class="viz-foot">Modelo: el acortamiento del QT al aumentar la frecuencia es ilustrativo; el libro solo da la fórmula y el límite de 0,44 s.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>La corrección más habitual es la fórmula de Bazett: QTc = QT / √(R–R), donde R–R es el tiempo entre ondas R sucesivas. El QTc normal es &lt; 0,44 s, es decir, 11 cuadrados pequeños; un QTc prolongado implica predisposición a taquiarritmias ventriculares. El acortamiento del potencial de acción al aumentar la frecuencia cardíaca se explicó en el Capítulo 57. [[K1 s. 262–263]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d58-kaynak">
  <h2>¿Cómo se origina la señal del ECG?</h2>
  <p class="intro">Cuando los miocitos se despolarizan y luego se repolarizan de forma coordinada, cambia el campo eléctrico alrededor del corazón; el ECG registra ese cambio desde la piel. [[K1 s. 263]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>La onda que avanza por la membrana y lo que ve el electrodo</h3></div>
    <div data-viz="f58_kaynak"></div>
    <p class="viz-cap" aria-live="polite"><b>Reposo.</b> El exterior de la membrana es positivo respecto al interior. Pulse «Reproducir». [[K1 s. 263]]</p>
    <p class="viz-foot">Esquemático; los signos de carga, el número de células y los voltajes son representativos.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>En el potencial de acción, el exterior de la membrana se vuelve negativo respecto al interior y luego recupera la positividad de reposo (Capítulos 51 y 52). Cada cambio de polaridad genera corrientes locales, que se conducen desde el líquido extracelular hasta la piel. Un observador situado fuera de la célula ve pasar por la membrana primero una onda de despolarización y luego una de repolarización; en el ECG, los electrodos «exploradores» situados en puntos concretos desempeñan esa función y miden los pequeños cambios de voltaje en la superficie de la piel. [[K1 s. 263]]</p>
    <p>El voltaje generado por un solo miocito es demasiado pequeño para medirse desde la piel. La señal se ve porque muchos miocitos se despolarizan a la vez y sus señales se suman; el voltaje es proporcional al número de células que se despolarizan simultáneamente. Esa es la razón de que el QRS sea mayor que la P. [[K1 s. 263]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d58-deriv">
  <h2>¿Qué es una derivación?</h2>
  <p class="intro">Una derivación es la diferencia de potencial entre pares de electrodos situados en distintas zonas del cuerpo; cada derivación mira la actividad eléctrica del corazón desde un ángulo distinto. [[K1 s. 263]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>12 derivaciones: pares de electrodos y plano de visión</h3></div>
    <div data-viz="f58_deriv"></div>
    <p class="viz-cap" aria-live="polite"><b>DI.</b> Diferencia entre los electrodos del brazo derecho y el brazo izquierdo; su dirección es 0°. Toque una derivación. [[K1 s. 263, 265]]</p>
    <p class="viz-foot">Esquemático; la posición de los electrodos torácicos es representativa.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>Las <b>derivaciones de las extremidades</b> usan los electrodos del brazo derecho, el brazo izquierdo y la pierna izquierda: DI es la diferencia brazo derecho–brazo izquierdo, DII brazo derecho–pierna izquierda y DIII brazo izquierdo–pierna izquierda. Las <b>derivaciones aumentadas de las extremidades</b> (aVR, aVL, aVF) se derivan de los mismos tres electrodos y aportan ángulos adicionales; por ejemplo, aVF es la diferencia entre el electrodo de la pierna izquierda y el promedio de los dos electrodos de los brazos. [[K1 s. 263]]</p>
    <p>Las seis <b>derivaciones torácicas (precordiales)</b> (V1–V6) miden la diferencia entre el electrodo torácico y el promedio de los tres electrodos de las extremidades. Las derivaciones de las extremidades y las aumentadas miran el corazón en el plano coronal y las torácicas en un corte transversal; estas dos vistas hacen del ECG de 12 derivaciones una herramienta diagnóstica. [[K1 s. 263]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d58-qrs">
  <h2>Forma del complejo QRS</h2>
  <p class="intro">Si la corriente neta fluye hacia el electrodo, se registra una deflexión positiva; si se aleja de él, una negativa; Q, R y S son los cambios de dirección de la onda de despolarización ventricular. [[K1 s. 264]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Despolarización ventricular en DII, paso a paso</h3></div>
    <div data-viz="f58_qrs"></div>
    <p class="viz-cap" aria-live="polite"><b>1 · Tabique.</b> El tabique se despolariza de izquierda a derecha; la corriente neta se aleja del electrodo DII: pequeña onda Q negativa. Pulse «Siguiente». [[K1 s. 264–265]]</p>
    <p class="viz-foot">Esquemático; no se muestra la despolarización auricular y las amplitudes son representativas.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>La onda de despolarización comienza en el nodo SA y se propaga por las aurículas hasta el nodo AV. En el tabique, mientras la onda avanza hacia el vértice, los miocitos se despolarizan de izquierda a derecha; por último, la onda se propaga desde el vértice hacia las bases ventriculares. El electrodo (aquí DII) mide el cambio de potencial a lo largo de este recorrido; el resultado en DII es una Q pequeña, una R grande y una S pequeña. [[K1 s. 264]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d58-aks">
  <h2>Eje cardíaco</h2>
  <p class="intro">El eje cardíaco es la dirección neta (el vector) de la onda de despolarización; se determina con las seis derivaciones de las extremidades y aumentadas que miran el corazón en el plano coronal. [[K1 s. 264–265]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Gire el eje: QRS en seis derivaciones</h3></div>
    <div data-viz="f58_aks"></div>
    <p class="viz-cap" aria-live="polite"><b>+45°: eje normal</b> (entre −30° y +90°). Arrastre la flecha o elija un ejemplo. [[K1 s. 265]]</p>
    <p class="viz-foot">Modelo: el QRS neto de cada derivación se dibuja como la proyección del vector del eje sobre la dirección de esa derivación.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>Como la masa ventricular es grande, la despolarización neta desciende normalmente en diagonal desde el nodo SA hacia el vértice; el eje típico es de unos 45°. Un eje más negativo que −30° es <b>desviación del eje a la izquierda</b>: hipertrofia del ventrículo izquierdo o desplazamiento del corazón hacia la izquierda en el embarazo. Un eje mayor que +90° es <b>desviación del eje a la derecha</b>: hipertrofia del ventrículo derecho. [[K1 s. 264–265]]</p>
    <p>El eje se estima a partir de los QRS de DI, DII, DIII, aVF y aVL: busque la <b>derivación isoeléctrica</b>, cuyo QRS tiene deflexiones positiva y negativa iguales; el eje es perpendicular a ella. Por ejemplo, si DII (+60°) es isoeléctrica, el eje es −30° o +150°. Si aVL (−30°) es claramente positiva, el eje es −30°, justo dentro de lo normal; si es claramente negativa, es +150° y el libro lo llama desviación extrema del eje a la derecha. [[K1 s. 265–266]]</p>
  </div>
  <div class="note plain" style="margin-top:12px"><b>Nota del Atlas.</b> En la figura del eje del libro la derivación de +90° aparece como «aVL», y en el texto aVF aparece como «−30°»; lo correcto es aVF +90° y aVL −30°. El ejemplo del libro también se resuelve con aVL.</div>
  <div class="note plain" style="margin-top:12px"><b>Nota del Atlas.</b> En la mayoría de las clasificaciones, +150° es desviación del eje a la derecha; el nombre «desviación extrema del eje» se reserva para los ejes entre −90° y ±180°.</div>
</section>

<section class="wrap blk ders-sec" id="d58-p1">
  <h2>En la Part I</h2>
  <p class="intro">Las preguntas MTF abarcan la calibración del papel y el cálculo de la frecuencia, el significado de las ondas y sus duraciones normales (P, PR, QRS, QTc), la Q patológica, los cambios del ST y de la T, la fórmula de Bazett, los pares de electrodos y los planos de las derivaciones, el eje normal y las causas de su desviación. Las preguntas siguientes se han escrito para este atlas.</p>
  <div class="viz"><div data-viz="mtf" data-q="fiz58-1"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="fiz58-2"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="fiz58-3"></div></div>
</section>

<section class="wrap blk ders-sec" id="d58-p2">
  <h2>En la Part II (SOE 1)</h2>
  <div class="card soe-soru"><span class="tag basic">Pregunta de apertura · ejemplo</span><p style="margin-top:10px;font-size:18px"><b>«Dibuje un ECG normal en DII y explique cada una de sus partes. ¿Cómo genera una señal en la piel la actividad eléctrica del corazón y cómo se halla el eje cardíaco?»</b></p><p class="small muted" style="margin-top:6px">Pregunta escrita para este atlas, similar a la apertura de un SOE 1. Tiempo de preparación: 10 minutos.</p></div>
  <h3 style="margin:18px 0 10px">Esquema de respuesta</h3>
  <ol class="iskelet">
    <li><b>Definición y papel.</b> Suma de la actividad eléctrica del corazón registrada con electrodos de superficie; a 25 mm/s, el cuadrado pequeño es 40 ms y el grande 0,2 s, 1 mV = 10 mm; frecuencia = 300 / cuadrados grandes. [[K1 s. 262]]</li>
    <li><b>Ondas.</b> P &lt; 100 ms; PR 0,12–0,2 s (retraso del nodo AV); QRS &lt; 0,12 s; ST isoeléctrico, meseta; T repolarización, más ancha que el QRS; QTc &lt; 0,44 s. Dé un ejemplo de alteración de cada una. [[K1 s. 262–263]]</li>
    <li><b>QTc.</b> El QT es la duración del potencial de acción y se acorta al aumentar la frecuencia cardíaca; Bazett: QT / √(R–R). QTc largo: tendencia a taquiarritmia ventricular. [[K1 s. 262–263]]</li>
    <li><b>Origen de la señal.</b> Cambio de polaridad de la membrana → corrientes locales → del líquido extracelular a la piel; electrodos exploradores; se suman las señales simultáneas de muchas células, y la amplitud es proporcional al número de células (QRS &gt; P). [[K1 s. 263]]</li>
    <li><b>Derivaciones.</b> DI, DII, DIII y aVR, aVL, aVF en el plano coronal; V1–V6 entre el electrodo torácico y el promedio de los tres electrodos de las extremidades, en el corte transversal. [[K1 s. 263]]</li>
    <li><b>Forma del QRS.</b> Tabique de izquierda a derecha → Q; masa ventricular hacia el electrodo → R; hacia las bases → vuelta a cero; base del ventrículo izquierdo → S. [[K1 s. 264]]</li>
    <li><b>Eje.</b> Normal entre −30° y +90°; desviación a la izquierda: HVI, embarazo; desviación a la derecha: HVD. Perpendicular a la derivación isoeléctrica; ejemplo: DII isoeléctrica → −30° o +150°, se decide con aVL. [[K1 s. 265–266]]</li>
  </ol>
  <div class="cols" style="margin-top:16px">
    <div class="note"><b>Dibuje.</b> La guía recomienda empezar la respuesta con un diagrama [[S6 s. 11]]. Dibuje un complejo de DII sobre una cuadrícula y marque P, PR, QRS, ST, T y QT con sus duraciones. Añada al lado el círculo del sistema hexaxial con los ángulos de las seis derivaciones de las extremidades (DI 0°, DII +60°, DIII +120°, aVF +90°, aVL −30°, aVR −150°) y sombree el rango normal del eje. [[K1 s. 262–265]]</div>
    <div class="note plain"><b>Posibles preguntas adicionales.</b> ¿Por qué el QRS es mayor que la P y la T más ancha que el QRS? ¿Por qué el PR se mide hasta el inicio de la Q? ¿Cómo se forma la onda Q y cuándo es patológica? ¿Por qué se corrige el QT? ¿Cuál es la referencia de las derivaciones torácicas? ¿Cómo se halla el eje a partir de la derivación isoeléctrica? Todas las respuestas están en las secciones anteriores. [[K1 s. 262–266]]</div>
  </div>
</section>

<section class="wrap blk ders-sec" id="d58-ozet">
  <h2>Resumen</h2>
  <ul class="ozet">
    <li>Papel de ECG (25 mm/s): cuadrado pequeño 40 ms, cuadrado grande 0,2 s, 1 mV = 10 mm; en ritmo regular, frecuencia = 300 / número de cuadrados grandes. [[K1 s. 262]]</li>
    <li>La onda P representa la despolarización auricular, el QRS la despolarización ventricular y la onda T la repolarización ventricular; PR es el retraso del nodo AV y ST la fase de meseta. [[K1 s. 262]]</li>
    <li>Límites normales: P &lt; 100 ms, PR 0,12–0,2 s, QRS &lt; 0,12 s, QTc &lt; 0,44 s; Q patológica &gt; 40 ms o &gt; 25% de la R. [[K1 s. 262–263]]</li>
    <li>QTc = QT / √(R–R) (Bazett); un QTc largo crea predisposición a taquiarritmia ventricular. [[K1 s. 262–263]]</li>
    <li>La señal registrada en la piel es la suma de los cambios de polaridad simultáneos de muchos miocitos. La amplitud aumenta con el número de células que cambian de polaridad a la vez. [[K1 s. 263]]</li>
    <li>Las seis derivaciones de las extremidades y aumentadas miran en el plano coronal, y las seis torácicas en el corte transversal. [[K1 s. 263]]</li>
    <li>La corriente neta hacia el electrodo da una deflexión positiva: el tabique forma la Q, la masa ventricular la R y la base del ventrículo izquierdo la S. [[K1 s. 264]]</li>
    <li>Eje normal entre −30° y +90°; el eje es perpendicular a la derivación isoeléctrica. [[K1 s. 265]]</li>
  </ul>
  <div data-viz="tamam" data-bolum="58"></div>
  <nav class="ders-gec" aria-label="Entre capítulos">
    <a href="#/dersler/fizyoloji/57">← Capítulo 57 · Músculo cardíaco</a>
    <a href="#/dersler/fizyoloji/59">Siguiente: Capítulo 59 · Sistema nervioso autónomo →</a>
  </nav>
</section>`,
};
