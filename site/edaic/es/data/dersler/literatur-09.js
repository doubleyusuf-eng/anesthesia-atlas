VERI.sorular = VERI.sorular || {};
(function () {
  'use strict';
  const ref = n => '[[L10 s. ' + n + ']]';
  const p = (n, s) => '<p>' + s + ' ' + ref(n) + '</p>';
  const liste = (n, satirlar) => '<ul>' + satirlar.map(s => '<li>' + s + ' ' + ref(n) + '</li>').join('') + '</ul>';
  function tablo(n, basliklar, satirlar) {
    return '<table class="lt09-tablo"><thead><tr>' + basliklar.map(s => '<th scope="col">' + s + '</th>').join('') +
      '</tr></thead><tbody>' + satirlar.map(s => {
        const hucreler = s.split('|');
        return '<tr>' + hucreler.map((v,i) => i === 0 ? '<th scope="row">' + v + '</th>' : '<td>' + v + (i === hucreler.length - 1 ? ' ' + ref(n) : '') + '</td>').join('') + '</tr>';
      }).join('') + '</tbody></table>';
  }
  const bolumler = [
    ['risk','Identificar el riesgo'], ['azalt','Reducir el riesgo'], ['koru','Profilaxis en el adulto'], ['tedavi','Rescate y alta'],
    ['cocuk','Decisión en el niño'], ['kurum','Aplicación en el centro'], ['p1','Part I'], ['p2','Part II'], ['ozet','Resumen']
  ];
  function sekil(ad, baslik) {
    return '<div class="viz"><div class="viz-head"><h3>' + baslik + '</h3></div><div data-viz="lt09_' + ad + '"></div><p class="viz-cap"></p></div>';
  }
  VERI.sorular['lt09-1'] = {
    no:1, kagit:'Paper B · Medicina perioperatoria', kok:'Evalúe el riesgo y la profilaxis en el adulto.', kaynak:ref(2),
    onermeler:[
      {t:'Dos factores de Apfel sitúan al paciente en el grupo de riesgo alto.',d:false,n:'Uno o dos factores suponen riesgo intermedio; tres o cuatro, riesgo alto. [[L10 s. 2]]'},
      {t:'Las náuseas en la URPA suman un punto a la puntuación de NVPA.',d:true,n:'La puntuación de riesgo tras el alta, de cinco componentes, incluye las náuseas en la recuperación. [[L10 s. 3]]'},
      {t:'El momento recomendado para la dexametasona profiláctica en el adulto es la inducción.',d:true,n:'Se administran 4–8 mg IV en la inducción; el nivel de evidencia es A1 tanto para la dosis como para el momento de administración. [[L10 s. 4]]'},
      {t:'Una bebida con hidratos de carbono ofrece mayor protección frente a las NVPO que un líquido claro.',d:false,n:'En esta comparación no se demostró un beneficio adicional (C1). [[L10 s. 4]]'},
      {t:'La semivida del palonosetrón es de unas 40 horas.',d:true,n:'La semivida larga ayuda a comprender el efecto tardío de una dosis única. [[L10 s. 4]]'}
    ]
  };
  VERI.sorular['lt09-2'] = {
    no:2, kagit:'Paper B · Medicina perioperatoria', kok:'Decida cómo manejar las NVPO que aparecen tras la profilaxis.', kaynak:ref(7),
    onermeler:[
      {t:'En el rescate se elige una clase farmacológica distinta de la usada en la profilaxis.',d:true,n:'La primera opción del panel es un tratamiento de rescate de otra clase. [[L10 s. 7]]'},
      {t:'El parche de escopolamina es adecuado para el tratamiento de rescate rápido.',d:false,n:'Como el parche tarda en hacer efecto, no es adecuado para el rescate agudo. [[L10 s. 7]]'},
      {t:'Si hay una alternativa, una vez transcurridas seis horas se da prioridad a repetir el mismo fármaco de acción corta.',d:false,n:'La repetición solo puede considerarse si han pasado más de seis horas y no hay alternativa. [[L10 s. 7]]'},
      {t:'Tras el fracaso de la profilaxis con ondansetrón, una dosis de 10 mg de amisulprida ha resultado eficaz.',d:true,n:'El nivel de evidencia de este uso es A3. [[L10 s. 8]]'},
      {t:'Se recomienda administrar una segunda dosis de palonosetrón en la URPA.',d:false,n:'El panel recomienda evitar una nueva dosis de palonosetrón de acción prolongada en la URPA. [[L10 s. 7]]'}
    ]
  };
  VERI.sorular['lt09-3'] = {
    no:3, kagit:'Paper B · Anestesia pediátrica', kok:'Evalúe el enfoque para prevenir los vómitos en el niño.', kaynak:ref(11),
    onermeler:[
      {t:'En el niño sin factores de riesgo, el panel recomienda observación sin fármacos.',d:false,n:'En este grupo el panel recomienda profilaxis con un solo fármaco, preferentemente ondansetrón o dexametasona. [[L10 s. 11]]'},
      {t:'En el cálculo de POVOC, la cirugía de estrabismo suma un punto.',d:true,n:'El tipo de cirugía es uno de los cuatro criterios. [[L10 s. 9]]'},
      {t:'Si se administra ondansetrón profiláctico a 0,1 mg/kg en el niño, el límite superior es 4 mg.',d:true,n:'En la tabla de dosis pediátricas, el nivel de evidencia de esta pauta es A1. [[L10 s. 10]]'},
      {t:'En el niño con uno o dos factores de riesgo pueden usarse ondansetrón y dexametasona juntos.',d:true,n:'El panel recomienda dos fármacos en este grupo de riesgo. [[L10 s. 11]]'},
      {t:'Con tres o más factores de riesgo se prioriza reducir el riesgo basal.',d:true,n:'Junto con dos fármacos se intensifica la reducción del riesgo; los datos que respaldan el uso sistemático de un tercer fármaco son limitados. [[L10 s. 11]]'}
    ]
  };
  SAYFALAR['dersler/literatur/09'] = {
    grup:'dersler', eyebrow:'Literatura actual · Grupo internacional de consenso sobre NVPO (con el apoyo de la ASER y el aval de la SAMBA y otras sociedades) · 2026',
    baslik:'Quinta guía de consenso sobre NVPO',
    lede:'En un paciente que presenta náuseas en la recuperación pese a la profilaxis, ¿qué fármaco elegiría? La respuesta depende de la evaluación del riesgo previa a la cirugía y de la clase de antieméticos ya administrados. [[L10 s. 7]]',
    html:`
<nav class="wrap ders-nav" aria-label="Secciones de la lección">${bolumler.map(([id,ad]) => '<button type="button" data-scroll="lt09-' + id + '">' + ad + '</button>').join('')}</nav>
<section class="wrap blk ders-sec" id="lt09-risk"><h2>1. Determinar el riesgo de NVPO del paciente</h2>
<div class="note"><b>Ficha de la guía</b>
${p(1,'El resumen ejecutivo, elaborado por el grupo internacional y multidisciplinar de consenso de Gan TJ, Jin Z, Ayad S y colaboradores, se publicó en el número 3 del volumen 143 (2026) de Anesthesia &amp; Analgesia (497–513).')}
${p(1,'El ámbito abarca desde la prevención de las náuseas y vómitos posoperatorios (NVPO) en adultos y niños sometidos a cirugía hasta las náuseas y vómitos posteriores al alta (NVPA).')}
${p(2,'El método consiste en una búsqueda según los principios Cochrane, la presentación de los resultados conforme a PRISMA 2020 y PRISMA-S, y una gradación de la evidencia según el sistema de dolor agudo de la ASA de la versión anterior.')}
${p(2,'Los siete encabezados principales recogen el consenso del panel; los grados formados por una letra y un número se refieren, en el texto, al hallazgo correspondiente o, en la tabla, a la dosis y al momento de administración.')}
${p(1,'La actualización aborda conjuntamente los nuevos factores de riesgo, la elección de combinaciones, el manejo pediátrico, el coste de la atención y los programas de recuperación mejorada.')}
</div>
<ul>
<li>NVPO: un punto por cada factor (sexo femenino, no fumar, antecedentes de NVPO o cinetosis, uso posoperatorio de opioides). [[L10 s. 2]]</li>
<li>Para las NVPA se suma un punto por cada factor: sexo femenino, edad inferior a 50 años, antecedente de NVPO, uso de opioides en la URPA, náuseas en la URPA. [[L10 s. 3]]</li>
</ul>
${sekil('risk','¿Cómo cambian los riesgos de NVPO y NVPA al aumentar la puntuación de Apfel?')}
${p(2,'Recomendación 1: las herramientas de evaluación del riesgo y los protocolos ajustados al riesgo reducen la frecuencia de NVPO (B1).')}
${p(2,'En el cálculo de Apfel, el sexo femenino, no fumar, los antecedentes de NVPO o cinetosis y el uso posoperatorio de opioides suman un punto cada uno.')}
${p(2,'Con puntuación cero el riesgo es bajo; con uno o dos, intermedio; con al menos tres, alto.')}
${p(2,'Las puntuaciones de cero a cuatro corresponden a probabilidades aproximadas de NVPO del 10%, 20%, 40%, 60% y 80%, respectivamente.')}
${p(2,'Los sistemas de recordatorio pueden mejorar el cumplimiento del algoritmo basado en el riesgo, pero los factores de riesgo pasados por alto y la interpretación distinta de los criterios pueden hacer que la profilaxis quede incompleta.')}
${p(2,'La aplicación más amplia de la profilaxis multimodal cobra sentido sobre todo a medida que aumentan los datos de seguridad de los antieméticos, en particular en dosis perioperatorias, y es compatible con un protocolo de riesgo bien aplicado.')}
<h3>¿Qué datos completan la puntuación del paciente?</h3>
${liste(2,[
'La cirugía bariátrica, la colecistectomía laparoscópica, las intervenciones urológicas y la artroplastia de rodilla se asocian a un riesgo aumentado (B1).',
'La cirugía de mama y las intervenciones ginecológicas y obstétricas también se tienen en cuenta en la evaluación del riesgo.',
'En series observacionales se han notificado una menor probabilidad de NVPO con la clase III de estado físico de la ASA y menos NVPO con hemoglobina y hematocrito elevados (B1).',
'En un estudio, el valor más discriminativo del hematocrito fue >39,3%, y se observó mayor riesgo al aumentar los cocientes neutrófilos/linfocitos y plaquetas/linfocitos (B1).',
'En un análisis emparejado, las NVPO fueron menores con índice de masa corporal >25 y >30 kg/m², aunque quienes se someten a cirugía bariátrica constituyen un grupo de riesgo alto (B1).',
'Evitar la hipotensión intraoperatoria (B1) y el manejo hemodinámico dirigido por objetivos (A1) pueden reducir el riesgo.'
])}
${p(3,'No se espera que añadir nuevas variables al modelo poblacional mejore la predicción, pero el aumento de la presión intracraneal o la fijación de la mandíbula con alambres pueden agravar las consecuencias individuales del vómito.')}
${p(3,'Las diferencias genéticas relacionadas con CYP2D6 y con los receptores de serotonina, dopamina y acetilcolina pueden asociarse al riesgo y a la respuesta a los fármacos; no está claro cómo se incorporarían a la puntuación.')}
${p(3,'Se observó que los pacientes de nivel socioeconómico bajo recibían menos antieméticos incluso tras ajustar por otros factores; la atención estandarizada puede reducir las diferencias en el acceso al tratamiento.')}
${p(3,'Aunque la frecuencia de NVPO en gestantes que recibieron anestesia general para cirugía no obstétrica fue similar a la de las no gestantes, a las gestantes se les administró menos profilaxis.')}
<h3>¿Cómo cambia el riesgo tras el alta?</h3>
${p(3,'Como el paciente dado de alta no tiene acceso a un antiemético intravenoso (IV) de acción rápida ni a atención directa, las NVPA son un riesgo importante.')}
${p(3,'En la escala de NVPA se suma un punto por cada uno de los siguientes factores: sexo femenino, edad inferior a 50 años, antecedente de NVPO, uso de opioides en la URPA y náuseas en la URPA.')}
${p(3,'Las probabilidades aproximadas de NVPA para puntuaciones de cero a cinco son, respectivamente, 10%, 20%, 30%, 50%, 60% y 80%.')}
${p(3,'También pueden asociarse las náuseas tras el alta en una ocasión previa, la duración de la cirugía, el uso de antieméticos en la URPA y el dolor tras llegar a casa.')}
</section>
<section class="wrap blk ders-sec" id="lt09-azalt"><h2>2. Reducir el riesgo basal con el plan anestésico</h2>
${p(3,'La recomendación 2 busca reducir, antes de elegir un antiemético, el riesgo generado por el mantenimiento anestésico y la analgesia.')}
<ul>
<li>Entre las opciones de mantenimiento y analgesia figuran la TIVA con propofol, la analgesia multimodal que reduce el consumo de opioides y las técnicas regionales. [[L10 s. 3]]</li>
<li>Otras opciones son el cristaloide adicional y el uso de sugammadex al revertir el bloqueo neuromuscular. [[L10 s. 3–4]]</li>
</ul>
${sekil('azalt','Mantenimiento con propofol y aporte de cristaloides')}
${p(3,'El riesgo del paciente con anestesia intravenosa total (TIVA) solo con propofol es comparable al del paciente con anestesia volátil más un antagonista de 5-HT₃ o droperidol (A1).')}
${p(3,'Tanto la TIVA con propofol como la perfusión de propofol a dosis subhipnóticas son también eficaces en combinación con otro antiemético (A2).')}
<h3>¿En qué condiciones resulta útil la técnica analgésica?</h3>
${liste(3,[
'El paracetamol (A1), la ketamina intraoperatoria (A1) y la perfusión de esmolol (A2) son opciones del plan analgésico que reducen el riesgo de NVPO.',
'El beneficio de la perfusión de lidocaína se ha demostrado en intervenciones abdominales laparoscópicas y no puede generalizarse a otras cirugías (A1).',
'Los antiinflamatorios no esteroideos y los inhibidores de la ciclooxigenasa-2 reducen el riesgo (A1), pero en la cirugía gastrointestinal, al elegir un fármaco no selectivo se tiene en cuenta la posibilidad de fuga anastomótica.',
'Los gabapentinoides a dosis bajas, con pregabalina <300 mg o gabapentina <900 mg al día, redujeron el riesgo de NVPO aunque no se demostrara una analgesia significativa (A1).',
'La anestesia sin opioides reduce las NVPO respecto de la anestesia basada en opioides (A1); su beneficio relativo frente a la analgesia multimodal que reduce el consumo de opioides no está claro.',
'La analgesia epidural reduce el riesgo (A1), pero la mezcla que incluye un opioide conlleva más riesgo que la epidural con anestésico local solo (B1).',
'El bloqueo del plano del músculo transverso del abdomen (A1), el bloqueo del cuadrado lumbar (A1) y la infiltración continua de la herida (A3) antes de la cirugía abdominal son otras opciones.'
])}
${p(3,'El mantenimiento con óxido nitroso aumenta el riesgo de NVPO (A1); no se demostró cambio del riesgo cuando se usa solo durante el despertar (A3).')}
${p(4,'El uso de sugammadex al revertir el bloqueo neuromuscular reduce la frecuencia y la intensidad de las NVPO, sobre todo en la URPA (A1).')}
${p(4,'El cristaloide adicional reduce las NVPO precoces y tardías (A1); en la cirugía mayor de más de tres horas, el coloide puede ser más eficaz (A1).')}
${p(4,'En pacientes gastrectomizados, la fluidoterapia guiada por el volumen sistólico redujo tanto las NVPO como la necesidad de antieméticos (A3).')}
${p(4,'La bebida con hidratos de carbono no aportó un beneficio adicional respecto del líquido claro (C1), y el oxígeno suplementario perioperatorio tampoco redujo el riesgo en una revisión de ensayos aleatorizados (C1).')}
</section>
<section class="wrap blk ders-sec" id="lt09-koru"><h2>3. Aplicar profilaxis con dos intervenciones en el adulto con riesgo</h2>
${p(4,'La recomendación 3 pide emplear dos intervenciones en el adulto con cualquier riesgo de NVPO.')}
<ul>
<li>Combinación de ejemplo: dexametasona 4–8 mg en la inducción y ondansetrón 4 mg al final de la cirugía. [[L10 s. 4–5]]</li>
</ul>
${sekil('koru','¿Cuántos fármacos se eligen en el adulto con riesgo?')}
${p(8,'La figura 2 muestra que con uno o dos factores de riesgo se combinan dos fármacos con medidas para reducir el riesgo basal y que con al menos tres factores se administran tres o cuatro fármacos y se intensifican al máximo esas medidas.')}
${p(6,'El panel considera limitada la evidencia clínica de añadir un tercer o cuarto fármaco y hace especial hincapié en actuar sobre todos los factores de riesgo modificables en el paciente de riesgo alto.')}
${p(7,'En esta decisión se sopesan las necesidades de personal y equipamiento y el coste, junto con las consecuencias que el vómito tendría para ese paciente.')}
<h3>Dosis y momento de la profilaxis en el adulto</h3>
${p(4,'La tabla 1 indica por separado el grado de evidencia de la dosis y del momento de administración. Para algunos fármacos solo se indica el de la dosis. La FDA no ha aprobado todas las opciones respaldadas por la evidencia para la indicación de NVPO.')}
${tablo(4,['Fármaco','Dosis profiláctica · evidencia','Momento de administración'],[
'Aprepitant|40–80 mg por vía oral o 32 mg IV · A1|Inducción · A2',
'Amisulprida|5 mg IV · A2|Según la ficha técnica',
'Dexametasona|4–8 mg IV · A1|Inducción · A1',
'Dimenhidrinato|25–50 mg IV · A1|Momento no especificado; según el preparado disponible puede considerarse una dosis de 62,5 mg',
'Droperidol|0,625 mg IV · A1|Final de la cirugía · A1',
'Efedrina|0,5 mg/kg por vía intramuscular (IM) · A2|No especificado en la tabla',
'Granisetrón|0,1–3 mg IV · A1|Final de la cirugía · A1',
'Haloperidol|0,5 mg a menos de 2 mg, IM o IV · A1|No especificado',
'Metoclopramida|10 mg · A1|Según la ficha técnica',
'Ondansetrón|4 mg IV o 16 mg en comprimido bucodispersable · A1|IV al final de la cirugía (A1); comprimido oral 1 hora antes de la inducción',
'Palonosetrón|0,075 mg IV · A1|Según la ficha técnica',
'Prometazina|6,25 mg · A2|No especificado',
'Ramosetrón|0,3 mg IV · A1|Final de la cirugía · A2',
'Rolapitant|70–200 mg por vía oral · A3|Inducción',
'Escopolamina|Parche transdérmico · A1|La noche anterior o 2 horas antes de la cirugía · A1',
'Tropisetrón|2 mg IV · A1|Antes de la inducción'
])}
<h3>Al elegir el fármaco: duración del efecto y efectos adversos</h3>
${p(4,'Los antagonistas de los receptores 5-HT₃ de serotonina previenen en general mejor el vómito que la náusea, y la cefalea es un efecto adverso frecuente.')}
${p(4,'El ondansetrón se administra lentamente por vía IV; como fármaco único se ha mostrado más eficaz que la dexametasona y con menos efectos adversos que la proclorperazina o el droperidol.')}
${p(4,'En una serie retrospectiva de 32.737 pacientes tratados con ondansetrón, incluidos 4.331 con QTc basal >450 ms, no se registraron episodios de torsades de pointes ni muertes directamente atribuibles al fármaco.')}
${p(4,'La semivida del palonosetrón es de 40 horas; previene las NVPO en las primeras 24 horas mejor que una dosis única de ondansetrón y tiene un efecto similar al del ondansetrón repetido cada ocho horas.')}
${p(4,'Se ha notificado que 1 microgramo/kg de palonosetrón puede ser más eficaz en el paciente obeso, pero la dosis estándar recomendada es 0,075 mg.')}
${p(4,'El granisetrón 2–3 mg resultó más eficaz que el ondansetrón sobre todo en las NVPO tardías, mientras que el ramosetrón 0,3 mg fue superior al ondansetrón 4 mg y similar o superior al de 8 mg.')}
${p(4,'El tropisetrón es superior al ondansetrón en la prevención del vómito posoperatorio (VPO) (A1), mientras que en las NVPO tardías el palonosetrón es más eficaz.')}
${p(5,'La dexametasona es uno de los cinco fármacos más eficaces en monoterapia para prevenir el vómito (A1); la dosis de 8 mg parece ofrecer el beneficio antiemético y analgésico más favorable.')}
${p(5,'La dexametasona en dosis única de hasta 8 mg no aumentó el riesgo de infección de la herida ni sistémica, incluso en pacientes con diabetes (A1).')}
${p(5,'En la diabetes, el aumento transitorio de la glucosa es de unos 2 mmol/L (36 mg/dL), y no se ha demostrado relación entre este aumento y un deterioro de la cicatrización.')}
${p(5,'La amisulprida es eficaz en profilaxis a 5 mg (A2); 10 mg es la dosis de rescate recomendada por la FDA y es eficaz en el paciente que recibió profilaxis con un fármaco distinto de los antagonistas de la dopamina (A3).')}
${p(5,'Hasta una dosis de 10 mg IV, sola o en combinación, no se observaron una prolongación del QTc clínicamente significativa ni efectos adversos extrapiramidales.')}
${p(5,'El droperidol lleva una advertencia en recuadro por el riesgo de muerte cardiaca súbita, pero en una evaluación retrospectiva de más de 20.000 pacientes no hubo aumento de taquicardia ventricular polimorfa ni de muerte con 0,625 mg.')}
${p(5,'El efecto del droperidol a dosis antiemética sobre el QT es similar al del ondansetrón, y su administración conjunta no aumentó el riesgo notificado de prolongación del QT.')}
${p(5,'Con 0,5–2 mg IV, la eficacia y el efecto sobre el QT del haloperidol son similares a los de los antagonistas de 5-HT₃ (A1) y es más eficaz que la dexametasona (A3); administrarlo en la inducción o al final de la cirugía no modificó la eficacia a 24 horas.')}
${p(5,'Aunque la metoclopramida 10 mg sola es eficaz (A1), es menos eficaz que otros antieméticos y aporta poco a la combinación; el panel recomienda usarla en profilaxis solo si no hay otro antagonista de la dopamina.')}
${p(5,'En la cesárea con anestesia raquídea, el efecto antiemético intraoperatorio de la metoclopramida administrada tras el pinzamiento del cordón se inició más rápido que el de la dexametasona.')}
${p(5,'La olanzapina oral 10 mg es eficaz al añadirla a la profilaxis multimodal (A1), pero en el plan de alta se tiene en cuenta su efecto sedante. [[L10 s. 9]]')}
${p(5,'La semivida del aprepitant es de unas 40 horas y es especialmente eficaz contra el vómito; no hay estudios que comparen directamente 40 mg con 80 mg.')}
${p(5,'El fosaprepitant, administrado en perfusión lenta, es un profármaco, mientras que la emulsión lipídica de 32 mg IV de aprepitant se administra en 30 segundos y ocupa el 97% de los receptores en 5 minutos.')}
${p(5,'En cuanto al VPO, el aprepitant solo resultó superior a los antagonistas de 5-HT₃ y similar a algunas combinaciones (A1); los datos clínicos del rolapitant, con una semivida de 180 horas, son limitados.')}
${p(5,'Se espera que el vestipitant muestre una eficacia similar a la de los fármacos de su clase; el casopitant se excluyó de las recomendaciones por no estar ampliamente disponible en el mundo.')}
${p(5,'El dimenhidrinato es un profiláctico eficaz (A1), pero la dosis y el momento óptimos no están claros; se han notificado somnolencia, mareo, cefalea y sequedad de boca.')}
${p(5,'La prometazina 6,25 mg es útil tanto en profilaxis como en rescate; la sedación y, sobre todo, la necrosis cutánea por extravasación IV de las soluciones concentradas son importantes en la elección.')}
${p(6,'El parche de escopolamina reduce el riesgo de NVPO en las primeras 24 horas (A1); puede causar alteración visual, sequedad de boca y mareo, y puede aumentar el riesgo de retención urinaria, sobre todo tras cirugía uroginecológica.')}
<h3>¿Cómo se elige la combinación?</h3>
${p(6,'Para prevenir el vómito en las primeras 24 horas se ha demostrado eficacia con un antagonista de NK₁ más un antagonista de 5-HT₃, con un antagonista de NK₁ más dexametasona y con un antagonista de 5-HT₃ más dexametasona.')}
${p(6,'No todas las parejas que actúan sobre receptores distintos dan el mismo resultado, y los datos que demuestren que puede reducirse la dosis al combinar los fármacos son limitados.')}
${tablo(7,['Combinación','Evidencia de la combinación'],[
'Dexametasona + antagonista de 5-HT₃|Ondansetrón, granisetrón y palonosetrón A1, ramosetrón y tropisetrón A2. Se usó palonosetrón con dexametasona 4–8 mg; la evidencia de una menor necesidad de rescate se consideró débil.',
'Metilprednisolona + antagonista de 5-HT₃|Con tropisetrón o palonosetrón, A3.',
'Aprepitant + antagonista de 5-HT₃|Con ondansetrón, ramosetrón o palonosetrón, A1.',
'Otras pautas basadas en NK₁|Con aprepitant y dexametasona, el número necesario a tratar (NNT) para evitar un episodio de NVPO en las primeras 24 horas es 3,8 (A1). En la fila de aprepitant 80 mg por vía oral o fosaprepitant 150 mg, el NNT es 6 (A1). El nivel de evidencia para su uso como cuarto antiemético es A3.',
'Droperidol + antagonista de 5-HT₃|Con ondansetrón, granisetrón, tropisetrón o palonosetrón, A3.',
'Otras pautas con antagonistas de serotonina|Ondansetrón + haloperidol A1, ondansetrón + betahistina A2, midazolam + ramosetrón A3, haloperidol + dexametasona + ondansetrón A2.',
'Pautas con antagonista de la dopamina|Amisulprida (5 mg IV o 25 mg por vía oral) + antiemético no dopaminérgico A2, droperidol + dexametasona A2, droperidol + propofol A3.',
'Haloperidol u olanzapina|Haloperidol + dexametasona A2, haloperidol + midazolam A3; con olanzapina oral 10 mg como tercer fármaco, NNT 4 para las NVPO en las primeras 24 horas (A2).',
'Otras opciones|Difenhidramina 0,4 mg/kg + ondansetrón 4 mg A3, dexametasona + dimenhidrinato A3, propofol + dexametasona A2.',
'Estimulación de puntos junto con fármacos|Estimulación de PC6, LI4 o ST36, o acupuntura, añadida a 1–3 antieméticos A2; el número necesario a tratar es variable.'
])}
${p(6,'La dexmedetomidina reduce las NVPO (A1) y el dolor posoperatorio, pero la bradicardia, la hipotensión y la sedación pueden retrasar el alta de la URPA.')}
${p(6,'La efedrina 0,5 mg/kg IM administrada hacia el final de la cirugía es eficaz sobre todo en la fase precoz y puede proteger menos que la dexametasona.')}
${p(6,'Aunque las benzodiazepinas perioperatorias reducen el riesgo (A1), se desconocen la dosis y el momento óptimos, y por su efecto sedante el panel no recomienda usarlas con el único fin de prevenir las NVPO.')}
${p(6,'La estimulación del sexto punto del meridiano del pericardio (PC6) puede ofrecer un beneficio similar al de la profilaxis farmacológica, y se ha demostrado eficacia al añadirla a un antagonista de 5-HT₃ y dexametasona (A1).')}
${p(6,'Colocar los electrodos del monitor neuromuscular sobre el nervio mediano puede reducir las NVPO precoces, sobre todo con estimulación tetánica.')}
${p(6,'La aromaterapia con menta no resultó superior al placebo, el alcohol isopropílico redujo la necesidad de rescate adicional (A1), y la aromaterapia con limón iniciada la mañana de la cirugía mostró beneficio en un estudio (A3).')}
${p(6,'Aunque es posible que los preparados de jengibre reduzcan la náusea, no se ha demostrado beneficio sobre el vómito; los datos de rescate con chicle son limitados y no parece eficaz en la profilaxis.')}
</section>
<section class="wrap blk ders-sec" id="lt09-tedavi"><h2>4. Tratar las NVPO si no se administró profilaxis o esta fracasó</h2>
${p(7,'La recomendación 4 pide dar tratamiento antiemético al paciente con NVPO que no recibió profilaxis o cuya profilaxis fracasó; la evidencia publicada sobre el tratamiento de rescate es escasa.')}
<ul>
<li>En la URPA no se repiten palonosetrón, aprepitant ni fosaprepitant. Por su inicio de acción lento, el parche de escopolamina no es adecuado para el rescate. [[L10 s. 7]]</li>
</ul>
${sekil('tedavi','Primera elección de rescate si aparecen NVPO en la recuperación')}
${p(7,'En el paciente en quien la profilaxis fracasó se cambia a otra clase farmacológica; no puede suponerse que todo fármaco eficaz en la profilaxis tenga el mismo éxito en el rescate.')}
${p(7,'Solo si no hay alternativa y han pasado más de seis horas desde la última dosis puede considerarse una segunda dosis de un antagonista de 5-HT₃ o de una butirofenona.')}
${p(7,'El aprepitant, el fosaprepitant y el palonosetrón de acción prolongada no deben repetirse en la URPA, y el inicio lento de la escopolamina transdérmica la hace inadecuada para el rescate agudo.')}
${p(7,'En el paciente que no había recibido antieméticos, resultaron eficaces el ondansetrón 4–8 mg o el droperidol 1–1,25 mg (A3).')}
${p(8,'En este caso, la eficacia de la metoclopramida 10 mg es limitada (A2), mientras que el propofol 20–40 mg es eficaz en las NVPO ya establecidas (A3).')}
${p(8,'Cuando aparecen síntomas pese al ondansetrón, cambiar a otro antagonista de 5-HT₃ no mostró beneficio adicional frente a repetir el ondansetrón o al placebo (A3, certeza baja).')}
${p(8,'En la misma situación, la prometazina 6,25 mg (B1, certeza baja) o la amisulprida 10 mg (A3) son eficaces; en la elección se considera también la sedación, que podría retrasar el alta.')}
${p(5,'En el rescate, el haloperidol 1 mg y el ondansetrón 4 mg mostraron un efecto similar, pero en el grupo del haloperidol la sedación fue mayor.')}
<h3>Los dos primeros días del paciente en casa</h3>
${p(8,'Al paciente con riesgo alto de NVPA se le debe administrar un antiemético profiláctico de acción prolongada antes del alta (B1).')}
${p(9,'Con el palonosetrón se redujeron tanto las NVPA como la necesidad de antieméticos adicionales en los días primero y segundo tras la cirugía.')}
${p(9,'La olanzapina oral puede reducir el riesgo tras el alta, pero la sedación es más frecuente; los comprimidos bucodispersables son una opción que el paciente puede usar él mismo en casa.')}
${p(9,'El ramosetrón bucodispersable tomado de forma regular en los días primero y segundo en casa redujo las NVPA (A3).')}
</section>
<section class="wrap blk ders-sec" id="lt09-cocuk"><h2>5. Prever el riesgo de vómitos en el niño, reducirlo y elegir la profilaxis</h2>
${p(9,'La recomendación 5 reúne la predicción del riesgo, su reducción y la profilaxis en el niño; en los niños pequeños, que tienen dificultad para expresar que sienten náuseas, se centra sobre todo en el vómito posoperatorio (VPO).')}
<ul>
<li>La figura 4 muestra un solo fármaco para el niño sin factores de riesgo y dos fármacos para uno o dos factores. [[L10 s. 12]]</li>
<li>Con tres o más factores, además de los dos fármacos se reducen al mínimo los riesgos modificables. [[L10 s. 12]]</li>
</ul>
${sekil('cocuk','¿A qué riesgo de vómito corresponden las puntuaciones VPOP y POVOC?')}
<h3>Criterios de los dos modelos pediátricos</h3>
${p(9,'En el modelo POVOC, una duración de la cirugía ≥30 minutos, una edad ≥3 años, la cirugía de estrabismo y el antecedente de VPO en el niño o de NVPO en la familia suman un punto cada uno.')}
${p(9,'Al subir el total de POVOC de cero a cuatro, la probabilidad estimada de vómito es, respectivamente, 9%, 10%, 30%, 55% y 70%.')}
${p(9,'En el modelo VPOP, se asigna un punto si la edad es mayor de 3 y menor de 6 años, dos puntos en el intervalo de 6–13 años (ambos inclusive) y un punto si la edad es mayor de 13 años; en las demás edades la puntuación por edad es cero.')}
${p(9,'El antecedente de vómito o cinetosis en el niño o de NVPO en la familia, una anestesia de >45 minutos, varias dosis de opioide y la cirugía de alto riesgo suman un punto cada uno.')}
${p(9,'En el VPOP, las cirugías de alto riesgo son la timpanoplastia, la amigdalectomía y la cirugía de estrabismo; las puntuaciones de 0–6 corresponden a probabilidades aproximadas de vómito del 5%, 6%, 13%, 21%, 36%, 48% y 52%, respectivamente.')}
${p(9,'El sexo femenino pospuberal, el uso de anticolinesterásicos y el uso de anestésicos volátiles en lugar de TIVA se valoran aparte; la clasificación individual con estos factores adicionales no da un porcentaje exacto.')}
<h3>Del riesgo a la profilaxis</h3>
${liste(11,[
'En el niño sin factores de riesgo se recomienda profilaxis con un solo fármaco, preferentemente ondansetrón o dexametasona; en ambos modelos, la diferencia de riesgo absoluto entre cero y un factor es pequeña.',
'Con uno o dos factores de riesgo se pasa a dos fármacos; la combinación mejor estudiada es la de ondansetrón y dexametasona.',
'Con al menos tres factores, junto con dos fármacos se reduce el riesgo basal en lo posible; no hay datos firmes que respalden el uso sistemático de un tercer fármaco.',
'El posible beneficio de añadir escopolamina o difenhidramina a ondansetrón y dexametasona en el niño de alto riesgo se basa en un único estudio retrospectivo con control histórico.'
])}
${p(12,'El algoritmo pediátrico muestra como primeras opciones un antagonista de 5-HT₃, la dexametasona y la TIVA con propofol, y como otras opciones el aprepitant, el droperidol, los anticolinérgicos y los antihistamínicos.')}
${p(12,'En el niño que vomita pese a la profilaxis, para el rescate se elige una clase distinta de la del fármaco profiláctico.')}
${p(8,'La FDA advierte contra cortar el parche transdérmico de escopolamina para usarlo en niños.')}
${tablo(10,['Profilaxis en el niño','Dosis por peso corporal y máximo por dosis única','Evidencia'],[
'Ondansetrón|0,1 mg/kg, máximo 4 mg|A1','Dolasetrón|0,35 mg/kg, máximo 12,5 mg|A2','Granisetrón|0,04 mg/kg, máximo 0,6 mg|A2',
'Palonosetrón|0,5–1,5 microgramos/kg|A2','Tropisetrón|0,1 mg/kg, máximo 2 mg|A1','Droperidol|10–15 microgramos/kg, máximo 1,25 mg|A1',
'Dimenhidrinato|0,5 mg/kg, máximo 25 mg|A1','Dexametasona|0,15 mg/kg, máximo 4 mg|A1','Aprepitant|3 mg/kg, máximo 125 mg|A3'
])}
${p(10,'La seguridad y la eficacia del ondansetrón a 0,05–0,1 mg/kg están bien definidas (A1); hay que ser cuidadoso en niños con trastorno previo de la conducción cardiaca.')}
${p(10,'El intervalo estudiado de la dexametasona es 0,1–0,5 mg/kg (A1), pero no se ha demostrado un beneficio clínico adicional al superar 0,15 mg/kg y el máximo de 4 mg.')}
${p(10,'Los datos clínicos del aprepitant en niños son escasos; en adolescentes, la dosificación por peso alcanzó concentraciones plasmáticas similares a las de la dosis fija del adulto (A3).')}
${p(10,'La combinación de ondansetrón y dexametasona es más eficaz que un solo fármaco (A1); los datos de tropisetrón con dexametasona o de ondansetrón con droperidol son más limitados (A3).')}
${p(11,'El droperidol con dexametasona resultó menos eficaz que el ondansetrón con dexametasona (A3).')}
<h3>Evidencia sobre los factores modificables en el niño</h3>
${p(9,'La TIVA con propofol reduce las tasas de VPO y de NVPO frente a la anestesia inhalatoria combinada con profilaxis con un solo fármaco (A1). Durante el mantenimiento con anestésicos volátiles también puede considerarse una perfusión de propofol a dosis subhipnóticas (<100 microgramos/kg/min).')}
${p(9,'La administración más liberal de líquidos resultó beneficiosa frente a la pauta estándar de fluidoterapia (A1), pero como los volúmenes usados en los estudios son distintos, no se pudo determinar la pauta óptima.')}
${p(9,'La bebida con hidratos de carbono redujo el riesgo frente al ayuno estándar y no mostró diferencia frente al agua aromatizada del mismo volumen.')}
${p(9,'La perfusión de mantenimiento intraoperatoria de dextrosa al 5% es menos eficaz que el ondansetrón (A3); en un pequeño ensayo aleatorizado, la ingesta precoz de líquidos por vía oral en la URPA redujo tanto la necesidad de opioides como las NVPO (A3).')}
${p(10,'Los estudios sobre el efecto protector de las técnicas neuroaxiales y regionales son heterogéneos; la elección depende del tipo de cirugía y del riesgo individual del niño.')}
${p(10,'La certeza de la evidencia de que la lidocaína pueda reducir el VPO es muy baja, no se ha demostrado beneficio en las NVPO, y el efecto de la perfusión con bolo puede ser similar al de la dexametasona en monoterapia.')}
${p(10,'En la cirugía de estrabismo, el paracetamol IV reduce las NVPO (A2); los datos para otras cirugías pediátricas son limitados.')}
${p(10,'La premedicación con dexmedetomidina intranasal reduce las NVPO frente al midazolam o la clonidina intranasales (A1), y en la cirugía de estrabismo la dexmedetomidina IV también reduce el reflejo oculocardiaco (A1).')}
${p(10,'La premedicación con clonidina oral es superior al midazolam o al placebo (A1); la mayor parte de estos hallazgos procede de la cirugía de estrabismo.')}
${p(10,'Aumentar la fracción inspirada de oxígeno, administrar fentanilo 10–15 minutos antes de finalizar la adenoamigdalectomía en vez de hacerlo al final o colocar un tapón en la hipofaringe no mostró beneficio en las NVPO.')}
${p(11,'La acupuntura y la acupresión pueden reducir el vómito precoz, sobre todo si la acupuntura se aplica antes de la cirugía; aunque la revisión se clasifica como A1, la certeza de la evidencia es muy baja.')}
${p(10,'La estimulación de PC6 puede reducir la náusea precoz y los efectos a largo plazo son variables (A1); se ha notificado que la aromaterapia con alcohol isopropílico proporciona alivio de corta duración (B2).')}
</section>
<section class="wrap blk ders-sec" id="lt09-kurum"><h2>6–7. Integrar la profilaxis y el rescate oportuno en la vía asistencial</h2>
${p(11,'La recomendación 6 pide asegurar la aplicación de la protección multimodal en la práctica clínica y la administración oportuna del tratamiento de rescate cuando aparecen síntomas (consenso del panel).')}
<ul>
<li>En la vía asistencial clínica se planifican conjuntamente la protección multimodal y el tratamiento de rescate oportuno. [[L10 s. 11]]</li>
<li>En el programa de recuperación mejorada se valoran, además de los antieméticos, la TIVA con propofol, la hidratación, la analgesia que reduce el consumo de opioides y las técnicas regionales. [[L10 s. 11]]</li>
</ul>
${sekil('kurum','Rescate oportuno en la unidad de recuperación')}
${p(11,'Al evaluar el coste, el centro considera conjuntamente la seguridad del paciente, la experiencia asistencial, la calidad de vida, la recuperación funcional y el uso de personal y espacio.')}
${p(11,'Para el paciente, la tarifa adicional de una nueva consulta es un coste directo, y la pérdida de ingresos y los recursos que gasta el cuidador son costes indirectos; las desigualdades en el acceso al tratamiento pueden aumentar ambos.')}
${p(11,'Compartir con el equipo los datos de costes a nivel de servicio facilita tener en cuenta el coste al elegir el fármaco, y la disponibilidad también moldea los hábitos del profesional.')}
${p(11,'Aunque el efecto clínico de las intervenciones no farmacológicas suele ser modesto, pueden ser coste-efectivas y quizá se infrautilicen en la práctica.')}
${p(11,'La recomendación 7 pide incluir en el programa de recuperación mejorada la profilaxis antiemética multimodal general y valorar además la TIVA con propofol, la hidratación adecuada, la analgesia que reduce el consumo de opioides y la anestesia regional (consenso del panel).')}
${p(11,'Un protocolo institucional de recuperación puede facilitar el cumplimiento del algoritmo de NVPO y, así, reducir tanto la frecuencia de NVPO como el coste asistencial.')}
<h3>¿Qué preguntas están en la agenda de investigación?</h3>
${p(13,'El panel propone investigar la relación del riesgo individual con la predisposición genética, los marcadores de inflamación, los agonistas del receptor de GLP-1 y las técnicas quirúrgicas.')}
${p(13,'Al estudiar nuevas combinaciones deben vigilarse, junto con la sinergia, las interacciones farmacológicas y los efectos adversos, y se destaca en especial la falta de datos en ancianos, niños y gestantes.')}
${p(13,'La monitorización de síntomas en casa con dispositivos que se llevan puestos, las medidas de recuperación notificadas por el paciente y la relación coste-efectividad en entornos con recursos limitados son temas sugeridos para estudios futuros.')}
<div class="note"><h3>Diferencias con el libro</h3><p><a href="#/dersler/klinik/28b">Anestesia clínica 28b · Recuperación rutinaria y NVPO</a></p>
${p(4,'Mientras que la lección clínica aborda la profilaxis sistemática, esta guía recomienda expresamente dos intervenciones preventivas en el adulto con riesgo.')}
${p(4,'Frente al intervalo de dexametasona 4–10 mg IV de la lección clínica, la guía indica 4–8 mg IV en la inducción para la profilaxis del adulto (dosis y momento A1).')}
${p(4,'En lugar del intervalo de droperidol 0,625–1,25 mg IV de la lección clínica, la tabla de profilaxis indica 0,625 mg IV al final de la cirugía (dosis y momento A1).')}
${p(7,'A las opciones farmacológicas de la URPA de la lección clínica se añade un criterio de decisión: tras la profilaxis fallida se cambia de clase, y solo si no hay alternativa y han pasado más de seis horas puede considerarse un fármaco de acción corta de la misma clase.')}
${p(11,'Para el niño, un algoritmo aparte define un fármaco cuando no hay factores de riesgo, dos fármacos con uno o dos factores y, con tres o más, una reducción intensiva del riesgo junto con dos fármacos.')}
</div></section>
<section class="wrap blk ders-sec" id="lt09-p1"><h2>Part I · ¿Verdadero o falso?</h2>
<div data-viz="mtf" data-q="lt09-1"></div><div data-viz="mtf" data-q="lt09-2"></div><div data-viz="mtf" data-q="lt09-3"></div></section>
<section class="wrap blk ders-sec" id="lt09-p2"><h2>Part II · SOE 3</h2>
<div class="card soe-soru"><h3>Náuseas tras cirugía ambulatoria</h3><p>Imagine que prevé administrar opioides tras la cirugía a una mujer de 42 años, no fumadora, que vomitó en una intervención previa. ¿Cómo modificaría su plan si la paciente presenta náuseas en la URPA pese a haber recibido dexametasona en la inducción y ondansetrón al final de la cirugía?</p></div>
<ol class="iskelet">
<li>Identifico los cuatro factores de Apfel y, con un riesgo aproximado del 80%, sigo la rama de alto riesgo. [[L10 s. 2]]</li>
<li>Reduzco el riesgo basal con TIVA con propofol, analgesia multimodal que disminuye el consumo de opioides y una técnica regional adecuada. [[L10 s. 3]]</li>
<li>En el esquema del adulto, con ≥3 factores se emplean 3–4 fármacos. [[L10 s. 8]] Como la evidencia del tercer o cuarto fármaco es limitada, intensifico la reducción del riesgo. [[L10 s. 6]]</li>
<li>Compruebo las clases administradas; por ejemplo, ante el fracaso de la profilaxis con ondansetrón, valoro amisulprida 10 mg IV (A3). [[L10 s. 8]]</li>
<li>Incluyo el uso de opioides y las náuseas en la URPA en el cálculo de NVPA y, si el riesgo es alto, planifico protección de acción prolongada antes del alta (B1). [[L10 s. 3]][[L10 s. 8]]</li></ol>
<div class="note"><b>Dibuje/Explique.</b> Dibuje las ramas de riesgo del adulto y, junto a la flecha que va de la profilaxis fallida al rescate, escriba la clase del fármaco administrado previamente y la condición de las seis horas. [[L10 s. 7]][[L10 s. 8]]</div>
<h3>Posibles preguntas adicionales</h3><ul><li>En un paciente que no recibió profilaxis, ¿qué dos dosis de rescate puede indicar?</li><li>Si se administró palonosetrón, ¿cuál es su decisión sobre una nueva dosis en la URPA?</li><li>Si en el mismo algoritmo el paciente fuera un niño, ¿cuántos fármacos elegiría con ≥3 factores de riesgo?</li></ul></section>
<section class="wrap blk ders-sec" id="lt09-ozet"><h2>Recomendaciones para recordar</h2>
<ul class="ozet"><li>En el adulto, prediga las NVPO con Apfel y, con una puntuación aparte que use los datos de la recuperación, las NVPA. [[L10 s. 2]][[L10 s. 3]]</li>
<li>Elija la técnica anestésica y la analgesia de modo que reduzcan el riesgo basal. [[L10 s. 3]]</li>
<li>En el adulto con riesgo, use dos intervenciones; con riesgo alto, tenga presente el límite de la evidencia de los fármacos adicionales. [[L10 s. 4]][[L10 s. 6]]</li>
<li>Si la profilaxis fracasa, administre un rescate de otra clase y no repita en la URPA el fármaco de acción prolongada. [[L10 s. 7]]</li>
<li>En el niño, administre un fármaco con cero factores y dos con uno o dos; con tres o más, maximice la reducción del riesgo junto con dos fármacos. [[L10 s. 12]]</li>
<li>Integre la profilaxis multimodal en el protocolo de recuperación mejorada y garantice el acceso oportuno al tratamiento de rescate. [[L10 s. 11]]</li></ul>
<div data-viz="tamam" data-modul="literatur" data-bolum="09"></div>
<nav class="ders-gec"><a href="#/dersler/literatur/08">← ESAIC 2024: delirio posoperatorio</a><a href="#/dersler/literatur/10">Siguiente: PROSPECT 2026: tratamiento del dolor tras la cesárea →</a></nav></section>`
  };
})();
