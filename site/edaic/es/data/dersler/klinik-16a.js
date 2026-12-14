VERI.sorular = VERI.sorular || {};
VERI.sorular['kl16a-1'] = {
  no:1, kok:'Evalúe la vía aérea y la ventilación durante la endoscopia laríngea.', kagit:'Paper B · Anestesia clínica', kaynak:'[[K7 s. 1469–1471]]',
  onermeler:[
    {t:'La traqueostomía evita la obstrucción intraoperatoria causada por la manipulación quirúrgica.',d:false,n:'Incluso después de la traqueostomía, la manipulación, un cuerpo extraño o una hemorragia pueden obstruir la vía aérea. [[K7 s. 1469]]'},
    {t:'La longitud del tubo microlaríngeo equivale a la de un tubo de adulto.',d:true,n:'A pesar de su luz estrecha, tiene la longitud de un tubo de adulto y un balón de alto volumen y baja presión. [[K7 s. 1470]]'},
    {t:'En la apnea intermitente, la evolución de la saturación de oxígeno determina el tiempo disponible para la cirugía.',d:true,n:'La apnea suele durar 2–3 minutos y su duración se ajusta a la saturación monitorizada con pulsioximetría. [[K7 s. 1471]]'},
    {t:'En la ventilación jet manual, la espiración se logra con presión activa.',d:false,n:'La espiración es pasiva y se deja tiempo suficiente para que salga el gas. [[K7 s. 1471]]'},
    {t:'Durante la ventilación jet, la capnografía mide de forma fiable el dióxido de carbono teleespiratorio.',d:false,n:'La dilución continua y marcada del gas alveolar altera la exactitud de la medición. [[K7 s. 1471]]'}
  ]
};
VERI.sorular['kl16a-2'] = {
  no:2, kok:'Evalúe las afirmaciones sobre los láseres de la vía aérea.', kagit:'Paper B · Anestesia clínica', kaynak:'[[K7 s. 1472–1475]]',
  onermeler:[
    {t:'El efecto tisular del láser de CO₂ es más superficial que el del láser YAG.',d:true,n:'Con su mayor longitud de onda, el láser de CO₂ es absorbido en mayor medida por el agua. [[K7 s. 1472]]'},
    {t:'La cinta metálica enrollada en el tubo protege también el balón.',d:false,n:'La cinta no protege el balón y su adhesivo puede inflamarse. [[K7 s. 1474]]'},
    {t:'Añadir azul de metileno al suero fisiológico del balón puede facilitar la detección de su rotura.',d:true,n:'Algunos profesionales tiñen el líquido del balón para hacer visible la fuga. [[K7 s. 1474]]'},
    {t:'El óxido nitroso favorece la combustión.',d:true,n:'No se usa óxido nitroso durante la cirugía láser de la vía aérea. [[K7 s. 1474]]'},
    {t:'El lavado bronquial es obligatorio en todo paciente tras un incendio.',d:false,n:'El libro recomienda valorar el lavado bronquial y los esteroides. [[K7 s. 1475]]'}
  ]
};
VERI.sorular['kl16a-3'] = {
  no:3, kok:'Evalúe el manejo perioperatorio de la cirugía nasal y sinusal.', kagit:'Paper B · Anestesia clínica', kaynak:'[[K7 s. 1475–1477]]',
  onermeler:[
    {t:'Si coinciden pólipos nasales y antecedente de alergia a la aspirina, el ketorolaco es adecuado para la analgesia postoperatoria.',d:false,n:'En estos pacientes se evitan los antiinflamatorios no esteroideos, incluido el ketorolaco. [[K7 s. 1475]]'},
    {t:'La dosis máxima indicada de cocaína intranasal es de 3 mg/kg.',d:true,n:'La cocaína se absorbe con rapidez por la mucosa nasal y su concentración sanguínea sistémica alcanza el máximo a los 30 minutos. [[K7 s. 1476]]'},
    {t:'Antes de la intervención nasal se deja actuar el anestésico local tópico durante al menos 10 minutos.',d:true,n:'La gasa o el aplicador de punta de algodón impregnados del fármaco permanecen en su sitio al menos 10 minutos antes de la instrumentación. [[K7 s. 1476]]'},
    {t:'Durante la disección sinusal, el cirujano puede querer comprobar el movimiento ocular.',d:true,n:'Dada la proximidad de la órbita, el cirujano puede solicitar una observación intermitente; hasta ese momento los ojos se protegen. [[K7 s. 1476–1477]]'},
    {t:'Los esfuerzos durante la extubación pueden aumentar la hemorragia al elevar la presión venosa.',d:true,n:'La tos y los esfuerzos aumentan la hemorragia postoperatoria. [[K7 s. 1477]]'}
  ]
};

