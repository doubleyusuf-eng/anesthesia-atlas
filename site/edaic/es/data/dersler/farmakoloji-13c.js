VERI.sorular = VERI.sorular || {};
VERI.sorular['far13c-1'] = {
  no: 1, kok: 'Efectos y eliminación de la aminofilina', kagit: 'Paper A · Farmacología', kaynak: '[[K3 s. 220–221]]',
  onermeler: [
    { t: 'En el complejo, la etilendiamina produce el efecto broncodilatador.', d: false, n: 'La función de la etilendiamina es aumentar la solubilidad; no tiene efecto terapéutico. [[K3 s. 220]]' },
    { t: 'Aumenta la sensibilidad del centro respiratorio al dióxido de carbono.', d: true, n: 'Aumenta la sensibilidad del centro al CO₂ y también la fuerza de contracción del diafragma. [[K3 s. 221]]' },
    { t: 'El tabaquismo reduce su aclaramiento.', d: false, n: 'El tabaco aumenta el aclaramiento de la aminofilina. [[K3 s. 221]]' },
    { t: 'En presencia de halotano, desciende el umbral de arritmia ventricular.', d: true, n: 'El descenso del umbral de arritmia es especialmente marcado con halotano y en las arritmias ventriculares. [[K3 s. 221]]' },
    { t: 'Cuando las enzimas hepáticas se saturan, la eliminación pasa a ser de primer orden.', d: false, n: 'Cuando las enzimas se saturan, la cinética de primer orden da paso a la de orden cero. [[K3 s. 221]]' }
  ]
};
VERI.sorular['far13c-2'] = {
  no: 2, kok: 'Comparación de enoximona y milrinona', kagit: 'Paper A · Farmacología', kaynak: '[[K3 s. 221–223]]',
  onermeler: [
    { t: 'La enoximona aumenta la entrada lenta de Ca²⁺ en el miocardio.', d: true, n: 'El aumento de AMPc refuerza la entrada lenta de Ca²⁺ durante el potencial de acción. [[K3 s. 222]]' },
    { t: 'La enoximona aumenta las presiones de llenado telediastólicas en la insuficiencia cardíaca.', d: false, n: 'Mientras aumenta el gasto cardíaco, las presiones de llenado telediastólicas descienden aproximadamente un 35%. [[K3 s. 222]]' },
    { t: 'El metabolito sulfóxido de la enoximona es activo.', d: true, n: 'El metabolito tiene el 10% de la actividad del fármaco original. [[K3 s. 222]]' },
    { t: 'El 80% de la milrinona se excreta sin cambios por la orina.', d: true, n: 'El 80% se excreta sin cambios por vía renal y en la insuficiencia renal se reduce la dosis. [[K3 s. 223]]' },
    { t: 'La milrinona administrada por vía oral en la insuficiencia cardíaca grave se asocia con una reducción de la mortalidad.', d: false, n: 'El uso oral en la insuficiencia cardíaca grave se ha asociado con un aumento de la mortalidad. [[K3 s. 222]]' }
  ]
};
VERI.sorular['far13c-3'] = {
  no: 3, kok: 'Levosimendán, glucagón, calcio y hormonas tiroideas', kagit: 'Paper A · Farmacología', kaynak: '[[K3 s. 223]]',
  onermeler: [
    { t: 'El levosimendán disminuye la sensibilidad de la troponina C al calcio.', d: false, n: 'Refuerza la contracción al aumentar la sensibilidad de la troponina C al Ca²⁺. [[K3 s. 223]]' },
    { t: 'El levosimendán puede provocar fibrilación auricular.', d: true, n: 'La fibrilación auricular es un posible efecto adverso cardiovascular. [[K3 s. 223]]' },
    { t: 'La estimulación del receptor de glucagón activa la adenilato ciclasa.', d: true, n: 'A través de la proteína G se estimula la adenilato ciclasa y aumenta el AMPc intracelular. [[K3 s. 223]]' },
    { t: 'Las sales de Ca²⁺ intravenosas pueden utilizarse en el colapso circulatorio por sobredosis de antagonistas de los canales de Ca²⁺.', d: true, n: 'El libro limita su uso a la hiperpotasemia y al colapso circulatorio por sobredosis de antagonistas de los canales de Ca²⁺. [[K3 s. 223]]' },
    { t: 'T₃ y T₄ aumentan la frecuencia cardíaca mediante mecanismos intracelulares.', d: true, n: 'Ambas hormonas producen cronotropismo e inotropismo positivos mediante mecanismos intracelulares. [[K3 s. 223]]' }
  ]
};

