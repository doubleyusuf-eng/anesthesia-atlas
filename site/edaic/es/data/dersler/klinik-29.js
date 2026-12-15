VERI.sorular = VERI.sorular || {};
VERI.sorular['kl29-1'] = {
  no: 1, kok: '¿Qué conclusiones pueden extraerse de los estudios de seguridad?', kagit: 'Paper B · Anestesia clínica', kaynak: '[[K7 s. 2550–2552]]',
  onermeler: [
    { t: 'El Estudio Nacional del Halotano puso fin a la polémica sobre la hepatitis por halotano.', d: false, n: 'La comparación mostró que el halotano era seguro frente a las alternativas de la época, pero la cuestión específica de la hepatitis quedó abierta. [[K7 s. 2550]]' },
    { t: 'En una serie de anestesias espinales se detectó un meningioma espinal en el paciente que desarrolló secuelas neurológicas graves y permanentes.', d: true, n: 'El meningioma de este paciente no se había diagnosticado antes de la anestesia espinal. [[K7 s. 2550]]' },
    { t: 'Los estándares básicos de monitorización incluían la detección de dióxido de carbono en el gas espirado.', d: true, n: 'Los estándares de la ASA incluían buscar dióxido de carbono en el gas espirado durante la anestesia general. [[K7 s. 2550]]' },
    { t: 'En el enfoque de Deming, la vía principal para reducir los errores es vigilar más estrechamente al trabajador.', d: false, n: 'El enfoque de Deming busca modificar los procesos que favorecen los errores. [[K7 s. 2552]]' },
    { t: 'Cuando un sistema falla, se espera que el análisis de causa raíz llegue a una única explicación.', d: false, n: 'Varios factores suelen contribuir a la vez al fallo. [[K7 s. 2552]]' },
  ],
};
VERI.sorular['kl29-2'] = {
  no: 2, kok: 'Verificación previa al procedimiento y comunicación del equipo', kagit: 'Paper B · Anestesia clínica', kaynak: '[[K7 s. 2552–2557]]',
  onermeler: [
    { t: 'El protocolo universal también verifica que las imágenes necesarias para el procedimiento estén disponibles.', d: true, n: 'Antes del procedimiento, el equipo comprueba que el material necesario y las imágenes estén disponibles. [[K7 s. 2552]]' },
    { t: 'En el paquete de medidas para el catéter venoso central descrito en el libro se prefiere la povidona yodada para preparar la piel.', d: false, n: 'En el paquete de medidas descrito en los estudios, el lugar de inserción se preparó con clorhexidina. [[K7 s. 2552]]' },
    { t: 'En el ejemplo del libro, se hace una nueva pausa cuando cambia la posición para el segundo bloqueo.', d: true, n: 'El formulario de la Virginia Commonwealth University reserva un espacio para registrar la pausa adicional. [[K7 s. 2554–2555]]' },
    { t: 'El miembro del equipo que no es médico y registra la lista de verificación puede exigir que se cumpla.', d: true, n: 'Quien asume la tarea de registrar también tiene la autoridad para asegurar que se aplique la lista. [[K7 s. 2557]]' },
    { t: 'Notificar de forma completa la cirugía planificada ayuda a elegir la anestesia regional adecuada.', d: true, n: 'La programación quirúrgica orienta tanto la preparación del instrumental por la enfermera como el plan de anestesia regional. [[K7 s. 2557]]' },
  ],
};
VERI.sorular['kl29-3'] = {
  no: 3, kok: 'Medición de la calidad y mejora continua', kagit: 'Paper B · Anestesia clínica', kaynak: '[[K7 s. 2558–2559]]',
  onermeler: [
    { t: 'Tras la cirugía colorrectal, la temperatura del paciente en la unidad de recuperación postanestésica es un criterio de consenso que determina directamente la calidad de la anestesia.', d: false, n: 'El libro incluye esta temperatura entre los indicadores indirectos monitorizados. [[K7 s. 2558]]' },
    { t: 'Los registros anestésicos electrónicos facilitan la recopilación de los datos necesarios para obtener estadísticas válidas.', d: true, n: 'Reunir una cantidad suficiente de datos depende del uso generalizado de los registros electrónicos y de los sistemas de gestión de información anestésica. [[K7 s. 2558]]' },
    { t: 'En un proyecto PDSA, la forma de medir el avance hacia el objetivo se define durante la planificación.', d: true, n: 'El método para evaluar el éxito se define junto con el objetivo. [[K7 s. 2559]]' },
    { t: 'En el PDSA, el paso de aplicar el cambio va seguido de la revisión de los resultados.', d: true, n: 'El equipo revisa los resultados de la aplicación y decide el siguiente ajuste con esos hallazgos. [[K7 s. 2559]]' },
    { t: 'El libro define la formación en Seis Sigma como requisito previo para iniciar el PDSA.', d: false, n: 'Seis Sigma exige una formación más específica, mientras que el PDSA puede aplicarse sin formación especial. [[K7 s. 2559]]' },
  ],
};

