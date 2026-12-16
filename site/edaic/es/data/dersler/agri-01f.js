VERI.sorular = VERI.sorular || {};
VERI.sorular['ag01f-1'] = {
  no: 1, kok: 'Valore las afirmaciones sobre el bloqueo diagnóstico y las técnicas de imagen.', kagit: 'Paper B · Dolor', kaynak: '[[K7 s. 2042–2043]]',
  onermeler: [
    {t:'La duración de la analgesia está limitada por la duración del efecto farmacológico del anestésico local.',d:false,n:'El alivio del dolor puede superar el efecto del fármaco en horas y, a veces, en semanas. [[K7 s. 2042]]'},
    {t:'El alivio del dolor con el bloqueo diagnóstico es un indicio favorable de respuesta a una serie de bloqueos terapéuticos.',d:true,n:'La primera respuesta sugiere que los bloqueos posteriores pueden resultar beneficiosos. [[K7 s. 2042]]'},
    {t:'Con la fluoroscopia puede observarse la distribución del contraste radiopaco.',d:true,n:'Ver la extensión del contraste puede reducir el riesgo de inyección intravascular del fármaco. [[K7 s. 2043]]'},
    {t:'La guía ecográfica solo puede utilizarse en las inyecciones nerviosas.',d:false,n:'Las inyecciones en puntos gatillo y en articulaciones también pueden beneficiarse de la guía ecográfica. [[K7 s. 2043]]'},
    {t:'En la elección del bloqueo importa tanto la distribución del dolor como su posible mecanismo.',d:true,n:'Además de la localización y el mecanismo, la experiencia y la destreza del operador influyen en la elección. [[K7 s. 2042]]'}
  ]
};
VERI.sorular['ag01f-2'] = {
  no: 2, kok: 'Valore las afirmaciones sobre los bloqueos de cabeza y cuello.', kagit: 'Paper B · Dolor', kaynak: '[[K7 s. 2046–2050]]',
  onermeler: [
    {t:'Bloquear toda la rama oftálmica conlleva riesgo de queratitis por denervación.',d:true,n:'Por ello, en la mayoría de los casos se elige la rama supraorbitaria. [[K7 s. 2046]]'},
    {t:'Entre los bloqueos trigeminales, el de mayor probabilidad de hemorragia grave es el de la rama mentoniana.',d:false,n:'El riesgo de hemorragia grave es mayor en el bloqueo del nervio maxilar. [[K7 s. 2047]]'},
    {t:'La parálisis de la lengua tras un bloqueo glosofaríngeo sugiere un bloqueo del nervio accesorio.',d:false,n:'La parálisis de la lengua del mismo lado se atribuye al bloqueo del hipogloso, y la del trapecio, al del nervio accesorio. [[K7 s. 2049]]'},
    {t:'El nervio occipital mayor está justo medial a la arteria occipital en la línea nucal superior.',d:true,n:'La arteria suele palparse y ayuda a localizar el nervio. [[K7 s. 2050]]'},
    {t:'En el bloqueo facial que supera el nivel de la apófisis estiloides se respeta el nervio vago.',d:false,n:'Si se avanza en profundidad, también pueden bloquearse el vago y el nervio glosofaríngeo. [[K7 s. 2048]]'}
  ]
};
VERI.sorular['ag01f-3'] = {
  no: 3, kok: 'Valore las afirmaciones sobre los bloqueos paravertebral y supraescapular.', kagit: 'Paper B · Dolor', kaynak: '[[K7 s. 2052–2055]]',
  onermeler: [
    {t:'En el bloqueo paravertebral cervical puede utilizarse esteroide en partículas.',d:false,n:'No debe utilizarse esteroide en partículas por el trayecto variable de la arteria vertebral y por el daño embólico descrito. [[K7 s. 2053]]'},
    {t:'El bloqueo paravertebral torácico afecta a las ramas dorsal y ventral del nervio espinal.',d:true,n:'La afectación de ambas ramas distingue el bloqueo paravertebral torácico del bloqueo intercostal. [[K7 s. 2053]]'},
    {t:'En el bloqueo lumbar diagnóstico, el volumen de anestésico local por nivel se limita a 2 mL.',d:true,n:'Un volumen mayor puede afectar a varios niveles. [[K7 s. 2054]]'},
    {t:'En el bloqueo supraescapular, avanzar demasiado la aguja hacia delante puede causar neumotórax.',d:true,n:'Este riesgo se asocia al avance excesivo de la aguja en dirección anterior. [[K7 s. 2052]]'},
    {t:'La idea de que una aguja de punta roma reduce el riesgo de inyección intraneural en el bloqueo lumbar es teórica.',d:true,n:'Algunos médicos defienden la punta roma con este fundamento teórico. [[K7 s. 2055]]'}
  ]
};

