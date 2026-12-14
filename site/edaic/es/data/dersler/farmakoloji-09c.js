VERI.sorular = VERI.sorular || {};
VERI.sorular['far09c-1'] = {
  no: 1, kok: 'Formulación, administración y efectos de la ketamina', kagit: 'Paper A · Farmacología', kaynak: '[[K3 s. 116–117]]',
  onermeler: [
    { t: 'La ketamina R(−) es más potente que la ketamina S(+).', d: false, n: 'El enantiómero S(+) es de dos a tres veces más potente que la forma R(−). [[K3 s. 116]]' },
    { t: 'La dosis intramuscular de inducción con ketamina es de 5–10 mg/kg.', d: true, n: 'Para la inducción se pueden administrar 5–10 mg/kg por vía intramuscular o 1–2 mg/kg por vía intravenosa. [[K3 s. 116]]' },
    { t: 'Los efectos centrales de la ketamina se manifiestan cuando ha transcurrido un tiempo de circulación brazo-cerebro desde la administración intravenosa.', d: false, n: 'Este tiempo es insuficiente para la ketamina: los efectos centrales se hacen evidentes a los 90 segundos. [[K3 s. 117]]' },
    { t: 'La ketamina S(+) reduce la frecuencia de los fenómenos del despertar.', d: false, n: 'Con la forma S(+) disminuye la intensidad de los fenómenos del despertar, pero su frecuencia es similar. [[K3 s. 117]]' },
    { t: 'Con la ketamina, el aumento del tono de los músculos de la mandíbula puede obstruir la vía aérea.', d: true, n: 'Aunque la vía aérea suele permanecer abierta, el aumento del tono de los músculos de la mandíbula puede desencadenar una obstrucción. [[K3 s. 117]]' },
  ],
};
VERI.sorular['far09c-2'] = {
  no: 2, kok: 'Efectos del etomidato sobre la circulación, la corteza suprarrenal y otros sistemas', kagit: 'Paper A · Farmacología', kaynak: '[[K3 s. 118–119]]',
  onermeler: [
    { t: 'Durante la inducción con etomidato, el aporte de oxígeno al miocardio se conserva en gran medida.', d: true, n: 'El aporte de oxígeno, la contractilidad y la presión arterial cambian muy poco. [[K3 s. 118]]' },
    { t: 'El etomidato inhibe la 11β-hidroxilasa.', d: true, n: 'La inhibición de la 11β-hidroxilasa y de la 17α-hidroxilasa suprime la síntesis de esteroides suprarrenales. [[K3 s. 118]]' },
    { t: 'El etomidato aumenta la síntesis de aldosterona.', d: false, n: 'El etomidato reduce tanto la síntesis de aldosterona como la de cortisol. [[K3 s. 118]]' },
    { t: 'Una sola dosis de etomidato puede afectar la función adrenocortical.', d: true, n: 'El efecto de una sola dosis probablemente tiene poca importancia clínica en un paciente sano por lo demás. [[K3 s. 118–119]]' },
    { t: 'El etomidato puede desencadenar una crisis porfírica.', d: true, n: 'La crisis porfírica es uno de los efectos indeseables que puede producir el etomidato. [[K3 s. 119]]' },
  ],
};
VERI.sorular['far09c-3'] = {
  no: 3, kok: 'Distribución y eliminación de la ketamina y el etomidato', kagit: 'Paper A · Farmacología', kaynak: '[[K3 s. 118–119]]',
  onermeler: [
    { t: 'La norketamina es un metabolito inactivo.', d: false, n: 'La norketamina es activa y su potencia equivale al 30% de la de la ketamina. [[K3 s. 118]]' },
    { t: 'El descenso inicial de la concentración plasmática de la ketamina se debe a la distribución.', d: true, n: 'La ketamina se distribuye primero a través de las membranas lipídicas; el descenso lento lo determina el metabolismo hepático. [[K3 s. 118]]' },
    { t: 'El efecto del etomidato termina por su rápida distribución a los tejidos.', d: true, n: 'La distribución pone fin al efecto, mientras que la eliminación se produce por metabolismo hepático y excreción renal. [[K3 s. 119]]' },
    { t: 'Aproximadamente el 75% de la ketamina está unido a proteínas.', d: false, n: 'Aproximadamente el 25% de la ketamina se une a proteínas. [[K3 s. 118]]' },
    { t: 'El etomidato puede inhibir la colinesterasa plasmática.', d: true, n: 'La colinesterasa plasmática, que probablemente interviene en la hidrólisis del etomidato, también puede ser inhibida por este. [[K3 s. 119]]' },
  ],
};

