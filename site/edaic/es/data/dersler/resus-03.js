VERI.sorular = VERI.sorular || {};
(function () {
  'use strict';

  const K8 = (s) => `[[K8 C2 s. ${s}]]`;
  const sekil = (id, baslik, alt = '') =>
    `<div class="viz"><div class="viz-head"><h3>${baslik}</h3></div><div data-viz="rs03_${id}"></div><p class="viz-cap" aria-live="polite"></p>${alt ? `<p class="viz-foot">${alt}</p>` : ''}</div>`;
  const satir = (ad, icerik, s) => `<tr><th scope="row">${ad}</th><td>${icerik} ${K8(s)}</td></tr>`;

  const resusYol = id => (globalThis.RS_HAZIR || []).includes(id) ? '#/dersler/resus/' + id : '#/dersler/resus';

  const NAV = [
    ['sistem', 'Modelos de SEM'],
    ['inceleme', 'Escena y C-ABCDE'],
    ['sure', '¿Quedarse o salir?'],
    ['kanama', 'Hemorragia, ATX, REBOA'],
    ['kalp', 'Parada y SCA'],
    ['solunum', 'Dificultad respiratoria'],
    ['noro', 'Cerebro y columna'],
    ['toks', 'Toxidromes'],
    ['ekg', 'ECG en intoxicación'],
    ['yanik', 'Congelación y derivación de quemados'],
    ['p1', 'Part I'],
    ['p2', 'Part II'],
    ['ozet', 'Resumen']
  ];

  SAYFALAR['dersler/resus/03'] = {
    grup: 'dersler',
    eyebrow: 'Reanimación · Capítulo 3 · Lección 03 · suplemento de Miller',
    baslik: 'Modelos de SEM prehospitalarios, intervenciones precoces en trauma (ATX, REBOA), toxidromes y criterios de derivación a centros de quemados',
    lede: `El tratamiento del paciente traumatizado que llega al quirófano ha comenzado en el camino. El anestesiólogo que sabe qué se pudo hacer y qué no en el lugar del suceso puede reducir las repeticiones innecesarias y las interrupciones del tratamiento. ${K8(602)}`,
    html: `
<nav class="wrap ders-nav" aria-label="En esta lección">${NAV.map(([id, ad], i) => `<button type="button" data-scroll="rs03-${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="rs03-sistem">
  <h2>¿Quién va en la ambulancia? Dos modelos básicos de SEM</h2>
  <p class="intro">El servicio de emergencias médicas (SEM; EMS en inglés) hace en todas partes el mismo trabajo: dar la mejor atención al paciente adecuado en el tiempo adecuado y trasladarlo con seguridad al nivel superior. Los sistemas se distinguen según quién acude al lugar del suceso. ${K8('596–597')}</p>
  ${sekil('model', 'De la llamada de emergencia al hospital: sistemas de uno y de dos niveles', `Esquemático; la composición del equipo varía según el país y la región. ${K8('596–597')}`)}
  <ul>
    <li><strong>Sistema de un solo nivel (EE. UU.):</strong> los paramédicos prestan la atención prehospitalaria a todos los pacientes. ${K8(596)}</li>
    <li><strong>Sistema de dos niveles (muchos países europeos):</strong> el médico del SEM dirige la atención del paciente que necesita soporte vital avanzado. ${K8(596)} La mayoría de los sistemas se sitúa entre estos dos extremos y, como mínimo, puede formar un equipo mixto de médico y paramédico. ${K8(597)}</li>
    <li><strong>Equipos de helicóptero (SEM aéreo):</strong> los equipos mixtos de médico y paramédico son frecuentes fuera de EE. UU. Donde no hay médico, vuelan paramédicos con competencias avanzadas y de cuidados críticos. El objetivo es llevar la reanimación hasta el paciente y mantenerla durante todo el traslado. ${K8(597)}</li>
  </ul>
  <p>Es difícil demostrar qué modelo es superior. Son pocos los pacientes que realmente necesitan atención avanzada, y resulta complicado realizar un estudio con la potencia suficiente para detectar la diferencia. ${K8(598)}</p>

  <h3>Niveles de competencia</h3>
  <div class="tbl-wrap"><table class="tbl"><caption>Niveles de soporte vital y escalones del técnico de emergencias médicas (TEM) en EE. UU.</caption>
    <thead><tr><th scope="col">Nivel</th><th scope="col">Alcance</th></tr></thead>
    <tbody>
      ${satir('Soporte vital básico (SVB)', 'RCP, desfibrilador externo automático (DEA), elevación del mentón y tracción mandibular, oxígeno, cánula orofaríngea y nasofaríngea, ventilación con bolsa-mascarilla, control de la hemorragia, inmovilización de fracturas y de la columna cervical. No requiere conocimientos médicos especializados; la mayoría de los bomberos, socorristas y policías está certificada.', 597)}
      ${satir('Soporte vital avanzado (SVA)', 'Sobre el SVB se añaden competencias avanzadas e invasivas de monitorización, diagnóstico y tratamiento; lo aplica sobre todo el paramédico.', '597–598')}
      ${satir('Intervenciones de nivel hospitalario', 'Intubación endotraqueal, toracostomía, toracotomía de reanimación y transfusión de componentes sanguíneos. Su realización en el lugar del suceso es muy debatida.', 597)}
      ${satir('TEM-básico', 'SVB y traslado. Suele trabajar en ambulancias no urgentes.', 598)}
      ${satir('TEM-intermedio (nivel avanzado)', 'SVB con SVA limitado; las competencias autorizadas varían según la ley estatal.', 598)}
      ${satir('TEM-paramédico', '1–2 años de formación intensiva. Realiza intubación endotraqueal, administración de fármacos y desfibrilación manual.', 598)}
    </tbody></table></div>
  <p>La ley estadounidense exige un director médico que apruebe la comunicación, el funcionamiento clínico y la gestión del sistema. En muchos países, en cambio, el paramédico recibe formación universitaria de grado y se inscribe en un registro profesional, al igual que los médicos. En Australia y en algunas zonas de Europa occidental, los paramédicos de cuidados críticos, están capacitados tanto para atender casos médicos y traumatológicos complejos como para acceder al herido y rescatarlo. ${K8(598)}</p>
  <p>El libro señala que, en la parada traumática primaria, la RCP puede retrasar las intervenciones que salvan la vida. La decisión de no iniciar la RCP se deja al personal con formación especial de nivel SVA como mínimo. ${K8(597)} Las causas reversibles de la parada están en la <a href="#/dersler/resus/02c">Lección 02c</a>.</p>

  <h3>¿Cómo se ha llegado hasta aquí?</h3>
  <ul>
    <li><strong>Finales de los años 1700:</strong> Larrey, cirujano jefe de Napoleón, organizó el triaje y el traslado de los pacientes. En 1832 aparecieron en Londres vehículos de traslado para los enfermos de cólera. ${K8(596)}</li>
    <li><strong>Guerra Civil estadounidense:</strong> Letterman creó el primer sistema regular de traslado de heridos de EE. UU. El primer sistema civil se abrió en Cincinnati en 1865. ${K8(596)}</li>
    <li><strong>Década de 1960:</strong> la RCP y el desfibrilador externo portátil sentaron las bases del soporte vital cardiaco avanzado. ${K8(596)} En 1966, el informe «Muerte y discapacidad accidentales» llamó la atención sobre la falta de equipamiento de las ambulancias; la Ley de Seguridad Vial de ese mismo año abrió el camino a la administración nacional de seguridad del tráfico. ${K8(597)}</li>
    <li><strong>1969–1981:</strong> con el currículo nacional de TEM (1969) y la Ley de Sistemas de SEM (1973) se crearon unas 300 regiones. Cuando en 1981 la responsabilidad pasó a los estados, el sistema se volvió heterogéneo. ${K8(597)}</li>
  </ul>
  <p>Tras la Segunda Guerra Mundial, los anestesiólogos lideraron el desarrollo de la medicina de urgencias prehospitalaria. En muchos países este campo se considera el cuarto pilar, junto con la anestesiología, los cuidados críticos y el tratamiento del dolor. ${K8(596)}</p>
</section>

<section class="wrap blk ders-sec" id="rs03-inceleme">
  <h2>Escena: primero la seguridad, después C-ABCDE</h2>
  <p class="intro">En el trauma mayor, la secuencia es <strong>C-ABCDE</strong>, que sitúa la hemorragia crítica antes de la vía aérea. ${K8(598)}</p>

  <h3>Triaje y seguridad</h3>
  <p>El triaje es el reparto de los recursos según la necesidad clínica y la urgencia. Un número estándar (911 en EE. UU., 999 en el Reino Unido, 000 en Australia y, como ejemplo para los teléfonos móviles, 112) pone el sistema en marcha. Un operador de emergencias no sanitario con formación específica determina el lugar y la urgencia con un guion estándar, orienta al testigo y envía el equipo adecuado. ${K8(602)} Los vehículos nuevos pueden detectar una colisión y pedir ayuda por sí solos. ${K8(604)}</p>
  <p>A la llegada, el orden de seguridad es usted mismo, su equipo, los testigos y después el paciente. Evalúe con rapidez el número de heridos y su estado. Si se supera la capacidad del equipo, pida recursos adicionales. ${K8(602)} Puede ser necesario retrasar el acceso al paciente hasta que la policía, los bomberos o los servicios públicos aseguren la escena. En EE. UU. hay «unidades tácticas» con formación adicional para posibles entornos hostiles. ${K8(605)}</p>
  <div class="tbl-wrap"><table class="tbl"><caption>Peligros de la escena</caption>
    <tbody>
      ${satir('Ambientales', 'Cables eléctricos al descubierto, incendio, productos químicos o combustible derramados, tráfico, espacios cerrados y sin ventilación, edificio o árbol inestable, condiciones meteorológicas extremas, riesgos biológicos.', 603)}
      ${satir('Humanos', 'Persona armada, familiares y amigos angustiados, testigos bajo los efectos del alcohol, multitud presa del pánico, escenas complejas como el lugar de una agresión reciente o una zona de conflicto.', 603)}
    </tbody></table></div>

  <h3>C-ABCDE y los dos pulsos</h3>
  ${sekil('nabiz', 'Localización del pulso y valores aproximados de presión sistólica', `La correspondencia es esquemática y no sustituye a la medición de la presión. ${K8(598)} Presión objetivo ${K8(599)}`)}
  <ol>
    <li><strong>C · Hemorragia crítica.</strong> Presión directa, taponamiento, torniquete. El detalle está en la sección de hemorragia más abajo. ${K8(598)}</li>
    <li><strong>A · Vía aérea.</strong> Desobstruya y, si es necesario, asegure la vía aérea. La intubación de secuencia rápida suele ser adecuada en el lugar del suceso, pero no siempre es necesaria ni útil. En la decisión se sopesan el retraso del traslado, la transferencia a la llegada al hospital, la distancia al centro y la competencia del equipo. ${K8(598)}</li>
    <li><strong>B · Respiración.</strong> Observe la frecuencia, el patrón y el movimiento del tórax. Trate las causas reversibles, como el neumotórax a tensión, retrasando lo mínimo posible el traslado. ${K8(598)}</li>
    <li><strong>C · Circulación.</strong> Se valoran el pulso, la frecuencia cardiaca, la calidad y el ritmo del pulso, la presión arterial y los nuevos focos de hemorragia. ${K8(598)} Se canaliza una vía venosa de gran calibre. Si se sospecha una fractura de hueso largo, se inmoviliza. ${K8(599)}</li>
    <li><strong>D · Estado de consciencia.</strong> La escala de coma de Glasgow (GCS) va de 3 a 15 puntos: ocular 4, verbal 5, motora 6, y en cada una se anota la mejor respuesta. Cada componente vale como mínimo 1 punto. Según el libro, una puntuación de 8–9 alerta de la posible pérdida de la capacidad de proteger la vía aérea. ${K8(599)} El papel de la GCS en el traumatismo craneoencefálico está en la <a href="#/dersler/resus/01b">Lección 01b</a>.</li>
    <li><strong>E · Exposición y entorno.</strong> Busque lesiones, conserve la temperatura central y prepare al paciente para el traslado. ${K8(599)} El objetivo fundamental es evitar la tríada letal de hipotermia, acidosis y coagulopatía. ${K8(596)}</li>
  </ol>
  <p>La secuencia C-A-B recomendada desde 2010 en la parada cardiaca del adulto sigue la misma lógica: las compresiones van antes que la vía aérea. ${K8(598)} La evaluación sistemática intrahospitalaria está en la <a href="#/dersler/resus/01a">Lección 01a</a>. Lo distinto en el lugar del suceso es que la evaluación, el tratamiento y la preparación del traslado se realizan a la vez. ${K8(603)}</p>

  <h3>Anamnesis, monitorización y ecografía</h3>
  <div class="cols">
    <div class="card"><h3>ATMIST</h3><p><b>A</b>ge (edad), <b>T</b>ime (hora del suceso), <b>M</b>echanism (mecanismo), <b>I</b>njuries (lesiones), <b>S</b>igns (constantes vitales iniciales y posteriores), <b>T</b>reatment (tratamiento administrado). ${K8(599)}</p></div>
    <div class="card"><h3>AMPLE</h3><p><b>A</b>llergies (alergias), <b>M</b>edications (medicación habitual y aguda), <b>P</b>ast history (antecedentes), <b>L</b>ast (última comida; además, última regla y vacuna antitetánica), <b>E</b>vents (circunstancias del suceso). ${K8(599)}</p></div>
  </div>
  <p>La monitorización estándar comprende pulsioximetría, presión arterial no invasiva, ECG, temperatura y capnografía. Los equipos deben resistir las sacudidas y la intemperie, ser fáciles de transportar y tener una batería de larga duración. Existen monitores, ventiladores y bombas homologados para el vuelo. ${K8(599)}</p>
  <p>Un equipo formado puede, mediante la ecografía focalizada ampliada en el trauma (e-FAST), encontrar un neumotórax y un foco hemorrágico antes del traslado y comunicarlo al centro. En un estudio observacional de los Países Bajos, el 61% de las exploraciones ecográficas influyó en las decisiones tanto en el lugar del suceso como en el hospital, en el 88% de los pacientes. En manos expertas no retrasa de forma notable el tratamiento. ${K8(599)}</p>
</section>

<section class="wrap blk ders-sec" id="rs03-sure">
  <h2>¿Quedarse y tratar o cargar y correr?</h2>
  <p class="intro">En el trauma mayor, el factor que más influye en la supervivencia es el acceso temprano a la atención definitiva. El debate es cuánta de esa atención se puede llevar hasta el paciente. ${K8(602)}</p>
  ${sekil('sure', 'Cambie el tiempo de traslado: ¿en qué se gasta el tiempo?', `La longitud de las barras es esquemática; el libro no da tiempos en minutos. ${K8('597, 603')}`)}
  <div class="tbl-wrap"><table class="tbl"><caption>Dos enfoques extremos</caption>
    <thead><tr><th scope="col"></th><th scope="col">Quedarse y tratar (stay and play)</th><th scope="col">Cargar y correr (scoop and run)</th></tr></thead>
    <tbody>
      <tr><th scope="row">Objetivo</th><td>Maximizar el tratamiento definitivo que se puede dar en el lugar antes del traslado ${K8(603)}</td><td>Reducir al mínimo el tiempo en la escena y llevar al paciente a la atención definitiva ${K8(603)}</td></tr>
      <tr><th scope="row">Qué se hace en el lugar</th><td>Intervenciones avanzadas; el ejemplo más frecuente es la intubación de secuencia rápida ${K8(603)}</td><td>Solo intervenciones urgentes que salvan la vida, en su forma más simple ${K8(603)}</td></tr>
      <tr><th scope="row">Cuándo resulta más útil</th><td>Grandes distancias, como en Australia ${K8(597)}</td><td>Muchos pacientes con trauma cuyo tiempo de traslado previsto es adecuado ${K8(603)}</td></tr>
      <tr><th scope="row">Coste</th><td>Menor esterilidad, diagnóstico y monitorización limitados, traslado retrasado ${K8(603)}</td><td>Si el traslado es largo, se retrasan intervenciones avanzadas que podrían salvar la vida si se realizaran pronto ${K8(597)}</td></tr>
    </tbody></table></div>
  <p>Ninguno sirve para todos. La decisión se toma según la lesión, la competencia del equipo, el tiempo de traslado, los recursos y el entorno. ${K8(603)} En el trauma mayor, la orientación general del libro es limitar la permanencia en el lugar, detener la hemorragia y acelerar el traslado; para ello el medio preferido es el helicóptero, aunque no siempre está disponible. ${K8(596)}</p>
  <p>Los equipos acortan el tiempo en el lugar con procedimientos de trabajo estandarizados. La «bolsa de material», en la que cada instrumento tiene su sitio fijo, es a la vez lista de verificación y espacio de trabajo. El equipo más sólido es el que tiene competencias complementarias y parcialmente solapadas. ${K8(603)} El objetivo es eliminar el <strong>vacío terapéutico</strong>, es decir, el tiempo en que no se hace nada útil por el paciente. ${K8(599)}</p>

  <h3>¿A dónde y con qué información?</h3>
  <p>Ante la sospecha de infarto de miocardio se elige, si es posible, un centro donde se realice intervención coronaria percutánea (ICP). También hay centros distintos para el ictus, la oxigenación por membrana extracorpórea (ECMO), el trauma, la pediatría y los quemados. Si el cuadro clínico lo permite, se tienen en cuenta la preferencia del paciente y, en algunas regiones, el seguro. Si es posible, se llevan la medicación que toma el paciente, la anamnesis obtenida de sus allegados y las fotografías del lugar del accidente. ${K8(603)}</p>
  <p>La telemedicina lleva en directo al hospital la imagen del lugar del suceso y permite que el hospital oriente al equipo sobre el terreno. Es especialmente adecuada para entornos remotos como la minería, el ejército y los buques en el mar. No sustituye a la competencia técnica, pero puede mejorar la decisión clínica. ${K8(604)} Lo que se espera es que el tiempo entre el hospital y el lugar del suceso se acorte y que la transferencia sea más eficaz. ${K8(596)}</p>
</section>

<section class="wrap blk ders-sec" id="rs03-kanama">
  <h2>Detener la hemorragia en el lugar: torniquete, objetivo de presión, ATX y REBOA</h2>
  <p class="intro">El centro de la reanimación del trauma es el control temprano de la hemorragia mayor. Se ha reducido el uso de cristaloides en favor de la reanimación «hemostática» con administración precoz de componentes sanguíneos. ${K8('599, 603')}</p>
  ${sekil('kanama', 'El lugar de la hemorragia determina el método para detenerla', K8(598))}
  <ul>
    <li><strong>Extremidad:</strong> torniquete. El más habitual es el torniquete de aplicación en combate (CAT). ${K8(598)} Bien colocado, reduce de forma notable la pérdida de sangre durante el traslado y puede detener la hemorragia. ${K8(604)}</li>
    <li><strong>Herida abierta y profunda:</strong> presión directa, taponamiento profundo, nuevos productos hemostáticos. ${K8(598)} La campaña estadounidense «Stop the Bleed» enseña a la población la presión, el taponamiento y el torniquete. ${K8(604)}</li>
    <li><strong>Hemorragia maxilofacial mayor:</strong> taponamiento o balón nasal, fijador dental y collarín cervical rígido que inmoviliza la mandíbula. ${K8(598)}</li>
    <li><strong>Pelvis:</strong> si no hay traumatismo torácico, se puede considerar el REBOA. ${K8(598)}</li>
  </ul>

  <h3>Hipotensión permisiva</h3>
  <p>En el paciente traumatizado que sangra, si no hay traumatismo craneal, el objetivo de presión arterial sistólica es de <strong>90 mmHg</strong>. ${K8(599)} Sobre todo en el medio urbano, el paciente con una herida penetrante del tronco y shock hemorrágico puede beneficiarse de una restricción de líquidos. ${K8(596)} Si hay un traumatismo craneal o se sospecha, se evita la hipotensión. En el traumatismo craneal grave, que la presión sistólica descienda <strong>aunque sea una sola vez</strong> por debajo de 90 mmHg puede duplicar la mortalidad. ${K8(599)}</p>
  <p>Según el libro, muchas ambulancias llevan componentes sanguíneos. Suelen ser hematíes; cada vez más llevan plasma. ${K8(603)} Quedan por resolver las pruebas de compatibilidad, el calentamiento de los líquidos, las existencias y el coste. El papel de los concentrados de factores aún no se ha demostrado. ${K8(604)}</p>

  <h3>Ácido tranexámico (ATX)</h3>
  <p>En el CRASH-2, en los pacientes que empezaron el tratamiento con una dosis de carga de 1 g de ATX por vía intravenosa en las <strong>primeras 3 horas</strong> tras la lesión, disminuyó la mortalidad por hemorragia. Cuando la primera dosis se dio pasadas las 3 horas, no se observó este beneficio. ${K8(604)} La pauta de carga y mantenimiento está en la <a href="#/dersler/resus/01a">Lección 01a</a>.</p>
  <p>El libro subraya las diferencias entre los centros del estudio y que no todo paciente que sangra presenta fibrinólisis. ${K8(604)}</p>

  <h3>REBOA: ocluir la aorta desde dentro</h3>
  ${sekil('reboa', '¿Dónde se detiene el flujo sanguíneo al inflar el balón?', `Dibujo esquemático del vaso. ${K8('598, 604')}`)}
  <p>La oclusión endovascular de la aorta con balón para la reanimación (REBOA; en la edición turca, AREBO) está pensada para el paciente que sangra tanto que moriría antes de llegar al hospital. El Servicio de Ambulancias Aéreas de Londres fue pionero de su uso en el lugar del suceso, y la mayoría de los casos son traumatismos pélvicos graves. ${K8(604)}</p>
  <p>La evidencia es limitada y no se ha demostrado que reduzca la mortalidad. En un sistema de trauma maduro, el paciente adecuado puede recibir en su lugar la atención definitiva en el quirófano. ${K8('598, 604')} El libro es incoherente consigo mismo: en un lugar habla de un único uso prehospitalario exitoso documentado, y en otro de que se aplicó muchas veces y, en general, con resultado favorable. ${K8('598, 604')}</p>
  <div class="note plain"><b>Nota del Atlas.</b> En el estudio PATCH (2023), en marcha cuando se escribió el libro, la mortalidad a 28 días fue menor con ATX prehospitalario, pero no aumentó la supervivencia con buen resultado funcional a los seis meses. El UK-REBOA (2023) señaló que añadir el REBOA a la atención estándar en urgencias no reducía la mortalidad a 90 días e incluso podía aumentarla.</div>
</section>

<section class="wrap blk ders-sec" id="rs03-kalp">
  <h2>Parada extrahospitalaria y síndrome coronario agudo: ¿cuándo se abre el vaso?</h2>
  <p class="intro">En el dolor torácico, el equipo prehospitalario tiene tres tareas: establecer el diagnóstico, iniciar el tratamiento y hacer el triaje hacia el centro adecuado. ${K8(600)}</p>
  ${sekil('stemi', 'Esquema de reperfusión de K8 en el IAMCEST', `Umbral y orden ${K8(600)}`)}
  <ul>
    <li><strong>Diagnóstico:</strong> el ECG realizado en el lugar respalda el diagnóstico de infarto agudo de miocardio con elevación del segmento ST (IAMCEST) y acorta el tiempo entre el suceso y la reperfusión. También en el medio rural se obtuvo el mismo resultado; en los casos en que se usó el ECG, el riesgo ajustado de muerte es menor. ${K8(600)}</li>
    <li><strong>Primer tratamiento:</strong> los componentes que enumera el libro son morfina, oxígeno, nitratos y ácido acetilsalicílico. ${K8(596)}</li>
    <li><strong>Reperfusión:</strong> según K8, si se puede realizar en los 90 minutos posteriores al inicio del suceso, se prefiere la ICP primaria. Si no se llega a tiempo, en el paciente adecuado se respalda la fibrinólisis y, a continuación, la ICP en las 24 horas siguientes. ${K8(600)} La fibrinólisis prehospitalaria es posible y acorta el tiempo ${K8(600)}, pero exige una supervisión médica estrecha. ${K8(596)}</li>
  </ul>
  <p>En EE. UU., más de 5,5 millones de pacientes al año acuden a urgencias con dolor torácico, y cerca de la mitad llega en ambulancia. ${K8('599–600')}</p>
  <div class="note plain"><b>Nota del Atlas.</b> Mientras que el libro cuenta los 90 minutos desde el inicio del suceso, en la ESC 2023 el criterio es que el tiempo previsto desde el diagnóstico de IAMCEST por ECG hasta el paso de la guía por el vaso responsable del infarto sea inferior a 120 minutos. La misma guía recomienda oxígeno si la saturación es inferior al 90%.</div>

  <h3>Parada cardiaca extrahospitalaria</h3>
  <p>La supervivencia la determinan la RCP temprana y la desfibrilación temprana. Con diferencia, la causa más frecuente es la cardiaca. La recuperación de la circulación espontánea depende de la causa de la parada y de la calidad de la RCP del testigo. En el estudio que recoge el libro, los fármacos aumentaron la recuperación de la circulación espontánea, pero no se demostró una mejoría en el resultado global. Tampoco se ha determinado cuál es el mejor método de manejo de la vía aérea. ${K8(599)} La aplicación está en la <a href="#/dersler/resus/02a">Lección 02a</a> y la <a href="#/dersler/resus/02b">Lección 02b</a>.</p>
  <p>El soporte extracorpóreo se ha llevado al lugar del suceso en casos muy seleccionados. El beneficio se limita a unos pocos casos clínicos; no hay evidencia que justifique su generalización y no debe anteponerse al soporte vital cardiaco avanzado (SVCA) de alta calidad. ${K8(600)} La selección de la RCP extracorpórea (RCPE) está en la <a href="${resusYol('05a')}">Lección 05a</a>.</p>
</section>

<section class="wrap blk ders-sec" id="rs03-solunum">
  <h2>Dificultad respiratoria: descarte primero la causa mortal</h2>
  <p class="intro">La disnea es un síntoma subjetivo; por sí sola no indica ni la causa ni la gravedad. Sea cual sea la causa, estabilice pronto la respiración. ${K8(600)}</p>
  <p><strong>Signos de alarma:</strong> más de 30 respiraciones por minuto, estridor, obstrucción de la vía aérea superior, incapacidad para completar una frase, cianosis. La ansiedad y la intoxicación también modifican la frecuencia. ${K8(600)}</p>
  ${sekil('toraks', 'Neumotórax a tensión: ¿aguja o dedo?', `Corte esquemático de la pared torácica. ${K8('598, 600')}`)}
  <p>En el lugar del suceso, apoye la respiración si es necesario y traslade con rapidez al paciente al centro adecuado. ${K8(600)} Las intervenciones sobre el terreno son oxígeno en la hipoxia, broncodilatador inhalado en las sibilancias, ventilación con bolsa-mascarilla o intubación en la insuficiencia grave y adrenalina ante la sospecha de anafilaxia. Ante la sospecha de neumotórax a tensión se realiza una descompresión con aguja. ${K8(600)} Los equipos avanzados prefieren cada vez más la toracostomía digital: el objetivo es lograr una descompresión más fiable y reducir la recurrencia durante el traslado. ${K8('598, 600')}</p>
  <div class="tbl-wrap"><table class="tbl"><caption>Causas de disnea: oriente el diagnóstico diferencial según el sistema afectado ${K8(601)}</caption>
    <thead><tr><th scope="col">Sistema</th><th scope="col">Cuadros</th></tr></thead>
    <tbody>
      ${satir('Pulmonar', 'Obstrucción de la vía aérea, embolia pulmonar, edema no cardiogénico, SDRA, neumonía, anafilaxia, asma, EPOC, apnea obstructiva del sueño, cor pulmonale/hipertensión pulmonar, aspiración, derrame pleural, neoplasia maligna', 601)}
      ${satir('Cardiaco', 'Edema cardiogénico, síndrome coronario agudo, taponamiento, pericarditis, cardiopatía congénita, valvulopatía, miocardiopatía', 601)}
      ${satir('Neurológico', 'Accidente cerebrovascular, hemorragia intracraneal, intoxicación por organofosforados, esclerosis múltiple, Guillain-Barré, parálisis por garrapata, esclerosis lateral amiotrófica, polimiositis, porfiria', 601)}
      ${satir('Trauma', 'Neumotórax simple o a tensión, hemotórax, lesión diafragmática, taponamiento, fractura costal', 601)}
      ${satir('Abdominal', 'Acidosis o shock por patología intraabdominal grave, limitación de los movimientos respiratorios por dolor, embarazo, ascitis', 601)}
      ${satir('Metabólico/endocrino', 'Ingestión de sustancias tóxicas, cetoacidosis diabética, insuficiencia renal/acidosis metabólica, trastorno electrolítico, fiebre, tirotoxicosis', 601)}
      ${satir('Infeccioso', 'Neumonía, epiglotitis', 601)}
      ${satir('Hematológico', 'Intoxicación por monóxido de carbono o cianuro, anemia, crisis drepanocítica (síndrome torácico agudo)', 601)}
      ${satir('Psicógeno', 'Crisis de pánico, somatización, síndrome de hiperventilación', 601)}
    </tbody></table></div>
  <h3>Claves prácticas</h3>
  <ul>
    <li>Antes de la investigación detallada, descarte las causas de rápida progresión, como el neumotórax a tensión y el síndrome coronario agudo. ${K8(601)}</li>
    <li>Una saturación normal no excluye una enfermedad pulmonar grave. ${K8(601)}</li>
    <li>La mayoría de las causas son pulmonares o cardiacas; aun así, tenga presentes las demás. ${K8(601)}</li>
    <li>Un trastorno crónico se tolera mejor que uno agudo. La insuficiencia mitral aguda es una urgencia; la crónica se tolera bien hasta que se agrava. ${K8(601)}</li>
    <li>La velocidad de inicio da una pista. Si una persona con una enfermedad neuromuscular crónica empeora de forma aguda, busque una causa adicional. ${K8(601)}</li>
    <li>Ningún signo clínico descarta la embolia pulmonar; mantenga bajo el umbral para estudios avanzados. ${K8(601)}</li>
    <li>El oxígeno innecesario no aporta beneficio y probablemente causa un daño evitable. ${K8(601)}</li>
  </ul>
</section>

<section class="wrap blk ders-sec" id="rs03-noro">
  <h2>Cerebro y columna: prevenir el daño secundario en el camino</h2>
  <p class="intro">El paciente inconsciente o en el periodo posterior a una crisis no puede aportar datos sobre su historia clínica, y en el lugar del suceso puede faltar incluso la identificación. Desde el momento de la lesión, el objetivo es proteger el tejido nervioso que queda. ${K8('600–601')} Los objetivos del traumatismo craneoencefálico están en la <a href="#/dersler/resus/01b">Lección 01b</a>.</p>
  ${sekil('boyun', 'Columna durante el traslado: de la tabla rígida al colchón de aire', K8(601))}
  <h3>Lesión medular</h3>
  <ul>
    <li>En todo suceso capaz de causar una lesión medular grave, <strong>presuponga</strong> la lesión; pero las precauciones espinales no deben retrasar un tratamiento que salva la vida. La probabilidad de que un traslado cuidadoso cause una lesión nueva es muy baja. ${K8(601)}</li>
    <li>El collarín rígido ya no se considera el «tratamiento mágico» de la inmovilización de la columna, y las tablas espinales rígidas también están cayendo en desuso. Si se usan, el tiempo se mantiene lo más corto posible. ${K8(601)} Aun así, la mayoría de los servicios prehospitalarios mantiene el collarín rígido durante el traslado. ${K8(598)}</li>
    <li>Según el tiempo de traslado, se puede aplicar pronto un collarín tipo Philadelphia o Aspen sobre un colchón de aire. ${K8(601)}</li>
    <li>El principal beneficio del collarín es avisar al hospital de una posible lesión cervical. El collarín blando también lo logra; es adecuado en el anciano de piel sensible y en traslados largos. ${K8(601)}</li>
  </ul>
  <h3>Ictus, crisis comicial y alteración de la consciencia</h3>
  <ul>
    <li><strong>Ictus:</strong> el objetivo es acortar el tiempo de isquemia. Es necesario diagnosticar el ictus pronto, avisar al servicio de neurorradiología y trasladar al paciente a un centro donde se pueda extraer el coágulo. Los grandes estudios se detuvieron antes de tiempo porque se demostró el beneficio de la trombectomía. Las unidades móviles de ictus con TC portátil aceleran la decisión de trombólisis en el lugar, pero son una excepción y su coste-efectividad es discutida. ${K8(602)} El procedimiento y su manejo anestésico se describen en <a href="#/dersler/klinik/08b">Anestesia clínica 08b</a>.</li>
    <li><strong>Crisis comicial:</strong> supone alrededor del 1% de las consultas a urgencias. Cuando el tratamiento del estatus epiléptico se inicia en el lugar del suceso, el resultado es mejor. ${K8(602)} Las benzodiazepinas se estudian en <a href="#/dersler/farmakoloji/18a">Farmacología 18a</a>.</li>
    <li><strong>Alteración de la consciencia:</strong> puede deberse al efecto de sustancias, a un traumatismo craneal, a un delirium o a otra enfermedad. Busque y trate las causas que se corrigen con rapidez, en especial la hipoglucemia y la hipoxia. Pregunte a los allegados cuándo empezó el cambio y cuál es el estado habitual del paciente. Para un traslado seguro, se puede administrar sedación si es necesario. ${K8(602)}</li>
  </ul>
</section>

<section class="wrap blk ders-sec" id="rs03-toks">
  <h2>Toxidromes: ¿qué dicen la pupila, la piel y las constantes vitales?</h2>
  <p class="intro">Hasta que el laboratorio muestre la sustancia ingerida, el cuadro clínico puede ser la única pista disponible. ${K8(605)} La valoración conjunta de las pupilas, la piel y las constantes vitales permite acotar la lista de sustancias. ${K8(606)}</p>
  ${sekil('toks', 'Elija un toxidrome y observe al paciente', `En los trazados esquemáticos, la zona atenuada y la raya (–) indican que la tabla no señala ningún signo para esa clase. Los signos se han recopilado de las Tablas 67.3–67.4. ${K8(606)}`)}

  <h3>Primer abordaje</h3>
  <ol>
    <li><strong>Proteja al equipo.</strong> Ante la sospecha de exposición ambiental, aleje al paciente de la exposición, retire la ropa y póngala en un lugar seguro y, si es necesario, descontamine la superficie. Ante una exposición biológica, química o radiactiva importante, consulte a un especialista. ${K8(605)} Para los riesgos químicos, biológicos, radiológicos y nucleares (QBRN), consulte <a href="#/dersler/resus">04b en el índice de Reanimación</a>.</li>
    <li><strong>Estabilice primero las constantes vitales</strong> y pase después al tratamiento específico. ${K8(605)}</li>
    <li><strong>Pruebas rápidas:</strong> glucemia y ECG de 12 derivaciones. ${K8(605)}</li>
    <li><strong>Anamnesis y entorno:</strong> pregunte a los allegados y busque envases de medicamentos vacíos. ${K8(605)}</li>
    <li>En el paciente adecuado, considere <strong>naloxona</strong> empírica. Si el traslado va a retrasarse, llame al especialista en toxicología. ${K8(605)} La farmacología de la naloxona se explica en <a href="#/dersler/farmakoloji/10b">Farmacología 10b</a>.</li>
  </ol>

  <div class="tbl-wrap"><table class="tbl"><caption>De la sustancia al signo: la lista del libro leída por clases</caption>
    <thead><tr><th scope="col">Clase</th><th scope="col">Ojo y piel</th><th scope="col">Consciencia y constantes vitales</th></tr></thead>
    <tbody>
      <tr><th scope="row">Opioide</th><td>Miosis (excepto petidina) ${K8(606)}</td><td>Coma, bradipnea, bradicardia, hipotensión, hipotermia ${K8(606)}</td></tr>
      <tr><th scope="row">Colinérgico / organofosforado</th><td>Miosis; sudoración con organofosforados ${K8(606)}</td><td>Bradicardia (colinérgicos, anticolinesterásicos); convulsiones con organofosforados; taquipnea con los gases nerviosos ${K8(606)}</td></tr>
      <tr><th scope="row">Anticolinérgico</th><td>Midriasis, piel <b>seca</b> y enrojecida ${K8(606)}</td><td>Taquicardia, hipertensión, hipertermia ${K8(606)}</td></tr>
      <tr><th scope="row">Simpaticomimético</th><td>Midriasis, <b>sudoración</b> ${K8(606)}</td><td>Convulsiones, taquicardia (cocaína, anfetamina), hipertensión, hipertermia ${K8(606)}</td></tr>
      <tr><th scope="row">Sedante-hipnótico</th><td>Vesículas con barbitúricos ${K8(606)}</td><td>Coma, bradipnea, hipotensión, hipotermia ${K8(606)}</td></tr>
      <tr><th scope="row">Antidepresivo tricíclico</th><td>No se enumera ningún signo específico ${K8(606)}</td><td>Coma, convulsiones, taquicardia; hipotensión e hipertermia con los antidepresivos ${K8(606)}</td></tr>
      <tr><th scope="row">Salicilato</th><td>Sudoración ${K8(606)}</td><td>Taquipnea, convulsiones, hipertermia ${K8(606)}</td></tr>
    </tbody></table></div>
  <p>Los pacientes con toxidrome anticolinérgico o simpaticomimético presentan cuadros similares, pero en el primer caso la piel está seca y en el segundo, sudorosa. Los opioides y los organofosforados producen miosis, pero el opioide enlentece la respiración, mientras que el organofosforado produce sudoración y puede causar convulsiones. ${K8(606)}</p>

  <div class="tbl-wrap"><table class="tbl"><caption>Del signo a la sustancia: lista completa</caption>
    <thead><tr><th scope="col">Signo</th><th scope="col">Sustancias a considerar</th></tr></thead>
    <tbody>
      ${satir('Miosis', 'Colinérgicos, organofosforados (plaguicidas), carbamatos, pilocarpina, opioides (excepto petidina), clonidina, fenotiazinas', 606)}
      ${satir('Midriasis', 'Anticolinérgicos, simpaticomiméticos (salbutamol), abstinencia de opioides', 606)}
      ${satir('Coma <small>(descarte antes la hipotensión)</small>', 'Alcoholes (etanol, etilenglicol), benzodiazepinas, barbitúricos y otros sedantes-hipnóticos, opioides, clonidina, tricíclicos, ISRS/IRSN, antihistamínicos, litio, isoniazida, insulina e hipoglucemiantes (compruebe la glucemia), monóxido de carbono, cianuro, arsénico, talio, metales pesados como el plomo, tolueno', 606)}
      ${satir('Convulsiones <small>(el antecedente de epilepsia aumenta la probabilidad)</small>', 'Insulina e hipoglucemiantes (compruebe la glucemia), organofosforados, simpaticomiméticos, cocaína, anfetaminas, fenciclidina, salicilatos, tricíclicos, bupropión, propranolol, lidocaína, litio, teofilina, cafeína, nicotina, metanol, alcanfor, hidrocarburos clorados, plomo; abstinencia de antiepilépticos o de etanol', 606)}
      ${satir('Sudoración', 'Simpaticomiméticos (cocaína, anfetaminas), organofosforados, salicilatos, fenciclidina/ketamina', 606)}
      ${satir('Piel seca', 'Anticolinérgicos, antihistamínicos', 606)}
      ${satir('Enrojecimiento de la piel', 'Niacina, anticolinérgicos, monóxido de carbono', 606)}
      ${satir('Vesículas', 'Barbitúricos, gas mostaza, mordeduras de serpiente y de araña', 606)}
      ${satir('Cianosis <small>(compruebe la saturación)</small>', 'Nitratos, nitritos, ergotamina, colorantes de anilina, dapsona, fenazopiridina', 606)}
      ${satir('Bradicardia', 'β-bloqueantes, antagonistas del calcio, amiodarona, digoxina, clonidina, opioides, colinérgicos, anticolinesterásicos, alcoholes', 606)}
      ${satir('Taquicardia', 'Cocaína, anfetaminas, anticolinérgicos, antihistamínicos, tricíclicos, fenciclidina, ketamina, teofilina, cafeína, hormona tiroidea, abstinencia de alcohol', 606)}
      ${satir('Hipotensión', 'Antagonistas del calcio, antihipertensivos, clonidina, sedantes, opioides, antidepresivos, aminofilina, arsénico, cianuro', 606)}
      ${satir('Hipertensión', 'Cocaína, anfetaminas y otros simpaticomiméticos, anticolinérgicos, nicotina, cafeína, preparados tiroideos', 606)}
      ${satir('Hipotermia', 'Opioides, sedantes, alcoholes, insulina, hipoglucemiantes, monóxido de carbono', 606)}
      ${satir('Hipertermia', 'Síndrome neuroléptico maligno (reflejos disminuidos, rigidez), síndrome serotoninérgico (hiperreflexia, clono), salicilatos, simpaticomiméticos (cocaína, anfetaminas), anticolinérgicos, antipsicóticos, antidepresivos, nicotina, abstinencia de alcohol', 606)}
      ${satir('Taquipnea', 'Salicilatos, gases nerviosos, acidosis metabólica por ingestión, neumonía por inhalación', 606)}
      ${satir('Bradipnea', 'Opioides, sedantes, alcoholes, marihuana', 606)}
    </tbody></table></div>
  <p>Los aspectos perioperatorios del síndrome serotoninérgico y del síndrome neuroléptico maligno se abordan en <a href="#/dersler/klinik/09c">Anestesia clínica 09c</a>; el monóxido de carbono y el cianuro, en <a href="#/dersler/yogun/04a">Cuidados intensivos 04a</a>.</p>
</section>

<section class="wrap blk ders-sec" id="rs03-ekg">
  <h2>¿Qué parte del ECG cambia en la intoxicación?</h2>
  <p class="intro">En una sobredosis, el ECG de 12 derivaciones es una prueba rápida en el lugar. ${K8(605)} Identificar la onda o el intervalo alterado ayuda a acotar la lista de posibles sustancias. ${K8(606)}</p>
  ${sekil('ekg', 'Elija un hallazgo del ECG y compárelo con el trazado normal', `Las formas de onda son esquemáticas y no están a escala. Lista de sustancias ${K8(606)}`)}
  <div class="tbl-wrap"><table class="tbl"><caption>Hallazgos del ECG en la sobredosis</caption>
    <thead><tr><th scope="col">Parte del ECG</th><th scope="col">Sustancia</th></tr></thead>
    <tbody>
      ${satir('Sin onda P', 'Digoxina, colinérgicos', 606)}
      ${satir('PR prolongado', 'Antagonistas del calcio, β-bloqueantes, magnesio', 606)}
      ${satir('QRS ensanchado', 'Antidepresivos tricíclicos, antiarrítmicos de clase 1 (lidocaína), cocaína, antihistamínicos', 606)}
      ${satir('ST en cubeta', 'Digoxina', 606)}
      ${satir('QT prolongado', 'Muchas sustancias; sobre todo metadona y antipsicóticos', 606)}
      ${satir('T picuda', 'Acidosis que causa hiperpotasemia', 606)}
      ${satir('T aplanada', 'Litio', 606)}
      ${satir('Onda U presente', 'Litio, cafeína, teofilina, salbutamol', 606)}
    </tbody></table></div>
</section>

<section class="wrap blk ders-sec" id="rs03-yanik">
  <h2>Congelación y quemaduras: ¿qué se hace en el lugar y quién va al centro de quemados?</h2>
  <p class="intro">En la lesión por frío, el error más dañino es volver a congelar el tejido descongelado. En la quemadura, en cambio, el trabajo en el lugar es breve y lo decisivo es la elección del centro. ${K8(605)}</p>
  <h3>Congelación</h3>
  <p>La congelación del tejido produce un daño microvascular grave y muerte celular, y puede acabar en pérdida del miembro y dolor intenso. ${K8(605)}</p>
  <ul>
    <li>Si el calentamiento puede interrumpirse, <strong>no recaliente</strong> en el lugar. Congelar, descongelar y volver a congelar es el fracaso terapéutico más destructivo. ${K8(605)}</li>
    <li>Retire la ropa mojada, mantenga la zona inmóvil y protéjala de los traumatismos. ${K8(605)}</li>
    <li>En la lesión grave por frío, tenga cuidado al calentar: el regreso brusco de la sangre fría al corazón puede producir arritmia ventricular y parada. ${K8(605)}</li>
  </ul>
  <h3>Criterios de derivación a un centro de quemados</h3>
  <p>Los centros pueden atender a adultos, a niños o a ambos grupos. ${K8(607)}</p>
  <p>En las quemaduras graves, la atención en el lugar consta de tres tareas: detener la combustión en curso, asegurar la vía aérea si es necesario y dar una analgesia adecuada. La mayoría de las quemaduras son pequeñas; en los casos graves, se elige entre el hospital más cercano y el centro especializado. ${K8(605)}</p>
  <div class="note plain"><b>Nota del Atlas.</b> El umbral de quemadura de espesor parcial del libro es &gt;10%. En los criterios actuales de la Asociación Americana de Quemaduras (ABA), se recomienda para ≥10% consultar de inmediato con el centro de quemados y valorar el traslado, y para &lt;10% también consultar.</div>
  ${sekil('yanik', '¿Requiere esta quemadura derivación a un centro de quemados?', `Los ejemplos esquemáticos muestran los antiguos criterios de derivación de K8, suponiendo que no hay riesgos adicionales. ${K8(607)}`)}
  <h3>Los diez criterios de derivación de K8</h3>
  <ol>
    <li>Quemadura de espesor parcial de <strong>más del 10%</strong> de la superficie corporal total (SCTQ). ${K8(607)}</li>
    <li>Quemadura que afecta a la cara, las manos, los pies, la región genital, el periné o las articulaciones grandes. ${K8(607)}</li>
    <li>Quemadura de <strong>tercer grado</strong> a cualquier edad. ${K8(607)}</li>
    <li>Quemadura eléctrica, incluida la causada por un rayo. ${K8(607)}</li>
    <li>Quemadura química. ${K8(607)}</li>
    <li>Lesión por inhalación. ${K8(607)}</li>
    <li>Enfermedad asociada que dificulte el manejo, prolongue la recuperación o influya en la mortalidad. ${K8(607)}</li>
    <li>Cuando, con un traumatismo concomitante (por ejemplo, una fractura), la quemadura supone el mayor riesgo de morbilidad o mortalidad. Si el riesgo inmediato está en el traumatismo, el paciente puede estabilizarse primero en un centro de trauma; la decisión la toma el médico de acuerdo con el plan regional y el protocolo de triaje. ${K8(607)}</li>
    <li>Niño con quemaduras en un hospital que carece de personal pediátrico cualificado o de equipamiento pediátrico adecuado. ${K8(607)}</li>
    <li>Paciente que necesitará un apoyo social, emocional o de rehabilitación especial. ${K8(607)}</li>
  </ol>
  <div class="tbl-wrap"><table class="tbl"><caption>Reconocer la profundidad</caption>
    <tbody>
      ${satir('Primer grado', 'Superficial, roja, a veces dolorosa', 607)}
      ${satir('Segundo grado (espesor parcial)', 'Roja, con ampollas, posiblemente hinchada; muy dolorosa', 607)}
      ${satir('Tercer grado (espesor total)', 'Blanquecina, carbonizada o translúcida; no se siente el pinchazo', 607)}
    </tbody></table></div>
  ${sekil('pay', 'Porcentajes de superficie corporal en adultos y niños', `Los valores se expresan en porcentajes según la figura del libro. ${K8(607)}`)}
  <p>En cuanto a la superficie, los porcentajes del adulto son: cabeza 9, cada brazo 9, tronco anterior 18 y posterior 18, cada pierna 18, periné 1. ${K8(607)} Para el niño, la figura indica los siguientes porcentajes: cabeza 18, cada brazo 10, tronco anterior 16 y posterior 16, cada pierna 14, periné 1. ${K8(607)} La suma de los porcentajes del niño en la figura es 99%. ${K8(607)} Otros esquemas y el cálculo de líquidos están en la <a href="#/dersler/resus/01c">Lección 01c</a>; la atención detallada del quemado, en la <a href="${resusYol('06a')}">Lección 06a</a>.</p>
</section>

<section class="wrap blk ders-sec" id="rs03-p1">
  <h2>Part I · MTF (Multiple True–False): práctica</h2>
  <p class="intro">Evalúe cada afirmación por separado; en una pregunta puede haber más de una verdadera.</p>
  <div data-viz="mtf" data-q="rs03-1"></div>
  <div data-viz="mtf" data-q="rs03-2"></div>
  <div data-viz="mtf" data-q="rs03-3"></div>
</section>

<section class="wrap blk ders-sec" id="rs03-p2">
  <h2>Part II · SOE · Del ámbito prehospitalario al quirófano</h2>
  <div class="card soe-soru">
    <h3>Pregunta de apertura</h3>
    <p>Está evaluando a un paciente con un traumatismo pélvico grave y una hemorragia crítica. El equipo del lugar del suceso palpa el pulso carotídeo y no logra palpar el radial. No hay signos de lesión torácica y aún no se ha descartado un traumatismo craneal. Como anestesiólogo del centro de trauma, está al teléfono: ¿qué se hace en el lugar, cuándo sale el paciente y qué prepara usted?</p>
  </div>
  <h3>Esquema de respuesta</h3>
  <ol class="iskelet">
    <li><strong>Seguridad y C-ABCDE:</strong> seguridad de la escena y, después, la hemorragia crítica antes que la vía aérea. ${K8('598, 602')}</li>
    <li><strong>Mida la presión:</strong> el libro relaciona el pulso carotídeo con una presión sistólica de al menos 70 mmHg y el radial con unos 80–90 mmHg. Que no se palpe el pulso radial no da un límite superior exacto. ${K8(598)}</li>
    <li><strong>Hemorragia y líquidos:</strong> presión y taponamiento en la hemorragia externa, torniquete en la hemorragia de una extremidad. ${K8(598)} Administre precozmente componentes sanguíneos, si los hay, en lugar de cristaloides. El objetivo habitual es 90 mmHg, pero como no se ha descartado un traumatismo craneal no se permite la hipotensión. ${K8(599)}</li>
    <li><strong>ATX:</strong> pregunte la hora de la lesión. Si está dentro de las primeras 3 horas, dosis de carga de 1 g por vía intravenosa. Pasadas tres horas no se ha demostrado beneficio. ${K8(604)}</li>
    <li><strong>REBOA:</strong> puede considerarse en la hemorragia pélvica sin traumatismo torácico; la evidencia es limitada y, en un sistema maduro, el acceso rápido al quirófano es una alternativa. ${K8('598, 604')}</li>
    <li><strong>Traslado:</strong> si el traslado es corto, limítese a las intervenciones urgentes que salvan la vida y valore el traslado rápido al centro de trauma. ${K8(603)} Se conserva el calor; se previenen la hipotermia, la acidosis y la coagulopatía. ${K8(596)}</li>
    <li><strong>Transferencia:</strong> reciba la información con ATMIST y complétela con AMPLE. ${K8(599)} Mantenga sin interrupción el tratamiento iniciado en el lugar del suceso. ${K8(602)} Prepárese en el quirófano para el control definitivo de la hemorragia. ${K8(604)}</li>
  </ol>
  <div class="note"><b>Dibuje/Explique.</b> Escriba la secuencia C-ABCDE junto al dibujo de una persona. Junto al pulso carotídeo y el radial, añada la presión sistólica aproximada y, al lado, el objetivo si no hay traumatismo craneal y la presión que se debe evitar si lo hay. ${K8('598–599')}</div>
  <div class="note plain"><b>Posibles preguntas adicionales.</b> Compare los modelos de SEM de uno y de dos niveles. ${K8(596)} En un paciente con pupilas dilatadas, taquicardia y fiebre, ¿cómo influye en el diagnóstico diferencial que la piel esté seca o sudorosa? ${K8(606)} ¿Qué sustancias sugiere una prolongación del QRS en una sobredosis? ${K8(606)} ¿Qué quemaduras requieren derivación a un centro de quemados aunque afecten a una superficie pequeña? ${K8(607)} Si el centro de ICP está lejos, ¿qué hace en un IAMCEST? ${K8(600)}</div>
</section>

<section class="wrap blk ders-sec" id="rs03-ozet">
  <h2>Resumen</h2>
  <ul class="ozet">
    <li>En EE. UU. atiende en el lugar un paramédico; en muchos países europeos, un médico atiende al paciente que necesita soporte avanzado. No hay un modelo cuya superioridad esté demostrada. ${K8('596, 598')}</li>
    <li>En el trauma mayor, la secuencia es C-ABCDE: primero la hemorragia crítica y después la vía aérea. ${K8(598)}</li>
    <li>En el paciente traumatizado que sangra, si no hay traumatismo craneal el objetivo de presión sistólica es de 90 mmHg; en el traumatismo craneal grave, descender aunque sea una vez por debajo de 90 mmHg puede duplicar la mortalidad. ${K8(599)}</li>
    <li>En el paciente traumatizado que sangra, el ATX en las primeras 3 horas puede reducir la mortalidad por hemorragia. No se ha demostrado un beneficio del REBOA en la supervivencia. ${K8(604)}</li>
    <li>En el IAMCEST, el umbral del libro es de 90 minutos; si no se puede realizar la ICP a tiempo, en el paciente adecuado se recurre a la fibrinólisis y después a la ICP en las 24 horas siguientes. ${K8(600)}</li>
    <li>Con pupila dilatada y taquicardia, la piel seca sugiere un cuadro anticolinérgico y la piel sudorosa, uno simpaticomimético. La pupila pequeña con respiración lenta es propia de un opioide. ${K8(606)}</li>
    <li>En K8, las quemaduras de espesor parcial de más del 10%, las de espesor total, las de zonas especiales, las eléctricas y químicas y la lesión por inhalación están entre los criterios de derivación. ${K8(607)}</li>
  </ul>
  <div data-viz="tamam" data-modul="resus" data-bolum="03"></div>
  <nav class="ders-gec" aria-label="Entre lecciones">
    <a href="#/dersler/resus/02c">← Algoritmos de reanimación y cuidados posparada cardiaca</a>
    <a href="${resusYol('04a')}">Siguiente: desastres naturales, síndrome de aplastamiento, triaje en explosiones e incidentes con múltiples víctimas y gestión del mando hospitalario ante incidentes →</a>
  </nav>
</section>`
  };

  const soru = (no, kok, kaynak, onermeler) => ({ no, kok, kaynak, kagit: 'Paper B · Reanimación', onermeler });

  VERI.sorular['rs03-1'] = soru(1, '¿Qué afirmaciones son verdaderas sobre los sistemas de atención prehospitalaria y la evaluación de la escena?', 'K8 C2 B67 · Sistemas y evaluación inicial', [
    { t: 'En el sistema de dos niveles, la atención prehospitalaria del paciente que necesita soporte vital avanzado la realizan únicamente los paramédicos.', d: false, n: 'Falso. Esa definición corresponde al sistema de un solo nivel de EE. UU.; en el de dos niveles, el médico del SEM dirige la atención de estos pacientes [[K8 C2 s. 596]].' },
    { t: 'En el trauma mayor prehospitalario, el control de la hemorragia crítica va antes que la vía aérea.', d: true, n: 'Verdadero. La secuencia es C-ABCDE [[K8 C2 s. 598]].' },
    { t: 'En la correspondencia aproximada de K8, un pulso radial palpable equivale a una presión arterial sistólica de unos 80–90 mmHg.', d: true, n: 'Verdadero. Para el pulso carotídeo, el valor es de al menos 70 mmHg [[K8 C2 s. 598]].' },
    { t: 'En la escala de coma de Glasgow, la respuesta motora recibe un máximo de 5 puntos.', d: false, n: 'Falso. La respuesta motora tiene un máximo de 6 puntos, la verbal de 5 y la apertura ocular de 4 [[K8 C2 s. 599]].' },
    { t: 'La «M» de la sigla ATMIST se refiere a la medicación que toma el paciente.', d: false, n: 'Falso. En ATMIST, la M es el mecanismo de la lesión (mechanism); la medicación es la M de AMPLE [[K8 C2 s. 599]].' }
  ]);

  VERI.sorular['rs03-2'] = soru(2, '¿Qué afirmaciones son verdaderas sobre el control prehospitalario de la hemorragia y la reperfusión?', 'K8 C2 B67 · Trauma y urgencias cardiacas', [
    { t: 'Se ha descrito que, en el traumatismo craneal grave, un único descenso de la presión sistólica (por debajo de 90 mmHg) puede duplicar la mortalidad.', d: true, n: 'Verdadero. Por eso no se permite la hipotensión cuando hay un traumatismo craneal o se sospecha [[K8 C2 s. 599]].' },
    { t: 'En el CRASH-2, el beneficio del ATX se mantuvo también cuando la primera dosis se dio pasadas más de 3 horas desde la lesión.', d: false, n: 'Falso. Pasadas las tres horas no se demostró una reducción de la mortalidad por hemorragia [[K8 C2 s. 604]].' },
    { t: 'La mayoría de los casos de REBOA en el lugar del suceso que recoge el libro corresponde a traumatismos pélvicos graves.', d: true, n: 'Verdadero. El Servicio de Ambulancias Aéreas de Londres fue pionero en su uso [[K8 C2 s. 604]].' },
    { t: 'Un torniquete de aplicación en combate bien colocado puede reducir de forma notable la pérdida de sangre durante el traslado.', d: true, n: 'Verdadero. También puede detener por completo la hemorragia [[K8 C2 s. 604]].' },
    { t: 'Según K8, si en el IAMCEST no se puede realizar la ICP primaria a tiempo, en el paciente adecuado se respalda la fibrinólisis y, a continuación, la ICP en las 24 horas siguientes.', d: true, n: 'Verdadero. La distancia geográfica o la llegada a un hospital sin ICP son ejemplos de esta situación [[K8 C2 s. 600]].' }
  ]);

  VERI.sorular['rs03-3'] = soru(3, '¿Qué afirmaciones son verdaderas sobre los toxidromes, las lesiones por factores ambientales y la derivación a un centro de quemados?', 'K8 C2 B67 · Toxicología y quemaduras', [
    { t: 'En la intoxicación anticolinérgica, el signo cutáneo esperado es la sudoración intensa.', d: false, n: 'Falso. Los anticolinérgicos producen piel seca y enrojecida; la sudoración se enumera en los simpaticomiméticos y los organofosforados [[K8 C2 s. 606]].' },
    { t: 'La miosis es un signo común a todos los opioides.', d: false, n: 'Falso. El libro excluye expresamente la petidina de esta lista [[K8 C2 s. 606]].' },
    { t: 'En la sobredosis, la prolongación del QRS puede verse en la intoxicación por antidepresivos tricíclicos y por cocaína.', d: true, n: 'Verdadero. También figuran en la lista los antiarrítmicos de clase 1 y los antihistamínicos [[K8 C2 s. 606]].' },
    { t: 'Aunque exista riesgo de interrumpir el recalentamiento, la extremidad congelada debe recalentarse de inmediato en el lugar del suceso.', d: false, n: 'Falso. La nueva congelación del tejido descongelado es el resultado más destructivo; en ese caso no se intenta calentar en el lugar [[K8 C2 s. 605]].' },
    { t: 'Una quemadura de tercer grado que afecta al 3% de la superficie corporal total cumple el criterio de derivación a un centro de quemados.', d: true, n: 'Verdadero. La quemadura de tercer grado es criterio de derivación sin límite de edad ni de superficie [[K8 C2 s. 607]].' }
  ]);
})();
