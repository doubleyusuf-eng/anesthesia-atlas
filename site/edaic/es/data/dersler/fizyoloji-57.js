/* Fizyoloji Bölüm 57 · Kalp kası (K1 İngilizce baskı s. 252–261).
   Ders metni, sorular ve bileşen açıklamaları bu atlas için yazılmıştır; kitaptan metin, tablo ya da şekil kopyalanmaz.
   Her olgusal bilgi K1 sayfa işaretiyle İngilizce özgün sayfaya bağlıdır. */
VERI.sorular = VERI.sorular || {};
VERI.sorular['fiz57-1'] = {
  no: 1, kok: 'Sobre el potencial de reposo y el potencial de acción de un miocito ventricular:', kagit: 'Paper A · fisiología, Capítulo 57', kaynak: '[[K1 s. 252–255]]',
  onermeler: [
    { t: 'La permeabilidad al K⁺ en reposo, como en la neurona, la aportan canales de fuga de K⁺ de dos dominios de poro siempre abiertos.', d: false, n: 'Falso. En el miocito la permeabilidad al K⁺ la aportan canales de K⁺ rectificadores de entrada (Kir), abiertos a potencial negativo y cerrados por la despolarización; los canales de fuga son propios de la neurona. [[K1 s. 252]]' },
    { t: 'En la fase 0 el umbral es de unos −65 mV; la entrada de Na⁺ se amplifica a sí misma al abrir más canales de Na⁺.', d: true, n: 'Verdadero. Esta retroalimentación positiva despolariza la membrana hasta unos +20 mV. [[K1 s. 253]]' },
    { t: 'La breve repolarización de la fase 1 se debe a la inactivación de los canales de Na⁺ y a la corriente transitoria de salida (Ito) por canales de K⁺ rápidos dependientes del voltaje.', d: true, n: 'Verdadero. Los dos fenómenos juntos crean una breve muesca de repolarización. [[K1 s. 253]]' },
    { t: 'Durante la meseta los canales Kir permanecen abiertos y acercan el potencial de membrana al PMR.', d: false, n: 'Falso. Los canales Kir se cierran con la despolarización; la corriente de salida de la meseta la transportan los canales de K⁺ rectificadores tardíos lentos. Kir se reabre al final de la fase 3. [[K1 s. 253]]' },
    { t: 'La fase 2 corresponde al segmento ST del ECG y la fase 3 a la onda T.', d: true, n: 'Verdadero. La suma de las fases 0 y 1 en el tabique y la pared ventricular forma además el complejo QRS. [[K1 s. 254–255]]' },
  ],
};
VERI.sorular['fiz57-2'] = {
  no: 2, kok: 'Sobre los periodos refractarios, las células marcapasos y el sistema de conducción:', kagit: 'Paper A · fisiología, Capítulo 57', kaynak: '[[K1 s. 255–257]]',
  onermeler: [
    { t: 'El periodo refractario absoluto del potencial de acción cardiaco dura unos 200 ms.', d: true, n: 'Verdadero. Por la prolongada meseta, el PRA es mucho más largo que en el nervio; un nuevo estímulo solo puede producir respuesta cuando la contracción casi ha terminado. [[K1 s. 255]]' },
    { t: 'En el periodo refractario relativo no se puede iniciar un nuevo potencial de acción, por fuerte que sea el estímulo.', d: false, n: 'Falso. Esta es la definición del periodo refractario absoluto; en el periodo refractario relativo un estímulo más fuerte de lo normal sí puede iniciar un potencial de acción. [[K1 s. 255]]' },
    { t: 'El potencial umbral de la célula del nodo sinoauricular es de unos −65 mV.', d: false, n: 'Falso. En el nodo sinoauricular el umbral es de unos −40 mV; −65 mV es el umbral del miocito de trabajo. [[K1 s. 253, 256]]' },
    { t: 'La vía internodal anterior (vía de Bachmann) lleva el impulso también a la aurícula izquierda por el haz de Bachmann.', d: true, n: 'Verdadero. La vía media es la de Wenckebach y la posterior la de Thorel. [[K1 s. 257]]' },
    { t: 'Las fibras de Purkinje atraviesan toda la pared ventricular y terminan bajo el epicardio.', d: false, n: 'Falso. Las fibras de Purkinje terminan justo bajo el endocardio; desde allí la conducción la continúan los propios miocitos. [[K1 s. 257]]' },
  ],
};
VERI.sorular['fiz57-3'] = {
  no: 3, kok: 'Sobre el acoplamiento excitación–contracción, los efectos del SNA y los aspectos clínicos:', kagit: 'Paper A · fisiología, Capítulo 57', kaynak: '[[K1 s. 258–261]]',
  onermeler: [
    { t: 'En el músculo cardiaco, la liberación de Ca²⁺ desde el RS la inicia el acoplamiento físico entre el DHPR y el RyR.', d: false, n: 'Falso. Existen ambos receptores, pero no hay unión física entre ellos; el Ca²⁺ que entra por el canal de tipo L abre el RyR (liberación de Ca²⁺ inducida por Ca²⁺). [[K1 s. 258]]' },
    { t: 'El intercambiador Na⁺/Ca²⁺ expulsa un ion de Ca²⁺ a cambio de tres iones de Na⁺, y esto es un transporte activo secundario.', d: true, n: 'Verdadero. Obtiene su energía de la baja concentración intracelular de Na⁺ que mantiene la Na⁺/K⁺-ATPasa. [[K1 s. 258]]' },
    { t: 'Con la estimulación vagal la subunidad Gαi inhibe la adenilato ciclasa; el AMPc desciende y la pendiente del potencial marcapasos disminuye.', d: true, n: 'Verdadero. La subunidad Gβγ, por su parte, abre los canales de K⁺ rectificadores de entrada acoplados a proteína G e hiperpolariza la membrana. [[K1 s. 259]]' },
    { t: 'Con la bupivacaína, los signos de cardiotoxicidad pueden aparecer antes que los de toxicidad en el SNC.', d: true, n: 'Verdadero. Por eso puede no haber una «advertencia» antes del colapso circulatorio. [[K1 s. 261]]' },
    { t: 'En el corazón trasplantado la atropina no aumenta la FC; para aumentarla puede usarse isoprenalina.', d: true, n: 'Verdadero. La atropina es un antagonista competitivo del receptor muscarínico M2 de ACh; al no haber inervación parasimpática, no hay ACh que antagonizar. [[K1 s. 261]]' },
  ],
};

