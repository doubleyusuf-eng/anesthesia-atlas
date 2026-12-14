VERI.sorular = VERI.sorular || {};
VERI.sorular['fk06b-1'] = {
  no: 1, kok: 'Medición de la presión con manguito', kagit: 'Paper A · Física', kaynak: '[[K6 s. 112–115]]',
  onermeler: [
    { t: 'La presión arterial media es la media aritmética de las presiones sistólica y diastólica.', d: false, n: 'Se tiene en cuenta el tiempo que cada presión se mantiene durante el ciclo. [[K6 s. 112]]' },
    { t: 'El primer ruido de golpeteo repetido indica que la sangre empieza a pasar por la arteria braquial en breves intervalos.', d: true, n: 'Cuando la presión del manguito desciende justo por debajo de la sistólica, comienza un flujo intermitente. [[K6 s. 113]]' },
    { t: 'En la oscilometría, la mayor oscilación corresponde a la presión diastólica.', d: false, n: 'La amplitud máxima aparece cuando la presión del manguito es igual a la presión arterial media. [[K6 s. 114]]' },
    { t: 'La fibrilación auricular puede alterar el valor medido con el manguito.', d: true, n: 'La irregularidad del ritmo puede reducir la fiabilidad de la medición. [[K6 s. 114]]' },
    { t: 'La exactitud de la medición de Peñáz aumenta cuando el flujo sanguíneo periférico está alterado.', d: false, n: 'El deterioro de la circulación periférica reduce la exactitud de la medición en el dedo. [[K6 s. 115]]' },
  ],
};
VERI.sorular['fk06b-2'] = {
  no: 2, kok: 'Línea arterial y transductor', kagit: 'Paper A · Física', kaynak: '[[K6 s. 116–118]]',
  onermeler: [
    { t: 'Cuatro galgas extensiométricas unidas a la membrana pueden formar un puente de Wheatstone.', d: true, n: 'Esta red de resistencias permite detectar pequeños cambios de presión. [[K6 s. 116]]' },
    { t: 'Durante la medición normal, el líquido de lavado sale por la punta del catéter.', d: true, n: 'El flujo continuo de 3–5 mL por hora sirve para evitar la formación de coágulos en la punta. [[K6 s. 116]]' },
    { t: 'Cambiar solo la altura del transductor obliga a repetir la puesta a cero electrónica.', d: false, n: 'El efecto de la diferencia de altura dentro de una sala sobre la presión atmosférica es despreciable. [[K6 s. 118]]' },
    { t: 'El gel de silicona proporciona aislamiento eléctrico y transmite la presión al chip.', d: true, n: 'El gel flexible transmite la presión del líquido al chip y aísla la conexión eléctrica de la solución salina. [[K6 s. 116]]' },
    { t: 'Durante la puesta a cero electrónica, el sensor permanece abierto a la presión arterial del paciente.', d: false, n: 'El sensor se abre a la atmósfera a través del líquido y se vuelve a conectar al paciente tras la puesta a cero. [[K6 s. 117–118]]' },
  ],
};
VERI.sorular['fk06b-3'] = {
  no: 3, kok: 'Respuesta dinámica de la onda arterial', kagit: 'Paper A · Física', kaynak: '[[K6 s. 118–119]]',
  onermeler: [
    { t: 'La sobreamortiguación hace que se sobreestime la presión sistólica.', d: false, n: 'La respuesta lenta aplana el pico y hace que se subestime la presión sistólica. [[K6 s. 119]]' },
    { t: 'Una burbuja de aire en el catéter puede absorber parte del cambio de presión.', d: true, n: 'El aire, que es compresible, puede aplanar la onda y aumentar la amortiguación. [[K6 s. 119]]' },
    { t: 'El diafragma tiende a oscilar a su propia frecuencia natural.', d: true, n: 'La masa y la elasticidad del diafragma producen una respuesta similar a la de una masa en el extremo de un muelle. [[K6 s. 118]]' },
    { t: 'La infraamortiguación puede hacer que se subestime la presión diastólica.', d: true, n: 'Las oscilaciones añadidas a la onda real pueden elevar el pico y bajar el valor mínimo. [[K6 s. 119]]' },
    { t: 'Alargar el catéter aumenta la resistencia al flujo y la inercia del líquido.', d: true, n: 'El libro indica que ambas son proporcionales a la longitud del catéter. [[K6 s. 119]]' },
  ],
};

