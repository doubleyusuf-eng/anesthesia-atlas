VERI.sorular = VERI.sorular || {};
VERI.sorular['fk25-1'] = {
  no: 1, kok: 'Campo principal y resonancia', kagit: 'Paper A · Física', kaynak: '[[K6 s. 402–406]]',
  onermeler: [
    { t: 'La RM utiliza radiación ionizante para excitar el núcleo.', d: false, n: 'Falso. El núcleo absorbe energía de la onda de radio. [[K6 s. 402]]' },
    { t: 'En una bobina superconductora la corriente puede circular sin perder energía en forma de calor por efecto Joule.', d: true, n: 'Verdadero. A temperatura muy baja desaparece la resistencia eléctrica de la bobina. [[K6 s. 403]]' },
    { t: 'Al aplicar un campo externo, todos los dipolos de hidrógeno se alinean en sentido paralelo.', d: false, n: 'Falso. También existen dipolos antiparalelos; los paralelos son algo más numerosos. [[K6 s. 404]]' },
    { t: 'La frecuencia de Larmor del hidrógeno aumenta al intensificarse el campo principal.', d: true, n: 'Verdadero. La frecuencia de precesión es directamente proporcional al campo aplicado. [[K6 s. 404]]' },
    { t: 'Para transferir eficazmente la energía de RF se puede elegir libremente la frecuencia.', d: false, n: 'Falso. Para una transferencia de energía eficaz, la frecuencia de excitación debe ser cercana a la frecuencia de Larmor. [[K6 s. 404]]' }
  ]
};
VERI.sorular['fk25-2'] = {
  no: 2, kok: 'De la señal de RF al contraste tisular', kagit: 'Paper A · Física', kaynak: '[[K6 s. 406–408]]',
  onermeler: [
    { t: 'La bobina emisora puede funcionar como receptora tras interrumpirse el pulso de RF.', d: true, n: 'Verdadero. La bobina conectada al ordenador detecta de forma pasiva los débiles pulsos electromagnéticos. [[K6 s. 406]]' },
    { t: 'Las bobinas de gradiente mantienen constante la frecuencia de Larmor en todo el corte.', d: false, n: 'Falso. El gradiente modifica el campo local y, por tanto, la frecuencia según la posición. [[K6 s. 407]]' },
    { t: 'El T1 describe la recuperación de la magnetización paralela al campo principal.', d: true, n: 'Verdadero. La componente longitudinal se restablece en la dirección del campo principal. [[K6 s. 407]]' },
    { t: 'La imagen ponderada en T2 resulta útil para distinguir una lesión con edema.', d: true, n: 'Verdadero. Los tejidos con alto contenido de agua aparecen brillantes con esta ponderación. [[K6 s. 407]]' },
    { t: 'El efecto principal de los quelatos de gadolinio es prolongar el tiempo T1 de los protones cercanos.', d: false, n: 'Falso. El gadolinio acorta el tiempo T1 de los protones cercanos. [[K6 s. 408]]' }
  ]
};
VERI.sorular['fk25-3'] = {
  no: 3, kok: 'Seguridad en la sala del escáner', kagit: 'Paper A · Física', kaynak: '[[K6 s. 408–410]]',
  onermeler: [
    { t: 'Un conductor no ferromagnético, al no ser atraído por el campo magnético, no conlleva riesgo de quemadura durante la exploración.', d: false, n: 'Falso. La corriente inducida por el campo variable puede generar calor por resistencia. [[K6 s. 408]]' },
    { t: 'Separar con una almohadilla de espuma las extremidades en contacto es una medida frente al riesgo de quemadura.', d: true, n: 'Verdadero. El contacto entre tejidos conductores puede cerrar el circuito eléctrico. [[K6 s. 408]]' },
    { t: 'Los datos de las tarjetas con código magnético pueden borrarse en un campo intenso.', d: true, n: 'Verdadero. Los registros magnéticos de las tarjetas de crédito y de identificación pueden dañarse. [[K6 s. 408]]' },
    { t: 'Si se obstruye el tubo de evacuación de gases durante el quench, hay riesgo de asfixia en la sala.', d: true, n: 'Verdadero. El vapor liberado con rapidez puede desplazar el aire de la sala. [[K6 s. 410]]' },
    { t: 'Por el ruido del equipo es importante ver directamente la pantalla del monitor.', d: true, n: 'Verdadero. Durante la exploración resulta difícil oír las alarmas sonoras. [[K6 s. 410]]' }
  ]
};

