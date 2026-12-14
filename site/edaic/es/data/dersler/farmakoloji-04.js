VERI.sorular = VERI.sorular || {};
VERI.sorular['far04-1'] = {
  no: 1, kok: 'Preparados, absorción y distribución', kagit: 'Paper A · Farmacología', kaynak: '[[K3 s. 40–41]]',
  onermeler: [
    { t: 'Para la nitroglicerina se prefiere un equipo de policloruro de vinilo.', d: false, n: 'Como el policloruro de vinilo absorbe el fármaco, se prefiere un equipo de polietileno. [[K3 s. 40]]' },
    { t: 'Durante la migraña, la metoclopramida puede acelerar la absorción del analgésico.', d: true, n: 'La metoclopramida reduce la estasis gastrointestinal. [[K3 s. 41]]' },
    { t: 'La glucoproteína P del intestino bombea los fármacos desde la luz hacia la célula.', d: false, n: 'La bomba transporta en sentido contrario: de la célula hacia la luz. [[K3 s. 41]]' },
    { t: 'Un β-bloqueante administrado previamente puede influir en el momento de inicio de la fasciculación tras la succinilcolina.', d: true, n: 'El β-bloqueante puede reducir el GC, y el GC es el principal determinante del tiempo hasta la fasciculación. [[K3 s. 41]]' },
    { t: 'El edetato de dicobalto es el quelante utilizado en la intoxicación por plomo.', d: false, n: 'El edetato sódico cálcico se une al plomo y el edetato de dicobalto al cianuro. [[K3 s. 41]]' },
  ],
};
VERI.sorular['far04-2'] = {
  no: 2, kok: 'Metabolismo y excreción', kagit: 'Paper A · Farmacología', kaynak: '[[K3 s. 41–43]]',
  onermeler: [
    { t: 'La amiodarona inhibe el metabolismo de la S-warfarina mediado por CYP2C9.', d: true, n: 'El nivel de warfarina activa puede aumentar y puede aparecer una coagulopatía. [[K3 s. 41]]' },
    { t: 'La dexametasona prolonga la duración de acción del vecuronio mediante la inducción de CYP3A4.', d: false, n: 'La inducción acelera la degradación y acorta la duración de acción del vecuronio. [[K3 s. 42]]' },
    { t: 'El zumo de pomelo inhibe la actividad de CYP3A4.', d: true, n: 'El zumo de pomelo es un inhibidor de esta isoenzima. [[K3 s. 42]]' },
    { t: 'La alcalinización de la orina aumenta la excreción renal de aspirina.', d: true, n: 'La aspirina es uno de los ácidos débiles cuya excreción aumenta en orina alcalina. [[K3 s. 42]]' },
    { t: 'La probenecida acelera la excreción renal de la penicilina.', d: false, n: 'La probenecida enlentece la excreción y así aumenta el efecto de la penicilina. [[K3 s. 43]]' },
  ],
};
VERI.sorular['far04-3'] = {
  no: 3, kok: 'Interacciones farmacodinámicas y curvas de igual efecto', kagit: 'Paper A · Farmacología', kaynak: '[[K3 s. 42–44]]',
  onermeler: [
    { t: 'La neostigmina desplaza directamente al relajante muscular no despolarizante del receptor nicotínico.', d: false, n: 'La neostigmina inhibe la acetilcolinesterasa y aumenta la acetilcolina, que compite con el relajante en el receptor. [[K3 s. 43]]' },
    { t: 'La interacción entre la naloxona y un opioide es un antagonismo competitivo.', d: true, n: 'La naloxona revierte el efecto del opioide mediante esta interacción directa. [[K3 s. 42]]' },
    { t: 'Tanto la milrinona como la adrenalina aumentan el AMPc intracelular.', d: true, n: 'La milrinona inhibe la fosfodiesterasa y la adrenalina estimula el receptor acoplado a proteína G. [[K3 s. 43]]' },
    { t: 'En la sumación, ambos fármacos tienen un efecto independiente.', d: true, n: 'El efecto observado en conjunto es la suma de estos efectos independientes. [[K3 s. 43]]' },
    { t: 'Alcanzar el mismo objetivo con ½ y ¼ de las concentraciones eficaces por separado sugiere sinergia.', d: true, n: 'Con A a la mitad de su concentración eficaz basta la cuarta parte de B, y el punto queda por debajo de la recta de aditividad. [[K3 s. 44]]' },
  ],
};

