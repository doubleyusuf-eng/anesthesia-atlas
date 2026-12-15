VERI.sorular = VERI.sorular || {};
VERI.sorular['kl23c-1'] = {
  no: 1, kok: 'Reconocimiento del nervio diana en el hombro y el antebrazo', kagit: 'Paper B · Clínica', kaynak: '[[K7 s. 1892–1899]]',
  onermeler: [
    {t:'El nervio supraescapular se origina del fascículo medial.', d:false, n:'El nervio supraescapular nace del tronco superior. [[K7 s. 1892]]'},
    {t:'En la parte media del antebrazo, el nervio mediano se sitúa entre los vientres musculares de los dos flexores de los dedos.', d:true, n:'Los flexores superficial y profundo de los dedos quedan a ambos lados del nervio a este nivel. [[K7 s. 1896]]'},
    {t:'Al explorar en sentido proximal, el nervio mediano se confunde con el tejido muscular y termina.', d:false, n:'La estructura que se funde con el músculo es el tendón; el nervio mediano se sigue como una estructura aparte. [[K7 s. 1896]]'},
    {t:'En el antebrazo distal, el pulso de la arteria cubital puede orientar la colocación de la sonda.', d:true, n:'En el tercio distal del antebrazo el nervio discurre paralelo a la arteria. [[K7 s. 1899]]'},
    {t:'En la muñeca, el nervio cubital está lateral a la arteria cubital.', d:false, n:'En la muñeca el nervio está medial a la arteria y lateral al tendón del flexor cubital del carpo. [[K7 s. 1897]]'}
  ]
};
VERI.sorular['kl23c-2'] = {
  no: 2, kok: 'Zona que conserva la sensibilidad tras el bloqueo', kagit: 'Paper B · Clínica', kaynak: '[[K7 s. 1900–1905]]',
  onermeler: [
    {t:'La rama profunda del nervio radial inerva los extensores del antebrazo.', d:true, n:'La rama profunda avanza cerca del periostio hasta alcanzar los músculos extensores. [[K7 s. 1900]]'},
    {t:'El nervio cutáneo antebraquial lateral es la continuación del nervio musculocutáneo.', d:true, n:'Esta rama terminal lleva la sensibilidad de la cara lateral del antebrazo y de la muñeca. [[K7 s. 1903]]'},
    {t:'A cada dedo llegan dos nervios digitales por su base.', d:false, n:'Por cada una de las cuatro esquinas de la base del dedo entra un pequeño nervio sensitivo. [[K7 s. 1904]]'},
    {t:'En el paciente despierto, el bloqueo intercostobraquial puede completar el bloqueo del plexo para el torniquete en el brazo.', d:true, n:'La piel medial del brazo proximal, que el torniquete puede cubrir, sigue sensible tras el bloqueo del plexo. [[K7 s. 1905]]'},
    {t:'En el bloqueo digital, la adrenalina aumenta el flujo sanguíneo del dedo.', d:false, n:'Añadir adrenalina reduce el flujo de sangre al dedo. [[K7 s. 1904]]'}
  ]
};
VERI.sorular['kl23c-3'] = {
  no: 3, kok: 'Manejo de los manguitos en el bloqueo de Bier', kagit: 'Paper B · Clínica', kaynak: '[[K7 s. 1906–1907]]',
  onermeler: [
    {t:'La venda de Esmarch se enrolla de distal a proximal.', d:true, n:'Se logra un vaciado pasivo elevando la extremidad y después se enrolla la venda elástica de distal a proximal. [[K7 s. 1906]]'},
    {t:'Antes de la inyección se infla el manguito más cercano al corazón.', d:true, n:'Tras inflar el manguito proximal se retira la venda y el fármaco se administra por el catéter. [[K7 s. 1906]]'},
    {t:'Ante el dolor por el torniquete, el manguito proximal se desinfla sin inflar antes el distal.', d:false, n:'Primero se infla el manguito distal y después se desinfla el proximal. [[K7 s. 1907]]'},
    {t:'La anestesia suele instaurarse en 5–10 minutos.', d:true, n:'Se espera que la anestesia se instaure en 5–10 minutos y que el dolor por el torniquete aparezca a los 20–30 minutos. [[K7 s. 1907]]'},
    {t:'La ropivacaína está absolutamente contraindicada en la ARIV.', d:true, n:'El libro considera absolutamente contraindicadas tanto la ropivacaína como la bupivacaína por la posibilidad de toxicidad cardiaca. [[K7 s. 1907]]'}
  ]
};

