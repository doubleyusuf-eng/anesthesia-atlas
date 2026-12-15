VERI.sorular = VERI.sorular || {};
VERI.sorular['kl23a-1'] = {
  no: 1, kok: 'Selección del paciente y complicaciones', kagit: 'Paper B · Anestesia clínica', kaynak: '[[K7 s. 1863–1865]]',
  onermeler: [
    { t: 'La infección local en el punto de entrada es una contraindicación absoluta.', d: false, n: 'La contraindicación es relativa, porque la aguja puede arrastrar la infección desde el punto de entrada a planos profundos. [[K7 s. 1864]]' },
    { t: 'En el bloqueo del plexo lumbar por vía posterior, la proximidad al espacio retroperitoneal es importante por el riesgo de hemorragia.', d: true, n: 'En el paciente que toma anticoagulantes, esta proximidad entra en la valoración beneficio–riesgo. [[K7 s. 1864]]' },
    { t: 'Una pérdida motora persistente puede requerir consulta con neurología y un estudio de conducción nerviosa.', d: true, n: 'La pérdida motora persistente, la pérdida total de la sensibilidad y el dolor intenso sugieren una evaluación más profunda. [[K7 s. 1865]]' },
    { t: 'En el colapso debido a la toxicidad sistémica de los anestésicos locales, la lidocaína es el antiarrítmico de elección.', d: false, n: 'En esta situación se evita la lidocaína como antiarrítmico. [[K7 s. 1865]]' },
    { t: 'Cuanto más tiempo se usa el catéter, menor es la colonización bacteriana.', d: false, n: 'La colonización aumenta con el tiempo; es necesario un seguimiento clínico por el riesgo de infección. [[K7 s. 1864]]' }
  ]
};

VERI.sorular['kl23a-2'] = {
  no: 2, kok: 'Visualización del nervio y de la aguja', kagit: 'Paper B · Anestesia clínica', kaynak: '[[K7 s. 1867–1870]]',
  onermeler: [
    { t: 'Una respuesta motora con menos de 0,2 mA no demuestra la posición intraneural.', d: true, n: 'Hay pocas pruebas que respalden este límite propuesto como criterio diagnóstico definitivo. [[K7 s. 1868]]' },
    { t: 'La parestesia durante la inyección sugiere que la punta de la aguja puede estar dentro del nervio.', d: true, n: 'Si aparece una parestesia, hay que cambiar la dirección de la aguja; si surge durante la inyección, es una advertencia de posición intraneural. [[K7 s. 1867]]' },
    { t: 'La penetración en los tejidos de una sonda de frecuencia alta es mayor que la de una sonda de frecuencia baja.', d: false, n: 'La frecuencia alta aumenta la resolución, pero reduce la penetración. [[K7 s. 1869]]' },
    { t: 'El nervio periférico visualizado en eje corto puede tener aspecto de panal de abeja.', d: true, n: 'El panal de abeja es el patrón característico del corte transversal del nervio. [[K7 s. 1869]]' },
    { t: 'El abordaje en plano permite seguir el cuerpo de la aguja.', d: true, n: 'La aguja avanza paralela al plano de las ondas sonoras. [[K7 s. 1869–1870]]' }
  ]
};

VERI.sorular['kl23a-3'] = {
  no: 3, kok: 'Bloqueo continuo y planos fasciales', kagit: 'Paper B · Anestesia clínica', kaynak: '[[K7 s. 1871–1874]]',
  onermeler: [
    { t: 'El efecto de la perfusión perineural lo determina solo la concentración, con independencia de la dosis total.', d: false, n: 'Las pruebas sugieren que la masa total de fármaco es lo que determina el efecto del bloqueo. [[K7 s. 1871]]' },
    { t: 'El anestésico local perineural puede administrarse en bolos controlados por el paciente.', d: true, n: 'Los bolos pueden usarse solos o junto con una perfusión basal. [[K7 s. 1871]]' },
    { t: 'Una perfusión perineural que afecta al nervio femoral aumenta el riesgo de caídas.', d: true, n: 'Se desconocen la magnitud del aumento del riesgo y la pérdida de función que lo causa. [[K7 s. 1873]]' },
    { t: 'El bloqueo de plano fascial bloquea un nervio concreto de forma más fiable que la inyección perineural directa.', d: false, n: 'Como no se dirige directamente a un nervio concreto, la probabilidad de bloquearlo es menor. [[K7 s. 1874]]' },
    { t: 'Una sola inyección en un plano fascial puede afectar a varios dermatomas.', d: true, n: 'El anestésico local puede extenderse a varios nervios del mismo plano. [[K7 s. 1874]]' }
  ]
};

