VERI.sorular = VERI.sorular || {};
VERI.sorular['fk11a-1'] = {
  no: 1, kok: 'Muestreo del circuito respiratorio', kagit: 'Paper A · Física', kaynak: '[[K6 s. 195–197]]',
  onermeler: [
    { t: 'En el flujo principal, el gas de muestra se transporta al monitor por una línea fina.', d: false, n: 'El detector de flujo principal mide el gas en el circuito y envía los datos al monitor por cable. [[K6 s. 195]]' },
    { t: 'El módulo de flujo lateral permite conectar en serie el analizador de oxígeno y el analizador de infrarrojos.', d: true, n: 'Al estar el módulo lejos del circuito, hay espacio para los dos analizadores. [[K6 s. 196]]' },
    { t: 'En el flujo lateral, la trampa de agua se sitúa después del módulo de medición de gases.', d: false, n: 'La trampa de agua está justo antes del módulo e impide que el agua condensada llegue al analizador. [[K6 s. 196]]' },
    { t: 'La mezcla de gases en la línea de muestreo puede reducir la precisión de la medición.', d: true, n: 'Los gases pueden mezclarse en la línea de muestreo, lo que da lugar a datos menos precisos. [[K6 s. 196–197]]' },
    { t: 'El espacio muerto que añade el adaptador de flujo principal carece de importancia clínica también en los niños.', d: false, n: 'Un pequeño aumento del espacio muerto puede ser relevante en niños o en pacientes con volúmenes pulmonares reducidos. [[K6 s. 196]]' },
  ],
};
VERI.sorular['fk11a-2'] = {
  no: 2, kok: 'Analizador de gases por infrarrojos', kagit: 'Paper A · Física', kaynak: '[[K6 s. 197–198]]',
  onermeler: [
    { t: 'El pico de absorción selectiva del dióxido de carbono está en 4,28 µm.', d: true, n: 'A esta longitud de onda, la absorción del CO₂ es lo bastante marcada como para medirse. [[K6 s. 197]]' },
    { t: 'Se usa vidrio en la ventana de la muestra porque deja pasar los infrarrojos.', d: false, n: 'El vidrio absorbe los infrarrojos, por lo que la ventana requiere un material transparente a los infrarrojos como el zafiro. [[K6 s. 198]]' },
    { t: 'El ensanchamiento por colisión también puede modificar la longitud de onda del pico.', d: true, n: 'La interacción entre las moléculas de la mezcla ensancha el pico y puede desplazar su posición. [[K6 s. 197]]' },
    { t: 'El fotodetector mide la intensidad de la radiación que atraviesa la cámara.', d: true, n: 'La radiación que queda tras la absorción por el gas de muestra llega al detector. [[K6 s. 198]]' },
    { t: 'La función principal de la cámara paralela con aire es recoger el agua de la línea de muestreo.', d: false, n: 'La cámara paralela sirve para compensar las variaciones de intensidad de la fuente de luz. [[K6 s. 198]]' },
  ],
};
VERI.sorular['fk11a-3'] = {
  no: 3, kok: 'Lectura del capnograma', kagit: 'Paper A · Física', kaynak: '[[K6 s. 198–199]]',
  onermeler: [
    { t: 'El EtCO₂ es la media de las concentraciones medidas a lo largo de la meseta espiratoria.', d: false, n: 'El monitor toma el valor máximo de la curva como EtCO₂. [[K6 s. 199]]' },
    { t: 'La mezcla en la cámara de muestra influye en que el ascenso espiratorio adopte forma de S.', d: true, n: 'La mezcla en la cámara es lo que más contribuye al tiempo de ascenso. [[K6 s. 199]]' },
    { t: 'La línea de base D–E se mantiene hasta el final de la inspiración.', d: true, n: 'Tras el descenso C–D, la línea de base permanece plana durante el resto de la inspiración. [[K6 s. 199]]' },
    { t: 'La presión parcial de CO₂ puede mostrarse en kPa.', d: true, n: 'La presión parcial puede expresarse en mmHg o en kPa. [[K6 s. 199]]' },
    { t: 'La vista de tendencias puede abarcar datos de varias horas.', d: true, n: 'Una sola respiración se observa en una escala de tiempo corta; la tendencia, a lo largo de minutos u horas. [[K6 s. 199]]' },
  ],
};

