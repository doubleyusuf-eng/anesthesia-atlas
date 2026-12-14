VERI.sorular = VERI.sorular || {};
VERI.sorular['far11b-1'] = {
  no: 1, kok: 'Lidocaína, prilocaína y EMLA', kagit: 'Paper A · Farmacología', kaynak: '[[K3 s. 177–179]]',
  onermeler: [
    { t: 'La insuficiencia cardiaca aumenta el aclaramiento de lidocaína.', d: false, n: 'El aclaramiento disminuye en la insuficiencia cardiaca o hepática. [[K3 s. 177]]' },
    { t: 'EMLA contiene una mezcla oleosa de anestésicos locales a temperatura ambiente.', d: true, n: 'Al mezclarse, las dos bases cristalinas se funden a una temperatura más baja. [[K3 s. 177]]' },
    { t: 'El metabolismo de la prilocaína se limita al hígado.', d: false, n: 'El riñón y el pulmón también metabolizan la prilocaína. [[K3 s. 179]]' },
    { t: 'El uso de fenitoína junto con EMLA aumenta el riesgo de metahemoglobinemia.', d: true, n: 'La fenitoína y las sulfonamidas se encuentran entre los fármacos que aumentan este riesgo. [[K3 s. 178]]' },
    { t: 'La dosis máxima de prilocaína con felipresina es de 6 mg/kg.', d: false, n: 'La dosis máxima de prilocaína es de 6 mg/kg si se administra sola y de 8 mg/kg con felipresina. [[K3 s. 179]]' },
  ],
};
VERI.sorular['far11b-2'] = {
  no: 2, kok: 'Bupivacaína, levobupivacaína y ropivacaína', kagit: 'Paper A · Farmacología', kaynak: '[[K3 s. 178–179]]',
  onermeler: [
    { t: 'La bupivacaína contiene los enantiómeros R y S.', d: true, n: 'La bupivacaína es una mezcla racémica. [[K3 s. 178]]' },
    { t: 'La dosis única máxima recomendada de levobupivacaína es de 400 mg.', d: false, n: 'El límite de dosis única es de 150 mg y el de 24 h, de 400 mg. [[K3 s. 178]]' },
    { t: 'La liposolubilidad de la ropivacaína es menor que la de la bupivacaína.', d: true, n: 'Esta diferencia puede reducir el paso inicial a las fibras mielínicas grandes. [[K3 s. 179]]' },
    { t: 'El enantiómero R de la ropivacaína es más potente que el enantiómero S.', d: false, n: 'La forma R tiene menor potencia y mayor toxicidad. [[K3 s. 179]]' },
    { t: 'En la infusión continua de ropivacaína, los grados de bloqueo de las fibras Aβ y C se aproximan.', d: true, n: 'Mientras dura la infusión, también se bloquean las fibras grandes que al principio están relativamente preservadas. [[K3 s. 179]]' },
  ],
};
VERI.sorular['far11b-3'] = {
  no: 3, kok: 'Anestésicos locales de tipo éster', kagit: 'Paper A · Farmacología', kaynak: '[[K3 s. 180]]',
  onermeler: [
    { t: 'La cocaína se absorbe bien por las mucosas.', d: true, n: 'La cocaína se absorbe bien por la mucosa y se une a proteínas en torno al 95%. [[K3 s. 180]]' },
    { t: 'La cocaína inhibe la captación 1 y la MAO.', d: true, n: 'Estos dos efectos se acompañan de estimulación del sistema nervioso central. [[K3 s. 180]]' },
    { t: 'La crema de tetracaína produce vasoconstricción en la piel donde se aplica.', d: false, n: 'La tetracaína produce cierta vasodilatación y eritema. [[K3 s. 180]]' },
    { t: 'La recuperación con cloroprocaína es más corta que con bupivacaína.', d: true, n: 'La recuperación rápida puede ser una ventaja en la cirugía ambulatoria. [[K3 s. 180]]' },
    { t: 'El colirio de tetracaína puede producir ardor en la primera aplicación.', d: true, n: 'Puede notarse una sensación de ardor en la primera instilación. [[K3 s. 180]]' },
  ],
};

const A11B_NAV = [
  ['amid', 'Lidocaína y prilocaína'], ['deri', 'EMLA y tetracaína'],
  ['epidural', 'Agentes epidurales'], ['ester', 'Cocaína y cloroprocaína'],
  ['p1', 'Part I'], ['p2', 'Part II'], ['ozet', 'Resumen'],
];

