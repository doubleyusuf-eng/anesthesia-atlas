VERI.sorular = VERI.sorular || {};
VERI.sorular['kl23f-1'] = {
  no: 1, kagit: 'Paper B · Clínica', kok: 'Elección del nivel del bloqueo ciático', kaynak: '[[K7 s. 1928–1932]]',
  onermeler: [
    {t:'El bloqueo ciático anestesia por sí solo la piel de la cara medial del tobillo.', d:false, n:'El nervio safeno transmite la sensibilidad cutánea de la cara medial de la pierna y del tobillo. [[K7 s. 1928]]'},
    {t:'El abordaje parasacro abarca de forma fiable el nervio cutáneo femoral posterior.', d:true, n:'A este nivel se bloquean juntas las ramas terminales del plexo sacro. [[K7 s. 1929]]'},
    {t:'En el corte subglúteo el nervio ciático se sitúa en un plano más profundo que el cuadrado femoral.', d:false, n:'El nervio, de sección triangular, se ve sobre el cuadrado femoral, justo debajo de la fascia glútea. [[K7 s. 1930]]'},
    {t:'El abordaje poplíteo preserva en gran medida la función de los isquiotibiales.', d:true, n:'Poder levantar el pie con la flexión de la rodilla facilita la marcha. [[K7 s. 1932]]'},
    {t:'En el bloqueo parasacro, la única respuesta esperada a la estimulación es la contracción glútea.', d:false, n:'Al avanzar la aguja se busca una respuesta motora en la pierna o el pie. [[K7 s. 1930]]'}
  ]
};
VERI.sorular['kl23f-2'] = {
  no: 2, kagit:'Paper B · Clínica', kok:'Corte ecográfico poplíteo e inyección', kaynak:'[[K7 s. 1932–1935]]',
  onermeler: [
    {t:'En el corte descrito de la parte superior de la fosa poplítea, la vena poplítea queda lateral a la arteria.', d:true, n:'De medial a lateral se suceden el tendón del semitendinoso, la arteria y la vena. [[K7 s. 1932]]'},
    {t:'Para la anestesia quirúrgica se busca que el anestésico rodee por completo el nervio.', d:true, n:'Para lograr esta distribución suele ser necesario reorientar la punta de la aguja y administrar el fármaco en dosis fraccionadas. [[K7 s. 1935]]'},
    {t:'Si solo se busca analgesia, la distribución circunferencial es obligatoria.', d:false, n:'Se acepta una inyección única en un plano superficial o profundo respecto al nervio. [[K7 s. 1935]]'},
    {t:'La inyección subparaneural reduce el volumen necesario para el bloqueo quirúrgico.', d:true, n:'La inyección dentro de la vaina paraneural también acelera el inicio. [[K7 s. 1935]]'},
    {t:'El daño axonal causado por una inyección intrafascicular es transitorio.', d:false, n:'La inyección dentro del fascículo puede causar un daño axonal irreversible. [[K7 s. 1935]]'}
  ]
};
VERI.sorular['kl23f-3'] = {
  no:3, kagit:'Paper B · Clínica', kok:'Nervios del tobillo y PENG', kaynak:'[[K7 s. 1936–1940]]',
  onermeler: [
    {t:'El nervio peroneo superficial transmite la sensibilidad del primer espacio interdigital dorsal.', d:false, n:'El primer espacio interdigital dorsal pertenece al territorio sensitivo del nervio peroneo profundo. [[K7 s. 1936]]'},
    {t:'El nervio safeno es una rama terminal del nervio femoral.', d:true, n:'De los cinco nervios sensitivos del pie, el safeno es el único que no procede del ciático. [[K7 s. 1936]]'},
    {t:'Para el nervio sural, la inyección se hace en el tejido subcutáneo por detrás del maléolo lateral.', d:true, n:'El volumen de infiltración descrito es de 5 mL. [[K7 s. 1939]]'},
    {t:'El bloqueo del tobillo no alivia el dolor causado por un torniquete colocado por debajo de la rodilla.', d:true, n:'Aunque el bloqueo anestesia el pie, no proporciona analgesia para el dolor causado por un torniquete colocado por debajo de la rodilla. [[K7 s. 1938–1939]]'},
    {t:'El objetivo del bloqueo PENG son las ramas articulares que van a la cápsula anterior de la cadera.', d:true, n:'El bloqueo de plano fascial se dirige a las ramas articulares de los nervios femoral y obturador. [[K7 s. 1939]]'}
  ]
};

