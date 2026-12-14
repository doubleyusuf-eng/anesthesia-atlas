VERI.sorular = VERI.sorular || {};
VERI.sorular['an01c-1'] = {
  no: 1, kok: 'El armazón y la cavidad de la laringe', kagit: 'Paper A · Anatomía', kaynak: '[[K5 s. 25–29]]',
  onermeler: [
    { t: 'La lámina ancha del cricoides se sitúa por delante.', d: false, n: 'La lámina ancha está por detrás y el arco estrecho por delante. [[K5 s. 25]]' },
    { t: 'El cartílago corniculado se apoya en el vértice del aritenoides.', d: true, n: 'El pequeño nódulo del vértice del aritenoides es el cartílago corniculado. [[K5 s. 26]]' },
    { t: 'El sáculo de la laringe desciende desde el extremo posterior del seno.', d: false, n: 'El sáculo se extiende hacia arriba desde la parte anterior del seno. [[K5 s. 29]]' },
    { t: 'El borde inferior de la membrana cuadrangular forma el ligamento vestibular.', d: true, n: 'Este borde engrosado sostiene la cuerda vocal falsa. [[K5 s. 29]]' },
    { t: 'El ligamento cricotraqueal une el cricoides con el cuerpo del hioides.', d: false, n: 'Su inserción inferior es el primer anillo traqueal. [[K5 s. 26]]' },
  ],
};
VERI.sorular['an01c-2'] = {
  no: 2, kok: 'Músculos en la fonación y en la inspiración', kagit: 'Paper A · Anatomía', kaynak: '[[K5 s. 35–37]]',
  onermeler: [
    { t: 'El cricoaritenoideo posterior lleva la cuerda vocal a la abducción.', d: true, n: 'Este músculo, que gira el aritenoides hacia fuera, abre la glotis. [[K5 s. 35]]' },
    { t: 'Cuando se contrae el cricotiroideo, el diámetro anteroposterior de la glotis se acorta.', d: false, n: 'Mientras la lámina del cricoides se inclina hacia atrás, el diámetro anteroposterior se alarga y la cuerda se tensa. [[K5 s. 35]]' },
    { t: 'El músculo interaritenoideo ayuda a cerrar la parte posterior de la glotis.', d: true, n: 'El músculo que une los dos aritenoides actúa sobre todo en la abertura posterior. [[K5 s. 35]]' },
    { t: 'El tiroaritenoideo tira del aritenoides hacia delante y relaja la cuerda.', d: true, n: 'La cuerda situada entre el aritenoides, que se desplaza hacia delante, y el tiroides se acorta. [[K5 s. 35]]' },
    { t: 'El nervio motor del cricotiroideo es el nervio laríngeo recurrente.', d: false, n: 'La rama externa del nervio laríngeo superior inerva el cricotiroideo. [[K5 s. 37]]' },
  ],
};
VERI.sorular['an01c-3'] = {
  no: 3, kok: 'Cirugía tiroidea y laringoscopia', kagit: 'Paper A · Anatomía', kaynak: '[[K5 s. 37–41]]',
  onermeler: [
    { t: 'El nervio laríngeo recurrente izquierdo gira por debajo de la arteria subclavia derecha.', d: false, n: 'El nervio izquierdo gira por debajo del cayado aórtico. [[K5 s. 37]]' },
    { t: 'El nervio laríngeo interno discurre justo bajo la mucosa de la fosa piriforme.', d: true, n: 'La posición superficial del nervio explica que aquí pueda realizarse un bloqueo tópico. [[K5 s. 37]]' },
    { t: 'En la parálisis recurrente unilateral, la cuerda inmóvil queda más baja que la contraria.', d: true, n: 'La cuerda, traccionada hacia abajo por los músculos paralizados, queda cerca de la línea media. [[K5 s. 38]]' },
    { t: 'La parálisis recurrente bilateral puede causar estridor inspiratorio.', d: true, n: 'En la inspiración, las dos cuerdas se acercan entre sí y obstruyen el paso del aire. [[K5 s. 38]]' },
    { t: 'En una visión de grado 3 de Cormack–Lehane solo se distingue la epiglotis.', d: true, n: 'En este grado se ve la epiglotis, pero no puede identificarse la glotis. [[K5 s. 41]]' },
  ],
};

