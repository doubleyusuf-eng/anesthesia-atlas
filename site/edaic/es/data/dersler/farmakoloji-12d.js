VERI.sorular = VERI.sorular || {};
VERI.sorular['far12d-1'] = {
  no: 1, kok: 'Edrofonio y neostigmina', kagit: 'Paper A · Farmacología', kaynak: '[[K3 s. 199–202]]',
  onermeler: [
    { t: 'El edrofonio forma un enlace covalente con la AChE.', d: false, n: 'No se forma un verdadero enlace covalente; el enlace de hidrógeno del grupo hidroxilo estabiliza el complejo y la acetilcolina puede competir por la enzima. [[K3 s. 199–200]]' },
    { t: 'El edrofonio también aumenta la liberación de acetilcolina.', d: true, n: 'El edrofonio enlentece la hidrólisis de la acetilcolina y además aumenta su liberación. [[K3 s. 199–200]]' },
    { t: 'El efecto del edrofonio se inicia más tarde que el de la neostigmina.', d: false, n: 'El inicio de acción del edrofonio es más rápido que el de la neostigmina. [[K3 s. 200]]' },
    { t: 'La neostigmina puede prolongar el efecto de la succinilcolina.', d: true, n: 'La neostigmina también inhibe la colinesterasa plasmática. [[K3 s. 200]]' },
    { t: 'La neostigmina tiene una biodisponibilidad oral alta.', d: false, n: 'Como la neostigmina se absorbe mal en el intestino, su biodisponibilidad oral es baja. [[K3 s. 202]]' }
  ]
};
VERI.sorular['far12d-2'] = {
  no: 2, kok: 'Carbamatos y compuestos organofosforados', kagit: 'Paper A · Farmacología', kaynak: '[[K3 s. 200–203]]',
  onermeler: [
    { t: 'La AChE carbamilada se hidroliza más lentamente que la AChE acetilada.', d: true, n: 'La enzima carbamilada permanece inactiva durante más tiempo. [[K3 s. 200]]' },
    { t: 'El efecto de la piridostigmina dura más que el de la neostigmina.', d: true, n: 'Su efecto más prolongado y sus menores efectos autonómicos explican que se prefiera la piridostigmina en la miastenia gravis. [[K3 s. 202]]' },
    { t: 'La fisostigmina es una amina cuaternaria.', d: false, n: 'La fisostigmina es una amina terciaria y atraviesa la barrera hematoencefálica. [[K3 s. 202]]' },
    { t: 'Los compuestos organofosforados fosforilan el sitio aniónico de la AChE.', d: false, n: 'Se fosforila el sitio esterático de la enzima. [[K3 s. 202]]' },
    { t: 'La pralidoxima reactiva la AChE fosforilada.', d: true, n: 'La pralidoxima favorece la hidrólisis del complejo. [[K3 s. 203]]' }
  ]
};
VERI.sorular['far12d-3'] = {
  no: 3, kok: 'Selectividad, dosis y eliminación del sugammadex', kagit: 'Paper A · Farmacología', kaynak: '[[K3 s. 203–204]]',
  onermeler: [
    { t: 'El sugammadex es una β-ciclodextrina.', d: false, n: 'El sugammadex pertenece a la familia de las γ-ciclodextrinas, formadas por ocho unidades de azúcar. [[K3 s. 203]]' },
    { t: 'El sugammadex puede revertir el bloqueo causado por vecuronio.', d: true, n: 'El uso autorizado abarca el bloqueo tanto por vecuronio como por rocuronio. [[K3 s. 203]]' },
    { t: 'Cuando aparece T2 en el tren de cuatro, la dosis habitual de sugammadex es de 2 mg.kg⁻¹.', d: true, n: 'La dosis es de 2 mg.kg⁻¹ si hay respuesta T2 y de 4 mg.kg⁻¹ si se observa alguna contracción postetánica durante el bloqueo. [[K3 s. 203]]' },
    { t: 'El sugammadex muestra una cinética lineal a dosis terapéuticas.', d: true, n: 'Su cinética es lineal en el rango terapéutico y el volumen de distribución es de 11–14 litros. [[K3 s. 204]]' },
    { t: 'El sugammadex se elimina por los riñones sin metabolizarse.', d: true, n: 'La eliminación es exclusivamente renal y la semivida efectiva es de 2,5 h. [[K3 s. 204]]' }
  ]
};

