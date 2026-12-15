VERI.sorular = VERI.sorular || {};
VERI.sorular['kl24a-1'] = {
  no: 1, kok: 'Evalúe los resultados de los programas ERAS.', kagit: 'Paper B · Anestesia clínica', kaynak: '[[K7 s. 2093–2099]]',
  onermeler: [
    {t:'La fecha de alta mide directamente la recuperación funcional del paciente.', d:false, n:'La estancia hospitalaria también depende de decisiones administrativas y de la organización de la atención. [[K7 s. 2098]]'},
    {t:'Las intervenciones con un beneficio limitado por separado pueden potenciar sus efectos al combinarse.', d:true, n:'La acumulación de ganancias marginales es el fundamento de la atención coordinada. [[K7 s. 2096]]'},
    {t:'El modelo de casa quirúrgica perioperatoria termina cuando el paciente sale de la planta.', d:false, n:'El modelo continúa tras la recuperación completa, hasta que el equipo de atención primaria se hace cargo del paciente. [[K7 s. 2093]]'},
    {t:'La tasa de reingresos puede usarse para vigilar el éxito del programa.', d:true, n:'Junto con los reingresos se vigilan la frecuencia y la gravedad de las complicaciones. [[K7 s. 2098]]'},
    {t:'Está establecido que ERAS mejora los resultados oncológicos.', d:false, n:'Los datos apuntan a un posible beneficio. [[K7 s. 2098]]'},
  ],
};
VERI.sorular['kl24a-2'] = {
  no: 2, kok: '¿Qué afirmaciones sobre la consulta preoperatoria son verdaderas?', kagit: 'Paper B · Anestesia clínica', kaynak: '[[K7 s. 2099–2102]]',
  onermeler: [
    {t:'El tratamiento del paciente que toma un betabloqueante debe mantenerse en el periodo perioperatorio.', d:true, n:'La recomendación se aplica a los pacientes que ya toman un betabloqueante. [[K7 s. 2101]]'},
    {t:'Se recomienda suspender bruscamente la estatina en el periodo perioperatorio.', d:false, n:'Las estatinas parecen reducir las complicaciones cardiovasculares y no deben suspenderse bruscamente. [[K7 s. 2101]]'},
    {t:'Al asesoramiento para dejar de fumar puede añadirse terapia sustitutiva con nicotina.', d:true, n:'K7 cita la terapia sustitutiva con nicotina como ejemplo de apoyo farmacológico en el programa intensivo de deshabituación tabáquica. [[K7 s. 2101]]'},
    {t:'La participación de la familia es importante en la educación del paciente.', d:true, n:'Para que el programa sea eficaz, el paciente y su familia deben desempeñar un papel activo en la atención. [[K7 s. 2100]]'},
    {t:'Tras algunas operaciones, la incidencia de dolor posquirúrgico persistente puede superar el 30%.', d:true, n:'La toracotomía y la amputación se encuentran entre estas intervenciones. [[K7 s. 2099]]'},
  ],
};
VERI.sorular['kl24a-3'] = {
  no: 3, kok: 'Evalúe la ingesta preoperatoria de líquidos y de hidratos de carbono.', kagit: 'Paper B · Anestesia clínica', kaynak: '[[K7 s. 2102–2103]]',
  onermeler: [
    {t:'El efecto de la maltodextrina sobre la resistencia a la insulina también se ha demostrado en la cirugía mínimamente invasiva.', d:false, n:'Los datos recogidos en el libro no mostraron una reducción de la resistencia a la insulina en este grupo. [[K7 s. 2102]]'},
    {t:'Repartir la bebida a lo largo de varias horas debilita la respuesta insulínica buscada.', d:true, n:'Beber a sorbos durante horas no genera una respuesta suficiente para reducir la resistencia a la insulina. [[K7 s. 2102]]'},
    {t:'El límite de dos horas para los líquidos claros corresponde a pacientes con bajo riesgo de aspiración.', d:true, n:'Las guías permiten líquidos claros hasta dos horas antes de la inducción en pacientes con bajo riesgo de aspiración pulmonar. [[K7 s. 2102]]'},
    {t:'Las bebidas con hidratos de carbono simples reducen la resistencia a la insulina tanto como la maltodextrina.', d:false, n:'No se observó la misma reducción con hidratos de carbono simples. [[K7 s. 2102]]'},
    {t:'En el estudio de voluntarios sobre el volumen gástrico, la comparación se hizo con el ayuno nocturno.', d:true, n:'El volumen gástrico residual dos horas después de la bebida resultó similar al volumen tras el ayuno nocturno. [[K7 s. 2102–2103]]'},
  ],
};

