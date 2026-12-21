VERI.sorular = VERI.sorular || {};
VERI.sorular['fk15a-1'] = {
  no: 1, kok: 'Refracción y ángulo crítico', kagit: 'Paper A · Física', kaynak: '[[K6 s. 261–264]]',
  onermeler: [
    { t: 'En la ley de Snell, el ángulo de incidencia se mide entre el rayo incidente y la superficie de separación entre los dos medios.', d: false, n: 'Ambos ángulos se miden respecto a la normal, perpendicular a la superficie. [[K6 s. 262]]' },
    { t: 'El índice de refracción es el cociente entre la velocidad de la luz en el vacío y su velocidad en el medio.', d: true, n: 'En el vidrio la luz se ralentiza, por lo que este cociente es de aproximadamente 1,5. [[K6 s. 261]]' },
    { t: 'Un rayo oblicuo que pasa del agua al aire se acerca a la normal.', d: false, n: 'Al salir de la superficie del agua hacia el aire, el rayo se aleja de la normal. [[K6 s. 262–263]]' },
    { t: 'Con el ángulo de incidencia crítico, el ángulo de refracción es de 90°.', d: true, n: 'El rayo refractado se dirige a lo largo del límite entre los dos medios. [[K6 s. 263–264]]' },
    { t: 'Un rayo que va del vidrio al aire con un ángulo superior al crítico sale del vidrio.', d: false, n: 'En esta condición el rayo vuelve al vidrio por reflexión interna total. [[K6 s. 263]]' }
  ]
};
VERI.sorular['fk15a-2'] = {
  no: 2, kok: 'Fibra óptica y medición de presión en la punta del catéter', kagit: 'Paper A · Física', kaynak: '[[K6 s. 264–266]]',
  onermeler: [
    { t: 'El índice de refracción del revestimiento de vidrio es menor que el del núcleo.', d: true, n: 'Esta diferencia de índices permite la reflexión interna total en el límite del núcleo. [[K6 s. 265]]' },
    { t: 'El protector plástico primario rodea por fuera el frágil revestimiento de vidrio.', d: true, n: 'La tercera capa, de plástico, protege el revestimiento de vidrio que cubre el núcleo. [[K6 s. 265]]' },
    { t: 'En el sensor de fibra óptica intravascular se necesita una columna de suero para transmitir la presión al transductor externo.', d: false, n: 'Al colocar el sensor directamente en el vaso, la presión puede detectarse en la punta del catéter. [[K6 s. 266]]' },
    { t: 'La deformación de la membrana metálica reflectante modifica la intensidad de la luz que regresa.', d: true, n: 'El monitor calcula la presión a partir de la intensidad de la luz reflejada. [[K6 s. 265]]' },
    { t: 'El sensor de presión de fibra óptica en la punta del catéter es fácil de calibrar.', d: false, n: 'La dificultad de calibración, el coste elevado y la estructura delicada limitan su uso. [[K6 s. 266]]' }
  ]
};
VERI.sorular['fk15a-3'] = {
  no: 3, kok: 'Estructura y uso del broncoscopio de fibra óptica', kagit: 'Paper A · Física', kaynak: '[[K6 s. 266–267]]',
  onermeler: [
    { t: 'En el haz de iluminación es necesario conservar la posición relativa de las fibras en ambos extremos.', d: false, n: 'Para iluminar el campo visual se utiliza un haz desordenado, más barato de fabricar. [[K6 s. 266]]' },
    { t: 'En el haz ordenado, cada fibra transporta un elemento de la imagen.', d: true, n: 'Como se conserva la disposición de los extremos de las fibras, cada fibra corresponde a un píxel. [[K6 s. 266]]' },
    { t: 'La rueda de la pieza de mano puede dirigir la punta distal mediante cables finos.', d: true, n: 'Los cables doblan la punta flexible en una dirección o en dos direcciones perpendiculares entre sí. [[K6 s. 267]]' },
    { t: 'Por el canal de aspiración puede pasar una pinza de biopsia.', d: true, n: 'El mismo canal sirve para retirar secreciones y para introducir instrumentos quirúrgicos adecuados. [[K6 s. 267]]' },
    { t: 'La imagen puede transmitirse a un sistema de vídeo y grabarse.', d: true, n: 'El broncoscopio permite observar por el ocular o en pantalla y grabar. [[K6 s. 267]]' }
  ]
};

