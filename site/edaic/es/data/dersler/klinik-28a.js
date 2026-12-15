VERI.sorular = VERI.sorular || {};
VERI.sorular['kl28a-1'] = {
  no: 1, kagit: 'Paper B · Anestesia clínica', kok: 'Evalúe la organización de la URPA y la admisión del paciente.', kaynak: '[[K7 s. 2422–2425]]',
  onermeler: [
    {t:'En una unidad de recuperación satélite, el estándar de atención puede ser inferior al de la unidad central.', d:false, n:'La distancia del lugar del procedimiento no modifica el estándar de atención. [[K7 s. 2423]]'},
    {t:'Los pacientes ambulatorios seleccionados pueden pasar directamente a la segunda fase.', d:true, n:'En la recuperación acelerada, un paciente apto puede omitir la primera fase con seguridad. [[K7 s. 2422]]'},
    {t:'En la primera fase, todo paciente necesita electrocardiografía.', d:true, n:'La monitorización obligatoria de la primera fase abarca ECG, SpO₂ y presión arterial no invasiva. [[K7 s. 2424]]'},
    {t:'El número de camas de URPA necesarias por quirófano es independiente de la distribución de los casos.', d:false, n:'La proporción habitual es de 1,5 camas por quirófano, pero el tipo, el número y la duración de los casos y el estado de los pacientes la modifican. [[K7 s. 2424]]'},
    {t:'En la URPA debe poder accederse de inmediato al carro de vía aérea difícil, que incluye broncoscopio y videolaringoscopio.', d:true, n:'El equipo de vía aérea difícil debe incluir ambos instrumentos y estar listo para su uso inmediato. [[K7 s. 2425]]'}
  ]
};
VERI.sorular['kl28a-2'] = {
  no: 2, kagit: 'Paper B · Anestesia clínica', kok: 'Evalúe la velocidad del despertar y al paciente que no despierta en el tiempo esperado.', kaynak: '[[K7 s. 2426–2427]]',
  onermeler: [
    {t:'La hipoventilación retrasa el despertar de la anestesia inhalatoria.', d:true, n:'Cuando la ventilación alveolar disminuye, la velocidad del despertar también disminuye. [[K7 s. 2426]]'},
    {t:'A medida que aumenta la dosis total del anestésico intravenoso, disminuye la contribución del metabolismo al despertar.', d:false, n:'Con la dosis acumulada, el fin del efecto depende cada vez más del metabolismo y la eliminación. [[K7 s. 2426]]'},
    {t:'Cuando la temperatura central es inferior a 33 °C, el efecto de los depresores centrales se debilita.', d:false, n:'La hipotermia a este nivel ejerce por sí misma un efecto anestésico y potencia el efecto de los depresores centrales. [[K7 s. 2427]]'},
    {t:'En el adulto, para revertir el efecto de los opioides puede administrarse naloxona intravenosa en incrementos de 80 microgramos.', d:true, n:'El libro indica 80 microgramos por cada incremento intravenoso de naloxona para revertir el efecto de los opioides en el adulto. [[K7 s. 2427]]'},
    {t:'La causa más frecuente de despertar retrasado es el ictus perioperatorio.', d:false, n:'La causa más frecuente es el efecto farmacológico residual. [[K7 s. 2427]]'}
  ]
};
VERI.sorular['kl28a-3'] = {
  no: 3, kagit: 'Paper B · Anestesia clínica', kok: 'Evalúe las afirmaciones sobre el traslado del quirófano a la URPA.', kaynak: '[[K7 s. 2423]] [[K7 s. 2427–2428]]',
  onermeler: [
    {t:'Un traslado breve con aire ambiente excluye la posibilidad de hipoxemia transitoria en un paciente aparentemente normal.', d:false, n:'En alrededor del 30–50% de estos pacientes trasladados con aire ambiente, la SpO₂ puede descender transitoriamente por debajo del 90%. [[K7 s. 2428]]'},
    {t:'La posibilidad de que el tubo se desplace durante el traslado obliga a llevar consigo el material de vía aérea.', d:true, n:'Sobre todo en un trayecto largo o con ascensor, debe trasladarse con el paciente el material para volver a asegurar la vía aérea. [[K7 s. 2428]]'},
    {t:'En la disfunción pulmonar, elevar el respaldo de la camilla puede ser útil.', d:true, n:'El libro recomienda en este caso la posición con el respaldo elevado. [[K7 s. 2428]]'},
    {t:'En el paciente con riesgo de hemorragia de la vía aérea superior, el decúbito lateral facilita el drenaje de secreciones.', d:true, n:'La posición lateral ayuda al drenaje y contribuye a prevenir la obstrucción de la vía aérea. [[K7 s. 2428]]'},
    {t:'El personal de anestesia cualificado debe acompañar al paciente durante el traslado.', d:true, n:'Al llevar al paciente a la URPA, debe acompañarle personal de anestesia cualificado. [[K7 s. 2427–2428]]'}
  ]
};

