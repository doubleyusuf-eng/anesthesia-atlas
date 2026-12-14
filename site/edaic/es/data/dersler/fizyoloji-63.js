/* Fizyoloji Bölüm 63 · Mide ve kusma (K1 İngilizce baskı s. 283–288).
   Ders metni, sorular ve bileşen açıklamaları bu atlas için yazılmıştır; kitaptan metin, tablo ya da şekil kopyalanmaz.
   Her olgusal bilgi K1 sayfa işaretiyle İngilizce özgün sayfaya bağlıdır. */
VERI.sorular = VERI.sorular || {};
VERI.sorular['fiz63-1'] = {
  no: 1, kok: 'Sobre las secreciones gástricas:', kagit: 'Paper A · fisiología, capítulo 63', kaynak: '[[K1 s. 283–284]]',
  onermeler: [
    { t: 'Las células parietales pueden concentrar HCl hasta 150 mmol/L (aproximadamente pH 0,8).', d: true, n: 'Verdadero. El estómago secreta en total unos 2 L de líquido al día. [[K1 s. 283]]' },
    { t: 'La gastrina es el estímulo directo más potente de la célula parietal.', d: false, n: 'Falso. El estímulo más importante es la histamina, que actúa sobre el receptor H2; la gastrina es el estímulo directo más débil y ejerce su efecto sobre todo haciendo que las células ECL liberen histamina. [[K1 s. 283]]' },
    { t: 'El pepsinógeno lo secretan las células principales y se convierte en pepsina en el medio ácido del estómago.', d: true, n: 'Verdadero. La pepsina es una peptidasa que inicia la digestión de las proteínas; la gastrina y el vago estimulan la secreción de pepsinógeno. [[K1 s. 283]]' },
    { t: 'Cuando aumenta la acidez gástrica, la somatostatina liberada por las células δ frena la liberación de gastrina de las células G.', d: true, n: 'Verdadero. La secreción de gastrina se controla con esta retroalimentación negativa. [[K1 s. 283]]' },
    { t: 'Con el pH bajo del estómago, el factor intrínseco se une a la vitamina B12 con más firmeza que la haptocorrina.', d: false, n: 'Falso. Con pH bajo la afinidad del FI por la B12 es baja; en el estómago la haptocorrina se une a la B12. El FI se une firmemente a la B12 en el duodeno, donde el pH es más alto. [[K1 s. 283]]' },
  ],
};
VERI.sorular['fiz63-2'] = {
  no: 2, kok: 'Sobre la célula parietal y la neutralización del ácido gástrico:', kagit: 'Paper A · fisiología, capítulo 63', kaynak: '[[K1 s. 284–285]]',
  onermeler: [
    { t: 'La histamina actúa en la célula parietal aumentando la concentración intracelular de Ca²⁺.', d: false, n: 'Falso. A través del receptor H2, la histamina aumenta el AMPc intracelular. [[K1 s. 284]]' },
    { t: 'La H⁺/K⁺-ATPasa bombea H⁺ activamente hacia los canalículos secretores a cambio de K⁺.', d: true, n: 'Verdadero. Esta bomba se conoce como «bomba de protones»; el K⁺ vuelve al canalículo por difusión a través de un canal. [[K1 s. 284–285]]' },
    { t: 'En un paciente tratado con un antagonista del receptor H2 persiste cierta secreción de ácido.', d: true, n: 'Verdadero. Como la gastrina y la ACh también estimulan directamente la célula parietal, la secreción no se detiene por completo. [[K1 s. 285]]' },
    { t: 'Los antiácidos particulados no lesionan el pulmón si se aspiran, porque elevan el pH gástrico.', d: false, n: 'Falso. Las sales de aluminio, magnesio y calcio que se forman no se absorben y forman partículas; aunque el pH sea alto, su aspiración lesiona el pulmón. [[K1 s. 285]]' },
    { t: 'Los inhibidores de la bomba de protones inhiben de forma irreversible la vía final común de la secreción ácida.', d: true, n: 'Verdadero. Elevan el pH gástrico más que los antagonistas H2; con el uso prolongado aumenta el riesgo de infección por C. difficile, osteoporosis, déficit de B12 y anemia ferropénica. [[K1 s. 285]]' },
  ],
};
VERI.sorular['fiz63-3'] = {
  no: 3, kok: 'Sobre el vaciamiento gástrico y el vómito:', kagit: 'Paper A · fisiología, capítulo 63', kaynak: '[[K1 s. 286–288]]',
  onermeler: [
    { t: 'La grasa del duodeno acelera el vaciamiento gástrico, ya que reduce el tono pilórico a través de la CCK.', d: false, n: 'Falso. La CCK aumenta el tono pilórico y enlentece el vaciamiento; así el intestino delgado dispone de tiempo para digerir los lípidos que han pasado. [[K1 s. 286]]' },
    { t: 'El vaciamiento gástrico de los líquidos claros sigue una curva exponencial sin fase de latencia.', d: true, n: 'Verdadero. Los sólidos, en cambio, tras un retraso de 20–30 minutos se vacían de forma aproximadamente lineal. [[K1 s. 286]]' },
    { t: 'El síndrome de dumping tardío aparece 1–3 horas después de la comida, con hipoglucemia.', d: true, n: 'Verdadero. La absorción rápida de hidratos de carbono provoca una gran secreción de insulina; la glucosa baja deprisa y la insulina tarda en descender. [[K1 s. 286]]' },
    { t: 'La zona gatillo quimiorreceptora está dentro de la barrera hematoencefálica, en el suelo del cuarto ventrículo.', d: false, n: 'Falso. La localización en el suelo del cuarto ventrículo (área postrema) es correcta, pero está fuera de la barrera hematoencefálica; por eso los antieméticos no necesitan atravesarla. [[K1 s. 287]]' },
    { t: 'En la fase de arcadas, los músculos respiratorios y abdominales se contraen de forma rítmica contra la glotis abierta.', d: false, n: 'Falso. Tras una inspiración profunda se cierra la glotis; las contracciones se dirigen contra la glotis cerrada, lo que protege la tráquea de la aspiración. [[K1 s. 288]]' },
  ],
};

