VERI.sorular = VERI.sorular || {};
VERI.sorular['fk04b-1'] = {
  no: 1, kok: 'Temperatura corporal y pérdida de calor perioperatoria', kagit: 'Paper A · Física', kaynak: '[[K6 s. 64–66]]',
  onermeler: [
    { t: 'A la misma temperatura ambiente, la evaporación del sudor se acelera al aumentar la humedad.', d: false, n: 'En aire húmedo la evaporación se enlentece y la piel pierde menos calor. [[K6 s. 65]]' },
    { t: 'El temblor aumenta la producción de calor en ambientes fríos.', d: true, n: 'El temblor y la actividad muscular voluntaria contribuyen a la producción de calor. [[K6 s. 64–65]]' },
    { t: 'La manta reflectante devuelve la radiación térmica que emite el cuerpo.', d: true, n: 'La manta reduce la energía perdida por radiación. [[K6 s. 65]]' },
    { t: 'Alrededor del 90% del calor corporal se pierde por la cabeza.', d: false, n: 'El libro estima que por la cabeza se pierde aproximadamente un 20–40% del calor corporal. [[K6 s. 65]]' },
    { t: 'El calentador de líquidos reduce el tamaño de las burbujas de gas en la línea de infusión.', d: false, n: 'El gas calentado se expande; por eso la trampa de burbujas suele estar a la salida del calentador. [[K6 s. 66]]' },
  ],
};
VERI.sorular['fk04b-2'] = {
  no: 2, kok: 'Las partes del termómetro y los principios de medición', kagit: 'Paper A · Física', kaynak: '[[K6 s. 66–71]]',
  onermeler: [
    { t: 'El estrechamiento del termómetro de vidrio permite leer la medida después de retirarlo del paciente.', d: true, n: 'El estrechamiento entre el bulbo y la columna impide que el líquido vuelva de inmediato. [[K6 s. 67]]' },
    { t: 'La resistencia de un hilo fino de platino varía linealmente con la temperatura.', d: true, n: 'La resistencia medida se convierte en temperatura con una ecuación de calibración sencilla. [[K6 s. 68]]' },
    { t: 'La resistencia de un termistor NTC aumenta al calentarse.', d: false, n: 'La resistencia de un termistor de coeficiente de temperatura negativo aumenta al enfriarse. [[K6 s. 69]]' },
    { t: 'El coeficiente de Seebeck del termopar depende del par de metales utilizado.', d: true, n: 'El coeficiente propio del par de metales determina el voltaje que produce una misma diferencia de temperatura. [[K6 s. 69–70]]' },
    { t: 'La termopila del termómetro timpánico convierte energía térmica en energía eléctrica.', d: true, n: 'La radiación infrarroja de la membrana timpánica calienta la termopila y se obtiene una señal eléctrica. [[K6 s. 70]]' },
  ],
};
VERI.sorular['fk04b-3'] = {
  no: 3, kok: 'Calor, trabajo y temperatura del gas', kagit: 'Paper A · Física', kaynak: '[[K6 s. 72–74]]',
  onermeler: [
    { t: 'En un proceso adiabático la energía interna del gas permanece siempre constante.', d: false, n: 'Sin intercambio de calor con el exterior, el trabajo del gas se obtiene de su energía interna. [[K6 s. 73–74]]' },
    { t: 'Llevar calor desde el interior frío de un frigorífico a un ambiente más cálido requiere trabajo.', d: true, n: 'La transferencia de calor de lo frío a lo caliente no ocurre de forma espontánea. [[K6 s. 72–73]]' },
    { t: 'El cero absoluto no se alcanza con un número finito de operaciones.', d: true, n: 'La tercera ley dice que el límite inferior teórico de la escala kelvin es inalcanzable. [[K6 s. 73]]' },
    { t: 'Al inflar un neumático despacio, la válvula de la bomba no tiene tiempo de ceder calor al entorno.', d: false, n: 'La compresión lenta da tiempo a que el calor se disipe al entorno. [[K6 s. 74]]' },
    { t: 'El enfriamiento de la criosonda se basa en la rápida expansión de un gas comprimido.', d: true, n: 'La sonda se enfría cuando el gas a alta presión se expande en la salida. [[K6 s. 74]]' },
  ],
};

