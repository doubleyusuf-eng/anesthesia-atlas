VERI.sorular = VERI.sorular || {};
VERI.sorular['far05-1'] = {
  no: 1, kok: 'Isomería estructural, tautomería e isomería geométrica', kagit: 'Paper A · Farmacología', kaynak: '[[K3 s. 46–47]]',
  onermeler: [
    { t: 'En los isómeros estructurales, los átomos se unen en el mismo orden.', d: false, n: 'La fórmula molecular es la misma, pero cambia el orden en que se unen los átomos. [[K3 s. 46]]' },
    { t: 'A pH fisiológico, el midazolam forma un anillo de siete miembros no ionizado.', d: true, n: 'Esta estructura, formada a pH 7,4, es soluble en lípidos. [[K3 s. 46]]' },
    { t: 'La metoxamina actúa principalmente a través de los receptores β-adrenérgicos.', d: false, n: 'El efecto de la metoxamina está mediado principalmente por los receptores α-adrenérgicos. [[K3 s. 46]]' },
    { t: 'En la disposición trans, los grupos comparados están del mismo lado del plano.', d: false, n: 'El mismo lado corresponde a cis y los lados opuestos, a trans. [[K3 s. 47]]' },
    { t: 'La mayor proporción del mivacurio corresponde al isómero trans-trans.', d: true, n: 'Trans-trans representa el 58%, cis-trans el 36% y cis-cis el 6%. [[K3 s. 47]]' }
  ]
};
VERI.sorular['far05-2'] = {
  no: 2, kok: 'Centro quiral y enantiómeros', kagit: 'Paper A · Farmacología', kaynak: '[[K3 s. 48–49]]',
  onermeler: [
    { t: 'Un nitrógeno cuaternario con cuatro grupos distintos puede ser un centro quiral.', d: true, n: 'Los enlaces de los cuatro grupos se orientan hacia los vértices del tetraedro. [[K3 s. 48]]' },
    { t: 'El símbolo S indica que el plano de polarización de la luz gira a la izquierda.', d: false, n: 'S indica la configuración absoluta. El plano de polarización puede girar en cualquiera de los dos sentidos. [[K3 s. 48]]' },
    { t: 'Un par de enantiómeros consta de dos imágenes especulares no superponibles.', d: true, n: 'Los miembros del par son imágenes especulares no superponibles entre sí. [[K3 s. 48]]' },
    { t: 'Las potencias de los enantiómeros del etomidato difieren de forma notable.', d: true, n: 'El libro cita el isoflurano como ejemplo de potencia similar y el etomidato como ejemplo de gran diferencia. [[K3 s. 49]]' },
    { t: 'Los cuatro centros quirales del atracurio son carbonos.', d: false, n: 'Dos son carbonos y dos son nitrógenos cuaternarios. [[K3 s. 49]]' }
  ]
};
VERI.sorular['far05-3'] = {
  no: 3, kok: 'Lugar de los isómeros en los preparados farmacológicos', kagit: 'Paper A · Farmacología', kaynak: '[[K3 s. 49–50]]',
  onermeler: [
    { t: 'El propofol es un ejemplo de mezcla racémica.', d: false, n: 'El propofol no tiene ni un centro quiral ni una estructura que permita la isomería geométrica. [[K3 s. 49]]' },
    { t: 'En una mezcla racémica, los dos enantiómeros están en cantidades iguales.', d: true, n: 'Una mezcla racémica se define por la presencia de ambos enantiómeros en la misma proporción. [[K3 s. 50]]' },
    { t: 'Durante la purificación puede producirse racemización.', d: true, n: 'Que el preparado de atropina contenga ambos isómeros es un ejemplo de ello. [[K3 s. 50]]' },
    { t: 'La levobupivacaína es S-bupivacaína.', d: true, n: 'El preparado enantioméricamente puro contiene la forma S de la bupivacaína. [[K3 s. 50]]' },
    { t: 'En las mezclas de varios isómeros, las proporciones de los componentes dependen del proceso de síntesis.', d: true, n: 'La síntesis determina las proporciones relativas de los isómeros presentes en el preparado. [[K3 s. 50]]' }
  ]
};

