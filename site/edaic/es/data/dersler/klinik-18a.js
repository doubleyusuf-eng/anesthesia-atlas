VERI.sorular = VERI.sorular || {};
VERI.sorular['kl18a-1'] = {
  no: 1, kok: 'Riesgo obstétrico y preparación', kagit: 'Paper B · Anestesia clínica', kaynak: '[[K7 s. 1602–1606]]',
  onermeler: [
    {t:'El denominador de la razón de mortalidad materna es el total de embarazos.', d:false, n:'Como denominador se usa habitualmente el número de nacidos vivos. [[K7 s. 1602]]'},
    {t:'La morbilidad obstétrica grave puede ser más útil que la mortalidad para evaluar los resultados periparto.', d:true, n:'En los datos del Reino Unido, la morbilidad grave es unas 100 veces más frecuente que la muerte. [[K7 s. 1603]]'},
    {t:'En la cesárea electiva, el ayuno típico recomendado tras una comida ligera es de ocho horas.', d:false, n:'Se recomiendan seis horas para una comida ligera y ocho para una comida copiosa. [[K7 s. 1605]]'},
    {t:'La metoclopramida aumenta el tono del esfínter esofágico inferior.', d:true, n:'Aumenta el tono del esfínter, se acelera el vaciamiento gástrico y disminuye el volumen gástrico. [[K7 s. 1605]]'},
    {t:'Para desplazar el útero hacia la izquierda, la cuña se coloca bajo la cadera izquierda.', d:false, n:'La cuña eleva la cadera derecha de la paciente. [[K7 s. 1605–1606]]'}
  ]
};
VERI.sorular['kl18a-2'] = {
  no: 2, kok: 'Dolor del parto y evaluación fetal', kagit: 'Paper B · Anestesia clínica', kaynak: '[[K7 s. 1606–1607]]',
  onermeler: [
    {t:'En la fase latente, el dolor suele limitarse al principio a los dermatomas T11–T12.', d:true, n:'Al pasar a la fase activa, el área afectada se amplía a T10–L1. [[K7 s. 1606]]'},
    {t:'En la primera etapa, las aferencias viscerales llegan primero al plexo hipogástrico inferior.', d:false, n:'La primera estación es el plexo uterovaginal, seguido del plexo hipogástrico inferior. [[K7 s. 1606]]'},
    {t:'El inicio del dolor perineal puede indicar el descenso del feto.', d:true, n:'El dolor perineal que comienza al final de la primera etapa anuncia el paso a la segunda. [[K7 s. 1606]]'},
    {t:'Los depresores centrales parenterales afectan más al componente a corto plazo de la variabilidad de la frecuencia cardiaca fetal.', d:false, n:'La variabilidad a largo plazo se ve más afectada que la variabilidad a corto plazo. [[K7 s. 1607]]'},
    {t:'Los recién nacidos prematuros son especialmente sensibles a los efectos de los depresores parenterales.', d:true, n:'La sensibilidad se relaciona con la madurez fetal y es máxima en los prematuros. [[K7 s. 1607]]'}
  ]
};
VERI.sorular['kl18a-3'] = {
  no: 3, kok: 'Opciones distintas de la analgesia neuroaxial', kagit: 'Paper B · Anestesia clínica', kaynak: '[[K7 s. 1607–1609]]',
  onermeler: [
    {t:'La depresión respiratoria materna por fentanilo termina antes que la analgesia.', d:false, n:'Tras remitir la analgesia, la depresión respiratoria en la madre puede persistir. [[K7 s. 1608]]'},
    {t:'La analgesia controlada por la paciente con remifentanilo exige que un profesional se dedique exclusivamente a vigilar a la paciente.', d:true, n:'Aunque el remifentanilo es de acción corta, un profesional debe dedicarse exclusivamente a vigilar de cerca a la madre que lo recibe. [[K7 s. 1608]]'},
    {t:'El ketorolaco puede favorecer el cierre del conducto arterioso fetal.', d:true, n:'El cierre del conducto y la supresión de las contracciones uterinas son motivos para evitar su uso anteparto. [[K7 s. 1608]]'},
    {t:'La proximidad del lugar de inyección paracervical a la arteria uterina puede asociarse a bradicardia fetal.', d:true, n:'En el bloqueo paracervical pueden aparecer vasoconstricción de la arteria uterina e insuficiencia uteroplacentaria. [[K7 s. 1609]]'},
    {t:'La guía del bloqueo pudendo ayuda a limitar la profundidad de la inyección.', d:true, n:'La guía limita la profundidad y protege tanto la vagina como al feto de la aguja. [[K7 s. 1609]]'}
  ]
};

