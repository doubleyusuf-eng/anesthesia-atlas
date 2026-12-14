VERI.sorular = VERI.sorular || {};
VERI.sorular['fk09a-1'] = {
  no: 1, kok: 'Gas ideal y condiciones estándar', kagit: 'Paper A · Física', kaynak: '[[K6 s. 159–160]]',
  onermeler: [
    { t: 'En el modelo del gas ideal existe una atracción marcada entre las moléculas.', d: false, n: 'En el modelo, las moléculas están lo bastante alejadas y la atracción entre ellas se desprecia. [[K6 s. 159]]' },
    { t: 'Las moléculas se mueven al azar y chocan de forma elástica.', d: true, n: 'El movimiento aleatorio obedece las leyes de Newton y los choques son elásticos. [[K6 s. 159]]' },
    { t: 'La precisión de la aproximación del gas ideal aumenta en un gas próximo a la condensación.', d: false, n: 'Cerca de la condensación, la precisión de la aproximación disminuye. [[K6 s. 159]]' },
    { t: 'La temperatura estándar del libro es 273,15 K.', d: true, n: 'Para la TPE se toma una temperatura de 0 °C, es decir, 273,15 K. [[K6 s. 160]]' },
    { t: 'La presión de un gas es una propiedad del movimiento de una sola molécula.', d: false, n: 'La presión describe el gas en su conjunto; la velocidad y el momento lineal pueden usarse para una sola molécula. [[K6 s. 159]]' }
  ]
};
VERI.sorular['fk09a-2'] = {
  no: 2, kok: 'Ley de Avogadro y cantidad de sustancia', kagit: 'Paper A · Física', kaynak: '[[K6 s. 160–163]]',
  onermeler: [
    { t: 'A igual temperatura y presión, volúmenes iguales de helio y de xenón contienen el mismo número de partículas.', d: true, n: 'Según la ley de Avogadro, en estas condiciones el número de partículas es independiente del tipo de gas. [[K6 s. 160]]' },
    { t: 'En TPE, un mol de gas ideal ocupa un volumen de 22,4 L.', d: true, n: 'En las condiciones estándar del libro, el volumen molar es 22,4 L/mol. [[K6 s. 160]]' },
    { t: '11 g de óxido nitroso contienen un mol de sustancia.', d: false, n: 'Al dividir 11 g entre la masa molar de 44 g/mol se obtienen 0,25 mol. [[K6 s. 161–162]]' },
    { t: 'La masa de 0,2 mol de isoflurano es 36,9 g.', d: true, n: '0,2 mol × 184,5 g/mol = 36,9 g. [[K6 s. 162]]' },
    { t: 'A igual temperatura y presión, el aire húmedo es más denso que el aire seco.', d: false, n: 'Con el mismo volumen, el número de partículas es igual, mientras que el vapor de agua reduce la masa molar media. [[K6 s. 162–163]]' }
  ]
};
VERI.sorular['fk09a-3'] = {
  no: 3, kok: 'Presión parcial y humidificación del gas inspirado', kagit: 'Paper A · Física', kaynak: '[[K6 s. 163–166]]',
  onermeler: [
    { t: 'La presión atmosférica es la media de las presiones parciales de los gases del aire.', d: false, n: 'Según la ley de Dalton, las presiones parciales se suman. [[K6 s. 163–164]]' },
    { t: 'A volumen y temperatura constantes, si se retira el helio, la presión del oxígeno restante es igual a su presión parcial anterior.', d: true, n: 'Desaparece la contribución del helio por sus choques contra las paredes. [[K6 s. 163]]' },
    { t: 'La presión de vapor de agua del aire ambiente depende de las condiciones locales.', d: true, n: 'La presión de vapor de agua del aire ambiente no es constante; salvo que se indique otro valor, se toma 1,3 kPa. [[K6 s. 164]]' },
    { t: 'A 37 °C, la presión del vapor de agua saturado es independiente de la presión total del aire.', d: true, n: 'A esta temperatura, la presión del vapor de agua saturado es 6,3 kPa. [[K6 s. 164]]' },
    { t: 'A nivel del mar, la presión total se mantiene constante mientras se humidifica el aire inspirado.', d: true, n: 'Al aumentar la proporción de vapor de agua, disminuye la de los demás gases y el total permanece en 101,3 kPa. [[K6 s. 164–165]]' }
  ]
};

