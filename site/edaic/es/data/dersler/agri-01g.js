VERI.sorular = VERI.sorular || {};
VERI.sorular['ag01g-1'] = {
  no: 1, kok: 'Faceta, raíz sacra y nervio pudendo', kagit: 'Paper B · Dolor', kaynak: '[[K7 s. 2056–2061]]',
  onermeler: [
    { t: 'La sensibilidad de una articulación facetaria procede de un solo nervio espinal.', d: false, n: 'A la articulación llegan las ramas mediales de al menos dos nervios espinales vecinos. [[K7 s. 2056]]' },
    { t: 'Se recomienda que el volumen total inyectado en la faceta sea idealmente inferior a 1 mL.', d: true, n: 'El objetivo del límite de volumen es no romper la pequeña cápsula articular. [[K7 s. 2058]]' },
    { t: 'Los nervios S5 y coccígeo salen por el hiato sacro.', d: true, n: 'Estos nervios pueden bloquearse con una inyección en el hiato. [[K7 s. 2059]]' },
    { t: 'El nervio pudendo pasa por la superficie de los ligamentos sacroespinoso y sacrotuberoso.', d: false, n: 'El nervio llega al periné entre estos dos ligamentos. [[K7 s. 2060]]' },
    { t: 'Durante el bloqueo del nervio pudendo también puede producirse un bloqueo involuntario del nervio ciático.', d: true, n: 'Las posibles complicaciones son el bloqueo ciático y la inyección intravascular. [[K7 s. 2061]]' }
  ]
};
VERI.sorular['ag01g-2'] = {
  no: 2, kok: 'Interpretación de la respuesta a un bloqueo simpático', kagit: 'Paper B · Dolor', kaynak: '[[K7 s. 2062–2065]]',
  onermeler: [
    { t: 'En la zona de un bloqueo simpático aislado se conserva la sensibilidad somática.', d: true, n: 'El flujo sanguíneo y la temperatura de la piel aumentan, mientras que la sensibilidad somática no cambia. [[K7 s. 2062]]' },
    { t: 'Los nervios de Kuntz siempre se bloquean con un bloqueo del ganglio estrellado.', d: false, n: 'Estas fibras, de origen T2–T3, se unen al plexo en la axila y pueden escapar al bloqueo del ganglio estrellado. [[K7 s. 2062]]' },
    { t: 'En el bloqueo del ganglio estrellado guiado por ecografía se prefiere C7 para evitar la punción de la arteria vertebral.', d: false, n: 'Por eso el libro prefiere el nivel C6. [[K7 s. 2064]]' },
    { t: 'Tras un bloqueo del ganglio estrellado pueden aparecer ptosis y miosis en el mismo lado.', d: true, n: 'Ambos hallazgos forman parte del síndrome de Horner. [[K7 s. 2064]]' },
    { t: 'En la ablación esplácnica por radiofrecuencia se recomienda tratar ambos lados el mismo día.', d: false, n: 'Por el riesgo de neumotórax se recomienda tratar el otro lado otro día. [[K7 s. 2065]]' }
  ]
};
VERI.sorular['ag01g-3'] = {
  no: 3, kok: 'Dianas abdominales y pélvicas', kagit: 'Paper B · Dolor', kaynak: '[[K7 s. 2065–2070]]',
  onermeler: [
    { t: 'La hipotensión postural tras el bloqueo celíaco se relaciona con la vasodilatación visceral.', d: true, n: 'La pérdida del tono simpático visceral puede causar vasodilatación y síntomas ortostáticos. [[K7 s. 2066]]' },
    { t: 'Durante un bloqueo simpático lumbar también puede afectarse el nervio genitofemoral.', d: true, n: 'La difusión al plexo lumbar puede bloquear sobre todo el nervio genitofemoral. [[K7 s. 2068]]' },
    { t: 'El abordaje transdiscal del plexo hipogástrico superior conlleva riesgo de discitis.', d: true, n: 'La discitis es el riesgo específico del abordaje que atraviesa el disco. [[K7 s. 2069]]' },
    { t: 'El ganglio impar se sitúa detrás del cóccix.', d: false, n: 'El punto de unión de los ganglios simpáticos más caudales suele estar justo delante del cóccix, en la línea media. [[K7 s. 2069]]' },
    { t: 'En el bloqueo del ganglio impar, atravesar el ligamento anococcígeo aumenta el riesgo de perforación rectal.', d: true, n: 'El libro señala que esta vía alternativa es más arriesgada para el recto. [[K7 s. 2070]]' }
  ]
};

