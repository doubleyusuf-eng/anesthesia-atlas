VERI.sorular = VERI.sorular || {};
VERI.sorular['kl03a-1'] = {
  no: 1, kagit: 'Paper B · Anestesia clínica', kok: 'Anamnesis, exploración y cuadros cardiacos activos', kaynak: '[[K7 s. 705–707]]',
  onermeler: [
    {t:'Según las guías ACC/AHA, el elemento principal que determina la necesidad de una valoración cardiaca adicional es el ECG en reposo.', d:false, n:'Las guías consideran que, en esta decisión, lo determinante es la anamnesis del paciente. [[K7 s. 705]]'},
    {t:'Un infarto de miocardio sufrido en los últimos 7 días es un cuadro cardiaco activo.', d:true, n:'Se considera cuadro cardiaco activo un IM en los últimos 7 días o un IM hace 1 mes o menos con miocardio en riesgo. [[K7 s. 707]]'},
    {t:'Una creatinina preoperatoria superior a 2 mg/dL figura entre las situaciones asociadas a mayor riesgo.', d:true, n:'La creatinina >2 mg/dL está en la lista de riesgo junto con la cardiopatía isquémica, la insuficiencia cardiaca, la enfermedad cerebrovascular, la cirugía de alto riesgo y la diabetes. [[K7 s. 706–707]]'},
    {t:'Un IM antiguo sin miocardio en riesgo se considera de alto riesgo de infarto perioperatorio.', d:false, n:'Ese IM antiguo se considera de bajo riesgo de infarto perioperatorio tras una cirugía no cardiaca. [[K7 s. 707]]'},
    {t:'En un candidato a cirugía electiva, un soplo sistólico áspero que sugiera estenosis aórtica puede exigir una valoración ecográfica adicional.', d:true, n:'Como la estenosis aórtica aumenta de forma notable el riesgo de la cirugía no cardiaca, es muy probable que haga falta una valoración ecográfica adicional. [[K7 s. 706]]'}
  ]
};
VERI.sorular['kl03a-2'] = {
  no: 2, kagit: 'Paper B · Anestesia clínica', kok: 'Valoración cardiaca perioperatoria por pasos', kaynak: '[[K7 s. 707–710]]',
  onermeler: [
    {t:'En el paciente con un riesgo estimado de MACE inferior al 1%, se realiza una prueba de estrés farmacológica antes de la cirugía.', d:false, n:'Si el riesgo de MACE es <1%, no hace falta ninguna prueba adicional y el paciente pasa a cirugía. [[K7 s. 710]]'},
    {t:'En el paciente con riesgo elevado y capacidad funcional superior a 4 MET, hace falta una prueba adicional.', d:false, n:'Con capacidad moderada, buena o excelente (>4 MET), se pasa a cirugía sin más valoración. [[K7 s. 710]]'},
    {t:'El candidato a cirugía electiva con síndrome coronario agudo se remite a cardiología para recibir tratamiento según las guías.', d:true, n:'Si en el paso 2 hay un SCA, el paciente se envía a cardiología para su valoración según las guías de AI/IAMSEST y de IAMCEST. [[K7 s. 710]]'},
    {t:'La cirugía oftalmológica de riesgo muy bajo conlleva un riesgo bajo de MACE incluso en un paciente con varios factores de riesgo.', d:true, n:'El libro contrapone este ejemplo a la cirugía vascular mayor, que conlleva un riesgo elevado incluso con pocos factores de riesgo. [[K7 s. 710]]'},
    {t:'En el paciente con baja capacidad funcional, la prueba de estrés debe realizarse igualmente aunque no vaya a cambiar la decisión ni la atención.', d:false, n:'En este caso (paso 7) se pasa a cirugía con GDMT o se consideran estrategias alternativas. [[K7 s. 710]]'}
  ]
};
VERI.sorular['kl03a-3'] = {
  no: 3, kagit: 'Paper B · Anestesia clínica', kok: 'Pruebas adicionales y momento de la cirugía tras un IM', kaynak: '[[K7 s. 711–712]]',
  onermeler: [
    {t:'En el paciente con cardiopatía coronaria conocida que va a someterse a una cirugía que no es de bajo riesgo, es adecuado un ECG de 12 derivaciones en reposo.', d:true, n:'Salvo en la cirugía de bajo riesgo, el ECG preoperatorio en reposo es adecuado en estos pacientes. [[K7 s. 711]]'},
    {t:'Se recomienda la valoración preoperatoria sistemática de la función del ventrículo izquierdo.', d:false, n:'No se recomienda la valoración sistemática del VI; es adecuada ante una disnea de causa desconocida o una insuficiencia cardiaca que empeora. [[K7 s. 711]]'},
    {t:'Se recomienda la coronariografía sistemática antes de una cirugía de alto riesgo.', d:false, n:'No se recomienda la coronariografía preoperatoria sistemática. [[K7 s. 711]]'},
    {t:'Tras un IM no tratado con intervención coronaria, se recomienda esperar al menos 60 días antes de una cirugía no cardiaca.', d:true, n:'En este caso, ACC/AHA recomienda que pasen 60 días o más. [[K7 s. 712]]'},
    {t:'La elevación asintomática de troponina tras la cirugía se asocia a un riesgo notablemente mayor.', d:true, n:'Indica lesión miocárdica aunque no haya otra prueba de IM, y el riesgo de estos pacientes está claramente aumentado. [[K7 s. 712]]'}
  ]
};

