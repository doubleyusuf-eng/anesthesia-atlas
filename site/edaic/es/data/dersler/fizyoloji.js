/* Fizyoloji modülü. Kaynak kitap: K1 = Chambers, Huang, Matthews. Basic Physiology for Anaesthetists, 2. baskı (2019).
   Bölüm sırası ve sayfa numaraları kitabın İngilizce özgün baskısını izler. Ders metinleri, örnek sorular ve
   animasyonlar bu atlas için yazılmıştır; kitaptan metin ya da şekil kopyalanmaz. Her bilgi [[K1 s. n]] ile sayfasına bağlanır. */
window.FIZYOLOJI = {
  kisimlar: [
    { no: 1, ad: 'Conceptos básicos', b: [[1, 'Organización general del cuerpo', 1], [2, 'Componentes y función de la célula', 6], [3, 'Genética', 9], [4, 'Membrana celular', 13], [5, 'Enzimas', 18]] },
    { no: 2, ad: 'Fisiología respiratoria', b: [[6, 'Vía aérea superior', 21], [7, 'Vía aérea inferior', 24], [8, 'Transporte de oxígeno', 30], [9, 'Transporte de dióxido de carbono', 37], [10, 'Difusión alveolar', 40], [11, 'Ventilación y espacio muerto', 45], [12, 'Volúmenes pulmonares estáticos', 50], [13, 'Espirometría', 56], [14, 'Hipoxia y cortocircuitos', 63], [15, 'Relaciones ventilación-perfusión', 68], [16, 'Zonas de ventilación-perfusión en el pulmón', 71], [17, 'Aporte y demanda de oxígeno', 74], [18, 'Ecuación del gas alveolar', 77], [19, 'Cascada del oxígeno', 80], [20, 'Distensibilidad pulmonar', 82], [21, 'Trabajo respiratorio', 88], [22, 'Control de la ventilación', 93], [23, 'Circulación pulmonar', 97], [24, 'Toxicidad del oxígeno', 102], [25, 'Insuficiencia ventilatoria', 104], [26, 'Anestesia y pulmón', 107]] },
    { no: 3, ad: 'Fisiología cardiovascular', b: [[27, 'Anatomía y función del corazón', 111], [28, 'Ciclo cardiaco', 117], [29, 'Gasto cardiaco y su medición', 121], [30, 'Ley de Starling y disfunción cardiaca', 131], [31, 'Bucles cardiacos de presión-volumen', 136], [32, 'Isquemia cardiaca', 141], [33, 'Circulación sistémica', 145], [34, 'Sistema arterial', 148], [35, 'Formas de onda de la presión arterial', 155], [36, 'Capilares y endotelio', 158], [37, 'Sistema venoso', 163], [38, 'Formas de onda de la presión venosa', 166], [39, 'Sistema linfático', 168], [40, 'Reflejos cardiovasculares', 170], [41, 'Maniobra de Valsalva', 175], [42, 'Fisiología del ejercicio', 178], [43, 'Pruebas de ejercicio', 185]] },
    { no: 4, ad: 'Neurofisiología', b: [[44, 'Estructura y función de la neurona', 189], [45, 'Encéfalo', 192], [46, 'Líquido cefalorraquídeo', 198], [47, 'Barrera hematoencefálica', 200], [48, 'Flujo sanguíneo cerebral', 202], [49, 'Presión intracraneal y traumatismo craneoencefálico', 206], [50, 'Médula espinal', 211], [51, 'Potencial de membrana en reposo', 221], [52, 'Potencial de acción nervioso y su propagación', 225], [53, 'Sinapsis y unión neuromuscular', 231], [54, 'Músculo esquelético', 239], [55, 'Husos musculares y órganos tendinosos de Golgi', 246], [56, 'Músculo liso', 249], [57, 'Músculo cardiaco', 252], [58, 'Electrocardiograma', 262], [59, 'Sistema nervioso autónomo', 267], [60, 'Fisiología del dolor', 272], [61, 'El ojo y la presión intraocular', 276]] },
    { no: 5, ad: 'Sistema digestivo', b: [[62, 'Saliva, esófago y deglución', 279], [63, 'Estómago y vómito', 283], [64, 'Digestión y absorción gastrointestinales', 289], [65, 'Hígado: anatomía y vascularización', 295], [66, 'Función hepática', 299]] },
    { no: 6, ad: 'Riñón y líquidos corporales', b: [[67, 'Función, anatomía y flujo sanguíneo renales', 307], [68, 'Filtración y reabsorción renales', 313], [69, 'Regulación renal del equilibrio hidroelectrolítico', 318], [70, 'Fisiología ácido-base', 329], [71, 'Micción', 338]] },
    { no: 7, ad: 'Sangre y sistema inmunitario', b: [[72, 'Hemostasia', 341], [73, 'Transfusión', 350], [74, 'Anemia y policitemia', 356], [75, 'Sistema inmunitario', 360], [76, 'Componentes del plasma', 371]] },
    { no: 8, ad: 'Balance energético', b: [[77, 'Metabolismo', 373], [78, 'Ayuno', 384], [79, 'Respuesta al estrés', 387]] },
    { no: 9, ad: 'Fisiología endocrina', b: [[80, 'Hipotálamo e hipófisis', 391], [81, 'Tiroides, paratiroides y glándulas suprarrenales', 396]] },
    { no: 10, ad: 'Fisiología del desarrollo', b: [[82, 'Fisiología materna en el embarazo', 405], [83, 'Fisiología fetal', 411], [84, 'Fisiología pediátrica', 418], [85, 'Fisiología del envejecimiento', 422], [86, 'Fisiología de la obesidad', 427]] },
    { no: 11, ad: 'Fisiología ambiental', b: [[87, 'Altitud', 431], [88, 'Buceo', 434], [89, 'Regulación de la temperatura', 436]] },
  ],
  // Hazır bölümler SAYFALAR['dersler/fizyoloji/NN'] var mı diye kendiliğinden bulunur (her bölüm kendi dosyasında: data/dersler/fizyoloji-NN.js).
  /* Ek dersler: Chambers'ta olmayan ya da kısa kalan konular, K2'den (Power & Kam, 3. baskı) ilgili bölümün ardına.
     Kaynak: kullanıcının "Chambers_Fizyoloji_Eki_Kam_Power_TR.pdf" seçkisi; s. = K2 özgün sayfaları. */
  ekler: [
    { sonra: 22, ad: 'Efectos de la apnea voluntaria, el ejercicio y los anestésicos sobre el control de la ventilación', s: '109–110' },
    { sonra: 37, ad: 'Retorno venoso, presión media de llenado sistémico y su relación con el gasto cardiaco', s: '156–160' },
    { sonra: 45, ad: 'EEG, potenciales evocados y sueño', s: '63–65' },
    { sonra: 55, ad: 'Reflejos medulares, tono muscular y postura', s: '62–63' },
    { sonra: 60, ad: 'Mecanismos periféricos del dolor', s: '399' },
    { sonra: 70, ad: 'Compensación ácido-base: tampones intracelulares y rectas tampón in vitro e in vivo', s: '257' },
    { sonra: 75, ad: 'Inmunología del trasplante y efecto de la anestesia sobre la función inmunitaria', s: '320–323' },
    { sonra: 88, ad: 'Aceleración, viaje espacial y mal de montaña crónico', s: '445–446' },
    { sonra: 89, ad: 'Termogénesis, zona termoneutra y respuestas a la hipotermia', s: '384–385' },
  ],
};

