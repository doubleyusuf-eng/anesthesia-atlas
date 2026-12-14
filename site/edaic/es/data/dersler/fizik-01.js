VERI.sorular = VERI.sorular || {};
VERI.sorular['fk01-1'] = {
  no: 1, kok: 'Estructura del átomo y enlaces químicos', kagit: 'Paper A · Física', kaynak: '[[K6 s. 19–21]]',
  onermeler: [
    { t: 'Si un núcleo de He-4 pierde un neutrón, cambia su número atómico.', d: false, n: 'Los protones determinan el número atómico, y el núcleo de He-3 también tiene dos protones. [[K6 s. 20]]' },
    { t: 'La masa de un protón es unas 1840 veces la de un electrón.', d: true, n: 'Las masas del protón y del neutrón son próximas entre sí, y cada una es unas 1840 veces la masa del electrón. [[K6 s. 20]]' },
    { t: 'En el modelo de Bohr, el electrón puede tener cualquier valor intermedio de energía entre dos capas.', d: false, n: 'El electrón solo puede encontrarse en los niveles de energía permitidos. [[K6 s. 21]]' },
    { t: 'En el enlace covalente, ambos núcleos atraen a los electrones compartidos.', d: true, n: 'La nube de electrones entre los núcleos produce una atracción que vence la repulsión mutua de los dos núcleos positivos. [[K6 s. 21]]' },
    { t: 'Al formarse un enlace iónico, el átomo que recibe el electrón se convierte en catión.', d: false, n: 'El átomo que recibe el electrón se convierte en un anión con carga negativa. [[K6 s. 21]]' },
  ],
};
VERI.sorular['fk01-2'] = {
  no: 2, kok: 'Transferencia de calor y estados de la materia', kagit: 'Paper A · Física', kaynak: '[[K6 s. 22–25]]',
  onermeler: [
    { t: 'En el sólido, las partículas vibran alrededor de sus posiciones de equilibrio.', d: true, n: 'Los enlaces firmes mantienen el orden, mientras las partículas pueden vibrar en su sitio. [[K6 s. 22]]' },
    { t: 'Se puede seguir aportando calor a la parafina en la meseta de fusión.', d: true, n: 'La energía absorbida se emplea en romper los enlaces entre moléculas hasta que termina la fusión. [[K6 s. 23]]' },
    { t: 'El calor específico y el calor latente específico de vaporización tienen las mismas unidades del SI.', d: false, n: 'La unidad del primero es J·kg⁻¹·°C⁻¹ y la del segundo, J·kg⁻¹. [[K6 s. 25]]' },
    { t: 'En las mismas condiciones, la energía que vaporiza 1 kg de líquido es igual a la que cede esa misma masa al condensarse.', d: true, n: 'En el paso inverso, la magnitud de la energía es la misma; solo cambia el sentido de la transferencia. [[K6 s. 24]]' },
    { t: 'Para que el hielo en fusión tome calor del paciente, su temperatura debe subir primero.', d: false, n: 'Al fundirse a 0 °C, el hielo toma calor del paciente sin que su temperatura suba. [[K6 s. 24]]' },
  ],
};
VERI.sorular['fk01-3'] = {
  no: 3, kok: 'Diagrama de fases y vapor', kagit: 'Paper A · Física', kaynak: '[[K6 s. 25–27]]',
  onermeler: [
    { t: 'La nube blanca delante de la tetera es agua en fase gaseosa.', d: false, n: 'La parte que se ve blanca son gotitas de líquido condensado. [[K6 s. 27]]' },
    { t: 'En el punto triple pueden coexistir sólido, líquido y gas.', d: true, n: 'Las condiciones de equilibrio de las tres fases coinciden en la misma temperatura y presión. [[K6 s. 25–27]]' },
    { t: 'El límite sólido–líquido del agua se inclina hacia temperaturas más bajas al aumentar la presión.', d: true, n: 'Esta inclinación se relaciona con que el hielo es menos denso que el agua líquida. [[K6 s. 26]]' },
    { t: 'Al aumentar la altitud, el agua puede hervir a una temperatura más baja.', d: true, n: 'Cerca de la cima del Everest, por la baja presión atmosférica, la temperatura de ebullición es inferior a 80 °C. [[K6 s. 25]]' },
    { t: 'La fase gaseosa por debajo de la temperatura crítica se denomina vapor.', d: true, n: 'Por debajo de la temperatura crítica, la condensación es posible aumentando la presión, sin enfriar. [[K6 s. 27]]' },
  ],
};

