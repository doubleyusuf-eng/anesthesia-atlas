VERI.sorular = VERI.sorular || {};
VERI.sorular['kl03e-1'] = {
  no: 1, kagit: 'Paper B · Anestesia clínica', kok: 'Fisiología y anestesia en la estenosis mitral', kaynak: '[[K7 s. 757–761]]',
  onermeler: [
    {t:'Los síntomas suelen comenzar cuando el área de la válvula mitral desciende por debajo de 2,5 cm².', d:false, n:'Los síntomas aparecen, por lo general, 20–30 años después, cuando el área, normalmente de 4–6 cm², desciende por debajo de 1,5 cm². [[K7 s. 757]]'},
    {t:'En la fibrilación auricular, la pérdida de la sístole auricular aumenta, para el mismo gasto, el flujo diastólico a través de la estenosis y el gradiente.', d:true, n:'La sístole auricular aporta normalmente el 20–30% del llenado ventricular; al perderse, el mismo gasto exige mayor flujo y mayor gradiente. [[K7 s. 758]]'},
    {t:'En la estenosis mitral, la presión de enclavamiento capilar pulmonar refleja con exactitud la presión telediastólica del ventrículo izquierdo.', d:false, n:'La presión de enclavamiento refleja el gradiente a través de la válvula; no tiene por qué reflejar la presión telediastólica del ventrículo izquierdo. [[K7 s. 760]]'},
    {t:'En la hipotensión tras la inducción se prefiere fenilefrina a efedrina.', d:true, n:'La fenilefrina carece de efecto agonista β-adrenérgico, por lo que no produce taquicardia; también pueden usarse vasopresina y noradrenalina. [[K7 s. 761]]'},
    {t:'El opioide de elección para controlar la taquicardia intraoperatoria es la petidina.', d:false, n:'La anestesia puede profundizarse con un opioide, pero no con petidina; como β-bloqueante se elige esmolol o metoprolol. [[K7 s. 760]]'}
  ]
};
VERI.sorular['kl03e-2'] = {
  no: 2, kagit: 'Paper B · Anestesia clínica', kok: 'Insuficiencia mitral', kaynak: '[[K7 s. 761–765]]',
  onermeler: [
    {t:'La disminución de la resistencia vascular sistémica reduce el volumen regurgitante.', d:true, n:'La disminución de la RVS o el aumento de la presión media de la aurícula izquierda reducen el volumen regurgitante y aumentan el volumen sistólico anterógrado. [[K7 s. 762]] [[K7 s. 764]]'},
    {t:'Se recomienda mantener la frecuencia cardiaca por debajo de 60 lpm durante la anestesia.', d:false, n:'La bradicardia aumenta el volumen telediastólico y dilata el anillo, con lo que incrementa el volumen regurgitante; el objetivo es 80–100 lpm. [[K7 s. 764]]'},
    {t:'Una fracción regurgitante superior al 60% se asocia a enfermedad grave.', d:true, n:'Los síntomas suelen ser leves si la fracción regurgitante es inferior al 30% y moderados si se sitúa en el intervalo del 30–60%. Una fracción superior al 60% indica enfermedad grave. [[K7 s. 762]]'},
    {t:'En la insuficiencia mitral aguda predominan los signos de bajo gasto cardiaco.', d:false, n:'En la insuficiencia aguda la distensibilidad de la aurícula es normal o está reducida y predominan la congestión pulmonar y el edema; los signos de bajo gasto predominan cuando la aurícula está dilatada y su distensibilidad ha aumentado. [[K7 s. 762]]'},
    {t:'Con movimiento valvular restrictivo, los velos no coaptan y el chorro suele ser central.', d:true, n:'En el prolapso el chorro es excéntrico; en el movimiento restrictivo, central. [[K7 s. 763–764]]'}
  ]
};
VERI.sorular['kl03e-3'] = {
  no: 3, kagit: 'Paper B · Anestesia clínica', kok: 'Evaluación del paciente con valvulopatía y prolapso de la válvula mitral', kaynak: '[[K7 s. 755–767]]',
  onermeler: [
    {t:'La arritmia sostenida más frecuente en el prolapso de la válvula mitral es la taquicardia ventricular.', d:false, n:'La arritmia sostenida más frecuente es la taquicardia supraventricular paroxística; las arritmias auriculares y ventriculares son comunes. [[K7 s. 766]]'},
    {t:'Las maniobras que reducen el volumen ventricular acentúan el prolapso.', d:true, n:'El prolapso aumenta con las maniobras que reducen la precarga; por eso en anestesia se evita la hipovolemia. [[K7 s. 766–767]]'},
    {t:'El prolapso de la válvula mitral es frecuente en las enfermedades del tejido conjuntivo, en especial en el síndrome de Marfan.', d:true, n:'Aunque la mayoría de los casos son esporádicos o familiares, la frecuencia es alta en las enfermedades del tejido conjuntivo. [[K7 s. 766]]'},
    {t:'En la evaluación inicial de un paciente con sospecha de valvulopatía, la ecocardiografía transtorácica es una indicación de clase I.', d:true, n:'El ACC/AHA formula esta recomendación; todo cambio en los síntomas o en los hallazgos de la exploración obliga a repetir la prueba. [[K7 s. 755]]'},
    {t:'Alrededor del 15% de los pacientes con prolapso de la válvula mitral desarrolla insuficiencia mitral progresiva.', d:true, n:'La mayoría de los pacientes tiene una esperanza de vida normal. Una proporción menor presenta embolia o endocarditis infecciosa. [[K7 s. 766]]'}
  ]
};

const KL03E_NAV = [
  ['deger','Evaluación'], ['ufurum','Soplo nuevo'], ['md-pato','EM: gradiente'], ['md-sonuc','EM: consecuencias'],
  ['md-tedavi','EM: tratamiento y seguimiento'], ['md-anestezi','EM: anestesia'], ['my-neden','IMi: causas'], ['my-pato','IMi: regurgitación'],
  ['my-eko','IMi: eco y tratamiento'], ['my-anestezi','IMi: anestesia'], ['mkp','Prolapso'], ['mkp-anestezi','Prolapso: anestesia'],
  ['p1','Part I'], ['p2','Part II'], ['ozet','Resumen']
];
const KL03E_SEKIL = (id, baslik, cap, foot) => `<div class="viz"><div class="viz-head"><h3>${baslik}</h3></div><div data-viz="kl03e_${id}"></div><p class="viz-cap" aria-live="polite">${cap}</p>${foot ? `<p class="viz-foot">${foot}</p>` : ''}</div>`;

