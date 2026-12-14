VERI.sorular = VERI.sorular || {};
(function () {
  'use strict';
  const soru = (no, kok, kaynak, satirlar) => ({
    no, kok, kagit: 'Paper A · Física', kaynak,
    onermeler: satirlar.map(([t, d, n]) => ({ t, d, n })),
  });
  VERI.sorular['fk28-1'] = soru(1, 'Exprese las unidades del SI en unidades básicas.', '[[K6 s. 446–448]]', [
    ['La unidad de fuerza puede escribirse como kg·m·s⁻².', true, 'El newton combina las unidades de masa y de aceleración. [[K6 s. 447]]'],
    ['La unidad de la intensidad del campo magnético es A·m⁻².', false, 'La intensidad de campo se mide en A·m⁻¹ y la densidad de corriente, en A·m⁻². [[K6 s. 447]]'],
    ['El julio es igual al newton metro.', true, 'La unidad de trabajo también se escribe N·m. [[K6 s. 446–447]]'],
    ['La candela es una unidad derivada.', false, 'La intensidad luminosa es una de las siete magnitudes básicas y su unidad es la candela. [[K6 s. 446]]'],
    ['La frecuencia y la actividad de un radionúclido se expresan igual en unidades básicas.', true, 'Tanto el hercio como el becquerel se expresan como s⁻¹. [[K6 s. 447]]'],
  ]);
  VERI.sorular['fk28-2'] = soru(2, 'Valore las conversiones empleadas en los cálculos con gases.', '[[K6 s. 448–449]]', [
    ['Un milimol equivale a 1000 moles.', false, 'El prefijo mili indica una milésima, por lo que 1 mmol = 0,001 mol. [[K6 s. 448–449]]'],
    ['1 kPa equivale aproximadamente a 7,5 mmHg.', true, 'La conversión que da el libro para la presión parcial es 1 kPa = 7,5 mmHg. [[K6 s. 449]]'],
    ['Un litro es igual a un metro cúbico.', false, 'Un litro es una milésima de metro cúbico. [[K6 s. 449]]'],
    ['En los cálculos con gases, la temperatura debe expresarse en kelvin.', true, 'El valor en kelvin se obtiene sumando 273,15 a la temperatura en grados Celsius. [[K6 s. 449]]'],
    ['El prefijo «m» (minúscula) significa mega.', false, 'Mega se escribe con M mayúscula y mili, con m minúscula. [[K6 s. 448]]'],
  ]);
  VERI.sorular['fk28-3'] = soru(3, 'Lea los símbolos empleados en la fisiología respiratoria.', '[[K6 s. 450–451]]', [
    ['El símbolo secundario A indica sangre arterial.', false, 'La A mayúscula indica el alvéolo y la a minúscula, la sangre arterial. [[K6 s. 450]]'],
    ['Q indica el volumen de sangre.', true, 'Entre los símbolos primarios, Q indica el volumen de sangre y V, el volumen de gas. [[K6 s. 450–451]]'],
    ['Un punto sobre el símbolo del volumen indica flujo.', true, 'El punto indica la derivada respecto al tiempo: el cambio del volumen con el tiempo es el flujo. [[K6 s. 450]]'],
    ['ET indica el final de la espiración.', true, 'ET es uno de los símbolos secundarios que indican la localización del gas o la fase respiratoria en la que se toma la muestra. [[K6 s. 450–451]]'],
    ['c′ indica el final del capilar.', true, 'La marca que sigue a la letra c, que designa el capilar, indica su extremo final. [[K6 s. 450–451]]'],
  ]);

  const nav = [['sabit','Constantes físicas'], ['birim','Unidades del SI'], ['onek','Prefijos'], ['gaz','Cálculos con gases'], ['simge','Símbolos respiratorios'], ['p1','Part I'], ['p2','Part II'], ['ozet','Resumen']];
  function tablo(basliklar, satirlar, sayfa) {
    return '<table class="fk28-tablo"><thead><tr>' + basliklar.map(b => '<th scope="col">'+b+'</th>').join('') +
      '</tr></thead><tbody>' + satirlar.map(([ad, bilgi, s]) => '<tr><th scope="row">'+ad+'</th><td>'+bilgi+' [[K6 s. '+(s || sayfa)+']]</td></tr>').join('') + '</tbody></table>';
  }
  const sabitler = tablo(['Constante y símbolo','Valor empleado en este capítulo'], [
    ['Pi · π','3,1415927'], ['Constante de Planck · h','6,626 × 10⁻³⁴ J·s'], ['Velocidad de la luz · c','2,998 × 10⁸ m·s⁻¹'],
    ['Aceleración de la gravedad · g','9,81 m·s⁻²'], ['Magnitud de la carga del electrón · e','1,602 × 10⁻¹⁹ C'],
    ['Constante de Stefan–Boltzmann · σ','5,670 × 10⁻⁸ W·m⁻²·K⁻⁴'], ['Número de Avogadro · N<sub>A</sub>','6,022 × 10²³ mol⁻¹'],
    ['Constante universal de los gases · R','8,314 J·mol⁻¹·K⁻¹'],
  ], 445);
  const temel = tablo(['Magnitud básica','Unidad y símbolo'], [
    ['Longitud','metro (m)'], ['Masa','kilogramo (kg)'], ['Tiempo','segundo (s)'], ['Cantidad de sustancia','mol (mol)'],
    ['Temperatura termodinámica','kelvin (K)'], ['Corriente eléctrica','amperio (A)'], ['Intensidad luminosa','candela (cd)'],
  ], 446);
  const turetilen = tablo(['Magnitud derivada','Expresión en unidades básicas'], [
    ['Área','metro cuadrado (m²)'], ['Volumen','metro cúbico (m³)'], ['Rapidez y velocidad','metro por segundo (m·s⁻¹)'],
    ['Aceleración','metro por segundo al cuadrado (m·s⁻²)'], ['Número de onda','metro inverso (m⁻¹)',447],
    ['Densidad de masa','kilogramo por metro cúbico (kg·m⁻³)',447], ['Densidad de corriente','amperio por metro cuadrado (A·m⁻²)',447],
    ['Intensidad del campo magnético','amperio por metro (A·m⁻¹)',447],
  ], 446);
  const ozel = tablo(['Magnitud medida','Nombre especial, símbolo y unidades equivalentes del SI'], [
    ['Frecuencia','hercio · Hz = s⁻¹'], ['Fuerza','newton · N = kg·m·s⁻²'],
    ['Presión y tensión mecánica','pascal · Pa = N·m⁻² = m⁻¹·kg·s⁻²'], ['Energía, trabajo y cantidad de calor','julio · J = N·m = m²·kg·s⁻²'],
    ['Potencia y flujo radiante','vatio · W = J·s⁻¹ = m²·kg·s⁻³'], ['Carga eléctrica (cantidad de electricidad)','culombio · C = s·A'],
    ['Diferencia de potencial y fuerza electromotriz','voltio · V = W·A⁻¹ = m²·kg·s⁻³·A⁻¹'],
    ['Capacidad eléctrica','faradio · F = C·V⁻¹ = m⁻²·kg⁻¹·s⁴·A²'], ['Resistencia eléctrica','ohmio · Ω = V·A⁻¹ = m²·kg·s⁻³·A⁻²'],
    ['Conductancia eléctrica','siemens · S = A·V⁻¹ = m⁻²·kg⁻¹·s³·A²'],
    ['Flujo magnético','weber · Wb = V·s = m²·kg·s⁻²·A⁻¹'], ['Densidad de flujo magnético','tesla · T = Wb·m⁻² = kg·s⁻²·A⁻¹'],
    ['Inductancia','henrio · H = Wb·A⁻¹ = m²·kg·s⁻²·A⁻²'], ['Temperatura Celsius','grado Celsius · °C (la unidad básica de temperatura es K)'],
    ['Actividad de un radionúclido','becquerel · Bq = s⁻¹'], ['Dosis absorbida, energía específica transmitida y kerma','gray · Gy = J·kg⁻¹ = m²·s⁻²'],
    ['Equivalente de dosis','sievert · Sv = J·kg⁻¹ = m²·s⁻²','447–448'],
  ], 447);
  const onekler = tablo(['Submúltiplo','Múltiplo'], [
    ['atto (a) · 10⁻¹⁸','exa (E) · 10¹⁸','448–449'], ['femto (f) · 10⁻¹⁵','peta (P) · 10¹⁵','448–449'],
    ['pico (p) · 10⁻¹²','tera (T) · 10¹²'], ['nano (n) · 10⁻⁹','giga (G) · 10⁹'],
    ['micro (μ) · 10⁻⁶','mega (M) · 10⁶'], ['mili (m) · 10⁻³','kilo (k) · 10³'],
  ], 448);
  const gaz = tablo(['Magnitud en los cálculos con gases','¿Cómo elegimos la unidad?'], [
    ['Presión · P','La unidad del SI es Pa = N·m⁻² = m⁻¹·kg·s⁻² y la presión se expresa con frecuencia en kPa.'],
    ['Presión parcial · P<sub>gas</sub>','En gases y líquidos se emplean las mismas unidades de presión. Es habitual expresar la presión en mmHg.'],
    ['Temperatura · T','En los cálculos se usa siempre el kelvin. [[K6 s. 449]] T(K) = T(°C) + 273,15.'],
    ['Volumen · V','Aunque la unidad del SI es el m³, el litro es de uso común. [[K6 s. 449]] 1 L = 0,001 m³.'],
    ['Cantidad de sustancia · n','En lugar del mol suele usarse el milimol. [[K6 s. 449]] 1 mmol = 0,001 mol.'],
    ['Masa · m','1 kg = 1000 g.'],
  ], 449);
  const simgeler = tablo(['Función en la notación','¿Cómo se leen los símbolos?'], [
    ['Primario · variable (cursiva)','<i>C</i> contenido de gas en la sangre, <i>F</i> concentración fraccional, <i>P</i> presión o presión parcial, <i>Q</i> volumen de sangre.'],
    ['Primario · saturación y volumen de gas','<i>S</i> saturación de oxígeno de la hemoglobina, <i>V</i> volumen de gas.',451],
    ['Secundario · gas (letra mayúscula)','A alveolar, B barométrica (presión atmosférica), E gas espirado, I gas inspirado.'],
    ['Secundario · fase de la respiración','T corriente, ET final de la espiración.',451],
    ['Secundario · líquido (letra minúscula)','a arterial, c capilar, v venosa.'],
    ['Terciario · compuesto','CO monóxido de carbono, CO₂ dióxido de carbono, O₂ oxígeno.'],
    ['Punto superior · derivada temporal','V̇ indica el cambio del volumen con el tiempo, es decir, el flujo.'],
    ['Barra superior · mixta o media','v̄ indica una muestra venosa mixta.',451],
    ['′ a la derecha · final','c′ indica el extremo final del capilar.',451],
  ], 450);
  SAYFALAR['dersler/fizik/28'] = {
    grup:'dersler', eyebrow:'Física · Capítulo 28', baslik:'Magnitudes físicas y unidades del SI',
    lede:'Al leer una medición de gases, el símbolo indica qué se mide y dónde, y la unidad, en qué escala se da el valor. [[K6 s. 449–450]]',
    html:`
<nav class="wrap ders-nav" aria-label="En este capítulo">${nav.map(([id,ad]) => '<button type="button" data-scroll="fk28-'+id+'">'+ad+'</button>').join('')}</nav>
<section class="wrap blk ders-sec" id="fk28-sabit"><h2>Valor y unidad de una constante</h2>
<p class="intro">Al usar constantes físicas, lea el número junto con su unidad. [[K6 s. 445]]</p>
<div class="viz"><div class="viz-head"><h3>¿Cuántos diámetros se recorren en una vuelta?</h3></div><div data-viz="fk28_sabit"></div><p class="viz-cap" aria-live="polite">Cuando se completa una vuelta, compare la huella en el suelo con el diámetro de la rueda. [[K6 s. 445]]</p></div>
${sabitler}
<div class="note plain"><b>Nota del Atlas.</b> El libro incluye la aceleración de la gravedad entre las constantes que no cambian. [[K6 s. 445]] La aceleración de la gravedad local varía según el lugar y 9,81 m·s⁻² es un valor aproximado. [[K6 s. 445]]</div></section>
<section class="wrap blk ders-sec" id="fk28-birim"><h2>De las unidades básicas a las derivadas</h2>
<p class="intro">El SI (<i>Système international d’unités</i>), desarrollado para simplificar y unificar los distintos sistemas de medida, se basa en siete magnitudes básicas. [[K6 s. 446]]</p>
<div class="viz"><div class="viz-head"><h3>Pistón con la misma fuerza y distintos valores de área y recorrido</h3></div><div data-viz="fk28_birim"></div><p class="viz-cap" aria-live="polite">Observe cómo, con fuerza constante, el área modifica la presión y el recorrido modifica el trabajo. [[K6 s. 447]]</p></div>
<p>Todas las demás unidades pueden escribirse como combinación de unidades básicas. [[K6 s. 446]] La unidad de energía toma su nombre del científico inglés James Prescott Joule y equivale al producto del newton, unidad derivada, por el metro, unidad básica. [[K6 s. 446]]</p>
<h3>¿Qué magnitudes se consideran básicas?</h3>${temel}
<h3>Derivación sin usar un nombre especial</h3><p>Al multiplicar el metro por sí mismo se obtiene la unidad de área y, al multiplicar una vez más por el metro, la de volumen. [[K6 s. 446]] Si se divide esa misma longitud entre un tiempo, el resultado está en unidades de velocidad. [[K6 s. 446]]</p>${turetilen}
<h3>Desglose de las unidades con nombre especial</h3><p>Lea la tabla en los dos sentidos: de la magnitud al símbolo para reconocer la unidad y del símbolo a las unidades básicas para comprobar una ecuación. [[K6 s. 446–448]] Por ejemplo, el gray y el sievert se desglosan en las mismas unidades, pero uno expresa la dosis absorbida y el otro, el equivalente de dosis. [[K6 s. 447–448]]</p>${ozel}
<div class="note plain"><b>Nota del Atlas.</b> En la columna de unidades básicas, el libro da para el vatio m²·kg·s⁻². [[K6 s. 447]] Como W = J/s, el desglose correcto del vatio es m²·kg·s⁻³. [[K6 s. 447]]</div>
<div class="note plain"><b>Nota del Atlas.</b> En el texto fuente, el símbolo del ohmio aparece como O. [[K6 s. 447]] El símbolo correcto es Ω. [[K6 s. 447]]</div>
<p>Compruebe la ecuación desglosando sus dos miembros en unidades básicas: si en un lado hay m·s⁻¹, en el otro también debe haber m·s⁻¹. [[K6 s. 448]]</p></section>
<section class="wrap blk ders-sec" id="fk28-onek"><h2>¿Cómo cambia el número al cambiar el prefijo?</h2>
<p class="intro">El prefijo que precede a la unidad indica qué múltiplo o fracción decimal de ella se usa. [[K6 s. 448]]</p>
<div class="viz"><div class="viz-head"><h3>Distintas formas de escribir un pascal</h3></div><div data-viz="fk28_onek"></div><p class="viz-cap" aria-live="polite">Desplace el control deslizante entre kilo y mili: para escribir el mismo pascal con una unidad menor se necesita un número mayor. [[K6 s. 448–449]]</p></div>
<p>Al escribir magnitudes pequeñas o grandes, elegir el prefijo adecuado reduce la necesidad de escribir muchos ceros antes o después de la coma. [[K6 s. 448–449]]</p>
<div class="card"><h3>Tarjeta de cálculo · Elección del prefijo</h3><p>0,0000000036 J = 3,6 × 10⁻⁹ J = 3,6 nJ. [[K6 s. 449]] 43 000 000 Pa = 4,3 × 10⁷ Pa = 43 MPa. [[K6 s. 449]]</p></div>${onekler}</section>
<section class="wrap blk ders-sec" id="fk28-gaz"><h2>Preparar la medición de gases para el cálculo</h2>
<p class="intro">Como la presión puede expresarse al menos en siete unidades distintas, antes de empezar un cálculo con gases convierta las mediciones a unidades del SI siempre que sea posible. [[K6 s. 449]]</p>
<div class="viz"><div class="viz-head"><h3>Lea la presión parcial en dos escalas</h3></div><div data-viz="fk28_basinc"></div><p class="viz-cap" aria-live="polite">Elija el valor en kPa en el eje horizontal y, desde el punto de la recta, pase al eje vertical para leer el valor correspondiente en mmHg. [[K6 s. 449]]</p></div>
<div class="card"><h3>Tarjeta de cálculo · Conversión de la presión</h3><p>Al pasar de la medición al cálculo, mantenga las unidades dentro de la operación. [[K6 s. 448–449]] 7,5 mmHg ÷ (7,5 mmHg/kPa) ≈ 1 kPa = 1000 Pa. [[K6 s. 449]]</p></div>
<p>Elija la unidad adecuada a la medición: como hasta hace poco la presión arterial se medía de forma rutinaria con esfigmomanómetro de mercurio, hoy se sigue registrando en mmHg. [[K6 s. 448]]</p>${gaz}</section>
<section class="wrap blk ders-sec" id="fk28-simge"><h2>Leer el símbolo respiratorio en tres partes</h2>
<p class="intro">Para distinguir las numerosas mediciones, la fisiología respiratoria combina en una misma notación la variable, el lugar y el compuesto. [[K6 s. 450]]</p>
<div class="viz"><div class="viz-head"><h3>¿A mayúscula o a minúscula?</h3></div><div data-viz="fk28_simge"></div><p class="viz-cap" aria-live="polite">Pase del gas alveolar a la sangre arterial: el símbolo principal y el compuesto se mantienen, mientras cambia la letra que indica el lugar donde se toma la muestra. [[K6 s. 450]]</p></div>
<p>Lea primero el símbolo principal en cursiva, fíjese después en si la letra del lugar es mayúscula o minúscula y, por último, diga el nombre del gas. [[K6 s. 450]] En otras áreas de la medicina se usan notaciones parecidas, pero pocas son tan completas como la de la fisiología respiratoria. [[K6 s. 450]]</p>${simgeler}</section>
<section class="wrap blk ders-sec" id="fk28-p1"><h2>Part I · MTF</h2><p>Marque cada afirmación como verdadera o falsa de forma independiente.</p>
<div class="viz"><div data-viz="mtf" data-q="fk28-1"></div></div><div class="viz"><div data-viz="mtf" data-q="fk28-2"></div></div><div class="viz"><div data-viz="mtf" data-q="fk28-3"></div></div></section>
<section class="wrap blk ders-sec" id="fk28-p2"><h2>Part II · SOE 2</h2><div class="card soe-soru"><h3>Medición clínica · Pregunta inicial</h3><p>Va a comunicar la presión parcial de dióxido de carbono en el gas alveolar. ¿Cómo construye el símbolo? Si el aparato indica el valor en mmHg, ¿cómo lo utilizaría en el cálculo con gases?</p></div>
<h3>Esquema de respuesta</h3><ol class="iskelet">
<li>La variable medida es la presión parcial y su símbolo principal es <i>P</i>. [[K6 s. 450]]</li>
<li>El símbolo del lugar para el gas alveolar es la A mayúscula y el símbolo del compuesto, dióxido de carbono, es CO₂. [[K6 s. 450]]</li>
<li>La notación <i>P</i><sub>A</sub>CO₂ indica la presión parcial alveolar de dióxido de carbono. [[K6 s. 450]]</li>
<li>Divido el valor en mmHg entre 7,5 para obtener el valor en kPa y luego multiplico este último por 1000 para obtener el valor en Pa. [[K6 s. 449]]</li>
<li>Para comprobar el cálculo, desgloso la presión en N·m⁻² y comparo las unidades básicas de los dos miembros de la ecuación. [[K6 s. 447–448]]</li></ol>
<div class="note"><b>Dibuje.</b> Escriba la notación <i>P</i><sub>A</sub>CO₂ y rotule sus tres partes como variable, lugar y compuesto. [[K6 s. 450]]</div>
<div class="note plain"><b>Posibles preguntas adicionales.</b> Si pasa a la muestra de sangre arterial, ¿qué letra cambia? ¿Cómo ha influido el uso del esfigmomanómetro de mercurio en la elección de la unidad de presión arterial? ¿Cómo usa el valor en °C en el cálculo con gases?</div></section>
<section class="wrap blk ders-sec" id="fk28-ozet"><h2>Resumen</h2><ul class="ozet">
<li>En el SI, siete magnitudes básicas permiten construir las demás unidades. [[K6 s. 446]]</li>
<li>La presión se obtiene al dividir la fuerza por el área y se expresa en Pa. El trabajo se obtiene al multiplicar la fuerza por la distancia y se expresa en J. [[K6 s. 447]]</li>
<li>El prefijo determina la escala de la unidad: m es una milésima y M, un millón. [[K6 s. 448]]</li>
<li>1 kPa = 1000 Pa ≈ 7,5 mmHg. [[K6 s. 449]]</li>
<li>En los cálculos con gases, la temperatura se convierte a kelvin. [[K6 s. 449]]</li>
<li>En la notación respiratoria, la letra de lugar en mayúscula indica gas y en minúscula, líquido. [[K6 s. 450]]</li></ul>
<div data-viz="tamam" data-modul="fizik" data-bolum="28"></div>
<nav class="ders-gec"><a href="#/dersler/fizik/27">← Conceptos matemáticos básicos: funciones, cálculo, crecimiento y decaimiento exponenciales</a><a href="#/dersler/fizik/29">Siguiente: Estadística →</a></nav></section>`,
  };
})();
