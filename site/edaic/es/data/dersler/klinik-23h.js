VERI.sorular = VERI.sorular || {};
VERI.sorular['kl23h-1'] = {
  no: 1, kok: 'Objetivo y territorio de acción del bloqueo TAP', kagit: 'Paper B · Clínica', kaynak: '[[K7 s. 1955–1956]]',
  onermeler: [
    { t: 'El plano diana se encuentra entre el oblicuo externo y el oblicuo interno.', d: false, n: 'La punta de la aguja se sitúa entre las fascias enfrentadas del oblicuo interno y del transverso del abdomen. [[K7 s. 1956]]' },
    { t: 'El nervio subcostal es una de las dianas del bloqueo TAP.', d: true, n: 'El nervio subcostal (T12) discurre por el plano TAP en parte de su trayecto. [[K7 s. 1956]]' },
    { t: 'El bloqueo TAP unilateral anestesia ambas mitades del abdomen por debajo del ombligo.', d: false, n: 'El territorio sensitivo descrito se sitúa por debajo del ombligo, del mismo lado que el bloqueo. [[K7 s. 1956]]' },
    { t: 'En la reparación de la hernia inguinal puede necesitarse anestesia adicional al traccionar el peritoneo.', d: true, n: 'Durante la tracción puede ser necesario un complemento intravenoso o local. [[K7 s. 1955]]' },
    { t: 'La punción del peritoneo siempre se acompaña de perforación intestinal.', d: false, n: 'El peritoneo puede puncionarse sin que haya perforación intestinal. [[K7 s. 1955–1956]]' },
  ],
};
VERI.sorular['kl23h-2'] = {
  no: 2, kok: 'Imagen y analgesia en el bloqueo de la vaina del recto', kagit: 'Paper B · Clínica', kaynak: '[[K7 s. 1958–1960]]',
  onermeler: [
    { t: 'La línea alba se ve hiperecoica entre los dos músculos rectos.', d: true, n: 'En el corte transversal de la línea media, la estructura brillante entre los dos músculos es la línea alba. [[K7 s. 1959]]' },
    { t: 'La técnica de inyección única proporciona analgesia visceral.', d: false, n: 'El bloqueo cubre las intervenciones superficiales de la línea media y no proporciona analgesia de las estructuras viscerales. [[K7 s. 1958]]' },
    { t: 'Se dirige a las ramas cutáneas anteriores que atraviesan el recto.', d: true, n: 'Estas ramas proceden de los nervios intercostales 7.º–12.º. [[K7 s. 1958]]' },
    { t: 'La aguja entra por el borde lateral de la sonda con un ángulo poco pronunciado.', d: true, n: 'La entrada con ángulo poco pronunciado pretende reducir el riesgo de que la aguja avance demasiado si el paciente se mueve de forma brusca. [[K7 s. 1959]]' },
    { t: 'El anestésico local se deposita en la cara superficial del recto.', d: false, n: 'La aguja atraviesa el recto y la inyección se realiza en la cara profunda del músculo. [[K7 s. 1959–1960]]' },
  ],
};
VERI.sorular['kl23h-3'] = {
  no: 3, kok: 'Distinga los abordajes del cuadrado lumbar', kagit: 'Paper B · Clínica', kaynak: '[[K7 s. 1960–1962]]',
  onermeler: [
    { t: 'La diana del bloqueo QL posterior se encuentra entre el QL y el psoas.', d: false, n: 'La diana posterior se encuentra entre el QL y el erector de la columna. [[K7 s. 1962]]' },
    { t: 'Para el QL1 el paciente puede colocarse en decúbito supino.', d: true, n: 'El abordaje lateral puede realizarse en decúbito supino o lateral. [[K7 s. 1962]]' },
    { t: 'En el abordaje transmuscular, la aguja atraviesa el erector de la columna antes que el QL.', d: true, n: 'Tras la entrada posteromedial, la aguja atraviesa sucesivamente el erector de la columna y el vientre muscular del QL. [[K7 s. 1962]]' },
    { t: 'El volumen de inyección descrito para los tres abordajes del QL es de 20–30 mL.', d: true, n: 'El libro indica el mismo intervalo de volumen para cada una de las dianas lateral, posterior y anterior. [[K7 s. 1962]]' },
    { t: 'Cuando se escribió el libro, los datos clínicos que comparaban las tres técnicas eran limitados.', d: true, n: 'La mayoría de las publicaciones eran series de casos y estudios en cadáveres. [[K7 s. 1960]]' },
  ],
};

