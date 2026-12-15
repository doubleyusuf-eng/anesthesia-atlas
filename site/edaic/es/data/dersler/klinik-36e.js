VERI.sorular = VERI.sorular || {};
(function () {
  'use strict';

  const K8 = (s) => `[[K8 C2 s. ${s}]]`;
  const sekil = (id, baslik, alt = '') =>
    `<div class="viz"><div class="viz-head"><h3>${baslik}</h3></div><div data-viz="kl36e_${id}"></div><p class="viz-cap" aria-live="polite"></p>${alt ? `<p class="viz-foot">${alt}</p>` : ''}</div>`;
  const tablo = (bas, satir) =>
    `<div class="tbl-wrap"><table class="tbl"><thead><tr>${bas.map((b) => `<th>${b}</th>`).join('')}</tr></thead><tbody>${satir.map((r) => `<tr>${r.map((h) => `<td>${h}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;

  const NAV = [
    ['harita', '¿Qué operación, qué bloqueo?'],
    ['rektus', 'Vaina del recto'],
    ['ilio', 'Ilioinguinal'],
    ['tap', 'TAP'],
    ['penil', 'Peniano y pudendo'],
    ['interkostal', 'Intercostal'],
    ['pvb', 'Paravertebral'],
    ['esp', 'Erector de la columna'],
    ['yuz', 'Cara: bloqueos superficiales'],
    ['derin', 'Maxilar, mandibular, nariz'],
    ['kulak', 'Oreja'],
    ['skalp', 'Occipital y cuero cabelludo'],
    ['boyun', 'Cuello'],
    ['ivra', 'ARIV e infiltración'],
    ['p1', 'Part I'],
    ['p2', 'Part II'],
    ['ozet', 'Resumen']
  ];

  SAYFALAR['dersler/klinik/36e'] = {
    grup: 'dersler',
    eyebrow: 'Anestesia clínica · Capítulo 36 · Lección 36e · suplemento de Miller',
    baslik: 'Bloqueos pediátricos del tronco (recto, ilioinguinal, TAP, peniano, BPV/ESP), bloqueos de cabeza y cuello y ARIV',
    lede: `Las operaciones del tronco figuran entre las más frecuentes en el niño. ${K8(844)} La ecografía muestra el plano diana en la pared abdominal y, en algunos bloqueos, puede reducir el volumen de anestésico local necesario. ${K8('844–847')}`,
    html: `
<nav class="wrap ders-nav" aria-label="En esta lección">${NAV.map(([id, ad], i) => `<button type="button" data-scroll="kl36e-${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="kl36e-harita">
  <h2>¿Qué operación, qué bloqueo?</h2>
  <p class="intro">En la cirugía del tronco, la elección tradicional es el bloqueo neuroaxial central. ${K8(844)} Los bloqueos de la pared abdominal ofrecen analgesia suficiente en las operaciones abdominales menores. ${K8(844)}</p>
  ${sekil('harita', 'Elija la operación y vea la zona diana', `Las áreas coloreadas son esquemáticas; no son un mapa de dermatomas. ${K8('845–851')} ${K8(854)}`)}
  <p>El bloqueo central puede causar bloqueo motor no deseado, retención urinaria, prurito, náuseas y vómitos. ${K8(844)} También son posibles la lesión medular y el hematoma epidural. ${K8(844)} La ecografía ha aumentado el uso de los bloqueos de la pared abdominal en el niño. ${K8(844)}</p>
  <p>Para las técnicas del adulto, consulte las lecciones sobre <a href="#/dersler/klinik/23h">bloqueos de la pared abdominal</a> y <a href="#/dersler/klinik/23g">bloqueos de la pared torácica</a>. Los límites máximos de los fármacos por kilo figuran en la <a href="#/dersler/klinik/36b">Lección 36b</a>.</p>
</section>

<section class="wrap blk ders-sec" id="kl36e-rektus">
  <h2>Bloqueo de la vaina del recto (paraumbilical)</h2>
  <p class="intro">La diana es la rama terminal del décimo nervio intercostal, que lleva la sensibilidad periumbilical. ${K8(845)} El fármaco se administra en el estrecho espacio entre el músculo recto del abdomen y la vaina posterior. ${K8(845)}</p>
  ${sekil('rektus', 'La aguja se apoya en la vaina posterior y el músculo se eleva', `Corte transversal esquemático; los grosores no están a escala. ${K8(845)}`)}
  <p><b>Uso:</b> incisiones umbilicales y de otras zonas de la línea media, hernia umbilical y epigástrica, laparoscopia, piloromiotomía. ${K8(845)}</p>
  <div class="cols">
    <div class="card">
      <h3>Pasos con ecografía</h3>
      <ol>
        <li>Coloque una sonda lineal de alta frecuencia o en palo de hockey en posición transversal a la altura del ombligo. ${K8(845)}</li>
        <li>Identifique el músculo recto del abdomen, las vainas anterior y posterior y el peritoneo. ${K8(845)} La vaina y el peritoneo parietal son hiperecoicos. ${K8(845)}</li>
        <li>Avance una aguja de 27 G en el plano de la imagen hacia medial. ${K8(845)} Para una difusión longitudinal, atraviese la fascia superficial y llegue hasta la fascia profunda. ${K8(845)}</li>
        <li>El espacio es estrecho; confirme su posición mediante hidrodisección. ${K8(845)}</li>
        <li>Administre el fármaco: aparece una sombra negra biconvexa. ${K8(845)}</li>
      </ol>
    </div>
    <div class="card">
      <h3>Dosis y puntos de entrada</h3>
      <ul>
        <li>Se necesita un punto de entrada a cada lado del ombligo. ${K8(845)}</li>
        <li>Anestésico local de acción prolongada al 0,2–0,5%; volumen total administrado en ambos lados de <b>0,1–0,5 mL/kg</b>. ${K8(845)}</li>
        <li>En los pasos con ecografía, el volumen administrado es de <b>0,1 mL/kg</b>. ${K8(845)}</li>
        <li>Para percibir los planos, aguja de bisel corto y ángulo de 45°. ${K8(845)}</li>
      </ul>
    </div>
  </div>
  ${sekil('konum', '¿Dónde está la punta de la aguja? Ecografía y chasquido fascial', `Se muestran las proporciones del libro tal cual. Los totales son 99,5% con ecografía y 99,4% con chasquido fascial. ${K8(845)}`)}
  <p>La ecografía puede evitar la punción del peritoneo y la variabilidad en la posición de la aguja. ${K8(845)}</p>
</section>

<section class="wrap blk ders-sec" id="kl36e-ilio">
  <h2>Bloqueo ilioinguinal e iliohipogástrico</h2>
  <p class="intro">Tres nervios se reparten la sensibilidad de la ingle: ilioinguinal, iliohipogástrico y genitofemoral. ${K8(845)} En la mitad de los pacientes, el conducto inguinal recibe sensibilidad solo de la rama genital del nervio genitofemoral (en el varón, nervio espermático externo). ${K8(845)}</p>
  ${sekil('ilio', 'Línea ombligo–EIAS y volumen según el peso', `Los volúmenes son de levobupivacaína al 0,25%. ${K8(846)} El corte ecográfico (eco) y el dibujo de superficie son esquemáticos. ${K8('845–846')}`)}
  <p><b>Uso:</b> cirugía de la ingle, sobre todo hernia inguinal e hidrocele. ${K8(845)} En la orquidopexia, para una analgesia completa hace falta una inyección adicional sobre el nervio genitofemoral o infiltración escrotal. ${K8(845)}</p>
  <div class="cols">
    <div class="card">
      <h3>Chasquido fascial (a ciegas)</h3>
      <ul>
        <li>Referencias: ombligo, EIAS (espina ilíaca anterosuperior) del mismo lado, punto medio del ligamento inguinal. ${K8(845)}</li>
        <li>Divida la línea ombligo–EIAS en cuatro partes; entre con una aguja de bisel corto donde termina el primer cuarto, el más próximo a la EIAS. ${K8('845–846')}</li>
        <li>Según el libro, los tres nervios están en el mismo plano, cerca del anillo inguinal superficial formado por la aponeurosis del oblicuo externo. ${K8(845)} Esa es la razón de la inyección única. ${K8(845)}</li>
        <li>El libro describe un <b>85% de bloqueos fallidos</b> y un 45% de colocaciones erróneas de la aguja. ${K8(846)}</li>
      </ul>
    </div>
    <div class="card">
      <h3>Ecografía (preferencia del libro)</h3>
      <ul>
        <li>Coloque la sonda lineal de alta frecuencia o en palo de hockey junto a la EIAS, orientada hacia el ombligo. ${K8(846)}</li>
        <li>Aquí suelen verse dos músculos: oblicuo interno y transverso. ${K8(846)} Los oblicuos externo e interno pueden formar una aponeurosis común; a veces se distinguen tres capas. ${K8(846)}</li>
        <li>Los nervios son dos estructuras hipoecoicas entre estos dos músculos. ${K8(846)}</li>
        <li>La aguja puede avanzar dentro o fuera del plano de la imagen. ${K8(846)} En el listado de pasos, la aguja de 27 G avanza en el plano y, tras aspirar, se administran <b>0,1 mL/kg</b>. ${K8(846)}</li>
      </ul>
    </div>
  </div>
  <p>En la comparación de Willschke se usaron 0,19 mL/kg con ecografía y 0,3 mL/kg con chasquido fascial. ${K8(846)} Con ecografía, el volumen ideal resultó ser de al menos 0,075 mL/kg. ${K8(846)}</p>
  <p>El libro indica 2,5 mg/kg de anestésico local de acción prolongada sin precisar el fármaco. ${K8('845–846')} Este valor supera el límite de bupivacaína simple (2 mg/kg) de la tabla del mismo capítulo; tome como referencia el límite propio del fármaco. ${K8(820)} Si la cirugía lo exige, el bloqueo puede hacerse en ambos lados. ${K8(846)}</p>
  <p><b>Riesgos:</b> inyección intravascular (riesgo muy bajo), atravesar las tres capas musculares y entrar en la cavidad abdominal o en las vísceras. ${K8(845)} Se ha descrito bloqueo femoral no deseado en hasta el 10% de los casos. ${K8(845)} Con el chasquido fascial puede lesionarse el intestino. ${K8(846)}</p>
</section>

<section class="wrap blk ders-sec" id="kl36e-tap">
  <h2>Bloqueo del plano transverso del abdomen (TAP)</h2>
  <p class="intro">Una sola inyección se extiende entre el oblicuo interno y el músculo transverso. ${K8(846)} El objetivo es bloquear a la vez los nervios toracoabdominales T9–T12 y los nervios ilioinguinal e iliohipogástrico. ${K8(846)}</p>
  ${sekil('tap', 'Tres músculos, dos «chasquidos», un plano', `Corte esquemático. ${K8('846–847')}`)}
  <div class="cols">
    <div class="card">
      <h3>Técnica a ciegas</h3>
      <p>El punto de entrada es el triángulo de Petit: la zona entre la cresta ilíaca, el dorsal ancho y el oblicuo externo. ${K8(846)} El primer chasquido se percibe en la fascia del oblicuo externo y el segundo al atravesar el oblicuo interno. ${K8(846)} Se describe como fácil de realizar y con pocas complicaciones. ${K8(846)}</p>
    </div>
    <div class="card">
      <h3>Ecografía (recomendada en el niño)</h3>
      <p>Deslice la sonda lineal de alta frecuencia o en palo de hockey lateralmente desde el costado del ombligo y cuente los tres músculos. ${K8(847)} La aguja avanza en el plano de la imagen; el espacio se abre al desplazar el músculo transverso hacia la profundidad. ${K8(847)} No es necesario ver el nervio: bastan las capas musculares. ${K8('846–847')}</p>
    </div>
  </div>
  <p>El libro coloca la sonda entre la cresta ilíaca y la última costilla, en la línea medioclavicular. ${K8(846)} En el listado de pasos, en cambio, el punto de inyección está en la línea axilar media. ${K8(847)}</p>
  <p><b>¿Cuál en la cirugía de hernia?</b> Cuando ambos bloqueos se hicieron con ecografía, el ilioinguinal–iliohipogástrico dio mejor analgesia posoperatoria. ${K8(847)} Una posible explicación es que el TAP no bloquee suficientemente la rama genital del nervio genitofemoral. ${K8(847)}</p>
  <p>Un amplio estudio prospectivo halló el TAP seguro en el niño y con muy pocas complicaciones; los datos farmacocinéticos respaldan su seguridad también en el neonato. ${K8(847)}</p>
</section>

<section class="wrap blk ders-sec" id="kl36e-penil">
  <h2>Cirugía del pene: bloqueo peniano y pudendo</h2>
  <p class="intro">La circuncisión y la cirugía del pene suelen ser ambulatorias, pero pueden requerir analgesia potente durante 12–24 h. ${K8(847)} La sensibilidad principal procede del nervio dorsal, rama terminal del nervio pudendo. ${K8(847)}</p>
  ${sekil('penil', 'El camino hacia el espacio subpúbico', `El corte sagital es esquemático. El porcentaje no indica la profundidad. La entrada por la línea media puede lesionar la arteria dorsal. ${K8('847–848')}`)}
  <div class="cols">
    <div class="card">
      <h3>Bloqueo peniano subpúbico</h3>
      <ul>
        <li>La diana son los <b>dos compartimentos separados</b> del espacio subpúbico, por detrás de la fascia de Scarpa. ${K8(847)}</li>
        <li>Aplique una ligera tracción al pene: la fascia se tensa y el chasquido se percibe mejor. ${K8(847)} Avance la aguja perpendicular a la piel. ${K8(847)}</li>
        <li>El fármaco debe fluir sin resistencia. ${K8(847)} Anestésico local de acción prolongada, <b>0,1 mL/kg a cada lado</b>, máximo 5 mL. ${K8(847)}</li>
        <li>La ecografía puede confirmar que se ha atravesado la fascia de Scarpa. ${K8(848)} Comparada con el chasquido fascial, reduce el dolor de las primeras horas y prolonga el tiempo hasta que se necesita el primer analgésico. ${K8(848)}</li>
        <li>El aprendizaje es corto. ${K8(848)} Para reducir los fallos puede añadirse una inyección ventral sobre el nervio perineal. ${K8(848)}</li>
      </ul>
    </div>
    <div class="card">
      <h3>¿En quién sí y en quién no?</h3>
      <ul>
        <li><b>Electiva:</b> circuncisión, fimosis. ${K8(848)} <b>Urgente:</b> reducción de parafimosis, rescate de piel atrapada en una cremallera. ${K8(848)}</li>
        <li><b>Contraindicaciones absolutas:</b> el uso de adrenalina (epinefrina) y la infección cutánea en el punto de punción. ${K8(848)}</li>
        <li><b>No entre por la línea media:</b> puede lesionarse la arteria dorsal. ${K8(848)} Inyectar en el cuerpo cavernoso equivale a una inyección intravascular. ${K8(848)}</li>
        <li>Con un fármaco sin adrenalina, la morbilidad es prácticamente nula. ${K8(848)} Se han descrito complicaciones, en cambio, con la infiltración bajo la fascia de Buck. ${K8(848)}</li>
      </ul>
    </div>
  </div>
  <h3>Bloqueo pudendo: el volumen determina el área anestesiada</h3>
  <p>Como el efecto del bloqueo peniano es variable, algunos equipos defienden el bloqueo pudendo en la circuncisión. ${K8(848)} El nervio pudendo lleva fibras motoras y sensitivas de la pelvis, incluidos los genitales externos. ${K8(848)} Con un volumen suficiente, una sola inyección puede bloquear a la vez las ramas dorsal y perineal. ${K8(848)}</p>
  ${sekil('pudendal', 'Aumente el volumen y observe la difusión', `Las áreas son esquemáticas. El libro solo indica la distribución para 0,1 y 0,3–0,4 mL/kg. ${K8(848)}`)}
  <ul>
    <li><b>Referencias:</b> las dos tuberosidades isquiáticas y el ano. ${K8(848)}</li>
    <li><b>Volumen.</b> 0,1 mL/kg (máximo 5 mL) suele bloquear solo la parte posterior del escroto. ${K8(848)} Para todo el periné, el libro describe 0,3–0,4 mL/kg a cada lado (máximo 15 mL). ${K8(848)}</li>
    <li>El <b>estimulador</b> puede ser útil, porque el nervio es mixto. Comience con 1,5–2,0 mA (0,1–0,2 ms, 1 Hz). La respuesta esperada es la contracción del esfínter anal externo; si persiste con 0,5–0,8 mA, la posición es adecuada. ${K8(848)}</li>
    <li><b>Advertencia sobre el fármaco.</b> El libro recomienda evitar soluciones con aditivos por la arteria pudenda acompañante, pero el nombre «efedrina» que figura en la edición resulta dudoso. ${K8(848)}</li>
    <li><b>Ecografía:</b> en el adulto, el nervio solo se pudo ver en la mitad de los procedimientos. ${K8(848)}</li>
    <li><b>Comparación:</b> Naja comparó, en 60 casos de circuncisión, el bloqueo pudendo con estimulador frente al bloqueo peniano dorsal con chasquido fascial. ${K8(848)} En el grupo pudendo, la puntuación de dolor y el consumo de analgésicos fueron menores, y la satisfacción de los padres y del cirujano, mayor. ${K8(848)}</li>
  </ul>
</section>

<section class="wrap blk ders-sec" id="kl36e-interkostal">
  <h2>Bloqueo intercostal: eficaz, pero exige vigilancia</h2>
  <p class="intro">El nervio discurre por un espacio triangular a lo largo del borde inferior de la costilla; justo por dentro está la pleura. ${K8(848)}</p>
  ${sekil('interkostal', 'Primero cerca de la costilla, después por debajo', `El corte es esquemático; los 80° y las direcciones proceden del libro. ${K8(849)}`)}
  ${tablo(['Límites del espacio triangular', 'Estructuras'], [
    [`Medial ${K8(848)}`, 'Músculos intercostales posterior e interno, fascia endotorácica, pleura parietal'],
    [`Lateral ${K8(848)}`, 'Músculos intercostales interno y externo, membrana intercostal (engrosamiento de la fascia interna del músculo externo)'],
    [`Base ${K8(848)}`, 'Costilla inferior']
  ])}
  <ul>
    <li><b>Uso:</b> si se bloquean varios espacios contiguos, toracotomía, trasplante hepático, drenaje pleural y fractura costal. ${K8(848)}</li>
    <li><b>Técnica:</b> el niño en decúbito lateral, aguja Tuohy corta de 20–22 G por la línea axilar media. ${K8(848)} La aguja intradérmica no es adecuada. ${K8(848)}</li>
    <li>El <b>catéter</b> se coloca en el espacio central de la zona que se quiere anestesiar; el cirujano también puede colocarlo bajo visión directa. ${K8(849)} Como la absorción sistémica es alta, la seguridad de la técnica continua es discutida. ${K8(849)}</li>
    <li><b>Difusión:</b> un volumen grande puede llegar a espacios lejanos, incluso del lado contrario. ${K8(849)} La difusión por el espacio paravertebral puede hacer que baste una sola inyección. El fármaco también puede alcanzar el espacio epidural. ${K8(849)}</li>
    <li><b>¿En quién no hacerlo?</b> En el paciente con oxigenación e intercambio gaseoso alterados y en la cirugía ambulatoria. ${K8(848)}</li>
    <li><b>Después:</b> vigilancia en la UCI para controlar la respiración y detectar un posible neumotórax tardío. ${K8('848–849')}</li>
  </ul>
</section>

<section class="wrap blk ders-sec" id="kl36e-pvb">
  <h2>Bloqueo paravertebral torácico (BPV)</h2>
  <p class="intro">En este bloqueo, descrito en niños en la década de 1990, una sola inyección posterior puede bloquear varios dermatomas del mismo lado. ${K8(849)} Como la cadena simpática está en la misma zona, el bloqueo es a la vez somático y simpático. ${K8(849)}</p>
  ${sekil('pvb', 'Introduzca el peso: ¿a qué distancia lateral y a qué profundidad?', `El corte es esquemático. Las dos rectas muestran las estimaciones del libro: distancia lateral 10,2 + 0,12 × kg; profundidad 18,7 + 0,48 × kg (mm). ${K8(849)}`)}
  <ul>
    <li><b>Uso:</b> toracotomía (incluida la coartación de aorta en el lactante), incisión subcostal unilateral (riñón, colecistectomía, esplenectomía). También se ha descrito en la hernia inguinal unilateral. ${K8(849)}</li>
    <li><b>Nivel:</b> T5–T6 en la toracotomía, T9–T10 en la incisión subcostal. ${K8(849)}</li>
    <li><b>Técnica:</b> introduzca la aguja lateralmente a la apófisis espinosa hasta tocar la apófisis transversa. ${K8(849)} Al atravesar el ligamento costotransverso con la aguja de Tuohy se pierde la resistencia. ${K8(849)}</li>
    <li><b>Ayudas:</b> el estimulador puede localizar el nervio espinal. ${K8(849)} La ecografía muestra la apófisis transversa y el ligamento; permite medir la distancia piel–pleura parietal antes del bloqueo. ${K8(849)}</li>
    <li><b>Dosis:</b> anestésico local de acción prolongada <b>0,5 mL/kg</b> y después, por el catéter, la misma solución a <b>0,2–0,25 mL/kg/h</b>. ${K8(849)}</li>
  </ul>
  <p><b>Contraindicaciones:</b> toracotomía previa del mismo lado (neumotórax, punción del parénquima) y deformidad de la columna que aumente el riesgo de punción pleural. ${K8(849)} También se evita en el paciente con intercambio gaseoso deficiente. ${K8(849)}</p>
  <p>Exige buena destreza técnica. ${K8(849)} En el hospital del autor, se ha incorporado este bloqueo al protocolo ERAS para la reparación del pectus excavatum. El autor lo refiere como experiencia personal. ${K8(849)}</p>
  <div class="note plain"><b>Nota del Atlas.</b> En la edición turca, la opción con menor riesgo de lesión medular se lee como si fuera la epidural torácica. Como el sentido de la frase es dudoso, de este enunciado no puede deducirse el riesgo relativo de las dos técnicas. ${K8(849)}</div>
</section>

<section class="wrap blk ders-sec" id="kl36e-esp">
  <h2>Bloqueo del plano del erector de la columna (ESP) y otros</h2>
  <p class="intro">Se describió en 2016. ${K8(850)} La aguja se dirige a la apófisis transversa; el fármaco se extiende hacia arriba y hacia abajo en el plano situado bajo el músculo erector de la columna. ${K8(850)}</p>
  ${sekil('esp', 'Compare la punta de la aguja en los bloqueos paravertebral y ESP', `Cortes esquemáticos transversal y longitudinal. ${K8('849–851')}`)}
  <ul>
    <li><b>Técnica:</b> con ecografía, localice el músculo lateral a la vértebra, dirija la aguja a la apófisis transversa y abra el plano mediante hidrodisección. ${K8(850)}</li>
    <li><b>Mecanismo propuesto:</b> se bloquean las ramas dorsal y ventral de los nervios espinales torácicos y las fibras simpáticas; disminuyen el dolor somático y el visceral. ${K8(850)}</li>
    <li><b>Uso descrito:</b> toracotomía, pieloplastia, hernia inguinal, cirugía de cadera. ${K8(850)} Se han descrito la dosis única, el bolo intermitente programado y el catéter continuo. ${K8(850)}</li>
    <li><b>Beneficio esperado:</b> pueden disminuir la punción dural, el neumotórax, el hematoma espinal y, quizá, la necesidad de sonda vesical. ${K8(850)} Tiene potencial de uso en la cirugía cardiaca con anticoagulación y circulación extracorpórea (CEC), en el lactante pretérmino y a término. ${K8(850)}</li>
    <li><b>Evidencia:</b> las publicaciones revisadas en esta edición se limitan a informes y series de casos. ${K8(850)} El libro dice que a veces se usan el ESP y el bloqueo del plano del serrato en lugar del bloqueo paravertebral y que no hay evidencia firme de su eficacia en el niño. ${K8(849)}</li>
  </ul>
  <p><b>Bloqueos sin indicación en pediatría:</b> el bloqueo interpleural, que administra el fármaco en la cavidad pleural sin provocar neumotórax, no se ha consolidado en la práctica pediátrica. ${K8(849)} No se emplean los bloqueos del ganglio paravertebral, genitofemoral, paracervical (uterosacro) ni transsacro. ${K8(849)}</p>
</section>

<section class="wrap blk ders-sec" id="kl36e-yuz">
  <h2>Cara: tres ramas, tres forámenes</h2>
  <p class="intro">La sensibilidad de la cara la proporcionan el nervio trigémino y el plexo cervical superficial, de C2–C4. ${K8(850)} Los tres puntos superficiales están cerca de una única línea vertical que desciende desde la pupila. ${K8(850)}</p>
  ${sekil('yuz', 'La línea que desciende desde la pupila', `La información de la zona y la técnica proceden del libro. ${K8('850–852')}`)}
  <p>El nervio trigémino tiene fibras sensitivas y motoras. ${K8(850)} Las fibras sensitivas se reúnen en el ganglio trigeminal (ganglio de Gasser), en el cavum de Meckel, cerca del vértice del hueso petroso. ${K8(850)} V2 y V3 pueden bloquearse por un abordaje profundo cerca de la base del cráneo, y las terminaciones de las tres ramas, de forma superficial en la cara. ${K8(850)} Detalle de las ramas: <a href="#/dersler/anatomi/06b">Nervio trigémino</a>.</p>
  ${tablo(['Rama', 'Área sensitiva', 'Bloqueo superficial'], [
    [`V1, oftálmico ${K8(850)}`, 'Frente, ceja, párpado superior, parte anterior de la nariz', 'Nervio frontal: supraorbitario, supratroclear'],
    [`V2, maxilar ${K8(850)}`, 'Párpado inferior, labio superior, cara lateral de la nariz y tabique nasal, mejilla, dientes superiores, seno maxilar, paladar duro y blando', 'Nervio infraorbitario'],
    [`V3, mandibular ${K8(850)}`, 'Piel y mucosa de la mandíbula, dientes inferiores, dos tercios anteriores de la lengua', 'Nervio mentoniano']
  ])}
  <div class="cols cols-3">
    <div class="card">
      <h3>Supraorbitario, supratroclear</h3>
      <ul>
        <li>El foramen está en la unión del 1/3 medial con los 2/3 laterales del reborde orbitario; en el adulto, a 2 cm de la línea media. ${K8(850)}</li>
        <li>Con aguja de 30 G en el niño y de 25 G en el adulto, entre a 0,5 cm por debajo del borde inferior de la ceja y diríjala hacia medial y arriba. ${K8(850)}</li>
        <li>Tras una aspiración negativa, se administran 0,5–1 mL cerca de la escotadura, sin entrar en el foramen, y se forma un abultamiento bajo la piel. ${K8(850)}</li>
        <li>Sin retirar la aguja, avance aproximadamente 1 cm hacia la línea media y administre otros 0,5 mL: se bloquea el nervio supratroclear. ${K8(850)} Se localiza en el vértice del triángulo formado por la ceja y el puente nasal. ${K8(850)}</li>
      </ul>
    </div>
    <div class="card">
      <h3>Infraorbitario</h3>
      <ul>
        <li>En ambos abordajes, palpe el foramen y evite entrar en él y lesionar el ojo. ${K8(850)} Se anestesian la piel y la mucosa del labio superior, el párpado inferior y la mejilla. ${K8(850)} La arteria y la vena del mismo nombre discurren paralelas al nervio. ${K8(850)}</li>
        <li><b>Intraoral:</b> aguja de 25–27 G, a la altura del canino o del primer premolar, desde la mucosa hacia arriba y afuera, hacia la fosa canina. ${K8(850)} El dedo sobre el foramen protege el ojo. ${K8(851)}</li>
        <li><b>Extraoral:</b> en la intersección de la línea de la pupila con la horizontal que pasa por el ala de la nariz, justo debajo del reborde orbitario. ${K8(851)} La aguja de 25–27 G avanza hacia arriba y hacia la línea media hasta tocar el hueso. ${K8(851)}</li>
        <li><b>Indicación principal:</b> reparación del labio leporino; mejora la analgesia y disminuye el consumo de opioides. ${K8(851)}</li>
      </ul>
    </div>
    <div class="card">
      <h3>Mentoniano</h3>
      <ul>
        <li>Es la rama terminal del nervio alveolar inferior. ${K8(851)} El foramen está a la altura del premolar inferior, en línea con la pupila. ${K8(851)}</li>
        <li>Entre a 1 cm lateral al foramen, con aguja de 25–27 G, de lateral a medial. ${K8(851)} Esta dirección evita entrar en el foramen. ${K8(851)}</li>
      </ul>
    </div>
  </div>
  <p>En los abordajes infraorbitario y mentoniano, tras una aspiración negativa se administran 1–3 mL. ${K8(851)} Las complicaciones son el hematoma, el entumecimiento prolongado, la parestesia permanente y la inyección intravascular. ${K8(851)}</p>
  <p>En la ecografía, el foramen se ve como una interrupción de la línea ósea; el método parece fácil y seguro. ${K8('851–852')}</p>
  <div class="note plain"><b>Nota del Atlas.</b> En la edición turca, el quinto par craneal, llamado a veces «vago», es el nervio trigémino. ${K8(850)} V1 es la rama oftálmica y el nervio supratroclear es una de sus ramas terminales. ${K8(850)}</div>
</section>

<section class="wrap blk ders-sec" id="kl36e-derin">
  <h2>Bloqueos maxilar, mandibular y nasal</h2>
  <p class="intro">Según el libro, la vía suprazigomática parece la forma más segura y fácilmente reproducible de llegar al nervio maxilar en el niño. ${K8(851)} Una sola inyección alcanza también el paladar. ${K8(851)}</p>
  ${sekil('derin', 'Dirección y profundidad en los bloqueos faciales profundos', `Los intervalos proceden del libro. Valores de ejemplo para el contacto óseo: 12 mm en el bloqueo maxilar y 30 mm en el mandibular. Las referencias de superficie en el cráneo son esquemáticas. ${K8('851–854')}`)}
  ${tablo(['', 'Maxilar, suprazigomático', 'Mandibular'], [
    ['Salida y diana', `Foramen redondo; diana: fosa pterigopalatina ${K8(851)}`, `Foramen oval; diana: alrededor de la lámina pterigoidea lateral ${K8('852–853')}`],
    ['Entrada', `Ángulo entre el borde superior del arco cigomático y el borde posterior de la órbita; paciente en decúbito supino, cabeza neutra o ligeramente girada hacia el lado contrario ${K8(851)}`, `Delante del trago, bajo el arco, a la altura de la escotadura mandibular entre el cóndilo y la apófisis coronoides; en el punto más alto posible de ese espacio, para evitar la arteria ${K8(852)}`],
    ['Trayecto de la aguja', `22–25 G, perpendicular: a 10–15 mm, ala mayor del esfenoides. Después, hacia caudal y posterior, 35–45 mm ${K8(851)}`, `22–25 G, perpendicular: hasta 2–4 cm, lámina pterigoidea lateral. Después, a la misma profundidad, hacia posterior e inferior ${K8(853)}`],
    ['Comprobación', `Sin reflujo de sangre; ecografía si se desea ${K8(851)}`, `Sacudida de la mandíbula hacia arriba, aproximadamente 0,5 mA; sin reflujo de sangre ${K8(853)}`],
    ['Dosis', `<b>0,15 mL/kg</b>, máximo 5 mL, despacio ${K8(851)}`, `<b>0,1 mL/kg</b>, máximo 5 mL, despacio ${K8(853)}`]
  ])}
  <p><b>¿Qué anestesia el bloqueo maxilar?</b> Párpado inferior, ala de la nariz, mejilla, labio superior, piel cigomática y temporal, dientes superiores, paladar, maxilar. ${K8(851)} En la fosa pterigopalatina se alcanzan las ramas cigomática, alveolar superior, pterigopalatina, parasimpática, palatina y faríngea. ${K8(851)} La rama meníngea media que va a la duramadre queda fuera de su alcance. ${K8(851)}</p>
  <p><b>Ecografía:</b> la sonda se coloca bajo el arco cigomático, sobre el maxilar, a 45° de los planos frontal y horizontal. ${K8(851)} La fosa queda entre el maxilar, por delante, y el ala mayor del esfenoides, por detrás. ${K8(851)} La aguja avanza fuera del plano de la imagen y la difusión se sigue en tiempo real. ${K8('851–852')}</p>
  <p>El <b>nervio mandibular</b> es la rama más grande del trigémino. ${K8(852)} Sus fibras motoras van a los músculos masticadores, al milohioideo, al tensor del tímpano y al tensor del velo del paladar. ${K8(852)} El nervio bucal sale del tronco anterior. ${K8(852)} Del tronco posterior salen los nervios auriculotemporal, lingual y alveolar inferior. ${K8(852)} La estimulación nerviosa puede facilitar el abordaje y el libro describe un éxito elevado. ${K8(853)}</p>
  <h3>Nariz: V1 y V2 juntos</h3>
  <ul>
    <li><b>Nasociliar:</b> se bloquea el nervio antes de que se divida en las ramas etmoidal anterior e infratroclear. ${K8(853)} Aguja de 25–27 G, 1 cm por encima del canto medial, entre la ceja y el pliegue del párpado. ${K8(853)} Se avanza 1,5 cm hacia atrás y hacia la línea media, rozando el techo de la órbita; la diana está cerca del foramen etmoidal anterior. ${K8(854)} Tras una aspiración negativa, lentamente, <b>máximo 2 mL</b>. ${K8(854)}</li>
    <li><b>Nasal externo:</b> para esta rama del nervio etmoidal anterior, infiltración en la unión del hueso nasal con el cartílago. ${K8(854)} Junto con el bloqueo infraorbitario, es muy eficaz tras la reparación del labio leporino. ${K8(854)}</li>
  </ul>
</section>

<section class="wrap blk ders-sec" id="kl36e-kulak">
  <h2>Oído externo: cuatro nervios</h2>
  <p class="intro">El pabellón auricular está inervado por el nervio trigémino y el plexo cervical; la concha y la mayor parte de la pared posterior del conducto auditivo externo, por la rama auricular del vago. ${K8(854)} El bloqueo de campo alrededor del pabellón no alcanza la zona del vago. ${K8(854)}</p>
  ${sekil('kulak', 'Elija el nervio y vea su área y la aguja', `Los límites de las áreas son esquemáticos. ${K8('854–855')}`)}
  ${tablo(['Nervio', 'Área', 'Bloqueo'], [
    [`Auriculotemporal (V3) ${K8(854)}`, 'Dos tercios superiores de la cara anterior', 'Aguja de 27 G desde la parte anterosuperior del trago; sobre la parte posterior del cigoma, por detrás de la arteria temporal superficial. La arteria está muy cerca.'],
    [`Auricular mayor (C2–C3) ${K8(854)}`, 'Parte inferoposterior del pabellón, lóbulo, ángulo de la mandíbula', 'Sobre la mastoides: entre por detrás del lóbulo y avance a lo largo del surco posterior.'],
    [`Occipital menor (C2–C3) ${K8(854)}`, 'Parte superior del pabellón, lateral de la región occipital', 'Por detrás del lóbulo, a lo largo del surco posterior.'],
    [`Rama auricular del vago (Arnold) ${K8(854)}`, 'Concha, la mayor parte de la pared posterior del conducto auditivo externo (zona de Ramsay Hunt), parte inferior de la membrana timpánica', 'Evierta el trago y entre con una aguja de 30 G; tras aspirar, 0,2 mL.']
  ])}
  <ul>
    <li>La cara posterior y el tercio inferior de la cara anterior reciben la sensibilidad de los nervios auricular mayor y occipital menor. ${K8(854)}</li>
    <li>El nervio auriculotemporal atraviesa la parótida y asciende delante del conducto auditivo junto con la arteria temporal superficial. ${K8(854)} El nervio auricular mayor sale por el borde posterior del esternocleidomastoideo; sus ramas anterior y posterior se dirigen a la mandíbula, la parótida y el pabellón. ${K8(854)}</li>
    <li>El <b>bloqueo del plexo cervical superficial</b> alcanza más proximalmente los nervios auricular mayor y occipital menor: drenaje de abscesos o hematomas, incisión del oído, cirugía timpanomastoidea, implante coclear, otoplastia. ${K8(854)}</li>
    <li>El <b>bloqueo del nervio auricular mayor</b> reduce el consumo de opioides, las náuseas y los vómitos en la cirugía timpanomastoidea. ${K8(854)}</li>
    <li><b>Bloqueo de la rama del vago:</b> miringotomía y tubos, timpanoplastia, reparación de la membrana rota con parche. ${K8(854)}</li>
    <li>La infiltración en anillo también contribuye eficazmente a la analgesia del oído externo. ${K8(854)}</li>
  </ul>
</section>

<section class="wrap blk ders-sec" id="kl36e-skalp">
  <h2>Nervio occipital mayor y bloqueo del cuero cabelludo</h2>
  <p class="intro">La sensibilidad del cuero cabelludo llega por siete nervios. ${K8(855)} Todos se vuelven superficiales y pueden bloquearse con una única infiltración en anillo. ${K8(855)}</p>
  ${sekil('skalp', 'Siete nervios, un anillo', `Las áreas son esquemáticas. ${K8(855)}`)}
  ${tablo(['Origen', 'Nervio', 'Área'], [
    [`C2 ${K8('854–855')}`, 'Occipital mayor', 'De la protuberancia occipital al vértex'],
    [`C2–C3 ${K8(855)}`, 'Occipital menor', 'Piel detrás de la oreja'],
    [`C2–C3 ${K8('854–855')}`, 'Auricular mayor', 'Lóbulo y su entorno'],
    [`V1 ${K8(855)}`, 'Supraorbitario, supratroclear', 'De la frente a la sutura lambdoidea'],
    [`V2 ${K8(855)}`, 'Cigomaticotemporal', 'Una pequeña parte de la frente y de la sien'],
    [`V3 ${K8(855)}`, 'Auriculotemporal', 'Parte posterior de la sien']
  ])}
  <div class="cols">
    <div class="card">
      <h3>Bloqueo del nervio occipital mayor</h3>
      <ul>
        <li>Nace de C2, que sale entre el atlas y el axis, y asciende entre el oblicuo inferior de la cabeza y el semiespinoso de la cabeza. ${K8(854)} Perfora la aponeurosis del trapecio un poco por debajo de la línea nucal superior; suele estar justo medial a la arteria occipital. ${K8(854)}</li>
        <li>Busque el nervio aproximadamente a dos tercios de la línea trazada desde la mastoides hasta la protuberancia occipital, a lo largo de la línea nucal superior, y el pulso de la arteria occipital justo lateral a él. ${K8('854–855')} La palpación puede producir parestesia. ${K8(855)}</li>
        <li>Aguja de 25–27 G, a 90° del occipucio; tras aspirar, <b>1–3 mL</b>. Después, presión: favorece la difusión y la hemostasia. ${K8(855)}</li>
        <li>El entumecimiento en lo alto de la cabeza indica éxito. ${K8(855)}</li>
        <li>En la ecografía, el nervio está entre dos músculos, cerca de la arteria; el libro prefiere esta técnica. ${K8(855)}</li>
      </ul>
    </div>
    <div class="card">
      <h3>Bloqueo del cuero cabelludo</h3>
      <ul>
        <li><b>Uso:</b> laceración, cuerpo extraño, exploración de heridas, drenaje de absceso o hematoma subdural, neurocirugía, craneotomía con el paciente despierto; diagnóstico y tratamiento de la cefalea. ${K8(855)}</li>
        <li><b>Técnica:</b> infiltración con adrenalina 1:200 000 a lo largo de la línea que va de la protuberancia occipital a las cejas, pasando por el borde superior de la oreja. ${K8(855)}</li>
        <li><b>Volumen:</b> unos 30 mL para el anillo completo. ${K8(855)} Con bupivacaína al 0,25%, esto son 75 mg; en 25 kg equivale al límite de 3 mg/kg de la solución con adrenalina, y con menos peso lo supera. ${K8(820)}</li>
        <li><b>Complicación:</b> lo más frecuente son el hematoma y la inyección intravascular. ${K8(855)}</li>
      </ul>
    </div>
  </div>
</section>

<section class="wrap blk ders-sec" id="kl36e-boyun">
  <h2>Cuello: plexo cervical, laringe, ganglio estrellado</h2>
  <p class="intro">Las indicaciones del bloqueo del plexo cervical y del ganglio estrellado en el niño son pocas, pero claras. ${K8('855–856')} El bloqueo del ganglio estrellado es un procedimiento bastante peligroso. ${K8('855–856')}</p>
  ${sekil('boyun', 'Asta del hioides: tocar, retirar ligeramente, administrar', `Se muestran la laringe de frente, la región del ganglio estrellado en corte transversal y el plexo superficial de lado. ${K8('855–856')}`)}
  <ul>
    <li><b>Plexo cervical:</b> biopsia de ganglio linfático cervical, exéresis de nódulo tiroideo, cirugía de las cuerdas vocales. ${K8(855)} La infiltración subcutánea a lo largo del borde lateral del esternocleidomastoideo bloquea solo las ramas superficiales. ${K8(855)}</li>
    <li><b>Nervio laríngeo, uso:</b> laringoscopia breve en el paciente despierto, intubación con el paciente despierto cuando se prevé una vía aérea difícil. ${K8('855–856')} También puede emplearse en la prevención y el tratamiento del laringoespasmo. ${K8(856)}</li>
    <li><b>Nervio laríngeo, técnica:</b> aguja de 27 G a ambos lados, justo lateral al extremo dorsal del asta del hioides. ${K8(856)} Tras el contacto, la aguja se retira ligeramente y el fármaco se administra bajo la piel. ${K8(856)} La cantidad del libro es <b>lidocaína al 1%, 0,1–0,2 mL/kg</b>, máximo 8 mL. ${K8(856)} El libro no precisa si este volumen es por lado o total. ${K8(856)}</li>
    <li><b>Ganglio estrellado, uso:</b> taquiarritmia ventricular por QT largo congénito (se recomienda el lado izquierdo) y trastorno circulatorio grave del mismo lado en la extremidad superior. ${K8(856)}</li>
    <li>También puede ser útil en ciertos dolores agudos, como el herpes zóster oftálmico, y en raros dolores crónicos de origen simpático. ${K8(856)}</li>
    <li><b>Ganglio estrellado, técnica:</b> con ecografía se localiza el músculo largo del cuello y el fármaco se administra sobre el músculo. ${K8(856)} El síndrome de Horner confirma el éxito. ${K8(856)} Su anatomía: <a href="#/dersler/anatomi/04a">Ganglio estrellado</a>.</li>
  </ul>
</section>

<section class="wrap blk ders-sec" id="kl36e-ivra">
  <h2>Anestesia regional intravenosa (ARIV) y técnicas de infiltración</h2>
  <p class="intro">El bloqueo de Bier nunca se generalizó en el niño. ${K8(856)} El libro considera la técnica anticuada; se mantiene en la reparación de fracturas en algunos servicios de urgencias. ${K8(856)}</p>
  ${sekil('ivra', 'Torniquete y dosis según el peso y la presión sistólica', `La aguja indica el extremo inferior del intervalo del libro. Este cálculo histórico no debe usarse para ajustar el torniquete en la clínica. ${K8(856)}`)}
  <p>Según el libro, la técnica es igual que en el adulto; el detalle está en la <a href="#/dersler/klinik/23c">Lección 23c</a>. ${K8(856)} La secuencia siguiente resume la descripción de la 9.ª edición de Miller.</p>
  <ol>
    <li>Realice la exanguinación del brazo con una venda de Esmarch o por gravedad. ${K8(856)}</li>
    <li>En el libro, el torniquete proximal se insufla a <b>2–3 veces la presión sistólica</b> sin retirar la venda. ${K8(856)}</li>
    <li>Administre lidocaína al 0,5%; <b>no supere 3 mg/kg</b>. En el adolescente puede usarse prilocaína. ${K8(856)}</li>
  </ol>
  <p>Hay dos problemas: el niño tolera muy poco el dolor del torniquete y en el pasado se atribuyeron numerosas muertes al método. ${K8(856)}</p>
  <div class="note"><b>Nota del Atlas.</b> Para la lidocaína al 0,5%, el libro indica a la vez un volumen de 1 mL/kg y una dosis máxima de 3 mg/kg; 1 mL/kg son 5 mg/kg. El mayor volumen que respeta el límite de 3 mg/kg es 0,6 mL/kg. ${K8(856)}</div>
  <div class="cols">
    <div class="card">
      <h3>Habón intradérmico</h3>
      <ul>
        <li>En el niño se usa casi solo en el paciente despierto, para anestesiar el sitio de entrada del bloqueo. ${K8(856)}</li>
        <li>Aguja de 25–27 o 30 G tangencial a la piel, con el bisel hacia abajo; no pase al tejido subcutáneo. ${K8(856)}</li>
        <li>Lidocaína o prilocaína al 0,5–1%, con o sin adrenalina, <b>menos de 0,5 mL</b>. Aparece el aspecto de piel de naranja y el efecto es casi inmediato. ${K8(856)}</li>
        <li>Su único inconveniente es que la inyección es moderadamente dolorosa. ${K8(856)}</li>
      </ul>
    </div>
    <div class="card">
      <h3>Infiltración de la herida</h3>
      <ul>
        <li>El beneficio del catéter de infusión continua en la herida está demostrado en el adulto; en el niño, la bibliografía es limitada. ${K8(856)}</li>
        <li><b>Ouaki:</b> en el sitio donante de la cresta ilíaca para el injerto alveolar, catéter próximo al periostio y bomba elastomérica desechable durante 48 h con <b>ropivacaína al 0,2% a 0,125 mL/kg/h</b>. La analgesia fue buena; al tercer mes, la puntuación de dolor fue baja y el dolor crónico, escaso. ${K8(856)}</li>
        <li><b>Dashow:</b> en la cresta ilíaca anterior, a la infiltración de bupivacaína previa a la incisión se añadió una esponja con bupivacaína. ${K8(856)} Disminuyeron el dolor, la necesidad de fármacos y la estancia. ${K8(856)}</li>
        <li>En heridas extensas y con inyecciones repetidas, tome precauciones frente a la contaminación bacteriana y la sobredosis. ${K8(856)}</li>
      </ul>
    </div>
  </div>
</section>

<section class="wrap blk ders-sec" id="kl36e-p1">
  <h2>Part I · Práctica MTF (preguntas con varios enunciados de verdadero o falso)</h2>
  <p class="intro">Tres preguntas sobre pared abdominal y pene, tórax, cabeza y cuello, y ARIV. Valore cada enunciado por separado.</p>
  <div data-viz="mtf" data-q="kl36e-1"></div>
  <div data-viz="mtf" data-q="kl36e-2"></div>
  <div data-viz="mtf" data-q="kl36e-3"></div>
</section>

<section class="wrap blk ders-sec" id="kl36e-p2">
  <h2>Part II · SOE 3 · Anestesia clínica</h2>
  <div class="card soe-soru">
    <h3>Pregunta inicial · ejercicio de cálculo</h3>
    <p>Explique su elección de bloqueo y sus medidas de seguridad para una reparación de hernia inguinal unilateral ambulatoria y una circuncisión. ${K8('845–848')} En el ejercicio de cálculo, utilice 16 kg.</p>
  </div>
  <h3>Esquema de respuesta</h3>
  <ol class="iskelet">
    <li><strong>Opciones:</strong> la elección tradicional es el bloqueo central, pero puede producir bloqueo motor, retención urinaria, prurito, náuseas y vómitos. ${K8(844)} En la cirugía abdominal menor, el bloqueo periférico ofrece analgesia suficiente. ${K8(844)}</li>
    <li><strong>Hernia:</strong> bloqueo ilioinguinal–iliohipogástrico con ecografía. ${K8(847)} En la comparación del libro dio mejor analgesia que el TAP. ${K8(847)} La diana es el plano entre el oblicuo interno y el transverso; 0,1 mL/kg, es decir, 1,6 mL. ${K8(846)}</li>
    <li><strong>Circuncisión:</strong> bloqueo peniano subpúbico, 0,1 mL/kg a cada lado, es decir, 1,6 mL; sin adrenalina. ${K8('847–848')} El bloqueo pudendo es una opción: 0,3–0,4 mL/kg a cada lado, máximo 15 mL. ${K8(848)}</li>
    <li><strong>Dosis total:</strong> en el ejemplo de un bloqueo ilioinguinal y un bloqueo peniano bilateral, 3 × 1,6 = 4,8 mL. ${K8('846–847')} Con levobupivacaína al 0,25%, este volumen equivale a 12 mg, es decir, 0,75 mg/kg. ${K8(846)} En la Tabla 76.7, el límite de levobupivacaína simple es de 3 mg/kg (máximo 200 mg). ${K8(820)}</li>
    <li><strong>Seguridad:</strong> en el bloqueo ilioinguinal, aspire antes de inyectar. ${K8(846)} En el bloqueo peniano, descarte infección en el sitio de entrada y no entre por la línea media. ${K8(848)} La inyección en el cuerpo cavernoso equivale a una inyección intravascular. ${K8(848)}</li>
    <li><strong>Bloqueo incompleto:</strong> pueden haber quedado sin bloquear la rama del nervio genitofemoral ${K8(847)} y el nervio perineal. ${K8('847–848')} En la orquidopexia, añada la inyección genitofemoral o la infiltración escrotal. ${K8(845)}</li>
    <li><strong>Alta:</strong> tenga en cuenta el riesgo de bloqueo femoral no deseado (hasta el 10%). ${K8(845)} Explique a la familia que tras la cirugía del pene puede hacer falta analgesia potente durante 12–24 h. ${K8(847)}</li>
  </ol>
  <div class="note"><b>Dibuje/Explique.</b> Divida la línea ombligo–EIAS en cuatro partes y señale el punto de punción para la técnica del chasquido fascial. ${K8(845)} Junto a ella, dibuje el corte de la pared abdominal: tres músculos, plano diana, peritoneo. ${K8('846–847')}</div>
  <div class="note plain"><b>Posibles preguntas adicionales.</b> (1) En un niño de 20 kg, bloqueo paravertebral a T5: ¿distancia lateral y profundidad? ${K8(849)} (2) ¿Cuáles son las posibles ventajas del ESP y cuál es el nivel de evidencia en el libro? ${K8('849–850')} (3) ¿Qué bloqueos en el labio leporino? ${K8(851)} ${K8(854)} (4) En un niño con QT largo, ¿qué lado para el bloqueo del ganglio estrellado y cómo se reconoce el éxito? ${K8(856)} (5) ¿Por qué se abandona el bloqueo de Bier en el niño? ${K8(856)}</div>
</section>

<section class="wrap blk ders-sec" id="kl36e-ozet">
  <h2>Resumen</h2>
  <ul class="ozet">
    <li>El bloqueo de la vaina del recto es para la línea media; con ecografía, el porcentaje de colocaciones correctas de la aguja aumenta del 44% al 88%. ${K8(845)}</li>
    <li>El libro describe un 85% de fallos con el chasquido fascial en el bloqueo ilioinguinal. ${K8(846)} En los pasos con ecografía, el volumen es de 0,1 mL/kg. ${K8(846)} En el estudio sobre cirugía de hernia, el bloqueo ilioinguinal proporcionó mejor analgesia que el TAP. ${K8(847)}</li>
    <li>En el bloqueo peniano, fármaco sin adrenalina a 0,1 mL/kg a cada lado (máximo 5 mL) ${K8('847–848')}; pudendo: para todo el periné, 0,3–0,4 mL/kg a cada lado. ${K8(848)}</li>
    <li>Tras el bloqueo intercostal hace falta vigilancia por neumotórax tardío; no se realiza en el paciente ambulatorio. ${K8('848–849')}</li>
    <li>Paravertebral: 0,5 mL/kg y después 0,2–0,25 mL/kg/h; profundidad 18,7 + 0,48 × kg mm. ${K8(849)} En esta edición, la evidencia del ESP es limitada. ${K8('849–850')}</li>
    <li>La indicación principal del bloqueo infraorbitario es la reparación del labio leporino. ${K8(851)} Para cubrir también el paladar, bloqueo maxilar suprazigomático: 0,15 mL/kg, máximo 5 mL. ${K8(851)}</li>
    <li>Laringe: lidocaína al 1% en el asta del hioides, máximo 8 mL. Bloqueo del ganglio estrellado: lado izquierdo en la taquiarritmia ventricular por QT largo; el síndrome de Horner es el signo de éxito. ${K8(856)}</li>
    <li>En esta edición de Miller, el límite máximo de lidocaína para el bloqueo de Bier es de 3 mg/kg. ${K8(856)}</li>
  </ul>
  <div data-viz="tamam" data-modul="klinik" data-bolum="36e"></div>
  <nav class="ders-gec" aria-label="Entre lecciones">
    <a href="#/dersler/klinik/36d">← Extremidad superior pediátrica (plexo braquial, terminal) y bloqueos nerviosos periféricos de la extremidad inferior</a>
    <a href="#/dersler/klinik/37a">Siguiente: Fisiología cardiaca pediátrica, cardiopatías congénitas, síndromes y paliación del ventrículo único por etapas (Norwood–Glenn–Fontan) →</a>
  </nav>
</section>`
  };

  const soru = (no, kok, kaynak, onermeler) => ({ no, kok, kaynak, kagit: 'Paper B · Anestesia clínica', onermeler });

  VERI.sorular['kl36e-1'] = soru(1,
    '¿Cuáles de las siguientes afirmaciones sobre los bloqueos de la pared abdominal y del pene en el niño son verdaderas?',
    'K8 C2 B76 · Bloqueos del tronco',
    [
      { t: 'En el bloqueo de la vaina del recto, el anestésico local se administra entre el músculo recto del abdomen y la vaina anterior del recto.', d: false, n: 'Falso. La diana es el espacio potencial entre el músculo recto del abdomen y la vaina posterior [[K8 C2 s. 845]].' },
      { t: 'En la orquidopexia, el bloqueo ilioinguinal se complementa con una inyección genitofemoral o infiltración escrotal para lograr analgesia completa.', d: true, n: 'Verdadero. En la orquidopexia, la analgesia completa exige uno de estos complementos [[K8 C2 s. 845]].' },
      { t: 'En la cirugía de hernia, el bloqueo TAP guiado por ecografía dio mejor analgesia posoperatoria que el bloqueo ilioinguinal–iliohipogástrico guiado por ecografía.', d: false, n: 'Falso. El bloqueo ilioinguinal–iliohipogástrico fue superior. Es probable que el TAP no bloquee suficientemente la rama genital del nervio genitofemoral [[K8 C2 s. 847]].' },
      { t: 'En el bloqueo peniano, añadir adrenalina al anestésico local está absolutamente contraindicado.', d: true, n: 'Verdadero. El uso de adrenalina y la infección cutánea en el sitio de la intervención son contraindicaciones absolutas [[K8 C2 s. 848]].' },
      { t: 'En el bloqueo pudendo, con 0,3–0,4 mL/kg a cada lado también se bloquea el nervio dorsal del pene.', d: true, n: 'Verdadero. Este volumen (máximo 15 mL) alcanza todas las ramas del nervio pudendo; 0,1 mL/kg, en cambio, suele limitarse a la parte posterior del escroto [[K8 C2 s. 848]].' }
    ]);

  VERI.sorular['kl36e-2'] = soru(2,
    '¿Cuáles de las siguientes afirmaciones sobre los bloqueos intercostal, paravertebral y del erector de la columna en el niño son verdaderas?',
    'K8 C2 B76 · Bloqueos torácicos',
    [
      { t: 'El bloqueo paravertebral torácico produce un bloqueo a la vez somático y simpático.', d: true, n: 'Verdadero. La cadena simpática está dentro de la zona donde se administra el fármaco [[K8 C2 s. 849]].' },
      { t: 'El bloqueo intercostal es adecuado para la cirugía ambulatoria porque no requiere vigilancia.', d: false, n: 'Falso. El riesgo de neumotórax tardío exige una vigilancia estrecha; el bloqueo no es adecuado para la cirugía ambulatoria [[K8 C2 s. 848]].' },
      { t: 'Según la fórmula del libro, en un niño de 10 kg la profundidad del espacio paravertebral es de aproximadamente 48 mm.', d: false, n: 'Falso. 18,7 + 0,48 × 10 = 23,5 mm [[K8 C2 s. 849]].' },
      { t: 'Una toracotomía previa del mismo lado es una contraindicación del bloqueo paravertebral torácico.', d: true, n: 'Verdadero. Aumenta el riesgo de neumotórax o de punción del parénquima pulmonar [[K8 C2 s. 849]].' },
      { t: 'En la 9.ª edición de Miller, la eficacia del bloqueo del erector de la columna en el niño se considera plenamente demostrada.', d: false, n: 'Falso. Los datos de esta edición se limitan a informes y series de casos; no hay evidencia firme [[K8 C2 s. 849–850]].' }
    ]);

  VERI.sorular['kl36e-3'] = soru(3,
    '¿Cuáles de las siguientes afirmaciones sobre los bloqueos de cabeza y cuello y la anestesia regional intravenosa en el niño son verdaderas?',
    'K8 C2 B76 · Cara, cabeza, cuello y ARIV',
    [
      { t: 'La principal indicación quirúrgica del bloqueo del nervio infraorbitario en el niño es la reparación del labio leporino.', d: true, n: 'Verdadero. El bloqueo mejora la analgesia en estos niños y reduce el uso de opioides [[K8 C2 s. 851]].' },
      { t: 'En el bloqueo maxilar suprazigomático, tras tocar el ala mayor del esfenoides, la aguja se dirige a la fosa pterigopalatina.', d: true, n: 'Verdadero. Se llega al ala mayor a 10–15 mm y, con la aguja reorientada, a la fosa a 35–45 mm [[K8 C2 s. 851]].' },
      { t: 'El bloqueo regional de campo alrededor del pabellón auricular también anestesia la zona del conducto auditivo externo inervada por la rama auricular del vago.', d: false, n: 'Falso. El bloqueo de campo circunferencial no cubre la zona de Ramsay Hunt; para esa zona se bloquea aparte la rama auricular [[K8 C2 s. 854]].' },
      { t: 'En la taquiarritmia ventricular por síndrome de QT largo congénito se recomienda el bloqueo del ganglio estrellado izquierdo.', d: true, n: 'Verdadero. Es una de las pocas indicaciones específicas en el niño [[K8 C2 s. 856]].' },
      { t: 'En la descripción de la anestesia regional intravenosa de la 9.ª edición de Miller, el torniquete se insufla a 2–3 veces la presión sistólica antes de retirar la venda de Esmarch.', d: true, n: 'Verdadero. En el libro, tras la exanguinación de la extremidad, el torniquete se insufla a 2–3 veces la presión sistólica; después se retira la venda y se administra el fármaco [[K8 C2 s. 856]].' }
    ]);
})();
