VERI.sorular = VERI.sorular || {};
(() => {
  const soru = (no, kok, kaynak, satirlar) => ({
    no, kok, kaynak, kagit: 'Paper B · Anestesia clínica',
    onermeler: satirlar.map(([t, d, n]) => ({ t, d, n })),
  });
  VERI.sorular['kl13b-1'] = soru(1, 'Hipertensión portal y hemorragia', '[[K7 s. 1376–1380]]', [
    ['La hipertensión portal implica necesariamente necrosis hepatocitaria.', false, 'En la fibrosis hepática congénita puede desarrollarse hipertensión portal con la función de los hepatocitos conservada. [[K7 s. 1376]]'],
    ['La hemorragia por varices puede desencadenar encefalopatía.', true, 'Aumenta la carga de nitrógeno absorbida de la sangre degradada en el intestino. [[K7 s. 1378]]'],
    ['Se espera que la frecuencia de encefalopatía disminuya tras el TIPS.', false, 'La presión portal y la hemorragia pueden disminuir, pero la frecuencia de encefalopatía puede aumentar. [[K7 s. 1379]]'],
    ['La esplenomegalia congestiva contribuye a la leucopenia.', true, 'La congestión esplénica explica en gran parte tanto la leucopenia como la trombocitopenia. [[K7 s. 1380]]'],
    ['Aumenta el aclaramiento de los activadores fibrinolíticos.', false, 'La disminución del aclaramiento puede aumentar la fibrinólisis. [[K7 s. 1380]]'],
  ]);
  VERI.sorular['kl13b-2'] = soru(2, 'Evaluación cardiopulmonar', '[[K7 s. 1381–1384]]', [
    ['Una poscarga baja puede enmascarar la disfunción del ventrículo izquierdo.', true, 'Por la disminución de la resistencia sistémica, una primera ecocardiografía puede interpretarse como normal. [[K7 s. 1381]]'],
    ['La ortodeoxia es el descenso de la saturación de oxígeno al sentarse o ponerse de pie.', true, 'La desaturación aparece en sedestación o en bipedestación. [[K7 s. 1382]]'],
    ['Para el cribado del SHP, el libro recomienda medir en decúbito con aire ambiente.', false, 'El libro indica ampliar el estudio si la SpO₂ es <96% en sedestación y respirando aire ambiente. [[K7 s. 1383]]'],
    ['En la HPoP, la función del ventrículo derecho es determinante durante el trasplante.', true, 'El ventrículo derecho debe adaptarse al aumento del GC, del volumen y de la resistencia pulmonar. [[K7 s. 1384]]'],
    ['El tratamiento curativo del SHP es el trasplante hepático.', true, 'No existe tratamiento médico curativo y la mejoría tras el trasplante requiere tiempo. [[K7 s. 1383]]'],
  ]);
  VERI.sorular['kl13b-3'] = soru(3, 'Decisiones perioperatorias en el paciente con ascitis', '[[K7 s. 1385–1389]]', [
    ['En el paciente con ascitis aislada, el objetivo de la diuresis es perder 1 kg al día.', false, 'Si no hay edema periférico, la pérdida diaria no debe superar 0,5 kg. [[K7 s. 1386]]'],
    ['El síndrome hepatorrenal puede seguir a una diuresis agresiva.', true, 'La diuresis excesiva, la hemorragia, la sepsis y la cirugía mayor pueden desencadenar una alteración funcional del riñón. [[K7 s. 1385]]'],
    ['La dosis de mantenimiento de rocuronio debe aumentarse igual que la dosis de carga.', false, 'El gran volumen de distribución puede aumentar la dosis de carga, mientras que la dependencia de la eliminación hepática exige una dosis de mantenimiento menor. [[K7 s. 1387]]'],
    ['Con un cortocircuito intrapulmonar grande, el paciente puede no tolerar el óxido nitroso.', true, 'El cortocircuito y la alteración de la oxigenación pueden limitar la elección del gas anestésico. [[K7 s. 1388]]'],
    ['En la transfusión de concentrados de hematíes, el citrato fija el calcio plasmático.', true, 'En la cirrosis puede fallar el metabolismo del citrato y puede ser necesario calcio intravenoso. [[K7 s. 1389]]'],
  ]);
})();

