VERI.sorular = VERI.sorular || {};
VERI.sorular['an01f-1'] = {
  no: 1, kok: 'Inserciones y vías de paso', kagit: 'Paper A · Anatomía', kaynak: '[[K5 s. 72–74]]',
  onermeler: [
    { t: 'El pilar izquierdo se inserta hasta el cuerpo de la tercera vértebra lumbar.', d: false, n: 'El pilar izquierdo nace de los cuerpos de L1 y L2. [[K5 s. 72]]' },
    { t: 'El ligamento arqueado mediano une los dos pilares.', d: true, n: 'Este arco fibroso se extiende entre los pilares. [[K5 s. 72]]' },
    { t: 'El tronco simpático pasa por detrás del ligamento arqueado lateral.', d: false, n: 'El tronco simpático pasa por detrás del ligamento arqueado medial. [[K5 s. 74]]' },
    { t: 'Los nervios vagos acompañan al esófago a nivel de T10.', d: true, n: 'Por este orificio pasan además las ramas esofágicas de los vasos gástricos izquierdos. [[K5 s. 74]]' },
    { t: 'La vena ácigos atraviesa el pilar izquierdo.', d: false, n: 'La vena hemiácigos pasa por el pilar izquierdo, mientras que la vena ácigos acompaña a la aorta a nivel de T12. [[K5 s. 74]]' },
  ],
};
VERI.sorular['an01f-2'] = {
  no: 2, kok: 'Nervio frénico y movimiento de las cúpulas', kagit: 'Paper A · Anatomía', kaynak: '[[K5 s. 74–75]]',
  onermeler: [
    { t: 'El nervio frénico transporta fibras propioceptivas del centro del diafragma.', d: true, n: 'La propiocepción del centro se transmite por el nervio frénico. [[K5 s. 75]]' },
    { t: 'El nervio frénico izquierdo envía sus ramas terminales a la cara torácica del músculo.', d: false, n: 'Las fibras terminales de ambos nervios frénicos llegan al músculo por su cara abdominal. [[K5 s. 75]]' },
    { t: 'En decúbito lateral, el movimiento de la cúpula superior se reduce relativamente.', d: true, n: 'La cúpula que queda arriba se sitúa más baja y se mueve menos. [[K5 s. 75]]' },
    { t: 'En la inspiración, las cúpulas se desplazan más que el centro tendinoso.', d: true, n: 'El descenso es más marcado en las cúpulas. [[K5 s. 75]]' },
    { t: 'En la espiración forzada, la contracción de los músculos abdominales empuja el diafragma hacia abajo.', d: false, n: 'El aumento de la presión intraabdominal empuja hacia arriba el diafragma relajado. [[K5 s. 75]]' },
  ],
};
VERI.sorular['an01f-3'] = {
  no: 3, kok: 'Unión, desarrollo y hernias', kagit: 'Paper A · Anatomía', kaynak: '[[K5 s. 76–78]]',
  onermeler: [
    { t: 'La hernia de Morgagni se desarrolla a través del canal pleuroperitoneal posterior.', d: false, n: 'Este canal es el lugar de la hernia de Bochdalek. [[K5 s. 78]]' },
    { t: 'El centro tendinoso se desarrolla a partir del septo transverso.', d: true, n: 'El precursor que se convierte en el centro tendinoso es el septo transverso. [[K5 s. 76]]' },
    { t: 'En la operación de Heller, la sección del músculo esofágico elimina la zona de alta presión del esófago inferior.', d: true, n: 'Esta observación respalda la relación del esfínter fisiológico con el músculo. [[K5 s. 76]]' },
    { t: 'En la hernia paraesofágica, el cardias permanece en su lugar habitual.', d: true, n: 'Mientras el fundus asciende, la unión cardioesofágica se conserva. [[K5 s. 78]]' },
    { t: 'Si el esfínter fisiológico es competente, puede no haber regurgitación en la hernia por deslizamiento.', d: true, n: 'La cincha crural contribuye al cierre, pero un esfínter fisiológico competente puede impedir el reflujo. [[K5 s. 76]]' },
  ],
};

