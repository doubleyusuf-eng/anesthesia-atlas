VERI.sorular = VERI.sorular || {};
VERI.sorular['kl03b-1'] = {
  no: 1, kagit: 'Paper B · Anestesia clínica', kok: 'Definición y fisiopatología de la hipertensión', kaynak: '[[K7 s. 713–714]]',
  onermeler: [
    {t:'La hipertensión esencial representa aproximadamente la mitad de los casos.', d:false, n:'La hipertensión esencial supone el 80–95% de los casos; la hipertensión secundaria es menos frecuente. [[K7 s. 714]]'},
    {t:'Según la guía ACC de 2017, 125/75 mm Hg se sitúa en la categoría de «presión arterial elevada».', d:true, n:'Una sistólica de 120–129 mm Hg con diastólica inferior a 80 mm Hg es presión arterial elevada. [[K7 s. 713]]'},
    {t:'El criterio que distingue la emergencia hipertensiva de la urgencia hipertensiva es una presión superior a 220/130 mm Hg.', d:false, n:'En ambas la presión supera 180/120 mm Hg; lo que define la emergencia es el papiledema, la encefalopatía u otro daño orgánico. [[K7 s. 713]]'},
    {t:'En la evolución de la hipertensión esencial el gasto cardiaco aumenta progresivamente mientras la resistencia vascular sistémica vuelve a la normalidad.', d:false, n:'Al contrario: el gasto vuelve a la normalidad o permanece normal, mientras que la resistencia vascular sistémica es anormalmente alta. [[K7 s. 714]]'},
    {t:'En la hipertensión de larga evolución los límites de la autorregulación cerebral pueden situarse en un rango de presión media de 110–180 mm Hg.', d:true, n:'La autorregulación se desplaza a la derecha; el flujo sanguíneo cerebral normal se mantiene a presiones altas. [[K7 s. 714]]'}
  ]
};
VERI.sorular['kl03b-2'] = {
  no: 2, kagit: 'Paper B · Anestesia clínica', kok: 'Evaluación preoperatoria del paciente hipertenso', kaynak: '[[K7 s. 712–720]]',
  onermeler: [
    {t:'Las presiones inferiores a 180 mm Hg de sistólica y 110 mm Hg de diastólica no se han asociado con un mayor riesgo perioperatorio.', d:true, n:'El libro señala que por debajo de estos umbrales no se ha descrito un aumento del riesgo perioperatorio. [[K7 s. 712]]'},
    {t:'El diagnóstico de hipertensión puede establecerse con una sola medición preoperatoria.', d:false, n:'El diagnóstico debe confirmarse con el antecedente de mediciones elevadas sostenidas. [[K7 s. 713]]'},
    {t:'En un paciente que toma diuréticos, asintomático y sin digoxina, un potasio de 3,2 mEq/L no requiere reposición.', d:true, n:'La hipopotasemia de 3–3,5 mEq/L es frecuente con diuréticos y no empeora el resultado; la reposición se hace si hay síntomas o si el paciente toma digoxina. [[K7 s. 720]]'},
    {t:'Los crepitantes pulmonares y el galope S3 son signos tardíos de insuficiencia cardiaca congestiva.', d:true, n:'El galope S4 es frecuente en la HVI; los crepitantes y el S3, en cambio, son signos tardíos que indican insuficiencia cardiaca. [[K7 s. 719]]'},
    {t:'Un ECG normal descarta la hipertrofia ventricular izquierda.', d:false, n:'Un ECG normal no descarta ni la enfermedad arterial coronaria ni la HVI; la prueba sensible para la HVI es la ecocardiografía. [[K7 s. 720]]'}
  ]
};
VERI.sorular['kl03b-3'] = {
  no: 3, kagit: 'Paper B · Anestesia clínica', kok: 'Manejo intraoperatorio y posoperatorio de la presión arterial', kaynak: '[[K7 s. 721–724]]',
  onermeler: [
    {t:'La ketamina sola es el agente de elección para la inducción en el paciente hipertenso.', d:false, n:'La ketamina sola puede provocar una hipertensión marcada; una dosis pequeña de benzodiazepina o propofol atenúa su efecto simpático. [[K7 s. 722]]'},
    {t:'En un paciente que recibe simpaticolíticos antes de la cirugía, la respuesta a la efedrina puede estar reducida.', d:true, n:'En este paciente, una dosis pequeña de fenilefrina de acción directa (25–50 mcg) puede ser útil para la hipotensión. [[K7 s. 722]]'},
    {t:'En la enfermedad broncoespástica, el nicardipino o el clevidipino pueden preferirse a un β-bloqueante.', d:true, n:'El bloqueo β está relativamente contraindicado en la enfermedad reactiva de la vía aérea. [[K7 s. 723]]'},
    {t:'El labetalol no provoca taquicardia refleja.', d:true, n:'El bloqueo adrenérgico α y β combinado evita la taquicardia refleja; la hidralazina, en cambio, puede provocarla. [[K7 s. 723]]'},
    {t:'En el paciente hipertenso con disfunción renal que va a someterse a una intervención de más de 2 h, suele recomendarse vigilar la diuresis con sonda urinaria.', d:true, n:'El libro recomienda monitorizar la diuresis con una sonda vesical permanente en pacientes con disfunción renal previa que van a someterse a intervenciones de más de 2 h. [[K7 s. 721]]'}
  ]
};

const KL03B_NAV = [
  ['tanim','Definición'], ['pato','Fisiopatología'], ['ilac','Tratamiento a largo plazo'], ['preop','Preoperatorio'],
  ['induksiyon','Inducción'], ['hiper','HTA intraoperatoria'], ['postop','Posoperatorio'],
  ['p1','Part I'], ['p2','Part II'], ['ozet','Resumen']
];

