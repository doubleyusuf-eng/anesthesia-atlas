VERI.sorular = VERI.sorular || {};
// Her dalın açıklaması, şekil kurulmadan önce de sayfa içeriğinde okunabilir.
const KL11A_DALLAR = {
  neden: [
    ['Inicial', 'Sospecha de LRA', 'Sangre, orina y ecografía', 'Los estudios iniciales pueden orientar tanto a una obstrucción de las vías urinarias como a una enfermedad del tejido renal. [[K7 s. 1258]]'],
    ['Causa inmunitaria', 'Glomerulonefritis o vasculitis', 'Serología y, si es necesario, biopsia', 'Si los hallazgos en sangre y orina sugieren enfermedad glomerular, elija los anticuerpos, el complemento y las serologías de infección según el contexto clínico. [[K7 s. 1258]]'],
    ['Nefritis intersticial', 'Sospecha de nefritis intersticial', 'Eosinófilos en sangre y orina', 'Si los hallazgos clínicos orientan a una nefritis intersticial, pueden buscarse eosinofilia periférica y eosinofiluria, y también puede considerarse una biopsia renal. [[K7 s. 1258]]'],
    ['Compartimento', 'Sospecha de síndrome compartimental abdominal', 'Presión intravesical', 'Si el cuadro clínico apunta a un síndrome compartimental abdominal, evaluar la presión a través de la vejiga es un estudio dirigido a la causa. [[K7 s. 1258]]'],
    ['PTT / SHU', 'Sospecha de PTT o SHU', 'Células sanguíneas y signos de hemólisis', 'Si se considera una PTT o un SHU, valore conjuntamente las plaquetas y los reticulocitos, los fragmentos de hematíes, la LDH, la bilirrubina y la haptoglobina. [[K7 s. 1258]]'],
    ['Mieloma', 'Sospecha de mieloma', 'Electroforesis en suero y orina', 'La posibilidad de un mieloma orienta el estudio a la electroforesis de proteínas en suero y orina; también puede considerarse una biopsia renal. [[K7 s. 1258]]'],
    ['Sepsis', 'Sospecha de sepsis', 'Hemocultivos y urocultivos', 'Cuando se sospecha sepsis, los cultivos y los marcadores de inflamación están entre los estudios que complementan la valoración clínica. [[K7 s. 1258]]'],
    ['Daño muscular', 'Sospecha de rabdomiólisis', 'Creatina cinasa y mioglobina', 'Si, tras los estudios iniciales, destaca la destrucción muscular, la creatina cinasa y la mioglobina ayudan a investigar esa posibilidad. [[K7 s. 1258]]'],
    ['Corazón', 'Sospecha de síndrome cardiorrenal', 'Marcadores cardiacos e imagen', 'Si se sospecha un componente cardiaco, la troponina, la CK-MB y el NT-proBNP, junto con la imagen cardiaca, definen la orientación del estudio posterior. [[K7 s. 1258]]']
  ],
  evre: [
    ['Estadio I', ['Creatinina ×1,5–1,9 o','aumento ≥26,5 µmol/L en 48 h'], ['Diuresis <0,5 mL/kg/h','durante más de 6 h'], 'Si la diuresis está por debajo del umbral, determine la duración; para el criterio de creatinina, compárela también con el valor previo. [[K7 s. 1262]]'],
    ['Estadio II', 'Creatinina ×2,0–2,9', ['Diuresis <0,5 mL/kg/h','durante más de 12 h'], 'El umbral de diuresis es el mismo que en el estadio I, pero permanecer más tiempo en este nivel cumple el criterio del estadio II. [[K7 s. 1262]]'],
    ['Estadio III', ['Creatinina ×3 o ≥353,6 µmol/L','o terapia de reemplazo renal'], ['Diuresis <0,3 mL/kg/h durante ≥24 h','o 12 h de anuria'], 'Iniciar la terapia de reemplazo renal es un criterio de estadio III independiente del nivel de creatinina. [[K7 s. 1262]]']
  ],
  opioid: [
    ['Morfina', 'Morfina-6-glucurónido', 'La depresión respiratoria puede prolongarse', 'Aunque el fármaco original se metaboliza en el hígado, en la insuficiencia renal puede acumularse un metabolito activo de la morfina. [[K7 s. 1270]]'],
    ['Petidina', 'Acumulación de norpetidina', ['La depresión respiratoria puede prolongarse','Puede aumentar el riesgo de convulsiones'], 'Ante la acumulación de norpetidina, metabolito de la petidina, valore el riesgo tanto de depresión respiratoria como de convulsiones. [[K7 s. 1270]]'],
    ['Remifentanilo', 'Hidrólisis rápida de ésteres en sangre', ['La farmacocinética no se ve','afectada por la función renal'], 'La rápida hidrólisis que pone fin al efecto de este opioide explica por qué la reducción de la función renal no modifica su farmacocinética. [[K7 s. 1270]]']
  ],
  gaz: [
    ['Agente volátil', ['Insuficiencia crónica y','hemoglobin <5 g/dL'], 'La inducción y el despertar pueden acelerarse', 'En la anemia grave, una posible explicación es la reducción del coeficiente de reparto sangre/gas; en la disfunción renal leve o moderada, la captación y la distribución no cambian. [[K7 s. 1271]]'],
    ['Oxígeno', ['Nefropatía terminal y','hemoglobin <7 g/dL'], 'Puede considerarse FiO₂ ≥50%', 'Algunos clínicos limitan el óxido nitroso o el aire para aumentar el contenido arterial de oxígeno. [[K7 s. 1271]]']
  ],
  potasyum: [
    ['Sin hiperpotasemia', 'Sin hiperpotasemia en la inducción', 'Puede usarse succinilcolina', 'La insuficiencia renal por sí sola no impide el uso de succinilcolina; la decisión se toma teniendo en cuenta la potasemia en el momento de la inducción. [[K7 s. 1271]]'],
    ['Potasio alto', 'Hiperpotasemia detectada', 'Evite la succinilcolina', 'En pacientes con insuficiencia renal e hiperpotasemia conocida, el libro recomienda evitar la succinilcolina. [[K7 s. 1271]]'],
    ['Resultado desconocido', 'Potasio aún desconocido', 'Evite la succinilcolina', 'Si se desconoce el resultado del potasio, el paciente no puede incluirse en el grupo en el que se demostró que no había hiperpotasemia durante la inducción. [[K7 s. 1271]]']
  ]
};
(function () {
  const soru = (no, kok, kaynak, onermeler) => ({
    no, kok, kaynak, kagit: 'Paper B · Anestesia clínica',
    onermeler: onermeler.map(([t, d, n]) => ({ t, d, n }))
  });
  VERI.sorular['kl11a-1'] = soru(1, 'Creatinina y filtración', '[[K7 s. 1265–1267]]', [
    ['Inmediatamente después de una caída aguda de la TFG, la creatinina alcanza su nuevo valor de equilibrio.', false, 'La creatinina sérica tarda 48–72 h en alcanzar el nuevo equilibrio. [[K7 s. 1266]]'],
    ['La disminución de la masa muscular puede enmascarar la pérdida de TFG en el paciente anciano.', true, 'Cuando disminuye la masa muscular, también baja la producción de creatinina. [[K7 s. 1266]]'],
    ['En la enfermedad renal avanzada, la secreción tubular reduce el aclaramiento de creatinina medido por debajo de la TFG real.', false, 'La secreción proximal eleva el aclaramiento medido por encima de la TFG real. [[K7 s. 1267]]'],
    ['Con un flujo tubular bajo aumenta la reabsorción de urea.', true, 'Como la eliminación de creatinina no cambia por este mecanismo, el cociente BUN/creatinina puede elevarse. [[K7 s. 1267]]'],
    ['En la eliminación renal de la creatinina, la reabsorción tubular es determinante.', false, 'La creatinina se filtra, se secreta en pequeña cantidad y no se reabsorbe. [[K7 s. 1265]]']
  ]);
  VERI.sorular['kl11a-2'] = soru(2, 'Orina y metabolitos de fármacos', '[[K7 s. 1268–1270]]', [
    ['Tras el ayuno nocturno, una densidad urinaria superior a 1,018 respalda una capacidad de concentración conservada.', true, 'En esta situación, un valor por encima del umbral indica que los túbulos pueden concentrar la orina. [[K7 s. 1268]]'],
    ['Cuando se detecta proteinuria, se recomienda una recogida de dos horas para medir la excreción diaria.', false, 'La excreción de proteínas se mide en la orina de 24 h. [[K7 s. 1268]]'],
    ['La acumulación de norpetidina puede aumentar el riesgo de convulsiones.', true, 'Este metabolito de la petidina puede acumularse en la insuficiencia renal y facilitar las convulsiones. [[K7 s. 1270]]'],
    ['En la hipoalbuminemia, el efecto del etomidato puede intensificarse.', true, 'Una menor unión a proteínas puede aumentar el efecto farmacológico del etomidato. [[K7 s. 1269]]'],
    ['La vía principal de degradación del remifentanilo es la filtración glomerular.', false, 'El remifentanilo sufre una rápida hidrólisis de ésteres en sangre. [[K7 s. 1270]]']
  ]);
  VERI.sorular['kl11a-3'] = soru(3, 'Bloqueo neuromuscular y reversión', '[[K7 s. 1271–1273]]', [
    ['En la insuficiencia renal, si se desconoce la potasemia en el momento de la inducción, puede usarse succinilcolina.', false, 'Si el potasio está alto o se desconoce, se evita la succinilcolina. [[K7 s. 1271]]'],
    ['A pesar de la disminución de la colinesterasa tras la diálisis, la prolongación marcada del bloqueo por succinilcolina es rara.', true, 'La disminución enzimática descrita en el paciente urémico rara vez causa una prolongación marcada del bloqueo. [[K7 s. 1271]]'],
    ['Si se usa pancuronio, debe vigilarse de cerca la función neuromuscular.', true, 'La eliminación del pancuronio depende en gran medida del riñón. [[K7 s. 1272]]'],
    ['En la disfunción renal, la semivida de la neostigmina se prolonga.', true, 'Como predomina la eliminación renal, la semivida de la neostigmina se prolonga al menos tanto como la de los relajantes musculares. [[K7 s. 1272–1273]]'],
    ['En el paciente en terapia de reemplazo renal, el libro no recomienda el uso de sugammadex.', true, 'La razón es que el paciente puede quedar expuesto durante mucho tiempo al complejo del fármaco que permanece en la circulación. [[K7 s. 1273]]']
  ]);
  const nav = [['risk','Riesgo y causa'],['evre','Estadificación'],['kan','Análisis de sangre'],['idrar','Orina'],['ilac','Fármacos intravenosos'],['gaz','Inhalación'],['blok','Bloqueo y reversión'],['p1','Part I'],['p2','Part II'],['ozet','Resumen']];
  const sekil = (id, baslik, cap) => `<div class="viz"><div class="viz-head"><h3>${baslik}</h3></div><div data-viz="kl11a_${id}">${(KL11A_DALLAR[id] || []).map(([ad,,,metin]) => `<p><b>${ad}.</b> ${metin}</p>`).join('')}</div><p class="viz-cap" aria-live="polite">${cap}</p></div>`;
  const liste = rows => '<dl class="kl11a-liste">' + rows.map(([ad, metin]) => `<div><dt>${ad}</dt><dd>${metin}</dd></div>`).join('') + '</dl>';
  SAYFALAR['dersler/klinik/11a'] = {
    grup:'dersler', eyebrow:'Anestesia clínica · Capítulo 11 · Lección 11a',
    baslik:'Evaluación de la función renal y uso de anestésicos en pacientes con deterioro de la función renal',
    lede:'Puede haber una filtración reducida cuando la creatinina aún no se ha elevado. [[K7 s. 1266]] ¿Cómo evalúa la capacidad de eliminación del riñón y cómo cambia esta información su elección de anestésicos?',
    html:`
<nav class="wrap ders-nav" aria-label="En esta lección">${nav.map(([id,ad])=>`<button type="button" data-scroll="kl11a-${id}">${ad}</button>`).join('')}</nav>
<section class="wrap blk ders-sec" id="kl11a-risk"><h2>Buscar la causa de la lesión renal aguda</h2>
<p class="intro">Incluso los pequeños aumentos de la creatinina sérica tras la cirugía se asocian a un aumento de la morbilidad y la mortalidad. [[K7 s. 1259]]</p>
${sekil('neden','Sospecha clínica → tejido diana → muestra y prueba','Seleccione una sospecha: la figura muestra el órgano o el segmento de la nefrona correspondiente y la muestra que se solicitará. [[K7 s. 1258]]')}
${sekil('ustsistem','Anatomía del aparato urinario y medición de la presión intravesical','Corte coronal del riñón, uréteres y sistema de medición de la presión intravesical ante la sospecha de síndrome compartimental abdominal. [[K7 s. 1258]]')}
<p>La lesión renal aguda (LRA) aparece hasta en el 5% de los pacientes hospitalizados y en aproximadamente la mitad de los pacientes de cuidados intensivos. [[K7 s. 1257]] Tras la cirugía general la frecuencia puede ser del 1–5% o mayor, y en las intervenciones cardiotorácicas y vasculares puede llegar al 30%. [[K7 s. 1257]]</p>
${liste([
['Riesgo preoperatorio','La enfermedad renal previa, la hipertensión, la diabetes, la hepatopatía, el mieloma múltiple y una edad superior a 55 años aumentan el riesgo. [[K7 s. 1258]] También se valoran el traumatismo, el aplastamiento, la sepsis, la hipovolemia y la ictericia obstructiva. [[K7 s. 1257–1258]]'],
['Antecedentes de fármacos y contraste','Los medios de contraste radiológicos, algunos antibióticos, los inhibidores de la enzima convertidora de angiotensina y los antiinflamatorios no esteroideos pueden contribuir a un empeoramiento agudo. [[K7 s. 1257–1258]]'],
['Efectos sobre otros órganos','Los trastornos hidroelectrolíticos pueden acompañarse de insuficiencia respiratoria, eventos cardiovasculares mayores, alteración del nivel de conciencia, disfunción hepática y hemorragia digestiva. [[K7 s. 1257–1258]] El debilitamiento de la respuesta inmunitaria predispone a la infección y la sepsis. [[K7 s. 1258]] La LRA es una causa importante de enfermedad renal crónica y aumenta el coste de la atención perioperatoria. [[K7 s. 1257–1258]]'],
['Protección perioperatoria','En la cirugía cardiaca, las reconstrucciones aórticas mayores y las intervenciones que generan un estrés fisiológico intenso son especialmente importantes una hidratación adecuada y la preservación del flujo sanguíneo renal. [[K7 s. 1257]] En estas intervenciones, el manejo del paciente con insuficiencia renal es tan importante como el del paciente con insuficiencia renal manifiesta. [[K7 s. 1257]] No se ha demostrado la eficacia del manitol, de la infusión de dopamina en dosis bajas, de los diuréticos de asa ni del fenoldopam con fines de protección. [[K7 s. 1257]]']
])}
<p>El diagnóstico diferencial incluye la disfunción glomerular o tubular y la obstrucción urinaria. [[K7 s. 1259]] En la valoración inicial se evalúan el hemograma con fórmula leucocitaria, la tira reactiva de orina, la microscopía del sedimento, la ecografía renal y el calcio sérico. [[K7 s. 1258]] Cuando es necesario se estudian los electrolitos, la urea, el ácido úrico y la osmolaridad en orina. [[K7 s. 1258]]</p>
<p>Si, una vez descartadas la hipovolemia y la obstrucción, la causa sigue sin aclararse o las pruebas iniciales son anormales, se consideran los siguientes estudios según la sospecha clínica. [[K7 s. 1258]]</p>
${liste([
['Glomerulonefritis o vasculitis','Pueden investigarse ANCA, ANA, anti-MBG, anti-ADN de doble cadena, C3/C4, ENA, inmunoglobulinas y crioglobulinas. [[K7 s. 1258]] La serología de hepatitis y VIH y la biopsia renal pueden completar la valoración. [[K7 s. 1258]]'],
['Nefritis intersticial','Se valoran los eosinófilos en sangre y orina; puede considerarse una biopsia renal. [[K7 s. 1258]]'],
['Síndrome compartimental abdominal','Puede considerarse la medición de la presión intravesical. [[K7 s. 1258]]'],
['Púrpura trombocitopénica trombótica (PTT) o síndrome hemolítico urémico (SHU)','Se valoran los fragmentos de hematíes, la lactato deshidrogenasa (LDH), las plaquetas, los reticulocitos, la haptoglobina y la bilirrubina. [[K7 s. 1258]]'],
['Rabdomiólisis o mieloma','Para la rabdomiólisis se consideran la creatina cinasa y la mioglobina; para el mieloma, la electroforesis de proteínas en suero y orina y la biopsia renal. [[K7 s. 1258]]'],
['Sepsis o síndrome cardiorrenal','Ante la sospecha de sepsis se investigan hemocultivos y urocultivos y marcadores de inflamación. [[K7 s. 1258]] Si se considera una causa cardiorrenal, se estudian la troponina, la CK-MB, el NT-proBNP y la imagen cardiaca. [[K7 s. 1258]]']
])}</section>

<section class="wrap blk ders-sec" id="kl11a-evre"><h2>Estadificación según el cambio de creatinina y la diuresis</h2>
<p class="intro">KDIGO combina los sistemas RIFLE y AKIN y evalúa el cambio de la creatinina en un intervalo de tiempo determinado. [[K7 s. 1259]]</p>
${sekil('evre','Estadio KDIGO: aumento de creatinina y duración de la oliguria','Modifique el cociente de creatinina, la diuresis y su duración; se aplica el estadio más alto obtenido con los dos criterios. [[K7 s. 1262]]')}
${sekil('idrarolcer','Medición horaria de la diuresis y sistema de drenaje cerrado','Cámara de medición cerrada y sistema colector en el que se vigila la diuresis horaria para la estadificación de la LRA. [[K7 s. 1262]]')}
<p>Según KDIGO, el diagnóstico se apoya en un aumento de la creatinina de al menos 0,3 mg/dL en 48 h o en un ascenso conocido o presunto hasta al menos 1,5 veces el valor basal en los 7 días previos. [[K7 s. 1259–1262]] La tabla da también, para la definición de KDIGO, un aumento absoluto ≥26 µmol/L. [[K7 s. 1262]] En la definición de AKIN, la ventana es de 48 h tanto para el aumento absoluto (≥0,3 mg/dL, ≥26,4 µmol/L) como para el relativo (≥50%). [[K7 s. 1262]]</p>
${liste([
['Estadio I · RIFLE riesgo','En RIFLE, la creatinina se multiplica por 1,5–2 respecto al valor basal o la tasa de filtración glomerular (TFG) cae >25%. [[K7 s. 1262]] Para AKIN, el aumento es ≥26 µmol/L o el nivel es 1,5–2 veces el basal. [[K7 s. 1262]] El criterio KDIGO del estadio I es un aumento ≥26,5 µmol/L en 48 h o 1,5–1,9 veces el valor basal. [[K7 s. 1262]] En los tres sistemas, una diuresis <0,5 mL/kg/h durante más de 6 h cumple este estadio. [[K7 s. 1262]]'],
['Estadio II · RIFLE lesión','En RIFLE y AKIN, la creatinina supera 2 veces el valor basal y llega hasta 3 veces. [[K7 s. 1262]] RIFLE admite además una caída de la TFG >50%. [[K7 s. 1262]] Para KDIGO, la creatinina es 2,0–2,9 veces el valor basal; el criterio de diuresis común es <0,5 mL/kg/h durante más de 12 h. [[K7 s. 1262]]'],
['Estadio III · RIFLE fallo','En RIFLE y AKIN, la creatinina supera 3 veces el valor basal o llega a ≥354 µmol/L con un aumento agudo de al menos 44 µmol/L. [[K7 s. 1262]] En RIFLE basta una caída de la TFG >75%, y en AKIN basta iniciar la terapia de reemplazo renal, con independencia del estadio previo. [[K7 s. 1262]] En KDIGO, este estadio se cumple si la creatinina alcanza 3 veces el valor basal, asciende a ≥353,6 µmol/L o se inicia la terapia de reemplazo renal con independencia de la creatinina. [[K7 s. 1262]] El criterio de diuresis común es una diuresis <0,3 mL/kg/h durante al menos 24 h o 12 h de anuria. [[K7 s. 1262]]'],
['Duración en RIFLE','La categoría de pérdida corresponde a la ausencia total de función renal durante más de 4 semanas. [[K7 s. 1262]] En la categoría terminal, la enfermedad dura más de 3 meses. [[K7 s. 1262]]']
])}
<p>La creatinina y el volumen de orina evalúan la función excretora del riñón, no sus funciones endocrina, metabólica e inmunológica. [[K7 s. 1259]] Algunos de los marcadores que se investigan en plasma y orina están disponibles comercialmente y pueden contribuir al diagnóstico, la estadificación o el pronóstico. [[K7 s. 1259]]</p>
${liste([
['Función glomerular','La creatinina, la cistatina C y la hepcidina se encuentran en este grupo. [[K7 s. 1264]]'],
['Función o lesión tubular','El libro muestra AAP, ALP, α-GST, n-GST, γ-GT, hepcidina, IGFBP-7, KIM-1, L-FABP, microglobulinas α₁ y β₂, microARN, NAG, netrina-1, NGAL, RBP y TIMP-2. [[K7 s. 1264]] AAP significa alanina aminopeptidasa; ALP, fosfatasa alcalina; KIM-1, molécula de lesión renal-1; y RBP, proteína transportadora de retinol. [[K7 s. 1264]]'],
['Inflamación y reparación','La calprotectina, la IL-18, el factor de crecimiento de hepatocitos y la proencefalina están entre los marcadores de estos procesos. [[K7 s. 1264]]']
])}
</section>
<section class="wrap blk ders-sec" id="kl11a-kan"><h2>¿Responden la urea, la creatinina y el aclaramiento a la misma pregunta?</h2>
<p class="intro">La creatinina sérica informa sobre la filtración cuando la producción y la distribución están en equilibrio; en el paciente crítico, una única medición puede inducir a error. [[K7 s. 1265]]</p>
${sekil('egri','¿Cómo cambia la TFG si la creatinina se duplica?','La curva muestra la relación inversa entre dos estados de equilibrio con producción constante: cada duplicación indica que la TFG se reduce a la mitad. [[K7 s. 1265–1266]]')}
<h3>Nitrógeno ureico en sangre (BUN)</h3>
<p>El amoníaco liberado durante la desaminación de los aminoácidos se convierte en urea principalmente en el hígado, lo que evita que alcance niveles tóxicos. [[K7 s. 1264]] La reacción resumida del libro es 2 NH₃ + CO₂ → H₂N–CO–NH₂ + H₂O. [[K7 s. 1264]]</p>
${liste([
['Producción y eliminación','El BUN aumenta al crecer el catabolismo proteico y disminuye al aumentar la filtración glomerular. [[K7 s. 1265]] Por ello, por sí solo no refleja de forma fiable la TFG salvo que el catabolismo sea normal y estable. [[K7 s. 1265]] El 40–50% de la urea filtrada se reabsorbe pasivamente en los túbulos, y esta proporción aumenta en la hipovolemia. [[K7 s. 1265]]'],
['Interpretación del nivel','El BUN normal es de 10–20 mg/dL, y puede ser menor en el ayuno y en la hepatopatía. [[K7 s. 1265]] Un valor alto puede deberse a una TFG baja o a una mayor degradación de proteínas. [[K7 s. 1265]] El traumatismo, la sepsis, la degradación de sangre en el tubo digestivo o en un hematoma grande y una dieta rica en proteínas pueden elevar el BUN. [[K7 s. 1265]] Un BUN >50 mg/dL suele acompañar a la disfunción renal. [[K7 s. 1265]]'],
['Cociente BUN/creatinina','Si la perfusión disminuye o se obstruyen las vías urinarias, el flujo tubular puede enlentecerse. [[K7 s. 1267]] Mientras aumenta la reabsorción de urea, la eliminación de creatinina no cambia por este mecanismo, y el cociente supera 10:1. [[K7 s. 1267]] Puede verse >15:1 en la pérdida de volumen, en estados edematosos como la insuficiencia cardiaca congestiva, la cirrosis o el síndrome nefrótico y en la uropatía obstructiva. [[K7 s. 1267]] El aumento del catabolismo proteico también puede elevar el cociente. [[K7 s. 1267]]']
])}
<h3>Producción de creatinina y momento de la medición</h3>
<p>La creatina, producto del metabolismo muscular, se convierte en creatinina sin necesidad de enzimas. [[K7 s. 1265]] La producción diaria es relativamente constante en la mayoría de las personas y depende de la masa muscular; en promedio es de 20–25 mg/kg en los varones y de 15–20 mg/kg en las mujeres. [[K7 s. 1265]] La creatinina se filtra en el glomérulo, sufre una pequeña secreción tubular y no se reabsorbe. [[K7 s. 1265]]</p>
<p>En el paciente ambulatorio con masa muscular estable, la creatinina sérica suele dar información fiable sobre la TFG. [[K7 s. 1265]] El intervalo normal es de 0,8–1,3 mg/dL en los varones y de 0,6–1 mg/dL en las mujeres. [[K7 s. 1266]] Cuando la TFG cambia de forma aguda, la creatinina tarda 48–72 h en alcanzar el nuevo equilibrio. [[K7 s. 1266]]</p>
${liste([
['Más alta de lo esperado','El consumo de carne, la rabdomiólisis, la pérdida de filtración por LRA o la menor secreción tubular por trimetoprima y cimetidina pueden causar una elevación aguda. [[K7 s. 1263]] La complexión musculosa y la enfermedad renal crónica pueden elevar el valor basal; el libro también asocia el origen afrocaribeño con una producción elevada. [[K7 s. 1263]]'],
['Más baja de lo esperado','En la sepsis la producción puede disminuir, y una sobrecarga aguda de líquidos o el edema de la cirrosis, el síndrome nefrótico y la insuficiencia cardiaca pueden aumentar el volumen de distribución y enmascarar la elevación. [[K7 s. 1263]] Una dieta baja en proteínas y carne cocinada puede reducir el valor basal. [[K7 s. 1263]] En las mujeres, la edad avanzada, la pérdida muscular, la amputación, la malnutrición y la enfermedad crítica, la baja masa muscular puede reducir la producción. [[K7 s. 1263]]'],
['Interferencia en la medición','En el método de Jaffé, la hiperglucemia, la cetoacidosis diabética, la centrifugación tardía, la hemólisis y la proteína total alta pueden dar un valor falsamente elevado. [[K7 s. 1263]] En el método enzimático, la proteína total alta y la lidocaína pueden actuar en el mismo sentido. [[K7 s. 1263]] La hiperbilirrubinemia puede causar un valor falsamente bajo con ambos métodos, y la hemólisis con el método enzimático. [[K7 s. 1263]]']
])}
<p>En la mayoría de las personas, después de los 20 años la TFG disminuye aproximadamente un 5% por década y la masa muscular también baja, de modo que la creatinina puede mantenerse relativamente normal. [[K7 s. 1266]] Como la producción diaria puede descender hasta 10 mg/kg, en el paciente anciano un pequeño aumento de creatinina puede reflejar un gran cambio de la TFG. [[K7 s. 1266]]</p>
<h3>Aclaramiento de creatinina estimado y medido</h3>
<p>Aclaramiento estimado en el varón (mL/min) = [(140 − edad) × masa corporal magra (kg)] / [72 × creatinina plasmática (mg/dL)]. [[K7 s. 1266]] Para tener en cuenta la menor masa muscular de la mujer, el libro multiplica el resultado por 0,85. [[K7 s. 1266]]</p>
<p>Según el libro, la forma más exacta de evaluar la TFG en la clínica es medir el aclaramiento de creatinina. [[K7 s. 1267]] En lugar de la recogida habitual de 24 h, una medición de 2 h, más fácil de realizar, también puede ofrecer una exactitud razonable. [[K7 s. 1267]]</p>
${liste([
['Reserva normal y reducida','En la tabla de función glomerular del libro, el aclaramiento normal es de 100–120 mL/min y la reserva reducida, de 60–100 mL/min. [[K7 s. 1260]]'],
['Disfunción','40–60 mL/min se asocia con una disfunción leve y 25–40 mL/min con una disfunción moderada; en el segundo grupo casi siempre hay síntomas. [[K7 s. 1267]]'],
['Insuficiencia y fase terminal','<25 mL/min indica insuficiencia manifiesta; en la insuficiencia crónica, <10 mL/min es la categoría terminal. [[K7 s. 1260]]']
])}
<p>A medida que avanza la enfermedad aumenta la secreción de creatinina en el túbulo proximal, y el aclaramiento medido sobreestima cada vez más la TFG real. [[K7 s. 1267]] La hiperfiltración en las nefronas restantes y el aumento de la presión de filtración glomerular pueden preservar relativamente la TFG. [[K7 s. 1267]] Por ello, busque también hipertensión, proteinuria y un sedimento anormal. [[K7 s. 1267]]</p>
<a href="#/dersler/fizyoloji/68">Fisiología 68 · Filtración y reabsorción renal</a></section>

<section class="wrap blk ders-sec" id="kl11a-idrar"><h2>¿Qué se busca en la muestra de orina?</h2>
<p class="intro">Aunque su utilidad en el cribado general y su coste-efectividad son discutibles, el análisis de orina de rutina puede dar pistas sobre trastornos tubulares y enfermedades extrarrenales. [[K7 s. 1267–1268]]</p>
${sekil('sediment','Hematíes libres y cilindros eritrocitarios en el sedimento','El cilindro eritrocitario puede sugerir glomerulonefritis. [[K7 s. 1261]]')}
${liste([
['pH','El pH urinario cobra sentido junto con el pH arterial. [[K7 s. 1268]] Un pH urinario >7,0 a pesar de una acidosis sistémica sugiere acidosis tubular renal. [[K7 s. 1268]]'],
['Densidad urinaria','Una densidad de 1,010 suele corresponder a una osmolalidad urinaria de 290 mOsm/kg. [[K7 s. 1268]] Tras el ayuno nocturno, >1,018 respalda una capacidad de concentración adecuada. [[K7 s. 1268]] Una densidad baja con osmolalidad plasmática alta es compatible con diabetes insípida. [[K7 s. 1268]]'],
['Glucosa, proteínas y bilirrubina','La hiperglucemia, la disminución del umbral tubular de glucosa (normalmente 180 mg/dL) o el uso de un inhibidor de SGLT2 en la diabetes de tipo 2 pueden causar glucosuria. [[K7 s. 1268]] Si se detecta proteinuria, se recoge la orina de 24 h; una excreción diaria de proteínas superior a 150 mg es significativa. [[K7 s. 1268]] El aumento de bilirrubina en orina se observa en la obstrucción de las vías biliares. [[K7 s. 1268]]'],
['Sedimento','Los hematíes pueden indicar hemorragia por tumor, cálculo, infección, coagulopatía o traumatismo; una causa traumática frecuente es el sondaje urinario. [[K7 s. 1268]] La asociación de leucocitos y bacterias suele acompañar a una infección, mientras que los cilindros tubulares sugieren enfermedad a nivel de la nefrona. [[K7 s. 1268]] Los cristales pueden indicar un trastorno del metabolismo del ácido oxálico, el ácido úrico o la cistina. [[K7 s. 1268]]']
])}
<h3>Al elegir el siguiente estudio</h3>
${liste([
['Pruebas de fácil acceso','La creatinina sérica y el BUN son baratos, pero no específicos del riñón. [[K7 s. 1261]] La creatinina se eleva tarde y se ve influida por la masa muscular, los fármacos, el método de laboratorio y el estado de hidratación, mientras que el BUN se ve afectado por la hepatopatía, la hemorragia digestiva y la hipovolemia. [[K7 s. 1261]] La excreción fraccionada de sodio también es barata y accesible, pero la enfermedad renal crónica y el uso de diuréticos dificultan su interpretación. [[K7 s. 1261]]'],
['Microscopía o histología','La microscopía de orina no es invasiva y es barata; su rendimiento diagnóstico depende de la formación y la experiencia de quien la examina. [[K7 s. 1261]] La biopsia puede mostrar la causa de la lesión y el grado de los cambios crónicos, pero es un procedimiento invasivo que exige experiencia y conlleva riesgo de hemorragia. [[K7 s. 1261]]'],
['Métodos de diagnóstico precoz','Los nuevos marcadores pueden contribuir al diagnóstico y al pronóstico antes de que suba la creatinina, pero su coste y otras variables que influyen en el resultado limitan su uso. [[K7 s. 1261]] La medición de la TFG en tiempo real ofrece la posibilidad de un diagnóstico precoz, pero el libro señala que estas técnicas aún no han entrado en la práctica clínica, son caras y exigen formación. [[K7 s. 1261]]']
])}</section>
<section class="wrap blk ders-sec" id="kl11a-ilac"><h2>¿Por qué se prolonga el efecto de los fármacos intravenosos?</h2>
<p class="intro">Con excepción de los anestésicos volátiles, la mayoría de los fármacos de uso frecuente se eliminan, al menos en parte, por el riñón, y puede ser necesario modificar la dosis para evitar la acumulación del fármaco original o de un metabolito activo. [[K7 s. 1268]]</p>
${sekil('opioid','Degradación hepática, eliminación renal: ¿qué metabolito se acumula?','Que un opioide se metabolice en el hígado no hace innecesaria la eliminación renal de sus productos activos. [[K7 s. 1270]]')}
<p>En la LRA, la menor unión a proteínas, el mayor paso al cerebro por la alteración de la barrera hematoencefálica o el sinergismo con toxinas acumuladas pueden potenciar el efecto anestésico. [[K7 s. 1268–1269]]</p>
${liste([
['Propofol y etomidato','La disfunción renal modifica muy poco la farmacocinética de ambos fármacos. [[K7 s. 1269]] No obstante, en la hipoalbuminemia puede disminuir la unión del etomidato a proteínas y su efecto farmacológico puede intensificarse. [[K7 s. 1269]]'],
['Barbitúricos','Aunque el perfil farmacocinético parezca inalterado, la sensibilidad en la inducción suele aumentar. [[K7 s. 1269]] La menor unión a proteínas puede aumentar el fármaco libre circulante, y la acidosis puede acelerar la entrada al cerebro al aumentar la fracción no ionizada. [[K7 s. 1269]]'],
['Ketamina','La enfermedad renal modifica muy poco la farmacocinética del fármaco original. [[K7 s. 1269]] Algunos metabolitos activos formados en el hígado se eliminan por el riñón, por lo que pueden acumularse en la insuficiencia renal. [[K7 s. 1269]]'],
['Benzodiazepinas','Se metabolizan y conjugan en el hígado antes de eliminarse por la orina. [[K7 s. 1269]] Como se unen en gran medida a proteínas, la sensibilidad puede aumentar en la hipoalbuminemia. [[K7 s. 1269]] El diazepam y el midazolam se administran con cuidado por la posible acumulación de metabolitos activos. [[K7 s. 1269]]'],
['Opioides','El hígado es el órgano principal en el metabolismo de la morfina, la petidina, el fentanilo, el sufentanilo y el alfentanilo, y parte de los metabolitos se elimina por la orina. [[K7 s. 1270]] La acumulación de morfina-6-glucurónido y norpetidina puede prolongar la depresión respiratoria, y la norpetidina también puede aumentar el riesgo de convulsiones. [[K7 s. 1270]] Con el fentanilo, el sufentanilo y el alfentanilo no suele observarse una acumulación relevante de metabolitos activos. [[K7 s. 1270]]'],
['Remifentanilo y opioides de acción mixta','El remifentanilo sufre una rápida hidrólisis de ésteres en sangre y su farmacocinética no se ve afectada por la función renal. [[K7 s. 1270]] La farmacocinética del butorfanol, la nalbufina y la buprenorfina tampoco cambia en la insuficiencia renal. [[K7 s. 1270]]'],
['Anticolinérgicos','La atropina y el glicopirrolato por lo general pueden usarse con seguridad en dosis de premedicación. [[K7 s. 1270]] Como hasta el 50% de ellos y de sus metabolitos activos se elimina normalmente por la orina, es posible la acumulación con dosis repetidas. [[K7 s. 1270]] La eliminación de la escopolamina depende menos del riñón, pero sus efectos centrales pueden intensificarse. [[K7 s. 1270]]'],
['Fenotiazinas y droperidol','La mayoría de las fenotiazinas, incluida la prometazina, se transforman en el hígado en productos inactivos. [[K7 s. 1270]] Aunque la farmacocinética no cambie de forma notable, los efectos sistémicos de la enfermedad renal pueden potenciar la depresión central de las fenotiazinas. [[K7 s. 1270]] La eliminación del droperidol puede depender en parte del riñón. [[K7 s. 1270]]'],
['Supresión ácida y antieméticos','Todos los antagonistas de los receptores H₂ dependen de la eliminación renal y sus dosis se reducen; los inhibidores de la bomba de protones no requieren reducción de dosis. [[K7 s. 1270]] Parte de la metoclopramida se elimina sin cambios por la orina y se acumula en la insuficiencia renal. [[K7 s. 1270]] Aunque hasta el 50% del dolasetrón se elimina por la orina, no se recomienda ajustar la dosis de los antagonistas 5-HT₃ en la enfermedad renal. [[K7 s. 1270]]']
])}<a href="#/dersler/farmakoloji/10b">Farmacología 10b · Otros opioides y antagonistas de los opioides</a></section>

<section class="wrap blk ders-sec" id="kl11a-gaz"><h2>¿Qué cambia la anemia en la anestesia inhalatoria?</h2>
<p class="intro">La eliminación de los anestésicos volátiles no depende del riñón y sus efectos directos sobre el flujo sanguíneo renal son escasos. [[K7 s. 1271]]</p>
${sekil('gaz','Captación del agente volátil y oxígeno disuelto en la anemia grave','Cuando baja la hemoglobina, el contenido de oxígeno y el reparto sangre/gas del agente volátil plantean preguntas distintas. [[K7 s. 1271]]')}
${liste([
['Captación de los agentes volátiles','En la disfunción renal leve o moderada, la captación y la distribución no cambian. [[K7 s. 1271]] En la insuficiencia crónica con hemoglobina <5 g/dL, la inducción y el despertar pueden acelerarse, probablemente por la reducción del coeficiente de reparto sangre/gas. [[K7 s. 1271]] En las intervenciones largas, algunos clínicos evitan el sevoflurano y los flujos de gas inferiores a 2 L/min. [[K7 s. 1271]]'],
['Óxido nitroso y oxígeno','En la enfermedad renal terminal y la anemia grave, algunos clínicos limitan o evitan el óxido nitroso o el aire para mantener la FiO₂ ≥50%. [[K7 s. 1271]] Cuando la hemoglobina es <7 g/dL, incluso un pequeño aumento del oxígeno disuelto puede representar una parte significativa de la diferencia arteriovenosa de oxígeno. [[K7 s. 1271]]'],
['Ventilación y circulación','En la anestesia general con insuficiencia renal debe considerarse la ventilación controlada. [[K7 s. 1257]] Una ventilación espontánea o asistida insuficiente puede agravar la acidemia existente con hipercapnia progresiva y acidosis respiratoria, deprimir la circulación y elevar el potasio a un nivel peligroso. [[K7 s. 1257]]'],
['Antes de la inducción','En la fase terminal, la sobrecarga de líquido extracelular por retención de sodio, sumada a la carga que la anemia y la hipertensión imponen al corazón, aumenta la tendencia a la insuficiencia cardiaca y al edema pulmonar. [[K7 s. 1256]] La neuropatía autónoma que acompaña a la enfermedad renal puede retrasar el vaciamiento gástrico y predisponer a la aspiración perioperatoria. [[K7 s. 1257]]']
])}</section>

<section class="wrap blk ders-sec" id="kl11a-blok"><h2>Elegir el relajante muscular y el agente de reversión</h2>
<p class="intro">En la insuficiencia renal, la decisión sobre la succinilcolina la determina el potasio en el momento de la inducción. [[K7 s. 1271]]</p>
${sekil('potasyum','Decisión sobre la succinilcolina: el potasio en la inducción','Si el potasio está alto o se desconoce, el libro recomienda evitar la succinilcolina. [[K7 s. 1271]]')}
<p>Si no hay hiperpotasemia, la succinilcolina puede usarse con seguridad. [[K7 s. 1271]] Tras la diálisis, en el paciente urémico puede hallarse colinesterasa plasmática baja, pero la prolongación marcada del bloqueo es rara. [[K7 s. 1271]]</p>
${liste([
['Cisatracurio y atracurio','El libro describe para estos dos agentes la hidrólisis de ésteres en el plasma y la eliminación de Hofmann, que no requiere enzimas. [[K7 s. 1272]] Con frecuencia se prefieren, sobre todo en pacientes con insuficiencia renal en quienes la monitorización neuromuscular es difícil o imposible. [[K7 s. 1272]]'],
['Vecuronio y rocuronio','El vecuronio se elimina sobre todo por el hígado, y hasta el 20% se excreta por la orina. [[K7 s. 1272]] En dosis >0,1 mg/kg, su efecto solo se prolonga de forma limitada en la enfermedad renal. [[K7 s. 1272]] El rocuronio también se elimina sobre todo por el hígado, pero se ha descrito una prolongación del efecto en la enfermedad renal grave. [[K7 s. 1272]] Ambos pueden usarse en la enfermedad grave, por lo general con pocos problemas, con una monitorización neuromuscular adecuada. [[K7 s. 1272]]'],
['d-tubocurarina','Se elimina por la bilis y el riñón; normalmente el 40–60% de la dosis aparece en la orina. [[K7 s. 1272]] Cuando disminuye la función renal, el efecto de las dosis sucesivas se prolonga progresivamente, por lo que el mantenimiento exige dosis menores e intervalos más largos. [[K7 s. 1272]]'],
['Pancuronio','Se elimina sobre todo por el riñón (60–90%) y en el hígado se forman intermediarios menos activos. [[K7 s. 1272]] El libro también da la eliminación renal (60–80%) como la vía principal que determina la semivida de eliminación, y recomienda una monitorización neuromuscular estrecha durante su uso. [[K7 s. 1272]]'],
['Reversión con anticolinesterásicos','El edrofonio, la neostigmina y la piridostigmina se eliminan principalmente por el riñón. [[K7 s. 1272]] Como su semivida se prolonga al menos tanto como la de los relajantes, la reversión insuficiente suele deberse a otras causas. [[K7 s. 1272–1273]] La reaparición del bloqueo por finalización temprana del efecto del antagonista es poco probable. [[K7 s. 1273]]'],
['Sugammadex','Encapsula el rocuronio o el vecuronio, de estructura esteroidea; con función renal normal, el complejo se elimina por el riñón de forma rápida y completa, sin metabolizarse. [[K7 s. 1273]] Los primeros estudios sugieren que, al disminuir la función renal, el inicio de la reversión puede retrasarse y el complejo puede permanecer en el plasma durante días. [[K7 s. 1273]] Por los posibles riesgos de una exposición prolongada, el libro no recomienda el sugammadex si el aclaramiento de creatinina es <30 mL/min o si el paciente recibe terapia de reemplazo renal. [[K7 s. 1273]]']
])}<a href="#/dersler/farmakoloji/12a">Farmacología 12a · Unión neuromuscular y monitorización del bloqueo</a></section>
<section class="wrap blk ders-sec" id="kl11a-p1"><h2>Part I · Verdadero / falso</h2><p>Evalúe cada afirmación de forma independiente.</p>
<div data-viz="mtf" data-q="kl11a-1"></div><div data-viz="mtf" data-q="kl11a-2"></div><div data-viz="mtf" data-q="kl11a-3"></div></section>
<section class="wrap blk ders-sec" id="kl11a-p2"><h2>Part II · SOE 3 · Anestesia clínica</h2>
<div class="card soe-soru"><h3>Apertura del examen oral</h3><p>Se encuentra con un único resultado de creatinina en un paciente con la función renal disminuida que se evalúa para una reconstrucción aórtica. ¿Cómo evaluaría la reserva renal y en qué hallazgos basaría su plan de inducción y bloqueo neuromuscular? [[K7 s. 1257–1259]]</p></div>
<ol class="iskelet"><li>Valoro conjuntamente la creatinina previa, la velocidad del cambio y la cantidad y duración de la diuresis. [[K7 s. 1259–1262]]</li>
<li>Busco hipovolemia, exposición a nefrotoxinas y obstrucción, e interpreto el sedimento y la ecografía junto con los hallazgos clínicos. [[K7 s. 1257–1258]]</li>
<li>Tengo en cuenta la masa muscular y el estado de hidratación. Ante un cambio agudo, señalo las limitaciones de la medición sin esperar a que la creatinina alcance el equilibrio. [[K7 s. 1263–1266]]</li>
<li>En la hipoalbuminemia considero el efecto del etomidato libre y, al elegir el opioide, los metabolitos activos de la morfina y la petidina. [[K7 s. 1269–1270]]</li>
<li>En la inducción compruebo el potasio y, si está alto o es incierto, evito la succinilcolina. [[K7 s. 1271]]</li>
<li>La eliminación del relajante, la posibilidad de monitorización neuromuscular, el aclaramiento y la terapia de reemplazo renal determinan mi plan de reversión. [[K7 s. 1272–1273]]</li></ol>
<div class="note"><b>Dibuje / Explique</b><p>Coloque la creatinina en el eje horizontal y la TFG relativa en el vertical. Explique por qué, en el nuevo equilibrio en que la creatinina se duplica, la TFG se reduce a la mitad y por qué esta curva puede inducir a error en las primeras horas de un cambio agudo. [[K7 s. 1265–1266]]</p></div>
<h3>Posibles preguntas adicionales</h3><ul><li>¿Por qué puede aumentar el cociente BUN/creatinina en el paciente con edemas?</li><li>¿Cómo se refleja en el efecto de la succinilcolina la disminución de la colinesterasa tras la diálisis?</li><li>¿Qué problema de seguridad plantea el uso de sugammadex en pacientes que reciben terapia de reemplazo renal?</li></ul></section>
<section class="wrap blk ders-sec" id="kl11a-ozet"><h2>Resumen</h2><ul class="ozet">
<li>Valore el riesgo perioperatorio de LRA junto con las enfermedades actuales del paciente, su volemia, la exposición a nefrotoxinas y el tipo de intervención. [[K7 s. 1257–1258]]</li>
<li>Una medición aislada de creatinina refleja con retraso los cambios agudos. El valor basal y la duración de la diuresis orientan la estadificación. [[K7 s. 1259–1262]] [[K7 s. 1266]]</li>
<li>En la enfermedad avanzada, el aclaramiento puede sobreestimar la TFG; la proteinuria y el sedimento aportan pistas adicionales. [[K7 s. 1267]]</li>
<li>Los metabolitos de la morfina y la petidina pueden prolongar la depresión respiratoria, y la norpetidina puede aumentar el riesgo de convulsiones. [[K7 s. 1270]]</li>
<li>Si se desconoce el potasio, evite la succinilcolina; al elegir el relajante, valore si es factible la monitorización neuromuscular. [[K7 s. 1271–1272]]</li>
<li>Por la exposición, a veces prolongada, al complejo de sugammadex, el libro no recomienda su uso cuando el aclaramiento es <30 mL/min o en terapia de reemplazo renal. [[K7 s. 1273]]</li></ul>
<div data-viz="tamam" data-modul="klinik" data-bolum="11a"></div>
<nav class="ders-gec"><a href="#/dersler/klinik/10b">← Síndromes neuromusculares paraneoplásicos, distrofias musculares, miotonías y parálisis periódica</a><a href="#/dersler/klinik/11b">Siguiente: Efectos sistémicos de la insuficiencia renal aguda y crónica y preparación preoperatoria →</a></nav></section>`
  };
})();
