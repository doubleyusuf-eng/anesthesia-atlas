VERI.sorular = VERI.sorular || {};
VERI.sorular['kl11b-1'] = {
  no: 1, kok: 'Causa y evolución en la insuficiencia aguda', kagit: 'Paper B · Clínica', kaynak: '[[K7 s. 1273–1275]]',
  onermeler: [
    {t:'Una diuresis superior a 400 mL/día excluye la insuficiencia renal aguda.', d:false, n:'En la insuficiencia no oligúrica la diuresis supera esa cifra, pero la filtración y las funciones tubulares están alteradas. [[K7 s. 1274]]'},
    {t:'Si se tarda en resolver la obstrucción posrenal, puede producirse daño renal intrínseco.', d:true, n:'La insuficiencia posrenal, reversible al principio, termina afectando también al tejido renal con el tiempo. [[K7 s. 1273]]'},
    {t:'La fase diurética es típica de la insuficiencia no oligúrica.', d:false, n:'Esta fase no suele observarse en la evolución no oligúrica. [[K7 s. 1274]]'},
    {t:'En la insuficiencia aguda, el control de líquidos incluye el pesaje diario.', d:true, n:'Se recomienda controlar a diario el peso corporal y las entradas y salidas de líquidos. [[K7 s. 1274]]'},
    {t:'En la insuficiencia intrínseca, la función renal se normaliza de inmediato al aumentar la diuresis.', d:false, n:'La recuperación se extiende durante semanas y la vuelta a la normalidad puede tardar hasta un año. [[K7 s. 1274]]'}
  ]
};
VERI.sorular['kl11b-2'] = {
  no: 2, kok: 'Del hallazgo sistémico al mecanismo', kagit: 'Paper B · Clínica', kaynak: '[[K7 s. 1277–1281]]',
  onermeler: [
    {t:'La hipocalcemia puede dar síntomas cuando coexiste alcalosis.', d:true, n:'En la insuficiencia renal, sin alcalosis los síntomas por hipocalcemia son poco frecuentes. [[K7 s. 1278]]'},
    {t:'Una presión capilar pulmonar normal excluye el edema pulmonar.', d:false, n:'El aumento de la permeabilidad alveolocapilar puede causar edema incluso con presión capilar normal. [[K7 s. 1280]]'},
    {t:'La menor adhesión plaquetaria contribuye a la tendencia hemorrágica.', d:true, n:'En la mayoría de los pacientes disminuye la capacidad de adhesión y agregación de las plaquetas. [[K7 s. 1279]]'},
    {t:'El retraso del vaciamiento gástrico por neuropatía autonómica puede aumentar el riesgo de aspiración.', d:true, n:'En la uremia, el retraso del vaciamiento gástrico es uno de los hallazgos digestivos relevantes para valorar el riesgo de aspiración. [[K7 s. 1280]]'},
    {t:'Los signos neurológicos focales transitorios tras una diálisis agresiva pueden asociarse a edema cerebral.', d:true, n:'En el síndrome de desequilibrio de la diálisis, el edema cerebral puede causar alteración de la consciencia y signos focales. [[K7 s. 1277]]'}
  ]
};
VERI.sorular['kl11b-3'] = {
  no: 3, kok: 'Diálisis y evaluación preoperatoria', kagit: 'Paper B · Clínica', kaynak: '[[K7 s. 1281–1284]]',
  onermeler: [
    {t:'Justo después de la diálisis se espera hipervolemia relativa.', d:false, n:'Tras la extracción de líquido, los pacientes suelen estar relativamente hipovolémicos. [[K7 s. 1282]]'},
    {t:'La ausencia de roce pericárdico excluye el derrame.', d:false, n:'Puede no haber roce a pesar del derrame, y el líquido puede evaluarse con ecocardiografía. [[K7 s. 1282]]'},
    {t:'Los síntomas digestivos refractarios al tratamiento pueden ser una indicación de reemplazo renal.', d:true, n:'El libro incluye los síntomas digestivos refractarios entre las indicaciones de reemplazo renal. [[K7 s. 1281]]'},
    {t:'Si el paciente no tolera la hemodiálisis intermitente por inestabilidad hemodinámica, puede utilizarse la terapia de reemplazo renal continua.', d:true, n:'En esta situación suele preferirse la terapia de reemplazo renal continua. [[K7 s. 1281]]'},
    {t:'En un paciente despierto y estable puede administrarse una benzodiazepina a dosis reducida si es necesario.', d:true, n:'Si se necesita una benzodiazepina en la premedicación, puede considerarse una dosis reducida con el paciente estable y despierto. [[K7 s. 1284]]'}
  ]
};

