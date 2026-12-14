/* Fizyoloji Bölüm 80 · Hipotalamus ve hipofiz (K1 İngilizce baskı s. 391–395).
   Ders metni, sorular ve bileşen açıklamaları bu atlas için yazılmıştır; kitaptan metin, tablo ya da şekil kopyalanmaz.
   Her olgusal bilgi K1 sayfa işaretiyle İngilizce özgün sayfaya bağlıdır. */
VERI.sorular = VERI.sorular || {};
VERI.sorular['fiz80-1'] = {
  no: 1, kok: 'Sobre las hormonas y las funciones del hipotálamo:', kagit: 'Paper A · fisiología, Capítulo 80', kaynak: '[[K1 s. 391–392]]',
  onermeler: [
    { t: 'Las hormonas esteroideas se almacenan en gránulos secretores tras su síntesis.', d: false, n: 'Falso. Los esteroides y los eicosanoides se sintetizan y se liberan de inmediato cuando hacen falta, sin almacenarse; las hormonas que se almacenan en gránulos son las peptídicas. [[K1 s. 391]]' },
    { t: 'LH, FSH y TSH son hormonas glucopeptídicas, con grupos de carbohidratos unidos a la cadena proteica.', d: true, n: 'Verdadero. La TRH, la ADH, la ACTH y la insulina son ejemplos de hormonas de cadena peptídica corta. La GH y la PRL son ejemplos de hormonas de cadena proteica larga. [[K1 s. 391]]' },
    { t: 'La tiroxina actúa a través de receptores de la membrana celular, como las catecolaminas.', d: false, n: 'Falso. Aunque las tres derivan de un único aminoácido, la tiroxina se une a receptores del núcleo celular y se retiene dentro de la tiroglobulina. [[K1 s. 391]]' },
    { t: 'La estimulación del hipotálamo anterior produce sueño y la del hipotálamo posterior produce vigilia.', d: true, n: 'Verdadero. Se cree que los ritmos circadianos también se originan en el hipotálamo. [[K1 s. 392]]' },
    { t: 'El lóbulo posterior de la hipófisis se controla mediante hormonas hipotalámicas secretadas a la vena porta larga.', d: false, n: 'Falso. La vía portal controla el lóbulo anterior; el lóbulo posterior se controla mediante conexiones nerviosas directas procedentes del hipotálamo. [[K1 s. 392]]' },
  ],
};
VERI.sorular['fiz80-2'] = {
  no: 2, kok: 'Sobre la anatomía y la irrigación de la hipófisis:', kagit: 'Paper A · fisiología, Capítulo 80', kaynak: '[[K1 s. 392–393]]',
  onermeler: [
    { t: 'El seno cavernoso contiene los pares craneales III, IV y VI, V1, V2 y la arteria carótida interna.', d: true, n: 'Verdadero. El seno cavernoso está a ambos lados de la hipófisis; por encima se encuentran el tallo, el quiasma óptico y el tercer ventrículo. [[K1 s. 392]]' },
    { t: 'La adenohipófisis se desarrolla a partir del ectodermo neural que desciende desde el hipotálamo.', d: false, n: 'Falso. La adenohipófisis se desarrolla a partir de la invaginación del ectodermo oral de la faringe (bolsa de Rathke); la que procede del ectodermo neural es la neurohipófisis. [[K1 s. 392]]' },
    { t: 'El lóbulo anterior recibe la mayor parte de su sangre por las venas porta largas.', d: true, n: 'Verdadero. Las venas porta largas conectan la red capilar del hipotálamo inferior y del tallo con la red capilar del lóbulo anterior; así, las hormonas hipotalámicas llegan directamente al lóbulo anterior. [[K1 s. 392]]' },
    { t: 'El lóbulo posterior está irrigado por la arteria hipofisaria superior.', d: false, n: 'Falso. La arteria hipofisaria inferior, rama de la ACI, irriga el lóbulo posterior; la arteria hipofisaria superior irriga el lóbulo anterior. [[K1 s. 392–393]]' },
    { t: 'La sangre venosa de ambos lóbulos drena directamente al bulbo yugular.', d: false, n: 'Falso. La sangre venosa de los lóbulos anterior y posterior drena a los senos cavernosos. [[K1 s. 393]]' },
  ],
};
VERI.sorular['fiz80-3'] = {
  no: 3, kok: 'Sobre las hormonas hipofisarias y el adenoma hipofisario:', kagit: 'Paper A · fisiología, Capítulo 80', kaynak: '[[K1 s. 393–395]]',
  onermeler: [
    { t: 'La mayoría de los efectos de la GH se producen a través del IGF-1 liberado por el hígado.', d: true, n: 'Verdadero. Su efecto directo es la lipólisis a través de los receptores de GH del adipocito; además, el IGF-1 suprime la secreción de GH por la hipófisis. [[K1 s. 393–394]]' },
    { t: 'La compresión del tallo hipofisario impide que la dopamina llegue a la adenohipófisis y aumenta la prolactina.', d: true, n: 'Verdadero. Ninguna hormona hipotalámica estimula la secreción de PRL. La dopamina la inhibe de forma tónica. [[K1 s. 394]]' },
    { t: 'La ADH y la oxitocina se sintetizan en las células del lóbulo posterior.', d: false, n: 'Falso. Ambas se sintetizan en el hipotálamo, se transportan por los axones hasta el lóbulo posterior y se almacenan en gránulos de las terminaciones nerviosas. [[K1 s. 394]]' },
    { t: 'El alcohol estimula la secreción de ADH y reduce el volumen de orina.', d: false, n: 'Falso. El alcohol suprime la secreción de ADH y provoca diuresis. [[K1 s. 395]]' },
    { t: 'La acromegalia se asocia con hipertensión y diabetes, además de miocardiopatía y apnea del sueño.', d: true, n: 'Verdadero. La macrognatia, la macroglosia y el aumento de tejidos blandos de la vía aérea superior también pueden dificultar la intubación. [[K1 s. 395]]' },
  ],
};

