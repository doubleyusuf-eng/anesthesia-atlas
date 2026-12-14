VERI.sorular = VERI.sorular || {};
VERI.sorular['kl12a-1'] = {
  no: 1, kok: 'Evalúe las afirmaciones sobre la cistoscopia y la posición de litotomía.', kagit: 'Paper B · Anestesia clínica', kaynak: '[[K7 s. 1297–1300]]',
  onermeler: [
    {t:'El retorno venoso aumenta cuando las piernas se bajan rápidamente.', d:false, n:'El retorno venoso y el gasto cardiaco disminuyen rápidamente. [[K7 s. 1299]]'},
    {t:'El soporte en la cara lateral de la rodilla puede causar pérdida de la dorsiflexión del pie.', d:true, n:'La presión en la cara lateral puede lesionar el nervio peroneo común. [[K7 s. 1298]]'},
    {t:'Un bloqueo sensitivo T10 es suficiente para la cistoscopia.', d:true, n:'Un bloqueo espinal o epidural que alcanza este nivel proporciona buenas condiciones para el procedimiento. [[K7 s. 1300]]'},
    {t:'La posición de litotomía aumenta la capacidad residual funcional.', d:false, n:'Esta capacidad disminuye y aumenta la predisposición a la atelectasia. [[K7 s. 1299]]'},
    {t:'Con la compresión del nervio safeno se espera adormecimiento en la cara lateral de la pantorrilla.', d:false, n:'El adormecimiento se localiza en la cara medial de la pantorrilla. [[K7 s. 1298]]'}
  ]
};
VERI.sorular['kl12a-2'] = {
  no: 2, kok: 'Evalúe las afirmaciones sobre la resección transuretral de la próstata.', kagit:'Paper B · Anestesia clínica', kaynak:'[[K7 s. 1302–1306]]',
  onermeler: [
    {t:'Elevar la bolsa de irrigación aumenta la velocidad de absorción del líquido.',d:true,n:'Cuanto mayor es la altura, mayores son la presión de irrigación y la velocidad de absorción. [[K7 s. 1303]]'},
    {t:'El uso de suero salino isotónico en la resección bipolar evita la sobrecarga de volumen.',d:false,n:'Aunque se use suero salino, el volumen absorbido puede sobrecargar la circulación. [[K7 s. 1304]]'},
    {t:'El uso de glicina se ha asociado con ceguera transitoria.',d:true,n:'La glicina se ha señalado como posible causa en casos raros de ceguera transitoria. [[K7 s. 1303]]'},
    {t:'En la perforación vesical puede aumentar la presión arterial.',d:true,n:'Una hipertensión o hipotensión súbita, sobre todo si se acompaña de bradicardia vagal, sugiere perforación. [[K7 s. 1304–1305]]'},
    {t:'Un descenso transitorio del hematocrito tras la operación puede reflejar hemodilución.',d:true,n:'El líquido de irrigación absorbido puede reducir el hematocrito por hemodilución. [[K7 s. 1306]]'}
  ]
};
VERI.sorular['kl12a-3'] = {
  no:3, kok:'Evalúe las afirmaciones sobre la litotricia extracorpórea por ondas de choque (LEOC) y la cirugía renal.',kagit:'Paper B · Anestesia clínica',kaynak:'[[K7 s. 1306–1311]]',
  onermeler:[
    {t:'El embarazo es una contraindicación relativa de la LEOC.',d:false,n:'El embarazo es una de las contraindicaciones. [[K7 s. 1306]]'},
    {t:'La sincronización con la onda R previene por completo la arritmia supraventricular.',d:false,n:'Puede aparecer arritmia supraventricular a pesar de la sincronización. [[K7 s. 1309–1310]]'},
    {t:'El aire en el espacio epidural puede dispersar la energía de la onda de choque.',d:true,n:'Para la técnica de pérdida de resistencia se elige suero salino. [[K7 s. 1309]]'},
    {t:'Al entrar por primera vez en el baño de agua puede aparecer hipotensión transitoria.',d:true,n:'En agua templada la primera respuesta es la vasodilatación. [[K7 s. 1308]]'},
    {t:'Elevar el soporte renal puede disminuir el gasto cardiaco por compresión de la vena cava.',d:true,n:'La compresión de la vena cava inferior reduce claramente el gasto en algunos pacientes. [[K7 s. 1311]]'}
  ]
};

