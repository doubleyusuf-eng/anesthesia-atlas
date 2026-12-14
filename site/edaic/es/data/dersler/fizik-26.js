VERI.sorular = VERI.sorular || {};
VERI.sorular['fk26-1'] = {
  no: 1, kok: 'Isótopos y desintegración', kagit: 'Paper A · Física', kaynak: '[[K6 s. 412–416]]',
  onermeler: [
    { t: 'El deuterio y el tritio tienen cargas nucleares distintas.', d: false, n: 'Ambos núcleos contienen un protón; la diferencia está en el número de neutrones. [[K6 s. 412–413]]' },
    { t: 'La desintegración beta del tritio da lugar a helio-3 estable.', d: true, n: 'El tritio emite un electrón y el núcleo hijo es helio-3. [[K6 s. 413]]' },
    { t: 'El becquerel expresa las desintegraciones nucleares por segundo.', d: true, n: 'Un becquerel es una desintegración por segundo. [[K6 s. 416]]' },
    { t: 'Tras dos semividas queda la mitad de los núcleos iniciales.', d: false, n: 'La cantidad restante vuelve a reducirse a la mitad en cada semivida; tras dos semividas queda una cuarta parte. [[K6 s. 415–416]]' },
    { t: 'El momento de la desintegración de un núcleo puede calcularse a partir de su semivida.', d: false, n: 'La semivida describe el comportamiento colectivo de un gran número de núcleos. [[K6 s. 415]]' }
  ]
};
VERI.sorular['fk26-2'] = {
  no: 2, kok: 'Interacción de las radiaciones con la materia', kagit: 'Paper A · Física', kaynak: '[[K6 s. 413–420]]',
  onermeler: [
    { t: 'Aunque la piel detiene la partícula alfa, un emisor alfa ingerido puede causar un daño grave.', d: true, n: 'El corto alcance de la partícula alfa no protege cuando la fuente entra en el organismo. [[K6 s. 414]]' },
    { t: 'El sievert tiene en cuenta el efecto biológico del tipo de radiación.', d: true, n: 'En la dosis equivalente, la dosis absorbida se pondera según el tipo de radiación. [[K6 s. 417]]' },
    { t: 'En la radiación de frenado, el fotón se origina cuando un electrón de la diana pasa a un nivel de energía superior.', d: false, n: 'La radiación de frenado se produce cuando el electrón incidente se frena en el metal. [[K6 s. 419]]' },
    { t: 'La frecuencia del rayo X característico depende del metal de la diana.', d: true, n: 'El paso desde un nivel superior al nivel de energía que ha quedado vacío origina un fotón propio de la diana. [[K6 s. 419]]' },
    { t: 'La atenuación se debe únicamente a la absorción.', d: false, n: 'La dispersión también contribuye a la atenuación del haz. [[K6 s. 418]]' }
  ]
};
VERI.sorular['fk26-3'] = {
  no: 3, kok: 'Imagen seccional y funcional', kagit: 'Paper A · Física', kaynak: '[[K6 s. 421–424]]',
  onermeler: [
    { t: 'El detector de la SPECT empareja los dos fotones originados por la aniquilación del positrón.', d: false, n: 'La SPECT detecta fotones individuales del trazador emisor gamma; la PET es la que empareja los fotones. [[K6 s. 421–422]]' },
    { t: 'En la PET, el registro simultáneo respalda el origen común de los dos fotones.', d: true, n: 'Los fotones que salen en sentidos opuestos en la aniquilación se registran simultáneamente en detectores enfrentados. [[K6 s. 422–423]]' },
    { t: 'La fludesoxiglucosa marcada con flúor-18 refleja la captación regional de glucosa.', d: true, n: 'La distribución del trazador informa de la actividad metabólica del tejido. [[K6 s. 423]]' },
    { t: 'En la TC, el tubo y el detector opuesto giran juntos.', d: true, n: 'Mientras el paciente avanza respecto al anillo, el giro del tubo y del detector permite la exploración helicoidal. [[K6 s. 424]]' },
    { t: 'Tras el estrés, la SPECT del miocardio puede mostrar el flujo sanguíneo regional relativo.', d: true, n: 'La distribución del trazador en el miocardio refleja la perfusión relativa de las distintas regiones. [[K6 s. 421]]' }
  ]
};

