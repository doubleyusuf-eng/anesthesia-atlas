VERI.sorular = VERI.sorular || {};
VERI.sorular['kl03f-1'] = {
  no: 1, kagit: 'Paper B · Anestesia clínica', kok: 'Estenosis aórtica', kaynak: '[[K7 s. 767–770]]',
  onermeler: [
    {t:'En la estenosis aórtica, el volumen telediastólico del ventrículo izquierdo aumenta en las fases iniciales de la enfermedad.', d:false, n:'Lo que aumenta pronto es la presión telediastólica; el volumen telediastólico permanece normal hasta una fase muy tardía. [[K7 s. 768]]'},
    {t:'En la estenosis crítica, con gasto cardiaco normal, el gradiente transvalvular en reposo es de unos 50 mm Hg.', d:true, n:'En la estenosis crítica el área valvular es de 0,5–0,7 cm² y el paciente no puede aumentar el gasto con el esfuerzo. [[K7 s. 768]]'},
    {t:'En la estenosis aórtica grave se tolera bien una frecuencia cardiaca inferior a 50 lpm.', d:false, n:'Como el volumen sistólico es prácticamente fijo, el gasto depende de la frecuencia; una bradicardia por debajo de 50 lpm se tolera mal y 60–90 lpm es lo óptimo en la mayoría de los pacientes. [[K7 s. 769]]'},
    {t:'La taquicardia supraventricular intraoperatoria que compromete la hemodinámica se trata de inmediato con cardioversión sincronizada.', d:true, n:'El libro recomienda en este caso la cardioversión sincronizada inmediata. [[K7 s. 770]]'},
    {t:'En la estenosis leve a moderada, la anestesia epidural puede preferirse a la espinal de dosis única.', d:true, n:'En la epidural la hipotensión se instaura más despacio y puede corregirse a tiempo. [[K7 s. 770]]'}
  ]
};
VERI.sorular['kl03f-2'] = {
  no: 2, kagit: 'Paper B · Anestesia clínica', kok: 'Insuficiencia aórtica y tricuspídea', kaynak: '[[K7 s. 771–776]]',
  onermeler: [
    {t:'En la insuficiencia aórtica, la bradicardia aumenta el volumen regurgitante.', d:true, n:'Una frecuencia cardiaca lenta prolonga la diástole de forma desproporcionada y aumenta el reflujo. [[K7 s. 771]]'},
    {t:'En la insuficiencia aórtica aguda, la presión de enclavamiento capilar pulmonar puede indicar una presión telediastólica del ventrículo izquierdo más baja de la real.', d:false, n:'Por el cierre precoz de la válvula mitral, la presión de enclavamiento puede indicar una presión telediastólica más alta de la real. [[K7 s. 773]]'},
    {t:'En la insuficiencia aórtica, una dosis alta de fenilefrina puede empeorar la regurgitación.', d:true, n:'Una dosis alta puede aumentar la RVS y la presión arterial diastólica y, con ello, el reflujo; en la hipotensión se usan 25–50 mcg. [[K7 s. 774]]'},
    {t:'En la insuficiencia tricuspídea, el gasto cardiaco medido por termodilución es falsamente bajo.', d:false, n:'Según el libro, las mediciones por termodilución son falsamente elevadas en la insuficiencia tricuspídea. [[K7 s. 776]]'},
    {t:'En la insuficiencia tricuspídea, la onda de presión venosa central muestra un descenso x marcado.', d:false, n:'El descenso x desaparece y suele verse una onda cv marcada. [[K7 s. 776]]'}
  ]
};
VERI.sorular['kl03f-3'] = {
  no: 3, kagit: 'Paper B · Anestesia clínica', kok: 'Profilaxis de la endocarditis y anticoagulación', kaynak: '[[K7 s. 776–778]]',
  onermeler: [
    {t:'Antes de una ETE se necesita profilaxis de la endocarditis si no hay infección activa.', d:false, n:'Según la recomendación de clase III, en los procedimientos no dentales, incluidas la ETE y la esofagogastroduodenoscopia, no hace falta profilaxis si no hay infección activa. [[K7 s. 777]]'},
    {t:'En un paciente con antecedente de endocarditis se recomienda profilaxis antes de un procedimiento dental que implique manipular la encía.', d:true, n:'Los pacientes con antecedentes de endocarditis forman uno de los grupos de mayor riesgo; la recomendación es de clase IIa. [[K7 s. 776–777]]'},
    {t:'El receptor de un trasplante cardiaco con una válvula estructuralmente anormal pertenece al grupo de mayor riesgo.', d:true, n:'Es uno de los seis grupos de mayor riesgo del libro. [[K7 s. 777]]'},
    {t:'En un paciente con una válvula mecánica bivalva en posición aórtica y sin otros problemas, la warfarina puede suspenderse 48–72 horas antes de la operación.', d:true, n:'El objetivo es que el INR baje de 1,5. [[K7 s. 778]]'},
    {t:'En pacientes que reciben terapia puente, la heparina se suspende 12 horas antes de la operación.', d:false, n:'Según el libro, la heparina se suspende 4–6 horas antes de la operación y se reinicia en cuanto el sangrado quirúrgico lo permita. [[K7 s. 778]]'}
  ]
};

const KL03F_NAV = [
  ['as','Estenosis aórtica'], ['asyon','Anestesia en la EAo'], ['ar','Insuficiencia aórtica'], ['aryon','Anestesia en la IAo'],
  ['tr','Insuficiencia tricuspídea'], ['endo','Profilaxis de la endocarditis'], ['antikoag','Anticoagulación'],
  ['p1','Part I'], ['p2','Part II'], ['ozet','Resumen']
];
function kl03fSekil(ad, baslik, cap, foot) {
  return `<div class="viz"><div class="viz-head"><h3>${baslik}</h3></div><div data-viz="kl03f_${ad}"></div><p class="viz-cap">${cap}</p>${foot ? `<p class="viz-foot">${foot}</p>` : ''}</div>`;
}

