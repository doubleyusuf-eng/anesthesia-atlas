VERI.sorular = VERI.sorular || {};
VERI.sorular['kl23e-1'] = {
  no: 1, kok: 'Ramas del nervio obturador y área cubierta por el bloqueo', kagit: 'Paper B · Clínica', kaynak: '[[K7 s. 1918–1919]]',
  onermeler: [
    {t:'La contribución del nervio obturador a la sensibilidad de la cara medial del muslo es constante.', d:false, n:'La contribución a la sensibilidad cutánea de la cara medial del muslo varía de una persona a otra. [[K7 s. 1918]]'},
    {t:'El nervio obturador aporta fibras motoras a los aductores de la cadera.', d:true, n:'La inervación motora de los músculos aductores procede del nervio obturador. [[K7 s. 1918]]'},
    {t:'La rama anterior se sitúa entre el aductor corto y el aductor mayor.', d:false, n:'La rama anterior se sitúa entre el aductor largo y el aductor corto. [[K7 s. 1919]]'},
    {t:'Para lograr anestesia completa de la rodilla, el bloqueo obturador se asocia con frecuencia a los bloqueos femoral y ciático.', d:true, n:'Esta combinación se usa con frecuencia por las ramas del nervio obturador que van a la articulación de la rodilla. [[K7 s. 1918]]'},
    {t:'Para el bloqueo obturador, la sonda lineal se coloca proximal al pliegue inguinal.', d:false, n:'La sonda se coloca en la cara medial del muslo, unos 1–2 cm en sentido distal al pliegue. [[K7 s. 1919]]'}
  ]
};
VERI.sorular['kl23e-2'] = {
  no: 2, kok: 'Bloqueo posterior del plexo lumbar: objetivo y seguridad', kagit: 'Paper B · Clínica', kaynak:'[[K7 s. 1920–1924]]',
  onermeler: [
    {t:'Con el paciente en decúbito lateral, el lado que se va a bloquear queda arriba.', d:true, n:'En decúbito lateral, el lado objetivo queda alejado de la mesa. [[K7 s. 1921]]'},
    {t:'El límite de avance de la aguja es 3 cm más allá del primer contacto con la apófisis transversa.', d:true, n:'Si se supera en más de 3 cm la profundidad del primer contacto, la aguja puede salir por delante del psoas. [[K7 s. 1924]]'},
    {t:'En la ecografía, el plexo se busca en la parte anterior del psoas.', d:false, n:'El plexo se identifica como un área hiperecogénica en la parte posterior del músculo. [[K7 s. 1924]]'},
    {t:'El hematoma retroperitoneal es una de las complicaciones de este bloqueo.', d:true, n:'Las estructuras que rodean este objetivo profundo están en riesgo y puede producirse un hematoma retroperitoneal. [[K7 s. 1920]]'},
    {t:'Con volúmenes superiores a 20 mL aumenta el riesgo de afectar la extremidad contralateral.', d:true, n:'Con inyecciones de más de 20 mL aumenta el riesgo de distribución bilateral. [[K7 s. 1924]]'}
  ]
};
VERI.sorular['kl23e-3'] = {
  no:3, kok:'Del canal de los aductores al maléolo medial', kagit:'Paper B · Clínica', kaynak:'[[K7 s. 1925–1928]]',
  onermeler:[
    {t:'El bloqueo del canal de los aductores afecta más al cuádriceps que el bloqueo femoral.', d:false, n:'El bloqueo del canal de los aductores afecta menos al cuádriceps que el bloqueo femoral. [[K7 s. 1925]]'},
    {t:'En el canal de los aductores, el nervio safeno está justo anterior a los vasos femorales.', d:true, n:'Los vasos se encuentran bajo el sartorio y el nervio safeno se sitúa justo delante de ellos. [[K7 s. 1926]]'},
    {t:'Si en el abordaje subsartorial no se identifica el nervio, puede hidrodiseccionarse el plano fascial correspondiente.', d:true, n:'Inyectar anestésico local entre el sartorio y el vasto medial también proporciona en este caso un bloqueo fiable. [[K7 s. 1927]]'},
    {t:'En la técnica proximal con referencias superficiales, la entrada se sitúa 2 cm proximal a la tuberosidad tibial.', d:false, n:'La entrada se sitúa 2 cm distal a la tuberosidad tibial. [[K7 s. 1927]]'},
    {t:'En el bloqueo safeno distal se usan 5 mL de anestésico local a la altura del maléolo medial.', d:true, n:'Se infiltran 5 mL a lo largo de la línea que rodea la cara medial del tobillo. [[K7 s. 1928]]'}
  ]
};

