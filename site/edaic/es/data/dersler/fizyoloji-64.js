/* Fizyoloji Bölüm 64 · Gastrointestinal sindirim ve emilim (K1 İngilizce baskı s. 289–294).
   Ders metni, sorular ve bileşen açıklamaları bu atlas için yazılmıştır; kitaptan metin, tablo ya da şekil kopyalanmaz.
   Her olgusal bilgi K1 sayfa işaretiyle İngilizce özgün sayfaya bağlıdır. */
VERI.sorular = VERI.sorular || {};
VERI.sorular['fiz64-1'] = {
  no: 1, kok: 'Sobre la estructura del intestino delgado y la absorción de hidratos de carbono:', kagit: 'Paper A · fisiología, Capítulo 64', kaynak: '[[K1 s. 289–290]]',
  onermeler: [
    { t: 'La vitamina B12 y las sales biliares se absorben en el duodeno.', d: false, n: 'Falso. Ambas se absorben en el íleon terminal; lo que se absorbe en el duodeno es el hierro. [[K1 s. 289]]' },
    { t: 'Las microvellosidades dan el aspecto de borde en cepillo; la superficie de absorción del intestino delgado supera los 250 m².', d: true, n: 'Verdadero. La superficie la aumentan las válvulas conniventes, las vellosidades y las microvellosidades; el intestino mide solo 7 m. [[K1 s. 289]]' },
    { t: 'La glucosa y la galactosa entran en el enterocito por transporte activo secundario mediante SGLT1.', d: true, n: 'Verdadero. SGLT1 necesita una concentración intracelular baja de Na⁺, que mantiene la Na⁺/K⁺-ATPasa basolateral. [[K1 s. 290]]' },
    { t: 'La fructosa entra en el enterocito por cotransporte con Na⁺.', d: false, n: 'Falso. La fructosa entra por difusión facilitada, no por cotransporte con Na⁺; las pentosas entran por difusión simple. [[K1 s. 290]]' },
    { t: 'La única vénula de cada vellosidad lleva la sangre al conducto torácico.', d: false, n: 'Falso. La vénula lleva la sangre al hígado por la vena porta; los quilomicrones llegan al conducto torácico por el quilífero. [[K1 s. 289–290]]' },
  ],
};
VERI.sorular['fiz64-2'] = {
  no: 2, kok: 'Sobre la digestión y la absorción de proteínas y grasas:', kagit: 'Paper A · fisiología, Capítulo 64', kaynak: '[[K1 s. 290–291]]',
  onermeler: [
    { t: 'La tripsina y la quimotripsina descomponen los polipéptidos hasta aminoácidos libres.', d: false, n: 'Falso. Los descomponen hasta dipéptidos y tripéptidos; la separación en aminoácidos libres la realizan las peptidasas del borde en cepillo. [[K1 s. 290–291]]' },
    { t: 'Los dipéptidos y tripéptidos se absorben por cotransporte acoplado a H⁺ y se descomponen en aminoácidos dentro del enterocito.', d: true, n: 'Verdadero. También es transporte activo secundario; los aminoácidos salen de la célula por la membrana basolateral mediante difusión facilitada. [[K1 s. 291]]' },
    { t: 'La lipasa pancreática actúa solo en la superficie de las gotas de lípido.', d: true, n: 'Verdadero. Por eso es necesario que las sales biliares dividan las gotas grandes en pequeñas: aumenta la superficie sobre la que trabaja la lipasa. [[K1 s. 291]]' },
    { t: 'Las sales biliares se absorben en el enterocito junto con el lípido de la micela.', d: false, n: 'Falso. El lípido pasa al enterocito por difusión simple; las sales biliares permanecen en la luz y se absorben en el íleon terminal, de donde vuelven al hígado. [[K1 s. 291]]' },
    { t: 'Los quilomicrones se liberan a los quilíferos y pasan a la circulación sistémica por el conducto torácico.', d: true, n: 'Verdadero. En el enterocito se resintetiza el triglicérido y se empaqueta con colesterol, fosfolípido y apolipoproteína. [[K1 s. 291]]' },
  ],
};
VERI.sorular['fiz64-3'] = {
  no: 3, kok: 'Sobre la secreción pancreática y la motilidad del intestino delgado:', kagit: 'Paper A · fisiología, Capítulo 64', kaynak: '[[K1 s. 291–294]]',
  onermeler: [
    { t: 'La enteroquinasa del duodeno convierte el tripsinógeno en tripsina.', d: true, n: 'Verdadero. Después la tripsina activa el quimotripsinógeno y más tripsinógeno (autocatálisis). [[K1 s. 291–292]]' },
    { t: 'La secretina estimula la secreción de HCO₃⁻ por las células ductales y la colecistoquinina estimula la secreción de enzimas por las células acinares.', d: true, n: 'Verdadero. La secretina se libera por el quimo ácido y la CCK por el quimo con grasa o proteínas; ambas enlentecen el vaciamiento gástrico. [[K1 s. 293]]' },
    { t: 'En la fibrosis quística, el CFTR alterado es el intercambiador Na⁺/H⁺ basolateral de la célula ductal.', d: false, n: 'Falso. El CFTR es el canal de Cl⁻ de la membrana luminal; devuelve el Cl⁻ a la luz para el intercambio HCO₃⁻–Cl⁻. [[K1 s. 292–293]]' },
    { t: 'El complejo motor migratorio aparece cada 90 min en el periodo posprandial.', d: false, n: 'Falso. Aparece en ayunas; las contracciones posprandiales son segmentarias y propulsivas. [[K1 s. 293]]' },
    { t: 'La eritromicina se usa como procinético en cuidados intensivos porque es agonista de la motilina.', d: true, n: 'Verdadero. La motilina se libera de la mucosa duodenal cada 90 min en ayunas e inicia el complejo motor migratorio. [[K1 s. 294]]' },
  ],
};

