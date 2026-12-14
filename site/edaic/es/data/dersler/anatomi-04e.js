VERI.sorular = VERI.sorular || {};
VERI.sorular['an04e-1'] = {
  no: 1, kok: 'Relaciones del plexo sacro dentro de la pelvis', kagit: 'Paper A · Anatomía', kaynak: '[[K5 s. 201–204]]',
  onermeler: [
    { t: 'Toda la rama anterior de S4 se une al plexo sacro.', d: false, n: 'Falso. Una parte de las fibras de S4 va al plexo sacro y el resto al plexo coccígeo. [[K5 s. 201–202]]' },
    { t: 'El tronco lumbosacro se une a S1 por delante de la articulación sacroilíaca.', d: true, n: 'Verdadero. Las fibras de L4 y L5 cruzan la entrada pélvica y se unen aquí a S1. [[K5 s. 202]]' },
    { t: 'Los vasos iliolumbares pasan entre S1 y S2.', d: false, n: 'Falso. Estos vasos pasan entre L4 y L5. [[K5 s. 203]]' },
    { t: 'Los vasos pudendos internos se sitúan entre los nervios ciático y pudendo.', d: true, n: 'Verdadero. Por el intervalo entre los dos nervios terminales pasan la arteria y la vena pudendas internas. [[K5 s. 203]]' },
    { t: 'El plexo se sitúa en la cara posterior del piriforme.', d: false, n: 'Falso. La banda en la que se unen las raíces está en la cara pélvica del piriforme. [[K5 s. 202]]' },
  ],
};
VERI.sorular['an04e-2'] = {
  no: 2, kok: 'Ramas musculares y cutáneas en la región glútea', kagit: 'Paper A · Anatomía', kaynak: '[[K5 s. 204–205]]',
  onermeler: [
    { t: 'El nervio glúteo superior emerge por encima del piriforme.', d: true, n: 'Verdadero. El nervio glúteo superior va acompañado de los vasos del mismo nombre. [[K5 s. 204]]' },
    { t: 'El nervio del obturador interno da una rama al gemelo superior.', d: true, n: 'Verdadero. Esta rama se origina en el corto trayecto del nervio por la región glútea. [[K5 s. 204]]' },
    { t: 'El nervio cutáneo perforante va a la piel inferolateral de la nalga.', d: false, n: 'Falso. El nervio que perfora el ligamento sacrotuberoso llega a la piel inferomedial de la nalga. [[K5 s. 205]]' },
    { t: 'El nervio cutáneo posterior del muslo es medial al nervio ciático al salir del agujero.', d: true, n: 'Verdadero. Ambos nervios pasan por debajo del piriforme. [[K5 s. 205]]' },
    { t: 'El nervio glúteo inferior penetra en la cara profunda del glúteo menor.', d: false, n: 'Falso. El músculo al que llega el nervio glúteo inferior es el glúteo mayor. [[K5 s. 205]]' },
  ],
};
VERI.sorular['an04e-3'] = {
  no: 3, kok: 'Nervio ciático y componente tibial', kagit: 'Paper A · Anatomía', kaynak: '[[K5 s. 205–209]]',
  onermeler: [
    { t: 'Los dos componentes del nervio ciático pueden estar separados desde el origen.', d: true, n: 'Verdadero. La división puede producirse a cualquier nivel, desde el vértice de la fosa poplítea hasta el plexo sacro. [[K5 s. 205]]' },
    { t: 'La arteria acompañante dentro del nervio ciático procede de la arteria glútea inferior.', d: true, n: 'Verdadero. Este vaso desciende distalmente dentro del nervio ciático. [[K5 s. 206]]' },
    { t: 'La cabeza corta del bíceps femoral recibe una rama del componente tibial.', d: false, n: 'Falso. La rama destinada a la cabeza corta nace del componente peroneo común, situado en la porción lateral del nervio ciático. [[K5 s. 209]]' },
    { t: 'El nervio tibial cruza superficialmente los vasos poplíteos.', d: true, n: 'Verdadero. En la parte superior es lateral a los vasos y más abajo pasa al lado medial de los vasos. [[K5 s. 209]]' },
    { t: 'La cabeza larga del bíceps femoral cruza superficialmente el nervio ciático.', d: true, n: 'Verdadero. El trayecto oblicuo de la cabeza larga va de medial a lateral. [[K5 s. 206]]' },
  ],
};

