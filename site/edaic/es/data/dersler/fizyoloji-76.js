/* Fizyoloji Bölüm 76 · Plazma bileşenleri (K1 İngilizce baskı s. 371–372).
   Ders metni, sorular ve bileşen açıklamaları bu atlas için yazılmıştır; kitaptan metin, tablo ya da şekil kopyalanmaz.
   Her olgusal bilgi K1 sayfa işaretiyle İngilizce özgün sayfaya bağlıdır. */
VERI.sorular = VERI.sorular || {};
VERI.sorular['fiz76-1'] = {
  no: 1, kok: 'Sobre los componentes de la sangre y la clasificación de las proteínas plasmáticas:', kagit: 'Paper A · fisiología, Capítulo 76', kaynak: '[[K1 s. 371]]',
  onermeler: [
    { t: 'El plasma constituye aproximadamente el 45% de la sangre.', d: false, n: 'Falso. El plasma es aproximadamente el 55% y los componentes celulares (eritrocitos, leucocitos, plaquetas) aproximadamente el 45%. [[K1 s. 371]]' },
    { t: 'La albúmina constituye aproximadamente el 60% de las proteínas plasmáticas.', d: true, n: 'Verdadero. Las globulinas son aproximadamente el 35% y el fibrinógeno aproximadamente el 4%. [[K1 s. 371]]' },
    { t: 'Todas las proteínas plasmáticas, incluida la γ-globulina, se sintetizan en el hígado.', d: false, n: 'Falso. La principal excepción es la γ-globulina: las células plasmáticas producen la inmunoglobulina, la γ-globulina más importante. [[K1 s. 371]]' },
    { t: 'El fibrinógeno es aproximadamente el 4% de la proteína plasmática total.', d: true, n: 'Verdadero. Es el tercer grupo de la clasificación tradicional. [[K1 s. 371]]' },
    { t: 'La transferrina transporta cobre y la ceruloplasmina transporta hierro.', d: false, n: 'Falso. Es al revés: la transferrina transporta hierro y la ceruloplasmina transporta cobre. [[K1 s. 371]]' },
  ],
};
VERI.sorular['fiz76-2'] = {
  no: 2, kok: 'Sobre las funciones de las proteínas plasmáticas y el efecto oncótico de la albúmina:', kagit: 'Paper A · fisiología, Capítulo 76', kaynak: '[[K1 s. 371]]',
  onermeler: [
    { t: 'La α1-glucoproteína ácida transporta principalmente fármacos ácidos.', d: false, n: 'Falso. La α1-glucoproteína ácida transporta fármacos básicos y de carga neutra; el transportador de los fármacos ácidos (warfarina, AINE) es la albúmina. [[K1 s. 371–372]]' },
    { t: 'La proteína C y la antitrombina III pertenecen, en la clasificación funcional, al grupo de coagulación y anticoagulación.', d: true, n: 'Verdadero. El fibrinógeno también pertenece a este grupo. [[K1 s. 371]]' },
    { t: 'La albúmina es responsable de aproximadamente el 80% de la presión oncótica intravascular.', d: true, n: 'Verdadero. Sin embargo, lo que determina principalmente el edema periférico es el gradiente oncótico entre el espacio intravascular y el intersticio. [[K1 s. 371]]' },
    { t: 'Dos pacientes con la misma concentración sérica de albúmina tienen el mismo grado de edema periférico.', d: false, n: 'Falso. Un paciente con fuga capilar (sepsis grave) presenta edema marcado; un anciano malnutrido con capilares intactos, muy poco. [[K1 s. 371]]' },
    { t: 'Con 67 kDa, la albúmina es normalmente demasiado grande para atravesar las fenestraciones capilares.', d: true, n: 'Verdadero. Cuando hay fuga capilar, esta barrera desaparece y el gradiente oncótico se altera. [[K1 s. 371]]' },
  ],
};
VERI.sorular['fiz76-3'] = {
  no: 3, kok: 'Sobre el transporte por la albúmina y sus efectos sobre el equilibrio ácido–base y el calcio:', kagit: 'Paper A · fisiología, Capítulo 76', kaynak: '[[K1 s. 372]]',
  onermeler: [
    { t: 'La albúmina transporta bilirrubina no conjugada.', d: true, n: 'Verdadero. Las sales biliares, los electrolitos y los ácidos grasos libres también se transportan con la albúmina. [[K1 s. 372]]' },
    { t: 'Al administrar un AINE a un paciente que toma warfarina, se acorta el tiempo de protrombina y disminuye el INR.', d: false, n: 'Falso. El AINE desplaza a la warfarina del sitio de unión común en la albúmina; aumenta la warfarina libre, el TP se prolonga y el INR sube. [[K1 s. 372]]' },
    { t: 'En la hipoalbuminemia aumenta el hiato aniónico.', d: false, n: 'Falso. La albúmina representa la mayor parte de los aniones no medidos; en la hipoalbuminemia el hiato aniónico disminuye. [[K1 s. 372]]' },
    { t: 'La hipoalbuminemia produce una alcalosis metabólica leve.', d: true, n: 'Verdadero. Por eso el enfoque de Stewart tiene en cuenta la concentración de albúmina (Capítulo 70). [[K1 s. 372]]' },
    { t: 'Con su carga negativa, la albúmina se une al Ca²⁺ y así aumenta el Ca²⁺ libre.', d: false, n: 'Falso. El Ca²⁺ unido no queda libre: la albúmina reduce la cantidad de Ca²⁺ libre. [[K1 s. 372]]' },
  ],
};

