/* Fizyoloji Bölüm 68 · Renal filtrasyon ve geri emilim (K1 İngilizce baskı s. 313–317).
   Ders metni, sorular ve bileşen açıklamaları bu atlas için yazılmıştır; kitaptan metin, tablo ya da şekil kopyalanmaz.
   Her olgusal bilgi K1 sayfa işaretiyle İngilizce özgün sayfaya bağlıdır. */
VERI.sorular = VERI.sorular || {};
VERI.sorular['fiz68-1'] = {
  no: 1, kok: 'Sobre la barrera de filtración glomerular y su selectividad:', kagit: 'Paper A · fisiología, capítulo 68', kaynak: '[[K1 s. 313]]',
  onermeler: [
    { t: 'Las tres capas de la barrera de filtración son el endotelio capilar fenestrado, la membrana basal glomerular y los podocitos.', d: true, n: 'Verdadero. Los podocitos son las células epiteliales de la cápsula de Bowman; entre sus pedicelos quedan hendiduras. [[K1 s. 313]]' },
    { t: 'Las partículas de más de 70 kDa se filtran parcialmente.', d: false, n: 'Falso. Las partículas de menos de 7 kDa se filtran libremente, las de 7–70 kDa se filtran parcialmente y las de más de 70 kDa (p. ej., las inmunoglobulinas, de unos 150 kDa) no atraviesan los poros. [[K1 s. 313]]' },
    { t: 'La albúmina (67 kDa) es lo bastante pequeña para atravesar los poros, pero no se filtra por su carga negativa.', d: true, n: 'Verdadero. Las cargas negativas de la membrana basal y de los pedicelos de los podocitos repelen la albúmina. [[K1 s. 313]]' },
    { t: 'Los aniones pequeños también son repelidos por la barrera por su carga negativa y no se filtran.', d: false, n: 'Falso. Los aniones pequeños no se acercan lo bastante a las proteínas de la barrera como para ser repelidos; se filtran libremente. [[K1 s. 313]]' },
    { t: 'Los fármacos ácidos se unen sobre todo a la α₁-glucoproteína ácida y los básicos a la albúmina.', d: false, n: 'Falso. Es al revés: los compuestos ácidos se unen a la albúmina y los básicos a la α₁-glucoproteína ácida; la fracción unida a proteínas no se filtra. [[K1 s. 313]]' },
  ],
};
VERI.sorular['fiz68-2'] = {
  no: 2, kok: 'Sobre la reabsorción y la secreción en el túbulo contorneado proximal:', kagit: 'Paper A · fisiología, capítulo 68', kaynak: '[[K1 s. 313–314]]',
  onermeler: [
    { t: 'El TCP reabsorbe aproximadamente el 67% del HCO₃⁻ filtrado.', d: false, n: 'Falso. El TCP reabsorbe el 85% del HCO₃⁻ y el 67% del Na⁺, el K⁺, el Cl⁻ y el agua. [[K1 s. 313]]' },
    { t: 'La Na⁺/K⁺-ATPasa se localiza en la membrana basolateral de la célula tubular y mantiene bajo el Na⁺ intracelular.', d: true, n: 'Verdadero. La baja concentración intracelular de Na⁺ impulsa la actividad de cotransportadores como el SGLT2 y del contratransportador Na⁺/H⁺. [[K1 s. 313–314]]' },
    { t: 'El Tmax de la glucosa es de unos 300 mg/min y se alcanza cuando la glucosa del filtrado llega a unos 12 mmol/L.', d: true, n: 'Verdadero. A partir de ese punto, a medida que aumenta la glucemia, aparece glucosa en la orina. [[K1 s. 314]]' },
    { t: 'En el embarazo la glucosuria es más frecuente porque la TFG disminuye.', d: false, n: 'Falso. En el embarazo la TFG aumenta; se filtra más glucosa hacia el túbulo y el Tmax se supera con una glucosa plasmática más baja. Los cambios hormonales también contribuyen. [[K1 s. 314]]' },
    { t: 'El probenecid reduce el aclaramiento de la penicilina.', d: true, n: 'Verdadero. Ambos se secretan por el transportador de aniones orgánicos, de capacidad limitada, que prefiere el probenecid. [[K1 s. 314]]' },
  ],
};
VERI.sorular['fiz68-3'] = {
  no: 3, kok: 'Sobre el aclaramiento, la TFG y la fracción de filtración:', kagit: 'Paper A · fisiología, capítulo 68', kaynak: '[[K1 s. 315–317]]',
  onermeler: [
    { t: 'Como la creatinina se secreta en el túbulo, su aclaramiento subestima la TFG.', d: false, n: 'Falso. El 10–20% de la creatinina excretada procede de la secreción; por eso se sobreestiman ligeramente el aclaramiento y, por tanto, la TFG. En la insuficiencia renal avanzada aumenta el error relativo. [[K1 s. 316]]' },
    { t: 'La cistatina C se filtra libremente y luego se reabsorbe en las células tubulares y se metaboliza casi por completo.', d: true, n: 'Verdadero. En el futuro, la creatinina y la cistatina C juntas podrían ser la mejor estimación de la TFG. [[K1 s. 316]]' },
    { t: 'La urea es un marcador de la TFG más exacto que la creatinina.', d: false, n: 'Falso. La producción de urea varía más que la de creatinina en función de la ingesta de proteínas, el catabolismo y el estado hormonal. La urea se reabsorbe en gran medida en el TCP y en los túbulos colectores. [[K1 s. 316]]' },
    { t: 'Con los valores típicos del libro, la presión neta de filtración en el glomérulo es de 13 mmHg.', d: true, n: 'Verdadero. (48 − 10) − (25 − 0) = 13 mmHg. [[K1 s. 315]]' },
    { t: 'Con un flujo sanguíneo renal de 1000 mL/min, un hematocrito de 0,4 y una TFG de 125 mL/min, la fracción de filtración es de aproximadamente el 20%.', d: true, n: 'Verdadero. El flujo plasmático glomerular es de unos 600 mL/min; 125/600 × 100 ≈ 20%. [[K1 s. 317]]' },
  ],
};

