/* Fizyoloji Bölüm 56 · Düz kas (K1 İngilizce baskı s. 249–251).
   Ders metni, sorular ve bileşen açıklamaları bu atlas için yazılmıştır; kitaptan metin, tablo ya da şekil kopyalanmaz.
   Her olgusal bilgi K1 sayfa işaretiyle İngilizce özgün sayfaya bağlıdır. */
VERI.sorular = VERI.sorular || {};
VERI.sorular['fiz56-1'] = {
  no: 1, kok: 'Sobre los tipos y la estructura del músculo liso:', kagit: 'Paper A · fisiología, Capítulo 56', kaynak: '[[K1 s. 249]]',
  onermeler: [
    { t: 'Las células del músculo liso multiunitario se conectan mediante uniones comunicantes y se contraen simultáneamente como una sola lámina.', d: false, n: 'Falso. El músculo liso multiunitario no tiene uniones comunicantes; un único nervio autónomo se ramifica e inerva muchas células por separado. El tipo con uniones comunicantes y contracción simultánea es el músculo liso unitario. [[K1 s. 249]]' },
    { t: 'En el músculo liso unitario, el nervio autónomo inerva una sola célula de la lámina; el potencial de acción se propaga a las células vecinas por las uniones comunicantes.', d: true, n: 'Verdadero. Por eso la lámina se contrae a la vez como una unidad sincitial. [[K1 s. 249]]' },
    { t: 'El músculo liso de la tráquea y del iris es de tipo multiunitario.', d: true, n: 'Verdadero. Las grandes arterias elásticas también son multiunitarias; las vísceras y los demás vasos son unitarios. [[K1 s. 249]]' },
    { t: 'El músculo liso no contiene ni tropomiosina ni troponina.', d: false, n: 'Falso. La tropomiosina está en ambos músculos; lo que falta en el músculo liso es la troponina. [[K1 s. 249]]' },
    { t: 'El músculo liso carece de túbulos T y en su lugar presenta caveolas poco profundas que aumentan la relación superficie/volumen.', d: true, n: 'Verdadero. Las caveolas también facilitan la entrada de Ca²⁺. [[K1 s. 249–250]]' },
  ],
};
VERI.sorular['fiz56-2'] = {
  no: 2, kok: 'Sobre la excitación del músculo liso y el acoplamiento excitación–contracción:', kagit: 'Paper A · fisiología, Capítulo 56', kaynak: '[[K1 s. 250]]',
  onermeler: [
    { t: 'La contracción del músculo liso arterial por estiramiento se llama respuesta miogénica y permite la autorregulación del flujo sanguíneo.', d: true, n: 'Verdadero. En el tubo digestivo, el estiramiento de la pared por el contenido de la luz también puede desencadenar el peristaltismo. [[K1 s. 250]]' },
    { t: 'El número de ciclos de marcapasos por minuto es mayor en el colon que en el duodeno.', d: false, n: 'Falso. Según el libro, en el duodeno ≈ 12 por minuto y en el colon solo 3. [[K1 s. 250]]' },
    { t: 'En el músculo liso, el Ca²⁺ sarcoplásmico inicia la contracción al unirse a la troponina C.', d: false, n: 'Falso. El músculo liso no tiene troponina; el Ca²⁺ se une a la calmodulina. [[K1 s. 250]]' },
    { t: 'El complejo Ca²⁺–calmodulina activa la cinasa de la cadena ligera de la miosina (MLCK); la MLCK fosforila las cadenas ligeras de la miosina.', d: true, n: 'Verdadero. La miosina fosforilada puede formar puentes cruzados con la actina. [[K1 s. 250]]' },
    { t: 'El músculo liso multiunitario, como el unitario, también puede estimularse por actividad de marcapasos y por estiramiento.', d: false, n: 'Falso. Según el libro, el músculo liso multiunitario se estimula solo por impulsos nerviosos, como el músculo esquelético; las vías de marcapasos y de estiramiento son propias del músculo liso unitario. [[K1 s. 250]]' },
  ],
};
VERI.sorular['fiz56-3'] = {
  no: 3, kok: 'Sobre la velocidad de contracción y el ahorro de energía del músculo liso:', kagit: 'Paper A · fisiología, Capítulo 56', kaynak: '[[K1 s. 251]]',
  onermeler: [
    { t: 'La tensión que produce el músculo liso es aproximadamente una décima parte de la del músculo esquelético.', d: false, n: 'Falso. El músculo liso se contrae más despacio, pero la tensión que produce es igual a la del músculo esquelético. [[K1 s. 251]]' },
    { t: 'En el músculo liso la contracción es hasta 10 veces más lenta y dura hasta 30 veces más.', d: true, n: 'Verdadero. El potencial de acción lento, la necesidad de fosforilación y el ciclo lento de los puentes cruzados son las causas. [[K1 s. 251]]' },
    { t: 'Si la miosina se desfosforila mientras está unida a la actina, el puente cruzado permanece en su sitio; esto se llama puente de cerrojo (latch bridge).', d: true, n: 'Verdadero. La tensión se mantiene alta sin gastar más ATP. [[K1 s. 251]]' },
    { t: 'El puente de cerrojo es frecuente en los esfínteres, que deben permanecer activos de forma tónica durante mucho tiempo.', d: true, n: 'Verdadero. El control de los esfínteres es el ejemplo que da el libro. [[K1 s. 251]]' },
    { t: 'La relajación lenta del músculo liso se debe a que, al no haber un RS eficaz, el Ca²⁺ se retira despacio del sarcoplasma.', d: true, n: 'Verdadero. El Ca²⁺ sube despacio y baja despacio. [[K1 s. 251]]' },
  ],
};

