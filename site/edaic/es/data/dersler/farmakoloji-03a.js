VERI.sorular = VERI.sorular || {};
VERI.sorular['far03a-1'] = {
  no: 1, kagit: 'Paper A · Farmacología', kok: 'Dianas farmacológicas y canales iónicos', kaynak: '[[K3 s. 26–29]]',
  onermeler: [
    { t: 'El sugammadex revierte el bloqueo por rocuronio inhibiendo la colinesterasa.', d: false, n: 'El sugammadex fija el rocuronio de forma selectiva. [[K3 s. 26]]' },
    { t: 'La acumulación de bradicinina durante la inhibición de la ECA puede causar tos.', d: true, n: 'La ECA convierte la bradicinina en fragmentos inactivos. [[K3 s. 26]]' },
    { t: 'En la unión neuromuscular, las dos subunidades α del receptor nicotínico fijan acetilcolina.', d: true, n: 'La unión de dos moléculas de acetilcolina aumenta con rapidez la corriente de Na⁺. [[K3 s. 27]]' },
    { t: 'El receptor 5-HT₃ actúa a través de una proteína G.', d: false, n: 'El 5-HT₃ es un canal iónico pentamérico. [[K3 s. 28]]' },
    { t: 'La ketamina es un antagonista competitivo del receptor NMDA.', d: false, n: 'Aquí la ketamina muestra antagonismo no competitivo. [[K3 s. 29]]' }
  ]
};
VERI.sorular['far03a-2'] = {
  no: 2, kagit: 'Paper A · Farmacología', kok: 'Ciclo de la proteína G y segundos mensajeros', kaynak: '[[K3 s. 29–31]]',
  onermeler: [
    { t: 'En la proteína G inactiva, el GDP está unido a la subunidad α.', d: true, n: 'Al interactuar con el receptor activo, el GDP cede su lugar al GTP. [[K3 s. 29]]' },
    { t: 'La Gq inhibe la adenilil ciclasa.', d: false, n: 'La Gq estimula la fosfolipasa C; la que inhibe la adenilil ciclasa es la Gi. [[K3 s. 31]]' },
    { t: 'Un receptor activo puede estimular varias proteínas G.', d: true, n: 'Esta multiplicación es el primero de los dos pasos en que se amplifica la señal. [[K3 s. 29]]' },
    { t: 'El DAG activa la proteína cinasa C.', d: true, n: 'El DAG, que se forma cuando se escinde el PIP₂, ejerce su efecto a través de la proteína cinasa C. [[K3 s. 31]]' },
    { t: 'La milrinona acelera la degradación del AMPc.', d: false, n: 'Al inhibir la PDE III, la milrinona reduce la degradación del AMPc. [[K3 s. 31]]' }
  ]
};
VERI.sorular['far03a-3'] = {
  no: 3, kagit: 'Paper A · Farmacología', kok: 'Receptores ligados a enzimas e intracelulares', kaynak: '[[K3 s. 31–32]]',
  onermeler: [
    { t: 'La guanilil ciclasa estimulada por el óxido nítrico se localiza en la membrana celular.', d: false, n: 'El óxido nítrico estimula la enzima citosólica. [[K3 s. 32]]' },
    { t: 'El receptor del péptido natriurético auricular posee actividad guanilil ciclasa.', d: true, n: 'A través del receptor de membrana aumenta el GMPc intracelular. [[K3 s. 31]]' },
    { t: 'Las subunidades β del receptor de insulina atraviesan la membrana.', d: true, n: 'Las tirosinas intracelulares de las dos subunidades β se fosforilan. [[K3 s. 32]]' },
    { t: 'Las células del túbulo colector que expresan receptores de mineralocorticoides también expresan receptores de glucocorticoides.', d: true, n: 'El libro describe ambos receptores en estos epitelios del riñón y del colon. [[K3 s. 32]]' },
    { t: 'La pioglitazona es agonista de un receptor nuclear.', d: true, n: 'El receptor diana regula la transcripción de los genes que codifican las proteínas relacionadas con la sensibilidad a la insulina en el tejido adiposo. [[K3 s. 32]]' }
  ]
};