const A13C_NAV = [['amino','Aminofilina'],['pde','Enoximona y milrinona'],['levo','Levosimendán'],['diger','Glucagón, Ca²⁺ y hormonas tiroideas'],['p1','Part I'],['p2','Part II'],['ozet','Resumen']];
SAYFALAR['dersler/farmakoloji/13c'] = {
  grup: 'dersler', eyebrow: 'Farmacología · Parte 3 · Capítulo 13 · Lección 13c', baslik: 'Otros agentes inotrópicos',
  lede: 'La enoximona aumenta el calcio alrededor de las proteínas contráctiles del músculo cardíaco. [[K3 s. 222]] El levosimendán, en cambio, hace a la troponina C más sensible al calcio. [[K3 s. 223]]',
  html: `
<nav class="wrap ders-nav" aria-label="En esta lección">${A13C_NAV.map(([id, ad], i) => `<button type="button" data-scroll="a13c-${id}"><span>${i + 1}</span>${ad}</button>`).join('')}</nav>
<section class="wrap blk ders-sec" id="a13c-amino">
<h2>Aminofilina</h2>
<p class="intro">Esta metilxantina inhibe las cinco isoenzimas de la fosfodiesterasa (PDE) y aumenta así el AMPc y, probablemente, el GMPc intracelulares. [[K3 s. 220]]</p>
<ul>
<li>La cimetidina, la eritromicina, el ciprofloxacino y los anticonceptivos orales pueden retrasar la eliminación. Se recomienda reducir la dosis. [[K3 s. 221]]</li>
<li>La fluvoxamina puede elevar bruscamente el nivel de aminofilina. Se evita su uso conjunto. [[K3 s. 221]]</li>
<li>La fenitoína, la carbamazepina, los barbitúricos y la rifampicina aumentan el aclaramiento. Puede ser necesario aumentar la dosis. El tabaquismo también aumenta el aclaramiento. [[K3 s. 221]]</li></ul>
<div class="viz"><div class="viz-head"><h3>¿Qué modifica el aclaramiento de la aminofilina?</h3></div><div data-viz="a13c_klirens"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Esquemático/cualitativo. [[K3 s. 221]]</p></div>
<p>Debido a su baja extracción hepática, el metabolismo es independiente del flujo sanguíneo hepático. [[K3 s. 221]] En el hígado, el citocromo P450 genera metabolitos inactivos y se observan interacciones con los fármacos metabolizados por la misma vía. [[K3 s. 221]]</p>
<div class="cols">
<div class="card"><h3>Preparado y uso</h3><ul>
<li>El complejo contiene un 80% de teofilina y un 20% de etilendiamina, que aumenta la solubilidad y carece de efecto terapéutico. [[K3 s. 220]]</li>
<li>Existen comprimidos y solución inyectable de 25 mg.ml⁻¹. [[K3 s. 220]] Debido a su semivida de unas 6 h, los comprimidos suelen ser de liberación lenta. [[K3 s. 220]]</li>
<li>En el asma, la dosis diaria es de 450–1250 mg. [[K3 s. 220]] En el asma aguda grave, la dosis de carga intravenosa es de 6 mg.kg⁻¹ en 20 min, seguida de una infusión de 0,5 mg.kg⁻¹.h⁻¹. [[K3 s. 220]]</li>
<li>En los prematuros puede espaciar los episodios de apnea central. [[K3 s. 220]] En la insuficiencia cardíaca se utiliza muy raramente. [[K3 s. 220]]</li></ul></div>
<div class="card"><h3>Efectos que acompañan a la inhibición de la PDE</h3><ul>
<li>Puede provocar la liberación directa de noradrenalina de las neuronas simpáticas y mostrar sinergia con las catecolaminas, que aumentan el AMPc a través de los adrenorreceptores. [[K3 s. 220]]</li>
<li>Afecta a la entrada de Ca²⁺ en el músculo liso y potencia la actividad de la sintetasa de prostaglandinas. [[K3 s. 220]]</li>
<li>En el mastocito bloquea los receptores de adenosina e impide la desgranulación. [[K3 s. 220]]</li></ul></div></div>
<h3>Efectos sobre los sistemas</h3><ul class="ozet">
<li><b>Respiratorio.</b> Los bronquios se dilatan, la contracción del diafragma se refuerza y aumenta la sensibilidad al CO₂ del centro respiratorio. [[K3 s. 221]] Como los β₂-agonistas aumentan el AMPc por otra vía, su combinación con la aminofilina es eficaz. [[K3 s. 221]]</li>
<li><b>Circulatorio.</b> El ligero aumento del inotropismo y del cronotropismo se acompaña de cierta vasodilatación coronaria y periférica. [[K3 s. 221]] Sobre todo con halotano desciende el umbral de arritmia y destacan las arritmias ventriculares. [[K3 s. 221]]</li>
<li><b>Sistema nervioso y riñón.</b> El grupo alquilo en posición 1, presente también en la cafeína, es responsable de la estimulación central, del descenso del umbral convulsivo y de una diuresis débil. [[K3 s. 221]] Cuando disminuye la reabsorción tubular de Na⁺ se produce natriuresis y puede desencadenarse hipopotasemia. [[K3 s. 221]]</li></ul>
<h3>Nivel plasmático y toxicidad</h3><ul class="ozet">
<li>Se absorbe bien en el intestino y su biodisponibilidad oral es > 90%. [[K3 s. 221]] Alrededor del 50% se une a proteínas plasmáticas y alrededor del 10% se excreta sin cambios por la orina. [[K3 s. 221]]</li>
<li>El intervalo plasmático eficaz es de <b>10–20 µg.ml⁻¹</b>. [[K3 s. 221]] <b>Por encima de 35 µg.ml⁻¹</b> las enzimas hepáticas se saturan, la cinética de primer orden pasa a ser de orden cero y aparece toxicidad. [[K3 s. 221]]</li>
<li>Las taquiarritmias pueden llegar hasta la fibrilación ventricular. [[K3 s. 221]] Pueden observarse temblor, insomnio y, sobre todo tras la administración intravenosa rápida, convulsiones. [[K3 s. 221]] Otros signos son náuseas, vómitos y rabdomiólisis. [[K3 s. 221]]</li></ul>
</section>
<section class="wrap blk ders-sec" id="a13c-pde">
<h2>Inhibidores selectivos de la PDE III</h2>
<p class="intro">La enoximona es una imidazolona y la milrinona un derivado de la bipiridina; ambas inhiben selectivamente la PDE III. [[K3 s. 221–222]]</p>
<div class="viz"><div class="viz-head"><h3>¿Cómo actúa la enoximona en el corazón y en el vaso?</h3></div><div data-viz="a13c_doku"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">El movimiento es esquemático/cualitativo. Los porcentajes de la descripción del miocardio son cambios aproximados respecto al valor basal en la insuficiencia cardíaca. [[K3 s. 222]]</p></div>
<p>En el corazón y en el músculo liso vascular disminuye la degradación del AMPc y, probablemente, del GMPc. [[K3 s. 222]] Como el aumento de la fuerza de contracción se acompaña de vasodilatación, la enoximona se denomina <b>inodilatador</b>. [[K3 s. 222]]</p>
<h3>Preparado, uso y excreción</h3>
<div class="tbl-wrap"><table class="tbl a13c-tablo"><thead><tr><th>Tema</th><th>Enoximona</th><th>Milrinona</th></tr></thead><tbody>
<tr><th scope="row">Solución</th><td>Amarilla, 5 mg.ml⁻¹, pH 12. [[K3 s. 222]] El libro da como disolventes «propil glicol» y etanol; la temperatura de conservación es de 5–8 °C. [[K3 s. 222]]</td><td>Amarilla, 1 mg.ml⁻¹, puede conservarse a temperatura ambiente. [[K3 s. 223]]</td></tr>
<tr><th scope="row">Preparación</th><td>En una jeringa de plástico se diluye con un volumen igual de agua o de suero salino al 0,9%; en vidrio se forman cristales. [[K3 s. 222]]</td><td>Se diluye antes de la administración intravenosa. [[K3 s. 223]]</td></tr>
<tr><th scope="row">Uso</th><td>Insuficiencia cardíaca congestiva o bajo gasto cardíaco asociado a la cirugía cardíaca. [[K3 s. 222]]</td><td>Sus efectos son similares a los de la enoximona; el uso oral en la insuficiencia cardíaca grave se asocia con un aumento de la mortalidad. [[K3 s. 222]] Solo se administra por vía intravenosa en el tratamiento de corta duración de la insuficiencia cardíaca. [[K3 s. 223]]</td></tr>
<tr><th scope="row">Unión a proteínas</th><td>Alrededor del 70%. [[K3 s. 222]]</td><td>Alrededor del 70%. [[K3 s. 223]]</td></tr>
<tr><th scope="row">Semivida y excreción</th><td>En infusión, la semivida terminal es de 4,5 h y la cantidad excretada sin cambios por la orina es escasa. [[K3 s. 222]]</td><td>La semivida de eliminación es de 1–2,5 h y el 80% se excreta sin cambios por la orina. [[K3 s. 223]]</td></tr>
</tbody></table></div>
<div class="note plain"><b>Nota del Atlas.</b> El libro denomina al disolvente «propil glicol». El nombre correcto es propilenglicol.</div>
<ul class="ozet">
<li><b>Infusión de enoximona.</b> La velocidad es de 5–20 µg.kg⁻¹.min⁻¹. [[K3 s. 222]] Antes de la infusión puede administrarse una dosis de carga de 0,5 mg.kg⁻¹, que puede repetirse hasta un total de 3 mg.kg⁻¹. [[K3 s. 222]] A diferencia de las catecolaminas, el inicio del efecto puede tardar hasta 30 min. [[K3 s. 222]]</li>
<li><b>Hemodinámica.</b> La tensión de la pared disminuye, la perfusión coronaria mejora y la tasa de extracción de oxígeno del miocardio no cambia. [[K3 s. 222]]</li>
<li><b>Presión y ritmo.</b> La presión arterial puede mantenerse o descender; la frecuencia cardíaca se mantiene o aumenta ligeramente. [[K3 s. 222]] Se acorta el período refractario en la aurícula, el nodo AV y el ventrículo, y las arritmias son infrecuentes. [[K3 s. 222]]</li>
<li><b>Efectos indeseables.</b> En la cardiopatía isquémica, el descenso de la presión de perfusión coronaria y el aumento de la frecuencia cardíaca pueden superar el beneficio del mejor flujo sanguíneo miocárdico y agravar la isquemia. [[K3 s. 222]] Se ha descrito agranulocitosis. [[K3 s. 222]]</li>
<li><b>Metabolismo.</b> A pesar de la buena absorción intestinal, el intenso efecto de primer paso hace inadecuado el uso oral de la enoximona. [[K3 s. 222]] El sulfóxido activo formado en el hígado se elimina por el riñón; su actividad equivale al 10% de la del fármaco original y su semivida terminal es de 7,5 h. [[K3 s. 222]]</li>
<li><b>Seguridad de la dosis.</b> La enoximona tiene un índice terapéutico amplio y un riesgo bajo de toxicidad. [[K3 s. 222]] En la insuficiencia renal se reduce la dosis de ambos fármacos. [[K3 s. 222–223]]</li></ul>
</section>
<section class="wrap blk ders-sec" id="a13c-levo">
<h2>Levosimendán</h2>
<p class="intro">El levosimendán aumenta la sensibilidad de la troponina C al calcio y, como puede relajar el músculo liso al abrir los canales de K⁺ sensibles al ATP, se considera un inodilatador. [[K3 s. 223]]</p>
<div class="viz"><div class="viz-head"><h3>Fuerza de contracción y resistencia vascular</h3></div><div data-viz="a13c_duyarlilik"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Esquemático/cualitativo. [[K3 s. 223]]</p></div>
<ul class="ozet">
<li><b>Circulación.</b> Aumentan la contractilidad, el volumen sistólico, la frecuencia cardíaca, el gasto cardíaco y el flujo sanguíneo coronario, y disminuye el consumo de oxígeno del miocardio. [[K3 s. 223]] Puede aparecer fibrilación auricular. [[K3 s. 223]]</li>
<li><b>Resistencia y presión.</b> La resistencia vascular sistémica disminuye. [[K3 s. 223]] Entre los parámetros que disminuyen, la fuente enumera «péptido natriurético» y «presión arterial» sin ningún signo de puntuación entre ambos términos. [[K3 s. 223]]</li>
<li><b>Administración.</b> Antes de la infusión intravenosa puede administrarse una dosis de carga. [[K3 s. 223]] El libro señala que en la insuficiencia cardíaca aguda mejoran los síntomas y la supervivencia. [[K3 s. 223]]</li>
<li><b>Cinética.</b> Su biodisponibilidad oral es del 85% y se une en gran proporción a proteínas. [[K3 s. 223]] El libro describe una intensa transformación hepática en metabolitos activos. [[K3 s. 223]] La excreción es biliar y urinaria, y en la disfunción renal se ajusta la dosis. [[K3 s. 223]]</li></ul>
<div class="note plain"><b>Nota del Atlas.</b> El libro comunica un beneficio general en la supervivencia, pero ese beneficio no se ha demostrado para todos los grupos de pacientes con insuficiencia cardíaca aguda. El libro describe una intensa formación hepática de metabolitos activos; sin embargo, la mayor parte de la dosis se inactiva por conjugación y el metabolito activo se forma por una vía que comienza con la reducción de una pequeña fracción en el intestino.</div>
</section>
<section class="wrap blk ders-sec" id="a13c-diger">
<h2>Glucagón, calcio y hormonas tiroideas</h2>
<p class="intro">El papel del glucagón en la insuficiencia cardíaca es limitado, pero se utiliza ocasionalmente en la sobredosis de β-bloqueantes. [[K3 s. 223]]</p>
<ul>
<li>El glucagón se utiliza ocasionalmente en la sobredosis de β-bloqueantes. [[K3 s. 223]]</li>
<li>El uso de sales de Ca²⁺ intravenosas se limita a la hiperpotasemia y al colapso circulatorio por sobredosis de antagonistas de los canales de Ca²⁺. [[K3 s. 223]]</li>
<li>En este contexto, T₃ y T₄ se utilizan solo en el tratamiento del hipotiroidismo. [[K3 s. 223]]</li></ul>
<div class="viz"><div class="viz-head"><h3>¿Cómo aumenta el glucagón el AMPc dentro de la célula?</h3></div><div data-viz="a13c_kullanim"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Esquemático/cualitativo. [[K3 s. 223]]</p></div>
<ul class="ozet">
<li><b>Glucagón.</b> Es un polipéptido secretado por las células α del páncreas. [[K3 s. 223]] En la sobredosis de β-bloqueantes, a un bolo inicial de 10 mg le sigue una infusión de hasta 5 mg.h⁻¹. [[K3 s. 223]] Entre las posibles complicaciones el libro cita la hiperglucemia y la hiperpotasemia. [[K3 s. 223]]</li>
<li><b>Sales de Ca²⁺.</b> El calcio intravenoso suele elevar la presión arterial solo durante unos minutos. [[K3 s. 223]]</li>
<li><b>Hormonas tiroideas.</b> La tiroxina (T₄) y la triyodotironina (T₃) aumentan, mediante mecanismos intracelulares, tanto la fuerza de contracción como la frecuencia cardíaca. [[K3 s. 223]] El libro describe estas hormonas en detalle en el capítulo 26. [[K3 s. 223]]</li></ul>
<div class="note plain"><b>Nota del Atlas.</b> El libro comunica hiperpotasemia con el glucagón. A dosis altas el potasio sérico puede descender y puede aparecer hipopotasemia.</div>
</section>
<section class="wrap blk ders-sec" id="a13c-p1">
<h2>Part I · Verdadero/falso múltiple</h2><p>Evalúe cada enunciado por separado.</p>
<div class="viz"><div data-viz="mtf" data-q="far13c-1"></div></div>
<div class="viz"><div data-viz="mtf" data-q="far13c-2"></div></div>
<div class="viz"><div data-viz="mtf" data-q="far13c-3"></div></div>
</section>
<section class="wrap blk ders-sec" id="a13c-p2">
<h2>Part II · SOE 2 · Farmacología</h2>
<div class="card soe-soru"><span class="tag basic">Pregunta inicial</span><p><b>¿De qué formas aumentan la enoximona y el levosimendán la fuerza de contracción del corazón? Compare sus efectos sobre los vasos y sobre el ritmo.</b></p></div>
<h3>Esquema de respuesta</h3><ol class="iskelet">
<li>La enoximona inhibe la PDE III; el aumento de AMPc incrementa la entrada lenta de Ca²⁺ y la liberación de Ca²⁺ desde los depósitos. [[K3 s. 221–222]]</li>
<li>El cambio del flujo de Ca²⁺ en el músculo liso vascular produce vasodilatación. [[K3 s. 222]] El período refractario se acorta y las arritmias son infrecuentes. [[K3 s. 222]]</li>
<li>El levosimendán sensibiliza la troponina C al Ca²⁺ y puede relajar el músculo liso al abrir los canales de K⁺ sensibles al ATP. [[K3 s. 223]]</li>
<li>Con la enoximona, la frecuencia cardíaca se mantiene o aumenta ligeramente. [[K3 s. 222]] El levosimendán aumenta la frecuencia cardíaca y puede provocar fibrilación auricular. [[K3 s. 223]]</li></ol>
<div class="cols"><div class="note"><b>Dibuje.</b> Dibuje una rama cardíaca y otra vascular para la enoximona y para el levosimendán. Sitúe en la rama correspondiente la entrada de Ca²⁺ y la sensibilidad al Ca²⁺ en el corazón, y el flujo de Ca²⁺ y el canal de K⁺ en el vaso. [[K3 s. 222–223]]</div>
<div class="note plain"><b>Posibles preguntas adicionales.</b> ¿Cómo puede la enoximona agravar la isquemia? [[K3 s. 222]] ¿Qué característica de la excreción de la milrinona explica que se reduzca la dosis en caso de insuficiencia renal? [[K3 s. 223]] ¿Cómo cambia la cinética de la aminofilina cuando se saturan las enzimas? [[K3 s. 221]]</div></div>
</section>
<section class="wrap blk ders-sec" id="a13c-ozet"><h2>Resumen</h2><ul class="ozet">
<li>Con la aminofilina, la broncodilatación se acompaña de una contracción más fuerte del diafragma y de un aumento de la sensibilidad al CO₂. [[K3 s. 221]]</li>
<li>Con la enoximona aumenta el gasto cardíaco mientras descienden las presiones de llenado. [[K3 s. 222]]</li>
<li>La mayor parte de la milrinona pasa sin cambios a la orina. [[K3 s. 223]]</li>
<li>El levosimendán actúa a través de la troponina C en el corazón y de los canales de K⁺ sensibles al ATP en el vaso. [[K3 s. 223]]</li>
<li>El uso del glucagón se limita a la sobredosis de β-bloqueantes, y el del calcio intravenoso a la hiperpotasemia y al colapso circulatorio por sobredosis de antagonistas de los canales de Ca²⁺. [[K3 s. 223]]</li></ul>
<div data-viz="tamam" data-modul="farmakoloji" data-bolum="13c"></div>
<nav class="ders-gec" aria-label="Entre lecciones"><a href="#/dersler/farmakoloji/13b">← 13b · Simpaticomiméticos sintéticos</a><a href="#/dersler/farmakoloji/14a">Siguiente: 14a · Antagonistas de los adrenorreceptores α →</a></nav>
</section>`
};
