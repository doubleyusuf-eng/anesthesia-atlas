VERI.sorular = VERI.sorular || {};
VERI.sorular['far07b-1'] = {
  no: 1, kok: 'Sobre las modos de control de la bomba de TCI y los modelos de propofol:', kagit: 'Paper A · Farmacología', kaynak: '[[K3 s. 79–84]]',
  onermeler: [
    { t: 'Con el plasma como compartimento diana, el modelo de Marsh modificado administra un bolo inicial mayor que el modelo de Marsh.', d: false, n: 'Con el mismo objetivo plasmático, el bolo inicial y el perfil dosis-tiempo de ambos modelos son iguales. [[K3 s. 79]]' },
    { t: 'Cuando se fija el objetivo en el sitio efector, la infusión se interrumpe tras el primer bolo.', d: true, n: 'La bomba espera a que la concentración en el sitio efector ascienda hasta el objetivo mientras el nivel plasmático desciende. [[K3 s. 80]]' },
    { t: 'Paedfusor es un modelo de propofol desarrollado para niños.', d: true, n: 'Se usan modelos pediátricos porque la cinética de los niños difiere de la de los adultos. [[K3 s. 79]]' },
    { t: 'En el modelo de Schnider, el volumen del compartimento central es proporcional al peso corporal.', d: false, n: 'En el modelo de Schnider, V₁ tiene un valor fijo de 4,27 L. [[K3 s. 83]]' },
    { t: 'La curva temporal de la dosis total administrada se mantiene horizontal cuando la bomba hace una pausa.', d: true, n: 'Durante la pausa, la dosis total administrada no cambia mientras avanza el tiempo. [[K3 s. 84]]' },
  ],
};
VERI.sorular['far07b-2'] = {
  no: 2, kok: 'Sobre la elección del objetivo, la monitorización y la seguridad durante la TIVA:', kagit: 'Paper A · Farmacología', kaynak: '[[K3 s. 84–86]]',
  onermeler: [
    { t: 'Para el mismo efecto clínico, se puede subir el objetivo de remifentanilo y bajar el de propofol.', d: true, n: 'Los pares de fármacos que producen el mismo efecto se sitúan sobre la misma curva del isobolograma. [[K3 s. 84–85]]' },
    { t: 'El nivel plasmático que muestra la bomba se ha medido en la sangre del paciente.', d: false, n: 'La pantalla muestra la estimación del modelo, y las diferencias cinéticas individuales pueden causar desviaciones. [[K3 s. 85]]' },
    { t: 'En la bomba de TIVA, un equivalente del sistema de llenado con llave del vaporizador evita elegir un fármaco equivocado.', d: false, n: 'En el sistema de TIVA descrito en el libro no existe esta protección. [[K3 s. 86]]' },
    { t: 'La anestesia con TIVA puede mantenerse con independencia de la ventilación.', d: true, n: 'El mantenimiento por vía intravenosa no depende de la ventilación. [[K3 s. 86]]' },
    { t: 'El tiempo de descenso que indica la bomba refleja también el efecto de los opioides concomitantes, que retrasan el despertar.', d: false, n: 'El tiempo mostrado es una estimación para alcanzar un nivel plasmático más bajo, y los opioides concomitantes pueden retrasar el despertar. [[K3 s. 85]]' },
  ],
};
VERI.sorular['far07b-3'] = {
  no: 3, kok: 'Sobre la semivida sensible al contexto:', kagit: 'Paper A · Farmacología', kaynak: '[[K3 s. 86–88]]',
  onermeler: [
    { t: 'En la semivida sensible al contexto, el contexto es la profundidad anestésica alcanzada al final de la infusión.', d: false, n: 'El contexto es la duración de la infusión. [[K3 s. 86]]' },
    { t: 'En el estado estacionario, la velocidad de infusión es igual a la velocidad de eliminación.', d: true, n: 'Entonces tampoco hay paso neto entre compartimentos y se observa la semivida sensible al contexto más larga posible. [[K3 s. 86]]' },
    { t: 'El aclaramiento de eliminación del fentanilo es aproximadamente una quinta parte del aclaramiento de distribución.', d: true, n: 'Predomina la distribución, y la semivida sensible al contexto del fentanilo aumenta rápidamente a medida que se prolonga la infusión. [[K3 s. 86]]' },
    { t: 'En los modelos, la semivida sensible al contexto más larga posible del remifentanilo es de 8 min.', d: true, n: 'Como predomina la eliminación, la semivida sensible al contexto del remifentanilo cambia muy poco. [[K3 s. 87]]' },
    { t: 'Con propofol solo, el despertar puede producirse mucho después de la primera semivida sensible al contexto.', d: true, n: 'En una intervención prolongada con estímulos intensos, el nivel necesario para despertar puede ser mucho menor que la mitad del último nivel plasmático. [[K3 s. 88]]' },
  ],
};

