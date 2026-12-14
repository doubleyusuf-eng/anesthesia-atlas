/* Fizyoloji Ek ders (Bölüm 70 ardından) · Asit–baz kompansasyonu: hücre içi tamponlar, in vitro ve in vivo tampon doğruları
   (K2 = Kam & Power, Principles of Physiology for the Anaesthetist, 3. baskı, özgün s. 257;
   bağlam için K1 = Chambers, Bölüm 70, s. 331–333).
   Ders metni, sorular ve bileşen açıklamaları bu atlas için yazılmıştır; kitaptan metin, tablo ya da şekil kopyalanmaz.
   Her olgusal bilgi kaynak sayfa işaretiyle özgün sayfaya bağlıdır. Bileşen tarifleri: docs/tasarim/fizek70.md */
VERI.sorular = VERI.sorular || {};
VERI.sorular['fizek70-1'] = {
  no: 1, kok: 'Sobre los tampones intracelulares:', kagit: 'Paper A · fisiología, lección complementaria · tras el Capítulo 70', kaynak: '[[K2 s. 257]]',
  onermeler: [
    { t: 'El pH intracelular es mayor que el pH plasmático (alrededor de 7,6–7,8).', d: false, n: 'Falso. El pH intracelular es menor y se sitúa en torno a 6,8–7,1. [[K2 s. 257]]' },
    { t: 'La mayoría de las células contienen alrededor de 6 mmol/L de proteínas y 6 mmol/L de fosfato.', d: true, n: 'Verdadero. Estas cantidades los convierten en tampones intracelulares importantes. [[K2 s. 257]]' },
    { t: 'Los tampones intracelulares de proteínas y fosfato solo tamponan el ácido carbónico; no actúan sobre los ácidos no carbónicos.', d: false, n: 'Falso. Tamponan de forma eficaz tanto el ácido carbónico como los ácidos no carbónicos. [[K2 s. 257]]' },
    { t: 'Un pH intracelular bajo aumenta la eficacia de los tampones de proteínas y fosfato, cuyo pKa es de alrededor de 6,8.', d: true, n: 'Verdadero. Un tampón actúa con la máxima eficacia cuando el pH del medio se acerca a su propio pKa; el pH intracelular está próximo a ese valor. [[K2 s. 257]]' },
    { t: 'El fosfato es un tampón menos importante en el líquido extracelular porque su concentración allí es baja.', d: true, n: 'Verdadero. El fosfato es importante en el líquido intracelular y en la orina, donde su concentración es alta. [[K1 s. 332]]' },
  ],
};
VERI.sorular['fizek70-2'] = {
  no: 2, kok: 'Al añadir CO₂ de forma aguda a la sangre, si se compara el tubo de ensayo (in vitro) con el organismo (in vivo):', kagit: 'Paper A · fisiología, lección complementaria · tras el Capítulo 70', kaynak: '[[K2 s. 257]]',
  onermeler: [
    { t: 'La composición ácido-base de la sangre y del líquido intersticial alcanza el equilibrio en unos 10–20 minutos.', d: true, n: 'Verdadero. En ese tiempo, parte del bicarbonato formado en la sangre ya ha pasado al espacio intersticial. [[K2 s. 257]]' },
    { t: 'El aumento del bicarbonato plasmático es mayor in vivo que in vitro.', d: false, n: 'Falso. Parte del bicarbonato formado atraviesa la pared capilar y pasa al intersticio, por lo que el aumento in vivo es menor. [[K2 s. 257]]' },
    { t: 'El exceso de bases y la base tampón son menores in vivo que in vitro.', d: true, n: 'Verdadero. Como el bicarbonato se difunde fuera del espacio intravascular, los valores medidos en la muestra de sangre disminuyen. [[K2 s. 257]]' },
    { t: 'El descenso del pH arterial es mayor in vivo que in vitro.', d: true, n: 'Verdadero. Como queda menos bicarbonato en el plasma, el mismo aumento de PaCO₂ reduce más el pH. [[K2 s. 257]]' },
    { t: 'El CO₂ añadido es tamponado principalmente por las proteínas plasmáticas.', d: false, n: 'Falso. El CO₂ es tamponado principalmente por la hemoglobina, y en el proceso se forma bicarbonato. [[K2 s. 257]]' },
  ],
};
VERI.sorular['fizek70-3'] = {
  no: 3, kok: 'Sobre la compensación de los trastornos ácido-base:', kagit: 'Paper A · fisiología, lección complementaria · tras el Capítulo 70', kaynak: '[[K2 s. 257]]',
  onermeler: [
    { t: 'La compensación del trastorno primario suele ser completa y el pH vuelve a 7,4.', d: false, n: 'Falso. La compensación suele ser incompleta; el pH no vuelve del todo a 7,4. [[K2 s. 257]]' },
    { t: 'Un descenso del pH de 0,1 unidades multiplica por dos la ventilación aproximadamente.', d: true, n: 'Verdadero. Es la estimación que da el libro. [[K2 s. 257]]' },
    { t: 'La capacidad del sistema respiratorio para tamponar los trastornos ácido-base es aproximadamente la mitad de la que poseen los tampones químicos del LEC.', d: false, n: 'Falso. Es aproximadamente el doble y, además, responde con rapidez. [[K2 s. 257]]' },
    { t: 'En la alcalosis metabólica el impulso respiratorio disminuye y la PaCO₂ aumenta.', d: true, n: 'Verdadero. Con el aumento de [HCO₃⁻], el cociente se acerca a lo normal al subir la PaCO₂. [[K2 s. 257]]' },
    { t: 'El enfoque in vitro da erróneamente la impresión de una alcalosis metabólica cuando la PaCO₂ aumenta de forma aguda.', d: false, n: 'Falso. Da la impresión errónea de acidosis metabólica cuando la PaCO₂ aumenta de forma aguda y de alcalosis metabólica cuando disminuye de forma aguda. [[K2 s. 257]]' },
  ],
};

