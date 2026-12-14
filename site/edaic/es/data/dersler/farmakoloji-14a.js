VERI.sorular = VERI.sorular || {};
VERI.sorular['far14a-1'] = {
  no: 1, kagit: 'Paper A · Farmacología', kok: 'Estimulación de los adrenorreceptores α y fentolamina', kaynak: '[[K3 s. 226–227]]',
  onermeler: [
    { t: 'La estimulación α₂ presináptica aumenta la liberación de noradrenalina.', d: false, n: 'La estimulación α₂ presináptica suprime la liberación. [[K3 s. 227]]' },
    { t: 'La afinidad de la fentolamina por α₁ es el triple de su afinidad por α₂.', d: true, n: 'La fentolamina, que bloquea ambos receptores, muestra una afinidad tres veces mayor por el receptor α₁. [[K3 s. 226]]' },
    { t: 'El efecto de la fentolamina intravenosa comienza en 1–2 minutos.', d: true, n: 'Por vía intravenosa, el efecto comienza en 1–2 min y dura 5–20 min. [[K3 s. 226]]' },
    { t: 'La fentolamina reduce la motilidad intestinal.', d: false, n: 'Aumentan la secreción y la motilidad gastrointestinales. [[K3 s. 226]]' },
    { t: 'La fentolamina suprime la secreción de insulina.', d: false, n: 'Aumenta la secreción de insulina y puede producirse hipoglucemia. [[K3 s. 227]]' }
  ]
};
VERI.sorular['far14a-2'] = {
  no: 2, kagit: 'Paper A · Farmacología', kok: 'Mecanismo y efectos clínicos de la fenoxibenzamina', kaynak: '[[K3 s. 227–228]]',
  onermeler: [
    { t: 'El intermediario reactivo se une de forma covalente al adrenorreceptor α.', d: true, n: 'El enlace covalente del intermediario produce un bloqueo irreversible. [[K3 s. 227]]' },
    { t: 'En el feocromocitoma, su uso preoperatorio permite la expansión del volumen intravascular.', d: true, n: 'La finalidad del uso antes de la cirugía es que el compartimento intravascular pueda expandirse. [[K3 s. 227]]' },
    { t: 'El efecto máximo de una dosis intravenosa se observa en 1–2 minutos.', d: false, n: 'El efecto intravenoso de la fenoxibenzamina alcanza su máximo en 1 hora. [[K3 s. 228]]' },
    { t: 'En la sobredosis, la adrenalina puede agravar la hipotensión.', d: true, n: 'Los efectos β sin oposición agravan la hipotensión y la taquicardia. [[K3 s. 228]]' },
    { t: 'Se han notificado convulsiones tras una infusión intravenosa rápida.', d: true, n: 'Es habitual una sedación marcada, y también se han notificado convulsiones tras una infusión intravenosa rápida. [[K3 s. 228]]' }
  ]
};
VERI.sorular['far14a-3'] = {
  no: 3, kagit: 'Paper A · Farmacología', kok: 'Prazosina y yohimbina', kaynak: '[[K3 s. 228–229]]',
  onermeler: [
    { t: 'La prazosina puede causar síncope con la primera dosis.', d: true, n: 'Tras la primera dosis pueden aparecer hipotensión postural grave y síncope. [[K3 s. 228]]' },
    { t: 'La principal vía de eliminación de la prazosina es la orina.', d: false, n: 'La prazosina se elimina en gran parte por la bilis. [[K3 s. 229]]' },
    { t: 'La prazosina puede dar falsos positivos en el cribado urinario de VMA.', d: true, n: 'El cribado urinario de VMA y MHPG puede resultar falsamente positivo. [[K3 s. 228]]' },
    { t: 'La yohimbina es un antagonista α₁ selectivo.', d: false, n: 'La yohimbina produce un bloqueo α₂ selectivo. [[K3 s. 229]]' },
    { t: 'La yohimbina impide in vitro la respuesta hipotensora a la clonidina.', d: true, n: 'Se ha demostrado in vitro el bloqueo de la respuesta hipotensora a la clonidina. [[K3 s. 229]]' }
  ]
};