const A07B_NAV = [
  ['hedef', 'Bomba y objetivo'], ['model', 'Modelo y peso'], ['idame', 'Inducción y mantenimiento'],
  ['guvenlik', 'Seguridad'], ['sure', 'Tras la infusión'], ['p1', 'Part I'], ['p2', 'Part II'], ['ozet', 'Resumen'],
];
SAYFALAR['dersler/farmakoloji/07b'] = {
  grup: 'dersler', eyebrow: 'Farmacología · Parte 1 · Capítulo 7 · Lección 07b',
  baslik: 'Infusión controlada por concentración objetivo y semivida sensible al contexto',
  lede: 'La bomba calcula la velocidad de infusión para alcanzar el objetivo elegido. [[K3 s. 79]] La rapidez con que desciende el nivel plasmático al detener la infusión depende del fármaco y de la duración de la infusión. [[K3 s. 86–87]]',
  html: `
<nav class="wrap ders-nav" aria-label="En esta lección">${A07B_NAV.map(([id, ad]) => `<button type="button" data-scroll="a07b-${id}">${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="a07b-hedef">
  <h2>¿Cuál es la concentración objetivo de la bomba?</h2>
  <p>En la infusión controlada por concentración objetivo (TCI), una bomba con microprocesador modifica la velocidad de infusión para alcanzar la concentración elegida en el plasma o en el sitio efector. [[K3 s. 79]]</p>
  <div class="viz"><div class="viz-head"><h3>¿Qué hace la bomba después del bolo?</h3></div><div data-viz="a07b_hedef"></div><p class="viz-cap"></p><p class="viz-foot">Esquemático/cualitativo. Observe arriba la concentración y abajo, en el mismo eje de tiempo, la dosis total que administra la bomba. El objetivo es el mismo en ambos modos. [[K3 s. 79–80]]</p></div>
  <p>En la figura, la línea continua representa la concentración plasmática y la discontinua, la concentración en el sitio efector. [[K3 s. 80]] Cuando el objetivo se fija en el plasma, el bolo va seguido de una infusión que mantiene el nivel en el objetivo. [[K3 s. 80]] Si el objetivo se fija en el sitio efector, la curva temporal de la dosis total administrada se vuelve horizontal durante la pausa de la bomba tras el primer bolo. [[K3 s. 84]]</p>
  <div class="cols">
    <div class="card"><h3>Datos de entrada de la bomba</h3><p>Para calcular la velocidad variable, la bomba utiliza el modelo farmacocinético de tres compartimentos del fármaco, la concentración del fármaco en la jeringa y el tipo de jeringa. [[K3 s. 79]]</p></div>
    <div class="card"><h3>Modelo adecuado al fármaco y al paciente</h3><p>En la TCI de propofol en adultos son habituales Marsh y Schnider. [[K3 s. 79]] En niños, por su cinética diferente, se necesitan modelos pediátricos como Paedfusor. [[K3 s. 79]] Minto es solo para remifentanilo. [[K3 s. 79]]</p></div>
  </div>
  <p><b>¿Qué curva sobrepasa el objetivo?</b> Cuando se fija el objetivo en el sitio efector, es la concentración plasmática la que supera el objetivo tras el bolo. [[K3 s. 80–81]] Aunque la bomba esté parada, el nivel en el sitio efector sigue subiendo y las dos curvas se encuentran exactamente en el objetivo. [[K3 s. 80]] Así, cuando la bomba vuelve a funcionar, no se espera que la concentración en el sitio efector supere el objetivo. [[K3 s. 80]]</p>
  <p>El algoritmo farmacocinético-farmacodinámico de Eleveld describe el comportamiento del propofol en una población amplia, desde el recién nacido hasta el anciano y el paciente con obesidad mórbida. [[K3 s. 79]] Su cálculo complejo puede reducir la necesidad de cambiar el objetivo durante y después de la inducción. [[K3 s. 79]] En todo paciente, los anestésicos se siguen titulando según el efecto clínico. [[K3 s. 79]]</p>
</section>

<section class="wrap blk ders-sec" id="a07b-model">
  <h2>El mismo objetivo, un bolo distinto</h2>
  <p>Para interpretar un objetivo de propofol hay que considerar conjuntamente el volumen del compartimento central (V₁), la velocidad con que se alcanza el equilibrio con el sitio efector (kₑ₀) y el compartimento diana. [[K3 s. 79–83]]</p>
  <div class="viz"><div class="viz-head"><h3>¿Qué le pasa a V₁ cuando cambia el peso?</h3></div><div data-viz="a07b_hacim"></div><p class="viz-cap"></p><p class="viz-foot">Las líneas muestran la relación peso-volumen y las barras, los valores de V₁ para el peso seleccionado. [[K3 s. 82–83]]</p></div>
  <p>Marsh toma V₁ como 0,228 L/kg. [[K3 s. 82]] Con el mismo objetivo inicial, un paciente más ligero recibe menos propofol y uno más pesado, más. [[K3 s. 82]] Este cálculo, válido con proporciones corporales normales, sobrestima V₁ cuando el tejido adiposo aumenta de forma desproporcionada, y los objetivos habituales provocan sobredosis. [[K3 s. 82]]</p>
  <p>En la opción de 70 kg de la figura, los 15,96 L calculados para Marsh equivalen a cerca de cuatro veces los 4,27 L de Schnider. [[K3 s. 82–83]] En la opción de 140 kg solo se alarga la barra de Marsh, y el volumen es de 31,92 L. [[K3 s. 82–83]] Esta comparación muestra el cálculo del volumen; para interpretar el bolo inicial hay que considerar también el modo de control de la bomba. [[K3 s. 83–84]]</p>
  <h3>¿Qué parámetro del modelo cambia?</h3>
  <div class="tbl-wrap"><table class="tbl a07b-table"><thead><tr><th>Parámetro</th><th>Marsh / Marsh modificado</th><th>Schnider</th><th>Fuente</th></tr></thead><tbody>
    <tr><th>V₁</th><td>Con el peso</td><td>Fijo, 4,27 L</td><td>[[K3 s. 83]]</td></tr>
    <tr><th>V₂ / V₃</th><td>Ambos con el peso</td><td>V₂ con la edad, V₃ fijo</td><td>[[K3 s. 83]]</td></tr>
    <tr><th>k₁₂ / k₂₁</th><td>Fijas</td><td>Con la edad</td><td>[[K3 s. 83]]</td></tr>
    <tr><th>k₁₃ / k₃₁</th><td>Fijas</td><td>Fijas</td><td>[[K3 s. 83]]</td></tr>
    <tr><th>kₑ₀ (min⁻¹)</th><td>0,26 / 1,21</td><td>0,456</td><td>[[K3 s. 83]]</td></tr>
    <tr><th>Aclaramiento</th><td>Con el peso</td><td>Con el peso y la talla</td><td>[[K3 s. 83]]</td></tr>
  </tbody></table></div>
  <p>Lea la tabla por columnas: en ambos modelos de Marsh, el peso influye en los tres volúmenes y en el aclaramiento. [[K3 s. 83]] En Schnider, la edad influye en el volumen del segundo compartimento y en las constantes de transferencia hacia y desde este compartimento, mientras que V₁ y V₃ son fijos. [[K3 s. 83]]</p>
  <p>En la comparación siguiente se usa el mismo objetivo numérico para un adulto medio. [[K3 s. 79–81]] En la clínica, el anestesiólogo elige el objetivo según el paciente, el modelo, el tiempo disponible para la inducción y las condiciones clínicas. [[K3 s. 81]]</p>
  <div class="cols">
    <div class="card"><h3>Marsh y Marsh modificado</h3><p>El modelo de Marsh se desarrolló principalmente para controlar la concentración plasmática. [[K3 s. 82]] Con un objetivo plasmático, cuando kₑ₀ es de 1,2 min⁻¹ en lugar de 0,26, el modelo predice un equilibrio más rápido. [[K3 s. 81]] El algoritmo no cambia la naturaleza del propofol; como ambos modelos dan el mismo perfil dosis-tiempo, esta diferencia no acelera la inducción real. [[K3 s. 79]]</p><p>En el modelo de Marsh modificado, un valor de kₑ₀ de 1,21 min⁻¹ facilita el control de la concentración en el sitio efector. [[K3 s. 82]] En este modo, un bolo inicial algo mayor puede acelerar la inducción, pero debido a la kₑ₀ relativamente grande el pico plasmático solo supera ligeramente el objetivo. [[K3 s. 80–81]]</p></div>
    <div class="card"><h3>Schnider y Eleveld</h3><p>El modelo de Schnider se diseñó específicamente para controlar la concentración en el sitio efector. [[K3 s. 82]] Un V₁ pequeño y la kₑ₀ de 0,45 min⁻¹ del ejemplo de la figura producen un pico plasmático alto con una dosis inicial similar a la de Marsh. [[K3 s. 81]] Un pico alto no indica que se administre una dosis mayor que en el modo de sitio efector del Marsh modificado. [[K3 s. 80–81]]</p><p>En el ejemplo de Eleveld, como la kₑ₀ es 0,146 min⁻¹, se necesita una dosis inicial grande. [[K3 s. 81]] Un V₁ de 6,28 L solo compensa en parte el pico plasmático alto. [[K3 s. 81]]</p></div>
  </div>
  <p><b>¿Pico o dosis?</b> Al comparar con el mismo objetivo numérico, la curva concentración-tiempo muestra el nivel alcanzado en el plasma y la curva dosis-tiempo, la cantidad que la bomba ha administrado hasta ese momento. [[K3 s. 80–84]] La pendiente pronunciada al inicio de la curva de dosis corresponde a la infusión rápida, y el tramo horizontal posterior, a la espera propia del objetivo en el sitio efector. [[K3 s. 84]]</p>
  <h3>¿Cómo se refleja la diferencia de volumen en la dosis administrada?</h3>
  <ul>
    <li><b>Modo de control de la bomba.</b> Si en Schnider solo V₁ fuera determinante, el bolo se mantendría igual para el mismo objetivo con distintos pesos y sería mucho menor que el de Marsh. [[K3 s. 83]] Si se introduce una concentración objetivo habitual del sitio efector en el modo plasmático de Schnider, la bomba administra una dosis insuficiente para una inducción fiable. [[K3 s. 83]]</li>
    <li><b>Inicio y mantenimiento.</b> El bolo de Schnider con objetivo en el sitio efector se acerca a la dosis de la fase inicial rápida de Marsh con objetivo plasmático (velocidad predeterminada de 1200 mL/h). [[K3 s. 83–84]] En un paciente típico de 70 kg, con el mismo objetivo, las velocidades de mantenimiento también son similares. [[K3 s. 84]]</li>
    <li><b>Al aumentar el peso.</b> La dosis inicial aumenta en ambos algoritmos, y el aumento es mayor en Marsh. [[K3 s. 83–84]] En el mantenimiento, como el aumento de velocidad de Marsh es más notable, las dosis acumuladas se van separando con el tiempo. [[K3 s. 83–84]]</li>
    <li><b>En la práctica.</b> Para compensar esta diferencia, con frecuencia se introduce un valor menor que el peso real. [[K3 s. 84]] Para determinar el valor adecuado se han propuesto escalas de peso o una fracción del exceso de peso, y en este caso resulta especialmente útil monitorizar la profundidad anestésica. [[K3 s. 84]]</li>
  </ul>
</section>

<section class="wrap blk ders-sec" id="a07b-idame">
  <h2>Elección del objetivo, de la inducción al mantenimiento</h2>
  <p>En la anestesia intravenosa total (TIVA), al objetivo alto que proporciona el bolo de inducción le sigue un objetivo más bajo que proporciona el mantenimiento. [[K3 s. 84]]</p>
  <div class="viz"><div class="viz-head"><h3>Pares de fármacos que dan el mismo efecto</h3></div><div data-viz="a07b_sinerji"></div><p class="viz-cap"></p><p class="viz-foot">Isobolograma esquemático/cualitativo. Los puntos de la curva representan el mismo efecto clínico. [[K3 s. 84–85]]</p></div>
  <p>Al leer el isobolograma, observe en los ejes los objetivos de los dos fármacos y, sobre la curva, el efecto que logran conjuntamente. [[K3 s. 84–85]] Desplazar el punto hacia el extremo de predominio de remifentanilo reduce la necesidad de propofol, y la sinergia máxima se sitúa en la zona que se curva hacia dentro. [[K3 s. 84–85]]</p>
  <p>También en la anestesia volátil se elige por lo general una concentración alta para la inducción y, a veces, se aumenta de forma gradual para habituar al paciente al olor. [[K3 s. 84]] Después se pasa al mantenimiento en torno a 1 CAM. [[K3 s. 84]] Desde hace décadas, la gran mayoría de las inducciones se realizan solo con fármacos intravenosos. [[K3 s. 84]]</p>
  <ul>
    <li><b>Inducción.</b> El modelo, los fármacos concomitantes, el paciente y la situación clínica determinan el objetivo inicial. [[K3 s. 84]] Como en la administración sin bomba, una dosis inicial grande acelera la inducción pero aumenta el riesgo de inestabilidad cardiovascular; con una dosis pequeña cabe esperar lo contrario. [[K3 s. 84]]</li>
    <li><b>Mantenimiento combinado.</b> Los objetivos típicos del libro son <b>2,5–4 mcg/mL</b> para propofol y <b>3–6 ng/mL</b> para remifentanilo. [[K3 s. 84]] Subir el objetivo de un agente y reducir el del otro puede dar el mismo efecto, pero un objetivo alto aumenta el riesgo de efectos adversos y disminuye la sinergia. [[K3 s. 84]]</li>
    <li><b>Elegir el equilibrio.</b> En la mayoría de los casos, un par cercano a la zona más cóncava del isobolograma puede reducir al mínimo el consumo de fármacos. [[K3 s. 85]] La elección depende de cuál de las necesidades, analgesia o hipnosis, predomina. [[K3 s. 85]] En una cirugía larga, por la semivida corta y poco variable del remifentanilo, puede preferirse mantener alto el objetivo de remifentanilo y bajo el de propofol. [[K3 s. 84–85]]</li>
  </ul>
  <p>Por las diferencias cinéticas entre pacientes, el nivel sanguíneo real puede desviarse del objetivo. [[K3 s. 85]] Los estudios sugieren que el nivel plasmático en pantalla suele permanecer dentro de un margen de desviación del 25% respecto a la concentración real. [[K3 s. 85]] Como el objetivo puede no ser adecuado para todas las fases de la cirugía, la infusión se modifica según el efecto clínico, como el ajuste del vaporizador. [[K3 s. 85]]</p>
</section>

<section class="wrap blk ders-sec" id="a07b-guvenlik">
  <h2>¿Cómo saber que el fármaco llega al paciente?</h2>
  <p>En la TIVA, la pantalla de la bomba no puede confirmar que llega suficiente fármaco al paciente. [[K3 s. 86]]</p>
  <div class="viz"><div class="viz-head"><h3>Si se interrumpe la administración del fármaco</h3></div><div data-viz="a07b_iletim"></div><p class="viz-cap"></p><p class="viz-foot">Esquemático/cualitativo. Compare cómo puede detectarse la interrupción de la administración en las dos vías. [[K3 s. 86]]</p></div>
  <p>En la anestesia volátil, si falla el circuito respiratorio, el análisis del gas espirado puede revelar que no se administra el agente. [[K3 s. 86]] Cuando se desconecta la línea de propofol no hay una medida similar: el nivel que muestra el modelo no garantiza que el fármaco haya pasado por la vía venosa. [[K3 s. 85–86]]</p>
  <div class="cols"><div class="card"><h3>Montaje y programación</h3><p>Las principales dificultades son disponer de la bomba TCI, de un equipo de administración adecuado y de un monitor de profundidad anestésica, y estandarizar el montaje. [[K3 s. 84]] En comparación con la anestesia inhalatoria, la TIVA requiere comprobaciones adicionales del equipo. [[K3 s. 86]] En la TIVA no existe un equivalente del sistema con llave que garantiza el llenado del vaporizador con el agente correcto. [[K3 s. 86]] La bomba puede programarse con un fármaco equivocado o con una concentración incorrecta del fármaco correcto. [[K3 s. 86]]</p></div>
  <div class="card"><h3>Monitorización y continuidad</h3><p>Se ha recomendado utilizar un monitor de profundidad anestésica cuando se administra TIVA junto con un relajante muscular. [[K3 s. 86]] Usar el mismo agente en la inducción y en el mantenimiento evita el intervalo sin efecto anestésico que se produce cuando termina el efecto del primer agente y aún no ha comenzado el del segundo. [[K3 s. 86]] Esta ventaja es común al propofol y al agente volátil, y además la TIVA puede mantenerse con independencia de la ventilación. [[K3 s. 86]]</p></div></div>
</section>

<section class="wrap blk ders-sec" id="a07b-sure">
  <h2>Primera semivida y despertar al detener la infusión</h2>
  <p>El tiempo que tarda el nivel en reducirse a la mitad al interrumpir una infusión que mantenía un nivel plasmático constante es la semivida sensible al contexto. [[K3 s. 86]]</p>
  <div class="viz"><div class="viz-head"><h3>Dos tiempos distintos en una curva de descenso</h3></div><div data-viz="a07b_yarilanma"></div><p class="viz-cap"></p><p class="viz-foot">Esquemático/cualitativo. La curva continua muestra las semividas sucesivas y la discontinua, el descenso esperable si la primera semivida se mantuviera constante. [[K3 s. 87–88]]</p></div>
  <p>Aquí, el contexto es la duración de la infusión. [[K3 s. 86]] La semivida de eliminación terminal, de uso frecuente, tiene un valor limitado para comparar la duración de los efectos clínicos. [[K3 s. 86]] La semivida sensible al contexto más larga se da en el estado estacionario: no hay paso neto entre compartimentos y la velocidad de entrada es igual a la de eliminación. [[K3 s. 86]]</p>
  <p>En los dos primeros pasos de la figura, avance sobre la misma curva de descenso. [[K3 s. 87–88]] El inicio del primer paso es el momento en que se detiene la bomba, y el del segundo, el momento en que la concentración se reduce por primera vez a la mitad. [[K3 s. 86–88]] En cada intervalo, el nivel se reduce a la mitad respecto a su propio inicio, pero los tiempos que se leen en el eje horizontal son distintos. [[K3 s. 87–88]]</p>
  <p>Cuanto mayor es la relación entre el aclaramiento de distribución y el de eliminación, más se amplía en general la variación de la semivida sensible al contexto según la duración de la infusión. [[K3 s. 86]]</p>
  <div class="tbl-wrap"><table class="tbl a07b-table"><thead><tr><th>Fármaco</th><th>Efecto de la duración de la infusión</th><th>Semivida sensible al contexto más larga posible en el modelo</th></tr></thead><tbody>
    <tr><th>Fentanilo</th><td>Se redistribuye mucho más rápido que el propofol. [[K3 s. 86]] Como su aclaramiento de eliminación es aproximadamente una quinta parte del de distribución, la semivida sensible al contexto aumenta rápidamente al prolongarse la infusión. [[K3 s. 86]]</td><td>300 min [[K3 s. 87]]</td></tr>
    <tr><th>Propofol</th><td>El aclaramiento de eliminación es próximo al aclaramiento de distribución hacia el segundo compartimento. [[K3 s. 86]] En el descenso rápido del nivel plasmático, la contribución de la eliminación es grande y la de la distribución, menor. [[K3 s. 86]]</td><td>Unos 25 min [[K3 s. 87–88]]</td></tr>
    <tr><th>Remifentanilo</th><td>La relación entre los aclaramientos de distribución y de eliminación es menor que uno. [[K3 s. 87]] La eliminación siempre predomina, por lo que la semivida sensible al contexto cambia muy poco. [[K3 s. 87]]</td><td>8 min [[K3 s. 87]]</td></tr>
  </tbody></table></div>
  <p><b>¿Por qué no podemos contar otra semivida sensible al contexto?</b> Tras la distribución inicial cobran peso fases más lentas de redistribución y metabolismo. [[K3 s. 87]] A diferencia de una semivida constante, la siguiente semivida varía y probablemente sea mucho más larga. [[K3 s. 87]]</p>
  <p><b>¿Qué representa el tiempo de descenso que indica la bomba?</b> Algunas bombas estiman el tiempo necesario para que el nivel plasmático descienda hasta el valor inferior en el que se prevé el despertar. [[K3 s. 85]] En el propofol, este valor suele fijarse en 1,2 µg/mL. [[K3 s. 85]] Los hipnóticos o analgésicos concomitantes, en especial los opioides, pueden retrasar el despertar real. [[K3 s. 85]]</p>
  <p>En una intervención prolongada con estímulos intensos, tras una infusión de propofol a velocidad alta, el nivel necesario para despertar puede ser mucho menor que la mitad de la última concentración. [[K3 s. 88]] Por ello, aunque el propofol se use solo, el despertar puede tardar mucho más que la semivida sensible al contexto, y la bomba muestra el tiempo de descenso. [[K3 s. 88]]</p>
</section>

<section class="wrap blk ders-sec" id="a07b-p1">
  <h2>Part I · Verdadero-falso múltiple</h2><p>Evalúe cada enunciado por separado y compare su razonamiento con la explicación.</p>
  <div class="viz"><div data-viz="mtf" data-q="far07b-1"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="far07b-2"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="far07b-3"></div></div>
</section>
<section class="wrap blk ders-sec" id="a07b-p2">
  <h2>Part II · SOE 2 (farmacología)</h2>
  <div class="card soe-soru"><span class="tag basic">Pregunta inicial</span><p><b>En una inducción con propofol y objetivo en el sitio efector, ¿por qué se detiene la bomba? Al final de una cirugía larga, ¿cómo interpreta el tiempo de descenso que indica la bomba y el despertar del paciente?</b></p></div>
  <h3>Esquema de respuesta</h3><ol class="iskelet">
    <li>La bomba calcula la infusión a velocidad variable a partir del modelo, la concentración del fármaco y el tipo de jeringa. [[K3 s. 79]]</li>
    <li>Tras el bolo, la concentración plasmática supera el objetivo y el nivel en el sitio efector asciende con retraso. [[K3 s. 80–81]] La bomba se detiene y, cuando los dos niveles coinciden en el objetivo, pasa al mantenimiento. [[K3 s. 80]]</li>
    <li>En la semivida sensible al contexto, el contexto es la duración de la infusión. Esta semivida solo describe la primera reducción de la concentración a la mitad. [[K3 s. 86–87]]</li>
    <li>La semivida siguiente la determinan fases más lentas; por ello no se puede predecir el descenso posterior duplicando el tiempo. [[K3 s. 87]]</li>
    <li>El nivel necesario para despertar puede ser mucho menor que la mitad del nivel al final de la infusión. [[K3 s. 88]] La bomba estima el tiempo que se tarda en alcanzar el nivel inferior seleccionado, y los opioides concomitantes pueden retrasar el despertar. [[K3 s. 85]]</li>
  </ol>
  <div class="cols"><div class="note"><b>Dibuje.</b> En el eje del tiempo, haga que las curvas del plasma y del sitio efector se encuentren en el objetivo y marque la pausa de la bomba. [[K3 s. 80]] En una curva de descenso aparte, señale cuándo la concentración se reduce por primera vez a la mitad y cuándo alcanza el nivel inferior de despertar. [[K3 s. 86–88]]</div>
  <div class="note plain"><b>Posibles preguntas adicionales.</b> ¿Por qué un pico alto en Schnider no implica un bolo grande? [[K3 s. 80–81]] ¿Por qué difiere el efecto de la duración de la infusión en el fentanilo y en el remifentanilo? [[K3 s. 86–87]]</div></div>
</section>
<section class="wrap blk ders-sec" id="a07b-ozet">
  <h2>Resumen</h2><ul class="ozet">
    <li>Si se fija el objetivo en el sitio efector, tras el primer bolo la bomba espera hasta que ambos niveles coincidan en el objetivo. [[K3 s. 80]]</li>
    <li>En Marsh, V₁ aumenta con el peso; en Schnider es fijo. [[K3 s. 82–83]]</li>
    <li>El equilibrio entre los objetivos de propofol y remifentanilo varía según la necesidad de hipnosis y analgesia. [[K3 s. 84–85]]</li>
    <li>La bomba de TIVA no monitoriza directamente el fármaco que llega al paciente. [[K3 s. 86]]</li>
    <li>La primera semivida, la semivida siguiente y el despertar son momentos distintos. [[K3 s. 85–88]]</li>
  </ul>
  <div data-viz="tamam" data-modul="farmakoloji" data-bolum="07b"></div>
  <nav class="ders-gec" aria-label="Entre lecciones"><a href="#/dersler/farmakoloji/07a">← 07a · Propofol, remifentanilo y TIVA manual</a><a href="#/dersler/farmakoloji/08a">Siguiente: 08a · Estructuras químicas y clases de fármacos →</a></nav>
</section>`,
};