const DEK70_NAV = [
  ['dek70-hucre', 'Tampones intracelulares'], ['dek70-titrasyon', 'Tubo y organismo'], ['dek70-fark', '¿Cuándo importa la diferencia?'],
  ['dek70-kompanzasyon', 'Compensación respiratoria'],
  ['dek70-p1', 'Part I'], ['dek70-p2', 'Part II'], ['dek70-ozet', 'Resumen'],
];

SAYFALAR['dersler/fizyoloji/ek70'] = {
  grup: 'dersler', eyebrow: 'Fisiología · Lección complementaria · tras el Capítulo 70', baslik: 'Compensación ácido-base: tampones intracelulares y rectas tampón in vitro e in vivo',
  lede: 'El organismo no tampona como un tubo de ensayo: las células llevan sus propios tampones, el bicarbonato formado en la sangre se difunde al intersticio y la respiración se activa con rapidez para corregir el cociente. [[K2 s. 257]]',
  html: `
<nav class="wrap ders-nav" aria-label="En este capítulo">${DEK70_NAV.map(([id, ad], i) => `<button type="button" data-scroll="${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="dek70-hucre">
  <h2>Tampones intracelulares: proteínas y fosfato</h2>
  <p class="intro">Dentro de la célula abundan las proteínas y el fosfato, y sus pKa están próximos al pH intracelular; por eso ambos son tampones potentes. [[K2 s. 257]]</p>

  <div class="viz">
    <div class="viz-head"><h3>El tampón se refuerza cuanto más se acercan el pH y el pKa</h3></div>
    <div data-viz="fek70_pka"></div>
    <p class="viz-cap" aria-live="polite">Desplace el control deslizante del pH desde el intervalo intracelular (6,8–7,1) hasta el plasma (7,4): disminuye la capacidad tamponadora del sistema de proteínas/fosfato, con pKa ≈ 6,8, y el sistema del bicarbonato, con pKa 6,1, queda todavía más lejos. [[K2 s. 257]] [[K1 s. 332]]</p>
    <p class="viz-foot">Modelo esquemático: la curva es la capacidad tamponadora relativa de un ácido débil (máxima cuando pH = pKa); las alturas no están a escala.</p>
  </div>

  <div class="blk-body" style="margin-top:14px">
    <p>La mayoría de las células contienen alrededor de <b>6 mmol/L de proteínas</b> y <b>6 mmol/L de fosfato</b>. Ambos tamponan de forma eficaz tanto el ácido carbónico como los ácidos no carbónicos. Un pH intracelular bajo (<b>6,8–7,1</b>) facilita la labor de estos tampones, cuyo pKa ronda 6,8. [[K2 s. 257]]</p>
    <p>El fosfato es escaso en el líquido extracelular, por lo que allí carece de importancia; la adquiere dentro de la célula y en la orina. La contribución de las proteínas plasmáticas es pequeña, mientras que las proteínas intracelulares son importantes por su alta concentración. [[K1 s. 332]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="dek70-titrasyon">
  <h2>CO₂ en el tubo y en el organismo: valoración in vivo</h2>
  <p class="intro">El bicarbonato formado en la sangre del tubo se queda en el tubo; en el organismo, en cambio, parte escapa al líquido intersticial, de modo que la misma carga de CO₂ reduce más el pH en el organismo. [[K2 s. 257]]</p>

  <div class="viz">
    <div class="viz-head"><h3>El mismo CO₂, dos recipientes distintos</h3></div>
    <div data-viz="fek70_tup"></div>
    <p class="viz-cap" aria-live="polite">Pulse «Reproducir»: se añade CO₂, la hemoglobina lo tampona y se forma bicarbonato; en el tubo el bicarbonato permanece en su sitio, mientras que en el organismo atraviesa la pared capilar, se difunde al intersticio y el equilibrio se establece en 10–20 minutos. [[K2 s. 257]]</p>
    <p class="viz-foot">Dibujo esquemático; el número de partículas y los tiempos no están a escala.</p>
  </div>

  <div class="blk-body" style="margin-top:14px">
    <p>El CO₂ es tamponado principalmente por la <b>hemoglobina</b>, y en el proceso se forma bicarbonato. Como el volumen sanguíneo es aproximadamente <b>un tercio</b> del LEC, puede considerarse que la hemoglobina está repartida por todo el LEC: la hemoglobina de este «compartimento único» es de <b>5 g/100 mL de LEC</b> y su capacidad tamponadora, un tercio de la de la sangre, es de alrededor de <b>10 mmol/L/unidad de pH</b>. [[K2 s. 257]]</p>
    <p>Resultado: in vivo, el bicarbonato plasmático aumenta menos y el pH desciende más. Como el bicarbonato sale del espacio intravascular, in vivo también disminuyen el <b>exceso de bases</b> y la <b>base tampón</b> respecto a in vitro. La hemoglobina fija H⁺ mediante las cadenas laterales de histidina; la desoxihemoglobina lo fija mejor. [[K2 s. 257]] [[K1 s. 332]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="dek70-fark">
  <h2>¿Cuándo importa la diferencia entre in vitro e in vivo?</h2>
  <p class="intro">La diferencia entre ambos enfoques es muy pequeña en torno a una PaCO₂ normal; cobra importancia cuando la PaCO₂ es muy alta o muy baja, o cuando hay una acidosis metabólica grave. [[K2 s. 257]]</p>

  <div class="viz">
    <div class="viz-head"><h3>Modifique la PaCO₂ y observe las dos curvas y el exceso de bases</h3></div>
    <div data-viz="fek70_egri"></div>
    <p class="viz-cap" aria-live="polite">Aleje la PaCO₂ de 5,3 kPa: las curvas se separan y el exceso de bases calculado in vitro a partir de la muestra de sangre se vuelve negativo en la hipercapnia aguda y positivo en la hipocapnia aguda, aunque no exista en realidad ningún trastorno metabólico. [[K2 s. 257]]</p>
    <p class="viz-foot">Modelo esquemático (Henderson–Hasselbalch; valor tampón ≈ 30 mmol/L/pH para la sangre y ≈ 10 para el LEC); las cifras son aproximadas y no sirven para el cálculo clínico.</p>
  </div>

  <div class="blk-body" style="margin-top:14px">
    <p>El principal problema del enfoque in vitro es que induce a error: cuando la PaCO₂ aumenta de forma aguda, parece que existe además una <b>acidosis metabólica</b>, y cuando disminuye de forma aguda, una <b>alcalosis metabólica</b>. En la mayoría de las situaciones clínicas, sin embargo, la diferencia entre ambos métodos es muy pequeña. [[K2 s. 257]]</p>
  </div>
  <div class="note plain" style="margin-top:14px"><b>Nota del Atlas.</b> El exceso de bases estándar (EBE, EB<sub>LEC</sub>) que ofrecen los gasómetros utiliza precisamente este modelo de «todo el LEC», suponiendo una hemoglobina de unos 5 g/dL. Por eso induce menos a error que el exceso de bases de la sangre ante cambios agudos del CO₂.</div>
</section>

<section class="wrap blk ders-sec" id="dek70-kompanzasyon">
  <h2>Compensación y respuesta respiratoria</h2>
  <p class="intro">Las respuestas fisiológicas intentan normalizar el cociente [HCO₃⁻]/PaCO₂ para corregir el pH; lo hacen ajustando la eliminación de CO₂ mediante la ventilación y la excreción de ácidos y bases por el riñón, pero por lo general el pH no vuelve del todo a 7,4. [[K2 s. 257]]</p>

  <div class="viz">
    <div class="viz-head"><h3>Respuesta respiratoria a un trastorno metabólico</h3></div>
    <div data-viz="fek70_solunum"></div>
    <p class="viz-cap" aria-live="polite">Baje (acidosis metabólica) o suba (alcalosis metabólica) el control deslizante de la concentración plasmática de HCO₃⁻: los quimiorreceptores detectan el pH, la ventilación varía en un factor de aproximadamente dos por cada cambio de 0,1 unidades de pH y la PaCO₂ corrige el cociente, pero el pH no vuelve del todo a 7,4. [[K2 s. 257]]</p>
    <p class="viz-foot">Modelo esquemático (ventilación = 2<sup>ΔpH/0,1</sup>); los valores compensados son aproximados. El modelo no es una fórmula para predecir la compensación.</p>
  </div>

  <div class="blk-body" style="margin-top:14px">
    <p>El bicarbonato plasmático aumenta en la alcalosis metabólica y disminuye en la acidosis metabólica. El control del pH por la ventilación depende de dos sensores: los <b>quimiorreceptores bulbares</b>, que vigilan el pH del LEC cerebral, y los <b>quimiorreceptores del cuerpo carotídeo</b>. En la acidosis, la baja concentración de bicarbonato y el aumento de [H⁺] provocan hiperventilación y la PaCO₂ desciende. En la alcalosis, el impulso respiratorio disminuye y la PaCO₂ aumenta. [[K2 s. 257]]</p>
    <p>La capacidad del sistema respiratorio para tamponar los trastornos ácido-base es aproximadamente <b>el doble</b> de la de los tampones químicos del LEC. Como responde con rapidez, evita grandes cambios agudos en la concentración plasmática de H⁺. La respuesta en la alcalosis es limitada, porque la ventilación debe mantenerse para preservar la PAO₂; la corrección renal tarda varios días. [[K2 s. 257]] [[K1 s. 333]]</p>
  </div>
  <div class="note plain" style="margin-top:14px"><b>Nota del Atlas.</b> La expresión de K2 «la tasa de ventilación se duplica» debe leerse como ventilación minuto. Según K1, el aumento en la acidosis metabólica procede sobre todo del volumen corriente, y la frecuencia respiratoria cambia poco (respiración de Kussmaul). [[K1 s. 333]]</div>
</section>

<section class="wrap blk ders-sec" id="dek70-p1">
  <h2>En Part I</h2>
  <p class="intro">Puntos de esta lección complementaria que pueden preguntarse en MTF: la cantidad de proteínas y fosfato intracelulares, el pH intracelular y el pKa, la hemoglobina en el tamponamiento del CO₂, la diferencia de pH y de bicarbonato entre in vitro e in vivo, el tiempo de equilibrio, la capacidad tamponadora del LEC, el cambio en el exceso de bases y los resultados engañosos, la compensación incompleta, los quimiorreceptores y la capacidad tamponadora de la respiración. Las preguntas siguientes se han redactado para este atlas.</p>
  <div class="viz"><div data-viz="mtf" data-q="fizek70-1"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="fizek70-2"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="fizek70-3"></div></div>
</section>

<section class="wrap blk ders-sec" id="dek70-p2">
  <h2>En Part II (SOE 1)</h2>
  <div class="card soe-soru"><span class="tag basic">Pregunta inicial · ejemplo</span><p style="margin-top:10px;font-size:18px"><b>«¿Por qué puede salir negativo el exceso de bases en la gasometría de un paciente con hipercapnia aguda y sin trastorno metabólico? ¿Cómo compensa el organismo un trastorno ácido-base?»</b></p><p class="small muted" style="margin-top:6px">Pregunta redactada para este atlas, similar a la apertura de un SOE 1. Tiempo de preparación: 10 minutos.</p></div>
  <h3 style="margin:18px 0 10px">Esquema de respuesta</h3>
  <ol class="iskelet">
    <li><b>Clasifique los tampones.</b> Extracelulares: bicarbonato (pKa 6,1) y hemoglobina; intracelulares: fosfato y proteínas. [[K1 s. 332]]</li>
    <li><b>Explique el medio intracelular.</b> Alrededor de 6 mmol/L de proteínas y 6 mmol/L de fosfato; pKa ≈ 6,8, pH intracelular 6,8–7,1; tamponan el ácido carbónico y los ácidos no carbónicos. [[K2 s. 257]]</li>
    <li><b>Compare el tubo con el organismo.</b> La hemoglobina tampona el CO₂ y se forma bicarbonato; el bicarbonato permanece en el tubo, mientras que en el organismo una parte pasa al intersticio. Se alcanza el equilibrio en 10–20 minutos. [[K2 s. 257]]</li>
    <li><b>Aporte las cifras.</b> La sangre es un tercio del LEC; la hemoglobina de todo el LEC es de 5 g/100 mL y la capacidad tampón ≈ 10 mmol/L/pH. In vivo el pH desciende más y el bicarbonato aumenta menos; disminuyen el exceso de bases y la base tampón. [[K2 s. 257]]</li>
    <li><b>Exponga la consecuencia clínica.</b> El enfoque in vitro muestra una falsa acidosis metabólica en la hipercapnia aguda y una falsa alcalosis metabólica en la hipocapnia aguda; la diferencia solo es importante con valores extremos de PaCO₂ o con acidosis metabólica grave. [[K2 s. 257]]</li>
    <li><b>Termine con la compensación.</b> El objetivo es normalizar el cociente [HCO₃⁻]/PaCO₂; quimiorreceptores bulbares y carotídeos; la ventilación varía en un factor de ≈ 2 por cada cambio de 0,1 unidades de pH. La respuesta respiratoria es rápida y su capacidad tamponadora es ≈ 2 veces la de los tampones del LEC; la compensación suele ser incompleta. [[K2 s. 257]]</li>
  </ol>
  <div class="cols" style="margin-top:16px">
    <div class="note"><b>Dibuje.</b> La guía recomienda comenzar la respuesta con un diagrama [[S6 s. 11]]. Aquí sirven dos dibujos: a la izquierda, dos líneas que representan el bicarbonato plasmático (y) frente a la PaCO₂ (x), con la curva in vitro empinada y la in vivo más plana; a la derecha, el plasma y el intersticio separados por la pared capilar, con flechas de HCO₃⁻ que la atraviesan.</div>
    <div class="note plain"><b>Posibles preguntas adicionales.</b> ¿Por qué ayuda el pH intracelular al tamponamiento? ¿Cuál es el principal tampón del CO₂? ¿Por qué la capacidad tamponadora del LEC es un tercio de la de la sangre? ¿En qué situación importa la diferencia? ¿Qué quimiorreceptores detectan la acidosis metabólica? ¿Por qué la compensación respiratoria no es completa? Todas las respuestas están en las secciones anteriores. [[K2 s. 257]]</div>
  </div>
</section>

<section class="wrap blk ders-sec" id="dek70-ozet">
  <h2>Resumen</h2>
  <ul class="ozet">
    <li>La célula contiene ≈ 6 mmol/L de proteínas y 6 mmol/L de fosfato; son tampones potentes porque su pKa ≈ 6,8 y el pH intracelular es 6,8–7,1. [[K2 s. 257]]</li>
    <li>El CO₂ añadido es tamponado principalmente por la hemoglobina; el bicarbonato formado se difunde también al intersticio in vivo en 10–20 minutos. [[K2 s. 257]]</li>
    <li>Todo el LEC se comporta como un único compartimento con hemoglobina de 5 g/100 mL y capacidad tampón ≈ 10 mmol/L/pH (un tercio de la de la sangre). [[K2 s. 257]]</li>
    <li>In vivo el pH desciende más y el bicarbonato aumenta menos; el exceso de bases y la base tampón disminuyen respecto a in vitro. [[K2 s. 257]]</li>
    <li>El método in vitro sugiere una falsa acidosis metabólica en la hipercapnia aguda y una falsa alcalosis metabólica en la hipocapnia aguda; la diferencia es pequeña en la mayoría de las situaciones clínicas. [[K2 s. 257]]</li>
    <li>La compensación corrige el cociente [HCO₃⁻]/PaCO₂, pero por lo general es incompleta; la respuesta respiratoria, mediada por los quimiorreceptores bulbares y carotídeos, es rápida y su capacidad tamponadora es ≈ 2 veces la de los tampones del LEC. [[K2 s. 257]]</li>
  </ul>
  <div data-viz="tamam" data-bolum="ek70"></div>
  <nav class="ders-gec" aria-label="Entre capítulos">
    <a href="#/dersler/fizyoloji/70">← Capítulo 70 · Fisiología ácido-base</a>
    <a href="#/dersler/fizyoloji/71">Siguiente: Capítulo 71 · Micción →</a>
  </nav>
</section>`,
};
