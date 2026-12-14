VERI.sorular = VERI.sorular || {};
VERI.sorular['fk21a-1'] = {
  no: 1, kok: 'Estructura y energía del condensador y su comportamiento en CA/CC', kagit: 'Paper A · Física', kaynak: '[[K6 s. 345–347]]',
  onermeler: [
    { t: 'En un condensador de placas paralelas, la capacitancia disminuye al reducirse la distancia entre las placas.', d: false, n: 'La capacitancia aumenta al crecer el área de las placas y al disminuir la distancia entre ellas. [[K6 s. 346]]' },
    { t: 'La energía eléctrica almacenada en un condensador es proporcional al cuadrado de la tensión aplicada (E = ½·C·V²).', d: true, n: 'La energía almacenada se calcula con la fórmula E = ½·C·V² = ½·Q·V. [[K6 s. 347]]' },
    { t: 'Un condensador totalmente cargado impide el paso continuo de corriente en un circuito de corriente continua (CC).', d: true, n: 'Como el dieléctrico es aislante, el condensador bloquea la CC; en cambio, en un circuito de CA puede pasar corriente según la frecuencia y la capacitancia. [[K6 s. 347]]' },
    { t: 'Durante el funcionamiento normal, los electrones atraviesan directamente la capa dieléctrica hacia la placa opuesta.', d: false, n: 'El dieléctrico es un aislante; los electrones no pueden cruzar ese espacio, y en la práctica solo puede haber una fuga muy lenta a través de la carcasa o del dieléctrico. [[K6 s. 347]]' },
    { t: 'Cuando se desconecta del circuito de carga y se conecta a una carga externa, el condensador se descarga y pierde progresivamente la carga almacenada.', d: true, n: 'En un condensador cargado conectado al circuito, los electrones fluyen de la placa negativa a la placa positiva a través del circuito y lo descargan. [[K6 s. 346–347]]' },
  ],
};
VERI.sorular['fk21a-2'] = {
  no: 2, kok: 'Circuito del desfibrilador externo y seguridad del DEA', kagit: 'Paper A · Física', kaynak: '[[K6 s. 347–349]]',
  onermeler: [
    { t: 'El condensador del desfibrilador externo se carga directamente con la CA de la red, sin pasar por el rectificador.', d: false, n: 'El transformador elevador aumenta la tensión y el rectificador proporciona la corriente continua necesaria para cargar el condensador. [[K6 s. 348]]' },
    { t: 'El inductor del circuito alarga el tiempo de descarga del condensador hasta unos 3 milisegundos.', d: true, n: 'El inductor prolonga la descarga hasta ≈ 3 ms, de modo que durante ella pasan ≈ 30 A a través del tórax. [[K6 s. 348]]' },
    { t: 'En los desfibriladores internos basta una tensión menor para hacer llegar la misma energía al corazón.', d: true, n: 'En la aplicación directa sobre el corazón, la alta resistencia de la piel queda fuera de la trayectoria de la corriente. [[K6 s. 348]]' },
    { t: 'En los desfibriladores externos automáticos, la colocación incorrecta de los electrodos puede causar quemaduras cutáneas.', d: true, n: 'Los electrodos mal colocados pueden provocar quemaduras; además, el personal que toca al paciente o la cama conductora corre riesgo de descarga. [[K6 s. 348–349]]' },
    { t: 'El paso a parches autoadhesivos ha aumentado la seguridad del personal.', d: true, n: 'El paso a parches adhesivos ha mejorado la seguridad del personal, la precisión de la colocación y el contacto con la piel, y ha reducido las quemaduras. [[K6 s. 348]]' },
  ],
};
VERI.sorular['fk21a-3'] = {
  no: 3, kok: 'Onda bifásica, sincronización y DAI', kagit: 'Paper A · Física', kaynak: '[[K6 s. 349–351]]',
  onermeler: [
    { t: 'El desfibrilador bifásico hace pasar la corriente por el corazón en dos sentidos distintos y logra el mismo efecto con una corriente pico y una energía menores.', d: true, n: 'Con la corriente en dos sentidos se obtiene el mismo efecto con menor corriente pico y menor energía. [[K6 s. 349–350]]' },
    { t: 'En la fibrilación ventricular, la descarga debe sincronizarse obligatoriamente con la onda R del ECG.', d: false, n: 'En la FV, la descarga no necesita sincronizarse con la onda R. [[K6 s. 350]] La sincronización con la onda R se requiere en otras arritmias, como la fibrilación auricular, el aleteo auricular y la TV. [[K6 s. 350–351]]' },
    { t: 'El desfibrilador automático implantable siempre debe intentar la estimulación antitaquicardia antes de administrar una descarga.', d: false, n: 'Cuando el DAI detecta una arritmia ventricular peligrosa, puede administrar una descarga de inmediato según su algoritmo programado, o pasar a la descarga si la ATP fracasa. [[K6 s. 349]]' },
    { t: 'La única situación que obliga a sustituir el generador del DAI es el desplazamiento del electrodo.', d: false, n: 'El generador de impulsos del DAI suele sustituirse aproximadamente cada 5 años, y las descargas repetidas pueden agotar la pila antes de tiempo. [[K6 s. 349]]' },
    { t: 'La indicación más frecuente de prevención primaria con DAI es la mala función ventricular izquierda por cardiopatía isquémica (fracción de eyección del ventrículo izquierdo inferior al 30%).', d: true, n: 'La Tabla 21.1 indica como indicación más frecuente para la prevención primaria una fracción de eyección del ventrículo izquierdo inferior al 30% por cardiopatía isquémica (energía 25–40 J). [[K6 s. 351]]' },
  ],
};

