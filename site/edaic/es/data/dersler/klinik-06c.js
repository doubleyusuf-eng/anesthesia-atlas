VERI.sorular = VERI.sorular || {};
VERI.sorular['kl06c-1'] = {
  no: 1, kok: 'Protección de la vía aérea antes de la resección pulmonar', kagit: 'Paper B · Clínica', kaynak: '[[K7 s. 1050–1053]]',
  onermeler: [
    {t:'En la hemoptisis masiva, la causa de muerte más frecuente es la disminución del volumen sanguíneo circulante.', d:false, n:'La asfixia por obstrucción de la vía aérea con sangre o coágulos es la causa principal de muerte. [[K7 s. 1051]]'},
    {t:'En el paciente intubado, el bloqueador bronquial colocado se mantiene en su sitio hasta la resección.', d:true, n:'El bloqueador tapona el lado que sangra y se deja en su sitio hasta resecar el pulmón. [[K7 s. 1051]]'},
    {t:'En el pulmón con bullas, el uso de óxido nitroso ayuda a reducir el espacio aéreo.', d:false, n:'El óxido nitroso está contraindicado porque puede expandir la cavidad y provocar su rotura. [[K7 s. 1052]]'},
    {t:'En el absceso pulmonar, durante la inducción se prefiere que el pulmón afectado quede abajo.', d:true, n:'Por lo general, con el lado afectado hacia abajo, se recomiendan la inducción de secuencia rápida y la intubación con un tubo de doble luz. [[K7 s. 1052]]'},
    {t:'La mayoría de las fístulas broncopleurales requieren reparación quirúrgica.', d:false, n:'La mayoría se cura con tratamiento conservador; se opera a los pacientes en los que fracasa el drenaje. [[K7 s. 1052]]'}
  ]
};
VERI.sorular['kl06c-2'] = {
  no: 2, kok:'Ventilación durante la resección traqueal', kagit:'Paper B · Clínica', kaynak:'[[K7 s. 1053–1058]]',
  onermeler:[
    {t:'En la estenosis traqueal grave se mantiene la ventilación espontánea durante toda la inducción.', d:true, n:'El paciente se anestesia con un agente inhalatorio en oxígeno al 100% y sigue respirando por sí mismo. [[K7 s. 1055]]'},
    {t:'En la estenosis grave, el bloqueo neuromuscular reduce el riesgo de obstrucción completa.', d:false, n:'Como tras el bloqueo la luz puede cerrarse por completo, por lo general se evitan los relajantes musculares. [[K7 s. 1055]]'},
    {t:'Al completar la anastomosis posterior, el tubo endotraqueal inicial puede pasarse más allá de la línea de sutura.', d:true, n:'Tras la resección y la sutura de la pared posterior se retira el tubo reforzado del campo quirúrgico y se avanza el tubo inicial. [[K7 s. 1055]]'},
    {t:'Al iniciar la ventilación jet se infla el balón del tubo traqueal.', d:false, n:'El catéter atraviesa la estenosis y, al iniciar la ventilación jet, se desinfla el balón. [[K7 s. 1057]]'},
    {t:'La flexión del cuello tras la operación reduce la tensión sobre la anastomosis.', d:true, n:'Para proteger la línea de sutura, el cuello se flexiona en cuanto termina la operación. [[K7 s. 1055]]'}
  ]
};
VERI.sorular['kl06c-3'] = {
  no:3, kok:'Procedimientos diagnósticos y lavado de un solo pulmón', kagit:'Paper B · Clínica', kaynak:'[[K7 s. 1059–1061]]',
  onermeler:[
    {t:'Al abrir la ventana proximal del broncoscopio rígido, la ventilación convencional por el brazo lateral continúa sin interrupción.', d:false, n:'Con este método, al abrir la ventana para aspiración o biopsia se interrumpe la ventilación. [[K7 s. 1059]]'},
    {t:'En la mediastinoscopia, la presión arterial sistémica se monitoriza en el brazo izquierdo.', d:true, n:'La presión arterial se mide en el brazo izquierdo porque puede producirse compresión del tronco braquiocefálico (arteria innominada). [[K7 s. 1060]]'},
    {t:'El pulsioxímetro en la mano derecha puede ayudar a detectar la compresión del tronco braquiocefálico.', d:true, n:'Una vía arterial radial derecha o el pulsioxímetro en la mano derecha pueden mostrar una compresión capaz de causar isquemia cerebral. [[K7 s. 1060]]'},
    {t:'En la proteinosis alveolar, primero se lava el pulmón más gravemente afectado.', d:true, n:'Se lava primero el pulmón más afectado y entre ambos lavados suelen dejarse varios días para que el paciente se recupere. [[K7 s. 1060]]'},
    {t:'Al final del lavado se aspiran ambos pulmones.', d:true, n:'Tras aspirar a fondo ambos lados, el tubo de doble luz se cambia por un tubo de luz única. [[K7 s. 1060–1061]]'}
  ]
};

