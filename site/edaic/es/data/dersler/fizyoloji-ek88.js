VERI.sorular = VERI.sorular || {};
VERI.sorular['fizek88-1'] = {
  no: 1, kagit: 'Paper A · Fisiología', kaynak: '[[K2 s. 445]]',
  kok: 'Evalúe las siguientes afirmaciones sobre el mal de montaña crónico.',
  onermeler: [
    { t: 'Se desarrolla en la mayoría de las personas que viven a gran altitud.', d: false, n: 'Aparece en una pequeña proporción de quienes viven a gran altitud. [[K2 s. 445]]' },
    { t: 'Se observa en particular en varones de mediana edad.', d: true, n: 'La fuente señala específicamente a los varones de mediana edad entre los afectados. [[K2 s. 445]]' },
    { t: 'La respuesta a la hipoxia está potenciada.', d: false, n: 'En el mal de montaña crónico la respuesta a la hipoxia está alterada. [[K2 s. 445]]' },
    { t: 'La hipertensión pulmonar forma parte del cuadro.', d: true, n: 'Además de la hipertensión pulmonar, hay cianosis, disnea y letargo. [[K2 s. 445]]' },
    { t: 'La presión parcial arterial de dióxido de carbono es baja.', d: false, n: 'Mientras la presión arterial de oxígeno es baja, la de dióxido de carbono es alta. [[K2 s. 445]]' }
  ]
};

VERI.sorular['fizek88-2'] = {
  no: 2, kagit: 'Paper A · Fisiología', kaynak: '[[K2 s. 445–446]]',
  kok: 'Evalúe las afirmaciones sobre la aceleración en dirección cefálica.',
  onermeler: [
    { t: 'Cuando disminuye la perfusión de la retina, resulta difícil distinguir los colores.', d: true, n: 'A 4 G, la reducción del flujo sanguíneo retiniano altera la percepción del detalle y del color. [[K2 s. 445]]' },
    { t: 'El término «blackout» designa la pérdida de conciencia.', d: false, n: '«Blackout» significa pérdida de visión. [[K2 s. 445]]' },
    { t: 'En la aceleración gradual, el barorreflejo puede mantener el flujo sanguíneo retiniano hasta 6 G.', d: true, n: 'Los reflejos del seno carotídeo pueden proteger tanto el ojo como el cerebro cuando el aumento es gradual. [[K2 s. 445]]' },
    { t: 'La relación ventilación/perfusión disminuye en la base del pulmón.', d: true, n: 'En la base, el flujo sanguíneo aumenta más que la ventilación. [[K2 s. 445]]' },
    { t: 'El traje anti-G aumenta el desplazamiento descendente del diafragma.', d: false, n: 'El traje limita el descenso del diafragma y evita el estancamiento venoso. [[K2 s. 446]]' }
  ]
};
VERI.sorular['fizek88-3'] = {
  no: 3, kagit: 'Paper A · Fisiología', kaynak: '[[K2 s. 446]]',
  kok: 'Evalúe las afirmaciones sobre la ingravidez y el regreso a la Tierra.',
  onermeler: [
    { t: 'El gasto cardíaco disminuye al comienzo de la ingravidez.', d: false, n: 'Cuando el líquido se desplaza al tórax, el gasto aumenta al principio. [[K2 s. 446]]' },
    { t: 'El estiramiento de los receptores de volumen de las aurículas y las vénulas reduce la producción de ADH.', d: true, n: 'Al disminuir la ADH, aumenta el péptido natriurético auricular y se produce diuresis. [[K2 s. 446]]' },
    { t: 'La actividad tónica de los músculos extensores disminuye.', d: true, n: 'La menor actividad de los músculos que trabajan contra la gravedad predispone a la atrofia. [[K2 s. 446]]' },
    { t: 'Aplicar presión negativa a las piernas aumenta el estancamiento venoso en el espacio.', d: true, n: 'La presión negativa aplicada con el traje espacial favorece la acumulación de sangre en las piernas. [[K2 s. 446]]' },
    { t: 'Al volver a la Tierra se desarrolla reticulocitosis.', d: true, n: 'La fuente incluye la reticulocitosis entre las respuestas a la disminución del volumen sanguíneo al regresar a la Tierra. [[K2 s. 446]]' }
  ]
};

const DEK88_DAG = `
<section class="wrap blk ders-sec" id="dek88-dag">
  <h2>Mal de montaña crónico</h2>
  <p class="intro">En una pequeña proporción de las personas que viven a gran altitud se altera la respuesta a la hipoxia y se desarrolla el mal de montaña crónico. [[K2 s. 445]]</p>
  <div class="viz">
    <div class="viz-head"><h3>Dos pistas en la gasometría arterial</h3></div>
    <div data-viz="fek88_dag"></div>
    <p class="viz-cap"></p>
    <p class="viz-foot">El esquema muestra de forma cualitativa qué presiones parciales arteriales aumentan y cuáles disminuyen. [[K2 s. 445]]</p>
  </div>
  <p>Este patrón gasométrico se acompaña de cianosis, hipertensión pulmonar, disnea y letargo. [[K2 s. 445]] Afecta sobre todo a varones de mediana edad. [[K2 s. 445]]</p>
</section>`;

