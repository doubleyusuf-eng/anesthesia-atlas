/* Farmakoloji · Bölüm 18 · Ders 18c: Antikonvülzanlar (K3 s. 289–294, Türkçe çalışma çevirisi). */
VERI.sorular = VERI.sorular || {};
VERI.sorular['far18c-1'] = {
  no: 1, kok: 'Fenitoína y carbamazepina', kagit: 'Paper A · Farmacología', kaynak: '[[K3 s. 289–290]]',
  onermeler: [
    { t: 'La fenitoína puede infundirse de forma segura mezclada en solución de dextrosa al 5%.', d: false, n: 'Falso. Es incompatible con dextrosa al 5% porque se vuelve gelatinosa. [[K3 s. 289]]' },
    { t: 'La fenitoína muestra cinética de orden cero justo por encima del rango terapéutico.', d: true, n: 'Verdadero. Sufre una hidroxilación hepática saturable; su nivel terapéutico normal es de 10–20 μg/mL. [[K3 s. 289]]' },
    { t: 'El metronidazol y la isoniazida inducen el metabolismo de la fenitoína y reducen su nivel plasmático.', d: false, n: 'Falso. El metronidazol, el cloranfenicol y la isoniazida inhiben el metabolismo de la fenitoína y pueden llevar a niveles tóxicos. [[K3 s. 289]]' },
    { t: 'El metabolito 10,11-epóxido de la carbamazepina conserva aproximadamente el 30% de su actividad anticonvulsivante.', d: true, n: 'Verdadero. Además, la carbamazepina es un potente inductor de su propio metabolismo y de las enzimas hepáticas. [[K3 s. 290]]' },
    { t: 'La carbamazepina produce una diuresis osmótica intensa y causa hipovolemia.', d: false, n: 'Falso. Al contrario, puede producir un efecto antidiurético que causa retención de agua. [[K3 s. 290]]' },
  ],
};
VERI.sorular['far18c-2'] = {
  no: 2, kok: 'Valproato sódico, lamotrigina y vigabatrina', kagit: 'Paper A · Farmacología', kaynak: '[[K3 s. 290–292]]',
  onermeler: [
    { t: 'El valproato sódico se usa en el tratamiento de las crisis de ausencia (petit mal).', d: true, n: 'Verdadero. Además se usa en el tratamiento de la neuralgia del trigémino. [[K3 s. 290]]' },
    { t: 'El valproato sódico no tiene efecto teratogénico y no se asocia a defectos del tubo neural en el embarazo.', d: false, n: 'Falso. Causa defectos del tubo neural. [[K3 s. 290]]' },
    { t: 'La lamotrigina tiene una biodisponibilidad oral del 98% y una semivida de eliminación de 14 h.', d: true, n: 'Verdadero. Por conjugación se convierte en un metabolito inactivo. [[K3 s. 291]]' },
    { t: 'La duración del efecto de la vigabatrina está limitada por su semivida de eliminación de aproximadamente 6 h.', d: false, n: 'Falso. La semivida de eliminación es de 6 h, pero la duración del efecto es de 24 h; se cree que el mecanismo es la inhibición irreversible de la GABA-transaminasa. [[K3 s. 292]]' },
    { t: 'La vigabatrina reduce la concentración de fenitoína hasta un 25% por un mecanismo desconocido.', d: true, n: 'Verdadero. Se elimina sin cambios por la orina. [[K3 s. 292]]' },
  ],
};
VERI.sorular['far18c-3'] = {
  no: 3, kok: 'Gabapentina y pregabalina', kagit: 'Paper A · Farmacología', kaynak: '[[K3 s. 291–292]]',
  onermeler: [
    { t: 'La gabapentina y la pregabalina se unen en gran proporción (90%) a las proteínas plasmáticas.', d: false, n: 'Falso. Ninguno de los dos fármacos se une a las proteínas plasmáticas ni se metaboliza. [[K3 s. 292]]' },
    { t: 'La gabapentina actúa sobre la subunidad α₂δ de los canales de Ca²⁺ dependientes de voltaje de las neuronas corticales.', d: true, n: 'Verdadero. Además, aumenta la concentración sináptica de GABA y puede ejercer cierta acción antagonista sobre los receptores de NMDA. [[K3 s. 291]]' },
    { t: 'La biodisponibilidad oral de la pregabalina disminuye al aumentar la dosis.', d: false, n: 'Falso. La biodisponibilidad de la gabapentina (~60%) disminuye al aumentar la dosis. La de la pregabalina se mantiene en el 90% independientemente de la dosis. Los alimentos solo retrasan su absorción. [[K3 s. 292]]' },
    { t: 'La pregabalina, igual que la gabapentina, eleva de forma notable la concentración de GABA sináptico.', d: false, n: 'Falso. La pregabalina se une a la subunidad α₂δ de los canales de Ca²⁺, pero no parece modificar la concentración de GABA sináptico. [[K3 s. 292]]' },
    { t: 'La gabapentina tiene una biodisponibilidad oral de aproximadamente el 60% y se elimina únicamente por el riñón.', d: true, n: 'Verdadero. La semivida de eliminación es de 6 h. [[K3 s. 292]]' },
  ],
};

