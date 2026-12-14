/* Fizyoloji Bölüm 44 · Nöronun yapısı ve işlevi (K1 İngilizce baskı s. 189–191).
   Ders metni, sorular ve bileşen açıklamaları bu atlas için yazılmıştır; kitaptan metin, tablo ya da şekil kopyalanmaz.
   Her olgusal bilgi K1 sayfa işaretiyle İngilizce özgün sayfaya bağlıdır. */
VERI.sorular = VERI.sorular || {};
VERI.sorular['fiz44-1'] = {
  no: 1, kok: 'Sobre las funciones del sistema nervioso y la transmisión de señales:', kagit: 'Paper A · fisiología, capítulo 44', kaynak: '[[K1 s. 189]]',
  onermeler: [
    { t: 'Las tres funciones básicas del sistema nervioso son la entrada sensitiva, la integración y la salida motora.', d: true, n: 'Verdadero. Los receptores detectan el cambio y generan un potencial de acción, el SNC procesa la entrada y toma la decisión, y las neuronas transmiten la señal a músculos y glándulas. [[K1 s. 189]]' },
    { t: 'La secreción de saliva no requiere salida motora, porque es una secreción glandular.', d: false, n: 'Falso. Incluso la secreción de saliva requiere contracción del músculo liso; la salida motora es la única vía de interacción con el medio externo. [[K1 s. 189]]' },
    { t: 'En los nervios mielinizados gruesos la velocidad de conducción puede alcanzar 120 m/s.', d: true, n: 'Verdadero. La conducción a lo largo del axón es relativamente rápida; el paso por la sinapsis química es más lento. [[K1 s. 189]]' },
    { t: 'El paso por una sinapsis química es más rápido que la conducción a lo largo del axón.', d: false, n: 'Falso. Es al revés: la conducción nerviosa es relativamente rápida y la transmisión por la sinapsis química es más lenta. [[K1 s. 189]]' },
    { t: 'La transmisión de la señal endocrina es mucho más lenta que la nerviosa, porque la hormona se transporta por la circulación hasta el órgano diana.', d: true, n: 'Verdadero. El cerebro sintetiza hormonas y las libera a la circulación; el tiempo de transporte enlentece la señal endocrina. [[K1 s. 189]]' },
  ],
};
VERI.sorular['fiz44-2'] = {
  no: 2, kok: 'Sobre la estructura de la neurona y los tipos de neuronas:', kagit: 'Paper A · fisiología, capítulo 44', kaynak: '[[K1 s. 189–190]]',
  onermeler: [
    { t: 'El potencial de acción suele originarse primero en las dendritas, porque es allí donde se reciben las entradas.', d: false, n: 'Falso. Aunque la entrada llegue por las dendritas, el potencial de acción suele originarse primero en el cono axónico: allí la densidad de canales de Na⁺ dependientes de voltaje es máxima y el umbral es el más bajo. [[K1 s. 189]]' },
    { t: 'En el sistema nervioso periférico la mielina la producen las células de Schwann y en el SNC, los oligodendrocitos.', d: true, n: 'Verdadero. La mielina está formada por varias capas de lípidos y proteínas que actúan como aislante eléctrico y acelera la conducción. [[K1 s. 189]]' },
    { t: 'Los grupos de cuerpos celulares se llaman ganglios en el SNC y núcleos en el SNP.', d: false, n: 'Falso. Es al revés: núcleo en el SNC y ganglio en el SNP. Los cuerpos celulares forman la sustancia gris y los axones mielinizados, la sustancia blanca. [[K1 s. 189]]' },
    { t: 'Las células piramidales tienen un cuerpo redondo y pocas dendritas; se encuentran en el cerebelo.', d: false, n: 'Falso. El cuerpo de la célula piramidal es triangular (de ahí su nombre), con un único axón y numerosas dendritas; con ellas integra muchas señales aferentes. Se encuentra en la corteza cerebral y el hipocampo. [[K1 s. 190]]' },
    { t: 'Las células amacrinas de la retina son un ejemplo de neurona anaxónica.', d: true, n: 'Verdadero. En la neurona anaxónica no se distinguen el axón y las dendritas. [[K1 s. 190]]' },
  ],
};
VERI.sorular['fiz44-3'] = {
  no: 3, kok: 'Sobre las divisiones del sistema nervioso y las capas del nervio periférico:', kagit: 'Paper A · fisiología, capítulo 44', kaynak: '[[K1 s. 191]]',
  onermeler: [
    { t: 'Cada fascículo está rodeado por endoneuro.', d: false, n: 'Falso. El endoneuro rodea cada fibra nerviosa; el perineuro rodea el fascículo y el epineuro rodea todo el nervio y sus vasos. [[K1 s. 191]]' },
    { t: 'Las neuronas motoras somáticas están bajo control voluntario y suelen ser multipolares.', d: true, n: 'Verdadero. Reciben señales a través de numerosas dendritas y conducen el potencial de acción resultante hasta el músculo esquelético a través de un único axón. [[K1 s. 191]]' },
    { t: 'Las células de Renshaw son interneuronas excitadoras.', d: false, n: 'Falso. Las células de Renshaw son interneuronas inhibidoras simples. [[K1 s. 191]]' },
    { t: 'El sistema nervioso entérico funciona con relativa independencia del SNC, pero el cerebro puede influir en él a través de neuronas autónomas.', d: true, n: 'Verdadero. Por eso al sistema entérico a veces se le llama «segundo cerebro». [[K1 s. 191]]' },
    { t: 'Para llegar al axón, el anestésico local debe atravesar, de fuera adentro, el epineuro, el perineuro y el endoneuro.', d: true, n: 'Verdadero. Las capas de tejido conjuntivo separan y aíslan los axones; para actuar, el anestésico local debe difundirse a través de las tres. [[K1 s. 191]]' },
  ],
};