const D64_NAV = [
  ['d64-yapi', 'Estructura del intestino delgado'], ['d64-kh', 'Hidratos de carbono'], ['d64-protein', 'Proteínas'], ['d64-yag', 'Grasas'],
  ['d64-pankreas', 'Enzimas pancreáticas'], ['d64-hco3', 'Secreción de HCO₃⁻'], ['d64-kontrol', 'Control de la secreción'],
  ['d64-motilite', 'Periodo posprandial y ayuno'], ['d64-dalga', 'Control de la motilidad'],
  ['d64-p1', 'Part I'], ['d64-p2', 'Part II'], ['d64-ozet', 'Resumen'],
];

SAYFALAR['dersler/fizyoloji/64'] = {
  grup: 'dersler', eyebrow: 'Fisiología · Parte 5 · Capítulo 64', baslik: 'Digestión y absorción gastrointestinales',
  lede: 'La digestión consiste en descomponer las grandes moléculas de los alimentos en unidades que se puedan absorber: el hidrato de carbono en monosacáridos, la proteína en aminoácidos y péptidos cortos, y el triglicérido en ácidos grasos y monoglicérido. La mayor parte de la absorción ocurre en el intestino delgado, cuya superficie supera los 250 m². [[K1 s. 289–291]]',
  html: `
<nav class="wrap ders-nav" aria-label="En este capítulo">${D64_NAV.map(([id, ad], i) => `<button type="button" data-scroll="${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="d64-yapi">
  <h2>Estructura del tubo digestivo y del intestino delgado</h2>
  <p class="intro">El tubo digestivo es un conducto de unos 9 m que va de la boca al ano; la mayor parte de la absorción ocurre en el intestino delgado, que mide 7 m pero cuya superficie, gracias a los pliegues, supera los 250 m². [[K1 s. 289]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Del tubo a la microvellosidad: cuatro ampliaciones</h3></div>
    <div data-viz="f64_yapi"></div>
    <p class="viz-cap" aria-live="polite"><b>1 · Tubo digestivo.</b> Boca, esófago, estómago, intestino delgado y grueso. Órganos accesorios: los dientes y la lengua mezclan el alimento con la saliva; las glándulas salivales, el hígado, la vesícula biliar y el páncreas secretan para la digestión química y enzimática. Toque un segmento o amplíe la imagen. [[K1 s. 289]]</p>
    <p class="viz-foot">Dibujo esquemático; las proporciones son representativas. Los valores de longitud y superficie proceden del libro.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p><b>Tres segmentos, distintos sitios de absorción.</b> El intestino delgado se compone de duodeno, yeyuno e íleon. La mayoría de los nutrientes se absorbe en el yeyuno; el hierro en el duodeno, la vitamina B12 y las sales biliares en el íleon terminal, y la grasa y el agua en todo el intestino. [[K1 s. 289]]</p>
  </div>
  <div class="tbl-wrap" style="margin-top:12px"><table class="tbl">
    <thead><tr><th>Capa (de fuera adentro)</th><th>Contenido y función</th></tr></thead>
    <tbody>
      <tr><td><b>Adventicia</b></td><td>Tejido conjuntivo laxo.</td></tr>
      <tr><td><b>Muscular externa</b></td><td>Músculo liso longitudinal por fuera y circular por dentro; sus contracciones coordinadas producen el peristaltismo. El <b>plexo mientérico</b> (sistema nervioso entérico), situado entre ambas capas, coordina la contracción.</td></tr>
      <tr><td><b>Submucosa</b></td><td><b>Plexo de Meissner</b> (plexo entérico secundario), vasos sanguíneos y linfáticos, tejido conjuntivo elástico.</td></tr>
      <tr><td><b>Mucosa</b></td><td><b>Muscular de la mucosa:</b> agita la mucosa de forma continua, aumenta el contacto con el contenido y evita la adherencia. <b>Lámina propia:</b> vasos y células inmunitarias; en el íleon, nódulos linfoides llamados placas de Peyer. <b>Epitelio:</b> células absortivas, los enterocitos.</td></tr>
    </tbody>
  </table></div>
  <div class="blk-body" style="margin-top:12px">
    <p><b>Lo que aumenta la superficie.</b> Las válvulas conniventes son pliegues de la mucosa que se proyectan hacia la luz; sobre ellos hay vellosidades en forma de dedo, y sobre las vellosidades, microvellosidades microscópicas. El aspecto velloso de las microvellosidades sobre la vellosidad da nombre al «borde en cepillo». Entre las vellosidades hay células caliciformes, que secretan moco, y criptas, que secretan las enzimas del borde en cepillo y alojan células madre. [[K1 s. 289]]</p>
    <p><b>Tres vasos en cada vellosidad.</b> Una sola arteriola forma una red capilar en la punta; la red drena en una sola vénula y la sangre va al hígado por la vena porta. Un solo capilar linfático, el quilífero, transporta la grasa absorbida, como quilomicrones, hasta el conducto torácico. [[K1 s. 289–290]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d64-kh">
  <h2>Hidratos de carbono</h2>
  <p class="intro">Las tres clases principales de nutrientes (hidrato de carbono, aminoácido/proteína y grasa) se digieren y absorben por vías muy distintas; los polímeros de hidratos de carbono (por ejemplo, el almidón) deben descomponerse en monosacáridos antes de absorberse. [[K1 s. 290]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Del almidón a la sangre: el recorrido del hidrato de carbono</h3></div>
    <div data-viz="f64_kh"></div>
    <p class="viz-cap" aria-live="polite"><b>1 · Boca.</b> La amilasa salival descompone los hidratos de carbono complejos en polímeros más pequeños y monosacáridos. Pulse Siguiente. [[K1 s. 290]]</p>
    <p class="viz-foot">Enterocito esquemático; el número de transportadores y las velocidades son representativos.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>En el duodeno, la amilasa pancreática continúa la degradación. El paso final lo realizan las enzimas del borde en cepillo (sacarasa, maltasa, lactasa), proteínas integrales de membrana ancladas en las vellosidades: por ejemplo, la sacarasa convierte la sacarosa en glucosa y fructosa. Sin la enzima no se puede digerir ese azúcar; la causa de la intolerancia a la lactosa es el déficit de lactasa. El ser humano carece de la enzima que descompone la celulosa, que atraviesa el tubo digestivo sin cambios. [[K1 s. 290]]</p>
    <p>En la membrana luminal hay tres vías. La glucosa y la galactosa se transportan <b>solo</b> mediante SGLT1 (cotransportador de Na⁺ y glucosa), por transporte activo secundario; para ello la concentración intracelular de Na⁺ debe ser baja, y la Na⁺/K⁺-ATPasa basolateral la mantiene así. La fructosa entra por difusión facilitada y las pentosas por difusión simple. Dentro de la célula, la glucosa y la galactosa pasan a los capilares por la membrana basolateral a través de GLUT-2 (difusión facilitada) según su gradiente de concentración; como los monosacáridos son osmóticamente activos, también se absorbe agua. [[K1 s. 290]]</p>
  </div>
  <div class="card" style="margin-top:12px"><span class="tag clin">Relevancia clínica</span>
    <p style="margin-top:8px"><b>Terapia de rehidratación oral (TRO).</b> En el mundo, la diarrea es la segunda causa de muerte en menores de 5 años; lo que mata no es la diarrea en sí, sino la deshidratación. En la deshidratación moderada y grave, la TRO reduce la necesidad de líquidos intravenosos. La solución es básicamente agua, NaCl y glucosa: el cotransporte de Na⁺ y glucosa arrastra también grandes cantidades de agua y repone parte del Na⁺ perdido. Según el libro, la TRO no contiene potasio; tras una diarrea prolongada y el tratamiento oral puede aparecer hipopotasemia. [[K1 s. 290]]</p>
  </div>
  <div class="note plain" style="margin-top:12px"><b>Nota del Atlas.</b> La solución estándar de rehidratación oral de la OMS contiene 20 mmol/L de potasio; la afirmación «no contiene potasio» solo es cierta para las soluciones caseras de sal y azúcar.</div>
</section>

<section class="wrap blk ders-sec" id="d64-protein">
  <h2>Proteínas</h2>
  <p class="intro">Las proteínas deben descomponerse en aminoácidos libres, dipéptidos y tripéptidos antes de absorberse; la digestión empieza en el estómago y se completa en el duodeno y en el borde en cepillo. [[K1 s. 290–291]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>De la proteína al aminoácido: cuatro estaciones</h3></div>
    <div data-viz="f64_protein"></div>
    <p class="viz-cap" aria-live="polite"><b>1 · Estómago.</b> Las células principales secretan pepsinógeno; el pH bajo lo convierte en pepsina. La pepsina corta los enlaces peptídicos y forma polipéptidos más cortos. Pulse Siguiente. [[K1 s. 290]]</p>
    <p class="viz-foot">Esquemático; las longitudes de las cadenas son representativas.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>En el duodeno, las dos peptidasas más importantes son la tripsina y la quimotripsina, de origen pancreático; cortan los polipéptidos hasta dipéptidos y tripéptidos, no hasta aminoácidos libres. El último corte lo realizan las peptidasas del borde en cepillo, ancladas en las vellosidades. [[K1 s. 290–291]]</p>
    <p>Los aminoácidos libres entran, como la glucosa, por cotransporte acoplado a Na⁺; hay transportadores distintos para los aminoácidos neutros, básicos y ácidos. Los péptidos cortos de dos o tres aminoácidos entran por cotransporte acoplado a H⁺ (también activo secundario) y se descomponen en aminoácidos dentro de la célula. Los aminoácidos salen por la membrana basolateral mediante difusión facilitada; como son osmóticamente activos, el agua se absorbe con ellos. [[K1 s. 291]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d64-yag">
  <h2>Grasas</h2>
  <p class="intro">La mayor parte de la grasa de la dieta es triglicérido (tres ácidos grasos unidos a un esqueleto de glicerol), con pequeñas cantidades de fosfolípido, colesterol y vitaminas liposolubles; como no se disuelve en agua, el triglicérido debe dividirse primero en gotas pequeñas y descomponerse después. [[K1 s. 291]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Tamaño de la gota y lipasa: de la emulsificación al quilomicrón</h3></div>
    <div data-viz="f64_yag"></div>
    <p class="viz-cap" aria-live="polite"><b>Emulsificación.</b> En medio acuoso, el triglicérido se reúne en gotas grandes; los ácidos biliares recubren las gotas y las dividen en gotas cada vez más pequeñas. Aumente la sal biliar. [[K1 s. 291]]</p>
    <p class="viz-foot">Modelo: a medida que el mismo volumen de grasa se divide en gotas más pequeñas, aumenta la superficie total; la velocidad de la lipasa se dibuja proporcional a la superficie. Las cifras son representativas.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>Los ácidos biliares se forman en el hígado, se almacenan en la vesícula biliar y se liberan al duodeno. La lipasa pancreática descompone cada triglicérido en dos ácidos grasos libres y un 2-monoglicérido, pero solo actúa en la superficie de la gota; dividir las gotas aumenta la superficie sobre la que actúa la lipasa. Los ácidos grasos y los monoglicéridos liberados forman con las sales biliares pequeñas esferas mixtas, las <b>micelas</b>. [[K1 s. 291]]</p>
    <p>Cuando la micela entra en contacto con el enterocito, el lípido se absorbe por difusión simple. Las sales biliares permanecen en la luz, se absorben en el íleon terminal, vuelven al hígado y se reutilizan. En el enterocito, el retículo endoplásmico resintetiza los triglicéridos a partir de ácidos grasos y monoglicéridos; los triglicéridos se empaquetan con colesterol, fosfolípido y apolipoproteína, una etiqueta celular, y forman el <b>quilomicrón</b>. Los quilomicrones pasan al quilífero y, por la linfa, al conducto torácico y a la circulación sistémica. [[K1 s. 291]]</p>
  </div>
  <div class="card" style="margin-top:12px"><span class="tag clin">Relevancia clínica</span>
    <p style="margin-top:8px"><b>Inhibidores de la lipasa.</b> El orlistat, que se usa para adelgazar, inhibe la lipasa lingual y pancreática: el triglicérido no se descompone en ácidos grasos y monoglicérido, se elimina sin digerir con las heces y produce esteatorrea. La esteatorrea es también el síntoma principal de la insuficiencia pancreática. [[K1 s. 291]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d64-pankreas">
  <h2>Páncreas: enzimas y pancreatitis aguda</h2>
  <p class="intro">El páncreas es una glándula tanto endocrina como exocrina; la mayor parte de su tejido produce 1,5 L de jugo pancreático al día, que se vierte en el duodeno a través del conducto pancreático. Las peptidasas se secretan como proenzimas y solo se activan en el duodeno. [[K1 s. 291–292]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Cascada de la tripsina: en el duodeno y dentro del páncreas</h3></div>
    <div data-viz="f64_tripsin"></div>
    <p class="viz-cap" aria-live="polite"><b>Duodeno.</b> La enteroquinasa convierte el tripsinógeno en tripsina; la tripsina activa el quimotripsinógeno y más tripsinógeno. Que la tripsina forme más tripsina (autocatálisis) aumenta la actividad de forma exponencial. Pulse Reproducir. [[K1 s. 291–292]]</p>
    <p class="viz-foot">Modelo: la autocatálisis se dibuja como un aumento exponencial simple; los ejes de tiempo y cantidad son representativos.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p><b>Parte endocrina:</b> los islotes de Langerhans, que forman solo el 1–2% de la masa, son la única fuente de glucagón (células α), insulina (β) y polipéptido pancreático (células PP), y una de las principales de somatostatina (δ). <b>Parte exocrina:</b> las células acinares secretan las enzimas digestivas y las células ductales secretan HCO₃⁻ y agua. [[K1 s. 291]]</p>
  </div>
  <div class="tbl-wrap" style="margin-top:12px"><table class="tbl">
    <thead><tr><th>Producto acinar</th><th>Activación</th><th>Función</th></tr></thead>
    <tbody>
      <tr><td><b>Tripsinógeno</b> → tripsina</td><td>Enteroquinasa en el duodeno; después autocatálisis</td><td>Peptidasa potente; activa el quimotripsinógeno, la profosfolipasa A2 y la proelastasa</td></tr>
      <tr><td><b>Quimotripsinógeno</b> → quimotripsina</td><td>Tripsina</td><td>Peptidasa</td></tr>
      <tr><td><b>α-amilasa pancreática</b></td><td>—</td><td>Descompone los polisacáridos grandes en polímeros pequeños (almidón → maltosa); no actúa sobre la celulosa</td></tr>
      <tr><td><b>Lipasa pancreática</b></td><td>—</td><td>Triglicérido → ácido graso libre + 2-monoglicérido</td></tr>
    </tbody>
  </table></div>
  <div class="card" style="margin-top:12px"><span class="tag clin">Relevancia clínica</span>
    <p style="margin-top:8px"><b>La pancreatitis aguda</b> es una inflamación del páncreas que va desde una enfermedad leve y autolimitada hasta el fallo multiorgánico; sus causas más frecuentes son el alcohol y los cálculos biliares. Sea cual sea la causa, el problema es la activación inadecuada de los proenzimas dentro del páncreas. Uno de los hallazgos distintivos de la pancreatitis grave es la necrosis hemorrágica: la fosfolipasa A2 digiere los fosfolípidos de la membrana celular (necrosis) y la elastasa digiere la pared de los vasos (hemorragia). Los mediadores liberados por las células digeridas (sobre todo TNF-α e IL-1) producen un síndrome de respuesta inflamatoria sistémica grave; la lipasa que pasa al intersticio digiere la grasa retroperitoneal y causa los cambios de coloración de los signos de Grey Turner (en los flancos) y de Cullen (alrededor del ombligo). [[K1 s. 292]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d64-hco3">
  <h2>Célula ductal: secreción de HCO₃⁻</h2>
  <p class="intro">La parte inorgánica del jugo pancreático la producen las células ductales; el HCO₃⁻ neutraliza el ácido gástrico que llega al duodeno, pues de otro modo muchas enzimas pancreáticas se desnaturalizarían en medio ácido. [[K1 s. 292]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Formación de HCO₃⁻ en la célula ductal</h3></div>
    <div data-viz="f64_hco3"></div>
    <p class="viz-cap" aria-live="polite"><b>1 · Entra el CO₂.</b> El CO₂ pasa de la sangre a la célula ductal por difusión. Pulse Siguiente. [[K1 s. 293]]</p>
    <p class="viz-foot">Célula esquemática; el número de iones es representativo.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>El mecanismo es similar al de la secreción de ácido gástrico y utiliza la anhidrasa carbónica (AC). En la reacción que cataliza la AC, el CO₂ y el agua forman H₂CO₃, que se disocia en H⁺ y HCO₃⁻; los dos iones siguen caminos distintos. El HCO₃⁻ pasa a la luz del conducto según su gradiente de concentración a través de la membrana luminal, intercambiándose por Cl⁻; el Cl⁻ vuelve a la luz por otro canal de Cl⁻, el <b>CFTR</b>. Este es el canal cuya función está alterada en la fibrosis quística. [[K1 s. 292–293]]</p>
    <p>El H⁺ sale a los capilares por la membrana basolateral, intercambiándose por Na⁺; este intercambio, como en muchos procesos celulares, está impulsado por la baja concentración intracelular de Na⁺ que crea la Na⁺/K⁺-ATPasa. Como el HCO₃⁻ es osmóticamente activo, el agua también pasa al conducto. [[K1 s. 293]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d64-kontrol">
  <h2>Control de la secreción pancreática</h2>
  <p class="intro">Entre comidas se secreta muy poco jugo pancreático; cuando el alimento llega al estómago y, sobre todo, cuando el quimo llega al duodeno, la secreción se estimula con fuerza. El control es tanto nervioso como hormonal. [[K1 s. 293]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Señales que llegan al páncreas según la fase de la comida</h3></div>
    <div data-viz="f64_kontrol"></div>
    <p class="viz-cap" aria-live="polite"><b>Entre comidas.</b> Se secreta muy poco jugo pancreático. Elija una fase. [[K1 s. 293]]</p>
    <p class="viz-foot">Esquemático; la altura de las barras de secreción es una comparación cualitativa, el libro no da cifras.</p>
  </div>
  <div class="tbl-wrap" style="margin-top:16px"><table class="tbl">
    <thead><tr><th>Estímulo</th><th>Origen y desencadenante</th><th>Efecto en el páncreas</th><th>Otros efectos</th></tr></thead>
    <tbody>
      <tr><td><b>Vago</b></td><td>Fase cefálica (expectativa de la comida)</td><td>Pequeño aumento de la actividad acinar</td><td>—</td></tr>
      <tr><td><b>Gastrina</b></td><td>Células G del estómago; distensión gástrica</td><td>Secreción de enzimas acinares: preparación para la llegada de hidratos de carbono, proteínas y grasas</td><td>Secreción de ácido por las células parietales</td></tr>
      <tr><td><b>Colecistoquinina (CCK)</b></td><td>Células de la mucosa duodenal; quimo con grasa o proteínas</td><td>Secreción de enzimas acinares</td><td>Aumenta la formación de bilis en el hígado, se contrae la vesícula biliar y se enlentece el vaciamiento gástrico</td></tr>
      <tr><td><b>Secretina</b></td><td>Mucosa duodenal; quimo ácido</td><td>HCO₃⁻ de las células ductales (neutraliza el quimo)</td><td>Se enlentece el vaciamiento gástrico</td></tr>
    </tbody>
  </table></div>
  <p class="small muted" style="margin-top:8px">[[K1 s. 293]]</p>
</section>

<section class="wrap blk ders-sec" id="d64-motilite">
  <h2>Motilidad del intestino delgado después de comer y en ayunas</h2>
  <p class="intro">Tras la comida, el intestino delgado hace dos cosas: mezclar el quimo con las enzimas y las sales biliares, y empujarlo hacia el intestino grueso; a cada tarea le corresponde un tipo de contracción. En ayunas actúa un mecanismo distinto, el complejo motor migratorio. [[K1 s. 293]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Segmentaria, propulsiva y complejo motor migratorio</h3></div>
    <div data-viz="f64_motilite"></div>
    <p class="viz-cap" aria-live="polite"><b>Contracción segmentaria.</b> El quimo se mezcla pero no avanza. Elija un tipo de contracción. [[K1 s. 293]]</p>
    <p class="viz-foot">Corte esquemático del intestino; el ciclo de ayuno se muestra con el tiempo comprimido.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p><b>Segmentaria:</b> el músculo circular de segmentos vecinos cierra un compartimento del intestino y después el músculo longitudinal se contrae y relaja de forma continua; el quimo se mezcla con las enzimas sin avanzar y aumenta su contacto con el borde en cepillo, lo que facilita la absorción. <b>Propulsiva:</b> el músculo circular situado detrás del bolo y el músculo longitudinal se contraen de forma muy coordinada y empujan el quimo; cada onda peristáltica dura solo unos segundos y avanza varios centímetros por segundo. [[K1 s. 293]]</p>
    <p><b>Ayuno:</b> las contracciones son escasas e irregulares; pero cada 90 min un período de contracción intensa y coordinada que se propaga desde el duodeno hasta la válvula ileocecal, el <b>complejo motor migratorio (CMM)</b>, barre el intestino delgado de un extremo a otro y lleva el quimo sin digerir al colon. [[K1 s. 293]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d64-dalga">
  <h2>Control de la motilidad: onda lenta, nervios, hormonas</h2>
  <p class="intro">El músculo liso se contrae cuando el potencial de membrana supera el umbral; las ondas lentas por sí solas no lo alcanzan, pero cuando se suman a la pequeña despolarización producida por el bolo aparecen el potencial en espiga y la contracción. [[K1 s. 293–294]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Onda lenta, distensión y potencial en espiga</h3></div>
    <div data-viz="f64_dalga"></div>
    <p class="viz-cap" aria-live="polite"><b>Sin bolo.</b> Las ondas lentas quedan por debajo del umbral; no hay contracción. Añada el bolo. [[K1 s. 294]]</p>
    <p class="viz-foot">Modelo: el potencial de reposo y la frecuencia de las ondas lentas proceden del libro; la amplitud de la onda, el nivel del umbral y la magnitud del efecto autónomo son representativos.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>El potencial de membrana en reposo del músculo liso del intestino delgado es negativo, como en las neuronas (–40 a –70 mV). Cuando se supera el umbral, entran Na⁺ y Ca²⁺ por canales dependientes de voltaje, la membrana se despolariza y comienza la contracción. El potencial de membrana normalmente oscila 20–30 veces por minuto (onda lenta); estas ondas coordinan las despolarizaciones y las contracciones. Cuando el bolo distiende la pared se libera neurotransmisor, se produce una pequeña despolarización y la siguiente onda lenta supera el umbral. [[K1 s. 293–294]]</p>
    <p><b>El sistema nervioso entérico</b> es un sistema extenso que controla el tubo digestivo: las neuronas aferentes y eferentes se agrupan en el plexo mientérico (de Auerbach) y en el plexo submucoso (de Meissner). Funciona de forma semiautónoma y recibe aferencias autónomas. El sistema simpático inhibe el sistema entérico mediante sinapsis en los ganglios prevertebrales, reduce la motilidad y la secreción y, por vasoconstricción esplácnica, disminuye el flujo sanguíneo intestinal. El sistema parasimpático aumenta la motilidad y la secreción a través del vago; por eso se le llama el sistema de «reposo y digestión». [[K1 s. 294]]</p>
    <p><b>Hormonas.</b> La CCK y la secretina modifican la motilidad gástrica; el control endocrino de la motilidad intestinal es menos conocido. La <b>motilina</b> se libera de la mucosa duodenal cada 90 min en ayunas e inicia el CMM; se desconoce el estímulo de su liberación. La eritromicina es agonista de la motilina; por eso se usa como procinético en cuidados intensivos. El <b>péptido intestinal vasoactivo (VIP)</b> aumenta la secreción de agua y electrolitos en el intestino delgado y estimula la motilidad; por eso el VIPoma, que produce un exceso de VIP, suele manifestarse con diarrea acuosa. [[K1 s. 294]]</p>
  </div>
  <div class="note plain" style="margin-top:12px"><b>Nota del Atlas.</b> La frecuencia de las ondas lentas en el intestino delgado humano no es de 20–30 por minuto: es de ≈ 12 en el duodeno y de ≈ 8/min en el íleon terminal, y disminuye en sentido distal.</div>
</section>

<section class="wrap blk ders-sec" id="d64-p1">
  <h2>En Part I</h2>
  <p class="intro">Lo que se pregunta en MTF: los segmentos del intestino delgado y sus sitios de absorción (hierro, B12, sales biliares), las capas de la pared y las estructuras que aumentan la superficie, los vasos de la vellosidad, SGLT1–GLUT-2 y la vía de la fructosa, la TRO, hasta dónde cortan las peptidasas, la micela y el quilomicrón, el orlistat, la activación del tripsinógeno, el daño enzimático en la pancreatitis, la célula ductal y el CFTR, gastrina–CCK–secretina, la contracción segmentaria/propulsiva y el CMM, la onda lenta, la motilina y el VIP. Las preguntas siguientes se han escrito para este atlas.</p>
  <div class="viz"><div data-viz="mtf" data-q="fiz64-1"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="fiz64-2"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="fiz64-3"></div></div>
</section>

<section class="wrap blk ders-sec" id="d64-p2">
  <h2>En Part II (SOE 1)</h2>
  <div class="card soe-soru"><span class="tag basic">Pregunta inicial · ejemplo</span><p style="margin-top:10px;font-size:18px"><b>«¿Cómo se digiere y se absorbe la grasa de la dieta? ¿Por qué aparece esteatorrea en un paciente con insuficiencia pancreática o que toma orlistat?»</b></p><p class="small muted" style="margin-top:6px">Pregunta escrita para este atlas, similar a la apertura de un SOE 1. Tiempo de preparación: 10 minutos.</p></div>
  <h3 style="margin:18px 0 10px">Esquema de respuesta</h3>
  <ol class="iskelet">
    <li><b>¿Qué se digiere?</b> La mayor parte de la grasa de la dieta es triglicérido (glicerol + tres ácidos grasos); en pequeñas cantidades, fosfolípido, colesterol y vitaminas liposolubles. No se disuelve en agua y se reúne en gotas grandes. [[K1 s. 291]]</li>
    <li><b>Emulsificación.</b> Los ácidos biliares, formados en el hígado y liberados desde la vesícula biliar, recubren las gotas y las dividen en gotas pequeñas. [[K1 s. 291]]</li>
    <li><b>Lipasa.</b> La lipasa pancreática descompone el triglicérido en dos ácidos grasos libres + 2-monoglicérido; actúa solo en la superficie de la gota, por eso se necesita la bilis. [[K1 s. 291]]</li>
    <li><b>Micela y absorción.</b> Ácido graso + monoglicérido + sal biliar = micela; el lípido pasa al enterocito por difusión simple y las sales biliares se absorben en el íleon terminal y vuelven al hígado. [[K1 s. 291]]</li>
    <li><b>En el enterocito.</b> Resíntesis de triglicérido en el retículo endoplásmico; quilomicrón con colesterol, fosfolípido y apolipoproteína; quilífero → linfa → conducto torácico → circulación sistémica. [[K1 s. 289–291]]</li>
    <li><b>Esteatorrea.</b> El orlistat inhibe la lipasa lingual y pancreática; en la insuficiencia pancreática hay poca lipasa: el triglicérido no se descompone, no se absorbe y se elimina con las heces. [[K1 s. 291]]</li>
  </ol>
  <div class="cols" style="margin-top:16px">
    <div class="note"><b>Dibuje.</b> La guía recomienda empezar la respuesta con un diagrama [[S6 s. 11]]. Dibuje una sola banda de la luz a la linfa: gota grande → gotas pequeñas con la bilis → lipasa (en la superficie) → micela → enterocito (difusión; triglicérido en el RE; quilomicrón) → quilífero → conducto torácico. Para la sal biliar, añada una flecha aparte que permanece en la luz y va al íleon terminal. [[K1 s. 291]]</div>
    <div class="note plain"><b>Posibles preguntas adicionales.</b> ¿Con qué transportadores se absorben la glucosa y los aminoácidos? ¿Cómo funciona la TRO? ¿Dónde y cómo se activa el tripsinógeno y qué ocurre si se activa dentro del páncreas? ¿Cómo secreta HCO₃⁻ la célula ductal y qué altera la fibrosis quística? ¿Qué estimulan la secretina y la CCK? ¿Qué es el complejo motor migratorio y por qué la eritromicina es procinética? Todas las respuestas están en los apartados anteriores. [[K1 s. 290–294]]</div>
  </div>
</section>

<section class="wrap blk ders-sec" id="d64-ozet">
  <h2>Resumen</h2>
  <ul class="ozet">
    <li>El intestino delgado (7 m; duodeno, yeyuno, íleon) absorbe la mayoría de los nutrientes en el yeyuno; el hierro en el duodeno, la B12 y las sales biliares en el íleon terminal; con los pliegues, las vellosidades y las microvellosidades la superficie supera los 250 m². [[K1 s. 289]]</li>
    <li>En la vellosidad: arteriola → capilar → vénula → vena porta; quilífero → conducto torácico. [[K1 s. 289–290]]</li>
    <li>Hidratos de carbono: amilasas + enzimas del borde en cepillo; glucosa/galactosa por SGLT1 (Na⁺, activo secundario), fructosa por difusión facilitada, pentosa por difusión simple; salida por GLUT-2; el agua sigue (base de la TRO). [[K1 s. 290]]</li>
    <li>Proteínas: pepsina → tripsina/quimotripsina (hasta di-/tripéptidos) → peptidasas del borde en cepillo; el aminoácido entra con Na⁺ y el péptido corto con H⁺. [[K1 s. 290–291]]</li>
    <li>Grasa: emulsificación con bilis → lipasa en la superficie → micela → difusión → triglicérido en el RE → quilomicrón → quilífero; el orlistat y la insuficiencia pancreática producen esteatorrea. [[K1 s. 291]]</li>
    <li>Páncreas: 1,5 L/día; enteroquinasa → tripsina → autocatálisis; la activación precoz dentro del páncreas = pancreatitis aguda (PLA2 necrosis, elastasa hemorragia, lipasa grasa retroperitoneal). [[K1 s. 291–292]]</li>
    <li>Célula ductal: HCO₃⁻ con AC, intercambio con Cl⁻ en la luz y CFTR (fibrosis quística), Na⁺/H⁺ basolateral; la secretina estimula la secreción de HCO₃⁻ y la CCK y la gastrina estimulan la de enzimas. [[K1 s. 292–293]]</li>
    <li>Tras la comida, contracción segmentaria (mezcla) y propulsiva (empuja); en ayunas, CMM cada 90 min con motilina; onda lenta + distensión → potencial en espiga; el simpático reduce la motilidad y el vago la aumenta. [[K1 s. 293–294]]</li>
  </ul>
  <div data-viz="tamam" data-bolum="64"></div>
  <nav class="ders-gec" aria-label="Entre capítulos">
    <a href="#/dersler/fizyoloji/63">← Capítulo 63 · Estómago y vómito</a>
    <a href="#/dersler/fizyoloji/65">Siguiente: Capítulo 65 · Hígado: anatomía e irrigación →</a>
  </nav>
</section>`,
};