const FK06B_NAV = [
  ['dalga','Onda arterial'], ['dinle','Auscultación'], ['osil','Oscilometría'], ['parmak','Peñáz'],
  ['hat','Línea arterial'], ['sifir','Puesta a cero'], ['sonum','Amortiguación'], ['p1','Part I'], ['p2','Part II'], ['ozet','Resumen'],
];
// Şekil kurulana kadar aynı açıklamalar metin olarak okunabilir.
const FK06B_OKUMA = {
  dalga: [
    'La diferencia vertical entre el pico sistólico y el valle diastólico da la presión de pulso. [[K6 s. 112]]',
    'La línea discontinua muestra la media temporal de la presión durante este ciclo. [[K6 s. 112]]',
    'A partir de la pendiente de la rama ascendente resaltada se puede estimar la fuerza de contracción del miocardio. [[K6 s. 112]]',
    'Del área bajo la onda en un ciclo se puede estimar el índice de volumen sistólico. [[K6 s. 112]]',
  ],
  manson: [
    'Localice las dos piezas que modifican la presión del manguito y la aguja que indica la presión. [[K6 s. 113]]',
    'El manguito colocado en la parte superior del brazo ejerce presión externa sobre la arteria braquial. [[K6 s. 113]]',
    'La presión dentro del manguito puede leerse con un manómetro mecánico de Bourdon o con un manómetro de columna líquida. [[K6 s. 113]]',
    'La pera aumenta la presión del manguito. [[K6 s. 113]]',
    'Liberar aire por la válvula reduce la presión del manguito. [[K6 s. 113]]',
  ],
  ses: [
    'El primer ruido corresponde al flujo intermitente que comienza cuando la presión del manguito desciende por debajo del valor sistólico. [[K6 s. 113]]',
    'Con un flujo sanguíneo bajo se oye un soplo suave. [[K6 s. 113]]',
    'El sonido se hace más nítido a medida que aumenta el flujo. [[K6 s. 113]]',
    'Unos 10 mmHg por encima de la presión diastólica se oye un ruido sordo o soplante. [[K6 s. 113]]',
    'Cuando la presión del manguito queda por debajo de la diastólica, vuelve el flujo laminar y el ruido desaparece. [[K6 s. 113]]',
  ],
  osil: [
    'Por encima de la presión sistólica, el manguito ocluye la arteria. [[K6 s. 113–114]]',
    'Cuando la presión del manguito desciende por debajo del valor sistólico, comienzan pequeñas oscilaciones. [[K6 s. 114]]',
    'La presión del manguito a la que se observan las oscilaciones mayores corresponde a la PAM. [[K6 s. 114]]',
    'Todavía pueden verse oscilaciones en el nivel diastólico. [[K6 s. 114]]',
  ],
  parmak: [
    'Siga el trayecto desde la fuente de luz hasta el detector situado en la cara opuesta del dedo. [[K6 s. 115]]',
    'Un pequeño manguito se enrolla alrededor del dedo y se infla con una bomba. [[K6 s. 115]]',
    'El diodo situado dentro del manguito emite luz infrarroja. [[K6 s. 115]]',
    'Cuando aumenta el volumen de sangre arterial, aumenta la absorción y disminuye la luz que llega al detector. [[K6 s. 115]]',
  ],
  geri: [
    'Cuando aumenta el volumen de sangre en la arteria, se absorbe una mayor parte de la luz y el fotodetector percibe menos luz. [[K6 s. 115]]',
    'Al principio, mientras la bomba infla el manguito, el microprocesador determina el nivel en que la señal óptica del pulso es máxima. [[K6 s. 115]]',
    'Durante la medición, una retroalimentación rápida modifica la presión del manguito para mantener constante el volumen de sangre en la arteria. [[K6 s. 115]]',
  ],
  transduser: [
    'Partiendo de la línea de líquido del lado de la bolsa, localice la palanca de lavado, el sensor y la llave del lado del paciente. [[K6 s. 116–117]]',
    'La solución salina de la bolsa llega al sensor a través de la línea transparente. [[K6 s. 116]]',
    'Al tirar de la palanca se abre la válvula y el catéter puede lavarse con un bolo de solución salina o de solución salina heparinizada. [[K6 s. 116–117]]',
    'El plástico transparente permite detectar las burbujas de aire en el trayecto del líquido. [[K6 s. 116]]',
    'El gel flexible de silicona transmite la presión al chip y aísla la conexión eléctrica de la solución salina. [[K6 s. 116]]',
    'Por esta llave, situada entre el transductor y el catéter, puede extraerse una muestra de sangre arterial. [[K6 s. 116]]',
    'Con el lavado continuo, el líquido sale por la punta del catéter a razón de 3–5 mL por hora. [[K6 s. 116]]',
  ],
  kopru: [
    'Las cuatro galgas extensiométricas unidas a la membrana forman las cuatro ramas resistivas del puente. [[K6 s. 116]]',
    'El aumento de presión flexiona la membrana y cambia la tensión de salida del puente. [[K6 s. 116–117]]',
  ],
  sifir: [
    'Se cierra la vía hacia el paciente de modo que entre el chip y el aire de la sala solo quede líquido. [[K6 s. 117–118]]',
    'El monitor registra la señal del sensor abierto a la atmósfera como el cero de la presión relativa. [[K6 s. 117–118]]',
    'La llave se gira hacia la vía del paciente y el sensor vuelve a detectar la presión arterial. [[K6 s. 116–117]]',
  ],
  sonum: [
    'El objetivo de diseño descrito en el libro es que el sistema reproduzca fielmente la onda arterial en el monitor. [[K6 s. 119]]',
    'Las oscilaciones adicionales pueden elevar el pico sistólico y reducir el valle diastólico. [[K6 s. 119]]',
    'La respuesta lenta aplana el pico, eleva el valle y suaviza la onda. [[K6 s. 119]]',
  ],
};
const fk06bSekil = (ad, baslik, alt = '') => `<div class="viz"><div class="viz-head"><h3>${baslik}</h3></div><div data-viz="fk06b_${ad}">${(FK06B_OKUMA[ad] || []).map(metin => '<p>'+metin+'</p>').join('')}</div><p class="viz-cap" aria-live="polite"></p>${alt ? '<p class="viz-foot">'+alt+'</p>' : ''}</div>`;
SAYFALAR['dersler/fizik/06b'] = {
  grup: 'dersler', eyebrow: 'Física · Capítulo 6 · Lección 06b', baslik: 'Presión arterial: medición no invasiva e invasiva',
  lede: 'Al desinflar el manguito, ¿qué señal indica la presión sistólica y cuál la presión media? Cuando pasa a la cánula arterial, ¿hasta qué punto puede fiarse de la forma de la onda en el monitor?',
  html: `<nav class="wrap ders-nav" aria-label="En esta lección">${FK06B_NAV.map(([id,ad],i)=>`<button type="button" data-scroll="fk06b-${id}"><span>${String(i+1).padStart(2,'0')}</span>${ad}</button>`).join('')}</nav>
<section class="wrap blk ders-sec" id="fk06b-dalga">
<h2>¿Qué se lee en la onda arterial?</h2>
<p class="intro">La contracción intermitente del miocardio ventricular genera la presión que impulsa la sangre por la circulación. [[K6 s. 112]]</p>
${fk06bSekil('dalga','Lea un ciclo cardiaco','La onda es esquemática y su forma puede variar de un paciente a otro. [[K6 s. 112]]')}
<ul><li><b>Presión.</b> De los valores máximo y mínimo de la onda se obtienen las presiones sistólica y diastólica, y de su diferencia, la presión de pulso. [[K6 s. 112]]</li>
<li><b>Tiempo.</b> La presión arterial media (PAM) es la media temporal de la presión durante un ciclo cardiaco. [[K6 s. 112]] Como la diástole dura más, la PAM suele estar algo más cerca de la presión diastólica. [[K6 s. 112]]</li>
<li><b>Función cardiaca.</b> El registro arterial muestra la frecuencia cardiaca y algunas arritmias que pueden reconocerse por la forma y el tamaño de las ondas. [[K6 s. 112]] La pendiente de la rama ascendente ayuda a estimar la fuerza de contracción del miocardio, y el área bajo la curva, el índice de volumen sistólico. [[K6 s. 112]]</li>
<li><b>Unidad.</b> La presión arterial se mide por lo general en mmHg, mientras que la presión venosa central a veces se expresa por convención en cmH₂O. [[K6 s. 113]]</li></ul></section>

<section class="wrap blk ders-sec" id="fk06b-dinle"><h2>Auscultación y ruidos de Korotkoff</h2>
<p class="intro">Cuando la presión del manguito del brazo supera la presión sistólica, la arteria braquial se cierra y el flujo sanguíneo se interrumpe. [[K6 s. 113]]</p>
${fk06bSekil('manson','Partes de un esfigmomanómetro manual')}
<p>Al desinflar el manguito, escuche con un estetoscopio sobre la fosa antecubital. [[K6 s. 113]] Cuando la presión generada por el ventrículo izquierdo supera la del manguito, la sangre pasa en impulsos breves, y el flujo turbulento que se interrumpe y se reinicia produce ruido. [[K6 s. 113]] El médico ruso Nikolái Korotkoff dividió estos ruidos en cinco fases. [[K6 s. 113]]</p>
${fk06bSekil('ses','Cinco fases al desinflar el manguito','La luz del vaso y las vías de flujo son esquemáticas. [[K6 s. 113]]')}
<ol><li><b>Golpeteo nítido y repetido.</b> Los primeros impulsos breves de flujo marcan la presión sistólica. [[K6 s. 113]]</li>
<li><b>Soplo suave.</b> El flujo sanguíneo aún es bajo. [[K6 s. 113]]</li>
<li><b>Sonido claro y nítido.</b> El flujo sanguíneo ha aumentado. [[K6 s. 113]]</li>
<li><b>Golpe sordo o soplo.</b> Se oye aproximadamente 10 mmHg por encima de la presión diastólica. [[K6 s. 113]]</li>
<li><b>Silencio.</b> Cuando la presión del manguito desciende por debajo de la diastólica, se restablece un flujo laminar estable. [[K6 s. 113]]</li></ol>
<h3>Cuando el resultado de la medición es inesperado</h3>
<ul><li><b>Elección del manguito.</b> El libro indica que el manguito debe ser algo mayor que el diámetro del brazo, que el tamaño estándar de adulto se ajusta a un perímetro braquial de 25–35 cm y que existen otros tamaños. [[K6 s. 113–114]]</li>
<li><b>Ritmo y presión externa.</b> En los valores extremos la lectura es menos fiable. [[K6 s. 114]] La fibrilación auricular, la compresión del manguito por el equipo o el hecho de que el cirujano se apoye en el manguito mientras se infla pueden alterarla. [[K6 s. 114]]</li>
<li><b>Altura.</b> La arteria braquial, el esfigmomanómetro y el corazón deben estar al mismo nivel horizontal. [[K6 s. 114]] Como la presión hidrostática en la arteria cambia con el nivel de medición, la diferencia entre niveles se refleja tanto en la lectura sistólica como en la diastólica. [[K6 s. 114]]</li>
<li><b>Seguridad del paciente.</b> Los daños por el inflado y el desinflado son raros, pero se han descrito hematomas, hemorragias petequiales y parálisis del nervio cubital. [[K6 s. 114]]</li></ul>
<div class="card"><h3>Ejemplo del libro · Del nivel del corazón al nivel de la cabeza</h3><p>Llamemos <i>S</i> a la lectura sistólica y <i>D</i> a la diastólica al nivel del corazón, y expresemos ambas en mmHg. [[K6 s. 114]] Con la diferencia de altura del ejemplo del libro, las lecturas a nivel de la cabeza son aproximadamente <i>S</i> − 35 mmHg y <i>D</i> − 35 mmHg. [[K6 s. 114]] Esos 35 mmHg representan la diferencia hidrostática entre las dos posiciones del ejemplo. [[K6 s. 114]]</p></div>
<div class="note plain"><b>Nota del Atlas.</b> El libro afirma que un manguito grande puede dar un valor alto y uno pequeño, un valor bajo. [[K6 s. 114]] En realidad, un manguito demasiado pequeño puede sobreestimar la presión y uno demasiado grande puede subestimarla. [[K6 s. 114]]</div></section>

<section class="wrap blk ders-sec" id="fk06b-osil"><h2>Medición intermitente por oscilometría</h2>
<p class="intro">El oscilómetro mide el cambio de las oscilaciones producidas por el pulso, sobre todo en las arterias de las extremidades, y la mayoría de los aparatos de presión arterial no invasiva se basan en este principio. [[K6 s. 114]]</p>
${fk06bSekil('osil','Siga la amplitud de las oscilaciones al desinflar el manguito','El dibujo amplía de forma esquemática las pequeñas oscilaciones superpuestas a la presión del manguito para hacerlas visibles. [[K6 s. 114]]')}
<ul><li><b>De dos manguitos a uno.</b> En el oscilotonómetro descrito por von Recklinghausen en 1931, el manguito proximal ocluía la arteria. [[K6 s. 114]] Las oscilaciones del flujo pulsátil bajo el manguito proximal podían seguirse en la aguja de un manómetro sensible conectado al manguito distal. [[K6 s. 114]] El aparato electrónico moderno realiza la oclusión y la medición con un solo manguito y puede programarse a intervalos fijos. [[K6 s. 114]]</li>
<li><b>Ciclo de medición.</b> El microprocesador infla el manguito con una bomba de aire y la válvula de descarga lo desinfla lentamente. [[K6 s. 114]] El sensor detecta a la vez la presión del manguito y las oscilaciones superpuestas a ella. [[K6 s. 114]]</li>
<li><b>Tres referencias.</b> Las oscilaciones empiezan justo por debajo de la presión sistólica, alcanzan su mayor amplitud al nivel de la PAM y no desaparecen justo al alcanzar la presión diastólica. [[K6 s. 114]] El libro indica que la presión diastólica se calcula y que el resultado se muestra en la pantalla numérica de la parte frontal del monitor. [[K6 s. 114]]</li>
<li><b>Límite de tiempo y de exactitud.</b> Como cada medición lleva tiempo, el seguimiento es discontinuo y la mayoría de los monitores no pueden medir con más frecuencia que cada 30 segundos. [[K6 s. 114–115]] Los errores debidos al manguito también se aplican aquí, y la exactitud es menor que la de la medición invasiva con catéter arterial. [[K6 s. 115]]</li></ul>
<div class="card"><h3>Cálculo con la ecuación 6.7</h3>
<p><b>PAM ≈ <i>D</i> + (<i>S</i> − <i>D</i>) / 3</b>, donde <i>S</i> es la presión sistólica y <i>D</i> la diastólica, y las tres presiones están en mmHg. [[K6 s. 114]]</p>
<p>Para hallar la presión de pulso, reste el valor diastólico del sistólico, y sume a la presión diastólica un tercio de la diferencia. [[K6 s. 114]] Por ejemplo, si en el control deslizante se eligen 125 mmHg de sistólica y 75 mmHg de diastólica, la diferencia es de 50 mmHg y la PAM aproximada es 75 + 50/3 ≈ 91,7 mmHg. [[K6 s. 112]] [[K6 s. 114]] Si se conocen la PAM y la presión sistólica, la misma relación aproximada puede reordenarse como <i>D</i> ≈ (3 × PAM − <i>S</i>) / 2. [[K6 s. 114]]</p></div>
${fk06bSekil('baginti','Mantenga una presión constante y cambie la otra','Los controles deslizantes permiten seleccionar presiones de ejemplo. La recta se calcula con la ecuación 6.7. [[K6 s. 112]] [[K6 s. 114]]')}
<div class="note plain"><b>Nota del Atlas.</b> El libro da una relación para el cálculo de la presión diastólica. [[K6 s. 114]] Se trata de una relación aproximada para la PAM, y el método con que los aparatos estiman las presiones sistólica y diastólica puede variar según el fabricante. [[K6 s. 114]]</div></section>

<section class="wrap blk ders-sec" id="fk06b-parmak"><h2>Monitorización continua en el dedo con la técnica de Peñáz</h2>
<p class="intro">Finapres, cuyo principio es similar al de la oscilometría, comunica la presión en cada latido o, al menos, cada pocos segundos, mediante el método de fijación del volumen de Peñáz. [[K6 s. 115]]</p>
${fk06bSekil('parmak','Trayecto de la luz en el manguito del dedo')}
${fk06bSekil('geri','Retroalimentación de la señal luminosa a la presión del manguito','Compare el calibre de la arteria en el corte transversal con las variaciones de la intensidad de luz que llega al detector y de la presión del manguito en los trazados. Las amplitudes se muestran en valores relativos. [[K6 s. 115]]')}
<ol><li><b>Detectar el volumen.</b> La fuente de luz infrarroja y el fotodetector situados dentro del pequeño manguito sustituyen al sensor de presión. [[K6 s. 115]] Cuando las arterias contienen más sangre, se absorbe más luz y llega menos luz al detector. [[K6 s. 115]]</li>
<li><b>Hallar el nivel de partida.</b> Mientras infla el manguito mediante la bomba, el microprocesador monitoriza la señal fotopletismográfica del pulso y determina el nivel de la presión arterial media a partir de la señal máxima. [[K6 s. 115]]</li>
<li><b>Fijar el volumen.</b> Una retroalimentación rápida modifica la presión del manguito para mantener constante el volumen de sangre en la arteria. [[K6 s. 115]]</li></ol>
<div class="note plain"><b>Nota del Atlas.</b> El libro define en esta etapa la presión del manguito como aproximadamente la PAM. [[K6 s. 115]] Lo correcto es que, mientras el volumen se mantiene constante, la presión cambiante del manguito sigue la onda de presión arterial. [[K6 s. 115]]</div>
<p>El método se considera exacto con circulación normal y vasodilatación, pero su exactitud disminuye en la hipotensión o en las alteraciones del flujo periférico. [[K6 s. 115]] Incluso en el mismo paciente, pequeños cambios en la posición o en el grado de ajuste del manguito del dedo pueden modificar claramente la lectura, lo que limita su uso clínico. [[K6 s. 115]]</p></section>

<section class="wrap blk ders-sec" id="fk06b-hat"><h2>Línea arterial y transductor de presión</h2>
<p class="intro">La presión en la cánula arterial se mide directamente al transmitirse por un catéter lleno de líquido hasta el transductor externo. [[K6 s. 116]] Los transductores intravasculares se usan hoy raramente por su elevado coste y su complejidad. [[K6 s. 116]]</p>
${fk06bSekil('transduser','De la palanca de lavado a la llave de toma de muestras')}
<ul><li><b>Trayecto de la presión.</b> En un sistema lleno de solución salina heparinizada, la presión procedente de la cánula mueve la membrana. [[K6 s. 116]] Cuatro finas galgas extensiométricas semiconductoras adheridas a la membrana forman el puente de resistencias de Wheatstone, capaz de medir pequeños cambios de presión. [[K6 s. 116]]</li></ul>
${fk06bSekil('kopru','¿Cómo se convierte el movimiento de la membrana en una señal eléctrica?','El movimiento de la membrana y la red de resistencias son esquemáticos. [[K6 s. 116–117]]')}
<ul>
<li><b>Nivel.</b> Para reducir el efecto de la presión hidrostática en el catéter, coloque el transductor lo más cerca posible del nivel de la cánula y el catéter, del nivel del corazón. [[K6 s. 116]]</li>
<li><b>Lavado y toma de muestras.</b> La solución salina o salina heparinizada de la bolsa pasa por la línea transparente a través del sensor y sale por la punta del catéter a razón de 3–5 mL por hora, evitando la coagulación en la punta. [[K6 s. 116]] Por la llave de tres vías situada entre el transductor y el catéter puede extraerse sangre arterial. [[K6 s. 116]] Tras tomar la muestra, tirar de la palanca abre la válvula de lavado y permite administrar un bolo rápido de líquido. [[K6 s. 116–117]]</li>
<li><b>Seguridad visual y eléctrica.</b> El cuerpo de plástico transparente facilita ver las burbujas de aire. [[K6 s. 116]] El gel flexible de elastómero de silicona transmite la presión del líquido al chip de silicio y aísla la conexión eléctrica de la solución salina. [[K6 s. 116]] Así protege al paciente de una descarga eléctrica procedente del sensor y al chip de la elevada corriente de la desfibrilación. [[K6 s. 116]]</li>
<li><b>Un solo uso.</b> El transductor y el catéter son frágiles y tienen altas tasas de fallo. [[K6 s. 116]] Al fabricarse de un solo uso, se elimina además el riesgo de contaminación cruzada entre pacientes con estos dispositivos. [[K6 s. 116]]</li></ul></section>

<section class="wrap blk ders-sec" id="fk06b-sifir"><h2>Nivelación y puesta a cero electrónica</h2>
<p class="intro">La presión arterial es una presión relativa y, como las demás presiones del organismo, se mide respecto a la presión atmosférica. [[K6 s. 118]]</p>
${fk06bSekil('sifir','¿Qué vía de la llave está abierta?')}
<p>Los sensores se fabrican de modo que el mismo aumento de presión produzca un aumento similar de la tensión del puente, pero sus resistencias a presión cero pueden diferir claramente. [[K6 s. 117]] Por eso hay que determinar el cero de cada sensor antes de usarlo. [[K6 s. 117]]</p>
<ol><li>Abra a la atmósfera la llave situada junto al chip y cierre la vía del paciente: entre el chip y el aire de la sala solo queda líquido. [[K6 s. 117–118]]</li>
<li>Active el control de puesta a cero del monitor y registre la presión atmosférica detectada en ese momento como el cero de la presión relativa. [[K6 s. 117–118]]</li>
<li>Vuelva a abrir la llave hacia el paciente. [[K6 s. 117]]</li></ol>
<p>Cuando cambia la altura del transductor, vuelva a considerar el nivel de la cánula por el efecto hidrostático de la columna de líquido. [[K6 s. 116]] La presión atmosférica disminuye lentamente con la altitud, y en una planta de hospitalización o en un quirófano la diferencia entre el suelo y el techo es despreciable. [[K6 s. 118]] Por tanto, este cambio de altura por sí solo no exige repetir la puesta a cero electrónica. [[K6 s. 118]]</p></section>

<section class="wrap blk ders-sec" id="fk06b-sonum"><h2>¿Por qué se distorsiona la forma de la onda?</h2>
<p class="intro">El cambio de presión en la arteria mueve ligeramente la solución salina del catéter, y el líquido mueve el diafragma del sensor. [[K6 s. 118]] El diafragma, que tiene masa y elasticidad, tiende a oscilar a su frecuencia natural, como una masa en el extremo de un muelle. [[K6 s. 118]]</p>
${fk06bSekil('sonum','Mida la misma onda arterial con tres sistemas','La línea discontinua muestra la presión en la arteria y la línea de color, de forma esquemática, la respuesta del sensor. [[K6 s. 118–119]]')}
<p>La resistencia al flujo y la inercia del líquido amortiguan en cierta medida la oscilación. [[K6 s. 118]] Por las propiedades físicas del catéter y del sensor, la presión registrada puede no coincidir con la presión arterial real en cada instante del ciclo. [[K6 s. 118]]</p>
<ul><li><b>Infraamortiguación.</b> Las oscilaciones de alta frecuencia del diafragma se superponen a la onda. [[K6 s. 119]] Puede sobreestimarse la presión sistólica y subestimarse la diastólica, mientras que la presión media se ve menos afectada. [[K6 s. 119]]</li>
<li><b>Sobreamortiguación.</b> La respuesta lenta aplana la onda y reduce su amplitud. [[K6 s. 119]] Subestimar la presión sistólica y sobreestimar la diastólica puede conducir a un error clínico grave. [[K6 s. 119]]</li>
<li><b>¿Qué buscar en la línea?</b> En un catéter demasiado largo, la resistencia y la inercia de la solución salina aumentan en proporción a la longitud, y en uno demasiado fino aumenta la resistencia al flujo. [[K6 s. 119]] Una burbuja de aire compresible puede absorber parte del cambio de presión, reducir la transmisión y aumentar claramente la amortiguación. [[K6 s. 119]]</li>
<li><b>Objetivo de diseño.</b> En la medición clínica y en la investigación fisiológica es importante registrar la onda con exactitud. [[K6 s. 118]] El libro indica que el catéter y el transductor se diseñan con amortiguación crítica para mostrar la onda en el monitor con la mayor fidelidad posible. [[K6 s. 119]]</li></ul></section>

<section class="wrap blk ders-sec" id="fk06b-p1"><h2>Part I · Verdadero/falso múltiple</h2><p>Valore cada afirmación por separado.</p>
<div class="viz"><div data-viz="mtf" data-q="fk06b-1"></div></div>
<div class="viz"><div data-viz="mtf" data-q="fk06b-2"></div></div>
<div class="viz"><div data-viz="mtf" data-q="fk06b-3"></div></div></section>
<section class="wrap blk ders-sec" id="fk06b-p2"><h2>Part II · SOE 2</h2>
<div class="card soe-soru"><span class="tag basic">Pregunta inicial</span><p>Durante una intervención ha pasado del manguito oscilométrico a la línea arterial. El pico del trazado arterial está aplanado y el valor sistólico es menor de lo esperado. ¿Qué factores físicos y qué pasos de la medición comprueba?</p></div>
<h3>Esquema de respuesta</h3><ol class="iskelet"><li>La presión del manguito a la que las oscilaciones son máximas da la PAM, y la medición es intermitente. [[K6 s. 114–115]]</li>
<li>Describa el trayecto del líquido desde la cánula hasta la membrana y la altura del transductor respecto a la cánula y al corazón. [[K6 s. 116]]</li>
<li>Abra el chip a la atmósfera a través del líquido, ponga el monitor a cero y después abra la vía del paciente. [[K6 s. 117–118]]</li>
<li>Un pico aplanado y una presión de pulso estrechada sugieren sobreamortiguación. [[K6 s. 119]] Compruebe si hay burbujas de aire y evalúe la longitud y el calibre del catéter. [[K6 s. 119]]</li></ol>
<div class="note"><b>Dibuje.</b> En el mismo eje temporal, dibuje la onda real, la onda aplanada por sobreamortiguación y la onda con oscilaciones superpuestas por infraamortiguación. [[K6 s. 119]]</div>
<div class="note plain"><b>Preguntas adicionales.</b> ¿Dónde se encuentra la llave de toma de muestras? [[K6 s. 116]] ¿Por qué cambiar solo la altura del transductor no modifica el cero electrónico? [[K6 s. 118]] ¿Qué defecto de amortiguación puede hacer que se sobreestime la presión sistólica? [[K6 s. 119]]</div></section>
<section class="wrap blk ders-sec" id="fk06b-ozet"><h2>Resumen</h2><ul class="ozet">
<li>El primer ruido de Korotkoff marca la presión sistólica y la desaparición del ruido, la diastólica. [[K6 s. 113]]</li>
<li>En la oscilometría, la mayor amplitud señala la PAM, y en el método de Peñáz una retroalimentación rápida mantiene constante el volumen de sangre de la arteria del dedo. [[K6 s. 114–115]]</li>
<li>En la línea arterial, la atmósfera determina el cero electrónico, y la diferencia de nivel entre la cánula y el transductor puede causar un error hidrostático. [[K6 s. 116–118]]</li>
<li>La infraamortiguación hace la onda más puntiaguda, mientras que la sobreamortiguación reduce la diferencia entre el pico y el valle. [[K6 s. 119]]</li></ul>
<p>Los instrumentos de medición de la lección anterior se basan en el mismo concepto de referencia: la presión relativa se obtiene restando la presión de referencia a la presión absoluta. [[K6 s. 119]] El manómetro y el manómetro de Bourdon pueden medir presión relativa, y el barómetro es un manómetro específico para la presión atmosférica. [[K6 s. 120]] Las válvulas reguladoras de presión se fabrican para diversas aplicaciones con diafragmas cargados por muelle. [[K6 s. 120]]</p>
<div data-viz="tamam" data-modul="fizik" data-bolum="06b"></div>
<nav class="ders-gec" aria-label="Entre lecciones"><a href="#/dersler/fizik/06a">← Presión absoluta y relativa, manómetros, válvulas de presión y efecto sifón</a><a href="#/dersler/fizik/07">Siguiente: Humedad, humidificación y nebulizadores →</a></nav></section>`,
};