(function () {
  const nav = [
    ['kapasitans', 'Capacitancia'], ['enerji', 'Carga y energía'], ['devre', 'Circuito del desfibrilador'], ['ped', 'Parches y seguridad'], ['icd', 'Dispositivo implantado'],
    ['dalga', 'Onda y sincronización'], ['p1', 'Part I'], ['p2', 'Part II'], ['ozet', 'Resumen'],
  ];
  function sekil(ad, baslik, alt) {
    return `<div class="viz"><div class="viz-head"><h3>${baslik}</h3></div><div data-viz="fk21a_${ad}"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">${alt}</p></div>`;
  }
  SAYFALAR['dersler/fizik/21a'] = {
    grup: 'dersler', eyebrow: 'Física · Capítulo 21 · Lección 21a', baslik: 'Capacitancia y desfibriladores',
    lede: 'El condensador almacena energía eléctrica en forma de carga y la libera con rapidez al conectarse a un circuito. [[K6 s. 345–347]] Los desfibriladores externos e implantables usan esta descarga controlada para restablecer la actividad eléctrica organizada del miocardio. [[K6 s. 347–350]]',
    html: `
<nav class="wrap ders-nav" aria-label="En esta lección">${nav.map(([id, ad], i) => `<button type="button" data-scroll="fk21a-${id}"><span>${i + 1}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="fk21a-kapasitans">
<h2>¿Cómo se retiene la carga entre dos placas?</h2>
<p class="intro">El condensador es un dispositivo de almacenamiento de carga formado por dos o más placas metálicas paralelas separadas por un dieléctrico aislante, como aire, papel, cera o porcelana. [[K6 s. 345]]</p>
${sekil('plaka', 'Campo entre dos placas y flujo de electrones en el circuito externo', 'Seleccione en orden las fases de carga, separación de la fuente y conexión al circuito externo. [[K6 s. 345–347]]')}
<p>Al aplicar una tensión continua, el flujo de electrones hacia las placas se denomina <b>corriente de carga</b>. [[K6 s. 345]] La placa que recibe electrones se carga negativamente, mientras que en la placa opuesta falta el mismo número de electrones y, por tanto, se genera carga positiva. [[K6 s. 345]] Cuando la tensión entre las placas alcanza la tensión aplicada por la fuente, el condensador está completamente cargado y la corriente de carga cesa. [[K6 s. 345–346]]</p>
<p>Mientras las placas se cargan, se crea un campo electrostático a través del dieléctrico y los electrones de la placa negativa son atraídos hacia la placa positiva. [[K6 s. 347]] Como no pueden atravesar el aislante intermedio, un condensador ideal desconectado del circuito externo puede conservar su carga indefinidamente. [[K6 s. 347]] En un condensador real hay una pérdida de carga muy lenta a través de la carcasa o del dieléctrico. [[K6 s. 347]]</p>
${sekil('gerilim', 'Primero la fuente, después el circuito externo', 'El gráfico tensión–tiempo es esquemático y no muestra numéricamente la duración de las fases. [[K6 s. 346–347]]')}
<p><b>Lea el gráfico.</b> El eje vertical muestra la tensión entre las dos placas. [[K6 s. 346–347]] En el tramo ascendente la fuente está conectada y la carga se acumula. [[K6 s. 345–346]] En el vértice de la curva, la tensión de las placas ha alcanzado la tensión de la fuente. [[K6 s. 346]] El tramo descendente muestra la fase en la que el condensador se conecta a una carga. [[K6 s. 346–347]]</p>
<p><b>Siga la vía de descarga.</b> Al unir las placas cargadas mediante un circuito externo, los electrones abandonan la placa negativa y llegan a la positiva a través del circuito. [[K6 s. 346]] La tensión que aumentó durante la carga disminuye durante la descarga, y la carga restante del condensador se reduce. [[K6 s. 346–347]]</p>
</section>

<section class="wrap blk ders-sec" id="fk21a-enerji">
<h2>Capacitancia, carga y energía</h2>
<p class="intro">La capacitancia indica la carga que se puede almacenar por cada voltio aplicado y se mide en faradios (F). [[K6 s. 345–347]]</p>
${sekil('kapasitor', 'Energía almacenada al variar la tensión', 'Mueva el control deslizante y observe cómo responden de forma distinta la carga y la energía del mismo condensador a la tensión. El condensador de 28,8 µF es un ejemplo derivado de los valores del libro. [[K6 s. 346–348]]')}
<ul>
<li><b>Área.</b> La capacitancia aumenta al crecer el área de las placas. [[K6 s. 346]]</li>
<li><b>Separación.</b> Con las demás características iguales, acercar las placas aumenta la capacitancia. [[K6 s. 346]]</li>
<li><b>Aislante.</b> Con la misma área y separación de las placas, la capacitancia depende también de las propiedades del dieléctrico intermedio. [[K6 s. 345–346]]</li></ul>
<div class="card fk21a-hesap"><h3>De la tensión a la carga y de la carga a la energía</h3>
<p><i>Q</i> representa la carga en culombios, <i>V</i> la tensión de las placas en voltios y <i>C</i> la capacitancia en faradios. [[K6 s. 345–347]] Como <i>C</i> = <i>Q</i>/<i>V</i>, cuando el condensador está completamente cargado, la carga almacenada es <i>Q</i> = <i>C</i>·<i>V</i>. [[K6 s. 346–347]]</p>
<p>La energía almacenada, en julios, es <i>E</i> = ½<i>C</i>·<i>V</i><sup>2</sup> o, de forma equivalente, ½<i>Q</i>·<i>V</i>. [[K6 s. 347]] Para el cálculo de la figura, si se elige un condensador que almacena 360 J a 5000 V, resulta <i>C</i> = 2 × 360 / 5000<sup>2</sup> = 28,8 µF. [[K6 s. 347–348]] En ese mismo condensador, a 3000 V la carga es de 0,0864 C y la energía de 129,6 J. [[K6 s. 346–348]]</p></div>
<details><summary>¿Almacenan todos los condensadores la misma carga a igual tensión?</summary><p>Si dos condensadores se conectan a la misma fuente y se cargan por completo, la tensión de las placas de ambos es igual a la de la fuente. [[K6 s. 345–346]] Sin embargo, el dispositivo con mayor capacitancia retiene más carga por cada voltio. [[K6 s. 346–347]] Por ello, a la misma tensión también almacena más energía. [[K6 s. 347]]</p></details>
<div class="cols"><div class="card"><h3>Corriente continua y alterna</h3><p>En un circuito de corriente continua, cuando termina la corriente de carga inicial, el condensador bloquea el paso continuo de corriente. [[K6 s. 345–347]] En un circuito de corriente alterna puede pasar cierta corriente, que depende tanto de la frecuencia como de la capacitancia. [[K6 s. 347]]</p></div>
<div class="card"><h3>Uso en fuentes de alimentación</h3><p>La fuente de alimentación de muchos aparatos electrónicos contiene condensadores grandes. [[K6 s. 347]] Cuando se interrumpe la alimentación principal, la carga almacenada se libera de forma controlada y mantiene el aparato en funcionamiento hasta que vuelve el suministro. [[K6 s. 347]]</p></div></div>
</section>

<section class="wrap blk ders-sec" id="fk21a-devre">
<h2>Circuitos de carga y descarga del desfibrilador externo</h2>
<p class="intro">El desfibrilador libera una carga eléctrica controlada y la magnitud de la descarga se expresa en unidades de energía. [[K6 s. 347]] La finalidad de la corriente que atraviesa el corazón es despolarizar una masa crítica de miocardio para terminar la arritmia y permitir que el nódulo sinoauricular recupere su función de marcapasos natural. [[K6 s. 347]]</p>
${sekil('devre', 'De la red de 240 V CA a 30 A a través del tórax', 'Cambie la posición del interruptor y siga el circuito cerrado por el que pasa la corriente. [[K6 s. 348]]')}
${sekil('defib3b', 'Carga y descarga bifásica en un corte del desfibrilador', 'Arrastre la escena para girarla. Compare el campo entre las placas y el sentido de la corriente entre los parches en las dos fases. El movimiento está ralentizado. [[K6 s. 346–350]]')}
<div class="cols"><div class="card"><h3>Lado de carga</h3>
<p>Entre la tensión alterna de 240 V de la red y la alimentación necesaria para cargar el condensador existen dos diferencias. [[K6 s. 348]] El transformador elevador sube la tensión al intervalo de 3000–5000 V y el rectificador suministra la corriente continua para la carga. [[K6 s. 348]] Cuando el gran condensador se ha cargado a la tensión fijada, la energía queda lista para descargarse a través de las palas. [[K6 s. 348]]</p></div>
<div class="card"><h3>Lado de descarga</h3><p>En el ejemplo de circuito externo del libro, la energía típica es de 360 J. [[K6 s. 348]] El inductor de la vía de descarga ralentiza la descarga, de modo que la descarga dura unos 3 milisegundos y durante ese tiempo pasan unos 30 A por el tórax. [[K6 s. 348]] En este ejemplo, el julio define la energía almacenada, el amperio la corriente que atraviesa el tórax y el milisegundo la duración de la descarga. [[K6 s. 348]]</p></div></div>
<p><b>¿Por qué importa la pared torácica?</b> Al aplicar una tensión determinada, la resistencia del tejido determina la magnitud de la corriente que lo atraviesa. [[K6 s. 347]] En la aplicación externa, la vía entre los electrodos y el corazón incluye la piel. [[K6 s. 347–348]] En el desfibrilador interno, al eliminarse la alta resistencia de la piel, basta una tensión mucho menor para llevar la misma energía al corazón. [[K6 s. 348]]</p>
<p><b>Desfibrilador de chaleco.</b> Se han desarrollado desfibriladores en forma de chaleco para pacientes con un riesgo a corto plazo de una arritmia potencialmente mortal. [[K6 s. 348]]</p>
</section>

<section class="wrap blk ders-sec" id="fk21a-ped">
<h2>Contacto con el tórax y seguridad del DEA</h2>
<p class="intro">La descarga externa se administra con dos palas sostenidas sobre el tórax o con electrodos de contacto adheridos a la piel. [[K6 s. 348]] La posición del electrodo y el grado de contacto con la piel pueden influir en el éxito de la descarga. [[K6 s. 347–348]]</p>
${sekil('defib', 'Unidad externa, cable y parches', 'Siga los cables desde la unidad hasta los electrodos de contacto y toque los números. [[K6 s. 348]]')}
<p>Sustituir las palas manuales por parches autoadhesivos ha mejorado la precisión de la colocación y la calidad del contacto con la piel. [[K6 s. 348]] También ha aumentado la seguridad del personal y han disminuido las quemaduras cutáneas. [[K6 s. 348]] El libro indica que, con este cambio, también se redujo la proporción de energía transferida al tejido. [[K6 s. 348]]</p>
<p><b>Desfibrilador externo automático (DEA).</b> La automatización permite que usuarios con experiencia limitada también realicen una intervención que salva vidas. [[K6 s. 348]] Además de hospitales y ambulancias, el libro cita como ejemplo espacios públicos como aeropuertos y centros comerciales. [[K6 s. 348]]</p>
<ul><li><b>Quemadura.</b> Si el electrodo se coloca mal, puede producirse una quemadura en la piel del paciente. [[K6 s. 349]]</li>
<li><b>Descarga al personal.</b> El contacto puede ser directo con el paciente o a través de la cama u otro objeto conductor que toque al paciente. [[K6 s. 349]]</li>
<li><b>Reconocimiento erróneo del ritmo.</b> Una descarga administrada por un diagnóstico erróneo de la arritmia puede llevar al paciente a fibrilación ventricular. [[K6 s. 349]]</li></ul>
</section>

<section class="wrap blk ders-sec" id="fk21a-icd">
<h2>¿Cómo vigila el ritmo el desfibrilador automático implantable?</h2>
<p class="intro">El desfibrilador automático implantable (DAI) es un pequeño generador de impulsos con pila que se utiliza en pacientes con alto riesgo de muerte cardiaca súbita por fibrilación ventricular (FV) o taquicardia ventricular (TV). [[K6 s. 349]]</p>
${sekil('icd', 'Cuando se detecta una arritmia ventricular', 'Cambie la respuesta elegida por el programa y compare la vía de descarga directa con la vía en la que primero se intenta la estimulación. [[K6 s. 349]]')}
<p>El generador suele colocarse en la fascia situada por delante del músculo pectoral. [[K6 s. 349]] Uno o más cables-electrodo se extienden por el sistema venoso hasta las cavidades cardiacas derechas, y el dispositivo vigila de forma continua el ritmo cardiaco a través de ellos. [[K6 s. 349]]</p>
<p>Cuando se detecta una arritmia ventricular peligrosa, el dispositivo puede administrar de inmediato una descarga o intentar terminar la arritmia con estimulación antitaquicardia (ATP), es decir, estimulando el corazón a una frecuencia mayor que la de la taquicardia. [[K6 s. 349]] Si la ATP fracasa, el dispositivo administra una descarga. [[K6 s. 349]] El algoritmo de intervención suele programarse durante la implantación y, a medida que cambia la situación clínica del paciente, puede reajustarse la especificidad para distinguir los ritmos. [[K6 s. 349]]</p>
<p>En pacientes con alto riesgo de FV, la ventaja del DAI sobre el desfibrilador externo es que puede aplicar sin demora la intervención que salva la vida; por ello es más eficaz en estos pacientes. [[K6 s. 349]] El generador de impulsos suele tener que sustituirse aproximadamente cada cinco años. [[K6 s. 349]]</p>
<ul><li><b>Descarga inapropiada.</b> El daño del cable-electrodo, la clasificación errónea de una arritmia auricular o, en ocasiones, una interferencia externa pueden provocar descargas que causan dolor y angustia al paciente. [[K6 s. 349]]</li>
<li><b>Descargas repetidas.</b> El miocardio puede sufrir un daño permanente y, si la pila se agota antes de tiempo, el dispositivo puede dejar de funcionar. [[K6 s. 349]]</li>
<li><b>Largo plazo.</b> La superficie de los electrodos puede recubrirse de tejido, los electrodos pueden desplazarse o, en casos extremos, producir un desgarro del miocardio. [[K6 s. 349]]</li></ul>
</section>

<section class="wrap blk ders-sec" id="fk21a-dalga">
<h2>Ondas monofásica y bifásica y tipos de desfibrilador</h2>
<p class="intro">La onda bifásica hace pasar la corriente por el corazón en dos sentidos y logra el mismo efecto desfibrilador con una corriente pico y una energía menores. [[K6 s. 349–350]]</p>
${sekil('dalga', 'Ondas de corriente–tiempo monofásica y bifásica', 'Compare las ondas esquemáticas por separado o superpuestas. En la curva de ejemplo del libro, la descarga monofásica (200 J) alcanza un pico de ≈ 45 A; la bifásica (150 J) empieza en ≈ 30 A, pasa a ≈ −15 A a los ≈ 5 ms y termina a los ≈ 10 ms. [[K6 s. 350]]')}
<p>El desfibrilador monofásico funciona mediante la descarga del condensador en un solo sentido. [[K6 s. 349]] El método <b>bifásico</b>, desarrollado en un principio para prolongar la vida de la pila y reducir el daño miocárdico en los DAI, está ahora muy extendido también en los dispositivos externos. [[K6 s. 349]] Los dispositivos avanzados estiman la impedancia corporal y ajustan en consecuencia la tensión de la descarga; combinada con la onda bifásica, esta característica reduce la probabilidad de daño miocárdico. [[K6 s. 350]]</p>
<p><b>Lea la curva.</b> El eje horizontal muestra el tiempo y el vertical, la corriente que atraviesa el corazón. [[K6 s. 349–350]] La curva monofásica permanece a un solo lado del eje del tiempo, mientras que la segunda parte de la bifásica pasa al lado opuesto del eje. [[K6 s. 349–350]] Este paso indica que la corriente cambia de sentido dentro de la misma descarga. [[K6 s. 349–350]] Al comparar las corrientes pico, observe la mayor distancia de cada curva respecto a la línea cero. [[K6 s. 350]]</p>
<p><b>Sincronización.</b> En la fibrilación ventricular, la descarga no necesita hacerse coincidir con un momento concreto del ciclo cardiaco. [[K6 s. 350]] El libro indica que, en las demás arritmias, el dispositivo se programa para administrar la descarga <b>sincronizada con la onda R del ECG</b>. [[K6 s. 350]] Si el momento es erróneo, la intervención puede fracasar o la descarga puede desencadenar una arritmia más grave, incluida la fibrilación ventricular. [[K6 s. 350]]</p>
<p><b>Lea la tabla.</b> En las dos primeras filas, la descarga puede aplicarse desde el exterior con los mismos medios, pero la indicación y el intervalo de energía son distintos. [[K6 s. 350–351]] En el grupo electivo se incluye la cardioversión con corriente continua sincronizada con la onda R para la fibrilación auricular, el aleteo auricular y la taquicardia ventricular. [[K6 s. 350–351]] La aplicación directa durante la cirugía cardiaca y el dispositivo colocado de forma permanente se muestran en filas separadas. [[K6 s. 351]]</p>
<div class="tbl-wrap"><table class="tbl fk21a-tablo"><caption>Tabla 21.1 · Tipos de desfibrilador, indicaciones y niveles de energía [[K6 s. 350–351]]</caption><thead><tr><th>Tipo</th><th>Indicación</th><th>Vía de aplicación</th><th>Energía (J)</th></tr></thead><tbody>
<tr><th scope="row">Desfibrilador de urgencia</th><td data-alan="Endikasyon">Cualquier arritmia que cause deterioro hemodinámico</td><td data-alan="Uygulama">Parche externo / palas</td><td data-alan="Enerji">200–360 J [[K6 s. 350]]</td></tr>
<tr><th scope="row">Cardioversión electiva con corriente continua sincronizada</th><td data-alan="Endikasyon">Fibrilación auricular, aleteo auricular, taquicardia ventricular</td><td data-alan="Uygulama">Parche externo / palas</td><td data-alan="Enerji">50–360 J [[K6 s. 350–351]]</td></tr>
<tr><th scope="row">Directamente sobre el corazón</th><td data-alan="Endikasyon">Durante la cirugía cardiaca</td><td data-alan="Uygulama">Palas internas</td><td data-alan="Enerji">5–50 J [[K6 s. 351]]</td></tr>
<tr><th scope="row">Implantable (DAI)</th><td data-alan="Endikasyon">Prevención primaria: con mayor frecuencia, fracción de eyección del ventrículo izquierdo inferior al 30% en la cardiopatía isquémica · Prevención secundaria: con mayor frecuencia, pacientes que han presentado TV o FV y que tienen deterioro hemodinámico o disfunción ventricular izquierda</td><td data-alan="Uygulama">Implantado como un marcapasos normal</td><td data-alan="Enerji">25–40 J [[K6 s. 351]]</td></tr>
</tbody></table></div>
<p><b>Distinga dos grupos de pacientes en la fila del DAI.</b> En el ejemplo de prevención primaria del libro, la selección se basa en la disfunción del ventrículo izquierdo debida a cardiopatía isquémica. [[K6 s. 351]] En el ejemplo de prevención secundaria, el paciente ha tenido antes una TV o una FV, y la valoración incluye el deterioro hemodinámico o la mala función del ventrículo izquierdo. [[K6 s. 351]] La tabla ofrece los ejemplos más frecuentes y remite a la guía NICE para la lista completa de indicaciones. [[K6 s. 351]]</p>
</section>

<section class="wrap blk ders-sec" id="fk21a-p1"><h2>Part I · ¿Verdadero o falso?</h2><p>Valore cada afirmación de forma independiente.</p>
<div data-viz="mtf" data-q="fk21a-1"></div><div data-viz="mtf" data-q="fk21a-2"></div><div data-viz="mtf" data-q="fk21a-3"></div></section>

<section class="wrap blk ders-sec" id="fk21a-p2"><h2>Part II · SOE 2</h2>
<div class="card soe-soru"><h3>Medición clínica y equipamiento</h3><p>Explique el circuito eléctrico de un desfibrilador externo con sus componentes principales. ¿Por qué el circuito incluye un rectificador y un inductor, y qué ventaja ofrece la onda bifásica frente a la monofásica? [[K6 s. 348–350]]</p></div>
<h3>Esquema de respuesta</h3><ol class="iskelet">
<li><b>Alimentación y ajuste de la tensión.</b> La tensión de red de 240 V CA se eleva a 3000–5000 V con un transformador elevador y se convierte en CC al pasar por el rectificador. [[K6 s. 348]]</li>
<li><b>Almacenamiento de energía.</b> El gran condensador almacena carga y mantiene lista para la descarga la energía típica de 360 J (<i>E</i> = ½<i>CV</i>²). [[K6 s. 347–348]]</li>
<li><b>Función del inductor.</b> El inductor de la vía de descarga prolonga la descarga hasta ≈ 3 ms y hace que a través del tórax circule una corriente controlada de ≈ 30 A. [[K6 s. 348]]</li>
<li><b>Onda bifásica.</b> La corriente cambia de sentido y se reducen la corriente pico y la energía necesarias para el mismo efecto. [[K6 s. 349–350]] En los dispositivos avanzados, la tensión también se ajusta según la estimación de la impedancia. [[K6 s. 350]]</li>
<li><b>Sincronización y seguridad.</b> Fuera de la FV, la sincronización con la onda R es imprescindible; los parches adhesivos mejoran el contacto y la seguridad del personal. [[K6 s. 348]] [[K6 s. 350]]</li>
</ol>
<p class="note"><b>Dibuje.</b> Dibuje el circuito del desfibrilador, con el rectificador y una fuente de 3000–5000 V en el lado de carga, el condensador conmutable en el centro, y en el lado de descarga el inductor, el interruptor de los parches y los parches del paciente, junto con la curva corriente–tiempo bifásica. [[K6 s. 348]] [[K6 s. 350]]</p>
<p><b>Preguntas adicionales.</b> ¿Qué tres factores determinan la capacitancia? Indique los intervalos de energía de la desfibrilación de urgencia, la cardioversión electiva, la desfibrilación interna y las descargas del DAI. ¿Por qué mecanismos puede un DAI administrar una descarga inapropiada? [[K6 s. 346]] [[K6 s. 349–351]]</p></section>

<section class="wrap blk ders-sec" id="fk21a-ozet"><h2>Resumen</h2><ul class="ozet">
<li>El condensador almacena la carga como <i>Q</i> = <i>C</i>·<i>V</i> y la energía como <i>E</i> = ½<i>CV</i>² = ½<i>QV</i>; bloquea la CC y deja pasar la CA según la frecuencia y la capacitancia. [[K6 s. 346–347]]</li>
<li>El desfibrilador externo utiliza un condensador cargado con CC de 3000–5000 V y un inductor que ralentiza la descarga a ≈ 3 ms (≈ 30 A, típicamente 360 J). [[K6 s. 348]]</li>
<li>Los parches autoadhesivos, frente a las palas, mejoran la seguridad del personal y el contacto con la piel y reducen las quemaduras. [[K6 s. 348]]</li>
<li>La desfibrilación bifásica actúa en dos sentidos con una corriente pico menor; los dispositivos avanzados ajustan la tensión según la impedancia corporal. [[K6 s. 349–350]]</li>
<li>Fuera de la FV, la descarga debe sincronizarse con la onda R; las palas internas usan 5–50 J y los DAI, 25–40 J. [[K6 s. 350–351]]</li>
</ul>
<div data-viz="tamam" data-modul="fizik" data-bolum="21a"></div>
<nav class="ders-gec"><a href="#/dersler/fizik/20">← Descarga eléctrica, puesta a tierra, microshock y electrocirugía</a><a href="#/dersler/fizik/21b">Siguiente: Potenciales biológicos: ECG, EMG, EEG y marcapasos →</a></nav></section>`,
  };
})();
