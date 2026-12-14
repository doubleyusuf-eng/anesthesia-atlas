VERI.sorular = VERI.sorular || {};
VERI.sorular['kl11c-1'] = {
  no: 1, kok: 'Evalúe las afirmaciones sobre la anestesia general en la insuficiencia renal.', kagit: 'Paper B · Anestesia clínica', kaynak: '[[K7 s. 1284–1286]]',
  onermeler: [
    { t: 'La presión arterial puede medirse con manguito en el brazo con fístula.', d: false, n: 'La compresión del manguito conlleva riesgo de trombosis en la fístula. [[K7 s. 1284]]' },
    { t: 'Si no hay hiperpotasemia, puede considerarse la succinilcolina para la intubación.', d: true, n: 'En esta situación el libro indica una dosis de succinilcolina de 1,5 mg/kg. [[K7 s. 1285]]' },
    { t: 'En la anemia, el aumento del gasto cardiaco favorece el aporte de oxígeno a los tejidos.', d: true, n: 'El aumento del gasto es el principal mecanismo compensador que mantiene el aporte de oxígeno en la anemia. [[K7 s. 1285]]' },
    { t: 'El efecto de la morfina se acorta en la insuficiencia renal.', d: false, n: 'La morfina puede usarse, pero su efecto puede prolongarse. [[K7 s. 1285]]' },
    { t: 'La solución de lactato de Ringer contiene 4 mEq/L de potasio.', d: true, n: 'Esta carga de potasio es importante, sobre todo cuando se necesita reponer un volumen elevado en la hiperpotasemia. [[K7 s. 1286]]' }
  ]
};
VERI.sorular['kl11c-2'] = {
  no: 2, kok: 'Evalúe las afirmaciones sobre el riesgo y la monitorización en pacientes con reserva renal disminuida.', kagit: 'Paper B · Anestesia clínica', kaynak: '[[K7 s. 1286–1288]]',
  onermeler: [
    { t: 'Los pacientes con aclaramiento de creatinina de 40–60 mL/min suelen estar asintomáticos.', d: true, n: 'En la alteración leve la reserva renal está disminuida aunque no haya síntomas clínicos. [[K7 s. 1286]]' },
    { t: 'La persistencia de la diuresis demuestra que se conserva la función renal.', d: false, n: 'Debe vigilarse la diuresis, pero por sí sola no indica que la función se conserve. [[K7 s. 1287]]' },
    { t: 'Se ha demostrado el efecto nefroprotector perioperatorio de la dopamina en dosis bajas.', d: false, n: 'Se indica que no hay evidencia que respalde la eficacia de la infusión de dopamina con esta finalidad. [[K7 s. 1287]]' },
    { t: 'En el paciente hipovolémico, la inducción anestésica puede causar hipotensión.', d: true, n: 'Si el volumen circulante es insuficiente, la presión suele descender con la inducción y la perfusión renal puede empeorar aún más. [[K7 s. 1288]]' },
    { t: 'La monitorización de la diuresis es innecesaria en una pérdida hemática importante.', d: false, n: 'Si la pérdida de sangre o de líquido es considerable, se vigilan de cerca la hemodinámica y la diuresis. [[K7 s. 1287]]' }
  ]
};
VERI.sorular['kl11c-3'] = {
  no: 3, kok: 'Evalúe las afirmaciones en un paciente con hipertensión renovascular.', kagit: 'Paper B · Anestesia clínica', kaynak: '[[K7 s. 1289–1292]]',
  onermeler: [
    { t: 'La causa típica de la estenosis proximal de la arteria renal es la placa de ateroma.', d: true, n: 'En aproximadamente dos tercios de los casos, la estenosis proximal es ateromatosa. [[K7 s. 1290]]' },
    { t: 'Para investigar el efecto funcional de la estenosis pueden obtenerse muestras de sangre de ambas venas renales para determinar la renina.', d: true, n: 'El muestreo venoso selectivo permite evaluar la actividad de renina plasmática en la sangre de cada riñón. [[K7 s. 1290]]' },
    { t: 'En la estenosis bilateral de la arteria renal, un IECA puede desencadenar insuficiencia renal.', d: true, n: 'Por este riesgo, el libro considera contraindicados los IECA en la estenosis bilateral. [[K7 s. 1291]]' },
    { t: 'Inmediatamente después de la revascularización, la presión arterial suele ser estable.', d: false, n: 'Aunque cabe esperar una mejoría tardía, en el periodo precoz la presión suele fluctuar. [[K7 s. 1292]]' },
    { t: 'La mayoría de las muertes operatorias comunicadas se asocian al infarto de miocardio.', d: true, n: 'El libro lo explica por la frecuencia de enfermedad coronaria concomitante en edades avanzadas. [[K7 s. 1292]]' }
  ]
};