// Her seçim için klinik gerekçe hem bileşenin açıklamasında hem de ilk HTML'de bulunur.
const KL24A_DALLAR = {
  program: [
    ['Estancia hospitalaria','Fecha de alta','Factores clínicos y administrativos','La estancia hospitalaria es un resultado fácil de seguir, pero en muchos sistemas la fecha de alta depende más de los trámites administrativos y del funcionamiento del hospital que de la recuperación clínica. [[K7 s. 2098]]'],
    ['Complicaciones','Frecuencia y gravedad','Resultado clínico del programa','Registrar cuántos pacientes presentan complicaciones y cuál es su gravedad ayuda a evaluar el efecto del programa sobre los resultados de la atención. [[K7 s. 2098]]'],
    ['Reingreso','Regreso al hospital','Resultado tras el alta','La disminución de la frecuencia de reingresos tras aplicar el programa es también uno de los indicadores de éxito. [[K7 s. 2098]]'],
    ['Resultado oncológico','Hallazgos prometedores','Posible beneficio','Hay datos que sugieren que los resultados oncológicos tras la cirugía pueden mejorar, pero el libro lo presenta como un posible beneficio. [[K7 s. 2098]]'],
  ],
  ekip: [
    ['Decisión','Decisión quirúrgica','Preparación con el paciente y su familia','En el modelo de casa quirúrgica perioperatoria (PSH), la atención comienza con el diagnóstico quirúrgico y la decisión de operar, e incluye la preparación para la intervención. [[K7 s. 2093]] [[K7 s. 2099]]'],
    ['Intervención','Entre las unidades asistenciales','Coordinación','El anestesiólogo integra el tratamiento médico del paciente con el manejo anestésico y los cuidados quirúrgicos, y con frecuencia asume la coordinación entre los equipos. [[K7 s. 2099]]'],
    ['Traspaso','Recuperación completa','Regreso a la atención primaria','Una vez recuperado por completo el paciente, su médico habitual de atención primaria asume el seguimiento y concluye el proceso PSH. [[K7 s. 2093]]'],
  ],
  stres: [
    ['Bloqueo neuroaxial','↓ Transmisión nociceptiva','↓ Respuesta al estrés','Impedir la transmisión nociceptiva con un anestésico local por vía intratecal o epidural atenúa las respuestas metabólica, inflamatoria y neuroendocrina a la cirugía. [[K7 s. 2094]]'],
    ['Bloqueo periférico','Se bloquea la vía aferente','↓ Necesidad de opioides','El anestésico local administrado en inyección única o en infusión continua interrumpe la transmisión nociceptiva aferente en el nervio periférico y reduce la necesidad de opioides sistémicos y sus efectos adversos. [[K7 s. 2094]]'],
    ['Manejo de líquidos','Exceso o restricción excesiva de líquidos','Aumentan el riesgo y la gravedad del íleo','La fluidoterapia dirigida por objetivos puede ser útil en cirugía mayor cuando se prevén grandes desplazamientos de líquidos o en pacientes con alto riesgo de complicaciones gastrointestinales. [[K7 s. 2095]]'],
  ],
  risk: [
    ['Evaluar al paciente','Comorbilidad y tipo de cirugía','Datos bioquímicos','Los sistemas de puntuación específicos de cada intervención combinan las enfermedades concomitantes, el tipo de cirugía y los datos bioquímicos para predecir la morbilidad y la mortalidad posoperatorias. [[K7 s. 2101]]'],
    ['Comparar instituciones','Ajuste por riesgo','Resultados entre centros','Sistemas como el NSQIP del American College of Surgeons y la base de datos nacional de la Society of Thoracic Surgeons permiten comparar los resultados de los centros teniendo en cuenta el riesgo de los pacientes. [[K7 s. 2101]]'],
    ['Revisar el tratamiento','Tratamiento en curso','Betabloqueante y estatina','En el paciente que ya toma un betabloqueante, el tratamiento debe mantenerse en el periodo perioperatorio. [[K7 s. 2101]] Las estatinas parecen reducir las complicaciones cardiovasculares posoperatorias y no deben suspenderse bruscamente en el periodo perioperatorio. [[K7 s. 2101]]'],
  ],
  aliskanlik: [
    ['Tabaco','Asesoramiento y apoyo farmacológico','Programa intensivo de 3–4 semanas','Los programas intensivos de 3–4 semanas, que combinan apoyo farmacológico, como la terapia sustitutiva con nicotina, con asesoramiento al paciente, dan mejores resultados que una intervención breve realizada una sola vez antes de la operación. [[K7 s. 2101–2102]]'],
    ['Alcohol','Apoyo psicológico y farmacológico','↓ Riesgo de síndrome de abstinencia','Pueden emplearse métodos psicológicos y farmacológicos para ayudar al paciente con consumo excesivo de alcohol a dejarlo y para reducir el riesgo de síndrome de abstinencia alcohólica. [[K7 s. 2102]]'],
  ],
  icecek: [
    ['Cirugía abierta','Estrés quirúrgico marcado','Posible ↓ de la resistencia','Los resultados favorables con la maltodextrina se han obtenido sobre todo en operaciones que generan una respuesta intensa al estrés, como las intervenciones abdominales abiertas. [[K7 s. 2102]]'],
    ['Mínimamente invasiva','Maltodextrina','No se observó reducción de la resistencia','En los estudios recogidos en el libro, la maltodextrina administrada antes de la cirugía mínimamente invasiva no atenuó la resistencia a la insulina. [[K7 s. 2102]]'],
    ['Azúcar simple','Hidrato de carbono simple','Sin el mismo efecto','La composición de la bebida importa; con bebidas de hidratos de carbono simples no se logra una reducción de la resistencia a la insulina como la observada con la maltodextrina. [[K7 s. 2102]]'],
    ['Toma durante horas','Sorbos pausados','Respuesta insulínica insuficiente','Debe enseñarse al paciente a tomar la bebida de hidratos de carbono en poco tiempo; si la bebe a sorbos durante horas, no se genera una respuesta insulínica suficiente para reducir la resistencia a la insulina. [[K7 s. 2102]]'],
  ],
  zaman: [
    ['Ejemplo con maltodextrina','2–3 h antes','50 g de maltodextrina','En el ejemplo del libro, se administran 50 g de maltodextrina 2–3 h antes de la inducción anestésica. [[K7 s. 2102]] Este intervalo refleja la práctica de los estudios que examinaron los efectos metabólicos de los hidratos de carbono. [[K7 s. 2102]]'],
    ['Límite para líquidos claros','2 h antes','Bajo riesgo de aspiración','En la recomendación de ayuno que recoge K7, las dos horas son el tiempo que se deja entre la toma de líquidos claros y la inducción en un paciente con bajo riesgo de aspiración. [[K7 s. 2102]] Al interpretar esta recomendación hay que indicar el riesgo de aspiración pulmonar del paciente. [[K7 s. 2102]]'],
  ],
  mide: [
    ['Ayuno nocturno','Ayuno nocturno','Volumen de comparación','En voluntarios sanos se evaluó mediante resonancia magnética el volumen gástrico residual tras el ayuno nocturno, con una media de 21 mL. [[K7 s. 2102–2103]]'],
    ['Bebida con HC','400 mL · maltodextrina al 12,5%','Volumen similar tras 2 h','Dos horas después de tomar por vía oral 400 mL de maltodextrina al 12,5%, el volumen que permanecía en el estómago fue similar al medido tras el ayuno nocturno. [[K7 s. 2102–2103]]'],
  ],
};

