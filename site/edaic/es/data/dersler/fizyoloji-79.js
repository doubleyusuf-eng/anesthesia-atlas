/* Fizyoloji Bölüm 79 · Stres yanıtı (K1 İngilizce baskı s. 387–390).
   Ders metni, sorular ve bileşen açıklamaları bu atlas için yazılmıştır; kitaptan metin, tablo ya da şekil kopyalanmaz.
   Her olgusal bilgi K1 sayfa işaretiyle İngilizce özgün sayfaya bağlıdır. */
VERI.sorular = VERI.sorular || {};
VERI.sorular['fiz79-1'] = {
  no: 1, kok: 'Sobre el inicio de la respuesta al estrés y sus efectos endocrinos:', kagit: 'Paper A · fisiología, capítulo 79', kaynak: '[[K1 s. 387]]',
  onermeler: [
    { t: 'La magnitud de la respuesta neuroendocrina se relaciona directamente con la del factor estresante.', d: true, n: 'Verdadero. Los factores estresantes más frecuentes son el traumatismo, la quemadura, la cirugía y la enfermedad crítica; cuanto más intenso es el factor estresante, mayor es la respuesta. [[K1 s. 387]]' },
    { t: 'La única vía que estimula el hipotálamo es la de los impulsos nerviosos aferentes procedentes de la zona lesionada.', d: false, n: 'Falso. La segunda vía es la inflamación local: citocinas como la IL-6, los interferones y el TNF pasan a la circulación sistémica y estimulan el hipotálamo. [[K1 s. 387]]' },
    { t: 'En la respuesta al estrés aumenta la secreción de insulina de las células β de los islotes de Langerhans.', d: false, n: 'Falso. La secreción de insulina disminuye; aumenta la secreción de glucagón por las células α. [[K1 s. 387]]' },
    { t: 'La renina liberada por el riñón aumenta, mediante la angiotensina II, la secreción de aldosterona de la corteza suprarrenal.', d: true, n: 'Verdadero. La liberación de renina es consecuencia del aumento de la actividad simpática eferente. [[K1 s. 387]]' },
    { t: 'Según el libro, la respuesta al estrés aumenta de forma notable también la secreción de las hormonas hipofisarias distintas de la ACTH, la GH y la ADH.', d: false, n: 'Falso. Según el libro, la secreción de las demás hormonas hipofisarias no cambia (para la prolactina, véase la Nota del Atlas de la página). [[K1 s. 387]]' },
  ],
};
VERI.sorular['fiz79-2'] = {
  no: 2, kok: 'Sobre los efectos metabólicos de la respuesta al estrés:', kagit: 'Paper A · fisiología, capítulo 79', kaynak: '[[K1 s. 387–388]]',
  onermeler: [
    { t: 'La degradación del músculo esquelético comienza en la primera hora de la lesión; el anabolismo proteico no se ve afectado.', d: false, n: 'Falso. Primero se suprime el anabolismo proteico; la degradación del músculo esquelético empieza pasadas 12–14 h. [[K1 s. 388]]' },
    { t: 'La hiperglucemia se desarrolla en proporción a la gravedad del trauma.', d: true, n: 'Verdadero. Se debe a los niveles bajos de insulina, a los niveles altos de glucagón y a los efectos antiinsulínicos de las catecolaminas, el cortisol y, en menor grado, la GH. [[K1 s. 387]]' },
    { t: 'El efecto catabólico de la GH sobre la proteína corporal supera al anabólico; por eso aumenta la degradación muscular.', d: false, n: 'Falso. El efecto anabólico de la GH es mayor y puede limitar la degradación muscular; lo que aumenta la degradación es el cortisol. [[K1 s. 388]]' },
    { t: 'En el balance nitrogenado negativo, el nitrógeno eliminado del cuerpo supera al nitrógeno aportado.', d: true, n: 'Verdadero. La magnitud de la degradación proteica es proporcional a la gravedad del trauma. [[K1 s. 388]]' },
    { t: 'Los niveles altos de glucagón y bajos de insulina favorecen la lipólisis y la cetogénesis.', d: true, n: 'Verdadero. El aumento de catecolaminas, cortisol y GH también favorece la lipólisis y la cetogénesis. [[K1 s. 388]]' },
  ],
};
VERI.sorular['fiz79-3'] = {
  no: 3, kok: 'Sobre las consecuencias de la respuesta al estrés y su reducción por el anestesiólogo:', kagit: 'Paper A · fisiología, capítulo 79', kaynak: '[[K1 s. 388–389]]',
  onermeler: [
    { t: 'El bloqueo neuroaxial previo a la operación impide tanto la aferencia nerviosa como la liberación de citocinas.', d: false, n: 'Falso. El bloqueo neuroaxial impide que los impulsos nerviosos aferentes desencadenen la respuesta, pero no afecta a la liberación de citocinas. [[K1 s. 389]]' },
    { t: 'La cirugía laparoscópica provoca mayor liberación de citocinas que el abordaje abierto equivalente.', d: false, n: 'Falso. La laparoscopia y otras técnicas mínimamente invasivas se asocian a menor liberación de citocinas. [[K1 s. 389]]' },
    { t: 'Tras una cirugía mayor, la pérdida de músculo esquelético puede llegar a 0,5 kg al día.', d: true, n: 'Verdadero. La pérdida de masa muscular respiratoria predispone a la insuficiencia respiratoria posoperatoria. [[K1 s. 388]]' },
    { t: 'La epidural torácica suprime la respuesta al estrés con más eficacia que la epidural lumbar.', d: false, n: 'Falso. La epidural lumbar es más eficaz; la torácica no bloquea de forma fiable los nervios autónomos lumbares. [[K1 s. 389]]' },
    { t: 'Una dosis única de inducción de etomidato inhibe la 11-β-hidroxilasa y reduce durante un máximo de 8 h la síntesis de cortisol y aldosterona.', d: true, n: 'Verdadero. El efecto de los demás anestésicos generales sobre la respuesta al estrés es mínimo. [[K1 s. 389]]' },
  ],
};

