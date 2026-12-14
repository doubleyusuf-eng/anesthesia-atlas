VERI.sorular = VERI.sorular || {};

const KL01A = {
  // Her dalın kısa etiketleri şemaya, açıklaması hem şekle hem metin görünümüne gider.
  karar_res: [
    ['Anestesiólogo', 'Explica el plan anestésico al paciente. [[K7 s. 546]]'],
    ['Paciente', 'Relata sus experiencias anestésicas previas. [[K7 s. 547]]'],
    ['Estetoscopio', 'Se auscultan los ruidos cardiacos y pulmonares. [[K7 s. 551]]'],
    ['Historia clínica', 'Se registran los fármacos actuales y las alergias. [[K7 s. 544]]'],
  ],
  karar: [
    ['Artroplastia de cadera', 'Angina inestable', 'Primero el tratamiento coronario', 'Un paciente de 60 años en espera de una artroplastia total de cadera electiva presenta angina inestable por enfermedad del tronco coronario izquierdo. [[K7 s. 544]] Realizar el baipás coronario antes de la intervención ortopédica puede aumentar la probabilidad de supervivencia de este paciente. [[K7 s. 544]]'],
    ['Artrodesis vertebral', 'Enfermedad multiorgánica', 'Sopese el beneficio esperado', 'A una enfermedad pulmonar crónica grave se suman enfermedad renal terminal, insuficiencia hepática e insuficiencia cardiaca crónica. [[K7 s. 544]] Es posible que el paciente no viva lo suficiente para beneficiarse de una artrodesis vertebral compleja, multinivel, con instrumentación y de ocho horas de duración. [[K7 s. 544]]'],
    ['Técnica anestésica', 'Dato de anamnesis o exploración', 'Modifique el plan anestésico', 'Una posible intubación traqueal difícil, un antecedente familiar de hipertermia maligna o una infección cercana al lugar de la técnica regional prevista pueden cambiar el plan anestésico. [[K7 s. 544]] La pregunta que debe responderse en esta rama no es tanto cuándo realizar la cirugía propuesta como qué técnica anestésica y qué abordaje de la vía aérea son adecuados para el paciente. [[K7 s. 544–545]]'],
  ],
  asa: [
    ['1', 'Sano', 'ASA 1', 'Una persona sana, sin enfermedad sistémica, pertenece a la primera clase. [[K7 s. 546]]'],
    ['2', 'Enfermedad sistémica leve', 'ASA 2', 'Existe una enfermedad sistémica leve, pero el paciente no tiene limitación funcional. [[K7 s. 546]]'],
    ['3', 'Enfermedad sistémica grave', 'ASA 3', 'Una enfermedad sistémica grave provoca cierta limitación funcional. [[K7 s. 546]]'],
    ['4', 'Amenaza vital constante', 'ASA 4', 'Una enfermedad sistémica grave supone una amenaza constante para la vida y deja al paciente incapacitado. [[K7 s. 546]]'],
    ['5', 'No se espera supervivencia sin cirugía', 'ASA 5', 'No se espera que un paciente moribundo sobreviva sin cirugía. [[K7 s. 546]]'],
    ['6', 'Donación de órganos', 'ASA 6', 'Se extraerán órganos con fines de donación de un paciente con muerte encefálica. [[K7 s. 546]]'],
    ['E', 'Intervención urgente', 'Por ejemplo, ASA 2E', 'En una intervención urgente se añade una E al final de la clase de estado físico asignada. [[K7 s. 547]]'],
  ],
  oyku: [
    ['Corazón', 'Candidato a estudio adicional', 'Sopese el efecto del retraso', 'La pregunta de la valoración cardiaca es si un estudio adicional o un tratamiento beneficiará al paciente antes de la intervención planificada. [[K7 s. 547]] Aplazar una artroplastia de rodilla puede tener un coste bajo, mientras que retrasar la resección de un cáncer de páncreas puede tener un desenlace mortal. [[K7 s. 547]]'],
    ['Pulmón', 'Riesgo respiratorio', 'Elabore un plan de prevención', 'En un paciente de riesgo se recomienda dejar de fumar varias semanas antes de la cirugía y emplear técnicas de expansión pulmonar después de ella. [[K7 s. 548]] La espirometría incentivada es un ejemplo de estas técnicas. [[K7 s. 548]]'],
    ['Glucosa', 'Hiperglucemia marcada', 'Aplace la intervención electiva', 'Ante una hiperglucemia marcada se aplaza la cirugía electiva. [[K7 s. 549]] Si la diabetes tipo 1 está por lo demás bien controlada, este aplazamiento puede reducirse a cambiar el orden de la lista quirúrgica. [[K7 s. 549]] Así se gana tiempo para acercar la glucemia a lo normal con una infusión de insulina. [[K7 s. 549]]'],
  ],
  pihti: [
    ['Riesgo trombótico alto', 'Suspensión del anticoagulante', 'Valore el tratamiento puente', 'Algunas válvulas cardiacas mecánicas, o un ictus tromboembólico previo con fibrilación auricular, son ejemplos de riesgo alto en el libro. [[K7 s. 549]] En este grupo, la decisión de pasar a un fármaco de acción corta como puente puede requerir consultar al médico prescriptor y al cirujano. [[K7 s. 549]]'],
    ['Riesgo más bajo', 'Suspensión del anticoagulante', 'Reinicie tras la cirugía', 'Si el riesgo trombótico es menor, el anticoagulante puede suspenderse antes de la cirugía y reiniciarse después de una intervención satisfactoria. [[K7 s. 550]] Los autores subrayan que las indicaciones de puente se han ido reduciendo. [[K7 s. 550]]'],
    ['Stent coronario', 'Tratamiento antiagregante doble', 'Revise el momento de la intervención', 'La retirada brusca de ácido acetilsalicílico junto con clopidogrel u otro antiagregante similar justo después de colocar un stent aumenta el riesgo de infarto agudo de miocardio. [[K7 s. 550]] Como los fármacos, las opciones terapéuticas y las recomendaciones de consenso cambian con frecuencia, ante la duda los autores consultan a cardiología. [[K7 s. 550]] Al valorar el riesgo, considere conjuntamente tras qué intervención coronaria se iniciaron los dos fármacos de la prescripción y si la cirugía es imprescindible. [[K7 s. 550]]'],
    ['Técnica neuroaxial', 'Anticoagulación perioperatoria', 'Determine el momento seguro', 'Se valora el momento seguro para la técnica neuroaxial tanto en el paciente que ya recibe anticoagulantes como en el que iniciará anticoagulación en el entorno perioperatorio. [[K7 s. 549–550]] El documento de consenso de la Sociedad Americana de Anestesia Regional y Medicina del Dolor, que se actualiza con regularidad, y las recomendaciones de la sociedad europea de anestesiología abordan esta decisión. [[K7 s. 550]]'],
  ],
  mide_res: [
    ['Tráquea', 'Los síntomas frecuentes de reflujo pueden influir en la decisión de proteger la vía aérea con intubación traqueal. [[K7 s. 551]]'],
    ['Esófago', 'Si hay antecedentes de reflujo gastroesofágico se pregunta por la frecuencia de los síntomas. [[K7 s. 551]]'],
    ['Esfínter esofágico inferior', 'Los pacientes con enfermedad por reflujo gastroesofágico grave constituyen uno de los grupos con mayor riesgo de aspiración. [[K7 s. 550]]'],
    ['Estómago', 'Si se ha ingerido una comida completa recientemente, el estómago puede no haberse vaciado aún. [[K7 s. 550]]'],
  ],
  mide: [
    ['Comida completa', 'Comida completa en las últimas 6 h', 'Asuma estómago lleno', 'El riesgo de aspiración aumenta en el paciente que ha ingerido recientemente una comida completa y cuyo estómago aún no se ha vaciado. [[K7 s. 550]] Existe consenso en asumir estómago lleno en quienes han ingerido una comida completa en las últimas seis horas y en las gestantes. [[K7 s. 550]]'],
    ['Intervención electiva', 'Paciente sano', 'Cuestione la restricción de líquidos', 'Según el libro, en una intervención electiva no gástrica en un paciente sano no hay datos sólidos que respalden suspender los líquidos más de dos horas antes de la inducción de la anestesia general. [[K7 s. 551]] Los autores señalan esta falta de datos también en cuanto al tipo y la cantidad de líquido. [[K7 s. 551]]'],
    ['Reflujo infrecuente', 'Molestias ocasionales', 'Abordaje habitual', 'Los autores tratan al paciente que solo refiere molestias de reflujo ocasionales como a un paciente que no refiere enfermedad por reflujo. [[K7 s. 551]]'],
    ['Reflujo frecuente', 'Molestias varias veces por semana', 'Mayor riesgo de aspiración', 'Ante síntomas recurrentes y persistentes, los autores eligen el fármaco y la técnica de la vía aérea según el mayor riesgo. [[K7 s. 551]] Sus ejemplos son el citrato de sodio como antiácido sin partículas y la intubación traqueal en lugar de la mascarilla laríngea. [[K7 s. 551]]'],
  ],
  lab: [
    ['Sensibilidad', 'Con enfermedad', 'VP / (VP + FN)', 'Tome como denominador a todos los que tienen la enfermedad. [[K7 s. 553]] La sensibilidad es la proporción de positivos dentro de este grupo y, cuanto mayor es, menor es la proporción de casos de enfermedad que pasan inadvertidos. [[K7 s. 552–553]]'],
    ['Especificidad', 'Sin enfermedad', 'VN / (VN + FP)', 'Tome como denominador a todos los que no tienen la enfermedad. [[K7 s. 553]] La especificidad es la proporción de negativos entre estas personas y, cuanto mayor es, menor es la proporción de falsos positivos. [[K7 s. 552–553]]'],
    ['VPP', 'Prueba positiva', 'VP / (VP + FP)', 'Esta vez el dato de partida es el resultado positivo de la prueba. [[K7 s. 553]] El valor predictivo positivo da la probabilidad de que el paciente con un resultado positivo tenga realmente esa enfermedad. [[K7 s. 553]]'],
    ['VPN', 'Prueba negativa', 'VN / (VN + FN)', 'En el valor predictivo negativo, el denominador incluye a todos los que tienen un resultado negativo. [[K7 s. 553]] Este valor es la probabilidad de que una persona con resultado negativo no tenga la enfermedad. [[K7 s. 553]]'],
  ],
  agiz: [
    ['Incisivos superiores', 'Unos incisivos superiores prominentes sugieren que la intubación traqueal con laringoscopia directa puede ser difícil. [[K7 s. 552]]'],
    ['Lengua', 'Se valora el tamaño de la lengua dentro de la boca; una lengua grande puede dificultar la laringoscopia directa. [[K7 s. 552]]'],
  ],
};

