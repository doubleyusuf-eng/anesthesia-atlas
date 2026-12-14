VERI.sorular = VERI.sorular || {};
VERI.sorular['kl08b-1'] = {
  no: 1, kok: 'Primeras decisiones en el traumatismo craneoencefálico', kagit: 'Paper B · Anestesia clínica', kaynak: '[[K7 s. 1123–1128]]',
  onermeler: [
    {t:'Un GCS de 8 al ingreso cumple por sí solo el criterio del libro de intubación por puntuación baja persistente.', d:false, n:'Un GCS ≤8 al ingreso se asocia a mal pronóstico. [[K7 s. 1123]] El criterio de puntuación indicado para la intubación es que el GCS se mantenga por debajo de 8. [[K7 s. 1126]]'},
    {t:'En el paciente hipotenso, el control de la hemorragia precede a la TC cerebral.', d:true, n:'El control de la hemorragia y la corrección de la hipotensión tienen prioridad sobre las pruebas de imagen. [[K7 s. 1127]]'},
    {t:'En una fractura de la base del cráneo, puede introducirse con seguridad una sonda nasogástrica a ciegas.', d:false, n:'La sonda puede avanzar hacia el interior del cráneo a través del trazo de fractura. [[K7 s. 1126]]'},
    {t:'Tras una lesión hipofisaria puede aparecer poliuria con orina inadecuadamente diluida.', d:true, n:'La posibilidad de diabetes insípida se investiga con la osmolalidad urinaria y sérica. [[K7 s. 1128]]'},
    {t:'La hipotermia ha aumentado la supervivencia en el traumatismo cerebral.', d:false, n:'En los estudios que recoge el libro no se ha demostrado un beneficio en la supervivencia. [[K7 s. 1125]]'}
  ]
};
VERI.sorular['kl08b-2'] = {
  no: 2, kok: 'Hemorragia subaracnoidea aneurismática', kagit: 'Paper B · Anestesia clínica', kaynak: '[[K7 s. 1129–1133]]',
  onermeler: [
    {t:'En un aneurisma en crecimiento, el hallazgo exploratorio más frecuente es la parálisis del tercer par.', d:true, n:'Antes de la rotura, el síntoma más frecuente es la cefalea y el hallazgo más frecuente en la exploración es la parálisis del nervio oculomotor. [[K7 s. 1129]]'},
    {t:'Con un GCS de 14, el déficit motor cambia el grado WFNS de II a III.', d:true, n:'Con un GCS de 13–14, el grado es II si no hay déficit motor y III si lo hay. [[K7 s. 1131]]'},
    {t:'La localización del infarto isquémico tardío siempre coincide con la arteria en espasmo.', d:false, n:'La distribución del espasmo con frecuencia no coincide con el infarto. [[K7 s. 1131]]'},
    {t:'Una presión de oxígeno del tejido cerebral inferior a 20 mmHg es preocupante.', d:true, n:'La monitorización del oxígeno tisular puede orientar el tratamiento del vasoespasmo. [[K7 s. 1132]]'},
    {t:'Reducir rápidamente la presión intracraneal antes de abrir la duramadre evita el resangrado.', d:false, n:'Eliminar el taponamiento sobre el aneurisma puede favorecer el resangrado. [[K7 s. 1133]]'}
  ]
};
VERI.sorular['kl08b-3'] = {
  no: 3, kok: 'MAV e ictus isquémico agudo', kagit: 'Paper B · Anestesia clínica', kaynak: '[[K7 s. 1134–1135]]',
  onermeler: [
    {t:'La hemorragia de la MAV es con mayor frecuencia subaracnoidea.', d:false, n:'La MAV sangra con más frecuencia en el parénquima cerebral. [[K7 s. 1134]]'},
    {t:'La embolización de la MAV puede facilitar la exéresis posterior.', d:true, n:'La oclusión de los vasos nutricios puede ser suficiente por sí sola o facilitar la cirugía. [[K7 s. 1134]]'},
    {t:'Tras la resección de la MAV puede aparecer hiperemia.', d:true, n:'La alteración de la autorregulación en el cerebro normal restante puede explicar la hiperemia y la tumefacción. [[K7 s. 1134–1135]]'},
    {t:'En caso de oclusión proximal de una arteria de gran calibre, la colocación de un catéter arterial no debe retrasar la revascularización.', d:true, n:'El objetivo es llegar al tratamiento endovascular lo antes posible. [[K7 s. 1135]]'},
    {t:'Los autores recomiendan mantener la presión en 140/90 mmHg o menos en la mayoría de los pacientes tras la apertura del vaso.', d:true, n:'El control de la presión tras la recanalización difiere del enfoque previo a la extracción del coágulo. [[K7 s. 1135]]'}
  ]
};

