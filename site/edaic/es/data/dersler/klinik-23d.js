VERI.sorular = VERI.sorular || {};
VERI.sorular['kl23d-1'] = {
  no: 1, kok: 'Plexos y bloqueo femoral', kagit: 'Paper B · Anestesia clínica', kaynak: '[[K7 s. 1907–1909]]',
  onermeler: [
    {t:'T12 siempre participa en el plexo lumbar.', d:false, n:'La contribución de T12 es variable. [[K7 s. 1907]]'},
    {t:'El nervio cutáneo femoral posterior transmite la sensibilidad de la cara posterior del muslo.', d:true, n:'Este nervio, de origen S1–S3, acompaña al nervio ciático alrededor del piriforme. [[K7 s. 1908]]'},
    {t:'El nervio safeno es la rama más lateral del nervio femoral.', d:false, n:'El nervio safeno es la rama más medial. [[K7 s. 1909]]'},
    {t:'El bloqueo femoral por sí solo proporciona anestesia quirúrgica en la mayoría de los procedimientos.', d:false, n:'Por sí solo, rara vez basta para la anestesia quirúrgica. [[K7 s. 1909]]'},
    {t:'Si el paciente intenta apoyar el peso mientras el bloqueo femoral está activo, la rodilla puede ceder.', d:true, n:'El único nervio motor del cuádriceps está bloqueado. [[K7 s. 1909]]'}
  ]
};
VERI.sorular['kl23d-2'] = {
  no: 2, kok:'De la imagen ecográfica al plano del bloqueo', kagit:'Paper B · Anestesia clínica', kaynak:'[[K7 s. 1911–1916]]',
  onermeler:[
    {t:'El brillo que se observa por detrás de la arteria femoral puede ser un artefacto.', d:true, n:'Las ondas de ultrasonido que atraviesan el líquido pueden producir un aumento del brillo detrás de la arteria. [[K7 s. 1911–1912]]'},
    {t:'Un catéter colocado por encima del nervio femoral produce menos bloqueo motor que uno colocado por debajo de él.', d:true, n:'Con la colocación superficial se conserva la analgesia y disminuye el bloqueo motor. [[K7 s. 1913]]'},
    {t:'En el bloqueo de la fascia ilíaca infrainguinal el nervio obturador suele quedar bloqueado.', d:false, n:'Con este abordaje el bloqueo del nervio obturador es muy raro. [[K7 s. 1914–1915]]'},
    {t:'Con el abordaje suprainguinal puede aumentar la probabilidad de alcanzar las ramas articulares de la cadera.', d:true, n:'Los nervios se abordan más proximalmente. [[K7 s. 1915]]'},
    {t:'En la inyección suprainguinal se observa cómo el líquido se extiende entre el ilíaco y la fascia ilíaca.', d:true, n:'La distribución que se busca en la ecografía está entre estas dos estructuras. [[K7 s. 1916]]'}
  ]
};
VERI.sorular['kl23d-3'] = {
  no:3, kok:'Obtención de un injerto de la cara lateral del muslo', kagit:'Paper B · Anestesia clínica', kaynak:'[[K7 s. 1916–1918]]',
  onermeler:[
    {t:'El bloqueo del nervio cutáneo femoral lateral impide extender la rodilla.', d:false, n:'Este nervio solo transporta fibras sensitivas. [[K7 s. 1916]]'},
    {t:'El límite del bloqueo sensitivo puede marcarse antes de obtener el injerto.', d:true, n:'El cirujano puede tomar el injerto cutáneo de espesor parcial de la zona marcada. [[K7 s. 1916]]'},
    {t:'En el eje corto, el nervio se busca entre el sartorio y el tensor de la fascia lata.', d:true, n:'El objetivo está entre el borde posterior del sartorio y el borde anterior del tensor de la fascia lata. [[K7 s. 1917]]'},
    {t:'La aguja entra por el lado medial de la sonda lineal.', d:false, n:'Se avanza una aguja corta de 22 G desde el borde lateral de la sonda. [[K7 s. 1917]]'},
    {t:'Se observa la distribución de 5–10 mL de anestésico local en el plano objetivo.', d:true, n:'Este volumen se inyecta entre los músculos bajo guía ecográfica. [[K7 s. 1917]]'}
  ]
};

