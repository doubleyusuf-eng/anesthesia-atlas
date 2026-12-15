VERI.sorular = VERI.sorular || {};
(function () {
  'use strict';

  const K8 = (s) => `[[K8 C2 s. ${s}]]`;
  const sekil = (id, baslik, alt = '') =>
    `<div class="viz"><div class="viz-head"><h3>${baslik}</h3></div><div data-viz="kl36d_${id}"></div><p class="viz-cap" aria-live="polite"></p>${alt ? `<p class="viz-foot">${alt}</p>` : ''}</div>`;
  const tablo = (baslik, bas, satir) =>
    `<div class="tbl-wrap"><table class="tbl"><caption>${baslik}</caption><thead><tr>${bas.map((b) => `<th scope="col">${b}</th>`).join('')}</tr></thead><tbody>${satir.map((r) => `<tr>${r.map((h, i) => (i ? `<td>${h}</td>` : `<th scope="row">${h}</th>`)).join('')}</tr>`).join('')}</tbody></table></div>`;

  const NAV = [
    ['plevra', 'Pleura en el cuello'],
    ['secim', 'Elección del abordaje en el miembro superior'],
    ['boyun', 'Interescalénico y paraescalénico'],
    ['supra', 'Supraclavicular'],
    ['infra', 'Infraclavicular'],
    ['aksiller', 'Axilar'],
    ['distal', 'Codo, antebrazo, muñeca'],
    ['doz', 'Dosis y volumen'],
    ['psoas', 'Compartimento del psoas'],
    ['fasya', 'Femoral y fascia ilíaca'],
    ['uyluk', 'Safeno, cutáneo lateral, obturador'],
    ['siyatik', 'Ciático proximal'],
    ['popliteal', 'Ciático poplíteo'],
    ['parmak', 'Dedo de la mano y del pie'],
    ['p1', 'Part I'],
    ['p2', 'Part II'],
    ['ozet', 'Resumen']
  ];

  SAYFALAR['dersler/klinik/36d'] = {
    grup: 'dersler',
    eyebrow: 'Anestesia clínica · Capítulo 36 · Lección 36d · Suplemento de Miller',
    baslik: 'Bloqueos nerviosos periféricos pediátricos del miembro superior (plexo braquial, terminales) y del miembro inferior',
    lede: `En el niño, el sitio quirúrgico determina la elección del bloqueo. ${K8(830)} En el lactante, al trabajar alrededor de la clavícula, es especialmente importante vigilar con ecografía la pleura que se extiende hacia el cuello y la punta de la aguja. ${K8(830)}`,
    html: `
<nav class="wrap ders-nav" aria-label="En esta lección">${NAV.map(([id, ad], i) => `<button type="button" data-scroll="kl36d-${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="kl36d-plevra">
  <h2>En el lactante, el vértice pulmonar puede interponerse en la trayectoria de la aguja</h2>
  <p class="intro">La diferencia más importante entre el lactante y el adulto es esta: el vértice del pulmón y la pleura apical sobresalen hacia el cuello por encima del plano formado por la clavícula y la primera costilla. ${K8(830)}</p>
  ${sekil('plevra', '¿Cuánto se acerca la aguja a la pleura alrededor de la clavícula?', `Esquemático; las distancias no están a escala. ${K8(830)}`)}
  <p>Los vasos subclavios y la parte inferior del plexo son vecinos de la pleura apical. ${K8(830)} Por eso, en cualquier abordaje periclavicular alrededor de los vasos puede puncionarse la pleura. ${K8(830)} La ecografía muestra la pleura parietal y los vasos subclavios y axilares; la seguridad depende de ver la punta de la aguja <b>durante todo el procedimiento</b>. ${K8(830)}</p>
  <p>El plexo nace de las ramas ventrales de C5–T1 y emerge entre los músculos escalenos anterior y medio. ${K8('830–831')} Los tres troncos (superior, medio e inferior) dan lugar a divisiones anteriores y posteriores entre la clavícula y la primera costilla; estas forman los cordones lateral, medial y posterior alrededor de la arteria axilar. ${K8('830–831')} Anatomía detallada: <a href="#/dersler/anatomi/04b">anatomía 04b</a> y <a href="#/dersler/anatomi/04c">04c</a>.</p>
  <ul>
    <li><b>Debate sobre la vaina:</b> la evidencia embriológica y anatómica de la vaina perineurovascular es sólida, aunque el concepto se cuestiona. ${K8(830)} Un estudio radiológico midió el volumen del túnel axilar en el adulto: 5,1–9,5 mL. ${K8(830)}</li>
    <li><b>Estimulador + ecografía:</b> el uso conjunto confirma la posición del nervio y ayuda a evitar la inyección intraneural. ${K8(830)} Los umbrales de corriente están en la <a href="#/dersler/klinik/36b">lección 36b</a>.</li>
  </ul>
</section>

<section class="wrap blk ders-sec" id="kl36d-secim">
  <h2>¿Dónde está la lesión y por dónde se accede al plexo?</h2>
  <p class="intro">Como las fibras se redistribuyen en cada nivel, el mismo fármaco administrado en lugares distintos anestesia territorios distintos. ${K8(830)} El sitio de la cirugía determina el nivel. ${K8(830)}</p>
  ${sekil('duzey', 'Cambie el nivel de inyección: ¿qué nervio puede quedar sin bloquear?', `Plexo esquemático. ${K8('831–835')} Los puntos móviles muestran trayectos nerviosos de ejemplo; las ramas intermitentes señalan el bloqueo que puede quedar incompleto. ${K8('831–835')}`)}
  ${tablo(`Abordajes en el miembro superior ${K8('830–833')}`, ['Abordaje', 'Mejor lugar', 'Valor en el niño'], [
    ['Interescalénico', 'Hombro', `Poco frecuente: hay pocas cirugías aisladas de hombro y los efectos adversos son graves ${K8(832)}`],
    ['Paraescalénico', 'Espacio interescalénico', `Éxito muy alto, morbilidad casi nula; el bloqueo cubital puede quedar incompleto ${K8('832–833')}`],
    ['Supraclavicular', 'Brazo proximal, incluidos hombro y codo', `Con ecografía parece el bloqueo del miembro superior más habitual en el niño; en el lactante, mucha cautela ${K8('830–831')}`],
    ['Infraclavicular paracoracoideo', 'Todo el miembro superior', `Colocar el catéter, fijarlo y evitar que se salga accidentalmente es más fácil que por la vía axilar ${K8(831)}`],
    ['Axilar', 'Codo, antebrazo, mano', `Fácil, con una alta tasa de éxito y pocas complicaciones; históricamente el bloqueo más frecuente ${K8(830)} ${K8(835)}`],
    ['Distal', 'Solo la mano o un dedo', `Completa un bloqueo proximal insuficiente ${K8(832)}`]
  ])}
  <p>Antes de la ecografía, los abordajes paraescalénico e interescalénico modificado se consideraban opciones seguras. ${K8(832)} La indicación es la cirugía urgente y electiva del brazo en el niño despierto o bajo anestesia. ${K8(830)} Es útil en cirugía ambulatoria y la satisfacción es alta. ${K8(830)} Roberts recomienda empezar con bloqueos sencillos: con ecografía, los bloqueos axilar y de antebrazo son adecuados para quien se inicia. ${K8(830)} Los abordajes interescalénico y periclavicular se reservan a manos entrenadas. ${K8(830)}</p>
</section>

<section class="wrap blk ders-sec" id="kl36d-boyun">
  <h2>Dos accesos en el cuello: interescalénico y paraescalénico</h2>
  <p class="intro">Los abordajes cervicales no son habituales en el niño por el riesgo de neumotórax, de inyección en la arteria vertebral y de inyección intratecal. ${K8(832)} La técnica del adulto está en la <a href="#/dersler/klinik/23b">lección 23b</a>.</p>
  ${sekil('boyun', 'Referencias: cuello y región infraclavicular', `Los puntos de entrada son proyecciones esquemáticas. ${K8('832–834')}`)}
  <div class="cols">
    <div class="card">
      <h3>Interescalénico</h3>
      <ul>
        <li><b>Posición:</b> decúbito supino, brazos a los lados del tronco, cabeza ligeramente hacia el lado contrario. ${K8(832)}</li>
        <li><b>Referencias:</b> cartílago cricoides, apófisis transversa de C6 (tubérculo de Chassaignac) y surco interescalénico. ${K8(832)}</li>
        <li><b>Punto de entrada:</b> justo detrás del borde lateral del esternocleidomastoideo, en la proyección cutánea del tubérculo. ${K8(832)}</li>
        <li><b>Dirección clásica (Winnie):</b> 80° respecto a la piel (no perpendicular), hacia el punto medio de la clavícula, dorsal y ligeramente caudal. ${K8(832)}</li>
        <li><b>Modificada (Borgeat):</b> misma entrada, con la aguja dirigida hacia el punto medio de la clavícula y <b>lateralmente</b>. ${K8(832)}</li>
        <li><b>Objetivo:</b> el tronco, no la raíz. ${K8(832)}</li>
      </ul>
    </div>
    <div class="card">
      <h3>Paraescalénico (Dalens)</h3>
      <ul>
        <li><b>Finalidad:</b> acceder al espacio interescalénico lejos de la pleura apical y de los grandes vasos del cuello. ${K8(832)}</li>
        <li><b>Línea:</b> una el punto medio del borde superior de la clavícula con la proyección cutánea de la apófisis de C6. ${K8(832)} C6 se palpa a la altura del cricoides, justo detrás del esternocleidomastoideo. ${K8(832)}</li>
        <li><b>Entrada:</b> el punto donde se unen el tercio inferior y los dos tercios superiores de esta línea. ${K8(832)}</li>
        <li><b>El bloqueo puede ser incompleto en:</b> el nervio cubital o la raíz medial del nervio mediano. ${K8(833)}</li>
      </ul>
    </div>
  </div>
  ${sekil('segirme', '¿Qué músculo se contrae? ¿Dónde está la aguja?', `Corte esquemático del cuello. ${K8(832)}`)}
  <p><b>Ecografía:</b> la sonda se coloca en un plano transversal oblicuo a la altura del cricoides. ${K8(832)} Las raíces C5–C7 y los troncos son estructuras hipoecoicas redondas u ovaladas, profundas al esternocleidomastoideo, entre los escalenos anterior y medio. ${K8(832)} La vena yugular interna y la carótida son mediales. ${K8(832)} Cuando se combinan ecografía y estimulación nerviosa, la aguja avanza en el plano de la imagen de lateral (posterior) a medial (anterior); una colocación precisa puede reducir la dosis. ${K8(832)}</p>
  <p><b>¿Por qué se usa poco?</b> Bloqueo del nervio frénico homolateral, lesión de la arteria y la vena vertebrales, y entrada accidental en el espacio epidural cervical o intratecal. ${K8(832)}</p>
</section>

<section class="wrap blk ders-sec" id="kl36d-supra">
  <h2>Supraclavicular: donde los troncos están más juntos</h2>
  <p class="intro">Por debajo del espacio interescalénico, los troncos se agrupan alrededor de la arteria subclavia. ${K8(833)} Es el punto más compacto del plexo, pero el riesgo de neumotórax es mayor que en los demás bloqueos del plexo braquial. ${K8(833)}</p>
  ${sekil('supra', 'Avance la aguja: ¿ángulo o pleura?', `Corte ecográfico esquemático, lateral a la izquierda. ${K8('833–834')} La escala de avance no muestra la profundidad real. ${K8('833–834')}`)}
  <ol>
    <li>Coloque la sonda lineal de alta frecuencia paralela a la clavícula, en coronal oblicuo; explore los grandes vasos desde lateral. ${K8('833–834')}</li>
    <li>Localice la arteria subclavia (hipoecoica, pulsátil) y la primera costilla (hiperecoica, curva). ${K8(833)}</li>
    <li>El plexo aparece lateral, posterior y superior a la arteria, justo sobre la costilla, como nódulos hipoecoicos «en racimo de uvas». ${K8('833–834')}</li>
    <li>Busque con Doppler color las arterias supraescapular y escapular dorsal. ${K8(833)}</li>
    <li>Avance la punta de la aguja en el plano de la imagen, de lateral a medial, por debajo del plexo, hasta el ángulo costoarterial. ${K8('833–834')} Compruebe que el fármaco llega al ángulo. ${K8('833–834')}</li>
    <li><b>0,2 mL/kg</b> bastan para una analgesia adecuada. ${K8(834)} Como la pleura está cerca, no avance la aguja medialmente al ángulo. ${K8(834)}</li>
  </ol>
  <h3>Tres signos de la mano antes del bloqueo</h3>
  ${sekil('el', 'Pulgar arriba, «O», tijera', `Fuente: ${K8(833)}`)}
  <p>Esta breve exploración ayuda a identificar al niño con una lesión nerviosa previa, que podría no ser candidato al bloqueo. ${K8(833)} Hay menos publicaciones sobre la ecografía supraclavicular en el niño que en el adulto; en manos expertas sigue siendo uno de los bloqueos más fiables y eficaces del plexo. ${K8('833–834')}</p>
</section>

<section class="wrap blk ders-sec" id="kl36d-infra">
  <h2>Infraclavicular: el ángulo de la aguja determina la seguridad</h2>
  <p class="intro">Con una entrada próxima a la clavícula se alcanzan las divisiones; con una entrada próxima a la coracoides, los cordones. ${K8(834)} Ambas vías se realizan en decúbito supino; el catéter se coloca fácilmente y se fija con seguridad. ${K8(834)}</p>
  ${sekil('infra', 'Corte proximal y paracoracoideo: ¿dónde están los cordones?', `Corte ecográfico esquemático, lateral a la izquierda. ${K8('834–835')}`)}
  ${tablo(`Cuatro abordajes según las referencias de superficie ${K8(834)}`, ['Abordaje', 'Entrada y dirección', 'Decisión'], [
    ['Medioclavicular vertical', 'Justo debajo del punto medio del borde inferior de la clavícula, perpendicular a la piel', '<b>Contraindicado en el niño:</b> la trayectoria amenaza la pleura apical y el pulmón, aunque se hayan publicado series sin complicaciones relevantes'],
    ['Medioclavicular anterolateral', '1 cm por debajo del punto medio de la clavícula; 30–45° dorsal, 30° lateral, hacia la axila y a la altura del surco deltopectoral. Se entra en la vaina 1,0–1,5 cm medial a la coracoides; brazo a un lado', 'Puede usarse con seguridad'],
    ['Paracoracoideo medial', 'Extremo caudal del surco deltopectoral, 1–2 cm caudal y medial a la coracoides según la edad; aguja perpendicular a la piel', 'El más popular; el de menor morbilidad con estimulador'],
    ['Paracoracoideo lateral', 'Brazo a un lado o en abducción de 110°, codo flexionado 90°', 'Técnicamente posible; sin ecografía no es seguro (pleura)']
  ])}
  <p>Con estimulador, en todos los abordajes se busca la contracción en el brazo, el antebrazo o la mano. ${K8(834)} En el abordaje paracoracoideo medial, llevar el brazo a 90° de abducción acerca el plexo a la piel y favorece la dispersión circunferencial. ${K8(834)} En el abordaje lateral, la posición también aleja la vaina de la pleura parietal y la relaja. ${K8(834)}</p>
  <div class="cols">
    <div class="card">
      <h3>Ecografía proximal</h3>
      <p>La sonda está justo debajo de la clavícula y paralela a ella. ${K8('834–835')} En la superficie solo se ve el pectoral mayor. ${K8('834–835')} De medial a lateral: vena, arteria, plexo. ${K8('834–835')}</p>
    </div>
    <div class="card">
      <h3>Ecografía paracoracoidea</h3>
      <p>La sonda está justo medial e inferior a la coracoides, en parasagital. ${K8(835)} El cordón lateral es el más fácil de ver. ${K8(835)} El cordón medial suele estar entre la arteria y la vena, y el cordón posterior, difícil de distinguir, está profundo a la arteria. ${K8(835)} La aguja avanza en el plano de la imagen, de lateral (superior) a medial (inferior); el fármaco debe extenderse <b>por detrás</b> de la arteria. ${K8(835)} La posición de los cordones varía mucho de una persona a otra. ${K8(835)}</p>
    </div>
  </div>
</section>

<section class="wrap blk ders-sec" id="kl36d-aksiller">
  <h2>Axilar: cuatro nervios, varias inyecciones</h2>
  <p class="intro">Es un bloqueo fácil y seguro para la cirugía de codo, antebrazo y mano. ${K8('835–836')} Con ecografía se rodea cada nervio por separado. ${K8('835–836')}</p>
  ${sekil('aksiller', 'Rodee los nervios uno a uno', `Corte esquemático en eje corto, lateral a la izquierda; la posición varía mucho de una persona a otra. ${K8(836)}`)}
  <div class="cols">
    <div class="card">
      <h3>Con ecografía</h3>
      <ul>
        <li>Se coloca una sonda lineal «en palo de hockey» o de huella pequeña en la parte más proximal de la axila, perpendicular al eje largo del brazo. ${K8('835–836')}</li>
        <li>La aguja avanza en el plano de la imagen, de superior a inferior. ${K8(835)} Las estructuras son superficiales; el Doppler muestra el vaso. ${K8(835)}</li>
        <li>Para reconocer el nervio, deslice la sonda desde la parte distal del brazo hacia la axila. ${K8(836)}</li>
        <li>Rodee los tres nervios principales; al salir, aborde el nervio musculocutáneo entre el coracobraquial y la cabeza corta del bíceps. ${K8(836)}</li>
      </ul>
    </div>
    <div class="card">
      <h3>Con estimulador: transcoracobraquial</h3>
      <ul>
        <li>Decúbito supino, brazo en supinación y a 90° de abducción. ${K8(835)}</li>
        <li>Entrada: donde el coracobraquial cruza el borde inferior del pectoral mayor. ${K8(835)} La aguja atraviesa el músculo hacia posterior, hasta el borde medial del húmero. ${K8(835)}</li>
        <li>Primero responde el nervio musculocutáneo. ${K8('835–836')} Al atravesar la vaina se contraen la mano y el antebrazo; el primero que se encuentra suele ser el mediano. ${K8('835–836')}</li>
        <li>Al retirar la aguja, 0,1 mL/kg cerca del nervio musculocutáneo, como máximo 5 mL. ${K8(836)}</li>
      </ul>
    </div>
  </div>
  <ul>
    <li><b>Una sola inyección</b> puede alcanzar los demás nervios del antebrazo y la mano. ${K8(835)} Pero el nervio musculocutáneo queda sin bloquear en el 50% de los casos. ${K8(835)} La vía transcoracobraquial sirve para esto. ${K8(835)} El resultado clínico de las demás variantes no es distinto. ${K8(835)}</li>
    <li><b>El abordaje atravesando la arteria no se realiza en el niño:</b> el vasoespasmo y la posible isquemia son más frecuentes que en el adulto. ${K8(835)}</li>
    <li><b>Dolor del torniquete</b> (nervio intercostobraquial): se añade una inyección subcutánea en la axila. ${K8(836)}</li>
    <li><b>Catéter:</b> puede colocarse, pero es difícil de fijar; para analgesia continua se prefiere la vía periclavicular o interescalénica. ${K8(836)}</li>
  </ul>
  <h3>El problema más frecuente es la punción arterial; lo más temido, la inyección intraneural</h3>
  <p>La punción arterial accidental provoca a veces una insuficiencia vascular transitoria o un hematoma compresivo. ${K8(836)} La inyección intraneural se considera la principal causa de lesión permanente y, bajo anestesia, suele pasar inadvertida. ${K8(836)}</p>
  <p>En el estudio de Bigeleisen y colaboradores se realizó a voluntarios una inyección intraneural axilar guiada por ecografía. ${K8(836)} Inmediatamente después y a los 6 meses no se observó pérdida motora ni sensitiva. ${K8(836)} El estudio es controvertido. ${K8(836)} La inyección intrafascicular (resistencia intensa, dolor insoportable) se considera aparte. ${K8(836)} Ver la punta de la aguja dentro del nervio y el aumento del diámetro nervioso con la inyección pueden inducir a error. ${K8(836)} Aun así, <b>se evita la inyección intraneural</b>. ${K8(836)}</p>
</section>

<section class="wrap blk ders-sec" id="kl36d-distal">
  <h2>Codo, antebrazo y muñeca: un solo nervio con poco fármaco</h2>
  <p class="intro">Estos bloqueos, difíciles con estimulador y con una alta tasa de fracaso en la inyección subcutánea a ciegas, durante mucho tiempo solo se utilizaron para complementar bloqueos insuficientes del plexo. La ecografía muestra con facilidad los nervios superficiales; el libro indica que con volúmenes pequeños, como <b>0,05 mL/kg</b> o <b>1–2 mL</b> en total, puede lograrse un bloqueo completo. ${K8('836–837')}</p>
  ${sekil('onkol', 'Elija el nervio y el nivel', `Cortes transversales esquemáticos. ${K8('837–838')}`)}
  <ul>
    <li><b>Mediano:</b> en la fosa antecubital, justo medial a la arteria braquial. ${K8(837)} En la mitad del antebrazo, superficial, medial a la arteria radial y al radio. ${K8(837)} En la muñeca, entre los tendones del palmar largo y del flexor radial del carpo. ${K8(837)}</li>
    <li><b>Cubital:</b> se bloquea unos centímetros por encima o por debajo del codo, <b>nunca en el túnel cubital</b>: entre el olécranon y el epicóndilo medial el nervio puede comprimirse. ${K8(837)} En la muñeca es un pequeño triángulo hiperecoico adyacente a la cara medial de la arteria cubital; sígalo en sentido proximal hasta donde se separa de la arteria. ${K8(837)}</li>
    <li><b>Radial:</b> pasa por detrás del húmero hacia la cara lateral del codo y se divide en una rama superficial y otra profunda. ${K8(837)} Se ve justo por encima del codo, en posición posterolateral al húmero, cerca del hueso y debajo del braquial. ${K8(837)}</li>
    <li><b>Trampa en la muñeca:</b> el tendón se parece al nervio. ${K8(837)} Como los nervios mediano y cubital pueden bloquearse en cualquier punto desde la muñeca hasta la axila, no hace falta insistir donde no se distingan. ${K8(837)}</li>
  </ul>
  <p>El detalle en el adulto está en la <a href="#/dersler/klinik/23c">lección 23c</a>.</p>
</section>

<section class="wrap blk ders-sec" id="kl36d-doz">
  <h2>El volumen depende del peso y del nivel</h2>
  <p class="intro">El estimulador no muestra si el fármaco rodea el nervio; los volúmenes recomendados se eligieron según la probabilidad de un bloqueo completo. ${K8(836)} En la ecografía se ve el anillo completo alrededor del nervio («donut») y el volumen disminuye de forma notable. ${K8(836)}</p>
  ${sekil('doz', 'Elija el peso del niño: ¿cuántos mL?', `Es el cálculo peso × mL/kg; compruebe aparte el límite máximo en mg. ${K8(836)} ${K8(840)}`)}
  ${tablo(`Volúmenes habituales ${K8('834–842')}`, ['Sitio', 'Bolo', 'Continua'], [
    ['Plexo braquial por encima y por debajo de la clavícula', `0,3–0,5 mL/kg ${K8(836)}`, `0,1–0,2 mL/kg/h ${K8(836)}`],
    ['Supraclavicular, con ecografía', `Bastan 0,2 mL/kg ${K8(834)}`, '–'],
    ['Un solo nervio en el codo', `0,1–0,2 mL/kg ${K8(836)}`, '–'],
    ['Un solo nervio en la muñeca', `0,05–0,1 mL/kg ${K8(836)}`, '–'],
    ['Femoral y fascia ilíaca', `0,2–0,5 mL/kg ${K8(840)}`, `0,1–0,2 mL/kg/h ${K8(840)}`],
    ['Safeno + vasto medial', `0,1–0,2 mL/kg ${K8(841)}`, '–'],
    ['Obturador', `Hasta 0,1 mL/kg por rama, máximo 5 mL en total ${K8(842)}`, '–']
  ])}
  <p><b>Solución para el miembro superior:</b> ropivacaína al 0,1% (neonato) – 0,2% o levobupivacaína al 0,125% (neonato) – 0,25%. ${K8(836)} Los límites máximos en miligramos están en la <a href="#/dersler/klinik/36b">lección 36b</a>.</p>
</section>

<section class="wrap blk ders-sec" id="kl36d-psoas">
  <h2>Bloqueo del compartimento del psoas y cirugía de cadera</h2>
  <p class="intro">En la cirugía de cadera y fémur, el bloqueo del compartimento del psoas se dirige a los nervios femoral, cutáneo femoral lateral y obturador. ${K8(839)}</p>
  ${sekil('psoas', 'Compare los tres puntos de entrada', `Esquemático; vista posterior de la región lumbar del niño en decúbito lateral. ${K8(838)}`)}
  <p>El plexo se forma a partir de las ramas anteriores de L1–L4, con una contribución variable de T12 y L5. ${K8(837)} Por delante está el psoas mayor y por detrás, el cuadrado lumbar. ${K8(837)} De aquí salen los nervios femoral, cutáneo lateral, genitofemoral y obturador. ${K8(837)} Anatomía: <a href="#/dersler/anatomi/04d">04d</a>; adulto: <a href="#/dersler/klinik/23d">23d</a>.</p>
  <ol>
    <li><b>Posición:</b> decúbito lateral, con el lado quirúrgico arriba. <b>Referencias:</b> crestas ilíacas, espina ilíaca posterosuperior (EIPS) homolateral, apófisis espinosa de L5. ${K8(838)}</li>
    <li><b>Chayen modificado:</b> punto medio de la línea EIPS–L5. ${K8(838)}</li>
    <li><b>Sobre la línea de Tuffier (Dadure):</b> tres cuartos de la distancia entre la apófisis espinosa de L4 y la línea paralela a la columna que pasa por la EIPS. ${K8(838)}</li>
    <li><b>Sobre la línea L4–EIPS (Schuepfer):</b> unión de los dos tercios mediales con el tercio lateral. ${K8(838)}</li>
    <li>En todos los puntos la aguja entra perpendicular a la piel y avanza hasta que se contrae el cuádriceps homolateral. ${K8(838)}</li>
  </ol>
  <div class="cols">
    <div class="card">
      <h3>Ventaja</h3>
      <ul>
        <li>Cirugía de cadera y de la diáfisis femoral, osteotomías; muy buena analgesia durante las primeras 48 h. ${K8(839)}</li>
        <li>El bloqueo continuo del psoas dio una analgesia equivalente a la de la epidural continua, con muchos menos efectos adversos y una dosis baja de ropivacaína. ${K8(839)}</li>
      </ul>
    </div>
    <div class="card">
      <h3>Coste</h3>
      <ul>
        <li>Parada cardiaca por inyección intravascular, hematoma del psoas, anestesia epidural; inyección retroperitoneal si la aguja se introduce demasiado. ${K8(838)}</li>
        <li>Solo lo realiza un especialista entrenado, que estima la profundidad de antemano. ${K8('838–839')} En la ecografía, la profundidad se relaciona más con el <b>peso</b> que con la edad. ${K8(839)}</li>
      </ul>
    </div>
  </div>
</section>

<section class="wrap blk ders-sec" id="kl36d-fasya">
  <h2>¿Al nervio femoral o bajo la fascia?</h2>
  <p class="intro">La fascia ilíaca recubre los músculos psoas e ilíaco. ${K8('838–839')} El bloqueo femoral tiene como diana un nervio, y el bloqueo de la fascia ilíaca, el espacio bajo esta fascia. ${K8('838–839')} La dispersión del fármaco a lo largo de la fascia depende del volumen. ${K8('838–839')} También pueden alcanzarse otras ramas del plexo. ${K8('838–839')}</p>
  ${sekil('fasya', 'Mismo volumen, dos dianas: ¿qué nervios se alcanzan?', `Corte esquemático de la ingle. ${K8('839–840')} Los colores muestran los territorios que podrían alcanzarse; no predicen el éxito del bloqueo con un volumen determinado. ${K8('839–840')}`)}
  <div class="cols">
    <div class="card">
      <h3>Femoral</h3>
      <ul>
        <li>Decúbito supino, pierna en ligera abducción. ${K8(839)}</li>
        <li>Entrada: por debajo del <b>ligamento</b> inguinal (no del pliegue), 0,5–1,0 cm lateral a la arteria femoral. ${K8(839)}</li>
        <li>Con estimulador, la aguja entra perpendicular. ${K8(839)} Para un catéter, la aguja se orienta 45° hacia el ombligo. ${K8(839)} Se busca la contracción del cuádriceps. ${K8(839)}</li>
        <li>La sonda está un poco por encima del ligamento inguinal y paralela a él. ${K8('839–840')} La aguja avanza en el plano de la imagen desde lateral hasta cerca del nervio femoral. ${K8('839–840')}</li>
        <li>Indicación: cirugía de la diáfisis femoral y de la rodilla. ${K8(839)}</li>
      </ul>
    </div>
    <div class="card">
      <h3>Fascia ilíaca</h3>
      <ul>
        <li>Decúbito supino; no se necesita estimulador ni movilizar el miembro. ${K8('839–840')} El riesgo de puncionar un vaso es bajo, por lo que es más fácil en la fractura de fémur. ${K8('839–840')}</li>
        <li>Los nervios femoral y cutáneo lateral se alcanzan casi siempre. ${K8(839)}</li>
        <li>El fármaco suele llegar a la rama superior del obturador que inerva la cadera. ${K8(839)}</li>
        <li>El territorio de las ramas superiores, como el genitofemoral, se anestesia en más del 70% de los procedimientos. ${K8(839)}</li>
      </ul>
    </div>
  </div>
  <p>El libro no refiere ningún estudio que compare directamente la eficacia de ambas vías en niños. ${K8('839–840')} Aun así, el libro considera que la fascia ilíaca es superior en la calidad del bloqueo de los nervios cutáneo lateral, obturador y genitofemoral, y que la vía perivascular es arriesgada por la punción vascular. ${K8(840)}</p>
  <ul>
    <li><b>Beneficio de la ecografía:</b> mayor éxito, mejor puntuación de dolor en la recuperación, menor volumen. ${K8(840)} En el estudio de Oberndorfer sobre bloqueos ciático y femoral, la duración media de la analgesia fue de 335 min sin ecografía y de 508 min con ecografía. ${K8(840)}</li>
    <li><b>Controlada por el paciente:</b> bolo de 0,1 mL/kg, como máximo 5 mL, como máximo 3 veces por hora. ${K8(840)}</li>
    <li><b>Coadyuvante:</b> para reducir la concentración plasmática del anestésico local, el libro recomienda añadir adrenalina si es posible. ${K8(840)} La clonidina, 1–2 µg/kg, prolonga la analgesia. ${K8(840)}</li>
    <li><b>Catéter:</b> con ecografía se coloca fácilmente tanto en la región femoral como en la fascia ilíaca. ${K8(840)} En la osteotomía pélvica, el bloqueo continuo de la fascia ilíaca produjo menos sedación que la morfina IV y el apetito se recuperó mejor. ${K8(840)}</li>
    <li><b>Seguridad:</b> Paut y colaboradores estudiaron a niños sometidos a cirugía mayor de fémur o de rodilla, o con fractura de fémur. ${K8(840)} Tras un bolo de bupivacaína al 0,25% con adrenalina, se administró una perfusión de bupivacaína al 0,1% durante 48 h. ${K8(840)} Según los investigadores, la concentración plasmática media se mantuvo dentro de límites seguros: 0,71 ± 0,4 µg/mL a las 24 h y 0,84 ± 0,4 µg/mL a las 48 h. ${K8(840)}</li>
  </ul>
  <div class="note plain"><b>Nota del Atlas.</b> El libro imprime estas dos concentraciones como «g/mL»; la unidad correcta es µg/mL. ${K8(840)}</div>
  <p>Referencias de superficie y técnica en el adulto: <a href="#/dersler/klinik/23d">23d</a>.</p>
</section>

<section class="wrap blk ders-sec" id="kl36d-uyluk">
  <h2>Tres nervios complementarios: safeno, cutáneo lateral, obturador</h2>
  <p class="intro">Estos nervios suelen cubrir lo que falta a otro bloqueo: el safeno completa el ciático, y el cutáneo femoral lateral, el bloqueo femoral. ${K8(841)}</p>
  ${sekil('uyluk', 'Desplace la sonda: ¿entre qué dos músculos está?', `Cortes transversales esquemáticos. ${K8('840–842')}`)}
  <h3>Nervio safeno (canal aductor)</h3>
  <ul>
    <li>Es solo sensitivo; no se localiza con estimulador. ${K8(841)} Se usa mucho en procedimientos en los que se quiere evitar el bloqueo motor. ${K8(841)}</li>
    <li><b>Ecografía:</b> sonda en el lado medial del tercio inferior del muslo, con la pierna en ligera rotación externa. ${K8('840–841')} El nervio está en el plano fascial entre el sartorio y el vasto medial, sobre la arteria femoral superficial. ${K8('840–841')} Explore bajo el sartorio con una sonda lineal de alta frecuencia. ${K8('840–841')} Avance la aguja en el plano de la imagen, aspire con frecuencia y observe que la solución rodea el nervio. ${K8('840–841')}</li>
    <li><b>Clásico (rodilla):</b> en decúbito supino. ${K8(841)} Inyección subcutánea a lo largo de una línea trazada a 45° desde la tuberosidad tibial hasta el borde anterior de la cabeza medial del gastrocnemio. ${K8(841)} Las complicaciones son casi nulas, pero la tasa de fracaso es alta. ${K8(841)}</li>
    <li><b>Bloqueo conjunto con el nervio del vasto medial:</b> en la parte superior del muslo, los dos nervios están contiguos. ${K8(841)} El nervio del vasto medial es mixto, por lo que puede estimularse. ${K8(841)} Identifique el ligamento inguinal. ${K8(841)} Justo por encima del borde superior del sartorio, 0,5 cm lateral a la arteria femoral, entre con una aguja aislada de bisel corto, en perpendicular. ${K8(841)} Cuando se contraiga el vasto medial, administre 0,1–0,2 mL/kg. ${K8(841)} Se anestesia la cara medial de la pierna y del pie. ${K8(841)}</li>
    <li>Al buscar los dos nervios con ecografía, explore bajo el sartorio. ${K8(841)} Identifique el músculo vasto medial y el plano entre este y el sartorio. ${K8(841)} Siga el nervio safeno junto a la arteria femoral superficial. ${K8(841)}</li>
    <li>En los métodos antiguos recogidos en el libro, el fracaso era del <b>30% o más</b>; la ecografía facilitó mucho la tarea. ${K8(841)}</li>
  </ul>
  <h3>Nervio cutáneo femoral lateral</h3>
  <ul>
    <li>El bloqueo aislado es infrecuente y se utiliza solo para analgesia: injerto de fascia lata, fijación del fémur, biopsia muscular. ${K8(841)}</li>
    <li>Palpe el surco entre el sartorio y el tensor de la fascia lata, justo por debajo de la espina ilíaca anterosuperior (EIAS), y coloque la sonda lineal de alta frecuencia. ${K8('841–842')} El sartorio aparece triangular. ${K8('841–842')} El nervio está en el compartimento de la fascia ilíaca de este surco; tras aspirar, se llena el espacio. ${K8('841–842')}</li>
    <li>Casi no tiene complicaciones. ${K8(841)} Un gran volumen puede extenderse al nervio femoral y producir un <b>bloqueo motor</b>. ${K8(842)} Se ha abandonado el método antiguo basado en la pérdida de resistencia y la sensación de «chasquido». ${K8(842)}</li>
  </ul>
  <h3>Nervio obturador</h3>
  <ul>
    <li>Decúbito supino; si es posible, con el muslo en ligera abducción y rotación externa. ${K8(842)} La referencia es el surco entre el tendón del aductor largo y el borde medial del pectíneo; la entrada está a la altura del trocánter mayor. ${K8(842)}</li>
    <li><b>Estimulador:</b> la aguja avanza de delante atrás. ${K8(842)} La contracción de los aductores largo y corto indica la rama anterior. ${K8(842)} Más profundamente, la contracción del aductor mayor indica la rama posterior. ${K8(842)} La mitad de la solución se administra aquí y la otra mitad cuando se recupera la respuesta anterior. ${K8(842)}</li>
    <li><b>Ecografía:</b> sonda bajo el tubérculo púbico, paralela al ligamento inguinal. ${K8(842)} Localice la aponeurosis del sartorio y los músculos aductores. ${K8(842)} La rama anterior está entre el aductor largo y el corto, y la posterior, entre el aductor corto y el mayor. ${K8(842)}</li>
  </ul>
  <div class="note plain"><b>Nota del Atlas.</b> El libro sitúa el sartorio «lateral» al tensor de la fascia lata y escribe que, al pasar a la rama anterior del obturador, la aguja se «avanza». ${K8(842)} Lo correcto: el sartorio es medial; como la rama anterior es más superficial, la aguja se retira. ${K8(842)}</div>
</section>

<section class="wrap blk ders-sec" id="kl36d-siyatik">
  <h2>Ciático proximal: la posición la determina el niño</h2>
  <p class="intro">Es el bloqueo principal de la cirugía del pie y de la pierna; para la piel de la cara medial de la pierna suele añadirse un bloqueo del safeno. ${K8(842)}</p>
  ${sekil('siyatik', 'Referencias óseas de la entrada subglútea', `Fuente: ${K8('842–843')}`)}
  ${sekil('pozisyon', 'Posición en decúbito supino en el niño pequeño', `Vista lateral esquemática. ${K8('842–843')}`)}
  <p>El plexo sacro se forma a partir de las ramas anteriores de L4–L5 y de los tres primeros nervios sacros, con una contribución variable de S4, sobre la superficie del sacro y por delante del piriforme. ${K8(842)} El libro señala que el nervio ciático y el nervio cutáneo posterior del muslo discurren en una vaina común a la salida del agujero ciático mayor. ${K8(842)} El ciático desciende por la línea media posterior del muslo hasta el vértice poplíteo. ${K8(842)} Anatomía: <a href="#/dersler/anatomi/04e">04e</a>.</p>
  <div class="cols">
    <div class="card">
      <h3>Subglúteo</h3>
      <ul>
        <li><b>Niño pequeño:</b> decúbito supino, cadera flexionada 90° y rodilla flexionada 90°. <b>Niño mayor:</b> decúbito lateral o prono. ${K8(842)}</li>
        <li>Entrada: punto medio de la línea que une la tuberosidad isquiática con el trocánter mayor. ${K8(842)} Aguja perpendicular a la piel, hacia el fémur; hasta que se contraiga el pie. ${K8(842)}</li>
        <li>El nervio es superficial y está en un surco palpable. ${K8(842)}</li>
        <li>Con ecografía puede seguirse la aguja en el plano de la imagen. ${K8(843)} Se use o no el estimulador nervioso, la ecografía facilita el bloqueo. ${K8(843)} El catéter se coloca con facilidad; ofrece una buena analgesia en la cirugía mayor del pie y del tobillo. ${K8(843)}</li>
      </ul>
    </div>
    <div class="card">
      <h3>Lateral</h3>
      <ul>
        <li>Decúbito supino, con la pierna ligeramente rotada hacia medial. ${K8(843)}</li>
        <li>Aguja horizontal, hacia el borde inferior del fémur. Si toca el hueso, retírela y diríjala un poco más <b>posterior</b>; busque contracción de la pierna y del pie. ${K8(843)}</li>
        <li>La profundidad del nervio puede relacionarse con la edad. ${K8(843)}</li>
        <li>Se ha descrito en la cirugía mayor del pie. ${K8(843)} Cuidado con una dosis alta del fármaco y con el desplazamiento del catéter cuando el paciente se mueve; un apósito transparente y, en el uso prolongado, la tunelización mejoran su fijación. ${K8(843)}</li>
      </ul>
    </div>
  </div>
  <p><b>Cinco preguntas al elegir la técnica:</b> morbilidad, posición del paciente, método para localizar el nervio, necesidad de catéter, su propia experiencia. ${K8(842)} Las técnicas que tienen éxito logran la misma área de anestesia. ${K8(842)}</p>
  <p><b>Contraindicación:</b> el libro no indica ninguna contraindicación específica del bloqueo ciático. ${K8(842)} Si hay riesgo de síndrome compartimental, vigile de cerca al niño y use una solución diluida para evitar el bloqueo motor. ${K8(842)} Detalle: <a href="#/dersler/klinik/36b">36b</a>; abordajes en el adulto: <a href="#/dersler/klinik/23f">23f</a>.</p>
</section>

<section class="wrap blk ders-sec" id="kl36d-popliteal">
  <h2>Poplíteo: localice el nervio antes de que se divida</h2>
  <p class="intro">Es eficaz con poco fármaco, sencillo y seguro; los autores del libro lo eligen en primer lugar para la cirugía mayor del pie y del tobillo. ${K8(844)}</p>
  ${sekil('popliteal', 'Deslice la sonda en sentido cefálico: ¿dónde se unen las dos ramas?', `Corte esquemático, lateral a la izquierda; el nivel de unión varía según la persona. ${K8(842)} ${K8(844)}`)}
  <ol>
    <li>Coloque la sonda lineal en el pliegue de la rodilla y localice la arteria poplítea. ${K8(844)} La vena está sobre la arteria. ${K8(844)}</li>
    <li>El nervio tibial está muy cerca de la arteria; el nervio peroneo común está lateral al tibial. ${K8(844)}</li>
    <li>Deslice la sonda en sentido cefálico hasta donde se unen las dos ramas; el nervio se aleja de los vasos. ${K8(844)} El ciático suele ser lateral y superficial respecto a la arteria. ${K8(844)}</li>
    <li>Entre en el plano de la imagen o fuera del plano, proximal al punto de división. ${K8(844)} Compruebe que el fármaco rodea el nervio. ${K8(844)} La colocación también puede confirmarse con estimulación nerviosa. ${K8(844)}</li>
  </ol>
  <div class="cols">
    <div class="card">
      <h3>Entrada lateral</h3>
      <p>El niño puede permanecer en decúbito supino. ${K8(844)} Se entra a la altura del borde superior de la rótula, por el surco entre el vasto lateral y el tendón de la cabeza larga del bíceps femoral. ${K8(844)}</p>
    </div>
    <div class="card">
      <h3>Entrada posterior (Singelyn)</h3>
      <p>En decúbito prono, preferiblemente semiprono sobre el lado sano. ${K8(844)} En la descripción del libro, con una estimulación de 0,6 mA, una respuesta motora tibial o del peroneo común indica el sitio correcto; la respuesta del peroneo común es la eversión del pie. ${K8(844)}</p>
    </div>
  </div>
  <div class="note plain"><b>Nota del Atlas.</b> El libro considera la respuesta tibial como «dorsiflexión» y sitúa el nervio tibial a la altura del «maléolo lateral» en el tobillo. ${K8(842)} ${K8(844)} Lo correcto: la estimulación tibial produce flexión plantar y el nervio pasa por detrás del maléolo medial. ${K8(842)} ${K8(844)}</div>
  <p>El nervio peroneo común rodea la cabeza y el cuello del peroné y se divide en las ramas peroneas superficial y profunda; el nervio tibial se divide en las ramas plantares medial y lateral. ${K8(842)} Anatomía: <a href="#/dersler/anatomi/04f">04f</a>.</p>
  <p><b>Bloqueo continuo:</b> el libro recomienda el bloqueo ciático continuo en la cirugía mayor del pie y del tobillo. ${K8(844)} El catéter poplíteo dio una analgesia excelente, equivalente a la de la epidural; hubo menos retención urinaria, interrupciones de la perfusión, náuseas y vómitos. ${K8(844)} En el tratamiento domiciliario, la región poplítea es el lugar más frecuente de colocación del catéter. ${K8(844)}</p>
</section>

<section class="wrap blk ders-sec" id="kl36d-parmak">
  <h2>Dedo: una sola punción palmar en lugar del anillo; bloqueo metatarsiano en el pie</h2>
  <p class="intro">Los anestesistas casi nunca usan el clásico bloqueo en anillo digital en el niño; el bloqueo metacarpiano y la infiltración subcutánea son más seguros. ${K8(837)}</p>
  ${sekil('parmak', '¿Adónde va el fármaco y dónde puede conservarse la sensibilidad?', `Esquemático. ${K8(837)} ${K8(844)}`)}
  <div class="cols">
    <div class="card">
      <h3>Mano: bloqueo palmar subcutáneo único</h3>
      <ul>
        <li>Palpe la cabeza del metacarpiano. ${K8(838)} Con una aguja de 25 G, una sola inyección en la piel palmar, en la base del dedo. ${K8(837)}</li>
        <li>El objetivo es no inyectar líquido en la vaina del tendón flexor y evitar un riesgo teórico de infección. ${K8(837)}</li>
        <li><b>Límite:</b> las técnicas palmares pueden anestesiar solo las dos últimas falanges y la cara ventral de la falange proximal; la sensibilidad del dorso proximal puede conservarse. ${K8(837)}</li>
      </ul>
    </div>
    <div class="card">
      <h3>Pie: bloqueo metatarsiano (mediotarsiano)</h3>
      <ul>
        <li>Decúbito supino; palpe la cabeza del metatarsiano desde la planta. ${K8(844)}</li>
        <li>Avance una aguja intramuscular estándar desde dorsal, apoyada en el borde medial del metatarsiano, hasta que la punta empuje la piel de la planta. ${K8(844)}</li>
        <li>Mientras la retira lentamente, administre 1–3 mL. ${K8(844)}</li>
        <li>Para una anestesia completa del dedo, repita lo mismo en el borde lateral. ${K8(844)}</li>
      </ul>
    </div>
  </div>
</section>

<section class="wrap blk ders-sec" id="kl36d-p1">
  <h2>Part I · Práctica de MTF (varias afirmaciones de verdadero o falso)</h2>
  <p class="intro">Tres preguntas, cada una con cinco afirmaciones. Evalúe cada afirmación por separado.</p>
  <div data-viz="mtf" data-q="kl36d-1"></div>
  <div data-viz="mtf" data-q="kl36d-2"></div>
  <div data-viz="mtf" data-q="kl36d-3"></div>
</section>

<section class="wrap blk ders-sec" id="kl36d-p2">
  <h2>Part II · SOE 3 · Anestesia clínica</h2>
  <div class="card soe-soru">
    <h3>Pregunta inicial</h3>
    <p>Discuta la elección del bloqueo en un niño que va a someterse a cirugía de codo. Para el ejemplo de cálculo, considere 20 kg. Planea un bloqueo del plexo braquial para la analgesia posoperatoria. ¿Qué abordaje elegiría y por qué? ¿Cómo lo realizaría y qué cantidad de fármaco utilizaría?</p>
  </div>
  <h3>Esquema de respuesta</h3>
  <ol class="iskelet">
    <li><strong>Primero, la exploración nerviosa:</strong> pulgar arriba (radial), «O» (mediano), tijera (cubital). ${K8(833)} Detecte cualquier lesión existente antes del bloqueo. ${K8(833)}</li>
    <li><strong>Elección:</strong> para el codo, el supraclavicular es adecuado ${K8(831)}; el axilar también cubre el codo y es más sencillo, pero el nervio musculocutáneo debe bloquearse aparte. ${K8('835–836')} El bloqueo interescalénico puede causar complicaciones graves. ${K8(832)}</li>
    <li><strong>Riesgo propio del niño:</strong> en el lactante, la pleura apical sobresale por encima del plano clavícula–primera costilla ${K8(830)}; mantenga siempre la punta a la vista y no sobrepase el ángulo en dirección medial. ${K8(830)} ${K8(834)}</li>
    <li><strong>Técnica:</strong> sonda en coronal oblicuo, arteria y primera costilla, Doppler, en el plano de la imagen de lateral a medial, fármaco en el ángulo costoarterial. ${K8(833)}</li>
    <li><strong>Dosis:</strong> para la analgesia supraclavicular guiada por ecografía, el libro indica 0,2 mL/kg, que en 20 kg son 4 mL. ${K8(834)} Con ropivacaína al 0,2%, este volumen equivale a 8 mg (0,4 mg/kg). ${K8('834–836')} El volumen general para el bloqueo del plexo de la Tabla 76.10 es de 6–10 mL y la velocidad de perfusión continua, de 2–4 mL/h. ${K8(836)}</li>
    <li><strong>Después:</strong> si hay riesgo de síndrome compartimental, use una solución diluida y vigile de cerca el miembro. ${K8(842)}</li>
  </ol>
  <div class="note"><b>Dibuje/Explique.</b> Dibuje el corte supraclavicular: rotule lateral y medial; primera costilla, debajo de ella la pleura y el pulmón, por encima la arteria subclavia y lateral a la arteria el plexo. ${K8(833)} Lleve la aguja desde lateral hasta el ángulo costoarterial. ${K8(833)}</div>
  <div class="note plain"><b>Posibles preguntas adicionales.</b> (1) ¿Por qué está contraindicado en el niño el abordaje vertical medioclavicular? ${K8(834)} (2) ¿Por qué elegir el bloqueo de la fascia ilíaca en la fractura de fémur? ${K8('839–840')} (3) ¿Cuáles son las complicaciones del bloqueo del compartimento del psoas? ${K8(838)} (4) ¿Qué ventaja tiene el catéter poplíteo sobre la epidural en la cirugía del pie? ${K8(844)} (5) Si hay dolor en la cara medial de la pierna tras un bloqueo ciático, ¿qué nervio queda sin bloquear? ${K8(842)}</div>
</section>

<section class="wrap blk ders-sec" id="kl36d-ozet">
  <h2>Resumen</h2>
  <ul class="ozet">
    <li>En el lactante, la pleura apical se extiende hacia el cuello; en el bloqueo periclavicular la punta de la aguja debe verse siempre. ${K8(830)}</li>
    <li>La diana supraclavicular es el ángulo entre la primera costilla y la arteria subclavia; con ecografía bastan 0,2 mL/kg. ${K8('833–834')}</li>
    <li>La entrada vertical medioclavicular está contraindicada en el niño, y en la axila se ha abandonado el abordaje transarterial. ${K8('834–835')}</li>
    <li>En la axila, el nervio musculocutáneo se bloquea aparte; para el torniquete se bloquea por vía subcutánea el nervio intercostobraquial. ${K8('835–836')}</li>
    <li>Bolo del plexo 0,3–0,5, codo 0,1–0,2, muñeca 0,05–0,1 mL/kg; perfusión del plexo 0,1–0,2 mL/kg/h. ${K8(836)}</li>
    <li>El bloqueo del psoas proporciona analgesia en la cirugía de cadera. ${K8('838–840')} Se han descrito parada cardiaca y hematoma. ${K8('838–840')} En la fractura de fémur, es más fácil realizar el bloqueo de la fascia ilíaca. ${K8('838–840')}</li>
    <li>El bloqueo ciático suele dejar sin cubrir la cara medial de la pierna; se añade el safeno. ${K8(842)}</li>
    <li>En el bloqueo poplíteo se desliza la sonda hasta donde se unen las ramas; para la analgesia domiciliaria, el catéter se coloca con más frecuencia en la región poplítea. ${K8(844)}</li>
  </ul>
  <div data-viz="tamam" data-modul="klinik" data-bolum="36d"></div>
  <nav class="ders-gec" aria-label="Entre lecciones">
    <a href="#/dersler/klinik/36c">← Bloqueos neuroaxiales pediátricos: caudal, epidural lumbar/torácico y raquianestesia neonatal</a>
    <a href="#/dersler/klinik/36e">Siguiente: Bloqueos pediátricos del tronco (recto, ilioinguinal, TAP, peniano, PVB/ESP), de cabeza y cuello, y ARIV →</a>
  </nav>
</section>`
  };

  function soru(no, kok, kaynak, onermeler) {
    return { no, kok, kaynak, kagit: 'Paper B · Anestesia clínica', onermeler };
  }

  VERI.sorular['kl36d-1'] = soru(
    1,
    '¿Cuáles de las siguientes afirmaciones sobre los bloqueos del plexo braquial por encima y por debajo de la clavícula en el niño son correctas?',
    'K8 C2 B76 · Abordajes cervical, supraclavicular e infraclavicular',
    [
      { t: 'En el lactante, la pleura apical queda por debajo del plano formado por la clavícula y la primera costilla.', d: false, n: 'Falso. La parte superior del pulmón y la pleura apical sobresalen hacia el cuello por encima de este plano; es la diferencia más importante con el adulto. [[K8 C2 s. 830]]' },
      { t: 'En el bloqueo interescalénico, la contracción del diafragma con el estimulador indica que la punta de la aguja está demasiado anterior.', d: true, n: 'Verdadero. Se ha estimulado el nervio frénico; la contracción del trapecio, en cambio, indica que la punta está demasiado posterior. [[K8 C2 s. 832]]' },
      { t: 'En el bloqueo supraclavicular, el fármaco debe llegar al ángulo entre la primera costilla y la arteria subclavia.', d: true, n: 'Verdadero. El objetivo de la técnica es ver que la dispersión llega a este ángulo. [[K8 C2 s. 833]]' },
      { t: 'El abordaje medioclavicular vertical es la vía preferida del bloqueo infraclavicular en el niño.', d: false, n: 'Falso. Está contraindicado en el niño porque la trayectoria de la aguja amenaza la pleura apical y el pulmón; la vía más popular es la paracoracoidea medial. [[K8 C2 s. 834]]' },
      { t: 'En el bloqueo paraescalénico, el bloqueo del nervio cubital puede quedar incompleto.', d: true, n: 'Verdadero. El éxito es alto, pero a veces el nervio cubital o la raíz medial del nervio mediano no se alcanzan por completo. [[K8 C2 s. 833]]' }
    ]
  );

  VERI.sorular['kl36d-2'] = soru(
    2,
    '¿Cuáles de las siguientes afirmaciones sobre los bloqueos axilares y distales del miembro superior en el niño son correctas?',
    'K8 C2 B76 · Abordaje axilar, bloqueos distales y Tabla 76.10',
    [
      { t: 'En el bloqueo axilar con una sola inyección, el nervio musculocutáneo queda sin bloquear en aproximadamente la mitad de los casos.', d: true, n: 'Verdadero. No se alcanza en el 50% de los casos; la vía transcoracobraquial se usa para resolver este problema. [[K8 C2 s. 835]]' },
      { t: 'En el niño se recomienda el abordaje transarterial para el bloqueo axilar.', d: false, n: 'Falso. No se usa en el niño por la frecuencia de vasoespasmo y la posible isquemia. [[K8 C2 s. 835]]' },
      { t: 'El sitio recomendado en el codo para el nervio cubital es el surco entre el olécranon y el epicóndilo medial.', d: false, n: 'Falso. El nervio puede comprimirse en el túnel cubital; se bloquea unos centímetros por encima o por debajo del codo. [[K8 C2 s. 837]]' },
      { t: 'El bolo habitual para un solo tronco nervioso en la muñeca es de 0,05–0,1 mL/kg.', d: true, n: 'Verdadero. En el codo se usan 0,1–0,2 y en el plexo 0,3–0,5 mL/kg. [[K8 C2 s. 836]]' },
      { t: 'Un único bloqueo digital palmar subcutáneo proporciona anestesia fiable en la cara dorsal de la falange proximal.', d: false, n: 'Falso. Las técnicas palmares pueden anestesiar solo las dos últimas falanges y la cara ventral de la falange proximal. [[K8 C2 s. 837]]' }
    ]
  );

  VERI.sorular['kl36d-3'] = soru(
    3,
    '¿Cuáles de las siguientes afirmaciones sobre los bloqueos del miembro inferior en el niño son correctas?',
    'K8 C2 B76 · Bloqueos del plexo lumbar y del nervio ciático',
    [
      { t: 'En el bloqueo del nervio femoral, la aguja entra 0,5–1,0 cm lateral a la arteria femoral.', d: true, n: 'Verdadero. La entrada está por debajo del ligamento inguinal, no del pliegue inguinal. [[K8 C2 s. 839]]' },
      { t: 'El bloqueo del compartimento de la fascia ilíaca no requiere estimulador nervioso.', d: true, n: 'Verdadero. Tampoco hace falta mover el miembro; por eso es más fácil en la fractura de fémur. [[K8 C2 s. 839]]' },
      { t: 'El nervio safeno se localiza buscando con el estimulador la contracción del cuádriceps.', d: false, n: 'Falso. El nervio safeno es solo sensitivo y no puede identificarse con el estimulador. En la parte superior del muslo puede estimularse el nervio vecino del vasto medial. [[K8 C2 s. 841]]' },
      { t: 'La profundidad del plexo lumbar medida con ecografía se relaciona en el niño más con el peso que con la edad.', d: true, n: 'Verdadero. En el bloqueo del compartimento del psoas debe estimarse la profundidad de antemano. [[K8 C2 s. 839]]' },
      { t: 'En el estudio de cirugía mayor del pie recogido en el libro, la retención urinaria fue menos frecuente en el grupo de bloqueo poplíteo continuo que en el de epidural continua.', d: true, n: 'Verdadero. La analgesia fue excelente en ambos grupos; en el grupo poplíteo hubo menos retención urinaria, interrupciones de la perfusión, náuseas y vómitos. [[K8 C2 s. 844]]' }
    ]
  );
})();
