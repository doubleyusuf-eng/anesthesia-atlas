VERI.sorular = VERI.sorular || {};
VERI.sorular['fk02-1'] = {
  no: 1, kok: 'Fuerza y movimiento', kagit: 'Paper A · Física', kaynak: '[[K6 s. 29–33]]',
  onermeler: [
    { t: 'Un cuerpo que se mueve con rapidez constante no puede acelerarse.', d: false, n: 'En una curva, aunque la rapidez no cambie, cambia la dirección de la velocidad y el cuerpo se acelera. [[K6 s. 30]]' },
    { t: 'La misma fuerza neta comunica una aceleración menor a una masa mayor.', d: true, n: 'La aceleración es la fuerza neta dividida por la masa. [[K6 s. 30–31]]' },
    { t: 'La masa de una persona en la Luna es menor que en la Tierra.', d: false, n: 'La masa permanece igual; la menor aceleración gravitatoria reduce el peso. [[K6 s. 31–32]]' },
    { t: 'La fuerza restauradora de un muelle tiene sentido contrario al desplazamiento.', d: true, n: 'El signo menos de la ecuación de Hooke indica la tendencia del muelle a volver a su longitud de equilibrio. [[K6 s. 32–33]]' },
    { t: 'La presión es la fuerza por unidad de longitud.', d: false, n: 'Para obtener la presión, la fuerza se divide por el área de la superficie. [[K6 s. 32]]' },
  ],
};
VERI.sorular['fk02-2'] = {
  no: 2, kok: 'Viscosidad y flujo sanguíneo', kagit: 'Paper A · Física', kaynak: '[[K6 s. 33–35]]',
  onermeler: [
    { t: 'La viscosidad del agua a temperatura constante es independiente de la velocidad de flujo.', d: true, n: 'El agua es un ejemplo de fluido newtoniano, cuya viscosidad se mantiene al cambiar la velocidad de flujo. [[K6 s. 33–34]]' },
    { t: 'Cuando la sangre fluye con rapidez, aumenta la agregación eritrocitaria.', d: false, n: 'La agregación se observa en el flujo lento; en el flujo rápido las células se alargan y se alinean. [[K6 s. 34]]' },
    { t: 'Cuando la sangre se enfría, su viscosidad aumenta.', d: true, n: 'El aumento de la viscosidad con el frío dificulta la circulación en las zonas distales. [[K6 s. 34]]' },
    { t: 'Un poise equivale a 0,1 Pa·s.', d: true, n: 'El valor numérico en poise se multiplica por 0,1 para pasarlo a Pa·s. [[K6 s. 34]]' },
    { t: 'Una policitemia marcada puede provocar obstrucción de los capilares.', d: true, n: 'Un aumento marcado del hematocrito puede elevar la viscosidad y comprometer la permeabilidad de los vasos pequeños. [[K6 s. 34–35]]' },
  ],
};
VERI.sorular['fk02-3'] = {
  no: 3, kok: 'Tensión superficial, geometría y alvéolo', kagit: 'Paper A · Física', kaynak: '[[K6 s. 35–41]]',
  onermeler: [
    { t: 'Con la misma diferencia de presión y el mismo radio, la tensión de pared de la esfera es el doble que la del cilindro.', d: false, n: 'Como en la esfera T = ΔP·r/2 y en el cilindro T = ΔP·r, la tensión necesaria para la esfera es la mitad. [[K6 s. 36–37]]' },
    { t: 'El surfactante reduce la tensión superficial del líquido que reviste el alvéolo.', d: true, n: 'La reducción de la tensión superficial aumenta la distensibilidad y disminuye el trabajo respiratorio. [[K6 s. 37–38]]' },
    { t: 'Con la misma tensión superficial, la presión interna del alvéolo más pequeño es mayor.', d: true, n: 'En dos sacos esféricos abiertos a la misma presión externa, la relación ΔP = 2T/r da una diferencia mayor para el radio menor. [[K6 s. 38–39]]' },
    { t: 'En el cierre crítico se detiene el flujo de sangre que atraviesa el vaso.', d: true, n: 'Cuando el vaso ha colapsado por completo, no puede pasar sangre por su interior. [[K6 s. 36–37]]' },
    { t: 'El menisco del mercurio en el vidrio es cóncavo.', d: false, n: 'La atracción entre los átomos de mercurio es más fuerte que la atracción hacia el vidrio y la superficie es convexa. [[K6 s. 40–41]]' },
  ],
};

const FK02_NAV = [
  ['hareket','Movimiento'], ['agirlik','Peso'], ['basinc','Presión'], ['yay','Muelle'],
  ['kan','Viscosidad'], ['yuzey','Tensión superficial'], ['laplace','Laplace'],
  ['alveol','Surfactante'], ['meniskus','Menisco'], ['p1','Part I'], ['p2','Part II'], ['ozet','Resumen'],
];