SAYFALAR['dersler/klinik/28a'] = {
  grup: 'dersler', eyebrow: 'Clínica · Capítulo 28 · Lección 28a',
  baslik: 'Organización de la URPA, despertar, despertar retrasado y traslado del paciente',
  lede: '¿Qué hallazgo le orienta cuando el paciente no abre los ojos en el tiempo esperado? ¿Qué condiciones confirma antes de salir del quirófano?',
  html: `
<nav class="wrap ders-nav" aria-label="En esta lección"><button type="button" data-scroll="kl28a-kabul">Admisión y fases</button>
<button type="button" data-scroll="kl28a-birim">Organización de la URPA</button>
<button type="button" data-scroll="kl28a-uyanma">Despertar</button>
<button type="button" data-scroll="kl28a-sorun">Hallazgos precoces</button>
<button type="button" data-scroll="kl28a-gecikme">Despertar retrasado</button>
<button type="button" data-scroll="kl28a-nakil">Traslado</button>
<button type="button" data-scroll="kl28a-p1">Part I</button>
<button type="button" data-scroll="kl28a-p2">Part II</button>
<button type="button" data-scroll="kl28a-ozet">Resumen</button></nav>
<section class="wrap blk ders-sec" id="kl28a-kabul"><h2>¿Dónde empieza y dónde termina la recuperación?</h2>
<p class="intro">En la unidad de recuperación posanestésica (URPA), el paciente se vigila hasta que desaparecen los principales efectos de la anestesia y se han abordado las complicaciones quirúrgicas o anestésicas importantes. [[K7 s. 2423]]</p>
<div class="viz"><div class="viz-head"><h3>Intensidad de la atención a lo largo de las fases: flujo habitual y acelerado</h3></div><div data-viz="kl28a_yol"></div><p class="viz-cap"></p><p class="viz-foot">Los límites de las fases y la monitorización proceden de K7 s. 2422 y 2424; los niveles de intensidad son esquemáticos. [[K7 s. 2422]]</p></div>
<p>La aparición de muertes evitables inmediatamente después de la anestesia y la cirugía puso de manifiesto la necesidad de cuidados de enfermería específicos de este periodo. [[K7 s. 2422]] Con la experiencia obtenida en la atención quirúrgica de los heridos de la Segunda Guerra Mundial, se generalizaron las salas centrales de recuperación, donde enfermeras formadas pueden vigilar a varios pacientes a la vez. [[K7 s. 2422]] Cuando no hay camas de cuidados intensivos quirúrgicos suficientes, algunos pacientes pueden pasar la noche en la URPA o en una unidad equivalente. [[K7 s. 2422]]</p>
<p>En EE. UU., más del 70% de las intervenciones quirúrgicas se realizan de forma ambulatoria. [[K7 s. 2422]] La primera fase comienza con la salida de la anestesia y el despertar, y termina cuando se cumplen los criterios estándar de alta de la URPA. [[K7 s. 2422]] La segunda fase requiere cuidados menos intensivos y se prolonga hasta que el paciente está en condiciones de irse a casa. [[K7 s. 2422]]</p>
<h3>¿A quién se admite?</h3>
<ul>
<li><b>Paciente procedente del quirófano.</b> Tras el procedimiento que requirió anestesia, uno o varios profesionales de anestesia cualificados traen al paciente y, si es necesario, otro personal les ayuda. [[K7 s. 2423]] El tubo endotraqueal o la mascarilla laríngea utilizados en la anestesia general suelen retirarse antes del traslado. [[K7 s. 2423]]</li>
<li><b>Anestesia regional y sedación.</b> Tras la anestesia regional o los cuidados anestésicos monitorizados (anestesia local con sedación), el paciente también se vigila de forma rutinaria. [[K7 s. 2423]] En la mayoría de los centros, tras cualquier tipo de anestesia se requiere el ingreso en la URPA, salvo indicación expresa en contra del anestesista responsable. [[K7 s. 2423]]</li>
<li><b>Área de procedimientos alejada del quirófano.</b> Quienes reciben anestesia en unidades de endoscopia digestiva o pulmonar, radiología intervencionista y resonancia magnética deben recibir los mismos cuidados de recuperación que los pacientes quirúrgicos. [[K7 s. 2423]] El centro puede usar una URPA central o instalar una unidad satélite en cada área remota; en todas las unidades rige el mismo estándar de atención. [[K7 s. 2423]]</li>
<li><b>Paciente que acude para un procedimiento.</b> La URPA puede ofrecer una vigilancia más estrecha en pacientes con dolor perioperatorio o crónico para el bloqueo nervioso de inyección única o la colocación de un catéter epidural o de nervio periférico. [[K7 s. 2422]] La colocación de catéteres centrales, la terapia electroconvulsiva, la toracocentesis, la paracentesis y la cardioversión son también procedimientos que pueden realizarse aquí. [[K7 s. 2422]]</li>
</ul>
<p>El plan de personal y equipamiento debe cubrir también las complicaciones de estos procedimientos; por ejemplo, donde se realiza un bloqueo regional o epidural, se dispone de Intralipid para la toxicidad sistémica por anestésicos locales. [[K7 s. 2422]] La vigilancia estrecha por parte de la enfermera de la URPA tras un breve traspaso de información sobre el paciente es especialmente importante, porque en este periodo son más frecuentes los problemas respiratorios y circulatorios que amenazan la vida. [[K7 s. 2423]]</p>
</section>
<section class="wrap blk ders-sec" id="kl28a-birim"><h2>Entorno de la cama, equipamiento y personal</h2>
<p class="intro">Situar la URPA cerca de los quirófanos y de las salas de procedimientos permite devolver con rapidez al paciente a cirugía y llamar al equipo del quirófano a la cabecera en una urgencia. [[K7 s. 2423]]</p>
<div class="viz"><div class="viz-head"><h3>¿Qué instrumentos deben estar accesibles junto a una cama de URPA?</h3></div><div data-viz="kl28a_yatak"></div><p class="viz-cap"></p></div>
<p>Se prefiere una ubicación en el centro del área quirúrgica; también importa la cercanía a radiología, al laboratorio y a otras unidades de cuidados intensivos. [[K7 s. 2423]] Los traslados largos desde unidades remotas dejan al paciente crítico especialmente vulnerable a los problemas urgentes que puedan surgir por el camino. [[K7 s. 2423]]</p>
<ul>
<li><b>Visibilidad y privacidad.</b> Una sala abierta facilita vigilar a varios pacientes a la vez; para el paciente que requiere aislamiento por infección se reserva un espacio cerrado. [[K7 s. 2424]] En las unidades nuevas, todas las camas pueden situarse en habitaciones separadas; así, además del control de la infección, se garantiza la privacidad para las conversaciones del paciente, la familia y el equipo. [[K7 s. 2424]]</li>
<li><b>Capacidad.</b> El plan habitual es de 1,5 camas de URPA por quirófano; el número y el tipo de casos, la duración media de los procedimientos y las necesidades de atención de los pacientes modifican esta proporción. [[K7 s. 2424]] Las guías de construcción suelen prever al menos 7 ft entre camas y al menos 120 ft² por paciente. [[K7 s. 2424]]</li>
<li><b>Cabecera.</b> Una buena iluminación y un espacio suficiente deben permitir un acceso cómodo al paciente mientras se usan bombas de infusión, ventilador y dispositivo de imagen. [[K7 s. 2424]] Debe haber varias tomas eléctricas y al menos una debe estar conectada al suministro eléctrico de emergencia, y cada cama debe tener al menos una toma de oxígeno y una de aspiración. [[K7 s. 2424]]</li>
</ul>
<h3>¿Qué se prepara para la monitorización y la intervención?</h3>
<ul>
<li><b>Monitorización básica.</b> Una monitorización insuficiente puede acabar en lesión grave o muerte; en la fase 1 todo paciente necesita pulsioximetría (SpO₂), electrocardiografía (ECG) y monitorización automática no invasiva de la presión arterial. [[K7 s. 2424]] En la fase siguiente puede bastar una monitorización menos intensa. [[K7 s. 2424]]</li>
<li><b>Mediciones adicionales y temperatura.</b> Debe haber equipo adecuado listo para los pacientes que llegan con monitorización de las presiones arterial, venosa central, arterial pulmonar e intracraneal. [[K7 s. 2424]] La capnografía se utiliza cada vez más tanto en pacientes intubados como extubados. [[K7 s. 2424]] Debe evaluarse la temperatura corporal; deben estar disponibles un dispositivo de calentamiento por aire forzado, una lámpara de calor o una manta de calentamiento/enfriamiento. [[K7 s. 2424]]</li>
<li><b>Vía aérea.</b> El suministro básico y de emergencia de la URPA, separado del del quirófano, debe incluir cánulas de oxígeno, distintas mascarillas, cánulas orofaríngeas y nasofaríngeas, laringoscopios, tubos endotraqueales, mascarillas laríngeas, un equipo de cricotirotomía y bolsas de ventilación autohinchables. [[K7 s. 2424]]</li>
<li><b>Soporte respiratorio.</b> El equipo para el tratamiento broncodilatador en aerosol, la presión positiva continua en la vía aérea (CPAP) y la ventilación mecánica debe estar cerca de la unidad. [[K7 s. 2424–2425]] Debe poder accederse de inmediato al carro de vía aérea difícil, que incluye broncoscopio y videolaringoscopio. [[K7 s. 2425]]</li>
<li><b>Acceso vascular y reanimación.</b> En la unidad de hospitalización deben estar listos los catéteres de canalización venosa, arterial y venosa central. [[K7 s. 2425]] Debe haber un desfibrilador con capacidad de marcapasos transcutáneo, un carro de paradas con los fármacos y el material de soporte vital avanzado, y bombas de infusión, todo ello revisado periódicamente según las normas de acreditación. [[K7 s. 2425]]</li>
<li><b>Perfil del paciente quirúrgico.</b> Según el grupo de pacientes atendido, suelen mantenerse en la unidad catéteres de marcapasos transvenoso y generadores de impulsos, así como equipos para traqueostomía, colocación de tubos torácicos y disección venosa quirúrgica. [[K7 s. 2425]]</li>
<li><b>Ecografía a pie de cama.</b> Debe disponerse de ecografía para colocar catéteres venosos centrales y perineurales y para evaluar la posición del tubo endotraqueal y el estado hemodinámico. [[K7 s. 2425]] Con el mismo equipo pueden valorarse el volumen gástrico y vesical, y buscarse derrame pleural, neumotórax y otras patologías pulmonares. [[K7 s. 2425]]</li>
</ul>
<h3>Responsabilidades del equipo</h3>
<p>La falta de personal es uno de los factores que contribuyen a los sucesos adversos en la URPA. [[K7 s. 2425]] Las enfermeras deben adquirir formación y competencia específicas en la atención del paciente que sale de la anestesia; deben conocer el manejo de la vía aérea, el soporte vital cardiaco avanzado, el cuidado de heridas, los drenajes y la hemorragia posoperatoria. [[K7 s. 2425]]</p>
<p>La responsabilidad médica recae en general en un anestesista; el médico responsable debe poder responder de inmediato a las urgencias. [[K7 s. 2425]] En los centros terciarios con gran carga de casos puede asignarse un anestesista de URPA a tiempo completo. [[K7 s. 2425]] El equipo de anestesia se ocupa de la analgesia y de los problemas de vía aérea, cardiacos, pulmonares y metabólicos; el equipo quirúrgico, en general, de los problemas directamente relacionados con la operación. [[K7 s. 2425]] Cuando es necesario, enfermeras, terapeutas respiratorios y consultores trabajan junto con estos equipos. [[K7 s. 2425]]</p>
<p>Por lo general basta una enfermera por cada dos pacientes en recuperación; el plan se adapta a las necesidades de cada paciente y de cada centro. [[K7 s. 2425]] Si hay cirugía pediátrica regular o procedimientos breves frecuentes, suele hacer falta una enfermera por paciente. [[K7 s. 2425–2426]] La enfermera responsable distribuye siempre al personal según la necesidad, incluidas las urgencias. [[K7 s. 2426]]</p>
</section>
<section class="wrap blk ders-sec" id="kl28a-uyanma"><h2>¿Qué determina la velocidad del despertar?</h2>
<p class="intro">La salida ideal de la anestesia general es un despertar lento y sin incidencias en un entorno controlado; el tiempo de despertar depende del agente, de la exposición y de las características del paciente. [[K7 s. 2426]]</p>
<div class="viz"><div class="viz-head"><h3>Cambie el agente, la ventilación y la duración, y observe el momento del despertar</h3></div><div data-viz="kl28a_hiz"></div><p class="viz-cap"></p><p class="viz-foot">Las curvas son un modelo esquemático que muestra la dirección de la relación; el tiempo y el nivel no son numéricos. [[K7 s. 2426]]</p></div>
<p>En la anestesia inhalatoria, la velocidad del despertar es directamente proporcional a la ventilación alveolar e inversamente proporcional a la solubilidad del agente en sangre. [[K7 s. 2426]] Por ello, la hipoventilación retrasa el despertar. [[K7 s. 2426]] Cuanto más se prolonga la anestesia, más importa la cantidad total de anestésico captada por los tejidos; esta depende de la solubilidad del agente, de la concentración media utilizada y del tiempo de exposición. [[K7 s. 2426]]</p>
<p>Con la mayoría de los agentes intravenosos, la redistribución del fármaco determina la recuperación inicial. [[K7 s. 2426]] A medida que crece la dosis total administrada, la acumulación se manifiesta clínicamente como despertar prolongado; el fin del efecto depende cada vez más del metabolismo y la eliminación. [[K7 s. 2426]] Esta relación se explica por la <a href="#/dersler/farmakoloji/07b">semivida sensible al contexto</a>. [[K7 s. 2426]]</p>
<ul>
<li><b>Paciente.</b> La edad avanzada, la enfermedad renal o la enfermedad hepática pueden prolongar el despertar. [[K7 s. 2426]]</li>
<li><b>Agente y dosis.</b> Los agentes de acción corta y ultracorta, como el propofol y el remifentanilo, acortan notablemente los tiempos de despertar y de alta. [[K7 s. 2426]] La monitorización del índice biespectral (BIS) puede reducir la dosis total de fármacos y acelerar la recuperación y el alta. [[K7 s. 2426]]</li>
<li><b>Premedicación.</b> Con fármacos cuyo efecto persiste al terminar el procedimiento, como el lorazepam, cabe esperar un despertar prolongado; la acción breve del midazolam lo hace adecuado como premedicación en procedimientos cortos. [[K7 s. 2426–2427]]</li>
</ul>
</section>
<section class="wrap blk ders-sec" id="kl28a-sorun"><h2>Durante el despertar, ¿qué sugiere cada hallazgo?</h2>
<p class="intro">La obstrucción de la vía aérea, el temblor, la agitación, el delirio, el dolor, las náuseas y los vómitos, la hipotermia y las fluctuaciones autonómicas pueden dificultar el despertar. [[K7 s. 2426]]</p>
<div class="viz"><div class="viz-head"><h3>Observe el mecanismo del hallazgo precoz</h3></div><div data-viz="kl28a_bulgu"></div><p class="viz-cap"></p><p class="viz-foot">Las formas de onda y los indicadores son esquemáticos; el único umbral numérico es el pH arterial de 7,15. [[K7 s. 2421]]</p></div>
<ul>
<li><b>Inquietud.</b> En el paciente no del todo despierto, el dolor puede manifestarse como agitación; deben considerarse también la hipoxemia, la acidosis respiratoria o metabólica y la hipotensión. [[K7 s. 2420]] La distensión vesical y las complicaciones quirúrgicas como la hemorragia intraabdominal oculta forman parte del diagnóstico diferencial. [[K7 s. 2420]]</li>
<li><b>Náuseas, vómitos y temblor.</b> Tras la anestesia general, la complicación precoz más frecuente son las náuseas y los vómitos, con una frecuencia de alrededor del 30% o más. [[K7 s. 2420]] El temblor intenso aumenta con rapidez el consumo de oxígeno, la producción de dióxido de carbono y el gasto cardiaco; el paciente con función cardiaca o pulmonar alterada puede no tolerar esta carga. [[K7 s. 2420]]</li>
<li><b>Respiración.</b> En la URPA, las complicaciones graves más frecuentes son los problemas respiratorios; en la mayoría hay obstrucción, hipoventilación, hipoxemia o una combinación de ellas. [[K7 s. 2420–2421]] En la hipoventilación, la causa más frecuente es el efecto residual de anestésicos y analgésicos sobre el impulso respiratorio; la apnea obstructiva del sueño preexistente suele agravar el cuadro. [[K7 s. 2421]]</li>
<li><b>Actuación urgente.</b> Si la hipoventilación se acompaña de embotamiento de la conciencia, depresión circulatoria y acidosis grave (pH arterial &lt;7,15), se actúa de inmediato sobre la ventilación y la circulación; si es necesario, se aporta soporte de la vía aérea e inotrópico. [[K7 s. 2421]]</li>
<li><b>Hipoxemia.</b> Tras la anestesia general, el mecanismo más frecuente es el aumento del cortocircuito (shunt) intrapulmonar por la disminución de la capacidad residual funcional respecto a la capacidad de cierre. [[K7 s. 2421]]</li>
<li><b>Posibilidad de neumotórax.</b> Debe pensarse en un neumotórax tras la colocación de un catéter central, un bloqueo supraclavicular o intercostal, un traumatismo torácico (incluidas las fracturas costales) o un traumatismo abdominal. [[K7 s. 2421]] También se debe preguntar por la disección cervical, la tiroidectomía (sobre todo si la disección se extendió al tórax), la traqueostomía, la nefrectomía, otros procedimientos retroperitoneales y los procedimientos intraabdominales, laparoscopia incluida; la posibilidad de una lesión del diafragma es especialmente importante. [[K7 s. 2421]]</li>
<li><b>Circulación.</b> En la URPA, la causa más frecuente de hipotensión es la hipovolemia; se investigan la hemorragia, la pérdida de líquido por la herida o una reposición de líquidos insuficiente. [[K7 s. 2421]] La hipertensión suele asociarse a estímulos como el dolor de la incisión, el tubo endotraqueal o la distensión vesical, o a la suspensión preoperatoria del fármaco antihipertensivo. [[K7 s. 2421]]</li>
</ul>
<p><a href="#/dersler/klinik/28b">Náuseas, vómitos y agitación</a> · <a href="#/dersler/klinik/28c">Diagnóstico diferencial de las complicaciones respiratorias y circulatorias</a></p>
</section>
<section class="wrap blk ders-sec" id="kl28a-gecikme"><h2>Si el paciente no ha recuperado la conciencia en el tiempo esperado</h2>
<p class="intro">El despertar retrasado es la falta de recuperación de la conciencia en el tiempo esperado tras la anestesia general; la causa más frecuente es el efecto farmacológico residual. [[K7 s. 2427]]</p>
<div class="viz"><div class="viz-head"><h3>Seleccione la causa y observe qué prueba permite distinguirla</h3></div><div data-viz="kl28a_tani"></div><p class="viz-cap"></p><p class="viz-foot">Las dosis y el umbral de 33 °C proceden de K7 s. 2427; la curva de naloxona y las barras del TOF son esquemáticas. [[K7 s. 2427]]</p></div>
<div class="viz"><div class="viz-head"><h3>Dispositivos a pie de cama en el despertar retrasado</h3></div><div data-viz="kl28a_uyanma"></div><p class="viz-cap">Neuroestimulador, calentador por aire forzado, ventilador y monitor. [[K7 s. 2427]]</p></div>
<p>Un exceso de dosis absoluto, o relativo al paciente, puede causar el retraso. [[K7 s. 2427]] La falta de sueño o el consumo de alcohol o sedantes antes de la operación pueden sumarse al efecto anestésico y prolongar el despertar. [[K7 s. 2427]]</p>
<div class="kl28a-dozlar">
<div class="card"><h3>Opioide</h3><p>En el adulto, la naloxona intravenosa en incrementos de 80 microgramos revierte el efecto de los opioides. [[K7 s. 2427]] Muchos opioides tienen una acción más larga que la naloxona; debe vigilarse de cerca al paciente por si reaparece la depresión respiratoria (renarcotización). [[K7 s. 2421]]</p></div>
<div class="card"><h3>Benzodiazepina</h3><p>En el adulto, el flumazenilo intravenoso en incrementos de 0,2 mg revierte el efecto de las benzodiazepinas. [[K7 s. 2427]]</p></div>
<div class="card"><h3>Otros agentes</h3><p>La fisostigmina intravenosa (1–2 mg) puede revertir parcialmente el efecto de algunos otros agentes. [[K7 s. 2427]]</p></div>
</div>
<ul>
<li><b>Fuerza muscular.</b> Si el paciente con ventilación mecánica responde poco y su volumen corriente espontáneo es insuficiente, puede descartarse un bloqueo neuromuscular residual con un neuroestimulador. [[K7 s. 2427]]</li>
<li><b>Temperatura.</b> Si la temperatura central es inferior a 33 °C, la hipotermia ejerce por sí misma un efecto anestésico y aumenta en gran medida el efecto de los depresores del sistema nervioso central. [[K7 s. 2427]] El dispositivo más eficaz para elevar la temperatura corporal es el calentador por aire forzado. [[K7 s. 2427]]</li>
<li><b>Intercambio de gases y metabolismo.</b> La hipoxemia y la hipercapnia se investigan con pulsioximetría, capnografía y/o gasometría. [[K7 s. 2427]] La hipercalcemia, la hipermagnesemia, la hiponatremia, la hipoglucemia y la hiperglucemia son causas menos frecuentes; el diagnóstico requiere una medición de laboratorio. [[K7 s. 2427]]</li>
<li><b>Causa neurológica.</b> El ictus perioperatorio es poco frecuente en operaciones distintas de la neurocirugía y la cirugía cardiaca y cerebrovascular; la evaluación neurológica y las pruebas de imagen ayudan al diagnóstico. [[K7 s. 2427]]</li>
</ul>
</section>
<section class="wrap blk ders-sec" id="kl28a-nakil"><h2>Traslado seguro del quirófano a la URPA</h2>
<p class="intro">Antes de sacar al paciente del quirófano, confirme que la vía aérea está permeable, que la ventilación y la oxigenación son adecuadas y que la hemodinámica es estable. [[K7 s. 2420]]</p>
<ul>
<li><b>La vía aérea</b> debe estar permeable. [[K7 s. 2427–2428]]</li>
<li><b>La ventilación y la oxigenación</b> deben ser adecuadas. [[K7 s. 2428]]</li>
<li><b>La hemodinámica</b> debe ser estable; el personal de anestesia cualificado acompaña al paciente durante el traslado. [[K7 s. 2428]]</li>
</ul>
<div class="viz"><div class="viz-head"><h3>Cambie el trayecto y el paciente, y observe la SpO₂</h3></div><div data-viz="kl28a_nakil"></div><p class="viz-cap"></p><p class="viz-foot">El 30–50% y la SpO₂ &lt;90% proceden de K7 s. 2428; el trazado es esquemático. [[K7 s. 2428]]</p></div>
<div class="viz"><div class="viz-head"><h3>Equipamiento de la camilla de traslado en el paciente inestable</h3></div><div data-viz="kl28a_nakiltum"></div><p class="viz-cap">Bolsa de ventilación, botella de oxígeno, monitor portátil, equipo de vía aérea y fármacos de urgencia. [[K7 s. 2428]]</p></div>
<p>Incluso en un traslado corto puede limitarse la monitorización; el acceso a los fármacos y al material de vía aérea y de reanimación puede resultar difícil. [[K7 s. 2427]] El personal de anestesia cualificado acompaña al paciente durante el traslado; el oxígeno se administra con cánula nasal o mascarilla y la SpO₂ se vigila con pulsioxímetro. [[K7 s. 2423]]</p>
<p>En alrededor del 30–50% de los pacientes que se trasladan con aire ambiente y parecen normales en otros aspectos, puede aparecer hipoxemia transitoria (SpO₂ &lt;90%). [[K7 s. 2428]] El libro recomienda oxígeno suplementario para todos los pacientes trasladados, sobre todo si la URPA no está justo al lado del quirófano. [[K7 s. 2428]]</p>
<p>El paciente inestable se mantiene intubado; se traslada con un monitor portátil de ECG, SpO₂ y presión arterial y con fármacos de urgencia. [[K7 s. 2428]] En el paciente intubado, el tubo puede desplazarse accidentalmente en cualquier traslado; sobre todo en un trayecto largo o en un viaje en ascensor, se lleva con el paciente el material de vía aérea adecuado. [[K7 s. 2428]]</p>
<div class="viz"><div class="viz-head"><h3>¿Qué posición debe adoptar cada paciente en la camilla?</h3></div><div data-viz="kl28a_pozisyon"></div><p class="viz-cap"></p></div>
<p>En todos los pacientes, la camilla o la cama debe poder inclinarse con la cabeza hacia abajo y elevar el respaldo. [[K7 s. 2428]] En la hipovolemia puede ser útil la posición de Trendelenburg con la cabeza hacia abajo, y en la disfunción pulmonar subyacente, la elevación del respaldo. [[K7 s. 2428]] Si el riesgo de vómito o de hemorragia de la vía aérea superior es alto, por ejemplo tras una amigdalectomía, el traslado en decúbito lateral facilita el drenaje de las secreciones y ayuda a prevenir la obstrucción de la vía aérea. [[K7 s. 2428]]</p>
<p>Tras la anestesia espinal o epidural, la presión arterial puede descender al mover o sentar al paciente; el efecto simpaticolítico de un bloqueo de conducción extenso puede impedir la vasoconstricción refleja compensadora. [[K7 s. 2426]]</p>
</section>
<section class="wrap blk ders-sec" id="kl28a-p1"><h2>Part I · Verdadero/falso múltiple</h2>
<p>Evalúe cada afirmación por separado.</p>
<div class="viz"><div data-viz="mtf" data-q="kl28a-1"></div></div>
<div class="viz"><div data-viz="mtf" data-q="kl28a-2"></div></div>
<div class="viz"><div data-viz="mtf" data-q="kl28a-3"></div></div></section>
<section class="wrap blk ders-sec" id="kl28a-p2"><h2>Part II · SOE 3 · Anestesia clínica</h2>
<div class="card soe-soru"><h3>Pregunta inicial</h3><p>Al final de una anestesia general, el paciente intubado no despierta en el tiempo esperado y su volumen corriente espontáneo es pequeño. ¿Qué evalúa? ¿En qué condiciones y cómo realiza el traslado? [[K7 s. 2427–2428]]</p></div>
<h3>Esquema de respuesta</h3>
<ol class="iskelet">
<li>Evalúe la permeabilidad de la vía aérea, la ventilación, la oxigenación y la estabilidad circulatoria; para evaluar el intercambio de gases, utilice la SpO₂, la capnografía y, si es necesario, la gasometría. [[K7 s. 2427–2428]]</li>
<li>Investigue el efecto farmacológico residual, la causa más frecuente; interrogue sobre la premedicación, la dosis total, el consumo de alcohol o sedantes y la falta de sueño. [[K7 s. 2426–2427]]</li>
<li>Ante el efecto de un opioide puede usar, en el adulto, naloxona intravenosa en incrementos de 80 microgramos y, ante el de una benzodiazepina, flumazenilo intravenoso en incrementos de 0,2 mg. [[K7 s. 2427]] Tras la naloxona, vigile si reaparece la depresión respiratoria. [[K7 s. 2421]]</li>
<li>Si coinciden respuesta escasa y volumen corriente espontáneo pequeño, busque un bloqueo residual con el neuroestimulador. [[K7 s. 2427]]</li>
<li>Compruebe la temperatura central, la glucosa y los electrolitos; ante la posibilidad de un ictus, recurra a la exploración neurológica y a las pruebas de imagen. [[K7 s. 2427]]</li>
<li>Una vez cumplidas las condiciones de salida, planifique el traslado con personal de anestesia cualificado, oxígeno y monitorización; en el paciente intubado, lleve el material necesario por si el tubo se desplaza. [[K7 s. 2423]] [[K7 s. 2427–2428]]</li>
</ol>
<div class="note"><b>Dibuje/Explique.</b> Dibuje las cuatro condiciones que evaluará antes del traslado; después, explique los monitores, los fármacos y el material de vía aérea que acompañarán al paciente inestable e intubado. [[K7 s. 2427–2428]]</div>
<div class="note plain"><b>Posibles preguntas adicionales.</b> ¿Cómo modifica la hipotermia el efecto de los fármacos? [[K7 s. 2427]] ¿Qué posición ayuda al drenaje tras una amigdalectomía? [[K7 s. 2428]] ¿Por qué puede descender la presión arterial al sentar al paciente tras una anestesia espinal? [[K7 s. 2426]]</div>
</section>
<section class="wrap blk ders-sec" id="kl28a-ozet"><h2>Resumen</h2>
<ul class="ozet">
<li>Que el paciente ambulatorio cumpla los criterios de salida de la fase 1 y que esté listo para irse a casa son decisiones distintas. [[K7 s. 2422]]</li>
<li>En la fase 1 se requieren ECG, SpO₂, monitorización automática no invasiva de la presión arterial y evaluación de la temperatura. [[K7 s. 2424]]</li>
<li>La velocidad del despertar la determinan la ventilación y la solubilidad en la anestesia inhalatoria, y la redistribución y la dosis acumulada en los agentes intravenosos. [[K7 s. 2426]]</li>
<li>La causa más frecuente del retraso del despertar es el efecto farmacológico. Si el volumen corriente es bajo, se evalúa la posibilidad de bloqueo residual. También se valoran la hipotermia, las alteraciones metabólicas y el ictus. [[K7 s. 2427]]</li>
<li>La decisión del traslado se basa en la vía aérea, la ventilación, la oxigenación y la hemodinámica; la posición adecuada, el oxígeno suplementario, la monitorización y el acompañamiento cualificado siguen siendo importantes durante todo el trayecto. [[K7 s. 2427–2428]]</li>
</ul>
<div data-viz="tamam" data-modul="klinik" data-bolum="28a"></div>
<nav class="ders-gec" aria-label="Entre lecciones"><a href="#/dersler/klinik/27d">← Gestión de calidad, riesgos laborales y caso de taquicardia intraoperatoria</a><a href="#/dersler/klinik/28b">Siguiente: Recuperación rutinaria, dolor, agitación, NVPO, temblor y criterios de alta →</a></nav>
</section>`
};
