VERI.sorular = VERI.sorular || {};
VERI.sorular['yb03-1'] = {
  no: 1, kok: 'Necesidades energéticas e inicio del soporte nutricional', kagit: 'Paper B · Cuidados intensivos', kaynak: '[[K7 s. 2311–2313]]',
  onermeler: [
    {t:'En el paciente obeso, usar el peso corporal real para calcular la energía diaria reduce el riesgo de sobrealimentación.', d:false, n:'El libro recomienda estimar el peso ideal para reducir este riesgo. [[K7 s. 2312]]'},
    {t:'En las quemaduras, la necesidad de energía puede superar de forma notable el nivel basal.', d:true, n:'La quemadura es un ejemplo en el que la necesidad diaria puede superar de forma considerable el gasto energético basal. [[K7 s. 2312]]'},
    {t:'Durante el ayuno, la glucosa plasmática desciende mientras aumenta la secreción de insulina.', d:false, n:'La secreción de insulina disminuye y aumentan las hormonas contrarreguladoras, como el glucagón. [[K7 s. 2311]]'},
    {t:'En el paciente crítico, la reanimación hemodinámica inicial necesaria se realiza antes de empezar la nutrición enteral.', d:true, n:'Absorber y utilizar los nutrientes requiere una perfusión tisular adecuada. [[K7 s. 2313]]'},
    {t:'En la malnutrición grave se debe esperar cinco días tras la operación para empezar la nutrición.', d:false, n:'La malnutrición grave requiere soporte urgente. [[K7 s. 2312]]'}
  ]
};
VERI.sorular['yb03-2'] = {
  no: 2, kok: 'Vía de nutrición y seguridad del acceso', kagit: 'Paper B · Cuidados intensivos', kaynak: '[[K7 s. 2313–2314]]',
  onermeler: [
    {t:'Cuando la obstrucción del intestino delgado impide usar soluciones enterales, puede considerarse la NPT.', d:true, n:'El libro incluye la obstrucción del intestino delgado entre las situaciones en que las soluciones enterales no se absorben. [[K7 s. 2313]]'},
    {t:'La punta del catéter de NPT suele introducirse en la aurícula derecha.', d:false, n:'El lugar que indica el libro es la luz de la vena cava superior. [[K7 s. 2314]]'},
    {t:'Si el vaciado gástrico está retrasado, el extremo de la sonda de alimentación puede colocarse en el intestino delgado.', d:true, n:'La colocación en el intestino delgado reduce la posibilidad de distensión gástrica y regurgitación. [[K7 s. 2313–2314]]'},
    {t:'La nutrición parenteral por vía periférica requiere un mayor volumen de líquido para lograr una osmolaridad más baja.', d:true, n:'En la infusión periférica se limita la osmolaridad de la solución y aumenta el volumen de líquido necesario. [[K7 s. 2314]]'},
    {t:'Para confirmar la posición de la sonda de alimentación se espera a que termine la primera toma.', d:false, n:'Antes de empezar la alimentación debe verificarse la posición del extremo de cada sonda. [[K7 s. 2314]]'}
  ]
};
VERI.sorular['yb03-3'] = {
  no: 3, kok: 'Riesgos metabólicos durante y después de la operación', kagit: 'Paper B · Cuidados intensivos', kaynak: '[[K7 s. 2316–2318]]',
  onermeler: [
    {t:'Administrar dextrosa al 10% en lugar de NPT elimina la necesidad de vigilar la glucemia en intervenciones quirúrgicas largas.', d:false, n:'Salvo en intervenciones breves y menores, la glucosa se vigila sea cual sea la decisión sobre la infusión. [[K7 s. 2318]]'},
    {t:'La hipofosfatemia puede contribuir a la insuficiencia respiratoria posoperatoria.', d:true, n:'La carencia de fosfato puede pasar inadvertida y contribuir a la debilidad muscular y la insuficiencia respiratoria tras la operación. [[K7 s. 2318]]'},
    {t:'En la lipogénesis por exceso de glucosa, el cociente respiratorio puede superar 1.', d:true, n:'La administración excesiva de glucosa puede aumentar la producción de dióxido de carbono, y durante la lipogénesis el cociente respiratorio puede superar 1. [[K7 s. 2316]]'},
    {t:'Reducir bruscamente la velocidad de la NPT puede causar hipoglucemia.', d:true, n:'Un descenso brusco de la velocidad o la interrupción exige medir la glucemia con frecuencia durante la anestesia general. [[K7 s. 2318]]'},
    {t:'La ictericia colestásica por sobrealimentación puede ser reversible.', d:true, n:'El libro señala la sobrealimentación como una de las causas de ictericia colestásica reversible. [[K7 s. 2316]]'}
  ]
};

