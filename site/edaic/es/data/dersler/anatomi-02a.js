VERI.sorular = VERI.sorular || {};
VERI.sorular['an02a-1'] = {
  no: 1, kok: 'Pericardio y superficie externa del corazón', kagit: 'Paper A · Anatomía', kaynak: '[[K5 s. 81–84]]',
  onermeler: [
    { t: 'El seno oblicuo se sitúa delante de la aurícula izquierda.', d: false, n: 'La aurícula izquierda forma la pared anterior del seno oblicuo. [[K5 s. 81]]' },
    { t: 'La base del pericardio fibroso se fija al centro tendinoso del diafragma.', d: true, n: 'Por esta unión, en la inspiración profunda el diafragma tira del corazón hacia abajo. [[K5 s. 81]]' },
    { t: 'El ventrículo derecho forma el borde derecho del corazón.', d: false, n: 'El borde derecho pertenece por completo a la aurícula derecha. [[K5 s. 82]]' },
    { t: 'El seno transverso queda detrás de la aorta ascendente.', d: true, n: 'La aorta y el tronco pulmonar limitan el seno por delante. [[K5 s. 81]]' },
    { t: 'La base del corazón la forma principalmente la aurícula derecha.', d: false, n: 'La mayor parte de la base corresponde a la aurícula izquierda, que recibe las venas pulmonares. [[K5 s. 83–84]]' },
  ],
};
VERI.sorular['an02a-2'] = {
  no: 2, kok: 'Cavidades, válvulas y conducción', kagit: 'Paper A · Anatomía', kaynak: '[[K5 s. 85–88]]',
  onermeler: [
    { t: 'La banda moderadora lleva la rama derecha al músculo ventricular.', d: true, n: 'La banda se extiende desde el tabique hasta la pared anterior del ventrículo derecho. [[K5 s. 85]]' },
    { t: 'La valva posterior de la válvula mitral es mayor que la anterior.', d: false, n: 'La mayor de las dos valvas mitrales es la anterior. [[K5 s. 85]]' },
    { t: 'La válvula pulmonar tiene una valva posterior y dos anteriores.', d: true, n: 'Las dos valvas anteriores se denominan derecha e izquierda. [[K5 s. 85]]' },
    { t: 'El nodo auriculoventricular se sitúa justo por encima del orificio del seno coronario.', d: true, n: 'El nodo se halla sobre esta abertura, en el tabique interauricular. [[K5 s. 88]]' },
    { t: 'La superficie interna del infundíbulo del ventrículo derecho es lisa.', d: true, n: 'Las trabéculas están en la vía de entrada y la superficie lisa en la vía de salida. [[K5 s. 85]]' },
  ],
};
VERI.sorular['an02a-3'] = {
  no: 3, kok: 'Circulación coronaria y anatomía de superficie', kagit: 'Paper A · Anatomía', kaynak: '[[K5 s. 89–92]]',
  onermeler: [
    { t: 'La vena cardiaca magna discurre por el surco interventricular inferior.', d: false, n: 'La vena magna sigue el surco interventricular anterior y la vena media, el inferior. [[K5 s. 90]]' },
    { t: 'La arteria coronaria derecha nace del seno aórtico anterior.', d: true, n: 'Desde este seno avanza hacia delante, entre el tronco pulmonar y la aurícula derecha. [[K5 s. 89]]' },
    { t: 'El latido de la punta se halla en el quinto espacio intercostal izquierdo, a 9 cm de la línea media.', d: true, n: 'Este punto es el vértice inferior izquierdo del cuadrilátero que delimita la proyección del corazón en la pared torácica. [[K5 s. 90]]' },
    { t: 'La vena cardiaca anterior desemboca en el seno coronario.', d: false, n: 'La vena cardiaca anterior drena directamente en la aurícula derecha. [[K5 s. 90]]' },
    { t: 'En la radiografía PA, el botón aórtico corresponde al cayado aórtico visto en la dirección de su eje.', d: true, n: 'Este abultamiento está justo encima del corazón, en el borde izquierdo del mediastino. [[K5 s. 92]]' },
  ],
};

