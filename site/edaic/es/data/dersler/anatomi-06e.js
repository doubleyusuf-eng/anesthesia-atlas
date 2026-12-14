VERI.sorular = VERI.sorular || {};
VERI.sorular['an06e-1'] = {
  no: 1, kok: 'Nervio glosofaríngeo', kagit: 'Paper A · Anatomía', kaynak: '[[K5 s. 281–283]]',
  onermeler: [
    { t: 'Las fibras motoras del estilofaríngeo salen del núcleo salival inferior.', d: false, n: 'Las fibras motoras de este músculo salen de la parte rostral del núcleo ambiguo. [[K5 s. 281]]' },
    { t: 'La rama timpánica se separa dentro del agujero yugular.', d: true, n: 'El IX da su rama timpánica sin haber salido de la base del cráneo. [[K5 s. 282]]' },
    { t: 'El cuerpo carotídeo es la dilatación del origen de la carótida interna.', d: false, n: 'La dilatación es el seno; el cuerpo es el quimiorreceptor situado en la profundidad de la bifurcación. [[K5 s. 283]]' },
    { t: 'La estimulación del seno carotídeo reduce la frecuencia cardíaca.', d: true, n: 'El reflejo barorreceptor reduce la frecuencia cardíaca y la presión arterial. [[K5 s. 283]]' },
    { t: 'Si tras un bloqueo unilateral del IX aparece disfonía, el vago ha quedado indemne.', d: false, n: 'La disfonía y la taquicardia pueden sugerir un bloqueo del vago. [[K5 s. 283]]' },
  ],
};

VERI.sorular['an06e-2'] = {
  no: 2, kok: 'Trayecto y ramas del vago', kagit: 'Paper A · Anatomía', kaynak: '[[K5 s. 285–288]]',
  onermeler: [
    { t: 'La rama laríngea recurrente izquierda se origina en el borde inferior del cayado aórtico.', d: true, n: 'El vago izquierdo da su rama recurrente en el borde inferior del cayado. [[K5 s. 286]]' },
    { t: 'El ganglio vagal superior se encuentra dentro del agujero yugular.', d: true, n: 'El ganglio inferior, en cambio, está en la salida. [[K5 s. 285]]' },
    { t: 'La rama cardíaca cervical inferior izquierda se une al plexo cardíaco profundo.', d: false, n: 'Pasa por delante del cayado y llega al plexo cardíaco superficial. [[K5 s. 288]]' },
    { t: 'El tronco vagal posterior transporta solo fibras del vago derecho.', d: false, n: 'Al plexo esofágico posterior también se incorporan fibras del lado izquierdo. [[K5 s. 286]]' },
    { t: 'Las fibras gustativas de la epiglotis discurren por la rama interna del nervio laríngeo superior.', d: true, n: 'Esta vía llega a la parte posterior del núcleo del tracto solitario. [[K5 s. 285]]' },
  ],
};

VERI.sorular['an06e-3'] = {
  no: 3, kok: 'Nervios accesorio e hipogloso', kagit: 'Paper A · Anatomía', kaynak: '[[K5 s. 289–291]]',
  onermeler: [
    { t: 'El nervio accesorio entra en el cráneo desde el conducto vertebral a través del agujero yugular.', d: false, n: 'Las fibras espinales entran en el cráneo por el agujero magno y después llegan al agujero yugular. [[K5 s. 289]]' },
    { t: 'El nervio accesorio penetra en la cara profunda del trapecio.', d: true, n: 'El punto de entrada está unos 5 cm por encima de la clavícula. [[K5 s. 290]]' },
    { t: 'El núcleo del nervio hipogloso pertenece a la columna eferente somática.', d: true, n: 'El núcleo se sitúa en el suelo del cuarto ventrículo. [[K5 s. 290]]' },
    { t: 'Las fibras de C1 que van al geniohioideo viajan con el nervio hipogloso.', d: true, n: 'Una parte de las fibras de C1 llega con el XII al geniohioideo y al tirohioideo. [[K5 s. 291]]' },
    { t: 'En una lesión del núcleo hipogloso, al sacar la lengua esta se desvía hacia el lado de la lesión.', d: true, n: 'Se desarrollan parálisis y atrofia en los músculos linguales del mismo lado. [[K5 s. 291]]' },
  ],
};