const D44_NAV = [
  ['d44-islev', 'Funciones'], ['d44-yapi', 'Estructura de la neurona'], ['d44-tip', 'Tipos de neuronas'],
  ['d44-bolum', 'Divisiones'], ['d44-sinir', 'Nervio periférico'],
  ['d44-p1', 'Part I'], ['d44-p2', 'Part II'], ['d44-ozet', 'Resumen'],
];

SAYFALAR['dersler/fizyoloji/44'] = {
  grup: 'dersler', eyebrow: 'Fisiología · Parte 4 · Neurofisiología · Capítulo 44', baslik: 'Estructura y función de la neurona',
  lede: 'El sistema nervioso es una red compleja formada por células especializadas llamadas neuronas, que coordina y controla los demás sistemas orgánicos. Este capítulo describe las partes de la neurona, los tipos de neuronas, las divisiones del sistema nervioso y las capas del nervio periférico. [[K1 s. 189]]',
  html: `
<nav class="wrap ders-nav" aria-label="En este capítulo">${D44_NAV.map(([id, ad], i) => `<button type="button" data-scroll="${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="d44-islev">
  <h2>Funciones del sistema nervioso y vías de señalización</h2>
  <p class="intro">El sistema nervioso tiene tres tareas básicas: entrada sensitiva, integración y salida motora; las neuronas las llevan a cabo con dos tipos de señal, la nerviosa y la endocrina. [[K1 s. 189]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Del estímulo a la respuesta: tres funciones y dos vías de señalización</h3></div>
    <div data-viz="f44_sinyal"></div>
    <p class="viz-cap" aria-live="polite"><b>Entrada sensitiva.</b> El receptor detecta un cambio del medio interno o externo y genera un potencial de acción; la señal llega al encéfalo y a la médula espinal, es decir, al sistema nervioso central (SNC). Avance paso a paso o inicie una carrera entre la vía nerviosa y la endocrina. [[K1 s. 189]]</p>
    <p class="viz-foot">Esquemático; solo los 120 m/s proceden del libro [[K1 s. 189]]; los demás tiempos solo muestran las diferencias relativas.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>El SNC procesa la entrada y toma la decisión según esa integración. La salida motora lleva el potencial de acción a músculos y glándulas; es la única vía de interacción con el medio externo, ya que incluso la secreción de saliva requiere contracción del músculo liso. Por eso la mayor parte del sistema nervioso se dedica a producir movimiento. [[K1 s. 189]]</p>
    <p><b>En la vía nerviosa</b> el potencial de acción se conduce desde el cuerpo de la neurona presináptica hasta su extremo y luego pasa, por una sinapsis eléctrica o química, a la célula postsináptica (neurona, célula muscular o glandular). La conducción a lo largo del axón es rápida (hasta 120 m/s en los nervios mielinizados gruesos); la sinapsis química es más lenta. <b>En la vía endocrina</b> el cerebro sintetiza una hormona y la libera a la circulación; como se transporta por la sangre, esta vía es mucho más lenta. [[K1 s. 189]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d44-yapi">
  <h2>Estructura de la neurona</h2>
  <p class="intro">La neurona es la unidad funcional del sistema nervioso; aunque difieran los detalles, toda neurona tiene cuerpo celular, dendritas, axón y terminal axónico. [[K1 s. 189–190]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Estimule una neurona: la entrada llega a la dendrita y el potencial de acción nace en el cono axónico</h3></div>
    <div data-viz="f44_noron"></div>
    <p class="viz-cap" aria-live="polite"><b>Dendritas.</b> Son prolongaciones ramificadas; reciben las señales que llegan de otras neuronas por las sinapsis y las conducen hacia el cuerpo celular. Toque una parte o siga la señal con «Estimular». [[K1 s. 189]]</p>
    <p class="viz-foot">Neurona esquemática (partes de la Figura 44.1 [[K1 s. 190]]); las proporciones y las velocidades no están a escala.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p><b>El cuerpo celular</b> contiene, como las demás células, citoplasma, núcleo y orgánulos; aquí se realizan la síntesis de proteínas y la producción de ATP. La neurona madura carece del centriolo necesario para la división celular, por lo que no puede entrar en mitosis. Los cuerpos forman la sustancia gris del encéfalo y la médula espinal; los grupos de cuerpos se llaman núcleos en el SNC y ganglios en el sistema nervioso periférico (SNP). [[K1 s. 189]]</p>
    <p><b>El axón</b> es la prolongación larga que sale del cuerpo; el potencial de acción nace en el cono axónico y se conduce alejándose del cuerpo. El cono es el punto de umbral más bajo de la célula, por su alta densidad de canales de Na⁺ dependientes de voltaje. El axón puede ser amielínico o mielinizado: la mielina la producen las células de Schwann en el SNP y los oligodendrocitos en el SNC. Formada por varias capas aislantes de lípidos y proteínas, la mielina acelera la conducción (capítulo 52); el lípido da su color a la sustancia blanca. En el terminal axónico la neurona se conecta con otra célula mediante una sinapsis; en la neurona motora esta sinapsis es la unión neuromuscular. [[K1 s. 189]]</p>
  </div>
  <div class="note plain" style="margin-top:12px"><b>Nota del Atlas.</b> Las neuronas maduras también tienen centriolo (como cuerpo basal del cilio primario). Que no se dividan se atribuye no a la ausencia de centriolo, sino a que han salido de forma permanente del ciclo celular (son posmitóticas).</div>
</section>

<section class="wrap blk ders-sec" id="d44-tip">
  <h2>Tipos de neuronas</h2>
  <p class="intro">Las mismas partes, dispuestas de formas distintas, dan lugar a diferentes morfologías neuronales; el libro enumera seis clases. [[K1 s. 190]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Seis clases de neuronas: ¿qué forma tienen y dónde se encuentran?</h3></div>
    <div data-viz="f44_tipler"></div>
    <p class="viz-cap" aria-live="polite"><b>Multipolar.</b> Las dendritas entran directamente en el cuerpo celular sin unirse. El ejemplo clásico es la neurona motora. Seleccione una clase. [[K1 s. 190]]</p>
    <p class="viz-foot">Dibujos esquemáticos (a los cuatro tipos de la Figura 44.2 se añadieron la unipolar y la anaxónica [[K1 s. 190]]).</p>
  </div>
  <div class="tbl-wrap" style="margin-top:14px">
    <table class="tbl">
      <thead><tr><th>Clase</th><th>Forma</th><th>Ejemplo</th></tr></thead>
      <tbody>
        <tr><td>Unipolar</td><td>Un solo axón sale del cuerpo</td><td>Poco frecuente en el ser humano; cóclea</td></tr>
        <tr><td>Bipolar</td><td>Cuerpo entre las dendritas y el axón</td><td>Retina, neuronas olfatorias</td></tr>
        <tr><td>Seudounipolar</td><td>Origen bipolar; cuerpo desplazado hacia un lado, cerca de la mitad del axón</td><td>La mayoría de las neuronas sensitivas</td></tr>
        <tr><td>Multipolar</td><td>Las dendritas entran en el cuerpo sin unirse</td><td>Neurona motora</td></tr>
        <tr><td>Anaxónica</td><td>No se distinguen axón y dendrita; gran arborización unida al cuerpo</td><td>Célula amacrina de la retina</td></tr>
        <tr><td>Piramidal</td><td>Cuerpo triangular, un axón, muchas dendritas: integra numerosas señales aferentes</td><td>Corteza cerebral, hipocampo</td></tr>
      </tbody>
    </table>
  </div>
  <div class="note plain" style="margin-top:12px"><b>Nota del Atlas.</b> Las neuronas del ganglio espiral coclear suelen clasificarse como bipolares; en el ser humano las neuronas verdaderamente unipolares son muy raras.</div>
</section>

<section class="wrap blk ders-sec" id="d44-bolum">
  <h2>Divisiones del sistema nervioso</h2>
  <p class="intro">El sistema nervioso funciona como un todo, pero tradicionalmente se divide en SNC y SNP. [[K1 s. 191]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>SNC y SNP: ¿qué hace cada célula?</h3></div>
    <div data-viz="f44_harita"></div>
    <p class="viz-cap" aria-live="polite"><b>Encéfalo.</b> Es el lugar de integración de alto nivel de las entradas sensitivas, la salida motora, el pensamiento y el aprendizaje. Toque un recuadro del mapa. [[K1 s. 191]]</p>
    <p class="viz-foot">Mapa esquemático de clasificación; el dibujo del cuerpo no está a escala.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p><b>SNC.</b> La médula espinal contiene las vías sensitivas y motoras largas que llevan información entre la periferia y el SNC, y redes de integración locales. Dentro del SNC las interneuronas conectan las neuronas entre sí; como ejemplos, el libro cita las células de Renshaw (interneuronas inhibidoras simples), las multipolares y las piramidales. [[K1 s. 191]]</p>
    <p><b>SNP.</b> Las neuronas sensitivas (aferentes) llevan al SNC información del medio externo y de los órganos internos; la mayoría son seudounipolares, con el cuerpo en una prolongación junto al axón, en el ganglio de la raíz dorsal. Las neuronas motoras somáticas (eferentes) están bajo control voluntario y suelen ser multipolares: reciben señales a través de numerosas dendritas y conducen el potencial de acción por un único axón hasta el músculo esquelético. Las neuronas entéricas forman una extensa red que rodea el tubo digestivo; como funciona con relativa independencia del SNC, también se le llama «segundo cerebro», aunque el cerebro puede influir en ella mediante neuronas autónomas. Las neuronas autónomas regulan las «tareas de mantenimiento» básicas de los órganos internos y las respuestas de emergencia; actúan de forma involuntaria y se dividen en simpáticas y parasimpáticas (capítulo 59). [[K1 s. 191]]</p>
  </div>
  <div class="note plain" style="margin-top:12px"><b>Nota del Atlas.</b> Las células piramidales suelen ser neuronas de proyección que envían axones a regiones lejanas y no se consideran interneuronas; además, «multipolar» es el nombre de una forma, no de una función.</div>
</section>

<section class="wrap blk ders-sec" id="d44-sinir">
  <h2>Capas del nervio periférico y anestésico local</h2>
  <p class="intro">El nervio periférico es un haz formado por numerosos axones; el tejido conjuntivo separa físicamente los axones y los aísla eléctricamente, lo que da una estructura en capas parecida a la de una cebolla. [[K1 s. 191]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Sección del nervio: ¿qué capas atraviesa el anestésico local hasta llegar al axón?</h3></div>
    <div data-viz="f44_katman"></div>
    <p class="viz-cap" aria-live="polite"><b>Epineuro.</b> Es la capa externa gruesa del nervio; rodea en conjunto los fascículos y sus vasos sanguíneos. Con «Inyectar» observe cómo se difunde el anestésico local hacia el interior, o toque una capa. [[K1 s. 191]]</p>
    <p class="viz-foot">Sección esquemática; los grosores de las capas y el tiempo de difusión son representativos.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>De fuera adentro: el <b>epineuro</b> rodea los fascículos y sus vasos; el <b>perineuro</b> agrupa numerosas fibras nerviosas en haces llamados fascículos y los sostiene; el <b>endoneuro</b> es el tejido conjuntivo fino que rodea cada fibra nerviosa. La mielina de la célula de Schwann envuelve el axón mielinizado; el axón rodeado por su vaina de mielina suele llamarse fibra nerviosa. [[K1 s. 191]]</p>
    <p>Consecuencia clínica: para actuar sobre los axones, el anestésico local debe difundirse a través de estas tres capas, por este orden: epineuro, perineuro y endoneuro. [[K1 s. 191]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d44-p1">
  <h2>En Part I</h2>
  <p class="intro">Lo que se pregunta en las MTF: las tres funciones del sistema nervioso, la velocidad de la señal nerviosa y endocrina (120 m/s, retraso sináptico), las partes de la neurona, el umbral más bajo del cono axónico, las células que producen la mielina, sustancia gris y blanca, núcleo y ganglio, las seis clases de neuronas y sus ejemplos, los tipos celulares del SNC y el SNP, la célula de Renshaw, el sistema entérico y las tres capas del nervio periférico. Las preguntas siguientes se han escrito para este atlas.</p>
  <div class="viz"><div data-viz="mtf" data-q="fiz44-1"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="fiz44-2"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="fiz44-3"></div></div>
</section>

<section class="wrap blk ders-sec" id="d44-p2">
  <h2>En Part II (SOE 1)</h2>
  <div class="card soe-soru"><span class="tag basic">Pregunta de apertura · ejemplo</span><p style="margin-top:10px;font-size:18px"><b>«¿Puede dibujar una neurona típica y explicar sus partes? En un bloqueo nervioso periférico, ¿qué capas atraviesa el anestésico local para llegar al axón?»</b></p><p class="small muted" style="margin-top:6px">Pregunta escrita para este atlas, similar a la apertura de un SOE 1. Tiempo de preparación: 10 minutos.</p></div>
  <h3 style="margin:18px 0 10px">Esquema de respuesta</h3>
  <ol class="iskelet">
    <li><b>Marco.</b> La neurona es la unidad funcional del sistema nervioso; este recibe información sensitiva, la integra y genera una salida motora, y utiliza señales nerviosas y endocrinas. [[K1 s. 189]]</li>
    <li><b>Cuerpo celular.</b> Núcleo, orgánulos; síntesis de proteínas y ATP. Sin centriolo, no hay mitosis (según el libro). Sustancia gris; núcleo en el SNC, ganglio en el SNP. [[K1 s. 189]]</li>
    <li><b>Dendrita y axón.</b> La dendrita lleva la entrada sináptica al cuerpo; el potencial de acción nace en el cono axónico, rico en canales de Na⁺, y se conduce alejándose del cuerpo. Mielina: células de Schwann en el SNP, oligodendrocitos en el SNC; acelera la conducción (hasta 120 m/s) y forma la sustancia blanca. [[K1 s. 189]]</li>
    <li><b>Terminal axónico.</b> Se conecta con otra célula mediante una sinapsis; en la neurona motora, la unión neuromuscular. La sinapsis química es más lenta que la conducción axonal. [[K1 s. 189]]</li>
    <li><b>Tipos de neuronas.</b> Unipolar, bipolar (retina, olfato), seudounipolar (la mayoría de las neuronas sensitivas, ganglio de la raíz dorsal), multipolar (neurona motora), anaxónica (amacrina), piramidal (corteza, hipocampo). [[K1 s. 190–191]]</li>
    <li><b>Nervio periférico.</b> De fuera adentro, epineuro (fascículos y vasos), perineuro (fascículo), endoneuro (fibra individual); el anestésico local debe atravesar las tres capas. [[K1 s. 191]]</li>
  </ol>
  <div class="cols" style="margin-top:16px">
    <div class="note"><b>Dibuje.</b> La guía recomienda empezar la respuesta con un diagrama [[S6 s. 11]]. A la izquierda dibuje un cuerpo con dendritas, el cono axónico, el axón mielinizado con la vaina interrumpida por los nódulos de Ranvier y los botones terminales; indique con una flecha la dirección del potencial de acción. A su derecha añada una sección de nervio periférico: el anillo externo es el epineuro, dentro los fascículos rodeados por perineuro y, dentro del fascículo, las fibras con su endoneuro. [[K1 s. 190–191]]</div>
    <div class="note plain"><b>Posibles preguntas adicionales.</b> ¿Por qué el potencial de acción empieza en el cono axónico y no en la dendrita? ¿Qué células producen la mielina? ¿De dónde procede el color de las sustancias gris y blanca? ¿De qué tipo es la neurona sensitiva y dónde está su cuerpo? ¿Por qué se llama «segundo cerebro» al sistema entérico? Todas las respuestas están en las secciones anteriores. [[K1 s. 189–191]]</div>
  </div>
</section>

<section class="wrap blk ders-sec" id="d44-ozet">
  <h2>Resumen</h2>
  <ul class="ozet">
    <li>Tres funciones: entrada sensitiva → integración en el SNC → salida motora a músculos y glándulas; la salida motora es la única vía de interacción con el medio externo. [[K1 s. 189]]</li>
    <li>La señal nerviosa es rápida (hasta 120 m/s en el nervio mielinizado), la sinapsis química es más lenta y la señal endocrina, mucho más lenta. [[K1 s. 189]]</li>
    <li>Cuerpo: síntesis y ATP, sin mitosis; sustancia gris; núcleo en el SNC, ganglio en el SNP. [[K1 s. 189]]</li>
    <li>El potencial de acción nace en el cono axónico, de umbral más bajo; la mielina (Schwann/oligodendrocito) acelera la conducción y forma la sustancia blanca; el terminal de la neurona motora es la unión neuromuscular. [[K1 s. 189]]</li>
    <li>Seis clases: unipolar, bipolar, seudounipolar (la mayoría sensitivas), multipolar (motora), anaxónica (amacrina), piramidal (corteza). [[K1 s. 190]]</li>
    <li>SNP: neuronas sensitivas (aferentes), motoras somáticas (eferentes, voluntarias), entéricas («segundo cerebro») y autónomas (involuntarias; simpáticas, parasimpáticas); la célula de Renshaw es una interneurona inhibidora. [[K1 s. 191]]</li>
    <li>Capas del nervio, de fuera adentro: epineuro, perineuro, endoneuro; el anestésico local atraviesa las tres. [[K1 s. 191]]</li>
  </ul>
  <div data-viz="tamam" data-bolum="44"></div>
  <nav class="ders-gec" aria-label="Entre capítulos">
    <a href="#/dersler/fizyoloji/43">← Capítulo 43 · Pruebas de esfuerzo</a>
    <a href="#/dersler/fizyoloji/45">Siguiente: Capítulo 45 · Encéfalo →</a>
  </nav>
</section>`,
};
