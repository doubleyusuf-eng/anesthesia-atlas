/* Fizyoloji Ek ders (Bölüm 55 ardından) · Omurilik refleksleri, kas tonusu ve postür
   (K2 = Kam & Power, Principles of Physiology for the Anaesthetist, 3. baskı, İngilizce özgün s. 62–63).
   Ders metni, sorular ve bileşen açıklamaları bu atlas için yazılmıştır; kitaptan metin, tablo ya da şekil kopyalanmaz.
   Her olgusal bilgi kaynak sayfa işaretiyle özgün sayfaya bağlıdır. Bileşen tarifleri: docs/tasarim/fizek55.md */
VERI.sorular = VERI.sorular || {};
VERI.sorular['fizek55-1'] = {
  no: 1, kok: 'Sobre los circuitos reflejos de la médula espinal:', kagit: 'Paper A · fisiología, Lección complementaria · tras el Capítulo 55', kaynak: '[[K2 s. 62]]',
  onermeler: [
    { t: 'Las motoneuronas α tienen unos 5 μm de diámetro y conducen más lentamente que las motoneuronas γ.', d: false, n: 'Falso. Las motoneuronas α miden ≈ 14 μm de diámetro y conducen rápido; las que miden ≈ 5 μm y conducen más lentamente son las motoneuronas γ. [[K2 s. 62]]' },
    { t: 'La célula de Renshaw recibe colaterales de los axones de las motoneuronas y, a través de su propio axón, inhibe a esas mismas motoneuronas o a las vecinas.', d: true, n: 'Verdadero. La célula de Renshaw es una interneurona inhibidora especial que recibe impulsos de la propia motoneurona e inhibe a esta o a las vecinas. [[K2 s. 62]]' },
    { t: 'El período latente de una respuesta refleja se debe al retraso sináptico.', d: true, n: 'Verdadero. Junto con la especificidad del estímulo y la facilitación espacial o temporal, el período latente debido al retraso sináptico es una característica de los reflejos. [[K2 s. 62]]' },
    { t: 'Las interneuronas de la médula espinal tienen baja excitabilidad y no muestran descarga espontánea.', d: false, n: 'Falso. Las interneuronas son muy excitables y su frecuencia de descarga espontánea puede ser alta. [[K2 s. 62]]' },
    { t: 'La vía eferente final común del arco reflejo es la motoneurona que va al órgano efector.', d: true, n: 'Verdadero. La información que llega por el receptor y la neurona aferente se integra en la médula con las interneuronas; la única vía de salida es la motoneurona hacia el efector. [[K2 s. 62]]' },
  ],
};
VERI.sorular['fizek55-2'] = {
  no: 2, kok: 'Sobre el reflejo de estiramiento (miotático) y la reacción de alargamiento:', kagit: 'Paper A · fisiología, Lección complementaria · tras el Capítulo 55', kaynak: '[[K2 s. 62]]',
  onermeler: [
    { t: 'Las aferentes Ia hacen sinapsis en la médula con las motoneuronas del músculo estirado y de los músculos sinergistas.', d: true, n: 'Verdadero. Por eso los impulsos Ia contraen tanto el músculo estirado como sus sinergistas. [[K2 s. 62]]' },
    { t: 'El músculo antagonista se relaja por la sinapsis inhibidora directa de la aferente Ia con la motoneurona antagonista.', d: false, n: 'Falso. Las colaterales Ia hacen sinapsis con una interneurona inhibidora; esta interneurona inhibe al antagonista (inhibición recíproca). [[K2 s. 62]]' },
    { t: 'El componente fásico del reflejo de estiramiento es débil y prolongado, y nace de las fibras secundarias (tipo II).', d: false, n: 'Falso. El componente fásico es breve e intenso y nace de las fibras primarias (Ia); el componente débil y prolongado es el tónico, que nace de las fibras de tipo II. [[K2 s. 62]]' },
    { t: 'En la reacción de alargamiento, la fuerza que genera el músculo al contraerse es el estímulo de su propia relajación.', d: true, n: 'Verdadero. En una contracción fuerte se inhibe la motoneurona α y se protegen las fibras musculares del daño; la reacción también puede participar en la regulación de la tensión durante la actividad muscular normal. [[K2 s. 62]]' },
    { t: 'La latencia del reflejo de estiramiento es larga porque la vía es polisináptica.', d: false, n: 'Falso. La vía es monosináptica; por eso la latencia es corta. [[K2 s. 62]]' },
  ],
};
VERI.sorular['fizek55-3'] = {
  no: 3, kok: 'Sobre el reflejo de retirada, el tono muscular y la postura:', kagit: 'Paper A · fisiología, Lección complementaria · tras el Capítulo 55', kaynak: '[[K2 s. 62–63]]',
  onermeler: [
    { t: 'Los receptores del reflejo de retirada son las terminaciones aferentes primarias de los husos musculares.', d: false, n: 'Falso. Los nociceptores se encuentran en las terminaciones nerviosas libres de las fibras Aδ y C; la retirada es un reflejo cutáneo. [[K2 s. 62]]' },
    { t: 'Que el reflejo continúe después de que cese la descarga del receptor se debe a la postdescarga producida por circuitos reverberantes de interneuronas.', d: true, n: 'Verdadero. Los circuitos reverberantes que forman las ramas de las interneuronas vuelven a excitar a la motoneurona y prolongan su descarga. [[K2 s. 62]]' },
    { t: 'Si no hubiera actividad de la motoneurona γ durante la contracción muscular, la descarga Ia del huso aumentaría.', d: false, n: 'Falso. Al acortarse el músculo, la descarga Ia disminuye y el SNC no puede seguir la velocidad ni la magnitud del acortamiento; la actividad γ acorta también las fibras intrafusales y mantiene la descarga (coactivación α–γ). [[K2 s. 63]]' },
    { t: 'El utrículo y el sáculo responden a la aceleración lineal; los conductos semicirculares, a la rotación.', d: true, n: 'Verdadero. El utrículo y el sáculo generan reflejos a través de los tractos vestibuloespinales; los conductos inician respuestas reflejas en los músculos oculares, los del cuello y los proximales del brazo. [[K2 s. 63]]' },
    { t: 'Los tractos vestibuloespinal y reticuloespinal excitan las motoneuronas α y γ de los músculos antigravitatorios y mantienen así el tono muscular.', d: true, n: 'Verdadero. En el control de la postura, estos dos tractos controlan las motoneuronas de los músculos que actúan contra la gravedad. [[K2 s. 63]]' },
  ],
};

