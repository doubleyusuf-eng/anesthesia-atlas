VERI.sorular = VERI.sorular || {};
VERI.sorular['an06a-1'] = {
  no: 1, kok: 'Vía olfatoria y columnas nucleares', kagit: 'Paper A · Anatomía', kaynak: '[[K5 s. 245–248]]',
  onermeler: [
    { t: 'Las fibras del nervio I comienzan en un ganglio sensitivo periférico.', d: false, n: 'El cuerpo celular es el de la célula receptora de la mucosa olfatoria. [[K5 s. 247–248]]' },
    { t: 'La columna eferente branquial no tiene equivalente en la médula espinal.', d: true, n: 'Esta columna envía fibras motoras a los músculos de la cabeza derivados de los arcos branquiales. [[K5 s. 245]]' },
    { t: 'Las fibras olfatorias hacen sinapsis con las células mitrales tras atravesar la lámina cribosa.', d: true, n: 'Las dendritas de las células mitrales del bulbo reciben los axones de los receptores. [[K5 s. 248]]' },
    { t: 'Las fibras gustativas del VII terminan en el núcleo salivatorio superior.', d: false, n: 'La cuerda del tímpano lleva las fibras gustativas al núcleo del tracto solitario. [[K5 s. 246]]' },
    { t: 'Las fibras que van hacia atrás en el tracto olfatorio son axones de la célula receptora.', d: false, n: 'Los axones del tracto pertenecen a las células mitrales. [[K5 s. 248]]' },
  ],
};
VERI.sorular['an06a-2'] = {
  no: 2, kok: 'Nervio óptico y campo visual', kagit: 'Paper A · Anatomía', kaynak: '[[K5 s. 249–250]]',
  onermeler: [
    { t: 'El ganglio ciliar se sitúa lateral al nervio óptico en la órbita.', d: true, n: 'El ganglio se sitúa lateralmente al nervio, que discurre por la grasa orbitaria. [[K5 s. 250]]' },
    { t: 'Los vasos centrales de la retina entran en el nervio óptico por su cara superolateral.', d: false, n: 'Los vasos entran por la cara inferomedial a mitad del trayecto intraorbitario. [[K5 s. 250]]' },
    { t: 'Las fibras de la retina que transmiten la información del campo visual temporal se cruzan en el quiasma.', d: true, n: 'El campo temporal se proyecta en la retina medial y las fibras de esta pasan al tracto contralateral. [[K5 s. 250]]' },
    { t: 'Las vainas meníngeas del nervio óptico se fusionan con la esclera.', d: true, n: 'La continuación de las meninges se une al tejido conjuntivo escleral en el globo ocular. [[K5 s. 249]]' },
    { t: 'La retina superior se representa en el labio inferior de la fisura calcarina.', d: false, n: 'La retina superior se representa en el labio superior. [[K5 s. 250]]' },
  ],
};
VERI.sorular['an06a-3'] = {
  no: 3, kok: 'III y IV a la entrada de la órbita', kagit: 'Paper A · Anatomía', kaynak: '[[K5 s. 251–254]]',
  onermeler: [
    { t: 'El IV pasa por el interior del anillo tendinoso común de los rectos.', d: false, n: 'El IV atraviesa la fisura lateralmente al anillo. [[K5 s. 253–254]]' },
    { t: 'La rama superior del III va al músculo elevador del párpado superior.', d: true, n: 'Esa misma rama inerva también el recto superior. [[K5 s. 252]]' },
    { t: 'La rama del III destinada al oblicuo inferior lleva fibras parasimpáticas al ganglio ciliar.', d: true, n: 'Las fibras preganglionares siguen la rama de la división inferior que va al músculo oblicuo inferior. [[K5 s. 251–252]]' },
    { t: 'Las fibras del IV se cruzan en el velo medular superior.', d: true, n: 'Las fibras se cruzan tras rodear el acueducto en dirección dorsal. [[K5 s. 253]]' },
    { t: 'La sección del III puede causar un estrabismo divergente.', d: true, n: 'La acción del recto lateral y del oblicuo superior queda sin oposición. [[K5 s. 253]]' },
  ],
};