const KL23E_OKUMA = {
  dallar: [
    'Para encontrar la rama anterior, busque el espacio entre el aductor largo y el aductor corto, situado justo debajo. [[K7 s. 1919]]',
    'Para encontrar la rama posterior, pase a la otra cara del aductor corto y siga el espacio entre este y el aductor mayor. [[K7 s. 1919]]'
  ],
  durus: [
    'Cuando se trabaja con referencias superficiales, el paciente se coloca en decúbito lateral. [[K7 s. 1921]]',
    'En decúbito lateral, el lado que se va a bloquear queda arriba. [[K7 s. 1921]]'
  ],
  yuzey: [
    'Palpe primero la línea media y, si se pueden identificar, localice las apófisis espinosas lumbares. [[K7 s. 1924]] Trace la línea que pasa por las apófisis espinosas y la que une los puntos más altos de las dos crestas ilíacas. [[K7 s. 1924]] La línea transversal entre las crestas señala aproximadamente el nivel L4. [[K7 s. 1924]]',
    'Palpe la espina ilíaca posterosuperior (EIPS) y trace desde ella, en dirección craneal, una línea paralela a la línea media. [[K7 s. 1924]] Sobre la línea intercrestal, el punto de entrada de la aguja está donde se unen los tercios medio y lateral de la distancia entre las dos líneas sagitales. [[K7 s. 1924]]',
    'Desde el punto de entrada, haga avanzar en dirección anterior una aguja aislada de 10–15 cm de longitud. [[K7 s. 1924]] La respuesta motora femoral buscada es la contracción del cuádriceps. [[K7 s. 1924]]',
    'Si la aguja toca la apófisis transversa, retírela un poco y, manteniéndose en el plano parasagital, pase por el borde caudal de la apófisis. [[K7 s. 1924]] Para no salir por delante del psoas, no supere en más de 3 cm la profundidad del primer contacto óseo. [[K7 s. 1924]]'
  ],
  ultrason: [
    'Como el objetivo es profundo, coloque primero una sonda curvilínea grande en posición mediosagital y localice las apófisis espinosas lumbares. [[K7 s. 1924]] Al desplazarla hacia el lado de la operación, las apófisis transversas de L2, L3 y L4 forman una imagen de tridente. [[K7 s. 1924]]',
    'Entre las sombras acústicas de las apófisis transversas, localice el psoas por su aspecto estriado. [[K7 s. 1924]] El área hiperecogénica de la parte posterior del músculo corresponde al plexo lumbar. [[K7 s. 1924]]',
    'Avance la aguja larga dentro del plano ecográfico, entre las apófisis transversas de L3 y L4. [[K7 s. 1924]] Se inyectan 20 mL de anestésico local en el plano que contiene las raíces del plexo lumbar. [[K7 s. 1924]]'
  ],
  konum: [
    'Con el paciente en decúbito supino, la rodilla está en flexión leve y la pierna en rotación externa. [[K7 s. 1926]]',
    'Localice el punto medio entre la espina ilíaca anterosuperior y el polo superior de la rótula. [[K7 s. 1926]] A ese nivel, coloque la sonda lineal de alta frecuencia transversalmente en la cara medial del muslo. [[K7 s. 1926]]'
  ],
  yurume: [
    'Sin bloqueo, el dolor limita la distancia que se recorre a pie el primer día tras una artroplastia total de rodilla. [[K7 s. 1925]]',
    'En el paciente con bloqueo femoral, lo que limita la marcha ese mismo día es la debilidad muscular. [[K7 s. 1925]]',
    'El primer día, los pacientes con un catéter para bloqueo continuo del canal de los aductores pueden caminar más lejos que los que reciben un bloqueo femoral y que los que no reciben ningún bloqueo. [[K7 s. 1925]]'
  ],
  safen: [
    'En un punto distal al canal y proximal a la rodilla, obtenga un corte transversal con una sonda lineal de alta frecuencia. [[K7 s. 1927]] Localice el plano fascial situado justo bajo el sartorio, en su unión con el vasto medial. [[K7 s. 1927]] Oriente la aguja de medial a lateral hacia el nervio safeno visible en este plano e inyecte 5–10 mL de anestésico local. [[K7 s. 1927]]',
    'El nervio se identifica con frecuencia entre estos dos músculos. [[K7 s. 1927]] Si no se identifica, hidrodiseccionar el mismo plano fascial con 5–10 mL de anestésico local también proporciona un bloqueo safeno fiable. [[K7 s. 1927]]',
    'Puncione 2 cm distal a la tuberosidad tibial con una aguja de bloqueo corta. [[K7 s. 1927]] Dirija la aguja en dirección medial e infiltre 5–10 mL de anestésico local mientras la hace avanzar hacia la parte posterior de la pierna. [[K7 s. 1927–1928]]',
    'En el tobillo, localice primero el maléolo medial. [[K7 s. 1928]] Infiltre 5 mL de anestésico local a lo largo de una línea que rodea el tobillo por su lado medial. [[K7 s. 1928]]'
  ]
};

