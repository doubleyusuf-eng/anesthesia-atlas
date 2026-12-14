VERI.sorular = VERI.sorular || {};
VERI.sorular['an01b-1'] = {
  no: 1, kok: 'Partes de la faringe y amígdalas', kagit: 'Paper A · Anatomía', kaynak: '[[K5 s. 15–18]]',
  onermeler: [
    { t: 'La nasofaringe se sitúa por debajo del paladar blando.', d: false, n: 'Se encuentra por encima del paladar blando, por detrás de la cavidad nasal. [[K5 s. 15]]' },
    { t: 'La fosa de Rosenmüller se sitúa por detrás del relieve tubárico.', d: true, n: 'Desde el orificio de la trompa hacia atrás se observa primero el relieve del cartílago y después el receso faríngeo. [[K5 s. 16]]' },
    { t: 'La arteria principal de la amígdala palatina entra por el polo superior.', d: false, n: 'La rama amigdalina de la arteria facial llega al polo inferior con dos venas acompañantes. [[K5 s. 17]]' },
    { t: 'La vena paraamigdalina discurre por la cara externa de la cápsula.', d: true, n: 'La vena que desciende desde el paladar blando por esta cara puede sangrar tras la amigdalectomía. [[K5 s. 18]]' },
    { t: 'Las adenoides tienen una cápsula fibrosa bien definida.', d: false, n: 'Las adenoides se apoyan sobre el constrictor superior sin una cápsula bien definida. [[K5 s. 16]]' },
  ],
};
VERI.sorular['an01b-2'] = {
  no: 2, kok: 'Laringofaringe y pared faríngea', kagit: 'Paper A · Anatomía', kaynak: '[[K5 s. 18–20]]',
  onermeler: [
    { t: 'La laringofaringe termina en el borde inferior del cricoides.', d: true, n: 'Este borde marca la transición al esófago a nivel de C6. [[K5 s. 15]] [[K5 s. 18]]' },
    { t: 'En la submucosa de la fosa piriforme se encuentra la rama externa del nervio laríngeo superior.', d: false, n: 'La rama interna discurre en profundidad bajo la mucosa de la fosa. [[K5 s. 18]]' },
    { t: 'Las fibras del cricofaríngeo tienen un trayecto transversal.', d: true, n: 'Esta porción del constrictor inferior, que nace del cricoides, actúa como esfínter. [[K5 s. 20]]' },
    { t: 'La dehiscencia de Killian se sitúa entre los constrictores superior y medio.', d: false, n: 'El divertículo protruye por el punto débil donde se unen las dos porciones del constrictor inferior. [[K5 s. 20]]' },
    { t: 'El constrictor inferior recibe ramas finas del nervio laríngeo recurrente.', d: true, n: 'Además del plexo, llegan ramas finas del nervio laríngeo recurrente y de la rama externa del nervio laríngeo superior. [[K5 s. 20]]' },
  ],
};
VERI.sorular['an01b-3'] = {
  no: 3, kok: 'Vías aérea y digestiva durante la deglución', kagit: 'Paper A · Anatomía', kaynak: '[[K5 s. 21–23]]',
  onermeler: [
    { t: 'La epiglotis cubre la entrada de la laringe como una tapa antes de que pase el bolo principal.', d: false, n: 'La epiglotis desvía el bolo hacia ambos lados; el cierre a modo de tapa se produce tras el paso del bolo principal. [[K5 s. 22]]' },
    { t: 'El tensor del velo del paladar abre el orificio de la trompa de Eustaquio durante la deglución.', d: true, n: 'Cuando la trompa se abre, se igualan las presiones a ambos lados de la membrana timpánica. [[K5 s. 21]]' },
    { t: 'Con la laringe elevada y su entrada cerrada, la respiración se inhibe de forma refleja.', d: true, n: 'Esta pausa respiratoria acompaña a la fase en que el bolo atraviesa la faringe. [[K5 s. 22]]' },
    { t: 'El cardias se relaja justo antes de que llegue la onda peristáltica.', d: true, n: 'Mientras la onda esofágica transporta el bolo sólido, el cardias se abre por delante de la onda que se aproxima. [[K5 s. 22]]' },
    { t: 'El manguito de la mascarilla laríngea sella la entrada de la laringe.', d: true, n: 'La mascarilla avanza desde la boca hasta la abertura laríngea y allí se infla el manguito. [[K5 s. 23–24]]' },
  ],
};