// Şema verileri hem sayfanın ilk okuma görünümünde hem etkileşimli çizimde kullanılır.
const KL13B_YOLLAR = {
  hasar: [
    ['Tejido', 'Necrosis de hepatocitos', 'Fibrosis y regeneración nodular', 'La fibrosis y la regeneración nodular que siguen al daño de los hepatocitos alteran la organización celular y vascular del hígado. [[K7 s. 1376]]'],
    ['Flujo portal', 'Alteración de la organización vascular', 'Hipertensión portal y varices', 'En el tejido remodelado, la sangre venosa portal avanza con más dificultad y se desarrollan varices. [[K7 s. 1376]]'],
    ['Función orgánica', 'Pérdida de síntesis y metabolismo', 'Disfunción multiorgánica', 'Las toxinas que el hígado no depura causan daño endotelial extenso y, junto con la pérdida de síntesis y metabolismo, pueden afectar también a otros órganos. [[K7 s. 1376]]'],
  ],
  kanama: [
    ['Soporte inicial', 'Hemorragia activa por varices', 'Compensar la pérdida intravascular', 'La sangre perdida se sustituye con líquidos intravenosos y hemoderivados. [[K7 s. 1379]]'],
    ['Endoscopia', 'Localizar el sangrado', 'Control local de la hemorragia', 'La endoscopia muestra el foco y permite inyectar un esclerosante, realizar una electrocoagulación o colocar hemoclips o bandas. El cauterio monopolar endoscópico puede afectar negativamente a los marcapasos y desfibriladores implantados. [[K7 s. 1378–1379]]'],
    ['Presión portal', 'Hipertensión portal', 'Shunt mediante TIPS', 'El cortocircuito (shunt) portosistémico intrahepático transyugular percutáneo (TIPS) puede reducir la presión portal y la hemorragia posterior, pero puede aumentar la frecuencia de encefalopatía. [[K7 s. 1379]]'],
    ['Sangrado continuo', 'La hemorragia continúa o recidiva', 'Valorar la cirugía urgente', 'Si se requiere cirugía, la reserva hepática determina el riesgo: para pacientes de bajo riesgo, el libro suele describir un cortocircuito y, para los de alto riesgo, ablación, transección esofágica o desvascularización gástrica. [[K7 s. 1379]]'],
  ],
  rezerv: [
    ['Grupo A', 'Bilirrubina <2,0 mg/dL', 'Albúmina >3,5 g/dL', 'No hay ascitis ni encefalopatía, la nutrición es excelente y la mortalidad de la tabla es del 2–5%. [[K7 s. 1379]]'],
    ['Grupo B', 'Bilirrubina 2,0–3,0 mg/dL', 'Albúmina 3,0–3,5 g/dL', 'La ascitis está controlada, la encefalopatía es mínima, la nutrición es buena y la mortalidad de la tabla es del 10%. [[K7 s. 1379]]'],
    ['Grupo C', 'Bilirrubina >3,0 mg/dL', 'Albúmina <3,0 g/dL', 'La ascitis es difícil de controlar, el paciente está en coma, la nutrición es mala y la mortalidad de la tabla es del 50%. [[K7 s. 1379]]'],
  ],
  akciger: [
    ['HPS', 'Dilatación arteriolar', 'Shunt der. → izq.', 'Cuando a la hepatopatía avanzada se suman la dilatación de las arteriolas intrapulmonares y una saturación baja, se considera el síndrome hepatopulmonar (SHP). [[K7 s. 1382]]'],
    ['POPH', 'Vasoconstricción y fibrosis', 'Aumento de la carga del ventrículo derecho', 'En la hipertensión portopulmonar (HPoP), en la que la hipertensión portal se acompaña de hipertensión pulmonar, la proliferación del músculo liso y de la íntima, la vasoconstricción y, finalmente, la fibrosis aumentan la resistencia al flujo. [[K7 s. 1382–1383]]'],
  ],
  poph: [
    ['Leve', 'PAPm 25–35 mmHg', 'Aumento del GC al reperfundir', 'En la HPoP leve no parece aumentar la mortalidad del trasplante, pero si el GC se eleva de forma marcada al iniciarse el flujo sanguíneo en el nuevo injerto, la recuperación temprana puede dificultarse. [[K7 s. 1384]]'],
    ['Moderada', '35 < PAPm < 45 mmHg', 'Mayor riesgo al trasplantar', 'En este grupo la mortalidad del trasplante es notable; evalúe la función del ventrículo derecho frente al aumento del volumen sanguíneo, del GC y de la resistencia vascular pulmonar. [[K7 s. 1384]]'],
    ['Grave', 'PAPm >45 mmHg', 'Evaluar la reserva del ventrículo derecho', 'En la HPoP grave la mortalidad del trasplante es notable; el desarrollo de insuficiencia del ventrículo derecho conlleva riesgo de congestión y pérdida del injerto. [[K7 s. 1384]]'],
  ],
  kontrast: [
    ['Cribado', 'Sentado, aire ambiente', 'Si SpO₂ <96%, investigar', 'La pulsioximetría es la herramienta de cribado; al detectarse una saturación baja, se investigan la alteración del intercambio gaseoso asociada a la hepatopatía y las conexiones vasculares intrapulmonares. [[K7 s. 1382–1383]]'],
    ['Intercambio gaseoso', 'Diferencia entre el alvéolo y la arteria', 'Gradiente de oxígeno >15 mmHg', 'El aumento del gradiente alveoloarterial de oxígeno figura, junto con la hepatopatía y las conexiones arteriovenosas pulmonares, entre los criterios diagnósticos del SHP. [[K7 s. 1382]]'],
    ['Eco con contraste', 'Primero, contraste en corazón der.', 'Corazón izq. tras 4–6 latidos', 'Cuente los latidos tras ver el suero salino agitado en las cavidades derechas; su aparición tardía en el corazón izquierdo indica un paso arteriovenoso intrapulmonar. [[K7 s. 1382]]'],
    ['Gammagrafía', 'Perfusión con tecnecio-99m', 'Captación cerebral >6%', 'Otra forma de demostrar conexiones arteriovenosas pulmonares es detectar una captación cerebral superior a este umbral en el estudio de perfusión pulmonar con macroagregados de albúmina. [[K7 s. 1382]]'],
  ],
  diurez: [
    ['Solo ascitis', 'Sin edema periférico', 'Pérdida máxima de 0,5 kg/día', 'Al reducir la ascitis en pocos días, pese al paciente cada día: con ascitis aislada, la pérdida de peso diaria no debe superar medio kilo. [[K7 s. 1386]]'],
    ['Ascitis y edema', 'También hay edema periférico', 'Pérdida máxima de 1 kg/día', 'Cuando la ascitis se acompaña de edema periférico, el límite diario superior es 1 kg, y el control del peso ayuda a evitar una depleción excesiva del volumen intravascular. [[K7 s. 1386]]'],
    ['Hiponatremia', 'Na⁺ sérico <130 mEq/L', 'Ingesta de agua <1,5 L/día', 'En la hiponatremia dilucional, si el sodio está por debajo de este umbral también se restringe el agua y el déficit de potasio se repone antes de la cirugía. [[K7 s. 1385–1386]]'],
  ],
  bobrek: [
    ['Desencadenante', 'Hemorragia, diuresis, sepsis, cirugía', 'Se altera la función renal', 'Si en un paciente cirrótico aparece oliguria progresiva tras una hemorragia digestiva, una diuresis agresiva, una sepsis o una cirugía mayor, se considera el síndrome hepatorrenal. [[K7 s. 1385]]'],
    ['Respuesta vascular', 'Los vasos esplácnicos se dilatan', 'Los vasos renales se contraen', 'La vasodilatación esplácnica puede explicar el aumento de la vasoconstricción en los vasos renales; la tasa de filtración glomerular desciende y el volumen de orina disminuye progresivamente. [[K7 s. 1385]]'],
    ['Cuadro clínico', 'Retención de sodio y azoemia', 'Ascitis refractaria y oliguria', 'El riñón produce muy poca orina y sigue reteniendo sodio; este cuadro, acompañado de ascitis resistente al tratamiento y azoemia, tiene una mortalidad muy alta. [[K7 s. 1385]]'],
    ['Tratamiento', 'Corregir el déficit intravascular', 'Albúmina y vasoconstrictor', 'El objetivo del soporte es preservar la función renal; en el tratamiento médico se combina la infusión de albúmina con un vasoconstrictor, pero si no se realiza un trasplante hepático el soporte suele resultar insuficiente. [[K7 s. 1385–1386]]'],
    ['Daño prolongado', 'Necrosis tubular aguda', 'Posible trasplante combinado', 'Si la alteración funcional inicial se prolonga, se desarrolla una necrosis tubular aguda y entonces puede plantearse el trasplante de riñón junto con el de hígado. [[K7 s. 1385–1386]]'],
  ],
  beyin: [
    ['Desencadenante', 'Sangre en el tubo digestivo', 'Aumenta la carga de nitrógeno absorbida', 'La hemorragia por varices altera la circulación y, a través de la sangre digerida, puede desencadenar encefalopatía. [[K7 s. 1378–1379]]'],
    ['Lactulosa', '30–50 mL por vía oral', 'Cada 8 h', 'La lactulosa es un laxante osmótico y probablemente también suprime la producción de amoníaco por las bacterias intestinales. [[K7 s. 1386–1387]]'],
    ['Neomicina', '500 mg por vía oral', 'Cada 6 h', 'La neomicina también es útil para reducir la absorción intestinal de amoníaco y probablemente suprime la producción bacteriana de amoníaco. [[K7 s. 1386–1387]]'],
  ],
  induksiyon: [
    ['Regional', 'Coagulación y plaquetas', 'Evitar la hipotensión', 'Si no hay coagulopatía ni trombocitopenia puede emplearse anestesia regional, pero debe preservarse la perfusión de la arteria hepática. [[K7 s. 1387]]'],
    ['General', 'Inducción con propofol', 'Isoflurano o sevoflurano', 'En la anestesia general, el abordaje habitual es propofol seguido de isoflurano o sevoflurano con una mezcla de oxígeno y aire. [[K7 s. 1387]]'],
    ['Hemorragia activa', 'Inestabilidad o hemorragia activa', 'Intubación con el paciente despierto o ISR', 'Si se elige la inducción de secuencia rápida, el libro recomienda añadir succinilcolina o rocuronio a ketamina o etomidato. [[K7 s. 1388]]'],
  ],
  izlem: [
    ['Hipoxemia', 'Saturación y gasometría arterial', 'Evaluar el cortocircuito y el intercambio gaseoso', 'Con un cortocircuito intrapulmonar grande puede no tolerarse el óxido nitroso y puede requerirse PEEP para la hipoxemia por desajuste ventilación/perfusión. [[K7 s. 1388]]'],
    ['Oliguria', 'Evaluar el volumen intravascular', 'Volver a monitorizar la diuresis', 'Si persiste una diuresis baja pese a una reposición intravascular suficiente, puede considerarse el manitol. [[K7 s. 1388]]'],
    ['Evacuación de la ascitis', 'Rápido desplazamiento de líquidos', 'Volumen y perfusión renal', 'Tras evacuar una gran cantidad de ascitis suele necesitarse una reposición intravenosa intensa para evitar una hipotensión profunda y una lesión o insuficiencia renal aguda. [[K7 s. 1388–1389]]'],
  ],
};