// Her seçimde klinik ipucu, hedef ve beklenen sonuç birlikte değişir.
const AG01F_DALLAR = {
  amac: [
    {ad:'Diagnóstico', yol:['Distribución del dolor','Posible mecanismo','Bloqueo diagnóstico'], soru:'Cuando el dolor disminuye con anestésico local, ¿cómo puede utilizarse esta respuesta para aclarar el mecanismo del dolor? [[K7 s. 2042]]', metin:'Interrumpir de forma temporal una vía de conducción concreta con anestésico local ayuda a valorar por qué mecanismo persiste el dolor, agudo o crónico. [[K7 s. 2042]]'},
    {ad:'Tratamiento', yol:['Bloqueo diagnóstico','Reducción del dolor','Serie terapéutica'], soru:'Se plantea aplicar una serie de bloqueos a un paciente que se benefició de la inyección diagnóstica. ¿Qué significa la primera respuesta para el tratamiento? [[K7 s. 2042]]', metin:'Si el bloqueo diagnóstico alivia el dolor, cabe esperar una respuesta favorable a una serie de bloqueos terapéuticos. [[K7 s. 2042]]'},
    {ad:'Neurólisis', yol:['Selección del paciente','Bloqueo neurolítico','Fin: efecto duradero'], soru:'Si se busca un efecto más duradero, ¿qué intervención puede plantearse en pacientes seleccionados? [[K7 s. 2042]]', metin:'En pacientes seleccionados puede ser adecuado un bloqueo neurolítico que busque un efecto «permanente». [[K7 s. 2042]]'}
  ],
  dallar: [
    {ad:'Oftálmica', yol:['Región oftálmica','Rama supraorbitaria','Bloqueo de la rama'],soru:'Cuando el dolor sigue la distribución oftálmica, ¿por qué se elige con frecuencia una rama más pequeña? [[K7 s. 2046]]', metin:'Por el temor a la queratitis por denervación, en la mayoría de los pacientes se elige la rama supraorbitaria en lugar de la rama oftálmica principal. [[K7 s. 2046]]'},
    {ad:'Maxilar', yol:['Lámina pterigoidea lateral','Arriba y adelante','Fosa pterigopalatina'],soru:'Ha contactado con la lámina pterigoidea lateral. Tras retirar parcialmente la aguja, ¿hacia dónde la dirige para alcanzar el nervio maxilar? [[K7 s. 2046]]', metin:'Tras el contacto con la lámina, retirar parcialmente la aguja y dirigirla ligeramente hacia delante y arriba lleva a la fosa donde se encuentra el nervio maxilar. [[K7 s. 2046]]'},
    {ad:'Mandibular', yol:['Lámina pterigoidea lateral','Arriba y atrás','Hacia la oreja'],soru:'Desde la misma referencia ósea, ahora quiere llegar al nervio mandibular. ¿Hacia dónde orienta la punta de la aguja? [[K7 s. 2046–2047]]', metin:'Para el nervio mandibular, tras el mismo contacto óseo se retira parcialmente la aguja y se dirige ligeramente hacia arriba y atrás, en dirección a la oreja. [[K7 s. 2046–2047]]'}
  ],
  komsu: [
    {ad:'Vago', yol:['Bloqueo glosofaríngeo','Vago vecino','Parálisis de la cuerda vocal'],soru:'Si el bloqueo glosofaríngeo afecta también al vago, puede aparecer taquicardia. ¿De qué lado puede alterarse la movilidad de la cuerda vocal? [[K7 s. 2049]]', metin:'El bloqueo vagal puede causar parálisis de la cuerda vocal del mismo lado y taquicardia. [[K7 s. 2049]]'},
    {ad:'Accesorio', yol:['Bloqueo glosofaríngeo','Nervio accesorio','Parálisis del trapecio'],soru:'Si también se bloqueó el nervio accesorio, vecino del glosofaríngeo, ¿qué músculo pierde su función del mismo lado? [[K7 s. 2049]]', metin:'Si también se bloquea el nervio accesorio, se paraliza el músculo trapecio del mismo lado. [[K7 s. 2049]]'},
    {ad:'Hipogloso', yol:['Bloqueo glosofaríngeo','Nervio hipogloso','Parálisis de la lengua'],soru:'Si tras el procedimiento se detecta parálisis de la lengua del mismo lado, ¿qué nervio sospecha que se ha bloqueado de forma inadvertida? [[K7 s. 2049]]', metin:'El bloqueo involuntario del nervio hipogloso se manifiesta con parálisis de la lengua del mismo lado. [[K7 s. 2049]]'}
  ],
  ense: [
    {ad:'Occipital mayor',yol:['C2 y C3','Ramas primarias dorsales','Medial a la arteria'],soru:'Ha palpado el pulso de la arteria occipital en la línea nucal superior. ¿De qué lado del vaso busca el nervio diana? [[K7 s. 2049–2050]]', metin:'El nervio occipital mayor procede de las ramas primarias dorsales de C2 y C3 y pasa justo medial a la arteria occipital en la línea nucal superior. [[K7 s. 2049–2050]]'},
    {ad:'Occipital menor',yol:['C2 y C3','Ramas ventrales','Diana más lateral'],soru:'Tras localizar el nervio occipital mayor, ¿en qué dirección y cuánto avanza a lo largo de la prominencia nucal para llegar al nervio menor? [[K7 s. 2049–2050]]', metin:'El nervio occipital menor procede de las ramas ventrales de las mismas raíces y se bloquea 2–3 cm más lateral que el occipital mayor, a lo largo de la prominencia nucal. [[K7 s. 2049–2050]]'}
  ],
  yayilim: [
    {ad:'Torácico',yol:['Espacio paravertebral','Ramas dorsal y ventral','Pared torácica o abdominal'],soru:'En el nivel torácico superior, donde la escápula dificulta el abordaje intercostal, si elige el abordaje paravertebral, ¿qué ramas se bloquean? [[K7 s. 2053]]', metin:'A diferencia del bloqueo intercostal, el bloqueo paravertebral torácico produce anestesia en ambas ramas del nervio espinal. [[K7 s. 2053]]'},
    {ad:'Lumbar diagnóstico',yol:['Nivel lumbar sospechoso','2 mL en un nivel','Limitar la extensión'],soru:'Si el objetivo es saber si el dolor procede de un único nivel lumbar, ¿cómo afecta a su interpretación administrar más anestésico local? [[K7 s. 2054]]', metin:'Al investigar de qué nivel lumbar procede el dolor, un volumen mayor puede afectar también a los niveles vecinos y dificultar la interpretación. [[K7 s. 2054]]'},
    {ad:'Lumbar terapéutico',yol:['Bloqueo terapéutico','Mayor volumen','Bloqueo somático y simpático'],soru:'Cuando se busca un bloqueo somático y simpático completo de los nervios lumbares, ¿cómo varía el volumen elegido respecto al del bloqueo diagnóstico? [[K7 s. 2054]]', metin:'En el bloqueo lumbar terapéutico, o cuando se desea un bloqueo somático y simpático completo, se utilizan mayores volúmenes de anestésico local. [[K7 s. 2054]]'}
  ]
};
const ag01fSekil = (ad, baslik, metinler = AG01F_DALLAR[ad].map(dal => dal.soru + ' ' + dal.metin)) =>
  `<div class="viz ag01f-sekil"><div class="viz-head"><h3>${baslik}</h3></div><div data-viz="ag01f_${ad}">${metinler.map(m => '<p>'+m+'</p>').join('')}</div><div class="viz-cap" aria-live="polite"></div></div>`;