SAYFALAR['dersler/fizyoloji/ek88'] = {
  grup: 'dersler',
  eyebrow: 'Fisiología · Lección complementaria · Tras el capítulo 88',
  baslik: 'Aceleración, viaje espacial y mal de montaña crónico',
  lede: 'Con la aceleración en dirección cefálica, ¿por qué se pierde la visión antes que la conciencia? En la ingravidez, ¿adónde va el líquido y por qué cuesta mantenerse de pie al regresar a la Tierra?',
  html: `
<nav class="wrap ders-nav" aria-label="En este capítulo">
  <button type="button" data-scroll="dek88-dag">Mal de montaña crónico</button>
  <button type="button" data-scroll="dek88-g">Fuerzas G</button>
  <button type="button" data-scroll="dek88-solunum">Respiración y protección</button>
  <button type="button" data-scroll="dek88-uzay">Ingravidez y regreso</button>
  <button type="button" data-scroll="dek88-p1">Part I</button>
  <button type="button" data-scroll="dek88-p2">Part II</button>
  <button type="button" data-scroll="dek88-ozet">Resumen</button>
</nav>
${DEK88_DAG}
<section class="wrap blk ders-sec" id="dek88-g">
  <h2>Fuerzas G y distribución de la sangre</h2>
  <p class="intro">Durante la aceleración y la desaceleración cambia la fuerza que actúa sobre el cuerpo, la sangre puede estancarse en las zonas declives y se activan reflejos correctores. [[K2 s. 445]]</p>
  <div class="viz"><div class="viz-head"><h3>Visión y conciencia al aumentar la aceleración cefálica</h3></div>
    <div data-viz="fek88_ivme"></div><p class="viz-cap"></p>
    <p class="viz-foot">Los valores de G son umbrales aproximados de la aceleración descrita en K2 y varían según la persona. [[K2 s. 445]]</p></div>
  <p>En este efecto, que se explica con las leyes del movimiento de Newton, la postura es importante. [[K2 s. 445]] Durante el lanzamiento la gravedad terrestre es vertical, pero la dirección de la fuerza centrípeta aplicada respecto al cuerpo depende de la postura del astronauta. [[K2 s. 445]]</p>
  <div class="card"><h3>En una columna de líquido, P = h × d × G</h3>
  <p>La diferencia de presión P (cmH₂O) entre dos puntos se calcula a partir de la distancia h (cm) entre ellos en la dirección de la aceleración, la densidad d (g/cm³) del líquido y la aceleración G, expresada como múltiplo de la gravedad normal. [[K2 s. 445]] La posición del cuerpo respecto a la aceleración y la magnitud de esta determinan la dirección y la magnitud del gradiente de presión. [[K2 s. 445]]</p></div>
  <div class="cols">
  <div class="card"><h3>Ojo y cerebro</h3><p>En la retina disminuye la presión intravascular, aumenta la resistencia vascular y llega menos sangre al ojo. [[K2 s. 445]] En el cerebro, la autorregulación protege mejor la perfusión. [[K2 s. 445]] Como la presión del líquido cefalorraquídeo y la presión vascular cerebral cambian en la misma medida, la diferencia de presión a través de la pared vascular y el calibre del vaso varían muy poco. [[K2 s. 445]]</p></div>
  <div class="card"><h3>Circulación y respuesta refleja</h3><p>A medida que aumenta el estancamiento en las zonas declives, disminuyen el retorno venoso y después el gasto cardíaco. [[K2 s. 445]] La caída de la presión arterial estimula el barorreflejo. [[K2 s. 445]] La respuesta mediada por el seno carotídeo restablece el flujo sanguíneo al ojo y al cerebro tras unos 5–10 segundos. [[K2 s. 445]] Si la aceleración aumenta gradualmente, los reflejos pueden mantener ese flujo hasta 6 G. [[K2 s. 445]]</p></div></div>
</section>
<section class="wrap blk ders-sec" id="dek88-solunum">
  <h2>Respiración y protección con G elevada</h2>
  <p class="intro">Cuando la aceleración cefálica tira del diafragma hacia abajo, inspirar resulta más fácil y espirar más difícil. [[K2 s. 445]]</p>
  <div class="viz"><div class="viz-head"><h3>Ventilación/perfusión (V/Q) en el vértice y en la base</h3></div>
    <div data-viz="fek88_akciger"></div><p class="viz-cap"></p>
    <p class="viz-foot">Comparación esquemática y cualitativa; muestra cómo se disocian el flujo sanguíneo regional y la ventilación. [[K2 s. 445]]</p></div>
  <p>Del vértice a la base se acentúan los gradientes tanto del flujo sanguíneo como de la ventilación. [[K2 s. 445]] En el vértice aumenta el espacio muerto alveolar y en la base el cortocircuito (shunt) venoso, y el resultado es hipoxemia. [[K2 s. 445–446]]</p>
  <h3>¿Cómo se puede reducir el efecto de la aceleración?</h3>
  <ul><li><strong>Postura.</strong> Tumbarse en decúbito supino puede minimizar los cambios de presión en el cuerpo. [[K2 s. 446]]</li>
  <li><strong>Músculos.</strong> Contraer activamente los músculos de las piernas y los muslos puede aumentar el retorno venoso. [[K2 s. 446]]</li>
  <li><strong>Traje anti-G.</strong> Pueden ser útiles los trajes que evitan el estancamiento venoso y limitan el desplazamiento descendente del diafragma. [[K2 s. 446]]</li>
  <li><strong>Gafas.</strong> Al reducir la presión extraocular, unas gafas especiales pueden preservar la presión transmural y favorecer la perfusión de la retina. [[K2 s. 446]]</li></ul>
</section>
<section class="wrap blk ders-sec" id="dek88-uzay">
  <h2>De la ingravidez al regreso a la Tierra</h2>
  <p class="intro">En la ingravidez (gravedad cero) desaparece el efecto hidrostático en las venas de las extremidades inferiores y se estanca menos sangre en las piernas. [[K2 s. 446]]</p>
  <div class="viz"><div class="viz-head"><h3>Del desplazamiento de líquido a la diuresis</h3></div>
    <div data-viz="fek88_sivi"></div><p class="viz-cap"></p>
    <p class="viz-foot">El diagrama de flujo muestra la respuesta a los cambios de volumen al comienzo de la ingravidez. [[K2 s. 446]]</p></div>
  <p>Las venas del cuello se ingurgitan y la cabeza puede parecer hinchada. [[K2 s. 446]] El gasto cardíaco aumenta al principio. [[K2 s. 446]] Más tarde la actividad simpática disminuye de forma refleja, aumenta el tono parasimpático y bajan tanto la frecuencia cardíaca como el gasto. [[K2 s. 446]]</p>
  <div class="cols">
  <div class="card"><h3>Corazón y médula ósea</h3><p>El descondicionamiento que se produce al disminuir la carga de trabajo del miocardio causa cierta atrofia de los ventrículos. [[K2 s. 446]] K2 describe una detención de la actividad de la médula ósea, de causa desconocida, con descenso del número de glóbulos rojos y blancos; esto no es una regla universal. [[K2 s. 446]]</p></div>
  <div class="card"><h3>Similitud con el reposo en cama</h3><p>En los pacientes que permanecen mucho tiempo acostados, la gravedad actúa transversalmente sobre el cuerpo. [[K2 s. 446]] Así no se produce el estancamiento habitual en las piernas que ocurre cuando una persona sana se pone de pie, y algunos de los problemas de la ingravidez también aparecen con el reposo en cama. [[K2 s. 446]]</p></div>
  <div class="card"><h3>Orientación en los primeros días</h3><p>Cambian tanto las señales de los receptores cutáneos, musculares y articulares sobre las fuerzas posturales como las de los otolitos sobre la orientación de la cabeza. [[K2 s. 446]] Los mareos, la desorientación, las náuseas y los vómitos se deben probablemente al desequilibrio entre estas señales. [[K2 s. 446]]</p></div>
  <div class="card"><h3>Músculo y hueso</h3><p>Cuando disminuye la actividad tónica de los extensores que trabajan contra la gravedad, los músculos se hacen propensos a la atrofia. [[K2 s. 446]] La fatiga y la debilidad se acompañan de un aumento de la excreción urinaria de urea. [[K2 s. 446]] La pérdida mineral, sobre todo en los huesos que soportan carga, aumenta el riesgo de fractura al regresar. [[K2 s. 446]]</p></div></div>
  <h3>Al regresar a la Tierra</h3>
  <p>La sangre vuelve a estancarse en las zonas declives. [[K2 s. 446]] Como el volumen sanguíneo ha disminuido en torno al 10% y el tono tisular ha bajado, al astronauta le cuesta mantenerse de pie. [[K2 s. 446]] Aumentan la ingesta de líquido y la retención renal de sodio, y se desarrolla reticulocitosis. [[K2 s. 446]]</p>
  <p>La recuperación del corazón y de los músculos esqueléticos es más lenta y se extiende a lo largo de cinco meses. [[K2 s. 446]] La remineralización de los huesos también es lenta y la osteoporosis puede ser permanente. [[K2 s. 446]]</p>
  <h3>Medidas posibles en el espacio y antes del regreso</h3>
  <ul><li>Limitar el movimiento de la cabeza con un dispositivo de sujeción para la cabeza puede aliviar las náuseas. [[K2 s. 446]]</li>
  <li>La presión negativa que el traje espacial aplica a las piernas aumenta el estancamiento venoso. [[K2 s. 446]]</li>
  <li>Las contracciones isométricas, los programas de ejercicio específicos y el equipo de ejercicio pueden reducir la atrofia muscular. [[K2 s. 446]]</li>
  <li>Aumentar el volumen de líquido bebiendo agua salada justo antes del regreso puede aliviar los problemas posteriores. [[K2 s. 446]]</li></ul>
</section>
<section class="wrap blk ders-sec" id="dek88-p1">
  <h2>Part I · Verdadero/falso múltiple</h2>
  <p>Evalúe cada afirmación de forma independiente.</p>
  <div data-viz="mtf" data-q="fizek88-1"></div>
  <div data-viz="mtf" data-q="fizek88-2"></div>
  <div data-viz="mtf" data-q="fizek88-3"></div>
</section>
<section class="wrap blk ders-sec" id="dek88-p2">
  <h2>Part II · SOE 1</h2>
  <div class="card soe-soru"><h3>Pregunta inicial</h3><p>¿Cómo cambia la distribución de la sangre durante el lanzamiento, la ingravidez y el regreso a la Tierra? Relacione estos cambios con la visión del astronauta y con su capacidad para mantenerse de pie.</p></div>
  <h3>Esquema de respuesta</h3>
  <ol class="iskelet"><li>Relacione la diferencia de presión con la distancia en la dirección de la aceleración, la densidad y la aceleración G. [[K2 s. 445]]</li>
  <li>Explique cómo la acumulación de sangre en las zonas declives durante la aceleración cefálica reduce el retorno venoso y, a continuación, el gasto cardíaco. [[K2 s. 445]]</li>
  <li>Explique la reducción de la perfusión retiniana, la autorregulación cerebral y el momento en que actúa el reflejo del seno carotídeo. [[K2 s. 445]]</li>
  <li>En la ingravidez, vincule el desplazamiento del líquido al tórax con los receptores de volumen, la respuesta hormonal y la diuresis. [[K2 s. 446]]</li>
  <li>Explique que, al regresar, el estancamiento que vuelve a producirse, junto con el volumen sanguíneo reducido y el bajo tono tisular, dificulta mantenerse de pie. [[K2 s. 446]]</li></ol>
  <div class="note"><strong>Dibuje.</strong> Dibuje dos esquemas del cuerpo, uno para el lanzamiento y otro para la ingravidez. Indique con flechas hacia dónde se desplaza la sangre y con palabras el cambio en el retorno venoso. [[K2 s. 445–446]]</div>
  <h3>Posibles preguntas adicionales</h3><ul><li>Durante la aceleración, ¿por qué la V/Q cambia en direcciones opuestas en el vértice y en la base?</li><li>¿En qué aspecto se parece el reposo prolongado en cama a la ingravidez?</li><li>En el mal de montaña crónico, ¿qué dos cambios esperaría en la gasometría arterial?</li></ul>
</section>
<section class="wrap blk ders-sec" id="dek88-ozet">
  <h2>Resumen</h2><ul class="ozet">
  <li>En el mal de montaña crónico la respuesta a la hipoxia está alterada, la PaO₂ es baja y la PaCO₂ es alta. [[K2 s. 445]]</li>
  <li>Con la aceleración cefálica se altera primero la percepción del color y de los detalles y después se pierde la visión. [[K2 s. 445]]</li>
  <li>En el vértice la perfusión cae a cero, mientras que en la base el aumento del flujo sanguíneo supera al de la ventilación. [[K2 s. 445]]</li>
  <li>En la ingravidez, el líquido que se desplaza al centro desencadena la respuesta a los cambios de volumen que inicia la diuresis. [[K2 s. 446]]</li>
  <li>Al regresar a la Tierra, el volumen sanguíneo reducido dificulta mantenerse de pie, y la pérdida mineral ósea aumenta el riesgo de fractura. [[K2 s. 446]]</li></ul>
  <div data-viz="tamam" data-bolum="ek88"></div>
</section>
<nav class="wrap ders-gec">
  <a href="#/dersler/fizyoloji/88">← Capítulo 88 · Buceo</a>
  <a href="#/dersler/fizyoloji/89">Siguiente: Capítulo 89 · Regulación de la temperatura →</a>
</nav>`
};
