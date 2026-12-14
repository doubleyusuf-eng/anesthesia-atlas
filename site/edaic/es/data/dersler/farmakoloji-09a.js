VERI.sorular = VERI.sorular || {};
VERI.sorular['far09a-1'] = {
  no: 1, kok: 'Dianas anatómicas y teorías lipídicas', kagit: 'Paper A · Farmacología', kaynak: '[[K3 s. 105–106]]',
  onermeler: [
    { t: 'Los datos de potenciales evocados señalan el sistema límbico como diana primaria.', d: false, n: 'Según los datos, el tálamo es la diana primaria más probable. [[K3 s. 105]]' },
    { t: 'La ketamina se aparta de forma notable de la correlación entre liposolubilidad y potencia.', d: true, n: 'Esta característica de la ketamina dificulta explicar la acción de todos los agentes mediante la interacción con los lípidos. [[K3 s. 105]]' },
    { t: 'La teoría de la perturbación predice una alteración de los lípidos que rodean canales concretos.', d: true, n: 'La teoría propone una alteración de los lípidos anulares, asociados a canales específicos y de composición distinta a la de la bicapa. [[K3 s. 106]]' },
    { t: 'Un aumento de la temperatura de 1 °C potencia la anestesia al engrosar la membrana.', d: false, n: 'A pesar de un engrosamiento similar, el aumento de la temperatura influye en la anestesia en sentido contrario. [[K3 s. 106]]' },
    { t: 'La ineficacia clínica del S-etomidato se explica porque es menos soluble en lípidos que el R-etomidato.', d: false, n: 'La solubilidad en lípidos de los dos isómeros es la misma. [[K3 s. 105]]' },
  ],
};
VERI.sorular['far09a-2'] = {
  no: 2, kok: 'El receptor GABAₐ y el canal de glicina', kagit: 'Paper A · Farmacología', kaynak: '[[K3 s. 106–108]]',
  onermeler: [
    { t: 'El receptor GABAₐ tiene dos sitios de unión para el agonista GABA.', d: true, n: 'En el complejo del canal, el GABA puede unirse a dos sitios. [[K3 s. 108]]' },
    { t: 'El sitio modulador de las benzodiazepinas es la subunidad β.', d: false, n: 'El sitio de las benzodiazepinas está en la interfaz α/γ. [[K3 s. 106]]' },
    { t: 'La sensibilidad al etomidato es mayor en las subunidades β2 y β3 que en β1.', d: true, n: 'Cuando cambia la composición de las subunidades, también cambia la sensibilidad al etomidato, y β1 es menos sensible. [[K3 s. 107]]' },
    { t: 'El propofol prolonga el tiempo de apertura del canal de glicina.', d: true, n: 'Este efecto adicional distingue al propofol del etomidato, que es selectivo para el GABAₐ. [[K3 s. 107]]' },
    { t: 'Se ha demostrado estereoselectividad en el efecto de los anestésicos volátiles sobre la glicina.', d: false, n: 'Los agentes volátiles potencian el efecto de la glicina, pero no hay pruebas de estereoselectividad. [[K3 s. 107]]' },
  ],
};
VERI.sorular['far09a-3'] = {
  no: 3, kok: 'Transmisión excitadora y perfiles receptoriales de los agentes', kagit: 'Paper A · Farmacología', kaynak: '[[K3 s. 107–108]]',
  onermeler: [
    { t: 'La ketamina inhibe el receptor NMDA de forma competitiva.', d: false, n: 'La ketamina inhibe el receptor NMDA de forma no competitiva. [[K3 s. 108]]' },
    { t: 'El magnesio modula el receptor NMDA.', d: true, n: 'Mientras el glutamato activa el receptor, el magnesio modula la respuesta. [[K3 s. 108]]' },
    { t: 'El xenón y el óxido nitroso reducen la transmisión excitadora a través del receptor NMDA.', d: true, n: 'Ambos agentes inhiben el receptor NMDA de forma no competitiva. [[K3 s. 108]]' },
    { t: 'El isoflurano reduce la transmisión en el receptor nicotínico central de acetilcolina.', d: true, n: 'El efecto nicotínico neuronal del isoflurano es inhibidor. [[K3 s. 107]]' },
    { t: 'El propofol inhibe el receptor 5-HT₃.', d: true, n: 'El propofol inhibe tanto el receptor nicotínico neuronal como el receptor 5-HT₃. [[K3 s. 107]]' },
  ],
};

