/* Farmakoloji · Bölüm 24 · Ders 24c: Doğrudan oral antikoagülanlar ve etkilerinin geri döndürülmesi (K3 s. 380–385, Türkçe çalışma çevirisi). */
VERI.sorular = VERI.sorular || {};
VERI.sorular['far24c-1'] = {
  no: 1, kok: 'Dabigatrán e inhibidores directos del factor Xa', kagit: 'Paper A · Farmacología', kaynak: '[[K3 s. 380–382]]',
  onermeler: [
    { t: 'El dabigatrán etexilato es un profármaco. Menos del 10% del dabigatrán activo sufre glucuronidación hepática. Se elimina principalmente por vía renal, por lo que está contraindicado con una TFGe < 30.', d: true, n: 'Verdadero. En la profilaxis del TEV se usan 220 mg 1×/día y en la FA 150 mg 2×/día; los IBP pueden reducir la absorción hasta un 25% y las molestias gastrointestinales aparecen hasta en un 35%. [[K3 s. 380–381]]' },
    { t: 'Como el rivaroxabán se elimina principalmente por vía renal en forma inalterada, su metabolismo hepático por CYP3A4 carece de importancia clínica.', d: false, n: 'Falso. La biodisponibilidad oral del rivaroxabán es del 80–100%, pero un 70% se metaboliza en el hígado por CYP3A4 y CYP2J2; debe evitarse su uso con ketoconazol. [[K3 s. 381]]' },
    { t: 'El apixabán tiene una biodisponibilidad oral del 50%, se metaboliza por CYP3A4 y presenta tasas de TEV equivalentes a las de las HBPM, con menos hemorragias.', d: true, n: 'Verdadero. En la profilaxis del TEV se usan 2,5 mg 2×/día y en la FA 5 mg 2×/día; depende más de la eliminación biliar. [[K3 s. 382]]' },
    { t: 'Como el edoxabán no interactúa con los alimentos, tampoco presenta interacción alguna con moduladores de la P-gp como el ketoconazol y la rifampicina.', d: false, n: 'Falso. Aunque no interactúa con los alimentos, los inhibidores de la P-gp (ketoconazol, eritromicina, verapamilo, ciclosporina) aumentan claramente sus niveles y la rifampicina, inductora de la P-gp, los reduce claramente. [[K3 s. 382]]' },
    { t: 'El libro recomienda evitar el verapamilo en las 2 h previas al dabigatrán y reducir la dosis de amiodarona.', d: true, n: 'Verdadero. El libro recomienda además evitar ketoconazol, rifampicina, fenitoína y carbamazepina. [[K3 s. 381]]' },
  ],
};
VERI.sorular['far24c-2'] = {
  no: 2, kok: 'Monitorización de los ACOD y antídotos', kagit: 'Paper A · Farmacología', kaynak: '[[K3 s. 382–384]]',
  onermeler: [
    { t: 'Con cualquiera de los nuevos anticoagulantes orales, la medición estándar del INR permite confirmar que es seguro realizar un bloqueo neuroaxial.', d: false, n: 'Falso. El INR permite evaluar el efecto de la warfarina, pero no existe una prueba rutinaria fiable para los ACOD; como el tiempo de suspensión varía según el fármaco, la dosis/indicación y la función renal, deben seguirse las guías internacionales actuales. [[K3 s. 383–384]]' },
    { t: 'El idarucizumab es un fragmento de anticuerpo monoclonal humanizado que se une de forma irreversible al dabigatrán; actúa en 30 min y su efecto suele durar 24 h.', d: true, n: 'Verdadero. El libro indica una dosis de 2,5 g IV (repetible una vez) y que debe usarse en las 6 h siguientes a la exposición a la luz. [[K3 s. 383]]' },
    { t: 'El andexanet alfa se une a los inhibidores del factor Xa (rivaroxabán, apixabán, edoxabán); revierte por completo el efecto del fondaparinux y solo parcialmente el de las HBPM.', d: true, n: 'Verdadero. Es una forma recombinante del factor Xa humano con la sustitución serina→alanina y sin el dominio Gla. Como su t½ es de 1 h, se administra un bolo seguido de una perfusión de 120 min, y se han observado eventos protrombóticos como TVP/ictus/IM. [[K3 s. 383]]' },
    { t: 'El idarucizumab y el andexanet alfa pueden conservarse meses a temperatura ambiente, y en la insuficiencia renal disminuye la exposición al idarucizumab.', d: false, n: 'Falso. Ambos deben conservarse en nevera; además, como el idarucizumab se elimina por vía renal, en la insuficiencia renal aumentan tanto la exposición al idarucizumab como los niveles de dabigatrán. [[K3 s. 383]]' },
    { t: 'El ciraparantag es un candidato catiónico a «antídoto universal», aún en fase de investigación, que ha demostrado unirse a la HNF, las HBPM, los inhibidores directos de la trombina y los inhibidores directos del factor Xa.', d: true, n: 'Verdadero. Todavía se desconocen muchos datos sobre su cinética, su farmacodinamia y su eficacia en humanos. [[K3 s. 383]]' },
  ],
};
VERI.sorular['far24c-3'] = {
  no: 3, kok: 'Fármacos fibrinolíticos', kagit: 'Paper A · Farmacología', kaynak: '[[K3 s. 384]]',
  onermeler: [
    { t: 'La alteplasa (rt-PA) solo se activa al unirse a la fibrina, por lo que produce menos fibrinólisis sistémica que la estreptocinasa.', d: true, n: 'Verdadero. Es una glucoproteína que, al unirse a la fibrina, induce la conversión del plasminógeno en plasmina. [[K3 s. 384]]' },
    { t: 'Como la estreptocinasa no es antigénica, puede volver a administrarse con seguridad en los 3 meses siguientes a una administración previa.', d: false, n: 'Falso. La estreptocinasa es muy antigénica; como se esperan títulos altos de anticuerpos, entre 5 días y 12 meses después de una exposición previa debe buscarse un fármaco alternativo. [[K3 s. 384]]' },
    { t: 'La uroquinasa no es antigénica; se usa para lisar coágulos en cortocircuitos arteriovenosos (shunts) y para tratar la hemorragia de la cámara anterior (hifema) con trombo resistente.', d: true, n: 'Verdadero. Hoy se obtiene de cultivos de células renales o en forma de prouroquinasa recombinante. [[K3 s. 384]]' },
    { t: 'La hemorragia interna activa, el ictus reciente y la hipertensión grave contraindican el uso de estreptocinasa.', d: true, n: 'Verdadero. Además, en el tratamiento del IM agudo puede desencadenar arritmias de reperfusión e hipotensión. [[K3 s. 384]]' },
    { t: 'La estreptocinasa se administra en perfusión tras una dosis de carga IV; la dosis de carga basta para neutralizar los anticuerpos debidos a una infección estreptocócica previa.', d: true, n: 'Verdadero. El complejo estreptocinasa–anticuerpo se aclara con rapidez; el complejo estreptocinasa–plasminógeno se degrada mientras actúa en fragmentos pequeños. [[K3 s. 384]]' },
  ],
};