const A14A_NAV = [
  ['reseptor', 'Receptores'], ['fentolamin', 'Fentolamina'], ['fenoksibenzamin', 'Fenoxibenzamina'],
  ['selektif', 'Bloqueo selectivo'], ['p1', 'Part I'], ['p2', 'Part II'], ['ozet', 'Resumen']
];

SAYFALAR['dersler/farmakoloji/14a'] = {
  grup: 'dersler', eyebrow: 'Farmacología · Parte 3 · Capítulo 14 · Lección 14a', baslik: 'Antagonistas de los adrenorreceptores α',
  lede: 'Los α-bloqueantes impiden los efectos de los fármacos simpaticomiméticos sobre los adrenorreceptores α. [[K3 s. 226]]',
  html: `
<nav class="wrap ders-nav" aria-label="En esta lección">${A14A_NAV.map(([id, ad], i) => `<button type="button" data-scroll="a14a-${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="a14a-reseptor">
<h2>¿Qué receptor, qué respuesta?</h2>
<p class="intro">El efecto de la estimulación α₂ varía según la localización presináptica o postsináptica del receptor. [[K3 s. 227]]</p>
<div class="tbl-wrap"><table class="tbl"><thead><tr><th>Receptor estimulado</th><th>Respuesta</th></tr></thead><tbody>
<tr><td>α₁ postsináptico</td><td>El vaso se contrae, la pupila se dilata y el esfínter vesical se contrae. [[K3 s. 227]]</td></tr>
<tr><td>α₂ postsináptico</td><td>Las plaquetas se agregan. En algunas neuronas del sistema nervioso central se produce hiperpolarización. [[K3 s. 227]]</td></tr>
<tr><td>α₂ presináptico</td><td>Se suprime la liberación de noradrenalina. [[K3 s. 227]]</td></tr>
</tbody></table></div>
<div class="viz"><div class="viz-head"><h3>Cuando se estimula el receptor</h3></div><div data-viz="a14a_uyari"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Esquemático/cualitativo · Respuestas a la estimulación. [[K3 s. 227]]</p></div>
<div class="tbl-wrap"><table class="tbl"><thead><tr><th>Bloqueo</th><th>Fármaco</th></tr></thead><tbody>
<tr><td>No selectivo (α₁ y α₂)</td><td>Fentolamina y fenoxibenzamina [[K3 s. 226]]</td></tr>
<tr><td>α₁ selectivo</td><td>Prazosina [[K3 s. 226]]</td></tr>
<tr><td>α₂ selectivo</td><td>Yohimbina [[K3 s. 226]]</td></tr>
</tbody></table></div></section>

<section class="wrap blk ders-sec" id="a14a-fentolamin">
<h2>Fentolamina</h2><p class="intro">La fentolamina, descrita como una imidazolona, es un α-bloqueante competitivo y no selectivo. [[K3 s. 226]] Su afinidad por el receptor α₁ es el triple de su afinidad por α₂. [[K3 s. 226]]</p>
<ul><li>El bloqueo α₁ dilata los vasos y reduce la presión arterial. [[K3 s. 226]]</li><li>Con el bloqueo α₂ se facilita la liberación de noradrenalina, y aumentan la frecuencia cardíaca y el gasto cardíaco. [[K3 s. 226]]</li></ul>
<div class="viz"><div class="viz-head"><h3>¿Por qué aumenta el gasto cardíaco mientras desciende la presión?</h3></div><div data-viz="a14a_fentolamin"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Esquemático/cualitativo · Contribución de los dos receptores al bloqueo. [[K3 s. 226]]</p></div>
<div class="a14a-kartlar"><div class="card"><h3>Presentación y tiempos</h3><ul>
<li>1 ml de la solución clara, de color amarillo pálido, contiene 10 mg de mesilato de fentolamina. [[K3 s. 226]]</li>
<li>La dosis intravenosa (IV) de 1–5 mg se ajusta según el efecto. [[K3 s. 226]] El efecto comienza en 1–2 minutos y dura 5–20 minutos. [[K3 s. 226]]</li></ul></div>
<div class="card"><h3>Indicaciones</h3><ul>
<li>La fentolamina se usa en las crisis hipertensivas por uso excesivo de simpaticomiméticos o por la reacción entre inhibidores de la monoaminooxidasa y tiramina. [[K3 s. 226]] En el feocromocitoma se emplea sobre todo en la crisis durante la manipulación del tumor. [[K3 s. 226]]</li>
<li>Se usa en la valoración del dolor crónico mediado por el simpático. [[K3 s. 226]]</li>
<li>Se ha utilizado anteriormente en la hipertensión pulmonar. [[K3 s. 226]] También se ha usado, inyectada en el cuerpo cavernoso, en la impotencia por disfunción eréctil. [[K3 s. 226]]</li></ul></div>
<div class="card"><h3>Otros efectos</h3><ul>
<li>Desciende la presión arterial pulmonar. [[K3 s. 226]]</li>
<li>El sulfito de la ampolla puede provocar en asmáticos sensibles una reacción de hipersensibilidad con broncoespasmo agudo. [[K3 s. 226]]</li>
<li>Aumentan la secreción y la motilidad gastrointestinales. [[K3 s. 226]]</li>
<li>El aumento de la liberación de insulina puede desencadenar hipoglucemia. [[K3 s. 227]]</li></ul></div></div>
<div class="note plain"><b>Nota del Atlas.</b> El libro denomina a la fentolamina imidazolona; químicamente, la fentolamina es un derivado de la imidazolina.</div></section>

<section class="wrap blk ders-sec" id="a14a-fenoksibenzamin">
<h2>Fenoxibenzamina</h2><p class="intro">La fenoxibenzamina es un α-bloqueante no selectivo de acción prolongada, con alta afinidad por α₁. [[K3 s. 227]]</p>
<div class="viz"><div class="viz-head"><h3>¿Cómo puede durar el bloqueo más que la semivida plasmática?</h3></div><div data-viz="a14a_bag"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Esquemático/cualitativo · De la unión a la reposición del receptor. [[K3 s. 227–228]]</p></div>
<p>La fenoxibenzamina impide además la recaptación de catecolaminas, tanto neuronal como extraneuronal. [[K3 s. 227]]</p>
<div class="a14a-kartlar"><div class="card"><h3>Preparado y administración</h3><ul>
<li>Existe en cápsulas de 10 mg o como solución inyectable clara, de color amarillo paja claro, con 100 mg/2 ml de clorhidrato de fenoxibenzamina. [[K3 s. 227]] La solución contiene alcohol etílico, ácido clorhídrico y propilenglicol. [[K3 s. 227]]</li>
<li>La dosis oral inicial es de 10 mg. [[K3 s. 227]] La dosis se aumenta cada día hasta controlar la hipertensión; la dosis habitual es de 1–2 mg/kg/día. [[K3 s. 227]]</li>
<li>La dosis IV habitual es de 1 mg/kg/día, administrada en infusión lenta por catéter central en al menos 200 ml de suero fisiológico al 0,9%. [[K3 s. 227]]</li></ul></div>
<div class="card"><h3>Indicaciones</h3><ul>
<li>Antes de la cirugía del feocromocitoma permite la expansión del volumen intravascular. [[K3 s. 227]]</li>
<li>Se usa en el período perioperatorio en algunos recién nacidos sometidos a cirugía cardíaca y también en las crisis hipertensivas. [[K3 s. 227]]</li>
<li>A veces es un tratamiento coadyuvante en el shock grave. [[K3 s. 227]]</li></ul></div>
<div class="card"><h3>Circulación y sobredosis</h3><ul>
<li>La hipotensión puede ser ortostática y la taquicardia refleja es típica. [[K3 s. 228]] Para limitar la taquicardia puede ser necesario el bloqueo β. [[K3 s. 227]]</li>
<li>Aumentan el gasto cardíaco y el flujo sanguíneo de la piel y de las vísceras. [[K3 s. 228]] El mayor flujo en la mucosa nasal causa congestión nasal. [[K3 s. 228]]</li>
<li>En la sobredosis se usa noradrenalina. [[K3 s. 228]] Los efectos β sin oposición de la adrenalina agravan la hipotensión y la taquicardia. [[K3 s. 228]]</li></ul></div>
<div class="card"><h3>Otros efectos</h3><ul>
<li>Suele producir sedación marcada, y se han notificado convulsiones tras una infusión IV rápida. [[K3 s. 228]]</li>
<li>Pueden aparecer miosis, impotencia y dermatitis de contacto. [[K3 s. 228]]</li></ul></div></div>
<h3>Cinética de los bloqueantes no selectivos</h3><div class="tbl-wrap"><table class="tbl"><thead><tr><th>Característica</th><th>Fentolamina</th><th>Fenoxibenzamina</th></tr></thead><tbody>
<tr><th>Absorción</th><td>El uso oral es raro, biodisponibilidad del 20% [[K3 s. 227]]</td><td>Absorción intestinal incompleta y variable, biodisponibilidad oral de aproximadamente 25% [[K3 s. 228]]</td></tr>
<tr><th>Semivida</th><td>Semivida de eliminación de 20 min [[K3 s. 227]]</td><td>Aproximadamente 24 horas en plasma; efecto máximo 1 hora después de la dosis IV [[K3 s. 228]]</td></tr>
<tr><th>Metabolismo y eliminación</th><td>Unión a proteínas plasmáticas del 50%, metabolismo extenso, aproximadamente el 10% se elimina sin cambios en la orina [[K3 s. 227]]</td><td>Metabolismo hepático, eliminación por orina y bilis [[K3 s. 228]]</td></tr>
</tbody></table></div></section>

<section class="wrap blk ders-sec" id="a14a-selektif">
<h2>Bloqueo selectivo · Prazosina y yohimbina</h2><p class="intro">La prazosina, un derivado de la quinazolina, es muy selectiva para α₁. [[K3 s. 228]] La yohimbina, en cambio, bloquea el receptor α₂. [[K3 s. 229]]</p>
<ul><li>Con prazosina se dilatan arterias y venas y disminuye la resistencia vascular sistémica. El descenso más marcado se da en la presión diastólica. [[K3 s. 228]]</li><li>Con yohimbina pueden aumentar la frecuencia cardíaca y la presión arterial. También puede aparecer hipotensión ortostática. [[K3 s. 229]]</li></ul>
<div class="viz"><div class="viz-head"><h3>¿Cómo cambia la respuesta circulatoria según el fármaco elegido?</h3></div><div data-viz="a14a_selektif"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Esquemático/cualitativo · Comparación de las respuestas circulatorias. [[K3 s. 228–229]]</p></div>
<div class="a14a-kartlar"><div class="card"><h3>Prazosina · Uso y dosis</h3><ul>
<li>Se usa en la hipertensión esencial, la insuficiencia cardíaca congestiva, el síndrome de Raynaud y la hipertrofia prostática benigna. [[K3 s. 228]]</li>
<li>Los comprimidos son de 0,5–2 mg. [[K3 s. 228]] Se empieza con 0,5 mg tres veces al día y la dosis diaria puede aumentarse hasta 20 mg. [[K3 s. 228]]</li></ul></div>
<div class="card"><h3>Prazosina · Efectos clínicos</h3><ul>
<li>La primera dosis puede causar hipotensión postural grave y síncope. [[K3 s. 228]] En la insuficiencia cardíaca, el gasto cardíaco puede aumentar al descender las presiones de llenado. [[K3 s. 228]]</li>
<li>La relajación del trígono y del esfínter vesical mejora el flujo urinario en la hipertrofia prostática benigna. [[K3 s. 228]] Se han notificado impotencia y priapismo. [[K3 s. 228]]</li>
<li>La fatiga, la cefalea, el vértigo y las náuseas disminuyen a medida que continúa el tratamiento. [[K3 s. 228]]</li>
<li>Al buscar en la orina metabolitos de la noradrenalina (VMA, MHPG) por sospecha de feocromocitoma, pueden darse falsos positivos. [[K3 s. 228]]</li></ul></div>
<div class="card"><h3>Prazosina · Cinética</h3><ul>
<li>Con la dosis oral, el pico plasmático se alcanza en unos 90 minutos y la biodisponibilidad es del 50–80%. [[K3 s. 228]]</li>
<li>Se une en alto grado a proteínas, sobre todo a la albúmina. [[K3 s. 228]] Se metaboliza ampliamente en el hígado por desmetilación y conjugación. [[K3 s. 228–229]]</li>
<li>Algunos metabolitos son activos y la semivida plasmática es de 3 horas. [[K3 s. 229]] Como se elimina principalmente por la bilis, puede usarse con seguridad en la disfunción renal. [[K3 s. 229]]</li></ul></div>
<div class="card"><h3>Yohimbina · Origen y efectos</h3><ul>
<li>Es el principal alcaloide de la corteza del árbol yohimbe; su preparado de clorhidrato se ha usado en la impotencia. [[K3 s. 229]]</li>
<li>Bloquea in vitro la respuesta hipotensora a la clonidina. [[K3 s. 229]]</li>
<li>Tiene efecto antidiurético y puede causar ansiedad y reacciones maníacas. [[K3 s. 229]]</li>
<li>Está contraindicada en la enfermedad renal o hepática. [[K3 s. 229]]</li></ul></div></div></section>

<section class="wrap blk ders-sec" id="a14a-p1"><h2>Part I · Verdadero/falso múltiple</h2>
<div class="viz"><div data-viz="mtf" data-q="far14a-1"></div></div>
<div class="viz"><div data-viz="mtf" data-q="far14a-2"></div></div>
<div class="viz"><div data-viz="mtf" data-q="far14a-3"></div></div></section>
<section class="wrap blk ders-sec" id="a14a-p2"><h2>Part II · SOE 2 (farmacología)</h2>
<div class="card soe-soru"><span class="tag basic">Pregunta inicial</span><p><b>Compare la preparación preoperatoria del feocromocitoma con la crisis hipertensiva durante la manipulación del tumor. ¿Qué α-bloqueante elegiría en cada caso y qué propiedad justificaría su elección?</b></p></div>
<h3>Esquema de respuesta</h3><ol class="iskelet">
<li>Antes de la cirugía, la fenoxibenzamina permite la expansión del volumen intravascular. [[K3 s. 227]] Para limitar la taquicardia refleja puede ser necesario el bloqueo β. [[K3 s. 227]]</li>
<li>El bloqueo irreversible por enlace covalente puede durar 3 días, mientras se sintetizan nuevos receptores. [[K3 s. 227–228]]</li>
<li>En la crisis durante la manipulación del tumor se usa fentolamina. [[K3 s. 226]] Por vía IV, el bloqueo competitivo comienza en 1–2 min y dura 5–20 min. [[K3 s. 226]]</li>
<li>La dosis de fentolamina IV (1–5 mg) se ajusta según la respuesta. [[K3 s. 226]]</li></ol>
<div class="cols"><div class="note"><b>Dibuje.</b> Trace dos columnas, una para α₁ y otra para α₂. Relacione la fentolamina, la fenoxibenzamina, la prazosina y la yohimbina con los receptores que bloquean. [[K3 s. 226]]</div>
<div class="note plain"><b>Posibles preguntas adicionales.</b> ¿Por qué la adrenalina agrava los signos circulatorios en la sobredosis de fenoxibenzamina? [[K3 s. 228]] ¿Qué signos pueden aparecer tras la primera dosis de prazosina? [[K3 s. 228]]</div></div></section>
<section class="wrap blk ders-sec" id="a14a-ozet"><h2>Resumen</h2><ul class="ozet">
<li>Con la fentolamina, el bloqueo α₁ reduce la presión y el bloqueo α₂ facilita la liberación de noradrenalina. [[K3 s. 226]]</li>
<li>El enlace covalente de la fenoxibenzamina explica el bloqueo prolongado. [[K3 s. 227–228]]</li>
<li>Con la prazosina, la primera dosis puede causar hipotensión postural grave y síncope. [[K3 s. 228]]</li>
<li>La yohimbina aumenta la frecuencia cardíaca y la presión, pero también puede causar hipotensión ortostática. [[K3 s. 229]]</li></ul>
<div data-viz="tamam" data-modul="farmakoloji" data-bolum="14a"></div>
<nav class="ders-gec" aria-label="Entre lecciones"><a href="#/dersler/farmakoloji/13c">← 13c · Otros agentes inotrópicos</a><a href="#/dersler/farmakoloji/14b">Siguiente: 14b · Antagonistas de los adrenorreceptores β →</a></nav></section>`
};
