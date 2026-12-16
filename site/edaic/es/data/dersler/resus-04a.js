VERI.sorular = VERI.sorular || {};
(function () {
  'use strict';

  const K8 = (s) => `[[K8 C2 s. ${s}]]`;
  const sekil = (id, baslik, alt = '') =>
    `<div class="viz"><div class="viz-head"><h3>${baslik}</h3></div><div data-viz="rs04a_${id}"></div><p class="viz-cap" aria-live="polite"></p>${alt ? `<p class="viz-foot">${alt}</p>` : ''}</div>`;
  const satir = (ad, metin, s) => `<tr><th scope="row">${ad}</th><td>${metin} ${K8(s)}</td></tr>`;

  const NAV = [
    ['rol', 'Papel del anestesiólogo'],
    ['deprem', 'Terremoto'],
    ['ezilme', 'Aplastamiento'],
    ['tetanoz', 'Tétanos'],
    ['tsunami', 'Tsunami'],
    ['ruzgar', 'Huracán y tornado'],
    ['kitlik', 'Escasez de líquidos'],
    ['triyaj', 'Mando y triaje'],
    ['silah', 'Tiroteo masivo'],
    ['patlama', 'Explosión y torniquete'],
    ['p1', 'Part I'],
    ['p2', 'Part II'],
    ['ozet', 'Resumen']
  ];

  SAYFALAR['dersler/resus/04a'] = {
    grup: 'dersler',
    eyebrow: 'Reanimación y urgencias · Capítulo 4 · Lección 04a · suplemento de Miller',
    baslik: 'Desastres naturales, síndrome de aplastamiento, triaje de víctimas de explosiones y de incidentes con múltiples víctimas, y gestión del mando hospitalario de incidentes',
    lede: `En un desastre, mientras aumenta el número de pacientes pueden fallar el transporte y las comunicaciones, y escasear la electricidad, el oxígeno y el personal. ${K8(609)} Esta lección extrae de desastres reales las conclusiones útiles para el anestesiólogo: qué técnica funcionó, qué se desperdició y quién fue enviado adónde. ${K8('608–618')}`,
    html: `
<nav class="wrap ders-nav" aria-label="En esta lección">${NAV.map(([id, ad], i) => `<button type="button" data-scroll="rs04a-${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="rs04a-rol">
  <h2>Con el edificio en pie, ¿por qué se detiene el hospital? ¿Adónde va el anestesiólogo?</h2>
  <p class="intro">Los planes nacionales, regionales y hospitalarios abarcan la preparación, la respuesta de emergencia y la recuperación. ${K8(608)} El objetivo es evitar nuevas lesiones y reducir el daño aprovechando al máximo los recursos y el personal. ${K8('608–609')} El plan no debe dar por supuesto que el anestesiólogo trabajará únicamente en el quirófano. ${K8(609)}</p>
  ${sekil('hastane', '¿Qué se detiene en un hospital cuando se corta una línea?', `Corte esquemático. Las insignias representan a los anestesiólogos y el papel en movimiento, al mensajero. ${K8('609, 611, 616')}`)}
  <ul>
    <li><strong>Urgencias y lugar del incidente:</strong> si hay suficientes anestesiólogos en quirófano, pero faltan médicos para el triaje y la reanimación, ofrézcase para cubrir esas funciones. ${K8(609)}</li>
    <li><strong>Cuidados intensivos:</strong> la mayoría de los hospitales no cuenta con intensivistas suficientes para todos los heridos graves. ${K8(609)} El anestesiólogo puede asumir este papel de forma temporal; con o sin formación oficial en cuidados intensivos, debe esperar desempeñar un papel clave. ${K8(609)}</li>
    <li><strong>¿Por qué el anestesiólogo?</strong> Reúne en una sola persona el conocimiento de farmacología y fisiología, la reanimación, la experiencia en cuidados críticos y la capacidad de aliviar el dolor. ${K8(609)}</li>
  </ul>
  <h3>La carga propia del equipo que acude al desastre</h3>
  <p>Las largas jornadas, el descanso insuficiente, las lesiones terribles y presenciar el sufrimiento prolongado de los niños pueden afectar a los intervinientes durante meses o años. ${K8(611)} En las primeras horas y días, centrarse en la tarea permite distanciarse de las emociones personales; el trauma físico, mental y emocional se afronta cuando se resuelven las necesidades críticas. ${K8(611)} Entretanto, también se espera que el médico brinde apoyo psicológico a las familias destrozadas. ${K8(611)}</p>
</section>

<section class="wrap blk ders-sec" id="rs04a-deprem">
  <h2>Terremoto: si no hay oxígeno, ¿qué anestesia se realiza?</h2>
  <p class="intro">Tras el terremoto de magnitud 7,0 que sacudió Haití el 12 de enero de 2010, en los primeros días faltaban en tierra oxígeno adicional, condiciones estériles y recursos anestésicos. ${K8('609–610')} La solución fueron los bloqueos de inyección única. ${K8(610)}</p>
  ${sekil('cadir', 'Bloqueo de inyección única en un quirófano de campaña', `Dibujo representativo. La fuente no indica el tipo de bloqueo, el punto de entrada ni si se usó ecografía. ${K8(610)}`)}
  <p>Las amputaciones se hicieron primero con anestesia local. ${K8(610)} Cuando llegaron anestesiólogos con experiencia en bloqueos de inyección única, se pudieron realizar unas 1000 intervenciones, incluidas grandes cirugías ortopédicas; el mismo equipo se encargó también de los cuidados y la analgesia postoperatorios. ${K8(610)}</p>
  <div class="tbl-wrap"><table class="tbl"><caption>Haití 2010: magnitud del desastre y hospital flotante</caption>
    <tbody>
      ${satir('Víctimas', 'Más de 130.000 muertes y 1,5 millones de personas desplazadas', 609)}
      ${satir('Destrucción', 'Más del 80% de las escuelas y más del 50% de los hospitales quedaron destruidos', 609)}
      ${satir('Cuello de botella', 'No había acceso al único aeropuerto del país; durante un tiempo, la Fuerza Aérea de EE. UU. gestionó el tráfico aéreo', 609)}
      ${satir('USNS Comfort', 'Petrolero reconvertido en buque hospital; según el libro, se desplegó frente a las costas de Haití en las primeras 72 h', 609)}
      ${satir('Pacientes', 'Más de 850; 237 eran niños, uno de ellos un recién nacido prematuro', 609)}
      ${satir('Causa más frecuente', 'Lesión musculoesquelética, cerca del 40% de los ingresos', 609)}
      ${satir('Cirugía', '843 procedimientos en 454 pacientes en 5 semanas; 58 amputaciones. [[K8 C2 s. 609]] Estancia media de 8 días', 609)}
    </tbody></table></div>
  <p>La atención a bordo se acercaba a lo «normal» en comparación con las instalaciones en tierra. ${K8(610)} Casi todos los centros médicos de Puerto Príncipe estaban dañados o destruidos; los voluntarios trabajaron en tiendas de campaña y en clínicas improvisadas. ${K8(610)}</p>
</section>

<section class="wrap blk ders-sec" id="rs04a-ezilme">
  <h2>El paciente rescatado de los escombros: ¿por qué el aplastamiento daña el riñón?</h2>
  <p class="intro">El músculo aplastado libera mioglobina por rabdomiólisis; la mioglobina es una nefrotoxina potente. [[K7 s. 2478]]</p>
  ${sekil('ezilme', 'Del músculo aplastado al riñón', 'Representación esquemática. La circulación está simplificada. Las dos vistas no muestran el momento en que empieza la liberación. [[K7 s. 2478]]')}
  <p>El mecanismo y la protección del riñón se tratan en la lección <a href="#/dersler/yogun/04b">Azotemia y lesión renal aguda</a>.</p>
  <div class="note plain"><b>Nota del Atlas.</b> Miller no trata por separado el síndrome de aplastamiento en este capítulo. En la lesión muscular grave, el potasio que pasa a la circulación sobre todo al liberar la compresión puede causar hiperpotasemia, y la mioglobina, lesión renal aguda.</div>
</section>

<section class="wrap blk ders-sec" id="rs04a-tetanoz">
  <h2>En el tétanos, ¿es posible ventilar con mascarilla a pesar del trismo?</h2>
  <p class="intro">En Haití, la baja tasa de vacunación aumentaba el riesgo de tétanos en quienes tenían heridas contaminadas. ${K8(610)} En Haití, los anestesiólogos se encontraron con el tétanos durante la fase de recuperación. ${K8(610)}</p>
  ${sekil('tetanoz', 'En el trismo, ¿qué vía permanece abierta?', `Corte sagital, representativo. ${K8(610)}`)}
  <p>El agente causal es la bacteria anaerobia <em>Clostridium tetani</em>. ${K8(610)} La rigidez cervical intensa, el trismo y la restricción de la pared torácica dificultan tanto el manejo de la vía aérea como la ventilación. ${K8(610)} El efecto de la toxina y el tratamiento se explican en la lección <a href="#/dersler/klinik/10b">Clínica 10b</a>.</p>
  <div class="tbl-wrap"><table class="tbl"><caption>Dos casos en el USNS Comfort</caption>
    <thead><tr><th></th><th>Caso 1</th><th>Caso 2</th></tr></thead>
    <tbody>
      <tr><th scope="row">Técnica</th><td>Apertura bucal pequeña; inducción con sevoflurano inhalado, con mejoría notable de la rigidez generalizada. ${K8(610)} A continuación se administraron varios agentes anestésicos con efecto relajante muscular. ${K8(610)}</td><td>Sevoflurano inhalado y dosis repetidas de anestésicos generales. ${K8(610)} No se administró bloqueante neuromuscular. ${K8(610)}</td></tr>
      <tr><th scope="row">Resultado</th><td>Debilidad muscular persistente, retención de secreciones, neumonía y muerte. ${K8(610)}</td><td>Recuperación completa. ${K8(610)}</td></tr>
    </tbody></table></div>
  <p>En el segundo caso, el equipo aprovechó el efecto relajante muscular del anestésico inhalado y no usó bloqueante neuromuscular. ${K8(610)} El equipo recomendó destinar los fármacos escasos a los pacientes que más los necesitan. ${K8(610)} Los dos casos no demuestran la superioridad de ninguna de las técnicas. ${K8(610)}</p>
</section>

<section class="wrap blk ders-sec" id="rs04a-tsunami">
  <h2>Tsunami: ¿cuál es la ventana de tiempo del equipo sanitario?</h2>
  <p class="intro">Un tsunami es una ola marina de enormes dimensiones provocada por un terremoto submarino, una erupción volcánica u otro gran movimiento geológico. ${K8(611)} Muchas muertes ocurren en la primera fase, por ahogamiento y por el impacto de los escombros; el periodo en que el médico marca la diferencia es posterior. ${K8(611)}</p>
  ${sekil('tsunami', 'Tres fases tras la ola', `El eje temporal no está a escala. ${K8('611–612')}`)}
  <p>El terremoto de magnitud 9,1 del 26 de diciembre de 2004 en el océano Índico generó olas que golpearon las costas de 14 países. ${K8(611)} Murieron más de 230.000 personas, decenas de miles resultaron heridas y unos 5 millones de personas se vieron desplazadas. ${K8(611)} La temporada turística alta y la casi total ausencia de alerta aumentaron las muertes. ${K8(611)} En Aceh, la zona más afectada, las olas superaron los 25 metros y murieron más de 100.000 personas. ${K8(611)}</p>
  <h3>¿Qué encontró el equipo que llegó al día siguiente?</h3>
  <p>En Tailandia, un equipo dirigido por un cirujano y un anestesiólogo, con 17 cirujanos y 6 anestesiólogos, llegó un día después a Phang-Nga y operó a 107 pacientes en 3 días. ${K8(612)}</p>
  <ul>
    <li><strong>Lesiones:</strong> sobre todo heridas de partes blandas y fracturas. ${K8(612)}</li>
    <li><strong>Anestesia:</strong> en su mayoría anestesia general con inducción de secuencia rápida; en pacientes seleccionados, raquídea, regional o local. ${K8(612)}</li>
    <li><strong>Agente:</strong> el único agente inhalado disponible era el halotano. ${K8(612)} El anestesiólogo que acude a un desastre debe saber usar también fármacos antiguos. ${K8(612)}</li>
    <li><strong>Desaturación:</strong> fue más frecuente en quirófano que en otras misiones de rescate. ${K8(612)} Entre las posibles causas figuraban la aspiración de agua de mar y la contusión pulmonar. ${K8(612)} El manejo del ahogamiento se trata en la lección <a href="#/dersler/yogun/04a">Cuidados intensivos 04a</a>.</li>
    <li><strong>Laboratorio:</strong> cuando no se puede acceder al laboratorio, las decisiones sobre líquidos, electrolitos, antibióticos y hemoderivados pueden basarse en la valoración clínica. ${K8(612)}</li>
  </ul>
  <h3>La verdadera carencia: personal sanitario local</h3>
  <p>Se estima que el 60% del personal sanitario de Aceh murió o desapareció. ${K8('612–613')} En la operación de ayuda del USNS Mercy, con 3 quirófanos y 50 camas, se operó a 154 pacientes; solo en el 8,4% el motivo de la cirugía fue directamente el tsunami. ${K8(613)}</p>
  <div class="tbl-wrap"><table class="tbl"><caption>Diferencias con el terremoto</caption>
    <thead><tr><th></th><th>Terremoto de Haití</th><th>Tsunami de 2004 (Aceh)</th></tr></thead>
    <tbody>
      <tr><th scope="row">Perfil de los heridos</th><td>Proporción relativamente alta de lesiones compatibles con la vida ${K8(613)}</td><td>Alta proporción de muertes respecto a los heridos ${K8(613)}</td></tr>
      <tr><th scope="row">Lo más necesario</th><td>Atención prioritaria al trauma y, después, sustituir al personal sanitario perdido ${K8(609)}</td><td>Más que equipos quirúrgicos adicionales, sustituir al personal sanitario perdido ${K8(613)}</td></tr>
      <tr><th scope="row">Anestesia</th><td>En tierra: local y después bloqueo de inyección única ${K8(610)}</td><td>A bordo: anestesia inhalatoria apoyada con opioide y bloqueante neuromuscular ${K8(613)}</td></tr>
    </tbody></table></div>
  <p>Una de las principales razones para elegir anestesia general a bordo fue la barrera idiomática entre el paciente y el anestesiólogo; además, se disponía de poco material para anestesia regional. ${K8(613)} En estas condiciones, el equipo consideró que la recuperación tras una anestesia general era más fácil y segura que tras un bloqueo neuroaxial o regional. ${K8(613)} La sangre también es un recurso escaso: se usaron 122 unidades de concentrado de hematíes, 13 de plasma y 4 de crioprecipitado. ${K8(613)}</p>
  <details class="card"><summary><b>Preparación y relevo para la misión de Aceh (2005)</b></summary>
    <ul>
      <li>Registro actualizado de todas las vacunas habituales; además, vacunas contra la fiebre tifoidea y la hepatitis A. ${K8(612)}</li>
      <li>Profilaxis antipalúdica. ${K8(612)}</li>
      <li>Sala con presión de aire negativa para la tuberculosis activa. ${K8(612)}</li>
      <li>Preparación cultural: en el consentimiento y en las decisiones al final de la vida, las creencias y las leyes locales pueden ser determinantes. ${K8(612)}</li>
      <li>Apoyo dejado al regreso: el equipo donó al hospital local un monitor portátil y fármacos anestésicos. ${K8(613)}</li>
    </ul></details>
</section>

<section class="wrap blk ders-sec" id="rs04a-ruzgar">
  <h2>Huracán y tornado: pocas muertes, interrupciones prolongadas</h2>
  <p class="intro">Un huracán es una tormenta tropical con vientos sostenidos de al menos 74 mi/h (119 km/h). ${K8(613)} Causa menos muertes inmediatas que un terremoto o un tsunami; su carga principal son las inundaciones, los pacientes inaccesibles y la interrupción de los servicios durante meses. ${K8('613–614')}</p>
  ${sekil('ruzgar', 'Casas, árboles y electricidad al aumentar la velocidad del viento', `Esquemático, según la escala de Saffir-Simpson. ${K8(614)}`)}
  <div class="tbl-wrap"><table class="tbl"><caption>Escala de Saffir-Simpson</caption>
    <thead><tr><th>Categoría</th><th>Viento</th><th>Interrupciones y daños esperados</th></tr></thead>
    <tbody>
      <tr><th scope="row">1</th><td>119–153 km/h (74–95 mi/h)</td><td>Daños en tejado, revestimiento y canalones; corte de electricidad de unos días ${K8(614)}</td></tr>
      <tr><th scope="row">2</th><td>154–177 km/h (96–110 mi/h)</td><td>Grandes daños en tejado y fachada; carreteras cortadas; corte casi total de electricidad durante días o semanas ${K8(614)}</td></tr>
      <tr><th scope="row">3</th><td>178–208 km/h (111–129 mi/h)</td><td>Estructura del tejado muy dañada o arrancada; sin electricidad ni agua durante días o semanas ${K8(614)}</td></tr>
      <tr><th scope="row">4</th><td>209–251 km/h (130–156 mi/h)</td><td>Puede derrumbarse la mayor parte del tejado o algunas paredes exteriores. ${K8(614)} La localidad puede quedar aislada, y el corte de electricidad y el problema de alojamiento pueden durar semanas o meses ${K8(614)}</td></tr>
      <tr><th scope="row">5</th><td>≥ 252 km/h (≥ 157 mi/h)</td><td>Puede derrumbarse la mayor parte de las viviendas. ${K8(614)} Los árboles y postes caídos pueden cortar el transporte. ${K8(614)} El corte de electricidad y el problema de alojamiento pueden durar semanas o meses ${K8(614)}</td></tr>
    </tbody></table></div>
  <p>El viento determina la categoría, pero la inundación es un peligro aparte. ${K8(613)} Katrina (agosto de 2005) alcanzó la categoría 5 sobre el golfo con vientos de 175 mi/h y tocó tierra como categoría 3. ${K8(613)} En algunos tramos de la costa de Misisipi, la marea de tormenta superó en 25–28 pies la marea normal. ${K8(613)} En Nueva Orleans el agua rebasó los diques y el 80% de la ciudad quedó anegado. ${K8(613)} Las precipitaciones fueron de 8–14 pulgadas y los daños superaron los 100 mil millones de dólares. ${K8(613)}</p>
  <h3>La tormenta pasa, pero el déficit de personal permanece</h3>
  <ul>
    <li>Los dos mayores hospitales docentes de Nueva Orleans cerraron; el Hospital Charity no volvió a abrir. ${K8(614)}</li>
    <li>Tras Katrina y Rita, el número anual de graduados en anestesiología en Luisiana pasó de 24 en 2004 a 13 en 2007; disminuyó el número de anestesiólogos. ${K8(614)}</li>
    <li>En una encuesta de 2006, el 37% de los anestesiólogos refirió dificultades para cubrir las plazas vacantes de su grupo y el 92% indicó que había aumentado el número diario de casos. ${K8(614)} Aumentaron de forma desproporcionada las pacientes obstétricas sin control prenatal. ${K8(614)}</li>
    <li>Dos facultades de medicina con edificios dañados volvieron a la docencia en 4 semanas usando instalaciones de otras ciudades. ${K8(614)} Encontrar sitio para los estudiantes en prácticas clínicas fue más difícil que trasladar a los de la etapa preclínica. ${K8('613–614')}</li>
  </ul>
  <h3>Tornado: destrucción en segundos y, después, infección fúngica</h3>
  <p>El tornado dura menos, pero destruye en segundos y minutos. El tornado que golpeó Joplin el 22 de mayo de 2011 fue EF-5 en la escala de Fujita mejorada. ${K8(611)} En algunos hospitales falló también el generador de reserva; la cirugía y la anestesia continuaron con linternas. ${K8(611)} Cuando el hospital queda destruido directamente, una de las tareas más difíciles es restablecer la infraestructura, incluido el acceso a la historia clínica electrónica; si hay preparación previa, es posible volver a la atención habitual en un plazo razonable. ${K8(611)}</p>
  <p>Después apareció en un grupo de pacientes <strong>mucormicosis cutánea necrosante</strong>; los casos se distribuían a lo largo del recorrido del tornado. ${K8('611–612')} Ante una infección de herida que progresa tras un desastre, debe pensarse en un patógeno oportunista. ${K8(611)} La cirugía urgente que controla una infección de propagación rápida es crítica para la supervivencia, y el anestesiólogo forma parte de esta cadena. ${K8(611)}</p>
</section>

<section class="wrap blk ders-sec" id="rs04a-kitlik">
  <h2>¿Cómo puede un desastre lejano agotar su suero?</h2>
  <p class="intro">En septiembre de 2017, el huracán María, que bajó de categoría 5 a 4, golpeó Puerto Rico. ${K8(615)} Se interrumpieron el agua, la electricidad, las comunicaciones y el transporte. ${K8('614–615')} Según las estimaciones que recoge el libro, murieron 1000–2800 personas. ${K8('614–615')} Aquí se producía aproximadamente la mitad de las bolsas de suero fisiológico al 0,9% de uso diario en los hospitales de EE. UU. ${K8(615)} Al parar las fábricas, la escasez se extendió a todo el país. ${K8(615)}</p>
  ${sekil('ringer', '¿Cómo controló un centro el consumo semanal de lactato de Ringer?', `Datos del Centro Médico de la Universidad de Nebraska. Las tres últimas unidades se muestran en un solo grupo. Los segmentos de las barras son aproximados; 910 y 892 figuran en el libro. ${K8(615)}`)}
  <p>La primera reacción de muchos hospitales fue buscar suministros en otros países, lo que extendió la escasez a escala internacional. ${K8(615)} La verdadera solución fue evitar el desperdicio y cuestionar cada mililitro. ${K8('608, 615')} Los anestesiólogos elaboraron la estrategia junto con otros médicos, farmacéuticos, personal de enfermería y gestores. ${K8(615)}</p>
  <h3>Medidas de conservación (2017)</h3>
  <ol>
    <li><strong>16 de noviembre:</strong> se renovó el protocolo de lavado y se retiraron las bolsas de 250 mL del sistema Omnicell. ${K8(616)}</li>
    <li><strong>21 de noviembre:</strong> se estandarizaron y restringieron la disponibilidad del electrolito en bolo y su presentación en jeringa. ${K8(616)}</li>
    <li><strong>28 de noviembre:</strong> la infusión de insulina pasó a bomba de jeringa. ${K8(616)} En quirófano, los líquidos empezaron a administrarse con bomba de infusión en lugar de por goteo por gravedad. ${K8('615–616')}</li>
    <li><strong>5 de diciembre:</strong> se actualizó la información de proveedores y se planificó una comunicación activa con ellos. ${K8(616)}</li>
  </ol>
  <p>La escasez obligó además a los equipos a usar líquidos y fármacos distintos de los habituales. ${K8(615)} La lección duradera es que concentrar la producción en una sola región no es sostenible. ${K8(615)}</p>
</section>

<section class="wrap blk ders-sec" id="rs04a-triyaj">
  <h2>Mando y triaje: ¿qué enseñó Bellevue el 11 de septiembre?</h2>
  <p class="intro">El libro no ofrece un esquema de mando aparte. ${K8(616)} El reparto de funciones que se describe aquí se basa en el relato de un anestesiólogo del Hospital Bellevue, situado a 2,5 millas de la zona del atentado. ${K8(616)} La definición de incidente con múltiples víctimas y las prioridades cuando se supera la capacidad se tratan en la <a href="#/dersler/resus/01c">Lección 01c</a>.</p>
  ${sekil('triyaj', '¿Qué color de triaje a la llegada? ¿Quién acompaña al paciente?', `Sistema de tres colores aplicado en Bellevue. ${K8(616)}`)}
  <p>A cada paciente de la categoría amarilla que pudiera necesitar manejo de la vía aérea o sedación se le asignó un residente de anestesiología en sus últimos años de formación o un médico en formación avanzada en cuidados intensivos. ${K8(616)}</p>
  <p>En Bellevue no hubo un fallo grave de infraestructura. ${K8(616)} El equipo recomendó que el ingeniero jefe tenga un papel asignado ante un corte de electricidad o de oxígeno. ${K8(616)}</p>
  <div class="tbl-wrap"><table class="tbl"><caption>Problema y lección extraída</caption>
    <thead><tr><th>Problema</th><th>¿Qué hacer?</th></tr></thead>
    <tbody>
      ${satir('Los teléfonos no funcionaron', 'Debe haber radio y comunicación por satélite de antemano; ante una sobrecarga, no se puede prever cómo se comportará la red de telefonía móvil. [[K8 C2 s. 616]] En Bellevue, los estudiantes de medicina actuaron como mensajeros a las órdenes de los médicos.', 616)}
      ${satir('¿Quién es quién?', 'Que cada uno escriba en la camisa su nombre, su especialidad y su cargo; la comunicación cara a cara se agiliza.', 616)}
      ${satir('Se abrieron innecesariamente envases de líquidos, fármacos y equipos por valor de miles de dólares', 'El material debe abrirse solo tras confirmar la necesidad del paciente.', 616)}
      ${satir('Riesgo de saturación del hospital cercano', 'Planifique con antelación el traslado de pacientes a otros centros de trauma.', 616)}
      ${satir('El hospital de campaña de 100 camas no pudo funcionar a plena capacidad', 'Los recursos anestésicos eran insuficientes; por eso no evalúe la capacidad solo por el número de camas.', 616)}
      ${satir('Posible fallo del suministro eléctrico o de oxígeno', 'Que el ingeniero jefe esté en el equipo; resuelve la avería o activa el plan de reserva.', 616)}
      ${satir('Agotamiento', 'Cuando afloje la primera oleada, que comiencen los turnos obligatorios y se envíe a casa al equipo que debe descansar.', 616)}
    </tbody></table></div>
  <p>En el atentado murieron unas 3000 personas. ${K8(616)} El suceso llevó a los sistemas sanitarios hacia planes de triaje más formales, que dan prioridad a los centros de atención clínica cercanos a los posibles objetivos. ${K8(608)}</p>
</section>

<section class="wrap blk ders-sec" id="rs04a-silah">
  <h2>Tiroteo masivo: ¿por qué engaña el trayecto de la bala?</h2>
  <p class="intro">En la comparación del libro, la bala de fusil es más rápida que la típica bala de pistola y transfiere más energía al tejido. ${K8(617)} Alrededor del trayecto de la bala puede verse un daño tisular extenso. ${K8(617)}</p>
  ${sekil('mermi', 'El mismo órgano, dos balas distintas', `El órgano de ejemplo, la velocidad, la energía y la extensión del daño son esquemáticos. Las barras no indican proporciones numéricas. ${K8(617)}`)}
  <p>En una herida típica de pistola, el radiólogo puede ver una laceración de aproximadamente el ancho de la bala. ${K8(617)} En cambio, tras el ataque con un AR-15 en Parkland, los órganos estaban «aplastados y fragmentados» y el tejido alrededor del trayecto estaba destruido en una zona amplia. ${K8(617)}</p>
  <h3>¿Qué pide por adelantado el anestesiólogo?</h3>
  <ul>
    <li><strong>Acceso vascular:</strong> obtenga un acceso vascular adicional antes o durante la cirugía. ${K8(617)}</li>
    <li><strong>Hemoderivados:</strong> pida pronto hemoderivados adicionales, porque al abrir el abdomen o el tórax puede perderse el efecto de taponamiento. ${K8(617)} El detalle de la transfusión masiva se encuentra en la <a href="#/dersler/resus/01a">Lección 01a</a>.</li>
  </ul>
  <div class="card"><h3>Ficha de caso · Las Vegas, 1 de octubre de 2017</h3>
    <p>Un solo agresor disparó más de 1000 veces desde la planta 32 de un hotel contra la multitud de un concierto; esa noche murieron 58 personas y más de 400 resultaron heridas. ${K8(617)} El anestesiólogo, llamado desde su casa, revisó la máquina, preparó sus fármacos y esperó a su paciente hemodinámicamente inestable; no se pudo salvar al paciente. ${K8(617)} Los demás pacientes ingresaron según el triaje y las cirugías se prolongaron durante días y semanas. ${K8(617)}</p></div>
  <p>El libro define el tiroteo masivo como aquel en que una sola persona mata a tiros a cuatro o más personas. ${K8(617)} Entre 1966 y noviembre de 2018 se contabilizaron 158 episodios en EE. UU. ${K8(617)} El número de muertos es de 1135 en el texto, 186 de ellos niños o jóvenes, y de 1123 en los puntos clave del capítulo. ${K8('608, 617')}</p>
</section>

<section class="wrap blk ders-sec" id="rs04a-patlama">
  <h2>Explosión: ¿cuándo cumple realmente su función un torniquete?</h2>
  <p class="intro">El torniquete es eficaz si está tan apretado que detiene por completo el flujo arterial. ${K8(618)} En Boston, muchos de los colocados no estaban tan apretados. ${K8(618)}</p>
  ${sekil('turnike', 'Flujo arterial al apretar el torniquete', `La relación entre apriete y flujo es esquemática. El control deslizante no muestra un umbral de presión ni una curva de flujo medida. ${K8(618)}`)}
  <p>El 15 de abril de 2013 se produjeron dos explosiones con 12 segundos de diferencia cerca de la línea de meta del Maratón de Boston. ${K8(617)} Murieron tres personas y 264 resultaron heridas; 66 tenían lesiones en las extremidades inferiores. ${K8(617)}</p>
  <div class="tbl-wrap"><table class="tbl"><caption>Boston: demanda asistencial y uso de torniquetes</caption>
    <tbody>
      ${satir('Primeros 90 minutos', 'El 78% de los pacientes tratados en los centros de trauma de la ciudad llegó en este tiempo; los servicios de urgencias se llenaron.', 617)}
      ${satir('Heridos graves', '45 pasaron directamente a quirófano y 11 a cuidados intensivos; 12 requirieron manejo urgente de la vía aérea.', 617)}
      ${satir('Anestesiólogo', 'En más de 100 de los 127 pacientes atendidos asumió una fase de la intervención urgente.', 617)}
      ${satir('66 pacientes con lesiones en extremidades', '29 tenían hemorragia que ponía en peligro la vida en el lugar del suceso; a 27 de ellos se les colocó un torniquete.', 618)}
      ${satir('27 torniquetes', 'Todos fueron improvisados y el más usado fue un tubo de goma sujeto con una pinza de Kelly. [[K8 C2 s. 618]] El 63% fue colocado por personas ajenas al personal de emergencias sanitarias.', 618)}
    </tbody></table></div>
  ${sekil('dogaclama', 'Torniquete improvisado y comercial', `El torniquete comercial de la derecha está diseñado para ocluir la arteria. ${K8(618)}`)}
  <p>La proximidad de varios grandes centros de trauma probablemente redujo la mortalidad. ${K8(617)} Lo que despertó de nuevo el interés por el uso prehospitalario del torniquete fueron las lesiones por artefactos explosivos improvisados en Irak y Afganistán. ${K8('617–618')} Los tipos de dispositivos y el control prehospitalario de la hemorragia se tratan en la <a href="#/dersler/resus/03">Lección 03</a>.</p>
  <h3>Las dos tareas del equipo de anestesia</h3>
  <ul>
    <li><strong>Enseñar:</strong> el equipo de anestesia, que conoce bien el torniquete por la cirugía ortopédica, debe enseñar el uso correcto al personal sanitario y a los primeros intervinientes voluntarios. ${K8(618)} Los expertos también han recomendado dotar de torniquetes comerciales a todo el personal de los servicios de emergencias sanitarias. ${K8(618)}</li>
    <li><strong>Comprobar:</strong> en el hospital, vuelva a comprobar que cada torniquete colocado en el lugar del incidente detiene el flujo arterial. ${K8(618)}</li>
  </ul>
  <div class="note plain"><b>Nota del Atlas.</b> Miller no clasifica las lesiones por explosión en este capítulo. ${K8('617–618')} En la clasificación establecida, el daño primario procede de la onda de presión (pulmón, tímpano, intestino), el secundario de los fragmentos proyectados, el terciario del desplazamiento violento del cuerpo y el cuaternario de otros efectos como quemaduras, humo y aplastamiento.</div>
  <h3>Si el herido es el agresor</h3>
  <p>Los dos autores del atentado de Boston llegaron al hospital gravemente heridos; uno murió y el otro sobrevivió. ${K8(618)} El médico deja a un lado las emociones que suscita la situación, se centra en los datos anatómicos y fisiológicos y presta la mejor atención posible. ${K8(618)} El principio de «no hacer daño» no cambia en ninguna circunstancia. ${K8(618)}</p>
  <p>Las amenazas químicas, biológicas, radiológicas y nucleares, el equipo de protección y las pandemias se tratan en la <a href="#/dersler/resus/04b">Lección 04b</a>.</p>
</section>

<section class="wrap blk ders-sec" id="rs04a-p1">
  <h2>Part I · Práctica MTF (varios enunciados de verdadero o falso)</h2>
  <p class="intro">Evalúe cada afirmación por separado; una pregunta puede tener varias respuestas verdaderas.</p>
  <div data-viz="mtf" data-q="rs04a-1"></div>
  <div data-viz="mtf" data-q="rs04a-2"></div>
  <div data-viz="mtf" data-q="rs04a-3"></div>
</section>

<section class="wrap blk ders-sec" id="rs04a-p2">
  <h2>Part II · SOE · Explosión en el centro de la ciudad</h2>
  <div class="card soe-soru">
    <h3>Pregunta inicial</h3>
    <p>Durante una celebración en el centro de la ciudad se han producido dos explosiones. Su hospital es el centro de trauma más cercano al lugar del suceso y usted es el anestesiólogo de guardia. Las líneas telefónicas están saturadas y llegan a la puerta los primeros heridos. ¿Qué hace durante la primera hora y en qué orden?</p>
  </div>
  <h3>Esquema de respuesta</h3>
  <ol class="iskelet">
    <li><strong>Comunicación y funciones:</strong> active el plan de desastres; use radio o comunicación por satélite y, si hace falta, mensajeros. ${K8(616)} Que todos lleven escritos su nombre, su especialidad y su cargo. ${K8(616)}</li>
    <li><strong>Anticipe la oleada:</strong> en los centros de trauma de Boston, el 78% de los pacientes tratados llegó en los primeros 90 minutos. ${K8(617)} Revise el plan de derivación a otros centros de trauma. ${K8('616–617')}</li>
    <li><strong>Triaje:</strong> verde, amarillo, rojo. ${K8(616)} Asigne un residente de anestesiología en sus últimos años de formación o un médico en formación avanzada en cuidados intensivos al paciente de la categoría amarilla que pueda necesitar manejo de la vía aérea o sedación. ${K8(616)}</li>
    <li><strong>Hemorragia:</strong> confirme que cada torniquete detiene el flujo arterial. ${K8(618)}</li>
    <li><strong>Quirófano:</strong> prepare la máquina y los fármacos, y abra los equipos estériles y los líquidos cuando se confirme la necesidad. ${K8('616–617')}</li>
    <li><strong>Infraestructura:</strong> hable con el ingeniero sobre el plan de reserva de oxígeno y electricidad. ${K8(616)}</li>
    <li><strong>Mantenga el esfuerzo:</strong> redistribuya al equipo entre urgencias, quirófano y cuidados intensivos; cuando disminuya la primera oleada de pacientes, pase a turnos y vigile la carga psicológica del equipo. ${K8('609, 611, 616')}</li>
  </ol>
  <div class="note"><b>Dibuje/Explique.</b> Dibuje un esquema de triaje que parta de la puerta en tres ramas: verde, amarillo, rojo. ${K8(616)} En la rama amarilla añada la decisión «¿puede necesitar manejo de la vía aérea o sedación?» y la persona que acompañará al paciente. ${K8(616)}</div>
  <div class="note plain"><b>Posibles preguntas adicionales.</b> En Haití, sin oxígeno adicional, ¿qué técnicas usó el equipo en las amputaciones? ${K8(610)} En el primer caso de tétanos con trismo, ¿cómo se hizo la inducción? ${K8(610)} Tras un tsunami, ¿qué puede explicar la desaturación en quirófano? ${K8(612)} ¿Por qué una herida de fusil es distinta de una de pistola? ${K8(617)} ¿Qué cambiaría en el quirófano ante la escasez de suero? ${K8(615)} ¿Qué cambia si le dicen que el herido es el agresor? ${K8(618)}</div>
</section>

<section class="wrap blk ders-sec" id="rs04a-ozet">
  <h2>Resumen</h2>
  <ul class="ozet">
    <li>En un desastre, el anestesiólogo debe estar preparado para trabajar también fuera del quirófano: en urgencias, en el lugar del incidente y en cuidados intensivos. ${K8(609)}</li>
    <li>Con oxígeno y recursos anestésicos limitados, el bloqueo de inyección única permite incluso grandes cirugías ortopédicas. ${K8(610)}</li>
    <li>En Haití fue posible ventilar con mascarilla a pesar del trismo. ${K8(610)} En el segundo caso de tétanos, el equipo no usó bloqueante neuromuscular. ${K8(610)}</li>
    <li>En el tsunami, el periodo en que el equipo salva vidas y extremidades es la segunda fase; ante una desaturación, piense en la aspiración y la contusión pulmonar. ${K8('611–612')}</li>
    <li>El huracán comienza a 119 km/h. ${K8(613)} Un huracán lejano puede agotar sus existencias de suero; evitar el desperdicio es importante. ${K8('613, 615')}</li>
    <li>La lección de Bellevue: comunicación de reserva, identificación visible, material que se abre solo con necesidad confirmada, plan de derivación previo y turnos obligatorios. ${K8(616)}</li>
    <li>En las lesiones destructivas por arma de fuego, obtenga un acceso vascular adicional antes o durante la cirugía y pida pronto hemoderivados, previendo la pérdida del taponamiento. ${K8(617)}</li>
    <li>No se fíe de un torniquete ya colocado; compruebe que detiene el flujo arterial. ${K8(618)}</li>
  </ul>
  <div data-viz="tamam" data-modul="resus" data-bolum="04a"></div>
  <nav class="ders-gec" aria-label="Entre lecciones">
    <a href="#/dersler/resus/03">← Modelos de SEM prehospitalarios, intervenciones tempranas en trauma (ATX, REBOA), toxíndromes y criterios de derivación a centros de quemados</a>
    <a href="#/dersler/resus/04b">Siguiente: amenazas QBRN (agentes nerviosos, vesicantes, radiológicos/biológicos), descontaminación, EPI y pandemias de alta contagiosidad →</a>
  </nav>
</section>`
  };

  const soru = (no, kok, kaynak, onermeler) => ({ no, kok, kaynak, kagit: 'Paper B · Reanimación', onermeler });

  VERI.sorular['rs04a-1'] = soru(1, '¿Cuáles de las siguientes afirmaciones sobre la anestesia en una zona de desastre con recursos limitados son verdaderas?', 'K8 C2 B68 · Terremoto, tétanos y tsunami', [
    { t: 'En el terremoto de Haití de 2010, la causa más frecuente de ingreso en el hospital flotante fue el ahogamiento.', d: false, n: 'Falso. La causa más frecuente fue la lesión musculoesquelética, que supuso cerca del 40% de los ingresos [[K8 C2 s. 609]].' },
    { t: 'En un paciente con tétanos y trismo, la ventilación con mascarilla puede ser viable.', d: true, n: 'Verdadero. En los casos descritos, la vía nasal permaneció abierta a pesar del trismo [[K8 C2 s. 610]].' },
    { t: 'De los dos pacientes con tétanos descritos en Haití, falleció el que recibió anestesia con sevoflurano sin bloqueante neuromuscular.', d: false, n: 'Falso. Ese paciente se recuperó por completo; el que murió recibió varios agentes con efecto relajante muscular [[K8 C2 s. 610]].' },
    { t: 'En la primera fase del tsunami, el equipo sanitario puede evitar la mayoría de las muertes.', d: false, n: 'Falso. En la primera fase la muerte es súbita y el personal sanitario no tiene papel; la atención que salva vidas y extremidades se presta en la segunda fase [[K8 C2 s. 611]].' },
    { t: 'La mayor frecuencia de desaturación intraoperatoria tras el tsunami de 2004 puede estar relacionada con la aspiración de agua de mar y la contusión pulmonar.', d: true, n: 'Verdadero. La desaturación se observó con más frecuencia que en otras operaciones de rescate [[K8 C2 s. 612]].' }
  ]);

  VERI.sorular['rs04a-2'] = soru(2, '¿Cuáles de las siguientes afirmaciones sobre huracanes, tornados y escasez de suministros son verdaderas?', 'K8 C2 B68 · Desastres por viento y conservación de líquidos', [
    { t: 'Una tormenta tropical se denomina huracán cuando su viento sostenido máximo alcanza los 119 km/h.', d: true, n: 'Verdadero. El límite es 74 mi/h [[K8 C2 s. 613]].' },
    { t: 'En la escala de Saffir-Simpson, un viento sostenido de 180 km/h corresponde a la categoría 3.', d: true, n: 'Verdadero. La categoría 3 abarca 178–208 km/h [[K8 C2 s. 614]].' },
    { t: 'El huracán Katrina tocó tierra como huracán de categoría 5.', d: false, n: 'Falso. Alcanzó la categoría 5 sobre el golfo de México y tocó tierra como categoría 3 [[K8 C2 s. 613]].' },
    { t: 'Tras el tornado de Joplin se observaron casos de mucormicosis cutánea necrosante.', d: true, n: 'Verdadero. La infección oportunista es una de las consecuencias tardías de los desastres naturales y requirió un tratamiento extenso [[K8 C2 s. 611]].' },
    { t: 'Cuando escasean los líquidos, una estrategia de ahorro consiste en administrar los líquidos intravenosos mediante una bomba de infusión en quirófano.', d: true, n: 'Verdadero. Se usó una bomba en lugar del goteo por gravedad [[K8 C2 s. 615–616]].' }
  ]);

  VERI.sorular['rs04a-3'] = soru(3, '¿Cuáles de las siguientes afirmaciones sobre la gestión hospitalaria tras un atentado y el control de la hemorragia son verdaderas?', 'K8 C2 B68 · 11 de septiembre, tiroteo masivo y Boston', [
    { t: 'Según la experiencia del 11 de septiembre, los líquidos, fármacos y equipos deben abrirse y prepararse en bloque sin confirmar la necesidad del paciente.', d: false, n: 'Falso. La mayor parte del material abierto se desperdició; debía usarse una vez confirmada la necesidad [[K8 C2 s. 616]].' },
    { t: 'En el código de colores usado en Bellevue, el amarillo indica al paciente que puede pasar a ser urgente.', d: true, n: 'Verdadero. El verde indica un caso no urgente y el rojo, una lesión súbita que pone en peligro la vida [[K8 C2 s. 616]].' },
    { t: 'El daño causado en los órganos por un fusil de asalto como el AR-15 se limita a una laceración del ancho de la bala.', d: false, n: 'Falso. Ese trayecto corresponde a la herida típica de pistola; la bala de fusil destruye el tejido en una zona amplia alrededor de su trayecto [[K8 C2 s. 617]].' },
    { t: 'Los 27 torniquetes examinados en el atentado del Maratón de Boston fueron todos improvisados.', d: true, n: 'Verdadero. Ninguno de los 27 era un dispositivo comercial fabricado para ocluir la arteria [[K8 C2 s. 618]].' },
    { t: 'En el hospital debe volver a comprobarse que un torniquete colocado en el lugar del incidente detiene el flujo arterial.', d: true, n: 'Verdadero. En Boston, muchos torniquetes no estaban lo bastante apretados como para detener por completo el flujo arterial [[K8 C2 s. 618]].' }
  ]);
})();