const A18C_NAV = [
  ['klasik', 'Fenitoína y carbamazepina'], ['valproat', 'Valproato, fenobarbital y BZD'],
  ['yeni', 'Lamotrigina y vigabatrina'], ['gabapentinoid', 'Gabapentina y pregabalina'],
  ['p1', 'Part I'], ['p2', 'Part II'], ['ozet', 'Resumen'],
];

SAYFALAR['dersler/farmakoloji/18c'] = {
  grup: 'dersler', eyebrow: 'Farmacología · Parte 4 · Capítulo 18 · Lección 18c', baslik: 'Anticonvulsivos',
  lede: 'Siempre que es posible, la epilepsia se trata con un solo fármaco para evitar interacciones y porque añadir un segundo fármaco rara vez aporta mejoría. Esta lección abarca los anticonvulsivos clásicos y los nuevos. [[K3 s. 289–292]]',
  html: `
<nav class="wrap ders-nav" aria-label="En esta lección">${A18C_NAV.map(([id, ad], i) => `<button type="button" data-scroll="a18c-${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="a18c-klasik">
  <h2>Fenitoína y carbamazepina</h2>
  <p class="intro">Ambas probablemente impiden la generación de nuevos potenciales de acción al estabilizar los canales de Na⁺ inactivados. También inducen las enzimas hepáticas (la introducción del Capítulo 18 está en <a href="#/dersler/farmakoloji/18a">18a</a>). [[K3 s. 289–290]]</p>
  <div class="viz"><div class="viz-head"><h3>Hidroxilación hepática de la fenitoína</h3></div><div data-viz="a18c_fenitoin"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Los hexágonos representan la fenitoína y las estructuras con cavidades, las enzimas que metabolizan el fármaco. El número de moléculas es esquemático. [[K3 s. 289]]</p></div>
  <div class="cols" style="margin-top:16px">
    <div class="card"><span class="tag clin">Fenitoína</span><ul class="ozet" style="margin-top:8px">
      <li><b>Uso.</b> Crisis tonicoclónicas generalizadas y crisis parciales, neuralgia del trigémino, arritmias ventriculares tras sobredosis de ATC. Por vía oral o IV; es incompatible con dextrosa al 5% (se vuelve gelatinosa). Como el ~9% de los pacientes son hidroxiladores lentos, resulta útil individualizar la dosis y controlar la concentración sanguínea (10–20 μg/mL). [[K3 s. 289]]</li>
      <li><b>Mecanismo.</b> Estabilización del canal de Na⁺ inactivado; además, puede bloquear la liberación de neurotransmisores al reducir la entrada de Ca²⁺. También puede potenciar el efecto del GABA. [[K3 s. 289]]</li>
      <li><b>Efectos.</b> Idiosincrásicos: acné, engrosamiento de los rasgos faciales, hirsutismo, hiperplasia gingival, anemia megaloblástica dependiente de folato, anemia aplásica, exantemas, neuropatía periférica. Dependientes de la dosis: ataxia, nistagmo, parestesias, vértigo, habla farfullante; la administración IV rápida sin diluir se asocia a hipotensión y bloqueo cardiaco. Teratogenicidad: anomalías craneofaciales, retraso del crecimiento, defectos de extremidades y cardiacos, retraso mental. [[K3 s. 289]]</li>
      <li><b>Interacciones.</b> Por inducción de las oxidasas de función mixta aumenta el metabolismo de warfarina, benzodiazepinas y anticonceptivos orales. El metronidazol, el cloranfenicol y la isoniazida inhiben el metabolismo de la fenitoína y causan toxicidad. La carbamazepina y el alcohol pueden inducir ese metabolismo y reducir la concentración de fenitoína. [[K3 s. 289]]</li>
    </ul></div>
    <div class="card"><span class="tag basic">Carbamazepina</span><ul class="ozet" style="margin-top:8px">
      <li><b>Uso.</b> También se usa en la neuralgia del trigémino; su forma de acción es similar a la de la fenitoína; se administra por vía oral o rectal. [[K3 s. 289]]</li>
      <li><b>Efectos.</b> Son frecuentes cefalea, diplopía, ataxia, vómitos y somnolencia, que a menudo limitan su uso. Su efecto antidiurético provoca retención de agua; se observan hepatitis medicamentosa, exantema en el 5–10% y, raramente, agranulocitosis. [[K3 s. 290]]</li>
      <li><b>Teratogenicidad.</b> Anomalías faciales, retraso del crecimiento intrauterino, microcefalia y retraso mental (~1/300–2000 nacidos vivos; la incidencia aumenta con la dosis). [[K3 s. 290]]</li>
      <li><b>Interacciones y cinética.</b> Produce inducción enzimática intensa y autoinducción; si se administra junto con fenitoína, la concentración de esta última puede aumentar o disminuir. La eritromicina puede aumentar la concentración de carbamazepina. Se convierte en el 10,11-epóxido, que conserva el ~30% de la actividad de la carbamazepina, y se elimina por la orina en forma de metabolitos no conjugados. [[K3 s. 290]]</li>
    </ul></div>
  </div>
  <div class="note plain"><b>Nota del Atlas.</b> El libro cita la fenitoína en las arritmias ventriculares por sobredosis de ATC; por el riesgo de un bloqueo adicional del canal de Na⁺, actualmente se evita la fenitoína y se prefiere el bicarbonato sódico.</div>
</section>

<section class="wrap blk ders-sec" id="a18c-valproat">
  <h2>Valproato sódico, fenobarbital y benzodiazepinas</h2>
  <p class="intro">El valproato sódico actúa sobre los canales de Na⁺ y las vías GABAérgicas centrales, y las benzodiazepinas sobre el canal de Cl⁻ activado por el GABA; el valproato se usa también en las crisis de ausencia (petit mal). [[K3 s. 290–291]]</p>
  <ul class="ozet">
    <li><b>Canal de Na⁺.</b> Fenitoína, carbamazepina, valproato y lamotrigina. [[K3 s. 289–291]]</li>
    <li><b>Vía del GABA.</b> Las benzodiazepinas potencian la apertura del canal. El valproato parece estimular las vías inhibidoras. La gabapentina aumenta el GABA sináptico. La vigabatrina parece impedir la degradación del GABA. [[K3 s. 290–292]]</li>
    <li><b>Canal de Ca²⁺.</b> La gabapentina y la pregabalina actúan sobre la subunidad α₂δ. La fenitoína también puede reducir la entrada de Ca²⁺ en la neurona. [[K3 s. 289]] [[K3 s. 291–292]]</li>
  </ul>
  <div class="viz"><div class="viz-head"><h3>Dos acciones farmacológicas distintas en los canales de Na⁺ y Cl⁻</h3></div><div data-viz="a18c_mekanizma"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Corte esquemático de la membrana. El hexágono de color representa el fármaco y los puntos móviles, los iones. [[K3 s. 289–292]]</p></div>
  <ul class="ozet">
    <li><b>Valproato sódico.</b> Se usa en diversas epilepsias (incluidas las ausencias) y en la neuralgia del trigémino; parece actuar mediante la estabilización del canal de Na⁺ inactivo y la estimulación de la vía GABAérgica central. [[K3 s. 290]] En general se tolera bien; aparecen náuseas, irritación gástrica, pancreatitis, hepatotoxicidad potencialmente mortal, trombocitopenia, disminución de la agregación plaquetaria, caída transitoria del cabello y defectos del tubo neural (teratogenicidad). [[K3 s. 290]]</li>
    <li><b>Fenobarbital y benzodiazepinas.</b> El fenobarbital, un barbitúrico de acción prolongada, es eficaz pero está limitado por una sedación marcada; por inducción enzimática interactúa con la warfarina, los anticonceptivos orales y otros anticonvulsivantes. [[K3 s. 290–291]] En el tratamiento urgente del estatus epiléptico, las benzodiazepinas potencian la apertura del canal de Cl⁻ inducida por el GABA (véase <a href="#/dersler/farmakoloji/18a">18a</a>). [[K3 s. 291]]</li>
  </ul>
</section>

<section class="wrap blk ders-sec" id="a18c-yeni">
  <h2>Lamotrigina y vigabatrina</h2>
  <p class="intro">Entre los anticonvulsivantes coadyuvantes, la lamotrigina actúa sobre los canales de Na⁺ de las neuronas excitadoras y la vigabatrina, sobre la enzima que degrada el GABA. [[K3 s. 291–292]]</p>
  <ul class="ozet">
    <li><b>Lamotrigina.</b> Su biodisponibilidad oral es del 98%. Por conjugación se convierte en un metabolito inactivo. [[K3 s. 291]]</li>
    <li><b>Vigabatrina.</b> Se elimina sin cambios por la orina. [[K3 s. 292]]</li>
  </ul>
  <div class="viz"><div class="viz-head"><h3>Semivida y duración del efecto</h3></div><div data-viz="a18c_yeni"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">La longitud de las líneas indica el tiempo transcurrido desde el inicio, en horas. [[K3 s. 291–292]]</p></div>
  <ul class="ozet">
    <li><b>Lamotrigina.</b> Es coadyuvante en diversas crisis en adultos y niños de ≥2 años, y también estabilizador del ánimo en el trastorno bipolar; no guarda relación química con los demás. [[K3 s. 291]] Inactiva los canales de Na⁺ dependientes de voltaje en las neuronas que producen glutamato y aspartato (puede tener otros mecanismos). Se han descrito hepatotoxicidad, pancreatitis, náuseas, reacciones cutáneas potencialmente mortales y unos pocos casos de síndrome neuroléptico maligno. [[K3 s. 291]]</li>
    <li><b>Vigabatrina.</b> Se usa como coadyuvante en las crisis parciales complejas, 2 veces al día, con un máximo de 1,5 g por dosis. [[K3 s. 292]] Se cree que inhibe de forma irreversible la GABA-transaminasa; aunque la t½ es de 6 h, el efecto dura 24 h, y reduce el nivel de fenitoína hasta un 25% por un mecanismo desconocido. [[K3 s. 292]]</li>
  </ul>
</section>

<section class="wrap blk ders-sec" id="a18c-gabapentinoid">
  <h2>Gabapentina, pregabalina y comparación cinética</h2>
  <p class="intro">La gabapentina y la pregabalina se unen a la subunidad α₂δ de los canales de Ca²⁺ dependientes de voltaje de las neuronas corticales, no se unen a proteínas y se eliminan por el riñón sin metabolizarse. [[K3 s. 291–292]]</p>
  <ul class="ozet">
    <li><b>Gabapentina.</b> Su biodisponibilidad oral es de aproximadamente el 60% y disminuye al aumentar la dosis. [[K3 s. 292]]</li>
    <li><b>Pregabalina.</b> Su biodisponibilidad oral es del 90% y no varía con la dosis. Los alimentos retrasan la absorción. [[K3 s. 292]]</li>
  </ul>
  <div class="viz"><div class="viz-head"><h3>¿Cómo cambia el GABA sináptico con la misma diana α₂δ?</h3></div><div data-viz="a18c_gaba_preg"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Corte esquemático de la sinapsis. Las líneas cortas en el espacio sináptico muestran la diferencia cualitativa del nivel de GABA. [[K3 s. 291–292]]</p></div>
  <ul class="ozet">
    <li><b>Gabapentina.</b> 900–1200 mg/día en la crisis focal y 1800 mg/día en el dolor neuropático (la dosis se aumenta gradualmente al iniciar el tratamiento y se reduce de forma gradual al suspenderlo); se ha usado como premedicación para el dolor posoperatorio. [[K3 s. 291]] Además de su acción presináptica sobre α₂δ, aumenta el GABA sináptico y puede actuar como antagonista de los receptores de NMDA. Las infecciones víricas son frecuentes. También puede causar ataxia, mareo, fatiga, fiebre y síntomas psiquiátricos. [[K3 s. 291]]</li>
    <li><b>Pregabalina.</b> Se usa como tratamiento coadyuvante en las crisis parciales de los adultos y también para tratar la ansiedad; se diseñó para sustituir a la gabapentina. [[K3 s. 292]] No parece modificar el GABA sináptico; con frecuencia causa mareo y somnolencia, y también puede causar aumento de peso, confusión, ataxia, molestias gastrointestinales y disfunción eréctil. [[K3 s. 292]]</li>
  </ul>
  <div class="tbl-wrap" style="margin-top:16px"><table class="tbl">
    <thead><tr><th>Fármaco</th><th>Biodisponibilidad oral</th><th>Unión a proteínas</th><th>Metabolismo / Eliminación</th><th>t½</th></tr></thead>
    <tbody>
      <tr><td><b>Fenitoína</b></td><td>~90%</td><td>90%</td><td>Hidroxilación saturable (orden cero); autoinducción; orina</td><td>— [[K3 s. 289]]</td></tr>
      <tr><td><b>Carbamazepina</b></td><td>Alta (buena absorción)</td><td>~75%</td><td>10,11-epóxido (30% de la actividad de la carbamazepina); autoinducción; eliminación urinaria de metabolitos no conjugados</td><td>— [[K3 s. 290]]</td></tr>
      <tr><td><b>Valproato sódico</b></td><td>Buena absorción</td><td>~90%</td><td>Hepático (algunos metabolitos activos) → orina</td><td>— [[K3 s. 290]]</td></tr>
      <tr><td><b>Lamotrigina</b></td><td>98%</td><td>—</td><td>Conjugación → metabolito inactivo</td><td>14 h [[K3 s. 291]]</td></tr>
      <tr><td><b>Gabapentina</b></td><td>~60% (↓ con la dosis)</td><td>No se une</td><td>No se metaboliza (fácil de combinar); solo por el riñón</td><td>6 h [[K3 s. 292]]</td></tr>
      <tr><td><b>Vigabatrina</b></td><td>—</td><td>—</td><td>Sin cambios por la orina (fenitoína ↓ 25%)</td><td>6 h [[K3 s. 292]]</td></tr>
      <tr><td><b>Pregabalina</b></td><td>90%, no varía con la dosis (rápida; se retrasa con alimentos)</td><td>No se une</td><td>No se metaboliza; por la orina</td><td>— [[K3 s. 292]]</td></tr>
    </tbody>
  </table></div>
</section>

<section class="wrap blk ders-sec" id="a18c-p1">
  <h2>Part I · Verdadero/falso múltiple</h2><p>Evalúe cada afirmación de forma independiente y después compare su razonamiento con la explicación.</p>
  <div class="viz"><div data-viz="mtf" data-q="far18c-1"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="far18c-2"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="far18c-3"></div></div>
</section>
<section class="wrap blk ders-sec" id="a18c-p2">
  <h2>Part II · SOE 2</h2>
  <div class="card soe-soru"><span class="tag basic">Pregunta inicial</span><p><b>Se plantea añadir fenitoína intravenosa para el control de las crisis a un paciente en tratamiento crónico con fenitoína. Explique el mecanismo de acción de la fenitoína, su cinética de orden cero, sus principales interacciones farmacológicas y las precauciones de la administración IV.</b></p></div>
  <h3>Esquema de respuesta</h3><ol class="iskelet">
    <li>Estabiliza los canales de Na⁺ inactivados e impide nuevos potenciales de acción; puede reducir la entrada de Ca²⁺ y aumentar el efecto del GABA. [[K3 s. 289]]</li>
    <li>Por la hidroxilación hepática saturable, muestra cinética de orden cero justo por encima del rango terapéutico (10–20 μg/mL); existe un ~9% de hidroxiladores lentos. [[K3 s. 289]]</li>
    <li>Biodisponibilidad oral ~90%, unión a proteínas 90%; induce las oxidasas hepáticas de función mixta y aumenta el metabolismo de warfarina, benzodiazepinas y anticonceptivos orales. [[K3 s. 289]]</li>
    <li>El metronidazol, el cloranfenicol y la isoniazida inhiben su metabolismo y pueden causar toxicidad; la carbamazepina, el alcohol y la vigabatrina pueden reducir su nivel. [[K3 s. 289–290]] [[K3 s. 292]]</li>
    <li>Es incompatible con dextrosa al 5% (la fenitoína se vuelve gelatinosa); la administración IV rápida sin diluir se asocia a hipotensión y bloqueo cardiaco. [[K3 s. 289]]</li>
  </ol>
  <div class="cols"><div class="note"><b>Dibuje.</b> Dibuje la curva dosis diaria–nivel plasmático de la fenitoína; marque la ventana terapéutica de 10–20 μg/mL y el ascenso brusco tras la saturación enzimática. [[K3 s. 289]]</div>
  <div class="note plain"><b>Posibles preguntas adicionales.</b> ¿Cuál es el riesgo hematológico y teratogénico del valproato sódico? ¿En qué se diferencian la gabapentina y la pregabalina en cuanto a su biodisponibilidad oral? [[K3 s. 290]] [[K3 s. 292]]</div></div>
</section>
<section class="wrap blk ders-sec" id="a18c-ozet">
  <h2>Resumen</h2><ul class="ozet">
    <li>Si es posible se usa un solo fármaco; la fenitoína (10–20 μg/mL) muestra cinética de orden cero por hidroxilación saturable y es incompatible con dextrosa al 5%. [[K3 s. 289]]</li>
    <li>La carbamazepina se convierte en el 10,11-epóxido, con un 30% de actividad, induce enzimas y puede causar retención de agua por su efecto antidiurético. [[K3 s. 290]]</li>
    <li>El valproato sódico se usa en las crisis de ausencia; se asocia a hepatotoxicidad, trombocitopenia y defectos del tubo neural. [[K3 s. 290]]</li>
    <li>La lamotrigina (biodisponibilidad del 98%, t½ 14 h) inactiva los canales de Na⁺ de las neuronas excitadoras; la vigabatrina (t½ 6 h, efecto 24 h) inhibe la GABA-transaminasa. [[K3 s. 291–292]]</li>
    <li>La gabapentina y la pregabalina se unen a la subunidad α₂δ de los canales de Ca²⁺, no se unen a proteínas y se eliminan por el riñón sin metabolizarse. [[K3 s. 291–292]]</li>
  </ul>
  <div data-viz="tamam" data-modul="farmakoloji" data-bolum="18c"></div>
  <nav class="ders-gec" aria-label="Entre lecciones"><a href="#/dersler/farmakoloji/18b">← 18b · Antidepresivos</a><a href="#/dersler/farmakoloji/19a">Siguiente: 19a · Fisiología de las náuseas y los vómitos y antagonistas de la dopamina →</a></nav>
</section>`,
};