SAYFALAR['dersler/farmakoloji/11b'] = {
  grup: 'dersler', eyebrow: 'Farmacología · Parte 2 · Capítulo 11 · Lección 11b', baslik: 'Anestésicos locales individuales',
  lede: 'La lidocaína se usa también en las taquiarritmias ventriculares, mientras que la prilocaína se emplea sobre todo cuando se necesita un gran volumen de anestésico local. [[K3 s. 177–179]]',
  html: `
<nav class="wrap ders-nav" aria-label="En esta lección">${A11B_NAV.map(([id, ad], i) => `<button type="button" data-scroll="a11b-${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="a11b-amid">
  <h2>Lidocaína y prilocaína</h2>
  <p class="intro">Estas dos amidas tienen usos similares, pero sus metabolitos conllevan riesgos distintos. [[K3 s. 177–179]]</p>
  <div class="viz"><div class="viz-head"><h3>¿Qué órganos metabolizan el fármaco?</h3></div><div data-viz="a11b_metabolizma"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Vías metabólicas esquemáticas/cualitativas. [[K3 s. 177–179]]</p></div>
  <div class="cols a11b-kartlar">
    <div class="card"><h3>Lidocaína</h3><ul>
      <li><b>Corazón.</b> Por su acción antiarrítmica de clase Ib, se usa para controlar las taquiarritmias ventriculares. [[K3 s. 177]]</li>
      <li><b>Preparados de clorhidrato.</b> La solución incolora al 0,5–2% se prepara sin adrenalina o con adrenalina (1 en 80000–200000). [[K3 s. 177]]</li>
      <li><b>Formas tópicas.</b> Existen gel al 2%, pomada al 5%, espray de 10 mg por dosis y solución al 4% para la mucosa. [[K3 s. 177]]</li>
      <li><b>Cinética.</b> La unión a la α1-glucoproteína ácida es del 70%. [[K3 s. 177]] El aclaramiento disminuye en la insuficiencia hepática o cardiaca. [[K3 s. 177]]</li>
      <li><b>Transformación hepática.</b> La desalquilación extensa produce monoetilglicina-xilidida y acetaldehído. [[K3 s. 177]] El libro refiere la hidrólisis del primer producto y, por hidroxilación del segundo, la formación de 4-hidroxi-2,6-xilidina, el principal metabolito en orina. [[K3 s. 177]]</li>
    </ul><aside class="note"><b>Nota del Atlas.</b> El libro deriva la 4-hidroxi-2,6-xilidina del acetaldehído; en realidad, este metabolito no procede del acetaldehído, sino de productos del lado de la xilidida. Se elimina por la orina principalmente como su conjugado (4-hidroxi-2,6-dimetilanilina).</aside></div>
    <div class="card"><h3>Prilocaína</h3><ul>
      <li><b>Solución.</b> Se presenta al 0,5–2,0% y se usa sobre todo cuando se necesita un gran volumen. [[K3 s. 179]]</li>
      <li><b>Dental.</b> La solución al 3% contiene 0,03 U/ml de felipresina. [[K3 s. 179]] La dosis máxima de prilocaína es de 6 mg/kg si se administra sola y de 8 mg/kg con felipresina. [[K3 s. 179]]</li>
      <li><b>Espinal.</b> Con la dosis habitual de 40–60 mg (2–3 ml) de solución hiperbárica al 2%, la función motora se recupera más rápido que con la bupivacaína espinal. [[K3 s. 179]]</li>
      <li><b>Metahemoglobinemia.</b> En el recién nacido, el déficit eritrocitario de metahemoglobina reductasa aumenta el riesgo. [[K3 s. 179]] En el tratamiento puede ser necesario un agente reductor, como el ácido ascórbico o el azul de metileno. [[K3 s. 179]]</li>
    </ul></div>
  </div>
</section>

<section class="wrap blk ders-sec" id="a11b-deri">
  <h2>Anestesia tópica de la piel</h2>
  <p class="intro">La crema de tetracaína se aplica de forma similar a EMLA y anestesia la piel más rápidamente. [[K3 s. 180]]</p>
  <div class="viz"><div class="viz-head"><h3>¿Cuánto hay que esperar antes de la canulación?</h3></div><div data-viz="a11b_bekleme"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">El corte de piel intacta es esquemático. El dial muestra los tiempos de espera de los preparados en la misma escala. [[K3 s. 177]] [[K3 s. 180]]</p></div>
  <p>La <b>mezcla eutéctica</b> presenta un único conjunto de propiedades físicas. [[K3 s. 177]] En EMLA, la mezcla de las bases cristalinas de lidocaína al 2,5% y prilocaína al 2,5% reduce el punto de fusión. [[K3 s. 177]] Mientras que por separado los componentes son sólidos cristalinos, la mezcla es un aceite a temperatura ambiente y se encuentra en una emulsión blanca de aceite en agua al 5%. [[K3 s. 177]]</p>
  <div class="cols a11b-kartlar"><div class="card"><h3>EMLA</h3><ul>
    <li><b>Presentación.</b> Tubos de 5 g o 30 g; se usa antes de la canulación vascular o de la toma de injertos cutáneos. [[K3 s. 177]]</li>
    <li><b>Metahemoglobinemia.</b> El metabolito o-toluidina de la prilocaína puede desencadenar esta reacción también con la crema. [[K3 s. 178–179]] Se evita la crema en la metahemoglobinemia congénita o idiopática y en lactantes menores de 12 meses que reciben fármacos que forman metahemoglobina. [[K3 s. 178]]</li>
    <li><b>Interacción.</b> Las sulfonamidas y la fenitoína aumentan el riesgo de metahemoglobinemia. [[K3 s. 178]] Con los antiarrítmicos de clase I (tocainida, mexiletina) se requiere precaución, pues la toxicidad puede ser aditiva e incluso sinérgica. [[K3 s. 178]]</li>
    <li><b>Mucosa.</b> El libro indica evitar su aplicación en la mucosa por la rápida absorción sistémica. [[K3 s. 178]]</li>
  </ul><aside class="note"><b>Nota del Atlas.</b> El libro señala una restricción general para la mucosa. La anestesia tópica de la mucosa genital en adultos y en adolescentes de 12 años o más, aplicada o supervisada por un profesional sanitario, es una excepción a esta regla.</aside></div>
  <div class="card"><h3>Tetracaína</h3><ul>
    <li><b>Piel.</b> Este éster tópico, al producir cierta vasodilatación y eritema, puede facilitar la canulación venosa. [[K3 s. 180]]</li>
    <li><b>Ojo.</b> Los colirios al 0,5% y al 1% pueden usarse antes de un bloqueo con anestésico local o como único anestésico en la cirugía del cristalino. [[K3 s. 180]] La primera gota puede causar ardor. [[K3 s. 180]]</li>
  </ul></div></div>
</section>

<section class="wrap blk ders-sec" id="a11b-epidural">
  <h2>Bupivacaína, levobupivacaína y ropivacaína</h2>
  <p class="intro">A pesar de la preocupación por la toxicidad cardiaca y de la existencia de dos agentes más nuevos, la bupivacaína sigue siendo el agente básico de la infusión epidural en el parto y en el postoperatorio. [[K3 s. 178]]</p>
  <div class="viz"><div class="viz-head"><h3>¿Qué fibras se bloquean mientras continúa la infusión de ropivacaína?</h3></div><div data-viz="a11b_lif"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Comparación esquemática/cualitativa de las fibras. [[K3 s. 179]]</p></div>
  <p>A dosis equivalentes, el bloqueo motor de la ropivacaína comienza más tarde, es más leve y dura menos que el de la bupivacaína. [[K3 s. 179]] La diferenciación entre el bloqueo sensitivo y el motor, junto con un aclaramiento mayor, puede hacer que la ropivacaína resulte teóricamente más adecuada para la infusión epidural. [[K3 s. 179]]</p>
  <aside class="note"><b>Nota del Atlas.</b> El libro denomina Aβ a las fibras motoras mielínicas grandes; las fibras motoras pertenecen al grupo Aα, mientras que las fibras Aβ conducen el tacto y la presión.</aside>
  <div class="tbl-wrap"><table class="tbl a11b-tablo"><thead><tr><th>Agente</th><th>Preparado y dosis</th></tr></thead><tbody>
    <tr><th scope="row">Bupivacaína</th><td>Soluciones al 0,25% y al 0,5%, sin adrenalina o con adrenalina 1:200000. [[K3 s. 178]] Para el bloqueo subaracnoideo, la solución al 0,5% contiene 80 mg/ml de glucosa (densidad relativa 1,026). [[K3 s. 178]] La dosis máxima referida es de 2 mg/kg. [[K3 s. 178]]</td></tr>
    <tr><th scope="row">Levobupivacaína</th><td>Las soluciones de 2,5, 5 y 7,5 mg/ml tienen usos similares a los de la bupivacaína. [[K3 s. 178]] El límite superior recomendado es de 150 mg en dosis única y de 400 mg en 24 h. [[K3 s. 178]]</td></tr>
    <tr><th scope="row">Ropivacaína</th><td>Soluciones de 2, 7,5 y 10 mg/ml, en volúmenes de 10 y 100 ml. [[K3 s. 179]] No se añade vasoconstrictor al preparado porque no modifica la duración del efecto ni la absorción desde los tejidos. [[K3 s. 179]]</td></tr>
  </tbody></table></div>
  <ul class="a11b-liste">
    <li><b>Bupivacaína.</b> Su inicio de acción es moderadamente rápido o lento, claramente más tardío que el de la lidocaína. [[K3 s. 178]] Es la amida con mayor unión a proteínas. [[K3 s. 178]] En el hígado, la desalquilación produce ácido pipecólico y pipecolilxilidina. [[K3 s. 178]]</li>
    <li><b>Levobupivacaína.</b> Es el enantiómero S de la bupivacaína racémica (S + R) y su única ventaja es un menor potencial de toxicidad. [[K3 s. 178]] Los datos en animales y los estudios limitados en voluntarios sugieren que, para la depresión miocárdica por bloqueo de los canales de K⁺ cardiacos, puede requerirse una dosis mayor que con la bupivacaína. [[K3 s. 178–179]] La estimulación del sistema nervioso central o las convulsiones pueden aparecer con dosis más bajas de bupivacaína. [[K3 s. 179]]</li>
    <li><b>Ropivacaína.</b> Esta amida se presenta en forma S pura y su perfil de toxicidad es más favorable que el de la bupivacaína. [[K3 s. 179]] La forma R es menos potente y más tóxica. [[K3 s. 179]] El grupo del nitrógeno de la piperidina es propilo en la ropivacaína, butilo en la bupivacaína y metilo en la mepivacaína. [[K3 s. 179]] En el hígado, la hidroxilación aromática forma principalmente 3-hidroxi-ropivacaína y, además, 4-hidroxi-ropivacaína. [[K3 s. 179]] Ambos metabolitos conservan cierta actividad anestésica local. [[K3 s. 179]]</li>
  </ul>
</section>

<section class="wrap blk ders-sec" id="a11b-ester">
  <h2>Cocaína y cloroprocaína</h2>
  <p class="intro">La cocaína proporciona anestesia tópica y vasoconstricción local, mientras que la cloroprocaína, de acción ultracorta, se ha utilizado en la anestesia neuroaxial. [[K3 s. 180]]</p>
  <ul class="a11b-liste">
    <li>La estimulación del sistema nervioso central, junto con el bloqueo de la captación 1 y de la MAO, aumenta la posibilidad de hipertensión y arritmia. La cocaína también desencadena hipertermia. [[K3 s. 180]]</li>
    <li>A dosis altas pueden aparecer confusión, alucinaciones, convulsiones, arritmias y rotura cardiaca. [[K3 s. 180]]</li>
  </ul>
  <div class="viz"><div class="viz-head"><h3>¿Cómo modifica la cocaína tópica la luz del vaso?</h3></div><div data-viz="a11b_kokain"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Corte esquemático/cualitativo del vaso. [[K3 s. 180]]</p></div>
  <div class="cols a11b-kartlar"><div class="card"><h3>Cocaína</h3><ul>
    <li><b>Origen.</b> Es un éster obtenido de las hojas de <i>Erythroxylon coca</i>, propia de Bolivia y Perú. [[K3 s. 180]]</li>
    <li><b>Uso nasal.</b> La solución de Moffatt (2 ml de cocaína al 8%, 2 ml de bicarbonato sódico al 1%, 1 ml de adrenalina 1:1000) se prefiere menos por la posibilidad de efectos adversos. [[K3 s. 180]]</li>
    <li><b>Presentación y dosis.</b> También se prepara como pasta al 1–4%. [[K3 s. 180]] La dosis máxima recomendada por el libro es de 1,5 mg/kg o 100 mg. [[K3 s. 180]]</li>
    <li><b>Cinética.</b> Se absorbe bien por la mucosa y se une a proteínas en torno al 95%. [[K3 s. 180]] A diferencia de otros ésteres, se hidroliza de forma importante en el hígado y sus productos inactivos se eliminan por la orina. [[K3 s. 180]]</li>
  </ul></div>
  <div class="card"><h3>Cloroprocaína</h3><ul>
    <li><b>Historia del preparado.</b> Este éster entró en uso en 1952. [[K3 s. 180]] Se abandonó cuando se notificó daño neurológico en mujeres que recibieron dosis epidurales altas tras la adición de bisulfito sódico. [[K3 s. 180]]</li>
    <li><b>Cirugía corta.</b> Los preparados actuales no contienen conservantes. [[K3 s. 180]] Las dosis de 30–60 mg de la solución al 1% o al 2% parecen útiles en procedimientos de menos de 60 min. [[K3 s. 180]] La recuperación más rápida que con la bupivacaína puede ser una ventaja en la práctica ambulatoria. [[K3 s. 180]]</li>
  </ul></div></div>
</section>
<section class="wrap blk ders-sec" id="a11b-p1">
  <h2>Part I · MTF</h2><p>Marque cada afirmación por separado como verdadera o falsa.</p>
  <div class="viz"><div data-viz="mtf" data-q="far11b-1"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="far11b-2"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="far11b-3"></div></div>
</section>
<section class="wrap blk ders-sec" id="a11b-p2">
  <h2>Part II · SOE 2 (Farmacología)</h2>
  <div class="card soe-soru"><span class="tag basic">Pregunta inicial</span><p>Compare la bupivacaína, la levobupivacaína y la ropivacaína en cuanto a la infusión epidural. ¿Cómo influyen en esta comparación la elección del enantiómero y la continuación de la infusión?</p></div>
  <h3>Esquema de respuesta</h3><ol class="iskelet">
    <li>A pesar de la preocupación por la toxicidad cardiaca, la bupivacaína racémica es el principal fármaco para la infusión epidural durante el parto y en el postoperatorio. [[K3 s. 178]]</li>
    <li>Con la levobupivacaína, el enantiómero S, puede requerirse una dosis mayor para la depresión miocárdica o la estimulación central. [[K3 s. 178–179]]</li>
    <li>La ropivacaína se presenta en forma S pura; la forma R tiene menor potencia y mayor toxicidad. [[K3 s. 179]]</li>
    <li>La baja liposolubilidad de la ropivacaína puede limitar al principio el paso a las fibras motoras grandes. [[K3 s. 179]] En la infusión continua, los grados de bloqueo de las fibras Aβ y C se vuelven similares. [[K3 s. 179]]</li>
    <li>La diferenciación sensitivo-motora inicial y el aclaramiento elevado ofrecen una ventaja teórica en la infusión epidural. [[K3 s. 179]]</li>
  </ol>
  <div class="cols"><div class="note"><b>Dibuje.</b> Separe la bupivacaína en sus ramas R y S y señale la levobupivacaína. [[K3 s. 178]] Junto a ella coloque la ropivacaína S pura y muestre el bloqueo de las fibras Aβ y C al inicio y durante la infusión continua. [[K3 s. 179]]</div>
  <div class="note plain"><b>Posibles preguntas adicionales</b><ul><li>¿Cuáles son el límite de dosis única y el límite de dosis en 24 h de la levobupivacaína? [[K3 s. 178]]</li><li>¿Por qué no se añade vasoconstrictor a la ropivacaína? [[K3 s. 179]]</li><li>¿Qué metabolito de la prilocaína supone un riesgo especial para el recién nacido? [[K3 s. 179]]</li></ul></div></div>
</section>
<section class="wrap blk ders-sec" id="a11b-ozet">
  <h2>Resumen</h2><ul class="ozet">
    <li>La insuficiencia cardiaca o hepática reduce el aclaramiento de lidocaína. [[K3 s. 177]]</li>
    <li>El metabolito o-toluidina de la prilocaína puede causar metahemoglobinemia también durante el uso de EMLA. [[K3 s. 178–179]]</li>
    <li>En la piel intacta, EMLA debe permanecer al menos 60 min; la tetracaína proporciona buena anestesia a los 30 min. [[K3 s. 177]] [[K3 s. 180]]</li>
    <li>La bupivacaína es racémica; la levobupivacaína y la ropivacaína tienen forma S pura. [[K3 s. 178–179]]</li>
    <li>La cocaína puede desencadenar hipertensión y arritmia. [[K3 s. 180]] La cloroprocaína, por la rapidez de la recuperación, puede ser útil en la cirugía ambulatoria. [[K3 s. 180]]</li>
  </ul>
  <div data-viz="tamam" data-modul="farmakoloji" data-bolum="11b"></div>
  <nav class="ders-gec" aria-label="Entre lecciones"><a href="#/dersler/farmakoloji/11a">← 11a · Fisiología, acción y toxicidad de los anestésicos locales</a><a href="#/dersler/farmakoloji/12a">Siguiente: 12a · Unión neuromuscular y monitorización del bloqueo →</a></nav>
</section>`,
};
