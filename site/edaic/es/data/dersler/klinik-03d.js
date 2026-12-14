VERI.sorular = VERI.sorular || {};
VERI.sorular['kl03d-1'] = {
  no: 1, kagit: 'Paper B · Anestesia clínica', kok: 'Monitorización intraoperatoria de la isquemia en la enfermedad arterial coronaria', kaynak: '[[K7 s. 739–744]]',
  onermeler: [
    {t:'La depresión del ST con pendiente ascendente es más específica de isquemia que la de pendiente descendente.', d:false, n:'La depresión del ST descendente y horizontal es más específica que la ascendente. [[K7 s. 741]]'},
    {t:'Si solo puede monitorizarse una derivación, la opción más sensible es la V5 modificada.', d:true, n:'La V5 modificada ofrece la mayor sensibilidad en una sola derivación; lo ideal es monitorizar al menos dos derivaciones a la vez. [[K7 s. 742]]'},
    {t:'La hipotensión es el signo hemodinámico más precoz y más frecuente del episodio isquémico.', d:false, n:'Los signos más frecuentes son la hipertensión y la taquicardia; la hipotensión es un signo tardío y desfavorable de disfunción ventricular progresiva. [[K7 s. 743]]'},
    {t:'Una nueva alteración regional de la motilidad parietal indica isquemia antes que los cambios del ECG.', d:true, n:'En estudios con animales en los que se reduce el flujo coronario, la alteración de la motilidad parietal aparece antes que los cambios del ECG. [[K7 s. 744]]'},
    {t:'En la cirugía no cardiaca se recomienda la ETE intraoperatoria sistemática.', d:false, n:'Según las recomendaciones de la ACC/AHA, la ETE intraoperatoria sistemática no aporta beneficio; la ETE es adecuada ante inestabilidad hemodinámica y cuando se dispone de personal experto. [[K7 s. 740]]'}
  ]
};
VERI.sorular['kl03d-2'] = {
  no: 2, kagit: 'Paper B · Anestesia clínica', kok: 'Arritmias supraventriculares y ventriculares perioperatorias', kaynak: '[[K7 s. 744–749]]',
  onermeler: [
    {t:'En el síndrome de WPW conocido, la TSV puede tratarse con procainamida o ibutilida.', d:true, n:'En el WPW conocido pueden usarse estos dos fármacos; la recomendación sobre el uso de amiodarona, adenosina, digoxina y antagonistas del calcio no dihidropiridínicos es de clase III. [[K7 s. 745]]'},
    {t:'En la FA de duración desconocida basta una semana de anticoagulación antes de la cardioversión.', d:false, n:'Si la duración supera las 48 h o se desconoce, se recomienda anticoagulación durante 3 semanas antes y 4 semanas después de la cardioversión. [[K7 s. 746]]'},
    {t:'La TV no sostenida dura menos de 30 s y termina de forma espontánea.', d:true, n:'La TV sostenida, en cambio, dura más de 30 s. [[K7 s. 748]]'},
    {t:'En la torsade de pointes dependiente de pausas, la estimulación con marcapasos o la perfusión de isoprenalina pueden ser útiles.', d:true, n:'En la torsade que aparece con pausas, la estimulación con marcapasos puede ser eficaz y algunos pacientes se benefician de la perfusión de isoprenalina. [[K7 s. 749]]'},
    {t:'Si un paciente con vía accesoria desarrolla FA, el verapamilo enlentece la conducción por la vía accesoria.', d:false, n:'La digital, el verapamilo y el diltiazem enlentecen la conducción por el nodo AV, pero no por la vía accesoria; puede producirse colapso hemodinámico. [[K7 s. 746]]'}
  ]
};
VERI.sorular['kl03d-3'] = {
  no: 3, kagit: 'Paper B · Anestesia clínica', kok: 'Paciente con DAI, insuficiencia cardiaca y miocardiopatía hipertrófica', kaynak: '[[K7 s. 749–754]]',
  onermeler: [
    {t:'Colocar un imán sobre el DAI lo convierte en un marcapasos asíncrono.', d:false, n:'El imán puede desactivar la función antitaquicardia del DAI, pero no lo convierte en marcapasos asíncrono. [[K7 s. 750]]'},
    {t:'Si se va a usar electrobisturí monopolar, la placa de retorno se coloca lo más cerca posible del DAI.', d:false, n:'La placa de retorno se coloca lejos del DAI; el electrobisturí bipolar y las ráfagas cortas también reducen la probabilidad de problemas. [[K7 s. 750]]'},
    {t:'Un descenso brusco de la presión arterial durante un procedimiento de electrofisiología sugiere taponamiento pericárdico.', d:true, n:'En esta situación se sospecha taponamiento; puede ser necesario un drenaje urgente. [[K7 s. 749]]'},
    {t:'En la miocardiopatía hipertrófica se busca vasodilatación y aumento de la contractilidad para reducir la obstrucción del tracto de salida.', d:false, n:'El objetivo es mantener un volumen intravascular adecuado, evitar la vasodilatación y reducir la contractilidad con un β-bloqueante. [[K7 s. 754]]'},
    {t:'En el paciente con insuficiencia cardiaca que toma diuréticos deben medirse los electrolitos antes de la cirugía.', d:true, n:'Los diuréticos provocan con frecuencia hipopotasemia. [[K7 s. 753]]'}
  ]
};

const KL03D_NAV = [
  ['denge','Oferta–demanda'], ['izlem','Monitorización y recomendaciones'], ['ekg','ECG'], ['stent','Stent'], ['tee','Hemodinámica y ETE'],
  ['svt','TSV y WPW'], ['af','AF'], ['vt','Arritmias ventriculares'], ['crt','DAI y TRC'], ['icd','DAI en quirófano'],
  ['ky','Insuficiencia cardiaca'], ['diyastol','Función diastólica'], ['hkm','MCH'], ['p1','Part I'], ['p2','Part II'], ['ozet','Resumen']
];
function KL03D_SEKIL(id, baslik, cap, foot, ic) {
  return `<div class="viz kl03d-sekil"><div class="viz-head"><h3>${baslik}</h3></div><div data-viz="kl03d_${id}">${ic || ''}</div><p class="viz-cap" aria-live="polite">${cap}</p>${foot ? `<p class="viz-foot">${foot}</p>` : ''}</div>`;
}