const D79_NAV = [
  ['d79-tetik', 'Definición e inicio'], ['d79-endokrin', 'Ramas endocrinas'], ['d79-metab', 'Efectos metabólicos'],
  ['d79-zarar', 'Consecuencias perjudiciales'], ['d79-azalt', 'Reducir la respuesta'],
  ['d79-p1', 'Part I'], ['d79-p2', 'Part II'], ['d79-ozet', 'Resumen'],
];

SAYFALAR['dersler/fizyoloji/79'] = {
  grup: 'dersler', eyebrow: 'Fisiología · Parte 8 · Capítulo 79', baslik: 'Respuesta al estrés',
  lede: 'El traumatismo, la quemadura, la cirugía o la enfermedad crítica activan el hipotálamo; la oleada hormonal posterior modifica el metabolismo, la inmunidad y la coagulación. Esta respuesta, que en otro tiempo aseguraba la supervivencia, hoy empeora los resultados quirúrgicos. [[K1 s. 387]]',
  html: `
<nav class="wrap ders-nav" aria-label="En este capítulo">${D79_NAV.map(([id, ad], i) => `<button type="button" data-scroll="${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="d79-tetik">
  <h2>¿Qué es la respuesta al estrés y cómo se inicia?</h2>
  <p class="intro">La respuesta al estrés es una respuesta neuroendocrina compleja ante el estrés fisiológico; su magnitud se relaciona directamente con la del factor estresante. [[K1 s. 387]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Dos vías desde la lesión hasta el hipotálamo</h3></div>
    <div data-viz="f79_tetik"></div>
    <p class="viz-cap" aria-live="polite"><b>1 · Factor estresante.</b> Los más frecuentes son el traumatismo, la quemadura, la cirugía y la enfermedad crítica. Pulse el botón Siguiente. [[K1 s. 387]]</p>
    <p class="viz-foot">Flujo esquemático; las vías proceden del libro, las distancias y los tiempos son representativos.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>Suele denominarse respuesta de «lucha o huida» (fight or flight). Antes era una estrategia de supervivencia útil; en la cirugía moderna, la mayoría de los cambios que provoca empeora los resultados y prolonga la estancia hospitalaria. Además de sus efectos metabólicos, activa los sistemas inmunitario y hematológico. [[K1 s. 387]]</p>
    <p>Dos vías estimulan el hipotálamo. La primera son los impulsos nerviosos <b>aferentes autónomos y sensitivos</b> de la zona lesionada. La segunda es la <b>inflamación local</b>: se liberan citocinas, se activa el complemento, se reclutan leucocitos, se activan las plaquetas y se inicia la cascada de la coagulación; citocinas como la IL-6, los interferones y el TNF pasan a la circulación sistémica y estimulan el hipotálamo. [[K1 s. 387]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d79-endokrin">
  <h2>Las dos ramas del hipotálamo: sistema simpático e hipófisis</h2>
  <p class="intro">Una vez activado, el hipotálamo coordina la respuesta por dos vías: aumenta la actividad simpática eferente y hace que la hipófisis secrete hormonas. [[K1 s. 387]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Del hipotálamo a los órganos diana</h3></div>
    <div data-viz="f79_eksen"></div>
    <p class="viz-cap" aria-live="polite"><b>Rama simpática.</b> Responden la médula suprarrenal, las terminaciones nerviosas simpáticas, el riñón y el páncreas. Pase a la rama hipofisaria. [[K1 s. 387]]</p>
    <p class="viz-foot">Mapa esquemático; el grosor de las flechas es cualitativo.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p><b>Rama simpática:</b> la médula suprarrenal libera adrenalina a la circulación sistémica; parte de la noradrenalina liberada por las terminaciones simpáticas posganglionares pasa a la circulación. El riñón libera renina; se forma angiotensina II y aumenta la secreción de aldosterona de la corteza suprarrenal. Las células α de los islotes de Langerhans liberan glucagón y disminuye la secreción de insulina de las células β (capítulo 77). [[K1 s. 387]]</p>
    <p><b>Rama hipofisaria:</b> la ACTH hace que la corteza suprarrenal secrete cortisol, conocido como «hormona del estrés» por sus numerosos efectos. También aumentan la GH y la ADH; la ADH incrementa la reabsorción de agua en el túbulo colector. La secreción de las demás hormonas hipofisarias no cambia. El efecto mineralocorticoide de la aldosterona y el cortisol produce una reabsorción excesiva de Na⁺ y agua. [[K1 s. 387]]</p>
  </div>
  <div class="note plain" style="margin-top:14px"><b>Nota del Atlas.</b> El libro indica que las demás hormonas hipofisarias no cambian; sin embargo, con el estrés quirúrgico también aumenta la prolactina. La TSH, la LH y la FSH no varían de forma notable.</div>
</section>

<section class="wrap blk ders-sec" id="d79-metab">
  <h2>Efectos metabólicos: hidratos de carbono, proteína, grasa</h2>
  <p class="intro">Los cambios hormonales afectan a todos los sustratos principales; la hiperglucemia y la degradación proteica son proporcionales a la gravedad del trauma. [[K1 s. 387–388]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Evolución de los tres sustratos según la gravedad del trauma</h3></div>
    <div data-viz="f79_metab"></div>
    <p class="viz-cap" aria-live="polite"><b>Trauma moderado, hora 6.</b> La glucosa está elevada y el anabolismo proteico está inhibido. Aún no ha comenzado la degradación muscular. Modifique el tiempo y la gravedad. [[K1 s. 387–388]]</p>
    <p class="viz-foot">Modelo cualitativo: el libro no da valores, solo la proporcionalidad con la gravedad; el umbral de 12–14 h es del libro.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p><b>Hidratos de carbono:</b> la hiperglucemia se debe a los niveles bajos de insulina, a los niveles altos de glucagón y a los efectos antiinsulínicos de las catecolaminas, el cortisol y, en menor grado, la GH. [[K1 s. 387]]</p>
    <p><b>Proteína:</b> primero se suprime el anabolismo proteico; pasadas 12–14 h se degrada el músculo esquelético, porque los aminoácidos se necesitan como sustrato de la gluconeogénesis y para sintetizar las proteínas de fase aguda. El resultado es un <b>balance nitrogenado negativo</b>: el nitrógeno eliminado supera al aportado. El cortisol aumenta la degradación proteica y la gluconeogénesis; el efecto anabólico de la GH sobre la proteína corporal supera al catabólico y puede limitar la degradación muscular. [[K1 s. 388]]</p>
    <p><b>Grasa:</b> los niveles altos de glucagón, los niveles bajos de insulina y el aumento de catecolaminas, cortisol y GH favorecen la lipólisis y la cetogénesis. [[K1 s. 388]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d79-zarar">
  <h2>Importancia clínica: los daños de la respuesta al estrés</h2>
  <p class="intro">En la cirugía moderna, la mayoría de los efectos de la respuesta al estrés son perjudiciales y afectan a numerosos sistemas. [[K1 s. 388]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Siete sistemas, siete daños</h3></div>
    <div data-viz="f79_zarar"></div>
    <p class="viz-cap" aria-live="polite"><b>Cardiovascular.</b> Las catecolaminas y la angiotensina II producen vasoconstricción periférica, hipertensión y taquicardia; aumenta el trabajo del miocardio y puede desencadenarse isquemia en el paciente susceptible. Seleccione otro sistema. [[K1 s. 388]]</p>
    <p class="viz-foot">Cuerpo esquemático; los pasos de la cadena de cada sistema proceden del libro.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>La <b>hiperglucemia</b> altera la cicatrización y aumenta el riesgo de infección de la herida; en el paciente crítico se asocia a mortalidad, infección nosocomial, necesidad de terapia de reemplazo renal y polineuropatía del paciente crítico. Es discutible a partir de qué glucemia iniciar insulina: el control estricto (p. ej., 4,4–6,1 mmol/L) puede reducir estas complicaciones, pero conlleva riesgo de hipoglucemia iatrogénica. [[K1 s. 388]]</p>
    <p><b>Catabolismo proteico:</b> tras una cirugía mayor, la pérdida muscular puede llegar a 0,5 kg al día. El paciente se debilita. La inmovilidad aumenta el riesgo de tromboembolia venosa; la pérdida de masa muscular respiratoria predispone a la insuficiencia respiratoria y, en la malnutrición grave, la pérdida de masa muscular cardiaca predispone a las arritmias. No se ha encontrado un método que prevenga esta degradación; la carga de hidratos de carbono antes de la operación y la infusión perioperatoria de glucosa a dosis bajas parecen reducirla. [[K1 s. 388]]</p>
    <p><b>Electrólitos y líquidos:</b> el efecto mineralocorticoide favorece la retención de Na⁺ y agua y aumenta la excreción de K⁺. La hipopotasemia es muy frecuente en el paciente hospitalizado, sobre todo tras una cirugía mayor y una enfermedad crítica; puede causar debilidad muscular, arritmia e íleo. El exceso de ADH y de efecto mineralocorticoide, sumado a los líquidos intravenosos, puede producir sobrecarga de líquidos: insuficiencia ventricular izquierda en el paciente susceptible, dehiscencia de la herida y fuga anastomótica. [[K1 s. 388]]</p>
    <p><b>Tromboembolia:</b> el estado procoagulante aumenta el riesgo de TVP y de tromboembolia pulmonar. <b>Inmunidad:</b> el cortisol estimula la división de los linfocitos T citotóxicos CD8⁺, que a su vez suprimen la de los linfocitos T cooperadores CD4⁺; el organismo queda expuesto a los patógenos. El cortisol suprime además la inflamación al reducir la permeabilidad capilar, la síntesis de prostaglandinas (por inhibición de la fosfolipasa), la liberación de citocinas y la migración de leucocitos. [[K1 s. 388]]</p>
  </div>
  <div class="note plain" style="margin-top:14px"><b>Nota del Atlas.</b> El control estricto de la glucemia ya no se recomienda: en el estudio NICE-SUGAR (2009), un objetivo de 4,5–6,0 mmol/L aumentó la mortalidad del paciente crítico. Las guías actuales fijan un objetivo de unos 7,8–10 mmol/L.</div>
</section>

<section class="wrap blk ders-sec" id="d79-azalt">
  <h2>Importancia clínica: ¿cómo reduce el anestesiólogo la respuesta al estrés?</h2>
  <p class="intro">Como la respuesta se inicia por la aferencia nerviosa y las citocinas, el método que interrumpe una de estas ramas o el eje hipotálamo–hipófisis–suprarrenal la reduce. [[K1 s. 388–389]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>¿Qué método interrumpe qué rama?</h3></div>
    <div data-viz="f79_azalt"></div>
    <p class="viz-cap" aria-live="polite"><b>Bloqueo neuroaxial.</b> Si se realiza antes de la operación, interrumpe la rama nerviosa aferente; la rama de las citocinas queda abierta. Seleccione otro método. [[K1 s. 389]]</p>
    <p class="viz-foot">Esquemático; el indicador de respuesta es cualitativo, el libro no compara los métodos con cifras.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>La <b>anestesia epidural y espinal</b> es el método más estudiado y con más éxito. La epidural lumbar es más eficaz que la torácica, porque la epidural torácica no bloquea de forma fiable los nervios autónomos lumbares. El bloqueo neuroaxial reduce además el dolor posoperatorio, el íleo y el riesgo de tromboembolia (sobre todo en la cirugía de las extremidades inferiores). [[K1 s. 389]]</p>
    <p>Los <b>opioides sistémicos</b> suprimen el eje hipotálamo–hipófisis–suprarrenal; el fentanilo a dosis altas elimina la respuesta a la cirugía abdominal y pélvica, pero aumenta la necesidad de ventilación posoperatoria. El <b>etomidato</b> inhibe la 11-β-hidroxilasa de la corteza suprarrenal: la dosis de inducción reduce durante un máximo de 8 h la síntesis de aldosterona y cortisol (capítulo 81). El efecto de los demás anestésicos generales es mínimo. [[K1 s. 389]]</p>
    <p><b>Mantener la normotermia</b> con calentamiento intraoperatorio reduce la magnitud de la respuesta. El cirujano también contribuye: con las técnicas <b>laparoscópicas</b> y otras mínimamente invasivas se liberan menos citocinas que con las técnicas abiertas equivalentes. [[K1 s. 389]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d79-p1">
  <h2>En Part I</h2>
  <p class="intro">Temas de las preguntas MTF: las dos vías que inician la respuesta, las hormonas de las ramas simpática e hipofisaria, las causas de la hiperglucemia, las dos fases del metabolismo proteico (12–14 h) y el balance nitrogenado negativo, el efecto de la GH y del cortisol sobre la proteína, las consecuencias perjudiciales (0,5 kg/día, hipopotasemia, efectos inmunitarios del cortisol), el bloqueo neuroaxial, los opioides, el etomidato, el calentamiento y la laparoscopia. Las preguntas siguientes se han escrito para este atlas.</p>
  <div class="viz"><div data-viz="mtf" data-q="fiz79-1"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="fiz79-2"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="fiz79-3"></div></div>
</section>

<section class="wrap blk ders-sec" id="d79-p2">
  <h2>En Part II (SOE 1)</h2>
  <div class="card soe-soru"><span class="tag basic">Pregunta inicial · ejemplo</span><p style="margin-top:10px;font-size:18px"><b>«En un paciente que va a someterse a una colectomía abierta, explique la respuesta al estrés quirúrgico. ¿Cómo se inicia, qué daño causa y cómo la reduce usted como anestesiólogo?»</b></p><p class="small muted" style="margin-top:6px">Pregunta escrita para este atlas, similar a la apertura de un SOE 1. Tiempo de preparación: 10 min.</p></div>
  <h3 style="margin:18px 0 10px">Esquema de respuesta</h3>
  <ol class="iskelet">
    <li><b>Definición.</b> Respuesta neuroendocrina compleja al estrés fisiológico; su magnitud es proporcional al factor estresante; activa también los sistemas inmunitario y hematológico. [[K1 s. 387]]</li>
    <li><b>Inicio.</b> Aferencias autónomas y sensitivas + inflamación local (la IL-6, los interferones y el TNF pasan a la circulación) → hipotálamo. [[K1 s. 387]]</li>
    <li><b>Endocrino.</b> Simpático: adrenalina, paso de noradrenalina a la circulación, renina–angiotensina II–aldosterona, glucagón ↑, insulina ↓. Hipófisis: ACTH–cortisol, GH, ADH; las demás hormonas hipofisarias no cambian. [[K1 s. 387]]</li>
    <li><b>Metabolismo.</b> Hiperglucemia proporcional a la gravedad; se suprime el anabolismo proteico, pasadas 12–14 h degradación muscular y balance nitrogenado negativo; lipólisis y cetogénesis. [[K1 s. 387–388]]</li>
    <li><b>Daños.</b> Isquemia miocárdica, hiperglucemia (herida, infección, mortalidad), pérdida muscular de hasta 0,5 kg al día, hipopotasemia, sobrecarga de líquidos, tromboembolia, inmunosupresión. [[K1 s. 388]]</li>
    <li><b>Reducción.</b> Bloqueo neuroaxial previo a la operación (lumbar > torácico; no actúa sobre las citocinas), opioide a dosis altas (necesidad de ventilación), etomidato (11-β-hidroxilasa, hasta 8 h), normotermia, laparoscopia. [[K1 s. 389]]</li>
  </ol>
  <div class="cols" style="margin-top:16px">
    <div class="note"><b>Dibuje.</b> La guía recomienda empezar la respuesta con un diagrama [[S6 s. 11]]. A la izquierda, la zona lesionada; de ella, dos flechas hacia el hipotálamo: «nervio aferente» y «citocinas». Del hipotálamo, dos ramas: simpática (médula suprarrenal, riñón–renina–aldosterona, páncreas glucagón ↑ insulina ↓) e hipofisaria (ACTH–cortisol, GH, ADH). Debajo, los cuadros de hidratos de carbono, proteína y grasa; marque un corte en la flecha aferente («bloqueo neuroaxial») y otro en la del cortisol («etomidato»). [[K1 s. 387–389]]</div>
    <div class="note plain"><b>Posibles preguntas adicionales.</b> ¿Por qué se produce hiperglucemia? ¿Por qué la degradación proteica empieza a las 12–14 h y cuál es el papel de la GH? ¿Cómo explica la respuesta al estrés la hipopotasemia? ¿Por qué la epidural torácica es menos eficaz? ¿Cómo afecta el etomidato a la respuesta al estrés? ¿Cómo suprime el cortisol la inmunidad? [[K1 s. 387–389]]</div>
  </div>
</section>

<section class="wrap blk ders-sec" id="d79-ozet">
  <h2>Resumen</h2>
  <ul class="ozet">
    <li>La respuesta al estrés es una respuesta neuroendocrina proporcional al factor estresante; antes aseguraba la supervivencia y hoy empeora los resultados quirúrgicos. [[K1 s. 387]]</li>
    <li>El hipotálamo se activa por los impulsos nerviosos aferentes de la zona lesionada y por las citocinas que pasan a la circulación (IL-6, interferones, TNF). [[K1 s. 387]]</li>
    <li>La rama simpática aumenta la adrenalina, la noradrenalina, la renina–aldosterona y el glucagón y reduce la insulina; la hipófisis libera ACTH (cortisol), GH y ADH. [[K1 s. 387]]</li>
    <li>La hiperglucemia y la degradación muscular son proporcionales a la gravedad del trauma; la degradación muscular empieza pasadas 12–14 h y produce un balance nitrogenado negativo. [[K1 s. 387–388]]</li>
    <li>Daños: isquemia miocárdica, hiperglucemia, pérdida muscular de hasta 0,5 kg al día, hipopotasemia, sobrecarga de líquidos, tromboembolia e inmunosupresión. [[K1 s. 388]]</li>
    <li>El método más eficaz es el bloqueo neuroaxial previo a la operación (lumbar > torácico); no actúa sobre las citocinas. Los opioides a dosis altas, el etomidato, la normotermia y la laparoscopia también reducen la respuesta. [[K1 s. 389]]</li>
  </ul>
  <div data-viz="tamam" data-bolum="79"></div>
  <nav class="ders-gec" aria-label="Entre capítulos">
    <a href="#/dersler/fizyoloji/78">← Capítulo 78 · Ayuno</a>
    <a href="#/dersler/fizyoloji/80">Siguiente: capítulo 80 · Hipotálamo e hipófisis →</a>
  </nav>
</section>`,
};
