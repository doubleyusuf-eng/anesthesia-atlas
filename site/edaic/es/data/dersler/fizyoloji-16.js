/* Fizyoloji Bölüm 16 · Akciğerde ventilasyon–perfüzyon zonları (K1 İngilizce baskı s. 71–73).
   Ders metni, sorular ve bileşen açıklamaları bu atlas için yazılmıştır; kitaptan metin, tablo ya da şekil kopyalanmaz.
   Her olgusal bilgi K1 sayfa işaretiyle İngilizce özgün sayfaya bağlıdır (komşu bölümlerden alınan sayılar kendi sayfalarıyla). */
VERI.sorular = VERI.sorular || {};
VERI.sorular['fiz16-1'] = {
  no: 1, kok: 'Sobre las zonas de West del pulmón en posición erguida:', kagit: 'Paper A · fisiología, Capítulo 16', kaynak: '[[K1 s. 71]]',
  onermeler: [
    { t: 'La zona 1 se sitúa en la base del pulmón.', d: false, n: 'Falso. Las zonas se numeran de arriba abajo: la zona 1 está en el vértice y la zona 3 en la base. [[K1 s. 71]]' },
    { t: 'En la zona 3, tanto la presión arterial pulmonar como la presión venosa pulmonar son mayores que la presión alveolar.', d: true, n: 'Verdadero. En la zona 3, Pa > Pv > PA; el capilar permanece abierto durante todo el ciclo cardíaco. [[K1 s. 71]]' },
    { t: 'En la zona 2, el flujo sanguíneo capilar viene determinado por la diferencia de presión arteriovenosa.', d: false, n: 'Falso. En la zona 2, la presión alveolar supera a la venosa y comprime el extremo venoso del capilar; el flujo lo determina la diferencia de presión arterial–alveolar. La diferencia arteriovenosa es la determinante en la zona 3. [[K1 s. 71]]' },
    { t: 'En la zona 3, el flujo sanguíneo capilar es continuo durante todo el ciclo cardíaco.', d: true, n: 'Verdadero. Como las presiones arterial y venosa se mantienen por encima de la alveolar, el flujo continúa tanto en la sístole como en la diástole. [[K1 s. 71–72]]' },
    { t: 'En el pulmón sano, la región entre el vértice y el hilio se comporta como zona 2.', d: true, n: 'Verdadero. En el pulmón sano, la región situada por debajo del hilio se comporta como la zona 3 y la comprendida entre el vértice y el hilio, como la zona 2; la zona 1 no existe en el pulmón normal. [[K1 s. 71]]' },
  ],
};
VERI.sorular['fiz16-2'] = {
  no: 2, kok: 'Sobre la zona 1 de West:', kagit: 'Paper A · fisiología, Capítulo 16', kaynak: '[[K1 s. 71–72]]',
  onermeler: [
    { t: 'La presión alveolar es mayor que la presión arterial pulmonar sistólica.', d: true, n: 'Verdadero. En la zona 1, PA > Pa > Pv: la presión alveolar supera incluso a la presión arterial pulmonar sistólica y el capilar se comprime por completo. [[K1 s. 71]]' },
    { t: 'Se encuentra en el vértice pulmonar de un adulto sano, sin anestesia y con respiración espontánea.', d: false, n: 'Falso. En una persona sana sin anestesia, la presión alveolar es cercana a la atmosférica (0 ± 2 cmH₂O) y no supera la presión arterial pulmonar sistólica; la zona 1 no existe en el pulmón normal. [[K1 s. 71–72]]' },
    { t: 'Puede aparecer en el shock hemorrágico.', d: true, n: 'Verdadero. Cuando la presión arterial pulmonar cae de forma anómala, incluso una presión alveolar normal puede superarla. [[K1 s. 72]]' },
    { t: 'Como los alvéolos apicales no se ventilan, el cociente V̇/Q̇ es bajo.', d: false, n: 'Falso. La perfusión se detiene, pero los alvéolos apicales siguen ventilándose; el cociente V̇/Q̇ es alto y el espacio muerto alveolar es grande. [[K1 s. 71]]' },
    { t: 'Los alvéolos de la zona 1 generan un cortocircuito de derecha a izquierda.', d: false, n: 'Falso. Los alvéolos de la zona 1 se ventilan pero no se perfunden: es espacio muerto alveolar y la ventilación de esos alvéolos se desperdicia. El cortocircuito de derecha a izquierda se produce en las regiones de V̇/Q̇ bajo, donde la perfusión supera a la ventilación. [[K1 s. 69, 72]]' },
  ],
};
VERI.sorular['fiz16-3'] = {
  no: 3, kok: 'Sobre la medición de la presión capilar pulmonar enclavada (PCP) con el catéter de arteria pulmonar (CAP):', kagit: 'Paper A · fisiología, Capítulo 16', kaynak: '[[K1 s. 72–73]]',
  onermeler: [
    { t: 'Para una medición correcta, la punta del catéter debe quedar enclavada en una rama de la arteria pulmonar situada en la zona 2 de West.', d: false, n: 'Falso. La punta debe enclavarse en la zona 3: la columna de sangre continua y estática hasta la aurícula izquierda solo existe en la zona 3, donde el flujo capilar es continuo. [[K1 s. 72]]' },
    { t: 'Debe existir una columna de sangre continua y estática entre el catéter y la aurícula izquierda.', d: true, n: 'Verdadero. Que la presión medida refleje la presión de la aurícula izquierda depende de esta columna. [[K1 s. 72]]' },
    { t: 'Como la mayor parte del flujo sanguíneo pulmonar va a la zona 3, la punta de un catéter dirigido por el flujo suele situarse en la zona 3.', d: true, n: 'Verdadero. Como el catéter es arrastrado por el flujo sanguíneo, tiende a ir adonde más flujo llega, es decir, a la zona 3. [[K1 s. 72]]' },
    { t: 'Un aumento de la PCP superior al 25% al subir la PEEP 10 cmH₂O confirma que la punta está en la zona 3.', d: false, n: 'Falso. Al contrario: en la prueba a pie de cama que describe el libro, un aumento superior al 25% sugiere que la punta probablemente no está en la zona 3. Fuera de la zona 3, el valor leído sigue la presión alveolar y se ve claramente afectado por el aumento de la PEEP (Nota del Atlas). [[K1 s. 73]]' },
    { t: 'Al inflar el balón, el flujo sanguíneo arrastra la punta del catéter a través del ventrículo derecho hasta que queda enclavado en una rama del árbol arterial pulmonar.', d: true, n: 'Verdadero. Al inflar el balón, el catéter «flota» con el flujo sanguíneo a través del ventrículo derecho hasta el árbol arterial pulmonar, donde se enclava en una rama. [[K1 s. 72]]' },
  ],
};

