VERI.sorular = VERI.sorular || {};
VERI.sorular['fiz88-1'] = {
  no: 1, kok: 'Exposición de la cara al agua fría e inmersión con la cabeza fuera', kagit: 'Paper A · Fisiología', kaynak: '[[K1 s. 434]]',
  onermeler: [
    { t: 'En el reflejo de inmersión se acelera la conducción auriculoventricular.', d: false, n: 'La respuesta vagal enlentece la conducción por el nodo AV. [[K1 s. 434]]' },
    { t: 'Con el reflejo de inmersión, la frecuencia cardíaca disminuye alrededor de un 10–25% en el ser humano.', d: true, n: 'En algunos mamíferos marinos la misma respuesta es un descenso de hasta el 90%. [[K1 s. 434]]' },
    { t: 'Con la cabeza fuera del agua, la presión del agua aumenta la acumulación de sangre en las venas de las piernas.', d: false, n: 'La presión externa contrarresta el efecto de la gravedad y evita que se acumule sangre en las venas. [[K1 s. 434]]' },
    { t: 'La gran superficie corporal del niño en relación con su peso hace que se enfríe más rápido en agua helada.', d: true, n: 'El enfriamiento más rápido reduce la tasa metabólica cerebral y protege frente a la isquemia. [[K1 s. 434]]' },
    { t: 'Al entrar en el agua, la distensión de las cavidades cardíacas reduce la diuresis.', d: false, n: 'La distensión de las paredes de las aurículas y los ventrículos provoca la liberación de péptidos natriuréticos que producen diuresis. [[K1 s. 434]]' },
  ],
};
VERI.sorular['fiz88-2'] = {
  no: 2, kok: 'Buceo en apnea y respiración de gas a presión ambiental', kagit: 'Paper A · Fisiología', kaynak: '[[K1 s. 434–435]]',
  onermeler: [
    { t: 'En agua de mar, la presión ambiental aumenta 100 kPa por cada 10 m de descenso.', d: true, n: 'Bajo el agua la presión se expresa en metros de agua de mar (msw); la presión aumenta aproximadamente 100 kPa por cada 10 m de descenso. [[K1 s. 434]]' },
    { t: 'En el buceo en apnea, el aire de los pulmones se expande al descender el buceador.', d: false, n: 'Según la ley de Boyle, el aumento de la presión ambiental reduce el volumen del aire pulmonar. [[K1 s. 434–435]]' },
    { t: 'El volumen pulmonar del buceador en apnea al regresar a la superficie es algo menor que el inicial.', d: true, n: 'El O₂ consumido durante la inmersión supera ligeramente al CO₂ producido. [[K1 s. 435]]' },
    { t: 'La válvula de demanda del SCUBA suministra aire al buceador a la presión de la superficie.', d: false, n: 'La válvula suministra el aire comprimido de la botella a la presión ambiental de la profundidad en la que se encuentra el buceador. [[K1 s. 435]]' },
    { t: 'Al aumentar la densidad del gas, aumenta la turbulencia, sobre todo en la inspiración.', d: true, n: 'El flujo turbulento del gas denso aumenta el trabajo respiratorio. [[K1 s. 435]]' },
  ],
};
VERI.sorular['fiz88-3'] = {
  no: 3, kok: 'Presiones parciales de los gases y descompresión', kagit: 'Paper A · Fisiología', kaynak: '[[K1 s. 435]]',
  onermeler: [
    { t: 'Con una presión de nitrógeno muy alta puede aparecer pérdida de concentración.', d: true, n: 'El efecto directo del nitrógeno sobre el sistema nervioso central puede ir de la euforia al coma. [[K1 s. 435]]' },
    { t: 'Con una presión parcial de O₂ alta pueden aparecer convulsiones.', d: true, n: 'Las convulsiones y la pérdida de conciencia son efectos de la toxicidad por O₂ que pueden tener consecuencias graves bajo el agua. [[K1 s. 435]]' },
    { t: 'Cuando aumenta la presión parcial del nitrógeno inspirado, disminuye el nitrógeno disuelto en la sangre.', d: false, n: 'Según la ley de Henry, la cantidad de nitrógeno disuelto es directamente proporcional a la presión parcial del gas. [[K1 s. 435]]' },
    { t: 'Las burbujas de nitrógeno en la circulación pulmonar pueden causar dolor retroesternal.', d: true, n: 'Las burbujas en la circulación pulmonar provocan disnea y dolor detrás del esternón. [[K1 s. 435]]' },
    { t: 'La recompresión hiperbárica permite que las burbujas de nitrógeno se disuelvan de nuevo.', d: true, n: 'Tras la redisolución de las burbujas bajo presión, la descompresión se realiza de forma lenta y controlada. [[K1 s. 435]]' },
  ],
};