// Aynı açıklamalar etkileşimli şekilde ve yükleme öncesi okumada kullanılır.
const KL23H_ADIM = {
  tap: [
    ['Posición', 'El paciente se coloca preferentemente en decúbito lateral. [[K7 s. 1956]] Si la movilidad está limitada, el bloqueo TAP también puede realizarse en decúbito supino. [[K7 s. 1956]]'],
    ['Exploración', 'Mantenga la sonda lineal paralela al ligamento inguinal y explore justo por encima de la espina ilíaca anterosuperior. [[K7 s. 1956]] En pacientes muy obesos puede utilizarse una sonda curvilínea. [[K7 s. 1956]]'],
    ['Punta', 'Introduzca la aguja justo por fuera del borde lateral (posterior) de la sonda, en el plano de la imagen. [[K7 s. 1956]] Siguiendo la sensación táctil al atravesar las fascias, avance la punta hasta la línea brillante donde se unen el borde profundo del oblicuo interno y el borde superficial del transverso del abdomen. [[K7 s. 1956]]'],
    ['Difusión', 'Como en otros bloqueos de planos fasciales, en el bloqueo TAP se emplea un volumen grande. [[K7 s. 1956]] Mientras se administran unos 30 mL de anestésico local, se observa cómo las dos hojas fasciales se separan formando una elipse. [[K7 s. 1956]]'],
  ],
  rektus: [
    ['Línea media', 'Con el paciente en decúbito supino, coloque la sonda lineal transversalmente sobre la línea media del abdomen. [[K7 s. 1959]] La línea alba hiperecoica entre los dos músculos rectos es el punto de partida de la exploración. [[K7 s. 1959]]'],
    ['Exploración lateral', 'Al desplazar la sonda hacia el lateral, el recto aparece fusiforme e hipoecoico en el corte transversal. [[K7 s. 1959]] Las fascias brillantes visibles en las caras superficial y profunda del músculo forman la vaina del recto. [[K7 s. 1959]]'],
    ['Entrada', 'La aguja entra por el borde lateral de la sonda, con un ángulo poco pronunciado respecto a ella. [[K7 s. 1959]] Este ángulo reduce el riesgo de que la punta se hunda demasiado si el paciente se mueve de forma brusca. [[K7 s. 1959]]'],
    ['Hidrodisección', 'La aguja atraviesa el músculo recto y llega a su cara profunda. [[K7 s. 1959]] Allí, la inyección de 20 mL de anestésico local separa la vaina del recto de la fascia transversalis subyacente. [[K7 s. 1959–1960]]'],
  ],
  ql: [
    ['Lateral · QL1', 'Con el paciente en decúbito supino o lateral, se coloca una sonda lineal o curvilínea grande transversalmente en la línea axilar media. [[K7 s. 1962]] La aguja entra por la región anterolateral de la sonda y perfora la aponeurosis posterior del transverso del abdomen. [[K7 s. 1962]] Se administran 20–30 mL de anestésico local en profundidad respecto a esta aponeurosis, sobre la cara lateral del QL. [[K7 s. 1961–1962]]'],
    ['Posterior · QL2', 'Con el paciente en decúbito lateral, la sonda lineal o curvilínea se mantiene transversal en la línea axilar media. [[K7 s. 1962]] Al desplazar la sonda hacia atrás se localiza el límite entre el QL y el grupo muscular erector de la columna situado sobre él. [[K7 s. 1962]] Se hace avanzar la aguja en el plano desde el borde lateral de la sonda hasta ese límite y el plano fascial se abre con 20–30 mL de anestésico local. [[K7 s. 1962]]'],
    ['Anterior · transmuscular', 'El paciente se coloca en decúbito lateral o prono. [[K7 s. 1962]] Desplazando una sonda curvilínea grande hacia atrás desde la línea axilar media se reconocen el QL, el erector de la columna y el psoas. [[K7 s. 1962]] La aguja entra por la región posteromedial de la sonda y atraviesa primero el erector de la columna y después el vientre muscular del QL. [[K7 s. 1962]] Los 20–30 mL de anestésico local administrados deben difundir entre la cara anterior del QL y el psoas. [[K7 s. 1962]]'],
  ],
};

