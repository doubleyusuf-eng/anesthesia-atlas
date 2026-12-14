VERI.sorular = VERI.sorular || {};
VERI.sorular['far03b-1'] = {
  no: 1, kok: 'Equilibrio de unión y respuesta al agonista', kagit: 'Paper A · Farmacología', kaynak: '[[K3 s. 32–35]]',
  onermeler: [
    {t: 'En el equilibrio, el ligando deja de disociarse del receptor.', d: false, n: 'En el equilibrio, la asociación y la disociación continúan a la misma velocidad. [[K3 s. 33]]'},
    {t: 'La constante de asociación en el equilibrio es la inversa de la constante de disociación.', d: true, n: 'Como Kₐ = 1/Kᴅ, sus unidades también son inversas entre sí. [[K3 s. 33]]'},
    {t: 'Un agonista parcial que ocupa todos los receptores alcanza la respuesta máxima de un agonista completo.', d: false, n: 'Aunque todos los receptores estén ocupados, la actividad intrínseca del agonista parcial es insuficiente para una respuesta completa. [[K3 s. 34]]'},
    {t: 'El agonista inverso puede reducir la actividad que muestra el receptor en ausencia de ligando.', d: true, n: 'Desplaza el equilibrio hacia la forma inactiva y reduce la activación espontánea. [[K3 s. 34–35]]'},
    {t: 'La actividad intrínseca del antagonista es negativa.', d: false, n: 'La actividad intrínseca del antagonista es cero. [[K3 s. 34]]'}
  ]
};
VERI.sorular['far03b-2'] = {
  no: 2, kok: 'Antagonismo y modulación alostérica', kagit: 'Paper A · Farmacología', kaynak: '[[K3 s. 36–38]]',
  onermeler: [
    {t: 'En el bloqueo competitivo reversible, aumentando la dosis del agonista se puede alcanzar la respuesta máxima inicial.', d: true, n: 'El agonista que compite por el mismo sitio puede desplazar al antagonista a medida que aumenta su concentración. [[K3 s. 36–37]]'},
    {t: 'El pA₂ es el logaritmo negativo de la concentración de agonista que eleva la razón de dosis a dos.', d: false, n: 'Se toma el logaritmo negativo de la concentración de antagonista que produce esta razón de dosis. [[K3 s. 37]]'},
    {t: 'La potencia del rocuronio es una quinta parte de la del vecuronio.', d: true, n: 'Administrar una dosis cinco veces mayor para obtener un efecto equivalente permite alcanzar antes el umbral de ocupación de los receptores. [[K3 s. 37]]'},
    {t: 'Las benzodiazepinas pueden aumentar la acción del GABA en el receptor GABA-A.', d: true, n: 'Las benzodiazepinas ejercen una modulación alostérica positiva en este complejo. [[K3 s. 38]]'},
    {t: 'El bloqueo α-adrenérgico de la fenoxibenzamina se supera aumentando la concentración de catecolaminas.', d: false, n: 'La unión de la fenoxibenzamina es irreversible. [[K3 s. 38]]'}
  ]
};
VERI.sorular['far03b-3'] = {
  no: 3, kok: 'Receptores de reserva y administración repetida del fármaco', kagit: 'Paper A · Farmacología', kaynak: '[[K3 s. 38–39]]',
  onermeler: [
    {t: 'En la placa motora terminal, para una respuesta máxima la acetilcolina debe ocupar todos los receptores.', d: false, n: 'La ocupación de una pequeña parte de los receptores basta para la respuesta máxima. [[K3 s. 38]]'},
    {t: 'Si la efedrina se administra a intervalos cortos, las reservas de noradrenalina pueden disminuir.', d: true, n: 'Como las reservas disminuyen sin tiempo de reposición, la respuesta simpaticomimética indirecta se debilita rápidamente. [[K3 s. 38]]'},
    {t: 'Con la exposición continua a la dobutamina, el número de receptores β en la superficie de la célula miocárdica puede disminuir.', d: true, n: 'La pérdida de receptores de superficie es un ejemplo de desensibilización. [[K3 s. 39]]'},
    {t: 'En el uso crónico de opioides, la disminución de la afinidad del receptor puede contribuir a la tolerancia.', d: true, n: 'Entre los posibles mecanismos se encuentran la disminución de la densidad de los receptores centrales y la reducción de su afinidad. [[K3 s. 39]]'},
    {t: 'Interrumpir la infusión continua de nitratos permite la regeneración de los grupos sulfhidrilo.', d: true, n: 'Cuando estos grupos se regeneran en el músculo liso vascular, se puede recuperar el efecto farmacológico. [[K3 s. 39]]'}
  ]
};