SAYFALAR['dersler/fizik/26'] = {
  grup: 'dersler', eyebrow: 'Física · Capítulo 26', baslik: 'Física nuclear, radiación e imagen',
  lede: 'En la radiografía y la TC, el haz que llega al detector procede del exterior del paciente. [[K6 s. 420]] [[K6 s. 424]] En la SPECT y la PET, el origen de la señal es el trazador administrado al organismo. [[K6 s. 421–423]]',
  html: `
<nav class="wrap ders-nav" aria-label="En esta lección">
  <button type="button" data-scroll="fk26-izotop">Isótopos</button>
  <button type="button" data-scroll="fk26-isin">Penetración</button>
  <button type="button" data-scroll="fk26-yari">Semivida</button>
  <button type="button" data-scroll="fk26-iyon">Dosis</button>
  <button type="button" data-scroll="fk26-tedavi">Radioterapia</button>
  <button type="button" data-scroll="fk26-rontgen">Rayos X</button>
  <button type="button" data-scroll="fk26-spect">SPECT</button>
  <button type="button" data-scroll="fk26-pet">PET</button>
  <button type="button" data-scroll="fk26-bt">TC</button>
  <button type="button" data-scroll="fk26-p1">Part I</button>
  <button type="button" data-scroll="fk26-p2">Part II</button>
  <button type="button" data-scroll="fk26-ozet">Resumen</button>
</nav>

<section class="wrap blk ders-sec" id="fk26-izotop">
  <h2>Estabilidad del núcleo</h2>
  <p class="intro">Que un átomo sea radiactivo o no depende de la estabilidad de su núcleo. [[K6 s. 412]]</p>
  <div class="viz"><div class="viz-head"><h3>¿Qué propiedad del hidrógeno cambia?</h3></div><div data-viz="fk26_izotop"></div><p class="viz-cap" aria-live="polite"></p></div>
  <p>Los átomos de un mismo elemento conservan el número de protones, pero pueden tener un número distinto de neutrones; son los isótopos de ese elemento. [[K6 s. 412–413]] La mayoría de los elementos tienen en la naturaleza varios isótopos con abundancias diferentes. [[K6 s. 412]]</p>
  <ul class="ozet">
    <li><b>Núcleos padre e hijo.</b> El isótopo radiactivo que se desintegra se denomina padre, y el isótopo radiogénico que resulta de la desintegración, hijo. [[K6 s. 412]] Un núcleo inestable puede pasar a un estado más estable emitiendo una partícula alfa o beta, o un rayo gamma, que transporta energía electromagnética. [[K6 s. 412]]</li>
    <li><b>Núcleos pesados.</b> Los núcleos pesados, como el uranio, de número atómico 92, suelen ser más inestables que los ligeros; en la desintegración puede cambiar el número másico, el número atómico o ambos. [[K6 s. 412]]</li>
    <li><b>Datación por carbono.</b> Un elemento ligero también puede tener un isótopo inestable: el carbono-14, presente en pequeña cantidad en la materia viva, tiene una semivida de 5730 años. [[K6 s. 412]] Las muestras arqueológicas orgánicas se datan a partir de la proporción de carbono-14 respecto al carbono-12, más abundante y estable. [[K6 s. 412]]</li>
    <li><b>Familia del hidrógeno.</b> El núcleo del hidrógeno más común contiene un solo protón; el núcleo del deuterio tiene un neutrón más y su masa se duplica aproximadamente. [[K6 s. 412]] El tritio tiene dos neutrones y su número másico es tres. [[K6 s. 413]] Los tres átomos neutros tienen un electrón; su carga nuclear y sus propiedades químicas son iguales. [[K6 s. 413]]</li>
    <li><b>Producto del tritio.</b> El deuterio es estable, mientras que la semivida del tritio es de 12,32 años. [[K6 s. 413]] El tritio emite un electrón por desintegración beta (<sup>3</sup><sub>1</sub>H → <sup>3</sup><sub>2</sub>He<sup>+</sup> + β<sup>−</sup>; la cifra superior indica el número másico y la inferior, el número atómico); el núcleo de helio-3 resultante es estable, y el ion helio, al faltarle un electrón, tiene carga positiva. [[K6 s. 413]]</li>
  </ul>
<h3>Interprete una desintegración contando partículas</h3>
<p><b>Primero, el núcleo padre.</b> El 3 de la notación ³H es la suma de protones y neutrones; en el tritio procede de un protón y dos neutrones. [[K6 s. 412–413]] Como hay un electrón alrededor del núcleo, el átomo inicial es eléctricamente neutro. [[K6 s. 412–413]]</p>
<p><b>Después, el núcleo hijo.</b> Observe cómo un neutrón se transforma en protón: el ³He ya tiene dos protones y un neutrón, y el número másico sigue siendo tres. [[K6 s. 413–414]] El electrón beta emitido procede de la transformación en el núcleo; el electrón orbital inicial por sí solo no puede equilibrar la carga de dos protones. [[K6 s. 413–414]]</p>
</section>

<section class="wrap blk ders-sec" id="fk26-isin">
  <h2>Radiación y poder de penetración</h2>
  <p class="intro">La radiación es energía transportada en forma de ondas o de partículas rápidas. [[K6 s. 413–414]]</p>
  <div class="viz"><div class="viz-head"><h3>¿En qué barrera se detiene?</h3></div><div data-viz="fk26_engel"></div><p class="viz-cap" aria-live="polite"></p></div>
  <ul class="ozet">
    <li><b>Alfa (α).</b> La partícula positiva formada por dos protones y dos neutrones es un núcleo de helio. [[K6 s. 414]] La partícula emitida en la desintegración alfa puede ser detenida por una hoja de papel o por la capa externa de la piel. [[K6 s. 413–414]] Sin embargo, la ingestión de un emisor alfa puede causar una intoxicación grave por radiación. [[K6 s. 414]]</li>
    <li><b>Beta menos (β⁻).</b> Cuando la proporción neutrón/protón es excesiva, un neutrón se transforma en protón; el protón queda en el núcleo y el electrón sale. [[K6 s. 414]] El electrón rápido tiene carga negativa y su velocidad depende de su energía. [[K6 s. 414]] Puede llegar más lejos que la partícula alfa y formar iones rompiendo enlaces químicos; unos milímetros de aluminio pueden detenerlo. [[K6 s. 413–414]]</li>
    <li><b>Beta más (β⁺).</b> Algunos núcleos emiten un positrón rápido, de carga positiva, que es la antipartícula del electrón. [[K6 s. 414]]</li>
    <li><b>Gamma (γ).</b> El rayo electromagnético de alta energía que emite el núcleo puede atravesar muchos materiales, incluido el tejido humano. [[K6 s. 412–414]] Para atenuar la radiación gamma, la más penetrante de las tres, se necesitan capas gruesas de hormigón o de plomo. [[K6 s. 413–414]] Los rayos X también atraviesan muchos materiales y plantean peligros similares, pero se producen fuera del núcleo. [[K6 s. 414–415]]</li>
  </ul>
  <aside class="note plain"><b>Nota del Atlas.</b> El libro define los rayos gamma como más energéticos y penetrantes que los rayos X; en realidad, los intervalos de energía pueden solaparse y la distinción se basa en el origen. [[K6 s. 414]]</aside>
<h3>Interprete el peligro según la posición de la fuente</h3>
<p>Compare la partícula alfa que alcanza el exterior de la mano con la misma partícula emitida hacia el interior del tejido desde una fuente ingerida. [[K6 s. 414]] En el primer caso, la capa externa de la piel es una barrera; en el segundo, la fuente ya está del lado interno de esa barrera. [[K6 s. 414]] Por eso, un alcance corto no basta por sí solo para decir que el peligro biológico es pequeño. [[K6 s. 414]]</p>
<p>Para determinar la velocidad de un electrón beta no basta con conocer el nombre de la partícula; las partículas del mismo tipo pueden tener energías y velocidades distintas. [[K6 s. 414]] Por eso, los puntos de detención de la figura no indican cuántos milímetros avanzará cada partícula en el tejido, sino la comparación de blindajes del libro. [[K6 s. 413–414]]</p>
</section>

<section class="wrap blk ders-sec" id="fk26-yari">
  <h2>Desintegración, semivida y actividad</h2>
  <p class="intro">No se puede saber cuándo se desintegrará un núcleo concreto, pero en una muestra con muchos núcleos la cantidad restante es predecible. [[K6 s. 415]]</p>
  <div class="viz"><div class="viz-head"><h3>¿Qué queda si pasa una semivida más?</h3></div><div data-viz="fk26_yari"></div><p class="viz-cap" aria-live="polite"></p></div>
  <p>Piense en granos de maíz que se calientan: no se sabe qué grano estallará primero, pero, si se conocen las condiciones, se puede estimar el tiempo que tarda en estallar la mitad. [[K6 s. 415]] Como el estallido, la desintegración radiactiva también es irreversible. [[K6 s. 415]]</p>
  <ul class="ozet">
    <li><b>Disminución exponencial.</b> Si al principio hay <i>N</i><sub>0</sub> núcleos, tras un tiempo <i>t</i> el número esperado es <b><i>N</i> = <i>N</i><sub>0</sub>·e<sup>−λt</sup></b>. [[K6 s. 415]] <i>N</i> y <i>N</i><sub>0</sub> son números sin unidades; la constante de desintegración λ mide la radiactividad del isótopo y su unidad es la inversa de la unidad de tiempo empleada para <i>t</i>. [[K6 s. 415]]</li>
    <li><b>Semivida.</b> El tiempo que tarda en desintegrarse la mitad de los núcleos se escribe <b><i>T</i><sub>½</sub> = ln(2)/λ</b>. [[K6 s. 415–416]] Aquí ln es el logaritmo natural, cuya base es el número de Euler e. [[K6 s. 416]] En intervalos de tiempo iguales se pierde la misma proporción; a medida que disminuye el número de núcleos restantes, también disminuye la actividad. [[K6 s. 415]] En el modelo la curva se acerca a cero; pasado mucho tiempo, la actividad es demasiado pequeña para medirla. [[K6 s. 415]]</li>
    <li><b>Unidad de actividad.</b> Una desintegración por segundo es un becquerel (Bq = s<sup>−1</sup>). [[K6 s. 416]] El becquerel ha sustituido en gran medida a la antigua unidad curie: 1 Ci = 3,7 × 10<sup>10</sup> Bq. [[K6 s. 416]]</li>
    <li><b>Tiempo y peligro.</b> Para el mismo número de núcleos, una semivida corta significa más radiación en el mismo tiempo y un peligro más inmediato. [[K6 s. 416]] La semivida de algunos residuos nucleares es de decenas de miles de años; en ese caso el problema es el almacenamiento a largo plazo. [[K6 s. 416]]</li>
  </ul>
  <aside class="fk26-hesap"><b>Cálculo de la semivida con flúor-18</b><p>Para el flúor-18, cuya semivida es de 110 minutos, considere que la cantidad inicial representa el 100%. [[K6 s. 415–416]] [[K6 s. 423]] A los 110 minutos queda el 50%, y al pasar otros 110 minutos queda el 25% de la cantidad inicial. [[K6 s. 415–416]] [[K6 s. 423]]</p></aside>
<h3>Responda dos preguntas distintas con el gráfico</h3>
<p><b>¿Cuánto queda?</b> Elija el tiempo transcurrido en el eje horizontal y vaya desde el punto de la curva hasta el eje vertical; el valor que lea es el porcentaje restante del número inicial de núcleos. [[K6 s. 415–416]] Por ejemplo, a los 220 minutos queda una cuarta parte del flúor-18; la parte desintegrada son tres cuartas partes de los núcleos iniciales. [[K6 s. 415–416]] [[K6 s. 423]]</p>
<p><b>¿Cómo se halla la semivida en el gráfico?</b> Desde la mitad del nivel inicial, trace una línea horizontal hasta la curva y después baje hasta el eje del tiempo. [[K6 s. 415–416]] Al buscar la segunda semivida, tome como referencia el 50% que queda al final de la primera, no el nivel inicial del 100%. [[K6 s. 415–416]] Dos intervalos de tiempo consecutivos tienen la misma duración; en cambio, el número absoluto de núcleos que se desintegran en ellos es distinto. [[K6 s. 415–416]]</p>
  <aside class="fk26-hesap"><b>Plantee el mismo cálculo para el tritio</b>
    <p>Si en la ecuación exponencial va a usar el tiempo en años, exprese en año<sup>−1</sup> la λ que calcule a partir de la semivida del tritio, de 12,32 años. [[K6 s. 413]] [[K6 s. 415]] En una semivida, el exponente −λ<i>t</i> vale −ln(2) y el número de núcleos restantes se reduce a la mitad del valor inicial. [[K6 s. 415–416]]</p>
    <p>Para el carbono-14, la proporción restante obedece a la misma regla; la diferencia es que para la misma reducción a la mitad pasan 5730 años. [[K6 s. 412]] [[K6 s. 415–416]] Por eso, al comparar isótopos distintos, indique no solo el porcentaje restante, sino también en cuántos años se alcanzó ese porcentaje. [[K6 s. 412–413]] [[K6 s. 415–416]]</p>
  </aside>
</section>

<section class="wrap blk ders-sec" id="fk26-iyon">
  <h2>Ionización y dosis en el tejido</h2>
  <p class="intro">La radiación ionizante transporta energía suficiente para formar iones en la materia que atraviesa. [[K6 s. 417]]</p>
  <div class="viz"><div class="viz-head"><h3>De un fotón al daño celular</h3></div><div data-viz="fk26_iyon"></div><p class="viz-cap" aria-live="polite"></p></div>
  <p>El hecho de que la luz visible se detecte en la retina y se convierta en imagen en el cerebro es un ejemplo de que las ondas de baja energía pueden actuar sin producir cambios irreversibles en la célula. [[K6 s. 416]]</p>
  <ul class="ozet">
    <li><b>Fotones.</b> Los fotones gamma y de rayos X pueden arrancar un electrón de la capa externa del átomo; los iones formados pueden desencadenar otras reacciones químicas en el tejido. [[K6 s. 417]]</li>
    <li><b>Partículas cargadas.</b> Las partículas alfa y beta también son ionizantes; por su carga eléctrica y por su energía cinética pueden alterar la disposición de los electrones de la materia que atraviesan. [[K6 s. 417]]</li>
    <li><b>Célula y ADN.</b> Los cambios químicos dentro de la célula pueden causar pérdida de función o muerte. [[K6 s. 417]] El daño a la cadena de ADN puede originar mutaciones perjudiciales que pueden dar lugar a cáncer. [[K6 s. 417]]</li>
    <li><b>Exposición natural.</b> El gas radón, producto de la desintegración del uranio-238 de las rocas, puede acumularse en cuevas y sótanos. [[K6 s. 417]] El radón y los rayos cósmicos contribuyen a la radiación natural de fondo; el peligro de la radiación ionizante se indica con un símbolo de advertencia internacional. [[K6 s. 417]]</li>
  </ul>
    <ul class="ozet">
    <li><b>Gray (Gy).</b> La dosis absorbida es la energía absorbida por unidad de masa de tejido; la absorción de un julio en un kilogramo de tejido equivale a 1 Gy. [[K6 s. 417]]</li>
    <li><b>Sievert (Sv).</b> La dosis equivalente pondera la dosis absorbida según el daño biológico del tipo de radiación. [[K6 s. 417]] 1 Sv también tiene dimensión de 1 J·kg<sup>−1</sup>; el hecho de que tenga en cuenta el efecto biológico hace que esta medida tenga sentido clínico. [[K6 s. 417]]</li>
  </ul>
<h3>En una pregunta de medición, determine primero qué magnitud se pide</h3>
<ul class="ozet">
<li><b>¿Cuántas desintegraciones por segundo hay en la fuente?</b> Esta pregunta se refiere a la actividad de la fuente; la unidad de la respuesta es el Bq. [[K6 s. 416]]</li>
<li><b>¿Cuánta energía recibió cada kilogramo de tejido?</b> En lugar de toda la radiación que sale de la fuente, utilice la energía absorbida en el tejido; al dividirla por la masa de tejido se obtiene la dosis en Gy. [[K6 s. 417]]</li>
<li><b>¿Cuál es la dosis al tener en cuenta el tipo de radiación?</b> Aunque tengan la misma dimensión de energía/masa, el Gy y el Sv responden a preguntas distintas; al expresar la dosis en Sv, se pondera el efecto lesivo de la radiación sobre el tejido. [[K6 s. 417]]</li>
</ul>
  <aside class="fk26-hesap"><b><span aria-hidden="true">☢</span> ¿Cómo se interpreta el símbolo de advertencia?</b><p>Este símbolo avisa de un peligro de radiación ionizante. [[K6 s. 417]] Al explicar qué puede causar la exposición en el tejido, parta del cambio en la disposición de los electrones y avance hacia la reacción química y la pérdida de función de la célula. [[K6 s. 417]] Para el cambio en la cadena de ADN, indique además la posibilidad de mutación perjudicial. [[K6 s. 417]]</p></aside>
</section>

<section class="wrap blk ders-sec" id="fk26-tedavi">
  <h2>La diana en la radioterapia</h2>
  <p class="intro">La radioterapia utiliza radiación ionizante para destruir las células malignas o dañarlas hasta que no puedan proliferar. [[K6 s. 418]]</p>
  <div class="viz"><div class="viz-head"><h3>¿Dónde se cruzan los haces?</h3></div><div data-viz="fk26_tedavi"></div><p class="viz-cap" aria-live="polite"></p></div>
  <p>La radiación puede causar daño del ADN tanto en el tejido sano como en el maligno. [[K6 s. 418]] El libro atribuye la mayor sensibilidad de las células malignas a que no reparan el daño genético como lo hacen las normales. [[K6 s. 418]] En el tratamiento pueden usarse rayos X de alta energía, haces de electrones o isótopos radiactivos. [[K6 s. 418]]</p>
  <ul class="ozet">
    <li><b>Irradiación externa.</b> Cuando los haces dirigidos desde distintos ángulos se cruzan en el tumor, allí se absorbe una dosis mayor que en el tejido circundante. [[K6 s. 418]] El tratamiento suele administrarse en sesiones diarias durante semanas; el número de sesiones depende de varios factores, entre ellos la dosis total. [[K6 s. 418]]</li>
    <li><b>Tratamiento sistémico.</b> El radioisótopo puede administrarse por vía oral o inyectarse en un vaso sanguíneo. [[K6 s. 418]]</li>
    <li><b>Braquiterapia.</b> Las fuentes radiactivas selladas («semillas») se colocan dentro del tumor o en contacto directo con él. [[K6 s. 418]]</li>
    <li><b>Ejemplos de dosis del libro.</b> En un tumor epitelial sólido, la dosis total típica para la curación es de 60–80 Gy, y en el linfoma la dosis terapéutica es de 20–40 Gy. [[K6 s. 418]]</li>
  </ul>
<h3>Distinga la trayectoria de un haz de las trayectorias del conjunto de haces</h3>
<p>En la figura, seleccione primero un solo haz: el haz llega tanto al tumor como al tejido sano en esa dirección. [[K6 s. 418]] Después active los haces que llegan desde distintos ángulos y compare el tejido circundante atravesado por un solo haz con la diana donde se cruzan todos. [[K6 s. 418]] Este cruce es la razón geométrica de que se obtenga una dosis mayor en la diana. [[K6 s. 418]]</p>
<p>Al explicar el ejemplo de dosis, distinga la dosis total del número de sesiones: el libro da un intervalo de dosis total para un grupo de tumores y señala aparte que la irradiación externa se reparte en días. [[K6 s. 418]] El número de sesiones no puede deducirse solo del nombre del tumor; también cuenta la dosis total planificada. [[K6 s. 418]]</p>
  <p>Cuando se dice que un paciente recibe un radioisótopo, pregunte por la finalidad de la aplicación: en la radioterapia sistémica el objetivo es dañar la célula maligna, y en la gammagrafía, formar una imagen detectando la radiación emitida. [[K6 s. 418]] [[K6 s. 421]] Al describir la braquiterapia, decir que la fuente está sellada y se coloca dentro del tumor o directamente sobre su superficie distingue el método tanto de la aplicación sistémica como de la irradiación externa. [[K6 s. 418]]</p>
</section>

<section class="wrap blk ders-sec" id="fk26-rontgen">
  <h2>Del tubo de rayos X a la radiografía</h2>
  <p class="intro">El electrón acelerado en el tubo choca contra la diana metálica; la distinta atenuación de los rayos X dirigidos al paciente en los tejidos crea el contraste en la imagen. [[K6 s. 419–420]]</p>
  <div class="viz"><div class="viz-head"><h3>Del cátodo a la ventana de salida</h3></div><div data-viz="fk26_tup"></div><p class="viz-cap" aria-live="polite"></p></div>
  <p>Los rayos X son ondas electromagnéticas de alta energía que pueden provocar ionización en la materia que atraviesan. [[K6 s. 418]]</p>
  <aside class="note plain"><b>Nota del Atlas.</b> El libro da la longitud de onda como (5–10) × 10<sup>−9</sup> m; en realidad, los rayos X abarcan aproximadamente 0,01–10 nm, y los rayos X diagnósticos se sitúan en el extremo corto (≈0,01–0,1 nm). [[K6 s. 418]]</aside>
  <ul class="ozet">
    <li><b>Fuente de electrones.</b> Al calentarse el cátodo de filamento de tungsteno del tubo de vacío, libera electrones; es la emisión termiónica. [[K6 s. 419]] El campo eléctrico acelera los electrones hacia el ánodo positivo. [[K6 s. 419]]</li>
    <li><b>Radiación de frenado.</b> Parte de la energía cinética del electrón que se frena en el metal se convierte directamente en energía electromagnética; el nombre alemán Bremsstrahlung describe este frenado. [[K6 s. 419]]</li>
    <li><b>Rayos X característicos.</b> El electrón incidente puede expulsar un electrón ligado del átomo de la diana. [[K6 s. 419]] Cuando un electrón de un nivel superior pasa al nivel de energía que ha quedado vacío, la energía y la frecuencia del fotón emitido son propias del metal de la diana. [[K6 s. 419]]</li>
    <li><b>Diana y refrigeración.</b> La mayoría de los elementos bombardeados con electrones pueden emitir rayos X; el tungsteno resulta adecuado porque da un haz de alta intensidad y soporta temperaturas elevadas. [[K6 s. 419]] El ánodo inclinado dirige el haz hacia el objeto que se va a explorar; hay que eliminar el calor liberado. [[K6 s. 419]]</li>
    <li><b>Blindaje, ventana y filtros.</b> La gruesa envoltura de plomo rodea el mecanismo para limitar las fugas; el haz estrecho pasa por una pequeña ventana y se filtra a la salida con una serie de filtros. [[K6 s. 419]]</li>
    <li><b>Atenuación y transmisión.</b> La onda que atraviesa la materia sin cambios se ha transmitido; el haz que pierde potencia al interactuar con la materia se ha atenuado. [[K6 s. 418–419]] En un sólido, tanto la absorción como la dispersión contribuyen a la atenuación. [[K6 s. 418]] El libro usa la analogía de que es más probable acertar en un blanco grande para explicar la interacción con los átomos grandes. [[K6 s. 418]]</li>
    <li><b>Lectura de la imagen.</b> A mayor grosor y densidad, el haz se atenúa más; el hueso, relativamente grueso y denso, se ve claro en la radiografía. [[K6 s. 420]] En el método convencional, la película sensible a los rayos X se revela y se examina en un negatoscopio. [[K6 s. 420]] Las películas y placas han ido siendo sustituidas por receptores digitales que dan la imagen en un monitor; sistemas similares exploran el equipaje en los aeropuertos. [[K6 s. 420]]</li>
    <li><b>Protección del trabajador.</b> El uso del equipo está estrictamente controlado y se reserva al personal con formación adecuada. [[K6 s. 420]] A quienes deben estar cerca del campo de irradiación se les proporcionan delantales de plomo; el protector tiroideo ofrece una protección adicional. [[K6 s. 420]] Estas prendas son pesadas; los compuestos de plomo de menor densidad han reducido el peso. [[K6 s. 420]]</li>
  </ul>
<h3>Siga el recorrido hacia atrás, desde la zona clara de la película hasta el tubo</h3>
<p>Si se pregunta por qué el hueso se ve claro en una radiografía, piense primero en la trayectoria del haz. [[K6 s. 420]] A nivel del hueso se atenúan más rayos, de modo que a la película que está detrás llegan menos y la película queda clara en esa zona. [[K6 s. 420]] Los distintos grosores de un mismo material también atenúan el haz en distinta medida; al explicar el tono de la imagen, no basta con mencionar la densidad. [[K6 s. 420]]</p>
<p>En el corte del tubo, siga dos vías distintas: la vía del electrón va del cátodo en el vacío a la diana metálica, y la del haz que forma la imagen va de la diana a la ventana y al paciente. [[K6 s. 419–420]] El calentamiento del cátodo sirve para obtener electrones; la eliminación del calor generado en la diana explica la necesidad de refrigeración del tubo. [[K6 s. 419]]</p>
  <h3>En una pregunta de protección, piense por separado en el equipo y en el trabajador</h3>
  <p>La función del grueso blindaje de plomo del tubo es intentar evitar que los rayos se fuguen al entorno por fuera de la ventana de salida establecida. [[K6 s. 419]] El haz que sale por la ventana, en cambio, está concebido para llegar al paciente; por eso, aun con un tubo blindado, se proporciona ropa protectora al personal que debe trabajar cerca. [[K6 s. 419–420]]</p>
  <p>Al describir el delantal y el protector tiroideo, recuerde también el inconveniente práctico del peso de la protección: las prendas de plomo son pesadas, y el libro señala que los compuestos más ligeros reducen esa carga. [[K6 s. 420]]</p>
</section>

<section class="wrap blk ders-sec" id="fk26-spect">
  <h2>Gammagrafía y SPECT</h2>
  <p class="intro">En la gammagrafía se forma la imagen detectando desde el exterior los rayos gamma que emite el radiofármaco administrado al paciente. [[K6 s. 421]]</p>
  <div class="viz"><div class="viz-head"><h3>¿Qué indica la distribución del trazador?</h3></div><div data-viz="fk26_spect"></div><p class="viz-cap" aria-live="polite"></p></div>
  <p>El radioisótopo emisor gamma puede inyectarse, ingerirse o inhalarse. [[K6 s. 421]] La gammacámara (cámara de centelleo o cámara de Anger) detecta los fotones emitidos. [[K6 s. 421]] La misma cámara puede obtener una imagen plana o utilizarse para obtener cortes tomográficos; esta segunda técnica se denomina tomografía computarizada por emisión de fotón único (SPECT). [[K6 s. 421]]</p>
  <ul class="ozet">
    <li><b>Perfusión cerebral.</b> La cantidad relativa de trazador que entra en el tejido refleja el flujo sanguíneo regional. [[K6 s. 421]] En el <sup>99m</sup>Tc-HMPAO, de uso frecuente, el tecnecio-99m emisor gamma está unido a la hexametilpropilenaminoxima. [[K6 s. 421]] La velocidad con que el cerebro capta el trazador unido al HMPAO es proporcional al flujo sanguíneo. [[K6 s. 421]]</li>
    <li><b>Usos de la SPECT cerebral.</b> Puede utilizarse en neurología y psiquiatría para el diagnóstico y el seguimiento; algunos ejemplos son las demencias, la epilepsia, el traumatismo craneoencefálico, las neoplasias y las enfermedades cerebrovasculares. [[K6 s. 421]]</li>
    <li><b>Perfusión miocárdica.</b> En esta exploración funcional para investigar la cardiopatía isquémica se inyecta un trazador con tecnecio-99m y se induce estrés mediante ejercicio o con fármacos (adenosina o dobutamina). [[K6 s. 421]] Durante el estrés con ejercicio, al miocardio enfermo llega menos sangre que a la zona sana. [[K6 s. 421]] La distribución del trazador tras el estrés muestra el riego relativo de las regiones del miocardio. [[K6 s. 421]]</li>
  </ul>
  <aside class="note plain"><b>Nota del Atlas.</b> El libro califica de larga la semivida del tecnecio-99m; en realidad, su semivida de unas 6 horas es corta. [[K6 s. 421]]</aside>
<h3>Pase de la distribución en la imagen al flujo sanguíneo</h3>
<p>En la imagen cerebral, la cámara detecta directamente la emisión de un fotón gamma por el trazador. [[K6 s. 421]] La interpretación del flujo sanguíneo se apoya en un paso intermedio: la velocidad con que el tecnecio unido al HMPAO es captado por el tejido cerebral es proporcional al riego de ese tejido. [[K6 s. 421]] Por eso, comparar la captación de dos regiones ayuda a valorar su riego relativo. [[K6 s. 421]]</p>
<p>En el miocardio, la pregunta es cuánto riego recibe cada región respecto a las demás durante el estrés. [[K6 s. 421]] En el libro, a la administración del trazador sigue la provocación del estrés, y a esta, la lectura de la distribución con SPECT. [[K6 s. 421]] Un área enferma que recibe menos riego durante el ejercicio puede valorarse comparándola con el miocardio que la rodea. [[K6 s. 421]]</p>
</section>

<section class="wrap blk ders-sec" id="fk26-pet">
  <h2>PET y detección simultánea</h2>
  <p class="intro">En la tomografía por emisión de positrones (PET), un par de fotones que viajan en sentidos opuestos indica la desintegración del trazador inyectado. [[K6 s. 421–423]]</p>
  <div class="viz"><div class="viz-head"><h3>Siga los dos fotones que se desplazan en sentidos opuestos</h3></div><div data-viz="fk26_pet"></div><p class="viz-cap" aria-live="polite"></p></div>
  <ul class="ozet">
    <li><b>Desintegración y aniquilación.</b> El positrón de carga positiva emitido por el núcleo se encuentra con un electrón del tejido. [[K6 s. 422]] La aniquilación del electrón y de su antipartícula origina dos fotones gamma que avanzan en sentidos opuestos. [[K6 s. 422–423]]</li>
    <li><b>Circuito de coincidencia.</b> Si dos de los detectores que rodean al paciente registran los fotones a la vez, el circuito empareja las dos señales. [[K6 s. 422]] Como la aniquilación ocurre muy cerca del punto de desintegración, la detección de pares de origen común permite obtener la imagen de la distribución del trazador. [[K6 s. 422]]</li>
    <li><b>Imagen funcional.</b> Pueden valorarse el riego regional del cerebro y la captación de azúcar marcado por las células cerebrales; la PET se usa cada vez con más frecuencia junto con la TC o la RM. [[K6 s. 422]]</li>
    <li><b>Captación de glucosa.</b> La fludesoxiglucosa, de uso frecuente, es un análogo biológicamente activo de la glucosa marcado con flúor-18, cuya semivida es de 110 minutos. [[K6 s. 423]] La concentración regional del trazador da una idea de la actividad metabólica del tejido a través de la captación de glucosa. [[K6 s. 423]]</li>
  </ul>
<h3>Pase del registro único al registro doble</h3>
<p>En la figura, el centro representa la aniquilación y el anillo, los receptores que rodean al paciente; al cambiar la dirección, la orientación de los dos fotones gira a la vez. [[K6 s. 422–423]] Con la opción de registro único, también se produce el segundo fotón, pero una sola señal no puede formar un par en el circuito de coincidencia. [[K6 s. 422–423]] Al seleccionar el par simultáneo, se marcan los dos receptores enfrentados. [[K6 s. 422]]</p>
<p>Al comparar la SPECT y la PET, diga primero la sustancia administrada al paciente y después el suceso esperado en el detector. [[K6 s. 421–423]] En la SPECT cerebral basta con que el trazador administrado emita radiación gamma; en la PET, el radionúclido administrado debe emitir primero un positrón y este debe encontrarse con un electrón en el tejido. [[K6 s. 421–423]]</p>
  <p>En el ejemplo del análogo de la glucosa marcado con flúor-18 se obtienen dos datos: los registros del detector explican dónde se acumula el trazador, y la propiedad biológica de la molécula explica qué función refleja esa distribución. [[K6 s. 422–423]] En este ejemplo, la función que se interpreta es la captación regional de glucosa; valorar el riego cerebral es otro campo de uso de la PET que el libro señala aparte. [[K6 s. 422–423]]</p>
</section>

<section class="wrap blk ders-sec" id="fk26-bt">
  <h2>El corte en la tomografía computarizada</h2>
  <p class="intro">La tomografía forma un corte a través de un objeto combinando las vistas de este obtenidas desde distintos ángulos. [[K6 s. 423–424]]</p>
  <div class="viz"><div class="viz-head"><h3>¿Qué componentes hay a ambos lados del anillo?</h3></div><div data-viz="fk26_bt"></div><p class="viz-cap" aria-live="polite"></p></div>
  <p>La tomografía computarizada (TC, en inglés CT o CAT) puede mostrar con detalle estructuras profundas que la radiografía plana no muestra. [[K6 s. 423]] Convertir numerosas vistas en un corte utilizable en la clínica exige una gran potencia de cálculo; el desarrollo de los ordenadores ha satisfecho en gran medida esta necesidad. [[K6 s. 423]]</p>
  <ul class="ozet">
    <li><b>Exploración helicoidal.</b> Con el paciente en la mesa, el anillo y el paciente avanzan uno respecto al otro; el tubo de rayos X y el detector opuesto giran juntos en el anillo. [[K6 s. 424]] La exploración helicoidal continua puede recorrer el cuerpo en pocos segundos y ayuda a limitar la dosis de radiación. [[K6 s. 424]]</li>
    <li><b>Reconstrucción del corte.</b> La serie continua de proyecciones tomadas desde distintos ángulos se transforma, mediante retroproyección y cálculos complejos, en los cortes que se ven en la pantalla. [[K6 s. 424]] A partir de estos datos también puede crearse una representación tridimensional de la estructura interna del cuerpo. [[K6 s. 424]]</li>
    <li><b>Lectura clínica.</b> Como en la radiografía simple, el hueso y otras estructuras densas aparecen en tonos claros. [[K6 s. 424]] En el traumatismo craneoencefálico, la TC puede mostrar la localización y la extensión de una hemorragia intracraneal u otras lesiones. [[K6 s. 424]] También pueden detectarse tumores cerebrales y tumores malignos de otros órganos, como el pulmón. [[K6 s. 424]]</li>
  </ul>
<div class="viz"><div class="viz-head"><h3>Cambie la proyección girando el anillo</h3></div><div data-viz="fk26_tarama"></div><p class="viz-cap" aria-live="polite"></p></div>
<p>Si deja el anillo en la misma posición, solo observa la pequeña estructura del esquema desde una dirección. [[K6 s. 423–424]] Al girar juntos el tubo y el detector opuesto, el haz atraviesa el mismo corte desde otra dirección; se obtiene una nueva vista que intervendrá en el cálculo. [[K6 s. 423–424]] El esquema muestra el cambio de dirección en un solo corte; en la exploración helicoidal se suma el avance relativo del paciente a lo largo del anillo. [[K6 s. 424]]</p>
<p>En el traumatismo craneoencefálico, el valor clínico del corte no es solo ver si hay una lesión, sino poder valorar el lugar de la hemorragia y la extensión del área que ocupa. [[K6 s. 424]] El mismo principio de imagen seccional puede usarse para detectar un tumor maligno en el pulmón. [[K6 s. 424]]</p>
  <h3>Resuelva una pregunta de imagen mediante la fuente y el receptor</h3>
  <dl class="fk26-yontem">
    <dt>Radiografía</dt><dd>El haz producido en el tubo situado a un lado del paciente es registrado por la película o el receptor digital del lado opuesto; la cantidad de radiación que llega al receptor varía según el tejido interpuesto. [[K6 s. 419–420]]</dd>
    <dt>TC</dt><dd>También se miden los rayos X que atraviesan al paciente, pero en lugar de una sola vista plana, las mediciones tomadas desde distintas direcciones se combinan en un corte. [[K6 s. 423–424]]</dd>
    <dt>SPECT</dt><dd>Busque la fuente dentro del paciente: la cámara registra los rayos gamma que emite el radiofármaco administrado al desintegrarse, y la distribución relativa en el tejido puede verse en cortes. [[K6 s. 421]]</dd>
    <dt>PET</dt><dd>La fuente vuelve a estar en el interior, pero los rayos que emparejan los receptores nacen del encuentro entre el positrón emitido por el trazador y un electrón del tejido; los dos registros se valoran conjuntamente. [[K6 s. 422–423]]</dd>
  </dl>
</section>

<section class="wrap blk ders-sec" id="fk26-p1">
  <h2>Part I · Verdadero/falso múltiple</h2>
  <p>Valore cada afirmación de forma independiente.</p>
  <div class="viz"><div data-viz="mtf" data-q="fk26-1"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="fk26-2"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="fk26-3"></div></div>
</section>
<section class="wrap blk ders-sec" id="fk26-p2">
  <h2>Part II · SOE 2</h2>
  <div class="card soe-soru"><h3>Pregunta inicial</h3>
  <p>Un paciente con traumatismo craneoencefálico va a someterse a una TC. ¿Dónde se origina la señal que llega al detector, cómo se obtiene un corte y qué buscaría en relación con la hemorragia?</p></div>
  <h3>Esquema de respuesta</h3>
  <ol class="iskelet">
    <li>El cátodo calentado libera electrones; cuando los electrones acelerados por el campo eléctrico chocan con el ánodo metálico, se producen rayos X. [[K6 s. 419]]</li>
    <li>Al atravesar al paciente, el haz se atenúa según el grosor y la densidad; el detector de la TC se sitúa frente al tubo. [[K6 s. 420]] [[K6 s. 424]]</li>
    <li>Mientras el tubo y el detector giran juntos en el anillo, el paciente pasa por el interior del anillo y se obtiene una exploración helicoidal continua. [[K6 s. 424]]</li>
    <li>Las proyecciones tomadas desde distintos ángulos se convierten en cortes en el ordenador; el hueso denso se ve en tono claro. [[K6 s. 424]]</li>
    <li>En los cortes valoro la localización y la extensión de la hemorragia intracraneal, así como las demás lesiones asociadas. [[K6 s. 424]]</li>
  </ol>
  <aside class="fk26-hesap"><b>Dibuje.</b> Sitúe en el anillo el tubo y el detector opuesto; señale el paso del haz por el paciente, el sentido de giro del par y el avance de la mesa. [[K6 s. 424]]</aside>
  <h3>Posibles preguntas adicionales</h3><ul class="ozet">
    <li>¿Cómo protege al personal? Explique el papel del delantal de plomo y del protector tiroideo. [[K6 s. 420]]</li>
    <li>¿Qué señales que salen del paciente se detectan en la SPECT y en la PET? Explique la función del circuito de coincidencia. [[K6 s. 421–423]]</li>
    <li>Al expresar una dosis terapéutica en Gy y una dosis equivalente en Sv, ¿qué diferencia tiene en cuenta? [[K6 s. 417]]</li>
  </ul>
</section>
<section class="wrap blk ders-sec" id="fk26-ozet">
  <h2>Resumen</h2>
  <ul class="ozet">
    <li>Un núcleo inestable puede emitir partículas o radiación electromagnética; con cada semivida, el número de núcleos restantes vuelve a reducirse a la mitad. [[K6 s. 412]] [[K6 s. 415–416]]</li>
    <li>La ionización puede dañar el ADN; la radioterapia dirige este efecto hacia el tumor. [[K6 s. 417–418]]</li>
    <li>En la radiografía y la TC se miden los rayos X que atraviesan el tejido; la TC forma cortes a partir de datos de distintos ángulos. [[K6 s. 419–420]] [[K6 s. 423–424]]</li>
    <li>La SPECT detecta los fotones gamma individuales que salen del trazador, y la PET, los pares de fotones originados en la aniquilación del positrón con el electrón. [[K6 s. 421–423]]</li>
  </ul>
  <div data-viz="tamam" data-modul="fizik" data-bolum="26"></div>
  <nav class="ders-gec" aria-label="Entre lecciones"><a href="#/dersler/fizik/25">← Resonancia magnética</a><a href="#/dersler/fizik/27">Siguiente: Conceptos matemáticos básicos: funciones, cálculo, crecimiento y decaimiento exponenciales →</a></nav>
</section>`
};
