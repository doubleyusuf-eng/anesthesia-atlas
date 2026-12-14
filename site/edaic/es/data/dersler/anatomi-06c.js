VERI.sorular = VERI.sorular || {};
VERI.sorular['an06c-1'] = {
  no: 1, kok: 'Raíces y ramas del nervio mandibular', kagit: 'Paper A · Anatomía', kaynak: '[[K5 s. 268–271]]',
  onermeler: [
    { t: 'Las raíces motora y sensitiva entran en el foramen oval como un tronco único.', d: false, n: 'Las dos raíces atraviesan el foramen oval por separado y se unen inmediatamente después de salir. [[K5 s. 268]]' },
    { t: 'El nervio espinoso acompaña a la arteria meníngea media.', d: true, n: 'El nervio vuelve a entrar con la arteria por el foramen espinoso y se distribuye por la duramadre vecina. [[K5 s. 270]]' },
    { t: 'El nervio bucal sale del tronco posterior.', d: false, n: 'El nervio bucal es la rama sensitiva del pequeño tronco anterior. [[K5 s. 270]]' },
    { t: 'El nervio masetérico también da una rama a la articulación temporomandibular.', d: true, n: 'Del nervio masetérico se desprende una fina rama para la articulación. [[K5 s. 271]]' },
    { t: 'Las dos raíces del nervio auriculotemporal rodean la arteria maxilar.', d: false, n: 'Entre las raíces pasa la arteria meníngea media. [[K5 s. 271]]' },
  ],
};
VERI.sorular['an06c-2'] = {
  no: 2, kok: 'Suelo de la boca y conducto mandibular', kagit: 'Paper A · Anatomía', kaynak: '[[K5 s. 271–273]]',
  onermeler: [
    { t: 'Al avanzar hacia delante, el nervio lingual rodea por debajo el conducto submandibular.', d: true, n: 'El nervio pasa de la cara lateral del conducto a su parte inferior y de ahí a la cara medial. [[K5 s. 272]]' },
    { t: 'Las fibras gustativas de los dos tercios anteriores de la lengua viajan en el nervio lingual.', d: true, n: 'Estas fibras discurren con el nervio lingual y pertenecen a la cuerda del tímpano. [[K5 s. 272]]' },
    { t: 'La rama milohioidea nace dentro del conducto mandibular.', d: false, n: 'La rama se separa del nervio alveolar inferior antes de que este entre en el foramen mandibular. [[K5 s. 273]]' },
    { t: 'La rama incisiva llega a los dientes caninos e incisivos.', d: true, n: 'Esta rama continúa hacia delante desde la bifurcación entre las raíces de los premolares. [[K5 s. 272]]' },
    { t: 'La rama mentoniana inerva los dientes molares.', d: false, n: 'Las ramas molares se separan dentro del conducto mandibular, mientras que la rama mentoniana se extiende por el mentón y el labio inferior. [[K5 s. 272]]' },
  ],
};
VERI.sorular['an06c-3'] = {
  no: 3, kok: 'Áreas de bloqueo y glándulas salivales', kagit: 'Paper A · Anatomía', kaynak: '[[K5 s. 269–274]]',
  onermeler: [
    { t: 'Tras un bloqueo del tronco mandibular se conserva la fuerza de los músculos masticadores.', d: false, n: 'Un bloqueo eficaz produce, además de pérdida de sensibilidad, parálisis de los músculos masticadores. [[K5 s. 270]]' },
    { t: 'Tras un bloqueo alveolar inferior puede aparecer pérdida de sensibilidad en el lateral de la lengua.', d: true, n: 'El anestésico se extiende con frecuencia al nervio lingual vecino. [[K5 s. 273]]' },
    { t: 'Las fibras secretomotoras para la parótida hacen sinapsis en el ganglio ótico.', d: true, n: 'Tras la sinapsis, las fibras llegan a la parótida con el nervio auriculotemporal. [[K5 s. 274]]' },
    { t: 'Las fibras simpáticas del ganglio submandibular llegan con el plexo de la arteria facial.', d: true, n: 'Estas fibras, procedentes del ganglio cervical superior, producen vasoconstricción en las glándulas. [[K5 s. 273]]' },
    { t: 'Las fibras motoras asociadas al ganglio ótico llegan al tensor del tímpano.', d: true, n: 'Las fibras motoras procedentes del nervio del pterigoideo medial se dirigen al tensor del tímpano y al tensor del velo del paladar. [[K5 s. 274]]' },
  ],
};