SAYFALAR['dersler/klinik/03f'] = {
  grup: 'dersler', eyebrow: 'Clínica · Capítulo 3 · Lección 03f', baslik: 'Valvulopatías aórtica y tricúspide, profilaxis de la endocarditis y anticoagulación',
  lede: '¿Por qué en la estenosis aórtica se busca un ritmo cardiaco lento y regular y en la insuficiencia aórtica uno algo más rápido? ¿Cuándo suspende la warfarina en un paciente con válvula mecánica y en quién inicia terapia puente con heparina?',
  html: `
<nav class="wrap ders-nav" aria-label="En esta lección">${KL03F_NAV.map(([id, ad]) => `<button type="button" data-scroll="kl03f-${id}">${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="kl03f-as"><h2>Estenosis aórtica: causas y fisiopatología</h2>
<p class="intro">La estenosis aórtica valvular es la causa más frecuente de obstrucción del tracto de salida del ventrículo izquierdo. [[K7 s. 767]] Como la obstrucción casi siempre se desarrolla despacio, el ventrículo mantiene durante un tiempo el volumen sistólico mediante hipertrofia concéntrica. [[K7 s. 768]]</p>
${kl03fSekil('asalan', 'Reduzca el área valvular', 'El control deslizante cambia el área valvular; en los intervalos normal (2,5–3,5 cm²) y crítico (0,5–0,7 cm²) cambian la apertura valvular, la pared del ventrículo izquierdo y la respuesta al esfuerzo. [[K7 s. 768]]', 'Representación esquemática · Solo los límites de los intervalos y el valor de 50 mm Hg proceden del libro; no se dan cifras para los valores intermedios del área valvular. [[K7 s. 768]]')}
${kl03fSekil('asalan_res', 'Válvula normal, calcificada y bicúspide en eje corto', 'Tres morfologías valvulares en el plano medioesofágico de eje corto de la ETE. [[K7 s. 767–768]]', '')}
<p>En la estenosis crítica, con gasto normal, el gradiente transvalvular en reposo es de unos 50 mm Hg y el paciente no puede aumentar el gasto con el esfuerzo. [[K7 s. 768]] Un aumento mayor del gradiente no incrementa de forma significativa el volumen sistólico. [[K7 s. 768]] La hipertrofia concéntrica genera el gradiente necesario y reduce la tensión de la pared, pero con una estenosis prolongada la contractilidad se deteriora poco a poco. [[K7 s. 768]]</p>
<div class="cols"><div class="card"><h3>Causas</h3><ul>
<li><b>Congénita.</b> La alteración del número de valvas (con más frecuencia la válvula bicúspide) o de su estructura genera turbulencia, lesiona la válvula y acaba produciendo estenosis. [[K7 s. 767]]</li>
<li><b>Reumática.</b> Rara vez es aislada; suele coexistir con insuficiencia aórtica o con valvulopatía mitral. [[K7 s. 767]]</li>
<li><b>Degenerativa (la más frecuente).</b> En la estenosis aórtica calcificada, el desgaste hace que se deposite calcio en valvas normales y que la válvula no se abra por completo. [[K7 s. 767]] La calcificación suele asociarse a degeneración senil y se observa en la ETE, en el plano medioesofágico de eje corto de la válvula aórtica. [[K7 s. 768]]</li>
<li><b>Obstrucción extravalvular (menos frecuente).</b> Miocardiopatía hipertrófica, estenosis subvalvular congénita discreta y, rara vez, estenosis supravalvular. [[K7 s. 767]]</li></ul></div>
<div class="card"><h3>Función diastólica y contribución auricular</h3><ul>
<li>La reducción de la distensibilidad (compliancia) por la hipertrofia es una característica destacada; cabe esperar disfunción diastólica por el aumento de la masa muscular, la fibrosis o la isquemia. [[K7 s. 768]]</li>
<li>El volumen telediastólico se mantiene normal hasta una fase muy tardía, mientras que la presión telediastólica aumenta pronto. [[K7 s. 768]]</li>
<li>Como el gradiente diastólico entre la aurícula izquierda y el ventrículo disminuye, el llenado pasa a depender de la contracción auricular normal. [[K7 s. 768]] La pérdida de la sístole auricular puede desencadenar insuficiencia cardiaca congestiva o hipotensión. [[K7 s. 768]]</li></ul></div></div>
<h3>Síntomas</h3>
<ul><li><b>Tríada clásica.</b> En el paciente en fase avanzada (terminal) aparecen insuficiencia cardiaca, angina y síncope. [[K7 s. 768]] Hoy el diagnóstico es más precoz y los síntomas más típicos son la disnea, el vértigo o la angina con el esfuerzo. [[K7 s. 768]]</li>
<li><b>Gasto.</b> En el paciente sintomático el gasto en reposo puede ser normal, pero no aumenta lo suficiente con el esfuerzo. [[K7 s. 768]]</li>
<li><b>Angina.</b> Puede aparecer también sin enfermedad coronaria. [[K7 s. 768]] La hipertrofia aumenta la demanda de oxígeno, mientras que una presión sistólica intracavitaria de hasta 300 mm Hg comprime los vasos intramiocárdicos y reduce el aporte. [[K7 s. 768–769]]</li>
<li><b>Síncope.</b> Se considera que el síncope o presíncope de esfuerzo se debe a que no se tolera la vasodilatación muscular. [[K7 s. 769]] Las arritmias que causan hipoperfusión grave también pueden explicar el síncope y la muerte súbita. [[K7 s. 769]]</li></ul>
<p><b>Tratamiento.</b> Una vez que aparecen los síntomas, la mayoría de los pacientes fallece en pocos años si no se sustituye la válvula. [[K7 s. 769]] Las válvulas aórticas implantadas por catéter se usan en un número cada vez mayor de pacientes; en los jóvenes que necesitan una válvula mecánica se realiza la sustitución quirúrgica. [[K7 s. 769]] La estenosis y la insuficiencia mitrales se tratan en la lección anterior: <a href="#/dersler/klinik/03e">Valvulopatías mitrales →</a></p></section>

<section class="wrap blk ders-sec" id="kl03f-asyon"><h2>Anestesia en la estenosis aórtica</h2>
<p class="intro">En la estenosis aórtica es fundamental mantener el ritmo sinusal normal, la frecuencia cardiaca, la resistencia vascular y el volumen intravascular. [[K7 s. 769]]</p>
${kl03fSekil('asolay', 'Elija un evento intraoperatorio', 'En cada evento cambian el ECG y la onda de presión arterial del monitor, el llenado pasivo del ventrículo izquierdo y la contribución auricular a dicho llenado y el equilibrio entre la demanda y el aporte de oxígeno del miocardio; debajo aparece la respuesta que recomienda el libro. [[K7 s. 769–770]] La respuesta en rojo indica actuar de inmediato y la amarilla, vigilar con atención; en la rama de la FA y la TSV la respuesta es la cardioversión. [[K7 s. 769–770]]', 'Representación esquemática · Los límites de la frecuencia cardiaca proceden del libro; las amplitudes de las ondas y la proporción del llenado no son numéricas. [[K7 s. 769]]')}
<p>Como la distensibilidad ventricular está reducida, el paciente es muy sensible a los cambios bruscos del volumen intravascular. [[K7 s. 769]] A pesar de una hidratación adecuada, la mayoría de los pacientes se comporta como si tuviera un volumen sistólico fijo; por eso el gasto depende de la frecuencia cardiaca. [[K7 s. 769]] La pérdida de la sístole auricular oportuna, sobre todo si se acompaña de taquicardia, conduce a un deterioro rápido. [[K7 s. 769]]</p>
<div class="tbl-wrap"><table class="tbl"><thead><tr><th>Objetivo</th><th>Recomendación del libro</th></tr></thead><tbody>
<tr><td>Frecuencia cardiaca</td><td>En la mayoría de los pacientes lo óptimo es 60–90 lpm; la bradicardia por debajo de 50 lpm se tolera mal. [[K7 s. 769]]</td></tr>
<tr><td>Ritmo</td><td>La FA con respuesta ventricular rápida altera gravemente el llenado y exige cardioversión inmediata. [[K7 s. 769]] La TSV intraoperatoria que compromete la hemodinámica se trata de inmediato con cardioversión sincronizada. [[K7 s. 770]]</td></tr>
<tr><td>Ectopia</td><td>La ectopia ventricular frecuente suele reflejar isquemia, se tolera mal desde el punto de vista hemodinámico y debe tratarse. [[K7 s. 770]]</td></tr>
<tr><td>Presión arterial</td><td>Incluso una hipotensión leve se tolera mal, porque el equilibrio entre la demanda y el aporte de oxígeno del miocardio ya es precario. [[K7 s. 770]] La hipertensión moderada suele tolerarse. [[K7 s. 770]]</td></tr>
<tr><td>Taquicardia, hipertensión grave</td><td>Pueden desencadenar isquemia; se profundiza de inmediato la anestesia o se administra un β-bloqueante adrenérgico. [[K7 s. 770]]</td></tr></tbody></table></div>
<div class="cols"><div class="card"><h3>Monitorización</h3><ul>
<li>Las alteraciones basales del segmento ST y de la onda T dificultan la vigilancia de la isquemia. [[K7 s. 769]]</li>
<li>En la estenosis grave es aconsejable monitorizar la presión intraarterial, porque la mayoría de estos pacientes no tolera ni una hipotensión breve. [[K7 s. 769]]</li>
<li>Como los pacientes son muy sensibles a los vasodilatadores, estos fármacos se usan con cuidado o, si es posible, no se usan. [[K7 s. 770]]</li>
<li>La ETE es útil para vigilar la isquemia, la precarga ventricular, la contractilidad, la función valvular y los efectos del tratamiento. [[K7 s. 770]]</li></ul></div>
<div class="card"><h3>Fármaco y técnica</h3><ul>
<li><b>Estenosis leve a moderada</b> (por lo general asintomática): la anestesia espinal o epidural puede tolerarse, pero debe aplicarse con mucha cautela. [[K7 s. 770]] La hipotensión se desarrolla con facilidad cuando disminuyen la precarga, la poscarga o ambas; el vasoconstrictor debe estar disponible de inmediato. [[K7 s. 770]]</li>
<li>La epidural puede preferirse a la espinal de dosis única, porque la hipotensión se instaura más despacio y permite corregirla a tiempo. [[K7 s. 770]] En teoría, con un catéter espinal continuo también puede elevarse el nivel del bloqueo de forma gradual. [[K7 s. 770]]</li>
<li><b>Estenosis grave:</b> la elección del fármaco y de la técnica importa menos que el manejo eficaz de los efectos hemodinámicos. [[K7 s. 770]] La mayoría de los anestésicos generales produce, tras la inducción, vasodilatación e hipotensión que requieren tratamiento. [[K7 s. 770]]</li>
<li>La concentración del agente volátil se controla para evitar la vasodilatación excesiva, la depresión miocárdica y la pérdida de la sístole auricular normal. [[K7 s. 770]]</li>
<li>Para mantener la presión arterial suelen necesitarse vasoconstrictores como vasopresina, fenilefrina o noradrenalina. [[K7 s. 770]]</li></ul></div></div></section>

<section class="wrap blk ders-sec" id="kl03f-ar"><h2>Insuficiencia aórtica: crónica y aguda</h2>
<p class="intro">Sea cual sea la causa, la insuficiencia aórtica produce una sobrecarga de volumen del ventrículo izquierdo; la sangre que regresa al ventrículo en diástole reduce el volumen sistólico anterógrado efectivo. [[K7 s. 771]]</p>
${kl03fSekil('arhacim', 'Aumente el reflujo y compare la forma crónica y la aguda', 'El control deslizante cambia el volumen regurgitante como porcentaje del volumen sistólico; la selección muestra que el ventrículo está dilatado en la forma crónica y conserva su tamaño normal en la aguda. [[K7 s. 771–772]]', 'Representación esquemática · Los umbrales del 40% y del 60% proceden del libro; los tamaños ventriculares no son proporcionales. [[K7 s. 772]]')}
<p>El volumen sistólico total es la suma del volumen sistólico efectivo y del volumen regurgitante. [[K7 s. 771]] El volumen regurgitante depende de la frecuencia cardiaca (duración de la diástole) y del gradiente diastólico de presión en la válvula (presión diastólica aórtica menos presión telediastólica del ventrículo izquierdo). [[K7 s. 771]] Una frecuencia cardiaca lenta prolonga la diástole de forma desproporcionada y el aumento de la presión arterial diastólica agranda el gradiente; ambos incrementan el reflujo. [[K7 s. 771]] La presión diastólica sistémica y la RVS suelen ser bajas; la reducción de la poscarga facilita la eyección. [[K7 s. 771]]</p>
<div class="cols"><div class="card"><h3>Crónica</h3><ul>
<li><b>Causas.</b> La alteración valvular suele ser congénita (válvula bicúspide) o deberse a fiebre reumática; también puede afectarse la raíz aórtica. [[K7 s. 771]] Las enfermedades de la aorta ascendente dilatan el anillo: sífilis, ectasia anuloaórtica, necrosis quística de la media (con o sin síndrome de Marfan), espondilitis anquilosante, artritis reumatoide y psoriásica y otras enfermedades del tejido conjuntivo. [[K7 s. 771]]</li>
<li><b>Adaptación.</b> El ventrículo se dilata poco a poco y sufre hipertrofia excéntrica; la insuficiencia aórtica grave produce los mayores volúmenes telediastólicos de todas las cardiopatías. [[K7 s. 771]] Cada aumento del volumen regurgitante se compensa con un aumento del volumen telediastólico y el volumen sistólico efectivo se mantiene. [[K7 s. 771]] Como la distensibilidad aumenta al principio, la presión telediastólica es normal o está ligeramente elevada. [[K7 s. 771]]</li>
<li><b>Deterioro.</b> Al empeorar la función ventricular disminuye la fracción de eyección; la presión telediastólica y el volumen telesistólico aumentan de forma progresiva. [[K7 s. 771–772]] Al final aparece insuficiencia cardiaca congestiva. [[K7 s. 772]]</li></ul></div>
<div class="card"><h3>Aguda</h3><ul>
<li><b>Causas.</b> Aparece con más frecuencia tras una endocarditis infecciosa, un traumatismo o una disección aórtica. [[K7 s. 771]]</li>
<li><b>Mecanismo.</b> La insuficiencia brusca no deja tiempo para la dilatación o la hipertrofia compensadoras; el ventrículo de tamaño normal no puede acoger un gran volumen regurgitante y el volumen sistólico efectivo cae con rapidez. [[K7 s. 772]] El aumento brusco de la presión telediastólica se transmite a la circulación pulmonar y produce congestión venosa pulmonar aguda. [[K7 s. 772]]</li>
<li><b>Cuadro.</b> Se presenta típicamente con edema pulmonar de inicio brusco e hipotensión. [[K7 s. 772]]</li></ul></div></div>
<ul><li><b>Síntomas y volumen regurgitante.</b> En la forma crónica, mientras el volumen regurgitante es inferior al 40% del volumen sistólico no hay síntomas o son mínimos; al superar el 60% los síntomas se agravan. [[K7 s. 772]]</li>
<li><b>Angina.</b> Puede aparecer también sin enfermedad coronaria. [[K7 s. 772]] La hipertrofia y la dilatación aumentan la demanda de oxígeno; la presión diastólica baja en la aorta reduce el flujo sanguíneo miocárdico y el flujo miocárdico máximo se da en la sístole en lugar de en la diástole. [[K7 s. 772]]</li></ul>
<h3>Tratamiento</h3>
<ul><li>La mayoría de los pacientes con insuficiencia aórtica crónica permanece asintomática durante 10 años o más; cuando aparecen síntomas manifiestos y no se sustituye la válvula, la esperanza de vida es de unos 5 años. [[K7 s. 772]]</li>
<li>En la insuficiencia crónica avanzada suelen ser útiles los diuréticos y la reducción de la poscarga, sobre todo con IECA; al bajar la presión arterial disminuye el gradiente diastólico del reflujo. [[K7 s. 772]]</li>
<li>En la insuficiencia crónica la válvula debe sustituirse antes de que se instaure una disfunción ventricular irreversible. [[K7 s. 772]]</li>
<li>En la insuficiencia aguda suelen necesitarse un inotrópico y un vasodilatador por vía intravenosa; está indicada la intervención precoz, porque el tratamiento médico por sí solo tiene una mortalidad elevada. [[K7 s. 772]]</li></ul></section>

<section class="wrap blk ders-sec" id="kl03f-aryon"><h2>Anestesia en la insuficiencia aórtica</h2>
<p class="intro">En la insuficiencia aórtica la frecuencia cardiaca se mantiene cerca del límite superior de la normalidad, en 80–100 lpm, porque la bradicardia y el aumento de la RVS incrementan el volumen regurgitante. [[K7 s. 773]]</p>
${kl03fSekil('arbasinc', 'Onda de presión arterial y reflujo en la aorta', 'Según la selección se dibuja la onda normal, la onda con presión de pulso amplia en la insuficiencia moderada y grave y el pulsus bisferiens; debajo, el flujo diastólico invertido en la aorta se extiende a la aorta descendente y abdominal a medida que la insuficiencia empeora. [[K7 s. 773–774]]', 'Representación esquemática · Las formas de onda no son numéricas. [[K7 s. 773]]')}
<p>La taquicardia puede contribuir a la isquemia miocárdica; también se evita la depresión miocárdica excesiva. [[K7 s. 773]] Se conserva el aumento compensador de la precarga, aunque una reposición excesiva de líquidos provoca con facilidad edema pulmonar. [[K7 s. 773]]</p>
<div class="cols"><div class="card"><h3>Monitorización</h3><ul>
<li>En la insuficiencia aguda o en la crónica grave se usa la monitorización hemodinámica invasiva. [[K7 s. 773]]</li>
<li>En la insuficiencia aguda la válvula mitral suele cerrarse antes de tiempo; por eso la presión de enclavamiento capilar pulmonar puede indicar una presión telediastólica más alta de la real. [[K7 s. 773]]</li>
<li>En la onda arterial, la presión de pulso suele ser muy amplia. [[K7 s. 773]] En la insuficiencia moderada o grave puede verse pulso bisferiente (pulsus bisferiens); se atribuye a la rápida expulsión de un gran volumen sistólico. [[K7 s. 773]]</li>
<li>La ETE con Doppler color es muy valiosa para medir la gravedad de la insuficiencia y orientar el tratamiento; el chorro puede ser excéntrico. [[K7 s. 773–774]]</li>
<li>La insuficiencia grave eleva con rapidez la presión del ventrículo izquierdo en diástole. [[K7 s. 774]] En la ecocardiografía se ve la inversión del flujo diastólico en la aorta; cuanto más grave es la insuficiencia, más distal se detecta este flujo invertido. [[K7 s. 774]]</li></ul></div>
<div class="card"><h3>Elección del fármaco</h3><ul>
<li>Si se mantiene el volumen intravascular, la mayoría de los pacientes tolera bien la anestesia espinal y epidural. [[K7 s. 774]]</li>
<li>Si se necesita anestesia general, los agentes inhalatorios pueden ser ideales por la vasodilatación que producen. [[K7 s. 774]]</li>
<li>Ante una hipotensión causada por la vasodilatación excesiva de la anestesia pueden usarse fenilefrina (25–50 mcg) o noradrenalina. [[K7 s. 774]] Una dosis alta de cualquiera de las dos puede aumentar la RVS y la presión arterial diastólica lo bastante como para empeorar el reflujo. [[K7 s. 774]]</li></ul></div></div>
<div class="tbl-wrap"><table class="tbl"><thead><tr><th>Objetivo</th><th>Estenosis aórtica</th><th>Insuficiencia aórtica</th></tr></thead><tbody>
<tr><td>Frecuencia cardiaca</td><td>60–90 lpm; se evita la bradicardia [[K7 s. 769]]</td><td>80–100 lpm; se evita la bradicardia [[K7 s. 773]]</td></tr>
<tr><td>RVS</td><td>Se mantiene; muy sensible a los vasodilatadores [[K7 s. 770]]</td><td>Se evita su aumento; la vasodilatación anestésica es útil [[K7 s. 773–774]]</td></tr>
<tr><td>Bloqueo neuroaxial</td><td>Con mucha cautela en la estenosis leve a moderada; puede preferirse la epidural [[K7 s. 770]]</td><td>Bien tolerado si se mantiene el volumen [[K7 s. 774]]</td></tr></tbody></table></div></section>

<section class="wrap blk ders-sec" id="kl03f-tr"><h2>Insuficiencia tricuspídea</h2>
<p class="intro">La insuficiencia tricuspídea clínicamente significativa procede con más frecuencia de un ventrículo derecho dilatado por la hipertensión pulmonar que acompaña a la insuficiencia crónica del ventrículo izquierdo. [[K7 s. 774]]</p>
${kl03fSekil('trzincir', 'Del corazón izquierdo a la presión venosa central: paso a paso', 'Los pasos siguen la cadena que va de la insuficiencia del ventrículo izquierdo a la dilatación del anillo tricúspide y de ahí a la onda de presión venosa y al hígado. [[K7 s. 774–776]] En el recuadro de presión, la onda normal aparece junto a la onda en la que, tras dilatarse el anillo, desaparece el descenso x y se marca la onda cv. [[K7 s. 776]]', 'Representación esquemática · La onda de presión no es numérica. [[K7 s. 776]]')}
<p>En la ecocardiografía, la mayoría de los pacientes presenta una insuficiencia tricuspídea mínima o leve y el volumen regurgitante casi siempre carece de importancia. [[K7 s. 774]] La insuficiencia también puede aparecer tras una endocarditis infecciosa, una fiebre reumática, un síndrome carcinoide o un traumatismo torácico; en la anomalía de Ebstein, la inserción anormal de las valvas desplaza la válvula hacia abajo. [[K7 s. 774]]</p>
<h3>Fisiopatología</h3>
<ul><li>La insuficiencia crónica del ventrículo izquierdo eleva de forma sostenida las presiones vasculares pulmonares; el aumento persistente de la poscarga dilata poco a poco el ventrículo derecho, de pared fina, y la dilatación excesiva del anillo acaba produciendo insuficiencia. [[K7 s. 774–775]]</li>
<li>El aumento del volumen telediastólico permite que el ventrículo derecho acoja el volumen regurgitante y mantenga el flujo anterógrado efectivo. [[K7 s. 775]] Como la aurícula derecha y la vena cava son distensibles, la presión media de la aurícula derecha y la presión venosa central suelen aumentar solo ligeramente. [[K7 s. 775]]</li>
<li>El aumento agudo o marcado de la presión de la arteria pulmonar incrementa el volumen regurgitante y se refleja en la elevación de la presión venosa central. [[K7 s. 775]] Un aumento brusco y marcado de la poscarga del ventrículo derecho reduce de forma acusada el gasto efectivo del ventrículo derecho, disminuye la precarga del ventrículo izquierdo y puede desencadenar hipotensión sistémica. [[K7 s. 775]]</li>
<li>La hipertensión venosa crónica produce congestión pasiva en el hígado y disfunción hepática progresiva. [[K7 s. 775]] Si la insuficiencia grave del ventrículo derecho impide un llenado adecuado del corazón izquierdo, puede aparecer un cortocircuito (shunt) derecha-izquierda a través del foramen oval permeable y una hipoxemia marcada. [[K7 s. 775]]</li>
<li>En la ecocardiografía, el ventrículo derecho normal no llega al ápex cardiaco. [[K7 s. 775]] A medida que el corazón derecho se dilata se vuelve globular, llega al ápex y aplana el tabique interventricular; estos cambios pueden alterar la función del corazón izquierdo. [[K7 s. 775]]</li></ul>
<p><b>Tratamiento.</b> La mayoría de los pacientes tolera bien la insuficiencia tricuspídea; el tratamiento se dirige a la enfermedad subyacente, que suele ser más importante. [[K7 s. 775]] Cuando se sustituye otra válvula en un paciente con insuficiencia moderada a grave, se ha descrito que la corrección mediante anuloplastia es útil. [[K7 s. 775]]</p>
<div class="cols"><div class="card"><h3>Objetivos</h3><ul>
<li>Los objetivos hemodinámicos se dirigen ante todo a la enfermedad subyacente. [[K7 s. 775]]</li>
<li>Para preservar el volumen sistólico efectivo del ventrículo derecho y la precarga del ventrículo izquierdo se evitan la hipovolemia y los factores que aumentan la poscarga del ventrículo derecho, como la hipoxia y la acidosis. [[K7 s. 775–776]]</li>
<li>En la ventilación mecánica, la PEEP y la presión media alta de la vía aérea pueden ser indeseables, porque reducen el retorno venoso y aumentan la poscarga del ventrículo derecho. [[K7 s. 776]]</li></ul></div>
<div class="card"><h3>Monitorización y fármaco</h3><ul>
<li>La monitorización invasiva puede ser útil. [[K7 s. 776]] El catéter de arteria pulmonar se usa poco y a menudo no es posible colocarlo; en raras ocasiones, un flujo regurgitante intenso dificulta el paso del catéter a través de la válvula tricúspide. [[K7 s. 776]]</li>
<li>Una presión venosa central en aumento indica que empeora la disfunción del ventrículo derecho. [[K7 s. 776]] En la morfología de la onda desaparece el descenso x y suele haber una onda cv marcada. [[K7 s. 776]]</li>
<li>Las mediciones del gasto cardiaco por termodilución son falsamente elevadas por la insuficiencia. [[K7 s. 776]] La ETE con Doppler color evalúa la gravedad y las alteraciones asociadas. [[K7 s. 776]]</li>
<li>El fármaco se elige según la enfermedad subyacente; la mayoría de los pacientes tolera bien la anestesia espinal y epidural. [[K7 s. 776]] Antes de cualquier técnica regional debe descartarse la coagulopatía por disfunción hepática. [[K7 s. 776]]</li></ul></div></div></section>

<section class="wrap blk ders-sec" id="kl03f-endo"><h2>Profilaxis de la endocarditis</h2>
<p class="intro">Las guías de la ACC/AHA han cambiado de forma notable en los últimos años y han reducido las indicaciones de profilaxis antibiótica; se considera que el riesgo de administrar el antibiótico suele ser mayor que la probabilidad de una endocarditis perioperatoria. [[K7 s. 776]]</p>
${kl03fSekil('endokarar', '¿Se necesita profilaxis?', 'Elija un escenario; el árbol de decisión resalta la rama correspondiente y la clase de recomendación, y la franja inferior muestra cómo se fijan las bacterias en una zona de endotelio lesionado. [[K7 s. 776–778]] Solo se llega a la profilaxis si se dan a la vez dos condiciones: pertenecer al grupo de mayor riesgo y someterse a un procedimiento dental que afecte a la encía o a la mucosa oral. [[K7 s. 776–777]]', 'El árbol de decisión sigue las recomendaciones de la ACC/AHA del libro. [[K7 s. 776–777]]')}
<p>La profilaxis se recomienda en los pacientes de mayor riesgo sometidos a un procedimiento dental que implique manipular la encía o perforar la mucosa oral (clase IIa). [[K7 s. 776]] Según las recomendaciones de clase III, en los procedimientos no dentales, incluidas la ETE y la esofagogastroduodenoscopia, no hace falta profilaxis si no hay infección activa. [[K7 s. 777]]</p>
<div class="card"><h3>Grupos de mayor riesgo</h3><ol>
<li>Portadores de una válvula cardiaca protésica o de material protésico en el corazón [[K7 s. 777]]</li>
<li>Antecedente de endocarditis [[K7 s. 777]]</li>
<li>Cardiopatía congénita parcialmente corregida o sin corregir [[K7 s. 777]]</li>
<li>Cardiopatía congénita con defecto residual tras la corrección [[K7 s. 777]]</li>
<li>Cardiopatía congénita en los primeros 6 meses tras una corrección completa por catéter o por cirugía [[K7 s. 777]]</li>
<li>Receptores de un trasplante cardiaco con una válvula estructuralmente anormal [[K7 s. 777]]</li></ol></div>
<div class="tbl-wrap"><table class="tbl"><thead><tr><th>Situación (procedimiento dental; dosis única 30–60 min antes)</th><th>Fármaco</th><th>Adulto</th><th>Niño</th></tr></thead><tbody>
<tr><td>Puede tomar por vía oral</td><td>Amoxicilina</td><td>2 g</td><td>50 mg/kg [[K7 s. 777]]</td></tr>
<tr><td rowspan="2">No puede tomar por vía oral</td><td>Ampicilina</td><td>2 g IM o IV</td><td>50 mg/kg IM o IV [[K7 s. 777]]</td></tr>
<tr><td>Cefazolina o ceftriaxona</td><td>1 g IM o IV</td><td>50 mg/kg IM o IV [[K7 s. 777]]</td></tr>
<tr><td rowspan="3">Alergia a penicilina o ampicilina, puede tomar por vía oral</td><td>Cefalexina</td><td>2 g</td><td>50 mg/kg [[K7 s. 777]]</td></tr>
<tr><td>Clindamicina</td><td>600 mg</td><td>20 mg/kg [[K7 s. 777]]</td></tr>
<tr><td>Azitromicina o claritromicina</td><td>500 mg</td><td>15 mg/kg [[K7 s. 777]]</td></tr>
<tr><td rowspan="2">Alergia a penicilina o ampicilina, no puede tomar por vía oral</td><td>Cefazolina o ceftriaxona</td><td>1 g IM o IV</td><td>50 mg/kg IM o IV [[K7 s. 777]]</td></tr>
<tr><td>Clindamicina</td><td>600 mg IM o IV</td><td>20 mg/kg IM o IV [[K7 s. 777]]</td></tr></tbody></table></div>
<p>Esta tabla procede de la actualización de 2008 del ACC y la AHA y corresponde a la Tabla 21–12 del libro. [[K7 s. 777]] En lugar de cefalexina puede usarse otra cefalosporina oral de primera o segunda generación a una dosis equivalente para adultos o niños. [[K7 s. 777]] No deben usarse cefalosporinas en quienes tengan antecedentes de anafilaxia, angioedema o urticaria por penicilina o ampicilina. [[K7 s. 777]]</p>
<p>Se piensa que la endocarditis se desarrolla en zonas de endotelio lesionado, donde las bacterias pueden asentarse y multiplicarse durante la bacteriemia; las zonas con mayor velocidad del flujo sanguíneo lesionan el endotelio y ofrecen a las bacterias un lugar donde fijarse. [[K7 s. 778]] Las guías cambian continuamente y no se consideran un «estándar de atención»; aun así, a menudo hay que justificar por qué un caso se aparta de la guía, ya que ese apartamiento queda fuera de la práctica «basada en la evidencia». [[K7 s. 778]] Ante un paciente de riesgo tan alto se recomienda revisar la guía de la ACC/AHA. [[K7 s. 778]]</p>
<div class="note plain"><b>Nota del Atlas.</b> La tabla del libro ofrece la clindamicina como opción en la alergia a la penicilina. En el comunicado científico de la AHA de 2021, la clindamicina ya no se recomienda para la profilaxis de los procedimientos dentales.</div></section>

<section class="wrap blk ders-sec" id="kl03f-antikoag"><h2>Anticoagulación en las válvulas protésicas</h2>
<p class="intro">Los pacientes con válvulas protésicas mecánicas necesitan anticoagulación, que hoy se realiza con warfarina. [[K7 s. 778]]</p>
${kl03fSekil('kopru', 'Plan de warfarina antes de la operación', 'Elija el riesgo trombótico; la línea de tiempo muestra la suspensión de la warfarina, el umbral del INR, el puente de heparina y el reinicio. [[K7 s. 778]] En la rama de riesgo bajo no hay puente; en la de riesgo alto la heparina se inicia cuando el INR baja de 2,0 y se suspende 4–6 horas antes de la operación. [[K7 s. 778]]', 'Las horas y los valores del INR proceden del libro; el eje de tiempo no está a escala. [[K7 s. 778]]')}
${kl03fSekil('kopru_res', 'Prótesis valvular aórtica mecánica bivalva', 'Estructura de la prótesis mecánica abierta y su colocación en la raíz aórtica. [[K7 s. 778]]', '')}
<p>Para prevenir la formación de trombos, la aspirina también está indicada tanto en pacientes con válvulas mecánicas como en aquellos con bioprótesis. [[K7 s. 778]] En las bioprótesis mitrales a veces se usa además warfarina al principio. [[K7 s. 778]] La cirugía no cardiaca exige a menudo una interrupción temporal de la anticoagulación. [[K7 s. 778]]</p>
<ol><li><b>Riesgo trombótico bajo.</b> En el paciente con una válvula mecánica bivalva en posición aórtica y sin otros problemas (p. ej., sin FA ni hipercoagulabilidad), la warfarina se suspende 48–72 horas antes de la operación y se espera a que el INR baje de 1,5. [[K7 s. 778]]</li>
<li><b>Riesgo trombótico alto.</b> Se suspende la warfarina; cuando el INR baja de 2,0 se inicia heparina no fraccionada o de bajo peso molecular. [[K7 s. 778]]</li>
<li><b>Heparina.</b> Se suspende 4–6 horas antes de la operación, se reinicia en cuanto el sangrado quirúrgico lo permita y se mantiene hasta que el paciente vuelva a la warfarina. [[K7 s. 778]]</li>
<li><b>Cirugía urgente.</b> Para revertir el efecto de la warfarina puede administrarse, si es necesario, plasma fresco congelado o concentrado de complejo protrombínico. [[K7 s. 778]]</li></ol>
<p>Antes de modificar cualquier pauta perioperatoria de anticoagulantes o antiagregantes, el anestesiólogo debe consultar siempre con el cirujano y con el médico que regula la anticoagulación. [[K7 s. 778]]</p>
<div class="note plain"><b>Nota del Atlas.</b> El tiempo de suspensión de 4–6 horas del libro corresponde a la heparina no fraccionada intravenosa. En las recomendaciones actuales, la última dosis terapéutica de heparina de bajo peso molecular se administra unas 24 horas antes de la operación.</div></section>

<section class="wrap blk ders-sec" id="kl03f-p1"><h2>Part I · Verdadero/falso múltiple</h2>
<p>Valore cada afirmación por separado.</p>
<div class="viz"><div data-viz="mtf" data-q="kl03f-1"></div></div>
<div class="viz"><div data-viz="mtf" data-q="kl03f-2"></div></div>
<div class="viz"><div data-viz="mtf" data-q="kl03f-3"></div></div></section>

<section class="wrap blk ders-sec" id="kl03f-p2"><h2>Part II · SOE 3 · Anestesia clínica</h2>
<div class="card soe-soru"><h3>Pregunta inicial</h3><p>Un paciente anciano con estenosis aórtica calcificada grave va a ser sometido a cirugía no cardiaca con anestesia general. [[K7 s. 767–770]] Tras la inducción, la presión arterial desciende y en el monitor aparece una FA con respuesta ventricular rápida. [[K7 s. 769–770]] ¿Qué piensa y qué hace, y en qué orden?</p></div>
<h3>Esquema de respuesta</h3><ol class="iskelet">
<li>La pérdida de la contribución auricular y la taquicardia alteran gravemente el llenado de un ventrículo con distensibilidad reducida; este cuadro exige cardioversión inmediata. [[K7 s. 768–769]]</li>
<li>Corrijo de inmediato la hipotensión con un vasoconstrictor como vasopresina, fenilefrina o noradrenalina, porque este paciente tolera mal incluso una hipotensión leve. [[K7 s. 770]]</li>
<li>Mantengo la concentración del agente volátil en un nivel que no produzca vasodilatación ni depresión miocárdica y evito los vasodilatadores. [[K7 s. 770]]</li>
<li>Mi objetivo es el ritmo sinusal, una frecuencia cardiaca de 60–90 lpm, y una resistencia vascular y un volumen conservados; tampoco permito una bradicardia por debajo de 50 lpm. [[K7 s. 769]]</li>
<li>Vigilo la presión de forma continua con un catéter intraarterial y valoro con la ETE la isquemia, la precarga, la contractilidad y la respuesta al tratamiento. [[K7 s. 769–770]]</li></ol>
<div class="note"><b>Dibuje / Explique.</b> Dibuje la cadena que va de la hipertrofia ventricular en la estenosis aórtica al aumento de la presión telediastólica y a la dependencia de la sístole auricular; en la insuficiencia aórtica, represente gráficamente cómo la frecuencia cardiaca y el gradiente diastólico determinan el volumen regurgitante. [[K7 s. 768]][[K7 s. 771]]</div>
<h3>Posibles preguntas adicionales</h3><ul><li>Si este paciente solicitara un bloqueo neuroaxial para una intervención ortopédica, ¿qué técnica elegiría y con qué precauciones?</li><li>En la insuficiencia aórtica, ¿por qué la frecuencia cardiaca objetivo es más alta y por qué limita la dosis de fenilefrina?</li><li>En la insuficiencia tricuspídea, ¿cómo cambian la onda de presión venosa central y la medición por termodilución?</li><li>¿Cómo manejaría antes de la operación la warfarina de un paciente con una válvula mitral mecánica y FA?</li><li>¿A qué paciente administraría profilaxis de la endocarditis antes de un procedimiento dental y la administraría antes de una ETE?</li></ul></section>

<section class="wrap blk ders-sec" id="kl03f-ozet"><h2>Resumen</h2><ul class="ozet">
<li>En la estenosis aórtica crítica, el área valvular es de 0,5–0,7 cm²; la presión telediastólica aumenta pronto y el llenado depende de la contracción auricular. [[K7 s. 768]]</li>
<li>En la estenosis aórtica se mantienen el ritmo sinusal, la frecuencia cardiaca de 60–90 lpm, la resistencia vascular y el volumen; la hipotensión se corrige de inmediato con un vasoconstrictor. [[K7 s. 769–770]]</li>
<li>En la insuficiencia aórtica, una frecuencia cardiaca de 80–100 lpm y una RVS baja reducen el reflujo; en la forma aguda, la presión de enclavamiento puede ser engañosamente alta. [[K7 s. 773]]</li>
<li>En la insuficiencia tricuspídea el tratamiento se dirige a la enfermedad subyacente; la hipoxia, la acidosis y la presión alta de la vía aérea aumentan la poscarga del ventrículo derecho. [[K7 s. 775–776]]</li>
<li>La profilaxis de la endocarditis se recomienda solo en el paciente de mayor riesgo sometido a un procedimiento dental que afecte a la encía o a la mucosa. [[K7 s. 776–777]]</li>
<li>En la válvula aórtica mecánica de riesgo bajo, la warfarina se suspende 48–72 horas antes; en el riesgo alto se instaura un puente de heparina cuando el INR baja de 2,0. [[K7 s. 778]]</li></ul>
<div data-viz="tamam" data-modul="klinik" data-bolum="03f"></div>
<nav class="ders-gec" aria-label="Entre lecciones"><a href="#/dersler/klinik/03e">← Valvulopatías: estenosis mitral, insuficiencia mitral y prolapso de la válvula mitral</a><a href="#/dersler/klinik/03g">Siguiente: Cardiopatías congénitas →</a></nav></section>`
};