const A24C_NAV = [
  ['dabigatran', 'Dabigatrán'], ['xa', 'Inh. de FXa'],
  ['izlem', 'Control y bloqueo neuroaxial'], ['antidot', 'Antídotos'], ['fibrinolitik', 'Fibrinolíticos'],
  ['p1', 'Part I'], ['p2', 'Part II'], ['ozet', 'Resumen'],
];

SAYFALAR['dersler/farmakoloji/24c'] = {
  grup: 'dersler', eyebrow: 'Farmacología · Parte 4 · Capítulo 24 · Lección 24c', baslik: 'Anticoagulantes orales directos y reversión de sus efectos',
  lede: 'Tras las heparinas y la warfarina (<a href="#/dersler/farmakoloji/24b">24b</a>), se tratan los inhibidores directos de la trombina y del FXa, las pruebas de laboratorio y la planificación del bloqueo neuroaxial, los antídotos de los ACOD (idarucizumab, andexanet alfa, ciraparantag) y los fibrinolíticos. [[K3 s. 380–384]]',
  html: `
<nav class="wrap ders-nav" aria-label="En esta lección">${A24C_NAV.map(([id, ad], i) => `<button type="button" data-scroll="a24c-${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="a24c-dabigatran">
  <h2>Inhibidor directo de la trombina: dabigatrán</h2>
  <p class="intro">El dabigatrán, uno de los primeros ACOD autorizados, es un inhibidor directo y competitivo de la trombina; al bloquear un tramo crítico de la vía común final, es un anticoagulante muy eficaz. [[K3 s. 380]]</p>
  <ul class="ozet">
    <li><b>Uso, cinética y efectos adversos.</b> En la profilaxis del TEV en artroplastia se usan <b>220 mg</b> una vez al día y en la FA <b>150 mg</b> dos veces al día. El profármaco <b>dabigatrán etexilato</b> se convierte con rapidez en dabigatrán activo por las esterasas plasmáticas y hepáticas; como menos del 10% sufre glucuronidación hepática, su eliminación depende sobre todo de la función renal y la dosis se ajusta según la TFGe en pacientes de edad avanzada o con disfunción renal (el libro lo contraindica si la <code>TFGe &lt; 30 mL/min/1,732 m²</code>). Puede haber hemorragias (la intracraneal es menos frecuente que con la warfarina). Hasta el <b>35%</b> de los pacientes presenta molestias gastrointestinales, especialmente incómodas durante la recuperación tras la artroplastia. [[K3 s. 380–381]]</li>
    <li><b>Interacciones.</b> El libro recomienda evitar ketoconazol, rifampicina, fenitoína y carbamazepina, reducir la dosis de amiodarona y evitar el verapamilo en las 2 h previas al dabigatrán; los IBP pueden reducir la absorción hasta un <b>25%</b>. Por estos motivos y por su perfil de eficacia, no es el más utilizado entre los ACOD. [[K3 s. 381]]</li>
  </ul>
  <div class="viz"><div class="viz-head"><h3>¿Cómo se une el dabigatrán a la trombina?</h3></div><div data-viz="a24c_dabigatran"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Representación esquemática. Se muestran la activación del profármaco y el bolsillo de unión de la trombina. [[K3 s. 380–381]]</p></div>
</section>

<section class="wrap blk ders-sec" id="a24c-xa">
  <h2>Inhibidores directos del factor Xa: rivaroxabán, apixabán y edoxabán</h2>
  <p class="intro">Los tres fármacos que bloquean la vía común final de la cascada de la coagulación mediante la inhibición directa del factor Xa se diferencian por el metabolismo hepático, la eliminación biliar y las interacciones con la P-gp. [[K3 s. 381–382]]</p>
  <ul class="ozet">
    <li><b>Rivaroxabán.</b> Se usa en la profilaxis del TEV (<b>10 mg 1×/día</b>), en el tratamiento del TEV (<b>15 mg 2× durante 21 días</b> y después <b>20 mg 1×</b>) y en la FA (<b>20 mg 1×</b>). Su biodisponibilidad oral es del <b>80–100%</b>, la acción comienza a las 2–3 h y un 70% se degrada en el hígado (CYP3A4, CYP2J2) (cinética predecible, sin cambios con la edad, el peso o el sexo); el libro indica que con TFGe &gt; 30 no se requiere reducir la dosis. Debe evitarse con ketoconazol; hay que tener precaución con la eritromicina, la claritromicina (nivel ↑) y los inductores de CYP3A4 (nivel ↓); aun así, tiene menos interacciones que el dabigatrán. Su perfil hemorrágico es favorable frente a la warfarina, y las molestias gastrointestinales son frecuentes. [[K3 s. 381]]</li>
    <li><b>Apixabán y edoxabán.</b> El <b>apixabán</b> se usa a 2,5 mg 2×/día en la profilaxis del TEV y a 5 mg 2×/día en la FA; su biodisponibilidad oral es del <b>50%</b> y se metaboliza por el CYP3A4. Su eliminación depende poco de la vía renal y más de la biliar (su acción se inicia de forma predecible en pocas horas; el libro indica que con TFGe &gt; 30 no requiere ajuste de dosis; hay pocos datos de interacciones y los inductores de CYP3A4 pueden reducir el nivel). El <b>edoxabán</b> es una alternativa de dosis única diaria sin interacción con los alimentos, pero los inhibidores de la P-gp (ketoconazol, eritromicina, verapamilo, ciclosporina) aumentan claramente su nivel y la rifampicina, inductora de la P-gp, lo reduce claramente. En comparación con las HBPM, el dabigatrán presenta tasas equivalentes de TEV y de hemorragia, el rivaroxabán se asocia a menos episodios de TEV y más hemorragias, y el apixabán a menos hemorragias con una tasa equivalente de TEV; la elección depende de las prioridades individuales. [[K3 s. 382]]</li>
  </ul>
  <div class="viz"><div class="viz-head"><h3>¿Cómo modifica la glucoproteína P el nivel de edoxabán?</h3></div><div data-viz="a24c_xa"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Representación esquemática. Los cambios en el transporte y en el nivel plasmático son cualitativos. [[K3 s. 381–382]]</p></div>
  <div class="note plain"><b>Nota del Atlas.</b> El libro escribe la unidad como <code>1,732 m²</code>; la unidad correcta de la TFGe normalizada por superficie corporal es <code>mL/min/1,73 m²</code>. El umbral único de TFGe &gt; 30 no basta en todas las indicaciones; p. ej., en la FA se reduce la dosis de apixabán si se cumplen dos de los criterios: edad ≥80 años, peso ≤60 kg, creatinina ≥1,5 mg/dL.</div>
</section>

<section class="wrap blk ders-sec" id="a24c-izlem">
  <h2>Monitorización de los ACOD, sobredosis y anestesia neuroaxial</h2>
  <p class="intro">Las pruebas que miden el efecto de los ACOD son limitadas; a medida que aumenta el número de anticoagulantes orales, la planificación del bloqueo neuroaxial también se complica. [[K3 s. 382–383]]</p>
  <ul class="ozet">
    <li><b>Laboratorio y planificación neuroaxial.</b> La falta de valores diana validados y de estandarización limita el uso del ensayo cromogénico anti-Xa, del tiempo de trombina diluido y del tiempo de coagulación con ecarina. El libro indica que, ante la sospecha de sobredosis, las pruebas estándar dentro del rango normal pueden descartar una sobredosis importante, pero si están alteradas no permiten medir el grado de coagulopatía. Antes del bloqueo neuroaxial, el INR permite evaluar el efecto de la warfarina, pero no hay una prueba rutinaria fiable para los ACOD. Para determinar los tiempos de suspensión según las distintas semividas, que dependen de la función renal, y la indicación (profilaxis del TEV frente a tratamiento del TEV/FA), <b>deben consultarse las guías internacionales más actuales</b>. [[K3 s. 382–384]]</li>
  </ul>
  <div class="viz"><div class="viz-head"><h3>¿Qué información se consulta antes de un bloqueo neuroaxial?</h3></div><div data-viz="a24c_izlem"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">El esquema muestra las vías de evaluación descritas en el libro. [[K3 s. 382–384]]</p></div>
  <div class="note plain"><b>Nota del Atlas.</b> El libro afirma que las pruebas estándar normales pueden descartar una sobredosis importante; sin embargo, la sensibilidad de las pruebas rutinarias a los ACOD depende del fármaco y del reactivo, y en particular con el apixabán un TP y un TTPa normales no excluyen niveles terapéuticos o incluso superiores.</div>
</section>

<section class="wrap blk ders-sec" id="a24c-antidot">
  <h2>Reversión de los efectos de los ACOD: antídotos</h2>
  <p class="intro">Cuando se escribió el libro, ya se usaban o se evaluaban varios agentes capaces de revertir el efecto de los ACOD: un fragmento de anticuerpo específico, un factor Xa recombinante modificado y una molécula en fase de investigación. [[K3 s. 382–383]]</p>
  <ul class="ozet">
    <li><b>Idarucizumab.</b> Es un fragmento de anticuerpo monoclonal humanizado que se une de forma específica e irreversible al dabigatrán y a sus metabolitos; su acción comienza a los 30 min y en la mayoría de los casos dura 24 h. El libro indica que se administra a dosis de 2,5 g IV (repetible una vez). Se elimina por vía renal (en la insuficiencia renal aumenta la exposición a ambos fármacos); se conserva en nevera y el fármaco expuesto a la luz debe usarse <b>en un plazo de 6 h</b>. [[K3 s. 383]]</li>
    <li><b>Andexanet alfa y ciraparantag.</b> El <b>andexanet alfa</b> es factor Xa humano recombinante con la serina activa sustituida por alanina y sin dominio Gla, sin actividad enzimática; se une al rivaroxabán, al apixabán y al edoxabán con una afinidad similar a la del factor Xa nativo, y además revierte <b>por completo el efecto del fondaparinux</b> y <b>parcialmente el de las HBPM</b>. Los viales de 100/200 mg, que se conservan en nevera, se reconstituyen; como su t½ es de 1 h, se administra un bolo de 400 mg en 10 min seguido de una perfusión de 480 mg en 120 min (ambas dosis pueden multiplicarse por 2 según la cantidad y el momento de administración de la última dosis del inhibidor del factor Xa). En los estudios se observaron TVP (6%), ictus isquémico (5%), IM agudo (3%) y, en la misma lista, neumonía (5%) (no en voluntarios sanos). El <b>ciraparantag</b> es un candidato catiónico a «antídoto universal» que ha demostrado unirse a la HNF, las HBPM, los inhibidores directos de la trombina y los inhibidores directos del Xa, pero que aún está en fase de investigación clínica. [[K3 s. 383]]</li>
  </ul>
  <div class="viz"><div class="viz-head"><h3>¿Dónde retiene el antídoto al anticoagulante?</h3></div><div data-viz="a24c_antidot"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Representación esquemática. Las proporciones de tamaño entre las moléculas no están a escala. [[K3 s. 383]]</p></div>
  <div class="note plain"><b>Nota del Atlas.</b> El libro indica una dosis de idarucizumab de 2,5 g (repetible una vez); la dosis estándar recomendada es de 5 g en total, con dos viales de 2,5 g consecutivos. La neumonía, citada en el párrafo del andexanet alfa en la misma lista que otros eventos trombóticos, no es un evento tromboembólico, sino una reacción adversa distinta que se notifica con frecuencia. [[K3 s. 383]]</div>
</section>

<section class="wrap blk ders-sec" id="a24c-fibrinolitik">
  <h2>Fármacos fibrinolíticos: estreptocinasa, alteplasa y uroquinasa</h2>
  <p class="intro">Los fibrinolíticos convierten el plasminógeno en plasmina activa y así lisan los coágulos arteriales o venosos ya formados. [[K3 s. 384]]</p>
  <ul class="ozet">
    <li><b>Estreptocinasa, alteplasa y uroquinasa.</b> La <b>estreptocinasa</b>, una enzima de estreptococo β-hemolítico del grupo C, se administra por vía IV en el IM agudo, la oclusión arterial periférica, el TEP y la TVP con una dosis de carga (para neutralizar los anticuerpos de infecciones previas) seguida de una perfusión (el complejo con anticuerpos se aclara con rapidez y el complejo con plasminógeno se degrada en fragmentos pequeños); está contraindicada en la hemorragia interna activa, el ictus reciente y la HTA grave; puede causar arritmia de reperfusión/hipotensión y, como es muy antigénica, entre <b>5 días y 12 meses</b> después de una exposición previa debe buscarse una alternativa. La <b>alteplasa (rt-PA)</b> es una glucoproteína que solo se activa al unirse a la fibrina y produce menos fibrinólisis sistémica que la estreptocinasa. La <b>uroquinasa</b>, que antes se obtenía de la orina de varones y hoy se prepara a partir de cultivos de células renales o como prouroquinasa recombinante, no es antigénica y se usa para lisar coágulos en cortocircuitos AV (shunts) y tratar el hifema con trombo resistente. [[K3 s. 384]]</li>
  </ul>
  <div class="viz"><div class="viz-head"><h3>Formación de plasmina y disolución de la red de fibrina</h3></div><div data-viz="a24c_fibrinolitik"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Representación esquemática. Las interrupciones de las fibras de fibrina indican la lisis del coágulo. [[K3 s. 384]]</p></div>
</section>

<section class="wrap blk ders-sec" id="a24c-p1">
  <h2>Part I · Verdadero/Falso múltiple</h2><p>Evalúe cada enunciado de forma independiente y después compare su razonamiento con la explicación.</p>
  <div class="viz"><div data-viz="mtf" data-q="far24c-1"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="far24c-2"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="far24c-3"></div></div>
</section>
<section class="wrap blk ders-sec" id="a24c-p2">
  <h2>Part II · SOE 2</h2>
  <div class="card soe-soru"><span class="tag basic">Pregunta inicial</span><p><b>Una persona de edad avanzada en tratamiento con un ACOD (dabigatrán o apixabán) por fibrilación auricular necesita cirugía urgente o un bloqueo neuroaxial; además, se plantea el uso de estreptocinasa en urgencias. Explique las diferencias de eliminación entre el dabigatrán y el apixabán, la monitorización de los ACOD, la acción y los riesgos del idarucizumab y del andexanet alfa, y el límite para repetir la estreptocinasa.</b></p></div>
  <h3>Esquema de respuesta</h3><ol class="iskelet">
    <li>El dabigatrán se elimina sobre todo por vía renal, con menos del 10% de glucuronidación (contraindicado con TFGe &lt; 30; los IBP pueden reducir la absorción hasta un 25%); el apixabán tiene una biodisponibilidad del 50%, se metaboliza por el CYP3A4 y depende más de la eliminación biliar (el que interactúa claramente con inhibidores/inductores de la P-gp es el edoxabán). [[K3 s. 380–382]]</li>
    <li>Antes del bloqueo neuroaxial no existe una prueba rutinaria fiable como la de la warfarina (el ensayo cromogénico anti-Xa, el TT diluido y el tiempo de coagulación con ecarina no están estandarizados; Nota del Atlas: un TP y un TTPa normales no descartan la presencia de apixabán); el tiempo de suspensión se planifica según las guías actuales en función de la indicación y de la función renal. [[K3 s. 382–384]]</li>
    <li>El idarucizumab es un fragmento de anticuerpo monoclonal que se une de forma irreversible al dabigatrán (acción en 30 min, duración de 24 h; 2,5 g IV, repetible una vez; nevera, 6 h tras la exposición a la luz). [[K3 s. 383]]</li>
    <li>El andexanet alfa es un rFXa modificado; se une al rivaroxabán, al apixabán y al edoxabán, y revierte por completo el efecto del fondaparinux y parcialmente el de las HBPM (400 mg + perfusión de 480 mg, ambas dosis multiplicables por 2; riesgo protrombótico de TVP/ictus/IM). [[K3 s. 383]]</li>
    <li>La estreptocinasa es muy antigénica; entre 5 días y 12 meses después de una exposición previa se prefiere una alternativa (p. ej., alteplasa, selectiva de la fibrina, o uroquinasa, no antigénica). [[K3 s. 384]]</li>
  </ol>
  <div class="cols"><div class="note"><b>Dibuje.</b> En un único diagrama de flujo, sobre la vía común de la coagulación, muestre las siguientes dianas: el factor IIa (dabigatrán → idarucizumab), el factor Xa (rivaroxabán, apixabán, edoxabán → andexanet alfa) y la conversión plasminógeno→plasmina (estreptocinasa, alteplasa, uroquinasa). [[K3 s. 380–384]]</div>
  <div class="note plain"><b>Posibles preguntas adicionales.</b> ¿Por qué el andexanet alfa se administra en un bolo corto seguido de una perfusión continua? ¿Cómo se comparan el rivaroxabán, el apixabán y el dabigatrán con las HBPM en cuanto a TEV/hemorragia? [[K3 s. 382–383]]</div></div>
</section>
<section class="wrap blk ders-sec" id="a24c-ozet">
  <h2>Resumen</h2><ul class="ozet">
    <li>El dabigatrán es un inhibidor directo de la trombina (glucuronidación inferior al 10%, contraindicado con TFGe &lt; 30, molestias gastrointestinales ≤35%, los IBP pueden reducir la absorción ≤25%). [[K3 s. 380–381]]</li>
    <li>El rivaroxabán (80–100%, 70% CYP3A4), el apixabán (50%, CYP3A4/biliar) y el edoxabán (interacciones con la P-gp) ofrecen frente a las HBPM un equilibrio distinto entre TEV y hemorragia. [[K3 s. 381–382]]</li>
    <li>Para el bloqueo neuroaxial y la sobredosis no existe una prueba rutinaria estándar para los ACOD; se siguen las guías internacionales. [[K3 s. 382–384]]</li>
    <li>El idarucizumab se une al dabigatrán (30 min/24 h, uso en las 6 h tras la exposición a la luz). El andexanet alfa se une a los inhibidores directos del factor Xa, revierte por completo el efecto del fondaparinux y parcialmente el de las HBPM (riesgo protrombótico). [[K3 s. 383]]</li>
    <li>La estreptocinasa es antigénica (alternativa de 5 días a 12 meses); la alteplasa se activa al unirse a la fibrina y la uroquinasa no es antigénica (cortocircuito AV, hifema). [[K3 s. 384]]</li>
  </ul>
  <div data-viz="tamam" data-modul="farmakoloji" data-bolum="24c"></div>
  <nav class="ders-gec" aria-label="Entre lecciones"><a href="#/dersler/farmakoloji/24b">← 24b · Heparinas, protamina y warfarina</a><a href="#/dersler/farmakoloji/24d">Siguiente: 24d · Antifibrinolíticos →</a></nav>
</section>`,
};
