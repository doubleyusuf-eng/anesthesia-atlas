VERI.sorular = VERI.sorular || {};
VERI.sorular['kl24b-1'] = {
  no: 1, kok: 'Profilaxis y estrés quirúrgico', kagit: 'Paper B · Anestesia clínica', kaynak: '[[K7 s. 2103–2105]]',
  onermeler: [
    {t:'La primera dosis de antibiótico profiláctico intravenoso se administra en la hora siguiente a la incisión cutánea.', d:false, n:'La primera dosis se administra en la hora previa a la incisión. [[K7 s. 2103]]'},
    {t:'En el estrés quirúrgico puede disminuir la captación periférica de glucosa.', d:true, n:'En la resistencia transitoria a la insulina disminuye la captación periférica y aumenta la producción endógena de glucosa. [[K7 s. 2104]]'},
    {t:'Cuando se planifica un bloqueo neuroaxial, el momento de administración del antitrombótico es importante por el riesgo de hematoma epidural.', d:true, n:'La administración del antitrombótico y el momento del procedimiento neuroaxial se planifican conjuntamente. [[K7 s. 2103]]'},
    {t:'La epidural lumbar suele cubrir la incisión abdominal con una analgesia segmentaria suficiente.', d:false, n:'En la incisión abdominal, la cobertura segmentaria de la epidural lumbar suele ser insuficiente. [[K7 s. 2105]]'},
    {t:'Añadir una epidural a la cirugía mínimamente invasiva acorta de forma constante la estancia hospitalaria.', d:false, n:'En este contexto el beneficio es incierto y en algunos pacientes la estancia puede prolongarse. [[K7 s. 2105]]'}
  ]
};
VERI.sorular['kl24b-2'] = {
  no: 2, kok: 'Elección de la analgesia y recuperación', kagit: 'Paper B · Anestesia clínica', kaynak: '[[K7 s. 2106–2112]]',
  onermeler: [
    {t:'La combinación por vía epidural de un anestésico local y un opioide a dosis baja alivia mejor el dolor con el movimiento que los opioides sistémicos.', d:true, n:'Se ha descrito su superioridad tanto en reposo como durante el movimiento. [[K7 s. 2106]]'},
    {t:'En la cirugía colorrectal, la analgesia espinal también redujo la respuesta inflamatoria en comparación con la analgesia con opioides sistémicos.', d:false, n:'En la comparación, el cortisol y la glucosa fueron más bajos y la respuesta inflamatoria fue similar. [[K7 s. 2109]]'},
    {t:'La lidocaína intravenosa tiene propiedades antihiperalgésicas.', d:true, n:'El libro describe efectos analgésicos, antihiperalgésicos y antiinflamatorios. [[K7 s. 2109]]'},
    {t:'En los procedimientos en los que se prevé dolor significativo, el remifentanilo intraoperatorio se asocia a tolerancia aguda a los opioides.', d:true, n:'En estos pacientes también se han descrito hiperalgesia y mayor necesidad de analgésicos tras la cirugía. [[K7 s. 2111]]'},
    {t:'El estudio multicéntrico sobre la sustitución de opioides por dexmedetomidina se completó sin problemas de seguridad.', d:false, n:'Las preocupaciones de seguridad en el brazo de dexmedetomidina llevaron a detener el estudio antes de tiempo. [[K7 s. 2111–2112]]'}
  ]
};
VERI.sorular['kl24b-3'] = {
  no: 3, kok: 'Oxigenación tisular y fluidoterapia dirigida por objetivos', kagit: 'Paper B · Anestesia clínica', kaynak: '[[K7 s. 2112–2115]]',
  onermeler: [
    {t:'Un descenso de 1,9 °C de la temperatura central triplica la frecuencia de infección de la herida.', d:true, n:'El libro describe este aumento para la infección de la herida quirúrgica. [[K7 s. 2112]]'},
    {t:'En el estudio RELIEF, la lesión renal aguda fue más frecuente en el brazo liberal.', d:false, n:'La lesión renal aguda es más frecuente en el grupo de fluidoterapia restrictiva. [[K7 s. 2113]]'},
    {t:'La variabilidad del volumen sistólico es una de las medidas que se pueden monitorizar en el tratamiento dirigido por objetivos.', d:true, n:'La variabilidad del volumen sistólico y de la presión de pulso puede formar parte de la evaluación hemodinámica. [[K7 s. 2114]]'},
    {t:'En la tabla de reposición del libro, la pérdida insensible en el abdomen abierto es de 1 mL/kg/h.', d:true, n:'Esta pérdida corresponde a 1 mL/kg/h de cristaloide balanceado con el abdomen abierto y a 0,5 mL/kg/h con el abdomen cerrado. [[K7 s. 2115]]'},
    {t:'La movilización precoz mejora la oxigenación de los tejidos periféricos.', d:true, n:'Evitar el reposo en cama mejora la oxigenación central y periférica y también puede reducir el riesgo de trombosis venosa profunda. [[K7 s. 2113]]'}
  ]
};

