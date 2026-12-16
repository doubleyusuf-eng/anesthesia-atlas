VERI.sorular = VERI.sorular || {};
VERI.sorular['yb04b-1'] = {
  no:1, kok:'Causas reversibles de la oliguria', kagit:'Paper B · Cuidados intensivos', kaynak:'[[K7 s. 2474–2477]]',
  onermeler:[
    {t:'En la azotemia posrenal, el sodio urinario es siempre bajo.',d:false,n:'La composición de la orina varía según el grado y la duración de la obstrucción. [[K7 s. 2476]]'},
    {t:'Un aumento marcado de la presión venosa puede causar hipoperfusión renal.',d:true,n:'El descenso de la presión arterial, el aumento de la presión venosa o la vasoconstricción renal pueden reducir la perfusión. [[K7 s. 2474–2475]]'},
    {t:'En la obstrucción ureteral, la sonda vesical es el tratamiento definitivo.',d:false,n:'Para drenar a nivel ureteral se necesita un stent o una nefrostomía. [[K7 s. 2476]]'},
    {t:'El tratamiento diurético invalida la evaluación de la función tubular basada en el sodio urinario.',d:true,n:'Los diuréticos aumentan la excreción urinaria de sodio. [[K7 s. 2477]]'},
    {t:'Mientras la creatinina sérica sube, el aclaramiento medido determina con seguridad la filtración residual.',d:false,n:'En esta situación, el aclaramiento medido puede subestimar el grado de deterioro. [[K7 s. 2477]]'}
  ]
};
VERI.sorular['yb04b-2'] = {
  no:2, kok:'Causa y evolución de la lesión renal aguda', kagit:'Paper B · Cuidados intensivos', kaynak:'[[K7 s. 2478–2480]]',
  onermeler:[
    {t:'Los contrastes también pueden causar vasoconstricción directa dentro del riñón.',d:true,n:'El libro considera posible este efecto con los contrastes, la anfotericina B y la ciclosporina. [[K7 s. 2478]]'},
    {t:'En la lesión no oligúrica, el sodio urinario suele ser más alto que en la forma oligúrica.',d:false,n:'En la forma no oligúrica, el sodio urinario suele ser más bajo. [[K7 s. 2479]]'},
    {t:'La fuga retrógrada desde el túbulo lesionado puede provocar la reabsorción de urea.',d:true,n:'La creatinina, la urea y otros residuos nitrogenados pueden volver a pasar a través del epitelio lesionado. [[K7 s. 2479]]'},
    {t:'La lesión por glomerulonefritis puede responder a los glucocorticoides.',d:true,n:'Esta posibilidad se señala en la glomerulonefritis y la vasculitis. [[K7 s. 2480]]'},
    {t:'En la lesión oligúrica, el uso sistemático de diuréticos reduce la necesidad de diálisis.',d:false,n:'El metaanálisis citado no mostró reducción de la necesidad de diálisis. [[K7 s. 2479]]'}
  ]
};
VERI.sorular['yb04b-3'] = {
  no:3, kok:'Paciente urémico en cuidados intensivos y respuesta sistémica', kagit:'Paper B · Cuidados intensivos', kaynak:'[[K7 s. 2480–2484]]',
  onermeler:[
    {t:'La superioridad del tratamiento continuo sobre la hemodiálisis intermitente se ha demostrado en estudios clínicos.',d:false,n:'Los estudios comparativos no han demostrado la superioridad de la técnica continua. [[K7 s. 2480–2481]]'},
    {t:'Una extracción excesiva de líquido puede agravar la lesión renal.',d:true,n:'En la diálisis, la hipotensión o la retirada de más líquido del necesario pueden aumentar la lesión. [[K7 s. 2480]]'},
    {t:'Pueden administrarse 1–1,5 g/kg de proteínas al día, sobre todo durante el tratamiento de reemplazo renal continuo.',d:true,n:'El libro respalda el aporte nutricional en el paciente urémico y, en particular, este aporte proteico durante el tratamiento continuo. [[K7 s. 2481]]'},
    {t:'La pancreatitis puede causar una respuesta inflamatoria sistémica sin infección.',d:true,n:'En el esquema de relaciones del libro, la pancreatitis es un ejemplo no infeccioso. [[K7 s. 2481]]'},
    {t:'El lípido A es el responsable del efecto tóxico de la endotoxina gramnegativa.',d:true,n:'El lípido A es el componente tóxico del lipopolisacárido, capaz de afectar a casi cualquier órgano. [[K7 s. 2484]]'}
  ]
};

