VERI.sorular = VERI.sorular || {};
VERI.sorular['fk05b-1'] = {
  no: 1, kagit: 'Paper A · Física', kok: 'Evalúe las siguientes afirmaciones sobre oscilación y amortiguación.', kaynak: '[[K6 s. 86–89]]',
  onermeler: [
    { t: 'En el movimiento armónico simple, la fuerza restauradora es máxima en el punto de equilibrio.', d: false, n: 'En el equilibrio el desplazamiento es nulo, por lo que la fuerza restauradora también lo es. [[K6 s. 86–87]]' },
    { t: 'Colgar una masa menor del mismo muelle aumenta la frecuencia de oscilación.', d: true, n: 'Para el mismo desplazamiento, la fuerza que ejerce el muelle comunica mayor aceleración a la masa menor. [[K6 s. 87]]' },
    { t: 'Empujar el columpio en sintonía con su frecuencia natural logra una amplitud mayor con el mismo esfuerzo.', d: true, n: 'La resonancia se observa cuando los empujones regulares coinciden en el tiempo con la oscilación. [[K6 s. 87]]' },
    { t: 'La fricción en un catéter arterial reduce la amortiguación.', d: false, n: 'La fricción en el catéter se opone a la oscilación y produce amortiguación. [[K6 s. 89]]' },
    { t: 'Una suspensión muy amortiguada vuelve rápidamente al equilibrio tras pasar un resalto.', d: false, n: 'Una amortiguación fuerte retrasa el retorno al equilibrio. [[K6 s. 88–89]]' },
  ],
};
VERI.sorular['fk05b-2'] = {
  no: 2, kagit: 'Paper A · Física', kok: 'Sobre los armónicos y el espectro de Fourier de la presión arterial:', kaynak: '[[K6 s. 89–91]]',
  onermeler: [
    { t: 'En la vibración fundamental de una cuerda con los dos extremos fijos, ambos extremos son nodos.', d: true, n: 'Los dos puntos que permanecen inmóviles en la vibración fundamental son los extremos fijos de la cuerda. [[K6 s. 89]]' },
    { t: 'En una serie armónica, la frecuencia del tercer armónico es el triple de la frecuencia fundamental.', d: true, n: 'Las frecuencias de los armónicos son múltiplos enteros de la frecuencia fundamental. [[K6 s. 89]]' },
    { t: 'El eje horizontal del espectro de amplitud de Fourier es el tiempo.', d: false, n: 'El espectro muestra la amplitud de cada componente en función de la frecuencia. [[K6 s. 91]]' },
    { t: '75 latidos por minuto corresponden a una frecuencia fundamental de 1,25 Hz.', d: true, n: 'A esta frecuencia se producen 1,25 ciclos cardiacos por segundo. [[K6 s. 91]]' },
    { t: 'En un paciente ventilado, el espectro de la presión arterial puede mostrar un componente debido a la respiración.', d: true, n: 'En el ejemplo del libro, el componente de 0,15 Hz refleja el efecto de la respiración sobre la presión arterial. [[K6 s. 91]]' },
  ],
};
VERI.sorular['fk05b-3'] = {
  no: 3, kagit: 'Paper A · Física', kok: 'Sobre el efecto Doppler y la medición de la luz:', kaynak: '[[K6 s. 91–94]]',
  onermeler: [
    { t: 'Un observador que se acerca a una fuente sonora estacionaria oye una frecuencia más baja.', d: false, n: 'Al acercarse se encuentra con los frentes de onda con más frecuencia. [[K6 s. 91]]' },
    { t: 'En una onda de radar reflejada por un vehículo en movimiento se produce un doble desplazamiento Doppler.', d: true, n: 'El vehículo actúa primero como receptor móvil y, en la reflexión, como fuente móvil. [[K6 s. 92]]' },
    { t: 'La unidad SI del flujo radiante es la candela.', d: false, n: 'El flujo radiante es la potencia emitida y se mide en vatios. [[K6 s. 93]]' },
    { t: 'Si la distancia a una fuente que emite por igual en todas direcciones se duplica, la irradiancia se reduce a una cuarta parte.', d: true, n: 'La misma potencia se reparte sobre una superficie esférica cuatro veces mayor. [[K6 s. 93]]' },
    { t: 'La longitud de onda a la que el ojo adaptado a la luz es más sensible es de unos 555 nm.', d: true, n: 'Esta longitud de onda está en la región amarillo-verdosa del espectro visible. [[K6 s. 94]]' },
  ],
};

