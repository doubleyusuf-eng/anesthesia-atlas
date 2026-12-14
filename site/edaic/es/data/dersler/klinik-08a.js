VERI.sorular = VERI.sorular || {};
VERI.sorular['kl08a-1'] = {
  no: 1, kok: 'Presión intracraneal y edema', kagit: 'Paper B · Anestesia clínica', kaynak: '[[K7 s. 1108–1110]]',
  onermeler: [
    {t:'En el edema vasogénico, la causa básica de la acumulación de agua es que la célula no puede expulsar el sodio.',d:false,n:'Este mecanismo explica el edema citotóxico. [[K7 s. 1109]]'},
    {t:'La hidrocefalia obstructiva puede causar edema intersticial.',d:true,n:'El LCR puede pasar del ventrículo al intersticio cerebral. [[K7 s. 1109]]'},
    {t:'Entre los efectos precoces del manitol se encuentra el aumento del volumen intravascular.',d:true,n:'El aumento transitorio de volumen puede desencadenar edema pulmonar en el paciente con reserva cardiaca o renal limitada. [[K7 s. 1110]]'},
    {t:'El edema vasogénico traumático suele responder a la dexametasona.',d:false,n:'La respuesta a los esteroides se observa sobre todo en el edema tumoral y no es típica del edema traumático. [[K7 s. 1109]]'},
    {t:'En la respuesta de Cushing, la presión arterial aumenta y aparece taquicardia refleja.',d:false,n:'La respuesta refleja que acompaña a la onda súbita de presión es la bradicardia. [[K7 s. 1108–1109]]'}
  ]
};
VERI.sorular['kl08a-2'] = {
  no: 2, kok: 'Monitorización y recuperación en la craneotomía', kagit: 'Paper B · Anestesia clínica', kaynak: '[[K7 s. 1112–1116]]',
  onermeler: [
    {t:'Se elige el mismo nivel cero para los transductores de presión arterial e intracraneal.',d:true,n:'Los autores utilizan el nivel del conducto auditivo externo para evaluar la perfusión cerebral. [[K7 s. 1112–1113]]'},
    {t:'En la hemiparesia, para la monitorización neuromuscular se prefiere el lado parético.',d:false,n:'Se monitoriza el lado sano porque la contracción muscular evocada en el lado parético puede ser resistente al bloqueo. [[K7 s. 1112]]'},
    {t:'La ventriculostomía permite tanto medir la presión como drenar LCR.',d:true,n:'Extraer líquido a través del catéter de medición puede reducir la presión. [[K7 s. 1112–1113]]'},
    {t:'Con los clavos de Mayfield colocados, la lucha contra el tubo puede producir una lesión cervical.',d:true,n:'Que el paciente se mueva con la cabeza fija conlleva riesgo de lesión craneal y cervical. [[K7 s. 1115]]'},
    {t:'Para la monitorización electromiográfica del nervio facial se necesita un bloqueo neuromuscular completo.',d:false,n:'Para poder registrar la respuesta muscular, el bloqueo debe ser parcial. [[K7 s. 1116]]'}
  ]
};
VERI.sorular['kl08a-3'] = {
  no: 3, kok: 'Reconocer la embolia gaseosa venosa', kagit: 'Paper B · Anestesia clínica', kaynak: '[[K7 s. 1118–1120]]',
  onermeler: [
    {t:'Para el diagnóstico es necesario detectar la hipoxemia antes de la hipotensión súbita.',d:false,n:'El deterioro hemodinámico puede producirse antes del descenso de la saturación de oxígeno. [[K7 s. 1119]]'},
    {t:'A medida que aumenta el espacio muerto pulmonar, la presión de dióxido de carbono al final de la espiración puede disminuir.',d:true,n:'Los alvéolos con perfusión reducida siguen ventilándose. [[K7 s. 1118–1120]]'},
    {t:'La ecocardiografía transesofágica puede mostrar el paso de aire entre las aurículas.',d:true,n:'Se pueden vigilar el paso de burbujas por el foramen oval permeable y la función cardiaca. [[K7 s. 1120]]'},
    {t:'El soplo en rueda de molino es un hallazgo tardío.',d:true,n:'La señal Doppler y los cambios en los gases espirados pueden conducir al diagnóstico antes que este soplo. [[K7 s. 1120]]'},
    {t:'En el paciente con cortocircuito de derecha a izquierda, la inversión del gradiente de presión transauricular normal facilita la embolia paradójica.',d:true,n:'Que la presión de la aurícula derecha supere a la de la izquierda favorece el paso de derecha a izquierda. [[K7 s. 1119]]'}
  ]
};

