VERI.sorular = VERI.sorular || {};
VERI.sorular['fk15b-1'] = {
  no: 1, kok: 'Ley de Beer y espectros de la hemoglobina', kagit: 'Paper A · Física', kaynak: '[[K6 s. 268–270]]',
  onermeler: [
    { t: 'Con una concentración de colorante constante, la intensidad de la luz transmitida disminuye linealmente a lo largo del camino óptico.', d: false, n: 'La intensidad de la luz transmitida disminuye exponencialmente con la distancia. [[K6 s. 268]]' },
    { t: 'Con la longitud de onda y el camino óptico constantes, la absorbancia es directamente proporcional a la concentración.', d: true, n: 'Según la ley de Beer, en estas condiciones, si la concentración se duplica, la absorbancia también se duplica. [[K6 s. 268–269]]' },
    { t: 'A 805 nm, los coeficientes de extinción molar de la oxihemoglobina y de la desoxihemoglobina son iguales.', d: true, n: '805 nm es la longitud de onda isosbéstica de estas dos especies. [[K6 s. 269]]' },
    { t: 'Alrededor de 670 nm, la oxihemoglobina absorbe la luz roja con más intensidad que la desoxihemoglobina.', d: false, n: 'En esta región, el coeficiente de extinción molar de la desoxihemoglobina es mayor. [[K6 s. 269]]' },
    { t: 'El coeficiente de extinción molar de una sustancia es independiente de la longitud de onda.', d: false, n: 'La variación del coeficiente con la longitud de onda constituye el espectro de absorción de la sustancia. [[K6 s. 268–269]]' },
  ],
};
VERI.sorular['fk15b-2'] = {
  no: 2, kok: 'Origen e interpretación de la señal en la pulsioximetría', kagit: 'Paper A · Física', kaynak: '[[K6 s. 270–271]]',
  onermeler: [
    { t: 'La sonda de dedo utiliza típicamente luz roja e infrarroja.', d: true, n: 'Las bandas típicas son 650–670 nm y 940–960 nm. [[K6 s. 270]]' },
    { t: 'En la sístole, el camino óptico a través de las arterias llenas de sangre se acorta.', d: false, n: 'En la sístole aumenta la cantidad de sangre en arterias y arteriolas, por lo que el camino óptico se alarga. [[K6 s. 271]]' },
    { t: 'La onda pletismográfica muestra el componente de la intensidad de la luz transmitida que varía con el tiempo.', d: true, n: 'La señal de luz transmitida, que cambia a lo largo del ciclo cardiaco, forma el fotopletismograma. [[K6 s. 271]]' },
    { t: 'Tras la inhalación de humo, una concentración elevada de carboxihemoglobina puede dar lugar a una SpO₂ aparentemente normal.', d: true, n: 'El pulsioxímetro puede mostrar una lectura alta cuando la saturación real es críticamente baja. [[K6 s. 271]]' },
    { t: 'En la hipotermia, la disminución de la perfusión periférica puede afectar a la fiabilidad de la medición.', d: true, n: 'La perfusión periférica insuficiente que acompaña a la hipotermia figura entre las fuentes de error. [[K6 s. 271]]' },
  ],
};
VERI.sorular['fk15b-3'] = {
  no: 3, kok: 'NIRS cerebral y cooximetría', kagit: 'Paper A · Física', kaynak: '[[K6 s. 271–273]]',
  onermeler: [
    { t: 'Los detectores de la NIRS cerebral se sitúan en el lado opuesto de la cabeza respecto a la fuente de luz.', d: false, n: 'Ambos detectores, situados a pocos centímetros de la fuente en la frente, captan la luz retrodispersada. [[K6 s. 272]]' },
    { t: 'La sangre venosa también contribuye a la saturación cerebral regional.', d: true, n: 'La medición incluye las contribuciones de la sangre arterial y venosa situada bajo la sonda. [[K6 s. 272]]' },
    { t: 'En la cooximetría, la muestra se hemoliza en la cubeta mediante ultrasonidos.', d: true, n: 'Cuando el contenido de los eritrocitos se mezcla con el plasma, se obtiene una solución ópticamente transparente. [[K6 s. 273]]' },
    { t: 'El cooxímetro monitoriza de forma continua la saturación de oxígeno.', d: false, n: 'Como requiere una muestra de sangre, la medición representa el momento en que se extrajo la muestra. [[K6 s. 273]]' },
    { t: 'Algunos cooxímetros también pueden medir la concentración de bilirrubina.', d: true, n: 'La medición de bilirrubina está disponible en algunos equipos. [[K6 s. 273]]' },
  ],
};

