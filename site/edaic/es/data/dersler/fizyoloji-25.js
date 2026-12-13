/* Fizyoloji Bölüm 25 · Ventilatuvar yetmezlik (K1 İngilizce baskı s. 104–106).
   Ders metni, sorular ve bileşen açıklamaları bu atlas için yazılmıştır; kitaptan metin, tablo ya da şekil kopyalanmaz.
   Her olgusal bilgi K1 sayfa işaretiyle İngilizce özgün sayfaya bağlıdır. */
VERI.sorular = VERI.sorular || {};
VERI.sorular['fiz25-1'] = {
  no: 1, kok: 'Sobre la definición de insuficiencia respiratoria y las dos partes del sistema respiratorio:', kagit: 'Paper A · fisiología, capítulo 25', kaynak: '[[K1 s. 104]]',
  onermeler: [
    { t: 'La insuficiencia respiratoria de tipo 1 se define por una PaO₂ inferior a 8,0 kPa y una PaCO₂ superior a 6,0 kPa.', d: false, n: 'Falso. Esa es la definición de la insuficiencia de tipo 2. En la insuficiencia de tipo 1 la PaO₂ es inferior a 8,0 kPa y la PaCO₂ es normal o baja. [[K1 s. 104]]' },
    { t: 'La ventilación minuto es inversamente proporcional a la PaCO₂.', d: false, n: 'Falso. La ventilación alveolar (V̇A) es inversamente proporcional a la PaCO₂; la ventilación minuto (V̇E) incluye también la ventilación del espacio muerto. Si la V̇A se duplica, la PaCO₂ se reduce a la mitad. [[K1 s. 104]] [[K1 s. 46–47]]' },
    { t: 'El sistema de intercambio gaseoso está formado por las unidades alveolocapilares y la circulación pulmonar; su fallo causa hipoxemia.', d: true, n: 'Verdadero. El sistema de intercambio gaseoso es responsable de la oxigenación; su fallo causa hipoxemia e insuficiencia respiratoria de tipo 1. [[K1 s. 104]]' },
    { t: 'Las vías respiratorias forman parte del sistema de intercambio gaseoso, responsable de la oxigenación.', d: false, n: 'Falso. Las vías respiratorias forman parte del sistema de fuelle. El fuelle comprende la pared torácica y la pleura, los músculos respiratorios, las vías respiratorias, los nervios y el centro respiratorio, y es responsable de la ventilación. [[K1 s. 104]]' },
    { t: 'En un paciente que respira aire ambiente, la hipoventilación alveolar pura puede causar hipoxemia sin aumentar el gradiente A–a.', d: true, n: 'Verdadero. Según la ecuación del gas alveolar, al subir la PaCO₂ baja la PAO₂: en un paciente con sobredosis de opioides que respira aire ambiente y tiene una PaCO₂ de 9 kPa, la PAO₂ es de 8,6 kPa. En la hipoventilación alveolar el gradiente A–a es normal; un gradiente A–a aumentado indica desajuste V̇/Q̇, cortocircuito o un trastorno grave de la difusión. [[K1 s. 78]]' },
  ],
};
VERI.sorular['fiz25-2'] = {
  no: 2, kok: 'Sobre las causas de insuficiencia respiratoria de tipo 2 y la miastenia grave:', kagit: 'Paper A · fisiología, capítulo 25', kaynak: '[[K1 s. 104–105]]',
  onermeler: [
    { t: 'Los opioides y la anestesia general pueden causar insuficiencia respiratoria de tipo 2 al deprimir el centro respiratorio.', d: true, n: 'Verdadero. El libro lo incluye en el grupo «el centro respiratorio no responde adecuadamente»; en el mismo grupo está la desensibilización refleja que se desarrolla para evitar la fatiga muscular. Los opioides desplazan la curva de respuesta al CO₂ hacia la derecha. [[K1 s. 104]] [[K1 s. 96]]' },
    { t: 'El síndrome de Guillain–Barré altera el movimiento de la pared torácica por un problema mecánico.', d: false, n: 'Falso. El síndrome de Guillain–Barré es una causa neuropática. El ejemplo mecánico del libro es el tórax inestable y el de origen muscular, las miopatías. [[K1 s. 104]]' },
    { t: 'La fatiga de los músculos respiratorios puede aparecer aunque el impulso respiratorio y la pared torácica estén intactos.', d: true, n: 'Verdadero. La fatiga aparece cuando los músculos respiratorios no pueden sintetizar el ATP que exige la contracción; el impulso y la pared torácica pueden estar intactos. En la enfermedad pulmonar el trabajo respiratorio puede llegar al 30% de la tasa metabólica basal. [[K1 s. 104]] [[K1 s. 88]]' },
    { t: 'En la crisis miasténica, la respiración rápida y superficial aumenta la fracción de la ventilación minuto que se destina al espacio muerto y reduce la ventilación alveolar.', d: true, n: 'Verdadero. El espacio muerto anatómico es aproximadamente constante en cada respiración (≈150 mL); cuanto menor es el VT, mayor parte de la V̇E se va al espacio muerto, la V̇A baja y se desarrolla hipercapnia. En el ejemplo del libro, 500 mL × 15/min y 250 mL × 30/min dan la misma V̇E, pero la V̇A baja de 5250 mL/min a 3000 mL/min. [[K1 s. 105]] [[K1 s. 47]]' },
    { t: 'La miastenia grave afecta con más frecuencia a los músculos respiratorios.', d: false, n: 'Falso. Lo más frecuente es que se afecten los músculos oculares, faciales, bulbares y de las extremidades; los músculos respiratorios suelen afectarse solo levemente. En la crisis miasténica, en cambio, pueden debilitarse gravemente. [[K1 s. 105]]' },
  ],
};
VERI.sorular['fiz25-3'] = {
  no: 3, kok: 'Sobre la insuficiencia respiratoria en la EPOC:', kagit: 'Paper A · fisiología, capítulo 25', kaynak: '[[K1 s. 105]]',
  onermeler: [
    { t: 'La mayoría de los pacientes con EPOC e hipercapnia crónica pueden normalizar su PaCO₂ con hiperventilación voluntaria, pero tras unos minutos empieza a desarrollarse fatiga de los músculos respiratorios.', d: true, n: 'Verdadero. Estas dos observaciones sugieren que el centro respiratorio «elige» la hipoventilación en lugar de arriesgarse a la fatiga: desensibilización refleja del centro respiratorio, optimización en lugar de homeostasis en fisiología. [[K1 s. 105]]' },
    { t: 'En la hiperinsuflación, el diafragma aplanado debe contraerse con más fuerza que en una persona normal para generar la misma presión intrapleural negativa.', d: true, n: 'Verdadero. El aplanamiento deja al diafragma en desventaja mecánica. Se explica con la ley de Laplace: al aumentar el radio de curvatura, se necesita más tensión para la misma presión (Nota del Atlas). [[K1 s. 105]] [[K1 s. 83]]' },
    { t: 'En la ventilación no invasiva, la PEEP extrínseca aplicada se suma a la PEEP intrínseca y aumenta el trabajo inspiratorio.', d: false, n: 'Falso. La PEEP extrínseca se aplica para contrarrestar la PEEP intrínseca y la hiperinsuflación dinámica, y reduce el trabajo inspiratorio: disminuye el umbral que hay que vencer al comienzo de la inspiración. Se mantiene por debajo de la PEEP intrínseca (Nota del Atlas). [[K1 s. 105]]' },
    { t: 'En la exacerbación de la EPOC, la obstrucción dinámica de las vías respiratorias durante la espiración genera PEEP intrínseca, y esa presión debe vencerse en la inspiración siguiente.', d: true, n: 'Verdadero. Esta presión que hay que vencer se suma al trabajo resistivo y elástico, ya aumentado en la exacerbación; los pacientes con hipercapnia crónica en particular son muy propensos a la fatiga de los músculos respiratorios. [[K1 s. 105]]' },
    { t: 'En la exacerbación de la EPOC se ha demostrado que la ventilación no invasiva reduce la necesidad de ventilación invasiva.', d: true, n: 'Verdadero. También disminuyen las complicaciones en cuidados intensivos y la duración de las estancias en la UCI y en el hospital. La presión de soporte compensa el aumento de la resistencia inspiratoria de las vías respiratorias y normaliza el VT. [[K1 s. 105]]' },
  ],
};

