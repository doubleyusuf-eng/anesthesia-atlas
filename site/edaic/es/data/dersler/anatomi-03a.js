VERI.sorular = VERI.sorular || {};
VERI.sorular['an03a-1'] = {
  no: 1, kok: 'Vértebras y nervios cervicales', kagit: 'Paper A · Anatomía', kaynak: '[[K5 s. 109–113]]',
  onermeler: [
    { t: 'El arco posterior de C1 presenta una apófisis espinosa bífida.', d: false, n: 'En C1 hay un pequeño tubérculo posterior en lugar de la apófisis espinosa. [[K5 s. 110]]' },
    { t: 'Las carillas articulares superiores de C2 miran hacia arriba y afuera.', d: true, n: 'Las grandes carillas superiores ovales, a ambos lados del cuerpo del axis, se orientan hacia arriba y afuera. [[K5 s. 111]]' },
    { t: 'La arteria vertebral entra en los agujeros transversos cervicales por C7.', d: false, n: 'La arteria entra por C6; por el pequeño agujero transverso de C7 solo pasan vénulas vertebrales accesorias. [[K5 s. 111]]' },
    { t: 'El tubérculo anterior de C6 queda por delante de la arteria carótida común.', d: false, n: 'La arteria carótida común se sitúa por delante del tubérculo y puede comprimirse contra él. [[K5 s. 110]]' },
    { t: 'El nervio C8 sale por encima de la vértebra T1.', d: true, n: 'C1–C7 salen por encima de su propia vértebra, mientras que C8 se sitúa por encima de la primera vértebra torácica. [[K5 s. 113]]' }
  ]
};
VERI.sorular['an03a-2'] = {
  no: 2, kok: 'Articulación con las costillas y arco torácico', kagit: 'Paper A · Anatomía', kaynak: '[[K5 s. 113–115]]',
  onermeler: [
    { t: 'T1 tiene una carilla completa para la cabeza de la primera costilla.', d: true, n: 'Como C7 no tiene una hemicarilla homóloga, la carilla superior completa de T1 recibe la cabeza de la primera costilla. [[K5 s. 114]]' },
    { t: 'T9 siempre se articula con la cabeza de la décima costilla.', d: false, n: 'T9 con frecuencia no participa en la articulación con la cabeza de la décima costilla y solo presenta la hemicarilla superior. [[K5 s. 114–115]]' },
    { t: 'La apófisis transversa de T11 no tiene carilla para el tubérculo costal.', d: true, n: 'En T11, la costilla se articula con la carilla circular del cuerpo vertebral. [[K5 s. 114]]' },
    { t: 'Las carillas articulares superiores torácicas típicas miran hacia atrás y afuera.', d: true, n: 'La carilla superior se orienta hacia atrás y afuera; la inferior opuesta, hacia delante y adentro. [[K5 s. 114]]' },
    { t: 'La aorta descendente aplana el lado derecho de los cuerpos T5–T8.', d: false, n: 'La impronta de la aorta descendente está en el lado izquierdo de estos cuatro cuerpos. [[K5 s. 113]]' }
  ]
};
VERI.sorular['an03a-3'] = {
  no: 3, kok: 'Fundamentos anatómicos de la punción lumbar', kagit: 'Paper A · Anatomía', kaynak: '[[K5 s. 114–120]]',
  onermeler: [
    { t: 'En la flexión hacia delante, el espacio interlaminar lumbar se estrecha.', d: false, n: 'La flexión ensancha el espacio y deja expuesta una porción mayor del ligamento amarillo. [[K5 s. 115]] [[K5 s. 117]]' },
    { t: 'La más larga de las apófisis transversas lumbares es la de L3.', d: true, n: 'La longitud aumenta hasta L3 y después disminuye. [[K5 s. 114]]' },
    { t: 'La altura anterior del cuerpo de L5 es mayor que la posterior.', d: true, n: 'Esta forma de cuña contribuye al ángulo lumbosacro. [[K5 s. 115]]' },
    { t: 'En el adulto, la médula espinal puede llegar a veces hasta L3.', d: true, n: 'Termina con mayor frecuencia en el nivel L1, pero puede descender hasta L2 e incluso L3. [[K5 s. 119]]' },
    { t: 'El espacio situado justo por debajo de la línea intercrestal suele ser L4/5.', d: true, n: 'La línea suele pasar por el cuerpo de L4; el espacio superior se considera L3/4 y el inferior, L4/5. [[K5 s. 118–119]]' }
  ]
};

