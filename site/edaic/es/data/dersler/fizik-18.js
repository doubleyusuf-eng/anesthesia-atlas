VERI.sorular = VERI.sorular || {};
VERI.sorular['fk18-1'] = {
  no: 1, kok: 'Corriente eléctrica, diferencia de potencial y ley de Ohm', kagit: 'Paper A · Física', kaynak: '[[K6 s. 302–306]]',
  onermeler: [
    { t: 'En los esquemas de circuitos, la flecha de la corriente convencional I se dibuja del polo positivo al negativo.', d: true, n: 'Aunque los electrones fluyen del negativo al positivo, por convención el sentido de la corriente se indica del positivo al negativo. [[K6 s. 303]]' },
    { t: 'Al aumentar la longitud de un hilo conductor, disminuye su resistencia eléctrica.', d: false, n: 'La resistencia del hilo aumenta con la longitud y disminuye al aumentar la sección. [[K6 s. 303]]' },
    { t: '1 voltio es la diferencia de potencial que requiere 1 julio de energía para desplazar 1 culombio de carga entre dos puntos.', d: true, n: 'La definición del voltio basada en la energía es el gasto de 1 julio de energía por unidad de carga (1 C). [[K6 s. 304]]' },
    { t: 'En un hilo metálico, la vibración atómica que aumenta con el calentamiento facilita el movimiento de los electrones.', d: false, n: 'Los metales suelen conducir mejor a bajas temperaturas; al subir la temperatura, los átomos que vibran obstaculizan el flujo de electrones. [[K6 s. 308]]' },
    { t: 'La corriente que atraviesa una resistencia de 240 Ω conectada a una fuente de 6 V es de 1 A.', d: false, n: 'Según la ley de Ohm, I = 6 V / 240 Ω = 0,025 A, es decir, 25 mA. [[K6 s. 305–306]]' },
  ],
};
VERI.sorular['fk18-2'] = {
  no: 2, kok: 'Conductores, semiconductores y leyes de Kirchhoff', kagit: 'Paper A · Física', kaynak: '[[K6 s. 306–310]]',
  onermeler: [
    { t: 'El silicio puro muestra a temperatura ambiente una conductividad alta, similar a la de los metales.', d: false, n: 'Los cuatro electrones de valencia del silicio puro están fuertemente ligados a los átomos vecinos; a temperatura ambiente es un aislante eficaz. [[K6 s. 307]]' },
    { t: 'El suero fisiológico y la sangre se consideran conductores porque contienen iones disueltos.', d: true, n: 'El suero fisiológico contiene iones disueltos y la sangre también figura entre los ejemplos de conductores del libro. [[K6 s. 306–307]]' },
    { t: 'El diodo deja pasar la corriente solo en un sentido, mientras que el transistor puede controlar una corriente mayor con una corriente pequeña.', d: true, n: 'El diodo, fabricado con capas de semiconductores con distinto dopaje, es unidireccional, y el transistor se comporta como un interruptor que es la base del amplificador. [[K6 s. 308]]' },
    { t: 'Los termistores solo pueden fabricarse con semiconductores de coeficiente de temperatura negativo.', d: false, n: 'Los termistores se fabrican con semiconductores y, según el material elegido, pueden tener coeficiente de temperatura positivo o negativo. [[K6 s. 308]]' },
    { t: 'Según la segunda ley de Kirchhoff, la suma algebraica de los cambios de tensión alrededor de una malla cerrada es cero.', d: true, n: 'La tensión total de las fuentes en la malla cerrada se equilibra con la suma de las caídas de tensión en los elementos del circuito. [[K6 s. 309–310]]' },
  ],
};
VERI.sorular['fk18-3'] = {
  no: 3, kok: 'Potencia eléctrica, asociación de resistencias y puente de Wheatstone', kagit: 'Paper A · Física', kaynak: '[[K6 s. 310–314]]',
  onermeler: [
    { t: 'La resistencia equivalente de dos resistencias positivas conectadas en paralelo es menor incluso que la menor de ellas.', d: true, n: 'En la conexión en paralelo se suman las inversas de las resistencias, por lo que la resistencia equivalente es menor que la de cada rama. [[K6 s. 311]]' },
    { t: 'Si se conecta a la salida de un divisor de tensión una carga de la misma resistencia que R₂, la tensión de salida se mantiene en su valor sin carga.', d: false, n: 'Como la carga toma corriente, la tensión en R₂ disminuye; para que el error sea pequeño, la resistencia de la carga debe ser mucho mayor que R₂. [[K6 s. 312]]' },
    { t: 'La potencia eléctrica es igual al producto de la tensión por la corriente del circuito (V·I).', d: true, n: 'La potencia se escribe P = V·I y, con la ley de Ohm, puede expresarse como I²·R o V²/R. [[K6 s. 310]]' },
    { t: 'Cuando el puente de Wheatstone está en equilibrio, no pasa corriente por el voltímetro situado entre los puntos A y B.', d: true, n: 'Cuando se igualan las salidas de los dos divisores de tensión, V_O es cero y no circula corriente por la rama del puente. [[K6 s. 313]]' },
    { t: 'La galga extensiométrica de un transductor de presión arterial muestra, según la presión, cambios de resistencia muy pequeños.', d: true, n: 'El cambio de resistencia de la galga es muy pequeño; por eso se necesita un circuito sensible como el puente de Wheatstone. [[K6 s. 312–313]]' },
  ],
};

