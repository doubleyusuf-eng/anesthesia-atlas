VERI.sorular = VERI.sorular || {};
VERI.sorular['far14b-1'] = {
  no: 1, kok: 'Perfil de receptores y efectos sistémicos de los betabloqueantes', kagit: 'Paper A · Farmacología', kaynak: '[[K3 s. 229–231]]',
  onermeler: [
    { t: 'El atenolol preserva los receptores β₂ incluso a dosis altas.', d: false, n: 'A dosis altas, también los fármacos cardioselectivos pueden producir antagonismo β₂. [[K3 s. 229]]' },
    { t: 'La actividad agonista parcial puede ejercer un efecto simpaticomimético con concentraciones bajas de catecolaminas.', d: true, n: 'Con tono bajo cabe esperar una estimulación parcial; con tono alto, un efecto antagonista. [[K3 s. 230]]' },
    { t: 'El bloqueo β acorta el tiempo de conducción en el nodo AV.', d: false, n: 'El tiempo de conducción en el nodo AV se prolonga. [[K3 s. 230]]' },
    { t: 'La bradicardia deja más tiempo para la perfusión coronaria diastólica.', d: true, n: 'La mayor duración de la perfusión diastólica aumenta el aporte de oxígeno. [[K3 s. 230]]' },
    { t: 'El bloqueo β₁ yuxtaglomerular aumenta la liberación de renina.', d: false, n: 'La liberación de renina disminuye y, a continuación, se atenúan los efectos de la angiotensina II. [[K3 s. 231]]' },
  ],
};
VERI.sorular['far14b-2'] = {
  no: 2, kok: 'Cinética y administración de los fármacos cardioselectivos', kagit: 'Paper A · Farmacología', kaynak: '[[K3 s. 232–234]]',
  onermeler: [
    { t: 'El metabolito activo del acebutolol es menos cardioselectivo que el fármaco original.', d: true, n: 'El metabolito es menos cardioselectivo y tiene una semivida más larga. [[K3 s. 232]]' },
    { t: 'El atenolol se elimina en gran parte por metabolismo hepático.', d: false, n: 'El atenolol se excreta por la orina sin metabolismo significativo. [[K3 s. 232]]' },
    { t: 'La presentación de esmolol con 2,5 g en 10 ml se diluye antes de la perfusión.', d: true, n: 'Esta presentación se diluye y se administra en perfusión de 50–200 μg.kg⁻¹.min⁻¹. [[K3 s. 233]]' },
    { t: 'Las esterasas eritrocitarias son responsables de la hidrólisis del esmolol.', d: true, n: 'Las esterasas eritrocitarias degradan el esmolol con rapidez. [[K3 s. 234]]' },
    { t: 'La administración continuada reduce la biodisponibilidad oral del metoprolol.', d: false, n: 'Con la administración continuada, la biodisponibilidad oral pasa del 50% al 70%. [[K3 s. 234]]' },
  ],
};
VERI.sorular['far14b-3'] = {
  no: 3, kok: 'Propranolol, sotalol y labetalol', kagit: 'Paper A · Farmacología', kaynak: '[[K3 s. 234–236]]',
  onermeler: [
    { t: 'El isómero S del propranolol impide la conversión periférica de T₄ en T₃.', d: false, n: 'De este efecto es responsable el isómero R. [[K3 s. 234]]' },
    { t: 'La heparina puede reducir la unión del propranolol a proteínas.', d: true, n: 'El alto grado de unión del propranolol a proteínas puede disminuir en presencia de heparina. [[K3 s. 235]]' },
    { t: 'El isómero L del sotalol muestra actividad de clase II y de clase III.', d: true, n: 'El isómero D aporta el efecto de clase III, mientras que el isómero L también produce bloqueo β. [[K3 s. 235]]' },
    { t: 'Con sotalol, el riesgo de torsades de pointes aumenta cuando se prolonga el QT.', d: true, n: 'Esta arritmia es más frecuente con la prolongación del QT, las dosis altas y los desequilibrios electrolíticos. [[K3 s. 235]]' },
    { t: 'Con el labetalol, el predominio del bloqueo β sobre el α₁ es mayor por vía IV que por vía oral.', d: true, n: 'La relación de efectos α₁:β es 1:3 por vía oral y 1:7 por vía IV. [[K3 s. 235]]' },
  ],
};

