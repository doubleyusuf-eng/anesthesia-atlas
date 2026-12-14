VERI.sorular = VERI.sorular || {};

(() => {
  const onerme = (t, d, n) => ({ t, d, n });
  const soru = (no, kok, kaynak, onermeler) => ({ no, kok, kaynak, kagit: 'Paper A · Física', onermeler });
  VERI.sorular['fk03-1'] = soru(1, 'Fuerza, trabajo y potencia', '[[K6 s. 43–46]]', [
    onerme('Sobre un bolso que se mantiene a altura constante se realiza trabajo mecánico continuo a causa de su peso.', false, 'Como el bolso no se desplaza, el trabajo mecánico realizado sobre él es cero. [[K6 s. 43–44]]'),
    onerme('La energía que el sistema transfiere al exterior corresponde al trabajo positivo realizado por el sistema.', true, 'Cuando la energía sale del sistema en forma de trabajo, el trabajo realizado por el sistema es positivo. [[K6 s. 44]]'),
    onerme('La unidad SI del rendimiento es el vatio.', false, 'El rendimiento es la razón entre la energía útil de salida y la energía de entrada, y no tiene unidades. [[K6 s. 45]]'),
    onerme('Un vatio corresponde a la transferencia de un julio de energía por segundo.', true, 'La potencia es la razón entre la energía transferida y el tiempo. [[K6 s. 45–46]]'),
    onerme('En una bombilla de filamento de tungsteno, aproximadamente el 98% de la energía se convierte en luz visible.', false, 'Aproximadamente el 2% de la energía se convierte en luz visible y el 98%, en calor. [[K6 s. 45]]'),
  ]);
  VERI.sorular['fk03-2'] = soru(2, 'Gráfico presión–volumen de un ciclo respiratorio', '[[K6 s. 46–51]]', [
    onerme('Si aumenta el volumen administrado por un fuelle de presión constante, aumenta el trabajo que realiza.', true, 'El trabajo de la inspiración es el producto de la presión constante por el volumen administrado. [[K6 s. 46–48]]'),
    onerme('Mientras el flujo de aire continúa, las presiones del fuelle y del pulmón son iguales entre sí.', false, 'Mientras hay flujo, las presiones difieren debido a la resistencia de la vía aérea. [[K6 s. 47–48]]'),
    onerme('A la misma presión pulmonar, el volumen en la rama espiratoria es mayor.', true, 'Por la histéresis elástica, el pulmón sigue un camino distinto al vaciarse. [[K6 s. 48–49]]'),
    onerme('En el gráfico de volumen con la presión en el eje horizontal, la pendiente da la distensibilidad.', true, 'La distensibilidad es la razón entre el cambio de volumen y el cambio de presión. [[K6 s. 49–50]]'),
    onerme('En la fibrosis pulmonar, la presión necesaria para administrar el mismo volumen disminuye.', false, 'En la fibrosis la distensibilidad disminuye y la presión inspiratoria necesaria para el mismo volumen aumenta. [[K6 s. 50]]'),
  ]);
  VERI.sorular['fk03-3'] = soru(3, 'Potencia necesaria para la respiración y el trabajo cardíaco', '[[K6 s. 51–55]]', [
    onerme('En reposo, la potencia metabólica de los músculos respiratorios es de aproximadamente 90 mW.', false, 'En el ejemplo, la potencia mecánica de salida es de 90 mW y, con un rendimiento de alrededor del 10%, la potencia metabólica de entrada es de 900 mW. [[K6 s. 51]]'),
    onerme('La baja velocidad de flujo en las vías aéreas pequeñas se asocia al flujo laminar.', true, 'En las vías aéreas grandes predomina la turbulencia, mientras que en las pequeñas, de flujo más lento, predomina el flujo laminar. [[K6 s. 52]]'),
    onerme('En la respiración rápida, la necesidad adicional de oxígeno de los músculos puede superar el oxígeno adicional obtenido.', true, 'En este caso puede aparecer hipoxia. [[K6 s. 52–53]]'),
    onerme('El trabajo del ventrículo derecho es aproximadamente una quinta parte del trabajo del ventrículo izquierdo.', true, 'En el ciclo del ejemplo, el ventrículo derecho realiza aproximadamente 0,2 J y el izquierdo, aproximadamente 1 J de trabajo. [[K6 s. 53–54]]'),
    onerme('La potencia de un corazón que realiza 1,2 J de trabajo por ciclo a 80 lpm es de 1,6 W.', true, 'La potencia es el producto de 1,2 J por el número de latidos por segundo (80/60). [[K6 s. 54–55]]'),
  ]);

  const nav = [['is','Trabajo y energía'],['verim','Rendimiento y potencia'],['koruk','Trabajo del fuelle'],['dongu','Histéresis'],['kompliyans','Distensibilidad'],['soluk','Respiración espontánea'],['akim','Flujo y potencia'],['kalp','Trabajo del corazón'],['p1','Part I'],['p2','Part II'],['ozet','Resumen']];
  const sekil = (ad, baslik, dip) => `<div class="viz"><div class="viz-head"><h3>${baslik}</h3></div><div data-viz="fk03_${ad}"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">${dip}</p></div>`;
  SAYFALAR['dersler/fizik/03'] = {
    grup: 'dersler', eyebrow: 'Física · Capítulo 3', baslik: 'Energía y potencia: trabajo respiratorio y trabajo cardíaco',
    lede: '¿Cuánta energía se transfiere al pulmón en una respiración y a la sangre en un latido? El trabajo del fuelle y del ventrículo puede calcularse a partir de la presión y el volumen, y la potencia mecánica, a partir de la frecuencia con que se repite ese trabajo. [[K6 s. 46–48]] [[K6 s. 54–55]]',
    html: `
<nav class="wrap ders-nav" aria-label="En esta lección">${nav.map(([id, ad]) => `<button type="button" data-scroll="fk03-${id}">${ad}</button>`).join('')}</nav>
<section class="wrap blk ders-sec" id="fk03-is">
<h2>¿Cuándo realiza trabajo una fuerza?</h2>
<p class="intro">Al levantar un bolso, usted realiza trabajo contra la gravedad. [[K6 s. 43–44]] Aunque sostener el mismo bolso en el aire resulte cansado, el trabajo mecánico que usted realiza sobre él es cero, porque el bolso no se desplaza. [[K6 s. 44]]</p>
${sekil('is','¿Cuánto trabajo se realiza con una fuerza de un newton?', 'Lea en el eje horizontal la distancia que recorre la caja en la dirección de la fuerza. [[K6 s. 43–44]]')}
<p>El <b>trabajo</b> es la energía transferida hacia un sistema o desde él al exterior. [[K6 s. 43–44]] Si una fuerza constante se aplica en la dirección del movimiento, <i>W</i> = <i>F</i> · <i>d</i>. [[K6 s. 43–44]] Aquí <i>W</i> es el trabajo (J), <i>F</i> la fuerza (N) y <i>d</i> la distancia que recorre la caja (m). [[K6 s. 43–46]]</p>
<p>Pase la caja del suelo pulido a una alfombra gruesa y empújela la misma distancia. Como para vencer la fricción de la alfombra se aplica una fuerza mayor, se transfiere más energía para la misma distancia. [[K6 s. 43]] Cuando el sistema realiza trabajo hacia el exterior, su trabajo es positivo; cuando recibe energía del exterior en forma de trabajo, es negativo. [[K6 s. 44]]</p>
<div class="fk03-okuma"><h3>Lea la figura · ¿Quién recorre la distancia?</h3>
<p>Lleve el control deslizante a cero y piense en la persona que sostiene el bolso. Aunque quien aplica la fuerza se canse, la distancia que entra en la ecuación del trabajo es la que recorre el bolso. [[K6 s. 43–44]] Ahora desplace un metro la caja sobre la que se aplica una fuerza de un newton; el punto del gráfico llega a un julio. [[K6 s. 46]]</p>
<p>Si considera la caja como sistema, esta ha recibido energía. Si considera como sistema a la persona que empuja, esta ha realizado trabajo sobre el entorno. [[K6 s. 43–44]] Al elegir el signo del trabajo, diga primero qué sistema está considerando. [[K6 s. 44]]</p></div>
<h3>¿Qué formas puede adoptar la energía?</h3><p>La energía es la capacidad de realizar trabajo y suele cambiar de forma durante el trabajo. [[K6 s. 43–44]]</p>
<dl class="fk03-terimler">
<dt>Cinética</dt><dd>Energía debida al movimiento de un cuerpo. [[K6 s. 44]]</dd>
<dt>Potencial</dt><dd>Término general para la energía almacenada, que suele relacionarse con la posición de una masa en el campo gravitatorio. [[K6 s. 44]]</dd>
<dt>Eléctrica</dt><dd>Energía asociada al almacenamiento de carga eléctrica. [[K6 s. 44]]</dd>
<dt>Térmica</dt><dd>Se asocia a la vibración de las moléculas, y una diferencia de temperatura hace que el calor fluya de un lugar a otro. [[K6 s. 44]]</dd>
<dt>Radiante</dt><dd>Energía transferida por la emisión o la absorción de luz u otra radiación electromagnética. [[K6 s. 44]]</dd>
<dt>Sonora</dt><dd>Energía transportada por la vibración mecánica en forma de onda de las moléculas de aire. [[K6 s. 44]]</dd>
<dt>Química</dt><dd>Energía potencial almacenada en los enlaces químicos. [[K6 s. 44]]</dd>
<dt>Elástica</dt><dd>Energía potencial almacenada en un material elástico estirado o deformado. [[K6 s. 44]]</dd></dl>
</section>
<section class="wrap blk ders-sec" id="fk03-verim">
<h2>¿Adónde va la energía y a qué velocidad se transfiere?</h2>
<p class="intro">En una radio solar, la célula convierte la luz que incide sobre ella en energía eléctrica. [[K6 s. 44]] Mientras sale sonido del altavoz, los componentes eléctricos también se calientan. [[K6 s. 44–45]]</p>
${sekil('verim','¿Qué parte de la entrada se convierte en salida útil?', 'Con la misma entrada, la suma de las energías que muestran las dos curvas es igual a la energía de entrada. [[K6 s. 45]] [[K6 s. 51]] [[K6 s. 54]]')}
<p><b>Conservación de la energía.</b> Si a la energía que recibe la radio se le restan el sonido, el calor y las demás salidas, el balance es cero. [[K6 s. 44–45]] La energía ni se crea ni se destruye: lo que gana un sistema es igual a lo que pierde otro. [[K6 s. 45]]</p>
<p><b>Rendimiento.</b> En un motor de automóvil, la energía química de la gasolina se convierte en movimiento y el motor también se calienta. [[K6 s. 45]] En una bombilla de filamento de tungsteno, aproximadamente el 2% de la entrada eléctrica se emite como luz visible y el 98% restante, como calor. [[K6 s. 45]] Según las leyes de la termodinámica, ningún proceso físico tiene un rendimiento del 100%. [[K6 s. 45]]</p>
<p>El rendimiento <i>η</i> = energía útil de salida / energía de entrada; si ambas energías se expresan en la misma unidad, el resultado no tiene unidades y se multiplica por 100 para expresarlo en porcentaje. [[K6 s. 45]] La <b>potencia</b>, por su parte, es la velocidad a la que se realiza trabajo o se transfiere energía: potencia media (W) = trabajo (J) / tiempo (s). [[K6 s. 45–46]] Empujar la caja la misma distancia con la misma fuerza en menos tiempo requiere mayor potencia. [[K6 s. 43–46]]</p>
<div class="fk03-okuma"><h3>Lea la figura · ¿En qué cálculo se considera una «pérdida»?</h3>
<p>Seleccione la bombilla y sume las dos partes de la barra. La parte de luz y la parte de calor juntas cubren toda la entrada eléctrica. [[K6 s. 45]] Si lee la misma barra desde el punto de vista de la iluminación, solo cuenta como salida útil la parte de luz visible. [[K6 s. 45]]</p>
<p>Al seleccionar los músculos respiratorios, la salida útil es el trabajo mecánico. [[K6 s. 51]] La longitud de la barra muestra cómo se reparte la entrada; para saber cuántos julios se transfieren en un segundo, además hay que conocer el tiempo. [[K6 s. 45–46]]</p></div>
<div class="note"><b>Lea las unidades.</b> Cuando una fuerza de un newton actúa a lo largo de un metro, la energía transferida es 1 julio (1 J = 1 N·m). [[K6 s. 46]] Un vatio equivale a 1 J·s<sup>−1</sup>. [[K6 s. 46]] La caloría, unidad de energía ajena al SI, tiene cinco valores distintos según cómo se defina; la equivalencia aproximada es 1 caloría = 4,2 J. [[K6 s. 46]]</div>
</section>
<section class="wrap blk ders-sec" id="fk03-koruk">
<h2>Del movimiento del fuelle al trabajo de una respiración</h2>
<p class="intro">Para que un gas o un líquido fluya se necesita una diferencia de presión entre los puntos de partida y de llegada. [[K6 s. 46]] El ventilador, que produce flujo de gas, y la bomba, que produce flujo de líquido, realizan trabajo sobre el fluido para generar esa presión. [[K6 s. 46]]</p>
${sekil('koruk','Siga la presión del fuelle al pulmón','En el modelo de inspiración a presión constante, localice la cara móvil, el fuelle y el camino hacia el pulmón. [[K6 s. 46–47]]')}
<p>En la clínica, el ventilador es el sistema que ayuda a que el aire entre en el pulmón y salga de él. [[K6 s. 46]] Sean <i>A</i> (m²) el área de la sección transversal del fuelle y <i>d</i> (m) la distancia que recorre la cara móvil. [[K6 s. 46]] Cuando la fuerza <i>F</i> (N) se reparte sobre la superficie, la presión es <i>P</i> = <i>F</i>/<i>A</i> (Pa) y el volumen desplazado es <i>ΔV</i> = <i>A</i> · <i>d</i> (m³). [[K6 s. 46–47]]</p>
<p>Primero escriba <i>P</i> · <i>A</i> en lugar de la fuerza y luego lea el producto del área por la distancia como volumen: <i>W</i> = <i>F</i> · <i>d</i> = <i>P</i> · <i>A</i> · <i>d</i> = <i>P</i> · <i>ΔV</i>. [[K6 s. 46–48]] Este último producto da, en julios, el trabajo de la inspiración con presión constante. [[K6 s. 46–48]]</p>
${sekil('alan','Trabajo del fuelle al variar el volumen administrado','La anchura del rectángulo es la presión del fuelle y su altura, el volumen administrado. [[K6 s. 46–48]]')}
<div class="fk03-okuma"><h3>Lea la figura · De las unidades al trabajo</h3>
<p>Aumente el volumen administrado sin cambiar la presión. La anchura del rectángulo permanece igual y su lado superior sube; como el fuelle aplica fuerza a lo largo de una distancia mayor, el trabajo realizado aumenta. [[K6 s. 46–48]]</p>
<p>Puede comprobar la unidad del producto de dos maneras: Pa·m³ = (N/m²) · m³ = N·m = J. [[K6 s. 43–48]] Si usa el volumen en litros y la presión en kilopascales, kPa·L también da julios; el factor mil de la presión y el factor una milésima de la conversión del volumen se anulan. [[K6 s. 47–48]]</p>
<p>Antes de multiplicar directamente el número 450 del ejemplo por 0,8, fíjese en la unidad de volumen: 450 mL y 0,45 L describen la misma respiración, pero el valor en litros que se multiplica por la presión en kPa es 0,45. [[K6 s. 47–48]]</p></div>
<div class="fk03-hesap"><h3>Ejemplo resuelto · Una inspiración</h3>
<p>Se administra una respiración de 450 mL con una presión constante de 0,8 kPa. [[K6 s. 47–48]] Primero convierta el volumen y la presión a unidades SI. [[K6 s. 48]]</p>
<ul><li>450 mL = 0,45 L = 4,5 × 10<sup>−4</sup> m³. [[K6 s. 48]]</li><li>0,8 kPa = 0,8 × 10<sup>3</sup> Pa. [[K6 s. 48]]</li><li>Trabajo en una respiración = (0,8 × 10<sup>3</sup>) × (4,5 × 10<sup>−4</sup>) = <b>0,36 J</b>. [[K6 s. 48]]</li></ul></div>
</section>
<section class="wrap blk ders-sec" id="fk03-dongu">
<h2>¿Por qué hay dos volúmenes distintos a la misma presión?</h2>
<p class="intro">Aunque la presión se mantenga constante en el fuelle, la presión pulmonar sube más despacio a lo largo del llenado por la resistencia de la vía aérea. [[K6 s. 47–48]]</p>
${sekil('dongu','Compare las dos ramas a la misma presión','El bucle es esquemático. Ni la forma de la curva ni la proporción entre las áreas representan valores medidos. [[K6 s. 47–49]]')}
<p><b>El límite exterior.</b> Cuando la presión del fuelle se coloca en el eje horizontal y el volumen en el vertical, el área rectangular delimitada por una inspiración y una espiración es el trabajo del ventilador. [[K6 s. 47–48]] Cuando el volumen pulmonar alcanza su valor mínimo o su valor máximo, el flujo se detiene y las presiones del fuelle y del pulmón se igualan. [[K6 s. 48]]</p>
<p><b>El bucle interior.</b> Cuando el pulmón se expande, hay que vencer las fuerzas elásticas del tejido conjuntivo y de la pared torácica, y la tensión superficial de los alvéolos. [[K6 s. 48]] El pulmón distendido, al vaciarse, no sigue en sentido inverso el camino del llenado; a la misma presión, el volumen pulmonar es mayor durante la espiración que durante la inspiración. [[K6 s. 48–49]] Este comportamiento de los cuerpos elásticos, que depende de su historia de deformación, se denomina <b>histéresis</b>. [[K6 s. 48–49]]</p>
<div class="fk03-okuma"><h3>Lea la figura · Punto, pendiente, área</h3>
<p>Siga primero el límite exterior: la presión que se lee aquí en el eje horizontal es la que se mide en el fuelle. [[K6 s. 47]] Cuando pase al bucle interior, lea en el mismo eje la presión del pulmón. [[K6 s. 47–48]] Solo puede usar estas dos presiones indistintamente en los extremos, donde el flujo se detiene. [[K6 s. 48]]</p>
<p>Elija una posición entre los dos extremos. Las intersecciones inferior y superior de la línea vertical son dos volúmenes distintos que pertenecen a una única presión elegida. [[K6 s. 48–49]] Para ver esta diferencia basta un par de puntos; para ver la energía perdida en el ciclo hay que seguir todo el camino cerrado. [[K6 s. 48–49]]</p></div>
<p>En la figura, al desplazar la línea vertical de un extremo al otro, observe dónde se unen las dos ramas del bucle. Que al final de la espiración se vuelva al volumen inicial no significa que se recupere toda la energía transferida en la inspiración; entre los dos caminos distintos queda un área. [[K6 s. 48–49]]</p>
<p><b>Dos pérdidas distintas.</b> El interior del bucle pulmonar muestra la energía perdida en un ciclo en el pulmón y la pared torácica. [[K6 s. 48–49]] La parte del rectángulo exterior que queda fuera de este bucle es, en cambio, la pérdida por fricción debida a la resistencia de la vía aérea. [[K6 s. 48]]</p>
</section>
<section class="wrap blk ders-sec" id="fk03-kompliyans">
<h2>Distensibilidad (compliancia): el volumen que corresponde a un cambio de presión</h2>
<p class="intro">Un globo de pared fina se infla con menos esfuerzo que uno de pared gruesa; el globo que se expande con facilidad tiene mayor distensibilidad. [[K6 s. 49]]</p>
${sekil('egim','Presión necesaria para alcanzar el mismo volumen','Las rectas son solo una comparación de pendientes; no son mediciones de un paciente. [[K6 s. 49–50]]')}
<p>En la expresión <i>C</i> = <i>ΔV</i>/<i>ΔP</i>, <i>ΔV</i> es el cambio de volumen y <i>ΔP</i> el cambio de presión correspondiente. [[K6 s. 49]] En el gráfico con la presión en el eje horizontal y el volumen en el vertical, la pendiente da la distensibilidad; en relación con la histéresis pulmonar, el libro describe una mayor distensibilidad en la rama espiratoria. [[K6 s. 49–50]] La elastancia es la inversa multiplicativa de la distensibilidad (<i>E</i> = 1/<i>C</i>). [[K6 s. 50]]</p>
<div class="note plain"><b>Nota del Atlas.</b> El libro da para la distensibilidad la unidad m·N<sup>−1</sup>. [[K6 s. 50]] Lo correcto, según la definición <i>ΔV</i>/<i>ΔP</i>, es que la distensibilidad respiratoria se expresa en m³·Pa<sup>−1</sup> y la elastancia, en Pa·m<sup>−3</sup>. [[K6 s. 49–50]]</div>
<div class="fk03-okuma"><h3>Lea la figura · Mantenga fija la línea horizontal</h3>
<p>Seleccione la distensibilidad alta y baje al eje de presión desde el punto donde la línea del volumen objetivo corta la curva. Al pasar a la distensibilidad baja, la misma línea horizontal corta la curva más a la derecha: la diferencia no está en el volumen, sino en el aumento de presión necesario para alcanzar ese volumen. [[K6 s. 49–50]]</p>
<p>Ahora plantee la pregunta al revés: con el mismo aumento de presión, ¿qué pulmón se expande más? Al dividir el cambio de volumen entre el cambio de presión, se expande más el pulmón que da una razón mayor, es decir, el de pendiente más pronunciada. [[K6 s. 49–50]]</p></div>
<p>La facilidad con la que se expande el sistema respiratorio depende de la distensibilidad tanto del pulmón como de la pared torácica. [[K6 s. 50]]</p>
<div class="cols"><div class="card"><h3>Distensibilidad alta · El vaciado se dificulta</h3><p>Con la edad la elasticidad del pulmón disminuye y su distensibilidad aumenta; el enfisema puede acelerar este cambio. [[K6 s. 50]] Cuando disminuye el retroceso elástico, la espiración pasiva resulta insuficiente y a los músculos espiratorios les corresponde más trabajo. [[K6 s. 50]]</p></div>
<div class="card"><h3>Distensibilidad baja · El llenado se dificulta</h3><p>Un pulmón rígido necesita una presión inspiratoria más alta y más trabajo muscular para recibir el mismo volumen. [[K6 s. 50]] Son ejemplos la atelectasia, la fibrosis pulmonar, el déficit de surfactante, el edema y la neumonía. [[K6 s. 50–51]]</p></div></div>
</section>
<section class="wrap blk ders-sec" id="fk03-soluk">
<h2>El coste mecánico y metabólico de la respiración espontánea</h2>
<p class="intro">Una parte del trabajo que realizan los músculos en la inspiración se almacena en el pulmón como energía potencial elástica y se recupera en la espiración. [[K6 s. 51]]</p>
${sekil('soluk','Salida mecánica y entrada metabólica al aumentar la frecuencia respiratoria','En el cálculo se ha tomado 0,36 J por respiración. [[K6 s. 51]]')}
<ol class="iskelet"><li><b>El tórax se expande.</b> El pulmón elástico se mantiene abierto porque está adherido a la pleura que tapiza el interior de la pared torácica. [[K6 s. 51]] Mientras el diafragma desciende 1–1,5 cm, los músculos intercostales desplazan la caja torácica hacia fuera y la cavidad torácica se ensancha. [[K6 s. 51]]</li>
<li><b>Entra el aire.</b> La presión intrapleural desciende por debajo de la presión atmosférica, la presión pulmonar baja ligeramente y entra aire por la boca y la nariz para equilibrar la diferencia de presión. [[K6 s. 51]]</li>
<li><b>Retroceso.</b> Cuando los músculos se relajan, el tejido pulmonar elástico y la tensión superficial alveolar producen la espiración pasiva. [[K6 s. 51]] La parte de la energía mecánica que no puede utilizarse en el retroceso se pierde por la histéresis y la resistencia de la vía aérea. [[K6 s. 51]]</li></ol>
<div class="fk03-hesap"><h3>Ejemplo resuelto · Potencia respiratoria en reposo</h3>
<p>Si una inspiración requiere aproximadamente 0,36 J y la frecuencia respiratoria es de 15 por minuto, la potencia mecánica es 0,36 × 15/60 = 0,09 W = <b>90 mW</b>. [[K6 s. 51]]</p>
<p>Aproximadamente el 90% de la energía suministrada a los músculos se convierte en calor; solo el 10% se destina al trabajo mecánico de expansión. [[K6 s. 51]] Por ello, la potencia metabólica necesaria es 90/0,10 = <b>900 mW</b>, es decir, aproximadamente el 1% de los 80–90 W totales en reposo. [[K6 s. 51]]</p></div>
<p>Siga el cálculo de la energía en tres pasos. Primero, la energía que recibe el músculo se reparte entre calor y trabajo mecánico. [[K6 s. 51]] En segundo lugar, parte de la energía mecánica se almacena como energía elástica. [[K6 s. 51]] Por último, distinga entre la energía almacenada que se recupera al relajarse el músculo y la que se pierde durante el ciclo. [[K6 s. 51]]</p>
<div class="fk03-okuma"><h3>Calcule el trabajo por minuto a partir del trabajo por respiración</h3>
<p>El trabajo de 0,36 J realizado 15 veces por minuto equivale a 5,4 J en un minuto. [[K6 s. 51]] Para expresar la potencia en vatios, divida esta energía entre 60 segundos; 5,4 J/min y 0,09 J/s describen la misma salida mecánica. [[K6 s. 51]]</p>
<p>Ahora pregúntese qué potencia de entrada se necesita para obtener esta potencia de salida. Como la potencia mecánica es una décima parte del total, al calcular la potencia de entrada se divide entre 0,10. [[K6 s. 51]] Para comprobarlo en sentido inverso, tome la décima parte de 0,9 W; llegará de nuevo a los 0,09 W que calculó a partir de las respiraciones de un minuto. [[K6 s. 51]]</p></div>
<p>Al calcular la proporción que obtuvo en reposo, cuide que el numerador y el denominador representen el mismo tipo de potencia: como busca la parte de la potencia metabólica total que va a la respiración, en el numerador entran 0,9 W. [[K6 s. 51]] Si usa la salida mecánica de 0,09 W, deja fuera de esta comparación la energía que se convierte en calor en los músculos respiratorios. [[K6 s. 51]]</p>
<p>El esfuerzo que apenas se nota en la respiración habitual puede agotar a la persona cuando la resistencia de la vía aérea aumenta mucho. [[K6 s. 51]] Con el ejercicio aumentan el volumen corriente, la frecuencia respiratoria y la resistencia de la vía aérea; en el ejercicio intenso, la respiración puede representar hasta el 25% del metabolismo total. [[K6 s. 51]]</p>
</section>
<section class="wrap blk ders-sec" id="fk03-akim">
<h2>Necesidad de potencia cuando aumenta el flujo</h2>
<p class="intro">Si el volumen transportado en un tubo con una diferencia de presión constante se duplica, el trabajo realizado también se duplica; hacerlo en el mismo tiempo exige el doble de potencia. [[K6 s. 52]]</p>
${sekil('akim','Aumente el flujo. ¿Por qué factor se multiplica la potencia inicial?', 'Cada curva está escalada respecto a su propio valor inicial; no compare las potencias absolutas. [[K6 s. 52]]')}
<p>Si la diferencia de presión que impulsa el fluido es <i>ΔP</i> (Pa) y el volumen transportado es <i>V</i> (m³), el trabajo es <i>W</i> = <i>ΔP</i> · <i>V</i>. [[K6 s. 52]] Al dividir ambos lados entre el tiempo, con la diferencia de presión constante, se obtiene la potencia <i>Ẇ</i> = <i>ΔP</i> · <i>Q</i> (W); <i>Q</i> = <i>V̇</i> es el flujo volumétrico (m³/s) y el punto sobre el símbolo indica la tasa de cambio respecto al tiempo. [[K6 s. 52]]</p>
<ul class="ozet"><li><b>Flujo laminar.</b> En las vías aéreas pequeñas la velocidad es menor y predomina el flujo laminar. [[K6 s. 52]] Como la diferencia de presión es directamente proporcional al flujo (<i>ΔP</i> ∝ <i>Q</i>), la potencia aumenta con el cuadrado del flujo (<i>Ẇ</i> ∝ <i>Q</i>²). [[K6 s. 52]]</li>
<li><b>Flujo turbulento.</b> En la respiración normal coexisten las dos formas de flujo y en las vías aéreas grandes predomina la turbulencia. [[K6 s. 52]] El libro señala que, para mantener el mismo flujo, el flujo turbulento requiere más potencia que el laminar. [[K6 s. 52]]</li></ul>
<div class="note plain"><b>Nota del Atlas.</b> En la frase que describe el flujo turbulento, el libro relaciona el flujo con el cuadrado de la presión. [[K6 s. 52]] Lo correcto es <i>ΔP</i> ∝ <i>Q</i>² y, por tanto, <i>Ẇ</i> ∝ <i>Q</i>³. [[K6 s. 52]]</div>
<div class="fk03-okuma"><h3>Lea la figura · Duplicar el flujo</h3>
<p>En el flujo laminar, para duplicar el flujo hace falta el doble de diferencia de presión. [[K6 s. 52]] Como en el cálculo de la potencia se multiplican estas dos variables, la nueva potencia es cuatro veces la potencia inicial del flujo laminar. [[K6 s. 52]]</p>
<p>Lea la curva de turbulencia con la relación corregida. Cuando la diferencia de presión se cuadruplica y el flujo se duplica, la potencia llega a ocho veces su propia potencia inicial en el flujo turbulento. [[K6 s. 52]] Por eso, el punto común al comienzo del gráfico indica que, para ambas potencias, se ha elegido su propio valor inicial. [[K6 s. 52]]</p></div>
<p><b>¿Trabajo o potencia?</b> Si pregunta por la energía necesaria para transportar un volumen determinado de gas, multiplique la diferencia de presión por el volumen. [[K6 s. 52]] Si pregunta cuánta energía se necesita cada segundo para mantener el mismo flujo, en el producto el volumen se sustituye por el volumen transportado por segundo. [[K6 s. 52]] Este segundo cálculo cobra especial importancia al interpretar la carga que supone la respiración rápida para los músculos. [[K6 s. 52–53]]</p>
<p><b>Hiperventilación.</b> Cuando la respiración rápida aumenta el flujo y la turbulencia, los músculos respiratorios consumen más energía. [[K6 s. 52]] Si la necesidad adicional de oxígeno de los músculos supera el oxígeno que aporta la respiración acelerada, puede aparecer hipoxia. [[K6 s. 52–53]] Por ello, la estimulación excesiva de la respiración mediante una intervención médica en una enfermedad respiratoria puede entrañar el riesgo de hipoxia. [[K6 s. 53]]</p>
</section>
<section class="wrap blk ders-sec" id="fk03-kalp">
<h2>¿Cuánto trabajo realizan las dos bombas del corazón en un ciclo?</h2>
<p class="intro">El corazón mueve la sangre venciendo la resistencia de la red vascular; la energía metabólica se convierte en energía cinética de la sangre que fluye. [[K6 s. 53]] El ventrículo derecho bombea sangre a la circulación pulmonar y el izquierdo, a la sistémica. [[K6 s. 53]]</p>
${sekil('kalp','Siga un ciclo del ventrículo izquierdo','El cambio conjunto de presión y volumen a lo largo del ciclo es esquemático; los ejes no dan valores absolutos. [[K6 s. 53]]')}
<p>Al leer el gráfico del ventrículo izquierdo, fíjese en el orden de los ejes respecto al gráfico de la respiración. En el bucle respiratorio la posición horizontal da la presión, mientras que aquí da el volumen de sangre dentro del ventrículo. [[K6 s. 47–49]] [[K6 s. 53]] La presión de un latido cambia a lo largo del ciclo; en el cálculo siguiente, en lugar de leer la presión de cada instante, use las presiones ventriculares medias que da el libro. [[K6 s. 53–54]]</p>
<p>El trabajo del ventrículo derecho es aproximadamente una quinta parte del trabajo del ventrículo izquierdo. [[K6 s. 53]] Para calcularlo, se toma el mismo volumen sistólico para los dos ventrículos y se multiplica ese volumen por la presión media de cada ventrículo. [[K6 s. 54]]</p>
<div class="fk03-hesap"><h3>Ejemplo resuelto · Del trabajo por latido a la potencia del corazón</h3><p>Suponga una frecuencia cardíaca de 80 lpm y un volumen expulsado por ciclo <i>ΔV</i> = 75 mL = 7,5 × 10<sup>−5</sup> m³. [[K6 s. 54]]</p>
<ol><li><b>Ventrículo izquierdo.</b> Con una presión media de 100 mmHg ≈ 13,3 kPa, el trabajo es 13,3 × 10³ × 7,5 × 10<sup>−5</sup> = 0,9975 J ≈ 1 J. [[K6 s. 54]]</li>
<li><b>Ventrículo derecho.</b> Con una presión media de 20 mmHg ≈ 2,7 kPa, el trabajo es 2,7 × 10³ × 7,5 × 10<sup>−5</sup> = 0,2025 J ≈ 0,2 J. [[K6 s. 54]]</li>
<li><b>Los dos ventrículos juntos.</b> El trabajo por ciclo es 1 + 0,2 = <b>1,2 J</b>; la potencia mecánica es 1,2 × 80/60 = <b>1,6 W</b>. [[K6 s. 54–55]]</li></ol></div>
<div class="fk03-okuma"><h3>Compruebe el cálculo con la razón de presiones</h3>
<p>Considere primero que ambos ventrículos bombean el mismo volumen sistólico. [[K6 s. 54]] Como la presión media de 20 mmHg del ventrículo derecho es una quinta parte de los 100 mmHg del izquierdo, el trabajo por latido también debe ser aproximadamente una quinta parte. [[K6 s. 53–54]]</p>
<p>Al sumar los trabajos, la unidad del resultado sigue siendo el julio; ha obtenido el trabajo que realizan los dos ventrículos en un solo ciclo. [[K6 s. 54]] Para pasar a la potencia, multiplique esta suma por el número de ciclos por segundo: al expresar los 80 lpm en latidos por segundo, el resultado se obtiene en julios por segundo, es decir, en vatios. [[K6 s. 45–46]] [[K6 s. 54–55]]</p>
<p>El valor de 1,6 W del ejemplo es la salida mecánica calculada para el volumen sistólico, las presiones medias y la frecuencia cardíaca dados. [[K6 s. 54–55]] Al compararlo con el valor aproximado dado para el reposo, tenga en cuenta que ambos describen la potencia mecánica de salida. [[K6 s. 53–55]]</p></div>
<p>Al calcular el trabajo total de las dos bombas puede sorprender ver el mismo volumen dos veces. El ventrículo derecho bombea esta sangre a la circulación pulmonar y el izquierdo, a la sistémica; cada uno transfiere energía para vencer la resistencia de su propia circulación. [[K6 s. 53–54]] Por ello, en la salida mecánica total del corazón entra la contribución de ambos ventrículos. [[K6 s. 54]]</p>
<p>En reposo, la potencia mecánica de salida típica del corazón es de aproximadamente 1,3 W. [[K6 s. 53]] Como aproximadamente el 10% de la entrada se convierte en trabajo mecánico y el 90%, en calor, para ello se necesitan unos 13 W. [[K6 s. 54]] En el ejercicio, el aumento tanto de la frecuencia cardíaca como de la presión arterial incrementa la velocidad a la que trabaja el corazón. [[K6 s. 53]]</p>
</section>
<section class="wrap blk ders-sec" id="fk03-p1"><h2>Part I · Verdadero–falso múltiple</h2>
<div class="viz"><div data-viz="mtf" data-q="fk03-1"></div></div>
<div class="viz"><div data-viz="mtf" data-q="fk03-2"></div></div>
<div class="viz"><div data-viz="mtf" data-q="fk03-3"></div></div></section>
<section class="wrap blk ders-sec" id="fk03-p2"><h2>Part II · SOE 2</h2>
<div class="card soe-soru"><span class="tag basic">Pregunta inicial</span><p>Un ventilador administra un volumen corriente de 450 mL con una presión constante del fuelle de 0,8 kPa. [[K6 s. 47–48]] ¿Cómo calcula el trabajo del fuelle? ¿Cómo interpreta el registro presión–volumen pulmonar de esa misma respiración?</p></div>
<h3>Esquema de respuesta</h3><ol class="iskelet">
<li>La presión es la razón entre la fuerza y el área, y el volumen barrido por el fuelle es el producto del área por la distancia; de ahí se obtiene <i>W</i> = <i>P</i> · <i>ΔV</i>. [[K6 s. 46–48]]</li>
<li>800 Pa × 0,00045 m³ = 0,36 J; este es el trabajo que realiza el fuelle en una sola inspiración. [[K6 s. 47–48]]</li>
<li>Mientras hay flujo, las presiones del fuelle y del pulmón difieren debido a la resistencia; se igualan en los dos extremos, donde el flujo se detiene. [[K6 s. 48]]</li>
<li>El área del bucle pulmonar representa la energía que se pierde en el tejido en cada ciclo y el resto del rectángulo exterior, la que se pierde por fricción en la vía aérea. [[K6 s. 48–49]]</li></ol>
<div class="note"><b>Dibuje.</b> Con la presión en el eje horizontal y el volumen en el vertical, dibuje el rectángulo del fuelle y, dentro de él, el bucle de histéresis del pulmón; marque la rama espiratoria por encima, a la misma presión. [[K6 s. 47–49]]</div>
<h3>Preguntas adicionales</h3><ul><li>Si esta respiración se repite 15 veces por minuto, ¿cuál es la potencia mecánica en mW? [[K6 s. 51]]</li><li>Si para el mismo volumen se necesita una presión más alta, ¿cómo interpreta la distensibilidad? [[K6 s. 49–50]]</li><li>Cuando el paciente respira más rápido, ¿qué mecanismo puede limitar la ganancia adicional de oxígeno? [[K6 s. 52–53]]</li></ul></section>
<section class="wrap blk ders-sec" id="fk03-ozet"><h2>Resumen</h2><ul class="ozet">
<li>La energía es la capacidad de realizar trabajo, el trabajo es la energía transferida entre sistemas y la potencia es la velocidad de esa transferencia; la energía ni se crea ni se destruye. [[K6 s. 43–46]]</li>
<li>El trabajo del ventilador es el producto de la presión constante por el volumen administrado; expandir el pulmón y vencer la resistencia de la vía aérea requieren energía. [[K6 s. 46–48]]</li>
<li>En el gráfico volumen–presión, la pendiente es la distensibilidad y el área del bucle pulmonar muestra la energía perdida en el ciclo. [[K6 s. 48–50]]</li>
<li>Cuanto mayor es la turbulencia, más potencia se necesita para respirar. [[K6 s. 52]] El rendimiento mecánico de los músculos respiratorios y del corazón es de aproximadamente el 10%. [[K6 s. 51]] [[K6 s. 54–55]]</li></ul>
<div data-viz="tamam" data-modul="fizik" data-bolum="03"></div>
<nav class="ders-gec" aria-label="Entre lecciones"><a href="#/dersler/fizik/02">← Mecánica básica: fuerza, presión, viscosidad y tensión superficial</a><a href="#/dersler/fizik/04a">Siguiente: Calor, temperatura, transferencia de calor y radiación del cuerpo negro →</a></nav></section>`,
  };
})();
