/* Fizyoloji Bölüm 11 · Ventilasyon ve ölü boşluk (K1 İngilizce baskı s. 45–49).
   Ders metni, sorular ve bileşen açıklamaları bu atlas için yazılmıştır; kitaptan metin, tablo ya da şekil kopyalanmaz.
   Her olgusal bilgi K1 sayfa işaretiyle İngilizce özgün sayfaya bağlıdır. */
VERI.sorular = VERI.sorular || {};
VERI.sorular['fiz11-1'] = {
  no: 1, kok: 'Sobre el espacio muerto:', kagit: 'Paper A · fisiología, capítulo 11', kaynak: '[[K1 s. 45–46]]',
  onermeler: [
    { t: 'El decúbito supino reduce el espacio muerto anatómico al disminuir el volumen pulmonar y el calibre de las vías aéreas.', d: true, n: 'Verdadero. En decúbito supino disminuye el volumen pulmonar, las vías aéreas se estrechan y el espacio muerto anatómico se reduce. Por el contrario, con un volumen pulmonar alto la tracción radial ensancha las vías aéreas. [[K1 s. 45]]' },
    { t: 'El espacio muerto alveolar se mide directamente con el método de Fowler.', d: false, n: 'Falso. El espacio muerto alveolar no se puede medir directamente. El espacio muerto fisiológico se mide con la ecuación de Bohr y el anatómico con el método de Fowler; el alveolar se calcula como la diferencia entre ambos. [[K1 s. 45]]' },
    { t: 'La broncoconstricción aumenta el espacio muerto anatómico.', d: false, n: 'Falso. La broncoconstricción reduce el calibre de las vías aéreas y el espacio muerto anatómico disminuye. Lo que lo aumenta es la broncodilatación. [[K1 s. 45]]' },
    { t: 'Una presión arterial pulmonar baja aumenta el espacio muerto alveolar al generar una relación V̇/Q̇ alta en los vértices pulmonares.', d: true, n: 'Verdadero. Por ejemplo, cuando disminuye el gasto del ventrículo derecho, los vértices se perfunden mal; como en la postura erguida, V̇/Q̇ aumenta y también el espacio muerto alveolar. [[K1 s. 45]]' },
    { t: 'La embolia pulmonar hace que los alvéolos distales a la arteria obstruida se perfundan pero no se ventilen.', d: false, n: 'Falso. Es al revés: los alvéolos distales se ventilan pero no se perfunden; por eso aumenta el espacio muerto alveolar. La embolia puede deberse a un trombo, gas, grasa o líquido amniótico. [[K1 s. 46]]' },
  ],
};
VERI.sorular['fiz11-2'] = {
  no: 2, kok: 'Sobre la ventilación, la PaCO₂ y el espacio muerto mecánico:', kagit: 'Paper A · fisiología, capítulo 11', kaynak: '[[K1 s. 46–47]]',
  onermeler: [
    { t: 'Dos pacientes con un espacio muerto anatómico de 150 mL tienen la misma ventilación alveolar si uno respira con un VT de 250 mL a 30/min y el otro con un VT de 500 mL a 15/min.', d: false, n: 'Falso. Las ventilaciones minuto son iguales (7500 mL/min), pero no las alveolares: (250 − 150) × 30 = 3000 mL/min y (500 − 150) × 15 = 5250 mL/min. La PaCO₂ del paciente con respiración rápida y superficial es mayor. [[K1 s. 47]]' },
    { t: 'El circuito circular está diseñado para permitir la reinhalación de los gases, ya que el CO₂ se absorbe y se repone el O₂.', d: true, n: 'Verdadero. En el circuito circular el CO₂ se elimina con un absorbente (p. ej., cal sodada) y se añade O₂. El circuito de Bain (Mapleson D), en cambio, arrastra el gas usado en ventilación espontánea con un flujo alto de gas fresco. [[K1 s. 47]]' },
    { t: 'Si la tasa metabólica aumenta sin un incremento compensador de la ventilación alveolar, aparece hipercapnia.', d: true, n: 'Verdadero. El ejemplo del libro es el CO₂ teleespiratorio que sube progresivamente en un paciente ventilado con hipertermia maligna (hiperpirexia maligna). [[K1 s. 47]]' },
    { t: 'El principal determinante de la PaCO₂ es la ventilación minuto.', d: false, n: 'Falso. El principal determinante es la ventilación alveolar: PaCO₂ = K × V̇CO₂ / V̇A. La ventilación minuto no tiene en cuenta la ventilación del espacio muerto. [[K1 s. 46–47]]' },
    { t: 'Si el espacio muerto mecánico supera el volumen corriente, la persona solo respira gas usado y se vuelve cada vez más hipoxémica.', d: true, n: 'Verdadero. Al final de la espiración el tubo de buceo (espacio muerto mecánico) está lleno de gas alveolar y es lo primero que se inhala al comienzo de la siguiente respiración. Si su volumen supera el volumen corriente, todo el gas inhalado es gas usado. [[K1 s. 47]]' },
  ],
};
VERI.sorular['fiz11-3'] = {
  no: 3, kok: 'Sobre la medición del espacio muerto:', kagit: 'Paper A · fisiología, capítulo 11', kaynak: '[[K1 s. 47–49]]',
  onermeler: [
    { t: 'En la curva de Fowler, el espacio muerto anatómico se lee en el punto donde empieza la meseta de la fase 3.', d: false, n: 'Falso. El espacio muerto anatómico es el punto medio de la fase 2 de la curva: el volumen en que las áreas A y B son iguales. [[K1 s. 48]]' },
    { t: 'En el método de Fowler, el gas espirado en la fase 1 no contiene N₂.', d: true, n: 'Verdadero. La fase 1 es el gas que llena el espacio muerto anatómico y contiene solo O₂; no ha participado en el intercambio de gases. [[K1 s. 48]]' },
    { t: 'El aumento brusco de N₂ en la fase 4 de la curva de Fowler refleja la salida del gas rico en N₂ de los alvéolos apicales cuando se cierran las vías aéreas pequeñas de las regiones declives.', d: true, n: 'Verdadero. La mayor parte del O₂ inspirado entra en los alvéolos basales, más distensibles, y diluye más su N₂. Cuando se cierran las vías aéreas pequeñas basales, solo se vacían los alvéolos apicales y el N₂ sube de golpe. [[K1 s. 48]]' },
    { t: 'En la respiración corriente normal, la relación entre el espacio muerto fisiológico y el volumen corriente (VD/VT) es de aproximadamente 0,2–0,35.', d: true, n: 'Verdadero. La ecuación de Bohr da esta relación. El valor es la relación calculada con la PCO₂ del gas espirado mixto (véase la Nota del Atlas en la sección del método de Bohr). [[K1 s. 48]]' },
    { t: 'La ecuación de Bohr se basa en el supuesto de que parte del CO₂ espirado procede del espacio muerto.', d: false, n: 'Falso. La ecuación se basa en el principio de que todo el CO₂ procede de los alvéolos ventilados y perfundidos y nada del espacio muerto: la fracción de CO₂ del gas del espacio muerto es cero (FD = 0). [[K1 s. 48–49]]' },
  ],
};