const KL23D_DALLAR = {
  kok: [
    ['Femoral','L2–L4','Nervio femoral','Flexión de la cadera y extensión de la rodilla','El nervio femoral inerva principalmente los flexores de la cadera y los extensores de la rodilla, y transmite la mayor parte de la sensibilidad de la cadera y el muslo. [[K7 s. 1909]]'],
    ['Cutáneo lateral','L2–L3','Nervio cutáneo femoral lateral','Sensibilidad de la piel de la cara lateral del muslo','Esta rama del plexo lumbar solo transporta fibras sensitivas. [[K7 s. 1916]]'],
    ['Obturador','L2–L4','Nervio obturador','Rama del plexo lumbar que desciende al muslo','El nervio obturador es una de las tres ramas principales del plexo lumbar que van al miembro inferior. [[K7 s. 1907–1908]]'],
    ['Sacro','L4–L5 y S1–S4','Porciones tibial y peronea del nervio ciático','Cara posterior del muslo y la mayor parte de la pierna y el pie','La sensibilidad cutánea de la cara posterior del muslo depende del nervio cutáneo femoral posterior, de origen S1–S3. [[K7 s. 1908]]']
  ],
  duzlem: [
    ['Infrainguinal','Bajo el ligamento inguinal','30–50 mL bajo la fascia','Femoral + cutáneo femoral lateral','Los dos nervios discurren en el mismo plano entre la fascia ilíaca y los músculos. [[K7 s. 1914]] El anestésico local inyectado entre ambos suele alcanzar a los dos. [[K7 s. 1914]]'],
    ['Suprainguinal','Por encima del lig. inguinal','50–60 mL bajo la fascia','Posible extensión a las ramas articulares de la cadera','Llevar el objetivo en sentido cefálico pretende mantener el líquido dentro de la pelvis. [[K7 s. 1915]] Así pueden bloquearse de forma más fiable los nervios femoral, cutáneo femoral lateral y obturador, que aquí se aproximan entre sí. [[K7 s. 1915]]']
  ],
  tani: [
    ['Detrás de la arteria','Profundo a la arteria','Área brillante','Posible artefacto acústico','Evalúe primero la relación del brillo con el vaso. [[K7 s. 1911–1912]] Cuando el ultrasonido atraviesa con facilidad la arteria llena de líquido, los tejidos posteriores pueden verse brillantes, y un profesional poco experimentado puede confundir esta zona con el nervio. [[K7 s. 1911–1912]]'],
    ['Lateral a la arteria','Lateral a la arteria','Estructura en panal bajo la fascia','Compatible con el n. femoral','Lea la imagen desde la arteria hacia lateral y examine la textura interna de la estructura fusiforme situada bajo la fascia ilíaca. [[K7 s. 1911]] Con el abordaje en plano, la punta de la aguja se ve justo lateral a esta estructura. [[K7 s. 1913]]'],
    ['Inyección','Aguja lateral al nervio','Líquido hipoecoico','Distribución alrededor del nervio bajo la fascia','Una vez localizada la punta de la aguja, observe la distribución del líquido durante la inyección. [[K7 s. 1913]] En el bloqueo femoral, la imagen buscada es la distribución del anestésico local alrededor del nervio en el plano profundo a la fascia ilíaca. [[K7 s. 1913]]']
  ],
  greft: [
    ['Muslo anterior','Zona donante: muslo ant.','Nervio femoral','Bloqueo motor del cuádriceps','Si el injerto se obtiene de la cara anterior del muslo, el bloqueo femoral es una de las opciones. [[K7 s. 1909]] No debe apoyarse peso en la pierna afectada hasta que el bloqueo se resuelva. [[K7 s. 1909]]'],
    ['Muslo lateral','Zona donante: muslo lateral','Nervio cutáneo femoral lateral','Marcar el área sensitiva','En la cara lateral del muslo puede proporcionar por sí solo una anestesia limitada o complementar el bloqueo femoral. [[K7 s. 1916]] Cerca hay pocas estructuras vitales y las complicaciones son extremadamente raras. [[K7 s. 1916]]']
  ]
};
const KL23D_NOKTA = {
  kesit: [
    [100,170,'Sartorio','Con el abordaje en plano, la aguja atraviesa el sartorio y avanza hasta el plano profundo a la fascia ilíaca. [[K7 s. 1913]]'],
    [330,141,'Fascia ilíaca','Al buscar el nervio femoral, se mira bajo esta fascia, lateral a la arteria. [[K7 s. 1911]]'],
    [261,190,'Punta de la aguja','La aguja que entra por el borde lateral de la sonda avanza paralela a ella y su punta se ve justo lateral al nervio. [[K7 s. 1913]]'],
    [383,181,'Nervio femoral','En el eje corto, la forma fusiforme y la textura interna en panal ayudan a reconocer el nervio. [[K7 s. 1911]]'],
    [574,179,'Arteria femoral','El brillo artefactual que se observa por detrás de la arteria puede confundirse con el nervio. [[K7 s. 1911–1912]]'],
    [735,182,'Vena femoral','Con una sonda lineal de alta frecuencia se visualizan los cortes transversales de la arteria y la vena en el pliegue inguinal. [[K7 s. 1911]]']
  ],
  pozisyon:[
    [300,130,'EIAS','La espina ilíaca anterosuperior es la referencia superficial de partida por donde pasa el nervio cutáneo femoral lateral. [[K7 s. 1916–1917]]'],
    [445,295,'Pliegue inguinal / línea del ligamento','La sonda se coloca en transversal justo distal a esta línea. [[K7 s. 1917]]'],
    [445,455,'Relieve del sartorio','El nervio se busca entre el borde posterior del sartorio y el borde anterior del tensor de la fascia lata. [[K7 s. 1917]]'],
    [370,392,'Sonda lineal','Con el paciente en decúbito supino, el sartorio se encuentra con la sonda justo distal al ligamento inguinal. [[K7 s. 1917]]'],
    [295,362,'Aguja corta de 22 G (lateral a la sonda)','Se introduce una aguja corta de 22 G por vía lateral y se inyectan 5–10 mL de anestésico local en el plano entre los dos músculos. [[K7 s. 1917]]'],
    [288,515,'Cara lateral del muslo (zona donante del injerto)','Como proporciona un bloqueo puramente sensitivo, se elige para la analgesia de la zona donante de un injerto cutáneo de espesor parcial; su límite se marca de antemano. [[K7 s. 1916]]']
  ]
};
const KL23D_GIRIS = {
  kesit:'En el corte esquemático, con el lado lateral a la izquierda, localice el nervio por su relación con la arteria y con la fascia que lo cubre. [[K7 s. 1911–1913]]',
  pozisyon:'Para el bloqueo del cutáneo femoral lateral, examine la relación en superficie entre la sonda y la aguja situada lateral a ella. [[K7 s. 1917]]',
  papyon:'Localice los dos músculos que confluyen en el ligamento inguinal y el plano por donde se distribuirá el anestésico local. [[K7 s. 1916]]'
};