const D76_NAV = [
  ['d76-kan', 'Componentes de la sangre'], ['d76-sinif', 'Proteínas plasmáticas'], ['d76-onkotik', 'Albúmina y edema'],
  ['d76-tasima', 'Albúmina y fármacos'], ['d76-yuk', 'Carga de la albúmina'],
  ['d76-p1', 'Part I'], ['d76-p2', 'Part II'], ['d76-ozet', 'Resumen'],
];

SAYFALAR['dersler/fizyoloji/76'] = {
  grup: 'dersler', eyebrow: 'Fisiología · Parte 7 · Capítulo 76', baslik: 'Componentes del plasma',
  lede: 'El plasma no es solo un líquido que transporta células: las proteínas que contiene retienen el líquido en el vaso, transportan fármacos e influyen en la coagulación y en el equilibrio ácido–base. La albúmina cumple la mayor parte de estas funciones. [[K1 s. 371–372]]',
  html: `
<nav class="wrap ders-nav" aria-label="En este capítulo">${D76_NAV.map(([id, ad], i) => `<button type="button" data-scroll="${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="d76-kan">
  <h2>Componentes de la sangre</h2>
  <p class="intro">Aproximadamente el 55% de la sangre es plasma y el 45% son células. [[K1 s. 371]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Sangre en el tubo de centrífuga</h3></div>
    <div data-viz="f76_kan"></div>
    <p class="viz-cap" aria-live="polite"><b>Sangre total.</b> Las células están mezcladas en el plasma. Active la centrífuga. [[K1 s. 371]]</p>
    <p class="viz-foot">Tubo esquemático; las capas guardan una proporción de 55% / 45%. La fina capa de leucocitos y plaquetas está incluida en el 45% celular.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>El plasma contiene agua, electrolitos, gases disueltos (O₂, CO₂), proteínas plasmáticas y otras sustancias disueltas (hormonas, glucosa, aminoácidos, proteínas de la coagulación, ácido láctico, urea). La parte celular está formada por eritrocitos, leucocitos y plaquetas. [[K1 s. 371]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d76-sinif">
  <h2>Clasificación de las proteínas plasmáticas</h2>
  <p class="intro">El plasma contiene más de 500 proteínas; se clasifican tradicionalmente en tres grupos o según su función. [[K1 s. 371]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Dos clasificaciones, las mismas proteínas</h3></div>
    <div data-viz="f76_sinif"></div>
    <p class="viz-cap" aria-live="polite"><b>Clasificación tradicional.</b> Albúmina 60%, globulinas 35% (α, β, γ), fibrinógeno 4%. Todas, salvo la γ-globulina, se producen en el hígado. Toque un sector o pase a la clasificación funcional. [[K1 s. 371]]</p>
    <p class="viz-foot">Los porcentajes proceden del libro; suman el 99% y el sector restante no está nombrado.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>La proteína plasmática total es de 60–85 g/L. La γ-globulina más importante es la inmunoglobulina (Ig), que sintetizan las células plasmáticas y no el hígado. [[K1 s. 371]]</p>
    <p>Según la función hay seis grupos: <b>transportadoras</b> (transferrina → hierro, ceruloplasmina → cobre, lipoproteínas → lípidos, globulina transportadora de tiroxina → tiroxina y α1-glucoproteína ácida → fármacos básicos y neutros), <b>inhibidoras de enzimas</b> (α1-antitripsina, inhibidora de proteasas), <b>coagulación y anticoagulación</b> (fibrinógeno, proteína C, antitrombina III), <b>endocrinas</b> (ADH, angiotensina II), <b>inmunológicas</b> (IgG, IgM) y <b>de función mixta</b> (albúmina: transporte y presión oncótica). [[K1 s. 371]]</p>
  </div>
  <div class="note plain" style="margin-top:14px"><b>Nota del Atlas.</b> Las cifras «60–85 g/dL» y «albúmina 20 g/dL» del libro son un error de unidades: lo correcto es 60–85 g/L y 20 g/L (la albúmina normal es de aproximadamente 35–50 g/L). La ADH y la angiotensina II son péptidos pequeños; el hígado produce el angiotensinógeno, la proteína plasmática precursora de la angiotensina II.</div>
</section>

<section class="wrap blk ders-sec" id="d76-onkotik">
  <h2>Albúmina, presión oncótica y edema</h2>
  <p class="intro">La albúmina aporta aproximadamente el 80% de la presión oncótica intravascular; pero el edema no lo determina principalmente el nivel de albúmina, sino el gradiente oncótico entre el espacio intravascular y el intersticio. [[K1 s. 371]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Igual concentración de albúmina, capilares distintos</h3></div>
    <div data-viz="f76_odem"></div>
    <p class="viz-cap" aria-live="polite"><b>Anciano malnutrido.</b> Albúmina de 20 g/L, capilar intacto: la albúmina permanece en el vaso, se mantiene el gradiente y el edema es mínimo. Pase a la sepsis. [[K1 s. 371]]</p>
    <p class="viz-foot">Capilar esquemático; el número de moléculas y el grado de edema son cualitativos. Para la fisiología del edema, Capítulo 36.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>Con un peso de 67 kDa, la albúmina normalmente no atraviesa las fenestraciones capilares. Cuando hay fuga capilar, esta barrera desaparece: el edema de dos pacientes con la misma concentración sérica de albúmina puede ser muy distinto. [[K1 s. 371]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d76-tasima">
  <h2>Transporte por la albúmina e interacción farmacológica</h2>
  <p class="intro">Los sitios de unión orgánicos e inorgánicos de la albúmina transportan tanto sustancias endógenas como fármacos; los fármacos que compiten por un sitio común aumentan mutuamente su fracción libre. [[K1 s. 372]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Cuando se añade un AINE a la warfarina</h3></div>
    <div data-viz="f76_ilac"></div>
    <p class="viz-cap" aria-live="polite"><b>1 · Equilibrio.</b> La mayor parte de la warfarina está unida a la albúmina; solo la fracción libre produce el efecto. Pulse el botón Siguiente. [[K1 s. 372]]</p>
    <p class="viz-foot">Esquemático; el número de moléculas y la longitud de los indicadores son representativos. Las barras muestran la dirección del cambio; no se calcula la proporción de fármaco unido, el tiempo ni el valor del INR.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>La albúmina transporta bilirrubina no conjugada, sales biliares, electrolitos y ácidos grasos libres; y, entre los fármacos, warfarina, digoxina, AINE y tiopental. La mayoría de estos fármacos compiten por el mismo sitio; cuando aumenta la fracción libre, puede aparecer un efecto tóxico. [[K1 s. 372]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d76-yuk">
  <h2>Carga negativa de la albúmina: ácido–base, Ca²⁺ y radicales libres</h2>
  <p class="intro">La albúmina tiene carga negativa; esta carga influye en el hiato aniónico, en el equilibrio ácido–base y en el Ca²⁺ libre. [[K1 s. 372]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>¿Qué cambia cuando baja la albúmina?</h3></div>
    <div data-viz="f76_yuk"></div>
    <p class="viz-cap" aria-live="polite"><b>Albúmina normal.</b> La albúmina representa una parte importante de los aniones no medidos; una parte del Ca²⁺ está unida a ella. Reduzca la albúmina. [[K1 s. 372]]</p>
    <p class="viz-foot">Modelo cualitativo; las columnas de iones son una representación esquemática que conserva el equilibrio de cargas, y no se calculan los cambios de Cl⁻ y HCO₃⁻. En el panel de Ca²⁺ solo cambia la fracción unida; no se predice el nivel de Ca²⁺ libre. El libro no da cifras para el hiato aniónico, el pH ni el Ca²⁺.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>La albúmina contribuye de forma importante al hiato aniónico (los aniones no medidos del plasma); en la hipoalbuminemia el hiato se reduce. La hipoalbuminemia también produce una alcalosis metabólica leve; por eso el método de Stewart tiene en cuenta la albúmina (Capítulo 70). Gracias a su carga negativa, la albúmina también se une a los iones Ca²⁺ y reduce el Ca²⁺ libre. Además, los grupos sulfhidrilo de la albúmina eliminan radicales libres. [[K1 s. 372]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d76-p1">
  <h2>En la Part I</h2>
  <p class="intro">Lo que se pregunta en MTF: proporción plasma/células, porcentajes de proteínas, síntesis extrahepática (Ig), proteínas transportadoras, aporte oncótico del 80%, fuga capilar, fármacos transportados por la albúmina, interacción warfarina–AINE, hiato aniónico, alcalosis y Ca²⁺. Las preguntas siguientes están escritas para este atlas.</p>
  <div class="viz"><div data-viz="mtf" data-q="fiz76-1"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="fiz76-2"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="fiz76-3"></div></div>
</section>

<section class="wrap blk ders-sec" id="d76-p2">
  <h2>En la Part II (SOE 1)</h2>
  <div class="card soe-soru"><span class="tag basic">Pregunta de apertura · ejemplo</span><p style="margin-top:10px;font-size:18px"><b>«Clasifique las proteínas plasmáticas y explique las funciones de la albúmina. ¿Por qué un paciente séptico con albúmina de 20 g/L presenta edema generalizado y qué consecuencias tendría administrarle un AINE para el dolor si toma warfarina?»</b></p><p class="small muted" style="margin-top:6px">Pregunta escrita para este atlas, similar a la apertura de un SOE 1. Tiempo de preparación: 10 minutos.</p></div>
  <h3 style="margin:18px 0 10px">Esquema de respuesta</h3>
  <ol class="iskelet">
    <li><b>Sangre.</b> Plasma 55% (agua, electrolitos, gases, proteínas, otros solutos), células 45%. [[K1 s. 371]]</li>
    <li><b>Clasificación tradicional.</b> Más de 500 proteínas, total de 60–85 g/L; albúmina 60%, globulinas 35% (α, β, γ), fibrinógeno 4%. El hígado produce la mayoría; las células plasmáticas, la Ig. [[K1 s. 371]]</li>
    <li><b>Clasificación funcional.</b> Transporte, inhibición enzimática, coagulación–anticoagulación, endocrina, inmunológica, mixta; un ejemplo de cada una. [[K1 s. 371]]</li>
    <li><b>Presión oncótica.</b> Albúmina 80%; 67 kDa, no atraviesa las fenestraciones. En la sepsis hay fuga capilar y se pierde el gradiente: a igual concentración de albúmina, mucho más edema que en un paciente con capilares intactos. [[K1 s. 371]]</li>
    <li><b>Transporte.</b> Bilirrubina, sales biliares, electrolitos, ácidos grasos libres; warfarina, digoxina, AINE, tiopental. El AINE desplaza a la warfarina: warfarina libre ↑, TP/INR ↑, riesgo de hemorragia. [[K1 s. 372]]</li>
    <li><b>Carga y otras funciones.</b> En la hipoalbuminemia, hiato aniónico ↓, alcalosis metabólica leve (Stewart); la albúmina se une al Ca²⁺; los grupos sulfhidrilo eliminan radicales libres. [[K1 s. 372]]</li>
  </ol>
  <div class="cols" style="margin-top:16px">
    <div class="note"><b>Dibuje.</b> La guía recomienda empezar la respuesta con un diagrama [[S6 s. 11]]. Dibuje un capilar: dentro, círculos de albúmina; en la pared, fenestraciones. A la izquierda, la pared intacta (albúmina dentro, sin edema); a la derecha, espacios abiertos (albúmina fuera, edema). Debajo, añada una barra de albúmina 60% / globulina 35% / fibrinógeno 4%. [[K1 s. 371]]</div>
    <div class="note plain"><b>Posibles preguntas adicionales.</b> ¿Qué proteína no produce el hígado? ¿Qué proteína transporta los fármacos básicos? ¿Por qué la albúmina permanece en el vaso? ¿Cómo afecta la hipoalbuminemia al hiato aniónico? ¿Por qué interviene la albúmina en el método de Stewart? Todas las respuestas están en las secciones anteriores. [[K1 s. 371–372]]</div>
  </div>
</section>

<section class="wrap blk ders-sec" id="d76-ozet">
  <h2>Resumen</h2>
  <ul class="ozet">
    <li>Sangre: 55% plasma, 45% células (eritrocitos, leucocitos, plaquetas). [[K1 s. 371]]</li>
    <li>Proteína plasmática 60–85 g/L; albúmina 60%, globulinas 35%, fibrinógeno 4%; el hígado produce todas salvo la γ-globulina (Ig). [[K1 s. 371]]</li>
    <li>Grupos funcionales: transportadoras, inhibidoras de enzimas, coagulación–anticoagulación, endocrinas, inmunológicas, mixtas (albúmina). [[K1 s. 371]]</li>
    <li>La albúmina aporta el 80% de la presión oncótica; el edema lo determinan la integridad capilar y el gradiente oncótico. [[K1 s. 371]]</li>
    <li>Los fármacos que se unen a la albúmina compiten: añadir un AINE a la warfarina eleva el INR. [[K1 s. 372]]</li>
    <li>La hipoalbuminemia reduce el hiato aniónico y produce una alcalosis metabólica leve; la albúmina se une al Ca²⁺ y elimina radicales libres. [[K1 s. 372]]</li>
  </ul>
  <div data-viz="tamam" data-bolum="76"></div>
  <nav class="ders-gec" aria-label="Entre capítulos">
    <a href="#/dersler/fizyoloji/ek75">← Lección complementaria · Inmunología del trasplante y efecto de la anestesia sobre la función inmunitaria</a>
    <a href="#/dersler/fizyoloji/77">Siguiente: Capítulo 77 · Metabolismo →</a>
  </nav>
</section>
`,
};