(() => {
  const nav = [['bolgeler','Regiones'],['tonsil','Amígdala palatina'],['piriform','Fosa piriforme'],['duvar','Pared y músculos'],['yutma','Deglución'],['hava','Vía aérea en anestesia'],['p1','Part I'],['p2','Part II'],['ozet','Resumen']];
  SAYFALAR['dersler/anatomi/01b'] = {
    grup: 'dersler', eyebrow: 'Anatomía · Capítulo 1 · Lección 01b', baslik: 'Faringe y deglución',
    lede: 'La faringe es un conducto común para el aire y los alimentos. [[K5 s. 15]] Durante la deglución se cierran tres aberturas y el bolo pasa al esófago por ambos lados de la entrada de la laringe. [[K5 s. 21–22]]',
    html: `
<nav class="wrap ders-nav" aria-label="En esta lección">${nav.map(([id, ad], i) => `<button type="button" data-scroll="an01b-${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>
<section class="wrap blk ders-sec" id="an01b-bolgeler"><h2>Tres regiones desde la nariz hasta el esófago</h2>
<p class="intro">Puede reconocer cada parte de este amplio tubo muscular por la cavidad a la que se abre por delante. [[K5 s. 15]]</p>
<div class="viz"><div class="viz-head"><h3>Siga el conducto en el corte sagital</h3></div><div data-viz="an01b_kesit"></div><p class="viz-cap" aria-live="polite"></p></div>
<p>El extremo superior de la faringe se fija a la parte basilar del hueso occipital y el inferior continúa con el esófago a nivel de C6. [[K5 s. 15]] Su pared posterior limita con la fascia prevertebral y las vértebras cervicales. [[K5 s. 15]]</p>
<dl class="an01b-liste"><dt>Nasofaringe</dt><dd>Se encuentra detrás de la nariz, por encima del paladar blando. [[K5 s. 15]] El istmo faríngeo, que se abre a la orofaringe, se cierra durante la deglución. [[K5 s. 15]]</dd>
<dt>Orofaringe</dt><dd>Se extiende desde el paladar blando hasta la punta de la epiglotis; sus estructuras más importantes son las amígdalas. [[K5 s. 16–17]] El istmo orofaríngeo, que permite el paso desde la boca, está limitado a los lados por los arcos palatoglosos, por arriba por el paladar y por abajo por el dorso de la lengua. [[K5 s. 16]]</dd>
<dt>Laringofaringe</dt><dd>Desciende desde la punta de la epiglotis hasta el borde inferior del cartílago cricoides, a nivel de C6. [[K5 s. 18]]</dd></dl>
<p><b>Distinga los dos istmos en el corte.</b> El alimento que va hacia atrás por el dorso de la lengua atraviesa el istmo orofaríngeo al pasar de la boca a la orofaringe. [[K5 s. 16]] [[K5 s. 21]] Si desde ese mismo punto mira por detrás del paladar blando y hacia arriba, encontrará el istmo faríngeo, que conecta la orofaringe con la nasofaringe. [[K5 s. 15]]</p>
<h3>Tres relaciones de la nasofaringe</h3>
<ul class="ozet"><li><b>Pared lateral.</b> El orificio de la trompa faringotimpánica (de Eustaquio) está 1 cm por detrás del cornete nasal inferior y justo por debajo de él. [[K5 s. 15–16]] Hacia atrás se encuentran primero el relieve formado por el cartílago tubárico y después el pequeño receso faríngeo (fosa de Rosenmüller). [[K5 s. 16]]</li>
<li><b>Techo y pared posterior.</b> El tejido linfoide cubierto por epitelio ciliado forma aquí la amígdala faríngea (adenoides). [[K5 s. 16]] Las adenoides, que carecen de una cápsula fibrosa bien definida, se apoyan directamente sobre el constrictor superior. [[K5 s. 16]] Con la atrofia que comienza en la pubertad, casi desaparecen por completo al inicio de la edad adulta. [[K5 s. 16]]</li>
<li><b>Relación posterosuperior.</b> El seno esfenoidal se sitúa entre la nasofaringe y la silla turca, que aloja la hipófisis. [[K5 s. 16]] Esta disposición es la base anatómica del abordaje transnasal de la hipófisis. [[K5 s. 16]]</li></ul></section>

<section class="wrap blk ders-sec" id="an01b-tonsil"><h2>Amígdala palatina y plano de disección quirúrgica</h2>
<p class="intro">Cada amígdala palatina ocupa el triángulo delimitado por sus dos pilares. La base del triángulo se une al dorso de la lengua. [[K5 s. 17]]</p>
<div class="viz"><div class="viz-head"><h3>¿Qué se ve entre el pilar anterior y el posterior?</h3></div><div data-viz="an01b_tonsil"></div><p class="viz-cap" aria-live="polite"></p></div>
<p>En la cara libre hay unas 12–20 criptas y, en la parte superior, una hendidura intraamigdalina. [[K5 s. 17]] La asociación del epitelio plano estratificado con el tejido linfoide permite reconocer la amígdala al microscopio. [[K5 s. 17]] Desde la cara profunda pueden extenderse prolongaciones linfoides hacia el dorso de la lengua, el paladar blando y los pilares. [[K5 s. 17]]</p>
<p>El engrosamiento de la aponeurosis faríngea forma en la cara profunda una cápsula fibrosa densa. [[K5 s. 17]] Gracias al tejido conjuntivo fino y laxo que separa la cápsula del constrictor superior, la amígdala puede extirparse en bloque cuando no hay inflamación. [[K5 s. 17]] Los abscesos periamigdalinos recurrentes adhieren la cápsula al músculo y exigen una disección cortante. [[K5 s. 17]]</p>
<dl class="an01b-liste"><dt>Arterias</dt><dd>La fuente principal es la rama amigdalina de la arteria facial. [[K5 s. 17]] Perfora el constrictor superior junto con dos venas acompañantes y entra por el polo inferior. [[K5 s. 17]] Se añaden pequeñas ramas de las arterias lingual, palatina ascendente, faríngea ascendente y maxilar. [[K5 s. 17–18]]</dd>
<dt>Venas y hemorragia</dt><dd>La sangre drena en las venas acompañantes y en la vena paraamigdalina. [[K5 s. 18]] La vena paraamigdalina desciende desde el paladar blando por fuera de la cápsula, perfora la pared y alcanza el plexo venoso faríngeo. [[K5 s. 18]] Puede ser el origen de una hemorragia venosa que complica el postoperatorio. [[K5 s. 18]] El libro describe la carótida interna a 2,5 cm de la cápsula, fuera de la zona de peligro de la amigdalectomía. [[K5 s. 18]]</dd>
<dt>Linfa</dt><dd>El drenaje se dirige a los ganglios cervicales profundos superiores, en especial al ganglio yugulodigástrico (amigdalino), donde la vena facial común se une a la vena yugular interna. [[K5 s. 18]]</dd>
<dt>Sensibilidad</dt><dd>El nervio glosofaríngeo contribuye desde el plexo faríngeo. [[K5 s. 18]] Las otras dos vías son la rama palatina posterior del nervio maxilar y las ramas finas de la rama lingual del nervio mandibular. [[K5 s. 18]] Por esta distribución, la anestesia por infiltración de la amígdala es más práctica que el bloqueo nervioso. [[K5 s. 18]]</dd></dl>
<details class="an01b-okuma"><summary>¿Cómo describiría el lecho amigdalino en un corte horizontal?</summary>
<p>De la luz hacia fuera, señale primero la cara libre de la amígdala y su tejido linfoide, y después la cápsula, el tejido conjuntivo laxo y el constrictor superior. [[K5 s. 17]] Los pilares anterior y posterior son las referencias de este corte del lado de la boca. [[K5 s. 17]]</p>
<p>Al seguir los vasos, distinga la arteria facial y su rama amigdalina, las arterias palatina ascendente y faríngea ascendente, y las carótidas externa e interna. [[K5 s. 17]] Una vez identificada la rama amigdalina que llega al polo inferior atravesando el músculo, siga el trayecto de la vena paraamigdalina que desciende por fuera de la cápsula. [[K5 s. 17–18]]</p></details>
<p><b>Anillo de Waldeyer.</b> Las amígdalas palatinas y la amígdala faríngea, junto con los acúmulos linfoides de la base de la lengua y alrededor del orificio de la trompa de Eustaquio, rodean la entrada de la faringe de forma casi continua. [[K5 s. 18]]</p></section>

<section class="wrap blk ders-sec" id="an01b-piriform"><h2>Fosas piriformes a ambos lados de la entrada de la laringe</h2>
<p class="intro">El abombamiento posterior de la laringe en la línea media deja una concavidad a cada lado en la laringofaringe. [[K5 s. 18]]</p>
<div class="viz"><div class="viz-head"><h3>Entrada de la laringe y vías laterales vistas desde atrás</h3></div><div data-viz="an01b_piriform"></div><p class="viz-cap" aria-live="polite"></p></div>
<p>Siga de arriba abajo las relaciones anteriores de la laringofaringe. Primero está la entrada de la laringe, limitada por los pliegues ariepiglóticos, después las caras posteriores de los aritenoides y, en la parte más baja, el cricoides. [[K5 s. 18]] Los objetos punzantes, como las espinas de pescado, tienden a quedar enclavados en la fosa piriforme. [[K5 s. 18]]</p>
<p>En la imagen, localice por separado la abertura central y los canales a ambos lados. Cuando el alimento deglutido se acerca a la entrada central, la epiglotis lo desvía hacia estos canales. [[K5 s. 22]] Donde se ha clavado la espina, no espere ver el nervio subyacente al mirar la superficie. K5 describe el trayecto del nervio bajo la mucosa. [[K5 s. 18]]</p>
<div class="note"><b>De la superficie a la sensibilidad.</b> La rama interna del nervio laríngeo superior discurre bajo la mucosa de la fosa. [[K5 s. 18]] El libro describe que el anestésico local aplicado en esta superficie con una torunda de algodón sujeta con la pinza de Krause anestesia la laringe por encima de las cuerdas vocales. [[K5 s. 18]] Este efecto complementa la anestesia de la boca en la laringoscopia. [[K5 s. 18]]</div></section>

<section class="wrap blk ders-sec" id="an01b-duvar"><h2>Pared faríngea y constrictores</h2>
<p class="intro">Las cuatro capas de la pared faríngea pueden seguirse desde la luz hacia fuera. [[K5 s. 18–19]]</p>
<div class="viz"><div class="viz-head"><h3>Examine la pared de dentro hacia fuera</h3></div><div data-viz="an01b_katman"></div><p class="viz-cap" aria-live="polite"></p></div>
<h3>Inserciones de los tres constrictores</h3><p>Los constrictores nacen a ambos lados del cráneo, la mandíbula, el hioides y la laringe, rodean la faringe y alcanzan el rafe medio posterior. [[K5 s. 19]]</p>
<p>El extremo superior del rafe se fija al tubérculo faríngeo de la parte basilar del hueso occipital y el inferior se confunde con la pared del esófago. [[K5 s. 19–20]]</p>
<dl class="an01b-liste"><dt>Constrictor superior</dt><dd>Sus orígenes son la parte inferior de la lámina pterigoidea medial, el gancho pterigoideo, el rafe pterigomandibular y el extremo posterior de la línea milohioidea en la cara interna de la mandíbula. [[K5 s. 20]] Por el espacio entre su borde superior libre y la base del cráneo, la trompa de Eustaquio pasa a la nasofaringe. [[K5 s. 20]]</dd>
<dt>Constrictor medio</dt><dd>Se abre en abanico desde el asta menor del hioides, el borde superior del asta mayor y la parte más inferior del ligamento estilohioideo. [[K5 s. 20]]</dd>
<dt>Constrictor inferior</dt><dd>Es el más grueso de los tres. [[K5 s. 20]] Sus orígenes son la cara lateral del cricoides, el arco tendinoso que cruza el músculo cricotiroideo y la línea oblicua de la lámina tiroidea. [[K5 s. 20]] Arriba, las fibras tirofaríngeas oblicuas, de origen tiroideo, impulsan el bolo; abajo, las fibras cricofaríngeas transversales, de origen cricoideo, actúan como esfínter. [[K5 s. 20]]</dd>
<dt>Nervios motores</dt><dd>K5 indica que las fibras del nervio accesorio destinadas a los constrictores llegan al plexo faríngeo dentro de la rama faríngea del vago. [[K5 s. 20]] Además, el constrictor inferior recibe ramas finas de la rama externa del nervio laríngeo superior y de la rama laríngea recurrente del vago. [[K5 s. 20]]</dd></dl>
<details class="an01b-okuma"><summary>¿Con qué estructuras buscaría los músculos en la disección?</summary>
<p>Al retirar la pared posterior, desde el interior se identifican la úvula, la punta del hioides, las astas superior e inferior del cartílago tiroides, la fosa piriforme y el constrictor inferior. [[K5 s. 16]] En el lado donde se han expuesto los músculos del paladar se ven el elevador y el tensor del velo del paladar y la punta del gancho. [[K5 s. 16]] Es posible seguir el estilofaríngeo, el salpingofaríngeo y el palatofaríngeo en la misma vista. [[K5 s. 16]]</p>
<p>En la vista externa de los constrictores, la lámina pterigoidea lateral, el ligamento pterigomandibular, el buccinador y el milohioideo ayudan a reconocer la región superior. [[K5 s. 19]] Las referencias más inferiores son la membrana tirohioidea, el músculo cricotiroideo y el esófago. [[K5 s. 19]] Al describir el origen pterigoideo del constrictor superior, indique la parte inferior de la lámina medial. [[K5 s. 20]]</p></details>
<div class="cols"><div class="card"><h3>Dehiscencia de Killian</h3><p>Se piensa que, cuando la porción propulsora se contrae con fuerza, el espasmo mantenido del cricofaríngeo contribuye a la formación de un divertículo faríngeo. [[K5 s. 20]] El divertículo protruye hacia atrás, primero en la línea media, por la zona débil donde se unen las dos porciones musculares. [[K5 s. 20]] Al crecer se apoya en la columna y suele desviarse hacia el lado izquierdo, donde hay más espacio. [[K5 s. 20]]</p></div>
<div class="card"><h3>Angina de Ludwig</h3><p>La fascia faríngea limita el edema que desciende desde una infección de la boca, las amígdalas o los dientes. [[K5 s. 19]] La tumefacción de la faringe y la laringe puede causar disfagia. [[K5 s. 19]] Si no se reconoce el cuadro y no se drenan quirúrgicamente los tejidos faríngeos profundos, puede desarrollarse rápidamente una obstrucción laríngea. [[K5 s. 19]] Tras la cirugía del suelo de la boca pueden aparecer problemas similares y debe valorarse la idoneidad de la traqueostomía. [[K5 s. 19]]</p></div></div></section>

<section class="wrap blk ders-sec" id="an01b-yutma"><h2>¿Qué camino sigue el bolo durante la deglución?</h2>
<p class="intro">La deglución se inicia de forma voluntaria y continúa de forma refleja al estimularse la faringe. [[K5 s. 21]]</p>
<div class="viz"><div class="viz-head"><h3>Siga el bolo desde la boca hasta el esófago</h3></div><div data-viz="an01b_yutma"></div><p class="viz-cap" aria-live="polite"></p></div>
<p>La deglución transporta el alimento y, además, elimina de las vías respiratorias el moco que arrastra polvo y bacterias. [[K5 s. 21]] El centro de la deglución del bulbo raquídeo está cerca del núcleo del vago y de los centros respiratorios y coordina los reflejos. [[K5 s. 21]] Si la sensibilidad faríngea desaparece por la anestesia, no puede realizarse una deglución normal. [[K5 s. 21]]</p>
<p>Para que el alimento llegue a la faringe, primero debe masticarse y lubricarse con la saliva. [[K5 s. 21]] La dificultad de tragar una pastilla con la garganta seca muestra la importancia de la lubricación. [[K5 s. 21]] Mientras los músculos del suelo de la boca sostienen la lengua, esta presiona contra el paladar e impulsa el bolo hacia atrás, a través del istmo orofaríngeo. [[K5 s. 21]]</p>
<h3>Los tres cierres que evitan el reflujo</h3>
<dl class="an01b-liste"><dt>Vía nasal</dt><dd>La contracción del constrictor superior forma el rodete de Passavant en la pared posterior. [[K5 s. 21]] El paladar blando, que se eleva, se apoya en este rodete y, al mismo tiempo, el tensor del velo del paladar abre el orificio de la trompa de Eustaquio. [[K5 s. 21]] Así se igualan las presiones a ambos lados de la membrana timpánica. [[K5 s. 21]]</dd>
<dt>Vía oral</dt><dd>Al contraerse los dos palatoglosos, los pilares anteriores se aproximan y el dorso de la lengua rellena el espacio restante y cierra el istmo orofaríngeo. [[K5 s. 21]]</dd>
<dt>Entrada de la laringe y nivel inferior</dt><dd>Los músculos ariepiglótico e interaritenoideo oblicuo aproximan los pliegues de la entrada. [[K5 s. 21]] Los músculos tiroepiglóticos acercan entre sí las paredes del vestíbulo. [[K5 s. 21]] Los músculos cricoaritenoideo lateral e interaritenoideo transverso cierran las cuerdas vocales. [[K5 s. 21]]</dd></dl>
<p>Los músculos tirohioideo, estilohioideo, estilofaríngeo, digástrico y milohioideo llevan la laringe hacia arriba y adelante, hacia la raíz de la lengua, que se extiende hacia atrás. [[K5 s. 22]] Cuando la laringe se eleva y su entrada se cierra, la respiración se inhibe de forma refleja. [[K5 s. 22]]</p>
<p>Cuando el extremo anterior del bolo toca la epiglotis, esta se inclina hacia la pared posterior y detiene el avance por un instante. [[K5 s. 22]] La laringe, al elevarse, arrastra la epiglotis hacia delante y la endereza, y el bolo se reparte entre las dos fosas piriformes situadas a ambos lados de la entrada. [[K5 s. 22]] Puede pasar algo de líquido al vestíbulo. Con frecuencia llega hasta las cuerdas vocales falsas y rara vez pasa más abajo. [[K5 s. 22]]</p>
<p>Una vez que ha pasado el bolo principal, la epiglotis se inclina hacia atrás y cubre la entrada. [[K5 s. 22]] Según el libro, este último movimiento podría evitar que se acumulen restos de alimento en la entrada mientras se reabre la vía aérea. [[K5 s. 22]]</p>
<p><b>Transporte por el esófago.</b> Cuando el cricofaríngeo se relaja, el bolo atraviesa la unión faringoesofágica. [[K5 s. 22]] Con el primer impulso de la lengua, el líquido puede avanzar rápida y pasivamente, mientras que la peristalsis transporta los alimentos sólidos y semisólidos. [[K5 s. 22]] El tránsito dura unos 15 segundos y el cardias se relaja justo antes de que llegue la onda. [[K5 s. 22]]</p>
<p>La contribución de la gravedad es pequeña. [[K5 s. 22]] En decúbito y en posición erguida, el tránsito tiene una velocidad similar. [[K5 s. 22]] Incluso es bastante fácil tragar cabeza abajo; en este caso, el tránsito es necesariamente un proceso muscular activo. [[K5 s. 22]]</p></section>

<section class="wrap blk ders-sec" id="an01b-hava"><h2>La vía aérea faríngea en anestesia</h2>
<p class="intro">Al explicar la obstrucción tras la inducción en un paciente en decúbito supino, valore la posición del paladar blando además de la de la lengua. [[K5 s. 22–23]]</p>
<div class="viz"><div class="viz-head"><h3>¿Qué estructura interrumpe el paso del aire?</h3></div><div data-viz="an01b_hava"></div><p class="viz-cap" aria-live="polite"></p></div>
<p>La explicación clásica es que, al relajarse los músculos de la mandíbula, la lengua cae hacia atrás y obstruye la orofaringe. [[K5 s. 22]] La cánula orofaríngea puede reducir esta obstrucción. [[K5 s. 22]] Las radiografías durante la inducción han mostrado que una causa más importante es el apoyo del paladar blando contra la mucosa de la nasofaringe posterior. [[K5 s. 22]]</p>
<p>Si se resuelve una de las obstrucciones, bucal o nasal, el aire puede pasar. [[K5 s. 22]]</p>
<details class="an01b-okuma"><summary>¿Cómo distingue la obstrucción de la aspiración en un ejemplo clínico?</summary>
<p>En un paciente que ronca durante la inducción, pregúntese primero por qué vía puede llegar el aire a la faringe desde la boca y la nariz. [[K5 s. 22]]</p>
<p>Cuando, tras la deglución, el líquido pasa a la tráquea, valore si la laringe se eleva, si su entrada se cierra y si el reflejo protector está intacto. [[K5 s. 21–22]] La inhibición breve de la respiración mientras la laringe se eleva forma parte de la deglución normal. [[K5 s. 22]]</p></details>
<p><b>Mascarilla laríngea (ML).</b> En la anestesia general, evita la necesidad de traccionar la lengua hacia delante con la mano para superar la obstrucción de la faringe posterior. [[K5 s. 23]]</p>
<div class="note"><b>Dos mecanismos que explican la aspiración.</b> La traqueostomía con colgajo anterior de tipo Bj&ouml;rk puede fijar la tráquea y limitar la elevación de la laringe, de modo que el líquido deglutido puede pasar a la tráquea. [[K5 s. 21]] La anestesia local faríngea o la cirugía de los músculos de la faringe abole el reflejo protector. [[K5 s. 21]] Los opioides, la anestesia y el traumatismo craneoencefálico deprimen el componente central del reflejo. [[K5 s. 21]] En estas condiciones puede aspirarse material extraño, en especial en un paciente en decúbito supino o con la cabeza elevada. [[K5 s. 21]]</div></section>

<section class="wrap blk ders-sec" id="an01b-p1"><h2>Part I · Verdadero/falso múltiple</h2><p>Responda cada afirmación de forma independiente.</p>
<div class="viz"><div data-viz="mtf" data-q="an01b-1"></div></div>
<div class="viz"><div data-viz="mtf" data-q="an01b-2"></div></div>
<div class="viz"><div data-viz="mtf" data-q="an01b-3"></div></div></section>

<section class="wrap blk ders-sec" id="an01b-p2"><h2>Part II · SOE 1 · Anatomía aplicada</h2>
<div class="card soe-soru"><span class="tag basic">Pregunta inicial</span><p><b>En un paciente que ha tragado una espina de pescado se ve un cuerpo extraño en la fosa piriforme. Describa la fosa. ¿En qué región se altera la sensibilidad al aplicar aquí un anestésico local? ¿Cómo atraviesa normalmente el bolo este nivel?</b></p></div>
<h3>Esquema de respuesta</h3><ol class="iskelet">
<li>Señale la laringofaringe entre la punta de la epiglotis y el borde inferior del cricoides, y la transición al esófago a nivel de C6. [[K5 s. 15]] [[K5 s. 18]]</li>
<li>La laringe se abomba hacia atrás en la línea media y a ambos lados quedan las fosas piriformes, donde pueden quedar enclavados los objetos punzantes. [[K5 s. 18]]</li>
<li>Bajo la mucosa discurre la rama interna del nervio laríngeo superior; la anestesia de superficie afecta a la región por encima de las cuerdas vocales. [[K5 s. 18]]</li>
<li>Mientras los pliegues de la entrada, las paredes del vestíbulo y las cuerdas vocales se aproximan, la laringe elevada se apoya en la raíz de la lengua. [[K5 s. 21–22]]</li>
<li>La epiglotis desvía el bolo principal hacia las dos fosas y cubre la entrada tras su paso. [[K5 s. 22]]</li>
<li>Con la relajación del cricofaríngeo, el bolo pasa al esófago. [[K5 s. 22]]</li></ol>
<div class="cols"><div class="note"><b>Dibuje.</b> En la vista posterior, señale la entrada de la laringe, los pliegues ariepiglóticos y las dos fosas piriformes. Indique con flechas las dos vías por las que se divide el bolo. [[K5 s. 18]] [[K5 s. 22]]</div>
<div class="note plain"><b>Posibles preguntas adicionales</b><ul><li>¿Al limitar qué movimiento puede la traqueostomía de Bj&ouml;rk alterar la deglución?</li><li>¿Dónde puede cerrarse la vía aérea nasal durante la inducción?</li><li>¿En qué abertura se asienta el manguito de la mascarilla laríngea?</li></ul></div></div></section>

<section class="wrap blk ders-sec" id="an01b-ozet"><h2>Resumen</h2><ul class="ozet">
<li>El paladar blando y la punta de la epiglotis permiten distinguir las tres regiones de la faringe, y el borde inferior del cricoides marca la transición al esófago. [[K5 s. 15–18]]</li>
<li>En la amígdala palatina, el plano de disección está entre la cápsula y el constrictor superior, y la vena paraamigdalina pasa por fuera de la cápsula. [[K5 s. 17–18]]</li>
<li>Las dos fosas piriformes conducen el bolo a los lados de la entrada de la laringe y en su submucosa se encuentra la rama interna del nervio laríngeo superior. [[K5 s. 18]] [[K5 s. 22]]</li>
<li>La zona débil entre las porciones propulsora y esfinteriana del constrictor inferior es el punto de origen del divertículo faríngeo. [[K5 s. 20]]</li>
<li>Durante la deglución, el cierre laríngeo en tres niveles se acompaña de elevación de la laringe y de una inhibición breve de la respiración. [[K5 s. 21–22]]</li>
<li>En la inducción, la lengua puede cerrar la vía oral y el paladar blando la vía nasal. [[K5 s. 22]]</li></ul>
<div data-viz="tamam" data-modul="anatomi" data-bolum="01b"></div>
<nav class="ders-gec" aria-label="Entre lecciones"><a href="#/dersler/anatomi/01a">← Boca, paladar y nariz</a><a href="#/dersler/anatomi/01c">Siguiente: laringe →</a></nav></section>
`,
  };
})();