const A04_NAV = [['tur','Tipos de interacción'],['dagilim','Absorción y distribución'],['metabolizma','Metabolismo y excreción'],['yanit','Receptor y respuesta'],['esetki','Igual efecto'],['p1','Part I'],['p2','Part II'],['ozet','Resumen']];
SAYFALAR['dersler/farmakoloji/04'] = {
  grup: 'dersler', eyebrow: 'Farmacología · Parte 1 · Capítulo 4', baslik: 'Interacciones farmacológicas',
  lede: 'Un fármaco puede aumentar o disminuir el efecto de otro. [[K3 s. 40]] Este cambio puede provocar un efecto no deseado, pero también puede aprovecharse en el tratamiento. [[K3 s. 40]]',
  html: `
<nav class="wrap ders-nav" aria-label="En esta lección">${A04_NAV.map(([id,ad]) => `<button type="button" data-scroll="a04-${id}">${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="a04-tur">
<h2>¿Dónde empieza la interacción?</h2>
<p class="intro">Para clasificar una interacción, fíjese en qué cambia: las propiedades del preparado, la forma en que el organismo procesa el fármaco o la respuesta que este produce. [[K3 s. 40]]</p>
<div class="tbl-wrap"><table class="tbl a04-tablo"><thead><tr><th>Tipo de interacción</th><th>Ejemplo</th></tr></thead><tbody>
<tr><th>Farmacéutica</th><td>Propiedades del preparado: incompatibilidad física o química. El bicarbonato y el calcio mezclados en el mismo equipo precipitan en la solución. [[K3 s. 40]]</td></tr>
<tr><th>Farmacocinética</th><td>Procesamiento del fármaco en el organismo: inhibición del metabolismo. La amiodarona, al enlentecer el metabolismo de la S-warfarina, puede elevar el nivel plasmático del fármaco activo. [[K3 s. 41]]</td></tr>
<tr><th>Farmacodinámica</th><td>Sistema de receptores: antagonismo competitivo. La naloxona revierte el efecto del opioide en el mismo sistema de receptores. [[K3 s. 42]]</td></tr>
</tbody></table></div>
<div class="viz"><div class="viz-head"><h3>¿Dónde se forma el precipitado en el equipo de infusión?</h3></div><div data-viz="a04_tur"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Esquemático/cualitativo. [[K3 s. 40–42]]</p></div>
<p>La probabilidad de una interacción significativa aumenta claramente con el número de fármacos, y la enfermedad concomitante suele agravar las consecuencias. [[K3 s. 40]] En el pasado se detectaba una interacción significativa hasta en una de cada seis hojas de medicación, mientras que hoy los sistemas electrónicos de prescripción pueden emitir alertas. [[K3 s. 40]]</p>
<p>Incluso en una anestesia general sin complicaciones pueden utilizarse diez o más agentes. [[K3 s. 40]] Estos pueden interactuar entre sí o, con más frecuencia, con los fármacos que el paciente ya toma. [[K3 s. 40]]</p>
<h3>¿Cómo se reconoce una incompatibilidad farmacéutica?</h3>
<div class="tbl-wrap"><table class="tbl a04-tablo"><thead><tr><th>Qué se combina</th><th>Resultado físico o químico</th></tr></thead><tbody>
<tr><th>Bicarbonato sódico y calcio</th><td>Cuando se administran juntos por el mismo equipo de infusión, precipita carbonato de calcio. [[K3 s. 40]]</td></tr>
<tr><th>Insulina y solución de dextrosa</th><td>Sin cambio visible, la insulina puede desnaturalizarse y perder su efecto. [[K3 s. 40]]</td></tr>
<tr><th>Paraldehído y jeringa</th><td>Como el fármaco puede reaccionar con el material, el paraldehído se administra con jeringa de vidrio. [[K3 s. 40]]</td></tr>
<tr><th>Nitroglicerina y equipo de infusión</th><td>El policloruro de vinilo absorbe el fármaco, por lo que se prefiere un equipo de polietileno. [[K3 s. 40]]</td></tr>
</tbody></table></div></section>

<section class="wrap blk ders-sec" id="a04-dagilim">
<h2>Absorción y distribución</h2>
<p class="intro">Cuando un fármaco pasa del intestino a la sangre, la unión en la luz intestinal, la motilidad intestinal y el eflujo desde la célula hacia la luz pueden modificar su absorción. [[K3 s. 40–41]]</p>
<div class="viz"><div class="viz-head"><h3>Cambios en el eflujo intestinal</h3></div><div data-viz="a04_pgp"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Esquemático/cualitativo. [[K3 s. 41]]</p></div>
<ul class="ozet">
<li><b>Unión en la luz.</b> La activación con vapor abre grietas en el carbón y amplía su superficie. [[K3 s. 40–41]] El carbón adsorbe en su superficie los fármacos presentes en el estómago y puede impedir su absorción. [[K3 s. 40]]</li>
<li><b>Velocidad de tránsito.</b> La metoclopramida reduce la estasis gastrointestinal que aparece con la migraña y acelera la absorción del analgésico administrado a la vez, lo que ayuda al tratamiento. [[K3 s. 41]]</li>
<li><b>Eflujo.</b> La glucoproteína P (PGP) es un transportador de eflujo presente a lo largo del intestino en la membrana de los enterocitos orientada hacia la luz. [[K3 s. 41]] Bombea muchos fármacos de vuelta a la luz y así reduce la biodisponibilidad oral. [[K3 s. 41]]</li>
</ul>
<h3>¿Qué modifica la distribución del fármaco que pasa a la sangre?</h3>
<div class="cols"><div class="card"><h4>Flujo sanguíneo</h4><p>Si los β-bloqueantes reducen el GC, disminuye el flujo sanguíneo que lleva el fármaco absorbido al lugar de acción. [[K3 s. 41]] El GC es el principal determinante del tiempo hasta la primera fasciculación tras la succinilcolina, por lo que el efecto de un β-bloqueante administrado previamente es importante. [[K3 s. 41]]</p><p>Los flujos regionales pueden no cambiar en la misma medida: una caída relativamente grande del flujo hepático puede enlentecer la eliminación. [[K3 s. 41]]</p></div>
<div class="card"><h4>Quelación</h4><p>El quelante se une al elemento tóxico y evita el daño tisular; puede utilizarse en la sobredosis o en la sobrecarga de hierro de la hemocromatosis. [[K3 s. 41]]</p><ul><li>En la intoxicación por plomo, el edetato sódico cálcico se administra mediante infusión intravenosa lenta. [[K3 s. 41]]</li><li>El edetato de dicobalto se une a los iones cianuro y se utiliza en la intoxicación por cianuro, que puede aparecer tras una infusión prolongada de nitroprusiato sódico. [[K3 s. 41]]</li></ul></div></div>
<h3>¿Unión a proteínas o metabolismo?</h3>
<p>Se ha propuesto que la competencia por los lugares de unión explica muchas interacciones, pero esto en general no es cierto. [[K3 s. 41]] Solo es importante en fármacos con elevada unión a proteínas y cuyas enzimas metabolizadoras están cerca de la saturación a concentraciones terapéuticas. [[K3 s. 41]]</p>
<ul class="ozet"><li><b>Fenitoína.</b> Si en el extremo superior del intervalo terapéutico otro fármaco desplaza a la fenitoína, la unión puede disminuir un 10%, del 90% al 81%. [[K3 s. 41]] La fenitoína libre casi se duplica. [[K3 s. 41]] Aunque los hepatocitos aumenten el metabolismo, las enzimas se saturan con facilidad, se pasa a cinética de orden cero y el nivel plasmático sigue elevado. [[K3 s. 41]]</li>
<li><b>Warfarina.</b> En la mayoría de las interacciones atribuidas a la unión a proteínas, lo que cambia realmente es la capacidad de metabolizar el fármaco. [[K3 s. 41]] En la práctica, el ejemplo más frecuente es la adición de amiodarona al tratamiento con warfarina. [[K3 s. 41]] La amiodarona inhibe la degradación de la S-warfarina mediada por CYP2C9, el nivel de la forma activa puede aumentar de forma notable y puede aparecer una coagulopatía iatrogénica. [[K3 s. 41]] La fenilbutazona, un antiinflamatorio no esteroideo, presenta una interacción similar. [[K3 s. 41]]</li></ul></section>

<section class="wrap blk ders-sec" id="a04-metabolizma">
<h2>Metabolismo y excreción</h2>
<p class="intro">El resultado de inhibir una enzima depende de si la enzima inactiva el fármaco o forma el metabolito activo. [[K3 s. 42]]</p>
<div class="viz"><div class="viz-head"><h3>Mismo cambio enzimático, ¿qué resultado?</h3></div><div data-viz="a04_enzim"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Esquemático/cualitativo. [[K3 s. 42]]</p></div>
<div class="tbl-wrap"><table class="tbl a04-tablo"><thead><tr><th>Agente</th><th>Enzima y resultado</th></tr></thead><tbody>
<tr><th>Anticonvulsivos y dexametasona</th><td>La inducción de CYP3A4 acorta el efecto del vecuronio. [[K3 s. 42]]</td></tr>
<tr><th>Rifampicina</th><td>Puede inducir CYP2B6, 2C9, 2D6 y 3A4. [[K3 s. 42]]</td></tr>
<tr><th>Cimetidina y ranitidina</th><td>La cimetidina es mucho más potente que la ranitidina en la inhibición de CYP1A2, 2D6 y 3A4. [[K3 s. 42]]</td></tr>
<tr><th>Omeprazol y clopidogrel</th><td>Según el mecanismo propuesto, el omeprazol inhibe CYP2C19, impide la activación del clopidogrel y reduce el efecto antiagregante. [[K3 s. 42]]</td></tr>
<tr><th>Alimentos y bebidas</th><td>El zumo de pomelo inhibe CYP3A4, el brócoli induce CYP1A2 y el etanol induce CYP2E1. [[K3 s. 42]]</td></tr>
</tbody></table></div>
<p>El libro incluye también el losartán, igual que el clopidogrel, entre los profármacos que requieren activación por el citocromo P450. [[K3 s. 42]]</p>
<div class="note plain"><b>Nota del Atlas.</b> El libro describe el losartán como un profármaco que requiere activación. Tanto el propio losartán como su principal metabolito activo antagonizan el receptor AT₁.</div>
<p><b>Excreción renal.</b> Cuando el bicarbonato sódico alcaliniza la orina, aumenta la excreción de ácidos débiles como la aspirina y los barbitúricos. [[K3 s. 42]] En la sobredosis de aspirina se han utilizado la infusión de líquidos para la diuresis y el bicarbonato sódico para aumentar la excreción renal de aspirina. [[K3 s. 42]]</p></section>

<section class="wrap blk ders-sec" id="a04-yanit">
<h2>Del receptor a la respuesta clínica</h2>
<p class="intro">La interacción directa se produce en el mismo sistema de receptores; en la interacción indirecta, mecanismos distintos llegan al mismo resultado. [[K3 s. 42]]</p>
<div class="viz"><div class="viz-head"><h3>¿Cómo revierte la neostigmina el efecto del relajante muscular?</h3></div><div data-viz="a04_kavsak"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Esquemático/cualitativo. [[K3 s. 43]]</p></div>
<p>Para reconocer interacciones útiles y efectos no deseados en anestesia y cuidados intensivos, revise el mecanismo de cada fármaco de la prescripción. [[K3 s. 43]]</p>
<div class="tbl-wrap"><table class="tbl a04-tablo"><thead><tr><th>Fármacos</th><th>Vía de interacción y consecuencia clínica</th></tr></thead><tbody>
<tr><th>Flumazenilo o naloxona</th><td>En la sobredosis, por antagonismo competitivo, el flumazenilo revierte el efecto de las benzodiazepinas y la naloxona el de los opioides. [[K3 s. 42]]</td></tr>
<tr><th>Fenilefrina y α₁-bloqueantes</th><td>Alfuzosina, doxazosina, indoramina, prazosina, tamsulosina y terazosina, utilizadas en la hiperplasia prostática benigna, pertenecen a este grupo. [[K3 s. 42]] Por esta interacción directa, frecuente pero que puede pasar inadvertida, el agonista α puede ser ineficaz en la hipotensión asociada a la anestesia. [[K3 s. 42]]</td></tr>
<tr><th>Inhibidores de la monoaminooxidasa (IMAO)</th><td>La petidina inhibe la recaptación y potencia por vía indirecta el aumento de noradrenalina producido por los IMAO. [[K3 s. 42]] Como los IMAO también aumentan la serotonina, pueden desencadenar un síndrome serotoninérgico con inhibidores selectivos de la recaptación de serotonina o con dosis altas de fentanilo. [[K3 s. 42]]</td></tr>
<tr><th>Milrinona y adrenalina</th><td>La milrinona inhibe la fosfodiesterasa en el interior de la célula, mientras que la adrenalina estimula el receptor acoplado a proteína G. [[K3 s. 43]] Ambos inotrópicos positivos aumentan el AMPc intracelular y, juntos, pueden aumentar la contractilidad. [[K3 s. 43]]</td></tr>
<tr><th>Ramipril y β-bloqueante</th><td>Reducen la presión arterial de forma aditiva a través del sistema renina–angiotensina y de los adrenorreceptores. [[K3 s. 43]]</td></tr>
<tr><th>Diuréticos y digoxina</th><td>Al modificar el nivel de potasio, los diuréticos pueden provocar toxicidad por digoxina. [[K3 s. 43]]</td></tr>
</tbody></table></div></section>

<section class="wrap blk ders-sec" id="a04-esetki">
<h2>Cómo leer el efecto combinado</h2>
<p class="intro">El isobolograma muestra a qué concentraciones logran dos fármacos juntos el mismo efecto objetivo. [[K3 s. 43–44]]</p>
<div class="viz"><div class="viz-head"><h3>¿Cuánto B se necesita si A está a la mitad de su concentración eficaz?</h3></div><div data-viz="a04_izobol"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Las curvas son esquemáticas; las fracciones de concentración marcadas son el ejemplo del libro. [[K3 s. 44]]</p></div>
<p>El nombre procede de las palabras griegas «igual» (isos) y «efecto» (bolus). [[K3 s. 43]] A y B alcanzan por separado el objetivo a niveles de a y b mmol.L⁻¹, respectivamente. [[K3 s. 43–44]] El 1 de cada eje indica la concentración eficaz de ese fármaco por sí solo. [[K3 s. 44]]</p>
<p>La recta que une los puntos 1 de ambos ejes representa la aditividad; si la curva no es lineal, los fármacos interactúan. [[K3 s. 44]] Si al combinar a/2 con b/4 en vez de b/2 se obtiene la misma respuesta, la curva es cóncava y sugiere sinergia. [[K3 s. 44]] Si se necesita más de b/2, la curva es convexa y sugiere antagonismo. [[K3 s. 44]]</p>
<div class="tbl-wrap"><table class="tbl a04-tablo"><thead><tr><th>Efecto combinado</th><th>¿Cómo se distingue?</th></tr></thead><tbody>
<tr><th>Sumación</th><td>Cada fármaco es eficaz por sí solo y sus efectos se suman. [[K3 s. 43]] El libro pone como ejemplo que, al administrar midazolam y propofol juntos en la inducción anestésica, se necesita menos propofol para el mismo efecto. [[K3 s. 43]]</td></tr>
<tr><th>Potenciación</th><td>Un fármaco que por sí solo no muestra el efecto en cuestión refuerza el efecto del fármaco activo. [[K3 s. 43]] La probenecida, que carece de efecto antibiótico, aumenta el efecto de una dosis de penicilina al reducir su excreción renal. [[K3 s. 43]]</td></tr>
<tr><th>Sinergia</th><td>El efecto conjunto supera la suma esperada; a menudo mecanismos distintos alcanzan efectos similares. [[K3 s. 43]] El propofol y el remifentanilo en el mantenimiento anestésico son un ejemplo. [[K3 s. 43]]</td></tr>
</tbody></table></div>
<div class="note plain"><b>Nota del Atlas.</b> El libro presenta el midazolam y el propofol como ejemplo de sumación. En la inducción se ha demostrado sinergia, y la reducción de la necesidad de propofol por sí sola no demuestra aditividad.</div>
<p>Si un solo fármaco a dosis plena produce un efecto adverso inaceptable, incluso un efecto combinado inferior al esperado puede ser útil. [[K3 s. 44]] El libro cita como ejemplo el uso conjunto de un inhibidor de la ECA y un antagonista del receptor de angiotensina II en algunos pacientes con hipertensión. [[K3 s. 44]]</p>
<div class="note plain"><b>Nota del Atlas.</b> El libro presenta el bloqueo dual como ejemplo útil en la hipertensión. Por el riesgo de disfunción renal, hiperpotasemia e hipotensión, esta combinación por lo general no se recomienda; en los casos seleccionados en que su uso sea imprescindible, se requiere supervisión especializada y vigilancia estrecha.</div></section>

<section class="wrap blk ders-sec" id="a04-p1"><h2>Part I · Verdadero/Falso múltiple</h2><p>Evalúe cada afirmación por separado y compruebe su razonamiento.</p>
<div class="viz"><div data-viz="mtf" data-q="far04-1"></div></div>
<div class="viz"><div data-viz="mtf" data-q="far04-2"></div></div>
<div class="viz"><div data-viz="mtf" data-q="far04-3"></div></div></section>
<section class="wrap blk ders-sec" id="a04-p2"><h2>Part II · SOE 2 (Farmacología)</h2>
<div class="card soe-soru"><span class="tag basic">Pregunta inicial</span><p>Clasifique las interacciones farmacológicas con ejemplos. ¿Cómo evaluaría con un isobolograma la contribución de dos fármacos al mismo efecto anestésico?</p></div>
<h3>Esquema de respuesta</h3><ol class="iskelet">
<li>Como ejemplo de incompatibilidad farmacéutica, señale el precipitado que forman el calcio y el bicarbonato en el mismo equipo. [[K3 s. 40]]</li>
<li>La interacción farmacocinética modifica la absorción, la distribución, el metabolismo o la excreción. [[K3 s. 40–42]] Por ejemplo, la amiodarona enlentece la degradación de la S-warfarina. [[K3 s. 41]]</li>
<li>En la interacción farmacodinámica, la naloxona antagoniza directamente el efecto del opioide, mientras que la neostigmina revierte de forma indirecta el bloqueo no despolarizante al aumentar la acetilcolina. [[K3 s. 42–43]]</li>
<li>En la sumación se suman los efectos independientes, en la sinergia se supera la suma y en la potenciación uno de los fármacos no muestra el efecto en cuestión por sí solo. [[K3 s. 43]]</li>
<li>Mantenga constante la respuesta objetivo y, con la fracción de concentración de A en ½, compare la fracción de B necesaria con la recta de aditividad. [[K3 s. 44]]</li>
</ol><div class="note"><b>Dibuje.</b> Sitúe las fracciones de A y B en los ejes y una los puntos 1 de ambos ejes. [[K3 s. 44]] Para A = ½, dibuje las curvas de igual efecto sinérgica, aditiva y antagonista, que pasan por B = ¼, ½ y ¾. [[K3 s. 44]]</div>
<div class="note plain"><b>Posibles preguntas adicionales.</b> ¿Por qué puede mantenerse elevada la concentración de fenitoína libre? [[K3 s. 41]] En el ejemplo de la probenecida, ¿qué característica permite distinguir la potenciación? [[K3 s. 43]]</div></section>
<section class="wrap blk ders-sec" id="a04-ozet"><h2>Resumen</h2><ul class="ozet">
<li>La incompatibilidad farmacéutica puede inactivar un fármaco incluso sin formar un precipitado visible. [[K3 s. 40]]</li>
<li>La inducción de la PGP puede reducir la biodisponibilidad oral de los fármacos sensibles. [[K3 s. 41]]</li>
<li>La inhibición enzimática puede disminuir la degradación del fármaco activo o la activación del profármaco. [[K3 s. 42]]</li>
<li>Mecanismos distintos pueden contribuir a la misma respuesta clínica. [[K3 s. 42–43]]</li>
<li>Si en el isobolograma el mismo efecto se logra en un punto situado por debajo de la recta de aditividad, cabe sospechar sinergia. [[K3 s. 44]]</li></ul>
<div data-viz="tamam" data-modul="farmakoloji" data-bolum="04"></div>
<nav class="ders-gec" aria-label="Entre lecciones"><a href="#/dersler/farmakoloji/03b">← 03b · Interacción fármaco–receptor: agonismo, antagonismo, tolerancia</a><a href="#/dersler/farmakoloji/05">Siguiente: 5 · Isomería →</a></nav></section>`,
};
