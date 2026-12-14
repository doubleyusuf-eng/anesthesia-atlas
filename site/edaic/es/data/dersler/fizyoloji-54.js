/* Fizyoloji Bölüm 54 · İskelet kası (K1 İngilizce baskı s. 239–245).
   Ders metni, sorular ve bileşen açıklamaları bu atlas için yazılmıştır; kitaptan metin, tablo ya da şekil kopyalanmaz.
   Her olgusal bilgi K1 sayfa işaretiyle İngilizce özgün sayfaya bağlıdır. */
VERI.sorular = VERI.sorular || {};
VERI.sorular['fiz54-1'] = {
  no: 1, kok: 'En relación con la estructura del músculo esquelético y el sarcómero:', kagit: 'Paper A · fisiología, capítulo 54', kaynak: '[[K1 s. 239–241]]',
  onermeler: [
    { t: 'Los núcleos de las células del músculo esquelético se sitúan en el centro de la célula, como en el músculo cardíaco y el liso.', d: false, n: 'Falso. Los miocitos son multinucleados y sus núcleos son periféricos (bajo el sarcolema); esa es la diferencia con el músculo cardíaco y el liso. [[K1 s. 239]]' },
    { t: 'Un haz de unos 100 miocitos rodeado de perimisio se denomina fascículo.', d: true, n: 'Verdadero. El endomisio rodea al miocito individual, el perimisio al fascículo y el epimisio al músculo entero. [[K1 s. 239]]' },
    { t: 'Durante la contracción, la anchura de la banda A disminuye.', d: false, n: 'Falso. Los filamentos gruesos no se acortan, por lo que la banda A no cambia; los discos Z se acercan y la banda I se estrecha. [[K1 s. 243]]' },
    { t: 'La banda H es la parte de la banda A que solo contiene miosina.', d: true, n: 'Verdadero. La banda A es toda la longitud del filamento grueso; su parte central, que no se solapa con el filamento fino, es la banda H. [[K1 s. 240]]' },
    { t: 'La troponina C es la subunidad que une el complejo de troponina a la tropomiosina.', d: false, n: 'Falso. La troponina T une el complejo a la tropomiosina; la troponina C porta el sitio de unión del Ca²⁺. [[K1 s. 241]]' },
  ],
};
VERI.sorular['fiz54-2'] = {
  no: 2, kok: 'En relación con el acoplamiento excitación-contracción y la hipertermia maligna:', kagit: 'Paper A · fisiología, capítulo 54', kaynak: '[[K1 s. 241–242]]',
  onermeler: [
    { t: 'La liberación de Ca²⁺ desde el RS aumenta la concentración intracelular de Ca²⁺ unas 2000 veces.', d: true, n: 'Verdadero. [[K1 s. 242]]' },
    { t: 'El trastorno genético que causa la hipertermia maligna es una mutación del RyR.', d: true, n: 'Verdadero. El RyR anómalo, al ser activado, permite una liberación descontrolada de Ca²⁺ desde el RS. [[K1 s. 242]]' },
    { t: 'En el músculo esquelético, el Ca²⁺ que inicia la contracción entra desde el medio extracelular sobre todo por el canal DHPR.', d: false, n: 'Falso. El DHPR detecta la despolarización pero deja pasar muy poco Ca²⁺; el Ca²⁺ se libera desde el RS cuando se abre el RyR, unido físicamente al DHPR. [[K1 s. 242]]' },
    { t: 'Los desencadenantes de la hipertermia maligna universalmente aceptados son los anestésicos volátiles halogenados y la succinilcolina.', d: true, n: 'Verdadero. Según el libro, solo estos son los desencadenantes aceptados. [[K1 s. 242]]' },
    { t: 'En la hipertermia maligna disminuye la actividad de la Ca²⁺-ATPasa del RS, lo que reduce el consumo de ATP.', d: false, n: 'Falso. La recaptación de Ca²⁺ por el RS aumenta y eleva aún más el consumo de ATP; el resultado es hipermetabolismo y acidosis metabólica. [[K1 s. 242]]' },
  ],
};
VERI.sorular['fiz54-3'] = {
  no: 3, kok: 'En relación con el ciclo de puentes cruzados, la fuerza de contracción y las enfermedades musculares:', kagit: 'Paper A · fisiología, capítulo 54', kaynak: '[[K1 s. 242–245]]',
  onermeler: [
    { t: 'En el cuádriceps femoral, una unidad motora contiene más de 1000 miocitos.', d: true, n: 'Verdadero. En los músculos extraoculares, que requieren un control fino, esa cifra desciende hasta 10. [[K1 s. 244]]' },
    { t: 'Cuando el ATP se une a la cabeza de miosina, aumenta la afinidad de la cabeza por la actina y se forma el puente cruzado.', d: false, n: 'Falso. El complejo miosina-ATP tiene baja afinidad por la actina; la unión del ATP rompe el puente cruzado. El puente lo forma la cabeza cargada de energía por la hidrólisis del ATP. [[K1 s. 242–243]]' },
    { t: 'En el músculo esquelético, el período refractario es más corto que la relajación de la tensión y que la recaptación de Ca²⁺ por el RS.', d: true, n: 'Verdadero. Por eso los potenciales de acción frecuentes acumulan Ca²⁺ en el citoplasma y se produce el tétanos. [[K1 s. 244]]' },
    { t: 'La distrofia muscular de Duchenne tiene herencia autosómica dominante y suele comenzar en la adolescencia.', d: false, n: 'Falso. La DMD es recesiva ligada al X y comienza a los 3–5 años con debilidad proximal. La forma más leve, de inicio en la adolescencia, es la distrofia de Becker. [[K1 s. 244–245]]' },
    { t: 'En la debilidad adquirida en cuidados intensivos, los pares craneales se afectan relativamente poco.', d: true, n: 'Verdadero. Es una debilidad simétrica y flácida que afecta a todos los grupos musculares; los pacientes pierden de media un 2–4% de masa muscular al día. [[K1 s. 245]]' },
  ],
};

