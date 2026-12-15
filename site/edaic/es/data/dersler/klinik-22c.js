VERI.sorular = VERI.sorular || {};
const KL22C_OKUMA = {
  oturus: [
    'Siga el contorno convexo de la espalda. Con la flexión lumbar la columna se acerca a la piel y se amplía la ventana de acceso interlaminar entre las apófisis adyacentes. [[K7 s. 1817–1819]]',
    'Observe dónde se apoya el codo sobre el muslo. El paciente también puede apoyarse en la mesa junto a la cama o abrazar una almohada. [[K7 s. 1817]]'
  ],
  giris: [
    'Localice la apófisis espinosa de la vértebra superior. En el abordaje paramediano, el habón cutáneo se sitúa 2 cm por fuera del borde inferior de esta apófisis. [[K7 s. 1821–1822]]',
    'Siga la lámina contigua a la aguja. En el abordaje paramediano, que el contacto sea superficial o profundo ayuda a estimar qué parte de la lámina inferior se ha alcanzado. [[K7 s. 1822–1823]]',
    'La aguja avanza desde lateral hacia la línea media. Una resistencia baja en el primer tramo, dentro del músculo paraespinal, concuerda con esta vía de entrada. [[K7 s. 1822]]'
  ],
  uclar: [
    'Observe que el bisel cortante llega abierto hasta la punta. Con la aguja de Quincke la solución sale por este orificio terminal. [[K7 s. 1824]]',
    'Localice por separado la punta redondeada de la aguja de Whitacre y su orificio lateral. El punto de salida del fármaco no es el extremo de la aguja. [[K7 s. 1824]]',
    'Observe la ventana larga de la aguja de Sprotte. Si la parte cercana a la punta atraviesa la duramadre, puede salir LCR; si la parte posterior queda fuera, es posible que no toda la dosis llegue al espacio intratecal. [[K7 s. 1824]]'
  ],
  temas: [
    'Notar hueso en la línea media cuando la aguja aún está superficial sugiere que ha topado con la apófisis espinosa inferior y exige reorientarla. [[K7 s. 1821]]',
    'Con un contacto más profundo en la línea media, el posible obstáculo es la apófisis espinosa superior. [[K7 s. 1821]] Si la aguja se ha desviado de la línea media, a la misma profundidad también puede chocar con la lámina. [[K7 s. 1821]]',
    'En la vía paramediana, un contacto superficial concuerda con la parte medial de la lámina inferior. [[K7 s. 1822]] Reoriente la aguja principalmente hacia arriba y, si es necesario, un poco hacia fuera. [[K7 s. 1822]]',
    'En la vía paramediana, un contacto profundo sugiere que la aguja toca una zona más lateral de la lámina. [[K7 s. 1822–1823]] Dirija la aguja sobre todo hacia la línea media, con una ligera angulación craneal. [[K7 s. 1822]]'
  ],
  barisite: [
    'Con la cabeza abajo, la solución pesada avanza hacia la cabeza y la ligera hacia los pies. [[K7 s. 1826]] La solución isobárica tiende a quedarse en el nivel de la inyección. [[K7 s. 1826]]',
    'Al elevar la cabeza, cambia el extremo que queda más bajo según la gravedad. [[K7 s. 1826]] La solución hiperbárica se dirige en sentido caudal y la hipobárica en sentido cefálico. [[K7 s. 1826]]',
    'Si se mantiene la posición lateral, la comparación es entre el lado inferior y el superior. [[K7 s. 1826]] En el lado inferior aumenta el efecto de la solución hiperbárica y en el superior la hipobárica alcanza un nivel más alto. [[K7 s. 1826]]'
  ],
  sure: [
    'Si en cirugía ambulatoria se eligen 30 mg de mepivacaína al 1,5%, la tabla indica T9 y 1–2 h. [[K7 s. 1830]] Con esta dosis, añadir 10 µg de fentanilo puede ayudar a lograr una duración quirúrgica suficiente. [[K7 s. 1830]]',
    'Si se eligen 45 mg, el nivel notificado es T6 y la duración de 1,5–3 h. [[K7 s. 1830]] La comparación se refiere a la mepivacaína sola; no se recomienda añadir adrenalina. [[K7 s. 1830]]',
    'Si se eligen 60 mg, la tabla muestra T5 y 2–3,5 h. [[K7 s. 1830]] Cada cambio de 15 mg puede modificar el tiempo de los hitos de recuperación en unos 20–30 min. [[K7 s. 1830]]'
  ],
  hedef: [
    'Si el paciente permanece sentado 3–5 min tras recibir el fármaco hiperbárico en sedestación, puede obtenerse un bloqueo en silla de montar limitado a los nervios lumbares bajos y sacros. [[K7 s. 1831]]',
    'Si se tumba al paciente en decúbito supino justo después de la inyección en sedestación, el fármaco hiperbárico avanza en sentido cefálico hacia la parte más baja de la curva toracolumbar. [[K7 s. 1831]]',
    'Tras una inyección en decúbito lateral, si se espera unos 5 min con el lado quirúrgico abajo, el fármaco hiperbárico tiende a producir en ese lado un bloqueo más alto y más denso. [[K7 s. 1831]]'
  ]
};
(function () {
  const soru = (no, kok, kaynak, onermeler) => ({
    no, kok, kaynak, kagit: 'Paper B · Anestesia clínica',
    onermeler: onermeler.map(([t, d, n]) => ({ t, d, n }))
  });
  VERI.sorular['kl22c-1'] = soru(1, 'Evalúe las afirmaciones sobre las referencias de superficie y el abordaje.', '[[K7 s. 1815–1823]]', [
    ['En la región cervical, la primera apófisis espinosa que se palpa es C7.', false, 'La primera que se palpa es C2 y la más prominente es C7. [[K7 s. 1816]]'],
    ['Con los brazos a los lados, el ángulo inferior de la escápula suele estar a nivel de T7.', true, 'En esta posición, la apófisis espinosa de T7 se alinea con el ángulo inferior de la escápula. [[K7 s. 1816]]'],
    ['En la vía paramediana, la aguja atraviesa primero la mayor parte de los ligamentos interespinosos.', false, 'La entrada es lateral a estos ligamentos y la aguja atraviesa los músculos paraespinales. [[K7 s. 1821–1822]]'],
    ['El contacto óseo superficial en la línea media sugiere la apófisis espinosa inferior.', true, 'Ante un contacto profundo, se consideran la apófisis espinosa superior o la lámina. [[K7 s. 1821]]'],
    ['Para la monitorización mínima en la analgesia del parto basta la pulsioximetría sola.', false, 'También se monitoriza la presión arterial. [[K7 s. 1815]]']
  ]);
  VERI.sorular['kl22c-2'] = soru(2, 'Evalúe las afirmaciones sobre las agujas espinales y la colocación intratecal.', '[[K7 s. 1824–1825]]', [
    ['Con la aguja de Quincke, la inyección se realiza por la punta.', true, 'La punta cortante de Quincke es también el orificio de inyección. [[K7 s. 1824]]'],
    ['Con la aguja de Sprotte, el flujo libre de LCR demuestra que todo el orificio lateral ha atravesado la duramadre.', false, 'Puede salir LCR aunque solo la parte distal del orificio sea intratecal. [[K7 s. 1824]]'],
    ['El mandril que ocluye por completo la luz sirve para evitar el arrastre de células epiteliales.', true, 'El mandril obtura la luz por la que se podrían arrastrar células al espacio subaracnoideo. [[K7 s. 1824]]'],
    ['Si, al acoplar la jeringa, no se puede aspirar LCR, la aguja puede haberse desplazado.', true, 'Si al principio el LCR fluye libremente y después no se puede aspirar, es probable que la aguja se haya desplazado. [[K7 s. 1825]]'],
    ['Ante una parestesia persistente, hay que retirar la aguja y reorientarla.', true, 'Una parestesia persistente o dolor durante la inyección exigen esta actitud. [[K7 s. 1825]]']
  ]);
  VERI.sorular['kl22c-3'] = soru(3, 'Evalúe las afirmaciones sobre la distribución y la duración del bloqueo espinal.', '[[K7 s. 1826–1831]]', [
    ['En posición de cabeza abajo, la solución hipobárica se extiende en sentido cefálico.', false, 'Con la cabeza abajo, la solución hipobárica se dirige en sentido caudal. [[K7 s. 1826]]'],
    ['Con la misma dosis, cuanto menor es el volumen de LCR lumbar, mayor extensión dermatómica cabe esperar.', true, 'El volumen de LCR lumbar y la extensión dermatómica guardan una relación inversa. [[K7 s. 1829]]'],
    ['Pasar a decúbito supino justo después de una inyección hiperbárica en sedestación puede aumentar la extensión cefálica.', true, 'El fármaco avanza hacia la parte baja de la curva toracolumbar. [[K7 s. 1831]]'],
    ['La adrenalina prolonga el bloqueo con ropivacaína.', false, 'No se ha descrito prolongación con adrenalina para la ropivacaína. [[K7 s. 1830]]'],
    ['La fenilefrina puede prolongar el bloqueo con tetracaína.', true, 'En la tabla, esta prolongación se describe para la tetracaína y no para la bupivacaína. [[K7 s. 1830]]']
  ]);

  const nav = [['hazirlik','Preparación y posición'],['yol','Vía de entrada'],['igne','Aguja y LCR'],['yayilim','Baricidad y extensión'],['ilac','Fármaco y dosis'],['hedef','Objetivo quirúrgico'],['p1','Part I'],['p2','Part II'],['ozet','Resumen']];
  const sekil = (id, ad) => '<div class="viz"><div class="viz-head"><h3>'+ad+'</h3></div><div data-viz="kl22c_'+id+'">'+KL22C_OKUMA[id].map(m=>'<p>'+m+'</p>').join('')+'</div><p class="viz-cap" aria-live="polite"></p></div>';
  const kart = (ad, metin) => '<article class="card"><h4>'+ad+'</h4><p>'+metin+'</p></article>';
  const doz = (ad, satirlar) => kart(ad, satirlar.map(s=>s+' [[K7 s. 1830]]').join('<br>'));
  SAYFALAR['dersler/klinik/22c'] = {
    grup:'dersler', eyebrow:'Anestesia clínica · Capítulo 22 · Lección 22c', baslik:'Técnicas neuroaxiales y anestesia espinal',
    lede:'¿Cómo se localiza la línea media? Aunque la aguja esté bien colocada, ¿por qué puede ocurrir que el fármaco no alcance el nivel esperado?',
    html: `
<nav class="wrap ders-nav" aria-label="En esta lección">${nav.map(([id,ad])=>'<button type="button" data-scroll="kl22c-'+id+'">'+ad+'</button>').join('')}</nav>
<section class="wrap blk ders-sec" id="kl22c-hazirlik"><h2>Preparación, referencias de superficie y posición</h2>
<p class="intro">En el lugar donde se realiza un bloqueo neuroaxial deben estar disponibles de inmediato los fármacos y el equipo necesarios para la intubación, la reanimación y la anestesia general. [[K7 s. 1815]]</p>
${sekil('oturus','Identifique la flexión lumbar en el paciente sentado')}
<p>Explicar al paciente qué esperar durante el procedimiento reduce la ansiedad, y una preparación y premedicación adecuadas facilitan la realización del bloqueo. [[K7 s. 1815]] Esta explicación es especialmente importante cuando no se premedica, como es frecuente en la anestesia obstétrica. [[K7 s. 1815]] Para evitar la hipoxemia durante la sedación puede ser necesario oxígeno suplementario con mascarilla facial o gafas nasales. [[K7 s. 1815]]</p>
<ul><li><b>Analgesia del parto.</b> La monitorización mínima incluye la medición de la presión arterial y la pulsioximetría. [[K7 s. 1815]]</li><li><b>Anestesia quirúrgica.</b> Durante el bloqueo se aplica la misma monitorización que en la anestesia general. [[K7 s. 1815]]</li></ul>
<h3>¿Qué apófisis indica qué nivel?</h3>
<p>Palpe las apófisis espinosas para localizar la línea media y luego determine el espacio contando hacia arriba o hacia abajo desde un punto de referencia. [[K7 s. 1815–1816]] Si las referencias se distinguen con facilidad, la ecografía aporta menos. [[K7 s. 1815]]</p>
<ul><li><b>Cuello.</b> La primera apófisis espinosa que se distingue con el dedo es C2 y la más prominente es C7 (vértebra prominente). [[K7 s. 1816]]</li><li><b>Escápula.</b> Con los brazos a los lados del tronco, los ángulos inferiores de las escápulas suelen estar en el mismo plano que la apófisis espinosa de T7. [[K7 s. 1816]]</li><li><b>Crestas ilíacas.</b> La línea de Tuffier, que une los puntos más altos de ambas crestas, pasa en la mayoría de los pacientes por el cuerpo de L4 o por el espacio L4–L5. [[K7 s. 1816]]</li><li><b>Sacro.</b> La línea que une las espinas ilíacas posterosuperiores corta los agujeros sacros posteriores de S2. [[K7 s. 1816]] En personas delgadas el sacro se palpa con facilidad. [[K7 s. 1816]] El hiato sacro, punto de entrada caudal, se nota como una depresión sobre el cóccix, justo por encima de los pliegues glúteos o entre ellos. [[K7 s. 1816]]</li></ul>
<h3>Espacio que se gana con la posición</h3>
<div class="kl22c-kartlar">
${kart('Sentado','Sobre todo en el paciente obeso, la línea media puede localizarse con más facilidad que en decúbito lateral. [[K7 s. 1817]] El paciente puede apoyar los codos en los muslos o en la mesa junto a la cama, o bien abrazar una almohada. [[K7 s. 1817]] Un auxiliar puede ayudar al paciente a redondear la espalda. [[K7 s. 1818]] La flexión amplía la ventana de acceso entre las apófisis adyacentes y acerca la columna a la piel. [[K7 s. 1817–1819]]')}
${kart('Decúbito lateral','Muchos clínicos prefieren el decúbito lateral. [[K7 s. 1819]] El paciente flexiona las rodillas hacia el abdomen o el pecho y un auxiliar le ayuda a adoptar y mantener esta posición fetal. [[K7 s. 1819–1820]]')}
${kart('Posición de Buie','En las intervenciones anorrectales, el bloqueo con solución isobárica o hipobárica puede realizarse en la posición en navaja en que se operará. [[K7 s. 1820]] No hace falta mover al paciente tras el bloqueo, pero, como el líquido cefalorraquídeo (LCR) no fluye libremente, la colocación subaracnoidea se confirma por aspiración. [[K7 s. 1820]] Si se precisa fluoroscopia, suele usarse el decúbito prono. [[K7 s. 1820]]')}
</div></section>
<section class="wrap blk ders-sec" id="kl22c-yol"><h2>¿Línea media o vía paramediana?</h2>
<p class="intro">La aguja que avanza por la línea media encuentra mayor resistencia al atravesar los ligamentos, mientras que en el abordaje paramediano al principio puede notarse poca resistencia dentro del músculo paraespinal. [[K7 s. 1821–1822]]</p>
${sekil('temas','¿Qué indica la profundidad al encontrar hueso?')}
<p>Palpe primero la columna y coloque al paciente de modo que la aguja, que avanza paralela al suelo, permanezca en la línea media también en profundidad. [[K7 s. 1821]] Prepare la zona con una solución antibacteriana adecuada y coloque el campo estéril fenestrado. [[K7 s. 1821]] Cuando la solución se seque, vuelva a palpar la depresión entre las dos apófisis espinosas del nivel elegido. [[K7 s. 1821]]</p>
<ol><li><b>Piel y dirección.</b> En el espacio elegido, forme con una aguja de 25 G un habón intradérmico de anestésico local; para una infiltración más profunda puede usarse una aguja más larga. [[K7 s. 1821]] Introduzca la aguja por la línea media con una ligera inclinación cefálica. [[K7 s. 1821]] Las apófisis cervicales y lumbares son casi horizontales; en la entrada epidural con flexión completa se da a la aguja una ligera angulación cefálica o ninguna. [[K7 s. 1815–1816]] Como las apófisis torácicas se inclinan en sentido caudal y pueden solaparse, aquí se necesita una angulación cefálica más marcada. [[K7 s. 1816]]</li>
<li><b>Primera resistencia.</b> En el tejido subcutáneo la aguja avanza con poca resistencia; al entrar en los ligamentos supraespinoso e interespinoso la resistencia aumenta y la aguja queda más firmemente sujeta en la espalda. [[K7 s. 1821]] Ante un contacto óseo superficial, piense en la apófisis espinosa inferior; ante un contacto profundo, en la apófisis superior si está en la línea media o en la lámina si está lateral, y cambie la dirección. [[K7 s. 1821]]</li>
<li><b>Ligamento amarillo y más allá.</b> Al entrar en el ligamento amarillo la resistencia aumenta de forma notable. [[K7 s. 1821]] En la entrada epidural, al atravesar el ligamento la resistencia a la inyección de aire o de suero salino desaparece de golpe. [[K7 s. 1821]] En la entrada espinal la aguja atraviesa también el espacio epidural y, al perforar la duramadre y la aracnoides, aparece flujo libre de LCR. [[K7 s. 1821]]</li></ol>
<h3>Abordaje paramediano y técnicas de imagen</h3>
${sekil('giris','Relaciones óseas de la vía paramediana de la aguja')}
<p>Si una artritis grave, una cifoescoliosis o una cirugía previa de columna dificultan la colocación del paciente, puede elegirse la vía paramediana. [[K7 s. 1821]] Algunos clínicos usan esta vía de forma rutinaria para la punción epidural torácica. [[K7 s. 1821]] Tras la preparación estéril, el habón cutáneo se forma <b>2 cm por fuera</b> del borde inferior de la apófisis espinosa superior del espacio diana. [[K7 s. 1821–1822]]</p>
<p>La aguja pasa por fuera de la mayor parte de los ligamentos interespinosos y se hace avanzar hacia la línea media con un ángulo de <b>10–25°</b>. [[K7 s. 1822]] Ante un contacto superficial, el posible obstáculo es la parte medial de la lámina inferior; cambie la dirección sobre todo hacia arriba y, si hace falta, un poco hacia fuera. [[K7 s. 1822–1823]] Ante un contacto profundo, piense en la parte lateral de la lámina inferior y dirija la aguja principalmente hacia la línea media, con una ligera angulación craneal. [[K7 s. 1822–1823]]</p>
<p>La ecografía no ha cambiado la práctica del bloqueo neuroaxial tanto como la de otros procedimientos. [[K7 s. 1824]] Si la palpación es insuficiente, la ecografía puede ayudar a elegir el nivel y el espacio, pero reconocerlos exige formación específica. [[K7 s. 1824]] En la imagen longitudinal paramediana lumbar se distinguen el ligamento amarillo, la duramadre posterior y anterior y el ligamento longitudinal posterior. [[K7 s. 1816]] Algunos clínicos realizan los procedimientos epidurales torácicos con fluoroscopia y confirman la colocación con contraste radiológico. [[K7 s. 1824]]</p></section>
<section class="wrap blk ders-sec" id="kl22c-igne"><h2>Aguja espinal, catéter y comprobación de la colocación</h2>
<p class="intro">Que salga LCR por la aguja confirma la punción dural, pero por sí solo no demuestra que toda la dosis se administre por vía intratecal con una aguja de orificio lateral largo. [[K7 s. 1824–1825]]</p>
${sekil('uclar','Empareje la punta de la aguja con el orificio por el que sale el fármaco')}
<p>Las agujas espinales varían en calibre, longitud, forma de la punta y bisel. [[K7 s. 1824]] Toda aguja lleva un mandril extraíble que llena por completo la luz, lo que evita el arrastre de células epiteliales al espacio subaracnoideo. [[K7 s. 1824]] La diferencia fundamental es entre la punta cortante y la punta de lápiz roma. [[K7 s. 1824]]</p>
<ul><li><b>Quincke.</b> En esta aguja cortante, la inyección se hace por el orificio de la punta. [[K7 s. 1824]]</li><li><b>Whitacre.</b> La punta de lápiz es redondeada y la inyección se hace por el orificio lateral. [[K7 s. 1824]] El uso de puntas romas ha reducido de forma notable la frecuencia de cefalea pospunción dural, y con agujas más finas el riesgo suele ser también menor. [[K7 s. 1824]]</li><li><b>Sprotte.</b> El orificio lateral largo permite un flujo de LCR más intenso que las agujas de calibre similar. [[K7 s. 1824]] Si la parte distal del orificio es intratecal y la proximal queda fuera de la duramadre, parte del fármaco queda fuera pese al flujo libre de LCR y el bloqueo puede fracasar. [[K7 s. 1824]]</li></ul>
<h3>De las dos sensaciones de paso al nivel sensitivo</h3>
<p>En la anestesia espinal, el abordaje por la línea media o paramediano puede usarse en sedestación, en decúbito lateral o en decúbito prono. [[K7 s. 1825]] De las dos sensaciones de paso que se notan en profundidad, la primera corresponde al ligamento amarillo y la segunda al complejo duramadre-aracnoides. [[K7 s. 1825]] Retire el mandril y compruebe el flujo libre de LCR; con una aguja fina puede hacer falta aspirar para comprobar la salida de LCR. [[K7 s. 1825]] El libro usa la expresión «&lt;25 G» para la aguja fina. [[K7 s. 1825]]</p>
<p>Si al principio sale LCR pero, tras acoplar la jeringa, no se consigue aspirar, es probable que la aguja se haya desplazado. [[K7 s. 1825]] Ante una parestesia persistente o dolor al inyectar el fármaco, retire la aguja y reoriéntela. [[K7 s. 1825]] Evalúe el límite sensitivo del bloqueo a lo largo de los dermatomas con una aguja roma o con hielo. [[K7 s. 1823]]</p>
<div class="note"><b>Etiquete la vía del catéter.</b> Si durante la entrada epidural se produce una punción dural accidental, para la anestesia espinal continua suele usarse un catéter más ancho, fabricado para uso epidural. [[K7 s. 1825]] Para evitar una sobredosis, debe indicarse claramente que el catéter está en posición subaracnoidea. [[K7 s. 1825]]</div></section>

<section class="wrap blk ders-sec" id="kl22c-yayilim"><h2>Baricidad, gravedad y volumen de LCR lumbar</h2>
<p class="intro">Para predecir el nivel del bloqueo, evalúe conjuntamente la densidad de la solución respecto al LCR, la posición durante la inyección y justo después, la dosis del fármaco y el nivel de entrada. [[K7 s. 1826–1827]]</p>
${sekil('barisite','Compare la dirección de tres soluciones en la misma posición')}
<p>La baricidad expresa la densidad del anestésico local respecto al LCR, cuyo peso específico a 37 °C es de 1,003–1,008. [[K7 s. 1826]] Añadir glucosa puede hacer que la solución sea hiperbárica y añadir agua estéril o fentanilo puede hacerla hipobárica. [[K7 s. 1826]] Los anestésicos sin glucosa pueden mezclarse con LCR al menos en proporción 1:1 para obtener una mezcla isobárica. [[K7 s. 1826]]</p>
<ul><li><b>Cabeza abajo.</b> El fármaco hiperbárico, más denso que el LCR, se desplaza en sentido cefálico y el hipobárico, menos denso, en sentido caudal. [[K7 s. 1826]]</li><li><b>Cabeza arriba.</b> El extremo que queda más bajo según la gravedad es ahora el caudal: el fármaco hiperbárico se hunde en sentido caudal y el hipobárico asciende en sentido cefálico. [[K7 s. 1826]]</li><li><b>Decúbito lateral.</b> Si se mantiene el decúbito lateral, la solución hiperbárica produce un bloqueo más intenso en el lado inferior, mientras que la hipobárica puede alcanzar un nivel más alto en el lado superior. [[K7 s. 1826]] La solución isobárica tiende a quedarse en el nivel de la inyección. [[K7 s. 1826]]</li></ul>
<h3>¿Cómo cambia el peso específico al cambiar la preparación?</h3>
<p>Lea por separado las preparaciones simples y con dextrosa del mismo fármaco; los valores siguientes son los pesos específicos usados para interpretar el movimiento del fármaco respecto al LCR. [[K7 s. 1826–1827]]</p>
<table class="tbl kl22c-tablo"><thead><tr><th>Fármaco</th><th>Preparación y peso específico</th></tr></thead><tbody>
<tr><th>Bupivacaína</th><td>0,5% sola → 0,9990–1,0058 [[K7 s. 1827]]<br>0,5% en dextrosa al 8,25% → 1,0227–1,0278 [[K7 s. 1827]]</td></tr>
<tr><th>Lidocaína</th><td>2% sola → 1,0004–1,0066 [[K7 s. 1827]]<br>5% en dextrosa al 7,5% → 1,0262–1,0333 [[K7 s. 1827]]</td></tr>
<tr><th>Tetracaína</th><td>0,5% en agua → 0,9977–0,9997 [[K7 s. 1827]]<br>0,5% en agua con dextrosa al 5% → 1,0133–1,0203 [[K7 s. 1827]]</td></tr></tbody></table>
<h3>¿Por qué cambia el nivel con la misma dosis?</h3>
<p>Una dosis mayor o un lugar de inyección más cefálico dan, en general, un bloqueo más alto. [[K7 s. 1826]] La inyección con el bisel o el orificio lateral de la aguja orientado en sentido cefálico también puede producir un nivel más alto que si se dirige en sentido lateral o caudal. [[K7 s. 1826]] La talla, la edad, el LCR, la curvatura de la columna, el volumen del fármaco, la presión intraabdominal, la dirección de la aguja y el embarazo son otros determinantes. [[K7 s. 1826–1827]]</p>
<div class="kl22c-kartlar">
${kart('Curvatura normal','En el paciente en decúbito supino, la solución hiperbárica se dirige hacia la parte más baja del canal en la región torácica, generalmente T4–T8. [[K7 s. 1827]] La figura del libro muestra el punto más bajo por lo general entre T5 y T7. [[K7 s. 1828]] Para la anatomía normal, el texto sitúa el vértice de la curvatura toracolumbar en T4 y se espera que el bloqueo hiperbárico en decúbito supino quede en T4 o por debajo. [[K7 s. 1827]]')}
${kart('Escoliosis o cifoescoliosis','La rotación y la angulación de los cuerpos vertebrales y de las apófisis espinosas dificultan localizar la línea media y el espacio interlaminar. [[K7 s. 1827–1828]] Revisar de antemano las radiografías de columna puede ayudar; con una curvatura grave, para el acceso lumbar puede preferirse la vía paramediana. [[K7 s. 1828]] Como también cambia el contorno del espacio subaracnoideo, se afecta el nivel final del bloqueo. [[K7 s. 1828]]')}
${kart('Cirugía previa de columna','A nivel de una laminectomía o una fusión puede ser difícil distinguir los espacios interespinosos e interlaminares. [[K7 s. 1828]] La vía paramediana puede resultar más fácil, o puede elegirse entrar por encima de la zona operada. [[K7 s. 1828]] Por la anatomía posquirúrgica, el bloqueo puede quedar incompleto o su nivel ser distinto del esperado. [[K7 s. 1828]]')}
${kart('Presión intraabdominal y embarazo','Para un mismo volumen inyectado, cuanto menor es el volumen de LCR lumbar, más dermatomas abarca el bloqueo. [[K7 s. 1829]] En el embarazo, la ascitis y los tumores abdominales grandes, el aumento de presión puede congestionar las venas epidurales y reducir el volumen de LCR. [[K7 s. 1829]] En la gestante a término, sobre todo si el bloqueo se inicia en decúbito lateral, algunos clínicos reducen la dosis en un tercio respecto a la paciente no gestante. [[K7 s. 1829]]')}
${kart('Edad y deformidad grave','Que los ancianos alcancen un bloqueo más alto con la misma dosis se explica probablemente por la disminución del volumen de LCR con la edad. [[K7 s. 1829]] En la cifosis o cifoescoliosis graves el volumen de LCR también puede ser menor, y el nivel suele ser más alto de lo esperado, sobre todo con la técnica hipobárica o la inyección rápida. [[K7 s. 1829]]')}
</div></section>
<section class="wrap blk ders-sec" id="kl22c-ilac"><h2>Anestésicos espinales y adyuvantes</h2>
<p class="intro">En la anestesia espinal solo se usan soluciones de anestésico local sin conservantes; de los numerosos fármacos empleados en el pasado, hoy se prefiere un grupo limitado. [[K7 s. 1829]]</p>
${sekil('sure','Elija la dosis de mepivacaína y lea el nivel y la duración')}
<p>Lea conjuntamente la preparación, la dosis y la intervención. Las duraciones siguientes están en horas, y la duración con adrenalina se indica solo donde figura en el libro. [[K7 s. 1830]] Para el mecanismo de acción de los anestésicos locales, puede pasar a la <a href="#/dersler/farmakoloji/11a">lección de farmacología</a>.</p>
<div class="kl22c-kartlar">
${doz('2-cloroprocaína',['Se administran 30–60 mg de una preparación al 1%, 2% o 3%, con nivel T8 en cirugía ambulatoria y duración de 1–2 h sin adyuvantes.','No se recomienda la adrenalina por los síntomas pseudogripales.'])}
${doz('Lidocaína',['Con 40–50 mg de solución al 2% se describen un nivel T8 en intervenciones ambulatorias y una duración de 1–2 h sin adyuvantes.','No se recomienda añadir adrenalina porque su aportación es limitada.'])}
${doz('Mepivacaína',['La preparación al 1,5% figura para cirugía ambulatoria, artroscopia de rodilla y resección transuretral de la próstata.','Con 30 mg se describen un nivel T9 y una duración de 1–2 h, con 45 mg T6 y 1,5–3 h, y con 60 mg T5 y 2–3,5 h.','Es una alternativa a la lidocaína, aunque con la mepivacaína también aparecen síntomas neurológicos transitorios; no se recomienda añadir adrenalina.','Cada cambio de 15 mg en la dosis adelanta o retrasa 20–30 min el momento en que se alcanzan los hitos de la recuperación ambulatoria.','El fentanilo, 10 µg, prolonga el bloqueo quirúrgico, no alarga el tiempo de recuperación ambulatoria y probablemente conviene añadirlo a 30 mg de mepivacaína para lograr una duración suficiente.'])}
${doz('Bupivacaína · 0,5%',['En cirugía ambulatoria de miembro inferior se describen 7,5 mg con 1–2 h y, en artroplastia total de cadera o rodilla y reducción abierta con fijación interna del fémur, 10 mg con 2 h.','Con 15 mg la duración es de 3 h sin adyuvantes y de 4–5 h con adrenalina.'])}
${doz('Bupivacaína · 0,75% en dextrosa al 8,25%',['Para periné y miembro inferior, con 4–10 mg la duración es de 1,5–2 h sin adyuvantes y de 1,5–2,5 h con adrenalina.','Se indican 12–14 mg para el abdomen inferior y 12–18 mg para el abdomen superior.','En la cirugía ambulatoria unilateral de rodilla pueden ser eficaces 4–5 mg; en este ejemplo, tras el bloqueo el paciente se coloca en decúbito lateral con el lado quirúrgico abajo durante 6 min.'])}
${doz('Ropivacaína',['Con solución al 0,5% o 0,75% se describen T10 y 2–3 h para 15–17,5 mg, y T8 y 3–4 h para 18–22,5 mg.','Con una mezcla a partes iguales de ropivacaína al 1% y dextrosa al 10%, 18–22,5 mg dan T4 y 1,5–2 h.','La adrenalina no prolonga el bloqueo con ropivacaína.'])}
${doz('Tetracaína',['En la solución hiperbárica al 0,5% obtenida con tetracaína al 1% y dextrosa al 10%, se indican 4–8 mg para periné o miembro inferior.','En este intervalo de dosis, la duración es de 1,5–2 h sin adyuvantes y de 3,5–4 h con adrenalina.','Se administran 10–12 mg para cirugía del abdomen inferior y 10–16 mg para cirugía del abdomen superior.'])}
</div><h3>Beneficios y riesgos del adyuvante</h3>
<p>Los opioides, la clonidina y los vasoconstrictores (agonistas α-adrenérgicos, adrenalina) pueden mejorar la calidad del bloqueo, prolongar su duración o lograr ambos efectos. [[K7 s. 1829]] Los vasoconstrictores parecen retrasar la captación del anestésico local desde el LCR y pueden tener un débil efecto analgésico espinal. [[K7 s. 1829]]</p>
<ul><li><b>Opioides.</b> Se describen 1–2 h con 10–25 µg de fentanilo, 1 h con 1,25–5 µg de sufentanilo y 4–24 h con 125–250 µg de morfina. [[K7 s. 1830]] Pueden aparecer prurito, náuseas, retención urinaria, sedación, íleo y depresión respiratoria. [[K7 s. 1830]] Con la morfina la depresión respiratoria puede ser tardía; en ancianos o en pacientes con apnea del sueño se reduce la dosis. [[K7 s. 1830]]</li>
<li><b>Adrenalina.</b> Con 0,1–0,2 mg (100–200 µg) se prolonga el tiempo de contacto del nervio con el anestésico local, y la modulación α-adrenérgica también contribuye. [[K7 s. 1829–1830]]</li>
<li><b>Fenilefrina.</b> A dosis de 1000–2000 µg, prolonga el efecto de la tetracaína más que la adrenalina y no prolonga el de la bupivacaína. [[K7 s. 1830]] Pueden aparecer hipotensión y síntomas neurológicos transitorios. [[K7 s. 1830]]</li>
<li><b>Clonidina.</b> A dosis de 15–150 µg, prolonga el bloqueo motor y sensitivo y puede causar hipotensión y sedación. [[K7 s. 1830]]</li></ul></section>
<section class="wrap blk ders-sec" id="kl22c-hedef"><h2>Mantener la posición según el objetivo quirúrgico</h2>
<p class="intro">En la anestesia espinal hiperbárica, la posición inmediatamente posterior a la inyección influye en la distribución del bloqueo en el campo quirúrgico. [[K7 s. 1830–1831]]</p>
${sekil('hedef','Elija el objetivo y siga la posición tras la inyección')}
<p>El libro señala que, hasta hace poco, en Norteamérica la técnica hiperbárica se usaba con más frecuencia que las técnicas isobárica o hipobárica. [[K7 s. 1830]] Cuando el mismo fármaco se administra con el paciente sentado, se dirige a objetivos distintos según la posición en los minutos siguientes. [[K7 s. 1831]]</p>
<ul><li><b>Bloqueo en silla de montar.</b> Si tras la inyección hiperbárica el paciente permanece sentado 3–5 min, el bloqueo puede quedar limitado a los nervios lumbares bajos y sacros. [[K7 s. 1831]] Si se pasa de inmediato a decúbito supino, el fármaco avanza hacia la parte más baja de la curva toracolumbar, en dirección cefálica. [[K7 s. 1831]]</li>
<li><b>Cirugía unilateral de miembro inferior.</b> Administrar la inyección hiperbárica en decúbito lateral con la extremidad a operar abajo y mantener al paciente así unos 5 min puede dar un bloqueo más denso y más alto en ese lado. [[K7 s. 1831]]</li></ul>
<div class="card"><h3>Ejemplo clínico · Cuando tumbarse sobre el lado fracturado es difícil</h3><p>Si se elige anestesia regional para la cirugía de fractura de cadera o de miembro inferior, la anestesia espinal hipobárica o isobárica puede ser útil, porque el paciente no necesita tumbarse sobre la extremidad fracturada. [[K7 s. 1831]]</p></div></section>
<section class="wrap blk ders-sec" id="kl22c-p1"><h2>Part I · Verdadero/Falso múltiple</h2><p>Evalúe cada afirmación de forma independiente.</p>
<div data-viz="mtf" data-q="kl22c-1"></div><div data-viz="mtf" data-q="kl22c-2"></div><div data-viz="mtf" data-q="kl22c-3"></div></section>
<section class="wrap blk ders-sec" id="kl22c-p2"><h2>Part II · SOE 3 · Anestesia clínica</h2>
<div class="card soe-soru"><b>Pregunta inicial</b><p>Se ha elegido anestesia espinal para una fractura de cadera. ¿Cómo coloca al paciente sin tumbarlo sobre el lado fracturado, cómo confirma la colocación intratecal y cómo predice la distribución del bloqueo? [[K7 s. 1825–1826]] [[K7 s. 1831]]</p></div>
<h3>Esquema de respuesta</h3><ol class="iskelet">
<li>Prepare el equipo de intubación y reanimación, los fármacos y la monitorización necesaria para la anestesia quirúrgica. [[K7 s. 1815]]</li>
<li>Con una solución hipobárica o isobárica, el lado fracturado puede quedar arriba. [[K7 s. 1831]] Con la solución hipobárica, espere un bloqueo más alto en el lado superior. [[K7 s. 1826]]</li>
<li>Localice la línea media y el espacio por palpación; ante una anatomía difícil, considere el abordaje paramediano y la ecografía. [[K7 s. 1815–1816]] [[K7 s. 1821–1824]]</li>
<li>Retire el mandril y compruebe la salida de LCR; si hay parestesia persistente o dolor con la inyección, retire la aguja y reoriéntela. [[K7 s. 1825]]</li>
<li>Interprete conjuntamente la dosis, el nivel de entrada, la baricidad y la posición, y evalúe el límite sensitivo con hielo o con una aguja roma. [[K7 s. 1823]] [[K7 s. 1826–1827]]</li></ol>
<div class="note"><b>Dibuje/Explique.</b> En el paciente en decúbito lateral, señale los lados inferior y superior y muestre con flechas distintas la dirección de los fármacos hiperbáricos e hipobáricos. [[K7 s. 1826]]</div>
<div class="note plain"><b>Posibles preguntas adicionales.</b> ¿Por qué puede fracasar el bloqueo aunque salga LCR por la aguja de Sprotte? [[K7 s. 1824]] ¿Cómo cambia el efecto de la misma dosis cuando disminuye el volumen de LCR lumbar? [[K7 s. 1829]]</div></section>
<section class="wrap blk ders-sec" id="kl22c-ozet"><h2>Resumen</h2><ul class="ozet">
<li>La flexión amplía la ventana interlaminar y las referencias de superficie fáciles de identificar ayudan a elegir el espacio. [[K7 s. 1816–1819]]</li>
<li>Al interpretar el contacto óseo, distinga la vía media de la paramediana y la profundidad del contacto. [[K7 s. 1821–1823]]</li>
<li>El flujo libre de LCR y la ubicación íntegra del orificio lateral largo en el espacio intratecal son hallazgos distintos. [[K7 s. 1824–1825]]</li>
<li>La dosis, el lugar de inyección, la baricidad y la posición del paciente son los principales determinantes de la extensión. [[K7 s. 1826–1827]]</li>
<li>Evalúe el efecto del adyuvante sobre la duración del bloqueo junto con el anestésico local utilizado. [[K7 s. 1829–1830]]</li></ul>
<div data-viz="tamam" data-modul="klinik" data-bolum="22c"></div>
<nav class="ders-gec"><a href="#/dersler/klinik/22b">← Fisiología del bloqueo neuroaxial, indicaciones y contraindicaciones, y guías de anticoagulantes</a><a href="#/dersler/klinik/22d">Siguiente: Anestesia epidural y caudal →</a></nav></section>`
  };
})();