const A03A_NAV = [
  ['hedef','Dianas farmacológicas'], ['kanal','Canales activados por ligando'], ['dongu','Ciclo de la proteína G'],
  ['haberci','Gs, Gi y Gq'], ['enzim','Vías ligadas a enzimas'], ['gen','Transcripción génica'],
  ['p1','Part I'], ['p2','Part II'], ['ozet','Resumen']
];
SAYFALAR['dersler/farmakoloji/03a'] = {
  grup: 'dersler', eyebrow: 'Farmacología · Parte 1 · Capítulo 3 · Lección 03a',
  baslik: 'Mecanismos de acción y tipos de receptores',
  lede: 'Un fármaco puede neutralizar directamente el ácido gástrico, bloquear una enzima o transmitir una señal a la célula uniéndose a un receptor. [[K3 s. 26–27]]',
  html: `
<nav class="wrap ders-nav" aria-label="En esta lección">${A03A_NAV.map(([id, ad], i) => `<button type="button" data-scroll="a03a-${id}"><span>${i+1}</span>${ad}</button>`).join('')}</nav>
<section class="wrap blk ders-sec" id="a03a-hedef">
<h2>¿Sobre qué diana actúa un fármaco?</h2>
<p>El efecto puede derivar de las propiedades fisicoquímicas del fármaco o ser sumamente específico y estereoselectivo para una proteína. [[K3 s. 26]]</p>
<div class="viz"><div class="viz-head"><h3>Dos consecuencias de la inhibición de la ECA</h3></div><template data-aciklama="anj">El ramipril reduce la conversión de angiotensina I en II. [[K3 s. 26]] El efecto terapéutico en la hipertensión y la insuficiencia cardiaca depende de la disminución de angiotensina II. [[K3 s. 26]]</template>
<template data-aciklama="bra">También se enlentece la conversión de bradicinina en fragmentos inactivos, y la bradicinina acumulada puede causar tos persistente. [[K3 s. 26]]</template>
<div data-viz="a03a_ace"></div><p class="viz-cap"></p><p class="viz-foot">Esquemático/cualitativo. [[K3 s. 26]]</p></div>
<p>Las enzimas son catalizadores biológicos y la mayoría de los fármacos que actúan sobre ellas son inhibidores. [[K3 s. 26]] En la figura, siga el efecto del ramipril, un inhibidor de la enzima convertidora de angiotensina (ECA): al enlentecerse la conversión, el sustrato se acumula y el producto disminuye. [[K3 s. 26]]</p>
<div class="cols">
<div class="card"><h3>Acción química</h3><ul>
<li>Los antiácidos neutralizan el ácido gástrico y los quelantes reducen la concentración de determinados iones metálicos. [[K3 s. 26]]</li>
<li>El edetato de dicobalto fija el cianuro y puede usarse en la intoxicación por cianuro o tras una dosis potencialmente tóxica de nitroprusiato sódico. [[K3 s. 26]]</li>
<li>El sugammadex, una γ-ciclodextrina, fija el rocuronio de forma selectiva y, en comparación con los anticolinesterásicos, puede revertir un bloqueo neuromuscular más profundo. [[K3 s. 26]]</li></ul></div>
<div class="card"><h3>Dianas proteicas</h3><ul>
<li>La inhibición enzimática puede ser competitiva (edrofonio–colinesterasa), no competitiva o irreversible (aspirina–ciclooxigenasa, omeprazol–bomba de protones). [[K3 s. 26]]</li>
<li>Los canales dependientes de voltaje que participan en la conducción del impulso eléctrico en el músculo y el nervio pueden bloquearse de forma selectiva. [[K3 s. 26]]</li>
<li>Los anestésicos locales bloquean los canales de Na⁺ del nervio y algunos anticonvulsivantes bloquean canales similares en el cerebro. [[K3 s. 26]]</li>
<li>Los bloqueadores de los canales de calcio actúan sobre los canales del músculo liso vascular y los antiarrítmicos bloquean los canales iónicos del miocardio. [[K3 s. 26–27]]</li></ul></div></div>
<aside class="note plain"><b>Nota del Atlas.</b> El libro indica como diana del omeprazol la ATPasa Na⁺/H⁺. Lo correcto es la ATPasa H⁺/K⁺ gástrica.</aside>
</section>
<section class="wrap blk ders-sec" id="a03a-kanal">
<h2>¿Qué ion pasa al unirse el ligando?</h2>
<p>En el receptor ionotrópico, la unión del ligando modifica la forma de las subunidades transmembrana, abre el canal y aumenta la permeabilidad a determinados iones. [[K3 s. 27]]</p>
<div class="viz"><div class="viz-head"><h3>Ligando, canal y corriente</h3></div><template data-aciklama="ach">Cuando la acetilcolina se une a las dos subunidades α, la corriente de Na⁺ aumenta con rapidez y la membrana se despolariza. [[K3 s. 27]]</template>
<template data-aciklama="gaba">Al unirse el GABA se abre un canal selectivo para el cloruro y la membrana se hiperpolariza. [[K3 s. 27]] Las benzodiazepinas aumentan por vía alostérica la conductancia de Cl⁻ en este receptor. [[K3 s. 27]]</template>
<template data-aciklama="nmda">En el canal NMDA las permeabilidades al Na⁺ y al K⁺ son iguales, y la permeabilidad al Ca²⁺ divalente es especialmente alta. [[K3 s. 29]]</template>
<template data-aciklama="atp">Por el canal catiónico que abre el ATP pasan Na⁺ y K⁺ con igual permeabilidad, y el canal también deja pasar Ca²⁺. [[K3 s. 29]]</template>
<div data-viz="a03a_kanal"></div><p class="viz-cap"></p><p class="viz-foot">Esquemático/cualitativo. [[K3 s. 27–29]]</p></div>
<p>En el canal abierto, los iones pasan a favor de los gradientes eléctrico y de concentración. [[K3 s. 27]] El GABA es un ejemplo de cómo un ligando natural puede actuar con mecanismos distintos en dos receptores: el GABA<sub>A</sub> es ionotrópico y el GABA<sub>B</sub> es metabotrópico. [[K3 s. 27]]</p>
<div class="cols">
<div class="card"><h3>Localización del receptor</h3><p>El receptor es una proteína, a menudo parte de la membrana, que reconoce su ligando natural en un sitio específico y genera una respuesta. [[K3 s. 27]] Suele ser de naturaleza proteica o glucoproteica. [[K3 s. 27]]</p>
<ul><li>Los receptores de los ligandos que penetran con dificultad en la célula pueden estar asociados a la membrana o atravesarla de lado a lado. [[K3 s. 27]]</li>
<li>A los receptores situados en las membranas de los orgánulos, en el citosol o en el núcleo pueden llegar por difusión los ligandos liposolubles, y también pueden actuar mensajeros intermedios producidos en la célula. [[K3 s. 27]]</li></ul></div>
<div class="card"><h3>Consecuencia de la unión</h3><ul>
<li>El agonista se une al sitio de reconocimiento del receptor y produce una respuesta. [[K3 s. 27]]</li>
<li>El inhibidor impide el efecto del ligando natural, mientras que el agonista inverso reduce la actividad espontánea del receptor. [[K3 s. 27]]</li>
<li>Los receptores actúan modificando la permeabilidad iónica, generando mensajeros intermedios o regulando la transcripción génica. [[K3 s. 27]]</li></ul></div></div>
<h3>Las tres familias de canales activados por ligando</h3>
<dl class="a03a-karsilastirma">
<dt>Pentamérico</dt><dd>Cinco subunidades atraviesan la membrana. [[K3 s. 27]] El receptor nicotínico de la unión neuromuscular contiene dos subunidades α y una β, una ε y una δ. [[K3 s. 27]] El GABA<sub>A</sub> también pertenece a esta familia. [[K3 s. 27]] Entre los receptores de serotonina, el único que actúa abriendo un canal iónico es el 5-HT₃, pentamérico. [[K3 s. 28]]</dd>
<dt>Glutamato</dt><dd>Entre los canales que abre el glutamato, neurotransmisor excitador del sistema nervioso central, se encuentran los receptores de N-metil-D-aspartato (NMDA), de ácido α-amino-3-hidroxi-5-metil-4-isoxazolpropiónico (AMPA) y de kainato. [[K3 s. 28]]</dd>
<dt>Estructura del NMDA</dt><dd>El libro describe la NR1 como la subunidad que forma el poro y la NR2 como la subunidad reguladora que se une a la glicina como coactivador. Según el libro, se cree que la dimerización in vivo da lugar a un complejo de cuatro subunidades. [[K3 s. 28]] La NR1 tiene un bucle que reentra en la membrana entre dos de sus tres hélices transmembrana y participa en el poro. [[K3 s. 28–29]] La ketamina, el xenón y el óxido nitroso son antagonistas no competitivos. [[K3 s. 29]]</dd>
<dt>Purinérgico</dt><dd>Los canales que el texto denomina PX1 y PX2 tienen dos hélices transmembrana y carecen de bucle formador de poro. [[K3 s. 29]] Estos canales, que se abren con ATP, intervienen en la sensación mecánica y en el dolor. [[K3 s. 29]] Las dos formas de receptor purinérgico acoplado a proteína G se distinguen por su selectividad por adenosina o ATP. [[K3 s. 29]]</dd></dl>
<aside class="note plain"><b>Nota del Atlas.</b> El libro atribuye la unión de la glicina a la NR2. Lo correcto es que la glicina se une a la GluN1 (NR1) y el glutamato a la GluN2 (NR2).</aside>
</section>
<section class="wrap blk ders-sec" id="a03a-dongu">
<h2>¿Cómo activa y desactiva la señal la proteína G?</h2>
<p>El receptor acoplado a proteína G (RAPG) es el sistema más habitual por el que la unión de un ligando extracelular desencadena una respuesta mediada por mensajeros intracelulares. [[K3 s. 29]]</p>
<div class="viz"><div class="viz-head"><h3>Siga el nucleótido de la subunidad α</h3></div><template data-aciklama="Reposo">En la proteína G de la hoja interna de la membrana, α, β y γ están juntas y el GDP está unido a α. [[K3 s. 29]]</template>
<template data-aciklama="Intercambio">Cuando el ligando se une al receptor en la cara extracelular, el RAPG cambia de forma y aumenta la probabilidad de que se acople a la proteína G. [[K3 s. 29]] Cuando el GTP ocupa el lugar del GDP, se forma el complejo α-GTP–βγ. [[K3 s. 29]]</template>
<template data-aciklama="Disociación">La subunidad α-GTP se separa del dímero βγ y modifica la actividad de la enzima efectora o del canal. [[K3 s. 29]]</template>
<template data-aciklama="Reasociación">La subunidad α hidroliza el GTP que lleva unido gracias a su propia actividad GTPasa. [[K3 s. 29]] Cuando la subunidad α-GDP se une a un dímero βγ, se reconstituye el complejo inactivo. [[K3 s. 29–30]]</template>
<div data-viz="a03a_dongu"></div><p class="viz-cap"></p><p class="viz-foot">Esquemático/cualitativo. [[K3 s. 29–30]]</p></div>
<p>El RAPG está formado por hélices que atraviesan la membrana siete veces. [[K3 s. 29]] La proteína G heterotrimérica, situada en la hoja interna de la membrana y encargada de transducir la señal, debe su nombre al GDP y al GTP a los que se une. [[K3 s. 29]] α, β y γ son las tres subunidades distintas de esta proteína. [[K3 s. 29]] En este sistema metabotrópico, la transmisión de la señal está acoplada a la hidrólisis del GTP. [[K3 s. 29]]</p>
<ul><li><b>Elección del efector.</b> La subunidad α-GTP liberada puede estimular o inhibir una enzima (como la adenilil ciclasa o la fosfolipasa C) o un canal iónico. [[K3 s. 29]] En algunos sistemas el dímero βγ también transmite señal. [[K3 s. 29]]</li>
<li><b>Ejemplo clínico.</b> Los agonistas β-adrenérgicos estimulan la adenilil ciclasa. [[K3 s. 29]] Los agonistas opioides, como la morfina, inhiben a través de la proteína G la actividad de los canales de Ca²⁺ de tipo N y reducen la transmisión de la señal dolorosa. [[K3 s. 29]]</li>
<li><b>Amplificación de la señal.</b> Un solo RAPG activo puede activar varias proteínas G, y cada proteína G puede activar varios mensajeros intermedios. [[K3 s. 29]] Una relación proteína G/RAPG de aproximadamente 100:1 permite amplificar un estímulo pequeño. [[K3 s. 31]]</li>
<li><b>Regulación de la respuesta.</b> La fosforilación del extremo carboxilo intracelular del receptor facilita la unión de la β-arrestina y emite la señal para retirar el receptor de la membrana. [[K3 s. 31]] El agonista puede aumentar esta fosforilación y limitar su propio efecto: así se explica la taquifilaxia observada con los agonistas β-adrenérgicos. [[K3 s. 31]]</li></ul>
</section>
<section class="wrap blk ders-sec" id="a03a-haberci">
<h2>¿Qué vías eligen Gs, Gi y Gq?</h2>
<p>La proteína G a la que se acopla el receptor determina la respuesta: existen al menos 17 variantes moleculares de la subunidad α, agrupadas en tres clases principales. [[K3 s. 31]]</p>
<div class="viz"><div class="viz-head"><h3>Del efector al segundo mensajero</h3></div><template data-aciklama="gs">El libro asocia los efectos β-adrenérgicos con la Gs: cuando se estimula la adenilil ciclasa, aumenta la producción de AMPc. [[K3 s. 31]]</template>
<template data-aciklama="gi">La Gi, que media los efectos de los opiáceos, inhibe la adenilil ciclasa y reduce la producción de AMPc. [[K3 s. 31]]</template>
<template data-aciklama="gq">Cuando el complejo ligando–receptor activo estimula la fosfolipasa C mediante la Gq, se originan dos mensajeros a partir del mismo lípido de membrana. [[K3 s. 31]]</template>
<div data-viz="a03a_yollar"></div><p class="viz-cap"></p><p class="viz-foot">Esquemático/cualitativo. [[K3 s. 31]]</p></div>
<div class="cols"><div class="card"><h3>AMPc y contracción</h3>
<ul><li>El AMPc producido por la adenilil ciclasa es el mensajero común de diversos estímulos extracelulares. [[K3 s. 31]]</li>
<li>La proteína cinasa A tiene dos unidades reguladoras (R) y dos catalíticas (C). [[K3 s. 31]] Cuando el AMPc se une a R, la C activa liberada puede modificar la síntesis de proteínas, la activación génica o la permeabilidad iónica. [[K3 s. 31]]</li>
<li>Las fosfodiesterasas (PDE) degradan el AMPc. [[K3 s. 31]] De las cinco isoenzimas que trata el libro, la más importante en el músculo cardiaco es la PDE III. [[K3 s. 31]] La teofilina y la enoximona aumentan el AMPc intracelular al inhibir las PDE. [[K3 s. 31]]</li>
<li>Para obtener inotropismo positivo, los agonistas β-adrenérgicos o el glucagón, no adrenérgico, aumentan la producción de AMPc, mientras que la milrinona reduce su degradación al inhibir la PDE III. [[K3 s. 31]]</li></ul></div>
<div class="card"><h3>De un lípido a dos mensajeros</h3><ul>
<li>La fosfolipasa C estimulada por la Gq escinde el fosfatidilinositol 4,5-bisfosfato (PIP₂), lípido de membrana, en inositol trifosfato (IP₃) y diacilglicerol (DAG). [[K3 s. 31]]</li>
<li>El IP₃ provoca la liberación de Ca²⁺ del retículo endoplásmico. [[K3 s. 31]] El aumento de Ca²⁺ puede desencadenar actividad enzimática o hiperpolarización. [[K3 s. 31]]</li>
<li>El DAG estimula la proteína cinasa C, y la respuesta bioquímica es específica de cada célula. [[K3 s. 31]] El efecto del mismo mensajero depende del componente celular que recibe la señal. [[K3 s. 31]]</li>
<li>Los receptores α₁-adrenérgicos, muscarínicos M₁, M₃ y M₅ y de angiotensina II de tipo 1 funcionan con Gq. [[K3 s. 31]]</li></ul></div></div>
</section>
<section class="wrap blk ders-sec" id="a03a-enzim">
<h2>Guanilil ciclasa y tirosina cinasa</h2>
<p>La señal extracelular también puede transmitirse al interior de la célula mediante la guanilil ciclasa de membrana o el sistema de la tirosina cinasa. [[K3 s. 29]]</p>
<div class="viz"><div class="viz-head"><h3>Elija el ligando y localice la enzima</h3></div><template data-aciklama="anp">El péptido natriurético auricular aumenta el GMPc mediante un receptor de membrana que posee por sí mismo actividad guanilil ciclasa. [[K3 s. 31]]</template>
<template data-aciklama="no">El óxido nítrico estimula la guanilil ciclasa citosólica y eleva el nivel del mismo segundo mensajero. [[K3 s. 32]]</template>
<template data-aciklama="insulin">Con la unión de la insulina se activa la cinasa de la unidad β, que fosforila otras proteínas diana. [[K3 s. 32]]</template>
<div data-viz="a03a_enzimler"></div><p class="viz-cap"></p><p class="viz-foot">Esquemático/cualitativo. [[K3 s. 31–32]]</p></div>
<p>En las vías de la guanilil ciclasa, el GMPc, producto común, actúa como segundo mensajero mediante la fosforilación de enzimas intracelulares. [[K3 s. 31–32]]</p>
<ul><li><b>Receptores ligados a tirosina cinasa.</b> La insulina, el factor de crecimiento epidérmico y el factor de crecimiento derivado de las plaquetas estimulan estos receptores y generan diversas respuestas fisiológicas. [[K3 s. 32]]</li>
<li><b>Receptor de insulina.</b> Contiene dos unidades α y dos unidades β transmembrana. [[K3 s. 32]] Cuando el ligando se une a la α, se fosforilan las tirosinas intracelulares de la β y se activa la cinasa de la subunidad β. [[K3 s. 32]]</li>
<li><b>Proteínas diana.</b> La fosforilación de otras proteínas por la cinasa influye en el metabolismo, en la inserción de los transportadores de glucosa en la membrana y en la transcripción génica. [[K3 s. 32]]</li></ul>
</section>
<section class="wrap blk ders-sec" id="a03a-gen">
<h2>De la unión de la hormona a la producción de proteínas</h2>
<p>Los esteroides y las hormonas tiroideas regulan la expresión génica mediante receptores intracelulares; como modifican la producción de proteínas de forma indirecta, sus efectos tardan en aparecer. [[K3 s. 32]]</p>
<div class="viz"><div class="viz-head"><h3>Pasos de la transcripción</h3></div><template data-aciklama="Espera">El receptor citoplásmico de esteroides es un factor de transcripción que permanece inactivo mientras está unido a una proteína inhibidora. [[K3 s. 32]]</template>
<template data-aciklama="Unión">La unión de la hormona adecuada cambia la forma del receptor y le permite desplazarse. [[K3 s. 32]]</template>
<template data-aciklama="Transcripción">El receptor activo se une a secuencias promotoras específicas del ADN, lo que modifica primero la producción de ARNm y después la de proteínas celulares. [[K3 s. 32]]</template>
<div data-viz="a03a_gen"></div><p class="viz-cap"></p><p class="viz-foot">Esquemático/cualitativo. [[K3 s. 32]]</p></div>
<aside class="note plain"><b>Nota del Atlas.</b> El libro dice que el receptor de esteroides activo pasa al nucléolo. Lo correcto es que pasa al núcleo.</aside>
<dl class="a03a-karsilastirma">
<dt>Receptor de glucocorticoides (RG)</dt><dd>El RG está presente en muchas células. [[K3 s. 32]] Durante el estrés, los corticosteroides dirigen la producción hepática de proteínas hacia las proteínas de fase aguda. [[K3 s. 32]]</dd>
<dt>Receptor de mineralocorticoides (RM)</dt><dd>El libro limita el RM a epitelios como el túbulo colector renal y el colon, cuyas células también expresan el RG. [[K3 s. 32]] La 11β-hidroxiesteroide deshidrogenasa, que garantiza la selectividad local, convierte el cortisol en cortisona, y la cortisona es inactiva en el RG. [[K3 s. 32]]</dd>
<dt>Diana de la pioglitazona</dt><dd>Este antidiabético es agonista del receptor nuclear activado por proliferadores de peroxisomas. [[K3 s. 32]] El receptor regula en el tejido adiposo la transcripción de los genes que codifican las proteínas relacionadas con el aumento de la sensibilidad a la insulina. [[K3 s. 32]]</dd></dl>
</section>
<section class="wrap blk ders-sec" id="a03a-p1"><h2>Part I · MTF</h2>
<p>Evalúe cada afirmación por separado como verdadera o falsa.</p>
<div class="viz"><div data-viz="mtf" data-q="far03a-1"></div></div><div class="viz"><div data-viz="mtf" data-q="far03a-2"></div></div><div class="viz"><div data-viz="mtf" data-q="far03a-3"></div></div>
</section>
<section class="wrap blk ders-sec" id="a03a-p2"><h2>Part II · SOE 2 · Farmacología</h2>
<div class="card soe-soru"><h3>Pregunta inicial</h3><p>Compare la acción de la acetilcolina en la unión neuromuscular con la transmisión de señal de un agonista β-adrenérgico y de una hormona esteroidea. ¿Cuál es el paso que inicia la respuesta en cada caso?</p></div>
<h3>Esquema de respuesta</h3><ol class="iskelet">
<li><b>Distinga las dianas.</b> El receptor nicotínico forma un canal, el β-adrenoceptor se acopla a una proteína G y el receptor de esteroides regula la transcripción dentro de la célula. [[K3 s. 27–32]]</li>
<li><b>Muestre la corriente.</b> Dos moléculas de acetilcolina se unen a las dos subunidades α, aumenta la corriente de Na⁺ y la membrana se despolariza. [[K3 s. 27]]</li>
<li><b>Siga la señal.</b> El RAPG activo facilita el intercambio de GDP por GTP en la proteína G. [[K3 s. 29–30]] La Gs estimula la adenilil ciclasa y el AMPc libera la unidad catalítica de la proteína cinasa A. [[K3 s. 31]]</li>
<li><b>Explique la amplificación.</b> Un solo receptor puede estimular varias proteínas G, y cada una de ellas varios mensajeros. [[K3 s. 29]]</li>
<li><b>Justifique la respuesta lenta.</b> El receptor activado por el esteroide regula la producción de ARNm a través del promotor del ADN, y el cambio en la producción de proteínas requiere tiempo. [[K3 s. 32]]</li></ol>
<div class="cols"><div class="note"><b>Dibuje.</b> Tres vías en paralelo: el canal nicotínico y la corriente de Na⁺, la cadena Gs–adenilil ciclasa–AMPc, y la vía del receptor de esteroides al promotor y al ARNm. [[K3 s. 27–32]]</div>
<div class="note plain"><b>Posibles preguntas adicionales.</b> ¿Cómo se inactiva la proteína G? [[K3 s. 29–30]] ¿En qué pasos de la vía actúan la milrinona y un agonista β-adrenérgico, respectivamente? [[K3 s. 31]] ¿En qué subunidad del receptor de insulina se fosforilan las tirosinas? [[K3 s. 32]]</div></div>
</section>
<section class="wrap blk ders-sec" id="a03a-ozet"><h2>Resumen</h2><ul class="ozet">
<li>La inhibición de la ECA enlentece dos conversiones: la angiotensina II disminuye, mientras que la bradicinina puede acumularse. [[K3 s. 26]]</li>
<li>En el receptor nicotínico, la corriente de Na⁺ se asocia a despolarización; en el receptor GABA<sub>A</sub>, la conductancia de Cl⁻ se asocia a hiperpolarización. [[K3 s. 27]]</li>
<li>La unidad α de la proteína G interactúa con el efector cuando fija GTP y vuelve al complejo inactivo cuando lo hidroliza. [[K3 s. 29–30]]</li>
<li>La Gs y la Gi tienen efectos opuestos sobre la adenilil ciclasa, mientras que la Gq estimula la fosfolipasa C. [[K3 s. 31]]</li>
<li>El péptido natriurético auricular y el óxido nítrico aumentan el GMPc mediante guanilil ciclasas de localización distinta. [[K3 s. 31–32]]</li>
<li>La señal de la insulina comienza con la fosforilación de tirosinas, y el receptor de esteroides actúa como factor de transcripción. [[K3 s. 32]]</li></ul>
<div data-viz="tamam" data-modul="farmakoloji" data-bolum="03a"></div>
<nav class="ders-gec" aria-label="Entre lecciones"><a href="#/dersler/farmakoloji/02c">← 02c · Eliminación, enfermedad y extremos de la vida</a><a href="#/dersler/farmakoloji/03b">Siguiente: 03b · Interacción fármaco–receptor: agonismo, antagonismo, tolerancia →</a></nav>
</section>`
};
