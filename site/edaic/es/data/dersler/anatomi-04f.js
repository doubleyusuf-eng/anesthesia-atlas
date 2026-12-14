VERI.sorular = VERI.sorular || {};
VERI.sorular['an04f-1'] = {
  no: 1, kok: 'Fosa poplítea y pantorrilla', kagit: 'Paper A · Anatomía', kaynak: '[[K5 s. 209–215]]',
  onermeler: [
    { t: 'El nervio sural pasa por detrás del maléolo medial.', d: false, n: 'El nervio sural pasa por detrás del maléolo lateral y se dirige al borde externo del pie. [[K5 s. 211]]' },
    { t: 'La rama destinada a la cabeza medial del gastrocnemio se distingue de las demás ramas musculares poplíteas del nervio tibial por su dirección de salida.', d: true, n: 'Las demás ramas musculares poplíteas salen del borde lateral del nervio tibial. [[K5 s. 211]]' },
    { t: 'El sóleo recibe ramas motoras únicamente por su cara profunda.', d: false, n: 'De las dos ramas, una entra por la cara superficial y la otra por la profunda. [[K5 s. 213]]' },
    { t: 'El nervio peroneo común puede palparse contra el cuello del peroné.', d: true, n: 'El nervio peroneo común rodea el cuello del peroné por debajo del peroneo largo. [[K5 s. 214]]' },
    { t: 'La rama comunicante sural siempre se une al nervio sural.', d: false, n: 'Cuando no se produce la unión, la rama llega por separado a la piel lateral de la pierna y del tobillo. [[K5 s. 215]]' },
  ],
};
VERI.sorular['an04f-2'] = {
  no: 2, kok: 'Dorso y planta del pie, y tobillo', kagit: 'Paper A · Anatomía', kaynak: '[[K5 s. 211–218]]',
  onermeler: [
    { t: 'La rama destinada al primer lumbrical sale del primer nervio digital plantar.', d: true, n: 'Así recibe el primer lumbrical su inervación del nervio plantar medial. [[K5 s. 213]]' },
    { t: 'El nervio plantar medial inerva la piel de los dos tercios mediales de la planta.', d: true, n: 'La misma rama se distribuye también por la piel plantar de los tres dedos y medio mediales. [[K5 s. 213]]' },
    { t: 'La rama terminal lateral del nervio peroneo profundo lleva la sensibilidad del primer espacio interdigital.', d: false, n: 'Esta sensibilidad corresponde a la rama terminal medial. [[K5 s. 216]] La rama lateral va al extensor corto de los dedos y a las articulaciones del pie. [[K5 s. 217]]' },
    { t: 'El nervio tibial está inmediatamente por detrás de la arteria tibial posterior, detrás del maléolo medial.', d: true, n: 'El nervio situado justo detrás de la arteria es la diana del bloqueo del tibial posterior. [[K5 s. 217]]' },
    { t: 'La zona de inyección subcutánea del bloqueo del nervio peroneo superficial está entre el tendón del extensor largo del dedo gordo y el maléolo medial.', d: false, n: 'Para el peroneo superficial se elige el lado del maléolo lateral y para el safeno el del maléolo medial. [[K5 s. 218]]' },
  ],
};
VERI.sorular['an04f-3'] = {
  no: 3, kok: 'Pasos pélvicos y segmentos', kagit: 'Paper A · Anatomía', kaynak: '[[K5 s. 218–221]]',
  onermeler: [
    { t: 'El nervio pudendo entra en el periné por el agujero ciático mayor.', d: false, n: 'Abandona la pelvis por el agujero mayor y entra en el periné por el agujero menor. [[K5 s. 218]]' },
    { t: 'El nervio anococcígeo perfora el ligamento sacrotuberoso.', d: true, n: 'El único tronco del plexo coccígeo atraviesa este ligamento y llega a la piel sobre el cóccix. [[K5 s. 219]]' },
    { t: 'S2 participa en la sensibilidad cutánea de la parte posterior del muslo y de la pierna.', d: true, n: 'La cara posterior de ambas regiones es el territorio de S2. [[K5 s. 220]]' },
    { t: 'La inversión del tobillo se relaciona con L4.', d: true, n: 'El libro asigna L4 a los inversores y L5 y S1 a los eversores. [[K5 s. 221]]' },
    { t: 'Los flexores de la rodilla reciben su inervación de los segmentos L5 y S1.', d: true, n: 'Los segmentos de la flexión de la rodilla son L5–S1 y los de la extensión L3–L4. [[K5 s. 221]]' },
  ],
};