SAYFALAR['dersler/klinik/23a'] = {
  grup: 'dersler', eyebrow: 'Clínica · Capítulo 23 · Lección 23a',
  baslik: 'Bloqueos nerviosos periféricos: principios, ecografía, catéteres y planos fasciales',
  lede: 'Al elegir un bloqueo hay que valorar conjuntamente el campo quirúrgico, la duración esperada del dolor y los riesgos propios del paciente. [[K7 s. 1863–1865]]',
  html: `
<nav class="wrap ders-nav" aria-label="En esta lección">
<button type="button" data-scroll="kl23a-secim"><span>01</span>Selección del paciente</button>
<button type="button" data-scroll="kl23a-harita"><span>02</span>Cobertura regional</button>
<button type="button" data-scroll="kl23a-risk"><span>03</span>Riesgo y preparación</button>
<button type="button" data-scroll="kl23a-teknik"><span>04</span>Localizar el nervio</button>
<button type="button" data-scroll="kl23a-ultrason"><span>05</span>Ecografía</button>
<button type="button" data-scroll="kl23a-kateter"><span>06</span>Bloqueo continuo</button>
<button type="button" data-scroll="kl23a-fasya"><span>07</span>Plano fascial</button>
<button type="button" data-scroll="kl23a-p1"><span>08</span>Part I</button>
<button type="button" data-scroll="kl23a-p2"><span>09</span>Part II</button>
<button type="button" data-scroll="kl23a-ozet"><span>10</span>Resumen</button>
</nav>
<section class="wrap blk ders-sec" id="kl23a-secim">
<h2>¿Qué problema debe resolver el bloqueo?</h2>
<p class="intro">Tras la anamnesis y la exploración física, valore el riesgo que supone la anestesia general para el paciente junto con el beneficio esperado del bloqueo. [[K7 s. 1863]]</p>
<div class="viz"><div class="viz-head">Equilibrio riesgo–beneficio y duración esperada del dolor</div><div data-viz="kl23a_secim">
<p><b>Balanza y línea de tiempo.</b> Las comorbilidades, la intolerancia a los opioides y el dolor prolongado se añaden al platillo del beneficio de la técnica regional; si el dolor va a durar más que el efecto de una sola inyección, se considera la perfusión perineural. [[K7 s. 1863]] [[K7 s. 1873]]</p>
</div><p class="viz-cap" aria-live="polite">Seleccione la característica del paciente para ver la relación entre el problema y el beneficio esperado. [[K7 s. 1863]]</p></div>
<p>Aunque las relaciones anatómicas siguen siendo las mismas, las formas de localizar el nervio han cambiado: al abordaje de Winnie, basado en buscar parestesias, le siguieron la neuroestimulación y después la guía ecográfica. [[K7 s. 1863]] Hoy el plan de anestesia regional abarca, además de lo que se necesita durante la operación, el tratamiento del dolor de los días siguientes y la recuperación del paciente. [[K7 s. 1860]] [[K7 s. 1863]]</p>
<h3>Beneficio esperado para el paciente</h3>
<ul><li><b>La carga de la anestesia general.</b> Si la anestesia general supone un mayor riesgo para un paciente con varias comorbilidades, el equilibrio beneficio–riesgo suele inclinarse a favor de la técnica regional. [[K7 s. 1863]] La analgesia potente puede acompañarse de menor respuesta al estrés, menor consumo de analgésicos sistémicos y menor necesidad de anestesia general. [[K7 s. 1863]]</li>
<li><b>Distinga tolerancia e intolerancia a los opioides.</b> El paciente con apnea obstructiva del sueño o con alto riesgo de náuseas puede beneficiarse de necesitar menos opioides para la misma analgesia. [[K7 s. 1863]] En quien tiene tolerancia a los opioides o dolor crónico, o en quien se espera dolor posoperatorio prolongado, el bloqueo periférico continuo (perfusión perineural) puede proporcionar la mejor analgesia. [[K7 s. 1863]]</li>
<li><b>Periodo de recuperación.</b> La analgesia regional puede reducir los efectos adversos de los opioides y acelerar la recuperación; también es posible que reduzca el desarrollo de dolor posoperatorio crónico. [[K7 s. 1860]] [[K7 s. 1863]]</li></ul>
<h3>¿Qué aspectos se comentan con el equipo quirúrgico?</h3>
<p>Relacione la intervención prevista con la anatomía regional: pregunte de antemano dónde se colocará el torniquete, de dónde se tomará el autoinjerto de piel o de hueso y cuál es la duración estimada de la operación. [[K7 s. 1863]] Al decidir entre inyección única y bloqueo continuo, valore conjuntamente la intensidad esperada del dolor, cuánto durará y la evolución prevista de la recuperación. [[K7 s. 1863]]</p>
</section>

<section class="wrap blk ders-sec" id="kl23a-harita">
<h2>¿Dónde queda el campo quirúrgico respecto al bloqueo?</h2>
<p class="intro">Al elegir el punto de inyección, determine qué parte del campo operatorio quedará anestesiada y qué nervio puede quedar fuera de esa zona. [[K7 s. 1860–1862]]</p>
<div class="viz"><div class="viz-head">Nivel del bloqueo: ¿qué rama se bloquea y cuál se respeta?</div><div data-viz="kl23a_harita">
<p><b>Árbol nervioso del plexo braquial y de la extremidad inferior.</b> Puntos de inyección interescalénico, a nivel de los fascículos y axilar, y bloqueos ciático poplíteo y safeno; ramas bloqueadas y respetadas. [[K7 s. 1860–1862]]</p>
</div><p class="viz-cap" aria-live="polite">Seleccione una región y observe el área que cubre el bloqueo y el nervio complementario. [[K7 s. 1860–1862]]</p></div>
<div class="viz"><div class="viz-head">Niveles anatómicos de bloqueo en las extremidades superior e inferior</div><div data-viz="kl23a_haritaResim">
<p><b>Plexo braquial y nervios de la extremidad inferior.</b> Niveles interescalénico, supraclavicular, infraclavicular, axilar y poplíteo–safeno. [[K7 s. 1860–1862]]</p>
</div><p class="viz-cap" aria-live="polite">Alterne entre las vistas de las extremidades superior e inferior para examinar los niveles de bloqueo. [[K7 s. 1860–1862]]</p></div>
<h3>Extremidad superior</h3>
<p>Entre los <a href="#/dersler/klinik/23b">bloqueos del plexo braquial</a>, para el hombro y el húmero proximal puede elegirse el interescalénico, y para la cirugía distal a la mitad del húmero el abordaje supraclavicular, infraclavicular o axilar. [[K7 s. 1860]] Un bloqueo interescalénico exitoso casi siempre afecta también al nervio frénico del mismo lado; son especialmente importantes la enfermedad pulmonar grave y la parálisis frénica contralateral. [[K7 s. 1860–1861]] El bloqueo interescalénico bilateral está contraindicado. [[K7 s. 1861]]</p>
<p>El bloqueo a nivel de los fascículos proporciona una potente anestesia quirúrgica en el codo y por debajo de él; el brazo y el hombro quedan fuera de la cobertura. [[K7 s. 1861]] Como en los demás abordajes del plexo braquial, se respeta el nervio intercostobraquial (dermatoma T2). [[K7 s. 1861]] En el abordaje axilar suelen respetarse los nervios axilar, musculocutáneo y cutáneo braquial medial, porque se separan proximalmente al punto de inyección. [[K7 s. 1861]] Para anestesiar la cara lateral del antebrazo puede bloquearse aparte el nervio musculocutáneo. [[K7 s. 1861]]</p>
<p>En un campo quirúrgico limitado, o para completar un bloqueo incompleto del plexo, <a href="#/dersler/klinik/23c">un único nervio terminal</a> puede bloquearse a lo largo de su trayecto. [[K7 s. 1861]] En una cirugía de la extremidad que dure unos 45–60 minutos, la anestesia regional intravenosa (bloqueo de Bier) puede proporcionar una anestesia quirúrgica densa. [[K7 s. 1861]]</p>
<h3>Extremidad inferior</h3>
<ul><li>El <a href="#/dersler/klinik/23d">bloqueo femoral</a> rara vez basta por sí solo para la anestesia quirúrgica; se usa con frecuencia como analgesia tras operaciones de cadera, muslo, rodilla y tobillo. [[K7 s. 1861]]</li>
<li>El primer día tras una artroplastia total de rodilla, quienes tienen un <a href="#/dersler/klinik/23e">catéter para perfusión continua en el canal de los aductores</a> pueden caminar más lejos; la debilidad muscular limita la marcha en el grupo con bloqueo femoral y el dolor la limita en el grupo sin bloqueo. [[K7 s. 1861]]</li>
<li>El <a href="#/dersler/klinik/23f">nervio ciático</a> puede bloquearse a lo largo de su trayecto; el campo quirúrgico puede ser la cara posterior del muslo, la rodilla, la pierna, el tobillo o el pie. [[K7 s. 1861]] El abordaje poplíteo cubre el pie y el tobillo y respeta la mayor parte de los músculos isquiotibiales; poder levantar el pie con la flexión de la rodilla facilita la marcha. [[K7 s. 1862]]</li>
<li>Con cualquier abordaje ciático se conserva la sensibilidad que aporta el nervio safeno a la cara medial de la pierna y del tobillo; añadir un bloqueo safeno o femoral completa la anestesia por debajo de la rodilla. [[K7 s. 1862]] Anestesiar todo el pie exige realizar inyecciones alrededor de los cinco nervios del tobillo; los puntos de entrada pueden combinarse y, en una cirugía limitada, puede no ser necesario bloquear los cinco. [[K7 s. 1862]]</li></ul>
<h3>Cuello y tronco</h3>
<p>El <a href="#/dersler/klinik/23g">bloqueo del plexo cervical superficial</a> se dirige a las ramas cutáneas, mientras que el abordaje profundo se dirige a las raíces C2–C4 a su salida de los agujeros vertebrales. [[K7 s. 1862]] En los estudios aleatorizados no se ha demostrado diferencia en la calidad de la anestesia quirúrgica; con ambos abordajes puede aparecer parálisis del hemidiafragma. [[K7 s. 1862]]</p>
<p>Para una misma dosis, la mayor concentración sanguínea de anestésico local se observa tras el bloqueo intercostal; si se van a bloquear varios niveles, hay que tener en cuenta el riesgo de toxicidad sistémica. [[K7 s. 1862]] El espacio paravertebral torácico está limitado por detrás por el ligamento costotransverso superior, anterolateralmente por la pleura parietal, medialmente por las vértebras y los agujeros intervertebrales, y por arriba y por abajo por las cabezas de las costillas. [[K7 s. 1862]]</p>
<p>El <a href="#/dersler/klinik/23h">bloqueo del plano del transverso del abdomen (TAP)</a> se dirige a los nervios subcostal (T12), ilioinguinal (L1) e iliohipogástrico (L1) y anestesia la región abdominal inferior del mismo lado, por debajo del ombligo. [[K7 s. 1862]]</p>
</section>

<section class="wrap blk ders-sec" id="kl23a-risk">
<h2>¿Qué hallazgo cambia el plan?</h2>
<p class="intro">La colaboración del paciente, las condiciones en el punto de entrada y la reserva neurológica o respiratoria modifican el riesgo del mismo bloqueo en distintos pacientes. [[K7 s. 1864–1865]]</p>
<table class="tbl"><thead><tr><th>Hallazgo tras el bloqueo</th><th>Actitud</th></tr></thead><tbody>
<tr><td>Parestesia leve, disminución de la sensibilidad referida por el paciente</td><td>Información y seguimiento a intervalos; la mayoría se resuelve espontáneamente. [[K7 s. 1864–1865]]</td></tr>
<tr><td>Pérdida motora persistente, ausencia de sensibilidad, dolor intenso</td><td>Consulta con el equipo quirúrgico; valoración neurológica y estudio de conducción nerviosa. [[K7 s. 1865]]</td></tr>
</tbody></table>
<div class="viz"><div class="viz-head">Posibles mecanismos de lesión nerviosa</div><div data-viz="kl23a_risk">
<p><b>Corte en eje corto y en eje largo.</b> Isquemia local por presión de inyección elevada o por vasoconstrictor, efecto neurotóxico del anestésico local y traumatismo directo. [[K7 s. 1864]]</p>
</div><p class="viz-cap" aria-live="polite">Compare las pautas de actuación ante un cambio sensitivo leve, una pérdida motora persistente y un colapso circulatorio. [[K7 s. 1864–1865]]</p></div>
<ul><li><b>Paciente que no puede permanecer inmóvil.</b> Comprender el procedimiento y colaborar es importante para la seguridad; en niños y en algunos pacientes con discapacidad del desarrollo, demencia o trastornos del movimiento, el riesgo de la intervención puede aumentar. [[K7 s. 1864]] Sopese el riesgo de realizar el bloqueo bajo sedación profunda o anestesia general frente al beneficio esperado. [[K7 s. 1864]]</li>
<li><b>Hemorragia.</b> Los trastornos de la coagulación y el tratamiento anticoagulante aumentan el riesgo de hematoma local o hemorragia. [[K7 s. 1864]] En el abordaje posterior del plexo lumbar importa especialmente la proximidad al espacio retroperitoneal, y en el abordaje paravertebral, la proximidad al neuroeje. [[K7 s. 1864]]</li>
<li><b>Pleura y diafragma.</b> En los bloqueos paravertebral, intercostal y supraclavicular puede producirse neumotórax. [[K7 s. 1864]] En la alteración respiratoria grave o en la parálisis diafragmática unilateral, el bloqueo frénico por un bloqueo interescalénico o del plexo cervical en el lado funcionante puede tener consecuencias graves. [[K7 s. 1865]]</li>
<li><b>Infección.</b> Una aguja que avanza desde un punto de entrada infectado podría, en teoría, arrastrar el germen hasta el nervio y los tejidos circundantes; la infección local es una contraindicación relativa. [[K7 s. 1864]] Un catéter permanente puede ser un foco de infección; se desconoce el riesgo en el paciente con infección sistémica. [[K7 s. 1864]]</li></ul>
<h3>Interpretar el hallazgo neurológico</h3>
<p>La neuropatía periférica o una lesión nerviosa previa pueden aumentar la probabilidad de pérdida sensitiva y motora prolongada o permanente. [[K7 s. 1864]] Las molestias neuropáticas persistentes son más frecuentes tras los bloqueos del plexo braquial y de la extremidad superior distal que tras los de la extremidad inferior o del tronco. [[K7 s. 1864]]</p>
<p>El mecanismo no está establecido; la isquemia local por presión de inyección elevada o por vasoconstrictor, el efecto neurotóxico del anestésico local y el traumatismo nervioso directo son explicaciones posibles. [[K7 s. 1864]] La parestesia leve y la disminución de la sensibilidad referida por el paciente suelen resolverse espontáneamente; informe al paciente y vigílelo a intervalos. [[K7 s. 1864–1865]] Ante una pérdida motora persistente, la pérdida total de la sensibilidad o un dolor intenso, considere, en consulta con el equipo quirúrgico, una valoración neurológica y un estudio de conducción nerviosa. [[K7 s. 1865]]</p>
<h3>Toxicidad sistémica y colapso circulatorio</h3>
<div class="viz"><div class="viz-head">Del reconocimiento de la toxicidad al colapso refractario</div>
<div data-viz="kl23a_kollaps">
<p><b>Diagnóstico · Convulsión o colapso → Reconozca la toxicidad sistémica.</b> La inyección intravascular del anestésico local o su absorción desde los tejidos perivasculares pueden provocar convulsiones o colapso circulatorio. [[K7 s. 1865]] Inicie de inmediato las medidas de soporte. [[K7 s. 1865]]</p>
<p><b>Soporte · Colapso circulatorio → Ayuda y reanimación.</b> En el colapso cardiovascular, pida ayuda e inicie la reanimación cardiopulmonar. [[K7 s. 1865]]</p>
<p><b>Elección de fármacos · Dosis reducidas de adrenalina → Emulsión lipídica intravenosa.</b> Administre la adrenalina de forma gradual en dosis reducidas e infunda emulsión lipídica intravenosa. [[K7 s. 1865]]</p>
<p><b>Fármacos que deben evitarse · Lidocaína como antiarrítmico → Betabloqueantes, bloqueadores de los canales de calcio, vasopresina.</b> Evite usar lidocaína como antiarrítmico, así como betabloqueantes, bloqueadores de los canales de calcio y vasopresina. [[K7 s. 1865]]</p>
<p><b>Colapso refractario · Fracasan las demás medidas → Preparación para la circulación extracorpórea.</b> Si el colapso persiste a pesar de las demás intervenciones, prepárese para la circulación extracorpórea. [[K7 s. 1865]]</p>
</div><p class="viz-cap" aria-live="polite">Observe las elecciones farmacológicas de la reanimación en el colapso y el paso siguiente si no hay respuesta. [[K7 s. 1865]]</p></div>
<p>La inyección intravascular o la absorción desde los tejidos perivasculares pueden causar <a href="#/dersler/farmakoloji/11a">toxicidad sistémica por anestésico local</a>; cuando aparecen convulsiones y colapso cardiovascular, el soporte se inicia de inmediato. [[K7 s. 1865]] En el colapso, pida ayuda, inicie la reanimación cardiopulmonar, administre dosis reducidas de adrenalina de forma escalonada y aplique una emulsión lipídica por vía intravenosa; si fracasan las demás medidas, prepárese para la circulación extracorpórea. [[K7 s. 1865]]</p>
<p>Recuerde las elecciones farmacológicas que se apartan del soporte vital avanzado estándar: evite la lidocaína como antiarrítmico, así como los betabloqueantes, los bloqueadores de los canales de calcio y la vasopresina. [[K7 s. 1865]]</p>
<h3>Antes de que la aguja toque la piel</h3>
<ul><li><b>Fármaco.</b> Al elegir el <a href="#/dersler/farmakoloji/11b">anestésico local</a>, determine la rapidez de inicio deseada, la duración del efecto y el equilibrio entre bloqueo sensitivo y motor; tenga en cuenta la toxicidad sistémica y los riesgos propios de la región. [[K7 s. 1865]]</li>
<li><b>Entorno.</b> Los monitores de anestesia estándar, el oxígeno suplementario, los fármacos de reanimación y el equipo deben estar al alcance inmediato. [[K7 s. 1860]] [[K7 s. 1866]] Monitorice con pulsioximetría, presión arterial no invasiva y ECG; también debe ser posible medir el dióxido de carbono al final de la espiración y la fracción inspirada de oxígeno. [[K7 s. 1866]]</li>
<li><b>Paciente y operador.</b> La posición debe resultar cómoda al paciente y ergonómica para el operador. [[K7 s. 1866]] Para reducir la ansiedad y la incomodidad puede considerarse la premedicación intravenosa; la benzodiacepina y el opioide de acción corta de uso habitual se titulan de modo que se conserve la respuesta del paciente al estímulo verbal. [[K7 s. 1866]] Durante todo el procedimiento se aplica técnica estéril. [[K7 s. 1866]]</li></ul>
</section>

<section class="wrap blk ders-sec" id="kl23a-teknik">
<h2>Bloqueo de campo, parestesia y respuesta motora</h2>
<p class="intro">En el bloqueo de campo la diana son las ramas cutáneas terminales; en la neuroestimulación, la proximidad de la punta de la aguja al nervio motor se valora por la respuesta muscular obtenida. [[K7 s. 1866]] [[K7 s. 1868]]</p>
<div class="viz"><div class="viz-head">Circuito del neuroestimulador y corriente de respuesta motora</div><div data-viz="kl23a_uyari">
<p><b>Estimulador, aguja aislada y electrodo de retorno.</b> 0–5 mA, generalmente a 1 o 2 Hz; la mayoría de los operadores inyectan al obtener respuesta motora con 0,2–0,5 mA. [[K7 s. 1868]]</p>
</div><p class="viz-cap" aria-live="polite">Seleccione la corriente a la que se obtiene la respuesta motora y examine qué conclusión puede extraerse de ese hallazgo. [[K7 s. 1868]]</p></div>
<h3>¿Qué zona cubre el bloqueo de campo?</h3>
<p>Los cirujanos pueden inyectar anestésico local en el territorio de distribución de los nervios cutáneos terminales para reducir el dolor de la incisión; en intervenciones pequeñas y superficiales, el bloqueo de campo puede usarse solo o como complemento de otra técnica. [[K7 s. 1866]]</p>
<ul><li>En una intervención de cuello u hombro pueden dirigirse a las ramas cutáneas del plexo cervical superficial. [[K7 s. 1866]]</li><li>En una intervención en la cara interna del brazo, proximal al codo, el bloqueo del plexo braquial puede completarse con un bloqueo de campo intercostobraquial. [[K7 s. 1866–1867]]</li><li>Como parte del bloqueo del tobillo pueden dirigirse a los nervios subcutáneos que inervan el pie y el tobillo. [[K7 s. 1866]]</li></ul>
<p>El bloqueo de campo puede no ser deseable si el líquido inyectado oculta o deforma la anatomía quirúrgica; la acidosis tisular causada por la infección también puede impedir el efecto del anestésico local. [[K7 s. 1866]]</p>
<h3>Cuando aparece parestesia</h3>
<p>Antes, la aguja se hacía avanzar hacia el nervio o el plexo guiándose por referencias de superficie y relaciones anatómicas; el contacto con un nervio sensitivo producía una sensación anómala en su territorio de distribución. [[K7 s. 1867]] Hoy rara vez se enseña la búsqueda de parestesias para localizar el nervio; si se siente una parestesia, se cambia la dirección de la aguja. [[K7 s. 1867]] La parestesia que aparece durante la inyección indica que la punta de la aguja podría estar dentro del nervio. [[K7 s. 1867]]</p>
<h3>Circuito del estimulador e inyección</h3>
<p>El estimulador alimentado por pilas suministra una corriente de 0–5 mA a través de un cable conectado al pabellón de la aguja; la frecuencia de estimulación suele ser de 1 o 2 Hz. [[K7 s. 1868]] El aislamiento de la aguja concentra la corriente en la punta, y el electrodo de retorno colocado en el paciente cierra el circuito. [[K7 s. 1868]] Cerca de un nervio motor se observa la contracción propia de ese nervio. [[K7 s. 1868]]</p>
<p>Para obtener la contracción, la aguja suele dirigirse hasta lograr respuesta con menos de 0,5 mA; hay pruebas limitadas de que este valor sea válido en todos los bloqueos. [[K7 s. 1868]] De modo similar, no puede afirmarse que una respuesta con menos de 0,2 mA demuestre con certeza la posición intraneural. [[K7 s. 1868]] En la práctica, la mayoría de los clínicos inyectan cuando obtienen respuesta motora con 0,2–0,5 mA. [[K7 s. 1868]] En el adulto, en la mayoría de los bloqueos realizados con esta técnica se administran 30–40 mL de anestésico local en total, en dosis fraccionadas, con aspiración suave entre dosis. [[K7 s. 1868]]</p>
</section>

<section class="wrap blk ders-sec" id="kl23a-ultrason">
<h2>Elegir la sonda y el plano de la aguja</h2>
<p class="intro">La ecografía es el método principal para enseñar a localizar el nervio y guiar la aguja; puede usarse sola o junto con la neuroestimulación. [[K7 s. 1868–1869]]</p>
<div class="viz"><div class="viz-head">Reconozca la superficie de contacto de la sonda</div><div data-viz="kl23a_problar">
<p><b>Matriz lineal · Superficie de contacto plana.</b> La sonda lineal conserva la geometría de la imagen; cuando la aguja avanza con un ángulo pronunciado, disminuye su visibilidad. [[K7 s. 1869]]</p>
<p><b>Matriz convexa · Superficie de contacto curva.</b> Si la diana es profunda, una matriz convexa puede captar más sonido reflejado por una aguja que avanza con un ángulo pronunciado. [[K7 s. 1869–1870]]</p>
</div><p class="viz-cap" aria-live="polite">Seleccione las superficies plana y curva para examinar la relación entre la profundidad de la diana y la visibilidad de la aguja. [[K7 s. 1869–1870]]</p></div>
<h3>¿De dónde viene el tono de gris de la pantalla?</h3>
<p>Los cristales piezoeléctricos de la sonda emiten ondas sonoras de 1–20 MHz; los tejidos de distinta densidad reflejan esas ondas en distinta medida. [[K7 s. 1869]] El sonido que regresa deforma los cristales y genera un voltaje; la amplitud y el tiempo de retorno de la señal se convierten en una imagen bidimensional en escala de grises. [[K7 s. 1869]] <a href="#/dersler/fizik/23">Física de los ultrasonidos</a></p>
<p>La ecogenicidad describe en qué medida un tejido transmite o refleja el sonido. [[K7 s. 1869]] Las estructuras hipoecoicas, por las que el sonido pasa con facilidad, se ven oscuras o negras; las hiperecoicas, que reflejan más sonido, se ven brillantes o blancas. [[K7 s. 1869]]</p>
<h3>Primero la profundidad, después el ángulo de la aguja</h3>
<ul><li><b>Diana superficial.</b> Con una frecuencia alta aumenta la resolución y disminuye la penetración en los tejidos; así se obtiene una imagen más nítida de los nervios superficiales. [[K7 s. 1869]] La disposición lineal conserva la geometría de la imagen, por lo que suele ser la primera opción. [[K7 s. 1869]]</li>
<li><b>Diana profunda.</b> A baja frecuencia se alcanza mayor profundidad, pero se pierde detalle en la imagen. [[K7 s. 1869]] Cuando la aguja sigue un trayecto pronunciado para alcanzar un nervio profundo, resulta difícil verla con la sonda lineal; la sonda convexa puede mejorar la imagen al aumentar el sonido que regresa de la aguja. [[K7 s. 1869–1870]]</li></ul>
<h3>Distinga el eje del nervio y el plano de la aguja</h3>
<p>El nervio se ve mejor en eje corto, es decir, en corte transversal; su aspecto característico recuerda a un panal de abeja. [[K7 s. 1869]] Los términos «en plano» y «fuera de plano», usados para la aguja, describen su trayecto respecto al plano del haz de ultrasonidos. [[K7 s. 1869–1870]]</p>
<div class="viz"><div class="viz-head">En plano y fuera de plano: ¿cómo se ve la aguja en la pantalla?</div><div data-viz="kl23a_duzlem">
<p><b>En plano.</b> La aguja avanza paralela al plano del haz; se sigue todo el cuerpo de la aguja. [[K7 s. 1869]]</p>
<p><b>Fuera de plano.</b> La aguja no es paralela al plano del haz; en la pantalla solo se ve el punto de cruce. [[K7 s. 1869–1870]]</p>
</div><p class="viz-cap" aria-live="polite">Seleccione los dos abordajes y compare qué parte del cuerpo de la aguja permanece en el plano de la imagen. [[K7 s. 1869–1870]]</p></div>
<p>En el abordaje en plano, la aguja avanza paralela al plano del haz; como se puede seguir todo su cuerpo al acercarse a la diana y al atravesar las estructuras circundantes, este abordaje se usa con más frecuencia. [[K7 s. 1869]] En el abordaje fuera de plano, la aguja no es paralela al plano del haz. [[K7 s. 1869]]</p>
<p>A diferencia de la estimulación sola, la ecografía permite ajustar el volumen final de la inyección según la distribución observada. [[K7 s. 1869]] Por lo general se busca una distribución que rodee al nervio diana; para ello suele bastar un volumen total menor, de 10–30 mL. [[K7 s. 1869]]</p>
</section>

<section class="wrap blk ders-sec" id="kl23a-kateter">
<h2>Si la duración de una sola inyección no basta</h2>
<p class="intro">En el bloqueo nervioso periférico continuo, se coloca un catéter percutáneo junto al nervio; el anestésico local administrado por el catéter prolonga la duración del bloqueo. [[K7 s. 1871–1872]]</p>
<div class="viz"><div class="viz-head">Localice la entrada cutánea y la punta del catéter</div><div data-viz="kl23a_kateter">
<p><b>Entrada cutánea · Paso percutáneo.</b> El catéter se coloca por vía percutánea. [[K7 s. 1871–1872]]</p>
<p><b>Punta del catéter · Lugar de la perfusión.</b> El anestésico local administrado por el catéter contiguo al nervio prolonga la duración del bloqueo. [[K7 s. 1871–1872]]</p>
<p><b>Nervio periférico · Estructura diana.</b> El objetivo es que la punta del catéter quede junto al nervio periférico. [[K7 s. 1871–1872]]</p>
</div><p class="viz-cap" aria-live="polite">Avance desde la entrada cutánea e identifique la punta del catéter junto al nervio. [[K7 s. 1871–1872]]</p></div>
<h3>¿Quién puede beneficiarse?</h3>
<p>El catéter suele reservarse para el dolor posoperatorio que sería difícil de controlar con analgésicos orales y que no se espera que desaparezca antes de que termine el efecto de una sola inyección. [[K7 s. 1873]] En presencia de dolor crónico o de tolerancia a los opioides, la perfusión perineural también puede proporcionar una analgesia adecuada. [[K7 s. 1863]]</p>
<ul><li><b>Dolor y sueño.</b> Pueden disminuir el dolor en reposo y con el movimiento, la necesidad de analgésicos adicionales, los efectos adversos de los opioides y las alteraciones del sueño. [[K7 s. 1871]]</li>
<li><b>Función y alta.</b> En algunos pacientes pueden aumentar la satisfacción, la deambulación y la funcionalidad; los movimientos articulares pasivos pueden reanudarse antes. [[K7 s. 1871]] Puede acortarse el tiempo hasta estar en condiciones de alta y hasta salir realmente del hospital o del centro de rehabilitación. [[K7 s. 1871]]</li>
<li><b>Dolor persistente.</b> Hay datos que sugieren que la perfusión perineural ciática, femoral o paravertebral en el periodo posoperatorio temprano podría reducir el riesgo de dolor crónico posquirúrgico. [[K7 s. 1871]]</li></ul>
<h3>Elección del catéter y de la perfusión</h3>
<p>El catéter puede ser estimulador o no estimulador y ser flexible o relativamente rígido; existen diseños que se introducen a través de la aguja, que se colocan sobre la aguja y de tipo sutura. [[K7 s. 1871]] Hay pocas pruebas de que un diseño concreto dé mejores resultados. [[K7 s. 1871]]</p>
<p>En la perfusión se eligen casi siempre fármacos de acción prolongada, como la ropivacaína o la bupivacaína, porque la relación entre bloqueo sensitivo y motor es más favorable. [[K7 s. 1871]] Para limitar el bloqueo motor se usa con frecuencia ropivacaína o bupivacaína al 0,1–0,2%; sin embargo, las pruebas disponibles sugieren que lo que determina el efecto es la masa total de fármaco más que la concentración. [[K7 s. 1871]]</p>
<p>El fármaco puede administrarse solo en bolos controlados por el paciente o automáticos, solo en perfusión basal o, como es habitual, de ambas formas a la vez. [[K7 s. 1871]] A diferencia de la inyección única, no se ha demostrado beneficio de ningún adyuvante añadido a la perfusión perineural. [[K7 s. 1871]] Con bombas pequeñas y portátiles, elastoméricas o electrónicas, la perfusión puede mantenerse también fuera del hospital. [[K7 s. 1871–1873]]</p>
<h3>¿Qué riesgo se busca durante el seguimiento?</h3>
<ul><li>Las complicaciones graves son relativamente infrecuentes; entre ellas figuran la toxicidad sistémica por anestésico local, la retención del catéter, la lesión nerviosa y la infección. [[K7 s. 1873]]</li>
<li>Cuanto más tiempo permanece el catéter, más aumenta la colonización bacteriana; se vigilan los signos y síntomas de infección. [[K7 s. 1864]] Si el catéter es útil y no hay sospecha de infección, no se ha definido un momento fijo para retirarlo. [[K7 s. 1864]]</li>
<li>La perfusión que afecta al nervio femoral aumenta el riesgo de caídas; esto incluye los bloqueos de plano fascial cuyo efecto procede sobre todo del bloqueo femoral. [[K7 s. 1873]] Se desconocen la magnitud del aumento y la contribución relativa de la pérdida de sensibilidad, de función motora o de propiocepción. [[K7 s. 1873]]</li></ul>
</section>

<section class="wrap blk ders-sec" id="kl23a-fasya">
<h2>Cuando la diana de la aguja pasa del nervio al plano</h2>
<p class="intro">En el bloqueo de plano fascial, el anestésico local se deposita en un volumen elevado en el plano de tejido por el que discurren los nervios diana. [[K7 s. 1860]] [[K7 s. 1874]]</p>
<div class="viz"><div class="viz-head">Inyección perineural frente a distribución en el plano fascial</div><div data-viz="kl23a_fasya">
<p><b>Alrededor del nervio.</b> Es más probable bloquear el nervio concreto. [[K7 s. 1874]]</p>
<p><b>Plano fascial (ejemplo del TAP).</b> Un gran volumen llega a varios nervios; como la concentración baja, el bloqueo de un nervio concreto es menos predecible. [[K7 s. 1862]] [[K7 s. 1874]]</p>
</div><p class="viz-cap" aria-live="polite">Cambie la diana y compare la inyección alrededor de un nervio concreto con la distribución a lo largo del plano fascial. [[K7 s. 1874]]</p></div>
<p>Los bloqueos de plano fascial se han generalizado como alternativa a los bloqueos nerviosos periféricos convencionales de la extremidad inferior o a la analgesia epidural torácica. [[K7 s. 1874]] Al elegir, responda dos preguntas distintas: ¿a cuántos territorios nerviosos se puede llegar con una sola punción? ¿Cabe esperar un bloqueo con densidad suficiente para la cirugía? [[K7 s. 1874]]</p>
<ul><li><b>Área de cobertura.</b> Varios nervios o dermatomas que en el abordaje convencional podrían requerir inyecciones separadas pueden bloquearse con una sola inyección en un plano adecuado. [[K7 s. 1874]] El hecho de que los bloqueos de plano suelan ser más superficiales y puedan reducir el número de punciones puede suponer una ventaja de seguridad. [[K7 s. 1874]]</li>
<li><b>Volumen y densidad.</b> Cuando aumenta el volumen necesario para una distribución amplia, suele reducirse la concentración del anestésico local; como consecuencia, disminuye la probabilidad de lograr anestesia quirúrgica. [[K7 s. 1874]]</li>
<li><b>Alcanzar la diana.</b> Como el anestésico no se deposita directamente alrededor del nervio, la probabilidad de bloquear con éxito un nervio concreto es menor que con la inyección perineural directa. [[K7 s. 1874]] Por ello, el bloqueo de plano fascial resulta especialmente adecuado cuando el objetivo es la analgesia. [[K7 s. 1874]]</li></ul>
</section>

<section class="wrap blk ders-sec" id="kl23a-p1">
<h2>Part I · Verdadero / falso</h2>
<p>Responda cada afirmación de forma independiente.</p>
<div class="viz"><div data-viz="mtf" data-q="kl23a-1"></div></div>
<div class="viz"><div data-viz="mtf" data-q="kl23a-2"></div></div>
<div class="viz"><div data-viz="mtf" data-q="kl23a-3"></div></div>
</section>

<section class="wrap blk ders-sec" id="kl23a-p2">
<h2>Part II · SOE 3 · Anestesia clínica</h2>
<div class="card soe-soru"><h3>Pregunta inicial del examen oral</h3><p>Tras la operación se espera un dolor difícil de controlar con analgésicos orales y que durará más que el efecto de una sola inyección. [[K7 s. 1873]] ¿Cómo decide si le recomienda al paciente un bloqueo periférico continuo?</p></div>
<h3>Esquema de respuesta</h3>
<ol class="iskelet">
<li>Valoro el riesgo individual a partir de la anamnesis, la exploración, los hallazgos neurológicos previos, la anticoagulación y la infección en el punto de entrada. [[K7 s. 1863–1864]]</li>
<li>Hablo con el cirujano sobre el campo operatorio, el torniquete, la zona del injerto y la duración esperada del dolor, y determino qué nervio debe quedar cubierto. [[K7 s. 1863]]</li>
<li>Preparo la monitorización estándar, el oxígeno y los medios de reanimación, y planifico una premedicación que conserve la respuesta verbal y una técnica estéril. [[K7 s. 1866]]</li>
<li>Elijo la sonda según la profundidad de la diana y el ángulo de la aguja, y con la ecografía sigo la aguja y la distribución del anestésico. [[K7 s. 1869]]</li>
<li>Coloco la punta del catéter percutáneo junto al nervio y administro el anestésico local de acción prolongada en perfusión basal, en bolos o de ambas formas. [[K7 s. 1871–1872]]</li>
<li>Vigilo el beneficio analgésico, los signos de infección y las nuevas molestias neurológicas, y tengo en cuenta el riesgo de caídas si hay afectación femoral. [[K7 s. 1864–1865]] [[K7 s. 1873]]</li></ol>
<div class="note"><b>Dibuje / Explique.</b> Dibuje el corte transversal del nervio, el trayecto de la aguja en plano y el anestésico local que se distribuye alrededor del nervio; en el bloqueo continuo, indique la posición de la punta del catéter. [[K7 s. 1869]] [[K7 s. 1872]]</div>
<h3>Posibles preguntas adicionales</h3><ul><li>Si solo utiliza la neuroestimulación, ¿cómo decide qué volumen inyectar y qué respuesta motora buscar?</li><li>¿Qué hallazgos neurológicos exigen una evaluación adicional?</li><li>¿Por qué cubrir un área amplia con un bloqueo de plano fascial no garantiza la anestesia quirúrgica?</li></ul>
</section>

<section class="wrap blk ders-sec" id="kl23a-ozet">
<h2>Resumen</h2><ul class="ozet">
<li>En la selección del paciente, determine dos necesidades distintas: la cobertura del campo operatorio y el tiempo durante el cual debe mantenerse la analgesia. [[K7 s. 1863]]</li>
<li>Antes del bloqueo, valore los riesgos propios del paciente; los monitores estándar, el oxígeno y el equipo de reanimación deben estar al alcance inmediato. [[K7 s. 1864–1866]]</li>
<li>La respuesta motora obtenida con el estimulador sugiere proximidad al nervio; un único límite de corriente no demuestra la posición intraneural. [[K7 s. 1868]]</li>
<li>La distribución circunferencial observada con ecografía orienta el volumen final de la inyección. [[K7 s. 1869]]</li>
<li>El catéter perineural puede proporcionar una analgesia que supera la duración de una sola inyección; en la afectación femoral aumenta el riesgo de caídas. [[K7 s. 1871]] [[K7 s. 1873]]</li>
<li>En el bloqueo de plano fascial, la distribución amplia es adecuada para la analgesia; un bloqueo quirúrgico denso en un nervio concreto es menos predecible. [[K7 s. 1874]]</li></ul>
<div data-viz="tamam" data-modul="klinik" data-bolum="23a"></div>
<nav class="ders-gec"><a href="#/dersler/klinik/22e">← Complicaciones del bloqueo neuroaxial (CPPD, hematoma, bloqueo espinal total, SNT)</a><a href="#/dersler/klinik/23b">Siguiente: Bloqueos del plexo braquial (interescalénico, supraclavicular, infraclavicular, axilar) →</a></nav>
</section>`
};