const KL23D_GIRISIM = [
 ['Cadera',[
  ['Reducción abierta y fijación interna (RAFI) del acetábulo','Puede considerarse el bloqueo de la fascia ilíaca suprainguinal o el bloqueo femoral. [[K7 s. 1909]] Se presta especial atención a la posibilidad de utilizar anestesia neuroaxial. [[K7 s. 1909]]'],
  ['Artroplastia de cadera, fractura de cadera o RAFI','Al valorar las opciones de bloqueo de la fascia ilíaca suprainguinal o infrainguinal y de bloqueo femoral, se tiene especialmente en cuenta el riesgo de caídas. [[K7 s. 1909]]'],
  ['Artroscopia de cadera','En el bloqueo de la fascia ilíaca suprainguinal se tiene en cuenta la posibilidad de caídas. [[K7 s. 1909]] La otra opción es el bloqueo del grupo de nervios pericapsulares. [[K7 s. 1909]]']]],
 ['Muslo',[
  ['RAFI de la diáfisis femoral','Puede elegirse el bloqueo del nervio femoral o de la fascia ilíaca. [[K7 s. 1909]] Para la fascia ilíaca, ambos abordajes inguinales están entre las opciones. [[K7 s. 1909]]'],
  ['RAFI del fémur distal','Al bloqueo femoral o al de la fascia ilíaca infrainguinal se puede añadir, si es necesario, un bloqueo ciático subglúteo. [[K7 s. 1909]]'],
  ['Injerto cutáneo del muslo','Pueden elegirse el bloqueo femoral para la cara anterior y el del cutáneo femoral lateral para la cara externa. [[K7 s. 1909]] El bloqueo infrainguinal de la fascia ilíaca también es una opción. [[K7 s. 1909]]'],
  ['Amputación supracondílea','Se usan juntos el bloqueo femoral y el ciático subglúteo. [[K7 s. 1909]] Se valora especialmente la opción del bloqueo continuo. [[K7 s. 1909]]']]],
 ['Rodilla',[
  ['Artroplastia de rodilla','Puede elegirse el bloqueo del canal de los aductores. [[K7 s. 1909]] Para la anestesia quirúrgica pueden combinarse el bloqueo del plexo lumbar y el ciático subglúteo. [[K7 s. 1909]]'],
  ['Artroscopia de rodilla','El bloqueo del canal de los aductores está entre las opciones. [[K7 s. 1910]]'],
  ['RAFI de la rótula o reparación tendinosa','Puede elegirse el bloqueo femoral, suponiendo que se usará una ortesis que inmovilice la rodilla. [[K7 s. 1910]]'],
  ['Reconstrucción del ligamento cruzado anterior','Puede aplicarse el bloqueo del canal de los aductores. [[K7 s. 1910]] Si se planea un autoinjerto de isquiotibiales, se valora añadir un bloqueo ciático subglúteo. [[K7 s. 1910]]'],
  ['RAFI de la meseta tibial','Si el material de fijación es lateral, se considera el bloqueo ciático subglúteo; si es medial, el bloqueo femoral. [[K7 s. 1910]] El riesgo de síndrome compartimental se comenta siempre con el cirujano. [[K7 s. 1910]] Si la preocupación es alta, el bloqueo puede dejarse para el primer día postoperatorio. [[K7 s. 1910]]']]],
 ['Pierna',[
  ['RAFI de la diáfisis tibial o enclavado intramedular','Puede elegirse el bloqueo ciático. [[K7 s. 1910]] En el enclavado anterógrado desde la rodilla puede añadirse el bloqueo del canal de los aductores. [[K7 s. 1910]] Si la preocupación por el síndrome compartimental es alta, puede considerarse el bloqueo el primer día postoperatorio. [[K7 s. 1910]]'],
  ['Amputación infracondílea','Junto con el bloqueo ciático puede aplicarse el bloqueo del canal de los aductores o del nervio femoral. [[K7 s. 1910]]']]],
 ['Tobillo y pie',[
  ['Artroplastia, artrodesis o RAFI del tobillo','Se combinan el bloqueo ciático y el del nervio safeno bajo el sartorio. [[K7 s. 1910]]'],
  ['RAFI de metatarsianos','Se elige el bloqueo ciático y, si se interviene el primer metatarsiano, se añade un bloqueo distal del nervio safeno. [[K7 s. 1910]]'],
  ['Corrección de hallux valgus o amputación transmetatarsiana','En ambos procedimientos pueden usarse juntos el bloqueo ciático y el safeno distal. [[K7 s. 1910]]'],
  ['Amputación de un dedo del pie','Puede aplicarse un bloqueo del tobillo. [[K7 s. 1910]]']]]
];
KL23D_NOKTA.papyon = [
  [170,132,'M. oblicuo interno','El músculo oblicuo interno, del lado craneal, se une al sartorio en el ligamento inguinal. [[K7 s. 1916]]'],
  [808,164,'Sartorio','El sartorio del lado caudal y el oblicuo interno forman juntos la imagen en pajarita. [[K7 s. 1916]]'],
  [663,189,'Fascia ilíaca','En la ecografía, la línea brillante en el límite superficial del ilíaco es la fascia ilíaca. [[K7 s. 1916]]'],
  [299,195,'Distribución del AL','El líquido abre el plano entre la fascia ilíaca y el ilíaco. [[K7 s. 1916]]'],
  [536,251,'Ilíaco','El músculo ilíaco forma el límite profundo de la distribución. [[K7 s. 1916]]']
];
KL23D_NOKTA.fasya_prob = [
  [268,175,'EIAS','La espina ilíaca anterosuperior determina el límite lateral de la colocación suprainguinal de la sonda. [[K7 s. 1915–1916]]'],
  [346,278,'Pliegue inguinal','El abordaje infrainguinal se realiza por debajo del pliegue; el suprainguinal, sobre el ligamento y perpendicular al pliegue. [[K7 s. 1914–1916]]'],
  [510,415,'Sonda infrainguinal (transversal)','Los vasos femorales y la fascia ilíaca se reconocen igual que en el bloqueo femoral; la sonda queda transversal por debajo del ligamento, la aguja se introduce desde el borde lateral de la sonda, atraviesa la fascia a la altura del tercio lateral del ligamento y se inyectan 30–50 mL. [[K7 s. 1914]]'],
  [395,315,'Sonda suprainguinal (parasagital)','Se coloca justo medial a la EIAS, en posición parasagital-oblicua, aproximadamente perpendicular al ligamento, y se inyectan 50–60 mL. [[K7 s. 1915–1916]]'],
  [581,400,'Zona del pulso femoral (medial)','Una vez reconocidos los vasos femorales situados en el lado medial, se logra la distribución bajo la fascia ilíaca. [[K7 s. 1914]]']
];
const KL23D_NAV = [['pleksus','Plexos'],['secim','Elección del bloqueo'],['femoral','Bloqueo femoral'],['fasya','Fascia ilíaca'],['lateral','Muslo lateral'],['p1','Part I'],['p2','Part II'],['ozet','Resumen']];
function kl23dSekil(ad, baslik, ayak) {
  const metinler = KL23D_DALLAR[ad] ? KL23D_DALLAR[ad].map(d => '<b>'+d.slice(1,4).join(' → ')+'</b> '+d[4]) : KL23D_NOKTA[ad].map(n => '<b>'+n[2]+'</b> '+n[3]);
  return `<div class="viz"><div class="viz-head"><h3>${baslik}</h3></div><div data-viz="kl23d_${ad}">${metinler.map(m => '<p>'+m+'</p>').join('')}</div><p class="viz-cap" aria-live="polite"></p>${ayak ? `<p class="viz-foot">${ayak}</p>` : ''}</div>`;
}
SAYFALAR['dersler/klinik/23d'] = {
  grup:'dersler', eyebrow:'Anestesia clínica · Capítulo 23 · Lección 23d',
  baslik:'Bloqueos del plexo lumbar, del nervio femoral, de la fascia ilíaca y del nervio cutáneo femoral lateral',
  lede:'¿Se bloquea el mismo nervio para la analgesia de la cadera y para obtener un injerto cutáneo de la cara lateral del muslo? ¿Qué relación entre los tejidos indica el plano correcto en la ecografía?',
  html:`
<nav class="wrap ders-nav" aria-label="En esta lección">${KL23D_NAV.map(([id,ad],i)=>`<button type="button" data-scroll="kl23d-${id}"><span>${i+1}</span>${ad}</button>`).join('')}</nav>
<section class="wrap blk ders-sec" id="kl23d-pleksus"><h2>De la raíz al área sensitiva</h2>
<p class="intro">La inervación del miembro inferior depende del plexo lumbosacro. [[K7 s. 1907–1908]] El plexo lumbar, situado dentro del psoas, se forma a partir de las ramas anteriores de L1–L4 y a veces recibe también fibras de T12. [[K7 s. 1907]]</p>
${kl23dSekil('kok','Plexo lumbosacro: de la raíz al músculo y la piel','Vista anterior esquemática; la contribución de T12 se dibuja discontinua porque es variable. [[K7 s. 1907–1908]]')}
<p>Las tres ramas principales del plexo lumbar que descienden al muslo proximal contribuyen en conjunto a la motricidad y la sensibilidad de la cara anterior del muslo y a la sensibilidad de la cara medial de la pierna. [[K7 s. 1907–1908]] Alrededor del piriforme, el nervio cutáneo femoral posterior discurre junto con el nervio ciático. [[K7 s. 1908]]</p>
<p>Lecciones de anatomía relacionadas · <a href="#/dersler/anatomi/04d">Plexo lumbar</a> · <a href="#/dersler/anatomi/04e">Plexo sacro y nervio ciático</a></p></section>

<section class="wrap blk ders-sec" id="kl23d-secim"><h2>¿Qué bloqueo se elige según el procedimiento?</h2>
<p class="intro">Cuando cambia la superficie del muslo de la que se tomará el injerto, cambia también el nervio objetivo. [[K7 s. 1909]]</p>
${kl23dSekil('greft','Zona donante, área sensitiva y bloqueo motor en un corte transversal del muslo','Las áreas sensitivas son esquemáticas. [[K7 s. 1908–1909]] [[K7 s. 1916]] [[K7 s. 1918]]')}
<p>Para encontrar uno de los procedimientos, despliegue el apartado de la región quirúrgica correspondiente.</p>
${KL23D_GIRISIM.map(([bolge,satir])=>`<details class="kl23d-kart"><summary>${bolge}</summary><dl>${satir.map(([islem,blok])=>`<dt>${islem}</dt><dd>${blok}</dd>`).join('')}</dl></details>`).join('')}
</section>

<section class="wrap blk ders-sec" id="kl23d-femoral"><h2>¿Dónde busca el nervio femoral respecto a la arteria?</h2>
<p class="intro">En el pliegue inguinal, mire lateral a la arteria, bajo la fascia ilíaca. [[K7 s. 1911]] El área brillante detrás de la arteria puede confundirse con el nervio. [[K7 s. 1911–1912]]</p>
${kl23dSekil('kesit','Localice la punta de la aguja y el nervio femoral en el corte transversal','Lateral a la izquierda, superficial arriba. [[K7 s. 1911–1913]]')}
<h3>¿Nervio o artefacto acústico?</h3>
${kl23dSekil('tani','Nervio, artefacto y distribución en la imagen ecográfica','Imagen esquemática en modo B; la aguja avanza en plano desde el borde lateral de la sonda. [[K7 s. 1911–1913]]')}
<ul><li><b>Área de analgesia.</b> El bloqueo femoral rara vez basta por sí solo para la anestesia quirúrgica, pero se usa con frecuencia para la analgesia tras cirugías de cadera, muslo, rodilla y tobillo. [[K7 s. 1909]] La contribución a la articulación del tobillo procede del nervio safeno, la rama más medial, que transmite la sensibilidad de la mayor parte de la piel de la cara medial de la pierna. [[K7 s. 1909]]</li>
<li><b>Selección del paciente.</b> La tasa de complicaciones es relativamente baja y hay pocas contraindicaciones. [[K7 s. 1909]] Se valoran con atención la infección en el sitio de punción, un injerto vascular previo y la linfadenopatía regional. [[K7 s. 1909]]</li>
<li><b>Carga de peso.</b> El nervio femoral es el único que proporciona inervación motora al cuádriceps. [[K7 s. 1909]] El paciente y el equipo asistencial deben saber que no se podrá apoyar peso en la pierna hasta que el bloqueo se resuelva y que, si se intenta, la rodilla cederá. [[K7 s. 1909]]</li>
<li><b>Bloqueo continuo.</b> Cuando el catéter se coloca superficial al nervio, se obtiene menos bloqueo motor sin que disminuya la analgesia, en comparación con la colocación profunda al nervio. [[K7 s. 1913]]</li></ul></section>

<section class="wrap blk ders-sec" id="kl23d-fasya"><h2>Distribución bajo la fascia ilíaca</h2>
<p class="intro">Para la analgesia de cadera, muslo y rodilla, se inyecta bajo la fascia ilíaca un gran volumen de anestésico local que se distribuye hacia las ramas terminales del plexo lumbar. [[K7 s. 1913]]</p>
${kl23dSekil('duzlem','Posición de la sonda y distribución subfascial en los dos abordajes','Hemipelvis derecha, vista anterior; lateral a la izquierda. EIAS: espina ilíaca anterosuperior. [[K7 s. 1913–1916]]')}
${kl23dSekil('fasya_prob','Orientaciones de la sonda infrainguinal y suprainguinal','Posiciones transversal infrainguinal y parasagital suprainguinal perpendicular al ligamento. [[K7 s. 1913–1916]]')}
<p>En el antiguo método a ciegas, al atravesar la aguja primero la fascia lata y luego la fascia ilíaca se percibían dos pérdidas de resistencia distintas. [[K7 s. 1913]] Aunque este método proporcionaba una anestesia relativamente fiable, hoy se prefiere el bloqueo guiado por ecografía. [[K7 s. 1913]]</p>
<h3>Abordaje infrainguinal</h3>
<ol><li>En este abordaje, parecido a la técnica basada en referencias superficiales, reconozca primero los vasos femorales y la fascia ilíaca, como en el bloqueo femoral. [[K7 s. 1914]]</li>
<li>Siga la fascia hacia lateral hasta ver el sartorio. [[K7 s. 1914]] Introduzca la aguja desde el borde lateral de la sonda y atraviese la fascia aproximadamente a la altura del tercio lateral del ligamento inguinal. [[K7 s. 1914]]</li>
<li>Compruebe que 30–50 mL de anestésico local se distribuyen bajo la fascia. [[K7 s. 1914]] A pesar del nombre histórico «tres en uno», el bloqueo del nervio obturador con esta técnica es extremadamente raro. [[K7 s. 1914–1915]]</li></ol>
<h3>Abordaje suprainguinal</h3>
${kl23dSekil('papyon','Imagen en pajarita y distribución en sentido craneal','ACIP: arteria circunfleja ilíaca profunda; AL: anestésico local; las posiciones de la arteria y del hueso son esquemáticas. [[K7 s. 1915–1916]]')}
<ol><li>Coloque la sonda lineal justo medial a la espina ilíaca anterosuperior, sobre el ligamento. [[K7 s. 1915–1916]] La sonda debe quedar en posición parasagital algo oblicua y aproximadamente perpendicular al ligamento. [[K7 s. 1915–1916]]</li>
<li>Tras reconocer la pajarita, atraviese la fascia ilíaca entrando a la altura del ligamento o en un punto inmediatamente caudal a él. [[K7 s. 1916]]</li>
<li>Observe que 50–60 mL de anestésico local se distribuyen entre la fascia y el ilíaco. [[K7 s. 1916]] Un bloqueo más proximal también puede aumentar la probabilidad de alcanzar las ramas articulares de la cadera. [[K7 s. 1915]]</li></ol>
<p>En la imagen ecográfica del libro también se señalan la arteria circunfleja ilíaca profunda y, profunda al ilíaco, la espina ilíaca anteroinferior. [[K7 s. 1916]]</p></section>

<section class="wrap blk ders-sec" id="kl23d-lateral"><h2>Bloqueo exclusivamente sensitivo de la cara lateral del muslo</h2>
<p class="intro">El nervio cutáneo femoral lateral no transporta fibras motoras y es un objetivo adecuado para la analgesia de la cara lateral del muslo del que se tomará un injerto cutáneo de espesor parcial. [[K7 s. 1916]]</p>
${kl23dSekil('pozisyon','Sonda, entrada lateral de la aguja e imagen en eje corto','El nervio está en el espacio entre los dos músculos; la aguja entra por lateral. [[K7 s. 1916–1917]]')}
<p>El nervio emerge lateral al psoas, avanza anterolateralmente a lo largo del ilíaco y llega a la piel de la cara lateral del muslo pasando bajo la espina ilíaca anterosuperior, por su lado medial. [[K7 s. 1916]]</p>
<ol><li>Con el paciente en decúbito supino, visualice el sartorio justo distal al ligamento inguinal. [[K7 s. 1917]]</li>
<li>En el eje corto, localice el nervio entre el borde posterior del sartorio y el borde anterior del músculo tensor de la fascia lata. [[K7 s. 1917]]</li>
<li>Avance la aguja corta de 22 G desde el borde lateral de la sonda hasta este espacio y observe cómo se distribuyen aquí 5–10 mL de anestésico local. [[K7 s. 1917]]</li>
<li>Antes de la operación, marque el límite del bloqueo sensitivo para que el cirujano pueda tomar el injerto de esta zona. [[K7 s. 1916]]</li></ol></section>

<section class="wrap blk ders-sec" id="kl23d-p1"><h2>Part I · Verdadero/falso múltiple</h2>
${[1,2,3].map(i=>`<div class="viz"><div data-viz="mtf" data-q="kl23d-${i}"></div></div>`).join('')}</section>
<section class="wrap blk ders-sec" id="kl23d-p2"><h2>Part II · SOE 3 · Anestesia clínica</h2>
<div class="card soe-soru"><h3>Pregunta inicial</h3><p>Si se va a tomar un injerto cutáneo de espesor parcial de la cara lateral del muslo, ¿cómo anestesia la zona donante y cómo se la muestra al cirujano? [[K7 s. 1916]]</p></div>
<h3>Esquema de respuesta</h3><ol class="iskelet">
<li>Elijo el nervio cutáneo femoral lateral porque transmite la sensibilidad de la cara lateral del muslo y no tiene componente motor. [[K7 s. 1916]]</li>
<li>Coloco al paciente en decúbito supino y, con una sonda lineal, localizo el sartorio distal al ligamento inguinal. [[K7 s. 1917]]</li>
<li>Veo el nervio en el eje corto entre el sartorio y el tensor de la fascia lata y accedo por vía lateral con una aguja corta de 22 G. [[K7 s. 1917]]</li>
<li>Observo la distribución de 5–10 mL de anestésico local entre los músculos. [[K7 s. 1917]] Antes de la operación marco el área cutánea bloqueada. [[K7 s. 1916]]</li></ol>
<p class="note"><b>Dibuje/Explique.</b> Dibuje el borde posterior del sartorio y el borde anterior del tensor de la fascia lata, e indique el plano al que llega la aguja desde lateral. [[K7 s. 1917]]</p>
<p><b>Posibles preguntas adicionales.</b> Si la zona donante se desplaza hacia la cara anterior del muslo, ¿qué bloqueo consideraría? [[K7 s. 1909]] Tras un bloqueo femoral, ¿qué indicaría al paciente y al equipo sobre la carga de peso? [[K7 s. 1909]] En el bloqueo de la fascia ilíaca infrainguinal, ¿qué nervio se respeta con frecuencia? [[K7 s. 1914–1915]]</p></section>
<section class="wrap blk ders-sec" id="kl23d-ozet"><h2>Resumen</h2><ul class="ozet">
<li>En el bloqueo femoral, localice el nervio lateral a la arteria, bajo la fascia ilíaca. [[K7 s. 1911]] Evite apoyar peso hasta que se resuelva el bloqueo del cuádriceps. [[K7 s. 1909]]</li>
<li>El abordaje infrainguinal suele alcanzar los nervios femoral y cutáneo femoral lateral. [[K7 s. 1914]] El abordaje suprainguinal puede aumentar la probabilidad de alcanzar el nervio obturador y las ramas articulares de la cadera. [[K7 s. 1915]]</li>
<li>En el injerto de la cara lateral del muslo, el límite del bloqueo sensitivo indica al cirujano la zona donante. [[K7 s. 1916]]</li></ul>
<div data-viz="tamam" data-modul="klinik" data-bolum="23d"></div>
<nav class="ders-gec" aria-label="Entre lecciones"><a href="#/dersler/klinik/23c">← Bloqueos nerviosos terminales del miembro superior y ARIV (bloqueo de Bier)</a><a href="#/dersler/klinik/23e">Siguiente: Bloqueos del nervio obturador, del canal de los aductores y del nervio safeno →</a></nav></section>`
};
