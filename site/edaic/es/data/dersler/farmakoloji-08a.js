VERI.sorular = VERI.sorular || {};
VERI.sorular['far08a-1'] = {
  no: 1, kagit: 'Paper A · Farmacología', kok: 'Bloques estructurales biológicos', kaynak: '[[K3 s. 90–91]]',
  onermeler: [
    { t: 'El GABA es un α-aminoácido.', d: false, n: 'En el GABA, los grupos amino y carboxilo se encuentran en los extremos opuestos del esqueleto de butilo. [[K3 s. 90]]' },
    { t: 'El glutamato actúa como neurotransmisor central.', d: true, n: 'El glutamato y la glicina actúan como mensajeros directos en el sistema nervioso central. [[K3 s. 90]]' },
    { t: 'La guanosina es un nucleótido.', d: false, n: 'La guanosina es un nucleósido y, al añadirle fosfato, se forma un nucleótido. [[K3 s. 90]]' },
    { t: 'La ribosa es una pentosa.', d: true, n: 'Para la ribosa, el valor de n en la fórmula (CH₂O)ₙ es 5. [[K3 s. 91]]' },
    { t: 'El uracilo es una purina.', d: false, n: 'El uracilo se encuentra entre las pirimidinas. [[K3 s. 90]]' },
  ],
};
VERI.sorular['far08a-2'] = {
  no: 2, kagit: 'Paper A · Farmacología', kok: 'Catecolaminas, barbitúricos y benzodiazepinas', kaynak: '[[K3 s. 91–93]]',
  onermeler: [
    { t: 'En una catecolamina, el carbono β está unido directamente al anillo de catecol.', d: true, n: 'En la cadena de etilamina, el carbono β es contiguo al anillo y el carbono α, al grupo amino. [[K3 s. 91]]' },
    { t: 'La adrenalina, una amina secundaria, puede ser sustrato de la MAO.', d: true, n: 'Aunque la MAO prefiere las aminas primarias, también metaboliza la adrenalina. [[K3 s. 91–92]]' },
    { t: 'El pentobarbital es un tiobarbitúrico de acción corta.', d: false, n: 'El pentobarbital contiene oxígeno y su acción es de duración intermedia. [[K3 s. 92]]' },
    { t: 'Cuando el midazolam llega al plasma, el anillo se cierra.', d: true, n: 'La forma de anillo cerrado es más liposoluble. [[K3 s. 93]]' },
    { t: 'El clobazam es una 1,4-benzodiazepina.', d: false, n: 'El clobazam pertenece al grupo de las 1,5-benzodiazepinas. [[K3 s. 93]]' },
  ],
};
VERI.sorular['far08a-3'] = {
  no: 3, kagit: 'Paper A · Farmacología', kok: 'Relación estructura-actividad en los relajantes musculares y los opioides', kaynak: '[[K3 s. 93–95]]',
  onermeler: [
    { t: 'Los enlaces éster del atracurio y el mivacurio están orientados en el mismo sentido.', d: false, n: 'La orientación de los ésteres es opuesta en los dos fármacos. [[K3 s. 93]]' },
    { t: 'El pancuronio es bicuaternario.', d: true, n: 'El pancuronio porta dos nitrógenos cuaternarios. [[K3 s. 94]]' },
    { t: 'El metabolito 6-glucurónido de la morfina es activo.', d: true, n: 'El 6-glucurónido conserva su actividad, mientras que el 3-glucurónido es inactivo. [[K3 s. 94]]' },
    { t: 'La metilación en la posición 3 de la codeína aumenta la solubilidad en grasa.', d: true, n: 'Este cambio aumenta la solubilidad en grasa de la codeína, pero reduce su actividad. [[K3 s. 95]]' },
    { t: 'Un cambio en el grupo amino de la morfina puede dar un derivado antagonista.', d: true, n: 'La naloxona ejemplifica una sustitución en el grupo amino que interviene en la unión al receptor. [[K3 s. 95]]' },
  ],
};