/* ---------- Bölüm 1 · Vücudun genel organizasyonu (K1 s. 1–5) ---------- */
VERI.sorular = VERI.sorular || {};
VERI.sorular['fiz01-1'] = {
  no: 1, kok: 'Respecto a las estructuras que se desarrollan a partir de las tres capas germinales:', kagit: 'Paper A · fisiología, Capítulo 1', kaynak: '[[K1 s. 1]]',
  onermeler: [
    { t: 'Las células sanguíneas se desarrollan a partir del endodermo.', d: false, n: 'Falso. Las células sanguíneas se desarrollan a partir del mesodermo (junto con el tejido conjuntivo, el hueso y la médula ósea, el cartílago, la grasa y el músculo). [[K1 s. 1]]' },
    { t: 'El sistema nervioso se desarrolla a partir del ectodermo.', d: true, n: 'Verdadero. El sistema nervioso y la epidermis se desarrollan a partir del ectodermo. [[K1 s. 1]]' },
    { t: 'El revestimiento epitelial de los pulmones y del aparato digestivo se desarrolla a partir del endodermo.', d: true, n: 'Verdadero. El endodermo forma el hígado, el páncreas y la vejiga, además del revestimiento epitelial de los pulmones y del aparato digestivo. [[K1 s. 1]]' },
    { t: 'La epidermis se desarrolla a partir del mesodermo.', d: false, n: 'Falso. La epidermis se desarrolla a partir del ectodermo. [[K1 s. 1]]' },
    { t: 'La médula ósea y el tejido adiposo se desarrollan a partir del mesodermo.', d: true, n: 'Verdadero. Del mesodermo se desarrollan el tejido conjuntivo, las células sanguíneas, el hueso y la médula ósea, el cartílago, la grasa y el músculo. [[K1 s. 1]]' },
  ],
};
VERI.sorular['fiz01-2'] = {
  no: 2, kok: 'Son ejemplos de retroalimentación positiva:', kagit: 'Paper A · fisiología, Capítulo 1', kaynak: '[[K1 s. 4–5]]',
  onermeler: [
    { t: 'Que la distensión del cuello uterino durante el parto aumente la liberación de oxitocina', d: true, n: 'Verdadero. Las contracciones empujan la cabeza del bebé contra el cuello uterino y la distensión provoca una mayor liberación de oxitocina; el ciclo continúa hasta el parto. [[K1 s. 4]]' },
    { t: 'Que el aumento de la PaCO₂ incremente la ventilación alveolar', d: false, n: 'Falso. Es retroalimentación negativa: la respuesta (aumento de la ventilación) devuelve la variable (PaCO₂) al punto de ajuste. [[K1 s. 3–4]]' },
    { t: 'Que, en el estómago, la pepsina escinda el pepsinógeno y forme más pepsina', d: true, n: 'Verdadero. Una pequeña cantidad de pepsina, activada por el pH bajo, escinde su precursor y forma más pepsina. [[K1 s. 4]]' },
    { t: 'La apertura de los canales de Na⁺ dependientes de voltaje durante la fase de despolarización del potencial de acción', d: true, n: 'Verdadero. La despolarización abre los canales de Na⁺, y el Na⁺ que entra supone más despolarización y la apertura de más canales. La rápida inactivación de los canales limita el ciclo. [[K1 s. 4–5]]' },
    { t: 'El control estricto de la concentración extracelular de Na⁺', d: false, n: 'Falso. La concentración extracelular de Na⁺ se controla estrictamente mediante homeostasis, es decir, mediante retroalimentación negativa que mantiene la variable en su punto de ajuste. [[K1 s. 2–3]]' },
  ],
};
VERI.sorular['fiz01-3'] = {
  no: 3, kok: 'Respecto a los mecanismos de control homeostático:', kagit: 'Paper A · fisiología, Capítulo 1', kaynak: '[[K1 s. 3–4]]',
  onermeler: [
    { t: 'En la señalización paracrina, el mensajero es transportado por la sangre a órganos distantes.', d: false, n: 'Falso. El mensajero paracrino actúa sobre las células vecinas. Los mensajeros que viajan por la sangre y suelen regular células distantes son las hormonas (sistema endocrino). [[K1 s. 2–3]]' },
    { t: 'En la señalización autocrina, el mensajero químico actúa sobre la propia célula que lo secreta.', d: true, n: 'Verdadero. Autocrina: la misma célula; paracrina: las células vecinas. Ambas son formas de control intrínseco (dentro del órgano). [[K1 s. 3]]' },
    { t: 'Los quimiorreceptores centrales que detectan el aumento de la PaCO₂ se encuentran en el hipotálamo.', d: false, n: 'Falso. Tanto los quimiorreceptores centrales como el centro respiratorio, que es el centro de control, se encuentran en el bulbo raquídeo. [[K1 s. 3–4]]' },
    { t: 'En el músculo en actividad, la acumulación de K⁺, AMP y H⁺ produce vasodilatación en los vasos que lo irrigan.', d: true, n: 'Verdadero. Es el ejemplo de control local (intrínseco) que ofrece el libro: aumentan el flujo sanguíneo y el aporte de O₂. [[K1 s. 3]]' },
    { t: 'El control extrínseco permite la regulación coordinada de muchos órganos y el control por anticipación.', d: true, n: 'Verdadero. Los mecanismos extrínsecos actúan en un lugar distante, a través del sistema nervioso o del endocrino. [[K1 s. 3]]' },
  ],
};

