VERI.sorular = VERI.sorular || {};
VERI.sorular['far08b-1'] = {
  no: 1, kok: 'Cadena de carbonos y enlaces', kagit: 'Paper A · Farmacología', kaynak: '[[K3 s. 95–97]]',
  onermeler: [
    { t: 'La cadena de carbonos del n-butano es ramificada.', d: false, n: 'En los alcanos normales la cadena de carbonos no se ramifica. [[K3 s. 95]]' },
    { t: 'La ropivacaína lleva un grupo propilo y la bupivacaína, un grupo butilo.', d: true, n: 'En la serie de la mepivacaína, estos dos sustituyentes tienen tres y cuatro carbonos, respectivamente. [[K3 s. 96]]' },
    { t: 'Añadir un hidroxilo a un alcano reduce la solubilidad en agua.', d: false, n: 'El grupo hidroxilo de un alcanol aumenta la solubilidad en agua. [[K3 s. 95]]' },
    { t: 'El enlace éster del remifentanilo es sensible a la hidrólisis por esterasas.', d: true, n: 'El remifentanilo contiene un enlace éster que pueden hidrolizar las esterasas plasmáticas o hepáticas. [[K3 s. 97]]' },
    { t: 'El halotano contiene un enlace éter.', d: false, n: 'El halotano es un etano halogenado. [[K3 s. 97]]' },
  ],
};
VERI.sorular['far08b-2'] = {
  no: 2, kok: 'Grupos y anillos con nitrógeno', kagit: 'Paper A · Farmacología', kaynak: '[[K3 s. 96–100]]',
  onermeler: [
    { t: 'El nitrógeno cuaternario forma cuatro enlaces y lleva una carga permanente.', d: true, n: 'El vecuronio y el atracurio son bloqueantes no despolarizantes que llevan este nitrógeno. [[K3 s. 96]]' },
    { t: 'El anillo de imidazol contiene cinco carbonos.', d: false, n: 'Tres miembros del anillo son carbonos y dos son nitrógenos. [[K3 s. 98]]' },
    { t: 'Los nitrógenos de la piperazina están en posiciones opuestas.', d: true, n: 'Los dos nitrógenos ocupan las posiciones 1 y 4 del anillo de seis miembros. [[K3 s. 100]]' },
    { t: 'El anillo de piperidina está presente en la estructura del remifentanilo.', d: true, n: 'El fentanilo, el alfentanilo y el remifentanilo llevan un anillo de piperidina. [[K3 s. 100]]' },
    { t: 'La papaverina relaja el músculo liso.', d: true, n: 'La papaverina, que posee un sistema de anillos de isoquinolina, es un relajante del músculo liso. [[K3 s. 98–99]]' },
  ],
};
VERI.sorular['far08b-3'] = {
  no: 3, kok: 'Transformaciones metabólicas', kagit: 'Paper A · Farmacología', kaynak: '[[K3 s. 97–102]]',
  onermeler: [
    { t: 'El 3-glucurónido de la morfina es activo.', d: false, n: 'El 6-glucurónido de la morfina es activo y el 3-glucurónido es inactivo. [[K3 s. 97]]' },
    { t: 'El nordiazepam se forma al añadir un metilo al diazepam.', d: false, n: 'En el hígado, el diazepam pierde un grupo metilo y se convierte en nordiazepam. [[K3 s. 99]]' },
    { t: 'La degradación de Hofmann del atracurio forma laudanosina.', d: true, n: 'Entre los productos de degradación figuran la laudanosina y un acrilato. [[K3 s. 98]]' },
    { t: 'Los quinoles explican el color verde de la orina durante la perfusión de propofol.', d: true, n: 'El derivado quinol del propofol se asocia a la orina verde que se observa durante la perfusión. [[K3 s. 101]]' },
    { t: 'La MEGX es uno de los metabolitos de la lidocaína.', d: true, n: 'Durante el metabolismo de la lidocaína se forma monoetilglicinaxilidida. [[K3 s. 102]]' },
  ],
};
const A08B_NAV = [['zincir','Cadena de carbonos'],['bag','Enlaces y carga'],['halka','Anillos'],['donusum','Transformaciones'],['p1','Part I'],['p2','Part II'],['ozet','Resumen']];
SAYFALAR['dersler/farmakoloji/08b'] = {
  grup: 'dersler', eyebrow: 'Farmacología · Parte 1 · Capítulo 8 · Lección 08b', baslik: 'Minidiccionario de química medicinal',
  lede: 'La longitud de una cadena, un nitrógeno en un anillo o un enlace éster dan pistas sobre la solubilidad o la degradación del fármaco. [[K3 s. 96–100]]',
  html: `
<nav class="wrap ders-nav" aria-label="En esta lección">${A08B_NAV.map(([id, ad]) => `<button type="button" data-scroll="a08b-${id}">${ad}</button>`).join('')}</nav>
<section class="wrap blk ders-sec" id="a08b-zincir">
<h2>Cadena de carbonos y solubilidad</h2>
<p class="intro">Alargar la cadena alquílica aumenta la solubilidad en lípidos y añadir un hidroxilo a la cadena aumenta la solubilidad en agua. [[K3 s. 95–96]]</p>
<div class="viz"><div class="viz-head"><h3>Añada un carbono más</h3></div><div data-viz="a08b_zincir"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">R indica el punto de unión, las esferas grandes son los carbonos y las pequeñas, los hidrógenos. [[K3 s. 96]]</p></div>
<p><b>Alquilo</b> designa un grupo derivado de un alcano. [[K3 s. 96]] En la serie de la mepivacaína, la cadena de propilo de la ropivacaína tiene tres carbonos y la de butilo de la bupivacaína, cuatro. [[K3 s. 96]]</p>
<div class="cols"><div class="card"><h3>Alcano</h3><p>Los alcanos son hidrocarburos saturados formados solo por carbono e hidrógeno. [[K3 s. 95]] Los primeros miembros de la serie normal, sin ramificar, son el metano (CH₄), el etano (CH₃CH₃), el propano (CH₃CH₂CH₃) y el butano (CH₃CH₂CH₂CH₃). [[K3 s. 95]]</p></div>
<div class="card"><h3>Alcanol y ácido carboxílico</h3><p>El alcanol tiene uno o más –OH. [[K3 s. 95]] El libro usa el nombre n-alcanol si el –OH está en un carbono terminal e iso-alcanol si está en un carbono interno. [[K3 s. 95]] Los ácidos carboxílicos derivados de los alcanoles ceden protones y son solubles en agua. [[K3 s. 96]]</p></div></div>
<ul><li>Del metanol deriva el ácido fórmico, del etanol el ácido acético (etanoico) y del n-propanol el ácido propiónico. [[K3 s. 95–96]]</li>
<li>Entre los AINE, el ibuprofeno deriva del ácido propiónico y el diclofenaco, el ketorolaco y la indometacina derivan del ácido fenilacético. [[K3 s. 95]] [[K3 s. 100]]</li>
<li>El ácido acético se escribe CH₃COOH, puede ceder protones y es hidrófilo. [[K3 s. 95]] La aspirina es ácido acetilsalicílico y se metaboliza a ácido salicílico. [[K3 s. 95]] [[K3 s. 101]] La acetilcolina también lleva un acetilo. [[K3 s. 95]]</li></ul>
<div class="note plain"><b>Nota del Atlas.</b> El libro presenta el acetilo como CH₃COO–R (R es un grupo de base carbonada) y lo relaciona con la acidez, pero el acetilo es CH₃CO– y CH₃COO–R es un éster de acetato. El libro dice que los alcanos cortos liposolubles pueden mezclarse con el agua, pero, por ejemplo, el n-butano es poco soluble en agua.</div>
</section>
<section class="wrap blk ders-sec" id="a08b-bag">
<h2>Identifique los enlaces y la carga del nitrógeno</h2>
<p class="intro">Para distinguir un éster de un éter, observe los átomos unidos al oxígeno. Para distinguir una amida de una amina, observe los unidos al nitrógeno. [[K3 s. 96–97]]</p>
<div class="viz"><div class="viz-head"><h3>Elija el enlace y observe los grupos vecinos</h3></div><div data-viz="a08b_bag"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Comparación esquemática y cualitativa de enlaces. [[K3 s. 96–97]]</p></div>
<ul><li><b>Éster.</b> Al unirse un ácido carboxílico y un alcohol se forman un éster y agua. [[K3 s. 97]] El enlace éster de la aspirina, el remifentanilo, el esmolol y el mivacurio es sensible a la hidrólisis por esterasas plasmáticas o hepáticas. [[K3 s. 97]]</li>
<li><b>Éter y halógeno.</b> Los éteres son solubles en lípidos e insolubles en agua. [[K3 s. 97]] Entre los agentes volátiles actuales, el halotano es un etano halogenado y todos los demás son éteres. [[K3 s. 97]] Los elementos del grupo VII (flúor, cloro y bromo) se añadieron a las estructuras precursoras en el desarrollo de los anestésicos volátiles. [[K3 s. 98]] El flúor, el elemento más electronegativo, estabiliza los éteres y reduce la probabilidad de metabolismo. [[K3 s. 98]]</li>
<li><b>Amida y carbamilo.</b> En los anestésicos locales de tipo amida, como la lidocaína, el enlace amida se encuentra en la cadena entre el anillo de xilidina y la amina sustituida. [[K3 s. 96]] El carbamilo tiene la forma –CONH₂. [[K3 s. 96]] En la neostigmina, el derivado dimetílico se une mediante un enlace éster (éster de carbamato). [[K3 s. 96]] La enzima se carbamila en lugar de acetilarse y la función del sitio esterásico tarda más en recuperarse. [[K3 s. 96]]</li></ul>
<div class="card"><h3>Amina y nitrógeno cuaternario</h3><p>La amina primaria lleva R–NH₂ y la secundaria, R–NH–R′. [[K3 s. 96]] En la amina terciaria, otros grupos sustituyen a los tres hidrógenos. [[K3 s. 96]] Un aminoácido tiene un grupo amino en un extremo y un grupo carboxilo en el otro y, según el número de grupos amino, puede ser una monoamina o una diamina. [[K3 s. 96]]</p>
<p>Cuando la amina capta un protón adquiere carga positiva y su solubilidad en agua puede aumentar. [[K3 s. 96]] El nitrógeno cuaternario, con cuatro enlaces, tiene carga permanente y a veces se llama erróneamente «amina cuaternaria». [[K3 s. 96]] El vecuronio y el atracurio son relajantes musculares no despolarizantes que llevan este nitrógeno. [[K3 s. 96]] La colina es el precursor de la acetilcolina (ACh). [[K3 s. 97]]</p></div>
<div class="note plain"><b>Nota del Atlas.</b> El libro dice que por encima del pKa aumenta la protonación y por debajo, la liposolubilidad, pero la amina protonada predomina cuando el pH &lt; pKa y la forma sin carga, cuando el pH &gt; pKa. La representación CH₃N(CH₃)₃ que da el libro para la colina se escribe correctamente HO–CH₂–CH₂–N⁺(CH₃)₃.</div>
</section>
<section class="wrap blk ders-sec" id="a08b-halka">
<h2>Cuente los miembros del anillo</h2>
<p class="intro">Si un anillo contiene al menos un átomo distinto del carbono, es un anillo heterocíclico. [[K3 s. 98]]</p>
<div class="viz"><div class="viz-head"><h3>¿Dónde está el nitrógeno en el anillo?</h3></div><div data-viz="a08b_halka"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Estructuras esquemáticas de anillos. La línea doble indica un doble enlace. [[K3 s. 98]] [[K3 s. 100–101]]</p></div>
<p>El imidazol es una base débil y los grupos –NH de la piperazina y la piperidina también captan protones. [[K3 s. 98]] [[K3 s. 100]] La ionización cambia con el pH y el pKa, y en el imidazol y la piperazina este cambio se refleja en la solubilidad en agua. [[K3 s. 98]] [[K3 s. 100]]</p>
<ul><li><b>Imidazol:</b> dos N, tres C. [[K3 s. 98]]</li><li><b>Piperazina:</b> dos N, cuatro C, C₄H₁₀N₂. [[K3 s. 100]]</li><li><b>Piperidina:</b> un N, cinco C, C₅H₁₁N. [[K3 s. 100]]</li><li><b>Pirazol:</b> cinco miembros, dos N, tres C, C₃H₃·N·NH. [[K3 s. 101]]</li></ul>
<div class="a08b-grid">
<div class="card"><h3>Benceno, bencilo y fenilo</h3><p>La entrada «bencilo» del libro describe el benceno (C₆H₆), plano, insaturado y de seis carbonos. [[K3 s. 96]] El benceno disuelve los lípidos y no se disuelve en agua. [[K3 s. 96]] El etomidato lleva un anillo de benceno y en la ketamina y en algunas benzodiazepinas el anillo está clorado. [[K3 s. 96]]</p>
<p>El fenol (C₆H₅OH) es benceno hidroxilado y es soluble en agua. [[K3 s. 100]] La entrada «fenilo» del libro da la forma –C₆H₄OH y enumera el paracetamol, el propofol y el edrofonio y, como ejemplos de sustituyente, la fentolamina y el fentanilo. [[K3 s. 100]]</p></div>
<div class="card"><h3>Esqueletos de seis carbonos</h3><p>El ciclohexanol (C₆H₁₁OH), en el que se basa el tramadol, es un alcanol cíclico cuyas propiedades difieren de las del fenol aromático. [[K3 s. 97]] La fenciclidina se define por el anillo de seis carbonos que subyace a la ketamina y por un sustituyente «fenólico», en palabras del libro. [[K3 s. 100]] El fenantreno, relacionado con la morfina, es un esqueleto de carbono policíclico. [[K3 s. 100]]</p></div>
<div class="card"><h3>Isoquinolina y papaverina</h3><p>La papaverina contiene isoquinolina, se encuentra en el opio junto con la morfina y guarda relación estructural con los opioides. [[K3 s. 98–99]] Relaja el músculo liso. [[K3 s. 99]] El esqueleto de bisbencilisoquinolinio de algunos bloqueantes no despolarizantes tiene dos sistemas de anillos similares a la papaverina. [[K3 s. 98–99]]</p></div>
<div class="card"><h3>Otros núcleos de fármacos</h3><ul>
<li>Entre los AINE de estructura oxicam están el piroxicam y el meloxicam. [[K3 s. 99]]</li>
<li>La pirazolona es un anillo de pirazol con un grupo ceto presente en la fenilbutazona y en otros AINE relacionados. [[K3 s. 101]]</li>
<li>El núcleo de los diuréticos tiazídicos es un heterociclo con azufre. [[K3 s. 101]]</li>
<li>El libro cita la aminofilina como ejemplo de inhibidor de la fosfodiesterasa en el apartado «xanteno». [[K3 s. 102]]</li></ul></div></div>
<div class="note plain"><b>Nota del Atlas.</b> El libro confunde el bencilo con el benceno y el fenilo con el hidroxifenilo; el bencilo se escribe C₆H₅CH₂–, el fenilo C₆H₅– y el hidroxifenilo –C₆H₄OH. El libro clasifica el rofecoxib como pirazol junto con el celecoxib y la aminofilina como metilxanteno, pero el rofecoxib es un derivado de la furanona y la aminofilina pertenece al grupo de las metilxantinas.</div>
</section>
<section class="wrap blk ders-sec" id="a08b-donusum">
<h2>De la estructura al metabolito</h2>
<p class="intro">Añadir o eliminar un metilo puede formar parte del metabolismo de los fármacos, tanto en el hígado como en otros tejidos. [[K3 s. 99]]</p>
<div class="viz"><div class="viz-head"><h3>¿En qué sentido se transfiere el metilo?</h3></div><div data-viz="a08b_metil"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Solo se muestra el entorno del nitrógeno. R y R′ son los puntos de unión al resto de la molécula. [[K3 s. 97]] [[K3 s. 99]]</p></div>
<ul><li><b>Catecol.</b> Dos –OH están contiguos (1,2) en el anillo de benceno. [[K3 s. 97]] En la noradrenalina, si se numera como 1 el carbono que lleva la etilamina, los hidroxilos quedan en las posiciones 3 y 4. [[K3 s. 97]] Para que la COMT (catecol O-metiltransferasa) pueda convertir un –OH en –OCH₃ son necesarios los dos hidroxilos. [[K3 s. 97]]</li>
<li><b>Metoxi y metilo.</b> El metoxi (–OCH₃) aumenta la liposolubilidad respecto al hidroxilo; la codeína es 3-metoximorfina. [[K3 s. 99]] El libro relaciona la presencia de varios grupos metoxi en los bloqueantes de tipo bencilisoquinolinio con la solubilidad en agua. [[K3 s. 99]] Los prefijos nor- y desmetil- pueden indicar que se ha eliminado un metilo (–CH₃) de la estructura original. [[K3 s. 99]]</li>
<li><b>Ácido mandélico.</b> La MAO y la COMT participan en la formación de derivados del ácido mandélico en el metabolismo de la adrenalina y la noradrenalina; uno de los productos es el ácido 3-metoxi-4-hidroximandélico. [[K3 s. 99]]</li>
<li><b>Enol ⇄ ceto.</b> En el anillo de los barbitúricos puede haber una conversión tautomérica entre el –OH sobre C=C y el carbonilo (=O) vecino a un enlace simple C–C. [[K3 s. 97–98]]</li></ul>
<div class="cols"><div class="card"><h3>Glucurónido y quinol</h3><p>En la glucuronidación de fase II en el hígado, el grupo polar se une con frecuencia a través de un –OH. [[K3 s. 97]] En las benzodiazepinas este paso sigue a la fase I; en la morfina, el 6-glucurónido es activo y el 3-glucurónido, inactivo. [[K3 s. 97]]</p><p>El propofol y su derivado quinol sufren glucuronidación. [[K3 s. 97]] El quinol (hidroquinona) es el 1,4-dihidroxibenceno. [[K3 s. 101]] Uno de los metabolitos del propofol es el 4-glucurónido del 2,6-diisopropilquinol, y los quinoles son responsables del color verde de la orina durante la perfusión. [[K3 s. 101]]</p></div>
<div class="card"><h3>Laudanosina y xilidina</h3><p>En la degradación de Hofmann del atracurio y del cisatracurio se forman laudanosina y un acrilato (CH₂=CH–R). [[K3 s. 98]] La laudanosina es neurotóxica en algunas especies no primates. [[K3 s. 98]]</p><p>El libro denomina la xilidina 2,6-bismetilaminobenceno y los metabolitos de muchos anestésicos locales de tipo amida tienen estructura de xilidida. [[K3 s. 102]] En el caso de la lidocaína, un ejemplo es la monoetilglicinaxilidida (MEGX). [[K3 s. 102]]</p></div></div>
</section>
<section class="wrap blk ders-sec" id="a08b-p1"><h2>Part I · Verdadero/falso múltiple</h2><p>Evalúe cada enunciado por separado.</p>
<div data-viz="mtf" data-q="far08b-1"></div><div data-viz="mtf" data-q="far08b-2"></div><div data-viz="mtf" data-q="far08b-3"></div></section>
<section class="wrap blk ders-sec" id="a08b-p2"><h2>Part II · SOE 2 (Farmacología)</h2>
<div class="card soe-soru"><h3>Pregunta de apertura</h3><p>¿Qué enlaces buscaría en la estructura del remifentanilo y de la lidocaína? Compare estos enlaces, las estructuras con nitrógeno y los ejemplos de metabolismo indicados.</p></div>
<h3>Esquema de respuesta</h3><ol class="iskelet">
<li>Describa el enlace éster del remifentanilo como R–O–C(=O)–R′. [[K3 s. 97]]</li>
<li>Indique que el enlace éster es sensible a la hidrólisis por esterasas plasmáticas o hepáticas. [[K3 s. 97]]</li>
<li>El anillo de piperidina del remifentanilo tiene cinco carbonos y un nitrógeno capaz de captar un protón. [[K3 s. 100]]</li>
<li>En la lidocaína, el enlace amida está en la cadena que une el anillo de xilidina con la amina sustituida. [[K3 s. 96]]</li>
<li>Cite la MEGX (monoetilglicinaxilidida) como ejemplo de metabolito de la lidocaína. [[K3 s. 102]]</li></ol>
<p class="note"><b>Dibuje.</b> Para el remifentanilo, muestre el enlace éster y un anillo de piperidina aparte; para la lidocaína, el orden xilidina → cadena con amida → amina. [[K3 s. 96–97]] [[K3 s. 100]]</p>
<h3>Posibles preguntas adicionales</h3><ul><li>¿Cómo se distinguen los nitrógenos de los anillos de piperazina y piperidina? [[K3 s. 100]]</li><li>¿Por qué el sitio esterásico de la enzima se recupera más despacio tras la interacción con la neostigmina? [[K3 s. 96]]</li></ul></section>
<section class="wrap blk ders-sec" id="a08b-ozet"><h2>Resumen</h2><ul class="ozet">
<li>La diferencia de un solo carbono entre propilo y butilo la ejemplifican la ropivacaína y la bupivacaína. [[K3 s. 96]]</li>
<li>El enlace éster, que las esterasas pueden hidrolizar, contiene un carbonilo; el puente del éter tiene la forma R–O–R′. [[K3 s. 97]]</li>
<li>La carga del nitrógeno cuaternario es permanente. [[K3 s. 96]]</li>
<li>La piperidina lleva un solo nitrógeno y la piperazina, dos nitrógenos opuestos. [[K3 s. 100]]</li>
<li>El sitio de unión del metabolito es importante: el 6-glucurónido de la morfina es activo y el 3-glucurónido, inactivo. [[K3 s. 97]]</li></ul>
<div data-viz="tamam" data-modul="farmakoloji" data-bolum="08b"></div>
<nav class="ders-gec"><a href="#/dersler/farmakoloji/08a">← 08a · Estructuras químicas y clases de fármacos</a><a href="#/dersler/farmakoloji/09a">Siguiente: 09a · Mecanismos de la acción anestésica general →</a></nav></section>`,
};