const D16_NAV = [
  ['d16-west', 'Zonas de West'], ['d16-neden', '¿Por qué con la altura?'], ['d16-zon1', '¿Cuándo aparece la zona 1?'], ['d16-pac', 'CAP y PCP'],
  ['d16-p1', 'Part I'], ['d16-p2', 'Part II'], ['d16-ozet', 'Resumen'],
];

SAYFALAR['dersler/fizyoloji/16'] = {
  grup: 'dersler', eyebrow: 'Fisiología · Parte 2 · Fisiología respiratoria · Capítulo 16', baslik: 'Zonas de ventilación–perfusión en el pulmón',
  lede: 'En el pulmón erguido, el orden de las presiones arterial pulmonar, venosa pulmonar y alveolar cambia con la altura, y ese orden determina si el flujo capilar es continuo, solo sistólico o inexistente. El capítulo trata las tres zonas de West, las situaciones clínicas en que aparece la zona 1 y por qué la punta del catéter de arteria pulmonar debe estar en la zona 3. [[K1 s. 71–73]]',
  html: `
<nav class="wrap ders-nav" aria-label="En este capítulo">${D16_NAV.map(([id, ad], i) => `<button type="button" data-scroll="${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="d16-west">
  <h2>Zonas de West: tres presiones, tres zonas</h2>
  <p class="intro">West dividió el pulmón erguido en tres zonas verticales, de la 1 en el vértice a la 3 en la base; en cada zona el orden de las presiones arterial pulmonar (Pa), venosa pulmonar (Pv) y alveolar (PA, A mayúscula) es distinto y, por tanto, también lo es el flujo capilar. [[K1 s. 71]]</p>

  <div class="viz">
    <div class="viz-head"><h3>Un capilar, tres zonas: flujo a lo largo del ciclo cardíaco</h3></div>
    <div data-viz="f16_kapiller"></div>
    <p class="viz-cap"><b>Empiece por la base, la zona 3:</b> la presión en ambos extremos del capilar supera la presión alveolar. El capilar permanece abierto y el flujo continúa durante todo el ciclo; después elija las demás zonas. [[K1 s. 71]]</p>
    <p class="viz-foot">Modelo esquemático; los valores proceden del modelo de West del mapa de zonas que figura más abajo. El ciclo se ha ralentizado y la presión alveolar de la zona 1 (22 cmH₂O) es un ejemplo.</p>
  </div>

  <div class="blk-body" style="margin-top:14px">
    <p>La regla es simple: si la presión alveolar supera la presión de un vaso, comprime allí el capilar. En la zona 2 comprime el extremo venoso y el flujo pasa a depender de Pa − PA; como la Pa sistólica queda por encima de la presión alveolar y la Pa diastólica por debajo, la sangre pasa solo en la sístole. Este flujo intermitente desajusta la ventilación y la perfusión: el V̇/Q̇ aumenta, crece el espacio muerto alveolar y parte de la ventilación se desperdicia. [[K1 s. 71]]</p>
  </div>
  <div class="tbl-wrap" style="margin:12px 0 10px">
    <table class="tbl">
      <thead><tr><th>Zona</th><th>Orden de presiones</th><th>Capilar · flujo</th><th>Determinante del flujo</th><th>V̇/Q̇</th><th>En el pulmón sano</th></tr></thead>
      <tbody>
        <tr><th>1</th><td style="white-space:nowrap">PA &gt; Pa &gt; Pv</td><td>totalmente comprimido · ausente</td><td>—</td><td>alto: la ventilación continúa, sin perfusión</td><td>no existe</td></tr>
        <tr><th>2</th><td style="white-space:nowrap">Pa &gt; PA &gt; Pv</td><td>extremo venoso comprimido · solo en sístole</td><td>Pa − PA</td><td>alto</td><td>entre el vértice y el hilio</td></tr>
        <tr><th>3</th><td style="white-space:nowrap">Pa &gt; Pv &gt; PA</td><td>abierto · continuo</td><td>Pa − Pv (la genera el ventrículo derecho)</td><td>—</td><td>por debajo del hilio</td></tr>
      </tbody>
    </table>
  </div>
  <div class="blk-body">
    <p>En posición erguida, tanto la ventilación como la perfusión aumentan de arriba abajo; antes se atribuía solo a la gravedad (modelo gravitatorio), pero hoy se piensa que también contribuye la semejanza estructural entre las arterias pulmonares y los bronquiolos (Capítulo 15). Al desarrollar este modelo, West supuso que el flujo capilar depende de la presión del gas en el alvéolo; esto es importante en anestesia porque la ventilación con presión positiva modifica de forma notable la presión alveolar. [[K1 s. 71]]</p>
  </div>
  <div class="note plain" style="margin-top:12px"><b>Nota del Atlas.</b> Al describir la zona 2, el libro indica que el cociente V̇/Q̇ es alto «en la zona 3»; el contexto y la figura del libro indican que se trata de la zona 2 (en la zona 3 el flujo es continuo). [[K1 s. 71–72]]</div>

  <div class="viz" style="margin-top:16px">
    <div class="viz-head"><h3>¿Qué zona es? Halle la zona a partir de las tres presiones</h3></div>
    <div data-viz="f16_zonbul"></div>
    <p class="viz-cap">En cada ejemplo, ordene las tres presiones (cmH₂O, ejemplo del atlas) y elija la zona. [[K1 s. 71]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d16-neden">
  <h2>¿Por qué cambian las presiones con la altura?</h2>
  <p class="intro">El libro atribuye las zonas al propio peso del pulmón: este peso distiende poco los alvéolos de la base y mucho los del vértice. [[K1 s. 71]]</p>

  <div class="viz">
    <div class="viz-head"><h3>Pulmón suspendido: distensión alveolar y columna de sangre</h3></div>
    <div data-viz="f16_agirlik"></div>
    <p class="viz-cap">El pulmón cuelga de las vías aéreas grandes: los alvéolos de la base son pequeños y se hallan en la parte distensible de la curva presión–volumen; al subir se estiran, se abren y se vuelven más rígidos, y en el vértice están al máximo de su distensión. La columna de sangre de la derecha es el lado vascular: en un pulmón de 30 cm, la diferencia entre vértice y base es de 30 cmH₂O (22 mmHg), mientras que la presión arterial pulmonar media es de solo 15 mmHg. [[K1 s. 68, 71]]</p>
    <p class="viz-foot">Esquema estático; los tamaños de los alvéolos no son proporcionales y el límite de zona se dibujó en el hilio, como en el libro [[K1 s. 71]].</p>
  </div>

  <div class="blk-body" style="margin-top:14px">
    <p>Según el libro, los pequeños alvéolos basales ejercen muy poca presión externa (extramural) sobre los vasos; las dos presiones vasculares permanecen por encima de la alveolar (zona 3). En los alvéolos cada vez más distendidos hacia arriba, aumentan la presión alveolar y la presión externa: primero superan la presión venosa (zona 2) y, en el vértice, con todo el peso del pulmón, pueden superar también la presión arterial pulmonar sistólica (zona 1). [[K1 s. 71]]</p>
    <p>En la circulación pulmonar, de baja presión, esta diferencia hidrostática es grande. Con el ejercicio la presión arterial pulmonar aumenta y la sangre se distribuye de forma más homogénea; en decúbito supino aumenta la perfusión de las regiones posteriores y en decúbito lateral, la del pulmón dependiente. [[K1 s. 68]]</p>
  </div>
  <div class="note plain" style="margin-top:12px"><b>Nota del Atlas.</b> En el modelo clásico de West, sin flujo de aire, la presión alveolar es la misma en todo el pulmón; lo que cambia con la altura son las presiones vasculares (por encima del hilio descienden ≈ 1 cmH₂O por cada centímetro y por debajo aumentan) [[K1 s. 68]]. Las zonas se separan donde estas líneas oblicuas cortan la presión alveolar constante; el mapa siguiente se dibujó con este modelo.</div>
</section>

<section class="wrap blk ders-sec" id="d16-zon1">
  <h2>¿Cuándo aparece la zona 1?</h2>
  <p class="intro">La zona 1 normalmente no existe; aparece si la presión arterial pulmonar desciende de forma anómala o si la presión alveolar aumenta de forma anómala. [[K1 s. 72]]</p>

  <div class="viz">
    <div class="viz-head"><h3>Mapa de zonas: cambie las presiones y los límites se desplazan</h3></div>
    <div data-viz="f16_zonlar"></div>
    <p class="viz-cap"><b>Respiración espontánea normal:</b> no hay zona 1; la región cercana al vértice es zona 2 y la mayor parte es zona 3. <b>Shock hemorrágico</b>, <b>VPP</b> y <b>Shock + VPP</b>: pruebe estas situaciones y verá cómo la zona 1 se extiende desde el vértice hacia abajo. [[K1 s. 71–72]]</p>
    <p class="viz-foot">Modelo esquemático de West: pulmón de 30 cm, 1 cmH₂O/cm [[K1 s. 68]], hilio en el centro; en el hilio, Pa 25/8 (media 15), Pv 5 mmHg [[K1 s. 146]], PA ≈ 0 [[K1 s. 72]]; los demás números son ejemplos. En el modelo, en la parte inferior de la zona 2 la Pa diastólica también supera la PA, por lo que el flujo es continuo; el límite entre las zonas 2 y 3 queda algo por encima del hilio (en el libro, a la altura del hilio [[K1 s. 71]]).</p>
  </div>

  <div class="blk-body" style="margin-top:14px">
    <p>En una persona sana sin anestesia, la presión alveolar es cercana a la atmosférica (0 ± 2 cmH₂O con la respiración) y no supera la presión arterial pulmonar sistólica. Cuando la presión arterial pulmonar baja (shock hemorrágico), incluso una presión alveolar normal puede superarla; la presión alveolar también puede aumentar de forma anómala con la ventilación con presión positiva o con la PEEP intrínseca elevada del asma aguda grave. [[K1 s. 72]]</p>
    <p>En la zona 1 aumenta el espacio muerto alveolar y la ventilación se desperdicia; en el asma aguda grave, el mayor esfuerzo respiratorio para compensarlo puede desencadenar insuficiencia respiratoria. [[K1 s. 72]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d16-pac">
  <h2>Importancia clínica: catéter de arteria pulmonar y presión de enclavamiento</h2>
  <p class="intro">Para medir correctamente la presión capilar pulmonar enclavada (PCP), la punta del catéter de arteria pulmonar (CAP) debe enclavarse en una rama situada en la zona 3 de West. [[K1 s. 72]]</p>

  <div class="viz">
    <div class="viz-head"><h3>¿En qué zona está la punta del catéter? Prueba de PEEP</h3></div>
    <div data-viz="f16_pac"></div>
    <p class="viz-cap"><b>La punta está en el lóbulo inferior, en la zona 3:</b> la columna de sangre hasta la aurícula izquierda es continua. Elija otra posición de la punta, aumente la PEEP 10 cmH₂O y observe el cambio de la PCP. [[K1 s. 72–73]]</p>
    <p class="viz-foot">Modelo esquemático: aurícula izquierda 5 mmHg [[K1 s. 98]], PEEP inicial 5 cmH₂O, lectura al final de la espiración, 1 cmH₂O/cm [[K1 s. 68]]; se ignoró el efecto de la PEEP sobre la presión pleural y la de la aurícula izquierda.</p>
  </div>

  <div class="blk-body" style="margin-top:14px">
    <p>La PCP es una de las mediciones básicas del CAP: se infla el balón de la punta y el catéter «flota» con el flujo sanguíneo a través del ventrículo derecho hasta que se enclava en una rama del árbol arterial pulmonar. Entre el catéter y la aurícula izquierda debe haber una columna de sangre continua y estática; esta solo existe en la zona 3, donde el flujo capilar es continuo. Como la mayor parte del flujo sanguíneo pulmonar va a la zona 3, la punta dirigida por el flujo suele situarse en el lugar correcto. [[K1 s. 72]]</p>
  </div>
  <div class="card clin" style="margin-top:14px">
    <span class="tag clin">Prueba a pie de cama</span>
    <p style="margin-top:8px">Aumente la PEEP 10 cmH₂O: si la PCP sube más del 25%, la punta probablemente no está en la zona 3. [[K1 s. 73]]</p>
  </div>
  <div class="note plain" style="margin-top:12px"><b>Nota del Atlas.</b> Fuera de la zona 3, los capilares intermedios se comprimen y la lectura sigue la presión alveolar y no la de la aurícula izquierda (en el modelo, presión alveolar en la punta + diferencia hidrostática entre la punta y la aurícula izquierda); por eso el aumento de la PEEP se transmite a la lectura. La propia PEEP también puede desplazar hacia abajo el límite de la zona 3 y dejar una punta en la zona 2.</div>
</section>

<section class="wrap blk ders-sec" id="d16-p1">
  <h2>En Part I</h2>
  <p class="intro">Las preguntas MTF de este capítulo se centran sobre todo en el orden de las presiones y sus consecuencias: qué presión es mayor en cada zona, qué diferencia determina el flujo, si el flujo es continuo o intermitente, en qué situaciones aparece la zona 1 y por qué crea espacio muerto y no cortocircuito (shunt), dónde debe estar la punta del catéter para medir la PCP y cómo se comprueba. Las preguntas siguientes se han escrito para este atlas; la explicación de cada afirmación remite a su página del libro.</p>
  <div class="viz"><div data-viz="mtf" data-q="fiz16-1"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="fiz16-2"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="fiz16-3"></div></div>
</section>

<section class="wrap blk ders-sec" id="d16-p2">
  <h2>En Part II (SOE 1)</h2>
  <div class="card soe-soru"><span class="tag basic">Pregunta inicial · ejemplo</span><p style="margin-top:10px;font-size:18px"><b>«Explique las zonas de West del pulmón dibujándolas. ¿En qué situaciones aparece la zona 1 y qué importancia tiene en anestesia y cuidados intensivos?»</b></p><p class="small muted" style="margin-top:6px">Pregunta escrita para este atlas, parecida a la apertura de un SOE 1. Tiempo de preparación: 10 minutos.</p></div>
  <h3 style="margin:18px 0 10px">Esquema de respuesta</h3>
  <ol class="iskelet">
    <li><b>Marco.</b> En posición erguida, la ventilación y la perfusión aumentan de arriba abajo. El modelo gravitatorio de West supone que el flujo capilar depende de la presión del gas en el alvéolo; el pulmón erguido se divide en tres zonas verticales (1 en el vértice, 3 en la base); tres presiones: Pa, Pv y la presión alveolar PA. [[K1 s. 71]]</li>
    <li><b>¿Por qué difieren las presiones?</b> La circulación pulmonar es de baja presión (media 15 mmHg); en un pulmón de 30 cm, la diferencia hidrostática entre vértice y base es de 30 cmH₂O (22 mmHg); la presión alveolar es cercana a la atmosférica (0 ± 2 cmH₂O). El libro describe además la distensión alveolar creciente hacia arriba; en el modelo de West la presión alveolar es igual en todas partes y lo que cambia son las presiones vasculares (Nota del Atlas). [[K1 s. 68, 71–72]]</li>
    <li><b>Zona 3: empiece por la base.</b> Pa &gt; Pv &gt; PA; capilar abierto, flujo continuo según la diferencia Pa − Pv; en el pulmón sano, por debajo del hilio. [[K1 s. 71]]</li>
    <li><b>Zona 2.</b> Pa &gt; PA &gt; Pv; el extremo venoso se comprime y el flujo lo determina Pa − PA; la Pa sistólica supera la presión alveolar y la diastólica no, por lo que la sangre pasa solo en la sístole; el V̇/Q̇ aumenta y crece el espacio muerto alveolar; entre el vértice y el hilio. [[K1 s. 71]]</li>
    <li><b>Zona 1.</b> PA &gt; Pa &gt; Pv; el capilar se cierra por completo, la perfusión se detiene y la ventilación continúa; V̇/Q̇ alto, espacio muerto alveolar; no existe en el pulmón sano. [[K1 s. 71]]</li>
    <li><b>¿Cuándo aparece la zona 1?</b> Si la Pa es baja (shock hemorrágico) o la PA es alta (ventilación con presión positiva, PEEP intrínseca elevada en el asma aguda grave). Consecuencia: espacio muerto y ventilación desperdiciada; en el asma, el mayor esfuerzo puede desencadenar insuficiencia respiratoria. [[K1 s. 72]]</li>
    <li><b>Termine con la conexión clínica: el CAP.</b> Para la PCP, la punta debe estar enclavada en la zona 3 (columna de sangre continua y estática hasta la aurícula izquierda); como la mayor parte del flujo va a la zona 3, la punta suele situarse allí; si al aumentar la PEEP 10 cmH₂O la PCP sube más del 25%, la punta probablemente no está en la zona 3. [[K1 s. 72–73]]</li>
  </ol>
  <div class="cols" style="margin-top:16px">
    <div class="note"><b>Dibuje.</b> La guía recomienda empezar la respuesta con un diagrama [[S6 s. 11]]. Aquí el dibujo más eficaz es el esquema del pulmón erguido dividido en tres bandas horizontales: en cada banda, un capilar que pasa entre dos alvéolos, con Pa a su izquierda, Pv a su derecha y la presión alveolar PA arriba y abajo. Dibuje el capilar cerrado en la zona 1, con el extremo venoso estrechado en la zona 2 y abierto en la zona 3. Escriba junto a cada banda el orden de presiones y añada en el borde una flecha de flujo sanguíneo que aumenta de arriba abajo.</div>
    <div class="note plain"><b>Posibles preguntas adicionales.</b> ¿Por qué no existe la zona 1 en el pulmón sano? ¿Qué diferencia de presión determina el flujo en la zona 2? ¿Cómo se desplazan las zonas con la ventilación con presión positiva y la PEEP? ¿Por qué la zona 1 es espacio muerto y no cortocircuito? ¿Cómo cambia la distribución de la perfusión en decúbito supino y lateral, y con el ejercicio? ¿Cómo comprobaría a pie de cama que la punta del CAP está en la zona 3? Todas las respuestas están más arriba. [[K1 s. 68, 71–73]]</div>
  </div>
</section>

<section class="wrap blk ders-sec" id="d16-ozet">
  <h2>Resumen</h2>
  <ul class="ozet">
    <li>En el pulmón erguido, la ventilación y la perfusión aumentan de arriba abajo; además de la gravedad, contribuye la semejanza estructural de la ramificación de las vías aéreas y los vasos. [[K1 s. 70–71]]</li>
    <li>Modelo de West: el flujo capilar depende de la presión del gas en el alvéolo; el pulmón erguido se divide en tres zonas verticales, de la 1 en el vértice a la 3 en la base. [[K1 s. 71]]</li>
    <li>Zona 3: Pa &gt; Pv &gt; PA; flujo según la diferencia Pa − Pv, continuo durante todo el ciclo; en el pulmón sano, por debajo del hilio. [[K1 s. 71]]</li>
    <li>Zona 2: Pa &gt; PA &gt; Pv; el extremo venoso se comprime, el flujo lo determina Pa − PA y la sangre pasa solo en la sístole; aumentan el V̇/Q̇ y el espacio muerto alveolar; entre el vértice y el hilio. [[K1 s. 71]]</li>
    <li>Zona 1: PA &gt; Pa &gt; Pv; sin perfusión y con ventilación mantenida; V̇/Q̇ alto, espacio muerto alveolar; no existe en el pulmón sano. [[K1 s. 71]]</li>
    <li>Las zonas se deben a la diferencia hidrostática vértice–base de unos 30 cmH₂O (22 mmHg) en la circulación pulmonar de baja presión; sin flujo de aire, la presión alveolar es la misma en todo el pulmón (Nota del Atlas). [[K1 s. 68]]</li>
    <li>La zona 1 se forma cuando la Pa baja (shock hemorrágico) o la PA sube (ventilación con presión positiva, PEEP intrínseca en el asma aguda grave) y hace que la ventilación se desperdicie. [[K1 s. 72]]</li>
    <li>Para la PCP, la punta del catéter debe estar en la zona 3; si al aumentar la PEEP 10 cmH₂O la PCP sube más del 25%, la punta probablemente no está en la zona 3. [[K1 s. 72–73]]</li>
  </ul>
  <div data-viz="tamam" data-bolum="16"></div>
  <nav class="ders-gec" aria-label="Entre capítulos">
    <a href="#/dersler/fizyoloji/15">← Capítulo 15 · Relaciones ventilación–perfusión</a>
    <a href="#/dersler/fizyoloji/17">Siguiente: Capítulo 17 · Aporte y demanda de oxígeno →</a>
  </nav>
</section>`,
};
