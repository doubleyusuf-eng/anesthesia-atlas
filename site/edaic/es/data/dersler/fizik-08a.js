VERI.sorular = VERI.sorular || {};
VERI.sorular['fk08a-1'] = {
  no: 1, kok: 'Velocidad y flujo volumétrico en la aorta', kagit: 'Paper A · Física', kaynak: '[[K6 s. 136–138]]',
  onermeler: [
    { t: 'La velocidad media medida con Doppler, por sí sola, da el gasto cardiaco.', d: false, n: 'Para hallar el caudal hay que multiplicar la velocidad por el área de la sección. [[K6 s. 137]]' },
    { t: 'El flujo volumétrico puede expresarse en litros por segundo.', d: true, n: 'Se mide el volumen que pasa por un punto determinado por unidad de tiempo. [[K6 s. 136]]' },
    { t: 'Con un caudal constante, si la sección se estrecha, la velocidad media aumenta.', d: true, n: 'El producto del área por la velocidad media permanece constante. [[K6 s. 136–137]]' },
    { t: 'Que por la aorta pasen 6 L/min de sangre equivale a un flujo de 1 L por segundo.', d: false, n: 'Al convertir de minutos a segundos resulta 6 L/min = 0,1 L/s. [[K6 s. 137]]' },
    { t: 'En una aorta de 1,5 cm de radio, un caudal de 6 L/min da una velocidad media de unos 14 cm/s.', d: true, n: 'El flujo volumétrico se divide entre πr². [[K6 s. 137–138]]' },
  ],
};
VERI.sorular['fk08a-2'] = {
  no: 2, kok: 'Presión y resistencia en el flujo laminar', kagit: 'Paper A · Física', kaynak: '[[K6 s. 138–142]]',
  onermeler: [
    { t: 'En un tubo recto, la capa más rápida del flujo laminar está en el centro.', d: true, n: 'Por la fricción con la pared, las capas externas avanzan más despacio. [[K6 s. 138–139]]' },
    { t: 'En una gráfica de flujo laminar con la diferencia de presión en el eje vertical y el flujo en el horizontal, la pendiente es la inversa de la resistencia.', d: false, n: 'Cuando el eje vertical es la diferencia de presión, la pendiente es ΔP/Q̇ = R. [[K6 s. 140–141]]' },
    { t: 'Si las demás condiciones no cambian, duplicar la longitud del tubo reduce la resistencia a la mitad.', d: false, n: 'La resistencia es directamente proporcional a la longitud y se duplica. [[K6 s. 141]]' },
    { t: 'Si las demás condiciones no cambian, al duplicar el radio el flujo aumenta 16 veces.', d: true, n: 'El flujo laminar es proporcional a la cuarta potencia del radio. [[K6 s. 141–142]]' },
    { t: 'En un tubo estrecho, una solución de glucosa al 50% fluye más rápido que el agua con la misma diferencia de presión.', d: false, n: 'La solución de glucosa, más viscosa, encuentra una resistencia mayor. [[K6 s. 141]]' },
  ],
};
VERI.sorular['fk08a-3'] = {
  no: 3, kok: 'Predecir y reconocer la turbulencia', kagit: 'Paper A · Física', kaynak: '[[K6 s. 142–146]]',
  onermeler: [
    { t: 'La unidad del número de Reynolds es m/s.', d: false, n: 'El cociente formado por la densidad, la velocidad, el diámetro y la viscosidad dinámica es adimensional. [[K6 s. 143–144]]' },
    { t: 'En el flujo de transición pueden observarse remolinos en algunas zonas.', d: true, n: 'En el intervalo 2000–4000, el flujo laminar puede acompañarse de giros locales. [[K6 s. 143]]' },
    { t: 'Si las demás variables no cambian, un aumento de la densidad incrementa la tendencia a la turbulencia.', d: true, n: 'Cuando aumenta la densidad, el número de Reynolds sube. [[K6 s. 143–144]]' },
    { t: 'Para duplicar un flujo turbulento hay que cuadruplicar la diferencia de presión.', d: true, n: 'El flujo turbulento es proporcional a la raíz cuadrada de la diferencia de presión. [[K6 s. 145]]' },
    { t: 'Un codo pronunciado en un circuito respiratorio puede crear resistencia adicional.', d: true, n: 'Los remolinos que pueden formarse en un giro brusco pueden provocar turbulencia y resistencia adicional. [[K6 s. 145–146]]' },
  ],
};

