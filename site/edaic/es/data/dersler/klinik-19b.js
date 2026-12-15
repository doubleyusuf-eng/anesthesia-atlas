(function () {
  'use strict';

  VERI.sorular = VERI.sorular || {};

  function sekil(id, baslik, ekstra) {
    const ic = Array.isArray(ekstra)
      ? `<p class="viz-alt-metin">${baslik}:</p><ul>${ekstra.map((m) => `<li>${m}</li>`).join('')}</ul>`
      : `<p class="viz-alt-metin">${ekstra || baslik}</p>`;
    return `<div class="viz"><div class="viz-baslik">${baslik}</div><div data-viz="${id}">${ic}</div><p class="viz-cap" aria-live="polite"></p></div>`;
  }

  SAYFALAR['dersler/klinik/19b'] = {
    grup: 'dersler',
    eyebrow: 'Anestesia clínica · Capítulo 19 · Lección 19b',
    baslik: 'Riesgo pediátrico, preparación preoperatoria, inducción y vía aérea',
    lede: 'Mecanismos de parada cardiaca del registro POCA, manejo de la IVRS y del soplo cardiaco, ayuno 2-4-6, premedicación, monitorización preductal y capnografía, inducción inhalatoria/IV, vía intraósea tibial, tamaño del TET y de la ML y ventilación pediátrica.',
    html: `
<nav class="wrap ders-nav" aria-label="En esta lección">
  <a href="#/dersler/klinik/19b" data-scroll="kl19b-risk">POCA y riesgo anestésico</a>
  <a href="#/dersler/klinik/19b" data-scroll="kl19b-preop">Preparación preoperatoria e IVRS</a>
  <a href="#/dersler/klinik/19b" data-scroll="kl19b-monit">Monitorización y glucosa</a>
  <a href="#/dersler/klinik/19b" data-scroll="kl19b-induksiyon">Inducción y acceso vascular</a>
  <a href="#/dersler/klinik/19b" data-scroll="kl19b-entubasyon">Intubación, circuito y mantenimiento</a>
  <a href="#/dersler/klinik/19b" data-scroll="kl19b-p1">Part I</a>
  <a href="#/dersler/klinik/19b" data-scroll="kl19b-p2">Part II</a>
  <a href="#/dersler/klinik/19b" data-scroll="kl19b-ozet">Resumen</a>
</nav>

<section class="wrap blk ders-sec" id="kl19b-risk">
  <h2>Riesgo de la anestesia pediátrica, datos del registro POCA y neurotoxicidad</h2>
  <p class="intro">El registro de parada cardiaca perioperatoria pediátrica (POCA, por sus siglas en inglés) analiza millones de anestesias pediátricas desde 1994 y ha identificado las causas principales de parada perioperatoria en niños, el grupo de edad más vulnerable y las señales de alarma precoces.</p>

  <p>De los <code>289</code> casos de parada cardiaca perioperatoria analizados, en <code>150</code> se identificó una contribución directa de la atención anestésica, y el riesgo de parada cardiaca relacionada con la anestesia pediátrica se calculó en aproximadamente <strong><code>1,4 por 10.000</code></strong> [[K7 s. 1689]]. El <code>33%</code> de los pacientes que sufrieron una parada cardiaca parecía sano y tenía un estado físico ASA <code>1</code> o <code>2</code>; este hallazgo muestra que, en anestesia pediátrica, ni siquiera una clase ASA baja justifica relajar la vigilancia [[K7 s. 1689]]. El <strong><code>55%</code> de todas las paradas relacionadas con la anestesia ocurrió en lactantes</strong>, y el grupo de mayor riesgo lo forman los <strong>recién nacidos de <code>menos de 1 mes</code></strong> [[K7 s. 1689]]. La mortalidad global tras la parada es del <code>26%</code>; el <code>6%</code> de los pacientes queda con una lesión permanente, mientras que en la mayoría (<code>68%</code>) no queda lesión alguna o solo una lesión transitoria [[K7 s. 1689]]. Como en el adulto, la mayor mortalidad se asocia estrechamente con una clase ASA de <code>3</code> o superior y con la cirugía urgente: la mortalidad pasa del <code>4%</code> en los pacientes ASA 1–2 al <strong><code>37%</code></strong> en los ASA 3–5 [[K7 s. 1689]].</p>

  <p>La gran mayoría de las paradas cardiacas se produjo durante la <strong>inducción anestésica</strong>, y antes de la parada se observaron con frecuencia como señales de alarma <strong>bradicardia, hipotensión y SpO2 baja</strong> [[K7 s. 1689]]. En los datos del POCA, la causa más frecuente de parada fueron los episodios <strong>relacionados con fármacos</strong> (Figura 42–2: fármacos 37%, cardiovascular 21%, respiratoria 20%, equipo 7%, otras 4%) [[K7 s. 1689–1690]]. La depresión cardiovascular por <strong>halotano</strong>, solo o combinado con otros agentes, se consideró responsable de <strong>dos tercios</strong> de todas las paradas relacionadas con fármacos [[K7 s. 1689]]. Otro <code>9%</code> de las paradas relacionadas con fármacos se debe a la inyección intravascular accidental de anestésico local, y la mayoría de estos casos ocurrió <strong>a pesar de una aspiración negativa antes del intento de inyección caudal</strong> [[K7 s. 1689]]. En la práctica actual, con el halotano casi abandonado y los bloqueos regionales generalizados, aún está pendiente la replicación de estos estudios [[K7 s. 1689]].</p>

  <p>En la mayoría de las paradas atribuidas a mecanismos cardiovasculares no se identificó un desencadenante claro, pero en más del <code>50%</code> de estos casos existía una <strong>cardiopatía congénita</strong> subyacente; cuando se pudo identificar la causa, el cuadro se asoció con mayor frecuencia a hemorragia, transfusión o una fluidoterapia insuficiente o inadecuada [[K7 s. 1689]]. Los mecanismos respiratorios de lesión se ordenan, por frecuencia decreciente, en <strong>laringoespasmo</strong> (la mayoría durante la inducción), <strong>obstrucción de la vía aérea</strong> y <strong>dificultad de intubación</strong>; en casi todas las paradas por obstrucción de la vía aérea o dificultad de intubación el paciente tenía al menos una enfermedad importante subyacente [[K7 s. 1690]]. La causa más frecuente de parada cardiaca relacionada con el equipo son los intentos de <strong>cateterización venosa central</strong> que provocan neumotórax, hemotórax o taponamiento cardiaco [[K7 s. 1690]].</p>

  <p>En los últimos años, la posible toxicidad de los anestésicos generales para el cerebro en desarrollo de lactantes y niños pequeños ha suscitado un gran interés científico y preocupación pública [[K7 s. 1690]]. Aunque los datos de experimentación animal son sistemáticamente preocupantes, los estudios clínicos actuales no han demostrado secuelas permanentes en el neurodesarrollo comparables a las de los modelos animales [[K7 s. 1690]]. Los avances en este campo pueden seguirse a través de la iniciativa <strong>SmartTots</strong>, que dirige la Sociedad Internacional para la Investigación en Anestesia [[K7 s. 1690]]. Además, conviene recordar que los niños tienen un mayor riesgo de desarrollar <strong>hipertermia maligna</strong> que los adultos [[K7 s. 1690]].</p>

  <table class="tablo kl19b-tablo">
    <thead>
      <tr>
        <th>Categoría POCA</th>
        <th>Frecuencia y mecanismo de ejemplo</th>
        <th>Medida clínica</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>Causas relacionadas con fármacos</td>
        <td>Grupo más frecuente (37%); la depresión CV por halotano supone 2/3 del grupo de fármacos, y la inyección IV de anestésico local a pesar de una aspiración negativa en el bloqueo caudal, el 9% [[K7 s. 1689]]</td>
        <td>La aspiración negativa no descarta la inyección intravascular; queda pendiente repetir los estudios en una época sin halotano y con bloqueos regionales generalizados [[K7 s. 1689]]</td>
      </tr>
      <tr>
        <td>Causas cardiovasculares</td>
        <td>21%; en la mayoría la etiología exacta no está clara (en más del 50% coexiste una cardiopatía congénita); entre las identificadas destacan la hemorragia, la transfusión y una fluidoterapia errónea [[K7 s. 1689]]</td>
        <td>Precaución en el niño con cardiopatía congénita y durante la hemorragia, la transfusión y la fluidoterapia [[K7 s. 1689]]</td>
      </tr>
      <tr>
        <td>Causas respiratorias y del equipo</td>
        <td>Respiratorias 20%, equipo 7% (otras 4%). En las respiratorias, por orden, laringoespasmo de la inducción, obstrucción de la vía aérea y dificultad de intubación; en el equipo, lo más frecuente son el neumotórax, el hemotórax y el taponamiento por cateterización venosa central [[K7 s. 1690]]</td>
        <td>En la parada por obstrucción o dificultad de intubación casi siempre hay una enfermedad importante añadida; en el catéter de la VYI debe usarse ecografía [[K7 s. 1690, 1695]]</td>
      </tr>
    </tbody>
  </table>

  ${sekil('kl19b_poca', 'Registro POCA: perfil de la parada cardiaca perioperatoria pediátrica', [
    'Riesgo de parada relacionada con la anestesia ~1,4/10.000 (33% ASA 1–2); el 55% de los casos son lactantes (mayor riesgo en <1 mes), mortalidad global 26% (ASA 1–2 4% frente a ASA 3–5 37%).',
    'Las paradas ocurren con mayor frecuencia en la inducción (precedidas de bradicardia, hipotensión y ↓ SpO2); destacan la depresión CV por halotano (2/3 del grupo de fármacos) y la inyección IV de AL durante el bloqueo caudal tras aspiración negativa (9%).',
    'En las respiratorias, por orden, laringoespasmo, obstrucción y dificultad de intubación; en el equipo predomina la cateterización venosa central (neumotórax, hemotórax, taponamiento).'
  ])}
</section>

<section class="wrap blk ders-sec" id="kl19b-preop">
  <h2>Valoración preoperatoria: entrevista, IVRS, soplo, ayuno y premedicación</h2>
  <p class="intro">La preparación preoperatoria de los niños incluye explorar al niño, reducir la ansiedad por separación, sopesar el riesgo de una infección respiratoria viral reciente, distinguir los soplos cardiacos y aplicar protocolos de ayuno y premedicación flexibles pero seguros.</p>

  <p>Durante la <strong>entrevista preoperatoria</strong>, el grado de miedo de los niños varía según la edad, las experiencias previas y la madurez; a diferencia de los adultos, que suelen temer la discapacidad o la muerte, los niños capaces de expresar sus miedos se preocupan sobre todo por <strong>el dolor y la separación de sus padres</strong> [[K7 s. 1691]]. Un folleto, un vídeo o una visita al quirófano adecuados a la edad tranquilizan tanto al niño como a los padres; si hay tiempo, poner la mascarilla anestésica en la mano del niño y convertirla en un juego, como la máscara de un astronauta, y explicarle con lenguaje adecuado a su edad lo que va a ocurrir reduce la incertidumbre del proceso [[K7 s. 1691]]. En algunos centros se permite que los padres estén junto al niño en la sala de inducción o durante la preparación, y este enfoque tiene un claro efecto tranquilizador, sobre todo en procedimientos repetidos como la quimioterapia intratecal [[K7 s. 1691]]. Algunos hospitales infantiles disponen de salas de inducción especiales junto a los quirófanos para permitir la participación de los padres y un entorno de inducción más tranquilo; en cambio, en los programas intensivos de cirugía ambulatoria y de ingreso el mismo día puede no haber tiempo suficiente para la familia y el niño, por lo que la premedicación sedante es un apoyo importante [[K7 s. 1691]].</p>

  <p>La <strong>infección reciente de las vías respiratorias superiores (IVRS)</strong> es un dilema clínico muy frecuente en la infancia [[K7 s. 1691]]. Ante fiebre, tos, dolor de garganta y rinorrea hay que intentar distinguir si la etiología es una infección viral o una rinitis alérgica o vasomotora [[K7 s. 1691]]. Una IVRS viral sufrida en las <strong><code>2–4 semanas</code></strong> previas a la anestesia general y a la intubación traqueal aumenta <strong>el riesgo perioperatorio de sibilancias <code>10 veces</code></strong> y <strong>el de laringoespasmo <code>5 veces</code></strong>, y además eleva claramente la probabilidad de hipoxemia y atelectasia [[K7 s. 1691]]. El riesgo es aún mayor si hay tos intensa, fiebre alta o antecedentes familiares de enfermedad reactiva de la vía aérea [[K7 s. 1691]]. Por otra parte, como los niños pueden tener una IVRS leve casi todos los meses, puede ser difícil encontrar una ventana quirúrgica totalmente libre de infección; por ello, la decisión de posponer debe basarse en la gravedad de los síntomas de la IVRS, la urgencia de la cirugía y las enfermedades concomitantes [[K7 s. 1691]]. Si se va a operar a un niño con IVRS, se recomienda premedicar con un anticolinérgico o salbutamol inhalado, evitar la intubación traqueal si es posible (por ejemplo, preferir una ML en el caso adecuado), humidificar los gases inspirados y planificar en la unidad de recuperación posanestésica una observación más prolongada de lo habitual [[K7 s. 1692]].</p>

  <p><strong>Pruebas de laboratorio y soplos cardiacos:</strong> en niños sanos que van a someterse a procedimientos menores, pocas pruebas de laboratorio preoperatorias sistemáticas son coste-efectivas; algunos centros pediátricos no las solicitan nunca, pero esto exige al anestesiólogo, al cirujano y al pediatra elegir correctamente la indicación clínica [[K7 s. 1692]]. En <strong>más del <code>30%</code></strong> de los niños normales se encuentran <strong>soplos inocentes</strong>, que suelen ser soplos de eyección sistólicos, suaves y breves, sin irradiación: los del borde esternal superior izquierdo se deben al flujo de la válvula pulmonar (eyección pulmonar) y los del borde esternal inferior izquierdo al flujo del ventrículo izquierdo a la aorta (<strong>soplo vibratorio de Still</strong>) [[K7 s. 1692]]. En cambio, los soplos recién detectados, sobre todo en la lactancia, deben valorarse con cuidado; si el paciente tiene síntomas (dificultad para alimentarse, retraso del crecimiento y desarrollo, fatiga fácil), o si el soplo es intenso, rudo, holosistólico, diastólico o de irradiación amplia, o si los pulsos son saltones o claramente débiles, deben solicitarse una consulta de cardiología pediátrica y una ecocardiografía [[K7 s. 1692]].</p>

  <p><strong>Principios del ayuno y la premedicación preoperatorios:</strong> como los niños son más propensos a la deshidratación que los adultos, las restricciones de líquidos han sido históricamente más flexibles; aun así, el hallazgo de un pH gástrico bajo (<code>&lt;2,5</code>) y de un volumen residual relativamente alto en los niños que van a cirugía muestra que no debe subestimarse el riesgo de aspiración (aproximadamente <code>1:1000</code>) [[K7 s. 1692]]. Sin embargo, no hay pruebas de que un ayuno prolongado reduzca el riesgo de aspiración; al contrario, en los niños que toman líquidos claros unas horas antes de la inducción se ha observado un menor volumen residual y un pH gástrico más alto [[K7 s. 1692]]. En recién nacidos, lactantes y niños sanos, los tiempos de ayuno de la ASA son de <code>2 horas</code> para líquidos claros, <code>4 horas</code> para la leche materna y <code>6 horas</code> para la fórmula, la leche o una comida ligera; sin embargo, estas recomendaciones no son válidas para los pacientes con retraso del vaciamiento gástrico o riesgo de aspiración, y el nivel de evidencia clínica directa es limitado [[K7 s. 1693]]. En cuanto a la premedicación, en los niños con marcada ansiedad por separación la vía oral es la opción menos traumática, aunque hay que esperar <code>20–45 minutos</code> para que haga efecto; en cambio, en los recién nacidos y en los lactantes en mal estado general se suele evitar la premedicación sedante [[K7 s. 1693]]. La atropina, que antes se daba por vía oral, IM o rectal para prevenir la bradicardia y la acumulación de secreciones, reduce la hipotensión de la inducción, sobre todo en los lactantes de <code>menos de 3 meses</code>, y evita la obstrucción de las vías aéreas pequeñas en quienes tienen IVRS o reciben ketamina; sin embargo, en la práctica actual se administra casi siempre por vía IV durante la inducción [[K7 s. 1693]].</p>

  <table class="tablo kl19b-tablo">
    <thead>
      <tr>
        <th>Ámbito preoperatorio</th>
        <th>Regla, tiempo o dosis básicos</th>
        <th>Detalle clínico y excepción</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>Ayuno preoperatorio (ASA)</td>
        <td>Líquidos claros: <code>2 h</code> · Leche materna: <code>4 h</code> · Fórmula / líquidos / comida ligera: <code>6 h</code> [[K7 s. 1693]]</td>
        <td>Aunque la aspiración pediátrica es de ~<code>1:1000</code> y el pH gástrico basal es bajo (<code>&lt;2,5</code>), el ayuno prolongado no reduce el riesgo; los líquidos claros unas horas antes dan un menor volumen residual y un pH alto (válido para niños sanos) [[K7 s. 1692–1693]]</td>
      </tr>
      <tr>
        <td>Sedación oral / intranasal</td>
        <td>Midazolam oral: <code>0,3–0,5 mg/kg</code> (máx. <code>15 mg</code>) · Dexmedetomidina intranasal: <code>1–2 mcg/kg</code> (o midazolam IN) [[K7 s. 1693]]</td>
        <td>El midazolam oral no es traumático, pero necesita <code>20–45 min</code>; en el paciente ingresado puede combinarse midazolam oral a dosis baja con ketamina oral (<code>4–6 mg/kg</code>) [[K7 s. 1693]]</td>
      </tr>
      <tr>
        <td>IM / rectal / transmucosa</td>
        <td>Midazolam IM: <code>0,1–0,15 mg/kg</code> (máx. <code>10 mg</code>) o ketamina IM <code>2–3 mg/kg</code> + atropina <code>0,02 mg/kg</code> [[K7 s. 1693]]</td>
        <td>El midazolam rectal (<code>0,5–1 mg/kg</code>, máx. <code>20 mg</code>) o el metohexital rectal al 10% (<code>25–30 mg/kg</code>) pueden darse en brazos de la madre; piruleta de fentanilo (<code>5–15 mcg/kg</code>): su concentración sigue subiendo durante la intervención y contribuye a la analgesia posoperatoria [[K7 s. 1693]]</td>
      </tr>
      <tr>
        <td>Anticolinérgico (atropina)</td>
        <td>Oral <code>0,05 mg/kg</code>, IM, rectal o, en la práctica actual, IV en la inducción [[K7 s. 1693]]</td>
        <td>En recién nacidos y lactantes de <code>&lt;3 meses</code> reduce la hipotensión de la inducción y la obstrucción por secreciones (sobre todo con IVRS y ketamina); en recién nacidos y lactantes enfermos no suele darse premedicación sedante [[K7 s. 1693]]</td>
      </tr>
    </tbody>
  </table>

  ${sekil('kl19b_preop', 'Valoración preoperatoria: decisión ante la IVRS, soplo y ayuno, y premedicación', [
    'Una IVRS viral en las últimas 2–4 semanas aumenta 10 veces las sibilancias y 5 veces el laringoespasmo; si se anestesia, se usan anticolinérgico/salbutamol, técnica sin tubo y gases humidificados.',
    'Los soplos inocentes aparecen en >30% de los niños (eyección pulmonar o de Still); los síntomas o un soplo rudo/holosistólico/diastólico exigen ecocardiografía; la regla de ayuno de la ASA es 2–4–6 horas.',
    'En el recién nacido y el lactante enfermo no se da premedicación sedante; en el niño mayor destacan el midazolam oral (0,3–0,5 mg/kg, 20–45 min) o la dexmedetomidina intranasal (1–2 mcg/kg).'
  ])}
</section>

<section class="wrap blk ders-sec" id="kl19b-monit">
  <h2>Monitorización pediátrica, errores de la capnografía, temperatura y glucosa</h2>
  <p class="intro">Aunque los monitores básicos son similares a los del adulto, el pequeño volumen corporal obliga a adaptar según la edad el muestreo de la capnografía de flujo lateral, la colocación preductal del catéter arterial y del sensor de pulsioximetría, el mantenimiento de la temperatura corporal y los umbrales de hipoglucemia.</p>

  <p>En los pacientes pediátricos, los límites de alarma (por ejemplo, de la frecuencia cardiaca) deben ajustarse a la edad, deben elegirse electrodos de ECG pequeños que no invadan el campo quirúrgico y debe usarse un manguito de tamaño adecuado a la circunferencia del brazo; los monitores de presión arterial no invasiva con el tamaño correcto son fiables en lactantes y niños [[K7 s. 1694]]. En los niños que no colaboran, a veces los monitores solo pueden colocarse justo después de iniciar la inducción anestésica [[K7 s. 1694]]. El <strong>estetoscopio precordial o esofágico</strong>, un método barato y muy valioso, permite escuchar de forma continua tanto la frecuencia cardiaca y la calidad de los tonos cardiacos como los ruidos respiratorios y la permeabilidad de la vía aérea [[K7 s. 1694]].</p>

  <p>Como la hipoxemia y la ventilación insuficiente figuran entre las principales causas de morbilidad y mortalidad perioperatorias en los niños, la <strong>pulsioximetría y la capnografía</strong> son de importancia crítica [[K7 s. 1694]]. En los recién nacidos, para reflejar la oxigenación arterial previa al conducto arterioso, el sensor del pulsioxímetro debe colocarse preferentemente en la <strong>zona preductal (mano derecha o lóbulo de la oreja)</strong> [[K7 s. 1694]]. La monitorización del CO2 teleespiratorio permite valorar la ventilación, detectar cambios del gasto cardiaco, comprobar la posición del tubo endotraqueal y reconocer precozmente la hipertermia maligna; sin embargo, los analizadores de <em>flujo principal</em> suelen ser menos exactos en niños de menos de <code>10 kg</code> [[K7 s. 1694]]. Incluso en los capnógrafos de aspiración (<em>flujo lateral</em>), el CO2 inspirado (basal) puede aparecer <strong>falsamente alto y el CO2 espirado (pico) falsamente bajo</strong> [[K7 s. 1694]]. Para reducir al mínimo este error de medida, el puerto de muestreo debe colocarse lo más cerca posible del extremo distal del tubo endotraqueal, hay que acortar la longitud de la línea de muestreo y reducir el flujo de muestreo de gas a <strong><code>100–150 mL/min</code></strong> [[K7 s. 1694]].</p>

  <p>Como los niños son más propensos que los adultos a la hipertermia maligna y a la hipotermia o hipertermia intraoperatorias, debe monitorizarse continuamente la temperatura corporal [[K7 s. 1694]]. Para reducir el riesgo de hipotermia, el quirófano debe mantenerse a <strong><code>26°C</code></strong> o más, y se deben calentar y humidificar los gases inspirados, usar mantas y lámparas calefactoras y calentar todos los líquidos IV y de irrigación; estas medidas son vitales en el recién nacido, pero hay que tener cuidado con las quemaduras y la hipertermia que puede causar el sobrecalentamiento [[K7 s. 1694]].</p>

  <p>La decisión de monitorizar de forma invasiva exige un juicio clínico cuidadoso y experiencia técnica [[K7 s. 1694]]. Deben purgarse a fondo las burbujas de aire de todas las líneas de medición de presión y realizarse solo lavados de volumen muy pequeño, para evitar la embolia gaseosa, la heparinización involuntaria o la sobrecarga de líquidos [[K7 s. 1695]]. Por su posición preductal, que refleja el contenido de oxígeno de las arterias carótida y retiniana en el recién nacido, para la canulación arterial se elige con mayor frecuencia la <strong>arteria radial derecha</strong>; en los recién nacidos muy pequeños la arteria femoral es una alternativa adecuada, también pueden usarse la radial izquierda o ambas arterias dorsales del pie, y en los pacientes críticos puede dejarse en su sitio un catéter arterial umbilical ya existente [[K7 s. 1695]]. En los catéteres venosos centrales se prefieren las vías yugular interna y subclavia; al colocar el catéter yugular interno debe usarse siempre <strong>ecografía</strong>, y también en la canulación arterial debe utilizarse la guía ecográfica [[K7 s. 1695]]. La diuresis es un indicador importante del volumen intravascular y del gasto cardiaco, pero no es un marcador ni sensible ni específico; los monitores no invasivos del volumen sistólico, por su parte, han empezado a probarse recientemente en niños pequeños [[K7 s. 1695]]. En lactantes y niños críticos sometidos a cirugía mayor o que reciben una transfusión de sangre, la obtención frecuente de muestras para gasometría arterial y determinación de hemoglobina, potasio sérico y calcio ionizado orienta directamente el tratamiento [[K7 s. 1695]].</p>

  <div class="card">
    <p><strong>Umbrales de hipoglucemia urgente según la edad y toma de muestras de sangre en pacientes críticos:</strong></p>
    <ul>
      <li><strong>Grupos de riesgo:</strong> en prematuros, lactantes pequeños para la edad gestacional (PEG), recién nacidos con nutrición parenteral total (NPT) e hijos de madre diabética debe medirse con frecuencia la glucemia [[K7 s. 1695]].</li>
      <li><strong>Límites de tratamiento:</strong> una glucemia <code>&lt;30 mg/dL</code> en el recién nacido, <code>&lt;40 mg/dL</code> en el lactante y <code>&lt;60 mg/dL</code> en el niño mayor (<code>&lt;80 mg/dL</code> en el adulto) es una hipoglucemia que requiere tratamiento inmediato [[K7 s. 1695]].</li>
      <li><strong>Cirugía mayor y transfusión:</strong> en los niños críticos, la monitorización frecuente de la gasometría arterial, la hemoglobina, el potasio y el calcio ionizado tiene un valor vital [[K7 s. 1695]].</li>
    </ul>
  </div>

  ${sekil('kl19b_monit', 'Monitorización pediátrica, errores de la capnografía y protección metabólica', [
    'En el recién nacido se colocan el sensor de SpO2 (mano derecha/oreja) y el catéter arterial (radial derecha) en posición preductal; el quirófano debe estar a ≥26°C y se calientan todos los líquidos y gases (precaución con las quemaduras).',
    'En <10 kg el capnógrafo de flujo principal es poco fiable; para corregir en el de flujo lateral el CO2 basal falsamente alto y el pico falsamente bajo hacen falta línea corta + muestreo distal + flujo de 100–150 mL/min.',
    'Los umbrales de tratamiento de la hipoglucemia son <30 en el recién nacido, <40 en el lactante y <60 mg/dL en el niño; el catéter de la VYI se coloca con ecografía y en las líneas de presión se usan volúmenes pequeños de lavado.'
  ])}
</section>

<section class="wrap blk ders-sec" id="kl19b-induksiyon">
  <h2>Inducción anestésica y acceso vascular difícil / acceso intraóseo</h2>
  <p class="intro">En los niños, el método de inducción se elige según la presencia de una vía venosa, el grado de colaboración y el riesgo de aspiración; en los pacientes con miedo a las agujas, la inducción inhalatoria con sevoflurano es el método estándar, y en urgencias la vía intraósea tibial salva vidas.</p>

  <p>La anestesia general suele inducirse con una técnica intravenosa o inhalatoria; la inducción con <strong>ketamina intramuscular (<code>5–10 mg/kg</code>)</strong> suele limitarse a situaciones especiales, como pacientes que no colaboran, con discapacidad intelectual o autismo [[K7 s. 1695]]. En los niños que tienen un catéter IV funcionante o que permiten una canulación venosa estando despiertos se prefiere la <strong>inducción intravenosa</strong>: proporciona un acceso inmediato para los fármacos de urgencia y permite una inducción rápida en el niño con riesgo de aspiración [[K7 s. 1695–1696]]. Antes de la punción venosa, la <strong>crema EMLA</strong> puede reducir el dolor, pero para ser eficaz necesita al menos <code>30–60 minutos</code> de contacto con la piel; aun así, no elimina por completo el estrés en los niños con miedo a ver la aguja, y puede ser difícil predecir en qué extremidad se encontrará la vena [[K7 s. 1695–1696]]. En la inducción IV, como en el adulto, puede administrarse <strong>propofol (<code>2–3 mg/kg</code>)</strong> seguido de un relajante muscular no despolarizante o succinilcolina (con atropina previa sistemática); una alternativa muy frecuente en pediatría es intubar sin relajante muscular con una combinación de propofol, lidocaína y un opiáceo (solos o con un agente inhalatorio), y para colocar una ML tampoco se necesita relajante muscular [[K7 s. 1696]]. En el recién nacido y el lactante pequeño críticamente enfermos o con una posible vía aérea difícil, en las intervenciones urgentes debe considerarse una <strong>intubación con el paciente despierto, con o sin sedación</strong> bajo anestesia tópica [[K7 s. 1696]].</p>

  <p>La <strong>inducción inhalatoria</strong> es la vía elegida en la mayoría de los niños que llegan al quirófano sin catéter IV y temen las agujas [[K7 s. 1696]]. En los niños sedados con midazolam oral y somnolientos, la inducción sin que lo noten (<strong><em>inducción furtiva</em></strong>) resulta mucho más fácil [[K7 s. 1696]]. Los gases pueden soplarse sobre la cara, puede gotearse en la mascarilla un aroma alimentario como el aceite de naranja, puede permitirse que el niño esté sentado al inicio de la inducción y se eligen mascarillas pediátricas de forma especial para reducir el espacio muerto [[K7 s. 1696]]. Como los recién nacidos y la mayoría de los lactantes pequeños son respiradores nasales obligados, se obstruyen con facilidad; para sostener la lengua grande se usa una <strong>cánula orofaríngea</strong>, mientras que se <strong>evitan las cánulas nasofaríngeas</strong>, porque pueden traumatizar los pequeños orificios nasales y las adenoides prominentes, y al sujetar la mascarilla no se presiona sobre los tejidos blandos submandibulares [[K7 s. 1696–1697]].</p>

  <p>Equipo de vía aérea según la edad y el peso (K7 Tabla 42–6) [[K7 s. 1697]]:</p>
  <div class="kl19b-kaydir"><table class="tablo kl19b-tablo kl19b-ekipman">
    <thead>
      <tr><th></th><th>Prematuro</th><th>Recién nacido</th><th>Lactante</th><th>Niño que empieza a caminar</th><th>Niño pequeño</th><th>Niño mayor</th></tr>
    </thead>
    <tbody>
      <tr><td>Edad</td><td>0–1 mes</td><td>0–1 mes</td><td>1–12 meses</td><td>1–3 años</td><td>3–8 años</td><td>8–12 años</td></tr>
      <tr><td>Peso (kg)</td><td>0,5–3</td><td>3–5</td><td>4–10</td><td>8–16</td><td>14–30</td><td>25–50</td></tr>
      <tr><td>TET (mm de diámetro interno)</td><td>2,5–3</td><td>3–3,5</td><td>3,5–4</td><td>4–4,5</td><td>4,5–5,5</td><td>5,5–6 (con balón)</td></tr>
      <tr><td>Profundidad del TET (cm, en los labios)</td><td>6–9</td><td>9–10</td><td>10–12</td><td>12–14</td><td>14–16</td><td>16–18</td></tr>
      <tr><td>Sonda de aspiración (F)</td><td>6</td><td>6</td><td>8</td><td>8</td><td>10</td><td>12</td></tr>
      <tr><td>Pala del laringoscopio</td><td>00</td><td>0</td><td>1</td><td>1,5</td><td>2</td><td>3</td></tr>
      <tr><td>Mascarilla</td><td>00</td><td>0</td><td>0</td><td>1</td><td>2</td><td>3</td></tr>
      <tr><td>Cánula orofaríngea</td><td>000–00</td><td>00</td><td>0 (40 mm)</td><td>1 (50 mm)</td><td>2 (70 mm)</td><td>3 (80 mm)</td></tr>
      <tr><td>N.º de ML</td><td>—</td><td>1</td><td>1</td><td>2</td><td>2,5</td><td>3</td></tr>
    </tbody>
  </table></div>

  <p>En la inducción inhalatoria suele convencerse al niño de que respire una mezcla inodora de <strong><code>70% N2O + 30% O2</code></strong>, y cada pocas respiraciones se añaden incrementos del <code>0,5%</code> de <strong>sevoflurano</strong>; en los niños que pueden colaborar, con <code>60% N2O</code> y sevoflurano al <code>7–8%</code>, la <strong>inducción con una o dos respiraciones</strong> produce rápidamente pérdida de conciencia [[K7 s. 1697]]. El <strong>desflurano y el isoflurano</strong> se evitan en la inducción por su olor penetrante y porque causan con frecuencia tos, pausa respiratoria y laringoespasmo [[K7 s. 1697]]. Al alcanzar una profundidad suficiente se canaliza la vía IV y se añaden propofol y un opioide (o un relajante muscular) [[K7 s. 1697]]. Durante la fase de excitación hay que tener cuidado, porque cualquier estímulo puede desencadenar un laringoespasmo, y este debe distinguirse de una simple pausa respiratoria; una <strong>PEEP de <code>10 cm H2O</code></strong> aplicada de forma continua suele resolver el laringoespasmo [[K7 s. 1697]]. Si se intenta colocar una ML o intubar bajo anestesia profunda con sevoflurano sin vía IV, deben tenerse preparadas de antemano <strong>succinilcolina IM (<code>4 mg/kg</code>, máx. <code>150 mg</code>) y atropina IM (<code>0,02 mg/kg</code>, máx. <code>0,4 mg</code>)</strong> frente a la bradicardia, la depresión cardiaca o el laringoespasmo [[K7 s. 1698]]. Si la ventilación con presión positiva mediante mascarilla causa distensión gástrica que dificulta la expansión pulmonar, debe vaciarse el estómago con una sonda OG o NG, sin traumatizar las mucosas delicadas [[K7 s. 1698]].</p>

  <p><strong>Acceso intravenoso e intraóseo:</strong> en los lactantes que han permanecido mucho tiempo en la unidad de cuidados intensivos neonatales las venas pueden estar agotadas; en los niños sanos de <code>1 año</code> el grueso tejido adiposo subcutáneo dificulta la canulación, mientras que después de los <code>2 años</code> canalizar una vía suele resultar más fácil [[K7 s. 1698]]. Gracias a su posición anatómica fija, la <strong>vena safena</strong> del tobillo puede canularse con frecuencia en manos expertas aunque no se vea ni se palpe; la transiluminación de la mano y la ecografía también muestran las venas ocultas [[K7 s. 1698]]. En los lactantes en los que no se prevé transfusión, basta un catéter de <code>24 G</code>, y para evitar la <strong>embolia gaseosa paradójica</strong> por un foramen oval permeable (FOP) oculto deben eliminarse por completo las burbujas de aire de todas las líneas IV [[K7 s. 1698]]. En las urgencias en que es imposible el acceso IV se realiza una <strong>infusión intraósea (IO) con una aguja de <code>18 G</code></strong> en los sinusoides medulares de la tibia; esta vía forma parte de los protocolos estándar de trauma, ACLS y PALS, y permite que todos los fármacos administrados por vía IV actúen casi a la misma velocidad [[K7 s. 1698]].</p>

  ${sekil('kl19b_induksiyon', 'Vías de inducción pediátrica, medidas frente a la excitación y acceso vascular urgente', [
    'Si no hay vía IV se elige sevoflurano (inducción furtiva / una respiración al 7–8%); el desflurano y el isoflurano se evitan en la inducción por su olor penetrante.',
    'Ante el laringoespasmo de la excitación se aplica PEEP continua de 10 cm H2O, y en las maniobras bajo anestesia profunda con sevoflurano se mantienen preparadas succinilcolina IM (4 mg/kg, máx. 150) + atropina IM (0,02 mg/kg, máx. 0,4).',
    'Si el acceso venoso es difícil en el lactante, se usan la safena del tobillo, la transiluminación y la ecografía; ante un posible FOP oculto se eliminan las burbujas de aire, y en la urgencia sin acceso IV se coloca una vía intraósea tibial de 18G.'
  ])}
</section>

<section class="wrap blk ders-sec" id="kl19b-entubasyon">
  <h2>Intubación traqueal, circuitos, ventilación y mantenimiento</h2>
  <p class="intro">Una intubación pediátrica exitosa exige colocar correctamente el occipucio prominente, realizar la laringoscopia con pala recta, elegir un tubo con o sin balón adecuado a la edad con una prueba de fuga a 15–25 cm H2O y usar circuitos de ventilación adaptados a volúmenes corrientes pequeños.</p>

  <p>Antes de la apnea obligada de la intubación debe administrarse siempre <strong><code>oxígeno al 100%</code></strong> a lactantes y niños; si se intuba al recién nacido o al lactante estando despierto, la insuflación continua de oxígeno durante toda la laringoscopia ayuda a prevenir la hipoxemia [[K7 s. 1699]]. Como el occipucio prominente del lactante empuja la cabeza hacia la flexión en decúbito supino, colocar toallas dobladas bajo los hombros y apoyar la cabeza en una almohadilla en anillo corrige el eje con rapidez; en los niños mayores, unas amígdalas hipertróficas pueden tapar la visión de la laringoscopia [[K7 s. 1699]]. En el recién nacido, el lactante y el niño pequeño se prefieren las <strong>palas rectas de laringoscopio</strong> para exponer la laringe, que está en posición anterior [[K7 s. 1699]]. Un tubo que pasa con facilidad por la glotis puede quedar atrapado, en los niños de <code>menos de 5 años</code>, en el <strong>cartílago cricoides</strong>, el punto más estrecho de la vía aérea; forzar el tubo a través del anillo cricoideo causa edema posoperatorio por traumatismo de la mucosa, estridor, crup y obstrucción [[K7 s. 1699]].</p>

  <p><strong>Tamaño del tubo endotraqueal, prueba de fuga y verificación de la profundidad:</strong> aunque el diámetro interno del tubo sin balón puede estimarse según la edad con la fórmula <code>4 + edad/4</code>, el prematuro necesita un tubo de <code>2,5–3 mm</code>, el recién nacido a término de <code>3–3,5 mm</code> y el niño de <code>5 años</code> de aproximadamente <code>5 mm</code>; siempre deben tenerse preparados en el carro de anestesia tubos <code>0,5 mm</code> más pequeños y más grandes que el calculado [[K7 s. 1699]]. Antes se preferían tubos sin balón por debajo de los <code>5 años</code> por temor al crup, mientras que hoy muchos anestesiólogos no usan tubos sin balón de <code>4,0 mm</code> o más y eligen, en el niño mayor, un tubo pequeño con balón (<code>5–6 mm</code>) hinchado o no, y, en los pacientes pequeños con alto riesgo de aspiración, un tubo con balón de menor tamaño y mínimamente hinchado [[K7 s. 1699–1700]]. El tamaño correcto del tubo y el hinchado del balón se confirman cuando el tubo entra con facilidad en la laringe y se produce una fuga de gas a una presión de <code>15–25 cm H2O</code>; la profundidad calculada con la fórmula (<code>12 + edad/2</code> cm) debe confirmarse siempre mediante auscultación, y en el lactante la punta del tubo debe sobrepasar la glotis solo <code>1–2 cm</code> (como alternativa, se avanza hasta el bronquio principal derecho y se retira hasta que los ruidos respiratorios se igualen) [[K7 s. 1699–1700]].</p>

  <table class="tablo kl19b-tablo">
    <thead>
      <tr>
        <th>Equipo / parámetro</th>
        <th>Fórmula o umbral de edad</th>
        <th>Verificación y aplicación clínica</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>Diámetro interno del TET sin balón</td>
        <td>Prematuro: <code>2,5–3 mm</code> · A término: <code>3–3,5 mm</code> · Niño: <code>4 + edad / 4</code> mm (p. ej., 4 años = <code>5 mm</code>) [[K7 s. 1699]]</td>
        <td>Deben tenerse preparados en el carro de anestesia tubos <code>0,5 mm</code> más pequeños y más grandes que el estimado [[K7 s. 1699]]</td>
      </tr>
      <tr>
        <td>TET con balón y prueba de fuga</td>
        <td>Muchos centros no usan tubos sin balón de ≥<code>4,0 mm</code>; en el niño mayor, <code>5–6 mm</code> con balón; en el niño pequeño con riesgo de aspiración, un tubo con balón de menor tamaño [[K7 s. 1699–1700]]</td>
        <td>El tubo debe pasar con facilidad por la laringe y debe haber fuga de aire a una presión de <strong><code>15–25 cm H2O</code></strong> (si no hay fuga, cambiar el tubo o desinflar el balón; una fuga excesiva altera la ventilación y contamina el quirófano) [[K7 s. 1699–1700]]</td>
      </tr>
      <tr>
        <td>Profundidad del TET (labios)</td>
        <td><code>12 + edad / 2</code> cm (fórmula por edad) · En el lactante debe sobrepasar la glotis solo <code>1–2 cm</code> [[K7 s. 1700]]</td>
        <td>Debe confirmarse auscultando ambos pulmones, o bien avanzando hasta el bronquio principal derecho y retirando hasta igualar los ruidos respiratorios [[K7 s. 1700]]</td>
      </tr>
    </tbody>
  </table>

  <p><strong>Circuitos respiratorios y ventilación:</strong> para los detalles de la física de los circuitos puede consultarse la lección <a href="#/dersler/fizik/14a">Física 14a</a>. Incluso la baja resistencia que crean las válvulas unidireccionales, las tubuladuras y el absorbedor de CO2 del sistema circular supone una carga de trabajo significativa para un recién nacido enfermo que respira espontáneamente; por eso, en pacientes de menos de <code>10 kg</code> algunos clínicos eligen un <strong>circuito de Mapleson D o de Bain</strong>, ligero y de baja resistencia [[K7 s. 1700]]. Sin embargo, como la ventilación controlada con presión positiva vence fácilmente la resistencia del circuito, el sistema circular puede usarse con seguridad a cualquier edad mientras la ventilación esté controlada; la monitorización de la presión de la vía aérea detecta precozmente el acodamiento del tubo o el desplazamiento endobronquial [[K7 s. 1700]].</p>

  <p>Como los antiguos ventiladores de adulto no pueden administrar con seguridad los volúmenes corrientes muy pequeños y las frecuencias altas que necesitan los recién nacidos y lactantes, existe riesgo de barotrauma; por ello, en el recién nacido, el lactante y el niño pequeño debe elegirse la <strong>ventilación controlada por presión (VCP)</strong> de los ventiladores actuales [[K7 s. 1700–1701]]. En los niños de menos de <code>10 kg</code>, un volumen corriente adecuado suele lograrse con una <strong>presión inspiratoria máxima de <code>15–18 cm H2O</code></strong>; en los niños mayores, con un volumen corriente de <code>6–8 mL/kg</code>, puede usarse la <strong>ventilación controlada por volumen (VCV)</strong>; muchos espirómetros son menos exactos con volúmenes corrientes bajos, y en la ventilación manual, para percibir los volúmenes pequeños, se prefiere, en lugar de una de <code>3 L</code>, una <strong>bolsa de <code>1 L</code></strong> [[K7 s. 1701]]. En los circuitos largos y flexibles de adulto, la pérdida de gas por distensibilidad (compliancia) resulta enorme en comparación con el pequeño volumen corriente del niño, por lo que los circuitos pediátricos se fabrican más cortos, ligeros y rígidos (de baja distensibilidad); sin embargo, no debe olvidarse que cambiar al circuito pediátrico <strong>no reduce el espacio muerto</strong>, porque el espacio muerto mecánico adicional solo lo forman la rama distal del conector en Y y la parte proximal del TET situada fuera de la vía aérea [[K7 s. 1701]]. Los humidificadores de condensación y los intercambiadores de calor y humedad (ICH) crean un espacio muerto adicional considerable, por lo que no deben usarse o debe elegirse un ICH pediátrico de tamaño adecuado al paciente [[K7 s. 1701]].</p>

  <p><strong>Mantenimiento de la anestesia y manejo del despertar:</strong> en el mantenimiento pueden usarse los agentes del adulto; tras la inducción con sevoflurano, algunos clínicos cambian a isoflurano para el mantenimiento con el fin de reducir la agitación y el delirio del despertar [[K7 s. 1701]]. Si se espera que la cirugía cause dolor posoperatorio, administrar <strong>fentanilo (<code>1–1,5 mcg/kg</code>) o dexmedetomidina IV lenta (<code>0,5 mcg/kg</code>, vigilando la frecuencia cardiaca) <code>15–20 min</code> antes del final del procedimiento</strong> reduce la frecuencia del delirio del despertar y de la agitación [[K7 s. 1701]]. Aunque la CAM es mayor en los niños que en los adultos, los recién nacidos son especialmente sensibles a los efectos depresores miocárdicos de los anestésicos generales, por lo que quizá no toleren las concentraciones necesarias para mantener las condiciones quirúrgicas solo con un agente volátil [[K7 s. 1701]].</p>

  ${sekil('kl19b_ett_lma', 'Calculadora interactiva del tamaño y la profundidad del TET pediátrico, la prueba de fuga, la ML y la ventilación', [
    'Diámetro interno sin balón ≈ 4 + edad/4 mm (prematuro 2,5–3; a término 3–3,5 mm), profundidad en los labios ≈ 12 + edad/2 cm; con ≥4,0 mm se usa con frecuencia un tubo con balón de menor tamaño y una prueba de fuga a 15–25 cm H2O.',
    'En el lactante el tubo debe sobrepasar la glotis 1–2 cm; forzarlo a través de la estrechez cricoidea en menores de 5 años causa edema posoperatorio, estridor y crup; la pala recta y las toallas bajo los hombros/almohadilla en anillo mejoran la visión.',
    'En pacientes de <10 kg se eligen ventilación controlada por presión (PIP 15–18 cm H2O), bolsa de 1 L y un circuito pediátrico corto y rígido; el circuito pediátrico reduce la pérdida por distensibilidad, pero no cambia el espacio muerto (atención al ICH).'
  ])}
</section>

<section class="wrap blk ders-sec" id="kl19b-p1">
  <h2>Part I · Práctica de MTF (verdadero/falso múltiple)</h2>
  <p class="intro">3 preguntas V/F de cinco enunciados sobre los datos del registro POCA del capítulo 42 del K7, las decisiones preoperatorias sobre IVRS, soplos y ayuno, las reglas de monitorización y los principios de vía aérea y ventilación pediátricas.</p>
  <div class="soru-kutu" data-viz="mtf" data-q="kl19b-1"></div>
  <div class="soru-kutu" data-viz="mtf" data-q="kl19b-2"></div>
  <div class="soru-kutu" data-viz="mtf" data-q="kl19b-3"></div>
</section>

<section class="wrap blk ders-sec" id="kl19b-p2">
  <h2>Part II · SOE 3 · Anestesia clínica</h2>
  <div class="card soe-soru">
    <p><strong>Escenario.</strong> Un niño de 4 años y 16 kg de peso acude para una reparación electiva de hernia inguinal. La madre cuenta que el niño hace 10 días tuvo una rinorrea leve y tos sin fiebre. En la exploración se oye en el borde esternal inferior izquierdo un soplo sistólico suave y breve, sin irradiación, y el niño no tiene vía venosa.</p>
    <p><strong>Pregunta.</strong> Explique razonadamente su decisión preoperatoria ante la IVRS y el soplo cardiaco en este niño, su plan de ayuno y premedicación, y su enfoque de la inducción y de la vía aérea y la ventilación.</p>
  </div>
  <h3>Esquema de respuesta</h3>
  <ol class="iskelet">
    <li><strong>Valoración de la IVRS y del soplo cardiaco:</strong> una IVRS viral en las últimas 2–4 semanas aumenta 10 veces las sibilancias perioperatorias y 5 veces el laringoespasmo; si no hay tos intensa, fiebre alta ni antecedentes de vía aérea reactiva, se decide proseguir o posponer según la urgencia quirúrgica y la gravedad de los síntomas; si se prosigue, se considera un anticolinérgico o salbutamol, puede preferirse una ML evitando la intubación, se humidifican los gases y se prolonga la vigilancia en la URPA [[K7 s. 1691–1692]]. Un soplo sistólico suave, breve y sin irradiación en el borde esternal inferior izquierdo de un niño asintomático es compatible con un soplo vibratorio de Still inocente; si no hay síntomas ni rasgos patológicos no se requiere valoración cardiológica ni ecocardiografía, y si acaba de detectarse lo valora el pediatra [[K7 s. 1692]].</li>
    <li><strong>Ayuno y premedicación:</strong> en el niño sano se aplican las reglas de ayuno de la ASA: puede tomar líquidos claros hasta 2 horas antes y una comida ligera, leche o fórmula hasta 6 horas antes (leche materna en el lactante, 4 horas) [[K7 s. 1693]]. En un niño de 4 años con ansiedad por separación y miedo a la vía IV, como premedicación puede darse midazolam oral (0,3–0,5 mg/kg, 20–45 min antes), la opción menos traumática, o dexmedetomidina intranasal (1–2 mcg/kg) [[K7 s. 1693]].</li>
    <li><strong>Plan de inducción, vía aérea y circuito:</strong> como no hay vía IV, tras el midazolam oral se realiza una inducción inhalatoria con sevoflurano sin que el niño lo note (en 70% N2O/30% O2 con incrementos del 0,5%, o con una respiración al 7–8%); si aparece laringoespasmo antes de canalizar la vía IV, se aplica PEEP continua de 10 cm H2O y se tienen preparadas succinilcolina IM (4 mg/kg, máx. 150 mg) y atropina IM (0,02 mg/kg, máx. 0,4 mg) [[K7 s. 1696–1698]]. Para evitar la intubación puede colocarse en este niño de 4 años y 16 kg una ML n.º 2,5 (Tabla 42–6); si hiciera falta intubar, se busca un TET sin balón de 4 + 4/4 = 5,0 mm o uno más pequeño con balón, una profundidad en los labios de 12 + 4/2 = 14 cm y una prueba de fuga a 15–25 cm H2O [[K7 s. 1697, 1699–1700]].</li>
    <li><strong>Monitorización y prevención de la agitación del despertar:</strong> se usan estetoscopio precordial, límites de alarma adecuados a la edad, monitorización de la temperatura (quirófano a ≥26°C) y capnografía de flujo lateral con muestreo cercano al extremo distal y línea corta; se vigila el espacio muerto del ICH y se elige VCV de 6–8 mL/kg o VCP [[K7 s. 1694, 1700–1701]]. Para reducir el delirio del despertar tras una cirugía dolorosa, pueden darse fentanilo (1–1,5 mcg/kg) o dexmedetomidina IV lenta (0,5 mcg/kg) 15–20 min antes del final [[K7 s. 1701]].</li>
  </ol>
  <div class="note"><b>Dibuje/Explique.</b> En el examen oral, enumere con claridad los apartados «soplo vibratorio de Still frente a hallazgos de un soplo patológico», «10 veces más sibilancias y 5 veces más laringoespasmo en la IVRS» y «prueba de fuga a 15–25 cm H2O».</div>
  <div class="note plain"><b>Preguntas adicionales.</b> El examinador puede preguntar cómo corregiría el error de CO2 basal/pico de un capnógrafo de flujo lateral en un lactante de 8 kg (muestreo cercano al extremo distal + línea corta + flujo de 100–150 mL/min) o cuál es la alternativa si en urgencias no se logra una vía venosa (vía intraósea de 18G en la médula tibial).</div>
</section>

<section class="wrap blk ders-sec" id="kl19b-ozet">
  <h2>Resumen</h2>
  <ul class="ozet">
    <li>Según los datos del POCA, el riesgo de parada relacionada con la anestesia pediátrica es de <code>~1,4/10.000</code>, la proporción de lactantes es del <code>55%</code> (mayor riesgo en <code>&lt;1 mes</code>) y la mortalidad del <code>26%</code>; la causa más frecuente son los fármacos (<code>37%</code>; depresión CV por halotano, inyección IV de AL durante el bloqueo caudal tras aspiración negativa), y entre las causas respiratorias predomina el laringoespasmo de la inducción [[K7 s. 1689–1690]].</li>
    <li>Una IVRS en las últimas <code>2–4 semanas</code> aumenta las sibilancias <code>10 veces</code> y el laringoespasmo <code>5 veces</code>; los soplos inocentes se oyen en <code>&gt;30%</code> de los niños; el ayuno de la ASA es de <strong><code>2 h</code> para líquidos claros, <code>4 h</code> para la leche materna y <code>6 h</code> para fórmula/comida ligera</strong> [[K7 s. 1691–1693]].</li>
    <li>En el recién nacido, el sensor de SpO2 (mano derecha/oreja) y el catéter arterial (radial derecha) se colocan en posición <strong>preductal</strong>; en <code>&lt;10 kg</code> el error de la capnografía se corrige con línea corta + muestreo distal + <code>100–150 mL/min</code>; los umbrales de hipoglucemia son <code>&lt;30</code> en el recién nacido, <code>&lt;40</code> en el lactante y <code>&lt;60 mg/dL</code> en el niño [[K7 s. 1694–1695]].</li>
    <li>Si no hay vía IV se elige sevoflurano (<em>inducción furtiva</em>); ante el laringoespasmo, PEEP de <code>10 cm H2O</code>; antes de la anestesia profunda con sevoflurano se mantienen preparadas succinilcolina IM + atropina, y en urgencias se usa un acceso de <code>18G</code> por <strong>vía intraósea</strong> tibial (ante un posible FOP se eliminan las burbujas de aire) [[K7 s. 1696–1698]].</li>
    <li>TET sin balón <code>4 + edad/4</code> mm, profundidad <code>12 + edad/2</code> cm, prueba de fuga <code>15–25 cm H2O</code> y, en lactantes, <code>1–2 cm</code> más allá de la glotis; en <code>&lt;10 kg</code> se usan VCP con <code>15–18 cm H2O</code>, bolsa de <code>1 L</code> y circuito pediátrico rígido (no cambia el espacio muerto; el ICH lo aumenta) [[K7 s. 1699–1701]].</li>
  </ul>
  <div data-viz="tamam" data-modul="klinik" data-bolum="19b"></div>
  <nav class="ders-gec" aria-label="Entre lecciones">
    <a href="#/dersler/klinik/19a">← Anterior: Desarrollo anatomofisiológico pediátrico y diferencias farmacológicas</a>
    <a href="#/dersler/klinik/19c">Siguiente: Fluidoterapia pediátrica, anestesia regional, recuperación y laringoespasmo →</a>
  </nav>
</section>
`,
  };

  function soru(no, kok, kaynak, onermeler) {
    return { no, kok, kaynak, kagit: 'Paper B · Anestesia clínica', onermeler };
  }

  VERI.sorular['kl19b-1'] = soru(
    1,
    '¿Cuáles de los siguientes enunciados sobre los datos de parada cardiaca perioperatoria pediátrica (POCA) y los principios de la valoración preoperatoria son verdaderos?',
    'K7 Capítulo 42 · Anestesia pediátrica',
    [
      {
        t: 'En el registro POCA, el 55% de las paradas cardiacas relacionadas con la anestesia ocurrió en lactantes, y el mayor riesgo corresponde a los recién nacidos de menos de 1 mes.',
        d: true,
        n: 'Verdadero. En el POCA, los lactantes suponen el 55% de las paradas relacionadas con la anestesia y el grupo de <1 mes tiene el mayor riesgo [[K7 s. 1689]].'
      },
      {
        t: 'Una infección viral de las vías respiratorias superiores sufrida 2–4 semanas antes de la anestesia general aumenta aproximadamente 5 veces el riesgo perioperatorio de laringoespasmo y 10 veces el de sibilancias.',
        d: true,
        n: 'Verdadero. Una IVRS viral en las 2–4 semanas previas aumenta 10 veces las sibilancias y 5 veces el laringoespasmo, y además el riesgo de hipoxemia y atelectasia [[K7 s. 1691]].'
      },
      {
        t: 'En los niños sanos, prolongar al máximo el ayuno preoperatorio eleva el pH gástrico y reduce de forma significativa el riesgo de aspiración.',
        d: false,
        n: 'Falso. No hay pruebas de que el ayuno prolongado reduzca el riesgo de aspiración; al contrario, en los niños que reciben líquidos claros unas horas antes de la inducción se ha demostrado un menor volumen residual y un pH gástrico más alto [[K7 s. 1692]].'
      },
      {
        t: 'El soplo de eyección sistólico suave y breve, sin irradiación, que se oye mejor en el borde esternal inferior izquierdo suele ser un soplo vibratorio de Still inocente.',
        d: true,
        n: 'Verdadero. Los soplos sistólicos suaves, breves y sin irradiación que se oyen en el borde esternal inferior izquierdo se deben típicamente al flujo del ventrículo izquierdo a la aorta (soplo vibratorio de Still) [[K7 s. 1692]].'
      },
      {
        t: 'Haber obtenido una aspiración negativa durante un bloqueo caudal garantiza que no se producirá una parada por inyección intravascular del anestésico local.',
        d: false,
        n: 'Falso. El 9% de las paradas relacionadas con fármacos en los datos del POCA se debe a la inyección intravascular de anestésico local, y la mayoría se produjo a pesar de una aspiración negativa antes del bloqueo caudal [[K7 s. 1689]].'
      }
    ]
  );

  VERI.sorular['kl19b-2'] = soru(
    2,
    '¿Cuáles de los siguientes enunciados sobre la monitorización pediátrica, los umbrales de hipoglucemia y las técnicas de inducción son verdaderos?',
    'K7 Capítulo 42 · Anestesia pediátrica',
    [
      {
        t: 'En los recién nacidos, para la saturación de oxígeno preductal, el sensor del pulsioxímetro debe colocarse preferentemente en la mano derecha o en el lóbulo de la oreja.',
        d: true,
        n: 'Verdadero. La mano derecha o el lóbulo de la oreja (y la arteria radial derecha para la canulación arterial), por su posición preductal, reflejan el contenido de O2 carotídeo y retiniano [[K7 s. 1694–1695]].'
      },
      {
        t: 'En los niños de menos de 10 kg, para reducir el error de medida de la capnografía de flujo lateral debe elevarse el flujo de muestreo por encima de 300 mL/min.',
        d: false,
        n: 'Falso. Para reducir el error de CO2 basal falsamente alto/pico falsamente bajo de la capnografía de flujo lateral, el muestreo debe acercarse al extremo distal del TET, acortarse la línea y reducirse el flujo a 100–150 mL/min [[K7 s. 1694]].'
      },
      {
        t: 'El límite de hipoglucemia que exige tratamiento urgente es una glucemia por debajo de 30 mg/dL en los recién nacidos, de 40 mg/dL en los lactantes y de 60 mg/dL en los niños mayores.',
        d: true,
        n: 'Verdadero. Según el K7, los límites de hipoglucemia que requieren tratamiento son <30 en el recién nacido, <40 en el lactante, <60 en el niño y <80 mg/dL en el adulto [[K7 s. 1695]].'
      },
      {
        t: 'Como su coeficiente de partición sangre/gas es bajo, el desflurano causa menos tos y laringoespasmo que el sevoflurano en la inducción inhalatoria de los niños.',
        d: false,
        n: 'Falso. El desflurano y el isoflurano tienen un olor penetrante y causan más tos, pausa respiratoria y laringoespasmo, por lo que se evitan en la inducción inhalatoria pediátrica; se prefiere el sevoflurano [[K7 s. 1697]].'
      },
      {
        t: 'En un paciente pediátrico en urgencias en el que no se logra un acceso intravenoso puede establecerse una infusión intraósea con una aguja de 18 G en los sinusoides medulares de la tibia.',
        d: true,
        n: 'Verdadero. Si el acceso IV es imposible, la aguja IO de 18G en la tibia es el abordaje estándar de PALS/ACLS/trauma y permite administrar todos los fármacos IV a casi la misma velocidad [[K7 s. 1698]].'
      }
    ]
  );

  VERI.sorular['kl19b-3'] = soru(
    3,
    '¿Cuáles de los siguientes enunciados sobre la intubación traqueal pediátrica, los circuitos respiratorios y el manejo de la ventilación son verdaderos?',
    'K7 Capítulo 42 · Anestesia pediátrica',
    [
      {
        t: 'Como el occipucio prominente del lactante fuerza la cabeza en extensión, antes de la intubación debe colocarse al niño con la cabeza totalmente plana, sin almohada bajo los hombros.',
        d: false,
        n: 'Falso. El occipucio prominente del lactante fuerza la cabeza hacia la flexión; esta tendencia se corrige elevando ligeramente los hombros con una toalla y apoyando la cabeza en una almohadilla en anillo [[K7 s. 1699]].'
      },
      {
        t: 'Según la fórmula por edad, en un niño de 4 años el diámetro interno estimado del TET sin balón es de 5,0 mm y la profundidad del tubo en los labios, de 14 cm.',
        d: true,
        n: 'Verdadero. 4 + 4/4 = 5 mm y 12 + 4/2 = 14 cm; además, muchos anestesiólogos ya no usan tubos sin balón de ≥4,0 mm [[K7 s. 1699–1700]].'
      },
      {
        t: 'El tamaño correcto del tubo endotraqueal se confirma cuando el tubo pasa con facilidad por la laringe y se produce una fuga de gas a una presión de 15–25 cm H2O.',
        d: true,
        n: 'Verdadero. La ausencia de fuga a 15–25 cm H2O indica un tubo demasiado grande o un balón hiperinsuflado, y debe corregirse para evitar el edema posoperatorio [[K7 s. 1699–1700]].'
      },
      {
        t: 'Pasar de un circuito respiratorio de adulto a uno pediátrico más corto y rígido reduce de forma notable el espacio muerto mecánico adicional del sistema respiratorio.',
        d: false,
        n: 'Falso. Los circuitos pediátricos reducen la pérdida por distensibilidad; pero como el espacio muerto mecánico adicional lo forman solo la rama distal de la conexión en Y y la parte externa del TET, cambiar de circuito no modifica el espacio muerto (el ICH lo aumenta) [[K7 s. 1701]].'
      },
      {
        t: 'En los niños de menos de 10 kg, los volúmenes corrientes adecuados suelen lograrse con ventilación controlada por presión a una presión inspiratoria máxima de 15–18 cm H2O.',
        d: true,
        n: 'Verdadero. Para evitar el barotrauma en recién nacidos, lactantes y niños pequeños se prefieren la VCP (PIP 15–18 cm H2O en <10 kg) y, en la ventilación manual, una bolsa de 1 L [[K7 s. 1700–1701]].'
      }
    ]
  );
})();