const KL11C_OKUMA = {
  entubasyon: [
    'Si no se ha detectado hiperpotasemia, puede usarse succinilcolina a 1,5 mg/kg para facilitar la intubación endotraqueal. [[K7 s. 1285]]',
    'En la hiperpotasemia pueden considerarse rocuronio 1 mg/kg, vecuronio 0,1 mg/kg o cisatracurio 0,15 mg/kg. [[K7 s. 1285]]',
    'Otra opción en la hiperpotasemia es la inducción y la intubación con propofol y lidocaína, sin relajante muscular. [[K7 s. 1285]]'
  ],
  fistul: [
    'No mida la presión arterial con manguito en el brazo con fístula arteriovenosa; la compresión puede causar trombosis de la fístula. [[K7 s. 1284]]',
    'En la hipertensión de difícil control puede requerirse la monitorización continua de la presión, invasiva o no invasiva. [[K7 s. 1284]]'
  ],
  ventilasyon: [
    'Cuando la ventilación espontánea es insuficiente, el CO₂ se acumula progresivamente y la acidosis respiratoria puede agravar la acidemia existente. [[K7 s. 1285]] La circulación puede quedar gravemente deprimida y el potasio sérico alcanzar niveles peligrosos. [[K7 s. 1285]]',
    'La alcalosis respiratoria desplaza a la izquierda la curva de disociación de la oxihemoglobina. [[K7 s. 1285]] La hipocalcemia preexistente puede empeorar y el flujo sanguíneo cerebral disminuir. [[K7 s. 1285]]'
,
    'En el paciente con insuficiencia renal bajo anestesia general se considera la ventilación controlada; el objetivo es evitar tanto la acumulación de CO₂ como la alcalosis respiratoria. [[K7 s. 1285]]'
  ],
  sivi: [
    'En un procedimiento superficial con escaso efecto fisiológico basta con reponer las pérdidas insensibles de líquido. [[K7 s. 1285]]',
    'Cuando se necesita un volumen considerable para el mantenimiento o la reanimación, pueden usarse cristaloides isotónicos, coloides o ambos. [[K7 s. 1285]] Como la hipercloremia puede afectar negativamente a la función renal, los datos favorecen el uso de cristaloides equilibrados, como Plasma-Lyte o el lactato de Ringer, frente a la solución de NaCl al 0,9%, rica en cloruro. [[K7 s. 1285–1286]]',
    'Si la alcalosis se acompaña de hipocloremia, se prefiere la solución de NaCl al 0,9% en lugar de un cristaloide equilibrado. [[K7 s. 1286]]',
    'Si hay que administrar un gran volumen a un paciente con hiperpotasemia, se evita el lactato de Ringer, que contiene 4 mEq/L de potasio. [[K7 s. 1286]]'
  ],
  rezerv: [
    'La reserva funcional del riñón es amplia: mientras la tasa de filtración glomerular, evaluada por el aclaramiento de creatinina, desciende de 120 a 60 mL/min, puede no aparecer ningún síntoma ni signo clínico. [[K7 s. 1286]]',
    'Cuando el aclaramiento está en el intervalo de 40–60 mL/min, el paciente suele no referir molestias. [[K7 s. 1286]] En esta alteración leve, para preservar la función restante deben mantenerse un volumen circulante normal y una perfusión renal normal. [[K7 s. 1286]]',
    'Un descenso del aclaramiento de creatinina a 25–40 mL/min indica una alteración moderada, es decir, insuficiencia renal. [[K7 s. 1286]] Siempre hay azoemia, y son frecuentes la hipertensión y la anemia. [[K7 s. 1286]]'
  ],
  perfuzyon: [
    'Al inicio la perfusión renal puede estar ya disminuida: si a la hipovolemia se suma la inducción anestésica, la presión arterial suele descender. [[K7 s. 1288]]',
    'Si no se administra un vasopresor, la hipotensión suele persistir hasta la intubación o el estímulo quirúrgico. [[K7 s. 1288]] Tras el descenso inicial de la presión, el estímulo simpático o los fármacos pueden causar vasoconstricción renal y reducir aún más la perfusión. [[K7 s. 1288]]',
    'Si la reducción de la perfusión persiste, puede contribuir a que aparezca disfunción o insuficiencia renal tras la operación. [[K7 s. 1288]] Para evitar esta evolución, el momento de actuar es antes de la inducción: una hidratación preoperatoria adecuada impide en la mayoría de los pacientes que se inicie esta secuencia. [[K7 s. 1288]]',
    'Si el volumen intravascular es suficiente antes de la inducción, en la mayoría de los pacientes no se inicia la secuencia de hipotensión, vasoconstricción renal posterior e hipoperfusión mantenida. [[K7 s. 1288]]'
  ],
  darlik: [
    'Siga el trayecto de la arteria renal izquierda desde su origen en la aorta hasta el riñón. [[K7 s. 1289–1291]]',
    'La placa amarilla adyacente a la aorta estrecha la luz en este extremo; el ateroma de localización proximal es la forma de estenosis que se observa sobre todo en varones mayores de 55 años. [[K7 s. 1290]]',
    'Localice en la imagen el segmento distal, de superficie externa lisa; la estenosis por displasia fibromuscular se sitúa típicamente de este lado, más lejos del origen aórtico. [[K7 s. 1290]]',
    'La caída de la presión de perfusión que llega al riñón más allá de la estenosis estimula la liberación de renina. [[K7 s. 1289]]'
  ],
  girisim: [
    'La estenosis aislada de la arteria renal puede corregirse con un stent percutáneo. [[K7 s. 1291]] El procedimiento puede realizarse con anestesia local, bajo sedación consciente o sedación profunda. [[K7 s. 1291]]',
    'En la derivación aortorrenal se utiliza vena safena, un injerto sintético o un segmento de arteria hipogástrica. [[K7 s. 1291]] Según la técnica, el pinzamiento aórtico dificulta el manejo; durante la anastomosis puede aplicarse enfriamiento tópico al riñón afectado. [[K7 s. 1292]]',
    'Puede realizarse una derivación desde la arteria esplénica hasta la arteria renal izquierda. [[K7 s. 1291]] Por la posibilidad de una gran pérdida de sangre en cualquier intervención abierta, se emplean una vía venosa de calibre grueso y la monitorización continua de la presión intraarterial; la heparinización aumenta el sangrado. [[K7 s. 1292]]',
    'En la mayoría de los pacientes la hipertensión se corrige o mejora de forma notable con el tiempo. [[K7 s. 1292]] Sin embargo, como en el postoperatorio inmediato la presión puede ser muy variable, la vigilancia hemodinámica estrecha continúa tras la operación. [[K7 s. 1292]]'
  ],
  girisim_res: [
    'El diagnóstico definitivo se establece con la arteriografía renal y, en la misma sesión, pueden realizarse angioplastia percutánea con balón y colocación de stent. [[K7 s. 1290]]',
    'En la estenosis aislada de la arteria renal, el stent percutáneo puede colocarse con anestesia local y sedación consciente o profunda. [[K7 s. 1291]]'
  ]
};
const KL11C_NOT = {
  entubasyon: 'El diagrama de decisiones se basa en el texto de K7. El libro no incluye ninguna figura en esta sección. [[K7 s. 1284–1285]]',
  fistul: 'La vista de ambos brazos es esquemática; a la derecha se ve la fístula AV de la muñeca y a la izquierda el manguito y la cánula IV (el libro no describe dónde va la cánula). [[K7 s. 1284]]',
  ventilasyon: 'El capnograma y las curvas del panel son esquemáticos; el libro no da cifras para estos efectos. [[K7 s. 1285]]',
  sivi: 'Los puntos de cloruro son esquemáticos; el único valor numérico del libro es el potasio del lactato de Ringer, 4 mEq/L. [[K7 s. 1286]]',
  rezerv: 'Los límites de aclaramiento proceden del libro; los símbolos de nefronas son proporcionales a los 120 mL/min normales. [[K7 s. 1286]]',
  perfuzyon: 'Las curvas son esquemáticas; el libro describe la secuencia y no da valores numéricos. [[K7 s. 1288]]',
  girisim_res: 'La vista anterior es esquemática; en el origen de la arteria renal izquierda se muestran el stent y la placa mediante una ventana de corte. [[K7 s. 1290–1291]]',
  girisim: 'Vista anterior, esquemática; el lado izquierdo del paciente queda a la derecha de la imagen. [[K7 s. 1291–1292]]'
};
const kl11cSekil = (ad, baslik) => `<div class="viz kl11c-sekil"><div class="viz-head"><h3>${baslik}</h3></div><div data-viz="kl11c_${ad}">${KL11C_OKUMA[ad].map(m => '<p>' + m + '</p>').join('')}</div><p class="viz-cap" aria-live="polite"></p>${KL11C_NOT[ad] ? '<p class="viz-foot">' + KL11C_NOT[ad] + '</p>' : ''}</div>`;
const KL11C_NAV = [['induksiyon','Inducción'],['idame','Ventilación y mantenimiento'],['sivi','Elección de líquidos'],['rezerv','Reserva renal'],['perfuzyon','Perfusión'],['vaka','Estenosis de la arteria renal'],['girisim','Revascularización'],['p1','Part I'],['p2','Part II'],['ozet','Resumen']];
SAYFALAR['dersler/klinik/11c'] = {
  grup: 'dersler', eyebrow: 'Clínica · Capítulo 11 · Lección 11c',
  baslik: 'Manejo intraoperatorio en la insuficiencia renal y en la disfunción renal de leve a moderada',
  lede: '¿Cómo modifican el potasio y el volumen circulante la elección del fármaco en la inducción? En un paciente con reserva renal disminuida, ¿qué hallazgos ayudan a evaluar la perfusión?',
  html: `
<nav class="wrap ders-nav" aria-label="En esta lección">${KL11C_NAV.map(([id, ad]) => '<button type="button" data-scroll="kl11c-' + id + '">' + ad + '</button>').join('')}</nav>
<section class="wrap blk ders-sec" id="kl11c-induksiyon"><h2>Inducción en la insuficiencia renal</h2>
<p class="intro">Si hay náuseas, vómitos o hemorragia digestiva, debe realizarse una inducción e intubación de secuencia rápida y, al elegir el fármaco de intubación, hay que tener en cuenta la hiperpotasemia. [[K7 s. 1284–1285]]</p>
${kl11cSekil('entubasyon','Elija el plan de intubación según el potasio')}
<h3>Antes de la inducción</h3>
<ul><li><b>Monitorización.</b> En la enfermedad y la insuficiencia renal aumenta el riesgo de complicaciones perioperatorias; el estado general del paciente y la operación prevista determinan el alcance de la monitorización. [[K7 s. 1284]]</li>
<li><b>Colocación del manguito.</b> No mida la presión con manguito en el brazo con fístula arteriovenosa; la compresión puede causar trombosis de la fístula. [[K7 s. 1284]] En la hipertensión de difícil control puede requerirse la monitorización continua de la presión, invasiva o no invasiva. [[K7 s. 1284]] <a href="#/dersler/fizik/06b">Métodos de medición de la presión arterial</a></li>
<li><b>Volumen y estado general.</b> Reduzca la dosis del agente de inducción en el paciente debilitado o crítico y en el que ha recibido hemodiálisis recientemente y mantiene una hipovolemia relativa. [[K7 s. 1284–1285]]</li></ul>
${kl11cSekil('fistul','Colocación del manguito y de la vía en el paciente con fístula')}
<div class="card"><h3>Agente de inducción y respuesta de la vía aérea</h3><p>Entre las opciones habituales figuran propofol 1–2 mg/kg y etomidato 0,2–0,4 mg/kg. [[K7 s. 1285]] Para atenuar la respuesta hipertensiva a la instrumentación de la vía aérea y a la intubación pueden usarse un opioide, esmolol o lidocaína. [[K7 s. 1285]]</p></div>
</section>
<section class="wrap blk ders-sec" id="kl11c-idame"><h2>Gasto cardiaco y ventilación durante el mantenimiento</h2>
<p class="intro">En la anemia, el aumento del gasto cardiaco es el principal mecanismo compensador para mantener el aporte de oxígeno a los tejidos; al controlar la hipertensión, preserve el gasto en la medida de lo posible. [[K7 s. 1285]]</p>
${kl11cSekil('ventilasyon','Si cambia la ventilación, ¿qué órganos resultan afectados?')}
<p>En el paciente con insuficiencia renal sometido a anestesia general debe considerarse la ventilación controlada. [[K7 s. 1285]] En el plan ventilatorio hay que tener en cuenta las consecuencias tanto de la acumulación de dióxido de carbono como de la alcalosis respiratoria. [[K7 s. 1285]]</p>
<div class="cols"><div class="card"><h3>Opciones de mantenimiento</h3><p>Los anestésicos volátiles y el propofol son adecuados para el mantenimiento; entre los opioides figuran fentanilo, sufentanilo, alfentanilo y remifentanilo. [[K7 s. 1285]]</p></div><div class="card"><h3>Morfina y petidina</h3><p>La morfina puede usarse, pero su efecto puede prolongarse. [[K7 s. 1285]] Evite la petidina, porque se acumula su metabolito, la norpetidina. [[K7 s. 1285]]</p></div></div></section>
<section class="wrap blk ders-sec" id="kl11c-sivi"><h2>¿Cuánto líquido y qué solución?</h2>
<p class="intro">La elección del líquido depende primero de la pérdida que provoca el procedimiento y, después, del estado del paciente en cuanto a cloruro, potasio y equilibrio ácido–base. [[K7 s. 1285–1286]]</p>
${kl11cSekil('sivi','Elija el líquido variando la situación clínica')}
<ul><li><b>Uremia.</b> Por la intolerancia a la glucosa que acompaña a la uremia, deben usarse soluciones sin glucosa. [[K7 s. 1286]]</li>
<li><b>Pérdida de sangre.</b> Según la necesidad clínica, la reposición se hace con coloide o concentrado de hematíes. [[K7 s. 1286]] La inmunodepresión que acompaña a la transfusión de sangre alogénica puede reducir la probabilidad de rechazo del injerto si más adelante se realiza un trasplante renal. [[K7 s. 1286]]</li>
<li><b>Hidroxietilalmidón.</b> Su uso en el paciente crítico, en el que ya tiene alterada la función renal o en la reanimación con volumen se asocia a un aumento del riesgo de lesión renal aguda (LRA) y de muerte. [[K7 s. 1286]] El libro señala que su uso en otras situaciones es controvertido y está en estudio. [[K7 s. 1286]]</li>
<li><b>Seguimiento de la reposición.</b> Una vez decidida la solución, valore cuánto líquido administrar según el estado de la circulación. [[K7 s. 1285–1286]] Las mediciones no invasivas del volumen sistólico y del gasto cardiaco pueden orientar la fluidoterapia intraoperatoria. [[K7 s. 1286]]</li></ul></section>
<section class="wrap blk ders-sec" id="kl11c-rezerv"><h2>Reserva renal en la alteración leve y moderada</h2>
<p class="intro">Incluso en un paciente sin síntomas, la caída del aclaramiento de creatinina puede indicar que la reserva renal que debe protegerse durante la operación está disminuida. [[K7 s. 1286]]</p>
${kl11cSekil('rezerv','Relacione el intervalo de aclaramiento con el hallazgo clínico')}
<p>La insuficiencia renal es relativamente frecuente tras la cirugía cardiaca y la reconstrucción aórtica; en el paciente con alteración moderada, el manejo anestésico es tan importante como en la insuficiencia avanzada. [[K7 s. 1286–1287]] <a href="#/dersler/fizyoloji/68">Filtración y reabsorción renal</a></p>
<h3>¿Qué aumenta el riesgo de empeoramiento agudo?</h3>
<ul><li><b>Volumen y perfusión.</b> La pérdida de volumen intravascular y la disminución de la perfusión renal son causas especialmente importantes de insuficiencia renal aguda postoperatoria. [[K7 s. 1287]]</li>
<li><b>Enfermedad concomitante.</b> La sepsis, la ictericia obstructiva y la lesión por aplastamiento son factores de riesgo importantes. [[K7 s. 1287]] La coexistencia de diabetes y enfermedad renal previa aumenta de forma notable el riesgo de pérdida de función e insuficiencia perioperatorias. [[K7 s. 1287]]</li>
<li><b>Fármacos y contraste.</b> Los contrastes radiológicos, algunos antibióticos, los inhibidores de la enzima convertidora de angiotensina (IECA) y los antiinflamatorios no esteroideos pueden contribuir al empeoramiento agudo. [[K7 s. 1287]]</li></ul>
<h3>Enfoque protector</h3>
<p>Como la mortalidad puede superar el 50% cuando se desarrolla insuficiencia renal postoperatoria, la prioridad es prevenir la pérdida de función. [[K7 s. 1287]] En la cirugía cardiaca, las grandes reconstrucciones aórticas y otras intervenciones de elevada carga fisiológica, es especialmente importante mantener una hidratación adecuada y el flujo sanguíneo renal. [[K7 s. 1287]]</p>
<p>El uso con esta finalidad de manitol, de infusión de dopamina en dosis bajas o de fenoldopam, de diuréticos de asa y de infusión de bicarbonato es controvertido y su eficacia no está demostrada. [[K7 s. 1287]] K7 informa de que la N-acetilcisteína administrada antes del contraste radiológico reduce el riesgo de LRA inducida por contraste. [[K7 s. 1287]]</p>
<div class="note plain"><b>Nota del Atlas.</b> El libro afirma que la N-acetilcisteína reduce el riesgo de LRA inducida por contraste; lo correcto es que en grandes estudios aleatorizados (p. ej., PRESERVE) no se ha demostrado beneficio, y la recomendación actual para la protección es una hidratación suficiente.</div></section>
<section class="wrap blk ders-sec" id="kl11c-perfuzyon"><h2>Perfusión renal desde la inducción hasta el mantenimiento</h2>
<p class="intro">En la alteración renal leve y moderada, más importante que elegir el agente de inducción es asegurar un volumen intravascular suficiente antes de la inducción. [[K7 s. 1288]]</p>
${kl11cSekil('perfuzyon','Siga el camino de la hipovolemia a la lesión renal')}
<h3>Monitorización según la operación</h3>
<ul><li><b>Si la pérdida de líquido es escasa</b> se aplican los estándares básicos de monitorización de la Sociedad Americana de Anestesiólogos (ASA). [[K7 s. 1287]]</li>
<li><b>Si la pérdida de sangre o de líquido es considerable</b> se vigilan de cerca la hemodinámica y la diuresis; es preferible una diuresis superior a 0,5 mL/kg/h. [[K7 s. 1287]] Que la diuresis se mantenga no garantiza que se conserve la función renal. [[K7 s. 1287]]</li>
<li><b>Si la presión puede cambiar con rapidez</b> es importante la monitorización continua invasiva de la presión arterial. [[K7 s. 1287–1288]] Entran en este grupo la hipertensión mal controlada y las intervenciones en las que se prevén cambios bruscos en la estimulación simpática, la precarga o la poscarga cardiacas. [[K7 s. 1287–1288]]</li></ul>
<h3>¿Por qué cae la perfusión durante el mantenimiento?</h3>
<div class="cols"><div class="card"><h4>Causas quirúrgicas</h4><p>La hemorragia, la oclusión vascular, el síndrome compartimental abdominal y las embolias arteriales pueden alterar la función renal. [[K7 s. 1288]]</p></div>
<div class="card"><h4>Anestesia y ventilación</h4><p>La depresión miocárdica o la vasodilatación pueden causar hipotensión, y la ventilación con presión positiva, una reducción del retorno venoso. [[K7 s. 1288]] La activación simpatoadrenal y la liberación de hormona antidiurética también influyen de forma indirecta. [[K7 s. 1288]]</p></div></div>
<p>Todos los agentes de mantenimiento son aceptables; el sevoflurano administrado durante mucho tiempo con flujos bajos de gas es una posible excepción. [[K7 s. 1288]] Muchos de estos efectos adversos pueden prevenirse o revertirse si se administra líquido intravenoso en cantidad suficiente para mantener el volumen intravascular normal o algo por encima de lo normal. [[K7 s. 1288]]</p>
<p>Las dosis altas de fenilefrina y noradrenalina, de efecto predominantemente α-adrenérgico, pueden afectar negativamente a la función renal. [[K7 s. 1288]] Hasta que se adopten medidas que corrijan la causa de la hipotensión, como una transfusión, pequeñas dosis intermitentes de vasoconstrictor o infusiones breves pueden ayudar a mantener el flujo sanguíneo renal. [[K7 s. 1288]]</p>
<p>En quienes ya tienen LRA o insuficiencia renal y en los que corren riesgo de LRA, los autores recurren a la monitorización no invasiva del volumen sistólico y del gasto cardiaco al administrar líquidos. [[K7 s. 1289]] La preocupación por la sobrecarga de líquido es legítima; sin embargo, con una reposición adecuada a la necesidad y una buena monitorización, los problemas agudos son infrecuentes en pacientes con diuresis normal. [[K7 s. 1289]] Los autores subrayan que las consecuencias de la sobrecarga de líquidos son más fáciles de tratar que las de la LRA o la insuficiencia renal. [[K7 s. 1289]]</p></section>
<section class="wrap blk ders-sec" id="kl11c-vaka"><h2>Caso · Hipertensión de reciente comienzo</h2>
<div class="card"><p>Un varón de 59 años ha desarrollado hipertensión recientemente; se prevé colocar un stent para tratar una estenosis de la arteria renal izquierda y la presión arterial preoperatoria es de 180/110 mmHg. [[K7 s. 1289]]</p></div>
${kl11cSekil('darlik','Localización de la placa en la arteria renal izquierda y riñón afectado')}
<p>Una estenosis unilateral o bilateral reduce la presión de perfusión distal a la lesión y desencadena la liberación de renina por el aparato yuxtaglomerular. [[K7 s. 1289]] La angiotensina II circulante aumentada causa vasoconstricción periférica y la aldosterona, retención de sodio; la hipertensión sistémica resultante suele ser grave. [[K7 s. 1289]] <a href="#/dersler/fizyoloji/67">Anatomía y flujo sanguíneo renal</a></p>
<h3>¿Qué hallazgos sugieren estenosis?</h3>
<ul><li><b>Forma de inicio.</b> Según la mayoría de los estudios, el 2–5% de los casos de hipertensión es de origen renovascular. [[K7 s. 1289]] La historia típica es un inicio relativamente brusco antes de los 35 años o después de los 55; en el paciente previamente hipertenso puede desarrollarse a cualquier edad una hipertensión acelerada o maligna. [[K7 s. 1289]]</li>
<li><b>Distribución.</b> En aproximadamente dos tercios hay ateroma proximal; suelen ser varones mayores de 55 años. [[K7 s. 1290]] En el tercio restante, aproximadamente, la estenosis es más distal y se debe a una malformación de la pared arterial en forma de hiperplasia fibromuscular (displasia), que se observa sobre todo en mujeres menores de 35 años. [[K7 s. 1290]] En el 30–50% de los pacientes con hipertensión renovascular la estenosis es bilateral. [[K7 s. 1290]]</li>
<li><b>Causas menos frecuentes.</b> Pueden producir estenosis un aneurisma disecante, una embolia, la poliarteritis nodosa, la radiación, un traumatismo, la compresión externa por fibrosis retroperitoneal o por un tumor y la hipoplasia de la arteria renal. [[K7 s. 1290]]</li>
<li><b>Hiperaldosteronismo secundario.</b> La retención de sodio puede manifestarse como edema; pueden aparecer alcalosis metabólica e hipopotasemia. [[K7 s. 1290]] La hipopotasemia puede causar debilidad muscular, poliuria e incluso tetania. [[K7 s. 1290]]</li></ul>
<p>La hipertensión renovascular es una de las pocas causas de hipertensión corregibles mediante una intervención quirúrgica o mecánica; otros ejemplos son la coartación de aorta, el feocromocitoma, la enfermedad de Cushing y el hiperaldosteronismo primario. [[K7 s. 1289]]</p>
<h3>De la sospecha al diagnóstico definitivo</h3>
<p>Además de los datos de la anamnesis, puede detectarse un soplo en la región media del abdomen. El diagnóstico se confirma con pruebas de laboratorio y de imagen. [[K7 s. 1290]] El diagnóstico definitivo lo establece la arteriografía renal y, en la misma sesión, pueden realizarse angioplastia percutánea con balón y colocación de stent. [[K7 s. 1290]]</p>
<p>La arteriografía muestra la estenosis anatómica; el efecto funcional de esa estenosis sobre el riñón es una cuestión aparte. [[K7 s. 1290]] Para investigarlo, se pueden cateterizar selectivamente ambas venas renales y medir la actividad de la renina plasmática en la sangre de cada riñón. [[K7 s. 1290]] La tasa de reestenosis al año de la angioplastia se estima inferior al 15%; los pacientes no aptos para angioplastia y stent se derivan a cirugía. [[K7 s. 1290]]</p></section>
<section class="wrap blk ders-sec" id="kl11c-girisim"><h2>Plan anestésico en la revascularización</h2>
<p class="intro">Antes de la intervención, lo ideal es que la presión arterial esté bien controlada; en la cirugía abierta, la técnica anestésica suele venir determinada por la función cardiovascular del paciente. [[K7 s. 1290–1292]]</p>
${kl11cSekil('girisim_res','Colocación percutánea de un stent en la arteria renal izquierda')}
${kl11cSekil('girisim','Stent, cirugía abierta y seguimiento postoperatorio')}
<h3>¿Debe colocarse el stent de inmediato en este paciente?</h3>
<p>El libro no utiliza este valor de presión como umbral numérico para decidir la intervención; pide que primero se ajuste el tratamiento médico del paciente y se controle la presión arterial lo mejor posible. [[K7 s. 1290–1291]]</p>
<p>Cuando la hipertensión no está bien controlada, en la operación son más frecuentes la hipertensión marcada, la hipotensión, la isquemia miocárdica y las arritmias. [[K7 s. 1290–1291]] Evalúe la alteración renal preexistente y corrija las alteraciones metabólicas, como la hipopotasemia. [[K7 s. 1291]] Si hay indicación, la presencia y la gravedad de la aterosclerosis concomitante se evalúan según el enfoque ACC/AHA. [[K7 s. 1291]]</p>
<div class="cols"><div class="card"><h4>Para controlar la presión</h4><p>Como la liberación de renina se produce en parte a través de los receptores β₁, los β-bloqueantes, de uso habitual en el periodo perioperatorio, son especialmente eficaces. [[K7 s. 1291]] Aunque cabría esperar una mayor eficacia de los betabloqueantes selectivos por vía parenteral (metoprolol o esmolol), los no selectivos parecen tener una eficacia similar. [[K7 s. 1291]] Durante la intervención puede preferirse el esmolol por su corta semivida y la posibilidad de ajustar la dosis; entre los vasodilatadores directos, también son útiles clevidipino y nicardipino. [[K7 s. 1291]]</p></div>
<div class="card"><h4>Lado de la estenosis y elección del fármaco</h4><p>Si están estenosadas ambas arterias renales, o si solo funciona un riñón y la estenosis afecta a su arteria, los IECA y los antagonistas de los receptores de la angiotensina II (ARA-II) están contraindicados. [[K7 s. 1291]] En estos pacientes, ambos grupos de fármacos pueden desencadenar insuficiencia renal. [[K7 s. 1291]]</p></div></div>
<h3>Opciones de cirugía abierta</h3>
<ul><li>Puede realizarse una endarterectomía renal transaórtica o una derivación aortorrenal con vena safena, injerto sintético o un segmento de arteria hipogástrica. [[K7 s. 1291]]</li>
<li>Puede realizarse una derivación a la arteria renal izquierda desde la arteria esplénica y a la arteria renal derecha desde la arteria hepática o gastroduodenal. [[K7 s. 1291]]</li>
<li>Puede resecarse el segmento estenótico y reanastomosarse la arteria renal a la aorta; raramente se practica una nefrectomía. [[K7 s. 1291]]</li></ul>
<h3>Monitorización y protección del riñón en la intervención abierta</h3>
<ul><li><b>Hemorragia y pinzamiento.</b> La posibilidad de una gran pérdida de sangre obliga a disponer de una vía intravenosa de calibre grueso; la heparinización aumenta la pérdida de sangre. [[K7 s. 1292]] Según la técnica, el pinzamiento de la aorta y los cambios hemodinámicos asociados pueden dificultar el manejo. [[K7 s. 1292]]</li>
<li><b>Presión y flujo.</b> En todas las intervenciones abiertas se usa la monitorización continua de la presión intraarterial; la monitorización de la presión venosa central suele ser útil. [[K7 s. 1292]] Si la función ventricular es mala, debe considerarse un tratamiento hemodinámico y una fluidoterapia dirigidos por objetivos mediante análisis del contorno de la onda de pulso arterial, Doppler esofágico o ecocardiografía transesofágica; este enfoque puede ser adecuado en la mayoría de los pacientes. [[K7 s. 1292]]</li>
<li><b>Isquemia.</b> Para proteger tanto el riñón del lado de la estenosis como el sano, se mantienen una hidratación, un gasto cardiaco y una presión arterial adecuados. [[K7 s. 1292]] Durante la anastomosis puede aplicarse enfriamiento tópico al riñón afectado. [[K7 s. 1292]]</li></ul>
<p>La mortalidad operatoria comunicada es del 1–6% y la mayoría de las muertes se asocian al infarto de miocardio. [[K7 s. 1292]] Los autores señalan que esto puede reflejar la frecuencia relativamente alta de la enfermedad coronaria en los pacientes de edad avanzada con hipertensión renovascular. [[K7 s. 1292]]</p></section>
<section class="wrap blk ders-sec" id="kl11c-p1"><h2>Part I · Verdadero–falso múltiple</h2><p>Evalúe cada afirmación de forma independiente.</p>
<div data-viz="mtf" data-q="kl11c-1"></div><div data-viz="mtf" data-q="kl11c-2"></div><div data-viz="mtf" data-q="kl11c-3"></div></section>
<section class="wrap blk ders-sec" id="kl11c-p2"><h2>Part II · SOE 3 · Anestesia clínica</h2>
<div class="card soe-soru"><h3>Stent en la arteria renal izquierda</h3><p>Un varón de 59 años, diagnosticado de hipertensión de reciente aparición, se prepara para un stent en la arteria renal izquierda; su presión es de 180/110 mmHg. [[K7 s. 1289]] ¿Cómo explica este hallazgo? Describa su plan anestésico desde antes de la intervención hasta la recuperación.</p></div>
<h3>Esquema de respuesta</h3><ol class="iskelet">
<li>Relacione la caída de la presión de perfusión tras la estenosis, la liberación de renina, la vasoconstricción y la retención de sodio. [[K7 s. 1289]]</li>
<li>Busque hipopotasemia y alteración renal; controle la presión antes de la intervención y evalúe la aterosclerosis según la indicación. [[K7 s. 1290–1291]]</li>
<li>Explique el bloqueo beta a partir del efecto β₁ en la liberación de renina; indique el riesgo de los IECA en la estenosis bilateral o en la estenosis de la arteria del único riñón funcionante. [[K7 s. 1291]]</li>
<li>Justifique la anestesia local y la sedación para el stent, y la vía venosa de calibre grueso y la monitorización continua de la presión arterial para la intervención abierta. [[K7 s. 1291–1292]]</li>
<li>Reduzca el riesgo de isquemia en ambos riñones manteniendo la hidratación, el gasto cardiaco y la presión arterial. [[K7 s. 1292]]</li>
<li>Mantenga una vigilancia estrecha por la presión lábil en el periodo precoz y recuerde la relación de las muertes operatorias con el infarto de miocardio. [[K7 s. 1292]]</li></ol>
<div class="note"><b>Dibuje/Explique.</b> Divida en dos ramas, al nivel de la angiotensina II y la aldosterona, el esquema que parte de la estenosis de la arteria renal; muestre la contribución de cada rama a la hipertensión. [[K7 s. 1289]]</div>
<h3>Posibles preguntas adicionales</h3><ul><li>¿Qué exploración confirma la estenosis y qué pregunta responde la toma de muestras de ambas venas renales?</li><li>En la revascularización abierta, ¿cómo cambian la heparinización y el pinzamiento aórtico su preparación?</li><li>En un paciente cuya presión se normaliza tras la inducción, ¿por qué puede seguir baja la perfusión renal?</li></ul></section>
<section class="wrap blk ders-sec" id="kl11c-ozet"><h2>Resumen</h2><ul class="ozet">
<li>No coloque el manguito en el brazo con fístula y ajuste la dosis de inducción al volumen circulante del paciente. [[K7 s. 1284–1285]]</li>
<li>Elija el fármaco de intubación según el potasio; en el mantenimiento, tenga en cuenta el gasto cardiaco y el efecto de la ventilación sobre el equilibrio ácido–base. [[K7 s. 1285]]</li>
<li>Importa tanto el contenido del líquido como su volumen; la hiperpotasemia y la alcalosis hipoclorémica exigen elecciones distintas. [[K7 s. 1285–1286]]</li>
<li>Para preservar la perfusión en el riñón con reserva disminuida, corrija el déficit de volumen antes de la inducción; no se conforme con la diuresis por sí sola. [[K7 s. 1286–1288]]</li>
<li>Tras la revascularización renal la hipertensión puede corregirse, pero en el periodo precoz la presión arterial exige una vigilancia estrecha. [[K7 s. 1292]]</li></ul>
<div data-viz="tamam" data-modul="klinik" data-bolum="11c"></div>
<nav class="ders-gec"><a href="#/dersler/klinik/11b">← Efectos sistémicos de la insuficiencia renal aguda y crónica y preparación preoperatoria</a><a href="#/dersler/klinik/12a">Siguiente: Cistoscopia, posición de litotomía, síndrome de RTUP y litotricia →</a></nav></section>`
};