(function () {
  const nav = [['karar','Valoración'],['asa','Estado físico'],['oyku','Anamnesis por sistemas'],['pihti','Antitrombóticos'],['mide','Aspiración'],['agiz','Exploración'],['lab','Laboratorio'],['p1','Part I'],['p2','Part II'],['ozet','Resumen']];
  function sekil(id, baslik) {
    const satirlar = KL01A[id].map(s => '<p><b>'+s[0]+'</b> · '+s[s.length-1]+'</p>').join('');
    return '<div class="viz"><div class="viz-head"><h3>'+baslik+'</h3></div><div data-viz="kl01a_'+id+'">'+satirlar+'</div><p class="viz-cap" aria-live="polite"></p></div>';
  }
  SAYFALAR['dersler/klinik/01a'] = {
    grup:'dersler', eyebrow:'Anestesia clínica · Capítulo 1 · Lección 01a', baslik:'Evaluación preoperatoria, anamnesis, exploración y laboratorio',
    lede:'¿Qué hallazgo modifica el orden de la cirugía, la técnica anestésica o la prueba que solicitará?',
    html: `
<nav class="wrap ders-nav" aria-label="En esta lección">${nav.map(([id,ad])=>'<button type="button" data-scroll="kl01a-'+id+'">'+ad+'</button>').join('')}</nav>
<section class="wrap blk ders-sec" id="kl01a-karar"><h2>¿Qué decisión puede cambiar en la entrevista preoperatoria?</h2>
<p class="intro">La anamnesis y la exploración física muestran qué paciente se beneficiará de un tratamiento antes de la intervención y qué hallazgo modificará el plan anestésico. [[K7 s. 542]] [[K7 s. 544]]</p>
${sekil('karar','Siga la decisión en tres situaciones clínicas')}
${sekil('karar_res','Entrevista y exploración preoperatorias')}
<h3>Inicio de la entrevista</h3>
<p>Registre la lista actual de todos los fármacos utilizados recientemente, las alergias pertinentes y las respuestas a anestesias previas. [[K7 s. 542]] Si los hallazgos clínicos lo requieren, una prueba diagnóstica, una técnica de imagen o la opinión de otro médico completan la valoración. [[K7 s. 544]]</p>
<p>Esta visita es el momento ideal para el primer contacto con el equipo de atención perioperatoria o con el programa de recuperación intensificada tras la cirugía (ERAS). [[K7 s. 544]] Para preparar la cirugía puede ser necesario, además de dejar de fumar, un apoyo nutricional, un programa de ejercicio o el ajuste de la medicación. [[K7 s. 544]] Una preparación insuficiente provoca retrasos evitables, cancelaciones, complicaciones y costes adicionales. [[K7 s. 544]]</p>
<h3>Decisión de aplazar una intervención electiva</h3>
<p>En el ejemplo de la cadera, la pregunta decisiva de la entrevista es esta: ¿qué tratamiento, administrado antes de la cirugía de cadera, puede mejorar el resultado del paciente? [[K7 s. 544]] Los autores indican que solo raramente es necesario cambiar la fecha de la cirugía para tratar de forma específica una enfermedad detectada en la valoración. [[K7 s. 544]]</p>
<p>En el ejemplo de la columna, la decisión depende de que una persona que convive con enfermedades orgánicas graves pueda beneficiarse de la artrodesis. [[K7 s. 544]] Si la intervención propuesta pudiera adelantar la muerte sin mejorar la calidad de vida, esa posibilidad debe reconocerse en la valoración preoperatoria. [[K7 s. 544]]</p>
<h3>Elabore el plan anestésico</h3>
<ul><li><b>Antes de la intervención.</b> Valore el beneficio que la premedicación sedante-hipnótica aportaría a este paciente. [[K7 s. 545]] Tenga en cuenta también, al elaborar el plan, las respuestas y reacciones a anestesias previas registradas durante la entrevista. [[K7 s. 544]]</li>
<li><b>Anestesia general.</b> Determine cómo manejará la vía aérea, qué fármacos empleará en la inducción y el mantenimiento y si la relajación muscular es necesaria o debe evitarse especialmente. [[K7 s. 545]]</li>
<li><b>Anestesia regional o sedación.</b> En el abordaje regional, elija la técnica y los fármacos. [[K7 s. 545]] En la sedación y los cuidados anestésicos monitorizados, planifique el oxígeno suplementario y los sedantes que se utilizarán. [[K7 s. 545]]</li>
<li><b>Durante la intervención.</b> ¿Hay algún requisito de monitorización no estándar, de posición distinta al decúbito supino, de técnica especial o propio del lugar de la intervención? [[K7 s. 545]] Revise el manejo de líquidos y las contraindicaciones relativas o absolutas de determinados fármacos anestésicos. [[K7 s. 545]] Conocer las características del lugar de la intervención y la posición del paciente ayuda a determinar qué preparar además de la monitorización estándar. [[K7 s. 545]]</li>
<li><b>Después de la intervención.</b> Piense de antemano en el tratamiento del dolor agudo y en la necesidad de cuidados intensivos. [[K7 s. 545]] La necesidad de soporte ventilatorio y de monitorización hemodinámica forma parte de este plan. [[K7 s. 545]]</li></ul>
<p>Las dos advertencias del libro al comienzo del capítulo se refieren a cómo aplicar este plan. [[K7 s. 543]] La premedicación se elige con un fin concreto y no se administra por costumbre a todos los pacientes. [[K7 s. 543]] Los registros incompletos, erróneos o ilegibles dificultan innecesariamente la defensa del médico ante una reclamación injusta por mala praxis. [[K7 s. 543]] <a href="#/dersler/klinik/01b">Lección de premedicación y registro perioperatorio →</a></p>
<h3>Entrevista con el paciente y consentimiento</h3>
<p>El anestesista estima el riesgo anestésico y explica el plan relacionándolo con la cirugía y los cuidados posteriores. [[K7 s. 545–546]] La entrevista es también una oportunidad para dar apoyo psicológico al paciente y obtener su consentimiento informado. [[K7 s. 546]]</p>
<p>La responsabilidad de discutir los beneficios y riesgos de la intervención en sí corresponde al cirujano o al médico que realizará el procedimiento. [[K7 s. 542]] Por ejemplo, elegir entre prostatectomía laparoscópica asistida por robot, cirugía abierta, radioterapia y seguimiento exige conocer la bibliografía actual y los recursos del urólogo implicado. [[K7 s. 545–546]]</p></section>

<section class="wrap blk ders-sec" id="kl01a-asa"><h2>Clasificación del estado físico de la ASA</h2>
<p class="intro">En muchos países se utiliza la clasificación del estado físico de la Sociedad Americana de Anestesiólogos (ASA) para expresar el riesgo relativo antes de una sedación consciente o de una anestesia quirúrgica. [[K7 s. 542]] [[K7 s. 546]]</p>
${sekil('asa','Cambie la clase y pruebe el sufijo de intervención urgente')}
<h3>Preguntas para distinguir las clases</h3>
<ul><li>¿La persona con enfermedad sistémica leve puede mantener sus funciones cotidianas o una enfermedad sistémica grave limita parte de ellas? [[K7 s. 546]] La respuesta ayuda a determinar si el paciente pertenece a la segunda o a la tercera clase. [[K7 s. 546]]</li>
<li>¿La amenaza que supone la enfermedad sistémica grave es constante y el paciente está incapacitado por ella? [[K7 s. 546]] Para decidir la cuarta clase, busque ambas características a la vez. [[K7 s. 546]]</li>
<li>¿El paciente está moribundo y no se espera que sobreviva sin cirugía, o tiene muerte encefálica y la intervención se planifica para extraer órganos? [[K7 s. 546]] Al distinguir las dos últimas clases, indique también la finalidad de la intervención. [[K7 s. 546]]</li></ul>
<p>La clasificación se usa desde hace mucho tiempo, es sencilla, reproducible y muestra una fuerte relación con el riesgo perioperatorio. [[K7 s. 546]] Existen también otras herramientas, en especial para valorar el riesgo cardiovascular. [[K7 s. 546]]</p></section>

<section class="wrap blk ders-sec" id="kl01a-oyku"><h2>¿Qué hallazgo de la anamnesis dirigida es importante?</h2>
<p class="intro">Antes de una cirugía electiva, pregunte por la tolerancia al ejercicio, la nutrición y las actividades cotidianas del paciente, y averigüe cómo se recuperó de la anestesia anterior. [[K7 s. 547]]</p>
${sekil('oyku','Seleccione el hallazgo y vea el objetivo de la medida')} 
<p>La anamnesis abarca las funciones cardiaca, pulmonar, endocrina, renal y hepática, así como los trastornos electrolíticos y metabólicos. [[K7 s. 547]] Pregunte aparte por las características anatómicas relevantes para el manejo de la vía aérea o la anestesia regional. [[K7 s. 547]] La ASA y otras organizaciones profesionales actualizan con regularidad sus recomendaciones de valoración general. [[K7 s. 547]]</p>
<h3>Preguntas que abren la anamnesis</h3>
<ul><li><b>Función.</b> «¿Ha notado una disminución de su capacidad para realizar actividad física? ¿Puede realizar sus tareas diarias por sí mismo?» [[K7 s. 547–548]] Conocer por separado la tolerancia al ejercicio y la dependencia funcional también ayuda a identificar a los pacientes con riesgo respiratorio. [[K7 s. 548]]</li>
<li><b>Anestesia previa.</b> «¿Tuvo alguna reacción durante la anestesia? ¿Cómo se recuperó después de la anestesia?» [[K7 s. 544]] [[K7 s. 547]] Además de la experiencia del propio paciente, el antecedente familiar de hipertermia maligna es un dato aparte que puede influir en el plan. [[K7 s. 544]]</li>
<li><b>Preparación.</b> «¿Cómo están su nutrición y su estado funcional? ¿Qué fármacos ha tomado recientemente?» [[K7 s. 544]] [[K7 s. 547]] Las respuestas son el punto de partida para valorar la necesidad de apoyo nutricional, ejercicio o ajuste de la medicación antes de la cirugía. [[K7 s. 544]]</li></ul>
<h3>Valoración cardiovascular</h3>
<p>Decidir una cirugía electiva no modifica por sí solo la indicación de investigar una enfermedad coronaria. [[K7 s. 547–548]] El abordaje general es el mismo que se sigue ante cualquier paciente en una situación clínica similar. [[K7 s. 542]] El Colegio Americano de Cardiología, la Asociación Americana del Corazón y la Sociedad Europea de Cardiología actualizan con regularidad sus recomendaciones de valoración cardiaca preoperatoria. [[K7 s. 547]] Al solicitar una interconsulta, indique la aportación esperada: ¿los hallazgos actuales exigen una valoración más profunda y, si es así, realizar una intervención antes de la cirugía mejora el resultado del paciente? [[K7 s. 547]]</p>
<h3>¿En quién se esperan complicaciones respiratorias?</h3>
<ul><li><b>Características del paciente.</b> Entre los grupos señalados por el Colegio Americano de Médicos figuran las personas de 60 años o más y las que padecen enfermedad pulmonar obstructiva crónica o insuficiencia cardiaca. [[K7 s. 548]] En los pacientes con una tolerancia al ejercicio muy reducida o dependientes de otra persona para sus actividades diarias, también pueden ser necesarias medidas antes y después de la cirugía. [[K7 s. 548]]</li>
<li><b>Paciente e intervención conjuntamente.</b> ASA 3 o 4, el tabaquismo y las intervenciones de más de cuatro horas se asocian con complicaciones respiratorias posoperatorias. [[K7 s. 548]] La cirugía abdominal, torácica, del aneurisma de aorta, de cabeza y cuello y la urgente, así como el uso de anestesia general, también se asocian con el riesgo. [[K7 s. 548]]</li>
<li><b>Manipulación de la vía aérea.</b> En el paciente asmático, sobre todo si el tratamiento es insuficiente, aumenta el riesgo de broncoespasmo durante la manipulación. [[K7 s. 548]]</li>
<li><b>Respiración durante la recuperación.</b> La obesidad y la apnea obstructiva del sueño se asocian con depresión respiratoria e insuficiencia respiratoria posoperatorias. [[K7 s. 548]] En la apnea del sueño, una analgesia adecuada y la monitorización son las herramientas básicas para prevenir la depresión respiratoria. [[K7 s. 548]] Al realizar la valoración del riesgo antes de la cirugía, planifique también cómo se aliviará el dolor del paciente tras la intervención y cómo se vigilará su respiración. [[K7 s. 545]] [[K7 s. 548]]</li></ul>
<h3>La glucemia a corto y largo plazo</h3>
<p>En el paciente diabético que acude a cirugía electiva se suele medir la glucemia la mañana de la intervención. [[K7 s. 548]] En una diabetes conocida el valor puede estar fuera del objetivo, o puede detectarse una medición alta en una persona que no sabe que tiene diabetes tipo 2. [[K7 s. 549]]</p>
<p>La hemoglobina A1c (HbA1c) permite valorar con rapidez si el control de la glucosa a largo plazo es adecuado. [[K7 s. 542]] Cuando está elevada, puede ser útil derivar al paciente a una unidad de diabetes para que reciba educación diabetológica y se ajusten la dieta y la medicación. [[K7 s. 549]] El objetivo de esta consulta es que el paciente conozca su enfermedad y que mejoren tanto su tratamiento diario como su control metabólico. [[K7 s. 549]]</p>
<p>En los pacientes con diabetes tipo 1 seguidos de forma ambulatoria, el control estricto para mantener la glucosa en el rango normal ha mejorado los resultados. [[K7 s. 548]] Los estudios en pacientes críticos han mostrado que en este grupo no debe perseguirse un control igual de estricto. [[K7 s. 548]]</p></section>

<section class="wrap blk ders-sec" id="kl01a-pihti"><h2>¿Cómo modifica el plan el tratamiento antitrombótico?</h2>
<p class="intro">En la anamnesis, aborde por separado el uso de anticoagulantes orales, el tratamiento antiagregante por enfermedad coronaria y el riesgo de hemorragia asociado a la técnica neuroaxial. [[K7 s. 549]]</p>
${sekil('pihti','Abra la rama de decisión según la situación del tratamiento')}
<h3>¿Cuándo debe suspenderse el fármaco?</h3>
<p>Registre los anticoagulantes orales, como warfarina o rivaroxabán, apixabán y dabigatrán. [[K7 s. 549]] En intervenciones más extensas que la cirugía menor, en la mayoría de los pacientes hay que suspender el anticoagulante con antelación para evitar una pérdida excesiva de sangre. [[K7 s. 549]] Valore cuándo suspenderlo y si, mientras tanto, se necesita un fármaco de acción más corta. [[K7 s. 549]]</p>
<p>En pacientes de alto riesgo, el libro describe el tratamiento puente con heparina de bajo peso molecular (por ejemplo, enoxaparina) o con heparina no fraccionada intravenosa. [[K7 s. 549]] En la comparación que los autores hacen para este grupo, el riesgo de muerte por hemorragia excesiva durante el puente es aproximadamente un orden de magnitud menor que el riesgo de muerte o discapacidad por ictus cuando no se hace puente. [[K7 s. 549–550]]</p>
<div class="note plain"><b>Nota del Atlas · Vía de administración.</b> El libro indica la vía «intramuscular» para el puente con enoxaparina; la vía de administración correcta es la subcutánea. [[K7 s. 543]] [[K7 s. 549]]</div>
<h3>Orden entre la intervención coronaria y la cirugía</h3>
<p>Según la recomendación que recoge el libro, salvo en las cirugías urgentes imprescindibles, la cirugía se aplaza al menos un mes después de cualquier intervención coronaria. [[K7 s. 543]] Si se prevé una cirugía en los 12 meses siguientes a la intervención, se recomienda considerar una alternativa al stent liberador de fármaco, que exige un tratamiento antiagregante doble prolongado. [[K7 s. 550]]</p>
<p>Si las intervenciones aún están en fase de planificación, plantee primero esta pregunta: ¿será necesaria otra cirugía en el periodo posterior al tratamiento coronario? [[K7 s. 550]] En el ejemplo de los autores, la elección del tipo de stent influye también en la duración del tratamiento doble, cuya suspensión posterior puede ser problemática. [[K7 s. 550]]</p>
<p>El paciente con enfermedad coronaria y un cáncer de colon resecable ilustra la dificultad de decidir cuándo intervenir. [[K7 s. 550]]</p><p><a href="#/dersler/fizyoloji/72">Lección de fisiología relacionada · Hemostasia</a></p></section>

<section class="wrap blk ders-sec" id="kl01a-mide"><h2>Antecedente de ayuno y de reflujo</h2>
<p class="intro">Desde el artículo de Mendelson de 1946, la aspiración del contenido gástrico se reconoce como una complicación pulmonar de la anestesia quirúrgica que puede tener consecuencias graves. [[K7 s. 550]]</p>
${sekil('mide','Cambie el antecedente y compare el abordaje de la aspiración')}
${sekil('mide_res','Estructuras relacionadas con la aspiración')}
<p>Presentan un riesgo aumentado, en especial, las gestantes en el segundo y tercer trimestre, las personas con el estómago sin vaciar tras una comida reciente y las que sufren enfermedad por reflujo gastroesofágico grave. [[K7 s. 550]] No hay el mismo consenso en todos los detalles del tiempo de ayuno necesario antes de una cirugía electiva. [[K7 s. 550–551]]</p>
<p>La recomendación de ayuno de la ASA obtuvo la aprobación de la mayoría en la asamblea de delegados tras ser rechazada varios años seguidos. [[K7 s. 551]] Algunos anestesistas prefieren una restricción de líquidos más estricta, y la práctica de muchos centros es más restrictiva que la recomendación de la ASA. [[K7 s. 551]]</p>
<p>Según la evidencia sólida que recoge el libro, en las personas sin diabetes que toman hasta dos horas antes de la inducción un líquido con hidratos de carbono y proteínas hay menos náuseas y deshidratación perioperatorias que en las que ayunan más tiempo. [[K7 s. 551]]</p>
<h3>Interprete la ingesta previa de líquidos según el grupo de pacientes</h3>
<p>Antes de utilizar la comparación de dos horas del libro, determine si el paciente está sano y si la intervención es electiva y no gástrica. [[K7 s. 551]] Si se cuestiona el fundamento de suspender los líquidos antes, valore este grupo por separado del paciente que ha tomado una comida completa en las últimas seis horas. [[K7 s. 550–551]]</p>
<p>Cuando el resultado en cuestión son las náuseas y la deshidratación, la comparación es aún más específica: los autores comparan, en personas sin diabetes, las bebidas con hidratos de carbono y proteínas con un ayuno más prolongado. [[K7 s. 551]]</p>
<p>Pregunte por la frecuencia de los síntomas del paciente que refiere reflujo. [[K7 s. 551]] No se conforme con la respuesta a «¿Tiene reflujo?»: distinga entre un síntoma infrecuente y uno que aparece repetidamente en la misma semana. [[K7 s. 551]] El paciente puede haberse autodiagnosticado a partir de publicidad o de una búsqueda en internet, y un diagnóstico establecido por un médico tampoco tiene por qué cumplir los criterios estándar. [[K7 s. 551]]</p></section>

<section class="wrap blk ders-sec" id="kl01a-agiz"><h2>Exploración física y vía aérea</h2>
<p class="intro">La anamnesis orienta la exploración, y esta puede mostrar un hallazgo que no apareció en la anamnesis. [[K7 s. 551]]</p>
${sekil('agiz','Exploración de la vía aérea · Localice dos puntos en la boca')}
<h3>Antes de cualquier anestesia</h3>
<p>Mida la presión arterial, la frecuencia cardiaca, la frecuencia respiratoria y la temperatura corporal incluso en un paciente sano y asintomático. [[K7 s. 551]] Para valorar la vía aérea, el corazón y los pulmones, utilice la inspección, la palpación, la percusión y la auscultación según corresponda. [[K7 s. 551]] Explore la vía aérea antes de cada anestesia. [[K7 s. 552]]</p>
<ul><li><b>Dientes y ajuste de la mascarilla.</b> Registre los dientes móviles o rotos, las coronas, los puentes y las prótesis. [[K7 s. 552]] En el paciente sin dientes o con una anomalía facial evidente, la mascarilla anestésica puede no ajustarse bien a la cara. [[K7 s. 552]]</li>
<li><b>Mandíbula y cuello.</b> Una distancia entre el mentón y el hueso hioides corta, que sugiere micrognatia, o una limitación del movimiento de la articulación temporomandibular o de la columna cervical pueden indicar una laringoscopia directa difícil. [[K7 s. 552]] Un cuello corto o grueso también es relevante en este sentido, y en la valoración suele registrarse la puntuación de Mallampati. [[K7 s. 552]]</li>
<li><b>Zona de la intervención.</b> Antes de realizar una anestesia regional o colocar un dispositivo de monitorización invasiva, explore la anatomía correspondiente. [[K7 s. 551]] Una infección cercana o una anomalía anatómica pueden constituir una contraindicación de la técnica. [[K7 s. 551]] Antes de la anestesia regional, documente los déficits preexistentes con una exploración neurológica breve y dirigida. [[K7 s. 551–552]]</li></ul>
<h3>Traslade el hallazgo de la exploración al plan</h3>
<p>En el registro de los dientes, responda dos preguntas distintas: ¿había ya algún diente móvil o dañado? ¿La prominencia de los incisivos superiores puede dificultar la intubación traqueal? [[K7 s. 552]] Al valorar el ajuste de la mascarilla, en cambio, tenga en cuenta la ausencia de dientes y la forma de la cara. [[K7 s. 552]]</p>
<p>Si está considerando una técnica regional, responda por separado a las preguntas «¿Hay cerca de la zona de la intervención algún hallazgo que pueda impedir la técnica?» y «¿Qué déficit neurológico existe antes de la intervención?». [[K7 s. 551–552]] La primera documenta la idoneidad del procedimiento planificado y la segunda, el estado neurológico basal. [[K7 s. 551–552]]</p>
<p><a href="#/dersler/anatomi/01a">Anatomía · Boca, paladar y nariz</a></p></section>

<section class="wrap blk ders-sec" id="kl01a-lab"><h2>¿Qué pregunta responde un resultado de laboratorio?</h2>
<p class="intro">La anamnesis, la exploración y la intervención planificada determinan qué resultado de prueba puede cambiar el manejo perioperatorio. [[K7 s. 552–553]]</p>
<p>Sensibilidad = VP/(VP + FN); especificidad = VN/(VN + FP); valor predictivo positivo = VP/(VP + FP); valor predictivo negativo = VN/(VN + FN). [[K7 s. 553]]</p>
${sekil('lab','Desplace el umbral · ¿Qué indicador cambia?')}
<h3>Cuatro resultados posibles</h3>
<div class="tbl-wrap"><table class="tbl kl01a-tablo"><thead><tr><th>Resultado de la prueba</th><th>Con enfermedad</th><th>Sin enfermedad</th></tr></thead><tbody>
<tr><th>Positivo</th><td>Verdadero positivo (VP) [[K7 s. 553]]</td><td>Falso positivo (FP) [[K7 s. 553]]</td></tr>
<tr><th>Negativo</th><td>Falso negativo (FN) [[K7 s. 553]]</td><td>Verdadero negativo (VN) [[K7 s. 553]]</td></tr></tbody></table></div>
<p>Una prueba útil identifica un aumento del riesgo que se podría prevenir y que pasaría inadvertido sin la prueba. [[K7 s. 543]] Se espera que en el grupo en el que no se detecta una anomalía, o en el que se detecta y se corrige, el riesgo sea menor. [[K7 s. 552]] Por ello, que un valor esté fuera del intervalo de referencia no demuestra por sí solo que la prueba beneficie al paciente; lo importante es que el resultado distinga un riesgo perioperatorio prevenible. [[K7 s. 552]] Interesa que haya pocos resultados falsos positivos y también pocos falsos negativos. [[K7 s. 552]]</p>
<p>La frecuencia de la enfermedad o de un resultado anómalo varía según la población en la que se aplica la prueba. [[K7 s. 553]] Una prueba sensible y específica se aprovecha mejor cuando el trastorno buscado es lo bastante frecuente como para justificar el coste y las molestias del procedimiento. [[K7 s. 553]]</p>
<h3>¿Dónde encaja un resultado erróneo?</h3>
<p>Localice en la tabla a la persona con prueba positiva pero sin la enfermedad. [[K7 s. 553]] Esta persona entra en el cálculo de la especificidad entre las que no tienen la enfermedad y, en el del valor predictivo positivo, entre las que tienen un resultado positivo. [[K7 s. 553]] En ambos cálculos contribuye al denominador. [[K7 s. 553]]</p>
<p>Fíjese ahora en quien tiene la enfermedad pero obtiene un resultado negativo. [[K7 s. 553]] En el cálculo de la sensibilidad, esta persona está entre las que tienen la enfermedad y, en el valor predictivo negativo, entre las que tienen un resultado negativo. [[K7 s. 553]] Por eso, al leer la pregunta, plantéese primero lo siguiente: «¿Sé si la persona tiene la enfermedad o conozco el resultado de la prueba?». [[K7 s. 553]]</p>
<p>Al defender la solicitud de una prueba, explique qué riesgo podría reducirse si el resultado es anómalo y qué riesgo seguiría siendo desconocido si no se realiza el estudio. [[K7 s. 543]] Por ejemplo, en una cirugía con pérdida de sangre prevista, detectar una anemia con una medición basal cambia una decisión si hay tiempo para tratarla antes de la intervención. [[K7 s. 553]]</p>
<h3>Antes de solicitar una prueba</h3>
<ul><li><b>Paciente asintomático y sano.</b> No se recomiendan las pruebas de laboratorio sistemáticas, pues rara vez cambian el manejo y una desviación sin importancia puede dar lugar a nuevos estudios, retrasos y gastos. [[K7 s. 552]] Algunos médicos solicitan a todos los pacientes análisis de sangre, electrocardiograma y radiografía de tórax con la expectativa de reducir la responsabilidad legal, pero no hay evidencia de que esto sea beneficioso. [[K7 s. 552]]</li>
<li><b>Pérdida de sangre prevista.</b> Antes de una intervención en la que se espera una pérdida de sangre considerable y transfusión, es útil conocer la hemoglobina o el hematocrito basales. [[K7 s. 553]] La medición es especialmente valiosa si hay tiempo hasta la cirugía para corregir la anemia, por ejemplo con suplementos de hierro. [[K7 s. 553]]</li>
<li><b>Posibilidad de embarazo.</b> En las mujeres en edad fértil, la prueba de embarazo de rutina es controvertida, se aplica en muchos centros y requiere el consentimiento de la paciente. [[K7 s. 553]] Una cosa es que la prueba sea habitual en el centro y otra que la paciente haya dado su consentimiento para realizarla. [[K7 s. 553]] La prueba detecta gonadotropina coriónica en orina o suero. [[K7 s. 553]]</li>
<li><b>Otros cribados.</b> No están indicados ni el cribado sistemático del VIH ni los estudios sistemáticos de coagulación. [[K7 s. 553]] El análisis de orina en un paciente sano y asintomático no es coste-efectivo, aunque el libro señala que en al menos una jurisdicción de EE. UU. el análisis de orina preoperatorio es un requisito legal. [[K7 s. 553]]</li></ul></section>
<section class="wrap blk ders-sec" id="kl01a-p1"><h2>Part I · Verdadero/Falso múltiple</h2><p>Responda cada afirmación de forma independiente.</p>
<div class="viz"><div data-viz="mtf" data-q="kl01a-1"></div></div>
<div class="viz"><div data-viz="mtf" data-q="kl01a-2"></div></div>
<div class="viz"><div data-viz="mtf" data-q="kl01a-3"></div></div></section>
<section class="wrap blk ders-sec" id="kl01a-p2"><h2>Part II · SOE 3 · Anestesia clínica</h2>
<div class="card soe-soru"><h3>Caso · Artroplastia de cadera electiva</h3><p>En un paciente de 60 años en espera de una artroplastia total de cadera se detecta angina inestable por enfermedad del tronco coronario izquierdo. [[K7 s. 544]] ¿Cómo discute el orden de las intervenciones y cómo completa la entrevista?</p></div>
<h3>Esquema de respuesta</h3><ol class="iskelet"><li>Averiguo los fármacos actuales, las alergias y la respuesta a anestesias previas, y oriento la exploración según la anamnesis. [[K7 s. 544]]</li>
<li>Establezco la indicación de una valoración cardiaca adicional según el estado clínico del paciente. [[K7 s. 547–548]]</li>
<li>Sopeso el coste de retrasar la intervención electiva; en este ejemplo, realizar primero el baipás coronario puede aumentar la supervivencia. [[K7 s. 544]]</li>
<li>Integro en el plan anestésico las necesidades de vía aérea, técnica, fármacos, monitorización y cuidados posoperatorios. [[K7 s. 545]]</li>
<li>Explico el riesgo anestésico y el plan de cuidados, doy apoyo al paciente y obtengo su consentimiento. [[K7 s. 545–546]] Los beneficios y riesgos de las opciones quirúrgicas los discute el médico que realizará el procedimiento. [[K7 s. 545]]</li></ol>
<div class="note"><b>Dibuje/Explique.</b> Partiendo de la cirugía electiva de cadera, muestre con flechas el hallazgo cardiaco y la decisión que modifica el orden de las intervenciones. [[K7 s. 544]]</div>
<div class="note plain"><b>Posibles preguntas adicionales.</b> ¿Cómo cambia el coste del retraso en la resección de un cáncer de páncreas? [[K7 s. 547]] ¿Cómo influye la pérdida de sangre prevista en la elección de la prueba basal? [[K7 s. 553]] ¿Qué hallazgos de la exploración afectan al ajuste de la mascarilla y cuáles a la laringoscopia directa? [[K7 s. 552]]</div></section>
<section class="wrap blk ders-sec" id="kl01a-ozet"><h2>Resumen</h2><ul class="ozet">
<li>Valore primero si el paciente se beneficiará de un tratamiento antes de la cirugía y el beneficio esperado de la intervención. [[K7 s. 544]]</li>
<li>La clase ASA informa del riesgo relativo; la intervención urgente se indica añadiendo una E a la clase. [[K7 s. 546–547]]</li>
<li>Ante el riesgo de complicaciones respiratorias, planifique el abandono del tabaco antes de la cirugía y el uso de técnicas de expansión pulmonar después de ella. [[K7 s. 548]]</li>
<li>La suspensión del anticoagulante, el tratamiento puente y el momento de la técnica neuroaxial requieren decisiones distintas. [[K7 s. 549–550]]</li>
<li>Valore el riesgo de aspiración junto con la última comida, el embarazo y el patrón de los síntomas de reflujo. [[K7 s. 550–551]]</li>
<li>Explore la vía aérea antes de cada anestesia y base la elección de las pruebas en la anamnesis, la exploración y la intervención. [[K7 s. 552–553]]</li></ul>
<div data-viz="tamam" data-modul="klinik" data-bolum="01a"></div>
<nav class="ders-gec" aria-label="Entre lecciones"><a href="#/dersler/klinik">← Índice</a><a href="#/dersler/klinik/01b">Siguiente: Premedicación, documentación perioperatoria y discusión de casos →</a></nav></section>`
  };

  function soru(no,kok,kaynak,veriler) {
    return {no,kok,kaynak,kagit:'Paper B · Anestesia clínica',onermeler:veriler.map(([t,d,n])=>({t,d,n}))};
  }
  VERI.sorular['kl01a-1'] = soru(1,'Entrevista preoperatoria y clasificación ASA','[[K7 s. 544–547]]',[
    ['Discutir los beneficios y riesgos de las opciones quirúrgicas es responsabilidad del anestesista.',false,'Las opciones de intervención las discute el cirujano o el médico que realiza el procedimiento. [[K7 s. 545]]'],
    ['La lista actual de fármacos utilizados recientemente forma parte de la valoración.',true,'La lista de fármacos, las alergias y la respuesta a la anestesia previa se registran conjuntamente. [[K7 s. 544]]'],
    ['ASA 3 describe una enfermedad sistémica grave que causa cierta limitación funcional.',true,'La combinación de cierta pérdida de función y una enfermedad sistémica grave corresponde a la tercera clase. [[K7 s. 546]]'],
    ['ASA 5 describe a un donante de órganos con muerte encefálica.',false,'El paciente con muerte encefálica cuyos órganos se extraerán para donación es ASA 6. [[K7 s. 546]]'],
    ['El sufijo E de la clase ASA indica una intervención electiva.',false,'El sufijo E indica una intervención urgente. [[K7 s. 547]]']
  ]);
  VERI.sorular['kl01a-2'] = soru(2,'Sistemas orgánicos y riesgo perioperatorio','[[K7 s. 547–551]]',[
    ['La decisión de realizar una cirugía electiva no modifica por sí sola la indicación de investigar una enfermedad coronaria.',true,'La indicación es la misma que en otros pacientes en una situación clínica similar. [[K7 s. 547–548]]'],
    ['Una cirugía de más de cuatro horas se asocia con complicaciones respiratorias posoperatorias.',true,'Que la duración de la cirugía supere las cuatro horas es uno de los factores de riesgo que enumera el libro. [[K7 s. 548]]'],
    ['La HbA1c refleja únicamente la glucosa de la mañana de la cirugía.',false,'La HbA1c sirve para valorar si el control de la glucosa a largo plazo es adecuado. [[K7 s. 549]]'],
    ['Suspender bruscamente el tratamiento antiagregante doble justo después de colocar un stent coronario aumenta el riesgo de infarto.',true,'La retirada brusca del tratamiento en el periodo inmediato tras el stent eleva el riesgo de infarto agudo de miocardio. [[K7 s. 550]]'],
    ['Los autores consideran que el paciente con síntomas de reflujo varias veces por semana tiene un mayor riesgo de aspiración.',true,'Ante síntomas recurrentes, los autores eligen el fármaco y la técnica de la vía aérea según el mayor riesgo. [[K7 s. 551]]']
  ]);
  VERI.sorular['kl01a-3'] = soru(3,'Interpretación de la exploración y las pruebas','[[K7 s. 551–553]]',[
    ['En el paciente sin dientes, la mascarilla anestésica se ajusta mejor a la cara.',false,'La ausencia de dientes sugiere que el ajuste de la mascarilla puede ser deficiente. [[K7 s. 552]]'],
    ['Antes de la anestesia regional, una exploración neurológica dirigida documenta los déficits basales.',true,'La exploración sirve para registrar el déficit existente antes de la intervención. [[K7 s. 551–552]]'],
    ['En el cálculo de la sensibilidad, el denominador son todas las pruebas positivas.',false,'El denominador de la sensibilidad es el conjunto de las personas que realmente tienen la enfermedad. [[K7 s. 553]]'],
    ['Una prueba con alta especificidad tiene una tasa baja de falsos positivos.',true,'Con una especificidad alta, quienes no tienen la enfermedad rara vez obtienen un resultado positivo. [[K7 s. 552]]'],
    ['La prueba de embarazo preoperatoria requiere el consentimiento de la paciente.',true,'Que se realice de forma rutinaria en muchos centros no elimina la necesidad de obtener el consentimiento de la paciente. [[K7 s. 553]]']
  ]);
})();