SAYFALAR['dersler/anatomi/06a'] = {
  grup: 'dersler', eyebrow: 'Anatomía · Capítulo 6 · Lección 06a', baslik: 'Introducción a los pares craneales y nervios I–IV',
  lede: 'De la pérdida del olfato al defecto del campo visual y la diplopía, siga la vía anatómica que explica el hallazgo de la exploración.',
  html: `
<nav class="wrap ders-nav" aria-label="En esta lección">
  <button type="button" data-scroll="an06a-taban">Base del encéfalo</button>
  <button type="button" data-scroll="an06a-lamina">Núcleos</button>
  <button type="button" data-scroll="an06a-koku">Olfato</button>
  <button type="button" data-scroll="an06a-retina">Retina</button>
  <button type="button" data-scroll="an06a-kiazma">Quiasma</button>
  <button type="button" data-scroll="an06a-okulomotor">Mesencéfalo</button>
  <button type="button" data-scroll="an06a-kavernoz">Entrada de la órbita</button>
  <button type="button" data-scroll="an06a-troklear">Troclear</button>
  <button type="button" data-scroll="an06a-p1">Part I</button>
  <button type="button" data-scroll="an06a-p2">Part II</button>
  <button type="button" data-scroll="an06a-ozet">Resumen</button>
</nav>

<section class="wrap blk ders-sec" id="an06a-taban">
<h2>Raíces nerviosas en la base del encéfalo</h2>
<p class="intro">Los doce pares craneales salen del encéfalo y los nervios espinales, de la médula espinal. [[K5 s. 245]] La estructura de los dos primeros pares es diferente. [[K5 s. 245]]</p>
<div class="viz"><div class="viz-head"><h3>Raíces nerviosas en la base del encéfalo</h3></div><div data-viz="an06a_taban"></div><p class="viz-cap" aria-live="polite"></p></div>
<p>El nervio I está formado por las prolongaciones centrales amielínicas de las células sensitivas. [[K5 s. 245]] El nervio II, en cambio, es un tracto que se prolonga desde el encéfalo durante el desarrollo del ojo. [[K5 s. 245]] Para comprender los otros diez pares, observe a qué columnas celulares se conectan sus fibras. [[K5 s. 245–247]]</p>
<p><b>Siga los vasos.</b> En la vista de la base del encéfalo de K5 se distinguen, junto a las raíces nerviosas, el polígono de Willis, la arteria carótida interna, las arterias cerebrales anterior, media y posterior, y las arterias comunicantes anterior y posterior. [[K5 s. 246]] Del lado del tronco del encéfalo se muestran las arterias vertebral, basilar, espinal anterior, cerebelosa superior, cerebelosa anteroinferior y cerebelosa posteroinferior. [[K5 s. 246]]</p>
<h3>Al describir el origen de un nervio</h3>
<p>En el nervio I, el «origen» es la célula receptora de la mucosa nasal; en el nervio II, es la célula ganglionar de la retina. [[K5 s. 247–249]] Los finos fascículos del nervio I llegan hasta el bulbo y la estructura larga que se ve detrás del bulbo es el tracto olfatorio. [[K5 s. 248]] En el nervio II, la porción entre el ojo y el quiasma se llama nervio óptico, y la porción que se extiende hacia atrás desde el quiasma, tracto óptico. [[K5 s. 250–251]]</p>
</section>
<section class="wrap blk ders-sec" id="an06a-lamina">
<h2>Del rombencéfalo primitivo a las columnas nucleares</h2>
<p class="intro">El surco que separa las áreas sensitiva y motora del rombencéfalo primitivo es un punto de partida para entender los grupos nucleares del adulto. [[K5 s. 245–247]]</p>
<div class="viz"><div class="viz-head"><h3>Corte transversal del tubo del rombencéfalo</h3></div><div data-viz="an06a_lamina"></div><p class="viz-cap" aria-live="polite"></p></div>
<p>El libro describe los núcleos de los nervios craneales «verdaderos» en el puente y el bulbo raquídeo. [[K5 s. 245]] En la médula espinal, las fibras sensitivas llegan a la columna gris posterior y las fibras eferentes postsinápticas salen de las células de la columna gris anterior. [[K5 s. 245]] En el rombencéfalo primitivo, con forma de tubo, las células sensitivas están igualmente en la lámina alar dorsal y las células motoras, en la lámina basal ventral. [[K5 s. 245]] El surco limitante marca el límite entre las dos láminas. [[K5 s. 245]]</p>
<p>A nivel del futuro puente se forma la flexura pontina; el techo se estira, la cavidad se aplana y se configura el cuarto ventrículo. [[K5 s. 245]] Durante el desarrollo del puente y el bulbo raquídeo, las dos láminas conservan su identidad funcional. [[K5 s. 245–247]]</p>
<h3>Las tres columnas motoras discontinuas de la lámina basal</h3>
<dl class="an06a-liste">
<dt>Eferente somática</dt><dd>Es la columna más ventral y corresponde al asta anterior de la médula espinal. [[K5 s. 245]] Los nervios III, IV, VI y XII alcanzan desde aquí los músculos extraoculares y de la lengua, de origen miotómico. [[K5 s. 245]]</dd>
<dt>Eferente branquial</dt><dd>Está algo más dorsal y no tiene equivalente en la médula espinal. [[K5 s. 245]] Los músculos de origen branquial están inervados, por orden, por V (1.er arco), VII (2.º arco), IX (3.er arco) y el núcleo ambiguo del X (4.º y 6.º arcos). [[K5 s. 245]]</dd>
<dt>Eferente visceral general</dt><dd>Es la columna motora más dorsal y, como la columna gris lateral de la médula espinal, desempeña una función autonómica. [[K5 s. 246]] La eferencia parasimpática craneal se origina en el núcleo de Edinger–Westphal del III, el salivatorio superior del VII, el salivatorio inferior del IX y el núcleo motor dorsal del X. [[K5 s. 246]]</dd></dl>
<h3>Las cuatro columnas sensitivas de la lámina alar</h3>
<ol class="ozet"><li><b>Aferente somática especial.</b> La columna auditivo-vestibular, la más dorsal, es el lugar de relevo sináptico de las señales procedentes de la cóclea y del aparato vestibular. [[K5 s. 246–247]]</li>
<li><b>Aferente somática general.</b> En la columna siguiente están los núcleos del V que reciben la información sensitiva de la cara. [[K5 s. 246–247]]</li>
<li><b>Aferente visceral especial.</b> Al núcleo del tracto solitario, en la sustancia gris central del bulbo raquídeo, llegan las fibras gustativas por la cuerda del tímpano del VII y por los pares IX–X. [[K5 s. 246]]</li>
<li><b>Aferente visceral general.</b> La columna más próxima al ecuador del bulbo raquídeo recibe la sensibilidad de las vísceras y está representada por el componente sensitivo del núcleo dorsal del vago. [[K5 s. 246]]</li></ol>

<h3>¿Cómo participa un nervio en más de una columna?</h3>
<p>El nombre de la columna define la dirección y el destino de la fibra. [[K5 s. 245–247]] Por ejemplo, las fibras del VII que van a los músculos del segundo arco son eferentes branquiales; las que salen del núcleo salivatorio superior, eferentes viscerales generales; y las fibras gustativas de la cuerda del tímpano, aferentes viscerales especiales. [[K5 s. 245–247]]</p>
<p>En el III puede hacer la misma distinción en el ojo. [[K5 s. 245–246]] [[K5 s. 251]] La orden hacia los músculos extraoculares alcanza el músculo estriado de origen miotómico, mientras que la orden hacia el esfínter de la pupila discurre por el núcleo de Edinger–Westphal y el ganglio ciliar. [[K5 s. 245–246]] [[K5 s. 251–252]]</p>
</section>

<section class="wrap blk ders-sec" id="an06a-koku">
<h2>I · De la mucosa olfatoria al bulbo</h2>
<p class="intro">En la vía olfatoria, el soma de la primera neurona es el de la propia célula receptora de la mucosa. [[K5 s. 247–248]]</p>
<div class="viz"><div class="viz-head"><h3>Fibras olfatorias en el techo de la nariz</h3></div><div data-viz="an06a_koku"></div><p class="viz-cap" aria-live="polite"></p></div>
<p>En un nervio craneal sensitivo típico, el cuerpo celular está en un ganglio y hacia el receptor se dirige una prolongación periférica. [[K5 s. 247–248]] El nervio olfatorio, en cambio, lo forman las prolongaciones centrales de los receptores del cornete superior y de la parte superior del tabique. [[K5 s. 247–248]]</p>
<ol class="ozet"><li>Unos 20 pequeños fascículos ascienden y atraviesan los orificios de la lámina cribosa del etmoides. [[K5 s. 248]]</li>
<li>La primera sinapsis se produce en el bulbo, en las dendritas de las células mitrales. [[K5 s. 248]] Los axones de estas células se dirigen hacia atrás en el tracto olfatorio, hasta la corteza del uncus y la región de la sustancia perforada anterior. [[K5 s. 248]]</li>
<li>Según K5, el trayecto que siguen a continuación es incierto y señala que el sistema hipocampo–fórnix no tiene conexión directa con el olfato. [[K5 s. 248]]</li></ol>
<h3>Localizar la pérdida del olfato</h3><p>El olfato, relativamente poco desarrollado en el ser humano, se altera con facilidad en situaciones que afectan ampliamente a la mucosa, como el resfriado. [[K5 s. 248]] La anosmia unilateral puede sugerir un tumor del lóbulo frontal. [[K5 s. 248]] En los tumores del uncus puede aparecer una crisis uncinada, con alucinaciones olfatorias, alteración de la conciencia y movimientos masticatorios involuntarios. [[K5 s. 248–249]]</p>
<p>Tras un traumatismo craneal, sobre todo en una fractura de la fosa craneal anterior, es frecuente la anosmia bilateral por pérdida de continuidad del nervio I. [[K5 s. 249]] En la lámina cribosa, la vaina meníngea que rodea los fascículos se une externamente con el neurilema. [[K5 s. 249]] La infección puede propagarse por esta vía desde la nariz al espacio subaracnoideo. [[K5 s. 249]]</p>
<p><b>El mismo paso, dos consecuencias clínicas.</b> Para explicar por qué se pierde el olfato tras una fractura de la fosa anterior, señale los axones que atraviesan los orificios de la lámina cribosa. [[K5 s. 248–249]] Cuando se pregunte cómo puede llegar una infección nasal a la cavidad craneal, dirija la atención a la vaina que rodea esos mismos fascículos y a su continuidad con el espacio subaracnoideo. [[K5 s. 249]]</p>
</section>

<section class="wrap blk ders-sec" id="an06a-retina">
<h2>II · Retina y nervio óptico</h2>
<p class="intro">Los axones de las células ganglionares de todas las regiones de la retina se reúnen en el disco óptico y atraviesan la esclera para formar el nervio óptico. [[K5 s. 249]]</p>
<div class="viz"><div class="viz-head"><h3>Capas celulares de la retina</h3></div><div data-viz="an06a_retina"></div><p class="viz-cap" aria-live="polite"></p></div>
<p>El nervio óptico y la retina se desarrollan a partir del divertículo lateral del prosencéfalo. [[K5 s. 249]] El nervio óptico es una prolongación del cerebro y, como sus fibras carecen de neurilema, al seccionarse no se regeneran, igual que otros tejidos cerebrales. [[K5 s. 249]]</p>
<p><b>Tres etapas funcionales en la retina.</b> Los conos y bastones forman la capa receptora, y las células bipolares intermedias conectan con las células ganglionares. [[K5 s. 249]] Del vítreo a la coroides se suceden la membrana limitante interna, las fibras del nervio óptico, las células ganglionares, la capa plexiforme interna, la capa nuclear interna de las células bipolares y la capa plexiforme externa. [[K5 s. 249]] Más afuera están los conos y bastones, las células pigmentarias y la coroides. [[K5 s. 249]]</p>
<p><b>Anatomía del papiledema.</b> Las meninges y el espacio subaracnoideo rodean el nervio óptico, y por delante las meninges se unen al tejido conjuntivo de la esclera. [[K5 s. 249]] Cuando el aumento de presión del líquido cefalorraquídeo se transmite al nervio a lo largo de este espacio y dificulta el drenaje venoso por compresión, puede aparecer papiledema. [[K5 s. 249]]</p>
<dl class="an06a-liste"><dt>Dentro de la órbita · unos 2,5 cm</dt><dd>El nervio se dirige hacia atrás y medialmente, dentro de la grasa orbitaria rodeada por los músculos rectos. [[K5 s. 250]] El ganglio ciliar está lateral al nervio. [[K5 s. 250]] La arteria y la vena centrales de la retina entran en el nervio por su cara inferomedial, a mitad de este trayecto, y avanzan hacia delante por el centro del nervio. [[K5 s. 250]]</dd>
<dt>Agujero óptico</dt><dd>El nervio pasa superomedial a la arteria oftálmica y llega al surco óptico de la cara dorsal del cuerpo del esfenoides. [[K5 s. 250]]</dd>
<dt>Dentro del cráneo · 1,25 cm</dt><dd>El nervio óptico avanza hacia el quiasma, medial a la arteria carótida interna. [[K5 s. 250]]</dd></dl>
<p><b>Distinga las dos relaciones arteriales.</b> El vaso que entra en medio del nervio óptico y se dirige hacia delante por su interior es la arteria central de la retina, con la vena central a su lado. [[K5 s. 250]] Para describir la posición de la arteria oftálmica, piense no en el interior del nervio, sino en su vecindad en el agujero óptico. [[K5 s. 250]]</p>
</section>

<section class="wrap blk ders-sec" id="an06a-kiazma">
<h2>II · Quiasma y campos visuales</h2>
<p class="intro">En el quiasma, que una fibra se cruce o no depende de la mitad de la retina de la que procede. [[K5 s. 250]]</p>
<div class="viz"><div class="viz-head"><h3>De los dos ojos a los tractos ópticos</h3></div><div data-viz="an06a_kiazma"></div><p class="viz-cap" aria-live="polite"></p></div>
<p>La imagen del campo visual temporal cae en la retina medial y todas las fibras de esta mitad pasan al tracto óptico contralateral. [[K5 s. 250]] Las fibras de la mitad lateral de la retina, que recibe la imagen del campo nasal, permanecen en el tracto del mismo lado. [[K5 s. 250]]</p>
<p><b>Hacia la corteza visual.</b> La mayoría de las fibras hace sinapsis en el cuerpo geniculado lateral del tálamo, de seis capas. [[K5 s. 250]] De allí sale la radiación óptica, que se curva lateral y posteriormente hasta el área estriada, a ambos lados de la fisura calcarina de la corteza occipital. [[K5 s. 250]] La retina superior se representa en el labio superior de la fisura y la retina inferior, en el inferior. [[K5 s. 250]] La parte de la corteza dedicada a la retina central es mucho mayor que la de la periferia, y esta diferencia se relaciona con la elevada agudeza visual de la mácula. [[K5 s. 250]]</p>
<p><b>Conexiones reflejas.</b> Un grupo menor de fibras va al colículo superior sin pasar por el cuerpo geniculado lateral. [[K5 s. 250]] K5 muestra aquí, junto con la transmisión a III, IV, VI y XI, los movimientos reflejos de la cabeza y los ojos, y las respuestas a la luz y de la pupila. [[K5 s. 251]]</p>
<div class="tbl-wrap"><table class="tbl"><thead><tr><th>Sitio de la lesión</th><th>Pérdida esperada del campo visual</th></tr></thead><tbody>
<tr><td>Retina o nervio óptico</td><td>Pérdida unilateral en el sector correspondiente. [[K5 s. 250]]</td></tr>
<tr><td>Quiasma óptico</td><td>Por ejemplo, si un tumor hipofisario en crecimiento afecta a las fibras que se cruzan, se pierden los dos campos temporales (hemianopsia bitemporal). [[K5 s. 250]]</td></tr>
<tr><td>Tracto óptico o vía más central</td><td>Pérdida del mismo lado del campo visual de ambos ojos (defecto homónimo). [[K5 s. 250]]</td></tr></tbody></table></div>
<h3>Determine el lado siguiendo una fibra</h3>
<p>La imagen que llega desde el campo temporal del ojo derecho cae en la retina medial derecha, la fibra avanza por el nervio óptico derecho y en el quiasma pasa al tracto izquierdo. [[K5 s. 250]] A este mismo tracto se unen, sin cruzarse, las fibras de la retina lateral del ojo izquierdo. [[K5 s. 250]] Así, en una lesión del tracto óptico izquierdo se afectan conjuntamente el campo temporal del ojo derecho y el campo nasal del ojo izquierdo. [[K5 s. 250]]</p>
<p>Cuando un tumor hipofisario afecta al cruce del quiasma, se interrumpe la información procedente de la retina medial de ambos ojos. [[K5 s. 250]] Por ello, la pérdida se denomina según los dos campos temporales que el paciente no ve, y no según las mitades de la retina. [[K5 s. 250]]</p>
</section>

<section class="wrap blk ders-sec" id="an06a-okulomotor">
<h2>III · Salida en el mesencéfalo y control de los movimientos oculares</h2>
<p class="intro">El núcleo motor somático del nervio III y el núcleo parasimpático vecino de Edinger–Westphal están en el suelo del acueducto, a nivel del colículo superior. [[K5 s. 251]]</p>
<div class="viz"><div class="viz-head"><h3>Niveles de los colículos en el tronco del encéfalo</h3></div><div data-viz="an06a_okulomotor"></div><p class="viz-cap" aria-live="polite"></p></div>
<p>El III inerva todos los músculos extraoculares, salvo el recto lateral y el oblicuo superior. [[K5 s. 251]] Las fibras de los dos núcleos atraviesan verticalmente el tegmento y emergen justo por el lado medial del pedúnculo cerebral. [[K5 s. 251]] En el corte de K5 a este nivel se ven el techo del mesencéfalo y el acueducto, y más ventralmente el núcleo rojo, la sustancia negra y el pedúnculo con el tracto piramidal. [[K5 s. 252]]</p>
<p>A este nivel, K5 muestra también como estructuras vecinas el lemnisco medial, la decusación del tracto rubroespinal y el cuerpo mamilar. [[K5 s. 252]]</p>
<h3>¿Cómo trabajan juntos III, IV y VI?</h3><p>Los núcleos eferentes somáticos de estos tres nervios comparten las mismas conexiones centrales. [[K5 s. 251]]</p>
<dl class="an06a-liste"><dt>Mirada voluntaria</dt><dd>La orden procede de la corteza motora contralateral y desciende por el tracto piramidal. [[K5 s. 251]]</dd><dt>Movimientos reflejos visuales</dt><dd>La corteza visual occipital se conecta con los núcleos que controlan los movimientos oculares a través del colículo superior y del tracto tectobulbar. [[K5 s. 251]]</dd><dt>Movimientos reflejos vestibulares</dt><dd>Los estímulos de la porción vestibular del VIII llegan a estos núcleos por el fascículo longitudinal medial. [[K5 s. 251]]</dd></dl>
<div class="note plain"><b>Nota del Atlas.</b> El libro describe las fibras del reflejo luminoso desde el nervio óptico hasta el núcleo de Edinger–Westphal pasando por el colículo superior. [[K5 s. 251]] La estación intermedia del reflejo fotomotor pupilar es el área pretectal.</div>
<p><b>Describa por separado el núcleo y la salida a la superficie.</b> El acueducto y el colículo superior sirven para situar en el corte los cuerpos celulares del III. [[K5 s. 251–252]] El pedúnculo cerebral, en cambio, se usa para describir por qué lado emerge el nervio del tronco del encéfalo una vez que las fibras han atravesado el tegmento. [[K5 s. 251]] Para el IV, las respuestas a esas dos preguntas son el nivel del colículo inferior y la salida dorsal justo detrás del colículo. [[K5 s. 253]]</p>
</section>

<section class="wrap blk ders-sec" id="an06a-kavernoz">
<h2>III · Del seno cavernoso a la órbita</h2>
<p class="intro">El nervio III se dirige hacia delante entre las arterias cerebral posterior y cerebelosa superior, perfora la duramadre y entra en la pared lateral del seno cavernoso. [[K5 s. 252]]</p>
<div class="viz"><div class="viz-head"><h3>Dos vías de paso en el vértice de la órbita</h3></div><div data-viz="an06a_kavernoz"></div><p class="viz-cap" aria-live="polite"></p></div>
<p>En la pared lateral del seno cavernoso se disponen, de arriba abajo, III, IV, V₁ y V₂. [[K5 s. 252]] El VI y la carótida interna están dentro del seno cavernoso; la hipófisis, en posición medial, y el seno esfenoidal, por debajo. [[K5 s. 252]]</p>
<p>El III se divide en dos ramas antes de llegar a la fisura orbitaria superior. [[K5 s. 252]] Ambas ramas entran en la órbita por el interior del anillo tendinoso común de los músculos rectos al atravesar la fisura. [[K5 s. 252]] A la entrada de la órbita se ven los músculos elevador del párpado, oblicuo superior y rectos superior, medial, inferior y lateral. [[K5 s. 250]] También son vecinas las venas oftálmicas superior e inferior y las ramas lagrimal, frontal y nasociliar del V. [[K5 s. 250]]</p>
<dl class="an06a-liste"><dt>Rama superior</dt><dd>Discurre lateralmente al nervio óptico e inerva el recto superior y el elevador del párpado superior, que eleva el párpado. [[K5 s. 252]]</dd><dt>Rama inferior</dt><dd>Va a los músculos recto medial, recto inferior y oblicuo inferior. [[K5 s. 252]] La rama del oblicuo inferior lleva al ganglio ciliar las fibras parasimpáticas preganglionares destinadas al esfínter de la pupila y al músculo ciliar. [[K5 s. 251–252]]</dd></dl>
<h3>Si el III se secciona por completo</h3>
<ul class="ozet"><li>La parálisis del elevador provoca la caída del párpado superior (ptosis). [[K5 s. 253]]</li><li>El recto lateral y el oblicuo superior conservan su actividad, el ojo se desvía hacia fuera y aparece un estrabismo divergente. [[K5 s. 251–253]]</li><li>Al quedar sin oposición la acción dilatadora simpática, la pupila se dilata. [[K5 s. 253]]</li><li>Se pierden los reflejos de acomodación–convergencia y fotomotor, y el paciente ve doble. [[K5 s. 253]]</li></ul>
<div class="note plain"><b>Nota del Atlas.</b> El libro atribuye la pérdida de los reflejos de acomodación–convergencia y fotomotor a la parálisis del músculo ciliar. [[K5 s. 253]] En la visión de cerca, el músculo ciliar produce la acomodación y los rectos mediales, la convergencia, y en respuesta a la luz el esfínter contrae la pupila.</div>
<p><b>Relacione la exploración con las ramas.</b> La elevación del párpado superior explora la función motora somática de la rama superior, y la contracción de la pupila a la luz, la función de las fibras parasimpáticas que viajan con la rama inferior. [[K5 s. 251–253]] En la sección completa se pierden ambas funciones, mientras persiste la tracción de los músculos del globo ocular que reciben estímulos de nervios distintos del III. [[K5 s. 251–253]]</p>
</section>

<section class="wrap blk ders-sec" id="an06a-troklear">
<h2>IV · De la salida dorsal al músculo oblicuo superior</h2>
<p class="intro">El IV, el nervio craneal más fino, tiene como único músculo diana el oblicuo superior. [[K5 s. 253]]</p>
<div class="viz"><div class="viz-head"><h3>Músculo oblicuo superior desde el techo de la órbita</h3></div><div data-viz="an06a_troklear"></div><p class="viz-cap" aria-live="polite"></p></div>
<p>El núcleo eferente somático está, de forma similar al del III, justo bajo el acueducto, pero a nivel del colículo inferior. [[K5 s. 253]] Comparte sus conexiones centrales con III y VI. [[K5 s. 251–253]]</p>
<ol class="ozet"><li><b>Decusación.</b> Las fibras rodean el acueducto en dirección dorsal y se cruzan en el velo medular superior. [[K5 s. 253]] En el corte de este nivel se muestran el núcleo mesencefálico del V, el fascículo longitudinal medial, los lemniscos lateral y medial, la decusación de los pedúnculos cerebelosos superiores y el puente. [[K5 s. 253]]</li>
<li><b>Salida del tronco del encéfalo.</b> El nervio emerge justo detrás del colículo inferior, rodea el pedúnculo cerebral, se dirige hacia delante entre las arterias cerebral posterior y cerebelosa superior y perfora la duramadre. [[K5 s. 253]]</li>
<li><b>Seno cavernoso.</b> Discurre por la pared lateral entre el III y el nervio oftálmico. [[K5 s. 253]]</li>
<li><b>Órbita.</b> En la fisura orbitaria superior pasa lateral al anillo tendinoso común, se dirige medialmente por encima del nervio óptico y entra en el músculo oblicuo superior. [[K5 s. 253–254]]</li></ol>
<div class="note plain"><b>Nota del Atlas.</b> El libro describe la diplopía por parálisis del oblicuo superior en una lesión del IV en la mirada hacia abajo y afuera. [[K5 s. 254]] Como la acción depresora del oblicuo superior es máxima en aducción, la mirada hacia abajo y adentro pone de manifiesto el déficit.</div>
<p><b>Compare III y IV a lo largo del trayecto.</b> Ambos nervios pasan entre el mismo par de arterias y siguen la pared lateral del seno cavernoso. [[K5 s. 252–253]] A la entrada de la órbita, puede distinguir qué nervio sigue por su posición respecto al anillo tendinoso común. [[K5 s. 252–254]] Dentro de la órbita, mientras la rama superior del III discurre lateral al nervio óptico, el IV pasa medialmente por encima del nervio óptico. [[K5 s. 252–254]]</p>
</section>

<section class="wrap blk ders-sec" id="an06a-p1">
<h2>Part I · Verdadero/falso múltiple</h2>
<p>Valore cada afirmación de forma independiente.</p>
<div class="viz"><div data-viz="mtf" data-q="an06a-1"></div></div>
<div class="viz"><div data-viz="mtf" data-q="an06a-2"></div></div>
<div class="viz"><div data-viz="mtf" data-q="an06a-3"></div></div>
</section>
<section class="wrap blk ders-sec" id="an06a-p2">
<h2>Part II · SOE 1 · Anatomía aplicada</h2>
<div class="card soe-soru"><span class="tag basic">Pregunta inicial</span><p>En un paciente, el párpado superior está caído, la pupila dilatada y el ojo desviado hacia fuera. ¿Qué nervio debe estar completamente lesionado para que aparezcan juntos estos tres signos? Siga el nervio desde el núcleo hasta la órbita.</p></div>
<h3>Esquema de respuesta</h3><ol class="iskelet">
<li>Los núcleos somático y de Edinger–Westphal del nervio III están a nivel del colículo superior. [[K5 s. 251]]</li>
<li>Las fibras salen medialmente al pedúnculo, pasan entre las arterias cerebral posterior y cerebelosa superior y llegan a la pared lateral del seno cavernoso. [[K5 s. 251–252]]</li>
<li>Ambas ramas atraviesan el anillo tendinoso común de la fisura orbitaria superior. [[K5 s. 252]] La pérdida de la inervación del elevador por la rama superior explica la ptosis. [[K5 s. 252–253]]</li>
<li>Se interrumpe el aporte parasimpático al esfínter de la pupila y esta se dilata. [[K5 s. 251–253]] El recto lateral y el oblicuo superior, cuya acción persiste, desvían el ojo hacia fuera. [[K5 s. 253]]</li></ol>
<div class="cols"><div class="note"><b>Dibuje.</b> Marque en el vértice de la órbita el agujero óptico, la fisura orbitaria superior y el anillo tendinoso. Sitúe el II y la arteria oftálmica en el agujero, las ramas del III dentro del anillo y el IV lateral a él. [[K5 s. 250–254]]</div>
<div class="note plain"><b>Preguntas adicionales</b><ul><li>¿Qué campos visuales afecta la compresión del quiasma?</li><li>¿Cómo explica el espacio que rodea al nervio óptico el papiledema?</li><li>¿Cómo puede una fractura de la fosa anterior causar pérdida del olfato?</li></ul></div></div>
</section>
<section class="wrap blk ders-sec" id="an06a-ozet">
<h2>Resumen</h2><ul class="ozet">
<li>En la vía olfatoria, los axones de los receptores atraviesan la lámina cribosa y llegan a las células mitrales del bulbo. [[K5 s. 248]]</li>
<li>Al localizar una pérdida visual, distinga la pérdida en un solo ojo, la pérdida de los dos campos temporales y el defecto homónimo. [[K5 s. 250]]</li>
<li>Las dos ramas del III pasan por dentro del anillo, mientras que el IV pasa por fuera del anillo, por su lado lateral y va al músculo oblicuo superior. [[K5 s. 252–254]]</li></ul>
<div data-viz="tamam" data-modul="anatomi" data-bolum="06a"></div>
<nav class="ders-gec" aria-label="Entre lecciones"><a href="#/dersler/anatomi/05">← Sistema nervioso autónomo</a><a href="#/dersler/anatomi/06b">Siguiente: Nervio trigémino: ganglio, ramas oftálmica y maxilar →</a></nav>
</section>`,
};
