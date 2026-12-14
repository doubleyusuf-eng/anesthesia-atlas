/* Fizyoloji Bölüm 59 · Otonom sinir sistemi (K1 İngilizce baskı s. 267–271).
   Ders metni, sorular ve bileşen açıklamaları bu atlas için yazılmıştır; kitaptan metin, tablo ya da şekil kopyalanmaz.
   Her olgusal bilgi K1 sayfa işaretiyle İngilizce özgün sayfaya bağlıdır. */
VERI.sorular = VERI.sorular || {};
VERI.sorular['fiz59-1'] = {
  no: 1, kok: 'Sobre la anatomía del sistema nervioso autónomo:', kagit: 'Paper A · fisiología, Capítulo 59', kaynak: '[[K1 s. 267–270]]',
  onermeler: [
    { t: 'Los cuerpos celulares de las neuronas simpáticas preganglionares se localizan en el asta posterior de los segmentos medulares T1–L2/3.', d: false, n: 'Falso. Los cuerpos celulares están en el asta lateral; es la salida toracolumbar. [[K1 s. 267]]' },
    { t: 'Los ramos comunicantes blancos están formados por fibras preganglionares; su aspecto blanco se debe a que predominan las fibras mielínicas.', d: true, n: 'Verdadero. Las fibras preganglionares son neuronas de tipo B; los ramos grises, en cambio, son fibras posganglionares amielínicas (tipo C). [[K1 s. 267–268]]' },
    { t: 'Las fibras parasimpáticas preganglionares salen con los pares craneales III, VII, IX y X y con los nervios espinales S2–4.', d: true, n: 'Verdadero. Es la salida craneosacra. [[K1 s. 269]]' },
    { t: 'Las fibras parasimpáticas craneales inervan todo el intestino grueso.', d: false, n: 'Falso. Las fibras craneales llegan hasta la unión del intestino medio con el posterior (justo antes del ángulo esplénico); la mitad inferior depende de la salida sacra. [[K1 s. 269]]' },
    { t: 'La neurona posganglionar es larga en el sistema simpático y corta en el parasimpático.', d: true, n: 'Verdadero. Los ganglios parasimpáticos están cerca del órgano efector; los simpáticos están en la cadena o son prevertebrales. [[K1 s. 269–270]]' },
  ],
};
VERI.sorular['fiz59-2'] = {
  no: 2, kok: 'Sobre los neurotransmisores del sistema nervioso autónomo y sus excepciones:', kagit: 'Paper A · fisiología, Capítulo 59', kaynak: '[[K1 s. 268–270]]',
  onermeler: [
    { t: 'Las fibras simpáticas que inervan las glándulas sudoríparas liberan ACh y actúan sobre receptores muscarínicos.', d: true, n: 'Verdadero. Son neuronas colinérgicas simpáticas. [[K1 s. 268]]' },
    { t: 'La médula suprarrenal se estimula con la noradrenalina liberada por las neuronas simpáticas posganglionares.', d: false, n: 'Falso. La médula suprarrenal está inervada directamente por neuronas preganglionares mediante ACh; la glándula es un ganglio simpático modificado. [[K1 s. 268]]' },
    { t: 'La estimulación parasimpática produce una vasodilatación marcada en las arteriolas.', d: false, n: 'Falso. La inervación parasimpática de las arteriolas es insignificante (salvo en el pene); en la tabla no hay efecto. [[K1 s. 268]]' },
    { t: 'En ambas divisiones del SNA, el neurotransmisor en el ganglio es la ACh y el receptor es nicotínico.', d: true, n: 'Verdadero. Las divisiones se diferencian no en el ganglio, sino en el órgano efector: noradrenalina en el simpático, ACh–muscarínico en el parasimpático. [[K1 s. 268–270]]' },
    { t: 'El músculo ventricular recibe una inervación parasimpática densa; el efecto principal de la estimulación parasimpática en el corazón es la disminución de la contractilidad.', d: false, n: 'Falso. El músculo ventricular recibe muy poca inervación parasimpática; el efecto principal es la disminución de la frecuencia cardiaca. [[K1 s. 268]]' },
  ],
};
VERI.sorular['fiz59-3'] = {
  no: 3, kok: 'Sobre los receptores colinérgicos y adrenérgicos:', kagit: 'Paper A · fisiología, Capítulo 59', kaynak: '[[K1 s. 270–271]]',
  onermeler: [
    { t: 'Los receptores M2 se encuentran en el corazón y los receptores M3 en el músculo liso de bronquiolos y arteriolas.', d: true, n: 'Verdadero. M1 está en las glándulas secretoras y en el SNC; M4 y M5 están en el SNC. [[K1 s. 270]]' },
    { t: 'Los receptores muscarínicos son ionotrópicos.', d: false, n: 'Falso. Los receptores muscarínicos están acoplados a proteína G y son metabotrópicos; el receptor ionotrópico es el nicotínico. [[K1 s. 270]]' },
    { t: 'Los adrenorreceptores β2 se estimulan principalmente con adrenalina; el salbutamol se usa como broncodilatador en el asma aguda y como tocolítico en el parto prematuro.', d: true, n: 'Verdadero. β2 está acoplado a Gs; se encuentra en el músculo liso de bronquiolos y útero. [[K1 s. 271]]' },
    { t: 'Los adrenorreceptores α1 están acoplados a Gs; la tamsulosina es un agonista α1 selectivo.', d: false, n: 'Falso. α1 está acoplado a Gq; la doxazosina y la tamsulosina son antagonistas α1 selectivos (hipertensión, hipertrofia benigna de próstata). [[K1 s. 270]]' },
    { t: 'La disposición de las subunidades del receptor nicotínico de la unión neuromuscular del adulto es α2βεδ y la del receptor fetal es α2βγδ.', d: true, n: 'Verdadero. El receptor nicotínico ganglionar (α2β3) está formado por isoformas distintas, por lo que sobre él actúan distintos fármacos. [[K1 s. 270]]' },
  ],
};