const D63_NAV = [
  ['d63-islev', 'Funciones y secreciones'], ['d63-b12', 'Factor intrínseco y B12'], ['d63-pariyetal', 'Célula parietal'], ['d63-notr', 'Neutralización del ácido'],
  ['d63-evre', 'Fases de la secreción'], ['d63-bosalma', 'Control del vaciamiento'], ['d63-aclik', 'Tiempo de vaciamiento y ayuno'],
  ['d63-merkez', 'Centro del vómito'], ['d63-kusma', 'Fases del vómito'], ['d63-ponv', 'NVPO y antieméticos'],
  ['d63-p1', 'Part I'], ['d63-p2', 'Part II'], ['d63-ozet', 'Resumen'],
];

SAYFALAR['dersler/fizyoloji/63'] = {
  grup: 'dersler', eyebrow: 'Fisiología · Parte 5 · Capítulo 63', baslik: 'Estómago y vómito',
  lede: 'El estómago almacena el alimento, inicia su digestión con ácido y enzimas y lo vacía a la velocidad que el duodeno puede asumir; en el vómito, el contenido recorre el camino inverso bajo el control del tronco encefálico. Para el anestesiólogo, ambos procesos implican riesgo de aspiración. [[K1 s. 283–288]]',
  html: `
<nav class="wrap ders-nav" aria-label="En este capítulo">${D63_NAV.map(([id, ad], i) => `<button type="button" data-scroll="${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="d63-islev">
  <h2>Funciones del estómago y sus cinco secreciones</h2>
  <p class="intro">El estómago almacena temporalmente una comida abundante, la mezcla, inicia su digestión y secreta unos 2 L de jugo gástrico al día; cada uno de los cinco componentes importantes de este jugo lo produce un tipo distinto de célula de la glándula gástrica. [[K1 s. 283]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Células de la glándula gástrica y ciclo de la gastrina</h3></div>
    <div data-viz="f63_bez"></div>
    <p class="viz-cap" aria-live="polite"><b>Célula parietal.</b> Secreta HCl y factor intrínseco. Sus estímulos son la histamina (H2), el vago (ACh) y la gastrina. Toque una célula o pulse «Retroalimentación». [[K1 s. 283]]</p>
    <p class="viz-foot">Glándula gástrica esquemática; el número y la posición de las células son representativos.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p><b>Funciones:</b> almacenar la comida abundante y cederla despacio al intestino delgado; secretar enzimas digestivas; mezclar y licuar el alimento con una contracción potente del músculo liso; secretar ácido, que además defiende frente a los microorganismos ingeridos; secretar factor intrínseco (FI) para la absorción de B12; secretar hormonas que controlan el vaciamiento (función endocrina). [[K1 s. 283]]</p>
  </div>
  <div class="tbl-wrap" style="margin-top:12px"><table class="tbl">
    <thead><tr><th>Secreción</th><th>Célula</th><th>Estímulo</th><th>Función</th></tr></thead>
    <tbody>
      <tr><td><b>HCl</b></td><td>Parietal</td><td>Histamina (H2; la más importante), ACh vagal (M3), gastrina (el estímulo directo más débil)</td><td>Hasta 150 mmol/L (pH 0,8); defensa frente a microorganismos, activación del pepsinógeno</td></tr>
      <tr><td><b>Pepsinógeno</b></td><td>Principal (chief)</td><td>Gastrina, vago</td><td>En medio ácido se convierte en pepsina; la pepsina es la peptidasa que inicia la digestión de las proteínas</td></tr>
      <tr><td><b>Gastrina</b> (hormona peptídica)</td><td>G</td><td>Vago, distensión del estómago, proteína parcialmente digerida</td><td>Estimula la secreción de HCl tanto directamente como al inducir la liberación de histamina por la célula ECL; aumenta la secreción de pepsinógeno y la motilidad gástrica</td></tr>
      <tr><td><b>FI</b> (glucopéptido)</td><td>Parietal</td><td>—</td><td>Absorción de B12 (apartado siguiente)</td></tr>
      <tr><td><b>Moco</b> (rico en HCO₃⁻)</td><td>Célula mucosa</td><td>—</td><td>Protege la mucosa del ácido luminal; lubrica la pared frente a la fricción de la peristalsis potente y de la mezcla</td></tr>
    </tbody>
  </table></div>
  <p class="small muted" style="margin-top:8px">La gastrina se controla con retroalimentación negativa: el aumento de la acidez hace que las células δ liberen somatostatina, y la somatostatina frena la célula G. [[K1 s. 283]]</p>
  <div class="note plain" style="margin-top:12px"><b>Nota del Atlas.</b> El libro pone la gastrina como ejemplo de enzima digestiva; la gastrina no es una enzima, sino una hormona peptídica. El ejemplo de enzima digestiva del estómago es el pepsinógeno (pepsina).</div>
</section>

<section class="wrap blk ders-sec" id="d63-b12">
  <h2>Factor intrínseco y vitamina B12</h2>
  <p class="intro">El FI es la proteína que lleva la B12 hasta el íleon; pero en el medio ácido del estómago apenas se une a la B12, y hasta el duodeno esa función la asume la haptocorrina. [[K1 s. 283–284]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Recorrido de la B12 del estómago al íleon</h3></div>
    <div data-viz="f63_b12"></div>
    <p class="viz-cap" aria-live="polite"><b>1 · Estómago.</b> Al degradarse las proteínas animales, la B12 queda libre. Con pH bajo la afinidad del FI por la B12 es baja; la haptocorrina se une a la B12, sensible al ácido, y la protege. Pulse «Siguiente». [[K1 s. 283]]</p>
    <p class="viz-foot">Recorrido esquemático; la longitud de los tramos es representativa.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>En el duodeno la tripsina digiere la haptocorrina y la B12 vuelve a quedar libre; el FI, resistente a la tripsina, se une firmemente a la B12 a un pH más alto. Los receptores del FI del íleon terminal absorben el complejo FI–B12. [[K1 s. 283–284]]</p>
    <p><b>Anemia perniciosa:</b> la destrucción autoinmune de las células parietales causa déficit de FI; la B12 no se absorbe y aparece anemia megaloblástica. [[K1 s. 284]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d63-pariyetal">
  <h2>¿Cómo secreta ácido la célula parietal?</h2>
  <p class="intro">La célula parietal produce H⁺ y HCO₃⁻ a partir de CO₂ y agua; vierte el H⁺ a la luz con la bomba de protones y el HCO₃⁻ a la sangre. El resultado neto es HCl en la luz y NaHCO₃ en la sangre. [[K1 s. 284–285]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Producción de HCl en la célula parietal</h3></div>
    <div data-viz="f63_pariyetal"></div>
    <p class="viz-cap" aria-live="polite"><b>1 · Entra el CO₂.</b> El CO₂ pasa de la sangre a la célula parietal por difusión. Pulse «Reproducir» o avance paso a paso; active y desactive los receptores. [[K1 s. 284]]</p>
    <p class="viz-foot">Célula esquemática; el indicador de la velocidad de secreción es cualitativo (el orden histamina &gt; ACh y gastrina procede del libro; las proporciones son representativas).</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>Características de esta célula epitelial triangular de la mucosa gástrica: proximidad a las células ECL, una amplia red de canalículos secretores, H⁺/K⁺-ATPasa apical, anhidrasa carbónica (AC) en el citoplasma, tres receptores estimuladores (histamina H2, ACh, gastrina) y un receptor inhibidor (somatostatina). [[K1 s. 284]]</p>
    <p>El estímulo principal es la histamina que libera la célula ECL vecina por efecto de la gastrina o del estímulo parasimpático; aumenta el AMPc intracelular. La gastrina y la ACh también estimulan la célula directamente, pero con menor intensidad. [[K1 s. 284]]</p>
    <p>En la membrana basolateral el HCO₃⁻ pasa a la sangre a cambio de Cl⁻; cada vez que se estimula la secreción ácida, el pH de la sangre sube de forma medible: es la <b>marea alcalina</b> (alkaline tide). El Cl⁻ pasa al interior del canalículo por un canal de Cl⁻ y el K⁺, vuelve al canalículo a favor de su gradiente electroquímico por un canal de K⁺. [[K1 s. 284–285]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d63-notr">
  <h2>Importancia clínica: neutralización del ácido gástrico</h2>
  <p class="intro">Neutralizar el ácido es la base del tratamiento de la enfermedad por reflujo gastroesofágico y de la úlcera gástrica y duodenal; también se hace antes de la inducción de la anestesia general en el paciente con riesgo de neumonía por aspiración (abdomen agudo, embarazo). [[K1 s. 285]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>¿Dónde actúa el fármaco?</h3></div>
    <div data-viz="f63_ilac"></div>
    <p class="viz-cap" aria-live="polite"><b>Antiácido.</b> El fármaco alcalino reacciona directamente con el HCl de la luz: el ácido se neutraliza deprisa y los síntomas ceden pronto. Seleccione un fármaco. [[K1 s. 285]]</p>
    <p class="viz-foot">Esquema; las barras de inicio y duración son cualitativas, el libro no da tiempos.</p>
  </div>
  <div class="tbl-wrap" style="margin-top:16px"><table class="tbl">
    <thead><tr><th>Grupo</th><th>Ejemplo</th><th>Efecto</th><th>Precaución</th></tr></thead>
    <tbody>
      <tr><td><b>Antiácido particulado</b></td><td>Hidróxido de aluminio, hidróxido de magnesio, carbonato cálcico</td><td>Reacción directa con el HCl; rápido</td><td>Las sales de Al, Mg y Ca no se absorben y forman partículas: aunque el pH sea alto, su aspiración lesiona el pulmón</td></tr>
      <tr><td><b>Antiácido no particulado</b></td><td>Citrato sódico</td><td>Igual; rápido</td><td>Por su rapidez y por no ser particulado, se usa justo antes de la cesárea</td></tr>
      <tr><td><b>Antagonista del receptor H2</b></td><td>Ranitidina</td><td>Bloquea el efecto de la histamina sobre la célula parietal; más lento que el antiácido, pero de acción mucho más prolongada</td><td>Persiste cierta secreción ácida por el efecto directo de la gastrina y la ACh</td></tr>
      <tr><td><b>Inhibidor de la bomba de protones (IBP)</b></td><td>Omeprazol</td><td>Inhibe de forma irreversible la H⁺/K⁺-ATPasa, es decir, la vía final común; lento, de acción prolongada</td><td>Eleva el pH más que los antagonistas H2; con el uso prolongado, infección por <i>C. difficile</i>, osteoporosis, déficit de B12, anemia ferropénica</td></tr>
    </tbody>
  </table></div>
  <p class="small muted" style="margin-top:8px">[[K1 s. 285]]</p>
</section>

<section class="wrap blk ders-sec" id="d63-evre">
  <h2>Las tres fases de la secreción gástrica</h2>
  <p class="intro">La secreción ácida en respuesta a una comida comienza antes de comer, alcanza su máximo cuando el estómago se llena y se frena cuando el quimo pasa al duodeno: fases cefálica, gástrica e intestinal. [[K1 s. 285]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Secreción ácida en respuesta a una comida: tres fases</h3></div>
    <div data-viz="f63_evre"></div>
    <p class="viz-cap" aria-live="polite"><b>Fase cefálica.</b> Esperar la comida, olerla o verla estimula el vago: se secretan HCl, gastrina y pepsinógeno. Aproximadamente el 30% del ácido secretado en respuesta a una comida. Siga las fases en orden. [[K1 s. 285]]</p>
    <p class="viz-foot">El 30% y el 60% proceden del libro; en la fase intestinal la producción de ácido no aumenta, se frena.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p><b>Fase gástrica</b> (aproximadamente el 60% del ácido): la distensión hace que la célula G libere gastrina; la gastrina hace que la célula principal secrete pepsinógeno, la célula ECL histamina y la célula parietal HCl. [[K1 s. 285]]</p>
    <p><b>Fase intestinal:</b> cuando el quimo ácido entra en el duodeno, la mucosa duodenal libera secretina. La secretina hace que las células de los conductos pancreáticos secreten HCO₃⁻, con lo que sube el pH del quimo (<a href="#/dersler/fizyoloji/64">Capítulo 64</a>), y frena la liberación de gastrina de la célula G, con lo que disminuye el ácido. [[K1 s. 285]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d63-bosalma">
  <h2>Control del vaciamiento gástrico</h2>
  <p class="intro">El estómago cede el quimo al duodeno despacio y de forma gradual; la velocidad depende de las características del quimo, pero el control principal lo ejerce el duodeno, que recibe el quimo a la velocidad más adecuada para la digestión y la absorción. [[K1 s. 285–286]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>¿Qué acelera y qué frena el vaciamiento gástrico?</h3></div>
    <div data-viz="f63_frenler"></div>
    <p class="viz-cap" aria-live="polite"><b>Sin frenos.</b> No hay freno desde el duodeno: la velocidad de vaciamiento depende de la consistencia, el volumen y el contenido del quimo. Seleccione un freno o una comida. [[K1 s. 286]]</p>
    <p class="viz-foot">Modelo: el indicador de la velocidad de vaciamiento es cualitativo; el libro no da cifras para la potencia de los frenos.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p><b>Quimo:</b> los líquidos pasan mucho más deprisa que los sólidos; cuando el sólido se acerca, el esfínter pilórico se contrae y lo retiene en el estómago hasta que está casi líquido. Un mayor volumen acelera el vaciamiento. Pasa más rápido la proteína, después los hidratos de carbono; la comida grasa se vacía más despacio. [[K1 s. 286]]</p>
    <p><b>Los cuatro frenos del duodeno:</b> distensión (inhibición refleja mediada por el sistema nervioso entérico); ácido (el pH bajo estimula la liberación de secretina, que inhibe la secreción de gastrina; como la gastrina estimula la motilidad, el vaciamiento se enlentece); grasa (los lípidos estimulan la liberación de CCK, la CCK aumenta el tono pilórico y el intestino delgado dispone de tiempo para digerir la grasa que ha pasado); hiperosmolaridad (un reflejo entérico complejo). Además, la actividad simpática, el dolor, los fármacos (p. ej., los opioides) y enfermedades como la neuropatía autonómica diabética, el abdomen agudo o el íleo enlentecen el vaciamiento. [[K1 s. 286]]</p>
  </div>
  <div class="cols" style="margin-top:14px">
    <div class="card"><span class="tag clin">Dumping precoz</span><p style="margin-top:8px">Tras la cirugía gástrica, el quimo pasa al duodeno deprisa y en gran parte sin digerir. El quimo hiperosmolar atrae por ósmosis agua del líquido extracelular hacia la luz; el duodeno se dilata con rapidez: calambres, náuseas, distensión. Empieza poco después de comer. [[K1 s. 285–286]]</p></div>
    <div class="card"><span class="tag clin">Dumping tardío (1–3 h)</span><p style="margin-top:8px">Se absorben muchos hidratos de carbono de golpe; las células β de los islotes pancreáticos liberan abundante insulina. La glucosa entra deprisa en las células, pero la insulina tarda en normalizarse: hipoglucemia. [[K1 s. 286]]</p></div>
  </div>
</section>

<section class="wrap blk ders-sec" id="d63-aclik">
  <h2>Tiempo de vaciamiento y ayuno preoperatorio</h2>
  <p class="intro">Los sólidos se vacían de forma lineal tras un retraso, y los líquidos claros de forma exponencial y sin retraso; en un momento dado el volumen residual es mucho menor con el líquido, y las normas de ayuno se basan en esta diferencia. [[K1 s. 286]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Curvas de vaciamiento gástrico y tiempos de ayuno</h3></div>
    <div data-viz="f63_egri"></div>
    <p class="viz-cap" aria-live="polite"><b>Comida sólida.</b> En los primeros 20–30 minutos el vaciamiento es mínimo; después el volumen disminuye de forma aproximadamente lineal. Desplace el tiempo y cambie las características del líquido. [[K1 s. 286]]</p>
    <p class="viz-foot">La forma de las curvas procede del libro (sólido: retraso + lineal; líquido claro: exponencial); la pendiente y la semivida son representativas. Las marcas de 6, 4 y 2 horas son las recomendaciones de ayuno del libro.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>En el sólido, el retraso da tiempo a que el alimento se mezcle con las secreciones gástricas y a que la pepsina empiece a degradar las proteínas; pasados 30 minutos el vaciamiento es aproximadamente lineal. Si el líquido es hiperosmolar, ácido o graso, el vaciamiento se enlentece y puede parecerse al patrón lineal del sólido. [[K1 s. 286]]</p>
    <p><b>Importancia clínica.</b> El objetivo del ayuno es reducir el volumen y la acidez del jugo gástrico y, con ello, el riesgo de aspiración. El riesgo se relaciona con el volumen; por eso el líquido puede tomarse mucho más cerca de la anestesia que el sólido. Un ayuno más largo de lo necesario es perjudicial: molestias del paciente, deshidratación, alteraciones electrolíticas, más NVPO, alteración de la glucemia en el diabético y mayor catabolismo muscular tras una cirugía mayor. [[K1 s. 286]]</p>
    <p>Recomendaciones europeas que recoge el libro: sólido 6 horas; lactante alimentado con leche materna 4 horas (la leche de fórmula cuenta como sólido); líquido claro 2 horas (incluidas las bebidas con hidratos de carbono y el té o el café con leche en una proporción máxima de una quinta parte del volumen). [[K1 s. 287]]</p>
  </div>
  <div class="note plain" style="margin-top:12px"><b>Nota del Atlas.</b> El libro recoge la guía europea de 2011; la guía pediátrica de la ESAIC de 2022 reduce el tiempo de ayuno en niños a 1 hora para líquidos claros y a 3 horas para leche materna (leche de fórmula 4 horas, sólido 6 horas).</div>
</section>

<section class="wrap blk ders-sec" id="d63-merkez">
  <h2>El vómito y el centro del vómito</h2>
  <p class="intro">El vómito es la expulsión involuntaria, potente y rápida del contenido gástrico por la boca; el centro del vómito del bulbo reúne numerosas aferencias y regula esta respuesta. [[K1 s. 287]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Aferencias al centro del vómito</h3></div>
    <div data-viz="f63_merkez"></div>
    <p class="viz-cap" aria-live="polite"><b>Zona gatillo quimiorreceptora (ZGQ).</b> En el suelo del cuarto ventrículo, en el área postrema; fuera de la barrera hematoencefálica, recibe la sangre directamente de la circulación sistémica. Sus receptores: D2, 5-HT3, ACh, opioides, sustancia P (NK-1). Seleccione una aferencia. [[K1 s. 287]]</p>
    <p class="viz-foot">Tronco encefálico y mapa de aferencias esquemáticos; las posiciones son representativas.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>Antes del vómito suele haber náuseas, es decir, una sensación desagradable en la parte alta del abdomen; las náuseas, en cambio, a menudo se producen sin vómito. El centro del vómito es un área de límites anatómicos imprecisos en el bulbo raquídeo. Está en estrecho contacto con tres estructuras, pero no forma parte de ellas: el centro respiratorio, el núcleo del tracto solitario (que recibe aferencias de los nervios craneales) y la ZGQ. [[K1 s. 287]]</p>
    <p>Como la ZGQ está fuera de la barrera, responde más deprisa al estímulo emético y los antieméticos no necesitan atravesar la barrera para llegar a sus receptores diana. Cuando llega el estímulo emético, el centro del vómito activa a la vez el sistema parasimpático, el simpático y las neuronas motoras, y desencadena la secuencia que expulsa el contenido gástrico por la boca. [[K1 s. 287]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d63-kusma">
  <h2>Fases del vómito</h2>
  <p class="intro">El vómito consta de tres fases ordenadas: la fase de preexpulsión lo prepara, la de arcadas cierra la vía aérea y mezcla el contenido, y la de expulsión vacía el estómago. [[K1 s. 288]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>El vómito paso a paso</h3></div>
    <div data-viz="f63_kusma"></div>
    <p class="viz-cap" aria-live="polite"><b>Fase de preexpulsión.</b> Náuseas; disminuye la motilidad gástrica y la peristalsis inversa del intestino delgado empuja el contenido proximal de vuelta al estómago. Pulse «Reproducir». [[K1 s. 288]]</p>
    <p class="viz-foot">Corte esquemático del tronco; la temporización es representativa.</p>
  </div>
  <div class="cols cols-3" style="margin-top:16px">
    <div class="card"><span class="tag basic">1 · Preexpulsión</span><p style="margin-top:8px">Náuseas; disminuye la motilidad gástrica; el intestino delgado empuja su contenido de vuelta al estómago con peristalsis inversa; por efecto parasimpático, saliva rica en HCO₃⁻; por efecto simpático, sudoración y taquicardia. [[K1 s. 288]]</p></div>
    <div class="card"><span class="tag basic">2 · Arcadas</span><p style="margin-top:8px">Inspiración profunda y después se cierra la glotis (la tráquea queda protegida de la aspiración). Los músculos intercostales, el diafragma y los músculos abdominales se contraen de forma rítmica contra la glotis cerrada: el contenido alcalino del intestino delgado se mezcla con el del estómago y eleva el pH; el aumento de la presión intratorácica comprime el esófago e impide el reflujo. [[K1 s. 288]]</p></div>
    <div class="card"><span class="tag basic">3 · Expulsión</span><p style="margin-top:8px">La glotis permanece cerrada; el píloro se contrae y el contenido es empujado hacia el cuerpo y el fundus; el esfínter esofágico inferior (EEI) y el esófago se relajan. Los músculos abdominales se contraen y el diafragma desciende: la presión intraabdominal aumenta de golpe y el contenido pasa al esófago. El paladar blando cierra la nasofaringe y la peristalsis inversa del esófago expulsa el contenido por la boca. [[K1 s. 288]]</p></div>
  </div>
</section>

<section class="wrap blk ders-sec" id="d63-ponv">
  <h2>Importancia clínica: NVPO y antieméticos</h2>
  <p class="intro">Las náuseas y los vómitos posoperatorios (NVPO) son de origen multifactorial; los antieméticos actúan sobre los receptores de las aferencias al centro del vómito: ZGQ, aparato vestibular y tubo digestivo. [[K1 s. 288]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>¿Qué aferencia corta cada antiemético?</h3></div>
    <div data-viz="f63_antiemetik"></div>
    <p class="viz-cap" aria-live="polite"><b>Ondansetrón.</b> Antagonista de la serotonina en el receptor 5-HT3; como bloquea el receptor tanto en la ZGQ como en el tubo digestivo, tiene un campo de uso amplio. Seleccione un fármaco. [[K1 s. 288]]</p>
    <p class="viz-foot">Mapa esquemático de aferencias (versión simplificada de la figura anterior).</p>
  </div>
  <div class="tbl-wrap" style="margin-top:16px"><table class="tbl">
    <thead><tr><th>Factores anestésicos</th><th>Factores quirúrgicos</th><th>Factores del paciente</th></tr></thead>
    <tbody><tr>
      <td>Anestésico volátil y/o N₂O; opioide intraoperatorio o posoperatorio; dosis altas de anticolinesterásicos</td>
      <td>Cirugía prolongada; oído medio, cirugía laparoscópica, neurocirugía</td>
      <td>Mujer; niño; antecedentes de NVPO; antecedentes de cinetosis; no fumador</td>
    </tr></tbody>
  </table></div>
  <div class="blk-body" style="margin-top:12px">
    <p><b>Medidas para reducir las NVPO:</b> evitar los fármacos eméticos (sin opioides o solo con opioides de acción corta; evitar el anestésico volátil con anestesia regional o TIVA), reponer con líquidos intravenosos el déficit del ayuno y administrar un antiemético. [[K1 s. 288]]</p>
  </div>
  <div class="note plain" style="margin-top:12px"><b>Nota del Atlas.</b> El libro contiene dos errores de farmacología: la domperidona no es una butirofenona, sino un derivado del benzimidazol (el ejemplo de butirofenona es el droperidol). La ciclizina es un antagonista H1, no H2; el H1 de la lista de aferencias vestibulares del libro es correcto.</div>
</section>

<section class="wrap blk ders-sec" id="d63-p1">
  <h2>En Part I</h2>
  <p class="intro">Lo que se pregunta en MTF: las células secretoras gástricas y sus estímulos, la retroalimentación de la gastrina, el FI y la B12, el mecanismo de la célula parietal y la marea alcalina, la diferencia entre antiácidos, antagonistas H2 e IBP, las fases de la secreción, los factores que enlentecen el vaciamiento, el síndrome de dumping, las curvas de vaciamiento de sólidos y líquidos y los tiempos de ayuno, la ZGQ y las aferencias del vómito, las fases del vómito, los factores de riesgo de NVPO y los receptores de los antieméticos. Las preguntas siguientes se han escrito para este atlas.</p>
  <div class="viz"><div data-viz="mtf" data-q="fiz63-1"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="fiz63-2"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="fiz63-3"></div></div>
</section>

<section class="wrap blk ders-sec" id="d63-p2">
  <h2>En Part II (SOE 1)</h2>
  <div class="card soe-soru"><span class="tag basic">Pregunta de apertura · ejemplo</span><p style="margin-top:10px;font-size:18px"><b>«En un paciente que acude a una laparotomía urgente y que comió por última vez hace 3 horas, explique fisiológicamente el riesgo de aspiración. ¿Cómo prepara el contenido gástrico para la inducción?»</b></p><p class="small muted" style="margin-top:6px">Pregunta escrita para este atlas, similar a una apertura de SOE 1. Tiempo de preparación: 10 minutos.</p></div>
  <h3 style="margin:18px 0 10px">Esquema de respuesta</h3>
  <ol class="iskelet">
    <li><b>Riesgo.</b> El riesgo de aspiración se relaciona con el volumen gástrico; el ayuno busca reducir el volumen y la acidez. [[K1 s. 286]]</li>
    <li><b>Vaciamiento.</b> Sólido: retraso de 20–30 min y después lineal; líquido claro: exponencial, sin retraso. 6 horas para el sólido, 2 horas para el líquido claro. [[K1 s. 286–287]]</li>
    <li><b>Lo que lo enlentece en este paciente.</b> Abdomen agudo e íleo, dolor, actividad simpática, opioides; frenos duodenales (distensión, ácido–secretina, grasa–CCK, hiperosmolaridad). [[K1 s. 286]]</li>
    <li><b>Origen del ácido.</b> Célula parietal: AC, H⁺/K⁺-ATPasa; estímulos: histamina (H2, AMPc) &gt; ACh y gastrina. [[K1 s. 283–285]]</li>
    <li><b>Neutralización.</b> Citrato sódico, rápido y no particulado (el antiácido particulado lesiona el pulmón si se aspira); antagonista H2 o IBP, de inicio lento pero acción prolongada. [[K1 s. 285]]</li>
    <li><b>Si hay vómito.</b> ZGQ y aferencias; en las arcadas se cierra la glotis, en la expulsión sube la presión intraabdominal y se relaja el EEI. [[K1 s. 287–288]]</li>
  </ol>
  <div class="cols" style="margin-top:16px">
    <div class="note"><b>Dibuje.</b> La guía recomienda empezar la respuesta con un diagrama [[S6 s. 11]]. Dibuje un gráfico de dos ejes: tiempo (0–3 horas) y contenido residual del estómago (%). Para el sólido, un inicio plano de 20–30 minutos y después un descenso lineal; para el líquido claro, una curva exponencial de descenso rápido. Añada al lado la célula parietal: AC, bomba de protones, intercambio Cl⁻/HCO₃⁻. [[K1 s. 284–286]]</div>
    <div class="note plain"><b>Posibles preguntas adicionales.</b> ¿Qué es la marea alcalina? ¿Por qué un antagonista H2 no inhibe por completo la secreción ácida? ¿Por qué el síndrome de dumping tiene dos tiempos? ¿Qué importancia tiene que la ZGQ esté fuera de la barrera hematoencefálica? ¿Dónde actúa el ondansetrón? Todas las respuestas están en los apartados anteriores. [[K1 s. 284–288]]</div>
  </div>
</section>

<section class="wrap blk ders-sec" id="d63-ozet">
  <h2>Resumen</h2>
  <ul class="ozet">
    <li>~2 L de jugo gástrico al día: HCl y FI (parietal), pepsinógeno (principal), gastrina (G), moco rico en HCO₃⁻; el aumento de la acidez inhibe la liberación de gastrina a través de la somatostatina. [[K1 s. 283–284]]</li>
    <li>La B12 se protege en el estómago con la haptocorrina, pasa al FI en el duodeno y se absorbe en el íleon terminal; sin FI hay anemia megaloblástica (anemia perniciosa). [[K1 s. 283–284]]</li>
    <li>Ácido: CO₂ + H₂O → (AC) H⁺ + HCO₃⁻; la H⁺/K⁺-ATPasa bombea H⁺ hacia la luz y el HCO₃⁻ pasa a la sangre a cambio de Cl⁻ (marea alcalina); el estímulo más potente es la histamina. [[K1 s. 284–285]]</li>
    <li>El antiácido es rápido y de acción corta; el antagonista H2 y el IBP, lentos y de acción prolongada; si hay riesgo de aspiración, citrato sódico no particulado. [[K1 s. 285]]</li>
    <li>~30% del ácido en la fase cefálica y ~60% en la gástrica; en la fase intestinal la secretina inhibe la secreción ácida. [[K1 s. 285]]</li>
    <li>El duodeno enlentece el vaciamiento con la distensión, el ácido, la grasa (CCK) y la hiperosmolaridad; el sólido se vacía con retraso + patrón lineal y el líquido claro de forma exponencial; regla de 6–4–2 horas. [[K1 s. 286–287]]</li>
    <li>El centro del vómito está en el bulbo; la ZGQ, en el área postrema y fuera de la barrera; aferencias: ZGQ, nervios craneales VIII, IX y X y sistema nervioso entérico, centros superiores. [[K1 s. 287]]</li>
    <li>Vómito: preexpulsión, arcadas (glotis cerrada), expulsión; las NVPO dependen de factores anestésicos, quirúrgicos y del paciente. [[K1 s. 288]]</li>
  </ul>
  <div data-viz="tamam" data-bolum="63"></div>
  <nav class="ders-gec" aria-label="Entre capítulos">
    <a href="#/dersler/fizyoloji/62">← Capítulo 62 · Saliva, esófago y deglución</a>
    <a href="#/dersler/fizyoloji/64">Siguiente: Capítulo 64 · Digestión y absorción gastrointestinales →</a>
  </nav>
</section>`,
};
