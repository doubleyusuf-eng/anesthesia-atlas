VERI.sorular = VERI.sorular || {};
VERI.sorular['fk23-1'] = {
  no: 1, kok: 'Pulso, eco y barrido', kagit: 'Paper A · Física', kaynak: '[[K6 s. 378–382]]',
  onermeler: [
    {t:'Un único elemento piezoeléctrico envía el pulso y escucha el eco al mismo tiempo.', d:false, n:'El elemento produce sonido durante un instante y después interrumpe la emisión para detectar los ecos que regresan. [[K6 s. 379]]'},
    {t:'En el cálculo de la profundidad se miden juntos los tiempos de ida y de vuelta del sonido.', d:true, n:'Como el tiempo medido abarca dos trayectos, el producto de la velocidad por el tiempo se divide entre dos (2<i>d</i> = <i>v</i>·<i>t</i>). [[K6 s. 379]]'},
    {t:'Un cristal que alcanza la temperatura de Curie pierde su propiedad piezoeléctrica.', d:true, n:'Para que el cristal pueda vibrar según la corriente aplicada, debe mantenerse por debajo de esta temperatura. [[K6 s. 379]]'},
    {t:'Cuando todos los elementos de la matriz se excitan a la vez, el frente de onda es perpendicular a la cara de la sonda.', d:false, n:'Con la excitación simultánea, el frente de onda es paralelo a la cara de la matriz. [[K6 s. 380]]'},
    {t:'En el modo M, el eje horizontal muestra la amplitud del eco.', d:false, n:'El eje horizontal es el tiempo, y la intensidad del eco se representa con el brillo de la línea. [[K6 s. 382]]'}
  ]
};
VERI.sorular['fk23-2'] = {
  no: 2, kok: 'Formación de la imagen y sus límites', kagit: 'Paper A · Física', kaynak: '[[K6 s. 383–389]]',
  onermeler: [
    {t:'A medida que aumenta la frecuencia, aumenta la atenuación por unidad de trayecto en el tejido.', d:true, n:'La energía de una onda de alta frecuencia disminuye más deprisa con la distancia. [[K6 s. 384]]'},
    {t:'El límite entre dos medios con la misma impedancia acústica produce un eco intenso.', d:false, n:'Si la diferencia de impedancia es cero, la intensidad reflejada en el límite también es cero. [[K6 s. 386]]'},
    {t:'Estrechar el haz a la profundidad del objetivo mejora la resolución lateral.', d:true, n:'Que se puedan separar dos estructuras contiguas depende de la anchura del haz. [[K6 s. 388]]'},
    {t:'Cuando aumenta el diámetro de la sonda, la zona de Fresnel se extiende a mayor profundidad.', d:true, n:'La profundidad del campo cercano aumenta con el diámetro de la sonda y con la frecuencia. [[K6 s. 389]]'},
    {t:'Un ajuste de ganancia específico para la profundidad puede compensar la atenuación de los ecos tardíos.', d:true, n:'La compensación de ganancia en función del tiempo aumenta la sensibilidad del receptor a las profundidades seleccionadas. [[K6 s. 383–385]]'}
  ]
};
VERI.sorular['fk23-3'] = {
  no: 3, kok: 'Doppler, ecocardiografía y tratamiento', kagit: 'Paper A · Física', kaynak: '[[K6 s. 383]] [[K6 s. 390–392]]',
  onermeler: [
    {t:'El Doppler continuo por sí solo determina de qué profundidad procede la velocidad.', d:false, n:'El Doppler continuo detecta las velocidades a lo largo de todo el haz. Para elegir la profundidad se usa el Doppler pulsado. [[K6 s. 383]]'},
    {t:'En el flujo sanguíneo perpendicular al haz de sonido desaparece el desplazamiento de frecuencia Doppler.', d:true, n:'Si el flujo es perpendicular al haz, no se produce desplazamiento Doppler. [[K6 s. 392]]'},
    {t:'Las varices esofágicas figuran entre las contraindicaciones de la ecocardiografía transesofágica.', d:true, n:'El libro enumera las varices esofágicas, la hernia de hiato y la cirugía esofágica previa como contraindicaciones de la ETE. [[K6 s. 390]]'},
    {t:'El índice térmico indica el potencial de formar burbujas.', d:false, n:'El índice mecánico define el potencial de cavitación y el índice térmico, el de calentar el tejido. [[K6 s. 391]]'},
    {t:'En la facoemulsificación, la catarata fragmentada se elimina por aspiración.', d:true, n:'Los fragmentos emulsificados por ultrasonido con la sonda introducida por una incisión corneal se extraen por aspiración. [[K6 s. 391]]'}
  ]
};