const KL03A_NAV = [
  ['ana','Conceptos principales'], ['neden','Por qué es importante'], ['oyku','Anamnesis y MET'], ['risk','Situaciones de riesgo'],
  ['sinif','Clases de recomendación'], ['adim','Siete pasos'], ['test','Pruebas adicionales'], ['kah','IM y troponina'],
  ['p1','Part I'], ['p2','Part II'], ['ozet','Resumen']
];

function kl03aSekil(id, baslik, cap, foot) {
  return `<div class="viz"><div class="viz-head"><h3>${baslik}</h3></div><div data-viz="kl03a_${id}"></div><p class="viz-cap">${cap}</p>${foot ? `<p class="viz-foot">${foot}</p>` : ''}</div>`;
}

SAYFALAR['dersler/klinik/03a'] = {
  grup: 'dersler', eyebrow: 'Anestesia clínica · Capítulo 3 · Lección 03a',
  baslik: 'Evaluación preoperatoria del riesgo cardiaco en cirugía no cardiaca',
  lede: 'El riesgo cardiaco antes de una cirugía no cardiaca se valora con un algoritmo por pasos que considera conjuntamente la anamnesis, la capacidad funcional y el riesgo de la propia cirugía. [[K7 s. 705–710]]',
  html: `
<nav class="wrap ders-nav" aria-label="En esta lección">${KL03A_NAV.map(([id, ad], i) => `<button type="button" data-scroll="kl03a-${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="kl03a-ana"><h2>Conceptos principales del capítulo 3</h2>
<p class="intro">Los conceptos principales del capítulo resumen las variables hemodinámicas que hay que mantener y las que hay que evitar en cada cardiopatía; los detalles están en las lecciones siguientes del capítulo. [[K7 s. 702–704]]</p>
${kl03aSekil('hedefler', 'Objetivos hemodinámicos según la enfermedad', 'Seleccione una enfermedad: en el indicador de cada variable, el rango que debe mantenerse se muestra en verde y la disminución o el aumento que debe evitarse, con una flecha roja. [[K7 s. 702–704]]', 'Resumen esquemático; los indicadores muestran la dirección, no valores cuantitativos.')}
<div class="tbl-wrap"><table class="tbl"><thead><tr><th>Situación</th><th>Punto clave</th></tr></thead><tbody>
<tr><td>Hipertensión (<a href="#/dersler/klinik/03b">03b</a>)</td><td>Con independencia del control de la presión arterial, puede haber hipotensión exagerada en la inducción e hipertensión exagerada en la intubación. [[K7 s. 702]]</td></tr>
<tr><td>Cardiopatía isquémica (<a href="#/dersler/klinik/03c">03c</a>, <a href="#/dersler/klinik/03d">03d</a>)</td><td>La enfermedad coronaria extensa, un IM previo o la disfunción ventricular conllevan riesgo de complicaciones cardiovasculares. [[K7 s. 702]] La suspensión brusca de los antianginosos, en especial de los β-bloqueantes, puede provocar un aumento de rebote de los episodios de isquemia. [[K7 s. 702]] La prioridad es el equilibrio entre la demanda y el aporte de oxígeno del miocardio: los aumentos autonómicos de la frecuencia cardiaca y de la presión arterial se controlan con anestesia más profunda, bloqueo adrenérgico, vasodilatadores o una combinación de ellos. [[K7 s. 702–703]] En pacientes con enfermedad coronaria grave y factores de riesgo mayores o múltiples, la monitorización invasiva de la presión arterial es razonable salvo en las intervenciones más pequeñas; en intervenciones prolongadas con grandes desplazamientos de líquido o hemorragia, puede monitorizarse la presión venosa central (rara vez la arterial pulmonar). [[K7 s. 703]]</td></tr>
<tr><td>Estenosis mitral (<a href="#/dersler/klinik/03e">03e</a>)</td><td>Se mantiene el ritmo sinusal si existe; se evitan la taquicardia, los grandes aumentos del gasto cardiaco, la hipovolemia y la sobrecarga de volumen. [[K7 s. 703]]</td></tr>
<tr><td>Insuficiencia mitral (<a href="#/dersler/klinik/03e">03e</a>)</td><td>El manejo se ajusta a la gravedad de la insuficiencia y a la función del ventrículo izquierdo; la frecuencia cardiaca lenta y el aumento agudo de la poscarga agravan la insuficiencia. [[K7 s. 703]]</td></tr>
<tr><td>Estenosis aórtica (<a href="#/dersler/klinik/03f">03f</a>)</td><td>Se mantienen el ritmo sinusal normal, la frecuencia cardiaca, la resistencia vascular y el volumen intravascular; la pérdida de la sístole auricular oportuna, sobre todo con taquicardia, provoca un deterioro rápido. [[K7 s. 703]]</td></tr>
<tr><td>Insuficiencia aórtica (<a href="#/dersler/klinik/03f">03f</a>)</td><td>La bradicardia y el aumento de la RVS incrementan el volumen regurgitante, y la taquicardia puede contribuir a la isquemia; se evita la depresión miocárdica excesiva. [[K7 s. 703]] Se mantiene la precarga compensadora, pero el exceso de líquido provoca con facilidad edema pulmonar. [[K7 s. 703]]</td></tr>
<tr><td>Cardiopatía congénita (<a href="#/dersler/klinik/03g">03g</a>)</td><td>Si la RVS aumenta respecto a la RVP, se acentúa el cortocircuito (shunt) de izquierda a derecha; si la RVP aumenta respecto a la RVS, el de derecha a izquierda. [[K7 s. 703]] Sea cual sea su dirección, cuando hay un cortocircuito se descartan con minuciosidad las burbujas de aire y las partículas en los líquidos intravenosos para evitar una embolia paradójica cerebral o coronaria. [[K7 s. 704]]</td></tr>
<tr><td>Tetralogía de Fallot (<a href="#/dersler/klinik/03g">03g</a>)</td><td>Se mantienen el volumen intravascular y la RVS; se evitan los factores que aumentan la RVP, como la acidosis o una presión excesiva en la vía aérea. [[K7 s. 704]] El cortocircuito de derecha a izquierda ralentiza la captación de los anestésicos inhalatorios y puede acelerar el inicio de acción de los intravenosos. [[K7 s. 704]]</td></tr>
<tr><td>Trasplante cardiaco (<a href="#/dersler/klinik/03h">03h</a>)</td><td>El corazón está totalmente denervado; como no hay aumento reflejo de la frecuencia cardiaca, el paciente es sensible a la vasodilatación rápida. [[K7 s. 704]] Como las neuronas miocárdicas no tienen depósitos de catecolaminas, los vasopresores indirectos, como la efedrina, son menos eficaces que los de acción directa. [[K7 s. 704]]</td></tr>
</tbody></table></div></section>

<section class="wrap blk ders-sec" id="kl03a-neden"><h2>¿Por qué se valora el riesgo cardiaco por separado?</h2>
<p class="intro">Las enfermedades hipertensivas, isquémicas, congénitas y valvulares se cuentan entre las más frecuentes en anestesia y son una causa principal de morbilidad y mortalidad perioperatorias. [[K7 s. 704]]</p>
${kl03aSekil('yuk', 'Cargas que la anestesia y la cirugía imponen a la circulación', 'Seleccione una carga: el modelo animado muestra dónde recae en la circulación; en el «Paciente dependiente del tono simpático», el trazado de presión se hunde cuando la anestesia suprime el tono simpático. [[K7 s. 704]]', 'El corazón, el pulmón y el circuito vascular son esquemáticos; el trazado de presión arterial no es cuantitativo.')}
<p>La respuesta neuroendocrina a la cirugía, los efectos circulatorios de los anestésicos, la intubación endotraqueal, la ventilación con presión positiva, la pérdida de sangre, los desplazamientos de líquido y los cambios de la temperatura corporal suelen imponer una carga adicional a un corazón debilitado. [[K7 s. 704]] La mayoría de los anestésicos deprimen el corazón, dilatan los vasos o hacen ambas cosas. [[K7 s. 704]]</p>
<p>En el paciente que depende de una mayor actividad simpática por insuficiencia cardiaca o por una pérdida aguda de sangre, incluso un anestésico sin efecto circulatorio directo puede causar una depresión circulatoria notable. [[K7 s. 704]] Que la anestesia reduzca la actividad simpática puede conducir a un colapso circulatorio agudo. [[K7 s. 704]]</p>
<div class="cols">
<div class="card"><h3>Cifras</h3><p>El 25–50% de las muertes tras una cirugía no cardiaca se debe a complicaciones cardiovasculares. [[K7 s. 705]] En los pacientes con cardiopatía, los diagnósticos más frecuentes son el IM perioperatorio, el edema pulmonar, la insuficiencia cardiaca sistólica y diastólica, la arritmia, el ictus y el tromboembolismo. [[K7 s. 705]] La cardiopatía adquirida aumenta con la edad; se espera que el número de pacientes de más de 65 años crezca de forma notable en los próximos 20 años. [[K7 s. 705]]</p></div>
<div class="card"><h3>Riesgo cardiaco</h3><p>El riesgo cardiaco es la probabilidad de una complicación cardiaca mortal o que ponga en peligro la vida durante o después de la intervención. [[K7 s. 705]] Los principios de tratamiento del paciente no quirúrgico también valen en el periodo perioperatorio. [[K7 s. 705]]</p></div>
<div class="card"><h3>Importa el uso, no el fármaco</h3><p>La elección del fármaco suele importar poco; lo determinante es cómo se usa y cómo interactúa con la fisiopatología del paciente. [[K7 s. 705]] Para ello hay que conocer la fisiología cardiaca normal, los efectos circulatorios de los fármacos y el tratamiento de la enfermedad. [[K7 s. 704]]</p></div>
<div class="card"><h3>Guías</h3><p>ACC y AHA publican numerosas guías que también se refieren a la sedación y a la anestesia. [[K7 s. 705]] Como las guías cambian con la nueva evidencia, hay que seguir la versión vigente y las guías del país en que se trabaja. [[K7 s. 705]]</p></div>
</div></section>

<section class="wrap blk ders-sec" id="kl03a-oyku"><h2>Anamnesis, capacidad funcional y exploración</h2>
<p class="intro">Según las guías ACC/AHA, el elemento principal que determina la necesidad de una valoración cardiaca adicional es la anamnesis del paciente. [[K7 s. 705]]</p>
${kl03aSekil('met', 'De las actividades diarias a la capacidad funcional', 'Seleccione una actividad: la bola sube al escalón correspondiente a su demanda de energía; el color del escalón indica el resultado en el algoritmo. [[K7 s. 706]][[K7 s. 710]]', 'La altura de los escalones se ha dibujado según los límites de 4 y 10 MET del libro (Tabla 21–1); la posición de las actividades dentro de cada escalón es esquemática.')}
${kl03aSekil('kapasite_res', 'Umbral de 4 MET · Un tramo de escaleras y caminar en llano', 'Examine el límite de 4 MET de capacidad funcional con ejemplos clínicos. [[K7 s. 706]]', '')}
${kl03aSekil('muayene_res', 'Exploración cardiaca preoperatoria y antecedentes de dispositivos', 'Auscultación del foco aórtico, cicatriz infraclavicular izquierda y ECG en reposo. [[K7 s. 706]] [[K7 s. 711]]', '')}
<p>En la anamnesis se pregunta por el desfibrilador automático implantable, los stents coronarios y otras intervenciones; poder realizar las tareas de la vida diaria es un indicador de la capacidad funcional. [[K7 s. 706]] Un paciente mayor con cardiopatía que tolera bien el ejercicio probablemente tiene menos riesgo que otro similar que se queda sin aliento con poco esfuerzo. [[K7 s. 706]]</p>
<div class="cols cols-3">
<div class="card"><h3>Hasta 4 MET</h3><p>Cuidar de sí mismo (comer, vestirse, ir al aseo); moverse por casa; caminar 1–2 manzanas en llano a 3,2–4,8 km/h; tareas domésticas ligeras, como quitar el polvo o lavar los platos. [[K7 s. 706]]</p></div>
<div class="card"><h3>4 MET o más</h3><p>Subir un tramo de escaleras o una cuesta; caminar en llano a 6,4 km/h; correr una distancia corta; fregar suelos, levantar muebles pesados; golf, bolos, baile, tenis de dobles, lanzar una pelota. [[K7 s. 706]]</p></div>
<div class="card"><h3>Más de 10 MET</h3><p>Deportes extenuantes como natación, tenis individual, fútbol americano, baloncesto o esquí. [[K7 s. 706]]</p></div>
</div>
<p>Se pregunta por la enfermedad pulmonar obstructiva, la disminución de la función renal y la diabetes mellitus, que suelen acompañar a la cardiopatía. [[K7 s. 706]] En todo paciente se realiza una exploración física con auscultación del corazón y de los pulmones. [[K7 s. 706]] En el candidato a cirugía electiva, un soplo sistólico áspero que sugiera estenosis aórtica probablemente exija una valoración ecográfica adicional, porque la estenosis aórtica aumenta de forma notable el riesgo de la cirugía no cardiaca. [[K7 s. 706]]</p></section>

<section class="wrap blk ders-sec" id="kl03a-risk"><h2>Situaciones que aumentan el riesgo y obligan a aplazar la cirugía</h2>
<p class="intro">Algunas situaciones aumentan el riesgo perioperatorio; los cuadros cardiacos activos, en cambio, exigen valoración cardiológica y tratamiento intensivo antes de cualquier intervención que no sea de emergencia. [[K7 s. 705–707]]</p>
${kl03aSekil('risk', '¿Factor de riesgo o cuadro activo?', 'Seleccione una situación: se ve la rama que sigue en los dos puntos de decisión y su resultado (aplazamiento, estimación del riesgo de MACE o riesgo bajo). [[K7 s. 705–707]][[K7 s. 710]]', 'Las listas de situaciones están en las tarjetas siguientes.')}
<div class="cols">
<div class="card"><h3>Situaciones asociadas a mayor riesgo</h3><ul>
<li>Cardiopatía isquémica: IM previo, datos en el ECG, dolor torácico [[K7 s. 706]]</li>
<li>Insuficiencia cardiaca congestiva: disnea, edema pulmonar [[K7 s. 707]]</li>
<li>Enfermedad cerebrovascular (ictus) [[K7 s. 707]]</li>
<li>Cirugía de alto riesgo: vascular, torácica [[K7 s. 707]]</li>
<li>Diabetes mellitus [[K7 s. 707]]</li>
<li>Creatinina preoperatoria &gt;2 mg/dL [[K7 s. 707]]</li></ul></div>
<div class="card"><h3>Cuadros cardiacos activos (mayores)</h3><ul>
<li>Síndromes coronarios inestables: IM reciente, angina inestable [[K7 s. 707]]</li>
<li>Insuficiencia cardiaca descompensada [[K7 s. 707]]</li>
<li>Arritmias significativas [[K7 s. 707]]</li>
<li>Valvulopatía grave [[K7 s. 707]]</li></ul>
<p>Un IM se considera «activo» si ocurrió en los últimos 7 días o, con miocardio en riesgo, hace 1 mes o menos. [[K7 s. 707]]</p></div>
</div>
<p>En cambio, un IM antiguo sin miocardio en riesgo se considera de bajo riesgo de infarto perioperatorio tras una cirugía no cardiaca. [[K7 s. 707]] En la práctica la distinción es esta: los factores de riesgo entran en la estimación del riesgo de MACE y se avanza por el algoritmo; ante un cuadro activo, en cambio, lo primero es la valoración cardiológica y el tratamiento, y solo se opera sin demora en caso de emergencia. [[K7 s. 705]][[K7 s. 707]][[K7 s. 710]]</p></section>

<section class="wrap blk ders-sec" id="kl03a-sinif"><h2>Cómo leer las recomendaciones de las guías</h2>
<p class="intro">Las recomendaciones ACC/AHA se dividen en cuatro clases según el equilibrio beneficio-riesgo, y la evidencia en que se apoyan, en tres niveles. [[K7 s. 707]]</p>
${kl03aSekil('sinif', 'Clase de recomendación y nivel de evidencia', 'Seleccione una clase: la balanza se inclina según el equilibrio beneficio-riesgo y el brazo adopta el color del algoritmo; seleccione un nivel: la pirámide muestra la solidez de la evidencia. [[K7 s. 707]][[K7 s. 710]]', 'Las cifras de los pesos de la balanza son esquemáticas; solo muestran el orden >>>, >>, ≥ y «sin beneficio».')}
<div class="tbl-wrap"><table class="tbl"><thead><tr><th>Clase</th><th>Beneficio-riesgo</th><th>Color en el algoritmo</th></tr></thead><tbody>
<tr><td>I</td><td>beneficio &gt;&gt;&gt; riesgo</td><td>verde</td></tr>
<tr><td>IIa</td><td>beneficio &gt;&gt; riesgo</td><td>amarillo</td></tr>
<tr><td>IIb</td><td>beneficio ≥ riesgo</td><td>naranja</td></tr>
<tr><td>III</td><td>sin beneficio o perjudicial</td><td>rojo</td></tr>
</tbody></table></div>
<p>Niveles de evidencia: A, numerosos ensayos aleatorizados; B, datos limitados de ensayos o no aleatorizados; C, consenso de expertos o estudios de casos. [[K7 s. 707]] Los colores se usan en la figura del algoritmo por pasos del libro. [[K7 s. 710]] En el algoritmo, el recuadro «sin pruebas adicionales (clase III: sin beneficio)» indica que la prueba no aporta beneficio a ese paciente; la clase I, en cambio, indica lo que hay que hacer. [[K7 s. 707]][[K7 s. 709–710]]</p>
<h3>Recomendaciones de clase I</h3><ol>
<li>El paciente que necesita una cirugía no cardiaca de emergencia pasa a quirófano con vigilancia perioperatoria y manejo posoperatorio de los factores de riesgo. [[K7 s. 707]]</li>
<li>El paciente con un cuadro cardiaco activo es valorado por un cardiólogo y tratado según las guías ACC/AHA. [[K7 s. 707]]</li>
<li>El paciente que va a someterse a una intervención de bajo riesgo pasa a cirugía. [[K7 s. 707]]</li>
<li>El paciente con baja tolerancia al ejercicio (&lt;4 MET) y sin factores de riesgo conocidos pasa a cirugía. [[K7 s. 707]]</li></ol></section>

<section class="wrap blk ders-sec" id="kl03a-adim"><h2>Valoración en siete pasos en la enfermedad coronaria</h2>
<p class="intro">El algoritmo estima el riesgo de eventos cardiacos adversos mayores (MACE; p. ej., muerte perioperatoria o IM) considerando conjuntamente la naturaleza de la cirugía y las características del paciente. [[K7 s. 707–708]]</p>
${kl03aSekil('algoritma', 'Valoración cardiaca perioperatoria por pasos', 'Seleccione una vía del paciente: el marcador del paciente avanza por los puntos de decisión (rombos) hasta la acción correspondiente. [[K7 s. 709–710]]', 'Los colores indican la clase de recomendación: I verde, IIa amarillo, IIb naranja, III rojo. [[K7 s. 710]]')}
<ol class="iskelet">
<li><b>Urgencia.</b> En el paciente con factores de riesgo de enfermedad arterial coronaria (EAC) o con EAC conocida, primero se determina la urgencia de la cirugía; si es una emergencia, se identifican los factores de riesgo clínicos que afectarán al manejo y se pasa a cirugía con la vigilancia y el manejo adecuados. [[K7 s. 710]] En caso de insuficiencia cardiaca sintomática, valvulopatía o arritmia, se consultan las secciones correspondientes de la guía. [[K7 s. 710]]</li>
<li><b>Síndrome coronario agudo.</b> Si la cirugía es urgente o electiva, se busca un SCA; si existe, el paciente se envía a cardiología para recibir el tratamiento médico que recomiendan las guías (GDMT) para la angina inestable, el IAMSEST y el IAMCEST; tras el tratamiento se vuelve al paso 3. [[K7 s. 709–710]]</li>
<li><b>Riesgo de MACE.</b> Si hay factores de riesgo de EAC estable, se estima el riesgo clínico y quirúrgico combinado: la calculadora de riesgo NSQIP del American College of Surgeons o el índice de riesgo cardiaco revisado (RCRI), junto con el riesgo de la cirugía. [[K7 s. 708]][[K7 s. 710]] La cirugía oftalmológica de riesgo muy bajo conlleva un riesgo bajo incluso con varios factores de riesgo, y la cirugía vascular mayor, un riesgo elevado incluso con pocos factores. [[K7 s. 710]]</li>
<li><b>Riesgo bajo (&lt;1%).</b> No hace falta ninguna prueba adicional (prueba de clase III: sin beneficio); el paciente pasa a cirugía. [[K7 s. 709–710]]</li>
<li><b>Riesgo elevado.</b> La capacidad funcional se determina con una medida objetiva o con el índice de estado de actividad de Duke (DASI). [[K7 s. 710]] Con capacidad moderada, buena o excelente (&gt;4 MET) se pasa a cirugía sin más valoración: clase IIa para la excelente (&gt;10 MET) y clase IIb para la moderada o buena (4–10 MET). [[K7 s. 709–710]]</li>
<li><b>Capacidad baja o desconocida (&lt;4 MET).</b> Se comenta con el paciente y con el equipo perioperatorio si una prueba adicional cambiaría la decisión (realizar la cirugía prevista, aceptar una cirugía de derivación coronaria o una ICP) o la atención. [[K7 s. 710]] Si la cambiara, es adecuada una prueba de estrés farmacológica (clase IIa); en el paciente de capacidad desconocida, una prueba de esfuerzo puede ser razonable. [[K7 s. 709–710]] Si la prueba es anormal, se valoran la coronariografía y la revascularización según la extensión de las anomalías detectadas (revascularización de clase I según las guías); después se procede a la cirugía con GDMT o se adopta una estrategia alternativa. [[K7 s. 709–710]] Si la prueba es normal, se pasa a cirugía con GDMT. [[K7 s. 710]]</li>
<li><b>Si la prueba no va a cambiar la decisión.</b> Se pasa a cirugía con GDMT o se considera una estrategia alternativa: tratamiento no invasivo de la enfermedad que motivó la indicación quirúrgica (p. ej., radioterapia en el cáncer) o paliación. [[K7 s. 710]]</li></ol>
<p>La lógica del algoritmo se basa en dos umbrales: no se hace ninguna prueba si el riesgo de MACE es inferior al 1% o si la capacidad supera los 4 MET. [[K7 s. 710]] La prueba se solicita solo si su resultado va a cambiar la decisión del paciente o del equipo; de lo contrario, el paciente pasa a cirugía con GDMT. [[K7 s. 710]]</p>
<p>Las guías dan además recomendaciones para la insuficiencia cardiaca, las valvulopatías y las arritmias; se encuentran en las lecciones <a href="#/dersler/klinik/03d">03d</a>, <a href="#/dersler/klinik/03e">03e</a> y <a href="#/dersler/klinik/03f">03f</a>. [[K7 s. 710]]</p>
<div class="note plain"><b>Nota del Atlas · Guía actual.</b> El libro recoge el algoritmo ACC/AHA de 2014; este enfoque se ha actualizado con la guía AHA/ACC de 2024. Para el EDAIC conviene conocer también la guía europea de la ESC de 2022 sobre cirugía no cardiaca.</div></section>

<section class="wrap blk ders-sec" id="kl03a-test"><h2>Pruebas preoperatorias adicionales: ¿cuándo son útiles?</h2>
<p class="intro">Una prueba adicional se realiza si su resultado va a cambiar el manejo; el cribado sistemático antes de una cirugía de bajo riesgo no aporta beneficio. [[K7 s. 711]]</p>
${kl03aSekil('test', 'Pruebas adicionales según el perfil del paciente', 'Seleccione un perfil de paciente: se resalta su columna en el mapa de calor; cada prueba se colorea como adecuada, posiblemente adecuada o sin beneficio. [[K7 s. 711]]', 'La fuerza de la recomendación se muestra en tres grados según la redacción de la tabla del libro (Tabla 21–2); una celda vacía indica que la tabla no da recomendación para ese perfil.')}
${kl03aSekil('stres_res', 'Montaje de la ecocardiografía de estrés con dobutamina', 'En el paciente con riesgo elevado y baja capacidad, se realiza una prueba de estrés farmacológica si va a cambiar la decisión. [[K7 s. 710–711]]', '')}
<div class="tbl-wrap"><table class="tbl"><thead><tr><th>Prueba</th><th>Adecuada</th><th>Puede ser adecuada / puede considerarse</th><th>Sin beneficio</th></tr></thead><tbody>
<tr><td>ECG de 12 derivaciones en reposo</td><td>Cardiopatía coronaria conocida o cardiopatía estructural importante (salvo en la cirugía de bajo riesgo)</td><td>Paciente asintomático (salvo en la cirugía de bajo riesgo)</td><td>ECG sistemático en el paciente asintomático que va a someterse a una cirugía de bajo riesgo</td></tr>
<tr><td>Función del ventrículo izquierdo</td><td>Disnea de causa desconocida; insuficiencia cardiaca con disnea que empeora o con cambio clínico</td><td>Reevaluación en el paciente clínicamente estable</td><td>Valoración sistemática</td></tr>
<tr><td>Prueba de esfuerzo (isquemia y capacidad)</td><td>Riesgo elevado + capacidad excelente: cirugía sin prueba</td><td>Riesgo elevado + capacidad desconocida: prueba para determinar la capacidad si va a cambiar el manejo; capacidad moderada o buena: cirugía sin prueba; capacidad baja o desconocida: prueba de imagen cardiaca para detectar isquemia</td><td>Prueba de estrés no invasiva sistemática antes de una cirugía de bajo riesgo</td></tr>
<tr><td>Prueba de esfuerzo cardiopulmonar</td><td>–</td><td>Intervención de riesgo elevado</td><td>–</td></tr>
<tr><td>Prueba de estrés farmacológica (ecocardiografía de estrés con dobutamina o imagen de perfusión miocárdica)</td><td>Riesgo elevado + capacidad baja, si va a cambiar el manejo</td><td>–</td><td>Cribado sistemático antes de una cirugía de bajo riesgo</td></tr>
<tr><td>Coronariografía</td><td>–</td><td>–</td><td>Coronariografía preoperatoria sistemática</td></tr>
</tbody></table></div>
<p>La tabla repite dos reglas: en la cirugía de bajo riesgo, el ECG sistemático y la prueba de estrés no invasiva no aportan beneficio; si el riesgo es elevado, la elección de la prueba depende de la capacidad funcional y de cómo influya el resultado en el manejo. [[K7 s. 711]] En el paciente con capacidad funcional moderada, buena o excelente, se puede pasar a cirugía sin prueba de esfuerzo; en el de capacidad baja, si va a cambiar el manejo, se elige la prueba de estrés farmacológica. [[K7 s. 711]]</p></section>

<section class="wrap blk ders-sec" id="kl03a-kah"><h2>Enfermedad coronaria: ¿cuándo operar tras un IM y qué dice la troponina?</h2>
<p class="intro">Cuanto menor es el intervalo entre el IM y la cirugía no cardiaca, mayor es el riesgo perioperatorio. [[K7 s. 707]][[K7 s. 712]]</p>
${kl03aSekil('mi', 'Tiempo desde el IM', 'Ajuste el día con el control deslizante y elija si hay o no miocardio en riesgo: en el corte del ventrículo izquierdo se ven el infarto y el miocardio en riesgo que lo rodea, y en la franja, en qué banda de tiempo se encuentra el paciente. [[K7 s. 707]][[K7 s. 712]]', 'El corte y el eje temporal son esquemáticos (eje no proporcional); los umbrales del libro son 7 días, 1 mes, 60 días y 6 meses.')}
<p>Tras un IM no tratado con intervención coronaria, se recomienda que pasen al menos 60 días antes de una cirugía no cardiaca; un IM en los 6 meses previos a la cirugía se asocia a una mayor mortalidad perioperatoria. [[K7 s. 712]] La edad avanzada y la fragilidad también aumentan el riesgo de síndrome coronario agudo y de ictus. [[K7 s. 712]]</p>
<p>Tras la cirugía, la troponina está elevada en un número sorprendente de pacientes asintomáticos; este hallazgo indica lesión miocárdica aunque no haya otra prueba de IM y señala que el riesgo está claramente aumentado. [[K7 s. 712]] A quién medirle la troponina y qué hacer con el paciente cuyo resultado es «positivo» es objeto de debate. [[K7 s. 712]] El tratamiento y la preparación preoperatoria del paciente con cardiopatía isquémica se explican en la lección <a href="#/dersler/klinik/03c">03c</a>.</p>
<div class="note plain"><b>Nota del Atlas · Troponina.</b> El libro deja el cribado con troponina como tema controvertido. La guía ESC de 2022 recomienda medir la troponina de alta sensibilidad antes de la cirugía de riesgo intermedio y alto, y a las 24 y 48 horas después, en los pacientes con enfermedad cardiovascular o factores de riesgo (incluida la edad de 65 años o más).</div></section>

<section class="wrap blk ders-sec" id="kl03a-p1"><h2>Part I · Verdadero/Falso múltiple</h2>
<p>Valore cada afirmación por separado.</p>
<div class="viz"><div data-viz="mtf" data-q="kl03a-1"></div></div>
<div class="viz"><div data-viz="mtf" data-q="kl03a-2"></div></div>
<div class="viz"><div data-viz="mtf" data-q="kl03a-3"></div></div></section>

<section class="wrap blk ders-sec" id="kl03a-p2"><h2>Part II · SOE 3 · Anestesia clínica</h2>
<div class="card soe-soru"><h3>Pregunta inicial</h3><p>Un paciente de 72 años, con un IM hace cuatro años, diabético y con una creatinina de 2,3 mg/dL, se prepara para una cirugía aórtica abierta electiva. No puede subir un tramo de escaleras sin descansar. Explique paso a paso su valoración cardiaca antes de la operación.</p></div>
<h3>Esquema de respuesta</h3><ol class="iskelet">
<li>Primero pregunto por la urgencia de la cirugía y por si existe un cuadro activo, como SCA, insuficiencia cardiaca descompensada, arritmia significativa o valvulopatía grave. [[K7 s. 707]][[K7 s. 710]]</li>
<li>En la anamnesis busco stents, DAI e intervenciones previas; en la exploración, los ruidos cardiacos y pulmonares y un soplo que sugiera estenosis aórtica. [[K7 s. 706]]</li>
<li>La cardiopatía isquémica, la diabetes, la creatinina &gt;2 mg/dL y la cirugía vascular son factores de riesgo; estimo el riesgo de MACE como elevado combinando el NSQIP o el RCRI con el riesgo de la cirugía. [[K7 s. 706–710]]</li>
<li>Que no pueda subir un tramo de escaleras sugiere una capacidad inferior a 4 MET; por ello continúo con el paso 6. [[K7 s. 706]][[K7 s. 710]]</li>
<li>Si la prueba va a cambiar la decisión del paciente o del equipo, solicito una prueba de estrés farmacológica; si es anormal, planteo coronariografía y revascularización, y si es normal, cirugía con GDMT. [[K7 s. 710]]</li>
<li>En la enfermedad coronaria conocida, el ECG en reposo es adecuado; no solicito valoración sistemática del VI ni coronariografía sistemática. [[K7 s. 711]]</li>
<li>Sé que, tras la operación, la elevación asintomática de troponina se asocia a lesión miocárdica y a mayor riesgo, pero que su manejo es controvertido. [[K7 s. 712]]</li></ol>
<div class="note"><b>Dibuje/Explique.</b> Dibuje el algoritmo de siete pasos con las ramas urgencia → SCA → riesgo de MACE → umbral del 1% → umbral de 4 MET → si la prueba cambia o no la decisión; escriba las clases de recomendación en las ramas. [[K7 s. 709–710]]</div>
<h3>Posibles preguntas adicionales</h3><ul><li>¿Qué haría si el paciente hubiera tenido un IM hace una semana?</li><li>¿Qué significan las clases de recomendación y los niveles de evidencia?</li><li>¿Cómo cambiaría su enfoque en el mismo paciente si fuera a someterse a una cirugía oftalmológica?</li><li>¿Qué alternativas hay en el paciente con cáncer cuya prueba de estrés es anormal?</li></ul></section>

<section class="wrap blk ders-sec" id="kl03a-ozet"><h2>Resumen</h2><ul class="ozet">
<li>El 25–50% de las muertes tras una cirugía no cardiaca se debe a causas cardiovasculares; la base de la valoración es la anamnesis, la capacidad funcional y la exploración. [[K7 s. 705–706]]</li>
<li>El síndrome coronario inestable, la insuficiencia cardiaca descompensada, la arritmia significativa y la valvulopatía grave obligan a aplazar la cirugía que no sea de emergencia. [[K7 s. 707]]</li>
<li>El riesgo de MACE se estima conjuntamente con la cirugía y las características del paciente; si el riesgo es &lt;1% o la capacidad &gt;4 MET, no hace falta ninguna prueba adicional. [[K7 s. 710]]</li>
<li>Con capacidad baja o desconocida, la prueba solo se hace si va a cambiar la decisión o la atención; no se recomiendan la valoración sistemática del VI ni la coronariografía sistemática. [[K7 s. 710–711]]</li>
<li>Tras un IM no tratado con intervención coronaria se esperan al menos 60 días; la elevación asintomática de troponina tras la operación indica un riesgo aumentado. [[K7 s. 712]]</li></ul>
<div data-viz="tamam" data-modul="klinik" data-bolum="03a"></div>
<nav class="ders-gec" aria-label="Entre lecciones"><a href="#/dersler/klinik/02d">← Vía aérea quirúrgica, extubación, complicaciones y manejo de la vía aérea difícil</a><a href="#/dersler/klinik/03b">Siguiente: Hipertensión: fisiopatología y manejo perioperatorio →</a></nav></section>`
};
