VERI.sorular = VERI.sorular || {};
(function () {
  'use strict';

  const K8 = (s) => `[[K8 C2 s. ${s}]]`;
  const sekil = (id, baslik, alt = '') =>
    `<div class="viz"><div class="viz-head"><h3>${baslik}</h3></div><div data-viz="rs05a_${id}"></div><p class="viz-cap" aria-live="polite"></p>${alt ? `<p class="viz-foot">${alt}</p>` : ''}</div>`;
  const satir = (ad, ...h) => `<tr><th scope="row">${ad}</th>${h.map((x) => `<td>${x}</td>`).join('')}</tr>`;

  const NAV = [
    ['akim', '¿Por qué se detiene el flujo?'],
    ['basi', 'Número de compresiones'],
    ['sok', 'Descarga única y descargas apiladas'],
    ['izlem', 'Monitorización fisiológica'],
    ['havayolu', 'Ventilación y capnografía'],
    ['ilac', 'AESP, asistolia, fármacos'],
    ['eko', 'Ecografía en la parada'],
    ['mekanik', 'Compresión mecánica'],
    ['lvad', 'Paciente con DAVI'],
    ['tyk', 'Corazón artificial total'],
    ['ekpr', 'RCPE y después'],
    ['p1', 'Part I'],
    ['p2', 'Part II'],
    ['ozet', 'Resumen']
  ];

  SAYFALAR['dersler/resus/05a'] = {
    grup: 'dersler',
    eyebrow: 'Reanimación y urgencias · Capítulo 5 · Lección 05a · suplemento de Miller',
    baslik: 'Monitorización fisiológica de la RCP de alta calidad (ETCO₂, PPC), manejo de la parada en el paciente con DAVI y RCPE (ECMO-RCP)',
    lede: `En los primeros minutos de una parada no hipóxica, lo que limita sobre todo el aporte de oxígeno a los tejidos es el flujo sanguíneo. ${K8('1154')} Esta lección explica cómo evaluar el flujo a pie de cama y qué hacer con el paciente en quien las compresiones torácicas no funcionan o no bastan.`,
    html: `
<nav class="wrap ders-nav" aria-label="En esta lección">${NAV.map(([id, ad], i) => `<button type="button" data-scroll="rs05a-${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="rs05a-akim">
  <h2>¿Cuándo se detiene la sangre tras la parada del corazón?</h2>
  <p class="intro">El flujo sanguíneo no se interrumpe en el instante en que el corazón se detiene; continúa hasta que desaparece el gradiente de presión entre la aorta y el corazón derecho. ${K8('1154')}</p>
  ${sekil('akim', 'El gradiente de presión se disipa y las compresiones lo restablecen', `Las curvas son esquemáticas; el tiempo de igualación y el gasto de la RCP proceden del libro. ${K8('1154')}`)}
  <p>El mismo proceso ocurre entre la arteria pulmonar y la aurícula izquierda. A medida que disminuye el gradiente, el llenado del corazón izquierdo se reduce, el del corazón derecho aumenta y los vasos de capacitancia venosa se dilatan. Hacia los 5 minutos las presiones se igualan y cesa el flujo coronario y cerebral. ${K8('1154')}</p>
  <ul>
    <li><strong>En la compresión:</strong> la ecocardiografía transesofágica (ETE) muestra el cierre de las válvulas tricúspide y mitral, la reducción de ambos ventrículos y la eyección de la sangre hacia las arterias. ${K8('1154')} Las teorías de la bomba cardiaca y de la bomba torácica están en la <a href="#/dersler/resus/02a">Lección 02a</a>; en la bomba torácica, las válvulas venosas de la entrada torácica impiden el flujo retrógrado. ${K8('1154')}</li>
    <li><strong>En la relajación:</strong> el gradiente de presión entre las venas sistémicas y la cavidad torácica llena el corazón. ${K8('1154')}</li>
    <li><strong>En la hiperventilación:</strong> incluso un pequeño aumento de la presión intratorácica reduce el retorno venoso, la perfusión coronaria y cerebral y la probabilidad de recuperación de la circulación espontánea (RCE). ${K8('1154')}</li>
  </ul>
  <p>Incluso con compresiones ininterrumpidas y eficaces, el gasto es como máximo del 25–30% del normal. Si la causa no es la hipoxia, el oxígeno pulmonar basta durante los primeros minutos; por eso las compresiones preceden a la ventilación. ${K8('1154')} El libro recomienda ventilar primero en la asfixia y el ahogamiento. ${K8('1158')}</p>

  <div class="tbl-wrap"><table class="tbl"><caption>Resultados de la parada cardiaca según el libro ${K8('1154')}</caption>
    <thead><tr><th scope="col">Grupo</th><th scope="col">Supervivencia (hasta el alta en EE. UU.)</th></tr></thead>
    <tbody>
      ${satir('EE. UU., parada extrahospitalaria no traumática (adultos reanimados)', '10,4%')}
      ${satir('EE. UU., parada intrahospitalaria en adultos', '22,3–25,5%')}
      ${satir('Europa, parada extrahospitalaria', '2,6–10,7% (supervivencia global)')}
    </tbody></table></div>
  <p>En EE. UU., la parada cardiaca causa más de 500.000 muertes al año. El 70% de las paradas extrahospitalarias ocurre en el domicilio y alrededor del 50% no tiene testigos. ${K8('1154')} La mayoría de las muertes tras una parada súbita se produce en las primeras 24 horas. ${K8('1154')}</p>
  <p>Los componentes de la RCP moderna se fueron reuniendo a partir de la década de 1950: Elam y Safar aportaron la ventilación boca a boca, Kouwenhoven las compresiones torácicas y Beck y Zoll la desfibrilación. Las primeras normas de consenso se publicaron en 1966. ${K8('1154')} Las recomendaciones del libro se basan en las guías de la American Heart Association (AHA) de 2015 y en su actualización de 2017; las guías ya no se renuevan cada cinco años, sino mediante una evaluación continua de la evidencia. ${K8('1154–1155')} Las recomendaciones europeas actuales están en la <a href="#/dersler/literatur/01">lección sobre el ERC 2025</a>.</p>
</section>

<section class="wrap blk ders-sec" id="rs05a-basi">
  <h2>¿Cómo influyen la frecuencia y las interrupciones en el número de compresiones?</h2>
  <p class="intro">El número total de compresiones es un determinante importante de la RCE y se asocia con la probabilidad de supervivencia con buen resultado neurológico. Lo determinan dos factores: la frecuencia de compresión y la fracción de compresión, es decir, la parte del tiempo de RCP en que se comprime. ${K8('1157')}</p>
  ${sekil('sayac', '¿Cuántas compresiones dio en dos minutos?', `Número = frecuencia × fracción × 2 min (cálculo del Atlas). El dibujo de la profundidad es esquemático. ${K8('1157')}`)}
  <ul>
    <li><strong>Frecuencia de 100–120/min.</strong> El límite superior se añadió después, porque en un gran estudio de registro las frecuencias superiores a 140/min se acompañaban de una profundidad insuficiente. ${K8('1157')}</li>
    <li><strong>Profundidad de al menos 5 cm y como máximo 6 cm.</strong> Los dispositivos de retroalimentación muestran que las compresiones no suelen ser demasiado profundas, sino demasiado superficiales. Sin dispositivo, es difícil estimar la profundidad. ${K8('1157')}</li>
    <li><strong>Reexpansión torácica completa.</strong> Las compresiones demasiado rápidas y enérgicas dificultan la reexpansión torácica y el retorno venoso. ${K8('1157')}</li>
    <li><strong>Interrupciones de menos de 10 segundos.</strong> ${K8('1156')} Reducir las pausas para la vía aérea, la ventilación y el análisis del desfibrilador externo automático (DEA) aumenta la fracción. ${K8('1157')}</li>
    <li><strong>Quien comprime se releva cada 2 minutos,</strong> o antes si se fatiga. ${K8('1160')}</li>
  </ul>

  <div class="tbl-wrap"><table class="tbl"><caption>RCP de alta calidad según la edad (AHA 2015) ${K8('1156')}</caption>
    <thead><tr><th scope="col">Componente</th><th scope="col">Adulto y adolescente</th><th scope="col">Niño (1 año–pubertad)</th><th scope="col">Lactante (&lt;1 año, excepto recién nacido)</th></tr></thead>
    <tbody>
      ${satir('Compresiones/ventilaciones sin vía aérea avanzada', '30:2 (1 o 2 reanimadores)', '30:2 con 1 reanimador; 15:2 con 2 o más', '30:2 con 1 reanimador; 15:2 con 2 o más')}
      ${satir('Profundidad', 'Al menos 5 cm, como máximo 6 cm', 'Al menos 1/3 del diámetro anteroposterior, unos 5 cm', 'Al menos 1/3 del diámetro anteroposterior, unos 4 cm')}
      ${satir('Manos', 'Dos manos, mitad inferior del esternón', 'Dos manos en la mitad inferior del esternón; en un niño muy pequeño puede bastar una', 'Un reanimador: dos dedos. Al menos dos reanimadores: dos pulgares con las manos rodeando el tórax. En ambos casos, centro del tórax, justo por debajo de la línea intermamilar')}
      ${satir('Cuándo pedir ayuda si está solo', 'Si no hay teléfono, pida primero ayuda y traiga el DEA y luego inicie la RCP; si hay alguien con usted, envíelo', 'Colapso presenciado: como en el adulto. No presenciado: primero 2 min de RCP, luego ayuda y DEA', 'Colapso presenciado: como en el adulto. No presenciado: primero 2 min de RCP, luego ayuda y DEA')}
    </tbody></table></div>
  <p>En la tabla de la AHA 2015, con la vía aérea avanzada se administran compresiones continuas a 100–120/min en todas las edades y una ventilación cada 6 segundos (10/min). ${K8('1156')}</p>

  <div class="note plain"><b>Nota del Atlas.</b> La AHA 2025 recomienda en lactantes, en lugar de la técnica de dos dedos, el talón de una mano o la técnica de los dos pulgares con las manos rodeando el tórax. Durante la RCP con vía aérea avanzada en lactantes y niños, la recomendación actual de la AHA es de 20–30 ventilaciones por minuto.</div>
  <p>Un reanimador único sigue, en el adulto en que no se sospecha asfixia, la secuencia circulación, vía aérea y respiración (C-A-B). En el hospital, en cambio, la compresión, la vía aérea, la ventilación, el ritmo y la descarga se llevan a cabo en un equipo entrenado, de forma simultánea y con tareas repartidas de antemano. Para analizar bien el ritmo puede seguir siendo necesario interrumpir las compresiones; reanude la compresión inmediatamente después del análisis. ${K8('1156')}</p>

  <h3>Reconocimiento y reanimador testigo</h3>
  <p>Compruebe primero la seguridad del entorno y la respuesta. Si no responde, pida ayuda, active el sistema de emergencias y haga traer un DEA. Si hay respiración normal y pulso, vigile hasta que llegue el equipo. ${K8('1155')} Los profesionales también tienen dificultad para detectar un pulso débil. Compruebe el pulso y la respiración a la vez, durante 10 segundos como máximo; si no hay respiración normal ni un pulso claramente palpable, inicie la RCP. No se deje confundir por movimientos convulsivos o una respiración agónica: si no responde y la respiración es anormal, se presupone una parada. ${K8('1156')} En el algoritmo del adulto de la AHA 2015, si hay pulso pero no respiración normal, administre una ventilación cada 5–6 segundos (10–12/min) y compruebe el pulso cada 2 minutos. Si el pulso desaparece, inicie la RCP. ${K8('1155')} La sospecha de opioides está en la <a href="#/dersler/resus/05b">Lección 05b</a>.</p>
  <p>Fuera del hospital, la supervivencia depende de la RCP por testigos y de la desfibrilación en un ritmo desfibrilable. Dentro del hospital se suma el reconocimiento del paciente que se deteriora antes de la parada. ${K8('1157')} En la parada de causa cardiaca del adulto, la RCP solo con compresiones y la de compresiones más ventilación ofrecen una supervivencia similar; además, la técnica de solo compresiones es fácil de explicar por teléfono. En el ahogamiento, en la RCP prolongada y en el niño, la persona entrenada también administra ventilaciones. ${K8('1157')} El testigo realiza como mínimo compresiones torácicas y las mantiene hasta que el DEA esté listo, el equipo tome el relevo o el paciente se mueva. ${K8('1157')}</p>
</section>

<section class="wrap blk ders-sec" id="rs05a-sok">
  <h2>¿Por qué una sola descarga seguida de compresiones inmediatas?</h2>
  <p class="intro">Aunque la descarga termine la fibrilación ventricular (FV), la circulación eficaz puede no iniciarse de inmediato. Por lo común sigue un breve periodo de asistolia o de actividad eléctrica sin pulso (AESP), durante el cual las compresiones aseguran la perfusión de los órganos y la circulación de los fármacos. ${K8('1158')}</p>
  ${sekil('sok', 'Los primeros segundos tras la descarga', `El ECG, los trazados de presión y la escala de tiempo son esquemáticos. En la serie de tres descargas, la FV persiste hasta la última. ${K8('1158')}`)}
  <div class="tbl-wrap"><table class="tbl"><caption>Evidencia sobre la estrategia de descarga</caption>
    <thead><tr><th scope="col">Pregunta</th><th scope="col">Respuesta</th></tr></thead>
    <tbody>
      ${satir('¿Primero compresión o primero descarga?', `La recomendación antigua era comprimir primero en la parada sin testigos o cuando la RCP se retrasaba más de 4 minutos. Dos ensayos aleatorizados no mostraron beneficio. En la parada presenciada, use el desfibrilador en cuanto llegue; hasta entonces y mientras se prepara, comprima. ${K8('1157')}`)}
      ${satir('¿Una descarga o tres descargas apiladas?', `Entre una descarga única seguida de 2 min de RCP y series de tres descargas con 1 min de RCP intercalado, la supervivencia a 1 año y la recurrencia de la FV no difirieron. Se recomienda una descarga única. ${K8('1158')}`)}
      ${satir('Dónde encajan las descargas apiladas', `Solo se consideran en cirugía cardiaca o en el laboratorio de hemodinámica, en un paciente con monitorización invasiva y parches ya colocados. ${K8('1158')} En un estudio, en la parada por FV/TV monitorizada en el hospital, las descargas apiladas se asociaron con mayores tasas de RCE y de supervivencia. ${K8('1158')}`)}
      ${satir('Energía', `Monofásico: una sola descarga de 360 J. ${K8('1157')} En bifásico suelen bastar 150–200 J ${K8('1157')}; en el algoritmo prima la recomendación del fabricante (ejemplo de primera dosis: 120–200 J). ${K8('1160')} Si no conoce el dispositivo, elija la energía máxima. ${K8('1158')}`)}
      ${satir('Siguiente descarga', `La energía fija o creciente se elige según el fabricante. ${K8('1158')} En la estrategia de energía creciente, esta se aumenta hasta que cesa la FV; si el ritmo recurre, se usa la energía que ya funcionó. ${K8('1159')}`)}
    </tbody></table></div>
  <p>Con el desfibrilador manual también rige la secuencia del DEA: comprima mientras se colocan los parches, comprima inmediatamente después de la descarga, compruebe el ritmo a los 2 minutos y descargue solo en FV y taquicardia ventricular (TV) rápida sin pulso. ${K8('1158')} Si la primera descarga no restablece la circulación, en el paciente sin vía aérea avanzada, 2 minutos de RCP equivalen a 5 ciclos de 30:2. ${K8('1159–1160')} Si hay signos claros de RCE, no se espera este tiempo. ${K8('1159')} En este intervalo, sin interrumpir las compresiones, se canaliza una vía periférica; puede considerarse un dispositivo supraglótico o la intubación. ${K8('1160')}</p>
  <p>La FV y la TV sin pulso son los ritmos más frecuentes ${K8('1157')} y más tratables en la parada presenciada del adulto. Lo que mejora la supervivencia no es un fármaco, sino la descarga precoz; por eso se instalan DEA en lugares públicos. ${K8('1159')} El DEA se introdujo en 1979; analiza el ritmo por sí mismo y un testigo entrenado coloca los parches y pulsa el botón cuando se le indica. ${K8('1157')}</p>
  <p>La RCP rara vez corrige la FV; al llevar oxígeno y energía al miocardio, prolonga la duración de la FV y gana tiempo para la descarga. ${K8('1157')} No se ha demostrado la superioridad de una forma de onda bifásica sobre otra. ${K8('1158')} Los dispositivos, el retraso en el lugar de los hechos y la energía según el ritmo están en la <a href="#/dersler/resus/02b">Lección 02b</a>.</p>
</section>

<section class="wrap blk ders-sec" id="rs05a-izlem">
  <h2>¿Genera flujo la compresión? Léalo en el monitor</h2>
  <p class="intro">Mientras la ventilación minuto y la producción de CO₂ son constantes, los cambios del CO₂ al final de la espiración (PETCO₂, ETCO₂) reflejan el flujo sanguíneo pulmonar y, por tanto, el gasto cardiaco. ${K8('1158')}</p>
  ${sekil('izlem', 'Compresiones deficientes, compresiones eficaces, recuperación de la circulación', `Las ondas y los valores del monitor son ejemplos. Los umbrales proceden del libro. ${K8('1158')} ${K8('1160')}`)}
  <div class="tbl-wrap"><table class="tbl"><caption>¿Qué dice cada cifra?</caption>
    <thead><tr><th scope="col">Medición</th><th scope="col">Umbral y significado</th></tr></thead>
    <tbody>
      ${satir('PETCO₂', `&lt;10 mmHg: corrija la calidad de las compresiones. ${K8('1160')} En los modelos matemáticos, el mejor predictor de RCE fue que, en cada evaluación entre el minuto 5 y el 10 tras la intubación, la PETCO₂ máxima hasta ese momento superara 20 mmHg. ${K8('1158')}`)}
      ${satir('Línea arterial, presión de relajación (diastólica)', `&lt;20 mmHg: corrija la calidad de las compresiones. ${K8('1160')}`)}
      ${satir('RCE', `Pulso y presión arterial; aumento brusco y sostenido de la PETCO₂ (por lo común ≥40 mmHg); onda espontánea en la línea arterial. ${K8('1160')}`)}
      ${satir('Presión de perfusión coronaria (PPC), saturación venosa central', `Ambas mediciones son útiles, pero requieren catéteres o dispositivos más complejos. ${K8('1158')} PPC = presión diastólica aórtica − presión diastólica de la aurícula derecha. La presión diastólica periférica refleja la PPC de forma indirecta. [[K7 s. 2392]] El umbral del 30% para la saturación venosa central de oxígeno (ScvO₂) está en la <a href="#/dersler/resus/02a">Lección 02a</a>.`)}
    </tbody></table></div>
  <p>La ventaja de la PETCO₂ y de la presión arterial es que se leen de forma continua, sin interrumpir las compresiones. Un aumento brusco en cualquiera de las dos mediciones sugiere RCE. Interprete la PETCO₂ con ventilación controlada. ${K8('1158')} El libro presenta este seguimiento, con tubo endotraqueal o dispositivo supraglótico en el adulto, como una recomendación de clase I de la AHA 2015. ${K8('1158')} En la fecha de publicación del libro no se había comunicado ningún estudio clínico que comprobara si ajustar la RCP a estos objetivos mejora la supervivencia o el resultado neurológico. ${K8('1158')}</p>
  <p><strong>La RCP individualizada</strong> sigue la misma idea. El cambio del área espectral de amplitud (AMSA), calculada a partir de la onda de FV, predijo la RCE tras la descarga en 285 pacientes. El software que filtra el artefacto de compresión del ECG busca analizar el ritmo sin interrumpir las compresiones, pero su especificidad es baja. La retroalimentación con acelerómetro puede mejorar el cumplimiento de las guías. En el cerdo, la ventilación sincronizada con las compresiones elevó la PaO₂ sin reducir la presión. ${K8('1181')}</p>
</section>

<section class="wrap blk ders-sec" id="rs05a-havayolu">
  <h2>Si el capnógrafo traza una línea plana, ¿dónde está el tubo?</h2>
  <p class="intro">La forma más fiable de confirmar la posición del tubo es la capnografía continua con onda; aun así, en la RCP puede equivocarse en ambos sentidos. ${K8('1159')}</p>
  ${sekil('tup', 'Lugar correcto, onda equivocada: situaciones que engañan a la capnografía', `Las formas de onda son esquemáticas. ${K8('1159')}`)}
  <ul>
    <li><strong>Falso positivo:</strong> si la ventilación con bolsa y mascarilla ha insuflado en el estómago gas con CO₂, el tubo situado en el esófago puede mostrar CO₂ en las primeras ventilaciones. ${K8('1159')}</li>
    <li><strong>Falso negativo:</strong> el tubo está en la tráquea, pero no sale CO₂ por una embolia pulmonar, un bajo gasto o una enfermedad pulmonar obstructiva grave. ${K8('1159')}</li>
    <li><strong>Si no hay capnógrafo con onda:</strong> detector de CO₂ sin onda, fibrobroncoscopio (FBC), detector esofágico o ecografía realizada por personal con experiencia. En cualquier caso se añaden el movimiento del tórax y la auscultación pulmonar y gástrica. ${K8('1159')}</li>
  </ul>
  <p>La constitución corporal, el flujo bajo y la atención repartida entre tareas simultáneas dificultan la confirmación clínica en la parada. ${K8('1159')}</p>
  <p><strong>Elección del dispositivo.</strong> El primer abordaje suele ser la ventilación con bolsa y mascarilla con maniobra frente-mentón o de tracción mandibular. No hay evidencia suficiente que muestre una diferencia en la supervivencia o el resultado neurológico entre la bolsa y mascarilla y la vía aérea avanzada. Tampoco se ha demostrado la superioridad de la intubación sobre el dispositivo supraglótico. La elección depende de la destreza del profesional y de la necesidad de minimizar las interrupciones de las compresiones. ${K8('1158')}</p>
  <p><strong>Ventilación.</strong> Con un bajo gasto, el pulmón capta poco oxígeno y la necesidad de ventilación disminuye. ${K8('1158')} Con bolsa y mascarilla administre 2 ventilaciones de aproximadamente 1 segundo cada 30 compresiones; con vía aérea avanzada, 1 ventilación cada 6 segundos. ${K8('1159')}</p>
  <p><strong>Oxígeno.</strong> Durante la RCP administre la mayor concentración de oxígeno posible. Los datos de daño por hiperoxia tras la parada no pueden extrapolarse directamente a la RCP, porque con un flujo bajo no se espera que el aporte supere la demanda. ${K8('1158–1159')}</p>
</section>

<section class="wrap blk ders-sec" id="rs05a-ilac">
  <h2>Ritmo no desfibrilable: busque la causa, administre adrenalina pronto</h2>
  <p class="intro">El beneficio de la adrenalina en la parada procede sobre todo de su efecto α: eleva la presión de perfusión coronaria y cerebral. El efecto β es controvertido; puede aumentar el trabajo del miocardio y reducir la perfusión subendocárdica. ${K8('1160')}</p>
  ${sekil('adrenalin', '¿Hacia dónde dirige la adrenalina el flujo generado por la compresión?', `Los calibres de los vasos y las barras de presión son esquemáticos. ${K8('1160')}`)}
  <p><strong>El momento depende del ritmo.</strong> En la asistolia y la AESP, la adrenalina precoz se asocia con mayores tasas de RCE, de alta hospitalaria y de supervivencia con buen resultado neurológico; adminístrela al inicio de la parada. ${K8('1160–1161')} En la FV/TV sin pulso no hay evidencia suficiente sobre el momento óptimo. ${K8('1161')} En el algoritmo de la AHA 2015, la dosis es de 1 mg IV/IO cada 3–5 minutos en ambas ramas. En el ritmo desfibrilable, tras la primera descarga se establece un acceso intravenoso o intraóseo; si el ritmo persiste, se administra adrenalina tras la segunda descarga y amiodarona tras la tercera. Cada descarga va seguida de 2 minutos de RCP. ${K8('1160')}</p>
  <p><strong>Las dosis altas</strong> no se administran de forma sistemática. Las excepciones son la sobredosis de bloqueantes β o de calcioantagonistas y el paciente en quien la dosis se ajusta según una medición fisiológica en tiempo real. ${K8('1160')}</p>

  <h3>AESP: ordene las 5H y las 5T según el paciente</h3>
  <p>La AESP es la presencia de actividad eléctrica organizada en el ECG sin pulso palpable. ${K8('1159')} La lista completa está en la <a href="#/dersler/resus/02c">Lección 02c</a>. Lo importante aquí es que el entorno determina la primera sospecha.</p>
  <div class="tbl-wrap"><table class="tbl"><caption>Qué considerar primero según el entorno ${K8('1159')}</caption>
    <thead><tr><th scope="col">Entorno</th><th scope="col">Causa probable</th></tr></thead>
    <tbody>
      ${satir('Insuficiencia respiratoria', 'Hipoxia grave')}
      ${satir('Traumatismo', 'Hipovolemia, taponamiento cardiaco, neumotórax a tensión')}
      ${satir('Durante y después de la cirugía, parada inesperada', 'Tromboembolia pulmonar masiva aguda, embolia gaseosa')}
      ${satir('Ritmo idioventricular', 'Hiperpotasemia grave, acidosis metabólica, sobredosis (digital, bloqueante β, calcioantagonista, antidepresivo tricíclico)')}
    </tbody></table></div>
  <p>Hasta el tratamiento definitivo, inicie las compresiones de inmediato y administre 1 mg de adrenalina; la AESP no corregida puede evolucionar a asistolia o a FV. ${K8('1159')} <strong>La asistolia</strong> es la ausencia completa y continua de actividad eléctrica; sigue la misma vía y su pronóstico es muy malo. Distíngala de la bradicardia agónica y de la FV fina. Sobre todo en la parada presenciada, inicie la reanimación con compresiones, oxígeno y adrenalina IV. La atropina ya no se recomienda. ${K8('1159')}</p>

  <div class="tbl-wrap"><table class="tbl"><caption>Otros fármacos: ¿qué cabe esperar?</caption>
    <thead><tr><th scope="col">Fármaco</th><th scope="col">Lugar</th></tr></thead>
    <tbody>
      ${satir('Amiodarona', `Puede considerarse en la FV/TV sin pulso que no responde a compresiones, descargas y vasopresor. ${K8('1161')} 300 mg IV/IO; segunda dosis de 150 mg. ${K8('1160')}`)}
      ${satir('Lidocaína', `Es una alternativa a la amiodarona. ${K8('1161')}`)}
      ${satir('Finalidad de los antiarrítmicos', `No revierten el ritmo por sí mismos; junto con la descarga, facilitan que el ritmo con perfusión vuelva y se mantenga. Algunos aumentan las tasas de RCE y de ingreso hospitalario, pero no se ha demostrado que ninguno mejore la supervivencia con buen resultado neurológico ni la supervivencia a largo plazo. ${K8('1161')}`)}
      ${satir('Vasopresina', `En la parada extrahospitalaria, 40 unidades IV, solas o con adrenalina, no mostraron beneficio adicional; se retiró del algoritmo. ${K8('1161')}`)}
      ${satir('Magnesio, bicarbonato', `No se administran de forma sistemática el magnesio en la FV/TV sin pulso ni el bicarbonato en el tratamiento general de la parada. ${K8('1161')}`)}
      ${satir('Esteroide', `En la parada intrahospitalaria su uso junto con vasopresores mejoró la tasa de RCE, pero se necesita un nuevo estudio para una recomendación sistemática. Fuera del hospital, los datos sobre su beneficio en monoterapia son contradictorios y no se recomienda de forma sistemática. ${K8('1161')}`)}
    </tbody></table></div>
  <p>En los puntos clave del libro, el beneficio de los esteroides con vasopresores se atribuye a la parada extrahospitalaria. ${K8('1153')} En la tabla se tomó como base el texto del capítulo, que describe el estudio en el contexto de la parada intrahospitalaria. ${K8('1161')}</p>
</section>

<section class="wrap blk ders-sec" id="rs05a-eko">
  <h2>La ecocardiografía muestra la causa y el movimiento del corazón</h2>
  <p class="intro">La ecografía a pie de cama ayuda a evaluar la volemia, la función ventricular y valvular, el taponamiento, la embolia pulmonar y el neumotórax a tensión. En una parada real, su realización e interpretación son mucho más difíciles. ${K8('1163')}</p>
  ${sekil('tee', '¿Por qué la sonda de ETE no estorba a las compresiones?', `Imagen anatómica elaborada para el Atlas. ${K8('1163')}`)}
  <p><strong>La ventaja de la ETE</strong> es que permite visualizar el corazón de forma continua durante las compresiones. Informa sobre la contractilidad y la calidad de las compresiones; se ve menos afectada que otras técnicas por la posición del cuerpo, el aire subcutáneo y el movimiento del tórax. Su sensibilidad y su especificidad para reconocer la causa de la parada son moderadas y su efecto sobre el pronóstico es incierto. ${K8('1163')}</p>
  <div class="tbl-wrap"><table class="tbl"><caption>¿Qué predice el movimiento cardiaco espontáneo en la ecografía? (metaanálisis) ${K8('1164')}</caption>
    <thead><tr><th scope="col">Resultado</th><th scope="col">Sensibilidad</th><th scope="col">Especificidad</th></tr></thead>
    <tbody>
      ${satir('RCE', '95%', '80%')}
      ${satir('Supervivencia hasta el ingreso hospitalario', '90%', '78%')}
    </tbody></table></div>
  <p>Si no hay movimiento espontáneo, la probabilidad de un buen resultado es baja; este hallazgo solo es un apoyo en la decisión de interrumpir la reanimación. La interpretación depende del usuario: en una bradicardia grave, el intervalo entre dos contracciones puede confundirse con un corazón detenido. ${K8('1164')} La ecografía la realiza una persona competente y no debe retrasar el tratamiento estándar de la parada. ${K8('1163')}</p>
</section>

<section class="wrap blk ders-sec" id="rs05a-mekanik">
  <h2>Dispositivo de compresión mecánica: la ganancia puede perderse en la colocación</h2>
  <p class="intro">La compresión manual se ve afectada por la fatiga, las diferencias de destreza y las pausas de las descargas y de los relevos; en el traslado es todavía más difícil. ${K8('1161')} La promesa del dispositivo son compresiones ininterrumpidas con la misma frecuencia y profundidad. ${K8('1162')}</p>
  ${sekil('mekanik', 'Compresiones perdidas durante la colocación', `En el estudio, el tiempo medio de colocación fue de 36 segundos. ${K8('1162')} Las barras son esquemáticas. En el cálculo de las pérdidas se supone que se interrumpen las compresiones durante toda la colocación.`)}
  <p>Los primeros estudios experimentales mostraron una mejor presión de perfusión de los órganos, más flujo cerebral y una PETCO₂ más alta. El dispositivo permite además administrar descargas mientras continúa la compresión. Sin embargo, en un gran ensayo aleatorizado la supervivencia hasta los 6 meses y el resultado neurológico fueron iguales que con la compresión manual. Una posible explicación es la larga pausa durante la colocación del dispositivo. ${K8('1162')}</p>
  <p><strong>El estándar sigue siendo la compresión manual.</strong> Un equipo entrenado puede elegir el dispositivo en las siguientes situaciones, en las que la compresión manual es difícil o peligrosa: ${K8('1162')}</p>
  <ul>
    <li>pocos reanimadores,</li>
    <li>RCP prolongada,</li>
    <li>parada hipotérmica,</li>
    <li>preparación de la RCP extracorpórea. ${K8('1162')}</li>
  </ul>
</section>

<section class="wrap blk ders-sec" id="rs05a-lvad">
  <h2>En un paciente con DAVI, ¿la ausencia de pulso indica una parada?</h2>
  <p class="intro">Un dispositivo de asistencia ventricular izquierda (DAVI) de flujo continuo puede no generar onda de pulso. Cuando el paciente está hemodinámicamente estable y hay ritmo en el ECG pero no se palpa pulso, se habla de <strong>pseudo-AESP</strong>. ${K8('1161')} Por eso la ausencia de pulso no distingue la parada de un flujo bajo. ${K8('1161')}</p>
  ${sekil('lvadresim', 'Identifique primero el dispositivo', `Vista general elaborada para el Atlas; varía según la marca y el modelo.`)}
  <p>Medir la presión arterial con manguito y determinar la saturación de oxígeno también puede ser difícil. ${K8('1161')} La decisión se guía sobre todo por la perfusión tisular: el color de la piel y el relleno capilar son indicadores razonables. ${K8('1161')} La mayoría de los pacientes que se van a casa con soporte mecánico lleva un DAVI de larga duración; los dispositivos también pueden asistir el ventrículo derecho o ambos ventrículos. ${K8('1161')} El funcionamiento de la bomba está en las lecciones <a href="#/dersler/klinik/04e">Anestesia clínica 04e</a> y <a href="#/dersler/klinik/03h">03h</a>.</p>
  <div class="note plain"><b>Nota del Atlas.</b> El algoritmo de 2017 del libro sitúa el reinicio de la bomba antes de las compresiones. La AHA 2025 recomienda las compresiones torácicas en el paciente sin respuesta y con perfusión insuficiente que lleva un DAVI permanente, y considera razonable iniciarlas de inmediato y buscar al mismo tiempo las causas corregibles relacionadas con el dispositivo.</div>
  ${sekil('lvad', 'Paciente sin respuesta con DAVI (AHA 2017): decisión de comprimir', `Algoritmo de opinión de expertos de la AHA 2017, dibujo del Atlas. ${K8('1162')}`)}
  <p><strong>Al leer el algoritmo del libro</strong></p>
  <ul>
    <li>El umbral de PETCO₂ &gt;20 mmHg solo es válido en el paciente ventilado mediante tubo endotraqueal o traqueostomía. Con un dispositivo supraglótico el valor puede resultar falsamente alto. ${K8('1162')}</li>
    <li>Que el dispositivo funcione no excluye las compresiones. Si la bomba funciona pero la perfusión es mala, la presión arterial media (PAM) es ≤50 mmHg y la PETCO₂ ≤20 mmHg, se comprime. ${K8('1162')}</li>
    <li>El libro recomienda que la RCP del testigo en un paciente con DAVI sin signos de vida incluya también las compresiones torácicas. ${K8('1161')}</li>
  </ul>
  <p><strong>Arritmia.</strong> Aunque muchas taquiarritmias alteran el llenado del ventrículo derecho, se toleran bien. En la TV o la FV, la decisión de cardiovertir o desfibrilar, como en el paciente sin DAVI, la determinan el nivel de conciencia y la perfusión. ${K8('1161')}</p>
</section>

<section class="wrap blk ders-sec" id="rs05a-tyk">
  <h2>En el corazón artificial total, el algoritmo que usted conoce hace daño</h2>
  <p class="intro">En el corazón artificial total (CAT) se han extirpado los ventrículos nativos. No hay ritmo en el ECG y las compresiones torácicas no deforman los ventrículos mecánicos rígidos. El único tratamiento real es volver a poner en marcha el dispositivo. ${K8('1161')}</p>
  ${sekil('tyk', 'Paciente con CAT: con pulso, sin pulso', `Algoritmo de opinión de expertos de la AHA 2017, dibujo del Atlas. ${K8('1163')}`)}
  <div class="tbl-wrap"><table class="tbl"><caption>Qué no usar en el CAT</caption>
    <thead><tr><th scope="col">Intervención</th><th scope="col">¿Por qué?</th></tr></thead>
    <tbody>
      ${satir('Compresiones torácicas manuales o mecánicas', `Los ventrículos son rígidos y no se pueden comprimir. ${K8('1161')} ${K8('1163')}`)}
      ${satir('ECG/telemetría, DEA, desfibrilación, marcapasos', `No hay miocardio que estimular ni despolarización eléctrica. ${K8('1161')} ${K8('1163')}`)}
      ${satir('Antiarrítmicos (lidocaína, amiodarona)', `Son inútiles por la misma razón. ${K8('1161')} ${K8('1163')}`)}
      ${satir('Adrenalina, vasopresina', `<b>Contraindicadas.</b> Aumentan la poscarga y alteran el funcionamiento del dispositivo; provocan colapso total con edema pulmonar. ${K8('1161')}`)}
    </tbody></table></div>
  <p>Ante una posible hipovolemia, administre suero fisiológico IV; el límite máximo es 1 L. ${K8('1161')} ${K8('1163')} Si es necesario, apoye la ventilación y lleve al paciente al hospital lo antes posible. ${K8('1161')}</p>
</section>

<section class="wrap blk ders-sec" id="rs05a-ekpr">
  <h2>RCPE: acortar el tiempo de flujo bajo</h2>
  <p class="intro">La RCP extracorpórea (RCPE) consiste en mantener la circulación mediante oxigenación por membrana extracorpórea (ECMO) en una parada que no responde a la RCP convencional. ${K8('1181')} Es un soporte temporal: en pacientes seleccionados sirve de puente hacia una intervención o hacia la recuperación. ${K8('1182')}</p>
  ${sekil('ekprresim', 'Canulación femoral durante las compresiones', `Vista general elaborada para el Atlas; los lugares de canulación se detallan en <a href="#/dersler/yogun/06b">Cuidados intensivos 06b</a>.`)}
  <p>Los resultados de la parada comunicados en el libro dependen de dos periodos. El <strong>tiempo sin flujo</strong> es el periodo en que la circulación se ha detenido y aún no se han iniciado las compresiones. El <strong>tiempo de flujo bajo</strong> es el periodo transcurrido con RCP. En este periodo la calidad de las compresiones influye en el resultado. ${K8('1181')}</p>
  ${sekil('sure', 'Tiempo sin flujo, flujo bajo, flujo de ECMO', `El gasto cardiaco durante la RCP procede del libro ${K8('1154')}; el flujo de la ECMO y los tiempos son esquemáticos.`)}
  <div class="cols">
    <div class="card"><h3>Asociado con un mejor resultado</h3>
      <ul>
        <li>Menor duración del periodo de bajo flujo ${K8('1181')}</li>
        <li>Ritmo desfibrilable ${K8('1181')}</li>
        <li>pH arterial más alto ${K8('1181')}</li>
        <li>Lactato sérico más bajo ${K8('1181–1182')}</li>
      </ul>
      <p>Los hallazgos proceden de pacientes que recibieron RCPE tras una parada extrahospitalaria. ${K8('1182')}</p>
    </div>
    <div class="card"><h3>¿Qué dice la evidencia?</h3>
      <ul>
        <li>En un metaanálisis de 10 publicaciones, la RCPE mostró una <em>tendencia</em> a una mejor supervivencia y un mejor resultado neurológico a los 3–6 meses. ${K8('1181')}</li>
        <li>Incluso entre quienes tenían antes de la ECMO un lactato en un nivel predictivo de muerte, se comunicó buena supervivencia y buen resultado neurológico en una tercera parte; esta observación por sí sola no define un umbral de exclusión. ${K8('1182')}</li>
      </ul>
    </div>
  </div>
  <p>Un dispositivo de compresión mecánica es una opción razonable en la preparación de la RCPE. ${K8('1162')} Los resultados intrahospitalarios, el requisito de contar con un equipo y el debate sobre el «final del puente» están en <a href="#/dersler/yogun/06a">Cuidados intensivos 06a</a>.</p>
  <div class="note plain"><b>Nota del Atlas.</b> Después del libro se publicaron tres ensayos aleatorizados: ARREST (2020) mostró un beneficio en la supervivencia hasta el alta en la FV refractaria, y Prague OHCA (2022) e INCEPTION (2023) no hallaron una diferencia significativa en el criterio de valoración principal. El ERC 2025 considera la RCPE un tratamiento de rescate en pacientes seleccionados donde pueda aplicarse (<a href="#/dersler/literatur/01">detalle</a>).</div>
  <h3>Dos enfoques todavía experimentales</h3>
  <ul>
    <li><strong>CARL (reperfusión automática controlada de todo el cuerpo):</strong> un dispositivo extracorpóreo que ajusta de forma continua y según el paciente la presión, el flujo, la temperatura, el equilibrio ácido-base, el contenido de oxígeno, la osmolaridad y los electrólitos. El objetivo es reducir la lesión por isquemia-reperfusión. Un paciente tratado tras 120 minutos de RCP normotérmica sobrevivió; su único déficit neurológico fue una debilidad de las piernas por una lesión de la médula espinal. ${K8('1182')}</li>
    <li><strong>EPR (preservación de urgencia para la reanimación diferida):</strong> en el paciente con parada por hemorragia, una hipotermia profunda de hasta 10 °C en pocos minutos pretende ganar tiempo para la hemostasia quirúrgica; después se restituye la circulación mediante derivación cardiopulmonar o circulación extracorpórea (CEC). En animales grandes se ha comunicado una recuperación completa tras una parada sin flujo de hasta 2 horas. ${K8('1182')}</li>
  </ul>
  <p>El control de temperatura tras la parada y el pronóstico a las 72 horas están en la <a href="#/dersler/resus/05b">Lección 05b</a>.</p>
</section>

<section class="wrap blk ders-sec" id="rs05a-p1">
  <h2>Part I · Verdadero/falso múltiple</h2>
  <p class="intro">Evalúe cada afirmación por separado.</p>
  <div data-viz="mtf" data-q="rs05a-1"></div>
  <div data-viz="mtf" data-q="rs05a-2"></div>
  <div data-viz="mtf" data-q="rs05a-3"></div>
</section>

<section class="wrap blk ders-sec" id="rs05a-p2">
  <h2>Part II · SOE 4 · Reanimación y urgencias</h2>
  <div class="card soe-soru">
    <h3>Pregunta inicial</h3>
    <p>Un paciente con un DAVI de flujo continuo no responde. No se palpa pulso y no puede medirse la presión arterial con manguito. ${K8('1161–1162')} ¿Cómo lo evalúa y cómo decide sobre las compresiones torácicas?</p>
  </div>
  <h3>Esquema de respuesta</h3>
  <ol class="iskelet">
    <li><strong>Ayuda e interpretación:</strong> llamo al equipo. En un flujo continuo, la ausencia de pulso no significa por sí sola una parada. ${K8('1161')}</li>
    <li><strong>Respiración y perfusión:</strong> si es necesario, apoyo la ventilación; compruebo el color y la temperatura de la piel y el relleno capilar. ${K8('1162')}</li>
    <li><strong>Si la perfusión es suficiente:</strong> busco causas ajenas al DAVI: hipoxia, glucemia, sobredosis, ictus. ${K8('1162')}</li>
    <li><strong>Si la perfusión es insuficiente:</strong> según la Nota del Atlas sobre el DAVI, al iniciar las compresiones evalúo a la vez el dispositivo. Reviso las alarmas y escucho el sonido de la bomba. ${K8('1162')}</li>
    <li><strong>Si en el esquema de 2017 del libro la bomba funciona:</strong> no comprimo si la presión arterial media es &gt;50 mmHg y/o la PETCO₂ es &gt;20 mmHg; en caso contrario, comprimo. Solo me fío de la PETCO₂ con tubo traqueal o traqueostomía. ${K8('1162')}</li>
    <li><strong>Si en el esquema de 2017 la bomba no funciona:</strong> compruebo las líneas y la fuente de alimentación y considero cambiar el controlador. Si no funciona, inicio las compresiones. ${K8('1162')}</li>
    <li><strong>Después:</strong> sigo el protocolo de soporte vital avanzado, llamo al centro de dispositivos de asistencia ventricular (DAV) y organizo el traslado. ${K8('1162')} En la TV/FV decido la descarga según el nivel de conciencia y la perfusión. ${K8('1161')}</li>
  </ol>
  <div class="note"><b>Dibuje/Explique.</b> Dibuje en el esquema de 2017 cuatro puntos de decisión: «¿Es adecuada la perfusión?», «¿Funciona el DAVI?», «¿PAM &gt;50 mmHg y/o PETCO₂ &gt;20 mmHg?», «¿Ha vuelto a funcionar la bomba?». Marque con trazo grueso los dos caminos que llevan a las compresiones. ${K8('1162')}</div>
  <div class="note plain"><b>Posibles preguntas adicionales.</b> ¿Qué no haría si el mismo paciente tuviera un corazón artificial total? ${K8('1161')} ¿Qué hace si la PETCO₂ es de 8 mmHg durante la RCP? ${K8('1160')} ¿Por qué puede no verse CO₂ en un tubo situado en la tráquea? ${K8('1159')} ¿Por qué no comprueba el ritmo inmediatamente después de la descarga? ${K8('1158')} ¿Qué paciente es más adecuado para la RCPE? ${K8('1181–1182')} ¿Por qué el dispositivo de compresión mecánica puede no haber aumentado la supervivencia? ${K8('1162')}</div>
</section>

<section class="wrap blk ders-sec" id="rs05a-ozet">
  <h2>Resumen</h2>
  <ul class="ozet">
    <li>Unos 5 minutos después de la parada las presiones se igualan y cesa el flujo coronario. La mejor compresión proporciona el 25–30% del gasto. ${K8('1154')}</li>
    <li>Número total de compresiones ≈ frecuencia (/min) × fracción de compresión × tiempo (min). Una frecuencia superior a 140/min se acompaña de compresiones superficiales. ${K8('1157')}</li>
    <li>PETCO₂ &lt;10 o presión diastólica &lt;20 mmHg: corrija la compresión. Una PETCO₂ que sube de forma brusca y se mantiene alta (por lo común ≥40 mmHg) sugiere RCE. ${K8('1160')}</li>
    <li>En el ritmo no desfibrilable se administra adrenalina pronto y se busca la causa reversible. ${K8('1159')} ${K8('1161')}</li>
    <li>La compresión mecánica no aumentó la supervivencia; es una opción donde la compresión manual es difícil o peligrosa. ${K8('1162')}</li>
    <li>En el DAVI, mire la perfusión y no el pulso. Aunque la bomba funcione, pueden hacer falta compresiones. Para saber cuándo iniciar las compresiones según las recomendaciones actuales, véase la Nota del Atlas sobre el DAVI. ${K8('1161–1162')}</li>
    <li>En el corazón artificial total, las compresiones, la descarga y los antiarrítmicos son inútiles y los vasopresores están contraindicados. ${K8('1161')}</li>
    <li>En la RCPE, un periodo breve de bajo flujo, un ritmo desfibrilable, un pH alto y un lactato bajo se asocian con un buen resultado. ${K8('1181–1182')}</li>
  </ul>
  <div data-viz="tamam" data-modul="resus" data-bolum="05a"></div>
  <nav class="ders-gec" aria-label="Entre lecciones">
    <a href="#/dersler/resus/04b">← Amenazas NRBQ (agentes nerviosos, vesicantes, radiológicos/biológicos), descontaminación, EPI y pandemias de alta contagiosidad</a>
    <a href="#/dersler/resus/05b">Siguiente: paradas especiales (opioides, ictus agudo), vías del IAMCEST/arritmias y neuropronóstico tras paradas múltiples a las 72 horas →</a>
  </nav>
</section>
`
  };

  const soru = (no, kok, kaynak, onermeler) => ({ no, kok, kaynak, kagit: 'Paper B · Reanimación y urgencias', onermeler });

  VERI.sorular['rs05a-1'] = soru(1, '¿Qué afirmaciones son verdaderas sobre la fisiología de la RCP y la monitorización de su eficacia?', 'K8 C2 B86 · Flujo y monitorización', [
    { t: 'Las compresiones torácicas eficaces e ininterrumpidas proporcionan alrededor del 60% del gasto cardiaco normal.', d: false, n: 'Falso. En las mejores condiciones se obtiene el 25–30% del gasto normal [[K8 C2 s. 1154]].' },
    { t: 'Mientras la ventilación minuto y la producción de CO₂ son constantes, los cambios del CO₂ al final de la espiración reflejan el flujo sanguíneo pulmonar.', d: true, n: 'Verdadero. En estas condiciones, la PETCO₂ es un marcador fiable del flujo sanguíneo pulmonar y del gasto cardiaco [[K8 C2 s. 1158]].' },
    { t: 'En el algoritmo de la AHA 2015, una presión arterial en la fase de relajación inferior a 20 mmHg obliga a corregir la calidad de las compresiones.', d: true, n: 'Verdadero. En el mismo recuadro, el límite de la PETCO₂ es de 10 mmHg [[K8 C2 s. 1160]].' },
    { t: 'En la 9.ª edición de Miller se han comunicado ensayos clínicos aleatorizados que muestran que guiar la RCP según objetivos fisiológicos aumenta la supervivencia.', d: false, n: 'Falso. El libro señala que no hay ningún estudio clínico que investigue si esto mejora la supervivencia o el resultado neurológico [[K8 C2 s. 1158]].' },
    { t: 'En un tubo bien colocado en la tráquea puede no detectarse CO₂ en la espiración a causa de una embolia pulmonar masiva.', d: true, n: 'Verdadero. La embolia pulmonar, el bajo gasto y la enfermedad obstructiva grave pueden causar un falso negativo [[K8 C2 s. 1159]].' }
  ]);

  VERI.sorular['rs05a-2'] = soru(2, '¿Qué afirmaciones son verdaderas sobre la reanimación del paciente con soporte circulatorio mecánico según los algoritmos de 2017 del libro?', 'K8 C2 B86 · DAVI y corazón artificial total', [
    { t: 'En el paciente con corazón artificial total sin pulso, la adrenalina y la vasopresina están contraindicadas.', d: true, n: 'Verdadero. Aumentan la poscarga y alteran el funcionamiento del dispositivo, y provocan edema pulmonar y colapso total [[K8 C2 s. 1161]].' },
    { t: 'Que no se palpe pulso en un paciente con un DAVI de flujo continuo permite diagnosticar una parada cardiaca.', d: false, n: 'Falso. La ausencia de pulso es frecuente en estos pacientes y no distingue la parada de un flujo bajo [[K8 C2 s. 1161]].' },
    { t: 'En el paciente sin respuesta con DAVI, el umbral de 20 mmHg de PETCO₂ puede usarse con seguridad también cuando se mide con un dispositivo supraglótico.', d: false, n: 'Falso. El umbral solo se usa con tubo endotraqueal o traqueostomía; el dispositivo supraglótico puede dar un valor falsamente alto [[K8 C2 s. 1162]].' },
    { t: 'Si no puede reiniciarse un DAVI que no funciona en un paciente mal perfundido, se aplican compresiones torácicas externas.', d: true, n: 'Verdadero. Se revisan las líneas, la fuente de alimentación y el controlador; si el dispositivo no funciona, se inician las compresiones [[K8 C2 s. 1162]].' },
    { t: 'En el paciente con corazón artificial total, la monitorización del ECG es el primer paso para reconocer la FV.', d: false, n: 'Falso. Como se han extirpado los ventrículos nativos, no hay ECG detectable; el algoritmo indica no usar ECG ni telemetría [[K8 C2 s. 1161]] [[K8 C2 s. 1163]].' }
  ]);

  VERI.sorular['rs05a-3'] = soru(3, '¿Qué afirmaciones son verdaderas sobre los fármacos, la ecocardiografía, la compresión mecánica y la RCPE en la parada?', 'K8 C2 B86 · Métodos avanzados', [
    { t: 'En el ritmo no desfibrilable, la administración precoz de adrenalina se asocia con una mayor probabilidad de supervivencia con buen resultado neurológico.', d: true, n: 'Verdadero. En la asistolia y la AESP, la administración precoz se asocia con mayores tasas de RCE, de alta hospitalaria y de supervivencia con buen resultado neurológico [[K8 C2 s. 1160–1161]].' },
    { t: 'En un metaanálisis, la sensibilidad del movimiento cardiaco espontáneo en la ecocardiografía para predecir la RCE fue del 95%.', d: true, n: 'Verdadero. La especificidad es del 80% [[K8 C2 s. 1164]].' },
    { t: 'En un gran ensayo aleatorizado, la compresión mecánica aumentó la supervivencia a los 6 meses respecto de la compresión manual.', d: false, n: 'Falso. No se observó diferencia en la supervivencia ni en el resultado neurológico hasta los seis meses [[K8 C2 s. 1162]].' },
    { t: 'En los pacientes con parada extrahospitalaria que reciben RCPE, un periodo breve de bajo flujo se asocia con un mejor resultado.', d: true, n: 'Verdadero. El ritmo desfibrilable, el pH alto y el lactato bajo también se asocian con un buen resultado [[K8 C2 s. 1181–1182]].' },
    { t: 'Mientras se prepara la RCPE, un dispositivo de compresión torácica mecánica es una opción razonable en manos de un equipo entrenado.', d: true, n: 'Verdadero. La RCP prolongada, la parada hipotérmica y la escasez de reanimadores pertenecen al mismo grupo [[K8 C2 s. 1162]].' }
  ]);
})();