const D59_NAV = [
  ['d59-genel', 'Las dos divisiones y sus efectos'], ['d59-harita', 'Vías de salida'], ['d59-yol', 'La vía de dos neuronas'],
  ['d59-blok', 'Bloqueo simpático'], ['d59-ach', 'Receptores de ACh'], ['d59-adr', 'Adrenorreceptores'],
  ['d59-p1', 'Part I'], ['d59-p2', 'Part II'], ['d59-ozet', 'Resumen'],
];

SAYFALAR['dersler/fizyoloji/59'] = {
  grup: 'dersler', eyebrow: 'Fisiología · Parte 4 · Capítulo 59', baslik: 'Sistema nervioso autónomo',
  lede: 'El sistema nervioso autónomo inerva el músculo liso y las glándulas y regula la frecuencia cardiaca, la presión arterial, la digestión, la micción, la defecación, la sudoración y la función sexual. Sus dos divisiones se distinguen por la anatomía, el neurotransmisor y los receptores. [[K1 s. 267–271]]',
  html: `
<nav class="wrap ders-nav" aria-label="En este capítulo">${D59_NAV.map(([id, ad], i) => `<button type="button" data-scroll="${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="d59-genel">
  <h2>Las dos divisiones y sus efectos sobre los órganos</h2>
  <p class="intro">El sistema nervioso autónomo (SNA) consta de dos divisiones, la simpática y la parasimpática; la mayoría de las vísceras reciben inervación de ambas y sus efectos suelen ser opuestos. [[K1 s. 267]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>¿Lucha o huida, o reposo y digestión?</h3></div>
    <div data-viz="f59_organ"></div>
    <p class="viz-cap" aria-live="polite"><b>Simpático.</b> El cuerpo se prepara para el estrés: el corazón late más deprisa y con más fuerza, los bronquios se dilatan y la pupila aumenta de tamaño. Seleccione «Parasimpático» o toque un órgano. [[K1 s. 267–268]]</p>
    <p class="viz-foot">Tronco esquemático; la posición de los órganos es representativa.</p>
  </div>
  <div class="tbl-wrap" style="margin-top:16px"><table class="tbl">
    <thead><tr><th>Órgano</th><th>Estimulación simpática</th><th>Estimulación parasimpática</th></tr></thead>
    <tbody>
      <tr><td><b>Corazón</b></td><td>Aumentan la frecuencia y la contractilidad</td><td>Disminuye la frecuencia (el músculo ventricular recibe muy pocas fibras parasimpáticas, Capítulo 57)</td></tr>
      <tr><td><b>Pulmón</b></td><td>Broncodilatación</td><td>Broncoconstricción, aumento de moco</td></tr>
      <tr><td><b>Pupila</b></td><td>Dilatación</td><td>Constricción</td></tr>
      <tr><td><b>Glándulas salivales</b></td><td>Se inhibe la secreción</td><td>Se estimula la secreción</td></tr>
      <tr><td><b>Arteriolas</b></td><td>Vasoconstricción</td><td>Sin efecto (inervación insignificante salvo en el pene)</td></tr>
      <tr><td><b>Glándulas sudoríparas</b></td><td>Comienza la sudoración</td><td>Sin efecto</td></tr>
      <tr><td><b>Glándula suprarrenal</b></td><td>Se liberan adrenalina y noradrenalina</td><td>Sin efecto</td></tr>
      <tr><td><b>Tubo digestivo</b></td><td>Se inhibe el peristaltismo</td><td>Se estimula el peristaltismo</td></tr>
      <tr><td><b>Vejiga</b></td><td>Se relaja</td><td>Se contrae</td></tr>
      <tr><td><b>Pene</b></td><td>Eyaculación</td><td>Erección</td></tr>
    </tbody>
  </table></div>
  <p class="small muted" style="margin-top:8px">[[K1 s. 268]]</p>
  <div class="blk-body" style="margin-top:16px">
    <p>El sistema <b>simpático</b> es el sistema de «lucha, huida o miedo» (fight, flight or fright): aumenta la frecuencia cardiaca, el volumen sistólico y la contractilidad, con lo que eleva el gasto cardiaco; contrae arterias y venas y moviliza las reservas de glucosa. El sistema <b>parasimpático</b> es el de «reposo y digestión» (rest and digest): se ocupa de las funciones básicas para la vida. [[K1 s. 267]]</p>
    <p>Algunas fuentes consideran el <b>sistema nervioso entérico</b> una tercera subdivisión. El centro de control superior del SNA es el hipotálamo (Capítulo 80). [[K1 s. 267]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d59-harita">
  <h2>Vías de salida: toracolumbar y craneosacra</h2>
  <p class="intro">Las fibras simpáticas salen de la médula torácica y lumbar; las parasimpáticas, del tronco del encéfalo y de la médula sacra. [[K1 s. 267–269]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Mapa del SNA</h3></div>
    <div data-viz="f59_harita"></div>
    <p class="viz-cap" aria-live="polite"><b>Salida simpática.</b> Las neuronas preganglionares salen del asta lateral de los segmentos T1–L2/3. Toque una división o un ganglio. [[K1 s. 267]]</p>
    <p class="viz-foot">Esquemático; dibujado con independencia de la figura del libro; la posición de ganglios y órganos es representativa.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p><b>Simpático:</b> las fibras salen con el nervio espinal por los ramos blancos, se separan enseguida y van a los ganglios <b>paravertebrales</b> junto a la columna (cadena simpática) o a los ganglios <b>prevertebrales</b> situados por delante (celíaco, mesentérico superior e inferior). La cadena tiene cuatro partes: cervical (cabeza y cuello), torácica (T1–5 corazón, pulmón, aorta; T6–12 intestino anterior y medio), lumbar (intestino posterior) y sacra (órganos pélvicos). [[K1 s. 267]]</p>
    <p><b>Parasimpático:</b> las fibras salen con los pares craneales III, VII, IX y X y con los nervios espinales S2–4. Las fibras craneales inervan la mitad superior del cuerpo hasta la unión del intestino medio con el posterior (en el colon transverso, justo antes del ángulo esplénico); la salida sacra inerva la mitad inferior. [[K1 s. 269]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d59-yol">
  <h2>La vía de dos neuronas, los neurotransmisores y las excepciones</h2>
  <p class="intro">En ambas divisiones el estímulo llega al órgano mediante dos neuronas, preganglionar y posganglionar; las divisiones se distinguen por la longitud de las neuronas, la posición del ganglio y el neurotransmisor en el órgano efector. [[K1 s. 267–270]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>El potencial de acción viaja de la médula espinal al órgano</h3></div>
    <div data-viz="f59_yol"></div>
    <p class="viz-cap" aria-live="polite"><b>Vía simpática típica.</b> Fibra preganglionar corta → ACh en el ganglio, receptor nicotínico → fibra posganglionar larga → noradrenalina en el órgano, receptor adrenérgico. Pulse «Reproducir» o elija otra vía. [[K1 s. 268]]</p>
    <p class="viz-foot">Esquemático; las longitudes de las fibras son relativas y la velocidad de conducción es representativa.</p>
  </div>
  <div class="tbl-wrap" style="margin-top:16px"><table class="tbl">
    <thead><tr><th></th><th>Simpático</th><th>Parasimpático</th></tr></thead>
    <tbody>
      <tr><td><b>Soma de la neurona preganglionar</b></td><td>Asta lateral T1–L3</td><td>Tronco del encéfalo; sustancia gris lateral S2–4</td></tr>
      <tr><td><b>Fibra preganglionar</b></td><td>Corta</td><td>Larga</td></tr>
      <tr><td><b>Ganglio</b></td><td>Cadena simpática; prevertebral</td><td>Cerca del órgano efector</td></tr>
      <tr><td><b>En el ganglio</b></td><td>ACh, nicotínico</td><td>ACh, nicotínico</td></tr>
      <tr><td><b>Fibra posganglionar</b></td><td>Larga</td><td>Corta</td></tr>
      <tr><td><b>En el órgano</b></td><td>Noradrenalina, adrenérgico (con excepciones)</td><td>ACh, muscarínico</td></tr>
    </tbody>
  </table></div>
  <div class="blk-body" style="margin-top:16px">
    <p>Las fibras simpáticas posganglionares abandonan el ganglio por los <b>ramos grises</b> y llegan al órgano dentro de los nervios periféricos. Las fibras preganglionares son mielínicas de tipo B (ramo blanco) y las posganglionares son fibras amielínicas de tipo C (ramo gris). [[K1 s. 267–268]]</p>
    <p>Hay tres excepciones: la <b>médula suprarrenal</b> se estimula directamente con una fibra preganglionar (ACh), porque es un ganglio simpático modificado que secreta a la sangre; las <b>glándulas sudoríparas</b> y las <b>metarteriolas</b> del músculo esquelético reciben fibras colinérgicas simpáticas (ACh, muscarínico). Las metarteriolas forman un cortocircuito (shunt) arteriovenoso funcional que evita un aumento excesivo de la presión arterial media al comienzo del ejercicio. [[K1 s. 268]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d59-blok">
  <h2>Importancia clínica: bloqueo simpático</h2>
  <p class="intro">El sistema simpático participa en el dolor crónico neuropático, vascular y visceral; la cadena simpática puede bloquearse con fines diagnósticos o terapéuticos. [[K1 s. 268]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Tres bloqueos, tres niveles</h3></div>
    <div data-viz="f59_blok"></div>
    <p class="viz-cap" aria-live="polite"><b>Ganglio estrellado (C7).</b> Es la fusión del ganglio cervical inferior con el primer ganglio torácico. Toque un bloqueo. [[K1 s. 268]]</p>
    <p class="viz-foot">Columna esquemática; los niveles proceden del libro y los tamaños de las estructuras son representativos.</p>
  </div>
  <div class="tbl-wrap" style="margin-top:16px"><table class="tbl">
    <thead><tr><th>Bloqueo</th><th>Localización</th><th>Uso</th></tr></thead>
    <tbody>
      <tr><td><b>Ganglio estrellado</b></td><td>C7</td><td>Dolor de origen simpático de la extremidad superior (p. ej., Raynaud), síndrome de dolor regional complejo, arritmias de origen simpático como el QT largo, hiperhidrosis</td></tr>
      <tr><td><b>Plexo celíaco</b></td><td>A ambos lados del cuerpo vertebral de L1; origen de la inervación simpática de la mayoría de los órganos abdominales</td><td>Dolor del cáncer de páncreas y de la pancreatitis crónica; fenol con fluoroscopia</td></tr>
      <tr><td><b>Simpatectomía lumbar</b></td><td>Cara anterolateral del cuerpo vertebral de L3; con fluoroscopia</td><td>Diagnóstico y tratamiento del dolor de origen simpático de la extremidad inferior</td></tr>
    </tbody>
  </table></div>
  <div class="blk-body" style="margin-top:16px">
    <p>El bloqueo temporal se realiza con anestésico local y el semipermanente con fenol o alcohol. Cada vez se comprende mejor la importancia del bloqueo simpático en el tratamiento del dolor agudo y en la reducción del riesgo de dolor crónico; en la práctica se consigue con bloqueo subaracnoideo, epidural o paravertebral. [[K1 s. 268–269]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d59-ach">
  <h2>Receptores de acetilcolina</h2>
  <p class="intro">La ACh tiene dos receptores: el nicotínico, unido directamente a un canal iónico (ionotrópico), y el muscarínico, acoplado a proteína G (metabotrópico). [[K1 s. 270]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Ionotrópico y metabotrópico</h3></div>
    <div data-viz="f59_ach"></div>
    <p class="viz-cap" aria-live="polite"><b>Nicotínico.</b> Al unirse la ACh se abre el canal, que es el propio receptor. Pulse «Reproducir» o seleccione «Muscarínico». [[K1 s. 270]]</p>
    <p class="viz-foot">Esquemático; la escala de tiempo es relativa y el libro no da duraciones.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>El receptor <b>nicotínico</b> se encuentra en la unión neuromuscular (UNM), en los ganglios autónomos y en el cerebro; la nicotina también lo estimula. La composición del receptor de la UNM es α2βγδ en el feto y α2βεδ en el adulto. La del receptor ganglionar es α2β3; como las isoformas son distintas, actúan fármacos distintos. [[K1 s. 270]]</p>
    <p>El receptor <b>muscarínico</b> funciona mediante un sistema de segundo mensajero; la muscarina, un alcaloide de los hongos, también lo estimula. Tiene cinco subtipos: M1, glándulas secretoras (p. ej., glándula salival) y SNC; M2, corazón; M3, músculo liso de bronquiolos y arteriolas; M4 y M5, SNC. [[K1 s. 270]]</p>
  </div>
  <div class="note plain" style="margin-top:12px"><b>Nota del Atlas.</b> «α2β3» indica dos subunidades α y tres β; en el receptor ganglionar son las isoformas α3 y β4, es decir, (α3)2(β4)3.</div>
</section>

<section class="wrap blk ders-sec" id="d59-adr">
  <h2>Receptores adrenérgicos</h2>
  <p class="intro">Los adrenorreceptores son receptores acoplados a proteína G (metabotrópicos) cuyos ligandos son las catecolaminas; tienen cuatro subtipos principales. [[K1 s. 270]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Cuatro adrenorreceptores: proteína G, localización, efecto, fármaco</h3></div>
    <div data-viz="f59_adr"></div>
    <p class="viz-cap" aria-live="polite"><b>α1 · Gq.</b> Músculo liso de las arteriolas y esfínter uretral: vasoconstricción. Agonistas: noradrenalina, metaraminol, fenilefrina; antagonistas: doxazosina, tamsulosina. Seleccione otro receptor. [[K1 s. 270]]</p>
    <p class="viz-foot">Esquemático; no se muestran los pasos del segundo mensajero posteriores a la proteína G.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>Los antagonistas <b>α1</b> se usan en la hipertensión y en la hipertrofia benigna de próstata. <b>α2</b> es presináptico y está acoplado a Gi (páncreas, arteriolas, SNC); al estimularse con noradrenalina y adrenalina produce, según el libro, vasodilatación, inhibición de la secreción de insulina del páncreas, sedación y analgesia; la clonidina es sedante y analgésica por esta vía. [[K1 s. 270]]</p>
    <p><b>β1</b> (Gs; corazón y riñón) produce con adrenalina y noradrenalina cronotropismo e inotropismo positivos y liberación de renina; el bisoprolol reduce la frecuencia y la contractilidad en la cardiopatía isquémica. <b>β2</b> (Gs; músculo liso de bronquiolos y útero) se estimula sobre todo con adrenalina: broncodilatación y relajación uterina; el salbutamol es broncodilatador en el asma aguda y tocolítico en el parto prematuro. [[K1 s. 270–271]]</p>
  </div>
  <div class="note plain" style="margin-top:12px"><b>Nota del Atlas.</b> Los receptores α2 no son solo presinápticos; la estimulación de α2 en el músculo liso vascular produce vasoconstricción (la hipertensión inicial tras un bolo rápido de clonidina o de dexmedetomidina). El descenso de la presión arterial se debe a la menor salida simpática en el SNC.</div>
</section>

<section class="wrap blk ders-sec" id="d59-p1">
  <h2>En Part I</h2>
  <p class="intro">Lo que se pregunta en MTF: salida toracolumbar y craneosacra, ramos blancos y grises, longitud de las neuronas, posición de los ganglios, neurotransmisores y receptores, las tres excepciones, efectos sobre los órganos, bloqueos simpáticos, subunidades nicotínicas, subtipos muscarínicos y adrenérgicos con ejemplos de fármacos. Las preguntas siguientes se han escrito para este atlas.</p>
  <div class="viz"><div data-viz="mtf" data-q="fiz59-1"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="fiz59-2"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="fiz59-3"></div></div>
</section>

<section class="wrap blk ders-sec" id="d59-p2">
  <h2>En Part II (SOE 1)</h2>
  <div class="card soe-soru"><span class="tag basic">Pregunta inicial · ejemplo</span><p style="margin-top:10px;font-size:18px"><b>«Compare la anatomía de los sistemas nerviosos simpático y parasimpático. ¿Cuáles son los neurotransmisores y receptores en el órgano efector y cuándo se utiliza el bloqueo del ganglio estrellado?»</b></p><p class="small muted" style="margin-top:6px">Pregunta escrita para este atlas, similar a la apertura de un SOE 1. Tiempo de preparación: 10 minutos.</p></div>
  <h3 style="margin:18px 0 10px">Esquema de respuesta</h3>
  <ol class="iskelet">
    <li><b>Definición.</b> Sistema que inerva el músculo liso y las glándulas; simpático (lucha o huida) y parasimpático (reposo y digestión), con efectos generalmente opuestos; lo controla el hipotálamo; el sistema entérico puede considerarse aparte. [[K1 s. 267]]</li>
    <li><b>Anatomía simpática.</b> Asta lateral T1–L2/3; ramo blanco (tipo B) → cadena paravertebral o ganglio prevertebral (celíaco, mesentérico superior/inferior); ramo gris (tipo C) → órgano. [[K1 s. 267–268]]</li>
    <li><b>Anatomía parasimpática.</b> III, VII, IX, X y S2–4; fibra preganglionar larga, ganglio cerca del órgano, fibra posganglionar corta; las fibras craneales llegan hasta el ángulo esplénico. [[K1 s. 269]]</li>
    <li><b>Neurotransmisores.</b> En el ganglio, ACh–nicotínico; en el órgano, noradrenalina–adrenérgico en el simpático y ACh–muscarínico en el parasimpático. Excepciones: médula suprarrenal, glándulas sudoríparas, metarteriolas musculares. [[K1 s. 268–270]]</li>
    <li><b>Receptores.</b> Nicotínico ionotrópico (UNM, ganglio, cerebro); M1–M5; α1 Gq, α2 Gi, β1 y β2 Gs, con ejemplos de fármacos. [[K1 s. 270–271]]</li>
    <li><b>Ganglio estrellado.</b> C7, ganglio cervical inferior + primer ganglio torácico; dolor simpático de la extremidad superior (Raynaud), SDRC, QT largo, hiperhidrosis. AL temporal; fenol/alcohol semipermanente. [[K1 s. 268]]</li>
  </ol>
  <div class="cols" style="margin-top:16px">
    <div class="note"><b>Dibuje.</b> La guía recomienda empezar la respuesta con un diagrama [[S6 s. 11]]. Dibuje la médula en el centro y marque T1–L2/3 y S2–4, y encima el tronco del encéfalo (III, VII, IX, X). Añada a la derecha la vía simpática (pre corta → cadena → post larga, ACh/N → NA/α-β) y a la izquierda la parasimpática (pre larga → ganglio cerca del órgano → post corta, ACh/N → ACh/M). [[K1 s. 269–270]]</div>
    <div class="note plain"><b>Posibles preguntas adicionales.</b> ¿Por qué la médula suprarrenal recibe fibras preganglionares? ¿Cuál es la diferencia entre el ramo blanco y el gris? ¿En qué órganos no hay efecto parasimpático? ¿Cuál es la indicación del bloqueo del plexo celíaco? ¿Cómo produce sedación la clonidina? Todas las respuestas están en las secciones anteriores. [[K1 s. 267–271]]</div>
  </div>
</section>

<section class="wrap blk ders-sec" id="d59-ozet">
  <h2>Resumen</h2>
  <ul class="ozet">
    <li>Simpático: lucha o huida, toracolumbar (T1–L2/3); parasimpático: reposo y digestión, craneosacro (III, VII, IX, X; S2–4). [[K1 s. 267–269]]</li>
    <li>Simpático: pre corta, post larga; parasimpático: pre larga, post corta y ganglio junto al órgano. [[K1 s. 270]]</li>
    <li>Ramo blanco: fibras preganglionares mielínicas de tipo B; ramo gris: fibras posganglionares amielínicas de tipo C. [[K1 s. 267–268]]</li>
    <li>En el ganglio, ACh–nicotínico en ambas divisiones; en el órgano, NA–adrenérgico o ACh–muscarínico. La médula suprarrenal, la glándula sudorípara y la metarteriola muscular son excepciones. [[K1 s. 268–270]]</li>
    <li>La estimulación parasimpática no afecta a las glándulas sudoríparas, las suprarrenales ni las arteriolas (salvo en el pene); el músculo ventricular recibe muy pocas fibras parasimpáticas. [[K1 s. 268]]</li>
    <li>Los bloqueos simpáticos estrellado (C7), celíaco (L1) y lumbar (L3) se usan en el dolor de origen simpático. [[K1 s. 268–269]]</li>
    <li>Nicotínico ionotrópico, muscarínico (M1–M5) metabotrópico; α1 Gq, α2 Gi, β1 y β2 Gs. [[K1 s. 270–271]]</li>
  </ul>
  <div data-viz="tamam" data-bolum="59"></div>
  <nav class="ders-gec" aria-label="Entre capítulos">
    <a href="#/dersler/fizyoloji/58">← Capítulo 58 · Electrocardiograma</a>
    <a href="#/dersler/fizyoloji/60">Siguiente: Capítulo 60 · Fisiología del dolor →</a>
  </nav>
</section>`,
};