// Her seçenek, şemada birbirine bağlanan iki kavramı ve kaynaklı klinik gerekçeyi taşır.
const KL06C_SEKIL = {
  kanama: [
    ['Paciente con respiración espontánea','Despierto y sin intubar','O₂ continuo al 100%','Estos pacientes suelen presentar ya hipoxia. [[K7 s. 1051]] Al paciente despierto, con respiración espontánea y sin intubar no se le administran sedantes y se le aporta oxígeno al 100% sin interrupción. [[K7 s. 1051]]'],
    ['Necesidad de intubación','Sangre deglutida','Inducción de secuencia rápida','El paciente puede haber deglutido una cantidad importante de sangre. [[K7 s. 1051]] Se considera que tiene el estómago lleno y, si aún no está intubado, se realiza una inducción de secuencia rápida. [[K7 s. 1051]]'],
    ['Bloqueador colocado','Paciente intubado con bloqueador','Prevención de la tos','En el paciente intubado en quien el bloqueador bronquial ya está colocado, la sedación es útil para evitar la tos. [[K7 s. 1051]] El bloqueador permanece en su sitio hasta la resección del pulmón que sangra. [[K7 s. 1051]]']
  ],
  bul: [
    ['Inducción','Aún sin aislamiento','Preservar la respiración espontánea','Se busca mantener la ventilación espontánea hasta aislar el lado del quiste o de la bulla con un tubo de doble luz o hasta colocar un drenaje torácico. [[K7 s. 1052]]'],
    ['Intercambio gaseoso','Aumento del espacio muerto','Asistir la ventilación','En la mayoría de los pacientes el espacio muerto aumenta de forma marcada, por lo que hay que asistir la respiración para evitar una hipercapnia excesiva. [[K7 s. 1052]]'],
    ['Deterioro brusco','Rotura y neumotórax a tensión','Drenaje torácico inmediato','Una hipotensión brusca, un broncoespasmo o un aumento inesperado de la presión inspiratoria máxima pueden anunciar la rotura. [[K7 s. 1052]] En ese caso hay que colocar de inmediato un drenaje torácico. [[K7 s. 1052]]']
  ],
  izolasyon: [
    ['Absceso','Paso del contenido infectado','Aislar el pulmón sano','En cuanto se coloca el tubo de doble luz se inflan tanto el balón traqueal como el bronquial. [[K7 s. 1052]] Antes de girar al paciente, el balón bronquial debe lograr un sellado completo. [[K7 s. 1052]]'],
    ['Fístula','Gran fuga de aire al espacio pleural','Ventilar el pulmón sano','Si el gas administrado con presión positiva se escapa por la fístula, la ventilación eficaz se dificulta y puede aparecer un neumotórax a tensión. [[K7 s. 1052]] Un tubo de doble luz bien colocado aísla la fístula y permite la ventilación unipulmonar del lado sano. [[K7 s. 1052–1053]]']
  ],
  trakea: [
    ['Inducción','Obstrucción grave','Ventilación espontánea','En la estenosis grave se realiza una inducción inhalatoria con oxígeno al 100%. [[K7 s. 1055]] Entre los agentes inhalatorios potentes se prefiere el sevoflurano, que es el que menos irrita la vía aérea. [[K7 s. 1055]]'],
    ['Acceso a la vía aérea','Anestesia profunda','Broncoscopia rígida','Para la laringoscopia se espera a que la anestesia sea suficientemente profunda. [[K7 s. 1055]] La lidocaína intravenosa a 1–2 mg/kg puede profundizar la anestesia sin deprimir la respiración. [[K7 s. 1055]]'],
    ['Paso de la estenosis','Evaluación de la lesión','Tubo pequeño distal','El cirujano evalúa la luz con el broncoscopio rígido y, si es necesario, puede dilatarla. [[K7 s. 1055]] Tras la broncoscopia, si es posible, se hace pasar un tubo traqueal lo bastante fino para atravesar la estenosis hasta situarlo más allá de la lesión. [[K7 s. 1055]]']
  ],
  anastomoz: [
    ['Al seccionar la tráquea','Tráquea seccionada en el cuello','Tubo reforzado estéril','Cuando se accede a una lesión alta por el cuello, el cirujano introduce el tubo reforzado estéril en la tráquea distal abierta y entrega al anestesiólogo el circuito de conexión estéril para la ventilación. [[K7 s. 1055–1056]]'],
    ['Una vez suturada la pared posterior','Anastomosis posterior completada','Primer tubo de nuevo en posición distal','El segmento resecado se ha extraído y la pared posterior está unida. [[K7 s. 1055]] Ya se puede retirar el tubo reforzado del campo quirúrgico y hacer avanzar el primer tubo traqueal más allá de los extremos unidos hasta la tráquea distal. [[K7 s. 1055–1056]]'],
    ['Al terminar la operación','Recuperación de la ventilación espontánea','Extubación precoz','Al final del procedimiento se busca que el paciente recupere la respiración espontánea y que el tubo se retire de forma precoz. [[K7 s. 1055]] Flexionar el cuello de inmediato reduce la tensión sobre la nueva línea de sutura. [[K7 s. 1055]]']
  ],
  vats: [
    ['Procedimiento abierto','Cirugía abierta','Se prefiere la ventilación unipulmonar','En los procedimientos abiertos se busca la ventilación unipulmonar. [[K7 s. 1059]]'],
    ['VATS','Cirugía toracoscópica','Necesaria en casi todos los procedimientos','El abordaje anestésico de la VATS es en general similar al de la cirugía abierta, pero la ventilación unipulmonar es necesaria en casi todos los procedimientos. [[K7 s. 1059]]']
  ],
  jet: [
    ['Pasar la estenosis','Catéter jet','Distal a la obstrucción','Si se elige la ventilación jet de alta frecuencia, primero se pasa un catéter fino más allá de la estenosis y se coloca su extremo en la tráquea distal. [[K7 s. 1055–1057]]'],
    ['Iniciar el jet','Al iniciar la ventilación jet','Se desinfla el balón del tubo traqueal','Avanzar el catéter y desinflar el balón son pasos distintos. [[K7 s. 1057]] Una vez que el catéter ha atravesado la estenosis, al iniciar la ventilación jet se desinfla el balón del tubo traqueal. [[K7 s. 1057]]'],
    ['Avanzar desde el campo','El cirujano avanza el catéter en sentido distal','La ventilación continúa durante la anastomosis','Durante la resección, el cirujano avanza el catéter hacia la tráquea distal. [[K7 s. 1057]] Así puede mantenerse la ventilación sin interrupción tanto durante la resección como durante la anastomosis de los extremos traqueales. [[K7 s. 1057]]']
  ],
  bronkoskop: [
    ['Oxigenación apneica','Catéter junto al broncoscopio','Insuflación de oxígeno','Se avanza un catéter pequeño junto al broncoscopio y, durante la apnea, se administra oxígeno por esta vía. [[K7 s. 1059]]'],
    ['Ventilación convencional','Broncoscopio de ventilación','Ventilación por el brazo lateral','Mientras se ventila por el brazo lateral, la ventana proximal permanece cerrada. [[K7 s. 1059]] Al abrir esta ventana para aspiración o biopsia se interrumpe la ventilación. [[K7 s. 1059]]'],
    ['Ventilación jet','Broncoscopio con inyector','Ventilación mediante jet','El broncoscopio rígido con inyector permite aplicar ventilación jet durante el procedimiento. [[K7 s. 1059]]']
  ],
  mediasten: [
    ['Presión sistémica','Brazo izquierdo','Medición de la presión arterial','Como el instrumental quirúrgico puede comprimir el tronco braquiocefálico, la presión arterial se mide en el brazo izquierdo durante todo el procedimiento. [[K7 s. 1060]]'],
    ['Compresión arterial','Vía radial derecha o pulsioxímetro en la mano derecha','Reconocimiento de la compresión del tronco braquiocefálico','Una vía arterial radial derecha o un pulsioxímetro en la mano derecha ayudan a detectar la compresión del tronco braquiocefálico. [[K7 s. 1060]] Esta compresión puede causar isquemia cerebral. [[K7 s. 1060]]']
  ],
  lavaj: [
    ['Elección del lado','Pulmón más gravemente afectado','Primer lavado','Con frecuencia se lava primero el pulmón más afectado. [[K7 s. 1060]] Antes de pasar al otro lado se dejan unos días para recuperarse. [[K7 s. 1060]]'],
    ['Aislamiento','Anestesia general y tubo de doble luz','Sellado hermético de los balones','Se comprueba la posición de los balones y se logra un sellado que impida el paso de líquido entre ambos lados. [[K7 s. 1060]]'],
    ['Lavado','Suero salino isotónico tibio','Drenaje por gravedad','Se instila suero salino isotónico tibio en el pulmón que se va a tratar y se deja salir el líquido por gravedad. [[K7 s. 1060]]'],
    ['Finalización','Aspiración de ambos pulmones','Cambio a tubo de luz única','Al final del procedimiento se aspiran a fondo ambos pulmones y después el tubo bronquial de doble luz se cambia por un tubo traqueal de luz única. [[K7 s. 1060–1061]]']
  ]
};
const KL06C_RESIM = {
  saha:{
    giris:'En la resección traqueal alta, cuando los dos extremos de la tráquea quedan separados, la ventilación se mantiene con un tubo estéril colocado desde el campo quirúrgico. [[K7 s. 1055–1056]]',
    noktalar:[
      [488,420,'Tráquea proximal','El cirujano ha seccionado la tráquea en el cuello. [[K7 s. 1055]] Cuando se completa la anastomosis de la pared posterior, el primer tubo endotraqueal se avanza desde este lado más allá de la línea de sutura. [[K7 s. 1055–1056]]'],
      [744,449,'Tubo reforzado estéril','Durante la resección, este tubo llega al anestesiólogo mediante un circuito de conexión estéril y por esta vía se mantiene la ventilación de los pulmones. [[K7 s. 1055]]'],
      [489,763,'Extremo del tubo en la luz distal','El tubo reforzado entra en el segmento distal de la tráquea seccionada, de modo que durante la resección puede llegar gas a la vía aérea distal. [[K7 s. 1055–1056]]']
    ]},
  lateral:{
    giris:'En la mayoría de los procedimientos toracoscópicos el paciente se coloca de lado y el cirujano trabaja a través de pequeñas incisiones en la pared torácica. [[K7 s. 1059]]',
    noktalar:[
      [566,177,'Decúbito lateral','En la mayoría de las intervenciones de VATS, el paciente se coloca en decúbito lateral en la mesa quirúrgica. [[K7 s. 1059]]'],
      [357,199,'Pared torácica','Para llegar al tórax, el cirujano suele utilizar varias incisiones pequeñas en la pared torácica. [[K7 s. 1059]] Casi todos estos procedimientos requieren ventilación unipulmonar. [[K7 s. 1059]]']
    ]},
  mediasten_res:{
    giris:'Para vigilar la compresión del tronco braquiocefálico se usa la mano derecha y, para medir la presión arterial sistémica, el brazo izquierdo. [[K7 s. 1060]]',
    noktalar:[
      [511,438,'Mediastinoscopio','El mediastinoscopio permite acceder a los ganglios linfáticos mediastínicos. [[K7 s. 1060]]'],
      [493,761,'Tronco braquiocefálico','La compresión del tronco por el endoscopio puede reducir el flujo sanguíneo hacia el brazo derecho y el cerebro. [[K7 s. 1060]]'],
      [185,493,'Arteria subclavia derecha','La compresión puede detectarse con una vía arterial radial derecha o con el pulsioxímetro de la mano derecha. [[K7 s. 1060]]'],
      [328,427,'Arteria carótida común derecha','La compresión del tronco braquiocefálico puede causar isquemia cerebral. [[K7 s. 1060]]'],
      [719,655,'Arteria subclavia izquierda','La presión arterial sistémica se mide en el brazo izquierdo. [[K7 s. 1060]]'],
      [619,907,'Arco aórtico','La compresión de la tráquea o de los grandes vasos puede causar bradicardia refleja. [[K7 s. 1060]]'],
      [536,1160,'Tráquea','Antes del procedimiento puede valorarse con TC o RM la forma de la tráquea y si está comprimida. [[K7 s. 1060]]'],
      [401,886,'Ganglio linfático paratraqueal','La evaluación de los ganglios ayuda a establecer el diagnóstico o a decidir la resecabilidad en los cánceres intratorácicos. [[K7 s. 1060]]']
    ]},
  boyun:{
    giris:'En cuanto termina la operación, la posición del cuello se ajusta de modo que se reduzca la tensión sobre la línea de sutura de la nueva anastomosis. [[K7 s. 1055]]',
    noktalar:[
      [479,326,'Dirección del mentón','Tras la operación se mantiene el cuello flexionado. La imagen se sustituirá porque la flexión no se aprecia bien. [[K7 s. 1058]]'],
      [388,428,'Flexión del cuello','Tras la resección traqueal y la anastomosis de los extremos, la flexión se mantiene durante las primeras 24–48 h. [[K7 s. 1058]]']
    ]}
};
function kl06cSekil(id, baslik) {
  const satirlar = KL06C_SEKIL[id] || [];
  const resim = KL06C_RESIM[id];
  const okuma = resim ? [resim.giris,...resim.noktalar.map(n=>n[3])] : satirlar.map(s=>s[3]);
  return `<div class="viz kl06c-sekil"><div class="viz-head"><h3>${baslik}</h3></div><div data-viz="kl06c_${id}">${okuma.map(metin => '<p>'+metin+'</p>').join('')}</div><p class="viz-cap" aria-live="polite"></p></div>`;
}
const KL06C_NAV = [['kan','Hemoptisis masiva'],['bul','Quiste y bulla'],['fistul','Absceso y fístula'],['trakea','Estenosis traqueal'],['onarim','Resección'],['vats','VATS'],['bronkoskop','Broncoscopia'],['mediasten','Mediastinoscopia'],['lavaj','Lavado'],['p1','Part I'],['p2','Part II'],['ozet','Resumen']];
SAYFALAR['dersler/klinik/06c'] = {
  grup:'dersler', eyebrow:'Clínica · Capítulo 6 · Lección 06c', baslik:'Fístula broncopleural, resección traqueal, VATS e intervenciones torácicas diagnósticas',
  lede:'Cuando hay sangre, pus, aire o líquido de lavado, ¿qué pulmón protege? Cuando se secciona la tráquea, ¿por qué vía mantiene la ventilación?',
  html:`
<nav class="wrap ders-nav" aria-label="En esta lección">${KL06C_NAV.map(([id,ad])=>`<button type="button" data-scroll="kl06c-${id}">${ad}</button>`).join('')}</nav>
<section class="wrap blk ders-sec" id="kl06c-kan"><h2>En la hemoptisis masiva, proteja primero la vía aérea</h2>
<p class="intro">En la hemoptisis masiva, la causa de muerte más frecuente es la asfixia por obstrucción de la vía aérea con sangre o coágulos. [[K7 s. 1051]]</p>
${kl06cSekil('kanama','Abordaje inicial según el estado de la vía aérea del paciente')}
<p>La hemoptisis masiva se define por lo general como una pérdida de sangre del árbol traqueobronquial superior a 500–600 mL en 24 h. [[K7 s. 1050]] Las causas principales son la tuberculosis, las bronquiectasias, las neoplasias y las complicaciones de la biopsia transbronquial o transtorácica. [[K7 s. 1050–1051]] La rotura arterial por inflado excesivo del balón del catéter de arteria pulmonar era antes más frecuente. [[K7 s. 1051]]</p>
<ul><li><b>Foco de sangrado.</b> Si no se encuentra el foco con el broncoscopio flexible de fibra óptica, el paciente puede trasladarse al quirófano para una broncoscopia rígida. [[K7 s. 1051]] Puede hacerse taponamiento con un bloqueador bronquial o un catéter de Fogarty, y puede intentarse la coagulación con láser o la embolización de las arterias bronquiales responsables. [[K7 s. 1051]]</li>
<li><b>Preparación.</b> Se colocan varios catéteres intravenosos de gran calibre. [[K7 s. 1051]] El tubo bronquial de doble luz protege el pulmón sano de la sangre y permite aspirar cada pulmón por separado. [[K7 s. 1051]] Si no puede colocarse el tubo o sus luces estrechas se obstruyen con facilidad, puede usarse un bloqueador bronquial con un tubo de luz única de diámetro interno de al menos 8 mm. [[K7 s. 1051]]</li>
<li><b>Decisión de resecar.</b> La resección inmediata se reserva para la hemorragia masiva que amenaza la vida; cuando las condiciones lo permiten, el paciente se prepara y se opera con urgencia. [[K7 s. 1051]] Incluso así, la mortalidad quirúrgica puede superar el 20%, mientras que con tratamiento médico se ha descrito por encima del 50%. [[K7 s. 1051]]</li></ul></section>

<section class="wrap blk ders-sec" id="kl06c-bul"><h2>¿Por qué importa la presión en el quiste y la bulla?</h2>
<p class="intro">La ventilación con presión positiva puede romper el espacio aéreo y provocar un neumotórax a tensión, que es el mayor riesgo de la anestesia. [[K7 s. 1051–1052]]</p>
${kl06cSekil('bul','De preservar la respiración espontánea a reconocer la rotura')}
<p>Los quistes y las bullas pueden ser congénitos o desarrollarse como consecuencia del enfisema. [[K7 s. 1051]] Una bulla grande puede comprimir el pulmón vecino y alterar la ventilación. [[K7 s. 1051]] Estas cavidades suelen comportarse como una válvula unidireccional y pueden crecer progresivamente. [[K7 s. 1051]] Por disnea progresiva o neumotórax recurrente puede plantearse la resección. [[K7 s. 1051]]</p>
<ul><li><b>Momento y lado.</b> El neumotórax a tensión puede aparecer en cualquiera de los dos lados antes de la toracotomía y, durante la resección, en el lado no operado. [[K7 s. 1051–1052]]</li>
<li><b>Elección del gas.</b> El óxido nitroso está contraindicado porque puede agrandar el espacio aéreo y provocar su rotura. [[K7 s. 1052]]</li></ul></section>

<section class="wrap blk ders-sec" id="kl06c-fistul"><h2>Pulmón sano en el absceso y la fístula broncopleural</h2>
<p class="intro">En el absceso, el aislamiento impide que el contenido infectado pase al otro lado; en la fístula, permite ventilar el pulmón sano a pesar de la gran fuga de aire. [[K7 s. 1052–1053]]</p>
${kl06cSekil('izolasyon','¿Qué problema resuelve el mismo tubo?')}
<h3>Si hay un absceso, ¿cuándo se gira al paciente?</h3>
<p>El absceso puede deberse a una infección pulmonar primaria, a un tumor pulmonar que obstruye la vía aérea o, rara vez, a la diseminación hematógena de una infección sistémica. [[K7 s. 1052]] Por lo general, con el pulmón afectado hacia abajo, se recomiendan la inducción intravenosa de secuencia rápida y la intubación con un tubo de doble luz. [[K7 s. 1052]]</p>
<p>Una vez lograda la hermeticidad del balón bronquial, el paciente se gira a decúbito lateral y el pulmón enfermo queda arriba. [[K7 s. 1052]] Durante todo el procedimiento se aspira con frecuencia el lado enfermo para reducir la probabilidad de contaminar el pulmón sano. [[K7 s. 1052]]</p>
<details><summary>¿En qué momento puede quedar el absceso arriba?</summary><p>En la inducción, el lado enfermo está abajo. [[K7 s. 1052]] Antes de girar al paciente, hay que haber colocado el tubo de doble luz y comprobado que el balón bronquial sella bien. [[K7 s. 1052]] Solo después se pasa a la posición quirúrgica con el lado enfermo arriba y se mantiene la aspiración de ese lado por el riesgo de contaminación. [[K7 s. 1052]]</p></details>
<h3>En la fístula, del drenaje a la reparación</h3>
<ul><li><b>Origen.</b> La resección pulmonar (sobre todo la neumonectomía), la apertura de un absceso a la cavidad pleural, el barotraumatismo pulmonar o la rotura espontánea de una bulla pueden causar una fístula broncopleural. [[K7 s. 1052]]</li>
<li><b>Paso a cirugía.</b> La mayoría de los pacientes se cura con tratamiento conservador; la cirugía se plantea cuando fracasa el drenaje con tubo torácico. [[K7 s. 1052]] Si hay empiema, el pulmón contralateral puede contaminarse, por lo que el empiema suele drenarse antes de cerrar la fístula. [[K7 s. 1052]]</li>
<li><b>Tras la reparación.</b> El paciente debe extubarse lo antes posible. [[K7 s. 1053]]</li></ul>
<p><a href="#/dersler/klinik/06a">Aislamiento pulmonar y tubos bronquiales →</a></p></section>

<section class="wrap blk ders-sec" id="kl06c-trakea"><h2>Evaluación de la estenosis traqueal e inducción</h2>
<p class="intro">A medida que la luz traqueal se estrecha, la disnea aumenta; las sibilancias o el estridor pueden oírse al principio solo con el esfuerzo. [[K7 s. 1053]]</p>
${kl06cSekil('trakea','De la inducción en la estenosis grave a la vía aérea distal')}
<ul><li><b>Indicaciones de resección.</b> Las causas principales son la estenosis traqueal y los tumores; las anomalías congénitas son menos frecuentes. [[K7 s. 1053]] La estenosis puede aparecer tras un traumatismo penetrante o cerrado, una intubación traqueal y una traqueostomía. [[K7 s. 1053]] La mayoría de los tumores son carcinomas epidermoides y adenoides quísticos. [[K7 s. 1053]]</li>
<li><b>Síntomas y localización.</b> Al progresar la obstrucción, la disnea puede empeorar en decúbito y en los tumores traqueales también puede haber hemoptisis. [[K7 s. 1053]] La tomografía computarizada (TC) o la resonancia magnética (RM) muestran la localización de la lesión. [[K7 s. 1053]] Las curvas flujo-volumen ayudan a confirmar el lugar de la obstrucción y a valorar su gravedad. [[K7 s. 1053–1054]] <a href="#/dersler/fizyoloji/13">Compare las curvas flujo-volumen →</a></li>
<li><b>Preparación.</b> Como en la mayoría de los pacientes la obstrucción es moderada o grave, la premedicación se limita. [[K7 s. 1055]] El uso de anticolinérgicos para secar las secreciones es discutible por la preocupación teórica de que espesen las secreciones. [[K7 s. 1055]] La monitorización debe incluir la medición directa de la presión arterial. [[K7 s. 1055]]</li>
<li><b>Relajantes musculares y TIVA.</b> En la inducción suelen evitarse los relajantes musculares porque tras el bloqueo neuromuscular puede producirse una obstrucción completa. [[K7 s. 1055]] La anestesia intravenosa total (TIVA) permite administrar anestésico aunque la ventilación falle durante la cirugía y evita la fuga de gas anestésico al campo. [[K7 s. 1055]]</li></ul></section>

<section class="wrap blk ders-sec" id="kl06c-onarim"><h2>¿Cómo se mantiene la ventilación cuando se secciona la tráquea?</h2>
<p class="intro">En una lesión traqueal alta, el cirujano practica una incisión cervical en collar, secciona la tráquea y coloca el tubo reforzado estéril en la tráquea distal. [[K7 s. 1055–1056]]</p>
${kl06cSekil('saha','Del campo quirúrgico a la tráquea distal')}
${kl06cSekil('anastomoz','¿Cuándo cambia la vía de ventilación?')}
<ol><li><b>Durante la resección.</b> El cirujano entrega al anestesiólogo el circuito de conexión estéril y, mientras continúa la resección, los pulmones se ventilan a través del tubo reforzado del campo. [[K7 s. 1055]]</li>
<li><b>Una vez suturada la pared posterior.</b> Cuando se completan la resección y la porción posterior de la anastomosis, se retira el tubo reforzado y se avanza el tubo endotraqueal colocado al principio, de modo que atraviese la línea de sutura. [[K7 s. 1055–1056]]</li>
<li><b>Opción jet.</b> Para la ventilación jet de alta frecuencia, la cánula atraviesa la obstrucción hasta la tráquea distal y, al iniciar el jet, se desinfla el balón del tubo traqueal. [[K7 s. 1055–1057]] El cirujano avanza el catéter en sentido distal y la ventilación jet puede mantenerse sin interrupción durante la resección y la nueva anastomosis. [[K7 s. 1057]]</li></ol>
${kl06cSekil('jet','Vía alternativa · Ventilación con catéter jet')}
${kl06cSekil('boyun','Posición del cuello tras la anastomosis')}
<p>Al final del procedimiento se busca que la ventilación espontánea se recupere y que la extubación sea precoz. [[K7 s. 1055]] Para reducir la tensión sobre la línea de sutura, el cuello se flexiona justo después de la operación y esta posición se mantiene las primeras 24–48 h. [[K7 s. 1055–1058]]</p>
<p><b>Si la lesión es inferior</b>, se necesita una esternotomía media o una toracotomía posterior derecha. [[K7 s. 1058]] Puede ser necesaria la ventilación de alta frecuencia o incluso la circulación extracorpórea en casos congénitos complejos. [[K7 s. 1058]]</p></section>

<section class="wrap blk ders-sec" id="kl06c-vats"><h2>Cirugía toracoscópica videoasistida (VATS)</h2>
<p class="intro">La mayoría de las resecciones pulmonares se realizan mediante VATS. [[K7 s. 1059]]</p>
${kl06cSekil('lateral','Paciente y pared torácica durante la VATS')}
${kl06cSekil('vats','¿Cómo modifica el abordaje quirúrgico el plan de ventilación?')}
<p>En la mayoría de los procedimientos el paciente está en decúbito lateral y el cirujano trabaja a través de unas pocas incisiones pequeñas en la pared torácica. [[K7 s. 1059]] El libro señala que las técnicas de VATS sin tubo también son cada vez más frecuentes. [[K7 s. 1059]]</p>
<p><a href="#/dersler/klinik/06b">Ventilación unipulmonar e hipoxemia →</a></p></section>

<section class="wrap blk ders-sec" id="kl06c-bronkoskop"><h2>Compartir la vía aérea en la broncoscopia</h2>
<p class="intro">Para extraer un cuerpo extraño o dilatar la tráquea, la broncoscopia rígida suele hacerse con anestesia general y la vía aérea se comparte con el cirujano o el neumólogo. [[K7 s. 1059]]</p>
${kl06cSekil('bronkoskop','Tres vías de administración de oxígeno en la broncoscopia rígida')}
<p>Estos procedimientos suelen ser breves. [[K7 s. 1059]] Tras una inducción intravenosa estándar, la anestesia se mantiene con frecuencia con TIVA y un bloqueante neuromuscular de acción corta o intermedia. [[K7 s. 1059]]</p>
<details><summary>¿En qué difiere el uso de relajantes musculares en la broncoscopia rígida y en la inducción en pacientes con estenosis traqueal grave?</summary><p>En la broncoscopia rígida convencional para extraer un cuerpo extraño o realizar una dilatación, es habitual usar un relajante muscular de acción corta o intermedia durante el mantenimiento de la anestesia. [[K7 s. 1059]] En cambio, en la inducción del paciente con obstrucción grave que acude para resección traqueal, el peligro de cierre completo obliga a preservar la ventilación espontánea. [[K7 s. 1055]]</p></details>
<p><b>Broncoscopia flexible de fibra óptica.</b> La colocación de endoprótesis endobronquiales, la biopsia guiada por ecografía endobronquial y el tratamiento con láser de las lesiones de la vía aérea se realizan con anestesia general. [[K7 s. 1059]] La vía aérea se asegura con un tubo endotraqueal o una mascarilla laríngea y, para el mantenimiento, puede usarse anestesia inhalatoria o TIVA. [[K7 s. 1059]]</p></section>

<section class="wrap blk ders-sec" id="kl06c-mediasten"><h2>¿Qué información aporta cada brazo en la mediastinoscopia?</h2>
<p class="intro">El tronco braquiocefálico puede quedar comprimido durante el procedimiento, por lo que la monitorización de la presión arterial sistémica y la de la perfusión del brazo derecho tienen objetivos distintos. [[K7 s. 1060]]</p>
${kl06cSekil('mediasten','Seleccione el hallazgo que desea monitorizar')}
${kl06cSekil('mediasten_res','Mediastinoscopio y ramas del arco aórtico')}
<p>La mediastinoscopia, más utilizada en el pasado, sirve para llegar a los ganglios linfáticos mediastínicos y establecer el diagnóstico de una neoplasia maligna intratorácica o determinar su resecabilidad. [[K7 s. 1060]] La TC o la RM previas a la operación ayudan a valorar la deformidad o la compresión de la tráquea. [[K7 s. 1060]]</p>
<p>El procedimiento se realiza con intubación traqueal, anestesia general y bloqueo neuromuscular. [[K7 s. 1060]] Como la hemorragia es difícil de controlar cuando aparece, es obligatoria una vía intravenosa de gran calibre de 14–16 G. [[K7 s. 1060]]</p>
<h3>¿Qué complicación hay que sospechar y cuándo?</h3>
<ul><li><b>Circulación.</b> La compresión de la tráquea o de los grandes vasos puede causar bradicardia por reflejo vagal, y la compresión del tronco braquiocefálico, isquemia cerebral. [[K7 s. 1060]] También puede haber hemorragia excesiva. [[K7 s. 1060]]</li>
<li><b>Pleura y embolia gaseosa.</b> El neumotórax suele dar síntomas después de la operación. [[K7 s. 1060]] En este procedimiento, con la cabeza elevada 30°, el riesgo de embolia gaseosa es máximo durante la ventilación espontánea. [[K7 s. 1060]]</li>
<li><b>Lesión nerviosa.</b> El nervio laríngeo recurrente y el nervio frénico pueden lesionarse durante la cirugía. [[K7 s. 1060]]</li></ul></section>

<section class="wrap blk ders-sec" id="kl06c-lavaj"><h2>Lavado unilateral en la proteinosis alveolar</h2>
<p class="intro">En la proteinosis alveolar pulmonar, el surfactante se produce en exceso y no se elimina lo suficiente; los pacientes acuden con disnea y consolidación bilateral en la radiografía de tórax. [[K7 s. 1060]]</p>
${kl06cSekil('lavaj','De la elección del primer pulmón al cambio de tubo')}
<p>La hipoxemia grave o la disnea progresiva pueden ser indicación de lavado broncoalveolar. [[K7 s. 1060]] El procedimiento suele realizarse en decúbito supino. [[K7 s. 1060]] Dejar abajo el pulmón que se lava puede reducir el riesgo de paso de líquido al lado contrario, pero esta posición puede provocar un desequilibrio grave de la relación ventilación/perfusión. [[K7 s. 1060]]</p></section>

<section class="wrap blk ders-sec" id="kl06c-p1"><h2>Part I · Verdadero/Falso múltiple</h2>
<div data-viz="mtf" data-q="kl06c-1"></div><div data-viz="mtf" data-q="kl06c-2"></div><div data-viz="mtf" data-q="kl06c-3"></div></section>
<section class="wrap blk ders-sec" id="kl06c-p2"><h2>Part II · SOE 3 · Anestesia clínica</h2>
<div class="card"><h3>Apertura del caso</h3><p>En un paciente en quien se planea una resección traqueal, la disnea aumenta en decúbito y con el esfuerzo se oye estridor. [[K7 s. 1053]] Si se detecta una estenosis grave, ¿cómo planifica la ventilación desde la inducción hasta el final de la anastomosis traqueal alta?</p></div>
<details><summary>Esquema de respuesta</summary><ol>
<li>Localizo la lesión con TC o RM y valoro con la curva flujo-volumen el lugar y la gravedad de la obstrucción. [[K7 s. 1053]]</li>
<li>Limito la premedicación y monitorizo la presión arterial de forma directa. [[K7 s. 1055]] En la inducción con oxígeno al 100% y sevoflurano mantengo la ventilación espontánea y, por el riesgo de obstrucción completa, por lo general evito el bloqueo neuromuscular. [[K7 s. 1055]]</li>
<li>Planifico la laringoscopia con anestesia profunda y, a continuación, la valoración con broncoscopio rígido y la posible dilatación. [[K7 s. 1055]] Si es posible, paso el tubo pequeño más allá de la estenosis. [[K7 s. 1055]]</li>
<li>Durante la resección ventilo a través del tubo reforzado estéril en la tráquea distal y, una vez suturada la pared posterior, avanzo el primer tubo más allá de la anastomosis. [[K7 s. 1055–1056]]</li>
<li>Busco la recuperación de la respiración espontánea y la extubación precoz, y flexiono el cuello de inmediato y lo mantengo así las primeras 24–48 h. [[K7 s. 1055–1058]]</li></ol></details>
<div class="note plain"><b>Dibuje/Explique.</b> En un esquema, muestre por dónde entra el gas en el segmento distal cuando se secciona la tráquea y qué tubo se retira y cuál se avanza al completar la anastomosis posterior. [[K7 s. 1055–1056]]</div>
<h3>Posibles preguntas adicionales</h3><ul><li>¿Qué hace con el balón al iniciar la ventilación jet?</li><li>Si la lesión está en la tráquea inferior, ¿cómo cambian el abordaje quirúrgico y las opciones de ventilación?</li><li>¿Por qué puede preferirse la TIVA si la ventilación es intermitente?</li></ul></section>
<section class="wrap blk ders-sec" id="kl06c-ozet"><h2>Resumen</h2>
<ul><li>Proteja el pulmón sano de la sangre en la hemoptisis y del contenido infectado en el absceso. [[K7 s. 1051–1052]]</li>
<li>Aísle la fístula para ventilar el pulmón sano y busque la extubación lo más precoz posible tras la reparación. [[K7 s. 1052–1053]]</li>
<li>En la estenosis traqueal grave, mantenga la respiración espontánea durante la inducción y la flexión del cuello tras la anastomosis. [[K7 s. 1055–1058]]</li>
<li>En la mediastinoscopia, use el brazo izquierdo para la presión sistémica y la mano derecha o la vía radial derecha para detectar la compresión del tronco braquiocefálico. [[K7 s. 1060]]</li>
<li>En el lavado, compruebe que los balones no dejan pasar líquido y drene el suero tibio por gravedad. [[K7 s. 1060]]</li></ul>
<div data-viz="tamam" data-modul="klinik" data-bolum="06c"></div>
<nav class="kl06c-gecis" aria-label="Navegación entre lecciones"><a href="#/dersler/klinik/06b">← Resección pulmonar: valoración preoperatoria, ventilación unipulmonar e hipoxemia</a><a href="#/dersler/klinik/06d">Siguiente: trasplante pulmonar, cirugía esofágica y masa mediastínica →</a></nav></section>`
};
