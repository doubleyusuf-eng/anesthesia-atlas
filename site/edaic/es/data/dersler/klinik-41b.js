VERI.sorular = VERI.sorular || {};
(function () {
  'use strict';

  const K8 = (s) => `[[K8 C1 s. ${s}]]`;
  const sekil = (id, baslik, alt = '') =>
    `<div class="viz"><div class="viz-head"><h3>${baslik}</h3></div><div data-viz="kl41b_${id}"></div><p class="viz-cap" aria-live="polite"></p>${alt ? `<p class="viz-foot">${alt}</p>` : ''}</div>`;

  const NAV = [
    ['direktif', 'Instrucciones previas y representante'],
    ['dnar', 'ONR en quirófano'],
    ['yasamsonu', 'Final de la vida y BNM'],
    ['cied', 'DCIE, SMA y órganos'],
    ['ret', 'Investigación y objeción de conciencia'],
    ['p1', 'Part I'],
    ['p2', 'Part II'],
    ['ozet', 'Resumen']
  ];

  SAYFALAR['dersler/klinik/41b'] = {
    grup: 'dersler',
    eyebrow: 'Anestesia clínica · Capítulo 41 · Lección 41b · suplemento de Miller',
    baslik: 'Instrucciones previas, representantes para la toma de decisiones, reevaluación de la ONR en quirófano, final de la vida y objeción de conciencia',
    lede: `Las instrucciones previas son vinculantes legal y éticamente; las ONR no se suspenden automáticamente en quirófano y deben reevaluarse siempre, y el uso de bloqueantes neuromusculares y la desactivación de los DCIE en los cuidados del final de la vida se rigen por normas éticas específicas. ${K8('282–285')}`,
    html: `
<nav class="wrap ders-nav" aria-label="En esta lección">${NAV.map(([id, ad], i) => `<button type="button" data-scroll="kl41b-${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="kl41b-direktif">
  <h2>Instrucciones previas y representantes en la toma de decisiones</h2>
  <p class="intro">Las instrucciones previas son el documento, legal y éticamente vinculante, que el paciente redacta antes de perder la capacidad de decidir por sí mismo y que recoge el testamento vital, la orden de no reanimar (ONR) y otras preferencias sobre su atención médica. ${K8('282–283')} La Ley de Autodeterminación del Paciente (PSDA) de 1990 obliga a las instituciones que reciben pagos de Medicare y Medicaid a informar a los pacientes de su derecho a rechazar el tratamiento y a preguntarles por sus preferencias. ${K8(283)}</p>

  <ul>
    <li>El <b>testamento vital</b> recoge los tratamientos que el paciente desea o rechaza en la fase terminal. ${K8(282)}</li>
    <li>La <b>ONR</b> expresa la preferencia sobre la reanimación. ${K8(282)}</li>
    <li>El <b>poder duradero para la atención sanitaria</b> (documento distinto de las instrucciones previas) designa quién hablará en nombre del paciente si pierde la capacidad de decidir. ${K8(282)}</li>
  </ul>
  ${sekil('vekil', '¿Cuándo basta el consentimiento del representante?', K8('282'))}

  <div class="cols">
    <div class="card">
      <h3>Poder duradero y jerarquía</h3>
      <ul>
        <li>El representante designado mediante un poder duradero para la atención sanitaria (DPOAHC, por sus siglas en inglés) prevalece sobre todos los familiares, salvo un tutor legal nombrado por el tribunal. ${K8(282)}</li>
        <li>Si no hay representante designado, la jerarquía legal suele seguir este orden: cónyuge o pareja reconocida legalmente → hijos (si todos están de acuerdo) → ambos progenitores (de acuerdo entre ellos) → todos los hermanos (de acuerdo entre ellos). ${K8(282)}</li>
        <li>En muchos estados, los procedimientos que restringen libertades fundamentales o que históricamente han sido susceptibles de abuso, como la esterilización o la terapia electroconvulsiva (TEC), se deciden mediante revisión judicial y no solo con el consentimiento del representante. ${K8(282)}</li>
      </ul>
    </div>
    <div class="card">
      <h3>Juicio sustitutivo y comprobación preoperatoria</h3>
      <ul>
        <li>Los representantes actúan según el principio del <strong>juicio sustitutivo</strong> (<em>juicio por sustitución</em>), es decir, lo que el propio paciente querría si pudiera decidir; sin embargo, los sesgos familiares, la carga emocional y los conflictos de intereses pueden alejar al representante de la preferencia real del paciente. ${K8(282)}</li>
        <li><strong>Revisión del expediente antes de entrar en quirófano:</strong> compruebe si existen instrucciones previas y quién es el representante. Verifique si el procedimiento puede realizarse con el consentimiento del representante. Si se requiere una orden judicial, vea el documento. ${K8(282)}</li>
      </ul>
    </div>
  </div>

  <h3>¿Qué decisión del paciente transmite su representante?</h3>
  <p>El testamento vital y el poder para la atención sanitaria responden a preguntas distintas. El testamento describe qué tratamientos aceptaría o rechazaría el paciente si no pudiera expresarse en la fase terminal. El poder designa a quien hablará en su nombre cuando no pueda decidir. Conocer uno no basta para conocer el contenido del otro. ${K8('282')}</p>
  <p>El representante puede adquirir su autoridad por dos vías. El paciente puede haber designado a una persona concreta cuando aún era capaz de decidir. Si no existe tal designación, la relación entre el familiar y el paciente puede conferirle autoridad según la legislación local. Para saber qué familiar puede decidir, el anestesiólogo debe conocer la normativa de su lugar de trabajo. ${K8('282')}</p>
  <p>Al hablar con un familiar que pide retirar un tratamiento de soporte vital, separe dos preguntas. ¿Está esa persona facultada para tomar tal decisión? ¿Qué indica que el propio paciente no querría ese tratamiento? La primera explora la autoridad de representación; la segunda, si la decisión refleja realmente los valores del paciente. ${K8('282')}</p>
  <p>Cabría esperar que un familiar facultado hubiera hablado antes de estos temas con el paciente. Sin embargo, los estudios muestran que las familias rara vez hablan del soporte vital y de los valores que lo orientan. En particular, la valoración del familiar sobre el estado emocional del paciente o su satisfacción con la vida puede diferir de la del propio paciente. ${K8('282')}</p>
  <p>También importa cuántos familiares ocupan el mismo nivel. Por ejemplo, conocer la opinión de uno solo de los hijos adultos no siempre refleja la decisión conjunta de ese nivel. La fuente describe el acuerdo del grupo para los hijos y los hermanos, y el de ambos para el padre y la madre. Antes de decidir hay que comprobar este consenso y el orden vigente en ese lugar. ${K8(282)}</p>
  <p>El familiar puede decidir bajo una pesada carga de cuidados. Las consecuencias económicas y emocionales de la enfermedad pueden influir tanto en qué desenlace le parece deseable como en cómo recuerda las conversaciones previas. Conocer al paciente no elimina la posibilidad de este error. También se ha demostrado que los médicos no predicen con exactitud la preferencia del paciente sobre el soporte vital. ${K8('282')}</p>
  <p>Estas limitaciones no obligan a desestimar al representante. Si el paciente no ha expresado su preferencia con una instrucción concreta, hablar con el representante puede ser la única vía para acceder a su punto de vista. En la conversación, pregunte menos qué elegiría el familiar para su propia vida y más cómo las palabras y los valores del paciente aclaran la decisión en cuestión. ${K8('282')}</p>
</section>

<section class="wrap blk ders-sec" id="kl41b-dnar">
  <h2>Reevaluación de las órdenes de no reanimar en quirófano</h2>
  <p class="intro">Alrededor del 60% de los anestesiólogos cree erróneamente que la ONR se suspende automáticamente durante la cirugía; sin embargo, todas las guías de la ASA, el ACS, la AORN y la Joint Commission recomiendan una <strong>reevaluación</strong> obligatoria en el periodo perioperatorio. ${K8(282)}</p>



  <p>En 2006, en Nuevo México, la ACLU demandó a cirujanos ortopédicos que condicionaban la cirugía a la retirada de la ONR. La ACLU sostuvo que esto vulneraba tanto la ley de 1990 como los derechos constitucionales. Los cirujanos tuvieron que abandonar la práctica, hacer pública la modificación y asumir las consecuencias económicas del litigio. ${K8(283)} Las causas y los desenlaces de las paradas cardiacas en quirófano difieren de los de otros entornos. En la serie citada por Miller, la supervivencia es de aproximadamente un 25%. Algunos pacientes temen más vivir con una discapacidad neurológica permanente que el propio procedimiento. ${K8(282)} Además, una ONR nunca significa «no atender» al paciente (por ejemplo, evitar la monitorización intensiva, el catéter de arteria pulmonar o los cuidados perioperatorios habituales). ${K8(283)}</p>

  <div class="card">
    <p><strong>Los 4 pasos que el anestesiólogo debe seguir con el paciente y el equipo:</strong> ${K8('282–283')}</p>
    <ol>
      <li>Determinar los objetivos del paciente respecto a la intervención quirúrgica y a una posible reanimación. ${K8(282)}</li>
      <li>Abordar una por una la intubación, los fármacos vasoactivos, la descarga de corriente continua y las compresiones torácicas. Aclarar dónde sitúa el paciente el límite entre el soporte anestésico planificado y la reanimación. ${K8(282)}</li>
      <li>Explicar con honestidad al paciente la tasa de éxito de la reanimación cardiaca que podría producirse en quirófano (en la fuente, supervivencia de aproximadamente un 25%), sus riesgos, sus beneficios y las posibles consecuencias neurológicas. ${K8(282)}</li>
      <li>Documentar el acuerdo sobre qué intervenciones son aceptables (todas, algunas o ninguna) y compartirlo con el equipo de quirófano para que los miembros objetores de conciencia puedan retirarse. ${K8('282–283')}</li>
    </ol>
  </div>
  ${sekil('dnar', 'De la conversación al plan de reanimación perioperatoria', K8('282–283'))}

  <h3>La finalidad de una misma intervención puede cambiar</h3>
  <p>Para el paciente, el alcance de la frase «no quiero reanimación» puede no estar claro. Por ejemplo, la intubación puede plantearse como parte de la anestesia planificada. La misma intervención también puede proponerse durante una parada. Anotar solo el nombre del procedimiento no demuestra que el paciente y el anestesiólogo interpreten ambas situaciones de igual modo. ${K8('282')}</p>
  <p>Primero, escuche al paciente explicar con sus propias palabras qué beneficio espera de la cirugía. Después pregunte qué desenlace consideraría aceptable si la circulación se detuviera durante la operación. Si la conversación se reduce a pedir permiso para una serie de técnicas, puede que no emerja la preocupación principal del paciente, por ejemplo, la posibilidad de vivir con un déficit neurológico permanente. ${K8('282')}</p>
  <p>Si al paciente le importa tener la posibilidad de lograr tras la reanimación una recuperación que considere significativa, los límites del soporte posoperatorio también forman parte de la conversación. Dar una oportunidad a la intervención y mantener el soporte cuando se comprueba que no aporta beneficio son decisiones distintas. Puede hablarse de antemano de en qué condiciones se renunciará a las intervenciones posoperatorias. ${K8('282–283')}</p>
  <p>El cirujano, el anestesiólogo y la enfermera de quirófano tienen cada uno una responsabilidad profesional hacia el paciente. Compartir el acuerdo registrado con quienes intervendrán evita que interpretaciones distintas se enfrenten por primera vez durante una parada que exige decidir rápido. La retirada de quien tiene una objeción de conciencia grave solo puede organizarse si el plan se conoce a tiempo. ${K8('283')}</p>
  <p>Suponer que las instrucciones previas no vinculan al médico en quirófano, o que su cumplimiento queda a su criterio, puede tener consecuencias graves. Los gastos de atención continuada, el sufrimiento y la angustia psíquica de pacientes que sobrevivieron tras desatenderse sus instrucciones previas han sido objeto de demandas presentadas por las familias. ${K8('283')}</p>
  <p>Valore la decisión de monitorizar por sus propios méritos. En el ejemplo de Miller, en un paciente frágil el catéter de arteria pulmonar puede facilitar el manejo hemodinámico. Esta monitorización puede ayudar a evitar que el paciente empeore hasta necesitar una reanimación que ha rechazado. Deducir de la ONR, por sí sola, que no quiere el catéter amplía indebidamente el alcance de su decisión. ${K8('283')}</p>
</section>

<section class="wrap blk ders-sec" id="kl41b-yasamsonu">
  <h2>Decisiones del final de la vida: retirada del tratamiento, doble efecto, SPC y prohibición de los BNM</h2>
  <p class="intro">Entre 2000 y 2010 en EE. UU., aproximadamente un tercio de las muertes se produjo durante estancias hospitalarias breves. Miller señala que la mayoría de las muertes en cuidados intensivos sigue a una decisión explícita de no iniciar o retirar un tratamiento. Es posible suspender el soporte vital fisiológico manteniendo el confort del paciente. ${K8('283–284')}</p>

  <ul>
    <li><strong>Soporte fisiológico.</strong> Reevalúe el equilibrio entre beneficio y carga para el paciente. Que un tratamiento invasivo se iniciara a tiempo ya no demuestra que siga cumpliendo el mismo fin. ${K8('283–284')}</li>
    <li><strong>Confort.</strong> Determine qué intervenciones alivian el dolor, la disnea u otro malestar. Aunque se retire el soporte, los cuidados con este fin continúan. ${K8(284)}</li>
    <li><strong>Participación de los familiares.</strong> Conozca sus preferencias sobre permanecer junto al paciente y sobre la intimidad. Hable de antemano de lo que esperan ver y de los cambios que podrán observar según la dependencia del paciente del soporte. ${K8(284)}</li>
  </ul>
  ${sekil('yasamsonu', '¿A qué objetivos sirven el ventilador y la bomba de infusión?', K8('284'))}

  <ul>
    <li><strong>Base jurídica y proporcionalidad:</strong> los casos <em>Quinlan</em> (1976), <em>Conroy</em>, <em>Cruzan</em> (estándar de prueba clara y convincente) y <em>Schiavo</em> (2005) consolidaron el derecho del paciente capaz, o de su representante con pruebas claras, a poner fin a un tratamiento que salva la vida. ${K8(283)} En lugar de la distinción entre «matar activamente» y «dejar morir», se aplica el <strong>principio de proporcionalidad</strong>, que exige que el beneficio del tratamiento supere la carga que impone al paciente; se explica claramente a la familia que, al retirar el soporte, la muerte puede no ser inmediata, y al hablar de la hidratación y la nutrición artificiales debe tenerse en cuenta su significado emocional para la familia. ${K8('283–284')}</li>
    <li><strong>Principio del doble efecto:</strong> todas las grandes autoridades médicas, jurídicas y religiosas consideran ética y legalmente aceptable que los opioides y sedantes a dosis altas, administrados para aliviar el dolor y la disnea, puedan deprimir la respiración y acelerar la muerte como efecto secundario (la intención principal es aliviar el síntoma); en cambio, administrar fármacos con la intención de matar al paciente o de acelerar deliberadamente su muerte es eutanasia activa. ${K8(284)}</li>
    <li><strong>Sedación profunda continua (SPC / sedación terminal):</strong> consiste en lograr una inconsciencia permanente, sin intención de causar la muerte, en pacientes con síntomas insoportables al final de la vida que no responden a un tratamiento paliativo intermitente; si la justificación es el sufrimiento existencial, la AMA se opone, mientras que la Real Sociedad Médica de los Países Bajos y el Comité de Harvard la apoyan y la VHA mantiene una postura mayoritariamente contraria. ${K8(284)}</li>
    <li><strong>Prohibición de los bloqueantes neuromusculares (BNM):</strong> los BNM carecen de propiedades anestésicas, analgésicas o sedantes; administrarlos para «tranquilizar» a la familia ocultando el esfuerzo respiratorio o los movimientos agónicos del paciente cuando se retira el soporte ventilatorio es absolutamente inaceptable, porque enmascara los signos de malestar e impide aliviar el sufrimiento con opioides o sedantes suficientes; salvo excepciones extraordinarias, nunca deben usarse los BNM al retirar el soporte vital. ${K8(284)}</li>
  </ul>

  <h3>La conversación a pie de cama antes de retirar el soporte</h3>
  <p>En la revisión de la AMA de 1996, entre los asuntos que importan a los pacientes figuran tener voz en las decisiones sobre dónde y cuándo morirán, el alivio del dolor y de la disnea, y el manejo de la ansiedad y la depresión. También pueden importarles la carga económica de los cuidados y conservar las opciones terapéuticas al final de la vida. ${K8('283')}</p>
  <p>No iniciar el soporte vital y retirar un tratamiento ya iniciado pueden vivirse de forma distinta por los familiares y por el médico. Cuando antes se consideraba la prevención de la muerte el criterio principal del bien, detener un aparato generaba el temor de que se responsabilizara al médico de la muerte. El reconocimiento del derecho del paciente a rechazar el tratamiento cambió la valoración de este dilema. ${K8('283')}</p>
  <p>Al ponderar la proporcionalidad, no pregunte solo por la respuesta fisiológica. Averigüe cómo valora el paciente el beneficio médico, social y psíquico de un tratamiento y las cargas correspondientes. Aunque el médico espere un beneficio médico, el paciente capaz puede rechazar un tratamiento que salva la vida. La misma valoración rige en cuidados intensivos y en quirófano antes de la donación de órganos. ${K8('283')}</p>
  <p>Miller no considera la retirada del soporte solo un procedimiento que requiere experiencia en el manejo de aparatos. El equipo debe reconocer los cambios esperables en el paciente moribundo, tratar los síntomas, asesorar a la familia y respetar la intimidad. Preparar un entorno acorde con las preferencias religiosas y culturales forma parte de estos cuidados. ${K8('283–284')}</p>
  <p>Primero evalúe el estado fisiológico del paciente, de qué soporte depende y en qué medida, y su nivel de conciencia. Conozca sus preferencias de analgesia y sedación. En la entrevista con la familia, pregunte quién quiere permanecer junto al paciente y qué necesidades de intimidad tienen. Tras fijar los nuevos objetivos, revise una por una las órdenes de tratamiento vigentes. ${K8('284')}</p>
  <p>Mientras puede retirarse un tratamiento que solo mantiene la función fisiológica, los que dan alivio al paciente suelen mantenerse. Explique de antemano a la familia los cambios físicos y mentales que podrá observar al retirar el soporte. No genere una expectativa precisa sobre la rapidez con que llegará la muerte. Tras suspender el soporte, el paciente puede vivir todavía un tiempo. ${K8('284')}</p>
  <p>Los líquidos y la nutrición pueden requerir una conversación aparte. Establecer y mantener una vía venosa o un acceso enteral puede causar complicaciones o malestar. A veces el soporte prolonga el proceso de morir. En cambio, poder alimentar puede ser para la familia y el equipo un signo concreto de que se sigue cuidando al paciente. Conocer este significado facilita hablar del sentimiento de abandono. ${K8('284')}</p>
  <p>Al valorar los fármacos para el dolor y la disnea, declare con claridad el efecto buscado. Es previsible que se deprima la respiración mientras se alivia el malestar del paciente. El principio del doble efecto explica el tratamiento sintomático realizado con conciencia de este riesgo. La misma justificación ética no sirve para una actuación cuyo objetivo es la propia muerte. ${K8('284')}</p>
  <h3>¿Qué incertidumbres plantea la decisión de sedación continua?</h3>
  <p>Si el efecto de los fármacos administrados según aparecen los síntomas resulta insuficiente, puede hablarse de otro objetivo con el paciente o con el representante que corresponda. En la sedación profunda continua, el paciente se mantiene inconsciente con una infusión intravenosa hasta su muerte. La decisión que se debate aquí no es solo aumentar una dosis dada cuando hace falta. El paciente renuncia a la posibilidad de pasar el tiempo que le queda consciente. ${K8('284')}</p>
  <p>La falta de normalización de los términos y las prácticas, la escasez de estudios de resultados y la dificultad de valorar desde fuera la intención del médico alimentan el debate ético. Algunas críticas se centran en que la inconsciencia continua elimina de forma permanente la posibilidad de expresar la personalidad. Que en algunos estudios los médicos declaren que también pretendían acelerar la muerte muestra la importancia de cuestionar abiertamente la intención. ${K8('284')}</p>
  <p>La soledad, el miedo y la crisis psíquica pueden vivirse con tanta gravedad como un síntoma físico. Sin embargo, las organizaciones profesionales no han adoptado una postura común sobre la sedación continua solo por angustia existencial. La AAHPM y el ACP no emiten una opinión clara sobre esta justificación específica. Aunque la VHA no excluye por completo la posibilidad, da más peso a los argumentos en contra. En los niños, la decisión es además controvertida. ${K8('284')}</p>
  <p>Si el paciente ya recibe un bloqueante neuromuscular, Miller recomienda no mantenerlo salvo en circunstancias excepcionales; el manejo del bloqueo existente antes de la extubación se trata en la <a href="#/dersler/agri/02b">Lección 02b</a>. ${K8('284')}</p>
</section>

<section class="wrap blk ders-sec" id="kl41b-cied">
  <h2>Desactivación de DCIE, SMA / eutanasia y ética de la donación de órganos</h2>
  <p class="intro">En pacientes cercanos al final de la vida, la desactivación de los dispositivos cardiacos electrónicos implantables (DCIE), la distinción entre suicidio médicamente asistido (SMA) y eutanasia, y la definición de muerte en la donación de órganos exigen una especial sensibilidad ética. ${K8('284–287')}</p>

  <div class="tbl-wrap"><table class="tbl"><caption>Tres observaciones distintas sobre el DAI al final de la vida</caption>
    <thead><tr><th scope="col">Pregunta planteada en el estudio</th><th scope="col">¿Cómo interpretar el hallazgo?</th></tr></thead>
    <tbody>
      <tr><td>En MADIT II, ¿en qué proporción de los pacientes que murieron tras recibir varias descargas en sus últimos días se había desactivado el DAI?</td><td>En este grupo la proporción fue del 15%. El denominador no era el conjunto de portadores de DAI del estudio. ${K8(284)}</td></tr>
      <tr><td>Al revisar los registros del dispositivo tras la muerte, ¿con qué frecuencia se detectaron descargas en las últimas 24 horas?</td><td>Se registraron descargas en el 31% de los pacientes examinados. No se trataba de una encuesta basada en lo que recordaban los familiares. ${K8(284)}</td></tr>
      <tr><td>En otro estudio, ¿qué proporción de los pacientes había hablado de desactivar el dispositivo al final de la vida?</td><td>27%. El resultado medido no fue la desactivación del dispositivo, sino que se planteara esta opción. ${K8(284)}</td></tr>
    </tbody></table></div>
  ${sekil('cied', 'Una decisión aparte para las descargas del DAI', K8('284–285'))}

  <div class="cols">
    <div class="card">
      <h3>DCIE/DAI y distinción entre SMA y eutanasia</h3>
      <ul>
        <li><strong>Carga de descargas del DAI y error de considerar el implante inseparable del cuerpo:</strong> frente a la objeción de que el implante es parte inseparable del cuerpo, desactivar un marcapasos o un DAI a petición del paciente capaz o de su representante es éticamente equivalente a apagar un ventilador mecánico; no obstante, una ONR no se considera automáticamente una solicitud de desactivar el DAI y la desactivación debe abordarse por separado. ${K8('284–285')}</li>
        <li><strong>SMA y eutanasia:</strong> en el SMA, el médico proporciona el fármaco o la receta para que el paciente con capacidad de decisión se administre el fármaco por voluntad propia. ${K8(285)} En la eutanasia, en cambio, el médico u otra persona administra directamente el fármaco letal. ${K8(285)} Las preferencias del público y de los pacientes sobre el SMA y la eutanasia pueden diferir notablemente de las opiniones de los médicos que trabajan en cuidados del final de la vida. ${K8(285)}</li>
      </ul>
    </div>
    <div class="card">
      <h3>Muerte encefálica y ética de la donación en asistolia (DMC)</h3>
      <ul>
        <li><strong>Muerte encefálica (ME):</strong> según el Comité Ad Hoc de Harvard de 1968 y la Ley Uniforme de Determinación de la Muerte de 1980, es la pérdida irreversible de todas las funciones de todo el encéfalo, incluido el tronco encefálico, en ausencia de sedantes, bloqueantes neuromusculares e hipotermia; en el caso <em>Aden Hailu</em> se impugnó la declaración de muerte de una paciente que, según se informó, cumplía los criterios. ${K8(286)} Antes de asumir los cuidados del donante, el anestesiólogo debe revisar personalmente el certificado de muerte y los criterios diagnósticos en que se basa la declaración (si hay alguna contradicción, se aplaza la donación). ${K8(286)}</li>
        <li><strong>Donación en asistolia (donación tras la muerte circulatoria, DMC):</strong> como se trata en los informes del IOM (1997 y 2000), constituyen áreas de debate ético importantes el tiempo necesario para esperar el cese irreversible de la circulación (2 minutos en algunos protocolos, unos pocos segundos en al menos un centro) y el riesgo que suponen para el donante los fármacos administrados antes de la muerte para preservar los órganos. ${K8('286–287')} Por la prohibición de matar a una persona para beneficiar a otra, el interés del paciente moribundo nunca puede sacrificarse en favor del receptor, y el anestesiólogo sin experiencia en cuidados al final de la vida o en donación en asistolia no debe participar en estos procedimientos. ${K8('286–287')}</li>
      </ul>
    </div>
  </div>

  <h3>Hablar del tratamiento que administra el dispositivo mientras el paciente puede hablar</h3>
  <p>El paciente que mantiene activa la terapia de descargas puede no ser capaz de describir el dolor que sufre en las últimas horas de su vida. Además, puede que en ese momento no se disponga de inmediato del equipo o la experiencia necesarios para desactivarlo. Por eso, dejar la conversación para la primera descarga dolorosa puede desaprovechar la oportunidad de conocer y aplicar los deseos del paciente. ${K8('284–285')}</p>
  <p>Algunos autores sostienen que un dispositivo implantado pasa a ser parte inseparable del cuerpo. Miller compara esta opinión con las articulaciones artificiales, las lentes intraoculares y los dispositivos de administración de fármacos, que pueden retirarse cuando pierden su función o su beneficio para el paciente. La implantación en sí no obliga al paciente a aceptar de por vida el tratamiento que ofrece el aparato. ${K8('285')}</p>
  <p>Un paciente puede depender de un marcapasos y otro de la ventilación mecánica. En ambos casos la muerte puede sobrevenir con rapidez tras retirar el soporte. En la valoración ética importa determinar qué tratamiento ya no quiere el paciente, entender quién toma la decisión y con qué información, y preparar un plan de confort para el malestar que pueda surgir. ${K8('285')}</p>
  <p>Las opiniones recogidas de organizaciones de cardiología, de ritmo cardiaco y de cuidados paliativos del Reino Unido, Europa y Canadá apuntan a hablar con el paciente sobre la desactivación del dispositivo al final de la vida. En la conversación se valoran la capacidad de decisión y el consentimiento informado. Interrumpir la terapia de descargas basándose en un documento de ONR, sin conocer por separado la voluntad del paciente sobre el dispositivo, omite este proceso. ${K8('285')}</p>
  <h3>Cómo interpretar las cifras sobre las preferencias al final de la vida</h3>
  <p>Para distinguir entre suicidio médicamente asistido y eutanasia, pregunte de quién procede la solicitud, si la persona puede comunicar su decisión y quién ejecuta el acto. En la definición de SMA, la persona debe expresar su deseo y poder administrarse ella misma el fármaco. En la definición de eutanasia, quien lo administra es otra persona. En ambas definiciones se busca la muerte. En cambio, el objetivo de retirar un soporte no deseado es poner fin a la carga de ese tratamiento. ${K8('285')}</p>
  <p>En el periodo que describe el libro, los Países Bajos, Bélgica y Luxemburgo son ejemplos de países que permiten ambas prácticas, y Alemania y Suiza, el SMA. Se señala que las noticias sobre Colombia pueden confundir ambos conceptos. Al valorar una práctica, hay que definir la solicitud de la persona y quién realiza el acto, en lugar de fijarse en la denominación del titular de la noticia. ${K8('285')}</p>
  <p>En los ejemplos de EE. UU. de Miller correspondientes a 2018, Oregón, Washington, Montana, Vermont, Colorado, California y el Distrito de Columbia figuran entre los lugares donde se permite el SMA. El libro indica que, de los demás estados, 37 lo prohíben expresamente y en cuatro no hay una regulación específica. También cita como ejemplo los debates legislativos de Nuevo México y Hawái. Son datos jurídicos de la época en que se preparó el libro. ${K8('285')}</p>
  <p>En el ejemplo de EE. UU. del libro, la eutanasia estaba prohibida en cualquier circunstancia. El debate sobre el SMA se desarrollaba en el ámbito estatal. En Nuevo México, la iniciativa quedó en 2017 al borde de su aprobación. En Hawái, en marzo de 2018, fue aprobada por la cámara de representantes del estado. Que un proyecto supere una sola cámara y que la práctica esté vigente no es lo mismo. ${K8(285)}</p>
  <p>Quienes defienden el SMA dan importancia a la intimidad y a la autonomía para determinar las circunstancias de la propia muerte. Entre las preocupaciones de los pacientes figuran la pérdida de control o de la capacidad de seguir con actividades valoradas, la pérdida de dignidad y los síntomas que no se alivian. La postura contraria subraya que la medicalización de la muerte puede generar conflictos de intereses o pérdida de confianza entre médico y paciente. ${K8('285')}</p>
  <p>Si una persona con dificultades económicas, de edad avanzada o con discapacidad no puede acceder a un apoyo paliativo y social adecuado, su libertad de elección puede debilitarse. Preocupa especialmente que una opción más barata se anteponga a las necesidades de cuidados a largo plazo. El libro indica que, en los lugares con regulación durante el periodo estudiado, no hay pruebas suficientes de abuso sistemático. Esta observación no significa que se excluya la presión en cada individuo. ${K8('285–286')}</p>
  <p>En encuestas de EE. UU., más de dos tercios de los participantes apoyaron la legalización del SMA y aproximadamente el 70% la de la eutanasia. Alrededor del 65% de los pacientes oncológicos deseaba esa opción en los cuidados del final de la vida. Entre los médicos de cuidados intensivos, oncología y cuidados paliativos, la oposición es marcada. Generalizar la respuesta de un grupo a la preferencia de un paciente concreto no sería fiable. ${K8('285')}</p>
  <p>En los datos de 2015 del programa de Oregón, iniciado en 1997, el 78% de los pacientes tenía más de 65 años y el 72% padecía cáncer. La proporción de asegurados superaba el 99,2%. El 92,2% estaba inscrito en un programa de cuidados paliativos para pacientes terminales. Se señaló que entre los solicitantes estaban más representadas las personas blancas, con un nivel educativo y económico relativamente alto. ${K8('285')}</p>
  <p>De las 1545 personas que recibieron una receta según el libro, el 36% nunca usó el fármaco y murió a causa de su enfermedad de base. Algunos vivieron más de lo esperado. Más del 92% señaló la pérdida de autonomía como motivo para participar en el programa. La idea de que la mera existencia de la opción podría evitar algunas muertes tempranas es una interpretación de un autor. Estos datos por sí solos no demuestran causalidad. ${K8('285–286')}</p>
  <h3>Separar la determinación de la muerte y la decisión de donar</h3>
  <p>A medida que mejoraron la ventilación mecánica y los medios de reanimación, observar el latido y la respiración dejó de bastar para responder en todos los casos a cuándo se produce la muerte. Los dos fundamentos que debatió el comité de Harvard son la pérdida irreversible de las funciones cardiorrespiratorias y la pérdida irreversible de todas las funciones del encéfalo, incluido el tronco encefálico. ${K8('286')}</p>
  <p>La propuesta de 1968 tenía dos motivos. Al determinar la muerte, poner fin al soporte con máquinas permite iniciar el duelo y destinar recursos a pacientes que puedan beneficiarse. Además, puede ser posible donar órganos antes de que la circulación se detenga. Como la declaración de muerte tiene también consecuencias en herencias, impuestos, funerales e investigaciones penales, se buscó una definición coherente entre estados. ${K8('286')}</p>
  <p>Para una familia puede ser difícil comprender que una persona cuyo tórax se mueve con el ventilador ha fallecido. Los familiares confían en el médico para recibir información veraz y honesta sobre la muerte de su ser querido. Haber cumplido los criterios neurológicos puede no disipar por sí solo la incertidumbre social. La impugnación de la declaración de muerte de Aden Hailu en Nevada es un ejemplo de esta dificultad. ${K8('286')}</p>
  <p>La fuente describe la evaluación clínica de la ausencia de función cortical y de reflejos del tronco encefálico una vez excluidos los factores de confusión reversibles, así como los estudios que pueden demostrar la ausencia completa de flujo sanguíneo cerebral. Confirmar la declaración de muerte encefálica y confirmar el consentimiento del paciente o de su representante para la donación son responsabilidades distintas. ${K8('286')}</p>
  <p>En la donación tras la parada circulatoria, el paciente desea tanto la retirada del soporte vital como la donación de órganos tras su muerte. Hablar de antemano de ambas decisiones da tiempo para obtener el consentimiento informado y puede acortar la isquemia del órgano. Sin embargo, un momento favorable para el receptor no justifica exponer al donante a un riesgo adicional antes de que se produzca la muerte. ${K8('286–287')}</p>
  <p>Las revisiones de 1997 y 2000 plantearon, además del tiempo entre la asistolia y la extracción de órganos, a quién beneficia el uso, antes de la muerte, de fármacos destinados solo a proteger el órgano. El deseo del paciente de donar sus órganos es valioso. Con todo, el equipo mantiene su responsabilidad hacia la persona que aún vive, con independencia de su condición de posible donante. ${K8(286)}</p>
  <p>Tras la asistolia, la pérdida rápida de la conciencia y la aparición de daño cerebral irreversible no se producen al mismo tiempo. Los tiempos de espera que comunican los distintos centros deben leerse en el contexto de esta incertidumbre. Al valorar una intervención previa a la muerte destinada solo a preservar el órgano, considere por separado la carga que supondrá para el donante. ${K8('286–287')}</p>
  <p>Incluso con criterios claros de muerte encefálica se han comunicado errores diagnósticos. En la donación tras la parada circulatoria, al haber menos consenso sobre criterios clínicos comunes, la preocupación por el error es mayor. La pérdida de confianza también puede reducir las donaciones futuras. El anestesiólogo puede contribuir a que su hospital desarrolle políticas éticas de donación. Asumir directamente un papel requiere experiencia en el final de la vida y dominio de las cuestiones éticas, médicas y jurídicas pertinentes. ${K8('287')}</p>
</section>

<section class="wrap blk ders-sec" id="kl41b-ret">
  <h2>Ética de la investigación, participación en ejecuciones y objeción de conciencia</h2>
  <p class="intro">En la investigación clínica, el bienestar de la persona prima siempre sobre el interés de la ciencia y de la sociedad; las organizaciones profesionales rechazan categóricamente la participación de los médicos en ejecuciones, mientras que la objeción de conciencia está limitada por los estándares profesionales establecidos. ${K8('287–289')}</p>



  <ul>
    <li><strong>Investigación en seres humanos:</strong> la investigación con sujetos humanos se rige por tres principios: respeto a la autonomía, beneficencia (beneficio) y justicia. ${K8(287)} En personas detenidas y hospitalizadas debe evitarse la coerción situacional (la presión de ser «voluntario» por miedo a que se resienta la atención); en los estudios de dolor y náuseas, cuando existe un tratamiento estándar eficaz se usan comparadores activos y analgesia de rescate rápida en lugar de placebo únicamente; al describir la práctica en EE. UU., Miller indica que en niños de 7 años o más se solicita el <em>asentimiento</em> adecuado a su edad. ${K8('287–288')}</li>
    <li><strong>Investigación con animales (3R):</strong> Russell y Burch (1959) consideraron el trato humanitario condición de una investigación de calidad; los investigadores se atienen a las <strong>tres R</strong>: <em>reemplazo</em> (buscar sustitutos no vivos), <em>reducción</em> (usar animales solo cuando es necesario) y <em>refinamiento</em> (reducir al mínimo el sufrimiento); con las normas de 1985, en EE. UU. los protocolos son supervisados por los IACUC (Comités Institucionales para el Cuidado y Uso de Animales). ${K8(288)}</li>
    <li><strong>Participación de médicos en ejecuciones:</strong> la AMA (1980) considera contraria a la ética cualquier forma de participación de los médicos en la pena de muerte (incluidas la ayuda directa o la supervisión); en 2010, el Consejo Americano de Anestesiología (ABA) fue la primera organización médica en anunciar que podía aplicar sanciones disciplinarias, incluida la revocación de la certificación o de la condición de diplomado, a los médicos que participen en la inyección letal (objeciones del libro: actuar en nombre del Estado, pendiente resbaladiza, desconexión moral). ${K8(288)}</li>
    <li><strong>Objeción de conciencia:</strong> la ASA, la BMA y el Hastings Center reconocen el derecho del clínico a retirarse de la atención cuando surge un conflicto grave con sus valores morales o religiosos personales (por ejemplo, aplicar una ONR, el aborto o el SMA); sin embargo, no es razonable objetar a estándares establecidos como el consentimiento informado. ${K8(289)} Mientras el Departamento de Salud y Servicios Humanos de EE. UU. (HHS 2018) elaboró normas que ampliaban la protección de la objeción de conciencia de los médicos, en Ontario un tribunal consideró que obligar a los médicos a realizar una «derivación efectiva» del paciente a otro facultativo, incluso para tratamientos legales a los que se oponen, es un límite legítimo y razonable a la libertad religiosa. ${K8(289)}</li>
  </ul>

  <h3>Valorar la voluntariedad en el consentimiento para la investigación</h3>
  <p>En la atención clínica, la intervención se justifica por el beneficio del paciente concreto. En la investigación, el conocimiento obtenido puede beneficiar a futuros pacientes sin que el participante reciba un beneficio directo. Ejemplos de ello son los estudios en voluntarios sanos y los estudios oncológicos de fase I, cuyo objetivo principal es evaluar la toxicidad. Crear en el paciente invitado al estudio la expectativa de recibir tratamiento desdibuja esta distinción. ${K8('287')}</p>
  <p>La expectativa del investigador de ascenso, prestigio o beneficio económico, y el interés de la institución o del patrocinador, pueden afectar a la responsabilidad de proteger al voluntario y a la interpretación imparcial de los resultados. Por ello, en la entrevista de consentimiento se explican, además de los beneficios y riesgos de la intervención, la posible comercialización, las relaciones económicas y los conflictos de intereses reales o percibidos. ${K8('287')}</p>
  <p>Tras la Segunda Guerra Mundial, los textos de Núremberg y Helsinki fijaron los límites de la investigación en seres humanos. Las observaciones citadas de Fox y Beecher mostraron que el hecho de que los investigadores conozcan los principios no demuestra que los cumplan siempre. La comisión creada en EE. UU. por la ley de 1974 sentó las bases de la estructura institucional que se extiende hasta la revisión de la investigación en seres humanos por un comité independiente. ${K8('287')}</p>
  <p>El respeto a la autonomía exige proteger además al participante cuyas decisiones están expuestas a la influencia de otros. El voluntario debe poder optar por no participar en absoluto y abandonar el estudio una vez iniciado sin sufrir penalización. Incluso sin amenazas explícitas, una persona detenida puede sentirse presionada si cree que sus condiciones de alojamiento dependen de su decisión. Lo mismo ocurre con una persona hospitalizada si cree que de ella depende la calidad de la atención que recibe. ${K8('287')}</p>
  <p>El pago es aceptable si no altera la libertad del voluntario de negarse. Una recompensa muy elevada puede animar a ocultar información de salud que causaría su exclusión. En ese caso se producen dos daños distintos. El participante asume más riesgo del previsto y el investigador extrae conclusiones de datos poco fiables. ${K8('287')}</p>
  <p>El principio de beneficencia exige, además de buena fe, un diseño científicamente sólido. La pregunta debe merecer el riesgo que asumirá el participante y el estudio debe realizarse conforme al protocolo aprobado. Además de los posibles daños físicos, se valoran los psíquicos, sociales, jurídicos y económicos. Los hallazgos se comunican sin demora y con exactitud. Ante la sospecha de daño al participante, se detiene el estudio. ${K8('287')}</p>
  <p>La justicia exige que un grupo no cargue con el peso del estudio y quede excluido del acceso a sus posibles beneficios. En la investigación anestésica, una obligación igual de concreta es no privar de un tratamiento eficaz. Si se conoce un tratamiento eficaz para el dolor o las náuseas, haga la comparación entre opciones eficaces. Proporcione analgesia de rescate o un antiemético cuando el paciente lo pida. ${K8('287')}</p>
  <p>Un niño puede ocultar su objeción ante la autoridad. En una enfermedad aguda, la presión por decidir rápido dificulta la comprensión. Por otra parte, excluir de la conversación a un niño capaz de decidir solo por su edad también vulnera su autonomía. Obtenga el asentimiento de forma que el niño lo comprenda. Algunos especialistas en ética defienden respetar la negativa del niño, sobre todo en investigaciones sin beneficio directo previsible. ${K8('287–288')}</p>
  <h3>Justificación y supervisión de la experimentación animal</h3>
  <p>En el enfoque de Russell y Burch, el trato humanitario al animal es también condición de una investigación de alta calidad. El dolor, el miedo o los cuidados deficientes dañan al animal. El beneficio científico esperado se valora junto con estos daños. Entre las responsabilidades del investigador está garantizar un alojamiento limpio y una atención veterinaria adecuada. ${K8('288')}</p>
  <p>En los dos extremos del debate sobre la experimentación animal hay supuestos distintos. En uno se sostiene que, como el progreso médico depende de los experimentos, las reservas morales están fuera de lugar. En el otro, se atribuye a someter a un animal a un experimento el mismo peso moral que a hacerlo con una persona. Miller señala que ninguno de estos dos puntos de vista basta por sí solo para explicar qué investigación es defendible. ${K8(288)}</p>
  <p>Además de que los animales pueden percibir el dolor, importa que puedan experimentar expectativa, miedo y placer. Muchos bioeticistas sostienen que esta conciencia da peso moral a los intereses del animal. El sufrimiento no aparece solo durante el experimento. La enfermedad, el miedo y las malas condiciones de alojamiento también aumentan la carga total de la investigación. Deben incluirse en la evaluación del protocolo. ${K8(288)}</p>
  <p>En EE. UU., a la ley de 1966 sobre el bienestar de los animales de laboratorio siguieron en 1985 normas que exigían crear comités. El comité supervisa las condiciones de alojamiento, revisa y aprueba los protocolos. Forma al investigador en anestesia, analgesia y eutanasia y establece relación con la sociedad. No deben permitirse experimentos de baja calidad o repetitivos que impongan una carga innecesaria al animal. ${K8('288')}</p>
  <p>Al preparar el protocolo se busca la posibilidad de responder a la pregunta sin recurrir a seres vivos. Si hay que usar animales, limitar su número y reducir el malestar a que se expondrá cada animal son obligaciones distintas. La responsabilidad de la comunidad científica no termina en revisar un solo experimento. También debe apoyar el desarrollo y el uso de métodos alternativos. ${K8('288')}</p>
  ${sekil('ret', 'Continuidad de la atención en la objeción de conciencia', K8('289'))}
  <h3>Papel profesional en la ejecución y límite de la objeción de conciencia</h3>
  <p>Quienes defienden la participación en ejecuciones sostienen que la habilidad del médico puede reducir el dolor. La objeción fundamental que trata Miller es que el médico, aparentando atender a la persona, actúa en realidad en nombre del Estado. Usar su autoridad con este fin puede erosionar la confianza de los pacientes en la profesión médica y conlleva además el riesgo de participar en la muerte de una persona inocente. ${K8('288')}</p>
  <p>Considerar a los anestesiólogos especialmente idóneos por sus habilidades para participar en ejecuciones confunde la competencia profesional con la aceptabilidad ética de una tarea. La fuente cita que, pese a que las organizaciones profesionales de EE. UU. rechazan la participación, en estudios algunos médicos declararon que podrían aceptar tal cometido. En este ejemplo divergen la postura profesional y la preferencia individual. ${K8(288)}</p>
  <p>Considerar suficiente por sí sola la justificación del beneficio social también puede debilitar el límite ético frente a la participación médica en la tortura y la coerción. Descargar toda la responsabilidad en el tribunal o en la ley oculta la parte del médico en su propio acto. En el proceso que el libro llama desconexión moral, se pierde de vista el valor del condenado como ser humano. ${K8('288')}</p>
  <p>La definición de participación de la AMA de 1980 abarca, además de los actos que causan directamente la muerte, ayudar a otro a hacerlo y supervisar el proceso. Esta postura no fijó sanciones directas. La declaración de la ABA de 2010 añadió a la valoración ética sanciones disciplinarias, incluida la revocación de la certificación para los anestesiólogos certificados por el consejo. ${K8('288')}</p>
  <p>Al valorar el fundamento de una objeción de conciencia se consideran, junto con las creencias personales del médico, los estándares éticos aceptados en la profesión. Eludir la obligación establecida de obtener el consentimiento y querer retirarse de una práctica sobre la que existe un debate ético legítimo tienen consecuencias distintas. La retirada debe valorarse también desde el punto de vista del acceso del paciente a la atención. ${K8('289')}</p>
  <p>Que las creencias personales prevalezcan sobre los valores del paciente puede suponer un obstáculo, en especial para mujeres, adolescentes y ancianos. Miller cita la objeción de la AMA en 2018 al intento de ampliar en EE. UU. el derecho a negarse a derivar. Un aspecto de la crítica es la diferencia entre el poder institucional del médico y la vulnerabilidad de un paciente asustado. ${K8('289')}</p>
  <p>En la sentencia de Ontario, el tribunal valoró esta misma tensión a través de la derivación. La obligación de garantizar al paciente el acceso a un tratamiento legal al que el médico se opone se aceptó como un límite razonable que puede imponerse a la libertad religiosa para evitar el daño y el acceso desigual. Los ejemplos de los dos países ilustran el debate histórico que trata el libro. ${K8('289')}</p>
</section>

<section class="wrap blk ders-sec" id="kl41b-p1">
  <h2>Part I · Práctica de MTF (preguntas múltiples de verdadero o falso)</h2>
  <p class="intro">3 preguntas de verdadero–falso de cinco ítems sobre instrucciones previas, ONR en quirófano, cuidados del final de la vida, DCIE, donación de órganos y objeción de conciencia.</p>
  <div data-viz="mtf" data-q="kl41b-1"></div>
  <div data-viz="mtf" data-q="kl41b-2"></div>
  <div data-viz="mtf" data-q="kl41b-3"></div>
</section>

<section class="wrap blk ders-sec" id="kl41b-p2">
  <h2>Part II · SOE 3 · Anestesia clínica</h2>
  <div class="card soe-soru">
    <h3>Pregunta inicial</h3>
    <p>Un paciente capaz de 74 años, con cáncer metastásico avanzado, una ONR permanente y además un desfibrilador automático implantable (DAI), va a someterse a una intervención paliativa por obstrucción intestinal. El cirujano afirma: «Durante la operación todas las ONR quedan anuladas automáticamente». Explique el manejo perioperatorio de la ONR y del DAI, así como la conducta que seguiría si un miembro del equipo quirúrgico declarara objeción de conciencia.</p>
  </div>
  <h3>Esquema de respuesta</h3>
  <ol class="iskelet">
    <li><strong>Error de la anulación automática de la ONR:</strong> las ONR no se suspenden automáticamente para la anestesia y la cirugía (según la fuente, alrededor del 60% de los anestesiólogos cree lo contrario); la ASA, el ACS, la AORN y la Joint Commission recomiendan una reevaluación obligatoria, y en el ejemplo de Nuevo México los cirujanos tuvieron que abandonar la práctica de exigir su anulación. ${K8('282–283')}</li>
    <li><strong>Conversación de cuatro pasos sobre la ONR:</strong> (1) se determinan los objetivos quirúrgicos y de reanimación del paciente, (2) se traza el límite entre la anestesia de rutina y la reanimación (intubación, fármacos vasoactivos, descarga de CC, compresiones torácicas), (3) se explican la supervivencia a la parada en quirófano (~25%) y los riesgos y beneficios, (4) se documenta el acuerdo; la ONR nunca justifica evitar la monitorización o los cuidados habituales. ${K8('282–283')}</li>
    <li><strong>Distinción en la desactivación del DAI:</strong> una ONR no se considera una solicitud automática de interrumpir la terapia del DAI; no obstante, si el paciente o su representante solicita la desactivación en relación con los objetivos del final de la vida o de la cirugía, es éticamente equivalente a apagar el ventilador y debe tratarse y documentarse por separado. ${K8('284–285')}</li>
    <li><strong>Comunicación en el equipo y objeción de conciencia:</strong> el acuerdo de reanimación se comparte con todo el equipo de quirófano; se permite de antemano la retirada de un miembro objetor de conciencia; los estándares establecidos (por ejemplo, el consentimiento informado) no pueden ser objeto de objeción. ${K8(283)} ${K8(289)}</li>
  </ol>
  <div class="note"><b>Dibuje/Explique.</b> Dibuje en un diagrama de flujo los 4 pasos de la reevaluación de la ONR antes de entrar en quirófano y los 3 posibles acuerdos finales (suspender la ONR / limitar la reanimación a las intervenciones aceptadas / mantener la ONR). ${K8('282–283')}</div>
  <div class="note plain"><b>Posibles preguntas adicionales.</b> El examinador puede plantear estas preguntas: (1) ¿Por qué no debe usarse un bloqueante neuromuscular durante la retirada del soporte vital? ${K8(284)} (2) ¿Cuál es el límite moral y jurídico entre el principio del doble efecto y la eutanasia? ${K8('284–285')} (3) ¿Cuál es la primera tarea del anestesiólogo antes de asumir los cuidados de un donante de órganos con muerte encefálica? ${K8('286–287')}</div>
</section>

<section class="wrap blk ders-sec" id="kl41b-ozet">
  <h2>Resumen</h2>
  <ul class="ozet">
    <li>El poder duradero para la atención sanitaria prevalece sobre los familiares, salvo el tutor judicial; el representante decide mediante el «juicio sustitutivo», que se basa en lo que querría el paciente y no en su propia opinión. ${K8(282)}</li>
    <li>Las ONR no se suspenden automáticamente en quirófano; mediante una conversación de reevaluación de 4 pasos se determinan y documentan los límites de la reanimación y se comparten con el equipo. ${K8('282–283')}</li>
    <li>El principio del doble efecto permite usar opioides/sedantes para aliviar el dolor aunque puedan acelerar la muerte como efecto secundario; en cambio, administrar BNM al retirar el soporte ventilatorio es absolutamente inaceptable porque enmascara el malestar. ${K8(284)}</li>
    <li>Desactivar el DAI o el marcapasos a petición del paciente capaz o de su representante no se diferencia éticamente de apagar el ventilador, pero la existencia de una ONR no es una solicitud automática de apagar el dispositivo. ${K8('284–285')}</li>
    <li>El anestesiólogo no debe asumir los cuidados del donante sin verificar el certificado de muerte encefálica; desde 2010, la ABA prevé sanciones, incluida la revocación de la certificación, para quienes participen en ejecuciones por inyección letal. La objeción de conciencia está limitada por los estándares profesionales establecidos. ${K8('286–289')}</li>
  </ul>
  <div data-viz="tamam" data-modul="klinik" data-bolum="41b"></div>
  <nav class="ders-gec" aria-label="Entre lecciones">
    <a href="#/dersler/klinik/41a">← Principios éticos en la atención anestésica, capacidad de decisión, consentimiento/rechazo informado y comunicación de errores médicos</a>
    <a href="#/dersler/klinik/41c">Siguiente: Trastornos neurocognitivos perioperatorios (TNP según la nomenclatura de 2018), diagnóstico con CAM, estrategias de protección y biomarcadores →</a>
  </nav>
</section>
`
  };

  function soru(no, kok, kaynak, onermeler) {
    return { no, kok, kaynak, kagit: 'Paper B · Anestesia clínica', onermeler };
  }

  VERI.sorular['kl41b-1'] = soru(
    1,
    '¿Cuáles de las siguientes afirmaciones sobre las instrucciones previas, los representantes en la toma de decisiones y el manejo de la ONR en quirófano son verdaderas?',
    'K8 C1 B8 · Instrucciones previas, representante y ONR',
    [
      {
        t: 'Un poder duradero otorgado para decisiones de atención sanitaria prevalece sobre la autoridad decisoria de los familiares, salvo un tutor nombrado por el tribunal.',
        d: true,
        n: 'Verdadero. El representante designado mediante un poder duradero sustituye a los demás familiares, salvo al tutor judicial [[K8 C1 s. 282]].'
      },
      {
        t: 'Los procedimientos que restringen libertades específicas, como la esterilización y la terapia electroconvulsiva, pueden realizarse con el solo consentimiento del representante, sin revisión judicial.',
        d: false,
        n: 'Falso. Estos procedimientos, de gran significado cultural o históricamente susceptibles de abuso, no deben ser aprobados por el representante y requieren revisión judicial [[K8 C1 s. 282]].'
      },
      {
        t: 'Las guías de la ASA y de la Joint Commission recomiendan suspender automáticamente durante la anestesia todas las ONR previas a la cirugía.',
        d: false,
        n: 'Falso. Todas las guías principales (ASA, ACS, AORN, Joint Commission) recomiendan la reevaluación perioperatoria en lugar de la suspensión automática [[K8 C1 s. 282]].'
      },
      {
        t: 'Que el paciente tenga una ONR obliga a evitar durante la cirugía medidas útiles de monitorización o de atención, como la colocación de un catéter de arteria pulmonar.',
        d: false,
        n: 'Falso. La ONR nunca es una excusa para «no atender» al paciente; renunciar a la reanimación no significa evitar otras intervenciones útiles [[K8 C1 s. 283]].'
      },
      {
        t: 'Se espera que los representantes actúen mediante el «juicio sustitutivo», según lo que elegiría el paciente si pudiera decidir, y no según sus preferencias personales.',
        d: true,
        n: 'Verdadero. Al aplicar el principio del juicio sustitutivo, los representantes intentan reflejar lo que querría el paciente [[K8 C1 s. 282]].'
      }
    ]
  );

  VERI.sorular['kl41b-2'] = soru(
    2,
    '¿Cuáles de las siguientes afirmaciones sobre los cuidados del final de la vida, el principio del doble efecto, el uso de BNM y la desactivación de los DCIE son verdaderas?',
    'K8 C1 B8 · Final de la vida y DCIE',
    [
      {
        t: 'Al retirar el soporte ventilatorio, es apropiado administrar un bloqueante neuromuscular para ocultar los movimientos respiratorios molestos del paciente y tranquilizar a la familia.',
        d: false,
        n: 'Falso. Los BNM no tienen efecto analgésico ni sedante; como enmascaran los signos de malestar e impiden aliviar el dolor, no se inician al retirar el soporte vital y, salvo circunstancias excepcionales, no se mantienen [[K8 C1 s. 284]].'
      },
      {
        t: 'Según el principio del doble efecto, administrar opioides a dosis altas para aliviar el dolor y la disnea en un paciente moribundo es ético y legal, aunque tenga el efecto secundario de acelerar la muerte.',
        d: true,
        n: 'Verdadero. Si el fin es aliviar el dolor, el riesgo secundario de acelerar la muerte se considera ético y legalmente aceptable; en cambio, administrar fármacos con la intención explícita de acelerar la muerte es eutanasia [[K8 C1 s. 284]].'
      },
      {
        t: 'La presencia de una ONR en un paciente equivale a una solicitud automática de desactivar el desfibrilador automático implantable (DAI).',
        d: false,
        n: 'Falso. La existencia de una ONR no se considera una solicitud automática de suspender el tratamiento que administra el dispositivo; la desactivación del DAI debe tratarse aparte con el paciente capaz o su representante y contar con su consentimiento [[K8 C1 s. 285]].'
      },
      {
        t: 'Cuando lo solicita el paciente capaz o su representante, la diferencia ética entre desactivar un marcapasos o un DAI implantado y apagar el ventilador es mínima.',
        d: true,
        n: 'Verdadero. Ambos actos ponen fin a tratamientos artificiales que el paciente ya no desea y deben manejarse con medidas de confort [[K8 C1 s. 285]].'
      },
      {
        t: 'En el suicidio médicamente asistido (SMA) el propio paciente se administra el fármaco, mientras que en la eutanasia lo administra una persona distinta del paciente.',
        d: true,
        n: 'Verdadero. En el SMA, el paciente recibe el fármaco o la receta a petición propia y se administra el medicamento. En la eutanasia, otra persona administra el fármaco para causar la muerte del paciente [[K8 C1 s. 285]].'
      }
    ]
  );

  VERI.sorular['kl41b-3'] = soru(
    3,
    '¿Cuáles de las siguientes afirmaciones sobre la ética de la donación de órganos, la ética de la investigación, las ejecuciones y la objeción de conciencia son verdaderas?',
    'K8 C1 B8 · Donación de órganos, investigación y objeción de conciencia',
    [
      {
        t: 'Antes de asumir los cuidados de un donante de órganos con muerte encefálica, el anestesiólogo debe revisar la declaración de muerte encefálica y los criterios en que se basa.',
        d: true,
        n: 'Verdadero. Si existe alguna contradicción en el diagnóstico, la donación de órganos debe aplazarse hasta resolver las dudas [[K8 C1 s. 286]].'
      },
      {
        t: 'En la investigación con animales, las «tres R» corresponden a reemplazo, reducción y refinamiento.',
        d: true,
        n: 'Verdadero. Las tres R implican usar animales solo cuando es necesario, reducir al mínimo el sufrimiento y buscar sustitutos no vivos [[K8 C1 s. 288]].'
      },
      {
        t: 'El Consejo Americano de Anestesiología (ABA) ha comunicado sanciones disciplinarias, incluida la revocación de la condición de diplomado, para los anestesiólogos certificados por el consejo que participen en ejecuciones por inyección letal.',
        d: true,
        n: 'Verdadero. En 2010, la ABA fue la primera organización médica en considerar contraria a la ética la participación en ejecuciones y en prever sanciones disciplinarias, incluida la revocación de la condición de diplomado [[K8 C1 s. 288]].'
      },
      {
        t: 'En la práctica de EE. UU. citada por Miller, al incluir en una investigación a un niño de 7 años o más basta por sí solo el permiso de los progenitores.',
        d: false,
        n: 'Falso. Al describir la práctica de EE. UU., Miller indica que, además del permiso del representante legal, se busca el asentimiento del niño a partir de los 7 años [[K8 C1 s. 287–288]].'
      },
      {
        t: 'El derecho del médico a la objeción de conciencia es ilimitado y puede usarse también para rechazar estándares profesionales establecidos, como obtener el consentimiento informado del paciente.',
        d: false,
        n: 'Falso. Las objeciones a estándares establecidos como el consentimiento informado no son razonables; en cambio, las objeciones sobre cuestiones controvertidas como el aborto o el SMA pueden serlo [[K8 C1 s. 289]].'
      }
    ]
  );
})();