const A09A_NAV = [
  ['yer', 'Dianas anatómicas'], ['lipit', 'Teorías lipídicas'], ['gaba', 'GABAₐ'], ['profil', 'Perfiles receptoriales'],
  ['p1', 'Part I'], ['p2', 'Part II'], ['ozet', 'Resumen'],
];

SAYFALAR['dersler/farmakoloji/09a'] = {
  grup: 'dersler', eyebrow: 'Farmacología · Parte 2 · Capítulo 9 · Lección 09a', baslik: 'Mecanismos del efecto anestésico general',
  lede: 'Un mecanismo debe explicar la pérdida tanto de la conciencia como de la respuesta a estímulos nocivos (antinocicepción). [[K3 s. 105]] El mismo mecanismo debe poder explicar también cómo pueden revertirse estos efectos. [[K3 s. 105]]',
  html: `
<nav class="wrap ders-nav" aria-label="En esta lección">${A09A_NAV.map(([id, ad]) => `<button type="button" data-scroll="a09a-${id}">${ad}</button>`).join('')}</nav>
<section class="wrap blk ders-sec" id="a09a-yer">
  <h2>Conciencia, memoria e inmovilidad</h2>
  <p class="intro">Los efectos de los anestésicos generales en el encéfalo y la médula espinal explican la pérdida de conciencia, la supresión de la memoria explícita y el cambio en la respuesta fisiológica a la nocicepción. [[K3 s. 105]]</p>
  <div class="viz a09a-sekil"><div class="viz-head"><h3>Lugares de acción en un corte del encéfalo y en la médula espinal</h3></div><div data-viz="a09a_yer"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Mapa esquemático/cualitativo de regiones. [[K3 s. 105]] [[K3 s. 107]]</p></div>
  <p>Los potenciales evocados auditivos y sensitivos sugieren el tálamo como la diana primaria más probable. [[K3 s. 105]] El sistema límbico, asociado a la memoria, y ciertas áreas corticales son dianas secundarias importantes. [[K3 s. 105]]</p>
  <p>El efecto en la médula espinal parece más marcado con los agentes volátiles halogenados que con los intravenosos. [[K3 s. 105]] La acción a este nivel se relaciona más con la inmovilidad que con la conciencia. [[K3 s. 107]]</p>
</section>
<section class="wrap blk ders-sec" id="a09a-lipit">
  <h2>¿Qué explica la solubilidad en lípidos?</h2>
  <p class="intro">A comienzos del siglo XX, Meyer y Overton, de forma independiente, observaron una relación lineal entre la solubilidad en lípidos y la potencia en anestésicos de estructura muy diversa. [[K3 s. 105]]</p>
  <div class="viz a09a-sekil"><div class="viz-head"><h3>¿En qué medida explica la liposolubilidad el efecto anestésico?</h3></div><div data-viz="a09a_lipit"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Comparación esquemática/cualitativa. La recta muestra el sentido de la relación en ejes logarítmicos. [[K3 s. 105–106]]</p></div>
  <p>A medida que aumenta el coeficiente de partición aceite:gas, disminuye la CAM. [[K3 s. 106]] La relación parece lineal en dos ejes logarítmicos. [[K3 s. 106]] Los ejemplos del libro son el óxido nitroso, el xenón, el desflurano, el sevoflurano, el enflurano, el isoflurano, el halotano y el metoxiflurano. [[K3 s. 106]]</p>
  <p>La primera interpretación fue un efecto inespecífico en un medio lipófilo. [[K3 s. 105]] En la membrana celular, rica en lípidos, la bicapa y los lípidos anulares son sitios candidatos. [[K3 s. 105–106]]</p>
  <div class="cols">
    <div class="card"><h3>Bicapa · volumen crítico</h3><p>Según la teoría, el agente que penetra en la bicapa altera la disposición de los fosfolípidos, expande la membrana y perturba la función de los canales que la atraviesan. [[K3 s. 106]] La hipótesis se basa en calcular el volumen de anestésico necesario para la expansión. [[K3 s. 106]]</p></div>
    <div class="card"><h3>Lípidos anulares · perturbación</h3><p>La composición de los fosfolípidos que rodean al canal iónico como un anillo difiere de la del resto de la bicapa. [[K3 s. 106]] La teoría de la perturbación propone que se altera la disposición de estos lípidos alrededor de canales concretos. [[K3 s. 106]]</p></div>
  </div>
  <p>El apartado «Temperatura» de la figura pone a prueba la predicción de la hipótesis: un aumento de 1 °C engrosa la membrana tanto como un agente volátil, pero el efecto anestésico se debilita. [[K3 s. 106]] En la comparación de isómeros, en cambio, la solubilidad en lípidos permanece constante y cambia el efecto anestésico. [[K3 s. 105]]</p>
  <p>La ketamina se aparta de forma notable de la relación solubilidad–potencia. [[K3 s. 105]] La identificación de proteínas receptoras en el sistema nervioso central ha aportado otra explicación: la correlación podría reflejar la naturaleza lipófila de sitios de unión proteicos específicos. [[K3 s. 106]]</p>
</section>
<section class="wrap blk ders-sec" id="a09a-gaba">
  <h2>Del canal GABAₐ a la hiperpolarización</h2>
  <p class="intro">La sensibilidad a los anestésicos generales es mayor en los canales activados por ligando que en los activados por voltaje. [[K3 s. 106]] Los receptores GABAₐ y nicotínicos de acetilcolina pertenecen a la familia de canales de cinco subunidades activados por ligando. [[K3 s. 106]]</p>
  <div class="viz a09a-sekil"><div class="viz-head"><h3>Del sitio de unión a la corriente de cloruro</h3></div><div data-viz="a09a_gaba"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Modelo esquemático/cualitativo del canal. [[K3 s. 106–108]]</p></div>
  <p>Cuando el canal de cloruro del centro de la figura permanece abierto más tiempo, entra más Cl⁻ en la célula y la membrana se hiperpolariza. [[K3 s. 107]] El etomidato, el propofol y los barbitúricos comparten este efecto con los agentes volátiles halogenados. [[K3 s. 107]]</p>
  <ul>
    <li><b>GABA.</b> Las subunidades α se asocian a dos sitios de unión para el ácido gamma-aminobutírico, que actúa como agonista. [[K3 s. 106]] [[K3 s. 108]]</li>
    <li><b>Sitio de las benzodiazepinas.</b> El diazepam, el temazepam y el midazolam son agonistas en la interfaz α/γ; el flumazenilo es antagonista. [[K3 s. 106]] [[K3 s. 108]]</li>
    <li><b>Sitio de los anestésicos generales.</b> El etomidato, el propofol, los barbitúricos y los agentes volátiles halogenados son agonistas en un sitio asociado a β. [[K3 s. 106–108]] Los agonistas de ambos sitios moduladores producen una modulación alostérica positiva. [[K3 s. 108]]</li>
  </ul>
  <p>Existen al menos 30 tipos de receptor GABAₐ según la composición de las subunidades. [[K3 s. 107]] Las subunidades β2 y β3 son más sensibles al etomidato que la β1. [[K3 s. 107]] El etomidato se presenta como isómero R(+) puro. [[K3 s. 106–107]] El isómero S(−) es clínicamente ineficaz y entre los isómeros hay una diferencia de 30 veces en la actividad sobre el GABAₐ. [[K3 s. 107]] Esta estereoespecificidad apoya una diana proteica. [[K3 s. 106–107]]</p>
</section>
<section class="wrap blk ders-sec" id="a09a-profil">
  <h2>Perfiles de los agentes en los canales inhibidores y excitadores</h2>
  <p class="intro">Los anestésicos pueden suprimir la señal neuronal potenciando la transmisión inhibidora o reduciendo la excitadora. [[K3 s. 107–108]]</p>
  <div class="tbl-wrap"><table class="tbl a09a-profiller"><caption>Efecto relativo en los receptores centrales [[K3 s. 107]]</caption><thead><tr><th scope="col" rowspan="2">Agente</th><th scope="colgroup" colspan="2">Neurotransmisores inhibidores</th><th scope="colgroup" colspan="2">Neurotransmisores excitadores</th></tr><tr><th scope="col">GABAₐ</th><th scope="col">Glicina</th><th scope="col">NMDA</th><th scope="col">nACh neuronal</th></tr></thead><tbody>
    <tr><th scope="row">Propofol</th><td>++++</td><td>+</td><td>0</td><td>−</td></tr>
    <tr><th scope="row">Tiopental</th><td>+++++</td><td>++</td><td>0</td><td>−</td></tr>
    <tr><th scope="row">R-etomidato</th><td>+++++</td><td>0</td><td>0</td><td>0</td></tr>
    <tr><th scope="row">S-etomidato</th><td>0</td><td>0</td><td>0</td><td>0</td></tr>
    <tr><th scope="row">Ketamina</th><td>0</td><td>0</td><td>−</td><td>0</td></tr>
    <tr><th scope="row">Isoflurano</th><td>++++</td><td>+++</td><td>0</td><td>−</td></tr>
    <tr><th scope="row">Óxido nitroso</th><td>0</td><td>0</td><td>−</td><td>0</td></tr>
    <tr><th scope="row">Xenón</th><td>0</td><td>0</td><td>−</td><td>0</td></tr>
  </tbody><tfoot><tr><td colspan="5">+: aumenta el efecto del neurotransmisor; −: lo reduce; 0: sin efecto. nACh: receptor nicotínico central de acetilcolina. [[K3 s. 107]]</td></tr></tfoot></table></div>
  <div class="viz a09a-sekil"><div class="viz-head"><h3>Seleccione un agente y lea su efecto en los cuatro receptores</h3></div><div data-viz="a09a_profil"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Representación esquemática/cualitativa. El número de cruces indica el grado relativo de potenciación, el signo menos una disminución y el cero que no se observa efecto. [[K3 s. 107]]</p></div>
  <div class="cols">
    <div class="card"><h3>Glicina</h3><p>La glicina, principal neurotransmisor inhibidor de la médula espinal y el tronco del encéfalo, actúa a través de un canal de cloruro similar al del GABAₐ. [[K3 s. 107]] Todos los anestésicos volátiles potencian de forma notable el efecto de la glicina. [[K3 s. 107]] No se ha demostrado estereoselectividad en este efecto. [[K3 s. 107]]</p></div>
    <div class="card"><h3>NMDA</h3><p>El glutamato activa el receptor NMDA y el magnesio lo modula. [[K3 s. 108]] Este receptor participa en la potenciación sináptica a largo plazo, asociada al aprendizaje y la memoria. [[K3 s. 108]] La inhibición no competitiva del receptor NMDA por la ketamina, el óxido nitroso y el xenón contribuye a la anestesia a través del glutamato. [[K3 s. 108]]</p></div>
  </div>
  <h3>Compare los perfiles</h3>
  <ul>
    <li><b>Tiopental y R-etomidato:</b> en la columna del GABAₐ ambos reciben cinco cruces. [[K3 s. 107]] El tiopental, además, potencia la respuesta a la glicina y reduce la nicotínica. [[K3 s. 107]]</li>
    <li><b>Isoflurano y propofol:</b> la tabla muestra efectos de igual intensidad sobre el receptor GABAₐ, pero el isoflurano potencia más el efecto de la glicina. [[K3 s. 107]]</li>
    <li><b>Ketamina, óxido nitroso y xenón:</b> de las cuatro dianas, solo muestran efecto en la columna del NMDA. [[K3 s. 107]]</li>
  </ul>
  <p>El etomidato es selectivo para el GABAₐ. [[K3 s. 107]] El propofol, además, prolonga el tiempo de apertura del canal de glicina e inhibe los receptores nicotínico neuronal de acetilcolina y 5-HT₃. [[K3 s. 107]] Los barbitúricos también pueden reducir el efecto del glutamato, pero son menos potentes en esta acción que en su acción sobre el receptor GABAₐ. [[K3 s. 108]]</p>
  <div class="note plain"><b>Nota del Atlas</b><p>En la comparación final, el libro afirma que los barbitúricos inhiben la función del GABAₐ. Lo correcto es que los barbitúricos potencian la inhibición mediada por el GABA al prolongar el tiempo de apertura del canal.</p></div>
</section>
<section class="wrap blk ders-sec" id="a09a-p1">
  <h2>Part I · Verdadero/Falso múltiple</h2><p>Evalúe cada afirmación por separado.</p>
  <div data-viz="mtf" data-q="far09a-1"></div><div data-viz="mtf" data-q="far09a-2"></div><div data-viz="mtf" data-q="far09a-3"></div>
</section>
<section class="wrap blk ders-sec" id="a09a-p2">
  <h2>Part II · SOE 2 · Farmacología</h2>
  <div class="card soe-soru"><h3>Pregunta inicial</h3><p>¿Qué efectos de los anestésicos en las distintas estructuras anatómicas explican la anestesia general? Ponga a prueba las teorías lipídicas con el ejemplo del etomidato y explique dos mecanismos receptoriales distintos.</p></div>
  <h3>Esquema de respuesta</h3><ol class="iskelet">
    <li>Se pierden la conciencia y la respuesta al estímulo nocivo, y los efectos son reversibles. [[K3 s. 105]]</li>
    <li>El tálamo es la diana primaria probable, y las áreas límbicas y corticales también contribuyen. [[K3 s. 105]] El efecto espinal se relaciona sobre todo con la inmovilidad. [[K3 s. 107]]</li>
    <li>La hipótesis del volumen crítico se basa en la expansión de la bicapa, y la teoría de la perturbación, en los lípidos que rodean al canal. [[K3 s. 106]]</li>
    <li>El R-etomidato y el S-etomidato son igual de solubles en lípidos, pero solo el isómero R es anestésico. [[K3 s. 105]] Esta distinción apoya una interacción proteica específica. [[K3 s. 106–107]]</li>
    <li>Que el canal GABAₐ permanezca abierto más tiempo aumenta la entrada de cloruro y lleva a la hiperpolarización. [[K3 s. 107]]</li>
    <li>La ketamina, el óxido nitroso y el xenón inhiben de forma no competitiva el receptor NMDA y suprimen la vía excitadora. [[K3 s. 108]]</li>
  </ol>
  <div class="note"><b>Dibuje</b><p>Separe las dianas del encéfalo y de la médula espinal. [[K3 s. 105]] Junto a ellas señale la bicapa y los lípidos anulares. [[K3 s. 105–106]] Muestre la entrada de cloruro para el GABAₐ y la supresión de la respuesta al glutamato para el NMDA. [[K3 s. 107–108]]</p></div>
  <p><b>Posibles preguntas adicionales</b> ¿Cómo se pone a prueba la hipótesis del volumen crítico con lo observado al aumentar la temperatura? [[K3 s. 106]] ¿Cómo distinguiría el propofol del etomidato a través del canal de glicina? [[K3 s. 107]]</p>
</section>
<section class="wrap blk ders-sec" id="a09a-ozet">
  <h2>Resumen</h2><ul class="ozet">
    <li>El tálamo es la diana primaria probable, y la acción anestésica en la médula espinal se relaciona con la inmovilidad. [[K3 s. 105]] [[K3 s. 107]]</li>
    <li>A pesar de un engrosamiento similar de la membrana, el aumento de la temperatura no potencia la anestesia. [[K3 s. 106]]</li>
    <li>La diferencia clínica entre los isómeros del etomidato aparece a pesar de su igual solubilidad en lípidos. [[K3 s. 105]]</li>
    <li>La prolongación del tiempo de apertura del canal GABAₐ lleva a la hiperpolarización. [[K3 s. 107]]</li>
    <li>Los agentes volátiles potencian el efecto inhibidor de la glicina. [[K3 s. 107]] La ketamina, el óxido nitroso y el xenón suprimen la vía excitadora del NMDA. [[K3 s. 108]]</li>
  </ul>
  <div data-viz="tamam" data-modul="farmakoloji" data-bolum="09a"></div>
  <nav class="ders-gec" aria-label="Entre lecciones"><a href="#/dersler/farmakoloji/08b">← 08b · Minidiccionario de química medicinal</a><a href="#/dersler/farmakoloji/09b">Siguiente: 09b · Anestésicos intravenosos: barbitúricos y propofol →</a></nav>
</section>`,
};