(() => {
  const sections = [
    ['hareket', 'Movimiento armónico simple'], ['sonum', 'Resonancia y amortiguación'], ['tel', 'Armónicos'],
    ['fourier', 'Análisis de Fourier'], ['doppler', 'Doppler'], ['isik', 'Medida de la luz'],
    ['p1', 'Part I'], ['p2', 'Part II'], ['ozet', 'Resumen'],
  ];
  const figure = (id, title, caption, foot = '') => `<div class="viz"><div class="viz-head"><h3>${title}</h3></div>
    <div data-viz="fk05b_${id}"></div><p class="viz-cap" aria-live="polite">${caption}</p>
    ${foot ? `<p class="viz-foot">${foot}</p>` : ''}</div>`;
  SAYFALAR['dersler/fizik/05b'] = {
    grup: 'dersler', eyebrow: 'Física · Capítulo 5 · Lección 05b',
    baslik: 'Movimiento armónico simple, resonancia y amortiguación, análisis de Fourier y efecto Doppler',
    lede: 'Al medir la presión arterial importan dos ondas distintas: la onda de presión en la arteria y la oscilación propia del sistema de medida. [[K6 s. 89–91]]',
    html: `
<nav class="wrap ders-nav" aria-label="En esta lección">${sections.map(([id, ad]) => `<button type="button" data-scroll="fk05b-${id}">${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="fk05b-hareket">
  <h2>Movimiento armónico simple</h2>
  <p class="intro">En el movimiento armónico simple, la aceleración se dirige hacia el punto de equilibrio y su magnitud es directamente proporcional a la distancia del cuerpo a ese punto. [[K6 s. 86–87]]</p>
  ${figure('hareket', '¿Cuánto dura una oscilación cuando el péndulo se alarga?', 'Cuente los ciclos completados en el mismo intervalo de tiempo. [[K6 s. 86–87]]', 'Los ejes están escalados según el periodo inicial y la amplitud de oscilación. [[K6 s. 86–87]]')}
  <p>Cuando un niño se sienta en un columpio, la posición en que el asiento está más cerca del suelo antes del primer empujón es el punto de equilibrio. [[K6 s. 85]] El desplazamiento es la posición del cuerpo en movimiento respecto a ese punto fijo. [[K6 s. 85–86]] Una ida y vuelta completa alrededor del equilibrio es un ciclo, y todos los ciclos duran lo mismo. [[K6 s. 86]]</p>
  <p>La duración de un ciclo se denomina <b>periodo</b>, y si se representa el desplazamiento frente al tiempo se obtiene una curva sinusoidal. [[K6 s. 86]] Cuando el columpio pasa por el punto de equilibrio, la fuerza restauradora es nula; en la posición más alejada es máxima. [[K6 s. 86–87]] Las ramas vibrantes de un diapasón y la vibración de un altavoz son también ejemplos de este movimiento. [[K6 s. 86]]</p>
  <div class="card fk05b-hesap"><h3>Lea el gráfico · ¿Dónde se mide el periodo?</h3>
    <p>Lea el tiempo transcurrido entre un pico y el siguiente: el cuerpo ha vuelto a la misma posición y ha completado un ciclo. [[K6 s. 86]] En el cruce por cero entre dos picos el desplazamiento es nulo, pero el movimiento continúa. [[K6 s. 85–87]] Al pasar por el equilibrio cambia el signo del desplazamiento, por lo que también cambia el sentido de la aceleración restauradora. [[K6 s. 86–87]]</p>
    <p>Lleve la longitud a cuatro veces la inicial: como √4 = 2, una oscilación completa dura ahora dos periodos iniciales. [[K6 s. 87]] En el mismo tiempo, el péndulo completa la mitad de ciclos que antes. [[K6 s. 86–87]]</p></div>
  <div class="cols"><div class="card"><h3>Muelle y masa</h3>
    <p>La elasticidad del muelle aporta la fuerza restauradora. [[K6 s. 87]] Si a la misma distancia el muelle ejerce la misma fuerza, la masa menor adquiere mayor aceleración y oscila a mayor frecuencia. [[K6 s. 87]] Si, sin cambiar la masa, se elige un muelle más rígido, la constante del muelle aumenta, y con ella la fuerza para el mismo desplazamiento y la frecuencia de oscilación. [[K6 s. 87]]</p></div>
    <div class="card"><h3>Péndulo</h3><p>El efecto restaurador procede de la gravedad y, como la aceleración de la gravedad no depende de la masa, cambiar la masa no modifica la frecuencia. [[K6 s. 87]] En el movimiento armónico simple, la amplitud tampoco determina la frecuencia. [[K6 s. 87]] La relación con la longitud que Galileo demostró en 1602 tiene la forma <i>T</i> ∝ √<i>L</i> (<i>T</i>: periodo en segundos; <i>L</i>: longitud en metros). [[K6 s. 87]]</p></div></div>
</section>

<section class="wrap blk ders-sec" id="fk05b-sonum">
  <h2>Resonancia y amortiguación</h2>
  <p class="intro">En un columpio, cada empujón aplicado en el momento justo amplifica el movimiento, mientras que la amortiguación se opone a la oscilación ya iniciada. [[K6 s. 87–88]]</p>
  ${figure('sonum', 'Retorno al equilibrio tras pasar un resalto', 'Compare el retorno al equilibrio con amortiguación ligera y con amortiguación fuerte. [[K6 s. 88–89]]', 'Las curvas muestran esquemáticamente el retorno desde la misma posición inicial; los ejes no tienen escala de medida clínica. [[K6 s. 88–89]]')}
  <p>La <b>frecuencia natural o de resonancia</b> es la frecuencia de oscilación que un sistema puede mostrar aun sin una fuerza periódica externa. [[K6 s. 87]] El sistema tiende a vibrar a esta frecuencia, y se necesita menos energía para hacerlo vibrar a esa frecuencia. [[K6 s. 87]] Empujar el columpio a destiempo también lo mueve, pero con el mismo esfuerzo se logra una amplitud menor. [[K6 s. 87]] Se denomina <b>resonancia</b> a la obtención de la máxima amplitud con cada empujón cuando el ritmo de los empujones coincide con la frecuencia natural. [[K6 s. 87]]</p>
  <ul><li><b>Instrumentos musicales.</b> Mientras el arco del violín hace vibrar la cuerda a su frecuencia natural, en los instrumentos de viento la estructura que entra en resonancia es la columna de aire. [[K6 s. 87]]</li>
    <li><b>Puentes.</b> Si la fuerza repetida del viento produce una resonancia de baja frecuencia, el puente puede balancearse y, en casos graves, destruirse. [[K6 s. 87]] Lo que hizo oscilar el puente peatonal del Milenio sobre el Támesis, en Londres, fueron los pasos de los peatones, y el problema se corrigió al añadir amortiguadores en los lugares adecuados. [[K6 s. 87–88]]</li>
    <li><b>Suspensión.</b> El muelle suaviza la marcha y el amortiguador atenúa las oscilaciones del muelle. [[K6 s. 88]] Una amortiguación ligera hace rebotar el vehículo, mientras que una amortiguación fuerte retrasa el retorno al equilibrio tras pasar un resalto hasta el punto de perjudicar la función de la suspensión. [[K6 s. 88–89]] Estos dos extremos muestran la importancia de la amortiguación crítica en el diseño de dispositivos. [[K6 s. 88–89]]</li></ul>
  <h3>¿Cómo se distinguen las dos curvas?</h3>
  <p>Imagine que el muelle de un vehículo que ha pasado un resalto no recibe ningún impulso nuevo. [[K6 s. 88–89]] En la curva de amortiguación ligera, localice primero la línea de equilibrio y siga después los picos y valles a ambos lados de la línea. [[K6 s. 88–89]] Que la línea se cruce de nuevo mientras los picos se reducen indica que el vehículo sigue rebotando. [[K6 s. 88–89]]</p>
  <p>Al seleccionar la amortiguación fuerte, observe cuánto tarda el sistema en volver al equilibrio. [[K6 s. 88–89]] Al evaluar un sistema se examina tanto si la oscilación persiste tras el estímulo como cuánto tiempo tarda en volver al equilibrio. [[K6 s. 88–89]]</p>
  ${figure('transduser', 'Al medir la presión arterial, ¿qué parte oscila?', 'Compare las funciones del catéter y del diafragma. [[K6 s. 89]]')}
  <p>Piense a la vez en el catéter arterial y el transductor: el diafragma tiende a vibrar y la fricción dentro del catéter amortigua esa vibración. [[K6 s. 89]] Tanto una amortiguación insuficiente como una excesiva pueden distorsionar la forma de onda registrada y provocar una medición errónea de la presión arterial. [[K6 s. 89]]</p>
</section>

<section class="wrap blk ders-sec" id="fk05b-tel">
  <h2>Frecuencia fundamental y armónicos</h2>
  <p class="intro">Mientras los dos extremos de una cuerda de violín permanecen fijos, el tramo intermedio puede vibrar de varias maneras. [[K6 s. 89–90]]</p>
  ${figure('tel', '¿Qué puntos de la cuerda permanecen en su sitio?', 'Cuente los puntos fijos al pasar del primer al cuarto armónico. [[K6 s. 89–90]]', 'Los círculos señalan los nodos; las curvas discontinuas, las dos posiciones extremas de la cuerda seleccionada. [[K6 s. 89–90]]')}
  <p>El <b>nodo</b> es un punto de la cuerda donde la amplitud de la vibración es nula. [[K6 s. 89]] En la vibración fundamental hay un nodo en cada extremo, y en cada paso a un armónico superior se añade un nodo nuevo a los nodos equiespaciados. [[K6 s. 89–90]]</p>
  <p>Si la frecuencia más baja de la serie es <i>f</i> (Hz), las frecuencias de los armónicos superiores son sus múltiplos enteros, como <i>2f</i> y <i>3f</i>. [[K6 s. 89]] La mayoría de los osciladores pueden mostrar resonancia a varias frecuencias de este modo. [[K6 s. 89]]</p>
  <div class="card fk05b-hesap"><h3>Cuente sobre la cuerda</h3><p>En el primer armónico, marque solo los dos extremos y luego seleccione el segundo armónico: aparece un nodo nuevo en el centro y la cuerda se divide en dos regiones de vibración iguales. [[K6 s. 89–90]] En el cuarto armónico hay cinco nodos que delimitan cuatro regiones. [[K6 s. 89–90]] Los dos extremos siguen siendo nodos en cualquier selección; lo que cambia es el número y la separación de los nodos en el interior de la cuerda. [[K6 s. 89–90]]</p></div>
  <div class="cols"><div class="card"><h3>El timbre del violín</h3><p>Cuando un violinista novato no maneja bien el arco, puede excitar solo los armónicos superiores y la cuerda puede emitir un sonido agudo y chirriante. [[K6 s. 89]] Cuando se maneja bien el arco también hay armónicos superiores: estos componentes, añadidos al sonido fundamental y de amplitud cada vez menor, dan al violín su timbre rico. [[K6 s. 89]]</p></div>
    <div class="card"><h3>El timbre del tubo de órgano</h3><p>Aquí lo que vibra es la columna de aire y, en el ejemplo del tubo de órgano del libro, al sonido contribuyen sobre todo los armónicos impares. [[K6 s. 89]] Esta distribución contribuye a que el sonido del tubo se perciba como hueco. [[K6 s. 89]]</p></div></div>
</section>

<section class="wrap blk ders-sec" id="fk05b-fourier">
  <h2>Análisis de Fourier: del trazado de presión al espectro de frecuencias</h2>
  <p class="intro">Al mirar un trazado de presión nos preguntamos «¿cómo cambia la onda con el tiempo?»; al aplicar el análisis de Fourier, nos preguntamos «¿qué frecuencias dan lugar a esta forma de onda?». [[K6 s. 90–91]]</p>
  ${figure('fourier', 'Esbozo de una onda de presión a partir de dos ondas sinusoidales', 'Cambie la amplitud del segundo armónico y siga el pico de la suma. [[K6 s. 90–91]]', 'Las amplitudes son relativas y esquemáticas; la figura no representa una medición de presión de un paciente. [[K6 s. 90–91]]')}
  <p>Según el método de Joseph Fourier, una onda periódica, sea cual sea su forma, puede descomponerse en componentes sinusoidales y cosinusoidales de distintas amplitudes y frecuencias. [[K6 s. 90]] En sentido inverso, la onda puede reconstruirse sumando estos componentes en las fases adecuadas. [[K6 s. 90]] Aunque las frecuencias no cambien, si varían las amplitudes relativas de los componentes, cambia la forma de la suma. [[K6 s. 90]]</p>
  <p>La presión arterial, el electrocardiograma (ECG) y el electroencefalograma (EEG) son señales biológicas que pueden estudiarse así. [[K6 s. 90]] La mayoría de las formas de onda pueden modelarse bastante bien con pocos componentes. [[K6 s. 90]] En la presión aórtica, dos componentes sinusoidales dan un esbozo aproximado, mientras que cuatro ondas sinusoidales suelen alcanzar una precisión del 95%, y los armónicos superiores pueden mejorar la aproximación. [[K6 s. 90–91]]</p>
  <h3>Siga la suma en el eje del tiempo</h3>
  <p>Mientras la onda fundamental completa un ciclo, el segundo armónico completa dos. [[K6 s. 89–91]] Elija un instante: si en ese momento las dos curvas discontinuas tienen el mismo signo, sus contribuciones se suman; si tienen signo opuesto, una reduce la contribución de la otra. [[K6 s. 90–91]] La altura de la línea continua en ese instante es la suma de estos dos valores, conservando sus signos. [[K6 s. 90–91]]</p>
  <p>Al llevar el control deslizante a cero solo queda el componente fundamental. [[K6 s. 90–91]] Mientras vuelve a aumentar el segundo componente, compare la duración entre el inicio y el final de un ciclo y después la posición y la altura del primer pico. [[K6 s. 90–91]] Así pueden obtenerse formas de onda distintas con la misma frecuencia fundamental. [[K6 s. 90]]</p>
  ${figure('spektrum', '¿Qué pico es del corazón y cuál de la respiración?', 'Quite el componente respiratorio y compare los dos espectros. [[K6 s. 91]]', 'Las posiciones de los picos son las frecuencias del libro; las alturas muestran esquemáticamente las amplitudes relativas. [[K6 s. 91]]')}
  <p>Como el cálculo es complejo, el análisis suele hacerse con ordenador. [[K6 s. 91]] El resultado es un <b>espectro de frecuencias</b>: la posición en el eje horizontal da la frecuencia del componente y la altura del pico, su amplitud. [[K6 s. 91]] La aparición de un componente respiratorio de baja frecuencia en un paciente ventilado indica que la presión arterial varía con la respiración. [[K6 s. 91]]</p>
  <p>Al buscar el segundo armónico cardiaco en el espectro, es un error buscar un pico del doble de altura que el primero. [[K6 s. 89–91]] Lo que se duplica es la frecuencia en el eje horizontal, y en este ejemplo el segundo pico es más bajo que el primero. [[K6 s. 91]] Al añadir la respiración, fíjese en qué lado de la frecuencia cardiaca fundamental aparece el nuevo pico. [[K6 s. 91]]</p>
  <div class="card fk05b-hesap"><h3>Cálculo · 75 latidos por minuto</h3>
    <p>La frecuencia cardiaca es <i>f</i> = 75/60 = <b>1,25 Hz</b>, y ahí está el pico mayor. [[K6 s. 91]] Los dos picos siguientes aparecen en <i>2f</i> = 2,5 Hz y <i>3f</i> = 3,75 Hz, con amplitudes cada vez menores. [[K6 s. 91]] El pico de 0,15 Hz correspondiente a la respiración queda por debajo de la frecuencia cardiaca. [[K6 s. 91]]</p></div>
</section>

<section class="wrap blk ders-sec" id="fk05b-doppler">
  <h2>Efecto Doppler: ¿con qué frecuencia llegan los frentes al observador?</h2>
  <p class="intro">En el efecto descrito por Christian Doppler en 1842, la frecuencia percibida aumenta cuando fuente y observador se acercan y disminuye cuando se alejan. [[K6 s. 91–92]]</p>
  ${figure('doppler', 'Separación entre frentes de onda por delante y por detrás de la ambulancia', 'Cambie el sentido de movimiento de la fuente y averigüe en qué lado se acercan más los frentes de onda. [[K6 s. 92]]', 'Cada círculo se expande desde el punto donde la sirena emitió el sonido. Los oyentes están quietos. [[K6 s. 92]]')}
  <p><b>El observador en el tren.</b> Cuando el pasajero de un tren se acerca a una fuente sonora fija, se encuentra con los frentes de onda con más frecuencia y oye el sonido más agudo. [[K6 s. 91]] Cuando el tren pasa la fuente y se aleja, disminuyen la frecuencia de encuentro y el tono percibido. [[K6 s. 91]]</p>
  <p><b>El observador en la carretera.</b> Para una persona parada en la carretera, los frentes sonoros por delante de una ambulancia que se acerca están próximos entre sí, y los de detrás del vehículo están más separados. [[K6 s. 92]] En este ejemplo, la velocidad de propagación del sonido respecto al observador no cambia. [[K6 s. 92]]</p>
  <div class="card"><h3>¿Por qué hay dos desplazamientos en la reflexión?</h3><ol>
    <li>El radar de la policía envía una onda de radio al vehículo, y el vehículo en movimiento la recibe a una frecuencia distinta, según su propio movimiento. [[K6 s. 92]]</li>
    <li>El vehículo se comporta como una fuente móvil que refleja a la frecuencia que ha recibido. [[K6 s. 92]]</li>
    <li>Cuando la onda reflejada vuelve al radar hay un segundo desplazamiento, y a partir de la diferencia entre la frecuencia emitida y la recibida puede medirse la velocidad del vehículo. [[K6 s. 92]]</li></ol>
    <p>Si la frecuencia emitida es <i>f</i><sub>0</sub> y la recibida <i>f</i><sub>r</sub>, la diferencia con signo es Δ<i>f</i> = <i>f</i><sub>r</sub> − <i>f</i><sub>0</sub> (Hz), y el desplazamiento relativo es la razón adimensional Δ<i>f</i>/<i>f</i><sub>0</sub>. [[K6 s. 92]] Con doble desplazamiento, el desplazamiento relativo es Δ<i>f</i>/<i>f</i> = 2<i>v</i>·cos<i>θ</i>/<i>c</i>, de donde la velocidad es <i>v</i> = Δ<i>f</i>·<i>c</i>/(2<i>f</i>·cos<i>θ</i>) (<i>θ</i>: ángulo entre la dirección del movimiento y el detector; <i>c</i>: velocidad de la onda, aquí la de la luz). [[K6 s. 92]]</p></div>
  <p>Quien escucha la sirena recibe directamente el sonido procedente de la fuente. [[K6 s. 92]] En el ejemplo del radar, en cambio, el dispositivo que emite y recibe la señal está en el mismo lugar, y el blanco móvil interviene dos veces. [[K6 s. 92]] Para entender el primer desplazamiento, observe cómo recibe el vehículo la onda; para el segundo, cómo recibe el radar la onda que refleja el vehículo. [[K6 s. 92]]</p>
  <h3>Interprete el desplazamiento</h3>
  <p>Seleccione la fuente estacionaria y observe los intervalos entre ondas a ambos lados; luego desplace la fuente hacia la derecha. [[K6 s. 92]] Mientras el frente ya emitido avanza, como la fuente también va hacia la derecha, el frente siguiente parte de un punto más cercano al observador de la derecha. [[K6 s. 92]] Al mismo observador llegan más frentes por unidad de tiempo y el sonido se vuelve más agudo. [[K6 s. 91–92]]</p>
  <p>Al mover la fuente hacia la izquierda, se invierte el signo del desplazamiento de frecuencia aunque el observador siga en el mismo sitio. [[K6 s. 91–92]] En el ejemplo del tren, en cambio, la fuente sigue emitiendo los frentes de onda al mismo ritmo y lo que cambia es la frecuencia con que el pasajero se encuentra con ellos. [[K6 s. 91]]</p>
  <p><b>Dos aplicaciones.</b> Por la expansión del universo, la luz de las galaxias que se alejan a velocidades muy altas se desplaza hacia el rojo. [[K6 s. 92]] En medicina, el flujo sanguíneo puede medirse mediante el efecto Doppler, tanto con ultrasonidos como con luz láser. [[K6 s. 92]]</p>
</section>

<section class="wrap blk ders-sec" id="fk05b-isik">
  <h2>Flujo radiante, irradiancia y luminancia</h2>
  <p class="intro">La potencia de una lámpara quirúrgica, la potencia que incide sobre el campo quirúrgico y el brillo que percibe el ojo son magnitudes distintas. [[K6 s. 93–94]]</p>
  ${figure('isik', 'Al alejarse de la misma lámpara, ¿cuánta potencia incide sobre la superficie?', 'Desplace el punto sobre la curva y lea la relación entre la distancia y el área de la superficie. [[K6 s. 93]]', 'Para una fuente que emite la misma potencia en todas direcciones, se toman como unidades de referencia la distancia y la irradiancia iniciales. [[K6 s. 93]]')}
  <div class="cols"><div class="card"><h3>La salida de la fuente</h3><p>El <b>flujo radiante</b> (<i>P</i>) es la energía que la fuente emite por segundo y se mide en vatios (W = J/s). [[K6 s. 93]] Una bombilla parece aproximadamente blanca porque emite energía en un amplio intervalo de frecuencias. [[K6 s. 93]] Como la energía del láser se concentra en un intervalo de frecuencias muy estrecho, el láser suele considerarse de una sola longitud de onda, es decir, monocromático. [[K6 s. 93]]</p></div>
    <div class="card"><h3>La radiación que llega a la superficie</h3><p>La <b>irradiancia</b> (<i>I</i>) es la potencia que incide por unidad de área y se mide en W/m². [[K6 s. 93]] Cuando una bombilla emite luz aproximadamente igual en todas direcciones, la potencia total se reparte sobre una esfera cuya área a <i>r</i> metros de la fuente es 4π<i>r</i><sup>2</sup>. [[K6 s. 93]]</p></div></div>
  <div class="card fk05b-hesap"><h3>Cálculo · Duplique la distancia</h3>
    <p>Como <i>I</i> = <i>P</i>/(4π<i>r</i><sup>2</sup>), con <i>P</i> constante, si la distancia pasa de <i>r</i> a 2<i>r</i>, el área se multiplica por cuatro y la irradiancia se reduce a la cuarta parte de su valor inicial. [[K6 s. 93]]</p></div>
  <p>La <b>fotometría</b> mide la luz visible según la percepción del ojo humano. [[K6 s. 93–94]] El ojo adaptado a la luz es más sensible a la luz amarillo-verdosa, en torno a 555 nm. [[K6 s. 94]] Con el mismo flujo radiante, la luz azul parece más tenue que la amarilla, porque el ojo da un peso distinto a estas dos longitudes de onda. [[K6 s. 94]]</p>
  <div class="card"><h3>Dos comparaciones</h3><ul>
    <li><b>La misma lámpara, distinta distancia.</b> Mientras la fuente sigue emitiendo la misma energía cada segundo, cada metro cuadrado de la superficie más alejada recibe una fracción menor. [[K6 s. 93]] Desplazar el punto a lo largo de la curva muestra este efecto geométrico. [[K6 s. 93]]</li>
    <li><b>La misma potencia, distinto color.</b> Aunque las fuentes azul y amarilla emitan la misma energía por segundo, para comparar su brillo percibido hay que saber en qué longitud de onda se emite la luz. [[K6 s. 93–94]] La función de sensibilidad del ojo determina el equivalente visual de esta energía. [[K6 s. 94]]</li></ul></div>
  <p>La bujía, patrón histórico de brillo, se definía con una vela especial de espermaceti de cachalote. [[K6 s. 93]] Hoy la unidad de intensidad luminosa es la candela (cd), una de las siete unidades básicas del SI. [[K6 s. 93]] El libro, multiplicando la irradiancia por la función de sensibilidad del ojo (<i>función de eficiencia luminosa espectral</i>), define la luminancia (cd·m<sup>−2</sup>) y, ponderando de igual modo la potencia total, el flujo luminoso: a igual potencia, el flujo luminoso de la luz amarilla es mayor que el de la azul. [[K6 s. 94]]</p>
  <p>Al pasar de la medida física a la visual, plantee por separado dos preguntas: ¿cuál es la irradiancia en la superficie? ¿Qué sensibilidad tiene el ojo a esa longitud de onda? [[K6 s. 93–94]] En la ponderación que describe el libro, la contribución de cada longitud de onda se calcula según la sensibilidad del ojo a ella. [[K6 s. 94]]</p>
  <div class="note plain"><b>Nota del Atlas.</b> El libro da luminancia e intensidad luminosa como sinónimos, considera luminancia la irradiancia ponderada y escribe la candela como unidad del flujo luminoso. [[K6 s. 94]] Lo correcto es que la unidad del flujo luminoso es el lumen (lm), la de la intensidad luminosa la candela (cd = lm/sr), la de la irradiancia ponderada (iluminancia) el lux (lm/m²), y la de la luminancia, que describe la luz emitida por una superficie, cd/m². [[K6 s. 94]]</div>
</section>

<section class="wrap blk ders-sec" id="fk05b-p1">
  <h2>Part I · Verdadero/falso múltiple</h2><p>Evalúe cada afirmación por separado y después abra su explicación.</p>
  <div class="viz"><div data-viz="mtf" data-q="fk05b-1"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="fk05b-2"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="fk05b-3"></div></div>
</section>
<section class="wrap blk ders-sec" id="fk05b-p2">
  <h2>Part II · SOE 2</h2>
  <div class="card soe-soru"><span class="tag basic">Pregunta de apertura</span><p><b>Está examinando la onda de presión arterial de un paciente ventilado. ¿Cómo puede el sistema catéter–transductor afectar a la forma de onda? ¿Cómo interpreta el espectro de frecuencias del mismo registro?</b></p></div>
  <h3>Esquema de respuesta</h3><ol class="iskelet">
    <li>Describa, en el sistema de medida, la tendencia del diafragma a oscilar y el efecto amortiguador de la fricción del catéter. [[K6 s. 89]]</li>
    <li>Indique que una amortiguación insuficiente o excesiva puede distorsionar el registro y, por tanto, que la presión medida puede ser errónea. [[K6 s. 89]]</li>
    <li>Elija el análisis de Fourier para estudiar los componentes periódicos de la presión arterial y nombre los ejes del espectro como frecuencia y amplitud. [[K6 s. 90–91]]</li>
    <li>Para 75 latidos por minuto, señale el pico principal en 1,25 Hz y los armónicos de amplitud decreciente en 2,5 y 3,75 Hz. [[K6 s. 91]]</li>
    <li>Relacione el pico diferenciado de 0,15 Hz con el efecto de la respiración sobre la presión. [[K6 s. 91]]</li></ol>
  <div class="cols"><div class="note"><b>Dibuje.</b> Primero dibuje, para la misma posición inicial, las curvas de desplazamiento–tiempo con amortiguación ligera y fuerte. [[K6 s. 88–89]] A su lado dibuje el espectro de frecuencias de la presión arterial y marque los picos del corazón, los armónicos y la respiración. [[K6 s. 91]]</div>
  <div class="note plain"><b>Posibles preguntas adicionales</b><ul><li>¿Con qué precisión pueden representar la presión aórtica cuatro componentes sinusoidales?</li><li>¿Por qué se observa un doble desplazamiento en la onda reflejada por un blanco móvil?</li><li>¿Por qué no basta conocer el flujo radiante de una lámpara quirúrgica para explicar el brillo percibido?</li></ul></div></div>
</section>
<section class="wrap blk ders-sec" id="fk05b-ozet">
  <h2>Resumen</h2><ul class="ozet">
    <li>En el movimiento armónico simple, la aceleración se dirige al equilibrio y su magnitud es proporcional al desplazamiento. [[K6 s. 86]]</li>
    <li>Los empujones acordes con la frecuencia natural amplifican la oscilación, mientras que la amortiguación atenúa el movimiento. [[K6 s. 87–88]]</li>
    <li>En la medición de la presión arterial, tanto el exceso como el defecto de amortiguación pueden distorsionar el registro. [[K6 s. 89]]</li>
    <li>La distribución de las amplitudes del tono fundamental y de sus armónicos determina el timbre, y el análisis de Fourier separa los componentes de frecuencia de una onda periódica. [[K6 s. 89–91]]</li>
    <li>En el efecto Doppler, la frecuencia percibida varía según el movimiento relativo, y en la reflexión sobre un blanco móvil se producen dos desplazamientos. [[K6 s. 91–92]]</li>
    <li>La irradiancia es inversamente proporcional al cuadrado de la distancia, y el brillo visible depende además de la sensibilidad del ojo a la longitud de onda. [[K6 s. 93–94]]</li></ul>
  <div data-viz="tamam" data-modul="fizik" data-bolum="05b"></div>
  <nav class="ders-gec" aria-label="Entre lecciones"><a href="#/dersler/fizik/05a">← Propiedades de las ondas, sonido y ondas electromagnéticas</a><a href="#/dersler/fizik/06a">Siguiente: Presión absoluta y relativa, manómetros, válvulas de presión y efecto sifón →</a></nav>
</section>`,
  };
})();