const AN01F_NAV = [
  ['kas', 'Inserciones'], ['gecit', 'Orificios'], ['solunum', 'Movimiento respiratorio'], ['frenik', 'Nervio frénico'], ['kardiya', 'Cardias'],
  ['herni', 'Desarrollo y hernias'], ['p1', 'Part I'], ['p2', 'Part II'], ['ozet', 'Resumen'],
];
SAYFALAR['dersler/anatomi/01f'] = {
  grup: 'dersler', eyebrow: 'Anatomía · Capítulo 1 · Lección 01f', baslik: 'Diafragma',
  lede: 'Este amplio tabique muscular que separa el tórax del abdomen es una de las características distintivas de los mamíferos. [[K5 s. 72]]',
  html: `
<nav class="wrap ders-nav" aria-label="En esta lección">${AN01F_NAV.map(([id, ad], i) => `<button type="button" data-scroll="an01f-${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>
<section class="wrap blk ders-sec" id="an01f-kas">
  <h2>Centro tendinoso e inserciones</h2>
  <p class="intro">Las fibras musculares periféricas convergen en el centro tendinoso en forma de trébol, cuyos resistentes haces se entrelazan. [[K5 s. 72]]</p>
  <div class="viz"><div class="viz-head"><h3>Vista inferior · cara abdominal</h3></div><div data-viz="an01f_kubbeler"></div><p class="viz-cap" aria-live="polite"></p></div>
  <p>El centro tendinoso se une por arriba al pericardio fibroso y a su alrededor se sitúa la porción muscular del diafragma. [[K5 s. 72]]</p>
  <dl class="an01f-cift">
    <dt>Detrás · pilares</dt><dd>El pilar derecho, mayor, nace de los cuerpos vertebrales L1–L3, y el izquierdo, de L1–L2. [[K5 s. 72]]</dd>
    <dt>Detrás · tres ligamentos</dt><dd>El ligamento arqueado mediano une los dos pilares mediante un arco fibroso. [[K5 s. 72]] El ligamento arqueado medial es la fascia engrosada sobre el psoas mayor. [[K5 s. 72–73]] El ligamento arqueado lateral se forma por condensación de la fascia del cuadrado lumbar y termina lateralmente cerca del extremo de la 12.ª costilla. [[K5 s. 72]]</dd>
    <dt>A los lados · reborde costal</dt><dd>Las fibras musculares nacen de los extremos de los seis últimos cartílagos costales. [[K5 s. 72]]</dd>
    <dt>Delante · xifoides</dt><dd>La cara posterior del xifoides da origen a dos haces musculares. [[K5 s. 72]]</dd>
  </dl>
</section>
<section class="wrap blk ders-sec" id="an01f-gecit">
  <h2>¿Qué estructura pasa por dónde?</h2>
  <p class="intro">Siga los tres orificios principales del diafragma, de arriba abajo: vena cava inferior, esófago y aorta. [[K5 s. 72–74]]</p>
  <div class="viz"><div class="viz-head"><h3>Seleccione el nivel y localice las estructuras que lo acompañan</h3></div><div data-viz="an01f_gecit"></div><p class="viz-cap" aria-live="polite"></p></div>
  <p>El hiato esofágico suele estar rodeado, a modo de cincha, por fibras musculares procedentes del pilar derecho. [[K5 s. 74]] No es raro que el pilar izquierdo participe en la cincha; a veces la forma por completo. [[K5 s. 74]]</p>
  <h3>Otras vías de paso</h3>
  <dl class="an01f-cift">
    <dt>Por detrás del ligamento arqueado medial</dt><dd>Por aquí pasa el tronco simpático. [[K5 s. 74]]</dd>
    <dt>Dentro de los pilares</dt><dd>Los nervios esplácnicos derecho e izquierdo atraviesan los pilares, y la vena hemiácigos drena pasando por el pilar izquierdo. [[K5 s. 73–74]]</dd>
    <dt>Entre las fibras xifoideas y las costales</dt><dd>Los vasos epigástricos superiores llegan a la hoja posterior de la vaina del recto del abdomen por este intersticio. [[K5 s. 74]]</dd>
    <dt>Entre los haces musculares costales</dt><dd>Los nervios y vasos intercostales inferiores entran en la pared abdominal anterior por donde se entrelazan las fibras del diafragma y del transverso del abdomen. [[K5 s. 74]]</dd>
    <dt>Vías linfáticas</dt><dd>Los linfáticos de los tejidos retroperitoneales atraviesan el diafragma y alcanzan el mediastino. [[K5 s. 74]]</dd>
  </dl>
  <p>Al examinar las relaciones desde la cara abdominal, también se ve el nervio iliohipogástrico en la pared abdominal posterior. [[K5 s. 73]]</p>
</section>
<section class="wrap blk ders-sec" id="an01f-solunum">
  <h2>Movimiento del diafragma en la respiración</h2>
  <p class="intro">El rango de movimiento del diafragma es de 1,5 cm en la respiración tranquila y de 7–13 cm en la respiración profunda. [[K5 s. 75]]</p>
  <div class="viz"><div class="viz-head"><h3>Dirección del movimiento de las cúpulas</h3></div><div data-viz="an01f_hareket"></div><p class="viz-cap" aria-live="polite"></p></div>
  <h3>Posición de la cúpula a pie de cama</h3>
  <ul class="ozet">
    <li>El vértice de la cúpula asciende en la línea medioclavicular hasta la altura de la 5.ª costilla, unos 2,5 cm por debajo del pezón. [[K5 s. 75]] El hemidiafragma derecho está algo más alto que el izquierdo. [[K5 s. 75]] En posición horizontal, ambas cúpulas se elevan un poco. [[K5 s. 75]] En decúbito lateral, la cúpula superior queda más baja y su movimiento se reduce relativamente. [[K5 s. 75]]</li>
    <li>El embarazo avanzado, la ascitis marcada, la obesidad, el neumoperitoneo y los tumores abdominales grandes elevan el diafragma y limitan en cierta medida la respiración. [[K5 s. 75]]</li>
    <li>Se calcula que el diafragma aporta aproximadamente el 60–75% del volumen corriente y que en algunas personas puede ser el único músculo activo de la inspiración tranquila. [[K5 s. 75]]</li>
    <li>Si los pulmones son relativamente normales, la parálisis diafragmática completa por interrupción de ambos nervios frénicos puede causar muy poca dificultad respiratoria. [[K5 s. 75]]</li>
  </ul>
  <p>El diafragma ayuda además a aumentar la presión intraabdominal durante la defecación, la micción, el vómito y el parto. [[K5 s. 75]]</p>
</section>
<section class="wrap blk ders-sec" id="an01f-frenik">
  <h2>Nervio frénico</h2>
  <p class="intro">El estímulo motor del músculo procede del nervio frénico (C3–C5); los pilares reciben una pequeña contribución de T11 y T12. [[K5 s. 74–75]]</p>
  <div class="viz"><div class="viz-head"><h3>Vías de paso de los dos nervios frénicos</h3></div><div data-viz="an01f_frenik"></div><p class="viz-cap" aria-live="polite"></p></div>
  <p>El nervio frénico transmite la propiocepción del centro, y los nervios torácicos inferiores recogen la sensibilidad del músculo periférico. [[K5 s. 75]] Si se secciona el nervio frénico, el hemidiafragma del mismo lado sufre una atrofia completa. [[K5 s. 75]]</p>
</section>
<section class="wrap blk ders-sec" id="an01f-kardiya">
  <h2>¿Qué mantiene cerrado el cardias?</h2>
  <p class="intro">La unión cardioesofágica permite el paso de alimentos y líquidos al estómago, limita el reflujo incluso en posición invertida y puede relajarse para el eructo o el vómito. [[K5 s. 75–76]]</p>
  <div class="viz"><div class="viz-head"><h3>Del esófago al fundus · unión normal</h3></div><div data-viz="an01f_kardiya"></div><p class="viz-cap" aria-live="polite"></p></div>
  <p>El mecanismo exacto del cierre es incierto; se piensa que actúan conjuntamente cinco elementos. [[K5 s. 76]]</p>
  <ol class="iskelet">
    <li><b>Esfínter fisiológico.</b> En la disección no puede demostrarse un esfínter anatómico independiente, pero en el esófago inferior existe una zona de alta presión. [[K5 s. 76]] En la operación de Heller para la acalasia, al seccionar el músculo esofágico esta zona desaparece. [[K5 s. 76]]</li>
    <li><b>Mucosa.</b> Los pliegues del cardias actúan como un tapón que se asienta dentro del anillo muscular. [[K5 s. 76]]</li>
    <li><b>Ángulo.</b> La entrada oblicua del esófago en el estómago puede crear un efecto valvular. [[K5 s. 76]]</li>
    <li><b>Cincha crural.</b> Mantiene el cardias por debajo del diafragma y parece pinzar el esófago inferior en la inspiración completa. [[K5 s. 76]]</li>
    <li><b>Presión intraabdominal.</b> La presión positiva tiende a aproximar las paredes de la porción intraabdominal del esófago. [[K5 s. 76]]</li>
  </ol>
  <p>En la inspiración completa, la presión intratorácica es la más baja y la intraabdominal la más alta, lo que facilita el ascenso del líquido. [[K5 s. 76]] En la inspiración forzada, el cierre puede mantenerse pese a una diferencia de presión de unos 80 mmHg entre el estómago y el esófago. [[K5 s. 76]]</p>
  <p>El diafragma es una parte importante, pero no indispensable, de este mecanismo: si el esfínter fisiológico es competente, puede no haber regurgitación en la hernia por deslizamiento. [[K5 s. 76]] Aunque el hiato parezca normal, puede producirse una regurgitación libre, probablemente por un defecto del esfínter fisiológico. [[K5 s. 76]]</p>
</section>
<section class="wrap blk ders-sec" id="an01f-herni">
  <h2>Desarrollo y hernias</h2>
  <p class="intro">Distinga los defectos congénitos por su localización, y las hernias de hiato adquiridas por la porción gástrica que asciende. [[K5 s. 77–78]]</p>
  <div class="viz"><div class="viz-head"><h3>¿Dónde está la unión en la hernia de hiato?</h3></div><div data-viz="an01f_herni"></div><p class="viz-cap" aria-live="polite"></p></div>
  <h3>Cuatro aportes embrionarios</h3>
  <ul class="ozet">
    <li>El septo transverso, que se desarrolla a partir del mesodermo situado por delante del extremo cefálico, forma el centro tendinoso. [[K5 s. 76]] Al plegarse la cabeza, se desplaza en sentido ventral y caudal y se sitúa en la parte anterior del diafragma. [[K5 s. 76]]</li>
    <li>El mesenterio dorsal del esófago, el borde periférico procedente de la pared corporal y las dos membranas pleuroperitoneales son los otros aportes. [[K5 s. 76–77]] Las membranas cierran las comunicaciones primitivas entre las cavidades pleural y peritoneal. [[K5 s. 76]]</li>
    <li>En un corte del embrión, la médula espinal, la vértebra y la costilla sirven de referencias posteriores y la aorta, el esófago y la vena cava inferior, de referencias internas. [[K5 s. 77]]</li>
    <li>Durante la migración, los miotomas cervicales contribuyen a la formación del músculo y los nervios cervicales contribuyen a la inervación. [[K5 s. 76]] Así se explica el largo trayecto del nervio frénico desde el cuello hasta el diafragma. [[K5 s. 76–78]]</li>
  </ul>
  <h3>¿Por dónde puede desarrollarse una hernia congénita?</h3>
  <dl class="an01f-cift">
    <dt>Agujero de Morgagni</dt><dd>Delante, entre las inserciones xifoidea y costal. [[K5 s. 78]]</dd>
    <dt>Agujero de Bochdalek</dt><dd>Detrás, en la región del canal pleuroperitoneal. [[K5 s. 78]]</dd>
    <dt>Centro tendinoso</dt><dd>El tendón puede faltar por completo; una hernia en esta zona es a veces de origen traumático. [[K5 s. 78]]</dd>
    <dt>Hiato esofágico</dt><dd>El orificio puede ser amplio desde el nacimiento. [[K5 s. 78]]</dd>
  </dl>
  <p>En los cortes que muestran las hernias por deslizamiento y paraesofágicas también puede verse el peritoneo. [[K5 s. 77]]</p>
  <p>Pese a su desarrollo complejo, las anomalías congénitas del diafragma son poco frecuentes. [[K5 s. 78]] Las hernias de hiato adquiridas son mucho más comunes y suelen aparecer en la mediana edad, cuando el hiato se debilita y se ensancha. [[K5 s. 78]]</p>
</section>
<section class="wrap blk ders-sec" id="an01f-p1">
  <h2>Part I · Verdadero/falso múltiple</h2>
  <div class="viz"><div data-viz="mtf" data-q="an01f-1"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="an01f-2"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="an01f-3"></div></div>
</section>
<section class="wrap blk ders-sec" id="an01f-p2">
  <h2>Part II · SOE 1 · Anatomía aplicada</h2>
  <div class="card soe-soru"><span class="tag basic">Pregunta inicial</span><p>En un paciente con hernia de hiato, ¿cómo describiría qué parte del estómago pasa al tórax? Empiece su respuesta por el soporte muscular del hiato normal.</p></div>
  <h3>Esquema de respuesta</h3><ol class="iskelet">
    <li>Por el hiato a nivel de T10 pasan el esófago, los vagos y las ramas esofágicas de los vasos gástricos izquierdos. [[K5 s. 74]]</li>
    <li>La cincha, formada por lo general por el pilar derecho, mantiene la unión por debajo del diafragma y puede contribuir a su cierre. [[K5 s. 74]] [[K5 s. 76]]</li>
    <li>En el tipo por deslizamiento ascienden juntas la porción inferior del esófago y la superior del estómago, y el ángulo esofagogástrico se aplana. [[K5 s. 76]] [[K5 s. 78]]</li>
    <li>En el tipo paraesofágico, el cardias conserva su posición mientras el fundus pasa al tórax por delante del esófago. [[K5 s. 78]]</li>
  </ol>
  <div class="cols"><div class="note"><b>Dibuje.</b> Dibuje dos hiatos y sitúe en cada uno el esófago, el cardias y el fundus. Señale la porción que asciende en el tipo por deslizamiento y en el paraesofágico. [[K5 s. 77–78]]</div>
  <div class="note plain"><b>Preguntas adicionales.</b> ¿De qué vértebras nacen los pilares derecho e izquierdo? ¿Dónde atraviesan el diafragma los nervios frénicos derecho e izquierdo? ¿Cómo distingue los defectos de Morgagni y de Bochdalek?</div></div>
</section>
<section class="wrap blk ders-sec" id="an01f-ozet">
  <h2>Resumen</h2><ul class="ozet">
    <li>El pilar derecho nace de L1–L3 y el izquierdo, de L1–L2. [[K5 s. 72]]</li>
    <li>La vena cava inferior pasa a nivel de T8, el esófago a T10 y la aorta a T12. [[K5 s. 72–74]]</li>
    <li>Los nervios frénicos proceden de C3–C5 y se distribuyen en el músculo por su cara abdominal. [[K5 s. 74–75]]</li>
    <li>En el tipo por deslizamiento la unión se desplaza; en el paraesofágico la unión permanece en su sitio mientras el fundus asciende. [[K5 s. 78]]</li>
  </ul>
  <div data-viz="tamam" data-modul="anatomi" data-bolum="01f"></div>
  <nav class="ders-gec" aria-label="Entre lecciones"><a href="#/dersler/anatomi/01e">← Mediastino y pulmones</a><a href="#/dersler/anatomi/02a">Siguiente: Pericardio y corazón →</a></nav>
</section>`,
};