const AN01C_NAV = [
  ['iskelet', 'Cartílagos'], ['bosluk', 'Ligamentos y cavidad'], ['erisim', 'Vía aérea quirúrgica'],
  ['kas', 'Músculos'], ['damar', 'Vasos y linfáticos'], ['sinir', 'Nervios y parálisis'],
  ['gorunum', 'Laringoscopia'], ['derece', 'Grados de visión'], ['p1', 'Part I'], ['p2', 'Part II'], ['ozet', 'Resumen'],
];
SAYFALAR['dersler/anatomi/01c'] = {
  grup: 'dersler', eyebrow: 'Anatomía · Capítulo 1 · Lección 01c', baslik: 'Laringe',
  lede: 'La laringe se desarrolló como una válvula que protege la vía respiratoria durante la deglución. [[K5 s. 24]] El habla es una función que este esqueleto cartilaginoso móvil adquirió más tarde en la evolución. [[K5 s. 24]]',
  html: `
<nav class="wrap ders-nav" aria-label="En esta lección">${AN01C_NAV.map(([id, ad]) => `<button type="button" data-scroll="an01c-${id}">${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="an01c-iskelet">
<h2>El esqueleto que se palpa</h2>
<p class="intro">Al palpar la laringe en la cara anterior del cuello, se reconocen los cartílagos situados a la altura de C4–C6. [[K5 s. 24]]</p>
<div class="viz"><div data-viz="an01c_iskelet"></div><p class="viz-cap" aria-live="polite"></p></div>
<p>Por detrás, la laringofaringe separa la laringe de la columna vertebral. [[K5 s. 24]] Por delante, la línea media está cubierta por la capa envolvente de la fascia profunda, y los lados por finos músculos infrahioideos. [[K5 s. 24]] Los ligamentos mantienen unidos los cartílagos y los músculos producen el movimiento en las articulaciones. [[K5 s. 24]]</p>
<p>Al examinar en conjunto las referencias de la anatomía de superficie, observe que el hioides se sitúa a la altura de C3 y la escotadura tiroidea hacia C4. [[K5 s. 25]] En la figura, la bifurcación carotídea queda entre los niveles del hioides y de la escotadura tiroidea, y el istmo tiroideo por debajo del cricoides. [[K5 s. 25]] El cricoides y el ligamento cricotraqueal están a la altura de C6. [[K5 s. 25]] El nivel que se indica más abajo para la escotadura supraesternal es T2/3. [[K5 s. 25]]</p>
<h3>Tres cartílagos impares</h3>
<ul class="an01c-iliskiler">
<li><b>Tiroides.</b> Las dos láminas que dan al cartílago su forma de escudo se unen por delante en la parte inferior, y arriba queda entre ellas una escotadura. [[K5 s. 24]] La prominencia laríngea (nuez) situada en la unión es evidente en el varón. [[K5 s. 24]] En la mujer, esta prominencia no es manifiesta. [[K5 s. 24]] El borde posterior de cada lámina termina en un asta superior y otra inferior. [[K5 s. 25]] La superficie articular redondeada de la cara interna del asta inferior mira hacia el cricoides. [[K5 s. 25]]</li>
<li><b>Cricoides.</b> La parte ancha del anillo de sello la forma la lámina cuadrilátera posterior, y la parte estrecha, el arco anterior. [[K5 s. 25]] A cada lado de la lámina hay una faceta para el asta inferior del tiroides y, más arriba, una segunda faceta para el aritenoides. [[K5 s. 25]]</li>
<li><b>Epiglotis.</b> El extremo inferior estrecho de este cartílago en forma de hoja se fija a la cara posterior del tiroides mediante el ligamento tiroepiglótico. [[K5 s. 25]] El extremo superior libre se dirige hacia arriba y atrás, por detrás del hioides y de la base de la lengua, y se proyecta sobre la entrada de la laringe. [[K5 s. 25]] Su cara posterior es libre y en su parte inferior sobresale el tubérculo epiglótico. [[K5 s. 25]]</li>
</ul>
<h3>Tres cartílagos pares</h3>
<ul class="an01c-iliskiler">
<li><b>Aritenoides.</b> En cada uno de los dos ángulos superolaterales de la lámina del cricoides se apoya una pirámide de tres caras. [[K5 s. 25]] A la apófisis muscular lateral se fijan los músculos cricoaritenoideos posterior y lateral, y a la apófisis vocal anterior, el extremo posterior del ligamento vocal. [[K5 s. 25]]</li>
<li><b>Corniculado.</b> Localice el pequeño nódulo situado en el vértice del aritenoides. [[K5 s. 26]]</li>
<li><b>Cuneiforme.</b> Esta fina pieza de cartílago se encuentra en el borde del pliegue ariepiglótico. [[K5 s. 26]]</li>
</ul>
<p>La mucosa que cubre la cara anterosuperior libre de la epiglotis pasa a la lengua en el centro y a la pared de la orofaringe en los lados, y forma los pliegues glosoepiglóticos medio y laterales. [[K5 s. 25]] En las valléculas situadas a ambos lados del pliegue medio pueden quedar atrapados cuerpos punzantes, como las espinas de pescado. [[K5 s. 25]] El ligamento hioepiglótico une la parte inferior de la cara anterior con la parte posterior del cuerpo del hioides. [[K5 s. 25]]</p>
<p>En el recién nacido, la epiglotis es larga y laxa, y el surco profundo de su extremo libre se ve en forma de V en la laringoscopia de algunos lactantes. [[K5 s. 25–26]] Esta forma, parecida a la epiglotis de los mamíferos acuáticos, es adecuada para proteger la vía aérea nasotraqueal durante la succión. [[K5 s. 26]]</p>
</section>

<section class="wrap blk ders-sec" id="an01c-bosluk">
<h2>Un seno entre dos pliegues</h2>
<p class="intro">En la pared lateral de la cavidad laríngea, el seno abre una fina hendidura entre el pliegue vestibular superior y el pliegue vocal inferior. [[K5 s. 29]]</p>
<div class="viz"><div data-viz="an01c_katman"></div><p class="viz-cap" aria-live="polite"></p></div>
<p>El ligamento vocal se inserta por delante en el punto medio de la prominencia laríngea del cartílago tiroides y, por detrás, en la apófisis vocal del aritenoides. [[K5 s. 29]] La parte de la membrana cricovocal que se engruesa por delante forma el ligamento cricotiroideo, que une el tiroides y el cricoides en la línea media. [[K5 s. 29]]</p>
<h3>Siga las conexiones externas de arriba abajo</h3>
<ul class="an01c-iliskiler">
<li><b>Hioides–tiroides.</b> La membrana tirohioidea se extiende desde el borde superior del tiroides hasta el hueso hioides. [[K5 s. 26]] Las fibras densas anteriores forman el ligamento tirohioideo medio, y el borde posterior grueso forma el ligamento lateral entre los extremos del asta mayor del hioides y del asta superior del tiroides. [[K5 s. 26]] Los vasos laríngeos superiores y la rama interna del nervio laríngeo superior atraviesan la membrana. [[K5 s. 26]]</li>
<li><b>Tiroides–cricoides.</b> El ligamento cricotiroideo central puede identificarse en superficie y ofrece acceso para la inyección intratraqueal o la laringotomía de urgencia. [[K5 s. 26]]</li>
<li><b>Cricoides–tráquea.</b> El ligamento cricotraqueal se extiende hasta el primer anillo traqueal. [[K5 s. 26]]</li>
</ul>
<p>Entre los ligamentos extrínsecos se cuenta también el hioepiglótico. [[K5 s. 29]] Las articulaciones cricoaritenoidea y cricotiroidea son pequeñas articulaciones sinoviales, y sus cápsulas se incluyen entre los ligamentos intrínsecos. [[K5 s. 29]]</p>
<h3>¿Qué epitelio cubre la superficie?</h3>
<p>En la mayor parte de la mucosa hay epitelio cilíndrico ciliado con células caliciformes secretoras de moco dispersas. [[K5 s. 42]] En las cuerdas vocales verdaderas y en las superficies de la entrada de la laringe que se continúan con la vía digestiva, el epitelio es plano estratificado. [[K5 s. 42]] Observe este cambio en la entrada, en la cara anterior de la epiglotis, la parte superior de su cara posterior y la parte superior de los pliegues ariepiglóticos. [[K5 s. 42]]</p>
<p>En la epiglotis, sobre todo, hay muchas glándulas mucosas, y al retirar la mucosa se ven en el cartílago las fositas que dejan las glándulas. [[K5 s. 42]] En la cuerda vocal verdadera no hay glándulas y el epitelio está firmemente adherido al ligamento vocal. [[K5 s. 42]]</p>
</section>

<section class="wrap blk ders-sec" id="an01c-erisim">
<h2>Dos niveles de acceso en la cara anterior del cuello</h2>
<p class="intro">El acceso cricotiroideo utiliza el espacio blando entre el tiroides y el cricoides, mientras que la traqueostomía utiliza los anillos traqueales situados bajo el cricoides. [[K5 s. 29–33]]</p>
<div class="viz"><div data-viz="an01c_erisim"></div><p class="viz-cap" aria-live="polite"></p></div>
<p>En una obstrucción supraglótica en desarrollo o aguda, adquieren importancia el tiempo y la habilidad quirúrgica que exige la traqueostomía estándar. [[K5 s. 29]] En la cuarta auditoría nacional del Real Colegio de Anestesistas del Reino Unido, hasta el 60% de los accesos cricotiroideos con cánula fracasaron, y se logró una vía aérea quirúrgica de urgencia en casi todos los casos. [[K5 s. 29]] En este contexto, el libro recomienda que los especialistas en anestesia y cuidados intensivos reciban formación en traqueostomía por dilatación. [[K5 s. 29]]</p>
<h3>Espacio cricotiroideo</h3>
<p>En la descripción de K5, el paciente está en decúbito supino y el cuello se mantiene en posición neutra o, si no hay lesión cervical, puede ponerse en extensión. [[K5 s. 29]] Según la situación y la urgencia, puede aplicarse anestésico local bajo la piel. [[K5 s. 29]]</p>
<ul class="an01c-iliskiler">
<li><b>Abertura quirúrgica.</b> Se fija la laringe y se practica una incisión cutánea horizontal de 1–2 cm sobre el ligamento y, a continuación, una pequeña incisión en el ligamento. [[K5 s. 29–30]] En la descripción de K5, para ampliarla se gira el mango del bisturí. [[K5 s. 30]] Para elegir el tubo hay dos opciones: un tubo traqueal o una cánula de traqueostomía. [[K5 s. 30]] K5 describe la cricotirotomía abierta como una técnica relativamente fácil y, como el ligamento es relativamente avascular, teóricamente cabe esperar poca hemorragia. [[K5 s. 30]]</li>
<li><b>Minitraqueostomía.</b> En este abordaje, que puede ser menos traumático, se mantiene la misma posición y a menudo se practica una incisión cutánea vertical de 1 cm. [[K5 s. 30]] La guía metálica que se pasa por la aguja orienta el introductor y, en algunos equipos, es el propio introductor el que atraviesa la membrana. [[K5 s. 30]] Sobre el introductor se hace avanzar un tubo de 4,0 mm. [[K5 s. 30]]</li>
<li><b>Finalidad.</b> El libro enumera para el tubo pequeño la aspiración de esputo acumulado, el aporte de oxígeno y el acceso de urgencia en la obstrucción de la vía aérea superior. [[K5 s. 30]] En la época que describe K5, en el Reino Unido se había abandonado el uso de la minitraqueostomía con fines de ventilación. [[K5 s. 30]]</li>
</ul>
<h3>La línea media en la traqueostomía abierta</h3>
<p>Una bolsa de arena colocada entre los hombros lleva la cabeza a la extensión completa, y mantener el mentón y la escotadura esternal alineados evita que la cabeza se desvíe hacia un lado. [[K5 s. 30]] Al mantenerse en la línea media, se evita la proximidad de los grandes vasos del cuello. [[K5 s. 31]]</p>
<ol>
<li><b>Piel y fascia.</b> Por razones estéticas se prefiere una incisión transversal corta, a medio camino entre el cricoides y la escotadura supraesternal. [[K5 s. 30–31]] K5 señala que, en urgencias, un profesional con experiencia limitada puede considerar más segura una incisión vertical desde el borde inferior del tiroides hasta justo por encima de la escotadura. [[K5 s. 31]]</li>
<li><b>Músculos infrahioideos.</b> Se abre verticalmente la fascia envolvente y se separan los músculos pretraqueales por la línea media, manteniéndolos a los lados con separadores. [[K5 s. 31]] Ver el primer anillo y palpar los anillos confirma la posición de la tráquea. [[K5 s. 31–32]]</li>
<li><b>Istmo tiroideo.</b> Para ver los anillos superiores, el istmo puede desplazarse hacia abajo en la mayoría de los casos. [[K5 s. 32]] Si no es posible, se eleva mediante disección roma y se corta verticalmente entre dos pinzas arteriales. [[K5 s. 32]]</li>
<li><b>Tráquea.</b> Se coloca el tubo más ancho que se ajuste sin forzar a la pequeña abertura vertical. [[K5 s. 32]] Tras aspirar a través del tubo, la piel se cierra sin apretar con dos o tres puntos. [[K5 s. 32]]</li>
</ol>
<h3>Espacio entre anillos en la traqueostomía percutánea</h3>
<p>K5 señala que, para el manejo prolongado de la vía aérea, muchas unidades de cuidados intensivos han adoptado la técnica percutánea. [[K5 s. 32–33]] Un intensivista formado puede realizar el procedimiento en la propia unidad. [[K5 s. 32]] El libro refiere menos complicaciones tanto precoces como tardías. [[K5 s. 32]] Por lo general queda una cicatriz pequeña y el resultado estético es satisfactorio. [[K5 s. 32–33]] La traqueostomía abierta realizada por el otorrinolaringólogo se utiliza sobre todo en pacientes con anatomía difícil y riesgo de lesión vascular o tiroidea. [[K5 s. 33]]</p>
<p>Con el paciente en decúbito supino y el cuello en extensión, se palpan los anillos justo por debajo del cricoides y se entra con mayor frecuencia entre el primer y el segundo anillo. [[K5 s. 33]] Si es necesario, puede usarse anestésico local con una baja concentración de adrenalina. [[K5 s. 33]] Tras una incisión cutánea de un centímetro, la aguja con jeringa atraviesa el espacio entre los anillos, y la aspiración de aire confirma su posición dentro de la luz. [[K5 s. 33]]</p>
<p>Con guía broncoscópica, se deja colocada la guía de Seldinger introducida a través de la aguja y se retira la aguja. [[K5 s. 32–33]] Dilatadores sucesivos o un balón ensanchan la abertura sobre la guía hasta que el tubo pueda pasar. [[K5 s. 31–33]] Durante todo el procedimiento deben mantenerse una ventilación y una oxigenación adecuadas. [[K5 s. 33]]</p>
</section>

<section class="wrap blk ders-sec" id="an01c-kas">
<h2>Abrir y cerrar la glotis y tensar la cuerda</h2>
<p class="intro">Los músculos intrínsecos separan las cuerdas en la inspiración, aproximan las cuerdas y cierran la entrada de la laringe en la deglución y modifican la tensión de las cuerdas en el habla. [[K5 s. 33–35]]</p>
<div class="viz"><div data-viz="an01c_hareket"></div><p class="viz-cap" aria-live="polite"></p></div>
<h3>¿Cómo explica la inserción de cada músculo intrínseco su acción?</h3>
<ul class="an01c-iliskiler">
<li><b>Cricoaritenoideo posterior.</b> Se extiende desde la parte posterior de la lámina del cricoides hasta la parte posterior de la apófisis muscular del aritenoides. [[K5 s. 35]] Al contraerse, gira el aritenoides hacia fuera y abduce la cuerda vocal. Es el único músculo que abre la glotis. [[K5 s. 35]]</li>
<li><b>Cricoaritenoideo lateral.</b> Se extiende desde el borde superior del arco del cricoides hasta la cara lateral del aritenoides. [[K5 s. 35]] La rotación interna acerca la cuerda a la línea media y la glotis se cierra. [[K5 s. 35]]</li>
<li><b>Interaritenoideo.</b> Este músculo impar se extiende entre los dos aritenoides y cierra sobre todo la parte posterior de la glotis. [[K5 s. 35]] Las fibras oblicuas que acompañan a las transversas ascienden y se desvían hacia fuera y continúan como el músculo ariepiglótico. [[K5 s. 35]] Este músculo forma, en el interior del pliegue del mismo nombre, un esfínter relativamente débil en la entrada. [[K5 s. 35]]</li>
<li><b>Tiroaritenoideo.</b> Se inserta desde detrás de la unión de las láminas tiroideas hasta la cara anterolateral del aritenoides, desde el extremo de la apófisis vocal hasta la apófisis muscular. [[K5 s. 35]] Cuando este músculo tira del aritenoides hacia delante, la cuerda se acorta y se relaja. [[K5 s. 35]] Algunas de sus fibras alcanzan el borde de la epiglotis a lo largo del pliegue ariepiglótico y, como músculo tiroepiglótico, participan en el cierre de la entrada. [[K5 s. 35]]</li>
<li><b>Músculo vocal.</b> Las fibras profundas del tiroaritenoideo que se insertan en el pliegue vocal pueden contribuir al ajuste fino de la tensión de la cuerda. [[K5 s. 35]]</li>
<li><b>Cricotiroideo.</b> Es el único músculo intrínseco situado fuera del armazón cartilaginoso. [[K5 s. 35]] Se extiende hacia arriba y atrás desde la cara anterolateral del arco y se inserta en el borde inferior de la lámina tiroidea y en la cara anterior del asta inferior. [[K5 s. 35]] Cuando el arco anterior se acerca al tiroides, la lámina posterior y el aritenoides situado sobre ella se inclinan hacia atrás. [[K5 s. 35]] El diámetro anteroposterior de la glotis aumenta y la cuerda se tensa; este tensado lo realiza únicamente el cricotiroideo. [[K5 s. 35]]</li>
</ul>
<div class="tbl-wrap"><table class="tbl"><thead><tr><th scope="col">Función</th><th scope="col">Músculos</th></tr></thead><tbody>
<tr><th scope="row">Abductor</th><td>Cricoaritenoideo posterior. [[K5 s. 35]]</td></tr>
<tr><th scope="row">Aductor</th><td>Cricoaritenoideo lateral e interaritenoideo. [[K5 s. 35]]</td></tr>
<tr><th scope="row">Esfínter del vestíbulo</th><td>Ariepiglótico y tiroepiglótico. [[K5 s. 35]]</td></tr>
<tr><th scope="row">Tensión de la cuerda</th><td>El cricotiroideo tensa, el tiroaritenoideo relaja y el músculo vocal realiza el ajuste fino. [[K5 s. 35]]</td></tr>
</tbody></table></div>
<p>En la disección posterior, por debajo de la epiglotis se distingue el músculo ariepiglótico y, más abajo, las fibras interaritenoideas oblicuas y transversas y el cricoaritenoideo posterior. [[K5 s. 34]] La referencia vecina situada por debajo de esta vista es el tendón de origen de las fibras longitudinales del esófago. [[K5 s. 34]] En la vista lateral se distinguen las posiciones relativas de los músculos tiroepiglótico, tiroaritenoideo y cricoaritenoideo lateral. [[K5 s. 34]]</p>
<h3>Conexiones que mueven la laringe en conjunto</h3>
<p>Los músculos extrínsecos conectan la laringe con las estructuras circundantes, y algunas fibras de los músculos estilofaríngeo y palatofaríngeo se dirigen también hacia delante y se insertan en el borde posterior del tiroides. [[K5 s. 33]] Utilice la línea oblicua situada en la cara externa de la lámina tiroidea como referencia común de tres conexiones. [[K5 s. 33]]</p>
<ul class="an01c-iliskiler">
<li><b>Esternotiroideo.</b> Une la cara posterior del manubrio con la línea oblicua y desciende la laringe; su nervio motor es el asa cervical. [[K5 s. 33]]</li>
<li><b>Tirohioideo.</b> Asciende desde la línea oblicua hasta el borde inferior del asta mayor del hioides y eleva la laringe; el nervio hipogloso lleva las fibras motoras de C1. [[K5 s. 33]]</li>
<li><b>Constrictor inferior.</b> Sus orígenes son la línea oblicua, el arco tendinoso sobre el cricotiroideo y la cara lateral de la faringe; la función del músculo es estrechar la faringe. [[K5 s. 33]]</li>
</ul>
<p>Las firmes conexiones musculares y ligamentosas con el hioides permiten un movimiento indirecto. [[K5 s. 33]] Los músculos milohioideo, estilohioideo y geniohioideo contribuyen a la elevación, y los esternohioideo y omohioideo, al descenso. [[K5 s. 33]]</p>
</section>

<section class="wrap blk ders-sec" id="an01c-damar">
<h2>Vasos y vías linfáticas a ambos lados de la cuerda vocal</h2>
<p class="intro">Los vasos laríngeos superiores e inferiores acompañan a los nervios laríngeos superior y recurrente, respectivamente, y los límites del drenaje linfático los marcan las cuerdas vocales. [[K5 s. 36]]</p>
<div class="tbl-wrap"><table class="tbl"><thead><tr><th scope="col">Origen de la linfa</th><th scope="col">Vía que sigue y destino</th></tr></thead><tbody>
<tr><th scope="row">Por encima de las cuerdas vocales</th><td>Siguiendo la vena laríngea superior, hacia los ganglios cervicales profundos superiores. [[K5 s. 36]]</td></tr>
<tr><th scope="row">Por debajo de las cuerdas vocales</th><td>Siguiendo la vena laríngea inferior, hacia la cadena cervical profunda inferior. [[K5 s. 36]]</td></tr>
<tr><th scope="row">Parte anterior de la laringe inferior</th><td>Además, hacia los ganglios prelaríngeos y pretraqueales. [[K5 s. 36]]</td></tr>
</tbody></table></div>
<div class="viz"><div data-viz="an01c_dolasim"></div><p class="viz-cap" aria-live="polite"></p></div>
<ul class="an01c-iliskiler">
<li><b>Vía arterial superior.</b> De la arteria tiroidea superior, primera rama de la carótida externa, nace la arteria laríngea superior. [[K5 s. 36]] Junto con la rama interna del nervio laríngeo superior, atraviesa la membrana tirohioidea e irriga el interior de la laringe. [[K5 s. 36]]</li>
<li><b>Vía arterial inferior.</b> De la primera porción de la arteria subclavia nace el tronco tirocervical. De este parte la arteria tiroidea inferior, que da origen a la arteria laríngea inferior. [[K5 s. 36]] La arteria laríngea inferior entra en la laringe junto al nervio laríngeo recurrente. [[K5 s. 36]]</li>
<li><b>Retorno venoso.</b> La vena laríngea superior desemboca en la vena tiroidea superior y la vena laríngea inferior, en la vena tiroidea inferior. [[K5 s. 36]]</li>
</ul>
<p>En las cuerdas vocales verdaderas, firmemente adheridas a la membrana vocal, no hay conductos linfáticos, por lo que el límite entre las regiones de drenaje superior e inferior es nítido. [[K5 s. 36]] La linfa supraglótica va, siguiendo la vena laríngea superior, a los ganglios cervicales profundos superiores, y la infraglótica, siguiendo la vena laríngea inferior, a la parte inferior de la cadena cervical profunda. [[K5 s. 36]] La cara anterior de la parte inferior drena además en los pequeños ganglios prelaríngeos y pretraqueales. [[K5 s. 36]]</p>
</section>

<section class="wrap blk ders-sec" id="an01c-sinir">
<h2>Del trayecto del nervio al hallazgo en la cuerda vocal</h2>
<p class="intro">Las ramas laríngeas superior y recurrente del vago se reparten la sensibilidad a nivel de la cuerda vocal, y en la distribución motora el músculo distintivo es el cricotiroideo. [[K5 s. 37]]</p>
<div class="tbl-wrap"><table class="tbl"><thead><tr><th scope="col">Lesión</th><th scope="col">Hallazgo en las cuerdas vocales y en la respiración</th></tr></thead><tbody>
<tr><th scope="row">Rama externa</th><td>La lesión a la altura de los vasos del polo superior altera el tensado de la cuerda por el cricotiroideo. El músculo contralateral puede compensar la disfonía. [[K5 s. 37]]</td></tr>
<tr><th scope="row">Un nervio recurrente</th><td>La cuerda inmóvil queda cerca de la línea media y más baja. La cuerda contraria puede corregir la disfonía mediante una aducción excesiva. [[K5 s. 38]]</td></tr>
<tr><th scope="row">Ambos nervios recurrentes</th><td>Se pierde por completo la potencia vocal. Las cuerdas, que se acercan entre sí en la inspiración, provocan una obstrucción en forma de válvula, un estridor inspiratorio evidente y disnea grave. [[K5 s. 38]]</td></tr>
</tbody></table></div>
<div class="viz"><div data-viz="an01c_sinir"></div><p class="viz-cap" aria-live="polite"></p></div>
<h3>Las dos ramas del nervio laríngeo superior</h3>
<p>El nervio laríngeo superior discurre en un plano profundo respecto a las carótidas interna y externa y luego se divide en dos ramas. [[K5 s. 37]] La rama interna, grande, atraviesa la membrana tirohioidea, lleva la sensibilidad del interior de la laringe hasta las cuerdas vocales y probablemente aporta también fibras motoras al interaritenoideo. [[K5 s. 37]] Como pasa justo bajo la mucosa de la fosa piriforme, en la laringoscopia y la broncoscopia puede bloquearse con anestésico local tópico aplicado en esta zona. [[K5 s. 37]]</p>
<p>La rama externa, pequeña, desciende sobre el constrictor inferior, en un plano inmediatamente profundo respecto a la arteria y la vena tiroideas superiores que se dirigen al polo superior del tiroides. [[K5 s. 37]] Su lesión al ligar los vasos del polo superior altera la función de tensado que el cricotiroideo realiza por sí solo; el libro llama a este músculo «el diapasón de la laringe». [[K5 s. 37]] La voz se vuelve ronca, pero este hallazgo es transitorio por el aumento de actividad del cricotiroideo contralateral. [[K5 s. 37]]</p>
<h3>Siga el nervio laríngeo recurrente por la derecha y por la izquierda</h3>
<ul class="an01c-iliskiler">
<li><b>Derecho.</b> La rama que se separa del vago al cruzar la arteria subclavia gira por debajo de la arteria y asciende por el surco traqueoesofágico. [[K5 s. 37]]</li>
<li><b>Izquierdo.</b> La rama que se separa del vago al cruzar el cayado aórtico gira por debajo del cayado y llega al surco, y en el cuello establece las mismas relaciones que el derecho. [[K5 s. 37]]</li>
<li><b>Destino.</b> El nervio recurrente aporta fibras motoras a los músculos intrínsecos, salvo el cricotiroideo, y fibras sensitivas a la mucosa situada bajo las cuerdas vocales. [[K5 s. 37]]</li>
</ul>
<div class="tbl-wrap"><table class="tbl"><thead><tr><th scope="col">Rama</th><th scope="col">Motora</th><th scope="col">Sensitiva</th></tr></thead><tbody>
<tr><th scope="row">Rama interna</th><td>Probablemente el interaritenoideo. [[K5 s. 37]]</td><td>Interior de la laringe hasta las cuerdas vocales. [[K5 s. 37]]</td></tr>
<tr><th scope="row">Rama externa</th><td>Cricotiroideo. [[K5 s. 37]]</td><td>—</td></tr>
<tr><th scope="row">Recurrente</th><td>Músculos intrínsecos, salvo el cricotiroideo. [[K5 s. 37]]</td><td>Mucosa situada bajo las cuerdas vocales. [[K5 s. 37]]</td></tr>
</tbody></table></div>
<p>En el cuello, el lóbulo lateral del tiroides cubre el nervio. [[K5 s. 37]] La arteria tiroidea inferior se acerca a la glándula pasando por detrás de la carótida común hacia la línea media. [[K5 s. 37]] El nervio puede encontrarse por delante de la arteria, por detrás o entre sus ramas terminales. [[K5 s. 37–38]] A la derecha, las tres relaciones son igual de probables; a la izquierda, el nervio está con más frecuencia por detrás de la arteria. [[K5 s. 37]] Como una glándula enferma puede desplazar el nervio de su sitio, el riesgo de lesión en la tiroidectomía es especialmente importante. [[K5 s. 37]]</p>
<h3>¿Cuándo pensar en causas ajenas al cuello?</h3>
<p>Además de la cirugía, en el cuello pueden afectar al nervio recurrente el aumento de tamaño maligno y, a veces, benigno del tiroides, el aumento de tamaño de los ganglios linfáticos y el traumatismo cervical. [[K5 s. 38]] En el lado izquierdo, las relaciones adicionales dentro del tórax amplían las posibles causas. [[K5 s. 38]]</p>
<ul class="an01c-iliskiler">
<li><b>Masa.</b> Una neoplasia maligna de pulmón o de esófago, ganglios linfáticos malignos o inflamatorios y un aneurisma del cayado aórtico pueden afectar al nervio. [[K5 s. 38]]</li>
<li><b>Corazón y grandes vasos.</b> En la estenosis mitral, la aurícula izquierda muy dilatada puede empujar hacia arriba la arteria pulmonar izquierda, y el nervio puede quedar atrapado entre la arteria y el cayado aórtico. [[K5 s. 38]] Al rodear el cayado por debajo, el nervio discurre en un plano inmediatamente profundo respecto al conducto arterioso. Esto explica que a veces se lesione durante la ligadura del conducto arterioso persistente. [[K5 s. 38]]</li>
<li><b>Frecuencia.</b> La parálisis recurrente izquierda es el doble de frecuente que la derecha. [[K5 s. 38]] Aproximadamente el 25% de las parálisis recurrentes son idiopáticas, y la neuritis periférica es una explicación posible. [[K5 s. 38]]</li>
</ul>
<h3>Voz y respiración tras la tiroidectomía</h3>
<p><b>En la parálisis recurrente unilateral,</b> la cuerda inmóvil del mismo lado queda cerca de la línea media y por debajo de la cuerda contraria, porque los músculos paralizados tiran de ella hacia abajo. [[K5 s. 38]] La disfonía leve suele compensarse con la aducción excesiva de la cuerda sana. [[K5 s. 38]] <b>En la parálisis bilateral,</b> se pierde por completo la potencia vocal y las cuerdas, que se agitan una hacia otra sobre todo en la inspiración, producen una obstrucción en forma de válvula, disnea grave y un estridor inspiratorio evidente. [[K5 s. 38]]</p>
<p><b>Otras causas de obstrucción.</b> Sobre todo en el cáncer de tiroides, el traumatismo directo de los cartílagos traqueales puede causar traqueomalacia. [[K5 s. 38]] La hemorragia por debajo de la fascia envolvente también puede comprimir la tráquea desde fuera. [[K5 s. 38]] Si los cartílagos están intactos, es muy raro que un bocio benigno comprima lo suficiente como para impedir la intubación, y la tráquea se aplana y se ensancha con la intubación. [[K5 s. 38]]</p>
<p>En la hemorragia dentro de una glándula íntegra, la causa más probable de la obstrucción es el edema laríngeo. [[K5 s. 39]] Tras la tiroidectomía, como los planos fasciales están alterados, la hemorragia puede estrechar la vía aérea tanto por compresión de la tráquea como por edema laríngeo. [[K5 s. 39]] En las primeras 24 h, en la laringoscopia suele verse cierto edema en las cuerdas falsas. [[K5 s. 39]] El traumatismo externo de la laringe durante la operación y la lesión del drenaje venoso y linfático son explicaciones posibles. [[K5 s. 39]]</p>
</section>

<section class="wrap blk ders-sec" id="an01c-gorunum">
<h2>Dirección de la mirada en la laringoscopia y estructuras que se ven</h2>
<p class="intro">Empiece por la base de la lengua, reconozca las valléculas y la cara anterior de la epiglotis y, después, localice la entrada de la laringe y, en su profundidad, las cuerdas vocales verdaderas. [[K5 s. 39]]</p>
<div class="viz"><div data-viz="an01c_glottis"></div><p class="viz-cap" aria-live="polite"></p></div>
<p>En el modelo que K5 describe para la laringoscopia directa y el paso del tubo, la flexión del cuello acerca los ejes de la orofaringe y de la laringe, mientras que el eje de la boca permanece perpendicular a ellos. [[K5 s. 39]] Cuando se da a la cabeza la extensión completa en la articulación atlantooccipital, la boca se alinea también en la misma dirección y la nariz apunta hacia delante y arriba. [[K5 s. 39]] El libro compara esta postura con la posición de la cabeza de quien huele aire fresco o se inclina hacia una jarra de cerveza llena. [[K5 s. 39]]</p>
<ul class="an01c-iliskiler">
<li><b>Parte anterior de la entrada.</b> Localice el tubérculo prominente de la cara posterior de la epiglotis. [[K5 s. 39]]</li>
<li><b>Lados de la entrada.</b> Los pliegues ariepiglóticos se dirigen desde el lateral de la epiglotis hacia atrás y adentro. [[K5 s. 39]] El borde delgado anterior se engruesa por detrás, donde contiene los cartílagos cuneiforme y corniculado. [[K5 s. 39]]</li>
<li><b>Glotis.</b> Las cuerdas, pálidas y brillantes, se extienden desde el extremo anterior común, en el ángulo tiroideo, hasta las dos apófisis vocales posteriores. [[K5 s. 39]] La rima de la glotis, entre ellas, forma un triángulo cuyo vértice apunta hacia delante y, en su profundidad, pueden distinguirse los dos o tres primeros anillos traqueales. [[K5 s. 39]]</li>
</ul>
<p>Una mandíbula poco desarrollada y un mentón retraído pueden dificultar la intubación oral, sobre todo si es corta también la distancia entre el ángulo de la mandíbula y el cartílago tiroides. [[K5 s. 40]] Una lengua voluminosa oculta la epiglotis bajo ella y resulta más difícil colocar la punta de la pala en la vallécula. [[K5 s. 40]]</p>
</section>

<section class="wrap blk ders-sec" id="an01c-derece">
<h2>Clasificación de la visión laringoscópica</h2>
<div class="viz"><div data-viz="an01c_derece"></div><p class="viz-cap" aria-live="polite"></p></div>
<p><b>Cormack–Lehane</b> clasifica y registra la visión obtenida en la laringoscopia directa y es hoy el sistema más utilizado. [[K5 s. 41]] <b>Mallampati</b>, en cambio, valora de antemano la probable dificultad de la intubación a partir de las estructuras que se ven cuando la persona abre la boca por completo, y emplea cuatro clases. [[K5 s. 41–42]]</p>
</section>

<section class="wrap blk ders-sec" id="an01c-p1"><h2>Part I · ¿Verdadero o falso?</h2>
<p>Responda cada afirmación por separado y, después, abra la justificación.</p>
<div data-viz="mtf" data-q="an01c-1"></div><div data-viz="mtf" data-q="an01c-2"></div><div data-viz="mtf" data-q="an01c-3"></div></section>
<section class="wrap blk ders-sec" id="an01c-p2"><h2>Part II · SOE 1 · Anatomía aplicada</h2>
<div class="card soe-soru"><h3>Pregunta inicial</h3><p>Tras una tiroidectomía, el paciente presenta disfonía. ¿Cómo localiza la laringe en la cara anterior del cuello? Discuta qué nervio se ha lesionado a partir de la función muscular y de la visión laringoscópica.</p></div>
<h3>Esquema de respuesta</h3>
<ol class="iskelet">
<li>En la línea media, se desciende desde la escotadura tiroidea hasta la prominencia tiroidea, el espacio cricotiroideo blando situado debajo y el arco anterior duro del cricoides. [[K5 s. 24–26]]</li>
<li>Si se lesiona la rama externa, situada en un plano profundo respecto a los vasos del polo superior, falla la función de tensado de la cuerda por el cricotiroideo, y la voz puede mejorar por la compensación del músculo contralateral. [[K5 s. 35–37]]</li>
<li>El nervio recurrente muestra una relación variable con la arteria tiroidea inferior, en un plano profundo respecto al lóbulo lateral del tiroides. [[K5 s. 37]]</li>
<li>En la parálisis recurrente unilateral, la cuerda del mismo lado está inmóvil, cerca de la línea media y por debajo de la cuerda contraria. [[K5 s. 38]]</li>
<li>En la parálisis bilateral se esperan estridor inspiratorio y disnea grave; en la obstrucción postoperatoria deben considerarse además la hemorragia, el edema y la traqueomalacia. [[K5 s. 38–39]]</li>
</ol>
<p class="note"><b>Dibuje.</b> Marque, desde delante, el tiroides y el cricoides y, entre ellos, el ligamento cricotiroideo. [[K5 s. 25–26]] En el segundo dibujo, mirando desde arriba, muestre la abertura triangular en la inspiración, la unión anterior y las apófisis vocales posteriores. [[K5 s. 39]]</p>
<h3>Posibles preguntas adicionales</h3><ul class="an01c-iliskiler"><li>¿A qué rama llega el anestésico tópico aplicado en la fosa piriforme?</li><li>¿Cómo influyen las relaciones anatómicas del nervio recurrente izquierdo en el tórax en las posibles causas de parálisis?</li><li>¿Dónde se inserta el único músculo que separa las cuerdas vocales?</li><li>¿Cómo registra una laringoscopia en la que solo ve la epiglotis?</li></ul>
</section>
<section class="wrap blk ders-sec" id="an01c-ozet"><h2>Resumen</h2>
<ul class="ozet">
<li>El arco anterior estrecho del cricoides es una referencia anatómica de superficie para la cirugía, y su lámina ancha posterior sostiene los aritenoides. [[K5 s. 25–26]]</li>
<li>La cuerda falsa se sostiene con el ligamento vestibular y la verdadera con el ligamento vocal, y entre ellas se extiende el seno laríngeo. [[K5 s. 29]]</li>
<li>En la inspiración, el único abductor es el cricoaritenoideo posterior, y el músculo que tensa la cuerda en la fonación es el cricotiroideo. [[K5 s. 35]]</li>
<li>El nivel de la cuerda vocal corresponde a la división superior-inferior de la inervación sensitiva y del drenaje linfático. [[K5 s. 36–37]]</li>
<li>El nervio recurrente gira por debajo de la arteria subclavia en el lado derecho y por debajo del cayado aórtico en el izquierdo. [[K5 s. 37]]</li>
<li>La parálisis recurrente bilateral puede causar obstrucción glótica en la inspiración. [[K5 s. 38]]</li>
</ul><div data-viz="tamam" data-modul="anatomi" data-bolum="01c"></div>
<nav class="ders-gec"><a href="#/dersler/anatomi/01b">← Faringe y deglución</a><a href="#/dersler/anatomi/01d">Siguiente: Tráquea, bronquios principales, pleura y pared torácica →</a></nav></section>`,
};