const D88_NAV = [
  ['refleks', 'Reflejo de inmersión'], ['su', 'Cabeza fuera del agua'], ['nefes', 'Buceo en apnea'],
  ['scuba', 'SCUBA'], ['azot', 'Descompresión'], ['p1', 'Part I'], ['p2', 'Part II'], ['ozet', 'Resumen'],
];

SAYFALAR['dersler/fizyoloji/88'] = {
  grup: 'dersler', eyebrow: 'Fisiología · Parte 11 · Capítulo 88', baslik: 'Buceo',
  lede: 'El contacto de la cara con agua helada reduce la frecuencia cardíaca. [[K1 s. 434]] Lo que ocurre en los pulmones al descender y volver a la superficie depende de si el buceador contiene la respiración o respira aire de una botella. [[K1 s. 434–435]]',
  html: `
<nav class="wrap ders-nav" aria-label="En este capítulo">${D88_NAV.map(([id, ad], i) => `<button type="button" data-scroll="d88-${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="d88-refleks">
  <h2>Cuando la cara toca agua fría</h2>
  <p class="intro">Cuando el agua helada entra en contacto con las zonas de la cara que reciben inervación sensitiva del nervio trigémino, se desencadena el reflejo de inmersión, que permite permanecer más tiempo bajo el agua. [[K1 s. 434]]</p>
  <div class="viz"><div class="viz-head"><h3>Un estímulo, tres respuestas</h3></div><div data-viz="f88_refleks"></div><p class="viz-cap" aria-live="polite">La respiración suele detenerse con una inspiración brusca y esta apnea evita que los pulmones se llenen de agua. [[K1 s. 434]]</p><p class="viz-foot">Representación esquemática/cualitativa. [[K1 s. 434]]</p></div>
  <ul class="ozet">
    <li><b>Frecuencia cardíaca.</b> En el ser humano el descenso es de alrededor del 10–25%, mientras que en algunos mamíferos marinos llega al 90%. [[K1 s. 434]]</li>
    <li><b>Efecto vagal en la clínica.</b> El nodo sinoauricular genera estímulos con menor frecuencia y, además, se enlentece la conducción en el nodo AV. [[K1 s. 434]] Por ello, sumergir la cara en agua helada puede poner fin a una taquicardia supraventricular. [[K1 s. 434]]</li>
    <li><b>Respuesta según la edad.</b> En el ser humano, este reflejo primitivo heredado de la vida acuática alcanza su máxima intensidad en los recién nacidos y los lactantes. [[K1 s. 434]]</li>
  </ul>
  <p>Pocos anestesiólogos tienen que anestesiar a pacientes con enfermedad por descompresión. La mayoría de ellos trabaja en zonas costeras. [[K1 s. 434]] El reflejo de inmersión, en cambio, tiene importancia clínica, y la física y la fisiología del descenso se preguntan con frecuencia en los exámenes de especialidad. [[K1 s. 434]]</p>
  <p>Hay personas que cayeron a un lago helado y sobrevivieron tras permanecer 20–30 minutos en agua helada. [[K1 s. 434]] La vasoconstricción periférica intensa, que preserva el flujo sanguíneo cerebral, lo explica en parte. [[K1 s. 434]]</p>
  <p>La probabilidad de supervivencia de los niños es mayor que la de los adultos. [[K1 s. 434]] Sus reflejos son más intensos y, como su superficie corporal en relación con el peso es mayor, se enfrían más rápido. [[K1 s. 434]] El enfriamiento reduce la tasa metabólica cerebral y protege frente a la isquemia. [[K1 s. 434]]</p>
  <div class="note plain"><b>Nota del Atlas.</b> El libro atribuye a este reflejo que los bebés fotografiados bajo el agua parezcan «nadar». [[K1 s. 434]] Este reflejo no protege de forma fiable al bebé frente al ahogamiento.</div>
</section>

<section class="wrap blk ders-sec" id="d88-su">
  <h2>Presión del agua con la cabeza fuera</h2>
  <p class="intro">Aunque la cara no entre en el agua, la presión hidrostática del agua que rodea el tronco modifica tanto el retorno venoso como la mecánica respiratoria. [[K1 s. 434]]</p>
  <div class="viz"><div class="viz-head"><h3>Sangre que vuelve de las piernas al corazón</h3></div><div data-viz="f88_su"></div><p class="viz-cap" aria-live="polite">En tierra, la gravedad hace que la sangre se acumule en las venas de las piernas. [[K1 s. 434]]</p><p class="viz-foot">Distribución esquemática/cualitativa de la sangre. [[K1 s. 434]]</p></div>
  <ul class="ozet">
    <li><b>Circulación.</b> Cuando el agua contrarresta el efecto de la gravedad, se evita que la sangre se acumule en las venas de las piernas y aproximadamente 500 mL de sangre vuelven a la circulación. [[K1 s. 434]]</li>
    <li><b>Respuesta renal.</b> El aumento de volumen distiende las paredes de las aurículas y los ventrículos. [[K1 s. 434]] Se liberan el péptido natriurético auricular (PNA) y el péptido natriurético cerebral (BNP) y se produce diuresis. [[K1 s. 434]]</li>
    <li><b>Respiración.</b> La presión del agua circundante aumenta el trabajo respiratorio en un 60%. [[K1 s. 434]]</li>
  </ul>
</section>

<section class="wrap blk ders-sec" id="d88-nefes">
  <h2>Descenso y ascenso en apnea</h2>
  <p class="intro">En el buceador que contiene la respiración, al aumentar la presión ambiental el aire del pulmón se comprime y su volumen disminuye (ley de Boyle). [[K1 s. 434–435]]</p>
  <div class="viz"><div class="viz-head"><h3>El mismo pulmón en tres momentos de la inmersión</h3></div><div data-viz="f88_nefes"></div><p class="viz-cap" aria-live="polite">La línea discontinua indica el volumen de aire justo antes de la inmersión en apnea. [[K1 s. 434–435]]</p><p class="viz-foot">Comparación esquemática/cualitativa de volúmenes. [[K1 s. 434–435]]</p></div>
  <ul class="ozet">
    <li><b>Descenso.</b> Bajo el agua la presión puede expresarse en metros de agua de mar (msw). [[K1 s. 434]] Cada 10 m de descenso la presión ambiental aumenta 100 kPa. [[K1 s. 434]] En profundidad el volumen pulmonar puede caer por debajo del volumen residual y puede aparecer edema pulmonar por presión negativa. [[K1 s. 435]]</li>
    <li><b>Regreso a la superficie.</b> En el ascenso el aire se expande de nuevo, pero durante la inmersión el metabolismo ha consumido O₂ alveolar y ha producido CO₂. [[K1 s. 435]] Como el consumo de O₂ es algo mayor que la producción de CO₂, al volver a la superficie el volumen pulmonar es algo menor que el inicial. [[K1 s. 435]]</li>
    <li><b>Ascenso rápido.</b> La fracción de O₂ del gas que queda en el pulmón ha disminuido. [[K1 s. 435]] Si se asciende deprisa desde la profundidad, la presión parcial alveolar de O₂ cae rápidamente y pueden aparecer hipoxia cerebral y pérdida de conciencia. [[K1 s. 435]]</li>
  </ul>
</section>

<section class="wrap blk ders-sec" id="d88-scuba">
  <h2>Respiración a presión ambiental con SCUBA</h2>
  <p class="intro">En el SCUBA, la válvula de demanda suministra el aire comprimido de la botella al buceador a la presión de la profundidad en la que se encuentra y evita la pérdida de volumen del descenso en apnea. [[K1 s. 435]]</p>
  <div class="viz"><div class="viz-head"><h3>Tres efectos del gas respirado en profundidad</h3></div><div data-viz="f88_scuba"></div><p class="viz-cap" aria-live="polite">La densidad del helio es menor que la del nitrógeno, por lo que el heliox alivia la carga respiratoria debida al gas denso. [[K1 s. 435]]</p><p class="viz-foot">Relaciones causa–efecto esquemáticas/cualitativas. [[K1 s. 435]]</p></div>
  <p>SCUBA es la sigla del nombre en inglés del equipo respiratorio subacuático autónomo que el buceador lleva consigo (<i>self-contained underwater breathing apparatus</i>). [[K1 s. 435]]</p>
  <ul class="ozet">
    <li><b>Densidad del gas.</b> Con la profundidad aumentan las presiones parciales y la densidad de los gases respirados. [[K1 s. 435]] La turbulencia aumenta, sobre todo en la inspiración, y la respiración requiere más trabajo. [[K1 s. 435]] Sustituir el nitrógeno (N₂) por helio (He), de menor densidad, reduce esta carga (heliox). [[K1 s. 435]]</li>
    <li><b>Narcosis por nitrógeno.</b> A presión muy alta, el N₂ puede actuar directamente sobre el sistema nervioso central. [[K1 s. 435]] Pueden aparecer euforia, alteración de la coordinación y pérdida de concentración, y el cuadro puede progresar hasta el coma. [[K1 s. 435]] A presión equivalente, el helio no tiene este efecto narcótico. [[K1 s. 435]]</li>
    <li><b>Toxicidad por O₂.</b> Una presión parcial de O₂ alta puede causar lesión pulmonar aguda, convulsiones y pérdida de conciencia. [[K1 s. 435]] Las dos últimas son especialmente peligrosas bajo el agua. [[K1 s. 435]] Para limitar la exposición al O₂, los buceadores calculan según la profundidad el tiempo máximo que pueden permanecer bajo el agua. [[K1 s. 435]]</li>
  </ul>
</section>

<section class="wrap blk ders-sec" id="d88-azot">
  <h2>Enfermedad por descompresión</h2>
  <p class="intro">El N₂ respirado en profundidad a presión parcial alta se acumula en los tejidos y, en un ascenso rápido, puede formar burbujas. [[K1 s. 435]]</p>
  <div class="viz"><div class="viz-head"><h3>¿Hacia dónde va el nitrógeno?</h3></div><div data-viz="f88_azot"></div><p class="viz-cap" aria-live="polite">El N₂ inspirado a presión parcial alta pasa del alvéolo a la sangre y se acumula en los tejidos. [[K1 s. 435]]</p><p class="viz-foot">Representación esquemática/cualitativa. [[K1 s. 435]]</p></div>
  <p>El N₂ es poco soluble en la sangre y, a nivel del mar, la circulación contiene muy poco N₂ disuelto. [[K1 s. 435]] Según la ley de Henry, la cantidad de N₂ disuelto es directamente proporcional a la presión parcial del N₂ sobre el líquido. [[K1 s. 435]] Cuando se respira aire comprimido en profundidad con SCUBA, el N₂ adicional atraviesa la membrana alvéolo-capilar y se distribuye por la sangre y, desde ella, por los tejidos. [[K1 s. 435]]</p>
  <p>En un ascenso lento y gradual, la presión parcial del N₂ respirado disminuye progresivamente y se gana tiempo para que el nitrógeno se elimine de los tejidos. [[K1 s. 435]] En un ascenso rápido, en cambio, la caída brusca de la presión hace que el N₂ salga de la solución. [[K1 s. 435]]</p>
  <ul class="ozet">
    <li><b>Articulaciones.</b> Las burbujas causan dolor articular (<i>the bends</i>). [[K1 s. 435]]</li>
    <li><b>Circulación pulmonar.</b> Aparecen disnea (<i>the chokes</i>) y dolor detrás del esternón. [[K1 s. 435]]</li>
    <li><b>Circulación arterial.</b> Las burbujas provocan embolia gaseosa. [[K1 s. 435]]</li>
  </ul>
  <p>Una vez aparecidos los síntomas, el tratamiento más eficaz es la recompresión en cámara hiperbárica. [[K1 s. 435]] El aumento de presión vuelve a disolver el nitrógeno de las burbujas y después la presión se reduce de forma lenta y controlada. [[K1 s. 435]]</p>
  <div class="note plain"><b>Nota del Atlas.</b> Además del ascenso lento, el libro presenta la mezcla O₂–He como una forma de prevenir la enfermedad por descompresión. [[K1 s. 435]] Como el helio también puede disolverse en los tejidos y formar burbujas, con O₂–He también es necesaria una descompresión controlada.</div>
</section>

<section class="wrap blk ders-sec" id="d88-p1">
  <h2>Part I · Verdadero–falso múltiple</h2><p>Evalúe cada afirmación de forma independiente y después compare su razonamiento con la explicación.</p>
  <div class="viz"><div data-viz="mtf" data-q="fiz88-1"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="fiz88-2"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="fiz88-3"></div></div>
</section>
<section class="wrap blk ders-sec" id="d88-p2">
  <h2>Part II · SOE 1</h2>
  <div class="card soe-soru"><span class="tag basic">Pregunta inicial</span><p><b>Compare el buceo en apnea con el buceo con botella. En cada modalidad, ¿qué gas supone un peligro por su comportamiento durante un ascenso rápido desde gran profundidad?</b></p></div>
  <h3>Esquema de respuesta</h3><ol class="iskelet">
    <li>En el descenso la presión aumenta 100 kPa cada 10 m. [[K1 s. 434]]</li>
    <li>Si se contiene la respiración, según la ley de Boyle el aire del pulmón se comprime. [[K1 s. 434–435]]</li>
    <li>Mientras continúa el consumo de O₂, un ascenso rápido desde la profundidad provoca una caída brusca de la presión alveolar de O₂ y puede causar pérdida de conciencia. [[K1 s. 435]]</li>
    <li>El SCUBA suministra gas a presión ambiental y la presión parcial alta de N₂ aumenta la carga de nitrógeno de los tejidos. [[K1 s. 435]]</li>
    <li>El ascenso gradual da tiempo para eliminar el nitrógeno, mientras que en el ascenso rápido pueden formarse burbujas. [[K1 s. 435]]</li>
    <li>En la enfermedad por descompresión sintomática, a la recompresión le sigue una descompresión lenta y controlada. [[K1 s. 435]]</li>
  </ol>
  <div class="cols"><div class="note"><b>Dibuje.</b> Trace dos columnas, una para el descenso y otra para el ascenso. En la primera fila represente el volumen de aire pulmonar y en la segunda, con flechas, el paso del N₂ entre alvéolo, sangre y tejido. [[K1 s. 434–435]]</div>
  <div class="note plain"><b>Posibles preguntas adicionales.</b> ¿Cómo afecta el agua helada al nodo AV? ¿Por qué aumenta la diuresis con la cabeza fuera del agua? ¿Cómo influye el heliox en el trabajo respiratorio? [[K1 s. 434–435]]</div></div>
</section>
<section class="wrap blk ders-sec" id="d88-ozet">
  <h2>Resumen</h2><ul class="ozet">
    <li>El contacto de la cara con agua helada desencadena apnea, bradicardia vagal y vasoconstricción periférica. [[K1 s. 434]]</li>
    <li>Al sumergirse con la cabeza fuera, aproximadamente 500 mL de sangre vuelven a la circulación y el trabajo respiratorio aumenta un 60%. [[K1 s. 434]]</li>
    <li>Al descender en apnea a gran profundidad, el volumen pulmonar disminuye y, en un ascenso rápido, puede aparecer hipoxia cerebral. [[K1 s. 434–435]]</li>
    <li>En el SCUBA, el gas denso aumenta el trabajo respiratorio y las presiones parciales altas de N₂ y O₂ pueden causar distintos efectos tóxicos. [[K1 s. 435]]</li>
    <li>En un ascenso rápido el N₂ disuelto se convierte en burbujas, que se vuelven a disolver con la recompresión. [[K1 s. 435]]</li>
  </ul>
  <div data-viz="tamam" data-bolum="88"></div>
  <nav class="ders-gec" aria-label="Entre capítulos"><a href="#/dersler/fizyoloji/87">← Capítulo 87 · Altitud</a><a href="#/dersler/fizyoloji/ek88">Siguiente: Lección complementaria · Aceleración, viaje espacial y mal de montaña crónico →</a></nav>
</section>`,
};