const KL08B_DALLAR = {
  havayolu: [
    ['Tome la decisión','Ventilación y reflejos','Intubación o vigilancia estrecha','Si falta el reflejo nauseoso o la ventilación es insuficiente, no espere a que la puntuación descienda. [[K7 s. 1126]] Aunque no existan estos hallazgos, si el GCS se mantiene por debajo de 8 está indicada la intubación. [[K7 s. 1126]]'],
    ['Prepárese','Estómago lleno y lesión del cuello','Preoxigenación y estabilización','Si la lesión cervical no se ha descartado con pruebas de imagen, mantenga la cabeza en posición neutra y alineada durante toda la manipulación de la vía aérea. [[K7 s. 1126]] Planifique una inducción y un bloqueo neuromuscular rápido que limiten el aumento de la PIC durante la intubación. [[K7 s. 1126]]'],
    ['Intube','Videolaringoscopia','Tenga listo el introductor','Con la estabilización manual mantenida, la videolaringoscopia suele permitir intubar conservando la posición neutra. [[K7 s. 1126]]'],
    ['Si hay dificultad','Técnica alternativa de intubación','Si fracasa, vía aérea quirúrgica','Si la videolaringoscopia resulta difícil, puede considerarse un abordaje con fibrobroncoscopio o una mascarilla laríngea apta para la intubación. [[K7 s. 1126]] Si los intentos de acceso a la vía aérea fracasan, se establece una vía aérea quirúrgica. [[K7 s. 1126]]']
  ],
  basinc: [
    ['Hipotensión','Descenso tras la inducción','Apoye la perfusión','La vasodilatación y la hipovolemia juntas pueden reducir la presión arterial. [[K7 s. 1127]] Si es necesario, se administra un agonista α-adrenérgico y se repone volumen. [[K7 s. 1127–1128]]'],
    ['Hipertensión','Estímulo quirúrgico o aumento de la PIC','Distinga la causa','La hipertensión con el estímulo quirúrgico es frecuente. [[K7 s. 1128]] Si la presión arterial y la presión intracraneal (PIC) aumentan con bradicardia, considere el reflejo de Cushing. [[K7 s. 1128]]'],
    ['Amenaza de herniación','Hipertensión intracraneal aguda','Neurocirugía urgente','Pueden utilizarse la osmoterapia y los barbitúricos. [[K7 s. 1125]] La hiperventilación causa vasoconstricción cerebral; su uso debe reservarse para prevenir una herniación inminente. [[K7 s. 1125]]']
  ],
  derlenme: [
    ['Lesión focal','Lesión focal extirpada','Valore la extubación','En un paciente joven que estaba consciente antes de la cirugía, la extubación puede ser posible tras extirpar una lesión focal. [[K7 s. 1128]] Al tomar esta decisión, valore además del nivel de consciencia previo a la cirugía las lesiones torácicas o abdominales asociadas y las enfermedades preexistentes. [[K7 s. 1128]]'],
    ['Daño difuso','Lesión cerebral difusa','Mantenga la intubación','El final de la cirugía no basta por sí solo para retirar el tubo en un paciente con daño cerebral difuso. [[K7 s. 1128]] El libro recomienda que estos pacientes permanezcan intubados. [[K7 s. 1128]]'],
    ['PIC elevada','Hipertensión intracraneal persistente','Continúe el tratamiento de la PIC','Si la PIC sigue elevada al final de la cirugía, mantenga el bloqueo neuromuscular y la sedación. [[K7 s. 1128]] El drenaje de LCR y la elevación de la cabeza también forman parte del tratamiento continuado. [[K7 s. 1128]]']
  ],
  iskemi: [
    ['Doppler','Velocidad de flujo >200 cm/s','Indicador de espasmo grave','Una velocidad de flujo superior a 200 cm/s en el Doppler transcraneal indica un espasmo grave. [[K7 s. 1132]] Un índice de Lindegaard >3, que compara las velocidades de la arteria cerebral media y de la carótida cervical, también se considera en el libro un indicador de espasmo grave. [[K7 s. 1132]]'],
    ['Oxígeno tisular','PO₂ tisular <20 mmHg','Preocupación por la oxigenación','Si la presión de oxígeno del tejido cerebral es inferior a 20 mmHg, el hallazgo es preocupante. [[K7 s. 1132]] Esta monitorización puede orientar el tratamiento del vasoespasmo. [[K7 s. 1132]]'],
    ['Espasmo refractario','Síntomas pese al tratamiento','Tratamiento con catéter','En casos refractarios se puede administrar un vasodilatador por catéter, realizar una angioplastia o combinar ambas medidas. [[K7 s. 1132]] La mejoría radiológica del calibre del vaso no siempre se acompaña de mejoría clínica. [[K7 s. 1132]]']
  ],
  girisim: [
    ['Espirales','Intervención endovascular','Planifique la anticoagulación','En la gran mayoría de los aneurismas se elige la vía endovascular y con frecuencia se utiliza anestesia general. [[K7 s. 1133]] La embolización con espirales requiere heparina y contraste radiológico. [[K7 s. 1133]] Aclare con el equipo intervencionista el valor objetivo del tiempo de coagulación activado y la necesidad de revertir la anticoagulación con protamina. [[K7 s. 1133]]'],
    ['Duramadre cerrada','Presión alrededor del aneurisma','Mantenga el taponamiento','En la craneotomía abierta, un descenso rápido de la PIC antes de abrir la duramadre elimina la presión que sostiene el aneurisma y puede provocar una nueva hemorragia. [[K7 s. 1133]]'],
    ['Duramadre abierta','Campo quirúrgico','Reduzca la retracción','Tras abrir la duramadre, el manitol se administra con frecuencia para mejorar la exposición quirúrgica y reducir la retracción cerebral. [[K7 s. 1133]]']
  ],
  avm: [
    ['Embolización','Vasos nutricios','Ocluya el vaso','En el quirófano híbrido o en la unidad de neurointervención se intenta con frecuencia primero la oclusión endovascular de los vasos nutricios. [[K7 s. 1134]] La intervención con espirales, adhesivo tisular o balón puede ser definitiva o facilitar la exéresis. [[K7 s. 1134]]'],
    ['Resección','Riesgo de gran pérdida de sangre','Vía venosa de gran calibre','Durante la resección puede haber pérdidas importantes de sangre y se necesitan varias cánulas venosas de gran calibre. [[K7 s. 1134]] Para facilitar el acceso quirúrgico pueden emplearse hiperventilación y manitol. [[K7 s. 1134]]'],
    ['Despertar','Hipertensión tras la resección','Considere el flujo cerebral','La hipertensión del despertar suele controlarse con fármacos que no aumentan el flujo sanguíneo cerebral, por ejemplo un β-bloqueante. [[K7 s. 1135]]']
  ],
  inme: [
    ['Con tPA','Vaso aún cerrado','Presión <180 mmHg','Si se ha administrado activador tisular del plasminógeno (tPA), el libro propone mantener la presión arterial por debajo de 180 mmHg durante el tratamiento endovascular. [[K7 s. 1135]]'],
    ['Sin tPA','Vaso aún cerrado','Mantenga la perfusión','Mientras se espera la extracción del coágulo y la colocación del stent, puede preferirse una hipertensión relativa para preservar la perfusión cerebral. [[K7 s. 1135]]'],
    ['Vaso abierto','Tras la recanalización','Por lo general ≤140/90 mmHg','Cuando se abre el vaso ocluido, los autores recomiendan un control estricto de la presión y mantenerla en 140/90 mmHg o menos en la mayoría de los pacientes. [[K7 s. 1135]]']
  ]
};
const KL08B_GKS = [
  ['Apertura ocular',['Ninguna','Al dolor','A la voz','Espontánea']],
  ['Mejor respuesta verbal',['Ninguna','Sonidos incomprensibles','Palabras inapropiadas','Habla confusa','Orientado']],
  ['Mejor respuesta motora',['Ninguna','Extensión al dolor','Flexión (decorticación) al dolor','Retirada al dolor','Localiza el dolor','Obedece órdenes']]
];
const KL08B_OLCEK = {
  'Hunt–Hess': [
    ['I','No hay síntomas o hay una cefalea muy leve y una ligera rigidez de nuca. [[K7 s. 1130]]'],
    ['II','Hay cefalea moderada o intensa y rigidez de nuca, sin déficit neurológico salvo parálisis de pares craneales. [[K7 s. 1130]]'],
    ['III','Se observan somnolencia, confusión o un déficit focal leve. [[K7 s. 1130]]'],
    ['IV','Hay estupor y hemiparesia moderada o grave; pueden acompañarse de rigidez de descerebración temprana y alteraciones vegetativas. [[K7 s. 1130]]'],
    ['V','Hay coma profundo, rigidez de descerebración y un aspecto que sugiere muerte inminente. [[K7 s. 1130]]']
  ],
  WFNS: [
    ['I','El GCS es 15 y no hay déficit motor. [[K7 s. 1131]]'],
    ['II','El GCS es 13–14 y no hay déficit motor. [[K7 s. 1131]]'],
    ['III','El GCS es 13–14 y hay déficit motor. [[K7 s. 1131]]'],
    ['IV','El GCS es 7–12; puede haber o no déficit motor. [[K7 s. 1131]]'],
    ['V','El GCS es 3–6; puede haber o no déficit motor. [[K7 s. 1131]]']
  ],
  Fisher: [
    ['1','No se ve sangre subaracnoidea en la TC. [[K7 s. 1131]]'],
    ['2','La sangre es difusa o el grosor de la capa vertical de sangre es ≤1 mm. [[K7 s. 1131]]'],
    ['3','Se ve un coágulo focal, una capa vertical de sangre de grosor >1 mm o ambos. [[K7 s. 1131]]'],
    ['4','Hay un coágulo intracerebral o intraventricular, con hemorragia subaracnoidea difusa o sin ella. [[K7 s. 1131]]']
  ]
};
const KL08B_RESIM = {
  willis: {
    giris:'Está mirando la base del cerebro desde abajo. Los lóbulos frontales están arriba y el cerebelo abajo. A partir del saco, localice las arterias y el tercer par. [[K7 s. 1129]]',
    noktalar:[
      {x:557,y:353,ad:'Saco del aneurisma sacular',metin:'La rotura de un aneurisma sacular es la causa más frecuente de hemorragia subaracnoidea. [[K7 s. 1129]]'},
      {x:502,y:381,ad:'Arteria comunicante anterior',metin:'El saco se ve donde este vaso corto se une a la arteria cerebral anterior. [[K7 s. 1129]]'},
      {x:428,y:431,ad:'Arteria carótida interna',metin:'La abertura circular es la sección del vaso. [[K7 s. 1129]]'},
      {x:326,y:415,ad:'Arteria cerebral media',metin:'Siga la rama gruesa que sale hacia fuera desde la carótida interna. [[K7 s. 1129]]'},
      {x:394,y:533,ad:'Arteria comunicante posterior',metin:'Siga la conexión entre la carótida interna y la arteria cerebral posterior. [[K7 s. 1129]]'},
      {x:587,y:603,ad:'Nervio oculomotor',metin:'Tercer par craneal, que discurre junto al polígono de Willis en la base del cerebro. El libro no menciona este nervio; es solo una referencia de posición. [[K7 s. 1129]]'},
      {x:506,y:621,ad:'Punta de la arteria basilar',metin:'Aquí la arteria basilar se divide en las dos arterias cerebrales posteriores. [[K7 s. 1129]]'},
      {x:687,y:603,ad:'Arteria cerebral posterior',metin:'Siga la rama superior que se extiende hacia fuera desde la punta de la arteria basilar. [[K7 s. 1129]]'}
    ]
  },
  trombektomi: {
    giris:'En la sección longitudinal de la arteria cerebral media, localice la malla que sujeta el coágulo. [[K7 s. 1135]]',
    noktalar:[
      {x:552,y:187,ad:'Trombo',metin:'Oclusión proximal de una arteria de gran calibre. El objetivo es revascularizar lo antes posible. [[K7 s. 1135]]'},
      {x:326,y:165,ad:'Stent recuperador de coágulos',metin:'El libro menciona la extracción del coágulo y la colocación de un stent; el detalle de la malla es esquemático. [[K7 s. 1135]]'},
      {x:126,y:180,ad:'Microcatéter',metin:'En la intervención endovascular, el dispositivo llega al vaso por catéter; el dibujo es esquemático. [[K7 s. 1135]]'},
      {x:918,y:74,ad:'Ramas tras la bifurcación',metin:'Ramas más allá de la oclusión; el objetivo es abrir el vaso lo antes posible. [[K7 s. 1135]]'}
    ]
  },
  servikal: {
    giris:'La cabeza se mantiene en posición neutra durante la manipulación de la vía aérea hasta que la radiografía descarte una lesión cervical. [[K7 s. 1126]]',
    noktalar:[
      {x:308,y:365,ad:'Estabilización manual',metin:'El ayudante mantiene la posición neutra de la cabeza durante la manipulación de la vía aérea mediante estabilización manual en línea. [[K7 s. 1126]]'},
      {x:512,y:607,ad:'Eje neutro cabeza–cuello',metin:'En el paciente en que no se ha descartado una lesión cervical, la videolaringoscopia y la estabilización en línea suelen permitir intubar en esta posición. [[K7 s. 1126]]'}
    ]
  },
  anevrizma: {
    giris:'Localice el saco del aneurisma sacular y la bifurcación arterial en la que se asienta. [[K7 s. 1129]]',
    noktalar:[
      {x:500,y:176,ad:'Saco aneurismático',metin:'La rotura de este tipo de aneurisma es la causa más frecuente de hemorragia subaracnoidea. [[K7 s. 1129]]'},
      {x:502,y:455,ad:'Bifurcación arterial',metin:'Los aneurismas se sitúan con frecuencia en los puntos de ramificación de las arterias de la base del cerebro, sobre todo en la parte anterior del polígono de Willis. [[K7 s. 1129]]'}
    ]
  }
};
const kl08bResimMetni = ad => '<p>'+KL08B_RESIM[ad].giris+'</p>'+KL08B_RESIM[ad].noktalar.map(n => '<p><b>'+n.ad+'</b> · '+n.metin+'</p>').join('');
const kl08bSekil = (ad, baslik, yedek = '', ayak = '') => `<div class="viz"><div class="viz-head"><h3>${baslik}</h3></div><div data-viz="kl08b_${ad}">${yedek || (KL08B_DALLAR[ad] || []).map(([dal,,,metin]) => '<p><b>'+dal+'</b> · '+metin+'</p>').join('')}</div><p class="viz-cap" aria-live="polite"></p>${ayak ? '<p class="viz-foot">'+ayak+'</p>' : ''}</div>`;
const KL08B_NAV = [
  ['travma','Gravedad de la lesión'],['havayolu','Valoración urgente'],['ameliyat','Anestesia en el trauma'],
  ['anevrizma','Aneurisma'],['sak','Graduación de la hemorragia'],['iskemi','Isquemia tardía'],
  ['girisim','Espirales y clip'],['avm','MAV'],['inme','Ictus agudo'],['p1','Part I'],['p2','Part II'],['ozet','Resumen']
];
SAYFALAR['dersler/klinik/08b'] = {
  grup:'dersler', eyebrow:'Anestesia clínica · Capítulo 8 · Lección 08b', baslik:'Traumatismo craneoencefálico, aneurisma intracraneal, MAV e ictus isquémico agudo',
  lede:'¿Qué hallazgo en el traumatismo craneoencefálico exige actuar antes de las pruebas de imagen? ¿Qué determina el objetivo de presión en un aneurisma sangrante o en una arteria cerebral ocluida?',
  html:`
<nav class="wrap ders-nav" aria-label="En esta lección">${KL08B_NAV.map(([id,ad]) => '<button type="button" data-scroll="kl08b-'+id+'">'+ad+'</button>').join('')}</nav>
<section class="wrap blk ders-sec" id="kl08b-travma"><h2>Lesión inicial y lesión secundaria evitable</h2>
<p class="intro">En el traumatismo craneoencefálico, el desenlace lo determinan tanto el daño neuronal en el momento del impacto como la hipoxemia, la hipercapnia, la hipotensión y el aumento de la presión intracraneal que aparecen después. [[K7 s. 1123]]</p>
${kl08bSekil('gks','Escala de coma de Glasgow · seleccione las respuestas y compare la suma con los umbrales',KL08B_GKS.map(([ad,yanit])=>'<p><b>'+ad+'</b> · '+yanit.map((v,i)=>v+' ('+(i+1)+')').join(', ')+'. [[K7 s. 1124]]</p>').join(''),'Puntuaciones [[K7 s. 1124]] · ≤8 y 35% [[K7 s. 1123]] · persistente <8 [[K7 s. 1126]]')}
<p>El traumatismo craneoencefálico interviene hasta en el 50% de las muertes por traumatismo. [[K7 s. 1122]] La mayoría de los pacientes son jóvenes y el 10–40% presenta además una lesión abdominal, torácica, de huesos largos o de la columna. [[K7 s. 1122–1123]] Los pacientes pueden llegar intoxicados y en cuidados intensivos pueden sumarse sepsis y síndrome de distrés respiratorio agudo (SDRA). [[K7 s. 1123]]</p>
<p>La escala de coma de Glasgow (GCS) se relaciona en general con la gravedad de la lesión y con el desenlace. [[K7 s. 1123]] Con un GCS ≤8 al ingreso, la mortalidad es de aproximadamente el 35%. [[K7 s. 1123]] En las pruebas de imagen, un desplazamiento de la línea media superior a 5 mm y la compresión ventricular también se asocian de forma marcada a mal pronóstico. [[K7 s. 1123]]</p>
<p><b>Al interpretar la puntuación, indique cuándo se obtuvo.</b> La puntuación al ingreso informa sobre la gravedad de la lesión. [[K7 s. 1123]] En la decisión sobre la vía aérea se valora, en cambio, si la puntuación baja persiste, así como la ventilación y el reflejo nauseoso. [[K7 s. 1126]] Cuando el GCS es exactamente 8, el paciente pertenece al grupo asociado a mal pronóstico al ingreso. [[K7 s. 1123]] Si este paciente tiene hipoventilación o pérdida del reflejo nauseoso, no se espera a que la puntuación descienda más para intubar. [[K7 s. 1126]]</p>
<h3>¿Qué lesión sugiere el mecanismo del traumatismo?</h3>
<ul><li><b>Fractura.</b> Una fractura de cráneo aumenta notablemente la probabilidad de una lesión intracraneal. [[K7 s. 1124]] La fractura lineal se acompaña con frecuencia de hematoma epidural o subdural y la fractura con hundimiento, de contusión del cerebro subyacente. [[K7 s. 1124]] En la fractura de la base del cráneo pueden verse rinorrea de líquido cefalorraquídeo (LCR), neumoencéfalo, parálisis de pares craneales o fístula carótido-cavernosa. [[K7 s. 1124]]</li>
<li><b>Contusión.</b> El daño puede quedar en la superficie del cerebro o producir hemorragia en las estructuras profundas de los hemisferios o en el tronco encefálico. [[K7 s. 1124]] La desaceleración brusca puede producir a la vez lesiones por golpe frontal (coup) y por contragolpe occipital (contrecoup). [[K7 s. 1124]]</li>
<li><b>Hemorragia y lesión vascular.</b> La formación y el crecimiento de un hematoma epidural, subdural o intracerebral contribuyen a la lesión secundaria. [[K7 s. 1123]] El hematoma epidural y el subdural pueden presentarse solos; la contusión acompaña con más frecuencia al hematoma subdural. [[K7 s. 1124–1125]] También son posibles la lesión penetrante, la oclusión vascular traumática y la disección. [[K7 s. 1124]]</li></ul>
<p>Suele elegirse la cirugía para reparar una fractura con hundimiento, evacuar hematomas epidurales, subdurales y algunos intracerebrales seleccionados o desbridar una herida penetrante. [[K7 s. 1125]] La craniectomía descompresiva da espacio al cerebro tumefacto y, al remitir el edema, se reconstruye el cráneo. [[K7 s. 1125]]</p></section>

<section class="wrap blk ders-sec" id="kl08b-havayolu"><h2>Vía aérea, cuello y circulación en urgencias</h2>
<p class="intro">Mientras continúa la valoración neurológica y quirúrgica, se abre la vía aérea, se garantizan la oxigenación y la ventilación, se protege la columna cervical y se corrige la hipotensión. [[K7 s. 1125]]</p>
${kl08bSekil('servikal','Posición neutra de la cabeza durante la manipulación de la vía aérea',kl08bResimMetni('servikal'))}
<p>La obstrucción y la hipoventilación son frecuentes y hasta en el 70% de los pacientes con traumatismo craneoencefálico grave hay hipoxemia. [[K7 s. 1125]] La contusión pulmonar, las embolias grasas y el edema pulmonar neurogénico pueden agravar la hipoxemia. [[K7 s. 1125]] El edema neurogénico se atribuye a la marcada hipertensión sistémica y pulmonar producida por la intensa actividad simpática. [[K7 s. 1125]]</p>
${kl08bSekil('havayolu','Algoritmo de la vía aérea: indicación, preparación, intubación y rescate','','Puntos de decisión, dosis y opciones de rescate [[K7 s. 1125–1126]]')}
<ol><li><b>Administre oxígeno mientras valora la vía aérea.</b> Se administra oxígeno suplementario a todos los pacientes, teniendo presente el efecto de fármacos o alcohol. [[K7 s. 1125]] Como la frecuencia de lesión cervical puede alcanzar el 10%, se considera presente hasta descartarla radiológicamente. [[K7 s. 1125–1126]] La hipoventilación, la pérdida del reflejo nauseoso o un GCS persistentemente inferior a 8 exigen intubación; los demás pacientes se vigilan de cerca por si empeoran. [[K7 s. 1126]]</li>
<li><b>Inducción.</b> Se considera que todos los pacientes tienen el estómago lleno y se toman medidas de prevención de la aspiración durante la ventilación y la intubación; la protección que ofrece la maniobra de Sellick es discutible. [[K7 s. 1126]] Tras la preoxigenación, el propofol (1,5–3,0 mg/kg) y un bloqueante neuromuscular de acción rápida reducen el efecto de la intubación sobre la PIC. [[K7 s. 1126]] El rocuronio se utiliza con frecuencia. [[K7 s. 1126]] La succinilcolina puede elevar la PIC de forma leve y transitoria en el traumatismo craneal cerrado, pero la prioridad es asegurar la vía aérea sin demora. [[K7 s. 1126]]</li>
<li><b>Intento y rescate.</b> El collarín rígido dificulta la intubación; la estabilización manual en línea y la videolaringoscopia suelen permitir mantener la cabeza en posición neutra. [[K7 s. 1126]] Se mantiene preparado un introductor de tubo traqueal. [[K7 s. 1126]] Si la videolaringoscopia es difícil, puede intentarse la técnica con fibrobroncoscopio o una mascarilla laríngea apta para la intubación; si los intentos fracasan, se obtiene una vía aérea quirúrgica. [[K7 s. 1126]]</li>
<li><b>Fractura de la base del cráneo.</b> La rinorrea u otorrea de LCR, el hemotímpano, la equimosis periorbitaria (ojos de mapache) o la equimosis retroauricular (signo de Battle) sugieren la fractura. [[K7 s. 1126]] Como el tubo puede penetrar en el cerebro por el trazo de fractura, se evitan la intubación nasal a ciegas y el paso a ciegas de una sonda nasogástrica. [[K7 s. 1126]]</li></ol>
<h3>Si hay hipotensión, la TC espera</h3>
<p>La hipotensión casi siempre se debe a una lesión asociada, con frecuencia intraabdominal. [[K7 s. 1126]] En los niños, un corte del cuero cabelludo puede sangrar lo suficiente para causar hipovolemia, y en la lesión medular la pérdida del tono simpático por choque espinal puede reducir la presión. [[K7 s. 1126–1127]] Como una presión sistólica inferior a 80 mmHg predice un mal desenlace, el control de la hemorragia y la corrección de la hipotensión preceden a las pruebas de imagen y al tratamiento neuroquirúrgico definitivo. [[K7 s. 1127]]</p>
<p>Se evitan los líquidos con glucosa y los hipotónicos y se administran cristaloides y hemoderivados según la necesidad. [[K7 s. 1127]] En el politraumatismo con pérdida masiva se inicia un protocolo de transfusión masiva que mantenga el suministro continuo de concentrados de hematíes, plasma fresco congelado y plaquetas. [[K7 s. 1127]] La monitorización invasiva de la presión arterial, la presión venosa central y la PIC es valiosa, pero no debe retrasar el diagnóstico ni el tratamiento. [[K7 s. 1127]]</p>
<p>Son frecuentes las arritmias y, en el ECG, los cambios en las ondas T o U, el segmento ST y el intervalo QT; pueden reflejar una alteración de la función autónoma sin daño cardiaco. [[K7 s. 1127]] La decisión de tratamiento quirúrgico o médico se basa en los hallazgos clínicos y en las pruebas de imagen. [[K7 s. 1127]] Primero se estabiliza al paciente y la monitorización del paciente crítico continúa también durante las pruebas de imagen. [[K7 s. 1127]]</p>
<p>En el paciente agitado o que no colabora puede ser necesaria la anestesia general para las pruebas de imagen. [[K7 s. 1127]] Administrar sedación sin asegurar la vía aérea puede causar aspiración y, por hipercapnia o hipoxemia, un nuevo aumento de la PIC. [[K7 s. 1127]]</p></section>

<section class="wrap blk ders-sec" id="kl08b-ameliyat"><h2>Preservar la perfusión en la cirugía del trauma</h2>
<p class="intro">Durante la anestesia, el objetivo es limitar el aumento de la PIC preservando la perfusión cerebral; en el paciente que se deteriora con rapidez, instalar un monitor invasivo no debe retrasar la descompresión quirúrgica. [[K7 s. 1127]]</p>
${kl08bSekil('basinc','Del trazado del monitor a la presión de perfusión cerebral','','Las formas de onda y los valores de presión son esquemáticos; PPC = PAM − PIC, objetivo 70–110 mmHg [[K7 s. 1128]]')}
<p>Si hay una contusión grande, una lesión ocupante de espacio, una hemorragia intracerebral o edema en las pruebas de imagen, suele estar indicada la monitorización de la PIC. [[K7 s. 1125]] En el paciente con signos de hipertensión intracraneal que se somete a un procedimiento no neuroquirúrgico también se considera la monitorización. [[K7 s. 1125]] Una PIC que se mantiene por encima de 60 mmHg se asocia a discapacidad grave o muerte. [[K7 s. 1125]]</p>
<p>La amenaza de herniación exige una intervención neuroquirúrgica urgente. [[K7 s. 1125]] Los estudios aleatorizados no han demostrado que los glucocorticoides a dosis altas en fases tempranas sean eficaces y la hipotermia tampoco ha mejorado la supervivencia. [[K7 s. 1125]] Para el abordaje de las masas consulte la <a href="#/dersler/klinik/08a">lección sobre hipertensión intracraneal</a> y, para la fisiología de la perfusión, la <a href="#/dersler/fizyoloji/48">lección sobre el flujo sanguíneo cerebral</a>.</p>
<ul><li><b>Presión y ventilación.</b> El libro da un intervalo de 70–110 mmHg para la presión de perfusión cerebral en la cirugía del traumatismo craneoencefálico. [[K7 s. 1128]] En caso de hipertensión puede añadirse un agente de inducción, aumentarse la concentración del anestésico inhalatorio si no hay hipercapnia o administrarse un antihipertensivo. [[K7 s. 1128]] Con taquicardia el esmolol suele ser eficaz y se evitan los vasodilatadores hasta que se abra la duramadre. [[K7 s. 1128]] Para no reducir en exceso el aporte de oxígeno, se evita la hiperventilación que baja la PaCO₂ por debajo de 35 mmHg, salvo signos de herniación inminente. [[K7 s. 1128]]</li>
<li><b>Coagulación y pulmón.</b> En el daño cerebral grave se libera una gran cantidad de tromboplastina cerebral y a veces aparecen coagulación intravascular diseminada o SDRA. [[K7 s. 1128]] La aspiración y el edema neurogénico también pueden alterar la función pulmonar. [[K7 s. 1128]] Al aplicar presión positiva al final de la espiración (PEEP), la monitorización de la PIC ayuda a valorar si la presión de perfusión cerebral es adecuada. [[K7 s. 1128]]</li>
<li><b>Poliuria y aparato digestivo.</b> Sobre todo tras una lesión hipofisaria, una orina inadecuadamente diluida y abundante sugiere diabetes insípida. [[K7 s. 1128]] Se descartan otras posibles causas de poliuria y el diagnóstico se confirma con la osmolalidad urinaria y sérica. [[K7 s. 1128]] En los pacientes que no reciben profilaxis es frecuente la hemorragia digestiva por úlcera de estrés. [[K7 s. 1128]]</li>
</ul>
${kl08bSekil('derlenme','¿Puede retirarse el tubo traqueal al terminar la cirugía?','','Factores de decisión [[K7 s. 1128]]')}
</section>

<section class="wrap blk ders-sec" id="kl08b-anevrizma"><h2>¿Cómo se reconoce un aneurisma sacular?</h2>
<p class="intro">Los aneurismas cerebrales se forman típicamente en las bifurcaciones de las arterias de la base del cerebro y la mayoría está en la parte anterior del polígono de Willis. [[K7 s. 1129]]</p>
${kl08bSekil('anevrizma','Localizaciones de los aneurismas saculares en el polígono de Willis',kl08bResimMetni('anevrizma'),'Vista inferior, esquemática. ACA/ACM/ACP: arteria cerebral anterior/media/posterior · ACoA/ACoP: arteria comunicante anterior/posterior · ACI: carótida interna · ACS: arteria cerebelosa superior · III: nervio oculomotor [[K7 s. 1129]]')}
${kl08bSekil('anevrizma_res','Aneurisma y estructuras vecinas en la base del cerebro',kl08bResimMetni('willis'),'Dibujo esquemático, no está a escala.')}
<p>El aneurisma sacular y la malformación arteriovenosa (MAV) son causas frecuentes de hemorragia intracraneal no traumática. [[K7 s. 1129]] Para evitar la hemorragia puede elegirse la cirugía electiva y, para evitar las complicaciones tras la hemorragia, la cirugía urgente o el tratamiento neurorradiológico intervencionista. [[K7 s. 1129]] Las hemorragias por hipertensión, drepanocitosis o vasculitis suelen tratarse médicamente. [[K7 s. 1129]]</p>
<ul><li><b>Frecuencia.</b> Algunas estimaciones sitúan la frecuencia del aneurisma sacular en el 5%. Solo una pequeña proporción presenta complicaciones. [[K7 s. 1129]] Aproximadamente el 10–30% de los pacientes tienen más de un aneurisma. [[K7 s. 1129]]</li>
<li><b>El precio de la rotura.</b> La rotura de un aneurisma sacular es la causa más frecuente de hemorragia subaracnoidea (HSA) y su mortalidad aguda es de aproximadamente el 10%. [[K7 s. 1129]] De los que sobreviven a la primera hemorragia, aproximadamente el 25% muere en los tres meses siguientes por complicaciones tardías y hasta el 50% de los supervivientes queda con déficit neurológico. [[K7 s. 1129]] El objetivo es prevenir la rotura, pero la mayoría de los pacientes consulta después de ella. [[K7 s. 1129]]</li>
<li><b>Antes de la rotura.</b> En un aneurisma en crecimiento, el síntoma más frecuente es la cefalea y el hallazgo más frecuente en la exploración es la parálisis del tercer par craneal. [[K7 s. 1129]] También pueden verse disfunción del tronco encefálico, pérdida del campo visual, afectación trigeminal, síndrome del seno cavernoso, convulsiones y disfunción hipotalámico-hipofisaria. [[K7 s. 1129]]</li>
<li><b>Del diagnóstico a la intervención.</b> Los métodos más utilizados son la resonancia magnética, la angiografía y la angio-TC helicoidal. [[K7 s. 1129]] Para la embolización con espirales o el clipaje, el paciente pasa al quirófano o, con más frecuencia, a la sala híbrida. [[K7 s. 1129]] La mayoría de los pacientes diagnosticados antes de la rotura tiene 40–60 años y, por lo demás, goza de buena salud. [[K7 s. 1129]]</li></ul></section>

<section class="wrap blk ders-sec" id="kl08b-sak"><h2>Graduar la hemorragia tras la rotura</h2>
<p class="intro">El comienzo típico es una cefalea súbita e intensa, con frecuencia acompañada de náuseas y vómitos, sin déficit neurológico focal. [[K7 s. 1130]]</p>
<div class="tbl-wrap"><table class="tbl kl08b-tablo"><thead><tr><th>Grado</th><th>Hunt–Hess (clínico)</th><th>WFNS (GCS, déficit motor)</th><th>Fisher (TC)</th></tr></thead><tbody>${KL08B_OLCEK['Hunt–Hess'].map(([d,m],i)=>'<tr><th>'+d+'</th><td>'+m+'</td><td>'+KL08B_OLCEK.WFNS[i][1]+'</td><td>'+(KL08B_OLCEK.Fisher[i] ? '<b>'+KL08B_OLCEK.Fisher[i][0]+'</b> · '+KL08B_OLCEK.Fisher[i][1] : '—')+'</td></tr>').join('')}</tbody></table></div>
${kl08bSekil('olcek','Mapa WFNS y clasificación de Fisher en la TC','<p>Las definiciones de los grados figuran en la tabla anterior. [[K7 s. 1130–1131]]</p>','El corte de TC y la escala de grosor son esquemáticos; grados [[K7 s. 1130–1131]]')}
<p>Con un aumento brusco de la PIC, la presión de perfusión cerebral puede caer con rapidez y producirse una pérdida de consciencia transitoria. [[K7 s. 1130]] Si la PIC no desciende rápidamente tras la elevación inicial, el paciente suele fallecer. [[K7 s. 1130]] Un coágulo grande puede causar signos focales y una hemorragia pequeña puede manifestarse solo con cefalea leve, vómitos y rigidez de nuca. [[K7 s. 1130]]</p>
<p>Las escalas de Hunt–Hess y de la Federación Mundial de Sociedades de Neurocirugía (WFNS) gradúan la gravedad clínica de la hemorragia. [[K7 s. 1130]] El criterio de déficit motor de la tabla WFNS excluye las neuropatías craneales e incluye la disfasia. [[K7 s. 1131]] El grado de Fisher utiliza la carga de sangre en la TC y en el libro se describe como el mejor indicador de la probabilidad de vasoespasmo y del desenlace. [[K7 s. 1130]]</p>
<h3>De la exploración al grado</h3>
<ul><li><b>Hunt–Hess.</b> En el paciente con cefalea y rigidez de nuca, la parálisis de un par craneal por sí sola no excluye el grado II. [[K7 s. 1130]] La somnolencia, la confusión o un déficit focal leve sugieren el grado III. [[K7 s. 1130]]</li>
<li><b>WFNS.</b> Con un GCS de 14 no basta con indicar solo la puntuación total: el déficit motor asociado cambia el grado de II a III. [[K7 s. 1131]] Cuando el GCS desciende a 7–12, tanto la presencia como la ausencia de déficit motor son compatibles con el grado IV. [[K7 s. 1131]]</li>
<li><b>Fisher.</b> Si la capa vertical de sangre mide exactamente 1 mm, es el grado 2; si supera 1 mm, cumple el criterio del grado 3. [[K7 s. 1131]] Un coágulo focal también basta para el grado 3. [[K7 s. 1131]] Un coágulo intraventricular o en el parénquima cerebral, con sangre subaracnoidea difusa o sin ella, es compatible con el grado 4. [[K7 s. 1131]]</li></ul></section>

<section class="wrap blk ders-sec" id="kl08b-iskemi"><h2>Isquemia cerebral tardía tras la HSA</h2>
<p class="intro">La isquemia cerebral tardía aparece en el 30% de los pacientes, generalmente 4–14 días después de la hemorragia, y es una causa importante de muerte y morbilidad. [[K7 s. 1131]]</p>
${kl08bSekil('iskemi','Vasoespasmo: estrechamiento del vaso, velocidad Doppler y oxígeno tisular','','La velocidad, el índice y la PO₂ tisular son representativos según el estrechamiento (se supuso una velocidad de la ACI de 50 cm/s); los umbrales proceden del libro: 200 cm/s, 3, 20 mmHg [[K7 s. 1132]]')}
<p>La nueva rotura y la hidrocefalia también son complicaciones tardías. [[K7 s. 1131]] Como la distribución del espasmo arterial con frecuencia no coincide con las zonas de infarto, se consideran también otros mecanismos. [[K7 s. 1131]] Los hallazgos clínicos dependen de la gravedad de la isquemia y del infarto y de la distribución de los vasos afectados. [[K7 s. 1132]]</p>
<ul><li><b>Despolarización cortical propagada.</b> Una onda de despolarización neuronal que avanza por la sustancia gris va seguida de inhibición. [[K7 s. 1131–1132]] La onda puede aumentar o disminuir el flujo cerebral y, en el cerebro lesionado, la hipoperfusión posterior puede causar isquemia. [[K7 s. 1132]] Los antagonistas del receptor NMDA, como la ketamina, pueden modular estas ondas. [[K7 s. 1132]]</li>
<li><b>Microtrombosis.</b> Se piensa que la HSA contribuye a la activación plaquetaria y a la formación de microtrombos que pueden causar isquemia. [[K7 s. 1132]]</li>
<li><b>Vasoespasmo sintomático.</b> El nimodipino, un antagonista de los canales de calcio, se utiliza para reducir los efectos de la isquemia tardía tras la HSA. [[K7 s. 1132]] Si la respuesta es insuficiente, el enfoque clásico de las tres H combina expansión de volumen, hemodilución e hipertensión inducida. [[K7 s. 1132]] Las revisiones que recoge el libro cuestionan la hipervolemia, recomiendan mantener la euvolemia y señalan que el componente más útil podría ser la hipertensión. [[K7 s. 1132]] Aunque se ha propuesto la milrinona para aumentar el flujo, no es un tratamiento estándar. [[K7 s. 1132]]</li></ul></section>

<section class="wrap blk ders-sec" id="kl08b-girisim"><h2>Resangrado e isquemia en la intervención del aneurisma</h2>
<p class="intro">Tanto en la embolización con espirales como en la cirugía abierta, el objetivo de la anestesia es prevenir la rotura o el resangrado y evitar las condiciones que favorecen la isquemia o el vasoespasmo. [[K7 s. 1133]]</p>
${kl08bSekil('girisim','Diferencia de presión en el saco del aneurisma: espirales, duramadre cerrada, duramadre abierta','','Los valores de presión son esquemáticos; diferencia = PAM − PIC [[K7 s. 1133–1134]]')}
<ul><li><b>Exploración inicial.</b> Se registran los hallazgos neurológicos y se investigan la hipertensión, la enfermedad renal, la cardiopatía y la enfermedad cerebrovascular isquémica. [[K7 s. 1132]] Los cambios frecuentes del ECG tras la HSA no indican por sí solos una cardiopatía subyacente. [[K7 s. 1132]] La elevación de la troponina se asocia a daño miocárdico y puede anunciar un mal desenlace; también puede aparecer miocardiopatía por estrés. [[K7 s. 1132–1133]]</li>
<li><b>Premedicación.</b> En la mayoría de los pacientes conscientes y con PIC normal tras la rotura, la sedación administrada para evitar una nueva hemorragia se mantiene hasta la inducción. [[K7 s. 1133]] Si la PIC sigue elevada, la premedicación se limita o no se administra para evitar la hipercapnia. [[K7 s. 1133]]</li>
<li><b>Sangre y circulación.</b> Como la rotura o la nueva hemorragia pueden causar una pérdida de sangre mortal, la sangre debe estar disponible de inmediato antes de empezar la cirugía. [[K7 s. 1133]] La monitorización intraarterial de la presión es útil. Deben evitarse los aumentos bruscos de presión durante la intubación y el estímulo quirúrgico. [[K7 s. 1133]] Una carga moderada de volumen ayuda a lograr una profundidad anestésica adecuada sin reducir excesivamente la presión. [[K7 s. 1133]] En quienes reciben bloqueantes de los canales de calcio, antagonistas de los receptores de la angiotensina o IECA, la vasodilatación sistémica y la reducción de la resistencia predisponen a la hipotensión. [[K7 s. 1133]] En la sala de neurorradiología, el equipo también debe estar preparado para monitorizar y modificar la presión como en la cirugía abierta. [[K7 s. 1133]]</li></ul>
<p>La hipotensión controlada se ha utilizado para facilitar el clipaje reduciendo la presión arterial media y la tensión transmural en la pared del aneurisma. [[K7 s. 1133–1134]] Puede disminuir la probabilidad de rotura o de nueva hemorragia y, si se produce una hemorragia, limitar la pérdida de sangre y mejorar la visión quirúrgica. [[K7 s. 1134]] La elevación ligera de la cabeza y un anestésico volátil usados a la vez aumentan el efecto de los fármacos hipotensores. [[K7 s. 1134]]</p>
<p>Ante una rotura no deseada, el cirujano puede solicitar hipotensión transitoria para controlar la hemorragia. [[K7 s. 1134]] Durante la colocación del clip puede usarse la monitorización neurofisiológica para detectar una posible isquemia y, en los aneurismas grandes de la arteria basilar, raramente se recurre a la parada circulatoria en hipotermia. [[K7 s. 1134]] Si el estado neurológico lo permite, se extuba a la mayoría de los pacientes al final de la cirugía y el despertar rápido permite la exploración neurológica en el quirófano antes del traslado a cuidados intensivos. [[K7 s. 1134]]</p></section>

<section class="wrap blk ders-sec" id="kl08b-avm"><h2>De la arteria nutricia al despertar en la MAV</h2>
<p class="intro">La malformación arteriovenosa es un trastorno del desarrollo que forma fístulas arteriovenosas y que suele crecer con el tiempo. [[K7 s. 1134]]</p>
${kl08bSekil('avm','MAV: arteria nutricia, nido, vena de drenaje y fases del tratamiento','','Esquemático [[K7 s. 1134–1135]]')}
<p>La MAV puede manifestarse a cualquier edad. La hemorragia es más frecuente en el grupo de 10–30 años y se presenta como hemorragia intracerebral más que como hemorragia subaracnoidea. [[K7 s. 1134]] La cefalea y las convulsiones también son motivos frecuentes de consulta. [[K7 s. 1134]] El flujo sanguíneo alto con resistencia vascular baja raramente puede provocar insuficiencia cardiaca de alto gasto. [[K7 s. 1134]]</p>
<p>Durante la embolización pueden aparecer embolización no deseada de arterias que irrigan cerebro normal, embolia sistémica o embolia pulmonar. [[K7 s. 1134]] Tras la resección, la alteración de la autorregulación en el cerebro normal restante puede causar hiperemia y tumefacción. [[K7 s. 1134–1135]]</p></section>

<section class="wrap blk ders-sec" id="kl08b-inme"><h2>Ictus isquémico agudo: antes y después de abrir el vaso</h2>
<p class="intro">En la oclusión proximal de una arteria cerebral de gran calibre, los estudios aleatorizados han mostrado que la intervención endovascular urgente mejora notablemente el desenlace frente a la trombólisis sola. [[K7 s. 1135]]</p>
${kl08bSekil('inme','¿Cómo cambian el tPA y la recanalización el objetivo de presión?','','El eje temporal y la zona de hipertensión relativa son esquemáticos (el libro no da cifras); objetivos de presión [[K7 s. 1135]]')}
${kl08bSekil('inme_res','Trombectomía mecánica en la arteria cerebral media',kl08bResimMetni('trombektomi'),'Dibujo esquemático, no está a escala.')}
<p>Las opciones de tratamiento son la intervención endovascular, la trombólisis con tPA o ambas a la vez. [[K7 s. 1135]] Con el principio de «el tiempo es cerebro», el objetivo es la revascularización más temprana posible y preparativos como la colocación de un catéter arterial no deben retrasar el tratamiento endovascular. [[K7 s. 1135]] Sin tratamiento, el riesgo de muerte y discapacidad es inmediato y los autores señalan que estos pacientes cumplen los criterios de la categoría 5E de la clasificación ASA del estado físico. [[K7 s. 1135]]</p>
<p>En análisis posteriores de los primeros estudios, la anestesia general durante la embolectomía endovascular se asoció a peores resultados que la sedación y la monitorización. [[K7 s. 1135]] Sin embargo, muchos centros prefieren la anestesia general y en muchos pacientes es necesaria. [[K7 s. 1135]]</p></section>

<section class="wrap blk ders-sec" id="kl08b-p1"><h2>Part I · Verdadero/Falso múltiple</h2>
<div class="viz"><div data-viz="mtf" data-q="kl08b-1"></div></div>
<div class="viz"><div data-viz="mtf" data-q="kl08b-2"></div></div>
<div class="viz"><div data-viz="mtf" data-q="kl08b-3"></div></div></section>
<section class="wrap blk ders-sec" id="kl08b-p2"><h2>Part II · SOE 3 · Anestesia clínica</h2>
<div class="kl08b-vaka"><h3>Presentación del caso</h3><p>El cuadro consiste en cefalea súbita e intensa y vómitos, sin déficit focal evidente en la exploración. [[K7 s. 1130]] Sospecha una rotura de aneurisma. ¿Cómo comunica la gravedad de la hemorragia y cómo se prepara para la embolización con espirales?</p></div>
<details><summary>Esquema de respuesta</summary><ol>
<li>Registro el nivel de consciencia y la exploración neurológica, informo de la gravedad clínica con Hunt–Hess o WFNS y de la distribución de la sangre en la TC con Fisher. [[K7 s. 1130–1132]]</li>
<li>Investigo la enfermedad cardiaca, renal y cerebrovascular asociada y valoro la elevación de la troponina como posible daño miocárdico. [[K7 s. 1132]] Planifico la sedación según la PIC. [[K7 s. 1133]]</li>
<li>Dejo la sangre preparada, monitorizo la presión arterial y evito tanto el aumento brusco en la intubación como el descenso excesivo con la anestesia. [[K7 s. 1133]] Comento con el equipo la heparina, el contraste, el valor objetivo del tiempo de coagulación activado y la posible necesidad de protamina. [[K7 s. 1133]]</li>
<li>En el despertar valoro el estado neurológico. [[K7 s. 1134]] En el seguimiento vigilo la nueva hemorragia, la hidrocefalia y la isquemia tardía. [[K7 s. 1131]]</li></ol></details>
<p><b>Dibuje/Explique.</b> Dibuje las dos ramas que, con el mismo GCS, conducen a WFNS II y III y explique después qué grado de Fisher corresponde a una capa fina de sangre y cuál a un coágulo focal en la TC. [[K7 s. 1131]]</p>
<details><summary>Posibles preguntas adicionales</summary><ul><li>¿Por qué cambia la premedicación si la PIC está elevada?</li><li>¿Por qué un descenso rápido de la PIC antes de abrir la duramadre favorece el resangrado?</li><li>¿Qué mecanismos pueden explicar que el cuadro clínico persista tras la HSA pese a la mejoría angiográfica?</li></ul></details></section>
<section class="wrap blk ders-sec" id="kl08b-ozet"><h2>Resumen</h2><ul>
<li>En el trauma, la oxigenación, la protección cervical y la corrección de la circulación se realizan a la vez que la valoración neurológica. [[K7 s. 1125]]</li>
<li>En la HSA, valore por separado la gravedad clínica y la carga de sangre en la TC; a la isquemia tardía pueden contribuir también mecanismos distintos del vasoespasmo. [[K7 s. 1130–1132]]</li>
<li>En la resección de una MAV, prepárese para la pérdida de sangre y, después, para la hiperemia y la hipertensión del despertar. [[K7 s. 1134–1135]]</li>
<li>En el ictus isquémico, no retrase la apertura del vaso y decida cómo controlar la presión arterial según el uso de tPA y la recanalización. [[K7 s. 1135]]</li></ul>
<div data-viz="tamam" data-modul="klinik" data-bolum="08b"></div>
<nav class="kl08b-gecis" aria-label="Navegación entre lecciones"><a href="#/dersler/klinik/08a">← Hipertensión intracraneal, masas supratentoriales y cirugía de fosa posterior</a><a href="#/dersler/klinik/08c">Siguiente: Cirugía de columna y resección de tumores hipofisarios →</a></nav></section>`
};
