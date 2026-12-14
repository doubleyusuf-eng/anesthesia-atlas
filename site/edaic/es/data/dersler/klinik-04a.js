VERI.sorular = VERI.sorular || {};
VERI.sorular['kl04a-1'] = {
  no: 1, kok: 'Seguridad de la bomba y del circuito', kagit: 'Paper B · Anestesia clínica', kaynak: '[[K7 s. 812–815]]',
  onermeler: [
    {t:'En la bomba centrífuga, la velocidad de giro por sí sola determina el caudal.', d:false, n:'Como la presión distal modifica el flujo, el caudal se monitoriza con un caudalímetro. [[K7 s. 813–814]]'},
    {t:'La bomba de rodillos puede enviar aire al paciente desde un reservorio vacío.', d:true, n:'La bomba comprime también una línea que contiene aire y empuja su contenido hacia delante. [[K7 s. 812–813]]'},
    {t:'Para detectar la obstrucción del filtro arterial, la presión se mide a la entrada del filtro.', d:true, n:'Con este fin se vigila la presión de la línea arterial previa al filtro. [[K7 s. 814]]'},
    {t:'En el oxigenador de membrana, la variable principal para ajustar la PaCO₂ es el porcentaje de oxígeno.', d:false, n:'La PaCO₂ se ajusta con el flujo total de gas que pasa por el lado gaseoso de la membrana. [[K7 s. 813]]'},
    {t:'El aspirador de cardiotomía envía primero la sangre a un reservorio de lavado independiente.', d:false, n:'La sangre aspirada por el sistema de cardiotomía vuelve al reservorio principal; la recogida y el lavado por separado pertenecen al sistema de recuperación de hematíes. [[K7 s. 814–815]]'}
  ]
};
VERI.sorular['kl04a-2'] = {
  no: 2, kok: 'Protección miocárdica y reperfusión', kagit: 'Paper B · Anestesia clínica', kaynak: '[[K7 s. 816–820]]',
  onermeler: [
    {t:'La cardioplejía con potasio detiene el corazón en diástole.', d:true, n:'Cuando sube el potasio extracelular, la diferencia de potencial transmembrana disminuye y se produce una parada diastólica. [[K7 s. 818]]'},
    {t:'La distensión ventricular mejora la perfusión subendocárdica.', d:false, n:'La distensión reduce el flujo subendocárdico y aumenta la demanda de oxígeno. [[K7 s. 818]]'},
    {t:'La cardioplejía retrógrada puede administrarse por el seno coronario.', d:true, n:'El catéter se avanza desde la aurícula derecha hasta el seno coronario. [[K7 s. 818]]'},
    {t:'Al inicio de la reperfusión se evita la hipercalcemia.', d:true, n:'La acumulación de calcio intracelular tras la isquemia puede contribuir a la lesión miocárdica. [[K7 s. 819–820]]'},
    {t:'Tras abrir la pinza se concede al corazón un tiempo de recuperación en vacío.', d:true, n:'Dejar que el corazón se contraiga en vacío durante 5–10 min antes de retirar la CEC limita su carga metabólica. [[K7 s. 820]]'}
  ]
};
VERI.sorular['kl04a-3'] = {
  no: 3, kok: 'Temperatura, inflamación y fármacos', kagit: 'Paper B · Anestesia clínica', kaynak: '[[K7 s. 816–822]]',
  onermeler: [
    {t:'El intervalo de temperatura indicado para la CEC tibia es de 20–32 °C.', d:false, n:'En la CEC tibia se puede dejar que la temperatura descienda espontáneamente a 30–35 °C. [[K7 s. 816]]'},
    {t:'La superficie del circuito activa el complemento solo por la vía clásica.', d:false, n:'Además de la vía clásica, también se activa la vía alternativa. [[K7 s. 821]]'},
    {t:'Al iniciarse la CEC, la concentración plasmática de la mayoría de los fármacos hidrosolubles desciende con rapidez.', d:true, n:'Los relajantes musculares no despolarizantes son un ejemplo de este grupo. [[K7 s. 821]]'},
    {t:'Los ácidos grasos libres liberados por la heparina aumentan la unión de los fármacos a las proteínas plasmáticas.', d:false, n:'Los ácidos grasos libres pueden competir con los fármacos por los sitios de unión. [[K7 s. 821–822]]'},
    {t:'Durante la CEC, con una infusión a velocidad constante, la concentración sanguínea suele ir disminuyendo.', d:false, n:'La disminución de la eliminación y del metabolismo suele provocar acumulación con el tiempo. [[K7 s. 822]]'}
  ]
};

const KL04A_NAV = [
  ['devre','Vía de la sangre'], ['pompa','Cabezal de la bomba'], ['yardim','Circuitos auxiliares'],
  ['sogutma','Hipotermia'], ['koruma','Miocardio'], ['pleji','Cardioplejía'],
  ['donus','Reperfusión'], ['yanit','Respuesta sistémica'], ['ilac','Fármacos'],
  ['guven','Seguridad quirúrgica'], ['p1','Part I'], ['p2','Part II'], ['ozet','Resumen']
];

