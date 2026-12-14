/* Farmakoloji · Bölüm 18 · Ders 18b: Antidepresanlar (K3 s. 284–289, Türkçe çalışma çevirisi). */
VERI.sorular = VERI.sorular || {};
VERI.sorular['far18b-1'] = {
  no: 1, kok: 'Antidepresivos tricíclicos (ATC) y sobredosis', kagit: 'Paper A · Farmacología', kaynak: '[[K3 s. 285–286]]',
  onermeler: [
    { t: 'Los antidepresivos tricíclicos bloquean de forma competitiva la recaptación neuronal de noradrenalina y serotonina (recaptación 1).', d: true, n: 'Verdadero. Aumentan la concentración de neurotransmisores en la sinapsis; el efecto antidepresivo puede tardar hasta 2 semanas. [[K3 s. 285]]' },
    { t: 'El efecto antidepresivo se manifiesta plenamente el mismo día en que aumenta la concentración sináptica de neurotransmisores.', d: false, n: 'Falso. El efecto antidepresivo puede tardar hasta 2 semanas en aparecer. [[K3 s. 285]]' },
    { t: 'En la sobredosis de ATC, si la duración del QRS supera 0,16 segundos, son más probables las arritmias ventriculares.', d: true, n: 'Verdadero. Las convulsiones se asocian a un QRS superior a 0,1 s y las arritmias ventriculares, a un QRS superior a 0,16 s. [[K3 s. 285–286]]' },
    { t: 'En la sobredosis de ATC, para corregir la hipotensión suele bastar con aumentar el volumen intravascular.', d: true, n: 'Verdadero. Si es posible, deben evitarse los inotrópicos, porque pueden desencadenar arritmias. [[K3 s. 286]]' },
    { t: 'Para revertir los signos anticolinérgicos de la sobredosis de ATC debe administrarse de forma rutinaria un anticolinesterásico.', d: false, n: 'Falso. No se recomienda el anticolinesterásico porque puede desencadenar convulsiones, bradicardia e insuficiencia cardíaca. [[K3 s. 286]]' },
  ],
};
VERI.sorular['far18b-2'] = {
  no: 2, kok: 'ISRS y síndrome serotoninérgico', kagit: 'Paper A · Farmacología', kaynak: '[[K3 s. 286]]',
  onermeler: [
    { t: 'Los ISRS tienen una eficacia antidepresiva mayor que la de los antidepresivos estándar.', d: false, n: 'Falso. No son más eficaces que los antidepresivos estándar, pero tienen menos efectos sedantes y anticolinérgicos. [[K3 s. 286]]' },
    { t: 'Los ISRS pueden alterar la función plaquetaria al inhibir la recaptación de 5-HT en las plaquetas.', d: true, n: 'Verdadero. Esto puede cobrar importancia en presencia de otros antiagregantes. [[K3 s. 286]]' },
    { t: 'El síndrome serotoninérgico se caracteriza por bradicardia e hipotermia profunda.', d: false, n: 'Falso. Se caracteriza por hiperreflexia, agitación, clonus e hipertermia. [[K3 s. 286]]' },
    { t: 'Entre los opioides fenilpiperidínicos, la petidina en particular puede desencadenar el síndrome serotoninérgico.', d: true, n: 'Verdadero. La petidina inhibe débilmente la recaptación de serotonina. [[K3 s. 286]]' },
    { t: 'La fluoxetina es una mezcla 50:50 de dos isómeros igualmente activos.', d: true, n: 'Verdadero. Es un antidepresivo eficaz que causa una sedación mínima. [[K3 s. 286]]' },
  ],
};
VERI.sorular['far18b-3'] = {
  no: 3, kok: 'IMAO, mianserina y carbonato de litio', kagit: 'Paper A · Farmacología', kaynak: '[[K3 s. 287–288]]',
  onermeler: [
    { t: 'La isoenzima MAO-B desamina de preferencia la serotonina (5-HT) y las catecolaminas.', d: false, n: 'Falso. La MAO-A desamina de preferencia la 5-HT y las catecolaminas; la MAO-B desamina de preferencia la tiramina y la feniletilamina. [[K3 s. 287]]' },
    { t: 'El antibiótico linezolid es también un IMAO, por lo que conlleva advertencias y contraindicaciones similares.', d: true, n: 'Verdadero. El linezolid, utilizado para tratar infecciones por SARM y ERV, es un IMAO. [[K3 s. 287]]' },
    { t: 'La mianserina ejerce su efecto antidepresivo bloqueando los adrenorreceptores α₂ presinápticos.', d: true, n: 'Verdadero. Aumenta la concentración sináptica del neurotransmisor al reducir la retroalimentación negativa; no bloquea la recaptación. [[K3 s. 288]]' },
    { t: 'El carbonato de litio acorta de forma notable la duración del bloqueo neuromuscular.', d: false, n: 'Falso. El litio prolonga el bloqueo neuromuscular y, al bloquear la liberación de NA y dopamina desde el tronco encefálico, puede reducir las necesidades de anestésico. [[K3 s. 288]]' },
    { t: 'El litio potencia el efecto de la hormona antidiurética y aumenta la concentración de la orina.', d: false, n: 'Falso. En muchos pacientes se desarrollan poliuria y polidipsia por antagonismo de la hormona antidiurética. [[K3 s. 288]]' },
  ],
};

