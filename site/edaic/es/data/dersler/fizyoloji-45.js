/* Fizyoloji Bölüm 45 · Beyin (K1 İngilizce baskı s. 192–197).
   Ders metni, sorular ve bileşen açıklamaları bu atlas için yazılmıştır; kitaptan metin, tablo ya da şekil kopyalanmaz.
   Her olgusal bilgi K1 sayfa işaretiyle İngilizce özgün sayfaya bağlıdır. */
VERI.sorular = VERI.sorular || {};
VERI.sorular['fiz45-1'] = {
  no: 1, kok: 'Para la anatomía macroscópica del encéfalo:', kagit: 'Paper A · fisiología, Capítulo 45', kaynak: '[[K1 s. 192–193]]',
  onermeler: [
    { t: 'En reposo, el encéfalo recibe aproximadamente el 5% del gasto cardiaco.', d: false, n: 'Falso. En reposo, el encéfalo recibe el 15% del gasto cardiaco, mucho más de lo esperable por su peso. [[K1 s. 192]]' },
    { t: 'Aunque el cerebelo representa aproximadamente el 10% del volumen encefálico, contiene más de la mitad de las neuronas del encéfalo.', d: true, n: 'Verdadero. Esto refleja su papel central en el refinamiento del movimiento. [[K1 s. 193]]' },
    { t: 'Las aferencias sensitivas, salvo las neuronas olfatorias, hacen sinapsis en los núcleos talámicos laterales antes de llegar a la corteza.', d: true, n: 'Verdadero. El tálamo es la estación de relevo de la información sensitiva; la vía olfatoria queda fuera de ella. [[K1 s. 192]]' },
    { t: 'La lesión del hemisferio cerebeloso derecho causa ataxia en las extremidades izquierdas.', d: false, n: 'Falso. La lesión cerebelosa causa ataxia del mismo lado (ipsilateral); la hemiplejía izquierda aparece con la lesión de la corteza motora derecha. [[K1 s. 193]]' },
    { t: 'La mayoría de las vías motoras descendentes del sistema piramidal se cruzan en el bulbo raquídeo, en las prominencias llamadas pirámides.', d: true, n: 'Verdadero. Las fibras sensitivas ascendentes de la vía de la columna dorsal–lemnisco medial también se cruzan en el bulbo. [[K1 s. 193]]' },
  ],
};
VERI.sorular['fiz45-2'] = {
  no: 2, kok: 'Para las meninges, la neuroglía y el drenaje venoso:', kagit: 'Paper A · fisiología, Capítulo 45', kaynak: '[[K1 s. 194–195]]',
  onermeler: [
    { t: 'En el hematoma subdural, la sangre se acumula entre la duramadre y la aracnoides por la rotura de una vena puente.', d: true, n: 'Verdadero. El espacio subdural es un espacio virtual entre la duramadre y la aracnoides. [[K1 s. 194]]' },
    { t: 'El espacio subaracnoideo está entre la duramadre y la aracnoides.', d: false, n: 'Falso. El espacio subaracnoideo está entre la aracnoides y la piamadre y contiene líquido cefalorraquídeo. [[K1 s. 194]]' },
    { t: 'Las células de la neuroglía, igual que las neuronas, no pueden dividirse en ningún momento de la vida.', d: false, n: 'Falso. Las neuronas no pueden proliferar; la neuroglía, en cambio, sigue dividiéndose toda la vida. [[K1 s. 194]]' },
    { t: 'Los senos venosos durales carecen de válvulas y no colapsan; esto explica en parte el alto riesgo de embolia gaseosa en neurocirugía.', d: true, n: 'Verdadero. Los senos difieren de las demás venas porque están formados por duramadre. [[K1 s. 195]]' },
    { t: 'El espacio epidural espinal se extiende desde el foramen magno hasta la segunda vértebra lumbar.', d: false, n: 'Falso. El espacio epidural se extiende desde la membrana sacrococcígea hasta el foramen magno. [[K1 s. 194]]' },
  ],
};
VERI.sorular['fiz45-3'] = {
  no: 3, kok: 'Para la circulación cerebral, el ictus y el EEG:', kagit: 'Paper A · fisiología, Capítulo 45', kaynak: '[[K1 s. 194–197]]',
  onermeler: [
    { t: 'Aproximadamente dos tercios de la sangre cerebral proceden de las arterias carótidas internas.', d: true, n: 'Verdadero. El resto lo aportan las dos arterias vertebrales. [[K1 s. 194]]' },
    { t: 'Las arterias cerebrales posteriores son ramas terminales de las arterias carótidas internas.', d: false, n: 'Falso. Las ACP se forman por la bifurcación de la arteria basilar; se conectan con la ACI mediante la ACoP. [[K1 s. 194]]' },
    { t: 'El infarto lacunar no causa disfunción cerebral de orden superior y su pronóstico es mucho mejor que el de los infartos de la circulación anterior o posterior.', d: true, n: 'Verdadero. Los signos (p. ej., hemiparesia motora) pueden ser desproporcionados en relación con el pequeño tamaño del infarto, pero la corteza no se afecta. [[K1 s. 196]]' },
    { t: 'La frecuencia de las ondas α es de 8–13 Hz.', d: true, n: 'Verdadero. δ 0–4, θ 4–8, α 8–13, β > 13 Hz. [[K1 s. 196]]' },
    { t: 'La ketamina, a diferencia de los demás agentes anestésicos, aumenta la actividad del EEG y el valor del BIS.', d: true, n: 'Verdadero. Es uno de los problemas del uso del BIS; el N₂O y los opioides, en cambio, no modifican el valor del BIS. [[K1 s. 196]]' },
  ],
};