const AG01F_GASSER = [
  {ad:'Entrada', etiket:['Nivel del segundo molar superior','Lateral a la comisura bucal'], metin:'Identifique la comisura bucal y el nivel del segundo molar superior. [[K7 s. 2045]] El punto de entrada está a este nivel, a unos 3 cm lateral a la comisura bucal; el libro describe una aguja de 22 G y 8–10 cm de longitud. [[K7 s. 2045]]'},
  {ad:'Alineación', etiket:['Frontal: pupila','Lateral: punto medio del arco cigomático'], metin:'Mientras la aguja avanza hacia atrás y medialmente, su punta se orienta hacia arriba. [[K7 s. 2045]] Se espera que quede alineada con la pupila en el plano frontal y con el punto medio del arco cigomático en el plano lateral. [[K7 s. 2045]]'},
  {ad:'Paso entre referencias óseas', etiket:['Entre la rama y el maxilar','Agujero oval'], metin:'La aguja pasa entre la rama de la mandíbula y el maxilar sin entrar en la cavidad bucal. [[K7 s. 2045]] Este trayecto, lateral a la apófisis pterigoides, entra en la cavidad craneal por el agujero oval. [[K7 s. 2045–2046]]'},
  {ad:'Aspiración', etiket:['Aspiración de sangre y LCR','AL solo si es negativa'], metin:'Antes de inyectar se aspira en busca de sangre y de líquido cefalorraquídeo. [[K7 s. 2046]] El anestésico local solo se administra si la aspiración es negativa. [[K7 s. 2046]]'}
];
const AG01F_RESIM = {
  yuz: [
    'La escotadura supraorbitaria, en el borde superior de la órbita por encima de la pupila, es el lugar de bloqueo de esta rama. [[K7 s. 2046]]',
    'La rama infraorbitaria pasa por el agujero infraorbitario, a unos 1 cm por debajo de la órbita, y puede bloquearse allí. [[K7 s. 2046]]',
    'La rama terminal del nervio alveolar inferior sale por el agujero mentoniano, en la parte media de la mandíbula, justo debajo de la comisura bucal. [[K7 s. 2047]]'
  ],
  skapula: [
    'La escotadura supraescapular se encuentra en la unión de los tercios lateral y medio del borde superior de la escápula. [[K7 s. 2051]]',
    'El nervio cruza la escotadura del borde superior de la escápula y entra en la fosa supraescapular. [[K7 s. 2051]]'
  ],
  pozisyon: [
    'Para el abordaje lateral se pide al paciente que gire la cabeza hacia el lado contrario al del bloqueo. [[K7 s. 2052]]',
    'En este abordaje, el paciente puede estar sentado, como en la imagen, o en decúbito supino. [[K7 s. 2052]]'
  ]
};
const AG01F_NAV = [
  ['secim','Elección del bloqueo'],['trigeminal','Bloqueo trigeminal'],['komsu','Facial y glosofaríngeo'],['ense','Occipital'],['omuz','Supraescapular'],['servikal','Cervical'],['govde','Torácico y lumbar'],['p1','Part I'],['p2','Part II'],['ozet','Resumen']
];
SAYFALAR['dersler/agri/01f'] = {
  grup:'dersler', eyebrow:'Dolor · Capítulo 1 · Lección 01f', baslik:'Tratamiento intervencionista: bloqueos nerviosos de cabeza y cuello, y bloqueos paravertebrales',
  lede:'Según la distribución del dolor, ¿qué nervio elige como diana? Si tras el bloqueo aparece un hallazgo inesperado, ¿qué estructura vecina cree que puede haberse afectado?',
  html:`
<nav class="wrap ders-nav" aria-label="En esta lección">${AG01F_NAV.map(([id,ad])=>'<button type="button" data-scroll="ag01f-'+id+'">'+ad+'</button>').join('')}</nav>
<section class="wrap blk ders-sec" id="ag01f-secim"><h2>¿Por qué vía se conduce el dolor?</h2>
<p class="intro">La localización del dolor y su posible mecanismo orientan la elección de la diana, y la experiencia y la destreza del médico influyen en el tipo de bloqueo que se aplica. [[K7 s. 2042]]</p>
<table class="tbl"><thead><tr><th>Objetivo</th><th>Interpretación de la respuesta al bloqueo</th></tr></thead><tbody>${AG01F_DALLAR.amac.map(d=>`<tr><th scope="row">${d.ad}</th><td>${d.metin}</td></tr>`).join('')}</tbody></table>
${ag01fSekil('amac','¿Dónde se interrumpe la conducción en la fibra aferente?', AG01F_DALLAR.amac.map(d=>d.soru))}
<p>El anestésico local interrumpe la conducción aferente de los impulsos nociceptivos. [[K7 s. 2042]] El bloqueo de las ramas aferente y eferente de reflejos anormales, que incluyen fibras simpáticas e inervación del músculo esquelético, también puede contribuir a la analgesia. [[K7 s. 2042]] El alivio del dolor puede superar la duración esperada del efecto del fármaco en horas e incluso en varias semanas. [[K7 s. 2042]]</p>
<p>Según el libro, el bloqueo diagnóstico puede ayudar a identificar a los pacientes con respuesta placebo y los casos en que intervienen mecanismos psicógenos del dolor. [[K7 s. 2042]] Según la diana, puede elegirse infiltración local, inyección en nervio periférico, plexo somático, ganglio simpático o raíz nerviosa; también son posibles las vías epidural e intratecal. [[K7 s. 2042]]</p>
<h3>¿Qué desea visualizar al elegir la técnica de imagen?</h3>
<ul><li><b>Vasos, nervios y tejidos circundantes.</b> La ecografía ayuda a distinguir directamente estas estructuras y ofrece una alternativa a la fluoroscopia con radiocontraste. [[K7 s. 2042–2043]] Con la mejora de la calidad de imagen y de la facilidad de uso, su empleo en el tratamiento intervencionista del dolor se ha generalizado de forma notable en los últimos veinte años. [[K7 s. 2042–2043]] Las inyecciones en puntos gatillo, los bloqueos nerviosos y las inyecciones articulares pueden beneficiarse de esta guía. [[K7 s. 2043]] <a href="#/dersler/klinik/23a">Principios de la ecografía en el bloqueo periférico →</a></li>
<li><b>Hueso y extensión del contraste.</b> La fluoroscopia muestra las estructuras óseas y la distribución del contraste radiopaco. [[K7 s. 2043]] El uso de contraste puede reducir el riesgo de que el fármaco terapéutico se administre por vía intravascular. [[K7 s. 2043]] Para proteger al paciente y al equipo sanitario de la radiación ionizante se evita la dosis excesiva y se utiliza un blindaje protector adecuado. [[K7 s. 2043]]</li></ul></section>

<section class="wrap blk ders-sec" id="ag01f-trigeminal"><h2>Dolor trigeminal: ¿ganglio o rama?</h2>
<p class="intro">Las indicaciones principales son la neuralgia del trigémino y el dolor oncológico facial refractario al tratamiento; según la distribución del dolor, puede elegirse como diana el ganglio de Gasser, una de las ramas principales o una rama más pequeña. [[K7 s. 2043]]</p>
${ag01fSekil('dallar','Siga las tres ramas desde el ganglio trigémino')}
<p>Las raicillas del V par craneal, que emergen del tronco encefálico, confluyen en el cavum de Meckel y forman el ganglio sensitivo de Gasser, en semiluna y cubierto en su mayor parte por una vaina de duramadre. [[K7 s. 2043]] De él salen las ramas oftálmica, maxilar y mandibular, que abandonan el cráneo por vías distintas. [[K7 s. 2043]] <a href="#/dersler/anatomi/06b">Anatomía del ganglio y de las dos primeras ramas →</a></p>
<h3>Abordaje del ganglio de Gasser</h3>
<p>En el bloqueo del ganglio de Gasser la guía fluoroscópica es obligatoria. [[K7 s. 2045]] El punto de entrada, la alineación en dos planos distintos y el paso por la base del cráneo son controles sucesivos de una misma trayectoria de la aguja. [[K7 s. 2045–2046]]</p>
<ul>${AG01F_GASSER.map(a=>`<li><b>${a.ad}.</b> ${a.metin}</li>`).join('')}</ul>
${ag01fSekil('gasser','Alineación frontal y lateral en el bloqueo de Gasser',[])}

<h3>Referencias óseas de las ramas superficiales</h3>
${ag01fSekil('yuz','Localice los tres puntos de bloqueo en la cara',AG01F_RESIM.yuz)}
<ul><li><b>Región oftálmica.</b> El nervio supraorbitario se bloquea con anestésico local en la escotadura situada por encima de la pupila; para la rama supratroclear puede elegirse el ángulo medial del borde orbitario superior. [[K7 s. 2046]]</li>
<li><b>Rama infraorbitaria.</b> El punto de entrada está a unos 2 cm lateral al ala nasal; la aguja se dirige hacia arriba, hacia atrás y ligeramente en sentido lateral hasta alcanzar el agujero. [[K7 s. 2046]]</li>
<li><b>Rama mentoniana.</b> El anestésico local se administra cuando se obtiene parestesia a la altura del agujero mentoniano o cuando se nota que la aguja entra en el agujero. [[K7 s. 2047]]</li></ul>
<h3>Ramas profundas: inicio común, distinta diana</h3>
<p>Para el bloqueo maxilar y mandibular, el paciente abre ligeramente la boca; se hace avanzar una aguja de 22 G y 8–10 cm de longitud entre el arco cigomático y la escotadura de la mandíbula. [[K7 s. 2046]] En ambos, la lámina pterigoidea lateral es la referencia ósea; tras cambiar la dirección, la inyección se realiza al obtener parestesia. [[K7 s. 2046–2047]]</p>
<ul><li><b>Bloqueo maxilar.</b> El contacto óseo se obtiene a unos 4 cm de profundidad; al llegar a la fosa pterigopalatina, con frecuencia se bloquea también el ganglio esfenopalatino (pterigopalatino) junto con el nervio maxilar. [[K7 s. 2046]]</li>
<li><b>Opción transmucosa.</b> Se colocan varios aplicadores de algodón empapados en cocaína o lidocaína a lo largo de la pared medial de la cavidad nasal, en el receso esfenopalatino. [[K7 s. 2046]] El anestésico tópico puede actuar sobre el ganglio esfenopalatino y los nervios etmoidales anteriores; el bloqueo del ganglio puede ser útil en el dolor nasal crónico, la cefalea en racimos o la neuralgia de Sluder. [[K7 s. 2046]]</li>
<li><b>Ramas lingual y alveolar inferior.</b> Con la boca completamente abierta, se localiza la escotadura coronoidea con el dedo índice de la mano que no realiza el procedimiento. [[K7 s. 2047]] Desde el interior de la boca, una aguja de 22 G y 10 cm entra a la altura de la escotadura, aproximadamente 1 cm por encima de la superficie del último molar, medial al dedo y lateral al pliegue pterigomandibular. [[K7 s. 2047]] Tras avanzar 1,5–2 cm hacia atrás por la cara medial de la rama y contactar con el hueso, al administrar el anestésico local suelen bloquearse ambas ramas. [[K7 s. 2047]] <a href="#/dersler/anatomi/06c">Trayecto de las ramas mandibulares →</a></li></ul>
<h3>¿Qué complicación en cada bloqueo?</h3>
<ul><li><b>Ganglio de Gasser.</b> Pueden aparecer inyección intravascular o subaracnoidea involuntaria, síndrome de Horner y bloqueo motor de los músculos masticadores. [[K7 s. 2047]]</li>
<li><b>Nervio maxilar.</b> Es la diana con mayor probabilidad de hemorragia grave entre los bloqueos trigeminales. [[K7 s. 2047]]</li>
<li><b>Nervio mandibular.</b> El nervio facial puede bloquearse de forma inadvertida. [[K7 s. 2047]]</li></ul></section>

<section class="wrap blk ders-sec" id="ag01f-komsu"><h2>Estructuras vecinas en los bloqueos facial y glosofaríngeo</h2>
<p class="intro">En el bloqueo facial, avanzar demasiado en profundidad puede afectar al nervio glosofaríngeo y al vago; en el bloqueo glosofaríngeo, el hallazgo motor que aparece puede indicar qué nervio vecino se ha afectado. [[K7 s. 2048–2049]]</p>
${ag01fSekil('komsu','¿Qué hallazgo espera tras el bloqueo glosofaríngeo?')}
<h3>Nervio facial</h3>
<ul><li><b>Selección del paciente.</b> Se utiliza de forma ocasional para aliviar las contracciones espásticas de los músculos faciales, tratar el herpes zóster que afecta al nervio facial o facilitar algunas operaciones oculares. [[K7 s. 2047]]</li>
<li><b>Diana.</b> El nervio puede bloquearse a su salida por el agujero estilomastoideo. [[K7 s. 2047]] Su pequeño componente sensitivo transporta el gusto de los dos tercios anteriores de la lengua y la sensibilidad general de la membrana timpánica, el conducto auditivo externo, el paladar blando y una parte de la faringe. [[K7 s. 2047]] <a href="#/dersler/anatomi/06d">Anatomía del nervio facial →</a></li>
<li><b>Técnica.</b> La entrada se sitúa justo por delante de la apófisis mastoides, debajo del conducto auditivo externo, a la altura del punto medio de la rama de la mandíbula. [[K7 s. 2048]] El nervio está a unos 1–2 cm de profundidad; el anestésico local se administra justo por debajo de la región estilomastoidea. [[K7 s. 2048]]</li>
<li><b>Seguridad.</b> Si la aguja supera el nivel de la apófisis estiloides, también puede producirse bloqueo de los pares craneales IX y X; como la arteria carótida y la vena yugular interna están cerca, se requiere una aspiración cuidadosa. [[K7 s. 2048]]</li></ul>
<h3>Nervio glosofaríngeo</h3>
<ul><li><b>Selección del paciente.</b> Puede utilizarse en el dolor por cáncer de la base de la lengua, la epiglotis o la amígdala palatina; el bloqueo diagnóstico puede ayudar a distinguir la neuralgia glosofaríngea de la neuralgia del trigémino y del geniculado. [[K7 s. 2048]]</li>
<li><b>Diana y vecinos.</b> El nervio sale por el agujero yugular, medial a la apófisis estiloides, y avanza hacia delante y medialmente hasta llegar al tercio posterior de la lengua y a los músculos y la mucosa de la faringe. [[K7 s. 2048]] El vago y el nervio accesorio espinal salen por el mismo agujero y descienden junto con el glosofaríngeo cerca de la vena yugular interna. [[K7 s. 2048]] <a href="#/dersler/anatomi/06e">Pares craneales inferiores →</a></li>
<li><b>Dos abordajes.</b> Se entra justo por detrás del ángulo de la mandíbula con una aguja de 22 G y 5 cm de longitud; como el nervio está a unos 3–4 cm de profundidad, un neuroestimulador facilita la colocación. [[K7 s. 2048]] La entrada alternativa se sitúa sobre la apófisis estiloides, en el punto medio entre la apófisis mastoides y el ángulo de la mandíbula; el nervio está justo por delante de ella. [[K7 s. 2048]]</li>
<li><b>Seguridad.</b> Puede aparecer disfagia; compare en el esquema anterior los hallazgos de los bloqueos del vago, del accesorio y del hipogloso. [[K7 s. 2049]] Para evitar la inyección intravascular se requiere una aspiración cuidadosa. [[K7 s. 2049]]</li></ul></section>
<section class="wrap blk ders-sec" id="ag01f-ense"><h2>Dolor occipital: dos dianas distintas</h2>
<p class="intro">En la cefalea y la neuralgia occipitales, el bloqueo del nervio occipital puede utilizarse tanto para apoyar el diagnóstico como para aliviar el dolor. [[K7 s. 2049]]</p>
${ag01fSekil('ense','Dos nervios y la arteria occipital en la línea nucal')}
<p>El lugar de bloqueo del nervio occipital mayor está en la línea nucal superior, a unos 3 cm lateral a la protuberancia occipital. [[K7 s. 2050]] Si se localiza la arteria occipital, que con frecuencia se palpa, el nervio se busca justo medial a ella; para el nervio occipital menor se avanza más lateralmente a lo largo de la misma prominencia. [[K7 s. 2050]]</p>
<ul><li><b>Imagen y seguridad.</b> Puede utilizarse la ecografía para reconocer los nervios; rara vez puede producirse inyección intravascular. [[K7 s. 2050]]</li>
<li><b>Duración de la respuesta.</b> En los pacientes que obtienen un beneficio claro pero transitorio con el bloqueo, un neuroestimulador occipital implantado puede proporcionar alivio durante más tiempo. [[K7 s. 2050]]</li></ul></section>
<section class="wrap blk ders-sec" id="ag01f-omuz"><h2>Dolor de hombro: la escotadura supraescapular</h2>
<p class="intro">El bloqueo del nervio supraescapular, principal nervio sensitivo de la articulación del hombro, es útil en el dolor de hombro asociado a artritis, bursitis o dolor miofascial. [[K7 s. 2051]]</p>
${ag01fSekil('skapula','Localice la diana en el borde superior de la escápula',AG01F_RESIM.skapula)}
<p>El nervio, que sale del plexo braquial con contribución de C4–C6, atraviesa la escotadura del borde superior de la escápula; el bloqueo se realiza en este punto de paso. [[K7 s. 2051]] Para confirmar la posición de la aguja pueden utilizarse parestesia, ecografía o neuroestimulador. [[K7 s. 2051]] <a href="#/dersler/anatomi/04c">Ramas del plexo braquial →</a></p>
<ul><li><b>Riesgo pleural.</b> Avanzar la aguja más de lo necesario hacia la región anterior puede causar neumotórax. [[K7 s. 2052]]</li>
<li><b>Efecto motor.</b> Si los músculos supraespinoso e infraespinoso se paralizan, se altera la abducción del hombro. [[K7 s. 2052]]</li></ul></section>
<section class="wrap blk ders-sec" id="ag01f-servikal"><h2>Nivel y seguridad en el bloqueo paravertebral cervical</h2>
<p class="intro">En el desplazamiento de disco cervical, la estenosis foraminal cervical o el dolor oncológico originado en la columna cervical o en el hombro, el bloqueo paravertebral cervical puede ayudar al diagnóstico y al tratamiento. [[K7 s. 2052]]</p>
${ag01fSekil('pozisyon','Posición de la cabeza y el tronco para el abordaje lateral',AG01F_RESIM.pozisyon)}
<p>Los nervios espinales cervicales se alojan en el surco de la apófisis transversa correspondiente; a diferencia de las raíces torácicas y lumbares, salen por el agujero situado por encima del cuerpo vertebral cuyo nombre reciben. [[K7 s. 2052]] En el bloqueo de C2–C7 se utiliza con mayor frecuencia el abordaje lateral. [[K7 s. 2052]]</p>
<ol><li><b>Línea de referencia.</b> Se une la apófisis mastoides con el tubérculo de la apófisis transversa de C6 (tubérculo de Chassaignac). [[K7 s. 2052]] Las inyecciones se realizan a lo largo de una segunda línea paralela, 0,5 cm posterior a esta, con una aguja de 22 G y 5 cm de longitud. [[K7 s. 2052]]</li>
<li><b>Nivel.</b> Como la apófisis transversa de C2 suele ser difícil de palpar, para este nivel se elige un punto 1,5 cm por debajo de la apófisis mastoides. [[K7 s. 2052]] Entre las demás apófisis transversas suele haber 1,5 cm, y su profundidad es de unos 2,5–3 cm. [[K7 s. 2052]]</li>
<li><b>Especificidad diagnóstica.</b> Un volumen pequeño puede reducir la extensión a estructuras vecinas y aumentar la especificidad del bloqueo. [[K7 s. 2052]] En el bloqueo diagnóstico, la fluoroscopia es útil para determinar el nivel vertebral concreto; el procedimiento también puede realizarse con guía ecográfica. [[K7 s. 2052]]</li></ol>
<h3>Reconozca por los hallazgos la extensión no deseada</h3>
<ul><li><b>Intratecal o epidural.</b> La anestesia neuroaxial involuntaria a este nivel provoca con rapidez parálisis respiratoria e hipotensión. [[K7 s. 2053]]</li>
<li><b>Arteria vertebral.</b> Incluso una pequeña cantidad de anestésico local administrada en la arteria causa pérdida de conciencia y convulsiones. [[K7 s. 2053]]</li>
<li><b>Nervios vecinos.</b> Pueden aparecer síndrome de Horner, bloqueo del nervio laríngeo recurrente y bloqueo del nervio frénico. [[K7 s. 2053]]</li></ul>
<div class="note"><b>No debe utilizarse esteroide en partículas.</b> [[K7 s. 2053]] En esta región la anatomía de la arteria vertebral puede ser variable; se han descrito complicaciones embólicas cerebrovasculares y de la médula espinal tras la inyección de esteroide en partículas. [[K7 s. 2053]]</div></section>
<section class="wrap blk ders-sec" id="ag01f-govde"><h2>¿Cómo influye la extensión del bloqueo en las regiones torácica y lumbar?</h2>
<p class="intro">En el tórax, la afectación de las ramas dorsal y ventral determina el área de dolor que cubre el bloqueo; en la región lumbar, para la interpretación diagnóstica es importante que la extensión se limite a un nivel. [[K7 s. 2053–2054]]</p>
${ag01fSekil('yayilim','Elija la región y el objetivo para comparar la extensión')}
<h3>Región torácica</h3>
<p>Como la escápula dificulta el abordaje intercostal en los niveles torácicos superiores, estos dermatomas pueden bloquearse por vía paravertebral. [[K7 s. 2053]] Los dolores originados en la columna torácica, la caja torácica o la pared abdominal pueden responder a este bloqueo. [[K7 s. 2053–2054]]</p>
<ul><li><b>Indicaciones en el dolor.</b> La fractura vertebral por compresión, la fractura costal proximal y el herpes zóster agudo están entre los ejemplos. [[K7 s. 2053–2054]]</li>
<li><b>Uso quirúrgico.</b> También se utiliza con frecuencia en la cirugía de mama, para la anestesia intraoperatoria y el tratamiento del dolor postoperatorio. [[K7 s. 2054]] <a href="#/dersler/klinik/23g">Técnica de los bloqueos de la pared torácica →</a></li></ul>
<h3>Región lumbar</h3>
<p>El bloqueo paravertebral lumbar puede ser útil en la valoración del dolor causado por enfermedades que afectan a la columna lumbar o a los nervios espinales. [[K7 s. 2054]] Los nervios espinales lumbares abandonan los agujeros intervertebrales por debajo de los pedículos y de las apófisis transversas y entran en el compartimento del psoas. [[K7 s. 2054]] El compartimento está limitado por delante por la fascia del psoas, por detrás por la fascia del cuadrado lumbar y medialmente por los cuerpos vertebrales. [[K7 s. 2054]] <a href="#/dersler/anatomi/04d">Nervios torácicos y plexo lumbar →</a></p>
<ul><li><b>Técnica.</b> El abordaje es similar al del bloqueo paravertebral torácico; suele utilizarse una aguja de 22 G y 8 cm de longitud, y es útil confirmar el nivel con radiografía. [[K7 s. 2054]]</li>
<li><b>Volumen.</b> En el procedimiento diagnóstico se administran solo 2 mL de anestésico local por nivel; los volúmenes mayores pueden bloquear varios niveles. [[K7 s. 2054]] Para el tratamiento o para el bloqueo somático y simpático completo de los nervios lumbares se eligen volúmenes mayores. [[K7 s. 2054]]</li>
<li><b>Extensión neuroaxial.</b> La principal complicación es la anestesia intratecal o epidural involuntaria. [[K7 s. 2055]]</li>
<li><b>Contacto con el nervio.</b> Al colocar la aguja, el contacto con el nervio puede provocar parestesia; algunos médicos recomiendan una aguja de punta roma para reducir, en teoría, el riesgo de inyección intraneural. [[K7 s. 2055]]</li>
<li><b>Inyección intravascular.</b> La angiografía de sustracción digital con contraste radiopaco puede reducir el riesgo de administrar por vía intravascular el anestésico local o el esteroide. [[K7 s. 2055]]</li></ul></section>
<section class="wrap blk ders-sec" id="ag01f-p1"><h2>Part I · Verdadero–falso múltiple</h2><p>Valore cada afirmación por separado.</p>
<div class="viz"><div data-viz="mtf" data-q="ag01f-1"></div></div>
<div class="viz"><div data-viz="mtf" data-q="ag01f-2"></div></div>
<div class="viz"><div data-viz="mtf" data-q="ag01f-3"></div></div></section>
<section class="wrap blk ders-sec" id="ag01f-p2"><h2>Part II · SOE 3–4</h2>
<div class="card soe-soru"><b>Pregunta inicial</b><p>Un paciente con neuralgia occipital describe un alivio claro pero transitorio con un bloqueo nervioso. [[K7 s. 2049–2050]] Explique qué dos nervios valoraría, cómo distinguiría las dianas y qué opción a largo plazo podría comentar con el paciente.</p></div>
<h3>Esquema de respuesta</h3><ol><li>El bloqueo occipital puede ser diagnóstico y terapéutico; el nervio mayor procede de las ramas primarias dorsales de C2–C3 y el menor, de las ramas ventrales de las mismas raíces. [[K7 s. 2049]]</li>
<li>Busco el nervio mayor en la línea nucal superior, a unos 3 cm lateral a la protuberancia occipital y justo medial a la arteria occipital. [[K7 s. 2050]] El nervio menor está 2–3 cm más lateral a lo largo de la misma prominencia. [[K7 s. 2050]]</li>
<li>La ecografía puede ayudar a distinguir los nervios; rara vez puede producirse inyección intravascular. [[K7 s. 2050]]</li>
<li>Ante una respuesta buena pero transitoria, la implantación de un neuroestimulador occipital puede proporcionar una analgesia más duradera. [[K7 s. 2050]]</li></ol>
<div class="note"><b>Dibuje / Explique.</b> Marque la protuberancia occipital en la línea nucal superior; sitúe los dos nervios y la arteria palpable de medial a lateral. [[K7 s. 2050]]</div>
<p><b>Preguntas adicionales.</b> Tras un bloqueo, ¿cuánto puede superar la analgesia la duración esperada del efecto del anestésico local? [[K7 s. 2042]] En el bloqueo supraescapular elegido para el dolor de hombro, si la aguja avanza demasiado hacia delante, ¿qué complicación puede aparecer? [[K7 s. 2051–2052]]</p></section>
<section class="wrap blk ders-sec" id="ag01f-ozet"><h2>Resumen</h2><ul class="ozet">
<li>La reducción del dolor tras un bloqueo diagnóstico sugiere que una serie de bloqueos terapéuticos puede ser beneficiosa. [[K7 s. 2042]]</li>
<li>La distribución del dolor trigeminal determina la elección del ganglio, de una rama principal o de una rama terminal. [[K7 s. 2043]] En el bloqueo del ganglio de Gasser la fluoroscopia es obligatoria. [[K7 s. 2045]]</li>
<li>En el bloqueo paravertebral cervical la anatomía de la arteria vertebral puede ser variable y no debe utilizarse esteroide en partículas. [[K7 s. 2053]]</li>
<li>El bloqueo torácico afecta a ambas ramas primarias; en el bloqueo lumbar diagnóstico se administran solo 2 mL por nivel para limitar la extensión a los niveles vecinos. [[K7 s. 2053–2054]]</li></ul>
<div data-viz="tamam" data-modul="agri" data-bolum="01f"></div>
<nav class="ders-gec" aria-label="Entre lecciones"><a href="#/dersler/agri/01e">← Tratamiento farmacológico del dolor crónico</a><a href="#/dersler/agri/01g">Siguiente: Bloqueos de la rama medial, transsacro, pudendo y simpáticos →</a></nav></section>`
};
