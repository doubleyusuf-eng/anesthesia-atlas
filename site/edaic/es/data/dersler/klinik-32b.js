VERI.sorular = VERI.sorular || {};
(function () {
  'use strict';

  const K8 = (s) => `[[K8 C1 s. ${s}]]`;
  const sekil = (id, baslik, cap, alt = '') =>
    `<div class="viz"><div class="viz-head"><h3>${baslik}</h3></div><div data-viz="kl32b_${id}"></div><p class="viz-cap" aria-live="polite">${cap}</p>${alt ? `<p class="viz-foot">${alt}</p>` : ''}</div>`;

  const NAV = [
    ['oturur', 'Posición sentada'],
    ['beyin', 'Perfusión cerebral'],
    ['vhe', 'Embolia aérea'],
    ['boyun', 'Cuello y neumoencéfalo'],
    ['robotik', 'Cirugía robótica'],
    ['sinir', 'Lesión nerviosa'],
    ['onlem', 'Medidas ASA'],
    ['ulnar', 'Nervio ulnar'],
    ['pleksus', 'Plexo braquial'],
    ['ust', 'Radial, mediano, PESS'],
    ['alt', 'Miembro inferior'],
    ['emg', 'Evaluación y EMG'],
    ['basi', 'Presión y mordedura'],
    ['nora', 'NORA'],
    ['p1', 'Part I'],
    ['p2', 'Part II'],
    ['ozet', 'Resumen']
  ];

  SAYFALAR['dersler/klinik/32b'] = {
    grup: 'dersler',
    eyebrow: 'Anestesia clínica · Capítulo 32 · Lección 32b · suplemento de Miller',
    baslik: 'Posiciones sentada y robótica, lesión nerviosa periférica, lesiones por presión/mordedura y anestesia fuera del quirófano (NORA)',
    lede: `En la posición sentada, los principales peligros son la embolia aérea venosa y la hipoperfusión cerebral. ${K8('1133–1135')} La lesión de nervios periféricos es rara, pero en los datos de reclamaciones cerradas de la Sociedad Americana de Anestesiólogos (ASA) ocupa el segundo lugar tras la muerte. ${K8(1136)}`,
    html: `
<nav class="wrap ders-nav" aria-label="En esta lección">${NAV.map(([id, ad], i) => `<button type="button" data-scroll="kl32b-${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="kl32b-oturur">
  <h2>Posición sentada: comodidad para el cirujano, riesgo para el paciente</h2>
  <p class="intro">Ofrece un acceso excelente a la columna cervical posterior superior y a la fosa posterior; como la sangre drena por gravedad, el campo quirúrgico está más limpio y la pérdida de sangre es menor. ${K8(1133)}</p>
  ${sekil('oturur', 'Posición sentada con clavos de Mayfield', `Toque los números: fijación de la cabeza, distancia mentón–tórax, brazos, cadera, rodillas y pies. ${K8('1133–1134')} ${K8(1141)}`)}
  <p>En realidad el paciente no está sentado erguido, sino semiincorporado. ${K8(1134)} En la posición de <b>silla de playa</b> (silla de jardín) de la cirugía del hombro, la cabeza está aún más reclinada. ${K8(1133)} Su ventaja sobre el decúbito lateral es el acceso al hombro por delante y por detrás y la gran movilidad del brazo. ${K8(1133)} En posición sentada el acceso a la vía aérea suele ser excelente, hay menos edema facial y la mecánica pulmonar se conserva razonablemente. ${K8(1133)}</p>
  <h3>Al colocar al paciente</h3>
  <ul>
    <li><b>Cadera.</b> La flexión debe ser inferior a 90° para no estirar el nervio ciático. ${K8(1133)}</li>
    <li><b>Rodilla y pie.</b> Las rodillas se flexionan ligeramente y los pies se apoyan y se acolchan. ${K8(1133)} Las piernas se mantienen lo más elevadas posible para favorecer el retorno venoso. ${K8(1134)}</li>
    <li><b>Brazos.</b> Apóyelos de modo que los hombros queden ligeramente elevados; no presione la zona ulnar del codo. ${K8('1133–1134')} Colocar y apoyar los brazos sobre el abdomen es una variante habitual. ${K8(1134)}</li>
    <li><b>Cabeza.</b> Se fija con clavos rígidos o con cinta a un reposacabezas especial. ${K8(1133)} Acople el soporte preferiblemente a la sección del respaldo de la mesa; en una urgencia se puede bajar el respaldo sin desmontar el reposacabezas. ${K8(1134)}</li>
  </ul>
  <h3>Complicaciones de la posición</h3>
  <p>Embolia aérea venosa (EAV), inestabilidad hemodinámica, isquemia cerebral, neumoencéfalo, cuadriplejía, infarto medular, macroglosia y lesión de nervios periféricos. ${K8('1133–1135')}</p>
</section>

<section class="wrap blk ders-sec" id="kl32b-beyin">
  <h2>El manguito en el brazo, el cerebro arriba</h2>
  <p class="intro">En cualquier posición con la cabeza elevada, la presión arterial se ajusta teniendo en cuenta la altura del cerebro. ${K8(1134)}</p>
  ${sekil('beyin', '¿Qué presión llega al cerebro a partir de la presión a nivel del corazón?', `Cambie la presión arterial media (PAM) y la altura de la cabeza sobre el corazón; lea la presión a nivel del cerebro. ${K8(1135)}`, `En el modelo hidrostático de ejemplo, la PAM a nivel del cerebro (mmHg) = PAM a nivel del corazón − 0,78 × altura (cm). El coeficiente se adaptó de la diferencia de presión que el mismo capítulo da para la pierna. ${K8(1128)} ${K8(1134)}`)}
  <p>En posición sentada la sangre se acumula en la parte inferior del cuerpo; la hipotensión es muy frecuente. ${K8(1135)} Disminuyen las presiones arteriales media y sistólica y el índice cardiaco. ${K8(1135)} Por eso siente al paciente <b>de forma gradual</b>, con líquidos intravenosos y un vasopresor preparados. ${K8(1135)}</p>
  <h3>Causas propuestas de la isquemia cerebral</h3>
  <ul>
    <li>Perfusión cerebral baja por la reducción del gasto cardiaco ${K8(1135)}</li>
    <li>Hipotensión deliberada o involuntaria ${K8(1135)}</li>
    <li>Supresión de los mecanismos compensadores por la anestesia ${K8(1135)}</li>
    <li>Olvido de la altura de la cabeza al ajustar la presión ${K8(1135)}</li>
    <li>Estrechamiento u oclusión de la arteria vertebral al girar la cabeza hacia un lado ${K8(1135)}</li>
    <li>Embolia aérea ${K8(1135)}</li>
  </ul>
  <p>En 124 pacientes sometidos a artroscopia de hombro, se observó desaturación cerebral en el 80% de los pacientes en silla de playa y en el 0% de los pacientes en decúbito lateral. ${K8(1135)} En los descensos transitorios durante los periodos de hipotensión, la efedrina y la fenilefrina normalizaron la presión de perfusión cerebral. ${K8(1135)} La oximetría cerebral puede ayudar al diagnóstico precoz, pero no existe un patrón de referencia. ${K8(1135)} El valor también varía con la posición y el dióxido de carbono; interprételo con la ventilación y la posición estables. ${K8(1135)}</p>
  <p><b>Objetivo práctico:</b> vigile la presión según el nivel del cerebro, evite o trate con rapidez la hipotensión y la bradicardia, y no lleve la cabeza a posiciones extremas que pongan en peligro los vasos cerebrales. ${K8(1135)} Monitorización de la presión en silla de playa: <a href="#/dersler/klinik/17b">Lección 17b</a>.</p>
</section>

<section class="wrap blk ders-sec" id="kl32b-vhe">
  <h2>Embolia aérea venosa: detectar pronto, cerrar la entrada</h2>
  <p class="intro">El campo quirúrgico está por encima del corazón y los senos venosos durales están abiertos y sin válvulas; el aire puede ser aspirado hacia el corazón. ${K8(1133)} En posición sentada la monitorización continua de la EAV es <b>imprescindible</b>, aunque no existe un método estándar único. ${K8(1135)}</p>
  ${sekil('vhe', '¿Cuánto aire y qué monitor?', `Aumente la cantidad de aire y compare los niveles de detección de la ETE y del DTT. ${K8(1135)}`, `El eje es logarítmico. La fuente da cifras solo para la ETE, el Doppler transtorácico y el volumen letal estimado; los demás trazos de monitor son esquemáticos y no muestran umbral numérico. ${K8(1135)}`)}
  <div class="tbl-wrap"><table class="tbl"><caption>Monitores de EAV, del más sensible al signo tardío</caption>
    <thead><tr><th scope="col">Monitor</th><th scope="col">Sensibilidad</th></tr></thead>
    <tbody>
      <tr><th scope="row">Ecocardiografía transesofágica (ETE)</th><td>El más sensible: 0,02 mL/kg. En neurocirugía en posición sentada muestra algo de aire en la gran mayoría de los pacientes. ${K8(1135)}</td></tr>
      <tr><th scope="row">Doppler transcraneal</th><td>Vigila la arteria cerebral media; es casi tan sensible como la ETE. ${K8(1135)}</td></tr>
      <tr><th scope="row">Doppler transtorácico (DTT)</th><td>El monitor no invasivo más sensible: alrededor de 0,05 mL/kg. La sonda se coloca junto al borde esternal izquierdo o derecho, entre el 2.º y el 4.º espacio intercostal. ${K8(1135)}</td></tr>
      <tr><th scope="row">Catéter de arteria pulmonar, estetoscopio esofágico, CO₂ al final de la espiración (ETCO₂)</th><td>Mucho menos sensibles. ${K8(1135)}</td></tr>
      <tr><th scope="row">ECG y pulsioxímetro</th><td>Signo más tardío. ${K8(1135)}</td></tr>
    </tbody></table></div>
  <p>La gravedad la determinan la cantidad de aire y la velocidad de entrada. ${K8(1135)} Los datos en animales sugieren que 3–5 mL/kg son letales en el adulto; en realidad puede bastar mucho menos. ${K8(1135)} Pueden aparecer arritmia, desaturación, hipertensión pulmonar aguda, compromiso circulatorio y parada cardiaca. ${K8(1133)} Como no hay un estándar de medición ni de graduación, la incidencia notificada es muy variable. ${K8(1133)}</p>
  <h3>Si existe foramen oval permeable (FOP)</h3>
  <p>Si el aire pasa al lado arterial, puede causar ictus o infarto de miocardio. ${K8(1133)} Por ello la ecocardiografía de contraste preoperatoria es la recomendación tradicional; un resultado negativo no garantiza que el tabique esté íntegro. ${K8(1133)} El FOP se ha considerado generalmente una contraindicación para la posición sentada. ${K8(1135)} Una revisión citada en el libro cuestiona este criterio: en el 40% de los pacientes con FOP conocido se detectó EAV y nunca se observó embolia paradójica. ${K8(1135)} La decisión se toma entre el cirujano y el anestesiólogo, con el consentimiento informado del paciente. ${K8(1135)}</p>
  <h3>Tratamiento</h3>
  ${sekil('tedavi', '¿En qué paso del recorrido del aire actúa cada intervención?', `Elija la intervención; vea dónde se detiene el aire que va del seno abierto al corazón derecho. ${K8(1135)}`, `El corazón y la vía vascular son esquemáticos. ${K8(1135)}`)}
  <ol>
    <li><b>Detenga la entrada.</b> El cirujano interrumpe la operación, llena el campo con suero fisiológico y, si es necesario, aplica cera de hueso. ${K8(1135)}</li>
    <li><b>Ponga la fracción de O₂ del gas inspirado al 100%.</b> Ayuda en la hipoxemia o la hipotensión; mediante la desnitrogenación puede reducir el volumen del émbolo. ${K8(1135)}</li>
    <li><b>Apoye la circulación.</b> Administre líquidos intravenosos y un fármaco vasoactivo. ${K8(1135)}</li>
    <li><b>Posición.</b> K8 describe, en los casos adecuados, el decúbito lateral izquierdo en Trendelenburg, pero en algunas operaciones es difícil o imposible. ${K8(1135)}</li>
    <li><b>Aspire.</b> Para ello el catéter venoso central suele colocarse antes de la operación. ${K8(1135)} En un estudio ex vivo, los catéteres multiorificio y uniorificio recuperaron el 50–60% del aire administrado. ${K8(1135)}</li>
  </ol>
  <div class="note plain"><b>Nota del Atlas.</b> La traducción dice que el decúbito lateral izquierdo con la cabeza baja se indica para «crear» una obstrucción por aire en el tracto de salida del ventrículo derecho ${K8(1135)}; el objetivo es <b>prevenir o resolver</b> la obstrucción alejando el aire del tracto de salida.</div>
  <p>Posición de la punta del catéter y flujo de trabajo en la cirugía de fosa posterior: <a href="#/dersler/klinik/08a">Lección 08a</a>.</p>
</section>

<section class="wrap blk ders-sec" id="kl32b-boyun">
  <h2>La flexión excesiva del cuello pone en riesgo la médula, los vasos y la lengua</h2>
  <p class="intro">Una posición extrema del cuello puede obstruir el flujo arterial y venoso; en el cerebro se produce hipoperfusión o congestión venosa. ${K8(1133)}</p>
  ${sekil('boyun', '¿Cuántos dedos caben entre el mentón y el tórax?', `Aumente la flexión del cuello, añada la sonda de ETE; vigile el riesgo para el tubo, la lengua y la médula. ${K8(1133)} ${K8(1141)}`, `Corte sagital esquemático; el control deslizante de flexión no indica grados. ${K8(1141)}`)}
  <h3>Médula cervical</h3>
  <p>En la revisión de las reclamaciones cerradas de la ASA de 1970–2007, la cirugía en posición sentada era un factor de riesgo de lesión de la médula cervical. ${K8(1133)} No se conoce el mecanismo exacto; la hiperextensión, la hiperflexión y la rotación excesiva son factores de riesgo. ${K8(1133)} Se piensa que la cuadriplejía y el infarto medular pueden deberse a la perfusión arterial alterada en estas posiciones. ${K8(1135)} Explore el rango de movimiento cervical antes de la operación; en flexión deje espacio suficiente entre la mandíbula y el esternón. ${K8(1133)}</p>
  <h3>Macroglosia</h3>
  <p>Tras operaciones en posición sentada, la compresión, la isquemia y la reducción del retorno venoso pueden causar hinchazón de la lengua. ${K8(1141)} En el 50% de los casos de macroglosia notificados tras neurocirugía, la operación duró más de 8 horas, y el 40% eran intervenciones suboccipitales o de fosa posterior. ${K8(1141)} La flexión excesiva también puede obstruir el tubo endotraqueal. ${K8(1141)} La recomendación clásica es dejar un espacio de <b>dos dedos</b> entre el mentón y el tórax. ${K8(1141)} La sonda de ETE queda entre la columna flexionada y la vía aérea, por lo que aumenta la presión sobre la lengua y la laringe; exige una atención adicional. ${K8(1141)}</p>
  <h3>Neumoencéfalo</h3>
  <p>Se detecta en casi todas las pruebas de imagen tras cirugía cervical o de fosa posterior en posición sentada. ${K8(1135)} El <b>neumoencéfalo a tensión</b> es muy raro: el aire subdural o ventricular comprime las estructuras intracraneales. ${K8(1135)} El tratamiento es el diagnóstico rápido y la evacuación quirúrgica del aire. ${K8(1135)}</p>
</section>

<section class="wrap blk ders-sec" id="kl32b-robotik">
  <h2>Posición y acceso en la cirugía robótica</h2>
  <p class="intro">Una vez colocado el robot, el acceso al paciente es limitado; antes de acoplarlo, coloque al paciente, los monitores, las vías y las almohadillas. ${K8(1135)}</p>
  ${sekil('robotik', 'El abdomen se hincha, la mesa se inclina, el pulmón se reduce', `Avance del supino al Trendelenburg pronunciado; observe la posición del diafragma y la presión de la vía aérea. ${K8(1136)}`, `Los volúmenes pulmonares son esquemáticos; para el aumento de presión, la fuente da solo el límite superior, «hasta un 50%». ${K8(1136)}`)}
  <p>Los estudios abordan sobre todo intervenciones urológicas y ginecológicas. ${K8(1135)} El paciente está en Trendelenburg pronunciado de 30–45° o en posición de litotomía. Los brazos están neutros, junto al tronco. ${K8(1135)} La mayor parte del cambio hemodinámico procede de la insuflación; la mecánica respiratoria también se ve afectada por la posición. ${K8(1136)} La capacidad residual funcional (CRF) disminuye con la laparoscopia y baja aún más con la inclinación pronunciada; la sujeción del tórax puede empeorarlo. ${K8(1136)}</p>
  <p>Las presiones pico y meseta aumentan hasta un 50%. ${K8(1136)} La insuflación de dióxido de carbono eleva además la necesidad de ventilación minuto, por lo que la ventilación mecánica se hace más difícil. ${K8(1136)} Seguridad del sistema y otros efectos fisiológicos: <a href="#/dersler/klinik/31">Lección 31</a>.</p>
  <h3>Evitar el deslizamiento y la lesión nerviosa</h3>
  <ul>
    <li><b>Pruebe antes.</b> Aplique la inclinación pronunciada antes de acoplar el robot: ¿el paciente se desliza?, ¿lo tolera fisiológicamente? ${K8(1136)}</li>
    <li><b>Fije.</b> Un colchón antideslizante o un cinturón torácico pueden reducir el deslizamiento. ${K8(1135)} En Trendelenburg pronunciado, evite las hombreras si es posible. ${K8(1137)} La hombrera puede lesionar el plexo braquial al tensar la zona entre el cuello y el hombro; si se usa, vigile la tensión en el cuello. ${K8(1135)}</li>
    <li><b>Vía aérea.</b> Fije bien el tubo para que no se desplace y coloque una barrera que proteja la cara del paciente de los equipos. ${K8('1135–1136')} Documente si hay fuga de aire alrededor del tubo endotraqueal al inicio de la operación y antes de la extubación. ${K8(1136)}</li>
  </ul>
  <h3>Complicaciones de la posición</h3>
  <p>La incidencia es del 0,8–6,6%; en la mayoría de los estudios es inferior al 1%. ${K8(1136)} En un estudio, la operación prolongada, una puntuación ASA alta y el exceso de líquidos intravenosos fueron factores de riesgo; en una serie ginecológica, el único factor asociado fue la cirugía abdominal previa. ${K8(1136)}</p>
  <p>En la prostatectomía robótica se observaron con más frecuencia lesión ocular, lesión de nervios periféricos, rabdomiólisis y síndrome compartimental; la incidencia no difirió de la de la cirugía abierta. ${K8(1136)} El 21,7% de los miembros de la ASA que respondieron a la encuesta había sufrido una complicación atribuible al Trendelenburg. ${K8(1136)} Las más recordadas fueron el edema de vía aérea y cara y la lesión del plexo braquial. ${K8(1136)}</p>
</section>

<section class="wrap blk ders-sec" id="kl32b-sinir">
  <h2>Lesión de nervios periféricos: infrecuente, pero motivo habitual de reclamación</h2>
  <p class="intro">En los estudios de 1990–1999, la frecuencia de lesión nerviosa perioperatoria fue del 0,03–0,11%. ${K8(1136)} En las reclamaciones cerradas de la ASA, la lesión nerviosa representa el 22%. ${K8(1136)}</p>
  ${sekil('dava', '¿Cómo ha cambiado la distribución de las reclamaciones por lesión nerviosa?', `Elija el periodo; vea cómo disminuye la proporción de reclamaciones por lesión del nervio ulnar y aumenta la de lesiones medulares. ${K8('1136–1138')}`, `Las dos primeras vistas muestran reclamaciones; la tercera, lesiones de un solo centro. ${K8(1136)} Los pares periodo–nervio sin equivalente en la fuente se dejan en blanco. ${K8('1136–1138')}`)}
  <p>Los síntomas pueden ser parestesia, hormigueo, debilidad muscular o dolor en la extremidad; la lista no se limita a ellos. ${K8(1136)}</p>
  <p>La proporción de reclamaciones por lesión nerviosa ha aumentado desde el 15% registrado en la década de 1970. ${K8(1136)} En la revisión de 5.280 reclamaciones (1990–2007), la mayoría de los pacientes se recuperó y en el 23% la lesión fue permanente. ${K8(1136)} El aumento de las lesiones medulares y de las raíces lumbosacras se asoció sobre todo con la anestesia regional. ${K8(1136)} Entre los mecanismos conocidos, el hematoma epidural y la lesión química sumaron el 29%. ${K8(1136)}</p>
  <p>En cambio, en la serie unicéntrica de 380.680 pacientes hubo 112 lesiones: 60% sensitivas, 24% sensitivas y motoras, 14% motoras puras. ${K8(1136)} Las frecuencias de esta serie difieren de los datos de la ASA, que notifican más reclamaciones tras la anestesia regional. ${K8(1136)}</p>
  <div class="note plain"><b>Nota del Atlas.</b> El libro indica una incidencia del 0,3% en esta serie ${K8(1136)}; 112/380.680 equivale a aproximadamente un <b>0,03%</b>.</div>
  <h3>¿Cómo se lesiona un nervio?</h3>
  ${sekil('mekanizma', 'Estiramiento, compresión y sección', `Elija el mecanismo; compare qué ocurre con los axones, la mielina y los vasos del nervio. ${K8(1136)}`, `El corte transversal y el longitudinal son esquemáticos. ${K8(1136)}`)}
  <p>Los axones están rodeados por el endoneuro y los fascículos por el perineuro; la sangre llega por los vasa nervorum. ${K8(1136)} La mielina, formada por las células de Schwann, acelera la conducción. ${K8(1136)} Detalle: <a href="#/dersler/fizyoloji/44">Estructura y función de la neurona</a>. ${K8(1136)} </p>
  <p>El estiramiento, la compresión y la sección pueden afectar tanto a las fibras sensitivas como a las motoras. ${K8(1136)} La compresión puede aplastar directamente el nervio o la mielina, u ocluir su vaso y producir isquemia. ${K8(1136)} La sección puede ser parcial o completa, limpia o contusa. ${K8(1136)} La lesión se gradúa con la clasificación de Seddon o de Sunderland, basada en la anatomía del nervio. ${K8(1136)}</p>
  <div class="cols">
    <div class="card"><h4>Riesgos del paciente</h4><ul><li>Hipertensión, diabetes, enfermedad vascular periférica ${K8(1136)}</li><li>Edad avanzada, consumo intenso de alcohol y tabaco ${K8(1136)}</li><li>Índice de masa corporal (IMC) bajo y obesidad ${K8(1136)}</li><li>Neuropatía o parestesia previas ${K8(1137)}</li></ul></div>
    <div class="card"><h4>Riesgos de la anestesia y la cirugía</h4><ul><li>Anestesia general y epidural frente a los cuidados anestésicos monitorizados, la anestesia espinal y el bloqueo periférico ${K8(1136)}</li><li>Cirugía prolongada ${K8(1136)}</li><li>Con la sensibilidad o la conciencia abolidas, el dolor puede no servir de aviso precoz ${K8(1136)}</li></ul></div>
  </div>
  <p><b>Síndrome de doble compresión:</b> dos lesiones subclínicas independientes pueden, juntas, causar una neuropatía clínicamente significativa. ${K8(1137)} Por eso pregunte antes de la operación por los síntomas antiguos. ${K8(1137)} Aun así, en un paciente concreto a menudo no se encuentra el mecanismo exacto; la lesión puede aparecer pese a una posición y un acolchado adecuados. ${K8(1137)}</p>
</section>

<section class="wrap blk ders-sec" id="kl32b-onlem">
  <h2>ASA 2018: proteger los nervios articulación por articulación</h2>
  <p class="intro">Evite dos cosas: la posición que estira el nervio y la presión sobre un nervio superficial. ${K8(1137)} En lo posible, la postura del paciente debe parecer natural. ${K8(1137)}</p>
  ${sekil('onlem', 'Corrija la posición', `Elija la zona y pase de la posición de riesgo a la recomendada; observe el nervio estirado o comprimido. ${K8('1137–1138')}`)}
  <div class="tbl-wrap"><table class="tbl"><caption>Recomendaciones según el nervio</caption>
    <thead><tr><th scope="col">Nervio</th><th scope="col">¿Qué hacer?</th></tr></thead>
    <tbody>
      <tr><th scope="row">Plexo braquial</th><td>En supino, limite la abducción del brazo a 90° si es posible. ${K8(1137)} La Tabla 34.1 recomienda menos de 90° en supino. ${K8(1138)} En prono, algunos pacientes toleran bien una abducción mayor. ${K8(1137)} En supino y en prono, no gire la cabeza excesivamente hacia un lado. ${K8(1138)} En Trendelenburg pronunciado, evite las hombreras, los cojines de microesferas y la abducción del brazo; use un colchón antideslizante. ${K8(1138)} En lateral, coloque el rodillo bajo el tórax, lejos de la axila. ${K8(1138)} Al colocar un catéter central, localice la vena yugular interna con ecografía. ${K8(1138)}</td></tr>
      <tr><th scope="row">Ulnar</th><td>No presione el surco postcondíleo (ulnar). ${K8(1137)} Con el brazo sobre el reposabrazos, mantenga el antebrazo en supinación o en posición neutra. Con el brazo junto al tronco, mantenga el antebrazo en posición neutra. ${K8(1137)} Si es posible, no flexione el codo. ${K8(1137)}</td></tr>
      <tr><th scope="row">Radial</th><td>Evite la presión prolongada sobre el surco espiral del húmero. ${K8(1137)}</td></tr>
      <tr><th scope="row">Mediano</th><td>No extienda el codo más allá del rango que era cómodo en la exploración preoperatoria. ${K8(1137)}</td></tr>
      <tr><th scope="row">Ciático</th><td>No estire los isquiotibiales más allá del rango cómodo; valore la flexión de la cadera junto con el ángulo de la rodilla. ${K8(1137)} Evite la flexión excesiva de la cadera, la extensión de la rodilla y la torsión lumbar. ${K8(1138)}</td></tr>
      <tr><th scope="row">Femoral</th><td>En lo posible, evite la extensión y la flexión de la cadera. ${K8(1137)}</td></tr>
      <tr><th scope="row">Peroneo</th><td>Evite la presión prolongada sobre la cabeza del peroné y use un acolchado especial. ${K8(1137)} Acorte la duración de la litotomía; que dos ayudantes bajen las piernas a la vez. ${K8(1138)}</td></tr>
      <tr><th scope="row">Médula y raíces</th><td>Evite la flexión y la extensión cervicales excesivas. ${K8(1138)} En pacientes anticoagulados, consulte la guía vigente sobre anestesia regional. ${K8(1138)}</td></tr>
    </tbody></table></div>
  <ul>
    <li><b>Antes.</b> En la anamnesis y la exploración, valore la constitución corporal, los síntomas neurológicos, la diabetes, la enfermedad vascular periférica, la dependencia del alcohol, la artritis y el sexo. ${K8(1137)} Si procede, compruebe que el paciente tolera cómodamente la posición prevista. ${K8(1137)}</li>
    <li><b>Durante.</b> Compruebe a intervalos la posición de la extremidad superior. ${K8(1137)} Cuide el uso adecuado del manguito automático de presión arterial en la parte superior del brazo. ${K8(1137)}</li>
    <li><b>Acolchado.</b> Pueden usarse un reposabrazos acolchado y un rodillo torácico en posición lateral. ${K8(1137)} El acolchado debe repartir el peso en un área amplia y no debe quedar apretado. ${K8(1137)} No se ha demostrado la superioridad de ningún material sobre otro. ${K8(1137)}</li>
    <li><b>Después.</b> Explore de forma sencilla la función nerviosa de las extremidades; registre las maniobras de posicionamiento realizadas. ${K8(1137)}</li>
  </ul>
</section>

<section class="wrap blk ders-sec" id="kl32b-ulnar">
  <h2>Nervio ulnar: palma hacia arriba, pero sin garantía</h2>
  <p class="intro">El nervio es superficial en el codo; su neuropatía es multifactorial y no siempre se puede prevenir. ${K8('1137–1138')}</p>
  ${sekil('ulnar', 'Trayecto del nervio ulnar en el codo', `Toque los números: surco postcondíleo, túnel cubital, retináculo y tubérculo coronoideo. ${K8('1137–1138')}`)}
  <p>En voluntarios despiertos se estudió el efecto de la posición del brazo sobre la presión en el nervio ulnar y sobre los potenciales evocados somatosensoriales (PESS). ${K8('1137–1138')} La presión sobre el nervio ulnar fue mínima en supinación y después en posición neutra. ${K8(1138)} Con el brazo neutro, la presión disminuyó al aumentar la abducción de 30° a 90°. ${K8(1138)} La alteración de los PESS no siempre se acompañó de signos clínicos de compresión. ${K8(1138)}</p>
  <h3>¿Quién y cuándo?</h3>
  <ul>
    <li><b>Frecuencia.</b> En cirugía no cardiaca se desarrolló en 7 de 1.502 pacientes; 3 seguían con síntomas dos años después. ${K8(1137)}</li>
    <li><b>Comienzo tardío.</b> En el 57% de los casos que duraron más de tres meses, los síntomas aparecieron después de 24 horas. ${K8(1138)} En los datos de reclamaciones, el comienzo fue de media el 3.er día. ${K8(1138)}</li>
    <li><b>¿En quién?</b> En la misma serie, el 70% de los pacientes eran varones y el 9% tenía síntomas bilaterales. ${K8(1138)} Los pacientes encamados mucho tiempo, muy delgados u obesos tienen un riesgo elevado. ${K8(1138)} En la serie de reclamaciones también destaca la edad avanzada. ${K8(1138)}</li>
    <li><b>¿Por qué los varones?</b> Tienen menos grasa protectora, un retináculo flexor más grueso y un tubérculo de la apófisis coronoides mayor; el nervio se comprime más fácilmente en el túnel cubital. ${K8(1138)}</li>
    <li><b>El mecanismo suele ser incierto.</b> No se confirmó relación con la posición intraoperatoria ni con la técnica anestésica. ${K8(1138)} Solo en el 9% de las reclamaciones había un mecanismo evidente; en el 27% estaba documentado un acolchado del codo. ${K8(1138)}</li>
  </ul>
  <p>La parálisis puede aparecer aunque el brazo se haya acolchado con cuidado y se haya registrado. ${K8(1138)} Corte comparativo de pronación y supinación: <a href="#/dersler/klinik/27b">Lección 27b</a>.</p>
</section>

<section class="wrap blk ders-sec" id="kl32b-pleksus">
  <h2>El plexo braquial se estira entre dos puntos fijos</h2>
  <p class="intro">El plexo está fijo a la vértebra cervical y a la fascia axilar, y entre ambas tiene un trayecto largo y superficial. ${K8(1138)} Está cerca de la clavícula y del húmero, que son móviles; puede quedar comprimido entre la clavícula y la primera costilla. ${K8(1138)}</p>
  ${sekil('pleksus', '¿Qué movimiento estira el plexo y cuál lo comprime?', `Elija la situación: abducción, rotación de la cabeza, hombrera medial o lateral, retracción esternal. ${K8('1138–1139')}`, `El estiramiento y la compresión son esquemáticos. ${K8('1138–1139')}`)}
  <ul>
    <li><b>Causas frecuentes.</b> Abducción del brazo de más de 90°, giro de la cabeza hacia el lado contrario al de la lesión, retracción esternal asimétrica para la arteria torácica interna, traumatismo directo o compresión. ${K8(1138)}</li>
    <li><b>Otros movimientos perjudiciales.</b> Rotación del brazo, extensión del codo y de la muñeca, depresión del hombro, flexión de la cabeza hacia el lado opuesto al brazo. ${K8(1138)}</li>
    <li><b>Hombrera.</b> En posición medial comprime las raíces proximales; en posición lateral empuja el hombro contra el tórax y estira el plexo. ${K8(1138)}</li>
    <li><b>Señal de alarma.</b> Si no se obtienen lecturas fiables de presión arterial en el brazo o la señal del pulsioxímetro es débil, sospeche compresión neurovascular. ${K8(1138)}</li>
    <li><b>Postura ideal.</b> Cabeza en la línea media, brazos a los lados, codos ligeramente flexionados, antebrazos en supinación; hombro y axila sin presión. ${K8(1138)}</li>
  </ul>
  <p>En cirugía no cardiaca la incidencia es del 0,02%. ${K8(1138)} La queja suele ser la pérdida de sensibilidad en el territorio ulnar. ${K8(1138)} En la lesión por hombrera, en cambio, se observa un déficit motor, a menudo indoloro, en el territorio radial y mediano. ${K8(1138)} Tres casos de lesión de los troncos superior y medio tras prostatectomía robótica se atribuyeron a la combinación de la inclinación pronunciada con la abducción del brazo. ${K8(1138)}</p>
  <div class="tbl-wrap"><table class="tbl"><caption>Situaciones especiales</caption>
    <thead><tr><th scope="col">Situación</th><th scope="col">Hallazgo</th></tr></thead>
    <tbody>
      <tr><th scope="row">Esternotomía media</th><td>La lesión afecta sobre todo a las raíces C8–T1. ${K8(1139)} La retracción esternal unilateral puede estirar el plexo. ${K8(1139)} En una serie prospectiva, la incidencia fue del 4,9%; el 73% de los casos estaba en el mismo lado que la canulación yugular interna, aunque los datos son anteriores al uso generalizado de la ecografía. ${K8(1139)} Durante la retracción, los PESS predijeron la lesión. ${K8(1139)}</td></tr>
      <tr><th scope="row">Tiroidectomía robótica transaxilar</th><td>El brazo está en abducción de 180°; la incidencia de lesión del plexo es del 0,3%. ${K8('1138–1139')} La monitorización con potenciales evocados motores y PESS permite detectar la lesión incipiente y recolocar al paciente. ${K8(1139)}</td></tr>
      <tr><th scope="row">Datos de reclamaciones</th><td>El 10% de las lesiones se atribuyó directamente a la posición; en la mitad de ellas había una hombrera en Trendelenburg (1999). ${K8(1139)} De 311 lesiones, 59 (19%) fueron tras un bloqueo axilar o interescalénico sin anestesia general; en estas no se puede determinar la parte debida a la posición. ${K8(1139)}</td></tr>
    </tbody></table></div>
  <p>Disposición de los troncos y fascículos: <a href="#/dersler/anatomi/04b">Plexo braquial</a>. Efecto del ángulo del brazo: <a href="#/dersler/klinik/32a">Lección 32a</a>.</p>
</section>

<section class="wrap blk ders-sec" id="kl32b-ust">
  <h2>Radial, mediano y los PESS que delatan la posición del brazo</h2>
  <p class="intro">En mil cirugías espinales consecutivas, cambiar la posición del brazo revirtió el 92% de las alteraciones de los PESS de la extremidad superior. ${K8(1139)}</p>
  ${sekil('ssep', 'Cambio de PESS en cinco posiciones del brazo', `Elija la posición; compare la ubicación de los brazos y la proporción de cambios. ${K8(1139)}`, `Para supino y prono con «brazos junto al tronco» y para supino con «brazos en abducción», la fuente da un único rango: 1,8–3,2%. ${K8(1139)}`)}
  <p>Los cambios reversibles no se asociaron a déficit posoperatorio. ${K8(1139)} Para la posición prona, <a href="#/dersler/klinik/08c">Lección 08c</a>. Base de los PESS: <a href="#/dersler/fizyoloji/ek45">lección complementaria de fisiología</a>.</p>
  <ul>
    <li><b>Nervio radial.</b> Su lesión es bastante rara. ${K8(1139)} Se daña por presión directa en el surco espiral, en el tercio inferior del brazo. ${K8(1139)}</li>
    <li><b>Nervio mediano.</b> La lesión aislada se produce con más frecuencia al colocar una aguja intravenosa en la fosa antecubital; allí el nervio es vecino de las venas mediana cubital y basílica. ${K8(1139)}</li>
    <li><b>Reclamaciones por vías.</b> Las vías venosas y arteriales periféricas supusieron el 2,1% de las reclamaciones de 1970–2007; sobre todo en cirugía cardiaca, donde los brazos están envueltos y la vía no se ve. ${K8(1139)} El 28% de las complicaciones correspondió a descamación o necrosis cutánea, el 17% lesión nerviosa y el 17% hinchazón, inflamación e infección. ${K8(1139)}</li>
  </ul>
  <div class="tbl-wrap"><table class="tbl"><caption>¿Qué nervio a pie de cama?</caption>
    <thead><tr><th scope="col">Nervio</th><th scope="col">Pérdida motora</th><th scope="col">Pérdida sensitiva</th></tr></thead>
    <tbody>
      <tr><th scope="row">Radial</th><td>Muñeca caída; no se puede abducir el pulgar ni extender las articulaciones metacarpofalángicas. ${K8(1139)}</td><td>No se indica en la fuente.</td></tr>
      <tr><th scope="row">Mediano</th><td>No se pueden juntar los dedos primero y quinto. ${K8(1139)}</td><td>Cara palmar de los tres dedos y medio laterales. ${K8(1139)}</td></tr>
      <tr><th scope="row">Peroneo</th><td>Pie caído; no se pueden dorsiflexionar los dedos ni evertir el pie. ${K8(1139)}</td><td>No se indica en la fuente.</td></tr>
      <tr><th scope="row">Femoral</th><td>Disminuyen la flexión de la cadera y la extensión de la rodilla. ${K8(1139)}</td><td>Parte superior del muslo, cara medial o anteromedial de la pierna. ${K8(1139)}</td></tr>
      <tr><th scope="row">Obturador</th><td>No se puede aducir el muslo. ${K8(1139)}</td><td>Cara medial del muslo. ${K8(1139)}</td></tr>
    </tbody></table></div>
</section>

<section class="wrap blk ders-sec" id="kl32b-alt">
  <h2>Nervio peroneo en litotomía: entre el hueso y el soporte</h2>
  <p class="intro">Las lesiones de los nervios ciático y peroneo común son más frecuentes en litotomía; el peroneo suele quedar aplastado entre la cabeza del peroné y el soporte de la pierna. ${K8(1139)}</p>
  ${sekil('peroneal', 'Cara lateral de la rodilla y soporte de la pierna', `Toque los números: nervio ciático, nervio peroneo común, cabeza del peroné y soporte de la pierna. ${K8(1139)}`)}
  <p>El nervio ciático está fijo entre la escotadura ciática y el cuello del peroné. ${K8(1139)} La rotación externa de la pierna, la hiperflexión de la cadera y la extensión de la rodilla estiran el nervio. ${K8(1139)}</p>
  <p>Los nervios femoral y obturador suelen lesionarse por una retracción excesiva en la cirugía del abdomen inferior. ${K8(1139)} El nervio obturador también puede lesionarse en un parto con fórceps difícil o en la flexión excesiva del muslo hacia la ingle. ${K8(1139)} Su trayecto: <a href="#/dersler/anatomi/04d">plexo lumbar</a>, <a href="#/dersler/anatomi/04e">nervio ciático</a>.</p>
  <div class="tbl-wrap"><table class="tbl"><caption>Dos grandes series en litotomía</caption>
    <thead><tr><th scope="col"></th><th scope="col">Retrospectiva, 1957–1991</th><th scope="col">Prospectiva, 1997–1998</th></tr></thead>
    <tbody>
      <tr><th scope="row">Pacientes</th><td>198.461 ${K8(1139)}</td><td>991, anestesia general ${K8(1139)}</td></tr>
      <tr><th scope="row">Resultado</th><td>Lesión motora grave en 1 de cada 3.608; el 78% de las lesiones afectó al nervio peroneo común ${K8(1139)}</td><td>Neuropatía en el 1,5% de los pacientes. Todas fueron sensitivas y el 40% afectó a los nervios ciático y peroneo ${K8(1139)}</td></tr>
      <tr><th scope="row">Factor de riesgo</th><td>IMC bajo, tabaquismo reciente, cirugía prolongada ${K8(1139)}</td><td>Operación de más de 2 horas ${K8(1139)}</td></tr>
      <tr><th scope="row">Evolución</th><td>No se indica en la fuente.</td><td>La parestesia comienza en las primeras 4 horas y suele resolverse en 6 meses ${K8(1139)}</td></tr>
    </tbody></table></div>
  <p>En la serie prospectiva, la parestesia afectó a las zonas del obturador, el cutáneo femoral lateral, el ciático y el peroneo. ${K8(1139)} Que no se observara lesión motora puede deberse a la mayor concienciación. ${K8(1139)} Preste especial atención al atrapamiento en los soportes de tipo «bastón de caramelo». ${K8(1139)} Para la litotomía, <a href="#/dersler/klinik/12a">Lección 12a</a>.</p>
</section>

<section class="wrap blk ders-sec" id="kl32b-emg">
  <h2>La mano dormida tras la operación: exploración, primera semana, cuarta semana</h2>
  <p class="intro">Primero explore y registre la extensión de la pérdida sensitiva y motora; correlacione el hallazgo con el estado preoperatorio y los eventos intraoperatorios. ${K8(1140)} Puede ser útil realizar un estudio electrofisiológico durante la primera semana y repetirlo a las 4 semanas. ${K8(1140)} El primero informa sobre la naturaleza y el momento de la lesión; el segundo, sobre su localización y gravedad. ${K8(1140)}</p>
  ${sekil('emg', '¿Cómo cambia la EMG a lo largo de las semanas?', `Avance el tiempo; observe que la actividad de inserción de la aguja aparece pronto y la fibrilación, tarde. ${K8(1140)}`, `Los trazos son esquemáticos. El momento de inicio según la distancia de la lesión es un ejemplo. El trazo tardío es un ejemplo de denervación permanente. ${K8(1140)}`)}
  <p>Ante un déficit sensitivo o motor nuevo, solicite una consulta de neurología: identifica la causa neurógena, localiza la lesión y determina el pronóstico. ${K8(1140)} Distinga la neuropatía dolorosa del <b>dolor neuropático causado por la cirugía</b>, que afecta, según las estimaciones, al 10–40% de los pacientes. ${K8(1140)} Ninguna prueba por sí sola indica la causa; el resultado se interpreta con la clínica. ${K8(1140)}</p>
  <h3>Estudio de conducción nerviosa</h3>
  <ul>
    <li><b>Motora.</b> El nervio se estimula con intensidad supramáxima en dos puntos y se registra la respuesta del músculo. ${K8(1140)} La amplitud del potencial de acción muscular permite estimar el número de axones motores y fibras musculares estimulados. ${K8(1140)}</li>
    <li><b>Sensitiva.</b> El nervio se estimula al máximo en un punto y se registra el potencial de acción del nervio sensitivo en otro. ${K8(1140)}</li>
    <li><b>¿Qué aporta?</b> Revela una polineuropatía subclínica; ayuda a distinguir la pérdida axonal de la desmielinización, y esta distinción ayuda a valorar el pronóstico. ${K8(1140)}</li>
  </ul>
  <div class="note plain"><b>Nota del Atlas.</b> La traducción dice que el «retraso» de la respuesta sensitiva refleja el número de axones funcionantes ${K8(1140)}; el número de axones lo refleja la <b>amplitud</b> de la respuesta, y el estado de la mielina, la latencia y la velocidad de conducción.</div>
  <h3>Electromiografía (EMG)</h3>
  <p>Un electrodo dentro del músculo registra la actividad eléctrica; la alteración puede indicar en qué parte de la unidad motora está el problema: célula del asta anterior, axón, unión neuromuscular o fibra muscular. ${K8(1140)}</p>
  <p>Tres hallazgos sugieren denervación: aumento de la actividad de inserción, potenciales de fibrilación en reposo y ondas agudas positivas. ${K8(1140)} La actividad de inserción aumenta en pocos días; la actividad espontánea aparece en 1–4 semanas, según la distancia de la lesión al músculo. ${K8(1140)} La distribución puede distinguir entre radiculopatía, plexopatía y neuropatía. ${K8(1140)} Base de la señal: <a href="#/dersler/fizik/21b">Física 21b</a>.</p>
  <h3>Pronóstico y tratamiento</h3>
  <div class="tbl-wrap"><table class="tbl"><caption>Grado de lesión y recuperación</caption>
    <thead><tr><th scope="col">Lesión</th><th scope="col">Estructura</th><th scope="col">Evolución</th></tr></thead>
    <tbody>
      <tr><th scope="row">La mayoría de las neuropatías sensitivas</th><td>No se indica el grado.</td><td>Suelen ser transitorias; solo seguimiento ${K8(1140)}</td></tr>
      <tr><th scope="row">Neuroapraxia</th><td>Desmielinización de las fibras periféricas; la mayoría de las neuropatías motoras ${K8(1140)}</td><td>Suele resolverse en 4–6 semanas ${K8(1140)}</td></tr>
      <tr><th scope="row">Axonotmesis</th><td>Axón lesionado, vaina nerviosa intacta ${K8(1140)}</td><td rowspan="2">Puede haber dolor intenso e incapacidad; si la lesión es reversible, suele resolverse en 3–12 meses ${K8(1140)}</td></tr>
      <tr><th scope="row">Neurotmesis</th><td>Nervio completamente seccionado ${K8(1140)}</td></tr>
    </tbody></table></div>
  <p>Con el diagnóstico y el tratamiento correctos, la mayoría de las lesiones se resuelve, a veces tras meses o años. ${K8(1140)} Durante ese tiempo se recomienda fisioterapia frente a la contractura y la atrofia. ${K8(1140)}</p>
</section>

<section class="wrap blk ders-sec" id="kl32b-basi">
  <h2>Lesiones por presión y por mordedura</h2>
  <p class="intro">Alrededor del 23% de las úlceras por presión se forman en el quirófano. ${K8(1140)} Pueden pasar desapercibidas durante la operación y reconocerse días después. ${K8(1140)}</p>
  ${sekil('basi', 'Los puntos de presión de cada posición', `Elija la posición; vea las zonas de mayor riesgo y el músculo bajo la piel. ${K8(1140)}`, `Los colores no muestran el valor medido de la presión, sino la zona que la fuente considera de mayor riesgo. ${K8(1140)}`)}
  <p>Según la definición renovada del Panel Consultivo Nacional sobre Úlceras por Presión, la lesión por presión es el daño de la piel y/o del tejido subyacente causado por presión o fuerzas de cizallamiento. ${K8(1140)} El primer signo suele ser el <b>eritema que no blanquea</b>. ${K8(1140)} La piel es más resistente que el músculo; una piel de aspecto sano puede enmascarar un daño subyacente extenso. ${K8(1140)} Probablemente se deba a la elevada demanda de oxígeno del músculo. ${K8(1140)}</p>
  <div class="cols">
    <div class="card"><h4>Factores de riesgo</h4><ul><li>Anestesia general y cirugía prolongada ${K8(1140)}</li><li>Presión sobre una prominencia ósea, fuerzas de cizallamiento, deterioro de la piel ${K8(1140)}</li><li>Flujo sanguíneo alterado, inmovilidad, sensibilidad disminuida ${K8(1140)}</li><li>Infección, inflamación, edema, esteroides ${K8(1140)}</li><li>Diabetes, enfermedad vascular periférica, obesidad, IMC bajo, mala nutrición ${K8(1140)}</li><li>Hipotermia e hipotensión, por ejemplo durante la circulación extracorpórea (CEC) ${K8(1140)}</li></ul></div>
    <div class="card"><h4>Dispositivos y cuero cabelludo</h4><p>La cánula nasal, el tubo endotraqueal, la sonda nasogástrica y el collarín pueden causar lesiones por presión. ${K8(1140)}</p><p>La <b>alopecia por presión</b> se produce por isquemia de los folículos pilosos cuando el peso de la cabeza recae durante mucho tiempo en un solo punto, con frecuencia el occipucio. ${K8(1140)} No coloque objetos duros bajo la cabeza, acolche abundantemente y, en cirugías largas, gire la cabeza a intervalos si es posible. ${K8('1140–1141')}</p></div>
  </div>
  <p>En la época de publicación de K8, los autores no habían definido una guía universal de prevención. ${K8(1140)} La prevención es responsabilidad compartida de todo el equipo. ${K8(1140)}</p>
  <h3>Mordedura: el estímulo va a la corteza motora, la herida a la lengua</h3>
  ${sekil('isirik', 'Potencial evocado motor y mandíbula', `Administre el estímulo; compare qué ocurre con la lengua con el bloque de mordida colocado y desplazado. ${K8(1141)}`, `Corte coronal esquemático de la boca. ${K8(1141)}`)}
  <p>Los potenciales evocados motores transcraneales (PEM-Tc) hacen contraer los músculos temporal y masetero; pueden lesionarse la lengua, los labios y los dientes. ${K8(1141)} En esta monitorización, usada en cirugía de columna y cerebral, la frecuencia de lesión que K8 cita de dos series retrospectivas fue del 0,14–0,63%; aproximadamente el 80% de las lesiones fue en la lengua. ${K8(1141)} El cuadro varió desde pequeñas contusiones hasta laceraciones que requirieron sutura en el 15–23% de los lesionados. ${K8(1141)}</p>
  <p>K8 no da ninguna recomendación específica para prevenir la mordedura y la macroglosia. ${K8(1141)} Un bloque de mordida bilateral puede ayudar, pero en el 50% de los casos de macroglosia también había bloque. ${K8(1141)} La medida más importante es colocar bien el bloque y volver a comprobar su posición durante todo el caso. ${K8(1141)}</p>
</section>

<section class="wrap blk ders-sec" id="kl32b-nora">
  <h2>Inclinación de la mesa en anestesia fuera del quirófano (NORA)</h2>
  <p class="intro">Las mesas de procedimientos a menudo carecen de Trendelenburg; en ese caso, ante una hipotensión no se puede inclinar la mesa con la cabecera hacia abajo para aumentar el retorno venoso y el gasto cardiaco. ${K8(1141)}</p>
  ${sekil('nora', 'La misma hipotensión, dos mesas distintas', `Alterne entre el quirófano y la sala de procedimientos; vea cómo responde la mesa a la petición de inclinación con la cabeza abajo. ${K8(1141)}`, `Los dispositivos son esquemáticos. ${K8(1141)}`)}
  <ul>
    <li><b>¿Dónde?</b> Endoscopia digestiva, cateterismo cardiaco, radiología intervencionista, neurorradiología, resonancia magnética y tomografía computarizada. ${K8(1141)}</li>
    <li><b>¿Por qué nos llaman?</b> Por insuficiencia cardiaca congestiva, enfermedad pulmonar u obesidad mórbida, el paciente puede no tolerar la posición necesaria. ${K8(1141)}</li>
    <li><b>Trampa.</b> Las posiciones suelen estar pensadas para el paciente despierto; lo que es seguro despierto puede suponer un riesgo grave bajo anestesia. ${K8(1141)}</li>
    <li><b>Entorno.</b> El lugar es menos familiar, el equipo de posicionamiento es relativamente escaso y la formación del personal es distinta. ${K8(1141)}</li>
    <li><b>Tarea.</b> Planifique con antelación, manténgase siempre alerta; en cada paciente, el anestesiólogo verifica la seguridad de la posición. ${K8(1141)}</li>
  </ul>
  <p>Preparación según las unidades: <a href="#/dersler/klinik/21b">Lección 21b</a>. Para la pérdida de visión perioperatoria, <a href="#/dersler/klinik/27c">resumen breve</a> y <a href="#/dersler/klinik/32c">Lección 32c</a>.</p>
</section>

<section class="wrap blk ders-sec" id="kl32b-p1">
  <h2>Part I · práctica de MTF (varias afirmaciones de verdadero o falso)</h2>
  <p class="intro">Tres preguntas sobre la posición sentada, la lesión nerviosa y la evaluación posoperatoria; marque cada afirmación por separado como verdadera o falsa.</p>
  <div data-viz="mtf" data-q="kl32b-1"></div>
  <div data-viz="mtf" data-q="kl32b-2"></div>
  <div data-viz="mtf" data-q="kl32b-3"></div>
</section>

<section class="wrap blk ders-sec" id="kl32b-p2">
  <h2>Part II · SOE 3 · Anestesia clínica</h2>
  <div class="card soe-soru">
    <h3>Pregunta inicial</h3>
    <p>Se planea una craneotomía en posición sentada para un paciente con un tumor de fosa posterior. La ecocardiografía de contraste ha detectado un FOP. ¿Acepta esta posición? ¿Cómo coloca al paciente y qué monitoriza? Con la duramadre abierta, si cambia el sonido del Doppler y baja la presión arterial, ¿qué hace?</p>
  </div>
  <h3>Esquema de respuesta</h3>
  <ol class="iskelet">
    <li><b>Decisión.</b> El FOP se considera tradicionalmente una contraindicación; una revisión citada en K8 cuestiona este criterio. ${K8(1135)} Explico el riesgo de embolia paradójica. ${K8(1133)} Discuto las opciones con el cirujano y obtengo el consentimiento del paciente. ${K8(1135)}</li>
    <li><b>Preparación.</b> Exploro el movimiento del cuello y pregunto por neuropatías previas. ${K8(1133)} ${K8(1137)} Coloco un catéter venoso central para poder aspirar el aire. ${K8(1135)}</li>
    <li><b>Posición.</b> Siento al paciente de forma gradual, con líquidos y vasopresor preparados. ${K8(1135)} Cadera a menos de 90°, rodillas ligeramente flexionadas, brazos apoyados; entre el mentón y el tórax caben dos dedos. ${K8(1133)} ${K8(1141)}</li>
    <li><b>Monitorización.</b> Interpreto la presión según el nivel del cerebro. ${K8(1135)} Para la EAV uso ETE o Doppler transtorácico; menciono el riesgo de compresión de la lengua y la laringe por la sonda de ETE con el cuello flexionado. ${K8(1135)} ${K8(1141)}</li>
    <li><b>EAV.</b> Pido al cirujano que se detenga, que llene el campo con suero fisiológico y, si es necesario, que aplique cera de hueso. ${K8(1135)} Administro O₂ al 100%, líquidos y un fármaco vasoactivo, y aspiro por el catéter. ${K8(1135)} Si las condiciones quirúrgicas lo permiten, valoro el Trendelenburg en decúbito lateral izquierdo. ${K8(1135)}</li>
    <li><b>Despertar y después.</b> Busco macroglosia, neumoencéfalo y nuevos déficits neurológicos. ${K8(1135)} ${K8(1141)} Exploro de forma sencilla los nervios de las extremidades y lo registro. ${K8(1137)}</li>
  </ol>
  <div class="note"><b>Dibuje/Explique.</b> Dibuje el perfil del paciente sentado: nivel del corazón, nivel del cerebro y la altura entre ambos. Muestre el trayecto del aire desde el seno dural abierto hasta la aurícula derecha; distinga los umbrales de detección de la ETE (0,02 mL/kg) y del DTT (alrededor de 0,05 mL/kg) del volumen letal estimado a partir de datos en animales (3–5 mL/kg). ${K8(1135)}</div>
  <div class="note plain"><b>Posibles preguntas adicionales.</b> (1) ¿Cómo evalúa a un paciente con adormecimiento de los dedos cuarto y quinto dos días después de la operación? ${K8('1138–1140')} (2) En cirugía robótica en Trendelenburg pronunciado, ¿usa hombreras? ${K8(1135)} ${K8('1137–1138')} (3) ¿Por qué solicita la EMG dos veces? ${K8(1140)} (4) ¿Cómo protege la lengua durante la monitorización con PEM-Tc? ${K8(1141)}</div>
</section>

<section class="wrap blk ders-sec" id="kl32b-ozet">
  <h2>Resumen</h2>
  <ul class="ozet">
    <li>En posición sentada la cadera se flexiona menos de 90°, el paciente se sienta de forma gradual y la presión arterial se interpreta según el nivel del cerebro. ${K8('1133–1135')}</li>
    <li>En la EAV, la ETE puede detectar 0,02 mL/kg de aire y el DTT alrededor de 0,05 mL/kg. ${K8(1135)} Aunque el volumen letal estimado es de 3–5 mL/kg, una cantidad menor también puede ser letal. ${K8(1135)} Lo primero en el tratamiento es detener la entrada de aire. ${K8(1135)}</li>
    <li>Deje un espacio de dos dedos entre el mentón y el tórax; la flexión excesiva amenaza el tubo, la lengua y la médula. ${K8(1133)} ${K8(1141)}</li>
    <li>En cirugía robótica, se colocan las vías y las almohadillas antes de acoplar el robot; la inclinación pronunciada se prueba de antemano y la hombrera pone en peligro el plexo braquial. ${K8('1135–1136')}</li>
    <li>La neuropatía ulnar suele comenzar tarde y puede aparecer pese a una posición correcta; respete el límite de 90° de abducción del brazo en supino y proteja la cabeza del peroné en litotomía. ${K8('1137–1139')}</li>
    <li>Ante un déficit nuevo, puede ser útil la evaluación electrofisiológica en la primera semana y a las 4 semanas. ${K8(1140)} La neuroapraxia suele resolverse en 4–6 semanas y la lesión axonal reversible en 3–12 meses. ${K8(1140)}</li>
    <li>La piel de aspecto sano puede ocultar daño muscular. ${K8(1140)} El eritema que no blanquea es un signo precoz. ${K8(1140)} En los PEM-Tc, vuelva a comprobar la posición del bloque de mordida. ${K8('1140–1141')}</li>
    <li>Fuera del quirófano, la mesa puede no permitir el Trendelenburg; es usted quien verifica la seguridad de la posición. ${K8(1141)}</li>
  </ul>
  <div data-viz="tamam" data-modul="klinik" data-bolum="32b"></div>
  <nav class="ders-gec" aria-label="Entre lecciones">
    <a href="#/dersler/klinik/32a">← Fisiología de las posiciones quirúrgicas y riesgos propios de cada posición (supino, litotomía, lateral, prono)</a>
    <a href="#/dersler/klinik/32c">Siguiente: Pérdida de visión perioperatoria (PVP): isquemia retiniana, neuropatía óptica isquémica y guía de prevención de la ASA →</a>
  </nav>
</section>`
  };

  const soru = (no, kok, kaynak, onermeler) => ({ no, kok, kaynak, kagit: 'Paper B · Anestesia clínica', onermeler });

  VERI.sorular['kl32b-1'] = soru(1, 'Sobre la posición sentada y la embolia aérea venosa (EAV):', 'K8 C1 B34 · Posición sentada', [
    { t: 'El Doppler transtorácico es más sensible que la ecocardiografía transesofágica para la EAV.', d: false, n: `Falso. La ETE detecta 0,02 mL/kg de aire y es el monitor más sensible; el Doppler transtorácico, con alrededor de 0,05 mL/kg, es el monitor no invasivo más sensible. ${K8(1135)}` },
    { t: 'Para minimizar el estiramiento del nervio ciático, la flexión de la cadera debe ser inferior a 90°.', d: true, n: `Verdadero. La ligera flexión de las rodillas también reduce el estiramiento. ${K8(1133)}` },
    { t: 'Que no se vea un FOP en la ecocardiografía de contraste confirma que el tabique interauricular está íntegro.', d: false, n: `Falso. Un estudio negativo no garantiza que el tabique esté íntegro. ${K8(1133)}` },
    { t: 'En la EAV, subir el oxígeno inspirado al 100% puede ayudar a reducir el volumen del émbolo mediante desnitrogenación.', d: true, n: `Verdadero. Además favorece el tratamiento de la hipoxemia y la hipotensión. ${K8(1135)}` },
    { t: 'Tras la cirugía de fosa posterior en posición sentada, el neumoencéfalo se detecta raramente en las pruebas de imagen posoperatorias.', d: false, n: `Falso. Se detecta en casi todos los casos; lo muy raro es el neumoencéfalo a tensión. ${K8(1135)}` }
  ]);

  VERI.sorular['kl32b-2'] = soru(2, 'Sobre la lesión perioperatoria de nervios periféricos:', 'K8 C1 B34 · Lesión de nervios periféricos, nervio ulnar, plexo braquial, miembro inferior', [
    { t: 'La presión sobre el nervio ulnar es menor con el antebrazo en supinación que en posición neutra.', d: true, n: `Verdadero. En voluntarios la presión mínima se observó en supinación; la segunda posición adecuada es la neutra. ${K8(1138)}` },
    { t: 'En la mayoría de las neuropatías ulnares que duran más de tres meses, los síntomas comienzan en las primeras 24 horas tras la operación.', d: false, n: `Falso. En el 57% de los casos los síntomas comenzaron después de 24 horas. ${K8(1138)}` },
    { t: 'La colocación lateral de la hombrera puede estirar el plexo braquial al desplazar el hombro hacia el tórax.', d: true, n: `Verdadero. La colocación medial, en cambio, puede comprimir las raíces proximales. ${K8(1138)}` },
    { t: 'La lesión del plexo braquial tras una esternotomía media afecta sobre todo a las raíces C8–T1.', d: true, n: `Verdadero. El estiramiento por la retracción esternal es uno de los mecanismos probables. ${K8(1139)}` },
    { t: 'La lesión del nervio peroneo común se manifiesta con debilidad de la dorsiflexión y la eversión del pie.', d: true, n: `Verdadero. El paciente tiene pie caído, no puede levantar los dedos hacia el dorso ni girar el pie hacia fuera. ${K8(1139)}` }
  ]);

  VERI.sorular['kl32b-3'] = soru(3, 'Sobre la evaluación de la neuropatía posoperatoria y las lesiones por presión y mordedura:', 'K8 C1 B34 · Evaluación, lesiones por presión y mordedura', [
    { t: 'La neuroapraxia es la interrupción del axón dentro de una vaina nerviosa intacta.', d: false, n: `Falso. La neuroapraxia es desmielinización; la lesión del axón con la vaina intacta es axonotmesis. ${K8(1140)}` },
    { t: 'En la denervación muscular, los potenciales de fibrilación aparecen en las primeras horas tras la lesión nerviosa.', d: false, n: `Falso. La actividad espontánea anormal aparece en 1–4 semanas, según la distancia de la lesión al músculo. ${K8(1140)}` },
    { t: 'El músculo es más resistente que la piel a la lesión por presión.', d: false, n: `Falso. La piel es más resistente; por eso puede enmascarar un daño muscular subyacente extenso. ${K8(1140)}` },
    { t: 'En las lesiones por mordedura asociadas a la monitorización con potenciales evocados motores transcraneales, la más afectada es la lengua.', d: true, n: `Verdadero. Aproximadamente el 80% de las lesiones afecta a la lengua. ${K8(1141)}` },
    { t: 'Colocar un bloque de mordida bilateral previene con certeza la macroglosia.', d: false, n: `Falso. En el 50% de los casos de macroglosia había un bloque de mordida. ${K8(1141)}` }
  ]);
})();