const KL23F_NAV = [
  ['duzey','Nivel del bloqueo'], ['parasakral','Parasacro'], ['subgluteal','Subglúteo'],
  ['popliteal','Poplíteo'], ['bilek','Tobillo'], ['peng','PENG'],
  ['p1','Part I'], ['p2','Part II'], ['ozet','Resumen']
];
// Her seçenek için klinik soru, karar yolundaki basamaklar ve kaynaklı gerekçe.
const KL23F_YOLLAR = {
  duzey: [
    {ad:'Muslo (post.)', yol:['Piel posterior del muslo','Nervio cutáneo femoral posterior','Bloqueo parasacro'], metin:'El nervio cutáneo femoral posterior transmite la sensibilidad de la piel que se extiende desde la cara posterior del muslo hasta la fosa poplítea. [[K7 s. 1929]] Cuanto más proximal es el abordaje, más probable es que este nervio también se bloquee. [[K7 s. 1929]]'},
    {ad:'Rodilla (post.)', yol:['Cirugía de la cara posterior de la rodilla','Bloqueo del nervio femoral o del plexo lumbar','Combinar con un bloqueo ciático subglúteo'], metin:'Si en la cirugía de rodilla se va a añadir un bloqueo ciático al del nervio femoral o al del plexo lumbar, el libro prefiere el abordaje subglúteo. [[K7 s. 1930]]'},
    {ad:'Pie y tobillo', yol:['Cirugía del pie o del tobillo','Bloqueo ciático poplíteo','Bloqueo safeno para la zona medial'], metin:'El bloqueo poplíteo proporciona una cobertura amplia en la cirugía del pie y del tobillo. [[K7 s. 1932]] Para una anestesia completa por debajo de la rodilla puede añadirse al bloqueo ciático un bloqueo safeno o femoral. [[K7 s. 1932]]'}
  ],
  subgluteal: [
    {ad:'Ventana ósea', yol:['Posición de Sims o decúbito prono','Sonda transversal, entre los dos huesos','Ambos huesos en un corte'], metin:'El paciente está en posición de Sims o en decúbito prono. Se coloca una sonda convexa ancha en sentido transversal en el punto medio entre la tuberosidad isquiática y el trocánter mayor; los dos huesos deben verse en el mismo corte. [[K7 s. 1930]] En un paciente muy delgado puede bastar una sonda lineal. [[K7 s. 1930]]'},
    {ad:'Corte del nervio', yol:['Músculos glúteos','Nervio triangular bajo la fascia profunda','Cuadrado femoral'], metin:'Siga la fascia que marca el límite profundo de los músculos glúteos. [[K7 s. 1930]] El nervio ciático se ve aproximadamente a mitad de camino entre los dos huesos, justo bajo la fascia y sobre el cuadrado femoral. [[K7 s. 1930]]'},
    {ad:'Aguja y distribución', yol:['Lado del trocánter mayor','Punta de la aguja bajo el glúteo mayor','Distribución alrededor del nervio'], metin:'Se hace avanzar la aguja desde un punto inmediatamente lateral a la sonda, en el plano ecográfico. [[K7 s. 1932]] Cuando se ve la punta bajo el glúteo mayor, junto al nervio, se observa cómo el anestésico local se distribuye a su alrededor. [[K7 s. 1932]]'}
  ],
  popliteal: [
    {ad:'Anestesia quirúrgica', yol:['Bloqueo quirúrgico','Reorientar la punta e inyectar en dosis fraccionadas','Distribución por toda la circunferencia del nervio'], metin:'Por lo general hay que administrar el fármaco en varias inyecciones de pequeño volumen y reorientar la punta de la aguja. [[K7 s. 1935]] En el corte ecográfico debe verse que el anestésico local rodea por completo el nervio. [[K7 s. 1935]]'},
    {ad:'Solo analgesia', yol:['Analgesia','Abordaje superficial o profundo','Una inyección única es aceptable'], metin:'Si no se requiere anestesia quirúrgica, puede bastar una inyección única en un plano profundo o superficial respecto al nervio. [[K7 s. 1935]] En ese caso, entrar en la vaina paraneural aporta poco beneficio. [[K7 s. 1935]]'},
    {ad:'Dentro de la vaina', yol:['Inyección subparaneural','Inicio más rápido, menor volumen','Evitar entrar en el fascículo'], metin:'La inyección dentro de la vaina paraneural acelera el inicio del bloqueo quirúrgico y reduce el volumen necesario. [[K7 s. 1935]] La inyección intrafascicular, en cambio, puede causar un daño axonal irreversible. [[K7 s. 1935]]'}
  ],
  bilek: [
    {ad:'Peroneo profundo', yol:['Primer espacio interdigital dorsal','Lateral al pulso de la arteria dorsal del pie','Contacto óseo → 5 mL al retirar'], metin:'En el surco entre los tendones del extensor largo del dedo gordo y del extensor largo de los dedos suele palparse el pulso de la arteria dorsal del pie. [[K7 s. 1939]] Se introduce una aguja corta y fina perpendicularmente a la piel, justo lateral al pulso; tras tocar el hueso, se administran 5 mL de anestésico local mientras se retira. [[K7 s. 1939]] El nervio transmite la sensibilidad del primer espacio interdigital dorsal e inerva los músculos extensores de los dedos. [[K7 s. 1936]]'},
    {ad:'Peroneo superficial', yol:['Dorso del pie y dedos','Desde la misma entrada hacia el maléolo lateral','5 mL subcutáneos'], metin:'Desde el mismo punto de entrada anterior, se administran 5 mL de anestésico local por vía subcutánea hacia el maléolo lateral para formar un habón. [[K7 s. 1939]] Lleva la sensibilidad del dorso del pie y de los dedos (salvo el primer espacio). [[K7 s. 1936]]'},
    {ad:'Safeno', yol:['Zona anteromedial del pie','Desde la misma entrada hacia el maléolo medial','Infiltrar en sentido medial · 5 mL'], metin:'La aguja se retira y se reorienta en sentido medial desde el mismo punto de entrada; se administran 5 mL de anestésico local hacia el maléolo medial. [[K7 s. 1939]] El nervio transmite la sensibilidad de la zona anteromedial del pie. [[K7 s. 1936]]'},
    {ad:'Tibial', yol:['Ramas plantares y calcáneas','Pulso detrás del maléolo medial','5 mL bajo el retináculo flexor'], metin:'Detrás del maléolo medial se palpa el pulso de la arteria tibial posterior. [[K7 s. 1939]] Con una aguja corta y fina se entra justo por detrás de la arteria y se administran 5 mL en el espacio situado bajo el retináculo flexor. [[K7 s. 1939]] El nervio transmite la sensibilidad del talón, de la zona medial y parte de la zona lateral de la planta del pie y de las puntas de los dedos. [[K7 s. 1936]]'},
    {ad:'Sural', yol:['Nervio sural','Detrás del maléolo lateral','5 mL subcutáneos'], metin:'Se infiltran 5 mL de anestésico local por vía subcutánea por detrás del maléolo lateral. [[K7 s. 1939]] El nervio transmite la sensibilidad de la cara lateral del pie. [[K7 s. 1936]]'}
  ],
  peng: [
    {ad:'Objetivo', yol:['Nervios femoral y obturador','Ramas articulares que van a la cápsula anterior','Analgesia de cadera'], metin:'El bloqueo del grupo nervioso pericapsular (PENG) se dirige, en un plano fascial, a las ramas articulares de los nervios femoral y obturador que alcanzan la cápsula anterior de la cadera. [[K7 s. 1939]] El objetivo es la analgesia de cadera sin bloqueo motor. [[K7 s. 1939–1940]]'},
    {ad:'Evidencia', yol:['Al redactarse el libro','Series de casos y estudios en curso','Posibilidad de preservar la función motora'], metin:'En el momento de escribirse el libro, los datos que respaldaban su uso se limitaban a series de casos y las investigaciones clínicas seguían en curso. [[K7 s. 1940]]'}
  ]
};

