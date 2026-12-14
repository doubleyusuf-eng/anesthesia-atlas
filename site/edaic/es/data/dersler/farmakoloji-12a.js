VERI.sorular = VERI.sorular || {};
VERI.sorular['far12a-1'] = {
  no: 1, kok: 'Transmisión en la unión neuromuscular', kagit: 'Paper A · Farmacología', kaynak: '[[K3 s. 182–183]]',
  onermeler: [
    {t:'En la inervación en plaque, muchos terminales Aγ llegan a la fibra muscular.', d:false, n:'La fibra en plaque tiene un único terminal de una neurona Aα rápida. [[K3 s. 182]]'},
    {t:'La unión de la primera molécula de ACh aumenta la afinidad de la segunda subunidad α por la ACh.', d:true, n:'La primera unión facilita la segunda. [[K3 s. 182]]'},
    {t:'El canal del receptor nicotínico solo deja pasar Na⁺.', d:false, n:'El canal deja pasar K⁺ y Ca²⁺ además de Na⁺. [[K3 s. 183]]'},
    {t:'El sitio esterático de la acetilcolinesterasa se une al grupo éster de la ACh.', d:true, n:'El sitio esterático fija el grupo éster y el sitio aniónico, el amonio cuaternario. [[K3 s. 183]]'},
    {t:'El Ca²⁺ que inicia la contracción se libera en la fibra muscular desde las vesículas sinápticas.', d:false, n:'El estímulo que llega a los túbulos T provoca la liberación de Ca²⁺ desde el retículo sarcoplásmico. [[K3 s. 183]]'}
  ]
};
VERI.sorular['far12a-2'] = {
  no: 2, kok: 'Neuroestimulador, sacudida simple, tétanos y recuento postetánico', kagit: 'Paper A · Farmacología', kaynak: '[[K3 s. 184–185]]',
  onermeler: [
    {t:'El electrodo negativo se coloca directamente sobre el nervio.', d:true, n:'El electrodo negativo se coloca directamente sobre el nervio y el positivo en un lugar donde no pueda afectar al músculo. [[K3 s. 184]]'},
    {t:'Para interpretar una sacudida simple hay que conocer la altura basal.', d:true, n:'La disminución se valora respecto a la altura de la sacudida previa al bloqueo. [[K3 s. 184]]'},
    {t:'En el bloqueo despolarizante parcial, la respuesta tetánica disminuye progresivamente.', d:false, n:'La fuerza de la respuesta disminuye, pero se mantiene durante todo el tétanos. [[K3 s. 185]]'},
    {t:'En el recuento postetánico, más sacudidas indican un bloqueo más profundo.', d:false, n:'El número de sacudidas es inversamente proporcional a la profundidad del bloqueo. [[K3 s. 185]]'},
    {t:'La estimulación tetánica puede afectar a la evaluación posterior del TOF.', d:true, n:'Su efecto, que puede durar hasta seis minutos, puede hacer que el bloqueo parezca más superficial de lo que es. [[K3 s. 185]]'}
  ]
};
VERI.sorular['far12a-3'] = {
  no: 3, kok: 'Interpretación de la estimulación en tren de cuatro y en doble ráfaga', kagit: 'Paper A · Farmacología', kaynak: '[[K3 s. 186]]',
  onermeler: [
    {t:'La relación TOF se obtiene dividiendo la altura de la primera sacudida entre la de la cuarta.', d:false, n:'El denominador es la altura de T1 y el numerador, la de T4. [[K3 s. 186]]'},
    {t:'El recuento TOF es el número de sacudidas que produce la estimulación en tren de cuatro.', d:true, n:'El número de respuestas sirve para valorar el grado de un bloqueo no despolarizante profundo. [[K3 s. 186]]'},
    {t:'En el bloqueo despolarizante parcial, la relación TOF es 1.', d:true, n:'Aunque las cuatro sacudidas disminuyen de amplitud, siguen teniendo la misma altura entre sí. [[K3 s. 184]] [[K3 s. 186]]'},
    {t:'En la DBS hay 0,75 s entre las dos ráfagas de estímulos.', d:true, n:'El intervalo entre ráfagas es de 0,75 s y el intervalo entre estímulos dentro de una ráfaga es de 20 ms. [[K3 s. 186]]'},
    {t:'En la medición mecánica, la sensibilidad de la DBS no supera a la del TOF.', d:true, n:'El objetivo de la DBS es facilitar la detección manual de un bloqueo residual leve. [[K3 s. 186]]'}
  ]
};