SAYFALAR['dersler/anatomi/06e'] = {
  grup: 'dersler', eyebrow: 'Anatomía · Capítulo 6 · Lección 06e',
  baslik: 'Nervios glosofaríngeo, vago, accesorio e hipogloso',
  lede: 'El IX, el X y el XI salen por el agujero yugular. [[K5 s. 285]] El XII atraviesa el conducto del hipogloso para alcanzar los músculos de la lengua. [[K5 s. 290]]',
  html: `
<nav class="wrap ders-nav" aria-label="En esta lección">
  <button type="button" data-scroll="an06e-farenks"><span>01</span>IX y faringe</button>
  <button type="button" data-scroll="an06e-karotis"><span>02</span>Carótida y bloqueo</button>
  <button type="button" data-scroll="an06e-boyun"><span>03</span>X y cuello</button>
  <button type="button" data-scroll="an06e-toraks"><span>04</span>Tórax</button>
  <button type="button" data-scroll="an06e-mide"><span>05</span>Estómago</button>
  <button type="button" data-scroll="an06e-aksesuar"><span>06</span>XI y cuello</button>
  <button type="button" data-scroll="an06e-dil"><span>07</span>XII y lengua</button>
  <button type="button" data-scroll="an06e-p1"><span>08</span>Part I</button>
  <button type="button" data-scroll="an06e-p2"><span>09</span>Part II</button>
  <button type="button" data-scroll="an06e-ozet"><span>10</span>Resumen</button>
</nav>
<section class="wrap blk ders-sec" id="an06e-farenks">
  <h2>IX · Nervio que llega a la faringe</h2>
  <p class="intro">El IX transporta tanto la sensibilidad general como el gusto del tercio posterior de la lengua. [[K5 s. 281]] El destino motor del mismo nervio es el estilofaríngeo y su destino secretor, la parótida. [[K5 s. 281]]</p>
  <div class="viz"><div class="viz-head"><h3>Estilofaríngeo y pared de la faringe</h3></div><div data-viz="an06e_farenks"></div><p class="viz-cap" aria-live="polite"></p></div>
  <p>Siga primero el nervio amarillo desde la profundidad de la apófisis estiloides hasta la pared de la faringe. [[K5 s. 282]] Después pase a la vista del agujero yugular. Avanzando de delante atrás, localice primero la vaina por la que el IX pasa solo y luego la segunda vaina, que mantiene juntos al X y al XI. [[K5 s. 285]]</p>
  <h3>Cuatro núcleos, cuatro funciones</h3>
  <dl class="an06e-liste">
    <dt>Motor</dt><dd>Las fibras eferentes branquiales que van al estilofaríngeo, derivado del tercer arco branquial, salen del extremo rostral del núcleo ambiguo, compartido con el vago. [[K5 s. 281]]</dd>
    <dt>Secreción</dt><dd>El núcleo salival inferior, en la columna eferente visceral general, está inmediatamente rostral al núcleo motor dorsal del vago. [[K5 s. 281]] De aquí parten las fibras parasimpáticas secretomotoras de la parótida. [[K5 s. 281]]</dd>
    <dt>Gusto</dt><dd>Las fibras de los botones gustativos del tercio posterior de la lengua van al núcleo del tracto solitario, en la columna aferente visceral especial. [[K5 s. 281]] La cuerda del tímpano del VII y también el X llevan información gustativa a este núcleo. [[K5 s. 281]]</dd>
    <dt>Sensibilidad general</dt><dd>Las fibras de la amígdala, la faringe y el tercio posterior de la lengua terminan en el núcleo sensitivo dorsal del vago, en la columna aferente visceral general. [[K5 s. 281]]</dd>
  </dl>
  <h3>Del bulbo a la lengua</h3>
  <dl class="an06e-liste">
    <dt>Salida</dt><dd>En el bulbo superior emergen cuatro o cinco raicillas entre la oliva y el pedúnculo cerebeloso inferior. [[K5 s. 281]] El IX avanza hacia delante y hacia fuera, gira bruscamente hacia abajo y abandona el cráneo por el agujero yugular. [[K5 s. 281]]</dd>
    <dt>Agujero</dt><dd>El IX tiene su propia vaina dural. [[K5 s. 281]] Sus ganglios superior e inferior están ambos en el agujero y contienen los cuerpos de las primeras neuronas del gusto y de la sensibilidad general. [[K5 s. 282]]</dd>
    <dt>Cuello</dt><dd>Desciende hacia delante, en un plano profundo con respecto a la apófisis estiloides y sus músculos, entre la carótida interna y la vena yugular interna. [[K5 s. 282]] Se curva hacia delante entre las dos arterias carótidas, cruza el estilofaríngeo y entra en la faringe entre el constrictor superior y el medio. [[K5 s. 282]]</dd>
    <dt>Ramas terminales</dt><dd>Proporcionan inervación gustativa y sensitiva general al tercio posterior de la lengua e inervación sensitiva a la mucosa de la amígdala y de la faringe. [[K5 s. 282]]</dd>
    <dt>Rama timpánica</dt><dd>Se separa dentro del agujero, inerva la cavidad timpánica y continúa como nervio petroso menor. [[K5 s. 282]] Lleva las fibras preganglionares destinadas a la parótida hasta el ganglio ótico. [[K5 s. 282]]</dd>
  </dl>
  <h3>Orientación alrededor de la carótida</h3>
  <p>En la vista del cuello de K5, el IX, el vago, sus ramas faríngea y laríngea superior, el XI y el XII se siguen en la misma región vascular. [[K5 s. 282]] La carótida común y la vena yugular interna son las estructuras guía inferiores. [[K5 s. 282]]</p>
  <p>Para distinguir las arterias, localice en la figura las arterias tiroidea superior, lingual, facial, faríngea ascendente, occipital y auricular posterior, y arriba las arterias maxilar y temporal superficial. [[K5 s. 282]] La rama descendente del XII y el asa del hipogloso también aparecen en esta vista. [[K5 s. 282]]</p>
</section>
<section class="wrap blk ders-sec" id="an06e-karotis">
  <h2>IX · Reflejos carotídeos y anatomía del bloqueo</h2>
  <p class="intro">La rama carotídea se separa del IX justo por debajo del cráneo y desciende a lo largo de la carótida interna hacia dos receptores distintos. [[K5 s. 282–283]]</p>
  <div class="viz"><div class="viz-head"><h3>Cara profunda de la bifurcación carotídea</h3></div><div data-viz="an06e_karotis"></div><p class="viz-cap" aria-live="polite"></p></div>
  <p>Aborde la bifurcación desde abajo. El seno es la dilatación de la propia pared de la carótida interna. [[K5 s. 283]] El cuerpo, en cambio, es la pequeña estructura ovalada que se distingue en la profundidad, donde se separan los dos vasos. [[K5 s. 283]] En la vista ósea, trace la línea superficial con la apófisis mastoides y el ángulo de la mandíbula, y luego localice la apófisis estiloides. [[K5 s. 283]]</p>
  <h3>¿Presión o química sanguínea?</h3>
  <dl class="an06e-liste">
    <dt>Seno carotídeo</dt><dd>La dilatación de pared fina al inicio de la carótida interna recibe abundantes fibras del IX y es el principal receptor de presión del organismo. [[K5 s. 283]] Al estimularse, la señal aferente viaja por el IX y la presión arterial y la frecuencia cardíaca descienden por reflejo. [[K5 s. 283]]</dd>
    <dt>Cuerpo carotídeo</dt><dd>El cuerpo ovalado, de color pardo rojizo y unos 5 mm, situado en la profundidad de la bifurcación de la carótida común, es un quimiorreceptor. [[K5 s. 283]] Junto con el cuerpo aórtico, es sensible sobre todo a los cambios de las presiones parciales de O₂ y CO₂ y al aumento de H⁺. [[K5 s. 283]]</dd>
    <dt>Microestructura</dt><dd>Entre células poliédricas hay células cromafines dispersas, abundantes sinusoides y una densa ramificación del IX. [[K5 s. 283]] El flujo sanguíneo por gramo de tejido es el más alto de todos los órganos, de modo que se pueden vigilar los cambios de H⁺ y O₂. [[K5 s. 283]]</dd>
  </dl>
  <h3>De la pérdida sensitiva a la neuralgia</h3>
  <dl class="an06e-liste">
    <dt>Sección completa</dt><dd>Se pierden la sensibilidad de la faringe, el gusto y la sensibilidad general en la base de la lengua, y la secreción parotídea. [[K5 s. 283]] Hay debilidad parcial de los músculos faríngeos. [[K5 s. 283]] Como el vago o sus núcleos suelen afectarse a la vez, la lesión aislada del IX es rara y difícil de reconocer. [[K5 s. 283]]</dd>
    <dt>Neuralgia</dt><dd>El dolor intenso de la región amigdalina lo desencadenan el bostezo y, en casos avanzados, la masticación. [[K5 s. 283]] El bloqueo glosofaríngeo se usa en la neuralgia y en los cuidados paliativos de las neoplasias malignas de cabeza y cuello. [[K5 s. 283]]</dd>
    <dt>Técnica de bloqueo del libro</dt><dd>El objetivo está entre la salida yugular y el punto en que el IX pasa a la profundidad de la apófisis estiloides. [[K5 s. 283]] Al avanzar la aguja perpendicularmente a la piel desde el punto medio de la línea que une la apófisis mastoides y el ángulo de la mandíbula, se espera alcanzar la estiloides a una profundidad de hasta 3 cm. [[K5 s. 283]] Según la fuente, se sigue el contorno del hueso hacia atrás y se inyecta en cuanto se pierde el contacto. [[K5 s. 283]]</dd>
    <dt>Nervios vecinos</dt><dd>El anestésico se difunde casi siempre y pueden afectarse el X, el XI y el XII. [[K5 s. 283]] El paciente suele notar poca molestia; rara vez se observa debilidad del esternocleidomastoideo y del trapecio. [[K5 s. 283]] La taquicardia y la disfonía pueden sugerir un bloqueo del vago. [[K5 s. 283]] No debe intentarse un bloqueo bilateral. [[K5 s. 283]]</dd>
  </dl>
</section>
<section class="wrap blk ders-sec" id="an06e-boyun">
  <h2>X · Núcleos, agujero yugular y cuello</h2>
  <p class="intro">El vago es el nervio craneal más grande y el de distribución más amplia. Es asimétrico y discurre por el cuello dentro de la vaina carotídea. [[K5 s. 284–285]]</p>
  <div class="viz"><div class="viz-head"><h3>Localice el vago en la vaina carotídea</h3></div><div data-viz="an06e_boyun"></div><p class="viz-cap" aria-live="polite"></p></div>
  <p>Localice primero las secciones de la vena y de la arteria. Entre ambas, cerca de la parte posterior, la pequeña sección amarilla es el vago. [[K5 s. 285]] Al avanzar hacia atrás encontrará un segundo nervio. [[K5 s. 285]] Es la cadena simpática, y lo que la distingue del vago es que queda fuera de la vaina carotídea. [[K5 s. 285]]</p>
  <h3>¿Qué fibra va adónde?</h3>
  <dl class="an06e-liste">
    <dt>Motor</dt><dd>Da fibras a la laringe, al músculo bronquial y al tubo digestivo hasta el ángulo esplénico. [[K5 s. 284]] Reduce la frecuencia cardíaca. [[K5 s. 284]]</dd>
    <dt>Sensitivo</dt><dd>Recibe sensibilidad de la duramadre, del conducto auditivo externo, de las vías respiratorias, del corazón y del tubo digestivo hasta el colon ascendente, y el gusto de la epiglotis. [[K5 s. 284]]</dd>
    <dt>Secretomotor</dt><dd>Va a las glándulas mucosas bronquiales, al tubo digestivo y a los órganos asociados. [[K5 s. 284]]</dd>
  </dl>
  <h3>Tres centros en el bulbo</h3>
  <dl class="an06e-liste">
    <dt>Núcleo dorsal</dt><dd>Está en la sustancia gris central del bulbo caudal, bajo el suelo del cuarto ventrículo. [[K5 s. 284]] El libro lo describe como un centro visceral general mixto. [[K5 s. 284–285]] Alberga neuronas motoras destinadas al corazón, a los bronquios y al tubo digestivo, y recibe sensibilidad de la laringe, el pulmón, la faringe, el tubo digestivo y el corazón. [[K5 s. 285]]</dd>
    <dt>Núcleo ambiguo</dt><dd>Es el centro eferente branquial, situado en la profundidad de la formación reticular. [[K5 s. 285]] En la descripción clásica envía fibras motoras, con el IX, el X y el XI, a los músculos voluntarios de origen branquial de la faringe, la laringe y el paladar. [[K5 s. 285]]</dd>
    <dt>Núcleo del tracto solitario</dt><dd>En el núcleo aferente especial de la sustancia gris central, la cuerda del tímpano llega a la parte anterior, el IX a la parte media y el X a la posterior. [[K5 s. 285]] Las fibras gustativas del X llegan desde la epiglotis y las valléculas por la rama interna del nervio laríngeo superior. [[K5 s. 285]]</dd>
  </dl>
  <h3>De la salida yugular a la vaina carotídea</h3>
  <dl class="an06e-liste">
    <dt>Raicillas</dt><dd>Unas diez raicillas del X, alineadas con las del IX, salen del surco posterolateral entre la oliva y el pedúnculo cerebeloso inferior y se reúnen en un solo tronco. [[K5 s. 285]]</dd>
    <dt>De delante atrás</dt><dd>En el agujero yugular el orden es: seno petroso inferior, IX, X, XI y vena yugular interna. [[K5 s. 285]] El X y el XI comparten una vaina dural; un tabique fibroso separa el IX. [[K5 s. 285]]</dd>
    <dt>Ganglios</dt><dd>El ganglio superior está en el agujero y el inferior, en la salida. [[K5 s. 285]] Ambos contienen, como los ganglios de la raíz dorsal espinal, los cuerpos de neuronas sensitivas con una sola prolongación. [[K5 s. 285]] El ganglio superior se conecta con el IX y con el ganglio simpático cervical superior, y el inferior con el XII y con el asa de C1–C2. [[K5 s. 285]]</dd>
    <dt>Sección en el cuello</dt><dd>Arriba, el vago está entre la carótida interna y la vena yugular interna, algo por detrás de ellas. [[K5 s. 285]] Más abajo, el vago queda entre la vena yugular interna y la arteria carótida común. [[K5 s. 285]] La cadena simpática está detrás de la vaina, y la fascia prevertebral separa la vaina de los músculos largo de la cabeza y largo del cuello. [[K5 s. 285]]</dd>
  </dl>
  <h3>De la fosa yugular al oído, del cuello al paladar</h3>
  <dl class="an06e-liste">
    <dt>Rama meníngea</dt><dd>Sale del ganglio superior, pasa hacia atrás por el agujero yugular y llega a la duramadre. [[K5 s. 288]]</dd>
    <dt>Rama auricular</dt><dd>Desde el ganglio superior entra en el conducto de la pared lateral de la fosa yugular y sale entre la apófisis mastoides y la lámina timpánica. [[K5 s. 288]] Se conecta con el VII en el hueso petroso y, tras salir del hueso, con la rama auricular posterior del VII. [[K5 s. 288]] Da sensibilidad a la cara medial del pabellón, al conducto auditivo externo y a la cara externa de la membrana timpánica. [[K5 s. 288]]</dd>
    <dt>Estímulo desde el oído</dt><dd>El nombre de «nervio del concejal» se basa en la creencia de que el agua fría u otros estímulos en el oído externo aumentan el apetito. [[K5 s. 288]] La explicación propuesta es que el oído externo y la secreción y el vaciado gástricos comparten la inervación vagal. [[K5 s. 288]] La irritación de la membrana quizá provoque vómitos por un reflejo vagal, y en los niños la otitis aguda puede manifestarse con dolor abdominal. [[K5 s. 288]]</dd>
    <dt>Rama faríngea</dt><dd>Desde el ganglio inferior pasa entre las dos carótidas, desciende hacia delante y se une al plexo faríngeo en el constrictor medio. [[K5 s. 288]] La descripción clásica atribuye la mayoría de las fibras al XI craneal, pero el estudio del libro halló fibras vagales que salen de la porción inferior del núcleo ambiguo en cuatro o cinco raicillas. [[K5 s. 288]]</dd>
    <dt>Plexo faríngeo</dt><dd>La rama faríngea del IX y el ganglio simpático cervical superior también se unen al plexo. [[K5 s. 288]] El plexo da sensibilidad a la mucosa de la faringe y fibras motoras a los constrictores superior, medio e inferior. [[K5 s. 288]] En el paladar, el palatogloso, el palatofaríngeo y el elevador del velo del paladar reciben inervación de aquí, y el tensor del velo del paladar, de la rama mandibular del V. [[K5 s. 288]]</dd>
  </dl>
  <h3>Lectura del corte bulbar</h3>
  <p>El corte transversal de K5 pasa por la parte caudal del cuarto ventrículo y muestra en el mismo plano los núcleos del X y del XII. [[K5 s. 284]] El tracto solitario, el núcleo dorsal del X y el núcleo ambiguo situado en profundidad ayudan en este corte a distinguir las vías sensitivas, motoras viscerales y motoras branquiales. [[K5 s. 284–285]]</p>
  <p>Para describir el punto de salida, utilice la oliva, la pirámide y el pedúnculo cerebeloso inferior. [[K5 s. 284–285]] Otras referencias del corte son el lemnisco medial, el tracto olivocerebeloso, el tracto espinal del V y el tracto espinotalámico. [[K5 s. 284]]</p>
</section>
<section class="wrap blk ders-sec" id="an06e-toraks">
  <h2>X · Entrada torácica y ramas recurrentes</h2>
  <p class="intro">El nervio laríngeo recurrente derecho se separa del vago en la raíz del cuello, y el izquierdo, en el tórax. [[K5 s. 285–287]]</p>
  <div class="viz"><div class="viz-head"><h3>Entrada torácica y cayado aórtico, vista anterior</h3></div><div data-viz="an06e_toraks"></div><p class="viz-cap" aria-live="polite"></p></div>
  <p>A ambos lados, siga la rama amarilla hasta el vaso en el que se separa del tronco principal. [[K5 s. 285–286]] Si intenta situar los dos giros en la misma línea horizontal, buscará la rama derecha demasiado abajo. [[K5 s. 285–287]] Tome como punto de partida la arteria subclavia a la derecha y el cayado aórtico a la izquierda. [[K5 s. 285–286]]</p>
  <h3>Siga el trayecto de ambos nervios tomando los vasos como referencia</h3>
  <dl class="an06e-liste">
    <dt>Derecha</dt><dd>El vago cruza la primera porción de la arteria subclavia y la rama recurrente se separa en el borde inferior de la arteria. [[K5 s. 285–286]] El tronco principal entra en el tórax por detrás de la vena braquiocefálica derecha y se apoya en la cara lateral de la tráquea. [[K5 s. 285]] Aquí, la vena ácigos, que cruza el vago, es la única estructura que separa el nervio del pulmón y de la pleura. [[K5 s. 285]]</dd>
    <dt>Izquierda</dt><dd>El vago entra en el tórax entre la carótida izquierda y la subclavia izquierda, por detrás de la vena braquiocefálica izquierda. [[K5 s. 286]] Cruza el cayado aórtico en un punto más lateral y posterior que el nervio frénico, y entre ambos nervios está la vena intercostal superior izquierda. [[K5 s. 286]] La rama recurrente se separa en el borde inferior del cayado. [[K5 s. 286]]</dd>
    <dt>Asimetría</dt><dd>El desarrollo del cayado aórtico y de sus ramas explica que el vago tenga relaciones distintas a cada lado en la raíz del cuello y que los nervios laríngeos recurrentes sigan un trayecto diferente. [[K5 s. 287]]</dd>
  </dl>
  <h3>Ramas que llegan al corazón y al pulmón</h3>
  <dl class="an06e-liste">
    <dt>Ramas cervicales</dt><dd>A las ramas faríngea y laríngea superior se añaden el nervio laríngeo recurrente derecho y las ramas cardíacas cervicales. [[K5 s. 287]] De las ramas cardíacas, una suele salir de la porción superior del vago y otra, de la raíz del cuello. [[K5 s. 288]]</dd>
    <dt>Plexo cardíaco profundo</dt><dd>Las ramas cervicales derechas descienden por detrás de la subclavia a lo largo de la tráquea. [[K5 s. 288]] A la izquierda, las ramas entran en el tórax con el vago y la rama superior sigue la tráquea hasta el plexo profundo. [[K5 s. 288]] En el mediastino, todas las demás ramas cardíacas que salen del vago y de los dos nervios recurrentes también van al plexo profundo. [[K5 s. 289]]</dd>
    <dt>Plexo cardíaco superficial</dt><dd>La rama cardíaca cervical inferior izquierda pasa por delante del cayado aórtico y se une al plexo superficial. [[K5 s. 288]]</dd>
    <dt>Plexos pulmonares</dt><dd>Cada vago se ramifica por detrás de la raíz de su pulmón y se une al plexo pulmonar posterior; las ramas entran en el pulmón por el hilio. [[K5 s. 285–286]] Dos o tres ramas anteriores, que salen justo por encima del hilio, van al plexo anterior, y las ramas posteriores, más gruesas y numerosas, al plexo posterior. [[K5 s. 289]] Ambos plexos contienen fibras simpáticas. [[K5 s. 289]]</dd>
    <dt>Otras ramas torácicas</dt><dd>Además de la rama recurrente izquierda y de las ramas cardíacas y pulmonares, en el tórax salen ramas pericárdicas y esofágicas. [[K5 s. 287–288]]</dd>
  </dl>
  <h3>Estructuras en el mismo plano de la raíz del cuello</h3>
  <p>En la vista de la raíz del cuello del libro se distinguen la carótida común, la arteria y la vena subclavias y la arteria vertebral. [[K5 s. 286]] El escaleno anterior, el nervio frénico, el plexo braquial, la cúpula pleural y el conducto torácico también son referencias de esta región. [[K5 s. 286]] En la línea media se muestran la tráquea por delante del esófago y el esternohioideo por delante del esternotiroideo. [[K5 s. 286]]</p>
</section>
<section class="wrap blk ders-sec" id="an06e-mide">
  <h2>X · De los plexos esofágicos al estómago</h2>
  <p class="intro">Sobre el esófago se mezclan las fibras de los vagos derecho e izquierdo. [[K5 s. 286]]</p>
  <div class="viz"><div class="viz-head"><h3>Vago anterior en el cardias y la curvatura menor</h3></div><div data-viz="an06e_mide"></div><p class="viz-cap" aria-live="polite"></p></div>
  <p>Localice el tronco anterior que desciende del esófago al cardias. [[K5 s. 286–287]] En esta vista, distinga las ramas gástricas dirigidas a la curvatura menor del punto en que se separa la rama hepática. [[K5 s. 287]] El hecho de que siga el tronco anterior no significa que todas las fibras que ve procedan del vago izquierdo del cuello. [[K5 s. 286]]</p>
  <h3>¿Cómo se reagrupan las fibras en los plexos?</h3>
  <dl class="an06e-liste">
    <dt>Detrás</dt><dd>Dos o más cordones que salen del plexo pulmonar posterior derecho llegan por detrás del esófago. [[K5 s. 286]] Con las fibras que se unen desde el vago izquierdo se forma el plexo esofágico posterior y, después, el tronco vagal derecho, que contiene fibras de ambos lados. [[K5 s. 286]]</dd>
    <dt>Delante</dt><dd>Al menos dos cordones del plexo pulmonar posterior izquierdo descienden por delante del esófago. [[K5 s. 286]] Del plexo esofágico anterior, que recibe ramas finas del vago derecho, sale un único tronco anterior. [[K5 s. 286]]</dd>
    <dt>¿Por qué el izquierdo va delante?</dt><dd>Al formarse la bolsa omental, la cara lateral izquierda del estómago gira y forma la pared anterior. [[K5 s. 287]] Esta rotación lleva el vago izquierdo hacia delante y el derecho hacia atrás. [[K5 s. 287]]</dd>
  </dl>
  <h3>Después del hiato</h3>
  <dl class="an06e-liste">
    <dt>Tronco posterior</dt><dd>En el hiato esofágico del diafragma está a la derecha del esófago y claramente por detrás. [[K5 s. 286]] En la parte superior del cuerpo gástrico da ramas a ambas caras. [[K5 s. 286]] La mayoría de las fibras forman la rama celíaca, siguen la arteria gástrica izquierda y llegan a los ganglios celíacos. [[K5 s. 286]] De allí se distribuyen al intestino, a los órganos asociados, a los riñones y a las glándulas suprarrenales. [[K5 s. 286]]</dd>
    <dt>Tronco anterior</dt><dd>En el hiato pasa muy cerca de la cara anterior del esófago y da ramas al cardias y a la curvatura menor. [[K5 s. 286–287]] La rama pilórica (nervio de Latarjet), que sale de su gran rama hepática, llega al borde superior del píloro y al antro. [[K5 s. 287]]</dd>
    <dt>Reúna las conexiones</dt><dd>El libro enumera, entre las conexiones del tronco y de los ganglios del vago, el IX, el XI, el XII, el ganglio simpático cervical superior, C1 y C2. [[K5 s. 289]] La rama auricular se conecta con el VII, y el plexo faríngeo, con el IX y con el ganglio cervical superior. [[K5 s. 289]] Las ramas cardíacas, pulmonares, esofágicas y gástricas se conectan con las fibras simpáticas que van a las vísceras. [[K5 s. 289]]</dd>
  </dl>
</section>
<section class="wrap blk ders-sec" id="an06e-aksesuar">
  <h2>XI · Nervio accesorio en el triángulo posterior</h2>
  <p class="intro">La pérdida del nervio accesorio en la disección del triángulo posterior puede producir paresia de los músculos esternocleidomastoideo y trapecio. [[K5 s. 290]]</p>
  <div class="viz"><div class="viz-head"><h3>Anatomía de superficie del trago al trapecio</h3></div><div data-viz="an06e_aksesuar"></div><p class="viz-cap" aria-live="polite"></p></div>
  <p>Localice el nervio amarillo en el borde posterior del esternocleidomastoideo y sígalo hasta donde se introduce bajo el trapecio. [[K5 s. 290]] Las dos referencias de superficie tienen fines distintos. [[K5 s. 290]] El trago marca el comienzo de la línea y la clavícula determina la altura del punto final en el borde anterior del trapecio. [[K5 s. 290]]</p>
  <h3>Debate sobre la raíz craneal</h3>
  <dl class="an06e-liste">
    <dt>Descripción clásica</dt><dd>Se aceptaba que las raicillas bulbares que salen entre la oliva y el pedúnculo cerebeloso inferior se unían brevemente al XI espinal. [[K5 s. 289]] Según esta descripción, las fibras craneales se separan en el agujero yugular y van con el vago al paladar, la faringe y la laringe. [[K5 s. 289]]</dd>
    <dt>Hallazgo de disección</dt><dd>En el estudio recogido en el libro, todas las raicillas bulbares que no se unían al IX se unían al X en el agujero. [[K5 s. 289]] Las raicillas del XI salían caudalmente a la oliva y no se pudo demostrar una conexión XI–X en el agujero. [[K5 s. 289]] Con este hallazgo los autores describen el XI como un nervio formado solo por la raíz espinal. [[K5 s. 289]] A pesar de su origen cervical, el hecho de que salga por un agujero del cráneo permite seguir usando el nombre de «nervio craneal». [[K5 s. 290]]</dd>
  </dl>
  <h3>De la médula al trapecio</h3>
  <dl class="an06e-liste">
    <dt>Salida</dt><dd>Las fibras del núcleo largo del asta anterior de los cinco primeros segmentos cervicales abandonan la médula justo entre las raíces anterior y posterior. [[K5 s. 289]] Se unen y ascienden al cráneo por el agujero magno. [[K5 s. 289]] El XI entra en el agujero yugular en la misma vaina dural que las raicillas del vago que se acercan, mientras que el IX queda delante en una vaina distinta. [[K5 s. 289]]</dd>
    <dt>Cuello</dt><dd>El XI se dirige hacia atrás, por lo general en un plano superficial respecto a la vena yugular interna y, con menor frecuencia, en un plano profundo. [[K5 s. 290]] Rebasa la apófisis transversa del atlas y la arteria occipital cruza el nervio. [[K5 s. 290]] Perfora el esternocleidomastoideo, al que inerva, atraviesa el triángulo posterior y entra en la cara profunda del trapecio unos 5 cm por encima de la clavícula. [[K5 s. 290]]</dd>
    <dt>Línea de superficie</dt><dd>Una el trago con el borde anterior del trapecio, 5 cm por encima de la clavícula. [[K5 s. 290]] La línea corta la apófisis transversa del atlas y la unión de los tercios superior y medio del borde posterior del esternocleidomastoideo. [[K5 s. 290]]</dd>
    <dt>Lesión</dt><dd>La sección de las fibras espinales o la lesión de sus células motoras produce paresia de ambos músculos. [[K5 s. 290]] El libro da como ejemplo la disección en bloque de los ganglios linfáticos del cuello, en la que se sacrifica el nervio al limpiar el triángulo posterior. [[K5 s. 290]] La lesión de la «raíz craneal» clásica rara vez es aislada; cuando se afecta junto con el vago, la paresia de la faringe y la laringe produce disfagia y disfonía. [[K5 s. 290]]</dd>
  </dl>
</section>
<section class="wrap blk ders-sec" id="an06e-dil">
  <h2>XII · Músculos de la lengua y fibras de C1 acompañantes</h2>
  <p class="intro">El nervio hipogloso inerva todos los músculos intrínsecos y extrínsecos de la lengua, salvo el palatogloso. [[K5 s. 290]]</p>
  <div class="viz"><div class="viz-head"><h3>Nervio hipogloso en el suelo de la boca</h3></div><div data-viz="an06e_dil"></div><p class="viz-cap" aria-live="polite"></p></div>
  <p>Siga el nervio amarillo donde las fibras musculares cambian de dirección. El XII, visible sobre el hiogloso, avanza hacia delante, hacia el geniogloso. [[K5 s. 290]] Al interpretar la dirección de la desviación al sacar la lengua, compare también el volumen muscular. [[K5 s. 291]] En la lesión nuclear o nerviosa se espera atrofia; en la lesión supranuclear el lado contrario está parético y no se desarrolla atrofia. [[K5 s. 291]]</p>
  <h3>Del bulbo al suelo de la boca</h3>
  <dl class="an06e-liste">
    <dt>Núcleo y conducto</dt><dd>El núcleo eferente somático está en el suelo del cuarto ventrículo. [[K5 s. 290]] Aproximadamente una docena de raicillas salen del bulbo entre la pirámide y la oliva, se reúnen y pasan por el conducto del hipogloso (conducto condíleo anterior). [[K5 s. 290]]</dd>
    <dt>Carótidas</dt><dd>El XII se sitúa primero en un plano profundo respecto a la carótida interna y la vena yugular, y luego desciende entre ellas hasta justo por encima del ángulo de la mandíbula. [[K5 s. 290]] Pasa hacia delante por encima de las dos arterias carótidas y cruza el asa de la arteria lingual. [[K5 s. 290]]</dd>
    <dt>Base de la lengua</dt><dd>Avanza hacia delante y arriba sobre el hiogloso y pasa en un plano profundo respecto al tendón del digástrico, al estilohioideo y al milohioideo. [[K5 s. 290]] Aquí es vecino de la cara profunda de la glándula submandibular y luego queda por debajo del conducto submandibular y del nervio lingual. [[K5 s. 290]] Pasa sobre el geniogloso y se distribuye por los músculos de la lengua. [[K5 s. 290]]</dd>
  </dl>
  <h3>Fibras cervicales que viajan con el XII</h3>
  <dl class="an06e-liste">
    <dt>Nivel del atlas</dt><dd>La rama primaria anterior de C1 se une al XII. [[K5 s. 290]] La mayoría de estas fibras pasan a la rama descendente del hipogloso, que se separa cuando el XII cruza la carótida interna. [[K5 s. 290–291]]</dd>
    <dt>Asa del hipogloso</dt><dd>La rama descendente del hipogloso desciende sobre la vaina carotídea y se une a la rama descendente cervical, de origen C2–C3, para formar el asa. [[K5 s. 291]] Del asa salen ramas al omohioideo, al esternotiroideo y al esternohioideo. [[K5 s. 291]]</dd>
    <dt>Destinos separados</dt><dd>Otras fibras de C1 llegan con el XII al tirohioideo y al geniohioideo. [[K5 s. 291]]</dd>
  </dl>
  <h3>Exploración con la lengua protruida</h3>
  <dl class="an06e-liste">
    <dt>Núcleo o nervio</dt><dd>La sección puede ocurrir involuntariamente en la endarterectomía carotídea. Se desarrollan parálisis y atrofia en el mismo lado, y la lengua protruida se desvía hacia el lado de la lesión. [[K5 s. 291]]</dd>
    <dt>Supranuclear</dt><dd>Cuando se afecta la vía corticobulbar, aparece paresia sin atrofia en la mitad contraria de la lengua. [[K5 s. 291]]</dd>
  </dl>
  <p>En la vista del trayecto distal del libro se distinguen, además del hiogloso y el geniogloso, el estilogloso, el estilohioideo y el geniohioideo. [[K5 s. 291]] La arteria lingual y la vena yugular interna muestran las referencias vasculares, y la rama descendente del hipogloso y la rama al tirohioideo, los trayectos de las fibras cervicales. [[K5 s. 291]]</p>
</section>
<section class="wrap blk ders-sec" id="an06e-p1">
  <h2>Part I · Verdadero–falso múltiple</h2>
  <p>Responda cada afirmación por separado y luego compare su razonamiento con la página de la fuente.</p>
  <div class="viz"><div data-viz="mtf" data-q="an06e-1"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="an06e-2"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="an06e-3"></div></div>
</section>
<section class="wrap blk ders-sec" id="an06e-p2">
  <h2>Part II · SOE 1 · Anatomía aplicada</h2>
  <div class="card soe-soru"><span class="tag basic">Pregunta inicial</span><p>En un paciente con un bloqueo unilateral por neuralgia glosofaríngea aparecen disfonía y taquicardia. ¿Cómo explicaría estos dos hallazgos a partir del trayecto del nervio diana?</p></div>
  <h3>Esquema de respuesta</h3><ol class="iskelet">
    <li>El IX está en una vaina separada en el agujero yugular y justo detrás, en una vaina común, están el X y el XI. [[K5 s. 285]]</li>
    <li>El objetivo está entre la salida del IX por el agujero y su giro hacia la profundidad de la estiloides. [[K5 s. 283]]</li>
    <li>Señale en superficie la apófisis mastoides y el ángulo de la mandíbula, y en profundidad la apófisis estiloides. [[K5 s. 283]]</li>
    <li>El anestésico que se difunde al X vecino puede explicar la disfonía y la taquicardia. [[K5 s. 283]] El vago lleva fibras motoras a la laringe y fibras cardioinhibidoras al corazón. [[K5 s. 284]]</li>
    <li>También pueden afectarse el XI y el XII; la debilidad del esternocleidomastoideo y del trapecio es rara. [[K5 s. 283]] El libro excluye categóricamente el bloqueo bilateral. [[K5 s. 283]]</li>
  </ol>
  <div class="cols"><div class="note"><b>Dibuje.</b> En el agujero yugular, de delante atrás, sitúe el seno petroso inferior, el IX, el X, el XI y la vena yugular interna. [[K5 s. 285]] Muestre las vainas durales separada y común. [[K5 s. 285]]</div>
  <div class="note plain"><b>Posibles preguntas adicionales</b><ul><li>¿Cuáles son la vía aferente y los estímulos del seno y del cuerpo carotídeos? [[K5 s. 282–283]]</li><li>¿Bajo qué vasos buscaría las ramas recurrentes derecha e izquierda? [[K5 s. 285–286]]</li><li>Tras una disección del cuello, ¿cómo distingue la lesión del XI de la lesión del núcleo del XII mediante los hallazgos musculares? [[K5 s. 290–291]]</li></ul></div></div>
</section>
<section class="wrap blk ders-sec" id="an06e-ozet">
  <h2>Resumen</h2><ul class="ozet">
    <li>El IX transmite la sensibilidad general y el gusto de la base de la lengua y proporciona inervación motora al estilofaríngeo y secretomotora a la parótida. [[K5 s. 281]]</li>
    <li>La rama recurrente del X se separa en el borde inferior de la arteria subclavia a la derecha y del cayado aórtico a la izquierda. [[K5 s. 285–286]]</li>
    <li>En los plexos esofágicos las fibras se mezclan, por lo que tanto el tronco anterior como el posterior llevan fibras de ambos vagos. [[K5 s. 286–287]]</li>
    <li>La sección del XI en el triángulo posterior debilita el esternocleidomastoideo y el trapecio. [[K5 s. 290]]</li>
    <li>Cuando se lesiona el núcleo o el nervio del XII, la lengua protruida se desvía hacia el lado atrófico. [[K5 s. 291]]</li>
  </ul>
  <div data-viz="tamam" data-modul="anatomi" data-bolum="06e"></div>
  <nav class="ders-gec" aria-label="Entre lecciones"><a href="#/dersler/anatomi/06d">← Nervios abducens, facial y vestibulococlear</a><a href="#/dersler/anatomi/07a">Siguiente: Entrada torácica y fosa antecubital →</a></nav>
</section>`,
};