(() => {
  const nav = [['debi', 'Flujo y velocidad'], ['tabaka', 'Perfil laminar'], ['direnc', 'Resistencia del tubo'], ['re', 'Número de Reynolds'], ['basinc', 'Presión–flujo'], ['baglanti', 'Conexión del circuito'], ['p1', 'Part I'], ['p2', 'Part II'], ['ozet', 'Resumen']];
  const sekil = (ad, baslik, dip) => `<div class="viz fk08a-sekil"><div class="viz-head"><h3>${baslik}</h3></div><div data-viz="fk08a_${ad}"></div><p class="viz-cap" aria-live="polite"></p>${dip ? `<p class="viz-foot">Gire la escena arrastrándola. ${dip}</p>` : ''}</div>`;
  SAYFALAR['dersler/fizik/08a'] = {
    grup: 'dersler', eyebrow: 'Física · Capítulo 8 · Lección 08a', baslik: 'Flujo: flujo laminar y turbulento',
    lede: 'El Doppler mide la velocidad de la sangre en la aorta. [[K6 s. 137]] ¿Cómo se obtiene el caudal a partir de esa misma medición de velocidad? ¿Por qué cambia la presión necesaria para lograr el mismo caudal en un circuito respiratorio?',
    html: `<nav class="wrap ders-nav" aria-label="En esta lección">${nav.map(([id, ad], i) => `<button type="button" data-scroll="fk08a-${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>
<section class="wrap blk ders-sec" id="fk08a-debi">
<h2>¿Cómo se distinguen el flujo y la velocidad?</h2>
<p class="intro">En un paso estrecho de un arroyo el agua se acelera, pero el volumen de agua que pasa en el mismo tiempo se conserva. [[K6 s. 136–137]]</p>
${sekil('debi', 'Cambie el radio de la aorta manteniendo constante el caudal')}
<p>El movimiento de un gas o un líquido a lo largo de un tubo o un sistema se describe mediante la cantidad que pasa por un punto elegido por unidad de tiempo. [[K6 s. 136]] En el símbolo <i>Q̇</i>, <i>Q</i> representa la cantidad y el punto superior indica su velocidad de cambio respecto al tiempo. [[K6 s. 136]]</p>
<ul><li><b>Flujo volumétrico (caudal).</b> En esta lección, el flujo es el volumen que pasa dividido entre el tiempo: <i>Q̇</i> = Δ<i>V</i>/Δ<i>t</i>, que suele expresarse en L/s o mL/s. [[K6 s. 136]]</li>
<li><b>Flujo másico.</b> En algunas aplicaciones, la cantidad que pasa por unidad de tiempo se expresa en masa en lugar de volumen. [[K6 s. 136]]</li>
<li><b>Velocidad media.</b> En una sección, <i>v</i> = <i>Q̇</i>/<i>A</i>; si el flujo está en m³/s y el área de la sección en m², la velocidad resulta en m/s. [[K6 s. 137–138]]</li></ul>
<p>Si el caudal se conserva, en dos secciones de un tubo de diámetro variable se cumple <i>A</i><sub>1</sub><i>v</i><sub>1</sub> = <i>A</i><sub>2</sub><i>v</i><sub>2</sub>. [[K6 s. 137]] La medición del flujo de gas se usa en anestesia y en fisiología respiratoria; en el flujo sanguíneo se usa la misma relación al calcular el gasto cardiaco. [[K6 s. 136–137]] Para convertir en caudal la velocidad aórtica obtenida con Doppler también hay que conocer el área de la sección de la aorta. [[K6 s. 137]]</p>
<p>Primero iguale los dos radios en la figura: cuando el mismo caudal atraviesa áreas iguales, las velocidades de entrada y de salida también son iguales. [[K6 s. 137]] Después estreche solo la salida: para que el mismo volumen pase en el mismo tiempo por una sección menor, la flecha de velocidad de la salida se alarga. [[K6 s. 136–137]]</p>
<div class="card fk08a-hesap"><h3>Cálculo · Velocidad media en la aorta</h3><ol>
<li>Convierta el caudal: 6,0 L/min = 0,1 L/s = 0,0001 m³/s. [[K6 s. 137]]</li>
<li>Como el radio de 1,5 cm equivale a 0,015 m, el área es <i>A</i> = π<i>r</i><sup>2</sup> = π × (0,015 m)<sup>2</sup>. [[K6 s. 137]]</li>
<li>Divida el caudal entre el área: 0,0001 / [π × (0,015)<sup>2</sup>] ≈ <b>0,14 m/s</b>, es decir, unos <b>14 cm/s</b>. [[K6 s. 137–138]]</li></ol></div>
<p><b>Comprobación inversa.</b> Si se pidiera hallar el gasto cardiaco, se haría la misma operación al revés: se multiplicaría la velocidad media medida con Doppler por el área calculada a partir del radio. [[K6 s. 137]] Si la velocidad se usa en m/s y el área en m², el resultado sale en m³/s; el valor inicial del ejemplo de la aorta es 0,0001 m³/s. [[K6 s. 137–138]]</p>
</section>
<section class="wrap blk ders-sec" id="fk08a-tabaka">
<h2>Perfil de velocidad en el flujo laminar</h2>
<p class="intro">Un fluido que avanza lentamente por un tubo recto y ancho puede imaginarse como capas cilíndricas concéntricas que se mueven paralelas entre sí. [[K6 s. 138–139]]</p>
${sekil('profil', 'Compare una capa cercana a la pared con la capa central')}
<p>En un río de curso regular el agua va rápida en el centro y lenta cerca de la orilla; en el tubo, igualmente, la fricción con la pared frena la capa más externa. [[K6 s. 138]] Como en una misma sección coexisten velocidades distintas, en las mediciones y los cálculos se suele usar la <b>velocidad media</b>. [[K6 s. 138]]</p>
<p>La figura muestra una vista lateral del tubo en toda su longitud; dos flechas equidistantes del centro representan los dos lados de la misma capa cilíndrica. [[K6 s. 138–139]] Siga las flechas de velocidad desde la pared hacia el eje: aunque todas las capas van en el mismo sentido, el recorrido que hacen en el mismo tiempo es distinto. [[K6 s. 138–139]]</p>
<p>Los 14 cm/s que obtuvo en el cálculo de la aorta son también una media de este tipo; del resultado no se deduce que la sangre avance a la misma velocidad en todos los puntos de la sección. [[K6 s. 137–138]]</p>
<p>Mientras las capas avancen de forma ordenada a velocidades distintas entre sí, el flujo es laminar; cuando se desarrollan remolinos o turbulencia, este perfil no se mantiene. [[K6 s. 138–139]] [[K6 s. 142]]</p>
</section>
<section class="wrap blk ders-sec" id="fk08a-direnc">
<h2>Diferencia de presión y resistencia del tubo en el flujo laminar</h2>
<p class="intro">Lo que impulsa al fluido de una presión alta a una baja es la diferencia de presión entre dos puntos. [[K6 s. 139]]</p>
${sekil('tup', '¿Qué longitud compensa el efecto del radio?')}
<p>Cuando hay flujo, existe una caída de presión entre los dos extremos de la resistencia. [[K6 s. 139–140]] Un estrechamiento del tubo limita el flujo con una diferencia de presión dada; para mantener el mismo caudal se necesita una presión impulsora mayor. [[K6 s. 139–140]] La enfermedad vascular suele acompañarse de hipertensión; para asegurar un flujo sanguíneo suficiente frente a una resistencia sistémica aumentada, el corazón tiene que generar una presión más alta. [[K6 s. 140]]</p>
<div class="card fk08a-hesap"><h3>De la presión al caudal</h3><ul>
<li><b>Analogía con la ley de Ohm.</b> En el flujo laminar, <i>Q̇</i> = Δ<i>P</i>/<i>R</i>; con resistencia constante, el caudal es directamente proporcional a la diferencia de presión impulsora. [[K6 s. 140]]</li>
<li><b>Hagen–Poiseuille.</b> Si un líquido viscoso incompresible fluye de forma laminar por un tubo, <i>R</i> = 8<i>ηL</i>/(π<i>r</i><sup>4</sup>) y <i>Q̇</i> = π<i>r</i><sup>4</sup>Δ<i>P</i>/(8<i>ηL</i>). [[K6 s. 141–142]]</li>
<li><b>Unidades.</b> Δ<i>P</i> es la diferencia de presión (Pa), <i>R</i> la resistencia al flujo (Pa·s/m³), <i>η</i> la viscosidad dinámica (Pa·s), <i>L</i> la longitud y <i>r</i> el radio interno (m). [[K6 s. 140–142]]</li></ul></div>
<p>En la gráfica, primero deje la relación de longitudes en uno y cambie el radio: al duplicarse el radio en el eje horizontal, el caudal en el eje vertical se multiplica por 16. [[K6 s. 141–142]] Después mantenga la relación de radios en dos y lleve la relación de longitudes a 16; con la misma diferencia de presión, el caudal vuelve al valor inicial. [[K6 s. 141–142]]</p>
${sekil('poiseuille3b', 'Compare el caudal de dos tubos con la misma diferencia de presión', '[[K6 s. 141–142]]')}
<p>Esta comparación también puede leerse desde la presión: con el mismo líquido y el mismo tubo, si aumenta el caudal buscado hay que aumentar la presión impulsora. [[K6 s. 140–141]] En cambio, si el caudal buscado es constante, lo que determina la presión necesaria es la resistencia del tubo; dos tubos de igual resistencia requieren la misma diferencia de presión aunque su aspecto sea distinto. [[K6 s. 140–142]]</p>
<p>Lea por separado el numerador y el denominador: con el mismo líquido y la misma longitud, una luz más ancha aumenta el caudal; con la misma luz, un líquido más viscoso lo reduce. [[K6 s. 141–142]] Por eso, el calibre de una cánula por sí solo no basta para describir el flujo que pasa por ella; las propiedades del líquido y la diferencia de presión aplicada también determinan el resultado. [[K6 s. 140–142]]</p>
<h3>Elección de la cánula y efecto del líquido</h3>
<ul><li><b>Diámetro.</b> La resistencia al flujo de una cánula de 15 G, más estrecha, es claramente mayor que la de una de 14 G. [[K6 s. 141]]</li>
<li><b>Viscosidad.</b> En un tubo estrecho, una solución de glucosa al 50% fluye más despacio que el agua. [[K6 s. 141]]</li>
<li><b>Longitud.</b> La resistencia es directamente proporcional a la longitud; si las demás condiciones no cambian y el radio se duplica, con la misma presión se obtiene un caudal 16 veces mayor. [[K6 s. 141–142]] Si el tubo ancho es además 16 veces más largo, la resistencia de ambos tubos es igual. [[K6 s. 142]]</li></ul>
</section>
<section class="wrap blk ders-sec" id="fk08a-re">
<h2>¿Cuándo se forman remolinos?</h2>
<p class="intro">En el flujo turbulento, mientras el fluido en conjunto avanza en una dirección, las pequeñas corrientes internas siguen trayectorias irregulares. [[K6 s. 142]]</p>
${sekil('re', 'Aumente la velocidad en el ejemplo del agua y siga el patrón de flujo')}
<p>En la zona de cascada de un torrente es difícil prever el camino del agua; en cambio, los pequeños giros junto a la orilla de un río tranquilo pueden ser el preludio de la turbulencia. [[K6 s. 142]] En un tubo, cerca de obstáculos, ángulos agudos y bifurcaciones pueden verse primero pequeños giros, luego remolinos evidentes al aumentar el flujo y, al final, turbulencia plenamente desarrollada. [[K6 s. 142–143]]</p>
<p>El número que lleva el nombre de Osborne Reynolds (1842–1912), uno de los primeros profesores de ingeniería de la Universidad de Mánchester, sirve para predecir qué tipo de flujo predominará en condiciones controladas. [[K6 s. 143]] <b>Re = ρ<i>vD</i>/η = 2ρ<i>vr</i>/η</b> es adimensional; ρ es la densidad (kg/m³), <i>v</i> la velocidad media (m/s), <i>D</i> el diámetro interno (m), <i>r</i> el radio (m) y η la viscosidad dinámica (Pa·s). [[K6 s. 143–144]]</p>
<ul><li><b>Re &lt; 2000.</b> Predomina el flujo laminar. [[K6 s. 143]]</li>
<li><b>Re 2000–4000.</b> En la zona de transición, el flujo laminar puede acompañarse de pequeños giros o remolinos. [[K6 s. 143]]</li>
<li><b>Re &gt; 4000.</b> Predomina el flujo turbulento. [[K6 s. 143]]</li></ul>
<p>En la figura, las propiedades del agua y el diámetro del tubo son fijos; por eso el control deslizante de velocidad modifica el número de Reynolds en la misma proporción que la velocidad. [[K6 s. 143–144]] Ver un único giro local en la zona de transición no basta para afirmar que hay turbulencia plenamente desarrollada en todo el tubo. [[K6 s. 142–143]]</p>
<p>Si las demás variables no cambian, el aumento de la velocidad, de la densidad o del radio, o la disminución de la viscosidad, facilitan la turbulencia. [[K6 s. 143–144]]</p>
<div class="card fk08a-hesap"><h3>Cálculo · ¿Qué flujo predomina en un tubo lleno de agua?</h3>
<p>Se toma una densidad del agua de 1000 kg/m³, una velocidad de 0,2 m/s, un radio del tubo de 1 cm y una viscosidad dinámica de 8,9 × 10<sup>−4</sup> Pa·s. [[K6 s. 144]] Como el diámetro es de 0,02 m, resulta Re = (1000 × 0,2 × 0,02)/(8,9 × 10<sup>−4</sup>) ≈ <b>4494</b>; por encima de 4000 predomina la turbulencia. [[K6 s. 143–144]]</p></div>
<p><b>Un error de lectura que cambia el resultado.</b> Si toma 1 cm como diámetro en vez de como radio, el valor calculado de Re se reduce a la mitad y es de aproximadamente 2247. [[K6 s. 143–144]] Ese valor le llevaría a la zona de transición; sin embargo, en el enunciado 1 cm es el radio y el cálculo correcto supera el límite de 4000. [[K6 s. 143–144]]</p>
<p>Compruebe si la longitud dada en el cálculo es el radio o el diámetro: 1 cm de radio equivale a 2 cm de diámetro en la ecuación de Reynolds. [[K6 s. 143–144]] Al interpretar el resultado numérico, compárelo primero con 2000 y 4000 y después nombre el patrón de flujo predominante. [[K6 s. 143–144]]</p>
<p class="note"><b>Nota del Atlas.</b> En el ejemplo del agua, el libro da la unidad de la viscosidad dinámica como N·m⁻³·s. [[K6 s. 144]] Lo correcto es N·m⁻²·s, es decir, Pa·s; con esa unidad las dimensiones se simplifican en el número de Reynolds. [[K6 s. 143–144]]</p>
<p><b>Halle los límites en el control de velocidad.</b> Para la misma agua y el mismo tubo, despeje la velocidad en la ecuación: <i>v</i> = Re·η/(ρ<i>D</i>). [[K6 s. 143–144]] Para Re = 2000 resulta aproximadamente 0,089 m/s y para Re = 4000, aproximadamente 0,178 m/s. [[K6 s. 143–144]] Entre estas dos velocidades pueden verse pequeños giros, aunque la dirección principal del flujo del agua sigue siendo hacia delante a lo largo del tubo. [[K6 s. 142–144]] Estas son las velocidades del ejemplo del agua; con otro diámetro, otra densidad u otra viscosidad, el mismo número de Reynolds se alcanza a otra velocidad. [[K6 s. 143–144]]</p>
<p>En la pregunta del manguito y en la del tubo, distinga qué magnitud se mantiene constante: en el vaso que se estrecha bajo el manguito se conserva el caudal, mientras que en el cálculo del agua la velocidad y el diámetro se dan por separado. [[K6 s. 137]] [[K6 s. 144]]</p>
${sekil('thorpe3b', 'Paso del gas alrededor del flotador en el tubo de Thorpe', '[[K6 s. 150–151]]')}
<h3>¿Qué se oye a pie de cama y qué cambia en las vías aéreas?</h3>
<ul><li><b>Sonidos vasculares.</b> Los soplos de eyección, los soplos carotídeos y los ruidos de Korotkoff que se oyen en la medición con manguito se relacionan con la turbulencia. [[K6 s. 144]]</li>
<li><b>Manguito.</b> Cuando la presión supera el valor diastólico, la arteria braquial se estrecha parcialmente; el flujo se mantiene hasta que la presión del manguito se acerca al valor sistólico y la sangre se acelera en la sección estrecha. [[K6 s. 144]] El sonido de la turbulencia que se desarrolla al aumentar el número de Reynolds puede oírse con el estetoscopio. [[K6 s. 144]]</li>
<li><b>Vías aéreas.</b> En las vías aéreas grandes predomina la turbulencia, que renueva en cada respiración el aire de la tráquea y los bronquios de gran calibre. [[K6 s. 144]] En las vías aéreas pequeñas la velocidad y el Re son bajos; con flujo laminar predominante, el aire llega a los alvéolos con poco gasto de energía. [[K6 s. 144]]</li></ul>
<p class="note"><b>Nota del Atlas.</b> En el ejemplo del manguito, el libro atribuye el aumento de Re tanto al estrechamiento como a la aceleración. [[K6 s. 144]] Lo correcto es que, con velocidad constante, el estrechamiento reduce el Re; con caudal constante, como la velocidad aumenta con 1/<i>r</i><sup>2</sup>, el efecto neto es que el Re aumenta con 1/<i>r</i>. [[K6 s. 137]] [[K6 s. 143–144]]</p>
</section>
<section class="wrap blk ders-sec" id="fk08a-basinc">
<h2>Cómo leer la curva presión–flujo</h2>
<p class="intro">Con flujo laminar, para duplicar el caudal basta con duplicar la diferencia de presión; con flujo turbulento, el mismo aumento exige una diferencia de presión cuatro veces mayor. [[K6 s. 140–141]] [[K6 s. 145]]</p>
${sekil('basinc', 'Lea la diferencia de presión necesaria para el caudal elegido')}
<p>En la figura, parta del caudal de referencia y mueva el control deslizante hasta duplicarlo. Sobre la recta discontinua, cada aumento igual del caudal requiere un aumento igual de la presión. [[K6 s. 140–141]] En cambio, sobre la curva continua, el equivalente vertical del mismo paso horizontal crece a medida que se avanza hacia caudales altos. [[K6 s. 145]]</p>
<p>Si se conoce la diferencia de presión, la curva puede leerse en sentido inverso: con flujo turbulento, al pasar de una diferencia de presión cuatro veces mayor en el eje vertical al eje horizontal, se obtiene un caudal doble. [[K6 s. 145]] Sobre la recta laminar, en cambio, una variación proporcional de la diferencia de presión da la misma variación proporcional del caudal. [[K6 s. 140–141]]</p>
<p>Si en la gráfica de flujo laminar se coloca la diferencia de presión impulsora en el eje vertical y el caudal en el horizontal, la pendiente de la recta da la resistencia del tubo. [[K6 s. 140–141]] En el flujo turbulento el fluido avanza más rápido, pero por un camino más tortuoso. [[K6 s. 145]] Como <i>Q̇</i> ∝ √Δ<i>P</i>, resulta Δ<i>P</i> ∝ <i>Q̇</i><sup>2</sup>; al subir el caudal la curva se empina y aumenta la resistencia al flujo. [[K6 s. 145]]</p>
</section>
<section class="wrap blk ders-sec" id="fk08a-baglanti">
<h2>El trayecto interno de una conexión en el circuito respiratorio</h2>
<p class="intro">En un circuito respiratorio, la resistencia frente al mismo caudal puede variar según la geometría del codo de la conexión. [[K6 s. 145–146]]</p>
${sekil('baglanti', 'Localice el punto de giro del gas en las dos conexiones')}
<p>Primero siga la luz de cada conexión desde la entrada hasta la salida. A la izquierda, la pared guía el gas a lo largo de un arco; a la derecha, el trayecto del gas gira bruscamente en la esquina interior. [[K6 s. 145–146]] Al comparar los dos circuitos con el mismo flujo, la cuestión es cuánta diferencia de presión hace falta para que el gas atraviese ese giro. [[K6 s. 145–146]]</p>
<p>En una conexión de catéter bien diseñada se espera que el flujo siga siendo laminar. [[K6 s. 146]] En una unión en ángulo recto, la arista viva favorece la formación de remolinos; la turbulencia que se desarrolla puede añadir resistencia al circuito. [[K6 s. 145–146]]</p>
</section>
<section class="wrap blk ders-sec" id="fk08a-p1"><h2>Part I · ¿Verdadero o falso?</h2>
<div class="viz"><div data-viz="mtf" data-q="fk08a-1"></div></div>
<div class="viz"><div data-viz="mtf" data-q="fk08a-2"></div></div>
<div class="viz"><div data-viz="mtf" data-q="fk08a-3"></div></div></section>
<section class="wrap blk ders-sec" id="fk08a-p2"><h2>Part II · SOE 2</h2>
<div class="card soe-soru"><b>Pregunta inicial</b><p>Se ha colocado en el circuito respiratorio una conexión con un codo pronunciado. ¿Cómo explicaría que se necesite más presión para lograr el mismo flujo de gas?</p></div>
<h3>Esquema de respuesta</h3><ol class="iskelet">
<li>La diferencia de presión entre los dos extremos mantiene el flujo; en el flujo laminar esta diferencia es directamente proporcional al caudal. [[K6 s. 139–141]]</li>
<li>Alrededor del giro brusco pueden aparecer remolinos locales y, al aumentar el caudal, puede desarrollarse turbulencia. [[K6 s. 142–143]] [[K6 s. 145–146]]</li>
<li>Si predomina la turbulencia, la diferencia de presión necesaria aumenta con el cuadrado del caudal. [[K6 s. 145]]</li>
<li>Calculo el Re a partir de la densidad, la velocidad, el diámetro y la viscosidad, y describo el régimen esperado en condiciones controladas. [[K6 s. 143–144]]</li></ol>
<div class="cols"><div class="note"><b>Dibuje.</b> Coloque el caudal en el eje horizontal y la diferencia de presión en el vertical; muestre la recta laminar y la curva cada vez más empinada del flujo turbulento. [[K6 s. 140–141]] [[K6 s. 145]]</div>
<div class="note plain"><b>Preguntas adicionales.</b> ¿Qué medición falta para convertir en caudal la velocidad Doppler en la aorta? [[K6 s. 137]] ¿Qué relación hay entre los ruidos de Korotkoff y el estrechamiento parcial de un vaso? [[K6 s. 144]]</div></div></section>
<section class="wrap blk ders-sec" id="fk08a-ozet"><h2>Resumen</h2><ul class="ozet">
<li>El caudal es el producto del área de la sección por la velocidad media. [[K6 s. 137]]</li>
<li>En el flujo laminar, la resistencia del tubo aumenta con la longitud y la viscosidad, y es inversamente proporcional a la cuarta potencia del radio. [[K6 s. 141–142]]</li>
<li>Con un número de Reynolds inferior a 2000 predomina el flujo laminar y con uno superior a 4000, el turbulento. [[K6 s. 143]]</li>
<li>En el flujo turbulento, duplicar el caudal exige una diferencia de presión cuatro veces mayor; los giros bruscos pueden crear resistencia adicional. [[K6 s. 145–146]]</li></ul>
<div data-viz="tamam" data-modul="fizik" data-bolum="08a"></div>
<nav class="ders-gec" aria-label="Entre lecciones"><a href="#/dersler/fizik/07">← Humedad, humidificación y nebulizadores</a><a href="#/dersler/fizik/08b">Siguiente: efectos de Bernoulli, Venturi y Coanda; medición de volumen y flujo →</a></nav></section>`,
  };
})();