(() => {
  const nav = [
    ['yanki','Pulso y eco'], ['prob','Corte de la sonda'], ['dizi','Dirección del haz'], ['goruntu','Modos de imagen'],
    ['doppler','Doppler'], ['zayiflama','Atenuación'], ['sinir','Límite tisular'], ['cozunurluk','Resolución'],
    ['kalp','Ventanas cardiacas'], ['tedavi','Tratamiento'], ['p1','Part I'], ['p2','Part II'], ['ozet','Resumen']
  ];
  const sekil = (id, ad, alt) => `<div class="viz"><div class="viz-head"><h3>${ad}</h3></div><div data-viz="fk23_${id}"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">${alt}</p></div>`;
  SAYFALAR['dersler/fizik/23'] = {
    grup:'dersler', eyebrow:'Física · Capítulo 23', baslik:'Ultrasonidos',
    lede:'El tiempo de retorno del eco indica la profundidad del reflector y el cambio de frecuencia del eco procedente de la sangre en movimiento aporta información sobre el flujo. [[K6 s. 378]] [[K6 s. 392]]',
    html:`<nav class="wrap ders-nav" aria-label="En esta lección">${nav.map(([id,ad],i)=>`<button type="button" data-scroll="fk23-${id}"><span>${String(i+1).padStart(2,'0')}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="fk23-yanki">
<h2>Del tiempo del eco a la profundidad</h2>
<p class="intro">La sonda emite un pulso breve de sonido y espera el eco que vuelve desde un límite. [[K6 s. 378–379]] Si se conoce la velocidad del sonido en el medio, el tiempo de espera da la distancia del límite a la sonda. [[K6 s. 378]]</p>
${sekil('yanki','¿Hasta qué profundidad llega el sonido en el mismo tiempo?','La curva se calcula a partir de la velocidad del sonido en el medio seleccionado y del tiempo de ida y vuelta del pulso. [[K6 s. 378]] [[K6 s. 387]]')}
<p>El sonido que rebota en la pared de una cueva se oye más tarde cuanto más lejos está la pared. [[K6 s. 378]] El sensor de aparcamiento de un coche que va marcha atrás emite pulsos sucesivos con el mismo principio y avisa de que se acerca un obstáculo cuando el tiempo de retorno se acorta. [[K6 s. 379]] El sonar de un submarino también localiza el fondo marino y otros vehículos mediante el eco, aunque el libro describe en este ejemplo frecuencias audibles. [[K6 s. 377]]</p>
<div class="note"><b>Cálculo de la profundidad</b><p>En la ecuación <i>d</i> = <i>c</i> · Δ<i>t</i> / 2, <i>d</i> es la distancia a la sonda (m), <i>c</i> la velocidad del sonido (m/s) y Δ<i>t</i> el tiempo transcurrido entre la emisión del pulso y la recepción del eco (s). [[K6 s. 379]] El producto es la suma de los trayectos que recorre el sonido hasta llegar al objetivo y al volver de él; el libro lo escribe como 2<i>d</i> = <i>v</i>·<i>t</i> (Ecuación 23.1). [[K6 s. 378–379]]</p></div>
<ul class="ozet">
<li><b>Frecuencia.</b> El sonido que supera los 20 000 Hz (20 kHz), el límite superior de audición del oído humano, es ultrasonido. [[K6 s. 377]] En las aplicaciones médicas se suelen usar megahercios, y 1 MHz = 10<sup>6</sup> Hz. [[K6 s. 377]] La elección de la frecuencia depende del objetivo de la exploración y de la profundidad que se quiere alcanzar. [[K6 s. 377]]</li>
<li><b>Velocidad de propagación.</b> En el tejido la velocidad es próxima a la del agua (unos 1 500 m/s), mientras que en el aire es de 330 m/s. [[K6 s. 377–378]] Aunque la velocidad real varía de un tejido a otro, los equipos diagnósticos suelen asumir 1 540 m/s para un tejido medio. [[K6 s. 378]]</li>
<li><b>Uso.</b> El ultrasonido permite detectar y medir el flujo sanguíneo, y obtener imágenes de los órganos y del feto. [[K6 s. 377]] El libro presenta como ventaja para la obtención de imágenes en el embarazo que a las energías bajas típicas del barrido diagnóstico no se observan efectos tisulares permanentes. [[K6 s. 377]] La fragmentación de un cálculo renal con energía acústica es, en cambio, un ejemplo de uso terapéutico. [[K6 s. 377]]</li></ul>
<div class="note plain"><b>Nota del Atlas.</b> El libro afirma que la velocidad del sonido aumenta al aumentar la densidad. [[K6 s. 378]] En rigor, la velocidad depende tanto de las propiedades elásticas del medio como de su densidad.</div>
<details><summary>Tarjeta de cálculo · Encuentre a mano el punto del gráfico</summary>
<p>Con el tejido medio seleccionado, lleve el control deslizante a 2 µs. El trayecto total del sonido en este tiempo es 1 540 m/s × 2 × 10<sup>−6</sup> s = 0,00308 m, es decir, 3,08 mm. [[K6 s. 378]] La distancia del límite a la sonda es la mitad: 1,54 mm. [[K6 s. 379]]</p>
<p>Sin cambiar el tiempo, seleccione agua. Con la velocidad del agua de la tabla, el mismo cálculo da 1 480 × 2 × 10<sup>−6</sup> / 2 = 0,00148 m, es decir, 1,48 mm. [[K6 s. 378]] [[K6 s. 387]] La diferencia de altura entre los dos puntos del gráfico se debe a que el mismo retardo corresponde a distancias distintas en medios distintos. [[K6 s. 378]] [[K6 s. 387]]</p>
<p>Ahora quédese en un solo medio y reduzca el tiempo a la mitad. Si la velocidad no cambia, tanto la suma de los trayectos de ida y vuelta como la profundidad calculada se reducen a la mitad. [[K6 s. 378]] La pendiente de la recta es la mitad de la velocidad del sonido. [[K6 s. 378]]</p></details>
</section>

<section class="wrap blk ders-sec" id="fk23-prob">
<h2>¿Cómo puede una misma sonda emitir pulsos y recibir ecos?</h2>
<p class="intro">El cristal piezoeléctrico convierte la excitación eléctrica en vibración mecánica y la variación de presión que vuelve del tejido en una señal eléctrica medible. [[K6 s. 379]]</p>
${sekil('prob','Examine la cara de la sonda que mira al tejido','El corte muestra la fila de elementos cerámicos y el recubrimiento externo en contacto con el tejido. [[K6 s. 380]]')}
<ul class="ozet"><li><b>Emisión.</b> Cuando la corriente pasa en un sentido, el cristal cerámico se expande; cuando pasa en el sentido contrario, se contrae. [[K6 s. 379]] Con corriente alterna este movimiento se repite a la frecuencia de la corriente y se produce sonido con gran precisión. [[K6 s. 379]] Como la energía emitida es mecánica, la interferencia con dispositivos electrónicos y campos es limitada. [[K6 s. 379]]</li>
<li><b>Límite de temperatura.</b> El cristal pierde su propiedad piezoeléctrica al alcanzar la temperatura de Curie, que suele rondar varios cientos de grados centígrados. [[K6 s. 379]]</li>
<li><b>Recepción.</b> La fase de compresión de la onda que vuelve genera una pequeña corriente, y en la fase de rarefacción el sentido de la corriente se invierte. [[K6 s. 379]] El momento, la amplitud y la frecuencia de esta corriente permiten leer las mismas características de la onda entrante. [[K6 s. 379]]</li>
<li><b>Intervalo de escucha.</b> Un solo cristal hace por turnos de altavoz y de micrófono. [[K6 s. 379]] El largo intervalo silencioso entre emisiones breves debe durar lo suficiente para que vuelva también el último eco. [[K6 s. 379]]</li></ul>
<p>La cara externa del cabezal se fabrica para ajustarse a la región anatómica que se va a explorar. [[K6 s. 380]] Un recubrimiento de caucho de silicona u otro similar, de impedancia acústica próxima a la del tejido, y la disposición del transductor dentro del cabezal aumentan la transmisión de energía al tejido. [[K6 s. 380]] La fina lámina cerámica se dimensiona para entrar en resonancia a la frecuencia objetivo. [[K6 s. 380]] Su grosor es media longitud de onda en el cristal y, según la frecuencia objetivo, puede ser del orden de 2 mm. [[K6 s. 380]]</p>
<details><summary>Siga con el dedo el camino de la energía</summary>
<p>Al emitir, empiece por el elemento cerámico. El cambio de sentido de la corriente eléctrica hace que el cristal se expanda y se contraiga sucesivamente. [[K6 s. 379]] La vibración mecánica pasa al tejido por la superficie de contacto de la sonda, y la cantidad de energía que puede pasar depende del acoplamiento acústico de esa superficie con el tejido. [[K6 s. 380]]</p>
<p>Al escuchar, siga el camino a la inversa. Cuando el eco llega a la cara de la sonda y comprime el cristal, lo que se mide ahora es una pequeña corriente eléctrica. [[K6 s. 379]] El momento en que llega la corriente entra en el cálculo de la profundidad, y su intensidad, en el brillo de la imagen. [[K6 s. 378–379]] [[K6 s. 381–382]]</p>
<p>¿Cuándo se puede enviar el segundo pulso? Si el elemento vuelve a emitir antes de que regrese el eco del límite más lejano, en ese momento no puede escuchar el eco. [[K6 s. 379]] Por eso, al valorar el intervalo de escucha no basta con pensar solo en la estructura más cercana. [[K6 s. 379]]</p></details>
</section>

<section class="wrap blk ders-sec" id="fk23-dizi">
<h2>Cambiar la dirección del haz sin mover la sonda</h2>
<p class="intro">En una sonda de matriz de fases, cada uno de los pequeños elementos alineados puede emitir sonido y recibir eco de forma independiente. [[K6 s. 380]] El orden en que se excitan los elementos determina la dirección del frente de onda resultante. [[K6 s. 380–381]]</p>
${sekil('dizi','¿En qué orden se excitan los elementos?','Arriba, siga los impulsos eléctricos que llegan a los cristales; abajo, la onda que emite cada cristal. La flecha indica el sentido de avance del frente común. [[K6 s. 380–381]]')}
${sekil('transduser3b','De la matriz de cristales al límite tisular','Gire la escena arrastrándola. Al ajustar el foco, se desplaza la sección más estrecha del haz. El pulso azul avanza y el eco naranja vuelve. [[K6 s. 380]] [[K6 s. 384–386]] [[K6 s. 388–389]]')}
<p>Si se aplica corriente a todos los elementos a la vez, las ondas esféricas se combinan por interferencia constructiva y forman un frente plano paralelo a la cara de la matriz. [[K6 s. 380–381]] Si los elementos se excitan en secuencia, la onda que sale de un extremo ha avanzado más que la del otro, y el frente común se inclina. [[K6 s. 380–381]] Cuanto mayor es el retardo entre excitaciones sucesivas, más oblicuo sale el haz. [[K6 s. 380]]</p>
<p>Al enviar pulsos sucesivos con ángulos distintos, el tejido se barre en abanico. [[K6 s. 381]] El libro explica con este principio de matriz los sistemas modernos que producen imágenes bidimensionales en el hospital. [[K6 s. 380]] Los transductores de matriz bidimensional, por su parte, pueden formar una imagen tridimensional de la estructura explorada. [[K6 s. 381]]</p>
<details><summary>Distinga el frente de onda de la dirección del haz</summary>
<p>Seleccione la excitación simultánea y observe las ondas de los dos extremos de la matriz. Como el sonido de ambos extremos parte al mismo tiempo, la distancia que alcanza es la misma. [[K6 s. 380–381]] Que el frente combinado quede paralelo a la matriz concuerda con que el sonido avance de la cara de la sonda hacia el tejido. [[K6 s. 380–381]]</p>
<p>Pase al retardo largo y localice el primer elemento excitado. Al observar en el mismo instante, la onda de este elemento ha llegado más lejos. [[K6 s. 380–381]] Para obtener una línea se elige conjuntamente la temporización de los elementos, y para pasar a la línea siguiente del abanico se cambia la temporización de la misma matriz. [[K6 s. 380–381]] Así se aprecia la relación entre el orden de los elementos en la cara de la sonda y las líneas de barrido ordenadas por ángulos en la pantalla. [[K6 s. 380–382]]</p></details>
</section>

<section class="wrap blk ders-sec" id="fk23-goruntu">
<h2>¿Cómo se muestra un eco en la pantalla?</h2>
<p class="intro">En el modo B, el más usado, el retardo del eco determina la profundidad del punto, el ángulo de barrido su posición lateral y la intensidad del eco su brillo. [[K6 s. 381–382]]</p>
${sekil('goruntu','Lea el mismo tejido en los modos A, B y M','En las pantallas esquemáticas, la posición, la intensidad del eco y el tiempo se codifican de formas distintas. [[K6 s. 381–382]]')}
<ul class="ozet"><li><b>Modo A · Eco a lo largo de una línea.</b> Un único transductor explora una línea a través del tejido. [[K6 s. 382]] Los ecos se dibujan en una sola dimensión según la profundidad, y la posición del pico indica dónde está el reflector. [[K6 s. 382]] Históricamente es el modo más antiguo y sencillo, y hoy su uso casi se ha abandonado. [[K6 s. 382]]</li>
<li><b>Modo B · Corte en un plano.</b> Una matriz lineal de elementos explora el plano, y los ecos de cada línea se convierten en píxeles de la pantalla. [[K6 s. 381–382]] El barrido puede ser lineal o en abanico (sectorial). [[K6 s. 382]] La imagen informa de la posición, la forma y la densidad de las estructuras del tejido. [[K6 s. 382]] Las coordenadas se definen como dirección lateral (X), profundidad (Y) y elevación perpendicular al plano de corte (Z). [[K6 s. 382]]</li>
<li><b>Modo M · Registro de la misma línea en el tiempo.</b> La línea unidimensional se muestrea rápidamente y de forma sucesiva, y cada muestra forma una línea vertical cuyo brillo representa la intensidad del eco. [[K6 s. 382]] Al colocar estas líneas una junto a otra de izquierda a derecha, se pueden seguir los límites entre regiones en el corazón que late. [[K6 s. 382]] A partir del desplazamiento de un límite respecto a la sonda a lo largo del tiempo se puede determinar su velocidad durante el ciclo cardiaco. [[K6 s. 382]]</li></ul>
<h3>Medición y ajuste de la imagen en pantalla</h3>
<dl class="fk23-terimler"><dt>Congelación</dt><dd>Fija la imagen para dar tiempo a la observación y a la medición, y las imágenes pueden almacenarse para la valoración diagnóstica. [[K6 s. 383]]</dd>
<dt>Ampliación (zoom)</dt><dd>Amplía la zona de interés y a la vez reduce el área visible. [[K6 s. 383]]</dd>
<dt>Cursores de medición</dt><dd>Miden la distancia entre dos puntos seleccionados, con frecuencia sobre una imagen congelada. [[K6 s. 383]]</dd>
<dt>Ganancia</dt><dd>Amplifica la señal recibida y aumenta el brillo general de la imagen, con lo que también se acentúan los artefactos. [[K6 s. 383]]</dd>
<dt>Compensación de ganancia en función del tiempo (TGC)</dt><dd>Ajusta de forma selectiva la sensibilidad del receptor para los ecos débiles que vuelven de mayor profundidad. [[K6 s. 383]]</dd></dl>
<div class="note"><b>¿Qué medición se puede hacer en una imagen congelada?</b>
<p>Si, tras localizar dos límites en un corte B, congela la imagen y coloca los cursores en esos dos puntos, lee la distancia entre ellos. [[K6 s. 382–383]] Examinar el mismo objetivo ampliado reduce el área visible, y subir la ganancia general acentúa los artefactos junto con los ecos débiles de esa zona. [[K6 s. 383]]</p>
<p>Cuando se pregunta por la velocidad de un límite valvular a lo largo del ciclo cardiaco, la información necesaria es distinta de esta distancia única: hay que seguir cómo cambia la posición del límite respecto a la sonda a medida que pasa el tiempo. [[K6 s. 382]] En el modo M, los registros sucesivos de la misma línea se colocan uno junto a otro con este fin. [[K6 s. 382]]</p></div>
<details><summary>Lea el trazado de un límite valvular</summary>
<p>Seleccione primero el modo A. De dos reflectores situados en una misma línea de barrido, el eco que vuelve más tarde da un pico más avanzado en el eje de profundidad. [[K6 s. 378]] [[K6 s. 382]] La altura del pico es la amplitud del eco, de modo que un pico más alto, por sí solo, no significa un límite más profundo. [[K6 s. 382]]</p>
<p>Al añadir en el modo B las líneas vecinas, se ve cómo se extienden estos reflectores en el corte. [[K6 s. 381–382]] Pase ahora al modo M y lea una sola línea a lo largo del tiempo. Que el eco de un límite valvular vuelva a la sonda antes o después se observa como un desplazamiento de la línea en el eje de profundidad. [[K6 s. 378]] [[K6 s. 382]]</p>
<p>Si el trazado es horizontal, la distancia del límite a la sonda es constante durante ese tiempo. [[K6 s. 382]] Si en el mismo intervalo de tiempo el cambio de profundidad es mayor, también lo es la velocidad del movimiento respecto a la sonda en ese sentido. [[K6 s. 382]] Por eso, medir entre dos puntos en un único corte B congelado y seguir este movimiento a lo largo de un ciclo cardiaco responden a preguntas distintas. [[K6 s. 382–383]]</p></details>
</section>

<section class="wrap blk ders-sec" id="fk23-doppler">
<h2>Medir el flujo con Doppler</h2>
<p class="intro">La frecuencia del sonido reflejado por la sangre en movimiento cambia, y este desplazamiento permite valorar la velocidad del flujo. [[K6 s. 383]] [[K6 s. 392]] Cuando el flujo es perpendicular al haz, no se produce desplazamiento de frecuencia. [[K6 s. 392]]</p>
${sekil('doppler','¿De qué punto del haz procede la información de velocidad?','El esquema compara la información recogida a lo largo del haz en la onda continua con el volumen de muestra del Doppler pulsado. [[K6 s. 383]]')}
<ul class="ozet"><li><b>Onda continua (CW).</b> Se obtiene información Doppler a lo largo de una línea que atraviesa el tejido, y todas las velocidades de cada instante se representan frente al eje del tiempo. [[K6 s. 383]] Esta representación temporal recuerda al modo M. [[K6 s. 383]]</li>
<li><b>Doppler pulsado.</b> El usuario define un pequeño volumen de muestra sobre la imagen bidimensional. [[K6 s. 383]] La información de velocidad de esta región se muestra en el trazado temporal, de modo que, junto con la velocidad, se sabe qué profundidad se muestrea. [[K6 s. 383]]</li>
<li><b>Doppler color.</b> Una escala de colores que representa la velocidad del flujo se superpone a la imagen en modo B. [[K6 s. 383]] En el mapa que describe el libro, el flujo que se aleja de la sonda es rojo y el que se acerca es azul. [[K6 s. 383]]</li>
<li><b>Dúplex.</b> Es la presentación simultánea de la imagen bidimensional y de la información Doppler. [[K6 s. 383]]</li></ul>
<div class="note plain"><b>Nota del Atlas.</b> El libro suele representar en rojo el flujo que se aleja y en azul el que se acerca. [[K6 s. 383]] En rigor, en el mapa predeterminado más habitual el flujo que se acerca es rojo y el que se aleja es azul, pero, como el mapa puede invertirse, la dirección se lee en la escala de color de la pantalla.</div>
<p><b>Al leer el registro.</b> El eje horizontal del modo M y el del registro de velocidades Doppler representan el tiempo, pero lo que se estudia es distinto. [[K6 s. 382–383]] En el modo M se sigue la profundidad de un límite tisular en momentos sucesivos, mientras que en el registro Doppler se leen las velocidades determinadas por el cambio de frecuencia del sonido que vuelve de la sangre en movimiento. [[K6 s. 382–383]] [[K6 s. 392]] En la presentación dúplex, el corte permite ver al mismo tiempo el contexto anatómico de esta información de velocidad. [[K6 s. 383]]</p>
<details><summary>Si un solo haz corta dos vasos, ¿a qué vaso pertenece la velocidad?</summary>
<p>En el esquema, seleccione la onda continua y compruebe que la parte resaltada del haz atraviesa ambos vasos. Las velocidades detectadas en ambos vasos pueden entrar en el mismo registro temporal. [[K6 s. 383]] Mirando solo este registro, no se puede decir a cuál de las dos profundidades pertenece una velocidad determinada. [[K6 s. 383]]</p>
<p>Al seleccionar la onda pulsada, localice el volumen resaltado en el corte bidimensional. Ahora el registro temporal muestra la velocidad muestreada en ese volumen. [[K6 s. 383]] Para ello el movimiento debe tener un componente en la dirección del haz; en un cruce exactamente perpendicular no hay desplazamiento aunque el flujo continúe. [[K6 s. 392]]</p></details>
</section>

<section class="wrap blk ders-sec" id="fk23-zayiflama">
<h2>Elección de la frecuencia y eco débil procedente de zonas profundas</h2>
<p class="intro">Cuando el pulso avanza por el tejido, su amplitud y su intensidad disminuyen. [[K6 s. 384]] Al aumentar la frecuencia, la atenuación por unidad de distancia aumenta: crece el detalle que se puede distinguir, pero disminuye la profundidad alcanzable. [[K6 s. 384]]</p>
${sekil('zayiflama','¿El objetivo está en superficie o en profundidad?','Las envolventes discontinuas muestran la amplitud de las ondas de 2 y 8 MHz. Lleve el objetivo a mayor profundidad y compare los cortes a la misma profundidad. [[K6 s. 384–385]]')}
<p>En la analogía sonora del libro, un sonido agudo lejano se entiende mejor, mientras que un sonido grave se oye desde más lejos. [[K6 s. 383–384]] En un sonido agudo caben más ciclos en el mismo tiempo. [[K6 s. 384]] También en el ultrasonido, en lugar de elegir sin más la frecuencia más alta, se consideran juntos el tamaño y la profundidad de la estructura que se va a explorar. [[K6 s. 384–385]]</p>
<p>Los transductores de diagnóstico por imagen trabajan en el intervalo de 2–19 MHz. [[K6 s. 384]] Por ejemplo, una sonda de 8 MHz no llega tan hondo como una de 2 MHz. [[K6 s. 384]] Para vasos pequeños y superficiales la elección típica es de 10 MHz, mientras que para estructuras grandes del abdomen profundo se utilizan frecuencias de 2–5 MHz. [[K6 s. 384–385]]</p>
<h3>¿Cómo se aleja la energía del haz?</h3>
<dl class="fk23-terimler">
<dt>Absorción</dt><dd>La energía sonora que absorbe el medio se transforma en calor y la temperatura del tejido sube ligeramente. [[K6 s. 384]] Según el libro, este ligero calentamiento durante la obtención de imágenes diagnósticas no llega a causar daño. [[K6 s. 377]] [[K6 s. 384]]</dd>
<dt>Dispersión</dt><dd>Cada vez que cambia la impedancia acústica, una parte de la energía se reparte en direcciones aleatorias. [[K6 s. 384]] La energía permanece en el tejido pero se aparta del haz, y la dispersión es mayor a frecuencias altas. [[K6 s. 384]]</dd>
<dt>Reflexión</dt><dd>Una parte de la onda cambia de dirección en el límite entre dos tejidos y vuelve. [[K6 s. 384]] Este fenómeno, que debilita el haz que avanza, es también el origen del eco que forma la imagen. [[K6 s. 384]]</dd>
<dt>Divergencia geométrica</dt><dd>A medida que el frente que se aleja de la fuente se ensancha, la energía se reparte por un área mayor. [[K6 s. 384]] El efecto depende de la geometría del frente y es pequeño en un frente plano. [[K6 s. 384]]</dd></dl>
<p><b>¿Qué ajuste de ganancia?</b> La ganancia general aumenta el brillo de toda la imagen y permite ajustar el contraste según las pequeñas diferencias individuales en la densidad de los tejidos. [[K6 s. 383–385]] Si solo están oscuras las estructuras profundas, resulta más selectivo amplificar los ecos que llegan tarde. [[K6 s. 385]] La TGC aplica una ganancia independiente a estas profundidades, y a pesar de la compensación automática parcial de los equipos modernos, el ajuste manual conserva su importancia. [[K6 s. 385]]</p>
<details><summary>¿Qué ajuste ayuda con un objetivo profundo oscuro?</summary>
<p>Para elegir la frecuencia, pregúntese primero si quiere ver el límite de un vaso pequeño y superficial o una estructura grande y profunda. En el primer caso, la frecuencia alta ayuda a distinguir el detalle fino; en el segundo, hace que el haz se atenúe más deprisa en el tejido. [[K6 s. 384–385]]</p>
<p>Después, observe la señal recibida. Si toda la imagen está pálida, subir la ganancia general eleva tanto los ecos superficiales como los profundos y puede reforzar también los artefactos de la imagen. [[K6 s. 383–385]] Si las estructuras superficiales ya tienen brillo suficiente, aplicar una ganancia adicional solo a las señales tardías permite ajustar de forma selectiva el contraste del tejido profundo. [[K6 s. 385]]</p>
<p>Si detrás de un cuerpo sólido hay una sombra marcada, la pregunta cambia. Si en el límite cercano se ha reflejado casi toda la energía, de las estructuras más profundas no llega ningún eco significativo que se pueda amplificar. [[K6 s. 386–387]]</p></details>
</section>

<section class="wrap blk ders-sec" id="fk23-sinir">
<h2>La diferencia de impedancia que hace visible un límite</h2>
<p class="intro">Cuando las variaciones de presión avanzan por el medio, las moléculas oscilan. [[K6 s. 385]] La impedancia acústica (<i>Z</i>) expresa la resistencia del medio a esta oscilación y, si la velocidad del sonido no cambia, es directamente proporcional a la densidad del tejido. [[K6 s. 385]]</p>
${sekil('yansima','Cambie el medio situado frente al músculo','Se muestran en porcentaje las fracciones de intensidad reflejada y transmitida en el límite. [[K6 s. 386–387]]')}
<p>En la cueva, como las impedancias del aire y de la roca son muy distintas, la mayor parte de la energía vuelve desde la roca. [[K6 s. 385]] Cuanto más se acercan las impedancias de dos tejidos, menor es la reflexión, y cuando son iguales el límite no da eco y resulta invisible. [[K6 s. 386]] En cambio, con una gran discordancia de impedancias pasa muy poco de la onda al segundo medio. [[K6 s. 385–387]]</p>
<div class="note"><b>Fracción de la intensidad reflejada</b><p><i>R</i> = [(<i>Z</i><sub>2</sub> − <i>Z</i><sub>1</sub>)/(<i>Z</i><sub>2</sub> + <i>Z</i><sub>1</sub>)]<sup>2</sup>. [[K6 s. 386]] <i>Z</i><sub>1</sub> es la impedancia del medio de donde llega la onda y <i>Z</i><sub>2</sub> la del medio más allá del límite; sus unidades son rayl (Pa·s·m<sup>−1</sup>), y <i>R</i> es la proporción de intensidad, sin unidades. [[K6 s. 386–387]] En la figura, la fracción transmitida se calcula como 1 − <i>R</i>. [[K6 s. 386]] En la figura del libro, en el límite entre músculo y aire se da 0,999 reflejado y 0,001 transmitido; para el riñón se toma <i>Z</i> = 1,62 MRayl. [[K6 s. 386]]</p></div>
<div class="tbl-wrap"><table class="tbl fk23-tablo"><caption>Velocidad del sonido e impedancia acústica de los medios [[K6 s. 387]]</caption><thead><tr><th>Medio</th><th>Velocidad (m/s)</th><th><i>Z</i> (MRayl)</th></tr></thead><tbody>
<tr><th>Aire</th><td>330</td><td>0,0004 [[K6 s. 387]]</td></tr>
<tr><th>Grasa</th><td>1 450</td><td>1,38 [[K6 s. 387]]</td></tr>
<tr><th>Agua</th><td>1 480</td><td>1,48 [[K6 s. 387]]</td></tr>
<tr><th>Sangre</th><td>1 570</td><td>1,65 [[K6 s. 387]]</td></tr>
<tr><th>Músculo</th><td>1 580</td><td>1,70 [[K6 s. 387]]</td></tr>
<tr><th>Hueso</th><td>4 000</td><td>7,80 [[K6 s. 387]]</td></tr></tbody></table></div>
<div class="note plain"><b>Nota del Atlas.</b> En el encabezado de la tabla del libro los números figuran en ×10<sup>−6</sup> rayl. [[K6 s. 387]] En rigor, estos números están en MRayl, y para pasarlos a rayl se multiplican por 10<sup>6</sup>.</div>
<h3>Las tres consecuencias clínicas de la reflexión</h3>
<ul class="ozet"><li><b>Sombra acústica.</b> Si en un límite hay reflexión casi total, llega muy poca energía a mayor profundidad y lo que hay detrás del límite no se distingue. [[K6 s. 387]] Tanto un objeto sólido, como el generador de un marcapasos, como una burbuja de aire de baja impedancia pueden producir sombra. [[K6 s. 387]] Las costillas limitan las ventanas de la ecocardiografía transtorácica, y el aire del pulmón puede tapar la imagen de las estructuras vecinas. [[K6 s. 387]]</li>
<li><b>Contraste.</b> Las burbujas pequeñas, por su fuerte reflexión, se ven como puntos blancos separados. [[K6 s. 387–388]] La administración intravenosa de microburbujas contenidas en suero salino agitado puede proporcionar contraste en la ecocardiografía. [[K6 s. 388]] El libro señala que las microburbujas pueden ayudar a identificar defectos septales en el corazón y lesiones hepáticas. [[K6 s. 388]]</li>
<li><b>Gel.</b> Si entra aire entre la sonda y la piel, casi todo el sonido rebota sin llegar al paciente. [[K6 s. 388]] La impedancia del gel acuoso es próxima a la de la piel, y al rellenar el espacio de aire aumenta notablemente la transmisión del sonido al tejido. [[K6 s. 388]]</li></ul>
<details><summary>Tarjeta de cálculo · Compare las interfaces entre sangre, músculo y hueso</summary>
<p>Entre músculo y sangre, la diferencia de impedancia es 1,70 − 1,65 = 0,05 y la suma, 3,35 MRayl. [[K6 s. 387]] La proporción de intensidad reflejada es (0,05/3,35)<sup>2</sup> ≈ 0,000223, que corresponde a cerca del 0,022% de la intensidad incidente. [[K6 s. 386–387]] Como casi toda la intensidad restante pasa al segundo medio, el eco del límite es débil. [[K6 s. 386–387]]</p>
<p>Entre músculo y hueso, la diferencia es 7,80 − 1,70 = 6,10 y la suma, 9,50 MRayl. [[K6 s. 387]] Esta vez resulta (6,10/9,50)<sup>2</sup> ≈ 0,412, es decir, cerca del 41,2% de la intensidad incidente vuelve desde el límite. [[K6 s. 386–387]] En ambos cálculos, lo que se eleva al cuadrado es el cociente entre la diferencia y la suma. [[K6 s. 386]]</p>
<p>Por último, seleccione músculo en ambos lados. Como el numerador se anula, este límite no produce un eco propio. [[K6 s. 386]] Al seleccionar aire, en cambio, la discordancia aumenta y casi toda la energía vuelve. [[K6 s. 387]] Este caso extremo permite explicar por qué es importante que no quede aire entre la sonda y la piel. [[K6 s. 388]]</p></details>
</section>

<section class="wrap blk ders-sec" id="fk23-cozunurluk">
<h2>¿Lado a lado, uno tras otro o en el tiempo?</h2>
<p class="intro">La resolución se define por la estructura más pequeña que se puede mostrar en la imagen. [[K6 s. 388]] Al separar dos estructuras vecinas, lo decisivo es en qué dirección están situadas respecto al haz. [[K6 s. 388]]</p>
${sekil('cozunurluk','¿En qué dirección permite el haz distinguir los detalles?','Los pares de objetivos y el límite entre campo cercano y lejano son esquemáticos. [[K6 s. 388–389]]')}
<dl class="fk23-terimler"><dt>Axial (profundidad)</dt><dd>Es la capacidad de distinguir dos estructuras situadas una detrás de otra sobre el eje del haz. [[K6 s. 388]] Un pulso contiene solo dos o tres ciclos, y su longitud en el espacio determina la resolución axial. [[K6 s. 388]] Cuanto mayor es la frecuencia, mejor es el detalle axial. [[K6 s. 388]]</dd>
<dt>Lateral (transversal)</dt><dd>Es la capacidad de distinguir estructuras vecinas en la dirección perpendicular al haz y paralela a la cara de la sonda. [[K6 s. 388]] El factor determinante principal es la anchura del haz, y enfocar el haz a la profundidad del objetivo reduce esa anchura y mejora la separación. [[K6 s. 388]]</dd>
<dt>Temporal</dt><dd>Se relaciona con el número de imágenes por segundo, es decir, con la frecuencia de imagen. [[K6 s. 388]] Cuando la resolución temporal es baja, el movimiento puede verse entrecortado en pantalla. [[K6 s. 388]]</dd></dl>
<p><b>Campo cercano (Fresnel).</b> En esta región delante de la sonda, la resolución de la imagen es la más alta. [[K6 s. 389]] El tamaño de las zonas depende de la anchura de la sonda y de la frecuencia de la onda y, por tanto, de su longitud de onda. [[K6 s. 389]] Cuando aumenta el diámetro de la sonda o sube la frecuencia, el campo cercano se extiende a mayor profundidad. [[K6 s. 389]]</p>
<p><b>Campo lejano (Fraunhofer).</b> Más allá del campo cercano, el haz se abre progresivamente. [[K6 s. 389]] La divergencia puede corregirse con una lente de enfoque, y en algunos sistemas modernos el usuario puede seleccionar electrónicamente el punto focal. [[K6 s. 389]]</p>
<details><summary>Para separar dos puntos, determine primero la dirección</summary>
<p>En el esquema, seleccione el par axial. El sonido llega primero al límite cercano y después al lejano, y entre los dos ecos aparece una diferencia en el tiempo de retorno. [[K6 s. 378]] [[K6 s. 388]] Para poder distinguir esta diferencia es importante la longitud que ocupa el pulso en el tejido. [[K6 s. 388]]</p>
<p>Pase al par lateral. Los objetivos están a la misma profundidad, y esta vez hace falta un haz estrecho para muestrear por separado las regiones situadas lado a lado. [[K6 s. 388]] Por eso, llevar el foco a la profundidad del objetivo puede mejorar la separación lateral. [[K6 s. 388–389]] El movimiento es otra cuestión: aunque se distingan dos límites en un solo fotograma, con fotogramas poco frecuentes el movimiento puede verse discontinuo. [[K6 s. 388]]</p>
<p>Profundizar el campo cercano y aumentar la profundidad de alcance del haz también son efectos distintos. [[K6 s. 384]] [[K6 s. 389]] Subir la frecuencia alarga la zona de Fresnel, pero aumenta la atenuación por unidad de trayecto en el tejido. [[K6 s. 384]] [[K6 s. 389]]</p></details>
</section>

<section class="wrap blk ders-sec" id="fk23-kalp">
<h2>¿Desde qué ventana se mira el corazón?</h2>
<p class="intro">La ecocardiografía es adecuada para valorar las estructuras del corazón, su función y el flujo. [[K6 s. 389–390]] Las mediciones numéricas de la velocidad de la sangre obtenidas de la señal Doppler se usan para valorar la función ventricular y valvular. [[K6 s. 389–390]]</p>
<ul class="ozet"><li><b>Ecocardiografía transtorácica (ETT).</b> La sonda se coloca desde fuera sobre la caja torácica, y las costillas limitan la visión. [[K6 s. 390]] Es adecuada para obtener imágenes de estructuras anteriores como las válvulas aórtica y pulmonar. [[K6 s. 390]] La válvula mitral y la aurícula izquierda, situadas más atrás, son más difíciles de valorar por esta vía. [[K6 s. 390]]</li>
<li><b>Ecocardiografía transesofágica (ETE).</b> La sonda se introduce por la boca hasta el esófago, por lo general con anestesia local y sedación. [[K6 s. 390]] La proximidad del esófago, en particular a la aurícula izquierda, permite ver con detalle la válvula mitral, la aurícula izquierda y su orejuela, y la aorta descendente. [[K6 s. 390]]</li>
<li><b>Anamnesis previa a la ETE.</b> En el libro, las varices esofágicas, la hernia de hiato y la cirugía esofágica previa figuran entre las contraindicaciones. [[K6 s. 390]] En este abordaje invasivo, la sonda puede lesionar las estructuras por las que pasa, y pueden producirse daño dental y perforación esofágica. [[K6 s. 390]]</li></ul>
${sekil('kalp','¿Cómo influye la posición de la sonda en qué estructuras se ven?','Se comparan de forma esquemática los objetivos de los abordajes por la pared torácica y por el esófago. [[K6 s. 390]]')}
<details><summary>Justifique la ventana para la válvula mitral</summary>
<p>Seleccione primero la ventana de ETT. Al acercarse desde la caja torácica, gran parte del haz que incide sobre una costilla vuelve, y el tejido cardiaco situado detrás de esa línea no se distingue. [[K6 s. 387]] Aunque se mire desde una ventana adecuada para las estructuras anteriores, resulta más difícil visualizar la aurícula izquierda y la válvula mitral por su posición posterior. [[K6 s. 390]]</p>
<p>Al pasar a la ETE, indique el camino que sigue la sonda y junto a qué estructura queda. El cabezal situado en el esófago, por su proximidad a la aurícula izquierda, ofrece una visión detallada de la orejuela auricular y de la válvula mitral. [[K6 s. 390]] El precio de esta ventana es un procedimiento invasivo: esperar una mejor visión no elimina las contraindicaciones relacionadas con el paso de la sonda por el esófago ni la posibilidad de lesión. [[K6 s. 390]]</p></details>
</section>

<section class="wrap blk ders-sec" id="fk23-tedavi">
<h2>Energía sonora, calentamiento y cavitación</h2>
<p class="intro">Mientras que en el barrido diagnóstico la energía se mantiene baja, las ondas sonoras de alta energía pueden producir efectos mecánicos y térmicos marcados en el tejido. [[K6 s. 390–392]] La onda transporta energía en el medio, no masa. [[K6 s. 391]]</p>
${sekil('kavitasyon','¿Qué le ocurre a la burbuja cuando cambia la presión?','El crecimiento de la burbuja en el líquido y su colapso cerca del límite se muestran en fases sucesivas. [[K6 s. 390–391]]')}
<p>Que un sonido fuerte haga vibrar una ventana o la bebida de un vaso, o que un sonido agudo pueda romper el cristal, es un ejemplo de transferencia de energía sonora a un objeto. [[K6 s. 390]] En un ciclo sonoro, a un pico de alta presión le sigue un valle de baja presión. [[K6 s. 390]] Si se agrandan el pico y el valle, aumenta la oscilación de presión en el medio; si se cambia la forma de onda y se acentúa el paso del pico al valle, la presión cambia más deprisa. [[K6 s. 390]]</p>
<p><b>La cavitación acústica</b> es la formación de burbujas en un líquido por una presión muy baja en el ultrasonido de alta energía, y el colapso de esas burbujas cuando la presión vuelve a cambiar. [[K6 s. 390–391]] Cuando la presión local cae por debajo de la presión de vapor del líquido, se forma una burbuja que crece y después puede colapsar con violencia. [[K6 s. 390–391]]</p>
<dl class="fk23-terimler"><dt>Potencia acústica</dt><dd>Es la energía sonora transportada por unidad de tiempo: <i>P</i> = <i>E</i>/Δ<i>t</i> (julios/segundo, vatios). [[K6 s. 390]]</dd>
<dt>Intensidad</dt><dd>Es la potencia por unidad de área: <i>I</i> = <i>P</i>/<i>A</i>, donde <i>A</i> es el área (m²) e <i>I</i> expresa la densidad de potencia (W/m²). [[K6 s. 391]]</dd>
<dt>Índice térmico e índice mecánico</dt><dd>El índice térmico indica el potencial de elevar la temperatura del tejido, y el índice mecánico, el de producir cavitación. [[K6 s. 391]]</dd></dl>
<div class="note"><b>Tarjeta de cálculo · ¿En qué caso se aplica la misma energía de forma más intensa?</b>
<p>Si dos pulsos de sonido transportan la misma energía en el mismo tiempo, sus potencias acústicas son iguales. [[K6 s. 390]] Si se mantiene la potencia y se reduce a la mitad el área en la que se concentra el sonido, la potencia por unidad de área se duplica: <i>P</i>/(<i>A</i>/2) = 2<i>P</i>/<i>A</i>. [[K6 s. 391]] Lo que cambia en esta comparación no es la energía total, sino su distribución en el área. [[K6 s. 390–391]]</p>
<p>Esta vez mantenga el área y administre la misma energía en el doble de tiempo. La energía transportada por unidad de tiempo, y con ella la potencia media y la intensidad media, se reduce a la mitad. [[K6 s. 390–391]] Para distinguir ambos casos al describir la transferencia de energía, indique si ha variado el tiempo o el área. [[K6 s. 390–391]]</p></div>
<h3>Dónde se usa la energía</h3>
<ul class="ozet"><li><b>Ultrasonido focalizado.</b> El haz puede enfocarse en un área del tamaño de la cabeza de un alfiler. [[K6 s. 391]] El libro indica que el ultrasonido focalizado de baja y de alta intensidad puede usarse para la ablación y la destrucción de tumores, por ejemplo en el cáncer de próstata. [[K6 s. 391]]</li>
<li><b>Litotricia por ondas de choque.</b> Si una burbuja colapsa justo al lado de un cálculo renal, la onda de choque de alta velocidad que se genera ejerce fuerza sobre la superficie del cálculo. [[K6 s. 391]] Este efecto puede bastar para fragmentar el cálculo en trozos que se eliminan por vía natural. [[K6 s. 391]]</li>
<li><b>Facoemulsificación.</b> En la cirugía de catarata se introduce una sonda fina por una pequeña incisión en la córnea. [[K6 s. 391]] El ultrasonido que emite la sonda emulsifica la catarata, y los fragmentos se extraen por aspiración. [[K6 s. 391]]</li>
<li><b>Liposucción.</b> Una varilla de ultrasonido colocada en el tejido adiposo hace vibrar con rapidez las células grasas. [[K6 s. 391]] Cuando se rompen las paredes celulares, la grasa licuada se aspira y se elimina junto con el disolvente inyectado. [[K6 s. 391]]</li>
<li><b>Nebulizador ultrasónico.</b> Se deja caer agua sobre un transductor que emite ultrasonido a 1–3 MHz y se forman gotitas de 1–2 µm de diámetro. [[K6 s. 391]]</li></ul>
<details><summary>¿La burbuja es un punto blanco en la imagen o un efecto mecánico sobre el cálculo?</summary>
<p>En el estudio de contraste, lo que se pregunta es con qué intensidad refleja el sonido la burbuja administrada a la circulación. [[K6 s. 387–388]] Los puntos blancos que se acentúan en la ecocardiografía se deben a esta reflexión. [[K6 s. 387–388]] En la litotricia, en cambio, el hecho decisivo no es que se detecte una burbuja en la imagen, sino que colapse cerca del cálculo. [[K6 s. 391]]</p>
<p>En el esquema, avance de la primera fase a la última. Describa primero por debajo de qué umbral cae la presión local del líquido y, después, cómo llega la energía a la superficie del cálculo cuando la presión vuelve a cambiar. [[K6 s. 390–391]] El efecto capaz de fragmentar el cálculo se relaciona con la onda de choque de alta velocidad que produce el colapso. [[K6 s. 391]]</p></details>
</section>

<section class="wrap blk ders-sec" id="fk23-p1"><h2>Part I · Verdadero/falso múltiple</h2>
<div class="viz"><div data-viz="mtf" data-q="fk23-1"></div></div>
<div class="viz"><div data-viz="mtf" data-q="fk23-2"></div></div>
<div class="viz"><div data-viz="mtf" data-q="fk23-3"></div></div></section>
<section class="wrap blk ders-sec" id="fk23-p2"><h2>Part II · SOE 2 · Medición clínica y equipos</h2>
<div class="card soe-soru"><span class="tag basic">Pregunta inicial</span><p>Va a visualizar un vaso y determinar la velocidad de la sangre en su interior. ¿Cómo elige la sonda? Explique cómo obtiene el equipo las mediciones de profundidad y de velocidad.</p></div>
<h3>Esquema de respuesta</h3><ol class="iskelet">
<li>En un vaso superficial, una frecuencia típica de 10 MHz da buen detalle; para un objetivo más profundo se elige una frecuencia más baja. [[K6 s. 384–385]]</li>
<li>El gel elimina el espacio de aire y aumenta la transmisión del sonido a la piel. [[K6 s. 388]] El cristal emite un pulso breve y escucha los ecos. [[K6 s. 379]]</li>
<li>La profundidad se calcula multiplicando el tiempo de ida y vuelta por la velocidad media en el tejido y dividiendo entre dos. [[K6 s. 378–379]] En el modo B, el píxel determinado por el ángulo y la profundidad se ilumina según la intensidad del eco que vuelve. [[K6 s. 381–382]]</li>
<li>En la imagen bidimensional se elige un volumen de muestra dentro del vaso, y el Doppler pulsado muestra en el tiempo la velocidad de la sangre en ese volumen. [[K6 s. 383]] Si el flujo es perpendicular al haz, desaparece el desplazamiento de frecuencia. [[K6 s. 392]]</li></ol>
<div class="note"><b>Dibuje.</b> Dibuje una sonda, un límite tisular y, entre ellos, flechas de ida y de vuelta. [[K6 s. 378]] En el mismo dibujo, coloque en el eje del tiempo la emisión del pulso y el retorno del eco, y explique por qué en el cálculo de la profundidad el tiempo se divide entre dos. [[K6 s. 378–379]]</div>
<details><summary>Posibles preguntas adicionales</summary><ul><li>¿Cómo aumenta los ecos profundos sin afectar a los superficiales? [[K6 s. 385]]</li><li>¿Por qué es difícil ver la estructura que está detrás de una costilla? [[K6 s. 387]]</li><li>¿Qué modo utiliza para seguir el movimiento del borde de una válvula durante el latido cardiaco? [[K6 s. 382]]</li><li>¿Con qué índices distingue los efectos térmicos y mecánicos del ultrasonido en el tejido? [[K6 s. 391]]</li></ul></details></section>
<section class="wrap blk ders-sec" id="fk23-ozet"><h2>Resumen</h2><ul class="ozet">
<li>El retardo del eco da la profundidad, y su intensidad, el brillo del píxel del modo B. [[K6 s. 378]] [[K6 s. 381–382]]</li>
<li>La frecuencia alta aumenta el detalle pero reduce la profundidad de alcance, y una gran discordancia de impedancias puede ensombrecer las estructuras más profundas. [[K6 s. 384–387]]</li>
<li>El Doppler pulsado mide la velocidad en un volumen seleccionado, y el flujo perpendicular al haz no produce desplazamiento de frecuencia. [[K6 s. 383]] [[K6 s. 392]]</li>
<li>La energía sonora focalizada puede actuar sobre el tejido, y el colapso de burbujas cerca de un cálculo puede contribuir a su fragmentación. [[K6 s. 390–391]]</li></ul>
<div data-viz="tamam" data-modul="fizik" data-bolum="23"></div>
<nav class="ders-gec" aria-label="Entre lecciones"><a href="#/dersler/fizik/22">← Procesamiento, almacenamiento y presentación de señales</a><a href="#/dersler/fizik/24">Siguiente: Láseres →</a></nav></section>`
  };
})();
