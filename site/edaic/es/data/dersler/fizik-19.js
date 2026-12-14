VERI.sorular = VERI.sorular || {};
VERI.sorular['fk19-1'] = {
  no: 1, kok: 'Campos magnéticos, materiales magnéticos e inducción', kagit: 'Paper A · Física', kaynak: '[[K6 s. 315–319]]',
  onermeler: [
    { t: 'Un polo norte magnético puede existir por sí solo, sin polo sur.', d: false, n: 'Mientras que las cargas eléctricas pueden existir aisladas, los campos magnéticos son bipolares: un polo norte no puede existir sin el correspondiente polo sur. [[K6 s. 315]]' },
    { t: 'Un cable que transporta corriente genera a su alrededor un campo magnético cilíndrico, perpendicular al sentido del flujo.', d: true, n: 'La observación de Ørsted de 1820 mostró que la corriente que circula por un cable genera un campo magnético circular o cilíndrico perpendicular a la dirección de la corriente. [[K6 s. 316]]' },
    { t: 'El hierro, el níquel y el cobalto son ejemplos de materiales ferromagnéticos.', d: true, n: 'Solo unos pocos elementos son ferromagnéticos; entre ellos están el hierro, el níquel y el cobalto. [[K6 s. 317–318]]' },
    { t: 'El oxígeno y los superconductores son ambos sustancias diamagnéticas repelidas por los campos magnéticos.', d: false, n: 'Los superconductores son diamagnéticos, mientras que el oxígeno es una sustancia paramagnética débilmente atraída debido a sus electrones desapareados. [[K6 s. 318]]' },
    { t: 'Si se hace girar el eje de un motor eléctrico desde el exterior, se induce corriente eléctrica en sus bobinas.', d: true, n: 'La dinamo y el motor eléctrico tienen la misma estructura; al girar el eje del motor, este funciona a la inversa y genera corriente. [[K6 s. 319]]' },
  ],
};
VERI.sorular['fk19-2'] = {
  no: 2, kok: 'Corriente alterna, RMS y transformadores', kagit: 'Paper A · Física', kaynak: '[[K6 s. 320–324]]',
  onermeler: [
    { t: 'Cuando un rectificador convierte la CA en CC, parte de la energía puede transformarse en calor.', d: true, n: 'La conversión CA–CC es ineficiente; la pérdida de energía se nota claramente en el calentamiento de los adaptadores de los portátiles. [[K6 s. 320]]' },
    { t: 'Para un valor RMS de 240 V en la red del Reino Unido, la tensión pico es de aproximadamente 339,4 V.', d: true, n: 'El valor RMS equivale a 0,707 × la tensión pico; por tanto, la tensión pico es de 240 × √2 ≈ 339,4 V. [[K6 s. 321]]' },
    { t: 'En los circuitos de corriente alterna, el cálculo de la potencia utiliza la impedancia (Z), que incluye también la inductancia y la capacitancia, en lugar de la resistencia.', d: true, n: 'La impedancia expresa la oposición del circuito a la corriente alterna y tiene en cuenta también su inductancia y su capacitancia. [[K6 s. 321–322]]' },
    { t: 'Los transformadores inducen de forma ininterrumpida una tensión en el devanado secundario incluso cuando se aplica corriente continua (CC) constante.', d: false, n: 'Para inducir corriente en la segunda bobina, los transformadores necesitan que el campo magnético cambie continuamente; por eso dependen de la CA. [[K6 s. 322]]' },
    { t: 'En un transformador elevador, cuando la tensión aumenta, la corriente disminuye por conservación de la energía.', d: true, n: 'Como la potencia obtenida del secundario no puede superar la del primario, elevar la tensión da como resultado una reducción de la corriente. [[K6 s. 323]]' },
  ],
};
VERI.sorular['fk19-3'] = {
  no: 3, kok: 'Transporte a alta tensión y seguridad del enchufe de red', kagit: 'Paper A · Física', kaynak: '[[K6 s. 324–327]]',
  onermeler: [
    { t: 'Elevar la tensión de las líneas de transmisión eléctrica a unos 400 000 V aumenta la pérdida de energía en forma de calor en el cable.', d: false, n: 'Como la misma potencia se transporta con menos corriente, disminuye la potencia disipada en forma de calor por la resistencia del cable (I²R) y pueden usarse cables más finos. [[K6 s. 324]]' },
    { t: 'El tejido humano es insensible a la frecuencia de 50 Hz; solo las frecuencias de kilohercios son eficaces para producir fibrilación ventricular.', d: false, n: 'El tejido humano es más sensible al intervalo de 40–150 Hz, y 50 Hz es óptimo para producir fibrilación ventricular. [[K6 s. 325]]' },
    { t: 'El enchufe de red británico de tres espigas tipo BS 1363 lleva un fusible interno.', d: true, n: 'Además de los obturadores de la toma, los enchufes BS 1363 cuentan con un fusible interno. [[K6 s. 325]]' },
    { t: 'En un enchufe de red de tres hilos, el cable marrón es la fase, el azul, el neutro y el amarillo-verde, el conductor de tierra.', d: true, n: 'En los enchufes del Reino Unido, el marrón es la fase activa, el azul el neutro de retorno y el amarillo-verde la tierra de protección. [[K6 s. 326–327]]' },
    { t: 'El cable neutro se conecta solo a la pica de tierra local situada fuera del edificio y no transporta la corriente de retorno del circuito.', d: false, n: 'El cable que suele conectarse a la pica de tierra local es el de tierra; el neutro completa el camino de retorno de la corriente desde el aparato hasta la subestación. [[K6 s. 326–327]]' },
  ],
};

