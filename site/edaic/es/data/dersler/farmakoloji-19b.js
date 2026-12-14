/* Farmakoloji · Bölüm 19 · Ders 19b: Antikolinerjikler, antihistaminikler ve diğer antiemetikler (K3 s. 300–305, Türkçe çalışma çevirisi). */
VERI.sorular = VERI.sorular || {};
VERI.sorular['far19b-1'] = {
  no: 1, kok: 'Anticolinérgicos y ciclizina', kagit: 'Paper A · Farmacología', kaynak: '[[K3 s. 300–302]]',
  onermeler: [
    { t: 'Al ser una amina terciaria, el glicopirrolato atraviesa con facilidad la barrera hematoencefálica.', d: false, n: 'Falso. El glicopirrolato es una amina cuaternaria con carga y, como no atraviesa la barrera hematoencefálica, carece de efectos centrales. [[K3 s. 300–301]]' },
    { t: 'La atropina y la escopolamina son mezclas racémicas y solo sus isómeros l son activos.', d: true, n: 'Verdadero. Solo la l-atropina y la l-escopolamina son farmacológicamente activas. [[K3 s. 300]]' },
    { t: 'La biodisponibilidad oral del glicopirrolato es inferior al 5% y el 80% se elimina sin cambios por la orina.', d: true, n: 'Verdadero. La absorción intestinal es despreciable y se metaboliza de forma mínima. [[K3 s. 301]]' },
    { t: 'La atropina aumenta el tono del esfínter esofágico inferior y reduce así el riesgo de reflujo.', d: false, n: 'Falso. La atropina disminuye el tono del esfínter esofágico inferior; la que lo aumenta es la ciclizina. [[K3 s. 301–302]]' },
    { t: 'Como el preparado parenteral de ciclizina se formula con ácido láctico a pH 3,2, la inyección puede ser dolorosa.', d: true, n: 'Verdadero. Tanto la inyección IM como la IV pueden ser especialmente dolorosas. [[K3 s. 302]]' },
  ],
};
VERI.sorular['far19b-2'] = {
  no: 2, kok: 'Ondansetrón y antagonistas de NK1', kagit: 'Paper A · Farmacología', kaynak: '[[K3 s. 302–303]]',
  onermeler: [
    { t: 'El ondansetrón antagoniza los receptores 5-HT₃ tanto a nivel periférico como central.', d: true, n: 'Verdadero. Bloquea la activación periférica originada en las células enterocromafines del tubo digestivo y la transmisión vagal y central mediada por los receptores 5-HT₃ hacia el centro del vómito. [[K3 s. 303]]' },
    { t: 'El ondansetrón es muy eficaz en los vómitos causados por la cinetosis y por los agonistas dopaminérgicos.', d: false, n: 'Falso. Es ineficaz en los vómitos causados por la cinetosis o por los agonistas dopaminérgicos. [[K3 s. 302]]' },
    { t: 'Como el ondansetrón se metaboliza de forma importante en el hígado, debe reducirse la dosis en la insuficiencia hepática.', d: true, n: 'Verdadero. Se transforma en metabolitos inactivos mediante hidroxilación y glucuronidación; su t½ es de 3 h. [[K3 s. 303]]' },
    { t: 'El fosaprepitant es el profármaco oral del aprepitant.', d: false, n: 'Falso. El aprepitant es un antagonista de NK1 de administración oral y el fosaprepitant es su profármaco intravenoso. [[K3 s. 303]]' },
    { t: 'El aprepitant y el fosaprepitant reducen el efecto antiemético del ondansetrón.', d: false, n: 'Falso. Parecen potenciar los efectos de otros antieméticos (ondansetrón y dexametasona). [[K3 s. 303]]' },
  ],
};
VERI.sorular['far19b-3'] = {
  no: 3, kok: 'Dexametasona, nabilona, lorazepam y acupuntura', kagit: 'Paper A · Farmacología', kaynak: '[[K3 s. 303–304]]',
  onermeler: [
    { t: 'La dexametasona es un fármaco de primera línea muy eficaz para el tratamiento urgente de los vómitos postoperatorios ya instaurados.', d: false, n: 'Falso. Administrada al inicio de la anestesia, la dexametasona es eficaz para prevenir las NVPO; no lo es en el vómito ya establecido. [[K3 s. 303–304]]' },
    { t: 'Se ha demostrado que las pautas de dexametasona a dosis bajas (3,3 mg) no son tan eficaces como las dosis más altas.', d: false, n: 'Falso. Las pautas a dosis bajas (3,3 mg) parecen tan eficaces como las dosis más altas. [[K3 s. 304]]' },
    { t: 'Una dosis baja única de dexametasona no se asocia a los efectos secundarios frecuentes del uso crónico de glucocorticoides.', d: true, n: 'Verdadero. Su mecanismo puede implicar antagonismo de las prostaglandinas, liberación de endorfinas o una menor liberación de 5-HT en el tubo digestivo. [[K3 s. 304]]' },
    { t: 'El lorazepam puede prevenir las náuseas anticipatorias debida a dosis repetidas durante la quimioterapia.', d: true, n: 'Verdadero. Además de sus propiedades amnésicas y sedantes, puede modificar las conexiones centrales con el centro del vómito. [[K3 s. 304]]' },
    { t: 'Para prevenir las NVPO, la acupuntura debe aplicarse en el paciente despierto, a unos 4 cm del pliegue distal de la muñeca.', d: true, n: 'Verdadero. Se aplica entre los tendones del flexor radial del carpo y del palmar largo, y no tiene efectos secundarios. [[K3 s. 304]]' },
  ],
};