SAYFALAR['dersler/klinik/03e'] = {
  grup: 'dersler', eyebrow: 'Anestesia clínica · Capítulo 3 · Lección 03e', baslik: 'Valvulopatías: estenosis mitral, insuficiencia mitral y prolapso de la válvula mitral',
  lede: '¿Por qué son peligrosas la taquicardia en la estenosis mitral y la bradicardia en la insuficiencia mitral? ¿Cómo evalúa a un paciente con valvulopatía antes de la cirugía y cómo ajusta la anestesia a la fisiología de cada lesión mitral?',
  html: `
<nav class="wrap ders-nav" aria-label="En esta lección">${KL03E_NAV.map(([id, ad]) => `<button type="button" data-scroll="kl03e-${id}">${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="kl03e-deger"><h2>Evaluación del paciente con valvulopatía antes de la cirugía</h2>
<p class="intro">Sea cual sea la lesión y su causa, la evaluación pretende establecer el tipo y la gravedad de la lesión, su importancia hemodinámica, la función ventricular y los efectos secundarios sobre pulmón, riñón o hígado. [[K7 s. 754]]</p>
${KL03E_SEKIL('degerlendirme','Toque un hallazgo: ¿de qué parte de la circulación procede?','En el esquema circulatorio se abren por separado los hallazgos de insuficiencia cardiaca izquierda y derecha, el déficit neurológico embólico, la congestión hepática y la hipotensión ortostática. [[K7 s. 755–756]]','Circulación esquemática: corte del corazón, pulmones, venas, hígado, bazo, vasos cerebrales y tejido de la pierna. [[K7 s. 755–756]]')}
<p>No debe pasarse por alto la enfermedad arterial coronaria (EAC) asociada, sobre todo en ancianos y en pacientes con factores de riesgo. [[K7 s. 754–755]] En la estenosis o la insuficiencia aórtica graves puede aparecer isquemia miocárdica incluso sin obstrucción coronaria significativa. [[K7 s. 755]] Para la valoración del riesgo, véase <a href="#/dersler/klinik/03a">Evaluación del riesgo cardiaco preoperatorio en la cirugía no cardiaca</a>.</p>
<ul>
<li><b>Anamnesis.</b> Se pregunta por la capacidad de ejercicio, la fatiga precoz, el edema de los pies, la disnea, la ortopnea y la disnea paroxística nocturna. [[K7 s. 755]] También se interroga sobre dolor torácico, síntomas neurológicos y episodios tromboembólicos; se registran las intervenciones previas, como valvulotomía o recambio valvular, y sus resultados. [[K7 s. 755]]</li>
<li><b>Fármacos.</b> Son frecuentes diuréticos, vasodilatadores, inhibidores de la ECA, β-bloqueantes, antiarrítmicos y anticoagulantes. [[K7 s. 755]] Los vasodilatadores reducen la precarga, la poscarga o ambas; el exceso de tratamiento vasodilatador deteriora la capacidad de ejercicio y suele manifestarse primero como hipotensión ortostática. [[K7 s. 755]]</li>
<li><b>Exploración.</b> Los hallazgos más importantes son los de la insuficiencia cardiaca congestiva: a la izquierda, galope S3 y crepitantes; a la derecha, ingurgitación yugular, reflujo hepatoyugular, hepatoesplenomegalia y edema de los pies. [[K7 s. 755]] Se documentan los déficits neurológicos, con frecuencia de origen embólico. [[K7 s. 755]]</li>
<li><b>Ecocardiografía.</b> La auscultación sugiere una alteración valvular, pero la ecocardiografía es más fiable. [[K7 s. 755]] El ACC/AHA considera la ecocardiografía transtorácica (ETT) una indicación de clase I en la evaluación inicial de un paciente con sospecha de valvulopatía; todo cambio en los síntomas o en la exploración obliga a repetir la ETT. [[K7 s. 755]]</li>
<li><b>Laboratorio.</b> Además de las pruebas solicitadas por la hipertensión y la EAC, las pruebas de función hepática revelan la alteración hepática por congestión pasiva en la insuficiencia derecha grave o crónica. [[K7 s. 755–756]] Antes de la cirugía se comprueba y documenta la adecuada reversión del efecto anticoagulante con el TP/INR en el caso de la warfarina y con el tiempo de tromboplastina parcial en el de la heparina. [[K7 s. 756]] Los hallazgos del ECG suelen ser inespecíficos; la radiografía de tórax muestra el tamaño del corazón y la congestión vascular pulmonar. [[K7 s. 756]]</li>
</ul></section>

<section class="wrap blk ders-sec" id="kl03e-ufurum"><h2>Pruebas adicionales y soplo de reciente detección</h2>
<p class="intro">La ecocardiografía, las pruebas de imagen y el cateterismo se solicitan solo si el resultado va a modificar el tratamiento o el desenlace. [[K7 s. 756]]</p>
${KL03E_SEKIL('ufurum','¿Qué flujo produce el soplo?','Compare el orificio y la dirección del flujo. [[K7 s. 756–757]]','En el corte esquemático de la válvula mitral, los puntos indican la dirección del flujo. [[K7 s. 757]]')}
<p>Las pruebas no invasivas con frecuencia hacen innecesario el cateterismo; si se sospecha EAC, puede seguir siendo necesario. [[K7 s. 756]] La prueba adicional responde a las siguientes preguntas: [[K7 s. 756]]</p>
<ol><li>¿Cuál es la alteración valvular de mayor importancia hemodinámica?</li><li>¿Qué gravedad tiene la lesión detectada?</li><li>¿En qué medida está alterada la función ventricular?</li><li>¿Cuál es la importancia hemodinámica de las demás alteraciones?</li><li>¿Hay evidencia de EAC?</li></ol>
<p>El soplo nace de la sangre que se acelera al atravesar un orificio estrecho, ya sea por estenosis o por insuficiencia. [[K7 s. 757]] La evaluación suele corresponder al cardiólogo, pero a veces es el equipo de anestesia quien detecta un soplo no conocido. [[K7 s. 756]] La preocupación principal es una estenosis aórtica crítica no reconocida, que puede provocar colapso hemodinámico con anestesia regional o general. [[K7 s. 756]] Ante un soplo nuevo, hablar con el médico del paciente ayuda a decidir si hace falta ecocardiografía; en muchos centros la ecocardiografía puede realizarse de inmediato en el área preoperatoria, a menudo por un miembro del equipo de anestesia. [[K7 s. 757]]</p>
<p>La mayoría de las valvulopatías se debían antes a cardiopatía reumática; en la población quirúrgica que envejece aumentan los problemas valvulares degenerativos. [[K7 s. 756]] Más de uno de cada ocho pacientes mayores de 75 años puede tener al menos una valvulopatía moderada–grave. [[K7 s. 756]] En un estudio de los Países Bajos, la frecuencia de estenosis aórtica en pacientes mayores de 60 años con cirugía electiva programada fue del 2,4%. [[K7 s. 756]]</p></section>

<section class="wrap blk ders-sec" id="kl03e-md-pato"><h2>Estenosis mitral: válvula estrecha, gradiente alto</h2>
<p class="intro">La estenosis mitral (EM) es casi siempre una complicación tardía de la fiebre reumática, aunque también puede verse en pacientes dependientes de diálisis. [[K7 s. 757]]</p>
<ul>
<li>Dos tercios de los pacientes son mujeres. [[K7 s. 757]]</li>
<li>El proceso estenótico comienza al menos 2 años después de la cardiopatía reumática; los velos se fusionan y se calcifican progresivamente. [[K7 s. 757]]</li>
<li>Los síntomas comienzan por lo general 20–30 años después, cuando el área valvular, normalmente de 4–6 cm², desciende por debajo de 1,5 cm². [[K7 s. 757]]</li>
<li>En menos del 50% de los pacientes la estenosis es aislada; en los demás coexiste insuficiencia mitral, y hasta en el 25% también está afectada la válvula aórtica (estenosis o insuficiencia). [[K7 s. 757]]</li>
</ul>
<p>El proceso reumático engrosa y calcifica los velos y les da forma de embudo; el anillo también puede calcificarse. [[K7 s. 757]] Las comisuras y las cuerdas tendinosas se fusionan y se acortan, y las valvas se endurecen; por eso en la ecocardiografía los velos se abomban en forma de cúpula en la diástole. [[K7 s. 757]]</p>
${KL03E_SEKIL('md_resim','Estenosis mitral vista desde la aurícula izquierda','Localice el orificio estrecho, la fusión y la calcificación. [[K7 s. 757]]')}
${KL03E_SEKIL('md_akim','Modifique los factores que determinan el gradiente','Modifique la frecuencia y el gasto cardiacos con los controles deslizantes y el área valvular y el ritmo con los botones. El gradiente y la presión de la aurícula izquierda aumentan al acortarse la diástole, aumentar el gasto cardiaco o perderse el aporte auricular. [[K7 s. 757–758]]','Esquema: las barras de gradiente y de presión son magnitudes relativas; los números tomados del libro son el área valvular (4–6 y 1,5 cm²) y el aporte auricular (20–30%). [[K7 s. 757–758]]')}
<p>En la estenosis significativa se genera un gradiente de presión a través de la válvula; depende del gasto cardiaco, de la frecuencia cardiaca (duración de la diástole) y del ritmo. [[K7 s. 757]] Cuando aumenta el gasto o la frecuencia, debe pasar más sangre en menos tiempo y el gradiente se eleva. [[K7 s. 758]] La aurícula izquierda suele dilatarse de forma marcada, lo que favorece las taquicardias supraventriculares (TSV), en especial la fibrilación auricular (FA). [[K7 s. 758]] La estasis en la aurícula forma un trombo, por lo general en la orejuela izquierda. [[K7 s. 758]] La sístole auricular, que normalmente aporta el 20–30% del llenado ventricular, se pierde en la FA; para el mismo gasto se necesitan un flujo diastólico y un gradiente mayores. [[K7 s. 758]]</p>
<p>La taquicardia es, por tanto, dañina en dos sentidos: acorta la diástole, con lo que acelera el flujo a través de la válvula y eleva el gradiente, y la presión elevada de la aurícula izquierda se transmite directamente a los capilares pulmonares. [[K7 s. 758]] La FA rápida de inicio súbito combina ambos efectos, porque suprime el aporte auricular y además acorta la diástole. [[K7 s. 758]]</p></section>

<section class="wrap blk ders-sec" id="kl03e-md-sonuc"><h2>Repercusiones retrógradas y anterógradas desde la aurícula izquierda</h2>
<p class="intro">El aumento de la presión de la aurícula izquierda se transmite hacia atrás a los pulmones y al corazón derecho; el trombo de la aurícula, hacia delante a la circulación sistémica. [[K7 s. 758]]</p>
${KL03E_SEKIL('md_zincir','¿Qué estructuras afecta la estenosis mitral?','Seleccione una consecuencia y localícela en la circulación. [[K7 s. 758–759]]','La ampliación superior muestra de forma esquemática cómo influye el aumento de presión en la salida de líquido de los capilares. [[K7 s. 758–759]]')}
<ul>
<li><b>Edema pulmonar agudo.</b> El aumento súbito de la presión de la aurícula izquierda se transmite con rapidez a los capilares pulmonares; si la presión capilar media se eleva de forma marcada, la trasudación de líquido produce edema. [[K7 s. 758]]</li>
<li><b>Hipertensión pulmonar.</b> El aumento del flujo linfático compensa en parte durante un tiempo la elevación crónica de la presión; al final cambia la estructura vascular y la resistencia vascular pulmonar (RVP) aumenta de forma irreversible. [[K7 s. 758]] La menor distensibilidad (compliancia) pulmonar y el mayor trabajo respiratorio contribuyen a la disnea crónica. [[K7 s. 758]]</li>
<li><b>Corazón derecho.</b> El aumento agudo o crónico de la poscarga del ventrículo derecho suele desencadenar insuficiencia del ventrículo derecho; la dilatación marcada puede causar insuficiencia tricuspídea o pulmonar. [[K7 s. 758]]</li>
<li><b>Embolia.</b> Cuando coexisten EM y FA, los episodios embólicos son frecuentes; el trombo que se desprende de la aurícula izquierda suele ir al cerebro. [[K7 s. 758]] También son más frecuentes la embolia pulmonar, el infarto pulmonar, la hemoptisis y la bronquitis recurrente. [[K7 s. 758]]</li>
<li><b>Dolor torácico.</b> Aparece en el 10–15% de los pacientes incluso sin EAC; su causa suele quedar sin aclarar, y puede deberse a una embolia coronaria o a una sobrecarga aguda de presión del ventrículo derecho. [[K7 s. 758]]</li>
<li><b>Disfonía.</b> La aurícula izquierda dilatada puede comprimir el nervio laríngeo recurrente izquierdo. [[K7 s. 758]]</li>
</ul>
<p>En la EM aislada la función del ventrículo izquierdo se conserva en la mayoría de los pacientes; la disfunción, presente hasta en el 25% de los pacientes, refleja el daño residual de una miocarditis reumática o una cardiopatía hipertensiva o isquémica asociada. [[K7 s. 758]] El ventrículo izquierdo está de forma crónica poco lleno y el volumen sistólico puede disminuir; la aurícula izquierda, el ventrículo derecho y la aurícula derecha suelen estar dilatados y ser disfuncionales. [[K7 s. 759]] La vasodilatación de la anestesia neuroaxial o general provoca estancamiento venoso periférico y un aporte insuficiente de volumen al ventrículo izquierdo, lo que puede desencadenar colapso hemodinámico. [[K7 s. 759]] Este paciente se sitúa en una ventana estrecha entre dos extremos: el exceso de líquidos y la taquicardia amenazan al pulmón; la vasodilatación y la hipovolemia, al ventrículo izquierdo. [[K7 s. 758–760]]</p></section>

<section class="wrap blk ders-sec" id="kl03e-md-tedavi"><h2>Tratamiento y seguimiento de la estenosis mitral</h2>
<p class="intro">Tras el inicio de los síntomas, el paciente queda incapacitado en una media de 5–10 años y, en esta fase, la mayoría muere en 2–5 años; por eso, cuando aparecen síntomas marcados suele indicarse la corrección quirúrgica. [[K7 s. 759]]</p>
<ul>
<li><b>Valvuloplastia con balón.</b> La valvuloplastia percutánea transeptal con balón puede emplearse en pacientes jóvenes seleccionados o embarazadas y en ancianos no aptos para la cirugía. [[K7 s. 759]]</li>
<li><b>Tratamiento médico.</b> Es de apoyo: restringir la actividad física y el sodio, y administrar diuréticos. [[K7 s. 759]] En pacientes con síntomas leves–moderados, una dosis baja de β-bloqueante ayuda a controlar la frecuencia cardiaca. [[K7 s. 759]]</li>
<li><b>Anticoagulación.</b> Se anticoagula, por lo general, a quienes tienen antecedente de embolia y a los de alto riesgo (mayores de 40 años; aurícula grande y FA crónica). [[K7 s. 759–760]]</li>
</ul>
<aside class="note plain"><b>Nota del Atlas.</b> El libro recomienda la anticoagulación «por lo general» en caso de antecedente de embolia y de riesgo alto. [[K7 s. 759–760]] Las guías actuales del ACC/AHA y de la ESC recomiendan, en la EM reumática con FA, antecedente de embolia o trombo en la aurícula izquierda, la anticoagulación con un antagonista de la vitamina K; en estos pacientes no se recomiendan los anticoagulantes orales directos.</aside>
<p>La monitorización hemodinámica invasiva se usa con frecuencia, en especial en cirugías mayores en las que se esperan grandes desplazamientos de líquidos; la ecocardiografía transesofágica (ETE) y los monitores de gasto cardiaco no invasivos también guían el manejo. [[K7 s. 760]] En la enfermedad grave, el exceso de líquidos desencadena con facilidad edema pulmonar. [[K7 s. 760]]</p>
${KL03E_SEKIL('md_iz','La firma de la estenosis mitral en los trazados','Elija un trazado; la onda o la muesca resaltada es la firma de la estenosis en ese trazado. [[K7 s. 760]]','Formas de onda esquemáticas; sin escala ni números. [[K7 s. 760]]')}
<p>En la EM, la presión de enclavamiento capilar pulmonar (PCP) refleja el gradiente a través de la válvula, no la presión telediastólica del ventrículo izquierdo. [[K7 s. 760]] En el paciente en ritmo sinusal se observan en el trazado de enclavamiento una onda a prominente y un descenso «y» atenuado, y en el ECG una onda P con muesca. [[K7 s. 760]] Una onda cv prominente en la presión venosa central suele indicar insuficiencia tricuspídea secundaria. [[K7 s. 760]] Para el origen de las ondas, véase <a href="#/dersler/fizyoloji/28">Ciclo cardiaco</a>.</p></section>

<section class="wrap blk ders-sec" id="kl03e-md-anestezi"><h2>Anestesia en la estenosis mitral: objetivos y fármacos</h2>
<p class="intro">Objetivos fundamentales: mantener el ritmo sinusal si existe, evitar la taquicardia y los grandes aumentos del gasto cardiaco, y administrar los líquidos con cuidado para prevenir tanto la hipovolemia como la sobrecarga. [[K7 s. 760]]</p>
${KL03E_SEKIL('md_yonetim','¿Qué ha ocurrido en el quirófano? Elija una situación','En cada situación el monitor muestra primero el problema y, tras la línea discontinua, el efecto de la intervención que recomienda el libro; la intervención y su razón se escriben aquí. [[K7 s. 760–761]]','Trazado de monitor esquemático; no se muestran valores numéricos. [[K7 s. 760–761]]')}
<p>Los pacientes pueden ser muy sensibles al efecto vasodilatador de la anestesia espinal y epidural; como el bloqueo simpático se instaura más despacio, se piensa que, en teoría, la anestesia epidural es más fácil de manejar. [[K7 s. 760]] No existe un anestésico general «ideal»; los fármacos se usan de modo que dejen una diástole lo bastante larga para llenar el ventrículo izquierdo. [[K7 s. 760]] Tras la inducción suele hacer falta un vasopresor para mantener el tono vascular. [[K7 s. 760]] En la elección del vasopresor, el criterio es recuperar el tono vascular sin aumentar la frecuencia cardiaca: un fármaco con efecto agonista β acorta la diástole y reduce aún más el llenado ya escaso del ventrículo izquierdo. [[K7 s. 759–761]]</p>
<div class="tbl-wrap"><table><thead><tr><th>Situación</th><th>Intervención</th></tr></thead><tbody>
<tr><td>Taquicardia</td><td>Profundizar la anestesia con un opioide (salvo petidina) o administrar un β-bloqueante (esmolol, metoprolol) [[K7 s. 760]]</td></tr>
<tr><td>Fibrilación auricular</td><td>Controlar la frecuencia ventricular [[K7 s. 761]]</td></tr>
<tr><td>TSV súbita con deterioro hemodinámico marcado</td><td>Cardioversión [[K7 s. 761]]</td></tr>
<tr><td>Hipotensión tras la inducción</td><td>Fenilefrina; se prefiere a la efedrina por carecer de efecto agonista β. También pueden usarse vasopresina o noradrenalina. [[K7 s. 761]]</td></tr>
</tbody></table></div></section>

<section class="wrap blk ders-sec" id="kl03e-my-neden"><h2>Insuficiencia mitral: causas y distinción primaria–secundaria</h2>
<p class="intro">La insuficiencia mitral (IMi) puede desarrollarse de forma aguda o insidiosa por numerosas enfermedades. [[K7 s. 761]]</p>
${KL03E_SEKIL('my_siniflama','Elija un grupo: la causa y el sentido de la reparación','En cada causa se muestra la parte alterada del aparato valvular en el corte de eje largo y en la vista desde la aurícula; en las pestañas Primaria y Secundaria se reproduce en secuencia la situación antes y después de la reparación. [[K7 s. 761]]','Corte esquemático de eje largo y vista desde la aurícula en la sístole. [[K7 s. 761]] [[K7 s. 762–764]]')}
<div class="tbl-wrap"><table><thead><tr><th>Curso</th><th>Causas principales</th></tr></thead><tbody>
<tr><td>Crónico</td><td>Fiebre reumática (a menudo junto con EM); alteraciones congénitas o del desarrollo del aparato valvular; dilatación, destrucción o calcificación del anillo mitral [[K7 s. 761]]</td></tr>
<tr><td>Agudo</td><td>Isquemia o infarto de miocardio (disfunción del músculo papilar, rotura de cuerdas tendinosas); endocarditis infecciosa; traumatismo torácico [[K7 s. 761]]</td></tr>
</tbody></table></div>
<p>Según el ACC/AHA, en la IMi primaria uno o más componentes del aparato valvular contribuyen a la insuficiencia; corregir la estructura de la válvula corrige también la enfermedad. [[K7 s. 761]] En la IMi secundaria la dilatación ventricular impide la unión de los velos (coaptación); la reparación por sí sola no es curativa y también hay que tratar la enfermedad de base. [[K7 s. 761]]</p>
<p>El curso agudo o crónico también determina el cuadro: en la insuficiencia aguda la aurícula no ha tenido tiempo de dilatarse y predomina la congestión pulmonar; en la insuficiencia prolongada, una aurícula grande y distensible amortigua la presión y predominan los signos de bajo gasto. [[K7 s. 762]] Esta distinción se muestra en la figura siguiente mediante la elección de la aurícula.</p></section>

<section class="wrap blk ders-sec" id="kl03e-my-pato"><h2>Volumen regurgitante en la insuficiencia mitral</h2>
<p class="intro">La alteración básica es la disminución del volumen sistólico anterógrado, porque en la sístole la sangre regurgita a la aurícula izquierda. [[K7 s. 761]]</p>
${KL03E_SEKIL('pvhalka','Bucle presión–volumen: elija la lesión','En la estenosis el bucle se reduce y se desplaza a la izquierda; en la insuficiencia crónica aumenta el volumen telediastólico y, en la fase avanzada, también el telesistólico. [[K7 s. 758–761]]','Bucles esquemáticos; sin números en los ejes. Fundamento de los bucles: <a href="#/dersler/fizyoloji/31">Bucles presión–volumen cardiacos</a>. [[K7 s. 759]]')}
<p>El ventrículo izquierdo compensa dilatándose y aumentando su volumen telediastólico; pese a la regurgitación, el volumen telesistólico se mantiene inicialmente normal y aumenta también conforme avanza la enfermedad. [[K7 s. 761]] Así, el ventrículo sobrecargado de volumen puede mantener un gasto cardiaco normal aunque parte de la sangre regurgite a la aurícula. [[K7 s. 761–762]] Con el tiempo se desarrollan hipertrofia ventricular izquierda excéntrica y pérdida progresiva de la contractilidad. [[K7 s. 762]] En la IMi grave el volumen regurgitante puede superar al volumen sistólico anterógrado; a medida que aumenta la tensión de la pared, también aumenta la demanda de oxígeno del miocardio. [[K7 s. 762]]</p>
${KL03E_SEKIL('my_fraksiyon','¿Qué proporción de la sangre regurgita en sístole?','Seleccione la fracción regurgitante. [[K7 s. 762]] [[K7 s. 764]]','Las anchuras de los flujos son esquemáticas y solo sirven para compararlos. [[K7 s. 762]]')}
<p>El volumen regurgitante depende del tamaño del orificio mitral (que puede variar con la cavidad ventricular), de la frecuencia cardiaca (duración de la sístole) y de la diferencia de presión entre el ventrículo izquierdo y la aurícula izquierda en la sístole. [[K7 s. 762]] Esta diferencia depende de las resistencias de las dos vías de salida del ventrículo izquierdo, es decir, de la RVS y de la distensibilidad de la aurícula izquierda; la disminución de la RVS o el aumento de la presión media de la aurícula izquierda reducen el volumen regurgitante. [[K7 s. 762]] La traducción clínica es esta: cuanto menor es la resistencia en el sentido anterógrado, con más facilidad expulsa el ventrículo la sangre a la aorta y menor es la parte que regurgita a la aurícula. [[K7 s. 762]] [[K7 s. 764]] Como el orificio puede ensancharse al agrandarse la cavidad ventricular, las situaciones que dilatan innecesariamente el ventrículo, como la bradicardia, aumentan la regurgitación. [[K7 s. 762]] [[K7 s. 764]]</p>
<div class="kl03e-kartlar">
<article class="card"><h4>Fracción regurgitante</h4><p>Si la fracción regurgitante es inferior al 30% del volumen sistólico total, los síntomas suelen ser leves. En el intervalo del 30–60% son moderados. Una fracción superior al 60% indica enfermedad grave. [[K7 s. 762]]</p></article>
<article class="card"><h4>Distensibilidad de la aurícula</h4><p>Con distensibilidad normal o reducida (IMi aguda) predominan la congestión pulmonar y el edema. [[K7 s. 762]] Con distensibilidad aumentada (IMi de larga evolución, aurícula grande) predominan los signos de bajo gasto; la mayoría de los pacientes se sitúa entre ambos y muestra los dos cuadros a la vez. [[K7 s. 762]]</p></article>
</div></section>

<section class="wrap blk ders-sec" id="kl03e-my-eko"><h2>Ecocardiografía y tratamiento</h2>
<p class="intro">La ecocardiografía, en especial la ETE, revela el mecanismo subyacente de la IMi y orienta el tratamiento. [[K7 s. 762]]</p>
${KL03E_SEKIL('my_yaprak','Movimiento del velo: elija un tipo','En el prolapso la punta del velo sobrepasa el plano del anillo y el chorro es excéntrico; en el movimiento restrictivo los velos no coaptan y el chorro es central. [[K7 s. 763–764]]','Vista esquemática de ETE mesoesofágica; el chorro en color es representativo. [[K7 s. 764]]')}
<p>El movimiento de los velos se describe como normal, prolapsante o restrictivo. [[K7 s. 762]] El movimiento excesivo o prolapso es el desplazamiento de un velo, en la sístole, más allá del plano de la válvula mitral hacia la aurícula izquierda. [[K7 s. 762]] La ETE con Doppler color muestra en la sístole la aceleración de la sangre que sale despedida por el orificio regurgitante hacia la aurícula izquierda; en la IMi grave es muy valiosa para medir el grado de insuficiencia y guiar el tratamiento. [[K7 s. 764]]</p>
<ul>
<li><b>Reducir la poscarga.</b> Disminuir la RVS aumenta el volumen sistólico anterógrado y reduce el volumen regurgitante. [[K7 s. 764]]</li>
<li><b>Cirugía.</b> Suele reservarse para los pacientes con síntomas moderados–graves. [[K7 s. 764]] Para evitar los problemas del recambio (tromboembolia, hemorragia, fallo de la prótesis), se practica valvuloplastia o reparación siempre que es posible. [[K7 s. 764]]</li>
<li><b>Reparación con catéter.</b> Las técnicas mejoran de forma progresiva y pueden reducir la necesidad de cirugía abierta. [[K7 s. 764]]</li>
<li><b>Papel del equipo de anestesia.</b> Un anestesiólogo con experiencia en ecocardiografía perioperatoria avanzada ayuda a identificar el velo que se debe reparar y a valorar el éxito de la reparación; la ecocardiografía tridimensional se usa cada vez más. [[K7 s. 764]]</li>
</ul></section>

<section class="wrap blk ders-sec" id="kl03e-my-anestezi"><h2>Anestesia en la insuficiencia mitral</h2>
<p class="intro">El manejo anestésico se ajusta a la gravedad de la IMi y a la función ventricular izquierda subyacente. [[K7 s. 764]]</p>
<table class="tbl"><thead><tr><th>Lesión</th><th>Objetivos y precauciones</th></tr></thead><tbody>
<tr><th scope="row">EM</th><td><ul><li><b>Frecuencia cardiaca.</b> En el límite bajo de la normalidad. Evite la taquicardia y controle la frecuencia en caso de FA. [[K7 s. 760–761]]</li><li><b>Precarga.</b> Evite tanto la hipovolemia como la sobrecarga de líquidos. [[K7 s. 760]]</li><li><b>Poscarga.</b> Mantenga el tono vascular con un vasopresor (fenilefrina). [[K7 s. 760–761]]</li><li><b>Contractilidad.</b> Evite aumentos importantes del gasto cardiaco. [[K7 s. 760]]</li><li><b>Ritmo.</b> Mantenga el ritmo sinusal. Realice una cardioversión ante una TSV de inicio brusco con deterioro hemodinámico. [[K7 s. 760–761]]</li></ul></td></tr>
<tr><th scope="row">IMi</th><td><ul><li><b>Frecuencia cardiaca.</b> En el límite alto de la normalidad, 80–100 lpm. Evite la bradicardia. [[K7 s. 764]]</li><li><b>Poscarga.</b> Evite aumentos bruscos. Reducirla es beneficioso. [[K7 s. 762]] [[K7 s. 764]]</li><li><b>Contractilidad.</b> Si la función ventricular es deficiente, use milrinona (inodilatador). [[K7 s. 765]]</li></ul></td></tr>
<tr><th scope="row">PVM</th><td><ul><li><b>Precarga.</b> Evite la hipovolemia. [[K7 s. 767]]</li><li><b>Poscarga.</b> Evite que disminuya. Utilice un agonista α puro. [[K7 s. 767]]</li><li><b>Contractilidad.</b> Evite los factores que favorecen el vaciamiento ventricular. [[K7 s. 767]]</li><li><b>Ritmo.</b> En caso de arritmia ventricular, use lidocaína o un betabloqueante. [[K7 s. 766]]</li></ul></td></tr>
</tbody></table>
${KL03E_SEKIL('hedefler','Llenado y regurgitación en las lesiones mitrales','Seleccione una lesión. [[K7 s. 760–767]]','Compare el llenado diastólico y el chorro sistólico en el corte esquemático. [[K7 s. 760–767]]')}
<ul>
<li>La frecuencia cardiaca lenta y el aumento súbito de la poscarga agravan la insuficiencia. [[K7 s. 764]] La bradicardia aumenta el volumen telediastólico y dilata de forma aguda el anillo mitral, con lo que aumenta el volumen regurgitante; idealmente la frecuencia cardiaca se mantiene en 80–100 lpm. [[K7 s. 764]]</li>
<li>Las situaciones que aumentan de golpe la poscarga, como la intubación o el estímulo quirúrgico con anestesia «superficial», se tratan con rapidez. [[K7 s. 764]]</li>
<li>La monitorización se elige según la gravedad de la disfunción ventricular y la intervención. [[K7 s. 764]]</li>
<li>Los pacientes con función ventricular relativamente conservada evolucionan bien con la mayoría de las técnicas; mientras se evite la bradicardia, la anestesia espinal y epidural se toleran bien. [[K7 s. 765]]</li>
<li>Los pacientes con función alterada también pueden manejarse con diversos fármacos y técnicas; en la IMi grave con mala función ventricular, el catéter arterial y la ETE guían el manejo. [[K7 s. 765]]</li>
<li>En estos pacientes, los inodilatadores como la milrinona mejoran la función ventricular, reducen la resistencia sistémica y dirigen la sangre hacia delante y no hacia atrás. [[K7 s. 765]]</li>
</ul>
<div class="tbl-wrap"><table><thead><tr><th>Objetivo</th><th>Estenosis mitral</th><th>Insuficiencia mitral</th><th>Prolapso de la válvula mitral</th></tr></thead><tbody>
<tr><td>Frecuencia cardiaca</td><td>Evitar la taquicardia; en la FA, controlar la frecuencia ventricular [[K7 s. 760–761]]</td><td>80–100 lpm; evitar la bradicardia [[K7 s. 764]]</td><td>El libro no da un objetivo aparte</td></tr>
<tr><td>Precarga</td><td>Evitar tanto la hipovolemia como la sobrecarga de líquidos [[K7 s. 760]]</td><td>El libro no da un objetivo aparte</td><td>Evitar la hipovolemia [[K7 s. 767]]</td></tr>
<tr><td>Poscarga</td><td>Mantener el tono vascular con un vasopresor [[K7 s. 760]]</td><td>Evitar aumentos súbitos; su disminución es beneficiosa [[K7 s. 762]] [[K7 s. 764]]</td><td>Evitar su disminución [[K7 s. 767]]</td></tr>
<tr><td>Contractilidad</td><td>Evitar grandes aumentos del gasto [[K7 s. 760]]</td><td>Milrinona si la función es mala [[K7 s. 765]]</td><td>Evitar los factores que aumentan el vaciado ventricular [[K7 s. 767]]</td></tr>
<tr><td>Ritmo y fármacos</td><td>Mantener el ritmo sinusal; fenilefrina [[K7 s. 760–761]]</td><td>El bloqueo neuroaxial sin bradicardia se tolera bien [[K7 s. 765]]</td><td>En la arritmia ventricular, lidocaína o β-bloqueante; agonista α puro [[K7 s. 766–767]]</td></tr>
</tbody></table></div></section>

<section class="wrap blk ders-sec" id="kl03e-mkp"><h2>Prolapso de la válvula mitral</h2>
<p class="intro">El prolapso de la válvula mitral (PVM, síndrome de Barlow) se reconoce clásicamente por un clic mesosistólico a la auscultación, al que puede acompañar un soplo sistólico apical tardío. [[K7 s. 765–766]]</p>
${KL03E_SEKIL('mkp_resim','Válvula mitral prolapsante: toque un número','En la sístole el velo posterior se abomba por encima del plano del anillo, hacia la aurícula izquierda. [[K7 s. 766]]')}
<ul>
<li>Es un trastorno relativamente frecuente, presente en el 1–2,5% de la población general. [[K7 s. 766]]</li>
<li>La auscultación sugiere el diagnóstico; lo confirma la ecocardiografía, que muestra el prolapso de los velos hacia la aurícula izquierda en la sístole. [[K7 s. 766]]</li>
<li>Quienes tienen soplo suelen presentar algún grado de IMi; el velo posterior se afecta con más frecuencia que el anterior, y el anillo también puede dilatarse. [[K7 s. 766]]</li>
<li>En la anatomía patológica, la mayoría de los pacientes presenta redundancia de los velos o degeneración mixomatosa. [[K7 s. 766]]</li>
<li>La mayoría de los casos son esporádicos o familiares y afectan a personas por lo demás sanas; es frecuente en las enfermedades del tejido conjuntivo, en especial en el síndrome de Marfan. [[K7 s. 766]]</li>
</ul>
<p>La gran mayoría de los pacientes está asintomática, pero en una pequeña parte progresa la degeneración mixomatosa. [[K7 s. 766]] Si hay síntomas, se observan dolor torácico, arritmia, episodios embólicos, IMi marcada, endocarditis infecciosa y, rara vez, muerte súbita. [[K7 s. 766]] Las arritmias auriculares y ventriculares son frecuentes; aunque se han descrito bradiarritmias, la arritmia sostenida más común es la TSV paroxística, y las vías accesorias AV anormales son más frecuentes. [[K7 s. 766]]</p>
<p>La mayoría de los pacientes tiene una esperanza de vida normal; en alrededor del 15% se desarrolla IMi progresiva y, en una parte menor, embolia o endocarditis infecciosa. [[K7 s. 766]] El riesgo de complicaciones parece mayor en quienes tienen tanto clic como soplo sistólico. [[K7 s. 766]] En caso de antecedente de embolia se usa un anticoagulante o un antiagregante, y en la arritmia, con frecuencia un β-bloqueante. [[K7 s. 766]] La profilaxis de la endocarditis se trata en <a href="#/dersler/klinik/03f">la lección siguiente</a>.</p></section>

<section class="wrap blk ders-sec" id="kl03e-mkp-anestezi"><h2>Anestesia en el prolapso: mantenga el ventrículo lleno</h2>
<p class="intro">El manejo se basa en la evolución clínica del paciente; la mayoría está asintomática y no requiere cuidados especiales. [[K7 s. 766]]</p>
${KL03E_SEKIL('mkp_onyuk','El prolapso aumenta al reducirse el ventrículo','A medida que el deslizador reduce el volumen ventricular, el velo asciende más por encima del plano del anillo y el chorro regurgitante crece; los botones muestran los factores que reducen el volumen y el vasopresor correcto. [[K7 s. 766–767]]','Esquema: el volumen y la profundidad del prolapso son magnitudes relativas. [[K7 s. 766–767]]')}
<p>Durante la cirugía, en especial tras el estímulo simpático, pueden aparecer arritmias ventriculares; suelen responder a la lidocaína o a un β-bloqueante. [[K7 s. 766]] La IMi por prolapso empeora conforme el ventrículo se reduce; por eso se evitan la hipovolemia y los factores que aumentan el vaciado ventricular y disminuyen la poscarga. [[K7 s. 766–767]] Como vasopresor pueden preferirse los agonistas α puros (como la fenilefrina) a los agonistas predominantemente β. [[K7 s. 767]] El fundamento es el mismo principio: el agonista α puro aumenta la poscarga y no acelera el vaciado ventricular, mientras que el agonista β vacía más el ventrículo, lo reduce y aumenta el prolapso. [[K7 s. 766–767]] Es lo contrario de la IMi, en la que la disminución de la poscarga nos resulta beneficiosa. [[K7 s. 764]] [[K7 s. 767]]</p></section>

<section class="wrap blk ders-sec" id="kl03e-p1"><h2>Part I · Verdadero o falso múltiple</h2>
<p>Marque cada enunciado como verdadero o falso y después lea las explicaciones.</p>
<div class="viz"><div data-viz="mtf" data-q="kl03e-1"></div></div>
<div class="viz"><div data-viz="mtf" data-q="kl03e-2"></div></div>
<div class="viz"><div data-viz="mtf" data-q="kl03e-3"></div></div></section>

<section class="wrap blk ders-sec" id="kl03e-p2"><h2>Part II · SOE 3 · Anestesia clínica</h2>
<div class="card soe-soru"><h3>Pregunta inicial</h3><p>Un paciente con estenosis mitral reumática y fibrilación auricular crónica, en tratamiento anticoagulante, va a ser sometido a una cirugía abdominal en la que se esperan grandes desplazamientos de líquidos. [[K7 s. 757–760]] ¿Qué evalúa antes de la cirugía y con qué objetivos hemodinámicos conduce la anestesia?</p></div>
<h3>Esquema de respuesta</h3><ol class="iskelet">
<li>Interrogo sobre los síntomas (disnea, ortopnea, capacidad de ejercicio), el antecedente de embolia y los signos de insuficiencia derecha, me informo del área valvular y de la función del ventrículo izquierdo en la última ETT y documento con el TP/INR que la anticoagulación se ha revertido. [[K7 s. 755–757]]</li>
<li>Mis objetivos: evitar la taquicardia y el aumento súbito del gasto, controlar la frecuencia ventricular y administrar los líquidos sin defecto ni exceso, porque el gradiente aumenta con la frecuencia y con el gasto, y el exceso de líquidos produce edema pulmonar. [[K7 s. 758]] [[K7 s. 760–761]]</li>
<li>Establezco monitorización arterial invasiva y uso ETE o un monitor no invasivo del gasto cardiaco; tengo presente que la presión de enclavamiento refleja el gradiente y no el llenado del ventrículo izquierdo. [[K7 s. 760]]</li>
<li>En la inducción elijo fármacos que preserven la duración de la diástole y mantengo el tono vascular con fenilefrina (si hace falta, vasopresina o noradrenalina); ante la taquicardia profundizo con un opioide o administro esmolol. [[K7 s. 760–761]]</li>
<li>Si una TSV súbita deteriora la hemodinámica, aplico cardioversión. [[K7 s. 761]]</li></ol>
<div class="note"><b>Dibuje / Explique.</b> Cómo el aumento de la frecuencia cardiaca y del gasto acorta la diástole y eleva el gradiente transvalvular y la presión de la aurícula izquierda; y en qué se diferencia el bucle presión–volumen de la EM y de la IMi crónica del normal. [[K7 s. 757–762]]</div>
<h3>Posibles preguntas adicionales</h3><ul><li>Si el mismo paciente tuviera insuficiencia mitral grave, ¿cómo cambiarían sus objetivos de frecuencia cardiaca y de poscarga?</li><li>¿Anestesia espinal o epidural, y por qué?</li><li>¿Por qué elige un agonista α puro en el prolapso de la válvula mitral?</li><li>¿Por qué difiere el resultado de la reparación valvular en la insuficiencia mitral primaria y secundaria?</li><li>¿Qué sugiere una onda cv prominente en la presión venosa central?</li></ul></section>

<section class="wrap blk ders-sec" id="kl03e-ozet"><h2>Resumen</h2><ul class="ozet">
<li>La evaluación establece la lesión, su gravedad, la función ventricular y los efectos sobre otros órganos; ante la sospecha, la ETT es una indicación de clase I. [[K7 s. 754–755]]</li>
<li>En la EM el gradiente aumenta con la frecuencia cardiaca, el gasto y el ritmo; la taquicardia y la FA lo empeoran, y los líquidos se administran sin defecto ni exceso. [[K7 s. 757–760]]</li>
<li>En la EM la presión de enclavamiento refleja el gradiente; en la hipotensión se prefiere fenilefrina a efedrina. [[K7 s. 760–761]]</li>
<li>En la IMi, la disminución de la RVS y una frecuencia cardiaca de 80–100 lpm reducen la regurgitación; la bradicardia y el aumento súbito de la poscarga la agravan. [[K7 s. 762]] [[K7 s. 764]]</li>
<li>La fracción regurgitante es leve por debajo del 30%, moderada en el intervalo del 30–60% y grave por encima del 60%. [[K7 s. 762]]</li>
<li>En el PVM el prolapso aumenta al reducirse el ventrículo; se evitan la hipovolemia y la disminución de la poscarga, y puede preferirse un agonista α puro. [[K7 s. 766–767]]</li>
</ul></section>
<div data-viz="tamam" data-modul="klinik" data-bolum="03e"></div>
<nav class="ders-gec" aria-label="Entre lecciones"><a href="#/dersler/klinik/03d">← Manejo intraoperatorio en la cardiopatía isquémica, arritmias, marcapasos e insuficiencia cardiaca</a><a href="#/dersler/klinik/03f">Siguiente: Valvulopatías aórtica y tricuspídea, profilaxis de la endocarditis y anticoagulación →</a></nav>
`
};