const A08A_NAV = [
  ['tasarim', 'Diseño de fármacos'], ['taslar', 'Bloques estructurales'], ['katekol', 'Catecolaminas'],
  ['barbiturat', 'Barbitúricos'], ['bdz', 'Benzodiazepinas'], ['gevsetici', 'Relajantes musculares'],
  ['opioid', 'Opioides'], ['p1', 'Part I'], ['p2', 'Part II'], ['ozet', 'Resumen'],
];
SAYFALAR['dersler/farmakoloji/08a'] = {
  grup: 'dersler', eyebrow: 'Farmacología · Parte 1 · Capítulo 8 · Lección 08a', baslik: 'Estructuras químicas y clases de fármacos',
  lede: 'La relación estructura-actividad (REA) explica cómo las diferencias en la estructura de fármacos relacionados se reflejan en su comportamiento. [[K3 s. 89]]',
  html: `
<nav class="wrap ders-nav" aria-label="En esta lección">${A08A_NAV.map(([id, ad], i) => `<button type="button" data-scroll="a08a-${id}"><span>${String(i+1).padStart(2,'0')}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="a08a-tasarim">
  <h2>Del compuesto líder al fármaco</h2>
  <p class="intro">Al comparar un derivado con el fármaco original, piense cómo el grupo añadido puede modificar tanto el efecto sobre la diana como el comportamiento en el organismo. [[K3 s. 89]]</p>
  <ul><li>Se elige un compuesto líder que muestre el efecto deseado en un modelo animal. Este compuesto puede parecerse a un neurotransmisor o inhibir una enzima. [[K3 s. 89]]</li><li>Los grupos funcionales pueden aumentar la especificidad por la diana. Una vez lograda una acción farmacodinámica adecuada, la estructura puede modificarse para mejorar las propiedades farmacocinéticas. [[K3 s. 89]]</li></ul>
  <div class="viz a08a-sekiller"><div class="viz-head"><h3>¿Cómo cambia un grupo añadido al esqueleto la interacción con el agua?</h3></div><div data-viz="a08a_tasarim"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Esquemático/cualitativo. [[K3 s. 89]]</p></div>
  <p>Los grupos estructurales ayudan a predecir si un derivado se comporta como agonista o antagonista. [[K3 s. 89]] La solubilidad en grasa y en agua, el pKₐ y el carácter de ácido o base débil también son pistas para comprender la farmacocinética. [[K3 s. 89]]</p>
  <ul class="ozet"><li><b>Esqueleto de carbono.</b> La química orgánica estudia los compuestos del carbono. [[K3 s. 89]] El carbono del grupo IV puede formar enlaces covalentes también con elementos de los dos extremos de la tabla periódica. [[K3 s. 89]]</li>
  <li><b>Interacción con el agua.</b> En la química inorgánica son frecuentes los enlaces iónicos. [[K3 s. 89]] El libro considera más fuertes los enlaces covalentes y relaciona la débil interacción con el agua con la insolubilidad en agua de muchas moléculas orgánicas. [[K3 s. 89]] La adición de un grupo hidroxilo (–OH) o amino (–NH₂) puede hacer que la molécula sea soluble en agua. [[K3 s. 89]]</li>
  <li><b>Diana fisiológica.</b> El ADN, las proteínas estructurales y los mensajeros químicos son moléculas orgánicas. [[K3 s. 89]] Estas estructuras y sistemas de señalización ayudan a comprender cómo los fármacos modifican los procesos fisiológicos a nivel molecular. [[K3 s. 89]]</li></ul>
  <div class="note plain"><b>Nota del Atlas.</b> El libro atribuye la insolubilidad en agua a la fuerza de los enlaces covalentes. El factor decisivo es que la molécula es apolar y no puede formar puentes de hidrógeno con el agua.</div>
</section>

<section class="wrap blk ders-sec" id="a08a-taslar">
  <h2>Aminoácido, nucleótido y azúcar</h2>
  <p class="intro">Al reconocer un bloque estructural, fíjese en qué grupos porta y en qué punto del esqueleto se unen. [[K3 s. 90–91]]</p>
  <div class="viz a08a-sekiller"><div class="viz-head"><h3>De la base al bloque estructural del ADN y el ARN</h3></div><div data-viz="a08a_nukleotid"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Esquemático/cualitativo. [[K3 s. 90]]</p></div>
  <ul class="ozet">
  <li><b>Aminoácido.</b> En un α-aminoácido, el carbono α terminal del esqueleto hidrocarbonado lleva tanto el grupo amino como el carboxilo. [[K3 s. 90]] De los 20 α-aminoácidos comunes que intervienen en la síntesis de proteínas, el libro clasifica cinco como esenciales porque no pueden sintetizarse. [[K3 s. 90]]</li>
  <li><b>Mensajero o precursor.</b> No todos los aminoácidos se incorporan a péptidos o proteínas. [[K3 s. 90]] La fenilalanina puede convertirse en tirosina, y esta entra en la neurona adrenérgica y participa en la síntesis de catecolaminas. [[K3 s. 90]] La glicina y el glutamato actúan directamente como neurotransmisores en el sistema nervioso central. [[K3 s. 90]] El GABA (ácido γ-aminobutírico), mensajero inhibidor, es un γ-aminoácido y no un α-aminoácido: presenta los grupos amino y carboxilo en los extremos opuestos del esqueleto de butilo. [[K3 s. 90]]</li>
  <li><b>Base y fosfato.</b> Las purinas son adenina y guanina; las pirimidinas, citosina, uracilo y timina. [[K3 s. 90]] Los nucleósidos son intermediarios metabólicos importantes y, al combinarse con fosfatos de alta energía, pueden actuar como cofactores en procesos metabólicos y catabólicos intracelulares. [[K3 s. 90]] Muchos fármacos antineoplásicos son análogos de ácidos nucleicos o de nucleótidos. [[K3 s. 90]]</li></ul>
  <div class="cols"><div class="note plain"><b>Nota del Atlas.</b> El libro cuenta cinco aminoácidos esenciales. En la nutrición humana se aceptan nueve.</div>
  <div class="note plain"><b>Nota del Atlas.</b> El libro llama «ácido nucleico» al componente del nucleósido que se une al azúcar. Este componente es la base nitrogenada.</div></div>
  <p><b>Azúcares.</b> La fórmula general de estos hidratos de carbono naturales es (CH₂O)ₙ. [[K3 s. 91]]</p>
  <div class="tbl-wrap"><table class="tbl"><thead><tr><th>n</th><th>Clase de azúcar</th><th>Ejemplo en el libro</th></tr></thead><tbody>
  <tr><td>3</td><td>Triosa</td><td>Gliceraldehído [[K3 s. 91]]</td></tr><tr><td>4</td><td>Tetrosa</td><td>— [[K3 s. 91]]</td></tr>
  <tr><td>5</td><td>Pentosa</td><td>Ribosa [[K3 s. 91]]</td></tr><tr><td>6</td><td>Hexosa</td><td>Glucosa [[K3 s. 91]]</td></tr>
  </tbody></table></div><p>Las pentosas y las hexosas existen en el organismo en forma de anillo. [[K3 s. 91]] La respiración oxidativa en los tejidos convierte la glucosa en dióxido de carbono y agua. [[K3 s. 91]]</p>
</section>

<section class="wrap blk ders-sec" id="a08a-katekol">
  <h2>Anillo y cadena lateral en las catecolaminas</h2>
  <p class="intro">En la síntesis de catecolaminas, la tirosina se hidroxila (se añade –OH) y se descarboxila (se elimina –COOH). [[K3 s. 91]]</p>
  <div class="viz a08a-sekiller"><div class="viz-head"><h3>¿El anillo o el extremo amino?</h3></div><div data-viz="a08a_katekol"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Esquemático/cualitativo. [[K3 s. 91–92]]</p></div>
  <p>Lea la cadena de etilamina, de dos carbonos, desde el extremo amino. [[K3 s. 91]] El carbono α se une al grupo amino y el carbono β al anillo de catecol, en ambos casos mediante un enlace covalente. [[K3 s. 91]]</p>
  <ul class="ozet"><li><b>Selectividad por el receptor.</b> El tamaño y la naturaleza de los grupos de la amina terminal y del carbono α determinan la selectividad por los adrenoceptores α/β y el comportamiento agonista/antagonista. [[K3 s. 91]]</li>
  <li><b>Metabolismo.</b> La catecol-O-metiltransferasa (COMT) reconoce solo la estructura de catecol, por lo que los derivados que no la portan pueden tener una acción más prolongada. [[K3 s. 91]] La monoaminooxidasa (MAO) degrada solo los fármacos con un único grupo amino, preferentemente aminas primarias; la adrenalina, que es una amina secundaria, también es sustrato. [[K3 s. 91–92]]</li></ul>
  <p>Muchos fármacos son moléculas orgánicas y con frecuencia se obtienen de plantas. [[K3 s. 91]] Evalúe estos esqueletos seleccionados junto con los efectos de los fármacos de las Partes II–IV. [[K3 s. 89]]</p>
</section>

<section class="wrap blk ders-sec" id="a08a-barbiturat">
  <h2>¿Qué grupo cambia en los barbitúricos?</h2>
  <p class="intro">En la condensación del ácido malónico con la urea se forman agua y ácido barbitúrico, el compuesto original de los barbitúricos. [[K3 s. 92]]</p>
  <table class="tbl a08a-tablo"><thead><tr><th>Barbitúrico</th><th>Grupo</th><th>Duración de la acción</th></tr></thead><tbody>
  <tr><td>Fenobarbital</td><td>=O</td><td>Larga [[K3 s. 92]]</td></tr>
  <tr><td>Pentobarbital</td><td>=O</td><td>Intermedia [[K3 s. 92]]</td></tr>
  <tr><td>Tiopental</td><td>=S</td><td>Corta [[K3 s. 92]]</td></tr></tbody></table>
  <div class="viz a08a-sekiller"><div class="viz-head"><h3>¿Qué grupos cambian en el mismo núcleo?</h3></div><div data-viz="a08a_barbiturat"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Esquemático/cualitativo. [[K3 s. 92]]</p></div>
  <p>Los barbitúricos son ácidos débiles, pero también portan grupos imino. [[K3 s. 92]] Al comparar la duración de la acción, fíjese en el tipo de grupos hidrocarbonados unidos al carbono 5. [[K3 s. 92]]</p>
  <ul class="ozet"><li><b>Ceto o tio.</b> El grupo =O del oxibarbitúrico es sustituido por un grupo =S en el tiobarbitúrico. [[K3 s. 92]]</li>
  <li><b>Hígado.</b> El oxibarbitúrico sufre menos metabolismo hepático que el tiobarbitúrico correspondiente. [[K3 s. 92]]</li></ul>
</section>

<section class="wrap blk ders-sec" id="a08a-bdz">
  <h2>Anillo y solubilidad en las benzodiazepinas</h2>
  <p class="intro">Las benzodiazepinas son compuestos heterocíclicos con anillos de seis y siete miembros; algunas tienen además un anillo de cinco miembros. [[K3 s. 93]]</p>
  <div class="viz a08a-sekiller"><div class="viz-head"><h3>Cuando el midazolam pasa de la ampolla al plasma</h3></div><div data-viz="a08a_midazolam"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Esquemático/cualitativo. [[K3 s. 93]]</p></div>
  <p>Los anillos que contienen carbono dificultan que las benzodiazepinas se disuelvan en agua. [[K3 s. 93]] Los cambios en los grupos hidrocarbonados y en el pH permiten otra forma tautomérica en la que el anillo de siete miembros está abierto. [[K3 s. 93]]</p>
  <ul class="ozet">
  <li><b>1,4-benzodiazepinas.</b> El diazepam, el temazepam y el lorazepam pertenecen a este grupo. [[K3 s. 93]] El diazepam intravenoso requiere una emulsión lipídica especial (Diazemuls). [[K3 s. 93]] Entre los metabolitos del diazepam están el oxazepam y el temazepam. [[K3 s. 93]]</li>
  <li><b>Subgrupo heterocíclico.</b> El midazolam es soluble en agua en la ampolla y, al cerrarse el anillo en el plasma, se disuelve mejor en grasa. [[K3 s. 93]]</li>
  <li><b>1,5-benzodiazepinas.</b> El clobazam es un ejemplo de este grupo. [[K3 s. 93]]</li></ul>
</section>

<section class="wrap blk ders-sec" id="a08a-gevsetici">
  <h2>Relajantes musculares no despolarizantes</h2>
  <p class="intro">Estos fármacos se dividen, según su esqueleto, en bisbencilisoquinolinios y aminoesteroides. [[K3 s. 93–94]]</p>
  <div class="viz a08a-sekiller"><div class="viz-head"><h3>Orientación del éster y degradación de Hofmann</h3></div><div data-viz="a08a_ester"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Esquemático/cualitativo. [[K3 s. 93]]</p></div>
  <h3>Esqueleto de bisbencilisoquinolinio</h3>
  <p>En este esqueleto, basado en la estructura de la tubocurarina natural, una cadena de carbonos con dos enlaces éster une dos unidades de isoquinolinio. [[K3 s. 93]] La estructura de isoquinolinio está relacionada con la papaverina, relajante del músculo liso. [[K3 s. 93]]</p>
  <ul class="ozet"><li><b>Carga y presentación.</b> Como ambas unidades tienen nitrógeno cuaternario, la carga es permanente y los fármacos se presentan en forma de sal. [[K3 s. 93]] Muchos isómeros difieren en su actividad. [[K3 s. 93]]</li>
  <li><b>Atracurio.</b> Los anillos heterocíclicos son voluminosos y entre los nitrógenos cuaternarios hay aproximadamente 1 nm. [[K3 s. 93]]</li></ul>
  <h3>Esqueleto aminoesteroide</h3>
  <p>La relativa rigidez del núcleo hidrocarbonado policíclico hace del esteroide un esqueleto adecuado para muchos fármacos. [[K3 s. 94]] Los relajantes musculares aminoesteroides, Althesin por vía intravenosa y las hormonas corticosteroides comparten este núcleo. [[K3 s. 94]]</p>
  <ul class="ozet"><li><b>Posición.</b> La numeración de los carbonos ayuda a identificar los metabolitos y las sustituciones. [[K3 s. 94]] Son importantes tanto la distancia entre los nitrógenos como los grupos acetilo unidos por enlaces éster en las posiciones 3 y 17. [[K3 s. 94]]</li>
  
  <li><b>Presentación.</b> Para que el núcleo esteroideo se disuelva fácilmente en agua se necesita una sustitución hidrófila, y en la familia hay fármacos poco solubles en agua. [[K3 s. 94]] El vecuronio se presenta liofilizado para mantener su estabilidad: el producto congelado rápidamente se seca a alto vacío. [[K3 s. 94]]</li></ul>
  <div class="tbl-wrap"><table class="tbl a08a-tablo"><thead><tr><th>Fármaco</th><th>Estado de los nitrógenos</th></tr></thead><tbody>
  <tr><td>Pancuronio</td><td>Porta dos nitrógenos cuaternarios (bicuaternario). [[K3 s. 94]]</td></tr>
  <tr><td>Vecuronio y rocuronio</td><td>Cada uno tiene un solo nitrógeno cuaternario (monocuaternario). [[K3 s. 94]] El nitrógeno en la posición 2 se protona a pH 7,4. [[K3 s. 94]]</td></tr></tbody></table></div>
</section>

<section class="wrap blk ders-sec" id="a08a-opioid">
  <h2>Dónde está el cambio en los opioides</h2>
  <p class="intro">En la estructura de anillos complejos del compuesto original, la morfina, el –OH fenólico de la posición 3 es imprescindible para la actividad de tipo morfina, mientras que el –OH de ciclohexanol de la posición 6 no lo es. [[K3 s. 94]]</p>
  <div class="viz a08a-sekiller"><div class="viz-head"><h3>Dos hidroxilos en la morfina, dos resultados distintos</h3></div><div data-viz="a08a_morfin"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Esquemático/cualitativo. [[K3 s. 94]]</p></div>
  <p>La especial importancia del anillo fenólico en los fármacos de tipo morfina se aprecia al ver en qué posición se hace el mismo cambio. [[K3 s. 94–95]]</p>
  <ul class="ozet"><li><b>Diamorfina.</b> La acetilación en las posiciones 3 y 6 da lugar a este profármaco. [[K3 s. 94–95]] La solubilidad en grasa aumenta, el efecto se inicia más rápido y para la actividad solo se requiere la desacetilación en la posición 3. [[K3 s. 95]]</li>
  <li><b>Codeína y derivados 6-ceto.</b> En la codeína, al metilarse el –OH de la posición 3, aumenta la solubilidad en grasa pero disminuye la actividad. [[K3 s. 95]] En los derivados 6-ceto la actividad aumenta. [[K3 s. 95]]</li>
  <li><b>Amina y anillos.</b> El grupo amino es necesario para unirse al receptor, y la sustitución en él puede dar antagonistas como la naloxona. [[K3 s. 95]] Para la actividad no se necesitan todos los anillos; el más importante es el fenólico. [[K3 s. 95]] El fentanilo y sus derivados son ejemplo de la pérdida de varios anillos. [[K3 s. 95]]</li></ul>
</section>

<section class="wrap blk ders-sec" id="a08a-p1">
<h2>Part I · Preguntas de verdadero o falso con varias afirmaciones</h2><p>Evalúe cada afirmación de forma independiente y compare su razonamiento con la explicación.</p>
<div class="viz"><div data-viz="mtf" data-q="far08a-1"></div></div>
<div class="viz"><div data-viz="mtf" data-q="far08a-2"></div></div>
<div class="viz"><div data-viz="mtf" data-q="far08a-3"></div></div>
</section>
<section class="wrap blk ders-sec" id="a08a-p2"><h2>Part II · SOE 2 (farmacología)</h2>
<div class="card soe-soru"><span class="tag basic">Pregunta inicial</span><p><b>Compare las posiciones 3 y 6 de la morfina. ¿Cómo explican estas dos posiciones las propiedades de la diamorfina, la codeína y los glucurónidos de la morfina?</b></p></div>
<h3>Esquema de respuesta</h3><ol class="iskelet">
<li>En la posición 3 hay un –OH fenólico y en la posición 6, un –OH de ciclohexanol. [[K3 s. 94]]</li>
<li>Para la actividad de tipo morfina se necesita el –OH fenólico de la posición 3. [[K3 s. 94]]</li>
<li>El 3-glucurónido es inactivo, mientras que el 6-glucurónido es activo. [[K3 s. 94]]</li>
<li>La diamorfina, acetilada en ambas posiciones, es más lipófila y su efecto se inicia más rápido. [[K3 s. 94–95]] Para la actividad debe eliminarse el acetilo de la posición 3. [[K3 s. 95]]</li>
<li>En la codeína, la metilación de la posición 3 aumenta la solubilidad en grasa y reduce la actividad. [[K3 s. 95]]</li></ol>
<div class="cols"><div class="note"><b>Dibuje.</b> Trace desde la morfina dos ramas hacia las posiciones 3 y 6. Señale la actividad de los glucurónidos y la ubicación del grupo metilo en la codeína. [[K3 s. 94–95]] Añada los dos acetilos de la diamorfina y rodee con un círculo el que debe eliminarse para la actividad. [[K3 s. 94–95]]</div>
<div class="note plain"><b>Posibles preguntas adicionales.</b> ¿Cómo puede un cambio en el grupo amino modificar el efecto sobre el receptor? [[K3 s. 95]] ¿Cómo se distinguen las formas del midazolam en la ampolla y en el plasma? [[K3 s. 93]]</div></div></section>
<section class="wrap blk ders-sec" id="a08a-ozet"><h2>Resumen</h2><ul class="ozet">
<li>Un grupo funcional puede modificar la selección de la diana, la solubilidad o ambas. [[K3 s. 89]]</li>
<li>Al añadir fosfato a un nucleósido se forma un nucleótido. [[K3 s. 90]]</li>
<li>La COMT requiere dos hidroxilos adyacentes en el anillo; para la MAO es importante la estructura de la amina. [[K3 s. 91–92]]</li>
<li>En la duración de acción de un barbitúrico son determinantes los grupos del carbono 5. [[K3 s. 92]]</li>
<li>Las formas de anillo abierto y cerrado del midazolam se disuelven en medios distintos. [[K3 s. 93]]</li>
<li>La orientación de los ésteres explica por qué la degradación de Hofmann se da en el atracurio y no en el mivacurio. [[K3 s. 93]]</li>
<li>La glucuronidación en las posiciones 3 y 6 de la morfina da metabolitos con actividades distintas. [[K3 s. 94]]</li></ul>
<div data-viz="tamam" data-modul="farmakoloji" data-bolum="08a"></div>
<nav class="ders-gec" aria-label="Entre lecciones"><a href="#/dersler/farmakoloji/07b">← 07b · Infusión controlada por objetivo y semivida sensible al contexto</a><a href="#/dersler/farmakoloji/08b">Siguiente: 08b · Miniglosario de química farmacéutica →</a></nav></section>`,
};