SAYFALAR['dersler/klinik/03d'] = {
  grup: 'dersler', eyebrow: 'Clínica · Capítulo 3 · Lección 03d', baslik: 'Manejo intraoperatorio en la cardiopatía isquémica, arritmias, marcapasos e insuficiencia cardiaca',
  lede: '¿Qué desencadena la isquemia durante la cirugía de un paciente coronario y dónde la ve primero? ¿Cómo cambian el plan una arritmia, un DAI, la insuficiencia cardiaca o la miocardiopatía hipertrófica?',
  html: `
<nav class="wrap ders-nav" aria-label="En esta lección">${KL03D_NAV.map(([id, ad]) => `<button type="button" data-scroll="kl03d-${id}">${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="kl03d-denge"><h2>Objetivo intraoperatorio: el equilibrio entre oferta y demanda</h2>
<p class="intro">En la cardiopatía isquémica la prioridad indiscutible es mantener un equilibrio favorable entre la oferta y la demanda de oxígeno del miocardio. [[K7 s. 739]]</p>
${KL03D_SEKIL('denge', 'Elija una alteración: ¿hacia dónde se inclina la balanza?', 'Muestra si el suceso elegido altera la demanda, la oferta o ambas, y la medida correctora que recomienda el libro. [[K7 s. 739]]', 'Representación esquemática · La balanza indica solo la dirección, no hay escala de magnitud. [[K7 s. 739]]')}
<p>El periodo quirúrgico está lleno de factores y sucesos que alteran este equilibrio; el papel principal lo desempeña la activación simpática. [[K7 s. 738–739]] La hipertensión y el aumento de la contractilidad elevan la demanda, mientras que la taquicardia aumenta la demanda y reduce la oferta. [[K7 s. 739]] La isquemia suele acompañarse de taquicardia, pero también puede aparecer sin una alteración hemodinámica evidente. [[K7 s. 739]]</p>
<ul>
<li><b>Frecuencia cardiaca y presión arterial.</b> Los aumentos mediados por el sistema nervioso autónomo se controlan con anestesia general más profunda, bloqueo adrenérgico, vasodilatadores o una combinación de ellos. [[K7 s. 739]]</li>
<li><b>Oferta.</b> Se evitan los descensos excesivos de la presión de perfusión coronaria y del contenido arterial de oxígeno. [[K7 s. 739]] En la estenosis coronaria de alto grado puede preferirse una presión diastólica más alta. [[K7 s. 739]]</li>
<li><b>PTDVI.</b> Se evita su aumento excesivo por causas como la sobrecarga de volumen; el aumento eleva la tensión parietal (poscarga) y puede reducir la perfusión subendocárdica. [[K7 s. 739]] <a href="#/dersler/fizyoloji/30">Ley de Starling y disfunción cardiaca →</a></li>
<li><b>Hemoglobina.</b> Como la transfusión tiene sus propios riesgos, no existe un umbral transfusional establecido en la EAC; aun así, la mayoría de los clínicos no desea que la hemoglobina baje de 7 g/dL. [[K7 s. 739]] La anemia puede alterar aún más el equilibrio al provocar taquicardia. [[K7 s. 739]]</li>
</ul></section>

<section class="wrap blk ders-sec" id="kl03d-izlem"><h2>Elección de la monitorización y recomendaciones intraoperatorias de la ACC/AHA</h2>
<p class="intro">El alcance de la monitorización invasiva se amplía según la gravedad de la enfermedad coronaria y la magnitud del procedimiento. [[K7 s. 740]]</p>
${KL03D_SEKIL('izlem', 'Elija paciente y procedimiento: ¿qué canal se añade al monitor?', 'Según el riesgo del paciente y la magnitud del procedimiento se añaden al monitor los canales de presión arterial, presión venosa central y ETE. [[K7 s. 740]]', 'Monitor esquemático · Las ondas solo ilustran la morfología y no incluyen cifras; II y V5 son las derivaciones que recomienda el libro. [[K7 s. 740–742]]')}
${KL03D_SEKIL('izlem_res', 'Colocación del monitor y de los catéteres en el paciente', 'Vía arterial radial, catéter en la VYI derecha, sonda de ETE y electrodos de ECG V5 y II. [[K7 s. 740–742]] [[K7 s. 751]]', '')}
<p>En el paciente con EAC grave y factores de riesgo cardiaco mayores o múltiples, es adecuada la monitorización de la presión intraarterial salvo en los procedimientos de menor envergadura. [[K7 s. 740]] En procedimientos largos o complejos con grandes desplazamientos de líquidos o pérdida de sangre, puede monitorizarse la presión venosa central y, rara vez, la presión de la arteria pulmonar. [[K7 s. 740]] El libro recomienda los métodos no invasivos de evaluación del gasto cardiaco y del volumen. [[K7 s. 740]] La ETE y la ETT aportan información cualitativa y cuantitativa sobre la contractilidad y el tamaño ventricular (precarga). [[K7 s. 740]]</p>
<table class="tbl"><caption>ACC/AHA (2014): recomendaciones sobre anestesia y manejo intraoperatorio [[K7 s. 739–740]]</caption>
<thead><tr><th>Tema</th><th>Recomendación</th></tr></thead><tbody>
<tr><td>Agente volátil o TIVA</td><td>Ambas opciones son adecuadas en la cirugía no cardiaca. [[K7 s. 740]]</td></tr>
<tr><td>Dolor perioperatorio</td><td>En la cirugía de aorta abdominal, la anestesia neuroaxial para la analgesia postoperatoria puede ser eficaz para reducir el IM. En la fractura de cadera puede considerarse la analgesia epidural preoperatoria para reducir los episodios cardiacos preoperatorios. [[K7 s. 740]]</td></tr>
<tr><td>Nitroglicerina profiláctica</td><td><b>Sin beneficio:</b> la nitroglicerina intravenosa profiláctica no reduce la isquemia miocárdica. [[K7 s. 740]]</td></tr>
<tr><td>ETE</td><td>Si se cuenta con personal experto de inmediato, la ETE perioperatoria urgente es adecuada ante inestabilidad hemodinámica. <b>Sin beneficio:</b> la ETE intraoperatoria sistemática. [[K7 s. 740]]</td></tr>
<tr><td>Temperatura corporal</td><td>Mantener la normotermia puede ser adecuado para reducir los episodios cardiacos perioperatorios. [[K7 s. 740]]</td></tr>
<tr><td>Dispositivo de soporte hemodinámico</td><td>Puede considerarse cuando se requiere cirugía no cardiaca urgente o emergente en una disfunción cardiaca grave aguda. [[K7 s. 740]]</td></tr>
<tr><td>Catéter de arteria pulmonar</td><td>Puede considerarse en situaciones que afectan de forma notable a la hemodinámica y no pueden corregirse antes de la cirugía. <b>Sin beneficio:</b> la cateterización sistemática. [[K7 s. 740]]</td></tr>
</tbody></table>
<p>En el paciente que no ha tomado nitratos de forma prolongada y no tiene evidencia de isquemia en curso, el nitrato profiláctico es inútil; este tema y la premedicación se trataron en la lección anterior. [[K7 s. 738]] <a href="#/dersler/klinik/03c">Cardiopatía isquémica: tratamiento y preparación preoperatoria →</a></p></section>

<section class="wrap blk ders-sec" id="kl03d-ekg"><h2>Isquemia en el ECG: forma de onda y derivación</h2>
<p class="intro">Los primeros signos electrocardiográficos de isquemia son cambios sutiles de la onda T; a medida que la isquemia se hace evidente aparece una depresión progresiva del ST. [[K7 s. 741]]</p>
${KL03D_SEKIL('ekg', 'Elija una forma de onda', 'Se pasa del complejo normal a los cambios de la T, a tres tipos de depresión del ST y a la elevación del ST; se indica qué significa cada forma para la isquemia. [[K7 s. 741]]', 'Representación esquemática · El libro no da valores en milímetros; la forma de las ondas sirve para comparar. [[K7 s. 741]]')}
<p>La onda T puede invertirse, hacerse picuda o presentar ambos cambios. [[K7 s. 741]] La depresión del ST descendente y horizontal es más específica de isquemia que la ascendente. [[K7 s. 741]] En la cirugía no cardiaca la elevación nueva del ST es rara; indica isquemia grave, vasoespasmo o infarto. [[K7 s. 741]] En personas jóvenes, una elevación leve del ST aislada en V3–V4 puede ser una variante normal. [[K7 s. 741]] La isquemia también puede manifestarse como una arritmia auricular o ventricular inexplicada o como un nuevo trastorno de la conducción. [[K7 s. 741]]</p>
<div class="cols"><div class="card"><h3>Sensibilidad de las derivaciones</h3><p>La sensibilidad aumenta con el número de derivaciones monitorizadas. El orden de sensibilidad decreciente es V5, V4, II, V2, V3; lo ideal es monitorizar al menos dos derivaciones a la vez. [[K7 s. 742]]</p></div>
<div class="card"><h3>Pauta habitual</h3><p>Se monitoriza la II para la isquemia de la pared inferior y las arritmias, y la V5 para la isquemia de la pared anterior. Si solo puede monitorizarse una derivación, la más sensible es la V5 modificada. [[K7 s. 742]] <a href="#/dersler/fizyoloji/58">Electrocardiograma →</a></p></div></div></section>

<section class="wrap blk ders-sec" id="kl03d-stent"><h2>Tratamiento antiagregante y momento de la cirugía en el paciente con stent coronario</h2>
<p class="intro">En el paciente con stent farmacoactivo (DES), suspender el tratamiento antiagregante aumenta mucho el riesgo de trombosis del stent y de IM perioperatorio. [[K7 s. 742]]</p>
${KL03D_SEKIL('stent', 'Elija el tipo de stent y el tiempo transcurrido desde su colocación', 'A medida que avanza el control deslizante, se ilumina el recorrido seguido en el algoritmo y cambia la clase de recomendación para la cirugía electiva. [[K7 s. 743]]', 'Construido a partir del algoritmo ACC/AHA 2016 · Umbrales de 30 días, 3 meses y 6 meses; la línea temporal no está a escala. [[K7 s. 742–743]]')}
<p>A medida que aumenta el número de pacientes con DES, se plantean problemas cuando hay que suspender el tratamiento antiagregante, como en la cirugía urgente de columna. [[K7 s. 742]] El anestesiólogo nunca suspende por su cuenta un fármaco antiagregante o antitrombótico por una razón ajena a la cirugía, por ejemplo para poder realizar una anestesia espinal. [[K7 s. 742]] Primero comenta con el paciente y con su cardiólogo los riesgos y beneficios de suspenderlo. [[K7 s. 742]] La actualización focalizada de la ACC/AHA de 2016 aborda cómo llevar a cirugía al paciente tras una ICP y qué tipo de intervención elegir en quien se prevé una cirugía posterior. [[K7 s. 742]]</p>
<ul>
<li><b>BMS, &lt;30 días:</b> clase III, perjudicial; se pospone la cirugía. [[K7 s. 743]]</li>
<li><b>BMS, ≥30 días:</b> clase I; se realiza la cirugía. [[K7 s. 743]]</li>
<li><b>DES, &lt;3 meses:</b> clase III, perjudicial; se pospone la cirugía. [[K7 s. 743]]</li>
<li><b>DES, 3–6 meses:</b> clase IIb si la DAPT va a suspenderse y el riesgo de retrasar la cirugía es mayor que el de trombosis del stent; puede considerarse la cirugía. [[K7 s. 743]]</li>
<li><b>DES, ≥6 meses:</b> clase I aunque la DAPT vaya a suspenderse; se realiza la cirugía. [[K7 s. 743]]</li>
</ul></section>

<section class="wrap blk ders-sec" id="kl03d-tee"><h2>Pistas hemodinámicas y diagnóstico precoz con ETE</h2>
<p class="intro">En el episodio isquémico las alteraciones hemodinámicas más frecuentes son la hipertensión y la taquicardia; casi siempre son la causa de la isquemia y no su consecuencia. [[K7 s. 743]]</p>
${KL03D_SEKIL('tee', 'Al disminuir el flujo coronario, ¿en qué orden aparecen los signos?', 'En el plano transgástrico de eje corto se muestra paso a paso cómo el segmento isquémico no se engrosa en sístole, junto con los trazados de ECG, presión arterial y PCP. [[K7 s. 743–744]]', 'Representación esquemática · Los estudios en animales muestran que la motilidad parietal se altera antes de que aparezcan cambios en el ECG; los trazados no incluyen cifras; el orden del aumento de la PCP y de la hipotensión tardía es esquemático. [[K7 s. 743–744]]')}
<p>La hipotensión es un signo tardío y desfavorable de disfunción ventricular progresiva. [[K7 s. 743]] La isquemia se acompaña con frecuencia, aunque no siempre, de un aumento brusco de la presión capilar pulmonar de enclavamiento; en anestesia general la medición de esta presión es hoy poco frecuente. [[K7 s. 743–744]]</p>
<p>La ETE muestra la disfunción global y regional y la función valvular. [[K7 s. 744]] Una nueva alteración regional de la motilidad parietal es un indicador de isquemia más sensible y más precoz que el ECG. [[K7 s. 744]]</p>
<div class="card"><h3>Trampas de interpretación</h3><ul>
<li>En algunos estudios, las nuevas alteraciones intraoperatorias se asocian a IM postoperatorio, pero no todas son isquémicas. [[K7 s. 744]]</li>
<li>Los cambios de la frecuencia cardiaca, de la conducción, de la precarga y de la poscarga, o la contractilidad modificada por fármacos, también pueden producir alteraciones regionales y globales. [[K7 s. 744]]</li>
<li>La disminución del engrosamiento sistólico de la pared puede ser un indicador de isquemia más fiable que el movimiento endocárdico por sí solo. [[K7 s. 744]]</li>
</ul></div></section>

<section class="wrap blk ders-sec" id="kl03d-svt"><h2>Arritmias y taquicardias supraventriculares</h2>
<p class="intro">El anestesiólogo debe estar preparado para tratar tanto los trastornos del ritmo crónicos como los de nueva aparición. [[K7 s. 744]]</p>
${KL03D_SEKIL('svt', 'Árbol de decisión en la TSV: elija las ramas', 'La tira de ECG y el circuito de reentrada en el nodo AV cambian según la rama elegida; los puntos de decisión son el colapso, la anchura del QRS y el WPW. [[K7 s. 744–745]]', 'Árbol de decisión construido a partir de las recomendaciones del libro. [[K7 s. 744–745]]')}
<p>Los trastornos electrolíticos, los defectos cardiacos estructurales, la inflamación, la isquemia miocárdica, las miocardiopatías y los trastornos de la conducción pueden contribuir a las arritmias y al bloqueo cardiaco perioperatorios. [[K7 s. 744]] La TSV puede alterar la hemodinámica por la pérdida de la sincronía AV y el acortamiento del tiempo de llenado diastólico. [[K7 s. 744]] La desaparición de la onda P en el ECG y la respuesta ventricular rápida son compatibles con TSV. [[K7 s. 744]]</p>
<p>La mayoría de las TSV se producen por un mecanismo de reentrada. [[K7 s. 744]] Cuando los tejidos de conducción se despolarizan o repolarizan a velocidades distintas, se forma un circuito que se automantiene en las vías de conducción, en el nodo AV o en ambos. [[K7 s. 744]]</p>
<div class="card"><h3>Opciones de tratamiento</h3><ul>
<li><b>Colapso hemodinámico:</b> cardioversión sincronizada. [[K7 s. 744]]</li>
<li><b>Adenosina:</b> enlentece la conducción del nodo AV y puede interrumpir el circuito de reentrada. [[K7 s. 744]]</li>
<li><b>Si no hay vía accesoria:</b> β-bloqueantes y antagonistas del calcio. [[K7 s. 744–745]]</li>
<li><b>WPW conocido:</b> procainamida o ibutilida. [[K7 s. 745]]</li>
<li><b>Clase III en el WPW (perjudicial):</b> amiodarona intravenosa, adenosina, digoxina y antagonistas del calcio no dihidropiridínicos; en la preexcitación pueden aumentar de forma peligrosa la respuesta ventricular. [[K7 s. 745]]</li>
<li><b>TSV con QRS ancho:</b> puede parecerse a una TV; se trata como TV hasta que se demuestre lo contrario. [[K7 s. 745]]</li>
</ul></div></section>

<section class="wrap blk ders-sec" id="kl03d-af"><h2>Fibrilación auricular</h2>
<p class="intro">La FA puede complicar el periodo perioperatorio; hasta el 35% de los pacientes de cirugía cardiaca desarrolla FA postoperatoria. [[K7 s. 745]]</p>
${KL03D_SEKIL('af', '¿Cómo se inicia y se mantiene la FA? Elija un mecanismo', 'En vista posterior de las aurículas se reproducen por separado el desencadenante focal, la reentrada de múltiples ondas y la respuesta ventricular rápida por vía accesoria. [[K7 s. 745–746]]', 'Representación esquemática · Los trayectos de las ondas cambian en cada ciclo. [[K7 s. 745]]')}
<p>La FA se asocia con mayor frecuencia a pérdida de músculo auricular y fibrosis. [[K7 s. 746]] La fibrosis hace que la despolarización y la repolarización dejen de ser homogéneas y puede contribuir a la reentrada. [[K7 s. 746]] La FA también puede iniciarse a menudo desde un foco en las venas pulmonares. [[K7 s. 746]]</p>
<p>En el paciente con un haz accesorio, la FA puede producir una respuesta ventricular muy rápida y colapso hemodinámico. [[K7 s. 746]] Los fármacos que enlentecen la conducción por el nodo AV, como la digital, el verapamilo y el diltiazem, no enlentecen la conducción por la vía accesoria y pueden provocar colapso. [[K7 s. 746]] La ACC/AHA recomienda también precaución con los β-bloqueantes en la preexcitación. [[K7 s. 746]]</p>
<div class="cols"><div class="card"><h3>Al llegar a cirugía</h3><ul>
<li>En la FA de larga duración se recomienda un anticoagulante para prevenir el ictus tromboembólico; la mayoría de los pacientes llega con warfarina, un inhibidor directo de la trombina o un inhibidor del factor Xa. [[K7 s. 745]]</li>
<li>Antes de un procedimiento invasivo puede suspenderse el anticoagulante oral. [[K7 s. 745]] Si el riesgo tromboembólico es alto, como en pacientes con una válvula cardiaca mecánica, suele emplearse terapia puente con heparina. [[K7 s. 745]]</li>
</ul></div>
<div class="card"><h3>Si aparece en el perioperatorio</h3><ul>
<li>La frecuencia suele controlarse con un β-bloqueante; la cardioversión química puede intentarse con amiodarona o procainamida. [[K7 s. 746]]</li>
<li>Si la duración supera las 48 h o se desconoce, se recomienda anticoagulación durante 3 semanas antes y 4 semanas después de la cardioversión eléctrica o química. [[K7 s. 746]] La ETE también permite descartar un trombo en la aurícula izquierda y en su orejuela. [[K7 s. 746]]</li>
<li>En la FA postoperatoria, la frecuencia ventricular se controla con bloqueantes del nodo AV si no hay contraindicación. [[K7 s. 746]] Si hay inestabilidad hemodinámica se intenta la cardioversión sincronizada. [[K7 s. 746]]</li>
<li>En el paciente con riesgo alto de FA tras cirugía cardiaca puede administrarse amiodarona profiláctica. [[K7 s. 746]] Muchos centros administran a todos los pacientes de cirugía coronaria un β-bloqueante o amiodarona. [[K7 s. 746]]</li>
</ul></div></div></section>

<section class="wrap blk ders-sec" id="kl03d-vt"><h2>Arritmias ventriculares: clasificación y tratamiento</h2>
<p class="intro">Se estima que la incidencia de muerte súbita cardiaca es de 1–2 por cada 1000 personas al año; por eso todo anestesiólogo debe estar preparado para tratar la TV no sostenida y sostenida y la FV. [[K7 s. 748]]</p>
<table class="tbl"><caption>Clasificación según el ECG [[K7 s. 747–748]]</caption>
<thead><tr><th>Ritmo</th><th>Criterio del ECG</th></tr></thead><tbody>
<tr><td>TV no sostenida</td><td>La TV se define por al menos tres complejos consecutivos de origen ventricular con una frecuencia &gt;100/min (ciclo &lt;600 ms). La TV no sostenida dura al menos tres latidos y termina de forma espontánea antes de 30 s; es monomorfa si el QRS tiene una sola forma, y polimorfa si el ciclo es de 600–180 ms y la forma del QRS es variable. [[K7 s. 747–748]]</td></tr>
<tr><td>TV sostenida</td><td>TV que dura más de 30 s o que debe terminarse antes de 30 s por deterioro hemodinámico; puede ser monomorfa o polimorfa. [[K7 s. 747–748]]</td></tr>
<tr><td>Taquicardia por reentrada rama-rama</td><td>TV por reentrada que afecta al sistema His–Purkinje, por lo general con morfología de BRI; se ve sobre todo en la miocardiopatía. [[K7 s. 747]]</td></tr>
<tr><td>TV bidireccional</td><td>El eje frontal del QRS cambia de dirección de un latido a otro; se asocia con frecuencia a toxicidad digitálica. [[K7 s. 747]]</td></tr>
<tr><td>Torsade de pointes</td><td>TV asociada a QT o QTc largo; los picos del QRS parecen girar alrededor de la línea isoeléctrica, como una onda sinusoidal. La forma típica comienza tras intervalos de acoplamiento corto–largo–corto, y la forma de acoplamiento corto tras una secuencia normal–corta. [[K7 s. 747–748]]</td></tr>
<tr><td>Flutter ventricular</td><td>Unos 300/min (ciclo de 200 ms), regular (variabilidad ≤30 ms), de aspecto monomorfo; no hay intervalo isoeléctrico entre los QRS. [[K7 s. 747]]</td></tr>
<tr><td>Fibrilación ventricular</td><td>Ritmo generalmente más rápido de 300/min (ciclo ≤180 ms), extremadamente irregular, con ciclo, forma y amplitud marcadamente variables. [[K7 s. 748]]</td></tr>
</tbody></table>
${KL03D_SEKIL('vt', 'Clasificación según el ECG: elija un ritmo', 'El ritmo elegido se dibuja en el papel de ECG; el compás muestra la longitud del ciclo o el QT y la escala inferior los límites de frecuencia. [[K7 s. 747–749]]', 'Tiras esquemáticas · Los límites de frecuencia y de longitud de ciclo proceden de la tabla del libro. [[K7 s. 747–748]]')}
<table class="tbl"><caption>Clasificación según la presentación clínica [[K7 s. 747]]</caption>
<thead><tr><th>Situación</th><th>Definición</th></tr></thead><tbody>
<tr><td>Estable · asintomático</td><td>No hay síntomas atribuibles a la arritmia. [[K7 s. 747]]</td></tr>
<tr><td>Estable · síntomas mínimos (p. ej., palpitaciones)</td><td>Latido fuerte o rápido en el pecho, la garganta o el cuello, percepción molesta de los latidos, sensación de latido saltado o de pausa. [[K7 s. 747]]</td></tr>
<tr><td>Inestable · presíncope</td><td>Mareo, aturdimiento, sensación de desvanecimiento, visión oscura. [[K7 s. 747]]</td></tr>
<tr><td>Inestable · síncope</td><td>Pérdida brusca de conciencia con pérdida del tono postural, no relacionada con la anestesia; se resuelve de forma espontánea y también puede ocurrir en decúbito supino. [[K7 s. 747]]</td></tr>
<tr><td>Muerte súbita cardiaca</td><td>Muerte por una parada circulatoria inesperada debida a una arritmia, por lo general en el plazo de 1 h desde el inicio de los síntomas. [[K7 s. 747]]</td></tr>
<tr><td>Parada cardiaca súbita</td><td>El mismo cuadro, pero una intervención médica, como la desfibrilación, revierte el episodio. [[K7 s. 747]]</td></tr>
</tbody></table>
<p>La clasificación según la enfermedad subyacente distingue la cardiopatía coronaria crónica, la insuficiencia cardiaca, la cardiopatía congénita, los trastornos neurológicos, el corazón estructuralmente normal, el síndrome de muerte súbita del lactante y las miocardiopatías (dilatada, hipertrófica, arritmogénica del ventrículo derecho). [[K7 s. 748]]</p>
<p>Las extrasístoles ventriculares (EV) pueden aparecer por trastornos electrolíticos (hipopotasemia, hipomagnesemia, hipocalcemia), acidosis, isquemia, episodios embólicos, estimulación mecánica por un catéter central, manipulación cardiaca y fármacos. [[K7 s. 746]] Diversas miocardiopatías también producen EV; en toda arritmia se corrige la causa subyacente. [[K7 s. 746]]</p>
<p>El paciente con ectopia ventricular y episodios de TV no sostenida se estudia de forma sistemática antes de la cirugía, aunque el riesgo perioperatorio de IM no mortal o de muerte cardiaca puede no estar aumentado. [[K7 s. 748]] Las arritmias supraventriculares y ventriculares son situaciones cardiacas activas que requieren evaluación y tratamiento antes de la cirugía no cardiaca electiva. [[K7 s. 748]] El estudio electrofisiológico determina la posibilidad de tratar la TV con ablación con catéter. [[K7 s. 748]]</p>
<div class="card"><h3>Tratamiento perioperatorio</h3><ul>
<li><b>TV:</b> cardioversión si hay deterioro hemodinámico; si no lo hay, se prueba amiodarona o procainamida. [[K7 s. 748–749]] Siempre se busca la causa de la arritmia. [[K7 s. 749]]</li>
<li><b>β-bloqueantes:</b> útiles en la TV, sobre todo si se sospecha isquemia; su uso tras el IM ha reducido la frecuencia de FV posterior al IM. [[K7 s. 749]]</li>
<li><b>Torsade:</b> se asocia a situaciones que alargan el QT. Si aparece con pausas, la estimulación con marcapasos puede ser eficaz, y en la forma dependiente de pausas puede ser útil una perfusión de isoprenalina. El sulfato de magnesio puede ser útil en el síndrome de QT largo y en los episodios de torsade. [[K7 s. 749]]</li>
<li><b>FV:</b> reanimación inmediata, desfibrilación y algoritmos de reanimación; tras una desfibrilación eficaz, la amiodarona puede estabilizar el ritmo. [[K7 s. 748–749]]</li>
</ul></div></section>

<section class="wrap blk ders-sec" id="kl03d-crt"><h2>DAI, resincronización cardiaca y laboratorio de electrofisiología</h2>
<p class="intro">El DAI se implanta en pacientes seleccionados para prevenir la muerte súbita cardiaca; en la insuficiencia cardiaca con QRS ancho, la resincronización mejora la contracción del ventrículo izquierdo. [[K7 s. 749]]</p>
${KL03D_SEKIL('crt', 'Compare el QRS ancho con la TRC', 'Se reproducen lado a lado la falta de sincronía entre la pared lateral de contracción tardía y el tabique, y la contracción simultánea con la estimulación biventricular. [[K7 s. 749]]', 'Representación esquemática · El umbral del QRS de 120 ms procede del libro; la magnitud del movimiento parietal es esquemática. [[K7 s. 749]]')}
<div class="cols"><div class="card"><h3>Indicaciones del DAI</h3><ul>
<li>Antecedente de muerte súbita cardiaca recuperada. [[K7 s. 749]]</li>
<li>Función ventricular reducida tras un IM. [[K7 s. 749]]</li>
<li>FE del ventrículo izquierdo inferior al 35%. [[K7 s. 749]]</li>
<li>Miocardiopatías dilatada, hipertrófica, arritmogénica del ventrículo derecho y genéticas. [[K7 s. 749]]</li>
</ul></div>
<div class="card"><h3>Resincronización</h3><p>En los pacientes con IC el QRS suele ser de más de 120 ms; por el retraso de la conducción, las paredes lateral y septal no se contraen de forma eficaz y la sístole pierde eficiencia. [[K7 s. 749]] La mayoría de los DAI tienen una función de estimulación biventricular que hace más eficaz la contracción; se ha demostrado que la TRC mejora el estado funcional. [[K7 s. 749]]</p></div></div>
<p class="note plain"><b>Nota del Atlas.</b> El libro dice que la mayoría de los DAI tienen estimulación biventricular; lo correcto es que la estimulación biventricular existe solo en los dispositivos TRC-D, y no en los DAI de una o dos cámaras.</p>
<p>En los procedimientos electrofisiológicos, como la implantación de un DAI y la ablación con catéter, el plan anestésico se hace según la situación subyacente. [[K7 s. 749]] Muchos pacientes tienen IC sistólica y diastólica y la presión arterial depende del tono simpático. [[K7 s. 749]] Algunos pacientes toleran la implantación del DAI con sedación profunda en lugar de anestesia general. [[K7 s. 749]]</p>
<p>Los estudios electrofisiológicos con catéter pueden ser largos; como pueden producirse atelectasias y obstrucción de la vía aérea, en el laboratorio se aplica con frecuencia anestesia general. [[K7 s. 749]] Si durante el procedimiento la presión arterial desciende bruscamente, se sospecha taponamiento pericárdico; puede ser necesario un drenaje urgente. [[K7 s. 749]] <a href="#/dersler/fizik/21b">Potenciales biológicos: ECG, EMG, EEG y marcapasos →</a></p></section>

<section class="wrap blk ders-sec" id="kl03d-icd"><h2>Paciente con DAI en quirófano: manejo en tres pasos</h2>
<p class="intro">La guía de la ASA aborda el manejo del paciente con DAI en tres pasos: antes, durante y después de la cirugía. [[K7 s. 750]]</p>
<ol>
<li><b>Antes de la cirugía.</b> Se determina el tipo de dispositivo y si se usa para la función antibradicardia; se consulta al cardiólogo sobre su función y su historial de uso. [[K7 s. 750]] La mayoría de los pacientes llevan una tarjeta con el modelo y el fabricante; llamar al fabricante aporta información sobre el rendimiento del dispositivo y sobre la elección entre reprogramar el dispositivo o usar un imán. [[K7 s. 750]]</li>
<li><b>Durante la cirugía.</b> Se identifica la posible interferencia electromagnética y, si es posible, se recomienda electrobisturí bipolar; se prepara el equipo de estimulación temporal y de desfibrilación y, si es necesario, se colocan los parches. [[K7 s. 750]] Si el paciente depende del marcapasos, se puede programar el dispositivo en modo asíncrono. [[K7 s. 750]] En la mayoría de los DAI el imán suspende la función antitaquicardia, pero no los convierte en marcapasos asíncronos; por lo general es necesario interrogar el dispositivo. [[K7 s. 750]]</li>
<li><b>Si el riesgo de corriente de fuga es alto.</b> La función desfibriladora se desactiva justo antes de la cirugía y se reactiva justo después; los parches externos de desfibrilación permanecen adheridos y conectados al desfibrilador. [[K7 s. 751]] Con la pulsioximetría o la onda arterial se vigila que el marcapasos no se inhiba durante el artefacto del electrobisturí y que la perfusión continúe. [[K7 s. 751]]</li>
<li><b>Después de la cirugía.</b> Se interroga el dispositivo para comprobar que las funciones terapéuticas se han restablecido; el paciente se monitoriza de forma continua hasta que la función antitaquicardia se restablezca y se verifique. [[K7 s. 750]]</li></ol>
${KL03D_SEKIL('icd', '¿Cómo afecta el electrobisturí al DAI? Elija el tipo de electrobisturí y la función desfibriladora', 'Se reproducen a la vez el trayecto de la corriente del electrobisturí, el artefacto que ve el dispositivo y la onda de pulso; si el artefacto inhibe la estimulación, la onda de pulso desaparece. [[K7 s. 750–751]]', 'Representación esquemática · El trayecto de la corriente, la magnitud del artefacto y los efectos según la distancia de la placa son esquemáticos. [[K7 s. 750–751]]')}
${KL03D_SEKIL('icd_res', 'Colocación del DAI, del electrobisturí, de la placa de retorno y de los parches externos', 'La placa se coloca lejos del DAI; los parches externos de desfibrilación permanecen conectados. [[K7 s. 749–751]]', '')}
<div class="cols"><div class="card"><h3>¿Cómo confunde el electrobisturí al DAI?</h3><ol>
<li>Puede confundir el artefacto del electrobisturí con FV. [[K7 s. 750]]</li>
<li>Puede inhibir la función del marcapasos por el artefacto del electrobisturí. [[K7 s. 750]]</li>
<li>El sensor de respuesta en frecuencia puede activarse y aumentar la frecuencia de estimulación. [[K7 s. 750]]</li>
<li>Puede pasar, de forma temporal o permanente, a modo de respaldo o de reinicio. [[K7 s. 750]]</li></ol></div>
<div class="card"><h3>Qué reduce el riesgo</h3><p>El electrobisturí bipolar, la colocación de la placa de retorno lejos del DAI y la limitación del electrobisturí a ráfagas cortas reducen la probabilidad de problemas, pero no la eliminan. [[K7 s. 750]] <a href="#/dersler/fizik/21a">Capacitancia y desfibriladores →</a></p></div></div></section>

<section class="wrap blk ders-sec" id="kl03d-ky"><h2>Insuficiencia cardiaca: estadios y fármacos antes de la cirugía</h2>
<p class="intro">Cada vez llegan más pacientes a cirugía con insuficiencia cardiaca sistólica o diastólica, y cualquier tipo de IC aumenta el riesgo de morbilidad perioperatoria. [[K7 s. 751]] [[K7 s. 753]]</p>
<table class="tbl"><caption>Estadios de la insuficiencia cardiaca según la ACCF/AHA 2013 [[K7 s. 752]]</caption>
<thead><tr><th>Estadio</th><th>Definición, objetivo y tratamiento</th></tr></thead><tbody>
<tr><td>Estadio A · en riesgo, sin cardiopatía estructural</td><td>Riesgo alto sin cardiopatía estructural ni síntomas de IC: hipertensión, enfermedad aterosclerótica, diabetes, obesidad, síndrome metabólico; uso de cardiotóxicos o antecedentes familiares de miocardiopatía. El objetivo es un estilo de vida saludable y prevenir la enfermedad vascular y coronaria y la alteración de la estructura del ventrículo izquierdo; en el paciente adecuado se administran IECA o ARA-II y una estatina por enfermedad vascular o diabetes. [[K7 s. 752]]</td></tr>
<tr><td>Estadio B · cardiopatía estructural, sin síntomas</td><td>IM previo, remodelado (incluidas la hipertrofia del ventrículo izquierdo y la FE baja) o valvulopatía asintomática. El objetivo es prevenir los síntomas y la progresión del remodelado; cuando procede, se administran IECA o ARA-II y un β-bloqueante, y en pacientes seleccionados se recurre al DAI, a la revascularización o a la cirugía valvular. La aparición de síntomas de IC marca el paso al estadio C. [[K7 s. 752]]</td></tr>
<tr><td>Estadio C · cardiopatía estructural y síntomas</td><td>Cardiopatía estructural con signos y síntomas de IC previos o actuales. En la IC con FE conservada (HFpEF) el objetivo es el control de los síntomas, la calidad de vida y la prevención de ingresos y de la muerte; se identifican las comorbilidades, se administran diuréticos para la congestión y se siguen las guías en hipertensión, FA, EAC y diabetes. En la IC con FE reducida (HFrEF) se añade la educación del paciente; los fármacos habituales son un diurético, IECA o ARA-II, un β-bloqueante y un antagonista de la aldosterona. En pacientes seleccionados, las opciones son hidralazina/dinitrato de isosorbida, digital, TRC, DAI, revascularización o cirugía valvular. [[K7 s. 752]]</td></tr>
<tr><td>Estadio D · IC refractaria</td><td>Síntomas notables en reposo o ingresos repetidos a pesar del tratamiento recomendado por las guías. El objetivo es el control de los síntomas, la calidad de vida, la reducción de reingresos y la definición de los objetivos al final de la vida. Las opciones son medidas de atención avanzada, trasplante cardiaco, tratamiento inotrópico crónico, soporte circulatorio mecánico temporal o permanente, cirugía o fármacos experimentales, cuidados paliativos y atención al final de la vida, y la desactivación del DAI. [[K7 s. 752]]</td></tr>
</tbody></table>
${KL03D_SEKIL('evre', 'Estadios de la IC: toque un estadio', 'En cada estadio se muestran en forma de matriz el remodelado del ventrículo izquierdo, el nivel de síntomas y los tratamientos recomendados; el detalle del estadio elegido aparece debajo. [[K7 s. 751–752]]', 'Estadificación ACCF/AHA 2013 · Las formas ventriculares son esquemáticas. [[K7 s. 751–752]]')}
<p>La IC puede deberse a isquemia, valvulopatía, agentes infecciosos o diversas miocardiopatías; la FE puede estar conservada o reducida. [[K7 s. 751]] La mayoría de los pacientes consulta por disnea y fatiga, y los síntomas empeoran con el tiempo. [[K7 s. 751]] La ecocardiografía muestra los defectos estructurales, el remodelado, la FEVI y la función diastólica. [[K7 s. 751]] El BNP, que libera el corazón, se mide para distinguir la IC de otras causas de disnea; su elevación se asocia a disfunción ventricular. [[K7 s. 751]]</p>
<p>En la insuficiencia sistólica del ventrículo izquierdo, el organismo activa el sistema simpático y el sistema renina–angiotensina–aldosterona; se producen retención de sal, expansión de volumen, estimulación simpática y vasoconstricción. [[K7 s. 752]] El corazón se dilata para mantener el volumen sistólico pese a la contractilidad reducida. [[K7 s. 752]] Con el tiempo la compensación se agota y contribuye a la disnea, al edema en zonas declives, a la taquicardia y a la disminución de la perfusión tisular. [[K7 s. 752–753]]</p>
<div class="card"><h3>Paciente con IC sistólica que llega a cirugía</h3><ul>
<li>Suele tomar un diurético, un β-bloqueante, un inhibidor de la ECA o un ARA-II y, posiblemente, un antagonista de la aldosterona. [[K7 s. 753]]</li>
<li>Como los diuréticos provocan con frecuencia hipopotasemia, se miden los electrolitos. [[K7 s. 753]]</li>
<li>Un ARA-II o un inhibidor de la ECA puede contribuir a la hipotensión en el paciente quirúrgico. [[K7 s. 753]]</li>
<li>Los inhibidores de la ECA se asocian, raramente, a angioedema que requiere manejo urgente de la vía aérea. [[K7 s. 753]]</li>
</ul></div></section>

<section class="wrap blk ders-sec" id="kl03d-diyastol"><h2>Disfunción diastólica: la relajación es un proceso activo</h2>
<p class="intro">La relajación del miocardio no es pasiva, sino un proceso dinámico. [[K7 s. 753]]</p>
${KL03D_SEKIL('diyastol', 'Aumente el llenado diastólico: ¿cómo cambia la PTDVI?', 'Con el mismo volumen de llenado, la presión sube mucho más en un ventrículo que se relaja mal y se transmite a la aurícula izquierda y a los pulmones. [[K7 s. 753]]', 'Curva esquemática · El libro no da valores de los ejes; solo se compara la forma de las curvas. [[K7 s. 753]]')}
<p>El corazón con función diastólica conservada acepta el volumen que llega en la diástole aumentando muy poco la PTDVI. [[K7 s. 753]] En la disfunción diastólica el ventrículo se relaja mal y la PTDVI se eleva. [[K7 s. 753]] La PTDVI elevada se transmite a la aurícula izquierda y a los vasos pulmonares; aparecen signos de congestión. [[K7 s. 753]]</p></section>

<section class="wrap blk ders-sec" id="kl03d-hkm"><h2>Miocardiopatía hipertrófica y movimiento anterior sistólico de la mitral</h2>
<p class="intro">En la MCH, el objetivo del manejo perioperatorio es reducir al mínimo la obstrucción del tracto de salida del ventrículo izquierdo (TSVI). [[K7 s. 754]]</p>
${KL03D_SEKIL('hkm', 'Modifique el volumen, el tono vascular y la contractilidad', 'En el esquema de eje largo medioesofágico se muestra, según las opciones elegidas, cómo se acerca la valva anterior mitral al tabique y se estrecha el tracto de salida. [[K7 s. 753–754]]', 'Representación esquemática · El grosor septal de 20–30 mm procede del libro; el grado de estrechamiento es esquemático. [[K7 s. 753–754]]')}
${KL03D_SEKIL('hkm_res', 'Corte anatómico en la miocardiopatía hipertrófica', 'TSVI estrechado por el tabique hipertrófico y el movimiento anterior sistólico (SAM). [[K7 s. 753–754]]', '')}
<ul>
<li><b>Definición y frecuencia.</b> La MCH se transmite de forma autosómica dominante y afecta a 1 de cada 500 adultos; se han identificado muchas variantes genéticas responsables. [[K7 s. 753]]</li>
<li><b>Presentación.</b> Muchos pacientes no son conscientes de su enfermedad; en algunos la primera manifestación es la muerte súbita cardiaca. [[K7 s. 753]] Los síntomas son disnea, intolerancia al ejercicio, palpitaciones y dolor torácico. [[K7 s. 753]]</li>
<li><b>Exploración y estructura.</b> Clínicamente se reconoce por el soplo de la obstrucción dinámica del TSVI en la sístole tardía; en los pacientes sintomáticos el tabique suele tener un grosor de 20–30 mm. [[K7 s. 753]] El miocardio del tabique es anormal; puede desarrollarse disfunción diastólica incluso sin un gradiente dinámico notable. [[K7 s. 753]]</li>
<li><b>SAM.</b> El tabique hipertrófico modifica el flujo y la valva anterior de la mitral es arrastrada hacia el tracto de salida en la sístole y se apoya en el tabique; se producen obstrucción y un soplo sistólico tardío. [[K7 s. 753–754]]</li>
<li><b>Objetivos anestésicos.</b> Se mantiene un volumen intravascular adecuado, se evita la vasodilatación y se reduce la contractilidad con β-bloqueantes. [[K7 s. 754]]</li>
</ul></section>

<section class="wrap blk ders-sec" id="kl03d-p1"><h2>Part I · Verdadero–falso múltiple</h2>
<p>Evalúe cada afirmación por separado.</p>
<div class="viz"><div data-viz="mtf" data-q="kl03d-1"></div></div>
<div class="viz"><div data-viz="mtf" data-q="kl03d-2"></div></div>
<div class="viz"><div data-viz="mtf" data-q="kl03d-3"></div></div></section>

<section class="wrap blk ders-sec" id="kl03d-p2"><h2>Part II · SOE 3 · Anestesia clínica</h2>
<div class="card soe-soru"><h3>Pregunta inicial</h3><p>Un paciente con enfermedad arterial coronaria grave y un DAI va a someterse a cirugía abdominal mayor. Tras la inducción, la frecuencia cardiaca sube y aparece una depresión horizontal del ST en V5. ¿Cómo interpreta el hallazgo y qué hace?</p></div>
<h3>Esquema de respuesta</h3><ol class="iskelet">
<li>Considero que la taquicardia y la hipertensión son la causa de la isquemia; profundizo la anestesia, uso bloqueo adrenérgico o un vasodilatador, y mantengo la presión de perfusión y el contenido de oxígeno. [[K7 s. 739]] [[K7 s. 743]]</li>
<li>La depresión horizontal es más específica que la ascendente; monitorizo II y V5 a la vez y, si aparece inestabilidad y se dispone de personal experto, busco con ETE urgente una nueva alteración de la motilidad parietal y la pérdida del engrosamiento sistólico. [[K7 s. 740–744]]</li>
<li>Si aparece hipotensión, la considero un signo tardío y desfavorable de disfunción ventricular progresiva. [[K7 s. 743]]</li>
<li>Respecto al DAI, antes de la cirugía hago interrogar el dispositivo, desactivo la función antitaquicardia y mantengo conectados los parches externos; uso electrobisturí bipolar, placa de retorno alejada del DAI y monitorización de la onda arterial. [[K7 s. 750–751]]</li>
<li>Si aparece una TV con deterioro hemodinámico, cardioversión; si no lo hay, administro amiodarona o procainamida y añado un β-bloqueante si se sospecha isquemia; tras la cirugía hago interrogar de nuevo el dispositivo. [[K7 s. 748–750]]</li></ol>
<div class="note"><b>Dibuje / Explique.</b> Dibuje en una balanza de dos platillos los factores que determinan la oferta y la demanda de oxígeno del miocardio; después explique los pasos antes, durante y después de la cirugía en el paciente con DAI. [[K7 s. 739]] [[K7 s. 750]]</div>
<h3>Posibles preguntas adicionales</h3><ul><li>¿Cómo planificaría la cirugía electiva si al paciente se le hubiera colocado un DES hace cuatro meses?</li><li>En la FA perioperatoria de duración desconocida, ¿qué hace antes de la cardioversión?</li><li>En el WPW conocido, ¿qué fármacos evita en una TSV?</li><li>¿De qué cuatro maneras puede alterar el electrobisturí la función del DAI?</li><li>En el paciente con MCH, ¿con qué objetivos reduce la obstrucción del tracto de salida?</li></ul></section>

<section class="wrap blk ders-sec" id="kl03d-ozet"><h2>Resumen</h2><ul class="ozet">
<li>La taquicardia aumenta la demanda y reduce la oferta; los aumentos de la frecuencia y de la presión se controlan con la profundidad anestésica, el bloqueo adrenérgico y los vasodilatadores, y la hemoglobina suele mantenerse por encima de 7 g/dL. [[K7 s. 739]]</li>
<li>La depresión del ST descendente y horizontal es específica; la derivación única más sensible es la V5 modificada, y la ETE detecta una nueva alteración de la motilidad parietal antes de que aparezcan cambios en el ECG. [[K7 s. 741–744]]</li>
<li>El fármaco antiagregante no se suspende por una razón ajena a la cirugía sin consultar al cardiólogo; para la cirugía electiva el límite es de 6 meses tras un DES (3–6 meses, clase IIb) y de 30 días tras un BMS. [[K7 s. 742–743]]</li>
<li>En el WPW se evitan la amiodarona, la adenosina, la digoxina y los antagonistas del calcio no dihidropiridínicos; en la FA de más de 48 h o de duración desconocida se requiere anticoagulación 3 semanas antes y 4 semanas después de la cardioversión. [[K7 s. 745–746]]</li>
<li>En el DAI, el imán desactiva la función antitaquicardia pero no produce estimulación asíncrona; el paciente se monitoriza de forma continua hasta que se interroga el dispositivo tras la cirugía. [[K7 s. 750]]</li>
<li>En la MCH se mantiene el volumen, se evita la vasodilatación y se reduce la contractilidad con un β-bloqueante. [[K7 s. 754]]</li></ul>
<div data-viz="tamam" data-modul="klinik" data-bolum="03d"></div>
<nav class="ders-gec" aria-label="Entre lecciones"><a href="#/dersler/klinik/03c">← Cardiopatía isquémica: tratamiento y preparación preoperatoria</a><a href="#/dersler/klinik/03e">Siguiente: Valvulopatías: estenosis mitral, insuficiencia mitral y prolapso de la válvula mitral →</a></nav></section>`
};
