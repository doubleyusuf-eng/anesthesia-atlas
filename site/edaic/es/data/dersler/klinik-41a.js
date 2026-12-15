VERI.sorular = VERI.sorular || {};
(function () {
  'use strict';

  const K8 = (s) => `[[K8 C1 s. ${s}]]`;
  const sekil = (id, baslik, alt = '') =>
    `<div class="viz"><div class="viz-head"><h3>${baslik}</h3></div><div data-viz="kl41a_${id}"></div><p class="viz-cap" aria-live="polite"></p>${alt ? `<p class="viz-foot">${alt}</p>` : ''}</div>`;

  const NAV = [
    ['ilkeler', 'Principios éticos'],
    ['kapasite', 'Capacidad y consentimiento'],
    ['ozel', 'Grupos especiales y pruebas'],
    ['gebe', 'Embarazo y contención'],
    ['hata', 'Revelación de errores y disculpa'],
    ['p1', 'Part I'],
    ['p2', 'Part II'],
    ['ozet', 'Resumen']
  ];

  SAYFALAR['dersler/klinik/41a'] = {
    grup: 'dersler',
    eyebrow: 'Clínica · Capítulo 41 · Lección 41a · suplemento de Miller',
    baslik: 'Principios éticos en la atención anestésica, capacidad de decisión, consentimiento o rechazo informados y comunicación del error médico',
    lede: `La ética anestésica moderna sustituye el paternalismo médico clásico por los principios de respeto a la autonomía del paciente, beneficencia, no maleficencia y justicia; la capacidad de decisión se valora según la tarea concreta y la revelación abierta de los errores preserva la toma de decisiones compartida. ${K8('274–275, 281')}`,
    html: `
<nav class="wrap ders-nav" aria-label="En esta lección">${NAV.map(([id, ad], i) => `<button type="button" data-scroll="kl41a-${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="kl41a-ilkeler">
<h2>¿Quién decide sobre una cama de cuidados intensivos?</h2>
<p class="intro">El médico a pie de cama piensa en lo que beneficiará a este paciente. A qué paciente se asigna esa misma cama es, en cambio, una cuestión de reparto justo de un recurso escaso. [[K8 C1 s. 274–275]]</p>
<h3>¿Qué obligación pesa más en la decisión?</h3>
<ul>
<li><strong>Respeto a la autonomía.</strong> Facilite que el paciente decida sobre su propio cuerpo tras comprender la información y sin presiones. Corregir la información errónea y tratar una situación reversible que impide participar en la decisión forman parte de esta obligación. [[K8 C1 s. 274–276]]</li>
<li><strong>Beneficencia.</strong> Determine el beneficio que la intervención propuesta puede aportar a este paciente. Preguntar para qué servirá en la atención del paciente la información que dará una prueba es un ejemplo. [[K8 C1 s. 274, 278]]</li>
<li><strong>No maleficencia.</strong> Tenga en cuenta el daño que una intervención puede causar. Este principio abarca tanto el daño intencionado como el derivado de un error, un accidente o un fallo del sistema. [[K8 C1 s. 274, 280]]</li>
<li><strong>Justicia.</strong> Pregunte a quién corresponden los beneficios y las cargas de la atención. Los recursos de cuidados intensivos, los órganos para trasplante y los recursos necesarios en una catástrofe afectan a varios pacientes. [[K8 C1 s. 274–275]]</li>
</ul>
${sekil('etik', 'Preferencia individual y reparto de recursos en cuidados intensivos', 'El paciente, el médico y la cama vacía hacen visibles tres preguntas éticas distintas. [[K8 C1 s. 274–275]]')}
<h3>Carácter, consecuencias y deber</h3>
<p>En la ética clásica de las virtudes, la confianza se apoyaba en el carácter del médico. La competencia profesional, la sinceridad, la confidencialidad y la entrega se consideraban cualidades del buen médico. La suposición de que el paciente, al carecer de formación médica, dejaría la elección correcta en manos del médico alimentó la práctica paternalista. El médico actual tiene un gran poder, una posición social destacada e interacciones económicas importantes; la ASA ha establecido principios para la gestión ética de los pacientes. [[K8 C1 s. 274]]</p>
<p>En el utilitarismo, al comparar opciones se da el mismo peso a los intereses de todos los afectados por la decisión. El criterio es el beneficio y el daño totales que produce una acción. Cuando existen obligaciones simultáneas hacia varias personas, este enfoque ayuda a asignar recursos. [[K8 C1 s. 274]]</p>
<p>Este cálculo tiene dos dificultades. El paciente y la sociedad pueden valorar de forma distinta el mismo resultado. Además, las consecuencias pueden cambiar con el tiempo: en el momento de la decisión no se puede saber cómo afectará a otros una vida salvada hoy dentro de veinte años. Otro límite es el medio empleado. Que aumente el beneficio total no hace moralmente aceptable cualquier método que dañe a una persona inocente. [[K8 C1 s. 274]]</p>
<p>En la ética basada en el deber importan la intención que guía la acción y la obligación hacia la persona. Convertir a una persona en un instrumento del fin de otra sin su consentimiento autónomo es incompatible con este planteamiento. El propósito de salvar a otro no justifica matar a una persona inocente. [[K8 C1 s. 274]]</p>
<p>Ambos enfoques pueden conducir a resultados distintos, sobre todo cuando el deseo de tratamiento individual choca con una política sanitaria. Los ejemplos del libro son los cuidados al final de la vida, el trasplante de órganos, el triaje en incidentes con múltiples víctimas y la atención de pacientes ancianos o pobres financiada con fondos públicos. Entran en la discusión tanto el deseo de un paciente concreto como los intereses de los demás pacientes que usarán el mismo recurso. [[K8 C1 s. 275]]</p>
<h3>La escala del problema ante el médico</h3>
<table class="tbl"><thead><tr><th>Dónde se toma la decisión</th><th>Pregunta que cambia la decisión</th></tr></thead><tbody>
<tr><th>A pie de cama</th><td>El médico sabe que un tratamiento puede prolongar la vida. El paciente, en cambio, valora más su independencia o su intimidad. En la entrevista se analiza en qué difiere el resultado clínico previsto por el médico del que valora el paciente. Definir el resultado «mejor» en nombre del paciente sin escuchar sus razones devuelve al paternalismo. [[K8 C1 s. 274–275]]</td></tr>
<tr><th>Atención de varios pacientes</th><td>La asignación de un órgano o de un recurso limitado de cuidados intensivos crea obligaciones hacia otras personas que esperan atención. Dar el mismo peso a los intereses de todos y que todos reciban el mismo tratamiento son pretensiones distintas. La valoración utilitarista parte de la primera y pondera las consecuencias totales de las opciones. [[K8 C1 s. 274–275]]</td></tr>
<tr><th>Política sanitaria</th><td>Reducir un gasto no demuestra por sí solo que la distribución sea justa. Al discutir qué atención se financia, se pregunta también a quién beneficiará el recurso obtenido y sobre qué grupo recae la carga. Por ello, la discrepancia entre la voluntad de un solo paciente y el objetivo de gasto poblacional no es solo un problema económico. [[K8 C1 s. 274–275]]</td></tr>
</tbody></table>
<p><strong>Pregunte según quién se define el beneficio.</strong> En el cálculo utilitarista, ponderar los intereses por igual deja abierta la pregunta de qué resultado se llama «bueno». Definir un posible bien según el promedio de la sociedad y definirlo a partir de los valores de quien vivirá el tratamiento pueden no llevar a la misma opción. En la discusión de Miller, esta incertidumbre es uno de los problemas básicos que el cálculo de consecuencias no resuelve por sí solo. [[K8 C1 s. 274]]</p>
<p><strong>Separe la justificación de la decisión de su método.</strong> La idea de que muchas personas se beneficiarán de una acción no explica si el método empleado es aceptable. La valoración basada en el deber pregunta aquí si la persona afectada es vista como un sujeto con fines propios. Esta es la razón del peso que se da al consentimiento autónomo cuando, en la medicina occidental, la autoridad del médico se enfrenta a los objetivos personales del paciente. [[K8 C1 s. 274–275]]</p>
<p><strong>¿Cómo se aplican los mismos principios en la investigación?</strong> En una investigación con personas pueden chocar el posible beneficio de los pacientes futuros, los derechos del participante actual y los intereses económicos o profesionales del investigador. El respeto a la autonomía incluye también la protección de las personas con posibilidades limitadas de decidir. La beneficencia exige reducir los riesgos y diseñar la investigación de forma científicamente sólida. La justicia plantea a la vez quiénes compartirán los beneficios de la investigación y quiénes soportarán su carga. Al valorar la participación de niños en una investigación, estas tres preguntas confluyen en una misma decisión. [[K8 C1 s. 274, 277–278]]</p>
</section>

<section class="wrap blk ders-sec" id="kl41a-kapasite">
<h2>¿Puede el paciente tomar esta decisión por sí mismo?</h2>
<p class="intro">Determine primero qué decisión se va a tomar. Alguien con dificultades para gestionar sus asuntos económicos puede comprender y elegir su propio tratamiento. De la pérdida de función en un ámbito no se puede concluir incapacidad para todas las decisiones. [[K8 C1 s. 275]]</p>
<h3>Cuatro funciones que buscar en la entrevista</h3>
<table class="tbl"><thead><tr><th>Función</th><th>¿Qué se le pregunta al paciente?</th></tr></thead><tbody>
<tr><th>Comprensión</th><td>«¿Cómo explicaría con sus propias palabras el procedimiento que se le propone?» Que la información llegue al paciente y que este la comprenda se valoran por separado. [[K8 C1 s. 276]]</td></tr>
<tr><th>Apreciación</th><td>«¿Qué significa esta situación para usted? ¿Cómo podría beneficiarle el tratamiento?» El paciente relaciona la enfermedad y las opciones con su propia situación. [[K8 C1 s. 276]]</td></tr>
<tr><th>Razonamiento</th><td>«Al comparar las opciones, ¿qué riesgos y beneficios han pesado en su decisión?» El médico escucha las razones del paciente y cómo sopesa las opciones. [[K8 C1 s. 276]]</td></tr>
<tr><th>Expresión de una elección</th><td>«¿Qué camino elige ahora?» El paciente demuestra que puede llegar a una decisión y comunicarla. [[K8 C1 s. 273, 276]]</td></tr>
</tbody></table>
${sekil('kapasite', 'Cuatro funciones transforman la información en una decisión', 'Flujo esquemático: seleccione una situación; observe qué función bloquea el obstáculo y cómo continúa la valoración cuando se elimina un obstáculo reversible. [[K8 C1 s. 275–276]]')}
<h3>Valoración clínica y competencia legal</h3>
<p>En el marco estadounidense que describe Miller, la competencia es una determinación legal. La capacidad es una valoración clínica de las habilidades necesarias para participar en una decisión médica. Usar los términos como sinónimos puede difuminar esta distinción. Mostrar un déficit en una habilidad no basta por sí solo para demostrar que el paciente no puede tomar la decisión en cuestión. [[K8 C1 s. 275]]</p>
<p>Para una elección autónoma hay que valorar tanto la presión externa como las limitaciones personales que impiden una elección significativa. Informar al paciente que carece de información, corregir un malentendido y eliminar una barrera de comunicación sirven para que pueda decidir. La pérdida de audición, la afasia o la falta de un idioma común pueden dificultar la entrevista. En estos casos es erróneo interpretar la ausencia de respuesta como incapacidad cognitiva. [[K8 C1 s. 275]]</p>
<p>Algunas enfermedades mentales, la demencia, la inmadurez del desarrollo, el dolor y la ansiedad afectan a la capacidad en distinto grado. El efecto puede ser transitorio o permanente. La comisión que cita Miller adopta un enfoque de escala variable que tiene en cuenta la naturaleza de la decisión, en lugar de declarar a una persona competente o incompetente para todas las decisiones. El libro no da una puntuación ni un umbral numérico para este enfoque. [[K8 C1 s. 275]]</p>
<p>El desacuerdo con el médico es una de las situaciones en las que la valoración de la capacidad se equivoca con más facilidad. La prioridad del paciente puede ser conservar su dignidad, su intimidad o su independencia en lugar de prolongar la vida. A veces influye en la decisión una emoción, como el miedo, que puede abordarse. La entrevista sirve para distinguir estas posibilidades a partir de la propia explicación del paciente. [[K8 C1 s. 275]]</p>
<p>En las solicitudes que examinaron Katz y colaboradores, el equipo que solicitaba un tratamiento de gran envergadura o urgente podía esperar del consultor de psiquiatría una declaración de incapacidad que permitiera intervenir. Sin embargo, la mayoría de los pacientes cuya competencia se cuestiona son considerados competentes. Trasladar al consultor un desacuerdo clínico no sustituye al examen de la capacidad de decisión del paciente. [[K8 C1 s. 275]]</p>
<p>Las personas ancianas, las personas con discapacidad y los niños son grupos cuyas preferencias otros pueden pasar por alto con facilidad. En los estudios citados, los médicos subestimaron el deseo de los pacientes mayores de recibir tratamientos que prolonguen la vida en el 30–40% de los casos. Los juicios personales sobre la discapacidad también pueden influir en la valoración que el profesional sanitario hace en nombre del paciente. [[K8 C1 s. 275]]</p>
<h3>Consentimiento tras la premedicación</h3>
<p>El efecto de un fármaco se valora a través de la atención y el razonamiento del paciente. Si el mero uso de una benzodiacepina o un opioide fuera un criterio suficiente, muchos pacientes que toman medicación habitual por dolor crónico quedarían excluidos del proceso de decisión. En un estudio de pacientes de cirugía geriátrica, el 37,5% de los pacientes tomaban medicamentos que ellos mismos habían elegido. Más de una cuarta parte de esos fármacos eran analgésicos o benzodiacepinas. [[K8 C1 s. 276]]</p>
<p>Mientras que en algunos pacientes la premedicación dificulta el habla, el tratamiento del dolor intenso permite que otro paciente escuche con atención los riesgos y las opciones. Tras aliviar el dolor se vuelve a valorar al paciente. Si es necesario, se aplaza el procedimiento electivo para pedir una opinión especializada o tratar un obstáculo reversible. No se espera hasta el punto en que la demora haría ineficaz el tratamiento necesario. [[K8 C1 s. 276]]</p>
<p>En una urgencia, quién decide sigue dependiendo de la capacidad. Si el paciente puede decidir, puede aceptar o rechazar el tratamiento. Si no puede y el procedimiento no admite demora, puede ser necesario acudir al representante o, cuando esto no sea posible, actuar en beneficio del paciente. Quién será el representante y cómo se valoran las instrucciones previas se tratan en la <a href="#/dersler/klinik/41b">lección siguiente</a>. [[K8 C1 s. 276, 282]]</p>
<h3>¿Qué debe saber el paciente para poder decidir?</h3>
<p>En Estados Unidos, la sentencia Schloendorff de 1914 subrayó el derecho del adulto capaz a decidir sobre lo que se hace en su cuerpo. El concepto de consentimiento informado, utilizado en 1957 en el caso Salgo, hizo más visible la obligación del médico de explicar el procedimiento, sus consecuencias, sus riesgos y las alternativas. Para el fundamento legal de la mala praxis, consulte la lección <a href="#/dersler/klinik/27a">Clínica 27a</a>. [[K8 C1 s. 275]]</p>
<ul>
<li><strong>Estándar de la persona razonable.</strong> Explique la información que podría influir en que una persona en la misma situación acepte o no la propuesta. Incluya en la entrevista los riesgos frecuentes por su probabilidad de aparición y los graves por la seriedad de sus consecuencias. No se espera que se enumere cada detalle técnico. [[K8 C1 s. 276]]</li>
<li><strong>Estándar específico del paciente.</strong> Pregunte por las preocupaciones particulares relacionadas con la anestesia y si hay algo que el paciente quiera que el médico sepa. Para un violinista de conciertos puede ser determinante la lesión nerviosa tras un bloqueo axilar; para un cantante de ópera, el efecto de la intubación sobre la voz. [[K8 C1 s. 276]]</li>
<li><strong>Opciones.</strong> Además del tratamiento propuesto y sus alternativas, hable de lo que ocurrirá si no se aplica el tratamiento. Esta comparación es especialmente importante cuando el paciente rechaza el enfoque habitual o elige una vía más arriesgada. [[K8 C1 s. 276–277]]</li>
</ul>
<p>Que el paciente indique que no desea escuchar los riesgos es distinto de que el médico oculte información para que «no se preocupe». En el primer caso, el paciente puede limitar el alcance de la entrevista. En el segundo, el médico decide en lugar del paciente alegando privilegio terapéutico. Los estudios citados en el libro indican que hablar de los riesgos reduce el estrés en la mayoría de los pacientes. [[K8 C1 s. 276]]</p>
<p>Los conocimientos y la autoridad del médico y la dependencia del paciente respecto a la atención crean una diferencia de poder en la entrevista. Justificar la propuesta es adecuado. Ocultar información importante, transmitirla erróneamente o dirigir al paciente con amenazas reales o inventadas anula la elección voluntaria. Una firma obtenida así no acredita que se haya informado debidamente al paciente. [[K8 C1 s. 276]]</p>
<p>El consentimiento no exime por sí mismo de responsabilidad al médico cuando se produce un resultado adverso. En aproximadamente el 1% de los expedientes cerrados de la ASA se hacía referencia al consentimiento. Los documentos de consentimiento insuficientes se asocian a indemnizaciones más altas. Incluso una breve entrevista preoperatoria es una oportunidad para generar confianza entre el anestesista y el paciente. [[K8 C1 s. 276]]</p>
<p>El rechazo informado puede abarcar no iniciar o retirar el soporte vital en cuidados intensivos, no querer reanimación en el quirófano, rechazar una transfusión de sangre o una prueba. Tras recibir buena información, el paciente puede elegir una vía que el médico no preferiría. En cambio, si una técnica pone en peligro la cirugía o entraña un riesgo no razonable, el anestesista no está obligado a aplicarla. [[K8 C1 s. 276–277]]</p>
<h3>Localizar el problema cuando la entrevista se atasca</h3>
<table class="tbl"><thead><tr><th>Dificultad en la entrevista</th><th>Conversación posterior</th></tr></thead><tbody>
<tr><th>El paciente repite la propuesta, pero no logra relacionarla consigo mismo.</th><td>Que pueda decir el nombre del procedimiento y sus riesgos demuestra que ha recibido la información. Pregunte además qué significan para él su enfermedad, la posible ganancia del tratamiento y las consecuencias que podrían surgir sin tratamiento. Esta distinción evita confundir la repetición de lo oído con la conciencia de la propia enfermedad. [[K8 C1 s. 276]]</td></tr>
<tr><th>El paciente explica sus razones, pero elige una opción distinta de la que el clínico esperaba.</th><td>Escuche qué prioriza al comparar las posibles consecuencias. Su motivo puede ser proteger su libertad o su dignidad humana. Si el único criterio es la decisión tomada, todo el que coincide con el médico sería considerado capaz y todo el que discrepa, incapaz. Una valoración así anula en la práctica la autonomía del paciente. [[K8 C1 s. 275–276]]</td></tr>
<tr><th>El paciente se centra en su dolor durante la explicación.</th><td>Aquí hay dos preguntas distintas. ¿Puede el propio tratamiento del dolor alterar la atención? ¿Es posible centrarse en las opciones sin haber aliviado el dolor? Valore ambas posibilidades observando cómo se desenvuelve el paciente durante la entrevista. Detectar un fármaco tomado previamente no indica cuál de ellas es la válida. [[K8 C1 s. 276]]</td></tr>
<tr><th>El médico no está seguro de si debe hablar de un riesgo concreto.</th><td>Preguntar por la profesión del paciente y las funciones que valora personaliza la explicación general de los riesgos. Por ejemplo, para un cantante de ópera, un cambio de voz puede suponer mucho más que una molestia pasajera. El peso que el paciente da a ese resultado modifica la cantidad de información que necesita sobre un riesgo poco frecuente. [[K8 C1 s. 276]]</td></tr>
</tbody></table>
<p><strong>Aclare la decisión de rechazo.</strong> Rechazar un tratamiento que el médico considera beneficioso y exigir una intervención que médicamente no puede aplicarse son situaciones distintas. En la primera, la cuestión central es si el paciente comprende las consecuencias de las opciones y si rechaza la intervención que no desea. En la segunda, el médico valora si la técnica solicitada puede ofrecerse con seguridad. La elección informada del paciente no elimina la responsabilidad profesional ante un riesgo inaceptable. [[K8 C1 s. 276–277]]</p>
</section>

<section class="wrap blk ders-sec" id="kl41a-ozel">
<h2>Rechazo de sangre, participación de los niños y pruebas preoperatorias</h2>
<p class="intro">La pertenencia religiosa de un paciente no indica por sí sola qué hemoderivados aceptará, ni la edad hasta qué punto puede participar en la entrevista. Obtenga directamente del paciente la información que influye en la decisión y su propia preferencia. [[K8 C1 s. 277–278]]</p>
<h3>Cuando se rechaza la transfusión de sangre</h3>
<ul>
<li><strong>Conozca el motivo.</strong> Entre los testigos de Jehová, la interpretación de la doctrina religiosa varía de una persona a otra. Que la doctrina cambie con el tiempo o que otro paciente haya decidido de otro modo no justifica ignorar la preferencia expresa de este paciente. [[K8 C1 s. 277]]</li>
<li><strong>Concrete la decisión.</strong> Hable con el paciente en detalle, antes de la intervención, sobre qué tratamientos podría aceptar. Deje constancia en la historia de los límites de aceptación y de rechazo. El derecho a rechazar la sangre no depende de la creencia religiosa. Algunos pacientes no quieren la transfusión por temor a infecciones u otras complicaciones. [[K8 C1 s. 277]]</li>
<li><strong>Vele por la continuidad de la atención.</strong> El médico que no pueda respetar la preferencia de un adulto capaz busca, siempre que sea posible, a otro médico que pueda hacerse cargo de la atención. Las técnicas de ahorro de sangre se tratan en la lección <a href="#/dersler/klinik/17b">Clínica 17b</a>. [[K8 C1 s. 277]]</li>
<li><strong>Distinga en nombre de quién se decide.</strong> Los tribunales que cita Miller han protegido en general el rechazo de sangre por parte de un adulto para sí mismo. Las decisiones sobre pacientes embarazadas son incoherentes. En los niños, aunque la transfusión por orden judicial es frecuente, el desarrollo de alternativas sin sangre y la mejor comprensión de la capacidad del niño pueden cambiar la valoración ética de esta práctica. [[K8 C1 s. 277]]</li>
</ul>
<h3>¿Cómo influye la edad del niño en la entrevista?</h3>
<p>En un paciente que antes pudo decidir por sí mismo, sus preferencias o instrucciones previas pueden servir de guía. En la atención de una persona que nunca ha alcanzado la capacidad de decidir de forma autónoma, priman el respeto a su dignidad, la beneficencia, la prevención del daño y la justicia. En este proceso se preserva el espacio en el que el niño puede expresar su propia opinión. [[K8 C1 s. 277–278]]</p>
<table class="tbl"><thead><tr><th>Observación del libro</th><th>Efecto en la entrevista</th></tr></thead><tbody>
<tr><th>2 años y edad escolar temprana</th><td>La mayoría de los niños de dos años no pueden tomar decisiones médicas. A los siete u ocho años hay diferencias marcadas entre unos niños y otros. Cada niño participa en la decisión en la medida en que su capacidad lo permite. [[K8 C1 s. 277–278]]</td></tr>
<tr><th>6–9 años</th><td>Los niños invitados a un estudio de vacuna antigripal se preguntaron no solo por el riesgo y el beneficio para ellos mismos, sino también si la investigación beneficiaría a otros niños o a sus comunidades. [[K8 C1 s. 277]]</td></tr>
<tr><th>Alrededor de 12 años</th><td>De media, pueden observarse las habilidades necesarias para una decisión médica. La maduración a distinto ritmo del sistema de recompensa y del sistema responsable del control de la conducta hace que la decisión de un mismo adolescente sea sensible a las circunstancias. Esta edad por sí sola no confiere autoridad legal. [[K8 C1 s. 277]]</td></tr>
<tr><th>7–17 años</th><td>Los niños de este intervalo de edad han manifestado que desean detalles sobre cómo se administrará la anestesia y se realizará la intervención, sus riesgos y complicaciones. Informar solo a los padres no satisface esta necesidad del niño. [[K8 C1 s. 278]]</td></tr>
</tbody></table>
<p>En los ejemplos estadounidenses de Miller, la edad legal para una decisión médica independiente es 18 años en la mayoría de los estados. Un tribunal puede reconocer a un menor la facultad de tomar sus propias decisiones como menor emancipado. Para un menor sin ese estatus pero con capacidad de decisión, un juez puede reconocer la condición de «menor maduro» para una decisión concreta. Si hay dudas sobre la capacidad, pueden ser necesarias una consulta y una evaluación formales. [[K8 C1 s. 277–278]]</p>
<p>Buscar el permiso de los padres a veces impide que el niño acceda a la ayuda e incluso puede ponerlo en peligro. El libro señala que una cuarta parte de las adolescentes embarazadas están en riesgo de agresión física o sexual, y que con frecuencia el agresor es de la familia. En este contexto se discuten, en algunos estados, las excepciones a la autorización de los padres en casos de dependencia de sustancias, las enfermedades de transmisión sexual, las enfermedades mentales, la atención del embarazo y el aborto. [[K8 C1 s. 277]]</p>
<p>El <em>asentimiento</em> implica que el niño comprende y acepta el tratamiento propuesto, aunque carezca de facultad legal para dar su propio consentimiento. La Academia Americana de Pediatría (AAP) pide que se tenga en cuenta la capacidad de cada niño para participar en la decisión. Quienes proponen obtener consentimiento informado en lugar de asentimiento a partir de los 12 años en la investigación son autores citados en el libro. Esta propuesta no es un límite de edad legal general. [[K8 C1 s. 278]]</p>
<p>Si el niño se opone, hay que averiguar qué teme y preguntarle qué ha comprendido. Su negativa persistente a participar en una investigación puede tener un peso ético vinculante. Si la intervención no es imprescindible para su bien o puede aplazarse sin riesgo importante, también en la atención clínica se toma en serio la resistencia. [[K8 C1 s. 278]]</p>
<h3>El coste de conocer el resultado de una prueba</h3>
<p>Una prueba preoperatoria puede revelar una enfermedad pasada por alto que aumente el riesgo anestésico. Al discutir la indicación, no basta considerar solo el riesgo directo de la extracción de sangre o de la prueba de imagen. La cuestión de fondo es qué decisión cambiará el resultado y con qué evidencia se respalda que ese cambio beneficiará al paciente. [[K8 C1 s. 278–279]]</p>
<ul>
<li><strong>Un resultado falso positivo</strong> puede llevar a diagnosticar una enfermedad en una persona sana, a nuevas pruebas, a tratamientos innecesarios y a sus complicaciones. <strong>Un resultado falso negativo</strong> puede dar una confianza injustificada y privar al paciente de un tratamiento del que se habría beneficiado. [[K8 C1 s. 278]]</li>
<li><strong>El uso de recursos</strong> afecta tanto al paciente como a otros pacientes. El dinero destinado a pruebas de bajo rendimiento se retira de otras necesidades. Si el médico que solicita la prueba tiene una relación económica con la entidad que la realiza, surge además un conflicto de intereses. [[K8 C1 s. 278]]</li>
<li><strong>La validez</strong> no se mide por la frecuencia tradicional de uso. En estudios amplios, las pruebas sistemáticas de coagulación, la radiografía de tórax y el ECG aumentaron el coste sin demostrar beneficio en los resultados perioperatorios. El grupo de trabajo de la ASA reconoce que la mayoría de las pruebas sistemáticas son innecesarias. Si existe un algoritmo de pruebas selectivas validado clínicamente, este orienta la decisión. [[K8 C1 s. 279]]</li>
</ul>
<p>La medicina basada en la evidencia combina la mejor evidencia de la investigación sistemática con la experiencia clínica y la decisión del individuo. Una anécdota o una teoría no comprobada no bastan para demostrar que una práctica extendida beneficia al paciente. En una revisión que el libro da como ejemplo histórico, la administración de albúmina humana en el shock se discutió como una práctica que podría asociarse con una mayor mortalidad. [[K8 C1 s. 278]]</p>
<p>Otro ejemplo es el beneficio y el daño que recaen en las mismas personas en un programa de cribado. En la revisión de mamografía citada, de cada 2000 mujeres cribadas durante diez años, la vida de una se prolongó, mientras que diez mujeres recibieron un diagnóstico erróneo de cáncer y fueron tratadas. Estas cifras no pertenecen a las pruebas preoperatorias. Explican por qué, antes de recomendar una prueba, se habla tanto del beneficio esperado como del tratamiento innecesario. [[K8 C1 s. 278]]</p>
<p>También importa de quiénes procede la evidencia. El efecto de la pobreza, el origen étnico, la espiritualidad y el sexo en la vivencia de la enfermedad puede no estar suficientemente representado en el diseño de la investigación. Rogers señala que los grupos con mayor carga de enfermedad pueden estar infrarrepresentados en la investigación y tener dificultades para acceder a un tratamiento eficaz. Un resultado técnicamente correcto no describe por sí solo estas condiciones. [[K8 C1 s. 278]]</p>
${sekil('ozel', 'Qué aporta una prueba y de quién es el resultado', 'La serie de puntos se dibujó con las cifras de cribado que cita el libro; el panel de la prueba de embarazo es esquemático. El anillo discontinuo muestra la situación en la que, en muchos estados de EE. UU., revelar el embarazo a los padres es ilegal. [[K8 C1 s. 278–279]]')}
<h3>Intimidad en las pruebas de VIH y de embarazo</h3>
<p>Solicitar una prueba obligatoria de VIH con el argumento de proteger al equipo de quirófano no sustituye a las precauciones universales y es más costoso. Relajar las medidas confiando en un resultado negativo puede aumentar el riesgo de transmisión. Que el personal pida la prueba no significa que el paciente haya dado su consentimiento. [[K8 C1 s. 279]]</p>
<p>La divulgación del estado serológico respecto al VIH puede causar la pérdida del empleo o del seguro. En mujeres seropositivas se han descrito abandono, ruptura matrimonial y violencia verbal o física. Incluso la posibilidad de una prueba obligatoria puede disuadir a algunos pacientes de acudir a una intervención que necesitan. [[K8 C1 s. 279]]</p>
<p>En los estudios que resume Miller no se ha demostrado una relación causal definitiva entre la pérdida gestacional temprana y los anestésicos, y ningún anestésico concreto se ha asociado claramente con un efecto teratógeno en humanos. Aun así, una paciente que descubre que está embarazada puede elegir aplazar la cirugía electiva. Quien decide si quiere acceder a esta información es la paciente. [[K8 C1 s. 279]]</p>
<p>Cuando se entrevista a solas a las adolescentes, a menudo pueden informar con precisión de la posibilidad de embarazo. En menos de un tercio de los centros estadounidenses citados en el libro era obligatoria la prueba de embarazo preoperatoria sistemática, y no realizarla muy rara vez tenía consecuencias legales. El deseo de autoprotección del médico no es motivo suficiente para vulnerar la intimidad de la paciente. [[K8 C1 s. 279]]</p>
<p>Según el libro, dos tercios de las víctimas de agresión sexual son menores de edad. Revelar un resultado positivo a la familia puede exponer a algunas adolescentes al riesgo de abandono o violencia. Miller recuerda que conviene valorar la derivación a los servicios de protección de menores y que en muchos estados existen limitaciones legales para informar a los padres, incluso para insinuarlo. Estos ejemplos pertenecen al contexto estadounidense que aborda el libro. [[K8 C1 s. 279]]</p>
<p>El enfoque recogido del grupo de trabajo y del Comité de Ética de la ASA consiste en ofrecer la opción a la paciente que podría solicitar la prueba, hablar de los posibles beneficios y daños, y obtener el consentimiento o el rechazo informados. Las consecuencias sociales fuera del quirófano también forman parte de esta conversación. [[K8 C1 s. 279]]</p>
<h3>Valorar la solicitud de una prueba junto con el paciente</h3>
<p><strong>¿Cambia el resultado la atención?</strong> Que exista una lista estándar de pruebas no responde a esta pregunta. Por ejemplo, conocer el estado de embarazo antes de una cirugía electiva ofrece una opción significativa a la paciente que quiere aplazarla. Hacer la misma solicitud solo para reducir el riesgo legal de la institución no se basa en un beneficio demostrado para la paciente. Una misma prueba tiene así justificaciones éticas distintas. [[K8 C1 s. 278–279]]</p>
<p><strong>¿Quién puede conocer el resultado?</strong> Preguntar por la posibilidad de embarazo con familiares presentes y ofrecer a la adolescente una entrevista privada en la que pueda expresarse con seguridad pueden no dar la misma información. Que quien desea conocer el resultado sea uno de los padres o el médico no demuestra que esté autorizado a revelarlo. Obtener el consentimiento para la prueba y comunicar el resultado a otros son decisiones distintas. [[K8 C1 s. 279]]</p>
<p><strong>¿La experiencia de quién reflejan los hallazgos?</strong> El rendimiento poblacional de una prueba no significa que todos los pacientes se beneficien de ella por igual. Por ejemplo, para una persona con acceso limitado al seguimiento o al tratamiento, haber investigado la enfermedad no aporta por sí solo una solución. En la entrevista individual se consideran conjuntamente el rendimiento de la prueba, las opciones del paciente y la carga social que soportará. [[K8 C1 s. 278–279]]</p>
<p><strong>¿Qué hará el equipo con un resultado negativo?</strong> Si el motivo de solicitar la prueba de VIH es decidir en qué pacientes se aplicarán las medidas de protección, la solicitud se basa en una suposición errónea. Las precauciones universales valen para todos los pacientes. Aquí pueden separarse la conducta que garantiza la seguridad del equipo y la decisión del paciente de conocer su propio estado serológico respecto al VIH. [[K8 C1 s. 279]]</p>
<p><strong>Distinga la justificación de la investigación y la del tratamiento obligatorio.</strong> En el ejemplo de la investigación sobre vacunas, el niño puede valorar también un beneficio social al preguntarse si otros niños se beneficiarán. Expresar tal idea no significa que haya aceptado participar en la investigación. Ante una objeción insistente, cuánto entiende el niño de su situación, qué le asusta y si la intervención puede aplazarse se abordan como preguntas separadas. [[K8 C1 s. 277–278]]</p>
</section>

<section class="wrap blk ders-sec" id="kl41a-gebe">
<h2>Integridad corporal en el embarazo, preferencia en el parto y límite de la coacción</h2>
<p class="intro">Pregunte directamente a la paciente en trabajo de parto qué desea. El dolor, la presión de tiempo propia de la situación y una preferencia expresada con anterioridad pueden influir en la entrevista. Ninguno de ellos demuestra por sí solo que la paciente no pueda decidir en ese momento. [[K8 C1 s. 279–280]]</p>
<ul>
<li><strong>Rechazo durante el embarazo.</strong> Antes de la viabilidad del feto prevalecen los derechos de la madre. A medida que se acerca y se supera la viabilidad, el posible daño irreversible al feto cobra más peso. El embarazo no elimina la posición de la mujer como responsable de las decisiones médicas ni su integridad corporal. [[K8 C1 s. 279]]</li>
<li><strong>Opinión del Comité de Ética de la AAP.</strong> Las condiciones que el comité exige conjuntamente para discutir la anulación de un rechazo son que el feto sufriría un daño irreversible sin tratamiento, que exista un tratamiento claramente indicado y con alta probabilidad de ser eficaz, y que el riesgo para la mujer sea bajo. [[K8 C1 s. 279]]</li>
<li><strong>Opinión del ACOG.</strong> La organización profesional de los especialistas en obstetricia y ginecología condena la coacción en la elección del tratamiento. Defiende un asesoramiento cuidadoso sobre los riesgos y la consulta al comité de ética. Las posturas de los dos comités no constituyen un único algoritmo de intervención obligatoria. [[K8 C1 s. 279]]</li>
</ul>
${sekil('gebe', 'Cuando cambia la petición de epidural en el parto', 'Seleccionando a las partes de la entrevista, examine la preferencia previa de la paciente, su experiencia actual y el papel del médico. [[K8 C1 s. 279–280]]')}
<p>En los ejemplos históricos de tribunales estadounidenses que recoge el libro se protegieron el rechazo de sangre en el embarazo temprano, la negativa a una prueba de drogas y las decisiones de interrumpir el embarazo. La mayoría de los intentos de hacer penalmente responsables a las mujeres por conductas que se pensaba que podían dañar al feto no prosperaron. La pregunta ética común de estos ejemplos es a quién corresponde la autoridad de decisión sobre el cuerpo de la mujer. [[K8 C1 s. 279]]</p>
<h3>¿Cuándo hablar de la analgesia epidural?</h3>
<p>No siempre se pueden lograr las condiciones ideales. Esto también ocurre en las entrevistas previas a la cirugía electiva. Por tanto, que la entrevista en el parto esté lejos de lo ideal no la invalida por sí misma. En la mayoría de los estudios examinados en el libro, la capacidad para consentir de las pacientes en trabajo de parto resultó similar a la de los pacientes de cirugía general. [[K8 C1 s. 280]]</p>
<p>Las mujeres recordaron los detalles de la entrevista de consentimiento incluso mucho tiempo después del parto. La presencia de dolor influyó muy poco en que recordaran más tarde los riesgos de la analgesia y los demás elementos de la entrevista. Algunos autores, en cambio, señalan que la paciente solo puede obtener la información más directa sobre la intensidad del dolor y lo que supone para ella continuar sin analgesia durante el trabajo de parto activo. [[K8 C1 s. 280]]</p>
<p>La <strong>directiva de Ulises</strong> va más allá de una preferencia ordinaria sobre el parto. La mujer indica antes del parto que no quiere epidural y pide que no se tenga en cuenta su nueva solicitud aunque más tarde cambie de opinión. El conflicto se da entre dos preferencias expresadas en momentos distintos por una persona con capacidad. [[K8 C1 s. 280]]</p>
<p>Quienes dan peso a la instrucción previa subrayan el respeto a la preferencia a largo plazo. Quienes priorizan la petición actual señalan que la mujer ahora tiene una experiencia de la que carecía al tomar la primera decisión. Miller no da una solución universal. Si la institución no va a tener en cuenta estas directivas como norma, debería explicar su enfoque a la paciente, siempre que sea posible, antes del parto. [[K8 C1 s. 280]]</p>
<h3>Cuando el equipo solicita una medida de contención</h3>
<p>El uso de la contención física en la investigación se ha abordado en el contexto del Código de Núremberg, tras el Juicio de los Médicos de 1947–1949. Al equipo de anestesia se le suele pedir que controle la conducta con fármacos. Que la contención sea farmacológica no cambia la obligación de valorar su necesidad de forma independiente. Administrar por la fuerza un tratamiento rechazado a un adulto capaz de decidir es inaceptable ética y legalmente. [[K8 C1 s. 280]]</p>
<ol><li>¿Presenta el paciente una alteración neurológica, una intoxicación aguda o un deterioro mental grave que indiquen realmente incapacidad de decisión? La ira, el miedo y la falta de cooperación no son por sí solos una prueba suficiente. [[K8 C1 s. 280]]</li>
<li>¿Corre el paciente un peligro inminente? ¿Cuán cercano es el daño que se producirá si la intervención se retrasa? [[K8 C1 s. 280]]</li>
<li>¿Existe una amenaza directa para el personal u otros pacientes? [[K8 C1 s. 280]]</li>
<li>¿Hay que tratar de inmediato una lesión que amenaza la vida? Si no hay tiempo para valorar la capacidad o buscar al representante, guía la atención que una persona razonable querría en esas circunstancias. [[K8 C1 s. 280]]</li></ol>
<p>Si no se da ninguna de estas cuatro situaciones, ni la coacción ni la contención física o farmacológica son éticas ni legales. Estas preguntas evitan que se recurra a la fuerza solo para facilitar la prestación de cuidados. Frente a un paciente sin capacidad siguen vigentes las obligaciones de hacer el bien, prevenir el daño y proteger la dignidad humana. [[K8 C1 s. 280]]</p>
<p>En un niño, la contención puede causar daño físico. El miedo y la ira vividos pueden llevar más adelante a la desconfianza hacia el personal sanitario y a evitar la atención necesaria. El comité de la AAP recomienda no usar la contención en el niño enfermo salvo que sea necesaria para un diagnóstico o tratamiento correctos. La exploración necesaria de un niño con fiebre alta y posible infección de oído es el ejemplo que da la fuente. [[K8 C1 s. 280]]</p>
<p>Puede intentarse ofrecer al niño opciones sobre la forma de inducir la anestesia, o recurrir a la imaginación o a la sugestión hipnótica. Reprogramar el procedimiento electivo puede reducir el estrés, dar tiempo a una premedicación adecuada y hacer la inducción más segura. La presión del calendario y de los costes no justifica la coacción. Si el tratamiento es urgente o esperar no aportará beneficio, se procede protegiendo la seguridad y la dignidad del paciente. [[K8 C1 s. 280]]</p>
<h3>Dos conversaciones: antes y durante el parto</h3>
<p>En la conversación previa al parto es importante aclarar qué significa «no quiero epidural». ¿Expresa la paciente su preferencia actual o pide que no se le ponga epidural en el parto aunque ella misma la solicite? Solo la segunda afirmación plantea el problema específico de la directiva de Ulises. Explicar en esa fase cómo actuará la unidad ante una instrucción así permite a la paciente saber en qué puede confiar al planificar. [[K8 C1 s. 280]]</p>
<p>En la conversación durante el parto, a la información dada antes se suma la experiencia de primera mano. El anestesista escucha tanto la petición actual como el significado que la paciente dio a su petición previa. Rechazar la nueva petición solo porque se formula con dolor no está respaldado por los estudios sobre el efecto del dolor en la capacidad para consentir. Sobre seguir o anular la instrucción previa, el libro admite una valoración que depende de las circunstancias. [[K8 C1 s. 280]]</p>
<p>Este conflicto de preferencias en el parto no debe confundirse con el conflicto madre–feto, que es una cuestión distinta. En uno se comparan los valores que la misma mujer expresa en dos momentos diferentes. En el otro hay una tensión entre el rechazo del tratamiento por la mujer y el beneficio que se espera para el feto. Los criterios de daño fetal y riesgo materno de la segunda discusión no constituyen una prueba de la validez de la petición de epidural. [[K8 C1 s. 279–280]]</p>
<p><strong>Pondere el beneficio de esperar.</strong> El motivo para aplazar una intervención electiva no es solo encontrar otro hueco en el calendario. Si el tiempo de espera permite al niño afrontar su miedo y una inducción más segura con una premedicación adecuada, cambia la calidad de la atención. Por el contrario, si esperar no mejorará el resultado o la enfermedad requiere tratamiento inmediato, no cabe esperar la misma ganancia de tiempo. Esta distinción determina la respuesta a la petición de control de la conducta. [[K8 C1 s. 280]]</p>
</section>

<section class="wrap blk ders-sec" id="kl41a-hata">
<h2>Cuando ocurre un error, ¿qué debe saber el paciente?</h2>
<p class="intro">Valore por separado la definición del error y la obligación de revelarlo. Un error puede producirse sin causar daño. Si se ha producido daño, el paciente necesita información suficiente para entender qué le ha ocurrido y por qué se le propone un nuevo tratamiento. [[K8 C1 s. 280–281]]</p>
<ul>
<li><strong>Error.</strong> En la definición de Wu y colaboradores, el criterio es que colegas competentes consideren errónea la conducta con la información disponible en el momento del suceso y que conlleve potencial de daño para el paciente. Tanto una acción equivocada como la omisión de lo que debía hacerse entran en esta definición. [[K8 C1 s. 280]]</li>
<li><strong>Daño.</strong> Las complicaciones inesperadas, los accidentes, los problemas del sistema y los errores pueden causar daño. La aparición de una complicación no demuestra por sí sola que haya habido un error. Que el daño no sea intencionado tampoco elimina la responsabilidad de prevenirlo. [[K8 C1 s. 280]]</li>
<li><strong>Frecuencia.</strong> En los estudios citados se observaron errores en el 3–5% de los ingresos hospitalarios. Más del 40% de los errores parecían evitables y más del 15% causaron la muerte. El primer porcentaje corresponde a los ingresos, los otros dos a los errores. El informe de 1999 del Instituto de Medicina de Estados Unidos llamó la atención pública sobre el problema. [[K8 C1 s. 280–281]]</li>
</ul>
${sekil('hata', '¿Con qué frecuencia ocurren los errores y a quién afectan?', 'Los puntos y las barras se dibujaron con las proporciones que cita el libro. Los porcentajes proceden de estudios distintos; sus denominadores no son los mismos. [[K8 C1 s. 280–281]]')}
<h3>Proteger la decisión posterior del paciente</h3>
<p>El médico posee tanto el conocimiento experto del suceso como la confianza del paciente. Esto facilita ocultar la verdadera causa de una complicación. El paciente puede atribuir el resultado a su propia conducta o a una causa ajena. Por ejemplo, si se propone un nuevo tratamiento para una complicación, que conozca por qué se necesita es importante para el consentimiento informado. [[K8 C1 s. 281]]</p>
<p>Las normas éticas de la Asociación Médica Estadounidense (AMA) que cita el libro piden compartir los hechos necesarios para comprender el daño. Según el libro, tampoco existe un estándar mínimo de revelación. Como las normas se centran en el daño, de este texto no puede deducirse la misma obligación para todo error que no haya causado daño. Aun así, comunicar un cuasiincidente puede servir para hablar de la atención y reforzar la confianza. [[K8 C1 s. 281]]</p>
<p>Algunos juristas lo ven como una continuación del principio del consentimiento. Quien tiene derecho a saber antes de una intervención qué puede salir mal debe poder saber también lo que realmente ha ocurrido. Una revelación correcta puede ayudar al paciente a participar en la atención posterior y a obtener una indemnización justa por daños económicos, como la pérdida de trabajo o de salario. [[K8 C1 s. 281]]</p>
<h3>¿Por qué vacila el médico a la hora de comunicar un error?</h3>
<p>En una investigación, el 76% de los médicos declaró haber cometido un error grave que no había revelado al paciente. En otro estudio, el 22% dijo que no revelaría un error con resultado de muerte. El primer porcentaje refleja una conducta pasada y el segundo, una actitud declarada. Los porcentajes no deben leerse como dos respuestas a la misma pregunta. [[K8 C1 s. 281]]</p>
<p>La vergüenza, la pérdida de prestigio o el miedo a represalias, la poca experiencia en dar malas noticias y el temor a causar más sufrimiento a la familia dificultan la revelación. El miedo a una demanda y, a veces, los consejos legales dados a los médicos han fomentado el silencio. La revelación puede generar estrés y afectar al seguro de responsabilidad profesional y a las posibilidades de trabajo del médico. Estas consecuencias personales se sopesan junto con la obligación hacia el paciente. [[K8 C1 s. 281]]</p>
<p>La preocupación de que la revelación completa aumente en general las demandas o reduzca la confianza en el médico no se ha confirmado en las investigaciones citadas. Los pacientes que recibieron información abierta refirieron más confianza y satisfacción y menos tendencia a cambiar de médico. Una parte de los pacientes que demandaron quería conocer la verdad y confiar en que el médico había aprendido del suceso y que se trabajaba para evitar el mismo daño a otros pacientes. [[K8 C1 s. 281]]</p>
<h3>El equipo tras un suceso grave</h3>
<p>Una muerte inesperada o una lesión grave pueden provocar en los implicados miedo, ira, culpa, vergüenza, decepción y dudas sobre sus propias habilidades. En médicos y enfermeras los efectos pueden ser duraderos. El libro recoge también las consecuencias que, tras sucesos graves, pueden llegar al consumo de sustancias y al suicidio. [[K8 C1 s. 281]]</p>
<table class="tbl"><thead><tr><th>Tema preguntado en la encuesta a anestesistas</th><th>Respuesta comunicada</th></tr></thead><tbody>
<tr><th>Experiencia profesional</th><td>El 84% de los participantes había estado implicado en al menos un caso de muerte inesperada o lesión grave. Esta proporción no significa que en cada suceso el anestesista cometiera un error. [[K8 C1 s. 281]]</td></tr>
<tr><th>Recuperación</th><td>El 88% refirió necesitar más tiempo para recuperarse y el 19% no se recuperó nunca del todo. [[K8 C1 s. 281]]</td></tr>
<tr><th>Vuelta a la atención al paciente</th><td>El 67% pensó que su capacidad para atender a los pacientes se vio afectada en las primeras cuatro horas. La proporción de quienes recibieron permiso fue del 7%. Son respuestas a preguntas distintas. [[K8 C1 s. 281]]</td></tr>
<tr><th>Consecuencias a largo plazo</th><td>El 12% pensó en cambiar de profesión. El 5% refirió consumir alcohol o sustancias para afrontarlo. La mayoría consideró insuficiente el apoyo recibido de la institución o de sus colegas. [[K8 C1 s. 281]]</td></tr>
</tbody></table>
<p>Para el médico, la propia revelación también puede contribuir a la recuperación. Algunos médicos refirieron alivio tras la conversación y que el paciente los había perdonado. Para la institución, compartir el error y su posible solución evita que el mismo suceso se repita en el futuro. Que un error repetible permanezca oculto también concierne a los pacientes que aún no han sufrido ese daño. [[K8 C1 s. 281]]</p>
<h3>El error de otro médico y la disculpa</h3>
<p>El médico que presencia un suceso puede no conocer todos sus detalles. La interferencia en la relación del colega con el paciente, el efecto sobre las derivaciones o las evaluaciones de desempeño y el temor a una demanda por difamación pueden dificultar la notificación. Algunos tribunales norteamericanos citados en el libro no han impuesto al testigo una obligación legal general de notificar. En la valoración ética lo determinante es que el paciente pueda entender lo ocurrido en su atención. [[K8 C1 s. 281]]</p>
<p>Miller enumera las opciones observadas, incluido el silencio. El médico puede animar al colega implicado a revelar el suceso, acudir a la unidad de gestión de riesgos de la institución o hablar directamente con el paciente. El silencio es una posibilidad de conducta. Si lleva al paciente a tomar sus decisiones posteriores a partir de información errónea sobre sus antecedentes médicos, entra en conflicto con el objetivo ético. [[K8 C1 s. 281]]</p>
<p>La revelación explica al paciente lo que ha ocurrido. La disculpa, en cambio, es un acto comunicativo distinto que reconoce el daño sufrido por el paciente. A veces los médicos temen que una disculpa se considere una admisión de negligencia. Sin embargo, en la mayoría de los casos la disculpa parece reducir el riesgo de demanda, y no haber oído una disculpa figura entre los motivos que los pacientes refieren con frecuencia para demandar. Un número importante de demandantes dijo que una disculpa les habría disuadido de presentar la demanda. [[K8 C1 s. 281–282]]</p>
<p>Muchos estados de Estados Unidos han aprobado leyes que limitan que diversas expresiones de disculpa se usen contra el médico en una demanda por mala praxis. Qué expresiones abarcan estas leyes y cuál es el efecto de la disculpa en la frecuencia y el resultado de las demandas son preguntas distintas. Miller no llega a una conclusión definitiva sobre el efecto neto en las demandas. [[K8 C1 s. 281–282]]</p>
<h3>El propósito de tres conversaciones distintas</h3>
<table class="tbl"><thead><tr><th>Conversación</th><th>Pregunta que espera respuesta</th></tr></thead><tbody>
<tr><th>Revelación al paciente</th><td>«¿Qué causó el problema que he sufrido y por qué me recomienda ahora este tratamiento?» Que el médico exprese su pesar por el suceso no sustituye a la explicación de la causa de la complicación. Al decidir si acepta la intervención correctora, el paciente debe poder entender tanto el suceso como la opción a la que se enfrenta hoy. [[K8 C1 s. 281–282]]</td></tr>
<tr><th>Conversación con el colega</th><td>«¿Se ha informado al paciente del suceso? ¿Qué grado de certeza tiene la información de que se dispone?» Es importante distinguir la sospecha sobre la atención de otro de un suceso confirmado. Proponer la revelación o acudir a la gestión de riesgos son vías para abordar las dificultades de la relación con el colega y de la información incompleta sin perder de vista la necesidad de información del paciente. [[K8 C1 s. 281]]</td></tr>
<tr><th>Notificación dentro de la institución</th><td>«¿Qué puede evitar que el mismo error se repita en otro paciente?» Que un clínico advierta su error no informa por sí mismo a la institución. El error, lo aprendido de él y la posible solución deben comunicarse a los demás. El cambio que el personal siente en su capacidad para atender a los pacientes tras el suceso y el apoyo que recibe de la institución también forman parte de esta discusión sobre seguridad. [[K8 C1 s. 281]]</td></tr>
</tbody></table>
<p><strong>Separe la encuesta del registro clínico.</strong> Los anestesistas que refirieron una afectación de su capacidad para atender a los pacientes describieron su propia experiencia. La expresión «primeras cuatro horas» pertenece a esta autoevaluación. El libro no dice que todos puedan volver al trabajo al cabo de cuatro horas. La baja proporción de quienes recibieron permiso y la alta de quienes refieren necesitar más tiempo para la recuperación emocional muestran por qué se discute aparte el apoyo institucional. [[K8 C1 s. 281]]</p>
<p><strong>Separe la pregunta del paciente de la preocupación del médico.</strong> La inquietud de un médico sobre cómo se valorará su disculpa ante un tribunal no responde a la pregunta de si se ha sido honesto con el paciente. Lo que el paciente espera de la revelación y la disculpa es, a veces, el reconocimiento del daño pasado y, a veces, saber que se ha sacado una lección. La existencia de esta expectativa no permite predecir con una sola conversación el resultado de una demanda futura. [[K8 C1 s. 281–282]]</p>
</section>

<section class="wrap blk ders-sec" id="kl41a-p1">
  <h2>Part I · Práctica de MTF (verdadero–falso múltiple)</h2>
  <p class="intro">3 preguntas de verdadero–falso de cinco ítems sobre teorías éticas, capacidad de decisión, pruebas especiales, contención y revelación de errores médicos.</p>
  <div data-viz="mtf" data-q="kl41a-1"></div>
  <div data-viz="mtf" data-q="kl41a-2"></div>
  <div data-viz="mtf" data-q="kl41a-3"></div>
</section>

<section class="wrap blk ders-sec" id="kl41a-p2">
  <h2>Part II · SOE 3 · Anestesia clínica</h2>
  <div class="card soe-soru">
    <h3>Pregunta inicial</h3>
    <p>Un paciente de 72 años que toma regularmente opioides orales y benzodiacepinas por dolor crónico presenta dolor intenso antes de una cirugía electiva de rodilla. Un miembro del equipo quirúrgico quiere obtener la firma de un representante diciendo que «el paciente no tiene capacidad de consentir porque toma medicación». Además, el paciente rechaza la prueba de VIH preoperatoria sistemática. ¿Cómo manejaría esta situación en el marco de los principios éticos y legales?</p>
  </div>
  <h3>Esquema de respuesta</h3>
  <ol class="iskelet">
    <li><strong>Distinción entre capacidad y premedicación:</strong> La capacidad es funcional y específica de la tarea; el uso de opioides o benzodiacepinas o la edad avanzada no invalidan automáticamente el consentimiento. Al contrario, tratar el dolor intenso puede mejorar la concentración y la capacidad de decisión del paciente. ${K8('275–276')}</li>
    <li><strong>Valoración de los cuatro elementos funcionales:</strong> Se evalúa la capacidad del paciente para (1) comprender la información, (2) valorar lo que implican para él la enfermedad y las opciones, (3) razonar sobre riesgos y beneficios y (4) expresar una elección; no hay que olvidar que los médicos subestiman el deseo de los pacientes mayores de recibir tratamientos que prolonguen la vida en el 30–40% de los casos. ${K8('275–276')}</li>
    <li><strong>Criterio de información y consentimiento:</strong> Se comentan los riesgos que una persona razonable querría conocer, los que preocupan especialmente al paciente (criterio subjetivo) y las alternativas, incluida la opción de no recibir tratamiento; si el paciente es competente no se acude al representante, pero si existe un obstáculo transitorio o reversible puede aplazarse la cirugía electiva. ${K8(276)}</li>
    <li><strong>Rechazo de la prueba de VIH preoperatoria:</strong> La prueba de VIH obligatoria no siempre ofrece un manejo anestésico más seguro, es más costosa que las precauciones universales (un falso negativo puede aumentar paradójicamente el riesgo de transmisión) y causa graves daños sociales y económicos; se respeta el rechazo informado del paciente tomando como base las precauciones universales. ${K8('277, 279')}</li>
  </ol>
  <div class="note"><b>Dibuje/Explique.</b> Esquematice los 4 elementos funcionales de la capacidad de decisión y la ramificación, ante un obstáculo transitorio, entre «aplazar la cirugía electiva + tratar» y «en urgencia, representante / persona razonable». ${K8('276, 280')}</div>
  <div class="note plain"><b>Posibles preguntas adicionales.</b> El examinador puede plantear estas preguntas: (1) Si una paciente en trabajo de parto que firmó una «directiva de Ulises» antes del parto solicita ahora analgesia epidural, ¿qué hace? ${K8(280)} (2) ¿Cómo se aborda el rechazo persistente de un niño maduro de 14 años a una intervención electiva? ${K8('277–278')} (3) ¿Por qué son importantes la revelación y la disculpa tras un error médico que ha dañado a un paciente en el quirófano? ${K8('281–282')}</div>
</section>

<section class="wrap blk ders-sec" id="kl41a-ozet">
  <h2>Resumen</h2>
  <ul class="ozet">
    <li>Los cuatro pilares de la ética médica son el respeto a la autonomía, la beneficencia, la no maleficencia y la justicia; en la asignación de recursos suelen chocar el enfoque utilitarista y la deontología, que protege los derechos individuales. ${K8('274–275')}</li>
    <li>La capacidad es específica de la tarea y variable (comprensión, apreciación, razonamiento y evidencia de una elección); ni la premedicación, ni el dolor, ni la edad invalidan por sí solos el consentimiento, y la urgencia no elimina el derecho del paciente competente a rechazar el tratamiento. ${K8('275–276')}</li>
    <li>Las pruebas de coagulación, la radiografía y el ECG realizados de forma sistemática antes de la intervención no mejoran los resultados; la prueba de VIH requiere consentimiento informado y la prueba de embarazo se ofrece como opción a la paciente que la solicita. ${K8('278–279')}</li>
    <li>Las mujeres en trabajo de parto tienen una capacidad para consentir similar a la de los pacientes de cirugía general; a un paciente competente no se le puede imponer por la fuerza un tratamiento que no desea, y en el niño se valora si la contención es necesaria para el diagnóstico o el tratamiento. ${K8('279–280')}</li>
    <li>Compartir abiertamente los errores que causan daño es un requisito de la autonomía y no se ha demostrado que aumente el riesgo de demanda; el 67% de los anestesistas encuestados refirió que su capacidad para atender a los pacientes se vio afectada en las primeras cuatro horas tras el suceso, y solo al 7% se le concedió permiso. ${K8('281–282')}</li>
  </ul>
  <div data-viz="tamam" data-modul="klinik" data-bolum="41a"></div>
  <nav class="ders-gec" aria-label="Entre lecciones">
    <a href="#/dersler/klinik/40b">← Teratoma sacrococcígeo, CPAM, anestesia fetal directa, cirugía fetal abierta y procedimiento EXIT</a>
    <a href="#/dersler/klinik/41b">Siguiente: Directivas anticipadas, representantes, reevaluación de la orden de no reanimar (ONR) en quirófano, final de la vida y objeción de conciencia →</a>
  </nav>
</section>`
  };

  function soru(no, kok, kaynak, onermeler) {
    return { no, kok, kaynak, kagit: 'Paper B · Anestesia clínica', onermeler };
  }

  VERI.sorular['kl41a-1'] = soru(
    1,
    '¿Cuáles de las siguientes afirmaciones sobre las teorías éticas, la capacidad de decisión y el consentimiento informado son verdaderas?',
    'K8 C1 B8 · Principios éticos y capacidad',
    [
      {
        t: 'Todo paciente que recibe premedicación con opioides o benzodiacepinas pierde automáticamente la competencia para dar su consentimiento informado.',
        d: false,
        n: 'Falso. La capacidad es funcional y específica de la tarea; la presencia de un fármaco no invalida automáticamente el consentimiento y tratar el dolor intenso puede mejorar la capacidad [[K8 C1 s. 276]].'
      },
      {
        t: 'Los cuatro elementos funcionales de la toma de decisiones competente son la comprensión, la apreciación (captar el significado de la información para la propia situación), el razonamiento y la prueba de que se ha hecho una elección.',
        d: true,
        n: 'Verdadero. Miller define estos cuatro elementos funcionales básicos en la valoración de la competencia/capacidad [[K8 C1 s. 273, 276]].'
      },
      {
        t: 'Cuando surge una situación clínica urgente, el médico puede considerar automáticamente inválida la decisión de un paciente competente de rechazar el tratamiento.',
        d: false,
        n: 'Falso. La mera existencia de una urgencia no anula el derecho de un paciente competente a aceptar o rechazar el tratamiento [[K8 C1 s. 276]].'
      },
      {
        t: 'El criterio subjetivo de información tiene en cuenta la necesidad de conocer los riesgos propios de la profesión o la vida de determinados pacientes (por ejemplo, el riesgo para la voz en un cantante de ópera).',
        d: true,
        n: 'Verdadero. El estándar subjetivo exige compartir esa información cuando las preocupaciones y necesidades particulares del paciente se ponen en conocimiento del médico [[K8 C1 s. 276]].'
      },
      {
        t: 'Si el médico piensa que conocer los riesgos preocupará al paciente, puede omitir la conversación sobre los riesgos sin consultarle.',
        d: false,
        n: 'Falso. Los estudios muestran que hablar de los riesgos reduce el estrés en general; que el médico oculte unilateralmente los riesgos no es ético ni legal [[K8 C1 s. 276]].'
      }
    ]
  );

  VERI.sorular['kl41a-2'] = soru(
    2,
    '¿Cuáles de las siguientes afirmaciones sobre los grupos especiales de pacientes, la ética de las pruebas preoperatorias y la contención son verdaderas?',
    'K8 C1 B8 · Grupos especiales, pruebas y contención',
    [
      {
        t: 'Confiar en un resultado falso negativo de una prueba preoperatoria obligatoria del VIH puede llevar a relajar las precauciones en el quirófano y aumentar el riesgo de transmisión.',
        d: true,
        n: 'Verdadero. Los resultados falsos negativos pueden generar una falsa sensación de seguridad, inducir a descuidar las precauciones universales y aumentar paradójicamente la transmisión [[K8 C1 s. 279]].'
      },
      {
        t: 'Las guías de la ASA recomiendan aplicar una prueba de embarazo sistemática obligatoria a todas las mujeres en edad fértil sin obtener el consentimiento o el rechazo informados.',
        d: false,
        n: 'Falso. El Grupo de Trabajo de Pruebas Preoperatorias y el Comité de Ética de la ASA recomiendan no imponer la prueba de embarazo, ofrecerla como opción y obtener el consentimiento o el rechazo informados [[K8 C1 s. 279]].'
      },
      {
        t: 'Se ha demostrado que las mujeres en trabajo de parto tienen una capacidad para dar el consentimiento informado similar a la de los pacientes de cirugía general y que el dolor afecta mínimamente al recuerdo de los detalles del consentimiento.',
        d: true,
        n: 'Verdadero. Los estudios han mostrado que el efecto del dolor del parto sobre la capacidad para consentir y el recuerdo posterior es mínimo [[K8 C1 s. 279–280]].'
      },
      {
        t: 'Que un paciente competente rechace con ira el tratamiento médico basta por sí solo para declararlo incapaz y aplicarle una medida de contención farmacológica.',
        d: false,
        n: 'Falso. La conducta airada y el rechazo de la atención no son prueba de incapacidad; coaccionar a un paciente competente mediante contención física o farmacológica es antiético e ilegal [[K8 C1 s. 280]].'
      },
      {
        t: 'Cuando un paciente adulto testigo de Jehová rechaza la transfusión de sangre, el médico está obligado a respetar esta petición o, siempre que sea posible, a buscar a otro médico.',
        d: true,
        n: 'Verdadero. Los tribunales protegen firmemente el rechazo de la transfusión por parte de un adulto competente, y el médico que no respete esa decisión debe buscar a otro médico [[K8 C1 s. 277]].'
      }
    ]
  );

  VERI.sorular['kl41a-3'] = soru(
    3,
    '¿Cuáles de las siguientes afirmaciones sobre la revelación de errores médicos, el efecto de segunda víctima y las leyes de disculpa son verdaderas?',
    'K8 C1 B8 · Error médico y disculpa',
    [
      {
        t: 'La revelación completa de un error médico que ha dañado al paciente aumenta la probabilidad de que los pacientes cambien de médico y reduce la confianza en el médico.',
        d: false,
        n: 'Falso. Los estudios han mostrado que la revelación completa reduce la probabilidad de cambiar de médico y aumenta la satisfacción y la confianza [[K8 C1 s. 281]].'
      },
      {
        t: 'El Código de Ética de la Asociación Médica Estadounidense (AMA) exige revelar las situaciones que causan daño, pero no impone la misma obligación para los errores que no causan daño.',
        d: true,
        n: 'Verdadero. El Código de Ética de la AMA se refiere a los «daños»; sin embargo, comunicar los incidentes sin daño y los cuasiincidentes también puede reforzar la confianza [[K8 C1 s. 281]].'
      },
      {
        t: 'En las encuestas a anestesistas, la institución concedió permiso a casi todos los que, tras una muerte inesperada o una lesión grave, consideraban que su capacidad para atender a los pacientes se había visto afectada en las primeras 4 horas.',
        d: false,
        n: 'Falso. En la encuesta, aunque el 67% sintió que su capacidad estaba en riesgo en las primeras 4 horas, solo al 7% se le concedió permiso [[K8 C1 s. 281]].'
      },
      {
        t: 'Una parte importante de los pacientes que presentan una demanda por mala praxis inicia la acción legal porque quiere la garantía de que el médico ha aprendido del error y ha sido honesto.',
        d: true,
        n: 'Verdadero. Los estudios muestran que la expectativa de honestidad y de garantía de que futuros pacientes no sufrirán el mismo daño es uno de los motivos de las demandas [[K8 C1 s. 281]].'
      },
      {
        t: 'Aunque muchos estados han aprobado «leyes de disculpa» que impiden que una disculpa se considere prueba de negligencia ante el tribunal, el efecto neto de estas leyes sobre la frecuencia de las demandas sigue siendo incierto.',
        d: true,
        n: 'Verdadero. Aunque no pedir disculpas es un motivo frecuente de demanda, el efecto neto de las leyes de disculpa sobre la frecuencia y el resultado de las demandas sigue siendo incierto [[K8 C1 s. 281–282]].'
      }
    ]
  );
})();