(() => {
  const nav = [['plan','Plan básico'],['boyun','Cervical'],['gogus','Torácica'],['bel','Lumbar'],['yuzey','Referencias de superficie'],['giris','Trayecto de la aguja'],['p1','Part I'],['p2','Part II'],['ozet','Resumen']];
  const katmanlar = [
    { ad: 'Piel', metin: 'En el abordaje por la línea media, tras la infiltración con anestésico local, la primera capa que se atraviesa es la piel. [[K5 s. 119]]' },
    { ad: 'Tejido subcutáneo', metin: 'El tejido subcutáneo se atraviesa entre la superficie y los ligamentos posteriores de la columna. [[K5 s. 119]]' },
    { ad: 'Ligamento supraespinoso', metin: 'La aguja que avanza por la línea media atraviesa primero, tras el tejido subcutáneo, el ligamento supraespinoso. [[K5 s. 119]]' },
    { ad: 'Ligamento interespinoso', metin: 'El ligamento situado entre las apófisis espinosas adyacentes se atraviesa después del supraespinoso y antes del ligamento amarillo. [[K5 s. 119]]' },
    { ad: 'Ligamento amarillo', metin: 'El ligamento amarillo, entre las dos láminas, es el último ligamento que se atraviesa en el trayecto por la línea media antes de llegar a la duramadre. [[K5 s. 117]] [[K5 s. 119]]' },
    { ad: 'Duramadre', metin: 'Al perforar la duramadre suele percibirse una pérdida de resistencia. [[K5 s. 119]] Al retirar el estilete de la aguja espinal, se espera ver líquido cefalorraquídeo en el conector. [[K5 s. 119]]' }
  ];
  const okumalar = {
    katman: 'En el corte sagital, localice el espacio entre dos apófisis espinosas. Avance de la piel hacia la duramadre. Al comparar el abordaje por la línea media con el paramediano, localice los dos ligamentos cuya calcificación puede dificultar el paso de la aguja. [[K5 s. 119]]', 
    egri: 'Avance de izquierda a derecha. ¿En qué etapa la curvatura lumbar aparece por primera vez convexa hacia delante? [[K5 s. 109]]',
    atlas: 'Siga el anillo óseo de delante hacia atrás. La cara interna del arco anterior, corto, recibe el diente, y el surco del arco posterior es el punto donde el vaso gira hacia el agujero magno. [[K5 s. 110–112]] La profundidad de las dos carillas articulares superiores cóncavas muestra su relación con los cóndilos occipitales que se apoyan sobre el atlas. [[K5 s. 110]]',
    servikal: 'Distinga el amplio orificio central de los pequeños orificios laterales. En el centro está el agujero vertebral para la médula espinal, y a cada lado, un agujero transverso para los vasos vertebrales. [[K5 s. 109]] Si avanza de delante hacia atrás por el borde externo del orificio lateral, encontrará sucesivamente el tubérculo anterior, la barra costotransversa y el tubérculo posterior. [[K5 s. 109–111]]',
    torasik: 'Localice las dos pequeñas carillas articulares de la cara lateral del cuerpo. La superior se apoya en la base del pedículo, y la inferior queda justo delante de la escotadura vertebral inferior. [[K5 s. 113]] Al avanzar hacia el extremo de la apófisis transversa, verá una carilla que recibe el tubérculo de la costilla y no su cabeza. [[K5 s. 110]] [[K5 s. 114]]',
    lomber: 'Partiendo del borde posterior del cuerpo, siga un lado del agujero. Tras el grueso pedículo llegará a la apófisis articular y, desde allí, a la lámina corta y ancha. [[K5 s. 114–116]] Las dos láminas se encuentran detrás en la línea media, y la apófisis espinosa horizontal se sitúa en la prolongación de esta línea. [[K5 s. 109]] [[K5 s. 115–116]]',
    isaret: 'Contando hacia arriba desde el sacro, compruebe el cuerpo vertebral situado a la altura de las crestas. [[K5 s. 118–119]]',
    yaklasim: 'En los dos primeros ejemplos, localice el borde superior de la apófisis espinosa; en el último, el ligamento amarillo entre las dos láminas. [[K5 s. 114–115]] [[K5 s. 117]]'
  };
  function lejant(id) {
    if (id === 'katman') return `<ul class="an03a-liste">${katmanlar.map(k => `<li><b>${k.ad}.</b> ${k.metin}</li>`).join('')}</ul>`;
    return '';
  }
  const sekil = (id, ad) => `${lejant(id)}<div class="viz"><div class="viz-head"><h3>${ad}</h3></div><div data-viz="an03a_${id}"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">${okumalar[id]}</p></div>`;
  SAYFALAR['dersler/anatomi/03a'] = {
    katmanlar, grup: 'dersler', eyebrow: 'Anatomía · Capítulo 3 · Lección 03a', baslik: 'Vértebras cervicales, torácicas y lumbares',
    lede: 'En el bloqueo espinal y epidural, las mismas referencias óseas se reconocen primero con el dedo y después con la aguja que avanza. [[K5 s. 109]]',
    html: `
<nav class="wrap ders-nav" aria-label="En esta lección">${nav.map(([id, ad], i) => `<button type="button" data-scroll="an03a-${id}"><span>${String(i+1).padStart(2,'0')}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="an03a-plan"><h2>Curvaturas de la columna y plan óseo común</h2>
<p class="intro">En el adulto, el cuello y la región lumbar son convexos hacia delante, y las regiones torácica y sacra son cóncavas hacia delante. [[K5 s. 109]]</p>
${sekil('egri','De la curvatura fetal única a la columna del adulto')}
<p>La lordosis cervical y la lumbar se desarrollan con la postura, mientras que la cifosis torácica y la sacra se deben a la forma de los huesos. [[K5 s. 109]]</p>
<div class="an03a-kartlar">
<div class="card"><h3>Número de segmentos</h3><p>La columna tiene siete vértebras cervicales, doce torácicas y cinco lumbares. [[K5 s. 109]] El sacro contiene cinco segmentos fusionados, y el cóccix, cuatro. [[K5 s. 109]]</p></div>
<div class="card"><h3>Carga y protección</h3><p>La vértebra torácica media muestra el plan común. [[K5 s. 109]] El cuerpo transmite la carga, y el arco neural rodea y protege la médula espinal dentro del agujero vertebral. [[K5 s. 109]]</p></div>
<div class="card"><h3>Partes del arco</h3><p>A cada lado hay un pedículo y una lámina, y detrás, una única apófisis espinosa. [[K5 s. 109]] Cada lámina contiene una apófisis transversa y las apófisis articulares superior e inferior, que portan las carillas. [[K5 s. 109]]</p></div>
<div class="card"><h3>Salida del nervio</h3><p>Las escotaduras pediculares de dos vértebras superpuestas delimitan el agujero intervertebral. [[K5 s. 109]] El nervio espinal sale del conducto por esta abertura lateral. [[K5 s. 109]]</p></div></div>
</section>

<section class="wrap blk ders-sec" id="an03a-boyun"><h2>¿Qué vértebra cervical tiene en la mano?</h2>
<p class="intro">C3–C6 son vértebras cervicales típicas, mientras que C1 es un anillo sin cuerpo. [[K5 s. 109–110]]</p>
${sekil('atlas','Examine el atlas en vista superior')}
</section>
<section class="wrap blk ders-sec" id="an03a-tipik"><h2>La vértebra cervical típica y sus relaciones</h2>
${sekil('servikal','En C3–C6, distinga los orificios central y laterales')}
<ul class="an03a-liste">
<li><b>Cuerpo y conducto.</b> Detrás del cuerpo pequeño y aplanado hay un amplio agujero vertebral triangular. [[K5 s. 109]]</li>
<li><b>Pedículo y carillas.</b> Los pedículos se dirigen hacia atrás y lateralmente, y sus escotaduras superior e inferior tienen un tamaño similar. [[K5 s. 109]] En la columna articular, entre el pedículo y la lámina, la cara superior mira hacia arriba y atrás, y la inferior, hacia abajo y delante. [[K5 s. 109]]</li>
<li><b>Apófisis transversa.</b> La corta apófisis, palpable lateralmente en personas de cuello delgado, está perforada por el agujero transverso, por el que pasan los vasos vertebrales. [[K5 s. 109]] Las raíces anterior y posterior terminan lateralmente en sendos tubérculos y se unen por fuera del agujero mediante la barra costotransversa. [[K5 s. 109]] La raíz anterior y la barra son homólogas de la costilla y, como ella, se fijan al lateral del cuerpo. [[K5 s. 109–110]]</li>
<li><b>Palpación.</b> El gran tubérculo anterior de C6 (de Chassaignac) se palpa en posición medial respecto al esternocleidomastoideo. [[K5 s. 110]] La arteria carótida común, que pasa por delante, puede comprimirse contra este tubérculo. [[K5 s. 110]] La apófisis espinosa cervical típica es corta y bífida. [[K5 s. 110]]</li></ul>
<div class="an03a-kartlar">
<div class="card"><h3>C1 · atlas</h3><p>Cada masa lateral porta las carillas superior e inferior, y en la Figura 91 se muestra aparte el punto de inserción del ligamento transverso. [[K5 s. 110]] [[K5 s. 112]] La arteria vertebral se curva medialmente y hacia arriba desde el surco del arco posterior y se dirige al agujero magno. [[K5 s. 110]] La rama posterior de C1 entra por debajo de la arteria en el triángulo suboccipital e inerva los músculos vecinos. [[K5 s. 110]]</p></div>
<div class="card"><h3>C2 · axis</h3><p>El diente (apófisis odontoides), que se eleva desde la parte superior del cuerpo, se apoya en la carilla del arco anterior de C1, con una pequeña bolsa serosa entre ambos. [[K5 s. 111]] [[K5 s. 113]] Las grandes carillas superiores ovales de los lados del cuerpo miran hacia arriba y afuera, y las carillas inferiores de las láminas, hacia abajo y delante. [[K5 s. 111]] La apófisis transversa es pequeña y no se divide en tubérculos; las láminas son gruesas y la apófisis espinosa bífida es grande y robusta. [[K5 s. 111]] El agujero transverso se ve en el interior de la pequeña apófisis. [[K5 s. 113]]</p></div>
<div class="card"><h3>C7 · vértebra prominente</h3><p>Recibe su nombre de su apófisis espinosa robusta y no bífida. [[K5 s. 111]] Su apófisis transversa es grande, pero el tubérculo anterior es pequeño y a veces falta. [[K5 s. 111]] Por su pequeño agujero transverso solo pasan vénulas vertebrales accesorias, mientras que la arteria vertebral entra por C6. [[K5 s. 111]]</p></div></div>
<h3>Relación de los nervios con la carilla y la arteria</h3>
<ul class="an03a-liste"><li>Las ramas primarias anteriores de C3–C7 salen por delante de las carillas y pasan por detrás de la arteria vertebral. [[K5 s. 111]]</li>
<li>C1 y C2 salen por detrás de sus propias carillas, y la rama anterior de C1 avanza hacia delante, medial a la arteria. [[K5 s. 111–112]]</li>
<li>De los ocho nervios cervicales, C1–C7 salen por encima de la vértebra del mismo nombre, y C8, por encima de T1. [[K5 s. 113]] A partir de ahí, los nervios espinales salen por debajo de la vértebra del mismo nombre. [[K5 s. 113]]</li></ul></section>

<section class="wrap blk ders-sec" id="an03a-gogus"><h2>Cabeza y tubérculo de la costilla en la vértebra torácica</h2>
<p class="intro">En T2–T8, la cabeza de la costilla se articula con las hemicarillas del cuerpo, y el tubérculo costal, con la carilla de la apófisis transversa. [[K5 s. 113–114]]</p>
${sekil('torasik','Del borde del cuerpo a la punta de la apófisis transversa')}
<p>Los dos primeros cuerpos torácicos tienen rasgos de transición cervical, y los cuerpos torácicos inferiores se parecen a las vértebras lumbares. [[K5 s. 113]] La aorta descendente aplana el lado izquierdo de los cuerpos T5–T8, y un aneurisma de este segmento aórtico erosiona estos cuatro cuerpos vertebrales. [[K5 s. 113]]</p>
<p>El agujero vertebral es pequeño y circular. [[K5 s. 113]] Las anchas láminas se superponen de arriba abajo como tejas. [[K5 s. 114]] La apófisis espinosa de T1, casi horizontal, cede el lugar en la región torácica media a apófisis largas inclinadas en sentido caudal. [[K5 s. 114]] En T11 y T12, la apófisis vuelve a acercarse a la horizontal, se acorta y adquiere la forma cuadrada de tipo lumbar. [[K5 s. 114]]</p>
<div class="note plain"><b>Dos puntos de contacto de una costilla.</b> En la vista lateral, distinga las carillas del cuerpo de las carillas de las apófisis articulares superior e inferior. [[K5 s. 109–110]] El primer grupo corresponde a la cabeza de la costilla, mientras que las caras de las apófisis articulares están detrás y con otra orientación. [[K5 s. 110]] [[K5 s. 113–114]] Para reconocer las vértebras atípicas, fíjese primero en si la carilla costal del cuerpo es completa o una hemicarilla, y después en si hay una carilla en la apófisis transversa. [[K5 s. 114–115]]</div>
<h3>Vértebras torácicas atípicas</h3>
<div class="tbl-wrap"><table class="tbl"><thead><tr><th>Nivel</th><th>Articulación costal y rasgo distintivo</th></tr></thead><tbody>
<tr><th>T1</th><td>Tiene un cuerpo de tipo cervical, una escotadura superior marcada y una apófisis espinosa horizontal. [[K5 s. 114]] Como C7 no tiene una hemicarilla homóloga, hay una carilla completa arriba para la cabeza de la primera costilla, y la hemicarilla inferior es pequeña. [[K5 s. 114]]</td></tr>
<tr><th>T9</th><td>Suele tener una estructura típica, pero con frecuencia no se articula con la cabeza de la décima costilla. [[K5 s. 114]] En una T9 así solo se observa la hemicarilla superior correspondiente a la cabeza de la novena costilla. [[K5 s. 114–115]]</td></tr>
<tr><th>T10</th><td>Se articula solo con la cabeza de la décima costilla. [[K5 s. 114]] La hemicarilla superior tiene forma de carilla completa si T9 no tiene la correspondiente. [[K5 s. 114]] Puede faltar la carilla de la apófisis transversa. [[K5 s. 114]]</td></tr>
<tr><th>T11</th><td>La carilla circular, próxima al borde superior del cuerpo, recibe solo la cabeza de su propia costilla, y la pequeña apófisis transversa no tiene carilla. [[K5 s. 114]]</td></tr>
<tr><th>T12</th><td>En el cuerpo de tipo lumbar, una carilla completa se sitúa por debajo del borde superior. [[K5 s. 114]] La pequeña apófisis transversa carece de carilla y porta tubérculos superior, inferior y lateral. [[K5 s. 114]] La carilla articular inferior mira hacia afuera y la apófisis espinosa es horizontal. [[K5 s. 114]]</td></tr>
</tbody></table></div>
<p><a href="https://atlas.anesthesiabriefs.com/nerve-block/?blok=esp">Atlas de bloqueos nerviosos · Bloqueo del plano del erector de la columna</a></p></section>

<section class="wrap blk ders-sec" id="an03a-bel"><h2>La vértebra lumbar y la ventana interlaminar</h2>
<p class="intro">En la vértebra lumbar, las láminas situadas detrás del gran cuerpo no se superponen como en la región torácica. [[K5 s. 114–115]]</p>
${sekil('lomber','En L3, del cuerpo a la apófisis espinosa')}
<ul class="an03a-liste">
<li><b>Pequeñas apófisis.</b> La apófisis accesoria está en la cara posteroinferior de la base de la apófisis transversa, y la apófisis mamilar es contigua a la apófisis articular superior. [[K5 s. 115]]</li>
<li><b>Forma que distingue a L5.</b> El cuerpo es más alto delante que detrás, y esta forma de cuña origina el ángulo lumbosacro. [[K5 s. 115]] Las apófisis transversas, cortas, gruesas y robustas, salen tanto del arco como del lateral del cuerpo. [[K5 s. 115–116]]</li>
<li><b>Vista posterior.</b> En la columna articulada, las láminas y las apófisis espinosas se encajan entre sí y cubren el conducto, salvo en la región lumbar inferior. [[K5 s. 115]] Con la flexión hacia delante, el espacio entre las láminas se ensancha; la combinación de estas características hace posible la punción lumbar. [[K5 s. 115]]</li></ul>
<h3>Compare las tres regiones con las mismas referencias</h3>
<div class="tbl-wrap"><table class="tbl"><thead><tr><th>Referencia</th><th>¿Qué buscar desde arriba o de lado?</th></tr></thead><tbody>
<tr><th>Cuerpo</th><td>Busque el cuerpo pequeño y aplanado en la vértebra cervical típica, la forma de corazón y las carillas para la cabeza de la costilla en la torácica, y el gran cuerpo reniforme en la lumbar. [[K5 s. 109]] [[K5 s. 113–114]]</td></tr>
<tr><th>Abertura central</th><td>Un agujero triangular puede aparecer tanto en el cuello como en la región lumbar. [[K5 s. 109]] [[K5 s. 114]] La abertura lumbar es menor que la del cuello y mayor que la abertura circular de la región torácica. [[K5 s. 113–114]]</td></tr>
<tr><th>Carilla articular superior</th><td>Siga la segunda orientación de la cara que mira hacia atrás. [[K5 s. 109]] [[K5 s. 114–115]] Se orienta hacia arriba en la vértebra cervical típica, hacia afuera en la torácica y hacia adentro en la lumbar. [[K5 s. 109]] [[K5 s. 114–115]]</td></tr>
<tr><th>Apófisis posterior</th><td>Una apófisis espinosa corta y de dos puntas sugiere una vértebra cervical típica. [[K5 s. 110]] Una apófisis larga dirigida en sentido caudal indica la región torácica media, y una forma horizontal y casi rectangular, la región lumbar. [[K5 s. 114–115]]</td></tr>
</tbody></table></div></section>

<section class="wrap blk ders-sec" id="an03a-yuzey"><h2>Localización del nivel por palpación</h2>
<p class="intro">En el cuello, el surco de la nuca y, en la región lumbar, los puntos más altos de las crestas ilíacas ayudan a localizar el nivel vertebral. [[K5 s. 111]] [[K5 s. 118–119]]</p>
${sekil('isaret','Determine el nivel vertebral a partir del surco de la nuca y de la línea intercrestal')}
<p>En el adulto, la médula espinal suele terminar en L1, pero puede llegar hasta L2 e incluso L3. [[K5 s. 119]] Por ello, salvo en situaciones excepcionales, no se introduce la aguja espinal con fines diagnósticos o anestésicos por encima de L3/4. [[K5 s. 119]]</p></section>

<section class="wrap blk ders-sec" id="an03a-giris"><h2>Del espacio óseo a la vaina dural</h2>
<p class="intro">Al abordar por la línea media, la inclinación de las apófisis espinosas determina la dirección de la aguja, y la flexión lumbar, la amplitud del espacio de entrada. [[K5 s. 114–115]] [[K5 s. 118]]</p>
${sekil('yaklasim','Compare el espacio torácico medio y el lumbar')}
<div class="an03a-kartlar">
<div class="card"><h3>Línea media</h3><p>Para la punción lumbar o la anestesia espinal, el paciente suele acostarse de lado o sentarse y flexionar la región lumbar tanto como sea posible. [[K5 s. 118]]</p></div>
<div class="card"><h3>Abordaje paramediano</h3><p>En algunos centros se prefiere el abordaje lateral para la punción lumbar y la anestesia espinal o epidural. [[K5 s. 119]] Puede ser especialmente útil si la flexión está limitada o si la calcificación de los ligamentos supraespinoso e interespinoso dificulta el paso. [[K5 s. 119]] En la epidural torácica alta permite evitar el ángulo cefálico pronunciado que exige la línea media. [[K5 s. 119]]</p>
<p>En una de las descripciones habituales, el punto de punción se sitúa unos 1,5 cm por fuera del borde inferior de la apófisis espinosa. [[K5 s. 120]] La aguja se dirige en dirección cefálica y ligeramente hacia la línea media. [[K5 s. 120]] Si contacta con la lámina, se desliza hacia la cabeza en pequeños pasos hasta atravesar el ligamento amarillo, y después se puede alcanzar el espacio epidural o subaracnoideo. [[K5 s. 120]]</p></div></div>
</section>
<section class="wrap blk ders-sec" id="an03a-katmanlar"><h2>Capas de tejido en la punción por la línea media</h2>
${sekil('katman','¿Qué capa se atraviesa en la línea media?')}
<h3>Imagen y uso clínico</h3>
<ul class="an03a-liste"><li>Hay que conocer el cambio de resistencia al atravesar los ligamentos y la relación de los huesos con el tejido nervioso y la vaina dural. [[K5 s. 109]] Algunos anestesistas utilizan la ecografía o los rayos X como ayuda para la inyección espinal. [[K5 s. 109]]</li>
<li>En el corte de la línea media, el disco y los ligamentos longitudinales anterior y posterior de los cuerpos se ven más anteriores que las capas de la punción. [[K5 s. 119]]</li>
<li>En el dolor crónico de origen vertebral, la rama medial que va a la articulación facetaria puede bloquearse con anestésico local. [[K5 s. 117]] Si se logra un alivio suficiente, puede aplicarse denervación por radiofrecuencia; las agujas de bloqueo pueden seguirse con fluoroscopia anteroposterior y lateral. [[K5 s. 117–118]]</li>
<li>El libro señala que en el Reino Unido se utiliza anestesia espinal en la mayoría de las cesáreas y que con frecuencia se añade diamorfina intratecal. [[K5 s. 119]]</li></ul></section>

<section class="wrap blk ders-sec" id="an03a-p1"><h2>Part I · Verdadero/falso múltiple</h2>
<p>Valore cada afirmación por separado y después abra la justificación.</p>
<div class="viz"><div data-viz="mtf" data-q="an03a-1"></div></div>
<div class="viz"><div data-viz="mtf" data-q="an03a-2"></div></div>
<div class="viz"><div data-viz="mtf" data-q="an03a-3"></div></div></section>
<section class="wrap blk ders-sec" id="an03a-p2"><h2>Part II · SOE 1 · Anatomía aplicada</h2>
<div class="card soe-soru"><span class="tag basic">Pregunta inicial</span><p>Planea una punción lumbar en un adulto en posición sentada. ¿Cómo elige el espacio? Explique por qué ayuda la flexión y qué estructuras atravesará por la línea media.</p></div>
<h3>Esquema de respuesta</h3><ol class="iskelet">
<li>La línea que une los puntos más altos de ambas crestas ilíacas suele indicar el cuerpo de L4. [[K5 s. 118–119]] El espacio superior suele ser L3/4, y el inferior, L4/5. [[K5 s. 119]]</li>
<li>Aunque la médula suele terminar en L1, puede llegar hasta L3; por ello, salvo excepciones, no se asciende por encima de L3/4. [[K5 s. 119]]</li>
<li>En la flexión hacia delante, las apófisis espinosas se separan y la ventana entre las láminas se ensancha. [[K5 s. 115]] [[K5 s. 118]]</li>
<li>Tras la piel y el tejido subcutáneo se atraviesan, por este orden, el ligamento supraespinoso, el interespinoso, el ligamento amarillo y la duramadre. [[K5 s. 119]] Al retirar el estilete, debe verse líquido cefalorraquídeo en el conector. [[K5 s. 119]]</li></ol>
<div class="cols"><div class="note"><b>Dibuje.</b> Muestre dos vértebras lumbares de perfil, y marque el ligamento amarillo situado entre ellas y la duramadre por delante de él. [[K5 s. 117–119]] Dibuje al lado la inclinación de las apófisis espinosas torácicas medias. [[K5 s. 114]]</div>
<div class="note plain"><b>Preguntas adicionales.</b> ¿Por qué puede ser ventajosa el abordaje paramediano en un paciente con flexión limitada? [[K5 s. 119–120]] ¿Cómo distingue C7 de T1 en el surco de la nuca? [[K5 s. 111]] ¿Qué determina que la carilla de T10 sea completa o una hemicarilla? [[K5 s. 114]]</div></div></section>
<section class="wrap blk ders-sec" id="an03a-ozet"><h2>Resumen</h2><ul class="ozet">
<li>C1 se reconoce como un anillo sin cuerpo; C2, por el diente; y C7, por su apófisis espinosa robusta y no bífida. [[K5 s. 110–111]]</li>
<li>El cuerpo torácico se articula con la cabeza de la costilla, y el extremo de la apófisis transversa típica, con el tubérculo costal. [[K5 s. 113–114]]</li>
<li>Las apófisis espinosas torácicas medias se inclinan en sentido caudal, y las lumbares son horizontales. [[K5 s. 114–115]]</li>
<li>La línea intercrestal suele indicar L4, y la flexión hacia delante ensancha el espacio interlaminar. [[K5 s. 115]] [[K5 s. 118–119]]</li></ul>
<div data-viz="tamam" data-modul="anatomi" data-bolum="03a"></div>
<nav class="ders-gec" aria-label="Entre lecciones"><a href="#/dersler/anatomi/02b">← Desarrollo del corazón, circulación fetal y grandes venas del cuello</a><a href="#/dersler/anatomi/03b">Siguiente: Sacro, anomalías vertebrales y ligamentos intervertebrales →</a></nav>
</section>`
  };
})();