const A19B_NAV = [
  ['antikolinerjik', 'Anticolinérgicos'], ['antihistaminik', 'Ciclizina'],
  ['5ht3', 'Ondansetrón'], ['nk1', 'Aprepitant'], ['diger', 'Otros y acupuntura'],
  ['p1', 'Part I'], ['p2', 'Part II'], ['ozet', 'Resumen'],
];

SAYFALAR['dersler/farmakoloji/19b'] = {
  grup: 'dersler', eyebrow: 'Farmacología · Parte 4 · Capítulo 19 · Lección 19b', baslik: 'Anticolinérgicos, antihistamínicos y otros antieméticos',
  lede: 'Tras la fisiología del vómito y los antagonistas de la dopamina (véase <a href="#/dersler/farmakoloji/19a">19a</a>), esta lección abarca los antimuscarínicos, la ciclizina (antagonista H₁), los antagonistas de 5-HT₃ y de NK1, la dexametasona, la nabilona, el lorazepam y la acupuntura. [[K3 s. 300–304]]',
  html: `
<nav class="wrap ders-nav" aria-label="En esta lección">${A19B_NAV.map(([id, ad], i) => `<button type="button" data-scroll="a19b-${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="a19b-antikolinerjik">
  <h2>Anticolinérgicos: escopolamina, atropina y glicopirrolato</h2>
  <p class="intro">Son antagonistas muscarínicos selectivos con muy poca actividad nicotínica a dosis normales; las aminas terciarias naturales (atropina, escopolamina) atraviesan la barrera hematoencefálica (BHE), mientras que el glicopirrolato, una amina cuaternaria con carga, no la atraviesa. [[K3 s. 300]]</p>
  <div class="viz"><div class="viz-head"><h3>¿Qué anticolinérgico atraviesa la barrera hematoencefálica?</h3></div><div data-viz="a19b_antikol"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Corte esquemático. Los grados de efecto se comparan en la Tabla 19.3 que figura a continuación. [[K3 s. 300–301]]</p></div>
  <div class="tbl-wrap" style="margin-top:16px"><table class="tbl">
    <thead><tr><th>Característica</th><th>Escopolamina</th><th>Atropina</th><th>Glicopirrolato</th></tr></thead>
    <tbody>
      <tr><td>Potencia antiemética</td><td>++</td><td>+</td><td>0</td></tr>
      <tr><td>Sedación / amnesia</td><td>+++</td><td>+</td><td>0</td></tr>
      <tr><td>Efecto antisialagogo</td><td>+++</td><td>+</td><td>++</td></tr>
      <tr><td>Midriasis</td><td>+++</td><td>+</td><td>0</td></tr>
      <tr><td>Paso placentario</td><td>++</td><td>++</td><td>0</td></tr>
      <tr><td>Broncodilatación</td><td>+</td><td>++</td><td>++</td></tr>
      <tr><td>Frecuencia cardíaca</td><td>+</td><td>+++</td><td>++</td></tr>
    </tbody>
  </table></div>
  <ul class="ozet" style="margin-top:14px">
    <li><b>Estructura e isomería.</b> La atropina y la escopolamina son ésteres del ácido trópico con tropina/escopina; son mezclas racémicas y solo la l-escopolamina y la l-atropina son activas. [[K3 s. 300]]</li>
    <li><b>Escopolamina.</b> Administrada como premedicación junto con un opioide por vía IM, reduce las NVPO; es sedante y amnésica. Puede provocar un síndrome anticolinérgico central con excitación, ataxia, alucinaciones, alteraciones del comportamiento y somnolencia. Su absorción es variable y su biodisponibilidad oral es del 10–50%; la administración transdérmica es eficaz en las NVPO y la cinetosis a pesar de las bajas concentraciones plasmáticas. Se metaboliza ampliamente por esterasas hepáticas (una pequeña fracción se elimina sin cambios por la orina) y su duración de acción es más corta que la de la atropina. [[K3 s. 300]]</li>
    <li><b>Atropina.</b> Se utiliza para tratar la bradicardia, reducir la salivación y contrarrestar los efectos adversos de los anticolinesterásicos; por sus efectos cardiovasculares no se usa en las NVPO. Es menos sedante que la escopolamina y, según la expresión del libro, es menos probable que provoque una «crisis colinérgica central». Tras una dosis IV pequeña puede causar bradicardia inicial (efecto sobre el núcleo vagal o agonismo parcial en los receptores muscarínicos cardíacos). [[K3 s. 301]] Produce una broncodilatación más marcada que la escopolamina (espacio muerto ↑), reduce las secreciones bronquiales, tiene un efecto antisialagogo menor que la escopolamina, disminuye el tono del esfínter esofágico inferior (EEI), reduce ligeramente la secreción de ácido gástrico, causa fiebre en los niños por inhibición de la sudoración y, por vía tópica, aumenta la presión intraocular (crítico en el glaucoma). Se absorbe de forma rápida pero impredecible, se une a proteínas en un 50%, se degrada por esterasas hepáticas y solo una fracción muy pequeña se elimina sin cambios por la orina. [[K3 s. 301]]</li>
    <li><b>Glicopirrolato.</b> Está indicado para la premedicación antisialagoga, la bradicardia y la prevención de los efectos adversos de los anticolinesterásicos. Por su estructura cuaternaria con carga, su biodisponibilidad oral es &lt;5%, no atraviesa la BHE, se metaboliza de forma mínima y el 80% se elimina sin cambios por la orina. [[K3 s. 301]]</li>
  </ul>
  <div class="note plain"><b>Nota del Atlas.</b> El libro utiliza la expresión «crisis colinérgica central» a propósito de la atropina; como la atropina es un agente antimuscarínico, el término correcto es «síndrome anticolinérgico central».</div>
</section>

<section class="wrap blk ders-sec" id="a19b-antihistaminik">
  <h2>Antihistamínicos: ciclizina</h2>
  <p class="intro">La ciclizina, un antagonista H₁ derivado de la piperazina, posee además propiedades anticolinérgicas que pueden contribuir de forma importante a su efecto antiemético. [[K3 s. 302]]</p>
  <ul class="ozet"><li>La ciclizina parenteral se prepara con ácido láctico a pH 3,2. [[K3 s. 302]]</li><li>La biodisponibilidad oral es de aproximadamente el 75%. [[K3 s. 302]]</li></ul>
  <div class="viz"><div class="viz-head"><h3>¿Cómo afectan la ciclizina y la atropina al esfínter esofágico inferior?</h3></div><div data-viz="a19b_siklizin"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">La amplitud de la luz indica el sentido del cambio de tono. El corte es cualitativo y no está a escala. [[K3 s. 301–302]]</p></div>
  <ul class="ozet">
    <li><b>Presentación y uso.</b> El preparado parenteral se formula con ácido láctico a pH 3,2; tanto la inyección IM como la IV pueden ser especialmente dolorosas. Se usa en la cinetosis, los vómitos por radioterapia, las NVPO, el vómito por opioides y la enfermedad de Ménière. [[K3 s. 302]]</li>
    <li><b>Efectos y cinética.</b> Aumenta el tono del esfínter esofágico inferior; tras la administración IV puede producirse un ligero aumento de la frecuencia cardíaca. En raras ocasiones aparecen síntomas extrapiramidales y sedación. Se absorbe bien por vía oral, con una biodisponibilidad oral de ~75%; se sabe sorprendentemente poco del resto de su cinética. [[K3 s. 302]]</li>
  </ul>
</section>

<section class="wrap blk ders-sec" id="a19b-5ht3">
  <h2>Antagonistas de 5-HT₃: ondansetrón</h2>
  <p class="intro">El ondansetrón, de estructura carbazólica, antagoniza los receptores 5-HT₃ tanto a nivel periférico como central. [[K3 s. 302–303]]</p>
  <div class="viz"><div class="viz-head"><h3>¿Dónde interrumpe el ondansetrón la transmisión vagal?</h3></div><div data-viz="a19b_5ht3"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Vía esquemática. Los puntos muestran la liberación de 5-HT y la progresión del estímulo vagal. [[K3 s. 302–303]]</p></div>
  <ul class="ozet">
    <li><b>Presentación y uso.</b> Se presenta en comprimidos (4–8 mg), liofilizado oral que se disuelve en la lengua con aroma de fresa (4–8 mg), supositorios (16 mg) y solución transparente de 2 mg/mL para administración IV lenta. Está indicado en las náuseas y los vómitos inducidos por la quimioterapia o la radioterapia y en los del periodo perioperatorio; es ineficaz en la cinetosis y en el vómito por agonistas dopaminérgicos. Está autorizado en niños de &gt;2 años y debe administrarse inmediatamente antes del despertar de la anestesia. [[K3 s. 302]]</li>
    <li><b>Efectos y cinética.</b> Se tolera bien; puede causar cefalea, rubefacción, estreñimiento y bradicardia tras una inyección IV rápida. Se absorbe bien por vía digestiva (biodisponibilidad ~60%), se une a proteínas en un 75% y se transforma en metabolitos inactivos mediante hidroxilación y glucuronidación (t½ 3 h). En caso de alteración de la función hepática debe reducirse la dosis. [[K3 s. 303]]</li>
  </ul>
</section>

<section class="wrap blk ders-sec" id="a19b-nk1">
  <h2>Antagonistas de la neurocinina 1: aprepitant y fosaprepitant</h2>
  <p class="intro">Los antagonistas de NK1 bloquean los efectos de la sustancia P en los núcleos del complejo vagal dorsal situados en el tronco del encéfalo y parecen especialmente útiles en las náuseas y vómitos tardíos inducidos por quimioterapia (NVIQ). [[K3 s. 303]]</p>
  <ul class="ozet"><li>El aprepitant se administra por vía oral. [[K3 s. 303]]</li><li>El fosaprepitant es el profármaco intravenoso del aprepitant. [[K3 s. 303]]</li></ul>
  <div class="viz"><div class="viz-head"><h3>Sustancia P y bloqueo de NK1 en el complejo vagal dorsal</h3></div><div data-viz="a19b_nk1"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Sinapsis esquemática. Las formas del receptor y del ligando son representativas. [[K3 s. 303]]</p></div>
  <ul class="ozet">
    <li><b>Uso y cinética.</b> El aprepitant oral y el profármaco IV fosaprepitant se utilizan en las NVIQ y las NVPO; parecen potenciar los efectos del ondansetrón y de la dexametasona. La biodisponibilidad oral es de ~60% y la unión a proteínas del 97%; por la CYP3A4 se transforman en metabolitos de escasa actividad que se eliminan por la orina y las heces. [[K3 s. 303]]</li>
  </ul>
</section>

<section class="wrap blk ders-sec" id="a19b-diger">
  <h2>Otros antieméticos y acupuntura</h2>
  <p class="intro">La dexametasona, la nabilona, el lorazepam y la acupuntura se utilizan en la profilaxis o el tratamiento antiemético en distintos momentos y con distintos mecanismos de acción. [[K3 s. 303–304]]</p>
  <ul class="ozet"><li>La acupuntura se aplica en el paciente despierto. [[K3 s. 304]]</li><li>La dexametasona se administra al inicio de la anestesia y el ondansetrón inmediatamente antes del despertar. [[K3 s. 302–304]]</li><li>En la quimioterapia, el lorazepam puede prevenir las náuseas anticipatorias. La nabilona se ha utilizado como antiemético tras la quimioterapia. El aprepitant parece útil en las náuseas y vómitos tardíos. [[K3 s. 303–304]]</li></ul>
  <div class="viz"><div class="viz-head"><h3>¿Cómo se localiza el punto de acupuntura en la muñeca?</h3></div><div data-viz="a19b_zamanlama"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Vista palmar. Puede seleccionar los tendones y el lugar de aplicación entre ellos. [[K3 s. 302–304]]</p></div>
  <div class="cols" style="margin-top:16px">
    <div class="card"><span class="tag clin">Dexametasona (esteroide)</span><ul class="ozet" style="margin-top:8px">
      <li>Es un glucocorticoide sintético; tiene un papel establecido en la prevención de las NVPO al inicio de la anestesia y no es eficaz en el vómito ya establecido. Las pautas a dosis bajas (3,3 mg) parecen tan eficaces como las dosis altas. [[K3 s. 303–304]]</li>
      <li>Aunque su mecanismo no se conoce por completo, puede implicar antagonismo de las prostaglandinas, liberación de endorfinas (mejora del estado de ánimo y del apetito) y, mediante el efecto antiinflamatorio, una menor liberación de 5-HT en el tubo digestivo. Una dosis baja única no se asocia a los efectos secundarios del uso crónico de glucocorticoides. [[K3 s. 304]]</li>
    </ul></div>
    <div class="card"><span class="tag basic">Nabilona, lorazepam y acupuntura</span><ul class="ozet" style="margin-top:8px">
      <li><b>Cannabinoide (nabilona).</b> Actúa en el centro del vómito y se ha utilizado como antiemético tras la quimioterapia. [[K3 s. 304]]</li>
      <li><b>Benzodiazepina (lorazepam).</b> Es amnésica y sedante; en la quimioterapia puede modificar las conexiones centrales con el centro del vómito y prevenir las náuseas anticipatorias. [[K3 s. 304]]</li>
      <li><b>Acupuntura.</b> Es eficaz para prevenir las NVPO; se aplica en el paciente despierto, a ~4 cm del pliegue cutáneo distal de la muñeca, entre los tendones del flexor radial del carpo y del palmar largo, y no tiene efectos secundarios. [[K3 s. 304]]</li>
    </ul></div>
  </div>
</section>

<section class="wrap blk ders-sec" id="a19b-p1">
  <h2>Part I · Preguntas de verdadero o falso con varias afirmaciones</h2><p>Valore cada afirmación de forma independiente y después compare su razonamiento con la explicación.</p>
  <div class="viz"><div data-viz="mtf" data-q="far19b-1"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="far19b-2"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="far19b-3"></div></div>
</section>
<section class="wrap blk ders-sec" id="a19b-p2">
  <h2>Part II · SOE 2</h2>
  <div class="card soe-soru"><span class="tag basic">Pregunta inicial</span><p><b>En un paciente con alto riesgo de NVPO, está valorando las opciones de antimuscarínicos, ciclizina, ondansetrón y dexametasona. Explique las diferencias fundamentales entre los anticolinérgicos terciarios y cuaternarios, el efecto de la ciclizina sobre el esfínter esofágico inferior y en qué se diferencian el ondansetrón y la dexametasona en cuanto a su acción y al momento de administración.</b></p></div>
  <h3>Esquema de respuesta</h3><ol class="iskelet">
    <li>Las aminas terciarias (atropina, escopolamina) atraviesan la BHE y pueden provocar un síndrome anticolinérgico central; el glicopirrolato, una amina cuaternaria con carga, no atraviesa la BHE y no es antiemético (80% sin cambios por la orina). [[K3 s. 300–301]]</li>
    <li>La escopolamina es un potente antiemético, sedante y antisialagogo, mientras que la atropina se usa para la bradicardia, no se administra en las NVPO por sus efectos cardiovasculares y disminuye el tono del EEI. [[K3 s. 300–301]]</li>
    <li>La ciclizina (H₁ + anticolinérgico) aumenta el tono del EEI, su biodisponibilidad oral es de ~75% y la inyección de su preparado parenteral con ácido láctico a pH 3,2 puede ser dolorosa. [[K3 s. 302]]</li>
    <li>El ondansetrón produce bloqueo de 5-HT₃ periférico y central; se administra inmediatamente antes del despertar (t½ 3 h, dosis ↓ en la insuficiencia hepática) y es ineficaz en la cinetosis. [[K3 s. 302–303]]</li>
    <li>La dexametasona (dosis baja 3,3 mg) es eficaz para prevenir las NVPO al inicio de la anestesia, pero ineficaz en el vómito ya establecido; su mecanismo es incierto (puede implicar antagonismo de las prostaglandinas, liberación de endorfinas y menor liberación de 5-HT en el tubo digestivo). [[K3 s. 303–304]]</li>
  </ol>
  <div class="cols"><div class="note"><b>Dibuje.</b> Trace un esquema que muestre la vía de la 5-HT liberada por la célula enterocromafín (5-HT₃ periférico, aferente vagal y 5-HT₃ central/centro del vómito) y, a su lado, el paso de las aminas terciarias frente a las cuaternarias por la BHE. [[K3 s. 300–301]] [[K3 s. 303]]</div>
  <div class="note plain"><b>Posibles preguntas adicionales.</b> ¿Cuál es la diferencia entre el aprepitant y el fosaprepitant? ¿Dónde se encuentra anatómicamente el punto de acupuntura para prevenir las NVPO y cuándo se aplica la acupuntura? [[K3 s. 303–304]]</div></div>
</section>
<section class="wrap blk ders-sec" id="a19b-ozet">
  <h2>Resumen</h2><ul class="ozet">
    <li>La atropina y la escopolamina atraviesan la BHE (sus isómeros l son activos); el glicopirrolato, una amina cuaternaria con carga, no atraviesa la BHE y se elimina en un 80% sin cambios por la orina. [[K3 s. 300–301]]</li>
    <li>La ciclizina (H₁ + anticolinérgico) aumenta el tono del EEI; su solución parenteral a pH 3,2 puede ser dolorosa. [[K3 s. 302]]</li>
    <li>El ondansetrón es un antagonista de 5-HT₃ periférico y central, se administra inmediatamente antes del despertar y es ineficaz en la cinetosis. [[K3 s. 302–303]]</li>
    <li>El aprepitant (oral) y el fosaprepitant (profármaco IV) bloquean NK1/sustancia P en el complejo vagal dorsal. [[K3 s. 303]]</li>
    <li>La dexametasona (3,3 mg) previene las NVPO en la inducción (ineficaz en el vómito ya establecido); la acupuntura se aplica en el paciente despierto a ~4 cm del pliegue distal de la muñeca. [[K3 s. 303–304]]</li>
  </ul>
  <div data-viz="tamam" data-modul="farmakoloji" data-bolum="19b"></div>
  <nav class="ders-gec" aria-label="Entre lecciones"><a href="#/dersler/farmakoloji/19a">← 19a · Fisiología de las náuseas y los vómitos y antagonistas de la dopamina</a><a href="#/dersler/farmakoloji/20">Siguiente: 20 · Fármacos que actúan sobre el intestino →</a></nav>
</section>`,
};