SAYFALAR['dersler/fizik/25'] = {
  grup: 'dersler', eyebrow: 'Física · Capítulo 25', baslik: 'Resonancia magnética',
  lede: 'La resonancia magnética (RM) excita con ondas de radio los núcleos situados en un campo intenso y construye la imagen de las estructuras internas a partir de las débiles señales que devuelve el tejido. [[K6 s. 402]]',
  html: `
<nav class="wrap ders-nav" aria-label="En esta lección">
  <button data-scroll="fk25-miknatis">Escáner</button><button data-scroll="fk25-spin">Espín y precesión</button><button data-scroll="fk25-rf">Pulso de RF</button><button data-scroll="fk25-konum">Posición</button><button data-scroll="fk25-kontrast">Contraste tisular</button><button data-scroll="fk25-guvenlik">Seguridad del campo</button><button data-scroll="fk25-hasta">Quench y paciente</button><button data-scroll="fk25-p1">Part I</button><button data-scroll="fk25-p2">Part II</button><button data-scroll="fk25-ozet">Resumen</button>
</nav>

<section class="wrap blk ders-sec" id="fk25-miknatis">
<h2>¿Por qué hay una bobina superconductora en el centro del escáner?</h2>
<p class="intro">Para obtener una imagen detallada, el campo que el imán genera en el tejido debe ser a la vez intenso y extremadamente homogéneo. [[K6 s. 403]]</p>
<div class="viz"><div class="viz-head"><h3>Examine un corte del escáner</h3></div><div data-viz="fk25_tarayici"></div><p class="viz-cap" aria-live="polite"></p></div>
<p><b>La resonancia magnética nuclear (RMN)</b> es la absorción de ondas de radio de frecuencias determinadas por núcleos situados en un campo intenso y la emisión de ondas electromagnéticas cuando se apaga el emisor. [[K6 s. 402]] El nombre original de la técnica, RMN, se modificó porque el público podría asociar la palabra «nuclear» con la radiactividad. [[K6 s. 402]] A diferencia de los rayos X y de la tomografía computarizada (TC), la RM no utiliza radiación ionizante. [[K6 s. 402]]</p>
<div class="fk25-kartlar">
<div class="card"><h3>Resistencia eléctrica</h3><p>Algunos metales y cerámicas pierden su resistencia eléctrica al enfriarse a temperaturas muy bajas, y los electrones se mueven sin obstáculos. [[K6 s. 402–403]] Esta propiedad, llamada superconductividad, permite transportar corrientes enormes sin pérdida de energía en forma de calor por resistencia. [[K6 s. 403]]</p></div>
<div class="card"><h3>Refrigeración y corriente persistente</h3><p>El arrollamiento de hilo del electroimán, fabricado con un material como una aleación de niobio y titanio, se mantiene sumergido en helio líquido. [[K6 s. 403]] Si la bobina se mantiene por debajo de −250 °C (23 K), una corriente aplicada una sola vez puede seguir circulando sin consumir energía. [[K6 s. 403]]</p></div>
<div class="card"><h3>Magnitud del campo</h3><p>La unidad de densidad de flujo magnético es el tesla (T), y 1 T = 10 000 gauss. [[K6 s. 403]] El valor típico es de 1,5–3 T, y algunos escáneres llegan a 7 T. [[K6 s. 403]] A modo de comparación, el libro da para el campo terrestre 0,000006 T. [[K6 s. 403]]</p></div>
</div>
<div class="note"><b>Convierta la unidad del campo.</b> Para expresar el campo del mismo escáner en tesla y en gauss, utilice la equivalencia que da el libro: 1 T = 10 000 gauss. [[K6 s. 403]] Por ejemplo, para 1,5 T se obtiene 1,5 × 10 000 = 15 000 gauss. [[K6 s. 403]] Solo cambia la unidad; el campo generado por la bobina es el mismo. [[K6 s. 403]]</div>
<h3>Distinga el campo principal del pulso de RF</h3>
<p>La función de la gran bobina que se ve en el corte es crear, en la zona de exploración, el campo en el que se alinearán los núcleos. [[K6 s. 403–405]] Cuando queremos que un núcleo absorba energía, aplicamos desde otra bobina energía electromagnética de frecuencia adecuada y breve duración. [[K6 s. 404]] La energía que se mide para la imagen es la cantidad muy pequeña que devuelven los núcleos cuando este pulso se interrumpe. [[K6 s. 402]] [[K6 s. 406]]</p>
<p>La intensidad del campo y su homogeneidad son dos propiedades distintas. [[K6 s. 403]] La intensidad puede ser tan grande como para proyectar al aire un soporte metálico de suero que esté libre. [[K6 s. 403]] La homogeneidad, en cambio, es necesaria para la imagen de alta resolución; para localizar la señal se añade además a este campo un gradiente controlado. [[K6 s. 403]] [[K6 s. 407]]</p>
</section>

<section class="wrap blk ders-sec" id="fk25-spin">
<h2>¿A qué frecuencia responde el hidrógeno?</h2>
<p class="intro">A medida que el campo magnético principal se intensifica, la precesión del protón se acelera y aumenta la radiofrecuencia necesaria para excitarlo. [[K6 s. 404]]</p>
<div class="viz"><div class="viz-head"><h3>Cambie el campo y lea la frecuencia de Larmor</h3></div><div data-viz="fk25_larmor"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">La recta se traza por proporcionalidad directa entre la frecuencia y la intensidad del campo, tomando como referencia que a 0,5 T la frecuencia es de 21,3 MHz. [[K6 s. 404]]</p></div>
<p><b>Origen del espín.</b> En el centro del átomo, considerado en otro tiempo indivisible, hay un pequeño núcleo rodeado de electrones. [[K6 s. 403]] Los protones y neutrones que forman el núcleo se denominan nucleones, y ambos están formados por quarks. [[K6 s. 403]] El espín es una propiedad de determinadas partículas subatómicas y núcleos, y aparece en los núcleos con un número impar de protones o de neutrones. [[K6 s. 403]]</p>
<p><b>¿Por qué el hidrógeno?</b> El núcleo de hidrógeno es un único protón con carga positiva, y esta carga con espín forma un pequeño dipolo magnético. [[K6 s. 403]] Como la mayor parte del cuerpo es agua (H₂O), el hidrógeno es el elemento más abundante en número de átomos. [[K6 s. 404]] Por ello puede obtenerse señal de los numerosos núcleos de hidrógeno magnéticamente activos del tejido. [[K6 s. 404–406]]</p>
<p><b>Piense en la precesión.</b> Igual que el eje de una peonza inclinada que gira describe un cono, el eje del protón gira alrededor de la dirección del campo aplicado. [[K6 s. 404]] La frecuencia de este movimiento se denomina frecuencia de Larmor. [[K6 s. 404]] En la relación <i>f</i> ∝ <i>B</i>, <i>f</i> es la frecuencia de precesión del hidrógeno (MHz) y <i>B</i> la densidad de flujo magnético (T). [[K6 s. 404]] En el ejemplo clínico del libro, el intervalo de 0,5–3 T corresponde a aproximadamente 21,3–128 MHz. [[K6 s. 404]]</p>
<div class="viz"><div class="viz-head"><h3>En la analogía de la peonza, ¿qué eje gira?</h3></div><div data-viz="fk25_presesyon"></div><p class="viz-cap" aria-live="polite"></p></div>
<p>Observe primero la flecha fija que representa el campo principal y después el extremo de la flecha inclinada. El movimiento que se observa mientras el eje del protón en rotación gira alrededor del campo es la precesión. [[K6 s. 404]] La frecuencia que se lee en el gráfico indica cuántas veces se repite este giro por unidad de tiempo. [[K6 s. 404]]</p>
<div class="note"><b>Lea el gráfico.</b> Lleve el deslizador de 0,5 T a 1,5 T. Cuando el campo se triplica, la frecuencia calculada pasa de 21,3 MHz a aproximadamente 63,9 MHz. [[K6 s. 404]] No cabe esperar que un pulso de radio de la misma frecuencia provoque resonancia en ambos campos; se elige una frecuencia de emisión próxima a la frecuencia de precesión del hidrógeno en ese campo. [[K6 s. 404]]</div>
</section>

<section class="wrap blk ders-sec" id="fk25-rf">
<h2>¿Cómo se convierte un protón en fuente de señal?</h2>
<p class="intro">El campo principal alinea los dipolos, mientras que el pulso de radiofrecuencia (RF) aplicado desde una segunda bobina modifica el estado de energía de una parte de los protones. [[K6 s. 404]]</p>
<div class="viz"><div class="viz-head"><h3>Siga al protón seleccionado en una exploración de rodilla</h3></div><div data-viz="fk25_dipol"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Las flechas indican la dirección del dipolo; el número de flechas del ejemplo no representa la proporción de protones del tejido. [[K6 s. 404–406]]</p></div>
<div class="viz"><div class="viz-head"><h3>Precesión y pulso de RF dentro del imán</h3></div><div data-viz="fk25_mr3b"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Arrastre la escena para girarla. La flecha a lo largo del túnel indica el campo B₀. La flecha inclinada es el dipolo protónico ampliado. Durante el pulso también se ve el campo de RF perpendicular a B₀. [[K6 s. 403–406]]</p></div>
<ol class="iskelet"><li><b>Alineación.</b> Los dipolos, orientados al azar en ausencia de campo, se alinean en sentido paralelo o antiparalelo al aplicar el campo. [[K6 s. 403–405]] Persiste una pequeña pero constante superioridad numérica de los paralelos, que están en la dirección de baja energía. [[K6 s. 404–406]]</li>
<li><b>Excitación.</b> La componente magnética del pulso de RF es perpendicular al campo principal. [[K6 s. 404]] [[K6 s. 407]] Si la frecuencia es cercana a la de Larmor, algunos de los protones paralelos absorben energía y pasan al estado antiparalelo de alta energía. [[K6 s. 404]] A frecuencias alejadas de la resonancia, la transferencia de energía es ineficaz. [[K6 s. 404]]</li>
<li><b>Retorno.</b> Al interrumpirse el pulso, los protones excitados vuelven al estado paralelo de baja energía y devuelven la diferencia de energía entre ambos estados en forma de fotones de RF. [[K6 s. 406]] Como la energía se conserva, la frecuencia del fotón emitido es la frecuencia de Larmor local vigente cuando se absorbió la energía. [[K6 s. 407]]</li></ol>
<p><b>Del emisor al receptor.</b> Esta vez la bobina de RF funciona como un detector pasivo muy sensible conectado a un ordenador. [[K6 s. 406]] Incluso el cambio de una fracción muy pequeña de los núcleos de hidrógeno puede medirse en forma de pulsos electromagnéticos y convertirse en imagen. [[K6 s. 406]] La señal refleja la distribución del agua, de la grasa y de otros compuestos que contienen hidrógeno. [[K6 s. 406–407]]</p>
<p><b>Lea el ejemplo de la rodilla.</b> Al comparar los dos primeros pasos, fíjese en la dirección de cada flecha. Antes de aplicar el campo, el tejido ya contiene hidrógeno; el escáner orienta los dipolos de estos núcleos. [[K6 s. 404–405]] Cuando se activa la RF, el protón señalado recibe energía, y cuando se desactiva, la transición en sentido inverso produce una señal detectable. [[K6 s. 404–406]] La información que utiliza el ordenador es la medición, en la bobina receptora, de esta débil respuesta del tejido. [[K6 s. 402]] [[K6 s. 406]]</p>
</section>

<section class="wrap blk ders-sec" id="fk25-konum">
<h2>¿Cómo distingue el receptor de dónde procede la señal?</h2>
<p class="intro">La corriente que pasa por las bobinas de gradiente añade al campo principal homogéneo un campo que varía según la posición. [[K6 s. 407]]</p>
<div class="viz"><div class="viz-head"><h3>Compare tres posiciones en el mismo corte</h3></div><div data-viz="fk25_konum"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Las ondas muestran la frecuencia relativa en el mismo intervalo de tiempo; el número de ciclos es esquemático. [[K6 s. 407]]</p></div>
<p>Cuanto más intenso es el campo en el lugar donde se encuentra un protón, mayor es la frecuencia del fotón que emite. [[K6 s. 407]] Conocido el gradiente, el ordenador puede determinar matemáticamente, a partir de la señal detectada, la posición de la que proceden los fotones. [[K6 s. 407]] Así la respuesta del núcleo se asocia a su lugar en el espacio. [[K6 s. 407]]</p>
<p><b>Del corte al volumen.</b> Mientras se explora al paciente en posiciones sucesivas, el pulso de RF se activa y se desactiva repetidamente. [[K6 s. 407]] En cada posición se aplica el gradiente en dos dimensiones, y las mediciones de RF obtenidas de cada punto del corte forman la imagen de la sección transversal. [[K6 s. 407]] Combinando los cortes bidimensionales puede obtenerse una vista tridimensional de alta resolución de las estructuras internas. [[K6 s. 407]]</p>
<div class="note"><b>Lea las ondas de la figura.</b> Con el gradiente desactivado, los núcleos del mismo tipo ven el mismo campo y la frecuencia por sí sola no distingue el protón de la derecha del de la izquierda. [[K6 s. 404]] [[K6 s. 407]] Active el gradiente y compare las ondas en el mismo intervalo de tiempo. La señal que oscila con más frecuencia procede de la posición donde el campo es más intenso. [[K6 s. 407]] La combinación de cortes sucesivos extiende esta información de posición más allá de un solo plano. [[K6 s. 407]]</div>
<p><b>Razone desde el receptor hacia atrás.</b> La energía del fotón que llega a la bobina receptora viene determinada por la energía que el protón absorbió durante la excitación. [[K6 s. 407]] La frecuencia correspondiente a esta energía depende de la intensidad del campo local, y el campo local depende de la posición por el gradiente aplicado. [[K6 s. 407]] El ordenador utiliza esta relación en sentido inverso para situar en la imagen una señal medida. [[K6 s. 407]]</p>
</section>

<section class="wrap blk ders-sec" id="fk25-kontrast">
<h2>¿Por qué dos tejidos tienen distinto brillo?</h2>
<p class="intro">Los tejidos difieren en su densidad de hidrógeno y en el tiempo que tardan sus protones excitados en volver al equilibrio. [[K6 s. 406–407]] Estas diferencias permiten distinguir tejidos blandos como el cerebro, las vísceras, el músculo y los tumores. [[K6 s. 402]] [[K6 s. 407]]</p>
<div class="viz"><div class="viz-head"><h3>Observe ambas componentes al cesar el pulso de RF</h3></div><div data-viz="fk25_gevseme"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Las curvas son esquemáticas. El tiempo y la magnetización se muestran en escala relativa. [[K6 s. 407]]</p></div>
<div class="fk25-kartlar"><div class="card"><h3>T1 · Relajación longitudinal</h3><p>Al interrumpirse el pulso de RF, la componente de la magnetización paralela al campo principal se restablece. [[K6 s. 407]] La duración de esta recuperación informa sobre la composición del tejido. [[K6 s. 407]]</p></div>
<div class="card"><h3>T2 · Relajación transversal</h3><p>La disminución de la componente perpendicular al campo principal puede medirse con independencia de la recuperación longitudinal. [[K6 s. 407]] En el ejemplo del libro, en la imagen ponderada en T2 el tejido con alto contenido de agua es más brillante que el tejido que contiene grasa, por lo que las lesiones con edema destacan. [[K6 s. 407]]</p></div></div>
<h3>¿Cómo afecta el medio de contraste a los protones cercanos?</h3>
<p>La mayoría de los medios de contraste de RM acortan el tiempo T1 de los protones circundantes. [[K6 s. 408]] La vibración térmica de los iones metálicos fuertemente paramagnéticos genera campos electromagnéticos locales que oscilan a la frecuencia de resonancia adecuada. [[K6 s. 408]] Así los protones vuelven más rápido al estado paralelo. [[K6 s. 408]]</p>
<ul><li><b>Elección del medio.</b> En la RM se emplean quelatos de gadolinio, y en la TC y otras técnicas de rayos X, medios de contraste derivados del yodo. [[K6 s. 408]] Los siete electrones desapareados del gadolinio explican su intenso paramagnetismo y su marcado efecto de campo local. [[K6 s. 408]]</li>
<li><b>Administración.</b> El contraste oral es adecuado para el tubo digestivo, y la inyección intravascular para la mayoría de las demás exploraciones. [[K6 s. 408]] El gadolinio se emplea con frecuencia para realzar los tumores y en la angiografía por RM. [[K6 s. 408]]</li></ul>
<p><b>Radio de acción del contraste.</b> Los electrones desapareados del ion gadolinio hacen que genere un campo magnético intenso en el lugar donde se encuentra. [[K6 s. 408]] El movimiento térmico del ion hace variable este campo local y, si las oscilaciones tienen la energía adecuada, los núcleos de hidrógeno vecinos pasan más deprisa al estado paralelo. [[K6 s. 408]] Por ello el acortamiento del T1 se define sobre todo para los protones cercanos al medio de contraste. [[K6 s. 408]]</p>
<p><b>Distinga tres preguntas.</b> La densidad de hidrógeno expresa cuánto hidrógeno capaz de dar señal hay por unidad de volumen de tejido. [[K6 s. 406–407]] La relajación expresa cómo vuelve la magnetización al equilibrio tras interrumpirse la RF, y lleva un tiempo distinto en tejidos distintos. [[K6 s. 407]] La información de frecuencia que aporta el gradiente determina, en cambio, en qué posición se sitúa la señal recibida. [[K6 s. 407]]</p>
<p>En el ejemplo del edema, el brillo del corte ponderado en T2 ayuda a distinguir la zona lesionada con exceso de agua. [[K6 s. 407]] En el ejemplo del gadolinio, la sustancia administrada desde el exterior acelera la recuperación longitudinal de los protones cercanos y, por tanto, el contraste de la imagen cambia localmente. [[K6 s. 408]]</p>
</section>

<section class="wrap blk ders-sec" id="fk25-guvenlik">
<h2>¿Qué riesgos hay en la sala del escáner para los objetos, el paciente y el personal?</h2>
<p class="intro">El campo principal intenso puede proyectar un objeto ferromagnético libre, y el campo variable puede inducir corriente en un conductor y causar calentamiento o estimulación nerviosa. [[K6 s. 408–409]]</p>
<ul><li><b>Proyección.</b> El campo principal puede acelerar un objeto ferromagnético libre y provocar un impacto o un atrapamiento. [[K6 s. 403]] [[K6 s. 408]]</li>
<li><b>Quemadura.</b> Incluso en un metal que el campo no atrae, al activar y desactivar el campo se induce una corriente y el calor generado por efecto Joule puede causar una quemadura. Se coloca una almohadilla de espuma entre las extremidades en contacto. [[K6 s. 408]]</li>
<li><b>Estimulación.</b> Si la velocidad de cambio supera 20 T·s⁻¹, se generan corrientes de Foucault y el paciente puede notar durante la exploración una leve estimulación de los nervios periféricos. [[K6 s. 409]]</li></ul>
<div class="viz"><div class="viz-head"><h3>Siga el movimiento del soporte de suero libre</h3></div><div data-viz="fk25_risk"></div><p class="viz-cap" aria-live="polite"></p></div>
<div class="fk25-kartlar">
<div class="card"><h3>Entrada a la sala y apantallamiento</h3><p>Se restringe la entrada a la sala de exploración y no se introducen objetos que contengan hierro. [[K6 s. 408]] La sala está apantallada porque la interferencia electromagnética externa, en especial las ondas de radio, puede afectar a las sensibles bobinas receptoras. [[K6 s. 408]] La guía de ondas, un tubo de cobre, permite el paso del cable de monitorización a la sala de control. [[K6 s. 408]] Se necesita una vía de evacuación independiente para el vapor del refrigerante. [[K6 s. 408]]</p></div>
<div class="card"><h3>Metal y contacto</h3><p>Un objeto ferromagnético libre puede golpear al paciente, al personal o al equipo. [[K6 s. 408]] El aluminio puede entrar en el escáner, y el titanio, que no es ferromagnético, es adecuado para implantes e instrumental quirúrgico en procedimientos guiados por RM. [[K6 s. 408–409]] Incluso en un metal que el campo no atrae, al activar y desactivar el campo se induce una corriente que puede generar calor por efecto Joule y causar quemaduras. [[K6 s. 408]] Como el tejido también es conductor, las extremidades en contacto se separan con una almohadilla de espuma. [[K6 s. 408]]</p></div>
<div class="card"><h3>Implantes y dispositivos electrónicos</h3><p>Los marcapasos y los cardioversores implantados pueden contraindicar la exploración por el campo intenso. [[K6 s. 408]] En los dispositivos electrónicos, incluidas las sondas de espectroscopia en el infrarrojo cercano (NIRS) y de pulsioximetría, se busca la marca de idoneidad para RM. [[K6 s. 408]] Debe disponerse de equipo especial fabricado con piezas no ferromagnéticas y claramente etiquetado. [[K6 s. 408]] El campo intenso puede borrar los datos de los registros con código magnético, como las tarjetas de crédito y de identificación. [[K6 s. 408]]</p></div>
</div>
<h3>Compare tres objetos que entrarán en la sala</h3>
<ul><li><b>Soporte de suero.</b> Si un soporte ferromagnético está libre, el campo principal puede acelerarlo. [[K6 s. 403]] [[K6 s. 408]] Aquí no solo hay que proteger el propio escáner: el paciente o el trabajador que se encuentre en la trayectoria del soporte también puede resultar herido. [[K6 s. 408]]</li>
<li><b>Sonda de pulsioximetría.</b> En cuanto a la sonda, la cuestión no es solo si el material es atraído por el imán; el equipo electrónico debe estar etiquetado para utilizarse en este entorno. [[K6 s. 408]] Una valoración similar es válida para la sonda de NIRS. [[K6 s. 408]]</li>
<li><b>Marcapasos.</b> Como un dispositivo implantado entrará en el campo con el paciente, la cuestión de su idoneidad debe resolverse para ese dispositivo antes de la exploración. [[K6 s. 408–409]] El libro cita el marcapasos y el cardioversor implantado como ejemplos de dispositivos que pueden contraindicar la exploración. [[K6 s. 408]]</li></ul>
<h3>Clasificación de dispositivos según el libro</h3>
<p>La Tabla 25.1 del libro ofrece las cuatro definiciones siguientes para los dispositivos médicos, incluidos los implantados. [[K6 s. 409]]</p>
<div class="tbl-wrap"><table class="tbl fk25-tablo"><thead><tr><th>Término del libro</th><th>Significado en la tabla</th></tr></thead><tbody>
<tr><th>MR-compatible</th><td>Puede funcionar dentro del escáner. [[K6 s. 409]]</td></tr>
<tr><th>MR-safe</th><td>Puede entrar en el escáner, pero quizá no funcione dentro. [[K6 s. 409]]</td></tr>
<tr><th>MR-conditional</th><td>Debe consultarse si puede entrar en el escáner. [[K6 s. 409]]</td></tr>
<tr><th>MR-unsafe</th><td>No debe entrar en el escáner. [[K6 s. 409]]</td></tr>
</tbody></table></div>
<p>El libro señala que, en los sistemas que pasan de aproximadamente 1,5 T a 7 T, parte del equipo antes considerado MR-safe puede tener que reclasificarse para un campo más intenso. [[K6 s. 409]] Piense en la distinción de la tabla entre «puede entrar» y «puede funcionar» a propósito del monitor. Que un monitor pueda introducirse en la sala y que pueda seguir midiendo dentro del escáner son, en la tabla del libro, dos preguntas distintas. [[K6 s. 409]] La marca visible en el equipo que se utilizará en el entorno transmite al personal la valoración correspondiente a ese dispositivo. [[K6 s. 408–409]]</p>
<aside class="note plain"><b>Nota del Atlas.</b> El libro considera «MR-compatible» una categoría aparte y dice que para «MR-conditional» debe consultarse. [[K6 s. 409]] Las etiquetas actuales son MR Safe, MR Conditional y MR Unsafe; un dispositivo condicional solo es seguro en las condiciones de exploración que indica el fabricante. [[K6 s. 409]]</aside>
<h3>Campo estático y campo variable en el tejido humano</h3>
<p>La energía de las ondas electromagnéticas de la RM no alcanza el nivel necesario para modificar la estructura molecular, por lo que la exploración no ioniza el tejido. [[K6 s. 409]] Existen directrices que establecen los límites para la exposición intermitente de pacientes y trabajadores y para la exposición de fondo. [[K6 s. 409]] El libro indica que en <b>campo estático</b> de hasta 10 T no se conoce ni se espera ningún efecto nocivo en el ser humano. [[K6 s. 409]]</p>
<p><b>¿Con qué rapidez cambia el campo?</b> Si la velocidad de cambio supera 20 T·s<sup>−1</sup>, pueden inducirse corrientes de Foucault y producirse un microchoque eléctrico. [[K6 s. 409]] Los pacientes notan con frecuencia una leve estimulación de los nervios periféricos durante la exploración. [[K6 s. 409]]</p>
<div class="note"><b>Deduzca el mecanismo a partir de la unidad.</b> La cifra expresada en tesla indica la magnitud del campo que actúa sobre un objeto que se acerca al equipo. [[K6 s. 403]] [[K6 s. 408]] T·s<sup>−1</sup>, en cambio, expresa cuánto cambia el campo en un segundo y se relaciona con las corrientes inducidas. [[K6 s. 409]] Por ello, que un metal no sea atraído por el imán no descarta por sí solo la posibilidad de calentamiento en un campo variable. [[K6 s. 408]]</div>
</section>

<section class="wrap blk ders-sec" id="fk25-hasta">
<h2>Quench y acceso al paciente bajo anestesia</h2>
<p class="intro">La ebullición rápida del criógeno líquido que enfría las bobinas del imán se denomina <i>quench</i>. [[K6 s. 409–410]]</p>
<div class="viz"><div class="viz-head"><h3>Siga la vía de salida del vapor</h3></div><div data-viz="fk25_quench"></div><p class="viz-cap" aria-live="polite"></p></div>
<p><b>Cuando se detiene el imán.</b> Una avería puede iniciar el quench por sí sola, o este puede desencadenarse con el botón de parada de emergencia del imán. [[K6 s. 409]] Cuando el criógeno se evapora con rapidez, la bobina pierde la superconductividad y recupera su resistencia eléctrica. [[K6 s. 409]] La rápida fuga del gas frío suele ir acompañada de un estallido o de un siseo intenso. [[K6 s. 409]]</p>
<p><b>Si la evacuación no funciona.</b> Normalmente el tubo conduce el vapor fuera del edificio. [[K6 s. 410]] Si el tubo se obstruye o el sistema falla, el líquido criogénico y el vapor pueden causar quemaduras por frío en la piel e incluso congelación. [[K6 s. 410]] El vapor muy frío puede lesionar el pulmón y, si se expande con rapidez y desplaza la mayor parte del aire de la sala, puede producirse asfixia por falta de oxígeno. [[K6 s. 410]]</p>
<p><b>Decisión de parada de emergencia.</b> El atrapamiento del paciente por el imán puede exigir desactivar el campo de inmediato. [[K6 s. 410]] Volver a enfriar las bobinas y poner de nuevo en funcionamiento el escáner puede llevar varios días. [[K6 s. 410]]</p>
<div class="note"><b>Significado de dos sonidos distintos.</b> El ruido fuerte de la exploración habitual se relaciona con el movimiento mecánico de las bobinas dentro del campo intenso. [[K6 s. 410]] El estallido repentino o el siseo intenso que pueden oírse durante el quench acompañan a la rápida fuga del gas frío. [[K6 s. 409]] Una de las cuestiones que determinan el peligro para el paciente es si este gas puede salir al exterior por el tubo de evacuación. [[K6 s. 410]]</div>
<h3>Monitorización durante la anestesia</h3>
<ul><li><b>Acceso.</b> La unidad se diseña idealmente para facilitar el acceso al paciente, pero mientras la camilla se desplaza muy lentamente por el túnel durante la exploración, el acceso al paciente queda muy restringido. [[K6 s. 410]]</li>
<li><b>Tolerancia.</b> La estrechez del túnel puede provocar claustrofobia en algunos pacientes, que pueden necesitar sedación. [[K6 s. 410]]</li>
<li><b>Ruido.</b> El libro indica que el movimiento mecánico que acompaña a la rápida conexión y desconexión de las bobinas en el campo intenso produce en algunos escáneres un ruido de hasta 120 dB. [[K6 s. 410]] Suele utilizarse protección auditiva y, como será difícil oír la alarma, las pantallas de los monitores deben verse con claridad. [[K6 s. 410]]</li></ul>
<aside class="note plain"><b>Nota del Atlas.</b> El libro atribuye el ruido de la exploración a la conmutación de las bobinas de RF. [[K6 s. 410]] La fuente principal es la fuerza que la corriente que cambia con rapidez en el campo principal intenso ejerce sobre las bobinas de gradiente, y la vibración mecánica que de ella resulta. [[K6 s. 410]]</aside>
<p><b>¿Dónde colocaría el monitor?</b> Mientras el acceso al paciente en el túnel es limitado, la alarma sonora del equipo también se oye mal entre el ruido de la exploración. [[K6 s. 410]] Para el paso de cables entre la sala de exploración y la de observación existe una guía de ondas. [[K6 s. 408]] Al montar la monitorización se valoran conjuntamente que el monitor permanezca en la línea de visión y que la sonda de la sala sea apta para su uso en RM. [[K6 s. 408]] [[K6 s. 410]]</p>
</section>

<section class="wrap blk ders-sec" id="fk25-p1">
<h2>Part I · Verdadero–falso múltiple</h2><p>Decida su respuesta para cada afirmación y después abra la justificación.</p>
<div class="viz"><div data-viz="mtf" data-q="fk25-1"></div></div>
<div class="viz"><div data-viz="mtf" data-q="fk25-2"></div></div>
<div class="viz"><div data-viz="mtf" data-q="fk25-3"></div></div>
</section>
<section class="wrap blk ders-sec" id="fk25-p2">
<h2>Part II · SOE 2 · Medición clínica y equipo</h2>
<div class="card soe-soru"><span class="tag basic">Pregunta inicial</span><p>Va a llevar a un paciente bajo anestesia a la RM. ¿Cómo obtiene el escáner la señal del tejido? ¿Cómo elige el monitor, la sonda y la colocación del paciente?</p></div>
<h3>Esquema de respuesta</h3><ol class="iskelet">
<li>La bobina superconductora proporciona el campo principal homogéneo, y los dipolos de hidrógeno se alinean en dos sentidos. [[K6 s. 403–404]]</li>
<li>Un pulso de RF de frecuencia cercana a la de Larmor transfiere energía; al interrumpirse el pulso, la bobina detecta la señal devuelta. [[K6 s. 404–406]] Los gradientes codifican la posición de la señal. [[K6 s. 407]]</li>
<li>Retire los objetos ferromagnéticos libres y compruebe la idoneidad para RM de la sonda y del monitor. [[K6 s. 408–409]] Coloque una almohadilla de espuma entre las extremidades. [[K6 s. 408]]</li>
<li>Planifique el acceso teniendo en cuenta el túnel estrecho y la camilla móvil, proporcione protección auditiva y mantenga visibles las pantallas. [[K6 s. 410]]</li>
</ol>
<div class="note"><b>Dibuje.</b> Sobre un mismo eje, represente primero los dipolos al azar y después los paralelos y antiparalelos al campo principal. [[K6 s. 404–405]] Indique la dirección de un protón mientras recibe y mientras emite RF, y anote al lado la función de la bobina en ese momento. [[K6 s. 404–406]]</div>
<h3>Posibles preguntas adicionales</h3><ul><li>¿Qué ponderación elegiría en una lesión con edema? [[K6 s. 407]]</li><li>¿Qué peligros distintos determinan la intensidad del campo estático y la velocidad de cambio del campo? [[K6 s. 408–409]]</li><li>Si el paciente queda atrapado por el imán, ¿por qué vía se evacua el vapor tras la parada de emergencia? [[K6 s. 409–410]]</li></ul>
</section>
<section class="wrap blk ders-sec" id="fk25-ozet">
<h2>Resumen</h2><ul class="ozet">
<li>La bobina superconductora enfriada con helio líquido genera el campo principal intenso y homogéneo. [[K6 s. 403]]</li>
<li>El pulso de RF cede energía por resonancia a los protones alineados y, al interrumpirse, se detecta la señal de RF emitida. [[K6 s. 404–406]]</li>
<li>El gradiente codifica la posición; la densidad de hidrógeno y las relajaciones T1 y T2 hacen visibles las diferencias entre tejidos. [[K6 s. 406–407]]</li>
<li>Los objetos ferromagnéticos no se introducen en el escáner ni se acercan a él, y la idoneidad para RM del equipo utilizado en su entorno se confirma por la etiqueta. [[K6 s. 408–411]]</li>
<li>Durante el quench, el gas se evacúa fuera del edificio; durante la anestesia, el túnel estrecho limita el acceso y el ruido dificulta oír las alarmas. [[K6 s. 410]]</li>
</ul>
<div data-viz="tamam" data-modul="fizik" data-bolum="25"></div>
<nav class="ders-gec" aria-label="Entre lecciones"><a href="#/dersler/fizik/24">← Láseres</a><a href="#/dersler/fizik/26">Siguiente: Física nuclear, radiación e imagen →</a></nav>
</section>`
};
