VERI.sorular = VERI.sorular || {};
VERI.sorular['far01-1'] = {
  no: 1, kok: 'Estructura de la membrana y canales iónicos', kagit: 'Paper A · Farmacología', kaynak: '[[K3 s. 1–3]]',
  onermeler: [
    { t: 'Las cabezas hidrófilas de los fosfolípidos se encuentran en el centro de la bicapa.', d: false, n: 'En el centro se encuentran las cadenas lipófilas y las cabezas miran hacia las dos superficies. [[K3 s. 1]]' },
    { t: 'Las uniones estrechas limitan el movimiento lateral de las glucoproteínas dentro de la membrana.', d: true, n: 'Este límite puede ayudar a que los transportadores especializados permanezcan en la superficie donde actúan. [[K3 s. 2]]' },
    { t: 'El canal del receptor de acetilcolina es específico para el ion Na⁺.', d: false, n: 'El canal es selectivo para cationes pequeños y deja pasar también otros cationes pequeños además del Na⁺. [[K3 s. 2]]' },
    { t: 'En la unión neuromuscular madura, la subunidad ε sustituye a la subunidad γ fetal.', d: true, n: 'Este cambio en el receptor se produce tras el nacimiento, con la maduración de la unión. [[K3 s. 3]]' },
    { t: 'Los anestésicos locales se unen a la superficie externa del canal rápido de Na⁺.', d: false, n: 'Al unirse a la superficie interna, impiden el cambio de conformación necesario para que el canal se abra. [[K3 s. 3]]' },
  ],
};
VERI.sorular['far01-2'] = {
  no: 2, kok: 'Transportadores, transporte activo y pinocitosis', kagit: 'Paper A · Farmacología', kaynak: '[[K3 s. 3–5]]',
  onermeler: [
    { t: 'En la difusión facilitada de la glucosa intervienen los transportadores de la familia SLC2.', d: true, n: 'Estos transportadores aceleran el paso de la glucosa polar a favor de su gradiente. [[K3 s. 3]]' },
    { t: 'La Na⁺/K⁺ ATPasa es un ejemplo de simporte.', d: false, n: 'Como los iones se transportan en direcciones opuestas, esta bomba es un ejemplo de antiporte. [[K3 s. 4]]' },
    { t: 'En el simporte Na⁺/aminoácido, el Na⁺ avanza a favor de su propio gradiente.', d: true, n: 'Cuando el Na⁺ se une al transportador y avanza a favor de su gradiente, el aminoácido también atraviesa la membrana. [[K3 s. 4]]' },
    { t: 'El verapamilo aumenta la biodisponibilidad del dabigatrán.', d: true, n: 'El verapamilo inhibe la glucoproteína P y aumenta el riesgo de hemorragia al administrarse con dabigatrán, sustrato de este transportador. [[K3 s. 4]]' },
    { t: 'La molécula captada por pinocitosis se libera necesariamente de la vacuola al interior de la célula.', d: false, n: 'La molécula también puede permanecer en la vacuola hasta ser liberada en la cara opuesta mediante el proceso inverso. [[K3 s. 5]]' },
  ],
};
VERI.sorular['far01-3'] = {
  no: 3, kok: 'Difusión y fármaco libre', kagit: 'Paper A · Farmacología', kaynak: '[[K3 s. 5–8]]',
  onermeler: [
    { t: 'Cuando el pH es inferior al pKa, predomina la forma sin carga de la base débil.', d: false, n: 'En esta situación predomina la forma protonada, con carga positiva, de la base débil. [[K3 s. 6]]' },
    { t: 'El aumento de la diferencia de concentración del fármaco libre entre el plasma y el sitio de acción acelera el inicio del efecto.', d: true, n: 'Según la ley de Fick, cuanto mayor es el gradiente, más rápido es el paso a través de la membrana. [[K3 s. 5]]' },
    { t: 'A pH fisiológico, la fracción sin carga del alfentanilo es mayor que la del fentanilo.', d: true, n: 'Ambos son bases débiles y el pKa del alfentanilo es menor. [[K3 s. 7]]' },
    { t: 'En el caso de la fenitoína, la disminución de la unión a proteínas puede elevar la concentración de fármaco libre hasta niveles tóxicos.', d: true, n: 'La fenitoína se une en gran medida a las proteínas. Si su metabolismo está cerca de la saturación, puede no compensar el aumento de fármaco libre. [[K3 s. 7]]' },
    { t: 'En la hipoalbuminemia grave, el efecto farmacológico de la misma dosis puede aumentar de forma notable.', d: true, n: 'Aumenta la proporción de fármaco no unido y puede ser difícil prever la magnitud del efecto. [[K3 s. 8]]' },
  ],
};