const FK11A_NAV = [
  ['ornek', 'Muestreo'], ['beer', 'Ley de Beer'], ['optik', 'Disposición óptica'],
  ['kapno', 'Capnograma'], ['p1', 'Part I'], ['p2', 'Part II'], ['ozet', 'Resumen'],
];

SAYFALAR['dersler/fizik/11a'] = {
  grup: 'dersler', eyebrow: 'Física · Capítulo 11 · Lección 11a',
  baslik: 'Monitorización de gases respiratorios, espectroscopia infrarroja y capnografía',
  lede: 'En una respiración, la concentración de CO₂ alcanza su máximo hacia el final de la espiración y desciende hasta un valor apenas superior a cero en la inspiración. [[K6 s. 195]]',
  html: `
<nav class="wrap ders-nav" aria-label="En esta lección">${FK11A_NAV.map(([id, ad], i) => `<button type="button" data-scroll="fk11a-${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="fk11a-ornek">
  <h2>¿Dónde se mide el gas?</h2>
  <p class="intro">En el quirófano y en la sala de anestesia es necesario conocer con rapidez qué gas hay y en qué concentración. [[K6 s. 195]] Como la concentración en la boca o la nariz cambia rápidamente en una sola respiración, la respuesta del monitor también debe ser rápida. [[K6 s. 195]]</p>
  <div class="viz"><div class="viz-head"><h3>Seleccione el trayecto del circuito al monitor</h3></div><div data-viz="fk11a_yol"></div><p class="viz-cap" aria-live="polite">En el flujo principal, el cable al monitor transporta los datos de medición. [[K6 s. 195]] En el flujo lateral, la línea fina derivada del circuito transporta el gas que se va a medir. [[K6 s. 196]]</p></div>
  <p>Los monitores modernos pueden medir, además de O₂ y CO₂, el óxido nitroso (N₂O) y los anestésicos volátiles. [[K6 s. 195]] Por lo general hay dos módulos de detección. [[K6 s. 195]] El módulo de oxígeno aprovecha la propiedad paramagnética del oxígeno; el otro, la absorción de infrarrojos. [[K6 s. 195]]</p>
  <div class="viz"><div class="viz-head"><h3>Localice el detector y la línea de muestreo</h3></div><div data-viz="fk11a_ornekcihaz"></div><p class="viz-cap" aria-live="polite">Localice el detector acoplado al adaptador en el flujo principal y, en el flujo lateral, la trampa de agua situada justo antes de la entrada de la línea de muestreo al módulo. [[K6 s. 195–196]]</p></div>
  <div class="fk11a-kartlar">
    <div class="card"><h3>Flujo principal</h3><ul>
      <li>El detector se acopla con un clip a una pieza especial del tubo del circuito. [[K6 s. 195]] El cable de datos transmite la medición al monitor. [[K6 s. 195]]</li>
      <li>Como no hace falta transportar el gas hasta el lugar de medición, los cambios de concentración pueden seguirse en principio de forma instantánea. [[K6 s. 195]]</li>
      <li>Los sensores antiguos eran piezas voluminosas, pesadas y fáciles de dañar, y se calentaban con el uso prolongado. [[K6 s. 195–196]] En los diseños nuevos estos problemas han disminuido. [[K6 s. 196]]</li>
      <li>La pieza adicional aumenta algo el espacio muerto. [[K6 s. 196]] Este aumento tiene importancia clínica sobre todo en los niños y en los pacientes con volumen pulmonar reducido. [[K6 s. 196]] Como el tamaño del sensor es limitado, por lo general no se puede monitorizar el oxígeno. [[K6 s. 196]]</li>
    </ul></div>
    <div class="card"><h3>Flujo lateral</h3><ul>
      <li>Una línea de muestreo fina conecta el circuito con el módulo de medición del monitor. [[K6 s. 196]] Un pequeño ventilador en el extremo del módulo crea una ligera presión negativa y aspira el gas con un flujo constante, generalmente de 150–200 mL·min<sup>−1</sup>. [[K6 s. 196]]</li>
      <li>La trampa de agua situada justo antes del módulo mantiene el agua condensada lejos del analizador. [[K6 s. 196]]</li>
      <li>No hay un sensor voluminoso en el tubo respiratorio. [[K6 s. 196]] En el módulo puede haber espacio para un analizador de oxígeno conectado en serie con el analizador de infrarrojos. [[K6 s. 196]]</li>
      <li>Si los gases se mezclan en la línea, la precisión de la medición puede disminuir. [[K6 s. 196–197]] La línea puede obstruirse y el transporte de la muestra retrasa unos segundos el valor mostrado en pantalla. [[K6 s. 197]]</li>
    </ul></div>
  </div>
  <p>El libro atribuye la concentración mínima observada durante la inspiración a la presencia de aproximadamente un 0,1% de CO₂ en la atmósfera. [[K6 s. 195]]</p>
  <div class="note plain"><b>Nota del Atlas.</b> El libro da aproximadamente 0,1% para el CO₂ atmosférico. [[K6 s. 195]] El nivel típico en exteriores es de aproximadamente 0,04% y varía según el entorno.</div>
</section>

<section class="wrap blk ders-sec" id="fk11a-beer">
  <h2>Ley de Beer y elección de la longitud de onda</h2>
  <p class="intro">El aire deja pasar con facilidad la luz visible, pero a determinadas longitudes de onda, algunos gases absorben suficiente radiación electromagnética como para que se pueda medir esa absorción. [[K6 s. 197]] La estructura molecular determina qué longitudes de onda absorbe un gas. [[K6 s. 197]]</p>
  <div class="viz"><div class="viz-head"><h3>Modifique la concentración de CO₂</h3></div><div data-viz="fk11a_beer"></div><p class="viz-cap" aria-live="polite">En una longitud de onda y en las mismas condiciones de medición, la absorbancia cambia en la misma proporción en que cambia la concentración del gas. [[K6 s. 197]]</p><p class="viz-foot">El eje de absorbancia está en escala relativa. [[K6 s. 197]]</p></div>
  <p>La ley de Beer se cumple en los gases igual que en los líquidos. [[K6 s. 197]] En condiciones de medición constantes, en la relación <i>A</i> ∝ <i>c</i>, <i>A</i> es la absorbancia (sin unidades) y <i>c</i> la concentración del gas (aquí, porcentaje en volumen). [[K6 s. 197–198]] El libro calcula el porcentaje de CO₂ así: porcentaje de CO₂ = (<i>P</i><sub>CO₂</sub> / <i>P</i><sub>atm</sub>) × 100%; <i>P</i><sub>CO₂</sub> es la presión parcial de CO₂ y <i>P</i><sub>atm</sub> la presión atmosférica (ambas en la misma unidad, p. ej., kPa). [[K6 s. 197]]</p>
  <ul class="ozet">
    <li><b>Gases que absorben.</b> El CO₂, el N₂O y el vapor de agua, que son poliatómicos, absorben la radiación infrarroja. [[K6 s. 197]] El pico de absorción selectiva del CO₂ está en 4,28 µm. [[K6 s. 197]]</li>
    <li><b>Ejemplos de sustancias que no absorben.</b> Los átomos aislados y, en general, los gases elementales como el O₂, el N₂ y el helio no absorben los infrarrojos. [[K6 s. 197]]</li>
  </ul>
  <div class="viz"><div class="viz-head"><h3>¿Cómo modifica la mezcla el pico de absorción?</h3></div><div data-viz="fk11a_tepe"></div><p class="viz-cap" aria-live="polite">Seleccione una longitud de onda y compare la absorción de las dos muestras. [[K6 s. 197–198]]</p><p class="viz-foot">La forma del pico es esquemática. No se da una escala numérica para la dirección ni la magnitud del desplazamiento. [[K6 s. 197–198]]</p></div>
  <p>La interacción entre las moléculas de la mezcla aplana y ensancha el pico de absorción. [[K6 s. 197]] Este efecto, llamado <b>ensanchamiento por colisión</b>, también puede desplazar la longitud de onda a la que se observa el pico. [[K6 s. 197]] Tanto el CO₂ como el N₂O pueden modificar la longitud de onda de absorción del otro gas. [[K6 s. 197–198]] Si se sabe que el gas espirado contiene N₂O, el analizador debe tener en cuenta este efecto al calcular el CO₂ teleespiratorio (EtCO₂). [[K6 s. 198]]</p>
</section>

<section class="wrap blk ders-sec" id="fk11a-optik">
  <h2>Del filamento de la fuente al fotodetector</h2>
  <p class="intro">El analizador selecciona la longitud de onda que absorbe el gas objetivo y mide la intensidad de la radiación que ha atravesado el gas de muestra. [[K6 s. 198]]</p>
  <div class="viz"><div class="viz-head"><h3>Siga el trayecto de la luz por los componentes</h3></div><div data-viz="fk11a_optik"></div><p class="viz-cap" aria-live="polite">En el primer punto se genera la radiación infrarroja; en el último se mide la intensidad de la radiación que ha podido atravesar la muestra. [[K6 s. 198]]</p></div>
  <div class="viz"><div class="viz-head"><h3>¿Cómo modifica la concentración de CO₂ el haz que llega al detector?</h3></div><div data-viz="fk11a_hucre3b"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Arrastre la escena para girarla. La intensidad del haz y el tamaño de las moléculas son esquemáticos. [[K6 s. 197–198]]</p></div>
  <ol class="iskelet">
    <li>El filamento calentado genera radiación infrarroja. [[K6 s. 198]] El filtro deja pasar una única longitud de onda, la que absorbe el gas objetivo. [[K6 s. 198]]</li>
    <li>La radiación entra en la cámara de muestra a través de una ventana de un material transparente a los infrarrojos, como el zafiro. [[K6 s. 198]] El vidrio no puede usarse como material de la ventana porque absorbería los infrarrojos. [[K6 s. 198]]</li>
    <li>El fotodetector, situado más allá de la ventana de salida, mide la intensidad de la radiación que ha atravesado la muestra. [[K6 s. 198]]</li>
  </ol>
  <div class="note plain"><b>Cámara de referencia.</b> En algunos sistemas hay una segunda cámara paralela a la cámara de muestra. [[K6 s. 198]] Se supone que el aire de esta cámara no contiene CO₂, y con la señal de referencia se compensan las variaciones de intensidad de la fuente. [[K6 s. 198]]</div>
</section>

<section class="wrap blk ders-sec" id="fk11a-kapno">
  <h2>Leer una respiración en el capnograma</h2>
  <p class="intro">El capnómetro mide la concentración de CO₂ espirado. [[K6 s. 198]] La mayoría de los dispositivos representan la concentración frente al tiempo en cada respiración. [[K6 s. 198]] Esta curva se llama capnograma, y el dispositivo que la muestra suele denominarse capnógrafo. [[K6 s. 198]]</p>
  <div class="viz"><div class="viz-head"><h3>Localice el EtCO₂ y las fases de la respiración</h3></div><div data-viz="fk11a_kapno"></div><p class="viz-cap" aria-live="polite">Localice en el punto C la concentración teleespiratoria. [[K6 s. 199]] El ascenso y la meseta a la izquierda de C pertenecen a la espiración; el descenso y la línea de base a su derecha, a la inspiración. [[K6 s. 199]]</p><p class="viz-foot">Representación esquemática de una respiración en función del tiempo. [[K6 s. 199]]</p></div>
  <ol class="iskelet">
    <li><b>A–B · Ascenso espiratorio.</b> Al comenzar la espiración, el CO₂ aumenta. [[K6 s. 199]] El breve retraso causado sobre todo por la mezcla en la cámara de muestra da al ascenso su forma de S. [[K6 s. 199]] Esto se denomina tiempo de ascenso. [[K6 s. 199]]</li>
    <li><b>B–C · Meseta espiratoria.</b> El libro explica la ligera pendiente ascendente por la difusión continuada del CO₂ a través de la membrana alveolar durante la espiración. [[K6 s. 199]]</li>
    <li><b>C · Final de la espiración.</b> El monitor determina automáticamente el valor máximo como EtCO₂ y por lo general lo actualiza en cada respiración. [[K6 s. 198–199]]</li>
    <li><b>C–D y D–E · Inspiración.</b> El CO₂ cae rápidamente y después la línea de base permanece plana hasta el final de la inspiración. [[K6 s. 199]]</li>
  </ol>
  <div class="note plain"><b>Nota del Atlas.</b> El libro explica la pendiente de la meseta por la difusión continuada a través de la membrana alveolar. [[K6 s. 199]] En realidad, la pendiente se debe sobre todo al vaciado sucesivo de alvéolos con distinta relación ventilación/perfusión; la eliminación de CO₂ que continúa durante la espiración también contribuye.</div>
  <div class="fk11a-kartlar"><div class="card"><h3>Unidad de visualización</h3><p>Si la fracción volumétrica de CO₂ en el monitor es 0,05, el porcentaje en volumen es 0,05 × 100 = 5%. [[K6 s. 198]] El usuario también puede elegir mostrar la presión parcial de CO₂ del gas espirado en mmHg o kPa. [[K6 s. 199]]</p></div>
  <div class="card"><h3>Escala de tiempo</h3><p>En una escala de tiempo corta se lee la forma de cada respiración. [[K6 s. 199]] Los datos acumulados durante minutos, o incluso horas, sirven para seguir la tendencia. [[K6 s. 199]]</p></div></div>
</section>

<section class="wrap blk ders-sec" id="fk11a-p1"><h2>Part I · Verdadero/falso múltiple</h2>
  <p>Valore cada afirmación de forma independiente.</p>
  <div class="viz"><div data-viz="mtf" data-q="fk11a-1"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="fk11a-2"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="fk11a-3"></div></div>
</section>
<section class="wrap blk ders-sec" id="fk11a-p2"><h2>Part II · SOE 2</h2>
  <div class="card soe-soru"><span class="tag basic">Pregunta inicial</span><p>Está monitorizando el CO₂ con flujo lateral. ¿Por qué se retrasa la curva en pantalla después de comenzar la espiración? Explíquelo siguiendo la muestra desde el circuito hasta el detector.</p></div>
  <h3>Esquema de respuesta</h3><ol class="iskelet">
    <li>El ventilador aspira el gas por la línea fina con un flujo constante y la trampa de agua protege la entrada del módulo. [[K6 s. 196]] El transporte de la muestra por la línea provoca un retraso de unos segundos. [[K6 s. 197]]</li>
    <li>La radiación filtrada atraviesa la muestra y el fotodetector mide la intensidad restante. [[K6 s. 198]] El pico de absorción del CO₂ está en 4,28 µm. [[K6 s. 197]]</li>
    <li>El tiempo de ascenso se debe sobre todo a la mezcla en la cámara de muestra. [[K6 s. 199]] El ascenso espiratorio tiene forma de S y el EtCO₂ es el máximo al final de la meseta. [[K6 s. 199]]</li>
  </ol>
  <div class="cols"><div class="note"><b>Dibuje.</b> Dibuje la curva CO₂–tiempo de una respiración. Marque el ascenso A–B, la meseta B–C, el EtCO₂ en C, el descenso C–D y la línea de base D–E. [[K6 s. 199]]</div>
  <div class="note plain"><b>Posibles preguntas adicionales.</b> ¿Por qué influye la presencia de N₂O en el cálculo? [[K6 s. 197–198]] ¿Cómo puede compensarse la variación de intensidad de la fuente? [[K6 s. 198]] ¿Qué característica del adaptador de flujo principal es importante en el niño? [[K6 s. 196]]</div></div>
</section>
<section class="wrap blk ders-sec" id="fk11a-ozet"><h2>Resumen</h2><ul class="ozet">
  <li>En el flujo principal, la medición se hace en el circuito. [[K6 s. 195]] En el flujo lateral, el gas de muestra se transporta al módulo y el valor se retrasa unos segundos. [[K6 s. 196–197]]</li>
  <li>La concentración del gas es directamente proporcional a la absorbancia. [[K6 s. 197]] Si hay N₂O, el cálculo del EtCO₂ debe tener en cuenta la interacción entre moléculas. [[K6 s. 197–198]]</li>
  <li>En el capnograma, al ascenso espiratorio le sigue una meseta de ligera pendiente y, con la inspiración, la concentración vuelve al nivel basal. [[K6 s. 199]]</li>
  </ul><div data-viz="tamam" data-modul="fizik" data-bolum="11a"></div>
  <nav class="ders-gec" aria-label="Entre lecciones"><a href="#/dersler/fizik/10">← Difusión, ósmosis y solubilidad</a><a href="#/dersler/fizik/11b">Siguiente: Analizador paramagnético de oxígeno, células electroquímicas y electrodos de gases sanguíneos →</a></nav>
</section>`,
};
