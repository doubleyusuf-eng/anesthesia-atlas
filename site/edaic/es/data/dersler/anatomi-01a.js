VERI.sorular = VERI.sorular || {};
VERI.sorular['an01a-1'] = {
  no: 1, kok: 'Boca y paladar', kagit: 'Paper A · Anatomía', kaynak: '[[K5 s. 3–6]]',
  onermeler: [
    { t: 'El conducto parotídeo se abre junto al frenillo lingual.', d: false, n: 'La papila parotídea está frente al segundo molar superior, mientras que los orificios de los conductos submandibulares están a ambos lados del frenillo. [[K5 s. 3]]' },
    { t: 'El tendón del tensor del velo del paladar cambia de dirección alrededor del hámulo.', d: true, n: 'El tendón gira hacia dentro y se une a la aponeurosis palatina. [[K5 s. 5]]' },
    { t: 'El elevador del velo del paladar recibe sus fibras motoras del nervio mandibular.', d: false, n: 'El músculo inervado por el nervio mandibular es el tensor del velo del paladar, y al elevador le llegan fibras por el plexo faríngeo. [[K5 s. 6]]' },
    { t: 'El rodete de Passavant se forma a la altura de C2.', d: true, n: 'Las fibras superiores del constrictor superior forman un rodete transversal en las paredes posterior y lateral de la faringe. [[K5 s. 6]]' },
    { t: 'La úvula bífida es una fisura palatina completa.', d: false, n: 'Una fisura parcial puede afectar solo a la úvula. [[K5 s. 6]]' },
  ],
};
VERI.sorular['an01a-2'] = {
  no: 2, kok: 'Cornetes y senos paranasales', kagit: 'Paper A · Anatomía', kaynak: '[[K5 s. 8–10]]',
  onermeler: [
    { t: 'El cornete inferior es un hueso independiente.', d: true, n: 'Los cornetes superior y medio se desarrollan a partir del laberinto etmoidal, mientras que el cornete inferior es un hueso aparte. [[K5 s. 8]]' },
    { t: 'Las celdillas etmoidales posteriores se abren en el meato medio.', d: false, n: 'El grupo posterior drena en el meato superior y el grupo medio, en la bula etmoidal del meato medio. [[K5 s. 8]]' },
    { t: 'El ostium maxilar se sitúa en la parte alta de la pared medial del seno.', d: true, n: 'Por estar el orificio tan alto, el drenaje del antro depende del movimiento de los cilios. [[K5 s. 9–10]]' },
    { t: 'El conducto nasolagrimal se abre en el extremo anterior del meato inferior.', d: true, n: 'Las lágrimas llegan por el conducto nasolagrimal, el único que desemboca a este nivel. [[K5 s. 9]]' },
    { t: 'El tamaño del arco superciliar indica la extensión del seno frontal.', d: false, n: 'No existe relación entre la extensión del seno y el tamaño del arco superciliar. [[K5 s. 10]]' },
  ],
};
VERI.sorular['an01a-3'] = {
  no: 3, kok: 'Sensibilidad nasal y vía aérea', kagit: 'Paper A · Anatomía', kaynak: '[[K5 s. 11–15]]',
  onermeler: [
    { t: 'El nervio etmoidal anterior no inerva la cara externa de la punta de la nariz.', d: false, n: 'Al salir de la cavidad nasal recibe el nombre de nervio nasal externo y transporta la sensibilidad de las caras interna y externa de la punta cartilaginosa. [[K5 s. 12]]' },
    { t: 'El área de Little está en la parte anteroinferior del tabique.', d: true, n: 'Esta zona, situada justo dentro del vestíbulo, es el origen de alrededor del 90% de las epistaxis. [[K5 s. 11]]' },
    { t: 'Puede obstruirse la fosa nasal del mismo lado que el bloqueo simpático cervical.', d: true, n: 'La pérdida de función de las fibras vasoconstrictoras simpáticas puede causar obstrucción del mismo lado. [[K5 s. 14]]' },
    { t: 'La intubación traqueal reduce la resistencia espiratoria natural.', d: true, n: 'La intubación reduce la resistencia de las vías aéreas superiores, de alrededor de 1–2 cmH₂O. [[K5 s. 13]]' },
    { t: 'La hipertrofia del extremo posterior del cornete inferior puede dificultar el paso del tubo nasal.', d: true, n: 'Al seguir el suelo, el tubo puede encontrar resistencia en el extremo posterior hipertrófico. [[K5 s. 14]]' },
  ],
};