const A03B_NAV = [['denge','Unión'],['agonist','Agonismo'],['blok','Antagonismo'],['yedek','Receptores de reserva'],['tekrar','Dosis repetidas'],['p1','Part I'],['p2','Part II'],['ozet','Resumen']];
SAYFALAR['dersler/farmakoloji/03b'] = {
  grup: 'dersler', eyebrow: 'Farmacología · Parte 1 · Capítulo 3 · Lección 03b',
  baslik: 'Interacción fármaco-receptor: agonismo, antagonismo y tolerancia',
  lede: 'Un fármaco puede unirse con fuerza al receptor y no producir respuesta. [[K3 s. 33–34]] El efecto de una misma dosis también puede cambiar al repetir la administración del fármaco. [[K3 s. 38]]',
  html: `
<nav class="wrap ders-nav" aria-label="En esta lección">${A03B_NAV.map(([id,ad],i)=>`<button type="button" data-scroll="a03b-${id}"><span>${String(i+1).padStart(2,'0')}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="a03b-denge">
<h2>¿Cuándo están en equilibrio el ligando y el receptor?</h2>
<p class="intro">El ligando (L) y el receptor libre (R) se combinan para formar el complejo LR, que a su vez puede disociarse de nuevo. [[K3 s. 32–33]]</p>
<div class="viz"><div class="viz-head"><h3>Compare las velocidades en ambos sentidos</h3></div><div data-viz="a03b_denge"></div><p class="viz-cap" aria-live="polite">Para calcular la velocidad de asociación, multiplique k₁ por las concentraciones de ligando libre y de receptor libre. [[K3 s. 33]] En el sentido de la disociación, la velocidad depende solo de la concentración del complejo unido y de k₂. [[K3 s. 33]]</p><p class="viz-foot">Modelo de unión esquemático/cualitativo. [[K3 s. 32–33]]</p></div>
<p>Según la ley de acción de masas, la velocidad en cada sentido es proporcional a las concentraciones de los reactivos de ese sentido. [[K3 s. 33]] Los corchetes indican concentración; k₁ es la constante de velocidad de asociación y k₂, la de disociación. [[K3 s. 33]]</p>
<div class="cols"><div class="card"><h3>Constante de disociación</h3><p>Al igualar ambas velocidades en el equilibrio se obtiene Kᴅ = [L] × [R] / [LR] = k₂/k₁. [[K3 s. 33]] La unidad de Kᴅ es mmol·L⁻¹. [[K3 s. 33]]</p></div>
<div class="card"><h3>Constante de asociación</h3><p>Kₐ = 1/Kᴅ indica la fuerza de la unión y su unidad es L·mmol⁻¹. [[K3 s. 33]] La afinidad, como el ajuste de una llave a su cerradura, describe con qué fuerza se une el ligando al receptor. [[K3 s. 33]]</p></div></div>
<p>La idea de Ariëns, que considera la respuesta proporcional a la ocupación del receptor, sentó la base del modelado farmacodinámico. [[K3 s. 33]] Para explicar los agonistas parciales e inversos, y también los receptores de reserva, hay que ir más allá de la ocupación. [[K3 s. 33]]</p>
</section>

<section class="wrap blk ders-sec" id="a03b-agonist">
<h2>Agonismo y curva dosis-respuesta</h2>
<p class="intro">La actividad intrínseca (AI, eficacia) indica qué magnitud de efecto puede producir el fármaco una vez unido. [[K3 s. 33]]</p>
<div class="viz"><div class="viz-head"><h3>¿Mismo techo o misma dosis?</h3></div><div data-viz="a03b_agonist"></div><p class="viz-cap" aria-live="polite">Al aumentar la dosis en el eje lineal, observe primero el ascenso de la respuesta y luego cómo la curva se aplana. [[K3 s. 35]] Cuando la misma relación se dibuja en un eje logarítmico, la curva adopta forma de S. [[K3 s. 35]]</p><p class="viz-foot">Curvas esquemáticas/cualitativas. A y B son agonistas completos y C es un agonista parcial. En la vista de mezcla, la curva discontinua muestra una dosis submáxima fija de C con dosis crecientes de A. [[K3 s. 34–36]]</p></div>
<ul><li><b>Lea en horizontal.</b> Compare las dosis en que las curvas A y B cortan el mismo nivel de respuesta. [[K3 s. 35]] B requiere una dosis mayor, pero ambos agonistas completos alcanzan el mismo máximo. [[K3 s. 35]]</li>
<li><b>Lea en vertical.</b> Observe las respuestas de A y C a dosis altas. [[K3 s. 34–35]] El techo más bajo de C muestra una diferencia de eficacia que no se corrige aumentando la dosis. [[K3 s. 34–35]]</li></ul>
<p>Las distintas formas del receptor están en equilibrio y, en ausencia de agonista, predomina la forma inactiva. [[K3 s. 33]] Cuando el agonista desplaza el equilibrio hacia la forma activa, se inician los eventos moleculares que originan el efecto. [[K3 s. 33]]</p>
<div class="tbl-wrap"><table class="tbl a03b-tablo"><thead><tr><th>Ligando</th><th>¿Qué ocurre tras la unión?</th></tr></thead><tbody>
<tr><th>Agonista completo<br>AI = 1</th><td>Gracias a su alta afinidad y a su actividad intrínseca completa, produce la mayor respuesta posible del receptor. [[K3 s. 34]]</td></tr>
<tr><th>Agonista parcial<br>0 &lt; AI &lt; 1</th><td>La forma activa no puede predominar por completo. [[K3 s. 34]] La conversión de la activación en efecto es limitada. [[K3 s. 34]] Por sí solo es agonista, pero aunque a dosis altas ocupe todos los receptores, su respuesta es menor que la del agonista completo. [[K3 s. 34]] La buprenorfina se comporta así en el receptor μ-opioide. [[K3 s. 34]]</td></tr>
<tr><th>Antagonista<br>AI = 0</th><td>Puede tener una afinidad alta. [[K3 s. 33]] Se une por igual a las formas activa e inactiva y, sin modificar el equilibrio, puede impedir la unión de un ligando más eficaz. [[K3 s. 33–35]]</td></tr>
<tr><th>Agonista inverso<br>−1 ≤ AI &lt; 0</th><td>Algunos receptores pasan de forma esporádica a la forma activa incluso sin ligando y muestran una actividad basal medible. [[K3 s. 34]] El agonista inverso de afinidad media o alta prefiere la forma inactiva, reduce la activación espontánea y puede actuar en sentido contrario al agonista endógeno. [[K3 s. 34–35]] El agonismo inverso puede ser completo o parcial. [[K3 s. 34]]</td></tr></tbody></table></div>
<ul><li><b>Potencia.</b> En el modelo de unión simple del libro, una Kᴅ baja corresponde a una mayor potencia. [[K3 s. 34]] La DE₅₀ es la dosis que produce el 50% de la respuesta máxima y el libro señala que en muchos fármacos corresponde a la Kᴅ. [[K3 s. 34]]</li>
<li><b>Uso combinado.</b> A una dosis submáxima fija, el agonista parcial C se suma al efecto de una dosis baja del agonista completo A. [[K3 s. 34–36]] Al aumentar la dosis de A, las curvas se cruzan y la respuesta de la mezcla queda por debajo de la de A por sí solo. [[K3 s. 36]] Para recuperar la respuesta completa, A debe desplazar a C de los mismos receptores. [[K3 s. 34]]</li>
<li><b>Ejemplos de agonismo inverso.</b> Se describió por primera vez en el sitio de unión de las benzodiazepinas, y los convulsivantes que actúan en ese sitio carecen de relevancia clínica. [[K3 s. 35]] La ketanserina es agonista inverso en el receptor 5-HT₂C. [[K3 s. 35]]</li></ul>
</section>

<section class="wrap blk ders-sec" id="a03b-blok">
<h2>¿Se supera el bloqueo al aumentar la dosis del agonista?</h2>
<p class="intro">La unión del antagonista puede ser reversible o irreversible. [[K3 s. 37–38]]</p>
<div class="viz"><div class="viz-head"><h3>Posición y techo de la curva en el bloqueo reversible</h3></div><div data-viz="a03b_blok"></div><p class="viz-cap" aria-live="polite">En presencia de un antagonista competitivo se necesita más agonista para la misma respuesta. [[K3 s. 37]] La curva se desplaza en paralelo hacia la derecha y se conserva la respuesta máxima alcanzable. [[K3 s. 36]]</p><p class="viz-foot">Curvas esquemáticas/cualitativas log(dosis)-respuesta. La línea continua muestra el agonista solo y la discontinua, en presencia del antagonista. [[K3 s. 36–37]]</p></div>
<div class="cols"><div class="card"><h3>Antagonismo competitivo</h3><p>Las dos moléculas compiten por el mismo sitio de unión. [[K3 s. 37]] Su participación en la ocupación del receptor depende de sus cantidades relativas y de sus afinidades. [[K3 s. 37]]</p><p>La <b>razón de dosis (RD)</b> indica cuántas veces aumenta, en presencia del antagonista, la concentración de agonista necesaria para una respuesta igual. [[K3 s. 37]]</p><p>El <b>pA₂</b> es el logaritmo negativo de la concentración de antagonista que hace que la razón de dosis sea 2. [[K3 s. 37]] Permite comparar la potencia de distintos antagonistas competitivos en el mismo receptor. [[K3 s. 37]]</p></div>
<div class="card"><h3>Antagonismo no competitivo</h3><p>El antagonista se une a un sitio distinto y cambia la forma del receptor, con lo que impide la activación. [[K3 s. 37]] En el modelo clásico, la unión del agonista y la Kᴅ no cambian y el bloqueo persiste aunque aumente la concentración del agonista. [[K3 s. 36–37]]</p><p>En un examen detallado, la mayoría de estos inhibidores también modifican la unión del agonista. [[K3 s. 37]] Por ello, la clasificación actual los agrupa con los moduladores alostéricos negativos. [[K3 s. 37]]</p></div></div>
<p>La modulación alostérica explica parte de los efectos reversibles. [[K3 s. 37–38]] El modulador se une a un sitio alejado y modifica las propiedades de unión del agonista. [[K3 s. 37–38]] Sin mostrar un efecto notable por sí mismo, puede aumentar (positivo) o disminuir (negativo) la respuesta a la misma dosis de agonista. [[K3 s. 38]]</p>
<p>El antagonista irreversible puede ocupar el sitio de unión del agonista o un sitio alejado. [[K3 s. 38]] En ninguno de los dos casos se puede desplazar al antagonista unido aumentando la concentración del agonista. [[K3 s. 38]]</p>
<div class="tbl-wrap"><table class="tbl a03b-tablo"><thead><tr><th>Fármaco o grupo</th><th>Diana e interacción</th></tr></thead><tbody>
<tr><th>Relajantes musculares no despolarizantes</th><td>Compiten con la acetilcolina por los sitios colinérgicos del receptor nicotínico en la unión neuromuscular. [[K3 s. 37]]</td></tr>
<tr><th>β-bloqueantes</th><td>Compiten con la noradrenalina en los receptores β-adrenérgicos del corazón. [[K3 s. 37]]</td></tr>
<tr><th>Ketamina</th><td>Antagoniza de forma no competitiva la acción del glutamato en el receptor NMDA del sistema nervioso central (SNC). [[K3 s. 37]]</td></tr>
<tr><th>Benzodiazepinas</th><td>Potencian la acción del GABA en el complejo receptor GABA-A mediante modulación alostérica positiva. [[K3 s. 38]]</td></tr>
<tr><th>Fenoxibenzamina</th><td>Se une de forma irreversible a los receptores α-adrenérgicos y bloquea el efecto de las catecolaminas. [[K3 s. 38]]</td></tr>
<tr><th>Clopidogrel</th><td>Es un profármaco antiagregante plaquetario. [[K3 s. 38]] Su metabolito activo se une de forma irreversible al receptor de ADP acoplado a la proteína Gᵢ. [[K3 s. 38]]</td></tr></tbody></table></div>
<div class="note plain"><b>Nota del Atlas.</b> El libro escribe la diana del clopidogrel como «PY2Y12». El nombre correcto del receptor es P2Y₁₂.</div>
<p><b>Principio de Bowman.</b> En la unión neuromuscular, el antagonista más débil suele iniciar su efecto con mayor rapidez. [[K3 s. 37]] La potencia del rocuronio es una quinta parte de la del vecuronio y para el mismo efecto se necesita una dosis cinco veces mayor. [[K3 s. 37]] Así llegan más moléculas a la unión y la ocupación de receptores necesaria para el efecto completo se alcanza antes; esto supone una ventaja clínica notable. [[K3 s. 37]]</p>
</section>

<section class="wrap blk ders-sec" id="a03b-yedek">
<h2>Receptores de reserva y placa motora terminal</h2>
<p class="intro">Cuando la acetilcolina (ACh) se une a sus receptores en la unión neuromuscular, la placa motora terminal se despolariza. [[K3 s. 38]]</p>
<div class="viz"><div class="viz-head"><h3>Respuesta a la ACh a medida que aumenta el bloqueo irreversible</h3></div><div data-viz="a03b_yedek"></div><p class="viz-cap" aria-live="polite">Cuando se administra una pequeña cantidad de inhibidor irreversible, la curva de la ACh se desplaza hacia la derecha. [[K3 s. 38]] Mientras haya receptores disponibles suficientes, una dosis mayor de ACh puede producir el máximo anterior. [[K3 s. 38]]</p><p class="viz-foot">Esquemático/cualitativo. En la fila superior, los receptores con el sitio de unión ocupado indican el bloqueo irreversible. La curva continua muestra la respuesta sin bloqueo y la discontinua, el nivel de bloqueo seleccionado. [[K3 s. 38]]</p></div>
<p>Una pequeña cantidad de ACh, al ocupar una fracción reducida de los receptores, puede producir la respuesta máxima. [[K3 s. 38]] Los receptores de reserva restantes ofrecen cierta protección frente a la pérdida de transmisión en presencia de una toxina. [[K3 s. 38]]</p>
<ul><li><b>Con reserva,</b> el inhibidor irreversible inactiva algunos receptores. [[K3 s. 38]] Para obtener la respuesta anterior, la ACh debe ocupar una fracción mayor de los receptores disponibles. [[K3 s. 38]]</li>
<li><b>Con la reserva agotada,</b> más de las tres cuartas partes de los receptores están bloqueadas de forma irreversible. [[K3 s. 38]] Por mucho que aumente la dosis de ACh, no se alcanza el máximo inicial y la pendiente disminuye. [[K3 s. 38]]</li></ul>
</section>

<section class="wrap blk ders-sec" id="a03b-tekrar">
<h2>¿Por qué cambia la respuesta con dosis repetidas?</h2>
<p class="intro">Con la administración repetida, la respuesta que produce la misma dosis puede aumentar o disminuir. [[K3 s. 38]]</p>
<ul><li><b>Efedrina.</b> Con dosis frecuentes disminuyen las reservas de noradrenalina y la respuesta se reduce rápidamente. [[K3 s. 38]]</li>
<li><b>Adrenalina o dobutamina.</b> Con la exposición continua, los receptores β desaparecen de la superficie miocárdica. [[K3 s. 39]]</li>
<li><b>Opioides.</b> La densidad o la afinidad de los receptores puede disminuir y aumenta la dosis necesaria para el mismo efecto. [[K3 s. 39]]</li>
<li><b>Nitratos.</b> Con la infusión ininterrumpida se agotan los grupos sulfhidrilo del músculo liso vascular. [[K3 s. 39]]</li></ul>
<div class="viz"><div class="viz-head"><h3>Reservas de noradrenalina tras dosis repetidas de efedrina</h3></div><div data-viz="a03b_tekrar"></div><p class="viz-cap" aria-live="polite">Cuando la efedrina se administra a intervalos cortos, las reservas de noradrenalina no tienen oportunidad de reponerse. [[K3 s. 38]] La siguiente dosis del mismo fármaco produce una respuesta menor. [[K3 s. 38]]</p><p class="viz-foot">Esquemático/cualitativo. Las partículas representan la noradrenalina almacenada y la liberada. [[K3 s. 38]]</p></div>
<div class="cols"><div class="card"><h3>Taquifilaxia</h3><p>El efecto de las dosis repetidas a intervalos cortos disminuye con rapidez. [[K3 s. 38]] La causa más frecuente es que las reservas disminuyen antes de que haya tiempo de resintetizar el transmisor. [[K3 s. 38]] La efedrina es una amina simpaticomimética de acción indirecta. [[K3 s. 38]]</p></div>
<div class="card"><h3>Desensibilización</h3><p>La respuesta se pierde en un plazo más largo, de forma crónica. [[K3 s. 39]] La estructura del receptor puede cambiar o el número de receptores puede disminuir realmente. [[K3 s. 39]] El término se usa a menudo como sinónimo de taquifilaxia. [[K3 s. 39]]</p></div></div>
<p>En la <b>tolerancia</b> se necesita una dosis mayor para alcanzar el efecto previo. [[K3 s. 39]] Con el uso crónico o el abuso de opioides cambia la sensibilidad de los receptores del SNC a estos fármacos. [[K3 s. 39]]</p>
<p>Con la infusión prolongada e ininterrumpida de nitratos se agotan los grupos sulfhidrilo del músculo liso vascular. [[K3 s. 39]] Una pausa de unas horas durante la noche, cuando probablemente es menor la necesidad de vasodilatación, permite que estos grupos se regeneren y que el efecto vuelva. [[K3 s. 39]]</p>
</section>

<section class="wrap blk ders-sec" id="a03b-p1">
<h2>Part I · Verdadero/falso múltiple</h2><p>Valore cada afirmación de forma independiente.</p>
<div class="viz"><div data-viz="mtf" data-q="far03b-1"></div></div>
<div class="viz"><div data-viz="mtf" data-q="far03b-2"></div></div>
<div class="viz"><div data-viz="mtf" data-q="far03b-3"></div></div></section>
<section class="wrap blk ders-sec" id="a03b-p2">
<h2>Part II · SOE 2 · Farmacología</h2>
<div class="card soe-soru"><span class="tag basic">Pregunta inicial</span><p>¿Cómo interpreta la curva log(dosis)-respuesta de un agonista completo? ¿Cómo cambia la curva si se añade un agonista parcial, un antagonista competitivo reversible o un antagonista no competitivo?</p></div>
<h3>Esquema de respuesta</h3><ol class="iskelet">
<li>Escriba log(dosis) y respuesta en los ejes. La curva sigmoidea del agonista completo alcanza la respuesta máxima. [[K3 s. 34–35]]</li>
<li>Interprete la posición horizontal de la curva como potencia y el techo que alcanza como efecto máximo. [[K3 s. 34–35]]</li>
<li>El techo del agonista parcial por sí solo es bajo. [[K3 s. 34]] Al añadirlo, aumenta la respuesta a una dosis baja del agonista completo y, después, al competir por el mismo sitio, la reduce por debajo de la del agonista completo solo. [[K3 s. 34–36]]</li>
<li>Muestre el desplazamiento paralelo hacia la derecha con un antagonista competitivo y describa la razón de dosis a partir de las concentraciones de agonista para la misma respuesta. [[K3 s. 36–37]]</li>
<li>En el bloqueo no competitivo clásico se conserva la Kᴅ, pero se impide la activación y el techo desciende. [[K3 s. 36–37]]</li></ol>
<div class="cols"><div class="note"><b>Dibuje.</b> En conjuntos de ejes separados, tome el agonista completo como referencia. En el primer conjunto, añada las curvas del agonista parcial y de la mezcla. En los otros dos, compare los techos del bloqueo competitivo y del no competitivo. [[K3 s. 34–37]]</div>
<div class="note plain"><b>Posibles preguntas adicionales.</b> ¿Cómo afecta el agonista inverso a la actividad basal? [[K3 s. 34–35]] ¿Cómo modifican los receptores de reserva la curva en el bloqueo irreversible? [[K3 s. 38]] ¿Qué se agota en los ejemplos de la efedrina y de los nitratos? [[K3 s. 38–39]]</div></div></section>
<section class="wrap blk ders-sec" id="a03b-ozet">
<h2>Resumen</h2><ul class="ozet">
<li>Las medidas de la afinidad son la Kᴅ y la Kₐ. [[K3 s. 33]] La actividad intrínseca determina cómo se traduce la unión en respuesta. [[K3 s. 33–34]]</li>
<li>La respuesta del agonista parcial es limitada incluso con ocupación completa, mientras que el agonista inverso reduce la actividad constitutiva. [[K3 s. 34–35]]</li>
<li>En el bloqueo competitivo reversible se conserva el techo; en el bloqueo no competitivo clásico desciende. [[K3 s. 36–37]]</li>
<li>En la placa motora terminal, los receptores de reserva permiten alcanzar la respuesta máxima a pesar de cierto bloqueo irreversible. [[K3 s. 38]]</li>
<li>En la taquifilaxia la respuesta disminuye con rapidez, en la desensibilización la pérdida se desarrolla en un plazo más largo y en la tolerancia aumenta la dosis necesaria para un efecto equivalente. [[K3 s. 38–39]]</li></ul>
<div data-viz="tamam" data-modul="farmakoloji" data-bolum="03b"></div>
<nav class="ders-gec" aria-label="Entre lecciones"><a href="#/dersler/farmakoloji/03a">← 03a · Mecanismos de acción y tipos de receptores</a><a href="#/dersler/farmakoloji/04">Siguiente: 4 · Interacciones farmacológicas →</a></nav></section>`
};