// Aynı açıklamalar şekil yüklenmeden önce de okunabilsin.
const YB03_DALLAR = {
  yakit: [
    {ad:'Alimentado', yol:['Exceso de carbohidratos','Glucógeno en hígado y músculo','Al llenarse → triglicéridos'], metin:'En el adulto, cuando los depósitos de glucógeno se llenan (200–400 g), el exceso de hidratos de carbono se convierte en ácidos grasos y se almacena sobre todo como triglicéridos en los adipocitos. [[K7 s. 2311]]'},
    {ad:'Ayuno precoz', yol:['Descenso de la glucemia','Menos insulina, más glucagón','Glucogenólisis y gluconeogénesis'], metin:'En el ayuno, la producción de glucosa aumenta sobre todo en el hígado y, en menor medida, en el riñón. [[K7 s. 2311]] Mientras los depósitos de glucógeno se agotan en 24 h, cobra importancia la síntesis de glucosa a partir de aminoácidos. [[K7 s. 2311]]'},
    {ad:'Ayuno prolongado', yol:['Ácidos grasos a partir de triglicéridos','Cetonas a partir del exceso de acetil-CoA','Utilización en cerebro, riñón y músculo'], metin:'Las grasas pasan a ser el combustible principal, mientras que el glicerol liberado de los triglicéridos entra en la vía de la glucólisis. [[K7 s. 2311]] Cuando el ayuno se prolonga, el cerebro, el riñón y el músculo empiezan a utilizar eficazmente los cuerpos cetónicos. [[K7 s. 2311]]'}
  ],
  zaman: [
    {ad:'Bien nutrido', yol:['Cirugía electiva','Sin ingesta oral tras la operación','Soporte como máximo al quinto día'], metin:'En el paciente bien nutrido antes de la operación, el soporte se inicia sin dejar que el ayuno posquirúrgico supere los cinco días. [[K7 s. 2312]]'},
    {ad:'Malnutrición grave', yol:['Reservas insuficientes de nutrientes','Reposición antes de la cirugía','Soporte precoz tras la cirugía'], metin:'Los pacientes malnutridos se benefician del soporte enteral o parenteral antes de la cirugía. [[K7 s. 2309]] Aunque la cantidad y el momento óptimos en la enfermedad aguda son inciertos, en el paciente con malnutrición grave no debe retrasarse el inicio del soporte tras la operación. [[K7 s. 2311–2312]]'},
    {ad:'Enfermedad crítica', yol:['Enfermedad crítica en curso','Reanimación hemodinámica necesaria','Soporte nutricional sin demora'], metin:'En la enfermedad crítica persistente, el soporte nutricional se proporciona sin demora. [[K7 s. 2312]] Tanto en la vía enteral como en la parenteral, primero se realiza la reanimación hemodinámica inicial necesaria. [[K7 s. 2313]]'}
  ],
  yol: [
    {ad:'Intestino funcional', yol:['Hay absorción','Se tolera la ingesta enteral','Nutrición enteral'], metin:'En la pancreatitis aguda también puede usarse el intestino funcional. [[K7 s. 2313]] En estos pacientes, los resultados son peores cuando se elige la nutrición parenteral total en lugar de la vía enteral. [[K7 s. 2313]]'},
    {ad:'NE insuficiente', yol:['Hay ingesta enteral','No se cubren las necesidades','Puede considerarse NP complementaria'], metin:'Puede valorarse el soporte parenteral parcial para cubrir las necesidades que no se satisfacen por vía enteral. [[K7 s. 2313]] Hay datos que apoyan retrasar el soporte complementario en quienes estaban bien nutridos previamente. [[K7 s. 2313]]'},
    {ad:'No hay absorción', yol:['Obstrucción o intestino corto','No se aprovecha la solución enteral','Nutrición parenteral total'], metin:'La obstrucción del intestino delgado y el síndrome del intestino corto son ejemplos de las indicaciones limitadas de NPT, en las que las soluciones enterales no se absorben. [[K7 s. 2313]]'}
  ],
  risk: [
    {ad:'Vía enteral', yol:['Distensión del estómago','Regurgitación','Riesgo de aspiración pulmonar'], metin:'Si el estómago se distiende durante la nutrición enteral, aumenta el riesgo de que el contenido refluya y pase al pulmón. [[K7 s. 2314]] La alimentación con sonda duodenal o yeyunal puede reducir la posibilidad de distensión gástrica. [[K7 s. 2314]]'},
    {ad:'Acceso venoso', yol:['Vía central o periférica','Infección asociada al catéter','Infección del torrente sanguíneo'], metin:'La infección del torrente sanguíneo asociada tanto a vías venosas periféricas como centrales es una preocupación importante, en especial en la enfermedad crítica o la inmunodepresión. [[K7 s. 2314]]'},
    {ad:'Exceso de glucosa', yol:['Más glucosa de la necesaria','Lipogénesis y aumento de CO₂','El cociente respiratorio puede ser > 1'], metin:'Administrar glucosa en exceso puede aumentar tanto la necesidad de energía como la producción de dióxido de carbono. [[K7 s. 2316]] Durante la lipogénesis, el cociente respiratorio puede superar 1. [[K7 s. 2316]]'}
  ],
  formul: [
    {ad:'Producto estándar', yol:['La mayoría de los pacientes con NE o NP','Fórmula lista para usar','Menor tiempo de preparación'], metin:'Los productos listos para usar reducen el riesgo de contaminación durante la preparación, frente a las mezclas individualizadas. [[K7 s. 2316–2317]] Se han descrito resultados clínicos similares con un coste menor. [[K7 s. 2317]]'},
    {ad:'Carga de sodio', yol:['Insuficiencia cardiaca grave','No tolera la carga de sodio','Individualizar la fórmula'], metin:'El paciente que no tolera la carga de sodio es una de las excepciones en que tiene sentido modificar la composición estándar de la NPT. [[K7 s. 2316]]'},
    {ad:'Riñón o hígado', yol:['Terapia de reemplazo renal o hepatopatía','Valorar la necesidad específica','Producto estándar en la mayoría'], metin:'En pacientes con terapia de reemplazo renal puede ser necesario un ajuste, aunque por lo general no lo es. [[K7 s. 2316]] Salvo quienes ya tenían encefalopatía hepática, la mayoría de los pacientes con hepatopatía puede recibir con seguridad la solución estándar de aminoácidos. [[K7 s. 2316]]'}
  ],
  ameliyat: [
    {ad:'NE gástrica', yol:['Aporte al estómago','Evaluar el contenido gástrico','Aspiración intermitente si es necesario'], metin:'Si hay una sonda nasogástrica que llega al estómago, este puede vaciarse con aspiración intermitente de 5–10 min justo antes de la anestesia y la operación. [[K7 s. 2317]] La evidencia de que administrar NE por una sonda de alimentación bien colocada aumente el riesgo de neumonitis por aspiración es limitada. [[K7 s. 2317]]'},
    {ad:'NE pospilórica', yol:['El alimento se administra más allá del píloro','NE perioperatoria e intraoperatoria','Valorar la opción de continuar'], metin:'En el paciente crítico, la decisión de interrumpir la infusión no afecta solo a la administración de nutrientes: también puede ser necesario ajustar los ritmos de infusión de los líquidos intravenosos de mantenimiento y de la insulina. [[K7 s. 2317]] El libro indica que hay datos que apoyan continuar la infusión enteral también durante la operación, sobre todo si el alimento llega más allá del píloro. [[K7 s. 2317]]'},
    {ad:'Carbohidratos orales', yol:['Paciente sin diabetes','Carga de hidratos de carbono antes de la cirugía','Menor resistencia posoperatoria a la insulina'], metin:'En el paciente sin diabetes, los efectos metabólicos descritos de una carga de hidratos de carbono poco antes de la operación son un aumento de la insulina plasmática y una menor resistencia posoperatoria a la insulina. [[K7 s. 2317]] El libro añade que disminuye la probabilidad tanto de inestabilidad hemodinámica como de náuseas o vómitos posoperatorios. [[K7 s. 2317]]'}
  ],
  glukoz: [
    {ad:'Reducir o suspender', yol:['Bajada brusca del ritmo de NPT','Posibilidad de hipoglucemia','Medición frecuente de glucosa durante la anestesia'], metin:'Reducir de golpe la velocidad de la NPT o interrumpir la infusión en torno a la operación puede causar hipoglucemia. [[K7 s. 2318]] Bajo anestesia general, en esta situación debe medirse la glucemia con frecuencia. [[K7 s. 2318]]'},
    {ad:'Mantener el ritmo', yol:['La NPT continúa','Intolerancia a la glucosa por estrés','Posibilidad de hiperglucemia grave'], metin:'Si la infusión continúa a la misma velocidad, la hiperglucemia grave puede progresar a coma hiperosmolar no cetósico o, en el paciente con diabetes, a cetoacidosis. [[K7 s. 2318]] La respuesta neuroendocrina a la cirugía suele agravar la intolerancia a la glucosa. [[K7 s. 2318]]'},
    {ad:'Pasar a dextrosa al 10%', yol:['Dextrosa al 10% en lugar de NPT','Duración y alcance de la intervención','Vigilancia de la glucemia'], metin:'Aunque se administre dextrosa al 10% en lugar de NPT, durante la operación debe vigilarse la glucemia, salvo en intervenciones breves y menores. [[K7 s. 2310]]'}
  ]
};