SAYFALAR['dersler/klinik/03b'] = {
  grup: 'dersler', eyebrow: 'Anestesia clínica · Capítulo 3 · Lección 03b', baslik: 'Hipertensión: fisiopatología y manejo perioperatorio',
  lede: 'Si un paciente llega la mañana de la cirugía con 185/115 mm Hg, ¿es más seguro aplazar o operar? ¿Por qué en la inducción la presión primero cae y luego se dispara? [[K7 s. 712]][[K7 s. 721]]',
  html: `
<nav class="wrap ders-nav" aria-label="En esta lección">${KL03B_NAV.map(([id, ad]) => `<button type="button" data-scroll="kl03b-${id}">${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="kl03b-tanim"><h2>¿Con qué frecuencia se presenta y cómo se clasifica?</h2>
<p class="intro">La hipertensión es la anomalía médica preoperatoria más frecuente en los pacientes quirúrgicos; su prevalencia general es del 20–25%. [[K7 s. 712]]</p>
<div class="viz"><div class="viz-head"><h3>Introduzca la presión y vea la categoría</h3></div><div data-viz="kl03b_evre"></div><p class="viz-cap">Modifique los valores sistólico y diastólico; el punto cae en la categoría ACC de 2017 y las líneas discontinuas marcan el umbral de riesgo perioperatorio (180/110 mm Hg). [[K7 s. 712–713]]</p><p class="viz-foot">Los límites de las categorías proceden del libro; la categoría se asigna según el más grave de los valores sistólico y diastólico (véase la nota siguiente).</p></div>
<p>Es una de las principales causas de muerte y discapacidad en la mayoría de las sociedades occidentales; entre quienes acuden a cirugía electiva, una parte está bien tratada y muchos no lo están. [[K7 s. 712]] La hipertensión no controlada de larga evolución acelera la aterosclerosis y el daño orgánico; es uno de los principales factores de riesgo de las enfermedades cardiacas, cerebrales, renales y vasculares. [[K7 s. 712]]</p>
<ul><li><b>Complicaciones.</b> Infarto de miocardio (IM), insuficiencia cardiaca congestiva, ictus, insuficiencia renal, enfermedad oclusiva periférica y disección aórtica. [[K7 s. 712]] La hipertrofia ventricular izquierda (HVI) concéntrica puede ser un importante predictor de mortalidad cardiaca. [[K7 s. 712]]</li>
<li><b>Medición.</b> La presión arterial depende de la postura, la hora del día, el estado de ánimo, la actividad reciente, los fármacos, el dispositivo y la técnica. [[K7 s. 713]] El diagnóstico no se establece con una sola medición preoperatoria, sino que se confirma con el antecedente de mediciones elevadas sostenidas. [[K7 s. 713]]</li>
<li><b>Ansiedad y dolor.</b> También en la persona normal pueden elevar algo la presión; en quien tiene antecedente de hipertensión, el aumento preoperatorio suele ser mayor. [[K7 s. 713]]</li></ul>
<p>Existe una relación directa y continua entre las presiones diastólica y sistólica y la mortalidad; por eso la definición es arbitraria y varía según la guía. [[K7 s. 713]] El libro utiliza la guía ACC de 2017:</p>
<div class="tbl-wrap"><table class="tbl"><thead><tr><th>Categoría</th><th>Sistólica (mm Hg)</th><th>Diastólica (mm Hg)</th></tr></thead><tbody>
<tr><td>Normal</td><td>&lt; 120</td><td>&lt; 80</td></tr>
<tr><td>Presión arterial elevada</td><td>120–129</td><td>&lt; 80</td></tr>
<tr><td>Hipertensión de estadio 1</td><td>130–139</td><td>80–89</td></tr>
<tr><td>Hipertensión de estadio 2</td><td>&gt; 140</td><td>&gt; 90</td></tr>
<tr><td>Urgencia hipertensiva</td><td colspan="2">&gt; 180/120; sin signos de daño orgánico (p. ej., encefalopatía hipertensiva, insuficiencia cardiaca) [[K7 s. 713]]</td></tr>
<tr><td>Emergencia hipertensiva</td><td colspan="2">&gt; 180/120; con frecuencia papiledema, encefalopatía u otro daño orgánico [[K7 s. 713]]</td></tr>
</tbody></table></div>
<div class="note plain"><b>Nota del Atlas.</b> El libro define los estadios con «y» y el estadio 2 como &gt; 140/&gt; 90 mm Hg. En la guía ACC/AHA de 2017 basta uno de los dos criterios, sistólico o diastólico, y el estadio 2 es ≥ 140 o ≥ 90 mm Hg.</div></section>

<section class="wrap blk ders-sec" id="kl03b-pato"><h2>Fisiopatología: resistencia, hipertrofia y autorregulación desplazada</h2>
<p class="intro">El 80–95% de los casos son hipertensión esencial (idiopática); el resto es secundario a otra enfermedad. [[K7 s. 713–714]]</p>
<div class="viz"><div class="viz-head"><h3>La curva de autorregulación cerebral se desplaza a la derecha</h3></div><div data-viz="kl03b_otoreg"></div><p class="viz-cap">Desplace la presión arterial media: observe que en el hipertenso de larga evolución la meseta se desplaza a 110–180 mm Hg y que el flujo cae cuando la presión baja del límite inferior. [[K7 s. 714]][[K7 s. 718]]</p><p class="viz-foot">La forma de las curvas y la posición de la curva normotensa son esquemáticas; para los límites normales, véase Fisiología 48.</p></div>
<p>En el paciente hipertenso el flujo sanguíneo cerebral normal se mantiene a presiones altas, es decir, el cerebro se ha adaptado a la presión alta. [[K7 s. 714]] Por eso, bajar la presión rápidamente hasta la «normalidad» puede comprometer la perfusión cerebral. [[K7 s. 718]] El tratamiento eficaz puede retrasar este desplazamiento y a veces revertirlo; en el paciente controlado la curva vuelve a desplazarse hacia la izquierda. [[K7 s. 714]] Fisiología de la autorregulación: <a href="#/dersler/fizyoloji/48">Flujo sanguíneo cerebral →</a></p>
<ul><li><b>Causas secundarias.</b> Enfermedad renal, estenosis de la arteria renal, hiperaldosteronismo primario, enfermedad de Cushing, acromegalia, feocromocitoma, embarazo y tratamiento estrogénico. [[K7 s. 713–714]]</li>
<li><b>Hemodinámica.</b> Al inicio pueden estar anormalmente altos el gasto cardiaco, la resistencia vascular sistémica (RVS) o ambos. [[K7 s. 714]] Con la evolución el gasto vuelve a la normalidad o permanece normal, mientras que la RVS aumenta de forma anormal. [[K7 s. 714]]</li>
<li><b>Corazón.</b> El aumento crónico de la poscarga conduce a HVI concéntrica y a alteración de la función diastólica. [[K7 s. 714]]</li>
<li><b>Mecanismos celulares.</b> Hipertrofia vascular, hiperinsulinemia, aumento anormal del calcio intracelular y aumento del sodio intracelular en el músculo liso vascular y en las células de los túbulos renales. [[K7 s. 714]]</li>
<li><b>Neurohumoral.</b> En algunos pacientes hay hiperactividad simpática y respuesta aumentada a los agonistas simpáticos; puede observarse una respuesta exagerada a vasopresores y vasodilatadores. [[K7 s. 714]] La hiperactividad del sistema renina–angiotensina–aldosterona parece importante en la hipertensión acelerada. [[K7 s. 714]]</li></ul></section>

<section class="wrap blk ders-sec" id="kl03b-ilac"><h2>Tratamiento a largo plazo y efectos adversos relevantes para la anestesia</h2>
<p class="intro">El tratamiento farmacológico eficaz reduce la progresión de la hipertensión y la frecuencia de ictus, insuficiencia cardiaca congestiva, enfermedad arterial coronaria (EAC) y daño renal. [[K7 s. 714]]</p>
<div class="viz"><div class="viz-head"><h3>¿Dónde actúan los fármacos y cuál causa cada efecto adverso?</h3></div><div data-viz="kl03b_ilac"></div><p class="viz-cap">Seleccione un problema encontrado en la evaluación preoperatoria; se ilumina el sitio de acción de la clase capaz de causarlo en la nefrona, la terminación simpática y la arteriola, el corazón y el sistema renina–angiotensina. [[K7 s. 716–720]]</p><p class="viz-foot">Los sitios de acción proceden de la tabla resumen de fármacos del libro y las asociaciones, de la tabla de efectos adversos a largo plazo [[K7 s. 716–719]]; el dibujo es esquemático.</p></div>
<p>El tratamiento eficaz puede retrasar, y a veces revertir, cambios asociados como la HVI y la autorregulación cerebral alterada. [[K7 s. 714]]</p>
<ol><li><b>Medidas no farmacológicas.</b> Se intentan primero intervenciones como la dieta y la pérdida de peso. [[K7 s. 713]]</li>
<li><b>Fármaco de primera línea.</b> Tiazida, inhibidor de la ECA (IECA), antagonista de los receptores de la angiotensina II (ARA-II) o bloqueante de los canales de calcio (BCC). [[K7 s. 713]] En el estadio 1 a veces basta un solo fármaco; las guías y los estudios de resultados respaldan los tres primeros y la enfermedad concomitante orienta la elección. [[K7 s. 714]]</li>
<li><b>Agente adicional.</b> Si es necesario se añaden agentes secundarios, como un β-bloqueante. [[K7 s. 713]] En la hipertensión moderada–grave suelen hacer falta dos o tres fármacos; si uno solo no basta, diurético + β-bloqueante + IECA suele ser eficaz. [[K7 s. 714]]</li></ol>
<p>El IECA (o el ARA-II) prolonga la supervivencia en la insuficiencia cardiaca, la disfunción ventricular izquierda o el IM previo. [[K7 s. 714–715]] El anestesiólogo debe conocer el nombre, el mecanismo de acción y los efectos adversos de los fármacos más habituales. [[K7 s. 715]] Farmacología detallada: <a href="#/dersler/farmakoloji/17">Antihipertensivos →</a></p>
<div class="tbl-wrap"><table class="tbl"><thead><tr><th>Clase (ejemplo)</th><th>Acción</th><th>Toxicidad y efectos adversos a largo plazo</th></tr></thead><tbody>
<tr><td>Tiazida (hidroclorotiazida, clortalidona)</td><td>Bloquea el cotransportador Na/Cl en el túbulo contorneado distal; reduce el volumen sanguíneo y sus efectos vasculares no se comprenden del todo; se usa en la hipertensión y la insuficiencia cardiaca leve. [[K7 s. 716]]</td><td>Hipopotasemia, hiponatremia, hiperglucemia, hiperuricemia, hipomagnesemia, hiperlipidemia, hipercalcemia. [[K7 s. 719]]</td></tr>
<tr><td>Diurético de asa (furosemida)</td><td>Bloquea el cotransportador Na/K/Cl en el asa de Henle; es similar a la tiazida, pero más eficaz. Se usa en la hipertensión grave y la insuficiencia cardiaca. [[K7 s. 716]]</td><td>Hipopotasemia, hiperglucemia, hipocalcemia, hipomagnesemia, alcalosis metabólica. [[K7 s. 719]]</td></tr>
<tr><td>Ahorrador de potasio (espironolactona, eplerenona)</td><td>Bloquea el receptor de aldosterona en el túbulo colector; aumenta la excreción de Na y disminuye la de K; reduce la mortalidad en la insuficiencia cardiaca. [[K7 s. 716]]</td><td>Hiperpotasemia. [[K7 s. 719]]</td></tr>
<tr><td>Agonista α₂ central (clonidina, metildopa)</td><td>Reduce la actividad simpática eferente de origen central y la liberación de noradrenalina; la clonidina existe también en parche y se usa en la abstinencia de sustancias. [[K7 s. 716]]</td><td>Hipotensión postural, sedación, sequedad de boca, depresión, menor necesidad de anestésico, bradicardia, hipertensión de rebote; con metildopa, Coombs positivo, anemia hemolítica y hepatitis. [[K7 s. 716]][[K7 s. 719]]</td></tr>
<tr><td>Bloqueantes de las terminaciones nerviosas (reserpina, guanetidina)</td><td>La reserpina agota los depósitos de neurotransmisores, su efecto dura días y apenas se usa; la guanetidina impide la liberación de aminas. [[K7 s. 716]]</td><td>Depresión psiquiátrica y trastorno gastrointestinal (reserpina); hipotensión ortostática grave y disfunción sexual (guanetidina). [[K7 s. 716]] En este grupo, hipotensión postural, diarrea y retención de líquidos. [[K7 s. 719]]</td></tr>
<tr><td>α₁-bloqueante (prazosina, terazosina, doxazosina)</td><td>Impide la vasoconstricción simpática y reduce el tono prostático; se usa también en la hiperplasia prostática benigna. [[K7 s. 716]]</td><td>Hipotensión postural, taquicardia, retención de líquidos. [[K7 s. 716]][[K7 s. 719]]</td></tr>
<tr><td>β-bloqueante (metoprolol y atenolol, β₁-selectivos; propranolol, no selectivo; el carvedilol bloquea también α; el nebivolol libera NO)</td><td>Reduce el estímulo simpático cardiaco y la secreción de renina; hipertensión, insuficiencia cardiaca, enfermedad coronaria. [[K7 s. 716]]</td><td>Bradicardia, bloqueo de la conducción, depresión miocárdica, mayor tono bronquial, sedación, fatiga, depresión. [[K7 s. 719]]</td></tr>
<tr><td>BCC (verapamilo, diltiazem; nifedipino, amlodipino)</td><td>El verapamilo y el diltiazem reducen además la frecuencia cardiaca y el gasto; las dihidropiridinas bloquean los canales vasculares más que los cardiacos. [[K7 s. 717]]</td><td>Depresión cardiaca, bradicardia, bloqueo de la conducción (verapamilo, diltiazem); edema periférico, taquicardia (nifedipino); potenciación del bloqueo no despolarizante. [[K7 s. 719]]</td></tr>
<tr><td>Vasodilatador directo (hidralazina, minoxidil)</td><td>La hidralazina actúa liberando NO y el minoxidil abriendo canales de K; dilatan las arteriolas más que las venas. [[K7 s. 717]]</td><td>Taquicardia refleja, angina, retención de líquidos, cefalea; síndrome lupoide (hidralazina); derrame pleural o pericárdico, hipertricosis (minoxidil). [[K7 s. 717]][[K7 s. 719]]</td></tr>
<tr><td>IECA (captopril, etc.)</td><td>Reduce la angiotensina II, la vasoconstricción y la aldosterona y aumenta la bradicinina; hipertensión, insuficiencia cardiaca, diabetes. [[K7 s. 717]]</td><td>Tos, angioedema, taquicardia refleja, retención de líquidos, disfunción renal, hiperpotasemia, depresión de la médula ósea (captopril); teratogénico. [[K7 s. 717]][[K7 s. 719]]</td></tr>
<tr><td>Inhibidor de la renina (aliskiren)</td><td>Inhibe la enzima renina; reduce la angiotensina I, la II y la aldosterona. [[K7 s. 717]]</td><td>Hiperpotasemia, disfunción renal; posible teratógeno. [[K7 s. 717]]</td></tr>
<tr><td>ARA-II (losartán, etc.)</td><td>Bloquea el receptor AT₁; la bradicinina no aumenta. [[K7 s. 717]]</td><td>Hipotensión, insuficiencia renal en la estenosis bilateral de la arteria renal, hiperpotasemia; la tos es menos frecuente que con los IECA. [[K7 s. 717]][[K7 s. 719]]</td></tr>
</tbody></table></div></section>

<section class="wrap blk ders-sec" id="kl03b-preop"><h2>Antes de la cirugía: ¿aplazar o continuar?</h2>
<p class="intro">Las presiones inferiores a 180 mm Hg de sistólica y 110 mm Hg de diastólica no se han asociado con un mayor riesgo perioperatorio. [[K7 s. 712]]</p>
<div class="viz"><div class="viz-head"><h3>Presión alta la mañana de la cirugía: algoritmo de decisión</h3></div><div data-viz="kl03b_karar"></div><p class="viz-cap">Seleccione la situación del paciente; se ilumina la rama del algoritmo que debe seguirse. [[K7 s. 712–713]][[K7 s. 718]]</p><p class="viz-foot">El libro no da un umbral firme de aplazamiento; las ramas muestran los criterios que pondera.</p></div>
<p>Salvo los óptimamente controlados, la mayoría de los pacientes llega al quirófano con algo de hipertensión. [[K7 s. 717]] Una elevación preoperatoria moderada (diastólica &gt; 90–110 mm Hg) no se asocia claramente con complicaciones posoperatorias. [[K7 s. 717]] Sin embargo, en el paciente sin tratamiento o mal controlado son más probables la isquemia, la arritmia y la inestabilidad hemodinámica intraoperatorias; ajustar con cuidado la profundidad anestésica y usar fármacos vasoactivos debería reducir las complicaciones posoperatorias debidas al mal control preoperatorio. [[K7 s. 718]]</p>
<p>Si la presión supera 180/110 mm Hg surge un dilema: aplazar para optimizar el tratamiento oral añade el riesgo del retraso, y operar exige controlar la presión con fármacos intravenosos de acción rápida. [[K7 s. 712]] La frecuencia de eventos cardiacos en los pacientes tratados y operados puede ser similar a la de los aplazados. [[K7 s. 712–713]] En el paciente con hipertensión preoperatoria también es más probable la hipotensión intraoperatoria. [[K7 s. 713]]</p>
<ul><li><b>No se busca una normotensión rápida.</b> Con la autorregulación alterada, un descenso excesivo puede comprometer la perfusión cerebral; normalizar la presión en poco tiempo no siempre es posible ni deseable. [[K7 s. 718]]</li>
<li><b>Aplazamiento.</b> En pacientes con presión diastólica persistentemente superior a 110 mm Hg se aplaza la intervención cuando el beneficio esperado supera el riesgo; hay pocos estudios que guíen la decisión. [[K7 s. 718]]</li>
<li><b>Fármacos.</b> Salvo raras excepciones, los antihipertensivos se mantienen hasta la cirugía. [[K7 s. 718]] Algunos clínicos suspenden los IECA y los ARA-II la mañana de la cirugía por la hipotensión intraoperatoria; esto aumenta el riesgo de hipertensión perioperatoria marcada y la necesidad de fármacos parenterales, y obliga a recordar reiniciar el fármaco tras la cirugía. [[K7 s. 718]]</li></ul>
<div class="note plain"><b>Nota del Atlas.</b> El libro es partidario de mantener los IECA y los ARA-II. La guía ESC de 2022 indica que en el paciente hipertenso sin insuficiencia cardiaca puede considerarse suspender estos fármacos el día de la cirugía.</div>
<h3>Anamnesis, exploración y pruebas</h3>
<div class="cols">
<div class="card"><h4>Anamnesis</h4><p>Se pregunta por la gravedad y la duración de la hipertensión, los fármacos, la adherencia al tratamiento y las complicaciones. [[K7 s. 718]] Se buscan dolor torácico, tolerancia al ejercicio, disnea (sobre todo nocturna), edema declive, mareo postural, síncope, síntomas visuales o neurológicos episódicos y claudicación; se identifican los efectos adversos de los fármacos. [[K7 s. 718–719]]</p></div>
<div class="card"><h4>Exploración</h4><p>En la oftalmoscopia, los cambios de los vasos retinianos suelen ir en paralelo con la arteriosclerosis y el daño de otros órganos. [[K7 s. 719]] El galope S4 es frecuente en la HVI; los crepitantes y el galope S3 son signos tardíos que indican insuficiencia cardiaca. [[K7 s. 719]] La presión puede medirse con el paciente en decúbito y de pie; el cambio ortostático puede deberse a disminución del volumen, vasodilatación excesiva o un fármaco simpaticolítico. [[K7 s. 719]]</p></div>
<div class="card"><h4>Soplo carotídeo</h4><p>Un soplo asintomático suele carecer de importancia hemodinámica, pero puede reflejar una aterosclerosis que afecta también a las coronarias. [[K7 s. 719–720]] Se amplía el estudio según la urgencia de la cirugía y la probabilidad de que el resultado cambie el tratamiento; el Doppler carotídeo muestra la extensión. [[K7 s. 720]]</p></div>
<div class="card"><h4>ECG e imagen</h4><p>El ECG es con frecuencia normal; en la hipertensión de larga evolución pueden verse isquemia, anomalías de la conducción, infarto antiguo, HVI o sobrecarga. [[K7 s. 720]] Un ECG normal no descarta la EAC ni la HVI, ni un tamaño cardiaco normal en la radiografía descarta la hipertrofia. [[K7 s. 720]] La ecocardiografía es sensible para la HVI y evalúa la función sistólica y diastólica si hay signos de insuficiencia cardiaca; la radiografía de tórax rara vez es útil en el paciente asintomático y puede mostrar cardiomegalia o congestión vascular pulmonar. [[K7 s. 720]]</p></div>
<div class="card"><h4>Laboratorio</h4><p>La función renal se mide con la creatinina sérica, y el potasio en quien toma diuréticos o digoxina y en la disfunción renal. [[K7 s. 720]] La hipopotasemia de 3–3,5 mEq/L es frecuente con diuréticos y no empeora el resultado; la reposición se hace solo si hay síntomas o si el paciente toma digoxina. [[K7 s. 720]] La hipomagnesemia es frecuente y puede causar arritmia perioperatoria; la hiperpotasemia aparece con los diuréticos ahorradores de potasio o los IECA, sobre todo en la disfunción renal. [[K7 s. 720]]</p></div>
<div class="card"><h4>Preparación y premedicación</h4><p>Una bebida con hidratos de carbono la noche anterior y la mañana de la cirugía puede favorecer la estabilidad hemodinámica tras la inducción. [[K7 s. 719]] La hipertensión de «bata blanca» leve–moderada suele resolverse con un ansiolítico como el midazolam. [[K7 s. 720]]</p></div>
</div><div class="viz"><div class="viz-head"><h3>Medición de la presión arterial y exploración</h3></div><div data-viz="kl03b_karar_atlas22"></div><p class="viz-cap"></p></div>
</section>

<section class="wrap blk ders-sec" id="kl03b-induksiyon"><h2>Objetivo intraoperatorio e inducción</h2>
<p class="intro">Por lo general, la presión arterial no debe variar más de un 20% respecto al valor preoperatorio. [[K7 s. 721]]</p>
<div class="viz"><div class="viz-head"><h3>Onda de presión arterial desde la inducción hasta la intubación</h3></div><div data-viz="kl03b_induksiyon"></div><p class="viz-cap">Siga los pasos: caída exagerada en la inducción, ascenso exagerado en la laringoscopia y onda que se mantiene en la banda del 20% con los fármacos preventivos. [[K7 s. 721–722]]</p><p class="viz-foot">La onda y el eje de tiempo son esquemáticos; las dosis proceden del libro.</p></div>
<p>El paciente con hipertensión límite puede manejarse como normotenso. [[K7 s. 720–721]] En el paciente con hipertensión de larga evolución o mal controlada, como la autorregulación está alterada, un flujo cerebral adecuado puede requerir una presión media mayor que la normal. [[K7 s. 721]] La hipertensión, sobre todo con taquicardia, puede desencadenar o agravar la isquemia miocárdica o la disfunción ventricular. [[K7 s. 721]]</p>
<ul><li><b>Monitorización.</b> En la mayoría de los pacientes no se necesita un monitor especial. [[K7 s. 721]] La monitorización intraarterial de la presión se reserva para pacientes sometidos a cirugía mayor con grandes oscilaciones de presión en los que se prevén cambios rápidos y marcados de la precarga o la poscarga; el ECG se centra en los signos de isquemia. [[K7 s. 721]]</li>
<li><b>Orina y líquidos.</b> En pacientes con disfunción renal previa sometidos a intervenciones de más de 2 h, se monitoriza la diuresis con una sonda vesical permanente. [[K7 s. 721]] El ventrículo hipertrófico tiene poca distensibilidad (compliancia); el exceso de líquido intravenoso puede elevar la presión arterial pulmonar y causar congestión. [[K7 s. 721]]</li></ul>
<p>Sea cual sea el control preoperatorio, muchos pacientes responden con hipotensión exagerada a la inducción y con hipertensión exagerada a la intubación. [[K7 s. 721]] Causas de la caída: la mayoría de los antihipertensivos y anestésicos generales son vasodilatadores, depresores cardiacos o ambas cosas; muchos pacientes llegan con hipovolemia; los simpaticolíticos debilitan los reflejos protectores y la actividad vagal queda sin oposición. [[K7 s. 721]]</p>
<p>Durante la manipulación de la vía aérea puede aparecer una hipertensión grave; para atenuarla, antes de la intubación puede usarse una de las técnicas siguientes. [[K7 s. 721–722]] Este paso es el tercero de la figura: prevenir el ascenso es más fácil que tratarlo una vez presente.</p>
<div class="tbl-wrap"><table class="tbl"><thead><tr><th>Atenuación de la respuesta a la intubación (se elige una)</th><th>Dosis</th></tr></thead><tbody>
<tr><td>Profundizar la anestesia con un agente volátil potente</td><td>—</td></tr>
<tr><td>Bolo de opioide</td><td>Fentanilo 2,5–5 mcg/kg; alfentanilo 15–25 mcg/kg; sufentanilo 0,5–1,0 mcg/kg; remifentanilo 0,5–1 mcg/kg</td></tr>
<tr><td>Lidocaína (intravenosa, intratraqueal o tópica en la vía aérea)</td><td>1,5 mg/kg</td></tr>
<tr><td>Bloqueo β-adrenérgico</td><td>Esmolol 0,3–1,5 mg/kg; metoprolol 1–5 mg; labetalol 5–20 mg</td></tr>
</tbody></table></div>
<p class="viz-foot">Tabla: [[K7 s. 721–722]]</p>
<ul><li><b>Agente de inducción.</b> No se ha demostrado la superioridad de ninguno; el propofol, los barbitúricos, las benzodiazepinas y el etomidato son igual de seguros en la mayoría de los pacientes. [[K7 s. 722]] La ketamina sola puede provocar una hipertensión marcada, pero casi nunca se usa sola; una dosis pequeña de benzodiazepina o propofol atenúa o elimina su efecto simpático. [[K7 s. 722]]</li>
<li><b>Mantenimiento.</b> Se realiza con seguridad con un agente volátil o intravenoso; añadir un agente volátil o un vasodilatador intravenoso facilita el control de la presión. [[K7 s. 722]]</li>
<li><b>Vasopresor.</b> En la hipotensión puede ser útil una dosis pequeña de fenilefrina de acción directa (25–50 mcg); en pacientes que toman simpaticolíticos, la respuesta a la efedrina puede estar reducida. [[K7 s. 722]] Un bolo o infusión de vasopresina o una infusión de noradrenalina restablece el tono vascular. [[K7 s. 722]]</li></ul></section>

<section class="wrap blk ders-sec" id="kl03b-hiper"><h2>Hipertensión intraoperatoria: primero la causa, después el agente</h2>
<p class="intro">La hipertensión que no cede al profundizar la anestesia (sobre todo con un agente volátil) se trata con agentes parenterales; antes se descartan las causas fácilmente reversibles. [[K7 s. 723]]</p>
<div class="viz"><div class="viz-head"><h3>¿Qué agente para qué paciente, con qué rapidez y durante cuánto tiempo?</h3></div><div data-viz="kl03b_ajan"></div><p class="viz-cap">Descarte primero la profundidad insuficiente, la hipoxemia y la hipercapnia; después seleccione el perfil del paciente: las barras de los agentes recomendados se iluminan en verde y las de los que deben evitarse, en rojo discontinuo. [[K7 s. 723]]</p><p class="viz-foot">El inicio y las duraciones proceden de la tabla siguiente (Tabla 21–5) y el eje de tiempo es logarítmico [[K7 s. 723]]. La elección según la frecuencia cardiaca vale también en la recuperación [[K7 s. 724]].</p></div>
<p>La primera comprobación de la figura es la que se omite con más frecuencia: iniciar un antihipertensivo con profundidad anestésica insuficiente, hipoxemia o hipercapnia oculta la causa. [[K7 s. 723]] La elección depende de la gravedad, la rapidez de instauración y la causa de la hipertensión; de la función ventricular basal; de la frecuencia cardiaca y de la enfermedad pulmonar broncoespástica. [[K7 s. 723]]</p>
<ul><li><b>Bloqueo β (metoprolol, esmolol, labetalol).</b> Solo o como complemento, es una buena elección con buena función ventricular y frecuencia cardiaca alta; está relativamente contraindicado en la enfermedad reactiva de la vía aérea. [[K7 s. 723]]</li>
<li><b>Nicardipino, clevidipino.</b> Pueden preferirse a un β-bloqueante en el paciente broncoespástico. [[K7 s. 723]]</li>
<li><b>Nitroprusiato.</b> Es el agente más rápido y eficaz en la hipertensión moderada–grave, pero ha sido sustituido en gran medida por otros. [[K7 s. 723]]</li>
<li><b>Nitroglicerina.</b> Puede ser menos eficaz; es útil para tratar y prevenir la isquemia miocárdica. [[K7 s. 723]]</li>
<li><b>Fenoldopam.</b> Es un agonista dopaminérgico (D₁) y aumenta el flujo sanguíneo renal. [[K7 s. 717]][[K7 s. 723]]</li>
<li><b>Hidralazina.</b> Proporciona un control sostenido, pero su efecto se retrasa y puede causar taquicardia refleja; el labetalol no la causa por su bloqueo α y β combinado. [[K7 s. 723]]</li></ul>
<p>El grupo parenteral (el nitroprusiato libera NO, el fenoldopam estimula el receptor D₁, el diazóxido abre canales de K y el labetalol bloquea los receptores α y β) se emplea en la emergencia hipertensiva por su potente vasodilatación; su efecto es breve y su toxicidad es la hipotensión excesiva y el shock. [[K7 s. 717]]</p>
<div class="tbl-wrap"><table class="tbl"><thead><tr><th>Agente</th><th>Rango de dosis</th><th>Inicio</th><th>Duración</th></tr></thead><tbody>
<tr><td>Nitroprusiato</td><td>0,5–10 mcg/kg/min</td><td>30–60 s</td><td>1–5 min</td></tr>
<tr><td>Nitroglicerina</td><td>0,5–10 mcg/kg/min</td><td>1 min</td><td>3–5 min</td></tr>
<tr><td>Esmolol</td><td>0,5 mg/kg en 1 min; 50–300 mcg/kg/min</td><td>1 min</td><td>12–20 min</td></tr>
<tr><td>Labetalol</td><td>5–20 mg</td><td>1–2 min</td><td>4–8 h</td></tr>
<tr><td>Metoprolol</td><td>2,5–5 mg</td><td>1–5 min</td><td>5–8 h</td></tr>
<tr><td>Hidralazina</td><td>5–20 mg</td><td>5–20 min</td><td>4–8 h</td></tr>
<tr><td>Clevidipino</td><td>1–32 mg/h</td><td>1–3 min</td><td>5–15 min</td></tr>
<tr><td>Nicardipino</td><td>5–15 mg/h</td><td>1–5 min</td><td>3–4 h</td></tr>
<tr><td>Enalaprilato</td><td>0,625–1,25 mg</td><td>6–15 min</td><td>4–6 h</td></tr>
<tr><td>Fenoldopam</td><td>0,1–1,6 mcg/kg/min*</td><td>5 min</td><td>5 min</td></tr>
</tbody></table></div>
<p class="viz-foot">Agentes parenterales en el tratamiento agudo [[K7 s. 723]]. *Nota del Atlas: en la tabla del libro la unidad del fenoldopam está impresa como mg/kg/min; la unidad de la ficha técnica es mcg/kg/min (diferencia de 1000 veces).</p></section>

<section class="wrap blk ders-sec" id="kl03b-postop"><h2>Recuperación postanestésica y cuidados posteriores</h2>
<p class="intro">La hipertensión posoperatoria es frecuente y debe esperarse en el paciente con mal control basal. [[K7 s. 724]]</p>
<div class="viz"><div class="viz-head"><h3>Presión que sube en la recuperación</h3></div><div data-viz="kl03b_postop"></div><p class="viz-cap">Seleccione la frecuencia cardiaca, corrija las causas una a una con el control deslizante de pasos y añada el fármaco parenteral en el quinto paso; el trazado de presión arterial y el hematoma de la línea de sutura cambian en consecuencia. [[K7 s. 724]]</p><p class="viz-foot">Los valores de presión y frecuencia cardiaca y el tamaño del hematoma son esquemáticos; las causas, los riesgos y la elección del fármaco proceden del libro [[K7 s. 724]].</p></div>
<p>La presión se vigila de cerca en la unidad de recuperación y en el posoperatorio temprano. [[K7 s. 724]] Una elevación marcada y sostenida puede contribuir al hematoma de la herida y a la rotura de la línea de sutura vascular. [[K7 s. 724]]</p>
<ul><li><b>Causas.</b> La hipertensión suele ser multifactorial: anomalías respiratorias, ansiedad y dolor, sobrecarga de volumen, distensión vesical o una combinación de ellas. [[K7 s. 724]]</li>
<li><b>Tratamiento.</b> Se corrigen las causas contribuyentes y, si es necesario, se administra un antihipertensivo parenteral. [[K7 s. 724]] El labetalol intravenoso es útil en la hipertensión con taquicardia y los vasodilatadores, con frecuencia cardiaca lenta. [[K7 s. 724]]</li>
<li><b>Fármacos orales.</b> Cuando el paciente puede tomar medicación por vía oral, se reinician los antihipertensivos preoperatorios. [[K7 s. 724]]</li></ul><div class="viz"><div class="viz-head"><h3>Hipertensión en reanimación</h3></div><div data-viz="kl03b_postop_atlas22"></div><p class="viz-cap"></p></div>
</section>

<section class="wrap blk ders-sec" id="kl03b-p1"><h2>Part I · Verdadero/falso múltiple</h2>
<p>Valore cada afirmación por separado.</p>
<div class="viz"><div data-viz="mtf" data-q="kl03b-1"></div></div>
<div class="viz"><div data-viz="mtf" data-q="kl03b-2"></div></div>
<div class="viz"><div data-viz="mtf" data-q="kl03b-3"></div></div></section>

<section class="wrap blk ders-sec" id="kl03b-p2"><h2>Part II · SOE 3 · Anestesia clínica</h2>
<div class="card soe-soru"><h3>Pregunta inicial</h3><p>Un paciente hipertenso de larga evolución, en tratamiento con un inhibidor de la ECA y una tiazida, acude para una intervención electiva; la mañana de la cirugía su presión es de 185/115 mm Hg. [[K7 s. 712]] ¿Procedería con la cirugía? En tal caso, ¿cómo planificaría la inducción y qué objetivo de presión arterial fijaría?</p></div>
<h3>Esquema de respuesta</h3><ol class="iskelet">
<li>No me conformo con una sola medición; la repito, descarto la ansiedad y el dolor y confirmo mediante la anamnesis que la elevación es sostenida. [[K7 s. 713]]</li>
<li>Por encima de 180/110 mm Hg sopeso el dilema: el riesgo que conlleva retrasar la cirugía frente al control con fármacos intravenosos; los resultados pueden ser similares. [[K7 s. 712–713]]</li>
<li>Individualizo la decisión según la gravedad; la probabilidad de isquemia, disfunción ventricular o afectación cerebrovascular o renal; y la naturaleza y urgencia de la intervención. [[K7 s. 718]]</li>
<li>Busco daño orgánico con la anamnesis, la oftalmoscopia, el S3–S4, la medición ortostática, el ECG, la creatinina y el potasio; presto atención a la hiperpotasemia y la hipomagnesemia. [[K7 s. 718–720]]</li>
<li>No busco una normotensión rápida; evito que la presión varíe más de un 20% respecto al valor preoperatorio. [[K7 s. 718]][[K7 s. 721]]</li>
<li>Me preparo para la hipotensión de la inducción con fenilefrina y para la respuesta a la intubación con un opioide, lidocaína, un β-bloqueante o un agente volátil. [[K7 s. 721–722]]</li>
<li>En la recuperación corrijo el dolor, la hipoxia, la sobrecarga de volumen y la distensión vesical, administro labetalol si es necesario y reinicio los fármacos orales. [[K7 s. 724]]</li></ol>
<div class="note"><b>Dibuje / Explique.</b> Dibuje el desplazamiento a la derecha de la curva de autorregulación cerebral en el paciente hipertenso y cómo, durante la inducción y la intubación, la presión cae primero por debajo del límite inferior de la banda del 20% y luego supera el límite superior. [[K7 s. 714]][[K7 s. 721]]</div>
<h3>Posibles preguntas adicionales</h3><ul><li>¿Suspendería el inhibidor de la ECA la mañana de la cirugía? ¿Por qué?</li><li>En el paciente broncoespástico, ¿con qué agente trataría la hipertensión intraoperatoria?</li><li>En un paciente que toma diuréticos con un potasio de 3,2 mEq/L, ¿qué haría?</li><li>¿A qué paciente le colocaría un catéter arterial y una sonda urinaria?</li></ul></section>

<section class="wrap blk ders-sec" id="kl03b-ozet"><h2>Resumen</h2><ul class="ozet">
<li>La hipertensión es el problema médico preoperatorio más frecuente; el diagnóstico se establece con mediciones elevadas repetidas. [[K7 s. 712–713]]</li>
<li>En la enfermedad de larga evolución la RVS está alta, el ventrículo es hipertrófico y la autorregulación se ha desplazado a la derecha. [[K7 s. 714]]</li>
<li>Las cifras inferiores a 180/110 mm Hg no se han asociado con un mayor riesgo perioperatorio; por encima, la decisión de aplazar es individual. [[K7 s. 712]][[K7 s. 718]]</li>
<li>Los antihipertensivos suelen mantenerse hasta la cirugía; suspender los IECA y los ARA-II tiene un coste, y mantenerlos también. [[K7 s. 718]]</li>
<li>La variación de la presión respecto al valor preoperatorio se mantiene dentro de un margen del 20%; se espera una caída en la inducción y un ascenso en la intubación. [[K7 s. 721]]</li>
<li>En la hipertensión intraoperatoria y de la recuperación se corrige primero la causa; el agente se elige según la frecuencia cardiaca, la función ventricular y el broncoespasmo. [[K7 s. 723–724]]</li></ul>
<div data-viz="tamam" data-modul="klinik" data-bolum="03b"></div>
<nav class="ders-gec" aria-label="Entre lecciones"><a href="#/dersler/klinik/03a">← Evaluación del riesgo cardiaco preoperatorio en la cirugía no cardiaca</a><a href="#/dersler/klinik/03c">Siguiente: Cardiopatía isquémica: tratamiento y preparación preoperatoria →</a></nav></section>`
};