const KL16A_METIN = {
  karar:[
    '¿Es posible la ventilación con presión positiva con mascarilla facial o mascarilla laríngea? [[K7 s. 1469]] ¿Es posible la intubación con laringoscopia directa o videolaringoscopia? [[K7 s. 1469]] Si ambas parecen posibles, planifique con el cirujano cómo mantener visible el campo quirúrgico y asegurar la ventilación necesaria durante todo el procedimiento. [[K7 s. 1468–1471]]',
    'Si la ventilación con mascarilla no parece posible, que la intubación parezca factible no basta por sí sola como garantía. [[K7 s. 1469]] Asegure la vía aérea por una vía alternativa antes de la inducción. [[K7 s. 1469]]',
    'Si la intubación con laringoscopia directa o videolaringoscopia no parece posible, elija una vía alternativa antes de la inducción, aunque se espere poder ventilar con mascarilla. [[K7 s. 1469]] Las opciones son la intubación fibroóptica con el paciente despierto y la traqueostomía con anestesia local. [[K7 s. 1469]]',
    'Cuando no parecen posibles ni la ventilación con presión positiva con mascarilla ni la intubación con laringoscopia estándar, planifique con el cirujano la vía aérea alternativa antes de la inducción. [[K7 s. 1468–1469]] Para el abordaje con el paciente despierto, valore su colaboración y confirme que el personal capaz de realizar una traqueostomía urgente y el material adecuado están disponibles de inmediato. [[K7 s. 1467–1469]]'
  ],
  mlt:[
    'Observe el cuerpo delgado del tubo y la parte que pasa por el nivel de la laringe donde trabajará el cirujano. [[K7 s. 1470–1471]] Este tubo es más largo que un tubo pediátrico estándar de pequeño calibre, por lo que puede usarse en la tráquea del adulto. [[K7 s. 1470]] Resiste mejor la compresión que un tubo estándar del mismo diámetro. [[K7 s. 1470]]',
    'El balón, que parece ancho respecto al cuerpo, es de alto volumen y baja presión. [[K7 s. 1470]] Si en un adulto se usa un tubo pediátrico estándar del mismo diámetro, el balón de pequeño volumen aumenta la presión sobre la mucosa traqueal. [[K7 s. 1470]]',
    'Con el tubo colocado se puede ventilar con presión positiva y administrar anestesia inhalatoria a través de él, y el CO₂ teleespiratorio puede monitorizarse de forma continua. [[K7 s. 1470–1471]] Cuando el cirujano necesita ver la comisura posterior o las cuerdas vocales, incluso el tubo estrecho puede ocluir el campo visual. [[K7 s. 1471]]'
  ],
  zaman:[
    'Cuando el tampón impregnado de anestésico local contacta con el tabique y la pared lateral, el objetivo es bloquear la sensibilidad que transmiten los nervios etmoidal anterior y esfenopalatino. [[K7 s. 1476]] Si se prefiere cocaína, la misma aplicación proporciona anestesia y vasoconstricción de la mucosa. [[K7 s. 1476]]',
    'Para trabajar con instrumentos se espera que hayan pasado al menos 10 minutos desde la aplicación tópica. [[K7 s. 1476]] Que haya transcurrido ese tiempo no demuestra que el bloqueo sea suficiente en todo paciente; con frecuencia se necesita refuerzo con anestésico local submucoso. [[K7 s. 1476]]',
    'La concentración sanguínea sistémica de cocaína alcanza su máximo a los 30 minutos de la administración. [[K7 s. 1476]] Este dato refleja la rápida absorción a través de la mucosa asociada a efectos adversos cardiovasculares; el tiempo de espera antes de instrumentar es distinto. [[K7 s. 1476]]'
  ],
  dolasim:[
    'Durante la laringoscopia y la intervención quirúrgica el estímulo se intensifica de forma brusca. [[K7 s. 1471–1472]] Si la profundidad anestésica se mantiene sin cambios, este periodo puede manifestarse con elevación de la presión. [[K7 s. 1472]] Hablar con el cirujano sobre cuándo comenzará el estímulo ayuda a hacer coincidir el apoyo de acción corta con el momento en que se necesite. [[K7 s. 1468]] [[K7 s. 1472]]',
    'En el periodo tranquilo entre dos laringoscopias, el estímulo quirúrgico puede ser mínimo. [[K7 s. 1471–1472]] Si se mantiene sin cambios el nivel anestésico necesario para el estímulo más intenso, el siguiente problema puede ser la hipotensión. [[K7 s. 1472]] El enfoque que propone el libro consiste en añadir apoyo de acción corta durante el periodo de estímulo intenso sobre un nivel basal moderado. [[K7 s. 1472]]'
  ],
  jet:[
    'El chorro de oxígeno administrado a 30–50 psi por el puerto lateral del laringoscopio atraviesa la glotis. [[K7 s. 1471]] Durante 1–2 segundos de inspiración, el chorro arrastra también el aire ambiente y a los pulmones llega una mezcla de oxígeno y aire (efecto Venturi). [[K7 s. 1471]]',
    'Al interrumpir el chorro se deja tiempo para una espiración pasiva de 4–6 segundos. [[K7 s. 1471]] Observe el movimiento de la pared torácica. [[K7 s. 1467]] [[K7 s. 1471]] Si no se deja tiempo suficiente para la salida del gas, puede producirse atrapamiento aéreo y barotrauma. [[K7 s. 1471]]'
  ],
  jet_res:[
    'El chorro de O₂ a alta presión administrado por el puerto lateral del laringoscopio de suspensión es una opción cuando el tubo obstruye la visión quirúrgica. [[K7 s. 1471]]'
  ],
  isik:[
    'La longitud de onda del láser de CO₂ es de 10.600 nm. [[K7 s. 1472]] A esta mayor longitud de onda, el agua absorbe más radiación y el haz penetra menos en el tejido, por lo que el efecto es más limitado y superficial. [[K7 s. 1472]]',
    'En el láser de granate de itrio y aluminio (YAG) la longitud de onda es de 1064 o 1320 nm. [[K7 s. 1472]] El haz, menos absorbido por el agua que el del láser de CO₂, llega más profundamente al tejido. [[K7 s. 1472]]'
  ],
  tup:[
    'El cuerpo flexible de acero inoxidable es relativamente resistente a la ignición por el pulso láser. [[K7 s. 1473]] El cuerpo metálico puede conducir el calor y reflejar el haz. [[K7 s. 1473]]',
    'Llenar el balón proximal con suero fisiológico ayuda a absorber la energía térmica. [[K7 s. 1473]] Algunos profesionales añaden azul de metileno al suero fisiológico para ver la fuga cuando el balón se rompe. [[K7 s. 1474]]',
    'Cuando el balón proximal es perforado por el láser y pierde su líquido, el balón distal mantiene el sellado de la vía aérea. [[K7 s. 1473]] Un balón bien ajustado ayuda a limitar la concentración de oxígeno en la faringe. [[K7 s. 1474]]'
  ],
  yangin:[
    'Detenga de inmediato la ventilación y retire de la vía aérea el tubo en llamas. [[K7 s. 1475]] Si hay otros materiales en llamas, retírelos también. [[K7 s. 1475]]',
    'Corte de inmediato el flujo de aire y oxígeno en la máquina de anestesia y desconecte el circuito de la máquina. [[K7 s. 1475]]',
    'Sumerja el tubo retirado en agua. [[K7 s. 1475]] El fuego en la vía aérea puede apagarse con suero fisiológico. [[K7 s. 1475]]',
    'Restablezca la ventilación con mascarilla facial y después vuelva a intubar al paciente. [[K7 s. 1475]]',
    'Examine la vía aérea y asegúrese de haber retirado todos los fragmentos de cuerpo extraño. [[K7 s. 1475]] Evalúe el daño mediante broncoscopia, radiografías de tórax seriadas y gasometrías arteriales. [[K7 s. 1475]]',
    'Tras la valoración del daño, considere si son necesarios el lavado bronquial y el tratamiento con esteroides. [[K7 s. 1475]]'
  ],
  sinus:[
    'Debido a la estrecha vecindad entre los senos y la órbita, durante la intervención endoscópica puede producirse una fractura de la pared orbitaria. [[K7 s. 1477]]',
    'La vecindad de las celdillas etmoidales con la órbita explica por qué el cirujano puede querer comprobar los movimientos oculares durante la disección. [[K7 s. 1476–1477]]',
    'El seno maxilar está debajo de la órbita. [[K7 s. 1477]] La apertura del seno maxilar (Caldwell–Luc) es una de las intervenciones que se realizan en esta región. [[K7 s. 1475]]'
  ]
};
const kl16aSekil = (ad, baslik) => `<figure class="viz kl16a-sekil"><div class="viz-head"><h3>${baslik}</h3></div><div data-viz="kl16a_${ad}">${KL16A_METIN[ad].map(m => '<p>'+m+'</p>').join('')}</div><figcaption class="viz-cap" aria-live="polite"></figcaption></figure>`;
const kl16aNav = [['plan','Decisión sobre la vía aérea'],['vent','Ventilación'],['isik','Láser y tejido'],['tup','Tubo y balones'],['yangin','Incendio'],['sinus','Nariz y senos'],['p1','Part I'],['p2','Part II'],['ozet','Resumen']];

