/* Fizyoloji Bölüm 66 · Karaciğer işlevi (K1 İngilizce baskı s. 299–306).
   Ders metni, sorular ve bileşen açıklamaları bu atlas için yazılmıştır; kitaptan metin, tablo ya da şekil kopyalanmaz.
   Her olgusal bilgi K1 sayfa işaretiyle İngilizce özgün sayfaya bağlıdır. */
VERI.sorular = VERI.sorular || {};
VERI.sorular['fiz66-1'] = {
  no: 1, kok: 'Sobre las funciones metabólicas y exocrinas del hígado:', kagit: 'Paper A · fisiología, capítulo 66', kaynak: '[[K1 s. 299–300]]',
  onermeler: [
    { t: 'El hígado puede almacenar unos 1000 g de glucosa en forma de glucógeno.', d: false, n: 'Falso. El hígado almacena como máximo unos 100 g de glucosa en forma de glucógeno. [[K1 s. 299]]' },
    { t: 'El glucagón estimula tanto la glucogenólisis como la gluconeogénesis a partir de aminoácidos, lactato y glicerol.', d: true, n: 'Verdadero. Entre las comidas, al bajar la glucosa disminuye la insulina y se libera glucagón; el hígado degrada glucógeno y fabrica glucosa a partir de precursores no glucídicos. [[K1 s. 299]]' },
    { t: 'El amoníaco liberado en la desaminación se detoxifica en el hígado al convertirse en urea o glutamina.', d: true, n: 'Verdadero. El otro producto de la desaminación, el cetoácido, se usa para obtener energía, para formar otro aminoácido o para la gluconeogénesis. [[K1 s. 300]]' },
    { t: 'La vesícula biliar concentra la bilis hasta aproximadamente la mitad de su volumen.', d: false, n: 'Falso. Los hepatocitos producen unos 1000 mL de bilis al día; la vesícula la concentra hasta una quinta parte de su volumen. [[K1 s. 300]]' },
    { t: 'Los aminoácidos esenciales pueden sintetizarse en el hígado a partir de cetoácidos mediante transaminación.', d: false, n: 'Falso. Con la transaminación solo se forman aminoácidos no esenciales; los aminoácidos esenciales no se sintetizan en el organismo y proceden únicamente de la dieta. [[K1 s. 300]]' },
  ],
};
VERI.sorular['fiz66-2'] = {
  no: 2, kok: 'Sobre el metabolismo de la bilirrubina y la ictericia:', kagit: 'Paper A · fisiología, capítulo 66', kaynak: '[[K1 s. 300–302]]',
  onermeler: [
    { t: 'La bilirrubina no conjugada es insoluble en agua y se transporta en sangre unida a la albúmina.', d: true, n: 'Verdadero. Por eso no se filtra en el glomérulo. [[K1 s. 300–301]]' },
    { t: 'La enzima que une la bilirrubina al ácido glucurónico es la glucuronosiltransferasa; su actividad está reducida en el síndrome de Gilbert.', d: true, n: 'Verdadero. En el síndrome de Gilbert y en la ictericia neonatal (enzima inmadura) aumenta la bilirrubina no conjugada en el plasma. [[K1 s. 300–301]]' },
    { t: 'En la ictericia prehepática, la tira reactiva de orina es positiva para bilirrubina.', d: false, n: 'Falso. El exceso es de bilirrubina no conjugada; al no ser soluble en agua no se filtra y la tira reactiva es negativa. [[K1 s. 301]]' },
    { t: 'El urobilinógeno da a las heces su color marrón.', d: false, n: 'Falso. El color lo da la estercobilina, que se forma por oxidación del urobilinógeno; el urobilinógeno que se reabsorbe y se elimina por el riñón da a la orina su color amarillo. [[K1 s. 300–301]]' },
    { t: 'En la ictericia por un cálculo en el colédoco, las heces son pálidas.', d: true, n: 'Verdadero. Como la bilirrubina conjugada no llega al intestino, no se forman urobilinógeno ni estercobilina; en cambio, la tira reactiva de orina es positiva. [[K1 s. 301–302]]' },
  ],
};
VERI.sorular['fiz66-3'] = {
  no: 3, kok: 'Sobre el metabolismo de fármacos y las pruebas de función hepática:', kagit: 'Paper A · fisiología, capítulo 66', kaynak: '[[K1 s. 303–305]]',
  onermeler: [
    { t: 'Los productos de las reacciones de fase 1 siempre son farmacológicamente inactivos.', d: false, n: 'Falso. Los metabolitos de fase 1 pueden ser activos, a veces incluso más que el fármaco original. [[K1 s. 303]]' },
    { t: 'La fenitoína, la carbamazepina y la rifampicina inducen las enzimas hepáticas.', d: true, n: 'Verdadero. Inductores: fenitoína, carbamazepina, barbitúricos, rifampicina, consumo crónico de alcohol y tabaco (PC BRAS). [[K1 s. 303]]' },
    { t: 'La eritromicina acelera el metabolismo de la ciclosporina y reduce su concentración.', d: false, n: 'Falso. La eritromicina es un inhibidor enzimático; ralentiza el metabolismo de la ciclosporina y puede provocar toxicidad. [[K1 s. 303]]' },
    { t: 'En la lesión hepática aguda, el TP es mejor indicador de la función de síntesis que la albúmina sérica.', d: true, n: 'Verdadero. Los factores que determinan el TP tienen una semivida inferior a 24 h; la de la albúmina es de 30 días. [[K1 s. 304–305]]' },
    { t: 'La concentración sérica de NH₃ guarda una estrecha relación con la gravedad clínica de la encefalopatía hepática.', d: false, n: 'Falso. Se considera que el NH₃ es responsable de la encefalopatía, pero su concentración sérica no se correlaciona bien con la gravedad clínica. [[K1 s. 305]]' },
  ],
};