// Her seçenek, şekildeki neden–bulgu–sonuç yolunu ve altındaki okumayı birlikte değiştirir.
const YB04B_YOLLAR = {
  per: [
    ['Presión de perfusión','Presión arterial ↓ o presión venosa ↑','Flujo sanguíneo renal ↓','Corregir la volemia, el GC y la PA','La hipovolemia, el gasto cardiaco bajo, la hipotensión y el síndrome compartimental abdominal pueden reducir la perfusión renal. [[K7 s. 2474–2475]]'],
    ['Resistencia vascular','Efecto neural, humoral o farmacológico','Resistencia vascular renal ↑','Eliminar la causa del aumento de resistencia','La vasoconstricción renal puede causar hipoperfusión, y la tromboembolia también figura entre las causas del aumento de resistencia. [[K7 s. 2474–2475]]'],
    ['Mantener la filtración','Prostaciclina, PGE₂ y óxido nítrico','Efecto intrarrenal de la angiotensina II','Se puede preservar la filtración glomerular','En un paciente que depende de estas vías compensadoras, administrar un inhibidor de la ciclooxigenasa (COX) o un inhibidor de la enzima convertidora de la angiotensina (IECA) puede desencadenar una lesión renal aguda. [[K7 s. 2475]]']
  ],
  post: [
    ['Salida vesical','Vejiga llena','Percusión o ecografía a pie de cama','Sonda vesical o cistostomía','Si la salida de la vejiga está obstruida, el sondaje o la cistostomía suprapúbica pueden drenar la orina. [[K7 s. 2476]]'],
    ['Uréteres','Obstrucción ureteral bilateral','Dilatación proximal al obstáculo','Stent ureteral o nefrostomía','Ver cálculos bilaterales en la radiografía de abdomen es una pista. [[K7 s. 2476]] Demostrar en las imágenes que las vías urinarias por encima del obstáculo están dilatadas confirma el diagnóstico. [[K7 s. 2476]]']
  ],
  fena: [
    ['Oliguria · <1%','Se retiene el sodio filtrado','FENa <1%','Compatible con azotemia prerrenal','En la oliguria, una fracción de excreción de sodio (FENa) baja sugiere un túbulo con capacidad de concentración conservada. [[K7 s. 2476–2477]]'],
    ['No oliguria · 1–3%','Puede mantenerse la diuresis','FENa 1–3%','Puede verse en la lesión no oligúrica','Este intervalo puede verse en la lesión renal aguda no oligúrica. [[K7 s. 2477]]'],
    ['Oliguria · >3%','Aumenta la excreción del sodio filtrado','FENa >3%','Patrón típico de la lesión oligúrica','En la lesión renal aguda oligúrica, la FENa suele superar el 3%. [[K7 s. 2477]]'],
    ['Uso de diuréticos','Aumenta la excreción urinaria de sodio','Se alteran los índices basados en el sodio','No sirven para evaluar la función tubular','Si se han tomado diuréticos, un valor alto de FENa no permite concluir que haya lesión tubular. [[K7 s. 2477]]']
  ],
  hasar: [
    ['Vaso','Aporte insuficiente de oxígeno','Estrechamiento de la arteriola aferente','La filtración glomerular puede disminuir','La menor permeabilidad glomerular y la mayor permeabilidad vascular pueden verse en el mismo proceso lesional. [[K7 s. 2479]]'],
    ['Inflamación','Lesión endotelial','Cambio en la coagulación e inflamación','La filtración puede alterarse','La inflamación, la activación leucocitaria y los cambios de la coagulación pueden contribuir al descenso de la filtración. [[K7 s. 2479]]'],
    ['Túbulo','Lesión epitelial directa','Obstrucción tubular o fuga retrógrada','Los residuos nitrogenados pueden reabsorberse','La creatinina, la urea y otros residuos nitrogenados del filtrado pueden volver a pasar a través de la pared tubular lesionada. [[K7 s. 2479]]']
  ],
  hacim: [
    ['Anuria','<100 mL/día','LRA anúrica','Volumen de orina diario muy bajo','El volumen diario que da el libro para la anuria es inferior a 100 mL. [[K7 s. 2479]]'],
    ['Oliguria','<400 mL/día','LRA oligúrica','Interpretar el índice de sodio en su contexto','En la LRA oligúrica, el volumen diario es inferior a 400 mL y la FENa suele superar el 3%. [[K7 s. 2477–2479]]'],
    ['No oliguria','>400 mL/día','LRA no oligúrica','Lesión pese a un volumen conservado','Puede haber LRA aunque el volumen diario de orina supere los 400 mL, y esta forma puede suponer hasta la mitad de los casos. [[K7 s. 2479]]']
  ],
  destek: [
    ['Hiponatremia','Sodio sérico bajo','Limitar la ingesta de agua','Controlar la fluidoterapia según el peso','La restricción de agua puede corregir la hiponatremia, y el peso diario orienta la fluidoterapia. [[K7 s. 2480]]'],
    ['Hiperpotasemia','Potasio sérico alto','Valorar la necesidad de fármacos','Gluconato de calcio o glucosa–insulina','Cuando es necesario, el libro incluye también entre las opciones una resina de intercambio iónico como el poliestirensulfonato sódico, o el bicarbonato sódico. [[K7 s. 2480]]'],
    ['Acidosis','Acidosis metabólica','Bicarbonato sérico <15 mEq/L','Puede requerir bicarbonato','En la acidosis metabólica, cuando el bicarbonato sérico desciende por debajo de 15 mEq/L, puede ser necesario el tratamiento con bicarbonato sódico. [[K7 s. 2480]]'],
    ['Hiperfosfatemia','Fosfato sérico alto','Limitar el fosfato dietético','Usar un captor de fosfato','El hidróxido de aluminio, el carbonato de calcio y el acetato de calcio son los captores de fosfato que menciona el libro. [[K7 s. 2480]]']
  ],
  sepsis: [
    ['Infección','Enfermedad causada por un microorganismo','Respuesta sistémica a la infección','La sepsis no exige bacteriemia','La bacteriemia, la fungemia, la viremia y la parasitemia forman parte de la vertiente infecciosa del esquema. [[K7 s. 2481]]'],
    ['Estímulo estéril','Traumatismo, quemadura o pancreatitis','Respuesta inflamatoria sistémica','Cuadro clínico similar','Las enfermedades no infecciosas también pueden producir signos del síndrome de respuesta inflamatoria sistémica (SRIS). [[K7 s. 2481]]'],
    ['Respuesta prolongada','Inflamación grave o prolongada','Disfunción orgánica generalizada','Sepsis con ≥2 órganos afectados: SDMO','En la clasificación histórica del libro, la disfunción de al menos dos órganos por sepsis se denomina síndrome de disfunción multiorgánica (SDMO). [[K7 s. 2483]]']
  ]
};
// Dal okumaları, bileşen yüklenemediğinde de sayfa metninde kalır.
const yb04bGuvenli = s => s.replace(/&/g,'&amp;').replace(/</g,'&lt;');
const yb04bSekil = (id,baslik,metin) => {
  const dallar = YB04B_YOLLAR[id] || [];
  const okuma = dallar.map(([ad,girdi,bulgu,sonuc,aciklama]) =>
    `<p><b>${yb04bGuvenli(ad)}</b> · ${yb04bGuvenli([girdi,bulgu,sonuc].join(' → '))} ${aciklama.match(/\[\[K7 [^\]]+\]\]$/)[0]}<br>${aciklama}</p>`
  ).join('');
  return `<div class="viz"><div class="viz-head"><h3>${baslik}</h3></div><div data-viz="yb04b_${id}">${okuma || metin}</div><p class="viz-cap" aria-live="polite"></p></div>`;
};
const yb04bNav = [
  ['per','Perfusión'],['post','Obstrucción'],['idrar','Índices urinarios'],['hasar','Origen de la lesión'],
  ['destek','Tratamiento de soporte'],['replasman','Reemplazo renal'],['sepsis','Respuesta sistémica'],['p1','Part I'],['p2','Part II'],['ozet','Resumen']
];
SAYFALAR['dersler/yogun/04b'] = {
  grup:'dersler', eyebrow:'Cuidados intensivos · Capítulo 4 · Lección 04b', baslik:'Azotemia y lesión renal aguda',
  lede:'Cuando disminuye la diuresis, ¿qué hallazgo sugiere un problema de perfusión y cuál una obstrucción? En la lesión tubular, ¿cómo interpreta los índices urinarios y las opciones de reemplazo renal?',
  html:`
<nav class="wrap ders-nav" aria-label="En esta lección">${yb04bNav.map(([id,ad])=>`<button type="button" data-scroll="yb04b-${id}">${ad}</button>`).join('')}</nav>
<section class="wrap blk ders-sec" id="yb04b-per"><h2>Azotemia prerrenal: cuando llega menos sangre al riñón</h2>
<p class="intro">La azotemia prerrenal se debe a una perfusión insuficiente del riñón y, si no se trata, evoluciona a lesión renal aguda (LRA). [[K7 s. 2474]]</p>
${yb04bSekil('per','¿Qué mecanismo reduce el flujo sanguíneo?')}
<p>La presión de perfusión arterial puede descender, la presión venosa puede subir de forma marcada o los vasos renales pueden estrecharse. [[K7 s. 2474–2475]] El contexto clínico sugiere la causa prerrenal, y los índices urinarios ayudan a confirmar esta valoración. [[K7 s. 2475]]</p>
<ul><li><b>Valore el flujo sanguíneo.</b> La hipovolemia, el gasto cardiaco bajo, la hipotensión y el síndrome compartimental abdominal pueden reducir la perfusión. [[K7 s. 2475]] El aumento de la resistencia vascular puede tener una causa neural, humoral, farmacológica o tromboembólica. [[K7 s. 2475]]</li>
<li><b>Reconozca la respuesta compensadora.</b> Cuando baja la presión se liberan noradrenalina, angiotensina II y vasopresina. [[K7 s. 2475]] Los vasos de la piel, el músculo y el territorio esplácnico se contraen, y se retienen sal y agua. [[K7 s. 2475]] La prostaciclina, la prostaglandina E₂ y el óxido nítrico producidos en el riñón, junto con la acción de la angiotensina II dentro del riñón, ayudan a mantener la filtración. [[K7 s. 2475]]</li>
<li><b>Revise los fármacos.</b> En una azotemia prerrenal marcada, administrar un inhibidor de la COX como el ketorolaco para el dolor posoperatorio, o usar un IECA, puede desencadenar una LRA. [[K7 s. 2475]]</li>
<li><b>Corrija la causa.</b> Cubra el déficit de volumen intravascular, mejore la función cardiaca, restablezca la presión arterial normal y elimine el aumento de la resistencia vascular renal. [[K7 s. 2475]]</li></ul>
<p>Lecciones relacionadas · <a href="#/dersler/fizyoloji/67">Flujo sanguíneo renal</a> · <a href="#/dersler/fizyoloji/68">Filtración y reabsorción</a> · <a href="#/dersler/klinik/13b">Síndrome hepatorrenal</a></p></section>
<section class="wrap blk ders-sec" id="yb04b-post"><h2>Azotemia posrenal: ¿dónde está la obstrucción?</h2>
<p class="intro">Para que una obstrucción de las vías urinarias produzca oliguria o anuria junto con la azotemia, suele ser necesario que se bloquee el flujo de orina de ambos riñones. [[K7 s. 2476]]</p>
${yb04bSekil('post','¿Dónde aparece la dilatación en la obstrucción ureteral bilateral?')}
<ul><li><b>Vías urinarias bajas.</b> La uretra o la salida de la vejiga pueden obstruirse, y la vejiga neurógena también puede causar un problema de salida. [[K7 s. 2475]] El borde superior de una vejiga distendida puede detectarse por percusión o una vejiga llena puede verse con ecografía a pie de cama. [[K7 s. 2476]]</li>
<li><b>Dentro del uréter.</b> La obstrucción bilateral puede deberse a cálculos, tumores, coágulos o necrosis papilar. [[K7 s. 2475–2476]]</li>
<li><b>Fuera del uréter.</b> Un tumor abdominal o pélvico, la fibrosis retroperitoneal o la ligadura del uréter durante una intervención pueden impedir el flujo. [[K7 s. 2476]]</li></ul>
<p>La obstrucción completa conduce a LRA y, finalmente, a insuficiencia renal; la obstrucción parcial prolongada causa disfunción crónica. [[K7 s. 2476]] Cuando un obstáculo agudo se reconoce y se elimina con rapidez, la función renal suele volver a la normalidad y es frecuente una diuresis posobstructiva. [[K7 s. 2476]]</p></section>
<section class="wrap blk ders-sec" id="yb04b-idrar"><h2>Índices urinarios: ¿puede el túbulo retener sodio?</h2>
<p class="intro">En la azotemia prerrenal, como el túbulo puede concentrar la orina, el sodio urinario es bajo y el cociente de creatinina orina/suero es alto. [[K7 s. 2476]]</p>
${yb04bSekil('fena','¿Cómo cambian la oliguria y los antecedentes farmacológicos la interpretación de la FENa?')}
<p><b>La fracción de excreción de sodio</b> es el porcentaje del sodio filtrado que sale con la orina y ayuda en el diagnóstico diferencial, sobre todo en la oliguria. [[K7 s. 2476–2477]]</p>
<p class="yb04b-formul">FENa (%) = 100 × (Na urinario / Na sérico) ÷ (creatinina urinaria / creatinina sérica). [[K7 s. 2477]]</p>
<p><b>El índice de insuficiencia renal</b> se obtiene dividiendo el sodio urinario por el cociente de creatinina orina/plasma, y es un indicador sensible para detectar la insuficiencia. [[K7 s. 2477]]</p>
<table class="yb04b-tablo"><caption>Patrones prerrenal y renal en la muestra de orina · K7 Tabla 57–2</caption><thead><tr><th scope="col">Medición</th><th scope="col">Prerrenal</th><th scope="col">Renal</th></tr></thead><tbody>
${[
  ['Densidad urinaria','>1,018','Impreso <0,012*'],['Osmolalidad (mmol/kg)','>500','<350'],['Nitrógeno ureico orina/plasma','>8','<3'],
  ['Creatinina orina/plasma','>40','<20'],['Sodio urinario (mEq/L)','<10','>40'],['FENa (%)','<1','>3'],['Índice de insuficiencia renal','<1','>1']
].map(([ad,pre,ren])=>`<tr><th scope="row">${ad}</th><td>${yb04bGuvenli(pre)}</td><td>${yb04bGuvenli(ren)} [[K7 s. 2477]]</td></tr>`).join('')}
</tbody></table>
<p>*La edición impresa muestra este valor de densidad urinaria en la columna renal. [[K7 s. 2477]]</p>
<div class="note plain"><b>Nota del Atlas.</b> En la columna renal, el libro indica una densidad urinaria &lt;0,012. [[K7 s. 2477]] Es una errata de imprenta; lo correcto es &lt;1,012.</div>
<p><b>¿Por qué no hay columna posrenal?</b> Los valores posrenales de los siete índices de la tabla son variables, porque la composición de la orina depende de la duración y la gravedad de la obstrucción. [[K7 s. 2476–2477]] La exploración y las imágenes completan el análisis de orina. [[K7 s. 2476]]</p>
<p><b>Dos trampas de interpretación.</b> Cuando un diurético aumenta la excreción de sodio, no se puede evaluar la función tubular con índices basados en el sodio. [[K7 s. 2477]] En la enfermedad intrínseca que afecta sobre todo a los vasos o al glomérulo, la función tubular puede conservarse y los resultados pueden imitar una azotemia prerrenal. [[K7 s. 2477]]</p>
<p>El aclaramiento de creatinina medido permite estimar la tasa de filtración glomerular residual, pero si la creatinina sérica sigue subiendo, puede subestimar el grado de deterioro. [[K7 s. 2477]] <a href="#/dersler/klinik/11a">Evaluación de la función renal</a></p></section>
<section class="wrap blk ders-sec" id="yb04b-hasar"><h2>De la isquemia a la lesión tubular</h2>
<p class="intro">Hasta el 50% de los casos de LRA se producen tras un traumatismo mayor o una intervención quirúrgica, y en la mayoría de los casos intervienen la isquemia o las nefrotoxinas. [[K7 s. 2478]]</p>
${yb04bSekil('hasar','Del aporte insuficiente de oxígeno a la pérdida de filtración')}
<p>La elevada tasa metabólica del riñón y su capacidad de concentrar sustancias tóxicas pueden explicar su vulnerabilidad al daño. [[K7 s. 2479]] Un aporte insuficiente de oxígeno puede iniciar el proceso, y pueden verse afectados tanto el endotelio vascular como el epitelio tubular. [[K7 s. 2479]]</p>
<h3>¿Qué exposiciones busca en la anamnesis?</h3>
<ul><li><b>Isquemia.</b> La hipotensión, la hipovolemia, el bajo gasto cardiaco o el síndrome compartimental abdominal pueden causar isquemia renal. [[K7 s. 2478]] Para la LRA isquémica también se usa el nombre de necrosis tubular aguda. [[K7 s. 2478]] Es más frecuente tras la resección abierta de un aneurisma de aorta abdominal, la cirugía cardiaca con circulación extracorpórea y las operaciones para aliviar una ictericia obstructiva. [[K7 s. 2478]]</li>
<li><b>Fármacos y contraste.</b> Las nefrotoxinas exógenas implicadas con frecuencia son los aminoglucósidos, la anfotericina B, los contrastes radiográficos, la ciclosporina y el cisplatino. [[K7 s. 2478]] El metotrexato también figura entre los quimioterápicos nefrotóxicos. [[K7 s. 2478]] La anfotericina B, el contraste y la ciclosporina pueden además causar vasoconstricción intrarrenal directa. [[K7 s. 2478]]</li>
<li><b>Antiinflamatorios.</b> Los antiinflamatorios no esteroideos suprimen la síntesis de prostaglandinas, eliminan el apoyo vasodilatador y pueden causar en algunos pacientes una vasoconstricción sin oposición. [[K7 s. 2478]]</li>
<li><b>Pigmentos.</b> La hemoglobina liberada en la hemólisis intravascular y la mioglobina liberada en la rabdomiólisis tras un aplastamiento o una quemadura son nefrotoxinas potentes. [[K7 s. 2478]]</li>
<li><b>Cristales y otras sustancias.</b> El ácido úrico, el oxalato y las sulfonamidas pueden formar cristales dentro del túbulo. [[K7 s. 2478–2479]] La intoxicación por metales pesados, los disolventes orgánicos y la proteína del mieloma también figuran en la lista. [[K7 s. 2479]]</li>
<li><b>Enfermedad intrínseca y predisposición.</b> La enfermedad glomerular y la nefritis intersticial son causas intrínsecas. [[K7 s. 2479]] La función renal previa alterada, la edad avanzada, la enfermedad vascular aterosclerótica, la diabetes y la deshidratación predisponen a la LRA. [[K7 s. 2478]]</li></ul>
<h3>¿Qué dice el volumen diario de orina?</h3>
${yb04bSekil('hacim','¿Qué definición corresponde al volumen de orina?')}
<p class="viz-foot">El nivel de líquido del recipiente es un ejemplo representativo de cada clase. [[K7 s. 2479]] El umbral de anuria queda dentro del intervalo de oliguria. [[K7 s. 2479]]</p>
<ul><li><b>LRA no oligúrica.</b> El volumen de orina es >400 mL/día. Esta forma representa hasta el 50% de los casos y el sodio urinario suele ser más bajo que en los pacientes oligúricos. [[K7 s. 2479]]</li>
<li><b>LRA oligúrica.</b> El libro habla de forma oligúrica cuando el volumen diario de orina es &lt;400 mL. [[K7 s. 2479]]</li>
<li><b>LRA anúrica.</b> Es la definición que se usa cuando el volumen diario es &lt;100 mL. [[K7 s. 2479]]</li></ul>
<p>Se ha pensado que convertir la oliguria en una forma no oligúrica con manitol, furosemida, dopamina «a dosis renal» (1–2 µg/kg/min) o fenoldopam podría prevenir la obstrucción tubular. [[K7 s. 2479]] En los estudios que cita el libro se observó un aumento de la mortalidad en quienes recibieron diuréticos, y el metaanálisis no mostró reducción de la mortalidad ni de la necesidad de diálisis. [[K7 s. 2479]] No se recomienda el uso sistemático de diuréticos con este fin. [[K7 s. 2479]]</p></section>

<section class="wrap blk ders-sec" id="yb04b-destek"><h2>Elegir el tratamiento de soporte según el hallazgo</h2>
<p class="intro">La LRA es responsable de aproximadamente el 15% de los ingresos en cuidados intensivos, tiene una mortalidad y un coste asistencial elevados, y su tratamiento es sobre todo de soporte. [[K7 s. 2480]]</p>
<table class="tbl yb04b-tablo"><caption>Tratamiento de soporte según el hallazgo</caption><thead><tr><th scope="col">Hallazgo</th><th scope="col">Abordaje</th></tr></thead><tbody>
${YB04B_YOLLAR.destek.map(([ad,girdi,bulgu,sonuc,aciklama])=>`<tr><th scope="row">${ad}</th><td>${yb04bGuvenli(bulgu)} · ${yb04bGuvenli(sonuc)}. ${aciklama}</td></tr>`).join('')}
</tbody></table>
${yb04bSekil('destek','¿Cómo cambia la cantidad de agua la concentración de sodio?')}
<ul><li><b>Plan diario.</b> En la oliguria o la anuria, restrinja la ingesta de líquidos, sodio, potasio y fósforo, y controle la fluidoterapia según el peso diario. [[K7 s. 2480]]</li>
<li><b>Tratamiento específico de la causa.</b> La lesión debida a glomerulonefritis o vasculitis puede responder a los glucocorticoides. [[K7 s. 2480]] Los diuréticos tienen su lugar en las indicaciones habituales, como la sobrecarga de volumen o la rabdomiólisis. [[K7 s. 2480]]</li>
<li><b>Dosis de los fármacos.</b> Ajuste la dosis de los fármacos de eliminación renal según la tasa de filtración glomerular estimada o el aclaramiento de creatinina medido. [[K7 s. 2480]]</li></ul>
<p>Lecciones relacionadas · <a href="#/dersler/fizyoloji/69">Equilibrio de agua y electrolitos</a> · <a href="#/dersler/fizyoloji/70">Fisiología ácido–base</a> · <a href="#/dersler/klinik/11b">Efectos sistémicos de la insuficiencia renal</a></p></section>

<section class="wrap blk ders-sec" id="yb04b-replasman"><h2>Reemplazo renal y nutrición en la uremia</h2>
<p class="intro">El tratamiento de reemplazo renal puede usarse para prevenir o tratar las complicaciones urémicas. [[K7 s. 2480]]</p>
${yb04bSekil('kateter','Acceso vascular: catéter de doble luz','Para el reemplazo renal suele colocarse un catéter de doble luz en la vena yugular interna, subclavia o femoral. [[K7 s. 2480]]')}
<p><b>¿El inicio precoz de la diálisis acelera la recuperación?</b> Aunque la elevada morbilidad y mortalidad sugieren una diálisis precoz, la diálisis no parece acelerar la recuperación del riñón. [[K7 s. 2480]] La aparición de hipotensión o la retirada de más líquido del necesario pueden agravar la lesión renal. [[K7 s. 2480]]</p>
<ul><li><b>Paciente que no tolera el tratamiento intermitente.</b> Por el temor a que la hipotensión de la hemodiálisis intermitente mantenga la lesión, se ha usado el tratamiento de reemplazo renal continuo (TRRC) en pacientes críticos urémicos que no toleran los efectos hemodinámicos de la hemodiálisis intermitente. [[K7 s. 2480]]</li>
<li><b>Método y usos.</b> Tanto la hemofiltración venovenosa continua como la hemodiálisis venovenosa continua eliminan líquido y solutos de forma lenta y controlada. [[K7 s. 2480]] Además de la oliguria y la uremia, la acidosis metabólica, la sobrecarga de líquido y la hiperpotasemia se han incorporado a las indicaciones del TRRC. [[K7 s. 2480]]</li>
<li><b>Limitación.</b> La tendencia a la formación de coágulos en la membrana obliga a cambios regulares y aumenta el coste. [[K7 s. 2480]] Aunque muchos expertos prefieren la técnica continua en estos pacientes, los estudios clínicos no han demostrado su superioridad sobre la hemodiálisis intermitente. [[K7 s. 2480–2481]]</li>
<li><b>Nutrición.</b> Existe consenso en dar soporte nutricional en la LRA urémica, y durante el TRRC en particular pueden administrarse 1–1,5 g/kg/día de proteínas. [[K7 s. 2481]]</li></ul></section>

<section class="wrap blk ders-sec" id="yb04b-sepsis"><h2>Infección, respuesta sistémica y función orgánica</h2>
<p class="intro">La respuesta inflamatoria sistémica a la infección puede desarrollarse incluso sin bacteriemia, y hallazgos similares pueden verse en enfermedades no infecciosas. [[K7 s. 2481]]</p>
${yb04bSekil('sepsis','Distinga el origen y la consecuencia de la respuesta sistémica')}
<p>La infección es el proceso patológico iniciado por un microorganismo. [[K7 s. 2483]] El concepto de SRIS, propuesto por la SCCM, la ESICM, el ACCP, la ATS y la SIS, ocupaba un lugar central en el antiguo enfoque diagnóstico. [[K7 s. 2481]] El libro señala que, con Sepsis-3, se da menos importancia al SRIS para reconocer y tratar la sepsis. [[K7 s. 2481]]</p>
<h3>¿Cómo se lee la tabla histórica de sepsis del libro?</h3>
<p>La Tabla 57–4 describe una infección documentada o sospechada acompañada de algunos de los siguientes hallazgos. [[K7 s. 2482]]</p>
<dl class="yb04b-olcut">
<dt>Hallazgos generales</dt><dd>Temperatura central >38,3 °C o &lt;36 °C, frecuencia cardiaca >90 lpm o más de 2 desviaciones estándar por encima de lo normal para la edad, taquipnea o alteración del estado mental. [[K7 s. 2482]] También se enumeran el edema marcado o un balance hídrico positivo >20 mL/kg en 24 h, y una glucemia plasmática >120 mg/dL en ausencia de diabetes. [[K7 s. 2482]]</dd>
<dt>Inflamación</dt><dd>Leucocitos >12.000/µL o &lt;4.000/µL, o >10% de formas inmaduras con un recuento normal. [[K7 s. 2482]] Proteína C reactiva o procalcitonina plasmáticas más de 2 desviaciones estándar por encima de lo normal. [[K7 s. 2482]]</dd>
<dt>Hemodinámica</dt><dd>En el adulto, presión arterial sistólica &lt;90 mmHg, presión arterial media &lt;70 mmHg o descenso de la presión sistólica >40 mmHg. [[K7 s. 2482]] También se indica una presión más de 2 desviaciones estándar por debajo de la normal para la edad. [[K7 s. 2482]] Una saturación venosa mixta de oxígeno (SvO₂) >70% y un índice cardiaco >3,5 L/min/m² son otros indicadores. [[K7 s. 2482]]</dd>
<dt>Función orgánica</dt><dd>PaO₂/FiO₂ &lt;300, diuresis &lt;0,5 mL/kg/h durante al menos 2 h, aumento de la creatinina >0,5 mg/dL, INR >1,5 o TTPa >60 s. [[K7 s. 2482]] Íleo con ausencia de ruidos intestinales, plaquetas &lt;100.000/µL o bilirrubina total >4 mg/dL. [[K7 s. 2483]]</dd>
<dt>Perfusión tisular</dt><dd>Lactato >1 mmol/L, relleno capilar alterado o piel moteada. [[K7 s. 2483]]</dd></dl>
<div class="note plain"><b>Nota del Atlas.</b> En la tabla figuran como valores alternativos 7,7 mmol/L para la glucosa, 45 mmol/L para la diuresis y 70 mmol/L para la bilirrubina. [[K7 s. 2482–2483]] Son incoherentes: 120 mg/dL de glucosa ≈ 6,7 mmol/L, 4 mg/dL de bilirrubina ≈ 70 µmol/L, y la diuresis no puede expresarse en mmol/L.</div>
<p><b>Criterios históricos en el niño.</b> La infección y la inflamación se acompañan de temperatura rectal >38,4 °C o &lt;35 °C, taquicardia y al menos un signo de disfunción orgánica. [[K7 s. 2483]] En la hipotermia puede no haber taquicardia, y los signos orgánicos son la alteración de la conciencia, la hipoxemia, el lactato elevado o el pulso saltón. [[K7 s. 2483]] Como en el niño la SvO₂ suele ser del 75–80% y el índice cardiaco puede ser de 3,5–5,5 L/min/m², estos dos umbrales del adulto no se usan como indicadores de sepsis en el recién nacido y el niño. [[K7 s. 2483]]</p>
<p><b>Afectación orgánica y shock.</b> El libro recoge una clasificación según la predisposición, el suceso desencadenante, la infección, la respuesta del huésped y la disfunción orgánica. [[K7 s. 2483]] La «sepsis grave» histórica incluye disfunción orgánica, y el deterioro de dos o más órganos por sepsis se denomina SDMO. [[K7 s. 2483]] En la misma exposición, el shock séptico es un fallo circulatorio agudo: la presión sistólica es &lt;90 mmHg, no hay respuesta a la reanimación con líquidos y se necesita un vasopresor para sostener la vida. [[K7 s. 2483]]</p>
<h3>De la respuesta local al daño orgánico generalizado</h3>
<p>Una respuesta leve a un traumatismo, una infección u otro estímulo puede ser útil, mientras que una respuesta intensa o prolongada puede producir una disfunción orgánica generalizada. [[K7 s. 2483]] En la mayoría de los casos de SRIS asociado a infección intervienen bacterias gramnegativas, pero otros agentes también pueden desencadenar el mismo síndrome produciendo toxinas o estimulando la liberación de mediadores. [[K7 s. 2483–2484]]</p>
<p>El desencadenante mejor conocido es el lipopolisacárido de las bacterias gramnegativas, formado por el polisacárido O, el núcleo y el lípido A. [[K7 s. 2484]] La parte endotóxica, capaz de afectar a casi cualquier órgano, es el lípido A. [[K7 s. 2484]]</p>
<p>En el inicio del SRIS parece desempeñar un papel central la liberación desordenada de citocinas. [[K7 s. 2484]] Estos pequeños péptidos y glucoproteínas son mensajeros intercelulares que regulan la inmunidad local y sistémica, la inflamación, la cicatrización y la hematopoyesis. [[K7 s. 2484]] En la respuesta se liberan fosfolípidos que pueden causar daño, se atraen neutrófilos y se activan las cascadas del complemento, de las cininas y de la coagulación. [[K7 s. 2484]]</p></section>
<section class="wrap blk ders-sec" id="yb04b-p1"><h2>Part I · Verdadero/falso múltiple</h2>
<div class="viz"><div data-viz="mtf" data-q="yb04b-1"></div></div>
<div class="viz"><div data-viz="mtf" data-q="yb04b-2"></div></div>
<div class="viz"><div data-viz="mtf" data-q="yb04b-3"></div></div></section>
<section class="wrap blk ders-sec" id="yb04b-p2"><h2>Part II · SOE 4 · Cuidados intensivos y reanimación</h2>
<div class="card soe-soru"><b>Apertura del examen oral</b><p>En cuidados intensivos detecta oliguria tras la cirugía abierta de un aneurisma de aorta abdominal. [[K7 s. 2478]] ¿Cómo distingue un problema de perfusión, una obstrucción urinaria y una lesión intrínseca? Si el paciente no tolera la diálisis intermitente, ¿qué elige?</p></div>
<h3>Esquema de respuesta</h3><ol class="iskelet">
<li>Valoro el déficit de volumen, la hipotensión, el bajo gasto cardiaco, la presión venosa y el aumento de la resistencia vascular renal, y trato la causa corregible. [[K7 s. 2474–2475]]</li>
<li>Evalúo la vejiga con percusión y ecografía, busco dilatación por encima del obstáculo y elijo la vía de drenaje según el nivel de la obstrucción. [[K7 s. 2476]]</li>
<li>En la oliguria, una FENa &lt;1% apoya la hipótesis de una causa prerrenal y una FENa >3% sugiere una lesión tubular, pero el uso de diuréticos invalida esta interpretación. [[K7 s. 2477]]</li>
<li>Pregunto por antecedentes de isquemia y exposición a nefrotoxinas, valoro la sobrecarga de volumen, el potasio, el fosfato y la acidosis, y adapto la dosis de los fármacos de eliminación renal. [[K7 s. 2478–2480]]</li>
<li>Valoro el tratamiento de reemplazo renal ante las complicaciones urémicas y, si no se toleran los efectos hemodinámicos de la hemodiálisis intermitente, considero el tratamiento continuo para una extracción lenta y controlada. [[K7 s. 2480]]</li></ol>
<div class="note"><b>Dibuje/Explique.</b> En una rama, dibuje la hipoperfusión y la respuesta de concentración conservada; en la otra, el nivel de la obstrucción y la vía de drenaje adecuada. [[K7 s. 2475–2477]] Explique en qué paso se altera la interpretación de la FENa cuando se ha administrado un diurético. [[K7 s. 2477]]</div>
<p><b>Posibles preguntas adicionales.</b> ¿En qué forma de lesión puede verse un volumen de orina aparentemente normal? ¿Qué diferencia hay entre dar un diurético por sobrecarga de volumen y darlo para revertir la oliguria? En el tratamiento continuo, ¿a qué presta atención respecto a la membrana y la nutrición?</p></section>
<section class="wrap blk ders-sec" id="yb04b-ozet"><h2>Resumen</h2><ul class="ozet">
<li>En la azotemia prerrenal el objetivo es corregir la perfusión, y en la posrenal, encontrar el obstáculo y restablecer el flujo. [[K7 s. 2474–2476]]</li>
<li>En la oliguria, la FENa ayuda al diagnóstico, pero puede inducir a error por los diuréticos y por las enfermedades intrínsecas que conservan la función tubular. [[K7 s. 2477]]</li>
<li>En la LRA puede conservarse el volumen de orina, y los diuréticos administrados para revertir la oliguria no han reducido la necesidad de diálisis. [[K7 s. 2479]]</li>
<li>El tratamiento de soporte abarca el manejo del volumen y de los electrolitos, la adaptación de las dosis de los fármacos, el reemplazo renal cuando es necesario y la nutrición. [[K7 s. 2480–2481]]</li>
<li>La respuesta inflamatoria sistémica puede desarrollarse también sin infección y, si se prolonga, puede alterar la función de los órganos. [[K7 s. 2481–2483]]</li></ul>
<div data-viz="tamam" data-modul="yogun" data-bolum="04b"></div>
<nav class="ders-gec" aria-label="Entre lecciones"><a href="#/dersler/yogun/04a">← Insuficiencia respiratoria, edema pulmonar, ahogamiento e inhalación de humo</a><a href="#/dersler/yogun/04c">Siguiente: Infecciones en cuidados intensivos y shock séptico →</a></nav></section>`
};