SAYFALAR['dersler/anatomi/04f'] = {
  grup: 'dersler', eyebrow: 'Anatomía · Capítulo 4 · Lección 04f',
  baslik: 'Fosa poplítea, nervios de la pierna y el pie, y dermatomas del miembro inferior',
  lede: 'Siga los nervios desde la parte posterior de la rodilla hasta los dedos del pie. Después empareje los pasos hacia el periné, la sensibilidad cutánea y los movimientos con sus raíces.',
  html: `
<nav class="wrap ders-nav" aria-label="En esta lección">
  <button type="button" data-scroll="an04f-fossa"><span>01</span>Fosa</button>
  <button type="button" data-scroll="an04f-baldir"><span>02</span>Pantorrilla</button>
  <button type="button" data-scroll="an04f-taban"><span>03</span>Planta del pie</button>
  <button type="button" data-scroll="an04f-peroneal"><span>04</span>Nervios peroneos</button>
  <button type="button" data-scroll="an04f-bilek"><span>05</span>Tobillo</button>
  <button type="button" data-scroll="an04f-pelvis"><span>06</span>Pelvis y periné</button>
  <button type="button" data-scroll="an04f-segment"><span>07</span>Segmentos</button>
  <button type="button" data-scroll="an04f-p1"><span>08</span>Part I</button>
  <button type="button" data-scroll="an04f-p2"><span>09</span>Part II</button>
  <button type="button" data-scroll="an04f-ozet"><span>10</span>Resumen</button>
</nav>

<section class="wrap blk ders-sec" id="an04f-fossa">
<h2>Distinguir los dos nervios de la región poplítea</h2>
<p class="intro">En la fosa poplítea, el nervio tibial cruza los vasos por su cara superficial, mientras que el nervio peroneo común sigue el borde medial del bíceps femoral hacia el peroné. [[K5 s. 209]] [[K5 s. 214]]</p>
<div class="viz"><div data-viz="an04f_fossa"></div><p class="viz-cap" aria-live="polite"></p></div>
<h3>Lea la fosa desde atrás</h3>
<ul><li><b>Cubierta muscular.</b> Arriba, el semimembranoso y el semitendinoso cubren el lado medial del nervio y el bíceps femoral su lado lateral. [[K5 s. 209]] Abajo, las dos cabezas del gastrocnemio cubren el nervio. [[K5 s. 209]]</li>
<li><b>Suelo.</b> De proximal a distal se ordenan la cara poplítea del fémur, la parte posterior de la cápsula de la rodilla y el poplíteo. [[K5 s. 209–210]] Los puntos de referencia óseos son el tubérculo del aductor y el cóndilo femoral lateral. [[K5 s. 210]]</li>
<li><b>Vasos.</b> La arteria y la vena poplíteas entran por el hiato del aductor cerca del lado medial. [[K5 s. 209–210]] El nervio tibial está lateral a los vasos en la parte superior y pasa a su lado medial en el extremo inferior. [[K5 s. 209]] En la disección superficial también se ven la vena safena menor y el nervio sural. [[K5 s. 210]]</li></ul>
<h3>Los tres grupos de ramas del nervio tibial</h3>
<ul><li><b>Músculo.</b> El poplíteo, el gastrocnemio, el sóleo y el plantar delgado reciben ramas tibiales. [[K5 s. 209–210]] Salvo la rama destinada a la cabeza medial del gastrocnemio, todas las ramas musculares salen del borde lateral del nervio. [[K5 s. 211]]</li>
<li><b>Piel.</b> El nervio sural (L5, S1, S2) sale entre las cabezas del gastrocnemio y perfora la fascia profunda a la altura media de la cara posterior de la pantorrilla. [[K5 s. 211]] Tras recibir la rama comunicante del nervio peroneo común, pasa por detrás del maléolo lateral y sigue el borde externo del pie hasta el quinto dedo. [[K5 s. 211]] Su territorio sensitivo es la zona posterolateral del tercio distal de la pantorrilla y el lado lateral del pie y del quinto dedo. [[K5 s. 211]]</li>
<li><b>Articulación.</b> La rama articular del nervio tibial en la fosa se dirige a la rodilla. [[K5 s. 210]]</li></ul>
<div class="note"><b>Bloqueo ciático poplíteo.</b> Es posible el abordaje posterior directo o el lateral. [[K5 s. 211]] A este nivel el nervio ciático suele estar ya dividido, por lo que el libro recomienda localizar y bloquear por separado las dos ramas terminales. [[K5 s. 211]]</div>
<nav class="an04f-atlas" aria-label="Atlas de bloqueos nerviosos"><a href="https://atlas.anesthesiabriefs.com/nerve-block/?blok=popliteal">Bloqueo ciático poplíteo ↗</a>
<a href="https://atlas.anesthesiabriefs.com/nerve-block/?blok=ipack">Bloqueo iPACK ↗</a></nav>
</section>

<section class="wrap blk ders-sec" id="an04f-baldir">
<h2>El nervio tibial y los vasos tibiales posteriores en la pantorrilla</h2>
<p class="intro">Mientras el nervio tibial desciende en vertical por la pantorrilla, los vasos tibiales posteriores que lo acompañan pasan de un lado al otro del nervio. [[K5 s. 211]]</p>
<div class="viz"><div data-viz="an04f_baldir"></div><p class="viz-cap" aria-live="polite"></p></div>
<ol><li><b>Borde inferior del poplíteo.</b> El nervio se sitúa bajo el arco de origen del sóleo y desciende sobre el músculo tibial posterior. [[K5 s. 211]] Arriba, los vientres musculares del gastrocnemio y del sóleo cubren el nervio. [[K5 s. 211]]</li>
<li><b>Arco de los vasos.</b> La separación de los vasos tibiales anteriores a través de la membrana interósea desplaza los vasos hacia el lado lateral. [[K5 s. 211]] Los vasos tibiales posteriores están al principio en el lado lateral del nervio; justo por debajo del poplíteo lo cruzan por su cara profunda (anterior) y descienden por su lado medial. [[K5 s. 211]]</li>
<li><b>Parte distal de la pierna.</b> El nervio discurre ya directamente sobre la cara posterior del cuerpo de la tibia y, en el tercio distal, se encuentra justo bajo la fascia profunda. [[K5 s. 211]] En la disección posterior se distinguen, junto al tibial posterior, los flexores largos de los dedos y del dedo gordo y, en el lado lateral, el peroneo largo y la arteria peronea. [[K5 s. 212]]</li></ol>
<h3>Ramas desde la pantorrilla hasta el tobillo</h3>
<ul><li><b>Músculos.</b> El tibial posterior, el flexor largo de los dedos, el flexor largo del dedo gordo y el sóleo reciben ramas del nervio tibial. [[K5 s. 211–213]] Al sóleo llegan dos ramas, una que entra por su cara superficial y otra por la profunda. [[K5 s. 213]]</li>
<li><b>Piel y articulación.</b> El nervio calcáneo medial perfora el retináculo flexor y se dirige a la piel de la parte medial de la planta del pie. [[K5 s. 213]] La rama articular llega al tobillo. [[K5 s. 213]]</li>
<li><b>Terminación.</b> Por detrás del maléolo medial, bajo el retináculo flexor, el nervio tibial se divide en los nervios plantares medial y lateral. [[K5 s. 211]] Su proyección cutánea la da una línea vertical que pasa por el punto medio entre el maléolo medial y el tendón de Aquiles. [[K5 s. 211]]</li></ul>
</section>

<section class="wrap blk ders-sec" id="an04f-taban">
<h2>Dos territorios en la planta del pie</h2>
<p class="intro">La rama terminal mayor del nervio tibial es el nervio plantar medial, cuya distribución se parece a la del nervio mediano en la mano. [[K5 s. 213]] La distribución de la rama plantar lateral, más pequeña, recuerda en cambio a la del nervio cubital. [[K5 s. 213]]</p>
<div class="viz"><div data-viz="an04f_taban"></div><p class="viz-cap" aria-live="polite"></p></div>
<h3>Nervio plantar medial</h3>
<ul><li><b>Trayecto.</b> Desde debajo del retináculo flexor, el nervio pasa con los vasos plantares mediales por debajo del abductor del dedo gordo. [[K5 s. 213]] Se sitúa entre este músculo y el flexor corto de los dedos y, tras dar las ramas musculares, se divide en ramas digitales plantares. [[K5 s. 213]]</li>
<li><b>Músculos.</b> El abductor del dedo gordo, el flexor corto de los dedos, el flexor corto del dedo gordo y el primer lumbrical reciben ramas del nervio plantar medial. [[K5 s. 213]] La rama destinada al primer lumbrical sale del primer nervio digital plantar. [[K5 s. 213]] En comparación con el nervio mediano hay dos diferencias: un lumbrical en lugar de dos y el flexor corto de los dedos en lugar del oponente. [[K5 s. 213]]</li>
<li><b>Piel.</b> Los dos tercios mediales de la planta y la cara plantar de los tres dedos y medio mediales pertenecen a esta rama. [[K5 s. 213]]</li></ul>
<h3>Nervio plantar lateral</h3>
<ul><li><b>Trayecto superficial.</b> El nervio, que emerge bajo el abductor del dedo gordo, pasa con los vasos plantares laterales entre el flexor corto de los dedos de la primera capa y el flexor accesorio de la segunda. [[K5 s. 213]] Llega a la base del quinto dedo y da ramas digitales plantares en el lado lateral del pie. [[K5 s. 213]]</li>
<li><b>Giro profundo.</b> La rama profunda, con los vasos, cruza la planta en sentido contrario entre el aductor del dedo gordo de la tercera capa y los músculos interóseos de la cuarta. [[K5 s. 213]]</li>
<li><b>Músculos.</b> Todos los interóseos, los lumbricales segundo a cuarto, el aductor del dedo gordo, el flexor corto del quinto dedo, el flexor accesorio y el abductor del quinto dedo reciben ramas del nervio plantar lateral. [[K5 s. 213–214]] Así, todos los músculos pequeños de la planta, salvo los cuatro inervados por la rama plantar medial, pertenecen a este grupo. [[K5 s. 213–214]]</li>
<li><b>Piel.</b> El tercio lateral de la planta y la cara plantar del dedo y medio lateral pertenecen a esta rama. [[K5 s. 214]]</li></ul>
</section>

<section class="wrap blk ders-sec" id="an04f-peroneal">
<h2>Del cuello del peroné al dorso del pie</h2>
<p class="intro">El nervio peroneo común (L4, L5, S1, S2) tiene aproximadamente la mitad del diámetro del nervio tibial y se puede palpar contra el cuello del peroné. [[K5 s. 214]]</p>
<div class="viz"><div data-viz="an04f_peroneal"></div><p class="viz-cap" aria-live="polite"></p></div>
<p>El nervio, que nace en el vértice de la fosa o más arriba, desciende oblicuamente entre el bíceps femoral y la cabeza lateral del gastrocnemio. [[K5 s. 214]] El tendón del bíceps y el ligamento colateral lateral son los puntos de referencia de esta región. [[K5 s. 214]] Rodea el cuello del peroné por debajo del peroneo largo y allí se divide en sus ramas profunda y superficial. [[K5 s. 214–215]] El libro lo describe como el único nervio palpable de la extremidad inferior. [[K5 s. 214]]</p>
<h3>Ramas del tronco común</h3>
<ul><li><b>Comunicante sural.</b> Nace en la fosa, pasa sobre la cabeza lateral del gastrocnemio, se une al nervio sural y se distribuye con él. [[K5 s. 215]] A veces la unión no se produce y la rama llega por separado a la piel lateral de la pierna y del tobillo. [[K5 s. 215]]</li>
<li><b>Nervio cutáneo lateral de la pantorrilla.</b> También sale de la fosa y desciende sobre la cabeza lateral; inerva la piel anterolateral y posterolateral de la parte superior de la pantorrilla. [[K5 s. 215]]</li>
<li><b>Ramas articular y terminales.</b> La rama articular se dirige a la rodilla y las ramas terminales son los nervios peroneo profundo (tibial anterior) y peroneo superficial (musculocutáneo). [[K5 s. 215]]</li></ul>
<h3>Nervio peroneo profundo</h3>
<ol><li><b>Proximal.</b> Nace entre el cuello del peroné y el peroneo largo y, por debajo de la porción superior del extensor largo de los dedos, pasa por delante de la membrana interósea. [[K5 s. 215]] A este nivel, el tibial anterior es su vecino medial y el extensor largo de los dedos el lateral. [[K5 s. 215]]</li>
<li><b>Medio y distal.</b> El extensor largo del dedo gordo, que nace del segundo y tercer cuartos del cuerpo del peroné, medial al extensor largo de los dedos, pasa a ser el nuevo vecino lateral del nervio. [[K5 s. 215]] Mientras el tibial anterior permanece en el lado medial, el nervio desciende sobre la membrana hasta el tercio distal de la cara anterior de la tibia. [[K5 s. 215]] Delante del tobillo, el tendón del extensor largo del dedo gordo, que se dirige al dedo gordo, cruza el nervio oblicuamente de lateral a medial. [[K5 s. 215]]</li>
<li><b>Vasos.</b> Los vasos tibiales anteriores llegan por encima de la membrana, mientras que el nervio viene del cuello del peroné. [[K5 s. 215]] Sobre la membrana, los vasos están primero en el lado medial del nervio, a la altura media de la pierna detrás de él y en el tercio inferior de nuevo en su lado medial. [[K5 s. 215]]</li>
<li><b>Ramas motoras y articulares.</b> El tibial anterior, el extensor largo del dedo gordo, el extensor largo de los dedos y el peroneo anterior reciben ramas motoras, y la rama articular se dirige al tobillo. [[K5 s. 215]]</li>
<li><b>Dorso del pie.</b> La rama terminal medial avanza lateral a la arteria dorsal del pie y la acompaña hasta que esta se hunde entre las bases del primer y segundo metatarsianos. [[K5 s. 216]] En el primer espacio interdigital se divide en dos; su único territorio cutáneo son las caras dorsales enfrentadas del dedo gordo y del segundo dedo. [[K5 s. 216–217]] La rama terminal lateral pasa bajo el extensor corto de los dedos, inerva el músculo y da ramas finas a las articulaciones del pie. [[K5 s. 217]]</li></ol>
<p>En la disección anterior, la superficie subcutánea de la tibia, el tibial anterior y el retináculo extensor ayudan a situar las estructuras. [[K5 s. 216]] El ramo safeno del nervio femoral se ve en el lado medial de la pierna y el nervio peroneo profundo junto con la arteria tibial anterior. [[K5 s. 216]]</p>
<h3>Nervio peroneo superficial</h3>
<p>El nervio sigue el tabique entre los músculos peroneos y los extensores. [[K5 s. 217]] Su vecino lateral es primero el peroneo largo y después el peroneo corto, y su vecino medial es el extensor largo de los dedos durante todo el trayecto. [[K5 s. 217]] Da ramas motoras a ambos peroneos y ramas cutáneas a la parte inferolateral de la pierna. [[K5 s. 217]]</p>
<ul><li><b>Rama terminal medial.</b> Pasa por delante del tobillo; una rama llega al borde medial del dedo gordo y la otra, dividida en dos, a los lados dorsales contiguos del segundo y tercer dedos. [[K5 s. 217]]</li>
<li><b>Rama terminal lateral.</b> Se distribuye por el dorso del pie y, con dos ramas digitales dorsales, a los lados enfrentados del tercer y cuarto dedos y del cuarto y quinto dedos. [[K5 s. 217]]</li></ul>
<div class="note"><b>Dos excepciones en el dorso de los dedos.</b> El borde externo del quinto dedo pertenece al nervio sural, el primer espacio al peroneo profundo y el resto de la zona al peroneo superficial. [[K5 s. 217]] En el lado lateral, el territorio del nervio sural puede invadir de forma notable el del peroneo superficial. [[K5 s. 217]]</div>
</section>

<section class="wrap blk ders-sec" id="an04f-bilek">
<h2>Puntos de referencia de superficie de los cinco nervios del tobillo</h2>
<p class="intro">Los nervios tibial posterior, sural, peroneo profundo, peroneo superficial y safeno pasan cerca de los maléolos. [[K5 s. 217]] El campo quirúrgico determina cuáles se bloquean. [[K5 s. 217]]</p>
<div class="viz"><div data-viz="an04f_bilek"></div><p class="viz-cap" aria-live="polite"></p></div>
<p><b>Ordene desde la punta del maléolo medial hacia lateral.</b> Tendón del tibial posterior → tendón del flexor largo de los dedos → vena tibial posterior → arteria tibial posterior → nervio tibial → tendón del flexor largo del dedo gordo. [[K5 s. 211–212]]</p>
<div class="tbl-wrap"><table class="tbl"><thead><tr><th>Nervio</th><th>Localización descrita en el libro</th></tr></thead><tbody>
<tr><td>Tibial posterior</td><td>Inmediatamente por detrás del maléolo medial, el nervio está justo detrás de la arteria tibial posterior. [[K5 s. 217]] Aquí el libro describe 7–10 mL de anestésico local e indica que, si aparece parestesia durante la colocación de la aguja, puede usarse un volumen menor. [[K5 s. 217]]</td></tr>
<tr><td>Sural</td><td>Se aplica infiltración subcutánea entre el maléolo lateral y el tendón de Aquiles. [[K5 s. 218]]</td></tr>
<tr><td>Peroneo profundo</td><td>La inyección se hace inmediatamente lateral al tendón del extensor largo del dedo gordo. [[K5 s. 218]]</td></tr>
<tr><td>Peroneo superficial</td><td>Se hace una inyección subcutánea entre el tendón del extensor largo del dedo gordo y el maléolo lateral. [[K5 s. 218]]</td></tr>
<tr><td>Safeno</td><td>Se aplica infiltración subcutánea entre el tendón del extensor largo del dedo gordo y el maléolo medial, evitando la inyección en la vena safena. [[K5 s. 218]]</td></tr></tbody></table></div>
</section>

<section class="wrap blk ders-sec" id="an04f-pelvis">
<h2>De los agujeros ciáticos al periné</h2>
<p class="intro">Puede seguir sobre la espina ciática el giro que realiza el nervio pudendo para alcanzar el periné. [[K5 s. 218–219]]</p>
<div class="viz"><div data-viz="an04f_pelvis"></div><p class="viz-cap" aria-live="polite"></p></div>
<h3>Trayecto del nervio pudendo</h3>
<ol><li><b>Salida de la pelvis.</b> El nervio pudendo (S2–S4), el nervio principal del periné, es la rama principal inferior del plexo sacro y es mucho más pequeño que su vecino, el nervio ciático. [[K5 s. 218]] Sale por el agujero ciático mayor, por debajo del piriforme. [[K5 s. 218]]</li>
<li><b>Giro glúteo.</b> Los vasos pudendos internos están en el lado lateral del nervio. [[K5 s. 218]] En la región glútea el nervio permanece solo el tiempo necesario para cruzar por detrás de la espina ciática y luego entra en el periné por el agujero ciático menor. [[K5 s. 218]]</li>
<li><b>Conducto de Alcock.</b> En la pared lateral de la fosa isquioanal (isquiorrectal), el nervio y los vasos avanzan en un compartimento fascial propio sobre la cara medial del obturador interno. [[K5 s. 218–219]] El nervio llega al espacio perineal profundo y a la piel de los genitales externos. [[K5 s. 218–219]]</li></ol>
<h3>Ramas que salen del conducto</h3>
<ul><li><b>Rectal inferior.</b> Es la primera rama; cruza la fosa e inerva el esfínter anal externo y la piel perianal. [[K5 s. 219]]</li>
<li><b>Perineal.</b> Es la mayor de las dos ramas terminales y se divide enseguida en dos. [[K5 s. 219]] La rama profunda se dirige, en el espacio perineal profundo, al esfínter de la uretra y a los músculos isquiocavernoso, bulboesponjoso y transversos superficial y profundo del periné. [[K5 s. 219]] La rama superficial llega a la piel posterior del escroto. [[K5 s. 219]]</li>
<li><b>Nervio dorsal del pene o del clítoris.</b> Atraviesa el espacio perineal profundo y perfora la membrana perineal cerca de su vértice. [[K5 s. 219]] En el pene perfora también el ligamento suspensorio e inerva la cara dorsal. [[K5 s. 219]] En el dibujo de la distribución femenina se muestran por separado la tuberosidad isquiática como punto de referencia óseo y las ramas rectal inferior, perineal y dorsal del clítoris. [[K5 s. 218]]</li></ul>
<h3>¿Qué pasa por cada abertura?</h3>
<p>Las escotaduras ciáticas mayor y menor son cerradas por los ligamentos sacroespinoso y sacrotuberoso, que forman los agujeros correspondientes. [[K5 s. 219–220]] La mayor estructura que atraviesa el agujero mayor es el piriforme, que divide la abertura en dos. [[K5 s. 219–220]]</p>
<ul><li><b>Por encima del piriforme.</b> Pasan los vasos y el nervio glúteos superiores. [[K5 s. 219]]</li>
<li><b>Por debajo del piriforme, de lateral a medial.</b> Se encuentran el nervio ciático, con el nervio del cuadrado femoral en un plano más profundo y el nervio cutáneo posterior del muslo en un plano más superficial, y a continuación el nervio glúteo inferior y los vasos glúteos inferiores. [[K5 s. 219]] Estas cinco estructuras pasan por detrás del isquion y permanecen en la región glútea o descienden al muslo. [[K5 s. 219]] Más medialmente se encuentran, por este orden, el nervio del obturador interno, los vasos pudendos internos y el nervio pudendo. [[K5 s. 219]]</li>
<li><b>Agujero menor.</b> Estas tres estructuras mediales cruzan el ligamento sacroespinoso o la espina ciática y entran enseguida en el agujero menor. [[K5 s. 219]] La única estructura adicional que se les une es el tendón del obturador interno. [[K5 s. 219]]</li>
<li><b>Referencias anatómicas de la región glútea.</b> Al levantar el glúteo mayor, el glúteo medio, el piriforme, el obturador interno y los gemelos, el trocánter mayor y el cuadrado femoral orientan hacia estos pasos. [[K5 s. 220]]</li></ul>
<div class="note"><b>Plexo coccígeo.</b> En este pequeño plexo participan una parte de S4 y la totalidad de S5 y Co1. [[K5 s. 219]] El nervio anococcígeo, su único tronco, perfora el ligamento sacrotuberoso y llega a la piel sobre el cóccix. [[K5 s. 219]]</div>
</section>

<section class="wrap blk ders-sec" id="an04f-segment">
<h2>Emparejar dermatomas y miotomas</h2>
<p class="intro">En la parte anterior del muslo las raíces se ordenan de arriba abajo como L1, L2 y L3, mientras que la parte posterior del muslo y de la pierna pertenece a S2. [[K5 s. 220]]</p>
<div class="viz"><div data-viz="an04f_segment"></div><p class="viz-cap" aria-live="polite"></p></div>
<h3>Identifique la raíz según la zona cutánea</h3>
<ul><li><b>Cara anterior de la pierna.</b> La cara anteromedial es el territorio de L4; la cara anterolateral y el lado medial del pie son el territorio de L5. [[K5 s. 220]]</li>
<li><b>Pie y cara posterior de la pierna.</b> El lado lateral y la planta del pie son el territorio de S1; la parte posterior de la pierna y del muslo es el territorio de S2. [[K5 s. 220]]</li>
<li><b>Región glútea y periné.</b> La región glútea y la región perianal son el territorio de S3–S4. [[K5 s. 220]] La parte posterior del escroto o de la vulva está inervada por S3 y la anterior por L1. [[K5 s. 221]]</li></ul>
<h3>Vaya del movimiento a la raíz</h3>
<div class="tbl-wrap"><table class="tbl"><thead><tr><th>Articulación</th><th>Movimiento y segmento</th></tr></thead><tbody>
<tr><td>Cadera</td><td>La flexión, la aducción y la rotación interna se relacionan con L2–L3. [[K5 s. 221]] La extensión, la abducción y la rotación externa se relacionan con L3–L4. [[K5 s. 221]]</td></tr>
<tr><td>Rodilla</td><td>Los extensores reciben inervación de L3–L4 y los flexores de L5–S1. [[K5 s. 221]]</td></tr>
<tr><td>Tobillo</td><td>Los dorsiflexores reciben inervación de L4–L5 y los flexores plantares de S1–S2. [[K5 s. 221]] Los inversores se relacionan con L4 y los eversores con L5–S1. [[K5 s. 221]]</td></tr></tbody></table></div>
</section>
<section class="wrap blk ders-sec" id="an04f-p1">
<h2>Part I · Verdadero/falso múltiple</h2>
<p>Responda cada enunciado de forma independiente.</p>
<div class="viz"><div data-viz="mtf" data-q="an04f-1"></div></div>
<div class="viz"><div data-viz="mtf" data-q="an04f-2"></div></div>
<div class="viz"><div data-viz="mtf" data-q="an04f-3"></div></div>
</section>
<section class="wrap blk ders-sec" id="an04f-p2">
<h2>Part II · SOE 1 · Anatomía aplicada</h2>
<div class="card soe-soru"><span class="tag basic">Pregunta inicial</span><p>Se van a intervenir la cara plantar del dedo gordo y el primer espacio interdigital dorsal. ¿Cómo seguiría los nervios de estas dos zonas a partir de sus puntos de referencia en el tobillo?</p></div>
<h3>Esquema de respuesta</h3>
<ol class="iskelet"><li>A la cara plantar del dedo gordo llega el nervio plantar medial. [[K5 s. 213]] Localice el tronco principal por detrás del maléolo medial, bajo el retináculo flexor, justo detrás de la arteria tibial posterior. [[K5 s. 211]] [[K5 s. 217]]</li>
<li>Siga la rama plantar medial por debajo del abductor del dedo gordo, entre este músculo y el flexor corto de los dedos, hasta las ramas digitales plantares. [[K5 s. 213]]</li>
<li>Para el primer espacio dorsal, localice el nervio peroneo profundo inmediatamente lateral al tendón del extensor largo del dedo gordo. [[K5 s. 218]] Siga la rama terminal medial, lateral a la arteria dorsal del pie, hasta las caras enfrentadas del dedo gordo y del segundo dedo. [[K5 s. 216–217]]</li></ol>
<div class="cols"><div class="note"><b>Dibuje.</b> Marque el maléolo medial y el tendón de Aquiles y ordene las seis estructuras situadas por detrás del maléolo. [[K5 s. 211–212]]</div>
<div class="note plain"><b>Preguntas adicionales</b><ul><li>¿Por qué se buscan las dos ramas por separado en el abordaje poplíteo?</li><li>¿Qué nervio valoraría en el borde lateral del quinto dedo?</li><li>¿Cuáles son las raíces de la dorsiflexión y de la flexión plantar del tobillo?</li></ul></div></div>
</section>
<section class="wrap blk ders-sec" id="an04f-ozet">
<h2>Resumen</h2><ul class="ozet">
<li>En la fosa poplítea suele haber dos ramas terminales ya separadas y la rama peronea común rodea el cuello del peroné. [[K5 s. 211]] [[K5 s. 214]]</li>
<li>Los nervios plantares medial y lateral se reparten la planta, y el primer espacio interdigital dorsal depende del nervio peroneo profundo. [[K5 s. 213–214]] [[K5 s. 216–217]]</li>
<li>El nervio pudendo sale por el agujero ciático mayor y, por detrás de la espina ciática, llega al agujero menor y al conducto de Alcock. [[K5 s. 218–219]]</li>
<li>En la parte anterior de la pierna, L4 ocupa el lado medial y L5 el lateral; la cara posterior pertenece a S2. [[K5 s. 220]]</li></ul>
<div data-viz="tamam" data-modul="anatomi" data-bolum="04f"></div>
<nav class="ders-gec" aria-label="Entre lecciones"><a href="#/dersler/anatomi/04e">← Plexo sacro y nervio ciático</a><a href="#/dersler/anatomi/05">Siguiente: Sistema nervioso autónomo →</a></nav>
</section>`,
};
