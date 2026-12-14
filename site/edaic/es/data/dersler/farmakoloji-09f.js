VERI.sorular = VERI.sorular || {};
VERI.sorular['far09f-1'] = {
  no: 1, kok: 'Xenón y oxígeno', kagit: 'Paper A · Farmacología', kaynak: '[[K3 s. 133–135]]',
  onermeler: [
    { t: 'El efecto del xenón termina más lentamente que el del desflurano.', d: false, n: 'El coeficiente de partición sangre:gas del xenón es 0,14 y su efecto termina más rápido que el del desflurano. [[K3 s. 133]]' },
    { t: 'El xenón reduce la frecuencia respiratoria y aumenta el volumen corriente.', d: true, n: 'Estos dos cambios mantienen constante el volumen minuto. [[K3 s. 134]]' },
    { t: 'El xenón se metaboliza antes de eliminarse del organismo.', d: false, n: 'El xenón se elimina por los pulmones sin metabolizarse. [[K3 s. 134]]' },
    { t: 'La zeolita del concentrador de oxígeno adsorbe el nitrógeno.', d: true, n: 'Al retenerse el nitrógeno, queda un gas con aproximadamente un 97% de O₂. [[K3 s. 134]]' },
    { t: 'La administración prolongada de oxígeno al 100% dilata las arterias coronarias.', d: false, n: 'El O₂ al 100% durante mucho tiempo provoca vasoconstricción coronaria y reduce ligeramente el gasto cardíaco. [[K3 s. 135]]' }
  ]
};
VERI.sorular['far09f-2'] = {
  no: 2, kok: 'Síntesis y efectos del óxido nítrico', kagit: 'Paper A · Farmacología', kaynak: '[[K3 s. 135–136]]',
  onermeler: [
    { t: 'La NOS constitutiva depende del complejo Ca²⁺/calmodulina.', d: true, n: 'La forma constitutiva, presente en diversos tejidos como el endotelio y las neuronas, depende del complejo Ca²⁺/calmodulina. [[K3 s. 135]]' },
    { t: 'El óxido nítrico de origen endotelial facilita la agregación plaquetaria.', d: false, n: 'El NO de origen endotelial inhibe la agregación plaquetaria. [[K3 s. 135]]' },
    { t: 'El NO inhalado se inactiva rápidamente en los eritrocitos.', d: true, n: 'La inactivación rápida explica que el NO inhalado no actúe en la circulación sistémica. [[K3 s. 136]]' },
    { t: 'El NO inhalado ejerce su efecto en el SDRA mediante broncodilatación.', d: false, n: 'El NO no produce broncodilatación, pero puede reducir el desequilibrio ventilación/perfusión en el SDRA. [[K3 s. 136]]' },
    { t: 'La L-NMMA es un análogo de la L-arginina que inhibe la NOS.', d: true, n: 'El grupo guanidino de la L-NMMA está modificado y este análogo antagoniza la NOS. [[K3 s. 136]]' }
  ]
};
VERI.sorular['far09f-3'] = {
  no: 3, kok: 'Helio, dióxido de carbono y absorbentes', kagit: 'Paper A · Farmacología', kaynak: '[[K3 s. 137]]',
  onermeler: [
    { t: 'La densidad relativa del Heliox es menor que la del helio puro.', d: false, n: 'La densidad relativa, que es 0,337 para el Heliox, es 0,178 en el helio puro. [[K3 s. 137]]' },
    { t: 'Las mezclas de helio/oxígeno se usan en el buceo profundo para evitar la narcosis por nitrógeno.', d: true, n: 'En el buceo profundo, el objetivo de usar helio en la mezcla respirada es prevenir la narcosis por nitrógeno. [[K3 s. 137]]' },
    { t: 'El dióxido de carbono puede usarse en crioterapia.', d: true, n: 'Entre los usos del CO₂ están la crioterapia y la insuflación laparoscópica. [[K3 s. 137]]' },
    { t: 'Una PaCO₂ superior a 10 kPa puede deprimir la respiración.', d: true, n: 'Por encima de este nivel pueden aparecer depresión respiratoria y narcosis. [[K3 s. 137]]' },
    { t: 'En el último paso de la reacción de la cal sodada se regenera NaOH.', d: true, n: 'Del carbonato de sodio y el hidróxido de calcio se forman carbonato de calcio y NaOH. [[K3 s. 137]]' }
  ]
};