const A12A_NAV = [['kavsak','Unión'],['iletim','Ciclo de ACh'],['uyari','Estím. y decremento'],['tof','TOF y DBS'],['p1','Part I'],['p2','Part II'],['ozet','Resumen']];
SAYFALAR['dersler/farmakoloji/12a'] = {
  grup:'dersler', eyebrow:'Farmacología · Parte 2 · Capítulo 12 · Lección 12a', baslik:'Unión neuromuscular y monitorización del bloqueo',
  lede:'¿Cuándo disminuye una sacudida muscular? ¿En qué tipo de bloqueo disminuye progresivamente la amplitud de las sacudidas sucesivas? Siga la respuesta del músculo al estímulo, desde la acetilcolina del terminal nervioso. [[K3 s. 182–186]]',
  html:`
<nav class="wrap ders-nav" aria-label="En esta lección">${A12A_NAV.map(([id,ad],i)=>`<button type="button" data-scroll="a12a-${id}"><span>${i+1}</span>${ad}</button>`).join('')}</nav>
<section class="wrap blk ders-sec" id="a12a-kavsak">
<h2>¿Dónde llega el nervio motor a la fibra muscular?</h2>
<p class="intro">En la unión neuromuscular, la neurona motora transmite por vía química la señal a la fibra del músculo esquelético. [[K3 s. 182]]</p>
<div class="viz"><div class="viz-head"><h3>Terminales nerviosos sobre la fibra muscular</h3></div><div data-viz="a12a_uc"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Arriba, inervación en plaque; abajo, en grappe. [[K3 s. 182]]</p></div>
<ul><li><b>En plaque.</b> El breve segmento final de la neurona Aα rápida carece de mielina y su único terminal se aloja en el surco superficial situado en el centro de la fibra. [[K3 s. 182]]</li>
<li><b>En grappe.</b> En los músculos intraoculares, los músculos intrínsecos de la laringe y algunos músculos faciales, los terminales de neuronas Aγ más lentas se reparten por la superficie. [[K3 s. 182]] Para que haya contracción, la onda de estímulo debe propagarse a todos los terminales. [[K3 s. 182]]</li></ul>
<p>En los hombros de los numerosos pliegues de la membrana postsináptica se agrupan los receptores nicotínicos de acetilcolina (ACh). [[K3 s. 182]] La acetilcolinesterasa (AChE), que hidroliza la ACh, se encuentra en las hendiduras. [[K3 s. 182–183]]</p>
</section>
<section class="wrap blk ders-sec" id="a12a-iletim">
<h2>De un impulso nervioso a la contracción</h2>
<p class="intro">El Ca²⁺ que entra en el terminal nervioso provoca la liberación de ACh, y el Ca²⁺ liberado del retículo sarcoplásmico en la fibra muscular inicia la contracción. [[K3 s. 182–183]]</p>
<div class="viz"><div class="viz-head"><h3>De la vesícula al canal de la membrana muscular</h3></div><div data-viz="a12a_dongu"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Los puntos representan la ACh en las vesículas y en la hendidura sináptica. Corte esquemático. [[K3 s. 182–183]]</p></div>
<div class="cols"><div class="card"><h3>Síntesis y almacenamiento</h3><p>En el axoplasma se sintetiza ACh a partir de acetil-coenzima A y colina, y se transporta a pequeñas vesículas sinápticas. [[K3 s. 182]] La colina procede tanto de la dieta como de la ACh degradada. [[K3 s. 182]]</p><p>Un potencial de acción vacía el contenido de unas 200 vesículas, y cada vesícula contiene unas 10 000 moléculas de ACh. [[K3 s. 182]]</p></div>
<div class="card"><h3>Receptor y canal</h3><p>El receptor nicotínico del adulto es una proteína integral de membrana de 250 000 Da con cinco subunidades (2α, β, ε, δ). [[K3 s. 182]] Cada una de las dos subunidades α pesa 40 000 Da, y la unión de la primera molécula de ACh aumenta la afinidad de la segunda subunidad α por la ACh. [[K3 s. 182]]</p><p>El grupo de la ACh y de todos los bloqueantes neuromusculares que es atraído hacia la subunidad α es el nitrógeno cuaternario [−N⁺(CH₃)₃]. [[K3 s. 182–183]]</p></div></div>
<p><b>De la corriente del receptor al potencial de acción.</b> Cuando la ACh se une a las dos subunidades α, se abre el canal central. [[K3 s. 182]] Los potenciales de placa motora en miniatura, producidos por el paso de Na⁺, K⁺ y Ca²⁺, se suman. [[K3 s. 183]] Al alcanzar el umbral se abren los canales de Na⁺ dependientes de voltaje, y la rápida despolarización origina el potencial de acción que se propaga por la superficie muscular. [[K3 s. 183]]</p>
<p><b>Fin de la transmisión.</b> El sitio aniónico de la AChE se une al amonio cuaternario positivo de la ACh y el sitio esterático, al grupo éster. [[K3 s. 183]] Cuando se separa la colina, la enzima queda acetilada y se hidroliza rápidamente, liberando ácido acético. [[K3 s. 183]]</p>
</section>
<section class="wrap blk ders-sec" id="a12a-uyari">
<h2>Aplique el estímulo y lea la respuesta muscular</h2>
<p class="intro">Cinco patrones básicos de estimulación permiten valorar el bloqueo observando cómo se contrae el músculo tras estimular el nervio motor. [[K3 s. 184]]</p>
<div class="viz"><div class="viz-head"><h3>La misma serie de estímulos, distinto bloqueo</h3></div><div data-viz="a12a_sonme"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Registros esquemáticos con la misma escala de fuerza. [[K3 s. 184–186]]</p></div>
<div class="tbl-wrap"><table class="tbl"><caption>Comparación de la respuesta muscular en el bloqueo parcial</caption>
<thead><tr><th scope="col">Estímulo</th><th scope="col">Bloqueo despolarizante</th><th scope="col">Bloqueo no despolarizante</th></tr></thead>
<tbody><tr><th scope="row">Tren de cuatro</th><td>Las cuatro sacudidas disminuyen de amplitud, pero siguen teniendo la misma altura entre sí. [[K3 s. 184]]</td><td>Las sacudidas sucesivas disminuyen y T4 es menor que la primera respuesta. [[K3 s. 184]] [[K3 s. 186]]</td></tr>
<tr><th scope="row">Tétanos</th><td>La fuerza disminuye y se mantiene en el mismo nivel durante el estímulo. [[K3 s. 185]]</td><td>A pesar del estímulo sostenido, la fuerza de contracción disminuye progresivamente. [[K3 s. 185]]</td></tr>
<tr><th scope="row">Tras el tétanos</th><td>No se observa potenciación en las sacudidas siguientes. [[K3 s. 184–185]]</td><td>Las respuestas del tren de cuatro repetido se potencian de forma transitoria. [[K3 s. 184–185]]</td></tr></tbody></table></div>
<p><b>Preparación.</b> Para despolarizar todas las fibras nerviosas se utiliza una corriente supramáxima de 60–80 mA y estímulos de 0,1 ms. [[K3 s. 184]] Coloque el electrodo negativo directamente sobre el nervio y el positivo en un lugar donde no afecte al músculo. [[K3 s. 184]]</p>
<div class="cols"><div class="card"><h3>Sacudida simple</h3><p>En el método más sencillo, la altura de la sacudida se compara con el valor previo al bloqueo. [[K3 s. 184]] Ambos tipos de bloqueo parcial, despolarizante y no despolarizante, reducen la respuesta, pero la altura se mantiene hasta que la ocupación de receptores alcanza el 75%. [[K3 s. 184]] Este margen de seguridad se debe a que bastan pocos receptores para generar el potencial de placa motora total que inicia el potencial de acción muscular. [[K3 s. 184]]</p></div>
<div class="card"><h3>Tétanos</h3><p>Cuando la frecuencia supera los 30 Hz, las sacudidas se fusionan y la contracción se vuelve sostenida. [[K3 s. 185]] Como no hace falta vencer de nuevo la resistencia elástica del músculo en cada sacudida, la respuesta puede ser más fuerte que la de una sacudida simple. [[K3 s. 185]] La mayoría de los aparatos administran estímulos de 0,1 ms a 50 Hz para lograr la máxima sensibilidad. [[K3 s. 185]]</p></div></div>
<p>La retroalimentación positiva de los receptores presinápticos de ACh mantiene la movilización y la liberación de ACh en la actividad intensa. [[K3 s. 183]] [[K3 s. 185]] El bloqueo de estos receptores por los relajantes no despolarizantes podría explicar el decremento. [[K3 s. 183]]</p>
<h3>Si no hay respuesta al estímulo único ni al TOF</h3>
<ul><li><b>Potenciación postetánica.</b> La potenciación de las sacudidas tras el tétanos puede deberse a un aumento de la síntesis y la movilización de ACh y/o a un incremento de Ca²⁺ en el terminal nervioso. [[K3 s. 185]]</li>
<li><b>Recuento postetánico.</b> Comience a estimular a 1 Hz 3 s después del tétanos y cuente las sacudidas. [[K3 s. 185]] A menor número, más profundo es el bloqueo. [[K3 s. 185]] El recuento es más útil cuando la ocupación de receptores supera el 95% y no se obtiene respuesta al estímulo único ni al tren de cuatro. [[K3 s. 185]]</li>
<li><b>Momento.</b> El efecto del tétanos puede durar hasta 6 min, y las mediciones posteriores con estímulo único o con TOF pueden hacer que el bloqueo parezca más superficial de lo que es. [[K3 s. 185]]</li></ul>
</section>
<section class="wrap blk ders-sec" id="a12a-tof">
<h2>Altura y recuento en el tren de cuatro</h2>
<p class="intro">En el tren de cuatro (TOF) se administran cuatro estímulos de 0,1 ms a una frecuencia de 2 Hz, y no es necesario conocer la altura basal de la sacudida. [[K3 s. 186]]</p>
<div class="viz"><div class="viz-head"><h3>A medida que se profundiza el bloqueo no despolarizante</h3></div><div data-viz="a12a_tof"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Alturas esquemáticas/cualitativas. La línea discontinua es la altura de la sacudida previa al bloqueo. [[K3 s. 186]]</p></div>
<ul><li><b>Relación.</b> Divida la altura de la cuarta sacudida entre la de la primera (T4/T1). [[K3 s. 186]] En la práctica, es difícil valorar la relación. [[K3 s. 186]]</li>
<li><b>Recuento.</b> El número de sacudidas observadas informa sobre el bloqueo no despolarizante profundo. [[K3 s. 186]]</li></ul>
<p><b>¿A partir de qué grado de ocupación de los receptores empieza el decremento?</b> Cuando la ocupación de receptores supera el 70%, T4 empieza a disminuir. [[K3 s. 186]] Cuando T4 ha perdido una cuarta parte de su altura, T1 también empieza a disminuir y la ocupación ha alcanzado el 75–80%. [[K3 s. 186]]</p>
<p><b>¿Cuándo desaparece la respuesta?</b> Cuando T1 desciende a aproximadamente una cuarta parte del valor inicial, T4 desaparece y la ocupación de receptores supera el 90%. [[K3 s. 186]] Con una ocupación del 95%, solo se distingue la respuesta al primer estímulo. [[K3 s. 186]]</p>
<h3>Estimulación en doble ráfaga (DBS)</h3>
<p>Entre las dos ráfagas hay 0,75 s. [[K3 s. 186]] En cada ráfaga se administran tres estímulos separados por 20 ms (50 Hz) y cada estímulo dura 0,2 ms. [[K3 s. 186]]</p>
<p>El objetivo es facilitar la detección manual de un bloqueo residual leve. [[K3 s. 186]] El libro interpreta la igualdad de las dos respuestas como ausencia de bloqueo residual clínicamente significativo, y señala que en la medición mecánica la DBS no es más sensible que el TOF. [[K3 s. 186]]</p>
<div class="note plain"><b>Nota del Atlas.</b> El libro interpreta la igualdad de las dos respuestas de la DBS como ausencia de bloqueo residual significativo. En realidad, dos respuestas que se perciben iguales al tacto no permiten descartar con seguridad un bloqueo residual.</div>
</section>
<section class="wrap blk ders-sec" id="a12a-p1"><h2>Part I · MTF</h2><p>Valore cada enunciado como verdadero o falso.</p>
<div data-viz="mtf" data-q="far12a-1"></div><div data-viz="mtf" data-q="far12a-2"></div><div data-viz="mtf" data-q="far12a-3"></div></section>
<section class="wrap blk ders-sec" id="a12a-p2"><h2>Part II · SOE 2 (farmacología)</h2>
<div class="card soe-soru"><h3>Pregunta inicial</h3><p>En un bloqueo parcial, la sacudida simple ha disminuido. ¿Qué compararía para distinguir los dos tipos de bloqueo? Si el bloqueo se profundiza y desaparece la respuesta TOF, ¿cómo procedería?</p></div>
<ol class="iskelet">
<li>Para interpretar la sacudida simple hay que conocer su altura basal, y ambos tipos de bloqueo reducen la sacudida. [[K3 s. 184]]</li>
<li>En el bloqueo despolarizante parcial, las cuatro respuestas disminuyen por igual y la relación T4/T1 sigue siendo 1. [[K3 s. 184]] [[K3 s. 186]] La respuesta tetánica no presenta decremento y no hay potenciación postetánica. [[K3 s. 185]]</li>
<li>En el bloqueo no despolarizante parcial hay decremento en el TOF y en la respuesta tetánica. [[K3 s. 184–186]] El bloqueo de la retroalimentación presináptica limita la movilización de ACh. [[K3 s. 185]]</li>
<li>El recuento TOF permite valorar el bloqueo no despolarizante profundo y, con una ocupación de receptores del 95%, solo queda T1. [[K3 s. 186]]</li>
<li>Si no hay respuesta TOF, cuente las respuestas obtenidas a 1 Hz 3 s después del tétanos. [[K3 s. 185]] Menos sacudidas indican un bloqueo más profundo, y el tétanos puede afectar a las mediciones posteriores hasta 6 min. [[K3 s. 185]]</li></ol>
<p class="note"><b>Dibuje.</b> Dibuje una junto a otra las respuestas al TOF, al estímulo tetánico y al TOF posterior al tétanos en la situación de control y en ambos tipos de bloqueo parcial. [[K3 s. 184–185]]</p>
<p><b>Posibles preguntas adicionales</b> ¿Por qué tarda en disminuir la altura de la primera sacudida? ¿Cómo se agrupan los estímulos en la DBS? ¿A qué grupos de la ACh se une la AChE?</p></section>
<section class="wrap blk ders-sec" id="a12a-ozet"><h2>Resumen</h2><ul class="ozet">
<li>La entrada de Ca²⁺ en el terminal nervioso desencadena el vaciado de las vesículas cargadas de ACh. [[K3 s. 182]]</li>
<li>Al superarse el umbral en la placa motora se abren los canales de Na⁺ dependientes de voltaje y el estímulo se propaga por la superficie muscular. [[K3 s. 183]]</li>
<li>La sacudida simple disminuye tanto en el bloqueo despolarizante como en el no despolarizante. [[K3 s. 184]]</li>
<li>En el bloqueo no despolarizante parcial, T4 es menor que T1. [[K3 s. 186]]</li>
<li>Si desaparecen las respuestas al estímulo único y al TOF, el recuento postetánico ayuda a valorar el bloqueo profundo. [[K3 s. 185]]</li></ul>
<div data-viz="tamam" data-modul="farmakoloji" data-bolum="12a"></div>
<nav class="ders-gec" aria-label="Entre lecciones"><a href="#/dersler/farmakoloji/11b">← 11b · Anestésicos locales individuales</a><a href="#/dersler/farmakoloji/12b">Siguiente: 12b · Relajantes musculares despolarizantes →</a></nav>
</section>`
};