const KL08A_NAV = [
  ['basinc','Presión y edema'],['tedavi','Tratamiento de la PIC elevada'],['kitle','Evaluación de la masa'],['induksiyon','Inducción'],
  ['idame','Mantenimiento y despertar'],['arka','Fosa posterior'],['hava','Aire venoso'],['kateter','Catéter y diagnóstico'],
  ['mudahale','Actuación ante la embolia'],['stereo','Estereotaxia'],['p1','Part I'],['p2','Part II'],['ozet','Resumen']
];
// Şema açıklamaları, etkileşim kurulmadan önce de okunabilir.
const KL08A_SEMALAR = {
  basinc: [
    ['Presión','PIC: >30 mmHg','Reducción del flujo sanguíneo','Cuando la presión intracraneal supera los 30 mmHg, la sangre que llega al encéfalo disminuye progresivamente y se desarrolla isquemia tisular. [[K7 s. 1108]]'],
    ['Respuesta tisular','Tejido isquémico','Acumulación de agua en la célula','Cuando la célula isquémica pierde la capacidad de expulsar sodio, el agua se acumula en ella y aumenta el volumen del tejido tumefacto. [[K7 s. 1109]]'],
    ['Retroalimentación','Aumento del edema','La PIC vuelve a subir','El edema creciente eleva aún más la presión intracraneal; la reducción del flujo sanguíneo y la isquemia se agravan. [[K7 s. 1108]]'],
    ['Desenlace','Isquemia y acidosis persistentes','Parálisis vasomotora','La respuesta autorreguladora inicial se pierde mientras persisten la isquemia grave y la acidosis, y el lecho vascular pierde la capacidad de regular el flujo. [[K7 s. 1109]]']
  ],
  tedavi: [
    ['Edema tumoral','Daño de la barrera','Dexametasona','En el edema tumoral, en el que pasa al tejido un líquido similar al plasma, los esteroides pueden ser útiles; durante el tratamiento se vigila el aumento de la glucemia. [[K7 s. 1109]]'],
    ['Herniación inminente','PaCO₂ 30–33 mmHg','Volumen sanguíneo cerebral ↓','Mientras se preparan otros tratamientos, aumentar la ventilación puede reducir rápidamente la presión, pero la vasoconstricción cerebral puede reducir el flujo sanguíneo. [[K7 s. 1109–1110]]'],
    ['Tratamiento osmótico','Manitol','Salida de agua del tejido normal','La principal fuente del agua que produce el rápido descenso de la presión es el tejido cerebral normal; puede esperarse un aumento precoz del volumen intravascular. [[K7 s. 1109–1110]]'],
    ['Obstrucción del LCR','Compresión del cuarto ventrículo','Ventriculostomía','Si una masa de la fosa posterior bloquea el flujo, se puede drenar LCR bajo anestesia local antes de la anestesia general para reducir la presión. [[K7 s. 1116]]']
  ],
  kitle: [
    ['Hemisferio','Masa supratentorial','Convulsión · hemiplejía · afasia','Una convulsión, la pérdida motora unilateral o la afasia como forma de presentación sugieren que la masa puede estar por encima del tentorio. [[K7 s. 1111]]'],
    ['Cerebelo','Pérdida de la función cerebelosa','Ataxia · nistagmo · disartria','La ataxia producida por una masa infratentorial puede acompañarse de nistagmo o de alteración de la articulación del habla. [[K7 s. 1111]]'],
    ['Tronco encefálico','Compresión del tronco encefálico','Parálisis de pares craneales','Que la parálisis de un par craneal se acompañe de cambios en la consciencia o en el patrón respiratorio sugiere compresión del tronco encefálico por una masa de fosa posterior. [[K7 s. 1111]]']
  ],
  induksiyon: [
    ['Hipertensión','Volumen sanguíneo cerebral ↑','PIC ↑ y edema ↑','La presión arterial que sube con la intubación puede aumentar el volumen sanguíneo cerebral; si la hipertensión persiste, el aumento de la PIC puede reducir la presión de perfusión. [[K7 s. 1113]]'],
    ['Hipotensión','Presión arterial ↓','Presión de perfusión ↓','Un descenso excesivo de la presión arterial tras la inducción también puede comprometer la perfusión cerebral; si se precisa un vasopresor, se administra en dosis pequeñas. [[K7 s. 1113–1114]]'],
    ['Tos','Lucha contra el tubo','Aumento súbito de la PIC','El bloqueante neuromuscular, que facilita la ventilación, también ayuda a evitar los aumentos súbitos de presión debidos a la tos y a los esfuerzos. [[K7 s. 1113]]']
  ],
  uyanma: [
    ['Cierre de la piel','Cabeza aún fija','Evitar el movimiento','Al cerrar la piel puede iniciarse la respiración espontánea, pero si el paciente lucha contra el tubo con la cabeza fijada con clavos, puede sufrir una lesión cervical o craneal. [[K7 s. 1115]]'],
    ['Acceso completo','Apósito y vuelta de la mesa','Terminar la anestesia','Cuando se coloca el apósito y la mesa vuelve a su posición, se recupera el acceso completo al paciente, se suspenden los anestésicos y se revierte el bloqueo muscular. [[K7 s. 1115]]'],
    ['Respuesta esperada','Despertar rápido','Exploración neurológica','En la mayoría de los procedimientos electivos es posible extubar en el quirófano; en el paciente que se deja intubado, la agitación se previene con sedación. [[K7 s. 1115]]'],
    ['Respuesta retrasada','Fármacos · metabolismo · lesión','Imagen urgente si es necesario','Además del efecto de los agentes o de un trastorno metabólico, se valora la posibilidad de una nueva lesión neurológica; algunos pacientes necesitan una reintervención sin demora. [[K7 s. 1115]]']
  ],
  hava: [
    ['Entrada de poco aire','Aire venoso','Atrapamiento y absorción en el pulmón','En la mayoría de los pacientes, la cantidad limitada de aire que entra en el sistema venoso queda atrapada en la circulación pulmonar y se absorbe con el tiempo. [[K7 s. 1118]]'],
    ['Entrada rápida','Presión de la arteria pulmonar ↑','Poscarga del ventrículo derecho ↑','Cuando el aire que entra supera el aclaramiento pulmonar, el ventrículo derecho trabaja contra una carga creciente y, finalmente, el gasto cardiaco disminuye. [[K7 s. 1118]]'],
    ['Obstrucción de salida','Gran carga de aire en el corazón derecho','Parada circulatoria súbita','Un gran volumen de aire dentro del corazón puede alterar la función valvular y obstruir el tracto de salida del ventrículo derecho, y causar una parada súbita. [[K7 s. 1119]]'],
    ['Shunt derecha–izquierda','Aurícula derecha → FOP','Circulación arterial','Si el gradiente de presión favorece el paso de derecha a izquierda, el aire puede sortear el filtro pulmonar y llegar a la circulación coronaria o cerebral. [[K7 s. 1118–1119]]']
  ],
  mudahale: [
    ['Campo','Avisar de inmediato al cirujano','Cerrar el sitio de entrada','Para limitar la entrada de más aire, el cirujano inunda el campo con suero salino o lo tapona con una gasa húmeda y sella los bordes óseos con cera. [[K7 s. 1120]]'],
    ['Oxígeno','Suspender el N₂O si se usa','Ventilar con oxígeno al 100%','Se suspende el N₂O, que puede aumentar el volumen de las burbujas, y se ventila al paciente solo con oxígeno. [[K7 s. 1118]] [[K7 s. 1120]]'],
    ['Aspiración','Si hay catéter central','Aspirar el aire','Se intenta recuperar el aire a través de un catéter colocado previamente en la posición adecuada; las pruebas sobre el efecto de esta maniobra en el resultado son limitadas. [[K7 s. 1119–1120]]'],
    ['Volumen','Líquido intravenoso','Presión venosa central ↑','Al aumentar el volumen intravascular se pretende elevar la presión venosa baja, que facilita la entrada de aire en las venas abiertas. [[K7 s. 1118]] [[K7 s. 1120]]'],
    ['Presión','Hipotensión','Vasopresor','La fluidoterapia busca aumentar el llenado venoso, mientras que en la hipotensión se apoya la presión arterial con un vasopresor. [[K7 s. 1120]]'],
    ['Compresión yugular','Compresión yugular bilateral','Sangrado retrógrado del sitio de entrada','El aumento de la presión venosa intracraneal puede frenar la entrada de aire, y la sangre que refluye por la abertura puede ayudar al cirujano a ver el origen. [[K7 s. 1120]]'],
    ['PEEP','Aumento de la presión venosa','FOP: riesgo de shunt','Aunque se ha propuesto elevar la presión venosa cerebral con PEEP, la inversión del gradiente entre las aurículas puede provocar una embolia paradójica. [[K7 s. 1120]]'],
    ['Sin respuesta','Medidas insuficientes','Cabeza hacia abajo y cierre rápido','Si la entrada de aire y el problema circulatorio no se controlan con las medidas anteriores, se coloca al paciente con la cabeza hacia abajo y se cierra la herida quirúrgica rápidamente. [[K7 s. 1121]]'],
    ['Parada','La parada circulatoria continúa','Soporte vital avanzado en decúbito supino','Si la parada circulatoria continúa, hay que poner al paciente en decúbito supino y aplicar los algoritmos de soporte vital cardiaco avanzado para la reanimación. [[K7 s. 1121]]']
  ],
  stereo: [
    ['Apertura','Fase quirúrgica dolorosa','Paciente dormido','En el abordaje dormido–despierto–dormido, la apertura puede hacerse bajo anestesia, y aplicar anestésico local en el cuero cabelludo facilita la fase de vigilia. [[K7 s. 1121]]'],
    ['Mapeo','Paciente despierto','Probar la función del habla','Para distinguir las áreas críticas del habla, el paciente debe estar despierto y participar en la prueba mientras el cirujano realiza el mapeo cortical. [[K7 s. 1121]]'],
    ['Cierre','Fase de cierre dolorosa','Paciente de nuevo dormido','Para el cierre se vuelve a dormir al paciente; en las fases de sueño puede usarse una mascarilla laríngea para facilitar el manejo de la vía aérea. [[K7 s. 1121]]']
  ]
};
const KL08A_RESIMLER = {
  oturus: [
    [185,77,'Sujeción de la cabeza','La cabeza se fija en un soporte de tres puntos; una flexión excesiva del cuello puede causar tumefacción de la vía aérea superior por obstrucción venosa. [[K7 s. 1117]]'],
    [220,310,'Respaldo','Cuando el respaldo se eleva hasta formar un ángulo de 60° con la horizontal, el paciente queda en posición semisentada. [[K7 s. 1117]]'],
    [435,251,'Manos','Los brazos se mantienen junto al tronco y las manos se colocan en el regazo; se protegen los puntos de presión de los codos. [[K7 s. 1117]]'],
    [622,168,'Rodilla','Las extremidades inferiores se elevan y las rodillas se mantienen flexionadas; se apoyan los talones para protegerlos de la presión. [[K7 s. 1117]]']
  ],
  kateter: [
    [537,140,'Vena cava superior','Para la aspiración se coloca previamente un catéter multiperforado; la zona objetivo es el lugar donde la vena cava superior desemboca en la aurícula derecha. [[K7 s. 1107]]'],
    [508,219,'Orificios del catéter','Un catéter multiperforado situado en la unión ofrece la posición más adecuada para recuperar el aire que entra en la circulación venosa. [[K7 s. 1119]]'],
    [509,288,'Unión cavoauricular','Cuando se usa un catéter lleno de suero salino como derivación V, el aspecto bifásico de la onda P es más marcado en la unión. [[K7 s. 1119]]'],
    [614,466,'Aurícula derecha','Si el catéter se avanza más dentro del corazón, la onda P pierde su aspecto bifásico y pasa a ser unidireccional. [[K7 s. 1119]]']
  ],
  kateter_res: [
    [375,260,'Vena cava superior','El catéter central se hace avanzar a través de la vena cava superior; la zona objetivo es la unión donde el vaso desemboca en la aurícula derecha. [[K7 s. 1107]]'],
    [357,690,'Punta del catéter multiperforado','Cuando la punta multiperforada se coloca en la unión cavoauricular, ofrece la mejor posición para aspirar el aire venoso. [[K7 s. 1107]] [[K7 s. 1119]]'],
    [330,610,'Unión cavoauricular','Cuando un catéter lleno de suero salino se usa como derivación V del ECG, en la unión se observa la onda P bifásica más marcada. [[K7 s. 1119]]'],
    [290,860,'Aurícula derecha','Si el catéter se avanza demasiado en la aurícula derecha, la onda P pierde su forma bifásica y pasa a ser unidireccional. [[K7 s. 1119]]'],
    [525,1185,'Válvula tricúspide y ventrículo derecho','Si la punta llega demasiado lejos, el trazado de presión muestra la onda del ventrículo derecho o de la arteria pulmonar, pero no señala la unión. [[K7 s. 1119]]']
  ],
  doppler: [
    [514,348,'Esternón','De frente al paciente, determine la posición de la sonda con respecto al esternón. El punto habitual de auscultación está a la derecha del esternón. [[K7 s. 1120]]'],
    [421,507,'Sonda Doppler','Sobre la aurícula derecha, normalmente entre la tercera y la sexta costilla, un rugido intermitente que interrumpe el sonido regular del flujo hace pensar en una entrada de aire. [[K7 s. 1120]]']
  ]
};
const KL08A_DIP = {
  basinc:'El corte y la curva del FSC son esquemáticos; los umbrales son 15 y 30 mmHg. [[K7 s. 1108]]',
  tedavi:'La barra de volumen y el indicador de presión son esquemáticos; las dosis y los objetivos proceden del libro. [[K7 s. 1109–1110]]',
  kitle:'Corte sagital medio, esquemático. [[K7 s. 1111]]',
  induksiyon:'Los valores de presión son esquemáticos; PPC = PAM − PIC. [[K7 s. 1113–1114]]',
  uyanma:'La curva del agente volátil es esquemática; el umbral es 0,2 CAM. [[K7 s. 1115]]',
  hava:'Esquema de la circulación; el tamaño de las burbujas es esquemático. [[K7 s. 1118–1120]]',
  kateter:'Desplace la punta del catéter; las formas de la onda P son esquemáticas. [[K7 s. 1119]]',
  mudahale:'La secuencia de tratamiento de nueve pasos del libro se muestra con sus puntos de decisión. [[K7 s. 1120–1121]]',
  stereo:'El eje temporal es esquemático. [[K7 s. 1121–1122]]'
};
function kl08aSekil(ad, baslik) {
  return '<div class="viz"><div class="viz-head"><h3>'+baslik+'</h3></div><div data-viz="kl08a_'+ad+'">'+(KL08A_SEMALAR[ad] || KL08A_RESIMLER[ad]).map(row=>'<p><b>'+(KL08A_SEMALAR[ad] ? row[0] : row[2])+'.</b> '+row[3]+'</p>').join('')+'</div><p class="viz-cap" aria-live="polite"></p>'+(KL08A_DIP[ad] ? '<p class="viz-foot">'+KL08A_DIP[ad]+'</p>' : '')+'</div>';
}
SAYFALAR['dersler/klinik/08a'] = {
  grup:'dersler', eyebrow:'Anestesia clínica · Capítulo 8 · Lección 08a',
  baslik:'Hipertensión intracraneal, masas supratentoriales y cirugía de fosa posterior',
  lede:'¿Cómo amenaza una masa la perfusión cerebral? En una craneotomía en posición sentada, si desciende bruscamente el CO₂ al final de la espiración, ¿qué hallazgo busca y qué pide al cirujano?',
  html:`
<nav class="wrap ders-nav" aria-label="En esta lección">${KL08A_NAV.map(([id,ad])=>'<button type="button" data-scroll="kl08a-'+id+'">'+ad+'</button>').join('')}</nav>
<section class="wrap blk ders-sec" id="kl08a-basinc"><h2>¿Cuándo provoca isquemia el aumento de la presión?</h2>
<p class="intro">Una presión intracraneal (PIC) sostenida por encima de 15 mmHg se define como hipertensión intracraneal. [[K7 s. 1108]]</p>
${kl08aSekil('basinc','Siga el ciclo de la isquemia')}
<p>La presión puede elevarse por una masa de tejido o de líquido que crece dentro del cráneo, por una fractura con hundimiento que comprime un seno venoso, por una absorción insuficiente del líquido cefalorraquídeo (LCR) o por un aumento del volumen sanguíneo cerebral. [[K7 s. 1108]] Un trastorno sistémico también puede llevar al mismo resultado a través del edema cerebral. [[K7 s. 1108]]</p>
<p>Una sola lesión puede combinar varios mecanismos. [[K7 s. 1108]] Un tumor de fosa posterior ocupa espacio, genera edema a su alrededor y, si comprime el cuarto ventrículo y bloquea la salida del LCR, se produce además hidrocefalia obstructiva. [[K7 s. 1108]] <a href="#/dersler/fizyoloji/46">Repase la circulación del LCR →</a></p>
<p>Al principio puede no haber síntomas. [[K7 s. 1108]] Con el tiempo pueden aparecer cefalea, náuseas, vómitos, papiledema, déficit neurológico focal y alteración de la consciencia. [[K7 s. 1108]] Cuando la PIC supera los 30 mmHg, el flujo sanguíneo cerebral disminuye progresivamente, la isquemia produce edema y el edema alimenta el aumento de la presión. [[K7 s. 1108]] Si el círculo no se rompe, el daño neurológico progresivo o la herniación pueden causar la muerte. [[K7 s. 1108]]</p>
<p><b>Reconozca la onda en meseta.</b> Los aumentos súbitos de la PIC, de 1–15 minutos de duración, pueden acompañarse de un aumento periódico de la presión arterial y de bradicardia refleja (respuesta de Cushing). [[K7 s. 1108–1109]] Frente a la isquemia, la autorregulación reduce periódicamente la resistencia vascular cerebral y eleva la presión arterial. [[K7 s. 1109]] La isquemia grave y la acidosis acaban anulando la autorregulación (parálisis vasomotora). [[K7 s. 1109]]</p>
<h3>¿Dónde se acumula el agua en el encéfalo?</h3>
<ul><li><b>Vasogénico.</b> El mecanismo más frecuente es la alteración de la barrera hematoencefálica, por la que un líquido similar al plasma pasa al tejido cerebral. [[K7 s. 1109]] El aumento de la presión arterial incrementa este paso. [[K7 s. 1109]] Entre las causas están el traumatismo mecánico, la altitud elevada, las lesiones inflamatorias, los tumores, la hipertensión y el infarto. [[K7 s. 1109]]</li>
<li><b>Citotóxico.</b> En los daños metabólicos como la hipoxemia o la isquemia, la célula no puede expulsar sodio de forma activa y se va hinchando. [[K7 s. 1109]]</li>
<li><b>Intersticial.</b> En la hidrocefalia obstructiva, el LCR pasa al intersticio cerebral. [[K7 s. 1109]]</li>
<li><b>Osmótico.</b> Un descenso agudo de la osmolalidad sérica arrastra agua al interior de la célula; en la intoxicación hídrica el edema puede desarrollarse por esta vía. [[K7 s. 1109]]</li></ul></section>

<section class="wrap blk ders-sec" id="kl08a-tedavi"><h2>Reducir la presión tratando la causa</h2>
<p class="intro">En el edema y el aumento de la presión, la prioridad es corregir el trastorno metabólico y, si hay indicación, realizar la intervención quirúrgica. [[K7 s. 1109]]</p>
${kl08aSekil('tedavi','Elija la medida temporal según la situación clínica')}
<ul><li><b>Edema alrededor del tumor.</b> El edema vasogénico suele responder a la dexametasona sobre todo cuando es de origen tumoral, mientras que en el edema vasogénico traumático esta respuesta no suele observarse. [[K7 s. 1109]] En el paciente que recibe corticoides se mide la glucemia con frecuencia y, si es necesario, se controla con una infusión de insulina. [[K7 s. 1109]]</li>
<li><b>Peligro inminente de herniación.</b> Mientras se inician otras medidas, una hiperventilación moderada que reduzca la PaCO₂ a 30–33 mmHg disminuye de forma aguda el flujo sanguíneo cerebral, el volumen sanguíneo y la PIC. [[K7 s. 1109–1110]] Como la vasoconstricción puede agravar la isquemia, este abordaje se reserva para el periodo de peligro agudo. [[K7 s. 1109–1110]]</li>
<li><b>Diuresis osmótica.</b> El descenso de presión conseguido hasta el tratamiento definitivo es transitorio y se debe sobre todo a la extracción de agua de las células del tejido cerebral normal. [[K7 s. 1109]] Una dosis de manitol de 0,25–1 g/kg puede reducir con rapidez el volumen de líquido intracraneal y la presión. [[K7 s. 1110]] El efecto lo determina en gran medida la osmolalidad sérica, y el intervalo deseado suele ser de 300–315 mOsm/L. [[K7 s. 1110]]</li>
<li><b>Suero salino hipertónico.</b> A veces se emplea NaCl al 3% para reducir el edema y la PIC. [[K7 s. 1110]] Por el riesgo de desmielinización osmótica (mielinólisis central pontina) en la hiponatremia, se requiere cautela y se vigilan con frecuencia el sodio sérico y la osmolalidad. [[K7 s. 1110]]</li></ul>
<h3>Hallazgos que cambian la decisión sobre el manitol</h3>
<ul><li>Una vasodilatación leve puede producir hipotensión transitoria. [[K7 s. 1110]] El principal inconveniente es que el volumen intravascular aumenta primero; en el paciente con función cardiaca o renal límite puede aparecer edema pulmonar. [[K7 s. 1110]]</li>
<li>En el aneurisma, la malformación arteriovenosa (MAV) o la hemorragia intracraneal, suele evitarse el manitol hasta que se abra el cráneo. [[K7 s. 1110]] Al reducirse el tejido normal circundante, el hematoma puede expandirse. [[K7 s. 1110]]</li>
<li>En el paciente anciano, la diuresis osmótica rápida puede romper las frágiles venas puente que desembocan en el seno sagital y causar a veces un hematoma subdural. [[K7 s. 1110]] Tras los agentes osmóticos, el edema cerebral puede volver a aumentar. [[K7 s. 1110]]</li></ul>
<p>En el traumatismo craneoencefálico, la elevación de la cabeza, el drenaje de LCR por ventriculostomía y la supresión metabólica con barbitúricos son otras opciones. [[K7 s. 1110]] Se ha demostrado que, cuando la PIC se mantiene por encima de 25 mmHg tras un traumatismo, la craniectomía descompresiva reduce la mortalidad. [[K7 s. 1110]]</p>
<aside class="note plain"><b>Dos advertencias circulatorias en neurocirugía</b><p>En el traumatismo craneoencefálico, una presión arterial sistólica inferior a 80 mmHg se asocia a un mal resultado; la corrección de la hipotensión y el control de la hemorragia preceden a las pruebas de imagen y a la cirugía definitiva. [[K7 s. 1108]] En la cirugía de columna torácica o lumbar, la lesión de un gran vaso vecino puede causar una pérdida de sangre súbita y masiva. [[K7 s. 1108]]</p><a href="#/dersler/klinik/08b">Anestesia en el traumatismo craneoencefálico</a> · <a href="#/dersler/klinik/08c">Cirugía de columna</a></aside></section>

<section class="wrap blk ders-sec" id="kl08a-kitle"><h2>Evalúe la masa con la imagen, la exploración y los antecedentes farmacológicos</h2>
<p class="intro">Que dos masas del mismo tamaño den hallazgos distintos puede explicarse por la velocidad de crecimiento, la localización y la presión intracraneal. [[K7 s. 1107]]</p>
${kl08aSekil('kitle','¿Qué función se ve afectada según la localización?')}
<p>Una masa de crecimiento lento puede permanecer silente mucho tiempo aunque alcance un gran tamaño, mientras que una de crecimiento rápido puede dar síntomas cuando aún es pequeña. [[K7 s. 1111]] La cefalea, las convulsiones, el deterioro cognitivo general, la alteración de una función neurológica concreta o el déficit focal pueden ser la primera manifestación. [[K7 s. 1111]]</p>
<ul><li><b>Origen.</b> La masa puede ser congénita, neoplásica (benigna o maligna), infecciosa (absceso o quiste) o vascular (hematoma o MAV). [[K7 s. 1110]]</li>
<li><b>Tumor primario.</b> Son ejemplos de origen glial el astrocitoma, el oligodendroglioma y el glioblastoma, y de las células ependimarias, el ependimoma. [[K7 s. 1110]] De los tejidos de sostén pueden surgir el meningioma, el schwannoma y el papiloma del plexo coroideo. [[K7 s. 1110–1111]] En la infancia son ejemplos el meduloblastoma, el neuroblastoma y el astrocitoma. [[K7 s. 1111]]</li>
<li><b>Localización.</b> Una masa supratentorial puede manifestarse con convulsiones, hemiplejía o afasia. [[K7 s. 1111]] En la localización infratentorial, la ataxia, el nistagmo y la disartria sugieren disfunción cerebelosa, y la parálisis de pares craneales, la alteración de la consciencia y la respiración anormal sugieren compresión del tronco encefálico. [[K7 s. 1111]]</li></ul>
<h3>¿Qué información lleva al quirófano?</h3>
<ul><li><b>Momento de la imagen.</b> En la TC o la RM se buscan edema cerebral, desplazamiento de la línea media de más de 0,5 cm, desplazamiento o compresión de los ventrículos. [[K7 s. 1107]] La imagen suele haberse obtenido antes de iniciar la dexametasona; en el paciente en tratamiento, el efecto de masa puede haberse aliviado cuando llega al quirófano. [[K7 s. 1111]]</li>
<li><b>Exploración basal.</b> Registre el nivel de consciencia y el estado cognitivo, las pérdidas sensitivas existentes y los déficits motores. [[K7 s. 1111]]</li>
<li><b>Fármacos y laboratorio.</b> Pregunte por el uso de corticoides, diuréticos y anticonvulsivos. [[K7 s. 1111]] Evalúe la hiperglucemia por esteroides, los trastornos electrolíticos por diuréticos y la secreción inadecuada de hormona antidiurética. [[K7 s. 1111]] Sobre todo si el control de las convulsiones es insuficiente, puede medirse la concentración sanguínea del anticonvulsivo. [[K7 s. 1111]]</li>
<li><b>Premedicación.</b> Mantenga los corticoides y los anticonvulsivos hasta la cirugía. [[K7 s. 1112]] Sobre todo si se sospecha aumento de la PIC, evite la premedicación con sedantes u opioides, porque la hipercapnia por depresión respiratoria eleva la presión. [[K7 s. 1112]]</li></ul></section>
<section class="wrap blk ders-sec" id="kl08a-induksiyon"><h2>Proteger la perfusión en la inducción y la intubación</h2>
<p class="intro">En el paciente con la relación presión–volumen alterada, el objetivo es lograr la anestesia y la intubación traqueal sin elevar la PIC ni reducir el flujo sanguíneo cerebral. [[K7 s. 1113]]</p>
${kl08aSekil('induksiyon','¿Qué riesgo destaca cuando cambia la presión arterial?')}
<h3>¿Para qué se instala el monitor?</h3>
<ul><li><b>Línea arterial.</b> A los monitores estándar se añaden, en la mayoría de los pacientes, la monitorización invasiva de la presión arterial y una sonda vesical. [[K7 s. 1112]] La medición continua de la presión orienta la respuesta a los cambios rápidos durante la inducción, la colocación y la manipulación quirúrgica. [[K7 s. 1112]] Para evaluar la presión de perfusión cerebral, los autores ponen a cero el transductor a la altura del conducto auditivo externo, cercano al polígono de Willis, y registran el nivel elegido. [[K7 s. 1112]]</li>
<li><b>Ventilación.</b> Para un control preciso de la PaCO₂ se toma una gasometría arterial y se determina la diferencia entre la medición arterial y el CO₂ espiratorio final. [[K7 s. 1112]] Si se utiliza solo la capnografía, esta diferencia pasa inadvertida. [[K7 s. 1112]]</li>
<li><b>Volumen y temperatura.</b> En el paciente que necesita fármacos vasoactivos puede considerarse el acceso venoso central y la monitorización de la presión. [[K7 s. 1112]] En los procedimientos largos y con diuréticos, la sonda vesical orienta la fluidoterapia por la diuresis y permite además medir la temperatura central. [[K7 s. 1112]]</li>
<li><b>Nervio y músculo.</b> En la hemiparesia, la contracción muscular evocada en el lado parético puede ser inusualmente resistente al bloqueo, y la función neuromuscular se monitoriza en el lado sano. [[K7 s. 1112]] En la resección de grandes tumores hipofisarios, los potenciales evocados visuales pueden ayudar a prevenir la lesión del nervio óptico. [[K7 s. 1112]]</li>
<li><b>Presión intracraneal.</b> Un sensor ventricular, intraparenquimatoso o subdural colocado por el equipo de neurocirugía puede orientar el tratamiento perioperatorio. [[K7 s. 1112]] Los transductores de PIC y arterial se ponen a cero al mismo nivel, que suele ser el conducto auditivo externo. [[K7 s. 1112–1113]] La ventriculostomía reduce además la presión al drenar LCR. [[K7 s. 1113]]</li></ul>
<h3>De la inducción a la apertura de la duramadre</h3>
<p>La diuresis osmótica o la extracción de pequeños volúmenes de LCR por ventriculostomía pueden mejorar la relación presión–volumen intracraneal antes de la inducción. [[K7 s. 1113]] La hipertensión aumenta el volumen sanguíneo cerebral y el edema; si persiste, la PIC sube de forma notable, la presión de perfusión cae y surge el riesgo de herniación. [[K7 s. 1113]] Un descenso excesivo de la presión arterial también pone en peligro la perfusión. [[K7 s. 1113]]</p>
<ul><li>El propofol y el etomidato se usan con frecuencia para la inducción. Tras administrar el agente elegido, se inicia la ventilación controlada. [[K7 s. 1113]] El bloqueante neuromuscular facilita la ventilación y evita la lucha contra el tubo y la tos, que pueden elevar rápidamente la PIC. [[K7 s. 1113]]</li>
<li>Un opioide intravenoso junto con propofol reduce la respuesta simpática, sobre todo en el paciente joven. [[K7 s. 1113]] Para evitar la taquicardia por la intubación con anestesia superficial, K7 indica una dosis de esmolol de 0,5–1,0 mcg/kg. [[K7 s. 1113]]</li>
<li>La elección depende de la respuesta del paciente y de las enfermedades concomitantes. [[K7 s. 1113]] Sobre todo si se intenta la intubación sin una profundidad anestésica suficiente, la succinilcolina (suxametonio) puede, en teoría, aumentar la PIC. [[K7 s. 1113]] El libro prefiere la succinilcolina en la inducción de secuencia rápida o ante la preocupación por una vía aérea difícil, porque el daño de la hipoxemia y la hipercapnia es mayor. [[K7 s. 1113]]</li>
<li>En la hipertensión puede administrarse un β₁-bloqueante o profundizarse la anestesia con propofol adicional. [[K7 s. 1113]] También puede usarse un agente volátil a baja concentración; con una PIC alta puede preferirse el sevoflurano, que preserva mejor la autorregulación cerebral y produce una vasodilatación limitada. [[K7 s. 1113]]</li>
<li>Como el nicardipino, el nitroprusiato, la nitroglicerina y la hidralazina pueden afectar negativamente al volumen sanguíneo cerebral y a la PIC, estos vasodilatadores se evitan hasta que se abra la duramadre. [[K7 s. 1113–1114]] En la hipotensión se administra, por lo general, un vasopresor como la fenilefrina en dosis pequeñas y sucesivas. [[K7 s. 1114]]</li></ul>
<aside class="note plain"><b>Nota del Atlas.</b><p>El libro escribe la dosis de esmolol como 0,5–1,0 mcg/kg; esta unidad es una errata, y el bolo intravenoso empleado para la respuesta a la intubación es de 0,5–1,0 mg/kg.</p></aside></section>

<section class="wrap blk ders-sec" id="kl08a-idame"><h2>Mantenimiento con la cabeza fija y despertar seguro</h2>
<p class="intro">Una vez colocados los campos quirúrgicos, el acceso a la vía aérea se dificulta, y al final de la operación hay que pasar a la evaluación neurológica sin mover la cabeza fijada. [[K7 s. 1114–1115]]</p>
${kl08aSekil('uyanma','Del cierre a la exploración neurológica')}
<p>La craneotomía frontal, temporal y parietooccipital se realiza en decúbito supino. [[K7 s. 1114]] Elevar la cabeza 15–30° facilita el drenaje venoso y del LCR, y para la visión quirúrgica puede girarse hacia un lado. [[K7 s. 1114]] Antes y después de la colocación, confirme la posición del tubo por auscultación y compruebe todas las conexiones del circuito respiratorio. [[K7 s. 1114]] La mesa suele girarse 90° o 180° respecto al anestesiólogo, y una desconexión bajo los campos puede pasar inadvertida. [[K7 s. 1114]]</p>
<ul><li><b>Profundidad anestésica.</b> Pueden usarse anestesia inhalatoria, anestesia total intravenosa (TIVA) o un opioide con un hipnótico intravenoso (a menudo propofol) y un agente inhalatorio a dosis baja. [[K7 s. 1114]] El estímulo es intermitente, pero las necesidades anestésicas aumentan durante la laringoscopia y la intubación, la colocación de los clavos de Mayfield, la incisión de la piel, la apertura de la duramadre, la manipulación del periostio y el cierre. [[K7 s. 1114]] Si la monitorización neurofisiológica no lo impide, se recomienda el bloqueo neuromuscular para evitar el movimiento, la resistencia al tubo y los esfuerzos. [[K7 s. 1114]]</li>
<li><b>Exploración precoz.</b> La TIVA con remifentanilo y propofol facilita un despertar rápido y la evaluación neurológica inmediata. [[K7 s. 1114]] La dexmedetomidina, un agonista α₂, puede utilizarse con un fin similar en la craneotomía con paciente despierto y bajo anestesia general. [[K7 s. 1114]]</li>
<li><b>Ventilación.</b> Durante el mantenimiento se conserva la normocapnia; una PaCO₂ más baja aporta poco beneficio y puede asociarse a isquemia cerebral y a mayor dificultad para que la hemoglobina ceda oxígeno. [[K7 s. 1114]] Una frecuencia respiratoria baja con un volumen corriente grande eleva la presión media de la vía aérea, puede afectar negativamente a la PIC a través de la presión venosa central y puede lesionar el pulmón. [[K7 s. 1114]] Para proteger el pulmón, el libro recomienda un volumen corriente ≤6 mL/kg. [[K7 s. 1114]] En la hipoxemia pueden ser necesarias la PEEP y una presión media de la vía aérea mayor; el efecto de la PEEP sobre la PIC es variable. [[K7 s. 1114]]</li>
<li><b>Líquidos y circulación.</b> Para la reposición intravenosa se usa cristaloide isotónico sin glucosa. [[K7 s. 1115]] La hiperglucemia es frecuente y, como se considera que puede agravar el daño cerebral isquémico, se corrige antes de la cirugía. [[K7 s. 1115]] Bajo los campos o en el suelo puede ocultarse una pérdida de sangre importante. [[K7 s. 1115]] Corrija con rapidez tanto la presión arterial baja como la alta y mantenga la euvolemia, aunque resulte más difícil con diuresis osmótica. [[K7 s. 1115]]</li></ul>
<h3>Decisión de extubar y despertar retrasado</h3>
<p>Tras una craneotomía electiva, la mayoría de los pacientes pueden extubarse al final de la operación; al que permanece intubado se le administra sedación para evitar la agitación. [[K7 s. 1115]] Al cerrar la piel puede iniciarse la respiración espontánea, pero la lucha contra el tubo puede desencadenar una hemorragia intracraneal o agravar el edema. [[K7 s. 1115]] Sobre todo con la cabeza fijada con los clavos de Mayfield, el movimiento puede causar una lesión del cuello o del cráneo. [[K7 s. 1115]]</p>
<p>Cuando se ha colocado el apósito, la mesa ha vuelto a su posición inicial y se dispone de acceso completo al paciente, suspenda los anestésicos y revierta el bloqueo neuromuscular. [[K7 s. 1115]] Se espera un despertar rápido, que permite una exploración precoz. [[K7 s. 1115]] Si el despertar se retrasa, se consideran el exceso de opioides o sedantes, una concentración del agente volátil al final de la espiración que se mantenga por encima de 0,2 veces la concentración alveolar mínima (CAM), los trastornos metabólicos y la lesión neurológica perioperatoria. [[K7 s. 1115]]</p>
<p>Si no se obtiene la respuesta esperada, el paciente puede ir directamente del quirófano a las pruebas de imagen, y puede ser necesaria una reexploración urgente. [[K7 s. 1115]] La mayoría de los pacientes ingresan en cuidados intensivos para una vigilancia estrecha. [[K7 s. 1115]]</p></section>

<section class="wrap blk ders-sec" id="kl08a-arka"><h2>Posición, tronco encefálico y pérdida de LCR en la fosa posterior</h2>
<p class="intro">En la cirugía de fosa posterior, a la hidrocefalia obstructiva, la lesión del tronco encefálico y el neumoencéfalo se suman, en la posición sentada, la hipotensión postural y un mayor riesgo de embolia gaseosa venosa. [[K7 s. 1116]]</p>
${kl08aSekil('oturus','Localice los puntos de apoyo en el paciente semisentado')}
<p>La mayoría de las exploraciones de fosa posterior pueden hacerse en posición lateral modificada o en decúbito prono, y algunos cirujanos prefieren la posición sentada. [[K7 s. 1116–1117]] En la posición sentada estándar, la espalda se eleva 60° respecto a la horizontal, con las rodillas flexionadas y las piernas elevadas. [[K7 s. 1117]] Con el cuello flexionado, la cabeza se fija con un soporte de tres puntos, y los brazos quedan a los lados con las manos en el regazo. [[K7 s. 1117]]</p>
<ul><li><b>Presión y cuello.</b> Apoye los puntos de presión, como el codo, la tuberosidad isquiática, el talón y la frente. [[K7 s. 1117]] Una flexión excesiva del cuello puede obstruir el flujo venoso y causar edema de la vía aérea superior y, rara vez, tetraplejía por compresión de la médula cervical. [[K7 s. 1117]] Una estenosis previa del canal cervical probablemente aumenta la predisposición a la lesión medular. [[K7 s. 1117]]</li>
<li><b>Hidrocefalia.</b> Incluso una masa pequeña a nivel del cuarto ventrículo o del acueducto de Silvio puede bloquear el flujo de LCR y elevar notablemente la PIC. [[K7 s. 1116]] En tal caso, antes de la inducción de la anestesia general se reduce la presión con frecuencia mediante una ventriculostomía con anestesia local. [[K7 s. 1116]]</li>
<li><b>Tronco encefálico.</b> El traumatismo directo, la retracción o la interrupción del riego por otra causa pueden dañar los centros circulatorio y respiratorio, los pares craneales o sus núcleos. [[K7 s. 1116]] Se señala que la lesión del centro respiratorio casi siempre se acompaña de un cambio circulatorio; comunique al cirujano cualquier cambio súbito de la presión, de la frecuencia cardiaca o del ritmo. [[K7 s. 1116]] En el suelo del cuarto ventrículo puede producirse, rara vez, una lesión aislada del centro respiratorio sin signos circulatorios previos. [[K7 s. 1116]]</li>
<li><b>Monitorización nerviosa.</b> En la resección de un neurinoma del acústico, los potenciales evocados auditivos del tronco encefálico pueden ayudar a preservar el octavo par. [[K7 s. 1116]] En la electromiografía utilizada para proteger el nervio facial, el bloqueo neuromuscular debe ser parcial. [[K7 s. 1116]] Una respiración anormal al final de la operación, o la incapacidad de mantener la vía aérea permeable tras la extubación, puede ser un signo de lesión del tronco encefálico. [[K7 s. 1116]]</li>
<li><b>Neumoencéfalo.</b> En la posición sentada, a medida que se pierde LCR entra aire en el espacio subaracnoideo; con un drenaje notable de LCR en la atrofia cerebral, el aire puede sustituir al líquido en la superficie del encéfalo y en los ventrículos laterales. [[K7 s. 1117]] Tras cerrar la duramadre, la expansión de este aire puede comprimir el encéfalo. [[K7 s. 1118]] Pueden observarse despertar retrasado y disfunción neurológica persistente; por estos riesgos, el óxido nitroso (N₂O) se usa rara vez en la craneotomía en posición sentada. [[K7 s. 1118]]</li></ul></section>
<section class="wrap blk ders-sec" id="kl08a-hava"><h2>¿Cuándo altera el aire venoso la circulación?</h2>
<p class="intro">Si la presión dentro de una vena abierta es inferior a la atmosférica, puede entrar aire; cuando la herida quirúrgica está por encima del corazón, esta condición puede producirse en cualquier procedimiento o posición. [[K7 s. 1107]]</p>
${kl08aSekil('hava','Elija el camino que sigue el aire en la circulación')}
<p>En la craneotomía en posición sentada, la frecuencia de embolia gaseosa venosa, del 20–40%, es mayor que en las demás posiciones de craneotomía. [[K7 s. 1118]] Entrar en los grandes senos venosos cerebrales aumenta el riesgo. [[K7 s. 1118]] El resultado lo determinan el volumen de aire que entra, su velocidad de entrada y la presencia de un cortocircuito (shunt) intracardiaco de derecha a izquierda. [[K7 s. 1118]]</p>
<ul><li><b>Si el aclaramiento pulmonar es suficiente.</b> Las burbujas en pequeña cantidad suelen quedar atrapadas en la circulación pulmonar y se absorben con el tiempo; la mayoría de los pacientes toleran pequeñas cantidades. [[K7 s. 1118]]</li>
<li><b>Si la entrada supera el aclaramiento.</b> La presión de la arteria pulmonar aumenta progresivamente, la poscarga del ventrículo derecho se eleva y el gasto cardiaco cae. [[K7 s. 1118]] Si hay enfermedad cardiaca o pulmonar, un deterioro hemodinámico notable puede aparecer con cantidades de aire menores. [[K7 s. 1118]] Una gran cantidad de aire intracardiaco puede alterar la función de las válvulas tricúspide y pulmonar y obstruir la salida del ventrículo derecho, y causar una parada circulatoria súbita. [[K7 s. 1119]]</li>
<li><b>Si pasa al lado arterial.</b> El foramen oval permeable (FOP, prevalencia del 10–25%) puede causar una embolia paradójica a través del cortocircuito de derecha a izquierda. [[K7 s. 1118]] Normalmente la presión de la aurícula izquierda es mayor, y la inversión sostenida de la diferencia facilita el paso del aire a la circulación arterial. [[K7 s. 1119]] El resultado puede ser un ictus o una oclusión coronaria, que a veces solo se advierte después de la cirugía. [[K7 s. 1119]]</li>
<li><b>Si se usa N₂O.</b> Como el N₂O difunde hacia la burbuja y aumenta su volumen, incluso una pequeña cantidad de aire puede cobrar importancia. [[K7 s. 1118]] En animales de experimentación, el volumen letal de aire venoso durante la anestesia con N₂O se redujo a entre un tercio y la mitad del de los controles que no recibían N₂O. [[K7 s. 1118]]</li></ul></section>

<section class="wrap blk ders-sec" id="kl08a-kateter"><h2>Detectar el aire pronto y confirmar la posición del catéter</h2>
<p class="intro">Detectar una pequeña entrada de aire da al cirujano la oportunidad de cerrar el punto de entrada antes de que entre más. [[K7 s. 1119]]</p>
${kl08aSekil('kateter','Lleve la punta del catéter a la unión')}
${kl08aSekil('kateter_res','Catéter multiperforado en la unión cavoauricular')}
<p>Que el catéter multiperforado colocado previamente esté en la unión de la vena cava superior con la aurícula derecha permite la mejor aspiración de aire. [[K7 s. 1107]] Las pruebas de que la aspiración mejore el resultado clínico son limitadas, y quienes consideran obligatorio el catéter auricular derecho en la craneotomía en posición sentada son una minoría. [[K7 s. 1119]]</p>
<p>La posición puede confirmarse con radiografía, electrocardiografía (ECG) intravascular o ecocardiografía transesofágica (ETE); los autores señalan que el método más fácil es la ETE. [[K7 s. 1119]] Cuando un catéter lleno de suero salino se usa como derivación V del ECG, la onda P bifásica más marcada indica la unión cavoauricular. [[K7 s. 1119]] Si el catéter avanza dentro del corazón, la onda P pasa a ser unidireccional. [[K7 s. 1119]] Un transductor de presión muy adelantado puede mostrar la onda del ventrículo derecho o de la arteria pulmonar, pero el trazado de presión no permite localizar la unión. [[K7 s. 1119]]</p>
<h3>¿Qué muestra cada monitor y cuándo?</h3>
${kl08aSekil('doppler','¿Dónde se coloca la sonda Doppler precordial?')}
<ul><li><b>ETE y Doppler precordial.</b> Se eligen los monitores más sensibles disponibles; estos dos métodos pueden detectar burbujas de aire tan pequeñas como 0,25 mL. [[K7 s. 1119–1120]] La ETE permite además evaluar el volumen de las burbujas, su paso por el FOP y su efecto sobre la función cardiaca. [[K7 s. 1120]]</li>
<li><b>Sonda Doppler.</b> La sonda se coloca sobre la aurícula derecha, normalmente a la derecha del esternón, entre la tercera y la sexta costilla. [[K7 s. 1120]] Un rugido intenso e intermitente que interrumpe el sonido regular del flujo indica entrada de aire. [[K7 s. 1120]]</li>
<li><b>Gases espirados.</b> Aunque son menos sensibles, pueden avisar antes de que aparezcan hallazgos clínicos evidentes. [[K7 s. 1120]] Con las zonas de perfusión reducida pero ventilación mantenida, el espacio muerto aumenta y la presión de CO₂ al final de la espiración (EtCO₂) cae bruscamente en proporción a este aumento. [[K7 s. 1118–1120]] Una caída del gasto cardiaco por una causa distinta de la embolia también puede reducir la EtCO₂. [[K7 s. 1120]] En el gas espirado puede reaparecer o aumentar el nitrógeno. [[K7 s. 1120]]</li>
<li><b>Gasometría y circulación.</b> A pesar del aumento del espacio muerto, la PaCO₂ puede subir solo ligeramente. [[K7 s. 1118–1119]] La EtCO₂ o la saturación arterial de oxígeno pueden descender antes de los cambios hemodinámicos, y a veces la hipotensión súbita aparece antes de que se advierta la hipoxemia. [[K7 s. 1118–1119]] Sin ecocardiografía, los hallazgos diagnósticos evidentes pueden aparecer solo después de que haya entrado mucho aire. [[K7 s. 1118]] Los cambios de presión y el soplo en rueda de molino son hallazgos tardíos. [[K7 s. 1120]]</li></ul></section>

<section class="wrap blk ders-sec" id="kl08a-mudahale"><h2>Actuación simultánea con el cirujano ante la embolia gaseosa venosa</h2>
<p class="intro">Lo primero es avisar de inmediato al cirujano para detener la entrada de aire en el vaso abierto y ventilar al paciente con oxígeno al 100%. [[K7 s. 1120]]</p>
${kl08aSekil('mudahale','Secuencia de actuación desde el sitio de entrada hasta la parada refractaria')}
<ol><li><b>Cierre el campo.</b> Hasta que se encuentre y se cierre el sitio de entrada, el cirujano inunda el campo con suero salino o lo tapona con gasa húmeda y aplica cera ósea en los bordes del cráneo. [[K7 s. 1120]]</li>
<li><b>Cambie el gas.</b> Si se usa N₂O, suspéndalo y pase a ventilar con oxígeno al 100%. [[K7 s. 1120]]</li>
<li><b>Intente recuperar el aire.</b> Si hay un catéter venoso central, aspire a través de él. [[K7 s. 1120]]</li>
<li><b>Aumente el llenado.</b> Administre líquido intravenoso para elevar la presión venosa central. [[K7 s. 1120]]</li>
<li><b>Apoye la presión arterial.</b> Si hay hipotensión, administre un vasopresor. [[K7 s. 1120]]</li>
<li><b>Localice el punto de entrada.</b> La compresión yugular bilateral puede frenar la entrada de aire al elevar la presión venosa intracraneal, y el sangrado retrógrado puede ayudar al cirujano a encontrar la abertura. [[K7 s. 1120]]</li>
<li><b>Considere el cortocircuito al decidir sobre la PEEP.</b> Algunos clínicos recomiendan la PEEP para aumentar la presión venosa cerebral, pero la inversión del gradiente de presión transauricular puede facilitar la embolia paradójica a través de un foramen oval permeable. [[K7 s. 1120]]</li>
<li><b>Si las medidas son insuficientes.</b> Se coloca al paciente con la cabeza hacia abajo y se cierra la herida rápidamente. [[K7 s. 1121]]</li>
<li><b>Si la parada circulatoria continúa.</b> Se pone al paciente en decúbito supino y se aplican los algoritmos de soporte vital cardiaco avanzado. [[K7 s. 1121]]</li></ol></section>

<section class="wrap blk ders-sec" id="kl08a-stereo"><h2>Estereotaxia y pruebas funcionales con el paciente despierto</h2>
<p class="intro">En el procedimiento estereotáctico, el plan anestésico debe permitir tanto la exploración del paciente despierto como el control urgente de la vía aérea con el marco estereotáctico fijado a la cabeza colocado. [[K7 s. 1121]]</p>
${kl08aSekil('stereo','¿En qué etapa se necesita la participación del paciente?')}
<p>La estereotaxia puede usarse en el tratamiento de los trastornos del movimiento involuntario, del dolor refractario y de la epilepsia, o en el diagnóstico y tratamiento de tumores cerebrales profundos. [[K7 s. 1121]] Para poder evaluar al paciente, los procedimientos suelen realizarse con anestesia local; para la sedación y la amnesia puede usarse una infusión de propofol o dexmedetomidina. [[K7 s. 1121]] Si la PIC ya está elevada, se evita la sedación. [[K7 s. 1121]]</p>
<p>Si se necesita una craneotomía urgente, hay que poder instaurar rápidamente la ventilación controlada y la anestesia general, pero la plataforma fijada a la cabeza y el marco de localización dificultan el acceso. [[K7 s. 1121]] En una urgencia puede ser viable ventilar con mascarilla facial o laríngea o realizar una intubación orotraqueal. [[K7 s. 1121]] Si la cabeza está fijada al marco y se requiere intubación, lo más seguro puede ser intubar al paciente despierto mediante fibrobroncoscopio o videolaringoscopio antes de colocarlo en la posición quirúrgica e iniciar la intervención. [[K7 s. 1121]]</p>
<ul><li><b>Mapeo cortical.</b> En las lesiones próximas a áreas críticas como el centro del habla, la cirugía funcional se aplica cada vez con más frecuencia. [[K7 s. 1121]] En la técnica dormido–despierto–dormido, el paciente duerme durante la apertura y el cierre, que son dolorosos, y participa despierto en el mapeo para localizar los centros del habla, como el área de Broca. [[K7 s. 1121]] La técnica puede aplicarse con o sin dispositivo de vía aérea; en las fases de sueño se recurre con frecuencia a la mascarilla laríngea. [[K7 s. 1121]] La infiltración de anestésico local en el cuero cabelludo facilita la craneotomía con paciente despierto. [[K7 s. 1121]]</li>
<li><b>Estimulación cerebral profunda.</b> Para controlar los trastornos del movimiento y otras enfermedades, el electrodo se avanza a través de un orificio en el cráneo según coordenadas determinadas radiológicamente. [[K7 s. 1121]] Mientras se localiza la posición correcta en la estructura diana mediante el registro con microelectrodos (MER), también se observa el efecto de la estimulación en el paciente. [[K7 s. 1121–1122]] Los sedantes pueden alterar los potenciales y dificultar la búsqueda de la profundidad correcta. [[K7 s. 1122]] Aunque puede usarse dexmedetomidina, en el MER y en la prueba de estimulación se suspenden las infusiones, de modo que el paciente pueda participar en la confirmación de la posición del electrodo. [[K7 s. 1122]]</li></ul>
<h3>Elección del fármaco en la sedación consciente</h3>
<div class="kl08a-ilaclar">
<article><h4>Benzodiazepinas</h4><p>Producen ansiólisis a través de los receptores GABA. [[K7 s. 1122]] Una dosis alta puede abolir el MER, el umbral de estimulación puede cambiar y puede aparecer discinesia. [[K7 s. 1122]]</p></article>
<article><h4>Propofol</h4><p>Es un agente de acción corta, de uso muy extendido, que actúa a través del GABA, y su perfil de despertar es predecible. [[K7 s. 1122]] Puede suprimir el temblor, atenuar el MER y causar discinesia y estornudos. [[K7 s. 1122]] En el paciente con enfermedad de Parkinson, la dosis necesaria puede ser impredecible. [[K7 s. 1122]]</p></article>
<article><h4>Fentanilo y remifentanilo</h4><p>El fentanilo puede influir poco en el MER, pero puede producir rigidez. [[K7 s. 1122]] El efecto del remifentanilo es corto y puede suprimir el temblor. [[K7 s. 1122]]</p></article>
<article><h4>Dexmedetomidina</h4><p>Con su acción α₂, ajena al GABA, produce ansiólisis y analgesia, y el paciente se despierta con facilidad. [[K7 s. 1122]] Afecta menos al MER, no enmascara los signos de parkinsonismo y puede preservar la respiración y la estabilidad hemodinámica. [[K7 s. 1122]] Una dosis alta puede abolir el MER, y pueden observarse hipotensión y bradicardia. [[K7 s. 1122]]</p></article>
</div></section>

<section class="wrap blk ders-sec" id="kl08a-p1"><h2>Part I · Verdadero–falso múltiple</h2><p>Responda cada afirmación por separado.</p>
<div class="viz"><div data-viz="mtf" data-q="kl08a-1"></div></div>
<div class="viz"><div data-viz="mtf" data-q="kl08a-2"></div></div>
<div class="viz"><div data-viz="mtf" data-q="kl08a-3"></div></div></section>
<section class="wrap blk ders-sec" id="kl08a-p2"><h2>Part II · SOE 3 · Anestesia clínica</h2>
<div class="card soe-soru"><b>Planteamiento del caso</b><p>Se realiza una craneotomía en posición sentada por una masa de fosa posterior. Un rugido intermitente interrumpe el sonido regular del flujo del Doppler y la EtCO₂ desciende. [[K7 s. 1118–1120]] ¿Qué diagnóstico considera, qué le dice al cirujano y cómo apoya la circulación?</p></div>
<h3>Esquema de respuesta</h3><ol class="iskelet">
<li>Piense en una entrada de aire en una vena abierta por encima del corazón y relacione el hallazgo Doppler con el descenso de la EtCO₂ debido al aumento del espacio muerto pulmonar. [[K7 s. 1118–1120]]</li>
<li>Avise de inmediato al cirujano y pídale que cubra el campo con suero salino o una gasa húmeda y que aplique cera en los bordes óseos. [[K7 s. 1120]]</li>
<li>Suspenda el N₂O, ventile con oxígeno al 100% e intente aspirar el aire por el catéter central existente. [[K7 s. 1120]]</li>
<li>Apoye el llenado venoso con líquidos y, en la hipotensión, administre un vasopresor. [[K7 s. 1120]] Explique el papel de la compresión yugular en la localización del sitio de entrada y el riesgo de que el aire pase de forma paradójica a través del FOP al aplicar PEEP. [[K7 s. 1120]]</li>
<li>Si no hay respuesta, describa la posición con la cabeza hacia abajo y el cierre rápido de la herida y, si la parada continúa, el soporte vital avanzado en decúbito supino. [[K7 s. 1121]]</li></ol>
<div class="note"><b>Dibuje/Explique.</b> Dibuje el camino del aire desde la vena abierta hasta el corazón derecho y el pulmón. [[K7 s. 1118–1119]] Añada al esquema la punta del catéter cavoauricular y el paso a la circulación arterial a través del FOP. [[K7 s. 1119–1120]]</div>
<div class="note plain"><b>Posibles preguntas adicionales</b><ul><li>¿En qué se diferencia la información que aporta la sonda Doppler colocada sobre la aurícula derecha de la que aporta la ETE? [[K7 s. 1119–1120]]</li><li>Si se trabaja en el suelo del cuarto ventrículo y la circulación no cambia, ¿qué lesión puede pasar inadvertida? [[K7 s. 1116]]</li><li>Si el paciente no despierta en el tiempo esperado, además de los efectos anestésicos, ¿qué causas intracraneales investigaría? [[K7 s. 1115–1118]]</li></ul></div></section>
<section class="wrap blk ders-sec" id="kl08a-ozet"><h2>Resumen</h2><ul class="ozet">
<li>En la evaluación de una masa, interprete la velocidad de crecimiento y la localización junto con el edema, el desplazamiento de la línea media y la compresión ventricular de la imagen. [[K7 s. 1111]]</li>
<li>Ante el peligro de herniación, una hiperventilación breve puede ganar tiempo; durante el mantenimiento de la anestesia en la craneotomía se prefiere la normocapnia. [[K7 s. 1109–1110]] [[K7 s. 1114]]</li>
<li>La medición de la presión arterial y de la PIC a la altura de la cabeza orienta la evaluación de la perfusión. [[K7 s. 1112–1113]]</li>
<li>En la fosa posterior, un cambio circulatorio súbito sugiere lesión del tronco encefálico, y un rugido Doppler con descenso de la EtCO₂ sugiere embolia gaseosa. [[K7 s. 1116]] [[K7 s. 1120]]</li>
<li>Mientras se detiene la entrada de aire en su origen, apoye la oxigenación y la circulación. [[K7 s. 1120–1121]]</li>
<li>En la estimulación cerebral profunda, para evaluar la posición del electrodo con la participación del paciente y el MER, suspenda la infusión del sedante. [[K7 s. 1122]]</li></ul>
<div data-viz="tamam" data-modul="klinik" data-bolum="08a"></div>
<nav class="ders-gec" aria-label="Entre lecciones"><a href="#/dersler/klinik/07b">← Isquemia cerebral, estrategias de protección cerebral y monitorización electrofisiológica</a><a href="#/dersler/klinik/08b">Siguiente: Traumatismo craneoencefálico, aneurisma intracraneal, MAV e ictus isquémico agudo →</a></nav></section>`
};