SAYFALAR['dersler/anatomi/04e'] = {
  grup: 'dersler', eyebrow: 'Anatomía · Capítulo 4 · Lección 04e', baslik: 'Plexo sacro y nervio ciático',
  lede: 'Localice el piriforme, siga el trayecto del nervio ciático desde la nalga hasta el muslo y relaciónelo con las referencias óseas de superficie.',
  html: `
<nav class="wrap ders-nav" aria-label="En esta lección">
  <button type="button" data-scroll="an04e-pleksus"><span>01</span>Raíces</button>
  <button type="button" data-scroll="an04e-rotator"><span>02</span>Ramas musculares</button>
  <button type="button" data-scroll="an04e-kutan"><span>03</span>Piel y vísceras</button>
  <button type="button" data-scroll="an04e-siyatik"><span>04</span>Nervio ciático</button>
  <button type="button" data-scroll="an04e-yuzey"><span>05</span>Referencias de superficie</button>
  <button type="button" data-scroll="an04e-labat"><span>06</span>Bloqueo e inyección</button>
  <button type="button" data-scroll="an04e-tibial"><span>07</span>Nervio tibial</button>
  <button type="button" data-scroll="an04e-p1"><span>08</span>Part I</button>
  <button type="button" data-scroll="an04e-p2"><span>09</span>Part II</button>
  <button type="button" data-scroll="an04e-ozet"><span>10</span>Resumen</button>
</nav>

<section class="wrap blk ders-sec" id="an04e-pleksus">
  <h2>Raíces y paso de los vasos en la pelvis</h2>
  <p class="intro">En la disposición habitual, el plexo sacro recibe una parte de L4 y de S4 y la totalidad de las ramas anteriores de L5, S1, S2 y S3. [[K5 s. 201]]</p>
  <div class="viz"><div class="viz-head"><h3>Del estrecho superior al sacro</h3></div><div data-viz="an04e_pleksus"></div><p class="viz-cap" aria-live="polite"></p></div>

  <p>Las conexiones de las ramas anteriores sacras y coccígeas pueden variar. [[K5 s. 201]] Las fibras restantes de S4 y las ramas anteriores de S5 y del nervio coccígeo forman el plexo coccígeo. [[K5 s. 201–202]]</p>
  <ul class="ozet">
    <li><b>Tronco lumbosacro.</b> Las fibras que se separan de L4 se unen, en el borde medial del psoas y medialmente al nervio obturador, con toda la rama anterior de L5. [[K5 s. 202]] El tronco cruza el borde de la entrada pélvica y se une a S1 por delante de la articulación sacroilíaca. [[K5 s. 202]]</li>
    <li><b>Salidas sacras.</b> S1–S4 emergen por los agujeros sacros anteriores. [[K5 s. 202]] S5 pasa entre el ángulo inferolateral del sacro y la apófisis transversa del cóccix. [[K5 s. 202]] El primer nervio coccígeo sale por debajo de esta apófisis, perforando el músculo coccígeo. [[K5 s. 202]]</li>
    <li><b>Pared posterior de la pelvis.</b> Las raíces del plexo sacro se unen en una banda ancha por detrás de la fascia pélvica, sobre la cara anterior del piriforme. [[K5 s. 202]] El plexo coccígeo, en cambio, se sitúa sobre la cara anterior del coccígeo. [[K5 s. 203]]</li>
    <li><b>Relaciones anteriores.</b> Los vasos ilíacos internos y el uréter se acompañan del colon sigmoide a la izquierda y de las asas del íleon distal a la derecha. [[K5 s. 202–203]] En la vista pélvica de K5 también se señalan la cadena simpática, los vasos ilíacos externos y el nervio obturador. [[K5 s. 203]]</li>
  </ul>
  <h3>¿Por dónde pasa cada par de arteria y vena?</h3>
  <div class="tbl-wrap"><table class="tbl"><thead><tr><th>Par vascular</th><th>Intervalo dentro del plexo</th></tr></thead><tbody>
    <tr><td>Iliolumbar</td><td>Entre las raíces L4 y L5. [[K5 s. 203]]</td></tr>
    <tr><td>Glúteo superior</td><td>Entre el tronco lumbosacro y S1, o entre S1 y S2. [[K5 s. 203]]</td></tr>
    <tr><td>Glúteo inferior</td><td>Entre S1 y S2, o entre S2 y S3. [[K5 s. 203]]</td></tr>
    <tr><td>Pudendo interno</td><td>Entre el nervio ciático y el nervio pudendo. [[K5 s. 203]]</td></tr>
  </tbody></table></div>
</section>

<section class="wrap blk ders-sec" id="an04e-rotator">
  <h2>Ramas que pasan por encima y por debajo del piriforme</h2>
  <p class="intro">Las ramas terminales del plexo sacro son los nervios ciático y pudendo (el nervio pudendo, S2–S4). [[K5 s. 202–204]] Las ramas colaterales se distribuyen por los músculos, la piel y las vísceras pélvicas. [[K5 s. 204]]</p>
  <div class="viz"><div class="viz-head"><h3>Localice los músculos glúteos profundos</h3></div><div data-viz="an04e_rotator"></div><p class="viz-cap" aria-live="polite"></p></div>

  <dl class="an04e-dallar">
    <dt>Nervio glúteo superior · L4, L5, S1</dt><dd>Por la parte del agujero ciático mayor situada por encima del piriforme solo pasan este nervio y los vasos glúteos superiores. [[K5 s. 204]] El nervio inerva el glúteo medio, el glúteo menor y el tensor de la fascia lata. [[K5 s. 204]]</dd>
    <dt>Nervio glúteo inferior · L5, S1, S2</dt><dd>Sale por la parte inferior del mismo agujero y penetra en el glúteo mayor por su cara profunda. [[K5 s. 205]]</dd>
    <dt>Nervio del cuadrado femoral · L4, L5, S1</dt><dd>Pasa por debajo del piriforme y desciende entre el isquion y el nervio ciático. [[K5 s. 204]] Por detrás de la articulación de la cadera, en profundidad respecto a los gemelos y al tendón del obturador interno, alcanza el cuadrado femoral. [[K5 s. 204]] También inerva el gemelo inferior y da una rama fina a la articulación de la cadera. [[K5 s. 204]]</dd>
    <dt>Nervio del obturador interno · L5, S1, S2</dt><dd>Atraviesa el agujero ciático mayor por debajo del piriforme y da una rama al gemelo superior en la región glútea. [[K5 s. 204]] Cuando el nervio del obturador interno cruza la espina ciática, los vasos pudendos internos quedan mediales a él y el nervio ciático, lateral. [[K5 s. 204]] Por el agujero ciático menor vuelve a la pared lateral de la fosa isquiorrectal y alcanza el obturador interno. [[K5 s. 204]]</dd>
    <dt>Nervio del piriforme · S1, S2</dt><dd>Con un trayecto corto penetra en la cara pélvica del músculo y a veces se divide en dos ramas. [[K5 s. 204]]</dd>
    <dt>Ramas musculares al suelo pélvico · S4</dt><dd>Las ramas del tronco de S4 penetran en el elevador del ano y en el coccígeo por su cara pélvica. [[K5 s. 205]] La fina rama perineal perfora el coccígeo, entra en la fosa isquiorrectal y desciende hasta el esfínter anal externo. [[K5 s. 205]]</dd>
  </dl>
</section>

<section class="wrap blk ders-sec" id="an04e-kutan">
  <h2>Distribución sensitiva desde la cara posterior del muslo hasta el periné</h2>
  <p class="intro">El nervio cutáneo posterior del muslo (S1–S3) sale por el agujero ciático mayor, por debajo del piriforme y medialmente al nervio ciático. [[K5 s. 205]]</p>
  <div class="viz"><div class="viz-head"><h3>Del pliegue glúteo a la pantorrilla</h3></div><div data-viz="an04e_kutan"></div><p class="viz-cap" aria-live="polite"></p></div>

  <ul class="ozet">
    <li><b>Cara posterior del muslo y pantorrilla.</b> El nervio cutáneo posterior desciende hasta la mitad de la pantorrilla y da ramas a la cara posterior del muslo, a la fosa poplítea y a la parte superior de la pantorrilla. [[K5 s. 205]]</li>
    <li><b>Nalga inferolateral.</b> Sus ramas glúteas rodean el borde inferior del glúteo mayor y llegan hasta aquí. [[K5 s. 205]]</li>
    <li><b>Periné.</b> La rama perineal se curva hacia delante por debajo de la tuberosidad isquiática y alcanza el escroto o el labio mayor. [[K5 s. 205]]</li>
    <li><b>Nalga inferomedial.</b> El nervio cutáneo perforante (S2, S3) atraviesa el ligamento sacrotuberoso, rodea el borde inferior del glúteo mayor y llega a la piel. [[K5 s. 205]] A veces se origina en el nervio cutáneo posterior del muslo o en el nervio pudendo. [[K5 s. 205]]</li>
  </ul>
  <div class="note"><b>Colaterales viscerales.</b> Los nervios esplácnicos pélvicos son ramos comunicantes blancos que transportan fibras parasimpáticas de S2 y S3, y a veces de S4. [[K5 s. 205]] Estas fibras se unen a los plexos autónomos que inervan los órganos pélvicos. [[K5 s. 205]]</div>
</section>

<section class="wrap blk ders-sec" id="an04e-siyatik">
  <h2>Vaina, variación y relaciones profundas del nervio ciático</h2>
  <p class="intro">El nervio ciático (L4, L5, S1–S3), el nervio periférico más grande del cuerpo, es al principio una banda aplanada de algo más de 1 cm de ancho. [[K5 s. 205]]</p>
  <div class="viz"><div class="viz-head"><h3>Dos vistas a la altura del piriforme</h3></div><div data-viz="an04e_siyatik"></div><p class="viz-cap" aria-live="polite"></p></div>

  <p>K5 vincula las fibras del nervio ciático con todas las raíces del plexo y enumera sus segmentos como L4, L5, S1–S3. [[K5 s. 205]] Los componentes tibial y peroneo común discurren dentro de una vaina fibrosa común y suelen separarse en el vértice de la fosa poplítea. [[K5 s. 205]] La división puede producirse a cualquier nivel más proximal e incluso los componentes pueden salir separados del plexo. [[K5 s. 205]] En la división precoz, el nervio peroneo común suele perforar el piriforme (10% de los casos en el libro). [[K5 s. 205]]</p>
  <ol class="iskelet">
    <li><b>Entrada glútea.</b> El nervio ciático abandona la pared posterior de la pelvis por el agujero ciático mayor, por debajo del piriforme. [[K5 s. 206]] Pasa justo medial al punto medio entre la tuberosidad isquiática y el trocánter mayor y después desciende verticalmente por la línea media de la cara posterior del muslo hasta el vértice de la fosa. [[K5 s. 206]]</li>
    <li><b>Lecho anterior.</b> De arriba abajo se disponen: la cara posterior del isquion → gemelo superior → tendón del obturador interno → gemelo inferior → cuadrado femoral → aductor mayor. [[K5 s. 206]] El nervio del cuadrado femoral se sitúa entre el hueso y el nervio ciático. [[K5 s. 206]]</li>
    <li><b>Cobertura posterior.</b> En la parte superior, el glúteo mayor cubre el nervio. [[K5 s. 206]] Justo distal al músculo, el nervio queda bajo la fascia y puede lesionarse con una herida leve. [[K5 s. 206]] Más abajo, la cabeza larga del bíceps femoral cruza la superficie del nervio de medial a lateral. [[K5 s. 206]]</li>
  </ol>
  <div class="note"><b>Dolor en el muñón tras una amputación por encima de la rodilla.</b> La arteria acompañante del nervio ciático, rama de la arteria glútea inferior, desciende por su interior. [[K5 s. 206]] K5 describe cómo localizar y ligar el vaso sin seccionar el nervio. [[K5 s. 206]] De lo contrario, al ligar el vaso las fibras nerviosas pueden quedar incluidas en la ligadura y causar un dolor intenso en el muñón. [[K5 s. 206]]</div>
</section>

<section class="wrap blk ders-sec" id="an04e-yuzey">
  <h2>Proyección de superficie del nervio ciático</h2>
  <p class="intro">Para trazar la proyección de superficie del nervio ciático se utilizan dos puntos medios. [[K5 s. 207]]</p>
  <div class="viz"><div class="viz-head"><h3>Seleccione las referencias óseas</h3></div><div data-viz="an04e_yuzey"></div><p class="viz-cap" aria-live="polite"></p></div>

  <ol class="iskelet">
    <li><b>Primer punto medio.</b> Localice el punto medio de la distancia entre la espina ilíaca posterosuperior, situada en lo profundo de la fosita sacra, y la punta de la tuberosidad isquiática. [[K5 s. 207]]</li>
    <li><b>Segundo punto medio.</b> Curve la línea hacia fuera y hacia abajo y hágala pasar justo medial al punto medio entre la tuberosidad isquiática y el trocánter mayor. [[K5 s. 207]]</li>
    <li><b>Muslo.</b> Desde ahí, continúe verticalmente hacia abajo por la línea media de la cara posterior del muslo. [[K5 s. 207]]</li>
  </ol>
</section>
<section class="wrap blk ders-sec" id="an04e-labat">
  <h2>Bloqueo posterior y zona de inyección glútea</h2>
  <p class="intro">En el abordaje de Labat, dos referencias óseas ayudan a localizar el punto de entrada y la estimulación nerviosa permite identificar la respuesta del pie. [[K5 s. 207]]</p>
  <div class="viz"><div class="viz-head"><h3>Referencias de superficie en el abordaje de Labat</h3></div><div data-viz="an04e_labat"></div><p class="viz-cap" aria-live="polite"></p></div>
  <p>En el abordaje posterior, que K5 califica de frecuente y fiable, el paciente se coloca en decúbito lateral con las rodillas flexionadas. [[K5 s. 207]] Esta vez la línea de partida va del trocánter mayor a la espina ilíaca posterosuperior. [[K5 s. 207]] El punto de entrada, situado a 4–5 cm del punto medio de la línea, sobre la perpendicular trazada hacia abajo desde ese punto, orienta la aguja hacia el nervio ciático. [[K5 s. 207]] La respuesta a la estimulación que describe el libro es la dorsiflexión del pie. [[K5 s. 207]]</p>
  <p>Los abordajes anterior, lateral y de Raj no exigen girar al paciente de lado. [[K5 s. 207–208]] Si además se va a realizar un bloqueo del plexo lumbar para anestesia o analgesia de toda la extremidad inferior, el paciente ya está en la posición adecuada para el abordaje de Labat. [[K5 s. 208]]</p>
  <h3>¿Por qué importa el límite del cuadrante superoexterno?</h3>
  <p>Se han descrito lesiones del nervio ciático tras las inyecciones intramusculares glúteas con tanta frecuencia que se ha recomendado dejar de utilizar esta zona. [[K5 s. 208]] Los autores sugieren que esto puede deberse a que se subestima la extensión real de la nalga. [[K5 s. 208]]</p>
  <ul class="ozet">
    <li><b>Cuadrante.</b> El límite superior debe incluir la cresta ilíaca y el externo, el trocánter mayor. [[K5 s. 208]] Si se divide en cuatro solo la prominencia de la nalga, el cuadrante superoexterno se acerca al nervio ciático. [[K5 s. 208]]</li>
    <li><b>Señal de la mano.</b> Con el pulgar y la eminencia tenar a lo largo de la cresta y la punta del pulgar sobre la espina ilíaca anterosuperior, la mano abierta cubre la zona que el libro describe como segura. [[K5 s. 208]]</li>
    <li><b>Señal de la línea.</b> La otra descripción consiste en permanecer por delante de la línea que une el trocánter mayor con la espina ilíaca posterosuperior. [[K5 s. 208]]</li>
  </ul>
  <p class="an04e-atlas"><b>Atlas de bloqueos nerviosos</b> <a href="https://atlas.anesthesiabriefs.com/nerve-block/?blok=subgluteal">Bloqueo ciático subglúteo</a> · <a href="https://atlas.anesthesiabriefs.com/nerve-block/?blok=popliteal">Bloqueo ciático poplíteo</a></p>
</section>

<section class="wrap blk ders-sec" id="an04e-tibial">
  <h2>Ramas musculares y trayecto del nervio tibial en la fosa</h2>
  <p class="intro">El nervio ciático da ramas a la articulación de la cadera y a los músculos del muslo y termina dividiéndose en el nervio peroneo común y el nervio tibial, que es el mayor. [[K5 s. 209]]</p>
  <div class="viz"><div class="viz-head"><h3>Relación del nervio y los vasos en la fosa</h3></div><div data-viz="an04e_tibial"></div><p class="viz-cap" aria-live="polite"></p></div>

  <div class="tbl-wrap"><table class="tbl"><thead><tr><th>Músculo o porción muscular</th><th>Origen e inervación</th></tr></thead><tbody>
    <tr><td>Semitendinoso, semimembranoso, cabeza larga del bíceps femoral</td><td>Los verdaderos isquiotibiales, que nacen en el isquion, reciben ramas del componente tibial, situado medialmente en el nervio ciático. [[K5 s. 209]] En el grupo del 10% con división proximal, las ramas salen directamente del nervio tibial. [[K5 s. 209]]</td></tr>
    <tr><td>Aductor mayor</td><td>La cabeza isquiática puede considerarse un isquiotibial modificado y recibe inervación tibial. [[K5 s. 209]] La porción aductora verdadera, que nace en la rama isquiática, está inervada por el nervio obturador. [[K5 s. 209]]</td></tr>
    <tr><td>Cabeza corta del bíceps femoral</td><td>Nace de la cara posterior del cuerpo del fémur y pertenece, por su desarrollo, al glúteo mayor. [[K5 s. 209]] No se considera isquiotibial y es el único músculo de este grupo inervado por el componente peroneo común, que sale lateralmente. [[K5 s. 209]]</td></tr>
  </tbody></table></div>
  <ul class="ozet">
    <li><b>Origen y suelo.</b> El nervio tibial (L4, L5, S1–S3) suele originarse en el vértice de la fosa, a veces más proximalmente e incluso directamente del plexo. [[K5 s. 209]] En su descenso cruza, por este orden, la cara poplítea del fémur, la cara posterior de la cápsula de la rodilla y el poplíteo. [[K5 s. 209]]</li>
    <li><b>Cobertura muscular.</b> En la parte superior lo cubren medialmente el semimembranoso y el semitendinoso, y lateralmente el bíceps femoral. [[K5 s. 209]] Más abajo, la cobertura la forman las dos cabezas del gastrocnemio. [[K5 s. 209]]</li>
    <li><b>Cruce con los vasos.</b> Como los vasos poplíteos llegan a la fosa algo más medialmente desde el hiato de los aductores, al principio el nervio queda lateral a ellos. [[K5 s. 209]] Los cruza superficialmente y pasa al lado medial de los vasos en el extremo inferior de la fosa. [[K5 s. 209]]</li>
  </ul>
</section>

<section class="wrap blk ders-sec" id="an04e-p1">
  <h2>Part I · Verdadero o falso múltiple</h2><p>Valore cada afirmación de forma independiente.</p>
  <div class="viz"><div data-viz="mtf" data-q="an04e-1"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="an04e-2"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="an04e-3"></div></div>
</section>
<section class="wrap blk ders-sec" id="an04e-p2">
  <h2>Part II · SOE 1 · Anatomía aplicada</h2>
  <div class="card soe-soru"><span class="tag basic">Pregunta inicial</span><p>En un paciente en decúbito lateral, ¿cómo estimaría la localización del nervio ciático? Explique el punto de entrada del abordaje de Labat y la respuesta a la estimulación que esperaría.</p></div>
  <h3>Esquema de respuesta</h3>
  <ol class="iskelet">
    <li>Describa la salida pélvica. El nervio ciático transporta fibras L4–S3 y suele atravesar el agujero ciático mayor por debajo del piriforme. [[K5 s. 205–206]]</li>
    <li>Parta del punto medio entre la espina ilíaca posterosuperior y la tuberosidad isquiática. [[K5 s. 207]] Lleve la proyección del nervio hacia abajo y hacia fuera, justo medial al punto medio entre el trocánter y la tuberosidad, y de ahí a la línea media de la cara posterior del muslo. [[K5 s. 207]]</li>
    <li>En el abordaje de Labat, el paciente está en decúbito lateral con las rodillas flexionadas. [[K5 s. 207]] Una el trocánter con la espina ilíaca posterosuperior y señale el punto de entrada, a 4–5 cm del punto medio de la línea, sobre la perpendicular trazada hacia abajo desde ese punto. [[K5 s. 207]]</li>
    <li>K5 describe, con la posición adecuada, la dorsiflexión del pie al estimular. [[K5 s. 207]]</li>
  </ol>
  <div class="cols"><div class="note"><b>Dibuje.</b> Sitúe las tres referencias óseas y dibuje la curva del nervio ciático. [[K5 s. 207]] Añada al lado la variante en la que el nervio perfora el piriforme y nombre el componente que atraviesa el músculo. [[K5 s. 205]]</div>
  <div class="note plain"><b>Posibles preguntas adicionales</b><ul><li>¿Por qué una herida superficial distal al pliegue glúteo puede lesionar el nervio?</li><li>¿De qué caras del nervio ciático se separan las ramas a los verdaderos isquiotibiales y a la cabeza corta del bíceps?</li><li>¿Cómo cambia la relación del nervio tibial con los vasos poplíteos a lo largo de la fosa?</li></ul></div></div>
</section>
<section class="wrap blk ders-sec" id="an04e-ozet">
  <h2>Resumen</h2>
  <ul class="ozet">
    <li>Las fibras L4 y L5 se unen en el tronco lumbosacro, que se une a S1 por delante de la articulación sacroilíaca. [[K5 s. 202]]</li>
    <li>Por encima del piriforme pasan el nervio y los vasos glúteos superiores. [[K5 s. 204]] Por debajo, el nervio cutáneo posterior del muslo queda medial al nervio ciático. [[K5 s. 205]]</li>
    <li>Los componentes tibial y peroneo común, dentro de una vaina común, suelen separarse en el vértice de la fosa. [[K5 s. 205]] El componente peroneo común da la rama a la cabeza corta del bíceps lateralmente. [[K5 s. 209]]</li>
  </ul>
  <div data-viz="tamam" data-modul="anatomi" data-bolum="04e"></div>
  <nav class="ders-gec" aria-label="Entre lecciones"><a href="#/dersler/anatomi/04d">← Nervios torácicos y plexo lumbar</a><a href="#/dersler/anatomi/04f">Siguiente: Fosa poplítea, nervios de la pierna y el pie y dermatomas de la extremidad inferior →</a></nav>
</section>`,
};