// Seçili yolun açıklaması şemaya aktarılır. JavaScript kurulmadan önce yolların tümü okunabilir.
const AG01G_YOL = {
  faset: [
    ['Rama medial', 'Rama medial', 'Surco óseo', 'La rama medial cruza el borde superior de la apófisis transversa inferior y discurre por el surco entre la base de esta apófisis y la apófisis articular superior. [[K7 s. 2056]]'],
    ['Intraarticular', 'Espacio articular', 'Dentro de la cápsula', 'En decúbito prono, la fluoroscopia oblicua muestra el espacio articular; antes del anestésico local puede inyectarse contraste radiopaco para confirmar la posición de la aguja dentro de la articulación. [[K7 s. 2058]]'],
    ['Respuesta diagnóstica', 'Menos dolor', 'Candidato a ablación', 'Si el dolor mejora con un bloqueo diagnóstico de la rama medial, puede considerarse la ablación por radiofrecuencia; la necesidad de un segundo bloqueo de confirmación previo es controvertida. [[K7 s. 2059]]']
  ],
  tonus: [
    ['Piel', 'Pérdida de tono', 'Calentamiento', 'En un bloqueo simpático aislado aumentan el flujo sanguíneo y la temperatura de la piel, mientras que la sensibilidad somática de la misma zona se conserva. [[K7 s. 2062]]'],
    ['Conductancia', 'Estímulo doloroso', 'Pérdida del reflejo', 'La pérdida de la respuesta normal de conductancia cutánea ante un estímulo doloroso, es decir, del reflejo simpaticogalvánico, apoya la existencia de bloqueo simpático. [[K7 s. 2062]]'],
    ['Sudoración', 'Estímulo doloroso', 'Sin respuesta sudoral', 'La pérdida de la respuesta sudoral tras el estímulo puede investigarse con la prueba de la ninhidrina, del azul de cobalto o del almidón. [[K7 s. 2062]]']
  ],
  stellat: [
    ['Paratraqueal', 'Contacto óseo', 'Retirada', 'Cuando la aguja toca la apófisis transversa se retira 2–3 mm; tras la aspiración en dos planos se administra una dosis de prueba de 1 mL. [[K7 s. 2063]]'],
    ['Ecografía', 'Aspiración negativa', 'Difusión en el plano', 'Si la aspiración es negativa, con 1 mL de anestésico local se comprueba si hay inyección intravascular o subaracnoidea y si el anestésico se difunde en el plano previsto; después pueden administrarse otros 4–5 mL. [[K7 s. 2064]]'],
    ['Respuesta clínica', 'Mismo lado', 'Brazo más caliente', 'Si la aguja está bien colocada, en poco tiempo suele aumentar la temperatura cutánea del brazo del mismo lado y aparece el síndrome de Horner. [[K7 s. 2064]]']
  ],
  toraks: [
    ['Cadena torácica', 'Ganglio torácico', 'Riesgo de neumotórax', 'Los ganglios están justo lateralmente a los cuerpos vertebrales y por delante de las raíces de los nervios espinales; por el riesgo considerable de neumotórax, este bloqueo no suele emplearse. [[K7 s. 2064]]'],
    ['Nervio esplácnico', 'Siete ganglios inferiores', 'Ganglios celíacos', 'A cada lado, los nervios esplácnicos mayor, menor y mínimo, que nacen de los siete ganglios simpáticos torácicos inferiores, descienden a lo largo de los cuerpos vertebrales hasta los ganglios celíacos. [[K7 s. 2064]]'],
    ['Si el dolor disminuye', 'Beneficio del primer bloqueo', '¿Analgesia más prolongada?', 'En el paciente que responde al primer bloqueo, la ablación esplácnica por radiofrecuencia en T11 y T12 puede dar una analgesia más prolongada. [[K7 s. 2065]]']
  ],
  colyak: [
    ['Radiografía lateral', 'Cuerpo de L1', 'Anterior al cuerpo', 'La aguja pasa por el borde inferior de la duodécima costilla; en la radiografía lateral la punta debe verse por delante del cuerpo vertebral de L1. [[K7 s. 2065]]'],
    ['Radiografía AP', 'Proyección de L1', 'Cerca de la línea media', 'En la imagen anteroposterior la punta debe proyectarse sobre el mismo cuerpo vertebral y estar cerca de la línea media. [[K7 s. 2065]]'],
    ['Corte de TC', 'Entre las dos arterias', 'Anterolateral a la aorta', 'Con guía por tomografía computarizada, la punta debe quedar en posición anterolateral respecto a la aorta, a un nivel comprendido entre el tronco celíaco y la arteria mesentérica superior. [[K7 s. 2065]]']
  ],
  yayilim: [
    ['Vaina dural', 'Espacio subaracnoideo', 'Bloqueo subaracnoideo', 'En el abordaje de la rama medial, si la inyección se hace dentro de la vaina dural, el fármaco llega al espacio subaracnoideo; el bloqueo resultante no es el efecto buscado para valorar la respuesta diagnóstica de la articulación facetaria. [[K7 s. 2058]]'],
    ['Raíz espinal', 'Mismo nivel', 'Bloqueo motor y sensitivo', 'Si tras el procedimiento hay bloqueo motor y sensitivo en el mismo nivel espinal, considere que la inyección se hizo cerca de la raíz nerviosa. [[K7 s. 2058]]'],
    ['Cápsula articular', 'Aumento de volumen', 'Rotura de la cápsula', 'El volumen normal del espacio articular es pequeño; incluso en una inyección intraarticular bien colocada, la cápsula puede romperse si el volumen aumenta. [[K7 s. 2058]]']
  ],
  celyanetki: [
    ['Mareo', 'Bloqueo simpático', 'Vasodilatación', 'El mareo o el síncope al ponerse de pie sugieren hipotensión postural; por eso, antes del bloqueo celíaco se asegura una hidratación adecuada con líquidos intravenosos. [[K7 s. 2066]]'],
    ['Diarrea', 'Efecto parasimpático', 'Mayor motilidad', 'Al interpretar los síntomas intestinales, recuerde que, al bloquearse la cadena simpática, la actividad parasimpática puede quedar relativamente sin oposición; este cambio de equilibrio puede aumentar la motilidad y causar diarrea. [[K7 s. 2066]]'],
    ['Paraplejía', 'Afectación arterial', 'Espasmo o lesión', 'El mecanismo que el libro indica para la rara paraplejía tras el bloqueo celíaco es el espasmo de la arteria de Adamkiewicz o su lesión directa. [[K7 s. 2066]]']
  ],
  hipogastrik: [
    ['Entrada', 'Espacio L4–L5', 'Unos 7 cm lateral', 'Primero determine el nivel de entrada con el paciente en decúbito prono: la aguja de 15 cm se introduce a unos 7 cm en sentido lateral respecto al espacio L4–L5. [[K7 s. 2069]]'],
    ['Dirección', 'Apófisis transversa de L5', 'Medial y caudal', 'Siga la dirección de la aguja con fluoroscopia o ecografía; la aguja pasa junto a la apófisis transversa de L5 hasta quedar por delante del disco L5–S1. [[K7 s. 2069]]'],
    ['Confirmación', 'Espacio retroperitoneal', 'Confirmación con contraste', 'En la imagen anteroposterior, la distancia entre la punta y los cuerpos vertebrales no debe superar 1 cm; con contraste, la fluoroscopia muestra la posición retroperitoneal. [[K7 s. 2069]]'],
    ['Inyección', 'Posición confirmada', '8–10 mL', 'Una vez confirmada la posición se inyectan 8–10 mL de anestésico local; la vía transdiscal, que puede elegirse como alternativa, conlleva además riesgo de discitis. [[K7 s. 2069]]']
  ],
  pelvis: [
    ['Cadena lumbar', 'Pelvis o pierna', 'Simpático lumbar', 'El bloqueo simpático lumbar puede considerarse en procesos dolorosos de la pelvis o de las extremidades inferiores y en algunos pacientes con enfermedad vascular periférica. [[K7 s. 2067]]'],
    ['Vísceras pélvicas', 'Epidural sin efecto', 'Hipogástrico superior', 'En el dolor pélvico que no cede con una epidural lumbar o caudal, el bloqueo del plexo hipogástrico superior puede dirigirse a las fibras sensitivas viscerales que no pasan por la porción inferior de la médula espinal. [[K7 s. 2068]]'],
    ['Periné', 'Dolor visceral', 'Ganglio impar', 'El dolor visceral del periné o el dolor mantenido por actividad simpática responde al bloqueo del ganglio impar. [[K7 s. 2069]]']
  ]
};
const AG01G_RESIM = {
  faset: {
    resim:'../img/agri/01g-faset.webp',
    baslik:'Diana ósea del bloqueo de la rama medial lumbar', boy:683,
    giris:'La aguja dirigida a la rama medial se orienta a la unión entre la base de la apófisis transversa y la apófisis articular superior. [[K7 s. 2056–2057]]',
    noktalar:[
      [810,340,'Apófisis transversa','La rama medial cruza el borde superior de la apófisis transversa de la vértebra inferior. [[K7 s. 2056]]'],
      [619,230,'Apófisis articular superior','Entre la apófisis articular superior y la base de la apófisis transversa se encuentra el surco óseo por el que discurre la rama medial. [[K7 s. 2056]]'],
      [658,313,'Objetivo de la punta','Para el bloqueo de la rama medial, la aguja se avanza hacia delante, hasta la unión de las dos apófisis. [[K7 s. 2057]]'],
      [462,547,'Apófisis espinosa','Esta apófisis de la línea media es la referencia del punto de entrada en el nivel lumbar elegido; la aguja se introduce 3–4 cm lateralmente a esta apófisis. [[K7 s. 2057]]']
    ]
  },
  sakrum: {
    resim:'../img/agri/01g-sakrum.webp',
    baslik:'Cara posterior del sacro', boy:1121,
    giris:'Se pueden bloquear las raíces sacras por los forámenes sacros posteriores y los nervios S5 y coccígeo mediante una inyección en el hiato. [[K7 s. 2059]]',
    noktalar:[
      [356,274,'Primer foramen sacro posterior','El bloqueo de la raíz S1 puede usarse para investigar el papel de esta raíz en el dolor lumbar. [[K7 s. 2059]]'],
      [508,797,'Hiato sacro','Por esta abertura, la más baja del canal sacro, salen los nervios S5 y coccígeo. [[K7 s. 2059]]'],
      [590,844,'Asta sacra','La línea en la que se buscan los forámenes pasa 1,5 cm lateral al asta sacra del mismo lado. [[K7 s. 2059]]'],
      [506,975,'Cóccix','El ganglio impar suele situarse justo delante del cóccix, en la línea media. [[K7 s. 2069]]']
    ]
  },
  litotomi: {
    resim:'../img/agri/01g-litotomi.webp',
    baslik:'Litotomía para el bloqueo pudendo', boy:512,
    giris:'El abordaje transperineal del nervio pudendo suele hacerse en litotomía y el abordaje posterior, en decúbito prono. [[K7 s. 2060]]',
    noktalar:[
      [302,148,'Posición del tronco','Para la entrada transperineal se usa la posición de litotomía aquí mostrada. [[K7 s. 2060]]'],
      [499,197,'Pelvis','En este abordaje, la referencia ósea palpada es la espina ciática; la aguja se dirige a la inserción del ligamento sacroespinoso, justo por detrás de la espina. [[K7 s. 2060]]']
    ]
  }
};
function ag01gOkuma(ad) {
  const resim = AG01G_RESIM[ad === 'fasetkemik' ? 'faset' : ad];
  if (ad !== 'faset' && resim) return [resim.giris, ...resim.noktalar.map(n => n[3])];
  return AG01G_YOL[ad].map(y => y[3]);
}
const ag01gSekil = (ad, baslik) => {
  const okumalar = ag01gOkuma(ad);
  const liste = AG01G_YOL[ad] ? '<ul>' + okumalar.map(m => '<li>' + m + '</li>').join('') + '</ul>' : '';
  const yedek = liste ? '' : okumalar.map(m => '<p>' + m + '</p>').join('');
  return liste + `<div class="viz"><div class="viz-head"><h3>${baslik}</h3></div><div data-viz="ag01g_${ad}">${yedek}</div><p class="viz-cap" aria-live="polite"></p></div>`;
};
const AG01G_NAV = [
  ['faset','Faceta'], ['sakral','Transacro'], ['pudendal','Pudendo'], ['tonus','Respuesta simpática'],
  ['stellat','Estrellado'], ['toraks','Torácico y esplácnico'], ['colyak','Celíaco'], ['pelvis','Dianas pélvicas'],
  ['p1','Part I'], ['p2','Part II'], ['ozet','Resumen']
];
SAYFALAR['dersler/agri/01g'] = {
  grup: 'dersler', eyebrow: 'Dolor · Capítulo 1 · Lección 01g',
  baslik: 'Bloqueos de la rama medial, transacro, pudendo y simpáticos',
  lede: 'En el dolor perineal, ¿qué hallazgo orienta al nervio pudendo y qué tipo de dolor orienta al ganglio impar? ¿Cómo comprobaría el efecto de un bloqueo simpático examinando también la sensibilidad somática?',
  html: `
<nav class="wrap ders-nav" aria-label="En esta lección">${AG01G_NAV.map(([id,ad]) => '<button type="button" data-scroll="ag01g-'+id+'">'+ad+'</button>').join('')}</nav>
<section class="wrap blk ders-sec" id="ag01g-faset">
<h2>¿Articulación facetaria o rama medial?</h2>
<p class="intro">En el dolor lumbar, el bloqueo diagnóstico ayuda a valorar en qué medida contribuye al dolor la enfermedad de la articulación facetaria (cigapofisaria) lumbar. [[K7 s. 2055]]</p>
${ag01gSekil('faset','Dos ramas mediales que llegan a una articulación facetaria')}
<p>Pueden hacerse inyecciones diagnósticas y, posiblemente, terapéuticas en las articulaciones facetarias cervicales, torácicas y lumbares. [[K7 s. 2055]] Cada articulación está inervada por ramas mediales que se desprenden de las ramas posteriores primarias de los nervios espinales situados por encima y por debajo, es decir, por al menos dos nervios vecinos. [[K7 s. 2056]]</p>
<ul>
<li><b>Rama medial lumbar.</b> Bajo fluoroscopia se coloca al paciente en decúbito prono; la proyección posteroanterior facilita la visualización de la columna lumbar. [[K7 s. 2056–2057]] En el nivel elegido, una aguja de 22 G y 10 cm entra 3–4 cm lateral a la apófisis espinosa y se dirige hacia delante, a la unión de la apófisis transversa con la apófisis articular superior. [[K7 s. 2057]] Las relaciones de la diana ósea pueden compararse en las vistas posterior y oblicua posterior de 30°. [[K7 s. 2056]] El libro muestra el bloqueo de la rama medial lumbar izquierda en la vista fluoroscópica oblicua. [[K7 s. 2058]]</li>
<li><b>Rama medial cervical.</b> En los procedimientos cervicales también puede usarse la posición lateral. [[K7 s. 2056]] Además de la imagen anteroposterior, en la lateral se distingue la silueta trapezoidal con estrechamiento central de los pilares articulares de C4, C5 y C6; las agujas espinales pueden avanzarse para tocar la rama medial en cada nivel. [[K7 s. 2058]]</li>
<li><b>Inyección intraarticular.</b> Al anestésico local se suele añadir un corticoide; también puede usarse el anestésico local solo. [[K7 s. 2055]] [[K7 s. 2058]] Para evitar la rotura de la pequeña cápsula articular, el volumen total se mantiene idealmente por debajo de 1 mL. [[K7 s. 2058]]</li>
<li><b>Difusión no deseada.</b> La inyección dentro de la vaina dural produce un bloqueo subaracnoideo, mientras que la inyección cerca de la raíz del nervio espinal produce un bloqueo motor y sensitivo en ese nivel. [[K7 s. 2058]]</li>
<li><b>Corticoide antes o después de la ablación.</b> Para reducir, en teoría, la posibilidad de neuritis tras el procedimiento, puede considerarse inyectar un corticoide antes o después de la ablación. [[K7 s. 2059]]</li>
</ul>
${ag01gSekil('fasetkemik','Localice la punta de la aguja en la vértebra lumbar')}
${ag01gSekil('yayilim','Volumen intraarticular y tensión de la cápsula')}
</section>
<section class="wrap blk ders-sec" id="ag01g-sakral">
<h2>¿Qué salida se busca en el bloqueo transacro?</h2>
<p class="intro">El bloqueo transacro puede usarse en el diagnóstico y el tratamiento del dolor pélvico y perineal; bloquear la raíz S1 por separado ayuda a valorar su contribución al dolor lumbar. [[K7 s. 2059]]</p>
${ag01gSekil('sakrum','Forámenes sacros posteriores y hiato')}
<p>Por el canal sacro descienden cinco pares de nervios espinales sacros y un par de nervios coccígeos; cada nervio sale por la abertura de su propio nivel. [[K7 s. 2059]] La vía de salida común de S5 y de los nervios coccígeos es el hiato sacro, y estos nervios pueden bloquearse con una inyección en el hiato. [[K7 s. 2059]]</p>
<ol><li>Con el paciente en decúbito prono, tome como referencia la espina ilíaca posterosuperior y el asta sacra del mismo lado. [[K7 s. 2059]]</li>
<li>A lo largo de la línea imaginaria que pasa 1,5 cm medial a la primera referencia y 1,5 cm lateral a la segunda, localice los forámenes con la aguja. [[K7 s. 2059]]</li>
<li>La raíz S1 suele estar sobre esta línea, 1,5 cm por encima del nivel de la espina ilíaca posterosuperior. [[K7 s. 2059]] La aguja debe entrar en el foramen sacro posterior, y esta entrada suele producir parestesia. [[K7 s. 2059]]</li></ol>
<p><b>Riesgo.</b> La lesión nerviosa y la inyección intravascular son infrecuentes. [[K7 s. 2060]]</p>
<details class="ag01g-yokla"><summary>¿Las tres distancias descritas para S1 se miden en la misma dirección?</summary><p>Primero establezca la línea de búsqueda: sitúe un extremo medial a la espina ilíaca y el otro lateral al asta sacra. [[K7 s. 2059]] La tercera medida es hacia arriba sobre esta línea; el nivel de la raíz S1 suele quedar 1,5 cm por encima de la altura de la espina ilíaca. [[K7 s. 2059]]</p></details></section>
<section class="wrap blk ders-sec" id="ag01g-pudendal">
<h2>Sensibilidad somática perineal y nervio pudendo</h2>
<p class="intro">Al valorar el dolor somatosensitivo del periné, la diana es el nervio pudendo; este nervio, de origen S2–S4, llega al periné entre los ligamentos sacroespinoso y sacrotuberoso. [[K7 s. 2060]]</p>
${ag01gSekil('litotomi','Posición del paciente en el abordaje transperineal')}
<ul><li><b>Vía transperineal.</b> Se realiza generalmente en litotomía; la espina ciática puede localizarse por palpación rectal o vaginal. [[K7 s. 2060]] El anestésico se inyecta por vía percutánea en la inserción del ligamento sacroespinoso, justo por detrás de la espina ciática. [[K7 s. 2060]]</li>
<li><b>Vía posterior.</b> Como alternativa, se coloca al paciente en decúbito prono y se dirige una aguja de 22 G a la base de la espina ciática. [[K7 s. 2060–2061]]</li>
<li><b>Información al paciente.</b> Se le explica que tras el procedimiento puede haber entumecimiento de la zona genital durante unas horas. [[K7 s. 2061]] El bloqueo ciático no deseado y la inyección intravascular son posibles complicaciones. [[K7 s. 2061]]</li></ul>
<details class="ag01g-yokla"><summary>¿Cómo varía la diana según la naturaleza del dolor perineal?</summary><p>El problema que se valora con el bloqueo pudendo es el dolor somatosensitivo del periné, y la diana es un nervio periférico relacionado con la espina ciática. [[K7 s. 2060]] Si en la misma zona el dolor es visceral o se mantiene por la actividad simpática, la diana puede ser el ganglio impar, más medial, delante del cóccix. [[K7 s. 2069]]</p></details></section>
<section class="wrap blk ders-sec" id="ag01g-tonus">
<h2>¿Cómo se reconoce un bloqueo simpático aislado?</h2>
<p class="intro">Con bloqueos intratecales, epidurales o paravertebrales se llega a las fibras simpáticas, pero estos abordajes suelen afectar también a las fibras somáticas. [[K7 s. 2061]]</p>
${ag01gSekil('tonus','Tono simpático y flujo sanguíneo cutáneo')}
<p>El bloqueo selectivo de las fibras simpáticas puede servir para investigar el papel del sistema simpático en la persistencia del dolor y, en algunos pacientes, para dar un alivio prolongado. [[K7 s. 2061–2062]] Para la distribución general de las vías simpáticas, véase la lección <a href="#/dersler/anatomi/05">Sistema nervioso autónomo</a>.</p>
<p><b>Indicaciones frecuentes.</b> Entre ellas están la distrofia simpática refleja, el dolor visceral, la neuralgia herpética aguda, el dolor posherpético y la enfermedad vascular periférica. [[K7 s. 2062]]</p>
<details class="ag01g-yokla"><summary>¿Por qué se valoran juntas la temperatura de la piel y la sensibilidad somática?</summary><p>El aumento de temperatura concuerda con la pérdida del tono simpático; si además se conserva la sensibilidad somática en esa zona, los hallazgos apoyan el diagnóstico de bloqueo simpático aislado. [[K7 s. 2062]] Los abordajes intratecal, epidural y paravertebral, en cambio, suelen afectar a ambos grupos de fibras a la vez. [[K7 s. 2061]]</p></details></section>
<section class="wrap blk ders-sec" id="ag01g-stellat">
<h2>Bloqueo del ganglio cervicotorácico (estrellado)</h2>
<p class="intro">El bloqueo del ganglio estrellado, usado en el dolor de cabeza, cuello, brazo y parte superior del tórax, suele afectar a todos los ganglios cervicales y a los ganglios torácicos superiores; con volúmenes mayores, el bloqueo llega con frecuencia hasta T5. [[K7 s. 2062]]</p>
${ag01gSekil('stellat','Hallazgos oculares tras el bloqueo del ganglio estrellado')}
<h3>¿De dónde vienen las fibras simpáticas del brazo?</h3>
<p>Las fibras simpáticas de la cabeza, el cuello y la mayor parte del brazo proceden de cuatro ganglios cervicales; el mayor, el ganglio estrellado, suele formarse por la fusión del ganglio cervical inferior y el primer ganglio torácico. [[K7 s. 2062]] Los cinco ganglios torácicos superiores dan fibras simpáticas a todos los órganos intratorácicos y, a través de T1, a una parte del brazo. [[K7 s. 2062]]</p>
<p>En algunas personas, los nervios de Kuntz, que siguen un trayecto separado desde T2–T3, se unen al plexo braquial en la parte superior de la axila; el bloqueo del ganglio estrellado puede no alcanzar estas fibras, mientras que el bloqueo axilar sí las abarca. [[K7 s. 2062]] Para el abordaje axilar, véase la lección <a href="#/dersler/klinik/23b">Bloqueos del plexo braquial</a>.</p>
<p><b>Relaciones.</b> El ganglio está detrás del origen de la arteria vertebral en la arteria subclavia, por delante del músculo largo del cuello y de la primera costilla. [[K7 s. 2062]] Se encuentra medial a los músculos escalenos y anterolateral a la fascia prevertebral. [[K7 s. 2062]]</p>
<p><b>Otros usos.</b> El bloqueo del ganglio estrellado también se ha aplicado en el trastorno de estrés postraumático, en los síntomas vasomotores intensos de la menopausia, en las enfermedades vasoespásticas de la extremidad superior y en la taquicardia ventricular refractaria. [[K7 s. 2062]]</p>
<h3>Relacione la vía de la aguja y el volumen de inyección</h3>
<div class="ag01g-kartlar">
<article class="card"><h4>Vía paratraqueal</h4>
<p>Se usa con más frecuencia el abordaje paratraqueal; también es posible la entrada oblicua o posterior. [[K7 s. 2063]] Con la cabeza en extensión, el músculo esternocleidomastoideo y la vaina carotídea se desplazan lateralmente con la mano libre. [[K7 s. 2063]]</p>
<p>La entrada está en el borde medial del músculo, justo por debajo del cartílago cricoides, a nivel de la apófisis transversa de C6 (tubérculo de Chassaignac) o de C7 (3–5 cm por encima de la clavícula). [[K7 s. 2063]] El libro describe una aguja de 22 G y 4–5 cm. [[K7 s. 2063]]</p>
<p>La dosis de prueba sirve para detectar una posible inyección en la arteria vertebral o subclavia o el paso al espacio subaracnoideo a través de la vaina dural; el volumen total de anestésico local puede ser de 5–10 mL. [[K7 s. 2063]] La fluoroscopia o la ecografía, al mostrar la anatomía, pueden reducir el riesgo de inyección intravascular no deseada. [[K7 s. 2063]]</p></article>
<article class="card"><h4>Guiado por ecografía</h4>
<p>Se coloca al paciente en decúbito supino, con el cuello en extensión y la cabeza girada al lado contrario. [[K7 s. 2063]] Se coloca una sonda lineal transversal sobre el cricoides y se desliza lateralmente hasta ver juntos el tubérculo de C6, la arteria carótida vecina, la vena yugular interna y el músculo largo del cuello. [[K7 s. 2063]]</p>
<p>Una aguja de 22 G y 4–5 cm se avanza en el plano de la imagen, de lateral a medial, hacia el plano medial al tubérculo y por delante de la fascia prevertebral. [[K7 s. 2063–2064]] Se prefiere C6 porque en C7 existe riesgo de puncionar la arteria vertebral. [[K7 s. 2064]]</p></article></div>
<ul><li><b>Signos de Horner.</b> En el lado del bloqueo pueden verse ptosis, miosis, enoftalmos, congestión nasal y pérdida de sudoración en la cara y el cuello. [[K7 s. 2064]]</li>
<li><b>Difusión y punción.</b> Pueden producirse inyección intravascular o subaracnoidea, anestesia epidural, bloqueo del plexo braquial, hematoma y neumotórax; la frecuencia de neumotórax puede ser máxima con el abordaje posterior. [[K7 s. 2064]]</li>
<li><b>Ronquera e infección.</b> El bloqueo del nervio laríngeo recurrente puede causar ronquera; sobre todo con la entrada por la izquierda, la punción del esófago puede ir seguida, rara vez, de osteomielitis o mediastinitis. [[K7 s. 2064]]</li></ul>
<details class="ag01g-yokla"><summary>¿Cómo deben leerse los volúmenes indicados en los dos abordajes?</summary><p>En la descripción paratraqueal se habla de una dosis de prueba de 1 mL, y el valor de 5–10 mL indica el volumen total de anestésico local. [[K7 s. 2063]] En la descripción ecográfica, tras la aspiración negativa se busca con 1 mL la difusión en el plano esperado; 4–5 mL es el volumen adicional que puede darse después. [[K7 s. 2064]]</p></details></section>
<section class="wrap blk ders-sec" id="ag01g-toraks">
<h2>Cadena torácica y nervios esplácnicos</h2>
<p class="intro">El bloqueo esplácnico puede preferirse al bloqueo del plexo celíaco porque requiere menos anestésico y afecta menos a la cadena simpática lumbar. [[K7 s. 2064]]</p>
${ag01gSekil('toraks','De la cadena torácica a los ganglios celíacos')}
<ul><li><b>Entrada y volumen.</b> La aguja entra 6–7 cm lateral a la línea media, a la altura del extremo inferior de la apófisis espinosa de T11, y se avanza bajo fluoroscopia hasta la cara anterolateral de T12. [[K7 s. 2065]] Se administran 10 mL de anestésico local a cada lado. [[K7 s. 2065]]</li>
<li><b>Pleura y estructuras vecinas.</b> Para evitar el neumotórax, la aguja se mantiene siempre en contacto con el cuerpo vertebral. [[K7 s. 2065]] Puede producirse hipotensión; a la derecha puede lesionarse la vena ácigos y a la izquierda, la vena hemiácigos y el conducto torácico. [[K7 s. 2065]]</li>
<li><b>Procedimiento posterior.</b> Si el dolor disminuye, el bloqueo puede repetirse para valorar si el alivio se debe al efecto placebo. [[K7 s. 2065]] En la ablación, por el riesgo de neumotórax, se recomienda tratar primero un lado y dejar el otro para otro día. [[K7 s. 2065]]</li></ul>
<details class="ag01g-yokla"><summary>¿Cuál es el motivo de hacer el procedimiento en dos días distintos?</summary><p>La decisión de repetir el bloqueo diagnóstico sirve para valorar si el alivio se debe al efecto placebo. [[K7 s. 2065]] El motivo de la recomendación de realizar la ablación por radiofrecuencia de cada lado en días distintos es el riesgo de neumotórax. [[K7 s. 2065]]</p></details></section>
<section class="wrap blk ders-sec" id="ag01g-colyak">
<h2>Bloqueo del plexo celíaco</h2>
<p class="intro">El bloqueo del plexo celíaco está indicado en el dolor originado en los órganos intraabdominales, en especial el dolor visceral por cáncer. [[K7 s. 2065]]</p>
${ag01gSekil('colyak','¿Dónde buscar la punta de la aguja al cambiar la imagen?')}
<p>Los ganglios celíacos, cuyo número varía entre uno y cinco, también tienen forma y posición variables. [[K7 s. 2065]] Suelen agruparse a nivel del cuerpo de L1, detrás del páncreas; los de la derecha están detrás de la vena cava y los de la izquierda, justo lateralmente a la aorta. [[K7 s. 2065]]</p>
<p><b>Abordaje posterior.</b> Con el paciente en decúbito prono, se entra con una aguja de 22 G y 15 cm, a nivel del borde inferior de la apófisis espinosa de L1, 7–8 cm lateral a la línea media. [[K7 s. 2065]] Cada aguja se avanza con fluoroscopia hacia la línea media; el libro describe 15–20 mL de anestésico local para la inyección. [[K7 s. 2065]]</p>
<p><b>Opciones de abordaje.</b> Pueden usarse las vías posteriores retrocrural, anterocrural o transaórtica y el abordaje anterior; las opciones de imagen son la fluoroscopia, la tomografía computarizada y la ecografía. [[K7 s. 2066]]</p>
<ul><li><b>Mareo al ponerse de pie.</b> La complicación más frecuente es la hipotensión postural debida al bloqueo simpático visceral y a la vasodilatación. [[K7 s. 2066]] Antes del bloqueo se administran suficientes líquidos intravenosos y se toman medidas para reducir el riesgo de mareo ortostático o síncope. [[K7 s. 2066]]</li>
<li><b>Inyección intravascular.</b> La inyección en la vena cava tiene más probabilidad de causar una reacción sistémica grave que la inyección en la aorta. [[K7 s. 2066]]</li>
<li><b>Otras lesiones.</b> Con menor frecuencia pueden aparecer neumotórax, hemorragia retroperitoneal, lesión renal o pancreática y disfunción sexual. [[K7 s. 2066]] El espasmo o la lesión de la arteria de Adamkiewicz puede causar, rara vez, paraplejía. [[K7 s. 2066]]</li>
<li><b>Intestino y espalda.</b> Con el bloqueo de la cadena simpática, la actividad parasimpática puede quedar relativamente predominante; los movimientos intestinales pueden aumentar y producirse diarrea. [[K7 s. 2066]] El dolor de espalda también es un efecto secundario frecuente. [[K7 s. 2066]]</li></ul>
${ag01gSekil('celyanetki','Movimiento intestinal tras el bloqueo celíaco')}
</section>
<section class="wrap blk ders-sec" id="ag01g-pelvis">
<h2>Elección de la diana según el origen del dolor pélvico</h2>
<p class="intro">La cadena lumbar da fibras simpáticas al plexo pélvico; el plexo hipogástrico superior también lleva las fibras sensitivas viscerales de los órganos pélvicos. [[K7 s. 2067–2068]]</p>
${ag01gSekil('pelvis','Referencias óseas de las dianas pélvicas')}
<h3>Cadena simpática lumbar</h3>
<p>A continuación de la cadena torácica hay de tres a cinco ganglios lumbares, que envían fibras al plexo y a los ganglios pélvicos. [[K7 s. 2067]] En comparación con los ganglios torácicos, están más anteromediales a los cuerpos vertebrales, por delante del músculo psoas y su fascia. [[K7 s. 2067]] La cadena suele estar detrás de la vena cava a la derecha y justo lateralmente a la aorta a la izquierda. [[K7 s. 2067]]</p>
<ul><li><b>Técnica de una sola aguja.</b> Se realiza con más frecuencia a la derecha o a la izquierda de L3, con el paciente en decúbito prono o lateral. [[K7 s. 2067]] La aguja, introducida a la altura del borde superior de la apófisis espinosa, se avanza por encima de la apófisis transversa o justo lateralmente a ella, según la distancia a la línea media; con frecuencia se usa fluoroscopia o ecografía. [[K7 s. 2067]]</li>
<li><b>Dianas no deseadas.</b> Puede haber inyección en la vena cava, la aorta o los vasos lumbares; la difusión al plexo lumbar puede causar un bloqueo somático, en especial del nervio genitofemoral. [[K7 s. 2068]]</li></ul>
<h3>Plexo hipogástrico superior</h3>
<p>El dolor pélvico por cáncer de cuello uterino, útero, vejiga, próstata o recto suele ser buena indicación de este bloqueo; también puede ser eficaz en algunas mujeres con dolor pélvico crónico no oncológico. [[K7 s. 2068]] El plexo lleva juntas las fibras sensitivas viscerales de estos órganos y las fibras posganglionares procedentes de la cadena simpática lumbar. [[K7 s. 2068]]</p>
<p>El plexo suele estar a nivel del cuerpo de L5, ligeramente a la izquierda de la línea media y por debajo de la bifurcación aórtica. [[K7 s. 2068–2069]] Las fibras se dividen en ramas derecha e izquierda y descienden a cada lado hasta los órganos a través de los plexos hipogástrico inferior y pélvico; el plexo hipogástrico inferior recibe además fibras parasimpáticas preganglionares de S2–S4. [[K7 s. 2069]]</p>
${ag01gSekil('hipogastrik','Plexo hipogástrico por debajo de la bifurcación aórtica')}
<p><b>Riesgos.</b> Pueden producirse inyección intravascular y disfunción intestinal y vesical transitoria; la vía transdiscal alternativa conlleva además riesgo de discitis. [[K7 s. 2069]]</p>
<h3>Ganglio impar (ganglio de Walther)</h3>
<p>En la parte más caudal de los troncos simpáticos, los dos ganglios simpáticos pélvicos más bajos suelen fusionarse y formar un único ganglio en la línea media, justo delante del cóccix. [[K7 s. 2069]]</p>
<ul><li><b>Vía sacrococcígea.</b> El paciente puede estar en decúbito prono, en decúbito lateral o en litotomía. [[K7 s. 2070]] Una aguja de 22 G se pasa a través del ligamento sacrococcígeo y del disco rudimentario y se avanza hasta justo delante del cóccix; la fluoroscopia o la ecografía pueden facilitar el procedimiento. [[K7 s. 2070]]</li>
<li><b>Duración del efecto.</b> En el dolor de mediación simpática, la ablación por radiofrecuencia o, en algunos casos, la inyección neurolítica puede dar una analgesia más prolongada. [[K7 s. 2070]]</li>
<li><b>Complicaciones.</b> Pueden aparecer inyección intravascular y disfunción intestinal o vesical transitoria; en la vía alternativa a través del ligamento anococcígeo, el riesgo de perforación rectal es mayor. [[K7 s. 2070]]</li></ul>
<details class="ag01g-yokla"><summary>¿Qué dos preguntas responden el cuerpo de L5 y el disco L5–S1?</summary><p>Si se pregunta por el nivel anatómico esperado del plexo, se indica que el plexo se sitúa a la altura del cuerpo de L5, por debajo de la bifurcación aórtica y ligeramente a la izquierda de la línea media. [[K7 s. 2068–2069]] Si se pregunta por la posición final de la aguja avanzada desde atrás, se indica que la punta queda por delante del disco L5–S1 y se confirma en la imagen anteroposterior que está cerca del cuerpo vertebral. [[K7 s. 2069]]</p></details></section>
<section class="wrap blk ders-sec" id="ag01g-p1"><h2>Part I · Verdadero/falso múltiple</h2>
<div class="viz"><div data-viz="mtf" data-q="ag01g-1"></div></div>
<div class="viz"><div data-viz="mtf" data-q="ag01g-2"></div></div>
<div class="viz"><div data-viz="mtf" data-q="ag01g-3"></div></div></section>
<section class="wrap blk ders-sec" id="ag01g-p2"><h2>Part II · SOE 3–4</h2>
<div class="card soe-soru"><h3>Pregunta inicial</h3><p>Cuando el dolor pélvico por cáncer de cuello uterino no responde al bloqueo epidural lumbar, ¿qué plexo se elige como diana? [[K7 s. 2068]] ¿Cómo confirmaría la posición de la punta de la aguja y el lugar de inyección? [[K7 s. 2069]]</p></div>
<h3>Esquema de respuesta</h3><ol class="iskelet"><li>Explique que las fibras sensitivas viscerales de los órganos pélvicos pueden seguir un trayecto que no pasa por la porción inferior de la médula espinal y elija el plexo hipogástrico superior. [[K7 s. 2068]]</li>
<li>Avance junto a la apófisis transversa de L5, en dirección medial y caudal, hasta situar la punta por delante del disco L5–S1. [[K7 s. 2069]]</li>
<li>Compruebe en la imagen anteroposterior la distancia al cuerpo vertebral; tras ver con contraste la posición retroperitoneal en la fluoroscopia, se administran 8–10 mL de anestésico local. [[K7 s. 2069]]</li>
<li>Comente la inyección intravascular, la disfunción intestinal y vesical transitoria y, si se plantea la vía transdiscal, la discitis. [[K7 s. 2069]]</li></ol>
<div class="note"><b>Dibuje / explique.</b> Sitúe la bifurcación aórtica, el cuerpo de L5 y el plexo hipogástrico superior; siga el trayecto de las ramas derecha e izquierda hasta los órganos pélvicos. [[K7 s. 2068–2069]] Añada las fibras S2–S4 al plexo hipogástrico inferior. [[K7 s. 2069]]</div>
<h3>Preguntas adicionales</h3><ul><li>Si el dolor se limitara al periné y fuera somatosensitivo, ¿qué nervio buscaría y con qué referencia ósea? [[K7 s. 2060]]</li><li>Si la actividad simpática mantiene el dolor perineal, ¿qué punto tomaría como diana en relación con el cóccix? [[K7 s. 2069–2070]]</li><li>En un bloqueo simpático aislado, ¿qué espera encontrar en la sensibilidad somática y en la temperatura de la piel? [[K7 s. 2062]]</li></ul></section>
<section class="wrap blk ders-sec" id="ag01g-ozet"><h2>Resumen</h2><ul class="ozet">
<li>A una articulación facetaria llegan ramas mediales de los niveles espinales vecinos; si el dolor disminuye con el bloqueo diagnóstico, puede considerarse la ablación. [[K7 s. 2056]] [[K7 s. 2059]]</li>
<li>El bloqueo de la raíz sacra ayuda a valorar la contribución de la raíz al dolor, y el bloqueo pudendo, el dolor somatosensitivo del periné. [[K7 s. 2059–2060]]</li>
<li>En el bloqueo simpático aislado la piel se calienta mientras se conserva la sensibilidad somática; en el bloqueo del ganglio estrellado se esperan signos de Horner en el mismo lado. [[K7 s. 2062]] [[K7 s. 2064]]</li>
<li>Revisten especial importancia el neumotórax en la intervención esplácnica y la hipotensión postural en el bloqueo del plexo celíaco. [[K7 s. 2065–2066]]</li>
<li>En el dolor de los órganos pélvicos puede elegirse como diana el plexo hipogástrico superior; en el dolor visceral o simpático del periné, el ganglio impar. [[K7 s. 2068–2069]]</li></ul>
<div data-viz="tamam" data-modul="agri" data-bolum="01g"></div>
<nav class="ders-gec" aria-label="Entre lecciones"><a href="#/dersler/agri/01f">← Tratamiento intervencionista: bloqueos nerviosos de cabeza y cuello y paravertebrales</a><a href="#/dersler/agri/01h">Siguiente: Bloqueo regional intravenoso, técnicas neurolíticas, neuromodulación y tratamiento multidisciplinar →</a></nav></section>`
};
