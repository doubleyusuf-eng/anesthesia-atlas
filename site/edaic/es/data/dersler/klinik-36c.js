VERI.sorular = VERI.sorular || {};
(function () {
  'use strict';

  const K8 = (s) => `[[K8 C2 s. ${s}]]`;
  const sekil = (id, baslik, alt = '') =>
    `<div class="viz"><div class="viz-head"><h3>${baslik}</h3></div><div data-viz="kl36c_${id}"></div><p class="viz-cap" aria-live="polite"></p>${alt ? `<p class="viz-foot">${alt}</p>` : ''}</div>`;
  const tablo = (baslik, bas, satir) =>
    `<div class="tbl-wrap"><table class="tbl"><caption>${baslik}</caption><thead><tr>${bas.map((b) => `<th scope="col">${b}</th>`).join('')}</tr></thead><tbody>${satir.map((r) => `<tr>${r.map((h) => `<td>${h}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;

  const NAV = [
    ['sakrum', 'Hiato sacro'],
    ['kaudal', 'Técnica caudal'],
    ['volum', 'Volumen y catéter'],
    ['bosluk', 'Espacio epidural'],
    ['secim', '¿Qué nivel?'],
    ['lomber', 'Epidural lumbar'],
    ['infuzyon', 'Dosis, infusión, PCEA'],
    ['torasik', 'Torácica, cervical'],
    ['bos', 'Raquídea: LCR y circulación'],
    ['spinal', 'Raquídea: técnica y dosis'],
    ['p1', 'Part I'],
    ['p2', 'Part II'],
    ['ozet', 'Resumen']
  ];

  SAYFALAR['dersler/klinik/36c'] = {
    grup: 'dersler',
    eyebrow: 'Anestesia clínica · Capítulo 36 · Lección 36c · suplemento de Miller',
    baslik: 'Bloqueos neuroaxiales pediátricos: caudal, epidural lumbar/torácica y anestesia raquídea neonatal',
    lede: `En el niño, la edad condiciona la técnica del bloqueo neuroaxial. El bloqueo caudal es fácil hasta los 6–7 años, el ángulo de la aguja epidural varía con las curvas de la columna, y la anestesia raquídea del recién nacido requiere una dosis mayor por kilogramo y dura poco. ${K8('824, 826, 828–830')}`,
    html: `<nav class="wrap ders-nav" aria-label="En esta lección">${NAV.map(([id, ad], i) => `<button type="button" data-scroll="kl36c-${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="kl36c-sakrum">
  <h2>¿Por qué es más difícil localizar el hiato sacro a partir de los 6–7 años?</h2>
  <p class="intro">El bloqueo caudal es probablemente el bloqueo central más frecuente en el niño. Es sencillo y con pocas complicaciones; aun así, ha disminuido en algunos países a medida que se generalizaron los bloqueos periféricos guiados por ecografía. ${K8(824)}</p>
  ${sekil('hiatus', 'Trayecto de la aguja en el sacro en crecimiento', `El corte es esquemático; 30 mm, 21 mm, 25 mm y los límites de edad proceden del libro. ${K8(824)}`)}
  <p>El hiato sacro es una abertura en forma de U o de V que resulta de la falta de fusión posterior del arco de S5 y, con frecuencia, de S4. A ambos lados hay cuernos sacros palpables; por encima lo cubre la membrana sacrococcígea, continuación del ligamento amarillo. ${K8(824)}</p>
  ${tablo(`Tres medidas para la aguja ${K8(824)}`, ['Medida', 'Edad', 'Valor'], [
    ['Vértice del hiato – extremo del saco dural', '10 meses–18 años', 'Unos 30 mm (desviación estándar 10 mm; intervalo 13,6–54,7)'],
    ['Piel – pared anterior del sacro', '2 meses–7 años', 'Media 21 mm (10–39)'],
    ['Piel – espacio epidural caudal', 'Todas las edades', 'Muy poco influido por la edad y el peso']
  ])}
  <p>Por eso, una aguja caudal de 25 mm alcanza el espacio en la mayoría de los niños, pero por lo general no llega a la duramadre. ${K8(824)} En el estudio, la distancia más corta entre el vértice del hiato y el saco dural fue de 13,6 mm. Por tanto, la longitud de la aguja por sí sola no es una garantía. ${K8(824)}</p>
  <ul>
    <li><b>Hasta 1 año de edad</b> las cinco vértebras sacras se distinguen por separado y se parecen a las lumbares. ${K8(824)}</li>
    <li><b>Entre los 2 y los 6 años</b> se fusionan los cinco centros primitivos de osificación de cada vértebra; el estímulo es la carga mecánica de la bipedestación en el niño que camina. ${K8(824)}</li>
    <li><b>A partir de los 6–7 años</b> cambia el eje del sacro, el hiato resulta más difícil de encontrar e incluso puede cerrarse. La grasa epidural también se vuelve más densa y reduce la extensión del fármaco. ${K8(824)}</li>
  </ul>
  <p>El fracaso total o parcial es del 3–11% y se observa sobre todo por encima de los 7 años. Un bloqueo eficaz, en cambio, atenúa de forma notable la respuesta endocrina al estrés quirúrgico. ${K8(824)}</p>
</section>

<section class="wrap blk ders-sec" id="kl36c-kaudal">
  <h2>Bloqueo caudal: ¿a quién y cómo?</h2>
  <p class="intro">El bloqueo caudal es adecuado para la mayoría de las intervenciones de la mitad inferior del cuerpo, sobre todo por debajo del ombligo, y suele realizarse bajo anestesia superficial. ${K8(824)}</p>
  ${sekil('kaudal', 'Referencias y las dos posiciones de la aguja', `La imagen se dibujó para este atlas. ${K8('824–825')}`)}
  <div class="cols">
    <div class="card">
      <h3>Indicación</h3>
      <ul>
        <li>Reparación de hernia inguinal. ${K8(824)}</li>
        <li>Cirugía urinaria y gastrointestinal. ${K8(824)}</li>
        <li>Ortopedia de pelvis y de extremidad inferior. ${K8(824)}</li>
        <li>Lactante nacido prematuramente con edad posconcepcional menor de 50–60 semanas: dosis única o catéter con el niño despierto, tras anestesia local alrededor del hiato. ${K8(824)}</li>
      </ul>
    </div>
    <div class="card">
      <h3>Contraindicación</h3>
      <ul>
        <li>Malformación mayor del sacro: mielomeningocele, espina bífida abierta. ${K8(824)}</li>
        <li>Meningitis. ${K8(824)}</li>
        <li>Hipertensión intracraneal. ${K8(824)}</li>
      </ul>
      <p>Las contraindicaciones comunes a todos los bloqueos neuroaxiales están en la <a href="#/dersler/klinik/36b">36b</a>.</p>
    </div>
  </div>
  <h3>Técnica por palpación</h3>
  <ol>
    <li><b>Posición:</b> decúbito lateral. En el prematuro despierto, sobre todo, decúbito prono; se coloca una toalla bajo la pelvis o se flexionan las piernas en posición de «rana». ${K8(824)}</li>
    <li><b>Hiato:</b> siga la línea de las apófisis espinosas hasta el nivel de la articulación sacrococcígea y localice los dos cuernos y la V entre ellos. ${K8(824)}</li>
    <li><b>Entrada:</b> introduzca la aguja perpendicular a la piel. ${K8(825)}</li>
    <li><b>Dirección:</b> cuando se perfore la membrana sacrococcígea, oriente la aguja en sentido cefálico. ${K8(825)}</li>
  </ol>
  <p>Se dice que las dos espinas ilíacas posterosuperiores y el hiato forman un triángulo equilátero. Cuando la palpación no basta, esta suposición no ayuda a encontrar el hiato; pase a la ecografía. ${K8('824–825')} Las normas de dosis de prueba y aspiración están en la <a href="#/dersler/klinik/36b">36b</a>, y el bloqueo caudal básico, en la <a href="#/dersler/klinik/19c">19c</a>.</p>
  ${sekil('us', 'Hiato sacro en la ecografía: transversal y luego longitudinal', `Corte ecográfico esquemático. ${K8('823–826')}`)}
  <ol>
    <li><b>Plano transversal:</b> localice el hiato entre los dos cuernos. La línea brillante superior es la membrana sacrococcígea; la inferior, el borde posterior de la superficie pelviana del sacro; el hiato queda entre ambas. ${K8(823)}</li>
    <li><b>Plano longitudinal:</b> gire la sonda. La membrana es una banda gruesa y brillante inclinada hacia caudal. En el niño mayor puede hacer falta un plano paramediano. ${K8(824)}</li>
    <li><b>Aguja:</b> toda la longitud de la aguja se sigue mejor en el corte longitudinal. Durante la colocación pueden aprovecharse las imágenes transversal y longitudinal. ${K8(824)}</li>
    <li><b>Inyección:</b> se puede volver al plano transversal. El espacio caudal se expande y se aprecia turbulencia local. ${K8(824)}</li>
  </ol>
  <p>Antes del procedimiento, la ecografía permite explorar el nivel en que termina el saco dural y buscar disrafismo espinal. Roberts y colaboradores tomaron como criterio de éxito el desplazamiento de la duramadre durante la dosis de prueba con suero salino: sensibilidad del 96,5%, y especificidad y valor predictivo positivo del 100%. El método resultó superior a la prueba del «swoosh». ${K8(825)}</p>
  <h3>Complicación</h3>
  <p>Con el material adecuado, las complicaciones son raras y casi siempre menores. El suceso temido es administrar anestésico local tras una punción dural inadvertida: puede producirse colapso circulatorio o apnea. En un registro de 18 650 bloqueos caudales, la tasa global de complicaciones fue del 1,9%; no se notificaron secuelas transitorias ni permanentes. La frecuencia de sucesos preocupantes para la seguridad se estimó en 0,005%. ${K8(824)}</p>
</section>

<section class="wrap blk ders-sec" id="kl36c-volum">
  <h2>En el bloqueo caudal, el volumen determina el nivel</h2>
  <p class="intro">K8 presenta el esquema de Armitage como la recomendación más fiable para elegir el volumen caudal. ${K8(825)}</p>
  ${sekil('volum', 'Aumente el volumen y siga el límite superior del bloqueo', `En el esquema de Armitage se dibujó T6 como representación del tórax medio. El T6 del estudio de Hong es el nivel medido. ${K8(825)}`)}
  ${tablo(`Esquema de Armitage ${K8(825)}`, ['Volumen', 'Bloqueo'], [
    ['0,5 mL/kg', 'Todos los dermatomas sacros'],
    ['1 mL/kg', 'Todos los dermatomas sacros y lumbares'],
    ['1,25 mL/kg', 'Límite superior al menos en el tórax medio; posible extensión excesiva (por encima de T4)']
  ])}
  <p><b>En la práctica se prefiere no superar 1 mL/kg.</b> ${K8(825)}</p>
  <p>¿Qué ocurre si la misma dosis se administra en distinto volumen? Hong y colaboradores dieron 2,25 mg/kg de ropivacaína a los dos grupos. En el grupo de gran volumen y baja concentración, el bloqueo llegó más alto y se tardó más en necesitar el primer analgésico. ${K8(825)}</p>
  ${tablo(`Hong: misma dosis de ropivacaína, dos volúmenes ${K8(825)}`, ['Solución', 'Límite superior', 'Hasta el primer analgésico'], [
    ['0,15%, 1,5 mL/kg', 'T6 (T3–T11)', '554,5 min'],
    ['0,225%, 1 mL/kg', 'T11 (T8–L2)', '363 min']
  ])}
  <p>Los tiempos se emparejaron según la indicación del texto de que la analgesia fue más larga en el grupo de mayor volumen. ${K8(825)} Es una pauta de investigación. El volumen de 1,5 mL/kg supera el límite preferido de 1 mL/kg indicado antes. El bloqueo alcanzó T3 en al menos un niño. ${K8(825)}</p>
  <h3>Catéter caudal</h3>
  <p>El bloqueo caudal es básicamente de inyección única; a veces se coloca un catéter para una dosis de repetición o una infusión. ${K8(824)}</p>
  <ul>
    <li><b>Longitud:</b> 2–3 cm en el espacio epidural. ${K8(824)}</li>
    <li><b>Avance largo:</b> como la grasa del lactante es fluida, la punta puede ascender a nivel lumbar e incluso torácico. Solo debe hacerlo un experto. ${K8(824)} En el 28% de los casos la punta se encontró en una posición errónea; compruebe siempre su posición. ${K8(825)}</li>
    <li><b>Tunelización:</b> se ha propuesto para reducir la contaminación bacteriana. ${K8(825)}</li>
  </ul>
  ${tablo(`Comprobación de la punta del catéter ${K8(825)}`, ['Método', '¿Cómo y con qué fiabilidad?'], [
    ['Radiografía con contraste', 'Es el método habitual'],
    ['Estimulación eléctrica', 'Exige una corriente bastante alta; su seguridad no está demostrada'],
    ['Comparación de ECG', 'Si el trazado obtenido por el guía metálica del catéter es igual al del electrodo colocado sobre la línea de las apófisis espinosas en el nivel objetivo, la posición es correcta. Es no invasivo; el segundo trazado es difícil de leer, sobre todo en el niño despierto y que se mueve'],
    ['Ecografía', 'Es la técnica no invasiva más prometedora']
  ])}
  <p><b>Dosis de repetición:</b> la segunda inyección no se administra antes de 60 minutos con un fármaco de acción corta ni de 90 con uno de acción larga, y equivale a la mitad de la primera dosis. Para las inyecciones siguientes se indica el mismo tiempo de espera. ${K8(825)}</p>
  <div class="note plain"><b>Nota del Atlas.</b> La «mitad de la segunda dosis» que el libro da para la tercera dosis equivale aquí a 1/4, y el 1/6 escrito solo cuadra si la segunda dosis es 1/3 (<a href="#/dersler/klinik/36a">36a</a>). No fije dosis a partir de esta línea contradictoria. ${K8('812, 825')}</div>
</section>

<section class="wrap blk ders-sec" id="kl36c-bosluk">
  <h2>Espacio epidural del niño: la posición mueve la médula</h2>
  <p class="intro">En el niño las vértebras son móviles y los ligamentos, elásticos. La posición que usted elija modifica tanto la localización de la médula como las referencias de superficie. ${K8(826)}</p>
  ${sekil('kord', '¿Sentado o lateral? Posición de la médula', `El desplazamiento de la médula y la banda alrededor de la línea de Tuffier son esquemáticos. ${K8(826)}`)}
  <ul>
    <li><b>Sentado:</b> la médula se desplaza hacia atrás y se acerca a los arcos vertebrales; reconocer el espacio resulta más difícil. ${K8(826)}</li>
    <li><b>Decúbito lateral, flexionado:</b> la médula se aleja del ligamento amarillo y el espacio epidural se ensancha. Es la posición preferida para el catéter. ${K8(826)}</li>
    <li><b>Línea de Tuffier:</b> une las dos crestas ilíacas y pasa por L5–S1 hasta 1 año de edad, y por L4–L5 en el niño mayor y el adulto. La flexión modifica el nivel que corta la línea en el 58,3% de los pacientes. ${K8(826)}</li>
    <li><b>Columna:</b> al nacer tiene una sola curva, cifótica; la lordosis lumbar llega con la marcha. Hasta entonces las apófisis espinosas son paralelas y la aguja entra perpendicular a la espalda. Las vértebras son cartilaginosas y pueden lesionarse. ${K8(826)}</li>
  </ul>
  <p>El espacio epidural se extiende desde el foramen magno hasta el hiato sacro; por detrás está limitado por la lámina y el ligamento amarillo. Se comunica libremente con el espacio paravertebral y con las raíces nerviosas. En el manguito dural, cerca del ganglio espinal, las granulaciones aracnoideas protruyen; el anestésico local pasa fácilmente por ahí al espacio subaracnoideo. Contiene vasos y linfáticos, y hasta los 6–8 años está lleno de grasa laxa. ${K8(826)}</p>
  <h3>Inyección rápida, presión alta</h3>
  <p>Vas y colaboradores midieron la presión a través de un catéter epidural de 20 G en 20 lactantes. Al entrar en el espacio, la presión era de 1 ± 10 mmHg (de −17 a +16). ${K8(826)}</p>
  ${tablo(`Velocidad de inyección y presión epidural (mmHg) ${K8(826)}`, ['Velocidad', 'Pico', '1 min tras el final'], [
    ['1 mL/min', '27,8 ± 18,6', '12 ± 5,5'],
    ['0,5 mL/min', '15,2 ± 9,5', '14,8 ± 5,4']
  ])}
</section>

<section class="wrap blk ders-sec" id="kl36c-secim">
  <h2>Epidural: ¿a quién y desde qué nivel?</h2>
  <p class="intro">El niño pequeño tolera la epidural sin cambios hemodinámicos importantes. El nivel de entrada es discutido; depende de la edad y de la experiencia del anestesiólogo. ${K8('826–827')}</p>
  ${sekil('secim', 'Caudal, lumbar, torácica: árbol de decisión', `Para una dosis única en cirugía infraumbilical suele elegirse la vía caudal en el lactante y el niño pequeño, y la lumbar en el niño mayor. El avance largo de un catéter desde la vía caudal se reserva a los expertos. ${K8('824, 827')}`)}
  <p>El libro recomienda la epidural para todas las intervenciones mayores abdominales, retroperitoneales, pélvicas y torácicas. Esto incluye la reparación de pectus excavatum (preferiblemente con dos catéteres) y la cirugía de la escoliosis. Unos pocos centros la usan también en cirugía cardiaca, pero la mayoría de los autores la consideran contraindicada por la anticoagulación. ${K8('826–827')}</p>
  <p>Si se va a colocar catéter, a cualquier edad se prefiere la vía lumbar; el motivo es la proximidad de la entrada caudal al ano y la contaminación, aunque rara. ${K8(827)} Para un nivel torácico alto, la vía más fiable es la epidural torácica. Si no hay experiencia, algunos autores proponen el avance largo desde la vía caudal; esto también exige experiencia y suerte. Incluso en manos expertas, casi el 30% de los catéteres acaban en un lugar equivocado. ${K8(827)}</p>
  <p>Riesgos graves del avance largo: traumatismo medular o vascular, contaminación bacteriana y rotura o acodamiento alrededor de una raíz nerviosa al retirar el catéter. ${K8(827)}</p>
  ${tablo(`Contraindicaciones específicas de la epidural ${K8(827)}`, ['Situación', 'Decisión'], [
    ['Malformación grave de la columna y la médula (excepto espina bífida oculta)', 'Contraindicada'],
    ['Lesión o tumor intraespinal', 'Contraindicada'],
    ['Médula anclada', 'Contraindicada'],
    ['Hidrocefalia, presión intracraneal alta, epilepsia inestable, disminución de la distensibilidad (compliancia) intracraneal', 'Evítela en la mayoría de los casos; según las circunstancias, la contraindicación puede no ser absoluta'],
    ['Cirugía de columna previa', 'Dificulta o imposibilita la epidural y la raquídea; no es contraindicación si no hay lesión medular subyacente']
  ])}
</section>

<section class="wrap blk ders-sec" id="kl36c-lomber">
  <h2>Epidural lumbar: conozca la profundidad de antemano</h2>
  <p class="intro">La técnica es parecida a la del adulto (<a href="#/dersler/klinik/22d">22d</a>), pero el niño suele estar bajo anestesia y el espacio es muy superficial. ${K8('824, 827')}</p>
  ${sekil('mesafe', '¿Cuántos milímetros hay de la piel al objetivo?', `Los puntos son valores aproximados leídos del gráfico del libro. La línea discontinua es una estimación aproximada para 6 meses–10 años. ${K8('824, 827')}`)}
  <p>La estimación de 1 mm por kilo es útil entre los 6 meses y los 10 años. ${K8(827)} El gráfico muestra por qué es solo una guía aproximada: en el niño pequeño la curva queda por encima de esta línea. ${K8(824)} La ecografía mide con exactitud la distancia al ligamento amarillo y a la duramadre posterior. ${K8(827)}</p>
  <ol>
    <li><b>Posición:</b> semiprono, con el lado operado abajo y la columna flexionada. El niño despierto puede sentarse. ${K8(827)}</li>
    <li><b>Nivel:</b> entre por la línea media, por debajo de L2–L3, que representa el límite inferior del cono. ${K8(827)} En el recién nacido el cono termina a nivel L3 o L4; elija un nivel más bajo (<a href="#/dersler/klinik/36a">36a</a>). ${K8(808)}</li>
    <li><b>Vía paramediana:</b> es una opción si hay una anomalía de las apófisis espinosas o una deformidad de la columna. ${K8(827)}</li>
    <li><b>Pérdida de resistencia:</b> el suero salino es lo más habitual. El aire o el dióxido de carbono quizá sean más sensibles en el recién nacido y el lactante. ${K8(827)} Si trabaja con ecografía, use suero salino; facilita la imagen. ${K8(826)}</li>
    <li><b>Comprobación:</b> desconecte la jeringa; no debe salir sangre ni líquido cefalorraquídeo (LCR). ${K8(827)}</li>
    <li><b>Inyección:</b> administre despacio por la aguja o por el catéter. En menores de 2 años, una sonda colocada sobre la línea de las apófisis espinosas muestra el desplazamiento progresivo de la duramadre. ${K8(827)}</li>
  </ol>
  ${sekil('kateter', '¿Cuántos centímetros hay que avanzar el catéter?', `Corte longitudinal esquemático. ${K8(827)}`)}
  <p>El catéter no debe pasar de 3 cm en el espacio. Más longitud causa acodamiento, anudamiento, bloqueo unilateral o extensión irregular. La tunelización reduce la salida accidental y la contaminación. La punta de un catéter de avance largo se comprueba como en el bloqueo caudal. ${K8(827)}</p>
  <p>La ecografía permite ver el canal espinal, la posición de la médula y el espacio entre el ligamento amarillo y la apófisis espinosa situada en sentido caudal. ${K8(827)}</p>
  <p><b>Límite de la ecografía:</b> la aguja está en la línea media y la sonda en un plano longitudinal paramediano; esta relación tangencial puede dificultar la visión del cuerpo y de la punta. Para seguir el catéter en tiempo real hace falta una segunda mano. La ecografía no le impide comprobar de forma continua la pérdida de resistencia. ${K8(826)}</p>
</section>

<section class="wrap blk ders-sec" id="kl36c-infuzyon">
  <h2>Dosis epidural, infusión y control por el paciente</h2>
  <p class="intro">Primero determine el volumen según el nivel necesario y después la dosis máxima por hora según la edad. ${K8('827–828')}</p>
  ${sekil('infuzyon', 'Calcule la velocidad de infusión con la Tabla 76.8', `Las velocidades son los límites máximos de la tabla del libro; el valor en mL/h se obtiene multiplicando por el peso. ${K8(828)}`)}
  <p><b>Volumen:</b> para un neurómero se necesitan aproximadamente 0,1 mL/año de edad. El volumen habitual es de 0,5–1 mL/kg (máximo 20 mL). En más del 80% de los pacientes el límite superior del bloqueo sensitivo queda entre T9 y T6. ${K8(827)}</p>
  ${tablo(`Dosis epidural inicial y de repetición ${K8('827–828')}`, ['Fármaco', 'Inicial', 'Repetición (según la puntuación del dolor)'], [
    ['Bupivacaína, levobupivacaína', '0,25% + adrenalina 5 µg/mL (1/200 000)<br>&lt; 20 kg: 0,75 mL/kg<br>20–40 kg: 8–10 mL (o 0,1 mL/año de edad por neurómero)<br>&gt; 40 kg: como en el adulto', '0,25% o 0,125%, 0,1–0,3 mL/kg, cada 6–12 horas'],
    ['Ropivacaína', '0,2%; en mL/kg igual que la bupivacaína', '0,15% o 0,2%, 0,1–0,3 mL/kg, cada 6–12 horas'],
    ['Adyuvante', 'Evítelo por debajo de los 6 meses<br>Fentanilo 1–2 µg/kg o sufentanilo 0,1–0,6 µg/kg o clonidina 1–2 µg/kg', 'Morfina sin conservantes 25–30 µg/kg, cada 8 horas']
  ])}
  ${tablo(`Velocidad máxima en infusión continua: bupivacaína, levobupivacaína ${K8(828)}`, ['Edad', 'mg/kg/h', 'Al 0,125%', 'Al 0,0625%'], [
    ['&lt; 4 meses', '0,2', '0,15 mL/kg/h', '0,3 mL/kg/h'],
    ['4–18 meses', '0,25', '0,2 mL/kg/h', '0,4 mL/kg/h'],
    ['&gt; 18 meses', '0,3–0,375', '0,3 mL/kg/h', '0,6 mL/kg/h']
  ])}
  <ul>
    <li><b>Infusión de ropivacaína:</b> los mismos mg/kg/h según la edad; concentración del 0,1%, 0,15% o 0,2%. <b>En menores de 3 meses no pase de 36 horas.</b> ${K8(828)}</li>
    <li><b>Elija un solo adyuvante para la infusión:</b> fentanilo 1–2, sufentanilo 0,25–0,5, morfina 10 o hidromorfona 1–3 µg/mL. ${K8(828)}</li>
    <li><b>Inyección única:</b> clonidina 1–2 µg/kg; en la indicación adecuada, morfina 30 µg/kg o hidromorfona 10 µg/kg. Al principio se evita el adyuvante en menores de 6 meses. ${K8('827–828')}</li>
    <li><b>La cirugía mayor con dolor prolongado</b> requiere catéter e infusión posoperatoria. ${K8(827)}</li>
  </ul>
  <p>Los límites en miligramos están en la <a href="#/dersler/klinik/36b">36b</a>, y la acumulación en la infusión, en la <a href="#/dersler/klinik/36a">36a</a>.</p>
  <div class="note plain"><b>Nota del Atlas.</b> En la tabla del libro, la clonidina para infusión figura como «clonidina 0,3 en solución de 1 µg/mL»; falta la unidad. No use esta línea como dosis. ${K8(828)}</div>
  <h3>Analgesia epidural controlada por el paciente (PCEA)</h3>
  <p>Es una opción para el niño maduro que comprende el concepto y quiere usarla. ${K8(827)}</p>
  ${tablo(`Dos estudios prospectivos ${K8('827–828')}`, ['', '128 niños, &gt; 5 años', '58 niños, 7–12 años, ortopedia de extremidad inferior'], [
    ['Solución', 'Bupivacaína 0,0625% o 0,125% + fentanilo 2–10 µg/mL', 'Ropivacaína 0,2%'],
    ['Basal', '≤ 0,2 mL/kg/h', '1,6 mL/h'],
    ['Bolo', '1–3 mL, cada 15–30 minutos', '2 mL, intervalo de bloqueo de 10 min'],
    ['Límite superior', 'Bupivacaína 0,4 mg/kg/h', 'No figura en el libro'],
    ['Comparación', 'Ninguna', 'Infusión continua de 0,2 mL/kg/h'],
    ['Resultado', 'Éxito del 90,1%; el tratamiento se suspendió en el 6,1% por efectos adversos y en el 3,8% por analgesia insuficiente', 'Puntuaciones de dolor iguales y excelentes; con PCEA, la mitad de ropivacaína por hora']
  ])}
</section>

<section class="wrap blk ders-sec" id="kl36c-torasik">
  <h2>Epidural torácica y cervical</h2>
  <p class="intro">La epidural torácica se reserva para la cirugía torácica y del abdomen superior que requiere analgesia prolongada; por eso se hace con catéter. Por sus indicaciones limitadas y el riesgo de lesión medular, no es habitual en el niño. ${K8(828)}</p>
  ${sekil('torasik', 'La inclinación de la aguja aumenta con la edad', `La relación entre la edad y el ángulo es esquemática. Los 14 años no constituyen un umbral. El libro indica entrada perpendicular por debajo de 1 año y después dirección cefálica de hasta 45 grados. ${K8(828)}`)}
  <p>Por debajo de 1 año, sobre todo con la columna flexionada, se parece a la entrada lumbar: la aguja es perpendicular a la línea de las apófisis espinosas. Con el crecimiento y las curvas, la técnica se aproxima a la del adulto; la aguja de Tuohy se orienta en sentido cefálico, con un ángulo de hasta 45 grados respecto a la piel. La vía paramediana rara vez es necesaria. ${K8(828)} En el lactante, la ecografía muestra la duramadre, el avance de la aguja y, con frecuencia, la posición final de la punta del catéter. ${K8(828)}</p>
  <p><b>La epidural cervical</b> no tiene indicación quirúrgica en el niño. Muy rara vez se considera en dolor crónico o, casi solo en el adolescente, antes de la amputación del brazo a nivel de la escápula (osteosarcoma de húmero) para prevenir el dolor fantasma. La técnica es la del adulto. ${K8(829)}</p>
</section>

<section class="wrap blk ders-sec" id="kl36c-bos">
  <h2>Raquídea: ¿por qué la dosis por kilogramo es mayor en el lactante?</h2>
  <p class="intro">En el lactante el LCR por kilo es abundante y su proporción en el canal espinal es grande. Como el fármaco se diluye en más líquido, la dosis en mg/kg aumenta. ${K8(829)}</p>
  ${sekil('bos', 'Volumen de LCR y proporción espinal', `La columna se basa en el límite inferior de 10 mL/kg para el recién nacido y en el límite superior de 2 mL/kg para el adulto. ${K8(829)}`)}
  ${tablo(`Volumen y distribución del LCR ${K8(829)}`, ['Edad', 'LCR (mL/kg)', 'Proporción subaracnoidea espinal'], [
    ['Recién nacido', '&gt; 10', 'Aproximadamente la mitad'],
    ['Lactante, &lt; 15 kg', '4', 'Aproximadamente la mitad'],
    ['Niño', '3', 'Aproximadamente la mitad en el niño pequeño'],
    ['Adolescente, adulto', '1,5–2', '25% en el adulto']
  ])}
  <p>Por debajo de 1 año, la médula y el saco dural terminan más abajo. En el lactante en decúbito supino la presión del LCR es baja y con anestesia general lo es aún más. Por eso avance la aguja despacio y compruebe el reflujo de LCR antes de avanzar. ${K8(829)}</p>
  <h3>Circulación</h3>
  <ul>
    <li><b>Mayores de 5 años:</b> responden como el adulto. ${K8(829)}</li>
    <li><b>Más pequeños:</b> no se espera hipotensión ni bradicardia marcadas, ni siquiera con una malformación cardiaca. ${K8(829)}</li>
    <li><b>Excepción:</b> en lactantes de 1,5–5 meses, la presión arterial media descendió en los primeros 10 minutos tras 0,8 mg/kg de bupivacaína al 0,5%. El descenso fue transitorio, bien tolerado y se corrigió rápidamente con líquido intravenoso. ${K8(829)}</li>
    <li><b>Prematuro:</b> en lactantes de 41 semanas posconcepcionales, un descenso similar se acompañó de disminución del flujo sanguíneo cerebral. ${K8(829)}</li>
  </ul>
</section>

<section class="wrap blk ders-sec" id="kl36c-spinal">
  <h2>Raquídea: indicación, técnica, dosis</h2>
  <p class="intro">El paciente clásico es un lactante nacido prematuramente, con edad posconcepcional menor de 60 semanas, en quien se planea una reparación de hernia inguinal. La anestesia general e incluso la sedación ligera lo predisponen a la apnea posoperatoria. ${K8(829)}</p>
  ${sekil('spinal', 'Anestesia raquídea en el lactante sentado y en decúbito lateral', `La imagen se dibujó para este atlas. ${K8(829)}`)}
  <p><b>Ni siquiera la anestesia raquídea sin sedación previene del todo la apnea.</b> La apnea puede aparecer también antes de la operación. Ingrese al lactante de riesgo y manténgalo en observación. ${K8(829)}</p>
  <p>Los demás usos son limitados y discutidos: cirugía electiva del abdomen inferior y de la extremidad inferior, a veces cirugía cardiaca o cateterismo. El posible efecto neurocognitivo de la anestesia general ha aumentado el interés por la anestesia raquídea en el lactante. ${K8(829)}</p>
  <p>La técnica es parecida a la punción lumbar; el lactante se coloca en decúbito lateral o sentado. Lo más habitual son la tetracaína y la bupivacaína hiperbáricas; la bupivacaína isobárica también es una opción. Según el libro, la ropivacaína y la levobupivacaína no están aprobadas para la anestesia raquídea en el niño. ${K8(829)}</p>
  ${tablo(`Dosis de anestesia raquídea en el recién nacido, solución al 0,5% ${K8(830)}`, ['Fármaco', 'Dosis', 'Duración'], [
    ['Tetracaína', '0,6–1 mg/kg', '60–75 min'],
    ['Bupivacaína', '0,5–1 mg/kg', '65–75 min'],
    ['Ropivacaína', '1,08 mg/kg', '50–70 min'],
    ['Levobupivacaína', '1 mg/kg', '75–90 min']
  ])}
  <p>Con tetracaína o bupivacaína se administran 0,5–0,8 mg/kg para un nivel bajo–medio y 1 mg/kg para un nivel alto (T2–T4). El riesgo de toxicidad de las amidas es alto en el recién nacido y el lactante, y aumenta más con la ictericia. ${K8(830)}</p>
  <p><b>Al crecer, los mg/kg disminuyen.</b> ${K8(830)}</p>
  ${tablo(`Dosis notificadas en el niño mayor, solución al 0,5% ${K8(830)}`, ['Fármaco', 'Edad', 'Dosis'], [
    ['Bupivacaína hiperbárica', '6 meses–14 años', '0,2 mg/kg; éxito del 98%'],
    ['Levobupivacaína', '1–14 años', '0,3 mg/kg'],
    ['Ropivacaína', '1–17 años', '0,5 mg/kg']
  ])}
  <div class="note plain"><b>Nota del Atlas.</b> En el apartado lactante–adolescente de la Tabla 76.9, a cuatro fármacos les corresponden ocho filas de dosis. Como los escalones de peso y el límite de 20 mg no pudieron emparejarse con seguridad, arriba solo se muestran las dosis de los estudios citados en el texto. ${K8(830)}</div>
  <ul>
    <li><b>Adyuvante:</b> clonidina 1 µg/kg (recién nacido), fentanilo 1 µg/kg (menor de 1 año), morfina 4–5 µg/kg (cualquier edad). El objetivo es prolongar la duración. ${K8(830)} En la tabla general de aditivos hay valores distintos para la morfina intratecal (10, máximo 20 µg/kg). No interprete estas dos tablas como un único intervalo de dosis. ${K8('814, 830')}</li>
    <li><b>En el paciente cardiaco</b> se han usado dosis más altas de morfina para lograr una analgesia posoperatoria suficiente. ${K8(830)}</li>
  </ul>
  <h3>Límites y complicaciones</h3>
  <ul>
    <li><b>Fracaso:</b> la técnica es difícil en el recién nacido y el lactante; 10–25%. ${K8(830)}</li>
    <li><b>Corta duración, sin analgesia persistente:</b> a menudo se plantea un bloqueo caudal con el niño despierto o un bloqueo ilioinguinal/iliohipogástrico adicional. ${K8(830)}</li>
    <li><b>Cefalea pospunción dural:</b> es rara por debajo de los 8 años, pero ocurre. Una aguja de punta de lápiz puede reducir su frecuencia. ${K8(830)}</li>
    <li><b>Otras:</b> todas las complicaciones de la epidural lumbar pueden aparecer también tras la raquídea ${K8(830)}; el cuadro del adulto está en la <a href="#/dersler/klinik/22e">22e</a>.</li>
  </ul>
</section>

<section class="wrap blk ders-sec" id="kl36c-p1">
  <h2>Part I · Práctica de MTF (verdadero–falso múltiple)</h2>
  <p class="intro">3 preguntas de verdadero–falso de cinco ítems sobre bloqueo caudal, técnica epidural y dosis, y anestesia raquídea en el lactante.</p>
  <div data-viz="mtf" data-q="kl36c-1"></div>
  <div data-viz="mtf" data-q="kl36c-2"></div>
  <div data-viz="mtf" data-q="kl36c-3"></div>
</section>

<section class="wrap blk ders-sec" id="kl36c-p2">
  <h2>Part II · SOE 3 · Anestesia clínica</h2>
  <div class="card soe-soru">
    <h3>Pregunta inicial</h3>
    <p>Se planea una reparación de hernia inguinal en un lactante nacido prematuramente con edad posconcepcional inferior a 60 semanas. ${K8(829)} Explique sus opciones anestésicas y cómo realizaría el bloqueo elegido.</p>
  </div>
  <h3>Esquema de respuesta</h3>
  <ol class="iskelet">
    <li><strong>Riesgo principal:</strong> apnea tras anestesia general y sedación ligera en el exprematuro menor de 60 semanas. Aunque elija un bloqueo, lo mantendría ingresado en observación. ${K8(829)}</li>
    <li><strong>Opciones:</strong> con el niño despierto, anestesia raquídea o bloqueo caudal (dosis única o catéter). En la raquídea el fracaso es del 10–25% y el bloqueo es breve. ${K8('824, 830')}</li>
    <li><strong>Contraindicaciones:</strong> malformación sacra mayor, meningitis, aumento de la presión intracraneal, coagulopatía grave, lesión cutánea o subcutánea en el punto de entrada. ${K8('817, 824')}</li>
    <li><strong>Técnica de anestesia raquídea:</strong> decúbito lateral o sentado; tengo en cuenta que la médula y el saco dural terminan más abajo. Avanzo la aguja despacio y compruebo el reflujo de LCR. ${K8(829)}</li>
    <li><strong>Ejemplo de cálculo en el recién nacido:</strong> con bupivacaína al 0,5%, 0,5–1 mg/kg en 4 kg son 2–4 mg, es decir, 0,4–0,8 mL. La duración indicada en la tabla es de 65–75 minutos. ${K8(830)}</li>
    <li><strong>Duración corta del bloqueo:</strong> como alternativa, el bloqueo caudal con el niño despierto (preferiblemente 1 mL/kg como máximo) y, para analgesia adicional, consideraría un bloqueo ilioinguinal o iliohipogástrico. ${K8('825, 830')} En el lactante aumenta el riesgo de toxicidad de los anestésicos locales de tipo amida. ${K8(830)}</li>
    <li><strong>Circulación:</strong> suele ser estable. En un estudio, el descenso de presión de los primeros 10 minutos se corrigió rápidamente con líquido intravenoso. ${K8(829)}</li>
  </ol>
  <div class="note"><b>Dibuje/Explique.</b> Dibuje el corte sagital medio del sacro: la abertura en el arco de S5 y, con frecuencia, de S4, la membrana sacrococcígea, el espacio epidural y la punta del saco dural. Muestre la posición de la aguja, primero perpendicular y después cefálica tras la membrana; escriba la distancia hiato–saco como «media de 30 mm entre los 10 meses y los 18 años, intervalo 13,6–54,7 mm». ${K8('824–825')}</div>
  <div class="note plain"><b>Posibles preguntas adicionales.</b> (1) ¿Qué es el esquema de Armitage y por qué se detiene en 1 mL/kg? ${K8(825)} (2) ¿Por qué prefiere la posición lateral a la sentada para la epidural lumbar? ${K8(826)} (3) En un lactante de 2 meses y 5 kg, ¿cuántos mL/h como máximo programaría de una infusión de bupivacaína al 0,125%? (0,15 mL/kg/h: 0,75 mL/h) ${K8(828)} (4) ¿Cómo comprobaría la punta de un catéter avanzado desde la vía caudal hasta el nivel torácico? ${K8(825)}</div>
</section>

<section class="wrap blk ders-sec" id="kl36c-ozet">
  <h2>Resumen</h2>
  <ul class="ozet">
    <li>El bloqueo caudal es favorable hasta los 6–7 años. La distancia hiato–saco dural es de 30 mm de media, pero puede bajar a 13,6 mm. ${K8(824)}</li>
    <li>Armitage: 0,5 sacro, 1 lumbar, 1,25 mL/kg torácico medio. El límite superior preferido es 1 mL/kg. ${K8(825)}</li>
    <li>La posición lateral y flexionada aleja la médula del ligamento amarillo; en el lactante la línea de Tuffier está en L5–S1. ${K8(826)}</li>
    <li>La epidural lumbar se hace por debajo de L2–L3 y el catéter se avanza como máximo 3 cm. ${K8(827)}</li>
    <li>La velocidad máxima de infusión de bupivacaína es de 0,2 por debajo de 4 meses, 0,25 entre 4 y 18 meses y después 0,3–0,375 mg/kg/h. ${K8(828)}</li>
    <li>La aguja torácica es perpendicular por debajo de 1 año y, al crecer, cefálica hasta 45 grados. ${K8(828)}</li>
    <li>Anestesia raquídea neonatal: el volumen de LCR por kilogramo y la dosis son altos. Con tetracaína o bupivacaína la duración es de unos 60–75 minutos. Se ingresa al lactante con riesgo de apnea y se mantiene en observación. ${K8('829–830')}</li>
  </ul>
  <div data-viz="tamam" data-modul="klinik" data-bolum="36c"></div>
  <nav class="ders-gec" aria-label="Entre lecciones">
    <a href="#/dersler/klinik/36b">← Seguridad de la anestesia regional pediátrica, contraindicaciones, TSAL, equipo/dosis máximas y principios de la ecografía</a>
    <a href="#/dersler/klinik/36d">Siguiente: Bloqueos nerviosos periféricos pediátricos de la extremidad superior (plexo braquial, ramas terminales) y de la extremidad inferior →</a>
  </nav>
</section>`
  };

  function soru(no, kok, kaynak, onermeler) {
    return { no, kok, kaynak, kagit: 'Paper B · Anestesia clínica', onermeler };
  }

  VERI.sorular['kl36c-1'] = soru(1, '¿Cuáles de las siguientes afirmaciones sobre el bloqueo caudal en el niño son verdaderas?', 'K8 C2 B76 · Anestesia caudal', [
    { t: 'El hiato sacro es un defecto de fusión dorsal del arco de la primera vértebra sacra.', d: false, n: 'Falso. La abertura resulta de la falta de fusión posterior de los arcos de S5 y, con frecuencia, de S4 [[K8 C2 s. 824]].' },
    { t: 'La membrana sacrococcígea es la continuación del ligamento amarillo en el sacro.', d: true, n: 'Verdadero. La membrana cubre el hiato y es la estructura que atraviesa la aguja [[K8 C2 s. 824]].' },
    { t: 'En el esquema de Armitage, 1 mL/kg de anestésico local bloquea todos los dermatomas sacros y lumbares.', d: true, n: 'Verdadero. 0,5 mL/kg corresponde a todos los dermatomas sacros y 1,25 mL/kg, al menos al nivel torácico medio [[K8 C2 s. 825]].' },
    { t: 'Como la grasa epidural se vuelve más fluida con la edad, después de los 7 años el anestésico local se extiende con más facilidad por vía caudal.', d: false, n: 'Falso. La grasa se vuelve más densa con el crecimiento y la extensión disminuye; el fracaso también aumenta sobre todo por encima de los 7 años [[K8 C2 s. 824]].' },
    { t: 'Con una dosis de ropivacaína constante, un volumen mayor y una concentración menor lograron un nivel de bloqueo más alto.', d: true, n: 'Verdadero. En el estudio de Hong, 1,5 mL/kg al 0,15% llegó a T6 y 1 mL/kg al 0,225%, a T11 [[K8 C2 s. 825]].' }
  ]);

  VERI.sorular['kl36c-2'] = soru(2, '¿Cuáles de las siguientes afirmaciones sobre la anestesia epidural en el niño son verdaderas?', 'K8 C2 B76 · Anestesia epidural', [
    { t: 'En el lactante menor de un año, la línea que une las crestas ilíacas pasa por el nivel L5–S1.', d: true, n: 'Verdadero. En el niño mayor y el adulto está entre L4 y L5 [[K8 C2 s. 826]].' },
    { t: 'La posición sentada aleja la médula espinal del ligamento amarillo y ensancha el espacio epidural.', d: false, n: 'Falso. En posición sentada la médula se desplaza hacia atrás; lo que ensancha el espacio es la flexión en decúbito lateral [[K8 C2 s. 826]].' },
    { t: 'En un lactante menor de cuatro meses, la velocidad máxima de la infusión epidural continua de bupivacaína es de 0,375 mg/kg/h.', d: false, n: 'Falso. A esta edad el límite es 0,2 mg/kg/h; 0,3–0,375 mg/kg/h corresponde a los mayores de 18 meses [[K8 C2 s. 828]].' },
    { t: 'En la epidural torácica, la aguja de Tuohy se coloca perpendicular a la línea de las apófisis espinosas en el lactante menor de 1 año.', d: true, n: 'Verdadero. A medida que el niño crece, la aguja se orienta en sentido cefálico, con un ángulo de hasta 45 grados respecto a la piel [[K8 C2 s. 828]].' },
    { t: 'Se recomienda avanzar el catéter epidural lumbar al menos 5 cm en el espacio.', d: false, n: 'Falso. Para evitar acodamiento, anudamiento y extensión irregular, no se empuja más de 3 cm [[K8 C2 s. 827]].' }
  ]);

  VERI.sorular['kl36c-3'] = soru(3, '¿Cuáles de las siguientes afirmaciones sobre la anestesia raquídea en el recién nacido y el lactante son verdaderas?', 'K8 C2 B76 · Anestesia raquídea', [
    { t: 'El volumen de LCR por kilogramo es mayor en el recién nacido que en el adulto.', d: true, n: 'Verdadero. En el recién nacido es de más de 10 mL/kg y en el adulto, de 1,5–2 mL/kg [[K8 C2 s. 829]].' },
    { t: 'La dosis de bupivacaína al 0,5% indicada en la tabla para la anestesia raquídea neonatal es de 0,5–1 mg/kg.', d: true, n: 'Verdadero. Con esta dosis el bloqueo dura 65–75 minutos [[K8 C2 s. 830]].' },
    { t: 'En el lactante nacido prematuramente, la anestesia raquídea sin sedación elimina por completo la apnea posoperatoria.', d: false, n: 'Falso. También puede haber apnea tras una anestesia raquídea sin sedación; se ingresa al lactante de riesgo y se mantiene en observación [[K8 C2 s. 829]].' },
    { t: 'La tasa de fracaso notificada de la anestesia raquídea en el lactante es del 10–25%.', d: true, n: 'Verdadero. La técnica es difícil; la corta duración y la ausencia de analgesia residual también son limitaciones [[K8 C2 s. 830]].' },
    { t: 'La cefalea pospunción dural es rara en niños menores de 8 años, pero puede ocurrir.', d: true, n: 'Verdadero. Una aguja de punta de lápiz puede reducir su frecuencia [[K8 C2 s. 830]].' }
  ]);
})();