const D57_NAV = [
  ['d57-yapi', 'Estructura'], ['d57-dmp', 'PMR y diferencia con el nervio'], ['d57-faz', 'Cinco fases'], ['d57-refrakter', 'Periodos refractarios'],
  ['d57-aritmi', 'Antiarrítmicos'], ['d57-pace', 'Potencial marcapasos'], ['d57-iletim', 'Sistema de conducción'], ['d57-euk', 'Excitación–contracción'],
  ['d57-ots', 'Efectos del SNA'], ['d57-lat', 'Toxicidad de los AL'], ['d57-nakil', 'Trasplante cardiaco'],
  ['d57-p1', 'Part I'], ['d57-p2', 'Part II'], ['d57-ozet', 'Resumen'],
];

SAYFALAR['dersler/fizyoloji/57'] = {
  grup: 'dersler', eyebrow: 'Fisiología · Parte 4 · Capítulo 57', baslik: 'Músculo cardiaco',
  lede: 'El músculo cardiaco es estriado como el esquelético, involuntario como el liso y funciona como una sola unidad gracias a las uniones comunicantes. Tres rasgos lo distinguen: un potencial de acción con meseta larga, células marcapasos que se activan espontáneamente y la liberación de Ca²⁺ inducida por Ca²⁺. [[K1 s. 252–258]]',
  html: `
<nav class="wrap ders-nav" aria-label="En este capítulo">${D57_NAV.map(([id, ad], i) => `<button type="button" data-scroll="${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="d57-yapi">
  <h2>Estructura: tres tipos celulares, dos músculos emparentados</h2>
  <p class="intro">La función del corazón es bombear la sangre al sistema vascular; los cardiomiocitos se han especializado para ello en generar actividad espontánea (automatismo), conducir ese impulso y responder a él contrayéndose. [[K1 s. 252]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Células cardiacas y músculos emparentados</h3></div>
    <div data-viz="f57_yapi"></div>
    <p class="viz-cap" aria-live="polite"><b>Miocito auricular y ventricular.</b> Se contrae y además conduce el potencial de acción. Toque una célula o una propiedad. [[K1 s. 252]]</p>
    <p class="viz-foot">Dibujo esquemático; los tamaños celulares y el número de filamentos son representativos.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>Las células marcapasos y las de conducción son excitables pero no se contraen. Las células marcapasos se encuentran en los nodos sinoauricular (SA) y auriculoventricular (AV) y generan el potencial de acción de forma espontánea; las células de conducción, las fibras de Purkinje, lo propagan a los ventrículos. [[K1 s. 252]]</p>
    <p>Dos rasgos comparte con el músculo esquelético: el <b>aspecto estriado</b>, debido a las hileras ordenadas de filamentos gruesos y finos del sarcoplasma, y el <b>sistema sarcotubular</b> (túbulos T y retículo sarcoplásmico, RS, en el miocito ventricular; pero con frecuencia menos desarrollado que en el músculo esquelético). Dos rasgos comparte con el músculo liso: el <b>control involuntario</b> (el sistema nervioso autónomo, SNA, y los ejes endocrinos regulan la función del miocito) y las <b>uniones comunicantes</b>. Estas conexiones eléctricas de baja resistencia, formadas por canales de conexina, propagan con rapidez el potencial de acción por el miocardio; los miocitos se contraen como una sola unidad, es decir, como un <b>sincitio funcional</b>. [[K1 s. 252]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d57-dmp">
  <h2>Potencial de membrana en reposo y diferencias con el nervio</h2>
  <p class="intro">El potencial de membrana en reposo (PMR) del miocito, como el de la neurona, surge de dos factores: la gran diferencia de concentración de K⁺ y Na⁺ entre el interior y el exterior de la célula y la mayor permeabilidad de la membrana en reposo al K⁺ que al Na⁺. [[K1 s. 252]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>PMR y potencial de acción según la región</h3></div>
    <div data-viz="f57_dmp"></div>
    <p class="viz-cap" aria-live="polite"><b>Miocito ventricular.</b> PMR −90 mV; el potencial de acción dura 200–400 ms y tiene una meseta larga. Seleccione una región. [[K1 s. 252–253]]</p>
    <p class="viz-foot">Las curvas son esquemáticas; los valores del PMR y las duraciones proceden del libro. El detalle de la curva del nodo SA está en la sección «Potencial marcapasos».</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>La diferencia está en el canal de K⁺. En la neurona la permeabilidad al K⁺ la aportan canales de fuga siempre abiertos (canales de K⁺ de dos dominios de poro). En el miocito la aportan los <b>canales de K⁺ rectificadores de entrada (Kir)</b>: están abiertos a potencial negativo y se cierran con la despolarización. En ambas células el K⁺ sale a favor de su gradiente electroquímico y el interior celular permanece negativo respecto al exterior. [[K1 s. 252]]</p>
    <p>El PMR varía según la región: en el nodo SA es de unos −50 mV e inestable, en el miocito auricular −70 mV, en la fibra de Purkinje y el miocito ventricular −90 mV; es decir, en el ventrículo es más negativo que en la neurona (−70 mV). El potencial de acción nervioso es una única espiga de 1–2 ms en la que el Ca²⁺ no interviene. En el corazón su forma va desde la onda triangular de la aurícula hasta la meseta larga del ventrículo y de Purkinje; la meseta y la larga duración las produce la entrada de Ca²⁺. [[K1 s. 252–253]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d57-faz">
  <h2>Las cinco fases del potencial de acción ventricular</h2>
  <p class="intro">El potencial de acción atraviesa cinco fases (0–4) a medida que los canales se abren y se cierran en secuencia; la meseta larga la mantiene el equilibrio entre la corriente de entrada de Ca²⁺ y la de salida de K⁺. [[K1 s. 253]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Fases, canales y permeabilidades iónicas</h3></div>
    <div data-viz="f57_faz"></div>
    <p class="viz-cap" aria-live="polite"><b>Fase 4 · diástole eléctrica.</b> La salida de K⁺ por los canales Kir mantiene la membrana en −90 mV; la permeabilidad al K⁺ es mayor que al Na⁺ y al Ca²⁺. Pulse «Siguiente». [[K1 s. 253]]</p>
    <p class="viz-foot">Esquemático; las curvas de permeabilidad son relativas y de escala logarítmica. Los valores de voltaje y duración proceden del libro.</p>
  </div>
  <div class="tbl-wrap" style="margin-top:16px"><table class="tbl">
    <thead><tr><th>Fase</th><th>Qué ocurre</th><th>Duración · ECG</th></tr></thead>
    <tbody>
      <tr><td><b>0</b> · despolarización rápida</td><td>Las corrientes locales que llegan de los miocitos vecinos por las uniones comunicantes llevan la membrana al umbral (≈ −65 mV). Se abren los canales de Na⁺ rápidos dependientes del voltaje; la entrada de Na⁺ abre más canales (retroalimentación positiva). La membrana llega a ≈ +20 mV. [[K1 s. 253]]</td><td rowspan="2">Fases 0 + 1: 1–2 ms (como el potencial de acción nervioso); su suma en el tabique y la pared forma el complejo QRS [[K1 s. 254]]</td></tr>
      <tr><td><b>1</b> · repolarización rápida precoz</td><td>Los canales de Na⁺ se inactivan y la permeabilidad al Na⁺ cae con rapidez; los canales de K⁺ rápidos dependientes del voltaje se abren de forma transitoria (corriente transitoria de salida, I<sub>to</sub>). El resultado es una breve repolarización. [[K1 s. 253]]</td></tr>
      <tr><td><b>2</b> · meseta</td><td><b>Corriente de entrada:</b> los canales de Ca²⁺ de tipo L se abren con lentitud tras la despolarización; el Ca²⁺ entra desde el LEC, donde su concentración ionizada es ≈ 1,2 mmol/L, al LIC, donde es mucho menor (≈ 500 nmol/L). <b>Corriente de salida:</b> los canales Kir se han cerrado y se abren los canales de K⁺ rectificadores tardíos lentos. La corriente neta es de entrada y mantiene la meseta. [[K1 s. 253]]</td><td>≈ 200 ms · segmento ST [[K1 s. 253, 255]]</td></tr>
      <tr><td><b>3</b> · repolarización</td><td>Los canales de Ca²⁺ se van inactivando y la corriente de entrada de Ca²⁺ disminuye. Los canales de K⁺ rectificadores tardíos rápidos y lentos transportan la corriente de salida (I<sub>Kr</sub>, I<sub>Ks</sub>); a medida que la membrana se hace más negativa, Kir se reabre y aumenta la salida de K⁺. La membrana vuelve al PMR. [[K1 s. 253]]</td><td>≈ 50 ms · onda T [[K1 s. 255]]</td></tr>
      <tr><td><b>4</b> · diástole eléctrica</td><td>La salida de K⁺ por Kir mantiene la membrana en el PMR. La Na⁺/K⁺-ATPasa y el intercambiador Na⁺/Ca²⁺ corrigen los pequeños flujos netos de Na⁺, K⁺ y Ca²⁺ producidos durante el potencial de acción. [[K1 s. 253]]</td><td>—</td></tr>
    </tbody>
  </table></div>
  <div class="blk-body" style="margin-top:16px">
    <p>Con una frecuencia cardiaca (FC) de 75 lpm el potencial de acción ventricular dura ≈ 250 ms. La duración se acorta al aumentar la FC: a 200 lpm es de solo ≈ 150 ms. Por eso el intervalo QT se corrige (QTc) para poder compararlo a distintas frecuencias. [[K1 s. 254–255]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d57-refrakter">
  <h2>Periodos refractarios y su relación con la contracción</h2>
  <p class="intro">La meseta larga da al corazón un periodo refractario absoluto largo; como un nuevo potencial de acción solo puede surgir cuando la contracción casi ha terminado, el músculo cardiaco no se tetaniza. [[K1 s. 255]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>¿Cuándo se aplica el segundo estímulo?</h3></div>
    <div data-viz="f57_refrakter"></div>
    <p class="viz-cap" aria-live="polite"><b>Estímulo a los 100 ms: periodo refractario absoluto.</b> Por fuerte que sea el estímulo, no surge un nuevo potencial de acción. Arrastre el estímulo. [[K1 s. 255]]</p>
    <p class="viz-foot">Esquemático; los límites de los periodos y la curva de tensión se han dibujado según las duraciones aproximadas del libro.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p><b>Periodo refractario absoluto (PRA):</b> tras la despolarización los canales de Na⁺ rápidos se inactivan y no pueden volver al estado de reposo hasta que la membrana se repolarice. Como la meseta es larga, el PRA es de ≈ 200 ms, mucho más largo que en el nervio. Un PRA corto podría provocar tetania en el músculo cardiaco, algo incompatible con el llenado diastólico. <b>Periodo refractario relativo (PRR):</b> se puede iniciar un nuevo potencial de acción, pero hace falta un estímulo más fuerte de lo normal. [[K1 s. 255]]</p>
    <p>La contracción empieza poco después de la despolarización y dura hasta ≈ 50 ms tras el final de la repolarización; en total ≈ 300 ms. [[K1 s. 258]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d57-aritmi">
  <h2>Importancia clínica: fármacos antiarrítmicos</h2>
  <p class="intro">La clasificación de Singh–Vaughan Williams divide los antiarrítmicos en cuatro clases según su mecanismo iónico; para los fármacos cuyo mecanismo no se parece a ninguno de ellos se añadió después la clase V. [[K1 s. 255]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>¿Sobre qué parte del potencial de acción actúa cada clase?</h3></div>
    <div data-viz="f57_vw"></div>
    <p class="viz-cap" aria-live="polite"><b>Clase I · bloqueantes de los canales de Na⁺.</b> Enlentecen la fase 0: disminuyen la excitabilidad de la membrana y la velocidad de conducción. Seleccione una clase. [[K1 s. 256]]</p>
    <p class="viz-foot">Esquemático; los cambios de las curvas indican la dirección, no la magnitud.</p>
  </div>
  <div class="tbl-wrap" style="margin-top:16px"><table class="tbl">
    <thead><tr><th>Clase</th><th>Mecanismo</th><th>Ejemplo</th><th>Uso</th><th>Efecto fisiológico</th></tr></thead>
    <tbody>
      <tr><td><b>I</b></td><td>Bloqueantes de los canales de Na⁺</td><td></td><td></td><td>↓ excitabilidad de la membrana y velocidad de conducción</td></tr>
      <tr><td>IA</td><td>Cinética intermedia</td><td>Quinidina, procainamida</td><td>FA, TSV</td><td>↑ DPA y PRE</td></tr>
      <tr><td>IB</td><td>Cinética rápida</td><td>Lidocaína</td><td>Toxicidad por digoxina (FV)</td><td>↓ DPA y PRE</td></tr>
      <tr><td>IC</td><td>Cinética lenta</td><td>Flecainida</td><td>FA, TSV</td><td>DPA normal</td></tr>
      <tr><td><b>II</b></td><td>β-bloqueantes</td><td>Propranolol, bisoprolol</td><td>TV, FA, TSV</td><td>↓ efecto simpático y conducción del nodo AV</td></tr>
      <tr><td><b>III</b></td><td>Bloqueantes de los canales de K⁺</td><td>Amiodarona, sotalol</td><td>TV, FA, TSV, (FV)</td><td>↑ DPA y PRE</td></tr>
      <tr><td><b>IV</b></td><td>Bloqueantes de los canales de Ca²⁺</td><td>Verapamilo</td><td>FA, TSV</td><td>↓ conducción del nodo AV sin modificar el efecto simpático</td></tr>
      <tr><td rowspan="3"><b>V</b></td><td rowspan="3">Otros</td><td>Adenosina</td><td>TSV</td><td>↓ conducción del nodo AV</td></tr>
      <tr><td>Digoxina</td><td>FA</td><td>↓ conducción del nodo AV y FC</td></tr>
      <tr><td>MgSO₄</td><td>TdP</td><td>↓ entrada de Ca²⁺ y PDP</td></tr>
    </tbody>
  </table></div>
  <p class="small muted" style="margin-top:8px">DPA: duración del potencial de acción; PRE: periodo refractario efectivo; PDP: posdespolarización precoz; TdP: torsades de pointes (TV polimorfa); FV: fibrilación ventricular. [[K1 s. 256]]</p>
  <div class="blk-body" style="margin-top:12px">
    <p>Pocos fármacos encajan en una sola clase: la flecainida (IC) bloquea también los canales de K⁺, la amiodarona (III) bloquea también los de Na⁺ y Ca²⁺, y el sotalol (III) es además β-bloqueante. En la fibrilación ventricular hay pocos fármacos eficaces; por eso se necesita la cardioversión. [[K1 s. 255]]</p>
  </div>
  <div class="note plain" style="margin-top:12px"><b>Nota del Atlas.</b> La clasificación de Vaughan Williams fue actualizada en 2018 por Lei y cols.: se añadió la clase 0 para los bloqueantes de los canales HCN (ivabradina) y las clases se ampliaron hasta la VII.</div>
</section>

<section class="wrap blk ders-sec" id="d57-pace">
  <h2>Células marcapasos y potencial marcapasos</h2>
  <p class="intro">Las células marcapasos son miocitos especializados que generan potenciales de acción de forma espontánea y a intervalos regulares; la frecuencia con que los producen determina la frecuencia de contracción del corazón. [[K1 s. 255]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Un ciclo en el nodo SA: ¿qué canal actúa y cuándo?</h3></div>
    <div data-viz="f57_pace"></div>
    <p class="viz-cap" aria-live="polite"><b>Fase 4 · canales HCN abiertos.</b> La entrada de Na⁺ supera un poco a la salida de K⁺; la membrana se despolariza lentamente desde −60 mV. Pulse «Reproducir». [[K1 s. 256]]</p>
    <p class="viz-foot">Esquemático; los valores de voltaje proceden del libro y el eje de tiempo es representativo.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>Los lugares que pueden actuar como marcapasos son: el <b>nodo SA</b> (unión de la vena cava superior con la aurícula derecha), el <b>nodo AV</b> (entre el tabique interauricular y la válvula tricúspide, justo por encima de la desembocadura del seno coronario), el <b>haz de His</b> (tabique interventricular) y las <b>fibras de Purkinje</b>. Como el nodo SA se activa con una frecuencia mayor que los demás, normalmente es él quien determina la FC. [[K1 s. 256]]</p>
    <p>El <b>potencial marcapasos</b> es la despolarización espontánea de la membrana en el nodo SA desde unos −60 mV hasta el umbral (≈ −40 mV); la velocidad de esa despolarización determina la FC y esta propiedad se denomina <b>automatismo</b>. Históricamente, este fenómeno recibió el nombre de corriente «extraña» (funny), I<sub>f</sub>; hoy se explica porque la entrada de Na⁺ supera a la salida de K⁺. [[K1 s. 256]]</p>
    <p>Intervienen dos corrientes. Los canales activados por hiperpolarización y regulados por nucleótidos cíclicos (<b>HCN</b>) son permeables tanto al Na⁺ como al K⁺ y se abren con la hiperpolarización posterior al potencial de acción. Cuando la membrana alcanza ≈ −50 mV se abren los <b>canales de Ca²⁺ de tipo T (transitorios)</b>; el Ca²⁺ que entra desde el LEC (≈ 1,2 mmol/L) hacia el LIC (≈ 500 nmol/L) acelera la despolarización. En el umbral se abren los canales de Ca²⁺ de tipo L y producen la fase 0; después se cierran los canales HCN y de Ca²⁺ y se abren los canales de K⁺ dependientes del voltaje (fase 3). [[K1 s. 256–257]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d57-iletim">
  <h2>Sistema de conducción</h2>
  <p class="intro">La contracción simultánea de los miocitos ventriculares depende de un sistema de conducción eficaz; el potencial de acción que nace en el nodo SA llega a los ventrículos por una vía determinada. [[K1 s. 257]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Del nodo SA al miocito ventricular</h3></div>
    <div data-viz="f57_iletim"></div>
    <p class="viz-cap" aria-live="polite"><b>Nodo SA.</b> El impulso nace aquí y llega al nodo AV por tres vías internodales. Pulse «Reproducir» o toque una estructura. [[K1 s. 257]]</p>
    <p class="viz-foot">Corte esquemático del corazón; los tiempos de conducción son representativos.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p><b>Vías internodales:</b> anterior (vía de Bachmann; lleva el impulso también a la aurícula izquierda por el haz de Bachmann), media (vía de Wenckebach) y posterior (vía de Thorel). El <b>nodo AV</b> es la única vía fisiológica entre las aurículas y los ventrículos; el resto de la unión está aislado por el anillo fibroso. El nodo AV retrasa la conducción y da tiempo a las aurículas para contraerse; este retraso constituye la mayor parte del intervalo PR. [[K1 s. 257]]</p>
    <p>El <b>haz de His</b> se divide poco después de salir del nodo AV en las ramas derecha e izquierda; la rama izquierda se divide en los fascículos anterior izquierdo y posterior izquierdo. Las ramas forman las <b>fibras de Purkinje</b>, que propagan el impulso con rapidez a los dos ventrículos y sincronizan la contracción, y terminan justo bajo el endocardio. A partir de ahí la conducción la asumen los miocitos: conectados extremo con extremo por <b>discos intercalares</b>, se contraen como un sincitio funcional; las <b>uniones comunicantes</b> situadas junto a los discos pasan el potencial de acción de un miocito a otro. [[K1 s. 257–258]]</p>
  </div>
  <div class="card" style="margin-top:12px"><span class="tag clin">Importancia clínica · vías accesorias</span>
    <p style="margin-top:8px">Las vías accesorias congénitas entre las aurículas y los ventrículos («haz de Kent») pueden hacer que el impulso evite el nodo AV; las arritmias resultantes se denominan <b>síndrome de Wolff–Parkinson–White</b>. Vías similares dentro del propio nodo AV causan la <b>taquicardia por reentrada nodal AV</b>. [[K1 s. 257]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d57-euk">
  <h2>Acoplamiento excitación–contracción, contracción y relajación</h2>
  <p class="intro">En el músculo cardiaco, el aumento del Ca²⁺ intracelular no se debe a la unión física entre el túbulo T, el DHPR y el RyR que se observa en el músculo esquelético, sino a la <b>liberación de Ca²⁺ inducida por Ca²⁺</b>. [[K1 s. 258]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>El recorrido del Ca²⁺: de la entrada a la recaptación</h3></div>
    <div data-viz="f57_euk"></div>
    <p class="viz-cap" aria-live="polite"><b>1 · Despolarización.</b> En el miocito ventricular el potencial de acción desciende por los túbulos T hasta el interior de la célula. Pulse «Siguiente». [[K1 s. 258]]</p>
    <p class="viz-foot">Esquemático; el número de canales y bombas es representativo. Las concentraciones de Ca²⁺ proceden del libro.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>La estructura de la membrana es distinta en los dos tipos de miocito. Los <b>túbulos T del miocito ventricular</b> contienen canales de Ca²⁺ de tipo L (DHPR) y llevan el potencial de acción al interior de la célula. En el <b>miocito auricular</b> los canales de tipo L están en la membrana superficial y el área de membrana aumenta gracias a pequeñas invaginaciones llamadas caveolas. En ambos, la despolarización abre los canales de tipo L; el Ca²⁺ entra desde el LEC al sarcoplasma y abre el RyR del RS, que libera Ca²⁺. Es decir, tanto el DHPR como el RyR funcionan, pero entre ellos no hay unión física. [[K1 s. 258]]</p>
    <p>Lo que sigue es el ciclo de puentes cruzados dependiente de ATP, igual que en el músculo esquelético: el Ca²⁺ se une a la troponina C, la tropomiosina rueda más hacia el fondo del surco entre los filamentos de actina, se descubren los sitios de unión de la miosina, se forman los puentes cruzados y la cabeza de miosina, en el golpe de fuerza, arrastra la actina hacia el centro del sarcómero. El ciclo continúa hasta que el Ca²⁺ citoplásmico desciende durante la repolarización. [[K1 s. 258]]</p>
    <p>La contracción termina cuando el Ca²⁺ se elimina de forma activa: el Ca²⁺ se separa de la troponina C, la tropomiosina vuelve a cubrir el sitio de unión y se produce la relajación. En diástole el Ca²⁺ intracelular es muy bajo (≈ 0,1 μmol/L); lo logran tres mecanismos: la <b>Ca²⁺-ATPasa de la membrana plasmática</b> (lo expulsa con ATP; transporte activo primario), el <b>intercambiador Na⁺/Ca²⁺</b> (expulsa 1 Ca²⁺ contra su gradiente a cambio de la entrada de 3 Na⁺; su energía procede del Na⁺ intracelular que la Na⁺/K⁺-ATPasa mantiene bajo: transporte activo secundario) y la <b>Ca²⁺-ATPasa del retículo sarcoplásmico/endoplásmico</b> (utiliza ATP para devolver el Ca²⁺ al RS). Por eso la relajación diastólica también depende del ATP. [[K1 s. 258]]</p>
  </div>
  <div class="note plain" style="margin-top:12px"><b>Nota del Atlas.</b> El libro da para el Ca²⁺ ionizado intracelular durante la meseta ≈ 500 nmol/L y para el valor diastólico ≈ 0,1 μmol/L (100 nmol/L). El valor correcto del Ca²⁺ citoplásmico en reposo es ≈ 100 nmol/L; los 500 nmol/L deben leerse solo como una forma de expresar lo grande que es el gradiente.</div>
</section>

<section class="wrap blk ders-sec" id="d57-ots">
  <h2>Cómo regula el sistema nervioso autónomo el corazón</h2>
  <p class="intro">Gracias a los canales HCN el corazón genera el potencial de acción incluso sin sistema nervioso; el SNA y los ejes endocrinos regulan la frecuencia (cronotropismo) y la fuerza de contracción (inotropismo). [[K1 s. 258–259]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Vago y simpático: la pendiente del potencial marcapasos</h3></div>
    <div data-viz="f57_ots"></div>
    <p class="viz-cap" aria-live="polite"><b>Reposo · tono vagal.</b> La frecuencia intrínseca del nodo SA es de 90–120 lpm; la descarga vagal continua reduce la FC a 60–80 lpm. Seleccione una situación. [[K1 s. 259]]</p>
    <p class="viz-foot">Esquemático; la FC con estimulación simpática es representativa (el libro no da cifra). Los demás intervalos de FC proceden del libro.</p>
  </div>
  <div class="tbl-wrap" style="margin-top:16px"><table class="tbl">
    <thead><tr><th></th><th>Parasimpático</th><th>Simpático</th></tr></thead>
    <tbody>
      <tr><td><b>Fibras</b></td><td>El vago derecho llega al nodo SA y el izquierdo al nodo AV; se inerva el músculo auricular, no el ventricular (poco efecto sobre la fuerza de contracción). [[K1 s. 259]]</td><td>Fibras posganglionares de la cadena simpática torácica superior (sobre todo T1–T3); en las terminaciones se libera noradrenalina y desde la médula suprarrenal, adrenalina. [[K1 s. 259]]</td></tr>
      <tr><td><b>Receptor</b></td><td>La ACh liberada por la neurona posganglionar se une a un receptor acoplado a proteína G inhibidora; la proteína G se disocia en las subunidades Gαi y Gβγ. [[K1 s. 259]]</td><td>Receptor adrenérgico β1 (acoplado a proteína G): aumentan el AMPc intracelular y la proteína cinasa A. [[K1 s. 259]]</td></tr>
      <tr><td><b>FC</b></td><td>Cronotropismo negativo: Gαi inhibe la adenilato ciclasa → AMPc ↓ → HCN menos abiertos → entrada de Na⁺ ↓ → pendiente del potencial marcapasos ↓. Gβγ abre los canales de K⁺ rectificadores de entrada acoplados a proteína G → salida de K⁺ → hiperpolarización. [[K1 s. 259]]</td><td>Cronotropismo positivo: el AMPc abre los canales HCN → entrada de Na⁺ ↑ → pendiente ↑ → se alcanza antes el umbral. [[K1 s. 259]]</td></tr>
      <tr><td><b>Nodo AV</b></td><td>Velocidad de conducción ↓, retraso AV ↑; una actividad intensa puede detener por completo la conducción. [[K1 s. 259]]</td><td>Velocidad de conducción ↑ (lo contrario del parasimpático). [[K1 s. 259]]</td></tr>
      <tr><td><b>Miocito</b></td><td>Sin efecto en el ventrículo. [[K1 s. 259]]</td><td>Inotropismo positivo: la PKA fosforila los canales de Ca²⁺ de tipo L → entrada de Ca²⁺ en la meseta ↑ → fuerza de contracción ↑. La DPA se acorta: la PKA aumenta la apertura de los canales de K⁺ rectificadores tardíos en la fase 3. [[K1 s. 259]]</td></tr>
    </tbody>
  </table></div>
  <div class="blk-body" style="margin-top:16px">
    <p>Si la conducción del nodo AV se interrumpe por completo, las células marcapasos del haz de His y del sistema de Purkinje se activan con una frecuencia mucho menor, de 15–40 lpm: es el <b>ritmo de escape ventricular</b>. [[K1 s. 259]]</p>
  </div>
  <div class="note plain" style="margin-top:12px"><b>Nota del Atlas.</b> En la clínica, el ritmo de escape de origen en el haz de His (de la unión) suele ser de 40–60 lpm y el ritmo de escape ventricular de origen en Purkinje de 20–40 lpm. El intervalo de 15–40 lpm del libro se corresponde más con este último.</div>
</section>

<section class="wrap blk ders-sec" id="d57-lat">
  <h2>Importancia clínica: toxicidad de los anestésicos locales</h2>
  <p class="intro">Los anestésicos locales bloquean con gran eficacia los canales de Na⁺ rápidos dependientes del voltaje de los nervios periféricos; como existen canales similares en las neuronas del SNC y en los miocitos cardiacos, la toxicidad se conoce desde hace más de 100 años. [[K1 s. 259]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Al subir la concentración plasmática: ¿primero el SNC o primero el corazón?</h3></div>
    <div data-viz="f57_lat"></div>
    <p class="viz-cap" aria-live="polite"><b>Fase excitatoria.</b> Se bloquean los canales de Na⁺ de las interneuronas inhibidoras: acúfenos, entumecimiento perioral, convulsiones. Aumente la concentración. [[K1 s. 260]]</p>
    <p class="viz-foot">Esquemático; el eje de concentración es relativo y el libro no da un valor umbral. El orden y las diferencias entre fármacos proceden del libro.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>La toxicidad se agrupa en tres apartados. <b>Inmunológica:</b> alergia, sobre todo a los anestésicos locales de tipo éster; su metabolito, el ácido para-aminobenzoico, es muy alergénico. La alergia puede ser local (urticaria) o sistémica (anafilaxia). <b>Toxicidad en el SNC:</b> primero una fase excitatoria (bloqueo de las interneuronas inhibidoras) y después, al bloquearse también las interneuronas excitadoras, una fase depresiva: coma, depresión respiratoria. <b>Toxicidad cardiaca:</b> se bloquean los canales de Na⁺ y también los de K⁺ y Ca²⁺; los primeros signos son depresión miocárdica directa y bradicardia, y con concentraciones mayores, fibrilación ventricular refractaria. [[K1 s. 260]]</p>
    <p>Los canales iónicos son <b>estereoespecíficos</b>: un enantiómero es mucho más tóxico que el otro. La levobupivacaína, el enantiómero S puro de la bupivacaína, es menos tóxica para el corazón y el SNC que la bupivacaína racémica. La <b>bupivacaína</b> es claramente más cardiotóxica que los demás anestésicos locales y los signos cardiacos pueden preceder a los del SNC, es decir, puede no haber una «advertencia» antes del colapso circulatorio. La causa es su alta afinidad por los canales de Na⁺ del corazón y que también se une a los canales de Ca²⁺ e impide la liberación de Ca²⁺ desde el RS. [[K1 s. 261]]</p>
    <p>Además del tratamiento de soporte, el tratamiento específico es <b>Intralipid®</b>. Se piensa que actúa como un «sumidero lipídico» que atrae la bupivacaína liposoluble desde el plasma y desde los canales iónicos del corazón; este mecanismo se ha puesto en duda recientemente. [[K1 s. 261]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d57-nakil">
  <h2>Importancia clínica: trasplante cardiaco</h2>
  <p class="intro">El corazón trasplantado queda denervado: carece de inervación tanto simpática como parasimpática. En reposo esto se tolera bien; el automatismo, la autorregulación intrínseca según la ley de Starling y la adrenalina circulante mantienen la función. [[K1 s. 261]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Corazón normal y corazón trasplantado: dos respuestas al mismo estímulo</h3></div>
    <div data-viz="f57_nakil"></div>
    <p class="viz-cap" aria-live="polite"><b>Reposo.</b> Al desaparecer el tono vagal, la FC en reposo del corazón trasplantado es de ≈ 100 lpm. Seleccione una situación. [[K1 s. 261]]</p>
    <p class="viz-foot">Esquemático; la forma de las curvas de FC es representativa; solo el valor de reposo de ≈ 100 lpm procede del libro.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p><b>Consecuencias fisiológicas:</b> pérdida del tono vagal (FC en reposo ≈ 100 lpm); pérdida de los reflejos cardiovasculares (no se produce la respuesta habitual a la laringoscopia ni a la tracción del peritoneo; la caída de la resistencia vascular sistémica que provocan los fármacos anestésicos se tolera mal y, si no se mantiene la precarga, puede aparecer una hipotensión grave); respuesta atenuada al ejercicio (la FC aumenta despacio con el ejercicio y desciende despacio con el reposo; normalmente el cambio es rápido). Las catecolaminas circulantes liberadas por la médula suprarrenal provocan esta respuesta lenta al activar los receptores β1; el reflejo de Bainbridge también puede contribuir. [[K1 s. 261]]</p>
    <p><b>Consecuencias farmacológicas:</b> la atropina y el glicopirrolato son ineficaces; son antagonistas competitivos del receptor muscarínico M2 de ACh y no hay ACh que antagonizar. Para aumentar la FC puede usarse isoprenalina. El efecto de la adrenalina y la noradrenalina está aumentado: la denervación simpática aumenta el número de receptores β1 (regulación al alza). [[K1 s. 261]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d57-p1">
  <h2>En la Part I</h2>
  <p class="intro">Lo que se pregunta en los MTF: los valores regionales del PMR y los canales Kir, los canales de las cinco fases y su correspondencia en el ECG, el PRA y el PRR, las clases de Vaughan Williams, el potencial marcapasos y los HCN, las vías de conducción, la liberación de Ca²⁺ inducida por Ca²⁺ y la recaptación de Ca²⁺, el mecanismo de los efectos vagal y simpático, la toxicidad de los AL, las respuestas farmacológicas del corazón trasplantado. Las preguntas siguientes se han escrito para este atlas.</p>
  <div class="viz"><div data-viz="mtf" data-q="fiz57-1"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="fiz57-2"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="fiz57-3"></div></div>
</section>

<section class="wrap blk ders-sec" id="d57-p2">
  <h2>En la Part II (SOE 1)</h2>
  <div class="card soe-soru"><span class="tag basic">Pregunta inicial · ejemplo</span><p style="margin-top:10px;font-size:18px"><b>«¿Podría dibujar el potencial de acción de un miocito ventricular y explicar sus fases? ¿En qué se diferencia de él el potencial de acción de la célula del nodo SA y cómo lo modifica el sistema nervioso autónomo?»</b></p><p class="small muted" style="margin-top:6px">Pregunta escrita para este atlas, similar a la apertura de un SOE 1. Tiempo de preparación: 10 minutos.</p></div>
  <h3 style="margin:18px 0 10px">Esquema de respuesta</h3>
  <ol class="iskelet">
    <li><b>PMR.</b> Diferencia de concentración de K⁺ y Na⁺ + alta permeabilidad al K⁺ por los canales Kir; ventrículo y Purkinje −90, aurícula −70, nodo SA ≈ −50 mV e inestable. [[K1 s. 252]]</li>
    <li><b>Fases 0–1.</b> Umbral ≈ −65 mV; canales de Na⁺ rápidos, retroalimentación positiva, ≈ +20 mV; inactivación de los canales de Na⁺ + I<sub>to</sub>. En total 1–2 ms, QRS. [[K1 s. 253–254]]</li>
    <li><b>Fases 2–4.</b> Meseta ≈ 200 ms: entrada de Ca²⁺ por canales de tipo L, salida de K⁺ por canales rectificadores tardíos lentos, Kir cerrado (ST). Fase 3 ≈ 50 ms: inactivación de los canales de Ca²⁺, I<sub>Kr</sub>/I<sub>Ks</sub>, Kir se reabre (T). Fase 4: Kir, Na⁺/K⁺-ATPasa, intercambiador Na⁺/Ca²⁺. [[K1 s. 253–255]]</li>
    <li><b>Importancia.</b> PRA ≈ 200 ms → no hay tetania y se preserva el llenado diastólico; en el PRR hace falta un estímulo fuerte. A 75 lpm la DPA es ≈ 250 y a 200 lpm ≈ 150 ms → QTc. [[K1 s. 254–255]]</li>
    <li><b>Nodo SA.</b> Inestable en −60 mV; HCN (entrada de Na⁺ &gt; salida de K⁺), apertura de canales de Ca²⁺ de tipo T a −50 mV, umbral −40 mV; fase 0 con entrada de Ca²⁺ por canales de tipo L, fase 3 con K⁺. Pendiente = FC = automatismo. [[K1 s. 256–257]]</li>
    <li><b>Vago.</b> ACh → Gαi (AMPc ↓, pendiente ↓) + Gβγ (canal de K⁺, hiperpolarización); intrínseca 90–120 → 60–80 lpm; retraso AV ↑. [[K1 s. 259]]</li>
    <li><b>Simpático.</b> β1 → AMPc/PKA: pendiente ↑, fosforilación de los canales de Ca²⁺ de tipo L (inotropismo), rectificador tardío ↑ (DPA se acorta), conducción AV ↑. [[K1 s. 259]]</li>
  </ol>
  <div class="cols" style="margin-top:16px">
    <div class="note"><b>Dibuje.</b> La guía recomienda empezar la respuesta con un diagrama [[S6 s. 11]]. En un mismo eje de voltaje (de −90 a +20 mV) dibuje el potencial de acción ventricular, numere las fases 0–4, marque el umbral (−65 mV) y escriba el nombre del canal en cada fase. A su lado añada el potencial del nodo SA (fase 4 con pendiente de −60 → −40 mV); muestre el efecto vagal con una pendiente menor y el simpático con una mayor. [[K1 s. 253–260]]</div>
    <div class="note plain"><b>Posibles preguntas adicionales.</b> ¿Por qué el músculo cardiaco no se tetaniza? ¿En qué se diferencia del potencial de acción nervioso? ¿Cómo empieza y cómo termina la contracción? ¿Cuál es la función del nodo AV? ¿Por qué la bupivacaína es más cardiotóxica? ¿Cómo trataría la bradicardia en un corazón trasplantado? Todas las respuestas están en las secciones anteriores. [[K1 s. 255–261]]</div>
  </div>
</section>

<section class="wrap blk ders-sec" id="d57-ozet">
  <h2>Resumen</h2>
  <ul class="ozet">
    <li>El músculo cardiaco es estriado y tiene sistema sarcotubular (como el esquelético), es involuntario y forma un sincitio funcional con las uniones comunicantes (como el liso). [[K1 s. 252]]</li>
    <li>Los canales Kir establecen el PMR: ventrículo y Purkinje −90, aurícula −70, nodo SA ≈ −50 mV. [[K1 s. 252]]</li>
    <li>Potencial de acción ventricular: fase 0 por Na⁺, fase 1 por I<sub>to</sub>, meseta de ≈ 200 ms por la entrada de Ca²⁺ a través de canales de tipo L, fase 3 por la salida de K⁺ a través de canales rectificadores tardíos; se acorta al aumentar la FC. [[K1 s. 253–255]]</li>
    <li>El PRA dura ≈ 200 ms y la contracción ≈ 300 ms; el segundo estímulo solo puede producir respuesta cuando la contracción casi ha terminado y el corazón no se tetaniza. [[K1 s. 255, 258]]</li>
    <li>En el nodo SA las corrientes HCN y de Ca²⁺ de tipo T llevan la membrana de −60 al umbral de −40 mV; la pendiente determina la FC. [[K1 s. 256–257]]</li>
    <li>Conducción: SA → tres vías internodales → nodo AV (retraso, PR) → His → ramas y fascículos → Purkinje → discos intercalares y uniones comunicantes. [[K1 s. 257–258]]</li>
    <li>El Ca²⁺ que entra por el canal de tipo L abre el RyR (liberación de Ca²⁺ inducida por Ca²⁺); la relajación depende del ATP mediante PMCA, el intercambiador Na⁺/Ca²⁺ y SERCA. [[K1 s. 258]]</li>
    <li>El vago reduce la pendiente e hiperpolariza la membrana; β1 aumenta la pendiente, la entrada de Ca²⁺ y la conducción AV; la bupivacaína puede causar cardiotoxicidad sin advertencia y el corazón trasplantado no responde a la atropina. [[K1 s. 259–261]]</li>
  </ul>
  <div data-viz="tamam" data-bolum="57"></div>
  <nav class="ders-gec" aria-label="Entre capítulos">
    <a href="#/dersler/fizyoloji/56">← Capítulo 56 · Músculo liso</a>
    <a href="#/dersler/fizyoloji/58">Siguiente: Capítulo 58 · Electrocardiograma →</a>
  </nav>
</section>`,
};