(function () {
  const nav = [
    ['pusula', 'Cable y brújula'], ['alan', 'Flujo y material'], ['motor', 'Motor y dinamo'], ['ac', 'Corriente alterna'], ['rms', 'RMS y potencia'],
    ['trafo', 'Transformador'], ['iletim', 'Alta tensión'], ['sebeke', 'Red y enchufe'],
    ['p1', 'Part I'], ['p2', 'Part II'], ['ozet', 'Resumen'],
  ];
  function sekil(ad, baslik, alt) {
    return `<div class="viz"><div class="viz-head"><h3>${baslik}</h3></div><div data-viz="fk19_${ad}"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">${alt}</p></div>`;
  }
  SAYFALAR['dersler/fizik/19'] = {
    grup: 'dersler', eyebrow: 'Física · Capítulo 19', baslik: 'Electromagnetismo, corriente alterna y transformadores',
    lede: 'Una carga eléctrica en movimiento origina un campo magnético, y un campo magnético variable induce corriente en un conductor. [[K6 s. 315–319]] Esta relación bidireccional hace posibles el motor eléctrico, la dinamo, el transformador y la red de CA que llega al hospital. [[K6 s. 319–325]]',
    html: `
<nav class="wrap ders-nav" aria-label="En esta lección">${nav.map(([id, ad], i) => `<button type="button" data-scroll="fk19-${id}"><span>${i + 1}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="fk19-pusula">
<h2>¿Cómo desvía un cable la aguja de una brújula?</h2>
<p class="intro">El campo magnético creado por las cargas que atraviesan un conductor puede detectarse porque cambia la orientación de una aguja de brújula cercana. [[K6 s. 316]]</p>
${sekil('pusula', 'Observación de Ørsted', 'Cierre y abra el circuito y observe la aguja cercana al cable. Los sentidos y el ángulo de desviación son esquemáticos. [[K6 s. 316]]')}
<p>La aguja de una brújula es un imán ligero que gira libremente sobre un soporte. [[K6 s. 315–316]] Mientras no pasa corriente por el circuito cercano, el extremo norte de la aguja señala el norte magnético de la Tierra. [[K6 s. 316]] En 1820, al preparar su montaje para una clase, Ørsted vio que, al cerrar el circuito, la aguja se apartaba de esa dirección. [[K6 s. 316]]</p>
<p>Imagine un corte perpendicular al eje longitudinal del cable. [[K6 s. 316]] Cuando pasa corriente, las líneas de campo rodean el cable formando anillos en ese corte. [[K6 s. 316]] Si imagina una sucesión de cortes a lo largo del cable, se entiende por qué el campo se describe como cilíndrico. [[K6 s. 316]]</p>
<p>En 1831, Faraday mostró el otro sentido de la relación. [[K6 s. 316]] En el experimento de Ørsted se aplica la corriente y se observa el efecto magnético. [[K6 s. 316]] En el de Faraday se mueve el conductor dentro de un campo magnético y se observa la corriente que aparece. [[K6 s. 316]]</p>
<h3>Tierra, cable e imán permanente</h3>
<ul><li><b>Tierra.</b> Las cargas que se mueven en el núcleo fundido son la fuente del campo magnético que se extiende alrededor del planeta. [[K6 s. 315]]</li>
<li><b>Bobina de cable.</b> Aquí la corriente que crea el campo es el movimiento macroscópico de las cargas a lo largo del devanado. [[K6 s. 315–316]]</li>
<li><b>Imán permanente.</b> El libro plantea la misma relación a escala atómica y explica la fuente del campo por el movimiento de los electrones alrededor del núcleo. [[K6 s. 315–316]]</li></ul>
<p>Los campos magnéticos se parecen a los eléctricos y gravitatorios, aunque son distintos de ambos. [[K6 s. 315]] Los polos iguales de los imanes se repelen y los opuestos se atraen. [[K6 s. 315]] En este sentido, los polos norte y sur recuerdan a las cargas eléctricas positivas y negativas. [[K6 s. 315]] Mientras que una carga positiva o negativa puede existir sola, los polos norte y sur de un imán existen siempre juntos. [[K6 s. 315]]</p>
<p>Distinga la dirección que señala la brújula del nombre físico del polo que atrae a la aguja. [[K6 s. 316]] Lo que atrae el extremo norte de la aguja es el polo sur físico situado hacia el norte de la Tierra. [[K6 s. 316]] Si aplica la misma lógica al otro extremo, concluirá que en el lugar llamado sur magnético de la Tierra hay un polo norte físico. [[K6 s. 316]]</p>
<aside class="note plain"><b>Nota del Atlas.</b> El libro dice que las líneas de campo salen del norte magnético de la Tierra y luego señala que ese extremo es físicamente un polo sur. [[K6 s. 315–316]] Lo correcto es que, fuera del imán, las líneas salen del norte físico y entran en el sur físico. [[K6 s. 315–316]]</aside>
</section>

<section class="wrap blk ders-sec" id="fk19-alan">
<h2>Flujo magnético, electroimán y elección del material</h2>
<p class="intro">Si se colocan hierro, oxígeno y cobre en el mismo campo externo, el sentido y la magnitud de la atracción cambian según la sustancia. [[K6 s. 317–318]]</p>
${sekil('alan', '¿Cómo responden los materiales magnéticos a un campo externo?', 'Elija la clase de material y compare el sentido del movimiento respecto al imán. La línea vertical discontinua indica la posición de la muestra sin campo. Las magnitudes de desviación son esquemáticas. [[K6 s. 317–318]]')}
<p><b>¿Flujo o densidad de flujo?</b> Primero determine de qué superficie habla. [[K6 s. 317]] El flujo magnético describe el campo total que atraviesa una superficie y es proporcional al número de líneas de campo que la cortan. [[K6 s. 317]] En cambio, para describir la intensidad del campo en un punto concreto de la superficie terrestre se usa la densidad de flujo. [[K6 s. 317]]</p>
<ul>
<li><b>Bobina (solenoide) y electroimán.</b> A más espiras, más intenso es el campo; arrollar la bobina sobre un núcleo de hierro lo aumenta aún más. [[K6 s. 316]] Como pueden conectarse y desconectarse con un interruptor, se usan para mantener abiertas las puertas cortafuegos: cuando la alarma corta la corriente, la puerta se cierra. [[K6 s. 316]]</li>
<li><b>Flujo magnético (Φ) y densidad de flujo (B).</b> La cantidad de campo que atraviesa una superficie dada es el flujo y se mide en weber (Wb); la relación entre flujo y densidad de flujo es <i>Φ</i> = <i>B</i> · <i>A</i>, donde <i>A</i> es el área de la sección (m²). [[K6 s. 317]] El flujo por unidad de área se mide en Wb·m⁻² (tesla, T). [[K6 s. 317]]</li>
</ul>
<div class="cols cols-3">
<div class="card"><h3>Ferromagnéticos</h3><p>Son atraídos con fuerza, con una susceptibilidad grande y positiva; por sus electrones desapareados, los átomos se alinean como pequeños imanes y, aunque se retire el campo externo, permanecen magnetizados durante un tiempo que depende del tipo de material, de su pureza y de su temperatura (hierro, níquel, cobalto). [[K6 s. 317–318]]</p></div>
<div class="card"><h3>Diamagnéticos</h3><p>Son repelidos por el campo, con una susceptibilidad débil y negativa; como todos sus electrones están apareados, el átomo no tiene un momento magnético neto permanente. [[K6 s. 318]] La mayoría de los elementos pertenecen a esta clase. [[K6 s. 318]] Son ejemplos el cobre, la plata, el oro, el agua, la mayoría de los compuestos orgánicos y los superconductores. [[K6 s. 318]]</p></div>
<div class="card"><h3>Paramagnéticos</h3><p>Son atraídos débilmente, con una susceptibilidad pequeña y positiva; sus electrones desapareados se alinean con el campo externo (magnesio, molibdeno, litio, tántalo y oxígeno). [[K6 s. 318]]</p></div>
</div>
<details><summary>¿Por qué la persistencia de la imantación tiene distinta importancia en una barra de hierro y en la bobina de una puerta cortafuegos?</summary>
<p>Un imán atrae con fuerza una barra de hierro. [[K6 s. 318]] Por el momento magnético neto de los electrones desapareados, cada átomo se comporta como un pequeño imán. [[K6 s. 317–318]] Cuando los átomos se alinean en el sentido del campo aplicado, ese orden puede conservarse en parte aunque se retire el campo. [[K6 s. 318]] Por eso es posible obtener un imán permanente aplicando un campo externo a un material como el hierro. [[K6 s. 317]]</p>
<p>En el electroimán que sujeta la puerta cortafuegos, en cambio, el diseño busca controlar el efecto de sujeción mediante la corriente del circuito. [[K6 s. 316]] Que la alarma pueda soltar la puerta se basa en que, al cortarse la corriente de la bobina, el electroimán pierde el efecto que mantenía la puerta abierta. [[K6 s. 316]]</p></details>
</section>

<section class="wrap blk ders-sec" id="fk19-motor">
<h2>Motor eléctrico y dinamo</h2>
<p class="intro">El motor eléctrico convierte la energía eléctrica en energía mecánica y la dinamo convierte la energía mecánica en energía eléctrica. [[K6 s. 318–319]]</p>
${sekil('dinamo', 'Una misma máquina puede funcionar como motor eléctrico o como dinamo', 'Cambie el modo y observe por qué extremo se aporta la energía. La velocidad de giro es esquemática. [[K6 s. 318–319]]')}
<p>Faraday colocó un imán fijo en el centro de un recipiente lleno de mercurio y sumergió en el mercurio el extremo de un cable colgante; al conectar una pila mostró que el cable con corriente giraba alrededor del imán, y este fue el primer motor eléctrico. [[K6 s. 318]] Los motores modernos usan grandes bobinas en lugar de un solo cable; la fuerza electromagnética hace girar el eje y la velocidad de giro se regula cambiando la corriente (secador de pelo, ventilador, taladro). [[K6 s. 319]]</p>
<p>La <b>inducción electromagnética</b> es la producción de corriente por el movimiento relativo entre un campo magnético y un conductor (por ejemplo, una bobina de cable). [[K6 s. 319]] La dinamo tiene la misma estructura básica que el motor: al girar su eje desde el exterior, aparece corriente en las bobinas; una bobina que gira dentro de un imán fijo (o un imán que gira dentro de una bobina fija) produce corriente alterna con una frecuencia igual al número de vueltas por segundo. [[K6 s. 319]] Los generadores de las centrales son grandes dinamos acopladas a turbinas de vapor, y los generadores eólicos son grandes dinamos acopladas a las palas de la turbina; su salida varía con la velocidad del viento. [[K6 s. 319]]</p>
<div class="cols"><div class="card"><h3>Para entender el motor, observe el eje</h3><p>Faraday había dejado libre el cable colgante y fijado el imán en el centro del recipiente. [[K6 s. 318]] Cuando la pila cerró el circuito, el giro del cable alrededor del imán demostró por primera vez que la energía eléctrica puede convertirse en movimiento. [[K6 s. 318]] Este primer montaje no tenía potencia suficiente para realizar un trabajo útil. [[K6 s. 319]] En los años siguientes se fabricaron motores más potentes al sustituir el cable único por bobinas grandes. [[K6 s. 319]]</p></div>
<div class="card"><h3>Para entender la dinamo, siga el circuito</h3><p>Cuando se hace girar el eje desde el exterior, el hilo de la bobina corta las líneas del campo magnético. [[K6 s. 319]] Si hay una bombilla conectada al circuito, la corriente que produce este movimiento la enciende. [[K6 s. 320]] Mantener fija la bobina y mover el imán se basa en el mismo principio. [[K6 s. 319]] Los generadores más avanzados pueden usar varios imanes, varias bobinas o ambos. [[K6 s. 319]]</p></div></div>
<p>Para hallar la frecuencia en un generador sencillo, cuente las vueltas completas de la bobina en un segundo. [[K6 s. 319]] Cada vuelta completa corresponde a un ciclo completo que incluye la ida y la vuelta de la corriente. [[K6 s. 319–320]] En la central, la entrada mecánica del eje procede de la turbina de vapor. [[K6 s. 319]] En una turbina eólica, en cambio, la velocidad de giro de las grandes palas unidas a la dinamo depende del viento, por lo que la salida eléctrica también puede variar mucho. [[K6 s. 319]]</p>
</section>

<section class="wrap blk ders-sec" id="fk19-ac">
<h2>Corriente alterna y frecuencia de red</h2>
<p class="intro">Mientras las pilas suministran corriente continua (CC) en un solo sentido, las tomas de pared suministran corriente alterna (CA), que invierte periódicamente su sentido. [[K6 s. 320]]</p>
${sekil('ac', 'Valor eficaz y valor pico en una onda de CA sinusoidal', 'Elija la red y desplace el marcador de tiempo a lo largo de un ciclo. [[K6 s. 320–321]]')}
<p>Los generadores de las centrales eléctricas producen CA de forma natural, y, como la tensión alterna se eleva y se reduce fácilmente con transformadores, se transporta con eficiencia por líneas largas. [[K6 s. 320]] Los calefactores y las bombillas funcionan igual con CA o con CC, pero la mayoría de los aparatos electrónicos requieren CC; los circuitos <b>rectificadores</b> que realizan la conversión son ineficientes, y esa pérdida de energía se nota en el calentamiento del adaptador de un portátil. [[K6 s. 320]]</p>
<p>En la CA, como el flujo de carga se invierte periódicamente, los polos no permanecen fijos. [[K6 s. 320]] La frecuencia es el número de ciclos completos por segundo (hercio, Hz). [[K6 s. 320]] En el Reino Unido se completan 50 ciclos por segundo, y en EE. UU. y en muchos otros países, 60. [[K6 s. 320]] Como cuando dos leñadores cortan un árbol con una sierra de dos mangos, se realiza trabajo tanto al empujar como al tirar (también en el semiciclo «negativo»). [[K6 s. 320]]</p>
<div class="card fk19-hesap"><h3>¿Cuánto dura un ciclo en la gráfica?</h3>
<p>Con el ajuste del Reino Unido, empiece en el punto donde la curva sube desde cero y avance hasta el siguiente punto en que vuelve a subir desde cero. [[K6 s. 320–321]] El tiempo entre ambos es un ciclo completo y dura 1 / 50 de segundo, es decir, 20 ms. [[K6 s. 320]] Con el ajuste de Norteamérica, esos dos mismos puntos se acercan, porque en un segundo caben 60 ciclos. [[K6 s. 325]]</p>
<p>Si en la misma gráfica elige dos puntos sucesivos de tensión cero, entre ellos solo hay medio ciclo. [[K6 s. 320–321]] En el primero la tensión aumenta y en el segundo disminuye, y la onda todavía no ha vuelto al sentido de movimiento inicial. [[K6 s. 320–321]]</p></div>
<p>Al leer la gráfica de izquierda a derecha, fíjese primero en cuántas ondas completas ve en el mismo tiempo y después en cuánto se eleva la onda en el eje vertical. [[K6 s. 320–321]] La frecuencia indica la rapidez con que se repiten los ciclos, y la tensión pico, la mayor tensión positiva alcanzada en un ciclo. [[K6 s. 320–321]] Que la onda pase por debajo del eje del tiempo no significa que en la segunda mitad no se pueda realizar trabajo. [[K6 s. 320]]</p></section>

<section class="wrap blk ders-sec" id="fk19-rms"><h2>De un ciclo a la tensión eficaz</h2>
<p class="intro">Para hallar el valor eficaz de la tensión, primero hay que evitar que los signos se anulen entre sí. [[K6 s. 321]]</p>
${sekil('rms','El cuadrado, la media y la raíz cuadrada de la misma onda','Dos semiondas de signo distinto alcanzan el mismo pico al elevarlas al cuadrado. La línea discontinua es la media de los cuadrados de un ciclo. [[K6 s. 321]]')}
<p>En una onda sinusoidal, como los semiciclos positivo y negativo se anulan, la media de un ciclo completo es cero; por eso, como tensión eficaz se usa la <b>raíz cuadrada de la media de los cuadrados (RMS)</b>, que se calcula elevando al cuadrado todos los puntos y extrayendo la raíz de su media: <b>RMS ≈ 0,707 × amplitud pico</b> (√2 / 2). [[K6 s. 321]]</p>
<div class="card fk19-hesap"><h3>Cálculo · Tensión pico de la red del Reino Unido</h3>
<p>La tensión RMS de la red del Reino Unido es de 240 V; la tensión pico es mayor y se calcula como 240 V × √2 ≈ <b>339,4 V</b>. [[K6 s. 321]]</p></div>
<p>En los circuitos de CA, el lugar de la resistencia de la CC lo ocupa la <b>impedancia (<i>Z</i>)</b>, que tiene en cuenta también la inductancia y la capacitancia del circuito (capítulo 21.1); la potencia en CA se escribe <b><i>P</i> = <i>V</i><sub>RMS</sub> · <i>I</i><sub>RMS</sub> = <i>I</i><sub>RMS</sub>² · <i>Z</i> = <i>V</i><sub>RMS</sub>² / <i>Z</i></b> (el cálculo de potencia del libro). [[K6 s. 321–322]]</p>
<ol><li><b>Tome muestras a lo largo de la onda.</b> En las mitades positiva y negativa de la tensión sinusoidal hay valores de igual magnitud y signo opuesto. [[K6 s. 321]] Sumar estos valores directamente da una media cero, incluso para una tensión de red que alcanza picos distintos de cero. [[K6 s. 321]]</li>
<li><b>Eleve al cuadrado cada valor.</b> Sea cual sea el signo de la tensión, su cuadrado es cero o positivo. [[K6 s. 321]] Así se conserva la contribución de las dos semiondas al calcular la media. [[K6 s. 321]]</li>
<li><b>Haga la media de todo el ciclo y después extraiga la raíz cuadrada.</b> Con este último paso se llega a la tensión eficaz, que vuelve a expresarse en voltios. [[K6 s. 321]] Para la corriente, aplicando las mismas operaciones a los valores de la onda de corriente se obtiene el valor eficaz en amperios. [[K6 s. 321]]</li></ol>
<p>Los 240 V del ejemplo resuelto no son el punto más alto de la onda, sino el resultado de este procedimiento. [[K6 s. 321]] Al pasar del pico al valor eficaz se divide por √2, y al pasar del valor eficaz al pico se multiplica por √2. [[K6 s. 321]] Así también puede comprobar en la gráfica que el pico calculado debe ser mayor que el valor eficaz dado. [[K6 s. 321]]</p>
<p>En la relación de potencia, <i>P</i> es la potencia en vatios, <i>V</i><sub>RMS</sub> la tensión eficaz en voltios e <i>I</i><sub>RMS</sub> la corriente eficaz en amperios. [[K6 s. 321–322]] El símbolo de la impedancia es <i>Z</i>, su unidad es el ohmio (Ω) y expresa la oposición del circuito a la corriente alterna. [[K6 s. 321–322]]</p>
<aside class="note plain"><b>Nota del Atlas.</b> El libro da el producto de la tensión eficaz por la corriente eficaz como el cálculo de la potencia en CA. [[K6 s. 322]] Para calcular correctamente la potencia activa en un circuito sinusoidal, hay que multiplicar ese producto por el coseno del desfase entre la tensión y la corriente. [[K6 s. 322]]</aside>
</section>

<section class="wrap blk ders-sec" id="fk19-trafo">
<h2>Transformadores y relación de espiras</h2>
<p class="intro">El transformador es un dispositivo que transfiere corriente y una tensión modificada de un circuito a otro mediante inducción electromagnética mutua. [[K6 s. 322]]</p>
${sekil('trafo', 'El número de espiras del primario y del secundario determina la tensión', 'Cambie la relación de espiras y observe cómo varían la tensión y la corriente en una transformación ideal. Las espiras son esquemáticas. [[K6 s. 322–323]]')}
<p>Cuando se aplica CA a la primera de dos bobinas colocadas una junto a la otra, las líneas de campo magnético, en cambio continuo, cortan las espiras de la segunda bobina e inducen corriente (<b>inducción mutua</b>). [[K6 s. 322]]</p>
<ul>
<li><b>Primario y secundario.</b> El devanado de entrada, conectado a la fuente, es el primario; el devanado de salida, del que se toma la tensión inducida, es el secundario. [[K6 s. 322–323]] La alimentación de pequeños aparatos eléctricos y la carga de baterías son ejemplos cotidianos de transferencia de energía por inducción entre estos dos circuitos. [[K6 s. 322]]</li>
<li><b>Núcleo de hierro.</b> El núcleo de hierro sobre el que se arrollan las bobinas maximiza el flujo magnético. [[K6 s. 322–323]]</li>
<li><b>Elevador y reductor.</b> La tensión del secundario viene determinada por la relación de espiras (<i>V</i><sub>s</sub> / <i>V</i><sub>p</sub> = <i>N</i><sub>s</sub> / <i>N</i><sub>p</sub>); si el secundario tiene más espiras, la tensión aumenta (transformador elevador), y si tiene menos, disminuye (transformador reductor). [[K6 s. 322–323]]</li>
<li><b>Conservación de la energía y analogía de los engranajes.</b> La potencia obtenida del secundario no puede ser mayor que la del primario; por eso, elevar la tensión reduce la corriente. [[K6 s. 323]] La conversión por inducción es como la de dos ruedas dentadas engranadas: la velocidad de giro de los engranajes corresponde a la corriente, y el par (fuerza de giro), a la tensión. [[K6 s. 323–324]]</li>
</ul>
<p>En la relación de espiras, <i>N</i><sub>p</sub> y <i>N</i><sub>s</sub> son los números de espiras, sin unidades, y <i>V</i><sub>p</sub> y <i>V</i><sub>s</sub> las tensiones de entrada y de salida, medidas con la misma unidad. [[K6 s. 322–323]] Para hallar la tensión de salida, divida primero las espiras de salida entre las de entrada y multiplique después esa relación por la tensión de entrada. [[K6 s. 323]]</p>
<div class="card fk19-hesap"><h3>Lea la relación de espiras en los dos sentidos</h3>
<p>En la figura, elija un secundario con la mitad de espiras que el primario. [[K6 s. 323]] Para estos dos devanados del mismo núcleo, la relación de tensiones también es de un medio, y a una entrada de 240 V le corresponde una salida de 120 V. [[K6 s. 321–323]] Ahora elija para el secundario el doble de espiras que para el primario. [[K6 s. 323]] Con la misma entrada, la salida pasa a ser de 480 V y, en una conversión sin pérdidas, la corriente de salida baja a la mitad de la de entrada. [[K6 s. 323]]</p></div>
<p>En la analogía de los engranajes, piense en el movimiento que dos ruedas se transmiten entre sí. [[K6 s. 323–324]] Un transformador que reduce la tensión equivale, en la analogía, a una salida que gira más rápido con menos par. [[K6 s. 323–324]] En el lado eléctrico, esto corresponde a una tensión menor y una corriente mayor. [[K6 s. 323]] Por eso, aumentar la tensión de salida no aumenta por sí solo la potencia utilizable. [[K6 s. 323]]</p>
<details><summary>¿Por qué un transformador no puede funcionar de forma continua con una pila (CC)?</summary>
<p>Para que se induzca corriente en la bobina secundaria, las líneas de campo magnético deben cortar sus espiras cambiando de forma continua. [[K6 s. 322]] Con corriente continua constante, el campo magnético cambia solo un instante, al abrir o cerrar el interruptor; lo que aporta el cambio continuo es la CA, y esta es una de las razones fundamentales de que se elija la CA para el transporte de energía. [[K6 s. 322]]</p></details>
</section>

<section class="wrap blk ders-sec" id="fk19-iletim">
<h2>Transporte de energía a alta tensión</h2>
<p class="intro">La energía eléctrica se transporta a distancias largas con una tensión muy alta para reducir al mínimo las pérdidas. [[K6 s. 324]]</p>
${sekil('iletim', 'Transformación de la tensión de la central al hospital', 'Cambie el consumidor y compare la tensión de la línea de transmisión con la salida del transformador reductor. [[K6 s. 324–325]]')}
<p>En las centrales se genera electricidad a unos cientos de voltios y con una intensidad elevada. Los transformadores elevadores aumentan la tensión hasta unos <b>400 000 V</b> antes de transportar la electricidad por líneas aéreas y cables subterráneos. [[K6 s. 324]] Como para transmitir la misma potencia basta una corriente menor a alta tensión, se emplean cables más finos y baratos y, además, la potencia disipada en forma de calor en un cable de resistencia constante (<i>P</i> = <i>I</i>² · <i>R</i>) disminuye de forma notable. [[K6 s. 324]]</p>
<p>En las subestaciones, los transformadores reductores bajan la tensión a <b>240 V</b> para viviendas y oficinas; algunas instalaciones industriales y hospitales usan también un suministro de <b>415 V</b> para equipos más potentes. [[K6 s. 324]]</p>
${sekil('kayip','¿Cómo cambia la pérdida de energía en forma de calor al reducir la corriente de la línea?', 'Ambos ejes muestran la proporción respecto al valor inicial. [[K6 s. 324]] Si reduce la corriente a la mitad, la pérdida de energía en forma de calor en el cable se reduce a la cuarta parte de su valor inicial. [[K6 s. 324]]')}
<details><summary>¿Cómo reducen las líneas de 400 kV la pérdida por resistencia?</summary>
<p>Primero mantenga constante la potencia que debe transportarse desde la central. [[K6 s. 324]] Elevar la tensión a la entrada permite transportar la misma potencia por la línea con una corriente menor. [[K6 s. 324]] A continuación fíjese solo en el cable. [[K6 s. 324]] Aquí <i>R</i> es la resistencia constante del cable (Ω) e <i>I</i>, la corriente que pasa por la línea (A). [[K6 s. 324]] La potencia perdida en forma de calor (W) es distinta de la potencia que se quiere entregar al receptor y se calcula con <i>I</i>²<i>R</i>. [[K6 s. 324]]</p>
<p>La línea de transmisión puede pasar por el aire entre torres o ir enterrada. [[K6 s. 324]] En ambos casos, el transformador del extremo de la central y el de la subestación cercana al receptor cumplen funciones distintas. [[K6 s. 324–325]] El primero proporciona la tensión que reduce la pérdida en la línea; el segundo baja la tensión al nivel que usará el aparato de la vivienda, la oficina o el hospital. [[K6 s. 324–325]]</p></details>
</section>

<section class="wrap blk ders-sec" id="fk19-sebeke">
<h2>Electricidad de red y seguridad del enchufe de tres hilos</h2>
<p class="intro">Como la frecuencia de red de las tomas de hospitales y viviendas está en el intervalo al que el tejido humano es más sensible, la disposición de cables y fusibles es vital. [[K6 s. 325–327]]</p>
${sekil('fis', 'Conexiones internas de un enchufe BS 1363 de tres espigas', 'Pulse los puntos numerados para examinar la función de los hilos y del fusible. [[K6 s. 325–327]]')}
<p>La red del Reino Unido es de 240 V / 50 Hz y la de Norteamérica, de 120 V / 60 Hz; el tejido humano es más sensible al intervalo de <b>40–150 Hz</b> y <b>50 Hz es óptimo para producir fibrilación ventricular</b>. [[K6 s. 325]] Las tomas del Reino Unido tienen obturadores de protección en las ranuras de fase y neutro y, con frecuencia, un interruptor de encendido/apagado independiente, y los enchufes BS 1363 llevan un fusible interno (aunque lo voluminoso del enchufe en los equipos portátiles es motivo de discusión). [[K6 s. 325]]</p>
<div class="tbl-wrap"><table class="tbl fk19-tablo"><caption>Tabla 19.1 · Función de los tres hilos de los enchufes domésticos del Reino Unido [[K6 s. 326–327]]</caption><thead><tr><th>Hilo</th><th>Color del aislante</th><th>Función</th><th>Descripción</th></tr></thead><tbody>
<tr><td>Fase / hilo activo</td><td>Marrón</td><td>Activo</td><td>Fuerza impulsora de la corriente; la descarga es mortal si se toca [[K6 s. 326–327]]</td></tr>
<tr><td>Neutro</td><td>Azul</td><td>Pasivo</td><td>Completa el circuito; camino de retorno de la corriente a la subestación (0 V sin carga) [[K6 s. 326–327]]</td></tr>
<tr><td>Tierra</td><td>Verde / amarillo</td><td>Seguridad</td><td>Camino por el que las corrientes de fuga o de avería fluyen con seguridad a la tierra local (a menudo una pica metálica enterrada) [[K6 s. 326–327]]</td></tr>
</tbody></table></div>
<p>Siga el cable de un enchufe desde la tabla hasta la figura. [[K6 s. 326–327]] Cada uno de los tres conductores aislados se conecta a su propia espiga, y cada espiga, al terminal correspondiente de la toma. [[K6 s. 326]] El origen de la fase es la salida activa del generador o de la subestación. [[K6 s. 326]] Como transporta la tensión que impulsa la corriente, es la conexión más peligrosa en cuanto a descarga eléctrica si se toca. [[K6 s. 326]]</p>
<p>Las protecciones del enchufe y de la toma están en lugares distintos. [[K6 s. 325]] Los obturadores están sobre los contactos de fase y neutro de la toma, mientras que el fusible que se ve al abrir el enchufe está en el cuerpo del enchufe. [[K6 s. 325]] El libro señala que estas características pueden justificar que se considere el enchufe de tipo británico uno de los diseños más seguros. [[K6 s. 325]] Un inconveniente claro del mismo diseño es que el enchufe ocupa mucho espacio, sobre todo al transportarlo con equipos portátiles. [[K6 s. 325]]</p>
<p>Siga ahora el recorrido del cable desde el aparato hacia atrás. [[K6 s. 326–327]] Si sigue la corriente normal de funcionamiento, el hilo azul le lleva desde el aparato hasta la subestación. [[K6 s. 326–327]] Si sigue el camino seguro de una corriente no deseada, el hilo amarillo-verde le lleva al terminal de la tierra local. [[K6 s. 326–327]] Esta distinción explica por qué el neutro, aunque está a cero voltios sin carga, forma parte del circuito de trabajo junto con la fase. [[K6 s. 326–327]]</p>
<p>Como el otro extremo del generador de la central también está conectado a tierra, que aporta un depósito de electrones, el hilo neutro es como la «conexión a tierra de la subestación». [[K6 s. 326]] Aunque los aparatos deben venir con un enchufe ya cableado, conocer la disposición de los cables ayuda a prevenir lesiones graves o la muerte por descarga eléctrica. [[K6 s. 326]]</p>
<aside class="note plain"><b>Nota del Atlas.</b> En la p. 326 el libro escribe que la tensión del hilo de fase «oscila entre +240 V RMS y −240 V RMS» en cada ciclo de la red. [[K6 s. 326]] Lo correcto es que el valor eficaz es de 240 V RMS y que la tensión instantánea oscila entre los valores pico de +339,4 V y −339,4 V. [[K6 s. 321]]</aside>
<details><summary>¿Cómo resumiría la diferencia entre el neutro y la tierra en un enchufe de tres hilos?</summary>
<p>El hilo neutro devuelve la corriente normal de funcionamiento desde el aparato a la subestación y está a 0 V sin carga; a diferencia del hilo de fase, no es el conductor activo. [[K6 s. 326–327]] El hilo de tierra, en cambio, normalmente no transporta corriente; es la vía de seguridad que, cuando se produce una avería, permite que la corriente no deseada fluya con seguridad a la tierra local. [[K6 s. 326–327]]</p></details>
</section>

<section class="wrap blk ders-sec" id="fk19-p1"><h2>Part I · ¿Verdadero o falso?</h2><p>Evalúe cada afirmación de forma independiente.</p>
<div data-viz="mtf" data-q="fk19-1"></div><div data-viz="mtf" data-q="fk19-2"></div><div data-viz="mtf" data-q="fk19-3"></div></section>

<section class="wrap blk ders-sec" id="fk19-p2"><h2>Part II · SOE 2</h2>
<div class="card soe-soru"><h3>Medición clínica y equipos</h3><p>¿Qué ventaja tiene la corriente alterna en el transporte de energía a un hospital del Reino Unido? Explique el principio de funcionamiento de un transformador reductor de un aparato y la relación entre un valor de 240 V RMS y la tensión pico. [[K6 s. 320–325]]</p></div>
<ol class="iskelet">
<li><b>Ventaja del transporte y del transformador.</b> Las centrales producen CA de forma natural y la tensión alterna se modifica fácilmente con un transformador. [[K6 s. 320]] Al elevar la tensión a 400 kV, la corriente disminuye y se reduce la potencia disipada en forma de calor en el cable (<i>I</i>²<i>R</i>). [[K6 s. 324]]</li>
<li><b>Mecanismo del transformador.</b> La corriente alterna variable de la bobina primaria crea un flujo magnético en el núcleo de hierro e induce en el secundario una tensión según la relación de espiras. [[K6 s. 322–323]]</li>
<li><b>Conservación de la energía.</b> En un transformador reductor (<i>N</i><sub>s</sub> &lt; <i>N</i><sub>p</sub>), cuando la tensión baja, la corriente de salida sube. [[K6 s. 323]]</li>
<li><b>RMS y tensión pico.</b> La media de una onda sinusoidal es cero; la tensión eficaz es de 240 V RMS y la tensión pico es 240 × √2 ≈ 339,4 V. [[K6 s. 321]]</li>
<li><b>Seguridad clínica.</b> El tejido humano es más sensible al intervalo de 40–150 Hz, y 50 Hz es la frecuencia de mayor riesgo de fibrilación ventricular. [[K6 s. 325]]</li>
</ol>
<p class="note"><b>Dibuje.</b> Dibuje un transformador reductor formado por un primario y un secundario con menos espiras, arrollados a ambos lados de un núcleo de hierro, y la curva sinusoidal de 240 V RMS / 339,4 V pico. [[K6 s. 321–323]]</p>
<p><b>Posibles preguntas adicionales.</b> Dé un ejemplo médico o físico de cada tipo de sustancia (ferromagnética, paramagnética y diamagnética). [[K6 s. 317–318]] ¿Cuáles son los colores y las funciones de los tres hilos de un enchufe BS 1363? [[K6 s. 326–327]] ¿Por qué se calienta un rectificador? [[K6 s. 320]]</p></section>

<section class="wrap blk ders-sec" id="fk19-ozet"><h2>Resumen</h2><ul class="ozet">
<li>Los campos magnéticos surgen de cargas en movimiento y siempre son bipolares (no se pueden separar N y S). [[K6 s. 315]]</li>
<li>Según su respuesta magnética, las sustancias se dividen en ferromagnéticas (Fe, Ni, Co), paramagnéticas (O₂, etc.) y diamagnéticas (Cu, agua, superconductores). [[K6 s. 317–318]]</li>
<li>El motor convierte electricidad en movimiento y la dinamo, movimiento en corriente alterna; son estructuras simétricas. [[K6 s. 318–319]]</li>
<li>En la CA sinusoidal, la tensión eficaz es RMS ≈ 0,707 × tensión pico; en el cálculo de la potencia se usa la impedancia <i>Z</i>. [[K6 s. 321–322]]</li>
<li>Los transformadores solo funcionan con CA; cambian la tensión según la relación de espiras y, con el transporte a 400 kV, reducen la pérdida <i>I</i>²<i>R</i>. [[K6 s. 322–324]]</li>
<li>La red de 50 Hz está en el intervalo al que el tejido humano es más sensible; el enchufe británico tiene hilo marrón de fase, azul de neutro, amarillo-verde de tierra y un fusible interno. [[K6 s. 325–327]]</li>
</ul>
<div data-viz="tamam" data-modul="fizik" data-bolum="19"></div>
<nav class="ders-gec"><a href="#/dersler/fizik/18">← Fundamentos de la electricidad y puente de Wheatstone</a><a href="#/dersler/fizik/20">Siguiente: Descarga eléctrica, puesta a tierra, microchoque y electrocirugía →</a></nav></section>`,
  };
})();