const FK09A_NAV = [
  ['ideal', 'Gas ideal'], ['avogadro', 'Ley de Avogadro'], ['mol', 'De moles a masa'],
  ['yogunluk', 'Humedad y densidad'], ['dalton', 'Ley de Dalton'], ['nem', 'Oxígeno inspirado'],
  ['p1', 'Part I'], ['p2', 'Part II'], ['ozet', 'Resumen']
];
SAYFALAR['dersler/fizik/09a'] = {
  grup: 'dersler', eyebrow: 'Física · Capítulo 9 · Lección 09a', baslik: 'Gas ideal, ley de Avogadro y presión parcial',
  lede: '¿Cuándo es igual el número de partículas de dos gases con el mismo volumen? Si la presión total es constante mientras se humidifica el aire que respiramos, ¿cómo cambia la proporción de oxígeno?',
  html: `
<nav class="wrap ders-nav" aria-label="En esta lección">${FK09A_NAV.map(([id, ad]) => `<button type="button" data-scroll="fk09a-${id}">${ad}</button>`).join('')}</nav>
<section class="wrap blk ders-sec" id="fk09a-ideal">
<h2>¿Qué medimos en el modelo del gas ideal?</h2>
<p class="intro">Las leyes de los gases predicen, con el modelo del gas ideal, cómo se comportará el gas cuando cambian la temperatura o la presión. [[K6 s. 159]]</p>
<div class="viz"><div class="viz-head"><h3>De una molécula al gas en su conjunto</h3></div><div data-viz="fk09a_ideal"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Siga una molécula y luego pase al gas en su conjunto. La traza discontinua muestra el rebote en la pared. [[K6 s. 159]]</p></div>
<ul><li><b>Distancia.</b> Se supone que las moléculas están tan alejadas que no se atraen entre sí. [[K6 s. 159]]</li>
<li><b>Volumen.</b> El volumen propio de las moléculas se desprecia frente al volumen que ocupa el gas. [[K6 s. 159]]</li>
<li><b>Movimiento.</b> Las moléculas se mueven al azar obedeciendo las leyes de Newton y chocan de forma elástica, como pequeñas bolas de goma. [[K6 s. 159]]</li></ul>
<p>Una sola molécula tiene velocidad, momento lineal y energía cinética. [[K6 s. 159]] A escala molecular se observan grandes fluctuaciones alrededor de la media. [[K6 s. 159]] El volumen, la temperatura y la presión, en cambio, describen el gas en su conjunto a escala macroscópica. [[K6 s. 159]]</p>
<p>En la naturaleza no existe un gas ideal perfecto, pero los gases reales suelen aproximarse al modelo a temperatura ambiente y presión atmosférica. [[K6 s. 159]] A presión muy alta, a temperatura muy baja o cuando el gas está a punto de condensarse, la precisión de la predicción disminuye. [[K6 s. 159]]</p>
<div class="fk09a-kart"><h3>Temperatura y presión estándar (TPE)</h3><p>Para la TPE, el libro toma 0 °C (273,15 K) y la presión atmosférica a nivel del mar, es decir, 101,3 kPa (760 mmHg). [[K6 s. 159–160]]</p></div>
<p>La expresión «en TPE» indica brevemente que lo descrito es válido en condiciones habituales. [[K6 s. 159–160]]</p>
</section>
<section class="wrap blk ders-sec" id="fk09a-avogadro">
<h2>Globos de helio, oxígeno y xenón</h2>
<p class="intro">Según la ley de Avogadro, a igual temperatura y presión, volúmenes iguales de gases contienen el mismo número de partículas. [[K6 s. 160]]</p>
<div class="viz"><div class="viz-head"><h3>Helio, oxígeno y xenón con el mismo volumen</h3></div><div data-viz="fk09a_balon"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">El globo y las partículas son esquemáticos. [[K6 s. 160]]</p></div>
<p>En los globos de helio, oxígeno y xenón, el volumen que ocupa el gas no depende del tamaño de las propias partículas. [[K6 s. 160]] En TPE, el volumen de un mol de gas ideal es 22,4 L. [[K6 s. 160]]</p>
<p>La unidad de cantidad de sustancia, el mol, es una de las siete unidades básicas del SI. [[K6 s. 160]] La constante que da el número de partículas de un mol toma su nombre del científico italiano Avogadro y vale aproximadamente 6,02 × 10<sup>23</sup> mol<sup>−1</sup>. [[K6 s. 160]]</p>
<p>En la analogía del libro, ese número de piñas llenaría el volumen de la Tierra, y un mol de carbono sólido equivale aproximadamente al grafito de un lápiz. [[K6 s. 160]] El libro presenta el mol a partir del número de átomos que hay en 12 g de carbono-12, aproximadamente 6,02 × 10<sup>23</sup>. [[K6 s. 161]]</p>
<aside class="fk09a-not"><b>Nota del Atlas</b><p>El libro define el mol por la masa del carbono-12. [[K6 s. 161]] La definición actual del SI fija el número de partículas del tipo indicado en exactamente 6,02214076 × 10<sup>23</sup> por mol. [[K6 s. 161]]</p></aside>
<p>Al comparar los globos, iguale primero la temperatura y la presión, y después observe sus volúmenes. [[K6 s. 160]] Cuando se cumplen estas tres condiciones, si conoce el número de partículas de un globo, conoce también el de los otros dos. [[K6 s. 160]] De la misma comparación no se deduce que las masas sean iguales, porque la masa de un mol depende del tipo de sustancia. [[K6 s. 160–161]]</p>
<p>Al contar partículas, cuente cada átomo de helio o de xenón como una partícula y cada molécula de O₂ como una sola partícula. [[K6 s. 160–162]] Contar por separado los dos átomos en el globo de oxígeno convierte la comparación de la ley de Avogadro en otra comparación distinta, basada en números de átomos. [[K6 s. 160–162]]</p>
</section>
<section class="wrap blk ders-sec" id="fk09a-mol">
<h2>De la masa al número de moles y de moléculas</h2>
<p class="intro">La masa molar es la masa de un mol de partículas y se expresa en g·mol<sup>−1</sup>. [[K6 s. 161]]</p>
<div class="viz"><div class="viz-head"><h3>Varíe la masa de N₂O que se pesa</h3></div><div data-viz="fk09a_kutle"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Siga con la vista la masa elegida en el eje horizontal hasta la recta y lea el número de moles correspondiente en el eje vertical. [[K6 s. 161–162]] La pendiente de la recta es la inversa de la masa molar del N₂O. [[K6 s. 161]]</p></div>
<p>El número que expresa la masa molecular relativa da la masa molar en g/mol. [[K6 s. 161]] Por ejemplo, la masa molecular relativa del agua es 18 y un mol de agua pesa 18 g. [[K6 s. 161]]</p>
<ul><li><i>n</i> = <i>m</i> / <i>M</i>. Al dividir la masa (<i>m</i>, g) entre la masa molar (<i>M</i>, g/mol) se obtiene la cantidad de sustancia (<i>n</i>, mol). [[K6 s. 161]]</li>
<li><i>N</i> = <i>n</i> · <i>N</i><sub>A</sub>. El producto del número de moles por la constante de Avogadro (<i>N</i><sub>A</sub>, mol<sup>−1</sup>) da el número de partículas (<i>N</i>, sin unidades). [[K6 s. 160–161]]</li></ul>
<div class="fk09a-kart"><h3>¿Cuántas moléculas hay en 11 g de óxido nitroso?</h3><p>El N₂O contiene dos átomos de nitrógeno y uno de oxígeno. [[K6 s. 161]] Tomando 14 para el nitrógeno y 16 para el oxígeno, la masa molar es (2 × 14) + 16 = 44 g/mol. [[K6 s. 161]]</p><p>11 g / (44 g/mol) = 0,25 mol. [[K6 s. 161–162]] El número de moléculas es 0,25 × 6,02 × 10<sup>23</sup> ≈ 1,51 × 10<sup>23</sup>. [[K6 s. 161–162]]</p></div>
<div class="fk09a-kart"><h3>¿Cuántos gramos son 0,2 mol de isoflurano?</h3><p>El agente volátil isoflurano tiene la fórmula C₃H₂ClF₅O y una masa molar de 184,5 g/mol. [[K6 s. 162]] <i>m</i> = <i>n</i> · <i>M</i> = 0,2 mol × 184,5 g/mol = <b>36,9 g</b>. [[K6 s. 162]]</p></div>
<p>Elija el sentido del cálculo según la unidad de partida. [[K6 s. 161–162]] En el primer ejemplo, la balanza da gramos, y al dividir entre g/mol los gramos se simplifican y quedan moles. [[K6 s. 161–162]] En el segundo ejemplo se parte de moles, por lo que la misma conversión se hace en sentido inverso y la unidad del producto es el gramo. [[K6 s. 162]] Si se pide el número de moléculas, hace falta una conversión adicional: multiplicar por la constante de Avogadro. [[K6 s. 160–162]]</p>
</section>
<section class="wrap blk ders-sec" id="fk09a-yogunluk">
<h2>¿Por qué el aire húmedo es menos denso?</h2>
<p class="intro">Si se toman volúmenes iguales de aire seco y húmedo a igual temperatura y presión, el número de partículas es el mismo. [[K6 s. 162]]</p>
<div class="viz"><div class="viz-head"><h3>¿Qué partículas hay en el mismo volumen?</h3></div><div data-viz="fk09a_yogunluk"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">La molécula de agua del recipiente derecho se reconoce por la disposición de sus tres átomos. La composición de la muestra húmeda y la inclinación de la balanza son esquemáticas. [[K6 s. 162–163]]</p></div>
<div class="fk09a-kart"><h3>Estime la masa de un mol de aire</h3><p>Si suponemos que el aire seco es aproximadamente una quinta parte de O₂ (32 g/mol) y cuatro quintas partes de N₂ (28 g/mol), la masa molar media es (32 + 4 × 28) / 5 = 28,8 g/mol. [[K6 s. 161–163]]</p><p>Al tener en cuenta las proporciones reales y los componentes más pesados y escasos, como el argón, el valor es de unos 28,9 g/mol. [[K6 s. 163]]</p><p>Las moléculas de H₂O del vapor de agua (18 g/mol) sustituyen a una parte de las moléculas del aire. [[K6 s. 161–163]] Como el volumen permanece igual y la masa disminuye, la densidad baja. [[K6 s. 163]]</p></div>
<p>Las dos muestras que se comparan aquí llenan el mismo volumen. [[K6 s. 162]] Por ello, al pensar en la muestra húmeda, conservar todas las partículas de la muestra seca y añadirles moléculas de agua contradiría la ley de Avogadro, que exige el mismo número de partículas en ambas muestras. [[K6 s. 162–163]] En la figura puede sustituir una partícula y observar qué molécula explica la disminución de masa. [[K6 s. 162–163]]</p>
</section>
<section class="wrap blk ders-sec" id="fk09a-dalton">
<h2>Ley de Dalton y presión en la pared del recipiente</h2>
<p class="intro">Las moléculas de cada gas chocan contra las paredes del recipiente y contribuyen a la presión total en una medida relacionada con su número. [[K6 s. 163]]</p>
<div class="viz"><div class="viz-head"><h3>Retire solo el helio del recipiente</h3></div><div data-viz="fk09a_dalton"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">El número de partículas y las presiones parciales se representan de forma esquemática. [[K6 s. 163]]</p></div>
<div class="viz"><div class="viz-head"><h3>Laboratorio de Dalton · presiones parciales de los gases del aire</h3></div><div data-viz="fk09a_dalton3b"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Arrastre la escena para girarla. En la columna, de abajo arriba, observe las presiones parciales del vapor de agua (turquesa), el oxígeno (azul) y los demás gases (ámbar). Las partículas muestran de forma esquemática las proporciones de la mezcla. [[K6 s. 164–165]]</p></div>
<p>La contribución de cada gas a la presión total de la mezcla se denomina <b>presión parcial</b>. [[K6 s. 163]] La ley de Dalton suma estas contribuciones. [[K6 s. 163]]</p>
<div class="fk09a-kart"><p><i>P</i><sub>T</sub> = <i>P</i><sub>1</sub> + <i>P</i><sub>2</sub> + <i>P</i><sub>3</sub> + … [[K6 s. 163]]</p><p><i>P</i><sub>T</sub> es la presión total; cada subíndice indica la presión parcial de uno de los gases de la mezcla, y todos los términos se escriben con la misma unidad de presión, por ejemplo kPa. [[K6 s. 163–164]]</p></div>
<p>Si en un recipiente con helio y oxígeno se retira el helio, la presión restante es igual a la presión parcial inicial del oxígeno. [[K6 s. 163]] Al sumar las presiones parciales de los gases del aire se obtiene la presión atmosférica: N₂ 78,1 + O₂ 20,9 + H₂O 1,28 + Ar 0,97 + CO₂ 0,05 = 101,3 kPa. [[K6 s. 164]]</p>
<aside class="fk09a-not"><b>Nota del Atlas</b><p>Una frase del libro iguala la presión parcial de cada gas a la presión atmosférica. [[K6 s. 164]] Lo correcto, como indican el pie de figura de la misma página y la definición de Dalton, es que la suma de estas contribuciones es la que equivale a la presión atmosférica. [[K6 s. 163–164]]</p></aside>
<p>En la figura, la pared del recipiente recibe los impactos de ambos tipos de partículas. [[K6 s. 163]] Si a la suma inicial se le resta la medición del recipiente sin helio, la diferencia da la presión parcial inicial del helio. [[K6 s. 163]] Al hacer el mismo cálculo para el aire, también hay que tener en cuenta por separado la presión parcial del vapor de agua. [[K6 s. 164]]</p>
</section>
<section class="wrap blk ders-sec" id="fk09a-nem">
<h2>¿Cómo cambia la humidificación la proporción de oxígeno inspirado?</h2>
<p class="intro">Cuando el aire inspirado se humidifica, la presión total a nivel del mar permanece en 101,3 kPa y aumenta la presión parcial del vapor de agua. [[K6 s. 164–165]]</p>
<div class="viz"><div class="viz-head"><h3>Lleve la presión de vapor de agua del ambiente a la saturación</h3></div><div data-viz="fk09a_nem"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">La presión total es constante en 101,3 kPa. [[K6 s. 164–165]] La fracción de oxígeno en el gas seco es de 0,209. Al aumentar la presión del vapor de agua, disminuye la presión parcial de oxígeno. [[K6 s. 164–165]]</p></div>
<p>La presión de vapor de agua del ambiente depende de las condiciones locales y, si no se da otro valor, se toma 1,3 kPa. [[K6 s. 164]] Las vías respiratorias humidifican el gas inspirado, y en el gas que llega al alvéolo se alcanza, a 37 °C, la presión de vapor saturado del agua, 6,3 kPa. [[K6 s. 164–165]]</p>
<p>La presión de vapor de agua en el alvéolo no cambia; esta presión de vapor saturado es independiente de la presión total del aire. [[K6 s. 164]] A gran altitud, como la presión parcial de oxígeno ya es baja, que se reduzca aún más con la humidificación puede tener consecuencias graves. [[K6 s. 164]]</p>
<div class="fk09a-kart"><h3>Cálculo del libro · gas que entra en el alvéolo</h3><ol><li>El aumento de la presión del vapor de agua es de 6,3 − 1,3 = 5 kPa. [[K6 s. 165]]</li><li>El libro resta este aumento del total y calcula la presión parcial de oxígeno a partir de 101,3 − 5 = 96,3 kPa. [[K6 s. 165–166]]</li><li>Se toma una proporción de oxígeno en el aire seco del 20,9% (fracción 0,209). [[K6 s. 165]] Se obtiene 0,209 × 96,3 ≈ 20,1 kPa y, sin redondear el resultado intermedio, 100 × (0,209 × 96,3) / 101,3 ≈ 19,9%. [[K6 s. 165–166]]</li></ol><p>En la comparación del libro, la proporción de oxígeno baja del 20,9% al 19,9%, es decir, la diferencia es de aproximadamente un punto porcentual. [[K6 s. 166]]</p></div>
<aside class="fk09a-not"><b>Nota del Atlas</b><p>El libro aplica la fracción de oxígeno en el aire seco (0,209) tras restar únicamente los 5 kPa añadidos. [[K6 s. 165–166]] Para hallar la presión del gas seco se resta de la presión total la presión íntegra del vapor de agua, de modo que 0,209 × (101,3 − 6,3) ≈ 19,9 kPa y la proporción de oxígeno es ≈ 19,6%. [[K6 s. 164–166]]</p></aside>
<p>Al principio de la figura, a los gases secos les quedan 101,3 − 1,3 = 100 kPa, de los cuales el oxígeno constituye 20,9 kPa. [[K6 s. 164–165]] En la saturación, a los gases secos les quedan 95 kPa y la presión parcial de oxígeno disminuye en 0,209 × 5 ≈ 1,05 kPa. [[K6 s. 164–166]]</p>
<p>Distinga los denominadores de las dos preguntas. [[K6 s. 164–166]] Que el aire seco contenga un 20,9% de oxígeno indica qué parte de la presión que queda para los gases secos corresponde al oxígeno. [[K6 s. 165]] En cambio, para calcular el porcentaje de oxígeno en el gas húmedo que entra en el alvéolo, hay que dividir la presión parcial del oxígeno entre la presión total, que incluye el vapor de agua. [[K6 s. 165–166]]</p>
</section>
<section class="wrap blk ders-sec" id="fk09a-p1"><h2>Part I · ¿Verdadero o falso?</h2>
<div class="viz"><div data-viz="mtf" data-q="fk09a-1"></div></div><div class="viz"><div data-viz="mtf" data-q="fk09a-2"></div></div><div class="viz"><div data-viz="mtf" data-q="fk09a-3"></div></div></section>
<section class="wrap blk ders-sec" id="fk09a-p2"><h2>Part II · SOE 2</h2>
<h3>Pregunta inicial</h3><p>Usted está leyendo la proporción de oxígeno en un analizador de gases a nivel del mar. Al comparar el aire ambiente con el gas que alcanza la saturación a 37 °C en las vías respiratorias, ¿cómo relaciona la presión total, la presión de vapor de agua y la fracción de oxígeno?</p>
<details><summary>Esquema de respuesta</summary><ol><li>Comience por la ley de Dalton. La presión parcial de cada gas forma parte del total. [[K6 s. 163]]</li><li>Mientras el total permanece en 101,3 kPa, la presión parcial del vapor de agua pasa de 1,3 a 6,3 kPa. [[K6 s. 164–165]]</li><li>Para hallar la presión del gas seco, reste del total la presión de vapor de agua y multiplique el resultado por la fracción de oxígeno en el gas seco. [[K6 s. 163–165]] La fracción de oxígeno en el gas húmedo es el cociente entre su presión parcial y la presión total. [[K6 s. 165–166]]</li></ol></details>
<p><b>Dibuje.</b> Dibuje dos barras de presión de igual longitud, para el gas ambiente y para el gas saturado. En cada una, marque la proporción del vapor de agua y de los demás gases. [[K6 s. 164–165]]</p>
<h3>Posibles preguntas adicionales</h3><ul><li>¿Por qué cobra importancia la disminución de la presión parcial de oxígeno a gran altitud?</li><li>¿Por qué disminuye la densidad del gas cuando aumenta el vapor de agua?</li><li>Si de una mezcla de helio y oxígeno se retira solo el helio, ¿qué presión se mide?</li></ul></section>
<section class="wrap blk ders-sec" id="fk09a-ozet"><h2>Resumen</h2><ul><li>La aproximación del gas ideal pierde precisión a presión muy alta, a temperatura muy baja y cerca de la condensación. [[K6 s. 159]]</li><li>A igual temperatura y presión, volúmenes iguales de gas contienen el mismo número de partículas. [[K6 s. 160]]</li><li>Para pasar de la masa al número de moléculas, primero se divide entre la masa molar y después se multiplica por la constante de Avogadro. [[K6 s. 160–161]]</li><li>Durante la humidificación, con la presión total constante, aumenta la proporción del vapor de agua y disminuye la presión parcial del oxígeno. [[K6 s. 164–165]]</li></ul>
<div data-viz="tamam" data-modul="fizik" data-bolum="09a"></div>
<nav class="ders-gec" aria-label="Entre lecciones"><a href="#/dersler/fizik/08b">← Efectos Bernoulli, Venturi y Coanda; medición de volumen y flujo</a><a href="#/dersler/fizik/09b">Siguiente: leyes de Boyle, Charles y Gay-Lussac; ley combinada y ley universal de los gases →</a></nav></section>`
};
