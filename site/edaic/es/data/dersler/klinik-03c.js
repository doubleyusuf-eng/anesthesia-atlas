VERI.sorular = VERI.sorular || {};
VERI.sorular['kl03c-1'] = {
  no: 1, kagit: 'Paper B · Anestesia clínica', kok: 'Isquemia miocárdica y tipos de angina', kaynak: '[[K7 s. 724–726]]',
  onermeler: [
    {t:'En la angina inestable, «de reciente comienzo» describe la angina iniciada en los últimos 6 meses.', d:false, n:'El criterio es una angina iniciada en los últimos 2 meses, con crisis graves o frecuentes (más de tres al día). [[K7 s. 725]]'},
    {t:'Más del 80% de los pacientes con angina inestable tienen una estenosis crítica en al menos una arteria coronaria principal.', d:true, n:'En la angina inestable, una estenosis crítica en una o más arterias coronarias principales está presente en más del 80% de los pacientes. [[K7 s. 725]]'},
    {t:'Cuando la estenosis alcanza el 70%, el lecho distal suele estar en su máxima dilatación compensadora.', d:true, n:'Por eso el flujo puede bastar en reposo, pero resulta insuficiente cuando aumenta la demanda. [[K7 s. 726]]'},
    {t:'El espasmo coronario se observa sobre todo en la angina de esfuerzo clásica de umbral fijo.', d:false, n:'El espasmo es más frecuente en la angina de umbral variable y menos en la angina de esfuerzo clásica de umbral fijo. [[K7 s. 726]]'},
    {t:'La isquemia silente es más frecuente en pacientes diabéticos.', d:true, n:'La frecuencia de isquemia silente aumenta en los pacientes diabéticos. [[K7 s. 726]]'}
  ]
};
VERI.sorular['kl03c-2'] = {
  no: 2, kagit: 'Paper B · Anestesia clínica', kok: 'Fármacos antianginosos e interacciones anestésicas', kaynak: '[[K7 s. 727–731]]',
  onermeler: [
    {t:'Con un betabloqueo óptimo, la frecuencia cardiaca objetivo en reposo es de 60–70 lpm.', d:false, n:'La frecuencia cardiaca objetivo en reposo es de 50–60 lpm y el aumento con el esfuerzo es inferior a 20 lpm. [[K7 s. 727]]'},
    {t:'Todos los antagonistas del calcio potencian el efecto de los bloqueantes neuromusculares despolarizantes y no despolarizantes.', d:true, n:'También potencian los efectos circulatorios de los agentes volátiles. [[K7 s. 730]]'},
    {t:'Los nitratos aumentan el flujo con una pequeña dilatación de la estenosis porque el flujo es proporcional al cuadrado del radio.', d:false, n:'El flujo es proporcional a la cuarta potencia del radio. [[K7 s. 730]]'},
    {t:'En un paciente con buena función ventricular, tratar la ectopia ventricular distinta de la TV sostenida no mejora la supervivencia.', d:true, n:'Este tratamiento no mejora la supervivencia y puede aumentar la mortalidad. [[K7 s. 731]]'},
    {t:'La selectividad de los betabloqueantes cardioselectivos es independiente de la dosis.', d:false, n:'La selectividad tiende a depender de la dosis; estos agentes también se usan con cautela en pacientes con hiperreactividad bronquial. [[K7 s. 728]]'}
  ]
};
VERI.sorular['kl03c-3'] = {
  no: 3, kagit: 'Paper B · Anestesia clínica', kok: 'Evaluación preoperatoria en la cardiopatía isquémica', kaynak: '[[K7 s. 731–738]]',
  onermeler: [
    {t:'En un paciente de riesgo, iniciar un betabloqueante el día de la cirugía reduce el riesgo perioperatorio.', d:false, n:'No debe iniciarse un betabloqueante el día de la cirugía; la guía lo considera perjudicial. [[K7 s. 733]]'},
    {t:'Tras un stent liberador de fármacos, la cirugía electiva no cardiaca se aplaza idealmente 365 días.', d:true, n:'Pasados 180 días puede considerarse la cirugía, pero la espera ideal es de 365 días. [[K7 s. 733]]'},
    {t:'La sensibilidad global del ECG de esfuerzo es del 90% y la especificidad, del 65%.', d:false, n:'La sensibilidad global es del 65% y la especificidad, del 90%; en la enfermedad de tres vasos o del tronco coronario izquierdo, la sensibilidad aumenta al 85%. [[K7 s. 736]]'},
    {t:'El valor predictivo negativo de una gammagrafía de perfusión miocárdica normal es de aproximadamente 99%.', d:true, n:'Los estudios de perfusión tienen sensibilidad alta y especificidad moderada. [[K7 s. 737]]'},
    {t:'Las taquiarritmias polimorfas asociadas a QT largo responden mejor a la estimulación con marcapasos o al magnesio.', d:true, n:'Las arritmias ventriculares polimorfas con QT normal responden, en cambio, a los antiarrítmicos convencionales. [[K7 s. 735]]'}
  ]
};