SAYFALAR['dersler/fizik/02'] = {
  grup: 'dersler', eyebrow: 'Física · Capítulo 2',
  baslik: 'Mecánica básica: fuerza, presión, viscosidad y tensión superficial',
  lede: 'En el codo del circuito respiratorio, una fuerza cambia la dirección del gas. [[K6 s. 30]] En el alvéolo, en cambio, la tensión en la interfase entre el aire y el líquido determina la presión necesaria para mantener abierto el saco. [[K6 s. 37–39]]',
  html: `
<nav class="wrap ders-nav" aria-label="En esta lección">${FK02_NAV.map(([id, ad], i) => `<button type="button" data-scroll="fk02-${id}"><span>${String(i+1).padStart(2,'0')}</span>${ad}</button>`).join('')}</nav>
<section class="wrap blk ders-sec" id="fk02-hareket">
  <h2>¿Cómo cambia la velocidad cuando la rapidez es constante?</h2>
  <p class="intro">Cuando un automóvil toma una rotonda a 20 km/h, el velocímetro marca siempre el mismo valor, pero la dirección del movimiento cambia de forma continua. [[K6 s. 30]]</p>
  <div class="viz"><div class="viz-head"><h3>Vector velocidad en la rotonda</h3></div><div data-viz="fk02_hareket"></div><p class="viz-cap" aria-live="polite"></p></div>
  <p>La <b>rapidez</b> es un escalar que solo tiene magnitud, mientras que la <b>velocidad</b> es un vector que indica, junto con la rapidez, la dirección del movimiento. [[K6 s. 30]] Se llama fuerza a la acción capaz de cambiar la velocidad de una masa. [[K6 s. 29]] La aceleración es el cambio de la velocidad con el tiempo y aparece cuando cambia la rapidez, la dirección o ambas a la vez. [[K6 s. 30]]</p>
  <div class="fk02-kartlar">
    <article class="card"><h3>Primera ley · Conservación del movimiento</h3><p>Si no hay fuerza neta, el cuerpo en reposo permanece en reposo y el cuerpo en movimiento avanza en la misma dirección con rapidez constante. [[K6 s. 29–30]] Como sobre una canica que rueda sobre un cristal actúa muy poco rozamiento, su velocidad se mantiene casi constante. [[K6 s. 29]]</p><p>En el ejemplo espacial del libro, la Voyager 1 se aleja de la región exterior del Sistema Solar a 63 000 km/h y mantiene ese movimiento mientras no se acerque a una estrella ni a otro cuerpo. [[K6 s. 29]]</p></article>
    <article class="card"><h3>Segunda ley · Cambio de la velocidad</h3><p>Según la relación <i>F</i> = <i>m</i>·<i>a</i>, si aumenta la fuerza neta aplicada a la misma masa, la aceleración aumenta en la misma proporción. [[K6 s. 30–31]] Para dar a un carrito de la compra lleno la misma aceleración que a uno vacío se necesita una fuerza mayor. [[K6 s. 30]]</p><p>La unidad de la velocidad <i>v</i> es m·s<sup>−1</sup>, la de la aceleración <i>a</i> es m·s<sup>−2</sup> y la de la masa <i>m</i> es el kg. [[K6 s. 31]] La fuerza que comunica a una masa de 1 kg una aceleración de 1 m·s<sup>−2</sup> es 1 newton (<i>F</i>, N = kg·m·s<sup>−2</sup>). [[K6 s. 31]]</p></article>
    <article class="card"><h3>Tercera ley · Acción y reacción</h3><p>Cuando un cuerpo ejerce una fuerza sobre otro, recibe una fuerza de igual magnitud y sentido contrario. [[K6 s. 31]] En el ejemplo del retroceso del libro, la fuerza equivalente a la que empuja los perdigones hacia delante actúa hacia atrás sobre la escopeta. [[K6 s. 31]]</p></article>
  </div>
  <div class="note"><b>Lea la segunda ley usando la unidad.</b> Si se aplica una fuerza neta de 1 N a la masa de 1 kg de la definición de newton, la aceleración es 1 m·s<sup>−2</sup>. [[K6 s. 31]] Si se aplica la misma fuerza a la masa de 70 kg del libro, la aceleración es 1/70 m·s<sup>−2</sup>. [[K6 s. 30–31]] En cambio, para dar a una masa de 70 kg una aceleración de 1 m·s<sup>−2</sup> se necesita una fuerza neta de 70 N. [[K6 s. 30–31]] Manteniendo constante la fuerza en uno de estos dos cálculos y la aceleración en el otro, puede ver con números la diferencia del ejemplo del carrito lleno y vacío. [[K6 s. 30–31]]</div>
  <h3>Encuentre la fuerza que cambia la dirección</h3>
  <p>Cuando se hace girar en círculo una pelota de tenis atada a una cuerda, la cuerda tira de la pelota hacia el centro y la pelota se acelera aunque su rapidez no cambie. [[K6 s. 30]] En el movimiento de la Tierra alrededor del Sol, la gravedad cumple la función de la cuerda. [[K6 s. 30]] La observación de Newton asociada a la caída de la manzana, mediante la atracción mutua de las masas, explica tanto la caída de la manzana como la órbita de la Luna alrededor de la Tierra. [[K6 s. 29]]</p>
  <p>En cada curva del circuito respiratorio cambia la dirección del gas. [[K6 s. 30]] El gas o el líquido que cambia de dirección en una pieza en T también se acelera por la acción de una fuerza, por la misma razón. [[K6 s. 30]]</p>
  <div class="note plain"><b>Nota del Atlas.</b> El libro trata bajo la tercera ley el peso de una manzana colgada de la rama y la fuerza que el pedúnculo ejerce sobre ella. [[K6 s. 31]] Estas dos fuerzas equilibran la misma manzana; la reacción de la fuerza que el pedúnculo ejerce sobre la manzana es la fuerza que la manzana ejerce sobre el pedúnculo. [[K6 s. 31]]</div>
  <p>Si el pedúnculo tira hacia arriba de la manzana, inicialmente en reposo, con una fuerza igual a su peso, la manzana permanece en equilibrio. [[K6 s. 31]] Si la tracción hacia arriba supera al peso, la manzana se acelera hacia arriba; si queda por debajo del peso, se acelera hacia abajo. [[K6 s. 30–31]]</p>
  <details class="fk02-okuma"><summary>Autoevalúese antes de salir de la rotonda</summary>
  <p>Compare la flecha de velocidad en dos puntos opuestos de la rotonda. ¿Qué magnitud permanece constante si las flechas tienen la misma longitud? ¿Puede decir lo mismo de la velocidad del vehículo en los dos puntos?</p>
  <p>La longitud de la flecha representa la rapidez; en los puntos opuestos las longitudes son iguales, pero las flechas apuntan en sentidos opuestos. [[K6 s. 30]] Que la flecha de fuerza apunte al centro es el equivalente, en la rotonda, de la tracción de la cuerda sobre la pelota de tenis. [[K6 s. 30]] Si la fuerza desapareciera, según la primera ley el cuerpo seguiría una trayectoria recta en la dirección de su velocidad en ese instante. [[K6 s. 29–30]]</p></details>
</section>
<section class="wrap blk ders-sec" id="fk02-agirlik">
  <h2>El peso cuando la masa no cambia</h2>
  <p class="intro">El peso es la fuerza gravitatoria que actúa sobre un cuerpo y se mide en newtons. [[K6 s. 31]]</p>
  <div class="viz"><div class="viz-head"><h3>Pese la misma masa en la Tierra y en la Luna</h3></div><div data-viz="fk02_agirlik"></div><p class="viz-cap" aria-live="polite"></p></div>
  <p>Cuando en el lenguaje cotidiano decimos que una persona «pesa 70 kilos», los 70 kg corresponden a su masa. [[K6 s. 31]] El kilogramo y la libra son unidades de masa, mientras que el peso cambia según el tamaño del planeta y la distancia de la persona a él. [[K6 s. 31]]</p>
  <div class="card"><h3>Cálculo · Fuerza de la gravedad para 70 kg</h3><p>En la relación <i>w</i> = <i>m</i>·<i>g</i>, <i>w</i> es el peso (N), <i>m</i> la masa (kg) y <i>g</i> la aceleración gravitatoria local (m·s<sup>−2</sup>). [[K6 s. 31–32]] Como en la Tierra <i>g</i> = 9,81 m·s<sup>−2</sup>, resulta 70 × 9,81 = 686,7 N, es decir, aproximadamente 700 N. [[K6 s. 31–32]]</p>
  <p>En la Luna, la masa de la misma persona sigue siendo de 70 kg, pero la aceleración que se usa en el producto es 1,62 m·s<sup>−2</sup>. [[K6 s. 31–32]] La persona que en el espacio profundo se considera ingrávida conserva su masa y, por tanto, sigue necesitándose una fuerza para acelerarla. [[K6 s. 32]]</p></div>
  <div class="note plain"><b>Nota del Atlas.</b> El libro da 177 N como peso en la Luna, pero al usar la aceleración gravitatoria lunar que indica el propio libro el resultado correcto es 70 × 1,62 = 113,4 N. [[K6 s. 31–32]]</div>
  <details class="fk02-okuma"><summary>¿Qué comparación del gráfico mantiene constante la masa?</summary>
  <p>Sin mover el deslizador, lea dos puntos situados en la misma vertical. En ambos, la masa que se lee en el eje horizontal es la misma, y la separación vertical se debe a las dos aceleraciones gravitatorias distintas. [[K6 s. 31–32]] Ahora reduzca la masa: para cada masa elegida, el valor del peso en la recta de la Tierra, que es más inclinada, es mayor. [[K6 s. 31–32]]</p>
  <p>La comprobación de las unidades da el mismo resultado: al multiplicar kg por m·s<sup>−2</sup> se obtiene kg·m·s<sup>−2</sup>, es decir, N. [[K6 s. 31]] Cuando disminuye la fuerza de la gravedad, la fuerza neta necesaria para acelerar lateralmente a la persona con la misma aceleración no cambia, porque la masa de la segunda ley no ha cambiado. [[K6 s. 30–32]]</p></details>
</section>
<section class="wrap blk ders-sec" id="fk02-basinc">
  <h2>La misma fuerza, distinta área de contacto</h2>
  <p class="intro">Al presionar una chincheta contra una tabla, el pulgar se apoya en la cabeza ancha, mientras que la tabla recibe la fuerza en el área de contacto diminuta de la punta. [[K6 s. 32]]</p>
  <div class="viz"><div class="viz-head"><h3>Transmisión de la fuerza en la chincheta</h3></div><div data-viz="fk02_raptiye"></div><p class="viz-cap" aria-live="polite"></p></div>
  <p>La presión es la fuerza aplicada sobre una superficie dividida por el área de esa superficie: <i>P</i> = <i>F</i>/<i>A</i>. [[K6 s. 32]] Si la fuerza <i>F</i> se expresa en newtons y el área de contacto <i>A</i> en metros cuadrados, la unidad de presión <i>P</i> es N·m<sup>−2</sup> (Pa). [[K6 s. 31–32]]</p>
  <p>Según la tercera ley, la fuerza que la punta ejerce sobre la tabla es igual a la del pulgar; sin embargo, la punta somete a la tabla a una presión tan alta que la deforma. [[K6 s. 32]] Al cortar pan, un cuchillo afilado facilita igualmente la tarea gracias a su pequeña área de contacto. [[K6 s. 32]] Para obtener la misma presión con el filo más ancho de un cuchillo romo hay que aplicar una fuerza mayor. [[K6 s. 32]]</p>
  <div class="viz"><div class="viz-head"><h3>Reduzca el área de contacto y mantenga constante la fuerza</h3></div><div data-viz="fk02_alan"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Ambos ejes muestran la razón respecto al valor inicial; la curva se ha calculado a partir de la relación P = F/A. [[K6 s. 32]]</p></div>
  <p>En el extremo derecho, ambas razones valen uno. [[K6 s. 32]] Ahora reduzca el área de contacto a la mitad del área inicial: como la misma fuerza se reparte sobre la mitad del área, la presión se duplica. [[K6 s. 32]] Para que aparezca una presión alta en la punta de la chincheta no hace falta producir una fuerza mayor que la que ejerce el dedo. [[K6 s. 32]]</p>
  <p>También puede leer la comparación a la inversa: si se pretende aplicar la misma presión sobre la tabla y se aumenta el área, hay que aumentar la fuerza en la misma proporción que el área. [[K6 s. 32]] En el ejemplo del cuchillo romo, la magnitud que se mantiene constante como objetivo es la presión; en la chincheta, en cambio, la magnitud que se compara entre la cabeza y la punta es el efecto de la misma fuerza sobre dos superficies. [[K6 s. 32]]</p>
</section>
<section class="wrap blk ders-sec" id="fk02-yay">
  <h2>Ley de Hooke y válvula de presión con muelle</h2>
  <p class="intro">Al alejar un muelle o una banda elástica de su longitud de equilibrio, aparece una fuerza que tiende a devolverlo a su longitud inicial. [[K6 s. 32–33]]</p>
  <div class="viz"><div class="viz-head"><h3>Comprima o estire el muelle</h3></div><div data-viz="fk02_yay"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">La longitud y la flecha de fuerza están a escala relativa; el modelo es válido dentro de los límites elásticos. [[K6 s. 32–33]]</p></div>
  <p>En la ecuación <i>F</i> = −<i>k</i>·<i>x</i>, <i>x</i> es el desplazamiento del extremo del muelle respecto de la posición de equilibrio (m), <i>k</i> es la constante del muelle (N·m<sup>−1</sup>) y <i>F</i> es la fuerza restauradora del muelle (N). [[K6 s. 32–33]] El alargamiento es un desplazamiento positivo y la compresión, uno negativo. [[K6 s. 33]] El signo menos indica que, en ambos casos, la fuerza se dirige hacia la posición de equilibrio. [[K6 s. 33]]</p>
  <p>Dentro de los límites elásticos, para duplicar el desplazamiento hay que duplicar también la fuerza aplicada. [[K6 s. 32–33]] Cuanto mayor es la constante del muelle, más rígido es y más difícil resulta lograr el mismo alargamiento. [[K6 s. 33]] Las válvulas de presión con diafragma y muelle aprovechan esta relación entre fuerza y alargamiento. [[K6 s. 33]]</p>
  <div class="viz"><div class="viz-head"><h3>Dónde se tocan el diafragma y el muelle</h3></div><div data-viz="fk02_valf"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">El corte muestra la zona del muelle y del diafragma de la válvula. [[K6 s. 33]]</p></div>
  <p>Al leer el corte, localice primero la superficie del diafragma. La diferencia de presión que actúa sobre esta superficie, multiplicada por el área, da la fuerza que actúa contra el muelle. [[K6 s. 32–33]] La fuerza con que el muelle se opone a una misma compresión depende de su constante; por eso, al interpretar un mismo desplazamiento importa qué muelle se utiliza. [[K6 s. 33]]</p>
  <p>Tome la línea discontinua del esquema como posición inicial. Lleve el deslizador a la misma distancia a ambos lados de la posición de equilibrio. Que las flechas de fuerza tengan la misma longitud pero sentido opuesto muestra por separado el producto <i>k</i>·|<i>x</i>|, que determina la magnitud de la fuerza, y el signo menos, que determina su sentido. [[K6 s. 32–33]]</p>
</section>
<section class="wrap blk ders-sec" id="fk02-kan">
  <h2>Viscosidad · Rozamiento interno de la sangre que fluye</h2>
  <p class="intro">Cuando la sangre fluye despacio, los eritrocitos tienden a agruparse; cuando el flujo se acelera, cambian la forma y la disposición de las células. [[K6 s. 33–34]]</p>
  <div class="viz"><div class="viz-head"><h3>Dos situaciones de flujo en el mismo corte de un vaso</h3></div><div data-viz="fk02_kan"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">La forma y la disposición de las células son esquemáticas. [[K6 s. 34]]</p></div>
  <p>La leche vertida de una jarra fluye con facilidad, mientras que el jarabe de arce ofrece más resistencia al flujo. [[K6 s. 33]] La medida de esta resistencia es la <b>viscosidad</b>, y los gases también la tienen. [[K6 s. 33]] Imagine el fluido como capas que se deslizan unas sobre otras: el rozamiento interno entre las capas origina el esfuerzo cortante. [[K6 s. 33]]</p>
  <div class="fk02-kartlar">
    <article class="card"><h3>Newtoniano · Agua</h3><p>El agua está formada por moléculas de H₂O pequeñas y semejantes entre sí. [[K6 s. 33]] Su viscosidad permanece constante cuando cambia la velocidad de flujo, y esta propiedad define el fluido newtoniano. [[K6 s. 33]]</p></article>
    <article class="card"><h3>No newtoniano · Sangre</h3><p>La sangre contiene mucha agua, pero los eritrocitos constituyen aproximadamente dos quintos de su volumen. [[K6 s. 33–34]] En el flujo lento, las células que se adhieren entre sí dificultan el deslizamiento de las capas vecinas. [[K6 s. 34]] En el flujo rápido, cuando se alargan y se alinean en la dirección del flujo, las capas se deslizan con más facilidad y la viscosidad disminuye. [[K6 s. 34]]</p><p>En los fluidos no newtonianos, la característica determinante es que la viscosidad cambia con la velocidad de flujo; en algunos fluidos, la viscosidad puede aumentar cuando el flujo se acelera. [[K6 s. 33–34]]</p></article>
  </div>
  <h3>Temperatura, proporción de células y circulación</h3>
  <ul>
    <li><b>Enfriamiento.</b> Verter jarabe frío lleva más tiempo que verter jarabe a temperatura ambiente, porque su viscosidad aumenta al enfriarse. [[K6 s. 34]] La viscosidad del agua y de la sangre también aumenta cuando baja la temperatura. [[K6 s. 34]]</li>
    <li><b>Congelación.</b> En las zonas distales, la pérdida de calor de la sangre aumenta la viscosidad y dificulta la circulación. [[K6 s. 34]] Estas personas suelen estar deshidratadas, lo que contribuye a espesar la sangre. [[K6 s. 34]] Cuando la sangre se espesa hasta parecerse al barro, le cuesta pasar por el tejido afectado. [[K6 s. 34]]</li>
    <li><b>Hematocrito.</b> El hematocrito indica la fracción del volumen sanguíneo que corresponde a los eritrocitos. [[K6 s. 34]] Cuanto mayor es la proporción de células, mayor es la viscosidad y más difícil el flujo sanguíneo. [[K6 s. 34]] Como la estasis venosa favorece la coagulación, en los deportistas que abusan de la eritropoyetina (EPO) aumenta el riesgo de episodios tromboembólicos. [[K6 s. 34]]</li>
    <li><b>Policitemia.</b> Los cambios moderados del hematocrito pueden tolerarse bien. [[K6 s. 34–35]] En la policitemia, un aumento marcado del hematocrito puede elevar la viscosidad hasta el punto de obstruir arteriolas y capilares. [[K6 s. 34–35]]</li>
  </ul>
  <div class="note"><b>Conversión de unidades.</b> La unidad del SI de la viscosidad dinámica es el pascal segundo (Pa·s, poiseuille). [[K6 s. 34]] El poise, que según el libro se usa con más frecuencia, se escribe dyn·s·cm<sup>−2</sup> y 1 poise = 0,1 Pa·s. [[K6 s. 34]]</div>
  <details class="fk02-okuma"><summary>Valore por separado la velocidad de flujo, la temperatura y el hematocrito</summary>
  <p>Cambie primero solo la velocidad de flujo. En el esquema se ven las mismas células en ambas situaciones; con el flujo rápido, la resistencia disminuye porque los eritrocitos se alargan y se alinean en paralelo al flujo. [[K6 s. 33–34]] Por su parte, el aumento de la proporción de células dificulta el flujo de forma independiente. [[K6 s. 34]]</p>
  <p>Piense ahora en el agua: que la velocidad de flujo no modifique su viscosidad no significa que la viscosidad permanezca constante cuando baja la temperatura. [[K6 s. 33–34]] En la congelación, siga también por separado los dos efectos: el enfriamiento de la sangre de la zona distal aumenta la viscosidad, y la pérdida de líquido que lo acompaña puede espesar aún más la sangre. [[K6 s. 34]]</p></details>
</section>
<section class="wrap blk ders-sec" id="fk02-yuzey">
  <h2>¿Por qué una gota tiende a adoptar una forma esférica?</h2>
  <p class="intro">A la molécula situada en el interior de una gota la atraen sus vecinas por todos lados, mientras que la molécula de la superficie libre no tiene moléculas de agua vecinas en el lado exterior. [[K6 s. 35–36]]</p>
  <div class="viz"><div class="viz-head"><h3>Del interior del agua a su superficie</h3></div><div data-viz="fk02_yuzey"></div><p class="viz-cap" aria-live="polite"></p></div>
  <p>En la molécula de agua, el oxígeno atrae los electrones con más fuerza que los dos átomos de hidrógeno. [[K6 s. 36]] Este reparto desigual crea regiones de carga parcial negativa en el lado del oxígeno y de carga parcial positiva en el de los dos hidrógenos (dipolos). [[K6 s. 36]] Puede imaginar el hidrógeno, cuyo electrón es atraído hacia el oxígeno, como un protón parcialmente al descubierto. [[K6 s. 36]]</p>
  <p>La atracción electrostática entre el hidrógeno parcialmente positivo de una molécula y el oxígeno parcialmente negativo de su vecina forma el <b>enlace de hidrógeno</b>. [[K6 s. 36]] Este enlace, que actúa entre moléculas, es mucho más débil que el enlace covalente dentro de la propia molécula. [[K6 s. 36]]</p>
  <p>En la superficie disminuye el número de vecinas con las que se pueden formar enlaces, y la atracción entre las vecinas existentes acerca las moléculas entre sí. [[K6 s. 35–36]] La <b>tensión superficial</b>, que actúa a lo largo de la superficie libre del líquido, nace de esta atracción intermolecular y actúa paralela a la superficie. [[K6 s. 35–36]]</p>
  <ul>
    <li><b>Gota de líquido.</b> En ausencia de gravedad, una gota de agua tiende a la forma que encierra un volumen dado con la menor área superficial, es decir, la esfera. [[K6 s. 35]] La gravedad tira hacia abajo de la gota colgante, de modo que se alarga en vertical y se aproxima a un elipsoide. [[K6 s. 35]]</li>
    <li><b>Sobre el agua.</b> Algunos objetos pequeños más densos que el agua pueden quedarse en la superficie, y los insectos que caminan sobre el agua aprovechan esta propiedad de la superficie. [[K6 s. 35]]</li>
    <li><b>Gas dentro de un líquido.</b> La tensión superficial del líquido que rodea una burbuja de gas la lleva a la forma esférica y comprime algo el gas que contiene. [[K6 s. 36]] Por eso, la presión del gas de la burbuja es mayor que la del líquido que la rodea. [[K6 s. 36]]</li>
  </ul>
  <details class="fk02-okuma"><summary>Distinga la dirección de la fuerza de atracción sobre la molécula de la de la tensión superficial</summary>
  <p>Al seleccionar la molécula interior, observe que las flechas se reparten hacia las vecinas que la rodean. Al pasar a la molécula de la superficie, desaparecen las flechas del lado exterior del líquido. Esta diferencia del esquema se relaciona con la atracción molecular hacia el interior del agua. [[K6 s. 35–36]]</p>
  <p>Para describir la tensión superficial, en cambio, piense en una longitud a lo largo de la superficie libre: por cada unidad de esa longitud actúa una fuerza paralela a la superficie. [[K6 s. 36]] En una gota de agua hay líquido en el interior y en una burbuja dentro de un líquido hay gas; en ambas, la tendencia de la interfase a reducirse favorece la forma esférica. [[K6 s. 35–36]]</p></details>
</section>
<section class="wrap blk ders-sec" id="fk02-laplace">
  <h2>Ley de Laplace · La geometría cambia la carga sobre la pared</h2>
  <p class="intro">Para soportar una determinada diferencia de presión entre el interior y el exterior, cuanto mayor es el radio, más tensión se necesita en la pared. [[K6 s. 35–37]]</p>
  <div class="viz"><div class="viz-head"><h3>Esfera y cilindro del mismo radio</h3></div><div data-viz="fk02_laplace"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Las curvas se calculan manteniendo constante la tensión superficial del alvéolo de ejemplo; la curva del cilindro es una comparación geométrica hecha con el mismo valor. [[K6 s. 36–37]] [[K6 s. 39–40]]</p></div>
  <p>La <b>tensión de pared</b> es el equivalente, en una pared sólida elástica, de la tensión de la superficie de un líquido. [[K6 s. 35]] Ambas se expresan como fuerza por unidad de longitud: la unidad del SI de la tensión <i>T</i> es N·m<sup>−1</sup>. [[K6 s. 36]] Pierre-Simon Laplace relacionó la diferencia de presión entre el interior y el exterior de una burbuja con la tensión superficial y el radio. [[K6 s. 36]]</p>
  <div class="fk02-kartlar">
    <article class="card"><h3>Superficie esférica</h3><p><b>Δ<i>P</i> = 2<i>T</i>/<i>r</i>.</b> Aquí Δ<i>P</i> es la diferencia que resulta de restar la presión externa a la interna (Pa), <i>r</i> es el radio (m) y <i>T</i> es la tensión superficial o de pared (N·m<sup>−1</sup>). [[K6 s. 36–37]] Si se mantiene la misma tensión, la diferencia de presión en el interior de la esfera pequeña es mayor. [[K6 s. 36–38]]</p></article>
    <article class="card"><h3>Vaso cilíndrico</h3><p><b>Δ<i>P</i> = <i>T</i>/<i>r</i>.</b> En un vaso, <i>T</i> incluye conjuntamente la tensión superficial y la tensión de la pared elástica. [[K6 s. 36]] Si despejamos la tensión, resulta <i>T</i> = Δ<i>P</i>·<i>r</i> en el cilindro y <i>T</i> = Δ<i>P</i>·<i>r</i>/2 en la esfera. [[K6 s. 36–37]]</p></article>
  </div>
  <div class="viz"><div class="viz-head"><h3>¿Qué le ocurre a la vía del flujo cuando se cierra el vaso?</h3></div><div data-viz="fk02_kapanma"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">El corte longitudinal es esquemático; las dos vistas comparan la luz abierta y el cierre completo. [[K6 s. 36–37]]</p></div>
  <p>Primero siga de un extremo a otro el trayecto que atraviesa el interior del vaso. Después seleccione el cierre crítico y localice el punto donde se unen las paredes opuestas. El libro define la presión crítica de cierre como la presión sanguínea a la que la luz se cierra por completo y cesa el paso de sangre por el vaso. [[K6 s. 36–37]]</p>
  <p>Al comparar la presión interna y la externa, piense en qué cara de la pared actúa la sangre. [[K6 s. 36–37]] El libro explica este ejemplo con el caso en que la presión externa supera a la interna y, al valorar la presión de cierre, tiene en cuenta también el tono del músculo liso vascular, la viscosidad de la sangre y la tensión superficial. [[K6 s. 37]]</p>
  <h3>¿Dónde se observa esta relación en la clínica?</h3>
  <ul>
    <li>La <b>presión crítica de cierre</b> es la presión sanguínea a la que el vaso se colapsa por completo y cesa el flujo sanguíneo en su interior. [[K6 s. 36–37]] Según la descripción del libro, en ese punto la presión fuera del vaso supera a la de dentro. [[K6 s. 37]] La tensión superficial es determinante, y la viscosidad de la sangre y el tono del músculo liso vascular también intervienen. [[K6 s. 37]] Si la tensión superficial es baja, disminuye la presión crítica de cierre. [[K6 s. 37]]</li>
    <li><b>Miocardiopatía dilatada.</b> El ventrículo izquierdo dilatado debe generar la misma presión en la eyección. [[K6 s. 37]] Con el modelo esférico, el radio aumentado incrementa la tensión que debe producir la pared ventricular y dificulta que el corazón bombee la sangre. [[K6 s. 37]] Una de las opciones de tratamiento es la remodelación quirúrgica del ventrículo para reducir el radio efectivo. [[K6 s. 37]]</li>
    <li><b>Aneurisma aórtico.</b> Si un segmento débil de la pared arterial se abomba hacia fuera, aumenta el radio local. [[K6 s. 37]] Con la misma presión, el aumento de tensión fuerza más la pared y la dilatación se retroalimenta. [[K6 s. 37]] Para la misma diferencia de presión y el mismo radio, a una pared esférica le basta la mitad de la tensión que necesita un cilindro; el libro explica con esta relación que los aneurismas formen con frecuencia una protrusión esférica. [[K6 s. 37]]</li>
  </ul>
  <div class="note plain"><b>Nota del Atlas.</b> El libro considera necesario, para el cierre completo, que la presión externa supere a la presión dentro del vaso. [[K6 s. 36–37]] Un vaso con tono muscular liso activo puede cerrarse incluso cuando la presión interna sigue siendo mayor que la externa. [[K6 s. 37]]</div>
  <details class="fk02-okuma"><summary>¿Se mantiene constante la presión o la tensión?</summary>
  <p>Al recorrer el gráfico de izquierda a derecha, la magnitud que se mantiene constante es <i>T</i>. [[K6 s. 36–37]] Calcule los dos extremos de la curva de la esfera con la tensión del ejemplo del alvéolo grande: 2 × 0,02 / 0,00005 = 800 Pa y 2 × 0,02 / 0,00010 = 400 Pa. [[K6 s. 36]] [[K6 s. 39–40]] Con la relación del cilindro y los mismos radios se obtienen 400 y 200 Pa, respectivamente. [[K6 s. 36–37]] [[K6 s. 39–40]]</p>
  <p>En los ejemplos del ventrículo y del aneurisma, en cambio, la pregunta cambia: la magnitud que debe conservarse es la diferencia de presión dada. [[K6 s. 37]] Esta vez, al aumentar el radio, hay que aumentar la tensión de la pared que soporta la misma presión. [[K6 s. 35–37]] Por tanto, la disminución de la presión en la curva y el aumento de la tensión necesaria en el corazón dilatado son dos lecturas distintas de la misma ecuación. [[K6 s. 36–37]]</p></details>
</section>
<section class="wrap blk ders-sec" id="fk02-alveol">
  <h2>Surfactante · ¿Cómo permanecen abiertos dos alvéolos distintos uno junto a otro?</h2>
  <p class="intro">En dos alvéolos esféricos comunicados y con la misma tensión superficial, la presión del saco pequeño es mayor y el aire se dirige hacia el saco grande. [[K6 s. 38–39]]</p>
  <div class="viz"><div class="viz-head"><h3>Establezca el equilibrio de presiones en los alvéolos</h3></div><div data-viz="fk02_alveol"></div><p class="viz-cap" aria-live="polite"></p></div>
  <div class="viz"><div class="viz-head"><h3>Equilibrio de Laplace en dos sacos · 3D</h3></div><div data-viz="fk02_laplace3b"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Gire la escena arrastrándola. Cambie el radio y la tensión superficial del saco izquierdo para igualar las dos presiones. [[K6 s. 39–40]]</p></div>
  <p>El componente principal del líquido que reviste la cara interna del alvéolo es el agua, y la tensión superficial de esta capa tiende a colapsar el pulmón. [[K6 s. 37]] Este efecto es notable con radios pequeños; inflar por primera vez un globo vacío es más difícil que inflar un poco más un globo medio inflado. [[K6 s. 37]] En el pulmón, la tensión superficial total de un gran número de alvéolos pequeños puede suponer una carga considerable para la respiración. [[K6 s. 38]]</p>
  <p>Se llama <b>surfactante</b> al compuesto que reduce la tensión superficial de un líquido. [[K6 s. 38]] En el pulmón sano, el surfactante pulmonar secretado por las células alveolares se mezcla con el líquido de la superficie, reduce la tensión, aumenta la distensibilidad (compliancia) pulmonar y con ello disminuye el trabajo respiratorio. [[K6 s. 37–38]] Incluso con surfactante, el efecto de la tensión superficial es mayor que el de las fuerzas elásticas producidas por el tejido conjuntivo. [[K6 s. 37]]</p>
  <h3>Presión de inflado necesaria al cambiar el radio</h3>
  <div class="fk02-kartlar">
    <article class="card"><h3>Saco pequeño · 0,005 mm</h3><p>Sin surfactante se necesitan unos 15 mmHg; con surfactante basta aproximadamente 1 mmHg. [[K6 s. 38]]</p></article>
    <article class="card"><h3>Saco grande · 0,01 mm</h3><p>Sin surfactante se necesitan unos 7,5 mmHg; con surfactante, también aquí basta aproximadamente 1 mmHg. [[K6 s. 38]]</p></article>
  </div>
  <p>Sin surfactante, la mayor presión del saco de radio pequeño favorece el paso de aire al saco grande vecino. [[K6 s. 38–39]] Que el surfactante esté presente en mayor proporción en los sacos pequeños reduce más la tensión superficial. [[K6 s. 38–40]] Así pueden equilibrarse las presiones de inflado con radios diferentes y los dos sacos pueden funcionar conjuntamente. [[K6 s. 38–39]]</p>
  <div class="note"><b>Recién nacido prematuro.</b> En el síndrome de dificultad respiratoria neonatal, el pulmón inmaduro presenta un déficit de surfactante. [[K6 s. 38]] Al bebé le cuesta vencer la tensión superficial de los alvéolos. [[K6 s. 38]]</div>
  <div class="card fk02-hesap"><h3>Ejemplo resuelto · ¿Qué tensión se necesita en el saco pequeño?</h3>
  <ol><li>El radio del saco grande es de 0,10 mm y su tensión superficial, de 0,02 N·m<sup>−1</sup>; el radio del saco pequeño vecino es de 0,05 mm. [[K6 s. 39]]</li>
  <li>Primero convierta los radios a metros: <i>r</i><sub>g</sub> = 0,00010 m y <i>r</i><sub>p</sub> = 0,00005 m. [[K6 s. 39–40]]</li>
  <li>Considere cada alvéolo como una esfera e iguale las diferencias de presión: 2<i>T</i><sub>p</sub>/<i>r</i><sub>p</sub> = 2<i>T</i><sub>g</sub>/<i>r</i><sub>g</sub>. [[K6 s. 39–40]]</li>
  <li>En el saco pequeño se necesita <i>T</i><sub>p</sub> = <i>T</i><sub>g</sub> × <i>r</i><sub>p</sub>/<i>r</i><sub>g</sub> = 0,02 × (0,00005/0,00010) = <b>0,01 N·m<sup>−1</sup></b>. [[K6 s. 39–40]]</li></ol>
  <p>Si, al reducirse el radio a la mitad, la tensión también se reduce a la mitad, las presiones de los dos alvéolos se mantienen iguales; la mayor proporción de surfactante en el saco pequeño lo consigue. [[K6 s. 39–40]]</p></div>
  <details class="fk02-okuma"><summary>Compruebe su resultado calculando las dos presiones</summary>
  <p>En el saco grande se obtiene 2 × 0,02 / 0,00010 = 400 Pa. [[K6 s. 36]] [[K6 s. 39–40]] Al sustituir en el saco pequeño el valor calculado de 0,01 N/m, resulta 2 × 0,01 / 0,00005 = 400 Pa. [[K6 s. 36]] [[K6 s. 39–40]] Como ha utilizado metros para ambos radios, la unidad de la tensión superficial es N/m y la de la diferencia de presión, N/m². [[K6 s. 32]] [[K6 s. 36]] [[K6 s. 39–40]]</p>
  <p>Lo que se busca en esta tarjeta de cálculo es la tensión del alvéolo pequeño; en las tarjetas de presión de inflado de más arriba, en cambio, se comparan las presiones necesarias con y sin surfactante para dos radios distintos. [[K6 s. 38–40]] El punto que une los dos ejemplos es que, para bajar la presión del saco pequeño hasta la del grande, la tensión superficial del saco pequeño también debe disminuir. [[K6 s. 38–40]]</p></details>
</section>
<section class="wrap blk ders-sec" id="fk02-meniskus">
  <h2>Menisco · La superficie donde el líquido encuentra el recipiente</h2>
  <p class="intro">La forma del menisco, la superficie libre del líquido, depende de la intensidad de la atracción entre las partículas del líquido y de la que existe entre estas y la superficie del recipiente. [[K6 s. 40–41]]</p>
  <div class="viz"><div class="viz-head"><h3>Agua y mercurio en el borde del vidrio</h3></div><div data-viz="fk02_meniskus"></div><p class="viz-cap" aria-live="polite"></p></div>
  <p>El menisco puede ser plano, cóncavo o convexo. [[K6 s. 40]] La atracción entre las moléculas de agua y el vidrio es más fuerte que la que ejercen entre sí las moléculas de agua; el agua asciende por el vidrio y forma una superficie cóncava cuyo centro queda más bajo que los bordes. [[K6 s. 40–41]]</p>
  <p>La atracción entre los átomos de mercurio es mayor que la que existe entre estos y el vidrio. [[K6 s. 40]] Esta vez, la superficie junto al vidrio queda más baja que el centro y el menisco del mercurio se ve convexo. [[K6 s. 40–41]]</p>
  <p>Al leer la figura, lleve primero la vista al borde que toca el recipiente y después a la superficie libre del centro. Que la forma se invierta entre el agua y el mercurio con el mismo vidrio muestra que importa tanto la atracción entre las partículas del líquido como el material del recipiente. [[K6 s. 40–41]]</p>
</section>
<section class="wrap blk ders-sec" id="fk02-p1">
  <h2>Part I · Verdadero/falso múltiple</h2><p>Valore cada afirmación por separado y compruebe su justificación.</p>
  <div class="viz"><div data-viz="mtf" data-q="fk02-1"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="fk02-2"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="fk02-3"></div></div>
</section>
<section class="wrap blk ders-sec" id="fk02-p2">
  <h2>Part II · SOE 2</h2>
  <div class="card soe-soru"><span class="tag basic">Pregunta inicial</span><p>Piense en una válvula de presión con diafragma y muelle. ¿Cómo relaciona la presión que actúa sobre el diafragma con la fuerza opuesta del muelle? ¿Con qué relación explica la presión necesaria para inflar el alvéolo?</p></div>
  <h3>Esquema de respuesta</h3><ol class="iskelet">
  <li>La presión es la fuerza aplicada por unidad de superficie; por tanto, a partir de la presión que actúa sobre un área determinada, la fuerza se obtiene con <i>F</i> = <i>P</i>·<i>A</i>. [[K6 s. 32]]</li>
  <li>En una válvula con diafragma y muelle, dentro de los límites elásticos, la fuerza opuesta del muelle es directamente proporcional al desplazamiento. [[K6 s. 32–33]]</li>
  <li>Cuando aumenta la constante del muelle, crece la fuerza necesaria para el mismo desplazamiento. [[K6 s. 33]]</li>
  <li>Si se considera esférica la superficie aire–líquido del alvéolo, resulta Δ<i>P</i> = 2<i>T</i>/<i>r</i>. [[K6 s. 36–39]]</li>
  <li>Si las tensiones superficiales son iguales, el saco pequeño requiere una presión de inflado mayor. [[K6 s. 38–39]]</li>
  <li>Una mayor proporción de surfactante en el saco pequeño puede equilibrar las presiones de los dos sacos. [[K6 s. 38–40]]</li></ol>
  <div class="cols"><div class="note"><b>Dibuje.</b> Dibuje dos alvéolos esféricos comunicados y de distinto radio. Primero, con tensiones iguales, indique hacia dónde irá el aire; después, marque las tensiones superficiales con las que las presiones serían iguales. [[K6 s. 38–40]]</div>
  <div class="note plain"><b>Posibles preguntas adicionales.</b> ¿Cuál es el sentido de la fuerza restauradora cuando se comprime el muelle? [[K6 s. 33]] ¿Qué expresa la presión crítica de cierre de un vaso? [[K6 s. 36–37]] ¿Por qué cuesta alcanzar la misma presión de eyección en un ventrículo dilatado? [[K6 s. 37]]</div></div>
</section>
<section class="wrap blk ders-sec" id="fk02-ozet"><h2>Resumen</h2><ul class="ozet">
  <li>El cuerpo que sigue una trayectoria curva, o la corriente de gas que cambia de dirección, se acelera aunque su rapidez no cambie, y para ello se necesita una fuerza neta. [[K6 s. 29–30]]</li>
  <li>El peso es el producto de la masa por la aceleración gravitatoria, y la presión es la fuerza dividida por el área de contacto. [[K6 s. 31–32]]</li>
  <li>La fuerza restauradora del muelle es proporcional al desplazamiento, dentro de los límites elásticos, y de sentido contrario. [[K6 s. 32–33]]</li>
  <li>La sangre es menos viscosa con flujo rápido; el enfriamiento y el aumento del hematocrito elevan la viscosidad. [[K6 s. 34]]</li>
  <li>La tensión superficial reduce la superficie de la gota y nace de la atracción intermolecular. [[K6 s. 35–36]]</li>
  <li>En la relación de Laplace, en una pared que soporta la misma diferencia de presión, la tensión necesaria aumenta al crecer el radio. [[K6 s. 35–37]]</li>
  <li>El surfactante pulmonar reduce la tensión del líquido alveolar, con lo que aumenta la distensibilidad y disminuye el trabajo respiratorio. [[K6 s. 37–38]]</li>
  </ul><div data-viz="tamam" data-modul="fizik" data-bolum="02"></div>
  <nav class="ders-gec" aria-label="Entre lecciones"><a href="#/dersler/fizik/01">← Átomos y materia</a><a href="#/dersler/fizik/03">Siguiente: energía y potencia: el trabajo de la respiración y del corazón →</a></nav>
</section>`,
};