(function () {
  const nav = [['atom','Átomo e isótopo'],['bag','Enlaces'],['hal','Estados de la materia'],['isi','Calor específico'],['plato','Calor latente'],['faz','Diagrama de fases'],['buhar','Vapor'],['p1','Part I'],['p2','Part II'],['ozet','Resumen']];
  function sekil(ad, baslik, alt) {
    return `<div class="viz"><div class="viz-head"><h3>${baslik}</h3></div><div data-viz="fk01_${ad}"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">${alt}</p></div>`;
  }
  SAYFALAR['dersler/fizik/01'] = {
    grup: 'dersler', eyebrow: 'Física · Capítulo 1', baslik: 'Átomos y materia',
    lede: 'El hielo en fusión puede tomar calor del paciente sin que su temperatura suba. [[K6 s. 24]] Para explicar este fenómeno, observe qué ocurre con los enlaces entre las partículas y a qué se destina la energía durante el cambio de estado.',
    html: `
<nav class="wrap ders-nav" aria-label="En esta lección">${nav.map(([id,ad],i) => `<button type="button" data-scroll="fk01-${id}"><span>${i + 1}</span>${ad}</button>`).join('')}</nav>
<section class="wrap blk ders-sec" id="fk01-atom">
<h2>El protón define el elemento; el neutrón, el isótopo</h2>
<p class="intro">El lugar de un elemento en la tabla periódica lo determina el número de protones de su núcleo. [[K6 s. 20]]</p>
${sekil('atom','¿Qué cambia si falta un neutrón?', 'En el esquema, + representa al protón, 0 al neutrón y − al electrón. Los tamaños no están a escala. [[K6 s. 19–20]]')}
<p>En griego, <i>atomos</i> significa «indivisible». [[K6 s. 19]] En 1912, el físico neozelandés Ernest Rutherford demostró que casi toda la masa se concentra en un núcleo pequeño y positivo, y abrió así el camino de la física atómica. [[K6 s. 19]] Los electrones, negativos, forman una nube dispersa alrededor del núcleo. [[K6 s. 19]]</p>
<ul>
<li><b>Modelo planetario.</b> Rutherford comparó los electrones con los planetas que giran alrededor del Sol. [[K6 s. 19]] Mientras la gravedad mantiene a los planetas en sus órbitas, lo que une el electrón al núcleo es la atracción eléctrica entre cargas opuestas. [[K6 s. 19]]</li>
<li><b>Nucleones.</b> El protón positivo y el neutrón sin carga del núcleo tienen masas casi iguales, y la masa de cada uno es unas 1840 veces la de un electrón. [[K6 s. 19–20]]</li>
<li><b>Número atómico (Z).</b> El número de protones es fijo para cada elemento: 1 en el hidrógeno, 2 en el helio y 6 en el carbono. [[K6 s. 20]]</li>
<li><b>Número másico (A).</b> Es la suma de protones y neutrones; la masa atómica, expresada en unidades de masa atómica, se acerca a este número entero, y la diferencia varía según el elemento. [[K6 s. 19–20]]</li>
</ul>
<p>Los isótopos tienen el mismo número de protones y distinto número de neutrones. [[K6 s. 20]] En la Tierra, por cada 10 000 átomos de He-4 hay menos de dos átomos de He-3; el isótopo que se busca en la investigación sobre fusión es el He-3. [[K6 s. 20]] Además de los isótopos estables, existen isótopos radiactivos muy inestables que emiten partículas o radiación al desintegrarse. [[K6 s. 20]]</p>
<aside class="note plain"><b>Nota del Atlas.</b> En su cuadro de definiciones, el libro llama «masa atómica» a la suma de nucleones y, en lugar de la antigua unidad basada en el protón, da 1/12 de la masa del núcleo de carbono-12. [[K6 s. 19–20]] Lo correcto es que la suma sea el número másico y que la unidad se defina como 1/12 de la masa de un átomo de carbono-12 neutro, libre, en reposo y en su estado fundamental. [[K6 s. 19–20]]</aside>
<p><b>La regla que añadió Bohr.</b> Dos años después de Rutherford, el físico danés Niels Bohr propuso que los electrones solo pueden ocupar capas con ciertas energías. [[K6 s. 21]] Un electrón puede saltar de un nivel a otro; las energías de los niveles permitidos son fijas. [[K6 s. 21]] Esta idea del modelo de Rutherford–Bohr es uno de los cimientos de la física cuántica y contribuyó al desarrollo del láser. [[K6 s. 21]]</p>
<div class="card fk01-hesap"><h3>Cálculo · Dos isótopos del helio</h3>
<p>Para el He-4, determine primero la carga del núcleo y después el número másico: los dos protones del núcleo dan Z = 2; al sumar los dos neutrones se obtiene A = 2 + 2 = 4. [[K6 s. 20]] La masa atómica es de unas 4 unidades de masa atómica. [[K6 s. 20]]</p>
<p>Lleve el control deslizante a un neutrón: para el He-3, A = 2 + 1 = 3 y la masa atómica es de unas 3 unidades de masa atómica. [[K6 s. 20]] No se pasa a otra casilla de la tabla periódica, porque el núcleo sigue teniendo dos protones. [[K6 s. 20]]</p></div>
<details><summary>Al leer el modelo, ¿cómo distingue la órbita del nivel de energía?</summary><p>En la analogía planetaria de Rutherford, puede explicar por qué el electrón es atraído hacia el núcleo a partir del signo de las cargas. [[K6 s. 19]] La condición adicional de Bohr limita la energía del electrón: el paso de una capa a otra es posible, pero no se puede dibujar un electrón con una energía intermedia cualquiera. [[K6 s. 21]]</p></details>
</section>
<section class="wrap blk ders-sec" id="fk01-bag">
<h2>Si el electrón se comparte o se transfiere</h2>
<p class="intro">El enlace químico es la atracción que mantiene unidos los átomos y permite que se formen sustancias con dos o más átomos. [[K6 s. 21]]</p>
${sekil('bag','¿Qué núcleo atrae al electrón?', 'La zona sombreada representa la nube de electrones. Seleccione el enlace iónico para seguir el paso del electrón de la capa externa del sodio al cloro. [[K6 s. 21]]')}
<div class="cols">
<div class="card"><h3>Enlace covalente</h3><p>Dos átomos comparten uno o más electrones de sus capas externas. [[K6 s. 21]] Los electrones, que se mueven con rapidez, forman una nube alrededor de la posición de equilibrio entre los núcleos. [[K6 s. 21]] La atracción que ejercen los dos núcleos sobre esta nube supera la repulsión entre ellos y se forma un enlace fuerte. [[K6 s. 21]]</p><p>Se da por lo general entre no metales; los compuestos orgánicos, los gases diatómicos y el agua son ejemplos. [[K6 s. 21]]</p></div>
<div class="card"><h3>Enlace iónico</h3><p>Un electrón de la capa externa pasa a otro átomo, donde queda unido con más fuerza y en un nivel de energía más bajo. [[K6 s. 21]] El átomo que cede el electrón se convierte en catión positivo y el que lo recibe, en anión negativo. [[K6 s. 21]]</p><p>La atracción electrostática entre un catión metálico y un anión no metálico forma por lo general una sal metálica; la sal de mesa (Na⁺Cl⁻) es un ejemplo. [[K6 s. 21]]</p></div>
</div>
<p>Los enlaces covalentes e iónicos son enlaces fuertes entre átomos; las interacciones dipolo–dipolo y los puentes de hidrógeno entre moléculas suelen ser más débiles. [[K6 s. 21]]</p>
<details><summary>Siga un electrón durante la formación del cloruro de sodio</summary><ol>
<li>Al principio, seleccione el electrón de la capa externa del sodio; al formarse el enlace, este electrón pasa al cloro. [[K6 s. 21]]</li>
<li>Compare las energías: el electrón puede quedar en un nivel de energía más bajo en el átomo receptor que en el donante. [[K6 s. 21]]</li>
<li>Compruebe las cargas: al perder el electrón, el sodio queda con carga positiva, y al ganarlo, el cloro queda con carga negativa; la atracción entre los dos iones mantiene unida la sal. [[K6 s. 21]]</li>
</ol><p>Al explicar el enlace covalente de la molécula de agua no se puede dibujar la misma transferencia; aquí el electrón de la capa externa que usted sigue se encuentra en la nube compartida entre los dos núcleos. [[K6 s. 21]]</p></details>
</section>
<section class="wrap blk ders-sec" id="fk01-hal">
<h2>Del movimiento de las partículas al estado de la materia</h2>
<p class="intro">Los enlaces entre átomos y moléculas determinan las propiedades globales de la materia y el estado en que se encuentra a una temperatura dada. [[K6 s. 21–22]]</p>
${sekil('hal','Compare orden, separación y movimiento', 'La posición y el movimiento de las partículas son esquemáticos. [[K6 s. 22]] [[K6 s. 25]]')}
<ul>
<li><b>Sólido.</b> Las partículas están muy juntas; fuerzas intensas mantienen una disposición definida y el movimiento se limita a vibraciones alrededor de la posición de equilibrio. [[K6 s. 22]]</li>
<li><b>Líquido.</b> No hay una red ordenada; las moléculas están lo bastante cerca para una atracción débil y pueden deslizarse unas junto a otras sin comportarse de forma independiente. [[K6 s. 22]]</li>
<li><b>Gas.</b> Las partículas están alejadas; las fuerzas entre ellas son muy pequeñas, no tienen posiciones definidas y chocan al azar mientras se mueven de forma independiente. [[K6 s. 22]]</li>
<li><b>Plasma.</b> Este estado similar al gas, que no se observa en condiciones habituales, se forma a temperatura muy alta, cuando las moléculas se rompen y los átomos pierden electrones. [[K6 s. 25]] Las cargas positivas y negativas de las partículas de alta energía se equilibran en conjunto. [[K6 s. 25]]</li>
</ul>
<p>En el Sol, la materia es en su mayor parte plasma. [[K6 s. 25]] En los tubos fluorescentes y los televisores de plasma se obtiene luz del plasma con ayuda de electricidad; la pantalla tiene miles de bolsas de gas, cada una entre dos pequeños electrodos. [[K6 s. 25]]</p>
<div class="card"><h3>Piense en una bolsa de gas de una pantalla de plasma</h3><p>Identifique primero la bolsa donde está el gas y luego los pequeños electrodos a ambos lados; en la pantalla, esta disposición se repite miles de veces. [[K6 s. 25]] Otro ejemplo de plasma que se usa para producir luz con electricidad es el tubo fluorescente. [[K6 s. 25]]</p><p>Al elegir plasma en la figura, observe a la vez las cargas de ambos signos: que haya partículas cargadas en el medio no implica que el conjunto tenga carga neta. [[K6 s. 25]] En el ejemplo del Sol, lo que define este mismo estado de la materia es que esta se halla ionizada a temperatura muy alta. [[K6 s. 25]]</p></div>
<details><summary>¿Basta con ver partículas en movimiento para reconocer un gas?</summary><p>También en el sólido hay movimiento; una sola partícula oscila alrededor de su posición de equilibrio mientras se conserva la disposición de las vecinas. [[K6 s. 22]] Para reconocer el líquido, fíjese en que las partículas permanecen cerca pero las vecinas pueden pasar unas junto a otras. [[K6 s. 22]]</p><p>Lo que distingue al gas es que el movimiento es independiente y las partículas dejan de tener vecinos fijos; las partículas solo se encuentran al azar. [[K6 s. 22]] Al pasar al plasma hay un cambio más: la energía es lo bastante alta para separar los electrones de sus átomos. [[K6 s. 25]]</p></details>
</section>
<section class="wrap blk ders-sec" id="fk01-isi">
<h2>La energía necesaria para elevar la temperatura</h2>
<p class="intro">La energía necesaria para elevar 1 °C la temperatura de un kilogramo de una sustancia se llama calor específico (<i>c</i>). [[K6 s. 23]]</p>
${sekil('isi','¿Cuánto calor hay que aportar a 1 g de agua?', 'La recta se calcula suponiendo un calor específico constante para el agua líquida. [[K6 s. 23]]')}
<p>En la relación <b><i>Q</i> = <i>m</i> · <i>c</i> · Δ<i>T</i></b>, <i>Q</i> es el calor añadido (J), <i>m</i> la masa (kg), Δ<i>T</i> la variación de temperatura (°C) y <i>c</i> el calor específico (J·kg⁻¹·°C⁻¹). [[K6 s. 23–25]] Si usa la masa en gramos, exprese también el calor específico por gramo. [[K6 s. 23]]</p>
<div class="card fk01-hesap"><h3>Cálculo · Un gramo de agua</h3><p>Tomando para el agua líquida <i>c</i> = 4,18 J·g⁻¹·°C⁻¹, calentar 1 g de agua 1 °C requiere <i>Q</i> = 1 × 4,18 × 1 = <b>4,18 J</b>. [[K6 s. 23]]</p></div>
<p>El libro toma la capacidad calorífica del agua líquida como independiente de la temperatura; las capacidades caloríficas del hielo, del agua líquida y del vapor de agua son distintas entre sí. [[K6 s. 23]]</p>
<details><summary>¿Cómo se lee la capacidad calorífica en la gráfica?</summary><p>Elija primero en el eje horizontal el aumento de temperatura deseado y luego lea la energía que corresponde al punto sobre la recta. [[K6 s. 23]] Lo que se mide en vertical no es la temperatura final del agua, sino el calor que hay que transferirle para lograr el aumento de temperatura elegido. [[K6 s. 23]]</p>
<p>Si elige la mitad del aumento, para 1 g de agua el cálculo da 1 × 4,18 × 0,5 = 2,09 J. [[K6 s. 23]] Si prefiere expresar la unidad por kilogramo, el mismo calor específico es 4180 J·kg⁻¹·°C⁻¹; entonces, en la ecuación introduzca la masa expresada en kilogramos. [[K6 s. 23–25]]</p></details>
</section>
<section class="wrap blk ders-sec" id="fk01-plato">
<h2>¿Por qué la temperatura se mantiene constante al aportar calor?</h2>
<p class="intro">La energía que se absorbe o se cede en un cambio de estado se llama calor latente; romper enlaces exige energía y formarlos la libera. [[K6 s. 22–24]]</p>
${sekil('plato','Seleccione una etapa de la curva de calentamiento de la parafina', 'Los tramos horizontales muestran el cambio de fase; las longitudes y las pendientes no están a escala. [[K6 s. 23–24]]')}
<p>La parafina sólida a temperatura ambiente se calienta en el horno hasta unos 59 °C. [[K6 s. 23]] Cuando empieza la fusión, el calor aportado rompe los enlaces entre moléculas; cuando todo el bloque se ha fundido, la temperatura vuelve a subir. [[K6 s. 23]] Si el horno está lo bastante caliente, en la vaporización aparece una segunda meseta. [[K6 s. 23]]</p>
<div class="cols"><div class="card"><h3>Fusión y solidificación</h3><p><i>L</i><sub>f</sub> es el calor latente específico de fusión, es decir, la energía necesaria para fundir 1 kg de sólido; la misma masa de líquido cede una cantidad igual de energía al solidificarse. [[K6 s. 22–25]] En inglés, <i>heat of fusion</i> y <i>heat of melting</i> pueden usarse para la misma transición. [[K6 s. 25]]</p></div>
<div class="card"><h3>Vaporización y condensación</h3><p><i>L</i><sub>v</sub> es la energía necesaria para convertir en vapor 1 kg de líquido que está en su punto de ebullición; 1 kg de vapor cede la misma energía al condensarse. [[K6 s. 23–25]] Por eso, en sentido inverso también se usa el nombre de calor de condensación. [[K6 s. 24]]</p></div></div>
<p>La unidad del calor latente específico es J·kg⁻¹ o, con más frecuencia, kJ·kg⁻¹; 1 kJ·kg⁻¹ = 1 × 10<sup>3</sup> J·kg⁻¹. [[K6 s. 25]]</p>
<div class="card fk01-hesap"><h3>Cálculo · Halle el calor a partir de las unidades</h3>
<p>Para hielo que está inicialmente en su punto de fusión, escriba la masa como <i>m</i> (kg) y el calor latente específico de fusión como <i>L</i><sub>f</sub> (J·kg⁻¹). [[K6 s. 24–25]] La energía que absorbe al fundirse por completo es <i>Q</i> = <i>m</i> · <i>L</i><sub>f</sub>; las unidades de masa se simplifican y el resultado sale en julios. [[K6 s. 24–25]]</p>
<p>Para el paso de líquido a gas en el punto de ebullición, haga la misma operación con <i>L</i><sub>v</sub>. [[K6 s. 24–25]] En el paso inverso, la magnitud numérica por kilogramo es la misma; al interpretar el resultado, diga que ahora la sustancia cede energía a su entorno. [[K6 s. 24]]</p></div>
<p><b>Al enfriar a un paciente.</b> Compare agua líquida a 0 °C con hielo en fusión de la misma masa. [[K6 s. 24]] Como el hielo toma además calor del paciente para fundirse, enfría con más eficacia; durante ese proceso la temperatura del hielo no sube. [[K6 s. 24]]</p>
<details><summary>¿Puede haberse transferido energía entre dos mediciones a la misma temperatura?</summary><p>Compare el instante en que la parafina empieza a fundirse con el instante en que desaparece el último trozo sólido. [[K6 s. 23]] En ambas lecturas, el termómetro marca unos 59 °C. En la segunda, la sustancia ya es totalmente líquida, mientras que en la primera aún quedan enlaces por romper. [[K6 s. 23]] No puede hallar el calor aportado a la parafina entre los dos instantes solo a partir de la diferencia de temperatura. [[K6 s. 23–24]]</p>
<p>La misma lógica se aplica al agua en ebullición: si sigue aportando energía, otra parte del líquido puede pasar a gas, pero la temperatura del agua que sigue hirviendo no cambia. [[K6 s. 23]] En sentido inverso, cuando la misma cantidad de vapor vuelve a líquido, se forman enlaces y la energía pasa al entorno. [[K6 s. 24]]</p></details>
</section>
<section class="wrap blk ders-sec" id="fk01-faz">
<h2>Presión y temperatura en el diagrama de fases</h2>
<p class="intro">El diagrama de fases muestra cómo se relacionan los estados sólido, líquido y gaseoso con la temperatura, el volumen y la presión; en el corte presión–temperatura bastan dos valores para predecir el estado de la sustancia. [[K6 s. 25]]</p>
${sekil('faz','Lea los límites de fase del agua', 'Cada sustancia tiene un diagrama distinto; aquí las líneas que delimitan las fases del agua no están a escala. [[K6 s. 25–26]]')}
<p>A nivel del mar, a presión atmosférica, el agua se congela a 0 °C y hierve a 100 °C. [[K6 s. 25]] Subir más la llama bajo la tetera no eleva la temperatura de ebullición mientras quede agua. [[K6 s. 23]] Cerca de la cima del Everest, el agua del hornillo de campamento hierve por debajo de 80 °C a causa de la baja presión. [[K6 s. 25]] En la olla a presión, una presión superior a la atmosférica lleva la ebullición a unos 125 °C y acorta el tiempo de cocción. [[K6 s. 25]]</p>
<ul>
<li><b>Punto triple.</b> Es el único par presión–temperatura en el que pueden coexistir las tres fases. [[K6 s. 25–27]] Para el agua es 0,01 °C y 0,006 atm; para el CO₂, −56,4 °C y una presión de unas cinco veces la atmosférica. [[K6 s. 25–26]]</li>
<li><b>Línea de fusión.</b> El límite sólido–líquido del agua se inclina hacia la izquierda; el hielo es menos denso que el líquido y flota. [[K6 s. 26]] Se ha sugerido que, sin esta propiedad inusual, la vida en el mar quizá no habría evolucionado. [[K6 s. 26]]</li>
<li><b>Temperatura crítica.</b> El libro la define como el límite de temperatura por encima del cual no se puede licuar el gas por mucho que se aumente la presión. [[K6 s. 27]]</li>
<li><b>Presión crítica.</b> Su definición en el libro es la presión mínima necesaria para licuar el gas a la temperatura crítica. [[K6 s. 27]]</li>
</ul>
<aside class="note plain"><b>Nota del Atlas.</b> El libro llama simplemente «gas» a la materia más allá del punto crítico. [[K6 s. 26]] Lo correcto es que, cuando se superan tanto la temperatura como la presión críticas, la materia pasa a ser un fluido supercrítico; en el punto crítico desaparece la distinción entre líquido y gas. [[K6 s. 26–27]]</aside>
<h3>Compare los puntos críticos</h3>
<table class="tbl fk01-tablo"><thead><tr><th>Sustancia</th><th>Temperatura (°C)</th><th>Presión (bar)</th></tr></thead><tbody>
<tr><td>Agua (H₂O)</td><td>374</td><td>218 [[K6 s. 26]]</td></tr>
<tr><td>Óxido nitroso (N₂O)</td><td>36,5</td><td>71,7 [[K6 s. 26]]</td></tr>
<tr><td>Dióxido de carbono (CO₂)</td><td>31,1</td><td>73 [[K6 s. 26]]</td></tr>
<tr><td>Oxígeno (O₂)</td><td>−119</td><td>50 [[K6 s. 26]]</td></tr>
<tr><td>Xenón (Xe), valor del libro*</td><td>−112</td><td>0,8 [[K6 s. 26]]</td></tr></tbody></table>
<aside class="note plain"><b>Nota del Atlas.</b> *El libro da para el xenón valores críticos de −112 °C y 0,8 bar. [[K6 s. 26]] Los valores correctos son aproximadamente 16,6 °C y 58,4 bar. [[K6 s. 26]]</aside>
<details><summary>¿Qué conclusiones distintas se extraen de la tabla para el N₂O y el O₂?</summary>
<p>Piense en las dos sustancias a la temperatura de fusión del agua a nivel del mar, es decir, 0 °C, partiendo de la fase gaseosa. [[K6 s. 25–27]] Para el óxido nitroso, este valor está por debajo de su temperatura crítica, 36,5 °C; por tanto, manteniendo la temperatura constante y aumentando la presión se puede lograr la licuefacción. [[K6 s. 26–27]]</p>
<p>Para el oxígeno, esos mismos 0 °C están por encima de su temperatura crítica, −119 °C; no se obtiene el mismo resultado solo aumentando la presión. [[K6 s. 26–27]] No interprete los 50 bar de la tabla como una presión con la que se obtiene oxígeno líquido a cualquier temperatura; el valor de esa columna corresponde al punto crítico. [[K6 s. 26–27]]</p></details>
<details><summary>Siga tres caminos distintos en el diagrama</summary><ol>
<li><b>Mantenga constante la presión.</b> A la presión atmosférica del nivel del mar, parta del hielo a lo largo del eje de temperatura; 0 °C marca el límite sólido–líquido y 100 °C, el límite líquido–gas. [[K6 s. 25]] Antes de usar estos valores para agua a otra presión, mire por dónde pasa el límite a esa nueva presión. [[K6 s. 25]]</li>
<li><b>Siga el límite de ebullición.</b> En los ejemplos del hornillo de campamento y de la olla a presión, la sustancia que hierve sigue siendo agua; lo que cambia es la presión a la que se establece el equilibrio líquido–gas y la temperatura que le corresponde. [[K6 s. 25]] Del lado de baja presión se lee una temperatura de ebullición más baja y del lado de alta presión, una más alta. [[K6 s. 25]]</li>
<li><b>Localice los extremos del límite.</b> En el extremo de la línea líquido–gas situado en el punto triple, el sólido también puede entrar en equilibrio; en el extremo crítico se llega al límite de temperatura para la licuefacción. [[K6 s. 25–27]] No traslade el punto triple a otra sustancia: en el dióxido de carbono la temperatura es más baja que en el agua y la presión necesaria, más alta. [[K6 s. 25–26]]</li>
</ol></details>
</section>
<section class="wrap blk ders-sec" id="fk01-buhar">
<h2>La nube blanca que sale de la tetera</h2>
<p class="intro">Cuando el agua hierve pasa a la fase gaseosa; la zona invisible cercana a la boca de la tetera y la nube blanca más alejada corresponden a fases distintas. [[K6 s. 27]]</p>
${sekil('caydanlik','¿Dónde logra distinguir el líquido a simple vista?', 'Desde la boca hacia fuera se encuentran primero el vapor de agua y luego las gotitas de líquido condensado. [[K6 s. 27]]')}
<p>El <b>vapor</b> es la sustancia que se encuentra en fase gaseosa por debajo de su temperatura crítica. [[K6 s. 27]] Aumentar la presión sin bajar la temperatura puede convertir el vapor en líquido o en sólido. [[K6 s. 27]] El libro da 31,1 °C para el CO₂ en la tabla y 31,03 °C en el ejemplo del vapor; en el ejemplo, el CO₂ puede llamarse vapor mientras esté por debajo de esa temperatura. [[K6 s. 26–27]]</p>
<p>Al describir la observación, indique primero desde dónde mira. [[K6 s. 27]] Si cree que la zona transparente entre la boca de la tetera y la nube blanca está vacía, pasa por alto la fase gaseosa a la que pasa el líquido al hervir. [[K6 s. 27]] Si llama directamente vapor de agua a la zona blanca, también pasa por alto el paso de gas a líquido. [[K6 s. 27]] Seguir la misma agua en la dirección de salida permite distinguir estas dos fases. [[K6 s. 27]]</p>
<details><summary>¿Se puede licuar solo con presión una muestra en fase gaseosa?</summary><p>Determine primero a qué sustancia se refiere; la temperatura crítica es distinta para el agua, el dióxido de carbono, el óxido nitroso y el oxígeno. [[K6 s. 26]] Después compare la temperatura de la muestra con la temperatura crítica de esa sustancia. [[K6 s. 27]]</p><p>A un gas por debajo de su temperatura crítica se le puede llamar «vapor»; en este caso, aumentar la presión manteniendo constante la temperatura puede producir un cambio de estado. [[K6 s. 27]] Por encima de la temperatura crítica, no se obtiene líquido aumentando la presión. [[K6 s. 27]] Cuando señala la nube blanca en la imagen de la tetera, la condición inicial de esta pregunta cambia: lo que ha señalado ya es líquido. [[K6 s. 27]]</p></details>
</section>
<section class="wrap blk ders-sec" id="fk01-p1"><h2>Part I · ¿Verdadero o falso?</h2><p>Evalúe cada afirmación por separado.</p>
<div data-viz="mtf" data-q="fk01-1"></div><div data-viz="mtf" data-q="fk01-2"></div><div data-viz="mtf" data-q="fk01-3"></div></section>
<section class="wrap blk ders-sec" id="fk01-p2"><h2>Part II · SOE 2</h2>
<div class="card soe-soru"><h3>Medición clínica y equipo</h3><p>Para enfriar a un paciente se dispone de agua a 0 °C y de hielo en fusión, ambos de la misma masa. [[K6 s. 24]] ¿Cuál elige? ¿Basta la temperatura que marca el termómetro para explicar cuánto calor se ha extraído del paciente?</p></div>
<ol class="iskelet">
<li><b>Elección.</b> Con igual masa y temperatura inicial, el hielo que se funde enfría con más eficacia. [[K6 s. 24]]</li>
<li><b>Transferencia de energía.</b> La energía necesaria para fundir el hielo procede del paciente. [[K6 s. 24]]</li>
<li><b>Medición.</b> La temperatura no sube hasta que termina la fusión; una lectura constante del termómetro es compatible con la transferencia de calor. [[K6 s. 23–24]]</li>
<li><b>Magnitud.</b> La energía de fusión por unidad de masa se representa con <i>L</i><sub>f</sub> y se expresa en J·kg⁻¹. [[K6 s. 24–25]]</li>
<li><b>Tras la meseta.</b> El aumento de temperatura del líquido depende de la masa, de la energía que absorbe y del calor específico. [[K6 s. 23]]</li></ol>
<p class="note"><b>Dibuje.</b> Sitúe en el eje horizontal el calor añadido y en el vertical la temperatura; al calentar el hielo, marque la meseta de fusión a 0 °C y el calentamiento del agua líquida. [[K6 s. 23–25]]</p>
<p><b>Preguntas adicionales.</b> ¿En qué sentido se transfiere la energía en la vaporización y en la condensación? ¿Por qué sube la temperatura de ebullición en la olla a presión? ¿Cómo distingue en el diagrama el punto crítico del punto triple?</p></section>
<section class="wrap blk ders-sec" id="fk01-ozet"><h2>Resumen</h2><ul class="ozet">
<li>El número de protones da la identidad del elemento; la suma de protones y neutrones, el número másico. [[K6 s. 19–20]]</li>
<li>En el modelo de Bohr, los niveles de energía a los que puede pasar el electrón están definidos. [[K6 s. 21]]</li>
<li>Compartir electrones da lugar al enlace covalente; la atracción entre las cargas opuestas que se generan al transferir electrones, al enlace iónico. [[K6 s. 21]]</li>
<li>El calor específico explica el calentamiento; el calor latente, el cambio de estado a temperatura constante. [[K6 s. 23–25]]</li>
<li>En el punto triple coexisten las tres fases; por encima de la temperatura crítica, aumentar la presión por sí solo no logra la licuefacción. [[K6 s. 27–28]]</li>
<li>Lo que se ve en la nube blanca que sale de la tetera son gotitas formadas por la condensación del agua en estado gaseoso. [[K6 s. 27]]</li></ul>
<div data-viz="tamam" data-modul="fizik" data-bolum="01"></div>
<nav class="ders-gec"><a href="#/dersler/fizik">← Índice</a><a href="#/dersler/fizik/02">Siguiente: Mecánica básica: fuerza, presión, viscosidad y tensión superficial →</a></nav></section>`,
  };
})();