const A09C_NAV = [['ketamin','Ketamina'], ['etomidat','Etomidato'], ['kinetik','Cinética'], ['p1','Part I'], ['p2','Part II'], ['ozet','Resumen']];
SAYFALAR['dersler/farmakoloji/09c'] = {
  grup: 'dersler', eyebrow: 'Farmacología · Parte 2 · Capítulo 9 · Lección 09c', baslik: 'Ketamina y etomidato',
  lede: 'Durante la inducción con ketamina aumentan la frecuencia cardiaca y la presión arterial, mientras que con etomidato la circulación se conserva en gran medida. [[K3 s. 117–118]]',
  html: `
<nav class="wrap ders-nav" aria-label="En esta lección">${A09C_NAV.map(([id,ad], i) => `<button type="button" data-scroll="a09c-${id}"><span>${String(i+1).padStart(2,'0')}</span>${ad}</button>`).join('')}</nav>
<section class="wrap blk ders-sec" id="a09c-ketamin">
  <h2>Ketamina</h2>
  <p class="intro">El efecto directo de la ketamina sobre el corazón y la respuesta circulatoria observada en el paciente van en direcciones opuestas. [[K3 s. 117]]</p>
  <div class="viz"><div class="viz-head"><h3>¿Cómo aumenta la ketamina la frecuencia cardiaca y el gasto cardiaco?</h3></div><div data-viz="a09c_kalp"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Esquemático/cualitativo. [[K3 s. 117]]</p></div>
  <p>Con esta estimulación indirecta aumenta también la demanda de oxígeno del miocardio, pero la ketamina no parece desencadenar arritmias. [[K3 s. 117]]</p>
  <div class="cols">
    <div class="card"><h3>Formulación e isómeros</h3><ul>
      <li>Es un derivado de la fenciclidina. [[K3 s. 116]] Forma una solución ácida en agua (pH 3,5–5,5). [[K3 s. 116]] Sus concentraciones son de 10, 50 y 100 mg/ml. [[K3 s. 116]]</li>
      <li>Se presenta como mezcla racémica o como enantiómero S(+) puro. [[K3 s. 116]] La S(+) es de dos a tres veces más potente que la forma R(−). [[K3 s. 116]]</li>
      <li>In vitro, la S(+) produce menos depresión cardiaca directa que la R(−). [[K3 s. 117]] La ketamina racémica bloquea los canales de potasio sensibles al ATP, que desempeñan un papel fundamental en el precondicionamiento isquémico. [[K3 s. 117]] Como la S(+) no bloquea estos canales, se considera ventajosa en la cardiopatía isquémica. [[K3 s. 117]]</li>
    </ul></div>
    <div class="card"><h3>Vía de administración y finalidad</h3><ul>
      <li><b>Inducción.</b> Intravenosa (IV) 1–2 mg/kg o intramuscular 5–10 mg/kg. [[K3 s. 116]]</li>
      <li><b>Posicionamiento.</b> En pacientes con fracturas se pueden administrar 0,2–0,5 mg/kg por vía IV antes de la anestesia regional. [[K3 s. 116]]</li>
      <li><b>Otras vías.</b> Se han utilizado la vía oral y la rectal para sedación, y la intratecal y la epidural para analgesia. [[K3 s. 116]]</li>
      <li><b>Depresión resistente.</b> El aerosol nasal de S(+) ha obtenido la aprobación de la FDA para esta indicación. [[K3 s. 118]]</li>
    </ul></div>
  </div>
  <h3>Anestesia y recuperación</h3>
  <ul class="ozet">
    <li><b>Disociación.</b> En el EEG se separan la actividad talamocortical y la límbica, y las ondas θ y δ sustituyen al ritmo α. [[K3 s. 117]] La analgesia profunda se acompaña de amnesia. [[K3 s. 117]] Los efectos centrales se manifiestan a los 90 segundos de la dosis IV, un intervalo superior al tiempo de circulación brazo-cerebro. [[K3 s. 117]]</li>
    <li><b>Cerebro y músculo.</b> Aumentan el flujo sanguíneo cerebral, el consumo de oxígeno y la presión intracraneal. [[K3 s. 117]] El tono muscular aumenta y pueden observarse sacudidas en las extremidades. [[K3 s. 117–118]]</li>
    <li><b>Despertar.</b> Pueden aparecer sueños vívidos y desagradables, alucinaciones o delirio. [[K3 s. 117]] El uso simultáneo de una benzodiazepina o de un opioide puede reducirlos. [[K3 s. 117]] Con la S(+) la frecuencia es similar y los síntomas son más leves. [[K3 s. 117]] Estos fenómenos son menos frecuentes en jóvenes, en ancianos y en quienes se recuperan sin que se les moleste. [[K3 s. 117]]</li>
    <li><b>Vía aérea.</b> La frecuencia respiratoria puede aumentar y los reflejos laríngeos pueden conservarse relativamente. [[K3 s. 117]] La vía aérea suele permanecer abierta, pero el aumento del tono de los músculos de la mandíbula puede provocar obstrucción. [[K3 s. 117]] La broncodilatación puede ser útil en el asma. [[K3 s. 117]]</li>
    <li><b>Analgesia.</b> Los efectos secundarios han limitado su uso en el pasado. [[K3 s. 116]] Su uso a dosis bajas junto con otros analgésicos se ha generalizado y puede ser útil sobre todo si hay un componente de dolor crónico. [[K3 s. 116–117]] Con dosis de infusión lo bastante bajas como para evitar los efectos secundarios se puede mantener la analgesia y reducir el consumo de morfina. [[K3 s. 118]]</li>
    <li><b>Aparato digestivo.</b> Las náuseas y los vómitos son más frecuentes que con propofol y tiopental. [[K3 s. 118]] El aumento de la salivación obliga a la premedicación anticolinérgica. [[K3 s. 118]]</li>
    <li><b>Vejiga.</b> El consumo de dosis altas sin receta se ha asociado a cistitis intersticial grave que puede requerir cistectomía. [[K3 s. 118]]</li>
  </ul>
</section>
<section class="wrap blk ders-sec" id="a09c-etomidat">
  <h2>Etomidato</h2>
  <p class="intro">Que el etomidato conserve la circulación supone una ventaja en el paciente en mal estado general, pero la supresión de la síntesis de esteroides probablemente perjudica sobre todo a ese mismo paciente. [[K3 s. 118–119]]</p>
  <div class="viz"><div class="viz-head"><h3>¿Cómo afecta el etomidato a la síntesis de esteroides en la corteza suprarrenal?</h3></div><div data-viz="a09c_adrenal"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Esquemático/cualitativo. [[K3 s. 118–119]]</p></div>
  <p>El libro considera poco probable la inducción con etomidato en procedimientos programados. [[K3 s. 119]]</p>
  <ul class="ozet">
    <li><b>Presentación.</b> El etomidato es un éster derivado del imidazol. [[K3 s. 118]] El pH de la solución al 0,2% es de 4,1. [[K3 s. 118]] El propilenglicol al 35% en volumen aumenta la estabilidad y reduce la irritación en la inyección. [[K3 s. 118]] También existe una formulación lipídica. [[K3 s. 118]]</li>
    <li><b>Inducción.</b> En anestesia general la dosis es de 0,3 mg/kg. [[K3 s. 118]] Los efectos secundarios limitan su uso. [[K3 s. 118]] En la época que recoge el libro se usaba raramente en el Reino Unido y se había retirado en Norteamérica y Australia. [[K3 s. 118]]</li>
    <li><b>Circulación.</b> Entre los anestésicos IV habituales, es el agente que menos afecta a la circulación. [[K3 s. 118]] La resistencia vascular periférica puede disminuir ligeramente, menos que con otros agentes de inducción. [[K3 s. 118]] El aporte de oxígeno al miocardio, la contractilidad y la presión arterial se conservan en gran medida. [[K3 s. 118]]</li>
    <li><b>Efectos indeseables.</b> La hipersensibilidad es menos frecuente y la liberación de histamina es rara. [[K3 s. 118]] El dolor en la inyección, los movimientos excitatorios y las náuseas y los vómitos pueden aparecer hasta en el 25% de los pacientes. [[K3 s. 119]] También puede desencadenar una crisis porfírica. [[K3 s. 119]]</li>
  </ul>
  <div class="note plain"><b>Nota del Atlas.</b> El libro afirma que el etomidato se retiró en Norteamérica; lo correcto es que el etomidato se sigue usando ampliamente en EE. UU., sobre todo en la inducción de secuencia rápida en urgencias.</div>
  <h3>Compare los agentes de inducción</h3>
  <div class="tbl-wrap a09c-tablo"><table class="tbl"><caption>Tendencias típicas de la Tabla 9.3. La flecha doble indica un cambio más marcado y → indica que se conserva en gran medida. [[K3 s. 117]]</caption>
  <thead><tr><th scope="col">Característica</th><th scope="col">Ketamina</th><th scope="col">Etomidato</th><th scope="col">Tiopental</th><th scope="col">Propofol</th></tr></thead><tbody>
  <tr><th scope="row">Presión arterial y gasto cardiaco</th><td data-ilac="Ketamin">↑</td><td data-ilac="Etomidat">→</td><td data-ilac="Tiyopental">↓</td><td data-ilac="Propofol">↓↓</td></tr>
  <tr><th scope="row">Frecuencia cardiaca</th><td data-ilac="Ketamin">↑</td><td data-ilac="Etomidat">→</td><td data-ilac="Tiyopental">↑</td><td data-ilac="Propofol">↓ o →</td></tr>
  <tr><th scope="row">Resistencia vascular sistémica</th><td data-ilac="Ketamin">→</td><td data-ilac="Etomidat">→</td><td data-ilac="Tiyopental">↑ o ↓</td><td data-ilac="Propofol">↓↓</td></tr>
  <tr><th scope="row">Frecuencia respiratoria</th><td data-ilac="Ketamin">↑</td><td data-ilac="Etomidat">↓</td><td data-ilac="Tiyopental">↓</td><td data-ilac="Propofol">↓</td></tr>
  <tr><th scope="row">Presión intracraneal e intraocular</th><td data-ilac="Ketamin">↑</td><td data-ilac="Etomidat">→</td><td data-ilac="Tiyopental">↓</td><td data-ilac="Propofol">↓</td></tr>
  <tr><th scope="row">Dolor en la inyección</th><td data-ilac="Ketamin">No</td><td data-ilac="Etomidat">Sí</td><td data-ilac="Tiyopental">No</td><td data-ilac="Propofol">Sí</td></tr>
  <tr><th scope="row">Náuseas y vómitos</th><td data-ilac="Ketamin">Sí</td><td data-ilac="Etomidat">Sí</td><td data-ilac="Tiyopental">No</td><td data-ilac="Propofol">Pueden ser menos frecuentes</td></tr>
  </tbody></table></div>
</section>
<section class="wrap blk ders-sec" id="a09c-kinetik">
  <h2>Distribución, metabolismo y excreción</h2>
  <p class="intro">La distribución explica el descenso inicial del nivel plasmático de la ketamina y la rápida finalización del efecto del etomidato. [[K3 s. 118–119]]</p>
  <div class="a09c-tablo"><table class="tbl"><caption>El recorrido de los dos fármacos, de la distribución a la excreción</caption>
    <thead><tr><th scope="col">Etapa</th><th scope="col">Ketamina</th><th scope="col">Etomidato</th></tr></thead>
    <tbody><tr><th scope="row">Distribución</th><td data-ilac="Ketamin">El nivel plasmático disminuye de forma biexponencial. La fase rápida refleja la distribución a través de las membranas lipídicas y la fase lenta, el metabolismo hepático. [[K3 s. 118]]</td><td data-ilac="Etomidat">La rápida distribución a los tejidos pone fin al efecto. [[K3 s. 119]]</td></tr>
    <tr><th scope="row">Metabolismo</th><td data-ilac="Ketamin">La desmetilación por el P450 hepático da lugar a norketamina activa. Su potencia equivale al 30% de la de la ketamina. [[K3 s. 118]]</td><td data-ilac="Etomidat">Las esterasas hepáticas inespecíficas y, probablemente, la colinesterasa plasmática hidrolizan el enlace éster. Se forman alcohol etílico y un metabolito ácido carboxílico. El etomidato puede inhibir la colinesterasa plasmática. [[K3 s. 119]]</td></tr>
    <tr><th scope="row">Excreción</th><td data-ilac="Ketamin">Los glucurónidos inactivos formados a partir de la norketamina se eliminan por la orina. [[K3 s. 118]]</td><td data-ilac="Etomidat">La eliminación depende del metabolismo hepático y de la excreción renal. [[K3 s. 119]]</td></tr></tbody>
  </table></div>
  <div class="viz"><div class="viz-head"><h3>¿Qué parte del fármaco se une a proteínas en el plasma?</h3></div><div data-viz="a09c_kinetik"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Cada partícula de fármaco representa una cuarta parte del fármaco total en el plasma. [[K3 s. 118–119]]</p></div>
  <p>Entre los anestésicos IV, el que menos se une a proteínas es la ketamina (aproximadamente el 25%). [[K3 s. 118]] El 75% del etomidato se une a la albúmina. [[K3 s. 119]]</p>
</section>
<section class="wrap blk ders-sec" id="a09c-p1">
  <h2>Part I · Verdadero/Falso múltiple</h2><p>Evalúe cada afirmación de forma independiente.</p>
  <div class="viz"><div data-viz="mtf" data-q="far09c-1"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="far09c-2"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="far09c-3"></div></div>
</section>
<section class="wrap blk ders-sec" id="a09c-p2">
  <h2>Part II · SOE 2 · Farmacología</h2>
  <div class="card soe-soru"><span class="tag basic">Pregunta inicial</span><p><b>Compare la ketamina y el etomidato en cuanto a sus dosis de inducción IV y sus respuestas circulatorias. ¿Por qué el perfil circulatorio del etomidato no basta para decidir en un paciente en mal estado general?</b></p></div>
  <h3>Esquema de respuesta</h3><ol class="iskelet">
    <li>La dosis de inducción IV es de 1–2 mg/kg para la ketamina y de 0,3 mg/kg para el etomidato. [[K3 s. 116]] [[K3 s. 118]]</li>
    <li>Con la ketamina, la estimulación simpática enmascara la leve depresión miocárdica directa y aumentan la frecuencia cardiaca y el gasto cardiaco. [[K3 s. 117]]</li>
    <li>Con el etomidato se conservan en gran medida la presión arterial, la contractilidad miocárdica y el aporte de oxígeno al miocardio. [[K3 s. 118]]</li>
    <li>El etomidato inhibe dos hidroxilasas y reduce la síntesis de cortisol y de aldosterona. [[K3 s. 118]]</li>
    <li>El perjuicio de la supresión de esteroides puede ser más importante en el paciente en mal estado general. [[K3 s. 119]] En pacientes sépticos de cuidados intensivos, la infusión para sedación se ha asociado a un aumento de la mortalidad. [[K3 s. 118]]</li>
  </ol>
  <div class="cols"><div class="note"><b>Dibuje.</b> Dibuje las vías que van de la estimulación simpática al aumento del gasto cardiaco con la ketamina y de la inhibición de las hidroxilasas a la disminución de la síntesis de esteroides con el etomidato. [[K3 s. 117–118]]</div><div class="note plain"><b>Posibles preguntas adicionales.</b> ¿Cómo modifica la ketamina S(+) los fenómenos del despertar? [[K3 s. 117]] ¿Qué proceso pone fin al efecto del etomidato? [[K3 s. 119]]</div></div>
</section>
<section class="wrap blk ders-sec" id="a09c-ozet">
  <h2>Resumen</h2><ul class="ozet">
    <li>La ketamina produce anestesia disociativa, analgesia y amnesia. [[K3 s. 117]]</li>
    <li>Aunque los reflejos laríngeos pueden conservarse, el aumento del tono de los músculos de la mandíbula puede obstruir la vía aérea. [[K3 s. 117]]</li>
    <li>El efecto simpático de la ketamina aumenta la demanda de oxígeno del miocardio. [[K3 s. 117]]</li>
    <li>El etomidato afecta poco a la circulación, pero suprime la síntesis de esteroides suprarrenales. [[K3 s. 118]]</li>
    <li>La ketamina se transforma en norketamina activa. [[K3 s. 118]] El etomidato se metaboliza por hidrólisis del éster. [[K3 s. 119]]</li>
  </ul>
  <div data-viz="tamam" data-modul="farmakoloji" data-bolum="09c"></div>
  <nav class="ders-gec" aria-label="Entre lecciones"><a href="#/dersler/farmakoloji/09b">← 09b · Anestésicos intravenosos: barbitúricos y propofol</a><a href="#/dersler/farmakoloji/09d">Siguiente: 09d · Agentes inhalatorios: CAM, propiedades físicas y cinética →</a></nav>
</section>`,
};