const FK04B_NAV = [
  ['denge','Balance térmico'], ['infuzyon','Infusión'], ['mekanik','Termómetros mecánicos'],
  ['direnc','Resistencia'], ['termokupl','Termopar'], ['kulak','Medición timpánica'],
  ['yasalar','Tres leyes'], ['gaz','Expansión del gas'], ['p1','Part I'], ['p2','Part II'], ['ozet','Resumen'],
];
SAYFALAR['dersler/fizik/04b'] = {
  grup: 'dersler', eyebrow: 'Física · Capítulo 4 · Lección 04b',
  baslik: 'Regulación de la temperatura corporal, medición de la temperatura y leyes de la termodinámica',
  lede: 'La evaporación del sudor extrae calor de la piel. [[K6 s. 65]] La radiación térmica que emite la membrana timpánica, en cambio, sirve para estimar la temperatura central. [[K6 s. 70]]',
  html: `
<nav class="wrap ders-nav" aria-label="En esta lección">${FK04B_NAV.map(([id, ad]) => `<button type="button" data-scroll="fk04b-${id}">${ad}</button>`).join('')}</nav>
<section class="wrap blk ders-sec" id="fk04b-denge">
<h2>¿Cómo produce y elimina calor el cuerpo?</h2>
<p class="intro">En promedio, un varón sano en reposo emite unos 50 W de calor por metro cuadrado de superficie corporal, unos 80 W en total. [[K6 s. 64]]</p>
<div class="viz"><div class="viz-head"><h3>¿Qué vía de pérdida de calor tiene mayor peso?</h3></div><div data-viz="fk04b_kayip"></div><p class="viz-cap" aria-live="polite"></p></div>
<div class="card"><h3>Lea las proporciones en conjunto</h3>
<p>En el reparto del libro, la radiación aporta un 40%, la convección un 30%, la evaporación del agua de la piel un 20% y la respiración un 10%. [[K6 s. 65]] Al sumar radiación y convección se obtiene el 70% de la pérdida; la ropa reduce la pérdida por ambas vías. [[K6 s. 65]]</p>
<p>Aquí los porcentajes indican por qué <em>vía</em> se pierde el calor, mientras que el porcentaje de calor que se pierde por la cabeza indica por qué <em>región</em> del cuerpo se produce la pérdida. [[K6 s. 65]]</p></div>
<p>Los mamíferos y otros animales de sangre caliente producen calor de forma continua; el rápido enfriamiento del cuerpo tras la muerte lo demuestra. [[K6 s. 64]] La tasa metabólica basal influye en la velocidad de emisión de calor. [[K6 s. 64]] Tras las comidas y durante el ejercicio el metabolismo se acelera y la temperatura central sube. [[K6 s. 64]]</p>
<div class="viz"><div class="viz-head"><h3>Calcule la potencia emitida por la superficie</h3></div><div data-viz="fk04b_guc"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">La figura se calcula a partir de los 50 W/m² aproximados del ejemplo en reposo; no es una estimación para el ejercicio. [[K6 s. 64]]</p></div>
<div class="card"><h3>De la figura al cálculo · del metro cuadrado a la potencia total</h3><p>A partir de los dos valores aproximados del libro puede deducir la superficie corporal de este ejemplo: 80 W ÷ 50 W/m² ≈ 1,6 m². [[K6 s. 64]] Para el cálculo inverso, multiplique la potencia emitida por unidad de área por el área considerada: los metros cuadrados se simplifican y el resultado sale en vatios. [[K6 s. 64]]</p>
<p>Si con el deslizador reduce el área a la mitad, verá que, con la misma potencia por unidad de área, el total también se reduce a la mitad. [[K6 s. 64]] Esta operación aísla la contribución de la superficie, pero cuando una persona come o empieza a hacer ejercicio, el metabolismo también modifica la tasa de emisión de calor. [[K6 s. 64]]</p></div>
<div class="cols"><article class="card"><h3>Producción de calor en ambientes fríos</h3><p>En un ambiente frío, el temblor y los movimientos musculares voluntarios aportan calor adicional. [[K6 s. 64–65]] En cambio, ante el sobrecalentamiento no existe un mecanismo que reduzca directamente la producción de calor; el cuerpo recurre a respuestas de enfriamiento como la sudoración. [[K6 s. 65]]</p></article>
<article class="card"><h3>De la piel al entorno</h3><p>Cuando aumenta el flujo sanguíneo cutáneo, se pierde más calor por radiación; la pérdida se acelera cuanto mayor es la diferencia de temperatura entre el cuerpo y el entorno. [[K6 s. 65]] La ropa reduce la pérdida tanto por radiación como por convección. [[K6 s. 65]]</p></article></div>
<ul class="ozet"><li><b>Superficie.</b> Como la superficie corporal relativa del recién nacido es mayor, su pérdida de calor por radiación es más rápida que la del adulto. [[K6 s. 65]] La cifra del 90% para la proporción perdida por la cabeza es exagerada; el libro señala que probablemente se sitúa en el intervalo del 20–40%. [[K6 s. 65]]</li>
<li><b>El destino del sudor.</b> El sudor se evapora con facilidad en aire seco, y la energía necesaria para convertir el agua líquida en vapor se toma de la piel. [[K6 s. 65]] A la misma temperatura, el aire húmedo enlentece la evaporación y hace que el calor resulte más sofocante. [[K6 s. 65]]</li>
<li><b>El paso entre sudar y enfriarse.</b> Ver sudor en la piel no demuestra por sí solo que el agua se esté evaporando y llevándose energía. [[K6 s. 65]] Al comparar un día seco y uno húmedo, primero mantenga igual la temperatura del aire y luego piense en qué ambiente se convertirá más fácilmente el sudor en vapor. [[K6 s. 65]]</li>
<li><b>Tras salir del agua.</b> El traje de buceo impide la evaporación del sudor y aísla el cuerpo; por eso, hacer ejercicio intenso en tierra con el traje puesto puede provocar un rápido sobrecalentamiento. [[K6 s. 65]]</li>
<li><b>Manta reflectante.</b> El cuerpo absorbe y emite radiación térmica, y la emisión aumenta cuando se dilatan los vasos periféricos. [[K6 s. 65]] La manta que suele darse a los deportistas tras un triatlón refleja la radiación emitida, reduce la pérdida por esta vía y también puede usarse en un paciente hipotérmico. [[K6 s. 65]]</li></ul>
</section>
<section class="wrap blk ders-sec" id="fk04b-infuzyon">
<h2>En la línea de infusión se calientan juntos el líquido y el gas</h2>
<p class="intro">Un líquido por debajo de la temperatura central baja la temperatura corporal cuando se administra al paciente. [[K6 s. 66]]</p>
<div class="viz"><div class="viz-head"><h3>Siga la línea desde el calentador hasta el paciente</h3></div><div data-viz="fk04b_hat"></div><p class="viz-cap" aria-live="polite"></p></div>
<p>Un paciente que se mantiene caliente compensa fácilmente la pérdida de energía que supone la infusión de un pequeño volumen de líquido. [[K6 s. 66]] Si se va a administrar un volumen grande a un paciente que se enfría bajo anestesia, el líquido debe calentarse aproximadamente hasta la temperatura central. [[K6 s. 66]]</p>
<div class="card"><h3>Dos preguntas al montar la línea</h3><ol><li>Considerando a la vez el volumen que se va a administrar y la temperatura del paciente, ¿puede este compensar esa pérdida de calor? [[K6 s. 66]]</li><li>Si se tiene en cuenta que al calentar el líquido también se calienta el gas, ¿dónde se coloca la trampa en el trayecto de la burbuja que aumenta de tamaño mientras avanza hacia el paciente? [[K6 s. 66]]</li></ol></div>
<p>El calentador también calienta el gas del líquido y, según la ley de Charles, el volumen de las burbujas aumenta. [[K6 s. 66]] Por eso la trampa de burbujas suele situarse después del calentador, en el sentido del flujo. [[K6 s. 66]]</p>
</section>
<section class="wrap blk ders-sec" id="fk04b-mekanik">
<h2>Medición por dilatación</h2>
<p class="intro">Una propiedad termométrica es una propiedad física que varía con la temperatura de forma conocida y coherente. [[K6 s. 66]]</p>
<div class="viz"><div class="viz-head"><h3>¿Qué parte conserva la lectura en el termómetro de vidrio?</h3></div><div data-viz="fk04b_cam"></div><p class="viz-cap" aria-live="polite"></p></div>
<p>Una relación sencilla y preferiblemente lineal facilita la medición, pero también se puede medir la temperatura con un sensor no lineal como el termistor. [[K6 s. 66]]</p>
<div class="tbl-wrap"><table class="tbl"><thead><tr><th>Termómetro</th><th>Propiedad que indica la temperatura</th></tr></thead><tbody>
<tr><td>De bulbo de vidrio</td><td>Expansión del líquido [[K6 s. 66]]</td></tr><tr><td>Lámina bimetálica</td><td>Expansión del sólido [[K6 s. 66]]</td></tr>
<tr><td>Bourdon</td><td>Variación de la presión del gas [[K6 s. 66]]</td></tr><tr><td>Termómetro de resistencia</td><td>Resistencia eléctrica de una bobina de hilo [[K6 s. 66]]</td></tr>
<tr><td>Termistor</td><td>Resistencia eléctrica de óxidos metálicos [[K6 s. 66]]</td></tr><tr><td>Termopar</td><td>Efecto Seebeck [[K6 s. 66]]</td></tr><tr><td>Termómetro infrarrojo</td><td>Radiación térmica [[K6 s. 66]]</td></tr>
</tbody></table></div>
<p>Al leer la tabla, identifique primero la magnitud observada: en el termómetro de vidrio se ve directamente el extremo de la columna de líquido, mientras que en el tipo Bourdon una aguja muestra el resultado mecánico de la presión del gas. [[K6 s. 66–67]] En el termómetro electrónico de resistencia, la temperatura que se muestra al usuario se obtiene convirtiendo la resistencia medida mediante una relación de calibración. [[K6 s. 68]]</p>
<p><b>Termómetro de vidrio.</b> Se usa en la boca, la axila y el recto; antes contenía mercurio y hoy contiene un líquido a base de alcohol. [[K6 s. 66–67]] La expansión lineal con la temperatura es solo el 1–2% del volumen total, por lo que el cuerpo de vidrio se fabrica de modo que amplíe la fina columna de líquido. [[K6 s. 66–67]]</p>
<p>El estrechamiento a la salida del bulbo permite leer la columna después de retirar el termómetro del paciente; para devolver el líquido al bulbo hay que sacudir el termómetro. [[K6 s. 67]] Es de estructura simple y barato, pero frágil, poco sensible y de respuesta lenta. [[K6 s. 67]]</p>
<div class="viz"><div class="viz-head"><h3>Del bulbo a la aguja en el termómetro de Bourdon</h3></div><div data-viz="fk04b_bourdon"></div><p class="viz-cap" aria-live="polite"></p></div>
<p>En el dibujo siga dos conexiones distintas: el tubo fino que va del bulbo al interior de la esfera transmite la presión, y el brazo mecánico corto del interior de la esfera transmite a la aguja el movimiento del extremo del tubo. [[K6 s. 67]] Seguir la primera muestra dónde se detecta la temperatura; seguir la segunda, dónde se lee el resultado. [[K6 s. 67]]</p>
<p><b>Termómetro de Bourdon.</b> Se prefiere en la industria porque mide con exactitud temperaturas elevadas. [[K6 s. 67]] Cuando el gas del bulbo se calienta, su presión aumenta y este cambio se transmite por la conexión capilar al tubo de Bourdon, hueco y curvado. [[K6 s. 67]] A medida que el tubo se endereza, la conexión mecánica mueve la aguja y la temperatura se lee en la esfera calibrada. [[K6 s. 67]]</p>
<p>Su principio común con el manómetro de Bourdon es la expansión de un fluido; el bulbo puede llenarse con gas o con un líquido que se expande al calentarse. [[K6 s. 67–68]]</p>
<aside class="note plain"><b>Nota del Atlas.</b> El libro atribuye la relación presión–temperatura del gas a la ley de Charles. [[K6 s. 67]] En rigor, a volumen constante lo que se mantiene constante es el cociente entre la presión y la temperatura absoluta (ley de las presiones), mientras que la ley de Charles relaciona el volumen con la temperatura absoluta a presión constante. [[K6 s. 66–67]]</aside>
</section>
<section class="wrap blk ders-sec" id="fk04b-direnc">
<h2>De la resistencia eléctrica a la temperatura</h2>
<p class="intro">Los termómetros electrónicos suelen emplear una resistencia sensible a la temperatura o un termopar. [[K6 s. 68]]</p>
<div class="viz"><div class="viz-head"><h3>Al calentarse la sonda, ¿en qué sentido espera el cambio?</h3></div><div data-viz="fk04b_direnc"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Las curvas son esquemáticas. La pendiente muestra en qué sentido y con qué rapidez cambia la resistencia al variar la temperatura. [[K6 s. 68–69]]</p></div>
<p>Los termómetros electrónicos portátiles o integrados en el monitor del paciente son relativamente baratos, incorporan sensores de buena sensibilidad y pueden calibrarse con precisión. [[K6 s. 68]] La lectura sencilla del valor y el registro automático son especialmente útiles en la monitorización prolongada. [[K6 s. 68]]</p>
<div class="cols"><article class="card"><h3>Hilo de platino</h3><p>En el tipo electrónico más simple se mide la resistencia de una bobina de hilo fino de platino. [[K6 s. 66–68]] Como la resistencia aumenta linealmente con la temperatura, se convierte en temperatura con una ecuación de calibración sencilla. [[K6 s. 68]] La curva resistencia–temperatura del hilo tiene menor pendiente que la del termistor, por lo que el hilo es menos sensible a pequeños cambios de temperatura. [[K6 s. 68]]</p></article>
<article class="card"><h3>Termistor NTC</h3><p>Los termistores son resistencias sensibles a la temperatura. La mayoría son semiconductores fabricados con óxidos metálicos seleccionados. [[K6 s. 69]] El coeficiente de temperatura negativo (NTC) significa que la resistencia aumenta cuando la temperatura desciende. [[K6 s. 69]] El puente de Wheatstone permite medir con precisión esta resistencia. [[K6 s. 69]]</p></article></div>
<p><b>Calibración.</b> Como la relación resistencia–temperatura del termistor no es lineal, se programa en el sistema electrónico de medición la ecuación de calibración adecuada. [[K6 s. 69]] La baja masa de estas sondas, baratas, pequeñas, prácticas y capaces de medir con exactitud, les permite responder rápidamente a los cambios de temperatura. [[K6 s. 69]]</p>
<div class="card"><h3>¿«Sensible», «rápido» y «exacto» responden a la misma pregunta?</h3><ul>
<li><b>Sensibilidad.</b> ¿Cuánto cambia la resistencia ante un mismo cambio pequeño de temperatura? Al comparar el hilo de platino con el termistor se observa la pendiente de la curva resistencia–temperatura: una pendiente más pronunciada da un mayor cambio de resistencia. [[K6 s. 68]]</li>
<li><b>Tiempo de respuesta.</b> Cuando cambia la temperatura, ¿con qué rapidez la sigue la sonda? Aquí cobra importancia la pequeña masa de la sonda del termistor. [[K6 s. 69]]</li>
<li><b>Calibración.</b> ¿A qué temperatura corresponde la resistencia medida? En el hilo de platino basta una conversión lineal, mientras que el sistema electrónico del termistor tiene en cuenta la relación no lineal. [[K6 s. 68–69]]</li></ul></div>
<p><b>Colocación.</b> La sonda puede situarse en la nasofaringe, el esófago o el recto, y puede integrarse en la sonda urinaria para medir en la vejiga. [[K6 s. 69]]</p>
</section>
<section class="wrap blk ders-sec" id="fk04b-termokupl">
<h2>¿Qué diferencia de temperatura detecta el termopar?</h2>
<p class="intro">El termopar, formado por dos metales distintos, convierte la diferencia de temperatura entre las uniones de medida y de referencia en una señal eléctrica. [[K6 s. 69–70]]</p>
<div class="viz"><div class="viz-head"><h3>Si la referencia está en hielo fundente y la punta de medida se calienta</h3></div><div data-viz="fk04b_seebeck"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">En el eje vertical el voltaje está dividido por el coeficiente del par de metales; el deslizador muestra una pequeña diferencia de temperatura. [[K6 s. 69–70]]</p></div>
<p><b>Efecto Seebeck.</b> En las uniones de metales distintos, una diferencia de temperatura genera un pequeño voltaje, y si el circuito está cerrado aparece una corriente. [[K6 s. 69]] Para cambios pequeños, este voltaje es linealmente proporcional a la diferencia de temperatura. [[K6 s. 69]]</p>
<div class="card fk04b-formul"><h3>Diferencia entre las uniones</h3><p><i>V</i> = <i>S</i> · (<i>T</i><sub>medida</sub> − <i>T</i><sub>referencia</sub>) [[K6 s. 69–70]]</p><p><i>V</i> es el voltaje de Seebeck (voltios) y <i>S</i> el coeficiente de Seebeck, que depende de los dos metales elegidos (V/K); la diferencia entre las dos temperaturas se expresa en kelvin. [[K6 s. 69–70]]</p></div>
<div class="viz"><div class="viz-head"><h3>Encuentre la referencia en el circuito que mide el voltaje</h3></div><div data-viz="fk04b_devre"></div><p class="viz-cap" aria-live="polite"></p></div>
<div class="card"><h3>De la figura al cálculo · con los dos extremos a la misma temperatura</h3><p>Si coloca también la punta de medida en hielo fundente, ambas uniones están a 0 °C, la diferencia de temperatura es 0 K y el voltaje de Seebeck calculado es 0 V. [[K6 s. 69–70]] Ahora deje la referencia en el hielo y caliente solo la punta de medida: para diferencias pequeñas, duplicar la diferencia de temperatura duplica también el voltaje. [[K6 s. 69–70]]</p>
<p>Como en toda esta comparación el par de metales es el mismo, el coeficiente también lo es; por tanto, para leer el resultado no hace falta asignar un coeficiente numérico al par cobre–constantán. [[K6 s. 69–70]]</p></div>
<ul class="ozet"><li><b>Montaje clásico.</b> Una unión está en la sonda de medida y la otra se mantiene a una temperatura conocida y constante, por ejemplo a 0 °C en hielo fundente. [[K6 s. 69]] Una combinación habitual es la de cobre y constantán; el constantán es una aleación de cobre con un 40% de níquel. [[K6 s. 69]]</li>
<li><b>Compensación de la unión fría.</b> El termómetro moderno usa una sola unión de medida, y un circuito electrónico asume la función de una referencia fija de temperatura independiente. [[K6 s. 70]] Un termistor del circuito detecta la temperatura ambiente y permite corregir en consecuencia la salida del termopar. [[K6 s. 70]]</li>
<li><b>Función de la referencia.</b> Para hallar a partir del voltaje la temperatura de la punta de medida es necesario conocer también la del otro extremo. [[K6 s. 69–70]] El hielo fundente aporta ese dato como un valor fijo, mientras que el termistor que vigila el ambiente en el circuito de compensación sirve para hacer el mismo cálculo con una temperatura ambiente cambiante. [[K6 s. 69–70]]</li>
<li><b>Medición en muestras pequeñas.</b> Un termopar puede fabricarse muy pequeño y su capacidad calorífica es muy baja, de modo que puede medir rápidamente la temperatura incluso en volúmenes muy pequeños de material. [[K6 s. 70]] Bien calibrado, su exactitud puede ser alta. [[K6 s. 70]]</li></ul>
</section>
<section class="wrap blk ders-sec" id="fk04b-kulak">
<h2>La línea de visión en la medición timpánica</h2>
<p class="intro">El termómetro timpánico infrarrojo detecta la radiación que emite la membrana timpánica para estimar la temperatura del oído medio. [[K6 s. 70]]</p>
<div class="viz"><div class="viz-head"><h3>¿De dónde llega la radiación al sensor?</h3></div><div data-viz="fk04b_kulak"></div><p class="viz-cap" aria-live="polite"></p></div>
<p>La irrigación de la membrana se parece a la del hipotálamo, centro de la termorregulación, tanto por su situación como por la temperatura de la sangre; por eso la membrana es adecuada para estimar la temperatura central. [[K6 s. 70]]</p>
<p>En la figura, el inicio de la flecha indica el tejido que emite la radiación y la punta, la sonda que la recibe. [[K6 s. 70–71]] Esta distinción es importante: cuando la sonda ve el conducto, la termopila genera igualmente una señal, pero esa señal corresponde a una superficie más fría que la membrana. [[K6 s. 70–71]]</p>
<p><b>Señal.</b> La radiación infrarroja calienta la termopila del sensor y esta convierte esa energía térmica en energía eléctrica. [[K6 s. 70]] La potencia de la radiación emitida informa de la temperatura de la fuente. [[K6 s. 70]]</p>
<ul class="ozet"><li><b>Lectura falsamente baja.</b> La anatomía del oído, el cerumen acumulado, otros restos o la técnica de aplicación pueden impedir la detección de la radiación procedente de la membrana. [[K6 s. 70]]</li>
<li><b>Apuntar al objetivo.</b> Al elevar el pabellón auricular, el dispositivo puede ver directamente la membrana; en caso contrario puede detectar la radiación de la pared del conducto, que está unos 2 °C más fría. [[K6 s. 70–71]]</li>
<li><b>Al interpretar la lectura.</b> Los 2 °C aproximados describen la diferencia de temperatura entre el conducto auditivo y la membrana. [[K6 s. 70–71]] Leer solo el número de la pantalla, sin cambiar la superficie a la que apunta la sonda, no permite distinguir si la señal procede de la pared del conducto o de la membrana. [[K6 s. 70–71]]</li>
<li><b>Límite de uso.</b> Con este tipo de termómetro solo se puede medir en el oído. [[K6 s. 71]]</li></ul>
</section>
<section class="wrap blk ders-sec" id="fk04b-yasalar">
<h2>Cantidad de energía, sentido de la transferencia de calor y límite inferior de la temperatura</h2>
<p class="intro">La termodinámica estudia la relación de la energía térmica con otras formas de energía, sobre todo con el trabajo mecánico. [[K6 s. 71]]</p>
<div class="viz"><div class="viz-head"><h3>¿Qué parte del calor recibido se convierte en trabajo?</h3></div><div data-viz="fk04b_enerji"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">El sistema recibe calor y realiza trabajo; ambas proporciones se calculan respecto a la misma cantidad de calor. [[K6 s. 72]]</p></div>
<p>La temperatura, la presión y el volumen de un gas están relacionados con su energía térmica; las leyes de la termodinámica permiten predecir cómo se comportan estas variables en los procesos físicos. [[K6 s. 71]]</p>
<div class="card fk04b-formul"><h3>Primera ley · balance de energía</h3><p>Δ<i>U</i> = <i>Q</i> − <i>W</i> [[K6 s. 72]]</p><p>Δ<i>U</i> es la variación de la energía interna, <i>Q</i> el calor aportado al sistema y <i>W</i> el trabajo realizado por el sistema; los tres se expresan en julios. [[K6 s. 72]]</p></div>
<p>La energía no se crea ni se destruye: la que disminuye de una forma aparece en otra. [[K6 s. 72]] La energía total de una habitación perfectamente aislada, sin ningún intercambio con el exterior, permanece constante; esta conservación es también la base del balance de energía del cuerpo humano. [[K6 s. 71–72]]</p>
<div class="card"><h3>De la figura al cálculo · ¿adónde fue la energía?</h3><p>En el gráfico, en ambos ejes la energía se divide por el mismo calor aportado al sistema: en horizontal se lee <i>W/Q</i> y en vertical Δ<i>U/Q</i>. [[K6 s. 72]] Al dividir la primera ley por <i>Q</i>, se obtiene que la fracción del eje vertical es 1 − <i>W/Q</i>. [[K6 s. 72]]</p>
<ul><li>Si el sistema no realiza trabajo, todo el calor aportado aumenta la energía interna. [[K6 s. 72]]</li><li>Si el trabajo realizado es igual a la mitad del calor aportado, la otra mitad da el aumento de energía interna. [[K6 s. 72]]</li><li>Si el trabajo realizado es igual a todo el calor aportado, la variación de energía interna es cero, aunque por el límite del sistema hayan pasado tanto calor como trabajo. [[K6 s. 72]]</li></ul></div>
<div class="cols"><article class="card"><h3>Segunda ley · sentido de la transferencia</h3><p>El calor no pasa espontáneamente de un cuerpo frío a uno caliente. [[K6 s. 72–73]] Para bombear calor desde el interior frío de un frigorífico hacia el exterior más cálido hay que realizar trabajo y, por tanto, aportar energía. [[K6 s. 72]] La entropía es una medida del desorden, y el estado más probable es aquel en que la entropía es máxima. [[K6 s. 73]]</p></article>
<article class="card"><h3>Tercera ley · cero absoluto</h3><p>El límite inferior teórico de la escala kelvin es 0 K; al acercarse el sistema a este límite, los procesos tienden a detenerse y la entropía se aproxima a su valor mínimo. [[K6 s. 73]] Por ideales que sean las operaciones, no se alcanza el cero absoluto con un número finito de ellas. [[K6 s. 73]]</p></article></div>
<aside class="note plain"><b>Nota del Atlas.</b> El libro describe la entropía como adimensional y expresa su aumento sin condiciones. [[K6 s. 73]] En rigor, la unidad SI de la entropía termodinámica es J/K, y en un sistema aislado la entropía se mantiene constante en un proceso reversible y aumenta en uno irreversible. [[K6 s. 73]]</aside>
<p>En el ejemplo del frigorífico, plantee dos preguntas distintas: ¿adónde va el calor que sale del interior frío? y ¿qué trabajo hace posible llevarlo a un ambiente más cálido? [[K6 s. 72]] La primera cuadra el balance de energía; la segunda explica por qué el proceso no ocurre espontáneamente. [[K6 s. 72–73]]</p>
<p>En la analogía del juego de C. P. Snow, la primera ley excluye la ganancia gratuita, la segunda recuerda el aumento del desorden y la tercera cierra el camino para abandonar el juego alcanzando el cero absoluto. [[K6 s. 73]]</p>
</section>
<section class="wrap blk ders-sec" id="fk04b-gaz">
<h2>Compresión, expansión y temperatura en la válvula</h2>
<p class="intro">Cuando un gas se expande realiza trabajo; si el proceso es adiabático, como no hay intercambio de calor con el exterior, ese trabajo se obtiene de la energía interna del gas. [[K6 s. 73–74]]</p>
<div class="viz"><div class="viz-head"><h3>¿Por qué se calienta la válvula de la bomba al inflar deprisa?</h3></div><div data-viz="fk04b_pompa"></div><p class="viz-cap" aria-live="polite"></p></div>
<p>Piense en la bomba, la válvula y el neumático como un sistema: la temperatura del gas comprimido con rapidez sube, y la válvula se siente caliente al tocarla. [[K6 s. 74]] Como queda muy poco tiempo para el intercambio de calor, este breve proceso es aproximadamente adiabático; en el inflado lento, en cambio, el calor se disipa al entorno. [[K6 s. 74]]</p>
<aside class="note plain"><b>Nota del Atlas.</b> El libro considera positiva la energía que sale del sistema y escribe Δ<i>U</i> = 0 para la expansión adiabática. [[K6 s. 72–74]] En rigor, en la notación Δ<i>U</i> = <i>Q</i> − <i>W</i> son positivos el calor que entra en el sistema y el trabajo que realiza este; por tanto, en la expansión adiabática <i>Q</i> = 0 y Δ<i>U</i> = −<i>W</i>. [[K6 s. 72–74]]</aside>
<p>Antes de empezar el cálculo de la energía interna, determine qué atraviesa el límite: un sistema que no intercambia nada con el exterior no puede ganar ni perder energía. [[K6 s. 71–72]] En cambio, un sistema en el que solo se impide el paso de calor puede realizar trabajo sobre el entorno; por eso el aislamiento térmico por sí solo no demuestra que la energía interna sea constante. [[K6 s. 72–74]]</p>
<p><b>Efecto Joule–Thomson.</b> Cuando un gas pasa de alta a baja presión, su temperatura cambia, y la mayoría de los gases se enfrían en ese paso. [[K6 s. 74]]</p>
<ul class="ozet"><li><b>Botella de gas medicinal.</b> Al vaciarse la botella, la temperatura del gas que sale desciende; como el hielo que puede formarse en la válvula podría obstruir la salida, los gases se almacenan secos. [[K6 s. 74]]</li>
<li><b>Criosonda.</b> El enfriamiento, que a la salida de la botella puede plantear un problema de seguridad, es el resultado deseado en la criosonda: el gas comprimido se expande con rapidez y enfría la sonda. [[K6 s. 74]]</li>
<li><b>Máquina de anestesia.</b> Si el gas de las tuberías se comprime con rapidez desde la presión atmosférica hasta la presión de la botella, su temperatura sube. [[K6 s. 74]]</li></ul>
</section>
<section class="wrap blk ders-sec" id="fk04b-p1"><h2>Part I · Verdadero/falso múltiple</h2><p>Evalúe cada afirmación por separado.</p>
<div data-viz="mtf" data-q="fk04b-1"></div><div data-viz="mtf" data-q="fk04b-2"></div><div data-viz="mtf" data-q="fk04b-3"></div></section>
<section class="wrap blk ders-sec" id="fk04b-p2"><h2>Part II · SOE 2</h2>
<div class="card soe-soru"><h3>Pregunta inicial</h3><p>En un paciente al que administra líquidos bajo anestesia, la medición timpánica es más baja de lo esperado. ¿Cómo evaluaría la fiabilidad de la medición, qué sonda elegiría para la monitorización continua y cómo dispondría la línea de infusión?</p></div>
<h3>Esquema de respuesta</h3><ol class="iskelet">
<li>Valore la posibilidad de un enfriamiento real: los líquidos más fríos que la temperatura central quitan calor al paciente, sobre todo cuando se administran en gran volumen. [[K6 s. 66]]</li>
<li>Explique el origen de la medición: la radiación infrarroja que emite la membrana se convierte en una señal eléctrica en la termopila. [[K6 s. 70]]</li>
<li>Compruebe si la anatomía del oído o el cerumen dificultan la visión directa del tímpano. Elevar el pabellón auricular facilita que la sonda vea la membrana y no la pared del conducto, unos 2 °C más fría. [[K6 s. 70–71]]</li>
<li>Ponga un ejemplo de medición continua: la baja masa de un termistor esofágico permite una respuesta rápida y el monitor electrónico, el registro automático. [[K6 s. 68–69]]</li>
<li>Describa la línea en el sentido del flujo: si va a administrar un gran volumen de líquido a un paciente que se está enfriando, caliente el líquido hasta una temperatura próxima a la central. La trampa de burbujas suele colocarse después del calentador porque el gas se expande al calentarse. [[K6 s. 66]]</li></ol>
<div class="note"><b>Dibuje.</b> Dibuje lado a lado la sonda que ve la pared del conducto y la que ve la membrana al elevar el pabellón auricular, e indique el sentido de la radiación desde la fuente hasta el sensor. [[K6 s. 70–71]]</div>
<h3>Posibles preguntas adicionales</h3><ul><li>Si elige un termistor NTC en lugar de un hilo de platino, ¿cómo cambia la calibración?</li><li>¿Con qué circuito puede sustituir la unión de referencia del termopar?</li><li>¿Cómo se forma el hielo en la válvula de la botella?</li></ul></section>
<section class="wrap blk ders-sec" id="fk04b-ozet"><h2>Resumen</h2><ul class="ozet">
<li>La radiación es la vía por la que más calor pierde el cuerpo (40%), y el enfriamiento por el sudor depende de su evaporación. [[K6 s. 65]]</li>
<li>En la línea de infusión la burbuja que se calienta se expande; por eso la trampa suele situarse entre el calentador y el paciente. [[K6 s. 66]]</li>
<li>Los termómetros miden una propiedad que varía de forma previsible con la temperatura; en los termómetros electrónicos se usan con frecuencia sensores de buena sensibilidad como el termistor y el termopar. [[K6 s. 75]]</li>
<li>En un termopar de dos uniones, lo que genera el voltaje es la diferencia de temperatura entre las uniones. [[K6 s. 75]]</li>
<li>En la medición timpánica, recibir la radiación de la pared del conducto en lugar de la membrana puede dar un valor falsamente bajo. [[K6 s. 70–71]]</li>
<li>La variación de la energía interna se obtiene restando el trabajo realizado al calor aportado; llevar calor de lo frío a lo caliente requiere trabajo y el cero absoluto no se alcanza en un número finito de pasos. [[K6 s. 72–73]]</li>
</ul><div data-viz="tamam" data-modul="fizik" data-bolum="04b"></div>
<nav class="ders-gec"><a href="#/dersler/fizik/04a">← Calor, temperatura, transferencia de calor y radiación del cuerpo negro</a><a href="#/dersler/fizik/05a">Siguiente: Propiedades de las ondas, sonido y ondas electromagnéticas →</a></nav></section>`,
};