const D11_NAV = [
  ['d11-tanim', 'Definición y tipos'], ['d11-etken', 'Factores'], ['d11-vent', 'Ventilación y PaCO₂'], ['d11-mekanik', 'Clínica: espacio muerto mecánico'],
  ['d11-fowler', 'Método de Fowler'], ['d11-bohr', 'Método de Bohr'], ['d11-p1', 'Part I'], ['d11-p2', 'Part II'], ['d11-ozet', 'Resumen'],
];

SAYFALAR['dersler/fizyoloji/11'] = {
  grup: 'dersler', eyebrow: 'Fisiología · Parte 2 · Fisiología respiratoria · Capítulo 11', baslik: 'Ventilación y espacio muerto',
  lede: 'Una parte de cada respiración no participa nunca en el intercambio de gases. Este capítulo trata los tipos de espacio muerto y los factores que lo modifican, la ventilación minuto y alveolar, la relación inversa entre la ventilación alveolar y la PaCO₂, el espacio muerto mecánico en anestesia y la medición del espacio muerto con los métodos de Fowler y Bohr. [[K1 s. 45–49]]',
  html: `
<nav class="wrap ders-nav" aria-label="En este capítulo">${D11_NAV.map(([id, ad], i) => `<button type="button" data-scroll="${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="d11-tanim">
  <h2>Espacio muerto: definición y tres tipos</h2>
  <p class="intro">La parte del volumen corriente (V<sub>T</sub>) que llega a los alvéolos perfundidos es el volumen alveolar (V<sub>A</sub>); la parte que no participa en absoluto en el intercambio de gases y permanece en las vías aéreas de conducción o en alvéolos no perfundidos es el espacio muerto (V<sub>D</sub>): <b>V<sub>T</sub> = V<sub>A</sub> + V<sub>D</sub></b>. [[K1 s. 45]]</p>
  <div class="viz">
    <div class="viz-head"><h3>¿Adónde va el aire inspirado? Tipos de espacio muerto y su medición</h3></div>
    <div data-viz="f11_tanim"></div>
    <p class="viz-cap" aria-live="polite"><b>Una respiración de 500 mL.</b> Pulse una región para ver de qué tipo de espacio muerto se trata, cuál es su volumen y cómo se mide. [[K1 s. 45, 47]]</p>
    <p class="viz-foot">Esquema; las cifras corresponden a un varón de 70 kg [[K1 s. 45, 47]]. En la línea de definición del espacio muerto alveolar, el libro imprimió por error el símbolo V<sub>D</sub><sup>Anat</sup>; lo correcto es V<sub>D</sub><sup>Alv</sup>.</p>
  </div>
  <div class="blk-body">
    <p>El <b>espacio muerto anatómico</b> (V<sub>D</sub><sup>Anat</sup>) es el volumen de las vías aéreas superiores y de las primeras 16 generaciones del árbol traqueobronquial, que forman las vías de conducción (capítulos 6 y 7). En un varón de 70 kg su valor típico es 150 mL: ≈2 mL/kg, aproximadamente un tercio del V<sub>T</sub> normal (7 mL/kg). [[K1 s. 45]]</p>
    <p>El <b>espacio muerto alveolar</b> (V<sub>D</sub><sup>Alv</sup>) es el volumen total de los alvéolos que están ventilados pero no participan en el intercambio de gases por perfusión insuficiente (desajuste V̇/Q̇; capítulo 15). En el pulmón normal es despreciable, porque la ventilación y la perfusión están bien acopladas. El <b>espacio muerto fisiológico</b> es el espacio muerto total: V<sub>D</sub><sup>Phys</sup> = V<sub>D</sub><sup>Anat</sup> + V<sub>D</sub><sup>Alv</sup>. [[K1 s. 45]]</p>
    <p>El espacio muerto anatómico se mide con el método de Fowler y el fisiológico con la ecuación de Bohr; el alveolar no se puede medir directamente, se calcula por la diferencia entre ambos. En anestesia se les añade el espacio muerto mecánico del equipo. [[K1 s. 45, 47]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d11-etken">
  <h2>¿Qué modifica el espacio muerto?</h2>
  <p class="intro">El espacio muerto anatómico varía con el tamaño y el calibre de las vías aéreas; el alveolar aumenta cuando disminuye la perfusión de los alvéolos ventilados o la superficie de intercambio gaseoso. [[K1 s. 45–46]]</p>
  <div class="viz">
    <div class="viz-head"><h3>Mapa del espacio muerto: pruebe los factores</h3></div>
    <div data-viz="f11_tipler"></div>
    <p class="viz-cap" aria-live="polite"><b>Pulmón normal.</b> De una respiración de 500 mL, unos 150 mL permanecen en las vías aéreas de conducción (espacio muerto anatómico); como la ventilación y la perfusión están bien acopladas, el espacio muerto alveolar es despreciable. Seleccione un factor: ¿qué espacio muerto modifica y en qué sentido? [[K1 s. 45, 47]]</p>
    <p class="viz-foot">Esquema: solo 150 mL y 500 mL proceden del libro [[K1 s. 45, 47]]; el dibujo muestra únicamente el sentido del cambio.</p>
  </div>
  <div class="tbl-wrap" style="margin-top:14px">
    <table class="tbl">
      <thead><tr><th>Factor</th><th>Cambio</th><th>Mecanismo</th></tr></thead>
      <tbody>
        <tr><th>Paciente de gran tamaño</th><td>Anatómico ↑</td><td>Crece a medida que crecen los pulmones. [[K1 s. 45]]</td></tr>
        <tr><th>Volumen pulmonar alto</th><td>Anatómico ↑</td><td>La tracción radial sobre las paredes de las vías aéreas aumenta su calibre. [[K1 s. 45]]</td></tr>
        <tr><th>Decúbito supino</th><td>Anatómico ↓</td><td>Disminuye el volumen pulmonar y se reduce el calibre de las vías aéreas. [[K1 s. 45]]</td></tr>
        <tr><th>Broncoconstricción / broncodilatación</th><td>Anatómico ↓ / ↑</td><td>El calibre de las vías aéreas disminuye / aumenta. [[K1 s. 45]]</td></tr>
        <tr><th>Postura erguida</th><td>Alveolar ↑</td><td>Por la gravedad, la sangre apenas perfunde los vértices (zona 2 de West; capítulo 16): los alvéolos apicales están bien ventilados pero mal perfundidos. [[K1 s. 45]]</td></tr>
        <tr><th>Presión arterial pulmonar baja<br><span class="small muted">p. ej., gasto del ventrículo derecho ↓</span></th><td>Alveolar ↑</td><td>Como en la postura erguida, los vértices se perfunden mal y V̇/Q̇ aumenta. [[K1 s. 45]]</td></tr>
        <tr><th>PEEP y ventilación con presión positiva</th><td>Alveolar ↑</td><td>Aumenta la presión alveolar y se comprimen los capilares apicales (zona 1 de West); el aumento de la presión intratorácica reduce el retorno venoso y, por tanto, la presión arterial pulmonar. [[K1 s. 45–46]]</td></tr>
        <tr><th>Embolia pulmonar<br><span class="small muted">trombo, gas, grasa, líquido amniótico</span></th><td>Alveolar ↑</td><td>Los alvéolos distales a la arteria obstruida se ventilan pero no se perfunden. [[K1 s. 46]]</td></tr>
        <tr><th>EPOC</th><td>Alveolar ↑</td><td>La destrucción de los tabiques ensancha los espacios aéreos y reduce la superficie de intercambio gaseoso; la mayor parte del aire que entra no puede participar en él. [[K1 s. 46]]</td></tr>
      </tbody>
    </table>
  </div>
</section>

<section class="wrap blk ders-sec" id="d11-vent">
  <h2>Ventilación minuto, ventilación alveolar y PaCO₂</h2>
  <p class="intro">La ventilación es la entrada y salida de aire de los pulmones; solo la fracción alveolar de la ventilación minuto participa en el intercambio de gases y es la que determina la PaCO₂. [[K1 s. 46–47]]</p>
  <div class="viz">
    <div class="viz-head"><h3>Ventilación minuto, ventilación alveolar y PaCO₂</h3></div>
    <div data-viz="f11_dakika"></div>
    <p class="viz-cap" aria-live="polite"><b>Paciente 1.</b> 500 mL × 15/min: V̇<sub>E</sub> 7500, V̇<sub>A</sub> 5250 mL/min; 150 mL de cada respiración (30%) permanecen en el espacio muerto. Pase al paciente 2: V̇<sub>E</sub> no cambia y el punto sube sobre la hipérbola. [[K1 s. 47]]</p>
    <p class="viz-foot">Modelo: espacio muerto anatómico 150 mL [[K1 s. 45]]; PaCO₂ = 0,115 × V̇CO₂ / V̇<sub>A</sub> (kPa; para el coeficiente, véase la nota inferior); V̇CO₂ en reposo 200 mL/min [[K1 s. 39]]; 300 y 400 mL/min son valores de ejemplo. Los valores absolutos de PaCO₂ son esquemáticos.</p>
  </div>
  <div class="tbl-wrap" style="margin-top:14px">
    <table class="tbl">
      <thead><tr><th>Ventilación</th><th>Definición</th><th>Ecuación</th></tr></thead>
      <tbody>
        <tr><th>Ventilación minuto</th><td>Aire inspirado por minuto (V̇<sub>E</sub>)</td><td>V̇<sub>E</sub> = V<sub>T</sub> × FR [[K1 s. 46]]</td></tr>
        <tr><th>Ventilación alveolar</th><td>Fracción de V̇<sub>E</sub> que participa en el intercambio de gases (V̇<sub>A</sub>)</td><td>V̇<sub>A</sub> = V<sub>A</sub> × FR = (V<sub>T</sub> − V<sub>D</sub>) × FR [[K1 s. 46]]</td></tr>
        <tr><th>Ventilación del espacio muerto</th><td>Fracción de V̇<sub>E</sub> que no participa en el intercambio de gases (V̇<sub>D</sub>)</td><td>V̇<sub>D</sub> = V<sub>D</sub> × FR = (V<sub>T</sub> − V<sub>A</sub>) × FR [[K1 s. 46]]</td></tr>
        <tr><th>Total</th><td>V es el volumen por respiración (mL), V̇ el volumen por minuto y FR el número de respiraciones por minuto</td><td>V̇<sub>E</sub> = V̇<sub>A</sub> + V̇<sub>D</sub> [[K1 s. 46]]</td></tr>
      </tbody>
    </table>
  </div>
  <div class="blk-body" style="margin-top:14px">
    <p>Cuanto mayor es V̇<sub>A</sub>, más se renueva el gas alveolar con aire atmosférico. Como el CO₂ del aire atmosférico es despreciable, la PCO₂ alveolar (PACO₂) disminuye; esto facilita la difusión del CO₂ a través de la barrera alveolocapilar y la PCO₂ arterial (PaCO₂) también disminuye. El resultado es una relación inversa, como la hipérbola de la figura: [[K1 s. 46]]</p>
  </div>
  <div class="card basic" style="margin:10px 0 14px">
    <span class="tag basic">Ecuación fundamental · ecuación de la PaCO₂</span>
    <p style="font-size:20px;margin-top:6px"><b>PaCO₂ = K × V̇CO₂ / V̇<sub>A</sub></b></p>
    <p class="small muted" style="margin-top:6px">V̇CO₂: tasa de producción metabólica de CO₂ (mL/min) · V̇<sub>A</sub> (L/min) · K: coeficiente de corrección que adapta estas unidades a las de la PaCO₂. [[K1 s. 46–47]]</p>
  </div>
  <div class="blk-body"><ul>
    <li>Con una tasa metabólica constante, duplicar V̇<sub>A</sub> reduce la PaCO₂ a la mitad. [[K1 s. 46–47]]</li>
    <li>Si la tasa metabólica aumenta sin un incremento compensador de V̇<sub>A</sub>, aparece hipercapnia: por ejemplo, el CO₂ teleespiratorio que sube progresivamente en un paciente ventilado con hipertermia maligna (hiperpirexia maligna). [[K1 s. 47]]</li>
    <li>El principal determinante de la PaCO₂ es V̇<sub>A</sub>; V̇<sub>E</sub> no tiene en cuenta la ventilación del espacio muerto. [[K1 s. 47]]</li>
  </ul></div>
  <div class="card clin" style="margin-top:14px">
    <span class="tag clin">Relevancia clínica · hiperventilación</span>
    <h3 style="margin-top:8px">La misma ventilación minuto, distinta PaCO₂</h3>
    <p>Dos pacientes con pulmones normales tienen una V̇<sub>E</sub> de 7500 mL/min: el paciente 1 respira 500 mL × 15/min y el paciente 2, 250 mL × 30/min. Como el espacio muerto anatómico es ≈150 mL en ambos, V̇<sub>A</sub> es (500 − 150) × 15 = 5250 mL/min en el paciente 1 y (250 − 150) × 30 = 3000 mL/min en el paciente 2. Las PaCO₂ no son iguales: la del paciente 1, con mayor V̇<sub>A</sub>, es más baja. [[K1 s. 47]]</p>
  </div>
  <div class="note plain" style="margin-top:12px"><b>Nota del Atlas.</b> Cuando la PaCO₂ está en kPa, el libro da K = 0,015; con las unidades indicadas (V̇CO₂ en mL/min, V̇<sub>A</sub> en L/min) el valor correcto es ≈ <b>0,115</b> (0,863 para mmHg). Comprobación: con una V̇CO₂ en reposo ≈ 200 mL/min [[K1 s. 39]] y una V̇<sub>A</sub> de 4,3 L/min, 0,115 × 200 / 4,3 ≈ 5,3 kPa; con 0,015 el resultado sería 0,7 kPa, que no es fisiológico.</div>
</section>

<section class="wrap blk ders-sec" id="d11-mekanik">
  <h2>Relevancia clínica: anestesia y espacio muerto mecánico</h2>
  <p class="intro">El tercer tipo, propio de la anestesia, es el espacio muerto del equipo: el <b>espacio muerto mecánico</b> es la parte del circuito respiratorio que al final de la espiración contiene gas espirado. Este gas se reinhala al comienzo de la siguiente respiración. [[K1 s. 47]]</p>
  <div class="viz">
    <div class="viz-head"><h3>Tubo de buceo: espacio muerto mecánico y reinhalación</h3></div>
    <div data-viz="f11_yeniden"></div>
    <p class="viz-cap" aria-live="polite"><b>Sin tubo de buceo.</b> La primera parte de la espiración es gas del espacio muerto que no ha sufrido intercambio gaseoso; el resto es gas alveolar con CO₂ y vapor de agua y con PO₂ baja. Aumente el volumen del tubo y observe qué se inhala al comienzo de la siguiente respiración. [[K1 s. 47]]</p>
    <p class="viz-foot">Modelo de émbolo esquemático: el gas avanza por orden, sin mezclarse. En el adulto, V<sub>T</sub> 500 mL y espacio muerto anatómico 150 mL [[K1 s. 45, 47]]; los valores del niño de 10 kg se derivan de las proporciones del libro, 7 mL/kg y 2 mL/kg [[K1 s. 45]]. Los volúmenes del dispositivo y del tubo son ejemplos.</p>
  </div>
  <div class="blk-body" style="margin-top:14px">
    <p>Ya sea un circuito de Bain, un circuito circular o una simple mascarilla Hudson, todo dispositivo de vía aérea aumenta inevitablemente el espacio muerto mecánico. En una persona que respira con un tubo de buceo, al final de la espiración todo el tubo está lleno de gas alveolar, y ese gas se inhala al comienzo de la siguiente respiración, antes de que llegue gas fresco de la atmósfera: <b>reinhalación</b>. [[K1 s. 47]]</p>
    <p>El gas reinhalado tiene una PO₂ menor y una PCO₂ mayor que el aire atmosférico: riesgo de hipoxemia e hipercapnia. Cuanto mayor es el espacio muerto mecánico, mayor es la reinhalación; si supera el V<sub>T</sub>, la persona solo respira gas «usado» y se vuelve cada vez más hipoxémica. Por eso los circuitos se diseñan para evitar la reinhalación: [[K1 s. 47]]</p>
  </div>
  <div class="cols" style="margin:10px 0 14px">
    <div class="card"><span class="tag basic">La evita por arrastre</span><h3 style="margin-top:8px">Circuito de Bain (Mapleson D)</h3><p>En ventilación espontánea requiere un flujo alto de gas fresco: el gas usado se arrastra a lo largo del tubo durante la pausa espiratoria. [[K1 s. 47]]</p></div>
    <div class="card"><span class="tag clin">La hace inocua</span><h3 style="margin-top:8px">Circuito circular</h3><p>Está diseñado para permitir la reinhalación: el CO₂ se absorbe (p. ej., con cal sodada) y se repone el O₂. [[K1 s. 47]]</p></div>
  </div>
  <div class="card clin">
    <span class="tag clin">Relevancia clínica</span>
    <h3 style="margin-top:8px">Espacio muerto mecánico en anestesia pediátrica</h3>
    <p>Por el volumen de los dispositivos y tubos entre el paciente y el circuito, cierta reinhalación es inevitable; para que V̇<sub>A</sub> no cambie, V̇<sub>E</sub> debe aumentar para compensar la ventilación del espacio muerto añadido. Esto es especialmente importante en niños, en quienes el espacio muerto mecánico puede constituir una parte importante del espacio muerto fisiológico; el espacio muerto mecánico se reduce al mínimo: se recortan los tubos endotraqueales, se acorta el tubo de conexión (catheter mount) y se limita el uso de conectores acodados. [[K1 s. 47]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d11-fowler">
  <h2>Método de Fowler: medición del espacio muerto anatómico</h2>
  <p class="intro">El método de Fowler es un lavado de nitrógeno (N₂) con una sola respiración: tras una inspiración de O₂ puro, la primera parte del gas espirado, que no contiene N₂, procede del espacio muerto anatómico; la misma curva proporciona también la capacidad de cierre (CC; capítulo 12). [[K1 s. 47–48]]</p>
  <div class="viz">
    <div class="viz-head"><h3>Curva de Fowler: lavado de N₂ con una sola respiración</h3></div>
    <div data-viz="f11_fowler"></div>
    <p class="viz-cap" aria-live="polite"><b>Preparación.</b> El paciente respira aire ambiente con volúmenes corrientes; los alvéolos contienen N₂. Siga los pasos: inspiración de O₂, espiración lenta y las cuatro fases de la curva. En la fase 2, arrastre la línea vertical para igualar las áreas A y B. [[K1 s. 48]]</p>
    <p class="viz-foot">Curva esquemática; el eje del N₂ está dibujado en valores relativos (en la figura del libro la escala es de 0–40%) [[K1 s. 48]]. Espacio muerto anatómico 150 mL [[K1 s. 45]], capacidad vital 4500 mL [[K1 s. 50]]; el volumen de cierre es esquemático.</p>
  </div>
  <div class="blk-body" style="margin-top:14px">
    <p>El paciente respira aire ambiente con volúmenes corrientes; al final de una espiración corriente normal (CRF) realiza una inspiración de capacidad vital con O₂ al 100% y después espira lentamente a través de una boquilla hasta la espiración máxima (volumen residual, VR). Un espirómetro conectado a la boquilla mide el volumen espirado y un analizador rápido de N₂ mide la concentración de N₂; el gráfico de N₂ frente al volumen espirado tiene cuatro fases. [[K1 s. 48]]</p>
  </div>
  <div class="tbl-wrap" style="margin:14px 0">
    <table class="tbl">
      <thead><tr><th>Fase</th><th>Gas espirado</th><th>En la curva</th></tr></thead>
      <tbody>
        <tr><th>Fase 1</th><td>Gas del espacio muerto anatómico: solo O₂</td><td>Sin N₂ [[K1 s. 48]]</td></tr>
        <tr><th>Fase 2</th><td>Mezcla de gas del espacio muerto y gas alveolar</td><td>El N₂ sube rápidamente; el punto medio (área A = área B) es el espacio muerto anatómico [[K1 s. 48]]</td></tr>
        <tr><th>Fase 3</th><td>Solo gas alveolar</td><td>Meseta de N₂, con ligera pendiente ascendente [[K1 s. 48]]</td></tr>
        <tr><th>Fase 4</th><td>Gas rico en N₂ de los alvéolos apicales</td><td>En la CC, es decir, el volumen pulmonar en que las vías aéreas más pequeñas de las regiones declives empiezan a cerrarse en la espiración, el N₂ aumenta bruscamente [[K1 s. 48]]</td></tr>
      </tbody>
    </table>
  </div>
  <div class="blk-body">
    <p>La causa de la fase 4 es regional: como los alvéolos basales son más distensibles que los apicales, la mayor parte del O₂ inspirado entra en ellos y diluye más su N₂. En la espiración se vacían primero los alvéolos basales; cuando se cierran las vías aéreas de las regiones declives, solo sale el gas de los alvéolos apicales, rico en N₂, y el N₂ espirado sube de golpe. [[K1 s. 48]]</p>
  </div>
  <div class="note plain" style="margin-top:12px"><b>Nota del Atlas.</b> La «inspiración de capacidad vital desde la CRF» del libro es contradictoria: la inspiración desde la CRF puede llegar como máximo a la capacidad inspiratoria; en la prueba estándar de N₂ con una sola respiración, el paciente primero espira hasta el VR y luego inspira O₂ al 100% hasta la CPT. En la curva, el volumen espirado desde el comienzo de la fase 4 hasta el VR es el volumen de cierre (VC), y la capacidad de cierre es VR + VC [[K1 s. 55]]; la ligera pendiente de la fase 3 se debe a que la ventilación no es homogénea (las unidades con más N₂ se vacían más tarde).</div>
</section>

<section class="wrap blk ders-sec" id="d11-bohr">
  <h2>Método de Bohr: medición del espacio muerto fisiológico</h2>
  <p class="intro">La ecuación de Bohr da la relación entre el espacio muerto fisiológico y el volumen corriente, V<sub>D</sub>/V<sub>T</sub>; en la respiración corriente el valor «normal» es 0,2–0,35. [[K1 s. 48]]</p>
  <div class="viz">
    <div class="viz-head"><h3>Ecuación de Bohr: ¿de dónde procede el CO₂ espirado?</h3></div>
    <div data-viz="f11_bohr"></div>
    <p class="viz-cap" aria-live="polite"><b>Paso 1.</b> El volumen corriente es la suma del volumen alveolar y el espacio muerto: V<sub>T</sub> = V<sub>A</sub> + V<sub>D</sub>, es decir, V<sub>A</sub> = V<sub>T</sub> − V<sub>D</sub>. [[K1 s. 48]]</p>
    <p class="viz-foot">Modelo: en los alvéolos perfundidos, PACO₂ = PaCO₂ = 5,3 kPa [[K1 s. 39]]; el gas del espacio muerto no contiene CO₂ [[K1 s. 49]]. La PaCO₂ se mantiene constante; las cifras son esquemáticas.</p>
  </div>
  <div class="card basic" style="margin:14px 0">
    <span class="tag basic">Ecuación fundamental · ecuación de Bohr</span>
    <p style="font-size:20px;margin-top:6px"><b>V<sub>D</sub>/V<sub>T</sub> = (PACO₂ − PĒCO₂) / PACO₂</b></p>
    <p class="small muted" style="margin-top:6px">PACO₂: presión parcial de CO₂ alveolar; PĒCO₂: la del gas espirado (mixto). Para facilitar la medición se sustituye PACO₂ por PaCO₂; se extrae la muestra para la gasometría arterial al mismo tiempo que se mide el CO₂ espirado. [[K1 s. 48–49]]</p>
  </div>
  <div class="blk-body">
    <p>La ecuación se basa en un solo principio: todo el CO₂ procede del gas alveolar, es decir, de los alvéolos ventilados y perfundidos a la vez, y nada procede del espacio muerto. Si F<sub>A</sub>, F<sub>E</sub> y F<sub>D</sub> son las fracciones de CO₂ del gas alveolar, espirado y del espacio muerto, el CO₂ espirado es la suma de las dos fuentes: V<sub>T</sub> × F<sub>E</sub> = V<sub>A</sub> × F<sub>A</sub> + V<sub>D</sub> × F<sub>D</sub>. [[K1 s. 48–49]]</p>
    <p>Al sustituir F<sub>D</sub> = 0 y V<sub>A</sub> = V<sub>T</sub> − V<sub>D</sub> y desarrollar el paréntesis, se obtiene V<sub>D</sub> × F<sub>A</sub> = V<sub>T</sub> × (F<sub>A</sub> − F<sub>E</sub>), es decir, V<sub>D</sub>/V<sub>T</sub> = (F<sub>A</sub> − F<sub>E</sub>) / F<sub>A</sub>. Como las presiones parciales son proporcionales a las concentraciones, esta es la ecuación de Bohr. [[K1 s. 49]]</p>
  </div>
  <div class="note plain" style="margin-top:12px"><b>Nota del Atlas.</b> El libro sustituye PĒCO₂ por la PCO₂ teleespiratoria y da la ecuación «simplificada» (PaCO₂ − PETCO₂) / PaCO₂; esto no es correcto, porque F<sub>E</sub> es la fracción de CO₂ <b>mixta</b> de todo el gas espirado (bolsa de Douglas o capnografía volumétrica), mientras que el gas teleespiratorio es gas alveolar y esa relación refleja sobre todo el espacio muerto alveolar. El intervalo 0,2–0,35 corresponde a la relación calculada con la PCO₂ espirada mixta; en el examen escriba la ecuación de Bohr–Enghoff como V<sub>D</sub>/V<sub>T</sub> = (PaCO₂ − PĒCO₂) / PaCO₂.</div>
</section>

<section class="wrap blk ders-sec" id="d11-p1">
  <h2>En la Part I</h2>
  <p class="intro">Las preguntas MTF de este capítulo se centran sobre todo en las definiciones, el sentido de los cambios y las ecuaciones: los tres tipos de espacio muerto y 150 mL ≈ 2 mL/kg; qué factor aumenta y cuál reduce el espacio muerto anatómico; las situaciones que aumentan el espacio muerto alveolar y sus mecanismos (zona 2, zona 1, embolia, EPOC); las ecuaciones de V̇<sub>E</sub>, V̇<sub>A</sub> y V̇<sub>D</sub>; la relación inversa entre V̇<sub>A</sub> y PaCO₂; el espacio muerto mecánico y la reinhalación; las cuatro fases de la curva de Fowler y el supuesto de la ecuación de Bohr. Las preguntas siguientes se han escrito para este atlas; la explicación de cada enunciado remite a su página del libro.</p>
  <div class="viz"><div data-viz="mtf" data-q="fiz11-1"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="fiz11-2"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="fiz11-3"></div></div>
</section>

<section class="wrap blk ders-sec" id="d11-p2">
  <h2>En la Part II (SOE 1)</h2>
  <div class="card soe-soru"><span class="tag basic">Pregunta inicial · ejemplo</span><p style="margin-top:10px;font-size:18px"><b>«¿Qué es el espacio muerto y cómo se clasifica? ¿Cómo se miden el espacio muerto anatómico y el fisiológico? Explique la relación de la ventilación alveolar con la PaCO₂.»</b></p><p class="small muted" style="margin-top:6px">Pregunta escrita para este atlas, similar a la apertura de un SOE 1. Tiempo de preparación: 10 minutos.</p></div>
  <h3 style="margin:18px 0 10px">Esquema de respuesta</h3>
  <ol class="iskelet">
    <li><b>Definición.</b> V<sub>T</sub> = V<sub>A</sub> + V<sub>D</sub>. El espacio muerto es la parte del aire inspirado que no participa en el intercambio de gases: el aire que permanece en las vías de conducción o que llega a alvéolos no perfundidos. [[K1 s. 45]]</li>
    <li><b>Tres tipos, con cifras.</b> Anatómico: vías aéreas superiores y primeras 16 generaciones; 150 mL en un paciente de 70 kg, ≈2 mL/kg, un tercio del V<sub>T</sub>. Alveolar: alvéolos ventilados pero no suficientemente perfundidos; normalmente despreciable. Fisiológico = anatómico + alveolar. En anestesia se les añade el espacio muerto mecánico. [[K1 s. 45, 47]]</li>
    <li><b>Factores.</b> Anatómico: lo aumentan el mayor tamaño corporal, el volumen pulmonar alto (tracción radial) y la broncodilatación; lo reducen el decúbito supino y la broncoconstricción. Alveolar: lo aumentan la postura erguida (zona 2), la presión arterial pulmonar baja, la PEEP y la ventilación con presión positiva (zona 1 y menor retorno venoso), la embolia pulmonar y la EPOC. [[K1 s. 45–46]]</li>
    <li><b>Ecuaciones de la ventilación.</b> V̇<sub>E</sub> = V<sub>T</sub> × FR; V̇<sub>A</sub> = (V<sub>T</sub> − V<sub>D</sub>) × FR; V̇<sub>D</sub> = V<sub>D</sub> × FR; V̇<sub>E</sub> = V̇<sub>A</sub> + V̇<sub>D</sub>. Ejemplo: 500 × 15 y 250 × 30 dan la misma V̇<sub>E</sub> (7500 mL/min), pero V̇<sub>A</sub> es 5250 frente a 3000 mL/min. [[K1 s. 46–47]]</li>
    <li><b>Ventilación alveolar y PaCO₂.</b> PaCO₂ = K × V̇CO₂ / V̇<sub>A</sub>: relación hiperbólica. Al duplicar V̇<sub>A</sub>, la PaCO₂ se reduce a la mitad; si el metabolismo aumenta sin que lo haga V̇<sub>A</sub>, aparece hipercapnia (CO₂ teleespiratorio creciente en la hipertermia maligna); la PaCO₂ la determina V̇<sub>A</sub>, no V̇<sub>E</sub>. [[K1 s. 46–47]]</li>
    <li><b>Medición.</b> Anatómico: método de Fowler (lavado de N₂ con una sola respiración; cuatro fases; punto medio A = B en la fase 2; la fase 4 es el cierre de las vías aéreas pequeñas). Fisiológico: ecuación de Bohr, V<sub>D</sub>/V<sub>T</sub> = (PaCO₂ − PĒCO₂) / PaCO₂, normal 0,2–0,35; gasometría arterial y CO₂ espirado simultáneos. Alveolar: la diferencia entre ambos. [[K1 s. 45, 47–49]]</li>
    <li><b>Termine relacionando la respuesta con la práctica clínica.</b> El espacio muerto mecánico provoca reinhalación (la PO₂ baja y la PCO₂ sube); para mantener V̇<sub>A</sub>, V̇<sub>E</sub> debe aumentar. Es especialmente importante en pediatría: acorte el tubo, acorte el tubo de conexión y reduzca el uso de conectores acodados. El circuito de Bain arrastra el gas usado con un flujo alto de gas fresco; el circuito circular permite la reinhalación absorbiendo el CO₂. [[K1 s. 47]]</li>
  </ol>
  <div class="cols" style="margin-top:16px">
    <div class="note"><b>Dibuje.</b> La guía recomienda empezar la respuesta con un diagrama [[S6 s. 11]]. Aquí son útiles dos dibujos. El primero es la curva de Fowler: nombre los ejes (volumen espirado, concentración de N₂), dibuje las cuatro fases, marque como espacio muerto anatómico la línea vertical que iguala las áreas A y B en la fase 2 e indique el punto donde empieza la fase 4. El segundo es la hipérbola PaCO₂–V̇<sub>A</sub>: muestre que al duplicar V̇<sub>A</sub> la PaCO₂ se reduce a la mitad.</div>
    <div class="note plain"><b>Posibles preguntas adicionales.</b> ¿Qué factores modifican el espacio muerto anatómico? ¿De qué dos maneras aumenta la PEEP el espacio muerto alveolar? ¿Cómo afecta la embolia pulmonar al espacio muerto? ¿Por qué la PaCO₂ de dos pacientes con la misma ventilación minuto es distinta? ¿Por qué sube el CO₂ teleespiratorio en la hipertermia maligna? Deduzca la ecuación de Bohr. ¿Por qué aparece la fase 4? ¿Cómo reduce el espacio muerto mecánico en un lactante? Todas las respuestas están más arriba. [[K1 s. 45–49]]</div>
  </div>
</section>

<section class="wrap blk ders-sec" id="d11-ozet">
  <h2>Resumen</h2>
  <ul class="ozet">
    <li>V<sub>T</sub> = V<sub>A</sub> + V<sub>D</sub>. El espacio muerto es la parte del aire inspirado que no participa en el intercambio de gases: las vías aéreas de conducción y los alvéolos no perfundidos. [[K1 s. 45]]</li>
    <li>El espacio muerto anatómico son las vías aéreas superiores y las primeras 16 generaciones: 150 mL en un paciente de 70 kg, ≈2 mL/kg, un tercio del V<sub>T</sub>. Aumenta en el paciente de gran tamaño, con volumen pulmonar alto y en la broncodilatación; disminuye en decúbito supino y en la broncoconstricción. [[K1 s. 45]]</li>
    <li>El espacio muerto alveolar son los alvéolos ventilados pero no suficientemente perfundidos; normalmente es despreciable, no se puede medir directamente y se calcula como la diferencia entre el espacio muerto fisiológico y el anatómico. Lo aumentan la postura erguida, la presión arterial pulmonar baja, la PEEP y la ventilación con presión positiva, la embolia pulmonar y la EPOC. [[K1 s. 45–46]]</li>
    <li>Espacio muerto fisiológico = anatómico + alveolar; con la ecuación de Bohr, V<sub>D</sub>/V<sub>T</sub> es normalmente 0,2–0,35. [[K1 s. 45, 48]]</li>
    <li>V̇<sub>E</sub> = V<sub>T</sub> × FR = V̇<sub>A</sub> + V̇<sub>D</sub>; V̇<sub>A</sub> = (V<sub>T</sub> − V<sub>D</sub>) × FR. Con la misma V̇<sub>E</sub>, la respiración rápida y superficial reduce la ventilación alveolar (5250 frente a 3000 mL/min). [[K1 s. 46–47]]</li>
    <li>PaCO₂ = K × V̇CO₂ / V̇<sub>A</sub>: si V̇<sub>A</sub> se duplica, la PaCO₂ se reduce a la mitad; si el metabolismo aumenta sin que lo haga V̇<sub>A</sub>, aparece hipercapnia. La PaCO₂ la determina V̇<sub>A</sub>, no V̇<sub>E</sub> (K ≈ 0,115 para kPa; Nota del Atlas). [[K1 s. 46–47]]</li>
    <li>El espacio muerto mecánico causa reinhalación; si supera el volumen corriente, solo se respira gas usado. El circuito de Bain arrastra el gas usado con un flujo alto de gas fresco y el circuito circular permite la reinhalación absorbiendo el CO₂; en pediatría el espacio muerto mecánico debe reducirse al mínimo. [[K1 s. 47]]</li>
    <li>Método de Fowler (lavado de N₂ con una sola respiración): la fase 1 es solo O₂, el punto medio de la fase 2 (A = B) es el espacio muerto anatómico, la fase 3 es la meseta alveolar y la fase 4 es el cierre de las vías aéreas pequeñas en las regiones declives. La ecuación de Bohr se basa en el supuesto de que del espacio muerto no procede CO₂. [[K1 s. 48–49]]</li>
  </ul>
  <div data-viz="tamam" data-bolum="11"></div>
  <nav class="ders-gec" aria-label="Entre capítulos">
    <a href="#/dersler/fizyoloji/10">← Capítulo 10 · Difusión alveolar</a>
    <a href="#/dersler/fizyoloji/12">Siguiente: Capítulo 12 · Volúmenes pulmonares estáticos →</a>
  </nav>
</section>`,
};