const KL23F_RESIMLER = {
  yan: {ad:'Decúbito lateral', resim:'../img/klinik/23f-parasakral.webp', boy:577, noktalar:[
    {x:520,y:130,ad:'Cadera de arriba',metin:'El lado que se va a operar queda arriba y en él se identifican las referencias óseas del abordaje parasacro. [[K7 s. 1929–1930]]'},
    {x:701,y:205,ad:'Miembro inferior que queda arriba',metin:'El objetivo de la estimulación es obtener una respuesta motora en la pierna o el pie del lado intervenido. [[K7 s. 1930]]'},
    {x:428,y:176,ad:'Región de la EIPS (aprox.)',metin:'La espina ilíaca posterosuperior es el extremo superior de la línea vertical de superficie en el lado quirúrgico. [[K7 s. 1929–1930]]'},
    {x:476,y:188,ad:'Región de entrada (aprox.)',metin:'La aguja de estimulación larga entra sobre la línea, 6 cm por debajo de la EIPS, en el plano parasagital. [[K7 s. 1930]]'},
    {x:540,y:206,ad:'Región de la tuberosidad isquiática (aprox.)',metin:'Es el extremo inferior de la línea vertical; la línea une la EIPS con la tuberosidad isquiática. [[K7 s. 1929–1930]]'}
  ]},
  prob: {ad:'Hueco poplíteo', resim:'../img/klinik/23f-popliteal.webp', boy:1536, noktalar:[
    {x:487,y:684,ad:'Sonda lineal',metin:'Al colocar una sonda lineal de alta frecuencia en transversal sobre la parte posterior de la rodilla, se buscan en corte transversal los vasos de la fosa y el nervio o sus ramas. [[K7 s. 1933]]'},
    {x:472,y:830,ad:'Pliegue poplíteo',metin:'Proximal al pliegue de flexión, la arteria queda justo lateral al tendón del semitendinoso y la vena lateral a la arteria. [[K7 s. 1932]]'},
    {x:359,y:558,ad:'Lado del bíceps femoral (lateral)',metin:'El límite lateral de la parte superior de la fosa poplítea es el tendón del bíceps femoral; el nervio suele ser adyacente al borde medial de este músculo. [[K7 s. 1932–1933]]'},
    {x:652,y:640,ad:'Lado del semitendinoso/semimembranoso (medial)',metin:'Estos dos tendones forman el límite medial; la arteria queda justo lateral al semitendinoso. [[K7 s. 1932]]'},
    {x:326,y:716,ad:'Punción',metin:'Se hace avanzar la aguja en el plano ecográfico desde el borde lateral de la sonda, atravesando el bíceps femoral. [[K7 s. 1935]]'},
    {x:336,y:905,ad:'Región de la cabeza del peroné',metin:'El nervio peroneo común abandona la fosa entre la cabeza y el cuello del peroné. [[K7 s. 1932]]'},
    {x:470,y:1150,ad:'Gastrocnemio',metin:'El nervio tibial se profundiza por detrás del gastrocnemio. [[K7 s. 1932]]'}
  ]},
  ayak: {ad:'Dorso del pie', resim:'../img/klinik/23f-bilek.webp', boy:1536, noktalar:[
    {x:673,y:364,ad:'Maléolo medial',metin:'Justo delante de esta prominencia ósea se busca el nervio safeno; detrás, el pulso de la arteria tibial posterior sirve de guía para el nervio tibial. [[K7 s. 1936–1939]]'},
    {x:333,y:459,ad:'Maléolo lateral',metin:'Desde la entrada anterior, la infiltración subcutánea hacia esta prominencia se dirige al nervio peroneo superficial, y la inyección detrás de ella, al nervio sural. [[K7 s. 1939]]'},
    {x:505,y:470,ad:'Entrada común anterior (surco EHL–EDL)',metin:'Se introduce la aguja perpendicularmente a la piel, justo lateral al pulso de la arteria dorsal del pie; al tocar el hueso se administran 5 mL mientras se retira la aguja. Desde la misma entrada se infiltra por vía subcutánea en sentido lateral y medial. [[K7 s. 1939]]'},
    {x:622,y:405,ad:'Delante del maléolo medial',metin:'Es la localización más constante del nervio safeno; desde la entrada anterior se infiltran 5 mL en sentido medial. [[K7 s. 1936–1939]]'},
    {x:430,y:800,ad:'Dorso del pie',metin:'Salvo el primer espacio interdigital, la sensibilidad del dorso del pie y de los dedos corresponde al nervio peroneo superficial. [[K7 s. 1936]]'},
    {x:596,y:1234,ad:'Primer espacio interdigital dorsal',metin:'El nervio peroneo profundo lleva la sensibilidad del espacio dorsal entre el dedo gordo y el segundo dedo; el resto del territorio sensitivo peroneo del dorso del pie corresponde a la rama superficial. [[K7 s. 1936]]'}
  ]}
};
function kl23fResim(id, baslik, giris) {
  return kl23fSekil(id, baslik, giris) + `<details class="kl23f-okuma"><summary>Lea las marcas de la imagen</summary><dl>${KL23F_RESIMLER[id].noktalar.map(n=>`<dt>${n.ad}</dt><dd>${n.metin}</dd>`).join('')}</dl></details>`;
}
function kl23fSekil(id, baslik, giris) {
  return `<div class="viz"><div class="viz-head">${baslik}</div><div data-viz="kl23f_${id}"></div><p class="viz-cap">${giris}</p></div>`;
}
function kl23fYol(id, baslik) {
  const secimler = KL23F_YOLLAR[id];
  return kl23fSekil(id, baslik, secimler[0].metin) +
    `<details class="kl23f-okuma"><summary>Todas las leyendas del esquema</summary><dl>${secimler.map(s=>`<dt>${s.yol.join(' → ')}</dt><dd>${s.metin}</dd>`).join('')}</dl></details>`;
}

