VERI.sorular = VERI.sorular || {};
(function () {
  'use strict';

  const K8 = (s) => `[[K8 C2 s. ${s}]]`;
  const sekil = (id, baslik, alt = '') =>
    `<div class="viz"><div class="viz-head"><h3>${baslik}</h3></div><div data-viz="yb07b_${id}"></div><p class="viz-cap" aria-live="polite"></p>${alt ? `<p class="viz-foot">${alt}</p>` : ''}</div>`;
  const tablo = (bas, satir) =>
    `<div class="tbl-wrap"><table class="tbl"><thead><tr>${bas.map((b) => `<th scope="col">${b}</th>`).join('')}</tr></thead><tbody>${satir.map((r) => `<tr>${r.map((c) => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;

  const NAV = [
    ['sak', 'HSA y resangrado'],
    ['hidro', 'Hidrocefalia aguda'],
    ['kalp', 'Complicaciones neurogénicas cardiacas y pulmonares'],
    ['gsi', 'Isquemia cerebral tardía'],
    ['na', 'Hiponatremia'],
    ['inme', 'Ictus isquémico'],
    ['isk', 'Hemorragia intracerebral'],
    ['status', 'Estado epiléptico'],
    ['gbs', 'Guillain–Barré'],
    ['mg', 'Crisis miasténica'],
    ['ssse', 'Meningitis y encefalitis'],
    ['postop', 'Tras la craneotomía'],
    ['bo', 'Muerte encefálica'],
    ['etik', 'Ética y vía de donación'],
    ['p1', 'Part I'],
    ['p2', 'Part II'],
    ['ozet', 'Resumen']
  ];

  SAYFALAR['dersler/yogun/07b'] = {
    grup: 'dersler',
    eyebrow: 'Cuidados intensivos · Capítulo 7 · Lección 07b · suplemento de Miller',
    baslik: 'HSA/vasoespasmo, hemorragia intracerebral, estado epiléptico, SGB y crisis miasténica, infecciones del SNC y principios diagnósticos y éticos de la muerte encefálica',
    lede: `La pregunta común de las urgencias neurológicas es esta: ¿qué complicación puede aparecer, cuándo y a partir de qué umbral se interviene? La lección sigue ese orden, de la hemorragia subaracnoidea a la muerte encefálica. ${K8('1123–1131')}`,
    html: `
<nav class="wrap ders-nav" aria-label="En esta lección">${NAV.map(([id, ad], i) => `<button type="button" data-scroll="yb07b-${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="yb07b-sak">
  <h2>Hemorragia subaracnoidea: primero, evitar el resangrado</h2>
  <p class="intro">La hemorragia subaracnoidea (HSA) trae un peligro distinto cada día. El peligro de las primeras 24 h es el resangrado, que aumenta la mortalidad hasta un 70%. ${K8(1123)}</p>
  ${sekil('zaman', 'Cronología de la HSA: ¿qué esperamos cada día?', `La altura de las curvas indica el riesgo de forma cualitativa; los días y los porcentajes proceden del libro. ${K8('1123–1124')}`)}
  <p>El 80–90% de los ictus son isquémicos y el 10–20%, hemorrágicos. En el ictus hemorrágico el ingreso en cuidados intensivos es el más largo y la morbilidad y la mortalidad son las más altas. La HSA representa menos del 5% de los ictus y en la mayoría de los casos es de origen aneurismático. ${K8(1123)}</p>
  ${tablo(['HSA aneurismática', 'Información'], [
    ['Incidencia anual (por 100.000 personas)', `China 2; Centroamérica y Sudamérica 4,2; EE. UU. 8–15; Finlandia y Japón 19–23 ${K8(1123)}`],
    ['¿En quién?', `1,24 veces más en mujeres; más alta en personas negras e hispanas que en blancas. La mayoría tiene 40–60 años, con una media de 55 ${K8(1123)}`],
    ['Factores de riesgo', `Tabaco, hipertensión, consumo excesivo de alcohol, simpaticomiméticos, antecedentes familiares y personales de HSA ${K8(1123)}`],
    ['Muerte', `10–15% antes de llegar al hospital; 25% en las primeras 48 h. La causa principal es la primera hemorragia y, después, el resangrado. La letalidad baja del 50% al 33% ${K8(1123)}`]
  ])}
  <p>Los dos factores que mejor determinan el desenlace son el cuadro neurológico y la cantidad de sangre. Un grado alto de Hunt–Hess y de la Federación Mundial de Sociedades de Neurocirugía (WFNS) se asocia a mal pronóstico; las escalas y las tablas de Fisher están en la <a href="#/dersler/yogun/07a">Lección 07a</a>. ${K8(1123)}</p>
  <p>El <strong>daño cerebral precoz</strong> se desarrolla en las primeras 72 h: isquemia global transitoria, presión intracraneal (PIC) elevada y toxicidad de la sangre. Los cambios del flujo sanguíneo cerebral y de la microcirculación, el edema y la respuesta simpática pueden causar complicaciones neurológicas y sistémicas. La presión arterial y la oxigenación son críticas en este periodo; el paciente se vigila en cuidados intensivos neurológicos, en un centro con el mayor volumen posible de casos de HSA. ${K8(1123)}</p>
  <h3>Asegurar el aneurisma</h3>
  ${sekil('anevrizma', '¿Cómo cierran el aneurisma el clip y la espiral?', K8(1123))}
  <ul>
    <li><strong>Riesgo de resangrado:</strong> 4–15% en las primeras 24 h; 1–2% al día en las 2–4 semanas siguientes; 2–4% al año pasados los primeros 6 meses. ${K8(1123)}</li>
    <li><strong>Tiempo:</strong> el aneurisma roto se cierra lo antes posible, idealmente en las primeras 24 h. Sea cual sea el método elegido, no debe haber demora. ${K8(1123)}</li>
    <li><strong>Método:</strong> si la localización, el tamaño y la morfología lo permiten, la primera opción es la embolización endovascular con espirales. Algunos aneurismas se prestan mejor al clipaje. ${K8(1123)}</li>
    <li><strong>Si la demora es inevitable:</strong> el K8 recomienda un tratamiento de menos de 72 h con ácido aminocaproico o ácido tranexámico. ${K8(1123)}</li>
    <li><strong>Hasta el cierre:</strong> el Cuadro 84.3 aconseja mantener la presión sistólica por debajo de 140 mmHg; puede considerarse la profilaxis de las convulsiones. ${K8('1123–1124')}</li>
  </ul>
  <div class="note plain"><b>Nota del Atlas.</b> El libro recomienda un tratamiento breve con un antifibrinolítico en caso de demora; la guía AHA/ASA 2023 no aconseja su uso sistemático porque no mejora el resultado funcional. ${K8(1123)}</div>
  <p>Manejo anestésico: <a href="#/dersler/klinik/08b">aneurisma intracraneal</a>.</p>
</section>

<section class="wrap blk ders-sec" id="yb07b-hidro">
  <h2>Hidrocefalia aguda: la vía del LCR se obstruye o la absorción falla</h2>
  <p class="intro">Tras una HSA, el 25–30% de los pacientes desarrolla hidrocefalia aguda. Una ventriculostomía urgente puede salvar la vida. ${K8(1123)}</p>
  ${sekil('hidro', '¿Dónde obstruye la sangre el flujo del LCR?', `Esquemático. ${K8(1123)}`)}
  <ul>
    <li><strong>Clínica:</strong> deterioro que progresa a estupor y coma; de forma más insidiosa, parálisis de la mirada, alteración pupilar y enlentecimiento cognitivo. ${K8(1123)}</li>
    <li><strong>Diagnóstico:</strong> los ventrículos dilatados en la TC abren el camino al drenaje precoz. ${K8(1123)}</li>
    <li><strong>¿Cuándo se retira el drenaje?</strong> Cuando ya no hace falta drenar al exterior y la PIC es estable. ${K8(1123)}</li>
    <li><strong>Fase tardía:</strong> en algunos pacientes la hidrocefalia aparece a los 3–21 días. El 20% necesita una derivación ventriculoperitoneal por hidrocefalia crónica. ${K8(1123)}</li>
  </ul>
</section>

<section class="wrap blk ders-sec" id="yb07b-kalp">
  <h2>Tormenta simpática: miocardio aturdido y edema pulmonar</h2>
  <p class="intro">En la HSA el corazón y el pulmón se alteran incluso sin enfermedad coronaria. Se atribuye al aumento de catecolaminas y del tono simpático. ${K8(1123)}</p>
  ${sekil('kalp', 'ECG en la HSA: ¿qué muestra el trazado y cuál es el siguiente paso?', `Las formas de onda son esquemáticas. ${K8('1123–1124')}`)}
  <ul>
    <li><strong>ECG:</strong> taquicardia sinusal, onda T picuda o negativa, QT prolongado, descenso o elevación del ST. Estos cambios son frecuentes y transitorios, pero no parecen predecir el desenlace. ${K8(1123)}</li>
    <li><strong>Troponina:</strong> se eleva en alrededor del 30% de los pacientes. Se asocia a un mayor volumen de sangrado, fluctuaciones hemodinámicas y mal pronóstico; en un paciente aterosclerótico puede indicar isquemia real. ${K8(1124)}</li>
    <li><strong>Miocardio aturdido neurogénico:</strong> se han descrito alteraciones ecocardiográficas hasta en un 8% de los pacientes. En pacientes con HSA de alto grado puede causar hipoxemia súbita y shock cardiogénico, que pueden acompañarse de edema pulmonar. La contractilidad puede disminuir de forma marcada, pero el cuadro es reversible. ${K8(1123)}</li>
    <li><strong>Aspecto:</strong> se parece al <a href="#/dersler/klinik/35b">takotsubo</a>. En algunos genotipos de adrenorreceptores aumenta la sensibilidad a las catecolaminas. El riesgo de lesión cardiaca y de disfunción es 3–4,8 veces mayor. ${K8('1123–1124')}</li>
    <li><strong>Pulmón:</strong> en alrededor del 17% se desarrolla una disfunción grave, incluido el SDRA; se asocia a mal pronóstico neurológico. En el edema pulmonar neurogénico aumenta la permeabilidad vascular; en el paciente ventilado también es frecuente la infección. ${K8(1124)}</li>
  </ul>
  <h3>Estrategia cardiovascular</h3>
  <p>La insuficiencia cardiaca limita el tratamiento tanto de la isquemia tardía como de la PIC elevada. Lista del Cuadro 84.3 del libro: ${K8(1124)}</p>
  ${tablo(['Situación', 'Qué hacer'], [
    ['Todo paciente', `Presión sistólica &lt;140 mmHg mientras el aneurisma esté abierto; euvolemia (la hipervolemia profiláctica no tiene cabida); nimodipino ${K8(1124)}`],
    ['Aneurisma cerrado', `Reajuste los objetivos de presión arterial y de gasto cardiaco ${K8(1124)}`],
    ['QTc largo o ST alterado', `Mida la troponina; si está elevada, ecocardiografía ${K8(1124)}`],
    ['Inestabilidad hemodinámica o sospecha de insuficiencia cardiaca', `Ecocardiografía; monitorización del gasto cardiaco; elija el vasopresor según el GC y la presión ${K8(1124)}`],
    ['Aneurisma en un paciente inestable', `Considere cerrarlo con el método más práctico ${K8(1124)}`],
    ['Alteración aislada de la motilidad parietal + troponina en ascenso', `Cateterismo coronario solo en este caso; si es posible, embolice antes el aneurisma con espirales ${K8(1124)}`],
    ['Isquemia cerebral tardía', `En el Cuadro 84.3, euvolemia o hipervolemia leve; en el texto principal, euvolemia, vasopresor y monitorización del GC; titulación según el objetivo de perfusión ${K8(1124)}`],
    ['Transfusión', `En el Cuadro 84.3 el objetivo de hematocrito es &gt;25% ${K8(1124)}`]
  ])}
</section>

<section class="wrap blk ders-sec" id="yb07b-gsi">
  <h2>Isquemia cerebral tardía: más que vasoespasmo</h2>
  <p class="intro">La isquemia cerebral tardía (ICT) es una de las complicaciones más graves de la HSA. El vasoespasmo es una de sus causas, pero no la única. ${K8(1124)}</p>
  <p>En alrededor de un tercio de los pacientes los síntomas empiezan entre los días 3 y 5. La frecuencia alcanza su pico entre los días 5 y 7 y disminuye a las 2–4 semanas. El vasoespasmo angiográfico aparece en el 70%, pero solo el 30–40% de los pacientes presenta síntomas. En algunos pacientes con ICT no hay vasoespasmo alguno. ${K8(1124)}</p>
  <p>Otros mecanismos investigados: alteración de la microcirculación, microtrombosis, despolarización cortical propagada y neuroinflamación. ${K8(1124)}</p>
  ${sekil('damar', 'Vasoespasmo refractario: ¿balón o fármaco?', `Los calibres de los vasos son esquemáticos. ${K8(1124)}`)}
  <p><strong>Predicción y vigilancia.</strong> Cuanta más sangre, mayor es el riesgo. En la práctica se usa sobre todo la escala de Fisher modificada. Otras escalas radiológicas son la puntuación total de Hijdra y la escala de Fisher; el vasoespasmo es más frecuente en el grado 4. La vigilancia se hace con exploración seriada, Doppler transcraneal, TC de perfusión y angiografía. ${K8(1124)}</p>
  <ul>
    <li><strong>Nimodipino a todos:</strong> lo antes posible tras el diagnóstico, durante 21 días. No modifica de forma marcada el vasoespasmo angiográfico y reduce moderadamente el déficit isquémico. Según el K8, la única evidencia de nivel I procedente de ensayos aleatorizados en la HSA corresponde al nimodipino. Su farmacología: <a href="#/dersler/farmakoloji/16b">16b</a>. ${K8(1124)}</li>
    <li><strong>Cuando aparece la ICT:</strong> en euvolemia, eleve la presión arterial con un vasopresor. ${K8(1124)}</li>
    <li><strong>Se abandonó la triple H:</strong> ya no se recomienda combinar hipertensión, hipervolemia y hemodilución. La evidencia a favor es escasa y puede causar daño. ${K8(1124)}</li>
    <li><strong>Transfusión:</strong> su uso para aumentar el aporte de oxígeno es discutido; se sopesa frente a sus riesgos. ${K8(1124)}</li>
    <li><strong>Antagonistas de la endotelina y estatinas:</strong> en los estudios redujeron el vasoespasmo, sin cambiar el resultado clínico. ${K8(1124)}</li>
    <li><strong>Si es refractario al fármaco, tratamiento endovascular:</strong> la angioplastia con balón es eficaz en las arterias grandes. La nicardipina o el verapamilo intraarteriales pueden llegar a los vasos pequeños, pero su efecto dura menos de 24 h. ${K8(1124)}</li>
  </ul>
</section>

<section class="wrap blk ders-sec" id="yb07b-na">
  <h2>En la hiponatremia, valore primero el volumen</h2>
  <p class="intro">El 30–40% de los pacientes con HSA presenta hiponatremia. En el síndrome de pérdida de sal cerebral (SPSC) el volumen suele estar disminuido. Con volumen normal hay que distinguir el síndrome de secreción inadecuada de hormona antidiurética (SIADH) del SPSC compensado. ${K8('1124–1125')}</p>
  ${sekil('na', 'Valore la volemia y luego la orina', `Vía de decisión de la Figura 84.7; el libro no da unidades para el sodio ni la osmolalidad urinarios. ${K8(1125)}`)}
  ${tablo(['', 'SPSC', 'SIADH'], [
    ['Mecanismo', 'El sodio se elimina en alta concentración; la diuresis persiste pese a la hipovolemia y la hiponatremia', `La liberación de ADH es inadecuada ${K8('1124–1125')}`],
    ['Tratamiento', 'Sodio y volumen con suero salino isotónico o hipertónico; si la diuresis altera el equilibrio, considere fludrocortisona', `El K8 menciona la restricción de líquidos. En la HSA el objetivo es la euvolemia ${K8('1124–1125')}`]
  ])}
  <div class="note plain"><b>Nota del Atlas.</b> La traducción del libro, en la frase sobre la restricción de líquidos, describe al paciente como «con SPSC e hipervolémico»; lo correcto es SIADH. En la HSA evite la restricción automática de líquidos: la hipovolemia puede aumentar el riesgo de ICT. ${K8(1125)}</div>
  <p>La hiponatremia que aparece antes de la ICT, en especial, puede empeorar el resultado. ${K8(1124)} Enfoque general y velocidad de corrección: <a href="#/dersler/yogun/01b">hiponatremia</a>.</p>
</section>

<section class="wrap blk ders-sec" id="yb07b-inme">
  <h2>Ictus isquémico agudo: abrir el vaso, proteger la penumbra</h2>
  <p class="intro">La penumbra es el tejido que, con la circulación colateral y el flujo residual, puede sobrevivir un tiempo más. El objetivo es abrir el vaso antes de que se establezca el infarto y proteger el tejido en riesgo. ${K8(1125)}</p>
  ${sekil('penumbra', 'Cómo cambia la penumbra con las horas', `Las zonas de tejido son esquemáticas. El final del gráfico no es un límite superior para el tratamiento. ${K8(1125)}`)}
  <p>Según los datos que recoge el K8, el ictus es la segunda causa de muerte en el mundo y la quinta en EE. UU.; supone alrededor del 12% de las muertes en el mundo. La carga es mayor en los países de renta baja. ${K8(1125)}</p>
  <ul>
    <li><strong>Trombólisis intravenosa:</strong> en el paciente adecuado, en las primeras 4,5 h. ${K8(1125)}</li>
    <li><strong>Trombectomía:</strong> en la oclusión de un vaso grande, en las primeras 6 h. En el paciente seleccionado mediante imagen de perfusión también es eficaz en horas más tardías; en la oclusión vertebrobasilar la ventana puede ser más larga. ${K8(1125)}</li>
  </ul>
  <h3>Presión arterial</h3>
  ${sekil('kb', 'Misma presión, distinta decisión', `La onda y los cambios del tejido son esquemáticos. ${K8(1125)}`)}
  <ul>
    <li><strong>La presión alta</strong> no se reduce de forma agresiva en la fase aguda; disminuiría la perfusión de la penumbra. ${K8(1125)}</li>
    <li><strong>Por encima de 220/120 mmHg:</strong> en determinadas situaciones clínicas se reduce con cautela un 15%. La encefalopatía hipertensiva, la disección aórtica y la insuficiencia aguda de órganos pueden requerir tratamiento urgente. ${K8(1125)}</li>
    <li><strong>Trombólisis:</strong> antes, ≤185/110 mmHg; después, &lt;180/105 mmHg durante al menos 24 h. Tras la trombólisis intraarterial y la embolectomía los objetivos son similares. ${K8(1125)}</li>
    <li><strong>La hipotensión</strong> es rara y se trata de forma agresiva. Una presión basal inferior a 100/70 mmHg se asocia a deterioro y a mayor mortalidad. Busque hipovolemia, hemorragia, GC bajo, infarto de miocardio y arritmia. ${K8(1125)}</li>
  </ul>
  <h3>Corazón, vía aérea, complicaciones</h3>
  <p>La lesión de la ínsula derecha puede predisponer a cambios en el ECG y a arritmias mortales. La arritmia más frecuente es la fibrilación auricular. Se recomienda monitorización cardiaca durante las primeras 24 h; si hay signos de insuficiencia cardiaca, se amplía la monitorización cardiaca. ${K8(1125)}</p>
  <p>En el estupor o el coma, valore la vía aérea y considere la intubación. Con afectación del tronco encefálico el riesgo de aspiración es mayor. Aunque la intubación se asocia a mal pronóstico, es importante proteger de la hipoxia y de la neumonía por aspiración. Se corrigen la fiebre y la glucemia anormal. El edema, la transformación hemorrágica y la lesión por reperfusión se tratan de forma precoz. ${K8('1125–1126')}</p>
  <p>Si la exploración cambia, solicite una TC sin contraste urgente: ${K8(1126)}</p>
  ${tablo(['Complicación', '¿Cómo se presenta?', '¿Qué se hace?'], [
    ['Hemorragia por trombólisis', 'Nuevo deterioro en la exploración', `Crioprecipitado urgente ${K8(1126)}`],
    ['Alergia a alteplasa', 'Anafilaxia, angioedema (raro)', `Vigile tras la administración para reconocer pronto estas reacciones ${K8(1126)}`],
    ['Hemorragia retroperitoneal', 'Dolor en el hemiabdomen inferior tras la embolectomía', `Busque signos de hemorragia sistémica ${K8(1126)}`],
    ['Hiperperfusión cerebral', 'Tras la revascularización el flujo aumenta de golpe: cefalea, convulsión, confusión; si es grave, edema y hemorragia mortales. Raro', `Vigile y reduzca la presión ${K8(1126)}`],
    ['Edema cerebral', 'Aparece en los días 3–5 y disminuye en 2 semanas. El riesgo de edema grave suele ser bajo, pero es alto en el infarto que afecta a todo el territorio de la carótida distal o de la arteria cerebral media. La forma maligna puede causar herniación en 24 h y es la de mayor mortalidad', `Manitol, suero salino hipertónico, hiperventilación temporal ${K8(1126)}`],
    ['Infarto cerebeloso', 'Hidrocefalia aguda y compresión del tronco encefálico: rápida progresión al coma, insuficiencia respiratoria súbita', `Drenaje ventricular externo; la craniectomía suboccipital precoz puede salvar la vida ${K8(1126)}`]
  ])}
  <p>En el ictus de la circulación anterior la hemicraniectomía es discutida. En los resultados combinados de los ensayos aleatorizados europeos, su aplicación precoz redujo la mortalidad y mejoró el resultado de los supervivientes. Los centros de ictus certificados mejoran el resultado al protocolizar también el control de la glucemia, la profilaxis de la trombosis, la nutrición y la rehabilitación precoz. ${K8(1126)}</p>
</section>

<section class="wrap blk ders-sec" id="yb07b-isk">
  <h2>Hemorragia intracerebral: detener el hematoma antes de que crezca</h2>
  <p class="intro">En la hemorragia intracerebral (HIC, abreviada como ISK o ISH en la fuente turca) lo primero son la vía aérea y la circulación. ${K8('1126–1127')} A continuación se controla la presión arterial y se corrige rápidamente la coagulopatía; el objetivo es evitar el crecimiento del hematoma y el resangrado. La hipoxemia, la hipercapnia y el edema también causan daño secundario. ${K8(1126)}</p>
  ${sekil('hematom', 'El lugar de la hemorragia cambia la decisión', `El corte es esquemático. ${K8('1126–1127')}`)}
  <p>La incidencia global es de 24,6 por 100.000; la letalidad es alta sobre todo en los países de renta baja. En la hemorragia primaria (espontánea) se buscan hipertensión, tabaco, alcohol y drogas, fármacos antitrombóticos, coagulopatía y, sobre todo en la hemorragia lobar, angiopatía amiloide. Las causas secundarias son el aneurisma, la malformación vascular, la transformación de un ictus isquémico y el tumor. La angiografía por TC acota rápidamente el diagnóstico diferencial; puede necesitarse una angiografía para descartar aneurisma, malformación arteriovenosa o fístula dural. ${K8(1126)}</p>
  <ul>
    <li><strong>Presión arterial:</strong> en los estudios que recoge el K8, reducir la presión sistólica a 120–140 mmHg no mejoró el resultado frente a 140–160 mmHg. Esta comparación no es un objetivo terapéutico general. Ante la sospecha de aneurisma o malformación se limita la presión para evitar el resangrado. La monitorización de la PIC permite fijar un objetivo de presión de perfusión cerebral. ${K8(1126)}</li>
    <li><strong>Fosa posterior o mesencéfalo:</strong> se consideran la descompresión precoz y la ventriculostomía. Como los problemas de vía aérea y respiratorios son frecuentes, puede necesitarse intubación precoz. ${K8(1126)}</li>
    <li><strong>Seguimiento:</strong> exploración horaria con la escala de ictus del NIH y la GCS; nueva imagen si hay deterioro. En el paciente con tratamiento hiperosmolar, el volumen y el sodio son críticos. ${K8(1126)}</li>
    <li><strong>Pronóstico:</strong> puntuación de HIC para la mortalidad y puntuación FUNC para la independencia funcional. ${K8(1126)}</li>
  </ul>
  <h3>Revertir la coagulopatía</h3>
  <p>Entre las opciones que recoge el K8 también están los reversores específicos de los anticoagulantes orales de acción directa (ACOD). ${K8('1126–1127')}</p>
  ${tablo(['Fármaco del paciente', 'Opción', 'Nota'], [
    ['Antagonista de la vitamina K', 'Concentrado de complejo protrombínico (CCP)', `Corrigió el INR más rápido que el plasma fresco congelado; en el estudio el crecimiento del hematoma y la mortalidad fueron menores. No se observó diferencia en las complicaciones trombóticas. Se reducen la sobrecarga de volumen por el plasma y el riesgo de reacción transfusional. Precaución si hay antecedentes trombóticos ${K8(1126)}`],
    ['Dabigatrán', 'Idarucizumab', `Antídoto basado en un anticuerpo que se une al dabigatrán. En la hemorragia que amenaza la vida puede revertir su efecto con rapidez ${K8(1127)}`],
    ['Inhibidor del factor Xa', 'Andexanet alfa', `Estaba aprobado en EE. UU. cuando se publicó el K8. Este dato no refleja la situación regulatoria actual ${K8(1127)}`],
    ['Antiagregante', 'La transfusión de plaquetas es muy discutida', `En quienes no iban a ser operados, la transfusión en las primeras 6 h fue inútil; aumentaron la mortalidad y la discapacidad. Su uso antes de la cirugía no se ha estudiado bien ${K8(1127)}`]
  ])}
  <p>Farmacología de los antídotos: <a href="#/dersler/farmakoloji/24c">24c</a>.</p>
  <h3>Tratamientos sin eficacia demostrada y cirugía</h3>
  <ul>
    <li>El nimodipino no tiene un papel demostrado en la HIC y el corticoide no tiene indicación. ${K8(1127)}</li>
    <li>En el paciente que toma estatinas puede ser útil mantenerlas; no se ha demostrado el beneficio de iniciarlas en la fase aguda. El uso a largo plazo y el riesgo de resangrado son discutidos. La deferoxamina está en fase de investigación. ${K8(1127)}</li>
    <li>En los grandes estudios del K8 no se ha demostrado el beneficio de evacuar el hematoma de forma sistemática. La excepción es la <strong>hemorragia cerebelosa</strong>: si hay compresión del tronco encefálico, deterioro agudo o hidrocefalia obstructiva, la evacuación puede estar indicada. ${K8(1127)}</li>
    <li>El trombolítico intraventricular redujo la mortalidad sin cambiar el resultado funcional. ${K8(1127)}</li>
    <li>Se estudian la descompresión sin evacuación del hematoma, la cirugía mínimamente invasiva y endoscópica, y la aspiración con catéter con trombólisis. ${K8(1127)}</li>
  </ul>
</section>

<section class="wrap blk ders-sec" id="yb07b-status">
  <h2>Estado epiléptico: el tiempo corre</h2>
  <p class="intro">Es poco probable que una crisis de más de cinco minutos ceda por sí sola. Junto con la estabilización, ponga fin a la crisis con rapidez, identifique y trate la causa, y prevenga la recurrencia. ${K8(1127)}</p>
  ${sekil('status', 'El EEG y el tratamiento según pasan los minutos', `El EEG y la escala de tiempo son esquemáticos. El segundo escalón lo determina la persistencia de la crisis. ${K8(1127)}`)}
  <p>Definición del libro: crisis persistente o crisis que se repiten rápidamente sin recuperación entre ellas; más estrictamente, una crisis continua de al menos 30 min. La incidencia anual estimada es de 12,6 por 100.000; afecta a niños y adultos. ${K8(1127)}</p>
  <div class="note plain"><b>Nota del Atlas.</b> El libro da 30 min como definición; en la definición operativa actual, el límite para una crisis tónico-clónica generalizada es de 5 min. El tratamiento se inicia sin esperar 30 min. ${K8(1127)}</div>
  ${tablo(['Tiempo', 'Objetivo', 'Tratamiento'], [
    ['Primeros 5 min', 'Estabilización', `Evaluación neurológica rápida; vía aérea, respiración, circulación ${K8(1127)}`],
    ['5–10 min', 'Tratamiento urgente', `Midazolam, lorazepam o diazepam ${K8(1127)}`],
    ['Si continúa', 'Segunda fase: dosis de carga', `Fosfenitoína, ácido valproico, levetiracetam; si no hay, fenobarbital ${K8(1127)}`],
    ['&gt;40 min', 'Tercera fase', `Repita el segundo escalón o pase a dosis anestésica: tiopental, midazolam, pentobarbital, propofol. Suelen necesitarse intubación y ventilación mecánica ${K8(1127)}`],
    ['Refractario', 'Alternativa', `Anestésico inhalatorio, terapia electroconvulsiva; falta evidencia para su uso sistemático ${K8(1127)}`]
  ])}
  <ul>
    <li><strong>Clasificación:</strong> convulsivo (típicamente tónico-clónico generalizado) y no convulsivo. Una crisis psicógena puede simularlo. ${K8(1127)}</li>
    <li><strong>Coma inexplicado:</strong> solicite un EEG; la crisis puede ser silenciosa. En el estado epiléptico se recomienda con firmeza el EEG continuo. ${K8(1127)}</li>
    <li><strong>Causa:</strong> daño cortical vascular, infeccioso, mecánico, metabólico o tóxico. Si hay una situación que baja el umbral, como la abstinencia alcohólica, basta un estímulo leve. ${K8(1127)}</li>
    <li><strong>La trampa de la parálisis:</strong> un relajante muscular de acción prolongada oculta la crisis en curso; evítelo. ${K8(1127)}</li>
    <li><strong>Complicaciones:</strong> trate pronto la insuficiencia respiratoria hipóxica y el trastorno acidobásico. Para evitar la recurrencia, corrija la alteración de la glucemia y reconozca y trate pronto la infección. En la convulsión prolongada, vigile el traumatismo, la rabdomiólisis y la disfunción renal. ${K8(1127)}</li>
    <li><strong>El precio del tratamiento:</strong> la depresión miocárdica puede requerir vigilancia cardiaca adicional y vasopresor. Los antiepilépticos pueden causar íleo, hipomotilidad y posible isquemia intestinal. ${K8(1127)}</li>
  </ul>
  <p>Fármacos: <a href="#/dersler/farmakoloji/18a">benzodiazepinas</a>, <a href="#/dersler/farmakoloji/18c">anticonvulsivos</a>.</p>
</section>

<section class="wrap blk ders-sec" id="yb07b-gbs">
  <h2>Síndrome de Guillain–Barré: vigile la capacidad vital, no espere a la PaCO₂</h2>
  <p class="intro">Lo que lleva al paciente con síndrome de Guillain–Barré (SGB) a cuidados intensivos suele ser la debilidad de los músculos respiratorios. La hipercapnia es un signo tardío; no se debe confiar en ella. ${K8(1128)}</p>
  ${sekil('vk', 'Capacidad vital forzada (CVF) e intubación', `Los movimientos respiratorios y las curvas son esquemáticos. Umbrales ${K8('1128–1129')}`)}
  <ul>
    <li><strong>Capacidad vital forzada &lt;20 mL/kg:</strong> observación estrecha. ${K8(1128)}</li>
    <li><strong>&lt;15 mL/kg</strong>, junto con una presión inspiratoria máxima cuyo valor absoluto queda por debajo de 30 cmH₂O, fatiga y pérdida del control de la vía aérea: indicadores sensibles de posible intubación. ${K8(1128)}</li>
    <li><strong>Puntuación de insuficiencia respiratoria en el SGB de Erasmus (EGRIS):</strong> con la gravedad de la debilidad, el momento de los síntomas y los signos bulbares, predice qué paciente se beneficiará de cuidados intensivos precoces. ${K8(1128)}</li>
    <li><strong>Destete ventilatorio:</strong> en un paciente joven, con síntomas leves y que mejora con rapidez, se espera el éxito. Si la insuficiencia va a ser prolongada, la traqueostomía precoz es apropiada. ${K8(1128)}</li>
  </ul>
  <h3>¿Quién, por qué y en cuánto tiempo?</h3>
  <p>La incidencia anual es de 1–2 por 100.000; aumenta con la edad y en los varones. La mortalidad notificada en el K8 es del 6,9% en general y del 14,3% en quienes necesitan ventilador. En estos pacientes la parada cardiorrespiratoria antes del ingreso en cuidados intensivos es más frecuente, la estancia en cuidados intensivos es más larga y las puntuaciones de gravedad de la enfermedad son más altas. ${K8(1127)}</p>
  <p>Más de la mitad de los pacientes tiene el antecedente de una infección reciente. Entre los agentes frecuentes están <em>Campylobacter jejuni</em>, el citomegalovirus, el virus de Epstein–Barr y el virus del herpes simple. El SGB también se ha relacionado con los brotes de Zika y de chikungunya. La respuesta autoinmune se dirige contra los nervios periféricos y las raíces espinales. La afectación sensitiva y autonómica varía según el subtipo. ${K8(1128)}</p>
  <p>Los síntomas empiezan 1–2 semanas después de la exposición, alcanzan el máximo a las 2–4 semanas y después se mantienen en meseta. Poco después empieza la recuperación. En alrededor del 5%, la pérdida más grave ocurre en las primeras 72 h. ${K8(1128)}</p>
  ${sekil('gbs', 'Evolución del SGB a lo largo de las semanas', `Los intervalos de inicio y pico proceden del K8. La curva, la meseta y el tiempo de recuperación son esquemáticos. ${K8(1128)}`)}
  ${tablo(['Variante', 'Característica'], [
    ['AIDP (polineuropatía desmielinizante inflamatoria aguda)', `Clásica y la más frecuente. Debilidad simétrica ascendente, parálisis flácida; insuficiencia respiratoria en el 20–30% ${K8(1128)}`],
    ['AMAN (neuropatía axonal motora aguda)', `Generalmente <em>C. jejuni</em>; debilidad grave de las extremidades; anticuerpos anti-GM1 y anti-GD1a ${K8(1128)}`],
    ['AMSAN', `Neuropatía axonal sensitivo-motora aguda ${K8('1127–1128')}`],
    ['Miller–Fisher', `Anti-GQ1b; oftalmoplejía, ataxia y arreflexia ${K8(1128)}`]
  ])}
  <p><strong>Estudio:</strong> ECG, LCR (aumento de proteínas sin aumento de células), electrofisiología, cribado de anticuerpos y patógenos. La degeneración axonal y el anticuerpo anti-GM1 se asocian a mala recuperación. ${K8(1128)}</p>
  <h3>Disautonomía, tratamiento, dolor</h3>
  <ul>
    <li><strong>La disautonomía</strong>, en alrededor del 20%: arritmia, presión arterial lábil, sudoración, alteración de la temperatura, íleo y disfunción vesical. Requiere vigilancia en cuidados intensivos. ${K8(1128)}</li>
    <li><strong>Plasmaféresis o inmunoglobulina intravenosa (IgIV):</strong> limitan los síntomas y contribuyen a la recuperación. En el K8 no se ha demostrado la superioridad de unos tratamientos sobre otros, ni solos ni combinados. ${K8(1128)}</li>
    <li><strong>El corticoide y el interferón</strong> no mejoran el resultado. Se investigan nuevos inmunomoduladores. ${K8(1128)}</li>
    <li>Si al terminar la inmunoterapia sigue sin haber flexión del pie, aumenta la probabilidad de ventilación mecánica prolongada. ${K8(1128)}</li>
    <li><strong>El dolor</strong> se debe a la desaferenciación, se localiza en el tronco y puede ser intenso. Puede responder mejor a un anticonvulsivo que a un opioide. En el paciente con la cognición conservada, la inmovilidad y la falta de comunicación agravan el dolor, y el dolor agrava la depresión. ${K8(1128)}</li>
    <li><strong>Apoyo:</strong> profilaxis de la trombosis venosa profunda, movilización y rehabilitación precoces, nutrición y apoyo psicosocial. ${K8(1128)}</li>
  </ul>
  <p>Riesgo de succinilcolina en anestesia: <a href="#/dersler/klinik/09b">09b</a>; manejo perioperatorio: <a href="#/dersler/klinik/10b">10b</a>.</p>
</section>

<section class="wrap blk ders-sec" id="yb07b-mg">
  <h2>Crisis miasténica: encuentre el desencadenante, restablezca la transmisión neuromuscular</h2>
  <p class="intro">La miastenia gravis (MG) es rara, pero puede provocar una pérdida rápida de fuerza muscular y evolucionar a una crisis con insuficiencia respiratoria. En la crisis que empieza con debilidad aguda de los músculos respiratorios o faríngeos, vigile de cerca la insuficiencia respiratoria. Una capacidad vital forzada que baja a 15 mL/kg hace pensar en la intubación. ${K8('1128–1129')}</p>
  ${sekil('mg', 'Tres anticuerpos, tres puntos de acción terapéutica', `La unión neuromuscular, la fuerza de contracción y el momento de la respuesta al tratamiento se muestran de forma esquemática. ${K8('1128–1129')}`)}
  <p>En la mayoría de los pacientes el anticuerpo va dirigido contra el receptor nicotínico muscular de acetilcolina (RACh); en algunos, contra la tirosina cinasa específica del músculo (MuSK) o contra LRP4. La incidencia es de 4–12 por millón al año y la prevalencia, de 40–180 por millón. Hay dos picos: en mujeres de alrededor de 30 años y en varones mayores de 50. Pueden asociarse enfermedad tiroidea, anemia perniciosa y artritis reumatoide; se relaciona con algunos tipos de HLA. La mortalidad suele ser del 2,2–4,5% y, en cuidados intensivos, del 5,3%. ${K8(1128)}</p>
  <div class="cols">
    <div class="card"><h3>Factores que pueden desencadenar la crisis</h3><ul>
      <li>Infección, cirugía reciente, retirada de un inmunosupresor o progresión de la enfermedad. ${K8(1128)}</li>
      <li>Fármacos: aminoglucósidos, fluoroquinolonas, anticonvulsivos (incluida la fenitoína), esteroides, β-bloqueantes, antagonistas del calcio, ketamina, lidocaína, bloqueantes neuromusculares, anticolinérgicos. ${K8(1128)}</li>
    </ul></div>
    <div class="card"><h3>Diagnóstico</h3><ul>
      <li>Debilidad variable de los músculos respiratorios, oculares y bulbares. ${K8(1128)}</li>
      <li>A descartar: SGB, ictus del tronco encefálico, intoxicación por organofosforados, botulismo. ${K8(1128)}</li>
      <li>Electrofisiología (de ayuda en la forma seronegativa), proteínas del LCR en el diagnóstico diferencial, anticuerpos anti-RACh/MuSK/LRP4; el edrofonio se usa ya menos. El tipo de anticuerpo también orienta el tratamiento. ${K8('1128–1129')}</li>
    </ul></div>
  </div>
  <ul>
    <li><strong>Inhibidor de la acetilcolinesterasa:</strong> alivia el síntoma, y la respuesta apoya el diagnóstico. Hay que sopesar el beneficio frente a los efectos adversos colinérgicos; para distinguir la crisis colinérgica: <a href="#/dersler/klinik/10a">10a</a>. ${K8(1129)}</li>
    <li><strong>IgIV o plasmaféresis:</strong> en los síntomas generalizados graves se inician con rapidez para evitar la progresión y la crisis; su efecto dura un tiempo limitado. ${K8(1129)}</li>
    <li><strong>Corticoide:</strong> da un control prolongado, pero por sí solo puede aumentar al principio la debilidad. Por eso se da junto con IgIV o plasmaféresis, o justo después. ${K8(1129)}</li>
    <li><strong>Tratamiento crónico:</strong> la prednisona se reduce a dosis baja; si es necesario se añaden azatioprina, micofenolato de mofetilo, ciclosporina o tacrolimus. Los inhibidores del complemento son una opción nueva. ${K8(1129)}</li>
  </ul>
</section>

<section class="wrap blk ders-sec" id="yb07b-ssse">
  <h2>Meningitis y encefalitis: el antibiótico no espera</h2>
  <p class="intro">En la meningitis bacteriana y la encefalitis herpética el tiempo determina el resultado. El antibiótico solo se retrasa lo justo para obtener una muestra urgente para tinción de Gram y cultivo. ${K8(1129)}</p>
  ${sekil('lp', '¿Primero la punción o primero la TC?', K8(1129))}
  <h3>Meningitis</h3>
  <p>Es la inflamación de las leptomeninges. En el mundo se producen unos 3 millones de casos de meningitis bacteriana al año; la incidencia es de 85 por 100.000 en los países de renta baja y de 6 en los de renta alta. Tras la vacunación se ha hecho infrecuente en los países de renta alta; la mayor incidencia se da por debajo de 1 año de edad. ${K8(1129)}</p>
  ${tablo(['Contexto', 'Agente'], [
    ['Adquirida en la comunidad', `<em>Streptococcus pneumoniae</em>, <em>Neisseria meningitidis</em>, <em>Haemophilus influenzae</em>, <em>Listeria monocytogenes</em>, estreptococo del grupo B. En adultos, los dos primeros son los más frecuentes; el meningococo, sobre todo en jóvenes. En EE. UU. <em>H. influenzae</em> afecta sobre todo al adulto ${K8(1129)}`],
    ['Nosocomial (neurocirugía, dispositivo ventricular)', `Bacilos gramnegativos, estafilococos ${K8(1129)}`],
    ['Inmunodeprimido', `Considere también los hongos ${K8(1129)}`],
    ['Viral', `El inicio suele ser más subagudo ${K8(1129)}`]
  ])}
  <ul>
    <li><strong>Hallazgos:</strong> la rigidez de nuca y la alteración de la conciencia son los signos clásicos; más raros son la fotofobia, el papiledema y una crisis de nueva aparición. La erupción sugiere meningococo. ${K8(1129)}</li>
    <li><strong>Lo primero:</strong> reanimación, vía aérea si la GCS es baja, evaluación de sepsis. ${K8(1129)}</li>
    <li><strong>LCR:</strong> células, proteínas, glucosa, tinción de Gram, cultivo; si es posible, siempre la presión de apertura. La PCR puede detectar cantidades mínimas de ADN, pero según el K8 el antibiótico dado antes puede reducir la sensibilidad de la prueba. Si es necesario, PCR viral, inmunoglobulina, antígeno y cultivo de hongos. ${K8(1129)}</li>
    <li><strong>TC antes de la punción:</strong> si hay masa conocida, antecedente de ictus o de infección focal, convulsión reciente, inmunosupresión, papiledema, disminución de la conciencia o déficit focal. El objetivo es evitar la herniación. No retrase el antibiótico mientras espera la TC. ${K8(1129)}</li>
    <li><strong>Tratamiento empírico:</strong> si la tinción de Gram no muestra el agente, vancomicina + una cefalosporina de tercera generación (ceftriaxona o cefotaxima) hasta tener la identificación y la sensibilidad. Se adapta al paciente y al agente probable; en el caso nosocomial o asociado a traumatismo se amplía el espectro. ${K8(1129)}</li>
    <li><strong>Esteroide:</strong> en la meningitis bacteriana reduce las complicaciones, pero no la mortalidad global. ${K8(1129)}</li>
    <li><strong>Deterioro brusco de la conciencia:</strong> puede ser edema cerebral; puede requerirse monitorización de la PIC. ${K8(1129)}</li>
  </ul>
  <h3>Encefalitis</h3>
  <p>Se presenta con fiebre, cefalea y alteración de la conciencia; se añaden delirio, déficit focal y, con frecuencia, convulsiones. La rigidez de nuca sugiere meningoencefalitis; no se espera en la encefalitis aislada. ${K8(1129)}</p>
  ${tablo(['Pista', 'Sugiere'], [
    ['Erupción vesicular', `Herpes zóster (su ausencia no lo descarta) ${K8(1129)}`],
    ['Parálisis bilateral', `Enfermedad por el virus del Nilo Occidental ${K8(1129)}`],
    ['Parotiditis', `Paperas ${K8(1129)}`],
    ['Hiperactividad, hidrofobia, espasmo faríngeo', `Rabia ${K8(1129)}`]
  ])}
  <ul>
    <li><strong>Simuladores:</strong> encefalitis autoinmune, vasculitis, lupus sistémico, ictus, infección por rickettsias y parásitos, meningitis farmacológica. ${K8(1129)}</li>
    <li><strong>Estudio:</strong> en el LCR, bioquímica, cultivo, células y PCR de ADN viral. La RM con contraste muestra el edema y la desmielinización que la TC puede pasar por alto. Serología sérica para Epstein–Barr, sarampión y virus del Nilo Occidental; si la PCR no es concluyente, se toman dos muestras para comparar. ${K8('1129–1130')}</li>
    <li><strong>La biopsia cerebral</strong> se considera el patrón oro, pero es el último recurso si la PCR, el cultivo y la serología son negativos. ${K8(1130)}</li>
    <li><strong>Aciclovir intravenoso:</strong> se da de forma empírica hasta descartar herpes; la evolución de la encefalitis por herpes simple tipo 1 sin tratamiento es muy mala. En otros virus es esencial el apoyo respiratorio y anticonvulsivo. Fármaco: <a href="#/dersler/farmakoloji/23d">23d</a>. ${K8(1130)}</li>
    <li><strong>Evolución:</strong> con frecuencia no se encuentra el agente. Las crisis persistentes y el edema cerebral son signos de mal pronóstico, mientras que las crisis autolimitadas son de buen pronóstico. La secuenciación de ADN de alto rendimiento aumenta la probabilidad de encontrar el agente en un caso inexplicado. Las infecciones transmitidas por mosquitos, como el virus del Nilo Occidental y el Zika, aumentan en el mundo. ${K8(1130)}</li>
  </ul>
</section>

<section class="wrap blk ders-sec" id="yb07b-postop">
  <h2>Tras la craneotomía: el mejor monitor es el paciente despierto</h2>
  <p class="intro">La mejor forma de detectar la hemorragia, el edema y la convulsión es la exploración neurológica detallada del paciente despierto. Si es posible, el paciente se extuba justo después de la operación. ${K8(1130)}</p>
  ${sekil('postop', 'Riesgos posoperatorios desde las primeras horas hasta las semanas posteriores', `La altura de los picos es cualitativa. ${K8(1130)}`)}
  <ul>
    <li><strong>Hemorragia:</strong> incidencia del 0,5%; la mayoría en las primeras 24 h. Se asocia a una presión sistólica &gt;160 mmHg o a una presión arterial media (PAM) &gt;110 mmHg durante y después de la operación. ${K8(1130)}</li>
    <li><strong>Retrase la extubación:</strong> operación excesivamente larga, GCS preoperatoria baja, cirugía mayor en la fosa posterior o cerca del tronco encefálico, riesgo alto de edema. En el tumor intraventricular las complicaciones son frecuentes. ${K8(1130)}</li>
    <li><strong>TC:</strong> con la extubación precoz y una vigilancia estrecha, la TC sistemática es innecesaria. Si la extubación planificada no se logra en 1 h, solicite de inmediato una TC. ${K8(1130)}</li>
    <li><strong>El dolor</strong> se subestima; por temor a que la hipoventilación aumente la PIC se evitan los opioides. Mídalo con la escala visual analógica y trátelo con un AINE y un opioide. El bloqueo del cuero cabelludo reduce el dolor. ${K8(1130)}</li>
    <li><strong>Náuseas y vómitos:</strong> el riesgo es alto, y las arcadas aumentan el riesgo de resangrado. Prevéngalos con ondansetrón o granisetrón + corticoide a dosis baja. ${K8(1130)}</li>
    <li><strong>Tromboembolismo venoso:</strong> 3% a los 30 días, con pico el día 3. En la mayoría de los pacientes la heparina profiláctica puede iniciarse 1 día después de la operación. ${K8(1130)}</li>
  </ul>
</section>

<section class="wrap blk ders-sec" id="yb07b-bo">
  <h2>Muerte encefálica: primero los factores de confusión, luego la exploración, luego la apnea</h2>
  <p class="intro">El diagnóstico se basa en la exploración clínica. Antes de pasar a la exploración, la causa y la irreversibilidad deben estar claras y los factores de confusión, corregidos. ${K8(1130)}</p>
  ${sekil('bo', 'Diagnóstico de muerte encefálica: ¿en qué paso debe detenerse?', `En este capítulo el libro no da un objetivo numérico de PaCO₂ para la prueba de apnea; consulte el protocolo de su centro. ${K8(1130)}`)}
  <ol>
    <li><strong>Causa:</strong> debe conocerse el mecanismo irreversible de la pérdida neurológica. ${K8(1130)}</li>
    <li><strong>Condición:</strong> la oxigenación y la perfusión sistémicas deben ser adecuadas. ${K8(1130)}</li>
    <li><strong>Factores de confusión:</strong> se descartan la hipotermia, las alteraciones metabólicas o endocrinas y los efectos persistentes de sedantes y bloqueantes neuromusculares. ${K8(1130)}</li>
    <li><strong>Exploración:</strong> se comprueban una a una las respuestas del encéfalo y de los pares craneales: hipercapnia, dolor, luz, cambio de posición de la cabeza y cambio de temperatura en el oído; reflejos de parpadeo, tos y arcada. ${K8(1130)}</li>
    <li><strong>Prueba de apnea:</strong> se realiza en presencia del médico responsable. Se confirma que no hay respuesta respiratoria pese a un aumento suficiente de la PaCO₂. ${K8(1130)}</li>
    <li><strong>Prueba complementaria:</strong> si no puede completarse con seguridad, o de forma que satisfaga al médico responsable, alguna de las pruebas, se realiza una prueba complementaria según el protocolo establecido. ${K8(1130)}</li>
  </ol>
  ${sekil('refleks', 'Respuestas comprobadas en la exploración', K8(1130))}
  <p>La declaración fue sistematizada por primera vez por los criterios de Harvard de 1968. Los cambios posteriores distinguieron la muerte encefálica de la muerte de todo el sistema nervioso, que incluye la médula espinal. ${K8(1130)}</p>
  <p>El hospital debe contar con un protocolo aprobado para la declaración y las pruebas complementarias, y con un sistema de revisión periódica y mejora de la calidad. Las normas varían según el hospital, la región y el país. La exploración y la cualificación del médico que la realiza pueden definirse de forma distinta en el adulto y en el niño. La comunicación con la familia puede ser más importante que el propio diagnóstico. ${K8(1130)}</p>
  <p>Base ética de la definición de muerte: <a href="#/dersler/klinik/41b">41b</a>. Cuidado del donante: <a href="#/dersler/yogun/08">Lección 08</a>.</p>
</section>

<section class="wrap blk ders-sec" id="yb07b-etik">
  <h2>Decisiones éticas y vía crítica de la donación de órganos</h2>
  <p class="intro">El paciente puede no aceptar una discapacidad que cambie radicalmente su vida. Proteger la autonomía es un deber ético, junto con la no maleficencia, la beneficencia y la justicia. ${K8(1130)}</p>
  <h3>El orden que reduce el conflicto</h3>
  <ul>
    <li><strong>El pronóstico</strong> se basa en la mejor evidencia y se discute en el equipo antes de la reunión con la familia. Aunque se pida, no se cuentan anécdotas personales. ${K8(1131)}</li>
    <li><strong>El equipo</strong> discute de forma abierta e igualitaria; la familia oye un único mensaje coherente. ${K8(1131)}</li>
    <li><strong>Las instrucciones previas</strong> son muy útiles. Al ingreso, pregunte sus deseos al paciente que pueda decidir. ${K8(1131)}</li>
    <li><strong>Las reuniones periódicas con el paciente y la familia</strong> transmiten el pronóstico, corrigen los malentendidos y preparan para los problemas previsibles. ${K8(1131)}</li>
    <li><strong>Vía institucional:</strong> para las inquietudes hay un mecanismo de revisión interna y un comité de ética. ${K8(1131)}</li>
    <li><strong>Registro:</strong> escriba todas las decisiones por completo. Registre de forma explícita la orden de limitar o retirar el tratamiento y, si es posible, siga la política del centro. ${K8(1131)}</li>
  </ul>
  <p>El libro pide estudiar aparte tres temas: la donación tras muerte encefálica o muerte circulatoria; la retirada del tratamiento en un paciente sin familia que no puede decidir; y las normas hospitalarias y legales sobre la documentación de la muerte con criterios neurológicos o cardiovasculares. ${K8(1131)}</p>
  <h3>La vía de donación de la Organización Mundial de la Salud</h3>
  <p>La vía empieza con el <strong>posible donante</strong>: una persona con lesión cerebral devastadora o con insuficiencia circulatoria, que parece médicamente apta. El deber del médico responsable es reconocer y notificar al donante potencial. ${K8(1131)}</p>
  ${sekil('yolak', 'Dos vías del posible donante al donante utilizado', K8(1131))}
  ${tablo(['Escalón', 'Tras muerte circulatoria (DMC)', 'Tras muerte encefálica (DME)'], [
    ['Potencial', 'Persona con la circulación y la respiración detenidas, en quien no se intentará o no se mantendrá la reanimación; o persona en quien se espera que se detengan en un plazo que permita recuperar el órgano', `Persona de la que se sospecha que cumple los criterios de muerte encefálica ${K8(1131)}`],
    ['Apto', 'Persona médicamente apta, declarada legalmente muerta por ausencia irreversible de circulación y respiración, en un plazo que permita recuperar el órgano', `Persona médicamente apta, declarada legalmente muerta según criterios neurológicos ${K8(1131)}`],
    ['Real', 'Donante apto con consentimiento para la donación en quien se ha hecho la incisión con fines de trasplante o se ha extraído al menos un órgano', `Igual ${K8(1131)}`],
    ['Utilizado', 'Donante real del que se ha trasplantado al menos un órgano', `Igual ${K8(1131)}`]
  ])}
  <p><strong>Regla del donante fallecido:</strong> en estas dos vías los órganos se extraen solo después de la muerte; la extracción del órgano no puede causar la muerte. ${K8(1131)}</p>
  <p>¿Por qué se pierde un donante potencial? ${K8(1131)}</p>
  <ul>
    <li><strong>Sistema:</strong> no reconocerlo o no notificarlo; diagnóstico de muerte encefálica no confirmado o incompleto por falta de recursos; muerte circulatoria no declarada a tiempo; problemas logísticos, como la ausencia de equipo; falta de receptor adecuado. ${K8(1131)}</li>
    <li><strong>Donante/órgano:</strong> serología positiva o neoplasia; inestabilidad hemodinámica o parada inesperada; anomalía anatómica, histológica o funcional del órgano; daño durante la extracción; perfusión insuficiente o trombosis. ${K8(1131)}</li>
    <li><strong>Consentimiento:</strong> deseo de la persona de no ser donante; negativa de los allegados; rechazo de la autoridad judicial. ${K8(1131)}</li>
  </ul>
</section>

<section class="wrap blk ders-sec" id="yb07b-p1">
  <h2>Part I · práctica de MTF (varias afirmaciones de verdadero o falso)</h2>
  <p class="intro">Valore cada afirmación por separado; el número de correctas varía de una pregunta a otra.</p>
  <div data-viz="mtf" data-q="yb07b-1"></div>
  <div data-viz="mtf" data-q="yb07b-2"></div>
  <div data-viz="mtf" data-q="yb07b-3"></div>
</section>

<section class="wrap blk ders-sec" id="yb07b-p2">
  <h2>Part II · SOE · Cuidados intensivos</h2>
  <div class="card soe-soru">
    <h3>Pregunta inicial</h3>
    <p>Tras una HSA aneurismática tratada mediante embolización con espirales, un paciente presenta deterioro neurológico, hiponatremia y aumento de la diuresis entre los días 5 y 7. ¿Cómo lo evaluaría y trataría? ${K8('1123–1125')}</p>
  </div>
  <h3>Esquema de respuesta</h3>
  <ol class="iskelet">
    <li><strong>Estabilizar primero:</strong> vía aérea, oxigenación y circulación; en la fase precoz la presión y la oxigenación son críticas. ${K8(1123)}</li>
    <li><strong>Diagnóstico diferencial:</strong> ICT (pico los días 5–7), hidrocefalia tardía (días 3–21), resangrado, hiponatremia y convulsión. ${K8('1123–1124')}</li>
    <li><strong>Imagen:</strong> TC para la hemorragia y los ventrículos; TC de perfusión para la perfusión tisular; Doppler transcraneal o angiografía para el vasoespasmo. ${K8('1123–1124')}</li>
    <li><strong>Tratamiento de la ICT:</strong> se completan 21 días de tratamiento con nimodipino; en euvolemia se eleva la presión con vasopresor y se vigilan el GC y la perfusión. No se aplica la triple H. ${K8(1124)}</li>
    <li><strong>Evaluar la función cardiaca:</strong> si hay QTc prolongado o cambios del ST en el ECG, troponina; si está elevada, ecocardiografía. Elija el vasopresor según el GC y la presión. ${K8('1123–1124')}</li>
    <li><strong>Hiponatremia:</strong> si el volumen es bajo y el sodio urinario &gt;20, considere SPSC e insuficiencia suprarrenal. En el SPSC, suero salino isotónico o hipertónico y, si es necesario, fludrocortisona. No se restringen los líquidos. ${K8('1124–1125')}</li>
    <li><strong>Si no hay respuesta:</strong> angioplastia con balón en la arteria grande; nicardipina o verapamilo intraarteriales en el vaso pequeño. ${K8(1124)}</li>
  </ol>
  <div class="note"><b>Dibuje/Explique.</b> Escriba los días en el eje horizontal. Sitúe el resangrado en las primeras 24 h, el daño cerebral precoz en las primeras 72 h, el inicio de la ICT en los días 3–5, el pico en los días 5–7 y la duración del tratamiento con nimodipino (21 días). ${K8('1123–1124')}</div>
  <div class="note plain"><b>Posibles preguntas adicionales.</b> ¿Cuál es su límite de presión arterial antes y después de la trombólisis? ${K8(1125)} ¿Cómo maneja una hemorragia cerebral en un paciente que toma warfarina? ${K8(1126)} En una crisis que dura más de cuarenta minutos, ¿cuál es el siguiente paso? ${K8(1127)} En el SGB, ¿con qué medida decide intubar? ${K8(1128)} Antes de la exploración de muerte encefálica, ¿qué corrige usted y qué hace si no puede completarse la prueba de apnea? ${K8(1130)}</div>
</section>

<section class="wrap blk ders-sec" id="yb07b-ozet">
  <h2>Resumen</h2>
  <ul class="ozet">
    <li>HSA: el aneurisma se cierra idealmente en las primeras 24 h; el objetivo sistólico antes del cierre en el K8 es &lt;140 mmHg; nimodipino a todos durante 21 días. ${K8('1123–1124')}</li>
    <li>La ICT alcanza su pico los días 5–7. Se mantiene la euvolemia y se administra un vasopresor; la triple H se ha abandonado. ${K8(1124)}</li>
    <li>En el SPSC se reponen sodio y volumen; con volumen normal se distingue el SIADH del SPSC compensado. ${K8('1124–1125')}</li>
    <li>Ictus isquémico: en el K8 las ventanas estándar son 4,5 h para la trombólisis i.v. y 6 h para la trombectomía en vaso grande. En el paciente seleccionado es posible la trombectomía tardía. Presión antes de la trombólisis ≤185/110 mmHg y después, durante al menos 24 h, &lt;180/105 mmHg. ${K8(1125)}</li>
    <li>HIC: controle la presión y corrija con rapidez la coagulopatía. CCP para revertir el efecto de la warfarina e idarucizumab para el del dabigatrán. En quien toma antiagregantes, la transfusión de plaquetas puede ser perjudicial. ${K8('1126–1127')}</li>
    <li>Estado epiléptico: benzodiazepina a los 5–10 min, después dosis de carga y, si la crisis supera los 40 min, repetir el segundo escalón o dosis anestésica. Vigile con EEG continuo. ${K8(1127)}</li>
    <li>En el SGB, una CVF inferior a 20 mL/kg requiere observación y una CVF inferior a 15 mL/kg alerta de la posible necesidad de intubación. En la MG, una CVF de 15 mL/kg lleva a considerar la intubación. La IgIV y la plasmaféresis se usan en ambos; el esteroide es inútil en el SGB. ${K8('1128–1129')}</li>
    <li>En la meningitis no se retrasa el antibiótico; ante la sospecha de herpes, tampoco el aciclovir. ${K8('1129–1130')}</li>
    <li>Para diagnosticar la muerte encefálica hay que conocer la causa irreversible y descartar los factores de confusión. Deben faltar tanto los reflejos del tronco encefálico como la respuesta respiratoria. Si una prueba no puede completarse, se necesita una prueba complementaria según el protocolo del centro. ${K8(1130)}</li>
  </ul>
  <div data-viz="tamam" data-modul="yogun" data-bolum="07b"></div>
  <nav class="ders-gec" aria-label="Entre lecciones">
    <a href="#/dersler/yogun/07a">← Cuidados intensivos neurológicos: PIC/PPC, traumatismo craneoencefálico grave y neuromonitorización avanzada</a>
    <a href="#/dersler/yogun/08">Siguiente: Fisiopatología del donante en muerte encefálica, objetivos de manejo del donante, DMC, cirugía de extracción y donante vivo →</a>
  </nav>
</section>`
  };

  const soru = (no, kok, kaynak, onermeler) => ({ no, kok, kaynak, kagit: 'Paper B · Cuidados intensivos', onermeler });

  VERI.sorular['yb07b-1'] = soru(1, '¿Qué afirmaciones son correctas sobre el manejo en cuidados intensivos de la hemorragia subaracnoidea aneurismática?', 'K8 C2 B84 · Hemorragia subaracnoidea', [
    { t: 'El nimodipino se da solo al paciente en quien se demuestra vasoespasmo, porque reduce de forma marcada el vasoespasmo angiográfico.', d: false, n: 'Falso. Se da a todos los pacientes durante 21 días; reduce el déficit isquémico sin un efecto marcado sobre el vasoespasmo angiográfico [[K8 C2 s. 1124]].' },
    { t: 'El riesgo de resangrado es máximo en las primeras 24 h.', d: true, n: 'Verdadero. Es del 4–15% en las primeras 24 h y del 1–2% al día en las 2–4 semanas siguientes [[K8 C2 s. 1123]].' },
    { t: 'En la isquemia cerebral tardía se recomienda aplicar a la vez hipertensión, hipervolemia y hemodilución.', d: false, n: 'Falso. La triple H ya no se recomienda; en euvolemia se eleva la presión con vasopresor [[K8 C2 s. 1124]].' },
    { t: 'El miocardio aturdido neurogénico es reversible.', d: true, n: 'Verdadero. La contractilidad puede disminuir de forma grave, pero el cuadro es reversible y se recupera bien [[K8 C2 s. 1123]].' },
    { t: 'El tratamiento del síndrome de pérdida de sal cerebral es la restricción de líquidos.', d: false, n: 'Falso. El volumen y el sodio disminuidos se reponen con suero salino isotónico o hipertónico; si la diuresis altera el equilibrio de líquidos, considere fludrocortisona [[K8 C2 s. 1124–1125]].' }
  ]);

  VERI.sorular['yb07b-2'] = soru(2, '¿Qué afirmaciones son correctas sobre el ictus, la hemorragia intracerebral y el estado epiléptico?', 'K8 C2 B84 · Ictus, HIC y estado epiléptico', [
    { t: 'Según el K8, antes de la trombólisis intravenosa la presión arterial debe ser como máximo de 185/110 mmHg.', d: true, n: 'Verdadero. Después se mantiene por debajo de 180/105 mmHg durante al menos 24 h [[K8 C2 s. 1125]].' },
    { t: 'En el paciente con hemorragia intracerebral que toma antiagregantes y no va a ser operado, la transfusión de plaquetas en las primeras 6 h reduce la mortalidad.', d: false, n: 'Falso. En el ensayo aleatorizado no se vio beneficio; aumentaron la mortalidad y la discapacidad [[K8 C2 s. 1127]].' },
    { t: 'En la hemorragia intracerebral por antagonistas de la vitamina K, el concentrado de complejo protrombínico corrige el INR más rápido que el plasma fresco congelado.', d: true, n: 'Verdadero. En el ensayo aleatorizado que recoge el K8, el INR se corrigió más rápido en el grupo que recibió el concentrado [[K8 C2 s. 1126]].' },
    { t: 'En el estado epiléptico, un bloqueante neuromuscular de acción prolongada puede enmascarar la crisis en curso.', d: true, n: 'Verdadero. Por eso se evita el uso prolongado de bloqueantes neuromusculares; se recomienda el EEG continuo [[K8 C2 s. 1127]].' },
    { t: 'En la hemorragia cerebelosa con compresión del tronco encefálico puede estar indicada la evacuación quirúrgica.', d: true, n: 'Verdadero. Aunque los grandes estudios no hayan mostrado en general beneficio de la evacuación, este grupo es la excepción [[K8 C2 s. 1127]].' }
  ]);

  VERI.sorular['yb07b-3'] = soru(3, '¿Qué afirmaciones son correctas sobre la insuficiencia respiratoria neuromuscular, las infecciones del SNC y la muerte encefálica?', 'K8 C2 B84 · SGB, MG, infección del SNC y muerte encefálica', [
    { t: 'En el síndrome de Guillain–Barré la hipercapnia es un signo precoz y fiable de insuficiencia respiratoria.', d: false, n: 'Falso. Es un signo relativamente tardío; se vigilan la capacidad vital forzada, la presión inspiratoria y los hallazgos clínicos [[K8 C2 s. 1128]].' },
    { t: 'En el síndrome de Guillain–Barré no se ha demostrado que los corticoides mejoren el resultado del paciente.', d: true, n: 'Verdadero. No se ha demostrado beneficio ni solos ni junto con inmunoterapia [[K8 C2 s. 1128]].' },
    { t: 'En la miastenia gravis, iniciar un corticoide en monoterapia puede aumentar transitoriamente la debilidad antes de la mejoría.', d: true, n: 'Verdadero. Por eso se usa junto con plasmaféresis o IgIV, o justo después [[K8 C2 s. 1129]].' },
    { t: 'Ante la sospecha de meningitis bacteriana, el antibiótico se aplaza hasta tener el resultado del cultivo.', d: false, n: 'Falso. Solo se puede demorar lo justo para obtener una muestra urgente para tinción de Gram y cultivo; el tratamiento empírico empieza de inmediato [[K8 C2 s. 1129]].' },
    { t: 'Si en la exploración de muerte encefálica una prueba no puede completarse con seguridad, se hace una prueba complementaria según la política estándar.', d: true, n: 'Verdadero. Que la prueba no pueda completarse de forma que satisfaga al médico responsable también exige una prueba complementaria [[K8 C2 s. 1130]].' }
  ]);
})();