const YB03_NOKTA = {
  tup: [
    {x:807,y:452,ad:'Estómago',metin:'La posibilidad de que la solución administrada al estómago se acumule allí es importante al elegir el destino de la sonda. [[K7 s. 2313–2314]] En el paciente con buen vaciado gástrico y bajo riesgo de aspiración, el extremo de la sonda puede permanecer en el estómago. [[K7 s. 2313]]'},
    {x:258,y:635,ad:'Paso del píloro',metin:'Cuando la sonda nasoentérica atraviesa el píloro, lleva el alimento al intestino delgado en lugar de al estómago. [[K7 s. 2314]] Esta posición reduce la posibilidad de distensión gástrica y de reflujo del contenido. [[K7 s. 2314]]'},
    {x:97,y:868,ad:'Punta en el duodeno',metin:'Antes de empezar la alimentación se verifica que el extremo distal por donde saldrá la solución esté en el lugar previsto. [[K7 s. 2314]] La alimentación duodenal o yeyunal puede reducir la posibilidad de distensión gástrica. [[K7 s. 2314]]'}
  ],
  kateter: [
    {x:512,y:205,ad:'Catéter de NPT',metin:'Si es posible, el catéter o el puerto se reserva solo para la solución de nutrición parenteral. [[K7 s. 2314]] La asepsia estricta aplicada al colocar el catéter se mantiene también en su cuidado mientras se use la vía. [[K7 s. 2314]]'},
    {x:512,y:546,ad:'Extremo distal del catéter',metin:'Para la nutrición parenteral total suele necesitarse un catéter venoso cuyo extremo esté en la vena cava superior. [[K7 s. 2314]]'},
    {x:615,y:432,ad:'Vena cava superior',metin:'A diferencia de esta colocación central, al administrar la NP por un catéter periférico se necesita una solución de menor osmolaridad y un mayor volumen de líquido. [[K7 s. 2314]]'}
  ]
};