SAYFALAR['dersler/klinik/16a'] = {
  grup:'dersler', eyebrow:'Clínica · Capítulo 16 · Lección 16a', baslik:'Endoscopia de la vía aérea, seguridad con láser y cirugía nasosinusal',
  lede:'¿Cómo mantiene abierto el campo que el cirujano necesita ver? Si se va a usar láser en la misma vía aérea mientras se administra oxígeno, ¿cómo cambia su plan? [[K7 s. 1469–1474]]',
  html:`
<nav class="wrap ders-nav" aria-label="En esta lección">${kl16aNav.map(([id,ad])=>`<button type="button" data-scroll="kl16a-${id}">${ad}</button>`).join('')}</nav>
<section class="wrap blk ders-sec" id="kl16a-plan"><h2>Dos decisiones distintas antes de la inducción</h2>
<p class="intro">El cirujano que trabaja dentro de la vía aérea o muy cerca de ella y el anestesista, sobre todo si la anatomía está alterada, planifican juntos cómo abrir, mantener y proteger la vía aérea. [[K7 s. 1468–1469]]</p>
${kl16aSekil('karar','Valore por separado la posibilidad de ventilar y de intubar')}
<p>La endoscopia comprende la laringoscopia diagnóstica o quirúrgica, la microlaringoscopia con microscopio quirúrgico, la esofagoscopia y la broncoscopia. [[K7 s. 1469]] Estos procedimientos pueden acompañarse de cirugía láser. [[K7 s. 1469]]</p>
<h3>¿Cómo cambian la decisión la anamnesis y la exploración?</h3>
<ul><li><b>Motivo de consulta.</b> La disfonía (en especial la ronquera), el estridor o la hemoptisis pueden conducir a una exploración endoscópica de la vía aérea superior. [[K7 s. 1469]]</li>
<li><b>Posible causa.</b> Se investigan aspiración de cuerpo extraño, traumatismo de las vías respiratoria o digestiva, papiloma, estenosis traqueal, tumor y disfunción de las cuerdas vocales. [[K7 s. 1469]]</li>
<li><b>Datos disponibles.</b> Antes de establecer el plan, complete la anamnesis y la exploración centradas en la vía aérea. [[K7 s. 1469]] Los hallazgos de una laringoscopia indirecta o una nasofaringoscopia fibroóptica previas suelen ser determinantes. [[K7 s. 1469]] Cuando proceda, revise o solicite la curva flujo–volumen, radiografías, TC, ecografía o RM. [[K7 s. 1469]]</li>
<li><b>Premedicación.</b> Si existe riesgo de obstrucción de la vía aérea superior, evite la premedicación sedante. [[K7 s. 1469]] Una hora antes de la cirugía, 0,2–0,3 mg de glicopirrolato pueden reducir las secreciones y mejorar la visión. [[K7 s. 1469–1470]] Con este fin, la vía intramuscular tiene un efecto más intenso y duradero que la intravenosa. [[K7 s. 1469–1470]]</li></ul>
<p>Si la vía aérea suscita serias dudas y el paciente colabora, puede optarse por una laringoscopia directa o fibroóptica con el paciente despierto. [[K7 s. 1467–1468]] Si no se logra la colaboración, puede considerarse la intubación directa o fibroóptica tras una inducción inhalatoria que conserve la respiración espontánea. [[K7 s. 1468]] Para la traqueostomía urgente deben estar disponibles de inmediato un equipo experimentado y el material. [[K7 s. 1468]] Incluso tras una traqueostomía, la manipulación, la hemorragia o un cuerpo extraño pueden obstruir la vía aérea durante el procedimiento. [[K7 s. 1469]]</p>
<details><summary>Advertencias sobre otras cirugías mencionadas al comienzo del capítulo</summary><ul>
<li>En la disección cervical, la tiroidectomía o la parotidectomía, el cirujano puede pedir que se evite el bloqueo neuromuscular para identificar y proteger el nervio accesorio espinal o el facial mediante estimulación directa. [[K7 s. 1468]]</li>
<li>En la disección radical del cuello, la estimulación del seno carotídeo y del ganglio estrellado se asocia con fluctuaciones de la presión, bradicardia, arritmia, parada sinusal y prolongación del QT. [[K7 s. 1468]] La infiltración de anestésico local en la vaina carotídea suele atenuar estas respuestas. [[K7 s. 1468]] En la disección bilateral, la denervación de los senos y los cuerpos carotídeos puede causar hipertensión postoperatoria y pérdida del estímulo respiratorio hipóxico. [[K7 s. 1468]]</li>
<li>En la reconstrucción maxilofacial o la cirugía ortognática, si se prevé dificultad para ventilar con mascarilla o para intubar, la vía aérea se asegura antes de la anestesia general. [[K7 s. 1468]] Si existe riesgo de obstrucción por edema de la lengua o la faringe, se plantea una observación estrecha y, si es necesario, mantener la intubación. [[K7 s. 1468]]</li>
<li>En la timpanoplastia no se usa óxido nitroso, o se suspende antes de colocar el injerto. [[K7 s. 1468]]</li></ul></details>
<p><a href="#/dersler/anatomi/01c">Ir a la lección de Anatomía · Laringe</a></p></section>

<section class="wrap blk ders-sec" id="kl16a-vent"><h2>Oxigenación, ventilación e inmovilidad durante la endoscopia</h2>
<p class="intro">Para el laringoscopio de suspensión, el masetero debe estar suficientemente relajado y el campo quirúrgico debe permanecer inmóvil. [[K7 s. 1467]] [[K7 s. 1470]] Como la intensidad del estímulo cambia con rapidez, hay que mantener a la vez la oxigenación, la ventilación y la estabilidad circulatoria. [[K7 s. 1470]]</p>
${kl16aSekil('jet','Ciclo jet manual · Siga la entrada y la salida del gas')}
${kl16aSekil('jet_res','Laringoscopio de suspensión y montaje del jet manual')}
<h3>Elección de la ventilación según la visión quirúrgica</h3>
${kl16aSekil('mlt','Tubo microlaríngeo · Cuerpo estrecho, balón ancho')}
<ul><li><b>Presión positiva con tubo de pequeño calibre.</b> Es el método más utilizado. [[K7 s. 1470]] La intubación protege de la aspiración, permite administrar anestesia inhalatoria y monitorizar de forma continua el CO₂ teleespiratorio. [[K7 s. 1470–1471]]</li>
<li><b>Tubo microlaríngeo.</b> Los tubos estrechos estándar están diseñados para niños, resultan cortos para la tráquea del adulto y sus balones de pequeño volumen ejercen alta presión sobre la mucosa. [[K7 s. 1470]] El tubo microlaríngeo especial puede tener un diámetro de 4,0, 5,0 o 6,0 mm. [[K7 s. 1470]] Su cuerpo, de la longitud de un tubo de adulto, es más rígido que el de un tubo estándar del mismo diámetro y se colapsa menos con la presión. [[K7 s. 1470]] Su balón, grande en relación con la luz, funciona con alto volumen y baja presión. [[K7 s. 1470]]</li>
<li><b>Oxígeno por catéter traqueal.</b> El tubo puede estorbar la visión y el trabajo en la cirugía de la comisura posterior o de las cuerdas vocales. [[K7 s. 1471]] La insuflación de oxígeno a alto flujo por un catéter fino puede mantener la oxigenación en el paciente con buena función pulmonar. [[K7 s. 1471]] Si no hay respiración espontánea, la ventilación es insuficiente en los procedimientos largos. [[K7 s. 1471]]</li>
<li><b>Apnea intermitente.</b> Ventile con presión positiva administrando oxígeno con mascarilla o tubo y deje después al cirujano el intervalo de apnea. [[K7 s. 1471]] Determine el intervalo, habitualmente de 2–3 minutos, según lo bien que se mantenga la saturación en el pulsioxímetro. [[K7 s. 1471]] Los riesgos de este método son la hipoventilación y la hipercapnia, la imposibilidad de restablecer la vía aérea y la aspiración pulmonar. [[K7 s. 1471]]</li>
<li><b>Ventilación jet.</b> Cuando se aplica ventilación jet manual por el puerto lateral del laringoscopio, se requiere anestesia intravenosa total. [[K7 s. 1471]] En el método de alta frecuencia, se inyecta gas 80–300 veces por minuto a través de una cánula fina o de un tubo en la tráquea. [[K7 s. 1471]] Como en la ventilación jet el gas alveolar se diluye de forma continua y considerable, la capnografía no refleja de forma fiable el CO₂ teleespiratorio. [[K7 s. 1471]]</li></ul>
<h3>Anestesia hasta el último estímulo quirúrgico</h3>
${kl16aSekil('dolasim','Respuesta de la presión arterial a los cambios del estímulo quirúrgico')}
<p>En la endoscopia ambulatoria se desea una recuperación rápida, pero puede necesitarse una relajación muscular profunda hasta el último momento. [[K7 s. 1470]] De los no despolarizantes de acción intermedia, rocuronio, vecuronio o cisatracurio pueden administrarse en bolos intermitentes o en perfusión. [[K7 s. 1470]] Es uno de los pocos usos de la perfusión de succinilcolina, aunque el hecho de que el sugammadex pueda revertir el bloqueo profundo por rocuronio o vecuronio ha reducido mucho el empleo de esta opción. [[K7 s. 1470]]</p>
<p>La edad avanzada y el consumo intenso y prolongado de tabaco y alcohol predisponen a algunos pacientes a la enfermedad cardiovascular. [[K7 s. 1471]] El estímulo intenso de las laringoscopias repetidas alterna con los periodos tranquilos intermedios, y la frecuencia cardiaca y la presión pueden fluctuar de forma marcada. [[K7 s. 1471–1472]] Un nivel anestésico fijo da lugar a periodos de hipertensión y de hipotensión. [[K7 s. 1472]]</p>
<p>Refuerce una anestesia basal moderada, durante el estímulo intenso, con propofol o remifentanilo de acción corta, con un fármaco que suprima la respuesta simpática como el esmolol, o con ambos. [[K7 s. 1472]] Con menor frecuencia se usan los bloqueos de los nervios glosofaríngeo y laríngeo superior para limitar las fluctuaciones de la presión. [[K7 s. 1472]]</p></section>

<section class="wrap blk ders-sec" id="kl16a-isik"><h2>¿Cómo modifica la elección del láser el efecto tisular?</h2>
<p class="intro">El medio que genera el haz determina la longitud de onda; por tanto, el campo de uso y los efectos secundarios del láser dependen del medio elegido. [[K7 s. 1472]]</p>
${kl16aSekil('isik','Elija el láser · Penetración relativa en el tejido (esquema)')}
<p>La luz láser tiene una sola longitud de onda (monocromática), sus ondas oscilan en fase (coherente) y avanza en un haz estrecho y paralelo (colimado). [[K7 s. 1472]] Estas propiedades dan al cirujano precisión y hemostasia, y el edema y el dolor postoperatorios son escasos. [[K7 s. 1472]]</p>
<h3>En el quirófano, ¿quién se protege y por qué?</h3>
<ul><li><b>Humo.</b> Como el humo láser tóxico que se produce al vaporizar el tejido puede transmitir enfermedades microbianas, se elimina por aspiración en el origen. [[K7 s. 1472]] Cuando se produce humo abundante, todo el personal del quirófano debe llevar una mascarilla con filtro respiratorio adaptada al rostro y conforme a las normas de la OSHA, el organismo estadounidense de seguridad laboral. [[K7 s. 1472]]</li>
<li><b>Ojos.</b> Todo el personal de la sala lleva protección ocular adecuada al tipo de láser utilizado y los párpados del paciente se cierran con cinta. [[K7 s. 1472]]</li>
<li><b>Entrada a la sala.</b> Se cubren las ventanas y se colocan señales de advertencia para avisar a quienes entren de que el láser está en uso. [[K7 s. 1472]]</li></ul>
<p><a href="#/dersler/fizik/24">Ir a la lección de Física · Láseres</a></p></section>

<section class="wrap blk ders-sec" id="kl16a-tup"><h2>Al elegir el tubo, considere por separado el cuerpo y el balón</h2>
<p class="intro">En la cirugía láser de la vía aérea, el peligro más grave es el incendio. [[K7 s. 1467]] Si se necesita un tubo, se elige un modelo relativamente resistente a la ignición por láser, pero ningún tubo ni protector es resistente al láser de forma fiable. [[K7 s. 1473–1474]]</p>
${kl16aSekil('tup','Tubo láser de doble balón · Función del otro balón si uno se perfora')}
<h3>Comparación de los materiales del tubo</h3>
<dl class="kl16a-malzeme"><dt>Policloruro de vinilo (PVC)</dt><dd>Es barato y no refleja el haz, pero su punto de fusión es bajo y se inflama con facilidad. [[K7 s. 1473]]</dd>
<dt>Caucho rojo</dt><dd>Resiste la perforación, mantiene su forma y no refleja el haz, pero se inflama con facilidad. [[K7 s. 1473]]</dd>
<dt>Caucho de silicona</dt><dd>No refleja el haz, pero puede arder y, al arder, se convierte en ceniza tóxica. [[K7 s. 1473]]</dd>
<dt>Metal</dt><dd>Resiste la combustión y el acodamiento con obstrucción. [[K7 s. 1473]] Su balón tiene pared gruesa y es inflamable, el cuerpo conduce el calor, refleja el haz y su manejo es engorroso. [[K7 s. 1473]]</dd></dl>
<p>La inflamabilidad depende de la fracción de oxígeno inspirada y de la energía del láser. [[K7 s. 1473]] Si se dispone de un tubo láser flexible de acero inoxidable ya preparado, debe evitarse envolver un tubo estándar con cinta metálica. [[K7 s. 1473]]</p>
<h3>Límites de la cinta metálica</h3><ul>
<li>El balón queda expuesto y aumenta el grosor externo del tubo. [[K7 s. 1474]]</li>
<li>La protección depende del metal de la lámina y este dispositivo no está aprobado por la Administración de Alimentos y Medicamentos de EE. UU. (FDA). [[K7 s. 1474]]</li>
<li>La capa adhesiva puede inflamarse, la superficie metálica puede reflejar el láser hacia tejido no diana y los bordes rugosos pueden lesionar la mucosa. [[K7 s. 1474]]</li></ul></section>

<section class="wrap blk ders-sec" id="kl16a-yangin"><h2>Incendio de la vía aérea · Preparación y primera respuesta</h2>
<p class="intro">El anestesista debe abordar el riesgo de incendio antes de iniciar el procedimiento cuando se utilicen láser o electrocauterio cerca de la vía aérea. [[K7 s. 1474]]</p>
<ol class="kl16a-adim"><li>Detenga la ventilación y retire el tubo.</li><li>Cierre el oxígeno y desconecte el circuito de la máquina.</li><li>Sumerja el tubo en agua. El fuego en la vía aérea puede apagarse con suero. [[K7 s. 1475]]</li><li>Ventile con mascarilla facial y vuelva a intubar.</li><li>Evalúe el daño mediante broncoscopia, radiografías de tórax seriadas y gasometría arterial; asegúrese de que no queda ningún fragmento de cuerpo extraño. [[K7 s. 1475]]</li><li>Valore el lavado bronquial y los esteroides. [[K7 s. 1475]]</li></ol>
${kl16aSekil('yangin','Cuando se detecta un incendio · Siga el orden de respuesta')}
<h3>Antes de activar el láser</h3><ul>
<li><b>Material combustible.</b> Cuando no hay en la vía aérea material que pueda arder, como un tubo, un catéter o un tampón de algodón seco, el libro señala que este riesgo de incendio desaparece. [[K7 s. 1467]] [[K7 s. 1473]] Si hay un tubo colocado, las medidas reducen el riesgo, pero no lo eliminan por completo. [[K7 s. 1474]]</li>
<li><b>Mezcla de gases.</b> Si el paciente lo tolera, la FiO₂ se mantiene por debajo del 30%. [[K7 s. 1473]] Mantenga el nivel de oxígeno lo más bajo posible añadiendo aire a la mezcla inspirada; muchos pacientes toleran el 21%. [[K7 s. 1474]] No utilice óxido nitroso, porque favorece la combustión. [[K7 s. 1474]]</li>
<li><b>Balones y tejido circundante.</b> Llene los balones con suero fisiológico en lugar de aire. [[K7 s. 1473–1474]] Los tampones humedecidos con suero fisiológico se colocan para limitar el riesgo de ignición del tubo y de lesión del tejido vecino; los propios tampones también pueden arder. [[K7 s. 1474]]</li>
<li><b>Energía y extinción.</b> Reduzca al mínimo posible la intensidad del láser y el tiempo de aplicación. [[K7 s. 1474]] El agua debe estar al alcance de inmediato; por ejemplo, se tienen a mano una jeringa de 60 mL llena de agua y un recipiente con agua. [[K7 s. 1474]]</li></ul></section>

<section class="wrap blk ders-sec" id="kl16a-sinus"><h2>Cirugía nasal y sinusal · De la mascarilla a la extubación</h2>
<p class="intro">La obstrucción nasal puede dificultar la ventilación con mascarilla en la inducción; en la cirugía sinusal, la proximidad de la órbita hace que la inmovilidad sea especialmente importante. [[K7 s. 1475–1477]]</p>
${kl16aSekil('sinus','Localice los senos que rodean la órbita')}
<p>En la vista frontal del libro se distinguen los senos frontal, esfenoidal y maxilar, junto con los grupos de senos etmoidales anterior, medio y posterior. [[K7 s. 1477]] En el corte coronal, identifique las celdillas etmoidales mediales a la órbita y el seno maxilar inferior a ella. [[K7 s. 1477]]</p>
<p>En el corte coronal del libro, la cresta de gallo marca la línea media por arriba y el paladar duro y el tabique que separa las dos fosas nasales la marcan por abajo. [[K7 s. 1477]] Los cornetes superior, medio e inferior se proyectan hacia la fosa nasal a distintos niveles de la pared lateral. [[K7 s. 1477]]</p>
<p>La polipectomía, la cirugía endoscópica de los senos, la sinusotomía maxilar, la rinoplastia y la septoplastia son intervenciones frecuentes. [[K7 s. 1475]]</p>
<h3>Tres preguntas que guían la valoración</h3>
<ul><li><b>¿Pasa aire por la nariz?</b> Los pólipos, la desviación del tabique o la congestión mucosa por infección pueden causar una obstrucción marcada. [[K7 s. 1475]] Si además hay obesidad o deformidad maxilofacial, la ventilación con mascarilla puede ser más difícil. [[K7 s. 1475]]</li>
<li><b>¿Qué antecedentes acompañan a los pólipos?</b> Los pólipos nasales acompañan con frecuencia a enfermedades alérgicas como el asma y también son habituales en la fibrosis quística. [[K7 s. 1475]] Si además hay antecedente de reacción alérgica a la aspirina, no debe administrarse ningún antiinflamatorio no esteroideo, incluido el ketorolaco, para la analgesia postoperatoria. [[K7 s. 1475]]</li>
<li><b>¿Cuál es la probabilidad de hemorragia?</b> Debido a la rica red vascular de la mucosa nasal, en la entrevista pregunte específicamente por fármacos como la aspirina y el clopidogrel y por problemas hemorrágicos previos. [[K7 s. 1476]]</li></ul>
<h3>Anestesia local y sedación</h3>
${kl16aSekil('zaman','Dos momentos distintos en la aplicación tópica')}
<p>Muchos procedimientos nasales pueden realizarse con anestesia local y sedación. [[K7 s. 1476]] Los nervios etmoidal anterior y esfenopalatino transmiten la sensibilidad del tabique y de las paredes laterales de la nariz. [[K7 s. 1476]] Para bloquear ambos se coloca en la nariz una gasa o un aplicador de punta de algodón impregnados de anestésico local. [[K7 s. 1476]]</p>
<ul><li><b>Tiempo de contacto.</b> Antes de la instrumentación se esperan al menos 10 minutos y con frecuencia se necesita refuerzo con inyección submucosa de anestésico local. [[K7 s. 1476]]</li>
<li><b>Vasoconstricción.</b> La solución con adrenalina o la cocaína reducen el volumen de la mucosa y pueden disminuir la pérdida de sangre intraoperatoria. [[K7 s. 1476]]</li>
<li><b>Cocaína.</b> La dosis intranasal máxima es de 3 mg/kg. [[K7 s. 1476]] Proporciona anestesia y vasoconstricción, pero se absorbe con rapidez y su concentración sanguínea sistémica alcanza el máximo a los 30 minutos. [[K7 s. 1476]] Pueden aparecer efectos adversos cardiovasculares. [[K7 s. 1476]]</li></ul>
<h3>Anestesia general y protección de los ojos</h3>
<p>A menudo se prefiere la anestesia general por las molestias y el bloqueo incompleto asociados a la anestesia tópica. [[K7 s. 1476]] Para reducir el efecto de la obstrucción nasal, use una cánula orofaríngea en la ventilación con mascarilla. [[K7 s. 1476]] Para la intubación puede elegirse un tubo reforzado en espiral o un tubo oral preformado de tipo Ring–Adair–Elwyn (RAE). [[K7 s. 1476]] Apoye los brazos junto al cuerpo y proteja los dedos. [[K7 s. 1476]]</p>
<p>Como el campo quirúrgico está cerca del ojo, se cierran los párpados con cinta para evitar abrasiones corneales. [[K7 s. 1476]] En la disección endoscópica de los senos, el cirujano puede querer comprobar de forma intermitente el movimiento ocular; hasta ese momento los ojos se protegen. [[K7 s. 1476]] Como el movimiento con instrumentos dentro del seno puede provocar una lesión neurológica u oftálmica, con frecuencia se usan bloqueantes neuromusculares. [[K7 s. 1476]]</p>
<h3>Limitación de la hemorragia y despertar</h3>
<ul><li><b>Durante la operación.</b> La vasoconstricción tópica con anestésicos locales que contienen cocaína o adrenalina, una ligera elevación de la cabeza y una hipotensión controlada leve ayudan a reducir la pérdida de sangre. [[K7 s. 1467]] [[K7 s. 1477]] Para limitar la aspiración de sangre se coloca con frecuencia un tampón faríngeo posterior. [[K7 s. 1477]]</li>
<li><b>Tumor vascular.</b> A pesar de estas medidas, prepárese para una gran pérdida de sangre, sobre todo en la resección de tumores vasculares como el angiofibroma nasofaríngeo juvenil. [[K7 s. 1477]]</li>
<li><b>Extubación.</b> La tos y los esfuerzos durante el despertar elevan la presión venosa y aumentan la hemorragia postoperatoria. [[K7 s. 1477]] La extubación en un plano anestésico relativamente profundo para evitarlos, puede aumentar el riesgo de aspiración. [[K7 s. 1477]]</li></ul>
<p><a href="#/dersler/anatomi/01a">Ir a la lección de Anatomía · Boca, paladar y nariz</a></p></section>

<section class="wrap blk ders-sec" id="kl16a-p1"><h2>Part I · Verdadero–falso múltiple</h2><p>Evalúe cada afirmación por separado.</p>
<div class="viz"><div data-viz="mtf" data-q="kl16a-1"></div></div>
<div class="viz"><div data-viz="mtf" data-q="kl16a-2"></div></div>
<div class="viz"><div data-viz="mtf" data-q="kl16a-3"></div></div></section>

<section class="wrap blk ders-sec" id="kl16a-p2"><h2>Part II · SOE 3 · Anestesia clínica</h2>
<div class="card soe-soru"><span class="tag clin">Pregunta inicial</span><p>Se planifica una microlaringoscopia por ronquera y el cirujano quiere usar láser sobre una cuerda vocal. [[K7 s. 1469]] [[K7 s. 1471–1473]] ¿Qué averigua antes de la inducción? Si el tubo tapa la visión quirúrgica, ¿cómo procede?</p></div>
<h3>Esquema de respuesta</h3><ol class="iskelet"><li>Revise los hallazgos endoscópicos disponibles y valore por separado la posibilidad de ventilar con mascarilla y la de intubar. [[K7 s. 1469]] Si una de ellas es baja, explique el método para asegurar la vía aérea antes de la inducción y la posibilidad de traqueostomía urgente. [[K7 s. 1468–1469]]</li>
<li>Controle el movimiento y el tono del masetero y ajuste la anestesia a los cambios del estímulo. [[K7 s. 1470–1472]] Hable con el cirujano sobre el efecto del tubo en la visión, los riesgos de la apnea intermitente y el tiempo que se dejará para la espiración en la ventilación jet. [[K7 s. 1471]]</li>
<li>Si se necesita un tubo durante el láser, mencione el tubo resistente, los balones llenos de suero fisiológico, una FiO₂ baja que el paciente tolere y la disponibilidad de agua en el quirófano para apagar el fuego. [[K7 s. 1473–1474]]</li>
<li>Si se produce la ignición, detenga la ventilación, retire el material en llamas y corte de inmediato el flujo de gas. [[K7 s. 1475]] Ordene los pasos de desconexión del circuito, extinción y restablecimiento de la ventilación. [[K7 s. 1475]]</li>
<li>En la broncoscopia busque tanto el daño como los fragmentos que hayan quedado; en el seguimiento utilice radiografías seriadas y gasometrías arteriales. [[K7 s. 1475]]</li></ol>
<div class="note"><b>Dibuje/Explique.</b> Explique en orden la respuesta, desde detener la ventilación y retirar el tubo cuando se inflama hasta la evaluación broncoscópica del daño. [[K7 s. 1475]]</div>
<div class="note plain"><b>Preguntas adicionales.</b> ¿Por qué puede inducir a error el capnograma en la ventilación jet? [[K7 s. 1471]] Si se perfora el balón proximal, ¿cuál es la función del balón distal? [[K7 s. 1473]] En la cirugía nasal, al decidir una extubación más profunda, ¿qué dos riesgos pondera? [[K7 s. 1477]]</div></section>
<section class="wrap blk ders-sec" id="kl16a-ozet"><h2>Resumen</h2><ul class="ozet">
<li>La posibilidad de ventilar con mascarilla y la de intubar se valoran por separado; que una de ellas sea baja cambia el plan de inducción. [[K7 s. 1469]]</li>
<li>En el jet manual, observe el movimiento torácico y deje tiempo para la espiración pasiva. [[K7 s. 1471]]</li>
<li>El apoyo de acción corta ante el estímulo intenso de la laringoscopia facilita adaptar la anestesia a los periodos tranquilos intermedios. [[K7 s. 1472]]</li>
<li>Incluso con un tubo resistente al láser, compruebe la mezcla de gases, los balones y la preparación para responder a un incendio. [[K7 s. 1473–1475]]</li>
<li>En la cirugía sinusal, proteja los ojos hasta el control solicitado durante la disección y, en el despertar, pondere a la vez el riesgo de hemorragia y el de aspiración. [[K7 s. 1476–1477]]</li></ul>
<div data-viz="tamam" data-modul="klinik" data-bolum="16a"></div>
<nav class="ders-gec" aria-label="Entre lecciones"><a href="#/dersler/klinik/15b">← Bloqueos regionales oftálmicos y lesión de globo ocular abierto</a><a href="#/dersler/klinik/16b">Siguiente: Cáncer de cabeza y cuello, cirugía maxilofacial y cirugía del oído →</a></nav></section>`
};