const D54_NAV = [
  ['d54-islev', 'Funciones'], ['d54-yapi', 'Estructura del músculo'], ['d54-sarkomer', 'Sarcómero'], ['d54-filaman', 'Filamentos'],
  ['d54-ukm', 'Excitación-contracción'], ['d54-mh', 'Hipertermia maligna'], ['d54-kopru', 'Puente cruzado'], ['d54-motor', 'Unidad motora'],
  ['d54-kuvvet', 'Fuerza de contracción'], ['d54-hastalik', 'Enfermedades musculares'], ['d54-atrofi', 'Atrofia y UCI'],
  ['d54-p1', 'Part I'], ['d54-p2', 'Part II'], ['d54-ozet', 'Resumen'],
];

SAYFALAR['dersler/fizyoloji/54'] = {
  grup: 'dersler', eyebrow: 'Fisiología · Parte 4 · Neurofisiología · Capítulo 54', baslik: 'Músculo esquelético',
  lede: 'El potencial de acción del sarcolema provoca la liberación de Ca²⁺ desde el RS, y el Ca²⁺ desencadena el ciclo de puentes cruzados entre actina y miosina, que consume ATP; esta cadena es la base de muchos problemas de la anestesia, desde la hipertermia maligna hasta las enfermedades musculares. [[K1 s. 241–244]]',
  html: `
<nav class="wrap ders-nav" aria-label="En este capítulo">${D54_NAV.map(([id, ad], i) => `<button type="button" data-scroll="${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="d54-islev">
  <h2>¿Para qué sirve el músculo esquelético?</h2>
  <p class="intro">El músculo esquelético no solo produce movimiento: también mantiene la postura, sostiene los órganos internos, controla los esfínteres, genera calor y favorece el retorno venoso. [[K1 s. 239]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Seis funciones sobre el cuerpo</h3></div>
    <div data-viz="f54_islev"></div>
    <p class="viz-cap" aria-live="polite"><b>Movimiento (locomoción).</b> Al contraerse el músculo, la distancia entre el origen y la inserción se acorta y la articulación se mueve. Seleccione otra función. [[K1 s. 239]]</p>
    <p class="viz-foot">Silueta humana esquemática.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>La postura y el estabilidad articular se mantienen mediante la contracción continua (tónica) de grupos musculares sinergistas y antagonistas. Los músculos de la pared abdominal y del suelo pélvico sostienen y protegen los órganos situados bajo ellos. El control voluntario de la deglución, la defecación y la micción depende de los esfínteres de músculo esquelético. [[K1 s. 239]]</p>
    <p>El calor se produce al modificarse el metabolismo basal del músculo y mediante los escalofríos (contracción y relajación repetidas del músculo). Al contraerse, los músculos de las piernas generan diferencias locales de presión que impulsan la sangre venosa hacia el corazón. [[K1 s. 239]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d54-yapi">
  <h2>Del músculo al miofilamento: estructura macroscópica y microscópica</h2>
  <p class="intro">Un músculo consta de numerosas fibras musculares (miocitos) agrupadas por vainas de tejido conectivo; dentro de cada fibra hay miofibrillas paralelas y, en ellas, miofilamentos de actina y miosina. [[K1 s. 239]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Cinco niveles de aumento</h3></div>
    <div data-viz="f54_yapi"></div>
    <p class="viz-cap" aria-live="polite"><b>Músculo.</b> Un grueso epimisio rodea todo el músculo; en los dos extremos, las capas de tejido conectivo se unen y forman el tendón o la aponeurosis, que suele fijar el músculo al hueso. Acerque la imagen. [[K1 s. 239]]</p>
    <p class="viz-foot">Esquemático; las escalas no son proporcionales a la realidad.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>Los vasos sanguíneos irrigan el músculo y los nervios lo inervan. El tejido conectivo tiene tres capas: el fino <b>endomisio</b>, que rodea cada miocito; el <b>perimisio</b>, que rodea haces de unos 100 miocitos (fascículos); y el grueso <b>epimisio</b>, que rodea todo el músculo. [[K1 s. 239]]</p>
    <p>El miocito tiene tres características inusuales: una fibra puede recorrer toda la longitud del músculo y alcanzar 50 μm de diámetro; la célula es multinucleada y, a diferencia del músculo cardíaco y del liso, los núcleos son periféricos; y la repetición de sarcómeros da a la célula su aspecto estriado (presente también en el músculo cardíaco, pero no en el liso). [[K1 s. 239]]</p>
    <p>Además del aparato de Golgi, las mitocondrias y los ribosomas, el miocito posee estructuras especializadas: el <b>retículo sarcoplásmico</b> (RS, un retículo endoplásmico modificado), que almacena Ca²⁺ y lo libera y recapta con rapidez; los <b>túbulos T</b>, invaginaciones del sarcolema que llevan el potencial de acción hacia el interior de la célula; las <b>miofibrillas</b>, que, al anclarse por sus extremos al sarcolema, acortan toda la célula cuando se contraen; y los depósitos de <b>glucógeno</b>, que aportan glucosa a la contracción. [[K1 s. 239]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d54-sarkomer">
  <h2>El sarcómero y sus bandas</h2>
  <p class="intro">El sarcómero es la unidad funcional de la fibra del músculo esquelético: la repetición regular de filamentos gruesos (miosina) y finos (actina) entrelazados forma las bandas claras y oscuras, es decir, la estriación. [[K1 s. 240]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Acorte el sarcómero: ¿qué banda cambia?</h3></div>
    <div data-viz="f54_sarkomer"></div>
    <p class="viz-cap" aria-live="polite"><b>Longitud en reposo.</b> El sarcómero se extiende entre dos discos Z: una banda A en el centro y medias bandas I a los lados. Acórtelo con el control deslizante. [[K1 s. 240]]</p>
    <p class="viz-foot">Esquemático; las longitudes de los filamentos y del sarcómero son representativas.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>El <b>disco Z</b> está en los dos extremos del sarcómero y divide la banda I en dos; los filamentos finos se unen por un extremo al disco Z, y los filamentos gruesos ocupan el centro. La <b>banda I</b> (isótropa, clara) es la parte del filamento fino que no se solapa con el grueso. La <b>banda A</b> (anisótropa, oscura) es toda la longitud del filamento grueso, incluidas las zonas de solapamiento; la <b>banda H</b> (Heller) es la parte de la banda A que solo contiene miosina. Cada sarcómero de mamífero tiene una banda A y dos medias bandas I. [[K1 s. 240]]</p>
    <p>En la contracción, los filamentos finos se deslizan; los filamentos en sí no se acortan: los discos Z se acercan y el sarcómero se acorta, la banda I se estrecha a medida que aumenta el solapamiento y la banda A no cambia. [[K1 s. 243]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d54-filaman">
  <h2>Filamentos gruesos y finos</h2>
  <p class="intro">El filamento grueso porta las cabezas de miosina que forman el puente cruzado; en el filamento fino, la tropomiosina cubre los sitios de unión a la miosina de la actina, y la troponina retira esa cubierta cuando llega el Ca²⁺. [[K1 s. 240–241]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Añada Ca²⁺: el sitio de unión se abre</h3></div>
    <div data-viz="f54_filaman"></div>
    <p class="viz-cap" aria-live="polite"><b>Sin Ca²⁺.</b> La tropomiosina tapa los sitios de unión a la miosina de la actina; no puede formarse el puente cruzado. Añada Ca²⁺ o toque una proteína. [[K1 s. 241]]</p>
    <p class="viz-foot">Esquemático; como en el libro, se muestra solo una de las dos cadenas de actina.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p><b>Filamento grueso:</b> la miosina es una proteína grande con dos cabezas globulares y una cola larga. Las cabezas tienen sitios de unión separados para la actina y el ATP. Cada filamento grueso está rodeado por seis filamentos finos, en una disposición aproximadamente hexagonal. [[K1 s. 240–241]]</p>
    <p><b>El filamento fino</b> consta de tres proteínas. La <b>actina</b> es una proteína globular; sus cadenas forman una doble hélice y, en un filamento fino, hay 300–400 moléculas de actina con sitios de unión a la miosina espaciados regularmente. La <b>tropomiosina</b> es una cadena fibrosa que recorre el surco entre las dos cadenas de actina. El complejo de <b>troponina</b> se sitúa a intervalos regulares a lo largo de la tropomiosina y consta de tres subunidades: la troponina <b>T</b> une el complejo a la tropomiosina; el papel de la troponina <b>I</b> no está claro según el libro, y podría inhibir la ATPasa de la miosina; la troponina <b>C</b> porta el sitio de unión del Ca²⁺ y, al unirse el Ca²⁺, la tropomiosina rueda hacia el fondo del surco de la actina. [[K1 s. 241]]</p>
  </div>
  <div class="note plain" style="margin-top:12px"><b>Nota del Atlas.</b> La función de la troponina I hoy se conoce bien: en reposo se une a la actina y mantiene la tropomiosina en posición de bloqueo, lo que impide la interacción entre actina y miosina. Cuando el Ca²⁺ se une a la troponina C, la troponina I se separa de la actina.</div>
</section>

<section class="wrap blk ders-sec" id="d54-ukm">
  <h2>Acoplamiento excitación-contracción</h2>
  <p class="intro">El acoplamiento excitación-contracción es el conjunto de procesos que vincula la despolarización de la membrana de la célula muscular con el inicio de la contracción; en el músculo esquelético, el mediador es la conexión física entre dos canales. [[K1 s. 241–242]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Del potencial de acción al puente cruzado, y luego la relajación</h3></div>
    <div data-viz="f54_ukm"></div>
    <p class="viz-cap" aria-live="polite"><b>1 · Reposo.</b> El potencial de membrana en reposo del sarcolema es de unos −90 mV; el Ca²⁺ está en alta concentración en el RS y en baja concentración en el sarcoplasma. Reproduzca la animación o avance paso a paso. [[K1 s. 241–242]]</p>
    <p class="viz-foot">Tríada esquemática (túbulo T y RS); el aumento de 2000 veces procede del libro, y las barras de concentración son representativas.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>El sarcolema es excitable, como una neurona (capítulos 51–52): la actividad sináptica en la placa motora terminal despolariza el sarcolema y desencadena un potencial de acción que se propaga por la membrana superficial. [[K1 s. 241–242]]</p>
    <p>El túbulo T lleva el potencial hasta el RS. El <b>receptor de dihidropiridina</b> (DHPR) es un subtipo modificado del canal de Ca²⁺ de tipo L dependiente de voltaje: cambia de forma con la despolarización, pero deja pasar muy poco Ca²⁺. El DHPR está en contacto alostérico (físico) con la parte citoplasmática del <b>receptor de rianodina</b> (RyR), incrustado en la membrana del RS; cuando el DHPR cambia de forma, el RyR se abre y el Ca²⁺ fluye del RS al sarcoplasma. [[K1 s. 242]]</p>
    <p>La entrada de Ca²⁺ por el DHPR es escasa y demasiado lenta para desencadenar la contracción; su función es incierta, y podría regular la expresión génica en la fibra muscular («acoplamiento excitación-transcripción»). En el músculo cardíaco el mecanismo es distinto: el Ca²⁺ entra en la célula durante la fase de meseta y desencadena la liberación de Ca²⁺ del RS inducida por Ca²⁺ (capítulo 57). [[K1 s. 242]]</p>
    <p>Para la relajación, el Ca²⁺ es recaptado hacia el RS por la Ca²⁺-ATPasa del RS/RE (<b>SERCA</b>). El Ca²⁺ se separa de la troponina C, la troponina T y la tropomiosina vuelven a la posición de reposo, los sitios de unión se cubren de nuevo; el músculo se relaja y el sarcómero recupera su longitud original. [[K1 s. 243]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d54-mh">
  <h2>Importancia clínica: hipertermia maligna</h2>
  <p class="intro">La hipertermia maligna (HM) es una enfermedad hereditaria del músculo esquelético, potencialmente mortal, que puede combinar hipermetabolismo (y la hipertermia resultante), rigidez muscular y rabdomiólisis. [[K1 s. 242]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Del desencadenante a la acidosis: ¿en qué punto interrumpe el dantroleno la secuencia?</h3></div>
    <div data-viz="f54_mh"></div>
    <p class="viz-cap" aria-live="polite"><b>Paciente susceptible, sin desencadenante.</b> La mutación del RyR es silenciosa; la liberación de Ca²⁺ está bajo control normal. Administre el desencadenante. [[K1 s. 242]]</p>
    <p class="viz-foot">Flujo esquemático; las cifras de mortalidad proceden del libro.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>Para los anestesistas, lo importante es que los únicos desencadenantes universalmente aceptados son los anestésicos volátiles halogenados y la succinilcolina. El trastorno genético es una mutación del RyR: el RyR anómalo, al ser activado, libera Ca²⁺ del RS de forma descontrolada. [[K1 s. 242]]</p>
    <p>El resultado es una contracción tetánica que consume ATP y produce calor; la tetania prolongada puede causar rabdomiólisis. Mientras tanto, el RS recapta con mayor rapidez el Ca²⁺ citosólico mediante su Ca²⁺-ATPasa y eleva aún más el consumo de ATP. El hipermetabolismo aumenta el consumo total de O₂ y la producción de CO₂, y se instaura una acidosis metabólica. [[K1 s. 242]]</p>
    <p>Aparte del tratamiento de soporte, el único tratamiento específico es el <b>dantroleno</b>; se cree que se une al RyR y detiene la liberación al bloquear su permeabilidad al Ca²⁺. La mortalidad sin tratamiento es de aproximadamente el 80%; con el dantroleno y una mayor concienciación ha descendido al 2–3%. [[K1 s. 242]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d54-kopru">
  <h2>Cómo se contrae el músculo: el ciclo de puentes cruzados</h2>
  <p class="intro">Cuando se abre el sitio de unión de la actina, las cabezas de miosina se adhieren a ella mediante un ciclo de cuatro pasos, la arrastran hacia el centro del sarcómero y la sueltan; en cada vuelta se consume un ATP (teoría del filamento deslizante). [[K1 s. 242–243]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Cuatro pasos y las tres funciones del ATP</h3></div>
    <div data-viz="f54_kopru"></div>
    <p class="viz-cap" aria-live="polite"><b>1 · ATP unido.</b> El ATP está unido a la cabeza de miosina; en este estado su afinidad por la actina es baja. El ATP se hidroliza y la energía del enlace liberada se transfiere a la cabeza. Reproduzca la animación. [[K1 s. 242–243]]</p>
    <p class="viz-foot">Esquema de una sola cabeza de miosina y un filamento de actina; las duraciones de los pasos son representativas.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>La cabeza cargada de energía (con ADP y Pi) se une a la actina vecina y se forma el puente cruzado. La cabeza se flexiona sobre la actina y, por su acción sobre la cola, el <b>golpe de potencia</b> desliza la actina hacia el centro del sarcómero; durante este proceso se liberan ADP y Pi. Cuando se une un nuevo ATP, la afinidad del complejo miosina-ATP por la actina disminuye y la cabeza se separa; el ATP se hidroliza de nuevo y el ciclo se repite. El ciclo continúa hasta que baja el Ca²⁺ intracelular. [[K1 s. 242–243]]</p>
    <p>Las tres funciones críticas del ATP son <b>energizar</b> la cabeza para el golpe de potencia, <b>romper</b> el puente tras el golpe de potencia y permitir la <b>relajación</b> al recaptar el Ca²⁺ hacia el RS mediante la SERCA. Tras la muerte, el ATP se agota rápidamente; la SERCA no puede funcionar, el Ca²⁺ permanece unido a la troponina C, los puentes no pueden romperse y el tono muscular aumenta: <b>rigor mortis</b>. [[K1 s. 244]]</p>
  </div>
  <div class="note plain" style="margin-top:12px"><b>Nota del Atlas.</b> La causa principal del rigor mortis es que no queda ATP para romper el puente: las cabezas de miosina quedan bloqueadas en el estado unido a la actina (rigor). Que el Ca²⁺ no pueda recaptarse mantiene la formación de puentes, pero por sí solo no explica la rigidez.</div>
</section>

<section class="wrap blk ders-sec" id="d54-motor">
  <h2>La unidad motora</h2>
  <p class="intro">La unidad motora está formada por una sola motoneurona α, su axón y todas las células musculares que inerva; un único potencial de acción en la neurona contrae todos los miocitos de la unidad. [[K1 s. 244]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Gran fuerza o control fino</h3></div>
    <div data-viz="f54_motor"></div>
    <p class="viz-cap" aria-live="polite"><b>Cuádriceps femoral.</b> Músculo grande y potente, que realiza movimientos gruesos: una unidad motora contiene más de 1000 miocitos. Pase al músculo extraocular o estimule la neurona. [[K1 s. 244]]</p>
    <p class="viz-foot">Esquemático; el número de fibras dibujadas representa las cifras reales, no las muestra una a una.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>Una unidad motora inerva un solo tipo de miocito (p. ej., solo fibras de tipo I; capítulo 42). La contracción de un músculo suele estar regulada por muchas unidades motoras a la vez, y su fuerza se ajusta según el número de unidades activadas. El número de fibras por unidad varía mucho de un músculo a otro: los músculos que requieren un control fino (los extraoculares) tienen proporcionalmente más unidades motoras y de menor tamaño, que pueden tener tan solo 10 miocitos. [[K1 s. 244]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d54-kuvvet">
  <h2>¿Qué determina la fuerza de contracción?</h2>
  <p class="intro">La tensión muscular depende de tres factores principales: el reclutamiento de unidades motoras, la frecuencia de los potenciales de acción y la longitud muscular inicial. [[K1 s. 244]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Cambie los tres factores y observe la tensión</h3></div>
    <div data-viz="f54_kuvvet"></div>
    <p class="viz-cap" aria-live="polite"><b>Reclutamiento.</b> A medida que aumenta la tensión requerida, entran en acción primero las unidades motoras más pequeñas y después otras cada vez mayores. Aumente el valor con el control deslizante o elija otro factor. [[K1 s. 244]]</p>
    <p class="viz-foot">Curvas esquemáticas; los valores de tensión son representativos. Para la curva longitud-tensión, véanse el capítulo 30 y la figura 30.2.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p><b>Reclutamiento:</b> la fuerza de todo el músculo depende del número de miocitos que se contraen. <b>Frecuencia:</b> en el nervio y el músculo esquelético, el período refractario es más corto que la relajación de la tensión y que la recaptación de Ca²⁺ por el RS; los potenciales de acción de alta frecuencia acumulan progresivamente Ca²⁺ en el citoplasma y producen una tensión creciente y sostenida, es decir, el <b>tétanos</b>. [[K1 s. 244]]</p>
    <p><b>Longitud inicial:</b> la tensión de una sola fibra se relaciona con el número de puentes cruzados formados (capítulo 30). A la longitud óptima del sarcómero, el solapamiento de las cabezas de miosina con la actina es máximo. Un estiramiento excesivo puede eliminar por completo el solapamiento, y no se pueden formar puentes; con un acortamiento excesivo, los filamentos chocan, la fricción aumenta y el sarcómero se deforma, y la contracción no puede continuar. En el músculo, los sarcómeros están normalmente cerca de la longitud óptima; por ello, la contribución de la longitud inicial a la tensión suele ser pequeña. [[K1 s. 244]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d54-hastalik">
  <h2>Importancia clínica: enfermedades del músculo esquelético</h2>
  <p class="intro">«Enfermedad del músculo esquelético» es un término amplio que abarca distrofias, miotonías, miopatías y trastornos metabólicos; las cuatro más frecuentes afectan al miocito en dos puntos distintos: la conexión de la distrofina o los canales iónicos del sarcolema. [[K1 s. 244–245]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Cuatro enfermedades y el lugar del defecto</h3></div>
    <div data-viz="f54_hastalik"></div>
    <p class="viz-cap" aria-live="polite"><b>Distrofia muscular de Duchenne.</b> Falta la distrofina: se rompe el eslabón que une la actina al sarcolema mediante la proteína de soporte. Seleccione una enfermedad. [[K1 s. 244]]</p>
    <p class="viz-foot">Corte esquemático de un miocito.</p>
  </div>
  <div class="tbl-wrap" style="margin-top:16px"><table class="tbl">
    <thead><tr><th>Enfermedad</th><th>Herencia y defecto</th><th>Clínica</th></tr></thead>
    <tbody>
      <tr><td><b>Duchenne (DMD)</b></td><td>Recesiva ligada al X; déficit de distrofina. Los sarcómeros se anclan mal a la membrana y el tejido fibroso los sustituye. [[K1 s. 244]]</td><td>Debilidad proximal a los 3–5 años; pseudohipertrofia; la muerte suele producirse al final de la adolescencia por insuficiencia respiratoria o cardíaca. [[K1 s. 244]]</td></tr>
      <tr><td><b>Becker (BMD)</b></td><td>Recesiva ligada al X; distrofina reducida y de estructura anómala. [[K1 s. 244]]</td><td>Más leve que la DMD; comienza en la adolescencia, y la muerte se produce en la década de los 30 o en la de los 40. [[K1 s. 244–245]]</td></tr>
      <tr><td><b>Distrofia miotónica</b></td><td>Enfermedad autosómica dominante por repetición de trinucleótidos, que puede mostrar anticipación. Una mutación de DMPK (DM1) o de CNBP (DM2) provoca una expresión anómala de canales de Na⁺ o de Cl⁻ en el sarcolema; el miocito es hiperexcitable, con potenciales de acción repetitivos y contracción sostenida. [[K1 s. 245]]</td><td>Miotonía (contracción prolongada o repetida tras la relajación voluntaria o la percusión), atrofia muscular, resistencia a la insulina, miocardiopatía, trastornos de la conducción cardíaca. [[K1 s. 245]]</td></tr>
      <tr><td><b>Miotonía congénita</b></td><td>Autosómica dominante; el canal de cloruro ClC-1 del sarcolema es anómalo y el miocito es hiperexcitable. [[K1 s. 245]]</td><td>Miotonía; no hay debilidad generalizada, pero puede causar disfagia por disfunción palatofaríngea. [[K1 s. 245]]</td></tr>
    </tbody>
  </table></div>
  <div class="note plain" style="margin-top:12px"><b>Nota del Atlas.</b> Solo la DM1 es una repetición de trinucleótidos (CTG); la repetición de CNBP de la DM2 es de tetranucleótidos (CCTG), y en ambas la causa principal de la miotonía es la disminución de los canales de cloruro ClC-1. También existe una forma autosómica recesiva (de Becker) de la miotonía congénita.</div>
</section>

<section class="wrap blk ders-sec" id="d54-atrofi">
  <h2>Importancia clínica: atrofia muscular y debilidad adquirida en cuidados intensivos</h2>
  <p class="intro">La atrofia muscular es la disminución de la masa muscular; en cuidados intensivos, esta pérdida alcanza en pocos días un nivel que dificulta el destete ventilatorio. [[K1 s. 245]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Días en cuidados intensivos y masa muscular restante</h3></div>
    <div data-viz="f54_atrofi"></div>
    <p class="viz-cap" aria-live="polite"><b>Día 0.</b> La masa muscular es del 100%. Aumente el número de días en cuidados intensivos: la pérdida media es del 2–4% al día. [[K1 s. 245]]</p>
    <p class="viz-foot">La pérdida diaria del 2–4% procede del libro; en el cálculo se supuso que la pérdida se aplica cada día a la masa restante (modelo).</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>Causas de atrofia: la <b>inactividad</b> (inmovilización de una extremidad fracturada, reposo prolongado en cama, viajes espaciales); la <b>atrofia neurógena</b> (desnervación); la <b>caquexia</b> (cáncer, fibrosis quística, EPOC, VIH; probablemente por citocinas inflamatorias como el TNF-α, el interferón γ y la interleucina 6); los <b>fármacos</b> (los corticoides aumentan el catabolismo y provocan atrofia sobre todo en los músculos proximales); el <b>ayuno</b> (catabolismo muscular); y el <b>envejecimiento</b> (sarcopenia: disminución generalizada de la masa y la función muscular). [[K1 s. 245]]</p>
    <p>La <b>debilidad adquirida en cuidados intensivos</b> (ICUAW) es una causa frecuente de morbilidad en el paciente crítico: una debilidad simétrica, flácida, que clásicamente afecta a todos los grupos musculares y respeta relativamente los pares craneales. Se divide en tres síndromes superpuestos: polineuropatía, miopatía y neuromiopatía del paciente crítico. Su fisiopatología es compleja: uso de corticoides y bloqueantes neuromusculares, citocinas circulantes en la sepsis grave e inmovilización. La pérdida dificulta el destete ventilatorio y aumenta el riesgo de neumonía asociada a la ventilación mecánica y de tromboembolia venosa. [[K1 s. 245]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d54-p1">
  <h2>En el Part I</h2>
  <p class="intro">Lo que se pregunta en las MTF: las capas de tejido conectivo, los núcleos periféricos, la definición de las bandas y cuál cambia en la contracción, las subunidades de la troponina, la conexión DHPR-RyR y el aumento de Ca²⁺ de 2000 veces, los desencadenantes de la HM y el dantroleno, el papel del ATP en los pasos del puente cruzado, el rigor mortis, el tamaño de las unidades motoras, el tétanos, la herencia de las distrofias y la ICUAW. Las preguntas siguientes se han escrito para este atlas.</p>
  <div class="viz"><div data-viz="mtf" data-q="fiz54-1"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="fiz54-2"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="fiz54-3"></div></div>
</section>

<section class="wrap blk ders-sec" id="d54-p2">
  <h2>En el Part II (SOE 1)</h2>
  <div class="card soe-soru"><span class="tag basic">Pregunta inicial · ejemplo</span><p style="margin-top:10px;font-size:18px"><b>«Un potencial de acción que se inicia en la placa motora terminal, ¿cómo hace que se contraiga el músculo esquelético? ¿Podría explicar cómo se altera este proceso en la hipertermia maligna?»</b></p><p class="small muted" style="margin-top:6px">Pregunta escrita para este atlas, similar a la apertura de un SOE 1. Tiempo de preparación: 10 minutos.</p></div>
  <h3 style="margin:18px 0 10px">Esquema de respuesta</h3>
  <ol class="iskelet">
    <li><b>Estructura.</b> Endomisio, perimisio (fascículo de ≈ 100 miocitos), epimisio; miocito multinucleado de núcleos periféricos; RS, túbulos T, miofibrillas, glucógeno. [[K1 s. 239]]</li>
    <li><b>Sarcómero y filamentos.</b> Disco Z, bandas A, I y H; miosina (dos cabezas, sitios de unión a la actina y al ATP), seis filamentos finos en disposición hexagonal; actina (300–400 moléculas), tropomiosina, troponina T, I y C. [[K1 s. 240–241]]</li>
    <li><b>Excitación.</b> Potencial de reposo ≈ −90 mV; despolarización de la placa terminal → potencial de acción propagado por el sarcolema → túbulo T. [[K1 s. 241–242]]</li>
    <li><b>Acoplamiento.</b> DHPR (canal de tipo L modificado, deja pasar poco Ca²⁺) → por la conexión física se abre el RyR → Ca²⁺ desde el RS, concentración ≈ 2000 veces mayor → troponina C → la tropomiosina rueda; en el corazón, en cambio, liberación de Ca²⁺ inducida por Ca²⁺. [[K1 s. 242]]</li>
    <li><b>Ciclo de puentes cruzados.</b> Hidrólisis de ATP → unión → golpe de potencia, se liberan ADP + Pi → ruptura con un nuevo ATP; los discos Z se acercan, la banda I se estrecha, la banda A se mantiene; relajación mediante la SERCA; las tres funciones del ATP, rigor mortis. [[K1 s. 242–244]]</li>
    <li><b>Hipertermia maligna.</b> Mutación del RyR; volátiles y succinilcolina; Ca²⁺ descontrolado → tetania, calor, consumo de ATP, mayor actividad de la SERCA → aumento del consumo de O₂ y de la producción de CO₂, acidosis metabólica, rabdomiólisis; el dantroleno bloquea el RyR; mortalidad del 80% al 2–3%. [[K1 s. 242]]</li>
  </ol>
  <div class="cols" style="margin-top:16px">
    <div class="note"><b>Dibuje.</b> La guía recomienda empezar la respuesta con un diagrama [[S6 s. 11]]. Dibuje una tríada: el túbulo T que desciende desde el sarcolema, con el DHPR en su interior; el RyR en la membrana del RS que lo toca; una flecha de Ca²⁺ del RS al sarcoplasma y la SERCA en el retorno. Añada a su lado el filamento fino con troponina y tropomiosina y el ciclo de puentes cruzados de cuatro pasos. [[K1 s. 241–243]]</div>
    <div class="note plain"><b>Posibles preguntas adicionales.</b> ¿Qué bandas cambian en la contracción? ¿Por qué es distinto el acoplamiento en el músculo cardíaco? ¿Por qué se produce el rigor mortis? ¿Qué factores determinan la fuerza del músculo y cómo se produce el tétanos? ¿Cómo actúa el dantroleno? ¿Cuáles son las causas de la debilidad adquirida en cuidados intensivos? Todas las respuestas están en los apartados anteriores. [[K1 s. 242–245]]</div>
  </div>
</section>

<section class="wrap blk ders-sec" id="d54-ozet">
  <h2>Resumen</h2>
  <ul class="ozet">
    <li>El músculo esquelético aporta movimiento, postura, soporte de órganos, control de esfínteres, producción de calor y retorno venoso; está formado por fibras multinucleadas rodeadas de endomisio, perimisio y epimisio. [[K1 s. 239]]</li>
    <li>El sarcómero se extiende entre dos discos Z; en la contracción los filamentos se deslizan: el sarcómero y la banda I se acortan, y la banda A permanece constante. [[K1 s. 240, 243]]</li>
    <li>En reposo, la tropomiosina cubre el sitio de unión a la miosina de la actina; cuando el Ca²⁺ se une a la troponina C, el sitio se abre. [[K1 s. 241]]</li>
    <li>El DHPR del túbulo T abre el RyR del RS mediante una conexión física; el Ca²⁺ sarcoplásmico aumenta unas 2000 veces, y la SERCA produce la relajación. [[K1 s. 242–243]]</li>
    <li>La HM se debe a una mutación del RyR; la desencadenan los volátiles y la succinilcolina, el dantroleno es el único tratamiento específico y ha reducido la mortalidad del 80% al 2–3%. [[K1 s. 242]]</li>
    <li>El ATP energiza la cabeza de miosina, rompe el puente cruzado y hace funcionar la SERCA; cuando se agota el ATP, se desarrolla el rigor mortis. [[K1 s. 243–244]]</li>
    <li>La fuerza depende del reclutamiento de unidades motoras (de las pequeñas a las grandes), de la frecuencia de los potenciales de acción (tétanos) y de la longitud inicial; las fibras por unidad son más de 1000 en el cuádriceps y unas 10 en el músculo extraocular. [[K1 s. 244]]</li>
    <li>La DMD y la BMD son enfermedades de la distrofina; la distrofia miotónica y la miotonía congénita, de los canales iónicos; en la ICUAW, la pérdida muscular del 2–4% al día dificulta el destete ventilatorio. [[K1 s. 244–245]]</li>
  </ul>
  <div data-viz="tamam" data-bolum="54"></div>
  <nav class="ders-gec" aria-label="Entre capítulos">
    <a href="#/dersler/fizyoloji/53">← Capítulo 53 · Sinapsis y unión neuromuscular</a>
    <a href="#/dersler/fizyoloji/55">Siguiente: Capítulo 55 · Husos musculares y órganos tendinosos de Golgi →</a>
  </nav>
</section>`,
};