// Her seçimin kaynaklı açıklaması hem şekilde hem de açılır okuma listesinde kullanılabilir.
const KL29_SEKIL = {
  kanit: [
    ['Anestesia espinal', 'En el Reino Unido, la aparición de paraplejía en dos pacientes tras una anestesia espinal casi puso fin al uso de la técnica. [[K7 s. 2550]] Dripps y Vandam examinaron con qué frecuencia aparecían secuelas neurológicas graves en un amplio grupo de pacientes sometidos a anestesia espinal antes de que se tomara la misma decisión en Norteamérica. [[K7 s. 2550]]'],
    ['Halotano', 'Cuando el halotano entró en la práctica clínica en 1954, se planteó si aumentaba el riesgo de lesión hepática. [[K7 s. 2550]] El Estudio Nacional del Halotano, antes de que se generalizara el término investigación de resultados, comparó los resultados de los pacientes que recibieron halotano con los de quienes recibieron los otros agentes disponibles entonces. [[K7 s. 2550]]'],
    ['Monitorización básica', 'La adopción de estándares de monitorización que incluían la búsqueda de dióxido de carbono en el gas espirado durante la anestesia general se asoció con una disminución del número de pacientes con lesión cerebral o muerte por incidentes relacionados con la ventilación. [[K7 s. 2550]]'],
  ],
  sistem: [
    ['El trabajador', 'Ante un error, la primera reacción puede ser volver a formar al trabajador, exigirle un mejor desempeño o aumentar la supervisión de la dirección. [[K7 s. 2552]] Esta visión explica el error como un fallo de la persona. [[K7 s. 2552]]'],
    ['El proceso', 'Al examinar el mismo suceso desde el punto de vista del sistema, se buscan conjuntamente los factores de la forma de trabajar que dan pie al error. [[K7 s. 2552]] Modificar el proceso para reducir las variaciones indeseadas de la práctica hace menos probables los errores fortuitos. [[K7 s. 2549]]'],
  ],
  protokol: [
    ['Procedimiento invasivo', 'Antes del procedimiento, el equipo confirma de forma conjunta la identidad del paciente, el procedimiento previsto, el lugar de intervención y la identidad del médico que lo realizará. [[K7 s. 2552]] Comprueba que se haya obtenido el consentimiento informado y que el material necesario y las imágenes estén disponibles. [[K7 s. 2552]]'],
    ['Segundo bloqueo', 'En el Virginia Commonwealth University Health System se hace una pausa de verificación antes de cada intervención de anestesia regional. [[K7 s. 2554]] Cuando cambia la posición del paciente para el segundo bloqueo, el equipo vuelve a detenerse y registra esta verificación por separado. [[K7 s. 2554–2555]]'],
    ['Catéter central', 'Cuando es obligatorio usar una lista de verificación antes de colocar cada catéter venoso central, disminuye la probabilidad de que se omita alguna de las medidas del paquete de prevención de infecciones. [[K7 s. 2552–2553]]'],
  ],
  iletisim: [
    ['Protamina', 'En la cirugía cardiaca, tras finalizar la perfusión extracorpórea, el anestesista anuncia que ha iniciado la infusión de protamina de modo que el cirujano y el perfusionista lo oigan con claridad. [[K7 s. 2557]] Este aviso ayuda a evitar que el cirujano use el aspirador de la bomba para la sangre del campo quirúrgico y que el perfusionista reinicie la perfusión extracorpórea sin administrar heparina adicional. [[K7 s. 2557]]'],
    ['Programación quirúrgica', 'Cuando el cirujano notifica de forma correcta y completa la cirugía planificada, las enfermeras de quirófano pueden preparar el instrumental adecuado para esa intervención. [[K7 s. 2557]] Una programación quirúrgica correcta también ayuda a que la técnica de anestesia regional se ajuste a la intervención. [[K7 s. 2557]]'],
    ['Preocupación por la seguridad', 'En un equipo que funciona bien, las diferencias de rango no impiden expresar una preocupación por la seguridad. [[K7 s. 2557]] Para evitar que se dañe al paciente, todo miembro del equipo tiene autoridad para detener el proceso y lo considera su responsabilidad cuando es necesario. [[K7 s. 2557]]'],
  ],
  olcum: [
    ['Resultado quirúrgico', 'La muy baja frecuencia de infecciones del sitio quirúrgico es uno de los indicadores aceptados de la calidad de la atención quirúrgica. [[K7 s. 2558]] Una mortalidad perioperatoria muy baja es también una medida de resultado utilizada con el mismo fin. [[K7 s. 2558]]'],
    ['Antibiótico', 'Los registros permiten seguir qué antibiótico se eligió antes de la cirugía y cuándo se administró. [[K7 s. 2558]] Las organizaciones han utilizado estos dos datos como indicador indirecto para evaluar la calidad de la atención anestésica. [[K7 s. 2558]]'],
    ['Temperatura', 'Tras la cirugía colorrectal, la temperatura corporal del paciente en la unidad de recuperación postanestésica es otro de los indicadores indirectos monitorizados. [[K7 s. 2558]]'],
  ],
  bildirim: [
    ['2006', 'Los Centros de Servicios de Medicare y Medicaid pusieron en marcha el programa de pago por desempeño. [[K7 s. 2558]] En esta fase, la bonificación dependía de que el profesional sanitario notificara las medidas de calidad. [[K7 s. 2558]]'],
    ['2013', 'Según el libro, todos los anestesistas, médicos especialistas en el tratamiento del dolor y enfermeros anestesistas registrados y certificados pasaron a estar obligados a notificar las medidas de calidad de Medicare. [[K7 s. 2558]]'],
    ['2015', 'El libro señala que a partir de esa fecha no se pagó bonificación a quienes notificaban las medidas de calidad. [[K7 s. 2558]] En el periodo descrito, la reducción aplicada a quienes no notificaban era del 0,5%. [[K7 s. 2558]]'],
  ],
  pdsa: [
    ['Planificar', 'Defina desde el principio qué desea lograr con el cambio y cómo medirá el avance del equipo hacia ese objetivo. [[K7 s. 2559]] Sea cual sea el nombre del método, el éxito requiere una planificación adecuada. [[K7 s. 2559]]'],
    ['Hacer', 'Que el grupo planifique continuamente y posponga la aplicación impide avanzar. [[K7 s. 2559]] Aplique el cambio planificado en el proceso asistencial. [[K7 s. 2559]]'],
    ['Estudiar', 'Revise los resultados obtenidos tras realizar el cambio. [[K7 s. 2559]] Haber definido al principio cómo medirá el logro del objetivo permite evaluar estos resultados. [[K7 s. 2559]]'],
    ['Actuar', 'A partir de los resultados, decida cómo perfeccionar el plan de mejora actual. [[K7 s. 2559]] El plan actualizado es el comienzo del siguiente ciclo. [[K7 s. 2559]]'],
    ['Si el ciclo se detiene', 'En la mejora continua, el ciclo se mantiene incluso después de obtener resultados, porque cuando los ciclos se interrumpen el rendimiento disminuye con el tiempo. [[K7 s. 2559]]'],
  ],
};