const yb03Sekil = (id, baslik, aciklama) => `<div class="viz yb03-sekil"><div class="viz-head"><h3>${baslik}</h3></div><div data-viz="yb03_${id}">${(YB03_DALLAR[id] || YB03_NOKTA[id] || []).map(d => '<p><b>' + d.ad + '.</b> ' + d.metin + '</p>').join('')}</div><p class="viz-cap" aria-live="polite">${aciklama}</p></div>`;
const YB03_NAV = [
  ['yakit','Combustibles'], ['zaman','Tiempo y energía'], ['yol','Elegir vía'], ['erisim','Sonda y catéter'], ['risk','Complicaciones'], ['formul','Elegir fórmula'], ['cerrahi','Paso a la cirugía'], ['p1','Part I'], ['p2','Part II'], ['ozet','Resumen']
];
SAYFALAR['dersler/yogun/03'] = {
  grup:'dersler', eyebrow:'Cuidados intensivos · Capítulo 3', baslik:'Nutrición perioperatoria y en cuidados intensivos',
  lede:'Ante un paciente de cuidados intensivos que va a ser operado, ¿mantendría la nutrición? Justifique su respuesta según el estado nutricional del paciente, la función intestinal, la posición de la sonda y los riesgos que espera cuando cambie la infusión.',
  html:`
<nav class="wrap ders-nav" aria-label="En esta lección">${YB03_NAV.map(([id, ad], i) => `<button type="button" data-scroll="yb03-${id}"><span>${String(i+1).padStart(2,'0')}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="yb03-yakit"><h2>¿Qué combustible se usa al pasar de la alimentación al ayuno?</h2>
<p class="intro">Para mantener la masa, la estructura y la función del organismo se necesitan agua, sustancias que aportan energía y nutrientes específicos. [[K7 s. 2310]]</p>
${yb03Sekil('yakit','Siga el origen del combustible','A medida que se prolonga el ayuno, las grasas se convierten en la principal fuente de energía. [[K7 s. 2311]]')}
<p>Los iones y compuestos que el organismo no puede sintetizar a partir de otros nutrientes se denominan <b>esenciales</b>. [[K7 s. 2310]] Este pequeño grupo, necesario para fabricar miles de compuestos, comprende 8–10 aminoácidos, 2 ácidos grasos, 13 vitaminas y unos 16 minerales. [[K7 s. 2310–2311]]</p>
<ul><li><b>Energía y estructura.</b> La degradación de los hidratos de carbono, las grasas y las proteínas, ya procedan de la dieta o de los depósitos del organismo, proporciona ATP para las funciones celulares. [[K7 s. 2311]] Normalmente los hidratos de carbono y las grasas aportan la mayor parte de la energía, mientras que las proteínas de la dieta aportan aminoácidos para la síntesis proteica. [[K7 s. 2311]]</li>
<li><b>Cuando los depósitos se llenan.</b> Gracias al cruce de las vías metabólicas, los aminoácidos sobrantes pueden utilizarse como fuente de energía o convertirse en precursores de hidratos de carbono y de ácidos grasos. [[K7 s. 2311]]</li>
<li><b>Cuando los depósitos se vacían.</b> Mientras el tejido nervioso, la médula renal y los eritrocitos siguen utilizando glucosa, aumenta la lipólisis y se preserva la proteína de los tejidos vitales. [[K7 s. 2311]] Los ácidos grasos se degradan a acetil-CoA y algunos pueden contribuir a la gluconeogénesis. [[K7 s. 2311]]</li></ul>
<p>Estudie los detalles de este cambio de combustible en las lecciones <a href="#/dersler/fizyoloji/77">Metabolismo</a> y <a href="#/dersler/fizyoloji/78">Ayuno</a>.</p></section>

<section class="wrap blk ders-sec" id="yb03-zaman"><h2>¿Quién puede esperar y a quién hay que dar soporte de inmediato?</h2>
<p class="intro">La malnutrición grave altera la función de muchos órganos y aumenta el riesgo de morbilidad y mortalidad perioperatorias. [[K7 s. 2310]]</p>
${yb03Sekil('zaman','Elija el momento según el estado basal','El momento del soporte difiere entre el paciente previamente bien nutrido y el paciente crítico. [[K7 s. 2312]]')}
<p>El libro indica que, en el paciente quirúrgico electivo con buen estado general y previamente bien nutrido, un ayuno posoperatorio de hasta una semana puede no empeorar de forma evidente los resultados. [[K7 s. 2309]] El plazo de una semana se basa en lo observado en pacientes que toleran el ayuno y presupone que se cubren sus necesidades de líquidos y electrolitos durante todo ese tiempo. [[K7 s. 2309]]</p>
<p>El beneficio del soporte precoz puede depender del grado de malnutrición previo a la operación, del número de elementos deficitarios y de la gravedad de la enfermedad, la lesión o la cirugía. [[K7 s. 2311]] Aún no está definido con exactitud cuándo iniciar el soporte nutricional tras una enfermedad aguda ni qué cantidad de nutrientes administrar. [[K7 s. 2311]] Los pacientes malnutridos, incluidos los que tienen sarcopenia asociada a la COVID-19, probablemente se benefician de corregir los déficits antes y después de la operación. [[K7 s. 2311–2312]]</p>
<h3>¿Cómo contribuye el soporte nutricional a la recuperación?</h3>
<ul><li><b>Herida e infección.</b> La cicatrización requiere energía, proteínas, lípidos, electrolitos, oligoelementos y vitaminas. [[K7 s. 2312]] La carencia de cualquiera de ellos puede retrasar la cicatrización y predisponer a la infección. [[K7 s. 2312]]</li>
<li><b>Músculo y respiración.</b> La carencia de nutrientes puede retrasar la recuperación de la función muscular, cuando se necesita fuerza muscular para afrontar el mayor trabajo respiratorio y para la movilización precoz. [[K7 s. 2312]]</li>
<li><b>Enfermedad crítica.</b> Corregir los déficits puede favorecer la función inmunitaria y la cicatrización, y reducir la morbilidad y la mortalidad. [[K7 s. 2310]]</li></ul>
<p>Los <a href="#/dersler/klinik/24a">protocolos de recuperación mejorada</a> incluyen la ingesta enteral precoz incluso tras la cirugía gastrointestinal, y el ayuno posoperatorio prolongado ya es poco frecuente. [[K7 s. 2312]] Estos protocolos pueden incluir una bebida con hidratos de carbono la noche anterior a la operación y poco antes de ella. [[K7 s. 2312]]</p>
<h3>Objetivo diario de energía</h3><p>Para fijar el objetivo, plantee a la vez dos preguntas. ¿Qué peso utiliza para estimar las necesidades energéticas diarias del paciente? ¿Puede la enfermedad o la lesión haber elevado el gasto energético por encima del nivel basal? [[K7 s. 2312]]</p>
<div class="yb03-kartlar"><div class="card"><h4>Medición o estimación</h4><p>La tasa metabólica en reposo puede medirse mediante calorimetría indirecta, aunque el resultado del equipo de medición metabólica suele ser inexacto. [[K7 s. 2312]] Los métodos estándar, como la ecuación de Harris–Benedict, sirven para estimar el gasto energético diario. [[K7 s. 2312]]</p></div>
<div class="card"><h4>Cálculo práctico</h4><p>El objetivo diario aproximado es de 25–30 kcal/kg, y en el cálculo suele usarse el peso corporal ideal o ajustado. [[K7 s. 2312]] En el paciente obeso se estima el peso ideal para evitar la sobrealimentación, mientras que en las quemaduras la necesidad puede superar con mucho la basal. [[K7 s. 2312]]</p></div></div></section>

<section class="wrap blk ders-sec" id="yb03-yol"><h2>¿Enteral, parenteral complementaria o parenteral total?</h2>
<p class="intro">En el paciente crítico, primero se realiza la reanimación hemodinámica inicial necesaria y después se usa de preferencia el intestino capaz de absorber y tolerar los nutrientes. [[K7 s. 2313]]</p>
${yb03Sekil('yol','Elija la vía según el estado del intestino','Si la nutrición enteral no es adecuada, no se tolera o es insuficiente, se valora la vía parenteral. [[K7 s. 2313]]')}
<p>La absorción, la distribución a los tejidos y el metabolismo de los nutrientes requieren flujo sanguíneo, aporte de oxígeno y eliminación de dióxido de carbono. [[K7 s. 2313]] Administrar el nutriente directamente en una vena tampoco elimina estas necesidades del tejido. [[K7 s. 2313]] Por ello, en el paciente crítico la reanimación es prioritaria tanto en la nutrición enteral (NE) como en la parenteral (NP). [[K7 s. 2313]]</p>
<p>La posibilidad de aplicar nutrición parenteral total (NPT) en quien no tiene un intestino funcional amplió en el pasado su campo de uso. [[K7 s. 2312]] Por ejemplo, en la década de 1970 se pensaba que en la pancreatitis el reposo del intestino y del páncreas haría ganar peso y aliviaría el dolor. [[K7 s. 2312–2313]] Los resultados clínicos apoyan la NE cuando el intestino es funcional. [[K7 s. 2313]]</p>
<h3>¿Por qué se debate cuándo iniciar la NP complementaria?</h3>
<p>La NP complementaria precoz, que algunas guías europeas apoyan en quienes estaban bien nutridos, dio peores resultados en un gran ensayo aleatorizado. [[K7 s. 2313]] En cambio, algunos ensayos aleatorizados pequeños han descrito hallazgos en sentido contrario. [[K7 s. 2313]]</p>
<p>Los grupos de pacientes, la fórmula parenteral empleada, el momento de inicio y el tratamiento del grupo control pueden explicar esta diferencia. [[K7 s. 2313]] Al interpretar el resultado de un estudio hay que fijarse a la vez en qué pacientes formaban el grupo con NP precoz, qué nutrición recibió el grupo de comparación y cuál era la composición del producto administrado. [[K7 s. 2313]] Hace falta investigar qué paciente se beneficia, en qué momento y de qué fórmula. [[K7 s. 2313]] Como la NE se ha generalizado, muchos centros delegan la NPT, que usan con menos frecuencia, en el equipo de soporte nutricional. [[K7 s. 2313]]</p></section>

<section class="wrap blk ders-sec" id="yb03-erisim"><h2>¿Adónde debe llegar el alimento?</h2>
<p class="intro">En la vía enteral, el destino lo determinan el vaciado gástrico y el riesgo de aspiración; en la NPT, la punta del catéter suele estar en la vena cava superior. [[K7 s. 2313–2314]]</p>
${yb03Sekil('tup','Siga la sonda enteral desde el estómago hasta más allá del píloro','Con la colocación más allá del píloro, el alimento llega al intestino delgado. [[K7 s. 2314]]')}
<ul><li><b>Estómago.</b> En el paciente crítico, la NE suele requerir una sonda. [[K7 s. 2313]] Si el vaciado gástrico es adecuado y el riesgo de aspiración es bajo, la sonda puede colocarse en el estómago. [[K7 s. 2313]]</li>
<li><b>Intestino delgado.</b> Si el estómago se vacía con retraso o el riesgo de aspiración es alto, se prefiere el intestino delgado. [[K7 s. 2313–2314]] Se puede avanzar la sonda nasoentérica más allá del píloro o acceder directamente al yeyuno por vía percutánea durante una cirugía abdominal. [[K7 s. 2314]]</li>
<li><b>Acceso a largo plazo.</b> En el paciente que no puede comer por la boca y necesita NE durante mucho tiempo, suele practicarse una gastrostomía endoscópica percutánea (GEP). [[K7 s. 2314]] Por esta vía también puede avanzarse el extremo de la sonda de alimentación más allá del píloro. [[K7 s. 2314]]</li></ul>
<div class="note"><b>Antes de la primera toma.</b> Verifique que el extremo de cada sonda de alimentación está en el lugar correcto. [[K7 s. 2314]] Si la colocación es errónea, la solución puede administrarse al árbol traqueobronquial o a la cavidad abdominal. [[K7 s. 2314]]</div>
${yb03Sekil('kateter','Localice la punta del catéter de NPT','Para la NPT suele necesitarse un acceso venoso central con la punta en la vena cava superior. [[K7 s. 2314]]')}
<p>Si es posible, se reserva un catéter o un puerto de uso exclusivo para la infusión de NPT y se aplica una asepsia estricta tanto al colocarlo como durante su cuidado. [[K7 s. 2314]] La NP también puede administrarse por un catéter venoso periférico, pero se necesita más líquido para reducir la osmolaridad y aumenta el riesgo de flebitis. [[K7 s. 2314]]</p></section>

<section class="wrap blk ders-sec" id="yb03-risk"><h2>Identifique el origen de la complicación</h2>
<p class="intro">En la NE importa la tolerancia gastrointestinal; en la NPT, las complicaciones pueden proceder del acceso venoso o de los efectos metabólicos de los nutrientes. [[K7 s. 2314]]</p>
${yb03Sekil('risk','Siga por qué vía se desarrolla el problema','La distensión gástrica puede aumentar el riesgo de aspiración. [[K7 s. 2314]]')}
<p>La diarrea, frecuente durante la NE, puede deberse a que la solución es hiperosmolar o a una intolerancia a la lactosa. [[K7 s. 2314]] Cuando aparecen distensión y regurgitación, importa si el alimento se administra al estómago o más allá del píloro. [[K7 s. 2314]]</p>
<h3>¿Qué complicaciones buscar durante la NPT?</h3>
<div class="yb03-kartlar"><div class="card"><h4>Catéter y vaso</h4><ul><li>Neumotórax, hemotórax, quilotórax e hidrotórax. [[K7 s. 2314–2315]]</li><li>Embolia aérea y taponamiento cardiaco. [[K7 s. 2315]]</li><li>Trombosis venosa central e infección del torrente sanguíneo. [[K7 s. 2315]]</li></ul></div>
<div class="card"><h4>Carga de sustratos y función de los órganos</h4><ul><li>Azoemia, disfunción hepática y colestasis. [[K7 s. 2315]]</li><li>Hiperglucemia, coma hiperosmolar o cetoacidosis diabética, hipoglucemia al interrumpir la infusión. [[K7 s. 2315]]</li><li>Producción excesiva de CO₂, hiperlipidemia, pancreatitis y síndrome de embolia grasa. [[K7 s. 2315]]</li></ul></div>
<div class="card"><h4>Equilibrio electrolítico y acidobásico</h4><ul><li>Hipernatremia, hiperpotasemia o hipopotasemia. [[K7 s. 2315]]</li><li>Hipocalcemia e hipofosfatemia. [[K7 s. 2315]]</li><li>Acidosis o alcalosis metabólica. [[K7 s. 2315]]</li></ul></div>
<div class="card"><h4>Elementos deficitarios o en exceso</h4><ul><li>Anemia asociada a déficit de hierro. [[K7 s. 2315]]</li><li>Déficit de vitamina D, K o B₁₂ y de ácidos grasos esenciales. [[K7 s. 2315]]</li><li>Hipervitaminosis A o D. [[K7 s. 2315]]</li></ul></div></div>
<p>La sobrealimentación puede causar ictericia colestásica reversible. [[K7 s. 2316]] Los aumentos leves de las transaminasas y de la fosfatasa alcalina pueden reflejar una esteatosis hepática por exceso de nutrientes. [[K7 s. 2316]]</p>
<p>Repase la regulación de los electrolitos y del pH en las lecciones <a href="#/dersler/fizyoloji/69">Equilibrio hidroelectrolítico</a> y <a href="#/dersler/fizyoloji/70">Fisiología acidobásica</a>.</p></section>

<section class="wrap blk ders-sec" id="yb03-formul"><h2>¿Cuándo basta la fórmula estándar?</h2>
<p class="intro">En la mayoría de los pacientes con NE o NP puede usarse con seguridad una fórmula estándar lista para usar. [[K7 s. 2316]]</p>
<table class="tbl"><thead><tr><th>Paciente</th><th>Decisión sobre la fórmula</th></tr></thead><tbody><tr><td>La mayoría de los pacientes con NE o NP</td><td>Producto estándar listo para usar; menor riesgo de contaminación en la preparación. [[K7 s. 2316–2317]]</td></tr><tr><td>Insuficiencia cardiaca grave</td><td>Si no se tolera la carga de sodio, se individualiza la composición. [[K7 s. 2316]]</td></tr><tr><td>Terapia de reemplazo renal, hepatopatía</td><td>Por lo general no se requiere ajuste; la excepción es el antecedente de encefalopatía hepática. [[K7 s. 2316]]</td></tr></tbody></table>
${yb03Sekil('formul','Evalúe la fórmula según las características del paciente','Hay poca evidencia que apoye reajustar la composición de la NPT en cada paciente. [[K7 s. 2316]]')}
${yb03Sekil('formul_resim','Bolsa de nutrición parenteral de tres cámaras','Cámaras de glucosa, aminoácidos y lípidos; la presentación lista para usar acorta la preparación. [[K7 s. 2316–2317]]')}
<p>Antes era habitual preparar la mezcla de NPT por separado para cada paciente. [[K7 s. 2316]] Entre las preguntas que determinan la elección están si el paciente soporta la carga de sodio y si la hepatopatía se acompaña de encefalopatía. [[K7 s. 2316]]</p>
<h3>Nutrientes que influyen en la respuesta inmunitaria</h3>
<p>La cirugía y la anestesia desencadenan inflamación, y cambian las concentraciones de neurohormonas, citocinas y otros mediadores en torno a la herida y en el plasma. [[K7 s. 2316]] Se ha investigado si nutrientes específicos pueden atenuar los efectos no deseados de estas respuestas. [[K7 s. 2316]]</p>
<ul><li><b>Aporte enteral.</b> Estudios clínicos y un metanálisis sugieren que añadir arginina y aceite de pescado a la NE puede reducir el riesgo de infección y acortar el ingreso en el paciente quirúrgico de alto riesgo. [[K7 s. 2316]]</li>
<li><b>Elección de la grasa parenteral.</b> Las guías de NP perioperatoria que recoge el libro apoyan también añadir ácidos grasos n-3. [[K7 s. 2316]] Hay algunos datos que respaldan los ácidos grasos poliinsaturados n-3 de cadena larga, los monoinsaturados de cadena larga del aceite de oliva o los de cadena media. [[K7 s. 2316]]</li>
<li><b>Comparación.</b> Estas opciones pueden preferirse a las soluciones a base de soja, ricas en ácidos grasos poliinsaturados n-6 de cadena larga. [[K7 s. 2316]] El libro señala que estos productos son habituales fuera de Estados Unidos y que, cuando se escribió, su uso no estaba autorizado en Estados Unidos. [[K7 s. 2316]]</li></ul></section>

<section class="wrap blk ders-sec" id="yb03-cerrahi"><h2>Paso a la cirugía con una infusión nutricional</h2>
<p class="intro">En el paciente que va a ser operado, valore la decisión sobre la NE junto con la posición de la sonda y la decisión sobre la NPT junto con la vigilancia de la glucemia. [[K7 s. 2317–2318]]</p>
${yb03Sekil('glukoz','¿Cómo influye la decisión sobre la NPT en el riesgo de alteraciones de la glucemia?','Salvo en intervenciones breves y menores, la glucemia se vigila con cualquier estrategia de NPT. [[K7 s. 2318]]')}
<h3>Infusión enteral e ingesta oral</h3>
${yb03Sekil('ameliyat','Elija la vía de alimentación al ir a quirófano','La decisión perioperatoria se valora según el alimento se administre al estómago o más allá del píloro. [[K7 s. 2317]]')}
${yb03Sekil('ameliyat_resim','Sonda enteral y bomba de alimentación en quirófano','Con una sonda bien colocada más allá del píloro, la infusión enteral puede mantenerse. [[K7 s. 2317]]')}
<p>La costumbre de dejar en ayunas desde la noche anterior a la cirugía electiva es anterior a la descripción de la neumonitis por aspiración. [[K7 s. 2317]] El tiempo de ayuno para sólidos se ha acortado con los años, en especial en lactantes y niños pequeños. [[K7 s. 2317]]</p>
<ul><li><b>Alimentación por sonda.</b> En el paciente crítico, interrumpir la NE puede exigir ajustes peligrosos en los ritmos de infusión de la insulina y de los líquidos intravenosos de mantenimiento. [[K7 s. 2309–2310]] Hay poca evidencia de que la NE administrada por una sonda gastrointestinal bien colocada aumente el riesgo de neumonitis por aspiración. [[K7 s. 2317]]</li>
<li><b>Contenido gástrico.</b> Justo antes de la anestesia, el estómago puede vaciarse con aspiración intermitente de 5–10 min por la sonda nasogástrica. [[K7 s. 2317]] La evidencia y las guías que evalúa el libro apoyan mantener la NE, en especial la administrada más allá del píloro, durante el periodo perioperatorio y la operación. [[K7 s. 2317]]</li>
<li><b>Líquidos claros.</b> Los autores evalúan los líquidos claros por separado de los sólidos. [[K7 s. 2317]] Según el libro, la ingesta libre de líquidos claros hasta la operación no parece modificar el riesgo de un resultado adverso por neumonitis por aspiración. [[K7 s. 2317]]</li>
<li><b>Carga de hidratos de carbono.</b> En quienes no tienen diabetes, los hidratos de carbono administrados poco antes de la operación aumentan la insulina plasmática y reducen la resistencia posoperatoria a la insulina. [[K7 s. 2317]] También disminuye la probabilidad tanto de inestabilidad hemodinámica como de náuseas o vómitos posoperatorios. [[K7 s. 2317]] Los autores señalan que este enfoque se usa poco en la práctica. [[K7 s. 2317]]</li></ul>
<div class="card"><h3>Ficha de caso · paciente con NPT que va a ser operado</h3><p><b>¿Qué alteración puede pasar inadvertida?</b> En los pacientes quirúrgicos con NPT son frecuentes las alteraciones metabólicas, que si es posible se corrigen antes de la operación. [[K7 s. 2317–2318]] En especial, la hipofosfatemia puede no detectarse y contribuir a la debilidad muscular y la insuficiencia respiratoria posoperatorias. [[K7 s. 2318]]</p><p><b>¿Qué consecuencias tiene la decisión sobre la infusión?</b> Interrumpir la NPT de forma brusca conlleva riesgo de hipoglucemia, y mantenerla a la misma velocidad, de hiperglucemia grave bajo el estrés quirúrgico. [[K7 s. 2318]]</p></div></section>

<section class="wrap blk ders-sec" id="yb03-p1"><h2>Part I · Verdadero–falso múltiple</h2><p>Evalúe cada afirmación por separado.</p>
<div class="viz"><div data-viz="mtf" data-q="yb03-1"></div></div>
<div class="viz"><div data-viz="mtf" data-q="yb03-2"></div></div>
<div class="viz"><div data-viz="mtf" data-q="yb03-3"></div></div></section>
<section class="wrap blk ders-sec" id="yb03-p2"><h2>Part II · SOE 4 · Cuidados intensivos y reanimación</h2>
<div class="card soe-soru"><span class="tag clin">Pregunta inicial</span><p>Está planificando el soporte nutricional de un paciente de cuidados intensivos con pancreatitis aguda. ¿Cómo procede respecto a la reanimación inicial, la elección de la vía y el uso seguro de la sonda? Si el paciente va a ser operado, ¿cómo revisa su plan? [[K7 s. 2313–2314]] [[K7 s. 2317–2318]]</p></div>
<h3>Esquema de respuesta</h3><ol class="iskelet">
<li>Completo la reanimación hemodinámica inicial necesaria, ya que la absorción y el metabolismo de los nutrientes requieren un flujo sanguíneo tisular suficiente. [[K7 s. 2313]]</li>
<li>Evalúo la malnutrición previa y la enfermedad crítica persistente, y estimo las necesidades energéticas diarias a partir del peso ideal o ajustado. [[K7 s. 2312]]</li>
<li>En la pancreatitis, elijo la NE si el intestino es funcional y, si no se cubren las necesidades, valoro la NP complementaria. [[K7 s. 2313]]</li>
<li>Si el estómago se vacía bien y el riesgo de aspiración es bajo, puedo usar una sonda gástrica. [[K7 s. 2313]] Si el vaciado está retrasado o el riesgo de aspiración es alto, prefiero la colocación en el intestino delgado. [[K7 s. 2313–2314]] Antes de iniciar la alimentación, verifico la posición de la punta de la sonda. [[K7 s. 2314]]</li>
<li>Al pasar a la cirugía, tengo en cuenta que puede mantenerse la NE, en especial la pospilórica, y que su interrupción puede afectar a los ajustes de insulina y de líquido de mantenimiento. [[K7 s. 2317]]</li>
<li>Si se necesita NPT, valoro antes de la operación las alteraciones metabólicas, incluidas las alteraciones de la fosfatemia, y vigilo la glucemia salvo en intervenciones breves y menores. [[K7 s. 2317–2318]]</li></ol>
<div class="note"><b>Dibuje/Explique.</b> Tras la reanimación, dibuje las ramas de NE, NP complementaria y NPT según haya absorción enteral y la NE cubra las necesidades. [[K7 s. 2313]]</div>
<div class="note plain"><b>Posibles preguntas adicionales.</b> ¿Por qué la NP periférica necesita más líquido? [[K7 s. 2314]] ¿Qué proceso metabólico sugiere que el cociente respiratorio supere 1? [[K7 s. 2316]] ¿En qué sentido espera que cambie la glucosa al interrumpir la NPT? [[K7 s. 2318]]</div></section>
<section class="wrap blk ders-sec" id="yb03-ozet"><h2>Resumen</h2><ul class="ozet">
<li>En quienes estaban bien nutridos se inicia el soporte antes de que el ayuno posoperatorio supere los cinco días, y sin demora en la malnutrición grave y la enfermedad crítica persistente. [[K7 s. 2312]]</li>
<li>En el paciente crítico, tras la reanimación inicial necesaria, la vía enteral es la prioritaria si el intestino es funcional. [[K7 s. 2313]]</li>
<li>Con alto riesgo de aspiración se prefiere la colocación pospilórica, y antes de la primera toma se verifica la posición de la sonda. [[K7 s. 2313–2314]]</li>
<li>Si es posible, la línea de NPT se reserva para la nutrición y se cuida la asepsia en el manejo del catéter. [[K7 s. 2314]]</li>
<li>En el paciente quirúrgico con NPT, el déficit de fosfato puede afectar a la función de los músculos respiratorios, y la decisión sobre la infusión se aborda junto con la vigilancia de la glucosa. [[K7 s. 2318]]</li></ul>
<div data-viz="tamam" data-modul="yogun" data-bolum="03"></div>
<nav class="ders-gec" aria-label="Entre lecciones"><a href="#/dersler/yogun/02c">← Alcalosis, diagnóstico de los trastornos acidobásicos y medición de gases en sangre</a><a href="#/dersler/yogun/04a">Siguiente: Insuficiencia respiratoria, edema pulmonar, ahogamiento e inhalación de humo →</a></nav></section>`
};
