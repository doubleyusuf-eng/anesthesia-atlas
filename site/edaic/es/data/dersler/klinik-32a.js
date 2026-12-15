VERI.sorular = VERI.sorular || {};
(function () {
  'use strict';

  const K8 = (s) => `[[K8 C1 s. ${s}]]`;
  const sekil = (id, baslik, cap, alt = '') =>
    `<div class="viz"><div class="viz-head"><h3>${baslik}</h3></div><div data-viz="kl32a_${id}"></div><p class="viz-cap" aria-live="polite">${cap}</p>${alt ? `<p class="viz-foot">${alt}</p>` : ''}</div>`;

  const NAV = [
    ['dolasim', 'Circulación'],
    ['solunum', 'Respiración'],
    ['supin', 'Supino y brazos'],
    ['trend', 'Cabeza abajo, cabeza arriba'],
    ['masa', 'Mesa y espalda'],
    ['litotomi', 'Litotomía'],
    ['kompartman', 'Síndrome compartimental'],
    ['lateral', 'Decúbito lateral'],
    ['vq', 'V/Q en lateral'],
    ['pron', 'Prono: giro y cabeza'],
    ['karin', 'Prono: tronco y abdomen'],
    ['p1', 'Part I'],
    ['p2', 'Part II'],
    ['ozet', 'Resumen']
  ];

  SAYFALAR['dersler/klinik/32a'] = {
    grup: 'dersler',
    eyebrow: 'Anestesia clínica · Capítulo 32 · Lección 32a · suplemento de Miller',
    baslik: 'Fisiología de las posiciones quirúrgicas y riesgos específicos de cada posición (supino, litotomía, lateral, prono)',
    lede: `La posición más adecuada para el cirujano puede alterar la circulación y la respiración del paciente o causarle lesiones. ${K8(1121)} El paciente anestesiado no puede compensarlo del todo con sus reflejos ni cambiar de posición cuando le resulta incómoda. ${K8(1122)}`,
    html: `
<nav class="wrap ders-nav" aria-label="En esta lección">${NAV.map(([id, ad], i) => `<button type="button" data-scroll="kl32a-${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="kl32a-dolasim">
  <h2>Al cambiar de posición, ¿qué mecanismos mantienen la presión arterial?</h2>
  <p class="intro">En una persona despierta, los reflejos mantienen la presión arterial dentro de un intervalo estrecho; la anestesia suprime esta respuesta, de modo que el mismo cambio de posición provoca una respuesta hemodinámica más exagerada. ${K8(1122)}</p>
  ${sekil('refleks', 'De la bipedestación al supino: paciente despierto y paciente anestesiado', `Seleccione la situación y siga el arco reflejo desde el retorno venoso hasta la frecuencia cardiaca. ${K8(1122)}`, `Modelo esquemático; solo se muestra la dirección de los cambios. ${K8(1122)}`)}
  <p>Cuando una persona de pie se acuesta en decúbito supino, el retorno venoso, la precarga, el volumen sistólico y el gasto cardiaco aumentan al principio. ${K8(1122)} El aumento de la presión arterial estimula los barorreceptores de la aorta (vago) y del seno carotídeo (glosofaríngeo). ${K8(1122)} Los mecanorreceptores de las aurículas y los ventrículos reducen la actividad simpática eferente hacia los lechos muscular y esplácnico. ${K8(1122)} Los reflejos auriculares regulan además la actividad simpática renal, la renina, el péptido natriurético auricular y la arginina vasopresina. ${K8(1122)} Al final, la frecuencia cardiaca y el gasto disminuyen y se establece un nuevo equilibrio. ${K8(1122)} El detalle del arco reflejo: <a href="#/dersler/fizyoloji/40">Reflejos cardiovasculares</a>.</p>
  <h3>Efectos que añade la anestesia</h3>
  <ul>
    <li><b>Fármacos.</b> La mayoría de los anestésicos inhalatorios y muchos anestésicos intravenosos producen vasodilatación. ${K8(1122)}</li>
    <li><b>Bloqueo espinal o epidural.</b> Con o sin anestesia general, se produce una simpatectomía marcada en todos los dermatomas anestesiados. ${K8(1122)} La precarga disminuye y la respuesta cardiaca puede quedar suprimida. ${K8(1122)}</li>
    <li><b>Ventilación con presión positiva.</b> La presión intratorácica media aumenta y se reduce el gradiente de presión que va de los capilares periféricos a la aurícula derecha. ${K8(1122)} Como este gradiente ya es bajo, el gasto cardiaco puede verse afectado. ${K8(1122)}</li>
    <li><b>PEEP.</b> Aumenta aún más la presión intratorácica media. ${K8(1122)} El retorno venoso y el gasto se alteran más en la enfermedad de la vía aérea que reduce la distensibilidad (compliancia) pulmonar, en la obesidad, en la ascitis y en la anestesia superficial. ${K8(1122)}</li>
  </ul>
  <p>Por ello, extreme la precaución en posiciones como la sedestación, en las que la perfusión cardiaca y cerebral se protege normalmente con la respuesta simpática y la vasoconstricción. ${K8(1122)} Reduzca al mínimo las interrupciones de la monitorización al girar al paciente o la mesa. ${K8(1122)}</p>
</section>

<section class="wrap blk ders-sec" id="kl32a-solunum">
  <h2>¿Cómo afecta la posición al pulmón?</h2>
  <p class="intro">Cualquier posición que limite el movimiento del diafragma, de la pared torácica o del abdomen puede aumentar la atelectasia y el cortocircuito (shunt) intrapulmonar. ${K8(1122)}</p>
  ${sekil('solunum', 'Posición del diafragma y volumen pulmonar', `Compare la bipedestación, el supino, la respiración espontánea bajo anestesia general y la ventilación con presión positiva. ${K8(1122)}`, `Los volúmenes son esquemáticos; la fuente no da cifras para estos cambios. ${K8(1122)}`)}
  <p>La presión intratorácica negativa de la respiración espontánea reduce la presión en las grandes venas y en la aurícula derecha, y así aumenta también el retorno venoso. ${K8(1122)} El diafragma se mueve sobre todo junto a las zonas declives del pulmón; la ventilación adicional va así a las áreas con más riego sanguíneo. ${K8(1122)}</p>
  <p>Al pasar de la bipedestación al decúbito supino, el diafragma se desplaza en sentido cefálico y la capacidad residual funcional (CRF) disminuye algo. ${K8(1122)} Como disminuye la contribución de la pared torácica, la ventilación depende más del diafragma. ${K8(1122)} La gravedad contribuye a la distribución de la ventilación y la perfusión, pero las pruebas recientes indican que otros factores también son importantes. ${K8(1122)}</p>
  <p>En el paciente que respira espontáneamente bajo anestesia general, el volumen corriente y la CRF disminuyen y el volumen de cierre aumenta. ${K8(1122)} La atelectasia y el bajo volumen minuto agravan el desajuste ventilación–perfusión (V/Q). ${K8(1122)} La ventilación con presión positiva y relajación muscular, al asegurar un volumen minuto suficiente, y la PEEP, al limitar la atelectasia, pueden corregir parte de este desajuste. ${K8(1122)} Mecanismos básicos: <a href="#/dersler/fizyoloji/26">Anestesia y pulmón</a>.</p>
</section>

<section class="wrap blk ders-sec" id="kl32a-supin">
  <h2>Supino: ¿dónde van los brazos y con qué ángulo?</h2>
  <p class="intro">El decúbito supino (dorsal) es la posición más utilizada en cirugía; como todo el cuerpo queda cerca del nivel del corazón, el equilibrio hemodinámico se conserva bien. ${K8(1122)} En los brazos, hay que mantener la abducción del hombro por debajo de 90°. ${K8(1123)}</p>
  ${sekil('kol', '¿Cómo se estira el plexo braquial al abducir el brazo?', `Cambie el ángulo de abducción, la orientación de la cabeza y la hombrera. ${K8(1126)}`, `El estiramiento del nervio es esquemático; el límite de 90° procede de la fuente. ${K8(1126)}`)}
  <p>Al elevar el brazo, la cabeza del húmero rota en sentido caudal y estira el plexo. ${K8(1126)} La hombrera puede comprimir el plexo en dos puntos: en el lado medial, entre la clavícula y la primera costilla, y en el lado lateral, bajo la cabeza del húmero. ${K8(1126)} Mantenga la cabeza en la línea media; evite sobre todo girarla en exceso hacia el lado contrario al brazo en abducción. ${K8(1126)}</p>
  <h3>Principios comunes a todas las posiciones</h3>
  <ul>
    <li><b>Trabajo en equipo.</b> Colocar al paciente requiere la colaboración de todo el equipo quirúrgico. ${K8(1121)} La ASA recomienda registrar la posición del paciente y las medidas adoptadas para reducir el riesgo. ${K8(1121)}</li>
    <li><b>Columna y extremidades neutras.</b> Acueste al paciente sobre una superficie acolchada. ${K8(1122)} Coloque relleno adicional alrededor de las prominencias óseas y de los objetos duros, como las vías intravenosas, el equipo de monitorización y los postes. ${K8(1122)}</li>
    <li><b>Pregunte al paciente mientras esté despierto.</b> El paciente anestesiado no puede evitar la compresión ni el estiramiento. ${K8(1122)} Si es posible, coloque al paciente en la postura natural que le resulte cómoda cuando esté despierto y sin sedación. ${K8(1122)}</li>
    <li><b>Acorte la duración.</b> Si es inevitable una posición extrema, manténgala el menor tiempo posible. ${K8(1122)}</li>
  </ul>
  <h3>Detalles de la posición supina</h3>
  <ul>
    <li><b>Cabeza, cuello y columna.</b> En el supino clásico, los tres están en posición neutra. ${K8(1122)}</li>
    <li><b>Talón y sacro.</b> En una cirugía larga, protéjalos con almohadillas para evitar la isquemia por presión. ${K8('1122–1123')}</li>
    <li><b>Sobre el reposabrazos.</b> Abducción inferior a 90°, mano y antebrazo en supinación o en posición neutra con la palma hacia el tronco, y codo acolchado. ${K8(1123)} Esto reduce la presión sobre el surco espiral del húmero y sobre el nervio cubital. ${K8(1123)}</li>
    <li><b>Junto al tronco.</b> La palma mira hacia la cadera, el codo se acolcha y el brazo se sostiene con seguridad con el colchón. ${K8('1123–1124')} Un brazo puede quedar en abducción y el otro junto al tronco. ${K8(1123)}</li>
  </ul>
  <p>Las lesiones de nervios periféricos, por compresión y oculares son fuentes importantes de morbilidad perioperatoria. ${K8(1121)} La lesión de nervio periférico es poco frecuente, pero representa el 22% de las reclamaciones cerradas del registro de la ASA entre 1990 y 2007; sus mecanismos son el estiramiento, la compresión y la isquemia. ${K8(1121)}</p>
  <p>La neuropatía cubital era antes la lesión más frecuente; en las reclamaciones cerradas recientemente relacionadas con la anestesia general, la lesión del plexo braquial es más común. ${K8('1125–1126')} No se ha demostrado que la posición o el acolchado por sí solos prevengan la neuropatía cubital; según K8, la ASA recomienda mantener la abducción por debajo de 90° en supino. ${K8(1126)} El mecanismo y la evaluación de la neuropatía se tratan en la <a href="#/dersler/klinik/32b">Lección 32b</a>.</p>
  <h3>Dos variantes del supino</h3>
  <div class="cols">
    <div class="card"><h4>Tumbona (silla de jardín)</h4><p>La ligera flexión de caderas y rodillas reduce la tensión en la espalda, las caderas y las rodillas. ${K8(1123)} El paciente despierto o con cuidados anestésicos monitorizados suele tolerarla mejor que el supino plano. ${K8(1123)}</p><p>Como las piernas quedan algo por encima del corazón, el drenaje venoso se facilita. ${K8(1123)} La distancia xifopubiana se acorta y disminuye la tensión de la pared abdominal. ${K8(1124)} Coloque las caderas en el punto de flexión de la mesa y evite el estancamiento de sangre en las piernas. ${K8(1124)}</p></div>
    <div class="card"><h4>Pierna de rana</h4><p>Permite el acceso al periné, la cara medial del muslo, la región genital y el recto. ${K8(1124)}</p><p>Las caderas y las rodillas se flexionan, y las caderas rotan hacia fuera de modo que las plantas de los pies queden enfrentadas. ${K8(1124)} Apoye las rodillas para reducir el dolor y la tensión de la cadera tras la operación. ${K8(1124)}</p></div>
  </div>
</section>

<section class="wrap blk ders-sec" id="kl32a-trend">
  <h2>Trendelenburg: una ganancia breve y un coste que persiste</h2>
  <p class="intro">En la inclinación con la cabeza hacia abajo, la autotransfusión desde las piernas aumenta el gasto cardiaco en torno al 9% en menos de un minuto, pero el gasto empieza a volver al valor basal en unos 10 minutos. ${K8(1124)} Con el tiempo cobran importancia los efectos sobre la respiración, la presión intracraneal y la vía aérea. ${K8('1124–1125')}</p>
  ${sekil('trend', 'Incline la mesa, haga avanzar el tiempo', `Cambie la inclinación y el tiempo transcurrido; observe a la vez cómo varían el gasto cardiaco y las presiones en la cabeza y hacia dónde se desplaza el diafragma. ${K8('1124–1125')}`, `K8 refiere un aumento de alrededor del 9% en menos de un minuto y el inicio del retorno hacia el valor basal en unos 10 minutos. ${K8(1124)} La curva es esquemática y no ofrece una estimación específica para cada ángulo. ${K8(1124)}`)}
  <p>Friedrich Trendelenburg propuso la posición en el siglo 19 para la cirugía abdominal; Walter Cannon la popularizó en los pacientes en shock durante la Primera Guerra Mundial. ${K8(1124)}</p>
  <h3>¿Dónde se utiliza?</h3>
  <ul>
    <li>Acceso en cirugía abdominal y laparoscópica. ${K8(1124)} En la cirugía robótica prostática y ginecológica, la inclinación suele ser de 30–45°. ${K8(1124)}</li>
    <li>Prevenir la embolia gaseosa al colocar un catéter central. ${K8(1124)}</li>
    <li>Compensar transitoriamente la hipotensión. ${K8(1124)} K8 describe este efecto transitorio en el contexto de la reanimación inicial en la hipotensión y la hipovolemia aguda. ${K8(1124)}</li>
  </ul>
  <div class="note plain"><b>Nota del Atlas.</b> La traducción indica que la inclinación con la cabeza hacia abajo se utiliza en la cateterización central para «prevenir la distensión venosa central». ${K8(1124)} El objetivo es facilitar el llenado de las venas centrales.</div>
  <h3>Efectos sobre los sistemas</h3>
  <ul>
    <li><b>Respiración.</b> El diafragma se desplaza en sentido cefálico y la CRF disminuye; las cintas de sujeción que cruzan el tórax reducen aún más la distensibilidad. ${K8(1124)} En respiración espontánea aumenta el trabajo respiratorio y bajo anestesia general aumentan las presiones en la vía aérea. ${K8(1124)} Los ajustes del ventilador compensan solo una parte. ${K8(1124)}</li>
    <li><b>Presión intracraneal e intraocular.</b> Ambas aumentan; con la presión intracraneal (PIC) elevada, el Trendelenburg está contraindicado. ${K8('1124–1125')} En la hipertensión intracraneal grave, es posible que no se tolere ni siquiera el decúbito supino. ${K8(1125)} En estos pacientes suele preferirse la vena femoral para el catéter central. ${K8(1125)}</li>
    <li><b>Vía aérea superior.</b> Con el tiempo pueden hincharse la cara, la conjuntiva, la laringe y la lengua, y aumentar el riesgo de obstrucción postoperatoria. ${K8(1125)}</li>
    <li><b>Aspiración.</b> La presión intraabdominal aumenta y el estómago se desplaza; por ello suele preferirse la intubación endotraqueal. ${K8(1125)}</li>
  </ul>
  <p>Para valorar la tolerancia del paciente, pruebe la posición tras la inducción y complétela antes de que comience la cirugía. ${K8(1124)} Con una inclinación pronunciada, los cambios en la presión de la vía aérea y en el volumen minuto pueden no permitir mantenerla con seguridad. ${K8(1124)} Su efecto junto con el neumoperitoneo se trata en la <a href="#/dersler/klinik/05c">Lección 05c</a>, y su papel en la cirugía robótica en la <a href="#/dersler/klinik/31">Lección 31</a>.</p>
  <div class="note plain"><b>Nota del Atlas.</b> La traducción indica que, al disminuir la CRF, la distensibilidad pulmonar «aumenta» y luego «disminuye aún más» con las cintas ${K8(1124)}; la primera palabra es un error: en el Trendelenburg la distensibilidad <b>disminuye</b>.</div>
  <h3>Prevención del deslizamiento del paciente y de la compresión del plexo</h3>
  <p>Para evitar el deslizamiento se han utilizado un colchón antideslizante, flexión de las rodillas, una cinta cruzada acolchada sobre el tronco, hombreras y una almohadilla en forma de pera que se endurece al aplicar presión («cojín de relleno granular»). ${K8(1125)} Se desaconseja especialmente el uso de hombreras por el riesgo de compresión del plexo braquial. ${K8(1125)} La almohadilla en forma de pera también se ha asociado con lesión del plexo en el Trendelenburg. ${K8(1125)} Si, pese a ello, se ha inmovilizado el hombro con estos dispositivos, evite poner el brazo en abducción con una inclinación pronunciada. ${K8(1126)} La lesión descrita afecta al lado en abducción y puede deberse al estiramiento de los troncos superior y medio alrededor de la cabeza del húmero. ${K8(1125)}</p>
  <h3>Si la cabeza está a un nivel distinto del corazón</h3>
  <p>Al estimar la presión de perfusión cerebral, tenga en cuenta el gradiente hidrostático tanto en el lado arterial como en el venoso, y registre la posible diferencia de presión arterial. ${K8(1124)} El <b>Trendelenburg invertido</b> empuja el contenido abdominal en sentido caudal y facilita la cirugía del abdomen superior. ${K8(1125)} Como la cabeza queda por encima del corazón, la presión de perfusión cerebral disminuye; también puede aparecer hipotensión sistémica. ${K8(1125)} Si se monitoriza la presión arterial invasiva, ponga el transductor a cero a la altura del polígono de Willis. ${K8(1125)} También aquí hace falta una medida contra el deslizamiento. ${K8(1125)}</p>
</section>

<section class="wrap blk ders-sec" id="kl32a-masa">
  <h2>Vuelco de la mesa y dolor de espalda en el paciente en supino</h2>
  <p class="intro">La base de la mesa quirúrgica es asimétrica; si el tronco no está sobre la base, la mesa puede inclinarse o volcar. ${K8(1125)}</p>
  ${sekil('masa', '¿Dónde está el centro de gravedad respecto a la base?', `Coloque al paciente en la orientación habitual y en la invertida; al añadir Trendelenburg, observe dónde cae la línea de gravedad respecto a la base. ${K8('1123–1125')}`, `Modelo esquemático de equilibrio. ${K8(1125)} No se da un límite numérico de peso; se consulta el límite de la propia mesa. ${K8(1125)}`)}
  <p>En la orientación habitual, el centro de gravedad está sobre la base. ${K8(1123)} Cuando se coloca al paciente invertido para el acceso quirúrgico o para la fluoroscopia con arco en C, el tronco se extiende hacia el extremo sin base debajo. ${K8(1125)} El riesgo es mayor en el paciente obeso y en el Trendelenburg. ${K8(1125)} Cuando la mesa se usa invertida, el límite de peso disminuye; respete estrictamente este límite. ${K8(1123)} ${K8(1125)}</p>
  <p>En el supino suele perderse la lordosis lumbar, por lo que el dolor de espalda es frecuente. ${K8(1125)} La anestesia general con relajante muscular y el bloqueo neuroaxial aumentan el riesgo al reducir el tono de los músculos paraespinales. ${K8(1125)} Si hay cifosis intensa, escoliosis o antecedentes de dolor de espalda, puede ser necesario un relleno adicional bajo la columna o una ligera flexión de caderas y rodillas. ${K8(1125)}</p>
</section>

<section class="wrap blk ders-sec" id="kl32a-litotomi">
  <h2>Litotomía: las dos piernas a la vez y los dedos a la vista</h2>
  <p class="intro">En esta posición clásica de la cirugía ginecológica, rectal y urológica hay dos estructuras que conviene proteger especialmente: el nervio peroneo, a la altura de la cabeza del peroné, y los dedos que quedan cerca de la bisagra de la mesa. ${K8(1126)} ${K8(1128)}</p>
  ${sekil('litotomi', 'Localice los ángulos y los puntos de presión en la litotomía', `Toque los números: cabeza del peroné, estribo, ángulo de la cadera, reposabrazos y bisagra. ${K8('1126–1128')}`)}
  <ul>
    <li><b>Ángulos.</b> La cadera está flexionada 80–100° y las piernas en abducción de 30–45° respecto a la línea media. ${K8(1126)} Las rodillas se flexionan hasta que los segmentos entre las rodillas y los tobillos queden paralelos al tronco. ${K8(1126)} Una vez colocadas las piernas en los estribos, se baja la sección de los pies de la mesa y, a veces, se retira por completo. ${K8(1128)}</li>
    <li><b>Elevar y bajar.</b> Las piernas se mueven juntas y las caderas y las rodillas se flexionan a la vez. ${K8(1128)} Esto evita la torsión de la columna lumbar. ${K8(1128)}</li>
    <li><b>Soporte.</b> El estribo tipo bota sujeta el pie y la pantorrilla. ${K8(1126)} Acolche las prominencias óseas. ${K8(1128)} El nervio peroneo puede comprimirse entre la cabeza del peroné y el soporte de la pierna. ${K8(1128)} Mantenga el poste del estribo tipo «bastón» alejado del lado externo de la cabeza del peroné. ${K8(1127)}</li>
    <li><b>Manos.</b> Al volver a subir la sección de los pies de la mesa, los dedos de las manos que quedan a los lados del cuerpo pueden aplastarse. ${K8(1128)} Mantenga los brazos sobre el reposabrazos, lejos de la bisagra. ${K8(1128)} Si los brazos quedan a los lados, compruebe visualmente la posición de las manos cada vez que se mueva la sección de las piernas. ${K8(1128)}</li>
  </ul>
  <p>Al elevar las piernas aumenta el retorno venoso; en el paciente sano, el gasto cardiaco y, en menor medida, la presión venosa cerebral y la presión intracraneal aumentan de forma transitoria. ${K8(1128)} La presión intraabdominal aumenta, el diafragma se desplaza en sentido cefálico, y la distensibilidad y, potencialmente, el volumen corriente disminuyen. ${K8(1128)} En la obesidad o ante una gran masa abdominal, como un tumor o un embarazo, la presión puede alcanzar un nivel que impida el retorno venoso. ${K8(1128)} También aquí se pierde la lordosis lumbar y aparece el riesgo de dolor lumbar. ${K8(1128)} Para la hipotensión al bajar las piernas, véase la <a href="#/dersler/klinik/12a">Lección 12a</a>.</p>
</section>

<section class="wrap blk ders-sec" id="kl32a-kompartman">
  <h2>Síndrome compartimental en la pierna elevada</h2>
  <p class="intro">Cuando la pierna se eleva por encima del nivel de la aurícula derecha, la presión arterial local disminuye 0,78 mmHg por cada centímetro. ${K8(1128)} Cuanto más tiempo se mantiene elevada la pierna, mayor es el riesgo de una complicación rara pero devastadora. ${K8(1128)}</p>
  ${sekil('kompartman', 'Presión arterial en la pierna según la altura', `Cambie la altura de la pierna y la presión media basal; cuando la presión arterial baje, lea la presión que queda en la pierna. ${K8(1128)}`, `Cálculo: presión local = presión a nivel del corazón − 0,78 × altura (cm). Los intervalos de presión y altura son ejemplos. ${K8(1128)} El color y el flujo son esquemáticos. ${K8(1128)}`)}
  <p>La isquemia, el edema y la rabdomiólisis elevan la presión tisular dentro de la fascia. ${K8(1128)} En la litotomía se suman dos factores: el flujo arterial insuficiente a la pierna elevada y la disminución del retorno venoso por compresión directa o por flexión excesiva de la cadera. ${K8(1128)} La reperfusión aumenta aún más el edema. ${K8(1128)}</p>
  <div class="tbl-wrap"><table class="tbl"><caption>Incidencia en una revisión retrospectiva de 572.498 intervenciones</caption>
    <thead><tr><th scope="col">Posición</th><th scope="col">Síndrome compartimental</th></tr></thead>
    <tbody>
      <tr><th scope="row">Litotomía</th><td>1 de cada 8.720 ${K8(1128)}</td></tr>
      <tr><th scope="row">Decúbito lateral</th><td>1 de cada 9.711 ${K8(1128)}</td></tr>
      <tr><th scope="row">Supino</th><td>1 de cada 92.441 ${K8(1128)}</td></tr>
    </tbody></table></div>
  <ul>
    <li><b>Duración.</b> En esta revisión, la única característica que distinguía a quienes desarrollaron el síndrome fue una duración prolongada del procedimiento. ${K8(1128)}</li>
    <li><b>Encuesta a urólogos (Inglaterra).</b> En todos los pacientes afectados la operación duró más de 3,5 horas. ${K8(1128)} La encuesta sugirió que el síndrome se notifica poco y es más frecuente de lo que se creía. ${K8(1128)}</li>
    <li><b>Litotomía alta.</b> Se desarrolló en dos de 185 pacientes urológicos; en ambos la duración superó las 5 horas. ${K8(1128)}</li>
    <li><b>Riesgos adicionales.</b> Pérdida de sangre, enfermedad vascular periférica, hipotensión, gasto cardiaco bajo e índice de masa corporal elevado. ${K8(1128)}</li>
    <li><b>Prevención.</b> Si la operación va a superar las 2–3 horas, se recomienda bajar las piernas de forma intermitente. ${K8(1128)} El uso de dispositivos de compresión intermitente de las piernas es controvertido. ${K8(1128)}</li>
  </ul>
</section>

<section class="wrap blk ders-sec" id="kl32a-lateral">
  <h2>Decúbito lateral: proteja el brazo, la oreja y el ojo inferiores</h2>
  <p class="intro">En la cirugía torácica, retroperitoneal y de cadera, el lado que no se opera queda abajo; la axila, la oreja y el ojo de ese lado son los más expuestos. ${K8('1129–1130')}</p>
  ${sekil('lateral', 'Soportes y puntos de presión en el paciente en decúbito lateral', `Toque los números: rodillo, axila, soporte de la cabeza, brazos, rodillas y punto de flexión. ${K8('1129–1130')}`)}
  <ul>
    <li><b>Piernas.</b> Para reducir el estiramiento de los nervios, flexione la pierna inferior y coloque una almohada entre las rodillas. ${K8(1129)}</li>
    <li><b>Tronco.</b> Apóyelo por delante y por detrás. ${K8(1129)} Coloque el soporte renal bajo la cresta ilíaca inferior; si está mal colocado, puede comprimir la vena cava inferior. ${K8(1129)}</li>
    <li><b>Si se va a flexionar la mesa.</b> El punto de flexión y la almohadilla renal deben quedar bajo la cresta ilíaca, y no a nivel del costado ni de las costillas. ${K8(1129)} Así el pulmón inferior se comprime lo mínimo. ${K8(1129)}</li>
    <li><b>Brazos.</b> El brazo inferior queda perpendicular al tronco sobre un reposabrazos acolchado; el superior se apoya aparte. ${K8(1129)} Ninguno supera los 90°. ${K8(1129)} En algunas toracotomías altas puede ser necesario llevar el brazo superior por encima del plano del hombro; vigile la afectación neurovascular. ${K8(1129)}</li>
    <li><b>Cabeza.</b> Manténgala neutra; suele hacer falta un apoyo adicional. ${K8(1129)} La rotación lateral excesiva del cuello puede estirar el plexo braquial. ${K8(1129)} La almohada debe quedar lejos del ojo inferior. ${K8(1130)} Revise con regularidad la oreja y el ojo inferiores. ${K8(1129)}</li>
  </ul>
  <h3>El «rodillo axilar» no se coloca en la axila</h3>
  <p>El rodillo se coloca entre la pared torácica y la mesa, justo caudal a la axila inferior. ${K8(1130)} Su objetivo es proteger el hombro y la axila del peso del tórax; para ello también puede usarse una bolsa de suero intravenoso. ${K8(1130)} Si se usa una almohadilla en forma de pera en lugar del rodillo, compruebe que la axila quede libre de presión. ${K8(1130)}</p>
  <p>Sea cual sea la técnica elegida, vigile el pulso en el brazo inferior. ${K8(1130)} La compresión vascular y la obstrucción venosa son riesgos de esta posición. ${K8(1130)} Una lectura baja de la pulsioximetría en la mano inferior puede ser un signo precoz de circulación comprometida. ${K8(1130)} La hipotensión medida en ese brazo también puede deberse a la compresión de la arteria axilar. ${K8(1130)}</p>
</section>

<section class="wrap blk ders-sec" id="kl32a-vq">
  <h2>En decúbito lateral, la ventilación va arriba y la sangre abajo</h2>
  <p class="intro">En el paciente con ventilación mecánica, el pulmón superior se ventila en exceso, mientras que la gravedad dirige el flujo sanguíneo al pulmón inferior, mal ventilado; el equilibrio V/Q se altera. ${K8('1130–1131')}</p>
  ${sekil('vq', 'Los dos pulmones en decúbito lateral', `Alterne entre ventilación bipulmonar, ventilación unipulmonar e inclinación con la cabeza hacia abajo; compare la dirección del aire y del flujo sanguíneo. ${K8('1130–1131')}`, `El flujo, los volúmenes y las presiones son esquemáticos. ${K8('1130–1131')}`)}
  <p>El pulmón inferior queda comprimido por el peso del mediastino y por la presión desproporcionada del contenido abdominal en sentido cefálico. ${K8('1130–1131')} Aun así, esta posición se prefiere en la cirugía pulmonar y en la ventilación unipulmonar. ${K8(1131)} Cuando el pulmón superior se colapsa, el volumen minuto pasa al inferior. ${K8(1131)} Como la distensibilidad también es baja, la presión necesaria en la vía aérea puede aumentar todavía más. ${K8(1131)} En este cuadro, la inclinación con la cabeza hacia abajo eleva la fracción de cortocircuito. ${K8(1131)} Las fases de la relación V/Q desde la vigilia hasta el tórax abierto: <a href="#/dersler/klinik/06a">Lección 06a</a>.</p>
</section>

<section class="wrap blk ders-sec" id="kl32a-pron">
  <h2>Prono: ¿quién sujeta el tubo y el cuello, y en qué se apoya la cabeza?</h2>
  <p class="intro">Durante el giro, la responsabilidad prioritaria del anestesiólogo es mantener la columna cervical en la línea media y controlar el tubo endotraqueal; la única excepción puede ser el paciente cuyo marco con clavos sujeta el cirujano. ${K8(1131)}</p>
  ${sekil('pron', 'Paciente en prono sobre un marco de Wilson', `Toque los números: almohadilla de la cabeza, ojos, tórax y abdomen, brazos, soporte de rodillas y piernas. ${K8('1131–1133')}`)}
  <p>El prono (decúbito ventral) permite el acceso a la fosa posterior, la cara posterior de la columna, la cadera, la región perirrectal y la cara posterior de la extremidad inferior. ${K8(1131)} Según la operación, la constitución y las enfermedades asociadas, se aplican cuidados anestésicos monitorizados o anestesia general. ${K8(1131)}</p>
  <h3>Del supino al prono</h3>
  <ol>
    <li>En anestesia general, asegure la vía aérea con el paciente en supino, normalmente con tubo endotraqueal; fije el tubo con cinta. ${K8(1131)}</li>
    <li>Coloque y fije bien las vías y los tubos antes del giro. ${K8(1133)}</li>
    <li>Decida qué monitores y vías se desconectarán. ${K8(1131)} Suele ser más fácil mantener conectados los del brazo del lado interno, el que menos se mueve en el giro. ${K8(1131)}</li>
    <li>Desconecte el tubo del circuito durante el giro para que no se desplace. ${K8(1131)}</li>
    <li>Reinicie la ventilación y la monitorización lo antes posible. ${K8(1131)}</li>
  </ol>
  <h3>Elegir el soporte de la cabeza</h3>
  <p>En el soporte facial, el peso debe recaer en las prominencias óseas y los ojos y los tejidos blandos deben quedar libres de presión. ${K8(1131)} En el paciente sedado, si el movimiento del cuello es suficiente, la cabeza puede girarse hacia un lado; en la anestesia general, la cabeza suele mantenerse neutra. ${K8(1131)}</p>
  <div class="tbl-wrap"><table class="tbl"><caption>Soportes de la cabeza en el paciente en prono</caption>
    <thead><tr><th scope="col">Soporte</th><th scope="col">¿Dónde apoya y qué ofrece?</th><th scope="col">¿A qué hay que prestar atención?</th></tr></thead>
    <tbody>
      <tr><th scope="row">Almohadilla blanda con orificio</th><td>Se apoyan la frente, las regiones malares y el mentón; los ojos, la nariz y la boca quedan en el hueco. ${K8(1132)} Tiene una abertura para la salida del tubo. ${K8(1131)}</td><td>La cara no siempre es visible. ${K8('1131–1132')} Un sistema de espejo facilita la comprobación intermitente de los ojos. ${K8('1131–1132')}</td></tr>
      <tr><th scope="row">Herradura</th><td>Se apoyan la frente y las regiones malares; se accede a la vía aérea y los ojos son visibles. ${K8(1132)}</td><td>Ajuste la anchura a los huesos de la cara y la altura de modo que el cuello no quede en flexión ni extensión excesivas. ${K8(1132)}</td></tr>
      <tr><th scope="row">Clavos de Mayfield</th><td>Proporcionan una fijación rígida y no presionan directamente la cara. ${K8(1132)} Se usan sobre todo en la cirugía craneal y cervical. ${K8(1132)}</td><td>Si el paciente se mueve, puede producirse un desgarro del cuero cabelludo o una lesión de la columna cervical. ${K8(1132)} La torsión o la flexión del cuello puede cambiar la profundidad del tubo; una posición extrema puede aumentar el riesgo de lesión medular. ${K8(1132)}</td></tr>
    </tbody></table></div>
  <p>La herradura y los clavos se conectan a la mesa con brazos articulados ajustables; bloquee por completo todas las articulaciones para que la cabeza no caiga de repente. ${K8(1132)} Compruebe con frecuencia que no hay presión sobre los ojos y que la vía aérea está segura. ${K8(1132)} Si se usa almohadilla o herradura, la carga debe recaer solo en las prominencias óseas de la cara. ${K8(1132)} Cierre los ojos con cinta. ${K8(1131)} Si se utilizan potenciales evocados motores, compruebe también con frecuencia la posición de la lengua y de la vía aérea para prevenir lesiones por mordedura. ${K8(1132)} El prono es un factor de riesgo de pérdida visual perioperatoria. ${K8(1132)} Para más detalles, véase la <a href="#/dersler/klinik/32c">Lección 32c</a>.</p>
</section>

<section class="wrap blk ders-sec" id="kl32a-karin">
  <h2>¿Por qué el abdomen debe colgar libre en el paciente en prono?</h2>
  <p class="intro">El peso se reparte entre la caja torácica y la pelvis ósea y el abdomen queda libre; así se evita el aumento de la presión intraabdominal e intratorácica. ${K8(1133)}</p>
  ${sekil('karin', '¿Qué efecto tiene la presión abdominal sobre la vena cava y la columna?', `Deje el abdomen libre o presiónelo contra la mesa; observe la vena cava, las venas epidurales sin válvulas y el diafragma. ${K8(1133)}`, `Las presiones y los trazados de flujo son esquemáticos. ${K8(1133)} Las flechas indican la dirección de la presión y del movimiento. ${K8(1133)}`)}
  <p>La presión intraabdominal alta se transmite a las venas abdominales y de la columna, incluidas las venas epidurales, que no tienen válvulas. ${K8(1133)} En la cirugía de columna por vía posterior esto no es deseable: una presión venosa baja reduce el sangrado y facilita la intervención. ${K8(1133)} El aumento de presión también puede comprimir la vena cava inferior y disminuir el retorno venoso y el gasto cardiaco. ${K8(1133)}</p>
  <h3>Soportes y extremidades</h3>
  <ul>
    <li><b>Marcos.</b> Pueden utilizarse el marco de Wilson, la mesa de Jackson, el marco de Relton y la modificación de Mouradian/Simmons del marco de Relton. ${K8(1133)} Las almohadillas de gel o espuma también son opciones. ${K8(1133)} El soporte se extiende a ambos lados desde la clavícula hasta la cresta ilíaca. ${K8(1133)} Si se extiende más abajo, puede comprimir los vasos femorales y el nervio femoral. ${K8(1133)}</li>
    <li><b>Mamas y genitales.</b> Las mamas se sitúan medialmente a los soportes y los genitales no deben sufrir presión. ${K8(1133)}</li>
    <li><b>Brazos.</b> Quedan a los lados en posición neutra o por encima de la cabeza, apoyados en reposabrazos y con los codos ligeramente flexionados. ${K8('1132–1133')} Para el nervio cubital puede hacer falta relleno adicional bajo el codo. ${K8(1133)} El límite sigue siendo 90° de abducción. ${K8(1133)} Una abducción mayor puede tolerarse mejor en prono. ${K8(1131)}</li>
    <li><b>Piernas.</b> Se apoyan con almohadas y las caderas y las rodillas se flexionan ligeramente. ${K8(1132)}</li>
  </ul>
  <h3>Circulación y respiración</h3>
  <p>Si las piernas están en el mismo plano que el tronco, la reserva hemodinámica se conserva relativamente. ${K8(1133)} Un descenso marcado de las piernas o una inclinación de la mesa puede aumentar o disminuir el retorno venoso. ${K8(1133)} La variación de la presión del pulso (VPP) conserva su capacidad de predecir la respuesta a líquidos; sin embargo, en prono la VPP aumenta al principio y se observa algo más de variación que en supino. ${K8(1133)}</p>
  <p>La función respiratoria suele ser mejor que en supino. ${K8(1133)} Bajo anestesia, el decúbito prono mejora los volúmenes pulmonares y la oxigenación sin perjudicar la mecánica pulmonar, incluso en pacientes obesos y pediátricos. ${K8(1133)} Los segmentos posteriores cercanos al diafragma, aunque ya no son declives, se ventilan mejor mientras se conserva el flujo sanguíneo; la relación V/Q mejora. ${K8(1122)} ${K8(1133)} El motivo de su uso en el síndrome de distrés respiratorio agudo es que mejora la función respiratoria. ${K8(1133)}</p>
  <h3>Complicaciones que no deben pasar desapercibidas</h3>
  <p>Las principales son el edema de la vía aérea, las lesiones oculares y por compresión, y la desconexión involuntaria del tubo, del monitor o de la vía intravenosa. ${K8(1133)} Si se prevé una intervención prolongada o una gran pérdida de volumen intravascular, compruebe y registre la fuga de aire alrededor del manguito del tubo endotraqueal al inicio y al final de la intervención. ${K8(1133)} El resto de la cirugía de columna: <a href="#/dersler/klinik/08c">Lección 08c</a>.</p>
</section>

<section class="wrap blk ders-sec" id="kl32a-p1">
  <h2>Part I · Práctica de MTF (verdadero/falso múltiple)</h2>
  <p class="intro">Tres preguntas sobre la fisiología de la posición, la litotomía, el decúbito lateral y la posición en prono; marque cada afirmación por separado como verdadera o falsa.</p>
  <div data-viz="mtf" data-q="kl32a-1"></div>
  <div data-viz="mtf" data-q="kl32a-2"></div>
  <div data-viz="mtf" data-q="kl32a-3"></div>
</section>

<section class="wrap blk ders-sec" id="kl32a-p2">
  <h2>Part II · SOE 3 · Anestesia clínica</h2>
  <div class="card soe-soru">
    <h3>Pregunta inicial</h3>
    <p>Se planea una cirugía de columna lumbar por vía posterior en un paciente obeso. Se prevé que la operación sea larga y con gran pérdida de sangre. ¿Cómo coloca al paciente en prono sobre un marco de Wilson? Explique el efecto de la posición sobre la circulación y la respiración, y qué comprobará durante la operación.</p>
  </div>
  <h3>Esquema de respuesta</h3>
  <ol class="iskelet">
    <li><b>Preparación.</b> Como se prevén una intervención prolongada en prono y una gran pérdida de sangre, hablo con el paciente del riesgo de pérdida visual y planifico el consentimiento con el equipo quirúrgico. ${K8(1121)} Le pregunto qué posición tolera cómodamente. ${K8(1122)} Aseguro la vía aérea con tubo endotraqueal en supino, y coloco y fijo las vías antes del giro. ${K8(1131)} ${K8(1133)} Al inicio compruebo y registro la fuga de aire alrededor del manguito. ${K8(1133)}</li>
    <li><b>Giro.</b> En coordinación con el equipo, mantengo la columna cervical en la línea media y controlo yo el tubo. ${K8(1131)} Desconecto el tubo del circuito y reinicio la ventilación y la monitorización lo antes posible. ${K8(1131)}</li>
    <li><b>Cabeza y ojos.</b> La cabeza queda neutra, el peso recae en los huesos de la cara y los ojos están cerrados con cinta y libres de presión. ${K8('1131–1132')} Lo compruebo con frecuencia con un espejo o mirando directamente. ${K8('1131–1132')}</li>
    <li><b>Tronco.</b> Los soportes se extienden de la clavícula a la cresta ilíaca, el abdomen cuelga libre, las mamas quedan en posición medial y los genitales libres de presión. ${K8(1133)}</li>
    <li><b>Extremidades.</b> Los brazos no superan los 90°, los codos están ligeramente flexionados y acolchados; las caderas y las rodillas están en ligera flexión. ${K8('1132–1133')}</li>
    <li><b>Fisiología.</b> La presión sobre el abdomen puede comprimir la vena cava y reducir el gasto, y aumentar el sangrado por las venas epidurales. ${K8(1133)} Con el abdomen libre, los volúmenes pulmonares y la oxigenación son más favorables que en supino, también en el paciente obeso. ${K8(1133)}</li>
    <li><b>Seguimiento y despertar.</b> Reviso con frecuencia los ojos, el tubo y los puntos de presión y, al final, vuelvo a comprobar y registrar la fuga de aire alrededor del manguito. ${K8('1132–1133')}</li>
  </ol>
  <div class="note"><b>Dibuje/Explique.</b> Dibuje un corte lateral del paciente en prono: soporte del tórax y la pelvis, abdomen libre, vena cava inferior y venas epidurales. ${K8(1133)} Muestre con flechas cómo afecta la presión abdominal a la columna y al retorno venoso al corazón. ${K8(1133)}</div>
  <div class="note plain"><b>Posibles preguntas adicionales.</b> (1) ¿Cuánto y durante cuánto tiempo aumenta el gasto cardiaco en el Trendelenburg? ${K8(1124)} (2) ¿Cómo protege la extremidad inferior en una litotomía que durará cinco horas? ${K8(1128)} (3) ¿Dónde coloca el rodillo axilar y cómo reconoce una colocación incorrecta? ${K8(1130)} (4) ¿Cuál es la diferencia entre la herradura y la fijación con clavos? ${K8(1132)}</div>
</section>

<section class="wrap blk ders-sec" id="kl32a-ozet">
  <h2>Resumen</h2>
  <ul class="ozet">
    <li>La anestesia suprime los reflejos compensadores; la presión positiva y la PEEP reducen aún más el retorno venoso. ${K8(1122)}</li>
    <li>En supino, la abducción del brazo se mantiene por debajo de 90° y la cabeza en la línea media; se evita la hombrera. ${K8(1126)}</li>
    <li>El Trendelenburg aumenta el gasto en torno al 9%; la ganancia empieza a perderse en unos 10 minutos; está contraindicado si la PIC está elevada. ${K8('1124–1125')}</li>
    <li>En la litotomía las piernas se mueven juntas y se protegen la cabeza del peroné y los dedos. ${K8(1128)} En una operación que supere las 2–3 horas se recomienda bajar las piernas de forma intermitente. ${K8(1128)}</li>
    <li>En decúbito lateral, el rodillo se coloca caudal a la axila y no dentro de ella, y se vigila el pulso en el brazo inferior. ${K8(1130)}</li>
    <li>En prono, la almohadilla apoya la cabeza en los huesos de la cara y el peso del tronco lo soportan la caja torácica y la pelvis; los ojos quedan libres de presión y el abdomen libre. ${K8('1131–1133')}</li>
  </ul>
  <div data-viz="tamam" data-modul="klinik" data-bolum="32a"></div>
  <nav class="ders-gec" aria-label="Entre lecciones">
    <a href="#/dersler/klinik/31">← Anestesia en cirugía robótica: seguridad del sistema, efectos fisiológicos y manejo multidisciplinar</a>
    <a href="#/dersler/klinik/32b">Siguiente: Posiciones sentada y robótica, lesión de nervios periféricos, lesiones por compresión y mordedura, y NORA →</a>
  </nav>
</section>`
  };

  const soru = (no, kok, kaynak, onermeler) => ({ no, kok, kaynak, kagit: 'Paper B · Anestesia clínica', onermeler });

  VERI.sorular['kl32a-1'] = soru(1, 'Sobre fisiología de la posición y variantes del supino:', 'K8 C1 B34 · Fisiología, supino, Trendelenburg', [
    { t: 'En una persona despierta, el retorno venoso disminuye inicialmente al pasar de la bipedestación al decúbito supino.', d: false, n: `Falso. El retorno venoso, la precarga, el volumen sistólico y el gasto aumentan al principio; después los reflejos reducen la frecuencia cardiaca y el gasto. ${K8(1122)}` },
    { t: 'La ventilación con presión positiva reduce el gradiente de presión venosa que va de la periferia a la aurícula derecha.', d: true, n: `Verdadero. El aumento de la presión intratorácica media reduce este gradiente, que ya es bajo. ${K8(1122)}` },
    { t: 'El aumento de alrededor del 9% del gasto cardiaco en la posición de Trendelenburg es permanente mientras dura la inclinación.', d: false, n: `Falso. El gasto empieza a volver al valor basal en unos 10 minutos. ${K8(1124)}` },
    { t: 'La posición de Trendelenburg está contraindicada en el paciente con presión intracraneal elevada.', d: true, n: `Verdadero. La inclinación con la cabeza hacia abajo aumenta la presión intracraneal e intraocular. ${K8('1124–1125')}` },
    { t: 'En el paciente en supino, si la cabeza se gira en exceso hacia el lado contrario al brazo en abducción, aumenta el riesgo de estiramiento del plexo braquial.', d: true, n: `Verdadero. La cabeza debe mantenerse en la línea media y debe evitarse la rotación excesiva hacia el lado contrario al brazo. ${K8(1126)}` }
  ]);

  VERI.sorular['kl32a-2'] = soru(2, 'Sobre las posiciones de litotomía y decúbito lateral:', 'K8 C1 B34 · Litotomía, decúbito lateral', [
    { t: 'Cuando la pierna se eleva 50 cm por encima de la aurícula derecha, la presión arterial local disminuye unos 39 mmHg.', d: true, n: `Verdadero. Baja 0,78 mmHg por cada centímetro: 50 × 0,78 = 39. ${K8(1128)}` },
    { t: 'Al pasar a la litotomía, las piernas se elevan una a una para reducir la tensión lumbar.', d: false, n: `Falso. Las dos piernas se elevan juntas mientras se flexionan las caderas y las rodillas; así se evita la torsión lumbar. ${K8(1128)}` },
    { t: 'El rodillo axilar se coloca directamente dentro de la axila inferior para proteger el plexo braquial.', d: false, n: `Falso. El rodillo se coloca justo caudal a la axila, entre la pared torácica y la mesa. ${K8(1130)}` },
    { t: 'En una amplia revisión retrospectiva, el síndrome compartimental fue menos frecuente en decúbito lateral que en supino.', d: false, n: `Falso. Se halló 1 de cada 9.711 en lateral y 1 de cada 92.441 en supino. ${K8(1128)}` },
    { t: 'En el paciente en decúbito lateral con ventilación mecánica, el pulmón superior se ventila en exceso mientras el flujo sanguíneo aumenta en el pulmón inferior.', d: true, n: `Verdadero. Esta distribución agrava el desajuste V/Q. ${K8('1130–1131')}` }
  ]);

  VERI.sorular['kl32a-3'] = soru(3, 'Sobre la posición en prono:', 'K8 C1 B34 · Prono', [
    { t: 'Para evitar que se desplace al pasar de supino a prono, el tubo endotraqueal debe desconectarse del circuito.', d: true, n: `Verdadero. La ventilación y la monitorización se restablecen lo antes posible. ${K8(1131)}` },
    { t: 'El aumento de la presión intraabdominal puede transmitirse a las venas epidurales, que no tienen válvulas.', d: true, n: `Verdadero. Por ello, en la cirugía de columna por vía posterior se deja el abdomen libre. ${K8(1133)}` },
    { t: 'Si los soportes del tronco se extienden más allá de las crestas ilíacas, pueden comprimir los vasos femorales y el nervio femoral.', d: true, n: `Verdadero. Los soportes deben extenderse desde las clavículas hasta las crestas ilíacas. ${K8(1133)}` },
    { t: 'La variación de la presión del pulso pierde su capacidad de predecir la respuesta a líquidos en prono.', d: false, n: `Falso. La capacidad predictiva no cambia; solo se observa un aumento inicial de la variación de la presión del pulso. ${K8(1133)}` },
    { t: 'La fijación con clavos no presiona directamente la cara.', d: true, n: `Verdadero. En cambio, si el paciente se mueve pueden producirse un desgarro del cuero cabelludo o una lesión de la columna cervical. ${K8(1132)}` }
  ]);
})();