const D25_NAV = [
  ['d25-tanim', 'Definición'], ['d25-surec', 'Causas del tipo 2'], ['d25-mg', 'Miastenia grave'],
  ['d25-koah', 'EPOC estable'], ['d25-hiperkapni', 'Hipercapnia crónica'], ['d25-alevlenme', 'Exacerbación y VNI'],
  ['d25-p1', 'Part I'], ['d25-p2', 'Part II'], ['d25-ozet', 'Resumen'],
];

SAYFALAR['dersler/fizyoloji/25'] = {
  grup: 'dersler', eyebrow: 'Fisiología · Parte 2 · Fisiología respiratoria · Capítulo 25', baslik: 'Insuficiencia ventilatoria',
  lede: 'La insuficiencia respiratoria es la incapacidad del sistema respiratorio para cumplir una de sus funciones, oxigenar la sangre o eliminar el CO₂, o ambas. Este capítulo trata la distinción entre los tipos 1 y 2, la división del sistema respiratorio en dos componentes funcionales (intercambio gaseoso y fuelle), los procesos que llevan a la insuficiencia de tipo 2, la miastenia grave, el aumento del trabajo inspiratorio y la hipercapnia crónica en la EPOC estable, y la ventilación no invasiva en la exacerbación de la EPOC. [[K1 s. 104–105]]',
  html: `
<nav class="wrap ders-nav" aria-label="En este capítulo">${D25_NAV.map(([id, ad], i) => `<button type="button" data-scroll="${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="d25-tanim">
  <h2>Insuficiencia respiratoria: oxigenación y ventilación</h2>
  <p class="intro">La insuficiencia respiratoria es la incapacidad del sistema respiratorio para cumplir una de sus dos funciones básicas, o ambas: oxigenar la sangre y eliminar el CO₂. Se clasifica en tipo 1 o tipo 2 según la gasometría arterial. [[K1 s. 104]]</p>
  <div class="tbl-wrap" style="margin:14px 0">
    <table class="tbl">
      <thead><tr><th></th><th>Tipo 1 · oxigenación</th><th>Tipo 2 · ventilación</th></tr></thead>
      <tbody>
        <tr><th>Gasometría</th><td>hipoxemia: PaO₂ &lt; 8,0 kPa (≈ 60 mmHg), PaCO₂ normal o baja</td><td>PaO₂ &lt; 8,0 kPa y PaCO₂ &gt; 6,0 kPa (≈ 45 mmHg)</td></tr>
        <tr><th>Lo que falla</th><td><b>Sistema de intercambio gaseoso:</b> unidades alveolocapilares, circulación pulmonar</td><td><b>Fuelle:</b> pared torácica y pleura, músculos respiratorios, vías respiratorias, nervios, centro respiratorio</td></tr>
      </tbody>
    </table>
  </div>
  <div class="viz">
    <div class="viz-head"><h3>Mapa de gasometría: tipo 1, tipo 2 y efecto del oxígeno</h3></div>
    <div data-viz="f25_harita"></div>
    <p class="viz-cap" aria-live="polite"><b>Normal.</b> Con aire ambiente, la PaCO₂ es de 5,3 kPa, la PAO₂ de 13,3 kPa y la PaO₂ de 12,3 kPa (A–a 1 kPa). Seleccione un ejemplo o cambie los valores. [[K1 s. 77–78]]</p>
    <p class="viz-foot">Modelo: ecuación del gas alveolar [[K1 s. 77]]; umbrales [[K1 s. 104]]; los valores A–a de los ejemplos son esquemáticos (normal &lt; 1,5 kPa [[K1 s. 78]]).</p>
  </div>
  <div class="blk-body" style="margin-top:14px">
    <p>El fuelle lleva el aire de la atmósfera a los alvéolos en la inspiración y lo devuelve en la espiración. La ventilación alveolar (V̇<sub>A</sub>) facilita la difusión del CO₂ desde los capilares pulmonares a los alvéolos. La V̇<sub>A</sub>, y no la V̇<sub>E</sub>, es inversamente proporcional a la PaCO₂ (capítulo 11). [[K1 s. 104]]</p>
    <p>En la hipoventilación la PAO₂ también baja (la línea inclinada del mapa), pero el gradiente A–a permanece normal; los problemas de intercambio gaseoso (desajuste V̇/Q̇, cortocircuito (shunt), trastorno grave de la difusión) aumentan el gradiente A–a. [[K1 s. 78]]</p>
  </div>
  <div class="note plain" style="margin-top:12px"><b>Nota del Atlas.</b> En un paciente que recibe oxígeno suplementario, la PaO₂ puede mantenerse por encima de 8 kPa aunque la V̇<sub>A</sub> sea insuficiente (en el mapa, «Opioide + O₂»); lo que indica si la ventilación es suficiente es la PaCO₂, no la SpO₂. En un paciente con riesgo de insuficiencia hipercápnica (p. ej., EPOC con hipercapnia crónica) no se debe privar al paciente de oxígeno. Se ajusta el aporte para mantener la SpO₂ en el 88–92%.</div>
</section>

<section class="wrap blk ders-sec" id="d25-surec">
  <h2>Insuficiencia de tipo 2: ¿dónde se rompe el circuito de retroalimentación?</h2>
  <p class="intro">La ventilación está controlada por un circuito de retroalimentación negativa muy sensible que mantiene la PaCO₂ dentro de límites estrechos; si la PaCO₂ supera los 6 kPa, la V̇<sub>A</sub> es insuficiente y algún componente del circuito está alterado. [[K1 s. 104]]</p>
  <div class="viz">
    <div class="viz-head"><h3>Fuelle e intercambio gaseoso: ¿dónde está el fallo?</h3></div>
    <div data-viz="f25_koruk"></div>
    <p class="viz-cap" aria-live="polite"><b>Circuito normal.</b> El aumento de la PaCO₂ estimula, a través de los quimiorreceptores periféricos y centrales, el centro respiratorio del bulbo raquídeo (capítulo 22); el centro estimula los músculos y aumenta la frecuencia y la profundidad de la respiración, de modo que la V̇<sub>E</sub> y la V̇<sub>A</sub> aumentan y la PaCO₂ baja. Seleccione un fallo. [[K1 s. 104]]</p>
    <p class="viz-foot">Dibujo esquemático; los indicadores muestran solo la dirección y los umbrales.</p>
  </div>
  <div class="blk-body" style="margin-top:14px">
    <p>El libro clasifica los fallos en tres grupos: [[K1 s. 104]]</p>
    <ul>
      <li><b>El centro respiratorio no responde adecuadamente:</b> los opioides o la anestesia general lo deprimen; o bien el centro se desensibiliza por vía refleja a una PaCO₂ alta para evitar la fatiga de los músculos respiratorios.</li>
      <li><b>El movimiento de la pared torácica está alterado:</b> por causa mecánica (p. ej., tórax inestable), neuropática (p. ej., síndrome de Guillain–Barré) o muscular (p. ej., miopatías).</li>
      <li><b>Fatiga de los músculos respiratorios:</b> con el impulso y la pared torácica intactos, los músculos no pueden sintetizar el ATP que exige la contracción.</li>
    </ul>
  </div>
</section>

<section class="wrap blk ders-sec" id="d25-mg">
  <h2>Miastenia grave: ¿por qué no basta la respiración superficial?</h2>
  <p class="intro">La miastenia grave suele afectar levemente a los músculos respiratorios; en la crisis miasténica, en cambio, pueden debilitarse gravemente: los músculos inspiratorios no pueden mantener un V<sub>T</sub> normal, la respiración se vuelve superficial y rápida, la V̇<sub>A</sub> baja y se desarrolla hipercapnia (insuficiencia de tipo 2). [[K1 s. 105]]</p>
  <div class="viz">
    <div class="viz-head"><h3>Respiración superficial: misma ventilación minuto, menos ventilación alveolar</h3></div>
    <div data-viz="f25_yuzeyel"></div>
    <p class="viz-cap" aria-live="polite"><b>Paciente 1.</b> 500 mL × 15/min = 7,5 L/min; 150 mL de cada respiración se quedan en el espacio muerto, la V̇<sub>A</sub> es de 5,25 L/min. Aumente la frecuencia respiratoria: el V<sub>T</sub> disminuye y crece la proporción del espacio muerto. [[K1 s. 47]]</p>
    <p class="viz-foot">Modelo: V̇<sub>E</sub> constante de 7,5 L/min, espacio muerto de 150 mL [[K1 s. 45, 47]], V̇CO₂ de 200 mL/min [[K1 s. 39]]; la PaCO₂ se calculó con la ecuación del capítulo 11 (coeficiente 0,115) y es esquemática.</p>
  </div>
  <div class="blk-body" style="margin-top:14px">
    <p>La enfermedad es autoinmune: los receptores nicotínicos de acetilcolina postsinápticos de la unión neuromuscular son antagonizados y destruidos (capítulo 53). Se caracteriza por debilidad y fatiga fácil de los músculos voluntarios; los músculos más afectados son los oculares, faciales, bulbares y de las extremidades. [[K1 s. 105]]</p>
    <p>En la crisis el cuadro se retroalimenta: los volúmenes inspiratorios pequeños producen microatelectasias, la distensibilidad (compliancia) baja y el trabajo respiratorio aumenta aún más. La neumonía o la aspiración, por una tos débil y un mal aclaramiento de secreciones, añaden desajuste V̇/Q̇. [[K1 s. 105]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d25-koah">
  <h2>EPOC estable: la hiperinsuflación aumenta el trabajo inspiratorio</h2>
  <p class="intro">En la EPOC, la obstrucción de las vías respiratorias pequeñas y la destrucción del tejido elástico del pulmón hiperinsuflan el tórax; los músculos inspiratorios trabajan en desventaja y el trabajo inspiratorio del paciente estable es mayor de lo normal. [[K1 s. 105]]</p>
  <div class="viz">
    <div class="viz-head"><h3>Hiperinsuflación: ¿por qué trabaja más el diafragma?</h3></div>
    <div data-viz="f25_hiperinf"></div>
    <p class="viz-cap" aria-live="polite"><b>Tórax normal.</b> Las fibras del diafragma en forma de cúpula tienen una longitud cercana a la óptima. Aumente la hiperinsuflación y observe la cúpula, la tensión, la longitud de las fibras y el diámetro anteroposterior. [[K1 s. 105]]</p>
    <p class="viz-foot">Modelo esquemático; la relación de tensión se obtiene de la geometría de la cúpula del dibujo, y la curva longitud–fuerza es representativa.</p>
  </div>
  <div class="blk-body" style="margin-top:14px">
    <p><b>El diafragma se aplana:</b> está en desventaja mecánica y debe contraerse con más fuerza que en una persona normal para la misma presión intrapleural negativa. <b>El diámetro anteroposterior aumenta:</b> según el libro, las fibras intercostales se alargan, el solapamiento de los sarcómeros deja de ser ideal y el mismo movimiento de la pared torácica exige más energía. [[K1 s. 105]]</p>
  </div>
  <div class="note plain" style="margin-top:12px"><b>Nota del Atlas.</b> La desventaja del diafragma se explica con la ley de Laplace (P = 2T / r [[K1 s. 83]]): el radio de curvatura de la cúpula aplanada aumenta y, para la misma presión, la tensión crece; además, la zona de aposición contra la pared torácica se reduce. Aunque el libro dice que las fibras intercostales se alargan, en la hiperinsuflación el tórax queda en posición inspiratoria, por lo que los músculos inspiratorios trabajan acortados; el resultado es el mismo: las fibras se alejan de su longitud óptima.</div>
</section>

<section class="wrap blk ders-sec" id="d25-hiperkapni">
  <h2>Hipercapnia crónica: el centro «elige» la hipoventilación</h2>
  <p class="intro">En un subgrupo de pacientes con EPOC se desarrolla hipercapnia crónica; el mecanismo no está del todo claro, pero dos observaciones conocidas sugieren que el centro respiratorio «elige» la hipoventilación en lugar de ventilar para una PaCO₂ normal arriesgándose a la fatiga muscular. [[K1 s. 105]]</p>
  <div class="viz">
    <div class="viz-head"><h3>Prueba de hiperventilación voluntaria: ¿PaCO₂ normal o músculos en reposo?</h3></div>
    <div data-viz="f25_secim"></div>
    <p class="viz-cap" aria-live="polite"><b>Dos observaciones.</b> La mayoría de los pacientes pueden normalizar la PaCO₂ con hiperventilación voluntaria; pero tras unos minutos empieza la fatiga de los músculos respiratorios. [[K1 s. 105]]</p>
    <p class="viz-foot">Esquema estático; las escalas son esquemáticas, el libro no da cifras (umbral de 6,0 kPa [[K1 s. 104]]).</p>
  </div>
  <div class="blk-body" style="margin-top:14px">
    <p>Esto se denomina <b>desensibilización refleja</b> del centro respiratorio (el primer grupo de causas del tipo 2); el concepto subraya la <b>optimización</b> en lugar de la homeostasis en fisiología. [[K1 s. 105]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d25-alevlenme">
  <h2>Importancia clínica: exacerbación de la EPOC y ventilación no invasiva</h2>
  <p class="intro">En la exacerbación de la EPOC, el trabajo inspiratorio supera lo que los músculos respiratorios pueden asumir; la ventilación no invasiva (VNI) reduce esa carga. [[K1 s. 105]]</p>
  <div class="viz">
    <div class="viz-head"><h3>PEEP intrínseca y ventilación no invasiva</h3></div>
    <div data-viz="f25_pepi"></div>
    <p class="viz-cap" aria-live="polite"><b>1 · Espiración normal.</b> La espiración es pasiva: el pulmón vuelve a la CRF antes de la respiración siguiente y, al final de la espiración, la presión alveolar es igual a la presión en la boca. Siga los pasos. [[K1 s. 51, 90]]</p>
    <p class="viz-foot">Modelo esquemático; las presiones son valores representativos en cmH₂O, el libro no da cifras [[K1 s. 105]].</p>
  </div>
  <div class="blk-body" style="margin-top:14px">
    <p>La exacerbación es un cambio agudo en la disnea, la tos y/o el esputo que supera la variación diaria habitual; con frecuencia es infecciosa, pero tiene otras causas, como la contaminación del aire. [[K1 s. 105]]</p>
    <p>En la exacerbación el trabajo resistivo y elástico aumenta de forma notable; la obstrucción dinámica de las vías respiratorias durante la espiración genera PEEP intrínseca, y como la inspiración siguiente debe vencerla primero, el trabajo aumenta aún más (pasos 3–4). Los pacientes con EPOC, sobre todo los hipercápnicos crónicos, son muy propensos a la fatiga muscular: no se puede cubrir la demanda metabólica de los músculos, la V̇<sub>A</sub> baja y la PaCO₂ sube. [[K1 s. 105]]</p>
    <p>La V̇<sub>A</sub> reducida y la elevada carga de trabajo pueden superarse con soporte invasivo o no invasivo. La VNI actúa de dos maneras (paso 5): la <b>PEEP extrínseca</b> contrarresta la PEEP intrínseca y la hiperinsuflación dinámica y reduce el trabajo inspiratorio; la <b>presión de soporte</b> compensa el aumento de la resistencia inspiratoria de las vías respiratorias y normaliza el V<sub>T</sub>. Se ha demostrado que la VNI reduce la necesidad de ventilación invasiva, las complicaciones en cuidados intensivos y la duración de las estancias en la UCI y en el hospital. [[K1 s. 105]]</p>
  </div>
  <div class="note plain" style="margin-top:12px"><b>Nota del Atlas.</b> Si la PEEP extrínseca se mantiene por debajo de la PEEP intrínseca (hasta cerca del 80%), reduce la carga umbral sin aumentar la hiperinsuflación; si la supera, el pulmón se insufla aún más.</div>
</section>

<section class="wrap blk ders-sec" id="d25-p1">
  <h2>En la Part I</h2>
  <p class="intro">Las preguntas MTF de este capítulo se centran sobre todo en definiciones y clasificaciones: los umbrales gasométricos de la insuficiencia de tipo 1 y de tipo 2, los componentes del sistema de intercambio gaseoso y del fuelle, que la PaCO₂ la determina la V̇<sub>A</sub> y no la V̇<sub>E</sub>, que en la hipoventilación el gradiente A–a permanece normal, los tres grupos de causas de la insuficiencia de tipo 2 y sus ejemplos (opioides y anestesia, desensibilización refleja, tórax inestable, Guillain–Barré, miopatía, fatiga muscular), los músculos que se afectan con más frecuencia en la miastenia grave, el efecto de la hiperinsuflación sobre el diafragma y los intercostales, la hiperventilación voluntaria en la hipercapnia crónica y las dos vías de acción de la VNI. Las preguntas siguientes se han escrito para este atlas.</p>
  <div class="viz"><div data-viz="mtf" data-q="fiz25-1"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="fiz25-2"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="fiz25-3"></div></div>
</section>

<section class="wrap blk ders-sec" id="d25-p2">
  <h2>En la Part II (SOE 1)</h2>
  <div class="card soe-soru"><span class="tag basic">Pregunta inicial · ejemplo</span><p style="margin-top:10px;font-size:18px"><b>«Defina y clasifique la insuficiencia respiratoria. ¿Cuál es la diferencia entre oxigenación y ventilación? ¿Por qué un paciente con EPOC se vuelve hipercápnico y cómo ayuda la ventilación no invasiva en la exacerbación?»</b></p><p class="small muted" style="margin-top:6px">Pregunta escrita para este atlas, similar a la apertura de un SOE 1. Tiempo de preparación: 10 minutos.</p></div>
  <h3 style="margin:18px 0 10px">Esquema de respuesta</h3>
  <ol class="iskelet">
    <li><b>Definición y umbrales.</b> El sistema respiratorio oxigena la sangre y elimina el CO₂; el fallo de una de las dos funciones, o de ambas, es la insuficiencia respiratoria. Tipo 1: PaO₂ &lt; 8,0 kPa, PaCO₂ normal o baja. Tipo 2: PaO₂ &lt; 8,0 kPa y PaCO₂ &gt; 6,0 kPa. [[K1 s. 104]]</li>
    <li><b>Dos partes.</b> El sistema de intercambio gaseoso (unidades alveolocapilares, circulación pulmonar) se encarga de la oxigenación; si falla, tipo 1. El fuelle (pared torácica y pleura, músculos respiratorios, vías respiratorias, nervios, centro respiratorio) se encarga de la ventilación; si falla, tipo 2. [[K1 s. 104]]</li>
    <li><b>PaCO₂ y ventilación alveolar.</b> PaCO₂ = K × V̇CO₂ / V̇<sub>A</sub>: la determina la V̇<sub>A</sub>, no la V̇<sub>E</sub>. La hipoventilación también reduce la PAO₂ según la ecuación del gas alveolar, y el gradiente A–a es normal; un problema de intercambio gaseoso aumenta el gradiente A–a. En un paciente que recibe oxígeno, la PaO₂ puede ocultar la hipoventilación (Nota del Atlas). [[K1 s. 46–47, 77–78]]</li>
    <li><b>Circuito de control y puntos de ruptura.</b> Quimiorreceptores → centro respiratorio del bulbo raquídeo → nervios → músculos → pared torácica; si la PaCO₂ &gt; 6 kPa hay un fallo en el circuito: en el centro (opioides, anestesia general, desensibilización refleja), en la pared torácica (tórax inestable, Guillain–Barré, miopatía) o fatiga muscular. Ponga un ejemplo neuromuscular: en la crisis miasténica, la respiración rápida y superficial aumenta la proporción de espacio muerto. [[K1 s. 104–105]]</li>
    <li><b>EPOC estable.</b> La obstrucción de las vías respiratorias pequeñas y la destrucción del tejido elástico producen hiperinsuflación. El diafragma se aplana: para la misma presión intrapleural se necesita más fuerza (Laplace; Nota del Atlas). El diámetro anteroposterior aumenta y los intercostales no trabajan a su longitud óptima. El trabajo inspiratorio aumenta. [[K1 s. 105]]</li>
    <li><b>Hipercapnia crónica.</b> La mayoría de los pacientes pueden corregir la PaCO₂ con hiperventilación voluntaria, pero se fatigan en pocos minutos: desensibilización refleja, optimización en lugar de homeostasis. Añada la compensación con HCO₃⁻ en el LCR y a nivel renal descrita en el capítulo 22. No prive al paciente de oxígeno. Ajuste el aporte para mantener la SpO₂ en el 88–92% (Nota del Atlas). [[K1 s. 94, 105]]</li>
    <li><b>Exacerbación y VNI.</b> Aumenta el trabajo resistivo y elástico, la obstrucción dinámica genera PEEP intrínseca, los músculos se fatigan, la V̇<sub>A</sub> baja y la PaCO₂ sube. VNI: la PEEP extrínseca contrarresta la PEEP intrínseca y la presión de soporte normaliza el V<sub>T</sub>; disminuyen la necesidad de ventilación invasiva, las complicaciones y la duración de las estancias. [[K1 s. 105]]</li>
  </ol>
  <div class="cols" style="margin-top:16px">
    <div class="note"><b>Dibuje.</b> La guía recomienda empezar la respuesta con un diagrama [[S6 s. 11]]. Aquí el dibujo más útil es el esquema en dos partes del sistema respiratorio: a un lado, la cadena del fuelle desde el centro respiratorio hasta las vías respiratorias, con la flecha de retroalimentación negativa que vuelve a la PaCO₂; al otro, la unidad alveolocapilar. Junto a cada eslabón escriba un ejemplo de fallo y el resultado gasométrico, y añada al lado la hipérbola V̇<sub>A</sub>–PaCO₂ y el umbral de 6 kPa.</div>
    <div class="note plain"><b>Posibles preguntas adicionales.</b> En un paciente con sobredosis de opioides que respira aire ambiente y tiene una PaCO₂ de 9 kPa, ¿cuál es la PAO₂? Si al darle oxígeno la SpO₂ vuelve a la normalidad, ¿es suficiente la ventilación? ¿Por qué es ineficaz la respiración rápida y superficial en la crisis miasténica? ¿Por qué está en desventaja el diafragma en la EPOC estable? ¿Cómo administraría oxígeno a un paciente con hipercapnia crónica? ¿Por qué en la VNI se mantiene la PEEP extrínseca por debajo de la PEEP intrínseca? Todas las respuestas están en las secciones anteriores. [[K1 s. 77–78, 104–105]]</div>
  </div>
</section>

<section class="wrap blk ders-sec" id="d25-ozet">
  <h2>Resumen</h2>
  <ul class="ozet">
    <li>La insuficiencia respiratoria es el fallo de la oxigenación y/o de la eliminación de CO₂. Tipo 1: PaO₂ &lt; 8,0 kPa, PaCO₂ normal o baja; tipo 2: PaO₂ &lt; 8,0 kPa, PaCO₂ &gt; 6,0 kPa. [[K1 s. 104]]</li>
    <li>El sistema de intercambio gaseoso (unidades alveolocapilares, circulación pulmonar) se encarga de la oxigenación y su fallo causa insuficiencia de tipo 1; el fuelle (pared torácica y pleura, músculos respiratorios, vías respiratorias, nervios, centro respiratorio) se encarga de la ventilación y su fallo causa insuficiencia de tipo 2. [[K1 s. 104]]</li>
    <li>Lo inversamente proporcional a la PaCO₂ es la V̇<sub>A</sub>, no la V̇<sub>E</sub>. En la hipoventilación pura la PAO₂ baja según la ecuación del gas alveolar y el gradiente A–a es normal; el oxígeno suplementario puede ocultar la hipoventilación (Nota del Atlas). [[K1 s. 77–78, 104]]</li>
    <li>Una PaCO₂ &gt; 6 kPa indica un fallo en el circuito de la ventilación: el centro respiratorio (opioides, anestesia general, desensibilización refleja), el movimiento de la pared torácica (mecánico: tórax inestable; neuropático: Guillain–Barré; muscular: miopatía) o la fatiga de los músculos respiratorios (no se sintetiza el ATP que exige la contracción). [[K1 s. 104]]</li>
    <li>La miastenia grave afecta con más frecuencia a los músculos oculares, faciales, bulbares y de las extremidades. En la crisis miasténica, la respiración superficial y rápida aumenta la proporción del espacio muerto en la V̇<sub>E</sub>, la V̇<sub>A</sub> baja y se desarrolla hipercapnia; la microatelectasia aumenta el trabajo respiratorio y la neumonía o la aspiración añaden desajuste V̇/Q̇. [[K1 s. 105]]</li>
    <li>En la EPOC estable, la hiperinsuflación aplana el diafragma (más fuerza para la misma presión intrapleural) y hace que los intercostales trabajen fuera de su longitud óptima: el trabajo inspiratorio aumenta. [[K1 s. 105]]</li>
    <li>La mayoría de los pacientes con EPOC e hipercapnia crónica pueden corregir la PaCO₂ de forma voluntaria, pero se fatigan en pocos minutos: desensibilización refleja, optimización en lugar de homeostasis. [[K1 s. 105]]</li>
    <li>En la exacerbación aumenta el trabajo resistivo y elástico, la PEEP intrínseca añade una carga umbral, los músculos se fatigan y la PaCO₂ sube. La VNI reduce el trabajo con PEEP extrínseca y presión de soporte, y disminuye la necesidad de ventilación invasiva, las complicaciones en cuidados intensivos y la duración de las estancias. [[K1 s. 105]]</li>
  </ul>
  <div data-viz="tamam" data-bolum="25"></div>
  <nav class="ders-gec" aria-label="Entre capítulos">
    <a href="#/dersler/fizyoloji/24">← Capítulo 24 · Toxicidad del oxígeno</a>
    <a href="#/dersler/fizyoloji/26">Siguiente: capítulo 26 · Anestesia y pulmón →</a>
  </nav>
</section>`,
};