const A18B_NAV = [
  ['tca', 'ATC'], ['dozasimi', 'Sobredosis de ATC'], ['ssri', 'ISRS'],
  ['maoi', 'IMAO y anestesia'], ['atipik', 'Mianserina y litio'], ['p1', 'Part I'], ['p2', 'Part II'], ['ozet', 'Resumen'],
];

SAYFALAR['dersler/farmakoloji/18b'] = {
  grup: 'dersler', eyebrow: 'Farmacología · Parte 4 · Capítulo 18 · Lección 18b', baslik: 'Antidepresivos',
  lede: 'En el tratamiento de la depresión se usan tricíclicos (ATC), ISRS, IMAO y fármacos atípicos; estos fármacos son importantes en anestesia por sus potentes interacciones medicamentosas y la toxicidad de la sobredosis. [[K3 s. 284–288]]',
  html: `
<nav class="wrap ders-nav" aria-label="En esta lección">${A18B_NAV.map(([id, ad], i) => `<button type="button" data-scroll="a18b-${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="a18b-tca">
  <h2>Antidepresivos tricíclicos (ATC)</h2>
  <p class="intro">La introducción a la inhibición central del capítulo 18 se encuentra en la lección <a href="#/dersler/farmakoloji/18a">18a · Hipnóticos</a>. Esta lección comienza con los ATC, como la amitriptilina, la nortriptilina, la imipramina y la dosulepina. [[K3 s. 284–285]]</p>
  <div class="viz"><div class="viz-head"><h3>¿Dónde actúan los antidepresivos en la sinapsis?</h3></div><div data-viz="a18b_sinaps"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">En el corte esquemático, la morfología y el número de partículas se representan de forma cualitativa. El símbolo angular del fármaco señala la diana bloqueada. [[K3 s. 285–288]]</p></div>
  <ul class="ozet">
    <li><b>Estructura y uso.</b> Los primeros fármacos tenían una estructura tricíclica. Muchos de segunda generación tienen un número distinto de anillos. Se utilizan en la enfermedad depresiva, la enuresis nocturna y como adyuvantes en el dolor crónico. [[K3 s. 285]]</li>
    <li><b>Mecanismo.</b> Bloquean de forma competitiva la recaptación neuronal de NA y 5-HT (recaptación 1), pero el efecto antidepresivo puede tardar hasta 2 semanas. Producen sedación inespecífica por bloqueo muscarínico, histaminérgico y de los adrenorreceptores α. [[K3 s. 285]]</li>
    <li><b>Efectos por sistemas.</b> En el SNC, sedación y, de forma ocasional, convulsiones en la epilepsia; efectos anticolinérgicos: sequedad de boca, estreñimiento, retención urinaria y visión borrosa; en el aparato cardiovascular, hipotensión postural, sobre todo en ancianos. [[K3 s. 285]]</li>
    <li><b>Cinética.</b> Por su elevada liposolubilidad se absorben bien en el intestino, se unen en gran medida a las proteínas plasmáticas y tienen un volumen de distribución elevado. El metabolismo hepático varía entre pacientes y con frecuencia genera metabolitos activos (ejemplo del libro: la imipramina se transforma en desipramina y nortriptilina). [[K3 s. 285]]</li>
  </ul>
  <div class="tbl-wrap" style="margin-top:16px"><table class="tbl">
    <thead><tr><th>Fármaco</th><th>Efecto anticolinérgico</th><th>Sedación</th><th>Hipotensión postural</th></tr></thead>
    <tbody>
      <tr><td><b>Amitriptilina (ATC)</b></td><td>++++</td><td>++++</td><td>++</td></tr>
      <tr><td><b>Imipramina (ATC)</b></td><td>++</td><td>++</td><td>+++</td></tr>
      <tr><td><b>Nortriptilina (ATC)</b></td><td>++</td><td>++</td><td>+</td></tr>
      <tr><td><b>Desipramina (ATC)</b></td><td>+</td><td>+</td><td>+</td></tr>
      <tr><td><b>Fluoxetina (ISRS)</b></td><td>+</td><td>Ninguna</td><td>+</td></tr>
    </tbody>
  </table></div>
  <div class="note plain"><b>Nota del Atlas.</b> El libro indica que la imipramina se transforma en desipramina y nortriptilina; la desipramina es el metabolito activo de la imipramina y la nortriptilina, el de la amitriptilina.</div>
</section>

<section class="wrap blk ders-sec" id="a18b-dozasimi">
  <h2>Sobredosis de tricíclicos y su manejo</h2>
  <p class="intro">La sobredosis de ATC, no infrecuente en pacientes deprimidos, cursa con una mezcla de signos cardiovasculares, centrales y anticolinérgicos. [[K3 s. 285]]</p>
  <div class="viz"><div class="viz-head"><h3>¿Entre qué puntos se mide la duración del QRS?</h3></div><div data-viz="a18b_qrs"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">El área coloreada va del inicio al final del QRS. El eje temporal está a escala; la forma de la onda es esquemática. [[K3 s. 285–286]]</p></div>
  <div class="cols" style="margin-top:16px">
    <div class="card"><span class="tag clin">Signos cardiovasculares y centrales</span><ul class="ozet" style="margin-top:8px">
      <li>La taquicardia sinusal es frecuente; se observan prolongación del QT dependiente de la dosis, ensanchamiento del QRS y bloqueo de rama derecha. [[K3 s. 285–286]]</li>
      <li>Con un QRS &gt;0,16 s son más probables las arritmias ventriculares. La presión arterial puede estar elevada o baja; una sobredosis grave puede acabar en hipotensión refractaria y actividad eléctrica sin pulso. [[K3 s. 285–286]]</li>
      <li>Aparecen excitación, convulsiones (asociadas a un QRS &gt;0,1 s) y después depresión; son características la midriasis y la hipertermia. [[K3 s. 286]]</li>
    </ul></div>
    <div class="card"><span class="tag basic">Principios del tratamiento</span><ul class="ozet" style="margin-top:8px">
      <li>Se realiza lavado gástrico seguido de carbón activado, cuidados de soporte y tratamiento específico. [[K3 s. 286]]</li>
      <li>Según el libro, las convulsiones pueden tratarse con BZD o fenitoína, y las arritmias ventriculares con fenitoína o lidocaína. [[K3 s. 286]]</li>
      <li>Si es posible, se evitan los inotrópicos, porque pueden desencadenar arritmias; para corregir la hipotensión suele bastar con aumentar el volumen intravascular. [[K3 s. 286]]</li>
      <li>Los efectos anticolinérgicos pueden revertirse con anticolinesterásicos, pero no se recomienda su uso porque pueden desencadenar convulsiones, bradicardia e insuficiencia cardíaca. [[K3 s. 286]]</li>
    </ul></div>
  </div>
  <div class="note plain"><b>Nota del Atlas.</b> El libro cita la fenitoína para tratar las convulsiones y las arritmias ventriculares en la sobredosis de ATC; por el riesgo de aumentar el bloqueo de los canales de sodio, en el enfoque actual se evita la fenitoína y, ante un QRS ancho y arritmia ventricular, el bicarbonato de sodio es el tratamiento básico.</div>
</section>

<section class="wrap blk ders-sec" id="a18b-ssri">
  <h2>ISRS y síndrome serotoninérgico</h2>
  <p class="intro">Los inhibidores selectivos de la recaptación de serotonina (fluoxetina, paroxetina, sertralina; el libro también incluye la venlafaxina en este apartado) inhiben de forma selectiva la recaptación neuronal de 5-HT. [[K3 s. 286]]</p>
  <ul><li>Los signos del síndrome serotoninérgico son hiperreflexia, agitación, clonus e hipertermia. [[K3 s. 286]]</li></ul>
  <div class="viz"><div class="viz-head"><h3>Cuando se bloquean a la vez la recaptación y la degradación de la serotonina</h3></div><div data-viz="a18b_serotonin"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">En el corte esquemático, las partículas grandes representan la serotonina y las pequeñas, los productos de la desaminación. [[K3 s. 286–287]]</p></div>
  <ul class="ozet">
    <li><b>Perfil clínico.</b> No son más eficaces que los antidepresivos estándar, pero son menos sedantes, menos anticolinérgicos y parecen menos cardiotóxicos en la sobredosis. Producen efectos adversos digestivos (náuseas, estreñimiento) y hay cierta evidencia de que alteran la función plaquetaria al inhibir la recaptación plaquetaria de 5-HT (puede ser relevante con otros antiagregantes). [[K3 s. 286]]</li>
    <li><b>Síndrome serotoninérgico.</b> Este cuadro, potencialmente mortal, se caracteriza por hiperreflexia, agitación, clonus e hipertermia. La causa más frecuente es la combinación de IMAO e ISRS; los opioides fenilpiperidínicos (en especial la petidina) son inhibidores débiles de la recaptación de 5-HT y pueden desencadenar el síndrome. [[K3 s. 286]]</li>
    <li><b>Fluoxetina.</b> Produce una sedación mínima y es una mezcla 50:50 de dos isómeros igualmente activos. Se absorbe bien y se metaboliza en el hígado por enzimas CYP450 y por enzimas no saturables que evitan una elevación incontrolada; como puede acumularse, el libro indica reducir la dosis en la insuficiencia renal. [[K3 s. 286]] Sus efectos adversos son náuseas, vómitos, cefalea, insomnio, disminución de la libido y manía o hipomanía hasta en el 1% de los casos. [[K3 s. 286]]</li>
    <li><b>Venlafaxina.</b> Tiene muy poco efecto sobre los receptores muscarínicos, histaminérgicos o α-adrenérgicos, y parece bloquear la recaptación tanto de NA como de 5-HT (y, en menor medida, de dopamina). [[K3 s. 286]]</li>
  </ul>
  <div class="note plain"><b>Nota del Atlas.</b> El libro sitúa la venlafaxina en el grupo de los ISRS; como bloquea la recaptación tanto de serotonina como de noradrenalina, se clasifica como IRSN.</div>
</section>

<section class="wrap blk ders-sec" id="a18b-maoi">
  <h2>Inhibidores de la monoaminooxidasa y anestesia general</h2>
  <p class="intro">Los IMAO se usan por vía oral en la depresión resistente, el trastorno obsesivo compulsivo, los síndromes de dolor crónico y la migraña; no son de primera línea por el riesgo de efectos adversos graves y de hepatotoxicidad. [[K3 s. 287]]</p>
  <ul><li>En la cirugía urgente no debe administrarse petidina a un paciente que toma IMAO. También se ha descrito interacción con fentanilo. [[K3 s. 287–288]]</li></ul>
  <div class="viz"><div class="viz-head"><h3>Elección de vasopresor en cirugía urgente en un paciente que toma IMAO</h3></div><div data-viz="a18b_maoi"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Ambas ramas corresponden a la situación en que se necesita soporte cardiovascular. [[K3 s. 288]]</p></div>
  <div class="cols" style="margin-top:16px">
    <div class="card"><span class="tag clin">IMAO no selectivos irreversibles y RIMA</span><ul class="ozet" style="margin-top:8px">
      <li>La MAO-A desamina de preferencia la 5-HT y las catecolaminas, y la MAO-B, la tiramina y la feniletilamina. [[K3 s. 287]]</li>
      <li>1.ª generación (MAO-A y -B, irreversibles): hidrazinas (fenelzina, isocarboxazida; hepatotoxicidad) y la tranilcipromina, no hidrazínica y de efecto estimulante (potencialmente la más peligrosa). [[K3 s. 287]]</li>
      <li>Efectos: sedación, visión borrosa, hipotensión ortostática, inhibición de enzimas hepáticas; crisis hipertensiva con alimentos ricos en tiramina (queso, arenque en salmuera, hígado de pollo, Bovril, chocolate) y con simpaticomiméticos indirectos. Con petidina, irritabilidad cerebral, hiperpirexia e inestabilidad cardiovascular; también se ha descrito interacción con fentanilo. [[K3 s. 287]]</li>
      <li>RIMA (moclobemida): inhibe de forma selectiva y reversible solo la MAO-A. Potencia menos el efecto de la tiramina y por lo general no exige la misma restricción dietética; aun así, dada la sensibilidad de algunos pacientes a la tiramina, se aconseja evitar la tiramina y los simpaticomiméticos indirectos. La absorción oral es completa. El metabolismo de primer paso limita la biodisponibilidad al 60–80%. La metaboliza el CYP450. El 2% de las personas blancas y hasta el 15% de las de origen asiático son metabolizadores lentos. Los metabolitos se eliminan por la orina. [[K3 s. 287]]</li>
      <li>El antibiótico linezolid (SARM, ERV) es también un IMAO y conlleva las mismas advertencias. [[K3 s. 287]]</li>
    </ul></div>
    <div class="card"><span class="tag basic">Anestesia general y cambio de fármaco</span><ul class="ozet" style="margin-top:8px">
      <li>En cirugía urgente no deben administrarse petidina ni aminas simpaticomiméticas de acción indirecta (p. ej., efedrina); al depender en gran medida de la MAO, pueden provocar hipertensión excesiva y arritmias. [[K3 s. 288]]</li>
      <li>Si se necesita soporte cardiovascular, deben usarse agentes de acción directa (que también se metabolizan por la COMT), pero con extrema precaución por el riesgo de hipertensión excesiva. [[K3 s. 288]]</li>
      <li>En cirugía electiva, suspender el IMAO 14–21 días antes puede provocar una recaída depresiva devastadora; los fármacos nuevos pueden reducir la posibilidad de interacción. [[K3 s. 288]]</li>
      <li>Antes de pasar a otro antidepresivo, deben transcurrir 2 semanas desde la retirada del IMAO; entre el final de un ATC y el inicio de un IMAO también deben transcurrir 2 semanas. [[K3 s. 288]]</li>
    </ul></div>
  </div>
</section>

<section class="wrap blk ders-sec" id="a18b-atipik">
  <h2>Fármacos atípicos: mianserina y carbonato de litio</h2>
  <p class="intro">La mianserina, un tetracíclico, actúa por bloqueo presináptico α₂, mientras que el carbonato de litio, de índice terapéutico estrecho, reduce la liberación de neurotransmisores y conlleva riesgos perioperatorios. [[K3 s. 288]]</p>
  <ul><li>El <b>nivel plasmático terapéutico</b> es de 0,5–1,5 mmol/L. [[K3 s. 288]]</li><li><b>Por encima de este intervalo</b> pueden aparecer vómitos, dolor abdominal, ataxia, convulsiones, arritmias y muerte. [[K3 s. 288]]</li></ul>
  <div class="viz"><div class="viz-head"><h3>¿Cómo modifica el litio la liberación de neurotransmisores?</h3></div><div data-viz="a18b_lityum"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">En la comparación esquemática, el número de partículas indica el sentido del cambio en la liberación. [[K3 s. 288]]</p></div>
  <div class="cols" style="margin-top:16px">
    <div class="card"><span class="tag basic">Mianserina</span><ul class="ozet" style="margin-top:8px">
      <li>Compuesto tetracíclico que se usa sobre todo en la enfermedad depresiva en la que se desea sedación. [[K3 s. 288]]</li>
      <li>No bloquea la recaptación neuronal; bloquea los adrenorreceptores α₂ presinápticos, reduce la retroalimentación negativa y aumenta la concentración sináptica del neurotransmisor. [[K3 s. 288]]</li>
      <li>Como el bloqueo muscarínico y el α periférico son muy bajos, el efecto antimuscarínico y la hipotensión postural son escasos. [[K3 s. 288]]</li>
      <li>Sus efectos adversos importantes son la agranulocitosis y la anemia aplásica, más frecuentes en ancianos. [[K3 s. 288]]</li>
    </ul></div>
    <div class="card"><span class="tag clin">Carbonato de litio</span><ul class="ozet" style="margin-top:8px">
      <li>Se usa en la depresión bipolar, la manía y los trastornos afectivos recurrentes; el nivel plasmático debe mantenerse en 0,5–1,5 mmol/L. En las células excitables imita al Na⁺ y reduce la liberación de neurotransmisores. [[K3 s. 288]]</li>
      <li>Puede aumentar el tono muscular y, en la epilepsia, bajar el umbral convulsivo; puede causar poliuria y polidipsia por antagonismo de la ADH y elevar el Na⁺, el Mg²⁺ y el Ca²⁺ séricos. [[K3 s. 288]]</li>
      <li>Prolonga el bloqueo neuromuscular y, al bloquear la liberación de NA y dopamina desde el tronco encefálico, puede reducir las necesidades de anestésico; puede causar aumento del tamaño de la glándula tiroides, hipotiroidismo, aumento de peso y temblor. [[K3 s. 288]]</li>
      <li>Por encima del nivel terapéutico aparecen vómitos, dolor abdominal, ataxia, convulsiones, arritmias y muerte. [[K3 s. 288]]</li>
    </ul></div>
  </div>
</section>

<section class="wrap blk ders-sec" id="a18b-p1">
  <h2>Part I · Verdadero/Falso múltiple</h2><p>Evalúe cada afirmación de forma independiente y después compare su razonamiento con la explicación.</p>
  <div class="viz"><div data-viz="mtf" data-q="far18b-1"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="far18b-2"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="far18b-3"></div></div>
</section>
<section class="wrap blk ders-sec" id="a18b-p2">
  <h2>Part II · SOE 2</h2>
  <div class="card soe-soru"><span class="tag basic">Pregunta inicial</span><p><b>Un paciente que toma un IMAO no selectivo acude para una apendicectomía urgente. Explique el mecanismo de acción de este fármaco, las interacciones medicamentosas críticas desde el punto de vista anestésico y la diferencia de enfoque entre un caso urgente y uno electivo.</b></p></div>
  <h3>Esquema de respuesta</h3><ol class="iskelet">
    <li>Los IMAO inhiben la MAO presináptica y reducen la desaminación de los neurotransmisores aminérgicos (MAO-A: 5-HT, catecolaminas; MAO-B: tiramina, feniletilamina). [[K3 s. 287]]</li>
    <li>No se administra petidina: por su inhibición débil de la recaptación de 5-HT puede producirse un síndrome serotoninérgico o bien irritabilidad cerebral, hiperpirexia e inestabilidad cardiovascular (también se ha descrito interacción con fentanilo). [[K3 s. 286–288]]</li>
    <li>Los simpaticomiméticos indirectos, como la efedrina, están contraindicados porque dependen de la MAO (hipertensión excesiva, arritmia); para el soporte cardiovascular se usan con mucha precaución agentes de acción directa, que también se degradan por la COMT. [[K3 s. 288]]</li>
    <li>En cirugía urgente no se puede esperar a que transcurra el periodo de lavado del IMAO; en el electivo, como suspender el fármaco 14–21 días antes de la cirugía puede causar una recaída depresiva devastadora, se valora el equilibrio de riesgos. [[K3 s. 288]]</li>
    <li>Hay que recordar que el linezolid también tiene propiedades de IMAO y que en los cambios entre un IMAO y otro antidepresivo o un ATC se requiere una espera de 2 semanas. [[K3 s. 287–288]]</li>
  </ol>
  <div class="cols"><div class="note"><b>Dibuje.</b> Dibuje en la sinapsis monoaminérgica los sitios de acción de los ATC (recaptación 1), los ISRS (recaptación de 5-HT), los IMAO (degradación presináptica) y la mianserina (α₂ presináptico), y a su lado las vías de degradación de los simpaticomiméticos indirectos frente a los directos. [[K3 s. 285–288]]</div>
  <div class="note plain"><b>Posibles preguntas adicionales.</b> En la sobredosis de ATC, ¿qué predicen los umbrales de QRS de 0,1 s y 0,16 s? ¿Cuáles son los dos efectos principales del litio sobre la anestesia? [[K3 s. 285–286]] [[K3 s. 288]]</div></div>
</section>
<section class="wrap blk ders-sec" id="a18b-ozet">
  <h2>Resumen</h2><ul class="ozet">
    <li>Además del bloqueo de la recaptación 1 de NA/5-HT, los ATC bloquean los receptores muscarínicos, histaminérgicos y α; en la sobredosis, un QRS &gt;0,1 s se asocia a convulsiones y un QRS &gt;0,16 s, a arritmia ventricular. [[K3 s. 285–286]]</li>
    <li>Los ISRS son menos sedantes y anticolinérgicos, pero pueden alterar la función plaquetaria y causar síndrome serotoninérgico con IMAO o petidina. [[K3 s. 286]]</li>
    <li>En el paciente que toma IMAO están contraindicados la petidina y los simpaticomiméticos indirectos; los agentes de acción directa se usan con precaución. [[K3 s. 288]]</li>
    <li>La mianserina actúa por bloqueo presináptico α₂, tiene poco efecto antimuscarínico, pero conlleva riesgo de agranulocitosis/anemia aplásica en ancianos. [[K3 s. 288]]</li>
    <li>El litio (0,5–1,5 mmol/L) prolonga el bloqueo neuromuscular, puede reducir las necesidades de anestésico y causa poliuria por antagonismo de la ADH. [[K3 s. 288]]</li>
  </ul>
  <div data-viz="tamam" data-modul="farmakoloji" data-bolum="18b"></div>
  <nav class="ders-gec" aria-label="Entre lecciones"><a href="#/dersler/farmakoloji/18a">← 18a · Hipnóticos y ansiolíticos</a><a href="#/dersler/farmakoloji/18c">Siguiente: 18c · Anticonvulsivantes →</a></nav>
</section>`,
};