const D80_NAV = [
  ['d80-hormon', 'Tipos de hormonas'], ['d80-hipotalamus', 'Funciones del hipotálamo'], ['d80-anatomi', 'Hipófisis: anatomía y riego'],
  ['d80-eksen', 'Hormonas hipotalámicas y eje'], ['d80-on', 'Hormonas del lóbulo anterior'], ['d80-arka', 'Lóbulo posterior'],
  ['d80-adenom', 'Adenoma hipofisario'], ['d80-p1', 'Part I'], ['d80-p2', 'Part II'], ['d80-ozet', 'Resumen'],
];

SAYFALAR['dersler/fizyoloji/80'] = {
  grup: 'dersler', eyebrow: 'Fisiología · Parte 9 · Capítulo 80', baslik: 'Hipotálamo e hipófisis',
  lede: 'El hipotálamo conecta el cerebro con el sistema nervioso autónomo y el sistema endocrino; la hipófisis, situada debajo, lleva esas órdenes a la sangre. En esta lección se tratan los tipos de hormonas, la estructura y la irrigación de la hipófisis, las hormonas de sus dos lóbulos y los problemas anestésicos del adenoma hipofisario. [[K1 s. 391–395]]',
  html: `
<nav class="wrap ders-nav" aria-label="En este capítulo">${D80_NAV.map(([id, ad], i) => `<button type="button" data-scroll="${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="d80-hormon">
  <h2>¿Qué es una hormona y qué tipos hay?</h2>
  <p class="intro">Una hormona es una sustancia que una célula, una glándula o un órgano libera a la sangre y que transmite señales a tejidos situados en otras partes del cuerpo. Las hormonas se clasifican en tres grupos según su estructura química. [[K1 s. 391]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Tres clases: ¿dónde se almacenan y dónde se unen?</h3></div>
    <div data-viz="f80_tur"></div>
    <p class="viz-cap" aria-live="polite"><b>Hormonas peptídicas.</b> Se almacenan en gránulos, se liberan por exocitosis y se unen a receptores de la superficie celular. Seleccione otra clase. [[K1 s. 391]]</p>
    <p class="viz-foot">Célula diana esquemática; las flechas solo indican el lugar de almacenamiento y de los receptores.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>Las <b>hormonas peptídicas</b> son el tipo más frecuente: cadenas peptídicas cortas (TRH, ADH, ACTH, insulina), cadenas proteicas largas (GH, prolactina) y <b>glucopéptidos</b> con grupos de carbohidratos unidos (LH, FSH, TSH). [[K1 s. 391]]</p>
    <p><b>Las de origen lipídico y fosfolipídico</b> son de dos subtipos. Los <b>esteroides</b> (aldosterona, testosterona, estrógeno, cortisol) derivan del colesterol; como son muy liposolubles, atraviesan la membrana, se unen a un receptor citosólico y el complejo modifica la transcripción génica en el núcleo. Los <b>eicosanoides</b> (prostaglandinas, tromboxanos, leucotrienos) derivan de la capa de fosfolípidos de la membrana celular; sus funciones son amplias y sus mecanismos, complejos. Ambos se sintetizan cuando hacen falta y se liberan de inmediato. [[K1 s. 391]]</p>
    <p><b>Los derivados de monoaminas</b> proceden de un único aminoácido: las catecolaminas, de la fenilalanina o la tirosina; la serotonina, del triptófano; la tiroxina, de la tirosina. Su comportamiento es distinto: las catecolaminas y la serotonina se almacenan en gránulos y se unen a receptores de membrana; la tiroxina se retiene dentro de la tiroglobulina (Capítulo 81) y se une a un receptor nuclear. [[K1 s. 391]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d80-hipotalamus">
  <h2>Funciones del hipotálamo</h2>
  <p class="intro">El hipotálamo, pequeño y situado bajo el tálamo, donde forma la parte ventral del diencéfalo, controla numerosas funciones corporales. [[K1 s. 391]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Ocho funciones, un centro</h3></div>
    <div data-viz="f80_islev"></div>
    <p class="viz-cap" aria-live="polite"><b>Autónoma.</b> Transmite la información del sistema límbico al bulbo raquídeo; el estrés emocional, como el miedo, inicia la respuesta simpática. Toque otra función. [[K1 s. 391–392]]</p>
    <p class="viz-foot">Mapa esquemático; la posición de los centros es representativa.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p><b>Regulación de la temperatura:</b> integra las señales de los termorreceptores periféricos y centrales y equilibra los centros de pérdida y de ganancia de calor (Capítulo 89). <b>Hambre:</b> los centros de alimentación y de saciedad están influidos por la glucosa hipotalámica, las hormonas gastrointestinales (colecistocinina, glucagón) y la leptina que secreta el tejido adiposo. <b>Agua corporal</b> (Capítulo 69): el centro de la sed controla la ingesta de agua y los osmorreceptores controlan, mediante la ADH, la eliminación renal de agua. [[K1 s. 392]]</p>
    <p><b>Sueño y vigilia:</b> la estimulación del hipotálamo anterior produce sueño y la del posterior produce vigilia; se cree que los ritmos circadianos se originan aquí. <b>Conducta:</b> centros de «castigo» y de «recompensa». <b>Función sexual:</b> liberación pulsátil de gonadotropinas y el pico brusco que desencadena la ovulación. <b>Hipófisis:</b> dirige el lóbulo anterior mediante hormonas secretadas a la vena porta larga y el lóbulo posterior mediante conexiones nerviosas directas. [[K1 s. 392]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d80-anatomi">
  <h2>Hipófisis: posición, lóbulos e irrigación</h2>
  <p class="intro">La hipófisis, del tamaño de un guisante, se aloja en la silla turca del hueso esfenoides, justo debajo del hipotálamo, al que se une por el tallo hipofisario. [[K1 s. 392]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Estructuras vecinas, lóbulos y circulación portal paso a paso</h3></div>
    <div data-viz="f80_kan"></div>
    <p class="viz-cap" aria-live="polite"><b>1 · Posición.</b> La hipófisis está en la silla turca; la cubre un pliegue de la duramadre, el diafragma selar, y el tallo pasa por el orificio central. Pulse el botón Siguiente. [[K1 s. 392]]</p>
    <p class="viz-foot">Corte sagital/coronal esquemático; los tamaños no están a escala.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p><b>Estructuras vecinas:</b> por encima, el tallo hipofisario, el quiasma óptico y el tercer ventrículo; a los lados, el seno cavernoso, que contiene los pares craneales III, IV y VI, V1, V2 y la arteria carótida interna (ACI). [[K1 s. 392]]</p>
    <p><b>Los lóbulos</b> tienen orígenes distintos. El <b>lóbulo anterior (adenohipófisis)</b>, el mayor de los dos, se desarrolla a partir de una invaginación del ectodermo oral de la faringe embrionaria, la <b>bolsa de Rathke</b>. El <b>lóbulo posterior (neurohipófisis)</b> es ectodermo neural que desciende desde el hipotálamo y nunca se separa de él: la prolongación persiste como tallo hipofisario. La <b>pars intermedia</b>, muy fina y situada entre ambos, también procede de la bolsa de Rathke, suele contarse como parte del lóbulo anterior y está poco desarrollada en el ser humano. [[K1 s. 392]]</p>
    <p><b>La irrigación</b> es compleja. El lóbulo anterior recibe sangre de la arteria hipofisaria superior, rama de la ACI, y la mayor parte de su sangre llega por las <b>venas porta largas</b>; la vena porta une dos redes capilares. Las <b>venas porta cortas</b> llevan algo de sangre del lóbulo posterior al anterior. El lóbulo posterior está irrigado por la arteria hipofisaria inferior, rama de la ACI. Las venas de ambos lóbulos drenan a los senos cavernosos. [[K1 s. 392–393]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d80-eksen">
  <h2>Hormonas hipotalámicas y eje hipotálamo-hipofisario</h2>
  <p class="intro">El hipotálamo dirige el lóbulo anterior secretando seis hormonas a la vena porta larga; el eje se limita a sí mismo mediante dos bucles de retroalimentación negativa. [[K1 s. 393]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Bucles corto y largo: modifique la hormona periférica</h3></div>
    <div data-viz="f80_geri"></div>
    <p class="viz-cap" aria-live="polite"><b>Equilibrio.</b> La hormona hipotalámica estimula el lóbulo anterior, la hormona del lóbulo anterior estimula la glándula periférica y la hormona periférica suprime los dos niveles superiores. Modifique la secreción de la glándula periférica. [[K1 s. 393–394]]</p>
    <p class="viz-foot">Modelo cualitativo esquemático; el control deslizante fija directamente el nivel de la hormona periférica y los niveles superiores cambian en sentido inverso. Las cifras no son mediciones fisiológicas.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>Las seis hormonas hipotalámicas: la <b>TRH</b> estimula la TSH, la <b>GnRH</b> estimula la FSH y la LH, la <b>CRH</b> estimula la ACTH y la <b>GHRH</b> estimula la GH; la <b>somatostatina</b> suprime la GH y, de forma moderada, también la TSH; la <b>dopamina</b> suprime la prolactina. [[K1 s. 393]]</p>
    <p><b>El eje hipotálamo-hipofisario</b> es el conjunto de interacciones entre el hipotálamo, el lóbulo anterior y el órgano diana. <b>Bucle corto:</b> la hormona del lóbulo anterior suprime la liberación de su propia hormona hipotalámica. <b>Bucle largo:</b> la hormona periférica liberada en respuesta a la hormona del lóbulo anterior (p. ej., el cortisol de la corteza suprarrenal en respuesta a la ACTH) suprime la secreción tanto de la hipófisis como del hipotálamo. [[K1 s. 393]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d80-on">
  <h2>Hormonas del lóbulo anterior</h2>
  <p class="intro">El lóbulo anterior secreta seis hormonas: dos (PRL, GH) actúan directamente sobre sus propios receptores en los tejidos y cuatro (TSH, FSH, LH, ACTH) estimulan una glándula endocrina. [[K1 s. 393]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Cada hormona: estímulo, supresor, diana y efecto</h3></div>
    <div data-viz="f80_on"></div>
    <p class="viz-cap" aria-live="polite"><b>TSH.</b> Glucoproteína; aumenta la síntesis y la liberación en la tiroides de la T3 activa y de su precursor, la T4. La TRH la estimula y la T3 circulante la suprime por retroalimentación negativa. Seleccione otra hormona. [[K1 s. 393]]</p>
    <p class="viz-foot">Fichas esquemáticas del eje; el dibujo de ACTH y α-MSH es coherente con la Nota del Atlas que figura más abajo.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>Los ejes de las hormonas estimulantes son <b>hipotálamo-hipófisis-tiroides</b>, <b>-gónadas</b> y <b>-suprarrenal</b>. La FSH y la LH se denominan conjuntamente <b>gonadotropinas</b>; la GnRH pulsátil las estimula y la testosterona o el estrógeno las suprimen. Cuando la LH aumenta con rapidez en la mujer, desencadena la ovulación y después favorece el desarrollo del cuerpo lúteo; en el varón induce la síntesis de testosterona en las células de Leydig. La FSH favorece en la mujer la síntesis de estrógeno y el desarrollo folicular, y en el varón la maduración de los espermatozoides. [[K1 s. 393]]</p>
    <p><b>La ACTH</b> es un péptido pequeño; la CRH la estimula y el cortisol la suprime; hace que la zona fasciculada secrete cortisol. Con el tiempo se fragmenta y forma α-MSH; la pigmentación cutánea que aparece en la enfermedad de Addison con ACTH elevada se atribuye a ello. La pars intermedia secreta α-MSH como séptima hormona; el aumento de α-MSH es responsable de la pigmentación del embarazo y de la enfermedad de Addison. [[K1 s. 393–394]]</p>
    <p><b>La GH</b> es una proteína anabólica. Su efecto directo es la lipólisis y el aumento de ácidos grasos a través de los receptores de GH del adipocito; la mayoría de sus efectos, sin embargo, se deben al <b>IGF-1</b>, que el hígado libera en respuesta a la GH y que produce el crecimiento celular. La GH se libera de forma pulsátil, sobre todo por la noche; la GHRH la estimula y la somatostatina y el IGF-1 la suprimen. Su nivel plasmático suele ser muy bajo y aumenta con el estrés fisiológico, la hipoglucemia y el ejercicio. [[K1 s. 393–394]]</p>
    <p><b>La prolactina</b> favorece el desarrollo mamario durante el embarazo y la producción de leche tras el parto. Ninguna hormona hipotalámica estimula su secreción. La dopamina la inhibe de forma tónica. La lactancia, el coito, el estrés y las crisis epilépticas aumentan la PRL; un tumor puede aumentarla tanto por secreción (adenoma) como por compresión del tallo (la dopamina no llega). [[K1 s. 394]]</p>
  </div>
  <div class="note plain" style="margin-top:14px"><b>Nota del Atlas.</b> En el ser humano adulto la pars intermedia casi no existe; la α-MSH y la ACTH se escinden de la misma molécula precursora (POMC). La causa principal de la pigmentación de Addison es que el aumento de ACTH estimula los receptores de melanocortina de los melanocitos.</div>
</section>

<section class="wrap blk ders-sec" id="d80-arka">
  <h2>Lóbulo posterior: ADH y oxitocina</h2>
  <p class="intro">El lóbulo posterior libera dos hormonas, pero no fabrica ninguna: la ADH y la oxitocina se sintetizan en el hipotálamo y se almacenan en las terminaciones nerviosas. [[K1 s. 394]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>De la síntesis a la liberación y después la retroalimentación de la ADH</h3></div>
    <div data-viz="f80_arka"></div>
    <p class="viz-cap" aria-live="polite"><b>1 · Síntesis.</b> La ADH y la oxitocina se fabrican en neuronas del hipotálamo y se empaquetan en pequeñas vesículas. Pulse el botón Siguiente. [[K1 s. 394]]</p>
    <p class="viz-foot">Neurona y nefrona esquemáticas; la barra de osmolaridad es cualitativa.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>Las vesículas se transportan por los axones hasta el lóbulo posterior; el potencial de acción que llega del hipotálamo provoca la liberación del contenido de los gránulos a la circulación sistémica. [[K1 s. 394]]</p>
    <p><b>La ADH</b> es un péptido pequeño. <b>Efecto antidiurético:</b> inserta canales de agua (acuaporinas) y transportadores de urea (UT-A1) en la membrana de las células del túbulo colector y aumenta la reabsorción de agua (Capítulo 69). Su estímulo principal es el aumento de la osmolaridad plasmática; la reabsorción reduce la osmolaridad y esto disminuye la ADH. <b>Vasoconstricción</b> (de ahí su nombre, vasopresina): a niveles normales contribuye poco al tono arteriolar, pero a niveles altos es un potente vasoconstrictor; en el shock hipovolémico el notable aumento de ADH es una compensación importante para mantener la presión arterial. También se libera en el estrés fisiológico; el alcohol la suprime y produce diuresis. [[K1 s. 394–395]]</p>
    <p><b>La oxitocina</b> es un péptido pequeño muy parecido a la ADH en su estructura. En el parto, en respuesta al estiramiento del cuello uterino por la cabeza fetal, contrae el músculo liso del útero; en la lactancia, en respuesta a la succión, contrae las células mioepiteliales de la mama y exprime la leche hacia los conductos (reflejo de eyección de la leche). Participa en el vínculo madre-hijo y en la confianza entre adultos; se la llama «hormona del abrazo». [[K1 s. 395]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d80-adenom">
  <h2>Importancia clínica: adenoma hipofisario</h2>
  <p class="intro">Los tumores del lóbulo anterior suelen ser benignos, pero se manifiestan de cuatro formas y plantean tres problemas al anestesiólogo. [[K1 s. 395]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>A medida que crece el tumor: secreción, insuficiencia, compresión</h3></div>
    <div data-viz="f80_adenom"></div>
    <p class="viz-cap" aria-live="polite"><b>Tumor pequeño secretor.</b> Se detecta pronto por el efecto del exceso hormonal; p. ej., el exceso de PRL produce galactorrea. Aumente el tamaño del tumor. [[K1 s. 395]]</p>
    <p class="viz-foot">Corte coronal esquemático; el control deslizante de tamaño es cualitativo y el libro no da cifras para el tamaño tumoral.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>Cuatro formas de presentación: <b>hipersecreción</b> (el tumor secretor da síntomas cuando aún es pequeño), <b>hiposecreción</b> (los tumores grandes suelen no secretar y, al comprimir las células normales, producen hipotiroidismo, insuficiencia adrenocortical o infertilidad), <b>efecto de masa</b> (quiasma óptico: hemianopsia bitemporal clásica; parálisis de pares craneales; tercer ventrículo: hidrocefalia obstructiva) y <b>hallazgo incidental</b> en la TC o la RM. [[K1 s. 395]]</p>
  </div>
  <div class="tbl-wrap" style="margin-top:12px"><table class="tbl">
    <thead><tr><th>Problema anestésico</th><th>Qué cabe esperar</th></tr></thead>
    <tbody>
      <tr><td>Naturaleza de la cirugía</td><td>Citorreducción tumoral, habitualmente por vía transesfenoidal: vía aérea compartida, la mínima variación hemodinámica y una extubación sin incidentes. [[K1 s. 395]]</td></tr>
      <tr><td>Enfermedades asociadas</td><td>Enfermedad de Cushing (adenoma secretor de ACTH): hipertensión y diabetes mellitus. Acromegalia (adenoma secretor de GH): además de lo anterior, miocardiopatía y apnea del sueño. [[K1 s. 395]]</td></tr>
      <tr><td>Vía aérea</td><td>En la acromegalia, la macrognatia, la macroglosia y el aumento de tejidos blandos de la vía aérea superior pueden dificultar la intubación. [[K1 s. 395]]</td></tr>
    </tbody>
  </table></div>
</section>

<section class="wrap blk ders-sec" id="d80-p1">
  <h2>En Part I</h2>
  <p class="intro">Lo que se pregunta en MTF: clases de hormonas y localización de sus receptores, funciones del hipotálamo, estructuras vecinas, embriología e irrigación de la hipófisis, las seis hormonas hipotalámicas, bucles corto y largo, control de las hormonas del lóbulo anterior, supresión de la PRL por la dopamina, hormonas del lóbulo posterior, formas de presentación del adenoma y problemas anestésicos. Las preguntas siguientes se han escrito para este atlas.</p>
  <div class="viz"><div data-viz="mtf" data-q="fiz80-1"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="fiz80-2"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="fiz80-3"></div></div>
</section>

<section class="wrap blk ders-sec" id="d80-p2">
  <h2>En Part II (SOE 1)</h2>
  <div class="card soe-soru"><span class="tag basic">Pregunta inicial · ejemplo</span><p style="margin-top:10px;font-size:18px"><b>«Explique la anatomía de la hipófisis y su relación con el hipotálamo. Un paciente con acromegalia llega para cirugía hipofisaria transesfenoidal: a partir de la fisiología, ¿qué problemas esperaría?»</b></p><p class="small muted" style="margin-top:6px">Pregunta escrita para este atlas, similar a la apertura de un SOE 1. Tiempo de preparación: 10 minutos.</p></div>
  <h3 style="margin:18px 0 10px">Esquema de respuesta</h3>
  <ol class="iskelet">
    <li><b>Posición y estructuras vecinas.</b> Silla turca, diafragma selar, tallo; por encima, quiasma óptico y tercer ventrículo; a los lados, seno cavernoso (III, IV, VI, V1, V2, ACI). [[K1 s. 392]]</li>
    <li><b>Lóbulos.</b> Anterior: bolsa de Rathke (ectodermo oral); posterior: ectodermo neural, unido al hipotálamo por el tallo; pars intermedia fina. [[K1 s. 392]]</li>
    <li><b>Irrigación.</b> Arteria hipofisaria superior + venas porta largas (la mayor parte de la sangre) + venas porta cortas → anterior; arteria hipofisaria inferior → posterior; venas al seno cavernoso. [[K1 s. 392–393]]</li>
    <li><b>Control.</b> Seis hormonas hipotalámicas llegan al lóbulo anterior por la vía portal; el hipotálamo controla el lóbulo posterior por vía nerviosa. Bucles de retroalimentación negativa corto y largo. [[K1 s. 392–393]]</li>
    <li><b>Hormonas.</b> Anterior: PRL, GH (efecto directo) y TSH, FSH, LH, ACTH (estimulantes); posterior: ADH y oxitocina, fabricadas en el hipotálamo. [[K1 s. 393–394]]</li>
    <li><b>GH y acromegalia.</b> La GH es anabólica mediante lipólisis e IGF-1; la GHRH la estimula y la somatostatina y el IGF-1 la suprimen. Acromegalia: hipertensión, diabetes, miocardiopatía, apnea del sueño; intubación difícil por macrognatia y macroglosia. [[K1 s. 393–395]]</li>
    <li><b>Cirugía.</b> Vía transesfenoidal: vía aérea compartida, estabilidad hemodinámica, extubación sin incidentes; en el tumor grande, hiposecreción y efecto de masa (hemianopsia bitemporal, hidrocefalia). [[K1 s. 395]]</li>
  </ol>
  <div class="cols" style="margin-top:16px">
    <div class="note"><b>Dibuje.</b> La guía recomienda empezar la respuesta con un diagrama [[S6 s. 11]]. En un corte sagital, dibuje el hipotálamo, debajo el tallo y los dos lóbulos; al lóbulo anterior llegan la arteria hipofisaria superior y la vena porta larga, y al posterior, los axones nerviosos y la arteria hipofisaria inferior. Al lado, dibuje las cajas hipotálamo → lóbulo anterior → glándula periférica y los bucles corto y largo con flechas «−». [[K1 s. 392–394]]</div>
    <div class="note plain"><b>Posibles preguntas adicionales.</b> ¿Qué hormona suprime la prolactina y por qué la compresión del tallo aumenta la PRL? ¿Cuáles son los dos efectos de la ADH y qué papel tiene en el shock hipovolémico? ¿Por qué un tumor hipofisario produce hemianopsia bitemporal? ¿Por qué aparece pigmentación en la enfermedad de Addison? ¿Cómo se distingue la acción de una hormona esteroidea de la de una peptídica? Todas las respuestas están en los apartados anteriores. [[K1 s. 391–395]]</div>
  </div>
</section>

<section class="wrap blk ders-sec" id="d80-ozet">
  <h2>Resumen</h2>
  <ul class="ozet">
    <li>Los péptidos se almacenan en gránulos y se unen a receptores de membrana; los esteroides y los eicosanoides no se almacenan, y los esteroides llegan al núcleo con un receptor citosólico; de las monoaminas, la tiroxina actúa en el núcleo. [[K1 s. 391]]</li>
    <li>El hipotálamo dirige la respuesta autónoma, la temperatura, el hambre, el agua corporal, el sueño, la conducta, la función sexual y la hipófisis. [[K1 s. 391–392]]</li>
    <li>La adenohipófisis se desarrolla a partir de la bolsa de Rathke y la neurohipófisis, a partir del ectodermo neural; la mayor parte de la sangre del lóbulo anterior llega por las venas porta largas y las venas drenan al seno cavernoso. [[K1 s. 392–393]]</li>
    <li>La TRH, la GnRH, la CRH y la GHRH estimulan; la somatostatina suprime la GH (y algo la TSH) y la dopamina suprime la PRL; los bucles negativos corto y largo limitan el eje. [[K1 s. 393]]</li>
    <li>El IGF-1 media la mayoría de los efectos de la GH. La concentración de GH aumenta con el estrés, la hipoglucemia y el ejercicio; la PRL no tiene hormona hipotalámica estimulante y la compresión del tallo la aumenta. [[K1 s. 393–394]]</li>
    <li>La ADH (acuaporina, UT-A1, vasoconstricción a niveles altos) y la oxitocina (útero, eyección de la leche) se fabrican en el hipotálamo y se liberan desde el lóbulo posterior; el alcohol suprime la ADH. [[K1 s. 394–395]]</li>
    <li>Adenoma: tumor pequeño secretor, tumor grande no secretor, efecto de masa (hemianopsia bitemporal), hallazgo incidental; cirugía transesfenoidal, comorbilidades asociadas a la enfermedad de Cushing y a la acromegalia, vía aérea difícil en la acromegalia. [[K1 s. 395]]</li>
  </ul>
  <div data-viz="tamam" data-bolum="80"></div>
  <nav class="ders-gec" aria-label="Entre capítulos">
    <a href="#/dersler/fizyoloji/79">← Capítulo 79 · Respuesta al estrés</a>
    <a href="#/dersler/fizyoloji/81">Siguiente: Capítulo 81 · Glándulas tiroides, paratiroides y suprarrenales →</a>
  </nav>
</section>`,
};