const A14B_NAV = [
  ['profil', 'Perfil de receptores'], ['sistem', 'Efectos en órganos'], ['kinetik', 'Cinética'],
  ['selektif', 'Fármacos cardioselectivos'], ['rasemik', 'Propranolol y sotalol'], ['kombine', 'Labetalol'],
  ['p1', 'Part I'], ['p2', 'Part II'], ['ozet', 'Resumen'],
];

const A14B_PROFIL = [
  ['Atenolol y esmolol', '++', '−', '−'], ['Metoprolol', '++', '−', '+'],
  ['Acebutolol', '+', '+', '+'], ['Pindolol', '−', '++', '+'], ['Propranolol', '−', '−', '++'],
  ['Sotalol', '−', '−', '−'], ['Timolol', '−', '+', '+'], ['Labetalol', '−', '±', '+'],
];
const A14B_KINETIK = [
  ['Acebutolol', '++', '6', 'Metabolismo hepático y excreción renal', 'Sí'],
  ['Atenolol', '+', '7', 'Renal', 'No'], ['Esmolol', '+++', '0.15', 'Hidrólisis¹', 'No'],
  ['Metoprolol', '+++', '3–7', 'Metabolismo hepático', 'No'],
  ['Oxprenolol', '+++', '2', 'Metabolismo hepático', 'No'], ['Pindolol', '++', '4', 'Metabolismo hepático', 'No'],
  ['Propranolol', '+++', '4', 'Metabolismo hepático', 'Sí'], ['Sotalol', '+', '15', 'Renal', 'No'],
  ['Timolol', '+++', '4', 'Metabolismo hepático y excreción renal', 'No'], ['Labetalol', '+++', '5', 'Metabolismo hepático', 'No'],
];