const A09F_NAV = [
  ['xe', 'Xenón'], ['o2', 'Oxígeno'], ['no', 'Óxido nítrico'], ['he', 'Helio'],
  ['co2', 'Dióxido de carbono'], ['absorban', 'Absorbentes'], ['p1', 'Part I'], ['p2', 'Part II'], ['ozet', 'Resumen']
];
const A09F_SEKIL = (ad, baslik, dip) => `<div class="viz a09f-sekil"><div class="viz-head"><h3>${baslik}</h3></div><div data-viz="${ad}"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">${dip}</p></div>`;

SAYFALAR['dersler/farmakoloji/09f'] = {
  grup: 'dersler', eyebrow: 'Farmacología · Parte 2 · Capítulo 9 · Lección 09f',
  baslik: 'Xenón y gases medicinales no anestésicos',
  lede: 'La rapidez del efecto anestésico del xenón se explica por su baja solubilidad en sangre, y la utilidad del Heliox en la vía aérea estrecha, por su baja densidad. [[K3 s. 133]] [[K3 s. 137]]',
  html: `
<nav class="wrap ders-nav" aria-label="En esta lección">${A09F_NAV.map(([id, ad]) => `<button type="button" data-scroll="a09f-${id}">${ad}</button>`).join('')}</nav>
<section class="wrap blk ders-sec" id="a09f-xe">
<h2>Xenón</h2>
<p class="intro">El coeficiente de partición sangre:gas del xenón es de solo 0,14. [[K3 s. 133]] Por ello, su efecto se inicia y termina más rápido que el del desflurano y el del N₂O. [[K3 s. 133]]</p>
<ul class="ozet"><li><b>Comparación con el N₂O.</b> La densidad del xenón es 3 veces la del N₂O y su viscosidad es 1,5 veces la del N₂O. A concentraciones altas cabe esperar un aumento de la resistencia de la vía aérea, aunque su efecto clínico probablemente sea pequeño. [[K3 s. 134]]</li></ul>
${A09F_SEKIL('a09f_ksenon', '¿Cómo se conserva el volumen minuto mientras la respiración se enlentece?', 'El trazado del volumen es esquemático. Ambas vistas muestran el mismo intervalo de tiempo. [[K3 s. 134]]')}
<ul class="ozet">
<li><b>Propiedades y producción.</b> El xenón, inerte e inodoro, constituye el 0,0000087% de la atmósfera, no supone riesgo laboral ni ambiental y su CAM es del 71%. [[K3 s. 133]] Se obtiene por destilación fraccionada del aire y su coste de producción es unas 2000 veces el del N₂O. [[K3 s. 134]]</li>
<li><b>Respiración y circulación.</b> A diferencia de otros anestésicos inhalatorios, la respiración se enlentece mientras aumenta el volumen corriente. [[K3 s. 134]] Ni siquiera a concentraciones altas parece provocar hipoxia por difusión como el N₂O. [[K3 s. 134]] La contractilidad miocárdica no cambia y la frecuencia cardíaca puede disminuir ligeramente. [[K3 s. 134]]</li>
<li><b>Cerebro y analgesia.</b> El xenón puede usarse para realzar la imagen de TC cerebral y el ¹³³Xe para medir el flujo sanguíneo cerebral. [[K3 s. 134]] Como en humanos parece aumentar el flujo cerebral en grado variable, no se recomienda en la anestesia neuroquirúrgica. [[K3 s. 134]] Proporciona una analgesia marcada. [[K3 s. 134]]</li>
<li><b>Eliminación.</b> Se elimina por los pulmones sin metabolizarse. [[K3 s. 134]]</li></ul>
</section>

<section class="wrap blk ders-sec" id="a09f-o2">
<h2>Oxígeno</h2>
<p class="intro">El oxígeno administrado para prevenir la hipoxemia debe prescribirse como cualquier otro tratamiento. [[K3 s. 134]]</p>
<ul class="ozet"><li><b>Botella.</b> El oxígeno se almacena como gas a 137 bar en una botella negra con ojiva blanca. [[K3 s. 134]]</li><li><b>Evaporador con aislamiento al vacío.</b> En el depósito al aire libre el oxígeno es líquido a 10 bar y −180°C. De los tres pies, dos son articulados. El tercero está conectado a una balanza y el contenido se lee en un dial. [[K3 s. 134]]</li></ul>
${A09F_SEKIL('a09f_oksijen', '¿Cómo separa la zeolita los gases del aire?', 'Corte esquemático. El gas de salida contiene aproximadamente un 97% de O₂. [[K3 s. 134]]')}
<p>El O₂ puede producirse por destilación fraccionada del aire. [[K3 s. 134]] En el concentrador, en cambio, la zeolita adsorbe el nitrógeno y aproximadamente el 97% del gas restante es O₂. [[K3 s. 134]] El punto de ebullición es −182°C, la temperatura crítica −119°C y la presión crítica 50 bar. [[K3 s. 134]]</p>
<div class="tbl-wrap a09f-tablo"><table class="tbl"><thead><tr><th>Medio de medición</th><th>Método</th></tr></thead><tbody>
<tr><th>Mezcla de gases</th><td>Espectrómetro de masas, analizador paramagnético o pila de combustible [[K3 s. 135]]</td></tr>
<tr><th>O₂ disuelto en sangre</th><td>Electrodo de Clark, electrodo transcutáneo o pulsioximetría [[K3 s. 135]]</td></tr>
<tr><th>Muestra de sangre in vitro</th><td>Análisis con un equipo de sobremesa o cooximetría [[K3 s. 135]]</td></tr></tbody></table></div>
<ul class="ozet">
<li><b>Circulación.</b> Al corregirse la hipoxemia mejoran todos los parámetros cardiovasculares. [[K3 s. 135]] El O₂ al 100% durante mucho tiempo reduce directamente y de forma leve el gasto cardíaco y contrae las arterias coronarias. [[K3 s. 135]] Disminuyen la resistencia vascular pulmonar y la presión arterial pulmonar. [[K3 s. 135]]</li>
<li><b>Ventilación.</b> Una concentración alta produce una depresión respiratoria leve en una persona sana. [[K3 s. 135]] En un paciente cuya respiración depende realmente del estímulo hipóxico, incluso una concentración moderada puede ser mortal. [[K3 s. 135]]</li>
<li><b>Toxicidad por radicales libres.</b> Cuando la presión parcial de O₂ supera los 200 kPa pueden aparecer ansiedad, náuseas y convulsiones. [[K3 s. 135]] Se produce peroxidación lipídica en la membrana alvéolo-capilar y algunas zonas del pulmón pueden colapsarse. [[K3 s. 135]] En el recién nacido, la constricción de los vasos retinianos en desarrollo puede causar fibroplasia retrolental. [[K3 s. 135]]</li></ul>
</section>

<section class="wrap blk ders-sec" id="a09f-no">
<h2>Óxido nítrico</h2>
<p class="intro">La sintasa de óxido nítrico (NOS) produce óxido nítrico (NO) utilizando uno de los nitrógenos del grupo guanidino terminal de la L-arginina. [[K3 s. 135]]</p>
${A09F_SEKIL('a09f_no', '¿Cómo cambia la producción de NO en el endotelio?', 'Corte esquemático de la pared de la arteriola. Los puntos muestran cualitativamente la liberación de NO. [[K3 s. 135]]')}
<div class="note plain"><b>Nota del Atlas.</b> El libro afirma que el GMPc estimula la NOS constitutiva. En realidad, el GMPc no estimula la NOS; es el segundo mensajero que forma el NO al estimular la guanilato ciclasa soluble.</div>
<p>Esta molécula endógena, antes llamada factor relajante derivado del endotelio (EDRF), es también un subproducto de la producción de ácido nítrico y puede encontrarse como contaminante en las botellas de óxido nitroso. [[K3 s. 135]]</p>
<ul class="ozet">
<li><b>Vasos.</b> La producción local continua de NO mantiene la dilatación basal de las arterias pequeñas y las arteriolas. [[K3 s. 135]] El aumento de la síntesis por la tensión de cizallamiento podría explicar la vasodilatación dependiente del flujo. [[K3 s. 135]] El NO liberado por el endotelio impide la agregación plaquetaria. [[K3 s. 135]]</li>
<li><b>Inflamación.</b> El NO producido en grandes cantidades por inducción puede ser citotóxico y los radicales que genera pueden causar daño celular y fuga capilar. [[K3 s. 135]] En el shock séptico, la producción excesiva causa hipotensión y fuga capilar. [[K3 s. 135]] El NO derivado de macrófagos y neutrófilos puede ser tóxico para algunos patógenos y desempeñar un papel importante en la defensa del huésped. [[K3 s. 136]]</li>
<li><b>Pulmón.</b> El NO endógeno produce vasodilatación basal en los vasos pulmonares y bronquiales; la hipoxia puede invertir este efecto. [[K3 s. 136]] El NO inhalado (hasta 40 ppm) puede reducir el desequilibrio ventilación/perfusión en el SDRA y la hipertensión pulmonar en el recién nacido. [[K3 s. 136]] Como se inactiva rápidamente en los eritrocitos, no afecta a la circulación sistémica. [[K3 s. 136]] Su afinidad por la hemoglobina es 1500 veces la del CO y no tiene efecto broncodilatador. [[K3 s. 136]]</li>
<li><b>Sistema nervioso.</b> Los nervios que contienen NO se distribuyen por todo el sistema nervioso central. [[K3 s. 136]] Se cree que podrían intervenir en la vigilia, la percepción del dolor, la muerte celular programada y la depresión y la excitación neuronales de larga duración, que conservan la huella de señales previas. [[K3 s. 136]] En la periferia regulan el flujo sanguíneo regional del cuerpo cavernoso. [[K3 s. 136]]</li>
<li><b>Efectos farmacológicos.</b> La N-monometil-L-arginina (L-NMMA), análogo de la L-arginina con el grupo guanidino modificado, inhibe la NOS. [[K3 s. 136]] Se ha usado para elevar la presión arterial en el shock séptico, pero no modifica el curso de la enfermedad ni se ha demostrado que afecte a la supervivencia. [[K3 s. 136]] El efecto del nitroprusiato de sodio y de los nitratos orgánicos (p. ej., nitroglicerina) depende de que liberen NO espontáneamente en el músculo liso o se metabolicen a NO. [[K3 s. 136]]</li></ul>
<h3>NO inhalado en cuidados intensivos del adulto · Reino Unido, 1997</h3>
<p>Estos límites de uso proceden de la guía publicada en 1997 por un grupo formado por médicos y representantes de los Ministerios de Sanidad e Industria. [[K3 s. 136]]</p>
<div class="tbl-wrap a09f-tablo"><table class="tbl"><thead><tr><th>Apartado</th><th>Contenido de la guía de 1997</th></tr></thead><tbody>
<tr><th>Indicación</th><td>Insuficiencia cardíaca derecha o SDRA grave (PaO₂ &lt; 12 kPa con FiO₂ = 1 pese a una ventilación óptima). [[K3 s. 136]]</td></tr>
<tr><th>Dosis</th><td>La dosis eficaz más baja, como máximo 40 ppm. [[K3 s. 136]]</td></tr>
<tr><th>Administración</th><td>Se prefiere la inyección sincronizada con la inspiración. [[K3 s. 136]] En un sistema continuo, el gas se administra con un flujómetro calibrado. [[K3 s. 136]] Los reguladores de presión y las conexiones deben ser de acero inoxidable. [[K3 s. 136]]</td></tr>
<tr><th>Monitorización del gas</th><td>La exactitud del analizador de quimioluminiscencia o del analizador electroquímico es de 1 ppm. [[K3 s. 136]]</td></tr>
<tr><th>Metahemoglobina</th><td>Se mide antes de iniciar el tratamiento, después de iniciarlo y luego a diario. [[K3 s. 136]] La metahemoglobinemia clínicamente relevante es muy rara; es más probable en niños y en la deficiencia de metahemoglobina reductasa. [[K3 s. 136]]</td></tr>
<tr><th>Ambiente</th><td>La media ponderada en el tiempo durante 8 h no debe superar las 25 ppm. [[K3 s. 136]] En una unidad bien ventilada no es necesaria la evacuación de gases residuales. [[K3 s. 136]]</td></tr>
<tr><th>Contraindicaciones</th><td>Metahemoglobinemia (las que el libro enumera entre paréntesis: diátesis hemorrágica, hemorragia intracraneal, insuficiencia ventricular izquierda grave). [[K3 s. 136]]</td></tr>
</tbody></table></div></section>

<section class="wrap blk ders-sec" id="a09f-he">
<h2>Helio</h2>
<p class="intro">La baja densidad del Heliox aumenta la velocidad en el flujo turbulento. [[K3 s. 137]]</p>
<div class="tbl-wrap a09f-tablo"><table class="tbl"><caption>Densidad relativa respecto al aire [[K3 s. 137]]</caption><thead><tr><th>He</th><th>Heliox</th><th>O₂</th><th>Aire</th></tr></thead><tbody><tr><td>0,178</td><td>0,337</td><td>1,091</td><td>1</td></tr></tbody></table></div>
${A09F_SEKIL('a09f_helyum', '¿Cómo fluyen el aire y el Heliox por la misma estenosis?', 'Flujo esquemático/cualitativo. Compare los trazados al atravesar la zona estrecha. [[K3 s. 137]]')}
<ul class="ozet">
<li><b>Presentación.</b> El helio es inerte y no mantiene la combustión. [[K3 s. 137]] El He al 100% se presenta en botella marrón a 137 bar y el Heliox (79% de He, 21% de O₂) en botella marrón con ojiva blanca. [[K3 s. 137]]</li>
<li><b>Vía aérea estrecha.</b> En caso de obstrucción de la vía aérea superior, por ejemplo por un tumor, el Heliox reduce el trabajo respiratorio y mejora la oxigenación. [[K3 s. 137]]</li>
<li><b>Buceo y voz.</b> En el buceo profundo se usa la mezcla He/O₂ para evitar la narcosis por nitrógeno. [[K3 s. 137]] Como la baja densidad eleva la frecuencia del sonido, el habla se oye aguda. [[K3 s. 137]]</li></ul>
</section>

<section class="wrap blk ders-sec" id="a09f-co2">
<h2>Dióxido de carbono</h2>
<p class="intro">A medida que sube la PaCO₂, aumenta el volumen minuto, pero si la PaCO₂ supera los 10 kPa, puede producirse depresión respiratoria. [[K3 s. 137]]</p>
${A09F_SEKIL('a09f_karbondioksit', '¿Cómo afecta el aumento de la PaCO₂ a la respiración y al cerebro?', 'Respuesta respiratoria y cerebral esquemática/cualitativa. [[K3 s. 137]]')}
<ul class="ozet">
<li><b>Presentación.</b> El CO₂ es incoloro y a concentraciones altas tiene un olor acre. [[K3 s. 137]] Se almacena en estado líquido a 20°C y 51 bar en botellas grises (tipo C de 450 litros, tipo E de 1800 litros). [[K3 s. 137]]</li>
<li><b>Propiedades físicas.</b> La temperatura crítica es 31°C y la presión crítica 73,8 bar. [[K3 s. 137]] El libro da −78,5°C como punto de ebullición. [[K3 s. 137]]</li>
<li><b>Uso.</b> Se emplea para la insuflación en laparoscopia, en crioterapia y, a veces, para estimular la respiración tras la anestesia general. [[K3 s. 137]]</li>
<li><b>Circulación.</b> Por la estimulación simpática aumentan la frecuencia cardíaca, la presión arterial y el gasto cardíaco, y se dilatan las arterias coronarias. [[K3 s. 137]] Una PaCO₂ elevada aumenta la probabilidad de arritmias. [[K3 s. 137]]</li></ul>
<div class="tbl-wrap a09f-tablo"><table class="tbl"><thead><tr><th>Corazón y vasos</th><th>Administración prolongada de O₂ al 100%</th><th>Aumento de CO₂</th></tr></thead><tbody>
<tr><th>Gasto cardíaco</th><td>Disminuye ligeramente de forma directa. [[K3 s. 135]]</td><td>Aumenta por la estimulación simpática. [[K3 s. 137]]</td></tr>
<tr><th>Arterias coronarias</th><td>Se contraen. [[K3 s. 135]]</td><td>Se dilatan. [[K3 s. 137]]</td></tr>
</tbody></table></div>
<div class="note plain"><b>Nota del Atlas.</b> El libro habla de «ebullición» a −78,5°C. A presión atmosférica el término correcto es sublimación: el CO₂ sólido pasa directamente a gas.</div>
</section>

<section class="wrap blk ders-sec" id="a09f-absorban">
<h2>Absorbentes de dióxido de carbono</h2>
<p class="intro">En el sistema circular, el absorbente fija químicamente el CO₂ y así evita su reinhalación. [[K3 s. 137]]</p>
${A09F_SEKIL('a09f_absorban', '¿En qué producto se convierte el CO₂ espirado en el gránulo?', 'Corte esquemático. En la ampliación se muestra el producto carbonado de la reacción seleccionada. [[K3 s. 137]]')}
<p>Para el Reino Unido, el libro describe la cal sodada, a base principalmente de hidróxido de sodio, y para EE. UU., el Baralyme, a base de hidróxido de potasio. [[K3 s. 137]]</p>
</section>

<section class="wrap blk ders-sec" id="a09f-p1">
<h2>Part I · Verdadero–falso múltiple</h2><p>Evalúe cada afirmación de forma independiente y compare su respuesta con la justificación.</p>
<div class="viz"><div data-viz="mtf" data-q="far09f-1"></div></div>
<div class="viz"><div data-viz="mtf" data-q="far09f-2"></div></div>
<div class="viz"><div data-viz="mtf" data-q="far09f-3"></div></div>
</section>

<section class="wrap blk ders-sec" id="a09f-p2">
<h2>Part II · SOE 2 · Farmacología</h2>
<div class="card soe-soru"><span class="tag basic">Pregunta inicial</span><p><b>¿Por qué podría considerarse el NO inhalado en el SDRA? Explique por qué su efecto se limita al pulmón. Según la guía de 1997 recogida en el libro, ¿qué tendría en cuenta al seleccionar al paciente, durante la administración del gas y la monitorización?</b></p></div>
<h3>Esquema de respuesta</h3><ol class="iskelet">
<li>El NO inhalado puede reducir el desequilibrio ventilación/perfusión en el SDRA. [[K3 s. 136]]</li>
<li>Los eritrocitos inactivan rápidamente el NO, por lo que la circulación sistémica no se ve afectada. [[K3 s. 136]]</li>
<li>La guía define el SDRA grave como PaO₂ &lt; 12 kPa pese a una ventilación óptima y FiO₂ = 1, y además incluye la insuficiencia cardíaca derecha. [[K3 s. 136]]</li>
<li>En el apartado de contraindicaciones figuran la metahemoglobinemia, la diátesis hemorrágica, la hemorragia intracraneal y la insuficiencia ventricular izquierda grave. [[K3 s. 136]]</li>
<li>Se prefiere administrar la dosis eficaz más baja mediante inyección sincronizada con la inspiración (como máximo 40 ppm). [[K3 s. 136]] El sistema continuo exige un flujómetro calibrado. [[K3 s. 136]]</li>
<li>La exactitud del analizador de gases es de 1 ppm y el límite ambiental medio para un periodo de 8 h es de 25 ppm. [[K3 s. 136]] La metahemoglobina se mide antes del tratamiento, tras el inicio y a diario. [[K3 s. 136]]</li>
</ol>
<div class="cols"><div class="note"><b>Dibuje.</b> Dibuje una flecha desde un vaso pulmonar hasta el eritrocito. Señale la vasodilatación pulmonar y la inactivación rápida en el eritrocito, y anote al lado la dosis y los límites de monitorización. [[K3 s. 136]]</div>
<div class="note plain"><b>Posibles preguntas adicionales.</b> ¿Cómo modifica la hipoxia el efecto pulmonar del NO endógeno? En el shock séptico, ¿cómo se distinguen los efectos de la inhibición de la NOS sobre la presión arterial y sobre la supervivencia? [[K3 s. 136]]</div></div>
</section>

<section class="wrap blk ders-sec" id="a09f-ozet">
<h2>Resumen</h2><ul class="ozet">
<li>El efecto del xenón se inicia y termina rápido, y el xenón se elimina por los pulmones sin cambios. [[K3 s. 133–134]]</li>
<li>En la toxicidad por O₂, los radicales libres afectan al sistema nervioso central y a la membrana alvéolo-capilar. [[K3 s. 135]]</li>
<li>El efecto pulmonar del NO inhalado termina rápidamente en el eritrocito. [[K3 s. 136]]</li>
<li>Gracias a su baja densidad, el Heliox reduce el trabajo respiratorio en la obstrucción de la vía aérea superior. [[K3 s. 137]]</li>
<li>Cuando la PaCO₂ supera los 10 kPa pueden aparecer depresión respiratoria y narcosis. [[K3 s. 137]]</li>
<li>En la reacción de la cal sodada, el carbono del CO₂ queda retenido en el carbonato de calcio. [[K3 s. 137]]</li></ul>
<div data-viz="tamam" data-modul="farmakoloji" data-bolum="09f"></div>
<nav class="ders-gec" aria-label="Entre lecciones"><a href="#/dersler/farmakoloji/09e">← 09e · Farmacología de los agentes inhalatorios y agentes individuales</a><a href="#/dersler/farmakoloji/10a">Siguiente: 10a · Opioides: fisiología, receptores y morfina →</a></nav>
</section>`
};