// Her dalın açıklaması etkileşim kurulmadan önce de okunabilir.
const KL11B_DALLAR = {
  neden: [
    ['Prerrenal','Disminuye la perfusión renal','Insuficiencia prerrenal','Optimizar GC y flujo renal','La disminución brusca de la sangre que llega al riñón causa insuficiencia prerrenal. [[K7 s. 1273]] En la fase precoz, corregir la causa puede restablecer la función; si se retrasa, se desarrolla daño intrínseco. [[K7 s. 1273–1275]]'],
    ['Intrínseca','Se afecta el tejido renal','Enfermedad, isquemia o toxina','Buscar nefrotoxinas','La enfermedad renal subyacente, la isquemia y las nefrotoxinas son las causas principales de la insuficiencia intrínseca. [[K7 s. 1273]] Además de los fármacos prescritos, pregunte por las sustancias que el paciente toma por iniciativa propia y suspenda las posibles nefrotoxinas. [[K7 s. 1274]]'],
    ['Posrenal','Se afecta el sistema colector','Se altera el flujo de orina','Corregir la causa pronto','La obstrucción o la pérdida de integridad del sistema colector causa insuficiencia posrenal. [[K7 s. 1273]] Ante la sospecha de obstrucción, la ecografía, que también puede realizarse a pie de cama, permite una evaluación rápida y no invasiva. [[K7 s. 1275]]']
  ],
  seyir: [
    ['Oliguria','Insuficiencia intrínseca','Oliguria en la mayoría de los adultos','Duración típica de unas 2 semanas','En los adultos, el primer signo suele ser la oliguria. [[K7 s. 1273]] En la insuficiencia aguda intrínseca la duración varía de un paciente a otro, pero la fase oligúrica dura típicamente dos semanas. [[K7 s. 1274]]'],
    ['Diuresis','Sigue a la fase oligúrica','La diuresis aumenta gradualmente','Vigilar pérdidas de volumen','En la fase diurética la diuresis puede alcanzar valores muy altos. [[K7 s. 1274]] Si las pérdidas no se reponen adecuadamente, el volumen intravascular puede disminuir. [[K7 s. 1280]]'],
    ['Recuperación','Mejoría en semanas','La vuelta a la normalidad puede tardar 1 año','Puede desarrollarse enfermedad crónica','El aumento de la diuresis y la recuperación completa de la función pueden no coincidir en el tiempo, y tras el episodio agudo es frecuente la enfermedad renal crónica. [[K7 s. 1274]]']
  ],
  diyaliz: [
    ['Hipotensión','Vasodilatación por el dializado','Extracción rápida de líquido','Baja la presión','Además del efecto vasodilatador del dializado y de la extracción rápida de líquido, la neuropatía autonómica contribuye a la hipotensión durante la diálisis. [[K7 s. 1277]]'],
    ['Hipoxemia','Contacto leucocito–membrana','Deterioro de la función pulmonar','Hipoxemia','La interacción de los leucocitos con la membrana de diálisis puede causar neutropenia transitoria y disfunción pulmonar mediada por leucocitos. [[K7 s. 1277]]'],
    ['Desequilibrio','Sobre todo con diálisis agresiva','Edema cerebral','Alteración de la consciencia, signos focales','Si tras una diálisis agresiva aparecen juntos un cambio transitorio del estado mental y un déficit neurológico focal, debe pensarse en el síndrome de desequilibrio de la diálisis. [[K7 s. 1277]]']
  ],
  metabolik: [
    ['Potasio','Aclaramiento de creatinina <5 mL/min','Acumulación de potasio','Puede poner en peligro la vida','La hiperpotasemia suele aparecer cuando el aclaramiento de creatinina desciende por debajo de 5 mL/min. [[K7 s. 1278]] Si la carga aumenta por traumatismo, hemólisis, infección o aporte externo de potasio, puede desarrollarse rápidamente incluso con un aclaramiento mayor. [[K7 s. 1278]]'],
    ['Calcio','Disminuye la síntesis de vitamina D activa','Disminuye la absorción intestinal','Hipocalcemia','A la menor síntesis renal de 1,25-dihidroxicolecalciferol se suman la resistencia a la parathormona y el depósito de calcio en el hueso asociado a la hiperfosfatemia. [[K7 s. 1278]] Salvo que coexista alcalosis, la hipocalcemia rara vez da síntomas. [[K7 s. 1278]]'],
    ['Agua y sodio','Retención de agua','Exceso de agua respecto al sodio','La hiponatremia puede agravarse','La retención de agua puede agravar la hiponatremia, mientras que la de sodio aumenta el volumen del líquido extracelular. [[K7 s. 1278]] La hipernatremia y la hipopotasemia son complicaciones poco frecuentes de la insuficiencia renal. [[K7 s. 1278]]']
  ],
  organ: [
    ['Anemia','Disminuye la capacidad de transporte de oxígeno','Aumenta el GC','Aporte de O₂ conservado','En la anemia, aumenta el gasto cardiaco para mantener el aporte de oxígeno. [[K7 s. 1279]] El aumento de 2,3-difosfoglicerato en el eritrocito facilita la cesión de oxígeno a los tejidos, y la acidosis metabólica desplaza la curva de disociación hacia la derecha. [[K7 s. 1279]]'],
    ['Sobrecarga de volumen','Se retienen sodio y líquido','Aumenta el trabajo cardiaco','Insuficiencia cardiaca y edema','Cuando a la expansión del volumen extracelular se suma la carga de la anemia y la hipertensión, aumenta la predisposición a insuficiencia cardiaca congestiva y edema pulmonar. [[K7 s. 1279]]'],
    ['Permeabilidad','Barrera alveolocapilar','Aumenta el agua intersticial','Puede empeorar la oxigenación','El edema intersticial amplía la diferencia alveoloarterial de oxígeno y predispone a la hipoxemia. [[K7 s. 1280]] En algunos pacientes, el aumento de la permeabilidad puede causar edema incluso con presión capilar pulmonar normal. [[K7 s. 1280]]']
  ],
  inceleme: [
    ['Disnea / taquipnea','Gasometría arterial','Oxigenación y ventilación','Hb y equilibrio ácido–base','Ante disnea o taquipnea, la gasometría arterial ayuda a evaluar la función respiratoria, la concentración de hemoglobina y el equilibrio ácido–base. [[K7 s. 1282]]'],
    ['Ritmo / isquemia','Electrocardiograma','Efectos electrolíticos e isquemia','Bloqueo e hipertrofia','Examine el electrocardiograma en busca de signos de hiperpotasemia e hipocalcemia, isquemia, bloqueo de la conducción e hipertrofia ventricular. [[K7 s. 1282]]'],
    ['Pericardio / ventrículo','Ecocardiografía','Movilidad de la pared e hipertrofia','Función y líquido pericárdico','La ecocardiografía muestra la función ventricular, la hipertrofia y los movimientos regionales de la pared, además del líquido pericárdico. [[K7 s. 1282]] La ausencia de roce en la auscultación no excluye el derrame. [[K7 s. 1282]]']
  ]
};