const KL18A_NAV = [
  ['risk','Riesgo para la madre'], ['hazirlik','Ingreso en la sala de partos'], ['agri','Vías del dolor'],
  ['solunum','Analgesia no farmacológica'], ['ilac','Analgesia sistémica'], ['blok','Anestesia perineal'],
  ['baglanti','Opciones neuroaxiales'], ['p1','Part I'], ['p2','Part II'], ['ozet','Resumen']
];
const KL18A_OKUMA = {
  risk: [
    'Se cuentan las mujeres fallecidas durante el embarazo o en los 42 días posteriores a su finalización, excluidos los accidentes y las causas no relacionadas con la gestación. [[K7 s. 1602]] Esta cifra se suele expresar en relación con el número de nacidos vivos. [[K7 s. 1602]] El valor de 17,4 para EE. UU. es el número de muertes maternas por cada 100.000 nacidos vivos en 2018. [[K7 s. 1602]] El indicador de mortalidad materna ha disminuido unas 100 veces desde 1900. [[K7 s. 1602]]',
    'En los datos del Reino Unido, la morbilidad obstétrica grave afectó a 12 de cada 1000 partos. [[K7 s. 1603]] Como es unas 100 veces más frecuente que la muerte, puede ser un indicador más útil para evaluar el resultado de la atención periparto. [[K7 s. 1603]] En el numerador de este indicador se cuentan las mujeres que sufren una complicación obstétrica grave. [[K7 s. 1603]]',
    'En 1985–1990 se notificaron 32 muertes atribuibles a la anestesia por millón de nacidos vivos con anestesia general y 1,9 con anestesia regional. [[K7 s. 1604]] Esta comparación da la frecuencia de muerte según la técnica, mientras que los porcentajes de los periodos posteriores muestran qué parte de las muertes relacionadas con el embarazo se atribuye a la anestesia. [[K7 s. 1604]] Esta proporción se estimó en alrededor de 0,9% en los datos de 2006–2010 y en 0,4% en los de 2014–2017. [[K7 s. 1604]]'
  ],
  kama: [
    'En decúbito supino, localice la cuña entre la cadera derecha de la paciente y la mesa. [[K7 s. 1605–1606]]',
    'La cuña se coloca bajo la cadera derecha. [[K7 s. 1606]]',
    'Para prevenir la hipotensión, el libro describe una cuña con una inclinación superior a 15°. [[K7 s. 1606]]',
    'Al elevarse la cadera derecha, el útero se desplaza hacia la izquierda. [[K7 s. 1606]]'
  ],
  agri: [
    'En la fase latente, la contracción del miometrio y la dilatación del cuello uterino producen sobre todo dolor visceral. [[K7 s. 1606]] El dolor se siente al principio en el abdomen inferior y suele limitarse a los dermatomas T11–T12. [[K7 s. 1606]]',
    'En la fase activa, el área del dolor visceral se amplía a T10–L1. [[K7 s. 1606]] Las aferencias que acompañan a las fibras simpáticas pasan primero por el plexo uterovaginal y luego por el hipogástrico inferior, y entran en la médula con las raíces T10–L1. [[K7 s. 1606]]',
    'Al descender el feto, los tejidos de la pelvis y el periné se distienden y comprimen. [[K7 s. 1606]] Los nervios pudendos (S2–S4) transmiten la sensibilidad perineal, por lo que en la segunda etapa la analgesia debe abarcar T10–S4. [[K7 s. 1606]] En la primera etapa, el nivel de bloqueo neural necesario es T10–L1. [[K7 s. 1600]] Aplicar en esta etapa solo anestesia perineal no abarca la vía de conducción del dolor visceral que comienza en la primera etapa. [[K7 s. 1606]]'
  ],
  dermatom: [
    'En la fase latente, el dolor comienza en el abdomen inferior, en la zona T11–T12; en la fase activa se extiende a T10–L1 y a la región lumbosacra. [[K7 s. 1606]]',
    'Con el descenso fetal se añade el dolor perineal S2–S4; en la segunda etapa, la analgesia debe abarcar los dermatomas T10–S4. [[K7 s. 1606]]'
  ],
  lamaze: [
    'Se enseña a la mujer a respirar hondo cuando empieza la contracción. [[K7 s. 1607]]',
    'Mientras dura la contracción, a la respiración profunda le siguen respiraciones rápidas y superficiales. [[K7 s. 1607]] Los trazos respiratorios son esquemáticos; lo que describe este método es la variación de la frecuencia y la profundidad de las respiraciones. [[K7 s. 1607]]',
    'La mujer intenta desviar la atención del dolor concentrándose en un objeto de la sala. [[K7 s. 1607]] Concentrarse en el objeto es una técnica de atención que se aplica junto con la respiración. [[K7 s. 1607]]'
  ],
  ilac: [
    'La depresión respiratoria materna y fetal es máxima a los 10–20 minutos de la administración intravenosa de petidina. [[K7 s. 1607]]',
    'Con la petidina intramuscular, la depresión respiratoria más marcada aparece 1–3 horas después. [[K7 s. 1607]] En ambas vías el momento es importante; suele elegirse una fase temprana en la que se prevea que faltan al menos 4 horas para el parto. [[K7 s. 1607–1608]]',
    'Con fentanilo, el efecto analgésico de una dosis de 25–100 microgramos comienza a los 3–10 minutos y el de la primera dosis dura unos 60 minutos. [[K7 s. 1608]] Con dosis repetidas la analgesia se prolonga, pero la depresión respiratoria materna dura más que la analgesia. [[K7 s. 1608]]'
  ],
  pudendal: [
    'En el primer plano de un lado, localice primero la espina ciática, después el ligamento sacroespinoso y la guía de la aguja. [[K7 s. 1609]]',
    'En el abordaje transvaginal, la aguja se dirige a ambos lados justo por debajo de la espina ciática. [[K7 s. 1609]]',
    'Se avanza la aguja 1–1,5 cm a través del ligamento sacroespinoso. [[K7 s. 1609]]',
    'La guía tiene dos funciones. [[K7 s. 1609]] Limita la profundidad de avance de la aguja y, durante el paso transvaginal, protege de la aguja tanto la vagina como al feto. [[K7 s. 1609]]',
    'Antes de inyectar se aspira con la aguja. [[K7 s. 1609]] La inyección tras una aspiración negativa busca la anestesia perineal. [[K7 s. 1609]]'
  ],
  secim: [
    'El catéter epidural lumbar continuo colocado para la analgesia de la primera etapa del parto también puede usarse para la analgesia o la anestesia en el parto vaginal o la cesárea. [[K7 s. 1601]]',
    'Las pacientes con dolor intenso en la fase temprana o que necesitan analgesia o anestesia justo antes del parto pueden beneficiarse especialmente de la técnica combinada espinal–epidural. [[K7 s. 1601]]',
    'En la cesárea, la anestesia espinal tiene un inicio más rápido y predecible y puede producir un bloqueo más denso. [[K7 s. 1601]] Con la epidural continua es más fácil controlar el nivel sensitivo. [[K7 s. 1601]]'
  ],
  kse_res: [
    'El catéter epidural lumbar cubre necesidades distintas desde la primera etapa hasta el parto. [[K7 s. 1601]]',
    'La aguja espinal pasa por la aguja de Tuohy hasta el espacio subaracnoideo. Tras la inyección espinal, se retira la aguja fina y se coloca el catéter epidural. [[K7 s. 1622–1623]]'
  ]
};
const kl18aSekil = (ad, baslik, alt) => `<div class="viz kl18a-sekil"><div class="viz-head"><h3>${baslik}</h3></div><div data-viz="kl18a_${ad}">${KL18A_OKUMA[ad].map(m => '<p>'+m+'</p>').join('')}</div><p class="viz-cap" aria-live="polite"></p>${alt ? `<p class="viz-foot">${alt}</p>` : ''}</div>`;
SAYFALAR['dersler/klinik/18a'] = {
  grup:'dersler', eyebrow:'Anestesia clínica · Capítulo 18 · Lección 18a', baslik:'Riesgo de la anestesia obstétrica y analgesia no neuroaxial del parto',
  lede:'¿Qué riesgos busca al ingreso en la sala de partos? A medida que avanza el parto, ¿cómo cambian la localización del dolor y su elección de analgesia?',
  html: `
<nav class="wrap ders-nav" aria-label="En esta lección">${KL18A_NAV.map(([id,ad],i)=>`<button type="button" data-scroll="kl18a-${id}"><span>${String(i+1).padStart(2,'0')}</span>${ad}</button>`).join('')}</nav>
<section class="wrap blk ders-sec" id="kl18a-risk"><h2>¿Cómo se mide el riesgo para la madre?</h2>
<p class="intro">Aunque el riesgo quirúrgico en la edad fértil suele ser bajo, el embarazo, los factores maternos y fetales y las enfermedades previas aumentan el riesgo obstétrico y quirúrgico. [[K7 s. 1602]]</p>
${kl18aSekil('risk','¿Qué resultado, qué denominador? Cinco indicadores en una misma escala','Los valores se han convertido de los denominadores del libro a 100.000 partos: 12/1000 = 1200, 32/1.000.000 = 3,2, 1,9/1.000.000 = 0,19. El denominador de la morbilidad grave son los partos; el de los demás, los nacidos vivos. [[K7 s. 1602–1604]]')}
<p>El índice de mortalidad materna ha disminuido unas cien veces desde 1900. [[K7 s. 1602]] En EE. UU. se notificaron 17,4 muertes maternas por 100.000 nacidos vivos en 2018, mientras que la media mundial de 2017 es de 211. [[K7 s. 1602]] El 99% de las muertes maternas del mundo ocurre en África, Asia, América Latina y el Caribe. [[K7 s. 1602]]</p>
<div class="kl18a-kartlar"><article class="card"><h3>Muerte relacionada con el embarazo en EE. UU.</h3>
<p>Los porcentajes siguientes muestran la proporción de las muertes relacionadas con el embarazo en EE. UU. en 2017 según la causa. [[K7 s. 1600]]</p>
<ul class="kl18a-nedenler">
${[ ['Enfermedad cardiovascular','14'],['Infección o sepsis','13'],['Miocardiopatía','12'],['Hemorragia','11'],['Embolia','10'],['Ictus','8'],['Trastornos hipertensivos del embarazo','7'],['Embolia de líquido amniótico','6'],['Homicidio','3'],['Lesión no intencionada','3'],['Enfermedad autoinmune','2'] ].map(([ad,pay])=>`<li><span>${ad}</span><span>${pay}% [[K7 s. 1600]]</span></li>`).join('')}</ul>
<p>El resto se debe a causas diversas; solo el 0,4% de las muertes se relaciona con la anestesia. [[K7 s. 1603]]</p></article>
<article class="card"><h3>¿Qué características de la paciente modifican el riesgo?</h3>
<p>En EE. UU., el riesgo de muerte es mayor en las mujeres de más de 40 años, en las mujeres negras y en las que no reciben atención prenatal. [[K7 s. 1603]] Entre las muertes debidas al embarazo, la preeclampsia/eclampsia representa el 12% y el 5% en mujeres negras y blancas, respectivamente, y los trastornos psiquiátricos, el 1% y el 11%. [[K7 s. 1603]]</p>
<p>Los factores de riesgo de morbilidad grave son edad superior a 34 años, pertenecer a un grupo étnico no blanco, embarazo múltiple, hipertensión o antecedente de hemorragia posparto y cesárea urgente. [[K7 s. 1603]]</p></article></div>
<table class="tbl kl18a-tablo"><caption>Morbilidad obstétrica grave en los datos del Reino Unido [[K7 s. 1603–1604]]</caption><thead><tr><th scope="col">Cuadro clínico</th><th scope="col">Por cada 1000 partos</th></tr></thead><tbody>
${[ ['Hemorragia grave','6,7'],['Preeclampsia grave','3,9'],['Síndrome HELLP','0,5'],['Sepsis grave','0,4'],['Eclampsia','0,2'],['Rotura uterina','0,2'] ].map(([ad,n])=>`<tr><th scope="row">${ad}</th><td>${n} [[K7 s. 1604]]</td></tr>`).join('')}</tbody></table>
<p>Al leer la tabla, mencione juntos el resultado y la región. Por ejemplo, el valor de 6,7 para la hemorragia grave es el número estimado de casos de hemorragia grave por cada 1000 partos en los datos del Reino Unido. [[K7 s. 1603–1604]]</p>
<p>Las dos morbilidades graves más frecuentes son la hemorragia y la preeclampsia. [[K7 s. 1603–1604]] El síndrome HELLP es la asociación de hemólisis, elevación de las enzimas hepáticas y plaquetopenia. [[K7 s. 1604]] La enfermedad tromboembólica se ha excluido de la tabla porque es difícil diagnosticar los casos que no terminan en muerte. [[K7 s. 1603–1604]]</p>
<h3>Muertes atribuidas a la anestesia y fallos de la atención</h3>
<p>Entre las muertes relacionadas con el embarazo, la proporción atribuida a la anestesia se estima en 0,9% en 2006–2010 y en 0,4% en 2014–2017. [[K7 s. 1604]] La generalización de las técnicas regionales para la analgesia del parto y la cesárea puede explicar este descenso. [[K7 s. 1604]] La mayoría de las muertes ocurre durante la cesárea o después de ella, y en la cesárea urgente el riesgo de un resultado adverso es mucho mayor que en la electiva. [[K7 s. 1604]]</p>
<p>En la base de datos de reclamaciones cerradas de la Sociedad Americana de Anestesiólogos (ASA), alrededor del 3% de las reclamaciones de 2000–2012 se refiere a la anestesia obstétrica. [[K7 s. 1604]] El número de reclamaciones relacionadas con la cesárea no ha cambiado de forma significativa respecto al periodo 1993–1999. [[K7 s. 1604]]</p>
<p>En las reclamaciones con indemnización destacan los retrasos en la atención, la transmisión errónea de la urgencia de la cesárea, las dudas sobre el manejo de la intubación difícil o del bloqueo alto, y las deficiencias en la atención o en el registro. [[K7 s. 1604–1605]]</p></section>
<section class="wrap blk ders-sec" id="kl18a-hazirlik"><h2>¿Qué evalúa al ingreso en la sala de partos?</h2>
<p class="intro">Toda mujer que llega a la sala de partos puede necesitar atención anestésica. [[K7 s. 1605]] La evaluación anestésica dirigida para la analgesia del parto o la cesárea se realiza lo antes posible. [[K7 s. 1605]]</p>
${kl18aSekil('kama','Apoyo de la cadera derecha en la gestante en decúbito supino')}
<p>Para prevenir la hipotensión se evita el decúbito supino salvo que el útero se desplace hacia la izquierda. [[K7 s. 1605–1606]] Para los detalles de la adaptación al embarazo, véase la lección <a href="#/dersler/fizyoloji/82">Fisiología materna en el embarazo</a>.</p>
<div class="kl18a-kartlar"><article class="card"><h3>Anamnesis y exploración</h3><p>Interrogue sobre la salud general de la madre, sus antecedentes médicos y quirúrgicos, las anestesias previas y los antecedentes de anestesia obstétrica. [[K7 s. 1605]] Evalúe las constantes vitales y la vía aérea, examine la espalda ante una posible técnica regional y registre el índice de masa corporal. [[K7 s. 1605]]</p>
<p>La obesidad, cada vez más frecuente en EE. UU., se asocia a un mayor riesgo de hipertensión gestacional, preeclampsia, diabetes gestacional, recién nacidos grandes para la edad gestacional y anomalías congénitas. [[K7 s. 1605]]</p></article>
<article class="card"><h3>Ingesta oral y aspiración</h3><p>Sea cual sea el momento de la última ingesta oral, se considera que todas las pacientes obstétricas tienen el estómago lleno y presentan riesgo de aspiración pulmonar. [[K7 s. 1600]] Como el trabajo de parto puede prolongarse, en el parto sin complicaciones suele permitirse una pequeña cantidad de líquidos claros. [[K7 s. 1605]]</p>
<p>El ayuno mínimo antes de una cesárea electiva es discutible, pero suele recomendarse de 6 horas tras una comida ligera y de 8 horas tras una comida copiosa. [[K7 s. 1605]]</p></article></div>
<p>Al evaluar la ingesta oral, responda a dos preguntas distintas. En el trabajo de parto sin complicaciones, ¿qué líquido puede permitirse? Si se planifica una cesárea electiva, ¿cómo influye la naturaleza de la última comida en el tiempo de espera? Aunque la gestante haya cumplido el ayuno antes de una cesárea electiva, se sigue considerando que tiene el estómago lleno. [[K7 s. 1605]]</p>
<h3>Profilaxis de la aspiración antes de la cesárea</h3>
<ul><li><b>Antiácido claro.</b> Antes de la cesárea, 15–30 mL de citrato sódico 0,3 M por vía oral cada 30 minutos pueden ayudar a mantener el pH gástrico por encima de 2,5 y a reducir la probabilidad de neumonitis grave por aspiración. [[K7 s. 1605]]</li>
<li><b>Antagonista de los receptores H₂.</b> En caso de riesgo alto o si se prevé anestesia general, el ejemplo que da K7 es ranitidina, 100–150 mg por vía oral o 50 mg por vía intravenosa. [[K7 s. 1605]] El citrato sódico es un antiácido dirigido al contenido gástrico, mientras que el bloqueante H₂ reduce el volumen de secreción y no actúa sobre el contenido que ya hay en el estómago. [[K7 s. 1605]]</li>
<li><b>Procinético.</b> En las mismas situaciones puede considerarse metoclopramida, 10 mg por vía oral o intravenosa. [[K7 s. 1605]] Acelera el vaciamiento gástrico, reduce el volumen gástrico y aumenta el tono del esfínter esofágico inferior. [[K7 s. 1605]]</li></ul>
<div class="note plain"><b>Nota del Atlas.</b> El libro dice que el bloqueante H₂ reduce el pH gástrico; lo correcto es que, al disminuir la secreción ácida, el pH gástrico aumenta. [[K7 s. 1605]] Véase <a href="#/dersler/farmakoloji/20">Fármacos que modifican la acidez gástrica</a>.</div></section>
<section class="wrap blk ders-sec" id="kl18a-agri"><h2>¿Por qué cambia la localización del dolor a medida que avanza el parto?</h2>
<p class="intro">El dolor del parto se debe a la contracción del miometrio contra la resistencia del cuello uterino y del periné, a la dilatación del cuello y del segmento uterino inferior, y a la distensión y compresión de las estructuras de la pelvis y el periné. [[K7 s. 1606]] Que el dolor perineal comience al final de la primera etapa anuncia el descenso fetal y el paso a la segunda etapa. [[K7 s. 1606]]</p>
${kl18aSekil('agri','Del origen del dolor al segmento medular','Los órganos y las vías nerviosas son esquemáticos; los segmentos se dibujaron equidistantes. La elección de la etapa resalta los segmentos que deben bloquearse. [[K7 s. 1600]] [[K7 s. 1606]]')}
${kl18aSekil('dermatom','Dermatomas del dolor según las etapas del parto','La distribución del dolor visceral T10–L1 y del dolor perineal S2–S4 es esquemática. [[K7 s. 1600]] [[K7 s. 1606]]')}
<p>A medida que el cuello se dilata y las contracciones se hacen más frecuentes e intensas, el dolor aumenta y puede irradiarse a la región lumbosacra, los glúteos y los muslos. [[K7 s. 1606]] En la primera etapa, las nulíparas suelen sentir más dolor que las mujeres que ya han tenido partos. [[K7 s. 1606]]</p></section>
<section class="wrap blk ders-sec" id="kl18a-solunum"><h2>Respiración y atención durante la contracción</h2>
<p class="intro">El miedo a lo desconocido o las experiencias negativas previas pueden aumentar el dolor del parto. [[K7 s. 1607]] Por ello, durante la preparación son importantes las expectativas sobre el trabajo de parto y las experiencias negativas previas de la mujer. [[K7 s. 1607]] El enfoque común de los métodos de Bradley, Dick-Read, Lamaze y LeBoyer es educar a la mujer sobre el proceso del parto y fomentar un condicionamiento positivo. [[K7 s. 1607]]</p>
${kl18aSekil('lamaze','Una contracción según el método Lamaze','Los trazos de contracción y respiración son esquemáticos; el libro no da valores de duración, frecuencia ni volumen. [[K7 s. 1607]]')}
<p>Lamaze está entre los métodos más utilizados. [[K7 s. 1607]] Entre las opciones menos frecuentes están la hipnosis, la estimulación nerviosa eléctrica transcutánea, la biorretroalimentación y la acupuntura. [[K7 s. 1607]] La respuesta varía notablemente de una mujer a otra y muchas necesitan analgesia adicional. [[K7 s. 1607]]</p></section>
<section class="wrap blk ders-sec" id="kl18a-ilac"><h2>Fármaco, momento y vigilancia en la analgesia sistémica</h2>
<p class="intro">Casi todos los opioides y sedantes parenterales atraviesan fácilmente la placenta y pueden afectar al feto. [[K7 s. 1600]] En el dolor del parto se prefieren los métodos regionales; la preocupación por la depresión fetal limita el uso parenteral a la fase inicial del trabajo de parto o a las situaciones en que la técnica regional no está disponible o no es adecuada. [[K7 s. 1607]]</p>
${kl18aSekil('ilac','Tras la dosis, ¿qué efecto espera y cuándo?','Las formas de las curvas son esquemáticas. Las ventanas de color (10–20 min, 1–3 h, 3–10 min), la duración de la analgesia de unos 60 min y el límite de 4 horas son valores del libro. [[K7 s. 1607–1608]]')}
<div class="kl18a-kartlar"><article class="card"><h3>Feto y recién nacido</h3><p>La depresión del sistema nervioso central puede manifestarse en el recién nacido como retraso en el inicio de una respiración regular, acidosis respiratoria o hallazgos anormales en la exploración neuroconductual. [[K7 s. 1607]]</p>
<p>La mayoría de los depresores centrales reduce la variabilidad latido a latido de la frecuencia cardiaca fetal, y la sedación reduce los movimientos fetales y dificulta la evaluación del bienestar. [[K7 s. 1607]] La variabilidad a largo plazo se ve más afectada que la variabilidad a corto plazo. [[K7 s. 1607]]</p></article><article class="card"><h3>Madre y momento del parto</h3>
<p>La importancia del efecto depende del fármaco utilizado, la dosis, el tiempo entre la administración y el parto, y la madurez fetal. [[K7 s. 1607]] Los recién nacidos prematuros son el grupo más sensible. [[K7 s. 1607]] Los opioides pueden deprimir la respiración materna, causar náuseas y vómitos y retrasar el vaciamiento gástrico. [[K7 s. 1607]]</p></article></div>
<div class="note plain"><b>Lea la ventana temporal.</b> El tiempo indicado para la petidina describe el pico de depresión respiratoria de la madre y del feto, mientras que el tiempo de inicio indicado para el fentanilo describe la aparición de la analgesia. [[K7 s. 1607–1608]] La reaparición del dolor en una madre tratada con fentanilo no significa que la depresión respiratoria haya pasado. [[K7 s. 1608]]</div>
<h3>Elección del opioide</h3><dl class="kl18a-doz">
<dt>Petidina (meperidina)</dt><dd>Este opioide de uso frecuente puede administrarse por vía intravenosa a 10–25 mg o por vía intramuscular a 25–50 mg; la dosis total no suele superar los 100 mg. [[K7 s. 1607]]</dd>
<dt>Fentanilo</dt><dd>También se ha utilizado en la analgesia del parto por vía intravenosa a 25–100 microgramos/h. [[K7 s. 1608]] Con dosis más bajas, la depresión respiratoria del recién nacido puede ser escasa o nula, y se ha notificado que las puntuaciones de Apgar no se afectan. [[K7 s. 1608]]</dd>
<dt>Remifentanilo</dt><dd>Hay abundante evidencia científica que respalda el uso de este opioide de acción ultracorta en la analgesia del parto. [[K7 s. 1608]] Su efecto analgésico puede igualar o superar el de otros opioides parenterales o el de los analgésicos inhalados, pero no alcanza el nivel de la analgesia neuroaxial. [[K7 s. 1608]] En la administración controlada por la paciente, el ajuste habitual es un bolo de 40 microgramos y un tiempo de bloqueo de 2 minutos; es obligatorio que un profesional se dedique exclusivamente a vigilar de cerca a la paciente. [[K7 s. 1608]]</dd>
<dt>Butorfanol y nalbufina</dt><dd>Entre los agonistas–antagonistas mixtos, el butorfanol puede administrarse a 1–2 mg y la nalbufina a 10–20 mg por vía intravenosa o intramuscular. [[K7 s. 1608]] Ambos son eficaces y la depresión respiratoria acumulativa es muy escasa o nula, pero las dosis repetidas pueden producir sedación excesiva. [[K7 s. 1608]]</dd></dl>
<h3>Fármacos complementarios e inhalación</h3><dl class="kl18a-doz">
<dt>Prometazina e hidroxizina</dt><dd>La prometazina, 25–50 mg, o la hidroxizina, 50–100 mg, pueden usarse por vía intramuscular solas o junto con un opioide. [[K7 s. 1608]] Ambas reducen la ansiedad, la necesidad de opioides y la frecuencia de náuseas, y no contribuyen de forma notable a la depresión neonatal. [[K7 s. 1608]] La inyección intramuscular de hidroxizina es dolorosa. [[K7 s. 1608]]</dd>
<dt>Antiinflamatorios no esteroideos</dt><dd>Fármacos como el ketorolaco no se recomiendan en el tratamiento anteparto porque suprimen las contracciones uterinas y favorecen el cierre del conducto arterioso fetal. [[K7 s. 1608]]</dd>
<dt>Benzodiazepinas</dt><dd>Para potenciar la analgesia del bloqueo neuroaxial en una gestante sana a término, puede administrarse midazolam intravenoso (máximo 2 mg) junto con fentanilo intravenoso a dosis bajas (máximo 100 microgramos). [[K7 s. 1608]] A estas dosis no se ha observado amnesia materna, mientras que el uso crónico de diazepam, de acción más prolongada, se ha asociado a depresión fetal. [[K7 s. 1608]]</dd>
<dt>Ketamina</dt><dd>Con 10–15 mg por vía intravenosa puede lograrse una buena analgesia en 2–5 minutos sin pérdida de conciencia. [[K7 s. 1608]] Los bolos grandes (&gt;1 mg/kg) pueden asociarse a contracciones uterinas hipertónicas. [[K7 s. 1608]] Por ello deben distinguirse la administración a dosis bajas y el posible efecto de los bolos grandes sobre el útero. [[K7 s. 1608]] La dosis baja es más útil justo antes del parto o como complemento de la anestesia regional. [[K7 s. 1608–1609]]</dd>
<dt>Óxido nitroso y oxígeno</dt><dd>La inhalación de esta mezcla se usa mucho en el dolor leve del parto. [[K7 s. 1609]] El óxido nitroso tiene muy poco efecto sobre el flujo sanguíneo uterino y las contracciones. [[K7 s. 1609]]</dd></dl></section>
<section class="wrap blk ders-sec" id="kl18a-blok"><h2>Anestesia perineal en la segunda etapa</h2>
<p class="intro">Cuando no se han usado otros métodos o estos resultan insuficientes, el bloqueo pudendo se combina con frecuencia con la infiltración perineal de anestésico local para dar anestesia perineal en la segunda etapa. [[K7 s. 1609]]</p>
${kl18aSekil('pudendal','Ligamento, aguja y guía bajo la espina ciática')}
<ul><li><b>Colocación.</b> Se aplica un abordaje transvaginal en ambos lados con la aguja de Koback o la guía llamada trompeta de Iowa. [[K7 s. 1609]]</li>
<li><b>Inyección.</b> Tras atravesar el ligamento y comprobar que la aspiración es negativa, se inyectan 10 mL de lidocaína al 1% o de cloroprocaína al 2%. [[K7 s. 1609]]</li>
<li><b>Posibles complicaciones.</b> Pueden aparecer inyección intravascular, hematoma retroperitoneal y absceso retropsoas o subglúteo. [[K7 s. 1609]]</li></ul>
<p>En la segunda etapa, nombre la diana. El bloqueo pudendo se dirige al nervio que transmite la sensibilidad perineal y puede completarse con infiltración perineal. [[K7 s. 1606–1609]]</p>
<p><b>¿Por qué se abandonó el bloqueo del plexo paracervical?</b> La tasa de bradicardia fetal es relativamente alta. [[K7 s. 1609]] La proximidad del lugar de inyección a la arteria uterina puede causar vasoconstricción de la arteria, insuficiencia uteroplacentaria y aumento del nivel de anestésico local en la sangre fetal. [[K7 s. 1609]]</p></section>
<section class="wrap blk ders-sec" id="kl18a-baglanti"><h2>¿Cómo modifican el plan del parto los conceptos principales del capítulo?</h2>
<p class="intro">La epidural lumbar continua es la técnica más utilizada y versátil porque cubre necesidades distintas desde la primera etapa hasta el parto. [[K7 s. 1601]]</p>
${kl18aSekil('secim','Examine la opción neuroaxial según la situación clínica','El corte sagital lumbar y las curvas de bloqueo–tiempo son esquemáticos; en la cesárea, la dosis epidural se administra en partes de 5 mL. [[K7 s. 1601–1602]]')}
${kl18aSekil('kse_res','Anestesia combinada espinal-epidural · Técnica de aguja a través de aguja','Los cuerpos vertebrales se ven a la izquierda y la piel a la derecha. El corte muestra la fase previa a la colocación del catéter epidural. [[K7 s. 1622–1623]]')}
<ul><li><b><a href="#/dersler/klinik/18b">Analgesia del parto</a>.</b> Combinar un anestésico local con un opioide en la epidural reduce de forma notable la necesidad de fármaco respecto a usar cada uno por separado. [[K7 s. 1600]] La analgesia epidural con una mezcla diluida no aumenta la tasa de partos operatorios y tiene poco o ningún efecto sobre la progresión del parto. [[K7 s. 1601]]</li>
<li><b>Colocación e hipotensión.</b> Que no refluya sangre ni líquido cefalorraquídeo en la aspiración no descarta que la aguja o el catéter epidural estén en un vaso o en el espacio intratecal. [[K7 s. 1601]] La hipotensión es frecuente en las técnicas regionales; para proteger al feto pueden usarse bolos intravenosos de fenilefrina (40–120 microgramos), oxígeno suplementario, desplazamiento uterino a la izquierda y un bolo intravenoso de líquidos. [[K7 s. 1601]]</li>
<li><b><a href="#/dersler/klinik/18c">Anestesia para la cesárea</a>.</b> Se prefiere la anestesia espinal o epidural a la general por las menores fluctuaciones hemodinámicas, la resolución más lenta de la analgesia en la recuperación y la menor mortalidad materna. [[K7 s. 1601]] En la espinal, la dosis baja de anestésico local evita el riesgo de toxicidad sistémica grave. [[K7 s. 1601]] En la epidural, el riesgo de toxicidad sistémica se reduce administrando lentamente la solución diluida durante el parto y, en la cesárea, fraccionando la dosis total en partes de 5 mL. [[K7 s. 1601–1602]]</li>
<li><b><a href="#/dersler/klinik/18d">Hemorragia materna</a>.</b> La hemorragia, una causa frecuente de morbilidad materna, puede deberse antes del parto a placenta previa, desprendimiento de placenta o rotura uterina. [[K7 s. 1602]] Después del parto, entre las causas frecuentes están la atonía uterina, la retención de placenta, los desgarros obstétricos, la inversión uterina y el uso de tocolíticos antes del parto. [[K7 s. 1602]]</li>
<li><b><a href="#/dersler/klinik/18e">Monitorización fetal y recién nacido</a>.</b> Durante el parto, la asfixia intrauterina es la causa más frecuente de depresión neonatal. [[K7 s. 1602]] El beneficio de la monitorización continua de la frecuencia cardiaca fetal durante el parto es discutible, pero se usa de forma rutinaria junto con otros métodos de vigilancia fetal para orientar el manejo clínico. [[K7 s. 1602]]</li></ul></section>
<section class="wrap blk ders-sec" id="kl18a-p1"><h2>Part I · Verdadero/Falso múltiple</h2><p>Evalúe cada afirmación por separado.</p>
<div class="viz"><div data-viz="mtf" data-q="kl18a-1"></div></div>
<div class="viz"><div data-viz="mtf" data-q="kl18a-2"></div></div>
<div class="viz"><div data-viz="mtf" data-q="kl18a-3"></div></div></section>
<section class="wrap blk ders-sec" id="kl18a-p2"><h2>Part II · SOE 3 · Anestesia clínica</h2>
<div class="card soe-soru"><b>Pregunta inicial</b><p>Se le pide evaluar a una gestante en la que no puede aplicarse analgesia regional en la fase temprana del trabajo de parto. ¿Qué información recoge y cómo discute las opciones de analgesia? ¿Cómo cambia su enfoque cuando comienza el dolor perineal?</p></div>
<h3>Esquema de respuesta</h3><ol class="iskelet"><li>Evalúe la anamnesis, las constantes vitales, la vía aérea, la exploración de la espalda y el índice de masa corporal, y tenga en cuenta el riesgo de aspiración con independencia del momento de la última comida. [[K7 s. 1605]]</li>
<li>Explique el dolor esperado según la etapa y discuta, además de la concentración y la respiración controlada, la opción de óxido nitroso–oxígeno en el dolor leve. [[K7 s. 1606–1609]]</li>
<li>Relacione la elección del fármaco parenteral con el tiempo que falta para el parto, la madurez fetal y la depresión respiratoria de la madre y del recién nacido. [[K7 s. 1607–1608]] Si se elige remifentanilo, se requiere que un profesional se dedique exclusivamente a vigilar a la paciente. [[K7 s. 1608]]</li>
<li>En la segunda etapa, al dolor se suma la distensión de los tejidos perineales; si los demás métodos son insuficientes, discuta el bloqueo pudendo y la infiltración perineal. [[K7 s. 1606–1609]]</li></ol>
<div class="note"><b>Dibuje/Explique.</b> Dibuje la vía que va a la médula por los plexos uterovaginal e hipogástrico inferior en la primera etapa y añada la contribución S2–S4 del nervio pudendo en la segunda. [[K7 s. 1606]]</div>
<div class="note plain"><b>Posibles preguntas adicionales</b><ul><li>Si administra petidina por vía intravenosa o intramuscular, ¿cuándo espera la depresión respiratoria más marcada? [[K7 s. 1607]]</li><li>En el bloqueo paracervical, ¿qué mecanismo puede explicar la bradicardia fetal? [[K7 s. 1609]]</li><li>En la bomba de remifentanilo, ¿cómo describe el bolo y el tiempo de bloqueo? [[K7 s. 1608]]</li></ul></div></section>
<section class="wrap blk ders-sec" id="kl18a-ozet"><h2>Resumen</h2><ul class="ozet">
<li>En la morbilidad obstétrica grave destacan la hemorragia y la preeclampsia. [[K7 s. 1603–1604]]</li>
<li>El momento de la última ingesta oral de la gestante no elimina el riesgo de aspiración. [[K7 s. 1605]]</li>
<li>Al dolor visceral de la primera etapa se suma en la segunda el dolor perineal transmitido por el nervio pudendo. [[K7 s. 1606]]</li>
<li>Al elegir la analgesia parenteral se valoran conjuntamente el paso placentario del fármaco, el tiempo que falta para el parto y la depresión respiratoria materna. [[K7 s. 1607–1608]]</li></ul>
<div data-viz="tamam" data-modul="klinik" data-bolum="18a"></div>
<div class="ders-gec"><a href="#/dersler/klinik/17b">← Artroplastia total de cadera y rodilla, extremidad superior y ahorro de sangre (testigo de Jehová)</a><a href="#/dersler/klinik/18b">Siguiente: Analgesia neuroaxial en el parto: epidural, CSE y complicaciones →</a></div></section>`
};
