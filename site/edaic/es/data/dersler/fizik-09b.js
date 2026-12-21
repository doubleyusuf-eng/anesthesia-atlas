VERI.sorular = VERI.sorular || {};
VERI.sorular['fk09b-1'] = {
  no: 1, kok: 'Compresión de una muestra de gas en un recipiente cerrado y sus aplicaciones clínicas', kagit: 'Paper A · Física', kaynak: '[[K6 s. 166–169]]',
  onermeler: [
    { t: 'A temperatura constante, si el volumen se reduce a la mitad, la presión también se reduce a la mitad.', d: false, n: 'La presión se duplica, de modo que el producto de la presión por el volumen se conserva. [[K6 s. 166–167]]' },
    { t: 'Para la misma cantidad de gas, la isoterma más caliente muestra una presión mayor al mismo volumen.', d: true, n: 'El punto de la curva caliente queda por encima de la curva fría al mismo volumen. [[K6 s. 167]]' },
    { t: 'La expansión del pulmón durante la inspiración impide la entrada de aire.', d: false, n: 'La expansión reduce la presión intrapulmonar por debajo de la presión atmosférica y el aire entra. [[K6 s. 168]]' },
    { t: 'El gas atrapado en la cavidad dental de un buceador que asciende a la superficie se expande.', d: true, n: 'Durante el ascenso, la presión ambiente disminuye y el volumen del gas atrapado aumenta. [[K6 s. 168]]' },
    { t: 'Cuando la presión interna de la botella desciende a la presión atmosférica, no queda nada de oxígeno en su interior.', d: false, n: 'El gas que llena el volumen interno de la propia botella permanece dentro a presión atmosférica. [[K6 s. 169]]' },
  ],
};
VERI.sorular['fk09b-2'] = {
  no: 2, kok: 'Efecto de la temperatura sobre el volumen y la presión', kagit: 'Paper A · Física', kaynak: '[[K6 s. 170–173]]',
  onermeler: [
    { t: 'Si se calienta un globo con presión y cantidad de gas constantes, su volumen aumenta.', d: true, n: 'Según la ley de Charles, el volumen es directamente proporcional a la temperatura absoluta. [[K6 s. 170]]' },
    { t: 'Mientras se calienta un globo aerostático, puede salir aire por su abertura inferior.', d: true, n: 'Parte del aire que se expande sale, y el aire caliente que queda dentro es menos denso que el aire frío exterior. [[K6 s. 171]]' },
    { t: 'A volumen constante, la presión es directamente proporcional a la temperatura en grados Celsius.', d: false, n: 'La proporcionalidad es válida para la temperatura absoluta en kelvin. [[K6 s. 172]]' },
    { t: 'Aunque el gas se condense y licúe, la ley de la presión sigue siendo válida.', d: false, n: 'La condensación por debajo del punto de ebullición limita la validez de este modelo de gas. [[K6 s. 172]]' },
    { t: 'Al llenar la botella se tiene en cuenta la temperatura del lugar donde se va a utilizar.', d: true, n: 'Como la presión interna aumentará al subir la temperatura, el grado de llenado se elige en consecuencia. [[K6 s. 173]]' },
  ],
};
VERI.sorular['fk09b-3'] = {
  no: 3, kok: 'Del cálculo de la burbuja al volumen molar', kagit: 'Paper A · Física', kaynak: '[[K6 s. 173–177]]',
  onermeler: [
    { t: 'La ley combinada de los gases permite comparar dos estados aunque la cantidad de gas cambie.', d: false, n: 'En ambos estados debe haber la misma cantidad de gas. [[K6 s. 173]]' },
    { t: 'Si se supone un aumento de una atmósfera por cada 10 m, a 40 m la presión absoluta es de cinco atmósferas.', d: true, n: 'A las cuatro atmósferas que aporta el agua se suma una atmósfera en la superficie. [[K6 s. 174]]' },
    { t: 'A presión y temperatura constantes, el volumen del gas es directamente proporcional al número de partículas.', d: true, n: 'La relación de Avogadro añade la cantidad de gas a la ley combinada. [[K6 s. 175]]' },
    { t: '32 g de oxígeno molecular equivalen a un mol.', d: true, n: 'El oxígeno gaseoso es diatómico y su masa molar es de 32 g/mol. [[K6 s. 176]]' },
    { t: 'En condiciones estándar, el volumen de un mol de gas ideal es de aproximadamente 22,4 L.', d: true, n: 'Con 273 K y 101,3 kPa, el cálculo da aproximadamente 0,0224 m³. [[K6 s. 176–177]]' },
  ],
};

