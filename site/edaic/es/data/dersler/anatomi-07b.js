VERI.sorular = VERI.sorular || {};
VERI.sorular['an07b-1'] = {
  no: 1, kok: 'Órbita ósea y sus aberturas', kagit: 'Paper A · Anatomía', kaynak: '[[K5 s. 303–305]]',
  onermeler: [
    { t: 'La fisura orbitaria inferior queda entre las alas menor y mayor del esfenoides.', d: false, n: 'La abertura entre las dos alas es la fisura superior; la fisura inferior queda entre el ala mayor y el maxilar. [[K5 s. 304]]' },
    { t: 'La arteria oftálmica pasa por el agujero óptico.', d: true, n: 'La arteria oftálmica llega a la órbita por este agujero junto con el nervio óptico. [[K5 s. 305]]' },
    { t: 'Las paredes mediales de las dos órbitas forman un ángulo recto entre sí.', d: false, n: 'Las paredes mediales son paralelas y las dos paredes laterales forman un ángulo recto entre sí. [[K5 s. 303–304]]' },
    { t: 'El surco infraorbitario se convierte en un conducto en el maxilar.', d: true, n: 'El conducto termina en el agujero infraorbitario de la cara anterior del maxilar. [[K5 s. 304]]' },
    { t: 'Las venas oftálmicas abandonan la órbita por el agujero óptico.', d: false, n: 'Las venas oftálmicas superior e inferior pasan por la fisura orbitaria superior. [[K5 s. 305]]' },
  ],
};

VERI.sorular['an07b-2'] = {
  no: 2, kok: 'Globo ocular y músculos', kagit: 'Paper A · Anatomía', kaynak: '[[K5 s. 306–310]]',
  onermeler: [
    { t: 'El humor acuoso pasa de la cámara posterior a la anterior a través de la pupila.', d: true, n: 'La pupila comunica la cámara situada detrás del iris con la cámara situada entre la córnea y el iris. [[K5 s. 309]]' },
    { t: 'El disco óptico es lateral a la mácula.', d: false, n: 'El disco es medial a la mácula, en el punto por donde salen del ojo las fibras nerviosas. [[K5 s. 308]]' },
    { t: 'Ambos músculos oblicuos se insertan en la esclera por detrás del ecuador.', d: true, n: 'Los oblicuos se insertan por detrás del ecuador y los cuatro rectos, por delante. [[K5 s. 310]]' },
    { t: 'El recto superior y el oblicuo inferior producen juntos una elevación pura.', d: true, n: 'La acción vertical común de ambos músculos es la elevación. [[K5 s. 310]]' },
    { t: 'El nervio motor del recto lateral es el nervio troclear.', d: false, n: 'El recto lateral está inervado por el nervio abducens y el oblicuo superior, por el nervio troclear. [[K5 s. 310]]' },
  ],
};

VERI.sorular['an07b-3'] = {
  no: 3, kok: 'Sensibilidad del párpado y bloqueos orbitarios', kagit: 'Paper A · Anatomía', kaynak: '[[K5 s. 305–306]] [[K5 s. 312–314]]',
  onermeler: [
    { t: 'La inyección peribulbar se hace dentro del cono de los rectos.', d: false, n: 'La inyección peribulbar se hace fuera del cono y su efecto se desarrolla por difusión al espacio intraconal. [[K5 s. 306]]' },
    { t: 'El nervio infratroclear contribuye a la sensibilidad del párpado inferior.', d: true, n: 'Tanto el nervio infratroclear como el infraorbitario aportan sensibilidad al párpado inferior. [[K5 s. 312]]' },
    { t: 'El ganglio ciliar se encuentra dentro del cono.', d: true, n: 'El ganglio ciliar es una de las estructuras autónomas del espacio retrobulbar. [[K5 s. 305]]' },
    { t: 'En la inyección sub-Tenon, un mayor volumen facilita la difusión a las vainas musculares.', d: true, n: 'El anestésico que llega a las vainas musculares favorece el bloqueo de los nervios motores. [[K5 s. 314]]' },
    { t: 'El anestésico intraconal puede llegar al tronco del encéfalo a lo largo de la vaina dural del nervio óptico.', d: true, n: 'La vaina del nervio óptico es una vía por la que el anestésico puede propagarse desde la órbita al tronco del encéfalo. [[K5 s. 314]]' },
  ],
};