const KL12A_NAV = [
  ['sistoskopi','Cistoscopia'],['litotomi','Litotomía'],['turp','RTUP'],['sendrom','Síndrome de RTUP'],
  ['komplikasyon','Complicaciones'],['tas','Tratamiento de los cálculos'],['eswl','Anestesia para LEOC'],['bobrek','Cirugía renal'],
  ['p1','Part I'],['p2','Part II'],['ozet','Resumen']
];
// Aynı kaynaklı açıklama etkileşimli dalda ve açılabilir metin karşılığında okunur.
const KL12A_DALLAR = {
  secim: [
    ['Cistoscopia breve','Cistoscopia ambulatoria','15–20 min','Con frecuencia anestesia general',
      'La duración del procedimiento y el alta el mismo día influyen en la elección de la anestesia. [[K7 s. 1300]] La mascarilla laríngea se utiliza con frecuencia para el manejo de la vía aérea en la cistoscopia de corta duración. [[K7 s. 1300]]'],
    ['Procedimiento operatorio','Biopsia o intervención con stent','Cistoscopia intervencionista','Regional o general',
      'Usar el cistoscopio para colocar un catéter en el uréter, moverlo, tomar una biopsia o aplicar electrocauterio modifica la necesidad de anestesia. [[K7 s. 1297]] En niños suele ser necesaria anestesia general. [[K7 s. 1297]]'],
    ['Bloqueo neuroaxial','Espinal o epidural','Nivel sensitivo T10','Suficiente para la cistoscopia',
      'La cistoscopia puede hacerse con cualquiera de las dos técnicas. [[K7 s. 1300]] Cuando se desea un bloqueo sensitivo intenso de inicio rápido, la mayoría de los anestesistas eligen la técnica espinal. [[K7 s. 1300]]']
  ],
  donus: [
    ['Elevar','Elevar ambas piernas a la vez','La sangre vuelve a la circulación central','Pueden aumentar el GC y la PA',
      'Al elevar ambas piernas, la sangre de la periferia se incorpora con rapidez a la circulación central. [[K7 s. 1299]] El aumento del esquema no significa que se espere un cambio de la misma magnitud en todos los pacientes; el gasto cardiaco y la presión arterial media pueden aumentar. [[K7 s. 1299]]'],
    ['Cabeza abajo','Añadir inclinación con la cabeza abajo a la litotomía','Trendelenburg de 30–45°','El volumen pulmonar disminuye aún más',
      'Con independencia del efecto circulatorio de elevar las piernas, la litotomía reduce la capacidad residual funcional. [[K7 s. 1299]] Una inclinación pronunciada con la cabeza hacia abajo acentúa este efecto y aumenta la predisposición a la atelectasia y a la hipoxia. [[K7 s. 1299]]'],
    ['Bajar rápido','Bajada rápida de las piernas','El retorno venoso y el gasto disminuyen','Medir la PA de inmediato',
      'A la caída brusca del retorno venoso al bajar las piernas puede sumarse la vasodilatación causada por la anestesia. [[K7 s. 1299–1300]] Por eso el mejor momento para comprobar la presión es justo después de bajar las piernas. [[K7 s. 1300]]']
  ],
  rezeksiyon: [
    ['Monopolar','Asa eléctrica monopolar','Irrigación sin electrolitos','Puede absorberse líquido hipotónico',
      'La corriente de corte se aplica al asa del resectoscopio y el cirujano extirpa el tejido prostático que ve bajo irrigación. [[K7 s. 1301]] Como una solución con electrolitos dispersaría la corriente, en el sistema monopolar se elige con frecuencia glicina o una mezcla de sorbitol y manitol. [[K7 s. 1303]]'],
    ['Bipolar','Sistema bipolar de bajo voltaje','Irrigación con suero salino isotónico','Persiste el riesgo de sobrecarga de volumen',
      'Poder usar suero salino en el sistema bipolar evita el síndrome causado por la irrigación hipotónica. [[K7 s. 1304]] Como la coagulación se realiza junto con el corte, disminuye el riesgo de retención de coágulos tras el procedimiento. [[K7 s. 1304]]']
  ],
  sendrom: [
    ['Carga de agua','Absorción excesiva de líquido','Corregir la hipoxemia y la hipoperfusión','Restricción de líquidos y furosemida IV',
      'La sobrecarga de líquido y la intoxicación hídrica pueden coincidir. [[K7 s. 1302]] Es necesario valorar pronto la gravedad clínica, porque en la mayoría de los pacientes basta con restringir los líquidos y eliminar el agua absorbida con furosemida, mientras que los signos neurológicos graves requieren un tratamiento adicional. [[K7 s. 1304]]'],
    ['Convulsión o coma','Hiponatremia sintomática','Suero salino hipertónico (3% o 5%)','Cantidad y ritmo según el Na⁺ sérico',
      'El dato decisivo para elegir esta rama es la convulsión o el coma por hiponatremia. [[K7 s. 1304]] El volumen y la velocidad de administración del suero salino hipertónico se ajustan en función de la concentración de sodio medida. [[K7 s. 1304]]'],
    ['Convulsión activa','Actividad convulsiva','Midazolam 2–4 mg','Valorar el riesgo de aspiración',
      'El midazolam puede poner fin a la actividad convulsiva. [[K7 s. 1304]] En el paciente cuya consciencia aún no se ha recuperado, también puede considerarse la intubación endotraqueal para prevenir la aspiración. [[K7 s. 1304]]']
  ],
  ayirim: [
    ['Poco retorno de líquido','Poco retorno del líquido de irrigación','Dolor retropúbico o en la parte baja del abdomen','¿Perforación extraperitoneal?',
      'Si el retorno de la irrigación disminuye y el paciente despierto refiere náuseas, sudoración y dolor en el abdomen inferior, hay que pensar en una fuga de líquido fuera de la vejiga. [[K7 s. 1304]] La mayoría de las perforaciones son extraperitoneales. [[K7 s. 1304]]'],
    ['Dolor difuso','Hipo- o hipertensión súbita','Dolor abdominal difuso','¿Perforación grande?',
      'En las perforaciones extraperitoneales grandes y en la mayoría de las intraperitoneales, el paciente despierto siente el dolor en todo el abdomen. [[K7 s. 1304]] Sea cual sea la técnica anestésica, que el cambio de presión se acompañe de bradicardia vagal aumenta la sospecha de perforación. [[K7 s. 1304–1305]]'],
    ['Hemorragia difusa','Hemorragia incontrolable','Determinar el tipo de coagulopatía mediante pruebas de laboratorio','¿CID o fibrinólisis primaria?',
      'Las tromboplastinas liberadas por el tejido prostático se asocian con la CID. [[K7 s. 1305]] La fibrinólisis primaria, debida a una enzima fibrinolítica secretada en la enfermedad metastásica, es una explicación infrecuente que requiere un tratamiento distinto. [[K7 s. 1305]]']
  ],
  tas: [
    ['Episodio agudo','Cálculo de hasta 10 mm de diámetro','Tratamiento médico expulsivo','Aumenta la probabilidad de expulsión urinaria del cálculo',
      'Los clínicos que optan por el tratamiento médico expulsivo en un episodio agudo de urolitiasis pueden usar un alfabloqueante o nifedipino en cálculos de hasta 10 mm de diámetro. [[K7 s. 1306]]'],
    ['Cálculo intrarrenal','Cálculo de 4 mm–2 cm dentro del riñón','Valorar para LEOC','¿Son adecuados el foco de la onda y la vía de salida?',
      'Aunque el tamaño del cálculo sea adecuado, la obstrucción distal al cálculo y la infección sin tratar contraindican la LEOC. [[K7 s. 1306]] Debe ser posible colocar al paciente de modo que el pulmón o el intestino queden lejos del foco. [[K7 s. 1306]]'],
    ['Grande o impactado','Cálculo grande o impactado','Vía percutánea o laparoscópica','Nefrolitotomía',
      'Para extraer un cálculo grande o impactado se emplea la nefrolitotomía percutánea o laparoscópica. [[K7 s. 1306]] La extracción directa con ureteroscopio flexible y la litotricia intracorpórea también figuran entre las intervenciones de la cirugía de cálculos. [[K7 s. 1306]]']
  ],
  akciger: [
    ['Pulmón dependiente','Más perfusión','Menos ventilación','Atelectasia y shunt',
      'Durante la ventilación controlada, el pulmón dependiente recibe más sangre que el no dependiente, pero se ventila menos. [[K7 s. 1311]] Esta distribución predispone a la atelectasia y a la hipoxemia por cortocircuito (shunt). [[K7 s. 1311]]'],
    ['Pulmón no dependiente','Más ventilación','Aumenta la ventilación del espacio muerto','Aumenta el gradiente PaCO₂–EtCO₂',
      'La ventilación se dirige sobre todo al pulmón no dependiente. [[K7 s. 1311]] El aumento del gradiente PaCO₂–EtCO₂ mientras se mantiene esta posición refleja la ventilación del espacio muerto en este pulmón. [[K7 s. 1311]]']
  ],
  eswl: [
    ['Baño de agua','1000–2400 ondas','Intensidad relativamente alta','Por lo general regional o general',
      'Aquí se aplican menos ondas de choque, pero la intensidad de cada onda es relativamente alta. [[K7 s. 1308]] La mayoría de los pacientes no tolera esta aplicación sin anestesia general o regional. [[K7 s. 1308]]'],
    ['Contacto con la piel','2000–3000 ondas','Menor intensidad','Por lo general sedación ligera',
      'En los aparatos nuevos que contactan directamente con la piel, el número de ondas de choque es mayor y la intensidad menor. [[K7 s. 1308]] En los cuidados anestésicos monitorizados suele bastar midazolam con fentanilo por vía intravenosa. [[K7 s. 1309]]'],
    ['Ritmo','Detectar la onda R en el ECG','Emitir la onda 20 ms después','Periodo refractario del ventrículo',
      'La referencia que determina el momento de la onda de choque es la onda R del ECG. [[K7 s. 1308]] La aplicación que coincide con el periodo refractario reduce la frecuencia de arritmias, aunque durante la monitorización todavía puede aparecer arritmia supraventricular. [[K7 s. 1308–1310]]']
  ]
};
const KL12A_RESIM = {
  litotomi: [
    [884,178,'Soporte de pierna acolchado','Deben acolcharse los puntos de contacto de la piel entre la pierna y el soporte. [[K7 s. 1297]] Si se usa una correa, no debe impedir la circulación sanguínea. [[K7 s. 1297]]'],
    [748,135,'Cara lateral de la rodilla','Si la cara lateral de la rodilla se apoya en el soporte de carga de la correa, la compresión nerviosa puede hacer que se pierda la dorsiflexión del pie. [[K7 s. 1298]]'],
    [465,368,'Mano protegida','Con el brazo junto al tronco, envolver por completo la mano y los dedos con una almohadilla reduce el riesgo de atrapamiento entre las partes móviles de la mesa. [[K7 s. 1297–1298]]']
  ],
  bobrek: [
    [259,274,'Rollo axilar','El rollo se coloca bajo la parte superior de la pared torácica del lado dependiente y reduce el riesgo de lesión del plexo braquial. [[K7 s. 1310]]'],
    [714,230,'Almohada entre las piernas','Con la pierna inferior en flexión y la superior en extensión, se coloca una almohada entre las dos piernas. [[K7 s. 1310]]'],
    [429,250,'Soporte renal','Al elevar el soporte de la articulación de la mesa, se eleva la cresta ilíaca del lado no dependiente y mejora la visión quirúrgica. [[K7 s. 1310]] La compresión de la vena cava inferior puede reducir el gasto cardiaco. [[K7 s. 1311]]']
  ],
  litotriptor: [
    [480,472,'Electroimán','En el aparato electromagnético, la placa metálica que genera la onda está delante del electroimán. [[K7 s. 1307]]'],
    [521,419,'Placa metálica','La vibración de esta placa, situada delante del electroimán, produce las ondas de choque. [[K7 s. 1307]]'],
    [473,234,'Carcasa llena de agua','En el litotriptor moderno el generador está dentro de una carcasa llena de agua, de modo que no hace falta sumergir al paciente en un baño. [[K7 s. 1307]]'],
    [229,88,'Membrana de plástico','El gel conductor sobre esta membrana asegura el contacto entre el cabezal lleno de agua y el paciente. [[K7 s. 1307]]'],
    [506,74,'Gel conductor','Para transmitir la onda del generador al paciente se emplea agua o, con más frecuencia, gel conductor. [[K7 s. 1306]]']
  ]
};
function kl12aSekil(ad, baslik, metin) {
  const dallar = KL12A_DALLAR[ad];
  const satirlar = dallar ? dallar.map(([etiket, ilk, ara, son, aciklama]) => [etiket, aciklama]) :
    KL12A_RESIM[ad].map(([, , etiket, aciklama]) => [etiket, aciklama]);
  const okuma = satirlar.map(([etiket, aciklama]) => `<li><b>${etiket}.</b> ${aciklama}</li>`).join('');
  return `<div class="viz"><h3>${baslik}</h3><div data-viz="kl12a_${ad}"></div><p class="viz-cap">${metin}</p><details><summary>Equivalente textual de la figura</summary><ul>${okuma}</ul></details></div>`;
}
SAYFALAR['dersler/klinik/12a'] = {
  grup:'dersler', eyebrow:'Clínica · Capítulo 12 · Lección 12a', baslik:'Cistoscopia, posición de litotomía, síndrome de RTUP y litotricia',
  lede:'¿Cuándo mide la presión arterial al sacar al paciente de la posición de litotomía? Durante una resección prostática, la confusión y el dolor abdominal, ¿hacia qué dos complicaciones distintas le orientan?',
  html:`
<nav class="wrap ders-nav" aria-label="En esta lección">${KL12A_NAV.map(([id,ad])=>`<button type="button" data-scroll="kl12a-${id}">${ad}</button>`).join('')}</nav>
<section class="wrap blk ders-sec" id="kl12a-sistoskopi"><h2>¿Cómo influye el tipo de intervención en la elección de la anestesia para la cistoscopia?</h2>
<p class="intro">Para planificar la anestesia, saber si la cistoscopia será solo exploratoria o incluirá una biopsia, una cauterización o la manipulación de un stent es tan importante como conocer la edad y el sexo del paciente. [[K7 s. 1297]]</p>
${kl12aSekil('secim','Elija el procedimiento y siga el plan anestésico','En la cistoscopia operatoria hace falta anestesia general o regional, con independencia de la anatomía del paciente. [[K7 s. 1297]]')}
<p>Las intervenciones urológicas van desde la cistoscopia ambulatoria hasta la cistectomía radical y la nefrectomía en el cáncer de células renales con trombosis de la vena cava. [[K7 s. 1296]] Pueden verse pacientes de cualquier edad, pero son frecuentes la edad avanzada y las enfermedades concomitantes, incluida la enfermedad renal crónica. [[K7 s. 1296]] <a href="#/dersler/klinik/11c">Manejo intraoperatorio en la disfunción renal</a></p>
<p>Gracias a los avances en la preparación preoperatoria, la atención perioperatoria y la rehabilitación, más pacientes con enfermedades concomitantes pueden ser candidatos a trasplante, a una amplia citorreducción tumoral o a reconstrucción. [[K7 s. 1297]]</p>
<ul><li><b>¿Qué síntoma o hallazgo?</b> La hematuria, la infección urinaria recurrente, los cálculos renales y la obstrucción de las vías urinarias son indicaciones de cistoscopia. [[K7 s. 1297]]</li>
<li><b>¿Qué se hace con el cistoscopio?</b> Se puede tomar una biopsia de la vejiga, realizar una pielografía retrógrada o resecar por vía transuretral un tumor vesical. [[K7 s. 1297]] También son procedimientos habituales extraer cálculos, fragmentarlos con láser, colocar un catéter ureteral o un stent y cambiar la posición del stent. [[K7 s. 1297]]</li>
<li><b>Procedimiento ambulatorio.</b> La mayoría de las cistoscopias duran 15–20 minutos y se hacen de forma ambulatoria. [[K7 s. 1300]] Pueden usarse técnicas adecuadas para la cirugía ambulatoria, pero con frecuencia se elige la anestesia general con mascarilla laríngea. [[K7 s. 1300]] En los niños suele hacer falta anestesia general. [[K7 s. 1297]]</li>
<li><b>Opción neuroaxial.</b> El bloqueo espinal y el epidural con nivel sensitivo T10 proporcionan una buena anestesia para todos los procedimientos cistoscópicos. [[K7 s. 1295]] Como un bloqueo sensitivo intenso se instaura más rápido, con frecuencia se prefiere la anestesia espinal. [[K7 s. 1300]]</li></ul>
<p>No se ha demostrado que elevar las piernas a la posición de litotomía justo después de una anestesia espinal hiperbárica eleve el bloqueo de forma clínicamente relevante ni aumente la probabilidad de hipotensión grave. [[K7 s. 1300]]</p></section>

<section class="wrap blk ders-sec" id="kl12a-litotomi"><h2>Colocación y retirada del paciente de la posición de litotomía</h2>
<p class="intro">En los procedimientos urológicos y ginecológicos, la litotomía es la posición más usada después del decúbito supino. [[K7 s. 1295]] El modo de sostener las piernas influye en las lesiones por presión, y la rapidez con que se bajan influye en la circulación. [[K7 s. 1297–1300]]</p>
${kl12aSekil('litotomi','Puntos de presión en el paciente','Localice la piel que contacta con el soporte y la mano cercana a la parte móvil de la mesa. [[K7 s. 1297–1298]]')}
<p>Lo ideal es que dos personas eleven las piernas a la vez y las bajen a la vez. [[K7 s. 1297]] Pueden usarse correas en los tobillos o soportes especiales para las piernas. [[K7 s. 1297]] El libro da como ejemplos los estribos con correa y los soportes de Bier–Hoff y de Allen. [[K7 s. 1299]] Acolche todo lo que contacte con la piel y compruebe que las correas no impiden la circulación. [[K7 s. 1297]]</p>
<p>Si los brazos están junto al cuerpo, los dedos pueden quedar atrapados entre la sección media y la inferior de la mesa al subir o bajar la parte inferior. [[K7 s. 1297–1298]] Por eso muchos clínicos protegen toda la mano y los dedos con una almohadilla. [[K7 s. 1298]] Una colocación y un acolchado insuficientes pueden causar úlceras por presión, lesión nerviosa o síndrome compartimental. [[K7 s. 1295]]</p>
<h3>Relacione la lesión nerviosa con el punto de contacto</h3>
<ul><li><b>Cara lateral de la rodilla.</b> Que la rodilla se apoye en el soporte de la correa puede lesionar el nervio peroneo común y hacer que se pierda la dorsiflexión del pie. [[K7 s. 1298]]</li>
<li><b>Cara interna de la pierna.</b> Si la presión del soporte interno afecta al nervio safeno, puede aparecer adormecimiento en la cara medial de la pantorrilla. [[K7 s. 1298]]</li>
<li><b>Flexión excesiva de la cadera.</b> Acercar demasiado el muslo a la ingle puede lesionar el nervio obturador y, con menos frecuencia, el nervio femoral. [[K7 s. 1298]] La flexión excesiva también puede estirar el nervio ciático. [[K7 s. 1298]]</li>
<li><b>Plexos.</b> Las lesiones nerviosas directamente atribuibles a la litotomía afectan con más frecuencia al plexo lumbosacro. [[K7 s. 1298]] Una colocación incorrecta de la extremidad superior, por ejemplo la hiperextensión en la axila, puede lesionar el plexo braquial. [[K7 s. 1298]]</li></ul>
<p class="note plain"><b>Nota del Atlas.</b> El libro llama a este nervio «tibial (peroneo común)». [[K7 s. 1298]] La pérdida de la dorsiflexión por presión en la cara lateral de la rodilla es una lesión del nervio peroneo común, no del nervio tibial.</p>
<p>Registre en la anamnesis y la exploración previas a la anestesia cualquier neuropatía preexistente. [[K7 s. 1298]] Aunque el soporte y el acolchado sean adecuados, puede detectarse una nueva lesión nerviosa después de la operación. [[K7 s. 1298]] Cuanto más se prolonga la litotomía, más probable es la lesión nerviosa de las extremidades inferiores, y se ha descrito síndrome compartimental junto con rabdomiólisis. [[K7 s. 1298]]</p>
${kl12aSekil('donus','Movimiento de las piernas y circulación','El retorno venoso cambia en sentidos opuestos al elevar las piernas y al bajarlas rápidamente. [[K7 s. 1299]]')}
<p>Al elevar las piernas, la sangre vuelve con rapidez a la circulación central y la presión arterial media y el gasto cardiaco pueden aumentar. [[K7 s. 1299]] Si se sale deprisa de la litotomía o del Trendelenburg, el retorno venoso y el gasto pueden disminuir de golpe. [[K7 s. 1299]] Como la vasodilatación de la anestesia general o regional puede agravar la hipotensión, mida la presión arterial en cuanto baje las piernas. [[K7 s. 1299–1300]]</p>
<p>En litotomía disminuye la capacidad residual funcional y aumenta la predisposición a la atelectasia y a la hipoxia. [[K7 s. 1299]] Si se añade la inclinación en Trendelenburg pronunciado (30–45°), de uso frecuente, este efecto se intensifica. [[K7 s. 1299]] En ambas posiciones, vigile de cerca la saturación de oxígeno en los pacientes de edad avanzada, obesos o con reserva respiratoria limitada. [[K7 s. 1300]] <a href="#/dersler/fizyoloji/12">Volúmenes pulmonares estáticos</a></p></section>

<section class="wrap blk ders-sec" id="kl12a-turp"><h2>Preparación para la resección transuretral de la próstata</h2>
<p class="intro">La hiperplasia benigna de próstata (HBP) obstruye con frecuencia la salida de la vejiga en los varones mayores de 60 años. [[K7 s. 1300]] La mayoría de los pacientes se tratan con fármacos, pero algunos necesitan una resección transuretral de la próstata (RTUP). [[K7 s. 1300]]</p>
<table class="tbl"><thead><tr><th>Técnica</th><th>Líquido de irrigación</th><th>Riesgo que persiste</th></tr></thead><tbody><tr><td>Monopolar</td><td>Sin electrolitos: glicina al 1,5% (230 mOsm/L) o sorbitol al 2,7% + manitol al 0,54% (195 mOsm/L) [[K7 s. 1303]]</td><td>Absorción de líquido hipotónico [[K7 s. 1303]]</td></tr><tr><td>Bipolar</td><td>Suero salino isotónico [[K7 s. 1304]]</td><td>Sobrecarga de volumen [[K7 s. 1304]]</td></tr></tbody></table>
${kl12aSekil('rezeksiyon','Compare las técnicas de resección','La forma de aplicar la corriente en la resección monopolar y bipolar determina el líquido de irrigación que puede usarse. [[K7 s. 1301–1304]]')}
<ul><li><b>Indicaciones.</b> La obstrucción de la salida vesical por HBP, los cálculos vesicales, la retención urinaria recurrente, la infección urinaria y la hematuria figuran entre las razones para la RTUP. [[K7 s. 1300]] También puede hacerse una RTUP en pacientes con cáncer de próstata no aptos para la prostatectomía radical, para facilitar el flujo de orina. [[K7 s. 1300–1301]]</li>
<li><b>Preparación de sangre.</b> En la mayoría de los pacientes basta el grupo sanguíneo y el cribado de anticuerpos. [[K7 s. 1301]] En pacientes anémicos, o si se planea una resección amplia en una próstata grande, debe haber sangre con pruebas cruzadas disponible, porque detener la hemorragia prostática a través del cistoscopio puede ser difícil. [[K7 s. 1301]]</li>
<li><b>Anestesia.</b> El bloqueo espinal o epidural que alcanza el nivel sensitivo T10 y la anestesia general proporcionan buenas condiciones quirúrgicas. [[K7 s. 1305]] La anestesia regional puede reducir la trombosis venosa postoperatoria y enmascara menos los síntomas del síndrome de RTUP o de la perforación vesical. [[K7 s. 1296]]</li>
<li><b>Resultados.</b> Los estudios no han mostrado diferencias entre la anestesia regional y la general en cuanto a pérdida de sangre, función cognitiva postoperatoria o mortalidad. [[K7 s. 1305]] A pesar de la edad avanzada y de las enfermedades importantes asociadas, tanto la mortalidad perioperatoria como la morbilidad médica son inferiores al 1%. [[K7 s. 1301]] Las principales complicaciones médicas son el infarto de miocardio, el edema pulmonar y la insuficiencia renal. [[K7 s. 1301]]</li></ul>
<p>En la técnica clásica se aplica corriente de corte a un asa monopolar que pasa por un cistoscopio especial llamado resectoscopio. [[K7 s. 1301]] Con irrigación continua, el tejido prostático se reseca bajo visión directa. [[K7 s. 1301]] El sistema bipolar coagula el tejido a la vez que lo corta y reduce el riesgo de retención de coágulos. [[K7 s. 1304]]</p>
<p>En el tratamiento de la HBP, además de la RTUP bipolar, se emplean la ablación con láser o radiofrecuencia, el tratamiento fotodinámico, el tratamiento térmico y la crioterapia. [[K7 s. 1304]] Con los cambios de técnica, la frecuencia y la gravedad del síndrome de RTUP han disminuido de forma notable. [[K7 s. 1304]]</p></section>

<section class="wrap blk ders-sec" id="kl12a-sendrom"><h2>Del líquido de irrigación al síndrome de RTUP</h2>
<p class="intro">Cuando la resección abre la extensa red de senos venosos de la próstata, el líquido de irrigación puede pasar a la circulación. [[K7 s. 1302]] La absorción de aproximadamente 2 L o más produce el síndrome de RTUP, con sobrecarga de volumen, intoxicación hídrica y, a veces, toxicidad por el soluto. [[K7 s. 1302]]</p>
${kl12aSekil('sendrom','Abra la rama de tratamiento que corresponde al hallazgo clínico','El diagnóstico precoz, la eliminación del agua absorbida y el tratamiento de la hipoxemia y la hipoperfusión son la base del abordaje. [[K7 s. 1304]] Los síntomas de hiponatremia suelen comenzar con un Na⁺ sérico por debajo de 120 mEq/L, y por debajo de 100 mEq/L puede aparecer hemólisis aguda. [[K7 s. 1303]]')}
<p>En la resección transuretral de la próstata, hoy menos frecuente, la incidencia del síndrome es inferior al 1%. [[K7 s. 1302]] Se asocia sobre todo con resecciones prostáticas amplias y con volúmenes de irrigación elevados. [[K7 s. 1302]] Mucho más raramente se ha descrito tras la cistoscopia, la artroscopia, la resección transuretral de un tumor vesical y la resección transcervical del endometrio. [[K7 s. 1302]]</p>
<p>La absorción depende tanto de la duración de la resección como de la presión de irrigación. [[K7 s. 1296]] Cuanto más alta está la botella o la bolsa, mayor es la presión y más rápido se absorbe el líquido. [[K7 s. 1303]] En un paciente con reserva cardiaca limitada, volúmenes grandes pueden provocar con especial facilidad un edema pulmonar. [[K7 s. 1303]]</p>
<h3>Elección del líquido de irrigación</h3>
<div class="kl12a-grid"><div class="card"><h4>Resección monopolar</h4><p>Como los electrolitos dispersan la corriente del electrocauterio, en esta técnica no se usan líquidos con electrolitos. [[K7 s. 1303]] Las opciones ligeramente hipotónicas más usadas son la glicina al 1,5% (230 mOsm/L) o la mezcla de sorbitol al 2,7% con manitol al 0,54% (195 mOsm/L). [[K7 s. 1303]]</p>
<p>Las opciones menos frecuentes son sorbitol al 3,3%, manitol al 3%, dextrosa al 2,5–4% y urea al 1%. [[K7 s. 1303]] Todas estas soluciones son hipotónicas y pueden provocar la absorción de una cantidad significativa de agua. [[K7 s. 1303]]</p></div>
<div class="card"><h4>Agua y suero salino isotónico</h4><p>Como el agua es hipotónica, destruye los eritrocitos y mejora la visión, pero si se absorbe una cantidad importante puede causar intoxicación hídrica aguda. [[K7 s. 1303]] La irrigación con agua suele limitarse a la resección transuretral de los tumores vesicales. [[K7 s. 1303]]</p>
<p>La RTUP bipolar de bajo voltaje puede hacerse con suero salino isotónico. [[K7 s. 1304]] Así se evitan los efectos propios del líquido hipotónico del síndrome de RTUP clásico, pero persiste el riesgo de sobrecarga de volumen en la circulación. [[K7 s. 1304]]</p></div></div>
<h3>¿Qué hallazgo sugiere qué mecanismo?</h3>
<ul><li><b>Aumento de volumen.</b> La sobrecarga circulatoria puede acompañarse de insuficiencia cardiaca congestiva, edema pulmonar e hipotensión. [[K7 s. 1302]]</li>
<li><b>Exceso de agua.</b> La hiponatremia aguda y la hipoosmolalidad pueden causar signos neurológicos graves. [[K7 s. 1303]] Los síntomas de hiponatremia suelen aparecer cuando el sodio sérico baja de 120 mEq/L. [[K7 s. 1303]] Con una hipotonía plasmática marcada, con sodio por debajo de 100 mEq/L, también puede producirse hemólisis intravascular aguda. [[K7 s. 1303]]</li>
<li><b>Glicina.</b> Una hiperglicinemia marcada puede contribuir a la depresión circulatoria y a la toxicidad del sistema nervioso central. [[K7 s. 1303]] En los raros casos de ceguera transitoria se ha sospechado de la glicina. [[K7 s. 1303]] En unos pocos pacientes con toxicidad neurológica grave se ha detectado hiperamoniemia, probablemente por la degradación de la glicina. [[K7 s. 1303]]</li>
<li><b>Otros solutos.</b> El sorbitol se asocia con hiperglucemia y el manitol con la expansión del volumen intravascular. [[K7 s. 1303]]</li></ul>
<p>Cefalea, inquietud, confusión, cianosis, disnea, arritmia, hipotensión y convulsiones pueden aparecer solos o combinados. [[K7 s. 1302]] Los síntomas pueden empezar durante la operación o después, y el cuadro puede volverse mortal con rapidez. [[K7 s. 1302]] Bajo anestesia general, la hiponatremia aguda puede retrasar o impedir el despertar. [[K7 s. 1305]]</p>
<h3>Elija el tratamiento según la gravedad del hallazgo</h3>
<ol><li>Mientras trata la hipoxemia y la hipoperfusión, elimine el agua absorbida. [[K7 s. 1304]] En la mayoría de los pacientes bastan la restricción de líquidos y la furosemida intravenosa. [[K7 s. 1304]]</li>
<li>Si la hiponatremia causa convulsiones o coma, se administra suero salino hipertónico. [[K7 s. 1304]] Determine el volumen y la velocidad de administración del suero salino al 3% o al 5% según el sodio sérico del paciente, de modo que el sodio llegue a un nivel seguro. [[K7 s. 1304]]</li>
<li>Para detener la convulsión puede usarse una dosis pequeña de midazolam (2–4 mg). [[K7 s. 1304]] Hasta que la consciencia vuelva a la normalidad, puede considerarse la intubación endotraqueal para prevenir la aspiración. [[K7 s. 1304]]</li></ol></section>

<section class="wrap blk ders-sec" id="kl12a-komplikasyon"><h2>Retorno de líquido, hemorragia y alteración de la consciencia durante la RTUP</h2>
<p class="intro">Valorar el estado mental del paciente despierto o moderadamente sedado es la mejor forma de vigilancia para detectar los primeros signos del síndrome de RTUP y de la perforación vesical. [[K7 s. 1305–1306]]</p>
${kl12aSekil('ayirim','¿Qué pista destaca durante la operación?','El retorno de la irrigación, la localización del dolor abdominal y el cambio de presión ayudan a reconocer la perforación vesical. [[K7 s. 1304–1305]]')}
<div class="kl12a-grid"><div class="card"><h3>Complicaciones quirúrgicas frecuentes</h3><p>La retención de coágulos, la imposibilidad de orinar, la hematuria aguda incontrolable que requiere revisión quirúrgica, la infección urinaria y la hematuria crónica son las más habituales. [[K7 s. 1301]]</p></div>
<div class="card"><h3>Complicaciones menos frecuentes</h3><p>El síndrome de RTUP, la perforación vesical, la hipotermia, la sepsis y la coagulación intravascular diseminada (CID) pertenecen a este grupo. [[K7 s. 1301–1302]]</p></div></div>
<ul><li><b>Perforación.</b> Durante la RTUP su frecuencia es inferior al 1% y puede producirse cuando el resectoscopio atraviesa la pared vesical o cuando la irrigación distiende en exceso la vejiga. [[K7 s. 1304]] La mayoría son extraperitoneales y el escaso retorno del líquido de irrigación puede ser la primera pista. [[K7 s. 1304]] El paciente despierto refiere náuseas, sudoración y dolor detrás del pubis o en la parte baja del abdomen. [[K7 s. 1304]]</li>
<li><b>Dolor abdominal difuso.</b> En las perforaciones extraperitoneales grandes y en la mayoría de las intraperitoneales, el dolor del paciente despierto es difuso y la presión sube o baja de golpe. [[K7 s. 1304]] Sospeche perforación ante una hipotensión o hipertensión súbita, sobre todo si se acompaña de bradicardia vagal aguda, sea cual sea la técnica anestésica. [[K7 s. 1304–1305]]</li>
<li><b>Pérdida de sangre.</b> La irrigación dificulta medir la pérdida de sangre, por lo que se buscan los signos clínicos de hipovolemia. [[K7 s. 1306]] La pérdida media es de unos 3–5 mL por cada minuto de resección, en total por lo general 200–300 mL, y rara vez pone en peligro la vida. [[K7 s. 1306]] Muy pocos pacientes necesitan transfusión intraoperatoria. [[K7 s. 1306]] Un descenso transitorio del hematocrito postoperatorio puede reflejar la hemodilución causada por el líquido de irrigación absorbido. [[K7 s. 1306]]</li>
<li><b>Coagulopatía.</b> Ante una hemorragia difusa e incontrolable se sospecha una coagulopatía, pero su tipo debe determinarse con pruebas de laboratorio. [[K7 s. 1305]] La liberación de tromboplastina del tejido prostático puede desencadenar una CID. [[K7 s. 1305]] Además de reponer factores de coagulación y plaquetas, puede hacer falta heparina y debe considerarse la consulta con hematología. [[K7 s. 1305]]</li>
<li><b>Fibrinólisis primaria.</b> En el cáncer de próstata metastásico, la secreción de una enzima fibrinolítica por el tumor causa raramente una coagulopatía por fibrinólisis primaria. [[K7 s. 1305]] En este caso se usa ácido ε-aminocaproico o ácido tranexámico. [[K7 s. 1305]]</li>
<li><b>Pérdida de calor.</b> Los grandes volúmenes de líquido de irrigación a temperatura ambiente son una fuente importante de pérdida de calor. [[K7 s. 1304]] Para prevenir la hipotermia, caliente la solución a la temperatura corporal antes de usarla. [[K7 s. 1304]] Tras la operación, el temblor por hipotermia puede desprender coágulos y aumentar la hemorragia. [[K7 s. 1304]]</li>
<li><b>Bacteriemia.</b> La próstata suele estar colonizada por bacterias y puede albergar una infección crónica. [[K7 s. 1305]] Cuando la resección amplia abre los senos venosos, los microorganismos pueden pasar a la circulación, por lo que la bacteriemia se asocia con frecuencia a las intervenciones transuretrales. [[K7 s. 1305]] Antes de la RTUP suele administrarse profilaxis antibiótica, con mayor frecuencia gentamicina, levofloxacino o cefazolina. [[K7 s. 1305]]</li></ul></section>

<section class="wrap blk ders-sec" id="kl12a-tas"><h2>Tratamiento de los cálculos y foco de la onda de choque</h2>
<p class="intro">En el tratamiento de los cálculos, la cirugía abierta ha sido sustituida en gran medida por métodos menos invasivos o no invasivos. [[K7 s. 1306]] En la litotricia extracorpórea por ondas de choque (LEOC), ondas sonoras repetidas de alta energía se enfocan sobre el cálculo. [[K7 s. 1306]]</p>
${kl12aSekil('litotriptor','Cabezal de litotriptor electromagnético sin baño','Siga, desde el interior del generador hacia el paciente, la placa metálica, el agua, la membrana y el gel de contacto. [[K7 s. 1307]]')}
${kl12aSekil('tas','Relacione el tamaño del cálculo con la situación clínica','Las opciones de tratamiento varían según la localización y el tamaño del cálculo y según esté o no impactado. [[K7 s. 1306]]')}
<ul><li><b>Primeras opciones.</b> La extracción de cálculos con ureteroscopio flexible, la colocación de stent, la litotricia intracorpórea con láser o electrohidráulica y el tratamiento médico expulsivo son las opciones de primera línea. [[K7 s. 1306]]</li>
<li><b>Episodio agudo de urolitiasis.</b> Muchos clínicos eligen el tratamiento médico que facilita la expulsión espontánea del cálculo. [[K7 s. 1306]] En cálculos de hasta 10 mm de diámetro, los alfabloqueantes tamsulosina, doxazosina o terazosina, o el antagonista del calcio nifedipino, aumentan la probabilidad de que se elimine. [[K7 s. 1306]]</li>
<li><b>Cálculo renal enfocable.</b> La LEOC se aplica sobre todo en cálculos de entre 4 mm y 2 cm dentro del riñón, y con frecuencia se coloca antes un stent ureteral. [[K7 s. 1306]] En cálculos mayores o impactados se emplea la nefrolitotomía percutánea o laparoscópica. [[K7 s. 1306]]</li>
<li><b>Contraindicaciones.</b> La LEOC está contraindicada si no se puede colocar al paciente de modo que el pulmón y el intestino queden lejos del foco de la onda. [[K7 s. 1306]] La obstrucción urinaria distal al cálculo, la infección sin tratar, la diátesis hemorrágica y el embarazo también son contraindicaciones. [[K7 s. 1306]] Un aneurisma de aorta o una prótesis ortopédica muy cercanos constituyen una contraindicación relativa. [[K7 s. 1306]]</li></ul>
<p>Entre el generador y el paciente, el agua o, con más frecuencia, el gel conductor establecen la conexión. [[K7 s. 1306]] La diferencia de impedancia acústica entre el tejido y el cálculo genera fuerzas de corte y desgarro. [[K7 s. 1306]] Así el cálculo se fragmenta en trozos pequeños que pueden pasar por las vías urinarias. [[K7 s. 1306]]</p>
<p>En los aparatos electrohidráulicos antiguos se sumerge al paciente en un baño de agua templada y el agua del baño transmite la onda al paciente. [[K7 s. 1306–1307]] En los aparatos modernos el generador está en una carcasa llena de agua y el gel sobre una membrana de plástico asegura el contacto con la piel. [[K7 s. 1307]] En el aparato electromagnético, la onda la produce la vibración de la placa metálica situada delante del electroimán; en el piezoeléctrico, el cambio de tamaño de los cristales cerámicos al aplicar corriente. [[K7 s. 1307]]</p></section>

<section class="wrap blk ders-sec" id="kl12a-eswl"><h2>Ritmo, respiración y anestesia durante la LEOC</h2>
<p class="intro">En la ureteroscopia, la manipulación de cálculos y la litotricia con láser rigen los principios anestésicos de la cistoscopia. [[K7 s. 1308]] En la LEOC se valoran además el momento de la onda respecto al ciclo cardiaco y, sobre todo en los aparatos antiguos, la inmersión en agua. [[K7 s. 1308]]</p>
${kl12aSekil('eswl','Elija el aparato y el problema de monitorización','La energía de la onda influye en la necesidad de anestesia y la sincronización con la onda R influye en la probabilidad de arritmia. [[K7 s. 1308]] El dolor surge de la energía que las ondas de choque pierden al entrar por la piel y es proporcional a la intensidad; el baño de agua está a 36–37 °C. [[K7 s. 1308]]')}
<ul><li><b>Antecedentes de alteraciones del ritmo cardiaco.</b> En pacientes con arritmia previa, marcapasos o desfibrilador automático implantable (DAI), el riesgo de arritmia durante la LEOC puede ser mayor. [[K7 s. 1308]] Las ondas de choque pueden dañar las partes internas del dispositivo implantado. [[K7 s. 1296]] Consulte con el fabricante cuál es la opción adecuada, como la reprogramación o la aplicación de un imán. [[K7 s. 1308]]</li>
<li><b>Onda R.</b> Sincronizar las ondas de choque con la onda R del ECG reduce la frecuencia de arritmias. [[K7 s. 1308]] La onda de choque se emite por lo general 20 ms después de la onda R, para que coincida con el periodo refractario del ventrículo. [[K7 s. 1308]] Los estudios sugieren que, en personas sin enfermedad cardiaca, la aplicación no sincronizada también puede ser segura. [[K7 s. 1308]] Aunque se sincronice, puede aparecer arritmia supraventricular. [[K7 s. 1309–1310]]</li>
<li><b>Entrada en el agua.</b> Al sumergirse en el baño a 36–37 °C, la vasodilatación inicial puede causar hipotensión transitoria. [[K7 s. 1308]] Después, la presión hidrostática que el agua ejerce sobre las piernas y el abdomen dirige la sangre venosa hacia el centro y la presión arterial aumenta. [[K7 s. 1308]] La resistencia vascular sistémica aumenta y el gasto cardiaco puede disminuir. [[K7 s. 1308]] El incremento del volumen sanguíneo intratorácico reduce la capacidad residual funcional y predispone a la hipoxemia en algunos pacientes. [[K7 s. 1308]]</li></ul>
<h3>Energía, dolor y movimiento</h3>
<p>Cuando la onda atraviesa la piel, una pequeña parte de su energía se disipa allí. [[K7 s. 1308]] Por eso el dolor se localiza en la piel y su intensidad es proporcional a la intensidad de la onda. [[K7 s. 1308]] La mayoría de los pacientes no tolera sin anestesia regional o general las 1000–2400 ondas de choque de intensidad relativamente alta de los antiguos aparatos de baño de agua. [[K7 s. 1308]]</p>
<p>Los aparatos nuevos, de contacto directo con la piel, aplican 2000–3000 ondas de choque de baja intensidad y por lo general basta una sedación ligera. [[K7 s. 1308]] En la litotricia moderna de baja energía suelen bastar los cuidados anestésicos monitorizados con midazolam y fentanilo intravenosos, aunque también puede usarse una sedación más profunda. [[K7 s. 1309]]</p>
<div class="kl12a-grid"><div class="card"><h4>Anestesia regional y sedación</h4>
<p>En los aparatos antiguos de baño se usa con frecuencia la epidural continua. [[K7 s. 1309]] La inervación renal procede de T10–L2, y un nivel sensitivo T6 proporciona una anestesia suficiente para la LEOC. [[K7 s. 1309]] Al colocar el catéter epidural, use suero salino para la pérdida de resistencia, porque el aire epidural puede dispersar la onda y contribuir a la lesión del tejido nervioso. [[K7 s. 1309]]</p>
<p>No fije el catéter con cinta de espuma, porque la espuma situada en la trayectoria de la onda de choque dispersa la energía. [[K7 s. 1309]] La anestesia espinal también puede ser adecuada, pero suele preferirse la epidural porque con la espinal es más difícil controlar el nivel sensitivo y la duración del procedimiento es incierta. [[K7 s. 1309]]</p>
<p>Con anestesia regional o sedación, un movimiento excesivo del diafragma puede sacar el cálculo del foco y alargar el procedimiento. [[K7 s. 1309]] Si las ondas de choque se sincronizan con el ECG, la bradicardia también alarga el tiempo; para acelerar el procedimiento puede administrarse glicopirrolato. [[K7 s. 1309]]</p></div>
<div class="card"><h4>Anestesia general endotraqueal</h4>
<p>En el aparato de baño, la anestesia general con intubación permite controlar el movimiento del diafragma. [[K7 s. 1309]] Se prefiere una anestesia general ligera junto con un relajante muscular, de modo que el paciente permanezca inmóvil y se controle el movimiento del diafragma. [[K7 s. 1309]]</p>
<p>Pasar al paciente en decúbito supino bajo anestesia a la silla, elevar la silla y bajarla en el agua hasta la altura de los hombros, y al final repetir los mismos pasos en sentido inverso, entraña riesgos. [[K7 s. 1309]]</p></div></div>
<h3>Monitorización y líquidos</h3>
<p>En la sedación consciente, la sedación profunda y la anestesia general se aplica la monitorización anestésica estándar. [[K7 s. 1309]] En el baño de agua, fije bien los electrodos del ECG con un apósito impermeable. [[K7 s. 1310]] Vigile la temperatura del paciente y del baño para prevenir tanto la hipotermia como la hipertermia. [[K7 s. 1310]]</p>
<p>La fluidoterapia intravenosa suele ser generosa. [[K7 s. 1310]] Después del bolo inicial de cristaloides, para mantener el flujo de orina y eliminar fragmentos de cálculos y coágulos se administran con frecuencia otros 1000–2000 mL y furosemida a dosis baja. [[K7 s. 1310]] En pacientes con reserva cardiaca limitada hace falta un enfoque más conservador con los líquidos. [[K7 s. 1310]]</p></section>

<section class="wrap blk ders-sec" id="kl12a-bobrek"><h2>Cirugía no oncológica del riñón y del uréter superior</h2>
<p class="intro">En la cirugía abierta de los cálculos del uréter superior o de la pelvis renal y en la nefrectomía abierta por causas no malignas se usa con frecuencia la posición de flexión lateral con soporte renal. [[K7 s. 1310]]</p>
${kl12aSekil('bobrek','Localice los soportes en la flexión lateral','La pierna inferior está en flexión, la superior en extensión y hay una almohada entre las dos piernas. [[K7 s. 1310]]')}
<p>En la nefrectomía parcial o total, la nefrectomía de donante vivo, la extracción de cálculos (litotomía) y la pieloplastia se recurre cada vez más a la laparoscopia. [[K7 s. 1310]] Sus ventajas son un menor dolor perioperatorio, una estancia hospitalaria más corta y una recuperación funcional relativamente rápida. [[K7 s. 1310]] Pueden usarse las vías transperitoneal y retroperitoneal. [[K7 s. 1310]]</p>
<p>En la técnica asistida con la mano, el cirujano introduce la mano por otra incisión grande, palpa el tejido y facilita la disección. [[K7 s. 1310]] El manejo anestésico es similar al de otros procedimientos laparoscópicos. [[K7 s. 1310]]</p>
${kl12aSekil('akciger','En la cirugía abierta, ¿qué pulmón recibe más sangre?','En la flexión lateral con ventilación controlada, el flujo sanguíneo y el aire se reparten de forma distinta entre los dos pulmones. [[K7 s. 1310–1311]]')}
<ol><li><b>Colocación.</b> En decúbito lateral completo, flexione la pierna inferior, extienda la superior y acolche entre ambas. [[K7 s. 1310]] Colocar el rollo axilar bajo la parte superior de la caja torácica del lado dependiente reduce el riesgo de lesión del plexo braquial. [[K7 s. 1310]]</li>
<li><b>Visión quirúrgica.</b> Ajuste la mesa de modo que la distancia entre la cresta ilíaca y el reborde costal del lado operado sea la máxima. [[K7 s. 1310]] Al elevar el soporte renal situado en la articulación de la mesa, se eleva la cresta ilíaca del lado no dependiente y se abre el campo quirúrgico. [[K7 s. 1310]]</li>
<li><b>Pulmones.</b> La capacidad residual funcional del pulmón dependiente disminuye y la del no dependiente puede aumentar. [[K7 s. 1310]] Con ventilación controlada, el flujo sanguíneo es mayor en el pulmón dependiente y la ventilación es mayor en el no dependiente. [[K7 s. 1310–1311]] La atelectasia y el cortocircuito (shunt) en el pulmón dependiente pueden causar hipoxemia. [[K7 s. 1311]] El aumento progresivo del gradiente entre la PaCO₂ y la EtCO₂ indica que también aumenta la ventilación del espacio muerto en el pulmón no dependiente. [[K7 s. 1311]] <a href="#/dersler/fizyoloji/15">Relaciones ventilación–perfusión</a></li>
<li><b>Circulación.</b> Al elevar el soporte renal, la vena cava inferior puede quedar comprimida y en algunos pacientes el gasto cardiaco puede disminuir de forma marcada. [[K7 s. 1311]] El estancamiento venoso en las piernas refuerza el efecto de la vasodilatación por la anestesia. [[K7 s. 1311]]</li>
<li><b>Acceso y vía aérea.</b> Como la pérdida de sangre puede ser grande y el acceso vascular quedará limitado una vez colocado el paciente, se recomienda al comienzo al menos un catéter intravenoso de gran calibre. [[K7 s. 1311]] Por lo general también se usa un catéter arterial. [[K7 s. 1311]] El tubo endotraqueal puede desplazarse al cambiar de posición, por lo que debe reconfirmarse su posición antes de preparar la piel y de colocar los campos en la posición final. [[K7 s. 1311]] Si durante la cirugía se entra en la cavidad pleural, puede aparecer un neumotórax. [[K7 s. 1311]]</li></ol>
<aside class="note plain"><b>Paso a otros procedimientos urológicos.</b> En los pacientes que han recibido bleomicina antes de una disección de ganglios linfáticos retroperitoneales aumenta el riesgo de insuficiencia respiratoria postoperatoria. [[K7 s. 1296]] Pueden ser especialmente sensibles a la toxicidad por oxígeno, a la sobrecarga de líquidos y al síndrome de dificultad respiratoria aguda postoperatorio. [[K7 s. 1296]]</aside>
<p>Antes de un trasplante renal, el potasio sérico debe estar por debajo de 5,5 mEq/L y debe corregirse cualquier coagulopatía existente. [[K7 s. 1296]] Se ha descrito hiperpotasemia al retirar la pinza vascular tras la anastomosis arterial, en especial en niños y en pacientes de constitución pequeña, y se ha señalado como posible causa el potasio de la solución de conservación. [[K7 s. 1296]] <a href="#/dersler/klinik/12b">Continuación del capítulo · Neoplasias urológicas y trasplante renal</a></p></section>

<section class="wrap blk ders-sec" id="kl12a-p1"><h2>Part I · Verdadero–falso múltiple</h2>
<div class="viz"><div data-viz="mtf" data-q="kl12a-1"></div></div>
<div class="viz"><div data-viz="mtf" data-q="kl12a-2"></div></div>
<div class="viz"><div data-viz="mtf" data-q="kl12a-3"></div></div></section>
<section class="wrap blk ders-sec" id="kl12a-p2"><h2>Part II · SOE 3 · Anestesia clínica</h2>
<div class="card soe-soru"><h3>Pregunta inicial</h3><p>Durante una RTUP monopolar, un paciente despierto desarrolla inquietud, confusión y disnea. [[K7 s. 1301–1302]] ¿Qué mecanismo sospecha? ¿Qué hallazgos adicionales le orientan hacia una perforación vesical? Si el paciente tiene una convulsión, ¿cómo modifica su abordaje clínico?</p></div>
<h3>Esquema de respuesta</h3><ol class="iskelet">
<li>Relacione la absorción de líquido de irrigación hipotónico a través de los senos prostáticos abiertos con la sobrecarga circulatoria y el descenso agudo del sodio. [[K7 s. 1302–1303]] Si se usó glicina, la toxicidad del soluto también puede contribuir al cuadro. [[K7 s. 1303]]</li>
<li>Valore el estado de consciencia, el retorno de la irrigación y la localización del dolor. [[K7 s. 1304–1306]] Una bradicardia vagal con un cambio brusco de presión aumenta la sospecha de perforación. [[K7 s. 1304–1305]]</li>
<li>Trate la hipoxemia y la hipoperfusión y reduzca la carga de agua con restricción de líquidos y furosemida intravenosa. [[K7 s. 1304]] En la hiponatremia con convulsión o coma, administre suero salino hipertónico según el sodio sérico. [[K7 s. 1304]]</li>
<li>Para la convulsión puede usarse midazolam 2–4 mg y, hasta que la consciencia se recupere, puede considerarse la intubación para proteger frente a la aspiración. [[K7 s. 1304]]</li></ol>
<div class="note"><b>Dibuje/Explique.</b> Partiendo de la bolsa de irrigación, dibuje la relación entre presión, paso a los senos venosos y carga de líquido. [[K7 s. 1302–1303]] Explique qué rama queda abierta cuando en el sistema bipolar se elige suero salino isotónico. [[K7 s. 1304]]</div>
<div class="note plain"><b>Posibles preguntas adicionales.</b> ¿Por qué puede retrasarse el despertar de la anestesia general? [[K7 s. 1305]] ¿En qué situación un hematocrito bajo sugiere una pérdida de sangre mayor de la real? [[K7 s. 1306]] ¿Por qué se toma la onda R como referencia en la LEOC? [[K7 s. 1308]]</div></section>
<section class="wrap blk ders-sec" id="kl12a-ozet"><h2>Resumen</h2><ul class="ozet">
<li>En litotomía, acolche los soportes y mueva las piernas a la vez. [[K7 s. 1297]] Mida la presión arterial de inmediato al bajar las piernas. [[K7 s. 1300]]</li>
<li>Durante la RTUP, la aparición de confusión sugiere absorción de líquido; el dolor abdominal con menor retorno de la irrigación sugiere perforación. [[K7 s. 1302–1304]]</li>
<li>En la LEOC, valore de antemano los dispositivos cardiacos implantados y vigile el ritmo aunque se sincronice con la onda R. [[K7 s. 1308–1310]]</li>
<li>En la flexión lateral, asegure el acceso vascular desde el principio y vuelva a comprobar el tubo endotraqueal en la posición final. [[K7 s. 1311]]</li></ul>
<div data-viz="tamam" data-modul="klinik" data-bolum="12a"></div>
<nav class="ders-gec" aria-label="Entre lecciones"><a href="#/dersler/klinik/11c">← Manejo intraoperatorio en la insuficiencia renal y en la disfunción renal leve-moderada</a><a href="#/dersler/klinik/12b">Siguiente: Cirugía de las neoplasias urológicas (prostatectomía robótica, nefrectomía) y trasplante renal →</a></nav></section>`
};