// Şekiller bu açıklamaları seçimle gösterir. Şekil yüklenirken metin de okunabilir.
const KL24B_YOLLAR = {
  zaman: [
    {ad:'Preparación colorrectal', yol:['Preparación intestinal mecánica','24 h antes de la cirugía','Antibiótico oral'], metin:'En grandes bases de datos nacionales, los pacientes que recibieron preparación intestinal mecánica y antibiótico oral 24 h antes de la cirugía colorrectal presentaron menos infecciones del sitio quirúrgico. [[K7 s. 2103]] Los grupos de comparación fueron los que solo recibieron preparación mecánica y los que no recibieron preparación mecánica. [[K7 s. 2103]]'},
    {ad:'Incisión', yol:['Plan de incisión cutánea','Como máximo 1 h antes','Antibiótico intravenoso'], metin:'Elegir el antibiótico adecuado y administrarlo por vía intravenosa en la hora previa a la incisión cutánea reduce el riesgo de infección del sitio quirúrgico. [[K7 s. 2103]]'},
    {ad:'Cirugía prolongada', yol:['Duración y pérdida de sangre estimada','Valorar la semivida plasmática','Repetir la dosis si es necesario'], metin:'En un procedimiento largo, programe la dosis de repetición según la semivida plasmática del antibiótico y la pérdida de sangre estimada, para mantener un nivel tisular suficiente. [[K7 s. 2103]]'},
    {ad:'Momento de suspensión', yol:['Fin de la cirugía','Por lo general, suspender en 24 h','Hasta 48 h en cirugía cardiotorácica'], metin:'La profilaxis de la infección del sitio quirúrgico se suspende en las 24 h posteriores a la cirugía. [[K7 s. 2103]] Según las guías que recoge el libro, en cirugía cardiotorácica puede prolongarse hasta 48 h tras la cirugía. [[K7 s. 2103]]'}
  ],
  stres: [
    {ad:'Respuesta metabólica', yol:['Incisión y procedimiento invasivo','Resistencia transitoria a la insulina','Disminuye la captación periférica de glucosa'], metin:'Los procedimientos invasivos posteriores a la incisión también estimulan las respuestas neuroendocrina, metabólica, inflamatoria e inmunitaria. [[K7 s. 2104]] El catabolismo puede acompañarse de una resistencia reversible a la insulina, que se reconoce por el aumento de la producción endógena de glucosa y la disminución de la captación periférica. [[K7 s. 2104]]'},
    {ad:'Abordaje quirúrgico', yol:['Procedimiento menos invasivo','Estrés quirúrgico más leve','Menos complicaciones quirúrgicas'], metin:'Al comparar la laparoscopia con la cirugía abierta para el mismo procedimiento, destaca la menor frecuencia de infecciones del sitio quirúrgico con la laparoscopia. [[K7 s. 2104]] Tras la laparoscopia hay menos dolor, mejor función respiratoria y menor morbilidad en los pacientes de edad avanzada. [[K7 s. 2104]]'},
    {ad:'Bloqueo neural', yol:['Anestésico local espinal o epidural','Interrupción de la conducción nociceptiva','Atenuación de la respuesta al estrés'], metin:'Los anestésicos locales neuroaxiales bloquean el estímulo nociceptivo quirúrgico y atenúan la respuesta metabólica, inflamatoria y neuroendocrina. [[K7 s. 2105]]'}
  ],
  blok: [
    {ad:'Lidocaína', yol:['Anestésico local intratecal','Lidocaína 30–40 mg','Se puede añadir un opioide lipofílico'], metin:'Una de las opciones de dosis baja en anestesia espinal es la lidocaína intratecal de 30–40 mg. [[K7 s. 2108]] Como opioide intratecal lipofílico se puede usar fentanilo 10–25 µg o sufentanilo 5–10 µg. [[K7 s. 2109]]'},
    {ad:'Bupivacaína', yol:['Anestésico local intratecal','Bupivacaína 3–10 mg','Se puede añadir un opioide lipofílico'], metin:'El intervalo indicado para la bupivacaína intratecal a dosis baja es de 3–10 mg. [[K7 s. 2108]] Con esta dosis, si se usa fentanilo intratecal 10–25 µg o sufentanilo 5–10 µg, el bloqueo motor se limita y la analgesia puede prolongarse. [[K7 s. 2108–2109]]'},
    {ad:'Ropivacaína', yol:['Anestésico local intratecal','Ropivacaína 5–10 mg','Se puede añadir un opioide lipofílico'], metin:'La otra opción es la combinación de ropivacaína intratecal 5–10 mg con fentanilo 10–25 µg o sufentanilo 5–10 µg. [[K7 s. 2108–2109]]'},
    {ad:'Bloqueo periférico', yol:['Inyección única o infusión continua','Se interrumpe la conducción nociceptiva aferente','Disminuye la necesidad de opioide sistémico'], metin:'El bloqueo nervioso periférico con anestésico local reduce la necesidad de opioide sistémico y sus efectos secundarios, y facilita la recuperación. [[K7 s. 2109]] Al elegir fármaco, dosis y concentración se evita que un bloqueo motor prolongado retrase la movilización y el alta. [[K7 s. 2109]]'}
  ],
  ilac: [
    {ad:'Lidocaína IV', yol:['Cirugía colorrectal o prostatectomía','Infusión continua tras el bolo','Reducción de la necesidad de opioides'], metin:'En la cirugía colorrectal y la prostatectomía radical retropúbica, la lidocaína intravenosa proporciona una analgesia adecuada y reduce la necesidad de opioides y de anestésicos generales. [[K7 s. 2109]] También se han descrito un retorno más precoz de la función intestinal y un alta más rápida. [[K7 s. 2109]]'},
    {ad:'β-bloqueante', yol:['Laringoscopia e intubación','Supresión de la respuesta simpática','Estabilidad hemodinámica'], metin:'Los β-bloqueantes limitan la respuesta simpática en la laringoscopia y la intubación, y el aumento de catecolaminas circulantes durante el estrés quirúrgico. [[K7 s. 2110]] En pacientes de riesgo sometidos a cirugía no cardiaca, se ha demostrado que pueden prevenir eventos cardiovasculares y favorecer la estabilidad hemodinámica durante la cirugía y el despertar. [[K7 s. 2110]]'},
    {ad:'Agonista α₂', yol:['Clonidina o dexmedetomidina','Efecto anestésico y analgésico','Riesgo de hipotensión y bradicardia'], metin:'Ambos agonistas α₂ tienen efecto anestésico y analgésico, y con ambos se han descrito hipotensión y bradicardia. [[K7 s. 2110]] El papel de la dexmedetomidina en los programas de recuperación acelerada se ha estudiado de forma limitada. [[K7 s. 2110]]'}
  ],
  derlenme: [
    {ad:'Riesgo de náuseas', yol:['Clasificación del riesgo antes de la cirugía','TIVA con propofol en riesgo alto','Prevención multimodal'], metin:'Cuando el riesgo de náuseas y vómitos posoperatorios (NVPO) es alto, la anestesia total intravenosa (TIVA) con propofol suele formar parte del abordaje multimodal. [[K7 s. 2111]]'},
    {ad:'Expectativa de dolor intenso', yol:['Remifentanilo intraoperatorio','Hiperalgesia y tolerancia aguda','Después, más analgésicos'], metin:'En pacientes en los que se prevé dolor posoperatorio intenso, el uso de remifentanilo se ha asociado a hiperalgesia inducida por opioides, tolerancia aguda y mayor necesidad de analgésicos. [[K7 s. 2111]]'},
    {ad:'Sustitución de opioides', yol:['Cirugía no cardiaca','Infusión de dexmedetomidina','Bradicardia e hipoxia'], metin:'En un ensayo aleatorizado multicéntrico, al administrar dexmedetomidina en lugar de opioides durante la intervención disminuyeron las NVPO y el consumo de opioides. [[K7 s. 2111–2112]] En cambio, aumentó el riesgo de bradicardia e hipoxia, se prolongó la estancia en la unidad de recuperación y el estudio se detuvo antes de tiempo por problemas de seguridad. [[K7 s. 2111–2112]]'}
  ],
  doku: [
    {ad:'Pérdida de calor', yol:['Desciende la temperatura central','Se suprime la respuesta inmunitaria celular','Aumenta el riesgo de infección de la herida'], metin:'La hipotermia aumenta la descarga simpática y suprime la inmunidad celular, con lo que aumentan la morbilidad cardiovascular y el riesgo de infección de la herida. [[K7 s. 2112]] Con un descenso de 1,9 °C de la temperatura central, se triplica la incidencia de infección de la herida quirúrgica. [[K7 s. 2112]]'},
    {ad:'Aporte de oxígeno', yol:['Oxígeno inspirado > 60%','Aumenta el O₂ arterial y subcutáneo','FiO₂ alta habitual: beneficio incierto'], metin:'En los primeros estudios, una fracción inspirada de oxígeno superior al 60% durante la cirugía y las 2 h posteriores aumentó la presión de oxígeno en la sangre arterial y en el tejido subcutáneo. [[K7 s. 2112]] En ellos se observó que la infección de la herida y las NVPO podían disminuir sin aumentar la atelectasia ni la hipercapnia. [[K7 s. 2112]]'},
    {ad:'Movilización', yol:['Acortar el reposo en cama','Aumenta la oxigenación central y periférica','Puede disminuir la trombosis venosa profunda'], metin:'Las técnicas regionales reducen la resistencia vascular, pueden mejorar la perfusión periférica y la oxigenación, y disminuir el riesgo de trombosis venosa profunda. [[K7 s. 2112]] La movilización precoz mejora la oxigenación central y periférica y también puede reducir el riesgo de trombosis. [[K7 s. 2113]]'}
  ],
  sivi: [
    {ad:'Brazo restrictivo', yol:['RELIEF · cristaloide isotónico','≤5 mL/kg/h','Lesión renal aguda más frecuente'], metin:'En RELIEF, que el libro cita como el mayor ensayo aleatorizado multicéntrico sobre esta cuestión, se comparó en pacientes sometidos a cirugía mayor un tratamiento restrictivo con cristaloides isotónicos (≤5 mL/kg/h) con otro más liberal (8 mL/kg/h). [[K7 s. 2113]] La lesión renal aguda fue más frecuente en el brazo restrictivo. [[K7 s. 2113]]'},
    {ad:'Brazo liberal', yol:['RELIEF · cristaloide isotónico','8 mL/kg/h','Aumento de peso en 24 h <2 kg'], metin:'Aunque en el brazo liberal se administró más líquido, el aumento de peso a las 24 h fue inferior a 2 kg y los resultados posoperatorios no fueron peores. [[K7 s. 2113]]'},
    {ad:'Sobrecarga de líquidos', yol:['Sobre todo con exceso de cristaloide','Disminuye la oxigenación tisular','Edema y retraso de la cicatrización'], metin:'El exceso de líquidos suele provocar un aumento de peso de 3–6 kg y puede dificultar la movilización posoperatoria. [[K7 s. 2113]] Compare esta observación con el cambio de peso medido en el brazo liberal de RELIEF. [[K7 s. 2113]]'}
  ],
  kayip: [
    {ad:'Pérdida insensible', yol:['Pérdida extracelular','Cristaloide isotónico balanceado','Cerrado 0,5 · abierto 1 mL/kg/h'], metin:'En la primera tabla de reposición del libro, la cantidad de cristaloide para la pérdida insensible es de 0,5 mL/kg/h con el abdomen cerrado y de 1 mL/kg/h con el abdomen abierto. [[K7 s. 2115]]'},
    {ad:'Diuresis', yol:['Paciente con riñones sanos','Volumen de orina medido','Cristaloide isotónico balanceado'], metin:'Según la tabla, en pacientes con función renal normal, el volumen inicial de cristaloide isotónico balanceado se determina a partir de la diuresis medida. [[K7 s. 2115]]'},
    {ad:'Pérdida de sangre', yol:['Pérdida intravascular significativa','Pérdida de sangre estimada','Coloide isooncótico balanceado'], metin:'El libro señala que, ante una pérdida de sangre fisiológicamente importante, se suele usar un coloide isooncótico. [[K7 s. 2114]] En la primera tabla de reposición, la cantidad de coloide en solución balanceada se determina según la pérdida de sangre estimada. [[K7 s. 2115]]'},
    {ad:'Déficit adicional de precarga', yol:['Déficit de precarga restante','Evaluación clínica','Ajustar la cantidad de coloide'], metin:'La estimación clínica determina la cantidad de coloide ante un déficit adicional de precarga. [[K7 s. 2115]] El libro recomienda, si es posible, evaluarlo con monitorización avanzada como PiCCO o Doppler esofágico. [[K7 s. 2115]]'}
  ]
};