const kl23eSematik = {
  yuzey:'A la izquierda, referencias óseas en vista posterior; a la derecha, corte parasagital en la línea de entrada; la escala y la posición de las raíces son esquemáticas. [[K7 s. 1924]]',
  ultrason:'Dibujo de la imagen curvilínea sagital paramediana: a la izquierda craneal, a la derecha caudal. [[K7 s. 1924–1925]]',
  safen:'En la banda de la izquierda se elige el nivel; a la derecha, su corte transversal esquemático; se animan la aguja y la distribución del anestésico local. [[K7 s. 1927–1928]]',
  yurume:'Las ramas nerviosas y la distancia recorrida a pie son esquemáticas; la barra solo muestra el orden de los grupos y no tiene escala. [[K7 s. 1925]]'
};
const kl23eSekil = (id, ad) => `<figure class="viz"><div class="viz-head"><h3>${ad}</h3></div><div data-viz="kl23e_${id}">${KL23E_OKUMA[id].map(t => '<p>'+t+'</p>').join('')}</div><figcaption class="viz-cap" aria-live="polite"></figcaption>${kl23eSematik[id] ? '<p class="viz-foot">'+kl23eSematik[id]+'</p>' : ''}</figure>`;
SAYFALAR['dersler/klinik/23e'] = {
  grup:'dersler', eyebrow:'Clínica · Capítulo 23 · Lección 23e',
  baslik:'Bloqueos del nervio obturador, del canal de los aductores y del nervio safeno',
  lede:'¿Qué nervios bloquearía y a qué nivel para anestesiar la rodilla, facilitar la marcha posoperatoria y suprimir la sensibilidad en la cara medial de la pierna por debajo de la rodilla?',
  html:`
<nav class="wrap ders-nav" aria-label="En esta lección">
${Object.entries({obturator:'Obturador',psoas:'Compartimento del psoas',yuzey:'Referencias superficiales',ultrason:'Ecografía',kanal:'Canal de los aductores',safen:'Safeno',hacim:'Volúmenes',p1:'Part I',p2:'Part II',ozet:'Resumen'}).map(([id,ad])=>'<button type="button" data-scroll="kl23e-'+id+'">'+ad+'</button>').join('')}
</nav>
<section class="wrap blk ders-sec" id="kl23e-obturator"><h2>Nervio obturador · las dos caras del aductor corto</h2>
<p class="intro">Para lograr una anestesia completa en la rodilla suele bloquearse también el nervio obturador, y con ese fin este bloqueo se asocia con frecuencia a los bloqueos femoral y ciático. [[K7 s. 1918]]</p>
${kl23eSekil('dallar','¿Entre qué músculos están las ramas anterior y posterior?')}
<p>El nervio obturador da ramas sensitivas a las articulaciones de la cadera y de la rodilla, y su contribución a la sensibilidad de la cara medial del muslo es variable. [[K7 s. 1918]] Sus fibras motoras inervan los aductores de la cadera. [[K7 s. 1918]] Este bloqueo también puede realizarse para evitar el espasmo de los aductores en la resección transuretral de vejiga cuando no se usa un relajante muscular no despolarizante. [[K7 s. 1918]]</p>
<p>En la cara medial del muslo, el nervio se divide en dos ramas. [[K7 s. 1919]] Coloque la sonda lineal en la cara medial del muslo, unos 1–2 cm en sentido distal al pliegue inguinal, y distinga los tres músculos aductores. [[K7 s. 1919]] Busque las ramas finas, con forma de huso, entre los músculos. [[K7 s. 1919]] Primero marque solo los músculos y luego, tomando el aductor corto como referencia, señale usted mismo en la imagen la posición de las ramas anterior y posterior. [[K7 s. 1919]] Para bloquear ambas ramas se inyectan 8–10 mL de anestésico local entre los planos musculares. [[K7 s. 1919]]</p>
</section>
<section class="wrap blk ders-sec" id="kl23e-psoas"><h2>Abordaje posterior del plexo lumbar · objetivo y estructuras vecinas</h2>
<p class="intro">Las raíces lumbares entran en el cuerpo del psoas por los agujeros vertebrales y avanzan dentro del músculo hasta separarse como nervios terminales. [[K7 s. 1921]] Por eso, en el abordaje posterior el anestésico local se inyecta en el cuerpo del psoas. [[K7 s. 1921]]</p>
${kl23eSekil('durus','En decúbito lateral, ¿qué lado queda arriba?')}
<p>Con guía ecográfica pueden usarse el decúbito lateral, la sedestación o el decúbito prono. [[K7 s. 1921]] Repase las ramas del plexo en <a href="#/dersler/anatomi/04d">la anatomía del plexo lumbar</a>.</p>
<p>Este bloqueo, que alcanza las áreas de los nervios femoral, cutáneo femoral lateral y obturador, es útil en intervenciones en la cadera, la rodilla y la cara anterior del muslo. [[K7 s. 1920–1921]] Si se añade un bloqueo ciático proximal, puede obtenerse anestesia completa de la rodilla. [[K7 s. 1920]]</p>
<h3>Riesgos del objetivo profundo</h3>
<p>Para llegar al plexo hace falta una aguja larga y cerca hay numerosas estructuras sensibles. [[K7 s. 1920–1922]] Por ello, el bloqueo posterior del plexo lumbar es uno de los bloqueos nerviosos periféricos con mayor tasa de complicaciones. [[K7 s. 1920]]</p>
<ul><li>Puede producirse un hematoma retroperitoneal. [[K7 s. 1920]]</li><li>La inyección intravascular del anestésico local puede causar toxicidad. [[K7 s. 1920]]</li><li>La inyección puede realizarse en el espacio intratecal o epidural. [[K7 s. 1920]]</li><li>Puede perforarse la cápsula renal. [[K7 s. 1920]]</li></ul>
</section>
<section class="wrap blk ders-sec" id="kl23e-yuzey"><h2>Abordaje del compartimento del psoas con referencias superficiales</h2>
<p class="intro">El punto de entrada lo determinan las crestas y las dos líneas sagitales; la referencia del límite de profundidad es el primer contacto con la apófisis transversa. [[K7 s. 1924]]</p>
${kl23eSekil('yuzey','De la línea media al punto de entrada y del contacto óseo al límite de seguridad')}
<p>Con una sonda curvilínea grande puede estimarse de antemano la profundidad de la apófisis transversa. [[K7 s. 1924]] Se ha propuesto que esto puede aumentar tanto el éxito como la seguridad. [[K7 s. 1924]]</p>
<div class="note"><b>Volumen y distribución.</b> Valore por separado la profundidad de la aguja y el volumen de inyección. [[K7 s. 1924]] El límite de profundidad se relaciona con el peligro de salir por delante del psoas. [[K7 s. 1924]] Con volúmenes de anestésico local superiores a 20 mL aumenta el riesgo de distribución bilateral y de afectación de la extremidad contralateral. [[K7 s. 1924]]</div>
</section>
<section class="wrap blk ders-sec" id="kl23e-ultrason"><h2>En la ecografía, del tridente al plano de las raíces</h2>
<p class="intro">Primero identifique el músculo entre las sombras óseas y después el plexo lumbar dentro del músculo. [[K7 s. 1924]]</p>
${kl23eSekil('ultrason','Encuentre el espacio de inyección en la imagen L2–L4')}
<p>Las tres apófisis transversas sirven de orientación, pero la aguja pasa por un espacio determinado entre ellas. [[K7 s. 1924–1925]] Sin abrir el último paso del esquema, localice por orden las sombras de L2, L3 y L4. [[K7 s. 1924–1925]] Señale con el dedo el espacio por el que pasará la aguja; después abra el último paso y relacione el espacio elegido con el plano donde se encuentran las raíces. [[K7 s. 1924]]</p>
</section>
<section class="wrap blk ders-sec" id="kl23e-kanal"><h2>Canal de los aductores · analgesia de la rodilla y marcha</h2>
<p class="intro">Para la analgesia de la rodilla y de la cara medial de la pierna puede hacerse una inyección única en el canal de los aductores o usarse un catéter continuo. [[K7 s. 1925]]</p>
${kl23eSekil('konum','Localice el corte a mitad del muslo con el paciente en decúbito supino')}
<p>El canal está limitado medialmente por el sartorio, por delante por el vasto medial y por detrás por los músculos aductores. [[K7 s. 1925]] Entre los nervios que recogen la sensibilidad de la rodilla, el objetivo principal es el nervio safeno, aunque también pueden verse afectados la rama posterior del nervio obturador y el nervio del vasto medial. [[K7 s. 1925–1926]]</p>
<div class="note plain"><b>Nota del Atlas.</b> El libro describe el vasto medial como el límite anterior del canal. En las fuentes de anatomía, el vasto medial es el límite anterolateral y el sartorio forma el techo anteromedial del canal.</div>
<ol><li><b>Localice los vasos.</b> La arteria y la vena femorales se encuentran bajo el sartorio y el nervio safeno queda justo delante de los vasos. [[K7 s. 1926–1927]]</li>
<li><b>Defina el objetivo.</b> Puncione a 2–3 cm del borde lateral de la sonda y haga avanzar la aguja en el plano de la imagen hasta el área triangular situada bajo el sartorio y delante de la arteria. [[K7 s. 1926]]</li>
<li><b>Inyección.</b> Tras aspirar con cuidado y comprobar que no sale sangre, inyecte 15–20 mL de anestésico local. [[K7 s. 1926]]</li></ol>
<p>El cuádriceps se afecta menos que con el bloqueo femoral y esta diferencia puede facilitar la marcha tras la cirugía de rodilla. [[K7 s. 1925]]</p>
${kl23eSekil('yurume','¿Qué limita la marcha el primer día tras la artroplastia?')}
<p>En la figura, seleccione primero el grupo sin bloqueo y después el grupo con bloqueo femoral. En cada selección indique el factor que limita la marcha y luego compare el resultado obtenido con el catéter continuo en el canal. [[K7 s. 1925]]</p>
</section>
<section class="wrap blk ders-sec" id="kl23e-safen"><h2>Nervio safeno · elija el objetivo según el nivel</h2>
<p class="intro">El nervio safeno, la rama más medial del nervio femoral, transmite la sensibilidad de la piel de la cara medial de la pierna y de la articulación del tobillo. [[K7 s. 1927]] Para lograr una anestesia o analgesia completa por debajo de la rodilla, el bloqueo del nervio safeno suele combinarse con el bloqueo ciático. [[K7 s. 1927]]</p>
${kl23eSekil('safen','Sobre la rodilla, tuberosidad tibial o maléolo medial')}
<p>Localizar con ecografía la vena safena cercana a la tuberosidad tibial puede facilitar el abordaje perivascular, que se realiza infiltrando alrededor de la vena. [[K7 s. 1928]] <a href="#/dersler/klinik/23f">Pase a los bloqueos del nervio ciático y del tobillo.</a></p>
</section>
<section class="wrap blk ders-sec" id="kl23e-hacim"><h2>Relacione el volumen de inyección con el objetivo</h2>
<p class="intro">Al elegir el sitio de inyección en la cara medial del muslo, distinga entre las ramas intermusculares del nervio obturador y el objetivo situado delante de los vasos en el canal de los aductores. [[K7 s. 1919]] [[K7 s. 1926]]</p>
<table class="kl23e-hacim"><caption>Lea el objetivo y después muestre el volumen de anestésico local.</caption><thead><tr><th scope="col">Bloqueo y estructura de referencia</th><th scope="col">Volumen</th></tr></thead><tbody>
<tr><th scope="row">Obturador · Espacios intermusculares</th><td><details><summary>Mostrar respuesta</summary>Para bloquear ambas ramas se inyectan 8–10 mL entre los planos musculares de los aductores. [[K7 s. 1919]]</details></td></tr>
<tr><th scope="row">Bloqueo posterior del plexo lumbar · Plano de las raíces</th><td><details><summary>Mostrar respuesta</summary>Con guía ecográfica se inyectan 20 mL en el plano donde se encuentran las raíces nerviosas dentro del psoas. [[K7 s. 1924]]</details></td></tr>
<tr><th scope="row">Canal de los aductores · Delante de la arteria</th><td><details><summary>Mostrar respuesta</summary>En el espacio triangular bajo el sartorio, una vez comprobado por aspiración que no sale sangre, se inyectan 15–20 mL. [[K7 s. 1926]]</details></td></tr>
<tr><th scope="row">Safeno subsartorial · Plano fascial</th><td><details><summary>Mostrar respuesta</summary>Se inyectan 5–10 mL entre el sartorio y el vasto medial. [[K7 s. 1927]]</details></td></tr>
<tr><th scope="row">Safeno proximal · Tuberosidad tibial</th><td><details><summary>Mostrar respuesta</summary>Con una aguja corta se infiltran 5–10 mL mientras se avanza desde un punto distal a la tuberosidad hacia la parte posterior de la pierna. [[K7 s. 1927–1928]]</details></td></tr>
<tr><th scope="row">Safeno distal · Maléolo medial</th><td><details><summary>Mostrar respuesta</summary>En la línea de infiltración que rodea la cara medial del tobillo, el volumen es de 5 mL. [[K7 s. 1928]]</details></td></tr></tbody></table>
<p>El mismo volumen puede corresponder a dos objetivos distintos. [[K7 s. 1927–1928]] Por ejemplo, en el abordaje subsartorial, 5–10 mL se inyectan en el plano fascial, mientras que en la técnica proximal con referencias superficiales el mismo volumen se infiltra a medida que avanza la aguja. [[K7 s. 1927–1928]]</p>
</section>
<section class="wrap blk ders-sec" id="kl23e-p1"><h2>Part I · Verdadero/falso múltiple</h2>
<div class="viz"><div data-viz="mtf" data-q="kl23e-1"></div></div>
<div class="viz"><div data-viz="mtf" data-q="kl23e-2"></div></div>
<div class="viz"><div data-viz="mtf" data-q="kl23e-3"></div></div></section>
<section class="wrap blk ders-sec" id="kl23e-p2"><h2>Part II · SOE 3 · Anestesia clínica</h2>
<div class="card soe-soru"><b>Pregunta inicial</b><p>Está planificando la analgesia tras una artroplastia total de rodilla. Teniendo en cuenta el objetivo de caminar el primer día, ¿qué bloqueo elegiría? Explique su abordaje desde la posición de la sonda hasta la inyección. [[K7 s. 1925–1926]]</p></div>
<h3>Esquema de respuesta</h3><ol class="iskelet"><li>El bloqueo del canal de los aductores, con una inyección única o mediante una técnica continua, proporciona analgesia de la rodilla y afecta menos al cuádriceps que el bloqueo femoral. [[K7 s. 1925]]</li>
<li>Con el paciente en decúbito supino, rote la pierna hacia fuera, flexione levemente la rodilla y obtenga un corte transversal en la cara medial del muslo a media altura con una sonda lineal. [[K7 s. 1926]]</li>
<li>Identifique los vasos femorales bajo el sartorio y el nervio safeno delante de ellos. [[K7 s. 1926]]</li>
<li>Introduzca la aguja en el plano a 2–3 cm del borde lateral de la sonda y dirija la aguja al triángulo situado delante de la arteria. [[K7 s. 1926]] Tras comprobar que no se obtiene sangre al aspirar, inyecte 15–20 mL de anestésico local. [[K7 s. 1926]]</li></ol>
<div class="note"><b>Dibuje/Explique.</b> Dibuje los límites medial, anterior y posterior del canal y sitúe el nervio safeno delante de la arteria y de la vena. [[K7 s. 1925–1926]]</div>
<h3>Posibles preguntas adicionales</h3><ul><li>¿Qué rama del nervio obturador puede verse afectada por el bloqueo del canal? [[K7 s. 1926]]</li><li>Si en el corte subsartorial no se identifica el nervio, ¿qué haría y en qué plano? [[K7 s. 1927]]</li><li>En el bloqueo posterior del plexo lumbar, si contacta con la apófisis transversa, ¿en qué dirección avanzaría y hasta dónde? [[K7 s. 1924]]</li></ul></section>
<section class="wrap blk ders-sec" id="kl23e-ozet"><h2>Resumen</h2><ul class="ozet"><li>El músculo que separa las dos ramas del nervio obturador es el aductor corto. [[K7 s. 1919]]</li><li>En el bloqueo del psoas, el límite de 3 cm se refiere al primer contacto óseo y la advertencia de volúmenes superiores a 20 mL, a la distribución bilateral. [[K7 s. 1924]]</li><li>En el bloqueo del canal, el objetivo es la zona delante de la arteria; en el bloqueo safeno subsartorial, es el plano entre el sartorio y el vasto medial. [[K7 s. 1926–1927]]</li></ul>
<div data-viz="tamam" data-modul="klinik" data-bolum="23e"></div>
<nav class="ders-gec" aria-label="Entre lecciones"><a href="#/dersler/klinik/23d">← Bloqueos del plexo lumbar, femoral, de la fascia ilíaca y del nervio cutáneo femoral lateral</a><a href="#/dersler/klinik/23f">Siguiente: Bloqueos del nervio ciático (parasacro, subglúteo, poplíteo), del tobillo y PENG →</a></nav></section>`
};