SAYFALAR['dersler/fizik/15b'] = {
  grup: 'dersler', eyebrow: 'Física · Capítulo 15 · Lección 15b',
  baslik: 'Ley de Beer, espectros de la hemoglobina, pulsioximetría, NIRS y cooximetría',
  lede: 'La sonda de dedo utiliza el pulso arterial; la sonda de frente, la luz retrodispersada por el tejido; y el cooxímetro, la luz que atraviesa la muestra de sangre. [[K6 s. 270–273]]',
  html: `
<nav class="wrap ders-nav" aria-label="En esta lección">${[['beer','Ley de Beer'],['spektrum','Espectros de la Hb'],['prob','Sonda de dedo'],['nabiz','Onda pletismográfica y errores'],['nirs','NIRS'],['co','Cooximetría'],['p1','Part I'],['p2','Part II'],['ozet','Resumen']].map(([id,ad],i) => `<button type="button" data-scroll="fk15b-${id}"><span>${String(i+1).padStart(2,'0')}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="fk15b-beer">
<h2>Ley de Beer: ¿qué fracción de la luz atraviesa la muestra?</h2>
<p class="intro">Según la ley de Beer (Beer–Lambert), cuando una luz monocromática atraviesa una solución de colorante, su intensidad disminuye exponencialmente a medida que aumenta la distancia recorrida. [[K6 s. 268]]</p>
<div class="viz"><div class="viz-head"><h3>Modifique el espesor óptico</h3></div><div data-viz="fk15b_beer"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">El eje horizontal es el producto de la concentración, la longitud del camino y el coeficiente de extinción molar. [[K6 s. 268]] El punto muestra la fracción de luz transmitida calculada con la ecuación para ese producto. [[K6 s. 268]]</p></div>
<div class="fk15b-kartlar"><div class="card"><h3>Luz transmitida</h3><p class="fk15b-formul"><i>I</i><sub>1</sub> = <i>I</i><sub>0</sub> e<sup>−εcd</sup> [[K6 s. 268]]</p><p><i>I</i><sub>0</sub> es la intensidad de la luz que entra en la solución e <i>I</i><sub>1</sub> la de la luz que sale. [[K6 s. 268]] Si ambas intensidades se expresan en la misma unidad, su cociente da la fracción de luz transmitida. [[K6 s. 268]] La parte absorbida se convierte en calor. [[K6 s. 268]]</p></div>
<div class="card"><h3>Absorbancia</h3><p class="fk15b-formul"><i>A</i> = ε<i>c</i><i>d</i> [[K6 s. 269]]</p><p>La absorbancia es una magnitud adimensional que indica en qué medida la solución absorbe la luz. [[K6 s. 269]] Con la longitud de onda y la longitud del camino constantes, si la concentración se duplica, la absorbancia también se duplica. [[K6 s. 268–269]]</p></div></div>
<ul class="ozet"><li><b>ε, coeficiente de extinción molar</b> (L·mol<sup>−1</sup>·cm<sup>−1</sup>), indica con qué intensidad absorbe la luz la sustancia a la longitud de onda elegida. [[K6 s. 268]] El colorante verde absorbe la luz roja mucho más que la verde. [[K6 s. 268]] Como ε varía con la longitud de onda, la absorbancia también varía. [[K6 s. 269]]</li>
<li><b><i>c</i>, concentración de colorante</b> (mol·L<sup>−1</sup>): cuando aumenta, pasa menos luz a través de una solución del mismo grosor. [[K6 s. 268]]</li>
<li><b><i>d</i>, longitud del camino óptico</b>: la unidad convencional es el centímetro. [[K6 s. 268]] Si en la misma solución se alarga el camino que sigue la luz, llega menos luz al detector. [[K6 s. 268]]</li></ul>
<div class="card"><h3>Tarjeta de cálculo · Si el camino se duplica</h3><p>Cuando en el control deslizante se elige ε<i>c</i><i>d</i> = 1, la fracción de luz incidente que atraviesa la solución es e<sup>−1</sup> ≈ 0,368. [[K6 s. 268]] Si en la misma solución se duplica el camino, el espesor óptico pasa a ser 2 y la fracción transmitida baja a e<sup>−2</sup> ≈ 0,135. [[K6 s. 268]] Como el segundo tramo del camino deja pasar de nuevo la misma fracción de la luz que le llega, se multiplican las dos fracciones. [[K6 s. 268]]</p></div>
<p>El color oscuro del vino tinto procede de que los taninos y otros compuestos coloreados absorben con fuerza la luz visible. [[K6 s. 268]] La luz roja llega al ojo porque se absorbe menos que los demás colores. [[K6 s. 268]] En la luz visible, la absorbancia de la melanina y de la hemoglobina también es mayor que la del agua y la grasa. [[K6 s. 269]]</p>
<div class="note plain"><b>Nota del Atlas.</b> El libro expresa la transmitancia con la base e. [[K6 s. 268–269]] Para la absorbancia decimal se utiliza <i>A</i><sub>10</sub> = log<sub>10</sub>(<i>I</i><sub>0</sub>/<i>I</i><sub>1</sub>), y el coeficiente con base e es ln(10) veces el coeficiente decimal. [[K6 s. 268–269]]</div>
</section>

<section class="wrap blk ders-sec" id="fk15b-spektrum">
<h2>¿A qué longitud de onda podemos distinguir la hemoglobina?</h2>
<p class="intro">Los espectros de absorción de la oxihemoglobina y de la desoxihemoglobina se cruzan a 805 nm al pasar del rojo al infrarrojo cercano. [[K6 s. 269–270]]</p>
<div class="viz"><div class="viz-head"><h3>Compare los dos lados del punto isosbéstico</h3></div><div data-viz="fk15b_spektrum"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">La curva discontinua representa la desoxihemoglobina, la continua la oxihemoglobina, y las bandas sombreadas los intervalos típicos de medición del pulsioxímetro. [[K6 s. 269–270]] El eje vertical es logarítmico. Las curvas muestran el trazado aproximado y el cruce a 805 nm. [[K6 s. 269–270]]</p></div>
<p>En un espectro de absorción, el eje horizontal es la longitud de onda y el vertical la absorbancia o el coeficiente de extinción molar. [[K6 s. 269]] La espectroscopia sirve para determinar a partir de este patrón la identidad y la concentración del compuesto. [[K6 s. 269]] Ampliar la medición a la región ultravioleta o infrarroja puede aportar información adicional sobre el compuesto. [[K6 s. 269]]</p>
<ul class="ozet"><li><b>Aproximadamente 670 nm.</b> En la región roja, el coeficiente de extinción molar de la desoxihemoglobina es mucho mayor que el de la oxihemoglobina. [[K6 s. 269]]</li>
<li><b>805 nm.</b> Con igual concentración y camino óptico, la absorbancia de las dos especies es igual. [[K6 s. 269]] A esta longitud de onda se la denomina longitud de onda isosbéstica. [[K6 s. 269]]</li>
<li><b>De 805 nm hacia 1000 nm.</b> Pasado el cruce, la desoxihemoglobina deja pasar más luz. [[K6 s. 269]]</li></ul>
<p>Lea primero el esquema a 805 nm: la medición en este único punto no permite distinguir las dos formas de hemoglobina a la misma concentración. [[K6 s. 269]] Después desplace el control deslizante a las dos bandas sombreadas de forma sucesiva: en una banda absorbe más luz la desoxihemoglobina y en la otra, la oxihemoglobina. [[K6 s. 269–270]]</p>
<p>La saturación de oxígeno de la sangre arterial es mayor y predomina la oxihemoglobina. [[K6 s. 269–270]] Como los espectros de las dos formas de hemoglobina son distintos, la sangre arterial y la venosa tienen un color diferente. [[K6 s. 269–270]]</p>
</section>

<section class="wrap blk ders-sec" id="fk15b-prob">
<h2>De la sonda de dedo a la saturación arterial</h2>
<p class="intro">El pulsioxímetro estima de forma continua y no invasiva la saturación arterial de oxígeno utilizando la luz que atraviesa el dedo o el lóbulo de la oreja. [[K6 s. 270]]</p>
<div class="viz"><div class="viz-head"><h3>Trayecto de la luz en el dedo</h3></div><div data-viz="fk15b_prob"></div><p class="viz-cap" aria-live="polite"></p></div>
<div class="viz"><div class="viz-head"><h3>Dos LED y un detector común en una sonda 3D</h3></div><div data-viz="fk15b_prob3b"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Gire la escena arrastrándola. Observe cómo se atenúa la luz desde la parte superior de la pinza hasta el receptor de la parte inferior. El color morado representa el canal infrarrojo. [[K6 s. 268–271]]</p></div>
<p>La fuente de luz de la sonda ilumina el dedo y el detector de la cara opuesta capta la luz que atraviesa el tejido. [[K6 s. 270–271]] El monitor muestra la saturación estimada de oxígeno (SpO<sub>2</sub>) y datos adicionales como la frecuencia cardiaca. [[K6 s. 270]]</p>
<p>Las dos bandas que utiliza el equipo se sitúan típicamente en <b>650–670 nm</b> en el rojo visible y en <b>940–960 nm</b> en el infrarrojo. [[K6 s. 270]] En ambas bandas, los coeficientes de extinción de la oxihemoglobina y de la desoxihemoglobina son claramente distintos. [[K6 s. 270]] El equipo estima la saturación arterial a partir del cociente entre las absorciones a las dos longitudes de onda. [[K6 s. 270]]</p>
<div class="note plain"><b>Nota del Atlas.</b> El libro resume el cálculo como el cociente entre las absorciones a dos longitudes de onda. [[K6 s. 270]] El equipo convencional, en cada canal, primero divide el componente pulsátil por el componente constante de ese canal y después compara los dos cocientes. [[K6 s. 270–271]]</div>
<p>El libro sitúa la invención del pulsioxímetro en 1971 y señala que se ha convertido en equipamiento estándar en las salas de preparación anestésica, los quirófanos, las unidades de cuidados intensivos y las ambulancias. [[K6 s. 270]]</p></section>

<section class="wrap blk ders-sec" id="fk15b-nabiz">
<h2>¿Qué sangre genera la onda pletismográfica?</h2>
<p class="intro">La pulsación arterial permite separar la señal óptica variable de la sangre arterial de la contribución de los demás absorbentes del tejido. [[K6 s. 271]]</p>
<div class="viz"><div class="viz-head"><h3>Compare la sístole con la diástole</h3></div><div data-viz="fk15b_nabiz"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">La flecha de doble punta muestra el camino óptico dentro de la sangre y el punto de la curva, la luz que llega al detector en ese mismo instante. [[K6 s. 271]] El calibre del vaso y la forma de la onda son esquemáticos. [[K6 s. 271]]</p></div>
<p>En la sístole hay más sangre en arterias y arteriolas que en la diástole. [[K6 s. 271]] El aumento de la distancia que recorre la luz en la sangre aumenta la absorbancia del tejido. [[K6 s. 271]] Este cambio se repite en cada ciclo cardiaco y el componente de la intensidad de la luz transmitida que varía con el tiempo forma el fotopletismograma (la onda <i>pletismográfica</i>). [[K6 s. 271]]</p>
<p>En la figura, considere fijas las posiciones de la fuente y del detector. La distancia que cambia no es la que separa los dos extremos de la sonda, sino el camino que recorre la luz dentro de la sangre arterial. [[K6 s. 270–271]] Por ello, mientras la absorbancia del tejido aumenta en la sístole, la intensidad de la luz que llega al detector cambia en sentido contrario. [[K6 s. 271]]</p>
<h3>¿Qué falsea la medición?</h3>
<ul class="ozet"><li><b>Hemoglobina disfuncional.</b> Tras la inhalación de humo, la carboxihemoglobina suele estar elevada. [[K6 s. 271]] Si es suficientemente alta, el pulsioxímetro puede mostrar un valor normal aunque la saturación real sea críticamente baja. [[K6 s. 271]]</li>
<li><b>Movimiento.</b> El movimiento excesivo de la extremidad puede alterar la medición. [[K6 s. 271]]</li>
<li><b>Perfusión periférica deficiente.</b> En la hipovolemia, la hipotermia o el gasto cardiaco bajo, el valor leído puede perder fiabilidad. [[K6 s. 271]]</li></ul>
<p>Algunos equipos nuevos, con más longitudes de onda, distinguen la absorción de la carboxihemoglobina de la de las demás formas de hemoglobina. [[K6 s. 271]] Se emplean algoritmos avanzados para corregir el efecto del movimiento y de la baja perfusión sobre la medición. [[K6 s. 271]]</p></section>

<section class="wrap blk ders-sec" id="fk15b-nirs">
<h2>NIRS: luz retrodispersada desde la corteza</h2>
<p class="intro">La espectroscopia transcraneal de infrarrojo cercano (NIRS) mide la luz que se emite desde la frente y que el tejido cerebral retrodispersa hacia la misma superficie. [[K6 s. 272]]</p>
<div class="viz"><div class="viz-head"><h3>Una fuente y dos detectores</h3></div><div data-viz="fk15b_nirs"></div><p class="viz-cap" aria-live="polite"></p></div>
<div class="fk15b-kartlar"><div class="card"><h3>¿Por qué no se mide desde el lado opuesto?</h3><p>La cabeza es demasiado grande para iluminarla por un lado y medir por el otro, como se hace en la sonda de dedo. [[K6 s. 271]] Por la absorción y la dispersión, la luz visible apenas atraviesa el tejido más allá de aproximadamente 1 cm; el hueso, en particular, transmite mal la luz. [[K6 s. 271]]</p></div>
<div class="card"><h3>¿Por qué estas longitudes de onda?</h3><p>El agua, el componente más abundante del tejido, absorbe con fuerza la luz de más de 1000 nm. [[K6 s. 271]] En la ventana de 650–1000 nm, entre el rojo visible y el infrarrojo cercano, los fotones pueden penetrar lo bastante como para alcanzar la corteza cerebral. [[K6 s. 271–272]]</p></div></div>
<p>Dos detectores situados sobre la piel, a unos pocos centímetros de la fuente de la frente, recogen la luz retrodispersada. [[K6 s. 272]] A partir de la intensidad relativa detectada a cada longitud de onda, el equipo calcula la saturación de oxígeno de la sangre situada bajo la sonda. [[K6 s. 272]] Como la sangre arterial y la venosa aportan señal conjuntamente, el resultado se sitúa entre las saturaciones arterial y venosa de esa región. [[K6 s. 272]]</p>
<ul class="ozet"><li><b>Campo de medición.</b> La NIRS puede medir la saturación de oxígeno de la sangre en el tejido cerebral o muscular; su uso más frecuente es la monitorización de la saturación cerebral. [[K6 s. 272]] También puede utilizarse para estimar los cambios en el volumen sanguíneo, el flujo sanguíneo cerebral y el consumo de oxígeno. [[K6 s. 272]]</li>
<li><b>Uso clínico.</b> Se ha consolidado en la monitorización de pacientes neuroquirúrgicos y pacientes con traumatismo craneoencefálico, y es un indicador útil de hipoxia cerebral en neonatos prematuros. [[K6 s. 272]]</li>
<li><b>Entorno de monitorización.</b> La NIRS, utilizada desde hace años en cuidados intensivos de adultos y lactantes, se describe en el libro como una técnica que está pasando a formar parte de los métodos estándar de monitorización. [[K6 s. 272]] También se ha mostrado útil para la monitorización en intervenciones de cirugía mayor. [[K6 s. 272]]</li></ul></section>

<section class="wrap blk ders-sec" id="fk15b-co">
<h2>Cooximetría: formas de hemoglobina en una muestra de sangre</h2>
<p class="intro">El cooxímetro (hemoxímetro) mide la muestra de sangre a numerosas longitudes de onda y distingue las formas de hemoglobina que tienen espectros de absorción diferentes. [[K6 s. 273]]</p>
<div class="viz"><div class="viz-head"><h3>De la cubeta a la matriz de fotodetectores</h3></div><div data-viz="fk15b_co"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Los trayectos de colores representan distintas longitudes de onda. El número de receptores del dibujo es esquemático. [[K6 s. 273]]</p></div>
<p>El cooxímetro puede ser un equipo independiente o estar integrado en el analizador de gases sanguíneos. [[K6 s. 273]] Por su elevada exactitud y su capacidad para distinguir las formas de hemoglobina, se considera el método de referencia en la medición de la saturación de oxígeno. [[K6 s. 273]] Se utiliza en la carboxihemoglobinemia y en otras situaciones en las que el pulsioxímetro puede dar una lectura errónea. [[K6 s. 273]]</p>
<ol class="iskelet"><li><b>Preparación de la muestra.</b> Los 100 µL de sangre heparinizada introducidos por el puerto de entrada se transfieren a la cubeta. [[K6 s. 273]] Los ultrasonidos rompen las membranas de los eritrocitos, el contenido celular se mezcla con el plasma y se forma una solución ópticamente transparente. [[K6 s. 273]]</li>
<li><b>Separación de la luz.</b> Una lámpara halógena ilumina la cubeta y una fibra óptica conduce la luz transmitida al espectrómetro. [[K6 s. 273]] La red de difracción separa la luz en longitudes de onda visibles e infrarrojas cercanas. [[K6 s. 273]]</li>
<li><b>Cálculo del resultado.</b> La matriz de fotodetectores mide la intensidad de cada longitud de onda y el ordenador calcula a partir de estos valores las concentraciones de las formas de hemoglobina. [[K6 s. 273]]</li></ol>
<p>En el espectrómetro distinga dos funciones: la red de difracción separa la luz en longitudes de onda, y la medición de las intensidades la realiza la matriz de fotodetectores situada después de la red. [[K6 s. 273]] Así, al ordenador no le llega una única intensidad luminosa total, sino una serie de valores medidos a diferentes longitudes de onda. [[K6 s. 273]]</p>
<p>El informe incluye, además de la concentración de hemoglobina total y de la saturación de oxígeno, las concentraciones separadas de desoxihemoglobina, oxihemoglobina, carboxihemoglobina, metahemoglobina y otras hemoglobinas disfuncionales. [[K6 s. 273]] Algunos equipos también pueden medir la concentración de bilirrubina. [[K6 s. 273]] Como requiere una muestra de sangre, el resultado representa una única muestra y no permite una monitorización continua. [[K6 s. 273]]</p>
<h3>¿Qué sangre representa cada resultado?</h3><div class="fk15b-kartlar">
<div class="card"><h4>En el dedo · sangre arterial</h4><p>La señal que cambia en cada ciclo cardiaco permite monitorizar de forma continua la saturación arterial. [[K6 s. 270–271]] Que la cifra parezca normal en un paciente que ha inhalado humo no es tranquilizador, por el efecto de la carboxihemoglobina sobre la medición. [[K6 s. 271]]</p></div>
<div class="card"><h4>En la frente · sangre regional</h4><p>El valor medido corresponde al tejido cerebral situado bajo la sonda. [[K6 s. 272]] Como la sangre venosa también contribuye a la luz retrodispersada, es erróneo leer este valor únicamente como saturación arterial. [[K6 s. 272]]</p></div>
<div class="card"><h4>En la cubeta · muestra extraída</h4><p>El resultado obtenido a numerosas longitudes de onda muestra también cuánta carboxihemoglobina contiene la muestra. [[K6 s. 273]] Por eso se prefiere en la carboxihemoglobinemia y en las situaciones en que el pulsioxímetro puede equivocarse. [[K6 s. 273]]</p></div></div></section>

<section class="wrap blk ders-sec" id="fk15b-p1"><h2>Part I · Verdadero–falso múltiple</h2><p>Valore cada afirmación de forma independiente.</p>
<div class="viz"><div data-viz="mtf" data-q="fk15b-1"></div></div>
<div class="viz"><div data-viz="mtf" data-q="fk15b-2"></div></div>
<div class="viz"><div data-viz="mtf" data-q="fk15b-3"></div></div></section>
<section class="wrap blk ders-sec" id="fk15b-p2"><h2>Part II · SOE 2 · Medición clínica y equipamiento</h2>
<div class="card soe-soru"><span class="tag basic">Pregunta inicial</span><p>En un paciente que ha inhalado humo, la sonda de dedo muestra una SpO₂ normal. ¿Cómo obtiene la sonda este valor? ¿Cómo interpreta el resultado y con qué equipo comprobaría la medición?</p></div>
<h3>Esquema de respuesta</h3><ol class="iskelet"><li>En las bandas roja e infrarroja, los coeficientes de extinción molar de las dos formas de hemoglobina son distintos. [[K6 s. 269–270]]</li>
<li>La sonda estima la SpO₂ a partir de la absorción a dos longitudes de onda, utilizando la pulsación arterial. [[K6 s. 270–271]]</li>
<li>La elevación de la carboxihemoglobina puede dar una lectura normal incluso cuando la saturación real es críticamente baja. [[K6 s. 271]]</li>
<li>El cooxímetro hemoliza 100 µL de sangre heparinizada, la analiza a numerosas longitudes de onda y proporciona la saturación y las concentraciones de las formas de hemoglobina, incluida la carboxihemoglobina. [[K6 s. 273]]</li></ol>
<div class="cols"><div class="note"><b>Dibuje.</b> Dibuje en el dedo la fuente y el detector situado frente a ella, e indique las bandas roja e infrarroja. [[K6 s. 270–271]] Junto a ello dibuje el espectro cualitativo de las dos hemoglobinas y marque el cruce a 805 nm. [[K6 s. 269–270]]</div>
<div class="note plain"><b>Posibles preguntas adicionales.</b> ¿Por qué puede la hipotermia falsear la lectura de la sonda de dedo? [[K6 s. 271]] En la sonda de frente, ¿dónde se encuentran los detectores y qué compartimentos sanguíneos contribuyen al resultado? [[K6 s. 272]] En el cooxímetro, ¿cómo llega a la matriz de detectores la luz que sale de la cubeta? [[K6 s. 273]]</div></div></section>
<section class="wrap blk ders-sec" id="fk15b-ozet"><h2>Resumen</h2><ul class="ozet">
<li>En la ley de Beer, la absorbancia aumenta linealmente con la concentración y la intensidad de la luz transmitida disminuye exponencialmente a lo largo del camino óptico. [[K6 s. 268–269]]</li>
<li>A 805 nm, la absorción de las dos formas de hemoglobina se iguala; el pulsioxímetro elige sus bandas de medición a ambos lados de este cruce. [[K6 s. 269–270]]</li>
<li>El pulso permite aislar la señal arterial, y una carboxihemoglobina alta puede dar una SpO₂ engañosamente normal. [[K6 s. 271]]</li>
<li>La NIRS mide la contribución conjunta de la sangre arterial y venosa situada bajo la sonda. [[K6 s. 272]]</li>
<li>Los tres métodos aprovechan la absorción de la hemoglobina dependiente de la longitud de onda. [[K6 s. 274]] El cooxímetro mide por separado las distintas formas de hemoglobina en una única muestra de sangre. [[K6 s. 273]]</li></ul>
<div data-viz="tamam" data-modul="fizik" data-bolum="15b"></div>
<nav class="ders-gec" aria-label="Entre lecciones"><a href="#/dersler/fizik/15a">← Refracción, fibras ópticas y endoscopios de fibra óptica</a><a href="#/dersler/fizik/16">Siguiente: Medición del flujo sanguíneo: dilución de indicador, termodilución y Doppler →</a></nav></section>
`,
};
