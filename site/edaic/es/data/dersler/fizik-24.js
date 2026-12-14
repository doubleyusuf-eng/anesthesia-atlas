VERI.sorular = VERI.sorular || {};
VERI.sorular['fk24-1'] = {
  no: 1, kok: 'Niveles de energía y amplificación de la luz', kagit: 'Paper A · Física', kaynak: '[[K6 s. 394–398]]',
  onermeler: [
    { t: 'El estado fundamental es el nivel de energía más alto en el que puede encontrarse un electrón.', d: false, n: 'El estado fundamental es el nivel de energía más bajo permitido. [[K6 s. 394]]' },
    { t: 'El momento de la emisión espontánea está determinado de antemano para cada electrón excitado.', d: false, n: 'Se puede estimar el orden de magnitud del tiempo de vida del estado excitado. No se sabe con exactitud cuándo se producirá la transición de un electrón concreto. [[K6 s. 396]]' },
    { t: 'En la emisión estimulada, el nuevo fotón está en fase con el fotón incidente.', d: true, n: 'La emisión desencadenada por el fotón que pasa deja a los dos fotones en fase. [[K6 s. 397]]' },
    { t: 'En la inversión de población, la mayoría de los electrones está en el estado fundamental.', d: false, n: 'Con un gran aporte de energía, los electrones ascienden más rápido de lo que regresan y la mayoría se encuentra en los niveles superiores. [[K6 s. 397]]' },
    { t: 'El espejo parcialmente reflectante del tubo láser deja salir una parte de la luz.', d: true, n: 'Una parte de los fotones que van y vienen en el interior atraviesa este espejo y forma el haz. [[K6 s. 395]]' }
  ]
};
VERI.sorular['fk24-2'] = {
  no: 2, kok: 'Longitud de onda y aplicación quirúrgica', kagit: 'Paper A · Física', kaynak: '[[K6 s. 398–399]]',
  onermeler: [
    { t: 'El cristalino enfoca en la retina la luz del láser de iones de argón.', d: true, n: 'El enfoque de la luz visible azul-verdosa en la retina se emplea en la reparación del desprendimiento de retina. [[K6 s. 398–399]]' },
    { t: 'La luz del Nd:YAG se absorbe poco en el tejido.', d: true, n: 'El calor que produce esta luz se reparte en un volumen amplio y permite la coagulación. [[K6 s. 399]]' },
    { t: 'El láser excímero de XeF remodela la córnea con luz infrarroja.', d: false, n: 'El láser de gas XeF emite luz ultravioleta para tratar la córnea con precisión. [[K6 s. 398]]' },
    { t: 'La luz del láser de Ho:YAG puede conducirse hasta el campo quirúrgico mediante una fibra óptica de vidrio.', d: true, n: 'La fibra de vidrio transmite la luz infrarroja del láser de YAG con holmio. [[K6 s. 399]]' },
    { t: 'El efecto de corte del láser de CO₂ se basa en la escasa absorción de su luz en el tejido.', d: false, n: 'La fuerte absorción en el tejido produce vaporización y ablación en el foco. [[K6 s. 398]]' }
  ]
};
VERI.sorular['fk24-3'] = {
  no: 3, kok: 'Seguridad en el quirófano con láser', kagit: 'Paper A · Física', kaynak: '[[K6 s. 399–401]]',
  onermeler: [
    { t: 'La protección que ofrece el parpadeo en la clase 2 también se aplica a los haces invisibles.', d: false, n: 'Esta clase, basada en la respuesta de aversión, solo es válida para los haces visibles. [[K6 s. 400]]' },
    { t: 'Mirar el haz reflejado de un láser de clase 3B puede causar lesión ocular.', d: true, n: 'Según el libro, es probable que se produzca una lesión ocular tanto al mirar el haz directo como al mirar el reflejado. [[K6 s. 400]]' },
    { t: 'El cristal de las gafas protectoras se elige según la longitud de onda del láser.', d: true, n: 'Las longitudes de onda que absorben los materiales de las lentes son distintas. [[K6 s. 399]]' },
    { t: 'Los instrumentos quirúrgicos brillantes pueden reflejar el haz.', d: true, n: 'Por ello, en la cirugía con láser suelen usarse instrumentos de superficie mate. [[K6 s. 400]]' },
    { t: 'En presencia de oxígeno, algunos materiales que normalmente no arden pueden inflamarse con el haz láser.', d: true, n: 'Durante la oxigenoterapia se tiene en cuenta el riesgo de combustión de los materiales expuestos al haz. [[K6 s. 400]]' }
  ]
};