SAYFALAR['dersler/anatomi/07b'] = {
  grup: 'dersler', eyebrow: 'Anatomía · Capítulo 7 · Lección 07b', baslik: 'Órbita y su contenido',
  lede: 'La anatomía de la órbita ayuda a comprender los bloqueos regionales en la cirugía ocular, las fracturas por estallido del maxilar y los traumatismos craneales frontales. [[K5 s. 303]]',
  html: `
<nav class="wrap ders-nav" aria-label="En esta lección">
  <button type="button" data-scroll="an07b-kemik"><span>01</span>Órbita ósea</button>
  <button type="button" data-scroll="an07b-apeks"><span>02</span>Vértice orbitario</button>
  <button type="button" data-scroll="an07b-kure"><span>03</span>Globo ocular</button>
  <button type="button" data-scroll="an07b-fundus"><span>04</span>Retina</button>
  <button type="button" data-scroll="an07b-kas"><span>05</span>Músculos y fascia</button>
  <button type="button" data-scroll="an07b-kapak"><span>06</span>Párpados</button>
  <button type="button" data-scroll="an07b-gozyasi"><span>07</span>Lágrima</button>
  <button type="button" data-scroll="an07b-blok"><span>08</span>Bloqueos</button>
  <button type="button" data-scroll="an07b-p1"><span>09</span>Part I</button>
  <button type="button" data-scroll="an07b-p2"><span>10</span>Part II</button>
  <button type="button" data-scroll="an07b-ozet"><span>11</span>Resumen</button>
</nav>

<section class="wrap blk ders-sec" id="an07b-kemik">
  <h2>Órbita ósea y sus aberturas</h2>
  <p class="intro">El borde cuadrangular de la órbita forma la base de la pirámide y el agujero óptico, su vértice. [[K5 s. 303–304]]</p>
  <div class="viz"><div data-viz="an07b_kemik"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Observe la órbita derecha de frente. [[K5 s. 303–304]] Primero siga el borde cuadrangular y después dirija la mirada al agujero óptico, en el fondo de la órbita. [[K5 s. 303–304]] Distinga por su posición el surco lagrimal de la pared medial del surco infraorbitario, que se dirige hacia delante en el suelo. [[K5 s. 304–305]]</p></div>
  <h3>Borde y paredes</h3>
  <p>El hueso frontal, el cigomático y el maxilar forman el borde orbitario, que se puede palpar. [[K5 s. 303]] La escotadura en el centro del borde lateral es la unión de la apófisis frontal del cigomático con la apófisis cigomática del frontal. [[K5 s. 303]] En el centro del borde superior se palpa la escotadura que aloja el nervio supraorbitario, y la presión con la uña duele. [[K5 s. 303]]</p>
  <p>Que haya un agujero en lugar de una escotadura es una excepción; en ese caso la presión con la uña no duele. [[K5 s. 303]] Las paredes mediales, a ambos lados de la cavidad nasal, son paralelas y están separadas unos 2,5 cm. [[K5 s. 303]] Las dos paredes laterales forman un ángulo recto entre sí. [[K5 s. 304]]</p>
  <p>Las paredes medial y lateral miden unos 5 cm cada una, y el diámetro del globo es la mitad de esa medida. [[K5 s. 304]] El volumen de la órbita ósea es de unos 30 mL. [[K5 s. 304]] Al sumar a los tres huesos del borde el etmoides, el esfenoides, el lagrimal y el palatino, se completan los siete huesos que forman la órbita. [[K5 s. 304]]</p>
  <p>La mayor parte de la pared medial la forman el hueso lagrimal y la fina lámina orbitaria del etmoides. [[K5 s. 304]] En el hueso seco, las celdillas aéreas etmoidales se distinguen a través de la lámina translúcida. [[K5 s. 304]] En la línea de unión con el frontal están los agujeros etmoidales anterior y posterior. [[K5 s. 304]]</p>
  <p>La cresta posterior del surco lagrimal es más marcada que la anterior, y a ella se fija el ligamento de control medial de la fascia de Tenon. [[K5 s. 305]] En la cirugía del saco lagrimal, mantenerse en un plano superficial a esta fascia protege el contenido orbitario. [[K5 s. 305]] El borde anterior del hueso lagrimal y el borde posterior de la apófisis frontal del maxilar completan la fosa del saco. [[K5 s. 305]]</p>
  <p>La menor contribución ósea es la apófisis orbitaria del palatino. [[K5 s. 305]] Se sitúa en la unión medial de las fisuras, entre el etmoides y la cara orbitaria del maxilar. [[K5 s. 305]] La fijación laxa del periostio al hueso permite retirar algunos fragmentos de pared sin entrar en la cavidad orbitaria. [[K5 s. 305]]</p>
  <p>Al avanzar en profundidad desde el borde orbitario, siga el extremo anterior de la hendidura inferior. [[K5 s. 304]] El trayecto, que empieza como un surco abierto, queda rodeado de hueso dentro del maxilar y reaparece en la cara en el agujero infraorbitario. [[K5 s. 304]] Esta continuidad muestra la relación entre la salida superficial y los nervios y vasos del suelo de la órbita. [[K5 s. 304]]</p>
  <h3>¿Qué pasa por cada abertura?</h3>
  <dl class="an07b-liste">
    <div><dt>Agujero óptico</dt><dd>Entre el cuerpo del esfenoides y las dos raíces del ala menor pasan el nervio óptico y la arteria oftálmica. [[K5 s. 304–305]]</dd></div>
    <div><dt>Fisura orbitaria superior</dt><dd>La rama superior de la V, lateral al agujero óptico, queda entre las alas menor y mayor del esfenoides. [[K5 s. 304]] Da paso a los nervios III, IV, V₁ y VI y a las venas oftálmicas superior e inferior. [[K5 s. 305]]</dd></div>
    <div><dt>Fisura orbitaria inferior</dt><dd>La rama inferior de la V queda entre el ala mayor y el maxilar. [[K5 s. 304]] El nervio infraorbitario (V₂), la arteria y la vena avanzan desde el surco del suelo orbitario hasta el conducto y salen por el agujero de la cara anterior del maxilar. [[K5 s. 304–305]]</dd></div>
    <div><dt>Agujeros etmoidales</dt><dd>Las ramas etmoidales del nervio nasociliar y los vasos que las acompañan pasan por las aberturas posterior y anterior a la cavidad craneal y a la cavidad nasal, respectivamente. [[K5 s. 305]]</dd></div>
    <div><dt>Otros pasos</dt><dd>Por la escotadura supraorbitaria pasan el nervio homónimo (V₁) y los vasos; por los pequeños conductos cigomaticofacial y cigomaticotemporal, las ramas homónimas de V₂. [[K5 s. 305]] El conducto nasolagrimal es la vía por la que el saco lagrimal drena en la nariz. [[K5 s. 305]] [[K5 s. 313]]</dd></div>
  </dl>
</section>

<section class="wrap blk ders-sec" id="an07b-apeks">
  <h2>Anillo tendinoso en el vértice</h2>
  <p class="intro">El anillo tendinoso, origen común de los cuatro rectos, rodea a la vez el agujero óptico y la parte medial de la fisura orbitaria superior. [[K5 s. 310]]</p>
  <div class="viz"><div data-viz="an07b_apeks"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">El extremo seccionado del nervio, en el centro, señala el conducto óptico. [[K5 s. 304–305]] Siga el límite del anillo tendinoso que lo rodea hacia la fisura orbitaria superior. [[K5 s. 310]] Esta zona, donde el anillo se inserta en el hueso, es el extremo estrecho del cono muscular de los rectos, que se extiende hasta el globo. [[K5 s. 305–306]] [[K5 s. 310]]</p></div>
  <p>Al mirar de frente en profundidad, localice primero el agujero óptico, redondo. [[K5 s. 304]] En esta abertura, la arteria oftálmica acompaña al nervio óptico. [[K5 s. 305]] Al seguir la fisura orbitaria superior, justo lateral a él, verá que su extremo medial queda dentro del anillo muscular común. [[K5 s. 304]] [[K5 s. 310]]</p>
  <h3>Siga los músculos hacia delante</h3>
  <dl class="an07b-liste">
    <div><dt>Del anillo al cono</dt><dd>Los rectos superior, inferior, medial y lateral se separan desde sus estrechos orígenes en el vértice hacia el globo. [[K5 s. 305–306]] [[K5 s. 309–310]] En la grasa entre los músculos se extiende el nervio óptico con su vaina. [[K5 s. 305–306]]</dd></div>
    <div><dt>Nervios dentro del cono</dt><dd>Junto al nervio óptico están los nervios oculomotor y abducens y la rama nasociliar de V₁. [[K5 s. 305]] El ganglio ciliar, dentro del cono, también es una de las estructuras vecinas de la inyección retrobulbar. [[K5 s. 305]]</dd></div>
    <div><dt>Estructuras fuera del cono</dt><dd>Los nervios troclear, frontal y lagrimal se encuentran en la zona del tejido graso extraconal. [[K5 s. 306]] El origen del oblicuo superior también queda justo por encima del anillo común de los rectos. [[K5 s. 310]]</dd></div>
  </dl>
  <p class="note"><b>Distinga los dos anillos.</b> El anillo tendinoso posterior, unido al hueso, es el origen de los rectos. [[K5 s. 310]] El anillo fascial anterior se forma por el engrosamiento de las vainas de los rectos, y su parte inferior se convierte en el ligamento suspensorio que sostiene el globo. [[K5 s. 311]]</p>
</section>

<section class="wrap blk ders-sec" id="an07b-kure">
  <h2>Globo ocular, cámaras y cristalino</h2>
  <p class="intro">La luz que entra por la córnea atraviesa la cámara anterior, la pupila, la cámara posterior, el cristalino y la cámara vítrea hasta llegar a la retina. [[K5 s. 306]]</p>
  <div class="viz"><div data-viz="an07b_kure"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">En el corte, tras localizar la córnea delante y el nervio óptico detrás, examine la pared del globo de dentro afuera. [[K5 s. 306–308]] Entre la retina adyacente al vítreo y la esclera externa se extiende la fina coroides vascular. [[K5 s. 307–308]] Delante, la región ciliar muestra la relación entre estas capas de la pared y el ligamento suspensorio del cristalino. [[K5 s. 307]] [[K5 s. 309]]</p></div>
  <h3>Pared del globo</h3>
  <p>El ojo, cuyos diámetros son todos algo inferiores a 25 mm, consta de dos segmentos esféricos de distinto tamaño. [[K5 s. 306]] La parte transparente que sobresale por delante forma aproximadamente un sexto del globo, y la parte posterior opaca, cinco sextos. [[K5 s. 306]] El nervio óptico entra a unos 3 mm del polo posterior en dirección nasal. [[K5 s. 306]]</p>
  <dl class="an07b-liste">
    <div><dt>Capa fibrosa</dt><dd>La córnea transparente anterior pasa a esclera opaca en la unión esclerocorneal. [[K5 s. 306]] La esclera, resistente, mantiene la forma del globo y ofrece una superficie de inserción a los músculos extraoculares. [[K5 s. 306]] Por detrás, donde el nervio óptico perfora la esclera, esta se une a la vaina dural. [[K5 s. 306]]</dd></div>
    <div><dt>Capa vascular</dt><dd>La coroides, fina y rica en vasos, tapiza la esclera por dentro y es perforada por detrás por el nervio óptico. [[K5 s. 307]] Por delante, la coroides se une al iris a través del cuerpo ciliar. [[K5 s. 307]]</dd></div>
    <div><dt>Cuerpo ciliar</dt><dd>Entre el anillo fibroso continuo con la coroides y el iris hay 60–80 pliegues ciliares dispuestos radialmente. [[K5 s. 307]] Estos procesos ciliares se unen por detrás al ligamento suspensorio del cristalino. [[K5 s. 307]] Los músculos lisos radial externo y circular interno modifican la curvatura del cristalino bajo el control de las fibras parasimpáticas que llegan con el III par craneal. [[K5 s. 307]]</dd></div>
    <div><dt>Iris</dt><dd>Las cuatro capas del disco contráctil que rodea la pupila son, de delante atrás, el revestimiento mesotelial, el estroma de tejido conjuntivo con células pigmentadas, los músculos lisos y la capa celular posterior pigmentada. [[K5 s. 307–308]] La capa posterior continúa con la parte ciliar de la retina. [[K5 s. 308]] Las fibras simpáticas dilatan la pupila mediante el músculo radial; las fibras parasimpáticas del III par craneal la contraen mediante el esfínter circular. [[K5 s. 308]]</dd></div>
  </dl>
  <p>Al leer el corte del segmento anterior, localice primero la pupila. [[K5 s. 306–307]] La abertura central es la pupila, y el disco contráctil que la rodea es el iris. [[K5 s. 307]] El cristalino se sitúa justo detrás de esta abertura y, con sus caras convexas, marca el límite entre el vítreo y el humor acuoso. [[K5 s. 308]]</p>
  <h3>Medios a ambos lados del cristalino</h3>
  <dl class="an07b-liste">
    <div><dt>Cristalino</dt><dd>El cristalino biconvexo, justo detrás del iris, queda entre el humor acuoso y el vítreo. [[K5 s. 308]] Las opacidades (cataratas), sobre todo en su parte central o posterior, pueden impedir la visión. [[K5 s. 308]]</dd></div>
    <div><dt>Humor acuoso</dt><dd>El filtrado de plasma procedente de los vasos del iris y del cuerpo ciliar se secreta primero a la cámara posterior, entre el iris y el cristalino. [[K5 s. 309]] Pasa por la pupila a la cámara anterior, entre la córnea y el iris, y se reabsorbe hacia las venas ciliares a través del seno venoso de la esclera (conducto de Schlemm). [[K5 s. 309]]</dd></div>
    <div><dt>Vítreo</dt><dd>Una fina membrana hialoidea rodea el gel transparente y fluido que llena los cuatro quintos posteriores del globo. [[K5 s. 309]] Lo atraviesa el conducto hialoideo, lleno de linfa. [[K5 s. 309]]</dd></div>
    <div><dt>Acomodación</dt><dd>Los procesos ciliares se fijan a la parte anterior, gruesa, de la membrana hialoidea, y de ahí parte el ligamento suspensorio, que se une a la cápsula del cristalino por delante del ecuador. [[K5 s. 309]] Cuando se contraen las fibras ciliares radiales, el ligamento que sostiene el cristalino se relaja y este se vuelve más convexo. [[K5 s. 309]]</dd></div>
  </dl>
  <p class="note"><b>¿Dónde termina la cámara posterior?</b> Desde el lado de la córnea se atraviesa primero la cámara anterior y después, por la pupila, se llega a la cara posterior del iris. [[K5 s. 306–307]] La cámara posterior es el espacio entre el iris y el cristalino, y su límite posterior es el cristalino. [[K5 s. 309]] Al pasar al amplio espacio que hay más allá del cristalino, ya se han dejado atrás las cámaras por las que circula el humor acuoso y se llega al vítreo, rodeado por la membrana hialoidea. [[K5 s. 306–309]]</p>
</section>

<section class="wrap blk ders-sec" id="an07b-fundus">
  <h2>Retina y fondo de ojo</h2>
  <p class="intro">La luz atraviesa la retina antes de llegar a los bastones y conos. [[K5 s. 306]]</p>
  <div class="viz"><div data-viz="an07b_fundus"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">La imagen muestra el fondo del ojo derecho visto con el oftalmoscopio. [[K5 s. 308]] El disco pálido de donde salen los vasos señala el lado nasal, y la fóvea, en el centro de la mácula, el lado temporal. [[K5 s. 308]] Muestre por separado el punto de salida del nervio de la retina y el correspondiente a la visión central. [[K5 s. 308]]</p></div>
  <dl class="an07b-liste">
    <div><dt>Capas</dt><dd>La retina, capa nerviosa interna del ojo, se extiende entre la coroides y la membrana hialoidea del vítreo. [[K5 s. 306]] [[K5 s. 308]] Es pigmentada por fuera y neural por dentro, y termina por delante en un borde irregular llamado ora serrata. [[K5 s. 308]]</dd></div>
    <div><dt>Trayecto del impulso</dt><dd>La señal, que parte de los bastones y conos, pasa por las neuronas bipolares de la capa intermedia a las células ganglionares. [[K5 s. 306]] [[K5 s. 308]] Los axones ganglionares forman las fibras nerviosas superficiales de la retina y, al converger por detrás, constituyen el nervio óptico, que se extiende desde la órbita al encéfalo. [[K5 s. 306]] [[K5 s. 308]]</dd></div>
    <div><dt>Visión central</dt><dd>En el centro de la mácula lútea, de color amarillo pálido y cercana al polo posterior, está la fóvea. [[K5 s. 307–308]] La mácula es la responsable de la visión central. [[K5 s. 308]]</dd></div>
    <div><dt>Punto ciego</dt><dd>El disco óptico pálido, justo medial a la mácula, es la zona por donde las fibras nerviosas salen de la retina. [[K5 s. 308]] Aquí la arteria central de la retina se divide en ramas superior e inferior y, después, cada una en ramas nasal y temporal. [[K5 s. 308]]</dd></div>
  </dl>
  <h3>Oriéntese en el fondo de ojo</h3>
  <p>En el fondo del ojo derecho busque dos puntos distintos. [[K5 s. 308]] Al seguir hacia atrás las ramas vasculares superior e inferior hasta su raíz, llega al disco óptico. [[K5 s. 308]] Desde allí, mirando hacia el lado temporal, encuentra la mácula, que corresponde al campo de la visión central, y en ella la fóvea central. [[K5 s. 308]]</p>
  <p>Al explicar la vía visual en sentido inverso, parta del disco. [[K5 s. 306]] [[K5 s. 308]] Las fibras que confluyen en el disco son axones de células ganglionares, cuyas aferencias proceden de las neuronas bipolares y, a su vez, las de estas, de los bastones y conos. [[K5 s. 306]] [[K5 s. 308]] Así, aunque la retina tiene varias capas histológicas, su función puede explicarse a partir de tres grupos celulares. [[K5 s. 308]]</p>
</section>

<section class="wrap blk ders-sec" id="an07b-kas">
  <h2>Músculos, movimientos y fascia de Tenon</h2>
  <p class="intro">Los cuatro rectos se insertan por delante del ecuador y los dos oblicuos, por detrás. [[K5 s. 310]]</p>
  <div class="viz"><div data-viz="an07b_kas"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">En la cara superior del ojo derecho, siga los rectos hacia delante. [[K5 s. 309–310]] El tendón del estrecho oblicuo superior, del lado de la pared medial, cambia de dirección en la tróclea, mientras que los rectos se insertan directamente en la esclera. [[K5 s. 310]] El trayecto del segundo oblicuo, que rodea la cara inferior, difiere del del oblicuo superior. [[K5 s. 310]]</p></div>
  <p>Además de estos seis músculos, la órbita contiene el elevador del párpado superior, encargado de levantarlo. [[K5 s. 309]] [[K5 s. 312]]</p>
  <dl class="an07b-liste">
    <div><dt>Rectos</dt><dd>El anillo tendinoso común rodea el agujero óptico y la parte medial de la fisura orbitaria superior. [[K5 s. 310]] Los cuatro rectos nacen de él y se extienden hasta la esclera. [[K5 s. 310]] El recto lateral está inervado por el VI par y los otros tres rectos, por el III par craneal. [[K5 s. 310]]</dd></div>
    <div><dt>Oblicuo superior</dt><dd>Nace justo por encima del anillo. [[K5 s. 310]] Su largo tendón gira en la tróclea fibrosa de la parte medial del techo y se inserta en la esclera, justo lateral a la inserción del recto superior. [[K5 s. 310]] Su nervio motor es el IV. [[K5 s. 310]]</dd></div>
    <div><dt>Oblicuo inferior</dt><dd>Nace de la parte medial de la órbita, rodea la parte inferior del globo a modo de hamaca y se inserta en la esclera entre los rectos superior y lateral. [[K5 s. 310]] Su nervio motor es el III. [[K5 s. 310]]</dd></div>
  </dl>
  <h3>Acciones musculares desde la posición primaria de la mirada</h3>
  <dl class="an07b-liste">
    <div><dt>Rectos medial y lateral</dt><dd>Actúan en un solo eje. [[K5 s. 310]] El recto medial produce aducción y el lateral, abducción. [[K5 s. 310]]</dd></div>
    <div><dt>Rectos superior e inferior</dt><dd>Ambos producen aducción. [[K5 s. 310]] El recto superior añade elevación y rotación medial; el inferior, depresión y rotación lateral. [[K5 s. 310]]</dd></div>
    <div><dt>Oblicuos superior e inferior</dt><dd>Ambos producen abducción. [[K5 s. 310]] El oblicuo superior añade depresión y rotación medial; el inferior, elevación y rotación lateral. [[K5 s. 310]] La regla mnemotécnica del libro, «músculo del vagabundo», recuerda que el oblicuo superior dirige el ojo hacia abajo y afuera. [[K5 s. 310]]</dd></div>
    <div><dt>Movimiento vertical puro</dt><dd>El recto superior y el oblicuo inferior juntos elevan el ojo. [[K5 s. 310]] El recto inferior y el oblicuo superior juntos lo descienden. [[K5 s. 310]]</dd></div>
  </dl>
  <p>Para explicar la depresión pura con el ojo mirando de frente, compare las acciones del recto inferior y del oblicuo superior. [[K5 s. 310]] Ambos descienden el ojo, pero el primero produce aducción y rotación lateral, y el segundo, abducción y rotación medial. [[K5 s. 310]] Estos componentes opuestos se equilibran y queda el efecto vertical común. [[K5 s. 310]]</p>
  <h3>La hamaca que sostiene el globo</h3>
  <p>La fascia de Tenon (vaina del globo) es una fina vaina que se extiende hacia atrás desde la unión corneoescleral. [[K5 s. 310]] En la entrada del nervio óptico se une a la vaina dural y separa el globo de la grasa orbitaria situada entre este y los músculos. [[K5 s. 310]] Los tendones musculares perforan la fascia de Tenon, y esta se refleja sobre el músculo y forma una vaina para cada uno. [[K5 s. 310–311]]</p>
  <p>Las vainas de los rectos se engrosan por delante, justo antes de unirse con la fascia de Tenon, y forman un anillo. [[K5 s. 311]] El engrosamiento inferior del anillo es el ligamento suspensorio del ojo. [[K5 s. 311]] Sus prolongaciones medial y lateral se fijan a las paredes óseas como ligamentos de control y sostienen el globo como una hamaca. [[K5 s. 311]]</p>
</section>

<section class="wrap blk ders-sec" id="an07b-kapak">
  <h2>Párpados y conjuntiva</h2>
  <p class="intro">Los párpados se mueven por la acción del orbicular de los ojos y del elevador del párpado superior, y este movimiento es más evidente en el párpado superior. [[K5 s. 311–312]]</p>
  <div class="viz"><div data-viz="an07b_kapak"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">En el corte, localice primero las raíces de las pestañas y avance desde el borde libre del párpado superior hacia su cara interna. [[K5 s. 311–312]] Justo detrás de las pestañas están los orificios de las glándulas tarsales y, en la cara del párpado que mira al globo ocular, la conjuntiva. [[K5 s. 312]]</p></div>
  <p>El párpado superior es más grande y más móvil. Ambos párpados tienen la misma estructura básica, salvo que solo el superior contiene el músculo elevador. [[K5 s. 311]]</p>
  <dl class="an07b-liste">
    <div><dt>De fuera adentro</dt><dd>Tras la piel y el tejido conjuntivo laxo vienen las fibras del orbicular, las placas tarsales fibrosas densas, las glándulas tarsales y la conjuntiva. [[K5 s. 311–312]]</dd></div>
    <div><dt>Borde del párpado</dt><dd>Las pestañas nacen de la unión entre la piel y la mucosa. [[K5 s. 312]] Justo detrás se abren las glándulas de Meibomio, grandes glándulas sebáceas. [[K5 s. 312]] Su secreción ayuda a sellar la hendidura palpebral cuando se cierran los párpados y forma una fina película sobre la superficie ocular expuesta cuando están abiertos. [[K5 s. 312]] Una glándula obstruida puede dilatarse y convertirse en un quiste. [[K5 s. 312]]</dd></div>
    <div><dt>Ligamentos</dt><dd>Los extremos mediales de las placas tarsales se fijan, mediante el potente ligamento palpebral medial, por delante del saco, en la cresta lagrimal anterior y en la apófisis frontal vecina del maxilar. [[K5 s. 312]] El ligamento palpebral lateral llega al cigomático, justo por dentro del borde orbitario. [[K5 s. 312]]</dd></div>
    <div><dt>Tabique</dt><dd>El fino tabique fibroso unido al periostio del borde orbitario se une arriba a la fascia del elevador y abajo a los bordes de la placa tarsal inferior. [[K5 s. 312]] El espacio preseptal queda por delante de esta lámina. [[K5 s. 312]]</dd></div>
    <div><dt>Sensibilidad</dt><dd>El párpado superior recibe la sensibilidad de las ramas supraorbitaria, supratroclear y lagrimal de V₁. [[K5 s. 312]] La sensibilidad del párpado inferior la llevan los nervios infraorbitario (V₂) e infratroclear (V₁). [[K5 s. 312]] Como estas ramas quedan fuera del cono, el bloqueo retrobulbar no suprime eficazmente la sensibilidad del párpado. [[K5 s. 312]] Para anestesiar el párpado y la conjuntiva, el abordaje preseptal es más eficaz. [[K5 s. 312]]</dd></div>
    <div><dt>Conjuntiva</dt><dd>La mucosa que tapiza la cara interna del párpado se pliega en el fórnix, pasa a la esclera anterior y continúa con el epitelio corneal. [[K5 s. 312]] Es más gruesa y vascularizada en el párpado y más fina sobre la esclera. [[K5 s. 312]] La glándula lagrimal se abre en el fórnix superior. [[K5 s. 312]]</dd></div>
  </dl>
  <p>En la disección del párpado se distinguen el tendón del elevador sobre la placa tarsal superior, la arteria y el nervio lagrimales lateralmente y el vaso y el nervio supraorbitarios en el borde superior. [[K5 s. 311]] En el mismo corte, la extensión del tabique orbitario hasta el esqueleto del párpado muestra por qué la inyección preseptal se hace en un espacio distinto del cono muscular. [[K5 s. 305–306]] [[K5 s. 311–312]]</p>
  <p>La anchura de la hendidura palpebral depende del tono del orbicular y del elevador y del grado de protrusión del globo. [[K5 s. 312]]</p>
</section>

<section class="wrap blk ders-sec" id="an07b-gozyasi">
  <h2>Recorrido de la lágrima, de la glándula a la nariz</h2>
  <p class="intro">La lágrima se secreta en la porción lateral del fórnix superior y se recoge por los dos puntos lagrimales, en el borde medial de los párpados. [[K5 s. 312]]</p>
  <div class="viz"><div data-viz="an07b_gozyasi"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">La glándula, en la parte superoexterna del ojo derecho, y el saco, junto a la nariz, quedan en lados opuestos del ojo. [[K5 s. 312–313]] Siga los dos finos canalículos que parten del borde medial del párpado, primero hasta el saco y después, en un único conducto, hacia abajo, hasta la nariz. [[K5 s. 312–313]]</p></div>
  <dl class="an07b-liste">
    <div><dt>Glándula</dt><dd>El lóbulo principal, situado en la fosa lagrimal de la parte superolateral de la órbita, recuerda por su tamaño y forma a una almendra. [[K5 s. 312]] El pequeño lóbulo palpebral se extiende por detrás del párpado superior. [[K5 s. 312]]</dd></div>
    <div><dt>Distribución en la superficie</dt><dd>Los 8–12 finos conductos que salen de la glándula atraviesan el lóbulo palpebral y se abren en la porción lateral del fórnix superior. [[K5 s. 312]] Los movimientos del párpado extienden la secreción por la superficie del ojo. [[K5 s. 312]]</dd></div>
    <div><dt>Recogida</dt><dd>En la pequeña papila lagrimal, cerca del borde medial de cada párpado, se ve un punto lagrimal. [[K5 s. 312]] Desde allí, los canalículos superior e inferior se abren al saco lagrimal, alojado en la depresión de la pared orbitaria medial. [[K5 s. 312–313]]</dd></div>
    <div><dt>Drenaje a la nariz</dt><dd>El saco desemboca, por el conducto nasolagrimal, de unos 12 mm de longitud, en la parte anterior del meato inferior. [[K5 s. 313]] El conducto discurre por su propio canal óseo en la pared medial, y su obstrucción no es rara. [[K5 s. 313]]</dd></div>
  </dl>
  <p>En el corte, localice el tabique en el lado interno de la cavidad nasal y los cornetes medio e inferior en su pared externa. [[K5 s. 313]] Al seguir el conducto nasolagrimal hacia abajo, el cornete inferior determina el nivel en que termina. [[K5 s. 313]] El conducto desemboca en la parte anterior del meato situado bajo el cornete inferior; el seno maxilar vecino es una cavidad distinta. [[K5 s. 313]]</p>
  <p class="note"><b>Señale las dos aberturas.</b> El fórnix conjuntival superoexterno, donde se abren los conductos procedentes del lóbulo palpebral, es el lugar donde la secreción llega a la superficie del ojo. [[K5 s. 312]] Las pequeñas aberturas palpebrales mediales son los puntos lagrimales, por donde la lágrima abandona la superficie y entra en los canalículos. [[K5 s. 312–313]]</p>
</section>

<section class="wrap blk ders-sec" id="an07b-blok">
  <h2>Compartimentos orbitarios y bloqueos</h2>
  <p class="intro">El tabique orbitario, el cono de los rectos y la fascia de Tenon explican a qué tejidos puede llegar el anestésico local. [[K5 s. 305–306]] [[K5 s. 310]] [[K5 s. 313–314]]</p>
  <div class="viz"><div data-viz="an07b_blok"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Una diana sigue la superficie del globo y las otras dos, los compartimentos de la grasa orbitaria. [[K5 s. 305–306]] [[K5 s. 313–314]] Al comparar los puntos, indique la posición de cada uno respecto a la esclera, al recto inferior y al nervio óptico dentro de su vaina. [[K5 s. 305–306]] [[K5 s. 310–311]]</p></div>
  <h3>Cuatro espacios anatómicos</h3>
  <dl class="an07b-liste">
    <div><dt>Globo ocular y espacio preseptal</dt><dd>El globo es por sí mismo un compartimento. [[K5 s. 305]] El tabique vertical que limita posteriormente el espacio preseptal es continuación del tejido conjuntivo del periostio. [[K5 s. 305]] Es una barrera frente a la extravasación de sangre hacia delante o hacia atrás y frente a la propagación de la infección. [[K5 s. 305]]</dd></div>
    <div><dt>Espacio retrobulbar</dt><dd>Se sitúa detrás del tabique, dentro del cono de los rectos. [[K5 s. 305]] Allí se encuentran los nervios II, III y VI, el nervio nasociliar, el ganglio ciliar autónomo y los vasos oftálmicos. [[K5 s. 305]] Esta proximidad explica la anestesia rápida y eficaz de la inyección intraconal. [[K5 s. 305]]</dd></div>
    <div><dt>Espacio peribulbar</dt><dd>Se sitúa detrás del tabique, fuera del cono, y contiene menos nervios. [[K5 s. 306]] Los nervios lagrimal, frontal y troclear están en este espacio. [[K5 s. 306]] La inyección extraconal requiere un volumen mayor y el fármaco llega al espacio retrobulbar por difusión. [[K5 s. 306]]</dd></div>
  </dl>
  <p>En el corte, localice primero el recto inferior. [[K5 s. 306]] En la cara del músculo que mira al interior del cono están la grasa intraconal y, dentro de su vaina, el nervio óptico; en la cara que mira hacia fuera, la grasa extraconal. [[K5 s. 306]] En la vista posterior de K5 se distinguen también, junto al nervio óptico, la vaina dural y el espacio subaracnoideo. [[K5 s. 309]] Más adelante, al volver a la superficie del globo, la fascia de Tenon sigue de cerca la esclera. [[K5 s. 310–311]]</p>
  <h3>Relación entre el objetivo quirúrgico y el riesgo</h3>
  <p>Los objetivos tradicionales eran la analgesia del globo, la acinesia de los músculos extraoculares y la disminución de la presión intraocular. [[K5 s. 313]] En la facoemulsificación, el tejido del cristalino se fragmenta con una pieza de mano ultrasónica y se aspira. [[K5 s. 313]] La generalización de esta técnica ha reducido la necesidad del bloqueo retrobulbar. [[K5 s. 313]] El conocimiento detallado de la anatomía de la zona diana permite elegir el bloqueo adecuado a cada caso. [[K5 s. 313]]</p>
  <p>La mayoría de las intervenciones afectan al segmento anterior y pueden realizarse sin un bloqueo retrobulbar, que tiene una tasa de complicaciones mayor. [[K5 s. 313]]</p>
  <dl class="an07b-liste">
    <div><dt>Sub-Tenon</dt><dd>En este abordaje, que K5 describe como la técnica más utilizada, la conjuntiva y la cápsula de Tenon se sujetan con pinzas y se abren con una pequeña incisión. [[K5 s. 313]] La punta de una aguja o cánula roma y curva llega al ecuador del globo o más atrás. [[K5 s. 313]] Un volumen pequeño (2–5 mL) se extiende bajo la fascia alrededor del globo y produce analgesia. [[K5 s. 314]] Un volumen mayor facilita la difusión a las vainas de los músculos que perforan la fascia y el bloqueo de los nervios motores que contienen. [[K5 s. 314]]</dd></div>
    <div><dt>Retrobulbar</dt><dd>El objetivo es administrar el anestésico dentro del cono muscular, por lo que el nombre «anestesia intraconal» es más correcto. [[K5 s. 314]] En el abordaje intraconal, la proximidad de la aguja y la solución a los vasos y al nervio óptico aumenta el riesgo de inyección intravascular, hemorragia retrobulbar y lesión directa del nervio. [[K5 s. 314]] El anestésico puede propagarse al tronco del encéfalo a lo largo de la vaina del nervio óptico. [[K5 s. 314]]</dd></div>
    <div><dt>Peribulbar</dt><dd>Muchos anestesistas prefieren la inyección extraconal. [[K5 s. 314]] Pueden darse complicaciones incluso en manos expertas, pero se considera que su frecuencia es menor que con el abordaje intraconal. [[K5 s. 314]]</dd></div>
  </dl>
  <p class="note"><b>¿Por qué se distingue entre analgesia y acinesia?</b> Un volumen pequeño administrado en el espacio sub-Tenon rodea el globo y produce analgesia. [[K5 s. 314]] Si el fármaco se distribuye por las vainas musculares, también puede alcanzar los nervios motores. [[K5 s. 314]] La sensibilidad del párpado es otra cuestión, porque los nervios sensitivos de los párpados superior e inferior discurren fuera del cono de los rectos. [[K5 s. 312]]</p>
</section>

<section class="wrap blk ders-sec" id="an07b-p1">
  <h2>Part I · Verdadero/falso múltiple</h2>
  <p>Evalúe cada afirmación de forma independiente.</p>
  <div data-viz="mtf" data-q="an07b-1"></div>
  <div data-viz="mtf" data-q="an07b-2"></div>
  <div data-viz="mtf" data-q="an07b-3"></div>
</section>
<section class="wrap blk ders-sec" id="an07b-p2">
  <h2>Part II · SOE 1 · Anatomía aplicada</h2>
  <div class="card soe-soru"><h3>Pregunta inicial</h3><p>Tiene ante sí un corte de órbita para cirugía del segmento anterior. Señale las dianas de tres técnicas de anestesia local. ¿En cuál adquiere especial importancia la vaina del nervio óptico?</p></div>
  <h3>Esquema de respuesta</h3>
  <ol class="iskelet">
    <li>Localice el tabique por delante y los cuatro rectos que convergen hacia el vértice por detrás. [[K5 s. 305–306]] [[K5 s. 309–310]]</li>
    <li>Como dentro del cono están el nervio óptico, los vasos oftálmicos y el ganglio ciliar, el bloqueo retrobulbar actúa con rapidez. [[K5 s. 305]]</li>
    <li>En la inyección intraconal aumenta el riesgo de hemorragia, inyección intravascular y lesión nerviosa directa, y el fármaco puede llegar al tronco del encéfalo por la vaina del nervio. [[K5 s. 314]]</li>
    <li>La inyección peribulbar se hace fuera del cono y se basa en la difusión al interior del cono con un volumen mayor. [[K5 s. 306]]</li>
    <li>En el abordaje sub-Tenon, el fármaco se extiende bajo la fascia que envuelve el globo y, al aumentar el volumen, también puede llegar a las vainas de los músculos. [[K5 s. 313–314]]</li>
  </ol>
  <p class="note"><b>Dibuje.</b> En un solo corte, sitúe el globo, la fascia de Tenon, la vaina del nervio óptico y el cono de los rectos, y marque los tres planos de inyección. [[K5 s. 305–306]] [[K5 s. 310]] [[K5 s. 313–314]]</p>
  <h3>Posibles preguntas adicionales</h3><ul><li>¿Por qué puede persistir la sensibilidad del párpado tras un bloqueo retrobulbar?</li><li>¿Qué dos músculos actúan juntos en la elevación pura?</li><li>¿Por qué vías distintas drenan el humor acuoso y la lágrima?</li></ul>
</section>
<section class="wrap blk ders-sec" id="an07b-ozet">
  <h2>Resumen</h2>
  <ul class="ozet">
    <li>El nervio óptico y la arteria oftálmica comparten el conducto óptico; los nervios oculomotores, V₁ y las venas oftálmicas comparten la fisura orbitaria superior. [[K5 s. 305]]</li>
    <li>El humor acuoso de la cámara posterior pasa por la pupila a la cámara anterior y vuelve a las venas a través del conducto de Schlemm. [[K5 s. 309]]</li>
    <li>La mácula corresponde a la visión central y el disco óptico, medial a ella, al punto ciego. [[K5 s. 308]]</li>
    <li>En la elevación pura actúan juntos el recto superior y el oblicuo inferior; en la depresión pura, el recto inferior y el oblicuo superior. [[K5 s. 310]]</li>
    <li>La lágrima llega por los puntos lagrimales mediales al saco y de allí a la parte anterior del meato inferior. [[K5 s. 312–313]]</li>
    <li>El cono de los rectos separa las dianas retrobulbar y peribulbar; la diana del abordaje sub-Tenon es el espacio bajo la vaina fascial del globo. [[K5 s. 305–306]] [[K5 s. 313–314]]</li>
  </ul>
  <div data-viz="tamam" data-modul="anatomi" data-bolum="07b"></div>
  <nav class="ders-gec"><a href="#/dersler/anatomi/07a">← Entrada torácica y fosa antecubital</a><a href="#/dersler/anatomi/07c">Siguiente: Pared abdominal →</a></nav>
</section>`,
};