const KL24B_BOLGELER = [
  {ad:'Cirugía torácica', metin:'Para la toracotomía, la reparación de pectus y la reparación del aneurisma de aorta torácica, la figura muestra la parte superior de la zona torácica. [[K7 s. 2108]]'},
  {ad:'Cirugía del abdomen superior', metin:'Para la esofagectomía, la gastrectomía, la pancreatectomía y la resección hepática se marca la parte media de la zona torácica. [[K7 s. 2108]]'},
  {ad:'Cirugía del abdomen inferior', metin:'Para la reparación del aneurisma de aorta abdominal, la colectomía, la resección intestinal y la resección abdominoperineal se muestra la zona torácica inferior. [[K7 s. 2108]]'}
];
const kl24bSekil = (ad, baslik) => {
  const metinler = KL24B_YOLLAR[ad] || KL24B_BOLGELER;
  return `<div class="viz"><div class="viz-head"><h3>${baslik}</h3></div><div data-viz="kl24b_${ad}">${metinler.map(m => `<p>${m.metin}</p>`).join('')}</div><p class="viz-cap" aria-live="polite"></p></div>`;
};

const KL24B_NAV = [
  ['korunma','Profilaxis'], ['stres','Estrés quirúrgico'], ['epidural','Epidural'], ['spinal','Bloqueo espinal y periférico'],
  ['ilac','Coadyuvantes IV'], ['derlenme','Anestesia y NVPO'], ['doku','Calor y oxígeno'], ['sivi','Balance hídrico'],
  ['hedef','Tratamiento dirigido por objetivos'], ['p1','Part I'], ['p2','Part II'], ['ozet','Resumen']
];
const kl24bKartlar = satirlar => `<dl class="kl24b-kartlar">${satirlar.map(([ad,metin]) => `<div><dt>${ad}</dt><dd>${metin}</dd></div>`).join('')}</dl>`;

