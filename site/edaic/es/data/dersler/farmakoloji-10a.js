VERI.sorular = VERI.sorular || {};
VERI.sorular['far10a-1'] = {
  no: 1, kok: 'Transmisión nociceptiva y receptores opioides', kagit: 'Paper A · Farmacología', kaynak: '[[K3 s. 139–141]]',
  onermeler: [
    {t:'Las fibras C amielínicas transmiten el dolor punzante.', d:false, n:'El dolor punzante se transmite por fibras Aδ pequeñas mielinizadas y el dolor sordo por fibras C. [[K3 s. 139]]'},
    {t:'Las fibras Aβ, que transmiten el tacto, excitan interneuronas inhibidoras en el asta posterior.', d:true, n:'Estas interneuronas suprimen la entrada procedente de las fibras C y cierran la compuerta. [[K3 s. 139–140]]'},
    {t:'Un agonista opioide abre los canales de calcio dependientes de voltaje.', d:false, n:'A través de la proteína G inhibidora, estos canales se cierran y disminuye la liberación de transmisor. [[K3 s. 140]]'},
    {t:'El primer receptor opioide clonado es el receptor δ.', d:true, n:'El receptor δ, el primero en clonarse, tiene una distribución más restringida que el receptor µ en el sistema nervioso central. [[K3 s. 141]]'},
    {t:'La nociceptina en dosis bajas produce analgesia a través de NOP.', d:false, n:'Se observa hiperalgesia con dosis bajas y analgesia con dosis altas. [[K3 s. 141]]'}
  ]
};
VERI.sorular['far10a-2'] = {
  no: 2, kok: 'Efectos de la morfina sobre los sistemas', kagit: 'Paper A · Farmacología', kaynak: '[[K3 s. 143–144]]',
  onermeler: [
    {t:'La morfina reduce la frecuencia respiratoria más que el volumen corriente.', d:true, n:'El descenso de la frecuencia respiratoria es más marcado y disminuye la sensibilidad del tronco encefálico al dióxido de carbono. [[K3 s. 143]]'},
    {t:'La morfina estimula las células del centro del vómito y provoca náuseas.', d:false, n:'La morfina suprime el centro del vómito y estimula la zona gatillo quimiorreceptora. [[K3 s. 143]]'},
    {t:'La miosis producida por la morfina puede revertirse con atropina.', d:true, n:'La miosis se debe a la estimulación del núcleo de Edinger–Westphal. [[K3 s. 144]]'},
    {t:'La morfina disminuye la liberación de hormona antidiurética.', d:false, n:'Aumenta la liberación de ADH y puede alterarse la eliminación de agua. [[K3 s. 144]]'},
    {t:'El prurito por morfina epidural suele cursar sin exantema.', d:true, n:'El prurito neuraxial parece independiente de la liberación de histamina. [[K3 s. 143]]'}
  ]
};
VERI.sorular['far10a-3'] = {
  no: 3, kok: 'Cinética de la morfina y la diamorfina', kagit: 'Paper A · Farmacología', kaynak: '[[K3 s. 144–145]]',
  onermeler: [
    {t:'La biodisponibilidad oral de la morfina es del 70%.', d:false, n:'El primer paso hepático limita la biodisponibilidad oral al 30%. [[K3 s. 144]]'},
    {t:'La morfina-6-glucurónido se acumula en la insuficiencia renal.', d:true, n:'Los dos glucurónidos principales se eliminan por la orina y se acumulan en la insuficiencia renal. [[K3 s. 144]]'},
    {t:'En el anciano, la reducción del volumen de distribución eleva el pico plasmático de morfina.', d:true, n:'Cuando el volumen de distribución disminuye, el pico plasmático es mayor. [[K3 s. 144]]'},
    {t:'Los metabolitos activos son los responsables de la analgesia de la diamorfina.', d:true, n:'Es un profármaco; la hidrólisis del éster origina 6-monoacetilmorfina y morfina. [[K3 s. 144–145]]'},
    {t:'La semivida plasmática de la diamorfina es de unos 5 minutos.', d:true, n:'La diamorfina se hidroliza con rapidez y la semivida plasmática del compuesto original es de unos 5 minutos. [[K3 s. 145]]'}
  ]
};