const FK24_NAV = [['enerji','Niveles de energía'],['emisyon','Multiplicación de fotones'],['tup','Tubo láser'],['doku','Tejido y pulsos'],['risk','Seguridad'],['p1','Part I'],['p2','Part II'],['ozet','Resumen']];
SAYFALAR['dersler/fizik/24'] = {
  grup: 'dersler', eyebrow: 'Física · Capítulo 24', baslik: 'Láseres',
  lede: 'Un fotón puede hacer que un átomo excitado emita un segundo fotón en fase con él. [[K6 s. 397]] La repetición de este fenómeno dentro del tubo da lugar a un haz de luz estrecho que puede enfocarse en un punto del tejido. [[K6 s. 395–398]]',
  html: `
<nav class="wrap ders-nav" aria-label="En esta lección">${FK24_NAV.map(([id, ad]) => `<button type="button" data-scroll="fk24-${id}">${ad}</button>`).join('')}</nav>
<section class="wrap blk ders-sec" id="fk24-enerji">
  <h2>La diferencia entre dos niveles de energía</h2>
  <p>La energía del fotón que puede absorber un átomo la determina la diferencia entre el escalón al que subirá el electrón y aquel en el que se encuentra. [[K6 s. 394–396]]</p>
  <div class="viz"><div class="viz-head"><h3>Cambie la longitud de onda y observe la diferencia de energía</h3></div><div data-viz="fk24_enerji"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">El control deslizante usa el intervalo de longitudes de onda indicado para los láseres de colorante. [[K6 s. 398]] En la curva, la energía del fotón a 380 nm se toma como 100%. [[K6 s. 396]]</p></div>
  <p>Quien trepa por una cuerda puede detenerse a cualquier altura, mientras que en una escalera solo puede pisar un peldaño. [[K6 s. 393–394]] Del mismo modo, un electrón de un átomo o una molécula solo puede ocupar determinados niveles de energía. [[K6 s. 394]] En el modelo de Rutherford–Bohr, estos niveles discretos corresponden a las capas de electrones alrededor del núcleo. [[K6 s. 394]]</p>
  <ul><li><b>Absorción.</b> El nivel más bajo es el estado fundamental (<i>E</i><sub>1</sub>), y el <i>E</i><sub>2</sub>, situado más arriba, es el estado excitado. [[K6 s. 394–395]] La energía absorbida en la transición es <b>Δ<i>E</i> = <i>E</i><sub>2</sub> − <i>E</i><sub>1</sub></b>. [[K6 s. 395]] Además de la luz, el calor y la carga eléctrica también pueden excitar al átomo. [[K6 s. 395]]</li>
  <li><b>Emisión.</b> Cuando el electrón regresa al nivel inferior, la misma diferencia de energía se libera como un fotón, es decir, como un paquete de energía electromagnética. [[K6 s. 394–396]] Cuanto mayor es la diferencia, más corta es la longitud de onda del fotón emitido, en proporción inversa. [[K6 s. 396]]</li></ul>
  <div class="note"><b>Lea la figura.</b> Lleve primero el control deslizante a 380 nm y después al otro extremo del intervalo del láser de colorante, 1,0 µm. [[K6 s. 398]] A la izquierda, siga la línea inferior como nivel de partida. Mientras las dos líneas se acercan, las crestas de la onda de la derecha se alejan entre sí. [[K6 s. 396]] La figura compara transiciones de energías diferentes. [[K6 s. 394–396]] Para dos niveles concretos de un mismo átomo, la energía que transporta el fotón debe coincidir con la diferencia entre ambos niveles. [[K6 s. 395–396]]</div>
  <details class="card"><summary>¿Cómo se sigue la pista de la energía cuando el electrón regresa al nivel inferior?</summary><p>Lea primero las líneas de partida y de llegada de la transición. Si el electrón parte de un nivel superior, la diferencia entre niveles es la energía que transporta el fotón que se aleja del átomo. [[K6 s. 394–396]] Si la flecha se dibuja en sentido contrario, la misma diferencia corresponde a la energía que el átomo debe recibir del exterior. [[K6 s. 395–396]]</p></details>
</section>
<section class="wrap blk ders-sec" id="fk24-emisyon">
  <h2>¿Cómo se convierte un fotón en dos?</h2>
  <p>El electrón excitado puede descender espontáneamente al nivel inferior, o bien un fotón de energía adecuada que pase a su lado puede desencadenar esa transición. [[K6 s. 396–397]]</p>
  <div class="viz"><div class="viz-head"><h3>Compare el fotón incidente con los fotones salientes</h3></div><div data-viz="fk24_emisyon"></div><p class="viz-cap" aria-live="polite"></p></div>
  <div class="cols"><div class="card"><h3>Emisión espontánea</h3><p>No se sabe exactamente cuándo volverá el electrón al nivel inferior. El tiempo de vida del estado excitado es del orden de 10<sup>−10</sup> s. [[K6 s. 396]] Los fotones emitidos por muchos electrones que pasan entre los mismos dos niveles tienen la misma longitud de onda, pero sus tiempos y direcciones de salida son aleatorios. [[K6 s. 396]] La formación de luz en un tubo fluorescente es, a grandes rasgos, similar. [[K6 s. 396–397]]</p></div>
  <div class="card"><h3>Emisión estimulada</h3><p>El campo eléctrico oscilante del fotón incidente hace vibrar ligeramente los electrones cargados del átomo y facilita el descenso del electrón excitado al nivel inferior. [[K6 s. 397]] El fotón emitido durante la transición y el fotón incidente viajan con la misma longitud de onda, en fase y en la misma dirección. [[K6 s. 397–398]]</p></div></div>
  <p><b>Inversión de población.</b> En condiciones habituales, los electrones pasan la mayor parte del tiempo en el estado fundamental o en niveles de baja energía. [[K6 s. 397]] Si se aporta al medio suficiente luz, calor o carga eléctrica, los electrones ascienden a los niveles superiores más rápido de lo que regresan espontáneamente. [[K6 s. 397]] Cuando los que están en niveles superiores pasan a ser mayoría, un fotón de energía adecuada puede iniciar la emisión de un nuevo fotón. [[K6 s. 397]] Los nuevos fotones desencadenan a su vez la emisión en otros átomos y la luz se multiplica como una avalancha. [[K6 s. 397–398]]</p>
  <div class="note"><b>¿Qué contar en los dos modos?</b> Cuente primero solo el fotón que sale del átomo. En ambos modos el electrón desciende una vez y en esa transición se emite un fotón. [[K6 s. 396–397]] Después cuente todos los fotones que abandonan el medio. En la emisión estimulada, el fotón que inició la transición acompaña al fotón emitido por el átomo, de modo que un suceso que comienza con un fotón termina con dos. [[K6 s. 397]]</div>
  <p>Para comprender el orden del haz, valore por separado la longitud de onda y la fase. [[K6 s. 396–398]] Los átomos que realizan espontáneamente la misma transición también pueden emitir luz de una sola longitud de onda. [[K6 s. 396]] En la emisión estimulada, los fotones tienen la misma longitud de onda, están en fase y se propagan en la misma dirección. [[K6 s. 397–398]] Al seguir de izquierda a derecha las crestas de las dos ondas de la figura, observará que se mantienen alineadas, lo que indica que las ondas están en fase. [[K6 s. 397–398]]</p>
  <details class="card"><summary>¿Cómo puede producirse la inversión mientras continúa la emisión espontánea?</summary><p>No es necesario saber cuándo regresará un electrón concreto. [[K6 s. 396–397]] Compare los que ascienden a los niveles superiores con los que regresan espontáneamente en el mismo tiempo. [[K6 s. 397]] Si el aporte de energía acelera lo suficiente las transiciones ascendentes, la mayoría de los electrones puede encontrarse en los niveles superiores y el medio puede amplificar la luz. [[K6 s. 397]]</p></details>
</section>
<section class="wrap blk ders-sec" id="fk24-tup">
  <h2>El medio activo entre los espejos</h2>
  <p>El láser es un amplificador de luz que, a partir de pocos fotones iniciales, produce un haz de alta energía. [[K6 s. 394]]</p>
  <div class="viz"><div class="viz-head"><h3>Encuentre la salida del haz en un láser de gas</h3></div><div data-viz="fk24_tup"></div><p class="viz-cap" aria-live="polite"></p></div>
  <p><i>Laser</i> procede de las iniciales del inglés <i>light amplification by stimulated emission of radiation</i> y expresa la amplificación de la luz por emisión estimulada. [[K6 s. 393]] Según la definición del libro, el láser produce un haz de luz controlado, continuo, monocromático y coherente. [[K6 s. 393]] En la práctica, la salida puede ser continua o pulsada. [[K6 s. 399]]</p>
  <ul><li><b>Aportar la energía.</b> El medio activo puede ser un gas, un sólido o un líquido. [[K6 s. 394]] En el láser de gas se aplica una corriente eléctrica en los dos extremos del tubo, mientras que a los medios sólidos y líquidos se les aplica luz intensa. [[K6 s. 394–395]]</li>
  <li><b>Multiplicar la luz.</b> Los espejos en los dos extremos del tubo hacen pasar los fotones una y otra vez por el medio activo, y en cada paso pueden desencadenarse nuevas emisiones. [[K6 s. 395–397]]</li>
  <li><b>Obtener la salida.</b> La luz que atraviesa el espejo parcialmente reflectante tiene una sola longitud de onda (monocromática), avanza en la misma dirección como un haz fino (colimado) y sus fotones están en fase (coherente). [[K6 s. 398]] Este haz se enfoca donde lo requiera la aplicación. [[K6 s. 395]]</li></ul>
  <p>Cuando el físico estadounidense Theodore Maiman desarrolló el láser en 1960, no se le veía un uso claro. [[K6 s. 393]] En pocos años se abrió paso en la ciencia y la ingeniería, y a principios de la década de 1970 ya se utilizaba también en cirugía. [[K6 s. 393]] Uno de los primeros ejemplos fue la refijación con láser de una retina desprendida. [[K6 s. 393]] Hay miles de aplicaciones dentro y fuera de la medicina, y la investigación continúa. [[K6 s. 393]]</p>
  <div class="note"><b>Lea el corte en dos direcciones.</b> Al mirar desde la conexión eléctrica hacia el gas, piense en la energía que la fuente externa aporta al medio. [[K6 s. 394–395]] A continuación siga el eje largo del tubo. Cada ida y vuelta entre los espejos da a los fotones la oportunidad de volver a encontrarse con átomos excitados. [[K6 s. 395–397]] En el lado de salida, el espejo parcialmente reflectante cumple dos funciones a la vez: devuelve una parte de la luz al medio y deja pasar otra hacia el exterior. [[K6 s. 395]] La luz que se utilizará sobre el objetivo es la parte que atraviesa este extremo del tubo. [[K6 s. 395]]</div>
</section>
<section class="wrap blk ders-sec" id="fk24-doku">
  <h2>¿Cómo afectan al tejido la longitud de onda y la forma del pulso?</h2>
  <p>El medio activo determina la longitud de onda. El resultado quirúrgico depende tanto de la potencia que llega al tejido como del grado de absorción de la luz. [[K6 s. 398]]</p>
  <div class="viz"><div class="viz-head"><h3>¿Cuándo se enfría el tejido tras la ablación?</h3></div><div data-viz="fk24_atim"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">El trazado temporal es esquemático. En el corte del tejido, los colores cálidos muestran la zona que se calienta. [[K6 s. 399]]</p></div>
  <p>La luz absorbida a cualquier longitud de onda puede producir un efecto térmico; en particular, el tejido absorbe intensamente la luz infrarroja de ciertas longitudes de onda. [[K6 s. 398]] La potencia de salida se elige según el objetivo; la de los láseres de cirugía general supera los 100 W. [[K6 s. 398]] El corte y la coagulación térmica en el campo quirúrgico o a su alrededor son los usos quirúrgicos principales. [[K6 s. 393]] Entre las aplicaciones no quirúrgicas se cuentan la terapia fotodinámica y la eliminación de tatuajes. [[K6 s. 393]]</p>
  <div class="fk24-kartlar">
    <article class="card"><h3>CO₂ · Corte</h3><p><b>Gas, infrarrojo, 10,6 µm.</b> [[K6 s. 398]] El láser de dióxido de carbono utilizado en la incisión quirúrgica puede ser el láser más empleado en medicina. [[K6 s. 398]] La absorción de la luz es muy intensa en el foco y el calor liberado vaporiza y retira el tejido (ablación). [[K6 s. 398]] El calor que se difunde al entorno esteriliza la línea de incisión y cauteriza los vasos, con lo que reduce el sangrado. [[K6 s. 398]]</p></article>
    <article class="card"><h3>Nd:YAG · Coagulación</h3><p><b>Granate sólido, infrarrojo, 1,06 µm.</b> [[K6 s. 398]] El medio activo es el granate de itrio y aluminio dopado con neodimio. [[K6 s. 399]] La escasa absorción en el tejido permite que el calor se reparta en un volumen amplio, una propiedad adecuada para la hipertermia, la fototerapia y la coagulación. [[K6 s. 398–399]]</p></article>
    <article class="card"><h3>Ho:YAG · Corte por fibra</h3><p><b>Granate sólido, infrarrojo, 2,12 µm.</b> [[K6 s. 398]] Las fibras ópticas de vidrio transmiten la luz del láser de YAG con holmio a esta longitud de onda, de modo que la guía de luz permite llegar al tejido que se va a cortar. [[K6 s. 399]]</p></article>
    <article class="card"><h3>Iones de argón · Retina</h3><p><b>Gas argón, luz visible, 488–514 nm.</b> [[K6 s. 398]] El cristalino enfoca de forma natural la luz azul-verdosa en la retina, propiedad que se aprovecha en la reparación del desprendimiento de retina. [[K6 s. 398–399]]</p></article>
    <article class="card"><h3>Excímero · Córnea</h3><p><b>Medio con gas noble, ultravioleta, 130–350 nm.</b> [[K6 s. 398]] El haz preciso y de alta energía del láser excímero de XeF es adecuado para remodelar la córnea con el fin de corregir defectos visuales. [[K6 s. 398]]</p></article>
    <article class="card"><h3>Colorante · Dermatología</h3><p><b>Solución líquida de colorante, del visible al infrarrojo, 380 nm–1,0 µm.</b> [[K6 s. 398]] Como la longitud de onda es ajustable, puede obtenerse luz roja, amarilla o verde. [[K6 s. 399]] Se utiliza para eliminar tatuajes y tratar las manchas en vino de Oporto y otras afecciones dermatológicas. [[K6 s. 399]]</p></article>
  </div>
  <p>Al comparar láseres quirúrgicos de la misma potencia, el haz pulsado causa mucho menos daño térmico al tejido circundante que el haz continuo. [[K6 s. 399]] La energía se concentra en un solo pulso y el tejido del foco se elimina por ablación. [[K6 s. 399]] Entre dos pulsos, el tejido vaporizado se lleva el calor consigo y el tejido vecino puede enfriarse antes del siguiente pulso. [[K6 s. 399]]</p>
  <h3>Explique la elección del láser cambiando el objetivo</h3>
  <ul><li><b>¿Retina o córnea?</b> Para refijar una retina desprendida, la luz debe enfocarse en el objetivo situado en el fondo del ojo. [[K6 s. 398–399]] En el láser de iones de argón, esto lo consigue el propio cristalino. [[K6 s. 399]] Para corregir la forma de la córnea, en cambio, el objetivo es la propia córnea y se aprovecha el haz preciso del láser excímero de XeF. [[K6 s. 398]]</li>
  <li><b>¿Incisión en el foco o calor dentro de un volumen?</b> En el punto de aplicación, la absorción de la luz del láser de CO₂ es lo bastante intensa para vaporizar el tejido. [[K6 s. 398]] La explicación de la coagulación con Nd:YAG, en cambio, es que la absorción es débil y el calor así generado se reparte en un volumen de tejido mayor. [[K6 s. 399]] Aunque ambos usan luz infrarroja, el efecto obtenido en el tejido es distinto. [[K6 s. 398–399]]</li>
  <li><b>¿Por qué vía llegará la luz?</b> Si se quiere que la luz pase por una fibra de vidrio para una incisión quirúrgica, la fibra debe ser transparente a la luz de ese láser. [[K6 s. 399]] En el láser de Ho:YAG, el hecho de que el vidrio transmita la luz de 2,12 µm permite usar la fibra como guía de luz quirúrgica. [[K6 s. 398–399]]</li></ul>
  <details class="card"><summary>Al elegir la salida pulsada, ¿qué parte del gráfico explica lo que ocurre en el tejido circundante?</summary><p>En la línea superior la luz llega al objetivo y transfiere una gran cantidad de energía en poco tiempo. [[K6 s. 399]] En la línea inferior la luz está apagada, pero el calor del pulso anterior puede seguir eliminándose con el tejido vaporizado. [[K6 s. 399]] Este intervalo hasta la siguiente subida es el tiempo que tiene el tejido alrededor del foco quirúrgico para enfriarse. [[K6 s. 399]]</p></details>
</section>
<section class="wrap blk ders-sec" id="fk24-risk">
  <h2>La trayectoria del haz y la clase de riesgo</h2>
  <p>La alta densidad de energía hace peligroso el láser, y el hecho de que el haz infrarrojo no pueda verse aumenta el riesgo. [[K6 s. 399]]</p>
  <div class="viz"><div class="viz-head"><h3>¿Por qué vía puede llegar al ojo?</h3></div><div data-viz="fk24_risk"></div><p class="viz-cap" aria-live="polite"></p></div>
  <p>En la córnea, el cristalino y la retina, incluso una exposición breve puede causar daños graves, incluida la ceguera permanente. [[K6 s. 399]] Los láseres de muy baja potencia también pueden provocar lesión ocular irreversible. [[K6 s. 399]] La potencia influye en el nivel de riesgo; debe clasificarse el riesgo de cada procedimiento y el equipo clínico debe conocer ese nivel. [[K6 s. 399–401]]</p>
  <dl class="fk24-sinif">
    <dt>1</dt><dd>Es seguro en condiciones de uso razonablemente previsibles. [[K6 s. 400]]</dd>
    <dt>1M</dt><dd>Se cumplen las condiciones de la clase 1, pero mirar con instrumentos ópticos como una lupa o unos prismáticos no es seguro. [[K6 s. 400]]</dd>
    <dt>2</dt><dd>Solo para haces visibles, las respuestas de aversión, como parpadear y girar la cabeza, protegen el ojo. [[K6 s. 400]]</dd>
    <dt>2M</dt><dd>Se aplica la misma respuesta de aversión que en la clase 2, pero el ojo no está seguro si se mira con instrumentos ópticos. [[K6 s. 400]]</dd>
    <dt>3R</dt><dd>La probabilidad de lesión ocular es mayor que en las clases inferiores. Se requieren menos medidas de control que en las clases superiores. [[K6 s. 400]]</dd>
    <dt>3B</dt><dd>Al mirar el haz directo o su reflejo es probable la lesión ocular. [[K6 s. 400]]</dd>
    <dt>4</dt><dd>Tanto el haz principal como su reflejo pueden causar lesiones en el ojo y la piel, y además aumenta el riesgo de incendio. [[K6 s. 400]]</dd>
  </dl>
  <ul><li><b>Proteja el ojo.</b> Casi siempre se necesitan gafas protectoras, y el material de la lente se elige según la longitud de onda utilizada. [[K6 s. 399]] Según el libro, el vidrio común absorbe por completo la luz infrarroja del láser de CO₂, pero esta propiedad no puede generalizarse a otros láseres. [[K6 s. 399]] Para cada láser debe usarse la protección ocular específica de ese láser. [[K6 s. 401]]</li>
  <li><b>Tenga en cuenta el reflejo.</b> Como los instrumentos quirúrgicos brillantes pueden reflejar el haz, la superficie de los instrumentos que se usan con láser suele ser mate. [[K6 s. 400]] Existe una señal de advertencia universal para el peligro del láser. [[K6 s. 400]]</li>
  <li><b>Evalúe el riesgo de incendio y explosión.</b> El haz de alta energía puede inflamar sustancias combustibles y aumenta el riesgo de explosión. [[K6 s. 400]] En un paciente que recibe oxígeno, muchos materiales que en condiciones normales no arden pueden inflamarse al exponerse al haz. [[K6 s. 400]] Para los entornos donde se usa láser se fabrican tubos de oxígeno especiales resistentes al calor. [[K6 s. 400]]</li></ul>
  <div class="note"><b>Para interpretar una clase, plantéese tres preguntas.</b> Primero, ¿cuál es la condición de observación considerada segura? En las clases 1M y 2M, usar una lupa para observar cambia esta condición. [[K6 s. 400]] Después, ¿qué haz puede llegar al ojo? En la clase 3B, que la luz se haya reflejado antes en un instrumento no descarta la posibilidad de lesión ocular. [[K6 s. 400]] Por último, ¿qué está en peligro además del ojo? En la clase 4, tanto el haz principal como el reflejado pueden dañar la piel y el riesgo de incendio aumenta. [[K6 s. 400]]</div>
  <p>Conocer la longitud de onda es importante tanto para el uso quirúrgico como para la protección. [[K6 s. 398–399]] Por ejemplo, que el vidrio absorba la luz del láser de CO₂ explica el ejemplo de las gafas del libro. [[K6 s. 399]] En cambio, que la fibra óptica de vidrio transmita la luz del Ho:YAG muestra que no puede suponerse el mismo comportamiento del vidrio ni siquiera para dos dispositivos que funcionan en la región infrarroja. [[K6 s. 398–399]]</p>
  <details class="card"><summary>Cuando no puede distinguir un punto de luz visible, ¿qué dos riesgos debe valorar?</summary><p>En los láseres infrarrojos, que el haz no se vea aumenta el peligro. [[K6 s. 399]] Para el ojo, piense en la trayectoria tanto del haz principal como de la luz reflejada por un instrumento. [[K6 s. 399–400]] En un paciente que recibe oxígeno, valore además los materiales que puedan quedar expuestos al haz, porque el oxígeno puede crear condiciones favorables para que se inflamen. [[K6 s. 400]]</p></details>
</section>
<section class="wrap blk ders-sec" id="fk24-p1"><h2>Part I · ¿Verdadero o falso?</h2>
  <div class="viz"><div data-viz="mtf" data-q="fk24-1"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="fk24-2"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="fk24-3"></div></div>
</section>
<section class="wrap blk ders-sec" id="fk24-p2"><h2>Part II · SOE 2 · Equipamiento clínico</h2>
  <div class="card soe-soru"><h3>Pregunta inicial</h3><p>Se va a realizar una incisión con láser de CO₂ en un paciente que recibe oxigenoterapia. Explique cómo se produce el haz, cómo corta el tejido y qué medidas se requieren para el equipo.</p></div>
  <h3>Esquema de respuesta</h3><ol class="iskelet">
    <li>Al aportar energía eléctrica al medio gaseoso aumenta el número de electrones en los niveles superiores de energía y puede lograrse la inversión de población. [[K6 s. 394–397]]</li>
    <li>El fotón de energía adecuada desencadena la emisión estimulada; el nuevo fotón tiene la misma longitud de onda, fase y dirección que el incidente. [[K6 s. 397–398]]</li>
    <li>Entre los dos espejos la luz se multiplica y el haz que sale por el extremo parcialmente transparente se enfoca en el objetivo. [[K6 s. 395–398]]</li>
    <li>La luz de 10,6 µm se absorbe intensamente en el foco; mientras el tejido se vaporiza, los vasos del entorno se cauterizan. [[K6 s. 398]]</li>
    <li>Clasifique el riesgo e informe al equipo; indique la protección ocular adecuada a la longitud de onda y los instrumentos mates. [[K6 s. 399–401]]</li>
    <li>Explique el mayor riesgo de ignición en presencia de oxígeno y el tubo de oxígeno especial resistente al calor. [[K6 s. 400]]</li></ol>
  <div class="note"><b>Dibuje.</b> Coloque los espejos en los dos extremos del tubo y señale el medio gaseoso, la corriente de excitación, el recorrido de ida y vuelta de los fotones dentro del tubo y el haz que sale por el espejo parcialmente reflectante. [[K6 s. 394–395]]</div>
  <h3>Posibles preguntas adicionales</h3><ul><li>¿En qué se diferencian el láser de Nd:YAG y el de CO₂ en cuanto a la distribución del calor en el tejido?</li><li>¿Qué importancia tiene para el tejido vecino el tiempo entre los pulsos?</li><li>¿En qué clases de riesgo cambia la valoración cuando se usa una lupa óptica?</li></ul>
</section>
<section class="wrap blk ders-sec" id="fk24-ozet"><h2>Resumen</h2><ul class="ozet">
  <li>La diferencia de energía entre niveles determina la longitud de onda del fotón. [[K6 s. 396]]</li>
  <li>La inversión de población y la emisión estimulada repetida forman un haz de una sola longitud de onda, coherente y direccional. [[K6 s. 397–398]]</li>
  <li>Con láseres infrarrojos pueden realizarse corte, ablación, coagulación y fototerapia. [[K6 s. 401]]</li>
  <li>Entre los usos de la luz visible están la cirugía de retina y los tratamientos dermatológicos. [[K6 s. 401]]</li>
  <li>El enfriamiento entre pulsos limita el daño térmico del tejido circundante. [[K6 s. 399]]</li>
  <li>El equipo debe conocer la clase de riesgo y usar protección ocular adecuada para el láser, también frente a la luz reflejada. [[K6 s. 400–401]]</li></ul>
  <div data-viz="tamam" data-modul="fizik" data-bolum="24"></div>
  <nav class="ders-gec" aria-label="Entre lecciones"><a href="#/dersler/fizik/23">← Ecografía</a><a href="#/dersler/fizik/25">Siguiente: Resonancia magnética →</a></nav>
</section>`
};