SAYFALAR['dersler/klinik/24b'] = {
  grup:'dersler', eyebrow:'Anestesia clínica · Capítulo 24 · Lección 24b',
  baslik:'Estrategias ERAS intraoperatorias: respuesta al estrés, anestesia regional y fluidoterapia dirigida por objetivos',
  lede:'¿Qué zona epidural elegiría en una colectomía abierta? ¿Qué cambia si el mismo procedimiento se hace por laparoscopia? ¿Con qué datos defendería su fluidoterapia al terminar la cirugía?',
  html:`<nav class="wrap ders-nav" aria-label="En esta lección">${KL24B_NAV.map(([id,ad],i) => `<button type="button" data-scroll="kl24b-${id}"><span>${i+1}</span>${ad}</button>`).join('')}</nav>
<section class="wrap blk ders-sec" id="kl24b-korunma"><h2>¿Qué profilaxis hace falta antes de la incisión?</h2>
<p class="intro">El momento de administrar el antibiótico depende de cuándo se realice la incisión y el de administrar el antitrombótico, de cuándo se haya previsto el procedimiento neuroaxial. [[K7 s. 2103]]</p>
${kl24bSekil('zaman','Cronología del antibiótico')}
<h3>Si se planifica un procedimiento neuroaxial</h3><p>La profilaxis antitrombótica reduce el tromboembolismo venoso perioperatorio y la morbilidad y mortalidad asociadas. [[K7 s. 2103]] Los dispositivos de compresión neumática y los anticoagulantes son opciones de uso habitual. [[K7 s. 2103]] En el paciente que recibirá una técnica neuroaxial, el momento de administración del antitrombótico es especialmente importante para reducir el riesgo de hematoma epidural. [[K7 s. 2103]] Para la anestesia regional en el paciente anticoagulado, el libro remite a las recomendaciones internacionales del capítulo de anestesia neuroaxial, que fijan el momento según cada fármaco. [[K7 s. 2103]]</p></section>

<section class="wrap blk ders-sec" id="kl24b-stres"><h2>Del estímulo quirúrgico a la resistencia a la insulina</h2>
<p class="intro">La magnitud de la respuesta al estrés se relaciona con la intensidad del estímulo quirúrgico, la hipotermia y el estrés psicológico. [[K7 s. 2104]]</p>
${kl24bSekil('stres','Del estímulo quirúrgico a la respuesta de la glucosa')}
<div class="viz"><div class="viz-head"><h3>Laparotomía abierta y trócares laparoscópicos</h3></div><div data-viz="kl24b_karin"></div><p class="viz-cap">Las pequeñas incisiones para introducir los trócares reducen el traumatismo tisular quirúrgico y la respuesta al estrés. [[K7 s. 2104]]</p></div>
<p>La respuesta al estrés puede deteriorar la función de los órganos y empeorar los resultados perioperatorios. [[K7 s. 2104]] Mantener la normotermia, aplicar un bloqueo neural y optar por un procedimiento menos invasivo son medidas que buscan limitar esa respuesta y disminuir el riesgo de disfunción orgánica y complicaciones. [[K7 s. 2104]]</p>
<p>Los datos sobre la seguridad de los procedimientos mínimamente invasivos proceden de los resultados de cirujanos con formación y experiencia suficientes. [[K7 s. 2104]] El beneficio de incorporar la laparoscopia a un programa de recuperación también se mantiene a largo plazo. [[K7 s. 2104]] La cirugía robótica, la extracción de la pieza por un orificio natural en la laparoscopia, los procedimientos endoscópicos y la cirugía ortopédica mínimamente invasiva son otros avances que reducen el estrés. [[K7 s. 2104]]</p></section>

<section class="wrap blk ders-sec" id="kl24b-epidural"><h2>¿Para qué incisión es adecuada la analgesia epidural?</h2>
<p class="intro">En la cirugía mayor abierta de tórax y abdomen se recomienda la analgesia epidural torácica (AET) con anestésico local. [[K7 s. 2105]]</p>
${kl24bSekil('omurga','Zona del catéter epidural según el sitio quirúrgico')}
<p>En la cirugía abierta, la AET proporciona analgesia eficaz, facilita la movilización y la fisioterapia, y reduce tanto la frecuencia como la gravedad del íleo. [[K7 s. 2105]] En la cirugía mínimamente invasiva esta ventaja es más incierta, y la epidural puede retrasar la recuperación y alargar la estancia en algunos pacientes. [[K7 s. 2105]]</p>
<p>No se recomienda la epidural lumbar en la incisión abdominal porque con frecuencia la cobertura segmentaria es insuficiente. [[K7 s. 2105]] La retención urinaria aumenta la necesidad de sonda y el riesgo de infección urinaria. [[K7 s. 2105]] El bloqueo sensitivo y motor de las piernas retrasa la movilización y la recuperación y aumenta el riesgo de caídas. [[K7 s. 2105]]</p>
<h3>¿Qué técnicas se han usado en los programas?</h3>
<p>Las tarjetas indican la vía del procedimiento, las opciones utilizadas y la estancia hospitalaria descrita. [[K7 s. 2106]] El bloqueo TAP es el bloqueo del plano del músculo transverso del abdomen. [[K7 s. 2106]]</p>
${kl24bKartlar([
 ['Resección colorrectal · 2–4 días','AET, analgesia intratecal, infusión de ropivacaína en la herida preperitoneal, anestésico local intraperitoneal, lidocaína IV o bloqueo TAP, en laparotomía o laparoscopia. [[K7 s. 2106]]'],
 ['Reparación de hernia · 2–4 h','En la reparación abierta: infiltración local, bloqueo del nervio ilioinguinal o bloqueo TAP. [[K7 s. 2106]]'],
 ['Gastrectomía · 3–4 días','AET, infusión de anestésico local en la herida o bloqueo TAP subcostal, en laparotomía o laparoscopia. [[K7 s. 2106]]'],
 ['Cirugía torácica · 1–4 días','En la toracotomía: AET o bloqueo intercostal. [[K7 s. 2106]]'],
 ['Cirugía esofágica o cirugía abierta de la aorta · 3–5 días','En ambos procedimientos, AET para la laparotomía. [[K7 s. 2106]]'],
 ['Cirugía hepática · 4 días','En la laparotomía: AET, analgesia intratecal o infusión de anestésico local en la herida. [[K7 s. 2106]]'],
 ['Duodenopancreatectomía · 5–8 días','AET, infusión de anestésico local en la herida o bloqueo TAP, en laparotomía o laparoscopia. [[K7 s. 2106]]'],
 ['Nefrectomía · 2–4 días','AET en laparotomía o laparoscopia. [[K7 s. 2106]]'],
 ['Histerectomía · 1–2 días','Bloqueo TAP en laparotomía o laparoscopia. [[K7 s. 2106]]'],
 ['Cistectomía radical · 5–7 días','En la laparotomía: AET o infusión de anestésico local en la herida. [[K7 s. 2106]]'],
 ['Artroplastia de cadera o rodilla · 1–3 días','En el procedimiento abierto: bloqueo nervioso periférico continuo (femoral y ciático) o infiltración periarticular de alto volumen. [[K7 s. 2106]]']
])}
<h3>¿Cómo influye la composición de la infusión epidural torácica?</h3>
<p>La combinación epidural de un opioide a dosis baja con un anestésico local proporciona mejor analgesia que el opioide sistémico, tanto en reposo como con el movimiento. [[K7 s. 2106]] Al reducirse el consumo de opioides sistémicos y sus efectos secundarios, la alimentación oral, la movilización y el ejercicio pueden comenzar antes, y se limita la pérdida de masa corporal. [[K7 s. 2106]]</p>
${kl24bKartlar([
 ['Solo anestésico local','Con bupivacaína al 0,125% disminuyen las náuseas y vómitos, el prurito, la sedación y la depresión respiratoria, y aumentan la hipotensión y el bloqueo motor. [[K7 s. 2107]]'],
 ['Mezclas de baja concentración','La bupivacaína al 0,1% o al 0,05% puede combinarse con hidromorfona 5–10 µg/mL o con fentanilo 2–5 µg/mL. [[K7 s. 2107]]'],
 ['Otra mezcla','A la bupivacaína al 0,05% se puede añadir hidromorfona 20 µg/mL o fentanilo 5–10 µg/mL. [[K7 s. 2107]] El libro señala que con estos tres regímenes combinados disminuyen tanto los efectos adversos hemodinámicos como los atribuibles a los opioides. [[K7 s. 2107]]'],
 ['Solo opioide','Con hidromorfona 20–40 µg/mL disminuyen la hipotensión y el bloqueo motor, y aumentan las náuseas y vómitos, el prurito, la sedación y la depresión respiratoria. [[K7 s. 2107]]']
])}
<p>La analgesia epidural atenúa la respuesta hiperglucémica posoperatoria y facilita el uso de la glucosa exógena. [[K7 s. 2106]] Así se limita la resistencia a la insulina, se evita la pérdida de aminoácidos y se conserva la masa magra. [[K7 s. 2106]]</p></section>

<section class="wrap blk ders-sec" id="kl24b-spinal"><h2>Conservar el movimiento con el bloqueo espinal y periférico</h2>
<p class="intro">En la recuperación rápida, sobre todo en cirugía ambulatoria, el bloqueo motor prolongado de la anestesia espinal puede retrasar la recuperación. [[K7 s. 2108–2109]]</p>
${kl24bSekil('blok','Elección de la combinación intratecal y del bloqueo periférico')}
<p>En la recuperación rápida, añadir un opioide lipofílico a una dosis baja de anestésico local intratecal limita el bloqueo motor y puede prolongar la analgesia sin retrasar la recuperación. [[K7 s. 2108–2109]] La 2-cloroprocaína intratecal, de acción muy corta, puede acelerar aún más el proceso, pero el libro considera discutible este uso. [[K7 s. 2109]]</p>
<p>Los opioides espinales pueden causar náuseas, prurito y retención urinaria. [[K7 s. 2109]] La clonidina es una opción para evitar los efectos secundarios de los opioides, que pueden retrasar el alta. [[K7 s. 2109]] Añadir clonidina intratecal al anestésico local proporcionó analgesia eficaz con menos retención urinaria que la morfina intratecal. [[K7 s. 2109]]</p>
<p>En la cirugía colorrectal, quienes recibieron anestésico local espinal y morfina presentaron cortisol y glucosa más bajos que quienes recibieron opioide sistémico, con una respuesta inflamatoria similar. [[K7 s. 2109]] En la cirugía cardiaca de recuperación acelerada, los resultados sobre la seguridad y la eficacia de las técnicas regionales son contradictorios y se necesitan más estudios. [[K7 s. 2109]]</p>
<p>Estudie el mecanismo de acción de estos fármacos en la <a href="#/dersler/farmakoloji/11a">lección sobre anestésicos locales</a>.</p></section>

<section class="wrap blk ders-sec" id="kl24b-ilac"><h2>Lidocaína intravenosa y coadyuvantes adrenérgicos</h2>
<p class="intro">Al elegir un coadyuvante sistémico se valoran conjuntamente el beneficio analgésico, el tipo de cirugía de la que procede la evidencia y el efecto sobre la circulación. [[K7 s. 2109–2110]]</p>
${kl24bSekil('ilac','Dosis de lidocaína y sinapsis adrenérgica')}
${kl24bKartlar([
 ['Lidocaína IV · carga y mantenimiento','En el libro, el bolo es de 100 mg o 1,5–2 mg/kg, seguido de infusión IV continua de 1,5–3 mg/kg/h o 2–3 mg/min. [[K7 s. 2109]] Tiene efectos analgésicos, antihiperalgésicos y antiinflamatorios. [[K7 s. 2109]] Una infusión breve también puede ser beneficiosa, pero no se han determinado la dosis y la duración más eficaces según el procedimiento. [[K7 s. 2110]] La idea de que en algunos casos podría sustituir al bloqueo regional está pendiente de confirmación en los programas ERAS. [[K7 s. 2109–2110]]'],
 ['β-bloqueo · metabolismo y analgesia','Al disminuir el estímulo adrenérgico, la reducción de la necesidad de energía puede explicar el efecto anticatabólico. [[K7 s. 2110]] En pacientes críticos se ha descrito un balance proteico positivo bajo β-bloqueo con nutrición parenteral. [[K7 s. 2110]] El esmolol IV reduce la necesidad de anestésicos volátiles y la concentración alveolar mínima. [[K7 s. 2110]] También pueden disminuir la intensidad del dolor posoperatorio, el consumo de opioides y las NVPO, pero su papel como analgésico coadyuvante dentro de ERAS no está establecido. [[K7 s. 2110]]'],
 ['β-bloqueo · decisión de iniciarlo','No debe iniciarse un nuevo β-bloqueante en el perioperatorio con el fin de prevenir eventos cardiacos, porque esta estrategia aumenta la mortalidad y el riesgo de ictus. [[K7 s. 2110]]'],
 ['Clonidina · duración del bloqueo','Disminuyen el dolor posoperatorio, el consumo de opioides y los efectos secundarios de los opioides, y se prolonga el bloqueo anestésico local neuroaxial y periférico. [[K7 s. 2110]] En los programas de recuperación acelerada en cirugía cardiovascular, la clonidina con morfina espinal acorta el tiempo hasta la extubación, proporciona analgesia eficaz y mejora la calidad de la recuperación. [[K7 s. 2110]]']
])}</section>

<section class="wrap blk ders-sec" id="kl24b-derlenme"><h2>Fármacos de acción corta y prevención de las náuseas</h2>
<p class="intro">Las NVPO retrasan la alimentación precoz y la recuperación. Estratificar el riesgo de NVPO antes de la cirugía facilita la elección de una estrategia preventiva independientemente del tipo de intervención. [[K7 s. 2113]]</p>
${kl24bSekil('derlenme','Beneficio y riesgo del fármaco')}
<p>El propofol intravenoso es de elección en la mayoría de los procedimientos para la sedación profunda y la inducción de la anestesia general. [[K7 s. 2111]] El desflurano y el sevoflurano pueden acortar el despertar y la estancia en la unidad de recuperación respecto a otros agentes volátiles, y con ello reducir el coste. [[K7 s. 2111]] La evidencia de que evitar la anestesia general profunda mediante el índice biespectral (BIS) disminuye el delirio y la disfunción cognitiva posoperatorios es discutible. [[K7 s. 2111]]</p>
<p>El óxido nitroso puede añadirse a otros agentes inhalatorios por su cinética rápida, su bajo coste y porque reduce la necesidad de anestésicos y analgésicos. [[K7 s. 2111]] La distensión intestinal puede dificultar la visión laparoscópica. Además, el óxido nitroso puede aumentar el riesgo de NVPO. Por estos motivos, su uso sistemático ha disminuido en los últimos treinta años. [[K7 s. 2111]]</p>
<p>El fentanilo, el alfentanilo y el remifentanilo pueden usarse junto con propofol o agentes inhalatorios y con técnicas regionales o locales. [[K7 s. 2111]] En la analgesia multimodal, reducir la necesidad de opioides en todas las fases del proceso perioperatorio pretende limitar los efectos secundarios y mejorar la recuperación. [[K7 s. 2111]]</p>
<p>La anestesia sin opioides, comparada con la basada en opioides, redujo las NVPO y el uso posoperatorio de opioides. [[K7 s. 2111]] Este abordaje puede considerarse en personas con alto riesgo de NVPO, apnea del sueño o depresión respiratoria. [[K7 s. 2111]] Existen guías de consenso para la prevención y el tratamiento de las NVPO. [[K7 s. 2113]]</p></section>

<section class="wrap blk ders-sec" id="kl24b-doku"><h2>Normotermia y oxigenación tisular</h2>
<p class="intro">La supresión de la termorregulación por los anestésicos, un quirófano frío y la pérdida de calor durante el procedimiento pueden causar hipotermia en todos los pacientes quirúrgicos. [[K7 s. 2112]]</p>
${kl24bSekil('doku','Efecto del calor, del oxígeno y del calibre vascular sobre el tejido de la herida')}
<p>El riesgo de hipotermia aumenta con la duración y la extensión del procedimiento. [[K7 s. 2112]] Pueden aumentar el sangrado y la necesidad de transfusión, y, como se ralentiza el metabolismo de muchos anestésicos, la recuperación puede prolongarse de forma notable. [[K7 s. 2112]]</p>
<p>El deterioro de la función pulmonar por el estrés quirúrgico provoca hipoxemia arterial, y la vasoconstricción periférica, hipoxia tisular local. [[K7 s. 2112]] Hay que prevenir la hipoxia perioperatoria porque puede aumentar las complicaciones cardiovasculares y cerebrales. [[K7 s. 2112]]</p>
<p>Aunque el aporte de oxígeno puede mejorar algunos resultados clínicos, la evidencia no basta para recomendar de forma sistemática una fracción inspirada alta de oxígeno. [[K7 s. 2112]] El metanálisis que recoge el libro no pudo descartar un posible aumento del 20% de la mortalidad. [[K7 s. 2112]]</p></section>

<section class="wrap blk ders-sec" id="kl24b-sivi"><h2>¿Cuánto líquido? Cómo leer el estudio RELIEF</h2>
<p class="intro">En la cirugía mayor, tanto la administración demasiado restrictiva como la demasiado liberal de líquidos se asocian a más complicaciones posoperatorias. [[K7 s. 2113]]</p>
${kl24bSekil('sivi','Volumen de cristaloide administrado en los brazos de RELIEF')}
<p>En los estudios observacionales hay grandes diferencias entre profesionales. [[K7 s. 2113]] La atención suele dirigirse a la hipovolemia, aunque el exceso de líquidos y sus consecuencias son más difíciles de detectar en el quirófano y probablemente más frecuentes. [[K7 s. 2113]]</p>
<ul><li><b>Pulmón.</b> La sobrecarga, sobre todo de cristaloide, se asocia a edema pulmonar y neumonía. [[K7 s. 2113]]</li>
<li><b>Herida e intestino.</b> Se han descrito menor oxigenación tisular, fuga de anastomosis, infección de la herida, íleo posoperatorio y estancia prolongada. [[K7 s. 2113]]</li></ul>
<p>A partir de los resultados de RELIEF, el libro propone en la cirugía mayor no cardiaca un balance positivo de 1–2 L al final de la cirugía con cristaloides isotónicos balanceados. [[K7 s. 2113]]</p></section>

<section class="wrap blk ders-sec" id="kl24b-hedef"><h2>Fluidoterapia y tratamiento hemodinámico dirigidos por objetivos</h2>
<p class="intro">En pacientes con alto riesgo quirúrgico, el libro destaca la fluidoterapia ajustada según mediciones hemodinámicas para evitar tanto la hipovolemia como el exceso de líquidos. [[K7 s. 2114]]</p>
<div class="tbl-wrap"><table class="tbl"><thead><tr><th>Pérdida</th><th>Primera opción</th><th>Cantidad</th></tr></thead><tbody>
<tr><td>Insensible (extracelular)</td><td>Cristaloide isotónico balanceado</td><td>Abdomen cerrado 0,5 mL/kg/h, abierto 1 mL/kg/h [[K7 s. 2115]]</td></tr>
<tr><td>Orina (riñón sano)</td><td>Cristaloide isotónico balanceado</td><td>Igual al volumen de orina medido [[K7 s. 2115]]</td></tr>
<tr><td>Pérdida de sangre</td><td>Coloide isooncótico balanceado</td><td>Según la pérdida de sangre estimada [[K7 s. 2115]]</td></tr>
<tr><td>Déficit adicional de precarga</td><td>Coloide isooncótico balanceado</td><td>Estimación clínica; si es posible, PiCCO o Doppler esofágico [[K7 s. 2115]]</td></tr>
</tbody></table></div>
${kl24bSekil('kayip','Pérdida y reposición en los compartimentos de líquidos')}
<div class="viz"><div class="viz-head"><h3>Seguimiento del flujo con Doppler esofágico</h3></div><div data-viz="kl24b_doppler"></div><p class="viz-cap">El Doppler esofágico es uno de los métodos no invasivos usados en el manejo de líquidos dirigido por objetivos. [[K7 s. 2114]]</p></div>
<p>En la evaluación entran la frecuencia cardiaca, la presión arterial, el volumen sistólico, la variabilidad de la presión de pulso y la variabilidad del volumen sistólico. [[K7 s. 2114]] Los métodos no invasivos de medición del gasto cardiaco, como el análisis del contorno del pulso de la onda de presión arterial, la ecocardiografía transesofágica y el Doppler esofágico, proporcionan estas mediciones. [[K7 s. 2114]]</p>
<p>Para las pérdidas extracelulares se elige cristaloide isotónico balanceado, mientras que la pérdida de sangre clínicamente importante se valora aparte. [[K7 s. 2114–2115]]</p></section>

<section class="wrap blk ders-sec" id="kl24b-p1"><h2>Part I · Verdadero/falso múltiple</h2>
${[1,2,3].map(i => `<div class="viz"><div data-viz="mtf" data-q="kl24b-${i}"></div></div>`).join('')}</section>
<section class="wrap blk ders-sec" id="kl24b-p2"><h2>Part II · SOE 3 · Anestesia clínica</h2>
<div class="card soe-soru"><h3>Colectomía abierta</h3><p>Se le pide presentar su plan ERAS para una colectomía abierta. ¿Qué programa antes de la incisión, qué zona epidural elige y cómo monitoriza la fluidoterapia?</p></div>
<h3>Esquema de respuesta</h3><ol class="iskelet">
<li>Administre el antibiótico IV en la hora previa a la incisión y coordine la administración del antitrombótico con el procedimiento neuroaxial. [[K7 s. 2103]]</li>
<li>Indique la zona epidural torácica inferior para la colectomía. [[K7 s. 2108]] Explique el beneficio esperado en la cirugía abierta en cuanto a analgesia, movilización e íleo. [[K7 s. 2105]]</li>
<li>Discuta el efecto del bloqueo motor, la retención urinaria y los efectos secundarios de los opioides sistémicos sobre la recuperación. [[K7 s. 2105–2106]]</li>
<li>Valore la pérdida de calor y el riesgo de NVPO. [[K7 s. 2112–2113]] Guíe la reposición con las mediciones hemodinámicas y el tipo de pérdida. [[K7 s. 2114–2115]]</li></ol>
<p class="note"><b>Dibuje/Explique.</b> Divida las pérdidas extracelulares e intravasculares en dos ramas y, en cada una, indique la medición que determina el líquido y la cantidad. [[K7 s. 2115]]</p>
<p><b>Preguntas adicionales.</b> Si la misma cirugía se hiciera por laparoscopia, ¿cómo cambiaría el beneficio esperado de la epidural? [[K7 s. 2105]] En RELIEF, ¿qué desenlace advierte contra la restricción excesiva? [[K7 s. 2113]] ¿Por qué no elegiría sistemáticamente una fracción alta de oxígeno? [[K7 s. 2112]]</p></section>
<section class="wrap blk ders-sec" id="kl24b-ozet"><h2>Resumen</h2><ul class="ozet">
<li>El bloqueo neural, la normotermia y la cirugía menos invasiva atenúan la respuesta al estrés. [[K7 s. 2104–2105]]</li>
<li>En la cirugía abdominal abierta, adaptar la zona epidural a la incisión favorece la analgesia y la movilización precoz. [[K7 s. 2105–2108]]</li>
<li>Al reducir los opioides, tenga en cuenta también las consecuencias respiratorias y circulatorias del fármaco que los sustituye. [[K7 s. 2111–2112]]</li>
<li>En la cirugía mayor no cardiaca, el objetivo del libro es un balance positivo de 1–2 L al final de la cirugía. [[K7 s. 2113]] En pacientes de alto riesgo, elija el líquido según la respuesta hemodinámica y la naturaleza de la pérdida. [[K7 s. 2114–2115]]</li></ul>
<div data-viz="tamam" data-modul="klinik" data-bolum="24b"></div>
<nav class="ders-gec" aria-label="Entre lecciones"><a href="#/dersler/klinik/24a">← Evolución de ERAS y optimización preoperatoria</a><a href="#/dersler/klinik/24c">Siguiente: Analgesia multimodal posoperatoria, prevención del íleo y aplicación de ERAS →</a></nav></section>`
};