const D1_NAV = [['d1-ic', 'Medio interno'], ['d1-gelisim', 'Desarrollo'], ['d1-sistem', '11 sistem'], ['d1-homeo', 'Homeostasis'], ['d1-kontrol', 'Control'], ['d1-neg', 'Retroalimentación negativa'], ['d1-poz', 'Retroalimentación positiva'], ['d1-p1', 'Part I'], ['d1-p2', 'Part II'], ['d1-ozet', 'Resumen']];

SAYFALAR['dersler/fizyoloji/01'] = {
  grup: 'dersler', eyebrow: 'Fisiología · Parte 1 · Conceptos básicos · Capítulo 1', baslik: 'Organización general del cuerpo',
  lede: 'Cómo se desarrollan los órganos, cómo trabajan juntos los 11 sistemas y mediante qué bucles de retroalimentación mantiene el cuerpo su medio interno en el nivel óptimo. [[K1 s. 1–5]]',
  html: `
<nav class="wrap ders-nav" aria-label="En este capítulo">${D1_NAV.map(([id, ad], i) => `<button type="button" data-scroll="${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="d1-ic">
  <h2>Fisiología: un medio interno óptimo, no fijo</h2>
  <p class="intro">La fisiología estudia las funciones del cuerpo, de sus órganos y de sus células; su objetivo no es un estado fijo, sino mantener el <b>medio interno óptimo</b> que se adapta a las condiciones cambiantes. [[K1 s. 1]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Condiciones cambiantes, medio interno óptimo y anestesia</h3></div>
    <svg viewBox="0 0 320 318" style="display:block;width:100%;max-width:440px;margin:0 auto;height:auto" role="img" aria-label="Mantenimiento del medio interno óptimo bajo el estrés del desarrollo y del entorno">
      <defs>
        <marker id="f01-ok" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10z" fill="var(--muted)"/></marker>
      </defs>
      <rect x="10" y="8" width="300" height="52" rx="12" fill="var(--c-basic-soft)" stroke="var(--c-basic)" stroke-width="1.6"/>
      <text x="160" y="30" text-anchor="middle" font-family="var(--f-display)" font-weight="700" font-size="14" fill="var(--ink)">Cambio del desarrollo</text>
      <text x="160" y="50" text-anchor="middle" font-family="var(--f-display)" font-size="12.5" fill="var(--muted)">Infancia · Embarazo · Vejez</text>
      <rect x="10" y="68" width="300" height="52" rx="12" fill="var(--warn-soft)" stroke="var(--warn)" stroke-width="1.6"/>
      <text x="160" y="90" text-anchor="middle" font-family="var(--f-display)" font-weight="700" font-size="14" fill="var(--ink)">Estrés ambiental</text>
      <text x="160" y="110" text-anchor="middle" font-family="var(--f-display)" font-size="12.5" fill="var(--muted)">Altitud · Buceo · Ejercicio</text>
      <path d="M160 122 L160 144" stroke="var(--muted)" stroke-width="1.8" marker-end="url(#f01-ok)" fill="none"/>
      <rect x="10" y="146" width="300" height="42" rx="12" fill="var(--ok-soft)" stroke="var(--ok)" stroke-width="1.6"/>
      <text x="160" y="172" text-anchor="middle" font-family="var(--f-display)" font-weight="700" font-size="14" fill="var(--ink)">Medio interno óptimo dinámico</text>
      <path d="M160 190 L160 212" stroke="var(--muted)" stroke-width="1.8" marker-end="url(#f01-ok)" fill="none"/>
      <rect x="10" y="214" width="300" height="42" rx="12" fill="var(--crit-soft)" stroke="var(--crit)" stroke-width="1.6"/>
      <text x="160" y="240" text-anchor="middle" font-family="var(--f-display)" font-weight="700" font-size="14" fill="var(--ink)">Alteración → Enfermedad</text>
      <rect x="10" y="264" width="300" height="46" rx="12" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="1.6"/>
      <text x="160" y="292" text-anchor="middle" font-family="var(--f-display)" font-weight="700" font-size="14" fill="var(--ink)">Anestesia y UCI → manejo consciente</text>
    </svg>
    <p class="viz-foot">Resumen esquemático; la fisiología normal cambia con el desarrollo y el entorno [[K1 s. 1]].</p>
  </div>
  <div class="blk-body" style="margin-top:14px">
    <p>La fisiología normal no permanece fija; se adapta durante la infancia, el embarazo y el envejecimiento, así como ante situaciones de estrés como la exposición a gran altitud, el buceo y el ejercicio. Muchas enfermedades se relacionan con la alteración de este medio óptimo; el anestesista modula deliberadamente estas funciones para facilitar la cirugía y el manejo del paciente en cuidados intensivos. [[K1 s. 1]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d1-gelisim">
  <h2>¿Cómo se desarrollan los órganos?</h2>
  <p class="intro">El cuerpo humano, formado por unos 100 billones de células, se desarrolla cuando una única célula embrionaria <b>totipotente</b>, capaz de diferenciarse en cada tipo celular, se divide y forma las tres capas germinales. [[K1 s. 1]]</p>
  <div class="viz" style="margin-top:14px"><div data-viz="germ"></div></div>
  <div class="blk-body" style="margin-top:14px">
    <p>Cada órgano está formado por distintos tejidos que trabajan juntos para una función común. Por ejemplo, el corazón bombea la sangre al lecho vascular gracias a la coordinación del músculo cardiaco, el tejido de conducción con las fibras de Purkinje y los vasos sanguíneos. [[K1 s. 1]]</p>
  </div>
  <div class="note plain" style="margin-top:12px"><b>Nota del Atlas.</b> El libro señala que las tres capas germinales se forman al final de la segunda semana [[K1 s. 1]]. En las fuentes de embriología, al final de la segunda semana existe un disco bilaminar; el disco trilaminar se forma en la tercera semana mediante la gastrulación.</div>
</section>

<section class="wrap blk ders-sec" id="d1-sistem">
  <h2>De los órganos a los sistemas: 11 sistemas fisiológicos</h2>
  <p class="intro">Los órganos se organizan funcionalmente en 11 sistemas fisiológicos, y ningún sistema funciona aislado de los demás. [[K1 s. 1–2]]</p>
  <div class="viz" style="margin-top:14px"><div data-viz="sistemler"></div></div>
  <div class="blk-body" style="margin-top:14px">
    <p>Por ejemplo, la presión arterial es el resultado conjunto de la interacción de los sistemas cardiovascular, urinario, nervioso y endocrino. Al seleccionar un sistema se muestran sus órganos y subdivisiones. [[K1 s. 1–2]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d1-homeo">
  <h2>Homeostasis: regulación del medio interno</h2>
  <p class="intro">La homeostasis es el mantenimiento del líquido extracelular (LEC) que rodea a las células en un nivel estable, relativamente constante y óptimo para ellas. [[K1 s. 2]]</p>
  <div class="viz" style="margin-top:14px"><div data-viz="homeostaz"></div></div>
  <div class="blk-body" style="margin-top:14px">
    <p>Una pequeña fluctuación de la temperatura, el pH, la osmolaridad o los iones en el entorno puede matar a un organismo unicelular como la ameba. En cambio, la mayoría de las células humanas no están en contacto con el exterior; están protegidas en el LEC, cuya composición se asemeja a la del agua de mar. [[K1 s. 2]]</p>
    <p>La homeostasis es dinámica: el LEC se corrige continuamente con pequeños ajustes, y tras una alteración importante se necesitan grandes cambios fisiológicos. [[K1 s. 3]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d1-kontrol">
  <h2>Control: ¿local o a distancia?</h2>
  <p class="intro">Los mecanismos de control homeostático actúan dentro del propio órgano (intrínsecos) o desde un centro regulador distante (extrínsecos). [[K1 s. 3]]</p>
  <div class="viz" style="margin-top:14px"><div data-viz="yerel"></div></div>
  <div class="cols" style="margin-top:14px">
    <div class="card"><span class="tag">Intrínseco · local</span><h3 style="margin-top:8px">Dentro del propio órgano</h3><p><b>Autocrino</b>: el mensajero actúa sobre la célula que lo secreta. <b>Paracrino</b>: actúa sobre las células vecinas. El músculo en actividad de la figura es un ejemplo. [[K1 s. 3]]</p></div>
    <div class="card"><span class="tag">Extrínseco · sistémico</span><h3 style="margin-top:8px">Desde un lugar distante</h3><p>Actúa a través del sistema nervioso o del endocrino. Regula de forma coordinada muchos órganos y permite el control <b>por anticipación (feedforward)</b>. [[K1 s. 3]]</p></div>
  </div>
</section>

<section class="wrap blk ders-sec" id="d1-neg">
  <h2>Retroalimentación negativa</h2>
  <p class="intro">La gran mayoría de los mecanismos homeostáticos de los sistemas nervioso y endocrino se basan en la retroalimentación negativa, que compara la variable medida con un punto de ajuste y corrige la desviación. [[K1 s. 3]]</p>
  <div class="viz" style="margin-top:14px"><div data-viz="geribildirim"></div></div>
  <div class="blk-body" style="margin-top:14px">
    <p>El bucle requiere tres componentes: el <b>sensor</b>, que detecta el cambio; el <b>centro de control</b>, que integra las señales y envía la respuesta; y el <b>efector</b>, que devuelve la variable al punto de ajuste. Cuando sube la PaCO₂, los quimiorreceptores centrales del bulbo raquídeo lo detectan, el centro respiratorio del bulbo estimula los músculos respiratorios y el aumento de la ventilación alveolar reduce la PaCO₂ hasta el punto de ajuste. [[K1 s. 3–4]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d1-poz">
  <h2>Retroalimentación positiva</h2>
  <p class="intro">La retroalimentación positiva amplifica la señal: un pequeño aumento de la variable desencadena aumentos cada vez mayores de esa misma variable. [[K1 s. 4]]</p>
  <div class="viz" style="margin-top:14px"><div data-viz="pozitif"></div></div>
  <div class="blk-body" style="margin-top:14px">
    <p>Como el cuerpo se ocupa sobre todo de la homeostasis, los bucles positivos son escasos y suelen estar limitados por un control negativo simultáneo. Los dos ejemplos de la figura: el trabajo de parto (fisiológico) y la hemorragia descompensada (círculo vicioso patológico, potencialmente mortal). [[K1 s. 4–5]]</p>
  </div>
  <div class="cols" style="margin-top:12px">
    <div class="card"><h3>Hemostasia</h3><p class="small">La pequeña cantidad de subendotelio expuesta en la lesión vascular inicia la producción de una gran cantidad de trombina. [[K1 s. 4]]</p></div>
    <div class="card"><h3>Digestión de proteínas en el estómago</h3><p class="small">Una pequeña cantidad de pepsina, activada por el pH bajo, escinde el pepsinógeno y forma más pepsina. [[K1 s. 4]]</p></div>
    <div class="card"><h3>Potencial de acción</h3><p class="small">La despolarización abre los canales de Na⁺ y el Na⁺ que entra aumenta la despolarización. Freno: la rápida inactivación de los canales. [[K1 s. 4–5]]</p></div>
    <div class="card"><h3>Acoplamiento excitación-contracción en el corazón</h3><p class="small">El Ca²⁺ que entra en la sístole desencadena la liberación de una gran cantidad de Ca²⁺ del retículo sarcoplásmico. [[K1 s. 4–5]]</p></div>
  </div>
</section>

<section class="wrap blk ders-sec" id="d1-p1">
  <h2>En Part I</h2>
  <p class="intro">Las preguntas MTF de este capítulo se centran sobre todo en definiciones y clasificaciones: de qué capa germinal se desarrolla cada estructura, qué ejemplo es de retroalimentación positiva y cuál de negativa, cómo se distinguen la señalización autocrina, paracrina y endocrina, y dónde están el sensor y el centro de control. Las preguntas siguientes se han escrito para este atlas; la explicación de cada afirmación remite a su página del libro.</p>
  <div class="viz"><div data-viz="mtf" data-q="fiz01-1"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="fiz01-2"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="fiz01-3"></div></div>
</section>

<section class="wrap blk ders-sec" id="d1-p2">
  <h2>En Part II (SOE 1)</h2>
  <div class="card soe-soru"><span class="tag basic">Pregunta de apertura · ejemplo</span><p style="margin-top:10px;font-size:18px"><b>«¿Qué es la homeostasis? Explique la retroalimentación negativa a partir de un ejemplo fisiológico. ¿Dónde aparece la retroalimentación positiva en la fisiología?»</b></p><p class="small muted" style="margin-top:6px">Pregunta escrita para este atlas, similar a la apertura de un SOE 1. Tiempo de preparación: 10 min.</p></div>
  <h3 style="margin:18px 0 10px">Esquema de respuesta</h3>
  <ol class="iskelet">
    <li><b>Definición.</b> Mantenimiento del medio interno (LEC) que rodea a las células en un nivel estable, relativamente constante y óptimo. No es fijo, sino dinámico; cambia con el desarrollo y el estrés ambiental. [[K1 s. 1–3]]</li>
    <li><b>¿Qué se regula y por qué?</b> O₂ y nutrientes (glucosa plasmática), CO₂ y desechos, pH (estructura de las proteínas), agua y electrolitos (Na⁺ osmóticamente activo), temperatura (cinética enzimática, fluidez de la membrana). [[K1 s. 2–3]]</li>
    <li><b>Niveles de control.</b> Intrínseco (autocrino, paracrino; vasodilatación metabólica en el músculo en actividad) y extrínseco (sistemas nervioso y endocrino; coordinación y control por anticipación). [[K1 s. 3]]</li>
    <li><b>Dibuje el bucle de retroalimentación negativa.</b> Sensor → centro de control → efector; punto de ajuste. Ejemplo de la PaCO₂: quimiorreceptores centrales del bulbo, centro respiratorio del bulbo, músculos respiratorios (aumentan el volumen corriente y la frecuencia respiratoria, aumenta la ventilación alveolar, desciende la PaCO₂). [[K1 s. 3–4]]</li>
    <li><b>Retroalimentación positiva.</b> Amplifica la señal. Ejemplos: hemostasia, oxitocina en el parto, pepsina, despolarización del potencial de acción, liberación de Ca²⁺ en el corazón. Suele estar limitada por un bucle negativo (inactivación de los canales de Na⁺). [[K1 s. 4–5]]</li>
    <li><b>Termine con una conexión clínica.</b> Retroalimentación positiva patológica: en la hemorragia descompensada, el círculo vicioso de la caída de la presión, la hipoxia y la vasodilatación. [[K1 s. 5]]</li>
  </ol>
  <div class="cols" style="margin-top:16px">
    <div class="note"><b>Dibuje.</b> La guía recomienda empezar la respuesta con un diagrama [[S6 s. 11]]. Aquí, el esquema más útil es el bucle de retroalimentación negativa con el ejemplo de la PaCO₂: cuatro cajas, cuatro flechas, punto de ajuste.</div>
    <div class="note plain"><b>Posibles preguntas adicionales.</b> ¿Cuál es la diferencia entre la señalización autocrina y la paracrina? ¿Por qué la retroalimentación positiva no se descontrola? ¿Qué sistemas determinan conjuntamente la presión arterial? Todas las respuestas están arriba. [[K1 s. 2–5]]</div>
  </div>
</section>

<section class="wrap blk ders-sec" id="d1-ozet">
  <h2>Resumen</h2>
  <ul class="ozet">
    <li>La fisiología mantiene un medio interno óptimo, no «fijo», y cambia con el desarrollo y el entorno. [[K1 s. 1]]</li>
    <li>Ectodermo: sistema nervioso, epidermis. Mesodermo: tejido conjuntivo, sangre, hueso y médula ósea, cartílago, grasa, músculo. Endodermo: hígado, páncreas, vejiga; revestimiento epitelial del pulmón y del aparato digestivo. [[K1 s. 1]]</li>
    <li>Los 11 sistemas no funcionan por separado; la presión arterial es el resultado conjunto de cuatro sistemas. [[K1 s. 1–2]]</li>
    <li>Principales variables reguladas: O₂ y nutrientes, CO₂ y desechos, pH, agua y electrolitos, temperatura. [[K1 s. 2–3]]</li>
    <li>El control puede ser intrínseco (autocrino, paracrino) o extrínseco (nervioso, endocrino). [[K1 s. 3]]</li>
    <li>Retroalimentación negativa: sensor, centro de control, efector, punto de ajuste. La retroalimentación positiva amplifica y suele estar limitada; en la patología produce círculos viciosos. [[K1 s. 3–5]]</li>
  </ul>
  <div data-viz="tamam" data-bolum="1"></div>
  <nav class="ders-gec" aria-label="Entre capítulos">
    <a href="#/dersler/fizyoloji">← Módulo de Fisiología</a>
    <a href="#/dersler/fizyoloji/02">Siguiente: Capítulo 2 · Componentes y función de la célula →</a>
  </nav>
</section>`,
};