SAYFALAR['dersler/anatomi/01a'] = {
  grup: 'dersler', eyebrow: 'Anatomía · Capítulo 1 · Lección 01a', baslik: 'Boca, paladar y nariz',
  lede: 'Al elevar la lengua se ven los conductos salivales del suelo de la boca y, al bajarla, los arcos del paladar. [[K5 s. 3–4]] En la nariz, los cornetes ayudan a localizar tanto los niveles donde se abren los senos como el trayecto por el que pasará el tubo nasal. [[K5 s. 8–9]] [[K5 s. 14]]',
  html: `
<nav class="wrap ders-nav" aria-label="En esta lección">
<button type="button" data-scroll="an01a-agiz"><span>01</span>Boca</button>
<button type="button" data-scroll="an01a-damak"><span>02</span>Paladar</button>
<button type="button" data-scroll="an01a-burun"><span>03</span>Paredes nasales</button>
<button type="button" data-scroll="an01a-sinus"><span>04</span>Drenaje de los senos</button>
<button type="button" data-scroll="an01a-antrum"><span>05</span>Relaciones de los senos</button>
<button type="button" data-scroll="an01a-duyu"><span>06</span>Vasos y sensibilidad</button>
<button type="button" data-scroll="an01a-hava"><span>07</span>Aire y tubo</button>
<button type="button" data-scroll="an01a-p1"><span>08</span>Part I</button>
<button type="button" data-scroll="an01a-p2"><span>09</span>Part II</button>
<button type="button" data-scroll="an01a-ozet"><span>10</span>Resumen</button>
</nav>
<section class="wrap blk ders-sec an01a-icerik" id="an01a-agiz">
<h2>¿Dónde se busca cada orificio en la exploración de la boca?</h2>
<p class="intro">Las arcadas dentarias son el punto de partida para distinguir el vestíbulo, situado tras los labios y las mejillas, de la cavidad bucal propiamente dicha. [[K5 s. 3]]</p>
<div class="viz"><div class="viz-head"><h3>Suelo de la boca con la lengua elevada</h3></div><div data-viz="an01a_taban"></div><p class="viz-cap" aria-live="polite"></p></div>
<div class="tbl-wrap"><table class="tbl"><thead><tr><th scope="col">Región</th><th scope="col">Límite que se observa en la exploración</th></tr></thead><tbody>
<tr><th scope="row">Vestíbulo</th><td>Su límite externo son los labios y las mejillas, y el interno, los dientes y las encías. [[K5 s. 3]]</td></tr>
<tr><th scope="row">Cavidad bucal</th><td>Por dentro del vestíbulo se pasa a la cavidad bucal propiamente dicha. [[K5 s. 3]] Por delante se encuentran las arcadas alveolares del maxilar y la mandíbula con los dientes, por arriba el paladar duro y blando, y por detrás el istmo orofaríngeo. [[K5 s. 3]]</td></tr>
<tr><th scope="row">Suelo</th><td>Siga los dos tercios anteriores de la lengua y el tramo en que la mucosa lingual se pliega hacia delante, hacia la mandíbula. [[K5 s. 3]]</td></tr>
</tbody></table></div>
<p>El tono en reposo de los músculos faciales mantiene la mejilla próxima a los dientes. [[K5 s. 3]] En la parálisis del nervio facial (VII) la mejilla se aleja, y en el vestíbulo ensanchado se acumulan alimentos y bebidas, que pueden escurrirse por la boca. [[K5 s. 3]]</p>
<aside class="note plain"><b>Nota del Atlas.</b> K5 afirma que el vestíbulo se comunica con la cavidad bucal propiamente dicha a través de la abertura de la boca. [[K5 s. 3]] En rigor, la abertura de la boca comunica el exterior con el vestíbulo, y este se comunica con la cavidad bucal propiamente dicha por los espacios interdentales y por detrás de los últimos molares.</aside>
<h3>Siga el flujo de saliva</h3>
<ul class="ozet">
<li><b>Glándula submandibular.</b> Al elevar la lengua ante un espejo y presionar la glándula bajo el ángulo mandibular, se puede ver salir saliva por el orificio del conducto de Wharton, en el extremo anterior del pliegue sublingual. [[K5 s. 3–4]]</li>
<li><b>Glándula sublingual.</b> El pliegue que la cubre se extiende hacia atrás y hacia fuera desde el orificio del conducto submandibular. [[K5 s. 3]] No busque un único orificio sublingual. La mayoría de los conductos se abren en pequeños orificios a lo largo del pliegue, y algunos desembocan en el conducto de Wharton. [[K5 s. 3]]</li>
<li><b>Parótida.</b> Al separar la mejilla hacia fuera y presionar la glándula del mismo lado, se puede ver salir saliva por la pequeña papila situada frente al segundo molar superior. [[K5 s. 3]]</li>
</ul>
<p>En un corte coronal del suelo de la boca se identifican la lengua, el geniogloso, el hiogloso, el geniohioideo, el milohioideo y el vientre anterior del digástrico. [[K5 s. 5]] En el mismo corte se encuentran también la glándula sublingual, la glándula submandibular y su conducto, la arteria lingual y el nervio lingual. [[K5 s. 5]]</p>
<details class="an01a-muayene"><summary>Exploración · ¿Por qué se acumula la comida en la mejilla?</summary><p>En la exploración, mire el espacio entre la mejilla y los dientes. Que este espacio quede abierto señala una región distinta del frenillo, visible en la línea media al elevar la lengua, y del suelo donde desembocan los conductos. [[K5 s. 3–4]] En la parálisis del nervio facial (VII) puede perderse el tono de los músculos faciales que mantiene la mejilla cerca de los dientes. [[K5 s. 3]] Por ello, en el vestíbulo ensanchado pueden quedar restos de comida y el líquido acumulado puede escurrirse por los labios. [[K5 s. 3]]</p></details>
</section>

<section class="wrap blk ders-sec an01a-icerik" id="an01a-damak">
<h2>Del paladar duro al paladar móvil</h2>
<p class="intro">El paladar blando, que cuelga del borde posterior del paladar duro, ayuda a separar la nasofaringe de la boca durante la deglución y el habla. [[K5 s. 3]] [[K5 s. 6]]</p>
<div class="viz"><div class="viz-head"><h3>Úvula, arcos palatinos y amígdala</h3></div><div data-viz="an01a_agiz"></div><p class="viz-cap" aria-live="polite"></p></div>
<ul class="ozet">
<li><b>Paladar duro.</b> Las apófisis palatinas de los maxilares y las láminas horizontales de los huesos palatinos forman el techo óseo. [[K5 s. 3]] La mucosa de epitelio plano estratificado está firmemente adherida al periostio, y en cirugía ambos se levantan juntos como mucoperiostio. [[K5 s. 3]]</li>
<li><b>Grosor del mucoperiostio.</b> Es delgado en la línea media y grueso en las zonas laterales, donde abundan las pequeñas glándulas salivales palatinas. [[K5 s. 3]] De estas glándulas rara vez puede originarse un tumor mixto de glándula salival. [[K5 s. 3]]</li>
<li><b>Paladar blando.</b> Su borde libre lleva la úvula en el centro y se une a la pared de la faringe a los lados. [[K5 s. 3]] Su cara bucal está cubierta por epitelio plano estratificado, y la cara posterior, que mira a la nasofaringe, por epitelio cilíndrico ciliado. [[K5 s. 3]] Bajo el epitelio, las glándulas mucosas y serosas, incluidas en tejido linfoide, forman una capa gruesa. [[K5 s. 3]]</li>
</ul>
<p>El soporte fibroso del paladar blando es la aponeurosis palatina. [[K5 s. 5]] Se inserta en el borde posterior del paladar duro y se continúa a cada lado con el tendón del tensor del velo del paladar. Incluso podría ser una expansión de este tendón. [[K5 s. 5]]</p>
<div class="tbl-wrap"><table class="tbl"><thead><tr><th scope="col">Músculo</th><th scope="col">Inserción y trayecto</th><th scope="col">Acción o hallazgo clínico</th></tr></thead><tbody>
<tr><th scope="row">Tensor del velo del paladar</th><td>Nace en la fosa escafoidea, en la base de la lámina pterigoidea medial, en la cara externa del cartílago de la trompa de Eustaquio y en la cara interna de la espina del esfenoides. [[K5 s. 5]] Desciende por fuera del constrictor superior y de la lámina medial. [[K5 s. 5]] Su tendón atraviesa la faringe, gira hacia dentro alrededor del hámulo y llega a la aponeurosis. [[K5 s. 5]]</td><td>Tensa y aplana el paladar. [[K5 s. 5]]</td></tr>
<tr><th scope="row">Elevador del velo del paladar</th><td>Desde la cara inferior del peñasco del temporal y la cara interna de la trompa de Eustaquio llega a la cara superior del paladar y se une al músculo del lado opuesto. [[K5 s. 5]]</td><td>Eleva el paladar. [[K5 s. 5]]</td></tr>
<tr><th scope="row">Palatogloso</th><td>Desciende desde el paladar blando hasta el lateral de la lengua dentro del pliegue palatogloso. [[K5 s. 5]]</td><td>Aproxima los dos pliegues palatoglosos. [[K5 s. 5]]</td></tr>
<tr><th scope="row">Palatofaríngeo</th><td>Desciende desde el paladar blando hasta la pared lateral de la faringe dentro del pliegue palatofaríngeo, y algunas fibras se insertan en el borde posterior del cartílago tiroides. [[K5 s. 5]]</td><td>Aproxima los dos pliegues palatofaríngeos. [[K5 s. 5]]</td></tr>
<tr><th scope="row">Músculo de la úvula</th><td>Nace de la aponeurosis, a la altura de la espina nasal posterior del hueso palatino, y se inserta en la úvula. [[K5 s. 5]]</td><td>Si se lesionan las fibras de la raíz craneal del nervio accesorio que viajan con el vago, la úvula se desvía hacia arriba y hacia el lado sano. [[K5 s. 5]]</td></tr>
</tbody></table></div>
<p>El tensor del velo del paladar recibe sus fibras motoras del nervio mandibular (V3) a través del ganglio ótico. [[K5 s. 6]] A los otros cuatro músculos llegan fibras de la raíz craneal del nervio accesorio por el vago y el plexo faríngeo. [[K5 s. 6]]</p>
<p>En la deglución y la fonación también participan en el cierre las fibras superiores del constrictor superior. [[K5 s. 6]] A la altura de C2 se forma en las paredes posterior y lateral de la faringe el rodete transversal de Passavant. [[K5 s. 6]] En la parálisis del paladar o en la fisura palatina extensa la voz es nasal y los alimentos pueden refluir hacia la nariz. [[K5 s. 6]]</p>
<h3>Extensión de la fisura</h3>
<p>La fusión del premaxilar central con las dos apófisis maxilares laterales puede fallar en grados variables. [[K5 s. 6]] El premaxilar suele llevar cuatro incisivos y, a veces, solo dos. [[K5 s. 6]]</p>
<ul class="ozet">
<li>La fisura completa pasa por uno o ambos lados del premaxilar; en la fisura bilateral el premaxilar se desplaza hacia delante y produce una deformidad evidente. [[K5 s. 6]]</li>
<li>La fisura parcial del paladar posterior puede limitarse a una úvula bífida, o extenderse al paladar blando o a la parte posterior del paladar duro. [[K5 s. 6]]</li>
</ul>
<details class="an01a-muayene"><summary>Exploración · Si la úvula se desvía hacia arriba y hacia un lado, ¿qué lado cree que está afectado?</summary><p>Siga las fibras motoras del músculo de la úvula desde la raíz craneal del nervio accesorio por el vago y el plexo faríngeo. [[K5 s. 5–6]] En la lesión unilateral la úvula se desvía hacia arriba y hacia el lado opuesto, por lo que el lado afectado es el contrario a la desviación. [[K5 s. 5]] Al valorar la deglución y la fonación, no se limite a la posición de la úvula. En la separación de la nasofaringe de la boca participa, junto con los músculos del paladar, el rodete de Passavant de las paredes posterior y lateral de la faringe. [[K5 s. 6]]</p></details>
</section>

<section class="wrap blk ders-sec an01a-icerik" id="an01a-burun">
<h2>Del vestíbulo a la coana</h2>
<p class="intro">El aire que entra por la nariz externa atraviesa las dos cavidades que separa el tabique y llega a la nasofaringe por las coanas posteriores. [[K5 s. 6–7]]</p>
<div class="viz"><div class="viz-head"><h3>Pared externa de la cavidad nasal derecha</h3></div><div data-viz="an01a_konka"></div><p class="viz-cap" aria-live="polite"></p></div>
<p>El esqueleto superior de la nariz externa lo forman los huesos nasales, la porción nasal del frontal y las apófisis frontales de los maxilares. [[K5 s. 7]] Por debajo hay cartílagos, y en el centro, el cartílago septal, que actúa de soporte. [[K5 s. 7]] En el borde externo del ala nasal hay una pequeña zona de tejido graso fibroso. [[K5 s. 7]]</p>
<div class="tbl-wrap"><table class="tbl"><thead><tr><th scope="col">En cada mitad de la nariz</th><th scope="col">Límites de delante atrás y de arriba abajo</th></tr></thead><tbody>
<tr><th scope="row">Entrada y salida</th><td>El ligero ensanchamiento inmediatamente detrás de la narina es el vestíbulo, y en su parte inferior hay pelos duros y rectos. [[K5 s. 7]] La abertura nasal posterior es la coana. [[K5 s. 7]]</td></tr>
<tr><th scope="row">Techo</th><td>Los huesos nasal y frontal se elevan hacia arriba y atrás en el puente de la nariz. [[K5 s. 7]] Siguen la lámina cribosa horizontal y, en la parte más posterior, el cuerpo del esfenoides, inclinado hacia abajo. [[K5 s. 7]]</td></tr>
<tr><th scope="row">Suelo</th><td>La apófisis palatina del maxilar y la lámina horizontal del hueso palatino forman un suelo cóncavo en sentido transversal y, más levemente, de delante atrás. [[K5 s. 7]]</td></tr>
<tr><th scope="row">Pared interna</th><td>Los componentes del tabique son el cartílago septal, la lámina perpendicular del etmoides y el vómer. [[K5 s. 7]]</td></tr>
<tr><th scope="row">Pared externa</th><td>Arriba está la cara del laberinto etmoidal que mira a la nariz, abajo y delante la cara nasal del maxilar, y detrás la lámina perpendicular del hueso palatino. [[K5 s. 8]] Cada uno de los tres cornetes se curva sobre su propio meato. [[K5 s. 8]]</td></tr>
</tbody></table></div>
<p>Al observar la pared lateral de arriba abajo, siga los cornetes superior y medio hasta la cara interna del laberinto etmoidal. [[K5 s. 8]] Ambos se desarrollan a partir de este hueso, mientras que el cornete inferior es un hueso independiente. [[K5 s. 8]]</p>
<h3>¿Cómo obstruye ambos lados la desviación del tabique?</h3>
<p>Aproximadamente el 75% de los adultos tiene cierto grado de desviación, y la curvatura casi siempre se localiza en la parte anterior del tabique. [[K5 s. 7–8]] Según K5, en casi todos los casos el origen es probablemente traumático, y un traumatismo leve en la infancia, incluso durante el parto, puede bastar. [[K5 s. 7–8]]</p>
<p>El pequeño desplazamiento del cartílago suele hacerse evidente cuando empieza la dentición definitiva y la cara crece con rapidez. [[K5 s. 8]] Su mayor frecuencia en varones apoya el origen traumático. [[K5 s. 8]] Una curvatura en S o la hipertrofia compensadora de los cornetes del lado opuesto puede obstruir ambas fosas. [[K5 s. 8]]</p>
<details class="an01a-muayene"><summary>Lea el corte · ¿Qué hay justo debajo del suelo de la nariz?</summary><p>Si avanza hacia atrás a lo largo de la apófisis palatina del maxilar, pasa a la lámina horizontal del hueso palatino. [[K5 s. 7]] La cara inferior de esos mismos dos huesos corresponde al paladar duro, en el techo de la cavidad bucal. [[K5 s. 3]] Sobre esta pared común está el suelo por donde seguirá el tubo nasal, y debajo, la mucosa bucal, que en cirugía puede levantarse junto con el periostio. [[K5 s. 3]] [[K5 s. 14]]</p></details>
</section>

<section class="wrap blk ders-sec an01a-icerik" id="an01a-sinus">
<h2>¿Dónde desemboca cada cavidad?</h2>
<p class="intro">Los senos paranasales son bolsas que se desarrollan a partir de la pared lateral de la nariz y se abren a la cavidad nasal. [[K5 s. 9]]</p>
<h3>Del cornete al orificio</h3>
<div class="tbl-wrap"><table class="tbl"><thead><tr><th scope="col">Lugar de la pared lateral que hay que observar</th><th scope="col">¿Qué drena aquí?</th></tr></thead><tbody>
<tr><th scope="row">Por encima y por detrás del cornete superior</th><td>Para buscar el seno esfenoidal, suba por encima del meato superior e identifique el receso esfenoetmoidal. [[K5 s. 8]]</td></tr>
<tr><th scope="row">Meato superior</th><td>Las celdillas etmoidales posteriores se abren en el meato situado bajo el cornete superior. [[K5 s. 8]]</td></tr>
<tr><th scope="row">Meato medio</th><td>A este nivel drenan el seno maxilar, las celdillas etmoidales anteriores y medias y el seno frontal. [[K5 s. 8–9]] El conducto frontonasal llega al infundíbulo en aproximadamente la mitad de los casos y, en el resto, entra directamente en el extremo anterior del meato medio. [[K5 s. 8–9]]</td></tr>
<tr><th scope="row">Meato inferior</th><td>Por el único orificio del extremo anterior llegan las lágrimas, y la estructura que desemboca aquí es el conducto nasolagrimal. [[K5 s. 9]]</td></tr>
</tbody></table></div>
<div class="viz"><div class="viz-head"><h3>Orificios de los senos y del conducto bajo los cornetes</h3></div><div data-viz="an01a_drenaj"></div><p class="viz-cap" aria-live="polite"></p></div>
<p>El receso esfenoetmoidal está entre el cornete superior, corto, y la cara anterior del cuerpo del esfenoides. [[K5 s. 8]] En el meato medio, las celdillas etmoidales medias forman la prominencia de la bula etmoidal y se abren en su superficie. [[K5 s. 8]] El hiato semilunar, bajo la bula, se curva hacia delante y forma el infundíbulo, donde drenan las celdillas etmoidales anteriores. [[K5 s. 8]]</p>
<p>El tamaño y la extensión de los senos varían de una persona a otra, y los dos lados rara vez son simétricos. [[K5 s. 9]] En el recién nacido existen esbozos de los senos maxilar y esfenoidal. [[K5 s. 9]] Los demás senos se hacen evidentes hacia los 7–8 años, con la erupción de los dientes definitivos y el alargamiento de la cara, y todos los senos alcanzan su tamaño definitivo solo en la adolescencia. [[K5 s. 9]]</p>
</section>

<section class="wrap blk ders-sec an01a-icerik" id="an01a-antrum">
<h2>Relaciones de los senos</h2>
<p class="intro">El antro de Highmore, el seno más grande, tiene forma de pirámide dentro del cuerpo del maxilar. [[K5 s. 9]] La base de la pirámide se apoya en la pared lateral de la nariz y el vértice se dirige hacia fuera, hacia la apófisis cigomática. [[K5 s. 9]]</p>
<div class="viz"><div class="viz-head"><h3>Relaciones anatómicas del seno maxilar</h3></div><div data-viz="an01a_antrum"></div><p class="viz-cap" aria-live="polite"></p></div>
<ul class="ozet">
<li><b>Pared inferior.</b> El seno se extiende hasta la apófisis alveolar, que está unos 1,25 cm por debajo del suelo de la nariz. [[K5 s. 9]] Al menos las raíces del primer y el segundo molar forman un abultamiento. [[K5 s. 9]] El número es variable: todos los caninos, premolares y molares pueden dejar huella, y una o varias raíces pueden perforar el suelo. [[K5 s. 9]]</li>
<li><b>Techo.</b> La lámina orbitaria del maxilar contiene además el conducto por donde pasa la rama infraorbitaria del nervio maxilar. [[K5 s. 9]]</li>
<li><b>Pared interna.</b> Como el orificio que comunica con el meato medio está en posición alta, el drenaje depende de los cilios de la pared. [[K5 s. 9–10]] Puede haber uno o más orificios accesorios que se abren al meato medio. [[K5 s. 10]]</li>
</ul>
<div class="tbl-wrap"><table class="tbl"><thead><tr><th scope="col">Otros senos</th><th scope="col">Localización y variabilidad</th></tr></thead><tbody>
<tr><th scope="row">Esfenoidal</th><td>Los senos esfenoidales se sitúan uno junto a otro en el cuerpo del esfenoides y a veces se extienden al basiesfenoides y a las apófisis clinoides. [[K5 s. 10]] Rara vez tienen el mismo tamaño y sus tabiques suelen estar incompletos. [[K5 s. 10]]</td></tr>
<tr><th scope="row">Frontal</th><td>Se encuentran en el hueso frontal, por encima de las órbitas y de la raíz de la nariz. [[K5 s. 10]] Su tamaño suele ser diferente, los tabiques pueden ser incompletos y su extensión no puede deducirse del tamaño de los arcos superciliares. [[K5 s. 10]]</td></tr>
<tr><th scope="row">Etmoidal</th><td>Unas 8–10 celdillas aéreas cuelgan del borde externo de la lámina cribosa y, por fuera, están limitadas por la lámina orbitaria del etmoides. [[K5 s. 10]] En la parte superior de la pared lateral de la nariz, tabiques óseos separan las celdillas en grupos anterior, medio y posterior. [[K5 s. 10]]</td></tr>
</tbody></table></div>
<p>Al examinar la pared lateral, distinga dos orificios. [[K5 s. 9]] El conducto nasolagrimal se abre en el extremo anterior del meato inferior, mientras que el orificio de la trompa de Eustaquio se ve en la figura como un orificio distinto, por detrás. [[K5 s. 9]]</p>
<p>En un corte coronal se observa la relación entre la cresta de gallo, el tabique y el paladar duro de la línea media y, a los lados, la órbita, las celdillas etmoidales, los cornetes y el antro maxilar. [[K5 s. 10]]</p>
<details class="an01a-muayene"><summary>Lea el corte · ¿Están la raíz de un molar y el ostium del seno a la misma altura?</summary><p>Primero localice la raíz y después siga hacia arriba la pared interna del seno. Mientras las raíces de los molares forman un abultamiento en el suelo del seno, que se extiende hacia abajo hasta la apófisis alveolar, el ostium natural queda en la parte superior de la pared medial. [[K5 s. 9–10]] Por eso, para que el contenido del suelo se desplace hacia la nariz, es importante el funcionamiento de los cilios que tapizan la pared. [[K5 s. 10]] Al mirar hacia la órbita, el lugar donde buscar el nervio es el conducto infraorbitario del techo del seno. [[K5 s. 9]]</p></details>
</section>

<section class="wrap blk ders-sec an01a-icerik" id="an01a-duyu">
<h2>Distribución de vasos y nervios en la nariz</h2>
<p class="intro">En la parte anteroinferior del tabique, justo por dentro del vestíbulo nasal, confluyen vasos superficiales, y alrededor del 90% de las epistaxis se originan en esta área de Little. [[K5 s. 11]] [[K5 s. 13]]</p>
<div class="viz"><div class="viz-head"><h3>Del tabique a las conexiones venosas</h3></div><div data-viz="an01a_damar"></div><p class="viz-cap" aria-live="polite"></p></div>
<p>La mucosa que cubre los vasos es delgada en el área de Little, y los vasos pueden verse en la superficie. [[K5 s. 13]] El peligro de los forúnculos y otras infecciones dentro de la nariz o cerca de ella proviene de las conexiones de las venas con el interior del cráneo. [[K5 s. 11]]</p>
<h3>Área olfatoria y sensibilidad general</h3>
<p>El nervio olfatorio (I) se distribuye en un área especializada de unos 2 cm² en la parte más alta del tabique y de las paredes laterales. [[K5 s. 11]] La sensibilidad general la transportan las ramas nasociliares de la división oftálmica (V1) del trigémino y las ramas de su división maxilar (V2). [[K5 s. 11]]</p>
<div class="tbl-wrap"><table class="tbl"><thead><tr><th scope="col">Zona sensitiva</th><th scope="col">Siga el nervio</th></tr></thead><tbody>
<tr><th scope="row">Tabique</th><td>La mayor parte la inerva el nervio nasopalatino, que procede de V2 a través del ganglio pterigopalatino, y el ángulo posterosuperior, las ramas nasales posterosuperiores mediales de la misma procedencia. [[K5 s. 11]] La parte anterior depende de las ramas septales del nervio etmoidal anterior, rama del nervio nasociliar. [[K5 s. 11–12]]</td></tr>
<tr><th scope="row">Cornetes superior y medio</th><td>A este nivel, la sensibilidad de la pared lateral la transporta el nervio nasal posterosuperior lateral. [[K5 s. 12]]</td></tr>
<tr><th scope="row">Cornete inferior</th><td>El nervio alveolar anterosuperior se separa del nervio maxilar en el conducto infraorbitario. [[K5 s. 12]] El cornete inferior recibe ramas de este nervio y del nervio palatino mayor (anterior), procedente del ganglio pterigopalatino. [[K5 s. 12]]</td></tr>
<tr><th scope="row">Parte anterior de los cornetes y punta de la nariz</th><td>El nervio etmoidal anterior da una rama a la pared lateral anterior, sale entre el hueso nasal y el cartílago nasal superior y se distribuye por la cara externa como nervio nasal externo. [[K5 s. 12]] Así transporta la sensibilidad de las caras interna y externa de la punta cartilaginosa. [[K5 s. 12]]</td></tr>
<tr><th scope="row">Reconocimiento de las ramas palatinas</th><td>En el dibujo que muestra los nervios de la pared lateral, la rama palatina anterior se designa como nervio palatino mayor y las ramas palatinas posteriores como nervios palatinos menores. [[K5 s. 12]] En la misma vista también se señala la terminación del nervio nasopalatino. [[K5 s. 12]]</td></tr>
<tr><th scope="row">Suelo y vestíbulo</th><td>La parte anterior del suelo la inerva el nervio alveolar anterosuperior y la posterior, el nervio palatino mayor. [[K5 s. 12]] Al vestíbulo llegan las terminaciones de la rama infraorbitaria de V2, que también se distribuyen por la piel contigua y por debajo de la nariz. [[K5 s. 12]]</td></tr>
<tr><th scope="row">Seno maxilar (V2)</th><td>Al techo llega el nervio infraorbitario y al suelo, el palatino anterior. A la pared medial llegan los nervios nasal posterosuperior medial y palatino mayor. [[K5 s. 12]] Las paredes anterior, posterior y externa las inervan las ramas alveolares superiores. [[K5 s. 12]]</td></tr>
<tr><th scope="row">Otros senos (V1)</th><td>A los senos etmoidal y esfenoidal llegan los nervios etmoidales anterior y posterior, y al seno frontal, los nervios supraorbitario y supratroclear. [[K5 s. 12–13]]</td></tr>
</tbody></table></div>
<details class="an01a-muayene"><summary>Siga el nervio · ¿Dónde confluye la sensibilidad de las caras interna y externa de la punta de la nariz?</summary><p>Empiece en la mucosa situada por delante de los cornetes. Aquí la sensibilidad general corresponde a la rama etmoidal anterior del nervio nasociliar. [[K5 s. 12]] Cuando esa misma rama pasa por el punto en que sale entre el hueso nasal y el cartílago nasal superior, recibe el nombre de nervio nasal externo. [[K5 s. 12]] Si desde el vestíbulo se dirige hacia el lado o hacia la parte inferior del ala nasal, pasa al territorio de las ramas terminales del nervio infraorbitario. [[K5 s. 12]]</p></details>
</section>

<section class="wrap blk ders-sec an01a-icerik" id="an01a-hava">
<h2>Recorrido del aire y del tubo nasal</h2>
<p class="intro">En la nariz el aire se calienta, se humidifica y se filtra. [[K5 s. 13]] En la intubación nasal, un paso estrecho puede dificultar el avance del tubo. [[K5 s. 14]]</p>
<div class="viz"><div class="viz-head"><h3>Trayecto curvo del aire y paso del tubo por el suelo</h3></div><div data-viz="an01a_yol"></div><p class="viz-cap" aria-live="polite"></p></div>
<h3>Superficie respiratoria</h3>
<ul class="ozet">
<li>En el epitelio plano estratificado del vestíbulo hay pelos duros y rectos, y glándulas sebáceas y sudoríparas. [[K5 s. 13]] Fuera del área olfatoria, la superficie interna está cubierta por células cilíndricas con cilios largos y, entre ellas, células caliciformes que secretan moco. [[K5 s. 13]] Este epitelio se extiende sin interrupción hacia los senos. [[K5 s. 13]]</li>
<li>En el tejido conjuntivo subyacente, rico en vasos, hay acúmulos linfoides y glándulas mucosas y serosas. [[K5 s. 13]] El revestimiento, grueso y aterciopelado en la mayor parte del tabique y sobre los cornetes, es delgado en el área de Little, en los meatos y en el suelo. [[K5 s. 13]]</li>
<li>La mucosa de la nariz y de los senos se adhiere firmemente al periostio o al pericondrio. [[K5 s. 13]] En cirugía, igual que en el paladar duro, este revestimiento se despega junto con la capa subyacente como mucoperiostio. [[K5 s. 13]]</li>
</ul>
<div class="tbl-wrap"><table class="tbl"><thead><tr><th scope="col">Función</th><th scope="col">Mecanismo</th></tr></thead><tbody>
<tr><th scope="row">Calentamiento</th><td>Los plexos vasculares cavernosos, dispuestos en sentido longitudinal, llevan el aire a la temperatura corporal antes de que llegue a la nasofaringe. [[K5 s. 13]]</td></tr>
<tr><th scope="row">Humidificación</th><td>El agua procede en parte de las glándulas mucosas y serosas y de las células caliciformes, y sobre todo de la trasudación a través de las superficies mucosas. [[K5 s. 13]] El aire alcanza una saturación de casi el 100%. [[K5 s. 13]]</td></tr>
<tr><th scope="row">Filtrado</th><td>El moco de la nariz y de los senos retiene las partículas, los cilios lo conducen hacia la faringe y se deglute. [[K5 s. 13]] El estornudo reflejo también expulsa los irritantes. [[K5 s. 13]]</td></tr>
<tr><th scope="row">Olfato y voz</th><td>La nariz percibe los olores y da resonancia durante el habla. [[K5 s. 13]]</td></tr>
</tbody></table></div>
<p>El reflejo congénito de respiración nasal es potente y es especialmente importante para el lactante durante la succión. [[K5 s. 13]] Por eso la obstrucción nasal puede causar un malestar notable. [[K5 s. 13]] La atresia de coanas puede provocar cianosis en el recién nacido, y el taponamiento nasal posoperatorio puede causar agitación al despertar de la anestesia. [[K5 s. 13]]</p>
<p>La resistencia espiratoria natural de la vía aérea superior, de unos 1–2 cmH₂O, puede incrementarse de forma inconsciente y proporcionar una presión positiva continua en la vía aérea. [[K5 s. 13]] La intubación traqueal reduce esta resistencia. [[K5 s. 13]]</p>
<p>El calentamiento general produce hiperemia refleja y el enfriamiento, vasoconstricción. [[K5 s. 13–14]] A esto se debe que una nariz obstruida en una habitación caldeada se despeje con el frío. [[K5 s. 14]] En el síndrome de Horner tras un bloqueo simpático cervical, la parálisis de las fibras vasoconstrictoras puede obstruir el paso del lado bloqueado. [[K5 s. 14]]</p>
<h3>Resistencia y curvatura en la intubación nasal</h3>
<ul class="ozet">
<li><b>Lugar de la resistencia.</b> El extremo posterior del cornete inferior puede ser hipertrófico e impedir el paso del tubo. [[K5 s. 14]] No debe aplicarse fuerza, porque la delicada mucosa de la nariz y de la pared posterior de la faringe se desgarra con facilidad. [[K5 s. 14]]</li>
<li><b>Lesión.</b> Se han descrito casos en que el tubo perforó la pared posterior de la faringe y entró en el espacio retrofaríngeo. [[K5 s. 14]] La lesión de los vasos etmoidales posteriores puede causar una hemorragia grave. Como el aporte arterial procede de la carótida interna a través de la arteria oftálmica, la ligadura proximal no permite controlar la hemorragia. [[K5 s. 14]]</li>
<li><b>Tras la nasofaringe.</b> Un tubo curvado hacia delante puede avanzar a ciegas, y para pasar los tubos más flexibles por las cuerdas vocales suele necesitarse la ayuda de las pinzas de Magill. [[K5 s. 14–15]] Un tubo rígido bien curvado puede aumentar a la vez la probabilidad de éxito de un intento a ciegas y la de traumatismo de la pared anterior de la tráquea. [[K5 s. 15]]</li>
<li><b>Comprobación.</b> Un profesional con experiencia puede guiar la laringe con una mano y realizar la intubación con la otra. [[K5 s. 15]] El paso del tubo puede confirmarse viéndolo en la laringoscopia o midiendo el CO₂ espirado con capnografía. [[K5 s. 15]]</li>
</ul>
<details class="an01a-muayene"><summary>Conexión clínica · Tres explicaciones del mismo hallazgo en una nariz obstruida</summary><p>Al buscar un estrechamiento estructural, valore por separado la curvatura del tabique anterior, el crecimiento del cornete del lado opuesto y el extremo posterior del cornete inferior. [[K5 s. 8]] [[K5 s. 14]] En la obstrucción que aumenta con el calor y disminuye con el frío interviene la respuesta refleja de los vasos de la mucosa. [[K5 s. 13–14]] Tras un bloqueo simpático cervical, en cambio, el lado de la obstrucción puede coincidir con el lado del bloqueo por la parálisis de las fibras vasoconstrictoras. [[K5 s. 14]]</p></details>
</section>
<section class="wrap blk ders-sec" id="an01a-p1">
<h2>Part I · Verdadero/falso múltiple</h2><p>Valore cada afirmación por separado y después abra la explicación.</p>
<div class="viz"><div data-viz="mtf" data-q="an01a-1"></div></div>
<div class="viz"><div data-viz="mtf" data-q="an01a-2"></div></div>
<div class="viz"><div data-viz="mtf" data-q="an01a-3"></div></div>
</section>
<section class="wrap blk ders-sec" id="an01a-p2">
<h2>Part II · SOE 1 · Anatomía aplicada</h2>
<div class="card soe-soru"><span class="tag basic">Pregunta inicial</span><p>En un paciente, al avanzar un tubo nasotraqueal, encuentra resistencia. Explique el trayecto del tubo, las posibles causas anatómicas de la resistencia y las consecuencias de forzarlo.</p></div>
<h3>Esquema de respuesta</h3><ol class="iskelet">
<li>Identifico el vestíbulo por delante, el tabique en el lado medial y el cornete inferior en el lateral. [[K5 s. 7–8]]</li>
<li>Avanzo directamente hacia atrás por el suelo, hacia el meato situado bajo el cornete inferior. [[K5 s. 14]]</li>
<li>La desviación del tabique anterior, el crecimiento compensador del cornete del lado opuesto o el extremo posterior hipertrófico del cornete inferior pueden estrechar el paso. [[K5 s. 8]] [[K5 s. 14]]</li>
<li>Forzar el paso del tubo puede desgarrar la mucosa, dirigir el tubo al espacio retrofaríngeo o lesionar los vasos etmoidales posteriores. [[K5 s. 14]]</li>
<li>En la nasofaringe el tubo se curva hacia delante, y para pasar un tubo flexible por las cuerdas vocales pueden necesitarse las pinzas de Magill. [[K5 s. 14–15]]</li>
<li>Confirmo el paso viéndolo en la laringoscopia o detectando el CO₂ espirado con capnografía. [[K5 s. 15]]</li>
</ol><div class="cols"><div class="note"><b>Dibuje.</b> Muestre los tres cornetes en la pared lateral de la nariz. Dibuje el tubo avanzando hacia atrás por el suelo y curvándose hacia delante en la nasofaringe. [[K5 s. 8]] [[K5 s. 14]]</div>
<div class="note plain"><b>Preguntas adicionales</b><ul><li>¿Qué arterias irrigan el foco hemorrágico del tabique anteroinferior?</li><li>¿Cuáles son las dos vías de drenaje del seno frontal?</li><li>¿Cómo afecta la parálisis del paladar a la voz y a la deglución?</li></ul></div></div>
</section>
<section class="wrap blk ders-sec" id="an01a-ozet">
<h2>Resumen</h2><ul class="ozet">
<li>El segundo molar superior permite localizar la papila parotídea, y el frenillo lingual, los orificios de los conductos submandibulares. [[K5 s. 3–4]]</li>
<li>El nervio motor del músculo que tensa el paladar es V3, y a los otros cuatro músculos llegan fibras por el vago y el plexo faríngeo. [[K5 s. 5–6]]</li>
<li>El meato medio es el nivel donde confluye el drenaje maxilar, frontal y etmoidal anterior y medio. [[K5 s. 8–9]]</li>
<li>La pequeña área olfatoria, en la parte más alta de las paredes laterales y del tabique, corresponde al nervio I, y la sensibilidad general de la nariz, a V1 y V2. [[K5 s. 11]]</li>
<li>El aire inspirado describe una curva hacia arriba, y el tubo nasal sigue el suelo bajo el cornete inferior. [[K5 s. 13–14]]</li>
</ul><div data-viz="tamam" data-modul="anatomi" data-bolum="01a"></div>
<nav class="ders-gec" aria-label="Entre lecciones"><a href="#/dersler/anatomi">← Índice</a><a href="#/dersler/anatomi/01b">Siguiente: Faringe y deglución →</a></nav>
</section>`,
};