const AN06C_NAV = [
  ['kok', 'Raíces'], ['dallar', 'Ramas de los troncos'], ['blok', 'Bloqueo mandibular'], ['kulak', 'Oreja y sien'],
  ['dil', 'Nervio lingual'], ['alveol', 'Conducto mandibular'], ['agiz', 'Bloqueo intraoral'],
  ['bez', 'Ganglios'], ['p1', 'Part I'], ['p2', 'Part II'], ['ozet', 'Resumen'],
];

SAYFALAR['dersler/anatomi/06c'] = {
  grup: 'dersler', eyebrow: 'Anatomía · Capítulo 6 · Lección 06c', baslik: 'Nervio mandibular y bloqueos relacionados',
  lede: 'La rama más grande del nervio trigémino y la de distribución más amplia es V₃. [[K5 s. 268]] Esta rama, que lleva la sensibilidad de la mandíbula, también activa los músculos masticadores. [[K5 s. 268]]',
  html: `
<nav class="wrap ders-nav" aria-label="En esta lección">${AN06C_NAV.map(([id, ad]) => `<button type="button" data-scroll="an06c-${id}">${ad}</button>`).join('')}</nav>
<section class="wrap blk ders-sec" id="an06c-kok">
  <h2>Las dos raíces que salen del foramen oval</h2>
  <p class="intro">Solo la tercera rama del nervio trigémino contiene fibras motoras, que se unen a las fibras sensitivas justo fuera del foramen oval. [[K5 s. 268]]</p>
  <div class="viz"><div data-viz="an06c_kok"></div><p class="viz-cap" aria-live="polite"></p></div>
  <p>El corto tronco común se sitúa en un plano más profundo que el pterigoideo lateral y se extiende sobre el tensor del velo del paladar. [[K5 s. 268]] El tensor del velo del paladar separa el tronco de la trompa auditiva. [[K5 s. 268]] El ganglio ótico está inmediatamente medial al tronco y la arteria meníngea media inmediatamente por detrás. [[K5 s. 268]]</p>
  <ul class="ozet">
    <li><b>Territorio sensitivo.</b> Sien, trago, cara anterior del hélix, piel sobre la mandíbula, labio inferior, dos tercios anteriores de la lengua y mucosa del suelo de la boca. [[K5 s. 268]]</li>
    <li><b>Territorio motor.</b> Músculos masticadores, tensor del tímpano, tensor del velo del paladar, milohioideo y vientre anterior del digástrico. [[K5 s. 268]]</li>
  </ul>
  <h3>¿Qué ramas nacen del tronco común?</h3>
  <p>El nervio espinoso sensitivo vuelve al cráneo con la arteria meníngea media por el foramen espinoso. [[K5 s. 270]] Como la arteria, se divide en una rama anterior y otra posterior e inerva la duramadre vecina. [[K5 s. 270]] La rama motora entra en el pterigoideo medial por su cara profunda y envía fibras a los dos músculos tensores a través del ganglio ótico. [[K5 s. 270]]</p>
</section>
<section class="wrap blk ders-sec" id="an06c-dallar">
  <h2>Distinga las ramas de los troncos anterior y posterior</h2>
  <p class="intro">La rama bucal del tronco anterior proporciona inervación sensitiva a la mejilla, mientras que las dos grandes ramas descendentes del tronco posterior se dirigen al suelo de la boca y al conducto mandibular. [[K5 s. 270–272]]</p>
  <div class="viz"><div data-viz="an06c_dallar"></div><p class="viz-cap" aria-live="polite"></p></div>
  <h3>Las cuatro ramas del pequeño tronco anterior</h3>
  <dl class="an06c-dallar">
    <dt>Nervio bucal · sensitivo</dt><dd>Pasa entre las dos cabezas del pterigoideo lateral, desciende en un plano más profundo que el músculo temporal y alcanza el tejido subcutáneo de la mejilla en el borde anterior de la rama mandibular. [[K5 s. 271]] Se distribuye por la piel de la parte anterior de la mejilla. [[K5 s. 271]] Las fibras que perforan el buccinador van a la mucosa de la cara interna de la mejilla y a la cara lateral de la encía contigua a los molares inferiores. [[K5 s. 271]]</dd>
    <dt>Nervio masetérico · motor</dt><dd>Cruza el borde superior del pterigoideo lateral, se curva lateralmente por la escotadura mandibular hasta el masetero y da una fina rama a la articulación temporomandibular. [[K5 s. 271]]</dd>
    <dt>Nervios temporales profundos · motores</dt><dd>Las ramas anterior y posterior, y a veces también una media, ascienden al músculo temporal por el borde superior del pterigoideo lateral. [[K5 s. 271]]</dd>
    <dt>Nervio del pterigoideo lateral · motor</dt><dd>Entra directamente en el músculo pterigoideo lateral. [[K5 s. 271]]</dd>
  </dl>
  <p>Las ramas auriculotemporal y lingual del tronco posterior, más grande, son sensitivas, y su rama alveolar inferior es mixta. [[K5 s. 270]] A estas ramas se suman las ramas de distribución de los ganglios ótico y submandibular. [[K5 s. 270]]</p>
</section>
<section class="wrap blk ders-sec" id="an06c-blok">
  <h2>Del punto de referencia superficial al objetivo en el bloqueo mandibular</h2>
  <p class="intro">La referencia superficial es la escotadura bajo el arco cigomático y el objetivo profundo es el nervio mandibular que sale del foramen oval. [[K5 s. 269]]</p>
  <div class="viz"><div data-viz="an06c_blok"></div><p class="viz-cap" aria-live="polite"></p></div>
  <ol class="iskelet">
    <li><b>Entrada.</b> Como en el bloqueo maxilar, la aguja entra bajo el arco cigomático, en el punto medio de la escotadura coronoidea. [[K5 s. 269]]</li>
    <li><b>Contacto óseo.</b> Tras avanzar unos 3,5–5,0 cm en dirección perpendicular a la base del cráneo, se alcanza la lámina pterigoidea lateral. [[K5 s. 269]]</li>
    <li><b>Cambio de dirección.</b> Se retira la aguja y se dirige hacia atrás y hacia arriba. [[K5 s. 269]] Al sobrepasar la cara posterior de la lámina, alcanza el nervio a la salida del foramen oval. [[K5 s. 269]]</li>
  </ol>
  <p>En este punto, la arteria meníngea media, la arteria maxilar y el plexo venoso pterigoideo están próximos al nervio. [[K5 s. 269]] El libro señala que en esta técnica suele emplearse un intensificador de imagen. [[K5 s. 270]]</p>
  <p>Con un bloqueo eficaz se pierde la sensibilidad de la mandíbula, del lateral de la lengua y de la piel sobre la mandíbula, y se produce parálisis de los músculos masticadores. [[K5 s. 270]]</p>
</section>
<section class="wrap blk ders-sec" id="an06c-kulak">
  <h2>Localice el nervio auriculotemporal por delante de la oreja</h2>
  <p class="intro">Por delante de la oreja, el pulso de la arteria temporal superficial indica la posición del nervio auriculotemporal, que asciende justo por detrás de ella. [[K5 s. 271]]</p>
  <div class="viz"><div data-viz="an06c_kulak"></div><p class="viz-cap" aria-live="polite"></p></div>
  <p>Las dos raíces salen de la cara posterior del tronco posterior, cerca de su origen, rodean la arteria meníngea media y se unen. [[K5 s. 271]] Al avanzar hacia atrás, el nervio pasa primero en un plano más profundo que el pterigoideo lateral y luego en un plano más profundo que el cuello de la mandíbula. [[K5 s. 271]]</p>
  <p>Aquí el nervio queda entre el hueso y el ligamento esfenomandibular. [[K5 s. 271]] El fino ligamento se extiende desde la espina del esfenoides hasta la língula, justo por delante del foramen mandibular. [[K5 s. 271]] En el mismo espacio se encuentran la inserción del pterigoideo lateral, los vasos maxilares, el nervio y los vasos alveolares inferiores y un lobulillo profundo de la parótida. [[K5 s. 271]]</p>
  <p>El nervio sale por detrás del cuello de la mandíbula, justo debajo de la articulación. [[K5 s. 271]] Aquí se sitúa en un plano más profundo que la parótida y después cruza el arco cigomático por delante de la oreja, justo por detrás de los vasos temporales superficiales. [[K5 s. 271]]</p>
  <ul class="ozet">
    <li><b>Las ramas auriculares</b> se distribuyen por la piel del trago y la parte lateral contigua del hélix. [[K5 s. 271]]</li>
    <li><b>La rama temporal superficial</b> inerva la piel de la sien y la cara lateral del cuero cabelludo. [[K5 s. 271]]</li>
    <li><b>Las ramas del meato acústico externo</b> suelen ser dos y llegan a la piel del conducto auditivo externo y a la membrana timpánica. [[K5 s. 271]]</li>
    <li><b>La rama articular</b> va a la articulación temporomandibular. [[K5 s. 271]]</li>
    <li><b>La rama parotídea</b> lleva fibras secretomotoras, simpáticas y sensitivas a la glándula. [[K5 s. 271]]</li>
  </ul>
</section>
<section class="wrap blk ders-sec" id="an06c-dil">
  <h2>Cruce del nervio lingual con el conducto de Wharton</h2>
  <p class="intro">Al avanzar hacia el lateral de la lengua, el nervio lingual pasa de la cara lateral del conducto submandibular a su parte inferior y después a su cara medial. [[K5 s. 272]]</p>
  <div class="viz"><div data-viz="an06c_dil"></div><p class="viz-cap" aria-live="polite"></p></div>
  <ol class="iskelet">
    <li><b>Origen.</b> Entre el tensor del velo del paladar y el pterigoideo lateral recibe la cuerda del tímpano, rama del nervio facial. [[K5 s. 271]]</li>
    <li><b>De la rama mandibular al suelo de la boca.</b> Por el borde inferior del pterigoideo lateral pasa hacia delante entre la rama mandibular y el pterigoideo medial. [[K5 s. 271]] Entra en el suelo de la boca por debajo del origen mandibular del constrictor superior de la faringe. [[K5 s. 271]] Se sitúa en la cara interna de la mandíbula, justo debajo de la mucosa gingival, apenas por debajo del nivel de las raíces del tercer molar. [[K5 s. 271–272]]</li>
    <li><b>Al acercarse a la lengua.</b> Cruza sucesivamente la cara lateral del estilogloso, del hiogloso y del geniogloso. [[K5 s. 272]] Discurre en un plano más profundo que el milohioideo, sobre la parte profunda de la glándula submandibular. [[K5 s. 272]] Tras rodear el conducto, sus ramas terminales se extienden justo bajo la mucosa de la lengua. [[K5 s. 272]]</li>
  </ol>
  <p>El nervio lingual lleva la sensibilidad general de la mucosa de la pared lateral de la boca, del suelo de la boca y de los dos tercios anteriores de la lengua. [[K5 s. 272]] Las fibras de la cuerda del tímpano que lo acompañan recogen el gusto de los dos tercios anteriores de la lengua y proporcionan inervación secretomotora a las glándulas submandibular y sublingual. [[K5 s. 272]]</p>
</section>
<section class="wrap blk ders-sec" id="an06c-alveol">
  <h2>Siga el nervio alveolar inferior a su entrada y salida del conducto</h2>
  <p class="intro">El nervio alveolar inferior, la rama más grande de V₃, desciende justo por detrás del nervio lingual y entra en el hueso por el foramen mandibular. [[K5 s. 272]]</p>
  <div class="viz"><div data-viz="an06c_alveol"></div><p class="viz-cap" aria-live="polite"></p></div>
  <ul class="ozet">
    <li><b>Aproximación al foramen.</b> El nervio desciende entre los músculos pterigoideos medial y lateral. [[K5 s. 272]] Por el borde inferior del pterigoideo lateral, junto con los vasos alveolares inferiores, llega al foramen entre el ligamento esfenomandibular y la rama mandibular. [[K5 s. 272]]</li>
    <li><b>Rama motora previa al conducto.</b> La rama milohioidea avanza hacia delante y hacia abajo entre el pterigoideo medial y la cara interna de la mandíbula y forma en el hueso el surco milohioideo. [[K5 s. 273]] Perfora el milohioideo e inerva este músculo y el vientre anterior del digástrico. [[K5 s. 273]]</li>
    <li><b>Ramas dentro del conducto.</b> A cada molar y premolar llega una rama. [[K5 s. 272]] Entre las raíces del primer y el segundo premolar se bifurcan tanto el conducto como el nervio. [[K5 s. 272]]</li>
    <li><b>Rama incisiva.</b> El conducto incisivo se prolonga hacia delante bajo los dientes caninos e incisivos y el nervio que contiene los inerva. [[K5 s. 272]]</li>
    <li><b>Rama mentoniana.</b> El conducto mentoniano se curva hacia arriba, hacia fuera y hacia atrás y se abre en el foramen mentoniano. [[K5 s. 272]] El nervio se abre en abanico por el mentón y por la piel y la mucosa del labio inferior. [[K5 s. 272]]</li>
  </ul>
</section>
<section class="wrap blk ders-sec" id="an06c-agiz">
  <h2>Áreas del bloqueo alveolar inferior intraoral y del bloqueo mentoniano</h2>
  <p class="intro">El lugar de bloqueo intraoral del nervio alveolar inferior está lateral al ligamento esfenomandibular y medial a la rama de la mandíbula. [[K5 s. 273]]</p>
  <div class="viz"><div data-viz="an06c_agiz"></div><p class="viz-cap" aria-live="polite"></p></div>
  <ol class="iskelet">
    <li><b>Encuentre las referencias.</b> La entrada está justo medial al borde anterior de la rama, aproximadamente 1 cm por encima de la superficie oclusal del tercer molar. [[K5 s. 273]]</li>
    <li><b>Describa la dirección.</b> La jeringa es paralela al cuerpo de la mandíbula y a las superficies oclusales. [[K5 s. 273]] La vía preferida es la intraoral y, con la boca abierta, el abordaje resulta más fácil desde el lado contrario. [[K5 s. 273]] El libro advierte de que con las jeringas dentales de cartucho que describe no se puede aspirar. [[K5 s. 273]]</li>
    <li><b>Explique el área sensitiva.</b> Se anestesian los dientes inferiores y la piel y la mucosa del labio inferior. [[K5 s. 273]] Como la solución se extiende al nervio lingual, con frecuencia también hay pérdida de sensibilidad en el lateral de la lengua. [[K5 s. 273]]</li>
  </ol>
  <p>Si solo se desea anestesia del labio inferior, el objetivo es el foramen mentoniano. [[K5 s. 273]] El foramen está bajo el segundo premolar, en el punto medio entre los bordes superior e inferior de la mandíbula. [[K5 s. 273]]</p>
</section>
<section class="wrap blk ders-sec" id="an06c-bez">
  <h2>Dos ganglios, tres glándulas salivales</h2>
  <p class="intro">El ganglio submandibular cuelga de la cara inferior del nervio lingual, mientras que el ganglio ótico está justo bajo el foramen oval, junto a la cara medial de V₃. [[K5 s. 273–274]]</p>
  <div class="viz"><div data-viz="an06c_bez"></div><p class="viz-cap" aria-live="polite"></p></div>
  <h3>Ganglio submandibular</h3>
  <p>El ganglio, situado bajo el nervio lingual cuando este cruza la cara superficial del hiogloso, tiene tres conexiones. [[K5 s. 273]]</p>
  <ul class="ozet">
    <li><b>Parasimpática.</b> Las fibras del núcleo salivatorio superior del VII par craneal se unen al tronco principal del nervio facial a través del nervio intermedio. [[K5 s. 273]] Pasan al nervio lingual con la cuerda del tímpano y aportan fibras secretomotoras a las glándulas submandibular y sublingual. [[K5 s. 273]]</li>
    <li><b>Simpática.</b> Las fibras procedentes del ganglio cervical superior, que llegan con el plexo de la arteria facial, producen vasoconstricción en ambas glándulas. [[K5 s. 273]]</li>
    <li><b>Sensitiva.</b> Las fibras vienen del nervio lingual y se distribuyen por ambas glándulas y por la mucosa del suelo de la boca. [[K5 s. 273]]</li>
  </ul>
  <h3>Ganglio ótico</h3>
  <p>De los cuatro ganglios asociados al nervio trigémino, el ganglio ótico es el único que, además de las conexiones parasimpática, simpática y sensitiva, contiene un componente motor. [[K5 s. 274]]</p>
  <ul class="ozet">
    <li><b>Parasimpática.</b> Las fibras del núcleo salivatorio inferior del IX par craneal pasan primero a la rama timpánica y después al nervio petroso menor. [[K5 s. 274]] Este nervio llega al ganglio por el foramen oval o por el canalículo innominado, medial al foramen espinoso. [[K5 s. 274]] Las fibras que hacen sinapsis aquí van con el nervio auriculotemporal a la parótida y estimulan la secreción. [[K5 s. 274]]</li>
    <li><b>Simpática.</b> Las fibras procedentes del ganglio cervical superior, que llegan por el plexo alrededor de la arteria meníngea media, producen vasoconstricción en la parótida. [[K5 s. 274]]</li>
    <li><b>Sensitiva.</b> Las fibras sensitivas de la parótida proceden del nervio auriculotemporal. [[K5 s. 274]]</li>
    <li><b>Motora.</b> Las fibras que pasan al ganglio desde el nervio del pterigoideo medial llegan a los músculos tensor del tímpano y tensor del velo del paladar. [[K5 s. 274]]</li>
  </ul>
  <div class="note plain"><b>Sitúe la lesión.</b> En la lesión de una sola división trigeminal, la pérdida de sensibilidad se localiza en el territorio de esa división. [[K5 s. 274]] Si se secciona por completo el V par craneal, se produce anestesia ipsilateral de la cara, de la parte anterior del cuero cabelludo y de la piel del pabellón auricular, así como de la mucosa de la nariz, la boca y los dos tercios anteriores de la lengua. [[K5 s. 274]] Los músculos masticadores sufren parálisis y atrofia. [[K5 s. 274]]</div>
</section>
<section class="wrap blk ders-sec" id="an06c-p1">
  <h2>Part I · Verdadero/falso múltiple</h2><p>Responda cada afirmación por separado y compare su razonamiento con la explicación.</p>
  <div class="viz"><div data-viz="mtf" data-q="an06c-1"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="an06c-2"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="an06c-3"></div></div>
</section>
<section class="wrap blk ders-sec" id="an06c-p2">
  <h2>Part II · SOE 1 · Anatomía aplicada</h2>
  <div class="card soe-soru"><span class="tag basic">Pregunta inicial</span><p>Un paciente al que se ha aplicado un bloqueo intraoral para una intervención en un molar inferior no siente el labio inferior ni el lateral de la lengua. ¿Qué nervio se pretendía bloquear? Explique ambos hallazgos a partir de las relaciones anatómicas de la rama mandibular.</p></div>
  <h3>Esquema de respuesta</h3><ol class="iskelet">
    <li>El objetivo es el nervio alveolar inferior, mixto, procedente del tronco posterior de V₃. [[K5 s. 270]]</li>
    <li>El nervio desciende justo por detrás del nervio lingual y entra en el foramen mandibular con los vasos, entre el ligamento y la rama mandibular. [[K5 s. 272]]</li>
    <li>Dentro de la boca, señale la zona inmediatamente medial al borde anterior de la rama y aproximadamente 1 cm por encima de la superficie oclusal del tercer molar. [[K5 s. 273]]</li>
    <li>El bloqueo de las ramas dentales dentro del conducto explica la anestesia de los dientes inferiores y el de la rama mentoniana, la del labio inferior. [[K5 s. 272–273]]</li>
    <li>Relacione la pérdida de sensibilidad en el lateral de la lengua con la extensión del anestésico local al nervio lingual vecino. [[K5 s. 273]]</li>
  </ol>
  <div class="cols"><div class="note"><b>Dibuje.</b> Sitúe la língula y el foramen mandibular en la cara medial de la rama. [[K5 s. 271]] Añada el nervio alveolar inferior, el nervio lingual por delante de él y la rama milohioidea que se separa antes del foramen. [[K5 s. 272–273]]</div>
  <div class="note plain"><b>Posibles preguntas adicionales.</b> ¿Qué foramen elegiría si solo se desea anestesiar el labio inferior? [[K5 s. 273]] ¿Qué vasos están próximos en el bloqueo a la salida del foramen oval? [[K5 s. 269]] ¿Qué función muscular se afecta? [[K5 s. 270]]</div></div>
</section>
<section class="wrap blk ders-sec" id="an06c-ozet">
  <h2>Resumen</h2><ul class="ozet">
    <li>Las dos raíces de V₃ atraviesan el foramen oval por separado y se unen justo debajo. [[K5 s. 268]]</li>
    <li>La rama sensitiva del tronco anterior es el nervio bucal y la rama del tronco posterior que también lleva fibras motoras es el nervio alveolar inferior. [[K5 s. 270]]</li>
    <li>Las raíces del nervio auriculotemporal rodean la arteria meníngea media y la rama común cruza el arco cigomático por delante de la oreja, justo por detrás de los vasos temporales superficiales. [[K5 s. 271]]</li>
    <li>El nervio lingual rodea por debajo el conducto de Wharton y transporta desde los dos tercios anteriores de la lengua tanto fibras de la sensibilidad general como fibras gustativas de la cuerda del tímpano. [[K5 s. 272]]</li>
    <li>El bloqueo del tronco mandibular afecta también a los músculos masticadores, mientras que el bloqueo alveolar inferior anestesia los dientes inferiores y el labio inferior. [[K5 s. 270]] [[K5 s. 273]]</li>
    <li>Las fibras secretomotoras de las glándulas submandibular y sublingual proceden del VII par craneal y las de la parótida, del IX. [[K5 s. 273–274]]</li>
  </ul>
  <div data-viz="tamam" data-modul="anatomi" data-bolum="06c"></div>
  <nav class="ders-gec" aria-label="Entre lecciones"><a href="#/dersler/anatomi/06b">← Nervio trigémino: ganglio, ramas oftálmica y maxilar</a><a href="#/dersler/anatomi/06d">Siguiente: Nervios abducens, facial y vestibulococlear →</a></nav>
</section>`,
};