const D68_NAV = [
  ['d68-bariyer', 'Barrera de filtración'], ['d68-pkt', 'Reabsorción en el TCP'], ['d68-glukoz', 'Hiperglucemia y Tmax'],
  ['d68-salgi', 'Secreción tubular'], ['d68-klirens', 'Aclaramiento'], ['d68-gfr', 'TFG y fuerzas de Starling'],
  ['d68-olcum', 'Medición de la TFG'], ['d68-rrt', 'Terapia de reemplazo renal'], ['d68-ff', 'Fracción de filtración'],
  ['d68-p1', 'Part I'], ['d68-p2', 'Part II'], ['d68-ozet', 'Resumen'],
];

SAYFALAR['dersler/fizyoloji/68'] = {
  grup: 'dersler', eyebrow: 'Fisiología · Parte 6 · Capítulo 68', baslik: 'Filtración y reabsorción renales',
  lede: 'El glomérulo convierte una parte del plasma en un filtrado sin proteínas; el túbulo recupera de ese filtrado las sustancias útiles y añade los desechos. El aclaramiento traduce este proceso a un número y es la base de la medición de la TFG. [[K1 s. 313–317]]',
  html: `
<nav class="wrap ders-nav" aria-label="En este capítulo">${D68_NAV.map(([id, ad], i) => `<button type="button" data-scroll="${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="d68-bariyer">
  <h2>Barrera de filtración: ¿qué pasa y qué se retiene?</h2>
  <p class="intro">En el glomérulo, la elevada presión hidrostática capilar empuja una parte del plasma a través de una barrera de tres capas hacia el espacio de Bowman; la barrera deja pasar el agua y los solutos pequeños y retiene las células sanguíneas y las proteínas. [[K1 s. 313]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Haga pasar una molécula por la barrera</h3></div>
    <div data-viz="f68_bariyer"></div>
    <p class="viz-cap" aria-live="polite"><b>Glucosa (pequeña, sin carga).</b> Las partículas por debajo de 7 kDa atraviesan libremente las tres capas. Elija otra molécula o ajuste usted mismo el tamaño y la carga. [[K1 s. 313]]</p>
    <p class="viz-foot">Corte esquemático; el grosor de las capas y el tamaño de los poros no están a escala. Los umbrales en kDa proceden del libro.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>La unidad de filtración es el <b>corpúsculo renal</b>: el glomérulo rodeado por la cápsula de Bowman. La barrera consta, de dentro afuera, de tres capas: el <b>endotelio capilar</b> especializado, con grandes fenestraciones; la <b>membrana basal glomerular</b>, una lámina basal de sostén; y los <b>podocitos</b>, células epiteliales de la cápsula. Los pedicelos de los podocitos rodean los capilares y dejan entre sí hendiduras. [[K1 s. 313]]</p>
    <p>La selectividad depende de tres factores. <b>Tamaño:</b> el diámetro efectivo del poro lo establecen las fenestraciones y los espacios entre pedicelos. <b>Carga:</b> la mayoría de las proteínas plasmáticas tienen carga negativa al pH fisiológico y son repelidas por las cargas negativas de la membrana basal y de los podocitos; los aniones pequeños, en cambio, no se acercan lo bastante a las proteínas de la barrera como para ser repelidos y se filtran. <b>Unión a proteínas:</b> los compuestos ácidos se unen a la albúmina y los básicos a la α₁-glucoproteína ácida; la fracción unida no se filtra, lo que determina el aclaramiento de muchos fármacos. [[K1 s. 313]]</p>
    <p>La hemoglobina (69,8 kDa en el libro) es lo bastante pequeña para filtrarse; por eso debe permanecer dentro del hematíe. [[K1 s. 313]]</p>
  </div>
  <div class="note plain" style="margin-top:12px"><b>Nota del Atlas.</b> El tetrámero de hemoglobina pesa unos 64,5 kDa; al quedar libre en el plasma se disocia en dímeros αβ de unos 32 kDa, y por eso se filtra con facilidad. La carga neta de las proteínas no la determina el pKa sino el punto isoeléctrico: una proteína con punto isoeléctrico inferior a 7,4 tiene carga negativa al pH fisiológico.</div>
</section>

<section class="wrap blk ders-sec" id="d68-pkt">
  <h2>Reabsorción en el túbulo contorneado proximal</h2>
  <p class="intro">Además de los desechos, el filtrado contiene sustancias útiles como electrolitos, glucosa y aminoácidos; la nefrona las recupera y la mayor parte del trabajo la hace el túbulo contorneado proximal (TCP). [[K1 s. 313]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Transporte en una célula del TCP, paso a paso</h3></div>
    <div data-viz="f68_pkt"></div>
    <p class="viz-cap" aria-live="polite"><b>1 · Na⁺/K⁺-ATPasa.</b> La bomba de la membrana basolateral gasta ATP para sacar Na⁺ de la célula hacia el capilar peritubular y captar K⁺ a cambio; el Na⁺ intracelular desciende. Pulse «Siguiente». [[K1 s. 313]]</p>
    <p class="viz-foot">Célula esquemática; el número de transportadores y las partículas de iones son ilustrativos y los porcentajes proceden del libro.</p>
  </div>
  <div class="tbl-wrap" style="margin-top:16px"><table class="tbl">
    <thead><tr><th>Fracción reabsorbida en el TCP</th><th>Sustancia</th></tr></thead>
    <tbody>
      <tr><td><b>67%</b></td><td>Na⁺, K⁺, Cl⁻, agua</td></tr>
      <tr><td><b>85%</b></td><td>HCO₃⁻</td></tr>
      <tr><td><b>100%</b> (en una persona normal)</td><td>Glucosa, aminoácidos</td></tr>
    </tbody>
  </table></div>
  <div class="blk-body" style="margin-top:16px">
    <p>La <b>reabsorción activa</b> se da en la mayoría de las sustancias y explica la elevada actividad metabólica del riñón. La baja concentración intracelular de Na⁺ que mantiene la bomba impulsa dos tipos de transportadores secundarios: los <b>cotransportadores</b>, como el cotransportador sodio–glucosa <b>SGLT2</b>, que recupera la glucosa, y los <b>contratransportadores</b>, como el <b>contratransportador Na⁺/H⁺</b>, que interviene en la excreción de ácido. [[K1 s. 313–314]]</p>
    <p><b>Reabsorción pasiva:</b> el agua vuelve pasivamente porque el equilibrio de las fuerzas de Starling favorece la reabsorción neta (capítulo 36). Algunos electrolitos disueltos y moléculas pequeñas como la urea se reabsorben pasivamente junto con el agua. [[K1 s. 314]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d68-glukoz">
  <h2>Importancia clínica: hiperglucemia y Tmax de la glucosa</h2>
  <p class="intro">La capacidad de los cotransportadores es limitada: cuando la glucosa filtrada la supera, el exceso pasa a la orina. [[K1 s. 314]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Glucosa filtrada, reabsorbida y excretada al subir la glucosa plasmática</h3></div>
    <div data-viz="f68_tmax"></div>
    <p class="viz-cap" aria-live="polite"><b>Glucosa plasmática 5 mmol/L.</b> Toda la glucosa filtrada se reabsorbe; no hay glucosa en la orina. Aumente la glucosa plasmática o elija «Embarazo». [[K1 s. 314]]</p>
    <p class="viz-foot">Esquemático; modelo ideal con umbral nítido. El Tmax ≈ 300 mg/min y el umbral ≈ 12 mmol/L proceden del libro; la magnitud del aumento de la TFG en el embarazo es ilustrativa.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>La capacidad máxima de reabsorción de glucosa del SGLT2 (<b>Tmax</b>) es de unos 300 mg/min y se alcanza cuando la glucosa del filtrado llega a unos 12 mmol/L. En la diabetes mellitus, cuando la glucosa plasmática supera la capacidad renal de reabsorción de glucosa, aparece la glucosuria. [[K1 s. 314]]</p>
    <p><b>En el embarazo</b> la TFG aumenta (capítulo 82): se filtra más glucosa hacia el túbulo y el Tmax se supera con una glucosa plasmática más baja. Junto con los cambios hormonales, esto explica que la glucosuria sea frecuente en el embarazo. [[K1 s. 314]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d68-salgi">
  <h2>Secreción tubular e interacciones farmacológicas</h2>
  <p class="intro">El TCP secreta activamente los desechos desde los capilares peritubulares al líquido tubular, con gasto de energía; esto permite una excreción más eficaz que la de la filtración sola. [[K1 s. 314]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Transportador compartido: penicilina y probenecid</h3></div>
    <div data-viz="f68_salgi"></div>
    <p class="viz-cap" aria-live="polite"><b>Solo penicilina.</b> El transportador de aniones orgánicos secreta la penicilina desde la sangre al líquido tubular; su aclaramiento es alto. Pulse «Añadir probenecid». [[K1 s. 314]]</p>
    <p class="viz-foot">Esquemático; el número de transportadores y la barra de aclaramiento son ilustrativos, y el sentido y la interacción proceden del libro.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>Muchos fármacos se secretan mediante dos transportadores distintos. El <b>transportador de aniones orgánicos</b> secreta aniones endógenos y exógenos como el ácido úrico, la penicilina, el probenecid y el ácido acetilsalicílico. Como todas estas sustancias usan el mismo transportador, de capacidad limitada, unas afectan al aclaramiento de otras: el transportador prefiere el probenecid, de modo que, al administrarlos juntos, disminuye el aclaramiento de la penicilina. Esta interacción se aprovechó en la II Guerra Mundial, cuando la penicilina escaseaba. [[K1 s. 314]]</p>
    <p>El <b>transportador de cationes orgánicos</b> secreta cationes importantes como la creatinina, las catecolaminas y la morfina. [[K1 s. 314]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d68-klirens">
  <h2>Aclaramiento</h2>
  <p class="intro">El aclaramiento de una sustancia (mL/min) es el volumen de plasma que los riñones depuran por completo de ella por unidad de tiempo; resume en un solo número el resultado neto de la filtración, la reabsorción y la secreción. [[K1 s. 314–315]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>¿Qué significa «volumen de plasma depurado»?</h3></div>
    <div data-viz="f68_klirens"></div>
    <p class="viz-cap" aria-live="polite"><b>La cantidad de X que pasa a la orina en un minuto</b> equivale a la cantidad de X contenida en 125 mL de plasma: aclaramiento de 125 mL/min. Cambie el flujo urinario y las concentraciones urinaria y plasmática. [[K1 s. 315]]</p>
    <p class="viz-foot">Esquemático; los valores iniciales son ilustrativos (U = 125 unidades/mL, V = 1 mL/min, P = 1 unidad/mL). La fórmula procede del libro.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>El concepto se deriva de la conservación de la masa: la cantidad de X depurada del plasma es igual a la cantidad de X presente en la orina. Como cantidad = volumen × concentración, el volumen de plasma depurado × [X]<sub>plasma</sub> = el volumen de orina excretado × [X]<sub>orina</sub>. Al dividir por el tiempo y reordenar: [[K1 s. 315]]</p>
    <p style="text-align:center;font-size:17px"><b>Aclaramiento = (volumen de orina por unidad de tiempo × [X]<sub>orina</sub>) / [X]<sub>plasma</sub></b> [[K1 s. 315]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d68-gfr">
  <h2>TFG y fuerzas de Starling</h2>
  <p class="intro">La TFG es el volumen de líquido que pasa por unidad de tiempo de los capilares glomerulares a los túbulos: 125 mL/min en un adulto sano, es decir, 180 L al día; su magnitud la determinan las fuerzas de Starling. [[K1 s. 315]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Equilibrio de fuerzas a lo largo de los capilares glomerulares</h3></div>
    <div data-viz="f68_starling"></div>
    <p class="viz-cap" aria-live="polite"><b>Valores típicos.</b> La presión neta de (48 − 10) − (25 − 0) = 13 mmHg impulsa el líquido hacia el espacio de Bowman. Simule la hipotensión sistémica o la hipoalbuminemia con los deslizadores. [[K1 s. 315]]</p>
    <p class="viz-foot">Esquemático; modelo simple en el que la TFG varía linealmente con la presión neta (Kf constante). Los valores de presión proceden del libro; no se muestra el cambio de la presión oncótica a lo largo del capilar.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p style="text-align:center;font-size:17px"><b>TFG = K<sub>f</sub> × [(P<sub>i</sub> − P<sub>o</sub>) − (π<sub>i</sub> − π<sub>o</sub>)]</b> [[K1 s. 315]]</p>
    <p>P<sub>i</sub> y P<sub>o</sub> son las presiones hidrostáticas dentro y fuera del capilar, y π<sub>i</sub> y π<sub>o</sub> las presiones oncóticas. La disposición de las arteriolas aferente y eferente mantiene elevada la presión capilar glomerular (capítulo 67): P<sub>i</sub> es típicamente de 48 mmHg, P<sub>o</sub> de 10 mmHg y la diferencia hidrostática impulsora de 38 mmHg. La presión oncótica mide el número de partículas osmóticamente activas de un compartimento: π<sub>i</sub> procede de las proteínas plasmáticas y es de unos 25 mmHg; como casi no se filtra proteína, π<sub>o</sub> es cero. En un glomérulo normal las proteínas se excluyen casi por completo, de modo que el coeficiente de reflexión σ se acerca a 1 y no se escribe en la ecuación (capítulo 36). [[K1 s. 315]]</p>
    <p>El <b>coeficiente de filtración glomerular K<sub>f</sub></b> es la facilidad con que el líquido atraviesa la barrera: depende del tamaño del poro, casi constante, y de la superficie capilar, que puede variar algo con la contracción y la relajación de las células mesangiales. La presión neta cambia con la presión hidrostática glomerular (p. ej., en la hipotensión sistémica descompensada) o con la presión oncótica de la sangre (p. ej., en la hipoalbuminemia). [[K1 s. 315]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d68-olcum">
  <h2>Medición de la TFG mediante el aclaramiento</h2>
  <p class="intro">Una sustancia que se filtra libremente en el glomérulo y que después ni se reabsorbe ni se secreta pasa a la orina a la misma velocidad a la que se filtra; el aclaramiento de esa sustancia da la TFG e indica el grado de insuficiencia renal. [[K1 s. 316]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>¿Qué les ocurre a cuatro marcadores en la nefrona?</h3></div>
    <div data-viz="f68_belirtec"></div>
    <p class="viz-cap" aria-live="polite"><b>Inulina.</b> Se filtra libremente, no se reabsorbe ni se secreta: su aclaramiento es igual a la TFG y es el patrón de referencia. Elija otro marcador. [[K1 s. 316]]</p>
    <p class="viz-foot">Nefrona esquemática; el grosor de las flechas es ilustrativo. El 10–20% y 180 → 90 L/día proceden del libro.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>La <b>inulina</b> (no la confunda con la insulina) es un polisacárido pequeño y exógeno. Su medición requiere una infusión continua, por lo que es relativamente invasiva; solo se usa en investigación cuando se necesita una TFG muy exacta. [[K1 s. 316]]</p>
    <p>La <b>creatinina</b> es un producto endógeno del metabolismo del músculo esquelético; su aclaramiento se mide con sangre y orina de 24 horas, pero es solo una estimación. La velocidad de producción depende de la masa muscular y, por tanto, de la edad, el sexo y la raza; algoritmos como la fórmula de Cockcroft–Gault corrigen por edad, sexo y peso. El 10–20% de la creatinina excretada se secreta en el TCP; esto hace que el aclaramiento y la TFG parezcan algo más altos. A medida que progresa la enfermedad la filtración disminuye pero la secreción se conserva, por lo que en la insuficiencia renal avanzada aumenta el error relativo. En la práctica no se recoge orina de 24 horas; si solo se mira la creatinina plasmática, la TFG puede caer hasta un 50% (de 180 a 90 L/día) sin que se advierta. [[K1 s. 316]]</p>
    <p>La <b>urea</b> se usaba antiguamente; su producción varía más que la de creatinina en función de la ingesta de proteínas, el catabolismo y el estado hormonal. La urea se reabsorbe en gran medida en el TCP y en los túbulos colectores: es muy engañosa. La <b>cistatina C</b> es una molécula pequeña y endógena que se filtra libremente y luego se reabsorbe en las células tubulares y se metaboliza casi por completo. En el futuro, la creatinina y la cistatina C juntas podrían ser la mejor estimación de la TFG. [[K1 s. 316]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d68-rrt">
  <h2>Importancia clínica: terapia de reemplazo renal</h2>
  <p class="intro">La insuficiencia renal puede comenzar de forma aguda o insidiosa, tiene muchas causas y una patogenia compleja; al final se pierden las funciones esenciales del riñón y el tratamiento consiste en asumirlas artificialmente. [[K1 s. 316]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>La función del riñón y el método que la asume</h3></div>
    <div data-viz="f68_rrt"></div>
    <p class="viz-cap" aria-live="polite"><b>Insuficiencia renal.</b> Se pierden el aclaramiento de toxinas (uremia), el equilibrio electrolítico (hiperpotasemia potencialmente mortal), la eliminación de agua (sobrecarga de líquido) y la excreción de ácido (acidemia). Elija un método de TRR. [[K1 s. 316]]</p>
    <p class="viz-foot">Esquemático; la membrana y los flujos son ilustrativos.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p><b>Diálisis peritoneal:</b> se instila un dializado hiperosmolar en la cavidad peritoneal. El peritoneo hace de membrana semipermeable que «filtra»; el agua es arrastrada a través del peritoneo por el gradiente osmolar. La difusión a favor del gradiente de concentración elimina las toxinas y corrige las alteraciones electrolíticas. [[K1 s. 316]]</p>
    <p>La <b>hemodiálisis intermitente y la hemofiltración continua</b> son sencillas en teoría y complejas en la práctica: requieren un circuito extracorpóreo y un «riñón» artificial con una membrana semipermeable de celulosa o sintética. La membrana filtra la sangre como el riñón natural: pasan las moléculas pequeñas, como el agua, los electrolitos y los desechos, y las células y las proteínas grandes permanecen en la sangre. Según el método se usa difusión, convección o ambas; la «reabsorción» se logra aportando a la sangre un líquido rico en electrolitos y con el pH equilibrado. [[K1 s. 316]]</p>
    <p>El <b>trasplante renal</b> es la mejor forma de sustituir la función del riñón insuficiente. [[K1 s. 317]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d68-ff">
  <h2>Fracción de filtración</h2>
  <p class="intro">La fracción de filtración es la proporción del plasma que llega al glomérulo y se filtra: normalmente, aproximadamente una quinta parte. [[K1 s. 317]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>De la sangre al filtrado: 1000 → 600 → 125 mL/min</h3></div>
    <div data-viz="f68_ff"></div>
    <p class="viz-cap" aria-live="polite"><b>Hematocrito 0,4.</b> De los 1000 mL/min de flujo sanguíneo renal, unos 600 mL/min son plasma; si la TFG es de 125 mL/min, la fracción de filtración es 125/600 × 100 ≈ 20%. Cambie el hematocrito o la TFG. [[K1 s. 317]]</p>
    <p class="viz-foot">Banda de flujo esquemática; los valores de ejemplo proceden del libro y los obtenidos con el deslizador son cálculos.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>El cálculo tiene tres pasos: multiplique el flujo sanguíneo renal por la fracción de plasma (1 − hematocrito), divida la TFG por el flujo plasmático glomerular resultante y multiplique por 100. En el ejemplo del libro, el flujo sanguíneo es de 1000 mL/min, el hematocrito de 0,4 y la TFG de 125 mL/min. [[K1 s. 317]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d68-p1">
  <h2>En Part I</h2>
  <p class="intro">Lo que se pregunta en MTF: las capas de la barrera y los umbrales en kDa, el efecto de la carga y de la unión a proteínas, las fracciones reabsorbidas en el TCP, el Tmax de la glucosa y la glucosuria del embarazo, los transportadores de aniones y cationes orgánicos, la fórmula del aclaramiento, los valores de Starling, los marcadores de la TFG y la fracción de filtración. Las preguntas siguientes se han escrito para este atlas.</p>
  <div class="viz"><div data-viz="mtf" data-q="fiz68-1"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="fiz68-2"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="fiz68-3"></div></div>
</section>

<section class="wrap blk ders-sec" id="d68-p2">
  <h2>En Part II (SOE 1)</h2>
  <div class="card soe-soru"><span class="tag basic">Pregunta de apertura · ejemplo</span><p style="margin-top:10px;font-size:18px"><b>«¿Qué es la TFG y de qué depende? ¿Cómo se mide o se estima en la clínica y cuáles son las limitaciones del aclaramiento de creatinina?»</b></p><p class="small muted" style="margin-top:6px">Pregunta escrita para este atlas, similar a la apertura de un SOE 1. Tiempo de preparación: 10 minutos.</p></div>
  <h3 style="margin:18px 0 10px">Esquema de respuesta</h3>
  <ol class="iskelet">
    <li><b>Definición.</b> Volumen de líquido que pasa por unidad de tiempo de los capilares glomerulares a los túbulos; en el adulto, 125 mL/min, 180 L/día. [[K1 s. 315]]</li>
    <li><b>Barrera.</b> Endotelio fenestrado, membrana basal, podocitos; &lt; 7 kDa libre, 7–70 kDa parcial, &gt; 70 kDa no pasa; la carga negativa repele la albúmina y el fármaco unido a proteínas no se filtra. [[K1 s. 313]]</li>
    <li><b>Starling.</b> TFG = K<sub>f</sub> × [(P<sub>i</sub> − P<sub>o</sub>) − (π<sub>i</sub> − π<sub>o</sub>)] = K<sub>f</sub> × [(48 − 10) − (25 − 0)] = K<sub>f</sub> × 13 mmHg. K<sub>f</sub>: tamaño del poro y superficie, que varía con las células mesangiales. [[K1 s. 315]]</li>
    <li><b>Qué la modifica.</b> La hipotensión cambia P<sub>i</sub> y la hipoalbuminemia cambia π<sub>i</sub>. Fracción de filtración 125/600 ≈ 20%. [[K1 s. 315–317]]</li>
    <li><b>Principio de medición.</b> Aclaramiento = U × V / P; el aclaramiento de una sustancia que se filtra libremente y ni se reabsorbe ni se secreta es la TFG. El aclaramiento de inulina es el patrón de referencia, pero su medición es invasiva. [[K1 s. 315–316]]</li>
    <li><b>Creatinina.</b> Depende de la masa muscular (Cockcroft–Gault); se secreta un 10–20% de la creatinina excretada, por lo que su aclaramiento sobreestima la TFG y el error crece en la insuficiencia avanzada; la creatinina plasmática sola puede seguir normal aunque la TFG caiga un 50%. La urea es engañosa; la cistatina C es prometedora. [[K1 s. 316]]</li>
  </ol>
  <div class="cols" style="margin-top:16px">
    <div class="note"><b>Dibuje.</b> La guía recomienda empezar la respuesta con un diagrama [[S6 s. 11]]. Dibuje un capilar glomerular y el espacio de Bowman; escriba dentro del capilar P<sub>i</sub> 48 y π<sub>i</sub> 25, y en el espacio P<sub>o</sub> 10 y π<sub>o</sub> 0, indique el sentido de las flechas y calcule los 13 mmHg netos. Añada debajo la barrera de tres capas.</div>
    <div class="note plain"><b>Posibles preguntas adicionales.</b> ¿Por qué no se filtra la albúmina? ¿A qué nivel plasmático aparece glucosa en la orina y por qué antes en el embarazo? ¿Por qué el probenecid eleva el nivel de penicilina? Calcule la fracción de filtración. ¿Cómo imitan la «filtración» y la «reabsorción» la diálisis peritoneal y la hemofiltración? Todas las respuestas están en los apartados anteriores. [[K1 s. 313–317]]</div>
  </div>
</section>

<section class="wrap blk ders-sec" id="d68-ozet">
  <h2>Resumen</h2>
  <ul class="ozet">
    <li>Barrera: endotelio fenestrado + membrana basal + podocitos. &lt; 7 kDa libre, 7–70 kDa parcial, &gt; 70 kDa (IgG ≈ 150 kDa) no pasa; la albúmina, de 67 kDa, se retiene por su carga. [[K1 s. 313]]</li>
    <li>El fármaco ácido se une a la albúmina y el básico a la α₁-glucoproteína ácida; la fracción unida no se filtra. [[K1 s. 313]]</li>
    <li>TCP: Na⁺, K⁺, Cl⁻, agua 67%; HCO₃⁻ 85%; glucosa y aminoácidos 100%. La Na⁺/K⁺-ATPasa basolateral impulsa el SGLT2 y el contratransportador Na⁺/H⁺; el agua vuelve de forma pasiva. [[K1 s. 313–314]]</li>
    <li>Tmax de la glucosa ≈ 300 mg/min, umbral ≈ 12 mmol/L; en el embarazo el aumento de la TFG reduce el umbral. [[K1 s. 314]]</li>
    <li>Transportador de aniones orgánicos: ácido úrico, penicilina, probenecid, ácido acetilsalicílico (el probenecid reduce el aclaramiento de la penicilina). Transportador de cationes orgánicos: creatinina, catecolaminas, morfina. [[K1 s. 314]]</li>
    <li>Aclaramiento = U × V / P. TFG 125 mL/min (180 L/día); presión neta de filtración (48 − 10) − (25 − 0) = 13 mmHg. [[K1 s. 315]]</li>
    <li>La inulina es el patrón de referencia; el aclaramiento de creatinina sobreestima la TFG porque el 10–20% de la creatinina excretada procede de la secreción tubular; la urea es engañosa; la cistatina C es prometedora. [[K1 s. 316]]</li>
    <li>TRR: diálisis peritoneal, hemodiálisis intermitente, hemofiltración continua y trasplante renal, que es la mejor opción. Fracción de filtración 125/600 ≈ 20%. [[K1 s. 316–317]]</li>
  </ul>
  <div data-viz="tamam" data-bolum="68"></div>
  <nav class="ders-gec" aria-label="Entre capítulos">
    <a href="#/dersler/fizyoloji/67">← Capítulo 67 · Función, anatomía y flujo sanguíneo renal</a>
    <a href="#/dersler/fizyoloji/69">Siguiente: Capítulo 69 · Regulación renal del equilibrio de agua y electrolitos →</a>
  </nav>
</section>`,
};