const DEK55_NAV = [
  ['dek55-yay', 'Arco reflejo'], ['dek55-germe', 'Reflejo de estiramiento'], ['dek55-cekilme', 'Retirada'],
  ['dek55-tonus', 'Tono muscular'], ['dek55-postur', 'Postura'], ['dek55-p1', 'Part I'], ['dek55-p2', 'Part II'], ['dek55-ozet', 'Resumen'],
];

SAYFALAR['dersler/fizyoloji/ek55'] = {
  grup: 'dersler', eyebrow: 'Fisiología · Lección complementaria · tras el Capítulo 55', baslik: 'Reflejos medulares, tono muscular y postura',
  lede: 'La médula espinal produce movimientos rápidos y con propósito mediante circuitos ya preparados que funcionan sin consultar al cerebro. ¿Cómo se organizan estos circuitos y cómo mantienen el tono muscular y la postura? [[K2 s. 62–63]]',
  html: `
<nav class="wrap ders-nav" aria-label="En este capítulo">${DEK55_NAV.map(([id, ad], i) => `<button type="button" data-scroll="${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="dek55-yay">
  <h2>Arco reflejo y células de la médula espinal</h2>
  <p class="intro">El reflejo es la respuesta automática, involuntaria y estereotipada que se da a un estímulo a través de un receptor, una vía aferente y un órgano efector; puede ser simple o compleja. [[K2 s. 62]]</p>

  <div class="viz">
    <div class="viz-head"><h3>Del estímulo a la respuesta: siga el arco reflejo paso a paso</h3></div>
    <div data-viz="fek55_yay"></div>
    <p class="viz-cap" aria-live="polite">Pulse «Reproducir»: el impulso va del receptor a la interneurona, de ahí a la motoneurona y al músculo. Después compare un único estímulo, dos estímulos vecinos y estímulos sucesivos rápidos. [[K2 s. 62]]</p>
    <p class="viz-foot">Dibujo esquemático; el retraso sináptico y el umbral no están a escala. Los diámetros son los del libro: α ≈ 14 μm, γ ≈ 5 μm. [[K2 s. 62]]</p>
  </div>

  <div class="blk-body" style="margin-top:14px">
    <p>La información que llega por el receptor y la neurona aferente se integra en la médula con las interneuronas; la vía eferente final común es la motoneurona que va al efector. En el asta anterior hay dos tipos de motoneuronas: las motoneuronas α, gruesas y de conducción rápida, y las motoneuronas γ, finas y de conducción más lenta. Las interneuronas son muy excitables y su frecuencia de descarga espontánea puede ser alta. [[K2 s. 62]]</p>
    <p>La <b>célula de Renshaw</b>, una interneurona especial, recibe colaterales de los axones de las motoneuronas y, a través de su propio axón, inhibe a esas mismas motoneuronas o a las vecinas. Entre las características de los reflejos están la especificidad del estímulo, el período latente debido al retraso sináptico y la facilitación espacial o temporal. [[K2 s. 62]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="dek55-germe">
  <h2>Reflejo de estiramiento y reacción de alargamiento</h2>
  <p class="intro">El reflejo de estiramiento (miotático) es el reflejo monosináptico que contrae el músculo estirado (reflejo rotuliano); la reacción de alargamiento, por el contrario, relaja el músculo que se contrae con mucha fuerza. [[K2 s. 62]]</p>

  <div class="viz">
    <div class="viz-head"><h3>Estire el músculo y después contráigalo con mucha fuerza</h3></div>
    <div data-viz="fek55_germe"></div>
    <p class="viz-cap" aria-live="polite">Pulse «Estirar»: observe la descarga de las fibras Ia y de tipo II, la contracción del agonista y del sinergista y la inhibición del antagonista. Después elija «Contracción fuerte». [[K2 s. 62]]</p>
    <p class="viz-foot">Modelo esquemático; las trazas de descarga y la fuerza no están a escala. El receptor de la reacción de alargamiento (órgano tendinoso de Golgi) es un añadido del atlas; véase la nota inferior.</p>
  </div>

  <div class="blk-body" style="margin-top:14px">
    <p>Las terminaciones primarias del huso muscular detectan el estiramiento y transmiten la señal a la médula por las fibras Ia. El axón Ia hace sinapsis con las motoneuronas del mismo músculo y de los músculos <b>sinergistas</b>; sus colaterales inhiben al <b>antagonista</b> a través de una interneurona inhibidora (inhibición recíproca). Como la vía tiene una sola sinapsis, la latencia es corta. Las aferentes secundarias (tipo II) activan a los sinergistas y refuerzan el reflejo. [[K2 s. 62]]</p>
    <p>El reflejo tiene dos componentes: el componente <b>fásico</b>, breve e intenso, producido por la actividad Ia, y el componente <b>tónico</b>, más débil y prolongado, producido por la actividad de tipo II. [[K2 s. 62]]</p>
    <p>La <b>reacción de alargamiento</b> (lengthening reaction) es el reflejo protector que inhibe la motoneurona α en una contracción fuerte: protege las fibras musculares del daño y puede participar en la regulación de la tensión durante la actividad muscular normal. La fuerza que genera el músculo es el estímulo de su propia relajación. [[K2 s. 62]]</p>
  </div>
  <div class="note plain" style="margin-top:12px"><b>Nota del Atlas.</b> El libro llama «tipo IIa» a las fibras secundarias; la nomenclatura establecida es solo grupo (tipo) II. La reacción de alargamiento la inician los órganos tendinosos de Golgi (fibras Ib), dispuestos en serie en la unión miotendinosa, que detectan la tensión [[K1 s. 247]].</div>
</section>

<section class="wrap blk ders-sec" id="dek55-cekilme">
  <h2>Reflejo de retirada y reflejo extensor cruzado</h2>
  <p class="intro">El reflejo de retirada es un importante reflejo cutáneo que aleja rápidamente el cuerpo de un estímulo doloroso o nocivo. [[K2 s. 62]]</p>

  <div class="viz">
    <div class="viz-head"><h3>El pie que pisa un clavo: cuatro respuestas en dos piernas</h3></div>
    <div data-viz="fek55_cekilme"></div>
    <p class="viz-cap" aria-live="polite">Pulse «Reproducir» y observe cómo continúa la descarga de la motoneurona después de que cesa el estímulo. [[K2 s. 62]]</p>
    <p class="viz-foot">Dibujo esquemático; el número de interneuronas y la duración de la postdescarga no están a escala. [[K2 s. 62]]</p>
  </div>

  <div class="blk-body" style="margin-top:14px">
    <p>Los nociceptores se encuentran en las terminaciones nerviosas libres de las fibras Aδ y C, y los efectores son los músculos esqueléticos que alejan el cuerpo. Entre el receptor del dolor y la motoneurona α hay varias interneuronas: la vía es <b>polisináptica</b> y contrae los flexores. [[K2 s. 62]]</p>
    <p>La respuesta continúa después de que acaba el estímulo porque los circuitos reverberantes que forman las ramas de las interneuronas vuelven a excitar a la motoneurona: es la <b>postdescarga</b> (afterdischarge). Las interneuronas que cruzan la médula excitan a las motoneuronas extensoras del lado contrario (<b>reflejo extensor cruzado</b>). La inhibición simultánea de los antagonistas mientras se activa un grupo de motoneuronas se denomina <b>inervación recíproca</b>; mientras los flexores se contraen, los extensores se relajan. [[K2 s. 62]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="dek55-tonus">
  <h2>Tono muscular y coactivación α–γ</h2>
  <p class="intro">El tono muscular es la resistencia refleja del músculo al estiramiento pasivo: la actividad tónica constante de las motoneuronas mantiene el músculo a una longitud preestablecida. [[K2 s. 63]]</p>

  <div class="viz">
    <div class="viz-head"><h3>Mantener tenso el huso en el músculo que se contrae</h3></div>
    <div data-viz="fek55_koakt"></div>
    <p class="viz-cap" aria-live="polite">Contraiga el músculo primero solo con α y después con α + γ; compare la fibra intrafusal y la descarga Ia. [[K2 s. 63]]</p>
    <p class="viz-foot">Modelo esquemático; las frecuencias de descarga no están a escala. Para la estructura del huso, véase el Capítulo 55. [[K1 s. 246–247]]</p>
  </div>

  <div class="blk-body" style="margin-top:14px">
    <p>El tono es necesario, sobre todo, para mantener la postura contra la gravedad. Cuando el músculo se contrae y se acorta, la descarga Ia del huso tiende a disminuir; si así fuera, el SNC no podría percibir la velocidad ni la magnitud del acortamiento. [[K2 s. 63]]</p>
    <p>Lo impide la actividad espontánea de las motoneuronas γ: las fibras intrafusales se acortan junto con las extrafusales, sus zonas centrales, sin sarcómeros, siguen tensas y la descarga aferente continúa. Es decir, la <b>coactivación</b> de las motoneuronas α y γ mantiene la descarga Ia durante toda la contracción. La estimulación directa de las motoneuronas γ puede iniciar un movimiento, pero normalmente no ocurre así. [[K2 s. 63]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="dek55-postur">
  <h2>Control de la postura</h2>
  <p class="intro">El control de la postura es el mantenimiento de la posición de la cabeza, el tronco y las extremidades en el espacio; se logra con reflejos que actúan sobre los músculos oculares, los del cuello y del tronco y los proximales de las extremidades. [[K2 s. 63]]</p>

  <div class="viz">
    <div class="viz-head"><h3>Reflejos que mantienen la postura: elija una entrada</h3></div>
    <div data-viz="fek55_postur"></div>
    <p class="viz-cap" aria-live="polite">Toque un tipo de reflejo: vea el estímulo, el receptor, la vía y qué músculos responden. [[K2 s. 63]]</p>
    <p class="viz-foot">Dibujo esquemático. [[K2 s. 63]]</p>
  </div>

  <div class="blk-body" style="margin-top:14px">
    <p>Los tractos vestibuloespinal y reticuloespinal controlan las motoneuronas de los músculos que actúan contra la gravedad (posturales, antigravitatorios). Los reflejos posturales son de dos grupos: los <b>reflejos estáticos</b>, frente a la gravedad, y los <b>reflejos vestibulares</b>, que responden a las fuerzas de aceleración. [[K2 s. 63]]</p>
    <p>Los reflejos estáticos son reflejos de estiramiento que se combinan en patrones complejos: en bipedestación, los músculos que mantienen la rodilla en extensión se estiran de forma continua y por eso permanecen contraídos por reflejo. Los reflejos estáticos segmentarios pueden producir respuestas a ambos lados del cuerpo mediante la inervación recíproca; la estimulación de los laberintos puede producir reflejos estáticos generales. Los <b>reflejos de enderezamiento</b>, que nacen de los receptores cutáneos y laberínticos y de los propioceptores musculares, controlan la contracción necesaria para adoptar y mantener la postura; los reflejos visuales la facilitan. [[K2 s. 63]]</p>
    <p>El utrículo y el sáculo detectan la aceleración lineal de la cabeza, y los conductos semicirculares, su rotación. Estas vías excitan las motoneuronas α y γ de los músculos antigravitatorios y aseguran el tono. La visión y el sistema vestibular informan conjuntamente de la posición de la cabeza; las señales vestibulares se comparan continuamente con las señales visuales. [[K2 s. 63]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="dek55-p1">
  <h2>En la Part I</h2>
  <p class="intro">Puntos de esta lección complementaria que pueden preguntarse en MTF: definición y características del reflejo, diámetro y velocidad de las motoneuronas α y γ, célula de Renshaw, excitación de sinergistas e inhibición recíproca en el reflejo de estiramiento, componentes fásico y tónico, reacción de alargamiento, receptores del reflejo de retirada, postdescarga y reflejo extensor cruzado, coactivación α–γ, y distinción entre utrículo-sáculo y conductos semicirculares. Las preguntas siguientes se han escrito para este atlas.</p>
  <div class="viz"><div data-viz="mtf" data-q="fizek55-1"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="fizek55-2"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="fizek55-3"></div></div>
</section>

<section class="wrap blk ders-sec" id="dek55-p2">
  <h2>En la Part II (SOE 1)</h2>
  <div class="card soe-soru"><span class="tag basic">Pregunta de apertura · ejemplo</span><p style="margin-top:10px;font-size:18px"><b>«Defina el arco reflejo. Compare el reflejo de estiramiento con el reflejo de retirada y explique cómo se mantiene el tono muscular.»</b></p><p class="small muted" style="margin-top:6px">Pregunta escrita para este atlas, similar a la apertura de un SOE 1. Tiempo de preparación: 10 minutos.</p></div>
  <h3 style="margin:18px 0 10px">Esquema de respuesta</h3>
  <ol class="iskelet">
    <li><b>Empiece por la definición.</b> Reflejo: respuesta automática, involuntaria y estereotipada que se da a través de un receptor, una vía aferente y un efector; se integra en la médula con interneuronas y la vía final común es la motoneurona. Características: especificidad del estímulo, período latente debido al retraso sináptico, facilitación espacial y temporal. [[K2 s. 62]]</li>
    <li><b>Enumere las células.</b> Motoneurona α (≈ 14 μm, rápida), motoneurona γ (≈ 5 μm, lenta), interneuronas muy excitables, célula de Renshaw, que recibe las colaterales de la motoneurona y la inhibe. [[K2 s. 62]]</li>
    <li><b>Dibuje el reflejo de estiramiento.</b> Huso → Ia → motoneurona α del mismo músculo y de los sinergistas (monosináptico, latencia corta); colateral Ia → interneurona inhibidora → antagonista (inhibición recíproca). Componente fásico (Ia) y tónico (tipo II). [[K2 s. 62]]</li>
    <li><b>Añada la reacción de alargamiento.</b> En una contracción fuerte inhibe la motoneurona α y protege las fibras; la fuerza que genera el músculo desencadena su relajación. [[K2 s. 62]]</li>
    <li><b>Compare con el reflejo de retirada.</b> Reflejo cutáneo; terminaciones libres Aδ y C; polisináptico; contracción de los flexores; postdescarga por circuitos reverberantes; extensor cruzado en el lado contrario; inervación recíproca. [[K2 s. 62]]</li>
    <li><b>Explique el tono.</b> Resistencia refleja al estiramiento pasivo; actividad tónica de las motoneuronas. En la contracción, cuando la descarga Ia disminuiría, la coactivación α–γ acorta la fibra intrafusal y mantiene la descarga. [[K2 s. 63]]</li>
    <li><b>Termine con la postura.</b> Los tractos vestibuloespinal y reticuloespinal excitan las motoneuronas α y γ de los músculos antigravitatorios; reflejos estáticos, de enderezamiento y vestibulares (utrículo-sáculo, aceleración lineal; conductos, aceleración angular); la información visual y la vestibular se comparan continuamente. [[K2 s. 63]]</li>
  </ol>
  <div class="cols" style="margin-top:16px">
    <div class="note"><b>Dibuje.</b> La guía recomienda empezar la respuesta con un diagrama [[S6 s. 11]]. Aquí el dibujo más útil es un corte de la médula: a la izquierda, el huso en el músculo agonista, la fibra Ia que entra por la raíz posterior, la sinapsis «+» con la motoneurona α agonista en el asta anterior y la conexión «−» con la motoneurona α antagonista a través de una interneurona inhibidora. Junto a él, en un segundo corte, dibuje la fibra del dolor → varias interneuronas → «+» en el flexor del mismo lado, «−» en el extensor, y, cruzando la línea media, «+» en el extensor del lado contrario.</div>
    <div class="note plain"><b>Posibles preguntas adicionales.</b> ¿Por qué es corta la latencia del reflejo de estiramiento? ¿Por qué el antagonista se inhibe mediante una interneurona y no directamente? ¿Por qué la respuesta de retirada continúa al acabar el estímulo? ¿Por qué el huso no se silencia en el músculo que se contrae? ¿Pueden las motoneuronas γ iniciar un movimiento? ¿A qué estímulo responden el utrículo y los conductos semicirculares? Todas las respuestas están en las secciones anteriores. [[K2 s. 62–63]]</div>
  </div>
</section>

<section class="wrap blk ders-sec" id="dek55-ozet">
  <h2>Resumen</h2>
  <ul class="ozet">
    <li>El reflejo es la respuesta involuntaria y estereotipada que se da a través de un receptor, una vía aferente y un efector. Se integra mediante interneuronas y la vía final común es la motoneurona; muestra especificidad del estímulo, período latente y facilitación. [[K2 s. 62]]</li>
    <li>La motoneurona α mide ≈ 14 μm y es rápida; la motoneurona γ mide ≈ 5 μm y es lenta; la célula de Renshaw recibe las colaterales de las motoneuronas e inhibe a esas mismas motoneuronas y a las vecinas. [[K2 s. 62]]</li>
    <li>El reflejo de estiramiento es monosináptico: Ia contrae el músculo estirado y sus sinergistas, e inhibe al antagonista a través de una interneurona. El componente fásico es de origen Ia; el tónico, de tipo II. [[K2 s. 62]]</li>
    <li>La reacción de alargamiento inhibe la motoneurona α en una contracción fuerte y protege las fibras; la fuerza que genera el músculo desencadena su relajación. [[K2 s. 62]]</li>
    <li>El reflejo de retirada es un reflejo cutáneo polisináptico que parte de las terminaciones nociceptivas de las fibras Aδ y C; contrae los flexores, continúa con postdescarga y responde con extensión cruzada en el lado contrario. [[K2 s. 62]]</li>
    <li>El tono muscular es la resistencia refleja al estiramiento pasivo; la coactivación α–γ mantiene la descarga Ia durante la contracción. [[K2 s. 63]]</li>
    <li>La postura se mantiene mediante los tractos vestibuloespinal y reticuloespinal a través de los músculos antigravitatorios; los reflejos estáticos, de enderezamiento y vestibulares (utrículo-sáculo, aceleración lineal; conductos, aceleración angular) se combinan con la información visual. [[K2 s. 63]]</li>
  </ul>
  <div data-viz="tamam" data-bolum="ek55"></div>
  <nav class="ders-gec" aria-label="Entre capítulos">
    <a href="#/dersler/fizyoloji/55">← Capítulo 55 · Husos musculares y órganos tendinosos de Golgi</a>
    <a href="#/dersler/fizyoloji/56">Siguiente: Capítulo 56 · Músculo liso →</a>
  </nav>
</section>`,
};
