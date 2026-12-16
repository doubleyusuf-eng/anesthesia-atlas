VERI.sorular = VERI.sorular || {};
(function () {
  'use strict';
  const kaynak = s => '[[L05 s. ' + s + ']]';
  const madde = (duzey, metin, s) => '<li><b class="lt07-duzey">' + duzey + '</b> ' + metin + ' ' + kaynak(s) + '</li>';
  const oner = (n, ad, s, satirlar) => '<article class="lt07-oneri" id="lt07-r' + n + '"><h3>R' + n + ' · ' + ad + '</h3><ul>' +
    satirlar.map(([d, m, sayfa]) => madde(d, m, sayfa || s)).join('') + '</ul></article>';
  const gebelik = (n, ilac, r, s, istisna, aralik = '') => {
    const satirlar = [
      ['1C', ilac + ' en la gestante: si se requiere bloqueo neuroaxial para cirugía, parto vaginal o cesárea, siga lo indicado en R' + r + ' para pacientes no gestantes' + aralik + '.']
    ];
    if (istisna) satirlar.push(['C', 'En una gestante seleccionada con riesgo trombótico alto, si se necesita un procedimiento no programado o urgente para la madre o el feto, el riesgo de la anestesia general puede superar el de la anestesia neuroaxial. ' + kaynak(s) + ' En ese caso, apartarse de la guía puede considerarse tras una discusión interdisciplinar y una valoración individual del beneficio y el riesgo.']);
    return oner(n, ilac + ' y parto', s, satirlar);
  };
  const perifer = (n, ilac, r, s, vka = false) => oner(n, ilac + ' y bloqueo nervioso periférico', s, [
    ['2C', vka ? 'Con AVK puede realizarse un bloqueo nervioso superficial, sea cual sea el INR objetivo del tratamiento.' : ilac + ' a dosis bajas o altas: puede realizarse un bloqueo nervioso superficial.'],
    ['2C', 'Tras un procedimiento superficial, la dosis siguiente del fármaco puede darse a la hora habitual de la prescripción.'],
    ['1C', 'En el bloqueo nervioso profundo con ' + ilac + ', aplique los requisitos de R' + r + ' para el procedimiento neuroaxial' + (vka ? '' : ' independientemente de la dosis') + '.'],
    ['2C', (vka ? 'Si el INR no ha descendido por debajo del límite recomendado' : 'Si aún no ha transcurrido el intervalo mínimo recomendado sin fármaco') + ', al decidir el abordaje, valore si se puede comprimir el punto de punción y a qué distancia se encuentran los grandes vasos y las estructuras neuroaxiales.']
  ]);
  const viz = (id, ad) => '<div class="viz"><div class="viz-head">' + ad + '</div><div data-viz="lt07_' + id + '"></div><p class="viz-cap"></p></div>';
  const nav = [
    ['giris','Alcance'], ['oral','Fármacos orales'], ['parenteral','Heparinas y fondaparinux'], ['trombosit','Antiagregantes'],
    ['olcum','Laboratorio'], ['acil','Reversión urgente'], ['izlem','Técnica y vigilancia'], ['p1','Part I'], ['p2','Part II'], ['ozet','Resumen']
  ];
  const sor = (no, kok, s, satirlar) => ({
    no, kok, kagit:'Paper B · Anestesia clínica', kaynak:kaynak(s),
    onermeler:satirlar.map(([t,d,n,p]) => ({t,d,n:n + ' ' + kaynak(p)}))
  });
  VERI.sorular['lt07-1'] = sor(1,'Está valorando la última dosis de anticoagulante antes de un procedimiento neuroaxial.',7,[
    ['Para apixabán a dosis bajas, el intervalo mínimo es de 24 horas.',false,'Para apixabán a dosis bajas, el límite inferior es de 36 horas.',7],
    ['Con rivaroxabán a dosis bajas y un ClCr de 25 mL/min, se esperan al menos 30 horas.',true,'Con un ClCr inferior a 30 mL/min, el intervalo para rivaroxabán y edoxabán sube a 30 horas.',7],
    ['En todo paciente tratado con AVK, un INR de 1,4 basta para un procedimiento neuroaxial.',false,'El objetivo es un INR normal; un valor inferior a 1,5 solo es aceptable en un paciente seleccionado tras una valoración individual del beneficio y el riesgo.',7],
    ['Con el catéter neuroaxial colocado puede darse la dosis siguiente de ACOD.',false,'Con ACOD, primero se retira el catéter.',7],
    ['Para ACOD a dosis altas, el intervalo mínimo estándar es de 72 horas.',true,'En el grupo de dosis alta, el tiempo mínimo es de 72 horas; la insuficiencia renal puede exigir medir el fármaco.',7]
  ]);
  VERI.sorular['lt07-2'] = sor(2,'Procedimiento y dosis siguiente en el paciente con tratamiento antiagregante',9,[
    ['200 mg diarios de aspirina se consideran una dosis alta según R16.',true,'El límite de dosis alta es de 200 mg o más.',8],
    ['Para ticagrelor, el intervalo mínimo antes del procedimiento neuroaxial es de 3 días.',false,'Para ticagrelor se necesitan al menos 5 días.',8],
    ['Tras retirar el catéter, pueden darse 75 mg de clopidogrel sin demora.',true,'Con la dosis de mantenimiento no se requiere espera adicional.',9],
    ['Para 300 mg de clopidogrel se esperan al menos 2 días tras el procedimiento neuroaxial.',true,'El intervalo previsto para la dosis de carga es de 2 días y el catéter debe haberse retirado.',9],
    ['Los tiempos de espera de los fármacos combinados se suman.',false,'En el uso combinado, el fármaco que exige el intervalo más largo es el determinante.',9]
  ]);
  VERI.sorular['lt07-3'] = sor(3,'Prevención del sangrado y vigilancia neurológica',10,[
    ['Realizar un bloqueo profundo con guía ecográfica acorta el intervalo sin fármaco.',false,'La ecografía reduce el riesgo de punción vascular, pero los intervalos de tiempo se mantienen.',10],
    ['Para retirar el catéter se respetan intervalos sin fármaco similares a los de la colocación.',true,'La retirada también es un procedimiento que puede causar sangrado.',10],
    ['Una punción hemática puede obligar a retrasar la dosis siguiente.',true,'La decisión se toma valorando conjuntamente la trombosis, la coagulopatía, la hemostasia y las características del fármaco.',10],
    ['Ante un déficit nuevo que sugiera hematoma espinal, la prueba de imagen urgente preferida es la RM.',true,'La guía considera la resonancia magnética el estándar de referencia para el diagnóstico.',10],
    ['En el paciente de alto riesgo, la evaluación periódica debe durar más de 24 horas.',true,'La vigilancia por personal formado dura al menos 24 horas y se prolonga si el riesgo es alto.',10]
  ]);
  SAYFALAR['dersler/literatur/07'] = {
    grup:'dersler', eyebrow:'Literatura actual · ESAIC–ESRA · 2022',
    baslik:'ESAIC/ESRA 2022: anestesia regional en pacientes que reciben fármacos antitrombóticos',
    lede:'¿Para qué fármaco, qué dosis y qué procedimiento calcula el tiempo entre la última dosis y el bloqueo? La retirada del catéter y la dosis siguiente forman parte del mismo plan. [[L05 s. 10]]',
    html:`
<nav class="wrap ders-nav">${nav.map(([id,ad]) => '<button data-scroll="lt07-' + id + '">' + ad + '</button>').join('')}</nav>
<section class="wrap blk ders-sec" id="lt07-giris"><h2>¿Qué decisión aborda la guía?</h2>
<div class="card"><h3>Ficha de la guía</h3><p>La guía conjunta elaborada por Kietaibl, Ferrandis, Godier y colaboradores en nombre de la ESAIC y la ESRA se publicó en 2022 en la revista <i>European Journal of Anaesthesiology</i> (39, 100–132). [[L05 s. 1]]</p>
<p>Su alcance es la prevención y el reconocimiento del hematoma asociado al procedimiento en adultos que recibirán un bloqueo neuroaxial o periférico bajo tratamiento anticoagulante o antiagregante. [[L05 s. 1]] El panel, que partía de los intervalos de tiempo de guías anteriores, se preguntó además cuándo cambian esos intervalos en distintas situaciones clínicas. [[L05 s. 2]]</p>
<p>Tras la búsqueda sistemática se emplearon GRADE y Delphi; 1 indica una recomendación fuerte y 2 una débil; la certeza de la evidencia se valoró como GRADE C en todos los puntos. [[L05 s. 5]] En las afirmaciones marcadas solo con C no se indica un número para la fuerza de la recomendación. [[L05 s. 7]]</p></div>
<ul><li>Como ejemplos del grupo profundo pueden citarse el bloqueo del plexo lumbar, el ciático proximal y el infraclavicular. [[L05 s. 4]]</li><li>El grupo superficial incluye el bloqueo femoral, el ciático poplíteo y el axilar. [[L05 s. 4]]</li></ul>
${viz('yer','Elección del bloqueo según el riesgo de sangrado')}
<p>Si hay sangrado, ¿puede controlarse con compresión? Si el hematoma crece, ¿qué estructura se lesiona? En una zona profunda puede hacer falta cirugía para detener el sangrado, mientras que en una zona superficial y comprimible la necesidad de intervención es menor. [[L05 s. 4]] La distancia entre el nervio y la piel no es por sí sola un criterio de clasificación; la anatomía, la constitución corporal, el abordaje empleado y la experiencia de quien lo realiza influyen en la valoración. [[L05 s. 4]]</p>
<p>Por ejemplo, la guía incluye los abordajes del plexo lumbar y del ciático proximal en el grupo profundo, y los bloqueos femoral y ciático poplíteo en el superficial. [[L05 s. 4]] Si el tratamiento antitrombótico se interrumpiera solo para realizar un bloqueo, en un paciente con riesgo alto de tromboembolia o isquemia debe considerarse también una opción anestésica que permita mantener el tratamiento. [[L05 s. 4]]</p>
<p>El panel examinó la aparición de hematomas periféricos o neuroaxiales a partir de siete comparaciones de fármacos y diez preguntas clínicas. [[L05 s. 1]] Como el suceso es raro, además de las comparaciones aleatorizadas se valoraron estudios retrospectivos, series de casos y casos clínicos. [[L05 s. 5]] En el 57,5% de las recomendaciones hubo consenso fuerte y en el 42,5% consenso. [[L05 s. 1]] Estas proporciones indican el grado de acuerdo del panel; la certeza de la evidencia de los estudios clínicos siguió siendo C en todas las recomendaciones. [[L05 s. 5]]</p></section>
<section class="wrap blk ders-sec" id="lt07-oral"><h2>Anticoagulantes orales · R1–R6</h2>
<p>En el caso de los AVK, el momento del procedimiento lo determina el INR del paciente; en el de los anticoagulantes orales directos (ACOD), el nombre del fármaco, la categoría de dosis y el aclaramiento de creatinina (ClCr). [[L05 s. 7]]</p>
<ul><li>Tras suspender un AVK, el objetivo es el INR normal local. El intervalo recomendado es de 3 días para el acenocumarol, 5 para la warfarina y la fluindiona, y 7 para el fenprocumón. [[L05 s. 7]]</li><li>Para los ACOD a dosis altas, el intervalo mínimo es de 72 horas. Si la función renal está reducida, también se valora el resultado de la prueba específica del fármaco. [[L05 s. 7]]</li></ul>
${viz('oral','ACOD a dosis bajas · de la última dosis al procedimiento')}
<p>Para determinar la categoría de dosis, pregunte qué enfermedad se trata. [[L05 s. 3]] Para la profilaxis de la tromboembolia venosa (TEV) tras una prótesis de cadera o de rodilla, 2,5 mg de apixabán dos veces al día pertenecen a la categoría de dosis baja. [[L05 s. 3]] En cambio, la prevención del ictus en la fibrilación auricular no valvular pertenece a la categoría de dosis alta; en ese mismo paciente, la dosis del comprimido puede estar reducida por la edad, el peso o la función renal. [[L05 s. 3]]</p>
${oner(1,'Antagonista de la vitamina K (AVK)',7,[
 ['1C','Sea cual sea el INR objetivo durante el tratamiento, el AVK debe suspenderse y, para un procedimiento neuroaxial, el INR debe volver al intervalo normal del laboratorio local (por ejemplo, 1,1).'],
 ['2C','Si se sopesa con cuidado el beneficio de evitar la anestesia general y usar la técnica neuroaxial, en un paciente seleccionado puede aceptarse un INR &lt;1,5.'],
 ['2C','Se recomienda que la última dosis se tome 3 días antes del procedimiento con acenocumarol, 5 días con warfarina o fluindiona y 7 días con fenprocumón.'],
 ['1C','Programe la dosis de AVK tras el procedimiento neuroaxial según las guías de profilaxis de la TEV posoperatoria o de anticoagulación terapéutica.'],
 ['1C','Si el catéter neuroaxial sigue colocado, dé la dosis siguiente de AVK solo después de retirarlo.'],
 ['2C','Mientras se espera a retirar el catéter puede usarse una heparina de bajo peso molecular (HBPM) a dosis baja.']
])}
${gebelik(2,'AVK',1,7,true)}
${perifer(3,'AVK',1,7,true)}
${oner(4,'Anticoagulante oral directo',7,[
 ['1C','Con dosis bajas, desde la última toma hasta el procedimiento neuroaxial espere al menos 24 horas para rivaroxabán y edoxabán, 36 horas para apixabán y 48 horas para dabigatrán.'],
 ['1C','Si el ClCr es &lt;30 mL/min, entre la última dosis baja de rivaroxabán o edoxabán y el procedimiento neuroaxial deben pasar al menos 30 horas.'],
 ['1C','En el paciente con ACOD a dosis altas deben pasar al menos 72 horas desde la última dosis antes del procedimiento neuroaxial.'],
 ['2C','Con dabigatrán a dosis alta y ClCr &lt;50 mL/min, o con un inhibidor directo del factor Xa a dosis alta y ClCr &lt;30 mL/min, puede realizarse el procedimiento neuroaxial cuando la prueba adecuada al fármaco esté dentro del intervalo normal del laboratorio local.'],
 ['1C','Dé la dosis baja de ACOD posterior al procedimiento neuroaxial según las guías de profilaxis de la TEV posoperatoria o de anticoagulación terapéutica.'],
 ['1C','El catéter neuroaxial colocado debe haberse retirado antes de la dosis siguiente de ACOD.'],
 ['2C','Con el catéter colocado, en este intervalo puede usarse HBPM a dosis baja o heparina no fraccionada (HNF) a dosis baja.']
])}
${gebelik(5,'ACOD',4,7,false)}
${perifer(6,'ACOD',4,7)}
<p>Para fijar los intervalos sin fármaco se tomaron como base unas dos semividas de eliminación con dosis bajas y de cuatro a cinco con dosis altas. [[L05 s. 13]] La cantidad de fármaco que queda al final de esos tiempos puede variar de una persona a otra; en las mediciones realizadas tras suspender un ACOD a dosis altas, la edad avanzada, el peso bajo y la reducción del aclaramiento se asociaron con el nivel residual. [[L05 s. 13]] Que el umbral de 30 ng/mL de las recomendaciones evite el sangrado no se ha confirmado con estudios clínicos. [[L05 s. 13]]</p></section>
<section class="wrap blk ders-sec" id="lt07-parenteral"><h2>Heparinas y fondaparinux · R7–R15</h2>
<p>En los fármacos de administración subcutánea, además de la dosis diaria se pregunta por la función renal y, en el caso de la HNF, si la última dosis fue intravenosa o subcutánea. [[L05 s. 8]]</p>
<ul><li>Con HNF subcutánea a dosis baja se requieren al menos 4 horas. A dosis alta también se exige un objetivo de laboratorio, y el intervalo mínimo recomendado es de 6 horas si es intravenosa y de 12 horas si es subcutánea. [[L05 s. 8]]</li><li>Con fondaparinux a dosis baja, el intervalo mínimo es de 36 horas. Si el ClCr es inferior a 50 mL/min, el intervalo se amplía a 72 horas o la dosis diaria se reduce a 1,5 mg. [[L05 s. 8]]</li></ul>
${viz('heparin','HBPM · tiempo de espera según la dosis y la función renal')}
${oner(7,'Procedimiento neuroaxial con HBPM',8,[
 ['1C','Entre la administración de HBPM a dosis baja y el procedimiento neuroaxial deben pasar al menos 12 horas.'],
 ['1C','Si el ClCr es &lt;30 mL/min, la dosis baja debe reducirse a la mitad o el intervalo sin fármaco duplicarse, es decir, ampliarse a 24 horas.'],
 ['1C','Si la dosis diaria supera 50 UI anti-Xa/kg, se considera dosis alta y la última administración debe haberse hecho al menos 24 horas antes del procedimiento neuroaxial.'],
 ['1C','Si el ClCr es &lt;30 mL/min, la dosis alta debe reducirse a la mitad o el intervalo sin fármaco duplicarse, es decir, ampliarse a 48 horas.'],
 ['1C','Para programar la HBPM a dosis baja tras el procedimiento, siga las guías de profilaxis de la TEV posoperatoria o de anticoagulación terapéutica.'],
 ['2C','Con un catéter neuroaxial colocado, posponga la dosis alta siguiente hasta retirar el catéter; entretanto puede usarse HBPM a dosis baja.']
])}
${gebelik(8,'HBPM subcutánea',7,8,true,' (R8 indica para el parto un intervalo comparable de 10–12 horas)')}
${perifer(9,'HBPM',7,8)}
${oner(10,'Heparina no fraccionada',8,[
 ['1C','En el paciente con HNF subcutánea a dosis baja (≤200 UI/kg/día), deje al menos 4 horas entre la última administración y el procedimiento neuroaxial.'],
 ['2C','En el paciente con HNF a dosis alta (>200 UI/kg/día), el procedimiento neuroaxial puede realizarse si la actividad anti-Xa, el tiempo de tromboplastina parcial activada (TTPa) o el tiempo de coagulación activado (TCA) han vuelto al intervalo normal local.'],
 ['2C','Se recomienda que pasen al menos 6 horas entre la última administración intravenosa de HNF a dosis alta y el procedimiento, y al menos 12 horas desde la última subcutánea.'],
 ['1C','Programe la HNF subcutánea a dosis baja tras el procedimiento neuroaxial según la guía de profilaxis de la TEV posoperatoria o de anticoagulación terapéutica.'],
 ['2C','En pacientes seleccionados sometidos a cirugía vascular, tras valorar con cuidado el beneficio y el riesgo, puede aceptarse un intervalo corto de 1 hora entre el procedimiento y la dosis de heparina siguiente.'],
 ['2C','Con el catéter colocado, la HNF a dosis alta se pospone hasta la retirada del catéter; entretanto puede usarse HNF o HBPM a dosis baja.']
])}
${gebelik(11,'HNF',10,8,true)}
${perifer(12,'HNF',10,8)}
${oner(13,'Fondaparinux',8,[
 ['1C','Con fondaparinux subcutáneo a dosis baja (≤2,5 mg/día), deje al menos 36 horas entre la última administración y el procedimiento neuroaxial.'],
 ['1C','Si el ClCr es &lt;50 mL/min, entre la última dosis baja y el procedimiento deben pasar al menos 72 horas o debe reducirse la dosis diaria a 1,5 mg.'],
 ['1C','En el paciente con fondaparinux subcutáneo a dosis alta (>2,5 mg/día) no se recomienda el procedimiento neuroaxial.'],
 ['2C','Un procedimiento inevitable, como la retirada del catéter, puede realizarse cuando la actividad anti-Xa calibrada para fondaparinux haya vuelto al intervalo normal del laboratorio local.'],
 ['2C','En ese caso se recomienda que la última dosis alta subcutánea se haya administrado unos 4 días antes del procedimiento.'],
 ['1C','Programe la dosis baja subcutánea posterior al procedimiento neuroaxial según las guías de profilaxis de la TEV posoperatoria o de anticoagulación terapéutica.']
])}
${gebelik(14,'Fondaparinux',13,8,false)}
${perifer(15,'Fondaparinux',13,8)}
</section>
<section class="wrap blk ders-sec" id="lt07-trombosit"><h2>Antiagregantes y combinaciones urgentes · R16–R21</h2>
<p>Al suspender un inhibidor de P2Y12, determine el nombre del fármaco; al reanudarlo, si el catéter ya se ha retirado y si la dosis que se va a dar es de mantenimiento o de carga. [[L05 s. 9]]</p>
<ul><li>Antes del procedimiento, el ticagrelor se suspende al menos 5 días, el clopidogrel 5–7 días y el prasugrel 7 días. [[L05 s. 8]]</li><li>En las combinaciones se toma como base el intervalo sin fármaco más largo. Si con el catéter colocado hace falta un tratamiento antitrombótico urgente, el equipo valora el momento de la retirada. [[L05 s. 9]]</li></ul>
${viz('trombosit','Inhibidores de P2Y12 · primera dosis tras retirar el catéter')}
${oner(16,'Aspirina',8,[
 ['1C','En el paciente con aspirina a dosis baja (&lt;200 mg), si la valoración cuidadosa del beneficio y el riesgo es favorable, la aspirina no constituye una contraindicación para el procedimiento neuroaxial.'],
 ['1C','En este paciente se prefiere la anestesia raquídea de punción única a la epidural.'],
 ['1C','Si se usa aspirina a dosis alta (≥200 mg), se deja un intervalo de hasta 7 días entre la última dosis y el procedimiento neuroaxial, con un mínimo de 3 días si el recuento plaquetario es normal.'],
 ['2C','Para volver a dar aspirina a dosis alta tras el procedimiento neuroaxial pueden esperarse al menos 6 horas.']
])}
${oner(17,'Inhibidores de P2Y12',9,[
 ['1C','Sea cual sea la dosis, tras la última toma y antes del procedimiento neuroaxial espere al menos 5 días con ticagrelor, 5–7 días con clopidogrel y 7 días con prasugrel.',8],
 ['2C','Tras el procedimiento neuroaxial pueden darse 75 mg de clopidogrel sin demora, prasugrel o ticagrelor al menos 24 horas después y 300 mg de clopidogrel al menos 2 días después.'],
 ['2C','Si el catéter neuroaxial sigue colocado, la dosis siguiente del inhibidor de P2Y12 solo debe darse después de retirarlo.']
])}
${oner(18,'Tratamiento antiagregante y bloqueo periférico',9,[
 ['2C','Tras una valoración individual cuidadosa del beneficio y el riesgo, puede realizarse un bloqueo nervioso superficial sea cual sea la dosis del fármaco.'],
 ['2C','En los bloqueos nerviosos profundos deben seguirse las recomendaciones del procedimiento neuroaxial, sea cual sea la dosis del antiagregante (R17).']
])}
${oner(19,'Varios antitrombóticos',9,[
 ['1C','Entre los antitrombóticos combinados, identifique el de intervalo sin fármaco más largo y planifique la espera previa al procedimiento según el tiempo que exija ese fármaco.']
])}
${oner(20,'Tratamiento combinado urgente con el catéter colocado',9,[
 ['2C','Si con el catéter neuroaxial colocado hay que administrar con urgencia una combinación de antitrombóticos, se recomiendan el manejo interdisciplinar, la medición de los niveles farmacológicos en el laboratorio y vigilancia neurológica tras el procedimiento neuroaxial.'],
 ['2C','Cuando se administra una carga de aspirina y clopidogrel, puede considerarse retirar de inmediato el catéter neuroaxial antes de que el clopidogrel alcance su efecto pleno.'],
 ['2C','En el tratamiento combinado antiagregante y anticoagulante, el catéter puede retirarse tras reducir la dosis del anticoagulante o tras sustituir el antiagregante por un fármaco de acción corta (tirofibán, eptifibatida, cangrelor).']
])}
${oner(21,'Tratamiento parenteral en el paciente crítico',9,[
 ['2C','Si con un catéter neuroaxial o nervioso profundo colocado se necesita con urgencia un inhibidor directo de la trombina por vía parenteral (argatrobán, bivalirudina, desirudina), una prostaglandina (prostaciclina, epoprostenol) o un inhibidor de la glucoproteína IIb/IIIa (abciximab, eptifibatida, tirofibán), se recomiendan el manejo interdisciplinar, la medición de los niveles farmacológicos y vigilancia neurológica tras el procedimiento neuroaxial.'],
 ['2C','El catéter puede retirarse tras suspender el fármaco de acción corta durante cuatro a cinco semividas; por ejemplo, se esperan 4 horas para el argatrobán y 1 hora para la prostaciclina.']
])}
</section>
<section class="wrap blk ders-sec" id="lt07-olcum"><h2>¿En qué pacientes se complementa el tiempo desde la última dosis con una determinación analítica? · R22–R30</h2>
<p>Al interpretar el tiempo transcurrido desde la suspensión del fármaco, valore conjuntamente qué fármaco se mide, en qué unidades y si el paciente presenta una alteración de su eliminación. [[L05 s. 9]]</p>
<ul><li>Para los AVK se busca un INR normal local; para la HNF a dosis alta, un valor de TTPa, actividad anti-Xa o TCA dentro del intervalo normal local o por debajo de él. [[L05 s. 9]]</li><li>Con HBPM o fondaparinux a dosis alta, el objetivo anti-Xa es ≤0,1 UI/mL. Con dabigatrán a dosis alta, se busca que el tiempo de trombina esté dentro del intervalo normal local o por debajo, o que el nivel del fármaco sea inferior a 30 ng/mL. [[L05 s. 9]]</li></ul>
${viz('olcum','Inhibidor directo del factor Xa a dosis alta · dos pruebas, dos unidades')}
${oner(22,'Puntuación de riesgo de sangrado',9,[
 ['2C','La puntuación de riesgo de sangrado no modifica el tiempo que debe pasar desde la última toma del fármaco hasta el procedimiento ni desde este hasta la dosis siguiente.']
])}
${oner(23,'Medición del efecto del AVK',9,[
 ['1C','Sea cual sea el tiempo transcurrido desde la suspensión del AVK, antes de un procedimiento neuroaxial o nervioso profundo el objetivo es un INR normal (R1).']
])}
${oner(24,'Medición del efecto de la HNF a dosis alta',9,[
 ['1C','Sea cual sea el tiempo transcurrido desde la última dosis alta de HNF, en un procedimiento neuroaxial o nervioso profundo se busca un valor del TTPa, de la actividad anti-Xa o del TCA dentro del intervalo normal del laboratorio local o por debajo (R10).']
])}
${oner(25,'Anti-Xa para HBPM o fondaparinux',9,[
 ['2C','En el paciente con HBPM o fondaparinux a dosis alta, para un procedimiento neuroaxial o nervioso profundo el objetivo es una actividad anti-Xa ≤0,1 UI/mL; la medición puede acortar o alargar el intervalo posterior a la última dosis.'],
 ['2C','Tanto si la HBPM se ha dado a dosis baja como alta, con ClCr &lt;30 mL/min, edad avanzada, fragilidad o peso corporal muy bajo, la actividad anti-Xa residual puede ayudar a programar el procedimiento.']
])}
${oner(26,'Calibración para el inhibidor directo del factor Xa',9,[
 ['2C','Con un inhibidor directo del factor Xa a dosis alta, el objetivo para un procedimiento neuroaxial o profundo es una concentración calibrada para el fármaco &lt;30 ng/mL o una actividad anti-Xa ≤0,1 UI/mL; el resultado puede acortar o alargar el intervalo sin fármaco.'],
 ['2C','En el paciente con ClCr &lt;30 mL/min puede considerarse medir el efecto residual del inhibidor directo del factor Xa para decidir el momento del procedimiento neuroaxial o nervioso profundo.']
])}
${oner(27,'Dabigatrán y tiempo de trombina',9,[
 ['2C','Con dabigatrán a dosis alta, para un procedimiento neuroaxial o profundo se busca que el tiempo de trombina esté dentro del intervalo normal local o por debajo, o que la concentración de dabigatrán sea &lt;30 ng/mL; el resultado puede acortar la espera.'],
 ['2C','Si el ClCr es &lt;50 mL/min, puede considerarse medir el efecto residual del dabigatrán para decidir el momento del procedimiento neuroaxial o nervioso profundo.']
])}
${oner(28,'Pruebas con anticoagulante a dosis baja',9,[
 ['2C','En el paciente con anticoagulante a dosis baja no se recomienda una prueba de laboratorio sistemática para un procedimiento neuroaxial o un bloqueo nervioso profundo o superficial.'],
 ['2C','Si existe una situación que altere la eliminación del anticoagulante, como la insuficiencia renal, puede considerarse medir el fármaco.']
])}
${oner(29,'Procedimiento superficial y dosis alta',9,[
 ['2C','En el paciente con anticoagulante a dosis alta no se recomienda una prueba de laboratorio sistemática para un bloqueo nervioso superficial.'],
 ['2C','Si se va a realizar un bloqueo superficial con AVK, HNF o HBPM, para el valor de laboratorio específico del fármaco se busca el intervalo terapéutico propio del paciente o un valor inferior.'],
 ['C','Cuando se publicó la guía no se había definido un intervalo terapéutico en este sentido para los ACOD.']
])}
${oner(30,'Pruebas de función plaquetaria',9,[
 ['No se pudo dar una recomendación','El panel no pudo dar una recomendación general sobre la monitorización del efecto de la aspirina y de los inhibidores de P2Y12 antes de un procedimiento neuroaxial o un bloqueo nervioso profundo o superficial.'],
 ['2C','Si se planifica un procedimiento neuroaxial o nervioso profundo, puede considerarse como objetivo que las pruebas específicas de función plaquetaria estén dentro del intervalo normal local.']
])}
<p>El tiempo de trombina es muy sensible al efecto residual del dabigatrán; si se desconoce la hora de la última dosis y no se dispone de una prueba calibrada para el fármaco, un resultado normal es útil para descartar el efecto remanente. [[L05 s. 21]] En cuanto a la HBPM, se desconoce a partir de qué valor anti-Xa aumenta de forma notable el riesgo de sangrado; el objetivo recomendado sirve para valorar si persiste un efecto anticoagulante detectable. [[L05 s. 21]]</p></section>
<section class="wrap blk ders-sec" id="lt07-acil"><h2>Reversión del efecto anticoagulante en urgencias · R31–R34</h2>
<p>En la decisión de un procedimiento urgente importa tanto el nombre del antídoto administrado como si el efecto antitrombótico correspondiente se ha revertido por completo. [[L05 s. 9]]</p>
<ul><li>Para los AVK se usa CCP dosificado según el INR junto con 10 mg de vitamina K; para la HNF, protamina evitando la sobredosis. [[L05 s. 9]]</li><li>En los inhibidores directos del factor Xa, ni el andexanet alfa ni el CCP ni el CCPa modifican el tiempo de espera. No se ha podido dar una recomendación para la reversión urgente de la HBPM, el fondaparinux y los inhibidores de P2Y12. [[L05 s. 9–10]]</li></ul>
${viz('acil','Procedimiento urgente · reversión específica del dabigatrán')}
${oner(31,'Reversión del efecto del AVK',9,[
 ['2C','En una urgencia, si el efecto del AVK se ha revertido por completo con concentrado de complejo protrombínico (CCP) dosificado según el INR junto con 10 mg de vitamina K, el procedimiento neuroaxial o profundo es posible desde el punto de vista farmacológico tras una valoración individual del beneficio y el riesgo.']
])}
${oner(32,'Antagonismo del dabigatrán y de los inhibidores del factor Xa',9,[
 ['2C','En una urgencia, el procedimiento neuroaxial o nervioso profundo puede realizarse una vez revertido por completo el efecto anticoagulante del dabigatrán con su antídoto específico, el idarucizumab.'],
 ['2C','El uso de agentes hemostáticos inespecíficos (CCP o CCP activado) no modifica los intervalos de tiempo necesarios para el dabigatrán.'],
 ['2C','La administración de andexanet alfa no modifica los intervalos de tiempo necesarios.'],
 ['2C','La administración de CCP o CCP activado tampoco modifica los intervalos de tiempo para los inhibidores directos del factor Xa.']
])}
${oner(33,'Antagonismo de las heparinas y del fondaparinux',9,[
 ['2C','En una urgencia, si el efecto de la HNF se ha revertido por completo con sulfato o cloruro de protamina y se ha evitado una dosis excesiva de protamina, el procedimiento neuroaxial o nervioso profundo es posible desde el punto de vista farmacológico.'],
 ['No se pudo dar una recomendación','El panel no pudo dar una recomendación sobre la reversión del efecto de la HBPM o del fondaparinux para un procedimiento neuroaxial o nervioso profundo urgente.']
])}
${oner(34,'Reversión del efecto antiagregante',10,[
 ['1C','En el paciente con aspirina a dosis baja en el periodo perioperatorio, el procedimiento neuroaxial o nervioso profundo no está contraindicado y la reversión del efecto no modifica los intervalos de tiempo.'],
 ['1C','Las urgencias como el síndrome coronario agudo suelen requerir una dosis de carga de antiagregante; en estas condiciones no debe realizarse un procedimiento neuroaxial o nervioso profundo.'],
 ['No se pudo dar una recomendación','El panel no pudo dar una recomendación sobre revertir el efecto de los inhibidores de P2Y12 para realizar el procedimiento.']
])}
<p>La guía recuerda que la propia protamina tiene propiedades anticoagulantes. [[L05 s. 23]] En el paciente tratado con HBPM, la protamina neutraliza sobre todo el efecto antitrombínico (factor IIa), mientras que el efecto anti-Xa persiste; la reversión completa prevista para la HNF no puede extrapolarse a este caso. [[L05 s. 23]]</p></section>
<section class="wrap blk ders-sec" id="lt07-izlem"><h2>Técnica de bloqueo, catéter y vigilancia neurológica · R35–R40</h2>
<p>La retirada del catéter también es un procedimiento con riesgo de sangrado; planifique cuándo retirarlo y determine quién evaluará los nuevos signos neurológicos tras la retirada. [[L05 s. 10]]</p>
<ul><li>Para la inserción de la aguja y la retirada del catéter se aplican intervalos sin fármaco similares. Si la punción es hemática, el equipo valora retrasar la dosis siguiente. [[L05 s. 10]]</li><li>El personal formado realiza una evaluación periódica durante al menos 24 horas tras el procedimiento. Si el riesgo es alto, la vigilancia es más prolongada. [[L05 s. 10]]</li></ul>
${viz('izlem','Hematoma epidural · compresión medular y vigilancia neurológica')}
${oner(35,'Uso de la ecografía',10,[
 ['1C','Como la ecografía reduce el riesgo de punción vascular, se recomienda en el paciente que recibe anticoagulantes o antiagregantes.'],
 ['1C','En el paciente que recibe AVK, ACOD, HBPM, HNF, fondaparinux o un inhibidor de P2Y12, la guía ecográfica no modifica los intervalos exigidos desde la última dosis hasta el procedimiento ni desde este hasta la dosis siguiente en el bloqueo periférico superficial o profundo.'],
 ['1C','La aspirina perioperatoria a dosis baja (&lt;200 mg) no contraindica el bloqueo periférico superficial ni profundo, y el uso de ecografía no modifica los intervalos de tiempo.']
])}
${oner(36,'Punción, colocación y retirada del catéter',10,[
 ['1C','En los lugares de bloqueo neuroaxial, profundo o superficial deben respetarse intervalos sin fármaco similares para la punción con aguja sola, para la colocación del catéter con aguja y para la retirada del catéter.']
])}
${oner(37,'Clase de riesgo del bloqueo periférico',10,[
 ['1C','Los bloqueos nerviosos superficiales pueden realizarse mientras continúa el tratamiento anticoagulante o antiagregante.'],
 ['1C','En los bloqueos nerviosos profundos, aplique las recomendaciones específicas del fármaco dadas para los procedimientos neuroaxiales.']
])}
${oner(38,'Elección de la técnica y experiencia',10,[
 ['1C','Al planificar el procedimiento, valore las posibles consecuencias del sangrado local asociado al bloqueo y vigílelas después.'],
 ['1C','Elija la técnica de menor riesgo de sangrado; el procedimiento debe realizarlo un profesional con experiencia en bloqueos guiados por ecografía.']
])}
${oner(39,'Punción hemática',10,[
 ['2C','La presencia de sangre en la aguja o el catéter por punción de un vaso puede exigir retrasar la dosis siguiente; determine el tiempo en equipo según el riesgo de trombosis del paciente, la coagulopatía perioperatoria, la adecuación de la hemostasia posoperatoria y las propiedades farmacológicas del antitrombótico.']
])}
${oner(40,'Reconocimiento del hematoma espinal o epidural',10,[
 ['1C','En el paciente que recibe anticoagulantes o antiagregantes perioperatorios, tras un bloqueo neuroaxial o profundo el equipo debe vigilar la aparición de un déficit neurológico nuevo o progresivo. ' + kaynak(10) + ' Son signos de alarma el dolor de espalda de aparición reciente o creciente, el adormecimiento o la debilidad de las piernas, la disfunción intestinal o vesical y una duración o extensión del bloqueo motor o sensitivo que el anestésico local no explica.'],
 ['2C','Explique al paciente, antes y después de la operación, que debe comunicar estos síntomas lo antes posible; esta información es especialmente importante en la cirugía ambulatoria.'],
 ['2C','El personal formado debe realizar una evaluación periódica durante al menos 24 horas tras el procedimiento y mantener la vigilancia más tiempo en los pacientes de alto riesgo.'],
 ['1C','Ante un déficit que sugiera hematoma espinal o epidural, si es posible se requiere una exploración neurológica especializada y/o una prueba de imagen inmediata; el estándar de referencia preferido es la resonancia magnética (RM).'],
 ['2C','Si hay indicación de descompresión quirúrgica, para la recuperación neurológica debe realizarse en las primeras 6 horas.']
])}
<p>Los signos pueden comenzar unas horas después de la punción o de la retirada del catéter, pero también pueden aparecer días después. [[L05 s. 28]] También se han descrito dolor unilateral o pérdida sensitiva o motora aislada. [[L05 s. 28]] En el paciente con infusión continua de anestésico local, un bloqueo motor que progresa de forma inesperada debe aumentar la sospecha de hematoma. [[L05 s. 28]]</p>
<aside class="note"><h3>Diferencias con el libro</h3><ul>
<li>Compárese con <a href="#/dersler/klinik/22b">los intervalos para rivaroxabán y apixabán en Anestesia clínica 22b</a>: la guía mantiene 72 horas con dosis alta y, con dosis baja, da 24 horas para el rivaroxabán (30 horas si el ClCr es &lt;30 mL/min) y 36 horas para el apixabán. [[L05 s. 7]]</li>
<li>A <a href="#/dersler/klinik/22b">la valoración anti-Xa de Anestesia clínica 22b</a> se añade un objetivo numérico: con un inhibidor directo del factor Xa a dosis alta puede buscarse un nivel calibrado &lt;30 ng/mL o una actividad anti-Xa ≤0,1 UI/mL. [[L05 s. 9]]</li>
<li>Relacione <a href="#/dersler/klinik/22b">las recomendaciones sobre la aspirina de Anestesia clínica 22b</a> con la dosis diaria: en R16, justo 200 mg están en el grupo de dosis alta; la última dosis se toma con una antelación mínima de 3 días (con recuento plaquetario normal) y de hasta 7 días, y para la dosis alta siguiente se esperan al menos 6 horas. [[L05 s. 8]]</li>
<li>Si se consideran <a href="#/dersler/klinik/23b">los abordajes del plexo braquial de Anestesia clínica 23b</a> según las consecuencias del sangrado, el bloqueo infraclavicular pertenece al grupo profundo y el axilar al superficial. [[L05 s. 4]] El uso de ecografía no modifica los intervalos sin fármaco que exige esta distinción. [[L05 s. 10]]</li></ul></aside></section>
<section class="wrap blk ders-sec" id="lt07-p1"><h2>Part I · Verdadero/falso múltiple</h2><p>Valore cada afirmación de forma independiente.</p>
<div data-viz="mtf" data-q="lt07-1"></div><div data-viz="mtf" data-q="lt07-2"></div><div data-viz="mtf" data-q="lt07-3"></div></section>
<section class="wrap blk ders-sec" id="lt07-p2"><h2>Part II · SOE 3</h2><div class="card soe-soru"><h3>¿A qué hora puede retirarse el catéter?</h3><p>Paciente con catéter epidural y ClCr de 25 mL/min. Se le administró enoxaparina a dosis baja, sin reducir, hace 12 horas. Se le pide que retire el catéter. Explique su decisión y la vigilancia posterior.</p></div>
<ol class="iskelet"><li>Valore la retirada del catéter como si fuera un nuevo procedimiento neuroaxial. [[L05 s. 10]]</li>
<li>Confirme la dosis de HBPM, la hora de la última administración y el aclaramiento; si el ClCr es &lt;30 mL/min y la dosis no se ha reducido, tome como base el intervalo sin fármaco de 24 horas para la dosis baja. [[L05 s. 8]]</li>
<li>En este caso se han cumplido las 12 horas estándar, pero aún no las 24 horas que exige la función renal. [[L05 s. 8]] Puede considerarse una medición de anti-Xa para valorar el efecto residual. [[L05 s. 9]]</li>
<li>Programe la dosis baja siguiente según el plan de profilaxis o de anticoagulación terapéutica posoperatoria; si la punción es hemática, reevalúe con el equipo la hemostasia y el riesgo de trombosis. [[L05 s. 8]] [[L05 s. 10]]</li>
<li>Indique qué síntomas debe comunicar el paciente de inmediato. Asegure la vigilancia por personal formado al menos 24 horas, y durante más tiempo si el riesgo es alto. [[L05 s. 10]]</li>
<li>Si aparece debilidad nueva en las piernas, piense en un hematoma, solicite una RM urgente y, si es posible, una valoración neurológica especializada; si hay indicación, la descompresión debe hacerse en las primeras 6 horas. [[L05 s. 10]]</li></ol>
<div class="note"><b>Dibuje/Explique.</b> Marque tres puntos para la última dosis, la retirada del catéter y la dosis siguiente. ¿Qué intervalo puede cambiar según la función renal y cuál según una punción hemática? [[L05 s. 8]] [[L05 s. 10]]</div>
<h3>Posibles preguntas adicionales</h3><ul><li>Si la dosis fuera alta y no se hubiera reducido, ¿cuántas horas duraría el intervalo sin fármaco?</li><li>¿Cómo cambiaría el abordaje en un catéter nervioso superficial?</li><li>¿Qué diagnóstico puede retrasarse si se atribuye la debilidad progresiva al anestésico local?</li></ul></section>
<section class="wrap blk ders-sec" id="lt07-ozet"><h2>Recomendaciones para recordar</h2><ul class="ozet">
<li>En el bloqueo periférico profundo respete los intervalos de los procedimientos neuroaxiales; en un procedimiento superficial y comprimible, a menudo puede mantenerse el programa habitual del fármaco. [[L05 s. 7]]</li>
<li>Para los ACOD a dosis baja compruebe el nombre del fármaco; a dosis alta, además del intervalo de 72 horas, controle la función renal. [[L05 s. 7]]</li>
<li>Con HBPM, si el ClCr es &lt;30 mL/min, reduzca la dosis a la mitad o duplique el intervalo. [[L05 s. 8]]</li>
<li>En las combinaciones tome como base el intervalo más largo; si con el catéter colocado hace falta tratamiento urgente, planifique con el equipo cómo abordar el efecto del fármaco y realizar la vigilancia neurológica. [[L05 s. 9]]</li>
<li>La ecografía reduce el riesgo de punción vascular; al retirar el catéter use también los intervalos sin fármaco que se respetan en la colocación. [[L05 s. 10]]</li>
<li>Ante un déficit nuevo o progresivo, solicite una prueba de imagen urgente por si hay un hematoma; si hay indicación, consiga la descompresión en las primeras 6 horas. [[L05 s. 10]]</li></ul>
<div data-viz="tamam" data-modul="literatur" data-bolum="07"></div><nav class="ders-gec"><a href="#/dersler/literatur/06">← ESAIC 2023: manejo de la hemorragia perioperatoria grave</a><a href="#/dersler/literatur/08">Siguiente: ESAIC 2024: delirio postoperatorio →</a></nav></section>`
  };
})();