const FK15A_NAV = [
  ['kirilma', 'Refracción'], ['kritik', 'Ángulo crítico'], ['lif', 'Fibra óptica'], ['basinc', 'Medición de la presión'],
  ['demet', 'Transmisión de imagen'], ['bronkoskop', 'Broncoscopio'], ['p1', 'Part I'], ['p2', 'Part II'], ['ozet', 'Resumen']
];
SAYFALAR['dersler/fizik/15a'] = {
  grup: 'dersler', eyebrow: 'Física · Capítulo 15 · Lección 15a', baslik: 'Refracción, fibras ópticas y endoscopios de fibra óptica',
  lede: 'Empiece siguiendo un rayo. ¿Qué lo retiene dentro de la fibra? Cuando las fibras se colocan una junto a otra, ¿cómo llega a su ojo la imagen del bronquio?',
  html: `
<nav class="wrap ders-nav" aria-label="En esta lección">${FK15A_NAV.map(([id, ad], i) => `<button type="button" data-scroll="fk15a-${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="fk15a-kirilma">
  <h2>Cuando la luz pasa del aire al vidrio</h2>
  <p class="intro">Cuando la luz pasa oblicuamente de un medio transparente a otro, cambia de dirección. [[K6 s. 261–262]] Que un pez parezca desplazado al mirar una pecera desde distintos ángulos, que una piscina parezca menos profunda o que una pajita en un vaso parezca doblada son consecuencias de la refracción. [[K6 s. 261]]</p>
  <div class="viz"><div class="viz-head"><h3>Modifique el ángulo de incidencia</h3></div><div data-viz="fk15a_snell"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Los ángulos se miden respecto a la normal, representada con línea discontinua. La línea oblicua discontinua indica la trayectoria que seguiría el rayo incidente sin desviarse. [[K6 s. 262]] Según el libro, en el vidrio la luz se ralentiza. [[K6 s. 261]] La figura lo muestra con frentes de onda más juntos en el vidrio (esquemático).</p></div>
  <div class="fk15a-kartlar">
    <div class="card"><h3>Índice de refracción</h3><p><i>n</i> = <i>c</i>/<i>v</i>. [[K6 s. 261]] Aquí <i>c</i> es la velocidad de la luz en el vacío y <i>v</i> la velocidad en el medio estudiado (m/s). [[K6 s. 261]] Al ser el cociente de dos velocidades en la misma unidad, <i>n</i> es adimensional. [[K6 s. 261]]</p></div>
    <div class="card"><h3>De la velocidad al índice</h3><p>En el vidrio, la velocidad de la luz es aproximadamente dos tercios de su velocidad en el vacío. [[K6 s. 261]] Como <i>v</i> ≈ 2<i>c</i>/3, resulta <i>n</i> ≈ <i>c</i>/(2<i>c</i>/3) = 1,5. [[K6 s. 261]] En el aire la luz es muy ligeramente más lenta que en el vacío, de modo que <i>n</i> es aproximadamente 1. [[K6 s. 261]]</p></div>
  </div>
  <p><b>Ley de Snell</b> &nbsp; <i>n</i><sub>1</sub> sin <i>θ</i><sub>1</sub> = <i>n</i><sub>2</sub> sin <i>θ</i><sub>2</sub>. [[K6 s. 262]] El primer índice corresponde al medio de procedencia del rayo y el segundo, al medio al que pasa. [[K6 s. 262]] <i>θ</i><sub>1</sub> es el ángulo que forma el rayo incidente con la normal y <i>θ</i><sub>2</sub>, el del rayo refractado (°). [[K6 s. 262]] Conociendo los índices del aire y del vidrio, a partir del primer ángulo puede calcularse el segundo. [[K6 s. 262]] Cuando el rayo entra oblicuamente en el vidrio avanza con un ángulo menor, es decir, se acerca a la normal. [[K6 s. 262]]</p>
  <div class="note"><b>Calcule el ángulo de refracción del rayo seleccionado con el control deslizante.</b> Elija un ángulo de incidencia de 30°. Para hallar el ángulo en el vidrio, primero se escribe sin <i>θ</i><sub>2</sub> ≈ (1/1,5) × sin 30° = 1/3. [[K6 s. 261–262]] Después se aplica el seno inverso y resulta <i>θ</i><sub>2</sub> ≈ 19,5°. [[K6 s. 261–262]] Compruebe en la línea discontinua de la figura que el rayo se acerca a la normal. Si lleva el control deslizante a cero, ambos ángulos valen cero y el rayo mantiene su dirección. [[K6 s. 262]]</div>
</section>

<section class="wrap blk ders-sec" id="fk15a-kritik">
  <h2>¿Con qué ángulo no puede salir un rayo?</h2>
  <p class="intro">Bajo el agua, un buceador con máscara que mira justo hacia arriba ve el cielo. [[K6 s. 263]] En cambio, cuando mira a lo lejos, la superficie del agua se comporta como un espejo y puede reflejar objetos del fondo marino. [[K6 s. 263]]</p>
  <div class="viz"><div class="viz-head"><h3>Siga el rayo que va del vidrio al aire</h3></div><div data-viz="fk15a_esik"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Las líneas discontinuas perpendiculares a la superficie indican la normal. Siga el rayo seleccionado con los puntos en movimiento. Los ángulos en el vidrio y en el aire se calculan mediante la ley de Snell. [[K6 s. 261–264]]</p></div>
  <ol class="iskelet"><li><b>Por debajo del ángulo crítico.</b> Un rayo que llega a la superficie desde el interior del agua con una dirección cercana a la perpendicular sale al aire. [[K6 s. 262–263]] Un rayo oblicuo que pasa del agua al aire se aleja de la normal. [[K6 s. 262]]</li>
    <li><b>En el ángulo crítico.</b> Cuando el ángulo de refracción es de 90°, el rayo refractado se dirige a lo largo de la superficie de separación. [[K6 s. 263]] El ángulo de incidencia que cumple exactamente esta condición se denomina ángulo crítico (<i>θ</i><sub>c</sub>). [[K6 s. 263]]</li>
    <li><b>Por encima del ángulo crítico.</b> El rayo vuelve por completo al medio de procedencia (reflexión interna total). [[K6 s. 261–263]] Esta situación también puede darse con la luz que va del vidrio, o de otro medio con índice de refracción mayor que el del aire, hacia el aire. [[K6 s. 263]]</li></ol>
  <div class="note"><b>Halle el ángulo crítico.</b> Si en la relación de Snell se toma <i>θ</i><sub>2</sub> = 90°, se obtiene sin <i>θ</i><sub>c</sub> = <i>n</i><sub>2</sub>/<i>n</i><sub>1</sub> (<i>n</i><sub>1</sub> &gt; <i>n</i><sub>2</sub>). [[K6 s. 263–264]] En el paso del vidrio al aire, <i>θ</i><sub>c</sub> ≈ arcsin(1/1,5) ≈ 41,8°. [[K6 s. 261–264]]</div>
  <div class="viz"><div class="viz-head"><h3>Halle el ángulo en el vidrio a partir del ángulo en el aire</h3></div><div data-viz="fk15a_egri"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">El punto muestra el par de ángulos elegido y el extremo derecho de la curva, el límite de la refracción. [[K6 s. 262–264]]</p></div>
  <p>Primero elija el ángulo en el aire y lea en el eje horizontal el valor correspondiente al punto. Al llevar el control deslizante a 90°, mientras el rayo en el aire es paralelo a la superficie, el rayo en el vidrio sigue formando un ángulo con ella. [[K6 s. 263–264]] Cuando el ángulo de incidencia supera este valor, ningún rayo pasa al aire. [[K6 s. 263–264]]</p>
</section>

<section class="wrap blk ders-sec" id="fk15a-lif">
  <h2>¿Cómo transporta la luz una fibra óptica?</h2>
  <p class="intro">La luz debe entrar formando un ángulo pequeño con el eje de la fibra. [[K6 s. 265]] Así llega a la pared lateral del núcleo con un ángulo grande respecto a la normal y avanza una larga distancia mediante reflexiones internas totales sucesivas. [[K6 s. 263–265]]</p>
  <div class="viz"><div class="viz-head"><h3>Siga las capas de la fibra y el rayo en el núcleo</h3></div><div data-viz="fk15a_lif"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">El límite de la capa seleccionada se dibuja más grueso en el corte transversal. Los grosores de las capas y la trayectoria del rayo son esquemáticos. [[K6 s. 264–265]]</p></div>
  <ul class="ozet"><li><b>Núcleo.</b> Se fabrica con vidrio de sílice extremadamente puro y transparente. [[K6 s. 264]] Un núcleo desnudo también puede transportar luz, pero la suciedad o la grasa de su superficie pueden elevar el índice del medio externo y provocar pérdidas de luz. [[K6 s. 265]]</li>
    <li><b>Revestimiento de vidrio.</b> Rodea el núcleo por fuera y tiene un índice menor. [[K6 s. 265]] Así, en el límite donde se refleja la luz, el lado de índice alto sigue siendo el núcleo. [[K6 s. 265]]</li>
    <li><b>Protector primario (recubrimiento primario).</b> La capa plástica más externa protege el revestimiento de vidrio del daño mecánico. [[K6 s. 265]]</li></ul>
  <div class="note plain"><b>Nota del Atlas.</b> El libro afirma que, al aumentar el índice del medio externo, el ángulo crítico disminuye. [[K6 s. 265]] Lo correcto es que, con el índice del núcleo constante, según la relación sin <i>θ</i><sub>c</sub> = <i>n</i><sub>externo</sub>/<i>n</i><sub>núcleo</sub>, el ángulo crítico aumenta y la condición de reflexión interna total se vuelve más difícil de cumplir. [[K6 s. 264–265]]</div>
  <div class="viz"><div class="viz-head"><h3>El recorrido de una conversación telefónica</h3></div><div data-viz="fk15a_iletim"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Sobre el emisor y el receptor se ve la señal eléctrica y, debajo, los pulsos ópticos en el punto seleccionado. Los trazados son esquemáticos. [[K6 s. 264]]</p></div>
  <p>El emisor convierte la señal eléctrica analógica que transporta la conversación en pulsos digitales de luz láser infrarroja. [[K6 s. 264]] Los pulsos atraviesan la fibra y el detector de luz del receptor los convierte de nuevo en señal eléctrica. [[K6 s. 264]] Como la señal se debilita a lo largo del trayecto, en un cable largo se refuerza con un repetidor láser aproximadamente cada 200 km. [[K6 s. 264]] Estas fibras, que cruzan los océanos, pueden transportar miles de veces más información que los hilos de cobre. [[K6 s. 264]]</p>
  <p><b>Uso en medicina.</b> Las fibras ópticas llevan la luz a los endoscopios, pueden conducir al objetivo la luz infrarroja del láser quirúrgico y pueden utilizarse en la terapia fotodinámica. [[K6 s. 264]] Con sensores de fibra de diseño especial también pueden realizarse mediciones fisiológicas. [[K6 s. 264–265]]</p>
</section>

<section class="wrap blk ders-sec" id="fk15a-basinc">
  <h2>Medición de presión en la punta del catéter</h2>
  <p class="intro">La magnitud medida es la intensidad de la luz que regresa. [[K6 s. 265]] La presión externa flexiona la membrana metálica reflectante de la punta del catéter y el monitor calcula la presión a partir del cambio en la intensidad de la luz reflejada. [[K6 s. 265]]</p>
  <div class="viz"><div class="viz-head"><h3>Localice el haz de fibras y la membrana situada frente a él</h3></div><div data-viz="fk15a_transduser"></div><p class="viz-cap" aria-live="polite"></p></div>
  <ul class="ozet"><li><b>Colocación.</b> El transductor de fibra óptica se utiliza para medir la presión intracraneal. [[K6 s. 266]] Si se coloca directamente dentro del vaso, no hace falta un catéter lleno de suero que lleve la presión a un transductor externo. [[K6 s. 266]]</li>
    <li><b>Forma de onda.</b> Responde con rapidez. [[K6 s. 266]] Al no haber problemas de resonancia ni de amortiguación, la onda de presión arterial puede observarse en el monitor con fidelidad. [[K6 s. 266]]</li>
    <li><b>Limitaciones.</b> Es un sensor caro y delicado, y su calibración es difícil. [[K6 s. 266]] Por ello, en la medición de la presión arterial se usan con más frecuencia transductores externos. [[K6 s. 266]]</li></ul>
</section>

<section class="wrap blk ders-sec" id="fk15a-demet">
  <h2>¿Por qué importa el orden de las fibras que transportan la imagen?</h2>
  <p class="intro">En el endoscopio, la luz procedente de una fuente externa se dirige al campo visual y la imagen formada allí regresa al observador por un haz distinto. [[K6 s. 266]] Solo en el haz que transporta la imagen debe conservarse la posición relativa de cada fibra en ambos extremos. [[K6 s. 266]]</p>
  <div class="viz"><div class="viz-head"><h3>Pase el mismo patrón por los dos haces</h3></div><div data-viz="fk15a_demet"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Los puntos de colores son los extremos de las fibras que transportan el patrón A. Compare la posición en las dos caras de la fibra resaltada con otro color. [[K6 s. 266]]</p></div>
  <div class="fk15a-kartlar"><div class="card"><h3>Imagen · haz ordenado</h3><p>En un broncoscopio de fibra óptica típico, 5.000–40.000 fibras forman un haz ordenado (coherente). [[K6 s. 266]] La imagen se enfoca sobre el extremo distal y cada fibra lleva al observador un elemento de la imagen, como un píxel en la pantalla de un ordenador. [[K6 s. 266]]</p></div>
    <div class="card"><h3>Iluminación · haz desordenado</h3><p>Un haz desordenado (incoherente) de fibras conduce al campo visual la luz procedente, por ejemplo, de una lámpara halógena. [[K6 s. 266]] Como en esta tarea no es necesario conservar el orden de las fibras, se elige el haz, que es mucho más barato de fabricar. [[K6 s. 266]]</p></div></div>
  <p>Con los endoscopios flexibles de fibra óptica, introducidos a mediados de la década de 1950, pudieron verse zonas antes inaccesibles en pacientes despiertos o sedados. [[K6 s. 266]] Los endoscopios rígidos de la generación anterior solo pueden usarse en regiones limitadas y su colocación puede traumatizar al paciente. [[K6 s. 266]]</p>
</section>

<section class="wrap blk ders-sec" id="fk15a-bronkoskop">
  <h2>De la punta del broncoscopio a la pieza de mano</h2>
  <p class="intro">El broncoscopio es un endoscopio diseñado para ver las vías respiratorias. [[K6 s. 267]] Dentro de una funda flexible e impermeable, con un diámetro externo típico de 4–5 mm, discurren juntos los haces de imagen e iluminación y el canal de aspiración. [[K6 s. 267]]</p>
  <div class="viz"><div class="viz-head"><h3>¿Dónde desemboca cada vía en el extremo distal?</h3></div><div data-viz="fk15a_bronkoskop"></div><p class="viz-cap" aria-live="polite"></p></div>
  <ul class="ozet">
    <li><b>Cuerpo.</b> Une el extremo distal con el proximal y mantiene juntos la guía de luz, el haz de imagen y los tubos auxiliares. [[K6 s. 266]] La malla de acero que se usa con frecuencia da rigidez al cuerpo y protege las piezas internas delicadas. [[K6 s. 266]] El protector bucal también resguarda el cuerpo delicado del broncoscopio. [[K6 s. 267]]</li>
    <li><b>Dirección.</b> En algunos endoscopios la parte distal es más flexible. [[K6 s. 266–267]] Al girar la rueda de la pieza de mano, los cables finos que recorren el cuerpo pueden flexionar la punta en una dirección o en dos direcciones perpendiculares entre sí. [[K6 s. 267]] Así, el médico puede cambiar la dirección de la mirada y, por ejemplo, avanzar hacia la rama elegida del árbol bronquial. [[K6 s. 267]]</li>
    <li><b>Visión e intervención.</b> La imagen puede observarse por el ocular o transmitirse a una pantalla con un sistema de vídeo y grabarse. [[K6 s. 267]] La saliva, la mucosidad y los residuos pueden obstruir el campo visual. La aspiración y el lavado mejoran la visibilidad. [[K6 s. 267]] Por el canal de aspiración también pueden introducirse instrumentos especiales, como una pinza de biopsia. [[K6 s. 267]]</li>
    <li><b>Estanqueidad y mantenimiento.</b> La funda externa de plástico biológicamente inerte cierra el cuerpo de forma estanca. [[K6 s. 267]] Así, los líquidos corporales no dañan las piezas internas y el aparato puede limpiarse y esterilizarse tras su uso. [[K6 s. 267]] Entre pacientes, este proceso requiere tiempo y equipo especial. [[K6 s. 267]]</li>
    <li><b>Vida útil y coste.</b> La dificultad técnica de fabricar haces ordenados encarece los endoscopios de fibra óptica. [[K6 s. 267]] Con el uso repetido y la esterilización se forman pequeñas grietas en las fibras y estas se deterioran progresivamente. [[K6 s. 267]] El libro señala que, gracias a los avances en las pequeñas matrices de fotodetectores digitales, esta tecnología empieza a sustituir progresivamente a los endoscopios de fibra óptica. [[K6 s. 267]]</li>
  </ul>
</section>

<section class="wrap blk ders-sec" id="fk15a-p1"><h2>Part I · Verdadero/falso múltiple</h2>
  <p>Valore cada afirmación de forma independiente.</p>
  <div class="viz"><div data-viz="mtf" data-q="fk15a-1"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="fk15a-2"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="fk15a-3"></div></div>
</section>
<section class="wrap blk ders-sec" id="fk15a-p2"><h2>Part II · SOE 2</h2>
  <div class="card soe-soru"><span class="tag basic">Pregunta inicial</span><p><b>Está observando una rama bronquial con un broncoscopio de fibra óptica. Explique el recorrido de la luz desde la lámpara hasta el bronquio y el de la imagen desde el bronquio hasta su ojo. Si el moco obstruye el campo visual, ¿qué canal utiliza?</b></p></div>
  <h3>Esquema de respuesta</h3><ol class="iskelet">
    <li>Cuando la luz llega desde el núcleo de índice alto al revestimiento de índice bajo con un ángulo superior al crítico, avanza por la fibra mediante reflexión interna total. [[K6 s. 263–265]]</li>
    <li>El haz desordenado lleva al bronquio la luz de la lámpara. [[K6 s. 266]] La imagen del bronquio se enfoca en el extremo distal del haz ordenado y, como se conserva la posición relativa de las fibras, vuelve a verse en el ocular. [[K6 s. 266–267]]</li>
    <li>La rueda de la pieza de mano y los cables dirigen el extremo distal hacia la rama elegida. [[K6 s. 267]] La mucosidad se retira por el canal de aspiración y el lavado también mejora la visión. [[K6 s. 267]]</li></ol>
  <div class="cols"><div class="note"><b>Dibuje.</b> Represente a lo largo de una fibra el núcleo y el revestimiento, la normal perpendicular al límite y el rayo con reflexión interna total. [[K6 s. 262–265]] Añada el corte de la punta del broncoscopio y marque las vías de luz, imagen y aspiración. [[K6 s. 266–267]]</div>
  <div class="note plain"><b>Posibles preguntas adicionales</b><ul><li>¿Cómo convierte la membrana metálica de la punta del catéter la presión en un cambio óptico medible? [[K6 s. 265]]</li><li>¿Cuál es la ventaja de este sensor para registrar la onda arterial y qué características limitan su uso? [[K6 s. 266]]</li></ul></div></div>
</section>
<section class="wrap blk ders-sec" id="fk15a-ozet"><h2>Resumen</h2><ul class="ozet">
  <li>En la ley de Snell, la referencia de los ángulos es la normal a la superficie. [[K6 s. 262]] Un rayo que va de un índice alto a uno bajo avanza a lo largo del límite en el ángulo crítico y, con un ángulo de incidencia mayor, se refleja por completo. [[K6 s. 263–264]]</li>
  <li>En la fibra óptica, el revestimiento de vidrio tiene un índice menor que el núcleo y la capa plástica externa protege el revestimiento. [[K6 s. 265]]</li>
  <li>El transductor de la punta del catéter calcula la presión a partir de la intensidad de la luz que regresa de la membrana reflectante. [[K6 s. 265]]</li>
  <li>En el broncoscopio, el haz desordenado ilumina el campo, el haz ordenado transporta la imagen y el canal de aspiración permite aspirar y tomar biopsias. [[K6 s. 266–267]]</li></ul>
  <div data-viz="tamam" data-modul="fizik" data-bolum="15a"></div>
  <nav class="ders-gec" aria-label="Entre lecciones"><a href="#/dersler/fizik/14b">← Ventiladores y modos de ventilación</a><a href="#/dersler/fizik/15b">Siguiente: Ley de Beer, espectros de la hemoglobina, pulsioximetría, NIRS y cooximetría →</a></nav>
</section>`
};