(function () {
  const nav = [
    ['akim', 'Corriente'], ['potansiyel', 'Tensión y Ohm'], ['madde', 'Conductor y semiconductor'],
    ['kirchhoff', 'Kirchhoff'], ['guc', 'Potencia y energía'], ['direnc', 'Resistencias'],
    ['bolucu', 'Error de carga'], ['wheatstone', 'Wheatstone'], ['p1', 'Part I'], ['p2', 'Part II'], ['ozet', 'Resumen'],
  ];
  function sekil(ad, baslik, alt) {
    return `<div class="viz"><div class="viz-head"><h3>${baslik}</h3></div><div data-viz="fk18_${ad}"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">${alt}</p></div>`;
  }
  SAYFALAR['dersler/fizik/18'] = {
    grup: 'dersler', eyebrow: 'Física · Capítulo 18', baslik: 'Fundamentos de la electricidad y puente de Wheatstone',
    lede: 'La corriente eléctrica es un flujo de carga impulsado por una diferencia de potencial. [[K6 s. 302–304]] En la medición de la presión arterial, el puente de Wheatstone convierte el pequeño cambio de resistencia del transductor en una tensión que el monitor puede procesar. [[K6 s. 312–313]]',
    html: `
<nav class="wrap ders-nav" aria-label="En esta lección">${nav.map(([id, ad], i) => `<button type="button" data-scroll="fk18-${id}"><span>${i + 1}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="fk18-akim">
<h2>Corriente eléctrica y portadores de carga</h2>
<p class="intro">La corriente eléctrica es el flujo de carga eléctrica en un conductor o en una disolución iónica. [[K6 s. 302]]</p>
${sekil('akim', '¿Corriente convencional o flujo de electrones?', 'El sentido de movimiento de los portadores de carga es esquemático en las opciones de pila y CA. [[K6 s. 303–304]]')}
<p>Los primeros registros de la electricidad se basan en que los antiguos egipcios observaron que los peces del Nilo podían dar una descarga a quienes entraban en el agua, y en que los antiguos griegos advirtieron que el ámbar frotado (en griego <i>elektron</i>) atraía otras sustancias (electricidad estática). [[K6 s. 302]] En el siglo 17 se acuñó a partir de esta raíz el término inglés «electricity». [[K6 s. 302]]</p>
<p>Los protones del núcleo atómico tienen carga positiva y los electrones que lo rodean, negativa; cada electrón porta una carga de <b>−1,602 × 10⁻¹⁹ culombios (C)</b>. [[K6 s. 302–303]]</p>
<ul>
<li><b>Portador en los metales.</b> Los metales contienen un «mar de electrones» libres, no ligados a un núcleo concreto; la corriente la forma el movimiento de estos electrones. [[K6 s. 302–303]]</li>
<li><b>Portador en las disoluciones.</b> La corriente puede originarse no solo por electrones, sino también por el flujo de iones de carga positiva o negativa (electrolitos) en la disolución. [[K6 s. 302]]</li>
<li><b>Unidad y símbolo.</b> La corriente (<i>I</i> o <i>i</i>) se mide en amperios (A); 1 amperio es el paso de 1 culombio de carga por un punto fijo en 1 segundo. [[K6 s. 303]]</li>
<li><b>Analogía de la presa y la tubería.</b> Cuanto más alta es la presa, mayor es la presión sobre la tubería del fondo; con la misma presión impulsora, cuanto más corta y ancha es la tubería, mayor es el caudal (ley de Hagen–Poiseuille, capítulo 8). [[K6 s. 302–303]]</li>
<li><b>Resistencia del hilo.</b> La resistencia eléctrica limita el flujo de carga en el hilo; aumenta al alargarse el hilo, disminuye al aumentar la sección y los metales suelen conducir mejor a bajas temperaturas. [[K6 s. 303]]</li>
</ul>
<div class="cols">
<div class="card"><h3>Corriente continua (CC)</h3><p>La corriente que sale de una fuente de energía como una pila fluye siempre en el mismo sentido. [[K6 s. 303]] En el circuito externo de la pila los electrones van del polo negativo (−) al positivo (+), pero en los esquemas la flecha <i>I</i> se dibuja por convención del positivo al negativo. [[K6 s. 303]]</p></div>
<div class="card"><h3>Corriente alterna (CA)</h3><p>Como en la electricidad de la red, el sentido del flujo de la corriente y de los electrones se invierte a intervalos regulares. [[K6 s. 303–304]] Los electrones que se mueven hacia delante durante un semiciclo se mueven hacia atrás en el siguiente. [[K6 s. 303–304]]</p></div>
</div>
<div class="card"><h3>¿Qué atraviesa la sección de un hilo?</h3>
<p>La carga es una de las propiedades fundamentales de la materia. [[K6 s. 302]] Con el culombio expresamos la cantidad de carga y con el amperio la velocidad a la que esa carga pasa por un punto. [[K6 s. 302–303]] Imagine una sección del hilo: si en el mismo tiempo pasa más carga por ella, la corriente aumenta. [[K6 s. 303]]</p>
<p>En la tubería del fondo de la presa, lo que pone el agua en movimiento es la presión, y el agua de una presa alta transfiere más energía. [[K6 s. 302]] El efecto impulsor equivalente en el hilo es la diferencia de potencial, pero incluso con la misma longitud y sección, metales distintos conducen la corriente con distinta facilidad. [[K6 s. 303–304]]</p></div>
<aside class="note plain"><b>Nota del Atlas.</b> El libro escribe que el electrón se descubrió en 1888 y atribuye el hallazgo a «J. J. Thompson»; según la historia establecida, J. J. Thomson descubrió el electrón en 1897. [[K6 s. 303]]</aside>
<details><summary>¿Por qué en el esquema del circuito la flecha apunta en sentido contrario al movimiento de los electrones?</summary><p>Cuando se descubrió la electricidad no se sabía que el principal portador de carga fuera el electrón; cuando se comprendió que el electrón tiene carga negativa, la convención de que la corriente fluye del positivo al negativo ya estaba establecida. [[K6 s. 303]] Si en la figura selecciona «Flujo de electrones (CC)», verá que los puntos avanzan en sentido contrario, del polo − al +. [[K6 s. 303]]</p></details>
</section>

<section class="wrap blk ders-sec" id="fk18-potansiyel">
<h2>Potencial eléctrico y ley de Ohm</h2>
<p class="intro">La tensión, la diferencia de potencial o la fuerza electromotriz (FEM) puede entenderse como la presión o fuerza que empuja las cargas por un conductor. [[K6 s. 304]]</p>
${sekil('ohm', 'Ley de Ohm: V = I · R', 'Cambie la tensión y la resistencia con los controles deslizantes y observe la corriente. [[K6 s. 305–306]]')}
<p>La diferencia de tensión entre dos nudos (puntos) de un circuito se denomina diferencia de potencial y su unidad es el voltio (V). [[K6 s. 304]] Si se necesita un julio (J) de energía para desplazar un culombio de carga, esa diferencia es de 1 V. [[K6 s. 304]] La definición del voltio a partir del circuito es la tensión que hace pasar una corriente de 1 A por una resistencia de 1 Ω. [[K6 s. 304]]</p>
<p>La tensión puede escribirse con signo positivo o negativo para indicar el sentido del flujo y suele expresarse con prefijos: microvoltio (1 μV = 1 × 10⁻⁶ V), milivoltio (1 mV = 1 × 10⁻³ V) y kilovoltio (1 kV = 1 × 10³ V). [[K6 s. 304]] La red doméstica del Reino Unido es de 230–240 V CA, mientras que en EE. UU. es de 110–120 V CA; muchos aparatos electrónicos pequeños funcionan con CC de baja tensión (1,5–24 V) suministrada por pilas o transformadores. [[K6 s. 304]]</p>
<p>Al pasar de la analogía de la presa al circuito, lea la tensión entre los dos extremos: esta magnitud indica cuánta energía corresponde al desplazamiento de un culombio de carga. [[K6 s. 304]] Si aumenta la diferencia entre los extremos del mismo hilo, también aumenta la energía transferida por unidad de carga. [[K6 s. 304]] La red suministra tensión alterna a viviendas e industria. [[K6 s. 304]]</p>
<div class="tbl-wrap"><table class="tbl fk18-tablo"><caption>Tabla 18.1 · Tensiones típicas de fenómenos eléctricos habituales [[K6 s. 304–305]]</caption><thead><tr><th>Ejemplo</th><th>Tensión típica</th></tr></thead><tbody>
<tr><td>EEG</td><td>50 μV [[K6 s. 304]]</td></tr>
<tr><td>ECG</td><td>1 mV [[K6 s. 304]]</td></tr>
<tr><td>Estimulador de nervio periférico</td><td>9 V [[K6 s. 304]]</td></tr>
<tr><td>Batería de coche</td><td>12 V [[K6 s. 304]]</td></tr>
<tr><td>Electricidad de la red</td><td>240 V [[K6 s. 304]]</td></tr>
<tr><td>Desfibrilador externo</td><td>3–5 kV [[K6 s. 305]]</td></tr>
<tr><td>Diatermia</td><td>200 V–10 kV [[K6 s. 305]]</td></tr>
<tr><td>Líneas de transmisión de energía</td><td>250–400 kV [[K6 s. 305]]</td></tr>
</tbody></table></div>
<p>Salvo los <b>superconductores</b> a temperaturas muy bajas, toda sustancia que conduce corriente tiene una resistencia; cuanto menor es la resistencia, mayor es la corriente que circula con la misma diferencia de potencial. [[K6 s. 305]] Según la <b>ley de Ohm</b>, la diferencia de potencial entre dos puntos es igual al producto de la resistencia por la corriente: <b><i>V</i> = <i>I</i> · <i>R</i></b>. [[K6 s. 305]] Si la tensión se toma en voltios (V) y la resistencia en ohmios (Ω), la corriente resulta en amperios (A); conocidas dos de las tres magnitudes, la tercera puede calcularse con la pirámide de Ohm. [[K6 s. 305]]</p>
<div class="card fk18-hesap"><h3>Cálculo · Corriente a través de una resistencia</h3>
<p>Para hallar la corriente que atraviesa una resistencia de 240 Ω conectada a una fuente de 6 V, reordene la ley de Ohm: <i>I</i> = <i>V</i> / <i>R</i>. [[K6 s. 305–306]] Al sustituir los valores se obtiene <i>I</i> = 6 V / 240 Ω = 0,025 A = <b>25 mA</b>. [[K6 s. 306]]</p></div>
<details><summary>¿Cómo se interpretan juntas la pirámide de Ohm y la tabla 18.1?</summary>
<p>Lea la tensión (<i>V</i>) del vértice de la pirámide como el producto de la corriente (<i>I</i>) por la resistencia (<i>R</i>) de la base: al tapar un valor, el cociente o el producto de los otros dos da la magnitud buscada. [[K6 s. 305]] Para hallar la resistencia, tape la <i>R</i> de la base de la pirámide: se obtiene <i>R</i> = <i>V</i> / <i>I</i>. [[K6 s. 305]] En el circuito de ejemplo puede usarlo como comprobación inversa: 6 V / 0,025 A = 240 Ω. [[K6 s. 305–306]]</p>
<p>Para comparar las filas de EEG y ECG, pase primero a la misma unidad: 1 mV son 1000 μV y la tensión del ECG de la tabla es 20 veces la del EEG. [[K6 s. 304]] En el gráfico de Ohm, si mantiene la tensión en 6 V y reduce la resistencia de 240 Ω a 120 Ω, la corriente sube de 25 mA a 50 mA. [[K6 s. 305–306]]</p></details>
</section>

<section class="wrap blk ders-sec" id="fk18-madde">
<h2>Conductores, aislantes y semiconductores</h2>
<p class="intro">Según su resistencia eléctrica, las sustancias se dividen en tres grupos: conductores, semiconductores y aislantes. [[K6 s. 306–307]]</p>
${sekil('bant', 'Portadores de carga según el material', 'Elija el material y compare qué electrones pueden transportar la carga; el dibujo es esquemático y los niveles de energía no están a escala. [[K6 s. 306–308]]')}
<p>En los buenos conductores como el cobre, un gran número de electrones forman un «mar» débilmente ligado a los núcleos, mientras que en los aislantes los electrones están fuertemente ligados y no pueden participar en la conducción. [[K6 s. 306]] En la vida diaria, la conductividad de los metales es la razón por la que no se debe meter un tenedor en la tostadora, y la de las aguas salinas con electrolitos, la razón por la que no se debe dejar caer un secador de pelo en el agua del baño. [[K6 s. 306]]</p>
<p>El <b>plasma</b>, un gas ionizado, también conduce la electricidad y hace funcionar las lámparas fluorescentes y las bombillas de bajo consumo. [[K6 s. 306]] El cuerpo humano es un buen conductor porque está formado en su mayor parte por agua con iones disueltos; sin embargo, la piel, sobre todo si está seca, ofrece una resistencia considerable y protege en parte frente a las lesiones por descarga eléctrica. [[K6 s. 307]]</p>
<div class="tbl-wrap"><table class="tbl fk18-tablo"><caption>Tabla 18.2 · Ejemplos de aislantes y conductores [[K6 s. 306–307]]</caption><thead><tr><th>Aislantes</th><th>Conductores</th></tr></thead><tbody>
<tr><td>Madera, plástico, cerámica [[K6 s. 306–307]]</td><td>Metales, suero fisiológico (solución salina) [[K6 s. 306]]</td></tr>
<tr><td>Guantes de látex, botas de goma [[K6 s. 307]]</td><td>Tejido blando, sangre, fibras nerviosas [[K6 s. 307]]</td></tr>
<tr><td>Ruedas de la cama de hospital, aislamiento del cable del marcapasos [[K6 s. 307]]</td><td>Electrodos de ECG, núcleo conductor del cable del marcapasos [[K6 s. 307]]</td></tr>
</tbody></table></div>
<div class="cols">
<div class="card"><h3>Semiconductor y dopaje</h3><p>La resistencia de los semiconductores está entre la de un buen conductor y la de un buen aislante, y la mayoría se fabrica con silicio (grupo IV). [[K6 s. 307]] Los cuatro electrones de valencia del silicio forman con los átomos vecinos una red cristalina unida por enlaces covalentes, similar a la del carbono; a temperatura ambiente el silicio puro es un aislante eficaz y a temperatura alta la agitación térmica libera unos pocos electrones. [[K6 s. 307]]</p><p>Al añadir pequeñas cantidades de impurezas con tres o cinco electrones externos («dopaje»), se crea en la red un exceso de electrones o «huecos»; como el hueco puede llenarse con un electrón del átomo vecino, aumenta la conducción. [[K6 s. 307]]</p></div>
<div class="card"><h3>Bandas de energía y componentes electrónicos</h3><p>Los electrones de la banda de valencia, de baja energía, absorben energía y saltan a la banda de conducción, de alta energía, donde pueden moverse libremente; en el semiconductor dopado hay muchos niveles de conducción adicionales de menor energía. [[K6 s. 307–308]]</p><p>Al unir semiconductores distintos se fabrican el <b>diodo</b>, que deja pasar la corriente en un solo sentido, y el <b>transistor</b>, que controla una corriente grande con una pequeña (base del amplificador). [[K6 s. 308]] Al miniaturizar estos componentes se obtienen los circuitos integrados (microchips). [[K6 s. 308]] Los microprocesadores de ordenadores, monitores de pacientes y teléfonos inteligentes pueden contener millones o incluso miles de millones de transistores. [[K6 s. 308]]</p></div>
</div>
<p><b>¿Cómo transporta carga un hueco?</b> Un electrón de un átomo vecino puede pasar al enlace incompleto que rodea al átomo dopante. [[K6 s. 307]] Entonces queda un hueco donde estaba el electrón y un electrón del siguiente vecino puede llenarlo. [[K6 s. 307]] En una red con exceso de electrones, en cambio, el electrón libre puede desplazarse directamente. [[K6 s. 307]] En ambos casos la carga se transporta a lo largo de la red. [[K6 s. 307]]</p>
<p><b>Cambio de la resistencia con la temperatura.</b> En los hilos metálicos, al subir la temperatura los átomos vibran y obstaculizan el flujo de electrones, por lo que la resistencia suele aumentar (<b>coeficiente de temperatura positivo</b>). [[K6 s. 308]] En los semiconductores, el aumento de energía térmica lleva más electrones a la banda de conducción, por lo que la resistencia suele disminuir (<b>coeficiente de temperatura negativo</b>). [[K6 s. 308]] Los <b>termistores</b>, fabricados con semiconductores y usados para medir la temperatura, pueden tener coeficiente de temperatura positivo o negativo según el material elegido (capítulo 4). [[K6 s. 308]]</p>
<aside class="note plain"><b>Nota del Atlas.</b> En el ejemplo del dopaje, el libro sitúa el fósforo en el grupo III y el boro en el grupo V. [[K6 s. 307]] El boro es un elemento del grupo III y con sus tres electrones de valencia crea un hueco, mientras que el fósforo es un elemento del grupo V y con sus cinco electrones de valencia aporta un exceso de electrones. [[K6 s. 307]]</aside>
<details><summary>Siga paso a paso la banda de valencia, la banda de conducción y el comportamiento del termistor</summary>
<ol>
<li><b>Semiconductor puro.</b> A temperatura ambiente los electrones están fuertemente ligados en la banda de valencia, de baja energía; el intervalo de energía necesario para pasar a la banda de conducción es grande. [[K6 s. 307–308]]</li>
<li><b>Efecto del dopaje.</b> Como aparecen nuevos niveles de conducción a energías bajas, los electrones o los huecos que se llenan desde el átomo vecino se mueven con más facilidad a lo largo de la red. [[K6 s. 307–308]]</li>
<li><b>Aumento de temperatura.</b> En el metal aumenta la vibración atómica y obstaculiza a los electrones (la resistencia aumenta); en el semiconductor la energía térmica lleva más electrones a la banda de conducción (la resistencia disminuye). [[K6 s. 308]]</li>
</ol></details>
</section>

<section class="wrap blk ders-sec" id="fk18-kirchhoff">
<h2>Leyes de Kirchhoff para circuitos</h2>
<p class="intro">La conservación de la carga en el circuito y el equilibrio de tensiones en una malla cerrada se explican con las dos leyes de Kirchhoff. [[K6 s. 308–310]]</p>
${sekil('kirchhoff', 'Corriente en el nudo, equilibrio de tensión en la malla', 'Observe el sentido de las flechas en el nudo y el signo de los cambios de tensión en la malla cerrada. [[K6 s. 308–310]]')}
<ul>
<li><b>Primera ley (ley de las corrientes).</b> La suma con signo de las corrientes que entran y salen de un nudo (unión) del circuito es siempre cero. [[K6 s. 308–309]] En la figura, las corrientes que entran en el nudo se toman como positivas (<i>I</i>₁, <i>I</i>₂, <i>I</i>₃), las que salen con signo contrario (<i>I</i>₄, <i>I</i>₅), y la corriente que entra es igual a la que sale. [[K6 s. 309]]</li>
<li><b>Segunda ley (ley de las tensiones).</b> Cuando la corriente atraviesa una resistencia, la tensión «cae», es decir, el potencial a un lado de la resistencia es mayor que al otro; con la misma corriente, las caídas de tensión en resistencias en serie se suman. [[K6 s. 309]] Como la resistencia del hilo es muy baja, la caída de tensión a lo largo del hilo es muy pequeña. [[K6 s. 309]]</li>
<li><b>Suma de la malla cerrada.</b> La pila aporta una ganancia de tensión en la malla cerrada mientras que en las resistencias la tensión cae; en una red cerrada la tensión total es igual a la suma de todas las caídas de tensión y la suma algebraica con sus signos es cero: <i>V</i><sub>AB</sub> + <i>V</i><sub>BC</sub> + <i>V</i><sub>CD</sub> + <i>V</i><sub>DA</sub> = 0 V. [[K6 s. 309–310]]</li>
</ul>
<div class="card fk18-hesap"><h3>Elija el signo y plantee la ecuación</h3>
<p>Escriba en el lado izquierdo la magnitud de las tres flechas dibujadas hacia el nudo y en el lado derecho la de las dos flechas que se alejan de él: <i>I</i>₁ + <i>I</i>₂ + <i>I</i>₃ = <i>I</i>₄ + <i>I</i>₅. [[K6 s. 308–309]] Si pasa todos los términos a un solo lado, los dos últimos cambian de signo. [[K6 s. 309]]</p>
<p>En la malla, el paso de D a A por la pila es una ganancia de tensión. [[K6 s. 310]] Si avanza en el mismo sentido y resta las caídas de las resistencias, vuelve al potencial del punto de partida. [[K6 s. 309–310]] En la ecuación de la malla exprese cada término en voltios y en la ecuación del nudo, cada término en amperios. [[K6 s. 303–304]]</p></div>
<details><summary>¿Cómo se aplican las dos leyes de Kirchhoff en un mismo circuito?</summary>
<p>Al elegir una unión, recuerde que la corriente es flujo de carga: la cantidad de carga que entra en el nudo debe ser igual a la que sale, porque no puede acumularse. [[K6 s. 308–309]] Si <i>I</i>₁ aumenta mientras las demás entradas permanecen constantes, la suma de las dos salidas debe aumentar en la misma cantidad. [[K6 s. 308–309]]</p>
<p>En la segunda ley, recorra la malla cerrada en un sentido: al pasar por la pila el potencial sube, al pasar por las resistencias baja, y al volver al punto de partida el cambio neto es cero. [[K6 s. 309–310]]</p></details>
</section>

<section class="wrap blk ders-sec" id="fk18-guc">
<h2>Potencia y energía eléctricas</h2>
<p class="intro">La energía eléctrica se transforma en luz (bombilla), calor (calefactor) o movimiento (motor); la velocidad a la que se consume la energía se denomina potencia. [[K6 s. 310]]</p>
${sekil('guc', 'Corriente y potencia con resistencia constante', 'La figura se abre con los 25 mA del ejemplo de 6 V y 240 Ω. [[K6 s. 305–306]] Mantenga constante la resistencia, duplique la corriente y lea el cambio de la potencia. [[K6 s. 310]]')}
<p>La potencia (<i>P</i>) se mide en vatios (W) y 1 vatio equivale a 1 julio de energía transferida por segundo (<i>P</i> = <i>E</i> / <i>t</i>). [[K6 s. 310]] Una resistencia con tensión <i>V</i> y corriente <i>I</i> se calienta y disipa potencia: <b><i>P</i> = <i>V</i> · <i>I</i></b>. [[K6 s. 310]] Al aplicar la ley de Ohm se obtiene <b><i>P</i> = <i>I</i>² · <i>R</i> = <i>V</i>² / <i>R</i></b>. [[K6 s. 310]]</p>
<p>La energía eléctrica transformada en otras formas en un circuito es el producto de la potencia por el tiempo: <b><i>E</i> = <i>P</i> · <i>t</i></b> (el tiempo en segundos y la energía en julios; se usan con frecuencia el kilojulio, 1 kJ = 10³ J, o el megajulio, 1 MJ = 10⁶ J). [[K6 s. 310–311]] Una «unidad» en la factura de la luz (1 kilovatio-hora, kWh) es la energía que consume un calefactor de 1 kW durante exactamente 1 hora. [[K6 s. 311]]</p>
<div class="card fk18-hesap"><h3>Cálculo · Energía de una bombilla de 60 W en una hora</h3>
<p>Si una bombilla que consume 60 W funciona durante 1 hora (3600 s), la energía transferida es <i>E</i> = <i>P</i> · <i>t</i> = 60 W × 3600 s = <b>216 000 J</b> (216 kJ). [[K6 s. 310–311]]</p></div>
<aside class="note plain"><b>Nota del Atlas.</b> Bajo la ecuación de la energía, el libro usa la expresión «La energía se mide en vatios» e imprime el producto 60 × 3600 como 126 000 J. [[K6 s. 310–311]] La unidad de energía es el julio (el vatio es la unidad de potencia) y el cálculo correcto es 60 × 3600 = 216 000 J. [[K6 s. 310–311]]</aside>
<div class="card"><h3>De la magnitud medible a la potencia</h3>
<p>Si conoce la resistencia y la corriente que la atraviesa, escriba <i>I R</i> en lugar de la tensión: <i>P</i> = (<i>I R</i>) · <i>I</i> = <i>I</i>²<i>R</i>. [[K6 s. 310]] De dos resistencias que llevan la misma corriente, la de mayor valor consume más energía por segundo. [[K6 s. 310]]</p>
<p>Si la magnitud medida es la tensión en los extremos de la resistencia, ponga <i>V/R</i> en lugar de la corriente: <i>P</i> = <i>V</i> · (<i>V/R</i>) = <i>V</i>²/<i>R</i>. [[K6 s. 310]] En esta comparación la tensión es constante y la potencia disipada es menor en la resistencia mayor. [[K6 s. 310]]</p></div>
<details><summary>¿Cómo distinguir entre sí las ecuaciones de potencia y de energía?</summary>
<p>La potencia es la energía transformada por unidad de tiempo (J·s⁻¹ = W); por ejemplo, con la resistencia constante, duplicar la corriente cuadruplica la potencia (<i>P</i> = <i>I</i>²·<i>R</i>). [[K6 s. 310]] Para hallar la energía total consumida debe multiplicar siempre la potencia por el tiempo (en segundos). [[K6 s. 310]]</p></details>
</section>

<section class="wrap blk ders-sec" id="fk18-direnc">
<h2>Resistencias en serie y en paralelo</h2>
<p class="intro">Al conectar las mismas dos resistencias en serie, la resistencia equivalente aumenta; al colocarlas en dos ramas separadas, disminuye. [[K6 s. 311–312]]</p>
${sekil('direnc', 'Las mismas resistencias, dos conexiones', 'Con R₁ y R₂ iguales, compare las resistencias equivalentes de las dos conexiones. [[K6 s. 311]]')}
<div class="cols">
<div class="card"><h3>Resistencias en serie</h3><p>Por cada resistencia en serie pasa la misma corriente y la resistencia total (equivalente) es la suma de todas: <b><i>R</i><sub>T</sub> = <i>R</i>₁ + <i>R</i>₂ + …</b> [[K6 s. 311]] La resistencia total es siempre mayor que la mayor del grupo. [[K6 s. 311]]</p></div>
<div class="card"><h3>Resistencias en paralelo</h3><p>En paralelo se suma la inversa de cada resistencia: <b>1/<i>R</i><sub>T</sub> = 1/<i>R</i>₁ + 1/<i>R</i>₂ + …</b> [[K6 s. 311]] La resistencia total es siempre menor incluso que la menor del grupo. [[K6 s. 311]]</p></div>
</div>
<div class="card fk18-hesap"><h3>Cálculo · Dos resistencias iguales</h3>
<p>Si toma dos resistencias de 240 Ω, como la del ejemplo de Ohm del libro, en conexión en serie obtiene <i>R</i><sub>T</sub> = 240 Ω + 240 Ω = 480 Ω. [[K6 s. 305–306]] [[K6 s. 311]] En conexión en paralelo se escribe primero 1/<i>R</i><sub>T</sub> = 2/(240 Ω) y, tomando la inversa, resulta <i>R</i><sub>T</sub> = 120 Ω. [[K6 s. 311]]</p></div>
</section>

<section class="wrap blk ders-sec" id="fk18-bolucu">
<h2>Divisor de tensión y carga del instrumento de medida</h2>
<p class="intro">Cuando se necesita una tensión menor que la de la fuente, se toma la salida del punto B donde se unen dos resistencias en serie (divisor de potencial); al conectar ahí un instrumento de medida, esta tensión puede cambiar. [[K6 s. 311–312]]</p>
${sekil('bolucu', '¿Qué cambia al conectar el voltímetro?', 'La tensión de salida en el punto B se calcula respecto al extremo inferior; 6 V y R₁ = R₂ = 240 Ω son valores esquemáticos de ejemplo. [[K6 s. 311–312]]')}
<ol>
<li><b>Salida sin carga.</b> <i>R</i>₁ (arriba) y <i>R</i>₂ (abajo) llevan la misma corriente, que es <i>I</i> = <i>V</i><sub>entrada</sub> / (<i>R</i>₁ + <i>R</i>₂). [[K6 s. 305]] [[K6 s. 311–312]] La tensión del punto B respecto al extremo inferior es solo la caída en la segunda resistencia: <i>V</i><sub>salida</sub> = <i>I R</i>₂ = <i>V</i><sub>entrada</sub> · <i>R</i>₂ / (<i>R</i>₁ + <i>R</i>₂). [[K6 s. 311–312]]</li>
<li><b>Salida con carga.</b> La resistencia <i>R</i><sub>L</sub> del voltímetro conectado entre B y el extremo inferior queda ahora en paralelo con <i>R</i>₂. [[K6 s. 312]] Si las trata como una sola resistencia, obtiene <i>R</i><sub>inf</sub> = (<i>R</i>₂ · <i>R</i><sub>L</sub>) / (<i>R</i>₂ + <i>R</i><sub>L</sub>) y usa este valor en lugar de <i>R</i>₂ en la ecuación del divisor. [[K6 s. 311–312]]</li>
<li><b>Sentido del error.</b> Como la resistencia equivalente de la rama inferior disminuye, también disminuye la parte de la tensión de la fuente que cae en esa rama. [[K6 s. 311–312]] Si la resistencia del instrumento es mucho mayor que <i>R</i>₂, la corriente que pasa por él disminuye y el valor medido se acerca a la salida sin carga. [[K6 s. 312]]</li></ol>
<div class="card fk18-hesap"><h3>Cálculo · Lea dos veces la tensión en B</h3>
<p>En este cálculo aplique al divisor el ejemplo del libro de la fuente de 6 V y la resistencia de 240 Ω. [[K6 s. 305–306]] Sin carga, la mitad de los 6 V cae en la resistencia inferior y la salida es de 3 V. [[K6 s. 311–312]] Si el medidor también es de 240 Ω, la rama inferior baja a 120 Ω y la nueva salida es 6 V × 120 / (240 + 120) = 2 V. [[K6 s. 311–312]]</p></div>
<p><b>Nodos de Ranvier.</b> Piense en los nodos sucesivos de la fibra nerviosa como resistencias en serie. [[K6 s. 312]] Al intentar medir la diferencia de potencial entre nodos, como la corriente en el nervio ya es muy pequeña, la corriente que toma el medidor puede alterar la lectura. [[K6 s. 312]] Un medidor que tome menos corriente puede reducir el error. [[K6 s. 312]] El puente de Wheatstone, en cambio, mide la resistencia anulando la diferencia de tensión entre dos puntos. [[K6 s. 312–313]]</p>
</section>

<section class="wrap blk ders-sec" id="fk18-wheatstone">
<h2>Puente de Wheatstone: medir cambios pequeños</h2>
<p class="intro">El puente de Wheatstone es un circuito sensible formado por cuatro resistencias y una fuente de energía para medir cambios muy pequeños de la resistencia eléctrica, y es un componente básico de muchos dispositivos clínicos. [[K6 s. 312–313]]</p>
${sekil('wheatstone', 'Equilibre el puente hasta que <i>V</i><sub>O</sub> = 0 V', 'En el modelo (6 V; R₁ 120 Ω, R₂ 240 Ω, valores esquemáticos) se comparan las tensiones sin carga de los dos divisores. [[K6 s. 312–313]] Cuando cambie la resistencia del transductor, vuelva a hallar el cero con el potenciómetro. [[K6 s. 313–314]]')}
<p>En las mediciones clínicas, las magnitudes físicas se convierten en tensión eléctrica mediante un <b>transductor</b> para que los monitores modernos puedan procesarlas; el transductor de presión arterial en anestesiología es una galga extensiométrica que cambia muy poco su resistencia en respuesta a la presión (capítulo 6.8). [[K6 s. 312]]</p>
<p>En el circuito, que lleva el nombre de Charles Wheatstone, se aplica una tensión continua (<i>V</i><sub>I</sub>) a dos divisores de tensión en paralelo: dos resistencias fijas (<i>R</i>₁, <i>R</i>₂), el transductor (<i>R</i><sub>trans</sub>) y una resistencia variable o potenciómetro (<i>R</i><sub>var</sub>). [[K6 s. 313]] El voltímetro mide la diferencia de tensión entre las salidas de las dos ramas (puntos A y B) (<i>V</i><sub>O</sub> = <i>V</i><sub>A</sub> − <i>V</i><sub>B</sub>). [[K6 s. 313]]</p>
<p>El potenciómetro <i>R</i><sub>var</sub> se ajusta hasta que la salida del voltímetro sea <i>V</i><sub>O</sub> = 0; entonces las salidas de los dos divisores de tensión son iguales, el puente está «en equilibrio» y no circula corriente entre A y B. [[K6 s. 313]] Así, sin perturbar la corriente que pasa por <i>R</i>₂ y <i>R</i><sub>trans</sub>, la resistencia desconocida se halla con la relación <b><i>R</i><sub>trans</sub> = <i>R</i><sub>var</sub> · <i>R</i>₂ / <i>R</i>₁</b>. [[K6 s. 313–314]]</p>
<div class="card fk18-hesap"><h3>Cálculo · Convierta el cero en un valor de resistencia</h3>
<p>En la figura, A está entre <i>R</i>₁ y el potenciómetro, y B entre <i>R</i>₂ y el transductor. [[K6 s. 313–314]] Ambas tensiones se leen respecto al mismo extremo inferior: <i>V</i><sub>A</sub> = <i>V</i><sub>I</sub> · <i>R</i><sub>var</sub> / (<i>R</i>₁ + <i>R</i><sub>var</sub>) y <i>V</i><sub>B</sub> = <i>V</i><sub>I</sub> · <i>R</i><sub>trans</sub> / (<i>R</i>₂ + <i>R</i><sub>trans</sub>). [[K6 s. 311–313]]</p>
<p>En el equilibrio, al igualar estas dos expresiones se simplifica la tensión común de la fuente y queda <i>R</i><sub>var</sub> / <i>R</i>₁ = <i>R</i><sub>trans</sub> / <i>R</i>₂. [[K6 s. 313–314]] Como en la figura se eligió <i>R</i>₂ igual al doble de <i>R</i>₁, al hallar el equilibrio la resistencia del transductor es el doble del valor leído en el potenciómetro. [[K6 s. 313–314]]</p></div>
<div class="card"><h3>Del cambio de presión al valor en pantalla</h3>
<ol><li>En la galga extensiométrica, la magnitud que cambia con la presión es la resistencia. [[K6 s. 312]] En la figura, equilibre primero el puente y después cambie solo la resistencia del transductor sin tocar el potenciómetro. [[K6 s. 313]]</li>
<li>Como cambia el reparto de tensión en la rama del transductor, cambia la tensión del punto B, mientras que el punto A permanece igual. [[K6 s. 312–313]] Esta pequeña diferencia entre las salidas de las dos ramas es la señal eléctrica que el puente entrega al monitor. [[K6 s. 312–313]]</li>
<li>El monitor procesa la señal de tensión procedente del puente y muestra el resultado en unidades de presión arterial. [[K6 s. 313]] Si en cambio quiere hallar la resistencia desconocida con el método de equilibrio, vuelva a ajustar el potenciómetro e iguale las tensiones de las dos ramas. [[K6 s. 313–314]]</li></ol></div>
<details><summary>¿Por qué el puente de Wheatstone elimina el error del divisor de tensión?</summary><p>En un divisor de tensión único, cuando el instrumento de medida toma corriente de la salida, disminuye la tensión en R₂. [[K6 s. 312]] En un puente de Wheatstone equilibrado, en cambio, como <i>V</i><sub>A</sub> = <i>V</i><sub>B</sub>, no queda diferencia de potencial entre A y B; no pasa corriente por el voltímetro y la resistencia desconocida <i>R</i><sub>trans</sub> se determina sin alterar el circuito. [[K6 s. 313–314]]</p></details>
</section>

<section class="wrap blk ders-sec" id="fk18-p1"><h2>Part I · ¿Verdadero o falso?</h2><p>Evalúe cada afirmación de forma independiente.</p>
<div data-viz="mtf" data-q="fk18-1"></div><div data-viz="mtf" data-q="fk18-2"></div><div data-viz="mtf" data-q="fk18-3"></div></section>

<section class="wrap blk ders-sec" id="fk18-p2"><h2>Part II · SOE 2</h2>
<div class="card soe-soru"><h3>Medición clínica y equipamiento</h3><p>En la medición invasiva de la presión arterial, ¿cómo se mide la pequeñísima variación de resistencia que se produce en el transductor de presión? ¿Por qué no basta con conectar un voltímetro a un divisor de tensión convencional? [[K6 s. 312–314]]</p></div>
<ol class="iskelet">
<li><b>Principio del transductor.</b> La galga extensiométrica convierte el cambio de presión física en un cambio muy pequeño de resistencia eléctrica. [[K6 s. 312]]</li>
<li><b>Problema del divisor.</b> El voltímetro conectado a la salida toma corriente de un circuito de baja corriente y reduce la tensión medida. [[K6 s. 312]]</li>
<li><b>Puente de Wheatstone.</b> Dos resistencias fijas, el transductor y un potenciómetro forman dos divisores de tensión en paralelo. [[K6 s. 313]]</li>
<li><b>Método de equilibrio (cero).</b> Cuando se ajusta el potenciómetro para obtener <i>V</i><sub>O</sub> = 0 V, no pasa corriente por la rama A–B. [[K6 s. 313]]</li>
<li><b>Cálculo y presentación.</b> La relación de equilibrio da la resistencia desconocida. [[K6 s. 313–314]] El monitor procesa la señal de tensión del puente y muestra el resultado en unidades de presión arterial. [[K6 s. 313–314]]</li>
</ol>
<p class="note"><b>Dibuje.</b> Conecte los dos divisores de tensión en paralelo a una fuente de CC común, dibuje el voltímetro entre A y B y señale la posición del potenciómetro y del transductor. [[K6 s. 313]]</p>
<p><b>Preguntas adicionales.</b> ¿Cómo cambia la resistencia equivalente en las resistencias en serie y en paralelo? ¿Por qué el coeficiente de temperatura de los metales y el de los semiconductores son opuestos? Enuncie las dos leyes de Kirchhoff. [[K6 s. 308–311]]</p></section>

<section class="wrap blk ders-sec" id="fk18-ozet"><h2>Resumen</h2><ul class="ozet">
<li>La corriente eléctrica es flujo de carga (1 A = 1 C·s⁻¹); en los metales la transportan electrones libres y en las disoluciones, iones. [[K6 s. 302–303]]</li>
<li>La ley de Ohm, <i>V</i> = <i>I</i> · <i>R</i>, relaciona la diferencia de potencial, la corriente y la resistencia. [[K6 s. 305]]</li>
<li>Al subir la temperatura, la resistencia de los metales suele aumentar (PTC) y la de los semiconductores, disminuir (NTC). [[K6 s. 308]]</li>
<li>Las leyes de Kirchhoff establecen que la suma de corrientes en un nudo y la suma de tensiones en una malla cerrada son cero. [[K6 s. 308–310]]</li>
<li>La potencia se calcula como <i>P</i> = <i>V</i>·<i>I</i> = <i>I</i>²<i>R</i> (W) y la energía como <i>E</i> = <i>P</i>·<i>t</i> (J). [[K6 s. 310]]</li>
<li>En serie, <i>R</i><sub>T</sub> es mayor que la mayor resistencia; en paralelo, menor que la menor. [[K6 s. 311]]</li>
<li>El puente de Wheatstone en equilibrio (<i>V</i><sub>O</sub> = 0) mide con precisión pequeños cambios de resistencia sin tomar corriente. [[K6 s. 313–314]]</li>
</ul>
<div data-viz="tamam" data-modul="fizik" data-bolum="18"></div>
<nav class="ders-gec"><a href="#/dersler/fizik/17">← Gestión del equipamiento: calibración, limpieza y esterilización</a><a href="#/dersler/fizik/19">Siguiente: Electromagnetismo, corriente alterna y transformadores →</a></nav></section>
`,
  };
})();