// Her seçenek şekildeki bir görünümün adını ve kaynaklı açıklamasını taşır (site/js/ders/kl23c.js).
const KL23C_YOLLAR = {
  omuz: [
    {ad:'Anterior', metin:'Con la vista ecográfica anterior, el nervio puede encontrarse bajo el músculo omohioideo. [[K7 s. 1893]]'},
    {ad:'Posterior', metin:'Para ver el nervio desde atrás se busca la fosa supraespinosa, a la que entra tras pasar la escotadura. [[K7 s. 1892–1893]]'}
  ],
  onkol: [
    {ad:'Mediano', metin:'Aunque se puede alcanzar a cualquier nivel del antebrazo, el nervio se ve con más facilidad en la parte media del antebrazo, entre los vientres musculares de los flexores superficial y profundo de los dedos. [[K7 s. 1896]] Si se confunde con un tendón, deslice la sonda hacia proximal. [[K7 s. 1896]] Mientras el tendón se incorpora al músculo circundante, el nervio puede seguirse como una estructura separada. [[K7 s. 1896]]'},
    {ad:'Cubital', metin:'En el tercio distal del antebrazo el nervio es paralelo a la arteria cubital y el pulso arterial ayuda a colocar la sonda. [[K7 s. 1899]] Identificar el nervio en corte transversal y seguirlo hacia proximal hasta donde deja de estar adyacente a la arteria ayuda a evitar una inyección intravascular accidental. [[K7 s. 1899]]'},
    {ad:'Radial', metin:'Justo bajo el braquiorradial se buscan dos estructuras redondas hipoecoicas con bordes hiperecoicos. [[K7 s. 1902]] Esta imagen característica, a 2–3 cm distal al epicóndilo lateral, se denomina «ojos de serpiente». [[K7 s. 1902]]'}
  ],
  tamamlama: [
    {ad:'Antebrazo lateral', metin:'Para lograr anestesia en el antebrazo y la muñeca con un bloqueo axilar, también debe bloquearse el nervio musculocutáneo. [[K7 s. 1903]] La rama sensitiva distal de este nervio llega a la cara lateral del antebrazo y a la muñeca. [[K7 s. 1903]]'},
    {ad:'Un dedo', metin:'El bloqueo digital puede usarse si se va a realizar un procedimiento menor en un dedo o si el bloqueo del plexo o de un nervio terminal no ha anestesiado por completo el dedo. [[K7 s. 1904]] Cada uno de los cuatro nervios finos que llevan la sensibilidad entra por una esquina distinta de la base del dedo. [[K7 s. 1904]]'},
    {ad:'Cara medial del brazo', metin:'El nervio intercostobraquial procede del tórax superior (T2) y se hace superficial en la cara medial del brazo. [[K7 s. 1904–1905]] La sensibilidad cutánea que lleva en la cara interna del brazo proximal no desaparece con el bloqueo del plexo braquial. [[K7 s. 1905]]'}
  ],
  kurtarma: [
    {ad:'Palma', metin:'Si tras el bloqueo del plexo persiste la sensibilidad en la parte lateral de la palma y en la cara palmar de los tres primeros dedos y medio, reevalúe el territorio del nervio mediano. [[K7 s. 1895]] Si la cirugía se limita a esta zona, puede bastar un bloqueo de rescate de un solo nervio. [[K7 s. 1892]] [[K7 s. 1895]]'},
    {ad:'Lado cubital', metin:'Las indicaciones de bloqueo en el territorio sensitivo cubital de la mano son similares a las del nervio mediano. [[K7 s. 1899]] En la muñeca, el nervio cubital está lateral al tendón del flexor cubital del carpo (FCC) y medial a la arteria cubital. [[K7 s. 1897]]'},
    {ad:'Dorso de la mano', metin:'Para hallar la rama que va a la zona radial de la cara dorsal de los dedos, puede aprovecharse el trayecto del nervio radial superficial paralelo a la arteria en el antebrazo distal. [[K7 s. 1900]] [[K7 s. 1902]] Como alternativa, puede hacerse un bloqueo de campo subcutáneo en el dorso de la mano, proximal a la base del pulgar y del índice. [[K7 s. 1902–1903]]'},
    {ad:'Un dedo', metin:'Si la cirugía se limita a un solo dedo, es posible completar desde la base del dedo un bloqueo insuficiente de un nervio terminal. [[K7 s. 1904]] El mismo abordaje puede usarse cuando queda sensibilidad en el dedo tras un bloqueo del plexo braquial. [[K7 s. 1904]]'}
  ],
  hazirlik: [
    {ad:'Elevar', metin:'Eleve la extremidad para facilitar el drenaje venoso pasivo. [[K7 s. 1906]]'},
    {ad:'Vendar', metin:'Enrolle con firmeza la venda elástica de Esmarch de distal a proximal para expulsar activamente la sangre. [[K7 s. 1906]] Un vaciado insuficiente perjudica tanto la anestesia como el campo quirúrgico. [[K7 s. 1906]] Si tiene poca experiencia con este vendaje, puede plantearse que lo aplique el cirujano, ya que la maniobra también permite evacuar la sangre del campo quirúrgico. [[K7 s. 1906]]'},
    {ad:'Inflar el manguito', metin:'Tras inflar el manguito más cercano al corazón se retira la venda de Esmarch. [[K7 s. 1906]]'},
    {ad:'Inyección', metin:'La lidocaína se administra por el catéter en 2–3 minutos y después se retira el catéter. [[K7 s. 1906]] Si no se administra sedación antes de la inyección, el paciente puede sentir molestias. [[K7 s. 1906–1907]]'}
  ],
  zaman: [
    {ad:'Inicio', metin:'Tras la inyección de lidocaína, la anestesia quirúrgica suele instaurarse en 5–10 minutos. [[K7 s. 1907]]'},
    {ad:'Dolor por el torniquete', metin:'El dolor suele comenzar a los 20–30 minutos. [[K7 s. 1907]] Primero se infla el manguito distal y solo después se desinfla el proximal. [[K7 s. 1907]]'},
    {ad:'Manguito distal', metin:'Como el manguito distal se infla sobre una zona ya anestesiada, el paciente suele tolerar el torniquete 15–20 minutos más. [[K7 s. 1907]]'},
    {ad:'Finalización', metin:'Aunque el procedimiento sea muy breve, el manguito debe permanecer inflado un mínimo total de 15–20 minutos. [[K7 s. 1907]] Con este intervalo se pretende evitar que el anestésico local pase rápidamente a la circulación como bolo intravenoso y provoque toxicidad sistémica. [[K7 s. 1907]] Por seguridad adicional se recomienda desinflar el torniquete despacio. [[K7 s. 1907]]'}
  ]
};
const kl23cNokta = (x,y,ad,metin)=>({x,y,ad,metin});
const KL23C_RESIM = {
  pozisyon: {resim:'../img/klinik/23c-pozisyon.webp', baslik:'Posición para el bloqueo intercostobraquial', giris:'Con el paciente en decúbito supino, localice la posición del brazo y la zona cutánea diana. [[K7 s. 1905]]', boy:512, noktalar:[
      kl23cNokta(660,110,'Hombro','El hombro se coloca en abducción y rotación externa. [[K7 s. 1905]]'),
      kl23cNokta(535,200,'Cara medial del brazo proximal','El nervio intercostobraquial da la sensibilidad a la piel de esta región. [[K7 s. 1905]]'),
      kl23cNokta(515,158,'Prominencia deltoidea','El bloqueo de campo lineal empieza aquí y avanza hacia atrás. [[K7 s. 1905]]'),
      kl23cNokta(592,236,'Parte más posterior de la cara medial del brazo','La línea llega hasta este punto; se emplean 5 mL de anestésico local en total. [[K7 s. 1905]]')
    ]},
  bier: {resim:'../img/klinik/23c-bier.webp', baslik:'Torniquete en el brazo y acceso venoso', giris:'Identifique el orden de los manguitos respecto al corazón y localice el catéter. [[K7 s. 1906]]', boy:410, noktalar:[
      kl23cNokta(172,220,'Manguito proximal','Tras inflar el manguito cercano al corazón se retira la venda de Esmarch. [[K7 s. 1906]]'),
      kl23cNokta(299,221,'Manguito distal','Ante el dolor por el torniquete se infla este manguito y después se desinfla el proximal. [[K7 s. 1907]]'),
      kl23cNokta(827,210,'Catéter intravenoso','La lidocaína se administra por el catéter del dorso de la mano y este se retira tras la inyección. [[K7 s. 1906]]')
    ]},
  parmak: {resim:'../img/klinik/23c-parmak.webp', baslik:'Cuatro nervios digitales en la base del dedo', giris:'Con la cara dorsal arriba y la palmar abajo, localice los nervios sensitivos de las cuatro esquinas. [[K7 s. 1904]]', boy:820, noktalar:[
      kl23cNokta(175,226,'Dorsal · izq.','Por esta esquina de la base del dedo también entra un pequeño nervio digital que lleva la sensibilidad. [[K7 s. 1904]]'),
      kl23cNokta(846,227,'Dorsal · dcha.','En la esquina dorsal opuesta hay un segundo nervio digital. [[K7 s. 1904]]'),
      kl23cNokta(171,599,'Palmar · izq.','El nervio de esta esquina también es uno de los cuatro nervios sensitivos del dedo. [[K7 s. 1904]]'),
      kl23cNokta(829,600,'Palmar · dcha.','El cuarto nervio entra en el dedo por la esquina palmar opuesta. [[K7 s. 1904]]'),
      kl23cNokta(500,390,'Falange proximal','Los cuatro nervios digitales ocupan las cuatro esquinas que rodean el hueso en la base del dedo. [[K7 s. 1904]]'),
      kl23cNokta(48,410,'Entrada de la aguja · un lado','Una aguja fina entra por los lados medial y lateral de la base del dedo. [[K7 s. 1904]]'),
      kl23cNokta(976,410,'Entrada de la aguja · lado opuesto','Se administran 2–3 mL de anestésico local en total por ambos lados. [[K7 s. 1904]]')
    ]}
};
function kl23cResim(id) {
  const r = KL23C_RESIM[id];
  return `<div class="viz kl23c-resim"><div class="viz-head">${r.baslik}</div><div data-viz="kl23c_${id}"><ul>${r.noktalar.map(n=>`<li><b>${n.ad}.</b> ${n.metin}</li>`).join('')}</ul></div><p class="viz-cap">${r.giris}</p></div>`;
}
const KL23C_NAV = [
  ['omuz','Hombro'], ['onkol','Antebrazo y mano'], ['tamamla','Completar un bloqueo incompleto'],
  ['ivra','Bloqueo de Bier'], ['sure','Manejo del torniquete'], ['p1','Part I'], ['p2','Part II'], ['ozet','Resumen']
];
function kl23cYol(id, baslik, ayak) {
  return `<div class="viz"><div class="viz-head">${baslik}</div><div data-viz="kl23c_${id}"><ul>${KL23C_YOLLAR[id].map(s=>`<li><b>${s.ad}.</b> ${s.metin}</li>`).join('')}</ul></div><p class="viz-cap" aria-live="polite"></p>${ayak ? `<p class="viz-foot">${ayak}</p>` : ''}</div>`;
}
SAYFALAR['dersler/klinik/23c'] = {
  grup:'dersler', eyebrow:'Anestesia clínica · Capítulo 23 · Lección 23c', baslik:'Bloqueos de los nervios terminales del miembro superior y ARIV (bloqueo de Bier)',
  lede:'¿Qué nervio se bloquea para un dedo, para la articulación del hombro o para el torniquete en el brazo? ¿Por qué importa el orden de los dos manguitos en el bloqueo de Bier?',
  html:`<nav class="wrap ders-nav" aria-label="En esta lección">${KL23C_NAV.map(([id,ad])=>`<button type="button" data-scroll="kl23c-${id}">${ad}</button>`).join('')}</nav>
<section class="wrap blk ders-sec" id="kl23c-omuz"><h2>Nervio supraescapular para la analgesia del hombro</h2>
<p class="intro">Si el campo quirúrgico es pequeño o el bloqueo del plexo braquial ha sido incompleto, puede bastar con bloquear un único nervio en un punto adecuado de su trayecto. [[K7 s. 1892]]</p>
${kl23cYol('omuz','Dos ventanas ecográficas para el mismo nervio: bajo el omohioideo y en la fosa supraespinosa','Imagen ecográfica esquemática; se animan el avance de la aguja y la difusión del anestésico local. Fuente: K7 Figuras 46–22 y 46–23. [[K7 s. 1893–1894]]')}
<p>El nervio supraescapular se separa en un punto proximal del tronco superior del plexo, pasa bajo el omohioideo y entra en la fosa supraespinosa por la escotadura supraescapular. [[K7 s. 1892]] Desde allí da ramas a los músculos del manguito rotador y a la articulación glenohumeral. [[K7 s. 1892]] Como aporta la inervación principal de la articulación, el bloqueo debe incluir este nervio para lograr analgesia tras la cirugía de hombro. [[K7 s. 1892]]</p>
<ul><li><b>Localizar la diana.</b> Pueden usarse referencias de superficie, fluoroscopia, neuroestimulación o ecografía. [[K7 s. 1893]]</li>
<li><b>Volumen.</b> Con el abordaje ecográfico anterior o posterior deberían bastar 5–10 mL de anestésico local. [[K7 s. 1893]]</li>
<li><b>Combinar bloqueos.</b> Si el bloqueo supraescapular se combina con un bloqueo infraclavicular, se puede lograr analgesia del hombro y minimizar el riesgo de parálisis hemidiafragmática asociado al bloqueo interescalénico. [[K7 s. 1893]]</li></ul>
<details><summary>Si la diana es la misma, ¿por qué cambia la imagen ecográfica entre los dos abordajes?</summary><p>En el abordaje anterior se busca el nervio cuando aún discurre bajo el músculo omohioideo. [[K7 s. 1892–1893]] En el posterior se espera ver el segmento del nervio que ya ha atravesado la escotadura y ha llegado a la fosa supraespinosa. [[K7 s. 1892–1893]] Estas dos ventanas permiten abordar el mismo nervio a distintos niveles de su trayecto. [[K7 s. 1893]]</p></details>
<p><a href="#/dersler/klinik/23b">Volver a los bloqueos del plexo braquial</a></p></section>
<section class="wrap blk ders-sec" id="kl23c-onkol"><h2>¿Cómo distinguir la diana en el antebrazo y la mano?</h2>
<p class="intro">Los músculos flexores permiten identificar el nervio mediano, la proximidad a la arteria permite identificar el cubital y la imagen doble bajo el braquiorradial permite reconocer el radial. [[K7 s. 1896]] [[K7 s. 1899]] [[K7 s. 1902]]</p>
${kl23cYol('onkol','Ecografía en eje corto: elija el nervio y deslice la sonda hacia proximal','Imagen ecográfica esquemática; el deslizador avanza de distal a proximal en el mediano y el cubital, y en el radial desde 5 cm distal al epicóndilo lateral hacia el epicóndilo. Fuente: K7 Figuras 46–26, 46–29, 46–32. [[K7 s. 1896–1902]]')}
<h3>Nervio mediano · parte lateral de la palma y flexión de los dedos</h3>
<p>Las fibras de los fascículos lateral y medial discurren en el brazo inmediatamente mediales a la arteria braquial. [[K7 s. 1894]] En la región antecubital, delante del codo, el nervio sigue medial a la arteria, cerca de la inserción del tendón del bíceps. [[K7 s. 1894]] Justo distal a este punto da numerosas ramas motoras a los flexores de la muñeca y de los dedos y después sigue la membrana interósea hasta la muñeca. [[K7 s. 1894–1895]]</p>
<p>En el pliegue proximal de flexión de la muñeca, sitúe el nervio en el túnel carpiano, justo bajo el tendón del palmar largo. [[K7 s. 1895]] En el antebrazo es el principal nervio motor de los flexores de los dedos y de la muñeca; el nervio cubital también contribuye a esta función. [[K7 s. 1895]] El mediano inerva además los músculos tenares. [[K7 s. 1895]]</p>
<p>Para una cirugía menor en la parte lateral de la palma o en la cara palmar de los tres dedos y medio del lado radial, puede requerirse un bloqueo aislado del mediano. [[K7 s. 1895]] Al combinarlo con otros bloqueos distales, se puede anestesiar toda la mano o parte de ella. [[K7 s. 1895]] Si tras el bloqueo del plexo queda sensibilidad en esta zona, puede dirigirse un bloqueo específico al nervio mediano. [[K7 s. 1895]]</p>
<h3>Nervio cubital · del pulso al nervio</h3>
<p>En el brazo, el nervio cubital continúa el fascículo medial y discurre medial a las arterias axilar y braquial. [[K7 s. 1897]] En el tercio distal del húmero se dirige más hacia medial y pasa bajo el ligamento arqueado del epicóndilo medial. [[K7 s. 1897]] El nervio suele palparse justo proximal al epicóndilo, y su compresión aquí causa el síndrome del túnel cubital. [[K7 s. 1897]]</p>
<p>En la parte media del antebrazo, el nervio se sitúa entre los flexores profundo y superficial de los dedos y el flexor cubital del carpo. [[K7 s. 1897]] En la muñeca, el nervio está lateral al tendón del flexor cubital del carpo y medial a la arteria cubital. [[K7 s. 1897]] Da fibras motoras a los músculos intrínsecos de la mano, salvo los tenares, y contribuye a la flexión de la muñeca. [[K7 s. 1897]]</p>
<p>Las indicaciones de bloqueo en el territorio sensitivo cubital de la mano son similares a las del nervio mediano. [[K7 s. 1899]]</p>
<h3>Nervio radial · rama motora profunda, rama sensitiva superficial</h3>
<p>La rama terminal del fascículo posterior avanza por detrás del húmero, inerva el tríceps y entra en el surco espiral para dirigirse hacia lateral a la altura del codo. [[K7 s. 1900]] Una fractura del húmero a nivel del surco, o su fijación quirúrgica, puede comprimir o seccionar el nervio. [[K7 s. 1900]] Los nervios cutáneo lateral del brazo y cutáneo posterior del antebrazo están entre sus ramas sensitivas. [[K7 s. 1900]]</p>
<p>Al salir del surco espiral, el nervio pasa por detrás del epicóndilo lateral y se sitúa bajo el braquiorradial y se divide en dos ramas. [[K7 s. 1900]] La rama profunda permanece cerca del periostio e inerva los extensores del antebrazo. [[K7 s. 1900]] La rama superficial sigue la arteria radial, emerge bajo el braquiorradial y cruza la tabaquera anatómica. [[K7 s. 1900]] Da sensibilidad al lado radial del dorso de la muñeca y a la cara dorsal de los tres dedos laterales y de la mitad radial del cuarto. [[K7 s. 1900]]</p>
<h3>Dirección de la aguja y distribución del anestésico local</h3>
<div class="kl23c-kartlar"><div class="card"><h4>Mediano o cubital</h4><p>En ambos bloqueos, una aguja corta de 22 G entra por el lado cubital de la sonda y avanza hacia el radial. [[K7 s. 1896]] [[K7 s. 1899]] Se inyectan 4–8 mL de anestésico local de modo que rodeen el nervio diana. [[K7 s. 1896]] [[K7 s. 1899]]</p></div>
<div class="card"><h4>Radial</h4><p>Una aguja corta de 22 G avanza desde delante de la sonda hacia atrás. [[K7 s. 1902]] Tras atravesar la fascia del braquiorradial, se distribuyen 4–8 mL de anestésico local alrededor del nervio. [[K7 s. 1902]]</p></div></div>
<details><summary>Ha encontrado el pulso cubital. ¿Inyecta en ese mismo corte?</summary><p>El pulso es la referencia inicial para hallar la arteria y el nervio contiguo. [[K7 s. 1899]] Tras visualizar el nervio en eje corto, lleve la sonda hacia proximal y elija el nivel en que ambas estructuras ya no son directamente adyacentes. [[K7 s. 1899]] Así se obtiene una diana separada de la arteria para una inyección que rodee el nervio, y se puede reducir el riesgo de entrar accidentalmente en un vaso. [[K7 s. 1899]]</p></details>
<p>El nervio radial puede bloquearse bajo guía ecográfica en dos puntos: en la parte distal del brazo, a la salida del surco espiral, o en la parte distal del antebrazo, donde la rama superficial discurre paralela a la arteria radial. [[K7 s. 1902]] Otra opción es un bloqueo de campo en el tejido subcutáneo del dorso de la mano, proximal a la base del pulgar y del índice. [[K7 s. 1902–1903]]</p>
<a href="#/dersler/anatomi/04c">Ramas del plexo braquial e inervación segmentaria de la extremidad superior</a></section>
<section class="wrap blk ders-sec" id="kl23c-tamamla"><h2>¿Qué zona ha quedado sensible tras el bloqueo?</h2>
<p class="intro">La cara lateral del antebrazo, un solo dedo y la zona del torniquete en la cara medial del brazo requieren dianas distintas. [[K7 s. 1903–1905]]</p>
${kl23cYol('tamamlama','Ramas no cubiertas por el bloqueo axilar: seleccione la zona que conserva la sensibilidad','Corte transversal esquemático del brazo proximal (cara anterior arriba, medial a la derecha): la nube perivascular amarilla muestra el bloqueo axilar, el anillo rojo el nervio que sigue sensible y la zona verde el bloqueo de rescate. Fuente: K7 Figuras 46–21, 46–33–46–36. [[K7 s. 1892]] [[K7 s. 1903–1906]]')}
<h3>Cara lateral del antebrazo y muñeca</h3>
<p>El nervio musculocutáneo es la rama terminal del fascículo lateral y, entre los grandes nervios que salen del plexo, el que tiene el origen más proximal. [[K7 s. 1903]] Tras inervar el coracobraquial y el bíceps, termina como nervio cutáneo antebraquial lateral. [[K7 s. 1903]]</p>
<p>Tras el bloqueo axilar guiado por ecografía, la aguja se dirige hacia lateral. [[K7 s. 1903]] La diana puede estar entre las cabezas del coracobraquial o entre el coracobraquial y el bíceps braquial. [[K7 s. 1903]] Una vez que la aguja se acerca al nervio, se inyectan 4–8 mL de anestésico local a su alrededor. [[K7 s. 1903]]</p>
<h3>De la exploración sensitiva de la mano a la diana</h3>
<p>Determine qué cara del dedo sensible entra en el campo quirúrgico. [[K7 s. 1895]] [[K7 s. 1900]] En las caras palmar y dorsal del mismo dedo se encuentran territorios de distintos nervios terminales. [[K7 s. 1895]] [[K7 s. 1900]]</p>
${kl23cYol('kurtarma','Diana según la zona quirúrgica: corte del antebrazo distal y de la base del dedo','Corte transversal esquemático del antebrazo distal (proximal a la muñeca) y de la base del dedo; en el antebrazo la cara palmar está arriba y en el dedo la dorsal; R lado radial, U lado cubital. Fuente: K7 Figuras 46–25, 46–28, 46–31, 46–34. [[K7 s. 1895–1904]]')}
<div class="viz kl23c-resim"><div class="viz-head">Territorios sensitivos de los nervios terminales de la mano</div><div data-viz="kl23c_duyu"></div><p class="viz-cap">Distribución del mediano, el cubital y el radial superficial (palma y dorso). [[K7 s. 1895–1903]]</p></div>
<h3>Base del dedo</h3>
${kl23cResim('parmak')}
<p>En la base del dedo elegido se entra por los lados medial y lateral con una aguja fina y se inyectan 2–3 mL de anestésico local. [[K7 s. 1904]]</p>
<div class="note"><b>Decisión sobre la adrenalina.</b> La adrenalina añadida al anestésico local reduce el flujo sanguíneo al dedo. [[K7 s. 1904]] El libro señala que no se han notificado casos de necrosis tras usar adrenalina con lidocaína u otros anestésicos locales modernos. [[K7 s. 1904]] Aun así, considera prudente tratar la adición de adrenalina como una decisión quirúrgica, solo para evitar la necesidad de un torniquete. [[K7 s. 1904]]</div>
<h3>Zona del torniquete en el brazo</h3>
${kl23cResim('pozisyon')}
<p>En la cirugía de la extremidad superior con anestesia regional en el paciente despierto, el torniquete suele cubrir la piel medial del brazo proximal. [[K7 s. 1905]] Por eso al bloqueo del plexo braquial se añade con frecuencia un bloqueo intercostobraquial. [[K7 s. 1905]] El paciente se coloca en decúbito supino, con el brazo en abducción y rotación externa. [[K7 s. 1905]]</p>
<p>Se realiza un bloqueo de campo con 5 mL de anestésico local a lo largo de una línea que parte de la prominencia deltoidea y avanza hacia atrás hasta la parte más posterior de la cara medial del brazo. [[K7 s. 1905]]</p></section>
<section class="wrap blk ders-sec" id="kl23c-ivra"><h2>Preparación e inyección en el bloqueo de Bier</h2>
<p class="intro">La anestesia regional intravenosa (ARIV), que lleva el nombre de Augustus Karl Gustav Bier, puede proporcionar anestesia quirúrgica en procedimientos superficiales de la extremidad de duración relativamente corta (45–60 minutos). [[K7 s. 1906]]</p>
${kl23cResim('bier')}
<p>La liberación del túnel carpiano es un ejemplo de este uso. [[K7 s. 1906]] El catéter intravenoso suele colocarse en el dorso de la mano o del pie. [[K7 s. 1906]] El torniquete neumático doble puede colocarse en el antebrazo o el brazo en la extremidad superior, y bajo la rodilla o en el muslo en la inferior. [[K7 s. 1906]]</p>
${kl23cYol('hazirlik','Lecho venoso: elevación, Esmarch, manguito proximal y lidocaína','Vista longitudinal esquemática de la extremidad: lecho venoso, venda de Esmarch, doble manguito neumático con manómetro y cánula en el dorso de la mano; el extremo izquierdo mira al corazón. Fuente: K7 Figura 46–37. [[K7 s. 1906–1907]]')}
<details><summary>¿Cómo se distinguen las funciones de la venda y del torniquete?</summary><p>Mientras el catéter del dorso de la mano está listo para administrar el fármaco, la venda de Esmarch expulsa la sangre de la extremidad hacia proximal. [[K7 s. 1906]] Al inflar el manguito proximal termina la función de la venda, que se retira antes de la inyección. [[K7 s. 1906]] El manguito distal entra en juego más tarde, generalmente cuando aparece el dolor causado por el torniquete proximal. [[K7 s. 1907]]</p></details>
<h3>Volumen según el nivel del torniquete</h3>
<p>Los volúmenes que da el libro para la lidocaína al 0,5% varían según el nivel del torniquete. [[K7 s. 1906]]</p>
<table class="tbl"><thead><tr><th>Nivel del torniquete</th><th>Volumen de lidocaína</th></tr></thead><tbody>
<tr><td>Antebrazo o tobillo</td><td>30–40 mL [[K7 s. 1906]]</td></tr>
<tr><td>Brazo o bajo la rodilla</td><td>50 mL [[K7 s. 1906]]</td></tr>
<tr><td>Muslo</td><td>100 mL [[K7 s. 1906]]</td></tr></tbody></table>
<div class="note"><b>Elección del fármaco.</b> En la ARIV se usa casi siempre lidocaína. [[K7 s. 1907]] La bupivacaína y la ropivacaína están absolutamente contraindicadas por la posibilidad de toxicidad cardiaca. [[K7 s. 1907]]</div></section>
<section class="wrap blk ders-sec" id="kl23c-sure"><h2>¿Cómo se cambia el manguito cuando empieza el dolor por el torniquete?</h2>
<p class="intro">Inflar el manguito distal sobre una zona ya anestesiada permite desinflar el manguito proximal y que el paciente tolere el torniquete algo más de tiempo. [[K7 s. 1907]]</p>
${kl23cYol('zaman','De la inyección al desinflado del torniquete: cronología de los dos manguitos','Los tiempos proceden del libro; la figura usa el extremo superior (20 min) del intervalo de 15–20 min para el tiempo mínimo de inflado. [[K7 s. 1907]]')}
<p>El tiempo de instauración de la anestesia, el inicio habitual del dolor por el torniquete y el tiempo total mínimo que el manguito debe permanecer inflado por seguridad responden a preguntas clínicas distintas. [[K7 s. 1907]] Que termine la cirugía no basta por sí solo para desinflar el torniquete. [[K7 s. 1907]]</p></section>
<section class="wrap blk ders-sec" id="kl23c-p1"><h2>Part I · Verdadero/Falso múltiple</h2>
<p>Evalúe cada afirmación por separado.</p>
<div class="viz"><div data-viz="mtf" data-q="kl23c-1"></div></div>
<div class="viz"><div data-viz="mtf" data-q="kl23c-2"></div></div>
<div class="viz"><div data-viz="mtf" data-q="kl23c-3"></div></div></section>
<section class="wrap blk ders-sec" id="kl23c-p2"><h2>Part II · SOE 3 · Anestesia clínica</h2>
<div class="card soe-soru"><b>Pregunta inicial</b><p>¿Cómo prepara un bloqueo de Bier para una liberación del túnel carpiano? [[K7 s. 1906]] ¿Cómo maneja los manguitos cuando empieza el dolor por el torniquete y la cirugía termina antes de lo previsto? [[K7 s. 1907]]</p></div>
<h3>Esquema de respuesta</h3><ol class="iskelet">
<li>Muestre el catéter del dorso de la mano y la posición del torniquete neumático doble. [[K7 s. 1906]] Eleve la extremidad, enrolle la venda de Esmarch de distal a proximal, infle el manguito proximal y retire la venda. [[K7 s. 1906]]</li>
<li>Administre en 2–3 minutos 30–40 mL de lidocaína al 0,5% para un torniquete en el antebrazo, o 50 mL para uno en el brazo, y retire el catéter. [[K7 s. 1906]] La anestesia suele instaurarse en 5–10 minutos. [[K7 s. 1907]]</li>
<li>El dolor suele aparecer a los 20–30 minutos. [[K7 s. 1907]] Primero infle el manguito distal y después desinfle el proximal. [[K7 s. 1907]]</li>
<li>Incluso en procedimientos muy breves, respete un tiempo total mínimo de inflado de 15–20 minutos para evitar un bolo sistémico rápido, y desinfle el torniquete despacio. [[K7 s. 1907]]</li></ol>
<div class="note"><b>Dibuje/Explique.</b> Dibuje el catéter del dorso de la mano y los dos manguitos. [[K7 s. 1906]] Explique sobre su dibujo qué manguito se infla primero cuando empieza el dolor y por qué se tolera. [[K7 s. 1907]]</div>
<h3>Posibles preguntas adicionales</h3><ul><li>Si no se evacúa suficiente sangre de la extremidad, ¿qué dos procesos se ven afectados? [[K7 s. 1906]]</li><li>¿Qué dos anestésicos locales están absolutamente contraindicados en la ARIV y por qué? [[K7 s. 1907]]</li><li>Si tras el bloqueo del plexo la zona del torniquete en la cara medial del brazo sigue sensible, ¿qué nervio considera? [[K7 s. 1905]]</li></ul></section>
<section class="wrap blk ders-sec" id="kl23c-ozet"><h2>Resumen</h2><ul class="ozet">
<li>Se puede acceder al nervio supraescapular por debajo del omohioideo o desde la fosa supraespinosa. [[K7 s. 1893]]</li>
<li>En la ecografía, el tendón se distingue del nervio barriendo hacia proximal, y el nervio cubital se sigue hasta el nivel en que se separa de la arteria. [[K7 s. 1896]] [[K7 s. 1899]] La imagen de «ojos de serpiente» del nervio radial se busca a 2–3 cm distal al epicóndilo lateral. [[K7 s. 1902]]</li>
<li>Para la cara lateral del antebrazo y la muñeca se considera el bloqueo musculocutáneo, para un dedo el digital y para la piel medial del brazo proximal el intercostobraquial. [[K7 s. 1903–1905]]</li>
<li>En el bloqueo de Bier se evacúa la sangre de la extremidad, se infla el manguito proximal y después se administra la lidocaína. [[K7 s. 1906]] Ante el dolor por el torniquete se infla primero el manguito distal. [[K7 s. 1907]]</li></ul>
<div data-viz="tamam" data-modul="klinik" data-bolum="23c"></div>
<nav class="ders-gec" aria-label="Entre lecciones"><a href="#/dersler/klinik/23b">← Bloqueos del plexo braquial (interescalénico, supraclavicular, infraclavicular, axilar)</a><a href="#/dersler/klinik/23d">Siguiente: Bloqueos del plexo lumbar, femoral, de la fascia ilíaca y del nervio cutáneo femoral lateral →</a></nav></section>`
};