const A12D_NAV = [
  ['enzim','Edrofonio'], ['karbamat','Carbamatos'], ['fosfat','Organofosforados'],
  ['halka','Ciclodextrinas'], ['doz','Dosis de sugammadex'], ['p1','Part I'], ['p2','Part II'], ['ozet','Resumen']
];

SAYFALAR['dersler/farmakoloji/12d'] = {
  grup: 'dersler', eyebrow: 'Farmacología · Parte 2 · Capítulo 12 · Lección 12d', baslik: 'Agentes de reversión',
  lede: 'Antes, para revertir el bloqueo no despolarizante solo se usaban anticolinesterásicos. [[K3 s. 199]] El sugammadex, en cambio, se une directamente al relajante muscular. [[K3 s. 203]]',
  html: `
<nav class="wrap ders-nav" aria-label="En esta lección">${A12D_NAV.map(([id, ad], i) => `<button type="button" data-scroll="a12d-${id}"><span>${String(i+1).padStart(2,'0')}</span>${ad}</button>`).join('')}</nav>
<section class="wrap blk ders-sec" id="a12d-enzim">
<h2>Degradación de la acetilcolina y edrofonio</h2>
<p class="intro">Los anticolinesterásicos inhiben la acetilcolinesterasa (AChE), de modo que la degradación de la acetilcolina (ACh) en la unión neuromuscular se enlentece y su cantidad aumenta. [[K3 s. 199]]</p>
<div class="viz"><div class="viz-head"><h3>¿Cómo cierra el edrofonio el sitio activo?</h3></div><div data-viz="a12d_enzim"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Esquemático/cualitativo. [[K3 s. 199–200]]</p></div>
<p>La AChE también existe fuera de la unión. [[K3 s. 199]] Por eso, al anticolinesterásico se le añade con frecuencia glicopirrolato o atropina para evitar la bradicardia y la salivación excesiva. [[K3 s. 199]]</p>
<p>Hay tres formas de inhibición. [[K3 s. 199]] El único ejemplo de inhibición fácilmente reversible es el edrofonio; los otros dos grupos son los que forman un complejo carbamilado y los inactivadores irreversibles. [[K3 s. 199–202]]</p>
<div class="cols">
<div class="card"><h3>Fuerza muscular en la crisis</h3><p>El edrofonio, una amina cuaternaria fenólica, administrado por vía intravenosa a dosis de 2–10 mg, permite distinguir rápidamente entre ambas crisis. [[K3 s. 199]] En la crisis miasténica la fuerza aumenta; en la crisis colinérgica el cuadro empeora. [[K3 s. 199]]</p></div>
<div class="card"><h3>Absorción y eliminación</h3><p>La estructura cuaternaria limita la liposolubilidad, no hay absorción oral y el fármaco no atraviesa la barrera hematoencefálica ni la placenta. [[K3 s. 200]] Hasta un 65% se elimina sin cambios por la orina; el resto pasa a la bilis tras la glucuronidación en el hígado. [[K3 s. 200]]</p></div></div>
<p>Los efectos muscarínicos del edrofonio son leves, aunque pueden aparecer bradicardia y salivación. [[K3 s. 200]]</p>
</section>
<section class="wrap blk ders-sec" id="a12d-karbamat">
<h2>¿Cuánto tiempo mantienen ocupada la enzima los carbamatos?</h2>
<p class="intro">La neostigmina, la piridostigmina y la fisostigmina carbamilan la AChE y se denominan inhibidores por transferencia de ácido o inhibidores dependientes del tiempo. [[K3 s. 200]]</p>
<div class="viz"><div class="viz-head"><h3>La enzima vuelve a estar disponible</h3></div><div data-viz="a12d_karbamat"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Esquemático/cualitativo. [[K3 s. 200]]</p></div>
<p>La neostigmina también inhibe la colinesterasa plasmática, por lo que puede prolongar el efecto de la succinilcolina. [[K3 s. 200]]</p>
<div class="a12d-ilaclar">
<article class="card"><h3>Neostigmina</h3><ul>
<li>Es una amina cuaternaria que se presenta en comprimidos o en solución intravenosa; también existe una preparación combinada con glicopirrolato. [[K3 s. 201]]</li>
<li>Para revertir el bloqueo no despolarizante se administra una dosis de 0,05 mg.kg⁻¹ por vía intravenosa. [[K3 s. 201]] En la miastenia gravis, 15–30 mg por vía oral producen un efecto de hasta 4 h. [[K3 s. 201]] La retención urinaria es otra indicación. [[K3 s. 201]]</li>
<li>Por sí sola desencadena bradicardia y su papel en el tratamiento de la taquicardia supraventricular es limitado. [[K3 s. 201]] En el asma puede desencadenar broncoespasmo. [[K3 s. 202]] Aumentan la salivación y la motilidad intestinal, y pueden aparecer calambres abdominales. [[K3 s. 202]]</li>
<li>Se absorbe mal en el intestino, su biodisponibilidad oral y su volumen de distribución son bajos y se une muy poco a proteínas. [[K3 s. 202]] No atraviesa la barrera hematoencefálica, se metaboliza en parte en el hígado y alrededor del 55% se elimina sin cambios por la orina. [[K3 s. 202]]</li></ul></article>
<article class="card"><h3>Piridostigmina</h3><ul><li>Es una amina cuaternaria y no atraviesa la barrera hematoencefálica. [[K3 s. 202]]</li><li>En comparación con la neostigmina, su efecto tarda más en aparecer y dura más, y sus efectos autonómicos son menores. [[K3 s. 202]] Las dos últimas características explican que se prefiera en la miastenia gravis, su uso principal. [[K3 s. 202]]</li><li>Depende más que la neostigmina de la eliminación renal. [[K3 s. 202]]</li></ul></article>
<article class="card"><h3>Fisostigmina</h3><ul><li>Al ser una amina terciaria, se absorbe bien en el intestino y atraviesa la barrera hematoencefálica. [[K3 s. 202]]</li><li>En el pasado se usó para tratar la intoxicación anticolinérgica. [[K3 s. 202]]</li></ul></article></div>
<div class="tbl-wrap"><table class="tbl a12d-kiyas"><caption>Inicio de acción y eliminación urinaria sin cambios</caption>
<thead><tr><th scope="col">Fármaco</th><th scope="col">Inicio respecto a la neostigmina</th><th scope="col">Fracción eliminada</th></tr></thead>
<tbody><tr><th scope="row">Edrofonio</th><td>Más rápido [[K3 s. 200]]</td><td>Hasta 65% [[K3 s. 200]]</td></tr>
<tr><th scope="row">Neostigmina</th><td>Fármaco de comparación</td><td>Aproximadamente 55% [[K3 s. 202]]</td></tr>
<tr><th scope="row">Piridostigmina</th><td>Más lento [[K3 s. 202]]</td><td>75% [[K3 s. 202]]</td></tr></tbody></table></div>
</section>
<section class="wrap blk ders-sec" id="a12d-fosfat">
<h2>Compuestos organofosforados</h2>
<p class="intro">Los organofosforados fosforilan el sitio esterático de la AChE y forman un complejo resistente a la hidrólisis y a la reactivación. [[K3 s. 202]]</p>
<div class="viz"><div class="viz-head"><h3>De la fosforilación a la recuperación de la función enzimática</h3></div><div data-viz="a12d_fosfat"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Esquemático/cualitativo. [[K3 s. 202–203]]</p></div>
<ul class="ozet"><li>Entre estos compuestos muy tóxicos figuran el insecticida tetraetilpirofosfato (TEPP) y el gas nervioso sarín (GB). [[K3 s. 202]] Son muy liposolubles, se absorben con rapidez por la piel y también inhiben la colinesterasa plasmática. [[K3 s. 202]]</li>
<li>En la intoxicación aparece inestabilidad autonómica con efectos nicotínicos y muscarínicos; a la estimulación central inicial pueden seguir depresión, coma y apnea. [[K3 s. 202]]</li>
<li>Además de las oximas, pueden ser necesarios atropina, anticonvulsivantes y ventilación. [[K3 s. 203]]</li>
<li>El yoduro de ecotiopato se ha usado en el glaucoma; el libro atribuye la mejora del drenaje trabecular a la relajación del músculo ciliar. [[K3 s. 202]]</li></ul>
<div class="cols"><div class="note plain"><b>Nota del Atlas.</b> El libro dice que el ecotiopato relaja el músculo ciliar. En realidad, al potenciar el efecto de la acetilcolina endógena, refuerza la contracción del músculo ciliar y la acomodación.</div>
<div class="note plain"><b>Nota del Atlas.</b> El libro da el nombre de la oxima como «obidoxina». El nombre correcto es obidoxima.</div></div>
</section>
<section class="wrap blk ders-sec" id="a12d-halka">
<h2>¿Qué atrapa el anillo de ciclodextrina?</h2>
<p class="intro">La superficie externa de las ciclodextrinas es hidrófila y su cavidad interna es relativamente hidrófoba. [[K3 s. 203]]</p>
<div class="viz"><div class="viz-head"><h3>Tamaño del anillo y diana del sugammadex</h3></div><div data-viz="a12d_halka"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Los anillos son esquemáticos; el número de azúcares es el de la fuente. [[K3 s. 203]]</p></div>
<ul class="ozet"><li>La formación de complejos aumenta la solubilidad y la biodisponibilidad de los fármacos hidrófobos. [[K3 s. 203]] El colesterol queda dentro del anillo y, al retirar el complejo, se obtiene un producto sin colesterol. [[K3 s. 203]] También se pueden formar complejos con sustancias aromáticas y toxinas para su liberación y consumo. [[K3 s. 203]]</li>
<li>El sugammadex, agente selectivo de unión a relajantes (SRBA), encapsula los aminoesteroides rocuronio y vecuronio y los retira del plasma y de la unión neuromuscular. [[K3 s. 203]] Su autorización abarca el bloqueo por estos dos agentes y, en general, no se observan los efectos adversos esperables de los anticolinesterásicos. [[K3 s. 203]]</li>
<li>Se aprobó en Europa en 2008. En EE. UU., la preocupación por el riesgo de hipersensibilidad retrasó su aprobación hasta 2015. [[K3 s. 203]] Se ha usado ante la sospecha de anafilaxia por rocuronio, pero el libro señala que este uso no figura en las guías de anafilaxia aprobadas. [[K3 s. 203]]</li></ul>
</section>
<section class="wrap blk ders-sec" id="a12d-doz">
<h2>Ajuste la dosis de sugammadex a la profundidad del bloqueo</h2>
<p class="intro">Para la reversión habitual, puede determinar la dosis necesaria de sugammadex según la contracción postetánica y la respuesta al tren de cuatro (TOF). [[K3 s. 203]]</p>
<table class="tbl"><caption>Reversión con sugammadex</caption><thead><tr><th>Situación clínica</th><th>Dosis</th></tr></thead><tbody>
<tr><td>Rocuronio o vecuronio, respuesta T2 en el TOF</td><td>2 mg/kg [[K3 s. 203]]</td></tr>
<tr><td>Rocuronio o vecuronio, contracción postetánica</td><td>4 mg/kg [[K3 s. 203]]</td></tr>
<tr><td>Reversión urgente inmediatamente después de 1,2 mg/kg de rocuronio</td><td>16 mg/kg [[K3 s. 204]]</td></tr></tbody></table>
<div class="viz"><div class="viz-head"><h3>Dosis de sugammadex y encapsulación del rocuronio</h3></div><div data-viz="a12d_doz"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Esquema cualitativo. El sugammadex encapsula el rocuronio libre del plasma en el interior de su anillo. [[K3 s. 203]] Las dosis habituales corresponden al rocuronio y al vecuronio, y la dosis de urgencia, a la pauta de rocuronio indicada. [[K3 s. 203–204]]</p></div>
<p>La solución se presenta a una concentración de 100 mg.ml⁻¹ en viales de 2 o 5 ml y su vida útil es de 3 años. [[K3 s. 203]] En la reversión urgente se necesitan muchos viales. [[K3 s. 204]]</p>
<div class="cols"><div class="card"><h3>Desplazamiento</h3><p>La flucloxacilina, el diclofenaco, el ácido fusídico y el toremifeno, un modulador selectivo del receptor de estrógenos, pueden desplazar al rocuronio o al vecuronio unido, y el bloqueo puede reaparecer. [[K3 s. 204]]</p></div>
<div class="card"><h3>Captura</h3><p>La entrada de otros fármacos en el anillo puede reducir sus efectos. [[K3 s. 204]] Con las usuarias de anticonceptivos orales se debe comentar la posible pérdida de eficacia y recomendar anticoncepción adicional durante los siete días posteriores al sugammadex. [[K3 s. 204]]</p></div></div>
<ul class="ozet"><li><b>Cinética.</b> A dosis terapéuticas su cinética es lineal y el volumen de distribución es de 11–14 litros. [[K3 s. 204]] Se elimina solo por los riñones, sin metabolizarse, y su semivida efectiva es de 2,5 h. [[K3 s. 204]]</li>
<li><b>Efectos adversos.</b> Persiste la preocupación por la hipersensibilidad; en el NAP6 se identificó un solo caso de anafilaxia atribuido al sugammadex. [[K3 s. 204]] La bradicardia grave es muy rara. [[K3 s. 204]]</li></ul>
</section>
<section class="wrap blk ders-sec" id="a12d-p1"><h2>Part I · Verdadero/falso múltiple</h2><p>Evalúe cada afirmación por separado.</p>
<div class="viz"><div data-viz="mtf" data-q="far12d-1"></div></div>
<div class="viz"><div data-viz="mtf" data-q="far12d-2"></div></div>
<div class="viz"><div data-viz="mtf" data-q="far12d-3"></div></div></section>
<section class="wrap blk ders-sec" id="a12d-p2"><h2>Part II · SOE 2 · Farmacología</h2>
<div class="card soe-soru"><span class="tag basic">Pregunta inicial</span><p><b>¿Cómo actúan la neostigmina y el sugammadex al revertir el bloqueo por rocuronio? Compare sus dosis y los efectos adversos esperables.</b></p></div>
<h3>Esquema de respuesta</h3><ol class="iskelet">
<li>La carbamilación de la AChE por la neostigmina enlentece la degradación de la ACh en la unión. [[K3 s. 199–201]]</li>
<li>En el bloqueo no despolarizante, la dosis intravenosa es de 0,05 mg.kg⁻¹. [[K3 s. 201]] Se esperan bradicardia, broncoespasmo en el asma, aumento de la salivación y de la motilidad intestinal. [[K3 s. 201–202]] Para evitar la bradicardia y la secreción excesiva se añade con frecuencia glicopirrolato o atropina. [[K3 s. 199]]</li>
<li>El sugammadex incorpora el rocuronio al interior del anillo de γ-ciclodextrina. [[K3 s. 203]]</li>
<li>Se usan 4 mg.kg⁻¹ si hay contracción postetánica y 2 mg.kg⁻¹ cuando aparece T2 en el TOF. [[K3 s. 203]] En una urgencia, inmediatamente después de 1,2 mg.kg⁻¹ de rocuronio, la dosis de sugammadex es de 16 mg.kg⁻¹. [[K3 s. 204]]</li>
<li>Con el sugammadex, en general no se observan los efectos anticolinesterásicos típicos. [[K3 s. 203]] Pueden aparecer hipersensibilidad y, muy raramente, bradicardia grave. [[K3 s. 204]]</li></ol>
<div class="cols"><div class="note"><b>Dibuje.</b> Muestre, por un lado, la ACh que permanece en la unión por la carbamilación de la AChE; por otro, el anillo de sugammadex que encierra el rocuronio. [[K3 s. 199–200]] [[K3 s. 203]]</div>
<div class="note plain"><b>Posibles preguntas adicionales.</b> ¿Qué interacción puede causar la reaparición del bloqueo? ¿Qué comentaría con una persona que toma anticonceptivos orales? [[K3 s. 204]]</div></div></section>
<section class="wrap blk ders-sec" id="a12d-ozet"><h2>Resumen</h2><ul class="ozet">
<li>El edrofonio compite con la ACh por el sitio activo y aumenta la liberación de ACh. [[K3 s. 199–200]]</li>
<li>El grupo carbamilo retrasa la recuperación de la función enzimática. [[K3 s. 200]]</li>
<li>Los organofosforados fosforilan el sitio esterático; la recuperación depende en la práctica de la síntesis de enzima nueva. [[K3 s. 202]]</li>
<li>El sugammadex se une de forma selectiva al rocuronio y al vecuronio. [[K3 s. 203]]</li>
<li>Al elegir la dosis de sugammadex, distinga la respuesta a la estimulación en la reversión habitual de la reversión urgente del bloqueo por rocuronio. [[K3 s. 203–204]]</li></ul>
<div data-viz="tamam" data-modul="farmakoloji" data-bolum="12d"></div>
<nav class="ders-gec" aria-label="Entre lecciones"><a href="#/dersler/farmakoloji/12c">← 12c · Relajantes musculares no despolarizantes</a><a href="#/dersler/farmakoloji/13a">Siguiente: 13a · Fisiología adrenérgica y catecolaminas naturales →</a></nav></section>`
};