SAYFALAR['dersler/farmakoloji/14b'] = {
  grup: 'dersler', eyebrow: 'Farmacología · Parte 3 · Capítulo 14 · Lección 14b', baslik: 'Antagonistas de los adrenoceptores β',
  lede: 'En la angina, la disminución de la frecuencia cardiaca y la menor contractilidad mejoran el equilibrio entre el aporte y la demanda de oxígeno del miocardio. [[K3 s. 230]] Si la función ventricular es mala, el mismo bloqueo puede desencadenar insuficiencia cardiaca. [[K3 s. 229–230]]',
  html: `
<nav class="wrap ders-nav" aria-label="En esta lección">${A14B_NAV.map(([id, ad], i) => `<button type="button" data-scroll="a14b-${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>
<section class="wrap blk ders-sec" id="a14b-profil">
  <h2>Perfil de receptores</h2>
  <p class="intro">Todos los betabloqueantes son antagonistas competitivos. [[K3 s. 229]] Las diferencias entre ellos las determinan la selectividad por el receptor, la actividad simpaticomimética intrínseca y la estabilización de membrana. [[K3 s. 229]]</p>
  <div class="viz"><div class="viz-head"><h3>¿Cuándo cambia de sentido el efecto de un agonista parcial?</h3></div><div data-viz="a14b_tonus"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Esquemático/cualitativo · El color dorado representa la catecolamina y el verde, el agonista parcial. Compare los arcos situados bajo el receptor. [[K3 s. 230]]</p></div>
  <p>Aunque un agonista parcial se una con afinidad suficiente, no alcanza la respuesta máxima de un agonista completo. [[K3 s. 230]] En teoría, en pacientes con insuficiencia cardiaca leve es menos probable que estos fármacos provoquen bradicardia o precipiten una descompensación cardiaca. [[K3 s. 230]] En la insuficiencia grave no deben usarse, porque reducirían aún más el gasto cardiaco. [[K3 s. 230]]</p>
  <div class="tbl-wrap a14b-tablo"><table class="tbl"><caption>Perfiles según la selectividad β₁ · − ausente, + y ++ grado creciente, ± signo del libro [[K3 s. 230]]</caption><thead><tr><th>Fármaco</th><th>Selectividad β₁</th><th>Agonismo parcial</th><th>Estabilización de membrana</th></tr></thead><tbody>
  ${A14B_PROFIL.map(([ad, b, isa, ms]) => `<tr><th scope="row">${ad}</th><td data-label="Selectividad β₁">${b}</td><td data-label="Agonismo parcial">${isa}</td><td data-label="Estabilización de membrana"><span>${ms} [[K3 s. 230]]</span></td></tr>`).join('')}
  </tbody></table></div>
  <div class="note"><b>Nota del Atlas.</b> El libro indica ambas actividades con «+» en el timolol. El timolol no tiene actividad simpaticomimética intrínseca ni estabilizadora de membrana clínicamente relevante.</div>
  <ul class="ozet">
    <li><b>Selectividad.</b> En el paciente adecuado, el beneficio procede del bloqueo β₁, mientras que el bloqueo β₂ origina efectos indeseados. [[K3 s. 229]] El atenolol, el metoprolol y el esmolol son relativamente cardioselectivos, pero a dosis altas también pueden bloquear los receptores β₂. [[K3 s. 229]]</li>
    <li><b>Dosis y duración.</b> La estabilización de membrana requiere dosis superiores a las que se alcanzan in vivo, por lo que su importancia clínica probablemente es escasa. [[K3 s. 230]] En el tratamiento prolongado puede aumentar el número de adrenoceptores β. [[K3 s. 229]]</li>
  </ul>
</section>
<section class="wrap blk ders-sec" id="a14b-sistem">
  <h2>Equilibrio de oxígeno en el corazón y otros efectos en órganos</h2>
  <p class="intro">El efecto cronotrópico negativo aumenta el aporte de oxígeno y el efecto inotrópico negativo reduce la demanda. [[K3 s. 230]]</p>
  <div class="viz"><div class="viz-head"><h3>De la perfusión coronaria al equilibrio de oxígeno</h3></div><div data-viz="a14b_denge"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Esquemático/cualitativo · Efectos favorables y contrarios en el miocardio. [[K3 s. 230]]</p></div>
  <p>El automatismo del nodo sinoauricular disminuye y el tiempo de conducción AV se prolonga. [[K3 s. 230]] Aunque la prolongación de la eyección sistólica, la dilatación ventricular y el aumento de la resistencia coronaria alteren desfavorablemente el equilibrio, el efecto global es beneficioso en la angina y en torno al infarto. [[K3 s. 230]] Si la función ventricular es mala, todos los betabloqueantes pueden desencadenar una insuficiencia grave, por lo que exigen mucha precaución. [[K3 s. 229–230]]</p>
  <h3>¿En qué situaciones se utilizan?</h3>
  <ul class="ozet">
    <li><b>Corazón y circulación.</b> La hipertensión, la angina y el periodo en torno al infarto de miocardio son indicaciones habituales. [[K3 s. 229]] Como antiarrítmicos de clase II se emplean sobre todo en arritmias asociadas a concentraciones altas de catecolaminas. [[K3 s. 230–231]]</li>
    <li><b>Taquicardia y espasmo.</b> En el feocromocitoma evitan la taquicardia refleja del bloqueo α y, en la miocardiopatía hipertrófica obstructiva, controlan el espasmo infundibular. [[K3 s. 229]] El esmolol se usa para atenuar la respuesta a la laringoscopia y a la extubación. [[K3 s. 229]]</li>
    <li><b>Otros usos.</b> En el hipertiroidismo se emplea propranolol y, en el glaucoma, un betabloqueante tópico. [[K3 s. 229]] La profilaxis de la migraña y la ansiedad asociada a concentraciones altas de catecolaminas son también indicaciones. [[K3 s. 229]]</li>
  </ul>
  <h3>Efectos por sistemas</h3>
  <dl class="a14b-profil">
    <dt>Presión arterial y circulación periférica</dt><dd>El mecanismo del control de la presión no se conoce por completo; probablemente intervienen la disminución de la frecuencia cardiaca y del gasto cardiaco y la inhibición del sistema renina–angiotensina. [[K3 s. 231]] El bloqueo β₁ yuxtaglomerular reduce la renina y, con ello, la vasoconstricción dependiente de la angiotensina II y la producción de aldosterona. [[K3 s. 231]]</dd>
    <dd>Los barorreceptores pueden reajustarse a una presión más baja y algunos fármacos pueden tener acción central. [[K3 s. 231]] El libro indica que los receptores β₂ presinápticos podrían suprimir la liberación de noradrenalina. [[K3 s. 231]] El efecto hipertensor de la vasoconstricción debida al bloqueo β₂ periférico parece pequeño, pero la circulación puede alterarse y las manos pueden enfriarse. [[K3 s. 231]]</dd>
    <dd><div class="note"><b>Nota del Atlas.</b> El libro atribuye la menor liberación de noradrenalina al receptor β₂ presináptico. La estimulación β₂ presináptica facilita la liberación y el bloqueo reduce ese efecto facilitador.</div></dd>
    <dt>Bronquios</dt><dd>Con dosis suficientes, cualquier betabloqueante desencadena broncoespasmo por antagonismo β₂. [[K3 s. 231]] En el asma se prefiere atenolol, esmolol o metoprolol, aunque se requiere mucha precaución. [[K3 s. 231]]</dd>
    <dt>Glucosa y lípidos</dt><dd>En el control de la glucemia participan el hígado, el páncreas, el tejido adiposo, los receptores α y β, la insulina, el glucagón y las catecolaminas. [[K3 s. 231]] El bloqueo no selectivo puede aumentar la glucemia en reposo en diabéticos hipertensos y atenuar la respuesta normal al ejercicio y a la hipoglucemia. [[K3 s. 231]]</dd>
    <dd>El libro indica que los fármacos no selectivos no deben usarse junto con hipoglucemiantes. [[K3 s. 231]] El bloqueo β puede enmascarar los signos de hipoglucemia, aumentar los triglicéridos y reducir las lipoproteínas de alta densidad. [[K3 s. 231]]</dd>
    <dt>Cerebro, ojo y aparato digestivo</dt><dd>Con metoprolol y propranolol, que son lipofílicos, son más probables la depresión, las alucinaciones, las pesadillas, la paranoia y la fatiga. [[K3 s. 231]] La presión intraocular desciende, probablemente por una menor producción de humor acuoso. [[K3 s. 231]] Pueden aparecer sequedad de boca y molestias gastrointestinales. [[K3 s. 231]]</dd>
  </dl>

</section>
<section class="wrap blk ders-sec" id="a14b-kinetik">
  <h2>De la absorción a la eliminación</h2>
  <p class="intro">La liposolubilidad es la base de las diferencias entre los betabloqueantes en la absorción intestinal, el metabolismo hepático y el paso al cerebro. [[K3 s. 231]]</p>
  <div class="viz"><div class="viz-head"><h3>¿En qué fármacos difieren la absorción y la biodisponibilidad oral?</h3></div><div data-viz="a14b_kinetik"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Sobre la recta discontinua, la absorción y la biodisponibilidad oral son iguales. [[K3 s. 233]]</p></div>
  <p>Los fármacos poco liposolubles, como el atenolol, se absorben poco en el intestino, su metabolismo hepático es limitado y pasan a la orina en su mayor parte sin cambios. [[K3 s. 231]] Los fármacos lipofílicos se absorben bien, se metabolizan ampliamente en el hígado y, por su semivida más corta, se administran con mayor frecuencia. [[K3 s. 231]] Su paso por la barrera hematoencefálica puede causar sedación y pesadillas, y la unión a proteínas varía entre los fármacos. [[K3 s. 231]]</p>
  <div class="tbl-wrap a14b-tablo"><table class="tbl"><caption>Eliminación y metabolitos activos [[K3 s. 233]]</caption><thead><tr><th>Fármaco</th><th>Liposolubilidad</th><th>Semivida (horas)</th><th>Vía de aclaramiento</th><th>Metabolito activo</th></tr></thead><tbody>
  ${A14B_KINETIK.map(([ad, lipit, omur, yol, aktif]) => `<tr><th scope="row">${ad}</th><td data-label="Liposolubilidad">${lipit}</td><td data-label="Semivida (horas)">${omur}</td><td data-label="Vía de aclaramiento">${yol}</td><td data-label="Metabolito activo"><span>${aktif} [[K3 s. 233]]</span></td></tr>`).join('')}
  </tbody></table></div>
  <p>¹ La tabla denomina el aclaramiento del esmolol «hidrólisis plasmática». [[K3 s. 233]] El texto principal indica que el lugar de degradación es el eritrocito y la enzima, la esterasa eritrocitaria. [[K3 s. 234]]</p>
</section>
<section class="wrap blk ders-sec" id="a14b-selektif">
  <h2>Fármacos cardioselectivos</h2>
  <p class="intro">El acebutolol se usa solo por vía oral y el esmolol, solo por vía intravenosa. [[K3 s. 232–234]] El efecto del esmolol comienza y termina con rapidez. [[K3 s. 233]]</p>
  <div class="tbl-wrap a14b-tablo"><table class="tbl"><caption>Presentaciones de esmolol y administración [[K3 s. 233]]</caption><thead><tr><th>Cantidad en 10 ml</th><th>Administración</th></tr></thead><tbody><tr><th scope="row">2,5 g</th><td data-label="Administración">Perfusión tras dilución, 50–200 μg.kg⁻¹.min⁻¹.</td></tr><tr><th scope="row">100 mg</th><td data-label="Administración">Bolos de 10 mg titulados según el efecto.</td></tr></tbody></table></div>
  <div class="viz"><div class="viz-head"><h3>¿Cuánto esmolol queda tras una semivida?</h3></div><div data-viz="a14b_esmolol"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">La curva es el modelo matemático de la eliminación tras una dosis única. Se ha usado la semivida del texto principal. [[K3 s. 234]]</p></div>
  <p>El esmolol se usa en el tratamiento a corto plazo de la taquicardia y la hipertensión perioperatorias y en la taquicardia supraventricular aguda. [[K3 s. 233]]</p>
  <h3>Esmolol</h3><ul class="ozet">
    <li>A pesar de su elevada lipofilia y de su selectividad β₁, no tiene actividad simpaticomimética intrínseca ni efecto estabilizador de membrana. [[K3 s. 233]] Su unión a proteínas es del 60% y su volumen de distribución, de 3,5 l.kg⁻¹. [[K3 s. 234]]</li>
    <li>Las esterasas eritrocitarias forman principalmente un metabolito ácido inactivo de semivida larga y alcohol metílico. [[K3 s. 234]] La hidrólisis rápida limita la semivida del esmolol a 10 minutos. [[K3 s. 234]]</li>
    <li>Su corta duración de acción limita la insuficiencia cardiaca y el broncoespasmo que puede desencadenar. [[K3 s. 234]] Irrita las venas y la extravasación puede causar necrosis tisular. [[K3 s. 234]]</li>
    <li>El libro señala que, como la esterasa que degrada el esmolol es distinta de la colinesterasa plasmática, no se prolonga el efecto de la succinilcolina. [[K3 s. 234]]</li>
  </ul>
  <div class="note"><b>Nota del Atlas.</b> El libro afirma que el esmolol no prolonga el efecto de la succinilcolina. Con el uso conjunto, el bloqueo neuromuscular producido por la succinilcolina puede prolongarse.</div>
  <h3>Acebutolol</h3><ul class="ozet">
    <li>Es relativamente selectivo para los receptores β₁ y muestra agonismo parcial limitado y cierta estabilización de membrana. [[K3 s. 232]] La dosis oral del adulto es de 400 mg dos veces al día y, si es necesario, un máximo de 1,2 g.día⁻¹. [[K3 s. 232]]</li>
    <li>Su lipofilia moderada-alta permite una buena absorción, pero por un marcado efecto de primer paso su biodisponibilidad es del 40%. [[K3 s. 232]] No atraviesa de forma apreciable la barrera hematoencefálica. [[K3 s. 232]]</li>
    <li>El metabolito activo formado en el hígado (con la grafía «diacetol» del libro) tiene una semivida más larga y menor cardioselectividad. [[K3 s. 232]] Ambos se excretan por la bilis y pueden entrar en la circulación enterohepática. [[K3 s. 232]] Como también se excretan por la orina, debe reducirse la dosis cuando la función renal está alterada. [[K3 s. 232]]</li>
  </ul>
  <h3>Atenolol</h3><ul class="ozet">
    <li><b>Presentación.</b> Comprimidos de 25–100 mg, jarabe de 5 mg.ml⁻¹ y solución IV incolora con 5 mg en 10 ml. [[K3 s. 232]]</li>
    <li><b>Dosis.</b> Por vía oral, 50–100 mg.día⁻¹, o 2,5 mg por vía IV lenta. [[K3 s. 232]] Se puede repetir la dosis IV hasta un total de 10 mg y después iniciar la perfusión. [[K3 s. 232]]</li>
    <li><b>Cinética.</b> La absorción es incompleta, el metabolismo es insignificante, la biodisponibilidad oral es del 45% y la unión a proteínas, del 5%. [[K3 s. 232]] Como se excreta sin cambios por la orina, debe reducirse la dosis cuando la función renal está alterada. [[K3 s. 232]] Su efecto parece más prolongado de lo que cabría esperar de una semivida de 7 horas. [[K3 s. 232]]</li>
  </ul>
  <h3>Metoprolol</h3><ul class="ozet">
    <li><b>Uso.</b> No tiene actividad agonista parcial. [[K3 s. 234]] Su uso precoz en el infarto reduce el tamaño del infarto y la frecuencia de fibrilación ventricular. [[K3 s. 234]] Se emplea en la hipertensión, como tratamiento adyuvante en la tirotoxicosis y en la profilaxis de la migraña. [[K3 s. 234]]</li>
    <li><b>Dosis.</b> 50–200 mg al día; en arritmias o infarto pueden administrarse como máximo 5 mg IV. [[K3 s. 234]]</li>
    <li><b>Cinética.</b> El texto principal describe una absorción rápida y completa. [[K3 s. 234]] El efecto de primer paso limita la biodisponibilidad oral al 50%. Esta aumenta al 70% con la administración continuada y aumenta con los alimentos. [[K3 s. 234]]</li>
    <li>Las diferencias genéticas entre hidroxiladores rápidos y lentos pueden dar perfiles de semivida de 3 y 7 horas. [[K3 s. 233–234]] Gracias a su lipofilia pasa al cerebro y a la leche materna, y su unión a las proteínas plasmáticas es del 20%. [[K3 s. 234]]</li>
  </ul>
</section>
<section class="wrap blk ders-sec" id="a14b-rasemik">
  <h2>Propranolol y sotalol</h2>
  <p class="intro">Ambos fármacos son betabloqueantes no selectivos, no muestran agonismo parcial y se presentan como mezcla racémica. [[K3 s. 234–235]]</p>
  <div class="tbl-wrap a14b-tablo"><table class="tbl"><caption>Isómeros de los betabloqueantes racémicos [[K3 s. 234–235]]</caption><thead><tr><th>Fármaco</th><th>Isómero</th><th>Efecto</th></tr></thead><tbody><tr><th scope="row">Propranolol</th><td data-label="Isómero">S</td><td data-label="Efecto">La mayoría de los efectos del fármaco.</td></tr><tr><th scope="row">Propranolol</th><td data-label="Isómero">R</td><td data-label="Efecto">Inhibición de la conversión periférica de T₄ en T₃.</td></tr><tr><th scope="row">Sotalol</th><td data-label="Isómero">D</td><td data-label="Efecto">Efecto antiarrítmico de clase III.</td></tr><tr><th scope="row">Sotalol</th><td data-label="Isómero">L</td><td data-label="Efecto">Efectos de clase III y de clase II (bloqueo β).</td></tr></tbody></table></div>
  <div class="viz"><div class="viz-head"><h3>¿A qué isómero se debe cada efecto?</h3></div><div data-viz="a14b_izomer"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Esquemático/cualitativo · Los símbolos representan cuatro grupos distintos. Cuando los centros se superponen, compare la dirección de las cuñas sólidas que se proyectan hacia delante. [[K3 s. 234–235]]</p></div>
  <p>A concentraciones terapéuticas, el propranolol muestra todos los efectos sistémicos del grupo. [[K3 s. 234]] Se prefiere en la tirotoxicosis porque inhibe tanto la acción de las hormonas tiroideas como la conversión periférica de T₄ en T₃. [[K3 s. 234]]</p>
  <h3>Propranolol</h3><ul class="ozet">
    <li><b>Otros usos.</b> Hipertensión, angina, temblor esencial y profilaxis de la migraña. [[K3 s. 234]]</li>
    <li><b>Dosis.</b> Por vía IV, dosis de 0,5 mg tituladas según el efecto hasta 10 mg. [[K3 s. 234]] La dosis oral es de 160–320 mg al día; en la tirotoxicosis pueden necesitarse dosis mayores por el aumento del aclaramiento. [[K3 s. 234]]</li>
    <li><b>Cinética.</b> Se absorbe bien por su lipofilia, pero un intenso efecto de primer paso reduce la biodisponibilidad al 30%. [[K3 s. 234]] La heparina puede reducir su elevada unión a proteínas. [[K3 s. 235]]</li>
    <li>El hígado metaboliza el isómero R más rápido que el S, y el 4-hidroxipropranolol es parcialmente activo. [[K3 s. 235]] Aunque la eliminación es hepática, en la insuficiencia renal se altera por un mecanismo desconocido. [[K3 s. 235]] Su efecto es más prolongado de lo que cabría esperar de una semivida de 4 horas. [[K3 s. 235]]</li>
  </ul>
  <h3>Sotalol</h3><ul class="ozet">
    <li><b>Control del ritmo.</b> Se usa en las taquiarritmias ventriculares y en la profilaxis de la taquicardia supraventricular paroxística tras la cardioversión con corriente continua. [[K3 s. 235]] Si reaparece la fibrilación auricular tras recuperar el ritmo sinusal, también se controla bien la frecuencia ventricular. [[K3 s. 235]]</li>
    <li><b>Límite de uso.</b> El Comité de Seguridad de los Medicamentos, citado en el libro, indica que el sotalol no debe usarse en la angina, la hipertensión, la tirotoxicosis ni en torno al infarto. [[K3 s. 235]]</li>
    <li><b>Dosis.</b> Por vía oral, 80–160 mg dos veces al día, o por vía IV, 50–100 mg en 20 minutos. [[K3 s. 235]]</li>
    <li><b>Efectos adversos.</b> El riesgo más grave son las torsades de pointes, que aparecen en menos del 2% de los pacientes tratados por taquicardia ventricular sostenida o fibrilación ventricular. [[K3 s. 235]] Las dosis altas, el QT largo y los desequilibrios electrolíticos aumentan el riesgo. [[K3 s. 235]] También puede desencadenar insuficiencia cardiaca. [[K3 s. 235]]</li>
    <li><b>Cinética.</b> En la tabla, la absorción y la biodisponibilidad son del 85% cada una. [[K3 s. 233]] En el texto principal, la absorción es completa y la biodisponibilidad oral supera el 90%. [[K3 s. 235]] No se une a proteínas ni se metaboliza; aproximadamente el 90% se excreta sin cambios por la orina y el resto, por la bilis. [[K3 s. 235]] Su aclaramiento disminuye notablemente en la disfunción renal. [[K3 s. 235]]</li>
  </ul>
</section>
<section class="wrap blk ders-sec" id="a14b-kombine">
  <h2>Bloqueo α y β combinado con labetalol</h2>
  <p class="intro">El labetalol bloquea de forma selectiva los receptores α₁ y de forma no selectiva los receptores β. [[K3 s. 235]] Los cuatro estereoisómeros, originados por dos centros asimétricos, se hallan en proporciones iguales. [[K3 s. 235]] El efecto α₁ probablemente lo aporta el isómero SR y el bloqueo β, el isómero RR. [[K3 s. 235]]</p>
  <div class="viz"><div class="viz-head"><h3>¿Cómo modifica la vía de administración la relación de bloqueo?</h3></div><div data-viz="a14b_labetalol"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Las líneas discontinuas indican el diámetro inicial del vaso. Los puntos inferiores comparan el bloqueo relativo por la misma vía de administración. [[K3 s. 235]]</p></div>
  <p>El bloqueo α₁ dilata los vasos periféricos, mientras que el bloqueo β evita la taquicardia refleja. [[K3 s. 236]] Disminuyen la poscarga y la demanda de oxígeno del miocardio, lo que resulta beneficioso en la angina. [[K3 s. 236]]</p>
  <ul class="ozet">
    <li><b>IV.</b> La solución incolora contiene 5 mg.ml⁻¹ de labetalol. [[K3 s. 236]] En las crisis hipertensivas y para facilitar la hipotensión durante la anestesia, se titulan dosis IV de 5–20 mg hasta un total de 200 mg. [[K3 s. 236]]</li>
    <li><b>Oral.</b> Sus comprimidos de 50–400 mg se usan en la hipertensión acompañada de angina y en la hipertensión del embarazo. [[K3 s. 236]] Se administran 100–800 mg dos veces al día y la dosis diaria puede elevarse hasta un máximo de 2,4 g. [[K3 s. 236]]</li>
    <li><b>Cinética.</b> Aunque se absorbe bien, por un marcado primer paso hepático su biodisponibilidad oral es del 25%. [[K3 s. 236]] Puede aumentar notablemente con la edad y con los alimentos. [[K3 s. 236]] Se une en un 50% a las proteínas y se transforma en el hígado en varios conjugados inactivos. [[K3 s. 236]]</li>
  </ul>
</section>
<section class="wrap blk ders-sec" id="a14b-p1">
  <h2>Part I · Verdadero/Falso múltiple</h2><p>Responda cada afirmación de forma independiente.</p>
  <div class="viz"><div data-viz="mtf" data-q="far14b-1"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="far14b-2"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="far14b-3"></div></div>
</section>
<section class="wrap blk ders-sec" id="a14b-p2">
  <h2>Part II · SOE 2 (farmacología)</h2>
  <div class="card soe-soru"><span class="tag basic">Pregunta inicial</span><p><b>Explique el efecto del esmolol en la taquicardia y la hipertensión perioperatorias, sus formas de administración y por qué su efecto es breve. ¿Cómo se distinguen los efectos del labetalol sobre los vasos y sobre el corazón?</b></p></div>
  <h3>Esquema de respuesta</h3><ol class="iskelet">
    <li>El esmolol es relativamente selectivo para los receptores β₁. [[K3 s. 233]] El bloqueo β reduce el automatismo sinoauricular y la contractilidad, y prolonga el tiempo de conducción AV. [[K3 s. 230]]</li>
    <li>Por su efecto de inicio y fin rápidos, se usa en el tratamiento a corto plazo de la taquicardia y la hipertensión perioperatorias. [[K3 s. 233]]</li>
    <li>La presentación con 2,5 g en 10 ml se diluye y se administra en perfusión de 50–200 μg.kg⁻¹.min⁻¹. [[K3 s. 233]] La presentación con 100 mg en 10 ml se titula con bolos de 10 mg. [[K3 s. 233]]</li>
    <li>Las esterasas eritrocitarias producen una hidrólisis rápida; la semivida es de 10 minutos. [[K3 s. 234]]</li>
    <li>El labetalol produce vasodilatación por bloqueo α₁ periférico y evita la taquicardia refleja con el bloqueo β, de modo que disminuyen la poscarga y la demanda de oxígeno del miocardio. [[K3 s. 236]]</li>
  </ol>
  <div class="cols"><div class="note"><b>Dibuje.</b> Trace el camino desde las dos presentaciones IV del esmolol hasta la perfusión y el bolo, y añada al lado la hidrólisis en el eritrocito. [[K3 s. 233–234]] Para el labetalol, relacione el bloqueo α₁ con el diámetro del vaso y el bloqueo β con la taquicardia refleja. [[K3 s. 236]]</div>
  <div class="note plain"><b>Posibles preguntas adicionales.</b> ¿Por qué la cardioselectividad no ofrece una garantía absoluta en el asma? [[K3 s. 229–231]] ¿Qué puede causar la extravasación del esmolol? [[K3 s. 234]] ¿Cómo cambia la relación α₁:β del labetalol según la vía de administración? [[K3 s. 235]]</div></div>
</section>
<section class="wrap blk ders-sec" id="a14b-ozet">
  <h2>Resumen</h2><ul class="ozet">
    <li>Un agonista parcial puede mostrar efecto estimulante con tono simpático bajo y efecto antagonista con tono alto. [[K3 s. 230]]</li>
    <li>En la angina, el descenso de la frecuencia prolonga el tiempo de perfusión y la menor contractilidad reduce la demanda de oxígeno. [[K3 s. 230]]</li>
    <li>El atenolol se excreta sin cambios por la orina. [[K3 s. 232]] El esmolol se hidroliza con rapidez por las esterasas eritrocitarias. [[K3 s. 234]]</li>
    <li>El isómero R del propranolol impide la conversión periférica de T₄ en T₃. [[K3 s. 234]] El isómero L del sotalol tiene efecto de clase II y III. [[K3 s. 235]]</li>
    <li>En el labetalol, la relación de bloqueo α₁:β es 1:3 por vía oral y 1:7 por vía IV. [[K3 s. 235]]</li>
  </ul>
  <div data-viz="tamam" data-modul="farmakoloji" data-bolum="14b"></div>
  <nav class="ders-gec" aria-label="Entre lecciones"><a href="#/dersler/farmakoloji/14a">← 14a · Antagonistas de los adrenoceptores α</a><a href="#/dersler/farmakoloji/15a">Siguiente: 15a · Arritmias, clasificación y fármacos para las taquiarritmias supraventriculares →</a></nav>
</section>
`,
};
