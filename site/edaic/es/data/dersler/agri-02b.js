VERI.sorular = VERI.sorular || {};
(function () {
  'use strict';

  const K8 = (s) => `[[K8 C2 s. ${s}]]`;
  const sekil = (id, baslik, alt = '') =>
    `<div class="viz"><div class="viz-head"><h3>${baslik}</h3></div><div data-viz="ag02b_${id}"></div><p class="viz-cap" aria-live="polite"></p>${alt ? `<p class="viz-foot">${alt}</p>` : ''}</div>`;

  const NAV = [
    ['yorunge', 'Trayectorias de muerte'],
    ['agri', 'Dolor y coadyuvantes'],
    ['semptom', 'Control de síntomas'],
    ['olum', 'Retirada del soporte'],
    ['pediatri', 'Paliativos pediátricos'],
    ['p1', 'Part I'],
    ['p2', 'Part II'],
    ['ozet', 'Resumen']
  ];

  SAYFALAR['dersler/agri/02b'] = {
    grup: 'dersler',
    eyebrow: 'Dolor · Capítulo 2 · Lección 02b · suplemento de Miller',
    baslik: 'Trayectorias de muerte, control de síntomas al final de la vida, retirada del soporte vital y cuidados paliativos pediátricos',
    lede: `La evolución de la función a lo largo del tiempo orienta la conversación sobre el pronóstico. Al acercarse el final de la vida, el tratamiento del dolor y de la disnea continúa también cuando se retira el soporte ventilatorio. ${K8('75–85')}`,
    html: `
<nav class="wrap ders-nav" aria-label="En esta lección">${NAV.map(([id, ad], i) => `<button type="button" data-scroll="ag02b-${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="ag02b-yorunge">
  <h2>¿Cómo cambia la función a medida que avanza la enfermedad?</h2>
  <p>En la enfermedad avanzada, las familias suelen querer saber qué puede esperar el paciente en la siguiente etapa. La evolución de la función hasta ese momento ofrece un punto de partida para esa conversación. En la insuficiencia cardiaca y en la enfermedad pulmonar obstructiva crónica (EPOC) en particular, una agudización puede causar una pérdida funcional grave y, después, una recuperación parcial. ${K8('75–76')}</p>
  ${sekil('yorunge', 'Nivel funcional a lo largo de la enfermedad', `Se conservan los ejes cualitativos de la Figura 52.10. Cada curva se lee en su propia línea temporal. ${K8('76')}`)}
  <h3>Cómo leer las cuatro trayectorias</h3>
  <ul>
    <li>En la trayectoria de muerte súbita, una persona con un nivel funcional alto puede sufrir de repente una discapacidad grave o morir. ${K8('75–76')}</li>
    <li>En la trayectoria de enfermedad terminal, la función se conserva relativamente bien al principio. Después, la pérdida funcional se acelera y progresa de forma regular. Por eso es importante el cambio del estado funcional a lo largo del tiempo en el cáncer avanzado. ${K8('75–76')}</li>
    <li>En la trayectoria de fallo orgánico hay periodos de recuperación entre los descensos. En la EPOC o en la insuficiencia cardiaca congestiva (ICC), el nivel funcional medido durante el ingreso debe interpretarse dentro de estas fluctuaciones. ${K8('75–77')}</li>
    <li>En la trayectoria de fragilidad, el nivel de partida ya es bajo. La pérdida, que se desarrolla con más lentitud a lo largo del tiempo, tiene un aspecto distinto del descenso final rápido de un paciente con buena función inicial. ${K8('75–76')}</li>
  </ul>
  <h3>¿Qué información cobra peso en el cáncer?</h3>
  <p>En un tumor localizado, las características del foco primario, los focos secundarios, la carga tumoral y el efecto del tratamiento antineoplásico son importantes al estimar la supervivencia. Con la recidiva, la enfermedad metastásica y el periodo final, cambia la relación entre el paciente, el tumor y el tratamiento. Entre las características iniciales del paciente en la Figura 52.11 figuran la edad, el sexo y la comorbilidad. Las características del tumor y los efectos del tratamiento se valoran por separado. En la fase avanzada, la figura muestra la importancia creciente del estado funcional, los síntomas y los hallazgos de laboratorio. ${K8('76')}</p>
  <p>Existen herramientas de predicción específicas para cada tipo de cáncer. Sin embargo, en la enfermedad avanzada es importante preguntar cómo pasa el día el paciente. Por ejemplo, que un paciente con un tumor sólido localmente avanzado o metastásico pase en cama más de la mitad del día es una de las características de los grupos con una supervivencia mediana de seis meses o menos. ${K8('76–77')}</p>
  <ul>
    <li>En el tumor sólido avanzado, entre los demás indicadores del Cuadro 52.5 figuran la alteración de la concentración de calcio, la tromboembolia venosa en una extremidad o la embolia pulmonar, dos o más metástasis cerebrales, la alteración de la marcha por compresión medular y el derrame pericárdico maligno. Un grupo puede presentar una o varias de las características enumeradas. En el ejemplo de la compresión medular, el signo pronóstico es que la compresión afecte a la capacidad de caminar del paciente. ${K8('77')}</li>
    <li>En el adenocarcinoma metastásico de origen primario desconocido o en el carcinoma indiferenciado, el paciente puede ser capaz de cuidarse a sí mismo y, aun así, no poder trabajar. Otros indicadores son la metástasis hepática, ósea o suprarrenal, la recidiva de la enfermedad tras la quimioterapia, la albúmina baja o la pérdida de peso en los últimos seis meses. ${K8('77')}</li>
  </ul>
  <div class="note ag02b-uyari"><b>Nota del Atlas · Cuadro 52.5 y Tabla 52.2.</b> En la edición turca se imprimió el signo «menor que» para el calcio y para la creatinina en la cirrosis; en el texto original en inglés de la misma edición, estos valores son &gt;11,2 mg/dL y &gt;1,5 mg/dL, respectivamente. Como la unidad de la albúmina y el sentido de la pérdida de peso en el Cuadro 52.5 son dudosos en ambos idiomas, estos dos no se han usado como umbrales clínicos numéricos. ${K8('77–78')}</div>
  <h3>Pronóstico en el fallo orgánico</h3>
  <p>Las puntuaciones de mortalidad de la UCI son más útiles para valorar a los grupos de pacientes de los estudios clínicos. Pacientes con la misma puntuación pueden seguir evoluciones distintas. Si la supervivencia mediana de un grupo es de seis meses, ese tiempo describe el centro de la distribución. No implica que una persona vaya a morir necesariamente en ese plazo. La Tabla 52.2 también define los grupos de pacientes con enfermedades no oncológicas con una supervivencia mediana de seis meses o menos. Se desconoce la exactitud de la predicción de estas características en el paciente individual. ${K8('76–78')}</p>
  <ul>
    <li><b>Insuficiencia cardiaca.</b> El modelo de Seattle estima la supervivencia de uno a tres años. Es más difícil determinar que un paciente concreto ha entrado en su último año. La necesidad de ingreso, la taquicardia, la hipotensión, la fracción de eyección baja y la creatinina elevada son signos desfavorables. En los pacientes ingresados por descompensación aguda, la edad avanzada y la EPOC concomitante se asocian a una menor supervivencia al año. ${K8('76–77')}</li>
    <li><b>Demencia.</b> La edad avanzada, la inmovilidad, la disnea y la dificultad para la ingesta oral aumentan la probabilidad de muerte en seis meses. La aparición de una infección o la incapacidad para comer supone un cambio importante en el curso de la enfermedad. ${K8('77')}</li>
    <li><b>EPOC.</b> El índice BODE valora conjuntamente el índice de masa corporal, la obstrucción al flujo aéreo, la disnea y la capacidad de ejercicio. Como exige una prueba de marcha de seis minutos, su uso a pie de cama es difícil. La ventilación mecánica de más de tres días y la imposibilidad de lograr una extubación con éxito son signos desfavorables. ${K8('77')}</li>
    <li><b>Insuficiencia hepática.</b> En la cirrosis descompensada, el MELD es una de las herramientas usadas para predecir el pronóstico. La aparición de encefalopatía hepática o de síndrome hepatorrenal también se asocia a un mal pronóstico. ${K8('77')}</li>
    <li><b>Diálisis.</b> En los pacientes con enfermedad renal crónica en diálisis, la esperanza de vida notificada es de aproximadamente el 16–33% de la de un grupo de comparación de edad y sexo similares. En los pacientes en diálisis de más de sesenta y cinco años, la supervivencia a diez años es del 3,1%. La pérdida funcional, la desnutrición y las enfermedades concomitantes influyen negativamente en el pronóstico. ${K8('77')}</li>
    <li><b>Suspensión de la diálisis.</b> Aproximadamente el 20% de las muertes anuales de los pacientes en diálisis sigue a la interrupción del soporte. La supervivencia media notificada tras suspender la diálisis es de 8–12 días. ${K8('77')}</li>
  </ul>
  <h3>Cómo leer la Tabla 52.2 a pie de cama</h3>
  <div class="tbl-wrap">
    <table class="tbl"><thead><tr><th>Diagnóstico y criterio de entrada</th><th>Características asociadas</th></tr></thead><tbody>
      <tr><th scope="row">Ingreso por insuficiencia cardiaca NYHA III–IV; al menos tres características adicionales</th><td>Edad >70, fracción de eyección del ventrículo izquierdo ≤20%, PCR >3,5 mg/L, BNP >950 pg/mL, troponina I >0,4 ng/mL, cuatro ingresos o un reingreso en un plazo de dos meses, dependencia en al menos dos actividades de la vida diaria o necesidad de cuidados domiciliarios tras el alta, pérdida de peso en dos meses o albúmina &lt;2,5 g/dL. También se tienen en cuenta los antecedentes de shock, arritmia, parada cardiaca, reanimación o ventilación. ${K8('78')}</td></tr>
      <tr><th scope="row">Otros indicadores en la insuficiencia cardiaca</th><td>Presión sistólica &lt;110 mmHg, creatinina >2 mg/dL o BUN >40 mg/dL, sodio &lt;135 mEq/L, enfermedad vascular periférica o cerebrovascular. Pueden coexistir diabetes, demencia, EPOC, cirrosis y cáncer. ${K8('78')}</td></tr>
      <tr><th scope="row">Ingreso en el hospital o en un centro de cuidados por demencia avanzada; al menos una característica adicional</th><td>El cuadro básico lo forman la dependencia total en las actividades diarias, el encamamiento, la incontinencia urinaria y fecal y la pérdida de la comunicación verbal. Entre las características adicionales figuran un IMC &lt;18,5 kg/m², la disminución de la ingesta o una pérdida de peso marcada, las úlceras por presión, la comorbilidad, tener más de 90 años, el sexo masculino y los antecedentes de sonda de alimentación o de aspiración. ${K8('78')}</td></tr>
      <tr><th scope="row">Cirrosis descompensada; distinguir el contexto del ingreso agudo</th><td>Para la cirrosis descompensada se notifica un MELD ≥21. En el paciente descompensado ingresado por enfermedad hepática aguda se tienen en cuenta un MELD ≥18, la necesidad de cuidados intensivos por una descompensación grave, el síndrome hepatopulmonar o el síndrome hepatorrenal de progresión rápida. Entre las razones para los cuidados intensivos figuran la hipotensión que requiere vasopresores y la ictericia. ${K8('78')}</td></tr>
      <tr><th scope="row">Ingreso por agudización grave de la EPOC, nueva dependencia de oxígeno, PaO₂ ≤55 y PaCO₂ ≥50 mmHg; al menos tres características adicionales</th><td>Edad >70, insuficiencia cardiaca derecha, reingreso en dos meses o antecedentes de intubación y ventilación previas. Son importantes la necesidad de ayuda y cuidados intensos antes del ingreso, la dependencia en al menos tres actividades de la vida diaria o la necesidad de cuidados domiciliarios tras el alta. ${K8('78')}</td></tr>
      <tr><th scope="row">Hallazgos nutricionales y renales en la EPOC</th><td>Una pérdida de peso de al menos 2,3 kg, una albúmina &lt;2,5 g/dL o un IMC &lt;18 kg/m² sugieren malnutrición. La creatinina >2 mg/dL también es una de las características adicionales de la tabla. ${K8('78')}</td></tr>
    </tbody></table>
  </div>
</section>

<section class="wrap blk ders-sec" id="ag02b-agri">
  <h2>Elegir la vía de administración y el tratamiento del dolor</h2>
  <p>Una lesión bucal, las náuseas o la alteración de la deglución durante el proceso de la muerte pueden impedir el uso de fármacos orales. Los procedimientos vasculares frecuentes y la deshidratación también dificultan el acceso venoso. La vía de administración se elige teniendo en cuenta ambos problemas. ${K8('77')}</p>
  <ul>
    <li>La infusión subcutánea puede reducir las punciones vasculares repetidas, sobre todo en la administración de opioides. También se ha señalado, al discutir la seguridad de esta vía, que algunas inyecciones intramusculares llegan en realidad al tejido subcutáneo. ${K8('77')}</li>
    <li>También pueden administrarse por vía subcutánea las benzodiazepinas, algunos antieméticos, antibióticos, neurolépticos y líquidos. Al cambiar de vía con los opioides, el factor de conversión más adecuado es objeto de debate. ${K8('77')}</li>
    <li>Existen estudios que respaldan la administración mucosa, sublingual y rectal de los opioides. En el dolor refractario en particular, la infusión epidural continua o la bomba intratecal son otra opción. ${K8('77')}</li>
  </ul>
  ${sekil('agri', '¿En qué tejido termina una infusión subcutánea?', `El extremo de la cánula se ve en el tejido adiposo, por encima de la capa muscular. ${K8('77')}`)}
  <h3>Determinar el origen del dolor</h3>
  <p>La frecuencia del dolor en los tumores sólidos es del 15–90%. El tipo y el estadio del tumor, así como la edad y el sexo del paciente y la población estudiada, influyen en este amplio rango. La causa más frecuente es el propio tumor. En aproximadamente una quinta parte de los pacientes, el tratamiento del cáncer también causa dolor. ${K8('77')}</p>
  <p>En un seguimiento prospectivo de 2118 pacientes con cáncer que usaron la escalera analgésica de la OMS, el 76% refirió alivio con pocos efectos adversos. En cambio, en la fase avanzada, el 60–90% de los pacientes describe un dolor que altera la función diaria, el sueño o el estado de ánimo. El apoyo psicológico, la quimioterapia paliativa, la radioterapia y los procedimientos realizados por el especialista en dolor pueden complementar el tratamiento en pacientes seleccionados. ${K8('77')}</p>
  <p>Los tumores de mama, pulmón, riñón y próstata metastatizan con frecuencia al hueso. Tanto las lesiones osteoblásticas, en las que predomina la formación de hueso, como las osteolíticas, en las que predomina la destrucción ósea, pueden causar un dolor intenso. En el cáncer de mama, de próstata o de endometrio, el tratamiento hormonal también puede ser beneficioso. ${K8('77')}</p>
  <p>El efecto analgésico de la radioterapia paliativa aplicada a la metástasis ósea puede tardar varias semanas. El uso de dexametasona por vía oral, subcutánea o intravenosa se basa en la opinión de expertos y en pocos estudios pequeños. En una indicación oncológica adecuada puede considerarse el ácido zoledrónico o el pamidronato. ${K8('79–80')}</p>
  <p>Los antiinflamatorios no esteroideos (AINE) pueden ser útiles en el dolor óseo. No hay consenso sobre el beneficio adicional de usarlos junto con un opioide. En algunos pacientes se plantean los esteroides epidurales, la vertebroplastia, la cifoplastia, la cirugía o el catéter intratecal. ${K8('77–80')}</p>
  <h3>¿Qué característica cambia la elección del coadyuvante?</h3>
  <p>En el cáncer avanzado, la frecuencia del dolor neuropático es del 17–28%. Al elegir el tratamiento es importante la esperanza de vida. Si hay que aumentar la dosis de un fármaco de forma gradual, puede no haber tiempo suficiente para alcanzar su dosis eficaz. Para los detalles del dolor neuropático y del dolor oncológico puede consultarse la lección <a href="#/dersler/agri/01d">Dolor 01d</a>. ${K8('80')}</p>
  <div class="tbl-wrap">
    <table class="tbl"><thead><tr><th>Situación clínica</th><th>Opción de la Tabla 52.3 y limitación</th></tr></thead><tbody>
      <tr><th scope="row">Varios mecanismos de dolor</th><td>La dexametasona o la prednisona pueden usarse en el dolor óseo y neuropático, en el dolor por linfedema, en la cefalea y en la obstrucción intestinal. ${K8('78')}</td></tr>
      <tr><th scope="row">Dolor neuropático y depresión</th><td>Entre los antidepresivos tricíclicos puede considerarse la amitriptilina o la desipramina. La desipramina, una amina secundaria, puede causar menos efectos adversos. Aunque son menos eficaces que los tricíclicos, los IRSN como la duloxetina y el milnaciprán pueden ser la primera opción por su mejor perfil de efectos adversos. La evidencia del efecto analgésico de los ISRS, como la paroxetina y el citalopram, es más limitada. ${K8('78')}</td></tr>
      <tr><th scope="row">Cansancio o tendencia a la somnolencia</th><td>La evidencia de eficacia analgésica del bupropión es escasa. El hecho de que sea menos sedante que algunos otros antidepresivos puede justificar que se valore su uso en un paciente cansado o somnoliento. ${K8('79')}</td></tr>
      <tr><th scope="row">Otros coadyuvantes sistémicos</th><td>Los efectos adversos limitan el uso sistémico de la tizanidina y de la clonidina. El libro menciona el respaldo limitado de los estudios para la tizanidina y el uso neuroaxial de la clonidina. La evidencia notificada para la combinación de THC/cannabidiol en el dolor oncológico no puede generalizarse a otros preparados de cannabinoides, incluidos la nabilona y el THC solo. ${K8('79')}</td></tr>
      <tr><th scope="row">Dolor localizado</th><td>Pueden considerarse los anestésicos locales tópicos, el parche de capsaicina al 8% de alta concentración en la neuralgia posherpética y los AINE tópicos, como el diclofenaco, en el dolor musculoesquelético focal. La tabla también incluye, aparte del parche al 8%, las cremas de capsaicina al 0,25–0,75%. El antidepresivo tricíclico tópico se usa en el prurito y también puede probarse en el dolor. No se ha demostrado la eficacia analgésica de las cremas que combinan varios fármacos. ${K8('79')}</td></tr>
      <tr><th scope="row">Dolor neuropático resistente a opioides</th><td>Si no hay depresión asociada, la gabapentina o la pregabalina pueden estar entre las primeras opciones coadyuvantes. La respuesta a estos fármacos, que actúan sobre los canales de calcio de tipo N centrales, varía de un paciente a otro. ${K8('79')}</td></tr>
      <tr><th scope="row">Respuesta insuficiente a los primeros coadyuvantes</th><td>La evidencia es limitada para la oxcarbazepina, la lamotrigina, el topiramato, la lacosamida, el valproato, la carbamazepina y la fenitoína. El perfil de efectos adversos de los fármacos de nueva generación puede influir en la elección. ${K8('79')}</td></tr>
      <tr><th scope="row">Crisis de dolor o ansiedad asociada</th><td>Entre los fármacos que actúan sobre el canal de sodio figuran la mexiletina y la lidocaína intravenosa. La evidencia es más sólida para la lidocaína intravenosa. Los datos analgésicos de la lacosamida son escasos. En el dolor neuropático con ansiedad asociada, la evidencia del clonazepam es limitada. Parte de los datos del baclofeno procede de la neuralgia del trigémino. ${K8('79')}</td></tr>
      <tr><th scope="row">Fármacos que actúan sobre el receptor NMDA</th><td>La ketamina y la memantina pertenecen a este grupo. En la enfermedad avanzada se ha comunicado una experiencia clínica favorable con la ketamina intravenosa en la crisis de dolor intenso. La evidencia del uso oral y de la eficacia analgésica general es limitada. ${K8('79')}</td></tr>
      <tr><th scope="row">Dolor óseo</th><td>Los bifosfonatos, como el pamidronato, el ibandronato y el clodronato, pueden reducir el dolor y los eventos relacionados con el esqueleto. La osteonecrosis mandibular y la insuficiencia renal son importantes en la elección. La calcitonina puede ser bien tolerada, pero su evidencia es escasa. Los efectos sobre la médula ósea y la necesidad de conocimientos especializados limitan el uso del estroncio-89 y del samario-153. ${K8('79')}</td></tr>
    </tbody></table>
  </div>
  <h3>Valoración en cuidados intensivos y seguridad de los opioides</h3>
  <p>Las heridas quirúrgicas, los dispositivos de monitorización invasiva y la inmovilidad contribuyen al dolor en cuidados intensivos. El paciente intubado puede no ser capaz de comunicar su dolor con palabras. La Escala Conductual del Dolor (BPS) y la Herramienta de Observación del Dolor en Cuidados Críticos (CPOT) comparten elementos para valorar la expresión facial, el movimiento corporal y la adaptación al ventilador. ${K8('80')}</p>
  <p>En el estudio SUPPORT, según lo notificado por los cuidadores, la mitad de los pacientes que murieron en el hospital había tenido dolor moderado o intenso durante al menos la mitad de sus últimos tres días. En un estudio posterior se comunicó que la valoración y el tratamiento en cuidados intensivos habían mejorado. ${K8('80')}</p>
  <ul>
    <li>De 1068 pacientes de seis centros de EE. UU., el 70% había recibido opioides en la última semana y el 47%, en las últimas 24 horas. La frecuencia de uso varía entre países. Por sí sola, esta frecuencia no muestra el efecto del opioide sobre la supervivencia. ${K8('80')}</li>
    <li>En el estudio retrospectivo de Morita con 209 pacientes no se halló asociación entre el uso de opioides o sedantes en las últimas 48 horas y la supervivencia. En un estudio más pequeño tampoco se observó relación entre la velocidad de aumento de la dosis y el momento de la muerte. En ese estudio, las dosis totales de morfina fueron bajas. ${K8('80')}</li>
    <li>En el estudio de Portenoy había una relación débil entre la dosis total de opioide y el tiempo hasta la muerte. Incluso al valorarla junto con otras variables, explicaba menos del 10% de la variabilidad. La opinión general de los expertos es que los opioides titulados según el dolor no aceleran la muerte. Por eso, para justificar un tratamiento opioide adecuado no suele ser necesario recurrir al principio del doble efecto, según el cual el beneficio buscado se acompaña de un daño previsto. ${K8('80')}</li>
    <li>En el paciente con cáncer con probabilidad de supervivencia prolongada tras el tratamiento y pronóstico incierto, también se valora el riesgo de dependencia y de uso indebido. La intensidad del dolor y la respuesta al tratamiento orientan la titulación. ${K8('80')}</li>
  </ul>
  <h3>¿Quién puede beneficiarse de un procedimiento?</h3>
  <p>El 10–20% de los pacientes con cáncer sigue con dolor a pesar del tratamiento parenteral. En el dolor abdominal por cáncer de páncreas puede considerarse el bloqueo o la neurólisis del plexo celíaco y, en el dolor pélvico, el bloqueo o la neurólisis del plexo hipogástrico superior. El bloqueo de un nervio periférico o la inyección en un punto gatillo son opciones menos invasivas. Los detalles técnicos están en la lección <a href="#/dersler/agri/01g">Dolor 01g</a>. ${K8('80')}</p>
  <p>Al planificar un procedimiento se valoran el riesgo de hemorragia por coagulopatía o trombocitopenia y el riesgo de infección por inmunosupresión. La analgesia epidural o intratecal puede reducir la puntuación del dolor y la necesidad de opioides orales. Así pueden atenuarse los efectos adversos sistémicos, como el estreñimiento y la sedación. ${K8('80')}</p>
  <p>En 202 pacientes con cáncer y dolor refractario, se comparó un sistema intratecal implantado con el tratamiento médico integral. En el grupo intratecal hubo menos cansancio y menos depresión del nivel de conciencia. Las proporciones de supervivientes a los seis meses fueron del 53,9% y del 37,2%, respectivamente. El libro presenta esta diferencia como una tendencia favorable a la supervivencia. ${K8('80')}</p>
</section>

<section class="wrap blk ders-sec" id="ag02b-semptom">
  <h2>Valorar los síntomas del final de la vida, de las náuseas al delirio</h2>
  <p>Al valorar las náuseas, primero se investiga qué estímulo desencadena la molestia. La quimioterapia, el movimiento, la ansiedad y la estasis gastrointestinal pueden actuar sobre el centro del vómito por vías distintas. La presión intracraneal elevada también es una posible causa. ${K8('80–81')}</p>
  <div class="tbl-wrap">
    <table class="tbl"><thead><tr><th>Estímulo</th><th>Vía y neurotransmisores implicados</th></tr></thead><tbody>
      <tr><th scope="row">Ansiedad</th><td>En la aferencia que llega a través de la corteza cerebral interviene el GABA. ${K8('81')}</td></tr>
      <tr><th scope="row">Movimiento</th><td>En los núcleos vestibulares intervienen la histamina y la acetilcolina. ${K8('81')}</td></tr>
      <tr><th scope="row">Fármacos o cambios bioquímicos</th><td>En la zona gatillo quimiorreceptora intervienen la dopamina y la serotonina. ${K8('81')}</td></tr>
      <tr><th scope="row">Estasis gástrica, estreñimiento u obstrucción</th><td>Desde el tubo digestivo llegan aferencias mediadas por la dopamina y la serotonina. En el centro del vómito intervienen la histamina, la acetilcolina y la serotonina. ${K8('81')}</td></tr>
    </tbody></table>
  </div>
  ${sekil('semptom', '¿De dónde procede el estímulo que desencadena las náuseas?', `Contexto anatómico de las vías de la Figura 52.12. El punto del tronco encefálico señala la región correspondiente; los núcleos individuales no se distinguen en la imagen. ${K8('81')}`)}
  <h3>Elección del antiemético y obstrucción intestinal maligna</h3>
  <p>El paciente que recibe quimioterapia puede esperar náuseas y vómitos en la siguiente administración. En el enfoque de la ASCO de 2011 que recoge Miller, en los regímenes con mayor potencial emetógeno se usan conjuntamente un antagonista de 5-HT₃, como el ondansetrón, la dexametasona y un antagonista de NK₁, como el aprepitant. Las benzodiazepinas también pueden ser útiles. ${K8('80')}</p>
  <p>En cuidados paliativos, si las náuseas no se deben a la quimioterapia ni a la radioterapia, no se ha comunicado evidencia de nivel 1a o 1b que oriente la elección del fármaco. Si el síntoma persiste, puede ser útil el tratamiento antiemético pautado de forma regular, con medicación adicional cuando sea necesario. ${K8('80')}</p>
  <ul>
    <li>Un tumor abdominal puede obstruir de forma parcial o completa el tránsito intestinal. Si la obstrucción se trata sin cirugía, entre los coadyuvantes de primera línea figuran el octreótido o un anticolinérgico, como un derivado de la hioscina o el glicopirronio, en combinación con un glucocorticoide. El octreótido es un análogo de la somatostatina. La tabla recoge el uso de estos fármacos junto con un glucocorticoide en pacientes que no se someten a cirugía. ${K8('79, 81')}</li>
    <li>En los pacientes con una esperanza de vida inferior a dos meses, los resultados de la cirugía son malos. Puede considerarse un stent gastrointestinal. Mientras se discuten otras opciones, la descompresión nasogástrica busca aliviar al paciente en poco tiempo. ${K8('81')}</li>
    <li>En el paciente con síntomas refractarios al tratamiento, la gastrostomía de descompresión es una opción. Este método puede permitir que se evacúe el contenido gástrico y que el paciente siga saboreando los alimentos. ${K8('81')}</li>
  </ul>
  <h3>Hablar con la familia sobre la nutrición y los líquidos</h3>
  <p>La dificultad para tragar, las náuseas y la obstrucción pueden reducir tanto la ingesta de alimentos como la de líquidos. En la conversación se abordan el miedo del paciente y de sus allegados a que pase hambre, así como sus valores culturales o religiosos. En la enfermedad avanzada, la sensación de hambre puede disminuir. Los cuidados de la boca, los trocitos de hielo o las torundas bucales húmedas pueden aliviar la sensación de sed. ${K8('81')}</p>
  <p>La nutrición enteral o parenteral y la hidratación son intervenciones médicas. Con la familia se habla de qué beneficio se espera y de qué problema dificultaría el tratamiento. La sobrecarga de líquidos puede causar disnea y edema. Pueden aparecer diarrea y náuseas. La sonda de gastrostomía puede salirse o taponarse. ${K8('81')}</p>
  <p>Entre las situaciones en las que el libro comunica un beneficio del soporte figuran el ictus agudo o el traumatismo craneoencefálico, la enfermedad crítica de corta duración, el cáncer de orofaringe y el estado vegetativo persistente. Menciona un posible beneficio en la esclerosis lateral amiotrófica bulbar. Se valoran conjuntamente el diagnóstico del paciente y el resultado clínico esperado. ${K8('81')}</p>
  <p>En el cáncer avanzado, el soporte con líquidos puede aliviar los signos de delirio en algunos pacientes. En la mayoría de los pacientes con cáncer avanzado no se ha demostrado un beneficio en la supervivencia. Si hay un objetivo concreto, el soporte con líquidos o con nutrición puede probarse durante un tiempo limitado. Mientras tanto, se vigilan conjuntamente la mejoría buscada y los posibles efectos adversos. En la demencia avanzada, la sonda de alimentación percutánea no previene la neumonía ni prolonga la supervivencia. ${K8('81')}</p>
  <h3>La disnea referida por el paciente</h3>
  <p>La disnea es la molestia respiratoria que siente la persona. Medir la frecuencia respiratoria u observar el esfuerzo respiratorio no basta para medir la intensidad de esta experiencia. Los pacientes de la UCI capaces de expresarse refirieron la disnea como el síntoma más molesto, independientemente de que recibieran o no ventilación mecánica. Puede aumentar al acercarse la muerte, incluso en quienes no tienen una enfermedad cardiaca o pulmonar conocida. ${K8('81')}</p>
  <p>Si hay derrame pleural, un procedimiento como la toracocentesis puede eliminar la causa. El flujo de aire con un ventilador y la rehabilitación pulmonar son otras opciones que pueden aliviar el síntoma. Los objetivos de drenar el derrame y de dirigir un flujo de aire a la cara son distintos. En el primero, la intervención se dirige a la patología que contribuye a la disnea y, en el segundo, a la molestia que siente el paciente. En la disnea refractaria existen estudios que respaldan los opioides a dosis bajas. ${K8('81')}</p>
  <p>En un estudio doble ciego de diseño cruzado con 48 pacientes con EPOC, se comunicó con 20 mg al día de morfina de liberación prolongada una mejoría marcada de la disnea con pocos efectos adversos. Esta cifra es la dosis diaria usada en el estudio. Los estudios que investigan el efecto de las benzodiazepinas solas o junto con un opioide son pequeños y sus resultados no son uniformes. ${K8('81')}</p>
  <h3>Duelo, depresión y ansiedad</h3>
  <p>Al final de la vida se han descrito frecuencias del 5–30% para la depresión y del 7–13% para la ansiedad. Las cargas sociales, económicas, espirituales y físicas de la enfermedad grave contribuyen al malestar psicológico. En el paciente retraído se consideran por separado la depresión, el duelo y el delirio. ${K8('81–82')}</p>
  <p>Puede preguntarse al paciente si se siente deprimido y si ha disminuido su interés por las actividades que antes disfrutaba. En cuidados paliativos, este cribado de dos preguntas tiene una sensibilidad del 91% y una especificidad del 68%. Dicho de otro modo, la mayoría de los pacientes con depresión se detecta en el cribado, pero también pueden responder de forma positiva pacientes sin depresión. Por eso, un resultado positivo es un punto de partida para una entrevista detallada. Ante un cribado positivo o ante ideas de hacerse daño a uno mismo o a otros, es necesario derivar a psiquiatría o a un centro con experiencia en el tema. ${K8('82')}</p>
  <div class="tbl-wrap">
    <table class="tbl"><thead><tr><th>Característica que se explora en la entrevista</th><th>Patrón esperado en el duelo y en la depresión</th></tr></thead><tbody>
      <tr><th scope="row">Foco de la pérdida y cambio a lo largo del tiempo</th><td>En el duelo, el malestar puede centrarse en una pérdida concreta. Llega en oleadas y puede atenuarse con el tiempo. En la depresión, el abatimiento es continuo y se extiende a muchos ámbitos de la vida. ${K8('82')}</td></tr>
      <tr><th scope="row">Interés y esperanza</th><td>La persona en duelo puede interesarse por una actividad y disfrutarla aunque no pueda participar físicamente. La esperanza puede cambiar de rumbo con el tiempo. En la depresión predominan la pérdida generalizada de interés, la anhedonia y la desesperanza persistente. ${K8('82')}</td></tr>
      <tr><th scope="row">Autoestima y culpa</th><td>En el duelo, aunque haya desamparo o arrepentimiento por hechos concretos, la autoestima puede conservarse. En la depresión, la persona puede sentirse sin valor y experimentar una culpa generalizada y excesiva. ${K8('82')}</td></tr>
      <tr><th scope="row">Ideas de muerte</th><td>Durante el duelo puede aparecer un deseo pasajero y pasivo de que la muerte llegue pronto. Si el deseo de morir ocupa de forma persistente los pensamientos del paciente, hay que evaluar si presenta depresión. ${K8('82')}</td></tr>
    </tbody></table>
  </div>
  <p>En el paciente con una esperanza de vida más larga puede considerarse un ISRS o un inhibidor de la monoaminooxidasa. Según el libro, estos fármacos tardan de uno a dos meses en empezar a actuar. En el paciente con cáncer con semanas o pocos meses de vida, el efecto del metilfenidato puede empezar en uno a tres días. Se ha comunicado que en la depresión y en el cansancio suele ser bien tolerado. ${K8('82')}</p>
  <h3>Decidir hasta dónde estudiar las causas del delirio</h3>
  <p>Se ha comunicado delirio en el 28–88% de las personas con enfermedad terminal, y su frecuencia aumenta al acercarse la muerte. El Método de Evaluación de la Confusión (CAM, por sus siglas en inglés) se ha estudiado en cuidados paliativos. El delirio puede alterar la capacidad de participar en las decisiones de tratamiento, incluida la cirugía. La mayoría de los pacientes que se recuperan recuerda el episodio y lo vive con angustia. ${K8('82')}</p>
  <p>En aproximadamente la mitad, el delirio puede resolverse. La menor edad, la alteración más leve y la ausencia de fallo orgánico se asocian a una mayor probabilidad de resolución. En un paciente con una calidad de vida previa aceptable, investigar los factores reversibles puede ser un objetivo de la atención. En un paciente cuya muerte se espera en horas o días y que ya estaba casi en coma, se valora de otra manera la carga de las pruebas adicionales. ${K8('82–83')}</p>
  <div class="tbl-wrap">
    <table class="tbl"><thead><tr><th>Causa posible</th><th>Anamnesis, exploración y pruebas seleccionadas</th></tr></thead><tbody>
      <tr><th scope="row">Alteración metabólica o hematológica</th><td>Se buscan hipercalcemia, hipo/hipernatremia, deshidratación y alteraciones de la glucemia. También pueden considerarse la anemia o la coagulación intravascular diseminada. El hemograma completo y el panel metabólico contribuyen a la valoración inicial. ${K8('82–83')}</td></tr>
      <tr><th scope="row">Fallo orgánico e hipoxia</th><td>La insuficiencia renal, hepática y respiratoria son causas posibles. Se valora la saturación de oxígeno. Como un paciente puede tener varias causas a la vez, detectar una alteración metabólica no excluye revisar los antecedentes de medicación. Según la pregunta clínica, pueden elegirse la gasometría arterial, las pruebas de coagulación o la medición de la hormona estimulante del tiroides. ${K8('82–83')}</td></tr>
      <tr><th scope="row">Fármacos o abstinencia</th><td>Se revisa el uso de opioides, benzodiazepinas, anticolinérgicos y esteroides. La abstinencia de alcohol o de benzodiazepinas también puede causar delirio. ${K8('82–83')}</td></tr>
      <tr><th scope="row">Infección o enfermedad del sistema nervioso central</th><td>Pueden investigarse la neumonía, la infección urinaria y la sepsis. También se consideran la enfermedad leptomeníngea y el estado epiléptico no convulsivo. La elección del análisis de orina, la radiografía de tórax, el EEG o la TC/RM cerebral depende de la sospecha y del objetivo de la atención. ${K8('82–83')}</td></tr>
    </tbody></table>
  </div>
  <p>En el delirio hipoactivo, el hallazgo más llamativo puede ser la inatención y la menor interacción con el entorno en lugar de la agitación. El paciente que parece tranquilo también puede sufrir. No hay consenso sobre el tratamiento del tipo hipoactivo. La evidencia de las recomendaciones de fármacos específicas del entorno de cuidados paliativos es limitada. ${K8('83')}</p>
  <p>El libro señala que pueden usarse antipsicóticos clásicos y atípicos, y que en el delirio terminal refractario puede ser necesaria la sedación paliativa como último recurso. Para el marco general del delirio puede consultarse la lección sobre la <a href="#/dersler/klinik/20b">función cerebral y el delirio en el paciente anciano</a>. ${K8('83')}</p>
  <h3>Dos objetivos distintos en la hemorragia</h3>
  <p>La coagulopatía o el tumor pueden causar hemorragia. Si los objetivos del paciente y la esperanza de vida lo permiten, pueden valorarse el ácido tranexámico, la embolización o la cirugía. La pérdida masiva de sangre es rara. Puede ser muy impactante para el paciente y sus allegados, y no existe ningún estudio aleatorizado que muestre la mejor manera de manejar la crisis. ${K8('83')}</p>
  <p>Durante la crisis no se deja solo al paciente. La compresión, la aspiración y las toallas oscuras son medidas prácticas. Entre los fármacos usados para la sedación y la amnesia figuran las benzodiazepinas, los opioides y la ketamina. El objetivo de estas medidas es reducir el malestar del paciente. ${K8('83')}</p>
</section>

<section class="wrap blk ders-sec" id="ag02b-olum">
  <h2>Reconocer el proceso de la muerte y retirar el soporte ventilatorio</h2>
  <p>Según los datos de EE. UU. que recoge Miller, más de 500.000 personas mueren cada año en la UCI. La familia puede preguntar cómo cambiará la respiración o si el paciente responderá. El momento de aparición de los signos varía entre personas. 24 horas antes de la muerte, el 84% de los pacientes presentaba somnolencia o coma. La acrocianosis y la pérdida del pulso radial se observaron, de media, una hora antes. ${K8('83')}</p>
  <h3>Cambios que pueden observarse en las últimas horas</h3>
  <div class="tbl-wrap">
    <table class="tbl"><thead><tr><th>Observación</th><th>¿Cómo puede explicarse a la familia?</th></tr></thead><tbody>
      <tr><th scope="row">Función y piel</th><td>Puede aparecer debilidad, incapacidad para mantener la higiene, para girarse en la cama y para levantar la cabeza de la almohada. Pueden surgir enrojecimiento en las prominencias óseas, pérdida de la integridad de la piel o úlceras. El gesto de fruncir el rostro y la tensión alrededor de la frente y las cejas pueden ser signos de dolor. ${K8('84')}</td></tr>
      <tr><th scope="row">Nutrición, líquidos y ojos</th><td>La disminución de la ingesta puede acompañarse de pérdida de peso y de masa muscular y de adelgazamiento de las sienes. La boca y la conjuntiva pueden resecarse. También puede aparecer edema periférico por hipoalbuminemia. Cuando los párpados no cierran por completo, la parte blanca del ojo puede quedar visible. ${K8('84')}</td></tr>
      <tr><th scope="row">Circulación y función renal</th><td>Pueden aparecer taquicardia y enfriamiento de las extremidades. La orina puede oscurecerse y la diuresis puede disminuir o cesar. Pueden observarse cianosis periférica o central, moteado reticular de la piel y acumulación de sangre en las venas superficiales. Estos hallazgos se interpretan en conjunto y dentro de la evolución general del paciente. ${K8('83–84')}</td></tr>
      <tr><th scope="row">Conciencia y comunicación</th><td>El paciente puede tener dificultad para encontrar las palabras. A las respuestas breves, monosilábicas o retrasadas puede seguirles la pérdida de la respuesta verbal. La reacción a un estímulo verbal o táctil puede disminuir de forma gradual. Cuando se despierta al paciente, puede costarle mantenerse alerta. Pueden observarse inquietud, gemidos o delirio terminal. El ritmo de sueño y vigilia puede invertirse o pueden verse movimientos repetitivos sin finalidad. ${K8('84')}</td></tr>
      <tr><th scope="row">Respiración y deglución</th><td>La respiración, que primero se acelera, puede hacerse más lenta, y el volumen de aire de cada respiración puede disminuir. Pueden aparecer apnea, respiración de Cheyne–Stokes o respiración agónica. La dificultad para tragar, la tos, la sensación de ahogo y la pérdida del reflejo nauseoso dificultan la eliminación de las secreciones. ${K8('83–84')}</td></tr>
      <tr><th scope="row">Control de esfínteres y cambios inesperados</th><td>La incontinencia urinaria o fecal puede acompañarse de maceración de la piel y de candidiasis perineal. Rara vez se observa, antes de la muerte, una mejoría breve e inesperada. ${K8('84')}</td></tr>
    </tbody></table>
  </div>
  <h3>Cuando la respiración ruidosa inquieta a la familia</h3>
  <p>Cuando el paciente no puede toser o tragar lo suficiente, las secreciones acumuladas en la boca, la faringe y las vías respiratorias pueden hacer audible la respiración. Los familiares interpretan de forma distinta el mismo sonido. No hay evidencia que respalde directamente la idea de que este sonido no molesta al paciente inconsciente. ${K8('83')}</p>
  <p>En el estudio que comparó la atropina, el butilbromuro de hioscina y la escopolamina se comunicó una mejoría de los hallazgos sin diferencias entre los fármacos. Tampoco se halló que la atropina sublingual fuera superior al placebo. Las limitaciones metodológicas de los estudios dificultan asegurar que un solo fármaco eliminará el sonido que oye la familia. ${K8('83')}</p>
  <h3>Cuando se decide retirar el soporte</h3>
  <ul>
    <li>Se respeta el deseo del paciente de retirar la ventilación mecánica u otro soporte vital. Esta decisión es éticamente aceptable. El anestesiólogo colabora con el equipo en la retirada del soporte ventilatorio y en el control del dolor y de la ansiedad. ${K8('83')}</li>
    <li>Existen protocolos que incluyen un opioide para el dolor o la disnea y una benzodiazepina para la agitación o la ansiedad. Administrar un nuevo bloqueo neuromuscular justo antes de la extubación puede enmascarar el malestar. Por eso, la valoración del bloqueo existente es una decisión aparte. ${K8('83, 85')}</li>
  </ul>
  <ul>
    <li>Si persiste el bloqueo neuromuscular, se espera a que la función neuromuscular se recupere antes de la extubación, siempre que esperar no suponga una carga excesiva para el paciente. ${K8('85')}</li>
  </ul>
  ${sekil('olum', '¿Cuándo se produjo la muerte tras la extubación?', `En el estudio se incluyó a pacientes de cuidados intensivos cuya muerte se esperaba poco después de la extubación. ${K8('84')}`)}
  <p>En los estudios con protocolo no se ha demostrado una mejoría marcada de la calidad de la muerte percibida por los cuidadores. En el estudio piloto, los síntomas solían estar controlados durante la extubación. En cambio, el registro de las reuniones familiares y el apoyo emocional o espiritual a la familia y al personal eran áreas de mejora. Por tanto, registrar únicamente si los síntomas del paciente estaban controlados durante la extubación puede resultar insuficiente para valorar la experiencia de la familia y del equipo asistencial. ${K8('83')}</p>
  <p>Con la familia puede hablarse de quién estará junto al paciente, de si desea una ceremonia y de la participación de un consejero espiritual o de un ministro religioso. Estas necesidades se abordan aparte del alivio de la disnea o de la ansiedad durante la extubación. ${K8('83')}</p>
  <h3>Tiempo desde la extubación hasta la muerte</h3>
  <p>En 74 pacientes de cuidados intensivos cuya muerte se esperaba poco después de la extubación, la dosis media de morfina fue de 5,3 mg/h en la última hora de ventilación y de 10,6 mg/h en la última hora antes de la muerte. El tiempo medio desde la extubación hasta la muerte fue de 153 minutos. Que la distribución oscilara entre 4 y 934 minutos muestra lo difícil que es dar a la familia una hora exacta. ${K8('84')}</p>
  <p>En la misma serie, por cada 1 mg/h adicional en la velocidad de infusión de morfina, la muerte se observó, de media, ocho minutos más tarde. En un estudio aparte se comunicó una asociación de 13 minutos por una diferencia de 1 mg/h en la velocidad de infusión de la benzodiazepina. Son medias y asociaciones medidas en los estudios. No proporcionan la velocidad de infusión con la que debe empezarse en un paciente. Que dos pacientes reciban el fármaco a la misma velocidad tras la extubación no significa que vayan a morir en el mismo tiempo. En otro estudio, un intervalo más largo se asoció a una mayor satisfacción de la familia. ${K8('84–85')}</p>
</section>

<section class="wrap blk ders-sec" id="ag02b-pediatri">
  <h2>Conversación sobre cuidados paliativos con el niño y su familia</h2>
  <p>Los niños con una enfermedad crónica grave pueden beneficiarse de los cuidados paliativos. La OMS subraya que estos cuidados también pueden ofrecerse en entornos con recursos limitados. Lo que el niño puede comprender sobre la enfermedad y la muerte varía según su nivel de desarrollo. ${K8('85')}</p>
  <ul>
    <li>En el niño menor de dos años, el concepto de muerte aún no se ha desarrollado. Un niño de diez años, en cambio, puede preguntar por los detalles del proceso de la muerte. El alcance de la explicación se determina según la etapa de desarrollo del niño. ${K8('85')}</li>
    <li>En pediatría, los cuidados al final de la vida y los cuidados paliativos son similares a los que reciben los adultos, pero la etapa de desarrollo del niño forma parte del plan de atención. ${K8('85')}</li>
  </ul>
  ${sekil('pediatri', '¿Qué información aportan el niño, los padres y el clínico?', `En la conversación esquemática, seleccione a cada persona y lea su aportación a la valoración. ${K8('85')}`)}
  <h3>Pacientes que se ven en las interconsultas</h3>
  <p>En los cuidados paliativos pediátricos, los diagnósticos son más variados que en los adultos. Lo más frecuente son las enfermedades congénitas y neuromusculares. Los trastornos cromosómicos y las anomalías graves del desarrollo son ejemplos con los que los médicos de cuidados paliativos de adultos se encuentran pocas veces. ${K8('85')}</p>
  <p>En una amplia serie observacional, más de un tercio de los niños derivados a interconsulta pertenecía al grupo de 1–9 años. Aproximadamente un tercio pertenecía al grupo de 10–18 años. Los menores de un año constituían menos del 20% del total. Esta distribución define al grupo de la interconsulta. ${K8('85')}</p>
  <p>Tras la primera interconsulta de cuidados paliativos, los niños viven por lo general más tiempo que los adultos. Aun así, es difícil predecir el pronóstico de un niño concreto. Suspender el tratamiento dirigido a curar la enfermedad es una decisión difícil para la familia. Limitar el tratamiento en un niño también plantea cuestiones jurídicas distintas de las del adulto. ${K8('85')}</p>
  <h3>Síntomas referidos por la familia y evidencia del tratamiento</h3>
  <p>En entrevistas retrospectivas con padres que habían perdido a su hijo se comunicó que el dolor, el cansancio y la disnea causaban un sufrimiento intenso. En un estudio de 2011, en cambio, llamó la atención la prominencia de los hallazgos neurológicos. Por eso, la valoración abarca también las molestias neurológicas del niño. ${K8('85')}</p>
  <p>Hay pocos estudios farmacológicos realizados específicamente en niños. Algunas elecciones de fármacos se adaptan a partir de los datos de adultos. Como se ha comunicado un beneficio de la anestesia regional en niños cuyo dolor no se controla con el tratamiento sistémico, esta opción también puede considerarse en la valoración del dolor. ${K8('85')}</p>
</section>

<section class="wrap blk ders-sec" id="ag02b-p1">
  <h2>Part I · Práctica de MTF (verdadero–falso múltiple)</h2>
  <p class="intro">3 preguntas de verdadero–falso de cinco ítems sobre trayectorias de muerte, herramientas de pronóstico, dolor oncológico y seguridad de los opioides, síntomas del final de la vida, retirada del soporte y cuidados paliativos pediátricos.</p>
  <div data-viz="mtf" data-q="ag02b-1"></div>
  <div data-viz="mtf" data-q="ag02b-2"></div>
  <div data-viz="mtf" data-q="ag02b-3"></div>
</section>

<section class="wrap blk ders-sec" id="ag02b-p2">
  <h2>Part II · SOE 3 · Final de la vida y retirada del soporte en cuidados intensivos</h2>
  <div class="card soe-soru">
    <h3>Pregunta inicial</h3>
    <p>La familia de un paciente de 78 años con una agudización de EPOC avanzada, que lleva 9 días con ventilación mecánica, con PaO₂ ≤55 mmHg, PaCO₂ ≥50 mmHg, insuficiencia cardiaca derecha, albúmina sérica &lt;2,5 g/dL y una infusión continua de cisatracurio, desea, tras una decisión compartida, que se retire el soporte vital (el ventilador) y que el paciente esté cómodo. Explique el pronóstico de este paciente, el manejo del BNM antes de la extubación, el control de la disnea y de la ansiedad durante la extubación y la información que daría a la familia sobre el proceso de la muerte.</p>
  </div>
  <h3>Esquema de respuesta</h3>
  <ol class="iskelet">
    <li><strong>Marco de trayectoria y pronóstico:</strong> Esta evolución se ajusta a la trayectoria de fallo orgánico. La ventilación prolongada, la edad avanzada, la insuficiencia cardiaca derecha y la albúmina baja son signos pronósticos desfavorables. En el caso no se indica una dependencia de oxígeno de reciente aparición ni el fracaso de una extubación. No puede deducirse un tiempo de supervivencia personal a partir de la mediana de un grupo. ${K8('75–78')}</li>
    <li><strong>Suspensión de la infusión del bloqueante neuromuscular:</strong> En ningún caso debe inducirse la parálisis antes de la extubación; se suspende la infusión de cisatracurio en curso y, salvo que suponga una carga excesiva, se espera a que la función neuromuscular se recupere antes de la extubación (de lo contrario, se enmascaran la disnea y el malestar). ${K8(85)}</li>
    <li><strong>Control de síntomas y seguridad de los fármacos:</strong> Se titula un opioide (p. ej., morfina) para el dolor y la disnea y una benzodiazepina para la agitación y la ansiedad; el objetivo es el alivio del paciente. En estudios distintos se ha comunicado una asociación entre una mayor velocidad de infusión del fármaco y un mayor tiempo desde la extubación hasta la muerte. ${K8('83–85')}</li>
    <li><strong>Proceso de la muerte e información a la familia:</strong> Se explican a la familia la acrocianosis, la pérdida del pulso radial (~1 hora antes), la respiración irregular/de Cheyne–Stokes y las secreciones terminales («estertor premortem»; es difícil deducir solo por el sonido el malestar que vive el paciente; la evidencia de los antimuscarínicos es débil) y se ofrece apoyo religioso/espiritual. ${K8('83–84')}</li>
  </ol>
  <div class="note"><b>Dibuje/Explique.</b> Dibuje una al lado de otra las 4 trayectorias de muerte de Lunney (función frente a tiempo) y distinga los escalones de agudización–recuperación del paciente con EPOC/ICC de la trayectoria del cáncer. ${K8('75–76')}</div>
  <div class="note plain"><b>Posibles preguntas adicionales.</b> El examinador puede plantear estas preguntas: (1) Si en un paciente con demencia avanzada la familia pide que se coloque una sonda de alimentación (PEG), ¿cómo respondería con base en la evidencia? ${K8(81)} (2) En un paciente oncológico deprimido con una esperanza de vida de entre semanas y meses, ¿por qué se considera el metilfenidato en lugar de un ISRS? ${K8(82)} (3) ¿En qué se distinguen el perfil diagnóstico y los síntomas de los pacientes de cuidados paliativos pediátricos de los de los adultos? ${K8(85)}</div>
</section>

<section class="wrap blk ders-sec" id="ag02b-ozet">
  <h2>Resumen</h2>
  <ul class="ozet">
    <li>Las cuatro trayectorias de muerte son la muerte súbita, la enfermedad terminal, el fallo orgánico con descompensaciones (EPOC/ICC) y la fragilidad de declive lento (Fig. 52.10); al suspender la diálisis, los pacientes viven de media 8–12 días. ${K8('75–77')}</li>
    <li>En el paciente que no puede tomar medicamentos por vía oral, la infusión SC es segura; la escalera analgésica de la OMS proporciona alivio al 76% de los pacientes. El dolor es refractario en el 10–20% de los casos. En pacientes con dolor refractario, la analgesia intratecal (n=202) redujo el cansancio y mostró una tendencia a una mayor supervivencia a los 6 meses (53,9% frente a 37,2%). ${K8('77–80')}</li>
    <li>La morfina a dosis bajas (ECA en EPOC, 20 mg/día de liberación prolongada) mejora la disnea. La titulación adecuada del opioide no acelera la muerte; en la obstrucción intestinal maligna, la combinación de un esteroide y octreótido es de 1.ª línea y en la demencia avanzada no se recomienda la PEG. ${K8('80–82')}</li>
    <li>El metilfenidato actúa en 1–3 días en el paciente depresivo con poco tiempo de vida; el delirio del final de la vida (28–88%) puede resolverse en aproximadamente la mitad y, en una crisis hemorrágica, se utilizan toallas oscuras y se administra sedación. ${K8('82–83')}</li>
    <li>Al retirar el soporte vital no se inicia un bloqueo neuromuscular con fines de extubación; en las interconsultas pediátricas destacan los diagnósticos congénitos y neuromusculares, tras la primera consulta la supervivencia suele ser más larga y los hallazgos neurológicos son más frecuentes. ${K8('84–85')}</li>
  </ul>
  <div data-viz="tamam" data-modul="agri" data-bolum="02b"></div>
  <nav class="ders-gec" aria-label="Entre lecciones">
    <a href="#/dersler/agri/02a">← Cuidados paliativos y atención al final de la vida, decisiones quirúrgicas en el paciente grave, recidiva del cáncer y comunicación estructurada (SPIKES/VALUE)</a>
    <a href="#/dersler/agri/03a">Siguiente: Transición del dolor agudo al crónico, analgesia preventiva, gráfico del NNT, PCA IV y farmacocinética en el LCR de los opioides neuroaxiales →</a>
  </nav>
</section>
`
  };

  function soru(no, kok, kaynak, onermeler) {
    return { no, kok, kaynak, kagit: 'Paper B · Anestesia clínica', onermeler };
  }

  VERI.sorular['ag02b-1'] = soru(
    1,
    '¿Cuáles de las siguientes afirmaciones sobre las trayectorias de muerte, los criterios de pronóstico y los indicadores del final de la vida no oncológicos son verdaderas?',
    'K8 C2 B52 · Trayectorias de muerte y pronóstico',
    [
      {
        t: 'Los pacientes con EPOC e insuficiencia cardiaca congestiva siguen típicamente la trayectoria de «enfermedad terminal», con un periodo de buen estado funcional seguido de un declive uniforme y rápido.',
        d: false,
        n: 'Falso. Los pacientes con EPOC e ICC siguen por lo general la trayectoria de «fallo orgánico», con un curso fluctuante en el que alternan periodos de descompensación y recuperación [[K8 C2 s. 75–76]].'
      },
      {
        t: 'Aproximadamente el 20% de las muertes que se producen cada año en los pacientes con enfermedad renal terminal en diálisis se debe a la suspensión de la diálisis, y tras la suspensión se vive de media 8–12 días.',
        d: true,
        n: 'Verdadero. En los pacientes en diálisis, el 20% de las muertes anuales se debe a la suspensión del soporte; tras la suspensión, los pacientes sobreviven de media 8–12 días [[K8 C2 s. 77]].'
      },
      {
        t: 'A medida que progresa el cáncer, el estado funcional del paciente y los valores de laboratorio se vuelven más determinantes que el tipo primario del tumor para predecir la supervivencia.',
        d: true,
        n: 'Verdadero. Según la Figura 52.11, a medida que avanza la enfermedad disminuye la importancia del tipo de cáncer; ganan peso el estado funcional y los síntomas y los parámetros de laboratorio [[K8 C2 s. 76]].'
      },
      {
        t: 'El índice BODE, que incluye la prueba de ejercicio de 6 minutos en la EPOC, es siempre la herramienta diaria más práctica para la valoración anestésica a pie de cama.',
        d: false,
        n: 'Falso. Como exige la prueba de marcha de 6 minutos, el índice BODE no es práctico para el anestesiólogo a pie de cama [[K8 C2 s. 77]].'
      },
      {
        t: 'En los pacientes mayores de 65 años en diálisis por insuficiencia renal crónica, la probabilidad de supervivencia a 10 años es de solo alrededor del 3,1%.',
        d: true,
        n: 'Verdadero. La esperanza de vida es del 16–33% de la de personas de edad y sexo similares. En pacientes >65 años, la supervivencia a 10 años es del 3,1% [[K8 C2 s. 77]].'
      }
    ]
  );

  VERI.sorular['ag02b-2'] = soru(
    2,
    '¿Cuáles de las siguientes afirmaciones sobre el tratamiento del dolor al final de la vida, los coadyuvantes y el control de síntomas son verdaderas?',
    'K8 C2 B52 · Control del dolor y de los síntomas',
    [
      {
        t: 'En un ensayo aleatorizado y controlado con 202 pacientes con dolor oncológico refractario, el sistema de administración intratecal de fármacos redujo el cansancio y la sedación frente al grupo de control y mostró una tendencia a una mayor supervivencia a los 6 meses (53,9% frente a 37,2%).',
        d: true,
        n: 'Verdadero. La analgesia intratecal redujo la puntuación del dolor y los efectos adversos sistémicos de los opioides y mostró una tendencia favorable en la supervivencia a los 6 meses [[K8 C2 s. 80]].'
      },
      {
        t: 'Los estudios clínicos han demostrado de forma sistemática que los opioides titulados de forma adecuada en las últimas 48 horas antes de la muerte aceleran la muerte del paciente.',
        d: false,
        n: 'Falso. Morita (n=209) no halló efecto sobre la supervivencia y Portenoy comunicó una asociación débil que explicaba menos del 10% de la variabilidad junto con otras variables; el uso adecuado de opioides no acelera la muerte [[K8 C2 s. 80]].'
      },
      {
        t: 'En los pacientes con demencia avanzada, la colocación de una sonda de alimentación percutánea (PEG) no previene la neumonía ni mejora la supervivencia; por eso no se recomienda.',
        d: true,
        n: 'Verdadero. Según el libro, en la demencia avanzada la sonda de alimentación percutánea no previene la neumonía, no mejora la supervivencia y no se recomienda [[K8 C2 s. 81]].'
      },
      {
        t: 'En la obstrucción intestinal maligna inoperable, los esteroides junto con el octreótido o con fármacos anticolinérgicos se consideran tratamientos coadyuvantes de primera línea.',
        d: true,
        n: 'Verdadero. La Tabla 52.3 y el texto recomiendan como tratamiento de primera línea en la OIM los glucocorticoides con octreótido o con hioscina/glicopirronio [[K8 C2 s. 79, 81]].'
      },
      {
        t: 'En los pacientes depresivos de cuidados paliativos con una esperanza de vida de entre semanas y unos pocos meses, los ISRS actúan en 1–3 días, por lo que son más rápidos que el metilfenidato como primera opción.',
        d: false,
        n: 'Falso. El efecto de los ISRS/IMAO empieza en 1–2 meses, mientras que el metilfenidato empieza a actuar en 1–3 días y se ha estudiado bien en pacientes con una esperanza de vida corta [[K8 C2 s. 82]].'
      }
    ]
  );

  VERI.sorular['ag02b-3'] = soru(
    3,
    '¿Cuáles de las siguientes afirmaciones sobre el proceso de la muerte, la retirada del soporte vital y los cuidados paliativos pediátricos son verdaderas?',
    'K8 C2 B52 · Proceso de la muerte y pediatría',
    [
      {
        t: 'En los pacientes de cuidados intensivos, antes de retirar la ventilación mecánica (extubación) debe esperarse a que desaparezca el bloqueo neuromuscular residual, salvo que la espera suponga una carga excesiva para el paciente.',
        d: true,
        n: 'Verdadero. No se debe inducir la parálisis en los pacientes antes de la extubación, porque el BNM impide valorar el malestar y provoca un sufrimiento oculto [[K8 C2 s. 85]].'
      },
      {
        t: 'Grandes estudios controlados con placebo han demostrado de forma definitiva la clara superioridad de la atropina sublingual frente a las secreciones terminales («estertor premortem»).',
        d: false,
        n: 'Falso. No se halló diferencia entre la atropina, la hioscina y la escopolamina, y la atropina sublingual no mostró superioridad frente al placebo [[K8 C2 s. 83]].'
      },
      {
        t: 'En el mismo estudio de 74 pacientes seguidos tras la extubación se demostró que tanto el aumento de la morfina como el de la benzodiazepina prolongaban el tiempo hasta la muerte.',
        d: false,
        n: 'Falso. Los 8 minutos para la morfina y los 13 minutos para la benzodiazepina son tiempos asociados, en estudios distintos, a cada diferencia de 1 mg/h. No se ha demostrado causalidad [[K8 C2 s. 84–85]].'
      },
      {
        t: 'Los diagnósticos más frecuentes en los niños derivados a cuidados paliativos son, como en los adultos, los cánceres avanzados de órgano sólido, y los hallazgos neurológicos son raros.',
        d: false,
        n: 'Falso. En los cuidados paliativos pediátricos, los trastornos más frecuentes son los de origen congénito y neuromuscular, y los hallazgos neurológicos son más frecuentes que en los adultos [[K8 C2 s. 85]].'
      },
      {
        t: 'En los pacientes de cuidados paliativos pediátricos cuyo dolor no se controla con el tratamiento sistémico, se ha comunicado que las técnicas de anestesia regional son beneficiosas.',
        d: true,
        n: 'Verdadero. Aunque los datos farmacológicos específicos de la población pediátrica son limitados, se ha comunicado que la anestesia regional es útil en el dolor pediátrico refractario [[K8 C2 s. 85]].'
      }
    ]
  );
})();