const FK09B_NAV = [
  ['boyle', 'Boyle'], ['tup', 'Autonomía'], ['charles', 'Charles'], ['termometre', 'Termómetro'],
  ['basinc', 'Gay-Lussac'], ['birlesik', 'Ley combinada'], ['evrensel', 'Ley universal'],
  ['p1', 'Part I'], ['p2', 'Part II'], ['ozet', 'Resumen'],
];
SAYFALAR['dersler/fizik/09b'] = {
  grup: 'dersler', eyebrow: 'Física · Capítulo 9 · Lección 09b',
  baslik: 'Leyes de Boyle, Charles y Gay-Lussac; ley combinada y ley universal de los gases',
  lede: 'Cuando se calienta el mismo gas, un globo se expande, mientras que en una botella cerrada y rígida la presión aumenta. [[K6 s. 170–172]] Determinar qué magnitud permanece constante permite elegir la ecuación que se debe usar. [[K6 s. 167–175]]',
  html: `
<nav class="wrap ders-nav" aria-label="En esta lección">${FK09B_NAV.map(([id, ad], i) => `<button type="button" data-scroll="fk09b-${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>
<section class="wrap blk ders-sec" id="fk09b-boyle">
<h2>Ley de Boyle · Comprimir el gas en un volumen menor</h2>
<p class="intro">Según la primera ley de los gases ideales, si la temperatura del gas en un recipiente cerrado es constante, el volumen y la presión son inversamente proporcionales. [[K6 s. 166–167]]</p>
<div class="viz"><div class="viz-head"><h3>Empuje el émbolo: moléculas y manómetro</h3></div><div data-viz="fk09b_boyle3b"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Gire la escena arrastrándola. La cantidad de gas del cilindro es constante; solo cambian el volumen y la temperatura absoluta. [[K6 s. 166–167]]</p></div>
<div class="viz"><div class="viz-head"><h3>Reduzca el volumen a la mitad y compare las dos isotermas</h3></div><div data-viz="fk09b_boyle"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Cada curva representa una única temperatura. [[K6 s. 167–168]] Los valores de los ejes se expresan con respecto al volumen inicial y a la presión inicial del gas frío. [[K6 s. 166–167]]</p></div>
<p>La presión sobre la pared se debe al choque de las moléculas. [[K6 s. 166]] De dos cilindros con el mismo número de moléculas, en el más pequeño los choques por unidad de superficie de la pared son más frecuentes. [[K6 s. 167]] Cuando el volumen se reduce a la mitad sin que el gas escape, la frecuencia de los choques y la presión se duplican. [[K6 s. 166–167]]</p>
<p>Si tapa con el dedo la salida de una bomba de bicicleta, al principio empuja el émbolo con facilidad. [[K6 s. 167]] A medida que el aire del interior se comprime, el émbolo avanza contra una presión creciente y cuesta más empujarlo. [[K6 s. 167]]</p>
<div class="note"><b>Iguale los productos de presión y volumen de ambos estados.</b> En la relación <i>P</i><sub>1</sub>·<i>V</i><sub>1</sub> = <i>P</i><sub>2</sub>·<i>V</i><sub>2</sub>, <i>P</i> es la presión del gas y <i>V</i> es su volumen. [[K6 s. 167–169]] A lo largo de una isoterma este producto no cambia, mientras que en una isoterma más caliente al mismo volumen le corresponde una presión mayor. [[K6 s. 167]]</div>
<details class="fk09b-okuma"><summary>Lea el gráfico en dos sentidos</summary>
<p><b>A lo largo de una sola curva.</b> Imagine que pasa el gas inicial a un recipiente más pequeño y avance hacia la izquierda por la línea continua. [[K6 s. 166–167]] En el punto en que la razón de presiones pasa de uno a dos, la razón de volúmenes se ha reducido a la mitad. [[K6 s. 166–167]] Si avanza hacia la derecha por la misma curva, verá que la presión desciende mientras el gas se expande. [[K6 s. 167–168]]</p>
<p><b>Entre las curvas.</b> Ahora, sin cambiar el volumen, compare las dos marcas situadas en la misma posición horizontal. [[K6 s. 167]] La diferencia que ve en vertical muestra que, cuando una cantidad igual de gas se mantiene al mismo volumen, el gas más caliente ejerce una presión mayor sobre la pared. [[K6 s. 167]]</p></details>
<ul class="ozet"><li><b>Inspiración.</b> Al expandirse la cavidad torácica, el volumen pulmonar aumenta y la presión interna desciende por debajo de la presión atmosférica. [[K6 s. 168]] El aire que rodea la nariz y la boca entra en el pulmón por esta diferencia de presión. [[K6 s. 168]]</li>
<li><b>Buceo.</b> A medida que el buceador desciende, aumenta la presión que actúa sobre su cuerpo y, por ejemplo, disminuye el volumen del gas atrapado en una cavidad dental. [[K6 s. 168]] Al ascender a la superficie la presión disminuye y ese mismo gas se expande. [[K6 s. 168]]</li></ul>
<div class="note plain"><b>Nota del Atlas.</b> El párrafo introductorio del libro describe la presión como proporcional al volumen. [[K6 s. 166]] En realidad, como indica la definición de la página siguiente, a temperatura constante la relación es inversamente proporcional. [[K6 s. 167]]</div>
</section>
<section class="wrap blk ders-sec" id="fk09b-tup">
<h2>Botella de oxígeno · De la presión al tiempo restante</h2>
<p class="intro">Para una botella de oxígeno a cien veces la presión atmosférica, el volumen que ocuparía el gas en la atmósfera es aproximadamente cien veces el volumen interno de la botella. [[K6 s. 168–169]]</p>
<div class="viz"><div class="viz-head"><h3>¿A qué partes pertenecen el volumen y la presión?</h3></div><div data-viz="fk09b_tup"></div><p class="viz-cap" aria-live="polite"></p></div>
<p>Durante el llenado, el gas se comprime desde un volumen mayor hasta el interior de la botella. [[K6 s. 168]] Como aumenta el número de moléculas que entran en la botella, se elevan la densidad del gas y la presión en su interior. [[K6 s. 168]] Para estimar el tiempo de uso, convierta primero este gas en su volumen equivalente a presión atmosférica. [[K6 s. 168–169]]</p>
<article class="card fk09b-hesap"><h3>Cálculo · Botella de tipo E parcialmente usada</h3>
<p>Volumen interno de 4,5 L, presión de la botella de 100 bar y flujo de oxígeno deseado de 2,5 L/min. [[K6 s. 168]]</p>
<ol><li><b>Exprese las presiones en la misma unidad.</b> Como 1 bar = 100 kPa, el libro toma la presión de la botella como 10⁴ kPa. [[K6 s. 168]] Aunque la presión atmosférica es <i>P</i><sub>B</sub> = 101,3 kPa, en el cálculo aproximado se usan 100 kPa. [[K6 s. 169]]</li>
<li><b>Volumen en la atmósfera.</b> <i>V</i><sub>B</sub> = <i>P</i><sub>botella</sub>·<i>V</i><sub>botella</sub>/<i>P</i><sub>B</sub> = (10⁴/100) × 4,5 L = 450 L. [[K6 s. 168–169]]</li>
<li><b>Tiempo.</b> El flujo es el volumen suministrado por unidad de tiempo. [[K6 s. 169]] Tiempo ≈ 450 L ÷ (2,5 L/min) = <strong>180 minutos</strong>. [[K6 s. 169]]</li></ol></article>
<details class="fk09b-okuma"><summary>¿Por qué no dividimos directamente 4,5 L entre el flujo?</summary>
<p>Los 4,5 L son el espacio que ocupa en la botella el gas almacenado a alta presión. [[K6 s. 168]] Sin embargo, el volumen necesario para hallar el tiempo es el que ocuparía ese mismo oxígeno a presión atmosférica al salir de la botella. [[K6 s. 168–169]] Expresar ambas presiones en la misma unidad proporciona el factor entre estos dos volúmenes. [[K6 s. 168–169]]</p>
<p>Si mantiene las unidades hasta la última línea, los litros se cancelan y solo quedan los minutos. [[K6 s. 169]] También puede comprobar el resultado a la inversa: administrar 2,5 L por minuto durante 180 minutos equivale a suministrar unos 450 L de oxígeno. [[K6 s. 168–169]]</p></details>
<ul class="ozet"><li><b>Incertidumbre del manómetro.</b> El manómetro de la mayoría de las botellas no es preciso, por lo que en la estimación del tiempo cabe esperar un margen de error notable. [[K6 s. 169]]</li><li><b>Volumen utilizable.</b> Cuando la botella llega a la presión atmosférica, contiene un volumen de gas igual a su propio volumen interno. [[K6 s. 169]] Al corregir el cálculo del libro por este gas residual, de los 450 L se restan los 4,5 L de volumen interno de la botella. [[K6 s. 168–169]]</li></ul>
<details class="fk09b-okuma"><summary>¿Qué tiempo resulta si se corrige por el gas residual?</summary>
<p>Conservando la razón aproximada de presiones que usa el libro, tenga en cuenta solo el gas que queda en la botella. [[K6 s. 168–169]] En este caso el volumen utilizable es 450 − 4,5 = 445,5 L y el tiempo correspondiente es 445,5 ÷ 2,5 = 178,2 minutos. [[K6 s. 168–169]]</p>
<p>Esta corrección y el margen de error del manómetro son dos cuestiones distintas. [[K6 s. 169]] Restar el volumen de gas que quedará dentro no elimina la incertidumbre de la lectura inicial de la presión; por eso, escribir más decimales no hace más exacta la estimación del tiempo. [[K6 s. 169]]</p></details>
</section>
<section class="wrap blk ders-sec" id="fk09b-charles">
<h2>Ley de Charles · Expansión a presión constante</h2>
<p class="intro">En la segunda ley de los gases ideales se mantienen constantes la presión y la cantidad de gas, y el volumen varía en proporción directa a la temperatura absoluta. [[K6 s. 170–171]]</p>
<div class="viz"><div class="viz-head"><h3>Modifique la temperatura absoluta del globo</h3></div><div data-viz="fk09b_charles"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">El contorno discontinuo de la derecha indica el volumen inicial. [[K6 s. 170]] La línea oblicua discontinua es la prolongación de la recta del gas ideal hasta el cero absoluto. [[K6 s. 170–171]]</p></div>
<p>Al calentar el gas de un recipiente que puede expandirse, las moléculas se aceleran y empujan las paredes hacia fuera. [[K6 s. 170]] De dos globos de fiesta con el mismo número de moléculas, el que se deja al sol del mediodía aumenta de volumen, mientras que el que se guarda en el frigorífico se encoge. [[K6 s. 170]]</p>
<p>Al escribir <i>V</i><sub>1</sub>/<i>T</i><sub>1</sub> = <i>V</i><sub>2</sub>/<i>T</i><sub>2</sub>, <i>T</i> está expresada en kelvin (K). [[K6 s. 170–171]] La recta volumen–temperatura se prolonga hasta el cero absoluto, pero al acercarse a este límite el modelo del gas ideal deja de ser válido. [[K6 s. 170–171]] 0 K, que equivale aproximadamente a −273 °C, es la temperatura a la que teóricamente cesa el movimiento molecular. [[K6 s. 170]]</p>
<details class="fk09b-okuma"><summary>En el ejemplo de los dos globos, ¿qué magnitudes comparamos?</summary>
<p>En la primera comparación, los dos globos cerrados tienen el mismo número de moléculas. [[K6 s. 170]] Mientras el globo al sol crece, no entran moléculas nuevas; las mismas moléculas, que se mueven más deprisa, se reparten en un volumen mayor. [[K6 s. 170]] Si el globo se lleva a un ambiente frío, el cambio se invierte. [[K6 s. 170]]</p>
<p>En cambio, en el globo aerostático siguiente la abertura inferior permite la salida de gas. [[K6 s. 171]] Aquí, para explicar la ascensión del globo no basta con seguir solo el cambio de volumen, como en el globo cerrado; hay que comparar la densidad del aire que queda dentro con la del aire exterior. [[K6 s. 171]]</p></details>
<ul class="ozet"><li><b>Globo aerostático.</b> Las moléculas de aire que se calientan ganan energía y se aceleran, y una parte del aire expandido sale por la parte inferior del globo. [[K6 s. 171]] Como el aire caliente que queda en el globo es menos denso que el aire frío exterior, el globo asciende. [[K6 s. 171]]</li>
<li><b>Después del buceo.</b> Las pequeñas burbujas de nitrógeno que hayan quedado en los tejidos pueden expandirse cuando aumenta la temperatura corporal. [[K6 s. 172]] Como pueden agravar la enfermedad por descompresión, después del buceo no se recomiendan los baños calientes ni el ejercicio intenso. [[K6 s. 172]]</li></ul>
</section>
<section class="wrap blk ders-sec" id="fk09b-termometre">
<h2>Termómetro de Bourdon · De la expansión a la lectura de la temperatura</h2>
<p class="intro">En el termómetro de Bourdon, la expansión del gas de un tubo permite seguir la temperatura en la esfera. [[K6 s. 171–172]]</p>
<div class="viz"><div class="viz-head"><h3>Siga la conexión desde la parte que contiene el gas hasta la esfera</h3></div><div data-viz="fk09b_termometre"></div><p class="viz-cap" aria-live="polite"></p></div>
<p>En el ejemplo de la botella de oxígeno, la magnitud que se lee en el manómetro es la presión. [[K6 s. 168–169]] En cambio, en el termómetro de Bourdon, gracias a la conexión entre el tubo y la esfera, la magnitud que se observa es la temperatura. [[K6 s. 171–172]]</p>
</section>
<section class="wrap blk ders-sec" id="fk09b-basinc">
<h2>Ley de Gay-Lussac · Si el volumen es constante, cambia la presión</h2>
<p class="intro">La tercera ley de los gases ideales, que lleva el nombre de Joseph Louis Gay-Lussac, relaciona la presión de un gas a volumen constante con su temperatura absoluta. [[K6 s. 172]]</p>
<div class="viz"><div class="viz-head"><h3>Caliente la botella cerrada hasta el doble de su temperatura inicial</h3></div><div data-viz="fk09b_basinc"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">El volumen de la botella es constante. Los círculos que rodean a las partículas representan las colisiones con la pared. [[K6 s. 172]] La línea oblicua discontinua muestra la prolongación hasta el cero absoluto; cuando el gas se condensa, este modelo deja de ser válido. [[K6 s. 172–173]]</p></div>
<p>De dos botellas idénticas, una se mantiene en una habitación fresca y la otra se deja al sol. En esta última aumenta la energía cinética de las moléculas. [[K6 s. 172]] Las moléculas, que se mueven más deprisa, chocan con más frecuencia contra las paredes rígidas y, por tanto, la presión del gas aumenta. [[K6 s. 172]] En la botella que se enfría, la presión disminuye. [[K6 s. 172]]</p>
<p>La ley de la presión se escribe como <i>P</i><sub>1</sub>/<i>T</i><sub>1</sub> = <i>P</i><sub>2</sub>/<i>T</i><sub>2</sub>. [[K6 s. 172]] Si la recta presión–temperatura se prolonga hasta el eje Celsius, corta el eje en −273,15 °C, es decir, en 0 K. [[K6 s. 172–173]] Se trata de una extrapolación; cuando el gas se condensa y pasa a líquido por debajo del punto de ebullición, la ley no es aplicable. [[K6 s. 172]]</p>
<details class="fk09b-okuma"><summary>¿Qué significa duplicar la temperatura en el gráfico?</summary>
<p>Primero lleve la razón de temperaturas absolutas a 1: este punto indica la presión inicial de la botella. [[K6 s. 172]] Cuando sube la razón de temperaturas a 2, la razón de presiones de la botella, cuyo volumen no cambia, también es 2. [[K6 s. 172]] No puede hacer la misma operación numérica con la temperatura en Celsius, porque la distancia que determina la razón se mide desde el cero absoluto. [[K6 s. 172]]</p>
<p>La diferencia entre los dos ejemplos de exposición al sol está en la pared del recipiente. [[K6 s. 170–172]] Como la pared del globo puede moverse hacia fuera, a presión constante la magnitud que cambia es el volumen; en la botella rígida, como la pared no puede moverse, el mismo calentamiento se manifiesta como un aumento de presión. [[K6 s. 170–172]]</p></details>
<ul class="ozet"><li><b>Grado de llenado.</b> Al determinar cuánto se puede llenar una botella, se tiene en cuenta el aumento de presión que causará una elevación posterior de la temperatura. [[K6 s. 173]] Si la presión alcanza un nivel crítico, la botella puede romperse por su punto más débil y estallar. [[K6 s. 173]]</li>
<li><b>Temperatura de llenado.</b> Las botellas deben llenarse a la temperatura del entorno en el que se almacenarán y utilizarán. [[K6 s. 173]] Las botellas de buceo suelen llenarse en un baño de agua ajustado a la temperatura del lugar de la inmersión. [[K6 s. 173]]</li></ul>
</section>
<section class="wrap blk ders-sec" id="fk09b-birlesik">
<h2>Ley combinada de los gases · La burbuja que asciende a la superficie desde las profundidades</h2>
<p class="intro">Al combinar las leyes de Boyle, Charles y Gay-Lussac, para un gas cuya cantidad no cambia, el producto de la presión por el volumen es proporcional a la temperatura absoluta. [[K6 s. 173]]</p>
<div class="viz"><div class="viz-head"><h3>Primero reduzca la profundidad y después caliente el agua</h3></div><div data-viz="fk09b_kabarcik"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">El círculo discontinuo representa la burbuja a 40 m de profundidad y 10 °C, con un volumen de 20 mL. El contorno exterior indica su tamaño en las condiciones seleccionadas. [[K6 s. 173–174]]</p></div>
<p>Para el estado inicial y el final se escribe <i>P</i><sub>1</sub>·<i>V</i><sub>1</sub>/<i>T</i><sub>1</sub> = <i>P</i><sub>2</sub>·<i>V</i><sub>2</sub>/<i>T</i><sub>2</sub>. [[K6 s. 173–174]] Como la cantidad de gas de la burbuja se conserva mientras la presión ambiente y la temperatura pueden cambiar a la vez, en este ejemplo la ley de Boyle por sí sola no basta. [[K6 s. 173–174]]</p>
<article class="card fk09b-hesap"><h3>Cálculo · De 40 m a la superficie del mar</h3>
<p>El volumen inicial de la burbuja que sale de la botella de un buceador a 40 m es de 20 mL, y la temperatura del agua es de 10 °C a esa profundidad y de 20 °C en la superficie. [[K6 s. 173–174]]</p>
<ol><li><b>Presión absoluta.</b> Suponga que por cada 10 m de descenso la presión aumenta en una atmósfera de superficie (<i>P</i><sub>B</sub>). [[K6 s. 174]] La columna de agua añade 4<i>P</i><sub>B</sub> a 40 m, de modo que la presión total es <i>P</i><sub>B</sub> + 4<i>P</i><sub>B</sub> = 5<i>P</i><sub>B</sub>. [[K6 s. 174]]</li>
<li><b>Unidades.</b> Con el redondeo del libro, las temperaturas son 283 K y 293 K. [[K6 s. 174]] Como la unidad del SI para el volumen es m³, 1 mL = 10⁻⁶ m³ y el volumen inicial es 20 × 10⁻⁶ m³. [[K6 s. 174]]</li>
<li><b>Volumen en la superficie.</b> <i>V</i><sub>superficie</sub> = <i>V</i><sub>profundidad</sub> × (5<i>P</i><sub>B</sub>/<i>P</i><sub>B</sub>) × (293/283) ≈ <strong>104 mL</strong>. [[K6 s. 174]] La caída de presión por sí sola multiplicaría el volumen por cinco; como el agua de la superficie está más caliente, el volumen final supera el quíntuple del inicial. [[K6 s. 174]]</li></ol></article>
<details class="fk09b-okuma"><summary>Separe el efecto de la presión del efecto de la temperatura</summary>
<p>Deje la temperatura del agua en 10 °C y lleve la profundidad de 40 m a 0 m. [[K6 s. 174]] Como la razón de temperaturas sigue siendo 1 y la razón de presiones es 5, la burbuja de 20 mL ocupa 100 mL en la superficie. [[K6 s. 173–174]] Ahora, sin tocar la profundidad, suba la temperatura a 20 °C: la contribución del segundo cambio se puede ver en el extremo superficial del gráfico. [[K6 s. 174]]</p>
<p>Si divide 20 entre 10 sin convertir la temperatura inicial y la final a kelvin, concluirá que el calentamiento duplica el volumen. [[K6 s. 174]] La razón que se necesita en la ecuación es, en cambio, 293/283; por eso el volumen adicional que aporta el calentamiento es mucho menor que el que aporta la caída de presión. [[K6 s. 174]]</p></details>
</section>
<section class="wrap blk ders-sec" id="fk09b-evrensel">
<h2>Ley universal de los gases · Tener en cuenta la cantidad de gas</h2>
<p class="intro">Según la ley de Avogadro, a presión y temperatura constantes, el volumen de un gas es directamente proporcional al número de partículas. [[K6 s. 175]] Al añadir esta relación a la ley combinada se obtiene <i>P</i>·<i>V</i> = <i>n</i>·<i>R</i>·<i>T</i>. [[K6 s. 175]]</p>
<div class="viz"><div class="viz-head"><h3>Modifique la masa de oxígeno en condiciones estándar</h3></div><div data-viz="fk09b_mol"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">La masa de oxígeno se convierte en número de moles y el volumen se calcula con la ecuación. [[K6 s. 175–177]]</p></div>
<h3>De tres leyes a una sola ecuación</h3>
<table class="tbl"><thead><tr><th>Ley</th><th>Se mantiene constante</th><th>Relación</th></tr></thead><tbody>
<tr><th scope="row">Boyle</th><td>T, n</td><td>PV = constante [[K6 s. 167]]</td></tr>
<tr><th scope="row">Charles</th><td>P, n</td><td>V/T = constante [[K6 s. 170–171]]</td></tr>
<tr><th scope="row">Gay-Lussac</th><td>V, n</td><td>P/T = constante [[K6 s. 172]]</td></tr>
<tr><th scope="row">Combinada</th><td>n</td><td>PV/T = constante [[K6 s. 173]]</td></tr>
<tr><th scope="row">Avogadro</th><td>P, T</td><td>V/n = constante [[K6 s. 175]]</td></tr>
<tr><th scope="row">Universal</th><td>—</td><td>PV = nRT [[K6 s. 175]]</td></tr>
</tbody></table>
<div class="viz"><div class="viz-head"><h3>¿Cómo influyen la cantidad de gas y la temperatura en la isoterma?</h3></div><div data-viz="fk09b_yasalar"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">La curva discontinua muestra las condiciones iniciales y la curva continua, la cantidad de gas y la temperatura seleccionadas. [[K6 s. 175]]</p></div>
<ol class="iskelet"><li><b>Siga primero el mismo gas.</b> Si la temperatura no cambia, según la ley de Boyle, el producto de la presión por el volumen permanece constante. [[K6 s. 167]] Al suprimir esta condición, puede deducir el nuevo valor del producto a partir de cómo cambia con la temperatura el volumen a presión constante o la presión a volumen constante. [[K6 s. 170–173]] Por ambos caminos se llega a la conclusión de que el producto <i>PV</i> cambia en la misma proporción que la temperatura absoluta. [[K6 s. 173]]</li>
<li><b>Después cambie la cantidad de gas.</b> Si, a la misma temperatura y presión, una segunda muestra de gas contiene más partículas que la primera, su volumen es mayor en la misma proporción. [[K6 s. 175]] Por eso el valor de <i>PV</i>/<i>T</i> no puede ser el mismo número para cualquier cantidad de gas; cuando expresamos la cantidad de gas en moles, este valor es <i>nR</i>. [[K6 s. 175–177]]</li>
<li><b>Elija la incógnita.</b> En el problema de la burbuja, como la cantidad de gas es la misma en el estado inicial y en el final, no hace falta saber cuántos moles de gas hay. [[K6 s. 173–174]] En cambio, en el ejemplo en que se pesa el oxígeno no se comparan el estado inicial y el final; el número de moles obtenido a partir de la masa basta para calcular el volumen en un único estado. [[K6 s. 175–177]]</li></ol>
<p>Si se conocen la cantidad de gas y la temperatura, se puede hallar el volumen a partir de la presión medida o la presión a partir del volumen conocido. [[K6 s. 175]] Por ejemplo, en una botella de volumen y temperatura conocidos, midiendo la presión puede calcular la cantidad de gas con <i>n</i> = <i>P</i>·<i>V</i>/(<i>R</i>·<i>T</i>). [[K6 s. 175–176]]</p>
<ul class="ozet"><li><b>Magnitudes mecánicas.</b> <i>P</i> es la presión absoluta (Pa) y <i>V</i> es el volumen (m³). [[K6 s. 175–177]]</li>
<li><b>Cantidad de sustancia y temperatura.</b> <i>n</i> indica la cantidad de gas en moles y <i>T</i>, la temperatura absoluta en kelvin. [[K6 s. 175–177]]</li>
<li><b>Constante de los gases.</b> Cuando se usa <i>R</i> = 8,31 J·K<sup>−1</sup>·mol<sup>−1</sup>, las demás unidades deben ser compatibles con esta constante. [[K6 s. 177]] La K de la constante indica en qué unidad debe introducirse la temperatura; confundir la unidad de volumen es la fuente de error más frecuente en esta ecuación. [[K6 s. 177]]</li></ul>
<article class="card fk09b-hesap"><h3>Cálculo · 32 g de oxígeno al nivel del mar</h3>
<p>Salvo en condiciones extremas, el oxígeno se encuentra en estado gaseoso. [[K6 s. 176]] En las condiciones estándar de temperatura y presión (STP) que usa el libro, la temperatura es de 0 °C ≈ 273 K y la presión al nivel del mar es de 101,3 kPa. [[K6 s. 176]]</p>
<ol><li><b>De la masa a los moles.</b> La masa atómica del oxígeno es 16, pero el gas está formado por moléculas diatómicas de O₂. [[K6 s. 176]] Como la masa molecular es 32 y la masa molar es 32 g/mol, <i>n</i> = 32 g ÷ (32 g/mol) = 1 mol. [[K6 s. 176]]</li>
<li><b>De los moles al volumen.</b> <i>V</i> = <i>nRT</i>/<i>P</i> = (1 × 8,31 × 273) / 101 300 ≈ 0,0224 m³. [[K6 s. 175–177]]</li>
<li><b>Conversión a litros.</b> Como 1 m³ = 1000 L, el volumen que ocupa un mol en estas condiciones es de aproximadamente <strong>22,4 L</strong>. [[K6 s. 176–177]]</li></ol></article>
<details class="fk09b-okuma"><summary>Compruebe el cálculo haciéndolo a la inversa</summary>
<p>Cuando selecciona 16 g en la figura, no está cambiando la masa atómica; está cambiando la masa de la muestra de oxígeno que se pesa. [[K6 s. 175–176]] Como el oxígeno sigue siendo diatómico, la masa molar se mantiene en 32 g/mol y esta vez la cantidad de gas es medio mol. [[K6 s. 176]] A la misma presión y temperatura, el volumen también debe ser la mitad del hallado para un mol, es decir, unos 11,2 L. [[K6 s. 175–177]]</p>
<p>Al hacer la operación inversa con la presión medida en una botella, escriba primero el volumen en metros cúbicos en lugar de litros. [[K6 s. 175–177]] Después divida el producto de la presión absoluta por el volumen entre el producto de la constante de los gases por la temperatura absoluta para obtener el número de moles. [[K6 s. 175–177]]</p></details>
</section>
<section class="wrap blk ders-sec" id="fk09b-p1"><h2>Part I · Verdadero/falso múltiple</h2>
<p>Evalúe cada afirmación por separado y compruebe la justificación de su respuesta.</p>
<div class="viz"><div data-viz="mtf" data-q="fk09b-1"></div></div>
<div class="viz"><div data-viz="mtf" data-q="fk09b-2"></div></div>
<div class="viz"><div data-viz="mtf" data-q="fk09b-3"></div></div></section>
<section class="wrap blk ders-sec" id="fk09b-p2"><h2>Part II · SOE 2</h2>
<div class="card soe-soru"><span class="tag basic">Pregunta inicial</span><p>Una botella de oxígeno de tipo E tiene un volumen interno de 4,5 L y un manómetro que marca 100 bar. [[K6 s. 168]] ¿Cómo estimaría el tiempo de uso para un flujo de 2,5 L/min y qué incertidumbres comunicaría? [[K6 s. 168–169]]</p></div>
<h3>Esquema de respuesta</h3><ol class="iskelet">
<li>Suponga que la temperatura es constante y relacione, mediante la ley de Boyle, el volumen del gas en la botella con su volumen equivalente a presión atmosférica. [[K6 s. 167–169]]</li>
<li>Si usa 10⁴ kPa para la botella y aproximadamente 100 kPa para la atmósfera, la razón de presiones es 100. [[K6 s. 168–169]]</li>
<li>Divida 4,5 × 100 = 450 L entre 2,5 L/min y obtenga aproximadamente 180 minutos. [[K6 s. 168–169]]</li>
<li>La precisión del manómetro es limitada y dentro de la botella queda gas a presión atmosférica. [[K6 s. 169]]</li>
<li>Si se calienta la botella cerrada, aunque la cantidad de gas permanezca igual, a volumen constante la presión aumenta. [[K6 s. 172–173]]</li></ol>
<div class="cols"><div class="note"><b>Dibuje.</b> Coloque la presión en el eje vertical y el volumen en el horizontal y dibuje dos isotermas. [[K6 s. 167–168]] Para un mismo volumen, sitúe por encima la isoterma de mayor temperatura. [[K6 s. 167]]</div>
<div class="note plain"><b>Posibles preguntas adicionales.</b> ¿Para qué sirve el baño de agua al llenar una botella de buceo? [[K6 s. 173]] ¿Qué dos temperaturas hay que conocer para calcular el volumen en la superficie de una burbuja que asciende? [[K6 s. 174]] ¿Cómo se halla el número de moles de la botella a partir de la presión? [[K6 s. 175–176]]</div></div></section>
<section class="wrap blk ders-sec" id="fk09b-ozet"><h2>Resumen</h2>
<ul class="ozet"><li>El modelo del gas ideal ayuda a predecir el comportamiento de los gases reales en determinadas condiciones; la concordancia disminuye con moléculas muy grandes y con temperaturas o presiones extremas. [[K6 s. 177]]</li>
<li>Las presiones parciales de los componentes de una mezcla suman la presión total. [[K6 s. 177]]</li>
<li>A temperatura constante, la presión disminuye al aumentar el volumen; cuando los pulmones se expanden, este descenso atrae el aire hacia el interior. [[K6 s. 168]]</li>
<li>Un gas que se calienta se expande a presión constante; si su volumen es constante, su presión aumenta, y en una botella un aumento lo bastante grande puede provocar una explosión. [[K6 s. 170–173]]</li>
<li>Los dos estados de una cantidad constante de gas se comparan con <i>PV</i>/<i>T</i>; cuando se tiene en cuenta el número de moles se usa <i>PV</i> = <i>nRT</i>. [[K6 s. 173–175]]</li></ul>
<div data-viz="tamam" data-modul="fizik" data-bolum="09b"></div>
<nav class="ders-gec" aria-label="Entre lecciones"><a href="#/dersler/fizik/09a">← Gas ideal, ley de Avogadro y presión parcial</a><a href="#/dersler/fizik/10">Siguiente: Difusión, ósmosis y solubilidad →</a></nav></section>`,
};
