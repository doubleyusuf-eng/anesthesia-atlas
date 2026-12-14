/* Farmakoloji · Bölüm 18 · Ders 18a: Hipnotikler ve anksiyolitikler (K3 s. 279–284, Türkçe çalışma çevirisi). */
VERI.sorular = VERI.sorular || {};
VERI.sorular['far18a-1'] = {
  no: 1, kok: 'Receptores GABA y benzodiazepinas', kagit: 'Paper A · Farmacología', kaynak: '[[K3 s. 279–282]]',
  onermeler: [
    { t: 'La estimulación de los receptores GABAB hiperpolariza la neurona al aumentar la conductancia de Cl⁻.', d: false, n: 'Falso. Es el receptor GABAA el que aumenta la conductancia de Cl⁻; el receptor metabotrópico GABAB aumenta la conductancia de K⁺. [[K3 s. 279]]' },
    { t: 'Dado que el pKa del midazolam es 6,5, a pH fisiológico se encuentra principalmente en forma no ionizada.', d: true, n: 'Verdadero. A pH fisiológico, el 89% está en forma no ionizada liposoluble. [[K3 s. 280]]' },
    { t: 'La conjugación del lorazepam con ácido glucurónico en el hígado produce metabolitos activos.', d: false, n: 'Falso. Los metabolitos del lorazepam son inactivos; los que forman metabolitos activos son el diazepam y el midazolam. [[K3 s. 280–281]]' },
    { t: 'El alfentanilo se metaboliza por la misma isoenzima hepática P450 (3A3/4) que el midazolam.', d: true, n: 'Verdadero. Cuando se administran juntos, sus efectos pueden prolongarse. [[K3 s. 280]]' },
    { t: 'El diazepam tiene el aclaramiento más bajo entre las benzodiazepinas consideradas.', d: true, n: 'Verdadero. Su aclaramiento es de 0,2–0,5 mL/kg/min; su uso en infusión aumenta mucho la semivida. [[K3 s. 281]]' },
  ],
};
VERI.sorular['far18a-2'] = {
  no: 2, kok: 'Otras benzodiazepinas, flumazenilo y fármacos Z', kagit: 'Paper A · Farmacología', kaynak: '[[K3 s. 281–284]]',
  onermeler: [
    { t: 'En niños de 1–12 años con estatus epiléptico, la dosis de lorazepam es de 50–100 μg/kg.', d: true, n: 'Verdadero. Se administra por vía IV, sublingual o rectal hasta un máximo de 4 mg; por encima de los 12 años, la dosis es de 4 mg. [[K3 s. 281]]' },
    { t: 'La semivida de eliminación del flumazenilo es más larga que la de la mayoría de las benzodiazepinas.', d: false, n: 'Falso. La semivida del flumazenilo es relativamente corta, de aproximadamente 1 h; por ello pueden ser necesarias dosis adicionales o una infusión. [[K3 s. 282]]' },
    { t: 'El clordiazepóxido es una benzodiazepina que se usa en el tratamiento de los síntomas de la abstinencia alcohólica.', d: true, n: 'Verdadero. Es el primer derivado de las BZD introducido en la práctica clínica. [[K3 s. 282]]' },
    { t: 'El flumazenilo siempre puede administrarse de forma segura en caso de sobredosis de varios fármacos.', d: false, n: 'Falso. Debe usarse con precaución en la sobredosis de varios fármacos, ya que puede desencadenar convulsiones. [[K3 s. 282]]' },
    { t: 'Entre los fármacos Z, la zopiclona tiene la semivida de eliminación más larga.', d: true, n: 'Verdadero. La zopiclona tiene una semivida de ~5 h, el zolpidem de 2 h y el zaleplón de 1 h. [[K3 s. 284]]' },
  ],
};
VERI.sorular['far18a-3'] = {
  no: 3, kok: 'Dexmedetomidina', kagit: 'Paper A · Farmacología', kaynak: '[[K3 s. 283–284]]',
  onermeler: [
    { t: 'La forma farmacológicamente activa de la medetomidina es el enantiómero R.', d: false, n: 'Falso. La dexmedetomidina es el enantiómero S; la forma R carece de actividad farmacológica. [[K3 s. 283]]' },
    { t: 'La dexmedetomidina es selectiva para los receptores α₂ frente a los α₁ en una proporción de 1600:1.', d: true, n: 'Verdadero. Esta selectividad es ocho veces mayor que la de la clonidina. [[K3 s. 283]]' },
    { t: 'La administración por vía bucal proporciona una biodisponibilidad superior al 75% y previene la hipertensión inicial.', d: true, n: 'Verdadero. La absorción bucal es alta, mientras que la biodisponibilidad oral es inferior al 20%. [[K3 s. 284]]' },
    { t: 'En la insuficiencia renal grave debe reducirse la dosis por acumulación de un metabolito activo.', d: false, n: 'Falso. Se transforma en el hígado, mediante las fases I y II, en metabolitos inactivos; solo la disfunción hepática exige reducir la dosis. [[K3 s. 284]]' },
    { t: 'Los efectos descongestionante y antisialagogo pueden ser una ventaja en la sedación para la intubación con fibra óptica.', d: true, n: 'Verdadero. Estos efectos son útiles. Además, la respiración parece conservarse y la vía aérea se mantiene permeable. [[K3 s. 284]]' },
  ],
};

