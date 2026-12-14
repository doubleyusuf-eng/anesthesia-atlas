VERI.sorular = VERI.sorular || {};
VERI.sorular['far02a-1'] = {
  no: 1, kok: 'Absorción oral y biodisponibilidad', kagit: 'Paper A · Farmacología', kaynak: '[[K3 s. 9–11]]',
  onermeler: [
    { t: 'La mayor parte de una dosis de aspirina se absorbe en el estómago.', d: false, n: 'A pesar del inicio rápido en el estómago, la mayor parte de la absorción ocurre en el intestino delgado por la superficie que aportan las vellosidades. [[K3 s. 9–10]]' },
    { t: 'El propranolol está menos ionizado en el duodeno que en el estómago.', d: true, n: 'Esta base débil está ionizada en el estómago, mientras que en el duodeno aumenta su fracción no ionizada y puede absorberse. [[K3 s. 9]]' },
    { t: 'Con dosis en bolo iguales, la biodisponibilidad oral se calcula dividiendo el AUC intravenosa entre el AUC oral.', d: false, n: 'El denominador es el área bajo la curva de concentración-tiempo tras la administración IV y el numerador, el área correspondiente a la vía oral. [[K3 s. 10–11]]' },
    { t: 'La absorción de la tetraciclina tomada con leche disminuye.', d: true, n: 'El calcio de la leche reduce la absorción de la tetraciclina. [[K3 s. 10]]' },
    { t: 'El fenobarbital aumenta la biodisponibilidad oral de la warfarina.', d: false, n: 'El fenobarbital induce las enzimas hepáticas y reduce la biodisponibilidad de la warfarina. [[K3 s. 10]]' }
  ]
};
VERI.sorular['far02a-2'] = {
  no: 2, kok: 'Extracción hepática y perfusión tisular', kagit: 'Paper A · Farmacología', kaynak: '[[K3 s. 11–13]]',
  onermeler: [
    { t: 'La constante de Michaelis es la concentración de sustrato a la que la velocidad de reacción alcanza la mitad de la velocidad máxima.', d: true, n: 'A esta concentración, la enzima trabaja al 50% de su velocidad máxima. [[K3 s. 11]]' },
    { t: 'El flujo sanguíneo hepático determina en gran medida la cantidad de lidocaína que se metaboliza en el hígado.', d: true, n: 'La captación celular y el metabolismo rápidos mantienen el gradiente, y el fármaco unido se equilibra con rapidez con el fármaco libre. [[K3 s. 12]]' },
    { t: 'En el metabolismo de la fenitoína, la extracción hepática aumenta cuando se satura la enzima.', d: false, n: 'Cuando el nivel intracelular se mantiene alto, la diferencia de concentración se reduce y la extracción disminuye. [[K3 s. 12]]' },
    { t: 'El shock puede reducir de forma marcada la absorción subcutánea de fármacos.', d: true, n: 'La absorción desde el tejido subcutáneo depende del flujo sanguíneo local y regional. [[K3 s. 13]]' },
    { t: 'La fenitoína intramuscular es una opción adecuada si la perfusión muscular es suficiente.', d: false, n: 'La fenitoína es un ejemplo de fármaco que no puede administrarse por vía intramuscular. [[K3 s. 13]]' }
  ]
};
VERI.sorular['far02a-3'] = {
  no: 3, kok: 'Administración inhalatoria y neuroaxial', kagit: 'Paper A · Farmacología', kaynak: '[[K3 s. 14–15]]',
  onermeler: [
    { t: 'El óxido nítrico inhalado no pasa a la circulación pulmonar.', d: false, n: 'Pasa a la circulación pulmonar y su semivida es corta porque se une a la hemoglobina. [[K3 s. 14]]' },
    { t: 'El salbutamol inhalado a dosis altas puede causar hipopotasemia.', d: true, n: 'Entre los efectos sistémicos de los agonistas β₂ inhalados a dosis altas se encuentran la hipopotasemia y la taquicardia. [[K3 s. 14]]' },
    { t: 'Añadir bicarbonato al anestésico local epidural acelera el inicio del bloqueo.', d: true, n: 'El pH de la solución aumenta y crece la fracción no ionizada, que puede atravesar la membrana. [[K3 s. 14–15]]' },
    { t: 'La duración de acción de la bupivacaína epidural es mayor que la de la lidocaína.', d: true, n: 'La unión al tejido determina la duración del bloqueo y la bupivacaína actúa durante más tiempo. [[K3 s. 15]]' },
    { t: 'Con bupivacaína hiperbárica, la extensión del bloqueo subaracnoideo puede limitarse con la posición del paciente.', d: true, n: 'Cuando se usa una solución hiperbárica, una posición adecuada puede limitar el grado de extensión del bloqueo. [[K3 s. 15]]' }
  ]
};