const A01_NAV = [
  ['zar', 'Estructura de la membrana'], ['kanal', 'Canales iónicos'], ['tasima', 'Vías de transporte'],
  ['hiz', 'Velocidad de difusión'], ['ph', 'pH y pKa'], ['lipit', 'Solubilidad en lípidos'],
  ['protein', 'Unión a proteínas'], ['p1', 'Part I'], ['p2', 'Part II'], ['ozet', 'Resumen'],
];

SAYFALAR['dersler/farmakoloji/01'] = {
  grup: 'dersler', eyebrow: 'Farmacología · Parte 1 · Capítulo 1', baslik: 'Paso de los fármacos a través de la membrana celular',
  lede: 'Muchos fármacos atraviesan una o varias membranas celulares para llegar a su sitio de acción. [[K3 s. 1]]',
  html: `
<nav class="wrap ders-nav" aria-label="En esta lección">${A01_NAV.map(([id, ad], i) => `<button type="button" data-scroll="a01-${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="a01-zar">
<h2>¿Qué parte de la membrana se atraviesa?</h2>
<p class="intro">Las dos caras de la bicapa fosfolipídica, de unos 10 nm de grosor, son hidrófilas y su centro es hidrófobo. [[K3 s. 1]]</p>
<div class="viz"><div class="viz-head"><h3>Observe la bicapa de fuera hacia dentro</h3></div><div data-viz="a01_zar"></div><p class="viz-cap"></p><p class="viz-foot">Esquemático y cualitativo, sin escala. [[K3 s. 1]]</p></div>
<p>Las glucoproteínas pueden atravesar la membrana de lado a lado o anclarse a la hoja interna o externa. [[K3 s. 1]] En la membrana puede haber transportadores, enzimas, proteínas G, receptores acoplados a proteínas G y canales iónicos activados por ligando o por voltaje. [[K3 s. 1]]</p>
<p>Como los fosfoglicéridos y las glucoproteínas pueden desplazarse, la membrana es un «mosaico fluido». [[K3 s. 1]] Las proteínas G pueden actuar como intermediarios en la transmisión de señales. [[K3 s. 1]] Los receptores postsinápticos alineados frente a la terminación nerviosa motora son un ejemplo de movilidad limitada. [[K3 s. 1]]</p>
<ul class="ozet">
<li><b>Fenestración capilar.</b> Las dos membranas de la célula endotelial se unen sin dejar citosol entre ellas y, sobre todo, el líquido puede atravesar rápidamente el interior de la célula. [[K3 s. 1]]</li>
<li><b>Hendidura glomerular.</b> Las aberturas entre células endoteliales vecinas dejan pasar moléculas mayores durante la filtración. [[K3 s. 1–2]]</li>
<li><b>Unión estrecha.</b> En los vasos cerebrales, estas uniones entre células endoteliales forman la barrera hematoencefálica. [[K3 s. 2]] Las uniones presentes también en la mucosa intestinal y en los túbulos renales limitan el paso de moléculas polares y el movimiento lateral de las glucoproteínas. [[K3 s. 2]] Así pueden ayudar a que los transportadores permanezcan en la cara orientada a la luz del intestino. [[K3 s. 2]]</li>
</ul></section>

<section class="wrap blk ders-sec" id="a01-kanal">
<h2>Difusión pasiva y canales iónicos</h2>
<p class="intro">La vía de paso más frecuente es la difusión pasiva: las moléculas pasan de zonas de mayor concentración a zonas de menor concentración sin gasto de energía. [[K3 s. 2]]</p>
<div class="viz"><div class="viz-head"><h3>¿Cómo se abre el canal al unirse la acetilcolina?</h3></div><div data-viz="a01_ach"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Esquemático y cualitativo. [[K3 s. 2–3]]</p></div>
<p>Muchos fármacos son ácidos o bases débiles. [[K3 s. 2]] La forma sin carga se disuelve en la capa lipídica y pasa con facilidad, por lo que el pH y el pKa del fármaco influyen en la velocidad de paso. [[K3 s. 2]]</p>
<p>Cuando los canales selectivos se abren, los iones fluyen rápidamente durante unos milisegundos a favor de grandes gradientes de concentración y eléctricos. [[K3 s. 2]] Esta propiedad hace que los canales activados por ligando o por voltaje sean adecuados para propagar el potencial de acción en nervio y músculo. [[K3 s. 2]]</p>
<div class="tbl-wrap"><table class="tbl"><thead><tr><th>Receptor</th><th>Estructura y selectividad</th></tr></thead><tbody>
<tr><th>Acetilcolina (ACh)</th><td>Cinco subunidades rodean el canal central y las dos subunidades α son idénticas. [[K3 s. 2]] Por el canal abierto pasan cationes pequeños, incluido el Na⁺, a unos 10⁷ s⁻¹. [[K3 s. 2]] Si el flujo alcanza el umbral, la despolarización permite la conducción del impulso. [[K3 s. 2]] Tras el nacimiento, durante la maduración de la unión, la subunidad ε sustituye a la γ fetal. [[K3 s. 3]]</td></tr>
<tr><th>GABA<sub>A</sub></th><td>Pentámero activado por ligando que deja pasar aniones, en especial el ion Cl⁻. [[K3 s. 2]]</td></tr>
<tr><th>NMDA</th><td>El receptor de N-metil-D-aspartato pertenece a otra familia de canales y prefiere el Ca²⁺ como catión que media la despolarización de la membrana. [[K3 s. 2]] El libro describe la estructura como «dímero». [[K3 s. 2]]</td></tr>
</tbody></table></div>
<div class="note plain"><b>Nota del Atlas.</b> El libro llama dímero al receptor NMDA. El receptor funcional es un heterotetrámero formado por dos heterodímeros.</div>
<p>Los compuestos endógenos y los fármacos pueden modificar la permeabilidad del canal. [[K3 s. 3]]</p>
<ul class="ozet"><li><b>Anestésico local:</b> se une a la superficie interna del canal rápido de Na⁺ e impide el cambio de conformación necesario para la activación. [[K3 s. 3]]</li>
<li><b>Relajante muscular no despolarizante:</b> compite con la ACh en el sitio de unión e impide la activación del receptor. [[K3 s. 3]]</li></ul></section>

<section class="wrap blk ders-sec" id="a01-tasima">
<h2>Transportador, bomba o vacuola</h2>
<p class="intro">En el paso mediado por transportador, fíjese primero en la dirección: la difusión facilitada sigue el gradiente; el transporte activo lleva la sustancia contra su gradiente usando energía. [[K3 s. 3]]</p>
<div class="viz"><div class="viz-head"><h3>¿De dónde procede la energía necesaria para transportar el aminoácido?</h3></div><div data-viz="a01_pompa"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Esquemático y cualitativo. [[K3 s. 3–4]]</p></div>
<ul class="ozet"><li><b>Difusión facilitada.</b> La molécula se une a un transportador de la membrana y el complejo avanza a favor del gradiente, acelerando el paso. [[K3 s. 3]] Por ejemplo, la familia 2 de transportadores de solutos (SLC) acelera la absorción de la glucosa polar, que por sí sola sería lenta. [[K3 s. 3]]</li>
<li><b>Transportadores sinápticos.</b> En la familia SLC6, el libro asocia la dopamina con SLC6A3, la serotonina con SLC6A4 y la noradrenalina con SLC6A5. [[K3 s. 3]] Entre los antidepresivos dirigidos a estos transportadores, los inhibidores selectivos de la recaptación de serotonina (ISRS) inhiben SLC6A4. [[K3 s. 3]]</li></ul>
<div class="note plain"><b>Nota del Atlas.</b> El libro da SLC6A5 como transportador de la noradrenalina. En la nomenclatura actual, el transportador de noradrenalina (NET) es SLC6A2 y el transportador de glicina GlyT2 es SLC6A5.</div>
<p>El transporte activo es frecuente en la mucosa intestinal, el hígado, los túbulos renales y la barrera hematoencefálica. [[K3 s. 4]]</p>
<ul class="ozet"><li><b>Transporte activo primario.</b> La Na⁺/K⁺ ATPasa acopla directamente la hidrólisis del enlace fosfato de alta energía del ATP al transporte de ambos tipos de iones contra sus propios gradientes. [[K3 s. 4]] Como los iones van en direcciones opuestas, es un antiporte. [[K3 s. 4]]</li>
<li><b>Transporte activo secundario.</b> En la mucosa del intestino delgado y en la cara luminal del túbulo renal proximal, el aminoácido pasa cuando el Na⁺ se une al transportador y avanza a favor de su gradiente. [[K3 s. 4]] Ambos van en la misma dirección (simporte) y la energía procede de forma indirecta del gradiente de Na⁺ que mantiene la bomba. [[K3 s. 3–4]]</li>
<li><b>Pinocitosis.</b> La membrana se invagina alrededor de una molécula, por lo general demasiado grande para pasar fácilmente por otra vía, y forma una vacuola. [[K3 s. 5]] La molécula puede liberarse al interior de la célula o transportarse en la vacuola hasta la cara opuesta y liberarse allí mediante el proceso inverso. [[K3 s. 5]]</li></ul>
<h3>Glucoproteína P y dabigatrán</h3>
<p>Entre los transportadores activos primarios, la familia ABC (casete de unión a ATP) introduce nutrientes esenciales y expulsa toxinas. [[K3 s. 4]] De esta familia, la glucoproteína P (PGP), transportador de resistencia a múltiples fármacos, se encuentra en la mucosa intestinal y en la barrera hematoencefálica. [[K3 s. 4]] Muchos fármacos citotóxicos, antimicrobianos y de otros tipos que son sus sustratos no pueden atravesar la barrera hematoencefálica. [[K3 s. 4]]</p>
<div class="tbl-wrap"><table class="tbl"><thead><tr><th>Fármaco administrado de forma concomitante</th><th>Efecto sobre el anticoagulante dabigatrán, sustrato de la PGP</th></tr></thead><tbody>
<tr><th>Amiodarona, verapamilo</th><td>La inhibición de la PGP aumenta la biodisponibilidad y el riesgo de hemorragia. [[K3 s. 4]]</td></tr>
<tr><th>Rifampicina</th><td>La inducción de la PGP reduce la biodisponibilidad y la anticoagulación resulta insuficiente. [[K3 s. 4]]</td></tr></tbody></table></div>
<p>Los inhibidores e inductores de la PGP suelen actuar también sobre la CYP3A4 en el mismo sentido e interaccionan intensamente con los fármacos que son sustrato de ambas. [[K3 s. 5]]</p></section>

<section class="wrap blk ders-sec" id="a01-hiz">
<h2>Velocidad de difusión: tamaño y gradiente</h2>
<p class="intro">Las moléculas pequeñas pasan con más facilidad y, cuanto mayor es la diferencia de concentración del fármaco libre entre los dos lados, más rápido es el paso. [[K3 s. 5]]</p>
<div class="viz"><div class="viz-head"><h3>¿Cómo cambia el flujo al aumentar el gradiente?</h3></div><div data-viz="a01_gradyan"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Esquemático y cualitativo; los puntos no son mediciones de concentración. [[K3 s. 5]]</p></div>
<ul class="ozet"><li><b>Ley de Graham.</b> La velocidad de difusión pasiva es inversamente proporcional a la raíz cuadrada del tamaño molecular. [[K3 s. 5]] El peso molecular relativamente pequeño de los anestésicos les permite atravesar rápidamente la membrana lipídica y ejercer su efecto. [[K3 s. 5]]</li>
<li><b>Ley de Fick.</b> La velocidad de paso es directamente proporcional al gradiente de concentración. [[K3 s. 5]] Aumentar la concentración de fármaco no unido en plasma acelera el paso y el inicio del efecto farmacológico. [[K3 s. 5]]</li>
<li><b>Principio de Bowman.</b> Con un relajante muscular no despolarizante de baja potencia se necesita más fármaco para el mismo efecto. [[K3 s. 5]] Así aumenta el gradiente entre el plasma y el sitio de acción y el efecto se inicia más rápido. [[K3 s. 5]]</li></ul></section>

<section class="wrap blk ders-sec" id="a01-ph">
<h2>pH y pKa: ¿qué forma puede pasar?</h2>
<p class="intro">Solo la fracción sin carga puede atravesar la capa lipídica, y esta fracción depende de la estructura molecular del fármaco y del pH del medio. [[K3 s. 6]]</p>
<div class="viz"><div class="viz-head"><h3>Compare un ácido débil y una base débil al mismo pH</h3></div><div data-viz="a01_iyon"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Las curvas se han calculado con la ecuación de Henderson–Hasselbalch. [[K3 s. 6]]</p></div>
<p>El pKa es el pH al que el 50% de las moléculas están ionizadas: las formas con carga y sin carga tienen la misma concentración. [[K3 s. 6]] El pKa depende de la estructura molecular y, por sí solo, no indica si el fármaco es un ácido o una base. [[K3 s. 6]]</p>
<div class="note"><b>Ecuación de Henderson–Hasselbalch.</b> pH = pKa + log([aceptor de protones]/[donante de protones]). [[K3 s. 6]] Plantear la razón con las formas que aceptan y donan protones facilita hallar la ionización a partir del pH y del pKa. [[K3 s. 6]]</div>
<div class="tbl-wrap"><table class="tbl"><thead><tr><th>Molécula</th><th>Ecuación y ejemplo clínico</th></tr></thead><tbody>
<tr><th>Ácido débil</th><td>pH = pKa + log([X⁻]/[XH]); la forma con carga es X⁻. [[K3 s. 6]] La aspirina (pKa 3,0) está casi totalmente cargada a pH fisiológico. [[K3 s. 6]] En el estómago ácido predomina la forma sin carga y la absorción se acelera. [[K3 s. 6]] Como la superficie del estómago es limitada, en total se absorbe más aspirina en el intestino delgado. [[K3 s. 6]]</td></tr>
<tr><th>Base débil</th><td>pH = pKa + log([X]/[XH⁺]); la forma con carga es XH⁺. [[K3 s. 6]] El nitrógeno de la amina terciaria del anillo de piperidina de la bupivacaína puede aceptar un protón. [[K3 s. 6]] Con un pKa de 8,1, la bupivacaína está ionizada en un 83% a pH fisiológico. [[K3 s. 6]]</td></tr></tbody></table></div></section>

<section class="wrap blk ders-sec" id="a01-lipit">
<h2>Solubilidad en lípidos e inicio de acción</h2>
<p class="intro">La solubilidad en lípidos se define solo para la forma sin carga, por lo que es independiente del pKa y, por sí sola, no determina la rapidez con que se inicia el efecto. [[K3 s. 7]]</p>
<div class="viz"><div class="viz-head"><h3>¿Por qué actúa más rápido el alfentanilo?</h3></div><div data-viz="a01_opioid"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Las curvas se han calculado a partir de los valores de pKa de los dos fármacos. [[K3 s. 6]] [[K3 s. 7]]</p></div>
<p>Ambos fármacos son bases débiles. [[K3 s. 7]] La solubilidad en lípidos del alfentanilo es unas siete veces menor que la del fentanilo, pero su menor potencia y su menor volumen de distribución aumentan el gradiente inicial entre el plasma y el sitio de acción. [[K3 s. 7]] Como el pKa del alfentanilo es 6,5 y el del fentanilo 8,4, a pH fisiológico la fracción del alfentanilo capaz de atravesar la membrana es mayor. [[K3 s. 7]]</p>
<p>La solubilidad en lípidos también influye en la velocidad de absorción desde el sitio de administración. [[K3 s. 7]]</p>
<div class="tbl-wrap"><table class="tbl"><thead><tr><th>Administración</th><th>Consecuencia de la solubilidad</th></tr></thead><tbody>
<tr><th>Fentanilo transdérmico</th><td>La alta solubilidad en lípidos permite un paso eficaz a través de la piel. [[K3 s. 7]]</td></tr>
<tr><th>Diamorfina intratecal</th><td>Se disuelve fácilmente en los tejidos lipídicos de la zona y se une a ellos. [[K3 s. 7]]</td></tr>
<tr><th>Morfina intratecal</th><td>Al ser menos lipófila, permanece más tiempo en el líquido cefalorraquídeo y tiende a propagarse en sentido craneal, lo que aumenta el riesgo de depresión respiratoria. [[K3 s. 7]]</td></tr></tbody></table></div></section>

<section class="wrap blk ders-sec" id="a01-protein">
<h2>Unión a proteínas: ¿cuándo aumenta el fármaco libre?</h2>
<p class="intro">La parte que puede atravesar libremente la membrana desde el plasma es el fármaco no unido, y el grado de unión a proteínas varía mucho entre fármacos. [[K3 s. 7]]</p>
<div class="viz"><div class="viz-head"><h3>Dos posibles resultados cuando disminuye la unión</h3></div><div data-viz="a01_serbest"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Esquemático y cualitativo. [[K3 s. 7]]</p></div>
<p>En la práctica, el grado de unión solo importa en los fármacos con una unión superior al 90%: un pequeño cambio en la parte unida puede modificar mucho la cantidad libre. [[K3 s. 7]]</p>
<ul class="ozet"><li><b>Albúmina.</b> Suele unirse a fármacos neutros o ácidos (por ejemplo, los barbitúricos). [[K3 s. 7]] Dos sitios de unión importantes llevan el nombre de la warfarina y del diazepam. [[K3 s. 7]]</li>
<li><b>Globulinas.</b> En particular, la glucoproteína ácida α₁ se une a fármacos básicos como la morfina. [[K3 s. 7]] Otras globulinas se unen a iones y moléculas específicos, en especial metales: el hierro se une a la β₁-globulina y el cobre a la α₂-globulina. [[K3 s. 7]]</li>
<li><b>Sitios de unión.</b> El número y las características de los numerosos sitios de unión de la albúmina y las globulinas dependen del pH plasmático. [[K3 s. 7]] La unión suele ser fácilmente reversible y las fracciones activas libres de fármacos que compiten por el mismo sitio pueden cambiar. [[K3 s. 7]] La unión a otro sitio puede modificar la forma de la proteína y afectar de forma indirecta a los sitios de la warfarina y del diazepam. [[K3 s. 7]]</li></ul>
<p>La aceleración del metabolismo suele establecer un nuevo equilibrio. [[K3 s. 7]] En unos pocos fármacos que se unen en gran medida a las proteínas, como la fenitoína, si el metabolismo está cerca de la saturación no se logra este equilibrio y el fármaco libre puede alcanzar niveles tóxicos. [[K3 s. 7]]</p>
<p>En la infección y la inflamación agudas cambian las proporciones relativas de las proteínas plasmáticas y la albúmina disminuye. [[K3 s. 8]] Este descenso no se debe a una pérdida de proteínas y es independiente de la reducción de la capacidad de síntesis del hígado. [[K3 s. 8]]</p>
<p>En las quemaduras o en la cirrosis terminal, la hipoalbuminemia grave puede aumentar de forma notable la fracción libre. [[K3 s. 8]] La misma dosis puede tener un efecto mucho más potente y, como es difícil prever su magnitud, la dosis se ajusta gradualmente según el efecto clínico. [[K3 s. 8]]</p></section>

<section class="wrap blk ders-sec" id="a01-p1"><h2>Part I · Verdadero/falso múltiple</h2><p>Valore cada afirmación de forma independiente.</p>
<div class="viz"><div data-viz="mtf" data-q="far01-1"></div></div>
<div class="viz"><div data-viz="mtf" data-q="far01-2"></div></div>
<div class="viz"><div data-viz="mtf" data-q="far01-3"></div></div></section>
<section class="wrap blk ders-sec" id="a01-p2"><h2>Part II · SOE 2 · Farmacología</h2>
<div class="card soe-soru"><span class="tag basic">Pregunta inicial</span><p><b>¿Qué propiedades determinan que un fármaco del plasma llegue a su sitio de acción por difusión pasiva? Explíquelo comparando alfentanilo y fentanilo.</b></p></div>
<h3>Esquema de respuesta</h3><ol class="iskelet">
<li>Determine la fracción no unida a proteínas en el plasma. [[K3 s. 7]]</li>
<li>Para atravesar la capa lipídica, busque la forma sin carga: la ionización depende conjuntamente del pH y del pKa. [[K3 s. 6]]</li>
<li>La molécula pequeña pasa con más facilidad y, cuanto mayor es el gradiente de concentración libre, más rápido es el paso. [[K3 s. 5]]</li>
<li>El fentanilo sin carga es más soluble en lípidos, pero la baja potencia y el pequeño volumen de distribución del alfentanilo aumentan el gradiente inicial. [[K3 s. 7]]</li>
<li>Como el pKa del alfentanilo es menor, su parte sin carga a pH fisiológico es mayor y su efecto se inicia más rápido que el del fentanilo. [[K3 s. 7]]</li></ol>
<div class="cols"><div class="note"><b>Dibuje.</b> Dibuje una bicapa entre el plasma y el sitio de acción. Distinga en el plasma las fracciones unida y libre. Señale la forma sin carga del fármaco libre y la flecha que indica el paso de mayor a menor concentración. [[K3 s. 2]] [[K3 s. 7]]</div>
<div class="note plain"><b>Posibles preguntas adicionales.</b> ¿Cómo distingue la velocidad de absorción de la aspirina en el estómago de la cantidad total absorbida? [[K3 s. 6]] ¿Por qué, al disminuir la unión de la fenitoína, el metabolismo puede no compensar el aumento de fármaco libre? [[K3 s. 7]]</div></div></section>
<section class="wrap blk ders-sec" id="a01-ozet"><h2>Resumen</h2><ul class="ozet">
<li>La difusión pasiva sigue el gradiente. Al abrirse, el canal iónico deja pasar los iones para los que es selectivo. [[K3 s. 2]]</li>
<li>La difusión facilitada usa un transportador, mientras que el transporte activo toma la energía directamente o de un gradiente iónico. [[K3 s. 3–4]]</li>
<li>La pinocitosis transporta una molécula grande dentro de una vacuola. [[K3 s. 5]]</li>
<li>Cuando el pH es inferior al pKa predomina la forma sin carga del ácido débil y, cuando es superior, la de la base débil. [[K3 s. 6]]</li>
<li>En el alfentanilo, un gran gradiente inicial y una alta fracción sin carga aceleran el inicio del efecto. [[K3 s. 7]]</li>
<li>En la hipoalbuminemia grave, la misma dosis puede producir mayor efecto. [[K3 s. 8]]</li></ul>
<div data-viz="tamam" data-modul="farmakoloji" data-bolum="01"></div>
<nav class="ders-gec" aria-label="Entre lecciones"><a href="#/dersler/farmakoloji">← Índice</a><a href="#/dersler/farmakoloji/02a">Siguiente: 02a · Absorción y vías de administración →</a></nav>
</section>`,
};
