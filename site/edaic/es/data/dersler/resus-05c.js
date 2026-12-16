VERI.sorular = VERI.sorular || {};
(function () {
  'use strict';

  const K8 = (s) => `[[K8 C2 s. ${s}]]`;
  const sekil = (id, baslik, alt = '') =>
    `<div class="viz"><div class="viz-head"><h3>${baslik}</h3></div><div data-viz="rs05c_${id}"></div><p class="viz-cap" aria-live="polite"></p>${alt ? `<p class="viz-foot">${alt}</p>` : ''}</div>`;
  const satir = (ad, ...h) => `<tr><th scope="row">${ad}</th>${h.map((x) => `<td>${x}</td>`).join('')}</tr>`;

  const NAV = [
    ['neden', '¿Por qué es distinto el niño?'],
    ['tyd', 'Los dos primeros minutos'],
    ['basi', 'Compresión torácica'],
    ['soluk', 'Ventilación y acceso vascular'],
    ['arrest', 'Parada sin pulso'],
    ['erc', 'Diferencia con el ERC'],
    ['bradi', 'Bradicardia'],
    ['taki', 'Taquicardia'],
    ['sonra', 'Al volver la circulación'],
    ['yabanci', 'Cuerpo extraño'],
    ['suda', 'Ahogamiento'],
    ['olum', 'Muerte inexplicada'],
    ['son', '¿Cuándo parar?'],
    ['p1', 'Part I'],
    ['p2', 'Part II'],
    ['ozet', 'Resumen']
  ];

  SAYFALAR['dersler/resus/05c'] = {
    grup: 'dersler',
    eyebrow: 'Reanimación · Capítulo 5 · Lección 05c · suplemento de Miller',
    baslik: 'Reanimación pediátrica (SVB/SVA), cuerpo extraño, ahogamiento y diferencias entre las guías del ERC de SVA del adulto y de soporte vital pediátrico',
    lede: `En el lactante y el niño, la causa más frecuente de parada es la asfixia. ${K8('1174')} Esta lección sigue los algoritmos de la AHA 2015 que recoge Miller. ${K8('1174–1179')}`,
    html: `
<nav class="wrap ders-nav" aria-label="En esta lección">${NAV.map(([id, ad], i) => `<button type="button" data-scroll="rs05c-${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="rs05c-neden">
  <h2>¿Por qué es distinta la parada del niño?</h2>
  <p class="intro">Al evaluar una parada en el niño, busque primero la asfixia y dé importancia a la ventilación. ${K8('1174')}</p>
  ${sekil('sagkalim', '¿Cuántos niños sobreviven hasta el alta?', `Los datos extrahospitalarios proceden de 11 sistemas de emergencias de EE. UU. y Canadá, 2005–2007. Las escalas de porcentaje de los dos gráficos son distintas. La línea discontinua solo une dos mediciones. Los dispositivos son esquemáticos. ${K8('1174')}`)}
  <p>En la parada cardiaca extrahospitalaria (PCEH) el resultado es tan malo como en el adulto; en los datos más recientes, la supervivencia al alta en el conjunto de las edades es del 8,3%. ${K8('1174')} En la parada intrahospitalaria (PCIH), en cambio, hay una mejora clara. ${K8('1174')} Pueden haber contribuido la RCP de alta calidad y los cuidados posparada. ${K8('1174')}</p>
  <p>Una RCP prolongada no siempre es inútil. ${K8('1174')} De los niños que recibieron más de 35 minutos de RCP, el 12% recibió el alta y el 60% de los supervivientes tuvo un buen resultado neurológico. ${K8('1174')}</p>
  <p>En estudios con animales y con niños, combinar ventilación y compresión en la parada por asfixia dio mejores resultados. ${K8('1174')} El antiguo orden A-B-C (vía aérea, respiración, circulación) se basaba en ello. ${K8('1174')} La AHA 2015 mantiene el orden C-A-B de 2010 (circulación, vía aérea, respiración) porque las compresiones empiezan antes, se acorta el tiempo sin flujo y el orden es único y fácil de aprender para todas las edades. ${K8('1174')} No hay datos suficientes que demuestren qué orden aumenta la supervivencia en el niño. ${K8('1174')}</p>
</section>

<section class="wrap blk ders-sec" id="rs05c-tyd">
  <h2>Soporte vital básico: los dos primeros minutos si está solo</h2>
  <p class="intro">Dos preguntas determinan el camino: ¿cuántos reanimadores hay? ¿El niño se ha desplomado de repente ante sus ojos? ${K8('1174–1176')}</p>
  ${sekil('tyd', '¿Pide ayuda primero o a los dos minutos?', `Algoritmos de soporte vital básico pediátrico de la AHA 2015. Los dibujos de órganos y del DEA son esquemáticos. ${K8('1175–1176')}`)}
  <ul>
    <li><strong>Inicio:</strong> Asegure la escena, compruebe que el niño no responde y pida ayuda a las personas cercanas. ${K8('1175–1176')} Evalúe la respiración y el pulso a la vez, durante un máximo de 10 segundos; el mero boqueo agónico no cuenta como respiración. ${K8('1175–1176')}</li>
    <li><strong>Respiración normal, hay pulso:</strong> Si no se ha pedido ayuda, hágalo y vigile al niño hasta que llegue el equipo. ${K8('1175–1176')}</li>
    <li><strong>Hay pulso, no hay respiración normal:</strong> Administre una ventilación cada 3–5 segundos (12–20/min). ${K8('1175–1176')} En los esquemas de SVB, el criterio de compresión es un pulso ≤60/min con mala perfusión. ${K8('1175–1176')} Si aún no se ha pedido ayuda, hágalo a los 2 minutos. ${K8('1175–1176')} Compruebe el pulso cada 2 min y, si desaparece, pase a la RCP. ${K8('1175–1176')}</li>
    <li><strong>Sin pulso, colapso sin testigos, está solo:</strong> Primero 2 minutos de RCP y después pida ayuda. ${K8('1175')}</li>
    <li><strong>Sin pulso, colapso súbito presenciado, está solo:</strong> La causa es muy probablemente cardiaca, con frecuencia fibrilación ventricular (FV). ${K8('1174–1176')} Primero pida ayuda y busque el desfibrilador externo automático (DEA); después inicie la RCP. ${K8('1174–1176')}</li>
    <li><strong>Dos o más reanimadores:</strong> Uno se queda con el niño e inicia la RCP; el otro pide ayuda y trae el DEA y el equipo. ${K8('1176')}</li>
  </ul>
  <p>Un teléfono móvil en manos libres reduce el dilema del reanimador único: se puede pedir ayuda mientras se inicia la RCP. ${K8('1174')}</p>
  <p>Coloque el DEA en cuanto llegue. ${K8('1175–1176')} Si recomienda una descarga, administre una y haga de inmediato 2 minutos de RCP; si no la recomienda, haga igualmente 2 minutos de RCP. ${K8('1175–1176')} Continúe hasta que el aparato vuelva a avisar. ${K8('1175–1176')} Pare cuando el equipo avanzado tome el relevo o el niño se mueva. ${K8('1175–1176')}</p>
  <p><strong>¿Bastan solo las compresiones?</strong> En un amplio estudio observacional, la supervivencia al alta fue mayor cuando se combinaron compresiones y ventilaciones que con solo compresiones o sin RCP alguna. ${K8('1176')} Si el reanimador no puede o no quiere dar ventilaciones, se recomienda realizar solo compresiones, que son eficaces en un evento cardiaco primario. ${K8('1176')}</p>
</section>

<section class="wrap blk ders-sec" id="rs05c-basi">
  <h2>Lugar y profundidad de la compresión torácica</h2>
  <p class="intro">Desde el nacimiento hasta el inicio de la pubertad, la profundidad objetivo es al menos un tercio del diámetro anteroposterior del tórax. ${K8('1175')}</p>
  ${sekil('el', 'Dedos en el lactante, mano en el niño', `Examine en el maniquí el punto de compresión. ${K8('1175')}`)}
  <div class="tbl-wrap"><table class="tbl"><caption>Compresión según la edad ${K8('1175')}</caption>
    <thead><tr><th scope="col">Edad</th><th scope="col">Lugar y mano</th><th scope="col">Profundidad</th></tr></thead>
    <tbody>
      ${satir('Lactante', 'Dos dedos en el esternón, justo debajo de la línea intermamilar', 'Al menos 1/3 del diámetro anteroposterior, unos 4 cm (1,5 pulgadas)')}
      ${satir('Niño', 'Una o dos manos en la mitad inferior del esternón; no comprima el xifoides', 'Al menos 1/3 del diámetro anteroposterior, unos 5 cm (2 pulgadas)')}
      ${satir('Adolescente de talla adulta', 'Como en el adulto', 'Al menos 5 cm, como máximo 6 cm')}
    </tbody></table></div>
  <p>La frecuencia de compresión recomendada es de 100–120/min a cualquier edad. ${K8('1175')} Cinco factores determinan la calidad: frecuencia adecuada, profundidad adecuada, reexpansión completa del tórax, mínimas interrupciones y evitar la ventilación excesiva. ${K8('1174')} Se releva a quien realiza las compresiones cada 2 min, o antes si se fatiga. ${K8('1179')} Las opciones actuales de la técnica de dos reanimadores y de la técnica de dos dedos en el lactante están en la <a href="#/dersler/resus/05a">Lección 05a</a>.</p>
  <p>Los dispositivos de retroalimentación ayudan a corregir la frecuencia y la profundidad. ${K8('1175')} El ETCO₂ puede reflejar la calidad de la compresión, pero en el niño no se ha fijado un umbral que guíe el tratamiento. ${K8('1175–1176')} Si ya hay monitorización invasiva de la presión arterial, es razonable ajustar la RCP según la presión arterial. ${K8('1175–1176')}</p>
</section>

<section class="wrap blk ders-sec" id="rs05c-soluk">
  <h2>Soporte vital avanzado: ventile, no detenga las compresiones</h2>
  <p class="intro">Como la asfixia suele desencadenar la parada, la oxigenación y la ventilación son muy importantes. ${K8('1177')} Aun así, la maniobra sobre la vía aérea no debe interrumpir las compresiones durante mucho tiempo. ${K8('1177')}</p>
  ${sekil('ritim', '¿Cómo cambia el ritmo de ventilación al colocar el tubo?', `Las proporciones y los intervalos proceden del libro. El movimiento torácico, la expansión pulmonar y la pausa para ventilar son esquemáticos. ${K8('1175–1179')}`)}
  <ul>
    <li><strong>Sin vía aérea avanzada:</strong> Un reanimador 30:2, dos reanimadores 15:2. ${K8('1175–1176')}</li>
    <li><strong>Con vía aérea avanzada:</strong> Tras la intubación, el texto describe una ventilación cada 6–8 s (8–10/min) durante las compresiones continuas. ${K8('1177')} En cambio, la Figura 86.13 muestra una ventilación cada 6 s (10/min). ${K8('1179')}</li>
    <li><strong>Opción:</strong> Tubo endotraqueal o dispositivo supraglótico. ${K8('1179')} Confirme su posición con CO₂ y con los ruidos respiratorios bilaterales. ${K8('1177')} Siga monitorizando el tubo con capnografía de onda o capnometría. ${K8('1179')}</li>
    <li><strong>Antes de una intubación urgente:</strong> Puede considerarse atropina 0,02 mg/kg. ${K8('1180')}</li>
  </ul>
  <p>Es difícil encontrar una vena en un niño gravemente enfermo. ${K8('1177')} Los niveles circulantes de fármaco son equivalentes por vía intraósea (IO) e intravenosa (IV); todos los fármacos de reanimación y los hemoderivados pueden darse por vía IO. ${K8('1177')} Como la médula ósea ofrece resistencia al flujo, administre el líquido a presión. ${K8('1177')} La colocación y la confirmación de la aguja están en la <a href="#/dersler/resus/02b">Lección 02b</a>.</p>
</section>

<section class="wrap blk ders-sec" id="rs05c-arrest">
  <h2>Parada sin pulso: algoritmo como en el adulto y dosis según el peso</h2>
  <p class="intro">Las dos ramas del algoritmo según el ritmo son similares a los del adulto; la diferencia es que la energía de la descarga y la dosis del fármaco se calculan según el peso. ${K8('1177')} Para las dosis iniciales de fármacos, use el peso real del niño. ${K8('1177')}</p>
  ${sekil('arrest', 'La misma pregunta cada dos minutos', `Algoritmo de parada pediátrica de la AHA 2015. Los trazados del monitor son esquemáticos. El reloj representa el ciclo de RCP de dos minutos. ${K8('1179')}`)}
  <ul>
    <li><strong>Primer paso:</strong> Inicie la RCP, administre oxígeno y conecte el monitor y el desfibrilador. ${K8('1179')}</li>
    <li><strong>FV/taquicardia ventricular (TV) sin pulso:</strong> Descarga → 2 min de RCP, acceso IO/IV → descarga → 2 min de RCP, adrenalina, considere la vía aérea avanzada → descarga → 2 min de RCP, amiodarona o lidocaína. ${K8('1179')}</li>
    <li><strong>Asistolia/actividad eléctrica sin pulso (AESP):</strong> 2 min de RCP, acceso IO/IV, adrenalina; considere la vía aérea avanzada. ${K8('1179')} En el ciclo siguiente, trate la causa. ${K8('1179')} Si el ritmo pasa a ser desfibrilable, vaya al paso 5 o 7 de la Figura 86.13. ${K8('1179')}</li>
    <li><strong>Ritmo organizado:</strong> Compruebe el pulso. ${K8('1179')} El retorno del pulso y de la presión arterial, o una onda de presión espontánea en la línea arterial, indica recuperación de la circulación espontánea (RCE). ${K8('1179')}</li>
  </ul>
  ${sekil('doz', '¿Cuánto pesa este niño?', `La dosis por kilogramo se multiplica por el peso. Los dispositivos son esquemáticos. El llenado de la jeringa es proporcional al volumen de adrenalina IV/IO. ${K8('1176')} ${K8('1179')}`)}
  <div class="tbl-wrap"><table class="tbl"><caption>Descarga y fármacos en la parada ${K8('1179')}</caption>
    <thead><tr><th scope="col">Tratamiento</th><th scope="col">Dosis</th><th scope="col">Repetición y límite</th></tr></thead>
    <tbody>
      ${satir('Desfibrilación', 'Primera descarga 2 J/kg, segunda 4 J/kg', 'Las siguientes ≥4 J/kg; no supere 10 J/kg ni la dosis del adulto')}
      ${satir('Adrenalina, IO/IV', '0,01 mg/kg = 0,1 mL/kg (1:10.000)', 'Cada 3–5 minutos')}
      ${satir('Adrenalina, traqueal', '0,1 mg/kg = 0,1 mL/kg (1:1000)', 'Si no hay vía IO/IV y el tubo está colocado')}
      ${satir('Amiodarona, IO/IV', '5 mg/kg bolus', 'Puede repetirse dos veces en la FV/TV sin pulso refractaria')}
      ${satir('Lidocaína, IO/IV', 'Carga de 1 mg/kg; infusión de 20–50 µg/kg/min', 'Si la infusión empezó más de 15 minutos después del primer bolo, repita el bolo')}
    </tbody></table></div>
  <div class="note warn"><b>Mismo volumen, diez veces la dosis.</b> El volumen de adrenalina es de 0,1 mL/kg tanto por vía IV como por vía traqueal. ${K8('1177')} La diferencia de dosis se debe únicamente a la concentración de la solución de la ampolla: 1:10.000 o 1:1000. ${K8('1177')} ${K8('1179')}</div>
  <p><strong>Lo que no se da de forma rutinaria:</strong> Bicarbonato sódico y calcio. ${K8('1178')} ${K8('1180')} El calcio se reserva para la hipocalcemia conocida, la sobredosis de bloqueantes de los canales de calcio, la hipermagnesemia o la hiperpotasemia. ${K8('1178')}</p>
  <p><strong>¿Qué desfibrilador?</strong> En el lactante, el personal formado prefiere un aparato manual. ${K8('1176')} Por debajo de los ocho años se prefiere un DEA con parches pediátricos y atenuador de dosis. ${K8('1176')} Si no hay ninguno de los dos, coloque sin demora el DEA de adulto. ${K8('1176')} Los parches pediátricos se colocan en posición anteroposterior. ${K8('1176')}</p>
  <p><strong>Causas reversibles:</strong> hipovolemia, hipoxia, acidosis, hipoglucemia, hipopotasemia e hiperpotasemia, hipotermia; neumotórax a tensión, taponamiento, tóxicos, trombosis pulmonar y coronaria. ${K8('1179')}</p>
  <p>La <strong>RCPE</strong> (RCP con oxigenación por membrana extracorpórea, es decir, ECMO) puede considerarse en el niño cardiópata con parada intrahospitalaria, en un centro con protocolo, experiencia y equipo de ECMO. ${K8('1180')} En los registros observacionales, la supervivencia aumentó en los pacientes de cirugía cardiaca; el resultado es mejor que en los no cardiópatas. ${K8('1180')} En niños con cardiopatía de base, se ha comunicado supervivencia a largo plazo incluso con RCPE iniciada tras más de 50 minutos de RCP en cuidados intensivos. ${K8('1180')} El método está en la <a href="#/dersler/resus/05a">Lección 05a</a>.</p>
</section>

<section class="wrap blk ders-sec" id="rs05c-erc">
  <h2>¿Qué se hace distinto en Europa?</h2>
  <p class="intro">El libro describe las recomendaciones de la AHA de 2015: la RCP empieza con compresiones, la primera descarga es de 2 J/kg y la adrenalina se da en el ciclo posterior a la segunda descarga. ${K8('1174')} ${K8('1179')} </p>
  ${sekil('erc', '¿Cómo cambia el orden de descargas y fármacos?', `Se muestra la secuencia de eventos para la AHA 2015. El ECG y los dispositivos son esquemáticos y los tiempos no están a escala. ${K8('1174–1179')} Los datos del ERC proceden de la nota sobre las guías que figura más abajo.`)}
  <div class="note plain"><b>Nota del Atlas · Soporte vital avanzado pediátrico (PLS) del ERC.</b> El libro empieza con compresiones y sube la descarga de 2 J/kg a 4 J/kg, mientras que el Consejo Europeo de Resucitación (ERC) recomienda al reanimador con formación en soporte vital pediátrico 5 ventilaciones iniciales, 15:2 y 4 J/kg desde la primera descarga. En el ritmo desfibrilable, el ERC recomienda administrar adrenalina 10 µg/kg y amiodarona 5 mg/kg tras la tercera descarga; en el no desfibrilable, la adrenalina lo antes posible.</div>
  <div class="note plain"><b>Nota del Atlas · Soporte vital avanzado (SVA) del adulto.</b> En el algoritmo pediátrico del libro, la adrenalina sigue a la segunda descarga, mientras que en el <a href="#/dersler/literatur/01">algoritmo de SVA del adulto del ERC de 2025</a>, en el ritmo desfibrilable, la adrenalina y la amiodarona siguen a la tercera.</div>
</section>

<section class="wrap blk ders-sec" id="rs05c-bradi">
  <h2>Bradicardia: primero oxígeno, después fármacos</h2>
  <p class="intro">En el esquema de bradicardia con pulso, si pese al oxígeno y la ventilación la frecuencia cardiaca es inferior a 60/min y la perfusión es mala, inicie la RCP aunque haya pulso. ${K8('1177')}</p>
  ${sekil('bradi', 'Hay pulso, pero no basta', `Algoritmo de bradicardia con pulso de la AHA 2015. El ECG, el movimiento cardiaco y el flujo vascular son esquemáticos. La opción de pérdida del pulso muestra un ejemplo de actividad eléctrica organizada. ${K8('1177')}`)}
  <p>Primero busque la causa, abra la vía aérea, ventile si es necesario y administre oxígeno. ${K8('1177')} Monitorice el ritmo, la presión arterial y la pulsioximetría, y obtenga un acceso IO/IV. ${K8('1177')} El ECG de 12 derivaciones no debe retrasar el tratamiento. ${K8('1177')} Una intervención rápida sobre el ritmo previo a la parada puede prevenir la parada hipóxica. ${K8('1177')}</p>
  <ul>
    <li><strong>Criterios de deterioro:</strong> hipotensión, alteración aguda de la conciencia, signos de shock. ${K8('1177')} Si no los hay, aplique medidas de soporte, administre oxígeno, vigile al paciente y considere consultar a un especialista. ${K8('1177')}</li>
    <li><strong>Adrenalina:</strong> Si la bradicardia persiste, adminístrela a la misma dosis que en la parada cardiaca, cada 3–5 min. ${K8('1177')} Si se pierde el pulso, pase al algoritmo de parada. ${K8('1177')}</li>
    <li><strong>Atropina:</strong> Solo si hay aumento del tono vagal o bloqueo AV primario. ${K8('1177')} 0,02 mg/kg IO/IV; mínimo 0,1 mg, máximo 0,5 mg por dosis; puede repetirse una vez. ${K8('1177')}</li>
    <li><strong>Marcapasos:</strong> Considere el transtorácico o el transvenoso. ${K8('1177')} Si el bloqueo cardiaco completo o la enfermedad del nódulo sinusal no responden a las medidas ni al fármaco, sobre todo en la cardiopatía congénita o adquirida, el marcapasos transcutáneo urgente puede salvar la vida. ${K8('1177–1178')}</li>
  </ul>
</section>

<section class="wrap blk ders-sec" id="rs05c-taki">
  <h2>Taquicardia: ¿sinusal, TSV o TV?</h2>
  <p class="intro">En el niño, el límite del QRS es de 0,09 segundos. ${K8('1178')} Cuando el QRS es estrecho, la propia frecuencia, la onda P y la variabilidad R-R distinguen la taquicardia sinusal de la taquicardia supraventricular (TSV). ${K8('1178')}</p>
  ${sekil('taki', 'Modifique la frecuencia, la edad y el QRS', `La forma del ECG, el complejo ampliado y el movimiento cardiaco son esquemáticos. Los límites de frecuencia y de QRS proceden del libro. ${K8('1178')}`)}
  <p>Primero busque la causa, abra la vía aérea, administre oxígeno y apoye la respiración si es necesario. ${K8('1178')} Monitorice el ritmo, la presión arterial y la pulsioximetría, y obtenga un acceso IO/IV. ${K8('1178')} Sin retrasar el tratamiento, haga un ECG de 12 derivaciones si es posible; si no, evalúe el ritmo en el monitor. ${K8('1178')}</p>
  <div class="tbl-wrap"><table class="tbl"><caption>QRS estrecho (≤0,09 s) ${K8('1178')}</caption>
    <thead><tr><th scope="col">Hallazgo</th><th scope="col">Taquicardia sinusal</th><th scope="col">TSV</th></tr></thead>
    <tbody>
      ${satir('Anamnesis', 'Compatible con una causa conocida', 'Poco clara, inespecífica; cambios bruscos de frecuencia')}
      ${satir('Onda P', 'Presente, normal', 'Ausente o anormal')}
      ${satir('Variabilidad', 'R-R variable, PR constante', 'La frecuencia no cambia')}
      ${satir('Frecuencia en el lactante', 'Generalmente &lt;220/min', 'Generalmente ≥220/min')}
      ${satir('Frecuencia en el niño', 'Generalmente &lt;180/min', 'Generalmente ≥180/min')}
      ${satir('Primer paso', 'Buscar la causa y tratarla', 'Maniobra vagal y después adenosina')}
    </tbody></table></div>
  <h3>TSV</h3>
  <ol>
    <li><strong>Maniobra vagal:</strong> Se intenta primero; se omite si el paciente no está estable o si retrasa la cardioversión. ${K8('1178')}</li>
    <li><strong>Adenosina, bolo IO/IV rápido:</strong> 0,1 mg/kg (máximo 6 mg); si no es eficaz, 0,2 mg/kg (máximo 12 mg). ${K8('1178')}</li>
    <li><strong>Cardioversión sincronizada:</strong> Si el paciente no está estable, no hay acceso vascular o la adenosina no es eficaz. ${K8('1178')} 0,5–1 J/kg; si no basta, 2 J/kg. ${K8('1178')} Si es necesario, administre sedación, pero no retrase la descarga. ${K8('1178')}</li>
    <li><strong>TSV que no responde a la maniobra vagal, la adenosina o la cardioversión:</strong> Puede considerarse amiodarona IO/IV 5 mg/kg (en 20–60 minutos) o procainamida IO/IV 15 mg/kg (en 30–60 minutos). ${K8('1178')} Si el paciente está estable, consulte antes a un especialista; no dé ambos fármacos juntos de forma rutinaria. ${K8('1178')}</li>
  </ol>
  <div class="note warn"><b>Verapamilo.</b> En el niño mayor, una dosis de 0,1–0,3 mg/kg puede interrumpir la TSV. ${K8('1178')} En el lactante no lo administre sin consejo de un especialista: puede causar depresión miocárdica, hipotensión y parada. ${K8('1178')}</div>
  <h3>QRS ancho (&gt;0,09 s): TV probable</h3>
  <p>Si hay hipotensión, alteración de la conciencia o shock, aplique cardioversión sincronizada con las mismas energías. ${K8('1178')} Si el paciente está estable, el ritmo es regular y el QRS es monomorfo, considere adenosina; después, con consejo de un especialista, amiodarona o procainamida. ${K8('1178')} Si se elige la cardioversión eléctrica, administre antes sedación. ${K8('1178')} El abordaje en el adulto está en la <a href="#/dersler/resus/05b">Lección 05b</a>.</p>
</section>

<section class="wrap blk ders-sec" id="rs05c-sonra">
  <h2>Al volver la circulación: no permita fiebre ni hipotensión</h2>
  <p class="intro">Para el niño que sigue en coma tras una PCEH hay dos estrategias de control de la temperatura que duran 5 días. ${K8('1180')}</p>
  ${sekil('isi', 'Los dos planes de cinco días', `Las bandas muestran los intervalos objetivo. La transición, el dispositivo y el termómetro son esquemáticos. El punto marca la banda objetivo del día seleccionado. ${K8('1180')}`)}
  <ul>
    <li><strong>Normotermia continua:</strong> 5 días a 36–37,5 °C. ${K8('1180')}</li>
    <li><strong>Hipotermia y después normotermia:</strong> 2 días a 32–34 °C y después 3 días de normotermia. ${K8('1180')}</li>
    <li><strong>Fiebre (≥38 °C):</strong> Trátela de forma agresiva con antipiréticos y un dispositivo de enfriamiento. ${K8('1180')}</li>
    <li><strong>Presión arterial:</strong> Tras la parada, son frecuentes la disfunción miocárdica y la inestabilidad vascular. ${K8('1180')} Con líquidos IV y/o inotrópicos y fármacos vasoactivos, mantenga la presión sistólica por encima del percentil 5 para la edad; si es posible, monitorice de forma continua la presión arterial. ${K8('1180')}</li>
  </ul>
  <h3>Síndrome posparada · enfoque general</h3>
  <p>Lo describió por primera vez en la década de 1970 el equipo de Negovski. ${K8('1182')} Tiene tres componentes: disfunción miocárdica, lesión neurológica y efectos sistémicos de la reperfusión. ${K8('1182')} El objetivo de los cuidados tempranos en un centro especializado es restablecer la circulación y la respiración, limitar la respuesta de reperfusión y prevenir la lesión cerebral y las complicaciones sistémicas. ${K8('1182')} En el adulto, para la angiografía urgente, el objetivo de 32–36 °C durante al menos 24 h en el coma, después el control de la fiebre y la valoración del pronóstico a las 72 h de la RCE o del fin del tratamiento térmico, véase la <a href="#/dersler/resus/05b">Lección 05b</a>. ${K8('1182')}</p>
  <ul>
    <li><strong>La puntuación GO-FAR, derivada de los registros Get With The Guidelines–Resuscitation,</strong> identificó al 28,3% de los pacientes en el grupo con probabilidad baja o muy baja (&lt;2%) de buen resultado. ${K8('1182')}</li>
    <li><strong>Controle las convulsiones,</strong> pero no administre de forma rutinaria tiopental, magnesio ni bloqueantes de los canales de calcio como neuroprotectores; sus beneficios no están demostrados. ${K8('1182')}</li>
    <li><strong>En investigación:</strong> Durante la RCPE, los agonistas de los receptores de adenosina A₂A podrían limitar la lesión por isquemia y reperfusión. ${K8('1182')} La supresión de linfocitos, macrófagos, monocitos, plaquetas y neutrófilos podría reducir los mediadores inflamatorios, la expresión de moléculas de adhesión en el endotelio y el paso de células al tejido. ${K8('1182')}</li>
    <li><strong>El óxido nítrico inhalado</strong> mejoró la hemodinámica y la supervivencia a corto plazo, mediante vasodilatación pulmonar, en un modelo porcino de parada con hipotensión inducida por lipopolisacárido. ${K8('1182')} No hay pruebas suficientes para su uso rutinario. ${K8('1182')}</li>
  </ul>
</section>

<section class="wrap blk ders-sec" id="rs05c-yabanci">
  <h2>Cuerpo extraño: si el niño emite sonidos, espere; si no, actúe</h2>
  <p class="intro">Si el niño puede toser o emitir sonidos, vigílelo de cerca y no intervenga. ${K8('1180')}</p>
  ${sekil('yabanci', '¿Dónde está el cuerpo extraño y qué hace el niño?', `La vía aérea, la imagen de laringoscopia, el movimiento del cuerpo extraño y el flujo de aire son esquemáticos. La elección del bronquio es representativa. ${K8('1180')}`)}
  <p>La aspiración de cuerpo extraño ocurre a cualquier edad; la mayoría de los casos se da en menores de 4 años y la frecuencia alcanza su máximo en el primer y el segundo año. ${K8('1180')} En el lactante, el agente más frecuente es el líquido; en el niño, objetos pequeños como globos y alimentos. ${K8('1180')} Los hallazgos dependen de la posición del cuerpo extraño y del grado de obstrucción; si el cuerpo extraño se desplaza, el cuadro también cambia. ${K8('1180')}</p>
  <ol>
    <li><strong>Niño con atragantamiento que responde:</strong> Compresiones abdominales (Heimlich) o golpes en la espalda hasta que se libere la obstrucción. ${K8('1180')}</li>
    <li><strong>Si deja de responder:</strong> Inicie la RCP con 30 compresiones, inspeccione la vía aérea e intente dos ventilaciones. ${K8('1180')} Si no se libera, repita el ciclo. ${K8('1180')}</li>
    <li><strong>Si en la laringoscopia el cuerpo extraño está por encima de las cuerdas vocales:</strong> Intente extraerlo con la pinza de Magill. ${K8('1180')}</li>
    <li><strong>Si está por debajo de las cuerdas vocales:</strong> Es razonable intentar empujarlo más distalmente. ${K8('1180')} Puede permitir la oxigenación y la ventilación mientras usted prepara la vía aérea avanzada. ${K8('1180')}</li>
  </ol>
  <div class="note plain"><b>Nota del Atlas.</b> El libro menciona las compresiones abdominales y los golpes en la espalda sin distinguir por edad; el ERC alterna 5 golpes en la espalda y 5 compresiones cuando la tos es ineficaz. Por debajo de un año, como pueden lesionarse los órganos abdominales, la compresión se hace en el tórax, no en el abdomen.</div>
  <p>La técnica de la maniobra y sus complicaciones están en la <a href="#/dersler/resus/02a">Lección 02a</a>, y la anestesia para la broncoscopia en la <a href="#/dersler/klinik/19d">Clínica 19d</a>.</p>
</section>

<section class="wrap blk ders-sec" id="rs05c-suda">
  <h2>Ahogamiento: lo que falta es el oxígeno</h2>
  <p class="intro">En el ahogamiento, el primer evento suele ser la parada respiratoria; proporcione oxígeno y ventilación lo antes posible. ${K8('1180')}</p>
  ${sekil('suda', 'Los primeros minutos junto al agua', `La escena es representativa. ${K8('1180')}`)}
  <ul>
    <li><strong>Un solo reanimador:</strong> 2 minutos de RCP 30:2 antes de pedir ayuda. ${K8('1180')} <strong>Dos o más reanimadores:</strong> La ayuda se pide de inmediato. ${K8('1180')}</li>
    <li><strong>No haga la maniobra de Heimlich:</strong> No sirve de nada; puede retrasar la intubación y aumentar el riesgo de aspiración de contenido gástrico. ${K8('1180')}</li>
    <li><strong>Prefiera el tubo con balón:</strong> La lesión pulmonar por sumersión reduce la distensibilidad (compliancia). ${K8('1180')}</li>
    <li><strong>Se asocian a mejor pronóstico:</strong> un tiempo corto bajo el agua, el agua salada frente a la dulce y un intervalo breve entre el rescate del agua y el inicio de la RCP. ${K8('1180')}</li>
  </ul>
  <p>El ahogamiento causa la muerte de unos 1100 niños al año en EE. UU. y es también una de las principales causas de muerte de niños y adolescentes en el mundo. ${K8('1180')} En los supervivientes de una parada por ahogamiento, los resultados suelen ser mejores que en otras causas respiratorias. ${K8('1180')}</p>
  <p>La recuperación en los jóvenes es impredecible; no establezca el pronóstico con la primera valoración. ${K8('1180')} Continúe la reanimación agresiva hasta la RCE o hasta llegar a urgencias. ${K8('1180')} En urgencias pueden considerarse opciones como la ECMO. ${K8('1180')}</p>
</section>

<section class="wrap blk ders-sec" id="rs05c-olum">
  <h2>En la muerte súbita inexplicada, estudie a la familia</h2>
  <p class="intro">La causa cardiaca de la muerte súbita inexplicada suele ser una arritmia por un trastorno de los canales iónicos. ${K8('1180')} Este trastorno genético no se ve en la autopsia convencional. ${K8('1180')}</p>
  ${sekil('soy', '¿A quién se hace el análisis genético?', `El árbol genealógico y el canal iónico son esquemáticos. Los símbolos de color indican a los familiares que se estudian. Las proporciones son datos de autopsia. ${K8('1180–1181')}`)}
  <p>La canalopatía se encuentra en el 2–10% de los lactantes y niños y en el 14–20% de los adultos jóvenes en las autopsias realizadas tras una muerte súbita cardiaca. ${K8('1180')} A los familiares de primer y segundo grado de un niño pequeño fallecido de forma inesperada debe hacérseles un análisis genético para una canalopatía no diagnosticada. ${K8('1180–1181')}</p>
  <p><strong>Causas no cardiacas:</strong> epilepsia, obstrucción de la vía aérea superior (infecciosa o no) que provoca una parada respiratoria, convulsión febril, infección, trastorno metabólico y patología del hipocampo. ${K8('1181')} Para ejemplos de síndromes cardiacos, véase la <a href="#/dersler/klinik/37a">Clínica 37a</a>.</p>
</section>

<section class="wrap blk ders-sec" id="rs05c-son">
  <h2>¿Cuándo parar? No hay un único criterio</h2>
  <p class="intro">Ningún hallazgo es lo bastante fiable como para decidir por sí solo terminar o continuar la RCP; la AHA 2015 recomienda evaluar varias variables a la vez. ${K8('1181')}</p>
  ${sekil('eeg', '¿Qué dice el EEG en los primeros 7 días?', `La posición de los electrodos, los trazados y la respuesta al estímulo son esquemáticos. ${K8('1181')}`)}
  <ul>
    <li><strong>Relacionados con el resultado, pero insuficientes por sí solos:</strong> hipotensión tras la RCE, marcadores neurológicos séricos, lactato sérico. ${K8('1181')}</li>
    <li><strong>EEG:</strong> Se basa en dos estudios pequeños; puede considerarse en los primeros 7 días, nunca como criterio único. ${K8('1181')}</li>
    <li><strong>Considere prolongar la RCP:</strong> En la FV/TV recurrente o refractaria, sobre todo si la causa parece reversible y hay soporte con ECMO. ${K8('1181')}</li>
  </ul>
  <h3>¿Qué métodos se investigan al final del capítulo?</h3>
  <p>Esta parte del libro vuelve a la investigación general sobre reanimación. ${K8('1181–1182')} El tiempo sin flujo antes de empezar las compresiones y la calidad de la compresión durante el periodo de bajo flujo de la RCP influyen en la supervivencia y en el resultado neurológico. ${K8('1181')}</p>
  <p>El área del espectro de amplitud de la FV (AMSA), el software que filtra el artefacto de compresión, la retroalimentación con acelerómetro, la selección de pacientes para la RCPE, la reperfusión automática controlada (CARL) y la preservación de urgencia para la reanimación diferida (EPR) se tratan en la <a href="#/dersler/resus/05a">Lección 05a</a>. ${K8('1181–1182')}</p>
  <ul>
    <li><strong>Momento de la descarga.</strong> Parar para analizar el ritmo reduce la eficacia de las compresiones siguientes. ${K8('1181')} En cerdos se ha comunicado una correlación positiva moderada entre el AMSA y el ETCO₂ durante la RCP. ${K8('1181')}</li>
    <li><strong>Retroalimentación.</strong> Aunque las pruebas no son concluyentes, si es posible, la capnografía cuantitativa de onda, la presión arterial y la saturación venosa central de oxígeno pueden orientar la calidad de la compresión y el tratamiento vasopresor. ${K8('1181')} También se ha comunicado un aumento de la calidad de la compresión con una tarjeta de retroalimentación de la RCP. ${K8('1181')}</li>
    <li><strong>Ventilación sincronizada con la compresión torácica (CCSV).</strong> El soporte de presión reprogramado detecta la compresión y genera una presión inspiratoria instantánea (&gt;60 mbar). ${K8('1181')} En simulación mejoraron los parámetros respiratorios y disminuyeron las presiones inspiratorias excesivas que podrían lesionar el pulmón. ${K8('1181')} Los datos en cerdos están en la Lección 05a.</li>
    <li><strong>EPR.</strong> Se ha comunicado que se desarrolló el primer estudio clínico multicéntrico en la parada traumática. ${K8('1182')} Si tiene éxito, podría ser también una opción en la parada por hemorragia incontrolable durante la cirugía. ${K8('1182')}</li>
  </ul>
</section>

<section class="wrap blk ders-sec" id="rs05c-p1">
  <h2>Part I · Práctica de MTF (preguntas múltiples de verdadero o falso)</h2>
  <p class="intro">Evalúe cada afirmación por separado. Las preguntas abarcan los algoritmos de la AHA 2015 que recoge Miller y las situaciones especiales. ${K8('1174–1181')}</p>
  <div data-viz="mtf" data-q="rs05c-1"></div>
  <div data-viz="mtf" data-q="rs05c-2"></div>
  <div data-viz="mtf" data-q="rs05c-3"></div>
</section>

<section class="wrap blk ders-sec" id="rs05c-p2">
  <h2>Part II · SOE 4 · Reanimación y urgencias</h2>
  <div class="card soe-soru">
    <h3>Pregunta inicial · Niño rescatado de una piscina</h3>
    <p>En una parada por ahogamiento con ritmo de asistolia, ¿cómo procede como equipo de urgencias? ${K8('1179–1180')} Si aún no hay acceso vascular ni vía aérea avanzada, explique los pasos y muestre el cálculo de dosis con el ejemplo de 15 kg de la figura. ${K8('1177–1179')}</p>
  </div>
  <h3>Esquema de respuesta</h3>
  <ol class="iskelet">
    <li><strong>Diga la causa:</strong> Es muy probablemente una parada por asfixia. ${K8('1180')} Solo las compresiones no bastan; lo prioritario son el oxígeno y la ventilación. ${K8('1180')}</li>
    <li><strong>RCP:</strong> 100–120/min, al menos un tercio del tórax (unos 5 cm). ${K8('1175')} Con dos reanimadores 15:2; evito la ventilación excesiva. ${K8('1179')}</li>
    <li><strong>Vía aérea:</strong> Coloco un tubo con balón sin interrumpir mucho las compresiones y lo confirmo con capnografía. ${K8('1179–1180')} Después, compresiones continuas y una ventilación cada 6 segundos. ${K8('1179')} No hago la maniobra de Heimlich. ${K8('1180')}</li>
    <li><strong>Acceso y adrenalina:</strong> En la asistolia no administro ninguna descarga. ${K8('1179')} Si se retrasa el acceso IV, canalizo una vía IO. ${K8('1177')} Para 15 kg, la dosis de adrenalina es 0,01 mg/kg × 15 kg = 0,15 mg = 1,5 mL (1:10.000) y se repite cada 3–5 min. ${K8('1179')}</li>
    <li><strong>Ritmo cada 2 minutos:</strong> Si aparece FV, primera descarga 2 J/kg = 30 J, segunda 4 J/kg = 60 J. ${K8('1179')}</li>
    <li><strong>Causas reversibles:</strong> Reviso la lista empezando por la hipoxia y la hipotermia. ${K8('1179')}</li>
    <li><strong>Si vuelve la circulación:</strong> Mantengo la presión sistólica por encima del percentil 5, evito la fiebre y, si sigue en coma, aplico una de las dos estrategias de control de la temperatura. ${K8('1180')}</li>
    <li><strong>Pronóstico:</strong> No decido en la primera valoración; considero la ECMO. ${K8('1180')} No baso la decisión de parar en un único hallazgo. ${K8('1181')}</li>
  </ol>
  <div class="note"><b>Dibuje/Explique.</b> Trace dos ramas a partir de la pregunta «¿Está indicada la descarga?». ${K8('1179')} Añada a ambas los ciclos de 2 min de RCP y el momento de la adrenalina, y el antiarrítmico a la rama de FV/TV sin pulso refractaria. ${K8('1179')}</div>
  <div class="note plain"><b>Posibles preguntas adicionales.</b> Si este niño hubiera estado en el lugar con un solo reanimador, ¿cuándo se habría pedido ayuda? ${K8('1180')} ¿Qué cambiaría si el niño se hubiera desplomado de repente ante usted? ${K8('1174–1175')} ¿Por qué no se da verapamilo en la TSV del lactante? ${K8('1178')} ¿Qué hace ante un cuerpo extraño por debajo de las cuerdas vocales? ${K8('1180')} ¿Comprime en un lactante con pulso de 50/min y mala perfusión pese al oxígeno y la ventilación? ${K8('1177')} ¿Cuándo da calcio en la parada? ${K8('1178')}</div>
</section>

<section class="wrap blk ders-sec" id="rs05c-ozet">
  <h2>Resumen</h2>
  <ul class="ozet">
    <li>La parada del niño suele ser por asfixia: se dan ventilaciones y compresiones juntas. ${K8('1174')} ${K8('1176')}</li>
    <li>El reanimador único pide ayuda tras 2 minutos de RCP si el colapso no tuvo testigos, y de inmediato si fue súbito y presenciado. ${K8('1175')}</li>
    <li>Compresión 100–120/min, profundidad de al menos un tercio del diámetro anteroposterior. ${K8('1175')} Un reanimador 30:2, dos reanimadores 15:2. ${K8('1175–1176')}</li>
    <li>Descarga de 2 y después 4 J/kg; no se superan 10 J/kg ni la dosis del adulto. ${K8('1179')} Adrenalina 0,01 mg/kg, amiodarona 5 mg/kg, lidocaína 1 mg/kg. ${K8('1179')}</li>
    <li>Si, pese a la oxigenación y la ventilación, la frecuencia es &lt;60/min y la perfusión es mala, RCP aunque haya pulso. ${K8('1177')}</li>
    <li>La frecuencia que sugiere TSV es ≥220 en el lactante y ≥180/min en el niño; adenosina 0,1 y después 0,2 mg/kg. ${K8('1178')}</li>
    <li>Si el cuerpo extraño está por encima de las cuerdas vocales, Magill; si está por debajo, puede considerarse intentar empujarlo distalmente. ${K8('1180')} En el ahogamiento no se realiza la maniobra de Heimlich. ${K8('1180')}</li>
    <li>Para la canalopatía se estudia a los familiares de primer y segundo grado; la decisión de terminar la RCP no se basa en un único criterio. ${K8('1180–1181')}</li>
  </ul>
  <div data-viz="tamam" data-modul="resus" data-bolum="05c"></div>
  <nav class="ders-gec" aria-label="Entre lecciones">
    <a href="#/dersler/resus/05b">← Paradas especiales (opioides, ictus agudo), vías de IAMCEST/arritmia y valoración multimodal del pronóstico neurológico a las 72 h de la parada</a>
    <a href="#/dersler/resus/06a">Siguiente: Fisiopatología de las quemaduras, inhalación/broncoscopia, Lund–Browder/objetivos de líquidos y quemaduras especiales (eléctricas, ácido fluorhídrico, SSJ/NET) →</a>
  </nav>
</section>
`
  };

  const soru = (no, kok, kaynak, onermeler) => ({ no, kok, kaynak, kagit: 'Paper B · Reanimación', onermeler });

  VERI.sorular['rs05c-1'] = soru(1, 'Sobre el soporte vital básico pediátrico de la AHA 2015:', 'K8 C2 B86 · SVB pediátrico', [
    { t: 'La causa principal de parada cardiaca en el lactante y el niño es un evento cardiaco primario.', d: false, n: 'Falso. La asfixia es mucho más frecuente que el evento cardiaco primario [[K8 C2 s. 1174]].' },
    { t: 'En un niño sin pulso que se ha desplomado sin testigos, el reanimador único sin teléfono hace 2 minutos de RCP antes de alejarse para pedir ayuda.', d: true, n: 'Verdadero. En cambio, ante un colapso súbito presenciado, primero se pide ayuda y se busca el DEA [[K8 C2 s. 1175]].' },
    { t: 'Sin vía aérea avanzada, dos reanimadores usan la proporción 30:2.', d: false, n: 'Falso. Cuando llega el segundo reanimador, la proporción pasa a 15:2; el 30:2 es para un solo reanimador [[K8 C2 s. 1175–1176]].' },
    { t: 'La profundidad de compresión recomendada en el lactante es de unos 2 cm.', d: false, n: 'Falso. Es al menos un tercio del diámetro anteroposterior, unos 4 cm en el lactante [[K8 C2 s. 1175]].' },
    { t: 'Al niño con pulso que no respira con normalidad se le da una ventilación cada 3–5 segundos.', d: true, n: 'Verdadero. Equivale a 12–20 ventilaciones por minuto; el pulso se comprueba cada 2 minutos [[K8 C2 s. 1175–1176]].' }
  ]);

  VERI.sorular['rs05c-2'] = soru(2, 'Sobre las dosis y las arritmias en el soporte vital avanzado pediátrico de la AHA 2015:', 'K8 C2 B86 · SVA pediátrico', [
    { t: 'En la FV, la primera descarga es de 2 J/kg y la segunda de 4 J/kg.', d: true, n: 'Verdadero. Las descargas siguientes son de al menos 4 J/kg; no se superan 10 J/kg ni la dosis del adulto [[K8 C2 s. 1179]].' },
    { t: 'La dosis traqueal de adrenalina es de 0,1 mg/kg, diez veces la dosis intravenosa.', d: true, n: 'Verdadero. La dosis IO/IV es de 0,01 mg/kg; la vía traqueal solo se usa si no hay acceso IO/IV [[K8 C2 s. 1179]].' },
    { t: 'En un lactante con taquicardia de QRS estrecho, una frecuencia fija de 220/min y la ausencia de onda P sugieren TSV.', d: true, n: 'Verdadero. En el lactante, la frecuencia de la TSV suele ser de 220/min o más; la frecuencia no varía y la onda P está ausente o es anormal [[K8 C2 s. 1178]].' },
    { t: 'En el lactante con TSV, el verapamilo se administra como primera opción sin necesidad de consultar a un especialista.', d: false, n: 'Falso. No se usa en el lactante sin consejo de un especialista, porque puede causar depresión miocárdica, hipotensión y parada [[K8 C2 s. 1178]].' },
    { t: 'En un niño con frecuencia cardiaca de 50/min y mala perfusión pese a la oxigenación y la ventilación, se inicia la RCP aunque se palpe pulso.', d: true, n: 'Verdadero. El umbral es una frecuencia inferior a 60/min junto con mala perfusión [[K8 C2 s. 1177]].' }
  ]);

  VERI.sorular['rs05c-3'] = soru(3, 'Sobre el cuerpo extraño, el ahogamiento y el periodo posparada en el niño:', 'K8 C2 B86 · Situaciones especiales', [
    { t: 'En el niño que puede toser y emitir sonidos, ante un cuerpo extraño se hacen de inmediato compresiones abdominales.', d: false, n: 'Falso. A este niño se le vigila de cerca y no se interviene [[K8 C2 s. 1180]].' },
    { t: 'En la laringoscopia, empujar distalmente el cuerpo extraño visto por encima de las cuerdas vocales es la primera opción.', d: false, n: 'Falso. El cuerpo extraño por encima de las cuerdas se intenta extraer con la pinza de Magill [[K8 C2 s. 1180]].' },
    { t: 'En el niño ahogado se recomienda la maniobra de Heimlich antes de la RCP para sacar el agua de los pulmones.', d: false, n: 'Falso. No sirve de nada; puede retrasar la intubación y aumentar el riesgo de aspiración de contenido gástrico [[K8 C2 s. 1180]].' },
    { t: 'Tras una PCEH, en el niño que sigue en coma, mantener la normotermia (36–37,5 °C) de forma continua durante 5 días es una opción aceptada.', d: true, n: 'Verdadero. La otra opción es 2 días a 32–34 °C y después 3 días de normotermia [[K8 C2 s. 1180]].' },
    { t: 'En los primeros 7 días tras la parada, un EEG isoeléctrico basta por sí solo para suspender el tratamiento.', d: false, n: 'Falso. Se asocia a un mal resultado neurológico, pero el EEG nunca puede ser el único criterio [[K8 C2 s. 1181]].' }
  ]);
})();