const D66_NAV = [
  ['d66-rezerv', 'Reserva y regeneración'], ['d66-metab', 'Funciones metabólicas'], ['d66-safra', 'Bilis'], ['d66-bilirubin', 'Bilirrubina'],
  ['d66-sarilik', 'Ictericia'], ['d66-endokrin', 'Funciones endocrinas e inmunitarias'], ['d66-sentez', 'Síntesis'], ['d66-ilac', 'Metabolismo de fármacos'],
  ['d66-ilacklinik', 'Qué influye en el metabolismo de fármacos'], ['d66-diger', 'Otras funciones'], ['d66-siroz', 'Cirrosis'], ['d66-kft', 'Pruebas de función'],
  ['d66-kings', 'Criterios del King\'s College'],
  ['d66-p1', 'Part I'], ['d66-p2', 'Part II'], ['d66-ozet', 'Resumen'],
];

SAYFALAR['dersler/fizyoloji/66'] = {
  grup: 'dersler', eyebrow: 'Fisiología · Parte 5 · Capítulo 66', baslik: 'Función hepática',
  lede: 'El hígado es un órgano bioquímico estratégico que sintetiza y elimina numerosas moléculas. Para el anestesiólogo lo más importante son el metabolismo de fármacos, los factores de coagulación, la bilirrubina y la fisiología de la cirrosis. [[K1 s. 299–305]]',
  html: `
<nav class="wrap ders-nav" aria-label="En este capítulo">${D66_NAV.map(([id, ad], i) => `<button type="button" data-scroll="${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="d66-rezerv">
  <h2>Gran reserva, regeneración y clasificación de las funciones</h2>
  <p class="intro">El hígado sano tiene dos rasgos distintivos: sigue funcionando aunque se pierda la mayor parte del tejido y regenera la masa perdida. [[K1 s. 299]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>El hígado tras la resección</h3></div>
    <div data-viz="f66_rejen"></div>
    <p class="viz-cap" aria-live="polite"><b>Sin resección.</b> Toda la masa hepática está en su sitio. Aumente la proporción extirpada o reproduzca el trasplante de donante vivo. [[K1 s. 299]]</p>
    <p class="viz-foot">Esquemático; el 80%, los tres cuartos, el 50–60% y las 6–8 semanas proceden del libro; la forma de la curva de crecimiento es representativa.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p><b>Reserva.</b> Aunque se extirpe el 80% del hígado, el tejido restante puede mantener todas las funciones fisiológicas. <b>Regeneración.</b> A diferencia de otros órganos, el hígado resecado hasta en tres cuartos recupera su masa normal mediante mitosis activa. [[K1 s. 299]]</p>
    <p>Esta capacidad se aprovecha en el trasplante de donante vivo: cuatro segmentos del lóbulo derecho (el 50–60% de la masa hepática) pasan del donante al receptor. El hígado que queda en el donante alcanza su tamaño completo en 6–8 semanas y en el receptor tarda algo más; al final ambos tienen un hígado de tamaño normal y plenamente funcional. [[K1 s. 299]]</p>
    <p>Las funciones se agrupan a grandes rasgos en siete categorías: <b>metabólicas, exocrinas, endocrinas, inmunitarias, de síntesis, aclaramiento hepático de fármacos</b> y <b>otras</b> funciones. Los apartados siguientes siguen este orden. [[K1 s. 299]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d66-metab">
  <h2>Funciones metabólicas: hidratos de carbono, grasas y proteínas</h2>
  <p class="intro">El hígado mantiene estable la glucosa plasmática, quema, fabrica y empaqueta grasa, y degrada aminoácidos para volver inocuo el nitrógeno; la insulina y el glucagón determinan el sentido de estos procesos en el estado posprandial y en el ayuno. [[K1 s. 299–300]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Estado posprandial, ayuno y metabolismo de las proteínas en el hepatocito</h3></div>
    <div data-viz="f66_metab"></div>
    <p class="viz-cap" aria-live="polite"><b>Estado posprandial.</b> La glucosa plasmática sube y el páncreas libera insulina; el hepatocito convierte el exceso de glucosa en glucógeno y con el resto fabrica triglicéridos. Seleccione una situación. [[K1 s. 299]]</p>
    <p class="viz-foot">Hepatocito esquemático; el grosor de las flechas es representativo. Bioquímica detallada: capítulo 77.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p><b>Hidratos de carbono.</b> Como cualquier célula, el hepatocito obtiene energía convirtiendo la glucosa en piruvato (glucólisis). Después de comer, la insulina estimula el almacenamiento del exceso de glucosa en forma de glucógeno (glucogénesis); por esta vía se guardan como máximo unos 100 g de glucosa. Entre las comidas la insulina disminuye y el glucagón aumenta: el hígado degrada glucógeno (glucogenólisis) y fabrica glucosa a partir de precursores no glucídicos como aminoácidos, lactato y glicerol (gluconeogénesis). [[K1 s. 299]]</p>
    <p><b>Grasas.</b> Los lípidos son el depósito de energía más eficiente del organismo. Los ácidos grasos libres se queman por β-oxidación en la mitocondria del hepatocito. El hígado fabrica triglicéridos y colesterol a partir del exceso de glucosa; el colesterol es un componente estructural de la membrana celular y precursor de las hormonas esteroideas y de las sales biliares. Las apolipoproteínas que se sintetizan aquí empaquetan el colesterol y los triglicéridos como LDL, VLDL y HDL. [[K1 s. 299]]</p>
    <p><b>Proteínas.</b> La desaminación retira el grupo amino del aminoácido; el esqueleto carbonado restante (cetoácido) se convierte en energía en el ciclo del ácido cítrico, en otro aminoácido o en sustrato de la gluconeogénesis, mientras que el otro producto, el amoníaco (NH₃), se detoxifica al convertirse en urea o glutamina. La transaminación transfiere el grupo amino de un aminoácido a un cetoácido y así forma aminoácidos no esenciales; los aminoácidos esenciales solo llegan con la dieta. El hígado sintetiza la mayoría de las proteínas plasmáticas, salvo las inmunoglobulinas y algunas hormonas. [[K1 s. 300]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d66-safra">
  <h2>Función exocrina: bilis y absorción de la grasa</h2>
  <p class="intro">El producto exocrino del hígado es la bilis; sin las sales biliares que contiene no se puede digerir la grasa de la dieta. [[K1 s. 300]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>¿Cómo hacen las sales biliares que la grasa sea absorbible?</h3></div>
    <div data-viz="f66_misel"></div>
    <p class="viz-cap" aria-live="polite"><b>1 · Bilis.</b> Los hepatocitos producen unos 1000 mL de bilis al día; la vesícula la concentra hasta una quinta parte de su volumen. Pulse «Siguiente». [[K1 s. 300]]</p>
    <p class="viz-foot">Esquemático; los tamaños de las gotas y de las micelas no están a escala.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>Los componentes principales de la bilis son agua, electrolitos, sales biliares, pigmento biliar, colesterol y fosfolípidos. Los ácidos biliares se forman por oxidación del colesterol; las sales biliares son sus sales de Na⁺ y K⁺. [[K1 s. 300]]</p>
    <p>La propiedad clave es la estructura anfipática: un extremo de la sal biliar es hidrófobo y el otro hidrófilo. Así divide las grandes gotas de grasa en gotitas pequeñas y forma micelas; sin micelas, la lipasa pancreática no alcanza la grasa del núcleo. Las vitaminas liposolubles A, D, E y K también se absorben por esta misma vía micelar. [[K1 s. 300]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d66-bilirubin">
  <h2>Metabolismo de la bilirrubina</h2>
  <p class="intro">La bilis es la principal vía de eliminación de la bilirrubina (pigmento biliar), producto de degradación de la hemoglobina; la tarea del hígado es conjugar la bilirrubina insoluble en agua para que pueda eliminarse. [[K1 s. 300–301]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Del hematíe a las heces y la orina: once pasos</h3></div>
    <div data-viz="f66_bilirubin"></div>
    <p class="viz-cap" aria-live="polite"><b>1 · Degradación de la Hb.</b> Los hematíes viejos o dañados quedan retenidos en el bazo y se degrada su hemoglobina. Pulse «Siguiente» o seleccione un paso. [[K1 s. 300]]</p>
    <p class="viz-foot">Mapa esquemático de órganos; los números de los pasos coinciden con los de la figura del libro y no se muestran cantidades.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>Las partes útiles de la hemoglobina se recuperan: la globina se degrada a aminoácidos y el hierro se une a la transferrina y va a la médula ósea para la eritropoyesis (capítulo 74). El anillo de porfirina, en cambio, no puede reutilizarse; en los macrófagos del bazo se oxida a biliverdina y después se reduce a bilirrubina. [[K1 s. 300]]</p>
    <p>El paso clave es la conjugación. La bilirrubina no conjugada es insoluble en agua, se transporta unida a la albúmina y no se filtra en el glomérulo. El hepatocito la une al ácido glucurónico mediante la <b>glucuronosiltransferasa</b> y así se vuelve hidrosoluble y puede excretarse en la bilis. En el colon las bacterias forman urobilinógeno: la fracción que se oxida a estercobilina da a las heces su color marrón; la parte que se reabsorbe y escapa del hígado se elimina por el riñón y da a la orina su color amarillo. [[K1 s. 300–301]]</p>
  </div>
  <div class="note plain" style="margin-top:12px"><b>Nota del Atlas.</b> El libro afirma que casi toda la bilirrubina conjugada del intestino delgado se reabsorbe; en realidad, la bilirrubina conjugada polar apenas se absorbe en el intestino, y lo que entra en la circulación enterohepática es sobre todo el urobilinógeno. Además, el hierro liberado del hemo se une a la transferrina como Fe³⁺ y no como Fe²⁺ (el libro también lo dice en la p. 302).</div>
</section>

<section class="wrap blk ders-sec" id="d66-sarilik">
  <h2>Importancia clínica: ictericia</h2>
  <p class="intro">Se habla de ictericia cuando la concentración plasmática de bilirrubina supera los 30 µmol/L; su causa es una destrucción excesiva de hematíes o una alteración en algún punto de la vía de eliminación. [[K1 s. 301]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Tipo de ictericia: ¿dónde está bloqueada la vía?</h3></div>
    <div data-viz="f66_sarilik"></div>
    <p class="viz-cap" aria-live="polite"><b>Normal.</b> La bilirrubina fluye del bazo al hígado y, con la bilis, al intestino; no se acumula en el plasma. Seleccione un tipo de ictericia. [[K1 s. 300–301]]</p>
    <p class="viz-foot">Esquemático; en las filas de laboratorio solo se muestran los hallazgos que indica el libro.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>Una sola regla explica todo el cuadro: solo la bilirrubina <b>conjugada</b>, que es hidrosoluble, se filtra en el glomérulo y hace positiva la tira reactiva de orina. [[K1 s. 301–302]]</p>
    <p><b>Prehepática:</b> en la anemia hemolítica por transfusión, en la crisis drepanocítica o en el paludismo, la bilirrubina producida supera con mucho la capacidad de conjugación del hígado; aumenta la bilirrubina no conjugada y la tira reactiva es negativa. Aunque anatómicamente están en el hígado, los <b>trastornos de la conjugación</b> suelen incluirse en este grupo: la ictericia neonatal (glucuronosiltransferasa inmadura) y el síndrome de Gilbert (trastorno genético frecuente con actividad enzimática reducida). [[K1 s. 301]]</p>
    <p><b>Posthepática:</b> cuando un cálculo u otra causa obstruye el colédoco, la bilirrubina conjugada que no puede excretarse en la bilis pasa a la circulación sistémica; la bilirrubina en orina es positiva, no se forman urobilinógeno ni estercobilina porque no llega al intestino, y las heces se aclaran. <b>Hepatocelular:</b> en la cirrosis, la hepatitis viral aguda y la toxicidad por paracetamol, la necrosis de los hepatocitos y la alteración del árbol biliar reducen tanto la conjugación como la excreción; qué bilirrubina predomina depende del grado relativo de las dos lesiones. [[K1 s. 301–302]]</p>
  </div>
  <div class="note plain" style="margin-top:12px"><b>Nota del Atlas.</b> El libro escribe el umbral de ictericia (&gt; 30) y la creatinina del criterio del King's College (&gt; 300) en «pmol/L»; la unidad correcta es µmol/L. En esta lección se usa µmol/L.</div>
</section>

<section class="wrap blk ders-sec" id="d66-endokrin">
  <h2>Funciones endocrinas e inmunitarias</h2>
  <p class="intro">La sangre procedente del intestino y del páncreas pasa por el hígado antes de entrar en la circulación sistémica: el hígado filtra los microorganismos de esa sangre y secreta, activa o degrada hormonas. [[K1 s. 302]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>La sangre portal al atravesar el hígado</h3></div>
    <div data-viz="f66_kapi"></div>
    <p class="viz-cap" aria-live="polite"><b>Microorganismos.</b> Las bacterias, los virus y los parásitos que pasan del intestino a la vena porta son fagocitados por las células de Kupffer que tapizan los sinusoides. Seleccione «Insulina». [[K1 s. 302]]</p>
    <p class="viz-foot">Sinusoide esquemático; el número de partículas es representativo y solo la proporción «hasta la mitad» procede del libro.</p>
  </div>
  <div class="tbl-wrap" style="margin-top:16px"><table class="tbl">
    <thead><tr><th>Función endocrina</th><th>Ejemplos</th></tr></thead>
    <tbody>
      <tr><td><b>Secreción de hormonas</b></td><td>Angiotensinógeno, trombopoyetina, hepcidina (capítulo 74), factor de crecimiento similar a la insulina 1 (IGF-1)</td></tr>
      <tr><td><b>Síntesis de proteínas transportadoras de hormonas</b></td><td>Globulina transportadora de tiroxina, globulina transportadora de hormonas sexuales</td></tr>
      <tr><td><b>Activación de hormonas</b></td><td>T₄ → T₃ activa o T₃ inversa inactiva (capítulo 81); primer paso de la activación de la vitamina D (25-hidroxilación del colecalciferol)</td></tr>
      <tr><td><b>Degradación de hormonas</b></td><td>Aldosterona, ADH, estrógenos; hasta la mitad de la insulina que el páncreas libera en la vena porta</td></tr>
    </tbody>
  </table></div>
  <div class="blk-body" style="margin-top:16px">
    <p>Las células de Kupffer son macrófagos especializados que tapizan los sinusoides (capítulo 65). Como otros macrófagos, también inician la inflamación al secretar citocinas proinflamatorias. Además, el hígado es una pieza clave de la inmunidad innata: sintetiza proteínas del complemento y proteína C reactiva. [[K1 s. 302]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d66-sentez">
  <h2>Función de síntesis: coagulación y proteínas transportadoras</h2>
  <p class="intro">Es más corto enumerar lo que el hígado no fabrica que lo que fabrica; para la anestesia lo más importante son los factores de coagulación y las proteínas que fijan fármacos. [[K1 s. 302]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Proteínas plasmáticas que fabrica el hígado</h3></div>
    <div data-viz="f66_sentez"></div>
    <p class="viz-cap" aria-live="polite"><b>Hemostasia.</b> Los factores I (fibrinógeno), II (protrombina), V, VII, IX, X y XI, la antitrombina III, la proteína C y la proteína S se fabrican en el hígado. Toque una proteína o seleccione «Sin vitamina K». [[K1 s. 302]]</p>
    <p class="viz-foot">Mapa de clasificación esquemático.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p><b>Factores dependientes de la vitamina K:</b> II, VII, IX, X, proteína C y proteína S; la vitamina K actúa como cofactor de la γ-carboxilación durante su síntesis. [[K1 s. 302]]</p>
    <p><b>Transportadoras:</b> albúmina (capítulo 76); entre las α-globulinas, la haptoglobina (se une a la Hb libre en la hemólisis), la ceruloplasmina (cobre) y la globulina transportadora de tiroxina; entre las β-globulinas, la transferrina (Fe³⁺) y la globulina transportadora de hormonas sexuales (andrógenos, estrógenos); y la α₁-glucoproteína ácida, que transporta fármacos básicos y neutros. Las <b>inmunoglobulinas</b>, el subgrupo más importante de las γ-globulinas, no se fabrican en el hígado sino en las células plasmáticas (capítulo 75). [[K1 s. 302]]</p>
    <p>La <b>α₁-antitripsina</b> es un inhibidor de proteasas de serina; protege los tejidos de enzimas como la elastasa de los neutrófilos que liberan las células inflamatorias activadas. En su déficit genético la elastasa destruye el tejido elástico del pulmón y se desarrolla EPOC aunque no se fume; en el hígado, la inflamación crónica evoluciona a cirrosis. [[K1 s. 302–303]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d66-ilac">
  <h2>Las tres fases del metabolismo de fármacos</h2>
  <p class="intro">El hígado convierte paso a paso los fármacos liposolubles en hidrosolubles y los elimina: la fase 1 los modifica, la fase 2 los conjuga y la fase 3 los bombea al exterior. [[K1 s. 303]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Recorrido de una molécula de fármaco en el hepatocito</h3></div>
    <div data-viz="f66_faz"></div>
    <p class="viz-cap" aria-live="polite"><b>Entrada.</b> El fármaco liposoluble entra en el hepatocito; en este estado no puede eliminarse por la orina ni por la bilis. Pulse «Siguiente». [[K1 s. 303]]</p>
    <p class="viz-foot">Molécula esquemática; el color de la polaridad es representativo.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p><b>Fase 1 (modificación):</b> las enzimas del citocromo P450 hacen al fármaco más polar (hidrófilo) mediante oxidación, reducción e hidrólisis. El metabolito puede ser activo, incluso más que el fármaco original; si es lo bastante hidrosoluble se elimina aquí y, si no, pasa a la fase 2. [[K1 s. 303]]</p>
    <p><b>Fase 2 (conjugación):</b> el fármaco o el producto de la fase 1 se une a ácido glucurónico, acetato o sulfato (glucuronidación, acetilación, sulfatación); el resultado es un metabolito hidrosoluble, listo para eliminarse por la bilis o la orina. <b>Fase 3 (excreción):</b> en esta fase, descrita recientemente, los metabolitos se excretan en la bilis de forma dependiente de ATP. [[K1 s. 303]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d66-ilacklinik">
  <h2>Importancia clínica: qué influye en el metabolismo de fármacos</h2>
  <p class="intro">El mismo fármaco se degrada a velocidades muy distintas de un paciente a otro; las dos causas principales son las diferencias genéticas en las enzimas de las fases 1 y 2 y otros fármacos que estimulan o inhiben el P450. [[K1 s. 303]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>¿Cómo cambian el genotipo y las interacciones farmacológicas la concentración plasmática?</h3></div>
    <div data-viz="f66_cyp"></div>
    <p class="viz-cap" aria-live="polite"><b>Codeína · metabolizador normal.</b> La CYP2D6 convierte la codeína, un profármaco, en morfina; la concentración de morfina alcanza el rango analgésico. Seleccione un fenotipo o una interacción. [[K1 s. 303]]</p>
    <p class="viz-foot">Modelo: las curvas son representativas; solo las proporciones (6%, 1–2%) proceden del libro.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p><b>Codeína.</b> En alrededor del 6% de los pacientes de raza blanca la CYP2D6 es ineficaz o no funciona: no obtienen analgesia con la codeína, pero las náuseas y el estreñimiento suelen aparecer igualmente. El 1–2% son metabolizadores ultrarrápidos y su concentración plasmática de morfina aumenta rápidamente; el lactante de una madre metabolizadora ultrarrápida puede sufrir una sobredosis de opioide a través de la leche, por lo que la codeína ya no se recomienda en madres lactantes. [[K1 s. 303]]</p>
    <p><b>Acetilación.</b> Los pacientes se dividen en acetiladores rápidos y lentos; la semivida de los fármacos que se acetilan, como la isoniazida, difiere mucho según el grupo. El <b>alcohol</b> se degrada mediante dos oxidaciones de fase 1 (alcohol deshidrogenasa y acetaldehído deshidrogenasa); alrededor del 50% de las personas de origen chino carecen de acetaldehído deshidrogenasa activa, por lo que son frecuentes la intoxicación aguda por la lenta degradación del etanol y el enrojecimiento facial por el acetaldehído elevado. [[K1 s. 303]]</p>
  </div>
  <div class="cols" style="margin-top:12px">
    <div class="card"><h3>Inductores · «PC BRAS»</h3><p>Fenitoína, carbamazepina, barbitúricos (sobre todo fenobarbital), rifampicina, alcohol (uso crónico), tabaco (induce la CYP1A2, que degrada la olanzapina y la aminofilina). Ejemplo: en una paciente que toma un inductor enzimático el anticonceptivo oral se degrada con rapidez y surge riesgo de embarazo. [[K1 s. 303]]</p></div>
    <div class="card"><h3>Inhibidores · «OA DEVICES»</h3><p>Omeprazol, alopurinol, disulfiram, eritromicina, valproato, isoniazida, cimetidina, etanol (consumo agudo de alcohol), sulfonamidas. Ejemplo: en un paciente de cuidados intensivos que recibe eritromicina como procinético se enlentece la degradación de la ciclosporina y puede aparecer toxicidad. [[K1 s. 303]]</p></div>
  </div>
</section>

<section class="wrap blk ders-sec" id="d66-diger">
  <h2>Otras funciones: depósito, formación de sangre y reservorio sanguíneo</h2>
  <p class="intro">Además, el hígado es un órgano de depósito, el lugar de formación de la sangre en el feto y un reservorio de sangre que se vacía con la estimulación simpática. [[K1 s. 304]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Tres tareas adicionales</h3></div>
    <div data-viz="f66_diger"></div>
    <p class="viz-cap" aria-live="polite"><b>Depósito.</b> Además del glucógeno, el hígado es el principal lugar de depósito de hierro, cobre y vitaminas liposolubles. Toque una tarea. [[K1 s. 304]]</p>
    <p class="viz-foot">Esquemático; solo los 250 mL proceden del libro.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>Durante los tres primeros meses de gestación el principal lugar de eritropoyesis es el hígado fetal. En el adulto, las células de Kupffer eliminan de la circulación los hematíes viejos o dañados, aunque la mayor parte de este trabajo lo hace el bazo. Con la estimulación simpática, el hígado puede aportar a la circulación sistémica hasta 250 mL de sangre venosa (capítulo 65). [[K1 s. 304]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d66-siroz">
  <h2>Cirrosis e hipertensión portal</h2>
  <p class="intro">Sea cual sea la causa, la inflamación crónica y la cicatrización transforman el hígado en una mezcla desordenada de fibrosis y regeneración, la cirrosis; el resultado es tanto pérdida de función como hipertensión portal. [[K1 s. 304]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Presión portal y consecuencias a medida que aumenta la fibrosis</h3></div>
    <div data-viz="f66_portal"></div>
    <p class="viz-cap" aria-live="polite"><b>Hígado normal.</b> La vena porta es un sistema de baja presión: 5–10 mmHg. Aumente la fibrosis. [[K1 s. 304]]</p>
    <p class="viz-foot">Modelo: la relación entre fibrosis y presión es representativa; el rango de 5–10 mmHg y el umbral de &gt; 12 mmHg proceden del libro.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p><b>Causas:</b> hepatitis viral, alcohol, esteatohepatitis, enfermedades metabólicas (enfermedad de Wilson, hemocromatosis), enfermedades biliares (cirrosis biliar primaria, colangitis esclerosante primaria) y hepatitis autoinmune. [[K1 s. 304]]</p>
    <p><b>Pérdida de función:</b> se altera el metabolismo de los hidratos de carbono (hiperglucemia o hipoglucemia); disminuye la síntesis de proteínas (trastorno de la coagulación e hipoalbuminemia, que predispone al edema y modifica la unión de los fármacos a las proteínas); el metabolismo de fármacos puede enlentecerse de forma notable; el NH₃ no se aclara lo suficiente y se desarrolla encefalopatía hepática. [[K1 s. 304]]</p>
    <p><b>Hipertensión portal</b> (&gt; 12 mmHg): la fibrosis deforma y obstruye los sinusoides y aumenta la resistencia al flujo. La elevada presión hidrostática venosa filtra líquido a la cavidad peritoneal (ascitis); por el líquido estancado y la inmunosupresión relativa, el riesgo de infección de la ascitis es alto. Como la sangre del bazo drena en la vena porta, el bazo se congestiona y aumenta de tamaño; retiene plaquetas y hematíes en exceso y aparecen trombocitopenia y anemia. Se abren colaterales entre la circulación portal y la sistémica: varices esofágicas y rectales, cabeza de medusa. Las varices esofágicas, en especial, pueden sangrar de forma catastrófica por un daño mecánico; además, como las moléculas nitrogenadas esquivan el hígado y pasan a la circulación sistémica, aumenta el riesgo de encefalopatía. [[K1 s. 304]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d66-kft">
  <h2>Pruebas de función hepática</h2>
  <p class="intro">Las pruebas de función hepática (PFH) sirven para diagnosticar y vigilar la enfermedad hepática, pero por la gran reserva pueden seguir siendo normales hasta que la función disminuye de forma notable. Se agrupan en tres categorías: pruebas de síntesis, de aclaramiento y enzimáticas. [[K1 s. 304–305]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>En la lesión aguda, ¿qué prueba de síntesis se altera primero?</h3></div>
    <div data-viz="f66_kft"></div>
    <p class="viz-cap" aria-live="polite"><b>Día 0.</b> Comienza la lesión aguda y la síntesis se detiene. Avance el tiempo: los factores de coagulación de vida corta descienden enseguida y la albúmina desciende despacio. [[K1 s. 304–305]]</p>
    <p class="viz-foot">Modelo: se supone que la síntesis se detiene por completo; las semividas de 30 días y &lt; 24 h proceden del libro y la curva del TP es representativa.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p><b>Pruebas de síntesis: albúmina y tiempo de protrombina (TP).</b> La semivida plasmática de la albúmina es de 30 días; la hipoalbuminemia es una medida útil en la enfermedad crónica, pero en la enfermedad aguda es un mal indicador por su larga semivida, la fuga capilar y la degradación de proteínas. El TP explora la vía extrínseca (capítulo 72) y depende de los factores II, V, VII y X y del fibrinógeno, todos fabricados en el hígado; como su semivida es inferior a 24 h, es una medida eficaz en la insuficiencia aguda. [[K1 s. 304–305]]</p>
    <p><b>Pruebas de aclaramiento: bilirrubina y NH₃.</b> El NH₃, que normalmente se convierte en urea en el hígado, aumenta en el suero en la disfunción grave. El NH₃, pequeño, sin carga y osmóticamente activo, atraviesa la barrera hematoencefálica y provoca edema cerebral y encefalopatía; pero su concentración sérica no se correlaciona bien con la gravedad clínica de la encefalopatía. [[K1 s. 305]]</p>
  </div>
  <div class="tbl-wrap" style="margin-top:12px"><table class="tbl">
    <thead><tr><th>Enzima</th><th>Dónde se encuentra</th><th>Qué sugiere</th></tr></thead>
    <tbody>
      <tr><td><b>FA</b></td><td>Membrana canalicular biliar del hepatocito; también riñón, hueso y placenta</td><td>Enfermedad biliar; más de 3 veces el valor normal indica obstrucción biliar intrahepática o extrahepática</td></tr>
      <tr><td><b>γ-GT</b></td><td>Hepatocitos que rodean los canalículos; tejidos similares a los de la FA, pero muy poca en el hueso</td><td>Obstrucción biliar; distingue si la FA elevada procede del hueso o del hígado. Una γ-GT desproporcionadamente alta respecto a la FA o la ALT sugiere abuso de alcohol</td></tr>
      <tr><td><b>ALT</b></td><td>Citosol del hepatocito</td><td>Daño hepatocelular extenso; por ejemplo, la necrosis centrolobulillar de la intoxicación por paracetamol</td></tr>
    </tbody>
  </table></div>
  <p class="small muted" style="margin-top:8px">Las pruebas enzimáticas ayudan a establecer el diagnóstico definitivo de disfunción hepática. [[K1 s. 305]]</p>
</section>

<section class="wrap blk ders-sec" id="d66-kings">
  <h2>Importancia clínica: criterios del King's College</h2>
  <p class="intro">La intoxicación por paracetamol es frecuente y el trasplante hepático supone inmunosupresión de por vida; por eso hay que predecir qué paciente empeorará y necesitará un trasplante que le salve la vida. [[K1 s. 305]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Intoxicación por paracetamol: ¿hay que plantear el trasplante?</h3></div>
    <div data-viz="f66_kcc"></div>
    <p class="viz-cap" aria-live="polite"><b>Criterio no cumplido.</b> pH arterial de 7,3 o superior; no se cumple ninguno de los tres criterios. Cambie los valores. [[K1 s. 305]]</p>
    <p class="viz-foot">Los umbrales proceden del libro; los rangos de los deslizadores son representativos.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>Los criterios del King's College identifican a los pacientes con riesgo de mal pronóstico tras una intoxicación por paracetamol, y las PFH forman parte de esta predicción. Se plantea el trasplante si el pH arterial es &lt; 7,3 o si concurren las tres condiciones siguientes: TP &gt; 100 s (INR &gt; 6,5), creatinina sérica &gt; 300 µmol/L y encefalopatía hepática de grado III–IV. [[K1 s. 305]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d66-p1">
  <h2>En la Part I</h2>
  <p class="intro">Las preguntas MTF abordan la reserva y la regeneración del hígado, el metabolismo de la glucosa y de las proteínas, las sales biliares y las micelas, las etapas del metabolismo de la bilirrubina y los tipos de ictericia, las proteínas que se fabrican y las que no se fabrican en el hígado, los factores dependientes de la vitamina K, las fases del metabolismo de fármacos, los inductores e inhibidores enzimáticos, la hipertensión portal, las PFH y los criterios del King's College. Las preguntas siguientes se han escrito para este atlas.</p>
  <div class="viz"><div data-viz="mtf" data-q="fiz66-1"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="fiz66-2"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="fiz66-3"></div></div>
</section>

<section class="wrap blk ders-sec" id="d66-p2">
  <h2>En la Part II (SOE 1)</h2>
  <div class="card soe-soru"><span class="tag basic">Pregunta de apertura · ejemplo</span><p style="margin-top:10px;font-size:18px"><b>«Explique el recorrido de la bilirrubina en el organismo. En un paciente con ictericia, ¿cómo permiten los hallazgos en orina y heces distinguir el tipo de ictericia?»</b></p><p class="small muted" style="margin-top:6px">Pregunta escrita para este atlas, similar a la apertura de un SOE 1. Tiempo de preparación: 10 min.</p></div>
  <h3 style="margin:18px 0 10px">Esquema de respuesta</h3>
  <ol class="iskelet">
    <li><b>Origen.</b> Los hematíes viejos se destruyen en el bazo: globina → aminoácidos, hierro → transferrina → médula ósea; anillo de porfirina → biliverdina → bilirrubina. [[K1 s. 300]]</li>
    <li><b>Transporte.</b> La bilirrubina no conjugada es insoluble en agua, va al hígado unida a la albúmina y no se filtra en el glomérulo. [[K1 s. 300–301]]</li>
    <li><b>Conjugación.</b> En el hepatocito se une al ácido glucurónico mediante la glucuronosiltransferasa, se vuelve hidrosoluble y se excreta con la bilis al intestino delgado. [[K1 s. 300]]</li>
    <li><b>Intestino y riñón.</b> Las bacterias del colon forman urobilinógeno: la estercobilina da a las heces su color marrón; el urobilinógeno que se reabsorbe y escapa del hígado da a la orina su color amarillo. [[K1 s. 300–301]]</li>
    <li><b>Definición y tipos.</b> Ictericia: bilirrubina &gt; 30 µmol/L. Prehepática (hemólisis; trastorno de la conjugación: neonato, Gilbert) → no conjugada, tira reactiva negativa. [[K1 s. 301]]</li>
    <li><b>Posthepática y hepatocelular.</b> Cálculo en el colédoco → conjugada, tira reactiva positiva, heces pálidas. Cirrosis, hepatitis viral, paracetamol → mixta; el tipo predominante depende del grado relativo de la lesión del hepatocito y de la vía biliar. [[K1 s. 301–302]]</li>
  </ol>
  <div class="cols" style="margin-top:16px">
    <div class="note"><b>Dibuje.</b> La guía recomienda empezar la respuesta con un diagrama [[S6 s. 11]]. Dibuje cuatro cuadros: bazo, hígado, intestino y riñón. Trace las flechas «no conjugada + albúmina» del bazo al hígado, «conjugada (bilis)» del hígado al intestino, «urobilinógeno → estercobilina (heces)» en el colon y «urobilinógeno (orina)» del intestino a la vena porta y al riñón; después marque con una cruz el punto que bloquea cada tipo de ictericia. [[K1 s. 300–302]]</div>
    <div class="note plain"><b>Posibles preguntas adicionales.</b> ¿Por qué el síndrome de Gilbert se considera prehepático? ¿Por qué en la insuficiencia hepática aguda se mide el TP y no la albúmina? ¿Qué factores de coagulación dependen de la vitamina K? ¿Qué fármacos inducen el P450? ¿Cuáles son las consecuencias de la hipertensión portal? Todas las respuestas están en los apartados anteriores. [[K1 s. 301–305]]</div>
  </div>
</section>

<section class="wrap blk ders-sec" id="d66-ozet">
  <h2>Resumen</h2>
  <ul class="ozet">
    <li>Aunque se extirpe el 80%, la función continúa; aunque se resequen tres cuartos, el hígado se regenera; en el donante vivo, el hígado restante alcanza su tamaño completo en 6–8 semanas. [[K1 s. 299]]</li>
    <li>La insulina estimula la glucogénesis (≤ 100 g) y el glucagón la glucogenólisis y la gluconeogénesis; el NH₃ se convierte en urea o glutamina; salvo las inmunoglobulinas, la mayoría de las proteínas plasmáticas son de origen hepático. [[K1 s. 299–300]]</li>
    <li>Bilis: 1000 mL/día, concentrada a una quinta parte en la vesícula; las micelas que forman las sales biliares anfipáticas son indispensables para la acción de la lipasa y la absorción de A, D, E y K. [[K1 s. 300]]</li>
    <li>Bilirrubina: se forma en el bazo, se transporta unida a la albúmina y se conjuga con glucuronosiltransferasa; la estercobilina colorea las heces y el urobilinógeno la orina. Solo la bilirrubina conjugada pasa a la orina. [[K1 s. 300–302]]</li>
    <li>Dependientes de la vitamina K: II, VII, IX, X, proteína C, proteína S. El déficit de α₁-antitripsina causa EPOC y cirrosis. [[K1 s. 302–303]]</li>
    <li>Fase 1 P450 (oxidación, reducción, hidrólisis), fase 2 conjugación, fase 3 excreción biliar dependiente de ATP. Inductores PC BRAS, inhibidores OA DEVICES; la CYP2D6 convierte la codeína en morfina. [[K1 s. 303]]</li>
    <li>La presión portal normal es de 5–10 mmHg y la hipertensión portal es &gt; 12 mmHg: ascitis, esplenomegalia, varices, encefalopatía. [[K1 s. 304]]</li>
    <li>En la lesión aguda, el TP (semivida de los factores &lt; 24 h); en la enfermedad crónica, la albúmina (30 días); King's: pH &lt; 7,3 o TP &gt; 100 s + creatinina &gt; 300 µmol/L + encefalopatía de grado III–IV. [[K1 s. 304–305]]</li>
  </ul>
  <div data-viz="tamam" data-bolum="66"></div>
  <nav class="ders-gec" aria-label="Entre capítulos">
    <a href="#/dersler/fizyoloji/65">← Capítulo 65 · Hígado: anatomía y vascularización</a>
    <a href="#/dersler/fizyoloji/67">Siguiente: Capítulo 67 · Función, anatomía y flujo sanguíneo renal →</a>
  </nav>
</section>`,
};