const KL23H_RESIM = {
  tap_resim: {
    ad: 'Pared abdominal lateral', dosya: 'tap', boy: 683,
    giris: 'De superficial a profundo, localice los tres músculos y la difusión del anestésico local entre los dos músculos profundos. [[K7 s. 1956]]',
    noktalar: [
      {x: 657, y: 222, ad: 'Oblicuo externo', metin: 'Al iniciar la exploración desde la superficie, la primera referencia muscular es la capa del oblicuo externo. [[K7 s. 1956]]'},
      {x: 645, y: 410, ad: 'Oblicuo interno', metin: 'Si sigue el músculo oblicuo interno, situado en el centro, hasta su borde profundo, llegará al límite superficial del plano diana. [[K7 s. 1956]]'},
      {x: 613, y: 570, ad: 'Transverso del abdomen', metin: 'La fascia superficial del músculo más profundo delimita por debajo el plano que se abrirá con el anestésico local. [[K7 s. 1956]]'},
      {x: 472, y: 520, ad: 'Difusión en el TAP', metin: 'La punta de la aguja se sitúa entre las hojas fasciales de los dos músculos y el líquido las separa entre sí. [[K7 s. 1956]]'},
    ],
  },
  rektus_resim: {
    ad: 'Corte transv. desde la línea media', dosya: 'rektus', boy: 342,
    giris: 'Tras localizar la línea media, elija la vaina que rodea el músculo recto y el nivel de inyección mostrado en un lado. [[K7 s. 1958–1960]]',
    noktalar: [
      {x: 507, y: 215, ad: 'Línea alba', metin: 'La línea alba, que separa ambos rectos en la línea media, se identifica en la ecografía como una referencia brillante. [[K7 s. 1959]]'},
      {x: 304, y: 219, ad: 'Recto del abdomen', metin: 'La parte central del músculo es ancha y los extremos son finos; el tejido muscular es hipoecoico respecto a la fascia que lo rodea. [[K7 s. 1959]]'},
      {x: 294, y: 164, ad: 'Vaina superficial', metin: 'La fascia que limita el recto por la superficie forma, junto con la fascia de la cara profunda, la vaina del músculo. [[K7 s. 1959]]'},
      {x: 875, y: 145, ad: 'Aguja de entrada lateral', metin: 'Siga el cuerpo de la aguja, que se extiende hacia el lateral, hasta su punta. [[K7 s. 1959]] El ángulo de entrada poco pronunciado reduce la posibilidad de que la aguja avance demasiado si el paciente se mueve de forma brusca. [[K7 s. 1959]]'},
      {x: 708, y: 265, ad: 'Difusión en cara profunda', metin: 'Una vez que la aguja atraviesa el músculo, el líquido administrado se extiende entre la vaina del recto y la fascia transversalis subyacente. [[K7 s. 1959–1960]]'},
    ],
  },
  ql_resim: {
    ad: 'Corte transversal lumbar · anterior arriba', dosya: 'ql', boy: 683,
    giris: 'Identifique el QL y sus músculos vecinos, el psoas y el erector de la columna. Compare las caras del QL a las que se dirige cada abordaje. [[K7 s. 1960–1962]]',
    noktalar: [
      {x: 380, y: 177, ad: 'Psoas', metin: 'El psoas es vecino de la cara anterior del QL; en el abordaje transmuscular el anestésico local se deposita entre estos dos músculos. [[K7 s. 1962]]'},
      {x: 628, y: 282, ad: 'Cuadrado lumbar', metin: 'Las caras lateral, posterior y anterior del músculo QL definen tres dianas de inyección distintas. [[K7 s. 1960]]'},
      {x: 565, y: 471, ad: 'Erector de la columna', metin: 'En el bloqueo posterior se abre la fascia entre el erector de la columna y el QL; en la diana anterior la aguja atraviesa el erector de la columna. [[K7 s. 1962]]'},
      {x: 386, y: 346, ad: 'Apófisis transversa', metin: 'En el corte, el psoas, el QL y el erector de la columna se disponen alrededor de la apófisis transversa; en el abordaje transmuscular la aguja atraviesa el erector de la columna y el QL y llega al límite del psoas. [[K7 s. 1962]]'},
      {x: 854, y: 299, ad: 'Diana lateral (QL1)', metin: 'En el abordaje tipo 1 la aguja perfora la aponeurosis posterior del transverso del abdomen; se depositan 20–30 mL de anestésico local sobre la cara lateral del QL. [[K7 s. 1962]]'},
      {x: 571, y: 342, ad: 'Diana posterior (QL2)', metin: 'El fármaco administrado mediante el abordaje tipo 2 abre el plano fascial posterior entre el QL y el erector de la columna. [[K7 s. 1962]]'},
      {x: 499, y: 285, ad: 'Diana anterior', metin: 'En el abordaje transmuscular, la aguja atraviesa el vientre muscular del QL y alcanza el plano anterior entre el psoas y el QL. [[K7 s. 1962]]'},
    ],
  },
  tap_poz_res: {
    ad: 'Colocación de la sonda y la aguja en la pared abdominal lateral', dosya: 'tap-poz', boy: 687,
    giris: 'Entre el reborde costal y la cresta ilíaca, examine la posición de la sonda y de la aguja introducida en el plano ecográfico. [[K7 s. 1956–1957]]',
    noktalar: [
      {x: 315, y: 240, ad: 'Reborde costal', metin: 'El reborde costal es una referencia orientativa que señala aproximadamente el límite superior de la sonda; el libro no identifica esta referencia por su nombre. El paciente se coloca preferentemente en decúbito lateral y, si la movilidad está limitada, en decúbito supino. [[K7 s. 1956]]'},
      {x: 585, y: 275, ad: 'Cresta ilíaca', metin: 'La sonda se mantiene paralela al ligamento inguinal; las tres capas musculares se reconocen justo por encima de la EIAS. [[K7 s. 1956]]'},
      {x: 556, y: 175, ad: 'Sonda ecográfica lineal', metin: 'En pacientes muy obesos se utiliza una sonda curvilínea en lugar de la lineal; los músculos son hipoecoicos y los límites fasciales hiperecoicos. [[K7 s. 1956]]'},
      {x: 632, y: 185, ad: 'Aguja en el plano', metin: 'Se introduce la aguja en el plano por el borde lateral (posterior) de la sonda y se hace avanzar hasta la fascia entre el oblicuo interno y el transverso del abdomen. [[K7 s. 1956]]'},
    ],
  },
};

