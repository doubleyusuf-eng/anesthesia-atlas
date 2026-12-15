VERI.sorular = VERI.sorular || {};
(function () {
  'use strict';

  const K8 = (s) => `[[K8 C2 s. ${s}]]`;
  const sekil = (id, baslik, alt = '') =>
    `<div class="viz"><div class="viz-head"><h3>${baslik}</h3></div><div data-viz="kl30b_${id}"></div><p class="viz-cap" aria-live="polite"></p>${alt ? `<p class="viz-foot">${alt}</p>` : ''}</div>`;

  const NAV = [
    ['preop', 'Evaluación preoperatoria'],
    ['havayolu', 'Posición y vía aérea'],
    ['apne', 'Tiempo de apnea segura'],
    ['ventilasyon', 'PEEP, reclutamiento, extubación'],
    ['ilac', 'Dosis del fármaco: ¿qué peso?'],
    ['rejyonal', 'Aspiración, anestesia regional, monitorización'],
    ['postop', 'Mesa, líquidos, posoperatorio'],
    ['reop', 'Complicaciones y reintervención'],
    ['gec', 'Fase tardía y otras cirugías'],
    ['p1', 'Part I'],
    ['p2', 'Part II'],
    ['ozet', 'Resumen']
  ];

  SAYFALAR['dersler/klinik/30b'] = {
    grup: 'dersler',
    eyebrow: 'Anestesia clínica · Capítulo 30 · Lección 30b · suplemento de Miller',
    baslik: 'Manejo anestésico en la obesidad y la cirugía bariátrica, dosificación de fármacos y complicaciones',
    lede: `En el paciente obeso, la saturación de oxígeno puede caer rápidamente durante la apnea. ${K8(362)} Esta lección explica qué posición y qué presión prolongan el tiempo hasta la desaturación, qué peso se usa para dosificar cada fármaco y por qué la reintervención tras un bypass gástrico en Y de Roux plantea un riesgo particular de aspiración. ${K8('360–367')}`,
    html: `
<nav class="wrap ders-nav" aria-label="En esta lección">${NAV.map(([id, ad], i) => `<button type="button" data-scroll="kl30b-${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="kl30b-preop">
  <h2>Evaluación preoperatoria: dos señales de alerta para la inducción</h2>
  <p class="intro">En el estudio del sueño, un índice de apnea-hipopnea (IAH) superior a 30 sugiere una desaturación rápida y grave, y una presión positiva continua en la vía aérea (CPAP) superior a 10 sugiere una posible dificultad de ventilación con mascarilla. ${K8(360)}</p>
  ${sekil('uyku', '¿Qué dice el estudio del sueño sobre la inducción?', `Los umbrales (IAH 30, CPAP 10) proceden de la fuente ${K8(360)}; el corte de la vía aérea es esquemático.`)}
  <p>La cirugía bariátrica es el mejor tratamiento a largo plazo disponible para la obesidad mórbida. ${K8(360)} Sin embargo, como pueden estar afectados varios órganos y sistemas, toda intervención bariátrica conlleva un riesgo importante de morbilidad y mortalidad. ${K8(360)} La clasificación del riesgo preoperatorio sirve para identificar al paciente de alto riesgo; aun así, todo el periodo perioperatorio se planifica con detalle. ${K8(360)} Con una evaluación, una preparación y un manejo perioperatorio adecuados, incluso con enfermedad arterial coronaria (EAC) conocida, la morbilidad y la mortalidad son comparables a las de los pacientes sin EAC. ${K8(360)}</p>
  <div class="cols">
    <div class="card"><h3>Interrogue y explore</h3><ul>
      <li>Hipertensión, diabetes, insuficiencia cardiaca, síndrome de hipoventilación por obesidad ${K8(360)}</li>
      <li>Evolución del peso, cirugías previas y sus resultados; dificultades en la vía aérea y el acceso vascular, necesidad de cuidados intensivos ${K8(360)}</li>
      <li>La dispepsia puede sugerir infección por <i>Helicobacter pylori</i>. ${K8(361)} Si se detecta la infección, se aplica el tratamiento estándar. ${K8(361)}</li>
    </ul></div>
    <div class="card"><h3>Pruebas de laboratorio recomendadas</h3><ul>
      <li>Glucemia en ayunas, perfil lipídico ${K8(360)}</li>
      <li>Pruebas séricas de función renal y hepática ${K8(360)}</li>
      <li>Hemograma completo, ferritina, vitamina B12 ${K8(360)}</li>
      <li>Tirotropina, 25-hidroxivitamina D ${K8(360)}</li>
    </ul></div>
  </div>
  <p><b>Apnea obstructiva del sueño (AOS).</b> Su efecto sobre el riesgo perioperatorio es discutido; aun así, a la mayoría de los pacientes se les hace un cribado con oximetría nocturna, polisomnografía o ambas. ${K8(361)} Si se recomienda CPAP, se anima al paciente a iniciar el tratamiento en casa y a mantenerlo durante todo el periodo perioperatorio. ${K8(361)} La ASA y la Sociedad de Anestesia y Medicina del Sueño han publicado recomendaciones basadas en la literatura y en la opinión de expertos para pacientes diagnosticados y para pacientes no diagnosticados pero de riesgo. ${K8(361)} En la AOS, las enfermedades asociadas pueden agravar los efectos respiratorios adversos de los anestésicos. ${K8(361)} La información sobre el riesgo de cada agente anestésico se basa en casos clínicos; pocos estudios evalúan cuál es el manejo óptimo. ${K8(361)} No hay evidencia de alto nivel que aclare qué pacientes son aptos para cirugía ambulatoria, cuándo conviene el ingreso de una noche, cómo usar los opioides y los AINE o cómo influyen el perímetro cervical y el abordaje quirúrgico en el resultado. ${K8(361)} Para las herramientas de cribado y la selección ambulatoria, consulte la <a href="#/dersler/klinik/21a">Lección 21a</a>.</p>
  <p><b>Hígado.</b> La disfunción es frecuente, sobre todo la enfermedad por hígado graso no alcohólico; la extensión de la hepatopatía influye tanto en el riesgo perioperatorio como en el resultado. ${K8(361)}</p>
  <div class="card"><h3>Situaciones que pueden considerarse contraindicación de la cirugía bariátrica ${K8(361)}</h3><ul>
    <li>Hipertensión portal y hepatopatía cirrótica ${K8(361)}</li>
    <li>EAC inestable; AOS grave no controlada ${K8(361)}</li>
    <li>Trastorno psiquiátrico no controlado; discapacidad intelectual (CI &lt; 60); incapacidad para comprender la intervención ${K8(361)}</li>
    <li>Indicios de que el paciente podría no ser capaz de cumplir las restricciones posoperatorias; drogodependencia activa ${K8(361)}</li>
    <li>Cáncer con baja expectativa de supervivencia a 5 años ${K8(361)}</li>
  </ul><p>En la mayoría de los casos, el manejo de las enfermedades asociadas antes de la cirugía puede reducir un riesgo muy alto a un nivel aceptable. ${K8(361)}</p></div>
</section>

<section class="wrap blk ders-sec" id="kl30b-havayolu">
  <h2>Posición y vía aérea: primero la rampa, después el laringoscopio</h2>
  <p class="intro">En el paciente obeso, la posición para la laringoscopia es la más importante de todas las cuestiones posturales: en la rampa, la oreja queda en el mismo plano horizontal que el esternón. ${K8('361–362')}</p>
  ${sekil('pozisyon', 'Rampa y puntos de presión', `Rampa y puntos de presión ${K8('361–363')}, mesa y soportes ${K8(365)}.`)}
  <p>Puede usarse un dispositivo de posicionamiento ya preparado o hacerse la rampa con mantas y sábanas. ${K8(362)} La rampa puede facilitar la intubación con laringoscopia directa. ${K8(362)} La comparación entre la posición de olfateo, la cabeza neutra y la rampa está en la <a href="#/dersler/klinik/02a">Lección 02a</a>.</p>
  <h3>¿Qué predice la intubación difícil?</h3>
  <p>La dificultad suele atribuirse a un cuello corto y grueso, una lengua grande y un exceso de tejido blando en la faringe. ${K8(361)} Sin embargo, la obesidad mórbida no siempre significa laringoscopia difícil. ${K8(361)} En los estudios varían tanto las posiciones como los hallazgos. ${K8('361–362')}</p>
  <div class="tbl-wrap"><table class="tbl"><caption>Estudios sobre laringoscopia e intubación difíciles en la obesidad</caption>
    <thead><tr><th scope="col">Estudio y posición</th><th scope="col">Hallazgo</th></tr></thead>
    <tbody>
      <tr><td>Mejor posición de olfateo, independientemente del IMC</td><td>La clase de Mallampati orofaríngea y el IMC pueden predecir la laringoscopia difícil. ${K8(361)}</td></tr>
      <tr><td>Solo obesos; con soporte bajo los hombros, cabeza elevada y cuello en extensión</td><td>El IMC no se relacionó con la intubación difícil; un Mallampati alto predijo «posibles problemas», aunque 99 de 100 pacientes se intubaron con laringoscopia directa. ${K8(361)}</td></tr>
      <tr><td>Delgados y obesos; en posición semisentada a 30°, cabeza en posición de olfateo</td><td>En los obesos, el único factor de riesgo independiente fue Mallampati III–IV (especificidad 62%, valor predictivo positivo 29%). Según los autores, la intubación es más difícil en el obeso. ${K8(362)}</td></tr>
      <tr><td>Medición ecográfica de la distancia entre la piel y la cara anterior de la tráquea a la altura de las cuerdas vocales en posición de olfateo</td><td>Solo se relacionaron el exceso de tejido blando pretraqueal y el perímetro del cuello. ${K8(362)} La distancia tiromentoniana, la apertura bucal, la movilidad del cuello, el Mallampati y la AOS no se relacionaron. ${K8(362)}</td></tr>
      <tr><td>Metaanálisis de 35 estudios; sin patología de la vía aérea</td><td>La intubación difícil es tres veces más frecuente en obesos; una posición inadecuada podría explicarlo. ${K8(362)}</td></tr>
      <tr><td>Comparación de rampa y olfateo en la obesidad mórbida</td><td>La visión laríngea es significativamente mejor en la rampa. ${K8(362)}</td></tr>
      <tr><td>Obeso mórbido; rampa</td><td>Se relacionaron Mallampati III–IV y el sexo masculino. ${K8(362)} La AOS, el perímetro del cuello y el IMC no se relacionaron. ${K8(362)}</td></tr>
    </tbody></table></div>
  <p>En todo paciente se buscan apertura bucal limitada, dientes grandes y prominentes, movilidad cervical limitada y retrognatia. ${K8(362)} En la cirugía bariátrica, la videolaringoscopia muestra mejor la glotis que la laringoscopia directa y acorta el tiempo de intubación. ${K8(362)}</p>
  <p><b>En caso de duda, laringoscopia con el paciente despierto.</b> Se realiza laringoscopia directa con sedación moderada y anestesia tópica. ${K8(362)} Según la visión laringoscópica, se pasa a la intubación bajo anestesia general o a la intubación con fibroscopio con el paciente despierto y sedado. ${K8(362)} El equipo de vía aérea de urgencia, incluidos la mascarilla laríngea y el fibrobroncoscopio, permanece preparado. ${K8(362)}</p>
  <h3>Posición quirúrgica y presión</h3>
  <p>No hay estudios basados en la evidencia que muestren que las complicaciones posturales sean más frecuentes en los obesos; aun así, es razonable extremar el cuidado. ${K8(361)}</p>
  <ul>
    <li><b>Decúbito supino:</b> incluso la presión sobre los músculos glúteos puede causar rabdomiólisis, insuficiencia renal y muerte. ${K8(361)}</li>
    <li><b>Decúbito prono:</b> los almohadillados de gel y los rodillos pueden soportar una carga excesiva. ${K8(361)} Deben revisarse los puntos de presión. ${K8(361)} Puede aparecer daño cutáneo incluso en zonas bien apoyadas; en una cirugía larga pueden desarrollarse necrosis tisular e infección. ${K8(361)}</li>
    <li><b>Decúbito lateral:</b> es difícil proteger de la presión la cadera que queda debajo. ${K8(361)} Por el exceso de tejido en la axila, puede que no se pueda colocar un rodillo axilar o que no haga falta. ${K8(361)}</li>
    <li><b>Litotomía:</b> los soportes estándar para los pies pueden no aguantar el peso de la pierna. ${K8(361)} Para reducir el riesgo de lesión por presión y de síndrome compartimental, las piernas deben permanecer suspendidas el menor tiempo posible. ${K8(361)}</li>
  </ul>
</section>

<section class="wrap blk ders-sec" id="kl30b-apne">
  <h2>Tiempo de apnea segura: efecto de la posición y de la presión</h2>
  <p class="intro">Tras la desnitrogenación con oxígeno al 100%, la SpO₂ desciende al 90% en menos de 3 minutos en el paciente obeso; en el paciente con IMC normal tarda 6 minutos. ${K8(362)}</p>
  ${sekil('apne', '¿Cuándo desciende la SpO₂ hasta el umbral?', `Los criterios de valoración y la administración de oxígeno pueden diferir entre estudios; los tiempos solo se comparan dentro del mismo estudio. ${K8('362–363')}`)}
  <p>¿Por qué es tan rápido? Están reducidos la capacidad vital, la capacidad inspiratoria, el volumen de reserva espiratoria y la capacidad residual funcional (CRF). ${K8(362)} En decúbito supino y en decúbito, la capacidad de cierre se aproxima al intervalo de volúmenes pulmonares de la respiración corriente o se sitúa dentro de él. ${K8(362)} La distensibilidad (compliancia) tanto del pulmón como del sistema respiratorio es baja. ${K8(362)} La mecánica básica se trata en <a href="#/dersler/fizyoloji/86">Fisiología 86</a>. Si se toman las medidas adecuadas, la AOS no aumenta por sí sola el riesgo de desaturación en la inducción. ${K8(362)}</p>
  <div class="tbl-wrap"><table class="tbl"><caption>En la preoxigenación, ¿qué se probó y qué cambió?</caption>
    <thead><tr><th scope="col">Intervención</th><th scope="col">Resultado</th></tr></thead>
    <tbody>
      <tr><td>CPAP de 10 cmH₂O en la preoxigenación en decúbito supino</td><td>PaO₂ más alta tras la intubación, menos atelectasia ${K8(362)}</td></tr>
      <tr><td>CPAP en la preoxigenación + PEEP con mascarilla y ventilación mecánica tras la inducción</td><td>La apnea sin hipoxemia se alarga de 2 a 3 minutos ${K8(362)}</td></tr>
      <tr><td>Decúbito supino, 3 minutos con CPAP de 7,5 cmH₂O</td><td>No cambia el tiempo en que la SpO₂ desciende al 90% ${K8(362)}</td></tr>
      <tr><td>Sin presión positiva, cabeza elevada 25° (espalda en rampa)</td><td>Se alarga el tiempo hasta el 92%; la PaO₂ justo antes de la inducción es más alta ${K8(362)}</td></tr>
      <tr><td>Tras la intubación, 5 minutos de oxígeno al 50% y aire al 50%, y después se desconecta el circuito</td><td>El descenso al 92% tarda 2 minutos en decúbito supino; con la espalda elevada 30°, 30 segundos más; con Trendelenburg inverso de 30°, 1 minuto más ${K8(363)}</td></tr>
    </tbody></table></div>
  <p>El Trendelenburg inverso de 30° reduce además la diferencia alveoloarterial (A–a) de oxígeno y las presiones pico y meseta, y aumenta la distensibilidad respiratoria total. ${K8(363)} La alteración del intercambio gaseoso se asocia a la relación cintura–cadera y es más probable en los varones obesos mórbidos que en las mujeres. ${K8(362)}</p>
  <div class="card"><h3>Secuencia en el centro de los autores del capítulo ${K8(363)}</h3><ol>
    <li>Antes de la preoxigenación, rampa con el tórax inclinado 25–30°; si es necesario, después Trendelenburg inverso ${K8(363)}</li>
    <li>Oxígeno al 100% durante 3–5 minutos con presión positiva ${K8(363)}</li>
    <li>En el paciente que usa CPAP en casa, CPAP con mascarilla o presión de soporte, al nivel de presión domiciliario; en los demás, CPAP de 8–10 cmH₂O ${K8(363)}</li>
    <li>Tras la inducción, PEEP de 8–10 cmH₂O; atención a la hipotensión ${K8(363)}</li>
  </ol><p>Cuando se escribió el capítulo, los autores señalaban que no había ninguna guía publicada específica para mantener la oxigenación y la mecánica respiratoria en este grupo de pacientes. ${K8(363)}</p></div>
</section>

<section class="wrap blk ders-sec" id="kl30b-ventilasyon">
  <h2>Mantenimiento y extubación: primero abrir, después mantener abierto con PEEP</h2>
  <p class="intro">Durante la anestesia, las unidades de intercambio gaseoso pueden volver a cerrarse; aplicar PEEP tras una maniobra de reclutamiento es mejor que aplicar cualquiera de las dos por separado. ${K8('362–363')}</p>
  ${sekil('peep', 'Alvéolo durante el neumoperitoneo: abrirlo y mantenerlo abierto', `Las presiones proceden de la fuente ${K8(363)}; el dibujo de los alvéolos y del diafragma es esquemático.`)}
  <ul>
    <li><b>Aumentar el volumen corriente no es la solución:</b> el aumento escalonado de 13 a 22 mL/kg no mejora el intercambio gaseoso y eleva la presión de la vía aérea. ${K8(363)}</li>
    <li><b>PEEP de 10 cmH₂O:</b> bajo bloqueo neuromuscular, el beneficio en la mecánica respiratoria, la PaO₂ y la diferencia A–a es más marcado en el obeso que en las personas con peso normal. ${K8(363)}</li>
    <li><b>Reclutamiento + PEEP:</b> insuflación continua de 10 segundos hasta 55 cmH₂O y después PEEP previenen la atelectasia y mejoran la oxigenación. ${K8(363)}</li>
    <li><b>La anestesia general</b> reduce la capacidad vital más en el paciente obeso que en el de peso normal. ${K8(363)}</li>
  </ul>
  <p><b>El neumoperitoneo</b> aumenta la resistencia pulmonar y reduce la distensibilidad dinámica. ${K8(363)} Durante el neumoperitoneo, cambiar la posición, el volumen corriente o la frecuencia respiratoria no modificó la diferencia A–a. ${K8(363)} En un estudio, el reclutamiento repetido a 50 cmH₂O seguido de una PEEP de 12 cmH₂O aumentó la PaO₂, pero causó hipotensión que requirió vasopresor. ${K8(363)} Una PEEP de 15 ± 1 cmH₂O, que conserva la CRF normal, también exigió expansores del volumen intravascular. ${K8(363)} Los efectos generales de la laparoscopia están en la <a href="#/dersler/klinik/05c">Lección 05c</a>.</p>
  <p>Usar PEEP junto con la rampa en la preoxigenación, la inducción y el mantenimiento reduce la diferencia A–a. ${K8(363)} La presión de soporte y la BiPAP con mascarilla también sirven para preservar la oxigenación y la mecánica respiratoria. ${K8(363)}</p>
  <h3>Orden de la extubación</h3>
  <ol>
    <li>Antes del despertar, coloque al paciente con la cabeza elevada. ${K8(363)}</li>
    <li>Revierta por completo el bloqueo neuromuscular. ${K8(363)}</li>
    <li>Cuando empiece la respiración espontánea, puede mantenerse con presión de soporte. ${K8(363)}</li>
    <li>Si la fuerza muscular es suficiente y el paciente está despierto y obedece órdenes, puede considerarse la extubación. ${K8(363)}</li>
    <li>Puede administrarse de inmediato presión de soporte o CPAP con mascarilla. ${K8(363)} La PEEP precoz y la ventilación no invasiva mejoran la función respiratoria hasta 24 horas después. ${K8(363)} En la recuperación se aplica CPAP, sobre todo en pacientes a los que se había recomendado CPAP por AOS. ${K8(363)}</li>
  </ol>
  <div class="note plain"><b>Nota del Atlas.</b> Para valorar la fuerza muscular, el libro describe la contracción tetánica sostenida o la elevación de la cabeza durante 5 segundos ${K8(363)}, pero estas pruebas no descartan un bloqueo residual. La recomendación actual es un cociente TOF ≥ 0,9 en el aductor del pulgar con monitorización cuantitativa.</div>
</section>

<section class="wrap blk ders-sec" id="kl30b-ilac">
  <h2>Dosis de fármacos: elija el peso correcto para cada fármaco</h2>
  <p class="intro">En Miller, el fármaco se dosifica según el peso corporal total (PCT) o ideal (PCI), en función de su liposolubilidad; la masa corporal magra (MCM) se considera aproximadamente el 120% del PCI. ${K8(364)}</p>
  ${sekil('doz', 'Selector del peso de dosificación', `Los pesos son ejemplos; MCM ≈ 1,2 × PCI y las correspondencias fármaco–peso proceden de la fuente. ${K8(364)}`)}
  <div class="tbl-wrap"><table class="tbl"><caption>Peso en el que se basa la dosis según Miller</caption>
    <thead><tr><th scope="col">Fármaco</th><th scope="col">Inicial</th><th scope="col">Mantenimiento o dosis adicional</th></tr></thead>
    <tbody>
      <tr><td>Propofol</td><td>PCI ${K8(364)}</td><td><b>PCT</b> ${K8(364)}</td></tr>
      <tr><td>Sufentanilo</td><td>PCT ${K8(364)}</td><td><b>PCI</b> ${K8(364)}</td></tr>
      <tr><td>Remifentanilo</td><td>PCI ${K8(364)}</td><td>No se da un peso aparte</td></tr>
      <tr><td>Vecuronio, rocuronio</td><td>PCI ${K8(364)}</td><td>Según la monitorización neuromuscular estrecha ${K8(364)}</td></tr>
      <tr><td>Sugammadex</td><td>PCI (farmacocinética similar a la del rocuronio; véase la nota siguiente) ${K8(364)}</td><td>—</td></tr>
      <tr><td>Midazolam, fentanilo, succinilcolina, cisatracurio</td><td>PCT ${K8(364)}</td><td>No se da un peso aparte</td></tr>
    </tbody></table></div>
  <div class="note plain"><b>Nota del Atlas.</b> El libro dosifica el sugammadex según el PCI ${K8(364)}, pero la ficha técnica indica calcular la dosis con el peso corporal real (total). Como calcular la dosis según el PCI puede dar lugar a una dosis insuficiente y a un bloqueo residual, la reversión debe confirmarse con monitorización cuantitativa.</div>
  <p><b>La lógica de la regla.</b> Antes se creía que el PCI podía sustituir al peso magro. ${K8(364)} En los fármacos hidrófilos, la MCM sirve para estimar el peso que se debe usar. ${K8(364)} El volumen de distribución de los fármacos lipófilos, sobre todo de las benzodiacepinas y los barbitúricos, cambia en la obesidad. ${K8(364)} La procainamida y el remifentanilo son la excepción: Miller no describe relación entre el volumen de distribución de estos fármacos y su lipofilia. ${K8(364)}</p>
  <p>El cálculo según el PCT puede dar una dosis mayor de benzodiacepina, fentanilo o sufentanilo. ${K8(364)} Por eso la dosis se ajusta al efecto clínico deseado. ${K8(364)} En cambio, para dormir al paciente basta menos propofol del que sugiere su peso real. ${K8(364)} La fuente de ciencias básicas recomienda el PCI o el peso magro para el bolo de midazolam y fentanilo; el trasfondo farmacocinético de la diferencia está en <a href="#/dersler/fizyoloji/86">Fisiología 86</a>. [[K1 s. 428]]</p>
  <ul>
    <li><b>La profundidad del bloqueo importa más que la elección del fármaco.</b> En la obesidad mórbida, el bloqueo completo mejora las condiciones quirúrgicas y facilita la ventilación mecánica. ${K8(364)}</li>
    <li><b>Respuesta exagerada en la AOS:</b> los opioides, el propofol y las benzodiacepinas pueden reducir el tono faríngeo y cerrar la vía aérea. ${K8(363)} Los agentes inhalatorios, sobre todo en niños con hipertrofia amigdalar, reducen la respuesta ventilatoria al CO₂. ${K8(363)}</li>
    <li><b>Datos pediátricos:</b> en la mitad de los niños intubados con respiración espontánea y antecedente de AOS apareció apnea con 0,5 µg/kg de fentanilo IV. ${K8('363–364')} Hasta que se demuestre lo contrario, se aplica la misma cautela al adulto obeso. ${K8('363–364')}</li>
    <li>Miller cita como ejemplo la <b>dexmedetomidina</b>, agonista α₂, para preservar la respiración. ${K8(364)} Volver más rápido a la respiración basal es una ventaja teórica. ${K8(364)}</li>
    <li><b>Agente volátil:</b> se elige según los coeficientes de partición sangre–gas y grasa–sangre. ${K8(364)} Algunos datos muestran que el despertar con desflurano es más rápido y constante que con sevoflurano y propofol; otros consideran la diferencia con el sevoflurano clínicamente irrelevante. ${K8(364)}</li>
    <li><b>Óxido nitroso:</b> pese a su aporte analgésico y su rápida eliminación, Miller prefiere evitarlo. ${K8(364)} En el obeso la necesidad de oxígeno es alta; la distensión intestinal, de importancia limitada en intervenciones cortas, puede dificultar la cirugía bariátrica laparoscópica y robótica. ${K8(364)}</li>
  </ul>
</section>

<section class="wrap blk ders-sec" id="kl30b-rejyonal">
  <h2>Aspiración, anestesia regional y monitorización: la decisión no depende del peso, sino de la afección asociada</h2>
  <p class="intro">La obesidad por sí sola ni aumenta el riesgo de aspiración ni exige monitorización invasiva; en cambio, el espacio epidural es más estrecho y el mismo fármaco se extiende más hacia arriba. ${K8(364)}</p>
  ${sekil('epidural', 'El mismo volumen epidural, un bloqueo más alto', `La anchura del espacio y el nivel de extensión son esquemáticos; la fuente no da cifras. ${K8(364)}`)}
  <h3>Aspiración</h3>
  <p>El volumen y el pH del contenido gástrico son iguales en el obeso en ayunas y en el obeso que bebió hasta 300 mL de líquido claro 2 horas antes de la anestesia. ${K8(364)} No se ha encontrado evidencia de que la constitución corporal prediga el reflujo durante la anestesia. ${K8(364)} En el diabético, en cambio, la distensión abdominal, la sensación de plenitud y el sexo femenino se asocian a vaciamiento gástrico retrasado. ${K8(364)}</p>
  <p>Si hay otra característica que aumente el riesgo, se considera la profilaxis con supresores de ácido (por ejemplo, un inhibidor de la bomba de protones); la inducción de secuencia rápida o la intubación con fibroscopio con el paciente despierto también son opciones. ${K8(364)}</p>
  <h3>Anestesia regional y analgesia epidural</h3>
  <ul>
    <li>La experiencia obstétrica muestra que la epidural y la espinal son seguras y viables en pacientes de gran superficie corporal. ${K8(364)}</li>
    <li>Colocar el catéter es difícil y el catéter puede salirse del espacio epidural. ${K8(364)} Puede hacer falta una aguja larga o una sonda de ecografía especial. ${K8(364)}</li>
    <li>Como aumenta la extensión cefálica, la dosis se ajusta con cuidado; un bloqueo alto causa en el obeso una dificultad respiratoria más grave. ${K8(364)} La reducción de la dosis por segmento está en la <a href="#/dersler/klinik/14c">Lección 14c</a>.</li>
    <li>Hay poca evidencia de que la analgesia epidural mejore el resultado global. ${K8(364)} Con la generalización de la laparoscopia, este tema ha perdido importancia. ${K8(364)} El beneficio más relevante es la menor reducción de la capacidad vital con epidural torácica en la laparotomía abierta. ${K8(364)}</li>
  </ul>
  <h3>Monitorización y acceso vascular</h3>
  <p>Las enfermedades asociadas pueden exigir monitorización invasiva. ${K8(364)} Como entre los candidatos a cirugía bariátrica son frecuentes las enfermedades asociadas múltiples, la proporción de monitorización invasiva es alta. ${K8(364)}</p>
  <div class="tbl-wrap"><table class="tbl"><caption>¿Qué se añade en cada situación?</caption>
    <thead><tr><th scope="col">Situación</th><th scope="col">Abordaje</th></tr></thead>
    <tbody>
      <tr><td>Sin enfermedad grave asociada</td><td>El bypass gástrico (BPG) puede hacerse con seguridad con monitorización rutinaria ${K8(364)}</td></tr>
      <tr><td>Enfermedad grave como hipertensión pulmonar y cor pulmonale, o síndrome de hipoventilación por obesidad</td><td>Puede hacer falta catéter de arteria pulmonar o ecocardiografía transesofágica ${K8(364)}</td></tr>
      <tr><td>Acceso venoso periférico difícil</td><td>Es una indicación frecuente de vía venosa central. ${K8(364)} La guía ecográfica facilita el procedimiento y puede reducir las complicaciones ${K8(364)}</td></tr>
      <tr><td>El manguito no se ajusta</td><td>Puede hacer falta un catéter arterial; los gases en sangre orientan la ventilación y la extubación ${K8(364)}</td></tr>
      <tr><td>Riesgo alto de trombosis venosa profunda y de embolia pulmonar</td><td>Miller señala que el filtro profiláctico de vena cava inferior (VCI) también se ha usado antes de la cirugía ${K8(364)} ${K8(366)}</td></tr>
    </tbody></table></div>
</section>

<section class="wrap blk ders-sec" id="kl30b-postop">
  <h2>Mesa, líquidos y cuidados posoperatorios: el oxígeno suplementario puede ocultar la hipoventilación</h2>
  <p class="intro">El oxígeno suplementario puede retrasar el diagnóstico de hipoventilación; por eso la capnometría es crítica en el obeso mórbido tras la cirugía. ${K8(365)}</p>
  ${sekil('monitor', 'Hipoventilación con oxígeno suplementario', `Las ondas y la tendencia son esquemáticas; la fuente no da cifras. ${K8(365)}`)}
  <h3>Quirófano y líquidos</h3>
  <ul>
    <li>La mesa debe soportar el peso del paciente. ${K8(365)} Una capacidad de carga insuficiente pone en peligro tanto al paciente como al equipo. ${K8(365)} Se puede mantener al paciente sujeto durante la sedación y el sueño; una almohadilla tipo saco de arena colocada debajo, junto con el cinturón, puede evitar que se deslice. ${K8(365)}</li>
    <li>Para mantener el brazo y el hombro en posición anatómica puede hacer falta un soporte adicional en el reposabrazos. ${K8(365)} Si los brazos se fijan a los lados, se usan soportes anchos y acolchados. ${K8(365)} El calor se conserva mejor con un calentador de aire forzado. ${K8(365)}</li>
    <li>La hipovolemia puede contribuir a un cuadro prerrenal prolongado y a la necrosis tubular aguda. ${K8(365)} Miller indica que pueden necesitarse más líquidos que en las personas de peso normal. ${K8(365)} En el ejemplo citado, incluso en una intervención de 2–3 horas pueden necesitarse 3–4 L de cristaloides. ${K8(365)}</li>
    <li>En datos retrospectivos de un solo centro, la insuficiencia renal aguda primaria posoperatoria es de aproximadamente el 2%. ${K8(365)} El riesgo aumenta con un IMC > 50 kg/m², una cirugía larga, antecedentes de enfermedad renal e hipotensión perioperatoria. ${K8(365)}</li>
  </ul>
  <h3>Analgesia</h3>
  <p>No se ha demostrado una clara superioridad de la analgesia intravenosa controlada por el paciente (PCA) sobre la epidural torácica ni viceversa. La técnica quirúrgica, abierta o laparoscópica, puede orientar la elección. ${K8(365)} El equipo de Miller prefiere la epidural en el BPG abierto, refiere un éxito de aproximadamente el 80% en el superobeso y recomienda probar la epidural antes de la inducción. ${K8(365)}</p>
  <p>En la mayoría de los pacientes, una opción razonable es infiltración de la herida + PCA con opioide + fármacos no opioides. ${K8(365)} El anestésico local puede administrarse de forma preventiva antes de la incisión. ${K8(365)} El paracetamol (oral, IV), los AINE, la ketamina en dosis bajas y la dexmedetomidina reducen la necesidad de opioides y sus efectos adversos. ${K8(365)}</p>
  <h3>Recuperación y planta</h3>
  <ul>
    <li><b>Respiración:</b> en el centro de los autores, cuidados de enfermería cualificados continuos en la misma unidad, CPAP o BiPAP el mayor tiempo posible, pulsioximetría y monitorización del CO₂ teleespiratorio. ${K8(365)}</li>
    <li><b>Señal de vía aérea difícil:</b> se marcan la pulsera, la cama, la historia y el registro electrónico. ${K8(365)} La nota que el anestesista deja en la habitación informa al equipo de reanimación de que la intubación fue difícil y de con qué método se aseguró la vía aérea. ${K8(365)}</li>
    <li><b>Náuseas y vómitos:</b> pueden retrasar el alta de la unidad de recuperación. ${K8(365)} La cirugía intraabdominal aumenta el riesgo y la manipulación gástrica también puede contribuir. ${K8(365)} La profilaxis multimodal con ondansetrón, dexametasona y, si no está contraindicado, parche de escopolamina tiene por objetivo evitar la aspiración y la dehiscencia de la herida y de la anastomosis. ${K8(365)}</li>
    <li><b>ERAS:</b> educación preoperatoria, ayuno corto, analgesia y antieméticos multimodales, evitar el exceso de líquidos, movilización y alimentación precoces, espirometría incentivada. ${K8(365)} En la gastrectomía en manga, la estancia mediana bajó de 2 días a 1, sin cambios en las complicaciones ni en los reingresos. ${K8(365)}</li>
  </ul>
</section>

<section class="wrap blk ders-sec" id="kl30b-reop">
  <h2>Complicaciones y reintervención: la bolsa sin píloro no puede detener el reflujo</h2>
  <p class="intro">Si tras un BPG en Y de Roux se obstruye el intestino delgado, el contenido puede refluir a la bolsa gástrica, porque entre ambos no hay un píloro que lo impida. ${K8(366)}</p>
  ${sekil('roux', 'Obstrucción tras un bypass gástrico en Y de Roux: de la bolsa a la aspiración, de la sonda a la línea de sutura', `La anatomía está simplificada. ${K8(366)}`)}
  <p>La cirugía bariátrica se considera segura; aun así, la reintervención durante el ingreso se relaciona estrechamente con el riesgo de muerte. ${K8(365)} La fuga intestinal también ha causado muchas muertes. ${K8(365)} Otros factores de riesgo son la edad avanzada, la obesidad extrema, la mala capacidad física, la insuficiencia cardiaca congestiva y la insuficiencia renal. ${K8(365)}</p>
  <div class="tbl-wrap"><table class="tbl"><caption>Cirugía laparoscópica y abierta</caption>
    <thead><tr><th scope="col">Resultado</th><th scope="col">Laparoscópica</th><th scope="col">Abierta</th></tr></thead>
    <tbody>
      <tr><td>Mortalidad hospitalaria (cirugía bariátrica)</td><td>0,17% ${K8(365)}</td><td>0,79% ${K8(365)}</td></tr>
      <tr><td>Morbilidad (BPG)</td><td>3,4% ${K8(365)}</td><td>7,4% ${K8(365)}</td></tr>
      <tr><td>Reintervención (BPG)</td><td>3,6% ${K8(365)}</td><td>4,9% ${K8(365)}</td></tr>
      <tr><td>Estancia media (BPG)</td><td>2 días ${K8(365)}</td><td>3 días ${K8(365)}</td></tr>
    </tbody></table></div>
  <p>La morbilidad hospitalaria se agrupa en cuatro conjuntos: herida, gastrointestinal, pulmonar y cardiovascular. ${K8(365)} La laparoscopia reduce claramente la tasa en cada conjunto. ${K8(365)}</p>
  <div class="cols">
    <div class="card"><h3>Complicaciones precoces ${K8(366)}</h3><ul>
      <li>Hemorragia, deshidratación ${K8(366)}</li><li>Infección, peritonitis, neumonía ${K8(366)}</li><li>Fuga de la anastomosis, perforación ${K8(366)}</li><li>Obstrucción intestinal ${K8(366)}</li><li>Trombosis venosa profunda, embolia pulmonar ${K8(366)}</li><li>Muerte ${K8(366)}</li>
    </ul></div>
    <div class="card"><h3>Complicaciones tardías ${K8(366)}</h3><ul>
      <li>Anorexia, problemas nutricionales, déficit de vitaminas liposolubles y de B12 ${K8(366)}</li><li>Colelitiasis, colecistitis, pancreatitis ${K8(366)}</li><li>Dilatación o estenosis de la bolsa, úlcera marginal ${K8(366)}</li><li>Reflujo gastroesofágico, disfagia ${K8(366)}</li><li>Hernia en el sitio quirúrgico, obstrucción del intestino delgado ${K8(366)}</li>
    </ul></div>
  </div>
  <div class="note plain"><b>Nota del Atlas.</b> El cuadro del libro cita la B12 entre los déficits de vitaminas liposolubles ${K8(366)}, pero la B12 es hidrosoluble.</div>
  <p><b>Las causas más frecuentes de reintervención</b> son la hemorragia intraabdominal, la fuga de la anastomosis, la dehiscencia de la línea de sutura, la obstrucción del intestino delgado y la infección profunda de la herida; en todas puede hacer falta una laparotomía con anestesia general. ${K8('365–366')} A pesar de la profilaxis de la trombosis, pueden aparecer trombosis venosa profunda o embolia, y puede hacer falta anestesia para colocar un filtro de vena cava. ${K8(366)} En la cirugía abierta de la obesidad, el riesgo de tromboembolia venosa es mayor en los varones, con edema de las extremidades inferiores y con hipertensión pulmonar. ${K8(366)}</p>
  <h3>Plan anestésico en la reintervención precoz</h3>
  <ol>
    <li><b>Revise el registro anestésico previo:</b> la posición y la técnica que funcionaron en la vía aérea. ${K8(366)}</li>
    <li><b>Busque hipovolemia:</b> pérdida de sangre, líquidos insuficientes, vasodilatación, pérdidas insensibles de líquidos por fiebre e infección. ${K8(366)}</li>
    <li><b>Tenga en cuenta la aspiración:</b> íleo posoperatorio, obstrucción del intestino delgado y ausencia de píloro entre la bolsa y el asa de Roux. ${K8(366)}</li>
    <li><b>Decida con el cirujano si se debe vaciar la bolsa:</b> en la obstrucción, una sonda nasogástrica u orogástrica colocada con cuidado justo antes de la inducción puede reducir la presión; puede romper una línea de sutura reciente pero intacta. ${K8(366)} La línea dehiscente puede repararse en la laparotomía y la sonda puede dejarse para drenaje. ${K8(366)}</li>
    <li><b>Prepárese para una ventilación prolongada:</b> la determinan la extensión de la cirugía, las necesidades de líquidos y sangre, la gravedad de la peritonitis, la sepsis y otros riesgos persistentes. ${K8(366)}</li>
    <li><b>Revise el plan analgésico:</b> las necesidades analgésicas pueden diferir de las de la primera intervención. ${K8(366)} En un paciente con hemodinámica suficientemente estable, puede colocarse un catéter epidural antes de la inducción; es especialmente valioso en el obeso sometido a laparotomía. ${K8(366)}</li>
  </ol>
</section>

<section class="wrap blk ders-sec" id="kl30b-gec">
  <h2>Fase tardía y otras cirugías: la obesidad deja huella incluso tras perder peso</h2>
  <p class="intro">En la malnutrición grave baja la albúmina y disminuye la fracción de fármaco unida a la albúmina; el régimen anestésico se plantea en consecuencia. ${K8(366)}</p>
  ${sekil('albumin', 'Fármaco libre cuando baja la albúmina', `El número de moléculas es esquemático. ${K8(366)}`)}
  <div class="cols">
    <div class="card"><h3>Malnutrición proteico-energética</h3><p>La pérdida de peso puede ser muy rápida o ir más allá del objetivo. ${K8(366)} Pueden aparecer esteatorrea, diarrea grave, hipoalbuminemia, marasmo, edema e hiperfagia. ${K8(366)} En un caso grave puede hacer falta nutrición enteral o parenteral, y revisión quirúrgica por pérdida excesiva de peso e hipoalbuminemia. ${K8(366)}</p></div>
    <div class="card"><h3>Complicaciones neurológicas</h3><p>Tras el BPG pueden aparecer polineuropatía, poliradiculoneuropatía, mielopatía, encefalopatía y neuropatía óptica. ${K8(366)} La más frecuente es la mielopatía, que aparece aproximadamente a los 10 años y se acompaña de déficit de B12 y de cobre. ${K8(366)} Estos pacientes pueden tener carencias nutricionales marcadas, pero no se ha descrito un perfil de déficit específico asociado a los demás cuadros neurológicos. ${K8(366)}</p></div>
  </div>
  <p>Los síntomas neurológicos no suelen exigir una nueva cirugía, pero se valoran como una enfermedad asociada nueva o adicional. ${K8(366)}</p>
  <p><b>El paciente que llega semanas o años después.</b> La estenosis o la úlcera de la anastomosis, la hernia ventral, la fístula gastrogástrica, el reflujo grave y la obstrucción del intestino delgado pueden exigir una nueva cirugía. ${K8(366)} El paciente también puede acudir para la resección de piel sobrante, una liposucción o el ajuste o la retirada de la banda gástrica. ${K8(366)} Revise el registro anestésico antiguo en cuanto a vía aérea y dolor. ${K8(366)} El peso perdido y la mejoría de la diabetes, de la hipertensión y de la AOS pueden cambiar mucho el plan. ${K8(366)}</p>
  <h3>Paciente obeso en cirugía no bariátrica</h3>
  <p>Hay pocos estudios sobre la morbilidad en este ámbito. ${K8('366–367')} En una serie de 6336 pacientes (Dindo y cols.), tras cirugía general electiva la frecuencia y la gravedad de las complicaciones, salvo la infección de la herida, no fueron distintas en los obesos; los tipos de complicación también fueron similares. ${K8(367)} Otros estudios también muestran que la infección de la herida aumenta en los obesos. ${K8(367)} Los factores de riesgo independientes fueron la gravedad de la cirugía y la cirugía abierta. ${K8(367)} En la cirugía ginecológica, ortopédica, cardiovascular, urológica y de trasplante hay estudios que describen un riesgo aumentado y otros que describen que no cambia. ${K8(367)} La idea de que el riesgo es alto puede deberse en parte a la percepción creada por las dificultades técnicas. ${K8(367)}</p>
  <p>Miller señala que, en los obesos mórbidos, la colecistectomía laparoscópica dura un 25% más que la abierta. ${K8(367)} Aun así, la frecuencia mucho menor de infecciones de la herida favorece la laparoscopia. ${K8(367)}</p>
</section>

<section class="wrap blk ders-sec" id="kl30b-p1">
  <h2>Part I · Práctica de MTF (varias afirmaciones de verdadero o falso)</h2>
  <p class="intro">Tres preguntas sobre vía aérea y oxigenación, dosis de fármacos e inducción, y posoperatorio y reintervención.</p>
  <div data-viz="mtf" data-q="kl30b-1"></div>
  <div data-viz="mtf" data-q="kl30b-2"></div>
  <div data-viz="mtf" data-q="kl30b-3"></div>
</section>

<section class="wrap blk ders-sec" id="kl30b-p2">
  <h2>Part II · SOE 3 · Anestesia clínica</h2>
  <div class="card soe-soru">
    <h3>Pregunta inicial</h3>
    <p>Evalúe a un paciente que, poco después de un bypass gástrico en Y de Roux, necesita una nueva laparotomía por obstrucción del intestino delgado. ${K8(366)} Explique su manejo anestésico.</p>
  </div>
  <h3>Esquema de respuesta</h3>
  <ol class="iskelet">
    <li><strong>Evaluación rápida:</strong> posición y técnica de la vía aérea en el registro anestésico previo; hipovolemia (hemorragia, líquidos insuficientes, fiebre, vasodilatación) y sepsis. ${K8(366)} Una presión positiva continua en la vía aérea (CPAP) superior a 10 significa posible dificultad de ventilación con mascarilla. ${K8(360)}</li>
    <li><strong>Aspiración:</strong> el íleo, la obstrucción y la ausencia de píloro a la salida de la bolsa aumentan el riesgo. ${K8(366)} Comento con el cirujano la descompresión de la bolsa antes de la inducción, junto con el riesgo para la línea de sutura. ${K8(366)} Considero la inducción de secuencia rápida o la intubación con fibroscopio con el paciente despierto. ${K8(364)}</li>
    <li><strong>Posición y preoxigenación:</strong> tórax inclinado 25–30°, rampa con la oreja a la altura del esternón y, si hace falta, Trendelenburg inverso; oxígeno al 100% durante 3–5 minutos. ${K8('362–363')} En el protocolo de los autores, en quienes usan CPAP en casa se toma como base la presión domiciliaria. ${K8(363)}</li>
    <li><strong>Peso para calcular las dosis:</strong> dosis iniciales de propofol y rocuronio según el PCI; succinilcolina y fentanilo según el PCT; el fentanilo lo ajusto al efecto. ${K8(364)}</li>
    <li><strong>Ventilación:</strong> en lugar de un volumen corriente grande, reclutamiento + PEEP; vigilo la aparición de hipotensión y me preparo para administrar líquidos y un vasopresor. ${K8(363)}</li>
    <li><strong>Monitorización y analgesia:</strong> catéter arterial si el manguito no se ajusta; vía central guiada por ecografía si el acceso venoso es difícil. ${K8(364)} Si la hemodinámica es suficientemente estable, puede considerarse una epidural antes de la inducción. ${K8(366)}</li>
    <li><strong>Después:</strong> posibilidad de ventilación prolongada si hay sepsis y peritonitis. ${K8(366)} Extubación con el paciente despierto, con la cabeza elevada y con reversión completa; ${K8(363)} después, monitorización del CO₂ teleespiratorio. ${K8(365)}</li>
  </ol>
  <div class="note"><b>Dibuje/Explique.</b> Dibuje de perfil al paciente en rampa: la línea horizontal oreja–esternón y la inclinación del tórax de 25–30°. ${K8('362–363')} Añada a su lado el esquema del bypass gástrico en Y de Roux: la bolsa pequeña, la gastroyeyunostomía, la ausencia de píloro a la salida de la bolsa y la flecha de reflujo hacia la bolsa desde la obstrucción. ${K8(366)}</div>
  <div class="note plain"><b>Posibles preguntas adicionales.</b> (1) ¿Qué modifica el tiempo de apnea en el paciente obeso y qué dice la evidencia? ${K8('362–363')} (2) ¿Qué pesos se usan en las dosis inicial y de mantenimiento de propofol y sufentanilo? ${K8(364)} (3) ¿Todo paciente obeso necesita una inducción de secuencia rápida? ${K8(364)} (4) ¿Por qué pediría capnometría en un paciente que recibe oxígeno suplementario? ${K8(365)} (5) En un paciente con BPG de hace años, ¿qué complicaciones neurológicas buscaría? ${K8(366)}</div>
</section>

<section class="wrap blk ders-sec" id="kl30b-ozet">
  <h2>Resumen</h2>
  <ul class="ozet">
    <li>Un IAH > 30 es señal de desaturación rápida; una CPAP > 10, señal de posible ventilación difícil con mascarilla. ${K8(360)}</li>
    <li>En la rampa, la oreja está a la altura del esternón; el tórax está inclinado 25–30°. ${K8('362–363')} En la preoxigenación con oxígeno al 100% durante 3–5 minutos, los autores usan la presión domiciliaria en quienes usan CPAP en casa y CPAP de 8–10 cmH₂O en los demás. ${K8('362–363')}</li>
    <li>En un estudio de laparoscopia se necesitó un vasopresor con el reclutamiento a 50 cmH₂O y la PEEP de 12 cmH₂O. En otro se necesitó expansión de volumen con una PEEP de 15 ± 1 cmH₂O. ${K8(363)}</li>
    <li>Peso para la dosis inicial según Miller: PCI para propofol, rocuronio, vecuronio y remifentanilo; PCT para succinilcolina, cisatracurio, midazolam, fentanilo y sufentanilo. ${K8(364)} En el mantenimiento, el propofol pasa al PCT y el sufentanilo al PCI. ${K8(364)} Para el sugammadex, véase la advertencia anterior sobre la ficha técnica.</li>
    <li>La obesidad por sí sola no constituye un factor de riesgo de aspiración ni justifica la monitorización invasiva. ${K8(364)}</li>
    <li>El oxígeno suplementario puede ocultar la hipoventilación; en la vigilancia posoperatoria se añade la capnometría. ${K8(365)}</li>
    <li>En la reintervención tras un bypass gástrico en Y de Roux, la ausencia de píloro a la salida de la bolsa expone al paciente al riesgo de aspiración; la decisión sobre la sonda se toma con el cirujano por el riesgo para la línea de sutura. ${K8(366)}</li>
    <li>En la fase tardía hay que recordar la mielopatía con déficit de B12 y de cobre, y la menor unión de fármacos por la hipoalbuminemia. ${K8(366)}</li>
  </ul>
  <div data-viz="tamam" data-modul="klinik" data-bolum="30b"></div>
  <nav class="ders-gec" aria-label="Entre lecciones">
    <a href="#/dersler/klinik/30a">← Clasificación de la obesidad, síndrome metabólico, apnea del sueño y técnicas de cirugía bariátrica</a>
    <a href="#/dersler/klinik/31">Siguiente: Anestesia en cirugía robótica: seguridad del sistema, efectos fisiológicos y manejo multidisciplinar →</a>
  </nav>
</section>`
  };

  function soru(no, kok, kaynak, onermeler) {
    return { no, kok, kaynak, kagit: 'Paper B · Anestesia clínica', onermeler };
  }

  VERI.sorular['kl30b-1'] = soru(1, 'En el paciente obeso mórbido, ¿cuáles de las siguientes afirmaciones sobre la vía aérea y la oxigenación perioperatoria son verdaderas?', 'K8 C2 B58 · Vía aérea y oxigenación', [
    { t: 'En la posición de rampa, la punta del mentón se alinea en el mismo plano horizontal que el apéndice xifoides.', d: false, n: 'Falso. En la rampa, la oreja se alinea con el esternón en el plano horizontal. [[K8 C2 s. 362]]' },
    { t: 'En la apnea tras la intubación, el Trendelenburg inverso de 30° alarga aproximadamente 1 minuto el tiempo en que la SpO₂ desciende al 92%, respecto al decúbito supino.', d: true, n: 'Verdadero. El tiempo en decúbito supino es de 2 minutos; elevar la espalda 30° añade 30 segundos y el Trendelenburg inverso de 30° añade 1 minuto. [[K8 C2 s. 363]]' },
    { t: 'Aumentar el volumen corriente de 13 a 22 mL/kg mejora claramente el intercambio gaseoso en el paciente obeso.', d: false, n: 'Falso. El intercambio gaseoso no mejora y las presiones de la vía aérea aumentan. [[K8 C2 s. 363]]' },
    { t: 'Preoxigenar 3 minutos en decúbito supino con CPAP de 7,5 cmH₂O duplica el tiempo en que la SpO₂ desciende al 90%.', d: false, n: 'Falso. Esta intervención no cambió el tiempo. [[K8 C2 s. 362]]' },
    { t: 'Aplicar PEEP tras una maniobra de reclutamiento ofrece mejor protección pulmonar que aplicar cada una por separado.', d: true, n: 'Verdadero. La insuflación de 10 segundos hasta 55 cmH₂O y después la PEEP previenen la atelectasia; por separado no dan la misma protección. [[K8 C2 s. 363]]' }
  ]);

  VERI.sorular['kl30b-2'] = soru(2, 'Según Miller, ¿cuáles de las siguientes afirmaciones sobre la dosis de fármacos y la inducción en el paciente obeso son verdaderas?', 'K8 C2 B58 · Fármacos e inducción', [
    { t: 'La dosis de succinilcolina y de cisatracurio se determina según el peso corporal total.', d: true, n: 'Verdadero. Las dosis iniciales de midazolam, fentanilo y sufentanilo también se basan en el peso total. [[K8 C2 s. 364]]' },
    { t: 'La dosis de mantenimiento del propofol se ajusta al peso corporal ideal.', d: false, n: 'Falso. La dosis inicial de propofol se calcula según el peso ideal y la de mantenimiento, según el peso total; con el sufentanilo ocurre al revés. [[K8 C2 s. 364]]' },
    { t: 'La masa corporal magra suele calcularse como aproximadamente el 120% del peso corporal ideal.', d: true, n: 'Verdadero. Este peso es útil para ajustar la dosis de los fármacos hidrófilos. [[K8 C2 s. 364]]' },
    { t: 'La obesidad por sí sola exige una inducción de secuencia rápida.', d: false, n: 'Falso. La obesidad por sí misma no aumenta el riesgo; la profilaxis y la inducción de secuencia rápida se consideran cuando hay un factor de riesgo adicional. [[K8 C2 s. 364]]' },
    { t: 'La misma dosis epidural puede extenderse más hacia arriba en el paciente obeso que en el de peso normal.', d: true, n: 'Verdadero. El espacio epidural es más pequeño; por eso la dosis administrada a través del catéter se ajusta con cuidado. [[K8 C2 s. 364]]' }
  ]);

  VERI.sorular['kl30b-3'] = soru(3, 'Según los datos que recoge Miller, ¿cuáles de las siguientes afirmaciones sobre el periodo posterior a la cirugía bariátrica son verdaderas?', 'K8 C2 B58 · Periodo posoperatorio y complicaciones', [
    { t: 'El oxígeno suplementario puede retrasar el reconocimiento de la hipoventilación.', d: true, n: 'Verdadero. Por eso la capnometría es crítica en la vigilancia posoperatoria del obeso mórbido. [[K8 C2 s. 365]]' },
    { t: 'En la obstrucción del intestino delgado tras un bypass gástrico en Y de Roux no hay un píloro que impida el reflujo del contenido intestinal a la bolsa gástrica.', d: true, n: 'Verdadero. Esta estructura aumenta el riesgo de aspiración en la inducción de la reintervención. [[K8 C2 s. 366]]' },
    { t: 'Una sonda nasogástrica colocada antes de la inducción no supone riesgo de romper una línea de anastomosis reciente e intacta.', d: false, n: 'Falso. La sonda reduce la presión de la bolsa, pero puede romper la línea de sutura nueva; la decisión se toma junto con el cirujano. [[K8 C2 s. 366]]' },
    { t: 'Tras un bypass gástrico, la complicación neurológica más frecuente es la mielopatía, que aparece aproximadamente a los 10 años.', d: true, n: 'Verdadero. En los pacientes con mielopatía hay déficit de vitamina B12 y de cobre. [[K8 C2 s. 366]]' },
    { t: 'La mortalidad hospitalaria es mayor en la cirugía bariátrica abierta que en la laparoscópica.', d: true, n: 'Verdadero. Las tasas son del 0,79% en la cirugía abierta y del 0,17% en la laparoscópica. [[K8 C2 s. 365]]' }
  ]);
})();