const KL11B_NAV = [
  ['neden','Causas agudas'], ['seyir','Evolución clínica'], ['diyaliz','Enfermedad crónica y diálisis'],
  ['metabolik','Metabolismo'], ['organ','Hallazgos orgánicos'], ['erisim','Reemplazo y acceso'],
  ['inceleme','Preoperatorio'], ['p1','Part I'], ['p2','Part II'], ['ozet','Resumen']
];
const KL11B_VENLER = [
  {x:235,y:273,ad:'Vena yugular interna',metin:'La vena yugular interna señalada en el panel del cuello es una de las tres venas que el libro enumera para colocar un catéter temporal de hemodiálisis. [[K7 s. 1281]]'},
  {x:125,y:399,ad:'Vena subclavia',metin:'La otra opción en la parte superior del tronco es la vena subclavia, y un catéter temporal colocado en ella también puede usarse para hemodiálisis. [[K7 s. 1281]]'},
  {x:758,y:361,ad:'Vena femoral',metin:'La vena femoral señalada en el panel derecho es la vía disponible en el miembro inferior para el acceso temporal de hemodiálisis. [[K7 s. 1281]]'}
];
const KL11B_DIPNOT = {
  neden: 'La aorta, la arteria renal, el riñón, el uréter, la vejiga y la nefrona ampliada son esquemáticos. Clasificación y abordaje: [[K7 s. 1273–1275]]',
  seyir: 'Las curvas son esquemáticas; las cifras del libro son el límite de 400 mL/día, la oliguria de unas 2 semanas y una recuperación que puede tardar hasta 1 año. [[K7 s. 1274]]',
  diyaliz: 'El corte del dializador de fibras huecas y los dibujos de tejidos son esquemáticos. Los hallazgos transitorios se resuelven en las horas siguientes al tratamiento. [[K7 s. 1277]]',
  metabolik: 'El indicador de potasio plasmático es esquemático; el límite numérico del libro es un aclaramiento de creatinina inferior a 5 mL/min. [[K7 s. 1278]]',
  organ: 'El corte del alvéolo, el intersticio y el capilar es esquemático. Anemia y circulación: [[K7 s. 1279]] Pulmón: [[K7 s. 1280]]',
  diyalizor: 'El corte anatómico del hemodializador de fibras huecas es esquemático. [[K7 s. 1277]]',
  fistul: 'El dibujo de la fístula arteriovenosa en el antebrazo y de las dos líneas de diálisis es esquemático; el libro solo menciona la creación o revisión de la fístula y la prohibición del manguito en el brazo de la fístula. [[K7 s. 1281]] [[K7 s. 1284]]',
  inceleme: 'El trazado respiratorio, el ECG y la imagen ecocardiográfica de cuatro cavidades son esquemáticos; qué debe examinarse: [[K7 s. 1280]] [[K7 s. 1282]]'
};
const KL11B_RESIM_OKUMA = {
  diyalizor: [
    ['Entrada de sangre', '', '', '', 'Entrada de sangre a las fibras del dializador. [[K7 s. 1277]]'],
    ['Fibras huecas', '', '', '', 'El contacto de los leucocitos con la membrana puede causar neutropenia transitoria. [[K7 s. 1277]]'],
    ['Compartimento del dializado', '', '', '', 'El efecto vasodilatador del dializado y la extracción rápida de líquido contribuyen a la hipotensión. [[K7 s. 1277]]']
  ],
  fistul: [
    ['Anastomosis arteriovenosa', '', '', '', 'La creación o revisión de la fístula se realiza con frecuencia con anestesia local o regional. [[K7 s. 1281]]'],
    ['Vena cefálica dilatada', '', '', '', 'En el brazo de la fístula no se mide la presión arterial con manguito por el riesgo de trombosis. [[K7 s. 1284]]']
  ]
};
const kl11bSekil = (id, baslik) => `<div class="viz kl11b-sekil"><div class="viz-head"><h3>${baslik}</h3></div>
<div data-viz="kl11b_${id}">${(KL11B_DALLAR[id] || KL11B_RESIM_OKUMA[id] || KL11B_VENLER.map(n => [n.ad, '', '', '', n.metin])).slice(0, id === 'metabolik' ? 1 : 9).map(([ad,,,,metin]) => `<p><b>${ad}</b> · ${metin}</p>`).join('')}</div>
<p class="viz-cap" aria-live="polite"></p>${KL11B_DIPNOT[id] ? `<p class="viz-foot">${KL11B_DIPNOT[id]}</p>` : ''}</div>`;
SAYFALAR['dersler/klinik/11b'] = {
  grup: 'dersler', eyebrow: 'Clínica · Capítulo 11 · Lección 11b',
  baslik: 'Efectos sistémicos de la insuficiencia renal aguda y crónica y preparación preoperatoria',
  lede: 'En la insuficiencia aguda, la causa determina el abordaje inicial. [[K7 s. 1273]] En el paciente crónico, la evaluación preoperatoria abarca conjuntamente los signos urémicos, que pueden persistir a pesar de la diálisis, y los efectos de la propia diálisis. [[K7 s. 1277–1278]] [[K7 s. 1281–1282]]',
  html: `
<nav class="wrap ders-nav" aria-label="En esta lección">${KL11B_NAV.map(([id,ad]) => `<button type="button" data-scroll="kl11b-${id}">${ad}</button>`).join('')}</nav>
<section class="wrap blk ders-sec" id="kl11b-neden"><h2>¿Dónde está el problema en la insuficiencia aguda?</h2>
<p>Cuando la función renal se deteriora rápidamente, se acumulan los residuos nitrogenados procedentes del metabolismo de proteínas y aminoácidos (azoemia). [[K7 s. 1273]] La mayoría de estos productos son tóxicos, y la menor función metabólica del riñón también puede contribuir a la disfunción multiorgánica. [[K7 s. 1273]]</p>
${kl11bSekil('neden','¿Dónde está el problema: en la perfusión, en el tejido renal o en la vía urinaria?')}
<p>En la insuficiencia prerrenal y posrenal, lo que determina la evolución es la rapidez con que se reconoce y corrige la causa. [[K7 s. 1274–1275]]</p>
<h3>Prioridades terapéuticas en la evaluación inicial</h3>
<ul><li><b>Perfusión y fármacos.</b> Corrija las causas reversibles, optimice el gasto cardiaco y el flujo sanguíneo renal, y ajuste las dosis de los fármacos que se mantienen según el aclaramiento. [[K7 s. 1274]]</li>
<li><b>Líquidos y metabolismo.</b> Registre las entradas y salidas de líquidos, pese al paciente cada día y busque y trate la hiperpotasemia, la hiponatremia, la acidosis, la hiperfosfatemia y el edema pulmonar. [[K7 s. 1274]]</li>
<li><b>Infección y nutrición.</b> Busque focos de infección y sepsis, inicie tratamiento eficaz cuando se detecten y proporcione soporte nutricional precoz. [[K7 s. 1274]]</li>
<li><b>Cuidados de soporte.</b> Mantenga el cuidado de catéteres y piel, aplique medidas para prevenir las úlceras por presión y la tromboembolia venosa profunda, y ofrezca apoyo psicológico. [[K7 s. 1274]]</li></ul></section>

<section class="wrap blk ders-sec" id="kl11b-seyir"><h2>Vigile por separado la diuresis y la función renal</h2>
<p>En la insuficiencia oligúrica y no oligúrica se alteran tanto la filtración glomerular como la función tubular. [[K7 s. 1274]]</p>
${kl11bSekil('seyir','Diuresis y TFG en la evolución oligúrica y no oligúrica')}
<p><b>En la evolución no oligúrica</b> la diuresis diaria supera los 400 mL, pero la calidad de la orina formada está alterada. [[K7 s. 1274]] La tasa de filtración glomerular (TFG) se conserva relativamente mejor, la pérdida de función suele ser más leve y a menudo no se observa una fase diurética marcada. [[K7 s. 1274]]</p>
<a href="#/dersler/fizyoloji/68">Fisiología · Filtración y reabsorción renal</a></section>

<section class="wrap blk ders-sec" id="kl11b-diyaliz"><h2>Qué cabe esperar en la enfermedad crónica y tras la diálisis</h2>
<p>Las causas frecuentes de enfermedad renal crónica (ERC) son la nefroesclerosis hipertensiva, la nefropatía diabética, la glomerulonefritis crónica y la enfermedad renal poliquística. [[K7 s. 1275]]</p>
${kl11bSekil('diyaliz','Mecanismo de los hallazgos transitorios durante la diálisis')}
<p>Los signos sistémicos no corregidos con tratamiento suelen hacerse evidentes cuando la TFG desciende por debajo de 25 mL/min. [[K7 s. 1275]] El libro indica que con una TFG inferior a 10 mL/min se necesita terapia de reemplazo renal (TRR) mediante hemodiálisis, hemofiltración o diálisis peritoneal para mantener la vida. [[K7 s. 1275]]</p>
<p>Los efectos habituales de la ERC grave suelen controlarse con TRR, y la mayoría de los pacientes en fase terminal sin trasplante reciben tratamiento tres veces por semana. [[K7 s. 1277]] Si aparecen hipotensión, neutropenia, hipoxemia y síndrome de desequilibrio, suelen ser transitorios y se resuelven en las horas siguientes al tratamiento. [[K7 s. 1277]]</p>
${kl11bSekil('diyalizor','Estructura del hemodializador y sus efectos fisiológicos')}
<h3>Complicaciones de la terapia de reemplazo renal</h3>
<ul><li><b>Sistema nervioso y circulación.</b> Pueden aparecer síndrome de desequilibrio, demencia, pérdida de volumen intravascular, hipotensión y arritmias. [[K7 s. 1277]]</li>
<li><b>Pulmón y abdomen.</b> Pueden desarrollarse hipoxemia y ascitis. [[K7 s. 1277]]</li>
<li><b>Sangre y metabolismo.</b> La terapia de reemplazo renal puede acompañarse de anemia, neutropenia transitoria y efecto anticoagulante que persiste tras el procedimiento. [[K7 s. 1277]] También pueden observarse descenso del complemento, hipopotasemia y pérdida de grandes cantidades de proteínas. [[K7 s. 1277–1278]]</li>
<li><b>Músculo, articulaciones e infección.</b> Además de osteomalacia, artropatía y miopatía, la peritonitis y la hepatitis asociada a transfusiones son complicaciones descritas. [[K7 s. 1278]]</li></ul></section>

<section class="wrap blk ders-sec" id="kl11b-metabolik"><h2>Cambios en los electrolitos, el equilibrio ácido–base y la función endocrina</h2>
<p>Al interpretar el potasio, valore conjuntamente la capacidad de excreción renal y la carga de potasio que recibe el paciente. [[K7 s. 1278]]</p>
<ul><li><b>Calcio.</b> ${KL11B_DALLAR.metabolik[1][4]}</li>
<li><b>Agua y sodio.</b> ${KL11B_DALLAR.metabolik[2][4]}</li></ul>
${kl11bSekil('metabolik','Equilibrio entre la carga de potasio y la excreción renal')}
<ul><li><b>Ácido y otros electrolitos.</b> La incapacidad de excretar los ácidos no volátiles causa acidosis metabólica con brecha aniónica aumentada. [[K7 s. 1278]] En la insuficiencia renal, los niveles de fosfato y ácido úrico suelen elevarse. [[K7 s. 1278]] Cuando se detecte magnesio elevado, pregunte por el uso de antiácidos, porque la hipermagnesemia suele ser leve salvo que el aporte aumente con preparados que contengan magnesio. [[K7 s. 1278]]</li>
<li><b>Equilibrio proteico.</b> Se pierde proteína tisular con rapidez y la hipoalbuminemia se desarrolla con facilidad. [[K7 s. 1279]] La anorexia, la restricción proteica de la dieta y la diálisis contribuyen a esta pérdida. [[K7 s. 1279]]</li>
<li><b>Glucosa y lípidos.</b> La diabetes de tipo 2 es una causa frecuente de ERC, y la intolerancia a la glucosa en la ERC suele asociarse a resistencia periférica a la insulina. [[K7 s. 1280]] El deterioro del metabolismo lipídico suele causar hipertrigliceridemia y contribuye a acelerar la aterosclerosis. [[K7 s. 1280]]</li>
<li><b>Hormonas y hueso.</b> Pueden elevarse los niveles circulantes de parathormona, insulina, glucagón, hormona del crecimiento, hormona luteinizante y prolactina, que normalmente se degradan en el riñón. [[K7 s. 1280]] El hiperparatiroidismo secundario puede causar enfermedad ósea metabólica y tendencia a las fracturas. [[K7 s. 1280]] Entre los hallazgos esqueléticos figuran la osteodistrofia y la calcificación periarticular. [[K7 s. 1276]]</li></ul></section>

<section class="wrap blk ders-sec" id="kl11b-organ"><h2>Anemia, edema y otros hallazgos orgánicos</h2>
<p>En el paciente que desarrolla edema pulmonar, tenga en cuenta, además del volumen intravascular, el trabajo cardiaco y la permeabilidad alveolocapilar. [[K7 s. 1279–1280]]</p>
${kl11bSekil('organ','Anemia, sobrecarga de volumen y permeabilidad en la unidad alveolocapilar')}
<div class="kl11b-kartlar">
<article class="card"><h3>Anemia y hemostasia</h3>
<p>En el paciente cuyo aclaramiento de creatinina cae por debajo de 30 mL/min, la anemia está presente casi siempre. [[K7 s. 1279]] El libro indica que la hemoglobina medida en este grupo suele estar en el intervalo de 6–8 g/dL. [[K7 s. 1279]] Disminuye la producción de eritropoyetina y de eritrocitos, y se acorta la vida del eritrocito. [[K7 s. 1279]] También pueden contribuir la hemorragia digestiva, la hemodilución, la supresión de la médula ósea por infecciones recurrentes y la extracción de sangre para pruebas. [[K7 s. 1279]]</p>
<p>Incluso con transfusiones puede ser difícil mantener la hemoglobina por encima de 9 g/dL; la eritropoyetina puede corregir parcialmente la anemia. [[K7 s. 1279]] Si no hay cardiopatía sintomática, la mayoría de los pacientes toleran bien la anemia. [[K7 s. 1279]]</p>
<p>La actividad del factor III plaquetario, la adhesión y la agregación suelen estar disminuidas y el tiempo de hemorragia se prolonga. [[K7 s. 1279]] En el paciente que ha recibido hemodiálisis recientemente puede persistir el efecto de la heparina, y la disfunción leucocitaria aumenta la predisposición a infecciones. [[K7 s. 1279]]</p></article>
<article class="card"><h3>Circulación y respiración</h3>
<p>La retención de sodio y la alteración del sistema renina–angiotensina causan hipertensión sistémica, y la hipertrofia del ventrículo izquierdo es frecuente. [[K7 s. 1279]] Pueden observarse calcificación vascular y aterosclerosis coronaria y periférica acelerada. [[K7 s. 1275]] [[K7 s. 1280]]</p>
<p>Las arritmias y los bloqueos de la conducción pueden asociarse a alteraciones metabólicas o al depósito de calcio en el sistema de conducción. [[K7 s. 1280]] La pericarditis urémica puede cursar sin síntomas o manifestarse con dolor torácico o taponamiento. [[K7 s. 1280]]</p>
<p>La taquipnea también puede tener una explicación metabólica. [[K7 s. 1280]] Si el paciente no recibe TRR ni bicarbonato, puede depender de un aumento de la ventilación minuto para mantener la compensación respiratoria de la acidosis metabólica. [[K7 s. 1280]] Además del edema intersticial y alveolar, también puede haber derrame pleural. [[K7 s. 1276]]</p></article>
<article class="card"><h3>Aparato digestivo e hígado</h3>
<p>En la uremia son frecuentes la anorexia, las náuseas, los vómitos y el íleo adinámico. [[K7 s. 1276]] [[K7 s. 1280]] El aumento de la secreción de ácido gástrico predispone a la úlcera péptica y a la hemorragia, y la hemorragia digestiva aparece en el 10–30% de los pacientes. [[K7 s. 1280]]</p>
<p>La neuropatía autonómica puede retrasar el vaciamiento gástrico y predisponer a la aspiración perioperatoria. [[K7 s. 1280]] Las hepatitis B y C son más frecuentes y a menudo se acompañan de disfunción hepática. [[K7 s. 1281]]</p></article>
<article class="card"><h3>Sistema nervioso y piel</h3>
<p>Los síntomas de la encefalopatía urémica suelen relacionarse con el grado de azoemia. [[K7 s. 1281]] Pueden aparecer asterixis, mioclonías, letargo, confusión, convulsiones y coma, y las fasciculaciones musculares también figuran entre los hallazgos neurológicos. [[K7 s. 1275]]</p>
<p>La neuropatía autonómica y periférica es frecuente; la afectación periférica es típicamente sensitiva y más marcada en la parte distal de los miembros inferiores. [[K7 s. 1281]] En la piel pueden observarse hiperpigmentación, equimosis y prurito. [[K7 s. 1277]]</p></article></div>
<details class="card"><summary>¿A qué medición asocia cada cifra?</summary>
<ul><li><b>Tasa de filtración glomerular.</b> El límite de 25 mL/min que da el libro para la aparición de los síntomas sistémicos y el de 10 mL/min para la dependencia del reemplazo son valores de TFG. [[K7 s. 1275]]</li>
<li><b>Aclaramiento de creatinina.</b> El valor dado para la presencia de anemia en casi todos los pacientes es inferior a 30 mL/min, y aquel en el que suele observarse hiperpotasemia es inferior a 5 mL/min. [[K7 s. 1278–1279]]</li>
<li><b>Hemoglobina.</b> Según el libro, la concentración habitual de hemoglobina en estos pacientes con anemia es de 6–8 g/dL. [[K7 s. 1279]] La decisión de transfundir antes de la cirugía se basa en valorar la anemia grave junto con el estado clínico del paciente. [[K7 s. 1282]]</li></ul></details>
<a href="#/dersler/fizyoloji/08">Fisiología · Transporte de oxígeno</a></section>

<section class="wrap blk ders-sec" id="kl11b-erisim"><h2>Necesidad de reemplazo y acceso temporal</h2>
<p>La mayoría de los pacientes con insuficiencia aguda perioperatoria están en estado crítico, han sufrido un traumatismo o una complicación médica o quirúrgica y suelen estar en estado catabólico. [[K7 s. 1281]] En el manejo perioperatorio de estos pacientes, la TRR es determinante. [[K7 s. 1281]]</p>
${kl11bSekil('erisim','Tres venas para el catéter temporal de hemodiálisis')}
<p>La hemodiálisis es más eficaz que la diálisis peritoneal y puede aplicarse mediante un catéter venoso temporal. [[K7 s. 1281]] Al elegir el método, valore si el paciente puede tolerar el tratamiento intermitente. [[K7 s. 1281]] En el paciente cuya inestabilidad hemodinámica es tan marcada que no tolera la hemodiálisis intermitente, suele emplearse la terapia de reemplazo renal continua. [[K7 s. 1281]]</p>
<h3>Agrupe las indicaciones de reemplazo</h3>
<ul><li><b>Líquidos y metabolismo.</b> La sobrecarga de líquidos, la hiperpotasemia y la acidosis grave figuran entre las indicaciones de TRR. [[K7 s. 1281]]</li>
<li><b>Hallazgos orgánicos.</b> La encefalopatía metabólica, la pericarditis, la coagulopatía y los síntomas digestivos refractarios al tratamiento pueden requerir TRR. [[K7 s. 1281]]</li>
<li><b>Toxicidad.</b> La toxicidad por fármacos también figura entre las indicaciones de reemplazo. [[K7 s. 1281]]</li></ul></section>

<section class="wrap blk ders-sec" id="kl11b-inceleme"><h2>Preparación preoperatoria</h2>
<p>En pacientes con ERC, un motivo frecuente de consulta es la creación o revisión de una fístula arteriovenosa para diálisis bajo anestesia local o regional. [[K7 s. 1281]] La diálisis suele realizarse el día de la cirugía o el día anterior, pero antes de cada intervención y técnica anestésica deben abordarse los signos urémicos corregibles. [[K7 s. 1281–1282]]</p>
${kl11bSekil('inceleme','Qué muestra cada prueba según la pregunta clínica')}
${kl11bSekil('fistul','Fístula de diálisis y líneas de canulación')}
<p><b>Estado volémico.</b> Valore conjuntamente en la anamnesis y la exploración la función cardiaca y respiratoria, la sobrecarga de líquidos y la hipovolemia. [[K7 s. 1282]] La extracción excesiva de líquido en la diálisis puede causar hipovolemia, y los pacientes suelen estar relativamente hipovolémicos justo después de la diálisis. [[K7 s. 1280]] [[K7 s. 1282]]</p>
<p>Puede ser útil comparar el peso actual con los pesos medidos antes y después de las diálisis previas. [[K7 s. 1282]] Si se sospecha sobrecarga de volumen, los datos hemodinámicos disponibles y la radiografía de tórax pueden respaldar la valoración clínica. [[K7 s. 1282]]</p>
<p><b>Sangre y bioquímica.</b> La transfusión de concentrado de hematíes antes de la cirugía suele reservarse, según la situación clínica, para la anemia grave. [[K7 s. 1282]] Sobre todo si se considera la anestesia neuroaxial, pueden ser útiles el tiempo de hemorragia y las pruebas de coagulación o el tromboelastograma. [[K7 s. 1282]]</p>
<p>Los electrolitos, el nitrógeno ureico en sangre (BUN) y la creatinina ayudan a evaluar la adecuación de la diálisis, y la medición de la glucosa ayuda a estimar las necesidades perioperatorias de insulina. [[K7 s. 1282]]</p>
<details class="card"><summary>¿Qué hallazgo cambia el plan de preparación?</summary>
<ul><li><b>Acaba de terminar la última diálisis.</b> Considere tanto la sobrecarga de líquidos como el líquido extraído con el tratamiento, y compare los hallazgos de la exploración con los registros de peso previos. [[K7 s. 1282]]</li>
<li><b>Hay tendencia hemorrágica.</b> Al trastorno de la función plaquetaria por la insuficiencia renal puede sumarse el efecto de la heparina de una hemodiálisis reciente. [[K7 s. 1279]]</li>
<li><b>Hay dolor torácico.</b> Además de la isquemia, considere la pericarditis urémica, porque este cuadro puede manifestarse con dolor torácico y a veces con taponamiento. [[K7 s. 1280]]</li>
<li><b>Hay dificultad respiratoria.</b> Al evaluar la oxigenación y la ventilación con la gasometría, tenga en cuenta también la compensación respiratoria de la acidosis metabólica. [[K7 s. 1280]] [[K7 s. 1282]]</li></ul></details>
<h3>Revise la lista de fármacos por si hay acumulación</h3>
<p>Se evitan, si es posible, los fármacos que se eliminan de forma importante por vía renal, se ajusta la dosis para reducir la toxicidad y, cuando es posible, se miden los niveles sanguíneos del fármaco. [[K7 s. 1282]]</p>
<dl class="kl11b-ilac">
<dt>Relajantes musculares y agente de reversión</dt><dd>En la lista figuran el pancuronio entre los relajantes musculares y el sugammadex entre los demás fármacos. [[K7 s. 1282]] [[K7 s. 1284]]</dd>
<dt>Anticolinérgicos y fármacos digestivos</dt><dd>Además de la atropina y el glicopirrolato, pueden acumularse la metoclopramida y, entre los antagonistas de los receptores H₂, la cimetidina y la ranitidina. [[K7 s. 1282–1283]]</dd>
<dt>Corazón y vasos</dt><dd>Preparados digitálicos, diuréticos, diltiazem y nifedipino, y entre los betabloqueantes atenolol, nadolol, pindolol y propranolol. [[K7 s. 1283]]</dd>
<dt>Antihipertensivos</dt><dd>Captopril, clonidina, enalapril, hidralazina, lisinopril y, con el uso de nitroprusiato, tiocianato. [[K7 s. 1283]]</dd>
<dt>Antiarrítmicos</dt><dd>Bretilio, disopiramida, encainida (la acumulación depende de las características genéticas), procainamida y tocainida. [[K7 s. 1283]]</dd>
<dt>Aparato respiratorio y sistema nervioso</dt><dd>Figuran en la lista la terbutalina entre los broncodilatadores, el litio, usado en psiquiatría, y la carbamazepina, la etosuximida y la primidona entre los anticonvulsivos. [[K7 s. 1283–1284]]</dd>
<dt>Antibióticos</dt><dd>Aminoglucósidos, cefalosporinas, penicilinas, tetraciclina y vancomicina. [[K7 s. 1283–1284]]</dd></dl>
<p><b>Premedicación.</b> En el paciente despierto y estable puede administrarse una benzodiazepina a dosis reducida si es necesario. [[K7 s. 1284]] El libro remite a los capítulos correspondientes para la profilaxis farmacológica en el paciente con riesgo de aspiración y para el manejo del paciente diabético. [[K7 s. 1284]] En este capítulo del libro se recomienda mantener hasta la cirugía los fármacos usados antes de la operación, en especial los antihipertensivos. [[K7 s. 1284]]</p></section>

<section class="wrap blk ders-sec" id="kl11b-p1"><h2>Part I · Verdadero–falso múltiple</h2>
<div class="viz"><div data-viz="mtf" data-q="kl11b-1"></div></div><div class="viz"><div data-viz="mtf" data-q="kl11b-2"></div></div><div class="viz"><div data-viz="mtf" data-q="kl11b-3"></div></div></section>
<section class="wrap blk ders-sec" id="kl11b-p2"><h2>Part II · SOE 3 · Anestesia clínica</h2>
<div class="card"><h3>Preparación para una revisión de fístula</h3><p>Va a evaluar a un paciente en hemodiálisis crónica antes de la revisión de una fístula arteriovenosa. [[K7 s. 1281–1282]] ¿Cómo valora la adecuación de la diálisis, el estado circulatorio y la preparación para la anestesia regional?</p></div>
<h3>Esquema de respuesta</h3><ol><li>Averiguo cuándo fue la última diálisis, comparo el peso de hoy con el de antes y después de las sesiones previas, y busco tanto sobrecarga de volumen como hipovolemia. [[K7 s. 1281–1282]]</li>
<li>Reviso los electrolitos, el BUN y la creatinina, busco en el ECG efectos electrolíticos e isquemia, y evalúo la gasometría ante disnea o taquipnea. [[K7 s. 1282]]</li>
<li>Interpreto la anemia junto con el estado clínico y tengo en cuenta el efecto de la heparina tras la hemodiálisis y la disfunción plaquetaria. [[K7 s. 1279]] [[K7 s. 1282]] Si se considera una técnica neuroaxial, valoro las pruebas de hemostasia. [[K7 s. 1282]]</li>
<li>Reviso qué fármacos pueden acumularse por la insuficiencia renal, ajusto la dosis si es necesario y compruebo las concentraciones sanguíneas de los fármacos cuando es posible medirlas. [[K7 s. 1282]]</li></ol>
<p><b>Dibuje/Explique.</b> Reúna en un esquema los tres factores que contribuyen a la hipotensión durante la diálisis. [[K7 s. 1277]]</p>
<h3>Posibles preguntas adicionales</h3><ul><li>¿Qué mecanismo explica el edema pulmonar sin sobrecarga de volumen?</li><li>¿Cómo evalúa el derrame en un paciente en quien no oye roce pericárdico?</li><li>¿Qué método de reemplazo puede considerarse en el paciente que no tolera la hemodiálisis intermitente?</li></ul></section>
<section class="wrap blk ders-sec" id="kl11b-ozet"><h2>Resumen</h2>
<ul><li>En la insuficiencia aguda, busque pronto los problemas reversibles de perfusión y de flujo de orina, y tenga presente la pérdida de función aunque se conserve la diuresis. [[K7 s. 1273–1275]]</li>
<li>La anemia, la hipertensión y la retención de líquidos aumentan el trabajo cardiaco, mientras que la disfunción plaquetaria y la heparina residual influyen en la valoración de la hemorragia. [[K7 s. 1279]]</li>
<li>Antes de la cirugía, integre con los hallazgos clínicos del paciente el momento de la diálisis, el balance hídrico, los electrolitos y el aclaramiento de fármacos. [[K7 s. 1281–1282]]</li></ul>
<div data-viz="tamam" data-modul="klinik" data-bolum="11b"></div>
<div class="ders-gec"><a href="#/dersler/klinik/11a">← Evaluación de la función renal y anestésicos en la función renal alterada</a><a href="#/dersler/klinik/11c">Siguiente: Manejo intraoperatorio en la insuficiencia renal y en el deterioro renal leve a moderado →</a></div></section>`
};