const D56_NAV = [
  ['d56-tip', 'Localización y dos tipos'], ['d56-fark', 'Diferencias con el músculo esquelético'], ['d56-uyari', 'Excitación'],
  ['d56-eck', 'Excitación–contracción'], ['d56-hiz', 'Contracción lenta'], ['d56-latch', 'Puente de cerrojo'],
  ['d56-p1', 'Part I'], ['d56-p2', 'Part II'], ['d56-ozet', 'Resumen'],
];

SAYFALAR['dersler/fizyoloji/56'] = {
  grup: 'dersler', eyebrow: 'Fisiología · Parte 4 · Capítulo 56', baslik: 'Músculo liso',
  lede: 'El músculo liso es el músculo involuntario y no estriado de los órganos huecos y los vasos. Usa el mismo ciclo actina–miosina que el músculo esquelético, pero detecta el Ca²⁺ mediante la calmodulina, se contrae despacio y mantiene la tensión mucho tiempo con poco ATP. [[K1 s. 249–251]]',
  html: `
<nav class="wrap ders-nav" aria-label="En este capítulo">${D56_NAV.map(([id, ad], i) => `<button type="button" data-scroll="${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="d56-tip">
  <h2>Localización y dos tipos</h2>
  <p class="intro">El músculo liso es un músculo involuntario y no estriado, inervado por el sistema nervioso autónomo, que se encuentra en la pared de los órganos huecos y los conductos. Según cómo se conectan las células entre sí, se divide en dos tipos. [[K1 s. 249]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Músculo liso unitario y multiunitario</h3></div>
    <div data-viz="f56_tip"></div>
    <p class="viz-cap" aria-live="polite"><b>Unitario.</b> El nervio estimula una sola célula de la lámina; el potencial de acción se propaga con rapidez a las células vecinas por las uniones comunicantes y toda la lámina se contrae a la vez. Pulse «Estimular». [[K1 s. 249]]</p>
    <p class="viz-foot">Esquemático; el número de células y la velocidad de propagación son representativos.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>El músculo liso <b>unitario (single-unit)</b> está en las vísceras y en los vasos, salvo las grandes arterias elásticas. El músculo liso <b>multiunitario (multi-unit)</b> está en las grandes arterias elásticas, la tráquea y el iris; no tiene uniones comunicantes y un único nervio autónomo se ramifica e inerva muchas células por separado, de forma parecida a la unidad motora del músculo esquelético. [[K1 s. 249]]</p>
  </div>
  <div class="tbl-wrap" style="margin-top:12px"><table class="tbl">
    <thead><tr><th>Localización</th><th>Resultado de la contracción del músculo liso</th></tr></thead>
    <tbody>
      <tr><td><b>Útero</b> (en su mayor parte músculo liso)</td><td>Fuerza propulsora en el parto; hemostasia uterina justo después del parto</td></tr>
      <tr><td><b>Arterias</b> (túnica media)</td><td>El radio del vaso disminuye y aumenta la resistencia al flujo</td></tr>
      <tr><td><b>Vía respiratoria</b></td><td>Contracción de los bronquiolos: broncoconstricción</td></tr>
      <tr><td><b>Tubo digestivo</b> (capas longitudinal y circular)</td><td>Segmentación y peristaltismo coordinados: el contenido se mezcla y avanza</td></tr>
    </tbody>
  </table></div>
  <div class="card" style="margin-top:12px"><span class="tag clin">Relevancia clínica</span>
    <p style="margin-top:8px">Si el útero no se contrae después del parto (<b>atonía uterina</b>), no se logra la hemostasia; la atonía es una causa frecuente de hemorragia posparto. [[K1 s. 249]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d56-fark">
  <h2>Diferencias con el músculo esquelético</h2>
  <p class="intro">La célula del músculo liso es pequeña, con un solo núcleo y no estriada; parte de la maquinaria de excitación–contracción del músculo esquelético falta o es débil. [[K1 s. 249]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Dos células, una junto a otra</h3></div>
    <div data-viz="f56_hucre"></div>
    <p class="viz-cap" aria-live="polite"><b>Tamaño.</b> La célula del músculo esquelético es un cilindro grande que recorre todo el músculo; la célula del músculo liso es mucho más pequeña, fusiforme, y se dispone en láminas (sincitio). Toque una característica. [[K1 s. 249]]</p>
    <p class="viz-foot">Esquemático; los tamaños no están a escala.</p>
  </div>
  <div class="tbl-wrap" style="margin-top:16px"><table class="tbl">
    <thead><tr><th></th><th>Músculo esquelético</th><th>Músculo liso</th></tr></thead>
    <tbody>
      <tr><td><b>Célula</b></td><td>Grande, cilíndrica, multinucleada</td><td>Pequeña, fusiforme, con un solo núcleo</td></tr>
      <tr><td><b>Actina / miosina</b></td><td>Ordenadas en sarcómeros: estriado</td><td>Sin sarcómeros: no estriado</td></tr>
      <tr><td><b>Tropomiosina / troponina</b></td><td>Ambas presentes</td><td>Hay tropomiosina, no hay troponina</td></tr>
      <tr><td><b>Invaginación de la membrana</b></td><td>Túbulos T</td><td>Caveolas poco profundas</td></tr>
      <tr><td><b>RS</b></td><td>Desarrollado (Capítulo 54)</td><td>Poco desarrollado</td></tr>
    </tbody>
  </table></div>
  <p class="small muted" style="margin-top:8px">En ambos músculos la función principal es la contracción; la actina forma los filamentos finos y la miosina los gruesos. Las caveolas aumentan la relación superficie/volumen. [[K1 s. 249]]</p>
</section>

<section class="wrap blk ders-sec" id="d56-uyari">
  <h2>Cómo se estimula el músculo liso</h2>
  <p class="intro">Las señales excitadoras despolarizan la membrana y las inhibidoras la hiperpolarizan; si el efecto neto lleva la membrana al potencial umbral, se produce la contracción. El músculo liso multiunitario se estimula solo por el nervio, como el músculo esquelético; el unitario tiene cuatro vías. [[K1 s. 250]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Potencial de membrana: cuatro entradas, un umbral</h3></div>
    <div data-viz="f56_uyari"></div>
    <p class="viz-cap" aria-live="polite"><b>Marcapasos.</b> El potencial de membrana oscila de forma espontánea (onda lenta); en cada pico que supera el umbral aparecen un potencial de acción y una contracción. En el duodeno, ≈ 12 por minuto; en el colon, 3. Elija una entrada. [[K1 s. 250]]</p>
    <p class="viz-foot">Modelo: los valores del potencial de membrana y la forma de la onda son representativos; el libro solo da las frecuencias por minuto.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p><b>Nervio autónomo:</b> el músculo liso unitario suele recibir fibras simpáticas (noradrenalina) y parasimpáticas (acetilcolina); estas dos entradas suelen ser opuestas, una estimula y la otra inhibe. <b>Moléculas circulantes:</b> O₂, CO₂, NO, adrenalina, noradrenalina, histamina, prostaglandinas y serotonina pueden estimular o inhibir. [[K1 s. 250]]</p>
    <p><b>Estiramiento:</b> en las arterias se llama respuesta miogénica y permite la autorregulación del flujo sanguíneo (Capítulo 34); en el intestino, el estiramiento de la pared por el contenido de la luz puede iniciar el peristaltismo. <b>Marcapasos:</b> la membrana de las células intersticiales de Cajal del tubo digestivo se despolariza de forma espontánea, como en el corazón. [[K1 s. 250]]</p>
  </div>
  <div class="note plain" style="margin-top:12px"><b>Nota del Atlas.</b> El libro expresa la frecuencia de la onda lenta como si fuera un número de potenciales de acción. La onda lenta no es un potencial de acción; solo sobre los picos que superan el umbral aparecen potenciales de acción en espiga y contracción.</div>
</section>

<section class="wrap blk ders-sec" id="d56-eck">
  <h2>Acoplamiento excitación–contracción</h2>
  <p class="intro">También en el músculo liso la contracción la provoca el aumento del Ca²⁺ intracelular; pero el Ca²⁺ entra sobre todo desde fuera y se une a la calmodulina en lugar de a la troponina. [[K1 s. 250]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Del Ca²⁺ al puente cruzado, paso a paso</h3></div>
    <div data-viz="f56_eck"></div>
    <p class="viz-cap" aria-live="polite"><b>1 · Propagación.</b> El potencial de acción se propaga con rapidez entre las células por las uniones comunicantes, pero, al no haber túbulos T, no se transmite directamente al interior de la célula. Pulse «Siguiente». [[K1 s. 250]]</p>
    <p class="viz-foot">Corte esquemático de la célula; el número de moléculas es representativo.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>El Ca²⁺ entra por tres tipos de canales: dependientes de voltaje, dependientes de ligando y sensibles al estiramiento. Las caveolas facilitan la entrada al aumentar la superficie; las células con RS funcional liberan Ca²⁺ adicional. [[K1 s. 250]]</p>
    <p>El complejo Ca²⁺–calmodulina actúa por tres vías: la <b>MLCK</b> fosforila las cadenas ligeras de la miosina y esta puede unirse a la actina; el <b>caldesmón</b>, como la troponina en el músculo esquelético, mantiene la tropomiosina sobre el sitio de unión, y la tropomiosina se desplaza cuando el complejo modifica la conformación del caldesmón; la <b>calponina</b> inhibe la actividad ATPasa de la cabeza de miosina y, según el libro, se activa por Ca²⁺–calmodulina o directamente por Ca²⁺. La abundancia de puntos de regulación refleja el gran papel de las hormonas y los neurotransmisores en el músculo liso. [[K1 s. 250–251]]</p>
  </div>
  <div class="note plain" style="margin-top:12px"><b>Nota del Atlas.</b> Para la calponina, la opinión establecida es la contraria: tanto el complejo Ca²⁺–calmodulina como la fosforilación de la calponina eliminan la inhibición que la calponina ejerce sobre la ATPasa. Es decir, cuando aumenta el Ca²⁺, la calponina frena menos la contracción.</div>
</section>

<section class="wrap blk ders-sec" id="d56-hiz">
  <h2>El mismo ciclo, contracción más lenta</h2>
  <p class="intro">El ciclo de los puentes cruzados es el mismo que en el músculo esquelético: el ATP se une a la cabeza de miosina, se hidroliza, sigue el golpe de fuerza, se liberan ADP y fosfato inorgánico y se une un nuevo ATP (Capítulo 54). La diferencia está en la velocidad. [[K1 s. 251]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Curso temporal de una sola contracción</h3></div>
    <div data-viz="f56_zaman"></div>
    <p class="viz-cap" aria-live="polite"><b>Comparación.</b> El músculo liso se contrae hasta 10 veces más despacio y la contracción dura hasta 30 veces más; la tensión máxima es igual a la del músculo esquelético. Pulse «Reproducir». [[K1 s. 251]]</p>
    <p class="viz-foot">Modelo: el eje del tiempo es cualitativo; las proporciones proceden de los límites superiores del libro, «hasta 10 veces» y «hasta 30 veces».</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>La contracción es lenta por tres motivos: el potencial de acción es lento y prolongado, por lo que el Ca²⁺ sube despacio y baja despacio; la miosina debe fosforilarse mediante una enzima antes de unirse a la actina; y el ciclo de los puentes cruzados también es lento. La relajación también es lenta, porque sin un RS eficaz el Ca²⁺ se retira despacio del sarcoplasma. [[K1 s. 251]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d56-latch">
  <h2>Ahorro de energía: el puente de cerrojo</h2>
  <p class="intro">El músculo liso debe mantener la tensión durante mucho tiempo y con poca energía; lo consigue contrayéndose despacio y formando el puente de cerrojo. [[K1 s. 251]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>La fosforilación baja, la tensión permanece</h3></div>
    <div data-viz="f56_latch"></div>
    <p class="viz-cap" aria-live="polite"><b>Ciclo.</b> La miosina fosforilada se une a la actina, tira, se separa; cada ciclo gasta un ATP. Pulse «Desfosforilar». [[K1 s. 251]]</p>
    <p class="viz-foot">Esquemático; los valores de ATP y tensión son representativos.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>La contracción lenta ahorra energía: la potencia de la contracción es el producto de la fuerza por la velocidad. Si la miosina se desfosforila mientras está unida a la actina, el puente cruzado permanece en su sitio: <b>puente de cerrojo</b> (latch bridge). La tensión se mantiene alta sin gastar más ATP; es frecuente en los esfínteres, que deben permanecer activos de forma tónica durante mucho tiempo. [[K1 s. 251]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d56-p1">
  <h2>En Part I</h2>
  <p class="intro">Temas que se preguntan en MTF: la localización de los dos tipos y la diferencia en las uniones comunicantes, las diferencias estructurales con el músculo esquelético (troponina, túbulo T, caveola, RS), las cuatro vías de excitación del músculo liso unitario y las frecuencias de la onda lenta, los canales de Ca²⁺, la calmodulina, la MLCK, el caldesmón y la calponina, la velocidad de contracción y el puente de cerrojo. Las preguntas siguientes se han escrito para este atlas.</p>
  <div class="viz"><div data-viz="mtf" data-q="fiz56-1"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="fiz56-2"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="fiz56-3"></div></div>
</section>

<section class="wrap blk ders-sec" id="d56-p2">
  <h2>En Part II (SOE 1)</h2>
  <div class="card soe-soru"><span class="tag basic">Pregunta de apertura · ejemplo</span><p style="margin-top:10px;font-size:18px"><b>«¿En qué se diferencia el músculo liso del músculo esquelético? Explique el acoplamiento excitación–contracción en el músculo liso y cómo mantienen los esfínteres la tensión con poca energía.»</b></p><p class="small muted" style="margin-top:6px">Pregunta escrita para este atlas, similar a una apertura de SOE 1. Tiempo de preparación: 10 minutos.</p></div>
  <h3 style="margin:18px 0 10px">Esquema de respuesta</h3>
  <ol class="iskelet">
    <li><b>Definición y localización.</b> Inervación autónoma, involuntario, no estriado; útero, arterias, vía respiratoria, tubo digestivo. Clínica: la atonía uterina causa hemorragia posparto. [[K1 s. 249]]</li>
    <li><b>Dos tipos.</b> Unitario: vísceras y la mayoría de los vasos, uniones comunicantes, contracción simultánea. Multiunitario: grandes arterias elásticas, tráquea, iris; sin uniones comunicantes, parecido a la unidad motora. [[K1 s. 249]]</li>
    <li><b>Diferencias estructurales.</b> Célula pequeña, fusiforme y mononucleada; sin sarcómeros ni troponina, con tropomiosina; caveolas en lugar de túbulo T; RS poco desarrollado. [[K1 s. 249]]</li>
    <li><b>Excitación.</b> Si la despolarización neta alcanza el umbral, hay contracción. Unitario: nervio autónomo (simpático/parasimpático, opuestos), moléculas circulantes, estiramiento (respuesta miogénica, peristaltismo), marcapasos (células de Cajal; duodeno ≈ 12/min, colon 3/min). [[K1 s. 250]]</li>
    <li><b>Acoplamiento excitación–contracción.</b> El Ca²⁺ entra por canales dependientes de voltaje, de ligando y sensibles al estiramiento; la contribución del RS es escasa. Ca²⁺–calmodulina → MLCK (fosforilación de la cadena ligera), caldesmón (la tropomiosina se desplaza), calponina (inhibición de la ATPasa). [[K1 s. 250]]</li>
    <li><b>Velocidad.</b> El mismo ciclo de puentes cruzados. La contracción es hasta 10 veces más lenta y dura hasta 30 veces más, con la misma tensión. Causas: potencial de acción lento y cambios lentos en la concentración de Ca²⁺, necesidad de fosforilación, ciclo lento; la relajación depende de la retirada lenta del Ca²⁺. [[K1 s. 251]]</li>
    <li><b>Economía de energía.</b> Potencia = fuerza × velocidad: la contracción lenta consume poca energía. Puente de cerrojo: la miosina desfosforilada mientras está unida permanece en su sitio y la tensión se mantiene sin gastar ATP; esfínteres. [[K1 s. 251]]</li>
  </ol>
  <div class="cols" style="margin-top:16px">
    <div class="note"><b>Dibuje.</b> La guía recomienda empezar la respuesta con un diagrama [[S6 s. 11]]. Dibuje una célula de músculo liso: caveolas y tres tipos de canales de Ca²⁺ en la membrana, un RS pequeño en el interior. Añada las flechas Ca²⁺ → calmodulina → MLCK → miosina fosforilada → actina, y a un lado las ramas del caldesmón y la calponina. Debajo, dibuje las curvas de tensión–tiempo del músculo esquelético y del liso: misma tensión máxima, con una contracción más lenta y prolongada en el músculo liso. [[K1 s. 250–251]]</div>
    <div class="note plain"><b>Posibles preguntas adicionales.</b> ¿Qué cumple la función de la troponina en el músculo liso? ¿Qué es la respuesta miogénica en las arterias? ¿Dónde se encuentran el músculo liso unitario y el multiunitario? ¿Por qué se relaja despacio el músculo liso? ¿Por qué el puente de cerrojo no gasta ATP? Todas las respuestas están en los apartados anteriores. [[K1 s. 249–251]]</div>
  </div>
</section>

<section class="wrap blk ders-sec" id="d56-ozet">
  <h2>Resumen</h2>
  <ul class="ozet">
    <li>El músculo liso unitario se contrae de forma sincronizada gracias a las uniones comunicantes; en el multiunitario, a cada célula llega una rama nerviosa. [[K1 s. 249]]</li>
    <li>El músculo liso no tiene sarcómeros, troponina ni túbulo T; tiene caveolas y el RS es débil. [[K1 s. 249]]</li>
    <li>El músculo liso unitario se estimula por el nervio, las moléculas circulantes, el estiramiento y el marcapasos; el multiunitario, solo por el nervio. [[K1 s. 250]]</li>
    <li>El Ca²⁺ entra sobre todo desde fuera y se une a la calmodulina; actúa mediante la MLCK, el caldesmón y la calponina. [[K1 s. 250]]</li>
    <li>La contracción es hasta 10 veces más lenta y hasta 30 veces más prolongada; la tensión es igual a la del músculo esquelético. [[K1 s. 251]]</li>
    <li>El puente de cerrojo mantiene la tensión sin gastar ATP; así funcionan los esfínteres. [[K1 s. 251]]</li>
    <li>La atonía uterina es una causa frecuente de hemorragia posparto. [[K1 s. 249]]</li>
  </ul>
  <div data-viz="tamam" data-bolum="56"></div>
  <nav class="ders-gec" aria-label="Entre capítulos">
    <a href="#/dersler/fizyoloji/ek55">← Lección complementaria · Reflejos medulares, tono muscular y postura</a>
    <a href="#/dersler/fizyoloji/57">Siguiente: Capítulo 57 · Músculo cardiaco →</a>
  </nav>
</section>`,
};