const A10A_NAV = [['agri','Vías del dolor'],['reseptor','Receptores'],['morfin','Morfina y vía de administración'],['etki','Efectos sobre los sistemas'],['diamorfin','Diamorfina y comparaciones'],['p1','Part I'],['p2','Part II'],['ozet','Resumen']];
function A10A_tablo(baslik, sutunlar, satirlar, sayfa) {
  return `<div class="tbl-wrap a10a-tablo"><table class="tbl"><caption>${baslik} [[K3 s. ${sayfa}]]</caption>
    <thead><tr>${sutunlar.map(s => `<th scope="col">${s}</th>`).join('')}</tr></thead>
    <tbody>${satirlar.map(([ad,...degerler]) => `<tr><th scope="row">${ad}</th>${degerler.map(d => `<td>${d}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;
}
SAYFALAR['dersler/farmakoloji/10a'] = {
 grup:'dersler', eyebrow:'Farmacología · Parte 2 · Capítulo 10 · Lección 10a', baslik:'Opioides: fisiología, receptores y morfina',
 lede:'El dolor es una experiencia sensorial y emocional desagradable asociada a una lesión tisular real o potencial. [[K3 s. 139]] Debido a su carácter subjetivo, puede tomarse como base la experiencia que el paciente describe como dolor. [[K3 s. 139]]',
 html:`
<nav class="wrap ders-nav" aria-label="En esta lección">${A10A_NAV.map(([id,ad]) => `<button type="button" data-scroll="a10a-${id}">${ad}</button>`).join('')}</nav>
<section class="wrap blk ders-sec" id="a10a-agri">
<h2>¿Cómo atraviesa la señal dolorosa el asta posterior?</h2>
<p class="intro">La transmisión del dolor, desde el nociceptor hasta la percepción en el sistema nervioso central, puede modificarse. [[K3 s. 139]]</p>
<div class="viz"><div class="viz-head"><h3>¿Qué cierra la compuerta en la sustancia gelatinosa?</h3></div><div data-viz="a10a_kapi"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Esquemático/cualitativo · Control de la señal procedente de la fibra C en el asta posterior. [[K3 s. 139–140]]</p></div>
<p>La sustancia gelatinosa (lámina II de Rexed) integra las aferencias. [[K3 s. 139]] Las neuronas de segundo orden ascienden por el lado contralateral y forman las vías espinotalámica y espinorreticular. [[K3 s. 139]]</p>
${A10A_tablo('Compare las fibras aferentes primarias',['Fibra','Dolor','Diámetro','Velocidad','Asta posterior'],[
 ['Aδ · pequeña, mielinizada','Punzante','2–5 µm','40 m.s⁻¹','II y V'],['C · amielínica','Sordo','&lt; 2 µm','2 m.s⁻¹','II']
],139)}
<div class="cols"><div class="card"><h3>Origen y duración del dolor</h3><ul>
<li>Un estímulo nocivo que activa el nociceptor produce dolor nociceptivo; una disfunción del sistema nervioso produce dolor neuropático. [[K3 s. 139]]</li>
<li>Ambos mecanismos pueden combinarse en el dolor mixto. [[K3 s. 139]] El dolor por cálculos biliares es el ejemplo típico de dolor visceral. [[K3 s. 139]]</li>
<li>Para el paso de dolor agudo a crónico se ha propuesto un plazo de unas 12 semanas, o el momento en que ya no puede establecerse relación con la lesión inicial. [[K3 s. 139]]</li></ul></div>
<div class="card"><h3>¿Qué estimula el nociceptor?</h3><ul>
<li>La lesión puede ser química, mecánica o térmica. [[K3 s. 139]]</li>
<li><b>Activadores</b> · H⁺, K⁺, acetilcolina, histamina, serotonina (5-HT) y bradicinina. [[K3 s. 139]]</li>
<li><b>Sensibilizadores</b> · Prostaglandinas, leucotrienos, sustancia P, neurocinina A y péptido relacionado con el gen de la calcitonina. [[K3 s. 139]]</li></ul></div></div>
<p>Los analgésicos se tratan en tres grupos: opioides y fármacos relacionados, antiinflamatorios no esteroideos (AINE) y otros analgésicos. [[K3 s. 139]]</p>
</section>
<section class="wrap blk ders-sec" id="a10a-reseptor"><h2>De un receptor a la respuesta sináptica</h2>
<p class="intro">Los receptores opioides clásicos y NOP son receptores que atraviesan la membrana siete veces y se acoplan a una proteína G inhibidora. [[K3 s. 140]]</p>
<div class="viz"><div class="viz-head"><h3>¿Qué cambia un agonista µ en las terminaciones nerviosas?</h3></div><div data-viz="a10a_sinyal"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Esquemático/cualitativo · Del agonista a la respuesta sináptica. [[K3 s. 140]]</p></div>
<p>Opiáceo es el nombre de las sustancias naturales similares a la morfina. [[K3 s. 140]] Los opioides son aminas básicas y este grupo más amplio incluye también sustancias sintéticas con afinidad por el receptor. [[K3 s. 140]]</p>
<ul class="iskelet"><li><b>MOP (µ, mu).</b> Recibe su nombre de la morfina y se distribuye por todo el sistema nervioso central. [[K3 s. 140]] Se encuentra en la corteza, los ganglios basales, las terminaciones presinápticas de las aferencias primarias del asta posterior y la sustancia gris periacueductal, donde se origina la vía inhibidora descendente. [[K3 s. 140]]</li>
<li>La estimulación µ produce analgesia, euforia, miosis, bradicardia y depresión cardiovascular. [[K3 s. 140–141]] La menor sensibilidad de los quimiorreceptores al CO₂ deprime la respiración, y la reducción de la secreción y del peristaltismo intestinales conduce al estreñimiento. [[K3 s. 140–141]]</li>
<li><b>KOP (κ, kappa).</b> Su nombre procede de su primer agonista, la ketociclazocina. [[K3 s. 140–141]] Produce analgesia, sedación y miosis. [[K3 s. 140]] La ausencia de depresión respiratoria es una ventaja, pero el hecho de que los agonistas κ se comporten como antagonistas µ parece limitar su uso. [[K3 s. 141]]</li>
<li><b>DOP (δ, delta).</b> Su nombre procede del conducto deferente. [[K3 s. 140]] Es el primer receptor clonado, su distribución central es más limitada y, como el µ, suprime la liberación de transmisor. [[K3 s. 141]] Se asocia con analgesia y depresión respiratoria, y puede intervenir en el estado de ánimo y el movimiento. [[K3 s. 140–141]]</li>
<li><b>NOP.</b> El receptor de nociceptina/orfanina FQ, no clásico y descubierto durante la clonación, se relaciona con la ansiedad, la depresión y la regulación del apetito. [[K3 s. 140]] La nociceptina/orfanina FQ tiene efectos similares a los de la estimulación µ, pero su efecto espinal y supraespinal es hiperalgesia con dosis bajas y analgesia con dosis altas. [[K3 s. 141]] Los antagonistas de NOP producen analgesia prolongada y previenen la tolerancia a la morfina, por lo que podrían ser útiles en el futuro. [[K3 s. 141]]</li></ul>
${A10A_tablo('Afinidad de los ligandos por el receptor (de + a +++, la línea indica ausencia de afinidad)',['Ligando','µ','κ','δ','NOP'],[
 ['Endorfinas','+++','+++','+++','—'],['Encefalinas','+','—','+++','—'],['Dinorfinas','+','+++','—','—'],['N/OFQ','—','—','—','+++'],['Morfina','+++','+','+','—'],['Fentanilo','+++','+','—','—'],['Naloxona','+++','++','++','—']
],143)}
</section>
<section class="wrap blk ders-sec" id="a10a-morfin"><h2>Vía de administración y cinética de la morfina</h2>
<p class="intro">La morfina, un derivado natural del fenantreno de estructura compleja, es un agonista µ y el patrón de comparación para los demás opioides. [[K3 s. 141]]</p>
<div class="tbl-wrap a10a-tablo"><table class="tbl"><caption>Dosis y efecto de la morfina según la vía de administración</caption><thead><tr><th scope="col">Vía</th><th scope="col">Dosis del libro</th><th scope="col">Característica distintiva</th></tr></thead><tbody>
<tr><th scope="row">Oral</th><td>5–20 mg cada 4 h [[K3 s. 141]]</td><td>Biodisponibilidad 30% [[K3 s. 144]]</td></tr>
<tr><th scope="row">IM</th><td>0,1–0,2 mg/kg cada 4 h [[K3 s. 141]]</td><td>Pico a los 30 min, duración 3–4 h [[K3 s. 144]]</td></tr>
<tr><th scope="row">IV</th><td>Titulación según el efecto, dosis total similar a la IM [[K3 s. 141]]</td><td>Pico a los 10 min, duración 3–4 h [[K3 s. 144]]</td></tr>
<tr><th scope="row">Epidural</th><td>2–4 mg [[K3 s. 144]]</td><td rowspan="2">La depresión respiratoria puede retrasarse [[K3 s. 141]]</td></tr>
<tr><th scope="row">Intratecal</th><td>0,2–1,0 mg [[K3 s. 144]]</td></tr>
</tbody></table></div>
<div class="viz"><div class="viz-head"><h3>¿Dónde se absorbe la morfina oral y dónde se produce el primer paso?</h3></div><div data-viz="a10a_yol"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Vista frontal · Administración oral, absorción y primer paso hepático. [[K3 s. 141]] [[K3 s. 144]]</p></div>
<p>Hay comprimidos, suspensión, supositorios, cápsulas de liberación lenta y gránulos en diversas dosis. [[K3 s. 141]] El preparado IV o IM contiene 10–30 mg.ml⁻¹. [[K3 s. 141]] Las dosis del libro son orientativas; puede ser necesaria una administración más frecuente o un aumento de la dosis. [[K3 s. 141]]</p>
<div class="cols"><div class="card"><h3>Morfina oral y parenteral</h3><ul>
<li>La dosis oral es de 5–20 mg cada 4 h. [[K3 s. 141]] Por el primer paso hepático, la biodisponibilidad oral es del 30%. [[K3 s. 144]]</li>
<li>La dosis IM es de 0,1–0,2 mg.kg⁻¹ cada 4 h; por vía IV se titula según el efecto una dosis total similar. [[K3 s. 141]]</li>
<li>El efecto máximo se alcanza a los 10 min con la inyección IV y a los 30 min con la IM, y en ambas vías el efecto dura 3–4 h. [[K3 s. 144]]</li></ul></div>
<div class="card"><h3>Morfina neuraxial</h3><p>El libro indica 2–4 mg por vía epidural y 0,2–1,0 mg por vía intratecal. [[K3 s. 144]] Con ambas vías puede aparecer depresión respiratoria tardía debido a la baja liposolubilidad. [[K3 s. 141]]</p></div></div>
<ul class="iskelet"><li><b>Absorción.</b> La morfina, una base débil (pKa 8,0), está ionizada en el estómago ácido, por lo que su absorción se retrasa hasta que pasa a su forma no ionizada en el intestino delgado, relativamente alcalino. [[K3 s. 144]]</li>
<li><b>Distribución.</b> La baja liposolubilidad enlentece la absorción subcutánea, por lo que esta vía suele evitarse. [[K3 s. 141]] La concentración cerebral también desciende lentamente y el nivel plasmático no guarda correlación con el efecto. [[K3 s. 144]]</li>
<li><b>Transformación.</b> El metabolismo es sobre todo hepático y en parte renal, y además de la glucuronidación se produce N-desmetilación. [[K3 s. 144]]</li>
<li><b>Morfina-3-glucurónido.</b> Hasta el 70% de la morfina se transforma en este metabolito, que parece influir en la vigilia y probablemente es un antagonista µ. [[K3 s. 144]]</li>
<li><b>Morfina-6-glucurónido.</b> Es 13 veces más potente que la morfina y su duración de acción es similar. [[K3 s. 144]] Ambos glucurónidos se eliminan por la orina y se acumulan en la insuficiencia renal. [[K3 s. 144]]</li>
<li><b>Edad.</b> Como la capacidad de conjugación hepática es baja, el recién nacido es más sensible que el adulto. [[K3 s. 144]] En el anciano, un volumen de distribución menor da lugar a un pico plasmático más alto. [[K3 s. 144]]</li></ul>
</section>
<section class="wrap blk ders-sec" id="a10a-etki"><h2>Efectos de la morfina sobre los sistemas</h2>
<p class="intro">La morfina alivia sobre todo el dolor visceral; su efecto es más limitado en el dolor punzante o superficial. [[K3 s. 143]]</p>
<div class="viz"><div class="viz-head"><h3>¿Cómo puede cambiar la respiración al desaparecer el estímulo hipóxico?</h3></div><div data-viz="a10a_solunum"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Esquemático/cualitativo · Respuesta respiratoria tras la morfina. [[K3 s. 143]]</p></div>
<p>El aumento de dosis que a veces se necesita se debe, por lo general, a un cambio en la fisiopatología más que a dependencia. [[K3 s. 143]]</p>
<div class="cols"><div class="card"><h3>Respiración y circulación</h3><ul>
<li>La frecuencia respiratoria disminuye más que el volumen corriente y se suprime la tos. [[K3 s. 143]]</li>
<li>La liberación de histamina puede provocar broncoespasmo. [[K3 s. 143]] La histamina y la disminución del tono simpático pueden causar bradicardia e hipotensión leves; no hay depresión miocárdica directa. [[K3 s. 143]]</li>
<li>La administración lenta puede limitar la hipotensión y el broncoespasmo debidos a la histamina. [[K3 s. 143]]</li></ul></div>
<div class="card"><h3>Náuseas e intestino</h3><ul>
<li>A través de los receptores de 5-HT₃ y de dopamina se estimula la zona gatillo quimiorreceptora y pueden aparecer náuseas y vómitos. [[K3 s. 143]] En cambio, se inhibe la actividad de las células del centro del vómito. [[K3 s. 143]]</li>
<li>Los esfínteres intestinales se contraen y la inmovilidad espástica causa estreñimiento. [[K3 s. 143]] La contracción del esfínter de Oddi aumenta la presión en la vía biliar, con importancia clínica incierta. [[K3 s. 143]]</li></ul></div>
<div class="card"><h3>Las dos caras del prurito</h3><ul>
<li>El exantema y el prurito asociados a la histamina pueden revertirse con naloxona. [[K3 s. 143]]</li>
<li>El prurito más marcado aparece tras la administración intratecal o epidural, suele cursar sin exantema y parece independiente de la histamina. [[K3 s. 143]] Los antihistamínicos pueden ser útiles, probablemente por su efecto sedante. [[K3 s. 143]]</li></ul></div>
<div class="card"><h3>Sistema nervioso, ojo y músculo</h3><ul>
<li>Con dosis crecientes aparecen sedación, euforia y disforia. [[K3 s. 143]]</li>
<li>La morfina y otros opioides producen a veces rigidez de la pared torácica; podría deberse a la interacción de los receptores opioides con las vías dopaminérgicas y gabaérgicas de la sustancia negra y el cuerpo estriado. [[K3 s. 143]]</li>
<li>La estimulación del núcleo de Edinger–Westphal produce miosis, que la atropina puede revertir. [[K3 s. 144]]</li></ul></div>
<div class="card"><h3>Hormonas y vías urinarias</h3><ul>
<li>Disminuye la liberación de ACTH (hormona adrenocorticotropa), prolactina y hormona gonadotropa. [[K3 s. 144]] El aumento de la hormona antidiurética (ADH) puede alterar la eliminación de agua y causar hiponatremia. [[K3 s. 144]]</li>
<li>El aumento del tono del detrusor y del esfínter vesical puede desencadenar retención urinaria, y también aumenta el tono ureteral. [[K3 s. 144]]</li></ul></div></div>
</section>
<section class="wrap blk ders-sec" id="a10a-diamorfin"><h2>Diamorfina y comparación de los opioides</h2>
<p class="intro">La diamorfina, un derivado diacetilado de la morfina, es un profármaco sin afinidad por el receptor; la analgesia y los demás efectos proceden de sus metabolitos activos. [[K3 s. 144–145]]</p>
<ul><li><b>Diamorfina.</b> La hidrólisis del éster en el hígado, el plasma y el sistema nervioso central produce 6-monoacetilmorfina activa y morfina. [[K3 s. 145]]</li>
<li><b>Morfina.</b> Se glucuronida sobre todo en el hígado y también en el riñón. Los dos productos principales son la morfina-3-glucurónido y la morfina-6-glucurónido. [[K3 s. 144]]</li></ul>
<div class="viz"><div class="viz-head"><h3>¿Por qué se acumulan los glucurónidos de la morfina en la insuficiencia renal?</h3></div><div data-viz="a10a_metabolit"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Esquemático/cualitativo · Los puntos representan los dos glucurónidos. Su número y velocidad no son valores medidos. [[K3 s. 144–145]]</p></div>
<ul class="iskelet"><li><b>Presentación.</b> La diamorfina se presenta en comprimidos de 10 mg o como polvo blanco de clorhidrato, fácilmente soluble, para inyección (5, 10, 30, 100 o 500 mg). [[K3 s. 144]]</li>
<li><b>Uso.</b> En el dolor intenso y en la disnea asociada a edema pulmonar, la dosis parenteral es de 2,5–10 mg. [[K3 s. 144]] Para analgesia se emplean 0,1–0,4 mg por vía intratecal o 1–3 mg por vía epidural. [[K3 s. 144]]</li>
<li><b>Liposolubilidad.</b> Al ser mayor que la de la morfina, reduce en teoría la probabilidad de depresión respiratoria tardía con la administración neuraxial. [[K3 s. 144]] La vía subcutánea es eficaz y la diamorfina se absorbe bien en el intestino, pero el intenso primer paso mantiene baja la biodisponibilidad oral. [[K3 s. 145]]</li>
<li><b>Plasma.</b> La unión a proteínas es del 40% y el pKa es de 7,6. A pH 7,4, la fracción no ionizada es del 37%. [[K3 s. 145]] La semivida plasmática del compuesto original es de unos 5 minutos. [[K3 s. 145]]</li>
<li><b>Potencia y euforia.</b> Se indica que la diamorfina es unas dos veces más potente que la morfina. [[K3 s. 144]] Su abuso se relaciona con que produce la euforia más marcada entre los opioides. [[K3 s. 145]]</li></ul>
${A10A_tablo('Eliminación y distribución',['Opioide','Semivida (min)','Aclaramiento (ml.min⁻¹.kg⁻¹)','Volumen de distribución (l.kg⁻¹)'],[
 ['Morfina','170','16','3.5'],['Petidina','210','12','4.0'],['Fentanilo','190','13','4.0'],['Alfentanilo','100','6','0.6'],['Remifentanilo','10','40','0.3']
],145)}
${A10A_tablo('Plasma y liposolubilidad',['Opioide','Unión a proteínas (%)','pKa','No ionizado (%), pH 7,4','Liposolubilidad relativa¹'],[
 ['Morfina','35','8.0','23','1'],['Petidina','60','8.7','5','30'],['Fentanilo','83','8.4','9','600'],['Alfentanilo','90','6.5','89','90'],['Remifentanilo','70','7.1','68','20']
],145)}
<p>¹ La solubilidad relativa se basa en el coeficiente octanol/agua. [[K3 s. 145]]</p>
${A10A_tablo('Dosis equivalentes a 10 mg de morfina oral',['Fármaco','Vía','Potencia respecto a la morfina oral','Dosis equivalente'],[
 ['Morfina','Oral','1','10 mg'],['Morfina','IM / IV / SC','2','5 mg'],['Diamorfina','IM / IV / SC','3.3','3 mg'],['Fosfato de codeína','Oral','0.1','100 mg'],['Dihidrocodeína','Oral','0.1','100 mg'],['Tramadol','Oral','0.15','67 mg'],['Tapentadol','Oral','0.4','25 mg'],['Oxicodona','Oral','1.5','6.6 mg']
],145)}
</section>
<section class="wrap blk ders-sec" id="a10a-p1"><h2>Part I · Verdadero/Falso múltiple</h2><p>Evalúe cada afirmación por separado.</p>
<div class="viz"><div data-viz="mtf" data-q="far10a-1"></div></div>
<div class="viz"><div data-viz="mtf" data-q="far10a-2"></div></div>
<div class="viz"><div data-viz="mtf" data-q="far10a-3"></div></div>
</section>
<section class="wrap blk ders-sec" id="a10a-p2"><h2>Part II · SOE 2 · Farmacología</h2>
<div class="card soe-soru"><span class="tag basic">Pregunta inicial</span><p><b>Explique cómo alivia la morfina el dolor visceral. ¿Cómo modifican su efecto la vía de administración y la función renal?</b></p></div>
<h3>Esquema de respuesta</h3><ol class="iskelet">
<li>La morfina es eficaz sobre todo en el dolor visceral. [[K3 s. 143]] Hay receptores µ en las terminaciones aferentes primarias del asta posterior y en el origen de la vía inhibidora descendente. [[K3 s. 140]]</li>
<li>Con la estimulación µ se cierran los canales de Ca²⁺ dependientes de voltaje, la salida de K⁺ hiperpolariza la membrana, la inhibición de la adenilato ciclasa reduce el AMPc y se suprime la liberación de transmisor. [[K3 s. 140]]</li>
<li>Por el primer paso, la biodisponibilidad de la morfina oral es del 30%. [[K3 s. 144]] El efecto máximo se observa a los 10 min por vía IV y a los 30 min por vía IM. [[K3 s. 144]]</li>
<li>La baja liposolubilidad enlentece la absorción subcutánea y se asocia con depresión respiratoria tardía tras la administración neuraxial. [[K3 s. 141]]</li>
<li>Los dos glucurónidos eliminados por la orina se acumulan en la insuficiencia renal; de ellos, la morfina-6-glucurónido es 13 veces más potente que la morfina. [[K3 s. 144]]</li></ol>
<div class="cols"><div class="note"><b>Dibuje.</b> En un esquema que vaya del receptor µ del asta posterior a la liberación de transmisor, señale el canal de Ca²⁺, la corriente de K⁺ y el AMPc. [[K3 s. 140]]</div>
<div class="note plain"><b>Posibles preguntas adicionales.</b> ¿Cómo puede afectar el oxígeno suplementario a la respiración tras la morfina? ¿Cómo se reconoce el prurito neuraxial? ¿Qué metabolitos son responsables del efecto de la diamorfina?</div></div>
</section>
<section class="wrap blk ders-sec" id="a10a-ozet"><h2>Resumen</h2><ul class="ozet">
<li>Las fibras Aβ y las vías descendentes estimulan las interneuronas inhibidoras del asta posterior y inhiben la señal procedente de la fibra C. [[K3 s. 139–140]]</li>
<li>El efecto sináptico de un agonista opioide es la disminución de la liberación de transmisor. [[K3 s. 140]]</li>
<li>Con la morfina disminuye la sensibilidad del tronco encefálico al CO₂, y la respuesta a la hipoxia se conserva relativamente. [[K3 s. 143]]</li>
<li>Con la morfina, el nivel plasmático no refleja el efecto y, en la insuficiencia renal, se acumulan también los dos glucurónidos principales. [[K3 s. 144]]</li>
<li>La diamorfina se transforma con rapidez en 6-monoacetilmorfina y morfina. [[K3 s. 145]]</li></ul>
<div data-viz="tamam" data-modul="farmakoloji" data-bolum="10a"></div>
<nav class="ders-gec" aria-label="Entre lecciones"><a href="#/dersler/farmakoloji/09f">← 09f · Xenón y gases médicos no anestésicos</a><a href="#/dersler/farmakoloji/10b">Siguiente: 10b · Otros opioides y antagonistas de los opioides →</a></nav>
</section>`
};