const KL03C_NAV = [
  ['neden','Causas de la isquemia'], ['angina','Tipos de angina'], ['darlik','Estenosis y flujo'], ['tedavi','Principios del tratamiento'],
  ['bbloker','Betabloqueantes'], ['kkb','Antagonistas del calcio'], ['nitrat','Nitratos y otros'], ['risk','Riesgo y guías'],
  ['oyku','Anamnesis, exploración, ECG'], ['test','Pruebas especiales'], ['premed','Premedicación'], ['p1','Part I'], ['p2','Part II'], ['ozet','Resumen']
];
// Şekil öğelerinin metinleri: şekil kurulmadan da okunur, tasarımcı adım/nokta metni olarak kullanır.
const KL03C_OKUMA = {
  denge: [
    ['Disminuye el aporte','La aterosclerosis coronaria, la trombosis o el vasospasmo, así como la hipotensión grave, la hipoxemia o la anemia, limitan el aporte de oxígeno al miocardio. [[K7 s. 724]]'],
    ['Aumenta la demanda','La hipertensión grave o la taquicardia, sobre todo si hay hipertrofia ventricular, pueden desencadenar isquemia. [[K7 s. 724]]'],
    ['Valvulopatía','La estenosis aórtica grave o la insuficiencia aórtica también figuran entre las causas frecuentes. [[K7 s. 724]]']
  ],
  angina: [
    ['Inestable','Aumento brusco de la intensidad, la frecuencia (más de tres al día) o la duración de las crisis (angina en crescendo); angina de reposo; o angina iniciada en los últimos 2 meses, con crisis graves o frecuentes (más de tres al día). [[K7 s. 725]]'],
    ['Crónica estable','El dolor suele ser retroesternal, aparece con el esfuerzo, se irradia al cuello o al brazo y cede con el reposo o la nitroglicerina. [[K7 s. 725]] Puede haber dolor epigástrico, dorsal o cervical, o disnea transitoria por disfunción ventricular (equivalente anginoso). [[K7 s. 725–726]]'],
    ['Vasospástica','En la angina de Prinzmetal, la mayoría de los episodios ocurren sobre una estenosis preexistente de un vaso epicárdico; el estrés emocional y la hiperventilación los desencadenan. [[K7 s. 726]] El espasmo es frecuente en la angina de umbral variable y poco frecuente en la angina de esfuerzo de umbral fijo. [[K7 s. 726]]'],
    ['Silente','La isquemia sin relación con el esfuerzo y la silente son bastante frecuentes, sobre todo tras la cirugía, y más aún en el paciente diabético. [[K7 s. 726]]']
  ],
  darlik: [
    ['50–75%','Los síntomas no suelen aparecer hasta que las lesiones producen una obstrucción del 50–75% de la circulación coronaria. [[K7 s. 726]]'],
    ['70%','Cuando la estenosis alcanza el 70%, el lecho distal suele estar en su máxima dilatación compensadora: el flujo basta en reposo, pero es insuficiente cuando aumenta la demanda. [[K7 s. 726]]'],
    ['Colaterales','Una circulación colateral extensa mantiene a algunos pacientes relativamente asintomáticos pese a una enfermedad grave. [[K7 s. 726]]']
  ],
  ilac: [
    ['Betabloqueante','Reduce la demanda al disminuir la frecuencia cardiaca y la contractilidad y, a veces, la poscarga por su efecto antihipertensivo. [[K7 s. 727]]'],
    ['Verapamilo, diltiazem','Reducen la poscarga, aumentan el aporte por vasodilatación coronaria y reducen la frecuencia cardiaca. [[K7 s. 729]]'],
    ['Nifedipino','Su potente efecto sistémico puede provocar hipotensión, taquicardia refleja o ambas; la reducción de la poscarga suele compensar el efecto inotrópico negativo. [[K7 s. 729]]'],
    ['Nitrato','Reduce el tono venoso y arteriolar, aumenta la capacitancia vascular, disminuye la tensión de la pared ventricular y dilata las coronarias. [[K7 s. 730]]']
  ],
  bhedef: [
    ['Objetivo','Con un bloqueo óptimo, la frecuencia cardiaca en reposo es de 50–60 lpm y el aumento con el esfuerzo es inferior a 20 lpm. [[K7 s. 727]]']
  ],
  kkb: [
    ['Verapamilo, diltiazem','Pueden potenciar el efecto depresor de los anestésicos volátiles sobre la contractilidad y la conducción del nodo AV. [[K7 s. 730]]'],
    ['Nifedipino y similares','Pueden potenciar la vasodilatación sistémica inducida por los agentes volátiles e intravenosos. [[K7 s. 730]]'],
    ['Nicardipino, clevidipino','Ambos son similares al nifedipino, pero su acción es más breve; el clevidipino es especialmente útil como infusión vasodilatadora. [[K7 s. 729]]'],
    ['Nimodipino','Se usa sobre todo para prevenir el vasospasmo cerebral tras una hemorragia subaracnoidea. [[K7 s. 729]]']
  ],
  nitrat: [
    ['Cuarta potencia','Como el flujo es proporcional a la cuarta potencia del radio, incluso una pequeña dilatación de la estenosis puede aumentar el flujo. [[K7 s. 730]]'],
    ['Subendocardio','La dilatación coronaria con nitratos aumenta de preferencia el flujo subendocárdico en la zona isquémica; esta redistribución puede deberse a las colaterales. [[K7 s. 730]]']
  ],
  pci: [
    ['Angioplastia con balón','La cirugía electiva se aplaza 14 días; si se va a suspender la aspirina, la cirugía electiva en los primeros 14 días es perjudicial. [[K7 s. 733]]'],
    ['Stent metálico convencional','La cirugía electiva se aplaza 30 días; si se va a suspender la doble antiagregación plaquetaria (DAPT), no se hace en los primeros 30 días. [[K7 s. 733]]'],
    ['Stent liberador de fármacos','Lo ideal es esperar 365 días. Puede considerarse la cirugía una vez transcurridos 180 días, pero si se va a suspender la DAPT, no se realiza en los primeros 12 meses. [[K7 s. 733]]']
  ],
  ekg: [
    ['Normal','En el 25–50% de los pacientes con EAC sin IM previo, el ECG basal es normal; la isquemia suele aparecer solo durante la angina. [[K7 s. 735]]'],
    ['ST–T','La anomalía basal más frecuente son los cambios inespecíficos del segmento ST y de la onda T. [[K7 s. 735]]'],
    ['Onda Q','Un infarto antiguo puede manifestarse como onda Q o pérdida de onda R en las derivaciones más próximas al infarto. [[K7 s. 735]]'],
    ['Conducción','Puede haber bloqueo AV de primer grado, bloqueo de rama o hemibloqueo. [[K7 s. 735]]'],
    ['Elevación persistente del ST','Una elevación persistente del ST tras un IM puede sugerir un aneurisma del ventrículo izquierdo. [[K7 s. 735]]'],
    ['QTc largo','QTc >0,44 s: riesgo de TV polimorfa (torsades de pointes) y de fibrilación ventricular. [[K7 s. 735]]']
  ],
  test: [
    ['Holter','Evalúa las arritmias, el tratamiento antiarrítmico y la frecuencia y gravedad de los episodios de isquemia; la ausencia de isquemia tiene un excelente valor predictivo negativo. [[K7 s. 736]]'],
    ['ECG de esfuerzo','Sensibilidad 65%, especificidad 90%; en la enfermedad de tres vasos o del tronco coronario izquierdo, la sensibilidad es del 85%. [[K7 s. 736]]'],
    ['Gammagrafía de perfusión','En el paciente que no puede hacer ejercicio o cuyo ECG no es interpretable; el valor predictivo negativo de un resultado normal es de aproximadamente 99%. [[K7 s. 737]]'],
    ['Eco de estrés con dobutamina','En el paciente que no puede hacer ejercicio, es un predictor fiable de eventos cardiacos adversos; puede no ser fiable en el bloqueo de rama izquierda. [[K7 s. 737]]'],
    ['Coronariografía','Es el método definitivo para evaluar la EAC; tasa de complicaciones inferior al 1%. [[K7 s. 737]]']
  ],
  devam: [
    ['Betabloqueante','Se mantiene; la suspensión brusca puede provocar un aumento repentino de los episodios de isquemia por efecto rebote. [[K7 s. 738]]'],
    ['Estatina','Se mantiene; la retirada brusca en el perioperatorio se asocia a malos resultados. [[K7 s. 732]]'],
    ['Nitrato profiláctico','No aporta beneficio en el paciente que no usa nitratos a largo plazo ni tiene evidencia de isquemia persistente. [[K7 s. 738]]'],
    ['Midazolam','La mayoría de los clínicos limitan la premedicación a una dosis baja de midazolam intravenoso justo antes del procedimiento o del traslado al quirófano. [[K7 s. 738]]']
  ]
};
function kl03cSekil(id, baslik, cap, foot) {
  return `<div class="viz kl03c-sekil"><div class="viz-head"><h3>${baslik}</h3></div><div data-viz="kl03c_${id}"><dl>${KL03C_OKUMA[id].map(([ad, bilgi]) => `<dt>${ad}</dt><dd>${bilgi}</dd>`).join('')}</dl></div><p class="viz-cap" aria-live="polite">${cap}</p>${foot ? `<p class="viz-foot">${foot}</p>` : ''}</div>`;
}

