VERI.sorular = VERI.sorular || {};
VERI.sorular['an01d-1'] = {
  no: 1, kok: 'Tráquea y bronquios principales', kagit: 'Paper A · Anatomía', kaynak: '[[K5 s. 42–47]]',
  onermeler: [
    { t: 'En bipedestación, la inspiración máxima eleva la bifurcación hasta el nivel de T4.', d: false, n: 'En bipedestación y con inspiración máxima, la bifurcación puede descender hasta T6. [[K5 s. 42]]' },
    { t: 'El istmo tiroideo se sitúa por delante de los anillos traqueales segundo a cuarto.', d: true, n: 'En el borde superior del istmo se unen las ramas de las arterias tiroideas superiores de ambos lados. [[K5 s. 43]]' },
    { t: 'El nervio laríngeo recurrente derecho discurre por el surco izquierdo entre la tráquea torácica y el esófago.', d: false, n: 'El nervio que ocupa el surco izquierdo en el tórax es el nervio laríngeo recurrente izquierdo. [[K5 s. 44]]' },
    { t: 'El bronquio del lóbulo superior derecho nace aproximadamente 2,5 cm después de la carina.', d: true, n: 'Esta distancia corta exige, en el tubo derecho, una ventana lateral que se alinee con el orificio del lóbulo superior. [[K5 s. 46–47]]' },
    { t: 'La arteria pulmonar izquierda pasa primero por debajo del bronquio principal izquierdo.', d: false, n: 'La arteria pulmonar izquierda se sitúa primero por encima y después por delante. [[K5 s. 47]]' },
  ],
};
VERI.sorular['an01d-2'] = {
  no: 2, kok: 'Anatomía de superficie de la pleura', kagit: 'Paper A · Anatomía', kaynak: '[[K5 s. 48–51]]',
  onermeler: [
    { t: 'La pleura visceral penetra en las cisuras del pulmón.', d: true, n: 'La hoja visceral se adhiere firmemente al parénquima y recubre las cisuras. [[K5 s. 48]]' },
    { t: 'El borde inferior de la pleura cruza la décima costilla en la línea medioclavicular.', d: false, n: 'El borde inferior se sitúa en la octava costilla en la línea medioclavicular y en la décima en la línea medioaxilar. [[K5 s. 49]]' },
    { t: 'La cúpula pleural se eleva unos 4 cm por encima del tercio medial de la clavícula.', d: true, n: 'La cúpula alcanza este nivel y el borde anterior pasa por detrás de la articulación esternoclavicular. [[K5 s. 48]]' },
    { t: 'Durante la respiración tranquila persiste el receso costodiafragmático.', d: true, n: 'Aquí se tocan las hojas costal y diafragmática, y en la inspiración forzada el pulmón se expande hacia este espacio. [[K5 s. 49]]' },
    { t: 'El borde posterior del dorsal ancho forma el límite posterior del triángulo de seguridad.', d: false, n: 'El triángulo está limitado por el borde anterior del dorsal ancho. [[K5 s. 50]]' },
  ],
};
VERI.sorular['an01d-3'] = {
  no: 3, kok: 'Vasos y nervios de la pared torácica', kagit: 'Paper A · Anatomía', kaynak: '[[K5 s. 53–56]]',
  onermeler: [
    { t: 'El nervio intercostal se sitúa por encima de la arteria en el surco.', d: false, n: 'De arriba abajo, el orden es vena, arteria y nervio. [[K5 s. 53]]' },
    { t: 'Las dos primeras arterias intercostales posteriores nacen directamente de la aorta torácica.', d: false, n: 'La rama intercostal suprema del tronco costocervical irriga los dos primeros espacios. [[K5 s. 54]]' },
    { t: 'La rama intercostal pequeña del primer nervio intercostal lleva solo fibras motoras.', d: true, n: 'La rama grande se une a C8, mientras que la rama pequeña aporta la inervación motora. [[K5 s. 55]]' },
    { t: 'La rama intercostobraquial de T2 se bloquea con el bloqueo del plexo braquial.', d: false, n: 'Como este nervio queda fuera del plexo braquial, se conserva la sensibilidad de la cara medial del brazo. [[K5 s. 56]]' },
    { t: 'En el abdomen, T7–T11 discurren entre los músculos oblicuos externo e interno.', d: false, n: 'Los nervios siguen el plano entre el oblicuo interno y el transverso del abdomen. [[K5 s. 54–55]]' },
  ],
};