const KL04A_OKUMA = {
  antegrad: [
    ['Pinza aórtica','Con la pinza cerrada, la sangre que la máquina envía al cuerpo no llega a los ostia de las arterias coronarias y el flujo coronario se detiene. [[K7 s. 817]]'],
    ['Punta del catéter anterógrado','La punta está en la aorta proximal, entre la pinza y la válvula aórtica. [[K7 s. 817–818]] La cardioplejía administrada por esta vía entra en la circulación coronaria en sentido anterógrado. [[K7 s. 818]]'],
    ['Ostium coronario','La solución que entra en las arterias coronarias puede no llegar en cantidad suficiente más allá de una estenosis grave, y la zona que más necesita protección puede quedar insuficientemente protegida. [[K7 s. 819]]'],
    ['Válvula aórtica','La válvula aórtica es el límite, en el lado cardiaco, del segmento de aorta donde se sitúa el catéter de cardioplejía. [[K7 s. 817–818]] Una válvula competente impide la fuga de sangre de la aorta al ventrículo izquierdo. [[K7 s. 814]]']
  ],
  "devre": [
    [
      'Bomba de rodillos',
      'La sangre que sale del reservorio pasa primero por el oxigenador y el intercambiador de calor; después la bomba de rodillos la empuja a través del filtro hacia la cánula arterial. [[K7 s. 812–814]]'
    ],
    [
      'Bomba centrífuga',
      'Observe la posición de la bomba. El cabezal centrífugo suele estar entre la salida del reservorio y la entrada del oxigenador, y, a igual velocidad de giro, el caudal disminuye al aumentar la presión de salida. [[K7 s. 813–814]]'
    ]
  ],
  "pompa": [
    [
      'Cabezal de dos brazos',
      'A medida que los brazos que parten del centro giran, los rodillos avanzan a lo largo del tubo e impulsan hacia delante la sangre contenida en el tubo de luz ancha. [[K7 s. 813]]'
    ],
    [
      'Rodillo',
      'El rodillo comprime el tubo contra la carcasa. [[K7 s. 813]] Si la compresión se mantiene sin llegar a la oclusión completa, se limita el traumatismo mecánico excesivo de los hematíes. [[K7 s. 813]]'
    ],
    [
      'Tubo de la bomba',
      'Si la línea procedente del reservorio contiene aire, el cabezal de rodillos sigue comprimiendo el tubo y puede enviar aire al paciente desde el circuito. [[K7 s. 812–813]]'
    ]
  ],
  "yardim": [
    [
      'Vena pulmonar superior derecha',
      'En este abordaje, el catéter entra por la vena pulmonar superior derecha y avanza hacia el interior del corazón desde la desembocadura de la vena en la aurícula izquierda. [[K7 s. 815]]'
    ],
    [
      'Aurícula izquierda',
      'Siga el tramo del catéter dentro de la aurícula. La aurícula izquierda es el espacio de paso que une la entrada de la vena pulmonar con la válvula mitral. [[K7 s. 815]]'
    ],
    [
      'Válvula mitral',
      'Para vaciar el ventrículo izquierdo por esta vía, el catéter debe atravesar el orificio de la válvula mitral y su punta debe quedar en el ventrículo. [[K7 s. 815]]'
    ],
    [
      'Punta del catéter de venteo',
      'Incluso en la CEC total, la sangre que se acumula se aspira por la punta. [[K7 s. 815]] La sangre aspirada con la bomba de venteo llega normalmente al reservorio venoso principal después de pasar por el filtro. [[K7 s. 815]]'
    ]
  ],
  "sogutma": [
    [
      'CEC tibia',
      'Si se permite que la temperatura central descienda espontáneamente, se puede conseguir una CEC tibia a 30–35 °C, y la perfusión sistémica se mantiene con la bomba. [[K7 s. 816]]'
    ],
    [
      'Hipotermia sistémica',
      'Mientras continúa la circulación con la bomba, la sangre que pasa por el intercambiador de calor puede enfriarse. [[K7 s. 813]] Reducir la temperatura central a 20–32 °C disminuye la demanda metabólica de oxígeno. [[K7 s. 816]]'
    ],
    [
      'Parada circulatoria',
      'En reparaciones complejas, descender a 15–18 °C puede permitir hasta 60 min de parada circulatoria total, con el corazón y la máquina detenidos a la vez. [[K7 s. 816]]'
    ]
  ],
  "koruma": [
    [
      'Pinza cerrada',
      'Cuando se interrumpe el flujo coronario, se altera la oxidación de los ácidos grasos y la célula obtiene su energía sobre todo por vía anaerobia. [[K7 s. 817]] El agotamiento rápido de los fosfatos de alta energía se acompaña de una acidosis cada vez más profunda. [[K7 s. 817]]'
    ],
    [
      'Ventrículo lleno',
      'Con la distensión aumenta la demanda de oxígeno mientras disminuye el flujo hacia la capa subendocárdica de la pared cardiaca. [[K7 s. 818]] Si ese mismo corazón entra en fibrilación, el consumo puede aumentar todavía más. [[K7 s. 818]]'
    ],
    [
      'Pinza abierta',
      'Aunque se abra la pinza, si la presión arterial es baja o el injerto está obstruido, acodado o en espasmo, la irrigación del miocardio distal puede seguir siendo insuficiente. [[K7 s. 817]]'
    ]
  ],
  "pleji": [
    [
      'Anterógrada',
      'La solución administrada desde la raíz aórtica, entre la pinza y la válvula, entra en las arterias coronarias, pero puede no llegar en cantidad suficiente al miocardio distal a una estenosis grave. [[K7 s. 817–819]]'
    ],
    [
      'Retrógrada',
      'La punta del catéter colocado desde la aurícula derecha está en el seno coronario. [[K7 s. 818]] Poder proteger la zona distal a una obstrucción coronaria avanzada es una de las razones por las que los cirujanos prefieren esta vía. [[K7 s. 819]]'
    ],
    [
      'Combinada',
      'Las vías anterógrada y retrógrada pueden usarse juntas para complementarse. [[K7 s. 819]] Algunos centros han comunicado mejores resultados con este abordaje que con cualquiera de las dos vías por separado. [[K7 s. 819]]'
    ]
  ],
  "donus": [
    [
      'Antes de abrir la pinza',
      'Como la autorregulación coronaria cambia, justo antes de retirar la pinza se reduce la presión de perfusión sistémica. [[K7 s. 820]] Con una solución con poco potasio o con cardioplejía de sangre caliente se pueden arrastrar los metabolitos. [[K7 s. 820]]'
    ],
    [
      'Primer flujo',
      'Cuando se retira la pinza y la sangre vuelve a llegar al lecho coronario, la presión de perfusión sistémica se lleva en una primera fase a unos 40 mmHg. [[K7 s. 820]]'
    ],
    [
      'Aumento gradual',
      'Tras este primer periodo de presión baja, la presión se aumenta gradualmente y se mantiene en torno a 70 mmHg. [[K7 s. 820]]'
    ],
    [
      'Corazón vacío',
      'El objetivo es mantener baja la demanda metabólica mientras el corazón vuelve a contraerse sin carga. [[K7 s. 820]] Antes de intentar la separación se concede un periodo de recuperación de 5–10 min y se corrigen la acidosis y la hipoxemia. [[K7 s. 820]]'
    ]
  ],
  "yanit": [
    [
      'Complemento',
      'En la sangre que contacta con la superficie del circuito se activan a la vez la vía alternativa del complemento y la vía clásica. [[K7 s. 821]] El efecto de la vía clásica se extiende a las plaquetas, la coagulación, el plasminógeno y la calicreína. [[K7 s. 821]]'
    ],
    [
      'Plaquetas',
      'Aunque el contacto mecánico activa las plaquetas, los receptores glucoproteicos de su superficie se alteran y disminuyen. [[K7 s. 821]] La pérdida de función se suma a otros trastornos de la hemostasia y puede aumentar la hemorragia. [[K7 s. 821]]'
    ],
    [
      'Leucocitos',
      'El contacto mecánico de la sangre con el dispositivo activa también los leucocitos y puede desarrollarse una respuesta inflamatoria similar a la de la sepsis. [[K7 s. 821]] La eliminación de leucocitos reduce la inflamación. [[K7 s. 821]]'
    ]
  ],
  "ilac": [
    [
      'Hidrosoluble',
      'Cuando el líquido de cebado se mezcla con la sangre, el volumen de distribución se amplía de forma brusca y el nivel sanguíneo de la mayoría de los fármacos hidrosolubles desciende con rapidez. [[K7 s. 821]]'
    ],
    [
      'Liposoluble',
      'En ese mismo momento inicial, el cambio del nivel sanguíneo de fármacos liposolubles como el fentanilo y el sufentanilo puede ser insignificante. [[K7 s. 821]]'
    ],
    [
      'Infusión continua',
      'La menor perfusión renal y hepática reduce la eliminación, y la hipotermia enlentece el metabolismo. [[K7 s. 822]] A diferencia de la dilución brusca al conectar el circuito, con una infusión continua la concentración sanguínea puede ir aumentando. [[K7 s. 821–822]]'
    ]
  ],
  "guven": [
    [
      'Vena cava',
      'Durante la canulación, la manipulación del corazón o de las venas cavas puede impedir el llenado del ventrículo y, como consecuencia, la presión arterial puede caer. [[K7 s. 808]]'
    ],
    [
      'Se pinza la aorta',
      'En la cirugía aórtica, al colocar la pinza aumenta bruscamente la poscarga del ventrículo izquierdo. [[K7 s. 809]] En un paciente con mala función ventricular o con enfermedad coronaria pueden aparecer isquemia e insuficiencia aguda. [[K7 s. 809]]'
    ],
    [
      'Despinzamiento aórtico',
      'Si a la caída brusca de la poscarga se suman la pérdida de sangre y los metabolitos ácidos vasodilatadores procedentes de la parte inferior del cuerpo, tras retirar la pinza puede aparecer una hipotensión grave. [[K7 s. 809–810]]'
    ]
  ]
};
SAYFALAR['dersler/klinik/04a'] = {
  grup:'dersler', eyebrow:'Clínica · Capítulo 4 · Lección 04a',
  baslik:'Circulación extracorpórea: circuito, hipotermia, cardioplejía y efectos fisiológicos',
  lede:'El circuito de CEC mantiene la circulación sistémica. [[K7 s. 810]] La pinza aórtica, en cambio, interrumpe el flujo coronario. [[K7 s. 817]] Para proteger el corazón hay que considerar por separado el soporte circulatorio y la propia demanda de oxígeno del miocardio. [[K7 s. 816–818]]',
  html:`
<nav class="wrap ders-nav" aria-label="En esta lección">${KL04A_NAV.map(([id,ad])=>`<button type="button" data-scroll="kl04a-${id}">${ad}</button>`).join('')}</nav>
<section class="wrap blk ders-sec kl04a-ders" id="kl04a-devre"><h2>¿Cómo va la sangre del paciente a la máquina y de la máquina al paciente?</h2>
<p class="intro">En la circulación extracorpórea (CEC), casi toda la sangre llega a las arterias sistémicas sin pasar por el corazón ni los pulmones. [[K7 s. 807]] En la CEC total, la máquina asegura el intercambio de gases y el flujo sanguíneo sistémico. [[K7 s. 810]]</p>
<div class="viz"><h3>Elija la bomba, cambie el nivel del reservorio y siga el recorrido de la sangre</h3><div data-viz="kl04a_devre">${KL04A_OKUMA.devre.map(([,metin]) => '<p>'+metin+'</p>').join('')}</div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Los componentes del circuito y su orden se dibujaron según el diseño básico de la Figura 22–1 de K7; las proporciones son esquemáticas. [[K7 s. 811–814]]</p></div>
<p><b>Extremo venoso.</b> Una o dos cánulas colocadas en la aurícula derecha, en la vena cava superior o inferior o en la vena femoral llevan la sangre al reservorio por un tubo. [[K7 s. 812]] Cuanto mayor es la diferencia de altura entre el paciente en decúbito y el reservorio situado más abajo, mayor es la diferencia de presión que permite el drenaje. [[K7 s. 812]] En cambio, el aumento de la resistencia de la cánula o del tubo reduce el flujo. [[K7 s. 812]]</p>
<p>La línea llena de líquido funciona como un sifón. [[K7 s. 812]] El aire que entra en la línea venosa puede formar un tapón de aire e interrumpir el flujo. [[K7 s. 812]] Si el drenaje es insuficiente, sobre todo con una cánula venosa pequeña, se puede aplicar vacío controlado al reservorio de pared rígida o apoyar el drenaje con una bomba centrífuga. [[K7 s. 812]]</p>
<p><b>Intercambio de gases.</b> En la disposición del libro con bomba de rodillos, la sangre pasa por gravedad desde la parte inferior del reservorio al oxigenador. [[K7 s. 812]] Al otro lado de una membrana de silicona fina y permeable a los gases hay una mezcla gaseosa con predominio de oxígeno, a la que con frecuencia se añade un anestésico volátil. [[K7 s. 812–813]] La PaO₂ se ajusta cambiando el porcentaje de oxígeno, y la PaCO₂ cambiando el flujo total de gas que atraviesa la membrana, de forma independiente. [[K7 s. 813]]</p>
<p><b>Intercambio de calor.</b> La sangre que sale del oxigenador se enfría o se calienta por conducción, según la temperatura del agua que circula por un compartimento aparte. [[K7 s. 813]] En la sangre que se calienta disminuye la solubilidad de los gases. [[K7 s. 813]] Para atrapar las burbujas que pueden formarse durante el recalentamiento, la unidad incluye un filtro o una trampa. [[K7 s. 813]]</p>
<p><b>Extremo arterial.</b> La sangre impulsada por la bomba pasa por un último filtro arterial y vuelve al paciente por una cánula colocada generalmente en la aorta ascendente y, con menos frecuencia, en la arteria femoral. [[K7 s. 814]] Si la válvula aórtica es competente, la sangre reinfundida no refluye hacia el ventrículo izquierdo. [[K7 s. 814]] La presión arterial media suele estar por debajo de lo normal y el flujo sistémico suele ser no pulsátil. [[K7 s. 810]]</p>
<h3>Antes de iniciar la CEC</h3>
<ul><li>En las máquinas modernas, el reservorio, el oxigenador y el intercambiador de calor pueden estar en una única unidad desechable. [[K7 s. 811]] La bomba principal, el filtro arterial y los tubos venosos y arteriales completan el circuito. [[K7 s. 811]] Junto con filtros adicionales y alarmas, en la línea se vigilan la presión, la saturación de oxígeno y la temperatura. [[K7 s. 811]]</li>
<li>Al circuito del adulto se suelen añadir 1200–1800 mL de líquido de cebado sin burbujas. [[K7 s. 812]] El líquido base suele ser una solución salina equilibrada, como el lactato de Ringer. [[K7 s. 812]] Se pueden añadir albúmina o almidón, manitol para favorecer la diuresis, 500–5000 unidades de heparina y bicarbonato. [[K7 s. 812]]</li>
<li>Cuando el líquido de cebado cristaloide se mezcla con la sangre circulante del adulto, el hematocrito suele descender aproximadamente al 22–27%. [[K7 s. 812]] En niños pequeños y en adultos con anemia grave se añade sangre al líquido de cebado para limitar la dilución excesiva. [[K7 s. 812]]</li>
<li>La máquina la maneja un perfusionista formado y certificado para ello. [[K7 s. 811]] Que el cirujano, el anestesiólogo y el perfusionista mantengan una comunicación abierta durante todo el procedimiento ayuda a anticipar el efecto circulatorio de cada maniobra quirúrgica sobre el corazón y los grandes vasos. [[K7 s. 810–811]]</li></ul>

<details><summary>El nivel del reservorio está bajando. ¿En qué vías buscaría la sangre?</summary>
<p>Siga primero el trayecto desde el paciente hasta el reservorio. La diferencia de altura entre el paciente y el reservorio y la resistencia de la línea venosa determinan el flujo entrante. [[K7 s. 812]] El aire de la línea puede cortar el sifón, y una cánula pequeña puede limitar el drenaje. [[K7 s. 812]]</p>
<p>Después, distinga adónde va la sangre aspirada del campo quirúrgico. La aspiración de cardiotomía devuelve la sangre al reservorio principal, mientras que la sangre que se dirige al sistema de recuperación de hematíes permanece en un reservorio aparte. [[K7 s. 814–815]] El uso intensivo de la segunda vía reduce el volumen del circuito, sobre todo en caso de hemorragia rápida. [[K7 s. 815]]</p></details>
</section>
<section class="wrap blk ders-sec kl04a-ders" id="kl04a-pompa"><h2>¿Qué implica una misma velocidad de giro en cada tipo de bomba?</h2>
<p class="intro">En la bomba de rodillos, cada revolución impulsa un volumen determinado. [[K7 s. 812]] En la bomba centrífuga, en cambio, a igual velocidad de giro, el flujo varía según la presión contra la que trabaja la bomba. [[K7 s. 813–814]]</p>
<div class="viz"><h3>Examine el cabezal de la bomba de rodillos</h3><div data-viz="kl04a_pompa">${KL04A_OKUMA.pompa.map(([,metin]) => '<p>'+metin+'</p>').join('')}</div><p class="viz-cap" aria-live="polite"></p></div>
<p><b>Bomba de rodillos.</b> Los rodillos de un cabezal de dos brazos (de desplazamiento positivo), accionado por un motor eléctrico, comprimen el tubo de gran diámetro contra la pared de la carcasa. [[K7 s. 813]] No cerrar el tubo por completo evita el traumatismo excesivo de los hematíes. [[K7 s. 813]] El flujo hacia delante es casi continuo, se mantiene pese a la resistencia que encuentra y es directamente proporcional al número de revoluciones por minuto. [[K7 s. 813]]</p>
<p>Si el reservorio se vacía, el mismo mecanismo puede empujar aire hasta la arteria del paciente y causar daño orgánico e incluso la muerte. [[K7 s. 807]] Por eso es importante la alarma de nivel bajo del reservorio. [[K7 s. 812]] Si se corta la electricidad, en algunos modelos entra en funcionamiento una batería de reserva. [[K7 s. 813]] Todas las bombas de rodillos tienen una manivela para accionarlas a mano, pero mantener el flujo así durante mucho tiempo es difícil. [[K7 s. 813]]</p>
<p><b>Bomba centrífuga.</b> Cuando giran los conos del interior de la carcasa de plástico, la sangre tomada por la entrada central se acelera hacia la periferia. [[K7 s. 813]] Su ubicación habitual es entre el reservorio y el oxigenador. [[K7 s. 814]] Si sube la presión distal, el caudal disminuye a igual velocidad de giro. [[K7 s. 813–814]] Para compensar la disminución registrada por el caudalímetro, se aumenta la velocidad de la bomba. [[K7 s. 813–814]] Al no ser oclusiva, causa menos daño mecánico a la sangre que la bomba de rodillos y no puede bombear aire al paciente. [[K7 s. 814]]</p>
<p><b>Flujo pulsátil.</b> En algunas bombas de rodillos se puede conseguir un flujo pulsátil variando la velocidad instantánea de giro del cabezal o añadiendo pulsaciones al flujo ya generado. [[K7 s. 814]] Las bombas centrífugas descritas en el libro no tienen esta opción. [[K7 s. 814]] Algunos clínicos piensan que el flujo pulsátil aumenta la perfusión tisular y la extracción de oxígeno y reduce la liberación de hormonas del estrés y la resistencia vascular sistémica. [[K7 s. 814]] Los resultados de la investigación son contradictorios y no hay consenso sobre el beneficio clínico. [[K7 s. 814]]</p>
<h3>¿Cómo se vigila el filtro arterial?</h3>
<ul><li>Con la aspiración de cardiotomía pueden entrar en el circuito trombos, gotas de grasa y fragmentos de tejido. [[K7 s. 814]] El filtro final reduce la probabilidad de embolia sistémica, pero pueden pasar partículas de tamaño inferior al de los poros del filtro (27–40 µm). [[K7 s. 814]]</li>
<li>Para detectar la obstrucción, la presión de la línea arterial se mide antes del filtro. [[K7 s. 814]] Paralela al filtro hay una derivación que normalmente está pinzada. [[K7 s. 814]]</li>
<li>El filtro retiene también las burbujas de gas, y el gas acumulado puede purgarse por la llave situada en su parte superior. [[K7 s. 814]]</li></ul>

</section>
<section class="wrap blk ders-sec kl04a-ders" id="kl04a-yardim"><h2>Sangre que vuelve del campo quirúrgico y del ventrículo izquierdo</h2>
<p class="intro">Las bombas auxiliares pueden usarse por separado para recoger la sangre del campo quirúrgico, vaciar el ventrículo izquierdo y administrar la cardioplejía. [[K7 s. 811]]</p>
<div class="viz"><h3>Siga el catéter de venteo desde la entrada hasta la punta</h3><div data-viz="kl04a_yardim">${KL04A_OKUMA.yardim.map(([,metin]) => '<p>'+metin+'</p>').join('')}</div><p class="viz-cap" aria-live="polite"></p></div>
<h3>¿En qué reservorio recoge la sangre?</h3>
<ul><li><b>Aspiración de cardiotomía.</b> La sangre tomada del campo quirúrgico va directamente al reservorio venoso principal y se suma de nuevo al volumen del circuito. [[K7 s. 814]] El precio es que la grasa aspirada y otros residuos pueden entrar en el circuito por la misma vía y producir embolias en los órganos. [[K7 s. 814]]</li>
<li><b>Sistema de recuperación de hematíes.</b> Cuando se ha reunido suficiente sangre en un reservorio aparte, o al final de la operación, la sangre se centrifuga, se lava y se devuelve al paciente. [[K7 s. 814–815]] Si en una hemorragia rápida la mayor parte de la aspiración se hace así, la sangre no vuelve de inmediato al reservorio principal y el volumen del circuito de CEC disminuye. [[K7 s. 815]]</li>
<li><b>Presión de aspiración.</b> Una presión negativa excesiva puede contribuir al traumatismo de los hematíes. [[K7 s. 815]] La alta presión negativa del aspirador estándar de pared daña demasiado los hematíes, por lo que la sangre recogida de ahí no puede usarse para la recuperación. [[K7 s. 815]]</li></ul>
<h3>¿Por qué se llena el ventrículo izquierdo en la CEC total?</h3>
<p>Las arterias bronquiales nacen de la aorta o de las arterias intercostales y aportan el flujo sanguíneo restante al pulmón. [[K7 s. 815]] Este flujo, la sangre procedente de las venas de Tebesio o una insuficiencia aórtica pueden volver a llenar el ventrículo izquierdo. [[K7 s. 815]] La insuficiencia aórtica puede deberse a un trastorno estructural de la válvula, pero también aparecer durante la manipulación quirúrgica del corazón. [[K7 s. 815]]</p>
<p>Cuando la distensión compromete la protección del miocardio, se necesita descompresión con un catéter de venteo. [[K7 s. 815]] El catéter introducido por la vena pulmonar superior derecha atraviesa la aurícula izquierda y la válvula mitral y llega al ventrículo izquierdo. [[K7 s. 815]] Las vías de acceso alternativas son el ápex del ventrículo izquierdo y la vía a través de la válvula aórtica. [[K7 s. 815]] La sangre aspirada suele pasar por el filtro y volver al reservorio venoso. [[K7 s. 815]]</p>
<h3>Cardioplejía y ultrafiltración</h3>
<p>La cardioplejía suele administrarse con una bomba auxiliar independiente, de modo que se pueden ajustar la presión y la velocidad de administración, y un intercambiador de calor aparte controla la temperatura de la solución. [[K7 s. 815]] Con menos frecuencia, la infusión se hace presurizando una bolsa de líquido intravenoso frío. [[K7 s. 815]]</p>
<p>La sangre puede dirigirse al ultrafiltro desde el lado arterial de la bomba principal o desde el reservorio venoso con una bomba auxiliar. [[K7 s. 815]] Mientras el agua y los electrolitos atraviesan por presión hidrostática la pared de las fibras capilares huecas, las células y las proteínas permanecen en el lado de la sangre. [[K7 s. 815]] Así se puede elevar el hematocrito sin transfusión. [[K7 s. 815]]</p>
</section>
<section class="wrap blk ders-sec kl04a-ders" id="kl04a-sogutma"><h2>Distinga el enfriamiento sistémico del enfriamiento del corazón</h2>
<p class="intro">Cada descenso de 10 °C en la temperatura corporal reduce a la mitad, en general, la demanda metabólica de oxígeno. [[K7 s. 816]] El grado de enfriamiento permite entender la diferencia entre la CEC, en la que la bomba sigue funcionando, y la parada circulatoria total transitoria. [[K7 s. 816]]</p>
<div class="viz"><h3>Cambie la temperatura y lea la demanda de oxígeno</h3><div data-viz="kl04a_sogutma">${KL04A_OKUMA.sogutma.map(([,metin]) => '<p>'+metin+'</p>').join('')}</div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">La curva se dibujó a partir de la regla «se reduce a la mitad por cada 10 °C»; el punto de partida de 37 °C es esquemático. [[K7 s. 816–817]]</p></div>
<ul><li><b>Hipotermia sistémica.</b> Una vez iniciada la CEC, la temperatura central puede reducirse de forma controlada a 20–32 °C. [[K7 s. 816]] El grado de enfriamiento aplicado para limitar el daño orgánico puede variar. [[K7 s. 810]]</li>
<li><b>CEC tibia.</b> Se puede dejar que la temperatura descienda espontáneamente a 30–35 °C. [[K7 s. 816]] Por tanto, la CEC tibia es también un abordaje que permite que la temperatura central baje por debajo de lo normal. [[K7 s. 816]]</li>
<li><b>Hipotermia profunda.</b> En reparaciones complejas, enfriar hasta 15–18 °C puede permitir hasta 60 min de parada circulatoria total, con el corazón y la bomba detenidos a la vez. [[K7 s. 816]]</li></ul>
<p>El enfriamiento puede alterar la función plaquetaria, causar coagulopatía y deprimir la contractilidad miocárdica. [[K7 s. 816]] Al terminar la intervención quirúrgica se vuelve a la temperatura corporal normal recalentando con el intercambiador de calor. [[K7 s. 816]]</p>
<p><b>¿Qué temperatura se mide?</b> Aplicar una mezcla con hielo alrededor del corazón es hipotermia tópica. [[K7 s. 810]] La temperatura miocárdica se mide con frecuencia de forma directa y suele desearse que sea de 10–15 °C. [[K7 s. 817]] Este valor es distinto de los intervalos indicados para la temperatura central del paciente. [[K7 s. 816–817]]</p>
<p><b>Profundidad de la anestesia.</b> La hipotermia por debajo de 34 °C aumenta la potencia de los anestésicos generales. [[K7 s. 808]] Si no se administra anestésico, sobre todo en la fase de recalentamiento, pueden producirse un despertar intraoperatorio y un recuerdo posterior del episodio. [[K7 s. 808]]</p>
</section>
<section class="wrap blk ders-sec kl04a-ders" id="kl04a-koruma"><h2>¿Por qué es vulnerable el miocardio durante el pinzamiento aórtico?</h2>
<p class="intro">La pinza aórtica impide por completo que el flujo sistémico de la bomba llegue a las arterias coronarias. [[K7 s. 817]] Para proteger el miocardio hay que reducir el consumo de energía mientras el flujo coronario está interrumpido. [[K7 s. 817]]</p>
<div class="viz"><h3>Compare el aporte de oxígeno con la demanda en la pared del ventrículo izquierdo</h3><div data-viz="kl04a_koruma">${KL04A_OKUMA.koruma.map(([,metin]) => '<p>'+metin+'</p>').join('')}</div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Las barras solo indican la dirección; la escala es esquemática. [[K7 s. 817–818]]</p></div>
<p>En la cirugía cardiaca, una reparación rápida y completa es importante junto con la limitación del traumatismo físico sobre el corazón. [[K7 s. 816]] Casi todos los pacientes sufren al menos una lesión miocárdica pequeña, pero con una buena protección la mayor parte de la lesión puede ser reversible. [[K7 s. 816]] El deterioro hemodinámico antes o después de la CEC y la técnica quirúrgica también pueden causar daño, pero la causa más frecuente parece ser una protección insuficiente durante la CEC. [[K7 s. 816]]</p>
<h3>¿Dónde se produce un desequilibrio entre el aporte y el consumo de oxígeno?</h3>
<ul><li><b>Cuando se interrumpe el flujo coronario</b>, la principal fuente de energía de la célula pasa a ser el metabolismo anaerobio y se altera la oxidación de los ácidos grasos. [[K7 s. 817]] Los fosfatos de alta energía se agotan con rapidez, la acidosis progresa y el calcio se acumula dentro de la célula. [[K7 s. 817]]</li>
<li><b>Cuando el ventrículo entra en fibrilación</b>, la demanda de oxígeno del miocardio puede aumentar de forma peligrosa. [[K7 s. 818]] La distensión también aumenta el consumo de oxígeno y reduce el aporte al alterar el flujo subendocárdico. [[K7 s. 818]] La coexistencia de ambas situaciones es especialmente perjudicial. [[K7 s. 818]]</li>
<li><b>Cuando se abre la pinza</b>, la presión arterial baja, la obstrucción de la boca del injerto, el espasmo de la arteria coronaria o del injerto y la lesión por reperfusión pueden causar isquemia. [[K7 s. 817]] Un injerto de longitud inadecuada puede acodarse, y al girar el corazón se pueden comprimir o doblar las coronarias. [[K7 s. 817]] Los trombos, las plaquetas, el aire, la grasa y los restos de ateroma son también fuentes de embolia coronaria. [[K7 s. 817]]</li></ul>
<h3>¿Qué hallazgo buscaría y en qué paciente?</h3>
<p>El riesgo es máximo en quienes tienen mala función ventricular antes de la operación, un ventrículo hipertrófico o una enfermedad coronaria grave y difusa. [[K7 s. 816]] El miocardio situado tras una estenosis coronaria avanzada es especialmente vulnerable. [[K7 s. 817]] Como la sensibilidad de los pacientes y las técnicas de protección empleadas varían, es difícil establecer un tiempo de pinzamiento o de CEC seguro para todos. [[K7 s. 817]] Aunque muchas veces es inevitable, una CEC de más de 120 min aumenta el riesgo. [[K7 s. 817]]</p>
<p>Un gasto cardiaco bajo al final de la CEC, un empeoramiento de la función ventricular en la ecocardiografía transesofágica (ETE) o una arritmia sugieren una protección insuficiente. [[K7 s. 816]] Como el marcapasos eléctrico se usa con frecuencia, puede ser difícil reconocer signos de isquemia en el electrocardiograma. [[K7 s. 816]] La función sistólica y diastólica del miocardio aturdido tras la isquemia y la reperfusión se recupera con el tiempo y suele responder a los inotrópicos positivos. [[K7 s. 816–817]] La necrosis, en cambio, produce un daño permanente. [[K7 s. 817]]</p>
<p>En la reperfusión pueden contribuir al daño los radicales libres derivados del oxígeno, la entrada excesiva de calcio en la célula, la interacción anormal entre el endotelio y los leucocitos y el edema celular. [[K7 s. 816]] El uso de inotrópicos positivos o de sales de calcio en cantidad innecesaria también puede aumentar la lesión miocárdica perioperatoria. [[K7 s. 818]]</p>
</section>
<section class="wrap blk ders-sec kl04a-ders" id="kl04a-pleji"><h2>¿Qué protege la cardioplejía con potasio?</h2>
<p class="intro">La detención de la actividad eléctrica y mecánica con potasio reduce el gasto de energía, y el enfriamiento disminuye el consumo basal de oxígeno del miocardio. [[K7 s. 817]] El objetivo es preservar la integridad celular y los fosfatos de alta energía disponibles. [[K7 s. 817]]</p>
<div class="viz"><h3>Siga el recorrido de la cardioplejía por el lecho coronario</h3><div data-viz="kl04a_pleji">${KL04A_OKUMA.pleji.map(([,metin]) => '<p>'+metin+'</p>').join('')}</div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">La disposición de los vasos y el control deslizante de la estenosis son esquemáticos. [[K7 s. 818–819]]</p></div>
<p>Una vez iniciada la CEC y pinzada la aorta, se administra a la circulación coronaria una solución cristaloide o de sangre y cristaloide rica en potasio. [[K7 s. 818]] El aumento del potasio extracelular reduce la diferencia de potencial a través de la membrana y el corazón se detiene en diástole. [[K7 s. 818]] La primera dosis puede ser fría, o una dosis inicial caliente puede ir seguida de la administración fría. [[K7 s. 817]]</p>
<p>La cardioplejía fría suele administrarse de forma intermitente y necesita repetirse aproximadamente cada 30 min. [[K7 s. 818]] Mientras la solución se va eliminando poco a poco, la sangre de la aorta descendente vecina y el aire más cálido del quirófano calientan el miocardio. [[K7 s. 818]] Las dosis repetidas pueden evitar también la acumulación excesiva de metabolitos que suprimen el metabolismo anaerobio. [[K7 s. 818]] Para mantener la protección pueden ayudar la hipotermia sistémica y la mezcla con hielo aplicada al corazón. [[K7 s. 817]]</p>
<h3>Relacione el contenido de la solución con su función</h3>
<ul><li><b>Potasio.</b> Aunque las fórmulas varían, el intervalo indicado para el K⁺ en la dosis inicial es de 10–40 mEq/L. [[K7 s. 818–819]] El libro señala además que la concentración se mantiene por debajo de 40 mEq/L para limitar la sobrecarga de potasio y la hiperpotasemia al final de la CEC. [[K7 s. 819]]</li>
<li><b>Sodio.</b> Como la isquemia tiende a aumentar el sodio intracelular, su concentración en la solución suele ser menor que en el plasma (&lt;140 mEq/L). [[K7 s. 819]]</li>
<li><b>Calcio y magnesio.</b> Para la integridad celular se necesita una pequeña cantidad de calcio (0,7–1,2 mmol/L). [[K7 s. 819]] Para limitar la entrada excesiva de calcio en la célula, con frecuencia se añade magnesio (1,5–15 mmol/L). [[K7 s. 819]]</li>
<li><b>Tampón.</b> Para limitar la acumulación de metabolitos ácidos se usa con más frecuencia bicarbonato; la histidina y el trometamol (THAM) son otras opciones. [[K7 s. 819]] Se ha comunicado una mejor protección miocárdica con soluciones de perfusión alcalinas. [[K7 s. 819]]</li>
<li><b>Otros aditivos.</b> Se puede añadir manitol hipertónico para limitar el edema celular, y lidocaína o glucocorticoides por sus posibles efectos estabilizadores de la membrana. [[K7 s. 819]] La glucosa, el glutamato y el aspartato pueden aportar sustrato energético, pero el objetivo principal de la protección es reducir el consumo. [[K7 s. 817–819]]</li></ul>
<h3>Vehículo y vía de administración</h3>
<div class="viz"><h3>Encuentre la punta del catéter entre la pinza y la válvula</h3><div data-viz="kl04a_antegrad">${KL04A_OKUMA.antegrad.map(([,metin]) => '<p>'+metin+'</p>').join('')}</div><p class="viz-cap" aria-live="polite"></p></div>
<p>En Norteamérica se usa con frecuencia la sangre como vehículo de la cardioplejía. [[K7 s. 819]] El contenido de oxígeno de la solución administrada con sangre oxigenada puede ser mayor que el del cristaloide, y algunos pacientes de alto riesgo pueden beneficiarse de la cardioplejía con sangre. [[K7 s. 819]]</p>
<p>El catéter anterógrado se coloca en la aorta proximal, entre la válvula aórtica y la pinza. [[K7 s. 817–818]] Como por esta vía puede no llegar suficiente solución más allá de una estenosis avanzada, muchos cirujanos administran cardioplejía retrógrada con un catéter colocado desde la aurícula derecha en el seno coronario. [[K7 s. 818–819]] Algunos centros han comunicado mejores resultados cuando se usan ambas direcciones juntas que con cada una por separado. [[K7 s. 819]]</p>
<p>Se ha propuesto que la cardioplejía continua con sangre caliente podría ser superior a la administración fría intermitente, pero muchos cirujanos evitan la administración continua para disponer de un campo quirúrgico sin sangre. [[K7 s. 819]] Trabajar en una normotermia verdadera también preocupa por la pérdida de la posible protección que la hipotermia sistémica ofrece frente a la lesión cerebral. [[K7 s. 819]]</p>
<details><summary>Con la pinza aórtica cerrada, ¿por qué el flujo sistémico no protege el miocardio?</summary>
<p>Mientras la sangre administrada por la cánula arterial llega al cuerpo, la pinza aórtica aísla las arterias coronarias de ese flujo. [[K7 s. 817]] Por eso la punta del catéter que administra la solución anterógrada en la raíz aórtica queda entre la pinza y la válvula. [[K7 s. 817–818]]</p>
<p>Que la solución se administre por la entrada correcta no demuestra que cada territorio coronario quede protegido por igual. [[K7 s. 819]] Las células situadas tras una estenosis avanzada son especialmente sensibles a la isquemia, y precisamente en esa zona puede ser insuficiente la cantidad de solución anterógrada que llega. [[K7 s. 817–819]] Explique la justificación de la administración retrógrada por el seno coronario a partir de este problema de distribución. [[K7 s. 819]]</p></details>
</section>
<section class="wrap blk ders-sec kl04a-ders" id="kl04a-donus"><h2>¿Cómo se maneja la reperfusión al abrir la pinza?</h2>
<p class="intro">Tras un periodo isquémico prolongado, el restablecimiento del flujo sanguíneo puede provocar un aumento rápido del calcio intracelular, una lesión extensa y, a veces, necrosis. [[K7 s. 819]] Como la autorregulación coronaria cambia, hay que controlar de cerca la presión de reperfusión. [[K7 s. 820]]</p>
<div class="viz"><h3>Siga la presión de reperfusión fase por fase</h3><div data-viz="kl04a_donus">${KL04A_OKUMA.donus.map(([,metin]) => '<p>'+metin+'</p>').join('')}</div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Solo ≈40 y ≈70 mmHg y 5–10 min proceden del libro; el eje de tiempo es esquemático. [[K7 s. 820]]</p></div>
<ul><li><b>Antes de abrir la pinza.</b> Una cardioplejía con menos potasio puede arrastrar los metabolitos acumulados. [[K7 s. 820]] La otra opción es un último lavado con cardioplejía sanguínea caliente. [[K7 s. 820]] Así, mientras se eliminan los metabolitos, también pueden reponerse los sustratos energéticos. [[K7 s. 820]]</li>
<li><b>Al reiniciarse el flujo.</b> Justo antes de retirar la pinza se reduce la presión de perfusión sistémica. [[K7 s. 820]] Tras abrir la pinza, la presión se lleva primero a unos 40 mmHg y después se aumenta de forma gradual y se mantiene en torno a 70 mmHg. [[K7 s. 820]] En la reperfusión temprana se evita la hipercalcemia. [[K7 s. 820]]</li>
<li><b>Antes de retirar la CEC.</b> Dejar 5–10 min más para que el corazón se contraiga de nuevo y se recupere en vacío limita la demanda metabólica. [[K7 s. 820]] Antes de intentar separar al paciente de la bomba se corrigen la acidosis y la hipoxemia. [[K7 s. 820]]</li>
<li><b>Radicales libres.</b> En la lesión por isquemia–reperfusión pueden intervenir radicales derivados del oxígeno. [[K7 s. 819]] El manitol, que puede eliminarlos, puede atenuar la lesión y con frecuencia se añade tanto a la cardioplejía como al líquido de cebado del circuito. [[K7 s. 819–820]]</li></ul>
<h3>Eliminación del aire y primera eyección</h3>
<p>En las intervenciones a corazón abierto, es esencial eliminar el aire de las cavidades cardiacas y aplicar venteo antes de la primera eyección y al comenzar esta. [[K7 s. 818]] El objetivo es evitar la embolia aérea coronaria y la embolia aérea cerebral, que puede causar un ictus. [[K7 s. 818]] También hay que eliminar el aire de los injertos de derivación coronaria. [[K7 s. 818]]</p>
<p>Incluso una burbuja pequeña, según el volumen de aire y la localización de la burbuja, puede alterar la función ventricular al final de la CEC. [[K7 s. 818]] En el paciente en decúbito supino, el ostium coronario derecho queda más arriba en la raíz aórtica, por lo que el aire puede llegar a él con más facilidad que al izquierdo. [[K7 s. 818]]</p>
<h3>Si el corazón no se contrae bien</h3>
<p>Además de una protección insuficiente, un lavado incompleto de la cardioplejía o que el corazón no tenga tiempo de recuperarse pueden causar asistolia, bloqueo de la conducción o contracción débil. [[K7 s. 820]] La administración de un volumen excesivo de solución con mucho potasio puede producir una hiperpotasemia sistémica que persiste después de la CEC. [[K7 s. 820]] Las sales de calcio contrarrestan en parte el efecto de la hiperpotasemia, pero el exceso de calcio puede agravar la lesión miocárdica. [[K7 s. 820]] En la evolución habitual, el rendimiento mejora con el tiempo a medida que los componentes de la cardioplejía se eliminan del corazón. [[K7 s. 820]]</p>
</section>
<section class="wrap blk ders-sec kl04a-ders" id="kl04a-yanit"><h2>¿Qué sistemas se activan cuando el circuito entra en contacto con la sangre?</h2>
<p class="intro">El inicio de la CEC se acompaña de un aumento de las hormonas del estrés y de una inflamación sistémica de intensidad variable. [[K7 s. 807]] La magnitud de la respuesta puede depender de la profundidad de la anestesia, la presión arterial, el tipo de reparación quirúrgica y el carácter pulsátil del flujo de la bomba. [[K7 s. 820]]</p>
<div class="viz"><h3>Elija qué sistema se activa en la superficie del circuito</h3><div data-viz="kl04a_yanit">${KL04A_OKUMA.yanit.map(([,metin]) => '<p>'+metin+'</p>').join('')}</div><p class="viz-cap" aria-live="polite"></p></div>
<ul><li><b>Respuesta endocrina.</b> Aumentan los niveles de catecolaminas, cortisol, arginina vasopresina y angiotensina. [[K7 s. 820]]</li>
<li><b>Respuesta humoral.</b> Se activan los sistemas del complemento, de la coagulación, de la fibrinólisis y de la calicreína. [[K7 s. 820]] El contacto de la sangre con la superficie interna del circuito estimula las vías alternativa (C3) y clásica del complemento. [[K7 s. 821]] La vía clásica activa además la cascada de la coagulación, las plaquetas, el plasminógeno y la calicreína. [[K7 s. 821]]</li>
<li><b>Respuesta celular.</b> El traumatismo mecánico dentro del circuito activa las plaquetas y los leucocitos y aumenta la producción de radicales libres derivados del oxígeno. [[K7 s. 821]] Puede desarrollarse una respuesta inflamatoria sistémica parecida a la de la sepsis o el traumatismo. [[K7 s. 821]]</li>
<li><b>Tendencia al sangrado.</b> La CEC modifica los receptores glucoproteicos de la superficie plaquetaria y reduce su número. [[K7 s. 821]] La disfunción resultante probablemente aumenta la hemorragia perioperatoria y agrava otros trastornos de la coagulación concomitantes. [[K7 s. 821]]</li></ul>
<h3>¿Atenuar la respuesta cambia el resultado clínico?</h3>
<p>La eliminación de leucocitos reduce la inflamación y puede reducir las complicaciones. [[K7 s. 821]] En algunos estudios, la cardioplejía con sangre leucorreducida mejoró la protección del miocardio. [[K7 s. 821]] La hemofiltración parece útil en niños y se piensa que está relacionada con la eliminación de citocinas inflamatorias. [[K7 s. 821]]</p>
<p>Los eliminadores de radicales, como las vitaminas C y E a dosis altas y el manitol, han mejorado los resultados en algunos estudios, pero su uso con este fin está en fase de investigación. [[K7 s. 821]] Los corticosteroides sistémicos antes y durante la CEC pueden modificar la respuesta inflamatoria. [[K7 s. 821]] El beneficio del uso sistemático de corticosteroides sistémicos o de estatinas sobre los resultados de los pacientes es controvertido. [[K7 s. 821]]</p>
<p>La aprotinina, un inhibidor de proteasas, redujo la inflamación y el sangrado quirúrgico tras la CEC. [[K7 s. 821]] El libro indica que, al extenderse su uso fuera de las indicaciones autorizadas, aumentó la mortalidad y que el fármaco ya no está disponible en Norteamérica. [[K7 s. 821]]</p>
<div class="note plain"><b>Nota del Atlas · Aprotinina en Europa.</b> El libro dice que la aprotinina no está disponible en Norteamérica; la Agencia Europea de Medicamentos levantó la suspensión en 2012. En Europa, el fármaco puede usarse con una indicación restringida en la cirugía de derivación coronaria aislada en adultos con alto riesgo de pérdida sanguínea importante.</div>
</section>
<section class="wrap blk ders-sec kl04a-ders" id="kl04a-ilac"><h2>Niveles de fármacos al iniciarse y durante la CEC</h2>
<p class="intro">Las causas del cambio brusco de concentración que se observa cuando el circuito se incorpora por primera vez a la circulación son distintas de las de la acumulación que aparece con el tiempo en una infusión continua. [[K7 s. 821–822]]</p>
<div class="viz"><h3>Compare el nivel sanguíneo del fármaco al iniciarse y durante la CEC</h3><div data-viz="kl04a_ilac">${KL04A_OKUMA.ilac.map(([,metin]) => '<p>'+metin+'</p>').join('')}</div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Las curvas solo indican la dirección; el libro no da valores numéricos. [[K7 s. 821–822]]</p></div>
<p><b>Primeros minutos.</b> La concentración plasmática y sérica de la mayoría de los fármacos hidrosolubles desciende con rapidez al inicio de la CEC; los relajantes musculares no despolarizantes son un ejemplo. [[K7 s. 821]] En la mayoría de los fármacos liposolubles, por ejemplo el fentanilo y el sufentanilo, este cambio puede ser clínicamente insignificante. [[K7 s. 821]]</p>
<p>La hemodilución aumenta de golpe el volumen de distribución y disminuye la unión a las proteínas. [[K7 s. 821]] Al cambiar la perfusión de los tejidos, también cambia la redistribución entre los compartimentos periférico y central. [[K7 s. 821]] Algunos fármacos, como los opioides, se unen a los componentes del circuito, pero el efecto de esto sobre la concentración sanguínea es insignificante. [[K7 s. 821]] Para los conceptos básicos de la distribución, consulte la lección <a href="#/dersler/farmakoloji/06b">Modelos compartimentales</a>.</p>
<p><b>Al administrar heparina.</b> La heparina provoca la liberación y activación de la lipoproteína lipasa. [[K7 s. 821]] Esta enzima descompone los triglicéridos plasmáticos en ácidos grasos libres. [[K7 s. 821–822]] Los ácidos grasos libres pueden competir con los fármacos por la unión a las proteínas plasmáticas y fijar los iones de calcio libres. [[K7 s. 822]]</p>
<p><b>Mientras continúa la infusión.</b> La menor perfusión hepática y renal reduce la eliminación, y la hipotermia enlentece el metabolismo. [[K7 s. 822]] Por ello, con una infusión a velocidad constante la concentración sanguínea suele ir aumentando. [[K7 s. 822]] Esto puede observarse incluso con una infusión controlada por objetivo, ajustada para mantener constante la concentración en el sitio de efecto. [[K7 s. 822]] Los datos farmacocinéticos del modelo proceden de pacientes sin CEC, pero la infusión controlada por objetivo de propofol puede ser una excepción a esta tendencia general. [[K7 s. 822]]</p>
</section>
<section class="wrap blk ders-sec kl04a-ders" id="kl04a-guven"><h2>¿Qué riesgo puede prever si conoce la fase de la intervención?</h2>
<p class="intro">La manipulación del corazón y de los grandes vasos puede alterar notablemente la circulación. [[K7 s. 810]] El anestesiólogo, al seguir en qué paso está el cirujano, puede anticipar el problema propio de ese paso. [[K7 s. 810]]</p>
<div class="viz"><h3>Elija el paso quirúrgico y siga el trazado de la presión arterial</h3><div data-viz="kl04a_guven">${KL04A_OKUMA.guven.map(([,metin]) => '<p>'+metin+'</p>').join('')}</div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">El trazado de presión es esquemático; el libro no da valores numéricos. [[K7 s. 808–810]]</p></div>
<h3>Preparación y entrada en la CEC</h3>
<ul><li><b>Reserva funcional.</b> Se evalúan en conjunto la tolerancia a la actividad, las medidas de contractilidad como la fracción de eyección, la localización y la gravedad de las estenosis coronarias, los movimientos de la pared, las presiones telediastólicas, el gasto cardiaco, las áreas valvulares y los gradientes. [[K7 s. 807]] La ETE bidimensional multiplano puede mostrar la función ventricular regional y global, el tamaño de las cavidades, la anatomía valvular y el aire intracardiaco. [[K7 s. 808]] <a href="#/dersler/klinik/04b">Preparación y ETE perioperatoria</a></li>
<li><b>Reesternotomía.</b> El ventrículo derecho o un injerto coronario previo pueden estar adheridos al esternón. [[K7 s. 807–808]] Como estas estructuras pueden lesionarse al reabrir el esternón, debe haber sangre disponible de inmediato para transfundir. [[K7 s. 807–808]]</li>
<li><b>Inducción y canulación.</b> El requerimiento de anestésicos es variable. Si hay una pérdida avanzada de función, los anestésicos se administran en dosis pequeñas y progresivas, y a medida que disminuye la función ventricular suele bajar la tolerancia a los agentes inhalados. [[K7 s. 808]] Al manipular el corazón y las venas cavas, el llenado ventricular puede alterarse y aparecer hipotensión. [[K7 s. 808]] En el taponamiento, la inducción de la anestesia general puede desencadenar una hipotensión grave y una parada cardiaca. [[K7 s. 809]]</li>
<li><b>Plan de hemostasia.</b> Para evitar la coagulación intravascular diseminada aguda y la formación de coágulos en la bomba, debe lograrse la anticoagulación antes de iniciar la CEC. [[K7 s. 808]] La reintervención, una coagulopatía existente, un procedimiento largo y complejo o el rechazo de hemoderivados (por ejemplo, en los testigos de Jehová) son situaciones en las que el tratamiento antifibrinolítico puede ser especialmente útil. [[K7 s. 808]] También se incluye en este grupo el alto riesgo de sangrado por la administración reciente de un inhibidor de la glucoproteína IIb/IIIa (abciximab, eptifibatida o tirofibán). [[K7 s. 808]]</li></ul>
<h3>Sangrado tras la CEC y protamina</h3>
<ul><li><b>Protamina.</b> Algunos efectos hemodinámicos adversos tienen origen inmunitario. [[K7 s. 808]] Cuando la protamina se administra lentamente, en 5–10 min, suele producir pocos efectos. [[K7 s. 808]] La vasodilatación causada por una administración rápida suele corregirse con sangre del oxigenador de la bomba y una dosis pequeña de fenilefrina. [[K7 s. 808–809]] En una reacción grave pueden aparecer depresión miocárdica e hipertensión pulmonar marcada. [[K7 s. 809]] En los pacientes diabéticos que usaron previamente insulina con protamina, como la NPH, el riesgo puede ser mayor. [[K7 s. 809]]</li>
<li><b>Sangrado persistente.</b> Tras una CEC de más de dos horas el sangrado es frecuente y a menudo tiene varias causas. [[K7 s. 809]] Se investigan un foco de sangrado quirúrgico, la reversión incompleta del efecto de la heparina, la trombocitopenia, la disfunción plaquetaria y el defecto de coagulación debido a la hipotermia. [[K7 s. 809]] También pueden ser responsables un trastorno de la hemostasia no reconocido previamente, un nuevo déficit de factores o una hipofibrinogenemia. [[K7 s. 809]]</li>
<li><b>Vigilancia del drenaje.</b> Sin defecto de la hemostasia, un drenaje torácico de más de 250–300 mL/h (10 mL/kg/h) en las dos primeras horas es excesivo y puede requerir una revisión quirúrgica. [[K7 s. 809]] Si la sangre se acumula en una zona mal drenada, puede desarrollarse un taponamiento y puede ser necesario reabrir el tórax de inmediato. [[K7 s. 809]]</li></ul>
<h3>Cambios de dirección en el cortocircuito (shunt) y en la cirugía vascular</h3>
<ul><li><b>Cortocircuito de derecha a izquierda.</b> Se evitan la acidosis, la hipercapnia, la hipoxia, el aumento del tono simpático y las presiones medias elevadas de la vía aérea, que aumentan la resistencia vascular pulmonar. [[K7 s. 809]] La hiperventilación con oxígeno al 100% y la hipocapnia resultante suelen ser eficaces para reducir la resistencia. [[K7 s. 809]] En el cortocircuito de izquierda a derecha, en cambio, pueden ser útiles la vasodilatación sistémica y el aumento de la resistencia pulmonar. [[K7 s. 809]]</li>
<li><b>Cirugía aórtica.</b> Cuando se pinza la aorta, el aumento brusco de la poscarga del ventrículo izquierdo puede causar insuficiencia aguda del ventrículo izquierdo e isquemia, sobre todo si hay disfunción ventricular o enfermedad coronaria. [[K7 s. 809]] La inestabilidad hemodinámica más marcada aparece tras abrir la pinza. [[K7 s. 809–810]] La caída brusca de la poscarga, el sangrado y los metabolitos ácidos vasodilatadores liberados por los tejidos isquémicos de la parte inferior del cuerpo pueden producir una hipotensión sistémica grave. [[K7 s. 809–810]]</li>
<li><b>Cirugía carotídea.</b> En el manejo anestésico se da prioridad a mantener una perfusión adecuada tanto del cerebro como del corazón. [[K7 s. 810]]</li></ul>

</section>
<section class="wrap blk ders-sec" id="kl04a-p1"><h2>Part I · Verdadero–falso múltiple</h2>
<div class="viz"><div data-viz="mtf" data-q="kl04a-1"></div></div>
<div class="viz"><div data-viz="mtf" data-q="kl04a-2"></div></div>
<div class="viz"><div data-viz="mtf" data-q="kl04a-3"></div></div></section>
<section class="wrap blk ders-sec" id="kl04a-p2"><h2>Part II · SOE 3 · Anestesia clínica</h2>
<div class="card soe-soru"><b>Pregunta inicial</b><p>La pinza aórtica está a punto de abrirse. Mientras se prepara la separación de la CEC, ve aire en las cavidades cardiacas. ¿Qué hace? Si las primeras contracciones son débiles, ¿cómo distingue las posibles causas? [[K7 s. 816–820]]</p></div>
<h3>Esquema de respuesta</h3><ol class="iskelet"><li>Valore con el equipo quirúrgico la eliminación del aire de las cavidades cardiacas y de los injertos, y la aplicación de venteo antes de la primera eyección y durante ella. [[K7 s. 818]]</li>
<li>Reduzca la presión de perfusión antes de abrir la pinza y, una vez abierta, llévela primero a unos 40 mmHg y después, de forma gradual, a unos 70 mmHg. [[K7 s. 820]]</li>
<li>Permita que el corazón se recupere en vacío durante 5–10 min y corrija la hipoxemia y la acidosis antes de la separación. [[K7 s. 820]]</li>
<li>Evalúe la función ventricular con ETE y considere la isquemia, la embolia aérea coronaria, la obstrucción o el acodamiento del injerto y la lesión por reperfusión. [[K7 s. 816–818]] Tenga en cuenta también el lavado incompleto de la cardioplejía y la hiperpotasemia persistente. [[K7 s. 820]]</li></ol>
<div class="note"><b>Dibuje/Explique.</b> Dibuje los puntos de entrada de la cardioplejía anterógrada y retrógrada, señalando la pinza aórtica, la válvula aórtica y el seno coronario. [[K7 s. 817–819]]</div>
<div class="note plain"><b>Preguntas adicionales</b><ul><li>En el paciente en decúbito supino, ¿a qué ostium coronario llega con más facilidad el aire? [[K7 s. 818]]</li><li>¿Por qué es especialmente perjudicial la distensión ventricular junto con la fibrilación? [[K7 s. 818]]</li><li>¿Qué característica a lo largo del tiempo distingue el miocardio aturdido de la necrosis? [[K7 s. 816–817]]</li></ul></div></section>
<section class="wrap blk ders-sec" id="kl04a-ozet"><h2>Resumen</h2><ul class="ozet">
<li>El nivel del reservorio se vigila para evitar que la bomba de rodillos envíe aire, y el caudalímetro para conocer el caudal real de la bomba centrífuga. [[K7 s. 812–814]]</li>
<li>La proporción de oxígeno de la mezcla gaseosa permite ajustar la PaO₂, y el flujo de gas que atraviesa el oxigenador permite ajustar la PaCO₂. [[K7 s. 813]]</li>
<li>La hipotermia reduce el consumo basal, y la cardioplejía con potasio detiene el trabajo eléctrico y mecánico. [[K7 s. 817–818]]</li>
<li>Eliminar el aire del corazón, aumentar gradualmente la presión de reperfusión y permitir su recuperación en vacío forman parte de la preparación para la separación. [[K7 s. 818–820]]</li>
<li>La CEC puede desencadenar inflamación y disfunción plaquetaria y modificar la distribución y la eliminación de los fármacos. [[K7 s. 820–822]]</li></ul>
<div data-viz="tamam" data-modul="klinik" data-bolum="04a"></div>
<nav class="ders-gec" aria-label="Entre lecciones"><a href="#/dersler/klinik/03h">← Anestesia en el paciente con trasplante cardiaco y evaluación del síncope perioperatorio</a><a href="#/dersler/klinik/04b">Siguiente: Preparación, monitorización y ETE perioperatoria en la cirugía cardiaca del adulto →</a></nav></section>`
};