SAYFALAR['dersler/klinik/03c'] = {
  grup: 'dersler', eyebrow: 'Anestesia clínica · Capítulo 3 · Lección 03c', baslik: 'Cardiopatía isquémica: tratamiento y preparación preoperatoria',
  lede: 'En un paciente con enfermedad coronaria, ¿qué fármaco debe mantenerse hasta la mañana de la cirugía, cuánto tiempo hay que esperar tras la implantación de cada tipo de stent y qué prueba conviene solicitar en cada caso?',
  html: `
<nav class="wrap ders-nav" aria-label="En esta lección">${KL03C_NAV.map(([id, ad]) => `<button type="button" data-scroll="kl03c-${id}">${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="kl03c-neden"><h2>Isquemia miocárdica: cuando la demanda supera el aporte</h2>
<p class="intro">La isquemia miocárdica aparece cuando la demanda metabólica de oxígeno supera el aporte de oxígeno; puede deberse a un aumento de la demanda, a una disminución del aporte o a ambos. [[K7 s. 724]]</p>
${kl03cSekil('denge','¿Disminuye el aporte o aumenta la demanda?','Elija una causa: cambian el flujo coronario, el oxígeno de la sangre o el trabajo del corazón; las barras muestran el equilibrio y la banda roja la isquemia subendocárdica. [[K7 s. 724]]','La longitud de las barras es esquemática; las causas proceden del libro.')}
<p>Con diferencia, la causa más frecuente es la aterosclerosis de las arterias coronarias. [[K7 s. 724]] La enfermedad arterial coronaria (EAC) causa aproximadamente el 25% de las muertes en las sociedades occidentales y es una de las principales causas de morbilidad y mortalidad perioperatorias. [[K7 s. 724]] Se estima que la frecuencia de EAC en los pacientes quirúrgicos es del 5–10%. [[K7 s. 724]]</p>
<ul><li><b>Principales factores de riesgo:</b> hiperlipidemia, hipertensión, diabetes, tabaquismo, edad avanzada, sexo masculino y antecedentes familiares. [[K7 s. 724]]</li>
<li><b>Otros:</b> obesidad, antecedentes de enfermedad cerebrovascular o vascular periférica, menopausia, anticonceptivos orales con alto contenido de estrógenos en la mujer fumadora y sedentarismo. [[K7 s. 724–725]]</li></ul>
<p>La EAC puede manifestarse de tres formas. [[K7 s. 725]] La primera consiste en síntomas, hallazgos electrocardiográficos o ecocardiográficos o datos bioquímicos indicativos de IM. [[K7 s. 725]] La segunda son los síntomas de isquemia (generalmente angina) o los hallazgos electrocardiográficos o ecocardiográficos. [[K7 s. 725]] La tercera consiste en arritmias (incluida la muerte súbita) o en síntomas (ortopnea, disnea de esfuerzo), signos (crepitantes, edema en zonas declives, shock) o cambios ecocardiográficos que sugieren disfunción ventricular. [[K7 s. 725]] En el paciente ambulatorio con factores de riesgo y síntomas nuevos, el diagnóstico suele confirmarse con una prueba de estrés. [[K7 s. 725]]</p></section>

<section class="wrap blk ders-sec" id="kl03c-angina"><h2>Tipos de angina: inestable, estable, vasospástica, silente</h2>
<p class="intro">La angina inestable se define por angina de reposo o por crisis de agravamiento rápido y de reciente comienzo, y a menudo refleja una enfermedad coronaria grave. [[K7 s. 725]]</p>
${kl03cSekil('angina','Toque un tipo de angina','Arriba la lesión del vaso; abajo la curva de demanda y el umbral de aporte; cada punto donde se supera el umbral es una crisis. Se abre la definición del tipo. [[K7 s. 725–726]]','Las curvas son esquemáticas; los criterios de definición proceden del libro.')}
<p>La angina inestable puede aparecer tras un IM o ser desencadenada por una cirugía mayor o por una enfermedad no cardiaca. [[K7 s. 725]] En el paciente previamente estable, entre los desencadenantes están la anemia grave, la fiebre, la infección, la tirotoxicosis, la hipoxemia y el estrés emocional. [[K7 s. 725]] Si hay cambios marcados del ST en reposo, puede seguir un IM. [[K7 s. 725]] En la anatomía patológica son frecuentes la rotura de placa con agregados plaquetarios o trombo y el vasospasmo. [[K7 s. 725]] Hay una estenosis crítica en más del 80% de los pacientes, por lo que se requieren evaluación y tratamiento, que pueden incluir una intervención coronaria. [[K7 s. 725]]</p><div class="viz"><div class="viz-head"><h3>Dolor anginoso e irradiación</h3></div><div data-viz="kl03c_angina_atlas22"></div><p class="viz-cap"></p></div>
</section>

<section class="wrap blk ders-sec" id="kl03c-darlik"><h2>Grado de estenosis, colaterales y pronóstico</h2>
<p class="intro">Una estenosis coronaria no altera durante mucho tiempo el flujo en reposo; el déficit lo revela el aumento de la demanda. [[K7 s. 726]]</p>
${kl03cSekil('darlik','Ajuste el porcentaje de estenosis con el control deslizante','Las curvas de reposo y de esfuerzo se separan hacia el 70%; al abrirse la colateral, la curva de esfuerzo se eleva. [[K7 s. 726]]','La forma de las curvas es esquemática; solo los umbrales del 50%, 70% y 75% proceden del libro.')}
<p>El vasospasmo también provoca en algunos pacientes una isquemia transmural transitoria. [[K7 s. 726]] El pronóstico global de la EAC depende del número y la gravedad de las obstrucciones y del grado de disfunción ventricular. [[K7 s. 726]] Para la fisiología del flujo coronario, véase <a href="#/dersler/fizik/08a">Flujo: flujo laminar y turbulento →</a></p></section>

<section class="wrap blk ders-sec" id="kl03c-tedavi"><h2>Componentes del tratamiento y clases de fármacos</h2>
<p class="intro">El tratamiento actúa en varios niveles, desde los factores de riesgo hasta la lesión coronaria; los fármacos corrigen el equilibrio entre aporte y demanda de oxígeno. [[K7 s. 726–727]]</p>
<ol><li>Corregir los factores de riesgo para enlentecer la progresión de la enfermedad. [[K7 s. 726]]</li>
<li>Modificar el estilo de vida para reducir el estrés y mejorar la tolerancia al ejercicio. [[K7 s. 726]]</li>
<li>Corregir las situaciones que agravan la isquemia: hipertensión, anemia, hipoxemia, hipertiroidismo, fiebre, infección, efectos adversos de fármacos. [[K7 s. 726]]</li>
<li>Regular farmacológicamente la relación entre aporte y demanda de oxígeno. [[K7 s. 726]]</li>
<li>Anticoagulación. [[K7 s. 726]]</li>
<li>Corregir la lesión coronaria mediante intervención coronaria percutánea (angioplastia con o sin stent, aterectomía) o cirugía de derivación arterial coronaria. [[K7 s. 727]]</li></ol>
${kl03cSekil('ilac','Elija una clase de fármaco','En el modelo cambian la frecuencia cardiaca, la contracción, la precarga (vena), la poscarga (arteriola) y el calibre coronario; las barras indican el sentido del aporte y la demanda respecto a la situación sin fármaco. [[K7 s. 727–730]]','Los números de flechas proceden de la tabla comparativa del libro (Tabla 21–6); la longitud de las barras es esquemática; no se muestra la fila de conducción AV.')}
<p>En la cardiopatía isquémica estable, los fármacos más usados son los nitratos, los betabloqueantes, los antagonistas del calcio y los inhibidores plaquetarios. [[K7 s. 727]] El libro compara los fármacos con efecto circulatorio según la precarga, la poscarga, la contractilidad, el automatismo del nodo SA, la conducción AV y la vasodilatación coronaria y sistémica. [[K7 s. 727]]</p></section>

<section class="wrap blk ders-sec" id="kl03c-bbloker"><h2>Betabloqueantes: primera elección</h2>
<p class="intro">Los betabloqueantes son los fármacos de primera elección en la cardiopatía isquémica estable y, a diferencia de las demás clases, prolongan la supervivencia. [[K7 s. 727]]</p>
${kl03cSekil('bhedef','Ajuste la frecuencia cardiaca','El bloqueo es óptimo si la frecuencia en reposo permanece en la banda verde (50–60 lpm) y el pico de esfuerzo queda por debajo de la línea discontinua de +20 lpm. [[K7 s. 727]]','La forma temporal de la curva es esquemática; los objetivos proceden del libro.')}
<ul><li><b>Beneficio demostrado:</b> aumentan la supervivencia en el paciente con función ventricular izquierda alterada y tras un IM, y reducen la probabilidad de un nuevo infarto. [[K7 s. 727]] El bisoprolol, el carvedilol y el metoprolol de acción prolongada mejoran la supervivencia en la insuficiencia cardiaca crónica. [[K7 s. 727–728]]</li>
<li><b>Diferencias entre agentes:</b> selectividad por el receptor, actividad simpaticomimética intrínseca (agonista parcial) y estabilización de membrana. [[K7 s. 727]] La estabilización de membrana aporta un efecto antiarrítmico. [[K7 s. 727]] Los agentes con actividad simpaticomimética intrínseca son mejor tolerados por el paciente con disfunción ventricular leve–moderada. [[K7 s. 727]]</li>
<li><b>Precio del bloqueo β2:</b> enmascara los síntomas de hipoglucemia en el diabético, retrasa la recuperación metabólica tras la hipoglucemia y dificulta el manejo de una gran carga de potasio. [[K7 s. 728]]</li>
<li><b>Vía aérea reactiva:</b> aunque los agentes cardioselectivos (β1) se toleran mejor que los no selectivos, se usan con cautela porque la selectividad depende de la dosis. [[K7 s. 728]]</li>
<li><b>Regla perioperatoria:</b> el betabloqueante usado desde hace tiempo se mantiene; la suspensión aguda aumenta de forma marcada el riesgo de morbilidad y mortalidad cardiacas. [[K7 s. 728]]</li></ul>
<p>El libro compara 17 agentes (acebutolol, atenolol, betaxolol, esmolol, metoprolol, bisoprolol, oxprenolol, alprenolol, pindolol, penbutolol, carteolol, labetalol, propranolol, timolol, sotalol, nadolol, carvedilol) según la selectividad β1, la semivida, la acción simpaticomimética, el bloqueo α y la estabilización de membrana; la semivida del esmolol se mide en minutos y la de los demás en horas, y el sotalol tiene además propiedades antiarrítmicas propias. [[K7 s. 728]] Para su farmacología, véase <a href="#/dersler/farmakoloji/14b">Antagonistas de los adrenoceptores β →</a></p></section>

<section class="wrap blk ders-sec" id="kl03c-kkb"><h2>Antagonistas del calcio e interacción anestésica</h2>
<p class="intro">Los antagonistas del calcio se eligen cuando no se puede usar un betabloqueante o este no basta. [[K7 s. 729]]</p>
${kl03cSekil('kkb','Elija un agente','A la izquierda el sistema de conducción (retraso en el nodo AV), en el centro la luz de la arteriola, a la derecha los efectos que se potencian en anestesia. [[K7 s. 729–730]]','Los calibres de la luz y los tiempos de conducción son esquemáticos.')}
<p>Reducen la demanda al disminuir la poscarga y aumentan el aporte mediante vasodilatación coronaria. [[K7 s. 729]] Dado el potente efecto del nifedipino sobre la presión sistémica, se prefieren verapamilo, diltiazem, amlodipino o felodipino de acción prolongada. [[K7 s. 729]] La tabla comparativa del libro ordena verapamilo, nifedipino, diltiazem, nicardipino, nimodipino, bepridilo, isradipino, felodipino y amlodipino según la vía, la dosis, la semivida y el uso en angina, hipertensión, vasospasmo cerebral o taquicardia supraventricular (p. ej., verapamilo IV 5–15 mg, diltiazem IV 0,25–0,35 mg/kg, nicardipino IV 5 mg/h, nimodipino oral 240 mg); las dosis de la tabla son la dosis oral diaria total dividida en tres, salvo que se indique otra cosa, y el bepridilo tiene además propiedades antiarrítmicas. [[K7 s. 729]]</p>
<div class="note"><b>Atención en anestesia.</b> Todos los antagonistas del calcio potencian los bloqueantes neuromusculares despolarizantes y no despolarizantes y los efectos circulatorios de los agentes volátiles. [[K7 s. 730]] <a href="#/dersler/farmakoloji/16b">Antagonistas del calcio →</a></div></section>

<section class="wrap blk ders-sec" id="kl03c-nitrat"><h2>Nitratos, antiagregantes, otros tratamientos y combinación</h2>
<p class="intro">Los nitratos reducen la demanda al disminuir la tensión de la pared y aumentan el flujo con una pequeña dilatación de la estenosis. [[K7 s. 730]]</p>
${kl03cSekil('nitrat','Aumente el radio en la estenosis','El flujo aumenta en proporción a la cuarta potencia del radio; arriba a la izquierda se abre el cuello de la estenosis y, al lado, la sangre se dirige al subendocardio isquémico. [[K7 s. 730]]','El eje de flujo es relativo; solo la relación de cuarta potencia procede del libro.')}
<p>La venodilatación marcada convierte a los nitratos en una opción excelente cuando coexiste insuficiencia cardiaca congestiva. [[K7 s. 730]] Los nitratos se usan tanto en el tratamiento de la isquemia aguda como en la profilaxis de las crisis frecuentes de angina. [[K7 s. 730]]</p>
<ul><li><b>Aspirina:</b> reduce los eventos coronarios en la EAC y previene los eventos coronarios e isquémicos cerebrales en el paciente de riesgo. [[K7 s. 730]] Tras un stent coronario percutáneo se suelen añadir además otros antagonistas plaquetarios. [[K7 s. 730]] Es imprescindible revisar los fármacos anticoagulantes y antiagregantes, sobre todo si se plantea una anestesia neuroaxial. [[K7 s. 730]] <a href="#/dersler/klinik/22b">Bloqueo neuroaxial y guías de anticoagulación →</a></li>
<li><b>Inhibidores de la ECA:</b> prolongan la supervivencia en la insuficiencia cardiaca congestiva o en la disfunción del ventrículo izquierdo. [[K7 s. 730]]</li>
<li><b>Ectopia ventricular:</b> en el paciente con EAC significativa y disfunción del ventrículo izquierdo, un estudio electrofisiológico guía el tratamiento de la ectopia compleja. [[K7 s. 730]] Si se puede inducir una TV sostenida o una FV, es candidato a un desfibrilador automático implantable (DAI). [[K7 s. 730–731]] Si la función ventricular es buena, tratar la ectopia distinta de la TV sostenida no mejora la supervivencia y puede aumentar la mortalidad. [[K7 s. 731]]</li>
<li><b>DAI:</b> en la miocardiopatía avanzada con fracción de eyección <30%, mejora la supervivencia aunque no se haya demostrado arritmia. [[K7 s. 731]]</li>
<li><b>Combinación:</b> la angina moderada–grave suele requerir dos o más clases. [[K7 s. 731]] En la disfunción ventricular puede no tolerarse la inotropía negativa combinada de un betabloqueante y un antagonista del calcio; un IECA o un ARA-II se toleran mejor y parecen mejorar la supervivencia. [[K7 s. 731]] El efecto conjunto del betabloqueante y el antagonista del calcio sobre el nodo AV puede desencadenar un bloqueo cardiaco en el paciente predispuesto. [[K7 s. 731]]</li></ul></section>

<section class="wrap blk ders-sec" id="kl03c-risk"><h2>Riesgo preoperatorio y recomendaciones de las guías</h2>
<p class="intro">El resultado perioperatorio depende de la gravedad de la enfermedad, de la función ventricular y del tipo de cirugía. [[K7 s. 731]] La revascularización solo se recomienda cuando está indicada con independencia de la necesidad de cirugía. [[K7 s. 731]]</p>
${kl03cSekil('pci','Elija el procedimiento y los días transcurridos','Arriba, el aspecto del procedimiento dentro del vaso; abajo, el color indica si en este día se aplaza o se puede considerar la cirugía electiva no cardiaca. [[K7 s. 733]]')}
<p>El riesgo más alto lo tiene el paciente con EAC extensa (tres vasos o tronco coronario izquierdo), IM reciente y disfunción ventricular. [[K7 s. 731]] La importancia de los antecedentes de IM como factor de riesgo se trata al comienzo del capítulo. [[K7 s. 731]] <a href="#/dersler/klinik/03a">Evaluación del riesgo cardiaco →</a> La angina crónica estable (leve–moderada) y los antecedentes de derivación o angioplastia antiguas no aumentan por sí solos el riesgo de forma marcada. [[K7 s. 731]]</p>
<p>En algunos estudios, mantener el betabloqueante redujo la mortalidad perioperatoria y las complicaciones cardiovasculares, pero iniciarlo antes de la cirugía en el paciente de riesgo aumentó el riesgo de ictus y de muerte. [[K7 s. 731]] Por ello ya no se recomienda iniciar de forma aguda un betabloqueante en el paciente de riesgo. [[K7 s. 731–732]] La estatina también se mantiene en el paciente que la usa. [[K7 s. 732]]</p>
<table class="tablo"><caption>Recomendaciones perioperatorias ACC/AHA 2014 [[K7 s. 732–733]]</caption>
<thead><tr><th>Tema</th><th>Recomendación</th></tr></thead><tbody>
<tr><td>Revascularización</td><td>Se recomienda si está indicada según las guías actuales; no se recomienda solo para reducir los eventos perioperatorios (sin beneficio). [[K7 s. 733]]</td></tr>
<tr><td>Momento tras la ICP</td><td>Se aplaza la cirugía no cardiaca; el equipo puede decidir por consenso si suspende o mantiene el tratamiento antiagregante plaquetario. [[K7 s. 733]]</td></tr>
<tr><td>Betabloqueante</td><td>Se mantiene si es de uso crónico; el manejo posoperatorio se ajusta a la situación clínica. [[K7 s. 733]] Puede iniciarse si la prueba preoperatoria indica riesgo moderado–alto o si hay ≥3 factores del RCRI; su beneficio es incierto si solo hay una indicación a largo plazo y ningún otro factor del RCRI. [[K7 s. 733]] Si se va a iniciar, se hace con antelación suficiente para evaluar la seguridad y la tolerancia, preferiblemente >1 día antes; no se inicia el día de la cirugía (perjudicial). [[K7 s. 733]]</td></tr>
<tr><td>Estatina</td><td>Se mantiene en quien la usa; es adecuado iniciarla en la cirugía vascular y puede considerarse en quien tiene factores de riesgo clínicos y se somete a un procedimiento de alto riesgo. [[K7 s. 733]]</td></tr>
<tr><td>Agonista α2</td><td>No se recomienda para prevenir eventos cardiacos (sin beneficio). [[K7 s. 733]]</td></tr></tbody></table>
<div class="note"><b>Nota del Atlas.</b> El libro recoge las recomendaciones ACC/AHA 2014. La guía ESC 2022 vigente recomienda aplazar la cirugía electiva al menos 6 meses tras una ICP electiva y, idealmente, 12 meses tras un síndrome coronario agudo.</div><div class="viz"><div class="viz-head"><h3>Balón y stents coronarios</h3></div><div data-viz="kl03c_pci_atlas22"></div><p class="viz-cap"></p></div>
</section>

<section class="wrap blk ders-sec" id="kl03c-oyku"><h2>Anamnesis, exploración, laboratorio y ECG</h2>
<p class="intro">En la anamnesis, los síntomas más importantes son el dolor torácico, la disnea, la mala tolerancia al ejercicio, el síncope o el presíncope; los síntomas se relacionan con el nivel de actividad medido por las tareas cotidianas. [[K7 s. 734]]</p>
${kl03cSekil('ekg','Elija un hallazgo del ECG','Se abre el trazado del hallazgo elegido en papel a 25 mm/s, su medición y lo que sugiere. [[K7 s. 735]]','Los trazados son esquemáticos; el umbral del QTc procede del libro. Con una frecuencia cardiaca de 60 lpm (RR 1 s), el QTc es igual al QT.')}
<ul><li><b>Actividad:</b> se define por tareas cotidianas como caminar o subir escaleras; el paciente sedentario puede estar relativamente asintomático pese a una EAC grave, y el diabético es especialmente propenso a la isquemia silente. [[K7 s. 734]] La fatiga fácil o la disnea sugieren que la función ventricular está alterada. [[K7 s. 734]]</li>
<li><b>IM antiguo o angina inestable:</b> se pregunta cuándo ocurrió y si cursó con arritmia, trastorno de la conducción o insuficiencia cardiaca. [[K7 s. 734–735]] Las arritmias y los trastornos de la conducción son más frecuentes en pacientes con infarto previo y en aquellos con mala función ventricular. Estos últimos suelen llevar un DAI. [[K7 s. 735]]</li>
<li><b>Exploración y laboratorio:</b> la evaluación es similar a la del paciente hipertenso. [[K7 s. 735]] En el paciente llevado a una intervención urgente con antecedente reciente de angina inestable se miden las enzimas cardiacas; la troponina, la CK-MB y la LDH-1 normales ayudan a descartar un IM. [[K7 s. 735]] El BNP o su prohormona sirven para determinar la disfunción ventricular y para el cribado del riesgo perioperatorio. [[K7 s. 735]]</li>
<li><b>QT largo:</b> puede deberse a isquemia, toxicidad por fármacos (generalmente antiarrítmicos de clase Ia, antidepresivos, fenotiazinas), hipopotasemia o hipomagnesemia, disfunción autonómica, prolapso de la válvula mitral o, más raramente, una anomalía congénita. [[K7 s. 735]] La prolongación desigual de la repolarización predispone a la reentrada; la taquiarritmia polimorfa con QT largo responde mejor a la estimulación con marcapasos o al magnesio, y la de QT normal, a los antiarrítmicos convencionales. [[K7 s. 735]]</li>
<li><b>Radiografía de tórax:</b> descarta cardiomegalia o congestión vascular pulmonar por disfunción ventricular. [[K7 s. 735]]</li></ul>
<div class="note"><b>Nota del Atlas.</b> El libro también cita la CK-MB y la isoenzima de la LDH para descartar un IM. Hoy el marcador estándar de lesión miocárdica es la troponina de alta sensibilidad.</div>
<p>Para los fundamentos del ECG, véase <a href="#/dersler/fizyoloji/58">Electrocardiograma →</a></p></section>

<section class="wrap blk ders-sec" id="kl03c-test"><h2>Pruebas especiales: ¿cuál para quién?</h2>
<p class="intro">La elección de la prueba depende de si el paciente puede hacer ejercicio y de si el ECG basal es interpretable. [[K7 s. 736–737]]</p>
${kl03cSekil('test','¿Qué prueba se elige en cada caso y qué muestra?','Elija una vía: a la izquierda se ilumina la rama del árbol de decisión y a la derecha se muestran el hallazgo de la prueba y sus valores. [[K7 s. 736–738]]','Las imágenes son esquemáticas; los números proceden del libro.')}
<ul><li><b>Holter:</b> la isquemia silente es frecuente en la EAC; en el Holter preoperatorio, la isquemia frecuente se correlaciona bien con la isquemia intraoperatoria y posoperatoria. [[K7 s. 736]]</li>
<li><b>ECG de esfuerzo:</b> su valor sin imagen es limitado si hay una anomalía basal del ST o si la frecuencia cardiaca no supera el 85% del máximo previsto por fatiga, disnea o fármacos. [[K7 s. 736]] La enfermedad de la circunfleja puede pasar inadvertida en el ECG estándar; una prueba normal no descarta la EAC, pero hace improbable una enfermedad grave. [[K7 s. 736]] Importan el grado y la forma del descenso del ST y el momento de su aparición y de su recuperación; la isquemia con poco esfuerzo aumenta de forma marcada el riesgo de eventos perioperatorios y a largo plazo. [[K7 s. 736]] También son significativos el cambio de la presión arterial y la arritmia; la ectopia ventricular con el esfuerzo indica con frecuencia una EAC grave con disfunción ventricular. [[K7 s. 736]] Como el riesgo parece relacionarse con la extensión del miocardio en riesgo de isquemia, la prueba se combina a menudo con perfusión o eco, pero en el paciente ambulatorio el ECG de esfuerzo por sí solo es útil porque muestra la capacidad funcional y la isquemia. [[K7 s. 736]]</li>
<li><b>Gammagrafía de perfusión:</b> se realiza con talio-201 o tecnecio-99m; son ejemplos la enfermedad vascular periférica y el bloqueo de rama izquierda. [[K7 s. 737]] Al paciente que no puede hacer ejercicio se le administra dipiridamol o adenosina para producir una hiperemia similar a la del ejercicio. [[K7 s. 737]] Es la que mejor muestra la enfermedad de dos o tres vasos; localiza, mide y distingue la isquemia de la cicatriz: un defecto que se rellena en la fase de redistribución es isquemia, no un infarto antiguo. [[K7 s. 737]] La RM, la PET y la TC se usan cada vez más para determinar la anatomía coronaria y la viabilidad miocárdica. [[K7 s. 737]]</li>
<li><b>Ecocardiografía:</b> muestra la función regional y global en reposo, tras el ejercicio o con dobutamina; las alteraciones de la motilidad parietal y la fracción de eyección concuerdan bien con la angiografía. [[K7 s. 737]] Tras la dobutamina, una alteración de la motilidad parietal nueva o que empeora indica isquemia significativa; en el paciente con FE <50% la enfermedad es más grave y la morbilidad perioperatoria mayor. [[K7 s. 737]] En el bloqueo de rama izquierda puede no ser fiable, porque el movimiento del tabique puede estar alterado incluso sin enfermedad de la descendente anterior izquierda. [[K7 s. 737]]</li>
<li><b>Angiografía:</b> muestra la localización y la gravedad de la estenosis y el vasospasmo; una estenosis fija suele ser significativa si supera el 50–75% y la gravedad se expresa por el número de vasos afectados (uno, dos, tres). [[K7 s. 737–738]] La estenosis del tronco izquierdo es motivo de gran preocupación porque amenaza a casi todo el ventrículo izquierdo. [[K7 s. 738]] La ventriculografía, la FE y las presiones intracardiacas también aportan información importante. [[K7 s. 738]]</li></ul>
<div class="card"><h3>Indicadores de disfunción ventricular significativa</h3><ul><li>Fracción de eyección <50% [[K7 s. 738]]</li><li>Presión telediastólica del ventrículo izquierdo >18 mm Hg [[K7 s. 738]]</li><li>Índice cardiaco <2,2 L/min/m² [[K7 s. 738]]</li><li>Alteraciones de la motilidad parietal marcadas o múltiples [[K7 s. 738]]</li></ul></div><div class="viz"><div class="viz-head"><h3>Monitorización durante la prueba de esfuerzo</h3></div><div data-viz="kl03c_test_atlas22"></div><p class="viz-cap"></p></div>
</section>

<section class="wrap blk ders-sec" id="kl03c-premed"><h2>Premedicación y mantenimiento de los fármacos</h2>
<p class="intro">La premedicación debe eliminar el miedo, la ansiedad y el dolor y reducir la activación simpática, pero sin deprimir la respiración ni la presión arterial. [[K7 s. 738]]</p>
${kl03cSekil('devam','Elija un fármaco o una situación','Se sigue el efecto del fármaco y la carga isquémica/simpática desde el día previo hasta después de la cirugía. [[K7 s. 738]]','Las curvas son esquemáticas.')}
<p>La activación simpática altera el equilibrio entre aporte y demanda de oxígeno del miocardio. [[K7 s. 738]] La premedicación excesiva es igual de perjudicial, porque puede causar hipoxemia, acidosis respiratoria o hipotensión. [[K7 s. 738]] Los fármacos preoperatorios se mantienen en general hasta la hora de la cirugía; la suspensión brusca de los fármacos antianginosos, sobre todo de los betabloqueantes, puede desencadenar un aumento repentino de los episodios de isquemia por efecto rebote. [[K7 s. 738]] En el perioperatorio, la absorción transdérmica de nitroglicerina puede ser irregular. [[K7 s. 738]]</p></section>

<section class="wrap blk ders-sec" id="kl03c-p1"><h2>Part I · Verdadero o falso múltiple</h2>
<p>Valore cada afirmación por separado.</p>
<div class="viz"><div data-viz="mtf" data-q="kl03c-1"></div></div>
<div class="viz"><div data-viz="mtf" data-q="kl03c-2"></div></div>
<div class="viz"><div data-viz="mtf" data-q="kl03c-3"></div></div></section>

<section class="wrap blk ders-sec" id="kl03c-p2"><h2>Part II · SOE 3 · Anestesia clínica</h2>
<div class="card soe-soru"><h3>Pregunta inicial</h3><p>A un paciente con angina crónica estable, que toma un betabloqueante y una estatina, se le colocó hace 4 meses un stent liberador de fármacos y recibe doble antiagregación plaquetaria. [[K7 s. 731–733]] Se planea una cirugía electiva no cardiaca. ¿Qué recomienda sobre el momento de la cirugía, los fármacos y las pruebas adicionales?</p></div>
<h3>Esquema de respuesta</h3><ol class="iskelet">
<li>Diría que la angina crónica estable y la revascularización previa no aumentan por sí solas el riesgo de forma marcada, y que este lo determinan la gravedad de la enfermedad, la función ventricular y el tipo de cirugía. [[K7 s. 731]]</li>
<li>Aplazaría la cirugía porque no han transcurrido 180 días desde el stent liberador de fármacos y, si hubiera que suspender la DAPT, la cirugía electiva no debe hacerse antes de 12 meses; la espera ideal es de 365 días. [[K7 s. 733]] Sopesaría con el equipo, por consenso, el riesgo de suspender o mantener el tratamiento antiagregante. [[K7 s. 733]]</li>
<li>Mantendría el betabloqueante y la estatina hasta la mañana de la cirugía; la suspensión brusca se asocia a isquemia de rebote y a malos resultados. [[K7 s. 728]][[K7 s. 732]][[K7 s. 738]] Si no usa nitratos y no hay isquemia persistente, no iniciaría nitrato profiláctico. [[K7 s. 738]]</li>
<li>En la anamnesis preguntaría por la relación de los síntomas con la actividad, los antecedentes de IM y los síntomas de disfunción ventricular, y revisaría el ECG y, si fuera necesario, el BNP. [[K7 s. 734–735]] Si puede hacer ejercicio, consideraría un ECG de esfuerzo; si no puede, una gammagrafía de perfusión con estrés farmacológico o una ecocardiografía de estrés con dobutamina. [[K7 s. 736–737]]</li>
<li>Limitaría la premedicación a una dosis baja de midazolam intravenoso justo antes del procedimiento. [[K7 s. 738]]</li></ol>
<div class="note"><b>Dibuje / Explique.</b> Dibuje la balanza entre aporte y demanda de oxígeno del miocardio y en qué platillo actúa cada clase de fármaco; muestre en una línea de tiempo los plazos de espera para la angioplastia con balón, el stent metálico convencional y el stent liberador de fármacos. [[K7 s. 724–733]]</div>
<h3>Preguntas adicionales</h3><ul><li>Enumere los criterios que definen la angina inestable; ¿qué desencadenantes pueden desestabilizar a un paciente estable?</li><li>¿Cómo cambia la respuesta al agente volátil y al relajante muscular en un paciente que usa un antagonista del calcio?</li><li>¿Qué haría si un paciente con QTc largo desarrolla una TV polimorfa?</li><li>¿Qué prueba de estrés elegiría en un paciente con bloqueo de rama izquierda y por qué?</li></ul></section>

<section class="wrap blk ders-sec" id="kl03c-ozet"><h2>Resumen</h2><ul class="ozet">
<li>La isquemia aparece cuando la demanda supera el aporte; la causa más frecuente es la aterosclerosis coronaria. [[K7 s. 724]]</li>
<li>La angina inestable refleja a menudo una estenosis crítica y una rotura de placa, y requiere evaluación y tratamiento. [[K7 s. 725]]</li>
<li>Los betabloqueantes son la primera elección: la frecuencia cardiaca objetivo en reposo es de 50–60 lpm. Se mantiene el tratamiento crónico y no se inicia el día de la cirugía. [[K7 s. 727–728]][[K7 s. 733]]</li>
<li>Los antagonistas del calcio potencian los relajantes musculares y los efectos circulatorios de los agentes volátiles. [[K7 s. 730]]</li>
<li>La cirugía electiva se aplaza 14 días tras el balón, 30 días tras un stent metálico convencional e idealmente 365 días tras un stent liberador de fármacos. [[K7 s. 733]]</li>
<li>FE <50%, PTDVI >18 mm Hg e índice cardiaco <2,2 L/min/m² indican una disfunción ventricular significativa. [[K7 s. 738]]</li></ul>
<div data-viz="tamam" data-modul="klinik" data-bolum="03c"></div>
<nav class="ders-gec" aria-label="Entre lecciones"><a href="#/dersler/klinik/03b">← Hipertensión: fisiopatología y manejo perioperatorio</a><a href="#/dersler/klinik/03d">Siguiente: Cardiopatía isquémica: manejo intraoperatorio, arritmias, marcapasos e insuficiencia cardiaca →</a></nav></section>`
};