function kl29Sekil(id, baslik) {
  const secimler = KL29_SEKIL[id];
  return `<figure class="viz kl29-sekil"><h3>${baslik}</h3><div data-viz="kl29_${id}"></div><p class="viz-cap">${secimler[0][1]}</p>
  <details><summary>Leer todas las descripciones</summary><dl>${secimler.map(([ad, metin]) => `<dt>${ad}</dt><dd>${metin}</dd>`).join('')}</dl></details></figure>`;
}

SAYFALAR['dersler/klinik/29'] = {
  grup: 'dersler', eyebrow: 'Anestesia clínica · Capítulo 29', baslik: 'Seguridad del paciente, calidad y mejora del rendimiento',
  lede: '¿Por qué el equipo vuelve a detenerse cuando cambia la posición del paciente para el segundo bloqueo nervioso? ¿Cómo mediría la eficacia de una práctica de seguridad?',
  html: `
<nav class="wrap ders-nav" aria-label="En esta lección">${Object.entries({kanit:'Evidencia sobre seguridad',sistem:'Errores del sistema',protokol:'Listas de verificación',iletisim:'Comunicación del equipo',olcum:'Indicadores de calidad',pdsa:'PDSA',p1:'Part I',p2:'Part II',ozet:'Resumen'}).map(([id,ad]) => `<button type="button" data-scroll="kl29-${id}">${ad}</button>`).join('')}</nav>
<section class="wrap blk ders-sec" id="kl29-kanit"><h2>¿Cómo se investiga una preocupación por la seguridad?</h2>
<p class="intro">Algunos de los primeros estudios que evaluaron la seguridad de la atención examinaron cómo se administraba la anestesia y qué le ocurría después al paciente. [[K7 s. 2550]]</p>
${kl29Sekil('kanit','¿Qué conclusión se extrae de la observación?')}
<div class="card"><h3>Caso clínico · Secuelas neurológicas tras anestesia espinal</h3>
<p>De los 10.098 pacientes a los que Dripps y Vandam hicieron seguimiento, solo uno desarrolló secuelas neurológicas graves y duraderas. [[K7 s. 2550]] En este paciente se encontró un meningioma espinal no diagnosticado previamente. [[K7 s. 2550]] Los resultados de la serie ayudaron a evitar que se abandonara la anestesia espinal en Norteamérica. [[K7 s. 2550]]</p></div>
<p>En el Estudio Nacional del Halotano, el halotano resultó bastante seguro frente a las alternativas de la época. [[K7 s. 2550]] En cambio, los resultados del estudio no bastaron para resolver si existe realmente una hepatitis específica del halotano. [[K7 s. 2550]]</p>
<p>En la década de 1980, la anestesiología fue reconocida como la primera especialidad en adoptar guías de seguridad clínica obligatorias. [[K7 s. 2549–2550]] Al principio generó polémica que la Sociedad Americana de Anestesiólogos (ASA) determinara cómo debían trabajar los médicos. [[K7 s. 2550]] Tras la aceptación de los estándares, también disminuyó en EE. UU. el coste del seguro de responsabilidad civil profesional de los anestesistas. [[K7 s. 2550]]</p>
<p><a href="#/dersler/fizik/11a">Principio de medición de la capnografía →</a></p>
<h3>De un estudio aislado al trabajo continuo en seguridad</h3>
<ul><li><b>ASA y APSF.</b> Ellison Pierce, presidente de la ASA, creó en 1984 el Comité de Seguridad del Paciente y Gestión de Riesgos. [[K7 s. 2550]] La Fundación para la Seguridad del Paciente en Anestesia (APSF), fundada también por él, celebró en 2021 su 35.º aniversario. [[K7 s. 2550]] La fundación trabaja para mejorar la seguridad de la anestesia y de la atención perioperatoria, tanto para los pacientes como para los profesionales. [[K7 s. 2550]]</li>
<li><b>Continuidad en la clínica.</b> La ASA orienta al clínico con guías, documentos de posición, recomendaciones y criterios de práctica. [[K7 s. 2550]] Según Pierce, la seguridad es una necesidad permanente y se mantiene con la investigación, la formación y la práctica diaria en el lugar de trabajo. [[K7 s. 2550–2551]]</li>
<li><b>Entre especialidades.</b> El Instituto de Medicina (IOM) de la Academia Nacional de Ciencias de EE. UU., en su informe de 1999 <i>To Err Is Human</i>, reunió datos de seguridad y mostró dónde podía mejorarse la atención. [[K7 s. 2551]] Después, el informe <i>Crossing the Quality Chasm</i> examinó cómo las variaciones innecesarias de la práctica reducen la calidad y la seguridad. [[K7 s. 2551]]</li>
<li><b>Modelos asistenciales.</b> El Instituto para la Mejora de la Atención Sanitaria (IHI) refuerza el deseo de cambio, identifica y prueba con pacientes y profesionales sanitarios nuevos modelos asistenciales, y apoya la difusión de las innovaciones eficaces y de las buenas prácticas. [[K7 s. 2551]]</li></ul></section>

<section class="wrap blk ders-sec" id="kl29-sistem"><h2>Si un error se repite, ¿qué hay que cambiar?</h2>
<p class="intro">La calidad y la seguridad están estrechamente relacionadas con hacer el mismo trabajo de forma coherente y reducir la variabilidad innecesaria del proceso. [[K7 s. 2549]]</p>
${kl29Sekil('sistem','Dos enfoques del mismo error')}
<p>Walter Shewhart y su colaborador W. Edwards Deming popularizaron en la industria el uso de la estadística y de los gráficos de control para mejorar la fiabilidad de los procesos. [[K7 s. 2551]] Los orígenes de los trabajos sobre calidad y seguridad en medicina se basan en este enfoque. [[K7 s. 2551]]</p>
<ul><li><b>En la producción.</b> Cuando baja la tasa de error de un proceso, disminuyen el número de productos defectuosos y la necesidad de inspeccionar los productos uno a uno. [[K7 s. 2551]] Aumenta la satisfacción del cliente tanto con el producto como con el fabricante. [[K7 s. 2551]]</li>
<li><b>En la clínica.</b> Administrar el antibiótico profiláctico a tiempo y correctamente, y realizar la cirugía o el bloqueo regional en el lado y el lugar correctos son ejemplos del mismo principio. [[K7 s. 2551–2552]] Reducir los errores en estos procesos disminuye el daño evitable al paciente, elimina el coste adicional que causa el error y aumenta la calidad de la atención. [[K7 s. 2552]]</li></ul>
<p>Aunque la expresión «análisis de causa raíz» sugiera una sola causa, en el fallo de un sistema suelen intervenir varios factores a la vez. [[K7 s. 2552]] Según la idea expresada por Arthur Jones y popularizada por Paul Batalden, los accidentes también están entre los resultados que produce el funcionamiento actual de una organización. [[K7 s. 2552]]</p></section>

<section class="wrap blk ders-sec" id="kl29-protokol"><h2>¿Qué verifica el equipo antes de iniciar el procedimiento?</h2>
<p class="intro">El protocolo universal es un cambio de sistema que integra en el flujo habitual del trabajo las verificaciones críticas previas a un procedimiento invasivo. [[K7 s. 2552]]</p>
${kl29Sekil('protokol','Elija el procedimiento y vea la verificación necesaria')}
<figure class="viz kl29-sekil"><h3>Pausa de seguridad antes de la anestesia regional</h3><div data-viz="kl29_duraklama_resim"></div><p class="viz-cap">Paciente correcto, zona marcada, bandeja sin tocar y lista de verificación. [[K7 s. 2552]][[K7 s. 2554–2557]]</p></figure>
<p>Si se necesita antibiótico profiláctico, el equipo verifica también que se haya administrado el fármaco adecuado en el momento oportuno. [[K7 s. 2552]] La lista de verificación estándar, que Atul Gawande dio a conocer a un público amplio, es una ayuda cognitiva. [[K7 s. 2552]] La lista determina qué cuestiones debe abordar el equipo en la pausa previa al procedimiento. [[K7 s. 2552]]</p>
<p>La necesidad de cambiar de posición para el segundo bloqueo aparece con más frecuencia en la cirugía de las extremidades inferiores. [[K7 s. 2555]] El centro descrito en el libro registra las dos pausas en el mismo formulario e imprime la lista en el reverso del documento de consentimiento anestésico para facilitar su uso. [[K7 s. 2554–2555]]</p>
<h3>Paquete de prevención de infecciones para el catéter venoso central</h3>
<ul><li><b>Manos.</b> Quien coloca el catéter se limpia y desinfecta las manos adecuadamente. [[K7 s. 2552]]</li>
<li><b>Barreras.</b> El operador se pone gorro y mascarilla quirúrgicos, bata estéril y guantes estériles. [[K7 s. 2552]]</li>
<li><b>Preparación de la piel.</b> Para la antisepsia del sitio de inserción, el agente utilizado en los estudios es la clorhexidina en lugar de la povidona yodada. [[K7 s. 2552]]</li>
<li><b>Campo.</b> Se utilizan paños estériles lo bastante amplios para mantener la esterilidad del campo durante todo el procedimiento. [[K7 s. 2552]]</li></ul>
<figure class="viz kl29-sekil"><h3>Paquete de prevención de infecciones del catéter venoso central</h3><div data-viz="kl29_kateter_resim"></div><p class="viz-cap">Higiene de manos, máximas precauciones de barrera estéril y preparación con clorhexidina. [[K7 s. 2552–2553]]</p></figure>
<p>En los estudios se ha demostrado que con estas prácticas puede reducirse la frecuencia de las infecciones del torrente sanguíneo asociadas al catéter. [[K7 s. 2552]] El formulario obligatorio del ejemplo de la Virginia Commonwealth University se usa al colocar catéteres a pacientes que en ese momento no reciben anestesia ni cirugía. [[K7 s. 2556]] El sistema de gestión de información anestésica incluye un documento electrónico similar para los catéteres centrales. [[K7 s. 2556–2557]]</p></section>

<section class="wrap blk ders-sec" id="kl29-iletisim"><h2>¿Qué información debe llegar a quién?</h2>
<p class="intro">El uso correcto de la lista de verificación impulsa al médico a hablar con el equipo y recuerda que contribuye a la seguridad del paciente y al resultado quirúrgico. [[K7 s. 2557]]</p>
${kl29Sekil('iletisim','Elija una situación del equipo')}
<figure class="viz kl29-sekil"><h3>Protamina y aspirador de la bomba en la circulación extracorpórea</h3><div data-viz="kl29_cpb_resim"></div><p class="viz-cap">Detener el aspirador de la bomba antes de la infusión de protamina depende de la comunicación del equipo. [[K7 s. 2557]]</p></figure>
<p>Los autores eligieron tanto el ejemplo de la protamina como el de la programación quirúrgica porque conocen a pacientes que sufrieron daño al no transmitirse esta información. [[K7 s. 2557]]</p>
<p>Una buena comunicación previene errores en el equipo, aumenta la calidad y eleva la satisfacción con el entorno de trabajo. [[K7 s. 2557]] Quien registra el resultado de la lista no suele ser médico, y su tarea incluye la autoridad para asegurar que se cumpla la lista. [[K7 s. 2557]]</p>
<p>En los equipos que funcionan mal y se someten en exceso a la autoridad, los trabajadores pueden pensar que no se valora su opinión y temer una respuesta negativa si expresan una preocupación por la seguridad. [[K7 s. 2557]] En la práctica de Toyota, cualquier trabajador que sospeche un problema puede detener la línea de producción. [[K7 s. 2557]]</p></section>

<section class="wrap blk ders-sec" id="kl29-olcum"><h2>¿Qué pregunta responde el valor medido?</h2>
<p class="intro">Existen indicadores de resultado aceptados para la atención quirúrgica, pero en la época de publicación del libro no había consenso sobre qué mediciones muestran mejor la calidad de la atención anestésica. [[K7 s. 2558]]</p>
${kl29Sekil('olcum','Distinga la medida de resultado del indicador indirecto')}
<h3>Notificación de datos de calidad en EE. UU. · Periodo descrito en el libro</h3>
<p>El Sistema de Notificación de la Calidad Asistencial por los Médicos (PQRS) animaba a los profesionales y grupos sanitarios que cumplían los requisitos a notificar datos de calidad de la atención al programa Medicare de EE. UU. [[K7 s. 2558]]</p>
${kl29Sekil('bildirim','Elija el año: bonificación, obligación de notificar y reducción')}
<div class="note plain"><b>Nota del Atlas.</b> El libro indica que la reducción aplicada a quienes no notificaban era del 0,5%. Los CMS aplicaron una reducción del 1,5% en 2015 y del 2% a partir de 2016. En 2017, el PQRS fue sustituido por el programa MIPS (Sistema de Pago de Incentivos Basado en el Mérito).</div>
<h3>¿Con qué se comparan los resultados de un médico?</h3>
<p>En 2009, la ASA encargó al Instituto de Calidad en Anestesia (AQI) que desarrollara y reuniera indicadores válidos de la atención anestésica utilizables en programas de mejora. [[K7 s. 2558]] El instituto, respaldado y financiado por la ASA, permite que los médicos y los grupos de profesionales comparen su rendimiento con los datos de la base nacional, que incluye decenas de millones de anestesias. [[K7 s. 2551]]</p>
<p>Reunir el gran volumen de datos necesario para una evaluación estadísticamente válida depende del uso generalizado de los registros médicos electrónicos y de los sistemas de gestión de información anestésica (AIMS). [[K7 s. 2558]] Se espera que los indicadores combinados aclaren la relación entre la calidad de la anestesia y los resultados clínicos que importan a los pacientes. [[K7 s. 2558]]</p></section>

<section class="wrap blk ders-sec" id="kl29-pdsa"><h2>¿Cómo se lleva a cabo un ciclo de mejora?</h2>
<p class="intro">Los autores recomiendan que cada centro utilice un método estándar para planificar y ejecutar sus proyectos de mejora de la calidad. [[K7 s. 2559]]</p>
${kl29Sekil('pdsa','Planificar → Hacer → Estudiar → Actuar')}
<p>En cada departamento y centro médico hay numerosas oportunidades de mejorar la calidad de la atención, y el personal de anestesiología debe participar en muchas de ellas. [[K7 s. 2558]] El Consejo de Acreditación para la Formación Médica de Posgrado de EE. UU. exige que los residentes participen en trabajos de mejora de la calidad. [[K7 s. 2558]]</p>
<div class="card"><h3>Aplique el ciclo al ejemplo del catéter central</h3>
<p><b>¿Cuál es su objetivo?</b> Si pretende reducir las infecciones del torrente sanguíneo asociadas al catéter, el resultado del paciente que debe seguirse es la frecuencia de estas infecciones. [[K7 s. 2552–2553]] <b>¿Qué puede cambiar?</b> Que el equipo revise las prácticas del paquete con una lista de verificación antes de insertar cada catéter reduce la probabilidad de que se omitan elementos. [[K7 s. 2552–2553]]</p>
<p><b>¿Qué hace después?</b> Tras aplicar el cambio, revise los resultados y decida cómo ajustar el proceso en el siguiente ciclo. [[K7 s. 2559]]</p></div>
<p>El libro señala que son pocos los anestesistas que conocen el método y que el IHI ofrece diversas herramientas para enseñar a mejorar el rendimiento. [[K7 s. 2558–2559]] Seis Sigma, preferido por algunos centros, es un método razonable, pero exige una formación más específica. [[K7 s. 2559]]</p>
<p>Los autores prefieren el ciclo PDSA, desarrollado por Shewhart y adaptado por Deming y el IHI, por su sencillez y porque puede aplicarse sin formación especial. [[K7 s. 2559]] En la mejora continua, el ciclo se mantiene incluso después de obtener resultados, porque cuando los ciclos se interrumpen el rendimiento disminuye con el tiempo. [[K7 s. 2559]]</p></section>

<section class="wrap blk ders-sec" id="kl29-p1"><h2>Part I · Verdadero/falso múltiple</h2><p>Evalúe cada afirmación por separado.</p>
<div class="viz"><div data-viz="mtf" data-q="kl29-1"></div></div>
<div class="viz"><div data-viz="mtf" data-q="kl29-2"></div></div>
<div class="viz"><div data-viz="mtf" data-q="kl29-3"></div></div></section>
<section class="wrap blk ders-sec" id="kl29-p2"><h2>Part II · SOE 3 · Anestesia clínica</h2>
<div class="card soe-soru"><h3>Pregunta inicial</h3><p>En una intervención en el miembro inferior se cambió la posición del paciente para el segundo bloqueo regional. [[K7 s. 2555]] ¿Qué verificación realiza con el equipo antes de iniciar el bloqueo? Si un miembro del equipo expresa una preocupación por la seguridad, ¿cómo actúa?</p></div>
<h3>Esquema de respuesta</h3><ol class="iskelet"><li>Antes del segundo bloqueo, hago una nueva pausa en la nueva posición y registro la verificación por separado. [[K7 s. 2554–2555]]</li>
<li>Confirmo con el equipo la identidad del paciente, el procedimiento, el lado y la zona, quién lo realizará y si se ha obtenido el consentimiento informado. [[K7 s. 2552]] Compruebo que el material y las imágenes necesarios estén disponibles y, si procede, que el antibiótico adecuado se haya administrado a tiempo. [[K7 s. 2552]]</li>
<li>Respaldo la autoridad que tiene quien expresa la preocupación para detener el procedimiento. [[K7 s. 2557]] Si hay un fallo en la verificación, examino los factores del proceso que contribuyeron. [[K7 s. 2552]]</li></ol>
<div class="note"><b>Dibuje / Explique.</b> Dibuje un ciclo PDSA para mejorar la práctica de la pausa: defina el objetivo y el criterio de medida, aplique el cambio, revise el resultado y ajuste el plan siguiente. [[K7 s. 2559]]</div>
<div class="note plain"><b>Posibles preguntas adicionales.</b> ¿Qué barreras figuran en la lista de verificación del catéter central? [[K7 s. 2552]] ¿Qué dos errores ayuda a evitar al anunciar que ha iniciado la infusión de protamina? [[K7 s. 2557]] ¿Qué tipo de indicador es la temperatura del paciente en la unidad de recuperación postanestésica? [[K7 s. 2558]]</div></section>
<section class="wrap blk ders-sec" id="kl29-ozet"><h2>Resumen</h2><ul class="ozet">
<li>Para evitar que los errores se repitan, investigue en qué fases del proceso se permite la variabilidad. [[K7 s. 2549–2552]]</li>
<li>Realice la pausa previa al procedimiento con el equipo y asegúrese de que todo miembro con una preocupación por la seguridad pueda detener el procedimiento. [[K7 s. 2552–2557]]</li>
<li>Defina desde el principio el objetivo de mejora y el criterio de éxito, y lleve después los resultados de la aplicación al siguiente ciclo PDSA. [[K7 s. 2559]]</li></ul>
<div data-viz="tamam" data-modul="klinik" data-bolum="29"></div>
<nav class="ders-gec" aria-label="Entre lecciones"><a href="#/dersler/klinik/28c">← Complicaciones respiratorias y circulatorias en la URPA y diagnóstico diferencial</a><a href="#/dersler/klinik">Índice →</a></nav></section>`,
};