const A05_NAV = [['yapi','Estructura y pH'],['geometri','Cis y trans'],['kiralite','R y S'],['preparat','Preparados'],['p1','Part I'],['p2','Part II'],['ozet','Resumen']];

SAYFALAR['dersler/farmakoloji/05'] = {
  grup: 'dersler', eyebrow: 'Farmacología · Parte 1 · Capítulo 5', baslik: 'Isomería',
  lede: 'La misma fórmula molecular puede corresponder a disposiciones atómicas distintas y, a veces, a efectos farmacológicos muy diferentes. [[K3 s. 46]]',
  html: `
<nav class="wrap ders-nav" aria-label="En esta lección">${A05_NAV.map(([id,ad],i) => `<button type="button" data-scroll="a05-${id}"><span>${String(i+1).padStart(2,'0')}</span>${ad}</button>`).join('')}</nav>
<section class="wrap blk ders-sec" id="a05-yapi">
  <h2>Isomería estructural y tautomería</h2>
  <p class="intro">Los isómeros tienen la misma fórmula molecular. [[K3 s. 46]] En los isómeros estructurales cambia el orden en que se unen los átomos; en los estereoisómeros se conservan los enlaces y cambia la disposición tridimensional. [[K3 s. 46]]</p>
  <div class="viz"><div class="viz-head"><h3>El midazolam al cambiar el pH</h3></div><div data-viz="a05_ph"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Esquemático/cualitativo. [[K3 s. 46]]</p></div>
  <p>La <b>tautomería</b> es la interconversión dinámica entre dos formas de una misma molécula. [[K3 s. 46]] Con frecuencia la desencadena un cambio en el medio físico. [[K3 s. 46]] En el midazolam, la formación del anillo aumenta la solubilidad en lípidos, facilita el paso por la barrera hematoencefálica y acelera la llegada al lugar de acción en el sistema nervioso central. [[K3 s. 46]] En la morfina y el tiopental se observa, en cambio, la interconversión ceto-enólica. [[K3 s. 46]]</p>
  <p>Según el grado de semejanza estructural, los efectos de dos isómeros pueden ser iguales o muy distintos. [[K3 s. 46]]</p>
  <div class="tbl-wrap"><table class="tbl a05-tablo"><thead><tr><th>Par de isómeros estructurales</th><th>Comparación farmacológica</th></tr></thead><tbody>
    <tr><td>Isoflurano y enflurano<br>C₃H₂ClF₅O [[K3 s. 47]]</td><td>Ambos son anestésicos volátiles. [[K3 s. 46]]</td></tr>
    <tr><td>Prednisolona y aldosterona</td><td>La prednisolona tiene efecto glucocorticoide y mineralocorticoide. [[K3 s. 46]] En la aldosterona predomina el efecto mineralocorticoide. [[K3 s. 46]]</td></tr>
    <tr><td>Isoprenalina y metoxamina</td><td>Sus efectos cardiovasculares difieren. [[K3 s. 46]] La isoprenalina actúa a través de los receptores β-adrenérgicos y la metoxamina, principalmente a través de los receptores α-adrenérgicos. [[K3 s. 46]]</td></tr>
    <tr><td>Dihidrocodeína y dobutamina<br>C₁₈H₂₃NO₃ [[K3 s. 47]]</td><td>A pesar de la fórmula común, sus efectos farmacológicos son muy distintos. [[K3 s. 46]]</td></tr>
  </tbody></table></div>
</section>
<section class="wrap blk ders-sec" id="a05-geometri">
  <h2>Isomería geométrica</h2>
  <p class="intro">La estereoisomería puede ser geométrica u óptica. [[K3 s. 46]] En la isomería geométrica, un doble enlace o un anillo restringe el giro libre de los grupos unidos. [[K3 s. 47]]</p>
  <div class="viz"><div class="viz-head"><h3>Interprete la disposición de los dos anillos del mivacurio</h3></div><div data-viz="a05_halka"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Vista oblicua esquemática. A y B indican los dos grupos que se comparan en cada anillo. [[K3 s. 47]]</p></div>
  <p>Los dos átomos que portan grupos distintos suelen ser carbonos. [[K3 s. 47]] Si los grupos están del mismo lado del plano definido por el doble enlace o el anillo, la disposición es <b>cis</b>; si están en lados opuestos, es <b>trans</b>. [[K3 s. 47]]</p>
  <p>En los relajantes musculares bisbencilisoquinolínicos, como el mivacurio, una cadena de carbono con ésteres une dos grupos heterocíclicos idénticos. [[K3 s. 47]] Como cada grupo contiene un anillo plano, se indica por separado la disposición de cada anillo mediante un prefijo. [[K3 s. 47]] En la figura, lea el primer prefijo en el anillo de la izquierda y el segundo en el de la derecha. En el mivacurio, trans-trans representa el 58%, cis-trans el 36% y cis-cis el 6%. [[K3 s. 47]] El cisatracurio es un ejemplo de disposición cis-cis. [[K3 s. 47]]</p>
</section>
<section class="wrap blk ders-sec" id="a05-kiralite">
  <h2>Isomería óptica y centros quirales</h2>
  <p class="intro">Cuando cuatro grupos químicos distintos se unen a un carbono o a un nitrógeno cuaternario, los enlaces se orientan hacia los vértices de un tetraedro. [[K3 s. 48]] Las dos disposiciones de este centro quiral son imágenes especulares no superponibles. [[K3 s. 48]]</p>
  <div class="viz"><div class="viz-head"><h3>Distinga R y S siguiendo los números atómicos</h3></div><div data-viz="a05_yon"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Esquemático/cualitativo. El grupo de menor número atómico se orienta en dirección opuesta al observador. [[K3 s. 48]]</p></div>
  <p>En la figura, sitúe primero detrás el grupo de menor número atómico. [[K3 s. 48]] Si al recorrer los otros tres átomos de mayor a menor avanza en el sentido de las agujas del reloj, está viendo la forma R; si lo hace en sentido contrario, la forma S. [[K3 s. 48]]</p>
  <p>En un solo centro quiral, <b>R (rectus)</b> y <b>S (sinister)</b> definen la disposición espacial absoluta. [[K3 s. 48]] Estas dos formas son enantiómeros entre sí. [[K3 s. 48]] Los antiguos nombres dextro (d, +) y laevo (l, −) indican si el plano de polarización de la luz gira a la derecha o a la izquierda. [[K3 s. 48]] La forma S puede hacer girar el plano de polarización en cualquiera de los dos sentidos. [[K3 s. 48]]</p>
  <ul>
    <li><b>Fármacos con un solo centro.</b> La warfarina, la ketamina, el etomidato, el isoflurano y el halotano tienen formas R y S. [[K3 s. 48]] La bupivacaína y la ropivacaína también pertenecen a este grupo. [[K3 s. 49]]</li>
    <li><b>Efecto.</b> La disposición tridimensional suele determinar la farmacodinamia a nivel molecular. [[K3 s. 48]] Cuando el efecto está mediado por receptores, la actividad de los enantiómeros puede diferir de forma notable. [[K3 s. 48]] Si el efecto depende de una propiedad fisicoquímica, cabe esperar una actividad similar. [[K3 s. 48]]</li>
    <li><b>Potencia.</b> La potencia de los dos enantiómeros es similar en el isoflurano y muy distinta en el etomidato. [[K3 s. 49]]</li>
  </ul>
  <h3>Varios centros quirales</h3>
  <p>Con varios centros quirales, no todos los estereoisómeros son imágenes especulares entre sí; el libro usa el término diastereoisómero para ellos. [[K3 s. 49]] En el atracurio son centros quirales dos carbonos y dos nitrógenos cuaternarios. [[K3 s. 49]] Para estos cuatro centros existen teóricamente 16 disposiciones, pero por simetría interna solo resultan 10 estructuras distintas. [[K3 s. 49]]</p>
  <div class="note plain"><b>Nota del Atlas.</b> El libro da n² como límite superior. Lo correcto es que, para n centros quirales independientes, el máximo es 2ⁿ estereoisómeros.</div>
  <div class="note plain"><b>Nota del Atlas.</b> El libro denomina en conjunto diastereoisómeros a los isómeros de varios centros. Lo correcto es que, dentro de este conjunto, los pares que son imágenes especulares son enantiómeros, y los pares de estereoisómeros que no son imágenes especulares entre sí son diastereoisómeros.</div>
</section>
<section class="wrap blk ders-sec" id="a05-preparat">
  <h2>¿Qué isómeros contiene el preparado?</h2>
  <p class="intro">Muchos fármacos anestésicos se presentan como mezclas de isómeros. [[K3 s. 50]] En cambio, el sevoflurano, el propofol y la dopamina no tienen ni un centro quiral ni una estructura que permita la isomería geométrica. [[K3 s. 49]]</p>
  <div class="viz"><div class="viz-head"><h3>Elija el preparado de bupivacaína</h3></div><div data-viz="a05_karisim"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Composición esquemática. Los símbolos representan el centro quiral de los dos enantiómeros. [[K3 s. 50]]</p></div>
  <p>En la naturaleza, por la selectividad de las enzimas, las moléculas quirales suelen existir como un único isómero (por ejemplo, la D-glucosa). [[K3 s. 50]] Para el uso médico, la purificación conduce con frecuencia a la racemización; por eso el preparado de atropina contiene ambos isómeros. [[K3 s. 50]]</p>
  <div class="tbl-wrap"><table class="tbl a05-tablo"><thead><tr><th>Preparado</th><th>Composición y ejemplos</th></tr></thead><tbody>
    <tr><td>Mezcla racémica</td><td>Los dos enantiómeros de un fármaco con un solo centro quiral están en cantidades iguales. [[K3 s. 50]] Entre los ejemplos figuran el isoflurano, la warfarina, la bupivacaína, la ketamina y la adrenalina. [[K3 s. 50]]</td></tr>
    <tr><td>Preparado enantioméricamente puro</td><td>Producir únicamente el isómero más activo o menos tóxico puede aportar una ventaja clínica. [[K3 s. 50]] Ejemplos son el R-etomidato, la S-bupivacaína (levobupivacaína), la S-ropivacaína, la S-ketamina, el S-ketoprofeno (dexketoprofeno), la S-medetomidina (dexmedetomidina) y la R-noradrenalina. [[K3 s. 50]]</td></tr>
    <tr><td>Mezcla de varios isómeros</td><td>El preparado puede contener todos los isómeros geométricos y ópticos posibles de estructuras de carbono complejas, o solo una parte de ellos. [[K3 s. 50]] Las proporciones las determina el proceso de síntesis. [[K3 s. 50]] La lista del libro incluye vecuronio, pancuronio, atracurio, efedrina, morfina, fentanilo y remifentanilo. [[K3 s. 50]]</td></tr>
  </tbody></table></div>
  <div class="note plain"><b>Nota del Atlas.</b> El libro cita el fentanilo y el remifentanilo como ejemplos de mezclas de varios isómeros. Lo correcto es que la estructura estándar de ambos compuestos originales no contiene estereocentros que generen tales isómeros.</div>
  <p>Aunque las proporciones de la mezcla sean iguales, las contribuciones farmacodinámicas y farmacocinéticas de los isómeros pueden ser muy distintas. [[K3 s. 50]] Un solo isómero puede ser el responsable de los efectos adversos o de la toxicidad. [[K3 s. 50]]</p>
</section>
<section class="wrap blk ders-sec" id="a05-p1">
  <h2>Part I · MTF</h2><p>Marque cada afirmación como verdadera o falsa.</p>
  <div class="viz"><div data-viz="mtf" data-q="far05-1"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="far05-2"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="far05-3"></div></div>
</section>
<section class="wrap blk ders-sec" id="a05-p2">
  <h2>Part II · SOE 2 · Farmacología</h2>
  <div class="card soe-soru"><span class="tag basic">Pregunta de apertura</span><p>¿Cómo distingue los isómeros según la conectividad de los átomos y su disposición espacial? Explíquelo a partir de los preparados de mivacurio y de bupivacaína.</p></div>
  <h3>Esquema de respuesta</h3><ol class="iskelet">
    <li>Parta de la fórmula molecular común. En los isómeros estructurales cambia la conectividad de los átomos, que se conserva en los estereoisómeros. [[K3 s. 46]]</li>
    <li>En la isomería geométrica, la restricción del giro mantiene los grupos del mismo lado o en lados opuestos. [[K3 s. 47]]</li>
    <li>Para los dos anillos del mivacurio, dé las proporciones: trans-trans 58%, cis-trans 36% y cis-cis 6%. [[K3 s. 47]]</li>
    <li>En la isomería óptica, un único centro quiral da las formas R y S, imágenes especulares entre sí. [[K3 s. 48]]</li>
    <li>En la bupivacaína racémica, los dos enantiómeros están en la misma proporción. La levobupivacaína contiene solo la forma S. [[K3 s. 50]] Una misma proporción no implica un mismo efecto. [[K3 s. 50]]</li>
  </ol>
  <div class="cols"><div class="note"><b>Dibuje.</b> A partir de la fórmula común, trace una rama para los isómeros estructurales y otra para los estereoisómeros. [[K3 s. 46]] En la rama de los estereoisómeros, muestre la vista lateral de los anillos del mivacurio y el par R/S de la bupivacaína. [[K3 s. 47–49]] Bajo el dibujo de la bupivacaína, separe los preparados racémico y S puro. [[K3 s. 50]]</div>
  <div class="note plain"><b>Posibles preguntas adicionales.</b> ¿Indica el símbolo S el sentido de la rotación óptica? [[K3 s. 48]] ¿Por qué el atracurio tiene solo 10 estructuras distintas? [[K3 s. 49]] ¿Cómo influye el pH en la llegada del midazolam a su lugar de acción? [[K3 s. 46]]</div></div>
</section>
<section class="wrap blk ders-sec" id="a05-ozet">
  <h2>Resumen</h2><ul class="ozet">
    <li>Para distinguir los isómeros estructurales, compare la conectividad de los átomos. Si es la misma, compare la disposición espacial para distinguir los estereoisómeros. [[K3 s. 46]]</li>
    <li>A pH 7,4, el midazolam adopta la forma cíclica, soluble en lípidos. [[K3 s. 46]]</li>
    <li>Para cis y trans se observa de qué lado del plano están los grupos. [[K3 s. 47]]</li>
    <li>R/S indica la configuración absoluta; (+)/(−), el sentido de giro del plano de polarización de la luz. [[K3 s. 48]]</li>
    <li>La simetría interna puede reducir el número de estereoisómeros distintos. [[K3 s. 49]]</li>
    <li>En la mezcla racémica, los dos enantiómeros están en la misma proporción. En el preparado puro solo está el isómero elegido. [[K3 s. 50]]</li>
  </ul>
  <div data-viz="tamam" data-modul="farmakoloji" data-bolum="05"></div>
  <nav class="ders-gec" aria-label="Entre lecciones"><a href="#/dersler/farmakoloji/04">← 4 · Interacción farmacológica</a><a href="#/dersler/farmakoloji/06a">Siguiente: 06a · Conceptos matemáticos →</a></nav>
</section>`
};