const KL23H_NAV = [['tap','TAP'], ['rektus','Vaina del recto'], ['ql','Cuadrado lumbar'], ['p1','Part I'], ['p2','Part II'], ['ozet','Resumen']];
function kl23hListe(adimlar) {
  return `<ol class="kl23h-liste">${adimlar.map(([ad, metin]) => `<li><strong>${ad}.</strong> ${metin}</li>`).join('')}</ol>`;
}
function kl23hSekil(id, baslik, adimlar = []) {
  const resim = KL23H_RESIM[id];
  const satirlar = resim ? resim.noktalar.map(n => [n.ad, n.metin]) : adimlar;
  return `<div class="viz kl23h-sekil"><div class="viz-head"><h3>${baslik}</h3></div><div data-viz="kl23h_${id}">${resim ? resim.giris : ''}${satirlar.map(([ad, metin]) => `<p><strong>${ad}.</strong> ${metin}</p>`).join('')}</div><p class="viz-cap" aria-live="polite"></p></div>`;
}

SAYFALAR['dersler/klinik/23h'] = {
  grup: 'dersler', eyebrow: 'Clínica · Capítulo 23 · Lección 23h',
  baslik: 'Bloqueos de la pared abdominal (TAP, vaina del recto y cuadrado lumbar)',
  lede: 'Se describen bloqueos distintos para el abdomen inferior, la línea media y la región lumbar; los planos fasciales que limitan los músculos determinan la diana de la inyección. [[K7 s. 1955–1956]] [[K7 s. 1958–1960]] [[K7 s. 1962]]',
  html: `
<nav class="wrap ders-nav">${KL23H_NAV.map(([id,ad]) => `<button data-scroll="kl23h-${id}">${ad}</button>`).join('')}</nav>
<section class="wrap blk ders-sec" id="kl23h-tap">
<h2>Bloqueo TAP · pared del abdomen inferior</h2>
<p class="intro">Los nervios subcostal (T12), ilioinguinal (L1) e iliohipogástrico (L1) discurren juntos, en parte de su trayecto, entre el oblicuo interno y el transverso del abdomen. [[K7 s. 1956]]</p>
${kl23hSekil('tap_resim','Identifique las capas')}
<p>En la ecografía, de superficial a profundo se distinguen el oblicuo externo, el oblicuo interno y el transverso del abdomen. [[K7 s. 1956]] El tejido muscular es estriado e hipoecoico, y la fascia en el límite de cada músculo es hiperecoica. [[K7 s. 1956]] El anestésico local depositado entre las fascias de los dos músculos profundos llena el plano por el que pasan los nervios. [[K7 s. 1956]]</p>
${kl23hListe(KL23H_ADIM.tap)}
${kl23hSekil('tap_adim','Aguja en el plano y difusión elíptica')}
${kl23hSekil('tap_poz_res','Posición del paciente y colocación de la sonda y la aguja en la pared abdominal lateral')}
<ul class="kl23h-liste">
<li><strong>Territorio de acción.</strong> El bloqueo proporciona anestesia en la pared abdominal situada por debajo del ombligo y del mismo lado que la intervención. [[K7 s. 1956]]</li>
<li><strong>Uso.</strong> Sus principales indicaciones son la anestesia quirúrgica en intervenciones superficiales menores de la pared abdominal inferior y la analgesia tras intervenciones por debajo del ombligo. [[K7 s. 1955]]</li>
<li><strong>Hernia inguinal.</strong> Cuando se tracciona el peritoneo durante la reparación, puede necesitarse anestesia adicional intravenosa o local. [[K7 s. 1955]]</li>
<li><strong>Seguridad.</strong> Puede puncionarse el peritoneo, lo que puede acompañarse de perforación intestinal. [[K7 s. 1955–1956]] Para reducir este riesgo se recomienda encarecidamente el uso de ecografía. [[K7 s. 1956]]</li></ul>
<p><a href="#/dersler/anatomi/07c">Estudie las capas de la pared abdominal en la lección de anatomía →</a></p>
</section>
<section class="wrap blk ders-sec" id="kl23h-rektus">
<h2>Bloqueo de la vaina del recto · línea media</h2>
<p class="intro">Este bloqueo de campo de la pared abdominal guiado por ecografía se dirige a las ramas cutáneas anteriores de los nervios intercostales 7.º–12.º en el punto en que atraviesan el recto del abdomen. [[K7 s. 1958]]</p>
${kl23hSekil('rektus_resim','De la línea alba a la cara profunda del recto')}
<p>Cuando se deposita el anestésico local en profundidad respecto a ambos rectos, se forma en la línea media una zona de bloqueo elíptica. [[K7 s. 1958]] El límite superior de la zona es el apéndice xifoides y el inferior, la sínfisis del pubis. [[K7 s. 1958]]</p>
${kl23hListe(KL23H_ADIM.rektus)}
${kl23hSekil('rektus_adim','Ángulo de entrada poco pronunciado e hidrodisección')}
<ul class="kl23h-liste"><li><strong>Técnica de inyección única.</strong> Proporciona anestesia quirúrgica en intervenciones superficiales de la línea media, como la reparación de la hernia umbilical. [[K7 s. 1958]] Las estructuras viscerales quedan fuera del territorio analgésico. [[K7 s. 1958]]</li>
<li><strong>Bloqueo continuo bilateral.</strong> Es una opción menos invasiva que la infusión epidural torácica para la analgesia de la incisión tras una laparotomía media. [[K7 s. 1958]]</li></ul>
</section>
<section class="wrap blk ders-sec" id="kl23h-ql">
<h2>Cuadrado lumbar · tres caras, tres abordajes</h2>
<p class="intro">Para conseguir anestesia en las regiones torácica inferior y lumbar, el anestésico local se dirige a distintas caras del músculo cuadrado lumbar (QL). [[K7 s. 1960]]</p>
${kl23hSekil('ql_resim','Tres músculos vecinos en corte transversal')}
<p>La diana del tipo 1 es la cara lateral, la del tipo 2 es la cara posterior y la del abordaje transmuscular es la cara anterior del QL, que mira hacia el psoas. [[K7 s. 1960]]</p>
${kl23hSekil('ql_sec','Elija el abordaje y siga la trayectoria de la aguja',KL23H_ADIM.ql)}
<h3>¿Qué muestran los datos clínicos?</h3>
<p>Cuando se escribió el libro, estos bloqueos se habían descrito hacía poco y había pocos datos clínicos que compararan directamente los tres abordajes. [[K7 s. 1960]] La gran mayoría de las publicaciones eran series de casos o estudios en cadáveres. [[K7 s. 1960]]</p>
<p>En estudios clínicos se había demostrado un beneficio tras la cesárea y la cirugía ginecológica laparoscópica. [[K7 s. 1960]] A partir de los hallazgos en cadáveres, se habían propuesto mecanismos de acción distintos para cada abordaje. [[K7 s. 1960]]</p>
</section>
<section class="wrap blk ders-sec" id="kl23h-p1"><h2>Part I · Verdadero–falso múltiple</h2><p>Evalúe cada enunciado por separado.</p>
<div data-viz="mtf" data-q="kl23h-1"></div><div data-viz="mtf" data-q="kl23h-2"></div><div data-viz="mtf" data-q="kl23h-3"></div></section>
<section class="wrap blk ders-sec" id="kl23h-p2"><h2>Part II · SOE 3 · Anestesia clínica</h2>
<div class="card soe-soru"><h3>Reparación de hernia umbilical</h3><p>Considere la reparación de una hernia umbilical como ejemplo de cirugía superficial de la línea media. [[K7 s. 1958]] ¿Qué bloqueo elegiría? ¿Cómo describiría al cirujano el territorio de anestesia?</p></div>
<h3>Esquema de respuesta</h3><ol class="iskelet">
<li>Elijo el bloqueo de la vaina del recto, que se dirige a las ramas cutáneas anteriores en profundidad respecto a ambos rectos. [[K7 s. 1958]]</li>
<li>Con el paciente en decúbito supino, coloco la sonda lineal transversalmente, localizo la línea alba y exploro hacia el lateral. [[K7 s. 1959]]</li>
<li>Para evitar una entrada demasiado profunda ante un movimiento brusco, avanzo desde el borde lateral de la sonda con un ángulo poco pronunciado. [[K7 s. 1959]]</li>
<li>Con 20 mL en la cara profunda del recto, observo cómo la vaina se separa de la fascia transversalis. [[K7 s. 1959–1960]]</li>
<li>Espero anestesia para la cirugía superficial de la línea media, pero no analgesia visceral. [[K7 s. 1958]]</li></ol>
<p class="note"><strong>Dibuje/Explique.</strong> Dibuje en un corte transversal la línea alba y los dos rectos. [[K7 s. 1959]] Muestre la diana en profundidad respecto a ambos músculos y la distribución en la línea media desde el xifoides hasta la sínfisis. [[K7 s. 1958]]</p>
<h3>Posibles preguntas adicionales</h3><ul><li>¿Cuándo puede necesitarse anestesia adicional al bloqueo TAP en la reparación de una hernia inguinal?</li><li>¿Cómo puede mantenerse el bloqueo tras una laparotomía media?</li><li>¿En qué abordaje del QL atraviesa la aguja dos vientres musculares?</li></ul></section>
<section class="wrap blk ders-sec" id="kl23h-ozet"><h2>Resumen</h2><ul class="ozet">
<li>El bloqueo TAP cubre la pared abdominal del mismo lado por debajo del ombligo. [[K7 s. 1956]]</li>
<li>En el bloqueo TAP, con unos 30 mL se observa una separación elíptica entre el oblicuo interno y el transverso del abdomen. [[K7 s. 1956]]</li>
<li>El bloqueo bilateral de la vaina del recto cubre la línea media superficial y no proporciona analgesia visceral. [[K7 s. 1958]]</li>
<li>En la cara profunda del recto, 20 mL de anestésico local separan la vaina de la fascia transversalis. [[K7 s. 1959–1960]]</li>
<li>En el QL, con 20–30 mL, la diana es la cara lateral, la vecindad del erector de la columna o la vecindad del psoas. [[K7 s. 1961–1962]]</li></ul>
<div data-viz="tamam" data-modul="klinik" data-bolum="23h"></div>
<nav class="ders-gec"><a href="#/dersler/klinik/23g">← Bloqueos del plexo cervical y de la pared torácica (intercostal, paravertebral, ESP, PECS, SAP)</a><a href="#/dersler/klinik/24a">Siguiente: evolución de ERAS y optimización preoperatoria →</a></nav></section>`,
};
