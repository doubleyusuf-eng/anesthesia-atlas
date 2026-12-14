/* Farmakoloji · Bölüm 22 · Diüretikler (K3 s. 328–333, Türkçe çalışma çevirisinin sayfaları). Pilot ders: biçim örneği. */
VERI.sorular = VERI.sorular || {};
VERI.sorular['far22-1'] = {
  no: 1, kok: 'Diuréticos tiazídicos', kagit: 'Paper A · Farmacología', kaynak: '[[K3 s. 328–330]]',
  onermeler: [
    { t: 'Su principal lugar de acción es la rama ascendente gruesa del asa de Henle.', d: false, n: 'Falso. Las tiazidas inhiben la reabsorción de Na⁺ y Cl⁻ sobre todo en el segmento inicial del túbulo distal; los diuréticos del asa actúan en la rama ascendente gruesa. [[K3 s. 328]] [[K3 s. 330]]' },
    { t: 'Pueden causar hipercalcemia al reducir la excreción renal de Ca²⁺.', d: true, n: 'Verdadero. Los diuréticos del asa, por el contrario, aumentan la excreción de Ca²⁺. [[K3 s. 329–330]]' },
    { t: 'Su efecto antihipertensivo sigue aumentando de forma proporcional al aumentar la dosis.', d: false, n: 'Falso. El efecto antihipertensivo alcanza el máximo con una dosis baja. [[K3 s. 329]]' },
    { t: 'La hipopotasemia que producen puede prolongar el efecto de los relajantes musculares no despolarizantes.', d: true, n: 'Verdadero. Es una interacción de las tiazidas importante para la anestesia. [[K3 s. 330]]' },
    { t: 'La clorotiazida se absorbe mejor en el intestino que la bendroflumetiazida.', d: false, n: 'Falso. La bendroflumetiazida se absorbe bien; la absorción de la clorotiazida es incompleta y variable. [[K3 s. 330]]' },
  ],
};
VERI.sorular['far22-2'] = {
  no: 2, kok: 'Diuréticos del asa, amilorida y espironolactona', kagit: 'Paper A · Farmacología', kaynak: '[[K3 s. 330–332]]',
  onermeler: [
    { t: 'La furosemida aumenta el flujo sanguíneo renal.', d: true, n: 'Verdadero. La sangre se dirige desde la región yuxtaglomerular hacia la corteza externa; las tiazidas, en cambio, reducen el flujo sanguíneo renal. [[K3 s. 329–330]]' },
    { t: 'En el edema pulmonar agudo, el beneficio de la furosemida solo aparece una vez iniciada la diuresis.', d: false, n: 'Falso. La precarga y la disnea disminuyen antes de cualquier cambio atribuible a la diuresis. [[K3 s. 330]]' },
    { t: 'La biodisponibilidad oral de la bumetanida es mayor que la de la furosemida.', d: true, n: 'Verdadero. Es del 65% para la furosemida y del 95% para la bumetanida. [[K3 s. 331]]' },
    { t: 'La amilorida causa alcalosis metabólica hipopotasémica e hipoclorémica.', d: false, n: 'Falso. Este cuadro es propio de las tiazidas y de los diuréticos del asa; con la amilorida a veces aparece hiperpotasemia. [[K3 s. 331]]' },
    { t: 'La diuresis que produce la espironolactona es limitada.', d: true, n: 'Verdadero. Solo el 2% de la reabsorción de Na⁺ está bajo el control de la aldosterona. [[K3 s. 331]]' },
  ],
};
VERI.sorular['far22-3'] = {
  no: 3, kok: 'Manitol y acetazolamida', kagit: 'Paper A · Farmacología', kaynak: '[[K3 s. 332–333]]',
  onermeler: [
    { t: 'El manitol se reabsorbe en los túbulos renales.', d: false, n: 'Falso. Se filtra libremente por el glomérulo y no se reabsorbe; por eso aumenta la osmolalidad del filtrado. [[K3 s. 332]]' },
    { t: 'Si la barrera hematoencefálica está dañada, el manitol puede aumentar el edema cerebral.', d: true, n: 'Verdadero. El manitol atraviesa la barrera y arrastra agua hacia el cerebro. [[K3 s. 332]]' },
    { t: 'El manitol sigue reduciendo la PIC incluso con la administración prolongada.', d: false, n: 'Falso. La reducción aguda no persiste durante la administración prolongada. [[K3 s. 332]]' },
    { t: 'La semivida de eliminación del manitol es de 100 min.', d: true, n: 'Verdadero. El hecho de que se filtre y no se reabsorba explica esta semivida corta. [[K3 s. 333]]' },
    { t: 'La acetazolamida produce orina alcalina.', d: true, n: 'Verdadero. Se inhibe la excreción de H⁺, el HCO₃⁻ no se reabsorbe y la orina se vuelve alcalina. [[K3 s. 333]]' },
  ],
};