const A18A_NAV = [
  ['gaba', 'GABA'], ['midazolam', 'Midazolam'], ['digerbdz', 'Otras BZD'],
  ['flumazenil', 'Flumazenilo y Z'], ['deks', 'Dexmedetomidina'], ['p1', 'Part I'], ['p2', 'Part II'], ['ozet', 'Resumen'],
];

SAYFALAR['dersler/farmakoloji/18a'] = {
  grup: 'dersler', eyebrow: 'Farmacología · Parte 4 · Capítulo 18 · Lección 18a', baslik: 'Hipnóticos y ansiolíticos',
  lede: 'Esta lección aborda los fármacos que actúan a través del GABA, el principal sistema inhibidor del sistema nervioso central (benzodiazepinas, fármacos Z y flumazenilo), y también la dexmedetomidina, agonista α₂. [[K3 s. 279–284]]',
  html: `
<nav class="wrap ders-nav" aria-label="En esta lección">${A18A_NAV.map(([id, ad], i) => `<button type="button" data-scroll="a18a-${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="a18a-gaba">
  <h2>Receptores GABA y estructura de las benzodiazepinas</h2>
  <p class="intro">El ácido γ-aminobutírico (GABA) es el principal neurotransmisor inhibidor del sistema nervioso central y actúa mediante los receptores GABAA y GABAB. [[K3 s. 279]]</p>
  <div class="viz"><div class="viz-head"><h3>Modo de acción de los receptores GABAA y GABAB</h3></div><div data-viz="a18a_gaba"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Representación esquemática y cualitativa de los receptores. [[K3 s. 279]]</p></div>
  <div class="cols" style="margin-top:16px">
    <div class="card"><span class="tag basic">GABAA y subtipos de BZD</span><ul class="ozet" style="margin-top:8px">
      <li>Es un canal de Cl⁻ activado por ligando; consta de cinco subunidades (2α, β, δ y γ; con diversas variantes), es principalmente postsináptico, aunque no de forma exclusiva y está muy extendido en el SNC. [[K3 s. 279]]</li>
      <li>El GABA aumenta la frecuencia de apertura del canal y la conductancia de Cl⁻, hiperpolarizando la membrana; las BZD se unen a la subunidad α del receptor activado y potencian el efecto. [[K3 s. 279]]</li>
      <li>La subunidad α específica determina la farmacología: BZ1 (médula espinal, cerebelo) es responsable de la ansiólisis; BZ2 (médula espinal, hipocampo, corteza) de la sedación y el efecto anticonvulsivo. [[K3 s. 279]]</li>
    </ul></div>
    <div class="card"><span class="tag clin">GABAB, uso de las BZD y estructura</span><ul class="ozet" style="margin-top:8px">
      <li>GABAB es metabotrópico (proteína G y segundos mensajeros); aumenta la conductancia de K⁺ y provoca hiperpolarización. Se localiza en el cerebro, tanto a nivel presináptico como postsináptico, y en el asta posterior de la médula espinal; el baclofeno actúa solo sobre GABAB y reduce la espasticidad. [[K3 s. 279]]</li>
      <li>Las BZD se usan para la premedicación y la sedación en procedimientos menores, y como ansiolíticos, hipnóticos y anticonvulsivos. [[K3 s. 279]]</li>
      <li>La estructura básica es un anillo de benceno y un anillo de diazepina de 7 miembros (5 C, 2 N); para la actividad se requieren un carbonilo en posición 2, un segundo anillo de benceno y un halógeno en el primer anillo. [[K3 s. 280]]</li>
    </ul></div>
  </div>
  <div class="note plain"><b>Nota del Atlas.</b> El libro enumera las subunidades de GABAA como 2α, β, δ, γ y asocia BZ1 con la ansiólisis y BZ2 con la sedación; la composición más frecuente es 2α, 2β, 1γ, y la sedación se asocia a receptores con α1 (BZ1) y la ansiólisis a los que contienen α2.</div>
</section>

<section class="wrap blk ders-sec" id="a18a-midazolam">
  <h2>Midazolam y estructura del anillo dependiente del pH</h2>
  <p class="intro">La estructura del midazolam cambia según el pH del medio; esta propiedad lo hace único entre las benzodiazepinas. [[K3 s. 280]]</p>
  <div class="viz"><div class="viz-head"><h3>Del vial al plasma: cierre del anillo</h3></div><div data-viz="a18a_midazolam"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Detalle esquemático del cambio en la estructura del anillo de la Figura 18.1. Solo se muestra el núcleo que se abre y se cierra. [[K3 s. 280–281]]</p></div>
  <ul class="ozet">
    <li><b>Presentación y transición.</b> A pH 3,5 es una solución transparente; con el anillo abierto, el midazolam es hidrosoluble y su inyección es indolora. A pH &gt;4 el anillo se cierra y el midazolam se vuelve liposoluble; con un pKa de 6,5, el 89% no está ionizado a pH fisiológico. [[K3 s. 280]]</li>
    <li><b>Uso.</b> Sedación IV en procedimientos menores (potente amnésico) y sedación de pacientes ventilados en la UCI; en premedicación, por vía oral (biodisponibilidad ~40%), intranasal o IM. [[K3 s. 280]]</li>
    <li><b>Cinética.</b> Su corta duración de acción se debe a la distribución. La hidroxilación produce 1-α hidroximidazolam, activo, que se conjuga con ácido glucurónico y se elimina por vía renal; &lt;5% se convierte en oxazepam. [[K3 s. 280]]</li>
    <li><b>Interacción.</b> El alfentanilo se metaboliza por la misma isoenzima P450 (3A3/4), por lo que sus efectos pueden prolongarse al administrarse juntos. [[K3 s. 280]]</li>
  </ul>
</section>

<section class="wrap blk ders-sec" id="a18a-digerbdz">
  <h2>Otras benzodiazepinas y cinética comparada</h2>
  <p class="intro">El diazepam, el lorazepam, el temazepam y el clordiazepóxido se diferencian en la semivida, el aclaramiento y la formación de metabolitos activos. [[K3 s. 281–282]]</p>
  <div class="viz"><div class="viz-head"><h3>Del diazepam a los metabolitos activos</h3></div><div data-viz="a18a_bdz_met"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Vías metabólicas de la Figura 18.2. Las partículas indican el sentido de la conversión. [[K3 s. 280–282]]</p></div>
  <div class="tbl-wrap" style="margin-top:16px"><table class="tbl">
    <thead><tr><th>Parámetro</th><th>Diazepam</th><th>Midazolam</th><th>Lorazepam</th></tr></thead>
    <tbody>
      <tr><td>Unión a proteínas (%)</td><td>95</td><td>95</td><td>95</td></tr>
      <tr><td>t½ de eliminación (h)</td><td>20–45</td><td>1–4</td><td>10–20</td></tr>
      <tr><td>Volumen de distribución (L/kg)</td><td>1,0–1,5</td><td>1,0–1,5</td><td>0,75–1,30</td></tr>
      <tr><td>Metabolitos activos</td><td>Sí</td><td>Sí</td><td>No</td></tr>
      <tr><td>Aclaramiento (mL/kg/min)</td><td>0,2–0,5</td><td>6–10</td><td>1,0–1,5</td></tr>
    </tbody>
  </table></div>
  <ul class="ozet" style="margin-top:14px">
    <li><b>Diazepam.</b> Su elevada liposolubilidad facilita la absorción oral y el efecto central rápido; se une a la albúmina en ~95% y no induce enzimas. [[K3 s. 281]] En el hígado se oxida a metabolitos activos (desmetildiazepam, oxazepam, temazepam) y se elimina por la orina como glucurónido; en infusión, la semivida sensible al contexto aumenta mucho. [[K3 s. 281]] Puede causar cierta depresión cardiorrespiratoria; la insuficiencia hepática y la cimetidina prolongan el efecto, los opioides y el alcohol acentúan la depresión respiratoria y, como las demás BZD, reduce la CAM. [[K3 s. 281]]</li>
    <li><b>Lorazepam.</b> Se absorbe bien por vía oral e IM, se une a proteínas en ~95%, forma metabolitos inactivos por glucuronidación y se elimina por la orina; en premedicación es ansiolítico y amnésico. [[K3 s. 281]] Es el fármaco de primera línea en el estatus epiléptico: en niños de 1–12 años, 50–100 μg/kg por vía IV, sublingual o rectal (máx. 4 mg); en mayores de 12 años, 4 mg. [[K3 s. 281]]</li>
    <li><b>Temazepam.</b> Se usa como sedante nocturno y en premedicación ansiolítica; no tiene propiedades distintivas. [[K3 s. 282]] Se absorbe bien en el intestino, se une a proteínas en un 75%, con Vd de 0,8 L/kg y t½ de ~8 h; el 80% se elimina sin cambios por la orina, mientras que en el hígado se glucuronida y muy poco se convierte en oxazepam; puede producir un efecto residual al día siguiente. [[K3 s. 282]]</li>
    <li><b>Clordiazepóxido.</b> Fue la primera BZD utilizada en la práctica clínica; se usa como sedante ansiolítico en la abstinencia alcohólica y en la ansiedad de corta duración, con titulación individual entre 3×5 mg y 4×25 mg al día. [[K3 s. 282]] Su biodisponibilidad oral es alta y se metaboliza por una vía compleja que genera varios metabolitos activos. Su t½ es de 5–30 h y puede aumentar en los ancianos. [[K3 s. 282]]</li>
  </ul>
  <div class="note plain"><b>Nota del Atlas.</b> El libro indica que &lt;5% del midazolam se convierte en oxazepam y que el 80% del temazepam se elimina sin cambios por la orina; el metabolito minoritario del midazolam es el 4-hidroximidazolam, mientras que el temazepam se elimina por la orina sobre todo como metabolito conjugado.</div>
</section>

<section class="wrap blk ders-sec" id="a18a-flumazenil">
  <h2>Flumazenilo y fármacos Z</h2>
  <p class="intro">El flumazenilo revierte de forma competitiva los efectos de las benzodiazepinas, mientras que los fármacos Z son hipnóticos de estructura distinta que actúan sobre el receptor de BZD. [[K3 s. 282–284]]</p>
  <ul class="ozet"><li>El flumazenilo se administra por vía IV en incrementos de 100 μg y empieza a actuar en un plazo de 2 min. [[K3 s. 282]]</li><li>Con una semivida de aproximadamente 1 h, pueden ser necesarias dosis adicionales o una infusión. [[K3 s. 282]]</li></ul>
  <div class="viz"><div class="viz-head"><h3>¿Cómo compite el flumazenilo por el mismo sitio de unión?</h3></div><div data-viz="a18a_flumazenil"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Vista esquemática y cualitativa del receptor. [[K3 s. 282–283]]</p></div>
  <div class="cols" style="margin-top:16px">
    <div class="card"><span class="tag clin">Flumazenilo (imidazobenzodiazepina)</span><ul class="ozet" style="margin-top:8px">
      <li>Revierte la sedación excesiva tras un procedimiento menor y la sobredosis de BZD; debe usarse con precaución en la sobredosis de varios fármacos, ya que puede desencadenar convulsiones. [[K3 s. 282]]</li>
      <li>Es un antagonista competitivo con cierta actividad agonista; la inducción de convulsiones puede deberse a una actividad agonista inversa. [[K3 s. 283]]</li>
      <li>Puede causar náuseas y vómitos; puede provocar ansiedad, agitación y convulsiones, sobre todo en pacientes epilépticos. [[K3 s. 283]]</li>
      <li>Se une a proteínas en un 50%; se metaboliza ampliamente en el hígado y da lugar a compuestos inactivos que se eliminan por la orina. [[K3 s. 283]]</li>
    </ul></div>
    <div class="card"><span class="tag basic">Fármacos Z (hipnóticos no BZD)</span><ul class="ozet" style="margin-top:8px">
      <li>La zopiclona (t½ ~5 h), el zolpidem (2 h) y el zaleplón (1 h) actúan a través del receptor de BZD, pero no son BZD desde el punto de vista estructural. [[K3 s. 284]]</li>
      <li>Aunque se desarrollaron para evitar la dependencia y la sedación al día siguiente, presentan todos los efectos adversos de las BZD. [[K3 s. 284]]</li>
      <li>Se recomienda el cambio solo si existe intolerancia específica a una BZD concreta; ante una intolerancia general, es igual de probable que aparezca intolerancia a los fármacos Z. [[K3 s. 284]]</li>
    </ul></div>
  </div>
</section>

<section class="wrap blk ders-sec" id="a18a-deks">
  <h2>Agonista α₂: dexmedetomidina</h2>
  <p class="intro">La dexmedetomidina es el enantiómero S activo de la medetomidina y, con su elevada selectividad α₂, produce una sedación cercana al sueño fisiológico (la forma R es inactiva). [[K3 s. 283]]</p>
  <div class="viz"><div class="viz-head"><h3>¿Por qué la presión arterial primero sube y luego baja con la dexmedetomidina?</h3></div><div data-viz="a18a_deks"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">La luz del vaso y la liberación de noradrenalina se muestran de forma esquemática y cualitativa. [[K3 s. 283–284]]</p></div>
  <ul class="ozet">
    <li><b>Presentación y uso.</b> La solución incolora del vial (100 μg/mL) suele diluirse hasta una concentración de 4–8 μg/mL. Se utiliza para la sedación leve o moderada (RASS) de pacientes de la UCI, generalmente ventilados, para la sedación durante procedimientos (también en pediatría) y en la anestesia general equilibrada. [[K3 s. 283]]</li>
    <li><b>Dosis.</b> En la UCI, inicio con 0,7 μg/kg/h (intervalo 0,2–1,4 μg/kg/h). En anestesia, carga de 1 μg/kg/h durante 10 min y mantenimiento de 0,2–0,6 μg/kg/h; como único agente en anestesia general se han descrito, rara vez, 5–10 μg/kg/h. [[K3 s. 283]]</li>
    <li><b>Efectos en el SNC.</b> La relación α₂:α₁ es de 1600:1 (8 veces más selectiva que la clonidina). Produce sedación y ansiólisis. Los hallazgos del EEG respaldan la semejanza de la sedación con el sueño fisiológico. Algunos protocolos describen menos casos de delirium. La dexmedetomidina proporciona analgesia al reducir, en la sustancia gelatinosa del asta posterior de la médula espinal, la liberación de neurotransmisores implicados en la nocicepción. [[K3 s. 283]]</li>
    <li><b>Sistema cardiovascular y respiración.</b> La estimulación de los receptores α₂B vasculares causa hipertensión inicial. Después, el descenso de la noradrenalina a nivel central provoca hipotensión y bradicardia. Este patrón es más frecuente durante la carga. En raras ocasiones se ha descrito asistolia en monoterapia. Se debe extremar la precaución si hay trastornos de la conducción. [[K3 s. 284]] La respiración parece no verse afectada y la vía aérea permanece abierta; los efectos descongestionante y antisialagogo pueden ser una ventaja en la intubación con fibra óptica. [[K3 s. 284]]</li>
    <li><b>Cinética.</b> La absorción por vía oral es impredecible (&lt;20%). Por vía bucal, la absorción es &gt;75% y se evita la hipertensión inicial. Se une a proteínas en un 94% y atraviesa con facilidad la barrera hematoencefálica; mediante la fase I (hidroxilación) y la fase II (glucuronidación, metilación) se forman metabolitos inactivos que se eliminan por la orina; solo se reduce la dosis en la disfunción hepática. La t½ de distribución es de 6 min, la t½ de eliminación de ~2 h, el aclaramiento de ~40 L/h y el Vd de 118 L (aumenta en la hipoalbuminemia). [[K3 s. 284]]</li>
  </ul>
  <div class="note plain"><b>Nota del Atlas.</b> El libro indica la dosis de carga en anestesia como 1 μg/kg/h durante 10 min; en adultos, la dosis de carga estándar es de 1 μg/kg en total y se administra en 10 min.</div>
</section>

<section class="wrap blk ders-sec" id="a18a-p1">
  <h2>Part I · Verdadero/falso múltiple</h2><p>Evalúe cada afirmación de forma independiente y después compare su razonamiento con la explicación.</p>
  <div class="viz"><div data-viz="mtf" data-q="far18a-1"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="far18a-2"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="far18a-3"></div></div>
</section>
<section class="wrap blk ders-sec" id="a18a-p2">
  <h2>Part II · SOE 2</h2>
  <div class="card soe-soru"><span class="tag basic">Pregunta inicial</span><p><b>Se planea una infusión de midazolam o de dexmedetomidina para la sedación en cuidados intensivos. Explique el mecanismo de acción de ambos fármacos, sus propiedades farmacocinéticas y cómo revertir los efectos del midazolam si se produce una sedación excesiva.</b></p></div>
  <h3>Esquema de respuesta</h3><ol class="iskelet">
    <li>El midazolam se une a la subunidad α del receptor GABAA y potencia la conductancia de Cl⁻; la dexmedetomidina es selectiva para los receptores α₂ (1600:1) e inhibe la liberación de NA en el locus coeruleus. [[K3 s. 279]] [[K3 s. 283]]</li>
    <li>El midazolam a pH 3,5 tiene el anillo abierto y es hidrosoluble (indoloro); a pH &gt;4 tiene el anillo cerrado y es liposoluble (pKa 6,5; 89% no ionizado). [[K3 s. 280]]</li>
    <li>El aclaramiento del midazolam, de 6–10 mL/kg/min, es mayor que el del diazepam; se transforma en 1-α hidroximidazolam activo, que se conjuga y se elimina por vía renal. El midazolam puede interactuar con el alfentanilo a través de CYP3A3/4. [[K3 s. 280–281]]</li>
    <li>La dexmedetomidina produce una sedación cercana al sueño fisiológico y analgesia; provoca una respuesta bifásica de la presión arterial y no parece afectar a la respiración. Su t½ es de ~2 h y solo se reduce la dosis en la disfunción hepática. [[K3 s. 283–284]]</li>
    <li>El flumazenilo se administra por vía IV en incrementos de 100 μg y empieza a actuar en un plazo de 2 min; por su corta t½ (~1 h) pueden ser necesarias dosis adicionales o una infusión; en la sobredosis de varios fármacos o en la epilepsia puede desencadenar convulsiones. [[K3 s. 282–283]]</li>
  </ol>
  <div class="cols"><div class="note"><b>Dibuje.</b> El esquema de equilibrio del midazolam a pH 3,5 (abierto, ionizado) y a pH 7,4 (cerrado, lipofílico), junto con la curva de presión arterial–frecuencia cardiaca de la carga y el mantenimiento de la dexmedetomidina, y la titulación con incrementos de 100 μg para el flumazenilo. [[K3 s. 280]] [[K3 s. 282]] [[K3 s. 284]]</div>
  <div class="note plain"><b>Posibles preguntas adicionales.</b> ¿Por qué se prolonga la semivida en la infusión de diazepam? ¿Cuál es la dosis de lorazepam en el estatus epiléptico? ¿Cuándo se cambia a los fármacos Z? [[K3 s. 281–282]] [[K3 s. 284]]</div></div>
</section>
<section class="wrap blk ders-sec" id="a18a-ozet">
  <h2>Resumen</h2><ul class="ozet">
    <li>GABAA aumenta la conductancia de Cl⁻ y el GABAB metabotrópico la de K⁺; el baclofeno actúa solo a través de GABAB. [[K3 s. 279]]</li>
    <li>El midazolam es hidrosoluble a pH 3,5 y su inyección es indolora. A pH fisiológico, el 89% se encuentra en forma no ionizada y lipófila. Su aclaramiento es de 6–10 mL/kg/min. [[K3 s. 280–281]]</li>
    <li>El diazepam tiene el menor aclaramiento (0,2–0,5 mL/kg/min) y metabolitos activos; el lorazepam forma metabolitos inactivos. [[K3 s. 281]]</li>
    <li>El flumazenilo es un antagonista competitivo (t½ ~1 h); pueden ser necesarias dosis adicionales o infusión, y existe riesgo de convulsiones en la epilepsia o en la sobredosis de varios fármacos. [[K3 s. 282–283]]</li>
    <li>La dexmedetomidina (α₂:α₁ 1600:1) muestra un efecto bifásico sobre la PA, parece preservar la respiración y se transforma en el hígado en metabolitos inactivos. [[K3 s. 283–284]]</li>
  </ul>
  <div data-viz="tamam" data-modul="farmakoloji" data-bolum="18a"></div>
  <nav class="ders-gec" aria-label="Entre lecciones"><a href="#/dersler/farmakoloji/17">← 17 · Antihipertensivos</a><a href="#/dersler/farmakoloji/18b">Siguiente: 18b · Antidepresivos →</a></nav>
</section>`,
};
