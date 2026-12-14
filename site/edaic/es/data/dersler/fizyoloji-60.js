/* Fizyoloji Bölüm 60 · Ağrı fizyolojisi (K1 İngilizce baskı s. 272–275).
   Ders metni, sorular ve bileşen açıklamaları bu atlas için yazılmıştır; kitaptan metin, tablo ya da şekil kopyalanmaz.
   Her olgusal bilgi K1 sayfa işaretiyle İngilizce özgün sayfaya bağlıdır. */
VERI.sorular = VERI.sorular || {};
VERI.sorular['fiz60-1'] = {
  no: 1, kok: 'Sobre la definición y la clasificación del dolor y los nociceptores:', kagit: 'Paper A · fisiología, Capítulo 60', kaynak: '[[K1 s. 272]]',
  onermeler: [
    { t: 'La nocicepción es la interpretación por el cerebro de las señales nocivas y su percepción como una experiencia desagradable.', d: false, n: 'Falso. Esa es la definición del dolor; la nocicepción es la codificación de las señales nocivas en potenciales de acción y su conducción desde la periferia hasta el SNC. [[K1 s. 272]]' },
    { t: 'El dolor crónico se define hoy como el dolor que supera el tiempo de curación esperado tras una lesión tisular.', d: true, n: 'Verdadero. Esta definición sustituyó al antiguo límite arbitrario de 12 semanas. [[K1 s. 272]]' },
    { t: 'El nociceptor es un mecanorreceptor encapsulado y mielínico.', d: false, n: 'Falso. El nociceptor es una terminación nerviosa libre y amielínica. [[K1 s. 272]]' },
    { t: 'En la zona de lesión tisular, la serotonina se libera de las plaquetas en respuesta a la lesión vascular.', d: true, n: 'Verdadero. La histamina, en cambio, se libera de los mastocitos. [[K1 s. 272]]' },
    { t: 'El dolor visceral es un dolor punzante y bien localizado.', d: false, n: 'Falso. El dolor visceral es sordo, difuso y mal localizado; el punzante y bien localizado es el dolor superficial (cutáneo). [[K1 s. 272]]' },
  ],
};
VERI.sorular['fiz60-2'] = {
  no: 2, kok: 'Sobre las fibras y las vías del dolor:', kagit: 'Paper A · fisiología, Capítulo 60', kaynak: '[[K1 s. 272–273]]',
  onermeler: [
    { t: 'Las fibras C son amielínicas y su velocidad de conducción es de 0,5–4,0 m/s.', d: true, n: 'Verdadero. Los axones amielínicos de pequeño calibre conducen despacio; transmiten el segundo dolor, sordo y mal localizado. [[K1 s. 272–273]]' },
    { t: 'Las fibras Aδ responden a estímulos térmicos, mecánicos y químicos; las fibras C solo a estímulos mecánicos y térmicos.', d: false, n: 'Falso. Es al revés: las fibras Aδ transmiten estímulos mecánicos y térmicos; las fibras C, térmicos, mecánicos y químicos. [[K1 s. 272]]' },
    { t: 'La primera neurona hace sinapsis en el asta posterior, en la sustancia gelatinosa (lámina II) o en el núcleo propio (láminas III–V).', d: true, n: 'Verdadero. El neurotransmisor de esta sinapsis es la sustancia P. [[K1 s. 273]]' },
    { t: 'La segunda neurona de la vía espinotalámica asciende al tronco del encéfalo por el mismo lado, sin cruzar.', d: false, n: 'Falso. La segunda neurona cruza por la comisura anterior y asciende al tálamo por la vía espinotalámica del lado contrario. [[K1 s. 273]]' },
    { t: 'Las señales de dolor y temperatura procedentes de la cara llegan a la porción espinal del núcleo trigeminal.', d: true, n: 'Verdadero. El núcleo principal recibe el tacto y la propiocepción de la cara y la boca; el núcleo mesencefálico, la propiocepción de la mandíbula. [[K1 s. 273]]' },
  ],
};
VERI.sorular['fiz60-3'] = {
  no: 3, kok: 'Sobre la modulación del dolor y el dolor patológico:', kagit: 'Paper A · fisiología, Capítulo 60', kaynak: '[[K1 s. 273–275]]',
  onermeler: [
    { t: 'Los receptores opioides son receptores ionotrópicos.', d: false, n: 'Falso. Los receptores opioides μ, κ y δ están acoplados a proteína G. [[K1 s. 273]]' },
    { t: 'La estimulación del receptor opioide reduce la entrada de Ca²⁺ en la terminal presináptica y disminuye la liberación de sustancia P.', d: true, n: 'Verdadero. La otra vía consiste en abrir canales de K⁺ postsinápticos e hiperpolarizar la segunda neurona. [[K1 s. 274]]' },
    { t: 'La vía de inhibición descendente parte de la sustancia gris periacueductal y desciende al asta posterior a través de los núcleos del rafe del bulbo.', d: true, n: 'Verdadero. Se cree que sus principales neurotransmisores son la serotonina y la noradrenalina. [[K1 s. 274]]' },
    { t: 'La alodinia es el aumento de la respuesta dolorosa ante un estímulo que normalmente causa dolor.', d: false, n: 'Falso. Eso es la hiperalgesia; la alodinia es la percepción como dolorosa de un estímulo que normalmente no causa dolor (roce leve, brisa fresca). [[K1 s. 275]]' },
    { t: 'En el síndrome de dolor regional complejo, aumenta la densidad del hueso subyacente de la extremidad afectada.', d: false, n: 'Falso. En el hueso subyacente se desarrolla osteoporosis. [[K1 s. 275]]' },
  ],
};