const A22_NAV = [
  ['gruplar', 'Grupos'], ['tiyazid', 'Tiazidas'], ['loop', 'De asa'], ['tutucu', 'Ahorradores de K⁺'],
  ['mannitol', 'Manitol'], ['ka', 'Acetazolamida'], ['p1', 'Part I'], ['p2', 'Part II'], ['ozet', 'Resumen'],
];

SAYFALAR['dersler/farmakoloji/22'] = {
  grup: 'dersler', eyebrow: 'Farmacología · Parte 4 · Capítulo 22', baslik: 'Diuréticos',
  lede: 'Los diuréticos son fármacos que actúan sobre el riñón para aumentar la producción de orina. [[K3 s. 328]] La diferencia entre los grupos depende en gran medida del lugar de la nefrona sobre el que actúan. [[K3 s. 328–333]]',
  html: `
<nav class="wrap ders-nav" aria-label="En esta lección">${A22_NAV.map(([id, ad], i) => `<button type="button" data-scroll="a22-${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="a22-gruplar">
  <h2>Seis grupos y sus lugares de acción en la nefrona</h2>
  <p class="intro">El riñón mantiene el equilibrio hidroelectrolítico y acidobásico; también cumple una función endocrina al secretar renina y eritropoyetina. [[K3 s. 328]] Los diuréticos se dividen en seis grupos. [[K3 s. 328]]</p>
  <div class="viz"><div class="viz-head"><h3>¿Sobre qué parte de la nefrona actúa cada grupo?</h3></div><div data-viz="a22_yer"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">El segmento resaltado muestra el lugar de acción del grupo seleccionado (Figura 22.1). [[K3 s. 328–333]]</p></div>
  <div class="tbl-wrap" style="margin-top:16px"><table class="tbl">
    <thead><tr><th>Grupo</th><th>Ejemplo</th><th>K⁺ y equilibrio acidobásico</th></tr></thead>
    <tbody>
      <tr><td><b>Tiazidas</b></td><td>Bendroflumetiazida, clorotiazida, metolazona</td><td>Hipopotasemia, alcalosis hipoclorémica [[K3 s. 328]]</td></tr>
      <tr><td><b>De asa</b></td><td>Furosemida, bumetanida</td><td>Hipopotasemia, alcalosis hipoclorémica [[K3 s. 330]]</td></tr>
      <tr><td><b>Ahorrador de K⁺</b></td><td>Amilorida</td><td>A veces hiperpotasemia; no produce alcalosis [[K3 s. 331]]</td></tr>
      <tr><td><b>Antagonista de la aldosterona</b></td><td>Espironolactona, canrenoato potásico</td><td>Hiperpotasemia [[K3 s. 331–332]]</td></tr>
      <tr><td><b>Osmótico</b></td><td>Manitol</td><td>No se indica en el libro</td></tr>
      <tr><td><b>Inhibidor de la anhidrasa carbónica</b></td><td>Acetazolamida</td><td>Acidosis hiperclorémica, orina alcalina [[K3 s. 333]]</td></tr>
    </tbody>
  </table></div>
</section>

<section class="wrap blk ders-sec" id="a22-tiyazid">
  <h2>Tiazidas</h2>
  <p class="intro">Son diuréticos de potencia moderada, químicamente relacionados con las sulfonamidas; inhiben la reabsorción de Na⁺ y Cl⁻ en el segmento inicial del túbulo distal. [[K3 s. 328]]</p>
  <div class="viz"><div class="viz-head"><h3>¿Por qué el Na⁺ que llega al túbulo distal hace perder K⁺?</h3></div><div data-viz="a22_tiyazid"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Esquemático/cualitativo. [[K3 s. 328]]</p></div>
  <ul class="ozet">
    <li><b>Uso.</b> Se usan solas o con otros fármacos en la insuficiencia cardíaca leve y la hipertensión. [[K3 s. 328]] También se han usado en la diabetes insípida: la diuresis reduce la filtración glomerular y el túbulo proximal reabsorbe más Na⁺ y agua. [[K3 s. 328]] También se han usado en la acidosis tubular renal. [[K3 s. 328]]</li>
    <li><b>Metolazona.</b> Junto con un diurético del asa muestra un efecto sinérgico muy potente; es útil en el edema grave. [[K3 s. 328]]</li>
    <li><b>Cardiovascular y renal.</b> El efecto antihipertensivo parece deberse a la reducción del volumen plasmático y de la resistencia vascular sistémica; alcanza el máximo con una dosis baja. [[K3 s. 329]] Pueden reducir el flujo sanguíneo renal y la tasa de filtración glomerular. [[K3 s. 329]]</li>
    <li><b>Bioquímico.</b> Hipopotasemia (arritmia peligrosa en quienes toman digoxina; se controla con K⁺ oral o un diurético ahorrador de K⁺), hipercalcemia, hiponatremia, hipomagnesemia, alcalosis hipoclorémica. [[K3 s. 329]] Como se secretan por la misma vía tubular que el ácido úrico, pueden desencadenar gota. [[K3 s. 329]] Al reducir la actividad de la anhidrasa carbónica, aumentan ligeramente la excreción de bicarbonato. [[K3 s. 328]]</li>
    <li><b>Metabólico.</b> La glucosa aumenta por la disminución de la glucogenogénesis y de la secreción de insulina y por el aumento de la glucogenólisis, sobre todo en diabéticos. [[K3 s. 329]] Aumentan el colesterol y los triglicéridos. [[K3 s. 329]]</li>
    <li><b>Infrecuente.</b> Anemia aplásica y hemolítica, leucopenia, agranulocitosis, trombocitopenia; impotencia, exantema, fotosensibilidad; pancreatitis con bendroflumetiazida. [[K3 s. 329]]</li>
    <li><b>Interacción.</b> La hipopotasemia puede prolongar el efecto de los relajantes musculares no despolarizantes; los AINE antagonizan a las tiazidas. [[K3 s. 330]]</li>
  </ul>
  <div class="tbl-wrap" style="margin-top:16px"><table class="tbl">
    <thead><tr><th>Cinética</th><th>Bendroflumetiazida</th><th>Clorotiazida</th></tr></thead>
    <tbody>
      <tr><td>Absorción</td><td>Buena</td><td>Incompleta y variable</td></tr>
      <tr><td>Inicio de acción (oral)</td><td colspan="2">En un plazo máximo de 90 min</td></tr>
      <tr><td>Duración de acción</td><td>18–24 h</td><td>La mitad</td></tr>
      <tr><td>Eliminación</td><td>El 70% se transforma en el hígado en metabolitos activos; el resto se excreta sin cambios en la orina</td><td>Poco soluble en lípidos; se excreta por vía renal sin metabolizarse</td></tr>
    </tbody>
  </table></div>
  <p class="small muted">Las diferencias entre los fármacos están en la velocidad de absorción (solubilidad lipídica) y en el inicio y la duración de la acción (procesamiento tubular). [[K3 s. 328]] [[K3 s. 330]]</p>
</section>

<section class="wrap blk ders-sec" id="a22-loop">
  <h2>Diuréticos del asa</h2>
  <p class="intro">La furosemida y la bumetanida (derivados del ácido carboxílico) inhiben la reabsorción de Na⁺ y Cl⁻ en la rama ascendente gruesa del asa de Henle y, en menor medida, en el túbulo distal inicial. [[K3 s. 330]] Se altera el mecanismo multiplicador a contracorriente, la médula pierde su hipertonicidad y disminuye la reabsorción de agua en el sistema colector. [[K3 s. 330]] Como este segmento tiene una gran capacidad de reabsorción de NaCl, el efecto es notable. [[K3 s. 330]]</p>
  <div class="tbl-wrap"><table class="tbl">
    <thead><tr><th>Efecto</th><th>Tiazida</th><th>De asa</th></tr></thead>
    <tbody>
      <tr><th>Flujo sanguíneo renal</th><td>Disminuye. [[K3 s. 329]]</td><td>Aumenta; la sangre se dirige a la corteza externa. [[K3 s. 330]]</td></tr>
      <tr><th>Excreción de Ca²⁺</th><td>Disminuye; puede aparecer hipercalcemia. [[K3 s. 329]]</td><td>Aumenta; puede aparecer hipocalcemia. [[K3 s. 330]]</td></tr>
      <tr><th>Glucosa</th><td>Tendencia a aumentar, sobre todo en la diabetes. [[K3 s. 329]]</td><td>La hiperglucemia es menos frecuente. [[K3 s. 330]]</td></tr>
      <tr><th>Lípidos</th><td>Aumentan el colesterol y los triglicéridos. [[K3 s. 329]]</td><td>Aumentan ambos; en el tratamiento prolongado suelen normalizarse. [[K3 s. 330]]</td></tr>
      <tr><th>Audición</th><td>No se indica. [[K3 s. 329–330]]</td><td>Riesgo de sordera con dosis altas administradas rápidamente, mayor en la insuficiencia renal o con el uso de aminoglucósidos. La bumetanida es menos ototóxica y puede causar mialgia. [[K3 s. 330–331]]</td></tr>
    </tbody>
  </table></div>
  <div class="viz"><div class="viz-head"><h3>¿Cómo cambia el calcio que pasa a la orina?</h3></div><div data-viz="a22_kars"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Las partículas de Ca²⁺ en la orina muestran la excreción relativa. [[K3 s. 329–331]]</p></div>
  <ul class="ozet">
    <li><b>Uso.</b> Edema periférico y pulmonar en la insuficiencia cardíaca grave; insuficiencia renal crónica y aguda. [[K3 s. 330]]</li>
    <li><b>Cardiovascular.</b> La resistencia vascular sistémica disminuye por vasodilatación arteriolar. [[K3 s. 330]] En el edema pulmonar agudo, la precarga y la disnea disminuyen antes de que comience la diuresis. [[K3 s. 330]]</li>
    <li><b>Bioquímico.</b> Al igual que las tiazidas, pueden causar hiponatremia, hipopotasemia, hipomagnesemia y alcalosis hipoclorémica. [[K3 s. 330]] A veces aparece hiperuricemia y, de vez en cuando, gota. [[K3 s. 330]]</li>
    <li><b>Interacción.</b> Puede aumentar el nivel de litio. [[K3 s. 331]]</li>
  </ul>
  <div class="tbl-wrap" style="margin-top:16px"><table class="tbl">
    <thead><tr><th>Cinética</th><th>Furosemida</th><th>Bumetanida</th></tr></thead>
    <tbody>
      <tr><td>Biodisponibilidad oral</td><td>65%</td><td>95%</td></tr>
      <tr><td>Unión a proteínas</td><td colspan="2">> 95%</td></tr>
      <tr><td>Excreción</td><td colspan="2">En gran parte sin cambios en la orina</td></tr>
    </tbody>
  </table></div>
  <p class="small muted">Ambos se absorben bien en el intestino. [[K3 s. 331]]</p>
</section>

<section class="wrap blk ders-sec" id="a22-tutucu">
  <h2>Ahorradores de potasio y antagonistas de la aldosterona</h2>
  <p class="intro">Ambos alteran en el túbulo distal el mecanismo que acopla la reabsorción de Na⁺ con la excreción de K⁺; la diuresis es débil y se retiene K⁺. [[K3 s. 331]]</p>
  <div class="viz"><div class="viz-head"><h3>En la célula del túbulo distal entra Na⁺ y sale K⁺</h3></div><div data-viz="a22_aldo"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Los flujos iónicos se muestran de forma cualitativa. [[K3 s. 331]]</p></div>
  <div class="cols" style="margin-top:16px">
    <div class="card"><span class="tag basic">Amilorida</span><p style="margin-top:8px">Es un diurético débil; se administra con frecuencia junto con diuréticos del asa para prevenir la hipopotasemia. [[K3 s. 331]] Bloquea el intercambio Na⁺/K⁺ en el túbulo contorneado distal. [[K3 s. 331]] A veces aparece hiperpotasemia. [[K3 s. 331]] Se absorbe mal en el intestino, se une muy poco a proteínas y no se metaboliza. [[K3 s. 331]]</p></div>
    <div class="card"><span class="tag clin">Espironolactona</span><p style="margin-top:8px">Es un antagonista competitivo de la aldosterona; solo está disponible en forma oral. [[K3 s. 331]] El canrenoato potásico parenteral se convierte en canrenona, que también es un metabolito de la espironolactona. [[K3 s. 331]] Su efecto se establece en unos días. [[K3 s. 331]] Se usa en la ascitis, el síndrome nefrótico y el síndrome de Conn. [[K3 s. 331]]</p></div>
  </div>
  <ul class="ozet" style="margin-top:14px">
    <li><b>Efectos adversos de la espironolactona.</b> La hiperpotasemia es más frecuente en la disfunción renal; los IECA también predisponen a la hiperpotasemia al reducir la aldosterona. [[K3 s. 332]] Puede aparecer hiponatremia. [[K3 s. 332]] Por su efecto antiandrogénico, ginecomastia en el varón e irregularidad menstrual en la mujer. [[K3 s. 332]] Está contraindicada en la enfermedad de Addison. [[K3 s. 332]]</li>
    <li><b>Cinética de la espironolactona.</b> Se absorbe de forma incompleta en el intestino, se une en gran proporción a proteínas, se metaboliza rápidamente y se excreta en la orina. [[K3 s. 332]]</li>
  </ul>
</section>

<section class="wrap blk ders-sec" id="a22-mannitol">
  <h2>Diurético osmótico: manitol</h2>
  <p class="intro">El manitol es un alcohol polihídrico, derivado de un carbohidrato. [[K3 s. 332]] Se filtra libremente por el glomérulo y no se reabsorbe; aumenta el volumen de orina al incrementar la osmolalidad del filtrado. [[K3 s. 332]]</p>
  <div class="viz"><div class="viz-head"><h3>Con la barrera hematoencefálica íntegra y dañada</h3></div><div data-viz="a22_mannitol"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Esquemático/cualitativo. [[K3 s. 332]]</p></div>
  <ul class="ozet">
    <li><b>Uso.</b> Reducir la PIC en el edema cerebral o en neurocirugía; preservar la función renal perioperatoria en pacientes ictéricos y en cirugía vascular mayor. [[K3 s. 332]]</li>
    <li><b>Preparado y dosis.</b> Solución al 10% o al 20% en agua. [[K3 s. 332]] Con PIC alta, 1 g/kg al inicio y después 0,1–0,2 g/kg. [[K3 s. 332]] Si la osmolalidad sérica supera 320 mOsm/kg, no se administran dosis adicionales por el riesgo de insuficiencia renal. [[K3 s. 332]]</li>
    <li><b>Cardiovascular.</b> El volumen circulante, la precarga y el gasto cardíaco aumentan al principio; en pacientes predispuestos puede desencadenarse insuficiencia cardíaca. [[K3 s. 332]]</li>
    <li><b>Renal.</b> La diuresis osmótica puede reducir el volumen intravascular; el flujo sanguíneo renal aumenta. [[K3 s. 332]]</li>
    <li><b>SNC.</b> La PIC disminuye de forma aguda; este efecto no se mantiene con la administración prolongada. [[K3 s. 332]] La velocidad de formación de LCR puede disminuir. [[K3 s. 332]] La respuesta alérgica es rara. [[K3 s. 332]]</li>
    <li><b>Cinética.</b> Se absorbe muy poco en el intestino; por vía IV se distribuye por todo el líquido extracelular. [[K3 s. 333]] Como no se reabsorbe, su semivida de eliminación es de 100 min; no se metaboliza de forma significativa. [[K3 s. 333]]</li>
  </ul>
  <div class="note plain"><b>Nota del Atlas.</b> El umbral de 320 mOsm/kg no constituye por sí solo un criterio absoluto para suspender el tratamiento; al administrar manitol también se vigilan la función renal y el estado volémico.</div>
</section>

<section class="wrap blk ders-sec" id="a22-ka">
  <h2>Inhibidor de la anhidrasa carbónica: acetazolamida</h2>
  <p class="intro">La acetazolamida es un diurético débil; se usa sobre todo en la profilaxis del mal de altura. [[K3 s. 333]] Inhibe de forma no competitiva la anhidrasa carbónica en el túbulo proximal. [[K3 s. 333]]</p>
  <div class="viz"><div class="viz-head"><h3>¿Qué ocurre con el H⁺ y el HCO₃⁻ cuando se inhibe la enzima?</h3></div><div data-viz="a22_ka"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Esquemático/cualitativo. [[K3 s. 333]]</p></div>
  <ul class="ozet">
    <li><b>Bioquímico.</b> La excreción de Na⁺ y agua aumenta ligeramente y crece la fuerza impulsora de la secreción de K⁺. [[K3 s. 333]] La orina es alcalina incluso con acidosis hiperclorémica. [[K3 s. 333]]</li>
    <li><b>Ojo.</b> Inhibe la producción de humor acuoso; el libro indica que se usa en colirio en el glaucoma. [[K3 s. 333]]</li>
    <li><b>Cinética.</b> Biodisponibilidad oral superior al 95%; se une en gran proporción a proteínas y se excreta sin cambios en la orina. [[K3 s. 333]]</li>
  </ul>
  <div class="note plain"><b>Nota del Atlas.</b> En el glaucoma la acetazolamida se administra por vía sistémica (oral); el inhibidor de la anhidrasa carbónica que se usa en colirio es la dorzolamida.</div>
</section>

<section class="wrap blk ders-sec" id="a22-p1">
  <h2>Part I · Verdadero/falso múltiple</h2><p>Evalúe cada afirmación de forma independiente y después compare su razonamiento con la explicación.</p>
  <div class="viz"><div data-viz="mtf" data-q="far22-1"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="far22-2"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="far22-3"></div></div>
</section>
<section class="wrap blk ders-sec" id="a22-p2">
  <h2>Part II · SOE 2</h2>
  <div class="card soe-soru"><span class="tag basic">Pregunta inicial</span><p><b>Un paciente que toma furosemida y bendroflumetiazida por insuficiencia cardíaca acude a cirugía. Explique los lugares de acción de estos fármacos y sus efectos adversos importantes para la anestesia.</b></p></div>
  <h3>Esquema de respuesta</h3><ol class="iskelet">
    <li>La tiazida inhibe la reabsorción de Na⁺/Cl⁻ en el túbulo distal inicial y el diurético del asa, en la rama ascendente gruesa. [[K3 s. 328]] [[K3 s. 330]]</li>
    <li>El Na⁺ que llega al túbulo distal se intercambia por K⁺ y H⁺: hipopotasemia y alcalosis hipoclorémica. [[K3 s. 328]] [[K3 s. 330]]</li>
    <li>La hipopotasemia puede prolongar el efecto de los relajantes musculares no despolarizantes; con digoxina pueden desencadenarse arritmias peligrosas. [[K3 s. 329–330]]</li>
    <li>Hiponatremia, hipomagnesemia; el Ca²⁺ aumenta con la tiazida y disminuye con el diurético del asa. [[K3 s. 329–330]]</li>
    <li>La glucosa y los lípidos pueden aumentar; la furosemida administrada rápidamente en dosis altas puede causar sordera. [[K3 s. 329–330]]</li>
    <li>La metolazona muestra un fuerte sinergismo con el diurético del asa; los AINE antagonizan a las tiazidas y el nivel de litio aumenta con el diurético del asa. [[K3 s. 328]] [[K3 s. 330–331]]</li>
  </ol>
  <div class="cols"><div class="note"><b>Dibuje.</b> Dibuje una nefrona y marque los lugares de acción de los grupos de diuréticos: túbulo proximal (acetazolamida), rama ascendente gruesa (diuréticos del asa), túbulo distal inicial (tiazida), túbulo distal (amilorida, espironolactona); el manitol se filtra por el glomérulo y no se reabsorbe en el túbulo. [[K3 s. 328–333]]</div>
  <div class="note plain"><b>Posibles preguntas adicionales.</b> ¿Por qué es limitada la diuresis que produce la espironolactona? ¿Por qué el manitol puede ser perjudicial en el traumatismo craneoencefálico? ¿Cómo actúa la acetazolamida en el mal de altura? [[K3 s. 331–333]]</div></div>
</section>
<section class="wrap blk ders-sec" id="a22-ozet">
  <h2>Resumen</h2><ul class="ozet">
    <li>Las tiazidas inhiben la reabsorción de Na⁺/Cl⁻ en el túbulo distal inicial y los diuréticos del asa, en la rama ascendente gruesa; ambos producen alcalosis hipopotasémica e hipoclorémica. [[K3 s. 328]] [[K3 s. 330]]</li>
    <li>Los dos grupos tienen efectos opuestos sobre el Ca²⁺ y el flujo sanguíneo renal. [[K3 s. 329–330]]</li>
    <li>La amilorida y la espironolactona son diuréticos débiles que retienen K⁺; la espironolactona es antiandrogénica. [[K3 s. 331–332]]</li>
    <li>El manitol se filtra y no se reabsorbe; con la barrera hematoencefálica íntegra atrae agua del cerebro. [[K3 s. 332]]</li>
    <li>La acetazolamida reduce la excreción de H⁺: orina alcalina, acidosis metabólica. [[K3 s. 333]]</li>
  </ul>
  <div data-viz="tamam" data-modul="farmakoloji" data-bolum="22"></div>
  <nav class="ders-gec" aria-label="Entre lecciones"><a href="#/dersler/farmakoloji/21b">← 21b · Coloides, bicarbonato, minerales y nutrición</a><a href="#/dersler/farmakoloji/23a">Siguiente: 23a · Bacterias y principios del tratamiento antibiótico →</a></nav>
</section>`,
};