SAYFALAR['dersler/klinik/23f'] = {
  grup:'dersler', eyebrow:'Clínica · Capítulo 23 · Lección 23f',
  baslik:'Bloqueos del nervio ciático (abordajes parasacro, subglúteo y poplíteo), del tobillo y PENG',
  lede:'¿Qué nervios cubren el campo quirúrgico desde la cara posterior de la rodilla hasta los dedos del pie? Al elegir el nivel del bloqueo, valore a la vez la sensibilidad cutánea, la cápsula articular y el movimiento que se desea preservar. [[K7 s. 1928–1932]]',
  html:`
<nav class="wrap ders-nav" aria-label="En esta lección">${KL23F_NAV.map(([id,ad],i)=>`<button type="button" data-scroll="kl23f-${id}"><span>${i+1}</span>${ad}</button>`).join('')}</nav>
<section class="wrap blk ders-sec" id="kl23f-duzey"><h2>¿Qué territorio cubre el bloqueo ciático?</h2>
<p class="intro">El nervio ciático transmite gran parte de la sensibilidad de la cara posterior de la rodilla, la pierna, el tobillo y el pie. La sensibilidad de la cara medial de la pierna y del tobillo corresponde al nervio safeno. [[K7 s. 1928]]</p>
${kl23fYol('duzey','Trayecto del nervio ciático: nivel del bloqueo según el campo quirúrgico')}
<p>El nervio ciático nace del tronco lumbosacro y contiene fibras de las raíces L4–L5 y S1–S3. [[K7 s. 1928]] Abandona la pelvis por el agujero ciático mayor, desciende por la parte posterior del muslo y, en la región poplítea, se divide en el nervio tibial y el nervio peroneo común. [[K7 s. 1928]]</p>
<p>El nervio ciático inerva los músculos isquiotibiales y todos los músculos distales a la rodilla. [[K7 s. 1928–1929]] Puede bloquearse a distintos niveles de su trayecto; se utiliza sobre todo en cirugía de la cara posterior del muslo, la rodilla, la pierna y el pie. [[K7 s. 1929]]</p>
<p><a href="#/dersler/anatomi/04e">Anatomía del plexo sacro y del nervio ciático</a></p><p>La sensibilidad cutánea de la cara posterior del muslo debe valorarse aparte: que el nervio cutáneo femoral posterior participe en el bloqueo depende del abordaje elegido. [[K7 s. 1929]] Para la anestesia completa de la piel de la cara medial de la pierna y de la cápsula articular del tobillo puede ser necesario un <a href="#/dersler/klinik/23e">bloqueo safeno</a>. [[K7 s. 1932]]</p></section>
<section class="wrap blk ders-sec" id="kl23f-parasakral"><h2>Bloqueo parasacro: todo el plexo sacro</h2>
<p class="intro">El abordaje parasacro bloquea el plexo sacro de origen L4–S4; es el único bloqueo periférico que anestesia de forma fiable todas las ramas terminales, incluido el nervio cutáneo femoral posterior. [[K7 s. 1929]]</p>
${kl23fResim('yan','Localice el lado quirúrgico','El paciente se coloca en decúbito lateral con el lado a intervenir arriba. [[K7 s. 1929]]')}
<ol class="iskelet"><li><b>Referencias de superficie.</b> Identifique la línea vertical que une la espina ilíaca posterosuperior con la tuberosidad isquiática. [[K7 s. 1929–1930]]</li>
<li><b>Entrada.</b> Sobre esta línea, se entra con una aguja de estimulación larga 6 cm por debajo de la espina ilíaca posterosuperior. [[K7 s. 1930]] La aguja se dirige en el plano parasagital, perpendicular al eje del cuerpo. [[K7 s. 1930]]</li>
<li><b>Punto final.</b> Se avanza hasta obtener una respuesta motora en la pierna o el pie; esta respuesta suele verse a unos 7 cm de profundidad. [[K7 s. 1930]]</li></ol>
${kl23fSekil('parasakral','Línea de superficie, entrada a 6 cm y profundidad de ≈7 cm','Desde la línea entre la EIPS y la tuberosidad isquiática, pase al punto de entrada y a la profundidad de la aguja. [[K7 s. 1929–1930]]')}
<details class="kl23f-okuma"><summary>¿Qué dos medidas distintas expresan los seis y los siete centímetros?</summary><p>La primera medida se toma sobre la piel, desde la espina ilíaca posterosuperior hacia la tuberosidad isquiática, y determina el punto de entrada. [[K7 s. 1929–1930]] La segunda es la profundidad aproximada de la aguja a la que suele obtenerse la respuesta en la pierna o el pie. [[K7 s. 1930]]</p></details>
<p class="note"><b>Seguridad.</b> Por la posibilidad de lesión de órganos pélvicos, se requiere especial cuidado al avanzar la aguja. [[K7 s. 1930]]</p></section>
<section class="wrap blk ders-sec" id="kl23f-subgluteal"><h2>Bloqueo subglúteo: localice los dos huesos en el mismo corte</h2>
<p class="intro">El abordaje subglúteo puede usarse cuando se desea cubrir la cara posterior de la rodilla y el nervio cutáneo femoral posterior; el nervio cutáneo no se anestesia con tanta frecuencia como en el bloqueo parasacro. [[K7 s. 1930]]</p>
${kl23fSekil('sims','Referencias óseas y sonda convexa en posición de Sims','La sonda se coloca entre el trocánter mayor y la tuberosidad isquiática. [[K7 s. 1930–1931]]')}
${kl23fYol('subgluteal','De la ventana ecográfica a la inyección')}
<p>La entrada queda justo distal al abordaje clásico de Labat con neuroestimulador. [[K7 s. 1930]] A nivel de Labat el bloqueo es muy profundo; el nervio ciático está más cerca de los órganos pélvicos y es difícil de visualizar mediante ecografía. [[K7 s. 1930]]</p>
<p>Ejemplos de intervenciones son la fijación quirúrgica de una fractura de meseta tibial, la artroplastia de rodilla y la amputación infrarrotuliana. [[K7 s. 1930]] En pacientes obesos o cuando las relaciones anatómicas están alteradas tras una amputación, la neuroestimulación puede complementar la ecografía. [[K7 s. 1932]]</p>
<p>En el corte subglúteo se identifican, además del nervio ciático, el nervio cutáneo femoral posterior y la arteria y la vena glúteas inferiores. [[K7 s. 1931]] Si se pretende caminar con muletas mientras dure el efecto del anestésico local, puede considerarse el abordaje poplíteo, que afecta menos a los isquiotibiales. [[K7 s. 1930]]</p></section>
<section class="wrap blk ders-sec" id="kl23f-popliteal"><h2>Bloqueo poplíteo: distinga los vasos, el nervio y la distribución</h2>
<p class="intro">El bloqueo poplíteo cubre el pie y el tobillo y preserva en gran medida la función de los isquiotibiales; poder levantar el pie con la flexión de la rodilla facilita la marcha. [[K7 s. 1932]]</p>
${kl23fResim('prob','Orientación de la sonda en el vértice de la fosa','Con el paciente en decúbito prono se localiza el vértice de la fosa poplítea y se coloca en transversal una sonda lineal de alta frecuencia. [[K7 s. 1933]]')}
<ul><li><b>Límites.</b> La parte superior de la fosa poplítea está limitada lateralmente por el tendón del bíceps femoral y medialmente por los tendones del semitendinoso y del semimembranoso. [[K7 s. 1932]] El nervio ciático se divide en dos ramas dentro de la fosa o justo proximal a ella. [[K7 s. 1932–1933]]</li>
<li><b>De medial a lateral.</b> Proximal al pliegue de flexión de la rodilla, la arteria poplítea queda justo lateral al tendón del semitendinoso y la vena lateral a la arteria. [[K7 s. 1932]] Los nervios tibial y peroneo común se sitúan en un plano inmediatamente superficial y lateral a la vena, mediales al tendón del bíceps, a 2–6 cm de profundidad. [[K7 s. 1932]]</li>
<li><b>Trayecto distal.</b> El nervio tibial se profundiza por detrás del gastrocnemio. [[K7 s. 1932]] El nervio peroneo común abandona la fosa entre la cabeza y el cuello del peroné y llega a la pierna. [[K7 s. 1932]]</li></ul>
<p>En el corte transversal se identifican el fémur, el bíceps femoral, los vasos poplíteos y el nervio ciático o sus ramas. [[K7 s. 1933]] El nervio suele ser adyacente al borde medial del bíceps femoral. [[K7 s. 1933]] Por la proximidad de los vasos, el principal riesgo específico de esta región es la punción vascular. [[K7 s. 1932]]</p>
<details class="kl23f-okuma"><summary>¿Qué significa ver dos nervios distintos en el corte transversal?</summary><p>El corte puede pasar distal al nivel en que el nervio ciático se divide en los nervios tibial y peroneo común. [[K7 s. 1932–1933]] Para reconocer los nervios, compruebe primero el lado superficial y lateral de la vena y después el borde medial del bíceps femoral. [[K7 s. 1932–1933]]</p></details>
${kl23fYol('popliteal','Compare los objetivos de la inyección')}
<p class="viz-foot">El corte es esquemático. Lea la zona coloreada en relación con el nervio y la vaina paraneural. [[K7 s. 1935]]</p>
<p>También pueden usarse la posición lateral o el decúbito supino; en el paciente en supino, la pierna se eleva con varias almohadas. [[K7 s. 1935]] En ambas alternativas la técnica resulta más difícil que en decúbito prono. [[K7 s. 1935]]</p><p>La aguja entra lateral a la sonda y atraviesa el bíceps femoral; al acercarse al nervio por su cara profunda o superficial, se sigue la punta en el plano ecográfico. [[K7 s. 1935]] En el bloqueo poplíteo continuo, la técnica subparaneural no aporta ventaja adicional fuera de lo descrito para la inyección única. [[K7 s. 1935]]</p>
</section>
<section class="wrap blk ders-sec" id="kl23f-bilek"><h2>Tobillo: cinco nervios, vías de entrada comunes</h2>
<p class="intro">En la cirugía del pie, el bloqueo del tobillo es una opción anestésica rápida y de bajo riesgo que requiere poco equipamiento. [[K7 s. 1936]]</p>
${kl23fResim('ayak','Referencias de superficie en el dorso del pie','Localice la parte anterior del maléolo medial y el primer espacio interdigital dorsal. [[K7 s. 1936]]')}
<div class="kl23f-sinirler">
<article><h3>Safeno</h3><p>Es una rama terminal del nervio femoral y, de los cinco nervios que llevan la sensibilidad del pie, el único que no procede del nervio ciático. [[K7 s. 1936]] La referencia de superficie más constante es la zona situada justo por delante del maléolo medial. El nervio transmite la sensibilidad cutánea de la zona anteromedial del pie. [[K7 s. 1936]]</p></article>
<article><h3>Peroneo profundo</h3><p>Se separa del nervio peroneo común y desciende por el compartimento anterior de la pierna. [[K7 s. 1936]] Llega al tobillo entre los dos tendones extensores largos, justo lateral a la arteria dorsal del pie. [[K7 s. 1936]] Inerva los extensores de los dedos y lleva la sensibilidad del primer espacio interdigital dorsal. [[K7 s. 1936]]</p></article>
<article><h3>Peroneo superficial</h3><p>Esta rama del nervio peroneo común, al descender por el compartimento lateral, da ramas motoras a los músculos que evierten el pie. [[K7 s. 1936]] En el tobillo es superficial al extensor largo de los dedos y al retináculo extensor; lleva la sensibilidad del dorso del pie y de los dedos, salvo el primer espacio interdigital. [[K7 s. 1936]]</p></article>
<article><h3>Tibial</h3><p>Desciende por la cara profunda del sóleo, entra en el pie por detrás del maléolo medial y se divide en sus ramas calcánea, plantar lateral y plantar medial. [[K7 s. 1936]] A nivel del maléolo medial queda por detrás de la arteria tibial posterior; lleva la sensibilidad del talón, de la zona medial de la planta del pie, de parte de su zona lateral y de las puntas de los dedos. [[K7 s. 1936]]</p></article>
<article><h3>Sural</h3><p>Es una rama del nervio tibial; entra en el pie entre el tendón de Aquiles y el maléolo lateral y lleva la sensibilidad de la cara lateral del pie. [[K7 s. 1936]] La referencia de superficie es la parte posterior del maléolo lateral. [[K7 s. 1939]]</p></article></div>
${kl23fYol('bilek','Corte del tobillo: elija el nervio y siga su vía de entrada')}
<p><a href="#/dersler/anatomi/04f">Anatomía de la fosa poplítea y de los nervios del pie</a></p><p>Para anestesiar todo el pie hay que bloquear los cinco nervios; el campo quirúrgico de la mayoría de las intervenciones es más limitado. [[K7 s. 1938]] Reorientar la aguja desde la entrada común anterior reduce el número de punciones cutáneas. [[K7 s. 1938–1939]]</p>
<details class="kl23f-okuma"><summary>¿Cómo lleva una misma referencia ósea a dos nervios distintos?</summary><p>La infiltración por delante del maléolo medial tiene como objetivo el nervio safeno. [[K7 s. 1936–1939]] Al pasar por detrás del maléolo medial, la referencia que guía es el pulso arterial; para el nervio tibial, el fármaco se deposita bajo el retináculo flexor. [[K7 s. 1939]]</p></details>
<p><b>Comodidad del paciente.</b> Como las cinco inyecciones pueden resultar molestas, son especialmente importantes una sedación y una analgesia adecuadas antes del procedimiento. [[K7 s. 1936]] <b>Isquemia.</b> Se evitan los volúmenes de inyección excesivos y los vasoconstrictores como la adrenalina. [[K7 s. 1936]]</p>
<p><b>Límites.</b> A diferencia del bloqueo ciático, el bloqueo del tobillo no alivia el dolor causado por un torniquete colocado por debajo de la rodilla y no permite colocar un catéter perineural. [[K7 s. 1938–1939]]</p></section>
<section class="wrap blk ders-sec" id="kl23f-peng"><h2>PENG: analgesia de la cápsula anterior de la cadera</h2>
<p class="intro">Proporcionar analgesia preservando la función motora en la fractura de cadera, la artroplastia o la artroscopia es una posible indicación del bloqueo PENG. [[K7 s. 1940]]</p>
${kl23fSekil('pengprob','Referencias de superficie y posición de la sonda en el bloqueo PENG','Esquema de la posición del paciente: el objetivo es la cápsula anterior de la cadera. El libro no especifica referencias de superficie. [[K7 s. 1939]]')}
${kl23fYol('peng','Objetivo anatómico y nivel de evidencia')}
<p>Según el libro, los estudios clínicos debían aclarar si esta técnica, recién descrita entonces, permitía lograr analgesia de cadera sin bloqueo motor. [[K7 s. 1939–1940]]</p>
<p class="note plain"><b>Nota del Atlas.</b> El libro solo menciona evidencia de series de casos; hoy existen estudios aleatorizados que analizan el bloqueo PENG en la fractura de cadera y en la artroplastia. Se han descrito casos de debilidad del cuádriceps con volúmenes altos, por lo que no se puede garantizar la preservación de la función motora.</p></section>
<section class="wrap blk ders-sec" id="kl23f-p1"><h2>Part I · Verdadero/falso múltiple</h2><p>Valore cada afirmación de forma independiente.</p>
<div data-viz="mtf" data-q="kl23f-1"></div><div data-viz="mtf" data-q="kl23f-2"></div><div data-viz="mtf" data-q="kl23f-3"></div></section>
<section class="wrap blk ders-sec" id="kl23f-p2"><h2>Part II · SOE 3 · Anestesia clínica</h2>
<div class="card soe-soru"><b>Pregunta inicial</b><p>Está planificando la anestesia para una cirugía de tobillo. Se desea que, mientras dure el bloqueo, el paciente camine con muletas. ¿Qué nivel elige? ¿Cómo evalúa la zona medial y comprueba si la distribución del anestésico es suficiente para la anestesia quirúrgica?</p></div>
<ol class="iskelet"><li>Elijo el abordaje poplíteo; al preservarse gran parte de la función de los isquiotibiales, se puede levantar el pie con la flexión de la rodilla. [[K7 s. 1930–1932]]</li>
<li>Para la anestesia completa de la piel de la cara medial de la pierna y de la cápsula articular del tobillo, añado un bloqueo safeno o femoral. [[K7 s. 1932]]</li>
<li>En decúbito prono, con una sonda lineal, obtengo un corte transversal en el vértice de la fosa y distingo el fémur, el bíceps femoral, los vasos y el nervio. [[K7 s. 1933]]</li>
<li>Avanzo la aguja desde lateral en el plano ecográfico y, si es necesario, reoriento la punta hasta ver que el anestésico rodea el nervio. [[K7 s. 1935]]</li>
<li>Tengo en cuenta el riesgo de punción vascular. [[K7 s. 1932]] En la administración subparaneural evito la inyección dentro del fascículo. [[K7 s. 1935]]</li></ol>
<p class="note"><b>Dibuje / Explique.</b> Dibuje las posiciones relativas de la arteria, la vena, los dos nervios y el tendón del bíceps en la parte superior de la fosa poplítea; explique cómo llega la aguja desde lateral. [[K7 s. 1932–1935]]</p>
<p><b>Posibles preguntas adicionales.</b> Si solo quisiera analgesia, ¿cómo cambiaría su objetivo de distribución? Si se va a colocar un torniquete por debajo de la rodilla, ¿cuál es el límite del bloqueo del tobillo? Para el PENG, ¿qué se puede inferir de la edición de 2022 sobre la función motora?</p></section>
<section class="wrap blk ders-sec" id="kl23f-ozet"><h2>Resumen</h2>
<ul class="ozet"><li>Para cubrir de forma fiable la piel de la cara posterior del muslo, piense en el nivel del plexo sacro. [[K7 s. 1929]]</li><li>En el corte subglúteo, busque el nervio ciático de sección triangular entre los dos huesos, bajo la fascia glútea. [[K7 s. 1930]]</li><li>En el bloqueo poplíteo, siga la distribución circunferencial para la anestesia quirúrgica. [[K7 s. 1935]]</li><li>En el tobillo, elija los nervios según el campo quirúrgico; para todo el pie se necesitan cinco nervios. [[K7 s. 1938]]</li><li>El PENG se dirige a las ramas articulares de la cápsula anterior; la preservación motora era una posibilidad en estudio cuando se publicó el libro. [[K7 s. 1939–1940]]</li></ul>
<div data-viz="tamam" data-modul="klinik" data-bolum="23f"></div>
<nav class="ders-gec"><a href="#/dersler/klinik/23e">← Bloqueos del nervio obturador, del canal aductor y del nervio safeno</a><a href="#/dersler/klinik/23g">Siguiente: Bloqueos del plexo cervical y de la pared torácica (intercostal, paravertebral, ESP, PECS, SAP) →</a></nav></section>`
};