const D45_NAV = [
  ['d45-bolge', 'Cinco regiones'], ['d45-serebrum', 'Cerebro'], ['d45-dien', 'Diencéfalo'], ['d45-sap', 'Tronco del encéfalo'],
  ['d45-serebellum', 'Cerebelo'], ['d45-meninks', 'Meninges'], ['d45-glia', 'Neuroglía'], ['d45-willis', 'Polígono de Willis'],
  ['d45-ven', 'Drenaje venoso'], ['d45-inme', 'Ictus'], ['d45-eeg', 'EEG'], ['d45-ssep', 'PESS'], ['d45-bis', 'BIS'],
  ['d45-p1', 'Part I'], ['d45-p2', 'Part II'], ['d45-ozet', 'Resumen'],
];

SAYFALAR['dersler/fizyoloji/45'] = {
  grup: 'dersler', eyebrow: 'Fisiología · Parte 4 · Neurofisiología · Capítulo 45', baslik: 'Encéfalo',
  lede: 'Regiones, membranas, células de soporte y vasos del encéfalo; en la clínica, ictus, EEG, potenciales evocados y monitorización de la profundidad anestésica. [[K1 s. 192–197]]',
  html: `
<nav class="wrap ders-nav" aria-label="En este capítulo">${D45_NAV.map(([id, ad], i) => `<button type="button" data-scroll="${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="d45-bolge">
  <h2>Las cinco regiones del encéfalo</h2>
  <p class="intro">El encéfalo lleva a cabo las funciones sensitivas, motoras y superiores y coordina los demás sistemas; su metabolismo es alto y, en reposo, recibe el 15% del gasto cardiaco, mucho más de lo esperable por su peso. [[K1 s. 192]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Cinco regiones en el corte medio</h3></div>
    <div data-viz="f45_bolgeler"></div>
    <p class="viz-cap" aria-live="polite"><b>Telencéfalo (cerebro).</b> Es la parte más grande; ocupa las fosas craneales anterior y media. Toque una región. [[K1 s. 192]]</p>
    <p class="viz-foot">Corte esquemático en la línea media (sagital); las proporciones son representativas.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>Las cinco regiones son: telencéfalo (cerebro), diencéfalo, mesencéfalo (cerebro medio), cerebelo y rombencéfalo (protuberancia y bulbo raquídeo). El bulbo, la protuberancia y el mesencéfalo forman juntos el tronco del encéfalo. [[K1 s. 192–193]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d45-serebrum">
  <h2>Cerebro: hemisferios, lóbulos y núcleos profundos</h2>
  <p class="intro">El telencéfalo tiene tres subregiones: los hemisferios cerebrales derecho e izquierdo, los ganglios basales profundos y el sistema límbico. [[K1 s. 192]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Cuatro lóbulos y hemisferio dominante</h3></div>
    <div data-viz="f45_loblar"></div>
    <p class="viz-cap" aria-live="polite"><b>Lóbulo frontal.</b> Su mayor parte se dedica a las funciones superiores; la corteza premotora y la motora primaria, en su parte posterior, planifican e inician el movimiento. Toque un lóbulo o cambie de hemisferio. [[K1 s. 192]]</p>
    <p class="viz-foot">Vista lateral esquemática; los límites de los lóbulos son aproximados.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>Los hemisferios gestionan la memoria, el pensamiento, la planificación y el lenguaje; también son necesarios para la percepción sensitiva y para iniciar el movimiento voluntario. Los dos hemisferios están unidos por el cuerpo calloso, un haz grueso de axones mielinizados. La capa externa, la corteza, es sustancia gris porque abunda en cuerpos celulares; las capas profundas son sustancia blanca por su alta proporción de axones mielinizados. La amplia superficie de la corteza se pliega en circunvoluciones (relieves) y surcos. [[K1 s. 192]]</p>
    <p>Los ganglios basales son núcleos situados en la profundidad de los hemisferios; clásicamente se consideran parte del sistema extrapiramidal, que coordina el control motor fino, el tono muscular y la postura. El sistema límbico, a ambos lados del tálamo, participa en la memoria a largo plazo, la emoción y la conducta. [[K1 s. 192]]</p>
  </div>
  <div class="note plain" style="margin-top:12px"><b>Nota del Atlas.</b> El libro sitúa el área de Wernicke entre los lóbulos temporal y frontal; su ubicación clásica, en el hemisferio dominante, es la parte posterior de la circunvolución temporal superior. La corteza auditiva primaria tampoco está solo a la izquierda, sino en ambos lóbulos temporales.</div>
</section>

<section class="wrap blk ders-sec" id="d45-dien">
  <h2>Diencéfalo: tálamo e hipotálamo</h2>
  <p class="intro">El tálamo es la estación de relevo de la información sensitiva hacia la corteza; el hipotálamo regula las funciones autónomas y une el sistema nervioso con el endocrino. [[K1 s. 192–193]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>La vía sensitiva pasa por el tálamo; el olfato, no</h3></div>
    <div data-viz="f45_aktarim"></div>
    <p class="viz-cap" aria-live="polite"><b>Tacto.</b> La fibra aferente hace sinapsis en el núcleo talámico lateral y desde allí llega a la corteza somatosensorial primaria de la circunvolución poscentral. Elija un sentido y pulse «Reproducir». [[K1 s. 192]]</p>
    <p class="viz-foot">Esquema de la vía.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>Las estructuras mediales del tálamo intervienen en la percepción del dolor, la conciencia y la regulación del sueño. El núcleo geniculado lateral del metatálamo transmite a la corteza visual primaria la información visual del nervio óptico, y el núcleo geniculado medial transmite la información auditiva a la corteza auditiva primaria. Se piensa que el núcleo subtalámico, en el subtálamo, pertenece a los ganglios basales. [[K1 s. 192–193]]</p>
    <p>El hipotálamo controla la hipófisis, una gran glándula endocrina (capítulo 80); también participa en el apetito y la saciedad, el control de la sed y la osmolaridad, la termorregulación y el ritmo circadiano. [[K1 s. 193]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d45-sap">
  <h2>Tronco del encéfalo: mesencéfalo, protuberancia y bulbo</h2>
  <p class="intro">El tronco del encéfalo conecta los hemisferios con la médula espinal y el cerebelo; los centros más esenciales para la vida están en el bulbo. [[K1 s. 193]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Los tres niveles del tronco del encéfalo y su contenido</h3></div>
    <div data-viz="f45_sap"></div>
    <p class="viz-cap" aria-live="polite"><b>Mesencéfalo.</b> Conecta el rombencéfalo con los hemisferios; su acueducto de Silvio comunica el tercer ventrículo con el cuarto (capítulo 46). Toque un nivel. [[K1 s. 193]]</p>
    <p class="viz-foot">Vista anterior esquemática; la posición de los núcleos es aproximada.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>En el mesencéfalo están los núcleos de los nervios oculomotor (III) y troclear (IV) y los núcleos rojos, que llevan a la médula espinal las vías extrapiramidales procedentes del cerebelo y la corteza. La protuberancia («puente») conecta el cerebelo con el tronco del encéfalo y el bulbo con el mesencéfalo, y contiene los núcleos de los pares craneales V–VIII; los centros neumotáxico y apnéustico, parte del centro respiratorio, están en la unión protuberancia–bulbo. [[K1 s. 193]]</p>
    <p>El bulbo conecta el encéfalo con la médula espinal. La mayoría de las vías motoras descendentes del sistema piramidal se cruzan en las prominencias llamadas pirámides, y las fibras sensitivas ascendentes de la vía de la columna dorsal–lemnisco medial también se cruzan en el bulbo. Dependen del bulbo los centros respiratorio y vasomotor, el control extrínseco del corazón por el sistema nervioso autónomo y los reflejos estereotipados como el vómito, la deglución, el estornudo, la arcada y la tos. [[K1 s. 193]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d45-serebellum">
  <h2>Cerebelo: no inicia el movimiento, lo corrige</h2>
  <p class="intro">El cerebelo representa solo el 10% del volumen encefálico, pero contiene más del 50% de las neuronas; la corteza motora inicia el movimiento y el cerebelo lo hace fluido, coordinado y preciso. [[K1 s. 193]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>¿Qué lado afecta la lesión?</h3></div>
    <div data-viz="f45_capraz"></div>
    <p class="viz-cap" aria-live="polite"><b>Corteza motora derecha.</b> Como la vía piramidal se cruza al lado contrario en el bulbo, la lesión causa hemiplejía izquierda. Elija la ubicación de la lesión. [[K1 s. 193]]</p>
    <p class="viz-foot">Vista anterior esquemática; las vías están simplificadas.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>Con la experiencia, el cerebelo construye un «modelo de trabajo» del entorno y dirige el aprendizaje motor; por eso su lesión causa ataxia y alteración del aprendizaje motor, no parálisis. El vermis central asume el control motor y postural del tronco, y los dos hemisferios laterales, la coordinación de las extremidades. [[K1 s. 193]]</p>
    <p>A cada lado, tres pedúnculos llevan impulsos aferentes y eferentes entre el cerebelo y el tronco del encéfalo: según el libro, los pedúnculos superior y medio se unen a la protuberancia, y el inferior, al bulbo. [[K1 s. 193]]</p>
  </div>
  <div class="note plain" style="margin-top:12px"><b>Nota del Atlas.</b> El pedúnculo cerebeloso superior conecta el cerebelo con el mesencéfalo, no con la protuberancia; el que se une a la protuberancia es el pedúnculo medio.</div>
</section>

<section class="wrap blk ders-sec" id="d45-meninks">
  <h2>Meninges y espacios</h2>
  <p class="intro">Tres membranas cubren el encéfalo y la médula espinal, de fuera adentro: duramadre, aracnoides y piamadre. [[K1 s. 193–194]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Membranas y espacios en el cráneo y en la columna</h3></div>
    <div data-viz="f45_meninks"></div>
    <p class="viz-cap" aria-live="polite"><b>Encéfalo.</b> La duramadre tiene dos capas; los senos venosos durales discurren entre ellas. Toque una capa o pase a la médula espinal. [[K1 s. 194]]</p>
    <p class="viz-foot">Corte esquemático; los grosores no están a escala.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>La duramadre, gruesa, consta de una capa perióstica externa y una capa meníngea interna, y forma cuatro pliegues hacia el interior: la hoz del cerebro, que separa los hemisferios; el tentorio del cerebelo, que separa los lóbulos occipitales del cerebelo; la hoz del cerebelo, que bajo el tentorio separa los hemisferios cerebelosos; y el diafragma de la silla, un anillo que rodea la hipófisis en la silla turca. La aracnoides es una membrana fina de aspecto de telaraña; la piamadre es muy fina y rica en vasos, y se adhiere a la superficie del encéfalo y de la médula espinal. Al terminar la médula, la piamadre continúa como filum terminale y, junto con la duramadre, fija la médula espinal al cóccix. [[K1 s. 194]]</p>
    <p>Entre la duramadre y la aracnoides está el espacio subdural, un espacio virtual; en el espacio subaracnoideo, entre la aracnoides y la piamadre, se encuentra el líquido cefalorraquídeo (LCR). En la médula espinal, la duramadre está separada de los ligamentos amarillos y del periostio del cuerpo vertebral, los pedículos y las láminas por el espacio epidural (extradural); este contiene linfáticos, raíces nerviosas espinales, tejido conjuntivo laxo y el plexo venoso epidural, y se extiende desde la membrana sacrococcígea hasta el foramen magno. [[K1 s. 194]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d45-glia">
  <h2>Neuroglía: cuatro células de soporte</h2>
  <p class="intro">Cuatro tipos de células, es decir, la neuroglía, sostienen las neuronas del SNC; a diferencia de las neuronas, que no pueden proliferar, la neuroglía se divide durante toda la vida. [[K1 s. 194]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Las cuatro células gliales alrededor de la neurona</h3></div>
    <div data-viz="f45_glia"></div>
    <p class="viz-cap" aria-live="polite"><b>Astrocito.</b> Es la célula glial más abundante; une las neuronas con los vasos sanguíneos y forma la barrera hematoencefálica, que ofrece a la neurona un medio externo constante (capítulo 47). Toque una célula. [[K1 s. 194]]</p>
    <p class="viz-foot">Esquema.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>Los oligodendrocitos, como las células de Schwann periféricas, envuelven los axones con mielina, un aislante eléctrico (capítulo 52). Las células ependimarias forman el revestimiento epitelial de los ventrículos y del conducto central de la médula espinal. La microglía está formada por macrófagos especializados del SNC. [[K1 s. 194]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d45-willis">
  <h2>Irrigación arterial y polígono de Willis</h2>
  <p class="intro">El encéfalo se nutre de cuatro arterias: las dos carótidas internas (ACI) y las dos vertebrales; dos tercios de la sangre llegan por las ACI. Lo peculiar de la circulación cerebral es el polígono de Willis, que une estos vasos en la base. [[K1 s. 194]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Polígono de Willis: ocluya un vaso</h3></div>
    <div data-viz="f45_willis"></div>
    <p class="viz-cap" aria-live="polite"><b>Polígono completo.</b> Las ACI aportan sangre a la circulación anterior y el sistema vertebrobasilar a la posterior; la ACoA une las dos ACA y las ACoP unen las dos circulaciones. Toque un vaso para ocluirlo. [[K1 s. 194–195]]</p>
    <p class="viz-foot">Vista inferior esquemática; la suficiencia del flujo colateral es representativa.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>Las ACA son ramas de las ACI e irrigan la parte superior y medial de los hemisferios; la pequeña arteria comunicante anterior (ACoA) une las dos ACA. Las ACM nacen de las ACI e irrigan la cara lateral de los hemisferios. Las dos arterias vertebrales se unen para formar una sola arteria basilar, cuyas ramas irrigan el tronco del encéfalo. La arteria basilar se bifurca y da las ACP, que irrigan los lóbulos occipitales y la parte medial de los lóbulos temporales. Las arterias comunicantes posteriores (ACoP) unen a cada lado la ACP con la ACI. [[K1 s. 194]]</p>
    <p>Lo que irrigan las ACI (ACA, ACoA, ACM) es la circulación anterior; lo que irrigan las arterias vertebrales (arteria basilar, ACP, ACoP), la posterior. En teoría, el polígono debería aportar flujo colateral al vaso ocluido, pero con frecuencia es anatómicamente incompleto, y el ictus es la tercera causa de muerte en el Reino Unido. [[K1 s. 195–196]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d45-ven">
  <h2>Drenaje venoso</h2>
  <p class="intro">Las venas cerebrales se dividen en dos sistemas, superficial y profundo; la sangre desemboca finalmente en las dos venas yugulares internas. [[K1 s. 195]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Senos durales: canales sin válvulas que no colapsan</h3></div>
    <div data-viz="f45_ven"></div>
    <p class="viz-cap" aria-live="polite"><b>Flujo venoso.</b> La sangre de las venas superficiales y profundas pasa por los senos durales a las venas yugulares internas. Siga el flujo o abra la pared. [[K1 s. 195]]</p>
    <p class="viz-foot">Vista lateral esquemática; la posición de los senos es aproximada.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>El sistema superficial lo forman los senos venosos durales, entre las dos capas de la duramadre (sagital superior e inferior, cavernoso, transverso, sigmoide). Como están hechos de duramadre, carecen de válvulas y no colapsan; en parte por eso el riesgo de embolia gaseosa en neurocirugía es alto. El sistema profundo son las venas clásicas que drenan las estructuras profundas del encéfalo; se unen para formar la vena de Galeno, que según el libro desemboca en el seno sagital inferior. [[K1 s. 194–195]]</p>
  </div>
  <div class="note plain" style="margin-top:12px"><b>Nota del Atlas.</b> La vena de Galeno no desemboca en el seno sagital inferior; se une con él para formar el seno recto (sinus rectus), que desemboca en la confluencia de los senos.</div>
</section>

<section class="wrap blk ders-sec" id="d45-inme">
  <h2>Importancia clínica: ictus y clasificación de Bamford</h2>
  <p class="intro">La clasificación de Bamford divide el ictus isquémico en tres según la circulación afectada: circulación anterior, circulación posterior e infarto lacunar. [[K1 s. 195–196]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Circulación ocluida, zona de infarto y signos</h3></div>
    <div data-viz="f45_bamford"></div>
    <p class="viz-cap" aria-live="polite"><b>Infarto de la circulación anterior (ACI en la clasificación de Bamford).</b> Un trombo o un émbolo ocluye la circulación anterior y produce un infarto cortical extenso; el vaso más afectado es la ACM. Elija un tipo de ictus. [[K1 s. 195]]</p>
    <p class="viz-foot">Esquemático; las zonas de infarto son representativas.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>El infarto de la circulación anterior (total o parcial) afecta a las partes medial, superior y lateral de los hemisferios y da tres grupos de signos: debilidad contralateral si se afecta la corteza motora, hemianopsia homónima si se afecta el tracto óptico y alteración de funciones superiores, como disfasia o trastorno visuoespacial, según se afecte el lóbulo parietal dominante o el no dominante. [[K1 s. 195]]</p>
    <p>En el infarto de la circulación posterior, la oclusión vertebrobasilar produce disfunción cerebelosa (ataxia, nistagmo), parálisis de pares craneales o pérdida de conciencia por afectación del tronco del encéfalo, y hemianopsia homónima por afectación del lóbulo occipital. En el infarto lacunar se ocluye un vaso subcortical pequeño; como se afectan estructuras profundas por donde pasan axones motores o sensitivos, como el tálamo lateral o el brazo posterior de la cápsula interna, los signos (p. ej., hemiparesia motora) son desproporcionados al tamaño del infarto. No causa alteración de funciones superiores y su pronóstico es mucho mejor que el de los infartos de la circulación anterior o posterior. [[K1 s. 196]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d45-eeg">
  <h2>EEG: bandas de frecuencia y uso clínico</h2>
  <p class="intro">El electroencefalograma (EEG) registra la actividad eléctrica del encéfalo con 19 electrodos del cuero cabelludo; como el potencial de una sola neurona es demasiado pequeño para detectarlo desde el cuero cabelludo, lo que se registra es la despolarización sincrónica de grupos de neuronas. [[K1 s. 196]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Bandas del EEG y patrones clínicos</h3></div>
    <div data-viz="f45_eeg"></div>
    <p class="viz-cap" aria-live="polite"><b>Onda β (> 13 Hz).</b> Traza rápida y de baja amplitud de la vigilia. Elija una banda o un patrón clínico. [[K1 s. 196]]</p>
    <p class="viz-foot">Modelo: las trazas son sintéticas; los intervalos de frecuencia son del libro [[K1 s. 196]], las amplitudes son representativas.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>Es como el ECG, que registra la despolarización sincrónica de los miocitos de la aurícula y luego del ventrículo; pero la actividad del encéfalo es tan compleja que su interpretación es difícil. La actividad se clasifica por frecuencia: δ 0–4, θ 4–8, α 8–13, β &gt; 13 Hz. [[K1 s. 196]]</p>
    <p>Usos en anestesia: <b>diagnóstico de epilepsia</b> (actividad regular y sincrónica de las neuronas durante la crisis epiléptica; en cuidados intensivos, el estatus epiléptico no convulsivo es un diagnóstico diferencial importante en el paciente que no despierta al suspender la sedación), <b>diagnóstico de encefalopatía</b> (aumento progresivo de la actividad de onda lenta), <b>prueba complementaria en la muerte encefálica</b> (EEG isoeléctrico; no se exige en la ley del Reino Unido, pero en otros países se usa para confirmarla) y <b>profundidad anestésica</b> en quirófano y en cuidados intensivos (p. ej., brote-supresión en el coma barbitúrico). [[K1 s. 196]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d45-ssep">
  <h2>Potenciales evocados somatosensoriales (PESS)</h2>
  <p class="intro">La monitorización con PESS se usa en la cirugía espinal para reducir el riesgo de lesión medular; generalmente se aplica junto con los potenciales evocados motores. [[K1 s. 196]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Estímulo periférico, respuesta cortical</h3></div>
    <div data-viz="f45_ssep"></div>
    <p class="viz-cap" aria-live="polite"><b>Respuesta basal.</b> Se estimula un nervio periférico; la respuesta se recoge con electrodos del cuero cabelludo colocados sobre la corteza somatosensorial. Aplique el estímulo y luego aumente la tensión simulada sobre la médula espinal. [[K1 s. 196]]</p>
    <p class="viz-foot">Modelo: la forma de la onda y los números son representativos.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>Durante la cirugía espinal, la disminución de la amplitud de la señal de los PESS o la prolongación de su latencia sugiere daño neurológico. [[K1 s. 196]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d45-bis">
  <h2>Importancia clínica: profundidad anestésica y BIS</h2>
  <p class="intro">En la anestesia general, el EEG bruto pasa de la traza β rápida y de baja amplitud de la vigilia a un patrón δ lento y de gran amplitud. [[K1 s. 196]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Agente y dosis: EEG y valor del BIS</h3></div>
    <div data-viz="f45_bis"></div>
    <p class="viz-cap" aria-live="polite"><b>Propofol.</b> Al aumentar la dosis, el EEG se enlentece y el BIS desciende: hay una relación dosis–respuesta. Cambie el agente y la dosis. [[K1 s. 196]]</p>
    <p class="viz-foot">Modelo: las curvas son representativas; los valores 0, 100 y 40–60 son del libro [[K1 s. 196]].</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>El índice biespectral (BIS) intenta reducir el EEG, muy complejo, a un único número adimensional; su objetivo es ayudar a evaluar la profundidad anestésica y prevenir la conciencia intraoperatoria. El EEG frontal se convierte en un número entre 0 (sin actividad eléctrica en el encéfalo) y 100 (completamente despierto); para la cirugía se considera adecuado un valor de 40–60. [[K1 s. 196]]</p>
    <p>Problemas: el BIS muestra una relación dosis–respuesta con propofol, agentes inhalatorios y midazolam; pero el N₂O y los opioides, que en la clínica son sinérgicos, no modifican el número, y la ketamina aumenta la actividad del EEG y el BIS. Los estudios son contradictorios: en B-Aware, guiarse por el BIS redujo un 82% el riesgo de despertar intraoperatorio con recuerdo explícito; en B-Unaware no redujo el riesgo más que la monitorización de la concentración del anestésico volátil al final de la espiración. [[K1 s. 196–197]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d45-p1">
  <h2>En la Part I</h2>
  <p class="intro">Lo que se pregunta en MTF: el 15% del gasto cardiaco, las cinco regiones, la función de los lóbulos y el hemisferio dominante (izquierdo en el 97%), el relevo talámico y la excepción del olfato, las funciones del hipotálamo, los núcleos del tronco del encéfalo y la decusación en el bulbo, el 10%/50% del cerebelo y la ataxia ipsilateral, los pliegues de la duramadre y los espacios, los tipos de glía, el polígono de Willis y las circulaciones, las propiedades de los senos, los tipos de Bamford, las bandas del EEG y sus usos, los PESS, el BIS y sus estudios. Las preguntas siguientes se han escrito para este atlas.</p>
  <div class="viz"><div data-viz="mtf" data-q="fiz45-1"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="fiz45-2"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="fiz45-3"></div></div>
</section>

<section class="wrap blk ders-sec" id="d45-p2">
  <h2>En la Part II (SOE 1)</h2>
  <div class="card soe-soru"><span class="tag basic">Pregunta de apertura · ejemplo</span><p style="margin-top:10px;font-size:18px"><b>«¿Puede dibujar y explicar el polígono de Willis? ¿Qué ocurre si se ocluye un vaso y cuáles son los tipos de ictus isquémico y sus signos según la clasificación de Bamford?»</b></p><p class="small muted" style="margin-top:6px">Pregunta escrita para este atlas, similar a una apertura de SOE 1. Tiempo de preparación: 10 minutos.</p></div>
  <h3 style="margin:18px 0 10px">Esquema de respuesta</h3>
  <ol class="iskelet">
    <li><b>Introducción.</b> El encéfalo recibe el 15% del gasto cardiaco en reposo; se nutre de cuatro arterias: las dos ACI (dos tercios de la sangre) y las dos arterias vertebrales. [[K1 s. 192, 194]]</li>
    <li><b>Vasos del polígono.</b> ACA (rama de la ACI; parte superior y medial del hemisferio), ACoA, ACM (cara lateral), arteria basilar (unión de las dos vertebrales; tronco del encéfalo), ACP (bifurcación de la basilar; occipital y temporal medial), ACoP (ACP–ACI). [[K1 s. 194]]</li>
    <li><b>Circulación anterior y posterior.</b> ACA, ACoA y ACM son anteriores; basilar, ACP y ACoP, posteriores. [[K1 s. 195]]</li>
    <li><b>Colateral.</b> En teoría, el polígono aporta flujo colateral en la oclusión, pero con frecuencia es incompleto; el ictus es la tercera causa de muerte en el Reino Unido. [[K1 s. 196]]</li>
    <li><b>Infarto de la circulación anterior.</b> Total o parcial; con más frecuencia la ACM; infarto cortical extenso: debilidad contralateral, hemianopsia homónima, disfasia o trastorno visuoespacial. [[K1 s. 195]]</li>
    <li><b>POCI e infarto lacunar.</b> POCI: ataxia, nistagmo, parálisis de pares craneales o pérdida de conciencia, hemianopsia homónima. LACI: vaso subcortical pequeño, tálamo lateral o brazo posterior de la cápsula interna; signos desproporcionados (p. ej., hemiparesia motora), sin alteración de funciones superiores, mejor pronóstico. [[K1 s. 195–196]]</li>
  </ol>
  <div class="cols" style="margin-top:16px">
    <div class="note"><b>Dibuje.</b> La guía recomienda empezar la respuesta con un diagrama [[S6 s. 11]]. Dibuje en vista inferior un anillo hexagonal: delante, las dos ACA con la ACoA entre ellas; a los lados, las ACM que salen de las ACI; detrás, las ACP desde la bifurcación de la basilar; a ambos lados, las ACoP; añada abajo la unión de las dos arterias vertebrales para formar la basilar. Distinga con dos colores la circulación anterior y la posterior. [[K1 s. 194–195]]</div>
    <div class="note plain"><b>Posibles preguntas adicionales.</b> ¿Cómo es el drenaje venoso del encéfalo y por qué los senos son propensos a la embolia gaseosa? ¿Meninges y hematoma subdural? ¿Por qué la lesión cerebelosa da signos del mismo lado? ¿Bandas del EEG y su uso en anestesia? ¿Cuáles son las limitaciones del BIS? Todas las respuestas están en los apartados anteriores. [[K1 s. 193–197]]</div>
  </div>
</section>

<section class="wrap blk ders-sec" id="d45-ozet">
  <h2>Resumen</h2>
  <ul class="ozet">
    <li>El encéfalo recibe el 15% del gasto cardiaco; sus cinco regiones son telencéfalo, diencéfalo, mesencéfalo, cerebelo y rombencéfalo; el mesencéfalo, la protuberancia y el bulbo forman el tronco del encéfalo. [[K1 s. 192–193]]</li>
    <li>Lóbulo frontal: planificación y movimiento; parietal: integración sensitiva; temporal: audición, lenguaje y memoria; occipital: visión; hemisferio dominante (izquierdo en el 97%): estructura y orden; hemisferio no dominante: conciencia espacial. [[K1 s. 192]]</li>
    <li>El tálamo es la estación de relevo de los sentidos salvo el olfato, y el hipotálamo ejerce el control autónomo y endocrino; en el bulbo están la decusación piramidal, los centros vitales y los reflejos estereotipados. [[K1 s. 192–193]]</li>
    <li>El cerebelo corrige los movimientos y participa en el aprendizaje motor; su lesión causa ataxia del mismo lado, mientras que la lesión de la corteza motora causa hemiplejía del lado contrario. [[K1 s. 193]]</li>
    <li>Duramadre (cuatro pliegues), aracnoides, piamadre; el hematoma subdural procede de una vena puente y el LCR está en el espacio subaracnoideo; glía: astrocito, oligodendrocito, ependimocito, microglía. [[K1 s. 194]]</li>
    <li>El polígono de Willis une las dos ACI y el sistema vertebrobasilar, pero con frecuencia es incompleto; los senos durales carecen de válvulas y no colapsan (embolia gaseosa). [[K1 s. 194–196]]</li>
    <li>Bamford: infarto de la circulación anterior (con más frecuencia la ACM), POCI, infarto lacunar (signos desproporcionados, buen pronóstico). [[K1 s. 195–196]]</li>
    <li>Bandas del EEG: δ 0–4, θ 4–8, α 8–13, β &gt; 13 Hz; en los PESS, la caída de la amplitud o la prolongación de la latencia sugiere daño; el objetivo del BIS es 40–60, no refleja el N₂O ni los opioides y aumenta con la ketamina. [[K1 s. 196–197]]</li>
  </ul>
  <div data-viz="tamam" data-bolum="45"></div>
  <nav class="ders-gec" aria-label="Entre capítulos">
    <a href="#/dersler/fizyoloji/44">← Capítulo 44 · Estructura y función de la neurona</a>
    <a href="#/dersler/fizyoloji/ek45">Siguiente: Lección complementaria · EEG, potenciales evocados y sueño →</a>
  </nav>
</section>`,
};
