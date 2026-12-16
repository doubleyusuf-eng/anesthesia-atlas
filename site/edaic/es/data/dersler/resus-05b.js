VERI.sorular = VERI.sorular || {};
(function () {
  'use strict';

  const K8 = (s) => `[[K8 C2 s. ${s}]]`;
  const sekil = (id, baslik, alt = '') =>
    `<div class="viz"><div class="viz-head"><h3>${baslik}</h3></div><div data-viz="rs05b_${id}"></div><p class="viz-cap" aria-live="polite"></p>${alt ? `<p class="viz-foot">${alt}</p>` : ''}</div>`;
  const ilac = (ad, ne, doz, dikkat, s) => `<tr><th scope="row">${ad}</th><td data-ad="Yeri">${ne}</td><td data-ad="IV doz">${doz}</td><td data-ad="Dikkat">${dikkat} ${K8(s)}</td></tr>`;

  const NAV = [
    ['opioid', 'Sobredosis de opioides'],
    ['inme', 'Ictus agudo'],
    ['bradi', 'Bradicardia y bloqueo AV'],
    ['tasi', 'Taquicardia y adenosina'],
    ['ilac', 'Dosis de antiarrítmicos'],
    ['koroner', 'ECG y vía coronaria'],
    ['sicaklik', 'Manejo de la temperatura'],
    ['hedef', 'O₂, CO₂ y glucosa'],
    ['neden', 'Causa de la parada'],
    ['prognoz', 'Neuropronóstico'],
    ['p1', 'Part I'],
    ['p2', 'Part II'],
    ['ozet', 'Resumen']
  ];

  SAYFALAR['dersler/resus/05b'] = {
    grup: 'dersler',
    eyebrow: 'Reanimación · Capítulo 5 · Lección 05b · suplemento de Miller',
    baslik: 'Parada cardiaca en circunstancias especiales (opioides, ictus agudo), vías de atención al IAMCEST y a las arritmias y pronóstico neurológico multimodal a las 72 h de la parada',
    lede: `En la sobredosis de opioides, proporcione soporte ventilatorio de inmediato. En el ictus, determine el inicio de los síntomas. En el coma tras una parada, espere antes de valorar el pronóstico neurológico. ${K8('1164–1165, 1172')}`,
    html: `
<nav class="wrap ders-nav" aria-label="En esta lección">${NAV.map(([id, ad], i) => `<button type="button" data-scroll="rs05b-${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="rs05b-opioid">
  <h2>Pulso presente, sin respiración: sobredosis de opioides</h2>
  <p class="intro">Abra la vía aérea y apoye la ventilación. El objetivo es restablecer la respiración sin desencadenar una abstinencia grave y evitar la parada cardiaca. ${K8(1164)}</p>
  ${sekil('nalokson', 'Dosis de naloxona: entre respiración y abstinencia', `La ocupación del receptor y el trazado respiratorio son esquemáticos; solo las dosis proceden del libro. ${K8(1164)}`)}
  <ul>
    <li><strong>A quién:</strong> al paciente con dependencia de opioides conocida o sospechada, sin respuesta, con pulso pero sin respiración. Según la guía AHA 2015, el reanimador lego formado y el profesional de soporte vital básico pueden administrar naloxona intramuscular o intranasal además de la atención estándar. ${K8(1164)}</li>
    <li><strong>Dosis inicial:</strong> la dosis ideal se desconoce. La dosis inicial empírica de la AHA 2010 citada por K8 es de 0,04–0,4 mg IV/IM; el objetivo es reducir el riesgo de abstinencia y valorar la respuesta entre dosis. ${K8(1164)}</li>
    <li><strong>Si la respuesta es insuficiente:</strong> repita la dosis o suba a 2 mg IV/IM. ${K8(1164)}</li>
  </ul>
  <p>En EE. UU., en 2013, 16 235 personas murieron por toxicidad de opioides con receta y 8257 por sobredosis de heroína; la mayoría de las muertes se asociaron a fármacos con receta. En 2012, la sobredosis de opioides fue la principal causa de muerte por lesión no intencionada entre los 25 y los 60 años y superó a los accidentes de tráfico. ${K8(1164)} La farmacología de la naloxona está en <a href="#/dersler/farmakoloji/10b">Farmacología 10b</a> y el toxidrome opioide, en la <a href="#/dersler/resus/03">Lección 03</a>.</p>
</section>

<section class="wrap blk ders-sec" id="rs05b-inme">
  <h2>Sospecha de ictus: inicio de los síntomas y llegada a urgencias</h2>
  <p class="intro">El tratamiento fibrinolítico debe administrarse en las primeras horas tras el inicio de los síntomas. ${K8(1164)} Los tiempos intrahospitalarios, en cambio, se cuentan desde la llegada a urgencias. ${K8(1165)}</p>
  <p><strong>Los signos de alarma</strong> aparecen de forma brusca: sobre todo debilidad o entumecimiento unilateral de la cara, el brazo o la pierna; confusión, dificultad para hablar o comprender; pérdida de visión en uno o ambos ojos; dificultad para caminar, mareo, pérdida del equilibrio o de la coordinación; cefalea intensa de causa desconocida. ${K8(1164)}</p>
  ${sekil('inme', 'Los 60 minutos posteriores a la llegada a urgencias', `Algoritmo de la AHA para sospecha de ictus y objetivos de tiempo del NINDS ${K8(1165)}`)}
  <div class="cols">
    <div class="card"><h3>En el lugar del suceso</h3><p>Apoye el ABC, administre oxígeno si es necesario y haga una valoración prehospitalaria del ictus. Determine la <strong>última vez que se supo que el paciente estaba en su estado habitual</strong>. Valore la posibilidad de que lo acompañe un testigo, un familiar o un cuidador y, si procede, de derivarlo a un centro con unidad de ictus. Avise al hospital y mida la glucemia si es posible. ${K8(1165)}</p></div>
    <div class="card"><h3>Primeros 10 minutos</h3><p>ABC y signos vitales, oxígeno si hay hipoxemia, acceso IV y extracción de una muestra de sangre, medición de la glucemia y corrección si procede, cribado neurológico. Active el equipo de ictus, solicite una TC cerebral urgente y realice un ECG de 12 derivaciones. ${K8(1165)}</p></div>
    <div class="card"><h3>Hasta el minuto 25</h3><p>El equipo de ictus revisa la historia, precisa la hora de inicio y explora al paciente con la escala de ictus de los NIH o la escala neurológica canadiense. ${K8(1165)}</p></div>
  </div>
  <ul>
    <li><strong>Hemorragia en la TC:</strong> consulte con un neurólogo o neurocirujano; si no hay posibilidad, valore el traslado. Después se inicia la vía del ictus. ${K8(1165)}</li>
    <li><strong>Sin hemorragia:</strong> es un posible ictus isquémico agudo. Revise los criterios de exclusión de fibrinolíticos y repita la exploración: ¿el déficit mejora con rapidez? ${K8(1165)}</li>
    <li><strong>Sigue siendo candidato:</strong> hable de beneficios y riesgos con el paciente y su familia. Si lo acepta, administre tPA y no dé anticoagulantes ni antiagregantes durante las 24 h siguientes. ${K8(1165)}</li>
    <li><strong>No es candidato:</strong> administre aspirina. ${K8(1165)}</li>
    <li><strong>Vía del ictus:</strong> ingreso en unidad de ictus si es posible, monitorización de la presión arterial y la glucemia, tratamiento si está indicado, tratamiento de soporte y de las comorbilidades. ${K8(1165)} El abordaje de la presión arterial y la anestesia para trombectomía están en <a href="#/dersler/klinik/08b">Anestesia clínica 08b</a>.</li>
  </ul>
  <div class="note plain"><b>Nota del Atlas.</b> El algoritmo del libro es de 2005 y limita el tratamiento a las primeras 3 horas. ${K8(1165)} Las guías europeas actuales de ictus recomiendan la trombólisis IV hasta 4,5 horas en pacientes seleccionados y, además, la trombectomía mecánica en casos de oclusión de gran vaso que cumplan los criterios.</div>
  <p><strong>La cadena de supervivencia del ictus</strong> consiste en reconocer los síntomas y reaccionar con rapidez, enviar de inmediato los servicios de emergencia, trasladar al paciente con preaviso al hospital y agilizar el diagnóstico y el tratamiento hospitalarios. Por eso la formación de la población y de los profesionales sanitarios forma parte del tratamiento. Según los datos que cita el libro, cada año mueren por ictus unos 6,5 millones de personas en el mundo y 1 millón por enfermedad cerebrovascular en 15 países de la Unión Europea. En los datos de 2013, el ictus es la segunda causa de pérdida de años de vida ajustados por discapacidad, tras la cardiopatía isquémica (113 millones de años). Es la principal causa de pérdida funcional y la segunda causa más frecuente de demencia, después de la enfermedad de Alzheimer. ${K8(1164)}</p>
</section>

<section class="wrap blk ders-sec" id="rs05b-bradi">
  <h2>Bradicardia: el lugar del bloqueo indica si la atropina funcionará</h2>
  <p class="intro">Usted trata al paciente, no el ritmo. En el paciente con hipoxemia grave, la bradicardia es una consecuencia; subir la frecuencia sin corregir la hipoxemia aporta poco. ${K8(1164)}</p>
  <div class="cols">
    <div class="card"><h3>Arritmia inestable</h3><p>La contracción y el GC son insuficientes y alteran de forma aguda la función de órganos vitales; la parada se ha producido o es inminente. Requiere intervención inmediata. ${K8(1164)}</p></div>
    <div class="card"><h3>Arritmia sintomática</h3><p>Hay palpitaciones, mareo o disnea, pero el paciente está estable. Hay tiempo para elegir la intervención correcta. ${K8(1164)}</p></div>
  </div>
  <p>La bradicardia es una frecuencia inferior a 60 lpm; la bradicardia sintomática suele ser inferior a 50 lpm. El límite es relativo: en algunos pacientes una frecuencia lenta es normal y en otros ni siquiera más de 50 basta. El origen es supraventricular (sinusal, de la unión, bloqueo AV) o ventricular (ritmo de escape idioventricular muy lento en el bloqueo completo). ${K8(1164)}</p>
  ${sekil('blok', '¿Dónde está el bloqueo? ¿Llega allí la atropina?', `La vía de conducción y los trazados de ECG son esquemáticos. ${K8('1164–1166')}`)}
  <div class="tbl-wrap"><table class="tbl">
    <thead><tr><th scope="col">Bloqueo</th><th scope="col">Lugar y características</th><th scope="col">Evolución</th></tr></thead>
    <tbody>
      <tr><th scope="row">Primer grado</th><td>PR &gt;0,20 s ${K8(1164)}</td><td>Por lo general benigno ${K8(1165)}</td></tr>
      <tr><th scope="row">Mobitz I</th><td>Nodo AV. Como en la bradicardia sinusal y de la unión, el tono vagal suele estar aumentado ${K8('1164–1165')}</td><td>A menudo transitorio y asintomático ${K8(1165)}</td></tr>
      <tr><th scope="row">Mobitz II</th><td>Por lo general por debajo del nodo AV, en el sistema His–Purkinje ${K8(1165)}</td><td>Por lo general sintomático; puede progresar a bloqueo completo ${K8(1165)}</td></tr>
      <tr><th scope="row">Tercer grado</th><td>Nodo AV, haz de His o sus ramas; aurículas y ventrículos totalmente disociados ${K8(1165)}</td><td>Transitorio o permanente según la causa ${K8(1165)}</td></tr>
    </tbody>
  </table></div>
  <p>La diferenciación en el ECG está en <a href="#/dersler/klinik/03h">Anestesia clínica 03h</a>.</p>
  <ol>
    <li><strong>Primero la respiración.</strong> Abra la vía aérea y apoye la ventilación cuando sea necesario. ${K8(1167)} La hipoxemia es una causa frecuente. Busque taquipnea, tiraje intercostal y supraesternal, respiración abdominal paradójica y compruebe la SpO₂; administre oxígeno si es necesario. Monitorice la presión, el ECG y la SpO₂, canalice una vía IV y, sin retrasar el tratamiento, haga un ECG de 12 derivaciones si es posible. ${K8('1165, 1167')}</li>
    <li><strong>¿Los síntomas se deben a la bradicardia?</strong> Si la alteración aguda del nivel de conciencia, el dolor torácico isquémico, la insuficiencia cardiaca aguda, la hipotensión o el shock se deben a la bradicardia, trátela de inmediato; si no, busque la causa principal. ${K8('1165–1166')} Al paciente asintomático o con muy pocos síntomas se le suele observar. ${K8(1167)} La excepción es un ritmo con probabilidad de progresar, por ejemplo un Mobitz II en el infarto agudo. ${K8(1166)}</li>
    <li><strong>Atropina (AHA 2015):</strong> en la bradicardia sintomática aguda, la primera opción es un bolo IV de 0,5 mg. Si es necesario, se repite cada 3–5 minutos. La dosis total máxima es de 3 mg. Una dosis inferior a 0,5 mg puede provocar bradicardia paradójica. En el corazón trasplantado es ineficaz porque no hay inervación vagal. En el Mobitz II y, sobre todo, en el bloqueo completo con QRS ancho de nueva aparición, no se puede confiar en la respuesta. ${K8('1166–1167')}</li>
    <li><strong>Si la atropina es ineficaz o no es adecuada:</strong> marcapasos transcutáneo o infusión betaadrenérgica, y preparación simultánea de un marcapasos transvenoso. ${K8('1166–1167')}</li>
  </ol>
  <div class="tbl-wrap"><table class="tbl">
    <thead><tr><th scope="col">Infusión (IV, titulada según la respuesta) ${K8('1166–1167')}</th><th scope="col">Velocidad</th><th scope="col">Características</th></tr></thead>
    <tbody>
      <tr><th scope="row">Dopamina</th><td>2–20 µg/kg/min ${K8(1167)}</td><td>Efecto α y β. A dosis bajas aumenta la frecuencia y la inotropía; a &gt;10 µg/kg/min produce además vasoconstricción ${K8(1166)}</td></tr>
      <tr><th scope="row">Adrenalina</th><td>2–10 µg/min ${K8(1167)}</td><td>Efecto α y β ${K8(1166)}</td></tr>
      <tr><th scope="row">Isoprenalina</th><td>2–10 µg/min ${K8(1166)}</td><td>β₁ y β₂: aumenta la frecuencia y dilata los vasos ${K8(1166)}</td></tr>
    </tbody>
  </table></div>
  <p><strong>Estimulación con marcapasos.</strong> El marcapasos transcutáneo es doloroso y es un puente hasta el marcapasos transvenoso; en el paciente despierto valore la sedación y llame pronto a un especialista. La estimulación auricular transesofágica puede servir en la bradicardia sinusal o de la unión intraoperatoria, pero, como solo estimula la aurícula, es ineficaz en el bloqueo completo. Si el estímulo eléctrico no captura el corazón, corrija la acidemia y las alteraciones electrolíticas como la hiperpotasemia grave. ${K8(1166)} La colocación de los parches y la captura mecánica están en la <a href="#/dersler/resus/02b">Lección 02b</a>.</p>
</section>

<section class="wrap blk ders-sec" id="rs05b-tasi">
  <h2>Taquicardia: la adenosina es tratamiento y prueba a la vez</h2>
  <p class="intro">La taquicardia es una frecuencia superior a 100 lpm, pero la probabilidad de que explique los síntomas aumenta a partir de 150 lpm. La primera pregunta vuelve a ser la misma: ¿la taquicardia causa los síntomas o ambos son consecuencia de otro problema? Aquí también es frecuente la hipoxemia. ${K8(1166)} Abra la vía aérea, apoye la ventilación si es necesario y administre oxígeno si hay hipoxemia. Monitorice el ritmo, la presión arterial y la SpO₂. ${K8(1168)}</p>
  ${sekil('adenozin', '¿Qué se ve cuando la adenosina bloquea el nodo AV por un instante?', `Los trazados de ECG son esquemáticos. ${K8('1166–1167, 1169')}`)}
  <div class="cols">
    <div class="card"><h3>QRS estrecho &lt;0,12 s</h3><p>Taquicardia sinusal, fibrilación auricular (FA) y flúter, reentrada nodal AV, taquicardia por vía accesoria, taquicardia auricular (automática y por reentrada), taquicardia auricular multifocal y taquicardia de la unión. ${K8(1166)}</p></div>
    <div class="card"><h3>QRS ancho ≥0,12 s</h3><p>Taquicardia ventricular (TV) y fibrilación ventricular (FV), taquicardia supraventricular (TSV) con conducción aberrante, taquicardia con preexcitación (Wolff–Parkinson–White, WPW) y ritmo de marcapasos ventricular. ${K8(1166)}</p></div>
  </div>
  <h3>Descarga en la taquicardia inestable con pulso (AHA 2015)</h3>
  <p>Si persisten la alteración de la conciencia, el dolor isquémico, la insuficiencia cardiaca aguda, la hipotensión o el shock debidos a la taquicardia a pesar del apoyo de la oxigenación y la ventilación, realice una cardioversión sincronizada. En la TV polimórfica no se sincroniza. Hacer un ECG no debe retrasar la descarga. ${K8(1166)} Valore la sedación y, en el ritmo regular de QRS estrecho, también la adenosina. ${K8(1168)} El uso del dispositivo está en la <a href="#/dersler/resus/02c">Lección 02c</a>.</p>
  <div class="tbl-wrap"><table class="tbl">
    <thead><tr><th scope="col">Ritmo</th><th scope="col">Energía inicial</th></tr></thead>
    <tbody>
      <tr><th scope="row">Estrecho, regular (flúter, otras TSV)</th><td>50–100 J; si 50 J no bastan, aumente la energía de forma escalonada ${K8('1166, 1168')}</td></tr>
      <tr><th scope="row">Estrecho, irregular (FA)</th><td>120–200 J bifásico ${K8('1166, 1168')} o 200 J monofásico ${K8(1168)}</td></tr>
      <tr><th scope="row">Ancho, regular (TV monomorfa)</th><td>100 J, monofásico o bifásico ${K8('1166, 1168')}</td></tr>
      <tr><th scope="row">Ancho, irregular (TV polimorfa)</th><td>Como en la FV: dosis de desfibrilación, <strong>no sincronizada</strong> ${K8('1166, 1168')}</td></tr>
    </tbody>
  </table></div>
  <h3>Si está estable: anchura, regularidad y forma del QRS</h3>
  <ul>
    <li><strong>TSV regular de QRS estrecho:</strong> canalice una vía IV, haga un ECG de 12 derivaciones si es posible y valore consultar a un especialista. ${K8(1168)} Primero se valoran las maniobras vagales y, si fracasan, la adenosina. K8 cita como ejemplos la maniobra de Valsalva y el masaje carotídeo. ${K8(1166)} La adenosina, un nucleósido de purina endógeno vasodilatador, enlentece la conducción del nodo sinoauricular y del nodo AV y alarga el periodo refractario. Es muy eficaz para terminar la TSV paroxística (TSVP), cuya causa más frecuente es la reentrada nodal AV. El bloqueo AV transitorio puede hacer visible la FA o el flúter en un ritmo de diagnóstico incierto. ${K8('1166–1167, 1169')}</li>
    <li><strong>Fracaso, recurrencia o detección de FA o flúter subyacentes:</strong> si no hay preexcitación ni contraindicación, puede valorarse verapamilo, diltiazem o un betabloqueante. ${K8('1167, 1169')}</li>
    <li><strong>QRS ancho:</strong> canalice una vía IV y haga un ECG de 12 derivaciones si es posible. Valore consultar a un especialista e iniciar una infusión de un antiarrítmico. La adenosina solo se considera si el ritmo es a la vez regular y monomorfo. ${K8(1168)}</li>
    <li><strong>En la TV se busca una causa corregible</strong> antes y durante el tratamiento: hipoxemia, hipercapnia, hipopotasemia, hipomagnesemia, toxicidad digitálica, trastorno acidobásico. ${K8(1167)}</li>
    <li><strong>Regla del fármaco único:</strong> en la TV monomorfa estable que necesita un antiarrítmico, elija <em>uno</em> entre procainamida, amiodarona o sotalol; no añada un segundo sin la opinión de un especialista. Los tres provocan hipotensión con frecuencia. ${K8('1167, 1170')}</li>
  </ul>
</section>

<section class="wrap blk ders-sec" id="rs05b-ilac">
  <h2>Dosis de antiarrítmicos: sepa dónde detenerse</h2>
  <p class="intro">La resolución de la arritmia es uno de los criterios para detener la administración de la dosis de carga. En el caso de la procainamida, la hipotensión, un alargamiento del QRS del 50% o una dosis total de 17 mg/kg también son motivos para detener la infusión. ${K8('1168–1170')}</p>
  ${sekil('prokainamid', '¿En cuántos minutos alcanza la carga de procainamida el límite máximo?', `La línea se calcula a partir de la velocidad del libro (20–50 mg/min) y del límite máximo (17 mg/kg); no muestra la concentración en sangre. ${K8('1169–1170')}`)}
  <p>Los mecanismos de acción están en <a href="#/dersler/farmakoloji/15a">Farmacología 15a</a> y <a href="#/dersler/farmakoloji/15b">15b</a>. Las tablas resumen las dosis en adultos de K8 y los algoritmos de la época. ${K8('1168–1170')}</p>
  <div class="note plain"><b>Nota del Atlas.</b> K8 incluye la amiodarona en las arritmias auriculares con preexcitación. ${K8(1169)} Según la guía actual de FA, en la FA con preexcitación están contraindicados la amiodarona IV, la adenosina, la digoxina, el verapamilo, el diltiazem y los betabloqueantes por el riesgo de fibrilación ventricular.</div>
  <h3>Taquicardia supraventricular</h3>
  <p>El verapamilo y el diltiazem enlentecen la conducción AV, alargan el periodo refractario, dilatan los vasos y reducen la contractilidad. Los betabloqueantes reducen la frecuencia cardiaca, la conducción AV, la presión arterial y la contractilidad. ${K8(1169)} La digoxina, en cambio, es inotrópica positiva y enlentece la conducción AV al aumentar el tono parasimpático. ${K8(1170)}</p>
  <div class="tbl-wrap"><table class="tbl rs05b-ilac">
    <thead><tr><th scope="col">Fármaco</th><th scope="col">Indicación</th><th scope="col">Dosis IV</th><th scope="col">Precauciones</th></tr></thead>
    <tbody>
      ${ilac('Adenosina', 'Taquicardia regular de QRS estrecho estable; mientras se prepara la cardioversión en la taquicardia regular de QRS estrecho inestable; diagnóstico y tratamiento en la taquicardia regular, monomorfa, de QRS ancho estable', '6 mg en inyección rápida, seguidos de 20 mL de suero salino; si es necesario, 12 mg', 'Hipotensión, broncoespasmo, dolor torácico. Contraindicada en el asma. Puede desencadenar FA y, en el WPW, acelerar mucho el ritmo: tenga el desfibrilador preparado. Reduzca la dosis si se administra por vía central, tras un trasplante cardiaco o en pacientes que toman dipiridamol o carbamazepina', 1169)}
      ${ilac('Diltiazem', 'Taquicardia estable de QRS estrecho que no revierte con adenosina o maniobra vagal, incontrolable o recurrente; control de la frecuencia en la FA/flúter', '15–20 mg (0,25 mg/kg) en 2 minutos; si es necesario, 20–25 mg (0,35 mg/kg) dentro de los 15 minutos siguientes; mantenimiento 5–15 mg/h, titulado según la frecuencia cardiaca en la FA', 'Hipotensión, bradicardia, desencadenamiento de insuficiencia cardiaca. Solo si el QRS es estrecho; no lo use en la insuficiencia cardiaca, en la FA/flúter con preexcitación ni en un ritmo que pueda ser TV', 1169)}
      ${ilac('Verapamilo', 'Igual que el diltiazem', '2,5–5 mg en 2 minutos; 5–10 mg cada 15–30 minutos, hasta un total de 20–30 mg', 'Igual que el diltiazem', 1169)}
      ${ilac('Atenolol (β₁)', 'Betabloqueantes: taquicardia estable de QRS estrecho que no revierte, recurrente o incontrolable; control de la frecuencia en la FA/flúter; algunas formas de TV polimorfa (isquemia aguda, QT largo familiar, catecolaminérgica)', '5 mg en 5 minutos; si persiste o recurre, otros 5 mg en 10 minutos', 'Betabloqueantes: hipotensión, bradicardia, desencadenamiento de insuficiencia cardiaca. No los use en el asma, la enfermedad obstructiva de la vía aérea, la insuficiencia cardiaca descompensada ni la FA/flúter con preexcitación', 1169)}
      ${ilac('Esmolol (β₁)', 'Semivida de 2–9 minutos', '500 µg/kg en 1 minuto y luego 50 µg/kg/min. Si no basta, segunda carga de 0,5 mg/kg en 1 minuto y 100 µg/kg/min; máximo 300 µg/kg/min', 'Advertencias de los betabloqueantes', 1169)}
      ${ilac('Metoprolol (β₁)', 'Betabloqueante', '5 mg en 1–2 minutos; cada 5 minutos, hasta un máximo de 15 mg', 'Advertencias de los betabloqueantes', 1169)}
      ${ilac('Propranolol', 'Betabloqueante no selectivo', '0,5–1 mg en 1 minuto; hasta un total de 0,1 mg/kg', 'Advertencias de los betabloqueantes', 1169)}
      ${ilac('Procainamida', 'FA con preexcitación', '20–50 mg/min o 100 mg cada 5 minutos; máximo 17 mg/kg', 'Bradicardia, hipotensión, torsades de pointes. No la use en el QT largo ni en la insuficiencia cardiaca congestiva', 1169)}
      ${ilac('Amiodarona', 'Taquicardia estable de QRS estrecho (ritmo regular o FA sin preexcitación)', '150 mg en 10 minutos, repetir si es necesario; 1 mg/min durante 6 horas y después 0,5 mg/min; máximo 2,2 g en 24 horas', 'Bradicardia, hipotensión, flebitis', 1169)}
      ${ilac('Digoxina', 'Taquicardia regular estable de QRS estrecho que no revierte con maniobra vagal o adenosina, incontrolable o recurrente. Control de la frecuencia en la FA/flúter', 'Carga total de 8–12 µg/kg: la mitad en 5 minutos y el resto en dosis del 25% cada 4–8 horas', 'Bradicardia. Su inicio es lento y su potencia, baja; es menos útil en la arritmia aguda', 1170)}
    </tbody>
  </table></div>
  <h3>Taquicardia ventricular</h3>
  <p>La procainamida bloquea los canales de sodio y potasio; la amiodarona, además, los canales de calcio y los receptores α y β. El sotalol bloquea los canales de potasio y los receptores β, y la lidocaína, los canales de sodio. El magnesio es un cofactor en el transporte de sodio y potasio. ${K8(1170)}</p>
  <div class="tbl-wrap"><table class="tbl rs05b-ilac">
    <thead><tr><th scope="col">Fármaco</th><th scope="col">Indicación</th><th scope="col">Dosis IV</th><th scope="col">Precauciones</th></tr></thead>
    <tbody>
      ${ilac('Procainamida', 'TV monomorfa estable', '20–50 mg/min o 100 mg cada 5 minutos, máximo 17 mg/kg. Mantenimiento 1–4 mg/min [[K8 C2 s. 1168]]', 'Bradicardia, hipotensión, torsades de pointes. No la use en el QT largo ni en la insuficiencia cardiaca congestiva', 1170)}
      ${ilac('Amiodarona', 'TV monomorfa estable; TV polimorfa si el QT es normal', '150 mg en 10 minutos, repetir si es necesario. Después 1 mg/min durante 6 horas y luego 0,5 mg/min. Máximo 2,2 g/24 horas', 'Bradicardia, hipotensión, flebitis', 1170)}
      ${ilac('Sotalol', 'TV monomorfa estable', '100 mg (1,5 mg/kg) en 5 minutos [[K8 C2 s. 1168]]; la ficha técnica de EE. UU. citada por K8 pide administrar la dosis lentamente en 5 horas', 'Bradicardia, hipotensión, torsades. No lo use en el QT largo ni en la insuficiencia cardiaca congestiva', 1170)}
      ${ilac('Lidocaína', 'TV monomorfa estable', '1–1,5 mg/kg; si es necesario, 0,5–0,75 mg/kg cada 5–10 minutos; total 3 mg/kg; mantenimiento 1–4 mg/min (30–50 µg/kg/min)', 'Trastorno del habla, alteración de la conciencia, convulsiones, bradicardia', 1170)}
      ${ilac('Magnesio', 'TV polimorfa con QT largo (torsades de pointes)', '1–2 g en 15 minutos', 'Hipotensión, toxicidad del sistema nervioso central, depresión respiratoria. Con el uso frecuente o prolongado, sobre todo si hay disfunción renal, monitorice los niveles', 1170)}
    </tbody>
  </table></div>
</section>

<section class="wrap blk ders-sec" id="rs05b-koroner">
  <h2>Circulación recuperada: ¿a quién envía el ECG a angiografía?</h2>
  <p class="intro">Si no hay una causa extracardiaca evidente, el síndrome coronario agudo es una causa frecuente de parada extrahospitalaria y desencadena también algunas paradas intrahospitalarias. ${K8('1167–1168')}</p>
  ${sekil('aks', 'Patrón del ECG y duración de los síntomas: ¿qué vía coronaria seguir?', `El ECG y el corte del vaso son esquemáticos. Algoritmo de síndrome coronario agudo de la AHA 2015 ${K8(1171)}`)}
  <p>En una serie de paradas con sospecha de causa cardiaca, se encontró una lesión coronaria apta para tratamiento urgente en el 96% de los pacientes con elevación del ST y en el 58% de los que no la tenían. ${K8(1168)} La ausencia de elevación del ST no descarta una causa coronaria. El objetivo es abrir con rapidez el vaso responsable, mejorar la supervivencia y el resultado neurológico, y evitar una nueva parada. ${K8(1168)}</p>
  <ul>
    <li><strong>Con elevación del ST y sospecha de causa cardiaca:</strong> tras una parada extrahospitalaria, la angiografía se realiza de forma urgente; no se aplaza hasta una fase posterior del ingreso. ${K8(1168)}</li>
    <li><strong>Sin elevación del ST, paciente en coma:</strong> en la parada extrahospitalaria con sospecha de causa cardiaca y paciente inestable desde el punto de vista eléctrico o hemodinámico, se considera la angiografía urgente. ${K8(1168)}</li>
    <li><strong>El estado de conciencia no es un impedimento:</strong> si hay indicación, también se realiza en el paciente en coma. ${K8(1168)}</li>
  </ul>
  <p>La evidencia de K8 es observacional. Los estudios usaron distintos plazos para la angiografía urgente (dentro de las primeras 24 h). En más de 3800 pacientes con elevación del ST, la angiografía urgente se asoció a mayor supervivencia al alta; en más de la mitad de los estudios también mejoró el resultado neurológico. En pacientes sin elevación del ST, solo dos estudios comunicaron un beneficio similar. La decisión estuvo influida por la edad, la duración de la RCP, la hemodinámica, el ritmo, el estado neurológico a la llegada y la sospecha de etiología cardiaca. ${K8(1168)} La recomendación que los ensayos aleatorizados posteriores modificaron en los pacientes sin elevación del ST está en la página <a href="#/dersler/literatur/02">ERC–ESICM 2025</a>.</p>
  <h3>Primeros minutos ante una sospecha de isquemia (AHA 2015)</h3>
  <ul>
    <li><strong>En el lugar del suceso:</strong> monitorice al paciente, apoye el ABC y esté preparado para la RCP y la desfibrilación. Administre aspirina; valore oxígeno, nitroglicerina y, si es necesario, morfina. Realice un ECG de 12 derivaciones. Si hay elevación del ST, avise al hospital y anote la hora de inicio de los síntomas y del primer contacto médico; así se preparan los recursos hospitalarios. Si se plantea la fibrinólisis, rellene la lista de verificación. ${K8(1171)}</li>
    <li><strong>En urgencias, en menos de 10 minutos:</strong> signos vitales y SpO₂, vía IV, historia y exploración dirigidas, contraindicaciones de fibrinolíticos, marcadores cardiacos, electrolitos y coagulación. La radiografía de tórax portátil se hace antes de los 30 minutos. ${K8(1171)}</li>
    <li><strong>Se administra de inmediato:</strong> oxígeno a 4 L/min (titule) si la SpO₂ es &lt;90%, aspirina 160–325 mg si no se dio en el lugar del suceso, nitroglicerina sublingual o en aerosol y morfina IV si el dolor no cede. ${K8(1171)}</li>
    <li><strong>Infarto con elevación del ST (IAMCEST) o bloqueo de rama izquierda nuevo o presuntamente nuevo:</strong> inicie el tratamiento de soporte si es necesario. No retrase la reperfusión. Si los síntomas duran ≤12 h, el objetivo es <strong>puerta-balón (intervención coronaria percutánea, ICP) 90 minutos</strong> o <strong>puerta-aguja (fibrinólisis) 30 minutos</strong>. ${K8(1171)}</li>
    <li><strong>Descenso del ST o inversión dinámica de la onda T (SCASEST) o IAMCEST de &gt;12 h:</strong> si la troponina es alta o el riesgo es alto, se considera una estrategia invasiva temprana. Hallazgos que la orientan: dolor isquémico refractario, cambios del ST recurrentes o persistentes, TV, inestabilidad hemodinámica, insuficiencia cardiaca. Tratamientos de soporte como nitroglicerina y heparina si es necesario. ${K8(1171)}</li>
    <li><strong>ECG normal o no diagnóstico:</strong> riesgo bajo o intermedio; valore una unidad de dolor torácico o una cama monitorizada. ${K8(1171)}</li>
  </ul>
  <p>La elección entre ICP y fibrinólisis en el lugar del suceso está en la <a href="#/dersler/resus/03">Lección 03</a>.</p>
</section>

<section class="wrap blk ders-sec" id="rs05b-sicaklik">
  <h2>Manejo de la temperatura: reducir las necesidades energéticas del cerebro</h2>
  <p class="intro">Cuando el cerebro se enfría 1 °C, la tasa metabólica cerebral disminuye un 6%. ${K8(1170)} El control dirigido de la temperatura (TTM) va más allá del enfriamiento: incluye la hipotermia terapéutica, la normotermia controlada y el tratamiento de la fiebre. ${K8(1172)}</p>
  ${sekil('ttm', '¿Cuánto disminuye el metabolismo al bajar la temperatura cerebral?', `La recta se ha trazado tomando 37 °C = 100% y restando 6 puntos porcentuales por cada grado de descenso (modelo). ${K8(1170)}`)}
  <p><strong>¿Cómo protege?</strong> Disminuye el consumo de oxígeno y glucosa, se protegen los canales iónicos y se reduce la entrada intracelular de calcio, que puede desencadenar la apoptosis. En modelos animales se atenúan la excitotoxicidad, la apoptosis, la inflamación y la producción de radicales libres, y se preserva la barrera hematoencefálica. ${K8(1172)} Los ensayos con esteroides, barbitúricos y nimodipino no dieron resultados satisfactorios. ${K8(1170)}</p>
  <p><strong>Evidencia.</strong> Los primeros estudios mostraron que enfriar a 33 °C en las 2 horas posteriores a una parada extrahospitalaria y mantener esa temperatura durante 12 o 24 horas mejoraba el resultado. ${K8('1170, 1172')} HACA fue el primer estudio que demostró un beneficio clínico en un grupo determinado de pacientes. ${K8(1172)} El estudio TTM, en 939 pacientes con parada extrahospitalaria, no encontró diferencias neurológicas entre 33 °C y 36 °C; pero en ambos grupos la temperatura se controlaba de forma activa. ${K8(1172)}</p>
  <ul>
    <li><strong>Recomendación AHA 2015 citada por K8:</strong> se recomienda el TTM en todo adulto en coma tras la recuperación de la circulación espontánea (RCE), es decir, que no obedece órdenes verbales de forma significativa. No importa si el ritmo inicial era desfibrilable. ${K8(1172)}</li>
    <li><strong>Objetivo:</strong> 32–36 °C, al menos 24 h. Después también se monitoriza la temperatura y se trata la fiebre. ${K8(1172)}</li>
    <li><strong>Cuándo:</strong> en los experimentos, el beneficio es mayor en las primeras horas, probablemente dentro de las 6 h. En humanos el intervalo crítico no está definido. ${K8(1172)}</li>
    <li><strong>No se recomienda administrar líquidos IV fríos en el lugar del suceso.</strong> En el estudio RINSE no mejoraron el resultado y aumentaron el edema pulmonar en las primeras 24 h tras la RCE. ${K8(1172)}</li>
  </ul>
  <p>Para el objetivo actual de prevención de la fiebre, consulte <a href="#/dersler/literatur/02">ERC–ESICM 2025</a> y la nota de neuropronóstico más abajo.</p>
  ${sekil('sogutma', 'Medios para llevar al paciente a la temperatura objetivo')}
  <p>Los dispositivos con retroalimentación alcanzan el objetivo más rápido que las mantas de aire, las bolsas de hielo y los ventiladores, y descienden menos por debajo de él. El catéter intravascular de intercambio de calor es el método más eficaz y puede combinarse con el enfriamiento superficial. Conlleva riesgo de lesión vascular, hemorragia y trombosis; no se ha demostrado que los dispositivos invasivos mejoren la supervivencia. ${K8(1172)}</p>
</section>

<section class="wrap blk ders-sec" id="rs05b-hedef">
  <h2>Oxígeno, dióxido de carbono y glucosa: tanto el déficit como el exceso son perjudiciales</h2>
  <p class="intro">Tras la RCE, la lesión por isquemia-reperfusión varía de un órgano a otro. Por eso los cuidados buscan tanto reducir el daño como encontrar la causa que desencadenó la parada. ${K8(1167)}</p>
  ${sekil('paco2', '¿Cómo modifica la PaCO₂ el vaso cerebral?', `El calibre del vaso es esquemático; la banda marcada es el objetivo del libro. ${K8(1172)}`)}
  <ul>
    <li><strong>Oxígeno:</strong> la hiperoxia se asocia a estrés oxidativo, radicales libres y pérdida de función de órganos y, en la clínica, a mortalidad hospitalaria. Cuando la oxigenación y la ventilación se monitorizan de forma fiable, reduzca la FiO₂ para evitar la hiperoxia. En la fase temprana, la vasoconstricción intensa puede falsear la lectura del pulsioxímetro; consulte la gasometría arterial. ${K8(1172)}</li>
    <li><strong>Dióxido de carbono:</strong> la hiperventilación excesiva contrae los vasos en las zonas cerebrales que ya están mal perfundidas. En una revisión de al menos ocho estudios, tanto la hipocapnia como la hipercapnia se asociaron a mal resultado neurológico. Objetivo: PaCO₂ 35–45 mmHg o ETCO₂ 30–40 mmHg, teniendo en cuenta la corrección por temperatura. ${K8(1172)}</li>
    <li><strong>Aumenta el riesgo de SDRA:</strong> neumonía por aspiración, contusión pulmonar por una RCP agresiva, lesión asociada al ventilador y síndrome posparada. No se ha definido la mejor estrategia de ventilación; en el SDRA aplique la estrategia de volumen corriente bajo de ARDSNet. ${K8(1172)}</li>
    <li><strong>Glucosa:</strong> la hiperglucemia es frecuente tras la RCE; una de las causas son las hormonas contrarreguladoras. Puede aumentar la acidosis intracelular, los radicales libres y el glutamato extracelular, y alterar la barrera hematoencefálica. El control estricto con objetivos bajos, en cambio, se asocia a hipoglucemia y a mal resultado. El libro no da un objetivo numérico: monitorice y evite los valores excesivamente altos. ${K8(1172)}</li>
  </ul>
  <p>Los objetivos numéricos de SpO₂ y presión arterial están en la <a href="#/dersler/resus/02c">Lección 02c</a>.</p>
</section>

<section class="wrap blk ders-sec" id="rs05b-neden">
  <h2>¿Qué desencadenó la parada? Sonda, ECG y laboratorio</h2>
  <p class="intro">La ecocardiografía y la ecografía a pie de cama muestran las causas tratables sin trasladar al paciente. ${K8(1173)}</p>
  ${sekil('usg', 'La huella ecográfica de las cinco causas', `Los cortes del corazón y de la pleura son esquemáticos. ${K8(1173)}`)}
  <ul>
    <li><strong>Taponamiento:</strong> el tamaño del derrame no establece el diagnóstico; lo decisivo es la rapidez con que se acumula. El colapso de la aurícula derecha apoya el diagnóstico de taponamiento. ${K8(1173)}</li>
    <li><strong>Isquemia aguda:</strong> nueva alteración regional de la motilidad parietal. ${K8(1173)}</li>
    <li><strong>Embolia pulmonar:</strong> si el paciente está demasiado grave para trasladarlo a la TC, la ecocardiografía es especialmente útil. Se buscan el signo de McConnell (la parte media de la pared libre del ventrículo derecho no se mueve y el ápex es normal), un diámetro del ventrículo derecho &gt;30 mm en el eje largo paraesternal y un área del ventrículo derecho aumentada respecto al ventrículo izquierdo en la proyección apical de cuatro cámaras. El aplanamiento del tabique, con el ventrículo izquierdo en forma de D, sugiere una embolia masiva aguda. ${K8(1173)}</li>
    <li><strong>Neumotórax a tensión:</strong> la ecografía es más sensible que la exploración clínica para detectar el neumotórax. El signo de la orilla del mar, las líneas B, la cola de cometa y el pulso pulmonar indican que las dos pleuras están en contacto y descartan el neumotórax en la zona explorada. ${K8(1173)}</li>
    <li><strong>Hipovolemia grave:</strong> la reducción del volumen circulante es una de las causas no cardiacas de parada. La ecografía valora con rapidez la volemia y la respuesta a la fluidoterapia; recuerde que las medidas estáticas pueden confundir. ${K8(1173)}</li>
  </ul>
  <p>El detalle de las imágenes está en <a href="#/dersler/klinik/35b">Anestesia clínica 35b</a> y <a href="#/dersler/yogun/09">Cuidados intensivos 09</a>.</p>
  <div class="tbl-wrap"><table class="tbl">
    <thead><tr><th scope="col">Prueba</th><th scope="col">¿Qué busca?</th></tr></thead>
    <tbody>
      <tr><th scope="row">Laboratorio</th><td>Hemograma, electrolitos, lactato, gasometría arterial, enzimas cardiacas: tanto la causa como la lesión de órganos diana. En pacientes seleccionados, toxicología para cocaína y metanfetamina. La sobredosis de antidepresivos, sedantes y opioides puede desencadenar la parada con hipoxemia profunda. ${K8(1173)}</td></tr>
      <tr><th scope="row">ECG repetido</th><td>Isquemia y arritmia con riesgo de nueva parada. Además de la isquemia coronaria, la miocardiopatía y los trastornos de la conducción son causas principales. Busque trastornos primarios del ritmo (Brugada, QT largo congénito). Entre las causas adquiridas de prolongación del QTc están los fármacos, la hipotermia, las alteraciones electrolíticas y la bradicardia. ${K8(1173)}</td></tr>
      <tr><th scope="row">Radiografía de tórax</th><td>Su valor diagnóstico es menor, pero muestra con rapidez el neumotórax y la posición del tubo endotraqueal y del catéter central. Para el parénquima y el mediastino, valore la TC. ${K8(1173)}</td></tr>
      <tr><th scope="row">TC</th><td>Tórax: embolia pulmonar, aspiración, edema. Cerebro: hemorragia, isquemia extensa, edema. ${K8(1173)}</td></tr>
    </tbody>
  </table></div>
</section>

<section class="wrap blk ders-sec" id="rs05b-prognoz">
  <h2>Neuropronóstico: no se precipite al decidir y no se base en una sola prueba</h2>
  <p class="intro">Antes de decidir la retirada del soporte vital, K8 considera en conjunto la exploración, la electrofisiología y las pruebas de imagen. ${K8(1173)} Durante el TTM, el metabolismo de los sedantes y relajantes musculares puede enlentecerse. Un cerebro lesionado puede ser más sensible a los efectos depresores de los fármacos. Por eso una exploración temprana puede hacer que el paciente parezca peor de lo que está. ${K8(1173)}</p>
  ${sekil('prognoz', '¿En qué momento aporta información cada prueba?', `La tasa de falsos positivos (TFP) es la proporción de pacientes que se recuperarían y a los que se les atribuye por error un «mal resultado». Las tasas son estimaciones de estudios citados en K8. Un 0% no excluye la posibilidad de error. En el ejemplo, la parada y la RCE se muestran en el mismo punto de partida. Los tiempos de enfriamiento y recalentamiento son esquemáticos. ${K8('1172–1174')}`)}
  <ul>
    <li><strong>Si no se aplicó TTM:</strong> espere al menos 72 horas tras la RCE. ${K8('1172–1173')}</li>
    <li><strong>Si se aplicó TTM:</strong> para la valoración final, K8 recomienda esperar al menos 72 horas tras el fin del TTM. ${K8(1172)}</li>
    <li><strong>En la práctica,</strong> la mayoría de los clínicos completan la valoración final a los 5–7 días de la parada. ${K8(1173)}</li>
  </ul>
  ${sekil('yatak', 'Cuatro fuentes de información a la cabecera del paciente en coma')}
  <div class="tbl-wrap"><table class="tbl">
    <thead><tr><th scope="col">Indicador de mal resultado</th><th scope="col">Momento y condición</th><th scope="col">TFP</th></tr></thead>
    <tbody>
      <tr><th scope="row">Ausencia de reflejo pupilar a la luz</th><td>≥72 horas tras la parada, con o sin TTM. En la exploración clínica, este hallazgo tiene la TFP más baja</td><td>0–1% ${K8(1174)}</td></tr>
      <tr><th scope="row">Estatus mioclónico</th><td>Primeras 72 horas; sacudidas continuas y repetidas de más de 30 minutos</td><td>0% ${K8(1174)}</td></tr>
      <tr><th scope="row">EEG, con TTM</th><td>72 horas tras la parada, ausencia continua de reactividad a estímulos externos; patrón de brote-supresión que persiste tras el recalentamiento</td><td>0% ${K8(1174)}</td></tr>
      <tr><th scope="row">EEG, sin TTM</th><td>≥72 horas tras la parada, brote-supresión junto con otros hallazgos</td><td>0% ${K8(1174)}</td></tr>
      <tr><th scope="row">Estatus epiléptico</th><td>&gt;72 horas de duración, refractario y sin reactividad en el EEG</td><td>No se da tasa ${K8(1174)}</td></tr>
      <tr><th scope="row">PESS: ausencia bilateral de N20</th><td>24–72 horas tras la parada si no hubo TTM, o tras el recalentamiento si se aplicó enfriamiento</td><td>1% ${K8(1174)}</td></tr>
      <tr><th scope="row">TC cerebral</th><td>Sin TTM, primeras 2 horas: reducción marcada de la relación entre sustancia gris y sustancia blanca</td><td rowspan="2">Más alta que la de la exploración clínica, con intervalo de confianza amplio; solo junto con otros métodos ${K8(1174)}</td></tr>
      <tr><th scope="row">RM cerebral</th><td>Sin TTM, restricción de la difusión en los días 2–6 tras la parada ${K8(1174)}</td></tr>
    </tbody>
  </table></div>
  <ul>
    <li><strong>No confunda la mioclonía con el estatus mioclónico.</strong> La mioclonía aislada no es un indicador fiable de mal resultado. ${K8(1174)}</li>
    <li><strong>La ausencia del reflejo corneal y la postura en extensión</strong> también indican mal pronóstico. ${K8(1174)}</li>
    <li><strong>La historia de la parada se relaciona con el resultado:</strong> comorbilidad, ritmo inicial, tiempos sin flujo (parada) y de bajo flujo (RCP), y calidad de las compresiones reflejada por la ETCO₂. ${K8('1173–1174')}</li>
    <li><strong>El punto débil del EEG</strong> es que la terminología no está estandarizada; aun así, se usa mucho para el pronóstico y el diagnóstico de crisis. ${K8(1174)}</li>
    <li><strong>Marcadores de laboratorio:</strong> el libro comenta los marcadores en sangre y en líquido cefalorraquídeo, pero no los recomienda para el pronóstico. ${K8('1173–1174')}</li>
  </ul>
  <div class="note plain"><b>Nota del Atlas.</b> <a href="#/dersler/literatur/02">ERC–ESICM 2025</a> recomienda prevenir la fiebre durante 36–72 horas en el coma, con un objetivo de ≤37,5 °C. Una vez descartados los factores de confusión, a partir de las 72 horas se buscan al menos dos hallazgos concordantes de mal pronóstico (por ejemplo, NSE &gt;60 µg/L a las 48 o 72 horas y ausencia bilateral de N20 a partir de las 24 horas), y también se valoran los indicadores de buen resultado.</div>
</section>

<section class="wrap blk ders-sec" id="rs05b-p1">
  <h2>Part I · Práctica de MTF (enunciados múltiples de verdadero o falso)</h2>
  <p class="intro">Valore cada enunciado por separado; en una pregunta puede haber más de una respuesta verdadera.</p>
  <div data-viz="mtf" data-q="rs05b-1"></div>
  <div data-viz="mtf" data-q="rs05b-2"></div>
  <div data-viz="mtf" data-q="rs05b-3"></div>
</section>

<section class="wrap blk ders-sec" id="rs05b-p2">
  <h2>Part II · SOE · Coma tras la parada cardiaca</h2>
  <div class="card soe-soru">
    <h3>Pregunta inicial</h3>
    <p>Un varón de 58 años sufre una parada cardiaca en su domicilio ante testigos; el ritmo inicial era FV. Recupera la circulación espontánea, llega a urgencias intubado y no responde a órdenes verbales. El ECG de 12 derivaciones muestra elevación del ST. ¿Qué hace durante la primera hora? Cuando al tercer día la familia pregunta «¿despertará?», ¿qué responde?</p>
  </div>
  <h3>Esquema de respuesta</h3>
  <ol class="iskelet">
    <li><strong>Causa:</strong> es probable una etiología cardiaca. Repito el ECG, solicito gasometría, electrolitos, lactato y enzimas cardiacas, y busco con ecografía a pie de cama taponamiento, embolia y alteraciones de la motilidad parietal. ${K8('1167, 1173')}</li>
    <li><strong>Reperfusión:</strong> como hay elevación del ST, solicito la angiografía coronaria de forma urgente; el coma no es un impedimento. ${K8(1168)}</li>
    <li><strong>Ventilación:</strong> con una medición fiable, ajusto la FiO₂ para evitar la hiperoxia; PaCO₂ 35–45 mmHg. Si aparece un SDRA, aplico un volumen corriente bajo. ${K8(1172)}</li>
    <li><strong>Temperatura:</strong> según el libro, 32–36 °C durante al menos 24 h y después prevengo la fiebre. ${K8(1172)} Comparo el objetivo actual de prevención de la fiebre con <a href="#/dersler/literatur/02">ERC–ESICM 2025</a>.</li>
    <li><strong>Glucosa y ritmo:</strong> monitorizo la glucemia y evito tanto los valores excesivamente altos como la hipoglucemia. ${K8(1172)} Trato la arritmia recurrente junto con su causa. ${K8(1173)}</li>
    <li><strong>Tercer día:</strong> no hablo con certeza basándome en un solo hallazgo. Si se aplicó TTM, el pronóstico se valora al menos 72 horas después del fin del TTM y una vez descartado el efecto de la sedación. ${K8('1172–1173')}</li>
    <li><strong>Valoración multimodal:</strong> interpreto en conjunto el reflejo pupilar, el estatus mioclónico, el EEG, la N20 de los PESS y las pruebas de imagen. ${K8(1174)}</li>
  </ol>
  <div class="note"><b>Dibuje/Explique.</b> En una línea temporal horizontal, sitúe la RCE, las horas 24 y 72 y los días 5–7. Debajo, dibuje el intervalo en el que es válida cada prueba; con una segunda línea, muestre que en el paciente con TTM las 72 horas se cuentan desde el fin del TTM. ${K8('1172–1174')}</div>
  <div class="note plain"><b>Posibles preguntas adicionales.</b> Si no hubiera elevación del ST, ¿cuándo solicitaría la angiografía? ${K8(1168)} ¿Por qué no se administra suero salino frío en el lugar del suceso? ${K8(1172)} ¿Cómo distingue la mioclonía del estatus mioclónico? ${K8(1174)} ¿Por qué la atropina no actúa en la bradicardia de un paciente con trasplante cardiaco? ${K8(1166)} ¿Con qué dosis empieza la naloxona en una sobredosis de opioides? ${K8(1164)}</div>
</section>

<section class="wrap blk ders-sec" id="rs05b-ozet">
  <h2>Resumen</h2>
  <ul class="ozet">
    <li>En el paciente con sobredosis de opioides, con pulso pero sin respiración, la naloxona se inicia con 0,04–0,4 mg; el criterio es la respiración, no el despertar completo. ${K8(1164)}</li>
    <li>En el ictus, los objetivos son estabilización a los 10 minutos, exploración neurológica a los 25, interpretación de la TC a los 45 y decisión sobre la fibrinólisis a los 60. ${K8(1165)}</li>
    <li>No se fíe de la atropina en el Mobitz II, el bloqueo completo y el corazón trasplantado; utilice un marcapasos o un β-agonista como tratamiento puente. ${K8(1166)}</li>
    <li>En la TV polimorfa no se sincroniza la descarga. En la TV se elige un solo antiarrítmico. ${K8('1166–1167')}</li>
    <li>En la parada extrahospitalaria con sospecha de causa cardiaca, la elevación del ST exige angiografía urgente; la ausencia de elevación del ST no descarta una lesión coronaria. ${K8(1168)}</li>
    <li>La hiperoxia, la hipocapnia, la hipercapnia, la hiperglucemia y la hipoglucemia son, cada una por separado, un riesgo para el cerebro. ${K8(1172)}</li>
    <li>El pronóstico se establece con varias pruebas, como mínimo 72 horas después de la parada o, si se aplicó TTM, 72 horas después de finalizarlo. ${K8('1172–1174')}</li>
  </ul>
  <div data-viz="tamam" data-modul="resus" data-bolum="05b"></div>
  <nav class="ders-gec" aria-label="Entre lecciones">
    <a href="#/dersler/resus/05a">← Monitorización fisiológica de la RCP de alta calidad (ETCO₂, PPC), manejo de la parada en el paciente con DAVI y RCPE (ECMO-RCP)</a>
    <a href="#/dersler/resus/05c">Siguiente: Reanimación pediátrica (SVB/SVA), cuerpo extraño, ahogamiento y diferencias entre las guías de SVA y soporte vital pediátrico del ERC →</a>
  </nav>
</section>`
  };

  const soru = (no, kok, kaynak, onermeler) => ({ no, kok, kaynak, kagit: 'Paper B · Reanimación', onermeler });

  VERI.sorular['rs05b-1'] = soru(1, '¿Cuáles de las siguientes afirmaciones sobre los algoritmos de sobredosis de opioides e ictus agudo citados por K8 son verdaderas?', '[[K8 C2 s. 1164–1165]]', [
    { t: 'En el paciente con dependencia de opioides, la dosis inicial empírica recomendada de naloxona es de 2 mg IV.', d: false, n: 'Falso. La dosis inicial es de 0,04–0,4 mg IV/IM; solo se sube a 2 mg si la primera respuesta es insuficiente [[K8 C2 s. 1164]].' },
    { t: 'En el algoritmo de ictus de la AHA, el objetivo es completar la valoración general urgente y la estabilización en los 10 minutos posteriores a la llegada a urgencias.', d: true, n: 'Verdadero. Los objetivos son 25 minutos para la valoración neurológica, 45 para la interpretación de la TC y 60 para la decisión sobre la fibrinólisis [[K8 C2 s. 1165]].' },
    { t: 'En el paciente tratado con tPA se inicia tratamiento antiagregante en las primeras 24 horas para evitar una nueva trombosis.', d: false, n: 'Falso. Tras el tPA no se administran anticoagulantes ni antiagregantes durante 24 horas [[K8 C2 s. 1165]].' },
    { t: 'En el paciente sin hemorragia en la TC pero que no es apto para fibrinolíticos, el algoritmo recomienda aspirina.', d: true, n: 'Verdadero. En el paciente que no es candidato se administra aspirina y se inicia la vía del ictus [[K8 C2 s. 1165]].' },
    { t: 'El reanimador lego formado puede administrar naloxona intranasal al paciente sin respuesta, con pulso pero sin respiración, y con sospecha de dependencia de opioides.', d: true, n: 'Verdadero. La guía AHA 2015 recomienda la naloxona IM o intranasal además de la atención estándar [[K8 C2 s. 1164]].' }
  ]);

  VERI.sorular['rs05b-2'] = soru(2, '¿Cuáles de las siguientes afirmaciones sobre el tratamiento de las arritmias en el adulto con pulso son verdaderas?', '[[K8 C2 s. 1165–1166, 1169]]', [
    { t: 'La ineficacia de la atropina en la bradicardia de un paciente con trasplante cardiaco se debe a que el corazón trasplantado carece de inervación vagal.', d: true, n: 'Verdadero. La atropina actúa suprimiendo el efecto vagal; en el corazón denervado no hay efecto que suprimir [[K8 C2 s. 1166]].' },
    { t: 'El bloqueo de Mobitz tipo I suele localizarse en el sistema His–Purkinje y conlleva riesgo de progresar a bloqueo completo.', d: false, n: 'Falso. Esta descripción corresponde al Mobitz tipo II; en el tipo I el bloqueo está en el nodo AV y a menudo es transitorio [[K8 C2 s. 1165]].' },
    { t: 'En la taquicardia ventricular polimórfica con pulso se aplica una descarga sincronizada de 100 J.', d: false, n: 'Falso. La TV polimorfa se trata como la FV, con una descarga de alta energía no sincronizada [[K8 C2 s. 1166]].' },
    { t: 'En la fibrilación auricular con preexcitación, el diltiazem es una opción adecuada para el control de la frecuencia.', d: false, n: 'Falso. El diltiazem y el verapamilo no se usan en la FA con preexcitación; en la tabla, para este ritmo figura la procainamida [[K8 C2 s. 1169]].' },
    { t: 'La estimulación auricular transesofágica es ineficaz en el bloqueo cardiaco completo.', d: true, n: 'Verdadero. Solo estimula las aurículas; si no hay conducción AV, el estímulo no pasa al ventrículo [[K8 C2 s. 1166]].' }
  ]);

  VERI.sorular['rs05b-3'] = soru(3, '¿Cuáles de las siguientes afirmaciones sobre los cuidados tras la recuperación de la circulación espontánea y el pronóstico neurológico son verdaderas según K8?', '[[K8 C2 s. 1168, 1170, 1172, 1174]]', [
    { t: 'La ausencia del reflejo pupilar a la luz a las 72 horas de la parada o después predice un mal resultado con una tasa de falsos positivos del 0–1%.', d: true, n: 'Verdadero. Entre los hallazgos de la exploración clínica, esta es la tasa de falsos positivos más baja [[K8 C2 s. 1174]].' },
    { t: 'Cada descenso de 1 °C de la temperatura cerebral reduce un 6% la tasa metabólica cerebral.', d: true, n: 'Verdadero. Parte del efecto protector de la hipotermia se atribuye a esta reducción [[K8 C2 s. 1170]].' },
    { t: 'Cualquier mioclonía observada en las primeras 72 horas tras la parada es un indicador fiable de mal resultado neurológico.', d: false, n: 'Falso. Solo el estatus mioclónico continuo de más de 30 minutos tiene este valor pronóstico [[K8 C2 s. 1174]].' },
    { t: 'En el estudio RINSE, el líquido IV frío prehospitalario aumentó la frecuencia de edema pulmonar en las primeras 24 horas tras la RCE.', d: true, n: 'Verdadero. Como tampoco mejoró el resultado, no se recomienda el suero salino frío prehospitalario [[K8 C2 s. 1172]].' },
    { t: 'En la parada extrahospitalaria con sospecha de causa cardiaca y elevación del ST, se recomienda la angiografía coronaria urgente aunque el paciente esté en coma.', d: true, n: 'Verdadero. La decisión se toma con independencia del estado de conciencia [[K8 C2 s. 1168]].' }
  ]);
})();