const AN02A_NAV = [
  ['perikard','Pericardio'], ['yuzler','Caras del corazón'], ['bosluklar','Cavidades y válvulas'],
  ['klinik','ETE y catéter'], ['ileti','Conducción'], ['koroner','Arterias coronarias'], ['donus','Retorno venoso'], ['sinus','Seno coronario'],
  ['izdusum','Superficie y radiografía'], ['p1','Part I'], ['p2','Part II'], ['ozet','Resumen'],
];
SAYFALAR['dersler/anatomi/02a'] = {
  grup: 'dersler', eyebrow: 'Anatomía · Capítulo 2 · Lección 02a', baslik: 'Pericardio y corazón',
  lede: 'Al mirar el corazón de frente, el ventrículo derecho ocupa la mayor superficie. [[K5 s. 83]] Detrás se sitúa la aurícula izquierda, en la que desembocan las cuatro venas pulmonares. [[K5 s. 83–85]]',
  html: `
<nav class="wrap ders-nav" aria-label="En esta lección">${AN02A_NAV.map(([id, ad], i) => `<button type="button" data-scroll="an02a-${id}"><span>${String(i+1).padStart(2,'0')}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="an02a-perikard">
<h2>Pericardio y los dos senos</h2>
<p class="intro">El pericardio fibroso envuelve el corazón y las raíces de los grandes vasos en forma de cono. [[K5 s. 81]]</p>
<div class="viz"><h3>¿Qué capas se atraviesan de fuera adentro?</h3><div data-viz="an02a_katman"></div><p class="viz-cap" aria-live="polite"></p></div>
<div class="note plain"><b>Nota del Atlas.</b> El libro describe la cavidad pericárdica sana como vacía, pero fisiológicamente entre las dos hojas serosas hay una fina película de líquido seroso que facilita el deslizamiento. [[K5 s. 81]]</div>
<div class="cols"><div class="card"><h3>Tres puntos de fijación</h3><ul>
<li>En el vértice, el saco se fusiona con la adventicia de los grandes vasos a la altura del ángulo de Louis. [[K5 s. 81]]</li>
<li>Por delante, el ligamento esternopericárdico fibroso y laxo une el saco a la cara posterior del esternón. [[K5 s. 81]]</li>
<li>La base se une al centro tendinoso del diafragma. [[K5 s. 81]]</li></ul></div>
<div class="card"><h3>Relaciones del saco</h3><ul>
<li><b>Anterior.</b> Cuerpo del esternón, cartílagos costales 3.º–6.º a ambos lados y bordes anteriores delgados de los pulmones. [[K5 s. 81]]</li>
<li><b>Lateral.</b> Pleura mediastínica y nervio frénico. [[K5 s. 81]]</li>
<li><b>Posterior.</b> Esófago, aorta descendente, bronquios y cuerpos vertebrales T5–T8. [[K5 s. 81]]</li></ul></div></div>
<p>En la inspiración profunda el corazón desciende junto con el diafragma. [[K5 s. 81]] Durante el embarazo, en caso de distensión abdominal y en personas bajas y corpulentas, un diafragma elevado se asocia a una posición más transversal del corazón. [[K5 s. 81]] El corazón está más alto en decúbito y más bajo en bipedestación. [[K5 s. 81]]</p>
<p>Cuando el órgano empuja hacia dentro el saco seroso fetal, se forman dos hojas. [[K5 s. 81]] Esta disposición, que también se observa en la pleura, el peritoneo y la túnica vaginal, explica que las hojas del pericardio se continúen entre sí en las raíces de los grandes vasos. [[K5 s. 81]]</p>
<div class="cols"><div class="card"><h3>Seno transverso · paso</h3><p>El límite anterior lo forman la aorta y el tronco pulmonar, y el posterior, la vena cava superior y la aurícula izquierda. [[K5 s. 81]] Cuando el tubo cardiaco fetal adopta forma de S, el ventrículo y el tronco pasan por delante de la aurícula y de la cava, y entre ellos queda el seno transverso. [[K5 s. 81–82]] En el esquema del plegamiento se ven también, junto con la aurícula y el ventrículo, el seno venoso, el bulbo cardiaco y el tronco arterioso. [[K5 s. 82]]</p></div>
<div class="card"><h3>Seno oblicuo · receso</h3><p>El receso entre la parte posterior de la aurícula izquierda y el pericardio está limitado a cada lado por dos venas pulmonares. [[K5 s. 81]] La vena cava inferior participa en el límite derecho e inferior. [[K5 s. 81]]</p><p>Al principio, una única vena pulmonar atraviesa el mesocardio dorsal y lleva a la aurícula izquierda la sangre recogida de ambos pulmones. [[K5 s. 81]] Cuando el tronco venoso se incorpora a la aurícula, cuatro venas atraviesan la cavidad pericárdica y entre ellas queda el receso. [[K5 s. 81]] Si se extrae el corazón y se mira el saco desde delante, se distinguen las venas pulmonares superior e inferior derechas e izquierdas, la arteria pulmonar izquierda y el bronquio izquierdo. [[K5 s. 82]]</p></div></div></section>

<section class="wrap blk ders-sec" id="an02a-yuzler"><h2>Bordes y caras del corazón</h2>
<p class="intro">El corazón es un cono irregular, situado de forma oblicua en el centro del mediastino. [[K5 s. 82]]</p>
<div class="viz"><h3>Localice las cavidades en la vista anterior</h3><div data-viz="an02a_on"></div><p class="viz-cap" aria-live="polite"></p></div>
<div class="an02a-cift"><div><h3>Siga los bordes</h3><ul>
<li>El <b>borde derecho</b> corresponde por completo a la aurícula derecha. [[K5 s. 82]]</li>
<li>El <b>borde izquierdo</b> lo forma en su mayor parte el ventrículo izquierdo y, en una pequeña parte, la orejuela izquierda. [[K5 s. 82]]</li>
<li>En el <b>borde inferior</b> predomina el ventrículo derecho, y también participan la parte inferior de la aurícula derecha y el vértice del ventrículo izquierdo. [[K5 s. 82]]</li></ul></div>
<div><h3>Separe las caras mediante los surcos</h3><ul>
<li>En la <b>cara anterior</b>, el surco auriculoventricular vertical separa el ventrículo derecho de la aurícula derecha, y el surco interventricular anterior lo separa del ventrículo izquierdo. [[K5 s. 83]]</li>
<li>En la <b>cara diafragmática</b>, los dos ventrículos quedan a ambos lados del surco interventricular posterior, y la parte de la aurícula derecha que recibe la vena cava inferior también participa en esta cara. [[K5 s. 83]]</li>
<li>La <b>base</b> es la cara posterior, de forma cuadrilátera. [[K5 s. 83–84]] La forman en su mayor parte la aurícula izquierda con los orificios de las venas pulmonares y, en el resto, la aurícula derecha. [[K5 s. 83–84]]</li></ul></div></div>
<p>En la vista posterior se distinguen las ramas del cayado aórtico: tronco braquiocefálico, carótida común izquierda y subclavia izquierda. [[K5 s. 83]] También se señalan en esta vista la vena ácigos, la vena cava superior y la arteria pulmonar derecha. [[K5 s. 83]]</p></section>

<section class="wrap blk ders-sec" id="an02a-bosluklar"><h2>Cavidades y válvulas</h2>
<p class="intro">En los ventrículos, las cuerdas tendinosas unen las valvas de las válvulas auriculoventriculares con los músculos papilares. [[K5 s. 85]]</p>
<div class="viz"><h3>De la valva mitral al músculo papilar</h3><div data-viz="an02a_mitral"></div><p class="viz-cap" aria-live="polite"></p></div>
<div class="cols"><div class="card"><h3>Aurícula derecha</h3>
<p>La vena cava superior desemboca en la parte superoposterior, y la vena cava inferior y el seno coronario, en la parte inferior. [[K5 s. 84–85]] La parte anterior recibe la vena cardiaca anterior, que drena la mayor parte de la cara anterior del corazón. [[K5 s. 85]]</p>
<p>El relieve interno casi vertical entre las cavas, la <b>cresta terminal</b>, corresponde al surco terminal poco profundo de la cara externa. [[K5 s. 85]] La pared lisa situada detrás se desarrolla a partir del seno venoso, y la pared rugosa de delante procede de la aurícula fetal y se extiende hasta la orejuela. [[K5 s. 85]]</p>
<p>Los orificios de la vena cava inferior y del seno coronario tienen válvulas rudimentarias. [[K5 s. 85]] La válvula de la cava se continúa con el anillo oval que rodea la fosa oval, una depresión poco profunda del tabique. [[K5 s. 85]] La depresión señala el lugar del foramen oval fetal. [[K5 s. 85]]</p></div>
<div class="card"><h3>Aurícula izquierda</h3><p>Es algo menor que la derecha y tiene la pared algo más gruesa. [[K5 s. 85]] Las cuatro venas pulmonares desembocan en la parte superior de la pared posterior. [[K5 s. 85]] La depresión poco profunda del tabique se encuentra frente a la fosa oval del lado derecho. [[K5 s. 85]]</p><p>La pared de la cavidad principal es lisa, mientras que dentro de la orejuela los músculos pectíneos subyacentes forman relieves. [[K5 s. 85]]</p></div></div>
<h3>Vías de entrada y de salida del ventrículo derecho</h3>
<ul><li><b>Entrada.</b> Desde la aurícula derecha se pasa a la válvula tricúspide vertical. [[K5 s. 85]] El orificio admite tres dedos y las bases de las tres valvas triangulares en forma de aleta (medial, anterior e inferior) se fijan al anillo fibroso. [[K5 s. 85]]</li>
<li><b>Pared interna.</b> Las trabéculas carnosas son relieves musculares irregulares. [[K5 s. 85]] De algunas de estas trabéculas se proyectan hacia la cavidad los músculos papilares. Sus cuerdas tendinosas se fijan a los bordes libres de las valvas tricúspides. [[K5 s. 85]] La banda moderadora cruza la cavidad desde el tabique hasta la pared anterior y lleva la rama derecha del haz de conducción al músculo ventricular. [[K5 s. 85]]</li>
<li><b>Salida.</b> La cresta infundibuloventricular, entre los dos orificios, separa la entrada de la salida. [[K5 s. 85]] El infundíbulo, de pared lisa, se dirige hacia arriba y a la derecha, hacia el tronco pulmonar. [[K5 s. 85]] Las valvas de la válvula pulmonar interpuesta son posterior, anterior derecha y anterior izquierda. [[K5 s. 85]]</li></ul>
<h3>Vías de entrada y de salida del ventrículo izquierdo</h3>
<ul><li><b>Entrada.</b> La comunicación con la aurícula izquierda la proporciona el orificio mitral, que admite dos dedos. [[K5 s. 85]]</li>
<li><b>Pared interna.</b> Las gruesas trabéculas carnosas dejan paso al vestíbulo fibroso justo por debajo del orificio aórtico. [[K5 s. 85]]</li>
<li><b>Salida.</b> Las tres valvas semilunares de la válvula aórtica ocupan las posiciones derecha posterior, izquierda posterior y anterior. [[K5 s. 85]] Las dilataciones situadas justo por encima de ellas son los senos aórticos. [[K5 s. 85–86]] El orificio de la arteria coronaria derecha está en el seno anterior y el de la izquierda, en el seno posterior izquierdo. [[K5 s. 86]]</li></ul></section>

<section class="wrap blk ders-sec" id="an02a-klinik"><h2>Evaluar el corazón desde el esófago y desde el interior de los vasos</h2>
<p class="intro">La ecocardiografía transesofágica (ETE) muestra en tiempo real la estructura, el tamaño y el movimiento de las paredes del corazón. [[K5 s. 86]]</p>
<div class="viz"><h3>Recorrido del catéter de arteria pulmonar</h3><div data-viz="an02a_kateter"></div><p class="viz-cap" aria-live="polite"></p></div>
<p>La ETE, cada vez más utilizada en quirófano y en cuidados intensivos, informa sobre todas las estructuras y funciones cardiacas. [[K5 s. 86]] Es muy sensible para detectar un trombo en la aurícula izquierda y también puede ayudar a evaluar el estado funcional de la aorta y de las arterias pulmonares. [[K5 s. 86]]</p>
<p>En pacientes de alto riesgo, la ETE se utiliza con frecuencia en la cirugía de derivación coronaria, la sustitución valvular y la cirugía del aneurisma toracoabdominal. [[K5 s. 86]] En el ejemplo de ETE del libro se distinguen la aorta y los dos ventrículos, y se muestra la posición de la sonda respecto al corazón. [[K5 s. 87]]</p>
<p>Aunque el catéter de arteria pulmonar se utiliza menos que antes, conserva su lugar en pacientes seleccionados en quirófano y en cuidados intensivos. [[K5 s. 86]] En el ejemplo del libro, el catéter colocado se ve en la radiografía de tórax anteroposterior. [[K5 s. 88]]</p></section>

<section class="wrap blk ders-sec" id="an02a-ileti"><h2>¿Cómo llega el impulso desde la aurícula derecha al músculo ventricular?</h2>
<p class="intro">Los nodos del sistema de conducción y el haz auriculoventricular están formados por músculo cardiaco especializado. [[K5 s. 88]]</p>
<div class="viz"><h3>Siga el recorrido del impulso</h3><div data-viz="an02a_ileti"></div><p class="viz-cap" aria-live="polite"></p></div>
<p>El surco auriculoventricular fibroadiposo separa el miocardio auricular del miocardio ventricular. [[K5 s. 84]] En el esquema de conducción, el haz y sus ramas se representan aislados, y las fibras de Purkinje excitan el músculo ventricular. [[K5 s. 84]]</p>
<div class="cols"><div class="card"><h3>Arterias de los nodos</h3><p>La sangre del nodo sinoauricular procede de la arteria coronaria derecha en aproximadamente el 65% de los casos y, en el resto, generalmente de la rama circunfleja de la arteria coronaria izquierda. [[K5 s. 89]] La arteria coronaria derecha irriga el nodo auriculoventricular en el 80% de las personas. [[K5 s. 89]]</p></div>
<div class="card"><h3>Inervación autónoma</h3><p>Las fibras procedentes del vago (cardioinhibidoras) y de los ganglios simpáticos cervicales y torácicos superiores (cardioaceleradoras) llegan al corazón a través de los plexos cardiacos superficial y profundo. [[K5 s. 90]]</p></div></div></section>

<section class="wrap blk ders-sec" id="an02a-koroner"><h2>Arterias coronarias</h2>
<p class="intro">Las dos arterias coronarias que irrigan el miocardio nacen de distintos senos aórticos y sus ramas se encuentran en los surcos del corazón. [[K5 s. 86]] [[K5 s. 89]]</p>
<div class="viz"><h3>Del seno aórtico a las ramas coronarias</h3><div data-viz="an02a_arter"></div><p class="viz-cap" aria-live="polite"></p></div>
<h3>¿Qué irriga cada una?</h3>
<div class="tbl-wrap"><table class="tbl"><thead><tr><th>Región</th><th>Arteria</th></tr></thead><tbody>
<tr><th>Nodo sinoauricular</th><td>Coronaria derecha en aproximadamente el 65% de los casos. En el resto, generalmente la circunfleja. [[K5 s. 89]]</td></tr>
<tr><th>Nodo auriculoventricular</th><td>Coronaria derecha en el 80% de los casos. [[K5 s. 89]]</td></tr>
<tr><th>Cara anterior de ambos ventrículos</th><td>Arteria interventricular anterior. [[K5 s. 89]]</td></tr>
<tr><th>Borde inferior</th><td>Rama marginal de la coronaria derecha. [[K5 s. 89]]</td></tr>
<tr><th>Lugares de anastomosis</th><td>Surco interventricular inferior y proximidad del vértice. [[K5 s. 89]]</td></tr>
</tbody></table></div>
<div class="note plain"><b>Nota del Atlas.</b> El libro atribuye la rama interventricular inferior únicamente a la arteria coronaria derecha; esta rama nace con más frecuencia de la derecha y, en una minoría, de la circunfleja, y la arteria que la origina se considera «dominante». Las anastomosis de los surcos no proporcionan un flujo colateral suficiente en una oclusión brusca; las ramas coronarias se comportan funcionalmente como arterias terminales. [[K5 s. 89]]</div>
</section>

<section class="wrap blk ders-sec" id="an02a-donus"><h2>Retorno venoso del miocardio</h2>
<ul>
<li><b>Seno coronario.</b> La mayor parte de la sangre venosa del corazón llega a la aurícula derecha por las venas que acompañan a las arterias coronarias. [[K5 s. 89]] El seno coronario discurre por el surco auriculoventricular posterior y desemboca justo a la izquierda del orificio de la vena cava inferior. [[K5 s. 90]]</li>
<li><b>Vena cardiaca anterior.</b> La vena que drena la mayor parte de la cara anterior cruza el surco auriculoventricular anterior y la arteria coronaria derecha, y desemboca directamente en la aurícula derecha. [[K5 s. 90]]</li>
<li><b>Retorno directo.</b> El resto de la sangre vuelve directamente a la cavidad cardiaca por venas pequeñas. [[K5 s. 89]]</li>
</ul>
<div class="viz"><h3>¿Por dónde desemboca una vena pequeña en la cavidad cardiaca?</h3><div data-viz="an02a_ven"></div><p class="viz-cap" aria-live="polite"></p></div>
</section>

<section class="wrap blk ders-sec" id="an02a-sinus"><h2>Seno coronario y sus afluentes</h2>
<div class="viz"><h3>Localice el seno en la vista posterior</h3><div data-viz="an02a_arka"></div><p class="viz-cap" aria-live="polite"></p></div>
<p>En la cara posterior, las dos cavas, que convergen en dirección vertical, desembocan en la aurícula derecha. [[K5 s. 83–85]] Si sigue el trayecto transversal bajo la aurícula izquierda, encontrará el seno coronario, que discurre por el surco auriculoventricular posterior. [[K5 s. 83]] [[K5 s. 90]]</p>
<h3>Las cuatro venas que se unen al seno coronario</h3>
<div class="tbl-wrap"><table class="tbl"><thead><tr><th>Vena</th><th>Trayecto</th></tr></thead><tbody>
<tr><th>Vena cardiaca magna</th><td>Surco interventricular anterior. [[K5 s. 90]]</td></tr>
<tr><th>Vena cardiaca media</th><td>Surco interventricular inferior. [[K5 s. 90]]</td></tr>
<tr><th>Vena cardiaca parva</th><td>En el borde inferior, junto con la arteria marginal. [[K5 s. 90]]</td></tr>
<tr><th>Vena oblicua</th><td>Desciende oblicuamente por detrás de la aurícula izquierda y desemboca cerca del extremo izquierdo del seno. [[K5 s. 90]]</td></tr>
</tbody></table></div></section>

<section class="wrap blk ders-sec" id="an02a-izdusum"><h2>De la pared torácica a la radiografía PA</h2>
<p class="intro">El límite externo del corazón en la pared torácica se traza uniendo cuatro puntos. [[K5 s. 90–91]]</p>
<div class="viz"><h3>Sitúe los cuatro vértices</h3><div data-viz="an02a_yuzey"></div><p class="viz-cap" aria-live="polite"></p></div>
<p>El borde derecho del cuadrilátero lo forma la aurícula derecha y casi todo el borde izquierdo, el ventrículo izquierdo. [[K5 s. 90]] A lo largo del borde inferior se identifican principalmente el ventrículo derecho y la parte apical del ventrículo izquierdo. [[K5 s. 90]]</p>
<h3>Silueta cardiaca en la radiografía posteroanterior (PA)</h3>
<p>El corazón y los grandes vasos forman la mayor parte de la sombra mediastínica. [[K5 s. 91]] Normalmente, el diámetro transversal del corazón no debe superar la mitad de la anchura del tórax, pero la constitución corporal y la posición del corazón influyen notablemente en este diámetro. [[K5 s. 91–92]] La silueta de un corazón vertical es larga y estrecha, y la de un corazón horizontal, ancha y redondeada. [[K5 s. 92]]</p>
<ul><li><b>Contorno derecho, de arriba abajo.</b> Vena braquiocefálica derecha, vena cava superior, aurícula derecha. [[K5 s. 91–92]]</li>
<li><b>Contorno izquierdo, de arriba abajo.</b> El cayado aórtico visto en la dirección de su eje forma el botón aórtico, justo por encima del corazón. [[K5 s. 92]] Debajo se distinguen sucesivamente el tronco pulmonar (o el infundíbulo del ventrículo derecho), la orejuela izquierda y el ventrículo izquierdo. [[K5 s. 92]]</li>
<li><b>Contorno inferior.</b> Las sombras del corazón y del diafragma se unen en el centro y, a los lados, se separan por los ángulos cardiofrénicos. [[K5 s. 92]]</li></ul></section>

<section class="wrap blk ders-sec" id="an02a-p1"><h2>Part I · Verdadero/Falso múltiple</h2><p>Evalúe cada afirmación por separado y, a continuación, compruebe la justificación de su respuesta.</p>
<div class="viz"><div data-viz="mtf" data-q="an02a-1"></div></div>
<div class="viz"><div data-viz="mtf" data-q="an02a-2"></div></div>
<div class="viz"><div data-viz="mtf" data-q="an02a-3"></div></div></section>
<section class="wrap blk ders-sec" id="an02a-p2"><h2>Part II · SOE 1 · Anatomía aplicada</h2>
<div class="card soe-soru"><span class="tag basic">Pregunta inicial</span><p>Durante una intervención cardiaca, sigue mediante ETE el trayecto de un catéter de arteria pulmonar situado en la vena cava superior. Explique qué cavidades, válvulas y estructuras distintivas encontrará hasta llegar al tronco pulmonar.</p></div>
<h3>Esquema de respuesta</h3><ol class="iskelet">
<li>La vena cava superior desemboca en la parte superoposterior de la aurícula derecha. [[K5 s. 84–85]]</li>
<li>Describa la cresta terminal entre las cavas y la fosa oval en el tabique. [[K5 s. 85]]</li>
<li>Por el orificio tricúspide vertical se pasa al ventrículo derecho; las valvas son medial, anterior e inferior. [[K5 s. 85]]</li>
<li>En la vía de entrada, describa las trabéculas, los músculos papilares y las cuerdas que llegan a las valvas. [[K5 s. 85]]</li>
<li>Más allá de la cresta infundibuloventricular, siga la vía de salida de pared lisa. [[K5 s. 85]]</li>
<li>Tras atravesar la válvula pulmonar, el catéter llega al tronco pulmonar. [[K5 s. 85–86]]</li></ol>
<div class="cols"><div class="note"><b>Dibuje.</b> Dibuje la aurícula derecha y el ventrículo derecho abiertos. Señale los orificios de las cavas, las dos válvulas y la banda moderadora que va del tabique a la pared anterior. [[K5 s. 84–85]]</div>
<div class="note plain"><b>Posibles preguntas adicionales</b><ul><li>¿Dónde está el orificio del seno coronario y en qué posición se encuentra el nodo auriculoventricular respecto a él? [[K5 s. 88]] [[K5 s. 90]]</li><li>¿A qué hallazgo es especialmente sensible la ETE en la aurícula izquierda? [[K5 s. 86]]</li><li>¿Qué arteria coronaria irriga con más frecuencia los nodos sinoauricular y auriculoventricular? [[K5 s. 89]]</li></ul></div></div></section>
<section class="wrap blk ders-sec" id="an02a-ozet"><h2>Resumen</h2><ul class="ozet">
<li>Busque el seno transverso detrás de las raíces arteriales y el seno oblicuo detrás de la aurícula izquierda. [[K5 s. 81]]</li>
<li>La mayor parte de la cara anterior es el ventrículo derecho y la mayor parte de la base, la aurícula izquierda. [[K5 s. 83–84]]</li>
<li>La cresta infundibuloventricular separa las trabéculas de la entrada del ventrículo derecho del infundíbulo liso de su salida. [[K5 s. 85]]</li>
<li>El impulso pasa del nodo del tabique interauricular al haz de His y, después, al músculo ventricular por las dos ramas. [[K5 s. 88]]</li>
<li>La arteria coronaria derecha irriga el nodo sinoauricular en aproximadamente el 65% de los casos y el nodo auriculoventricular, en el 80%. [[K5 s. 89]]</li>
<li>El destino común del seno coronario y de la vena cardiaca anterior es la aurícula derecha. [[K5 s. 90]]</li>
<li>Marque el latido de la punta en el quinto espacio intercostal izquierdo, a 9 cm de la línea media. [[K5 s. 90]]</li></ul>
<div data-viz="tamam" data-modul="anatomi" data-bolum="02a"></div>
<nav class="ders-gec" aria-label="Entre lecciones"><a href="#/dersler/anatomi/01f">← Diafragma</a><a href="#/dersler/anatomi/02b">Siguiente: Desarrollo del corazón, circulación fetal y grandes venas del cuello →</a></nav></section>`,
};
