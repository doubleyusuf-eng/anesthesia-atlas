VERI.sorular = VERI.sorular || {};
(function () {
  'use strict';
  VERI.sorular['an04a-1'] = {
    no: 1, kagit: 'Paper A · Anatomía', kok: 'Nervios espinales y ramas primarias posteriores', kaynak: '[[K5 s. 149–154]]',
    onermeler: [
      { t: 'El ganglio sensitivo se encuentra en la raíz anterior.', d: false, n: 'El ganglio se encuentra en la raíz posterior sensitiva. [[K5 s. 149]]' },
      { t: 'El nervio C8 emerge entre C7 y T1.', d: true, n: 'C8 emerge por debajo de la última de las siete vértebras cervicales. [[K5 s. 150]]' },
      { t: 'Las fibras cutáneas de la rama posterior de T6 discurren por la rama lateral.', d: false, n: 'En los segmentos superiores, incluido T6, la rama medial transporta las fibras cutáneas. [[K5 s. 151]]' },
      { t: 'La rama medial de la rama posterior de C2 llega hasta el vértice.', d: true, n: 'El nervio occipital mayor asciende medial a la arteria occipital y alcanza el vértice. [[K5 s. 153]]' },
      { t: 'La rama posterior de L5 inerva la piel glútea adyacente.', d: false, n: 'Las ramas posteriores de L4–L5 no transportan fibras cutáneas. [[K5 s. 151]]' }
    ]
  };
  VERI.sorular['an04a-2'] = {
    no: 2, kagit: 'Paper A · Anatomía', kok: 'Ramas del plexo cervical y territorio del bloqueo', kaynak: '[[K5 s. 156–159]]',
    onermeler: [
      { t: 'Las fibras de C1 llegan al tirohioideo por el nervio hipogloso.', d: true, n: 'Las fibras de C1 que acompañan al XII van a los músculos tirohioideo y geniohioideo. [[K5 s. 156–157]]' },
      { t: 'El nervio occipital menor inerva los dos tercios inferiores de la cara medial de la oreja.', d: false, n: 'El occipital menor inerva el tercio superior y el auricular mayor los dos tercios inferiores. [[K5 s. 157–158]]' },
      { t: 'El nervio cutáneo anterior del cuello pasa profundo a la vena yugular externa.', d: true, n: 'El nervio pasa bajo la vena mientras avanza horizontalmente sobre el esternocleidomastoideo. [[K5 s. 158]]' },
      { t: 'Las raíces de los nervios supraclaviculares son C3 y C4.', d: true, n: 'Las ramas cutáneas descendentes del plexo transportan fibras de C3–C4. [[K5 s. 157]]' },
      { t: 'En el bloqueo profundo del plexo cervical el nervio frénico suele quedar respetado.', d: false, n: 'El bloqueo frénico es frecuente. [[K5 s. 159]]' }
    ]
  };
  VERI.sorular['an04a-3'] = {
    no: 3, kagit: 'Paper A · Anatomía', kok: 'Ganglio estrellado y nervio frénico', kaynak: '[[K5 s. 161–165]]',
    onermeler: [
      { t: 'El ganglio cervical inferior está a la altura del cartílago cricoides.', d: false, n: 'El ganglio cervical inferior está a la altura del disco C7–T1. [[K5 s. 161]]' },
      { t: 'Tras un bloqueo del ganglio estrellado la pupila del mismo lado puede contraerse.', d: true, n: 'Cuando se interrumpe la transmisión simpática al músculo dilatador de la pupila aparece miosis. [[K5 s. 161–163]]' },
      { t: 'La rama de Kuntz conecta el ganglio T2 con el primer nervio torácico.', d: true, n: 'Esta conexión puede ofrecer a las fibras destinadas al miembro superior una vía fuera de la cadena. [[K5 s. 162]]' },
      { t: 'El nervio frénico derecho desciende lateral a la aurícula derecha.', d: true, n: 'El pericardio se interpone entre el nervio y la aurícula derecha. [[K5 s. 165]]' },
      { t: 'El nervio frénico izquierdo pasa por delante de la raíz del pulmón izquierdo.', d: true, n: 'El frénico izquierdo desciende por delante de la raíz hasta el pericardio sobre el ventrículo izquierdo. [[K5 s. 165]]' }
    ]
  };

  const nav = [["kok",'Raíces y agujero'],["oksipital",'Ramas posteriores'],["ansa",'Asas cervicales'],["deri",'Ramas cutáneas'],["blok",'Referencias del bloqueo'],["stellat",'Ganglio estrellado'],["horner",'Bloqueo simpático'],["frenik",'Nervio frénico'],["p1",'Part I'],["p2",'Part II'],["ozet",'Resumen']];
  SAYFALAR['dersler/anatomi/04a'] = {
    grup: 'dersler', eyebrow: 'Anatomía · Capítulo 4 · Lección 04a',
    baslik: 'Nervios espinales, plexo cervical y ganglio estrellado',
    lede: 'Siga un nervio espinal desde su raíz hasta su territorio cutáneo. En el cuello, según la difusión del anestésico local, puede observarse analgesia de la piel del hombro, bloqueo frénico o miosis. [[K5 s. 157–159]] [[K5 s. 161–165]]',
    html: `
<nav class="wrap ders-nav" aria-label="En esta lección">${nav.map(([id, ad], i) => `<button type="button" data-scroll="an04a-${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="an04a-kok">
<h2>¿Cómo se forma un nervio espinal?</h2>
<p class="intro">La raíz anterior es motora y la posterior, sensitiva. [[K5 s. 149]] Se unen justo distal al ganglio de la raíz posterior y forman el nervio espinal. [[K5 s. 149]]</p>
<div class="viz"><div class="viz-head"><h3>Raíces anterior y posterior</h3></div><div data-viz="an04a_kok"></div><p class="viz-cap" aria-live="polite"></p></div>
<h3>De la médula a la pared del cuerpo</h3>
<ul class="ozet">
  <li><b>Raicillas.</b> Las raicillas motoras que salen de la columna gris anterior se reúnen en haces. [[K5 s. 149]] Las raicillas sensitivas entran en la médula por el surco posterolateral, a la altura de la columna gris posterior. [[K5 s. 149]]</li>
  <li><b>Raíz espinal del nervio accesorio.</b> Se unen finas raicillas laterales de los cuatro a seis segmentos cervicales superiores. [[K5 s. 149]] La raíz resultante asciende junto a la médula y atraviesa el agujero magno. [[K5 s. 149]]</li>
  <li><b>Dónde terminan las meninges.</b> La piamadre y la aracnoides acompañan a ambas raíces y terminan donde cada una atraviesa la duramadre por separado. [[K5 s. 149]] El manguito dural se extiende hasta la unión de las raíces y allí se continúa con la vaina del nervio. [[K5 s. 149]]</li>
  <li><b>Primera rama.</b> Una pequeña rama meníngea vuelve al conducto intervertebral y se dirige a los vasos y ligamentos vecinos. [[K5 s. 149]] En la misma región el nervio espinal se divide en sus ramas primarias anterior y posterior. [[K5 s. 149]]</li>
  <li><b>Nervio torácico típico.</b> La rama posterior pasa entre las apófisis transversas. [[K5 s. 149]] Sus ramas medial y lateral van a los músculos vertebrales vecinos, y una de ellas también a la piel. [[K5 s. 149]] Esta disposición típica solo se ve en los segmentos torácicos; en las demás regiones varía, sobre todo donde las ramas anteriores forman plexos. [[K5 s. 149]]</li>
  <li><b>Rama anterior.</b> Los ramos comunicantes blanco y gris unen la rama anterior con la cadena simpática. [[K5 s. 149]] Aproximadamente a mitad de su trayecto por la pared del tronco, la rama anterior da la rama cutánea lateral. [[K5 s. 149]] Esta se divide en una rama anterior y otra posterior. [[K5 s. 149]] La rama principal termina por delante como rama cutánea anterior, que alcanza la piel próxima a la línea media. [[K5 s. 149]]</li>
</ul>
<h3>¿A qué nivel vertebral sale cada nervio?</h3>
<p>Hay 31 pares de nervios espinales: ocho cervicales, doce torácicos, cinco lumbares, cinco sacros y uno coccígeo. [[K5 s. 149]]</p>
<ul class="ozet">
  <li><b>C1–C7.</b> El nervio suboccipital (C1) sale entre el occipital y el arco posterior del atlas. [[K5 s. 150]] C2–C7 también pasan por encima de la vértebra de la que toman el nombre. [[K5 s. 150]]</li>
  <li><b>C8 y los siguientes.</b> C8 pasa entre C7 y T1. [[K5 s. 150]] Los nervios siguientes salen por debajo de su propia vértebra. [[K5 s. 150]] En el adulto la médula termina, por término medio, a la altura del disco L1–L2. [[K5 s. 150]] Por eso, cuanto más bajo es el nivel, más largo es el trayecto que recorren las raíces hasta su agujero de salida. [[K5 s. 150]]</li>
  <li><b>Ganglios.</b> La localización habitual del ganglio de la raíz posterior es el agujero intervertebral. [[K5 s. 149]] Los ganglios de C1 y C2 están sobre los arcos posteriores de sus vértebras, y los sacros y el coccígeo, dentro del conducto sacro. [[K5 s. 150]]</li>
</ul>
<h3>Espacio paravertebral</h3>
<p>En este espacio virtual, situado fuera del conducto vertebral, se puede llegar a las raíces nerviosas sin entrar en el espacio epidural ni en el subaracnoideo. [[K5 s. 150–151]]</p>
<ul class="ozet">
  <li><b>Límite medial.</b> Los pedículos y los agujeros intervertebrales definen el lado del espacio que da al conducto vertebral. [[K5 s. 150]]</li>
  <li><b>Estructuras laterales.</b> En el tórax están la pleura y los pulmones; en la región lumbar, el músculo erector de la columna junto con las fibras de origen del psoas. [[K5 s. 151]]</li>
  <li><b>Contenido.</b> Raíces nerviosas espinales y vasos, dentro de grasa laxa y tejido conjuntivo areolar. [[K5 s. 151]]</li>
  <li><b>Difusión.</b> El anestésico local puede producir un bloqueo unilateral que abarca de dos a cuatro segmentos. [[K5 s. 151]] La administración cervical puede dar analgesia en el miembro superior; la torácica, en cirugía de tórax, mama, riñón y vías biliares. [[K5 s. 151]] La lumbar se emplea en cirugía del abdomen inferior, la cadera y la pierna. [[K5 s. 151]]</li>
  <li><b>Identificación del espacio.</b> El libro describe la pérdida de resistencia, la búsqueda de respuesta muscular en el territorio de la raíz estimulada y el uso combinado de estos métodos con la ecografía. [[K5 s. 151]] El catéter permite la analgesia paravertebral continua tras la operación y su uso es cada vez más frecuente. [[K5 s. 151]]</li>
</ul>
<nav class="an04a-atlas" aria-label="Atlas de bloqueos nerviosos"><b>Atlas de bloqueos nerviosos</b>
<a href="https://atlas.anesthesiabriefs.com/nerve-block/?blok=paravertebral">Bloqueo paravertebral torácico</a>
<a href="https://atlas.anesthesiabriefs.com/nerve-block/?blok=esp">Bloqueo del plano del erector de la columna</a></nav>
<details class="an04a-okuma"><summary>Distinga la raíz, el ganglio y la rama en el corte</summary>
<p>Desde la médula hacia fuera, siga primero las raicillas y después las dos raíces separadas. [[K5 s. 149]] Si desde el lado donde ve el ganglio vuelve hacia el centro, llega al surco de entrada de las fibras sensitivas. [[K5 s. 149]] Si desde el mismo punto avanza hacia fuera, con la incorporación de la raíz anterior aparece primero el nervio común y después las dos ramas primarias. [[K5 s. 149]] Por eso llamar «posterior» a una estructura no define por sí solo las fibras que transporta. [[K5 s. 149]] La raíz posterior es sensitiva, pero la rama primaria posterior tiene fibras que van tanto a la piel como a los músculos vecinos del dorso. [[K5 s. 149]]</p>
<p>En el nervio típico de la pared torácica distinga dos ramificaciones diferentes. [[K5 s. 149]] La rama primaria anterior, que se separa junto a la columna, da más adelante una rama cutánea al costado de la pared del tronco. [[K5 s. 149]] Las ramas anterior y posterior de esta rama cutánea lateral se originan a un nivel distinto del de las ramas primarias anterior y posterior que nacen junto a la columna. [[K5 s. 149]]</p>
</details>
</section>

<section class="wrap blk ders-sec" id="an04a-oksipital">
<h2>Ramas primarias posteriores y nervios occipitales</h2>
<p class="intro">Las ramas posteriores dan fibras segmentarias a la piel y a los músculos del dorso. [[K5 s. 151]] Sus territorios se inclinan hacia abajo y hacia fuera y se superponen. [[K5 s. 151]] Por eso la sección o el bloqueo de un solo nervio no garantiza anestesia fiable en la banda cutánea correspondiente. [[K5 s. 151]]</p>
<div class="viz"><div class="viz-head"><h3>C1 y C2 en el triángulo suboccipital</h3></div><div data-viz="an04a_oksipital"></div><p class="viz-cap" aria-live="polite"></p></div>
<p>Las ramas posteriores no forman plexos ni llegan a los miembros. [[K5 s. 151]] Salvo C1 y C2, son más pequeñas que la rama anterior del mismo nivel. [[K5 s. 151]] Salvo C1, S4, S5 y Co1, se dividen en ramas medial y lateral dentro de la masa muscular dorsal. [[K5 s. 151]]</p>
<p>Las fibras destinadas a la piel las transporta la rama medial hasta T6 inclusive, y por debajo de T6, la rama lateral. [[K5 s. 151–152]] Las ramas posteriores de C1, C6–C8 y L4–L5 no tienen fibras cutáneas. [[K5 s. 151–152]]</p>
<h3>Examine la nuca plano por plano</h3>
<ul class="ozet">
  <li><b>C1.</b> Esta rama motora, mayor que su rama anterior, no se divide en dos. [[K5 s. 151–153]] Entra en el triángulo suboccipital entre el arco posterior del atlas y la arteria vertebral. [[K5 s. 151–153]] Inerva los músculos que delimitan el triángulo, tanto los oblicuos superior e inferior de la cabeza como el recto posterior mayor de la cabeza; también da ramas al recto posterior menor de la cabeza y al semiespinoso de la cabeza. [[K5 s. 151–153]]</li>
  <li><b>C2.</b> La mayor de las ramas posteriores cervicales sale entre el arco posterior del atlas y la lámina del axis. [[K5 s. 153]] Al rodear el borde inferior del oblicuo inferior de la cabeza le da una rama y después se divide en una rama medial grande y una lateral pequeña. [[K5 s. 153]]</li>
  <li><b>Nervio occipital mayor.</b> La rama medial de C2 perfora el semiespinoso de la cabeza y luego el trapecio, y recibe una fibra fina de la rama medial de C3. [[K5 s. 153]] Asciende medialmente a la arteria occipital hasta el vértice. [[K5 s. 153]] Por delante se superpone con el territorio cutáneo del nervio occipital menor y da una rama muscular al semiespinoso. [[K5 s. 153]]</li>
  <li><b>Cefalea cervicogénica.</b> El nervio occipital mayor participa a veces en el dolor y su infiltración puede dar analgesia. [[K5 s. 153]] El dolor de C2 puede proyectarse al territorio del trigémino. [[K5 s. 153]] El punto de referencia del bloqueo está a un tercio de la distancia entre la protuberancia occipital y la mastoides, justo medial a la arteria occipital. [[K5 s. 153–154]]</li>
  <li><b>C2–C8.</b> La rama lateral de C2 es solo motora y inerva los músculos cervicales posteriores. [[K5 s. 154]] La rama medial de C3, como tercer nervio occipital, va a la piel del occipucio inferior, y su rama lateral, a los músculos cervicales posteriores. [[K5 s. 154]] Las dos ramas de C4–C8 van a estos músculos, y las ramas mediales de C4 y C5 llegan además a la piel que los cubre. [[K5 s. 154]]</li>
  <li><b>Trapecio.</b> Su inervación motora procede principalmente del nervio accesorio, y además recibe pequeñas ramas de las ramas anteriores de C3–C4. [[K5 s. 154]]</li>
</ul>
<h3>De la espalda al cóccix</h3>
<ul class="ozet">
  <li><b>Torácico.</b> Ambas ramas inervan los músculos del dorso. [[K5 s. 154]] Las seis ramas mediales superiores llegan a la piel junto a la apófisis espinosa; las seis laterales inferiores transportan fibras tanto musculares como cutáneas. [[K5 s. 154]]</li>
  <li><b>Nivel del territorio cutáneo.</b> La distancia que desciende la rama cutánea aumenta en sentido caudal. [[K5 s. 154]] T1 llega justo por debajo de su propia vértebra, T10–T11 a la piel lumbar y T12, siguiendo la cresta ilíaca, a la piel glútea superior. [[K5 s. 154]]</li>
  <li><b>Lumbar.</b> Todas las ramas mediales y laterales se distribuyen por los músculos lumbares. [[K5 s. 154]] Las tres primeras ramas laterales se extienden hasta la piel sobre la espina ilíaca posterosuperior y la región glútea vecina. [[K5 s. 154]]</li>
  <li><b>Sacro.</b> S1–S4 salen por los agujeros sacros posteriores. [[K5 s. 154]] S5 se separa después de salir el nervio principal entre los cuernos sacro y coccígeo. [[K5 s. 154]] Todas estas ramas, que disminuyen de tamaño hacia abajo, inervan el erector de la columna. [[K5 s. 154]] Solo las tres superiores dan una rama lateral a la piel del sacro. [[K5 s. 154]]</li>
  <li><b>Coccígeo.</b> La pequeña Co1 llega a la piel sobre el cóccix sin ramificarse. [[K5 s. 154]]</li>
</ul>
<details class="an04a-okuma"><summary>Vuelva de la piel del occipucio a la raíz</summary>
<p>Seguido hacia atrás desde la piel próxima al vértice, el nervio occipital mayor atraviesa primero el trapecio y después la capa del semiespinoso de la cabeza y llega a la rama posterior de C2. [[K5 s. 153]] El nervio occipital menor, seguido desde la piel justo posterior y superior a la mastoides, vuelve a la rama anterior de C2 a lo largo del borde posterior del esternocleidomastoideo. [[K5 s. 153]] [[K5 s. 157]] A la piel del occipucio inferior llega el tercer nervio occipital, procedente de la rama medial de la rama posterior de C3. [[K5 s. 154]]</p>
<p>Al aplicar el mismo planteamiento a la espalda, no suponga que el nivel del punto de la piel es el nivel de la vértebra. [[K5 s. 154]] Para la piel glútea superior, por ejemplo, tenga en cuenta tanto las ramas de T12 que siguen la cresta ilíaca como las ramas laterales de las tres ramas posteriores lumbares superiores. [[K5 s. 154]]</p>
</details>
</section>

<section class="wrap blk ders-sec" id="an04a-ansa">
<h2>Asas del plexo cervical y ramas musculares</h2>
<p class="intro">Las ramas primarias anteriores llevan fibras motoras y sensitivas a los miembros y a las partes anterolaterales del cuello, el tórax y el abdomen. [[K5 s. 154–155]] En el tronco intervienen sobre todo las ramas torácicas segmentarias, y en el cuello y los miembros, los plexos cervical, braquial, lumbar y sacro. [[K5 s. 154–155]]</p>
<div class="viz"><div class="viz-head"><h3>Asa cervical sobre la vaina carotídea</h3></div><div data-viz="an04a_ansa"></div><p class="viz-cap" aria-live="polite"></p></div>
<p>Las ramas anteriores de C1–C4 forman tres asas profundas al esternocleidomastoideo, sobre el escaleno medio y el elevador de la escápula. [[K5 s. 156]] Los pares vecinos son C1–C2, C2–C3 y C3–C4. [[K5 s. 156]] Con frecuencia la cuarta asa se conecta con el plexo braquial. [[K5 s. 156]] El plexo cervical lleva fibras a los músculos y la piel del cuello y al diafragma. [[K5 s. 156]]</p>
<ul class="ozet">
  <li><b>Trayecto de C1.</b> La rama anterior, totalmente motora, pasa entre el arco posterior y la arteria vertebral, en el surco situado tras la faceta articular superior del atlas. [[K5 s. 156]] Al girar hacia delante por fuera de la masa lateral queda medial a la arteria, que sale del agujero transverso. [[K5 s. 156]]</li>
  <li><b>Primera asa.</b> C1 da pequeñas ramas a los músculos recto lateral de la cabeza, recto anterior de la cabeza y largo de la cabeza. [[K5 s. 156]] Después gira hacia abajo y se une a la rama ascendente de C2 por delante de la apófisis transversa del atlas. [[K5 s. 156]] La mayoría de las fibras del asa pasan hacia delante a la altura del atlas y se unen al nervio hipogloso. [[K5 s. 156]]</li>
  <li><b>Fibras transportadas con el XII.</b> Las fibras de C1 van a los músculos geniohioideo y tirohioideo. [[K5 s. 156–157]] La rama descendente del hipogloso da una rama al vientre anterior del omohioideo. [[K5 s. 156–157]] Su unión con la rama cervical descendente de C2–C3 forma el asa cervical sobre la vaina carotídea. [[K5 s. 156–157]] El asa envía fibras a los músculos esternohioideo y esternotiroideo y al vientre posterior del omohioideo. [[K5 s. 156–157]]</li>
  <li><b>C2 y las raíces inferiores.</b> La rama anterior de C2 sale por detrás de la apófisis articular superior del axis, avanza lateral a la arteria vertebral y se divide en ramas ascendentes hacia C1 y descendentes hacia C3. [[K5 s. 157]] Las demás ramas anteriores cervicales salen por el agujero por delante de la columna articular y lateral a la arteria vertebral. [[K5 s. 157]] Cada raíz recibe un ramo comunicante gris del ganglio cervical superior. [[K5 s. 157]]</li>
  <li><b>Cuatro grupos de ramas.</b> Los ramos comunicantes llegan al XII, al vago y a la cadena simpática cervical. [[K5 s. 157]] Las ramas superficiales van a la piel, las profundas a los músculos y el nervio frénico al diafragma. [[K5 s. 157]] En anestesia son especialmente importantes las ramas superficiales y el nervio frénico. [[K5 s. 157]]</li>
  <li><b>Ramas musculares profundas.</b> Los músculos rectos de la cabeza, el largo de la cabeza y el largo del cuello reciben fibras de estas ramas. [[K5 s. 159]] El plexo participa en la inervación del escaleno medio, pero los escalenos reciben su inervación principalmente de las raíces del plexo braquial. [[K5 s. 159]] El elevador de la escápula recibe fibras de C3–C4. [[K5 s. 159]] El esternocleidomastoideo (C2–C3) y el trapecio (C3–C4) reciben ramas del plexo además de las que proceden del nervio accesorio espinal, su principal fuente de inervación motora. [[K5 s. 159]]</li>
</ul>
<details class="an04a-okuma"><summary>Siga una rama muscular hasta su origen</summary>
<p>Que las fibras que llegan al tirohioideo viajen con el XII en el cuello no cambia su origen segmentario: proceden de C1. [[K5 s. 156–157]] Cuando se pregunte por el omohioideo, determine primero de qué vientre se trata. [[K5 s. 157]] La rama del vientre anterior sale de la rama descendente del hipogloso, mientras que las fibras del vientre posterior salen del asa cervical. [[K5 s. 157]] Para dibujar esta distinción, coloque un asa sobre la vaina carotídea y siga por separado el brazo superior, que llega con C1, y el brazo cervical descendente, que llega con C2–C3. [[K5 s. 156–157]]</p>
<p>Distinga también la posición de las tres asas radiculares del plexo y la del asa cervical. [[K5 s. 156–157]] Las asas radiculares están bajo el esternocleidomastoideo, sobre el escaleno medio y el elevador de la escápula. [[K5 s. 156]] El asa cervical, en cambio, es la que reparte fibras a los músculos infrahioideos y es vecina de la vaina carotídea. [[K5 s. 157]]</p>
</details>
</section>

<section class="wrap blk ders-sec" id="an04a-deri">
<h2>Territorios cutáneos del plexo cervical superficial</h2>
<p class="intro">Los nervios occipital menor y auricular mayor ascienden, el cutáneo anterior del cuello se dirige hacia delante y las ramas supraclaviculares descienden. [[K5 s. 157]] C1 no tiene rama cutánea. [[K5 s. 157]]</p>
<div class="viz"><div class="viz-head"><h3>Cuatro ramas cutáneas, de la oreja al hombro</h3></div><div data-viz="an04a_deri"></div><p class="viz-cap" aria-live="polite"></p></div>
<ul class="ozet">
  <li><b>Occipital menor (C2).</b> Rodea el nervio accesorio espinal, asciende por el borde posterior del esternocleidomastoideo y perfora la fascia profunda en la parte superior del triángulo posterior. [[K5 s. 157]] La rama auricular va al tercio superior de la cara medial de la oreja, la rama mastoidea a la piel de la mastoides y la rama occipital a la región occipital justo por encima y por detrás de la mastoides. [[K5 s. 157]]</li>
  <li><b>Auricular mayor (C2–C3).</b> Es la rama cutánea más grande. [[K5 s. 157–158]] Rodea el borde posterior del músculo en su punto medio, se dirige sobre él hacia el ángulo de la mandíbula y allí da tres ramas terminales. [[K5 s. 157–158]] La rama auricular inerva los dos tercios inferiores de la cara medial de la oreja y la cara lateral del lóbulo. [[K5 s. 157–158]] La rama mastoidea va a la piel de la mastoides y la facial a la piel sobre el masetero y la parótida. [[K5 s. 157–158]]</li>
  <li><b>Cutáneo anterior del cuello (C2–C3).</b> Sale justo por debajo del auricular mayor. [[K5 s. 157–158]] Avanza horizontalmente sobre el esternocleidomastoideo y pasa profundo a la vena yugular externa (a veces superficial). [[K5 s. 157–158]] Perfora la fascia profunda en el borde anterior del músculo y se distribuye por toda la piel de la cara anterior del cuello. [[K5 s. 157–158]]</li>
  <li><b>Supraclaviculares (C3–C4).</b> El tronco común sale por detrás del músculo, justo por debajo de las otras ramas cutáneas. [[K5 s. 157–159]] Sus ramas medial, intermedia y lateral perforan la fascia profunda por encima de la clavícula y pasan sobre el hueso. [[K5 s. 157–159]] Llegan a la piel del esternón superior, de la pared torácica superior (hasta la 3.ª costilla) y de la parte superior del deltoides. [[K5 s. 157–159]]</li>
</ul>
<p>Las ramas supraclaviculares pueden rodar bajo el dedo en el borde anterior de la clavícula. [[K5 s. 159]] Que con frecuencia resulten afectadas en el abordaje interescalénico puede explicarse por la difusión craneal del anestésico local en la región paravertebral. [[K5 s. 159]]</p>
<details class="an04a-okuma"><summary>Encuentre la rama a partir de la piel de la oreja y del hombro</summary>
<p>En la cara medial del pabellón auricular, valore primero la altura. [[K5 s. 157–158]] El área del tercio superior remite al nervio occipital menor y la de los dos tercios inferiores, al auricular mayor. [[K5 s. 157–158]] Si se pregunta a la vez por la cara lateral del lóbulo y la piel sobre la parótida junto al ángulo de la mandíbula, cada zona recibe una rama terminal distinta del nervio auricular mayor. [[K5 s. 158]]</p>
<p>Al interpretar un cambio de sensibilidad sobre el hombro, piense por separado de qué plexo sale el nervio y adónde se ha difundido el anestésico local. [[K5 s. 159]] A la piel que cubre la parte superior del deltoides llegan las ramas descendentes del plexo cervical. [[K5 s. 158–159]] Que este territorio también resulte afectado en una técnica interescalénica se explica por la probable difusión craneal y no por el origen de las ramas supraclaviculares. [[K5 s. 159]]</p>
</details>
</section>

<section class="wrap blk ders-sec" id="an04a-blok">
<h2>Superficie y profundidad en el bloqueo cervical</h2>
<p class="intro">En operaciones del triángulo anterior, como la endarterectomía carotídea, pueden combinarse los bloqueos superficial y profundo del plexo. [[K5 s. 159]] El territorio esperado es el occipucio, el cuello, el hombro y la región pectoral superior. [[K5 s. 159]]</p>
<div class="viz"><div class="viz-head"><h3>Referencias entre la mastoides y la clavícula</h3></div><div data-viz="an04a_blok"></div><p class="viz-cap" aria-live="polite"></p></div>
<ul class="ozet">
  <li><b>Objetivo superficial.</b> En el punto medio del borde posterior del esternocleidomastoideo se agrupan las ramas superficiales. [[K5 s. 159]] El libro indica que 5–10 mL de anestésico local en este punto suelen dar analgesia en la piel del triángulo anterior. [[K5 s. 159]]</li>
  <li><b>Objetivo profundo.</b> Con el paciente en decúbito supino y la cabeza girada al lado contrario, se determinan la punta de la mastoides y la apófisis transversa de C6, a la altura del cricoides. [[K5 s. 159–160]] C6 es la más prominente de las apófisis transversas cervicales. [[K5 s. 159–160]] Las raíces C2–C4 quedan bajo la línea que une ambas referencias. [[K5 s. 159–160]]</li>
  <li><b>Tres niveles.</b> La apófisis transversa de C2 está 1,5–2,0 cm distal a la punta de la mastoides. [[K5 s. 159–160]] C4 queda aproximadamente a medio camino entre la mastoides y la clavícula. [[K5 s. 159–160]] Para C3 se toma el punto medio entre C2 y C4. [[K5 s. 159–160]]</li>
  <li><b>Relación entre la punta de la aguja y el hueso.</b> Según el libro, tras la infiltración subcutánea, la aguja introducida perpendicularmente suele tocar la apófisis transversa de C2 a 1–2 cm. [[K5 s. 159]] Tras el contacto óseo, se retira la aguja 1 mm y se aspira para descartar una posición intravascular o subaracnoidea. [[K5 s. 159]] En C2 se administran 3–5 mL, y el procedimiento se repite en C3 y C4. [[K5 s. 159]]</li>
  <li><b>Nervios vecinos.</b> El bloqueo frénico es frecuente y el libro recomienda evitar el bloqueo profundo bilateral. [[K5 s. 159]] El bloqueo simpático cervical puede causar síndrome de Horner y a veces también se afecta el vago. [[K5 s. 159]]</li>
</ul>
<details class="an04a-okuma"><summary>Muestre dos objetivos distintos en el mismo cuello</summary>
<p>Si se pregunta por el bloqueo superficial, lleve la mano al punto medio del borde posterior del músculo, donde las ramas cutáneas están próximas entre sí. [[K5 s. 157–159]] Si se pregunta por el bloqueo profundo, determine primero la línea entre las dos referencias de superficie y luego señale el nivel de las tres apófisis transversas. [[K5 s. 159–160]] La mastoides es a la vez el extremo superior de la línea y el punto que sirve para estimar la distancia a C2. [[K5 s. 159–160]] Para C4 la referencia inferior es la clavícula. [[K5 s. 159–160]]</p>
<p>Al valorar el territorio del bloqueo, explique la analgesia de la piel anterior del cuello como parte del área sensitiva esperada, y la alteración del movimiento diafragmático como afectación del nervio frénico vecino. [[K5 s. 159]] La afectación de la cadena simpática o del vago indica también otras estructuras nerviosas a las que puede llegar la técnica profunda en la misma región. [[K5 s. 159]]</p>
</details>
</section>

<section class="wrap blk ders-sec" id="an04a-stellat">
<h2>Ganglio estrellado y síndrome de Horner</h2>
<p class="intro">El ganglio cervical inferior se fusiona con el primer ganglio torácico en aproximadamente el 80% de los casos. [[K5 s. 161]] El nombre de ganglio estrellado puede usarse para ambos aunque permanezcan separados. [[K5 s. 161]]</p>
<div class="viz"><div class="viz-head"><h3>Cadena simpática en la raíz del cuello</h3></div><div data-viz="an04a_stellat"></div><p class="viz-cap" aria-live="polite"></p></div>
<ul class="ozet">
  <li><b>Ganglio cervical inferior.</b> Está a la altura del disco C7–T1, por delante de la rama anterior de C8 y por detrás de los vasos vertebrales. [[K5 s. 161]] Si la arteria subclavia hace un arco alto, el ganglio queda justo detrás de su borde superior. [[K5 s. 161]]</li>
  <li><b>Primer ganglio torácico.</b> Se apoya en el cuello de la primera costilla, por detrás de la pleura. [[K5 s. 161]] El ganglio cervical inferior se conecta con el ganglio cervical medio tanto por la cadena simpática como por el asa subclavia, que rodea el borde inferior de la arteria subclavia y asciende. [[K5 s. 161]]</li>
  <li><b>Vía hacia la cabeza y el cuello.</b> Las fibras preganglionares de T1–T2 ascienden por la cadena y hacen sinapsis sobre todo en el ganglio cervical superior. [[K5 s. 161]]</li>
  <li><b>Vía hacia el miembro superior.</b> Las fibras de T2–T7 hacen sinapsis principalmente en los ganglios de T1–T2 y en los ganglios cervicales inferior y medio. [[K5 s. 161]] Los ramos comunicantes grises llevan las fibras a las raíces del plexo braquial. [[K5 s. 161]]</li>
</ul>
<details class="an04a-okuma"><summary>Distinga las fibras simpáticas de la cabeza y del brazo</summary>
<p>Como el segmento espinal y el ganglio simpático pueden nombrarse con las mismas palabras, indique primero el segmento del que sale la fibra y luego el ganglio en el que hace sinapsis. [[K5 s. 161]] En la vía hacia la cabeza y el cuello, las fibras que salen de T1 y T2 ascienden y llegan sobre todo al ganglio cervical superior. [[K5 s. 161]] En la vía hacia el brazo, en cambio, la entrada procede de los segmentos T2–T7 y las sinapsis se producen en los ganglios torácicos superiores o en los cervicales inferior y medio. [[K5 s. 161]] A continuación la conexión con el plexo braquial se establece por los ramos grises. [[K5 s. 161]]</p>
<p>Aplique estas dos vías a la simpatectomía dorsal superior. [[K5 s. 162]] Si se pueden preservar el ramo comunicante blanco de T1 y el ganglio estrellado, se conserva la vía principal hacia la cabeza y el cuello. [[K5 s. 162]] Para las fibras destinadas al brazo, en cambio, debe buscarse además, fuera de la cadena, la rama de Kuntz que va del ganglio T2 al primer nervio torácico. [[K5 s. 162]]</p>
</details>
</section>

<section class="wrap blk ders-sec" id="an04a-horner">
<h2>Bloqueo simpático y signos de Horner</h2>
<p class="intro">En la infiltración del plexo braquial, la solución puede difundirse a la cadena cervical inferior vecina y al ganglio estrellado. [[K5 s. 161]] El bloqueo simpático de la cabeza y el cuello es frecuente. [[K5 s. 161]]</p>
<div class="viz"><div class="viz-head"><h3>Compare las dos pupilas en la misma cara</h3></div><div data-viz="an04a_horner"></div><p class="viz-cap" aria-live="polite"></p></div>
<ul class="ozet">
  <li><b>Signos de Horner.</b> La parálisis del dilatador de la pupila produce miosis y la pérdida de la inervación simpática del músculo elevador del párpado superior, ptosis. [[K5 s. 161–162]] En el mismo lado de la cara aparecen vasodilatación y anhidrosis. [[K5 s. 161–162]] La vasodilatación también provoca congestión nasal del mismo lado. [[K5 s. 161–162]] Es dudoso que se produzca un verdadero enoftalmos. [[K5 s. 161–162]]</li>
  <li><b>Simpatectomía dorsal superior.</b> Se corta la cadena justo por debajo del ganglio T3 y se separan las conexiones mediante disección hacia arriba a lo largo de la cadena. [[K5 s. 162]] Se preservan el ganglio estrellado y el ramo comunicante blanco de T1. [[K5 s. 162]] Así se interrumpe la conducción preganglionar T2–T7 del brazo, se conserva la inervación principal de la cabeza y el cuello por T1 y se evita el síndrome de Horner. [[K5 s. 162]] La toracoscopia permite ver la cadena superior y tratar ambos lados en la misma sesión. [[K5 s. 162]]</li>
  <li><b>Nervio de Kuntz.</b> Algunas fibras del brazo pueden salir de la cadena por debajo del ganglio T1 y llegar directamente al plexo braquial. [[K5 s. 162]] La rama de Kuntz, bastante constante, que va del ganglio T2 al primer nervio torácico, debe localizarse y seccionarse para una simpatectomía completa. [[K5 s. 162]]</li>
</ul>
<h3>¿Por qué es importante C6 en el bloqueo del ganglio estrellado?</h3>
<ul class="ozet">
  <li><b>Indicaciones.</b> El libro cita la angina refractaria, el síndrome de dolor regional complejo del brazo, el dolor fantasma, la neuralgia postherpética y el síndrome hombro-mano. [[K5 s. 162]] También pueden beneficiarse los pacientes con insuficiencia circulatoria aguda o crónica del brazo por congelación, síndrome de Raynaud, traumatismo, embolia, esclerodermia o enfermedad obliterante. [[K5 s. 162]]</li>
  <li><b>Posición y referencia de superficie.</b> El paciente está en decúbito supino, con el cuello en extensión y la boca ligeramente abierta para relajar los músculos del cuello. [[K5 s. 162–163]] Se le pide que no hable ni mueva el cuello. [[K5 s. 162–163]] A la altura del cricoides se busca la apófisis transversa de C6 (tubérculo de Chassaignac). [[K5 s. 162–163]] Para la palpación puede ser necesario desplazar lateralmente la carótida y el esternocleidomastoideo. [[K5 s. 162–163]]</li>
  <li><b>Contacto óseo en C6.</b> En la descripción del libro se hace un habón de anestésico local en la piel y la aguja, dirigida perpendicularmente hacia atrás, toca la apófisis transversa de C6. [[K5 s. 162]] Según la constitución, la profundidad puede llegar a 3 cm. [[K5 s. 162]] Tras el contacto óseo, se retira la aguja 1–2 mm y su bisel se orienta en sentido caudal. [[K5 s. 162]]</li>
  <li><b>Valoración de la posición.</b> En caso de obesidad, cuello muy corto o anatomía alterada, el libro recomienda el intensificador de imágenes. [[K5 s. 162]] La fluoroscopia, la ecografía o la TC pueden mostrar la posición de la aguja. [[K5 s. 162]] Que un ayudante aspire e inyecte a la orden permite al operador mantener la aguja inmóvil. [[K5 s. 162]]</li>
  <li><b>Patrón del contraste.</b> Fuera del vaso se espera difusión cefálica y caudal del contraste. [[K5 s. 162–163]] Dentro del vaso desaparece rápidamente, y en el músculo no se extiende de forma notable. [[K5 s. 162–163]] Además se aspira para descartar una posición intravascular o subaracnoidea. [[K5 s. 162–163]]</li>
  <li><b>Límite de la dosis de prueba.</b> El libro describe una dosis de prueba de 0,5 mL, pero cuestiona su utilidad porque dentro de la arteria vertebral incluso esa cantidad puede provocar convulsiones. [[K5 s. 163]] El paciente indica con un parpadeo o moviendo un dedo que no nota efectos indeseados. [[K5 s. 163]]</li>
  <li><b>Inyección y respuesta clínica.</b> La fuente menciona 2–3 mL de anestésico local con adrenalina para valorar la colocación intravenosa. [[K5 s. 163]] Describe la administración del volumen restante (hasta 10–15 mL) en fracciones, con aspiración repetida y comunicación visual continua. [[K5 s. 163]] Interpreta la aparición de signos de Horner en el mismo lado como indicio de una colocación adecuada. [[K5 s. 163]]</li>
</ul>
<details class="an04a-okuma"><summary>Relacione la referencia ósea, la difusión y el signo</summary>
<p>La pregunta sobre el bloqueo del ganglio estrellado abarca tres aspectos anatómicos distintos. [[K5 s. 161–163]] La referencia ósea que se palpa es la apófisis transversa de C6, mientras que el ganglio cervical inferior está a la altura del disco C7–T1. [[K5 s. 161–162]] La imagen de contraste esperada es una difusión desde el punto de inyección tanto hacia la cabeza como hacia los pies. [[K5 s. 162–163]] Los cambios de la pupila y del párpado, en cambio, no indican la referencia de superficie de la inyección sino el lado en que se ha interrumpido la conducción simpática. [[K5 s. 161–163]]</p>
<p>En la imagen, compare las dos pupilas con la misma luz y mire después el párpado superior del lado de la pupila pequeña. También cabe esperar pérdida de sudoración en la cara y congestión nasal del mismo lado. [[K5 s. 162]] Si el ojo parece hundido, no dé por hecho que exista enoftalmos verdadero. [[K5 s. 162]]</p>
</details>
</section>

<section class="wrap blk ders-sec" id="an04a-frenik">
<h2>Siga el nervio frénico del cuello al diafragma</h2>
<p class="intro">La raíz principal del nervio frénico es C4, con la participación de C3 y C5. [[K5 s. 164]] Salvo una aportación clínicamente irrelevante de T11–T12 a los pilares, es el nervio motor del diafragma. [[K5 s. 164]] Transporta fibras propioceptivas procedentes del centro del diafragma y da finas ramas a la pleura y al pericardio. [[K5 s. 164]]</p>
<div class="viz"><div class="viz-head"><h3>Trayectos de los nervios frénicos derecho e izquierdo por el tórax</h3></div><div data-viz="an04a_frenik"></div><p class="viz-cap" aria-live="polite"></p></div>
<ul class="ozet">
  <li><b>Cuello.</b> Las tres raíces se unen en el borde lateral del escaleno anterior. [[K5 s. 164]] Mientras desciende y se dirige hacia dentro por la cara anterior del músculo, el nervio puede distinguirse bajo la fascia prevertebral. [[K5 s. 164]] Por delante están la vena yugular interna y el esternocleidomastoideo. [[K5 s. 164]] El vientre inferior del omohioideo y los vasos cervicales transversos y supraescapulares cruzan el nervio. [[K5 s. 164]] A la izquierda, el conducto torácico también pasa por encima. [[K5 s. 164]]</li>
  <li><b>Entrada en el tórax.</b> El nervio pasa sobre la primera porción de la arteria subclavia y por detrás de la vena subclavia. [[K5 s. 165]] Cruza por detrás la arteria torácica interna, de lateral a medial. [[K5 s. 165]] La rama pericardiofrénica de esta arteria acompaña al nervio durante su trayecto intratorácico. [[K5 s. 165]]</li>
  <li><b>Derecho.</b> Siga el nervio a lo largo de las grandes venas. [[K5 s. 165]] Desciende lateral a la vena braquiocefálica derecha, a la vena cava superior, a la aurícula derecha, de la que lo separa el pericardio, y a la porción intratorácica de la vena cava inferior. [[K5 s. 165]] Lateralmente se relaciona con la pleura mediastínica. [[K5 s. 165]]</li>
  <li><b>Izquierdo.</b> El trayecto, más largo y oblicuo, empieza entre las arterias subclavia izquierda y carótida común izquierda. [[K5 s. 165]] El nervio cruza el cayado aórtico por delante del vago. [[K5 s. 165]] Desciende por delante de la raíz del pulmón y avanza sobre el pericardio que cubre el ventrículo izquierdo. [[K5 s. 165]] Lateral a él está la pleura mediastínica. [[K5 s. 165]]</li>
  <li><b>Entrada en el diafragma.</b> El nervio frénico derecho perfora el centro tendinoso justo lateral al orificio de la vena cava inferior. [[K5 s. 165]] Algunas fibras pueden acompañar a la vena y pasar por el mismo orificio. [[K5 s. 165]] El nervio izquierdo perfora el diafragma 1 cm lateral a la inserción del pericardio fibroso. [[K5 s. 165]] Ambos inervan el músculo por su cara abdominal. [[K5 s. 165]]</li>
  <li><b>Frénico accesorio.</b> La aportación de C5 a veces sale como un nervio independiente directamente de C5 y cruza el escaleno anterior, o se separa del nervio del subclavio. [[K5 s. 165]] En el segundo caso, una fina rama pasa por delante de la vena subclavia, a veces por detrás, y se une al tronco frénico principal detrás del cartílago de la primera costilla. [[K5 s. 165]]</li>
</ul>
<details class="an04a-okuma"><summary>Explique el trayecto en tres etapas en el examen oral</summary>
<p>La primera etapa es el borde lateral del escaleno anterior, donde las raíces que se unen giran como un solo nervio hacia abajo y hacia dentro por delante del músculo. [[K5 s. 164]] La segunda etapa es la entrada en el tórax: el nervio pasa por detrás de la vena subclavia y se cruza con la arteria torácica interna. [[K5 s. 165]] En la tercera etapa describa por separado los trayectos derecho e izquierdo. [[K5 s. 165]] A la derecha, pase de la vena cava superior al lado de la aurícula derecha y de ahí al lateral del orificio de la vena cava inferior. [[K5 s. 165]] A la izquierda, avance desde el cayado aórtico hasta la cara anterior de la raíz del pulmón y de ahí al pericardio sobre el ventrículo izquierdo. [[K5 s. 165]]</p>
<p>Por último, indique por qué cara recibe el diafragma las fibras motoras y qué sensibilidad se transporta desde el centro. [[K5 s. 164–165]] Una vez que los nervios han perforado el diafragma, se distribuyen por la cara abdominal, y las fibras propioceptivas que llegan desde el centro siguen viajando por el nervio frénico. [[K5 s. 164–165]]</p>
</details>
</section>

<section class="wrap blk ders-sec" id="an04a-p1"><h2>Part I · Verdadero/falso múltiple</h2>
<p>Evalúe cada afirmación de forma independiente.</p>
<div class="viz"><div data-viz="mtf" data-q="an04a-1"></div></div>
<div class="viz"><div data-viz="mtf" data-q="an04a-2"></div></div>
<div class="viz"><div data-viz="mtf" data-q="an04a-3"></div></div>
</section>
<section class="wrap blk ders-sec" id="an04a-p2"><h2>Part II · SOE 1 · Anatomía aplicada</h2>
<div class="card soe-soru"><b>Pregunta inicial</b><p>Se planifica un bloqueo del plexo cervical para una endarterectomía carotídea. Señale en el cuello los objetivos superficial y profundo. ¿Por qué relaciones anatómicas pueden resultar afectados el movimiento del diafragma y la pupila?</p></div>
<h3>Esquema de respuesta</h3><ol class="iskelet">
<li>Para la analgesia cutánea del triángulo anterior, señale las ramas superficiales que salen del punto medio del borde posterior del esternocleidomastoideo. [[K5 s. 158–159]]</li>
<li>Localice la punta de la mastoides y la apófisis de C6 a la altura del cricoides. [[K5 s. 159–160]] C2 está 1,5–2,0 cm distal a la mastoides, C4 a medio camino entre la mastoides y la clavícula, y C3 en el punto medio entre C2 y C4. [[K5 s. 159–160]]</li>
<li>El nervio frénico, cuya raíz principal es C4, discurre sobre el escaleno anterior y mueve el diafragma. [[K5 s. 164]] Que resulte afectado con frecuencia en el bloqueo profundo es la razón para evitar la técnica bilateral. [[K5 s. 159]]</li>
<li>El bloqueo simpático puede producir miosis ipsilateral al interrumpir la transmisión de impulsos al músculo dilatador de la pupila. [[K5 s. 159]] [[K5 s. 161–162]]</li></ol>
<p class="note"><b>Dibuje.</b> Coloque el esternocleidomastoideo entre la mastoides y la clavícula. Marque la salida de las ramas superficiales, los objetivos profundos C2–C4 y el nervio frénico sobre el escaleno anterior. [[K5 s. 157–160]] [[K5 s. 164]]</p>
<h3>Posibles preguntas adicionales</h3><ul><li>¿Qué nervios se reparten las áreas superior e inferior de la cara medial del pabellón auricular?</li><li>¿Cómo se distinguen los niveles del ganglio estrellado y del tubérculo de Chassaignac?</li><li>¿Dónde entran en el diafragma los nervios frénicos derecho e izquierdo?</li></ul></section>
<section class="wrap blk ders-sec" id="an04a-ozet"><h2>Resumen</h2><ul class="ozet">
<li>El ganglio sensitivo está en la raíz posterior, y el nervio se divide en sus ramas primarias tras la unión de las dos raíces. [[K5 s. 149]]</li>
<li>El nervio occipital mayor procede de la rama posterior de C2 y el occipital menor, de la rama anterior de C2. [[K5 s. 153]]</li>
<li>Localice las ramas superficiales del cuello por el borde posterior del esternocleidomastoideo y las raíces profundas del plexo por las apófisis transversas de C2–C4. [[K5 s. 157–160]]</li>
<li>El ganglio cervical inferior está a la altura del disco C7–T1, y la referencia ósea que se usa para el bloqueo está en C6. [[K5 s. 161–162]]</li>
<li>El nervio frénico está en el cuello por delante del escaleno anterior y en el tórax junto al pericardio y la pleura mediastínica. [[K5 s. 164–165]]</li></ul>
<div data-viz="tamam" data-modul="anatomi" data-bolum="04a"></div>
<nav class="ders-gec" aria-label="Entre lecciones"><a href="#/dersler/anatomi/03c">← Meninges espinales, LCR y médula espinal</a><a href="#/dersler/anatomi/04b">Siguiente: Plexo braquial: formación, relaciones y abordajes de bloqueo →</a></nav>
</section>`
  };
})();