function kl24aSekil(ad, baslik, dip) {
  const dallar = KL24A_DALLAR[ad].map(([etiket, , , metin]) => '<p><b>' + etiket + '</b> · ' + metin + '</p>').join('');
  return '<div class="viz kl24a-sekil"><div class="viz-head"><h3>' + baslik + '</h3></div><div data-viz="kl24a_' + ad + '">' + dallar + '</div><p class="viz-cap" aria-live="polite"></p>' + (dip ? '<p class="viz-foot">' + dip + '</p>' : '') + '</div>';
}

SAYFALAR['dersler/klinik/24a'] = {
  grup:'dersler', eyebrow:'Clínica · Capítulo 24 · Lección 24a', baslik:'Desarrollo de ERAS y optimización preoperatoria',
  lede:'¿Cómo planifica la preparación de un paciente para la operación? ¿Qué resultados utiliza para valorar si la recuperación continúa tras el alta?',
  html:`
<nav class="wrap ders-nav" aria-label="En esta lección">
<button data-scroll="kl24a-program">ERAS y sus resultados</button><button data-scroll="kl24a-ekip">Continuidad de la atención</button><button data-scroll="kl24a-stres">Dolor e íleo</button><button data-scroll="kl24a-risk">Riesgo y tratamientos</button><button data-scroll="kl24a-aliskanlik">Tabaco y alcohol</button><button data-scroll="kl24a-icecek">Hidratos de carbono</button><button data-scroll="kl24a-mide">Líquidos claros</button><button data-scroll="kl24a-p1">Part I</button><button data-scroll="kl24a-p2">Part II</button><button data-scroll="kl24a-ozet">Resumen</button></nav>
<section class="wrap blk ders-sec" id="kl24a-program"><h2>¿Cómo se mide el éxito de ERAS?</h2>
<p class="intro">La recuperación mejorada tras la cirugía (ERAS) reúne en un plan de atención común intervenciones que por separado pueden aportar pequeños beneficios. [[K7 s. 2096]]</p>
${kl24aSekil('program','Rueda ERAS: componentes de los tres periodos y medidas de resultado','Los componentes de la Figura 48–1 de K7 se muestran en un dibujo propio; los puntos en movimiento simbolizan la acumulación de componentes. [[K7 s. 2096–2098]]')}
<p>Los avances en cirugía y anestesia han reducido con el tiempo la mortalidad y la morbilidad perioperatorias, una vez tenido en cuenta el riesgo del paciente. [[K7 s. 2095–2096]] Para lograr menos complicaciones y una recuperación más rápida, distintas disciplinas deben trabajar juntas durante toda la atención perioperatoria. [[K7 s. 2096]]</p>
<ul><li><b>Acumulación de ganancias marginales.</b> La analgesia, el apoyo nutricional y la fisioterapia pueden tener por separado un beneficio limitado; aplicados de forma coordinada, sus efectos pueden sumarse o reforzarse mutuamente. [[K7 s. 2096]]</li>
<li><b>Vía común.</b> Programa de recuperación mejorada (ERP), atención quirúrgica por vía rápida y ERAS son los nombres de este enfoque multidisciplinar. [[K7 s. 2096]] Las prácticas basadas en la evidencia garantizan la continuidad de la atención y aceleran la recuperación al reducir la variabilidad de la práctica, la disfunción orgánica y las complicaciones posoperatorias. [[K7 s. 2093]] [[K7 s. 2096]]</li>
<li><b>Adhesión al programa.</b> Una alta adhesión a la vía asistencial se asocia con mejores resultados posoperatorios, una recuperación más rápida y menores costes. [[K7 s. 2096]] Los primeros programas se desarrollaron para la cirugía colorrectal y la cirugía cardiaca, y después se extendieron a la mayoría de las áreas de cirugía mayor. [[K7 s. 2099]] Las sociedades de especialidades quirúrgicas han publicado guías y documentos de consenso específicos para cada intervención. [[K7 s. 2099]]</li></ul>
<div class="tbl-wrap"><table class="tbl"><caption>Componentes de ERAS (K7 Figura 48–1) [[K7 s. 2097]]</caption><tr><th>Periodo</th><th>Componentes</th></tr>
<tr><td>Preoperatorio</td><td>Educación del paciente y optimización médica; evitar la preparación intestinal sistemática; carga de hidratos de carbono, acortamiento del ayuno; abandono del tabaco</td></tr>
<tr><td>Intraoperatorio</td><td>Sin premedicación o con premedicación de acción corta; anestésicos de acción rápida; normotermia; anestesia regional; cirugía mínimamente invasiva; profilaxis de NVPO; manejo de líquidos y sangre</td></tr>
<tr><td>Posoperatorio</td><td>Profilaxis de TVP; alimentación y movilización precoces; analgesia multimodal con ahorro de opioides; revisar la necesidad de catéteres y drenajes; prevención del íleo, procinéticos; auditoría de la adhesión y de los resultados; criterios de alta y plan posterior</td></tr></table></div>
<p>Hay pocas investigaciones que definan en qué punto se completa la recuperación en una enfermedad quirúrgica concreta, y el consenso sobre las medidas de resultado adecuadas es limitado. [[K7 s. 2098]]</p>
<details class="kl24a-yorum"><summary>Una unidad ha empezado a dar el alta más pronto. ¿Qué datos valoraría en conjunto?</summary><p>Al interpretar el día del alta, separe el funcionamiento del hospital de los pasos de la recuperación quirúrgica y médica. [[K7 s. 2098]] En el mismo periodo, evalúe la frecuencia y la gravedad de las complicaciones y los reingresos. [[K7 s. 2098]] Pregunte también en qué medida los pacientes siguieron la vía asistencial; una de las características asociadas a buenos resultados es la aplicación conjunta de las intervenciones planificadas. [[K7 s. 2096]]</p></details></section>

<section class="wrap blk ders-sec" id="kl24a-ekip"><h2>De la decisión quirúrgica a la atención primaria</h2>
<p class="intro">La casa quirúrgica perioperatoria es un modelo de equipo centrado en el paciente, considerado una evolución de los ERP, que adapta algunos componentes de ERAS a las condiciones asistenciales locales. [[K7 s. 2093]] [[K7 s. 2099]]</p>
${kl24aSekil('ekip','Recorrido del paciente en la casa quirúrgica perioperatoria','Esquemático. El anestesiólogo asume la coordinación entre las unidades asistenciales. [[K7 s. 2093]] [[K7 s. 2099]]')}
<div class="viz kl24a-sekil"><div class="viz-head"><h3>Educación y consulta preoperatorias</h3></div><div data-viz="kl24a_gorusme"></div><p class="viz-cap">Participación del paciente y la familia, materiales y coordinación del equipo. [[K7 s. 2099–2101]]</p></div>
<p>La tarea del anestesiólogo comienza por optimizar el estado clínico del paciente antes de la operación y evitar un ayuno innecesario. [[K7 s. 2099]] Atenuar la respuesta neuroendocrina al estrés durante la operación y tratar después el dolor y otros síntomas con varios métodos forman parte del mismo plan. [[K7 s. 2099]] La reducción del dolor, la movilización precoz y el retorno a la alimentación oral aceleran la recuperación. [[K7 s. 2099]]</p>
<p>Esta función, que conecta las unidades asistenciales, exige que la formación en anestesiología, de especialidad y de subespecialidad, abarque la totalidad de la atención perioperatoria. [[K7 s. 2099]]</p>
<h3>¿Cómo participan el paciente y la familia en la consulta?</h3>
<ul><li>Para que el programa sea eficaz, el paciente y su familia deben colaborar con el equipo y desempeñar un papel activo en la atención. [[K7 s. 2100]]</li><li>Imparta la educación en la lengua materna del paciente, evitando la jerga médica; los materiales impresos bien preparados, los vídeos y los contenidos en línea facilitan la presentación del programa. [[K7 s. 2100]]</li><li>Los mensajes de texto y las aplicaciones de orientación del paciente que propone el libro ayudan tanto a organizar la atención como a evaluar la calidad de la atención y el desempeño del equipo. [[K7 s. 2100–2101]]</li></ul>
<details class="kl24a-yorum"><summary>El paciente recibió el alta pronto. ¿Con quién debe coordinarse el equipo hasta el final del proceso asistencial?</summary><p>Siga el mismo plan asistencial desde el equipo que prepara al paciente para la operación hasta el que realiza la intervención y, de ahí, hasta la unidad que vigila la recuperación. [[K7 s. 2093]] El momento del traspaso a la atención primaria es la recuperación completa del paciente. [[K7 s. 2093]] Las orientaciones que llegan al paciente y a su familia también forman parte de esta continuidad; los materiales preparados en su lengua materna refuerzan la educación presencial. [[K7 s. 2100–2101]]</p></details></section>

<section class="wrap blk ders-sec" id="kl24a-stres"><h2>Analgesia, movimiento y función intestinal</h2>
<p class="intro">La magnitud de la respuesta al estrés quirúrgico depende de la intensidad del estímulo, de la hipotermia y del estrés psicológico; el bloqueo neural y una cirugía menos invasiva pueden atenuar esta respuesta. [[K7 s. 2094]]</p>
${kl24aSekil('stres','Transmisión nociceptiva, lugar del bloqueo y respuesta al estrés','Las barras y la curva del íleo son esquemáticas, no valores medidos; las intervenciones que atenúan la respuesta al estrés figuran en la Figura 48–2 de K7. [[K7 s. 2094–2095]] [[K7 s. 2098]]')}
<div class="viz kl24a-sekil"><div class="viz-head"><h3>Movilización precoz y epidural torácica</h3></div><div data-viz="kl24a_mobilizasyon"></div><p class="viz-cap">Marcha precoz sin sonda nasogástrica y con bomba de epidural torácica. [[K7 s. 2094–2095]]</p></div>
<ul><li><b>Respuesta al estrés y vías para atenuarla (Figura 48–2).</b> El estrés quirúrgico provoca dolor, catabolismo, alteración inmunitaria, náuseas y vómitos, íleo, deterioro de la función pulmonar, aumento de las demandas cardiacas, alteración de la coagulación y la fibrinólisis, disfunción cerebral, cambios en el equilibrio de líquidos, alteración del sueño y fatiga. [[K7 s. 2098]] La atenúan: la cirugía mínimamente invasiva; el bloqueo neural aferente (infiltración local, bloqueos nerviosos periféricos, epidural/espinal); las intervenciones farmacológicas (analgesia multimodal no opioide, antieméticos, glucocorticoides, estatinas, betabloqueo, agonistas α<sub>2</sub>, insulina y agentes anabólicos, nutrición, anestésicos locales sistémicos); la prevención de la hipotermia, la optimización de líquidos pre- e intraoperatoria y los hidratos de carbono preoperatorios. [[K7 s. 2098]]</li>
<li><b>Epidural torácica.</b> En las intervenciones abdominales abiertas y torácicas mayores, el bloqueo epidural torácico con anestésico local proporciona una analgesia potente, facilita la movilización y reduce la frecuencia y la gravedad del íleo. [[K7 s. 2094]]</li>
<li><b>Dolor en reposo y en movimiento.</b> Añadir una dosis baja de opioide al anestésico local epidural proporciona mejor analgesia que el opioide sistémico en ambas situaciones. [[K7 s. 2094]] Al disminuir el consumo de opioides sistémicos y sus efectos adversos, el paciente se mueve antes y puede alimentarse por vía oral; se acelera el regreso al ejercicio y se atenúa la pérdida de masa corporal. [[K7 s. 2094]]</li>
<li><b>Cirugía ortopédica.</b> En las intervenciones ambulatorias y con ingreso en las que se busca una recuperación rápida, se emplea con frecuencia el bloqueo periférico en inyección única o continuo; puede acelerar la recuperación y mejorar la analgesia y la satisfacción del paciente. [[K7 s. 2095]]</li>
<li><b>Analgesia multimodal.</b> El objetivo de combinar clases de fármacos con mecanismos distintos es reducir el dolor y sus consecuencias mediante efectos aditivos o sinérgicos. [[K7 s. 2094]]</li>
<li><b>Lidocaína intravenosa.</b> Para obtener efectos analgésicos, antihiperalgésicos y antiinflamatorios, el libro recoge un bolo IV de 100 mg o de 1,5–2 mg/kg, seguido de una infusión IV continua de 1,5–3 mg/kg/h o de 2–3 mg/min. [[K7 s. 2094]] <a href="#/dersler/farmakoloji/11b">Farmacología de los anestésicos locales</a></li>
<li><b>Adición de AINE.</b> Añadir un antiinflamatorio no esteroideo al opioide sistémico reduce el dolor y la necesidad de opioides; se observan menos náuseas y vómitos, sedación y retención urinaria. [[K7 s. 2094–2095]] En cambio, puede aumentar el riesgo de hemorragia gastrointestinal y de la herida, y pueden alterarse la función renal y la cicatrización. [[K7 s. 2095]] <a href="#/dersler/farmakoloji/10c">Farmacología de los AINE</a></li>
<li><b>Quién administra el opioide.</b> En comparación con el opioide parenteral que administra la enfermera a demanda, la analgesia controlada por el paciente proporciona mejor control del dolor, mayor satisfacción y menos efectos adversos de los opioides. [[K7 s. 2095]]</li></ul>
<h3>Dos problemas que retrasan la recuperación</h3>
<p><b>Íleo.</b> El íleo posoperatorio retrasa el regreso a la nutrición enteral, causa molestias importantes al paciente y es una de las causas más frecuentes de estancia prolongada y de gastos hospitalarios evitables. [[K7 s. 2095]] Incluso en la cirugía gastrointestinal debe evitarse, si es posible, la sonda nasogástrica y, si hace falta, mantenerla muy poco tiempo. [[K7 s. 2095]] Que la analgesia multimodal reduzca la necesidad de opioides puede acortar el íleo e incluso evitarlo por completo. [[K7 s. 2095]]</p>
<p><b>Dolor posquirúrgico persistente.</b> El dolor se convierte en un problema crónico cuando supera de forma notable el periodo habitual de recuperación de 1–2 meses o el seguimiento posoperatorio habitual. [[K7 s. 2093]] [[K7 s. 2099]] Tras la amputación, la toracotomía, la mastectomía y la reparación de la hernia inguinal, su frecuencia puede superar el 30%. [[K7 s. 2099]] Aunque no se conoce con certeza la causa, se han descrito factores de riesgo; el control multimodal del dolor durante el periodo perioperatorio se recomienda con frecuencia como enfoque protector. [[K7 s. 2099–2100]]</p>
<div class="tbl-wrap"><table class="tbl"><caption>Factores de riesgo del dolor posquirúrgico persistente (K7 Figura 48–3) [[K7 s. 2100]]</caption><tr><th>Periodo</th><th>Factores de riesgo</th></tr>
<tr><td>Preoperatorio</td><td>Ansiedad, catastrofismo, depresión, genética, alteración de la modulación del dolor, traumas vitales, otros cuadros de dolor, privación de sueño, estrés</td></tr>
<tr><td>Operación y periodo de recuperación</td><td>Lesión nerviosa, isquemia tisular, técnica quirúrgica, técnica anestésica, facilitación o amplificación del dolor, estado proinflamatorio</td></tr>
<tr><td>Periodo posoperatorio tardío</td><td>Dolor posoperatorio/hiperalgesia, quimioterapia o radioterapia, reintervención, factores psicosociales</td></tr></table></div>
<details class="kl24a-yorum"><summary>Cuando el dolor disminuye tras una cirugía abdominal, ¿qué funciones vigila además?</summary><p>Evalúe el control del dolor durante el movimiento tanto como el confort en reposo; se ha descrito el beneficio de combinar anestésico local epidural y una dosis baja de opioide para ambos. [[K7 s. 2094]] La reducción de la carga de opioides sistémicos se refleja en la capacidad del paciente para levantarse y reanudar la alimentación oral. [[K7 s. 2094]] Si la alimentación se retrasa, considere el íleo y el efecto de una fluidoterapia tanto excesiva como demasiado restringida. [[K7 s. 2095]]</p></details></section>

<section class="wrap blk ders-sec" id="kl24a-risk"><h2>Riesgo del paciente y tratamientos en curso</h2>
<p class="intro">Reducir la probabilidad de complicaciones favorece la recuperación quirúrgica; con este fin, la evaluación preoperatoria también aborda el estado funcional y fisiológico del paciente. [[K7 s. 2101]]</p>
${kl24aSekil('risk','Elija el objetivo de la evaluación','Esquema. El ejemplo de los centros muestra el ajuste por riesgo y no procede del libro. [[K7 s. 2101]]')}
<p>Las guías internacionales que evalúan el riesgo de complicaciones cardiovasculares, respiratorias y metabólicas se han estudiado en detalle. [[K7 s. 2101]] En cambio, se ha abordado comparativamente menos cómo medir y mejorar el estado funcional y fisiológico del paciente antes de la operación. [[K7 s. 2101]]</p>
<details class="kl24a-yorum"><summary>Dos centros tienen tasas de complicaciones diferentes. ¿Cómo lo interpreta?</summary><p>Al usar una puntuación específica de la intervención para estimar el riesgo posoperatorio individual, se responde a una pregunta distinta de la que se plantea al comparar los resultados de los centros. [[K7 s. 2101]] En la primera destacan las comorbilidades del paciente, la operación planificada y los datos bioquímicos; en la segunda se necesita un sistema que ajuste la comparación según el riesgo de los pacientes. [[K7 s. 2101]]</p></details></section>

<section class="wrap blk ders-sec" id="kl24a-aliskanlik"><h2>Planificar la consulta sobre tabaco y alcohol</h2>
<p class="intro">El tabaquismo, el abuso de sustancias y el consumo excesivo de alcohol son factores de riesgo de complicaciones posoperatorias. [[K7 s. 2101]]</p>
${kl24aSekil('aliskanlik','Calendario y beneficio del programa de deshabituación','La reducción relativa del 41% se dibuja como 100 → 59; la curva del alcohol es esquemática. [[K7 s. 2101–2102]]')}
<p>Al evaluar el riesgo quirúrgico y las enfermedades concomitantes, surge la oportunidad de modificar los hábitos que afectan a la salud y a la calidad de vida del paciente a corto y largo plazo. [[K7 s. 2101]] Las intervenciones perioperatorias pueden reducir el riesgo de complicaciones y el coste, y acelerar la recuperación. [[K7 s. 2101]]</p>
<p><b>¿Qué significa el 41%?</b> En el metaanálisis que recoge el libro, el abandono del tabaco antes de la operación, con independencia del tipo de cirugía, se asoció con una reducción del 41% de las complicaciones posoperatorias. [[K7 s. 2101]] Esta ganancia se observó en particular en los problemas de cicatrización y en las complicaciones pulmonares. [[K7 s. 2101]]</p>
<details class="kl24a-yorum"><summary>Si el paciente pregunta «¿Basta un consejo breve?», ¿qué le dice?</summary><p>En la consulta, explique cómo dejar de fumar puede reducir las complicaciones de la herida y las pulmonares. [[K7 s. 2101]] A continuación, explique al paciente el programa en el que el asesoramiento y el apoyo farmacológico se ofrecen juntos durante semanas. [[K7 s. 2101–2102]] Si además hay consumo excesivo de alcohol, un objetivo distinto de la consulta es reducir el riesgo de síndrome de abstinencia al dejar el alcohol. [[K7 s. 2102]]</p></details></section>

<section class="wrap blk ders-sec" id="kl24a-icecek"><h2>¿Qué cabe esperar de la bebida de hidratos de carbono?</h2>
<p class="intro">El ayuno preoperatorio y el estrés quirúrgico producen resistencia a la insulina; aportar suficientes líquidos y energía puede atenuar la resistencia a la insulina posoperatoria. [[K7 s. 2102]]</p>
${kl24aSekil('icecek','Cambie el tipo de cirugía, la bebida o la forma de tomarla','La curva de insulina y las barras de resistencia son esquemáticas; las direcciones proceden de K7. [[K7 s. 2102]]')}
<div class="viz kl24a-sekil"><div class="viz-head"><h3>Bebida preoperatoria con hidratos de carbono</h3></div><div data-viz="kl24a_karbonhidrat"></div><p class="viz-cap">Bebida clara con hidratos de carbono hasta 2 h antes de la inducción. [[K7 s. 2102]]</p></div>
<p>En los hallazgos preliminares, por ejemplo con 50 g de maltodextrina administrados 2–3 h antes de la inducción, la ingesta preoperatoria de hidratos de carbono resultó segura. [[K7 s. 2102]] En estos estudios disminuyeron la resistencia a la insulina, la sensación de hambre, la fatiga y las náuseas y vómitos posoperatorios. [[K7 s. 2102]] También se ha descrito un efecto favorable de las bebidas de hidratos de carbono sobre la recuperación de la función intestinal e inmunitaria. [[K7 s. 2102]]</p>
${kl24aSekil('zaman','Tiempo sin líquidos respecto a la hora de la inducción','Los tiempos se calculan a partir de los intervalos de 2 h y de 2–3 h indicados en el libro. [[K7 s. 2102–2103]]')}
<details class="kl24a-yorum"><summary>«¿Cualquier bebida que contenga hidratos de carbono cumple la misma función?»</summary><p>Indique primero la bebida estudiada y la magnitud del estrés que genera la cirugía. [[K7 s. 2102]] Después explique al paciente cómo debe tomar la bebida; tomarla a sorbos durante horas no genera la respuesta que reduce la resistencia a la insulina. [[K7 s. 2102]] La reducción de la sensación de hambre o de la fatiga y el cambio en la resistencia a la insulina son resultados distintos examinados en los estudios. [[K7 s. 2102]]</p></details></section>

<section class="wrap blk ders-sec" id="kl24a-mide"><h2>Riesgo de aspiración y coste del ayuno prolongado</h2>
<p class="intro">El posible beneficio del ayuno recomendado para reducir la aspiración pulmonar en la inducción debe valorarse junto con los perjuicios de no poder tomar líquidos durante mucho tiempo. [[K7 s. 2102]]</p>
${kl24aSekil('mide','Volumen gástrico residual en el estudio de RM','La velocidad de vaciado es esquemática; los valores extremos (400 mL, 12,5%, 2 h, media de 21 mL) proceden de K7. [[K7 s. 2102–2103]]')}
<ul><li><b>Ayuno nocturno.</b> No dar líquidos tras el ayuno de la noche provoca deshidratación, sobre todo en quienes se han sometido a preparación intestinal mecánica; el paciente puede sentir malestar, somnolencia y mareo al ponerse de pie. [[K7 s. 2102]]</li>
<li><b>Tiempo hasta la inducción.</b> Las guías de EE. UU. y de otros países que recoge K7 permiten líquidos claros hasta dos horas antes de la inducción anestésica en pacientes con bajo riesgo de aspiración pulmonar. [[K7 s. 2102]] En voluntarios sanos, los estudios de resonancia magnética han respaldado la seguridad de administrar en ese momento líquidos claros, bebidas de hidratos de carbono o ambos. [[K7 s. 2102–2103]]</li>
<li><b>Grupo de diabéticos estudiado.</b> Esta práctica también se ha probado en pacientes con diabetes mellitus tipo 2 sin complicaciones, sin hallazgos que indiquen un aumento del riesgo de aspiración. [[K7 s. 2103]]</li>
<li><b>Dificultad en la práctica.</b> A pesar de los estudios clínicos que muestran que el ayuno prolongado perjudica la recuperación, persiste la indicación de no tomar nada por vía oral después de medianoche (NPO) y la adhesión a las recomendaciones de ayuno basadas en la evidencia sigue siendo baja. [[K7 s. 2103]]</li></ul>
<details class="kl24a-yorum"><summary>¿Se espera que no quede líquido en el estómago a las dos horas?</summary><p>El resultado medido en el estudio de RM es el volumen del líquido que queda en el estómago; el punto de comparación es el volumen gástrico de los voluntarios tras el ayuno nocturno. [[K7 s. 2102–2103]] Que el volumen hallado dos horas después de tomar la bebida sea similar a ese valor contribuye a la evaluación de la seguridad. [[K7 s. 2102–2103]] Al explicar el plazo al paciente, cuente hacia atrás desde la inducción anestésica planificada en lugar de tomar la medianoche como punto de partida. [[K7 s. 2102–2103]]</p></details></section>

<section class="wrap blk ders-sec" id="kl24a-p1"><h2>Part I · Verdadero/Falso múltiple</h2>
<div class="viz"><div data-viz="mtf" data-q="kl24a-1"></div></div>
<div class="viz"><div data-viz="mtf" data-q="kl24a-2"></div></div>
<div class="viz"><div data-viz="mtf" data-q="kl24a-3"></div></div></section>
<section class="wrap blk ders-sec" id="kl24a-p2"><h2>Part II · SOE 3 · Anestesia clínica</h2>
<div class="card soe-soru"><h3>Pregunta inicial</h3><p>Está en la consulta previa a una cirugía colorrectal abierta. El paciente pregunta: «¿No puedo beber ni agua después de medianoche?». ¿Cómo explica al paciente y a su familia el riesgo de aspiración, el plan de nutrición y el resto de la preparación? [[K7 s. 2099–2103]]</p></div>
<h3>Esquema de respuesta</h3><ol class="iskelet">
<li>Evalúe el riesgo de aspiración; si es bajo, explique que se permiten líquidos claros hasta dos horas antes de la inducción. [[K7 s. 2102]]</li>
<li>Si se va a realizar preparación intestinal, explique la posibilidad de deshidratación y de mareo al ponerse de pie. [[K7 s. 2102]]</li>
<li>Si se prevé administrar maltodextrina, indique la cantidad, el momento respecto a la inducción y el motivo de tomarla en poco tiempo. [[K7 s. 2102]]</li>
<li>Revise el estado funcional, el tratamiento en curso con betabloqueante o estatina y el apoyo para dejar el tabaco o el alcohol. [[K7 s. 2101–2102]]</li>
<li>Converse con el paciente y su familia, en su propia lengua, sobre los objetivos de movilización precoz, control del dolor y regreso a la alimentación oral. [[K7 s. 2099–2100]]</li></ol>
<div class="note"><b>Dibuje/Explique.</b> Sitúe la inducción al final de la línea temporal; marque por separado el límite horario para tomar líquidos claros en pacientes con bajo riesgo de aspiración y el ejemplo de maltodextrina del libro. [[K7 s. 2102]]</div>
<div class="note plain"><b>Posibles preguntas adicionales.</b> ¿Esperaría el mismo beneficio metabólico en la cirugía mínimamente invasiva? [[K7 s. 2102]] Aparte de la fecha de alta, ¿qué otros dos resultados clínicos vigilaría? [[K7 s. 2098]]</div></section>
<section class="wrap blk ders-sec" id="kl24a-ozet"><h2>Resumen</h2><ul class="ozet">
<li>El fundamento de ERAS es la acumulación de pequeñas ganancias en las distintas fases de la atención. [[K7 s. 2096]]</li>
<li>La gravedad de las complicaciones y los reingresos aportan información que la fecha de alta por sí sola no puede dar. [[K7 s. 2098]]</li>
<li>En la consulta preoperatoria, incluya al paciente y a su familia en el plan y evalúe el estado funcional, los tratamientos y los hábitos. [[K7 s. 2100–2102]]</li>
<li>Valore el límite de líquidos claros según el riesgo de aspiración, y el beneficio metabólico esperado de la bebida de hidratos de carbono según el tipo de cirugía. [[K7 s. 2102]]</li></ul>
<div data-viz="tamam" data-modul="klinik" data-bolum="24a"></div>
<nav class="ders-gec" aria-label="Entre lecciones"><a href="#/dersler/klinik/23h">← Bloqueos de la pared abdominal (TAP, vaina del recto y cuadrado lumbar)</a><a href="#/dersler/klinik/24b">Siguiente: Estrategias ERAS intraoperatorias: respuesta al estrés, anestesia regional y fluidoterapia dirigida por objetivos →</a></nav></section>`,
};