(() => {
  const nav = [['hasar','Cirrosis'],['kanama','Hemorragia por varices'],['rezerv','Reserva y hemoderivados'],['akciger','Corazón y vasos pulmonares'],['asit','Mecánica respiratoria'],['diurez','Riñón y líquidos'],['beyin','Encefalopatía'],['induksiyon','Técnica anestésica'],['izlem','Monitorización intraoperatoria'],['p1','Part I'],['p2','Part II'],['ozet','Resumen']];
  const sekil = (id, ad, aciklama) => `<figure class="viz kl13b-sekil"><h3 class="viz-head">${ad}</h3><div data-viz="kl13b_${id}">${(KL13B_YOLLAR[id] || []).map(([etiket, ilk, son, metin]) => `<p><b>${etiket} · ${ilk} · ${son}.</b> ${metin}</p>`).join('')}</div><figcaption class="viz-cap" aria-live="polite">${aciklama}</figcaption></figure>`;
  SAYFALAR['dersler/klinik/13b'] = {
    grup: 'dersler', eyebrow: 'Anestesia clínica · Capítulo 13 · Lección 13b',
    baslik: 'Cirrosis: efectos multiorgánicos y manejo perioperatorio',
    lede: 'Ante un paciente que llega con hemorragia por varices, ¿cómo apoya la circulación teniendo en cuenta la encefalopatía, la respiración y la perfusión renal?',
    html: `<nav class="wrap ders-nav" aria-label="En esta lección">${nav.map(([id,ad]) => `<button type="button" data-scroll="kl13b-${id}">${ad}</button>`).join('')}</nav>
<section class="wrap blk ders-sec" id="kl13b-hasar"><h2>Del daño hepático a la enfermedad multiorgánica</h2>
<p class="intro">La cirrosis progresa con fibrosis y regeneración tras la inflamación y el daño de los hepatocitos y acaba conduciendo a la insuficiencia hepática. [[K7 s. 1375–1376]]</p>
${sekil('hasar','¿Qué función se altera y por qué?','La obstrucción del flujo portal y la pérdida de función de los hepatocitos predisponen a complicaciones distintas. [[K7 s. 1376]]')}
<h3>Valore conjuntamente la causa y la reserva</h3>
<p>En los datos estadounidenses del libro, a medida que la obesidad mórbida se generaliza, la esteatohepatitis no alcohólica (EHNA, hígado graso) ha superado a la cirrosis alcohólica. [[K7 s. 1375–1376]] La hepatitis crónica activa puede conducir a la cirrosis postnecrótica y la insuficiencia cardiaca derecha crónica, a la cirrosis cardiaca. [[K7 s. 1376]]</p>
<p>La inflamación u obstrucción biliar crónica (cirrosis biliar primaria, colangitis esclerosante), la hepatitis autoinmune, la hemocromatosis, la enfermedad de Wilson y el déficit de α₁-antitripsina son otras causas; un grupo es criptogénico. [[K7 s. 1376]]</p>
<ul><li><b>Presentación.</b> Los hallazgos pueden no reflejar bien la gravedad de la enfermedad: el inicio puede ser silente y, con el tiempo, la mayoría de los pacientes desarrolla ictericia y ascitis. [[K7 s. 1376]] Pueden observarse arañas vasculares, eritema palmar, ginecomastia y esplenomegalia. [[K7 s. 1376]]</li>
<li><b>Tres grandes complicaciones.</b> Destacan la hemorragia por varices debida a la hipertensión portal, la retención de líquidos resistente con ascitis y síndrome hepatorrenal, y la encefalopatía hepática o el coma. [[K7 s. 1376]] Aproximadamente el 10% sufre al menos una vez una peritonitis bacteriana espontánea. [[K7 s. 1376]] Sobre todo en la etiología viral, puede desarrollarse un carcinoma hepatocelular incluso después de eliminar el virus con antivirales. [[K7 s. 1376]]</li>
<li><b>Enfermedad avanzada.</b> Como la reserva funcional es limitada, la función hepática puede empeorar en torno a la cirugía. [[K7 s. 1377]] Una puntuación alta del modelo para la enfermedad hepática terminal (MELD) refleja la urgencia del trasplante; en el paciente con esperanza de vida limitada sin trasplante pueden observarse un deterioro marcado de la forma física, fragilidad, una pérdida grave de masa muscular y un abdomen tenso por litros de ascitis. [[K7 s. 1377]]</li></ul>
<h3>Otras vías de la hipertensión portal</h3>
<p>En la esquistosomiasis, la fibrosis portal idiopática (síndrome de Banti) y la fibrosis hepática congénita puede desarrollarse fibrosis sin necrosis ni regeneración nodular. [[K7 s. 1376]] Aunque la función de los hepatocitos suele conservarse, pueden aparecer las complicaciones de la hipertensión portal. [[K7 s. 1376]]</p>
<p>En el síndrome de Budd–Chiari se obstruye la salida a nivel de las venas hepáticas o de la vena cava inferior. [[K7 s. 1376]] La causa puede ser una trombosis venosa por hipercoagulabilidad, un trombo tumoral originado, por ejemplo, en un cáncer renal, o una enfermedad oclusiva de las venas hepáticas sublobulillares. [[K7 s. 1376]]</p></section>

<section class="wrap blk ders-sec" id="kl13b-kanama"><h2>Dos amenazas en la hemorragia por varices</h2>
<p class="intro">La hemorragia masiva por varices gastroesofágicas es una causa importante de morbilidad y muerte: a la pérdida aguda de sangre se suma la carga de nitrógeno de la sangre degradada en el intestino. [[K7 s. 1378]]</p>
${sekil('kanama','Del foco de la hemorragia a la decisión siguiente','El tratamiento de soporte suele acompañarse del diagnóstico endoscópico y del control de la hemorragia. [[K7 s. 1378–1379]]')}
<p>Cuando la presión portal aumenta, se abren colaterales venosas portosistémicas en las regiones gastroesofágica, hemorroidal, periumbilical y retroperitoneal. [[K7 s. 1378]] Las venas dilatadas de la pared abdominal (cabeza de medusa) sugieren hipertensión portal en la exploración. [[K7 s. 1378]] Las varices esofágicas, las hemorroides y la hemorragia digestiva figuran entre los hallazgos del aparato digestivo. [[K7 s. 1377]]</p>
<ul><li><b>Antes de la endoscopia.</b> El paciente con reserva fisiológica limitada puede presentar hipovolemia e hipotensión agudas; la encefalopatía dificulta la colaboración y el estómago puede estar lleno de sangre y alimento. [[K7 s. 1379]] El electrocauterio monopolar endoscópico puede interferir con el funcionamiento de los marcapasos y desfibriladores implantados. [[K7 s. 1379]]</li>
<li><b>Opciones no quirúrgicas.</b> La vasopresina, la somatostatina y el propranolol enlentecen la pérdida de sangre; el taponamiento con balón mediante sonda de Sengstaken–Blakemore también figura entre las opciones. [[K7 s. 1379]]</li>
<li><b>Durante la administración de vasopresina.</b> Una dosis alta puede provocar insuficiencia cardiaca congestiva o isquemia miocárdica. [[K7 s. 1379]] La infusión simultánea de nitroglicerina intravenosa puede reducir tanto la probabilidad de estas complicaciones como la hemorragia. [[K7 s. 1379]]</li></ul>
${sekil('tamponad','Sonda utilizada para el taponamiento con balón','La sonda de Sengstaken–Blakemore es una de las opciones de taponamiento no quirúrgico en la hemorragia por varices. [[K7 s. 1379]]')}
${sekil('tamponad_res','Colocación anatómica de la sonda de Sengstaken–Blakemore','El balón esofágico comprime las varices, mientras que el balón gástrico fija la sonda en el cardias. [[K7 s. 1379]]')}</section>

<section class="wrap blk ders-sec" id="kl13b-rezerv"><h2>Reserva hepática y hemoderivados</h2>
<p class="intro">El riesgo perioperatorio de la cirugía de las varices depende del grado de pérdida de función hepática, valorado con los hallazgos clínicos y los resultados de laboratorio. [[K7 s. 1379]]</p>
${sekil('rezerv','Compare los grupos de la clasificación de Child','La tabla de Child del libro muestra conjuntamente la bilirrubina, la albúmina, la ascitis, la encefalopatía y el estado nutricional. [[K7 s. 1379]]')}
<details class="card"><summary>Lea los grupos de Child en conjunto</summary>
<dl><dt><b>Grupo A · El de menor mortalidad</b></dt><dd>La bilirrubina sérica es inferior a 2,0 mg/dL y la albúmina superior a 3,5 g/dL. [[K7 s. 1379]] No hay ascitis ni encefalopatía; la nutrición es excelente y la mortalidad que indica la tabla es del 2–5%. [[K7 s. 1379]]</dd>
<dt><b>Grupo B · Ascitis controlada</b></dt><dd>La bilirrubina sérica está en el intervalo de 2,0–3,0 mg/dL y la albúmina en el de 3,0–3,5 g/dL. [[K7 s. 1379]] La ascitis está controlada, la encefalopatía es mínima y la nutrición es buena; la mortalidad que indica la tabla es del 10%. [[K7 s. 1379]]</dd>
<dt><b>Grupo C · El de menor reserva</b></dt><dd>La bilirrubina sérica es superior a 3,0 mg/dL y la albúmina inferior a 3,0 g/dL. [[K7 s. 1379]] La ascitis no se controla de forma suficiente, hay coma y mala nutrición; la mortalidad que indica la tabla es del 50%. [[K7 s. 1379]]</dd></dl></details>
<h3>Interprete el hemograma y las pruebas de hemostasia preoperatorias</h3>
<ul><li><b>Anemia.</b> Suele tener varias causas: hemorragia, aumento de la destrucción de hematíes, supresión de la médula ósea y déficits nutricionales. [[K7 s. 1379–1380]]</li>
<li><b>Hiperesplenismo.</b> La hipertensión portal congestiona y agranda el bazo; este es responsable en gran medida de la trombocitopenia y de la leucopenia, menos frecuente. [[K7 s. 1379–1380]]</li>
<li><b>Coagulopatía.</b> La alteración de la síntesis hepática reduce los factores de coagulación; la lenta depuración de los activadores fibrinolíticos también puede aumentar la fibrinólisis. [[K7 s. 1380]] <a href="#/dersler/klinik/13a">Coagulación en la hepatopatía</a></li>
<li><b>Decisión transfusional.</b> Sopese la necesidad preoperatoria de hemoderivados junto con la carga adicional de nitrógeno: el catabolismo de la proteína de una transfusión excesiva puede desencadenar encefalopatía. [[K7 s. 1380]] El libro recomienda corregir la coagulopatía antes de la cirugía y reponer los factores con el hemoderivado adecuado, por ejemplo plasma fresco congelado o crioprecipitado. [[K7 s. 1380]]</li>
<li><b>Momento.</b> Si el recuento de plaquetas es inferior a 50.000/µL, se considera una transfusión de plaquetas inmediatamente antes de la cirugía. [[K7 s. 1380]] Las pruebas viscoelásticas pueden valorar el sistema de coagulación en su conjunto y orientar el tratamiento. [[K7 s. 1380]]</li></ul></section>
<section class="wrap blk ders-sec" id="kl13b-akciger"><h2>¿Hipoxemia o sobrecarga del ventrículo derecho?</h2>
<p class="intro">La cirrosis puede producir dos cuadros distintos en los vasos pulmonares: la dilatación puede dar lugar a un cortocircuito y a una hipoxemia crónica, mientras que la constricción y el engrosamiento de la pared vascular pueden elevar la resistencia y causar hipertensión pulmonar. [[K7 s. 1382]]</p>
${sekil('akciger','Seleccione la respuesta vascular pulmonar','Las consecuencias clínicas de la dilatación de las arteriolas pulmonares y del aumento de la resistencia al flujo son distintas. [[K7 s. 1382–1383]]')}
<h3>Distinga primero otras enfermedades del corazón y del pulmón</h3>
<p>En la circulación hiperdinámica típica aumentan la frecuencia cardiaca, el gasto cardiaco y el volumen circulante, mientras que desciende la resistencia vascular sistémica; pueden existir cortocircuitos arteriovenosos sistémicos. [[K7 s. 1377]] [[K7 s. 1381]] Una poscarga baja puede hacer que la función del ventrículo izquierdo parezca mejor de lo que es: aunque el ecocardiograma parezca normal a primera vista, la disfunción sistólica y diastólica es frecuente. [[K7 s. 1381]]</p>
<p>La miocardiopatía cirrótica pasa a menudo inadvertida; con el estrés puede disminuir la respuesta contráctil y alterarse la relajación diastólica. [[K7 s. 1380–1381]] Pueden observarse una disminución de los receptores β-adrenérgicos, una respuesta débil a los agonistas β y cambios electrofisiológicos. [[K7 s. 1380–1381]] Ante la posibilidad de enfermedad coronaria, en los mayores de 50 años o con factores de riesgo cardiaco suele emplearse una prueba de imagen de estrés no invasiva. [[K7 s. 1381]]</p>
<ul><li><b>Causas primarias.</b> El diagnóstico diferencial incluye EPOC, insuficiencia cardiaca congestiva, asma, enfermedad pulmonar restrictiva y neumonía. [[K7 s. 1380]]</li>
<li><b>Carga de la cirrosis.</b> La ascitis, el derrame pleural y la pérdida de masa muscular pueden contribuir a los síntomas cardiopulmonares. [[K7 s. 1381]]</li>
<li><b>Causas comunes.</b> A la hepatopatía alcohólica puede asociarse una miocardiopatía alcohólica; a la hemocromatosis, una miocardiopatía por sobrecarga de hierro; al déficit de α₁-antitripsina, un enfisema panacinar; y a la cirrosis biliar primaria, una alveolitis fibrosante. [[K7 s. 1381]]</li></ul>
<h3>Síndrome hepatopulmonar: la oxigenación en sedestación</h3>
<p>El SHP está presente en aproximadamente el 30% de los candidatos a trasplante; el cortocircuito de derecha a izquierda a través de los vasos intrapulmonares dilatados aumenta el gradiente alveoloarterial de oxígeno. [[K7 s. 1382]] Busque disnea, cianosis, dedos en palillo de tambor y telangiectasias cutáneas. [[K7 s. 1382]] El paciente puede respirar más cómodamente al acostarse (platipnea) y su saturación puede descender al sentarse o ponerse de pie (ortodeoxia). [[K7 s. 1382]]</p>
<ol><li><b>Cribado.</b> Si la SpO₂ medida con pulsioximetría en sedestación con aire ambiente es <96%, se requieren más estudios. [[K7 s. 1383]]</li>
<li><b>Intercambio gaseoso.</b> Los criterios diagnósticos son la hepatopatía (a menudo cirrosis con hipertensión portal), un gradiente alveoloarterial de oxígeno >15 mmHg y la demostración de conexiones arteriovenosas pulmonares. [[K7 s. 1382]]</li>
<li><b>Prueba de la conexión.</b> En la ecocardiografía de contraste con suero salino agitado, el contraste pasa a las cavidades izquierdas 4–6 latidos después de opacificarse las derechas. [[K7 s. 1382]] Un hallazgo alternativo es que, en la gammagrafía de perfusión pulmonar con macroagregados de albúmina marcados con tecnecio-99m, la captación cerebral supere el 6%. [[K7 s. 1382]]</li>
<li><b>Evolución.</b> El SHP es progresivo y no tiene tratamiento médico; tras el trasplante hepático curativo, la mejoría tarda de 6 meses a 2 años. [[K7 s. 1382–1383]]</li></ol>
${sekil('kontrast','Del cribado a la demostración del cortocircuito','La ecocardiografía con contraste y la gammagrafía de perfusión pueden demostrar conexiones arteriovenosas pulmonares. [[K7 s. 1382]]')}
<h3>Hipertensión portopulmonar: presión, resistencia y corazón derecho</h3>
<p>Los criterios en reposo del libro son una presión arterial pulmonar media (PAPm) >25 mmHg, una resistencia vascular pulmonar >240 dyn·s·cm⁻⁵ y una presión de enclavamiento capilar pulmonar normal. [[K7 s. 1383]] El gradiente transpulmonar se obtiene restando la presión de oclusión de la arteria pulmonar a la PAPm; un valor >12 mmHg refleja una obstrucción al flujo y permite distinguir la contribución del volumen y de la resistencia. [[K7 s. 1383–1384]]</p>
${sekil('poph','Evaluación del trasplante según el intervalo de presión','En la clasificación de presiones del libro, la respuesta del ventrículo derecho determina el resultado del trasplante. [[K7 s. 1384]]')}
<ul><li><b>Leve, 25–35 mmHg.</b> No se describe un aumento de la mortalidad del trasplante; si el GC aumenta de forma marcada con la reperfusión del nuevo injerto, la recuperación temprana puede ser difícil. [[K7 s. 1384]]</li>
<li><b>Moderada, >35 y <45 mmHg; grave, >45 mmHg.</b> En ambos grupos la mortalidad del trasplante es notable y el riesgo aumenta especialmente cuando la PAPm es >35 mmHg. [[K7 s. 1383–1384]]</li>
<li><b>Ventrículo derecho.</b> Durante y después del trasplante, lo determinante es que el ventrículo derecho mantenga su función mientras aumentan el GC, el volumen y la resistencia pulmonar. [[K7 s. 1384]] La sobrecarga puede conducir a insuficiencia cardiaca derecha y a congestión hepática, y la congestión en el injerto trasplantado, a pérdida del injerto y a la muerte. [[K7 s. 1383–1384]] El ventrículo derecho debe evaluarse mediante ecocardiografía transesofágica (ETE). [[K7 s. 1384]]</li></ul>
<p>El papel del trasplante en el tratamiento de la HPoP no está establecido; el resultado es mejor en quienes responden al vasodilatador. [[K7 s. 1384]] En algunos pacientes la presión mejora rápidamente, otros requieren vasodilatadores durante meses o años y en otros la HPoP evoluciona hacia la insuficiencia del ventrículo derecho. [[K7 s. 1384]] El desarrollo de hipertensión pulmonar tras el trasplante en algunos pacientes con SHP sugiere que ambas patologías pueden coexistir. [[K7 s. 1384]]</p>
<div class="note plain"><b>Nota del Atlas.</b> El libro da, para el diagnóstico de HPoP, una PAPm &gt;25 mmHg y una RVP &gt;240 dyn·s·cm⁻⁵; en la definición ESC/ERS de 2022 los umbrales son PAPm &gt;20 mmHg, PCP ≤15 mmHg y RVP &gt;2 unidades de Wood (≈160 dyn·s·cm⁻⁵). Para el riesgo del trasplante se siguen utilizando los umbrales de 35 y 45 mmHg.</div></section>

<section class="wrap blk ders-sec" id="kl13b-asit"><h2>¿Cómo afecta un abdomen tenso a la respiración?</h2>
<p class="intro">La ascitis empuja el diafragma hacia arriba, reduce en especial la capacidad residual funcional y predispone a la atelectasia. [[K7 s. 1384]]</p>
${sekil('asit','De la ascitis a la base pulmonar','La ascitis masiva produce un defecto ventilatorio restrictivo y aumenta el trabajo respiratorio. [[K7 s. 1384]]')}
<p>El intercambio gaseoso también puede alterarse: el cortocircuito absoluto se debe al aumento de las conexiones arteriovenosas pulmonares y el relativo, del desajuste ventilación/perfusión. [[K7 s. 1384]] El cortocircuito de derecha a izquierda puede llegar al 40% del gasto cardiaco y la hipoxemia es frecuente. [[K7 s. 1384]] La hiperventilación es habitual y causa alcalosis respiratoria primaria; los derrames pleurales grandes también son frecuentes. [[K7 s. 1384]]</p>
<p>En la exploración puede no advertirse la atelectasia, el derrame o la hipoxemia; por ello son útiles la radiografía de tórax y la gasometría arterial preoperatorias. [[K7 s. 1385]] En la ascitis masiva que compromete la respiración, la paracentesis exige cautela: la extracción excesiva de líquido puede provocar un colapso circulatorio. [[K7 s. 1385]]</p></section>

<section class="wrap blk ders-sec" id="kl13b-diurez"><h2>Proteger el riñón mientras se reduce la ascitis</h2>
<p class="intro">El exceso de líquido en el abdomen no indica que la perfusión renal sea suficiente; en la cirrosis con ascitis disminuye el flujo renal, aumenta la reabsorción de sodio y se altera el aclaramiento de agua libre. [[K7 s. 1385]]</p>
${sekil('diurez','¿Qué hallazgo cambia el objetivo de la diuresis?','El límite de pérdida de peso diaria varía según la ascitis se acompañe o no de edema periférico. [[K7 s. 1386]]')}
<h3>¿Por qué se acumula líquido en la cavidad peritoneal?</h3>
<ol><li>La hipertensión portal aumenta la presión hidrostática y favorece la trasudación de líquido del intestino a la cavidad peritoneal. [[K7 s. 1385]]</li>
<li>La hipoalbuminemia reduce la presión oncótica del plasma y favorece el paso del líquido fuera del vaso. [[K7 s. 1385]]</li>
<li>Se alteran la forma y la permeabilidad de los canales linfáticos del hígado; la linfa, rica en proteínas, rezuma por la superficie serosa. [[K7 s. 1385]]</li>
<li>El riñón retiene sodio y agua con intensidad; aumenta la reabsorción de sodio tanto proximal como distal. [[K7 s. 1385]]</li></ol>
<p>La hemodinámica intrarrenal cambia; el aumento de catecolaminas refleja probablemente un incremento de la actividad simpática eferente. [[K7 s. 1385]] La renina y la angiotensina II aumentan y disminuye la sensibilidad al péptido natriurético auricular circulante. [[K7 s. 1385]] La hiponatremia suele ser dilucional; la hipopotasemia refleja una pérdida urinaria excesiva de potasio por hiperaldosteronismo secundario o por el uso de diuréticos. [[K7 s. 1385]] La hipernatremia, la hipocalcemia, la hipomagnesemia, la hipoalbuminemia y la hipoglucemia también figuran entre los hallazgos metabólicos. [[K7 s. 1378]]</p>
<h3>Reconozca el síndrome hepatorrenal</h3>
${sekil('bobrek','¿Cómo progresa la oliguria?','El síndrome hepatorrenal es la forma más grave de la alteración de la perfusión renal y del equilibrio de líquidos en la cirrosis. [[K7 s. 1385]]')}
<p>En esta alteración funcional del riñón, que puede seguir a una hemorragia digestiva, una diuresis agresiva, una sepsis o una cirugía mayor, aumenta la vasoconstricción renal; esta puede ser una respuesta a la vasodilatación esplácnica. [[K7 s. 1385]] Desciende la filtración glomerular, progresa la oliguria con intensa retención de sodio y se desarrollan azoemia y ascitis refractaria. [[K7 s. 1385]] La mortalidad es muy alta y el tratamiento de soporte suele fracasar si no se realiza un trasplante hepático. [[K7 s. 1385]]</p>
<ul><li><b>Orden de los diuréticos.</b> Reduzca la ascitis y el edema en pocos días; evite una diuresis preoperatoria excesiva y corrija el déficit intravascular agudo con coloide. [[K7 s. 1386]] Si el reposo en cama, la restricción de sal (&lt;2 g de NaCl/día) y la espironolactona no bastan, se pasa a un diurético de asa. [[K7 s. 1386]]</li>
<li><b>Soporte médico.</b> A la infusión de albúmina pueden añadirse vasoconstrictores como la vasopresina, la midodrina o la noradrenalina; el libro cita también la terlipresina, análogo de la vasopresina, como opción posible. [[K7 s. 1386]] Si la alteración renal prolongada termina en una necrosis tubular aguda, puede ser necesario un trasplante hepatorrenal. [[K7 s. 1386]]</li></ul></section>

<section class="wrap blk ders-sec" id="kl13b-beyin"><h2>Ante un cambio del nivel de conciencia, busque primero el desencadenante</h2>
<p class="intro">El grado de encefalopatía hepática parece relacionarse tanto con el daño de los hepatocitos como con el grado en que la sangre portal elude el hígado y pasa a la circulación sistémica. [[K7 s. 1386]]</p>
${sekil('beyin','Nitrógeno de origen intestinal y opciones terapéuticas','En el tratamiento preoperatorio se corrige el desencadenante y se reduce la absorción intestinal de amoníaco. [[K7 s. 1386–1387]]')}
<p>Se responsabiliza a la acumulación de sustancias de origen intestinal que normalmente se metabolizan en el hígado; el amoníaco y los ácidos grasos de cadena corta se cuentan entre las neurotoxinas que se acumulan. [[K7 s. 1386]] El cambio del estado mental puede acompañarse de asterixis fluctuante, hiperreflexia o respuesta plantar extensora. [[K7 s. 1386]] En el EEG pueden verse ondas lentas simétricas de alto voltaje y en algunos pacientes aumenta la presión intracraneal. [[K7 s. 1386]]</p>
<ul><li><b>Carga de nitrógeno.</b> Pregunte por la hemorragia digestiva y por el aumento de la ingesta dietética de proteínas. [[K7 s. 1386]]</li>
<li><b>Causas metabólicas y sistémicas.</b> La alcalosis hipopotasémica por vómitos o diuresis, la infección y el empeoramiento de la función hepática pueden desencadenar encefalopatía. [[K7 s. 1386]]</li>
<li><b>Fármacos.</b> Los depresores del sistema nervioso central pueden ser desencadenantes; deben evitarse los sedantes, en especial las benzodiacepinas, porque pueden precipitar un coma hepático. [[K7 s. 1386–1387]] La encefalopatía debe tratarse eficazmente antes de la cirugía. [[K7 s. 1386]]</li></ul>
<div class="note plain"><b>Nota del Atlas.</b> El libro presenta la neomicina como alternativa a la lactulosa; en las guías actuales de la AASLD/EASL, el fármaco que se añade a la lactulosa es la rifaximina. La neomicina se usa ya raramente por su oto- y nefrotoxicidad.</div></section>
<section class="wrap blk ders-sec" id="kl13b-induksiyon"><h2>Vía aérea y elección del anestésico</h2>
<p class="intro">Como el flujo venoso portal está reducido, el hígado cirrótico depende del flujo de la arteria hepática; es importante preservar la perfusión y evitar los agentes que puedan afectar negativamente a la función hepática. [[K7 s. 1387]]</p>
${sekil('induksiyon','Elija la técnica según la situación clínica','La hemorragia activa y el estado hemodinámico modifican el plan de inducción. [[K7 s. 1387–1388]]')}
<p>Si hay náuseas, vómitos, hemorragia digestiva alta o distensión abdominal por ascitis masiva, la inducción se planifica con especial cuidado. [[K7 s. 1387–1388]] El libro señala que en estas condiciones tras la preoxigenación se realizan con frecuencia la inducción de secuencia rápida con presión cricoidea y la intubación. [[K7 s. 1388]] En la cirrosis postnecrótica por hepatitis B o C, los portadores pueden ser contagiosos; las precauciones universales frente al contacto con sangre y líquidos corporales se aplican en todos los pacientes. [[K7 s. 1387]]</p>
<h3>Piense por separado en la carga y en el mantenimiento</h3>
<p>La respuesta anestésica es impredecible, porque cambian la sensibilidad del sistema nervioso central, el volumen de distribución, la unión a proteínas, el metabolismo y la eliminación. [[K7 s. 1387]]</p>
<ul><li><b>Bloqueantes neuromusculares.</b> El compartimento extracelular expandido aumenta el volumen de distribución de los fármacos muy ionizados; la aparente resistencia puede requerir una dosis de carga mayor. [[K7 s. 1387]] En cambio, las dosis de mantenimiento de rocuronio y vecuronio, que dependen de la eliminación hepática, deben ser menores de lo normal. [[K7 s. 1387]]</li>
<li><b>Agentes alternativos.</b> Puede preferirse el cisatracurio, que no depende del metabolismo hepático. [[K7 s. 1387]] Un nivel bajo de pseudocolinesterasa puede prolongar el efecto de la succinilcolina, aunque rara vez tiene importancia clínica. [[K7 s. 1387]]</li>
<li><b>Opioides.</b> Añadir un opioide reduce la dosis necesaria del agente volátil; la semivida del opioide, a menudo marcadamente prolongada, puede causar depresión respiratoria postoperatoria. [[K7 s. 1387]]</li></ul>
<p><a href="#/dersler/fizyoloji/65">Repase la irrigación del hígado</a></p></section>

<section class="wrap blk ders-sec" id="kl13b-izlem"><h2>Monitorización intraoperatoria y reposición de volumen</h2>
<p class="intro">En la mayoría de los pacientes se restringe el sodio antes de la cirugía; durante la operación, la prioridad es preservar el volumen intravascular y la diuresis. [[K7 s. 1388]]</p>
${sekil('izlem','De la monitorización a la intervención según los hallazgos','Durante la fluidoterapia se vigilan conjuntamente el intercambio gaseoso, la circulación y la respuesta renal. [[K7 s. 1388–1389]]')}
<ul><li><b>Oxigenación y equilibrio ácido–base.</b> Añada la gasometría arterial a la pulsioximetría para valorar el estado ácido–base. [[K7 s. 1388]] Durante la infusión de vasopresina, vigile la isquemia miocárdica por vasoconstricción coronaria. [[K7 s. 1388]]</li>
<li><b>Hemodinámica.</b> Como la inestabilidad por hemorragia y manipulación quirúrgica es frecuente, suele emplearse la monitorización continua de la presión intraarterial. [[K7 s. 1388]] Es difícil valorar la volemia; debe considerarse el manejo hemodinámico y la fluidoterapia guiados por objetivos con Doppler esofágico, análisis de la onda arterial, índice de variabilidad pletismográfica (IVP) o ETE. [[K7 s. 1388]] Este enfoque puede ayudar a prevenir la lesión renal aguda. [[K7 s. 1388]]</li>
<li><b>Perfusión.</b> Vigile estrechamente la diuresis; si se requiere soporte vasopresor, las infusiones de noradrenalina y vasopresina suelen ser útiles. [[K7 s. 1388]]</li></ul>
<h3>Distinga la hemorragia del desplazamiento de líquidos</h3>
<p>En la cirugía abdominal, la plétora venosa por hipertensión portal, las varices, la liberación de adherencias de operaciones previas y la coagulopatía aumentan la pérdida de sangre. [[K7 s. 1388]] La evacuación de la ascitis y la prolongación de la cirugía producen grandes desplazamientos de líquidos. [[K7 s. 1388–1389]] La reposición intravenosa debe cubrir ambas pérdidas. [[K7 s. 1388–1389]]</p>
<p>Para limitar la carga de sodio y aumentar la presión oncótica del plasma, puede preferirse un tratamiento con coloides a base de albúmina. [[K7 s. 1388]] Como la albúmina sérica es baja, el exceso de cristaloides puede producir edema generalizado y, en ese caso, suelen preferirse los coloides. [[K7 s. 1389]]</p>
<p>La mayoría de los pacientes están anémicos y coagulopáticos antes de la cirugía. [[K7 s. 1389]] El citrato, anticoagulante de los hematíes almacenados, fija el calcio plasmático; como el metabolismo en el hígado cirrótico es lento, la transfusión puede causar hipocalcemia y puede requerirse calcio intravenoso. [[K7 s. 1389]]</p></section>

<section class="wrap blk ders-sec" id="kl13b-p1"><h2>Part I · Verdadero/falso múltiple</h2>
<p>Valore cada afirmación por separado.</p>
<div class="viz"><div data-viz="mtf" data-q="kl13b-1"></div></div>
<div class="viz"><div data-viz="mtf" data-q="kl13b-2"></div></div>
<div class="viz"><div data-viz="mtf" data-q="kl13b-3"></div></div></section>
<section class="wrap blk ders-sec" id="kl13b-p2"><h2>Part II · SOE 3 · Anestesia clínica</h2>
<div class="card soe-soru"><h3>Apertura del caso · Endoscopia urgente</h3><p>Está evaluando a un paciente cirrótico que va a someterse a endoscopia por una hemorragia activa por varices; en este cuadro el libro llama la atención sobre la hipovolemia, la hipotensión, la encefalopatía y un estómago lleno de sangre. [[K7 s. 1378–1379]] ¿A qué peligros da prioridad en los primeros minutos y cómo combina su plan de vía aérea y de circulación?</p></div>
<h3>Esquema de respuesta</h3><ol class="iskelet">
<li>Compense la pérdida de sangre con líquidos y hemoderivados, valore la conciencia y la colaboración y tenga en cuenta el estómago lleno. [[K7 s. 1379]]</li>
<li>Planifique la preoxigenación; si hay hemorragia activa o inestabilidad, sopese la intubación con el paciente despierto y la inducción de secuencia rápida. [[K7 s. 1388]]</li>
<li>Preserve la perfusión de la arteria hepática y considere la monitorización continua de la presión arterial durante la hemorragia y la manipulación. [[K7 s. 1387–1388]]</li>
<li>Indique el foco hemorrágico identificado por endoscopia y las opciones de tratamiento; explique que, si la hemorragia continúa o recidiva, puede ser necesaria una cirugía urgente. [[K7 s. 1378–1379]]</li>
<li>Explique que el aumento de la carga de nitrógeno puede agravar la encefalopatía. Destaque la importancia de la diuresis y del calcio durante la transfusión. [[K7 s. 1378]] [[K7 s. 1388–1389]]</li></ol>
<div class="note"><b>Dibuje/Explique.</b> Trace dos flechas desde la hemorragia por varices: una hacia la pérdida aguda de volumen y otra hacia el nitrógeno absorbido de la sangre digerida y la encefalopatía. [[K7 s. 1378–1379]] Justifique su primera actuación en cada rama.</div>
<div class="note plain"><b>Posibles preguntas adicionales.</b> ¿Cómo puede el TIPS afectar a la encefalopatía mientras reduce el riesgo de hemorragia? [[K7 s. 1379]] ¿Con qué hallazgo consideraría administrar plaquetas inmediatamente antes de la cirugía? [[K7 s. 1380]] ¿Por qué se vigilan conjuntamente la diuresis y el volumen intravascular al evacuar la ascitis? [[K7 s. 1388–1389]]</div></section>
<section class="wrap blk ders-sec" id="kl13b-ozet"><h2>Resumen</h2><ul class="ozet">
<li>La hipertensión portal predispone a la hemorragia por varices; la sangre degradada en el intestino puede desencadenar encefalopatía. [[K7 s. 1376]] [[K7 s. 1378]]</li>
<li>En el SHP, la oxigenación y el cortocircuito intrapulmonar, y en la HPoP, la resistencia pulmonar y la función del ventrículo derecho, orientan la evaluación. [[K7 s. 1382–1384]]</li>
<li>En el paciente con ascitis, la diuresis preoperatoria se induce de forma gradual; durante la cirugía, el volumen intravascular y la diuresis son la prioridad. [[K7 s. 1386]] [[K7 s. 1388]]</li>
<li>Planifique la inducción según la hemorragia y el estómago lleno, preserve la perfusión de la arteria hepática y tenga en cuenta el efecto prolongado de los fármacos. [[K7 s. 1387–1388]]</li></ul>
<div data-viz="tamam" data-modul="klinik" data-bolum="13b"></div>
<nav class="ders-gec" aria-label="Entre lecciones"><a href="#/dersler/klinik/13a">← Coagulación en la hepatopatía y hepatitis aguda/crónica</a><a href="#/dersler/klinik/13c">Siguiente: Resección hepática y trasplante hepático →</a></nav></section>`,
  };
})();