SAYFALAR['dersler/anatomi/01d'] = {
  grup: 'dersler', eyebrow: 'Anatomía · Capítulo 1 · Lección 01d',
  baslik: 'Tráquea, bronquios principales, pleura y pared torácica',
  lede: '¿Con qué orificio se alinea la ventana de un tubo bronquial? En el drenaje torácico y en el bloqueo intercostal, ¿qué borde de la costilla resulta relevante?',
  html: `
<nav class="wrap ders-nav" aria-label="En esta lección">
  <button type="button" data-scroll="an01d-trakea"><span>01</span>Tráquea</button>
  <button type="button" data-scroll="an01d-brons"><span>02</span>Bronquios principales</button>
  <button type="button" data-scroll="an01d-plevra"><span>03</span>Pleura</button>
  <button type="button" data-scroll="an01d-dren"><span>04</span>Tubo torácico</button>
  <button type="button" data-scroll="an01d-duvar"><span>05</span>Pared torácica</button>
  <button type="button" data-scroll="an01d-damar"><span>06</span>Vasos y linfáticos</button>
  <button type="button" data-scroll="an01d-sinir"><span>07</span>Nervios y bloqueo</button>
  <button type="button" data-scroll="an01d-p1"><span>08</span>Part I</button>
  <button type="button" data-scroll="an01d-p2"><span>09</span>Part II</button>
  <button type="button" data-scroll="an01d-ozet"><span>10</span>Resumen</button>
</nav>
<section class="wrap blk ders-sec" id="an01d-trakea">
  <h2>Nivel de la tráquea y estructuras vecinas</h2>
  <p class="intro">El nivel en que termina la tráquea varía con la posición del cuerpo y con la respiración. [[K5 s. 42]]</p>
  <div class="viz"><div class="viz-head"><h3>Del cricoides a la bifurcación</h3></div><div data-viz="an01d_duzey"></div><p class="viz-cap" aria-live="polite"></p></div>
  <div class="an01d-kartlar">
    <div class="card"><h3>Tamaño y pared</h3>
      <p>En el adulto, de los 15 cm aproximados de la tráquea, 5 cm quedan por encima de la escotadura supraesternal. [[K5 s. 42]] Con el cuello en extensión completa, la parte situada por encima de la escotadura aumenta a unos 8 cm. [[K5 s. 42]] El diámetro varía con el tamaño corporal y corresponde aproximadamente al del dedo índice de la persona. [[K5 s. 42]]</p>
      <p>Un tejido fibroelástico longitudinal une los 16–20 cartílagos en C que mantienen abierta la luz, y el músculo traqueal, de fibra lisa, cierra la abertura posterior de cada anillo. [[K5 s. 42]]</p>
    </div>
    <div class="card"><h3>Cara anterior en el cuello</h3>
      <p>Los anillos de la línea media se palpan a través de la piel, la fascia superficial y la fascia profunda. [[K5 s. 43]] El istmo tiroideo se sitúa por delante de los anillos traqueales segundo a cuarto y, en su borde superior, se reúnen las ramas de las dos arterias tiroideas superiores. [[K5 s. 43]]</p>
      <p>Más abajo, los bordes de los músculos esternohioideo y esternotiroideo se superponen a la tráquea. [[K5 s. 43]] Las venas tiroideas inferiores descienden por delante hacia las venas braquiocefálicas, y allí se encuentra también la conexión transversa de las venas yugulares anteriores. [[K5 s. 43]] Cuando existe, la arteria tiroidea ima asciende desde el cayado aórtico o el tronco braquiocefálico. [[K5 s. 43]]</p>
    </div>
    <div class="card"><h3>Caras lateral y posterior</h3>
      <p>Los dos lóbulos tiroideos separan la tráquea de las vainas carotídeas. [[K5 s. 43]] Cada vaina contiene la arteria carótida común, la vena yugular interna y el nervio vago; la cadena simpática queda por detrás de la vaina. [[K5 s. 43–44]]</p>
      <p>El esófago se apoya en la cara posterior de la tráquea y los nervios laríngeos recurrentes discurren por los surcos traqueoesofágicos de ambos lados. [[K5 s. 43]] En un corte a nivel de C6 se distinguen también la fascia pretraqueal que envuelve el tiroides, las fascias envolvente y prevertebral, el esternocleidomastoideo, el omohioideo y la vena yugular externa. [[K5 s. 44]]</p>
    </div>
    <div class="card"><h3>Relación del balón con el esófago</h3>
      <p>Al inflar el balón, la pared posterior, que carece de soporte cartilaginoso, presiona la cara anterior del esófago. [[K5 s. 44]] El balón de traqueostomía puede dificultar la deglución, sobre todo si es de alta presión, y un balón demasiado inflado puede simular una obstrucción durante una esofagoscopia rígida. [[K5 s. 44]]</p>
      <p>Según K5, si se insuflan rápidamente 5 mL de aire en el balón de un tubo bien colocado, el abultamiento de la tráquea superficial puede palparse con dos dedos por encima de la escotadura supraesternal. [[K5 s. 44]] Si el tubo de traqueostomía erosiona la pared, puede producirse una hemorragia súbita y grave desde el tronco braquiocefálico vecino; la carótida se afecta con menos frecuencia. [[K5 s. 43]]</p>
    </div>
    <div class="card"><h3>En el tórax, de delante atrás</h3>
      <p>El cayado aórtico desvía ligeramente hacia la derecha la tráquea que desciende por el mediastino superior. [[K5 s. 43–44]] Las estructuras vecinas anteriores, de arriba abajo, son las venas tiroideas inferiores, los orígenes de los esternotiroideos detrás del manubrio, los restos del timo, el tronco braquiocefálico y la arteria carótida común izquierda, y por último el cayado aórtico. [[K5 s. 44]]</p>
      <p>Las dos arterias separan la tráquea de la vena braquiocefálica izquierda. [[K5 s. 44]] Por detrás, el esófago se apoya en la tráquea en toda su longitud y el nervio laríngeo recurrente izquierdo ocupa el surco izquierdo. [[K5 s. 44]]</p>
    </div>
    <div class="card"><h3>En el tórax, derecha e izquierda</h3>
      <p>A la derecha, la pleura mediastínica se apoya en la tráquea y solo se interponen la vena ácigos y el nervio vago derecho. [[K5 s. 44]] A la izquierda se interponen la arteria carótida común izquierda, la arteria subclavia izquierda, el cayado aórtico y el nervio vago izquierdo. [[K5 s. 44]]</p>
      <p>Como las grandes arterias se separan entre sí desde el cayado hacia la raíz del cuello y describen en parte un trayecto en espiral, sus relaciones de vecindad cambian según el nivel. [[K5 s. 44]] En un corte a nivel de T4 se identifican además el cartílago de la segunda costilla, los vasos torácicos internos, el timo, la vena cava superior, los dos nervios frénicos y el conducto torácico. [[K5 s. 45]]</p>
    </div>
    <div class="card"><h3>Zona de traqueotomía en el lactante</h3>
      <p>El tronco braquiocefálico discurre más alto que en el adulto y cruza la tráquea por detrás de la escotadura supraesternal. [[K5 s. 45]] La vena braquiocefálica izquierda puede extenderse hacia el cuello y situarse delante de la tráquea cervical, y en la asfixia puede llenarse de sangre y distenderse. [[K5 s. 45]] El timo, grande hasta los dos años, cubre por delante la parte inferior de la tráquea cervical. [[K5 s. 45]]</p>
    </div>
    <div class="card"><h3>Vasos, linfáticos y nervios</h3>
      <p>La sangre arterial procede de las arterias tiroideas inferiores y la sangre venosa se drena por las venas tiroideas inferiores. [[K5 s. 46]] La linfa va a los ganglios cervicales profundos, pretraqueales y paratraqueales. [[K5 s. 46]] Los grandes ganglios traqueobronquiales se encuentran a los lados de la tráquea y en el ángulo entre los bronquios. [[K5 s. 44]]</p>
      <p>En la vista que muestra las relaciones de la tráquea se señalan también el conducto torácico y el esófago, junto con el límite del pericardio y el pilar derecho del diafragma. [[K5 s. 46]] La inervación vagal procede de la rama recurrente laríngea y la inervación simpática, del ganglio cervical medio. [[K5 s. 46]]</p>
    </div>
  </div>
  <details class="note plain"><summary>Integre las tres vistas</summary>
    <p><b>¿Valora el efecto de la extensión del cuello y el de la inspiración máxima con la misma referencia anatómica?</b></p>
    <p>Con el cuello en extensión, tome como referencia la escotadura supraesternal. La parte de la tráquea que queda por encima de la escotadura se alarga de unos 5 cm a unos 8 cm. [[K5 s. 42]] Para describir el efecto de la inspiración, en cambio, sitúe el extremo inferior de la tráquea respecto a las vértebras. [[K5 s. 42]]</p>
    <p>La bifurcación, que en el cadáver en decúbito supino corresponde a la unión manubrioesternal, puede verse más abajo en la radiografía oblicua de una persona viva en bipedestación. [[K5 s. 42]] Por ello, para el borde inferior del cricoides, la escotadura supraesternal y la carina, indique primero en qué condiciones y respecto a qué estructura describe cada nivel. [[K5 s. 42]]</p>
  </details>
</section>
<section class="wrap blk ders-sec" id="an01d-brons">
  <h2>De la carina al orificio del lóbulo superior</h2>
  <p class="intro">La salida temprana del bronquio del lóbulo superior derecho determina la forma del tubo de doble luz derecho. [[K5 s. 46–47]]</p>
  <div class="viz"><div class="viz-head"><h3>Bronquios principales derecho e izquierdo en vista anterior</h3></div><div data-viz="an01d_brons"></div><p class="viz-cap" aria-live="polite"></p></div>
  <div class="an01d-kartlar">
    <div class="card"><h3>La carina en la broncoscopia</h3>
      <p>El cartílago en forma de quilla situado dentro de la bifurcación forma en la broncoscopia una cresta sagital afilada. [[K5 s. 42]] El aplanamiento del borde suele sugerir que los ganglios linfáticos hiliares están aumentados de tamaño o que una fibrosis, un tumor u otra patología ha alterado de forma marcada la anatomía pulmonar. [[K5 s. 42–43]]</p>
    </div>
    <div class="card"><h3>Bronquio princ. D</h3>
      <p>El bronquio principal derecho, que lleva el aire al pulmón mayor, es más ancho, forma un ángulo de 25° con la vertical y da la rama del lóbulo superior en los primeros 2,5 cm. [[K5 s. 46]] Por eso los cuerpos extraños y las sondas de aspiración entran con más facilidad en el bronquio derecho. [[K5 s. 46–47]]</p>
      <p>La vena ácigos describe un arco sobre el bronquio, mientras que la arteria pulmonar derecha pasa primero por debajo y después gira hacia delante. [[K5 s. 47]]</p>
    </div>
    <div class="card"><h3>Bronquio princ. I</h3>
      <p>Para llegar al hilio, el bronquio izquierdo se dirige lateralmente por detrás del cayado aórtico, forma un ángulo de 45° con la vertical y mide 5 cm. [[K5 s. 46–47]] Pasa por debajo del cayado, por delante del esófago, del conducto torácico y de la aorta descendente. [[K5 s. 47]] La arteria pulmonar izquierda se sitúa primero por encima del bronquio y después por delante. [[K5 s. 47]]</p>
    </div>
    <div class="card"><h3>Orificios lobares y elección del tubo</h3>
      <p>En la vista anterior se distinguen los bronquios lobares superior, medio e inferior a la derecha y las ramas apicoposterior, anterior y lingular a la izquierda. [[K5 s. 43]] En la ramificación del lóbulo inferior se muestran la rama apical y las ramas basales anterior, lateral y posterior, además de la rama basal medial (cardíaca) derecha. [[K5 s. 43]]</p>
      <p>Como el orificio del bronquio del lóbulo superior derecho está muy cerca de la carina, un tubo colocado en el bronquio derecho puede ocluirlo. [[K5 s. 47]] La ventana lateral situada en la zona del balón distal del tubo de doble luz derecho se alinea con el orificio del lóbulo superior. [[K5 s. 47]] A la izquierda, los 5 cm entre la carina y el orificio del lóbulo superior dejan espacio para el extremo con balón, por lo que no hace falta una ventana especial. [[K5 s. 47]] La colocación se comprueba de forma rutinaria con fibrobroncoscopia. [[K5 s. 47]]</p>
    </div>
  </div>
  <aside class="note plain"><b>Nota del Atlas.</b> La traducción de K5 menciona el riesgo de que un tubo colocado en el bronquio derecho ocluya el lóbulo inferior. [[K5 s. 47]] Lo correcto es que el orificio que un tubo del bronquio principal derecho puede ocluir es el del bronquio del lóbulo superior derecho; por eso existe la ventana lateral.</aside>
  <details class="note plain"><summary>Interprete la imagen de fibrobroncoscopia</summary>
    <p><b>¿Por qué no basta con ver que se ha entrado en el bronquio principal derecho para afirmar que el tubo derecho está bien colocado?</b></p>
    <p>Desde la carina hasta el orificio del lóbulo superior derecho hay solo 2,5 cm. [[K5 s. 46]] En este espacio tan corto hay que describir la relación entre las dos aberturas. La abertura lateral del tubo derecho debe mirar hacia el orificio del lóbulo superior derecho y la vía hacia el lóbulo inferior debe permanecer permeable. [[K5 s. 47]]</p>
    <p>En el tubo izquierdo no hace falta buscar esa misma abertura lateral. [[K5 s. 47]] A la izquierda, los 5 cm entre la carina y el orificio del lóbulo superior alojan el extremo con balón del tubo. [[K5 s. 47]] En ambos lados, el control que describe K5 para valorar la colocación del tubo es la fibrobroncoscopia. [[K5 s. 47]]</p>
  </details>
</section>
<section class="wrap blk ders-sec" id="an01d-plevra">
  <h2>Hojas pleurales y proyección de superficie</h2>
  <p class="intro">Los bordes inferiores del pulmón y del saco pleural no coinciden en la respiración tranquila; entre ambos queda un receso que puede utilizarse en la inspiración forzada. [[K5 s. 49]]</p>
  <div class="viz"><div class="viz-head"><h3>Tres referencias de superficie del borde inferior</h3></div><div data-viz="an01d_yansima"></div><p class="viz-cap" aria-live="polite"></p></div>
  <div class="an01d-kartlar">
    <div class="card"><h3>Cambio de hoja en el hilio</h3>
      <p>Durante el desarrollo, cuando el pulmón invagina la cavidad celómica, se forma un saco de doble pared con superficie serosa. [[K5 s. 48]] La hoja visceral cubre la superficie del pulmón y las cisuras; la hoja parietal cubre el diafragma, la pared torácica, el vértice del tórax y el mediastino. [[K5 s. 48]]</p>
      <p>Las hojas se unen en el lugar de la invaginación, en la raíz del pulmón, y sus pliegues, que cuelgan del hilio, forman el ligamento pulmonar. [[K5 s. 48]] Una fina película de líquido seroso humedece el espacio virtual que queda entre ellas. [[K5 s. 48]]</p>
    </div>
    <div class="card"><h3>Plano quirúrgico de separación</h3>
      <p>Despegar la pleura visceral desgarra el parénquima pulmonar al que está firmemente adherida. [[K5 s. 48]] En cambio, la fina fascia extrapleural, formada por tejido conjuntivo laxo, permite separar la pleura parietal de la pared torácica con facilidad y sin sangrado. [[K5 s. 48]]</p>
    </div>
    <div class="card"><h3>De la cúpula al esternón</h3>
      <p>El vértice de la pleura asciende unos 4 cm por encima del tercio medial de la clavícula. [[K5 s. 48]] El borde anterior desciende por detrás de la articulación esternoclavicular y, a nivel del cartílago de la segunda costilla, en el ángulo de Louis, se encuentra con el borde contralateral por detrás del esternón. [[K5 s. 48]]</p>
      <p>A la izquierda, el borde se adapta a la escotadura cardíaca del pulmón a nivel del cartílago de la cuarta costilla, se dirige hacia el borde lateral del esternón y desciende desde allí hasta el sexto cartílago. [[K5 s. 48]] El borde derecho desciende recto y sobrepasa algo el ángulo costoxifoideo derecho. [[K5 s. 49]]</p>
    </div>
    <div class="card"><h3>Receso costodiafragmático</h3>
      <p>La pleura parietal no llega a la línea de inserción del diafragma: el músculo diafragma se apoya directamente en los cartílagos costales y los espacios intercostales más inferiores. [[K5 s. 49]] En la respiración tranquila, la base del pulmón no llena el fondo del saco y queda un receso en hendidura entre las pleuras costal y diafragmática, que se tocan. [[K5 s. 49]]</p>
      <p>Al leer la proyección de superficie, distinga la línea de la pleura de las líneas de los lóbulos y las cisuras del pulmón. [[K5 s. 48–49]] En la vista anterior se muestran, a la derecha, los lóbulos superior, medio e inferior con las cisuras horizontal y oblicua, y a la izquierda, los lóbulos superior e inferior con la cisura oblicua. [[K5 s. 48]] En la vista posterior se sigue la cisura oblicua entre los lóbulos superior e inferior y el borde pleural situado más abajo. [[K5 s. 49]] En la inspiración forzada el pulmón se expande hacia el receso. [[K5 s. 49]] Al llegar al riñón o a la glándula suprarrenal por el lecho de la duodécima costilla o por debajo de ella, el receso puede abrirse sin querer. [[K5 s. 49]]</p>
    </div>
  </div>
  <details class="note plain"><summary>De la referencia de superficie al receso</summary>
    <p><b>Al abordar el riñón por el lecho de la duodécima costilla, ¿qué zona que el pulmón no llena en la respiración tranquila puede quedar abierta?</b></p>
    <p>Esta zona, donde se encuentran las pleuras costal y diafragmática, no está completamente ocupada por el pulmón en la respiración tranquila. [[K5 s. 49]]</p>
    <p>Por tanto, la estructura vecina al campo quirúrgico es el receso costodiafragmático. [[K5 s. 49]]</p>
  </details>
</section>
<section class="wrap blk ders-sec" id="an01d-dren">
  <h2>Zona de entrada del tubo torácico</h2>
  <p class="intro">Puede ser necesario un tubo torácico para evacuar el aire o líquidos, como la sangre, del espacio pleural. [[K5 s. 49]]</p>
  <div class="viz"><div class="viz-head"><h3>Límites del triángulo de seguridad</h3></div><div data-viz="an01d_ucgen"></div><p class="viz-cap" aria-live="polite"></p></div>
  <div class="an01d-kartlar">
    <div class="card"><h3>Líquido y diafragma</h3>
      <p>Para el drenaje de líquido, K5 recoge la recomendación de la Sociedad Británica del Tórax de usar guía ecográfica a fin de determinar las loculaciones y el engrosamiento pleural. [[K5 s. 49]] La imagen en tiempo real mejora la seguridad al permitir distinguir el diafragma, que se mueve con la respiración, aunque puede no ser aplicable en condiciones extremas. [[K5 s. 49–50]]</p>
    </div>
    <div class="card"><h3>Posición y entrada</h3>
      <p>En el dibujo de K5 también se muestran la línea medioaxilar y el nivel del pezón. [[K5 s. 50]] Una vez elegido el lugar, si es necesario se infiltra por vía subcutánea lidocaína con adrenalina (máximo 3 mg/kg) y se practica una pequeña incisión cutánea. [[K5 s. 50]]</p>
    </div>
    <div class="card"><h3>Calibre pequeño y medio</h3>
      <p>Con tubos de 8–14 F puede no ser necesaria la disección roma. [[K5 s. 51]] Cuando se detecta aire o líquido con la aguja y la jeringa, se pasa una guía a través de la aguja, se dilata el trayecto con un dilatador y se puede avanzar el tubo bajo control de imagen. [[K5 s. 51]] Con tubos de 16–24 F puede emplearse la técnica de Seldinger o la disección roma. [[K5 s. 51]]</p>
    </div>
    <div class="card"><h3>Calibre grande</h3>
      <p>La incisión y la disección roma con una pinza tipo Spencer Wells o similar se realizan por el borde superior de la costilla inferior, para proteger los vasos y el nervio que discurren bajo la costilla superior. [[K5 s. 51]]</p>
      <p>Con el dedo se pueden detectar adherencias locales y apartar el pulmón del punto de entrada. [[K5 s. 50–51]] El tubo se sujeta con una pinza grande y se introduce en el espacio pleural; no se utiliza el trocar afilado incluido en el equipo. [[K5 s. 51]] K5 indica que la posición de todos los tubos torácicos y catéteres intrapleurales se confirme con una radiografía de tórax tras el procedimiento. [[K5 s. 51]]</p>
    </div>
  </div>
  <details class="note plain"><summary>Dos preguntas de posición distintas</summary>
    <p><b>¿Cómo distingue entre elegir el punto de inserción para drenar el líquido pleural y confirmar la posición final del tubo?</b></p>
    <p>Antes de la inserción, la ecografía permite localizar las colecciones de líquido tabicadas y detectar el engrosamiento pleural. [[K5 s. 49]] La ventaja añadida del control en tiempo real es que permite distinguir el diafragma a lo largo de la respiración. [[K5 s. 49]]</p>
    <p>Indique con qué técnica se avanza el tubo, junto con su calibre. [[K5 s. 51]] En calibres pequeños pueden usarse guía y dilatador, mientras que en calibres grandes se necesita disección roma. [[K5 s. 51]] El paso para valorar la posición final es la radiografía de tórax, para todos los catéteres intrapleurales. [[K5 s. 51]]</p>
  </details>
</section>
<section class="wrap blk ders-sec" id="an01d-duvar">
  <h2>Capas y vasos del espacio intercostal</h2>
  <p class="intro">Entre los músculos y aponeurosis finos y resistentes que cubren el espacio intercostal pasan nervios, vasos y linfáticos. [[K5 s. 51]]</p>
  <div class="viz"><div class="viz-head"><h3>Plano protegido bajo la costilla superior</h3></div><div data-viz="an01d_aralik"></div><p class="viz-cap" aria-live="polite"></p></div>
  <div class="an01d-kartlar">
    <div class="card"><h3>Capas externa y media</h3>
      <p>Las tres capas musculares de la pared torácica se corresponden con las de la pared lateral del abdomen. [[K5 s. 52]] Las fibras de los intercostales externos van del borde inferior de la costilla superior al borde superior de la inferior, hacia abajo y hacia delante. [[K5 s. 52]] Son musculares desde el tubérculo, por detrás, hasta cerca de la unión costocondral, por delante; desde allí continúan como membrana intercostal anterior hasta el borde del esternón. [[K5 s. 52]]</p>
      <p>Los intercostales internos nacen del esternón y, en los espacios inferiores, del extremo anterior de los cartílagos. [[K5 s. 52]] Sus fibras, dirigidas hacia abajo y atrás, llegan al ángulo de la costilla, y más atrás las sustituye la membrana intercostal posterior. [[K5 s. 52]]</p>
    </div>
    <div class="card"><h3>Capa más interna discontinua</h3>
      <p>Por delante, el transverso del tórax (esternocostal) se abre en abanico desde el lado del esternón inferior hacia los cartílagos de las costillas 2.ª a 6.ª. [[K5 s. 53]] En la parte lateral, los intercostales más profundos (intercostales íntimos) se fusionan con los intercostales internos, salvo donde pasa el paquete neurovascular. [[K5 s. 53]]</p>
      <p>Por detrás, los fascículos musculares subcostales situados cerca de los ángulos de las costillas inferiores cruzan dos o tres espacios en la misma dirección que los intercostales internos. [[K5 s. 53]] El tejido membranoso que une los fascículos se continúa por arriba con la membrana suprapleural (fascia de Sibson). [[K5 s. 53]]</p>
    </div>
    <div class="card"><h3>Fascia y plano del paquete</h3>
      <p>La fascia endotorácica laxa, equivalente de la fascia transversalis del abdomen, es el plano quirúrgico de despegamiento entre el músculo y la pleura parietal. [[K5 s. 53]] Por detrás, el paquete se encuentra entre la membrana intercostal posterior y la pleura; a nivel del ángulo costal se introduce entre el intercostal interno y el íntimo. [[K5 s. 53]] En el surco de la costilla superior se ordenan, de arriba abajo, la vena intercostal posterior, la arteria intercostal posterior y el nervio intercostal. [[K5 s. 53]]</p>
    </div>
    <div class="card"><h3>Movimiento de las costillas en la respiración</h3>
      <p>La parálisis intercostal reduce el movimiento de las costillas en la respiración tranquila. [[K5 s. 53]] La función exacta de estos músculos se ha discutido con experimentos en animales, modelos y geometría, y se ha aclarado con la electromiografía. [[K5 s. 53]] En la inspiración los intercostales se contraen y su actividad eléctrica aumenta a medida que crece el esfuerzo respiratorio. [[K5 s. 53]] La elevación y la rotación hacia fuera de las costillas aumentan tanto el diámetro anteroposterior como el lateral del tórax. [[K5 s. 53]]</p>
      <p>En la espiración forzada, los intercostales inferiores se contraen, probablemente tiran hacia abajo de las costillas inferiores, fijadas por los músculos abdominales, reducen el volumen y mantienen rígidos los espacios. [[K5 s. 53]] La fijación de la pared torácica, como en la espondilitis anquilosante, reduce la capacidad respiratoria máxima en torno a un 20–30%. [[K5 s. 53]]</p>
    </div>
  </div>
  <details class="note plain"><summary>Cambio de plano en el ángulo de la costilla</summary>
    <p><b>Si sigue un nervio intercostal desde atrás hacia el lado, ¿qué capa muscular aparece entre el nervio y la pleura parietal?</b></p>
    <p>Por detrás, busque el paquete entre la membrana intercostal posterior y la pleura. [[K5 s. 53]] Al llegar al ángulo de la costilla, el paquete se introduce entre el músculo intercostal interno y el músculo íntimo. [[K5 s. 53]] Así, en la pared lateral, la capa intercostal íntima se sitúa en un plano más profundo que el nervio. [[K5 s. 53]]</p>
    <p>Al mostrar este cambio, no modifique la altura del nervio dentro del surco. En el surco del borde inferior de la costilla superior, la vena está más arriba, la arteria en el medio y el nervio más abajo. [[K5 s. 53]] El plano quirúrgico que separa la pleura parietal de la pared torácica es, en cambio, el tejido conjuntivo laxo situado por debajo de los músculos. [[K5 s. 53]]</p>
  </details>
</section>
<section class="wrap blk ders-sec" id="an01d-damar">
  <h2>¿De dónde llega la sangre a un espacio intercostal?</h2>
  <p class="intro">En los nueve espacios superiores, la arteria que llega por detrás y su colateral se unen con las dos arterias que llegan por delante. [[K5 s. 54]]</p>
  <table class="tbl an01d-koken"><caption>Origen de las arterias intercostales según el espacio [[K5 s. 54]]</caption>
    <thead><tr><th scope="col">Espacio</th><th scope="col">Arteria posterior</th><th scope="col">Par de arterias anteriores</th></tr></thead>
    <tbody>
      <tr><th scope="row">1.º–2.º</th><td>Arteria intercostal suprema</td><td>Arteria torácica interna</td></tr>
      <tr><th scope="row">3.º–6.º</th><td>Aorta torácica</td><td>Arteria torácica interna</td></tr>
      <tr><th scope="row">7.º–9.º</th><td>Aorta torácica</td><td>Arteria musculofrénica</td></tr>
      <tr><th scope="row">10.º–11.º</th><td>Aorta torácica</td><td>Ninguna</td></tr>
    </tbody>
  </table>
  <div class="viz"><div class="viz-head"><h3>Dos anastomosis arteriales en un espacio intercostal</h3></div><div data-viz="an01d_damar"></div><p class="viz-cap" aria-live="polite"></p></div>
  <div class="an01d-kartlar">
    <div class="card"><h3>Arterias posteriores</h3>
      <p>Las arterias de los espacios 3.º a 11.º nacen directamente de la aorta torácica y las dos primeras, de la arteria intercostal suprema del tronco costocervical. [[K5 s. 54]] La arteria intercostal suprema describe un arco sobre la fascia de Sibson hasta situarse delante del cuello de la primera costilla; allí tiene medialmente el tronco simpático y lateralmente la raíz de T1. [[K5 s. 54]]</p>
      <p>Cada arteria posterior da una rama colateral. En los nueve espacios superiores, la arteria posterior y su rama colateral se anastomosan con las dos arterias intercostales anteriores. [[K5 s. 54]]</p>
    </div>
    <div class="card"><h3>Venas posteriores</h3>
      <p>El retorno venoso es variable. [[K5 s. 54]] A ambos lados, la primera vena desemboca en la vena vertebral o en la braquiocefálica. [[K5 s. 54]] Las venas segunda, tercera y, a veces, cuarta se unen y forman la vena intercostal superior. [[K5 s. 54]]</p>
      <p>A la derecha esta vena desemboca en la ácigos; a la izquierda pasa sobre el cayado aórtico, entre los nervios frénico y vago, y desemboca en la vena braquiocefálica izquierda. [[K5 s. 54]] Las ocho venas inferiores drenan a la derecha en la ácigos y a la izquierda, en grupos de cuatro, en las venas hemiácigos superior e inferior. [[K5 s. 54]]</p>
    </div>
    <div class="card"><h3>Vasos torácicos internos</h3>
      <p>La arteria nace de la primera porción de la subclavia, desciende a un dedo de distancia lateral al esternón por detrás de los seis cartílagos costales superiores y se divide en las arterias epigástrica superior y musculofrénica. [[K5 s. 54]] Al principio se apoya directamente en la pleura y, desde el tercer cartílago costal hasta su terminación, está protegida por delante del transverso del tórax. [[K5 s. 54]]</p>
      <p>Sus ramas perforantes, que atraviesan cada espacio, irrigan el pectoral mayor, la piel y, en la mujer, la mama; las mayores ramas mamarias son las 2.ª a 4.ª. [[K5 s. 54]] Otras ramas van al mediastino y al pericardio, y la arteria pericardiofrénica acompaña al nervio frénico. [[K5 s. 54]]</p>
    </div>
    <div class="card"><h3>Anastomosis anteriores y linfáticos</h3>
      <p>La arteria torácica interna irriga los seis primeros espacios, cada uno con dos arterias intercostales anteriores, y su rama musculofrénica irriga los espacios 7.º a 9.º. [[K5 s. 54]] La vena torácica interna acompaña a la arteria y desemboca en la vena braquiocefálica del mismo lado. [[K5 s. 54]]</p>
      <p>Los ganglios situados junto a los vasos torácicos internos reciben la linfa de la mama y la conducen al conducto torácico o al tronco linfático mediastínico. [[K5 s. 54]]</p>
    </div>
  </div>
  <details class="note plain"><summary>Dos orígenes distintos en el mismo espacio</summary>
    <p><b>Siga hasta su origen los vasos que llegan por delante y por detrás al octavo espacio intercostal. ¿Es válida la misma respuesta para el segundo espacio?</b></p>
    <p>En el octavo espacio, las dos arterias intercostales anteriores proceden de la rama musculofrénica. [[K5 s. 54]] Por detrás están la arteria intercostal posterior, que nace de la aorta torácica, y su rama colateral. [[K5 s. 54]] Estos dos pares siguen la disposición anastomótica de los nueve espacios superiores. [[K5 s. 54]]</p>
    <p>En el segundo espacio se mantiene la disposición, pero cambia el origen en los dos extremos. [[K5 s. 54]] El par anterior procede directamente de la arteria torácica interna. [[K5 s. 54]] Al describir el origen de la arteria posterior, mencione el tronco costocervical y su rama intercostal suprema. [[K5 s. 54]]</p>
  </details>
</section>
<section class="wrap blk ders-sec" id="an01d-sinir">
  <h2>Anatomía de los nervios de la pared torácica aplicada al bloqueo intercostal</h2>
  <p class="intro">Los nervios intercostales son las ramas primarias anteriores de T1–T11 y cada uno avanza por el paquete neurovascular de su propio espacio. [[K5 s. 54]]</p>
  <div class="viz"><div class="viz-head"><h3>Hueso y paquete en el bloqueo intercostal</h3></div><div data-viz="an01d_blok"></div><p class="viz-cap" aria-live="polite"></p></div>
  <div class="an01d-kartlar">
    <div class="card"><h3>Distribución segmentaria</h3>
      <p>Los nervios intercostales proporcionan la sensibilidad segmentaria del tronco y de la cara medial del brazo, así como la inervación motora de los músculos intercostales y de la pared abdominal anterior. [[K5 s. 55]] Los cinco nervios inferiores (T7–T11) mantienen en el abdomen el plano entre el oblicuo interno y el transverso del abdomen, es decir, entre las capas musculares segunda y tercera. [[K5 s. 54–55]]</p>
      <p>En el corte que incluye los cartílagos de la octava y la novena costillas puede seguirse el trayecto del octavo nervio. [[K5 s. 52]] En este corte se distinguen las ramas primarias anterior y posterior, las ramas cutáneas lateral y anterior, el recto y su vaina, y el peritoneo. [[K5 s. 52]] Entre los músculos del mismo corte se encuentran el serrato anterior, el dorsal ancho, el erector de la columna, el trapecio y el oblicuo externo. [[K5 s. 52]]</p>
    </div>
    <div class="card"><h3>Ramas especiales de T1 y T2</h3>
      <p>La rama grande de T1 cruza el cuello de la primera costilla, se une a C8 y participa en el tronco inferior del plexo braquial. [[K5 s. 55]] Por esta rama, T1 es la mayor de las ramas torácicas; su rama intercostal pequeña es exclusivamente motora. [[K5 s. 55]]</p>
      <p>La rama cutánea lateral de T2, como nervio intercostobraquial, cruza el techo de la axila y proporciona sensibilidad a la piel medial del brazo hasta el codo. [[K5 s. 56]] Como no participa en el plexo, el bloqueo del plexo braquial no la afecta. [[K5 s. 56]] En el paciente despierto, para el torniquete en el brazo se necesita anestesia local subcutánea en la axila, a lo largo del borde medial del brazo. [[K5 s. 56]]</p>
    </div>
    <div class="card"><h3>Ramas de los demás nervios intercostales</h3>
      <p>La rama colateral motora se separa en el ángulo costal y termina en un músculo o vuelve al nervio principal formando un asa. [[K5 s. 55]] La rama cutánea lateral se dirige a la superficie en la línea medioaxilar y se divide en una rama anterior y otra posterior. [[K5 s. 55]]</p>
      <p>Las ramas cutáneas anteriores pasan a la superficie por delante de los vasos torácicos internos en los seis espacios superiores e inervan la piel. [[K5 s. 55]] Las ramas de los cinco nervios inferiores perforan el recto del abdomen para llegar a la pared abdominal anterior. [[K5 s. 55]] Al levantar la piel y la fascia superficial pueden verse las ramas terminales a nivel de T10, T11 y T12. [[K5 s. 55]] En la vista superficial de la pared abdominal se muestran también las ramas laterales subcostal e iliohipogástrica, el nervio ilioinguinal, la vaina anterior del recto y el cordón espermático. [[K5 s. 55]]</p>
    </div>
    <div class="card"><h3>Aplicación y dosis en el bloqueo</h3>
      <p>K5 describe el bloqueo intercostal para el dolor tras cirugía torácica o de abdomen superior, en las fracturas costales y en dolores crónicos como la neuralgia posherpética. [[K5 s. 56]]</p>
      <p>Como pueden ser necesarias varias inyecciones y la absorción sistémica desde esta región es rápida, hay que vigilar la dosis total. [[K5 s. 56]]</p>
    </div>
  </div>
  <nav class="ders-gec" aria-label="Atlas de bloqueos nerviosos">
    <a href="https://atlas.anesthesiabriefs.com/nerve-block/?blok=serratus">Bloqueo del plano del serrato anterior ↗</a>
    <a href="https://atlas.anesthesiabriefs.com/nerve-block/?blok=pecs">Bloqueo PECS II ↗</a>
    <a href="https://atlas.anesthesiabriefs.com/nerve-block/?blok=paravertebral">Bloqueo paravertebral torácico ↗</a>
  </nav>
  <details class="note plain"><summary>Sensibilidad conservada tras el bloqueo del plexo</summary>
    <p><b>En un paciente despierto con bloqueo del plexo braquial, ¿qué rama explica el dolor del torniquete en la cara medial del brazo?</b></p>
    <p>Empiece distinguiendo T1 de T2. La rama grande que se separa de T1 cruza el cuello de la primera costilla y forma con C8 el tronco inferior. [[K5 s. 55]] La rama cutánea lateral de T2, en cambio, pasa por el techo de la axila hacia la cara medial del brazo y lleva la sensibilidad de la piel hasta el codo. [[K5 s. 56]]</p>
    <p>Esta segunda rama es el nervio intercostobraquial y, al no formar parte del plexo braquial, el bloqueo del plexo no la afecta. [[K5 s. 56]] La medida adicional que K5 describe para la analgesia del torniquete se aplica por vía subcutánea a lo largo del borde medial del brazo, en la axila. [[K5 s. 56]]</p>
  </details>
</section>
<section class="wrap blk ders-sec" id="an01d-p1">
  <h2>Part I · Verdadero/falso múltiple</h2><p>Valore cada afirmación por separado.</p>
  <div class="viz"><div data-viz="mtf" data-q="an01d-1"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="an01d-2"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="an01d-3"></div></div>
</section>
<section class="wrap blk ders-sec" id="an01d-p2">
  <h2>Part II · SOE 1 · Anatomía aplicada</h2>
  <div class="card soe-soru"><span class="tag basic">Pregunta inicial</span><p>Se planea un drenaje torácico por derrame pleural en un paciente. Señale la zona de entrada en la pared torácica lateral. ¿Por qué borde avanza y qué estructuras protege?</p></div>
  <h3>Esquema de respuesta</h3><ol class="iskelet">
    <li>Localice el borde lateral del pectoral mayor y el borde anterior del dorsal ancho; coloque la base en el quinto espacio y el vértice bajo la axila. [[K5 s. 50]]</li>
    <li>En el drenaje de líquido, valore con ecografía las loculaciones, el engrosamiento pleural y el diafragma durante la respiración. [[K5 s. 49]]</li>
    <li>Como en el surco inferior de la costilla superior se ordenan la vena, la arteria y el nervio, en un drenaje de calibre grande la disección roma se hace por el borde superior de la costilla inferior. [[K5 s. 51–53]]</li>
    <li>Con el dedo se puede comprobar si hay adherencias pulmonares y la posición del tubo se confirma después del procedimiento con una radiografía de tórax. [[K5 s. 51]]</li>
  </ol>
  <div class="cols"><div class="note"><b>Dibuje.</b> Dibuje dos costillas y las tres capas musculares. Ordene la vena, la arteria y el nervio en el surco de la costilla superior y muestre la entrada del drenaje por el borde superior de la costilla inferior. [[K5 s. 51–53]]</div>
  <div class="note plain"><b>Posibles preguntas adicionales</b><p>¿A qué nivel está el punto más bajo de la pleura en la línea medioaxilar? ¿Por qué hace falta la ventana lateral del tubo de doble luz derecho? ¿Por qué puede doler el torniquete del brazo tras un bloqueo del plexo braquial?</p></div></div>
</section>
<section class="wrap blk ders-sec" id="an01d-ozet">
  <h2>Resumen</h2><ul class="ozet">
    <li>La tráquea comienza en C6; la bifurcación está en T4 en el cadáver conservado, pero en el vivo en bipedestación y con inspiración máxima puede descender hasta T6. [[K5 s. 42]]</li>
    <li>El bronquio principal derecho es más vertical, ancho y corto, y el orificio del lóbulo superior derecho se alinea con la ventana del tubo de doble luz. [[K5 s. 46–47]]</li>
    <li>El borde inferior de la pleura está a nivel de la 8.ª costilla en la línea medioclavicular, de la 10.ª costilla en la línea medioaxilar y de la apófisis espinosa de T12 por detrás. [[K5 s. 49]]</li>
    <li>Para la entrada del drenaje se elige el borde superior de la costilla, mientras que en el bloqueo intercostal se apunta al nervio situado bajo la costilla superior. [[K5 s. 51]] [[K5 s. 56]]</li>
  </ul>
  <div data-viz="tamam" data-modul="anatomi" data-bolum="01d"></div>
  <nav class="ders-gec" aria-label="Entre lecciones"><a href="#/dersler/anatomi/01c">← Laringe</a><a href="#/dersler/anatomi/01e">Siguiente: Mediastino y pulmones →</a></nav>
</section>
`,
};