const A02A_NAV = [
  ['oral', 'Elección de la vía y absorción oral'], ['ilk', 'Biodisponibilidad'], ['er', 'Extracción'],
  ['mukoza', 'Vías mucosas'], ['kan', 'Músculo y tejido subcutáneo'], ['deri', 'Piel'],
  ['akciger', 'Inhalación'], ['blok', 'Vías neuroaxiales'], ['p1', 'Part I'], ['p2', 'Part II'], ['ozet', 'Resumen']
];
SAYFALAR['dersler/farmakoloji/02a'] = {
  grup: 'dersler', eyebrow: 'Farmacología · Parte 1 · Capítulo 2 · Lección 02a', baslik: 'Absorción y vías de administración',
  lede: 'El tejido diana y el preparado disponible determinan la vía de administración del fármaco. [[K3 s. 9]] En la vía elegida, tanto las características del fármaco como las del paciente modifican la velocidad de absorción y la cantidad absorbida. [[K3 s. 9]]',
  html: `
<nav class="wrap ders-nav" aria-label="En esta lección">${A02A_NAV.map(([id, ad], i) => `<button type="button" data-scroll="a02a-${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>
<section class="wrap blk ders-sec" id="a02a-oral">
<h2>Elección de la vía y absorción oral</h2>
<p class="intro">Que la absorción empiece rápido en el estómago no significa que la mayor parte de la dosis se absorba allí. [[K3 s. 9–10]]</p>
<div class="viz"><div class="viz-head"><h3>¿Qué fármaco atraviesa la mucosa?</h3></div><div data-viz="a02a_oral"></div><p class="viz-cap" aria-live="polite">Seleccione el fármaco y observe cómo cambia el lugar de absorción cuando cambia la ionización. La aspirina empieza a absorberse con rapidez en el estómago. [[K3 s. 9–10]]</p><p class="viz-foot">Esquemático/cualitativo. [[K3 s. 9–10]]</p></div>
<p>En anestesia se usan con frecuencia las vías inhalatoria, IV, oral, IM, rectal, epidural e intratecal; las vías transdérmica, subcutánea y sublingual también son opciones. [[K3 s. 9]]</p>
<p>Para llegar a la circulación, el fármaco oral debe atravesar la mucosa. [[K3 s. 9]] Si no tiene un transportador específico, la parte que atraviesa con facilidad la membrana lipídica es la fracción no ionizada. [[K3 s. 9]] El lugar de absorción lo determinan las propiedades del fármaco junto con el pH, que cambia a lo largo del tubo digestivo. [[K3 s. 9]]</p>
<ul class="ozet">
<li><b>Ácidos.</b> En el estómago ácido, la aspirina no está ionizada y se absorbe más rápido que las bases. [[K3 s. 9]] El efecto empieza pronto y la absorción continúa incluso en la estasis gastrointestinal. [[K3 s. 10]] Como las vellosidades aportan una gran superficie, incluso los fármacos ácidos se absorben en su mayor parte en el intestino delgado. [[K3 s. 10]]</li>
<li><b>Base débil y carga permanente.</b> El propranolol está ionizado en el estómago y se absorbe en el duodeno porque allí permanece relativamente sin carga. [[K3 s. 9]] En cambio, las sales de vecuronio y de glicopirrolato conservan su carga y no se absorben por el tubo digestivo. [[K3 s. 9]]</li>
<li><b>El objetivo puede ser local.</b> La vancomicina oral en la colitis pseudomembranosa y los antiácidos en el estómago actúan sin pasar a la circulación. [[K3 s. 9]] En este caso, la absorción sistémica puede causar efectos adversos. [[K3 s. 9]]</li>
<li><b>Si el objetivo es la circulación.</b> La vía intravenosa (IV) es directa y más fiable. [[K3 s. 9]] Al no existir una fase de absorción, la concentración plasmática es independiente de la absorción gastrointestinal y de la perfusión de la piel o del músculo. [[K3 s. 9]]</li>
<li><b>El precio de la vía IV.</b> El preparado suele ser más caro que su equivalente oral. [[K3 s. 9]] El nivel inicial alto de algunos fármacos puede causar efectos adversos y el acceso venoso central conlleva además un riesgo propio. [[K3 s. 9]] Aun así, la mayoría de los fármacos de cuidados intensivos se administran en perfusión IV. [[K3 s. 9]]</li>
</ul>
</section>
<section class="wrap blk ders-sec" id="a02a-ilk">
<h2>¿Qué parte de la dosis oral llega a la circulación?</h2>
<p class="intro">La biodisponibilidad expresa la fracción de la dosis que llega a la circulación sistémica, comparándola con la misma dosis IV. [[K3 s. 10]]</p>
<div class="viz"><div class="viz-head"><h3>De la dosis oral a la circulación sistémica</h3></div><div data-viz="a02a_ilk"></div><p class="viz-cap" aria-live="polite">Observe primero qué parte de la dosis se absorbe y después cuánto queda tras atravesar la pared intestinal y el hígado. [[K3 s. 10]]</p><p class="viz-foot">Esquemático/cualitativo. [[K3 s. 10–11]]</p></div>
<p>El fármaco absorbido en el intestino va al hígado por la vena porta; las mucosas bucal y rectal son excepciones a este recorrido. [[K3 s. 10]] La pérdida por efecto de primer paso puede empezar incluso antes de llegar al hígado: por ejemplo, la NTG se metaboliza en la pared intestinal. [[K3 s. 10]]</p>
<p><b>F<sub>B</sub> = F<sub>A</sub> × F<sub>G</sub> × F<sub>H</sub>.</b> [[K3 s. 10]] Para una biodisponibilidad oral alta, el fármaco debe mantenerse estable en el tubo digestivo, absorberse bien y metabolizarse poco en el primer paso. [[K3 s. 10]]</p>
<div class="viz"><div class="viz-head"><h3>¿Qué área se mide para la biodisponibilidad?</h3></div><div data-viz="a02a_alan"></div><p class="viz-cap" aria-live="polite">Con las opciones oral e IV, examine por separado el numerador y el denominador. Cada uno es el área bajo la curva de concentración-tiempo medida tras la misma dosis en bolo. [[K3 s. 10–11]]</p><p class="viz-foot">Esquemático/cualitativo. Las curvas no contienen datos de medición. [[K3 s. 10–11]]</p></div>
<p>Compare las áreas bajo las curvas de concentración-tiempo (AUC) tras bolos orales e IV iguales: <b>F<sub>B</sub> = AUC<sub>oral</sub> / AUC<sub>IV</sub></b>. [[K3 s. 10–11]] La biodisponibilidad suele ser la más baja por vía oral, de modo que una dosis oral cercana a la dosis IV puede no alcanzar una concentración plasmática suficiente. [[K3 s. 10]]</p>
<ul class="ozet">
<li><b>Preparado.</b> Los líquidos y las partículas pequeñas se dispersan con rapidez. [[K3 s. 10]] Las partículas grandes o los aglutinantes que impiden la disolución en el estómago (por ejemplo, el recubrimiento entérico) pueden retrasar la absorción. [[K3 s. 10]]</li>
<li><b>Alimentos y fármacos.</b> Las sustancias tomadas a la vez pueden unirse al fármaco o inactivarlo. [[K3 s. 10]] El Ca²⁺ de la leche reduce la absorción de la tetraciclina. [[K3 s. 10]]</li>
<li><b>Paciente.</b> La malabsorción congénita o adquirida modifica la absorción; ejemplos son la celiaquía y el esprúe tropical. [[K3 s. 10]] La estasis gástrica por traumatismo o por fármacos prolonga el tiempo de tránsito intestinal. [[K3 s. 10]]</li>
<li><b>Actividad enzimática.</b> El fenobarbital induce las enzimas hepáticas, intensifica el metabolismo de primer paso y reduce la biodisponibilidad de la warfarina. [[K3 s. 10]] La inhibición puede actuar en sentido contrario: la cimetidina puede aumentar la biodisponibilidad del propranolol. [[K3 s. 10–11]]</li>
</ul>
</section>
<section class="wrap blk ders-sec" id="a02a-er">
<h2>¿Cuánto fármaco elimina el hígado de la sangre?</h2>
<p class="intro">La razón de extracción (RE) es la fracción de fármaco que el hígado elimina de la sangre. [[K3 s. 11]]</p>
<div class="viz"><div class="viz-head"><h3>¿Qué paso limita la extracción?</h3></div><div data-viz="a02a_er"></div><p class="viz-cap" aria-live="polite">Con el propofol y la lidocaína, la captación celular y el metabolismo son rápidos. [[K3 s. 12]] Seleccione los demás grupos y compare el paso limitante.</p><p class="viz-foot">Esquemático/cualitativo. [[K3 s. 11–12]]</p></div>
<p>Piense en tres determinantes a la vez: el flujo sanguíneo hepático, la captación por el hepatocito y la capacidad enzimática de la célula. [[K3 s. 11]] La constante de Michaelis (Kₘ) es la concentración de sustrato a la que se alcanza el 50% de la velocidad máxima de la enzima. [[K3 s. 11]] En la clasificación del libro, la Kₘ está muy por encima de las concentraciones clínicas en las enzimas de alta capacidad y cerca de ellas en las de baja capacidad. [[K3 s. 11]]</p>
<div class="note plain"><b>Nota del Atlas.</b> El libro asocia una alta capacidad metabólica con una Kₘ alta. La Vₘₐₓ indica la velocidad máxima de la reacción enzimática; la Kₘ por sí sola no determina la capacidad.</div>
<div class="tbl-wrap"><table class="tbl"><thead><tr><th>Grupo de fármacos</th><th>Mecanismo que explica la extracción</th></tr></thead><tbody>
<tr><th>Captación rápida, alta capacidad<br>Propofol, lidocaína</th><td>Mientras el fármaco libre se capta con rapidez, el fármaco unido se disocia y mantiene el equilibrio. [[K3 s. 12]] El metabolismo rápido sostiene el gradiente plasma-célula. [[K3 s. 12]] La cantidad total metabolizada es independiente de la unión y depende en gran medida del flujo sanguíneo. [[K3 s. 12]]</td></tr>
<tr><th>Baja capacidad, alta unión (&gt;90%)<br>Fenitoína, diazepam</th><td>La capacidad metabólica limita la extracción. [[K3 s. 12]] La competencia por la unión aumenta de forma marcada la concentración libre; al acelerarse al principio la captación y el metabolismo, el nivel plasmático libre no cambia de forma significativa. [[K3 s. 12]] En la saturación, el nivel intracelular se mantiene alto, el gradiente se reduce y disminuyen la captación y la RE. [[K3 s. 12]]</td></tr>
<tr><th>Baja capacidad, baja unión</th><td>La cantidad total metabolizada no se ve afectada por los cambios en el flujo sanguíneo ni en la unión a proteínas. [[K3 s. 12]]</td></tr>
</tbody></table></div>
<p>En el grupo de alta unión y baja capacidad, el cambio de la unión es más importante que el del flujo sanguíneo. [[K3 s. 12]] En los fármacos de índice terapéutico estrecho, la saturación puede causar una toxicidad marcada; por eso, sobre todo cuando cambia el tratamiento concomitante, debe vigilarse con regularidad la concentración plasmática. [[K3 s. 12]]</p>
</section>
<section class="wrap blk ders-sec" id="a02a-mukoza">
<h2>Vías sublingual, nasal, bucal y rectal</h2>
<p class="intro">Evitar la circulación portal puede aumentar la biodisponibilidad, pero la absorción por la mucosa no ocurre a la misma velocidad en todas las zonas. [[K3 s. 10–12]]</p>
<div class="viz"><div class="viz-head"><h3>¿Cómo cambia el efecto según la mucosa elegida?</h3></div><div data-viz="a02a_mukoza"></div><p class="viz-cap" aria-live="polite">Con la administración sublingual, nasal y bucal, el efecto empieza con rapidez y se evita la circulación portal. [[K3 s. 12]] Seleccione la administración rectal y examine la importancia de la superficie.</p><p class="viz-foot">Esquemático/cualitativo. [[K3 s. 12]]</p></div>
<ul class="ozet">
<li><b>Efecto rápido.</b> El libro cita como ejemplos el espray de nitroglicerina (NTG) en la angina y el nifedipino sublingual para controlar con relativa rapidez la presión arterial alta. [[K3 s. 12]]</li>
<li><b>Si no se puede usar la vía oral.</b> Puede considerarse la administración rectal: los esteroides pueden administrarse para lograr un efecto local en la enfermedad inflamatoria intestinal y los supositorios de diclofenaco para obtener analgesia sistémica. [[K3 s. 12]] Hay pocas pruebas de que la vía rectal sea más eficaz que la oral. [[K3 s. 12]]</li>
</ul>
<div class="note plain"><b>Nota del Atlas.</b> El libro cita el nifedipino sublingual como ejemplo de control rápido de la tensión arterial. Como puede reducir la presión arterial de forma impredecible, no se recomienda el uso sublingual del nifedipino de acción corta con este fin.</div>
</section>
<section class="wrap blk ders-sec" id="a02a-kan">
<h2>Perfusión en el músculo y el tejido subcutáneo</h2>
<p class="intro">Cuando el efecto se retrasa tras una inyección, tenga en cuenta que la dosis puede estar retenida en el tejido. [[K3 s. 12–13]]</p>
<div class="viz"><div class="viz-head"><h3>Cuando el flujo sanguíneo se restablece</h3></div><div data-viz="a02a_kan"></div><p class="viz-cap" aria-live="polite">Si la perfusión es insuficiente, el fármaco que queda en el músculo puede no actuar a tiempo. [[K3 s. 12–13]] Observe cómo se restablece el flujo.</p><p class="viz-foot">Esquemático/cualitativo. [[K3 s. 12–13]]</p></div>
<div class="cols"><div class="card"><h3>Intramuscular (IM)</h3><ul>
<li>Evita los problemas de absorción de la vía oral y la biodisponibilidad se aproxima a 1. [[K3 s. 12]] El efecto suele empezar antes que por vía oral y, con algunos fármacos, comienza casi tan pronto como por vía IV. [[K3 s. 12]]</li>
<li>Como la absorción depende de la perfusión local, se prefiere el deltoides, el cuádriceps o el glúteo, bien irrigados. [[K3 s. 12–13]] Si la perfusión es dudosa, se prefiere la vía IV. [[K3 s. 13]]</li>
<li>La fenitoína no puede administrarse por vía IM y la inyección de ciclizina puede ser dolorosa. [[K3 s. 13]] Hay riesgo de absceso local, hematoma e inyección intravascular accidental. [[K3 s. 13]] En los trastornos de la coagulación debe evitarse la inyección IM. [[K3 s. 13]]</li>
</ul></div><div class="card"><h3>Subcutánea</h3><ul>
<li>Algunos fármacos se absorben bien y esta vía es la preferida para la heparina a dosis bajas. [[K3 s. 13]]</li>
<li>Si el cumplimiento terapéutico es difícil, un preparado de depósito puede ser útil; así se han usado los antipsicóticos y algunos anticonceptivos. [[K3 s. 13]]</li>
<li>La absorción de la insulina preparada con zinc o con protamina puede prolongarse varias horas. [[K3 s. 13]]</li>
<li>Cuando disminuye el flujo sanguíneo local y regional, sobre todo en el shock, la absorción puede reducirse de forma marcada. [[K3 s. 13]]</li>
</ul></div></div>
</section>
<section class="wrap blk ders-sec" id="a02a-deri">
<h2>Efecto en la piel y paso sistémico a través de la piel</h2>
<p class="intro">En la piel se puede buscar un efecto local o, evitando el primer paso, aumentar la biodisponibilidad sistémica. [[K3 s. 13]]</p>
<div class="viz"><div class="viz-head"><h3>En la administración cutánea, ¿cuál es el objetivo?</h3></div><div data-viz="a02a_deri"></div><p class="viz-cap" aria-live="polite">Para un efecto local en la piel pueden usarse esteroides y, para un efecto sistémico, el fentanilo y los nitratos pueden administrarse por vía transdérmica. [[K3 s. 13]] Cambie el objetivo.</p><p class="viz-foot">Esquemático/cualitativo. [[K3 s. 13–14]]</p></div>
<p>La alta liposolubilidad y la buena irrigación regional facilitan la absorción transdérmica; por eso se prefieren el tórax y el abdomen a las extremidades. [[K3 s. 13]] El parche proporciona un perfil cinético más uniforme con una liberación lenta y constante. [[K3 s. 13]] Como se libera poco fármaco cada vez, los fármacos potentes son más adecuados para el efecto sistémico. [[K3 s. 13]]</p>
<p>Compare los dos preparados tópicos más usados para la anestesia de la piel antes de una venopunción, un injerto cutáneo y pequeños procedimientos quirúrgicos. [[K3 s. 13]]</p>
<div class="tbl-wrap"><table class="tbl"><thead><tr><th>Preparado</th><th>Efecto en el lugar de aplicación</th></tr></thead><tbody>
<tr><th>EMLA</th><td>Es una mezcla eutéctica de lidocaína y prilocaína; el libro explica la fase gel porque cada agente reduce el punto de ebullición del otro. [[K3 s. 13]] En la piel se observa vasoconstricción. [[K3 s. 13]]</td></tr>
<tr><th>Tetracaína</th><td>Es un anestésico local de tipo éster y puede causar vasodilatación por una ligera liberación local de histamina. [[K3 s. 13–14]] La venodilatación puede ser útil antes de la punción. [[K3 s. 14]]</td></tr>
</tbody></table></div>
<div class="note plain"><b>Nota del Atlas.</b> El libro dice que, en la mezcla eutéctica, el punto de ebullición desciende. En una mezcla eutéctica, lo que desciende es el punto de fusión.</div>
</section>
<section class="wrap blk ders-sec" id="a02a-akciger">
<h2>¿Adónde llega el fármaco por inhalación?</h2>
<p class="intro">El método de administración y el diámetro de la gotícula determinan si el fármaco permanece en la mucosa de la vía aérea o llega al alvéolo. [[K3 s. 14]]</p>
<div class="viz"><div class="viz-head"><h3>El recorrido de la gotícula</h3></div><div data-viz="a02a_akciger"></div><p class="viz-cap" aria-live="polite">Observe cómo una gotícula pequeña puede llegar al alvéolo y compare después la zona que alcanza una gotícula grande. [[K3 s. 14]]</p><p class="viz-foot">Esquemático/cualitativo. [[K3 s. 14]]</p></div>
<p>La superficie de absorción de 70 m² del pulmón adulto puede permitir un aumento rápido de la concentración sistémica y un inicio precoz del efecto en una diana distante. [[K3 s. 14]] Los anestésicos volátiles se administran por inhalación y su objetivo final es el sistema nervioso central (su cinética se trata en el Capítulo 9). [[K3 s. 14]]</p>
<div class="tbl-wrap"><table class="tbl"><thead><tr><th>Fármaco y objetivo</th><th>Consecuencia de la absorción</th></tr></thead><tbody>
<tr><th>Broncodilatador</th><td>El broncodilatador inhalado o nebulizado actúa sobre los bronquios. [[K3 s. 14]] Un agonista β₂ inhalado a dosis altas (por ejemplo, salbutamol) puede causar taquicardia e hipopotasemia. [[K3 s. 14]]</td></tr>
<tr><th>Esteroide inhalado</th><td>El uso crónico puede causar efectos adversos cushingoides. [[K3 s. 14]]</td></tr>
<tr><th>Adrenalina nebulizada</th><td>Se usa en el edema de la vía aérea superior que causa estridor. [[K3 s. 14]] Aunque el pulmón metaboliza con facilidad las catecolaminas, la adrenalina absorbida puede causar taquicardia marcada, arritmia e hipertensión. [[K3 s. 14]]</td></tr>
<tr><th>Lidocaína tópica</th><td>Si se absorbe en cantidad suficiente antes de la intubación con fibroscopio, puede producirse toxicidad sistémica. [[K3 s. 14]]</td></tr>
<tr><th>Óxido nítrico inhalado</th><td>Llega al alvéolo y dilata los vasos pulmonares. [[K3 s. 14]] Aunque pasa a la circulación pulmonar, su unión a la hemoglobina acorta la semivida, de modo que no produce un efecto sistémico no deseado. [[K3 s. 14]]</td></tr>
</tbody></table></div>
</section>
<section class="wrap blk ders-sec" id="a02a-blok">
<h2>Administración epidural e intratecal</h2>
<p class="intro">En la anestesia local epidural, el inicio lo determina la fracción que puede atravesar la membrana y la duración del bloqueo, la unión al tejido. [[K3 s. 14–15]]</p>
<div class="viz"><div class="viz-head"><h3>¿Qué característica del bloqueo epidural cambia?</h3></div><div data-viz="a02a_blok"></div><p class="viz-cap" aria-live="polite">Compare las opciones de bicarbonato sódico y vasoconstrictor. La primera acelera el inicio del bloqueo y la segunda prolonga el efecto. [[K3 s. 15]]</p><p class="viz-foot">Esquemático/cualitativo. [[K3 s. 14–15]]</p></div>
<p>Los anestésicos locales son bases con un pKa superior a 7,4 y, al pH fisiológico, están en su mayor parte ionizados. [[K3 s. 14]] El pKa de la lidocaína es menor que el de la bupivacaína, por lo que está menos ionizada y el bloqueo comienza antes. [[K3 s. 14–15]] Por eso, antes de la cirugía suele elegirse la lidocaína para reforzar con una dosis adicional un bloqueo epidural ya establecido. [[K3 s. 15]] El efecto de la bupivacaína, en cambio, dura más. [[K3 s. 15]]</p>
<ul class="ozet">
<li><b>Uso epidural.</b> Proporciona analgesia y anestesia regionales. [[K3 s. 14]] En el dolor agudo se han usado anestésicos locales, opioides, ketamina y clonidina; en el dolor crónico, se administran esteroides con fines diagnósticos y terapéuticos. [[K3 s. 14]]</li>
<li><b>Administración y absorción.</b> Puede darse un bolo único, o bien bolos repetidos o una perfusión a través del catéter. [[K3 s. 14]] Sobre todo con la perfusión, una cantidad importante de fármaco puede pasar a la circulación sistémica. [[K3 s. 15]] Los opioides y anestésicos locales epidurales de uso habitual causan una morbilidad grave a niveles sistémicos tóxicos. [[K3 s. 15]]</li>
<li><b>Vía intratecal.</b> En comparación con la epidural, basta muy poco fármaco, la cantidad que pasa a la circulación es pequeña y los efectos sistémicos no deseados son infrecuentes. [[K3 s. 15]] La extensión del bloqueo subaracnoideo la determinan el volumen y el tipo de solución. [[K3 s. 15]] Con bupivacaína hiperbárica («pesada»), una posición adecuada del paciente puede limitar la extensión. [[K3 s. 15]]</li>
</ul>
</section>
<section class="wrap blk ders-sec" id="a02a-p1">
<h2>Part I · Verdadero/falso múltiple</h2><p>Valore cada afirmación por separado y compare su razonamiento con la explicación.</p>
<div class="viz"><div data-viz="mtf" data-q="far02a-1"></div></div>
<div class="viz"><div data-viz="mtf" data-q="far02a-2"></div></div>
<div class="viz"><div data-viz="mtf" data-q="far02a-3"></div></div>
</section>
<section class="wrap blk ders-sec" id="a02a-p2">
<h2>Part II · SOE 2 · Farmacología</h2>
<div class="card soe-soru"><span class="tag basic">Pregunta inicial</span><p><b>Cuando se administra la misma dosis en bolo por vía oral e intravenosa, ¿cómo compara la biodisponibilidad? Explique el recorrido de la dosis oral y las pérdidas.</b></p></div>
<h3>Esquema de respuesta</h3><ol class="iskelet">
<li>La dosis IV entra directamente en la circulación y evita la fase de absorción. [[K3 s. 9]]</li>
<li>Para ambas vías, registre la concentración frente al tiempo y calcule las áreas bajo la curva; divida el área oral entre el área IV. [[K3 s. 10–11]]</li>
<li>F<sub>A</sub> es la fracción absorbida de la dosis; el preparado y la interacción con los alimentos pueden afectar a este paso. [[K3 s. 10]]</li>
<li>La fracción que queda tras el metabolismo en la mucosa intestinal es F<sub>G</sub>; la NTG es un ejemplo de esta pérdida. [[K3 s. 10]]</li>
<li>La fracción del fármaco que llega al hígado con la sangre portal y queda tras el metabolismo hepático es F<sub>H</sub>; el producto de las tres fracciones da F<sub>B</sub>. [[K3 s. 10]]</li>
</ol>
<div class="cols"><div class="note"><b>Dibuje.</b> Marque por orden las tres fracciones desde la dosis oral hasta la circulación sistémica y añada al lado la entrada directa de la vía IV y el cociente de AUC. [[K3 s. 9–11]]</div><div class="note plain"><b>Posibles preguntas adicionales.</b> ¿Cómo modifica el fenobarbital la biodisponibilidad de la warfarina? [[K3 s. 10]] ¿Por qué es importante la unión a proteínas en el caso de la fenitoína? [[K3 s. 12]] ¿Qué riesgo aparece cuando se restablece la perfusión muscular? [[K3 s. 13]]</div></div>
</section>
<section class="wrap blk ders-sec" id="a02a-ozet"><h2>Resumen</h2><ul class="ozet">
<li>En la absorción oral, la gran superficie del intestino delgado es tan importante como la ionización. [[K3 s. 9–10]]</li>
<li>Una parte de la cantidad absorbida puede perderse en el primer paso por la pared intestinal y el hígado. [[K3 s. 10–11]]</li>
<li>En el propofol, el flujo sanguíneo hepático determina la cantidad metabolizada; en la fenitoína, la capacidad metabólica y la unión determinan la extracción. [[K3 s. 12]]</li>
<li>Cuando vuelve la perfusión, la dosis retenida en el tejido puede pasar rápidamente a la circulación. [[K3 s. 13]]</li>
<li>Aunque se busque un efecto local en la vía aérea, puede producirse toxicidad sistémica. [[K3 s. 14]]</li>
<li>En la perfusión epidural, la absorción sistémica puede ser notable, mientras que con la administración intratecal pasa poco fármaco a la circulación. [[K3 s. 15]]</li>
</ul><div data-viz="tamam" data-modul="farmakoloji" data-bolum="02a"></div>
<nav class="ders-gec" aria-label="Entre lecciones"><a href="#/dersler/farmakoloji/01">← 1 · Paso de los fármacos a través de la membrana celular</a><a href="#/dersler/farmakoloji/02b">Siguiente: 02b · Distribución y metabolismo →</a></nav></section>`
};