const D60_NAV = [
  ['d60-tanim', 'Definición y clasificación'], ['d60-nosiseptor', 'Nociceptor y fibras'], ['d60-yollar', 'Vías del dolor'],
  ['d60-kapi', 'Inhibición segmentaria'], ['d60-opioid', 'Opioides endógenos'], ['d60-inen', 'Inhibición descendente'],
  ['d60-hiper', 'Hiperalgesia y alodinia'], ['d60-noropatik', 'Dolor neuropático'], ['d60-krps', 'Sistema simpático y SDRC'],
  ['d60-p1', 'Part I'], ['d60-p2', 'Part II'], ['d60-ozet', 'Resumen'],
];

SAYFALAR['dersler/fizyoloji/60'] = {
  grup: 'dersler', eyebrow: 'Fisiología · Parte 4 · Capítulo 60', baslik: 'Fisiología del dolor',
  lede: 'El nociceptor convierte el estímulo nocivo en un potencial de acción. Dos tipos de fibras y la vía espinotalámica lo conducen a la corteza. El cerebro percibe el dolor y la señal se modula durante su recorrido por la médula espinal y el tronco del encéfalo. [[K1 s. 272–274]]',
  html: `
<nav class="wrap ders-nav" aria-label="En este capítulo">${D60_NAV.map(([id, ad], i) => `<button type="button" data-scroll="${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="d60-tanim">
  <h2>Dolor, nocicepción y clasificación</h2>
  <p class="intro">El dolor es una percepción; la nocicepción es la conducción de la señal que aporta la materia prima de esa percepción. [[K1 s. 272]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Clases de dolor</h3></div>
    <div data-viz="f60_sinif"></div>
    <p class="viz-cap" aria-live="polite"><b>Dos ejes.</b> Según la duración, agudo/crónico; según el origen, nociceptivo/neuropático. Toque un recuadro. [[K1 s. 272]]</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>La Asociación Internacional para el Estudio del Dolor (IASP) define el dolor como una experiencia sensorial y emocional desagradable asociada a una lesión tisular real o potencial, o descrita en términos de dicha lesión. La <b>nocicepción</b> es la codificación de las señales nocivas en potenciales de acción y su conducción desde la periferia hasta el SNC; el <b>dolor</b> es la percepción que surge de la interpretación de esas señales por el cerebro. [[K1 s. 272]]</p>
    <p>Antes, el dolor agudo era el de menos de 12 semanas y el crónico, el de más de 12 semanas. En lugar de este límite arbitrario, el dolor crónico se define hoy como el que supera el tiempo de curación esperado tras una lesión tisular. [[K1 s. 272]]</p>
    <div class="note plain" style="margin-top:10px"><b>Nota del Atlas.</b> La definición de la IASP se actualizó en 2020: «experiencia sensorial y emocional desagradable asociada a una lesión tisular real o potencial, o similar a la asociada a ella». El libro recoge la definición antigua (1979).</div>
  </div>
</section>

<section class="wrap blk ders-sec" id="d60-nosiseptor">
  <h2>Nociceptor y fibras del dolor</h2>
  <p class="intro">El nociceptor es una terminación nerviosa libre y amielínica que inicia un potencial de acción con los estímulos generados por la lesión celular; la señal la transportan las fibras rápidas Aδ y las lentas C. [[K1 s. 272]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Lesión, mediadores y dolor a dos velocidades</h3></div>
    <div data-viz="f60_lifler"></div>
    <p class="viz-cap" aria-live="polite"><b>1 · Lesión.</b> Las células lesionadas liberan K⁺, los mastocitos histamina y las plaquetas serotonina; con la inflamación aumenta la bradicinina y se sintetizan leucotrienos y prostaglandinas. Pulse «Reproducir». [[K1 s. 272]]</p>
    <p class="viz-foot">Modelo: las velocidades son las del libro (Aδ ≈ 20 m/s, C 0,5–4,0 m/s); la distancia y la escala de tiempo son representativas.</p>
  </div>
  <div class="tbl-wrap" style="margin-top:16px"><table class="tbl">
    <thead><tr><th></th><th>Fibra Aδ</th><th>Fibra C</th></tr></thead>
    <tbody>
      <tr><td><b>Estímulo</b></td><td>Mecánico, térmico</td><td>Térmico, mecánico, químico</td></tr>
      <tr><td><b>Axón</b></td><td>Mielínico, más grueso que el de la fibra C</td><td>Amielínico, fino</td></tr>
      <tr><td><b>Velocidad de conducción</b></td><td>≈ 20 m/s</td><td>0,5–4,0 m/s</td></tr>
      <tr><td><b>Dolor</b></td><td>Primer dolor: punzante, bien localizado</td><td>Dolor posterior, sordo y mal localizado</td></tr>
    </tbody>
  </table></div>
  <p class="small muted" style="margin-top:8px">Para la clasificación de las fibras, véase el Capítulo 52. [[K1 s. 272–273]]</p>
</section>

<section class="wrap blk ders-sec" id="d60-yollar">
  <h2>Vías del dolor: espinotalámica y trigeminal</h2>
  <p class="intro">El dolor llega a la corteza por tres neuronas: la primera hace sinapsis en el asta posterior (para la sensibilidad facial, en el núcleo trigeminal), la segunda cruza y asciende al tálamo y la tercera va a la corteza somatosensorial. [[K1 s. 273]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Del nociceptor a la corteza, paso a paso</h3></div>
    <div data-viz="f60_yol"></div>
    <p class="viz-cap" aria-live="polite"><b>1 · Primera neurona.</b> La fibra C o Aδ lleva la señal, en el asta posterior, a la sustancia gelatinosa (lámina II de Rexed) o al núcleo propio (láminas III, IV, V). Pulse «Siguiente». [[K1 s. 273]]</p>
    <p class="viz-foot">Corte esquemático de la médula y del encéfalo; los límites de las láminas y la posición de las vías son representativos. La vía espinotalámica se trata también en el Capítulo 50.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p><b>Vía espinotalámica:</b> el neurotransmisor entre la primera y la segunda neurona es la sustancia P. La segunda neurona cruza al lado contrario por la comisura anterior, asciende por la médula en la vía espinotalámica y hace sinapsis con la tercera neurona en el tálamo. [[K1 s. 273]]</p>
    <p><b>Vía trigeminal:</b> la sensibilidad de la cara llega sobre todo por el nervio trigémino; las pocas fibras de la orofaringe y del oído lo hacen por los nervios facial, glosofaríngeo y vago. Todas hacen sinapsis en el núcleo trigeminal (equivalente al asta posterior de la médula); aquí también se cree que el mediador es la sustancia P. Las tres porciones del núcleo, que se extiende del bulbo al mesencéfalo, reciben sensibilidades distintas (en la figura). Las segundas neuronas cruzan enseguida y van al tálamo; las terceras, a la corteza somatosensorial. [[K1 s. 273]]</p>
    <div class="note plain" style="margin-top:10px"><b>Nota del Atlas.</b> El libro también llama al núcleo trigeminal «ganglio de Gasser»; es un error. El ganglio de Gasser (trigeminal) es el ganglio sensitivo periférico que contiene los cuerpos celulares de las primeras neuronas, no el núcleo del tronco del encéfalo.</div>
  </div>
</section>

<section class="wrap blk ders-sec" id="d60-kapi">
  <h2>Modulación del dolor e inhibición segmentaria</h2>
  <p class="intro">La intensidad del dolor no siempre se corresponde con la gravedad de la herida: soldados con heridas de guerra graves pueden sentir poco dolor, mientras que la amputación traumática de una extremidad estimula sin duda los nociceptores. Es decir, la señal que llega al cerebro se modula por el camino; lo hacen tres mecanismos: la inhibición segmentaria, el sistema opioide endógeno y la inhibición descendente. [[K1 s. 273]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Teoría del control de la puerta (1965)</h3></div>
    <div data-viz="f60_kapi"></div>
    <p class="viz-cap" aria-live="polite"><b>Puerta abierta.</b> Cuando solo dispara la fibra C, la segunda neurona transmite la señal a la vía espinotalámica. Aumente la actividad de la fibra mecanorreceptora. [[K1 s. 273–274]]</p>
    <p class="viz-foot">Modelo esquemático de la teoría; hoy está en gran parte refutada. Los niveles de disparo son representativos.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>Frotar la herida o aplicar calor o hielo alivia el dolor; esta observación dio lugar en 1965 a la teoría del control de la puerta. Entonces se creía que el dolor lo transportaban solo las fibras C y el tacto, la presión y la vibración, las fibras Aδ. Según la teoría, ambas fibras convergen en la misma segunda neurona y, cuanto mayor es la actividad Aδ, menos dolor transmite la fibra C. [[K1 s. 273]]</p>
    <p>La teoría quedó en gran parte refutada al hallarse interneuronas que solo conducen señales nociceptivas Aδ. Aun así, puede haber otros mecanismos segmentarios: la estimulación eléctrica nerviosa transcutánea (TENS) estimula las fibras Aδ con electrodos cutáneos y alivia el dolor en algunos pacientes. [[K1 s. 273]]</p>
    <div class="note plain" style="margin-top:10px"><b>Nota del Atlas.</b> En la teoría original de Melzack y Wall, quienes cierran la puerta son las fibras mecanorreceptoras Aβ, gruesas y mielínicas; la TENS también estimula sobre todo las fibras Aβ. Las fibras Aδ son mielínicas finas; la expresión «de calibre grueso» del libro no es correcta si se compara con las Aβ.</div>
  </div>
</section>

<section class="wrap blk ders-sec" id="d60-opioid">
  <h2>Sistema opioide endógeno</h2>
  <p class="intro">La estimulación de los receptores opioides reduce la transmisión entre la primera y la segunda neurona, es decir, bloquea la conducción del dolor. [[K1 s. 273–274]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Efecto opioide en la sinapsis del asta posterior</h3></div>
    <div data-viz="f60_opioid"></div>
    <p class="viz-cap" aria-live="polite"><b>Sin opioide.</b> El potencial de acción llega a la terminal presináptica, entra Ca²⁺, se libera sustancia P y la segunda neurona dispara. Añada el opioide. [[K1 s. 273–274]]</p>
    <p class="viz-foot">Sinapsis esquemática; el número de iones y de vesículas es representativo.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>Los receptores opioides se encuentran en todo el SNC, sobre todo en la sustancia gris periacueductal (SGPA), el bulbo ventral y la médula espinal. Sus tres clases (μ, κ, δ) son receptores acoplados a proteína G; sus ligandos endógenos son las encefalinas, las endorfinas y la dinorfina. El efecto tiene dos vías: abrir los canales de K⁺ postsinápticos para hiperpolarizar la segunda neurona e impedir la entrada de Ca²⁺ en la terminal presináptica para reducir la liberación de sustancia P. [[K1 s. 273–274]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d60-inen">
  <h2>Inhibición descendente</h2>
  <p class="intro">Las neuronas que descienden del tronco del encéfalo a la médula suprimen la sinapsis entre la primera y la segunda neurona y reducen la percepción del dolor. [[K1 s. 274]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>SGPA → rafe magno → asta posterior</h3></div>
    <div data-viz="f60_inen"></div>
    <p class="viz-cap" aria-live="polite"><b>Vía descendente inactiva.</b> La señal nociceptiva pasa íntegra de la primera a la segunda neurona y de esta a la tercera. Pulse «Activar la vía descendente». [[K1 s. 274]]</p>
    <p class="viz-foot">Esquemático; la magnitud de los efectos farmacológicos es representativa.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>Las neuronas de la SGPA descienden al asta posterior a través de los núcleos del rafe del bulbo (rafe magno) y modulan la actividad de las segundas neuronas ascendentes. Se cree que sus principales neurotransmisores son la serotonina y la noradrenalina. Esto explica en parte el efecto analgésico de los inhibidores selectivos de la recaptación de serotonina y de los antidepresivos tricíclicos; también se cree que la analgesia de la clonidina, agonista α2-adrenérgico, se debe a que aumenta la actividad de esta vía. [[K1 s. 274]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d60-hiper">
  <h2>Hiperalgesia y alodinia</h2>
  <p class="intro">En la hiperalgesia, un estímulo doloroso duele más; en la alodinia, duele un estímulo indoloro. [[K1 s. 275]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Piel lesionada, su entorno y el estímulo</h3></div>
    <div data-viz="f60_hiper"></div>
    <p class="viz-cap" aria-live="polite"><b>Zona lesionada · estímulo doloroso.</b> El umbral de los nociceptores sensibilizados ha disminuido; el dolor es mayor que en la piel normal: hiperalgesia primaria. Elija la zona y el estímulo. [[K1 s. 275]]</p>
    <p class="viz-foot">Modelo: los niveles de dolor son cualitativos y representativos.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>La <b>hiperalgesia primaria</b> se da en el tejido lesionado (como la piel con una quemadura solar): la sustancia P, la bradicinina y la histamina sensibilizan los nociceptores y bajan el umbral del potencial de acción. La <b>hiperalgesia secundaria</b> se da en el tejido que rodea la lesión: las segundas neuronas estimuladas liberan más sustancia P, péptido relacionado con el gen de la calcitonina (CGRP) y glutamato, y sensibilizan a las segundas neuronas vecinas. Como la médula y el cerebro tienen organización somatotópica, esas vecinas corresponden al tejido que rodea la lesión. [[K1 s. 275]]</p>
    <p>La hiperalgesia puede proteger el tejido lesionado de más daño; la alodinia no tiene utilidad. Un roce leve o una brisa fresca pueden percibirse como dolor; es una característica frecuente de los dolores neuropáticos como la neuralgia del trigémino. Su mecanismo es incierto; una explicación posible es la reorganización de los circuitos medulares, con intercambio de posiciones entre las interneuronas nociceptivas y las mecanorreceptoras. [[K1 s. 275]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d60-noropatik">
  <h2>Dolor neuropático</h2>
  <p class="intro">El dolor neuropático está causado por una lesión o enfermedad del sistema nervioso somatosensorial; surge de la lesión de la propia neurona, no de la estimulación de los nociceptores. [[K1 s. 272, 275]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>¿Cómo dispara espontáneamente un nervio lesionado?</h3></div>
    <div data-viz="f60_noropati"></div>
    <p class="viz-cap" aria-live="polite"><b>Neuropatía diabética.</b> La isquemia de la fibra mielínica causa desmielinización; el axón expuesto genera potenciales de acción ectópicos que se perciben como dolor punzante o quemante. [[K1 s. 275]]</p>
    <p class="viz-foot">Esquemático; las frecuencias de disparo son representativas.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>El origen puede ser periférico o central. El SNP puede verse afectado por la diabetes, por infecciones como el herpes zóster o por invasión cancerosa; el SNC, por la esclerosis múltiple o la lesión medular. El dolor nociceptivo suele ser punzante o sordo; el neuropático es episódico, como una descarga eléctrica, o quemante, y son frecuentes las sensaciones anormales como la parestesia y la alodinia. [[K1 s. 275]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d60-krps">
  <h2>Sistema nervioso simpático y síndrome de dolor regional complejo</h2>
  <p class="intro">El traumatismo tisular lesiona los nervios simpáticos junto con los somáticos; en pocos pacientes, sin causa conocida, se desarrolla una disfunción simpática crónica, es decir, el síndrome de dolor regional complejo (SDRC, CRPS). [[K1 s. 275]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>La extremidad afectada en el SDRC</h3></div>
    <div data-viz="f60_krps"></div>
    <p class="viz-cap" aria-live="polite"><b>Cinco signos</b> aparecen en la zona de la lesión. Toque un signo. [[K1 s. 275]]</p>
    <p class="viz-foot">Comparación esquemática: extremidad afectada y sana.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>Signos: cambio vasomotor (la extremidad está más caliente o más fría que la contralateral), cambio sudomotor (según el libro disminuye la sudoración, aunque en la clínica también puede aumentar), menor crecimiento del vello y de las uñas, osteoporosis del hueso subyacente y dolor neuropático, en el que son frecuentes la hiperalgesia y la alodinia. El papel del sistema simpático en el dolor agudo, en cambio, es controvertido (Capítulo 59). [[K1 s. 275]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d60-p1">
  <h2>En Part I</h2>
  <p class="intro">Lo que se pregunta en MTF: diferencia entre dolor y nocicepción, distinción entre dolor agudo y crónico y tipos de dolor nociceptivo, mediadores y sus fuentes, propiedades de las fibras Aδ y C, sinapsis de las vías espinotalámica y trigeminal, teoría de la puerta, localización y vías de acción de los receptores opioides, neurotransmisores de la inhibición descendente, definiciones de hiperalgesia y alodinia, y signos del dolor neuropático y del SDRC. Las preguntas siguientes se han escrito para este atlas.</p>
  <div class="viz"><div data-viz="mtf" data-q="fiz60-1"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="fiz60-2"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="fiz60-3"></div></div>
</section>

<section class="wrap blk ders-sec" id="d60-p2">
  <h2>En Part II (SOE 1)</h2>
  <div class="card soe-soru"><span class="tag basic">Pregunta inicial · ejemplo</span><p style="margin-top:10px;font-size:18px"><b>«Cuando se clava un clavo en el pie, ¿cómo llega la señal de dolor al cerebro? ¿Cómo se modula esta señal por el camino?»</b></p><p class="small muted" style="margin-top:6px">Pregunta escrita para este atlas, similar a una pregunta inicial del SOE 1. Tiempo de preparación: 10 minutos.</p></div>
  <h3 style="margin:18px 0 10px">Esquema de respuesta</h3>
  <ol class="iskelet">
    <li><b>Definiciones.</b> Definición de dolor de la IASP; la nocicepción es la conducción de la señal, el dolor es la interpretación del cerebro. [[K1 s. 272]]</li>
    <li><b>Nociceptor.</b> Terminación libre, amielínica; K⁺, histamina, bradicinina, leucotrienos y prostaglandinas, serotonina. [[K1 s. 272]]</li>
    <li><b>Fibras.</b> Aδ mielínica, ≈ 20 m/s, primer dolor punzante; C amielínica, 0,5–4,0 m/s, segundo dolor sordo. [[K1 s. 272–273]]</li>
    <li><b>Vía.</b> Primera neurona → lámina II o III–V, sustancia P → segunda neurona cruza por la comisura anterior, vía espinotalámica → tálamo → tercera neurona → corteza somatosensorial. Para la cara, el núcleo trigeminal. [[K1 s. 273]]</li>
    <li><b>Inhibición segmentaria.</b> Frotar, calor, hielo; teoría de la puerta (1965) y por qué se refutó; TENS. [[K1 s. 273]]</li>
    <li><b>Opioides.</b> SGPA, bulbo ventral, médula espinal; μ, κ, δ, acoplados a proteína G; se abren los canales postsinápticos de K⁺, disminuye la entrada presináptica de Ca²⁺. [[K1 s. 273–274]]</li>
    <li><b>Inhibición descendente.</b> SGPA → rafe magno → asta posterior; serotonina y noradrenalina; ISRS, tricíclicos, clonidina. [[K1 s. 274]]</li>
  </ol>
  <div class="cols" style="margin-top:16px">
    <div class="note"><b>Dibuje.</b> La guía recomienda empezar la respuesta con un diagrama [[S6 s. 11]]. Dibuje un corte de la médula: la sinapsis entre la primera y la segunda neurona en el asta posterior, el cruce por la comisura anterior, la vía espinotalámica ascendente, el tálamo y la corteza. Añada sobre la sinapsis la vía descendente SGPA → rafe magno y el efecto pre- y postsináptico del receptor opioide. [[K1 s. 273–274]]</div>
    <div class="note plain"><b>Posibles preguntas adicionales.</b> Compare las fibras Aδ y C. ¿Por qué se refutó la teoría de la puerta? ¿Cuál es la diferencia entre hiperalgesia y alodinia? ¿Cómo se produce el dolor neuropático? ¿Cuáles son los signos del SDRC? Todas las respuestas están en las secciones anteriores. [[K1 s. 272–275]]</div>
  </div>
</section>

<section class="wrap blk ders-sec" id="d60-ozet">
  <h2>Resumen</h2>
  <ul class="ozet">
    <li>La nocicepción es la codificación y conducción de la señal; el dolor es su percepción por el cerebro; el dolor crónico es el que supera el tiempo de curación esperado. [[K1 s. 272]]</li>
    <li>El dolor nociceptivo es superficial, profundo o visceral; el neuropático surge de la lesión de la propia neurona. [[K1 s. 272]]</li>
    <li>Aδ: mielínica, ≈ 20 m/s, primer dolor; C: amielínica, 0,5–4,0 m/s, segundo dolor sordo. [[K1 s. 272–273]]</li>
    <li>Vía de tres neuronas: asta posterior (sustancia P) → decusación → vía espinotalámica → tálamo → corteza; en la cara, el núcleo trigeminal. [[K1 s. 273]]</li>
    <li>Modulación: inhibición segmentaria (la teoría de la puerta está en gran parte refutada), opioides (se abren los canales de K⁺, disminuye la entrada de Ca²⁺), inhibición descendente (serotonina, noradrenalina). [[K1 s. 273–274]]</li>
    <li>La hiperalgesia primaria es la sensibilización de los nociceptores en el tejido lesionado; la secundaria, la sensibilización de las segundas neuronas en el entorno; en la alodinia duele un estímulo indoloro. [[K1 s. 275]]</li>
    <li>Dolor neuropático: disparo ectópico en el axón desmielinizado y en las terminaciones que brotan de forma desordenada; SDRC: cambios vasomotores, sudomotores y tróficos, osteoporosis, dolor neuropático. [[K1 s. 275]]</li>
  </ul>
  <div data-viz="tamam" data-bolum="60"></div>
  <nav class="ders-gec" aria-label="Entre capítulos">
    <a href="#/dersler/fizyoloji/59">← Capítulo 59 · Sistema nervioso autónomo</a>
    <a href="#/dersler/fizyoloji/ek60">Siguiente: Lección complementaria · Mecanismos periféricos del dolor →</a>
  </nav>
</section>`,
};
