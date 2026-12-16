VERI.sorular = VERI.sorular || {};
VERI.sorular['ag01e-1'] = {
  no: 1, kok: 'Beneficios y riesgos de los analgésicos no opioides', kagit: 'Paper B · Dolor', kaynak: '[[K7 s. 2030–2032]]',
  onermeler: [
    { t: 'El paracetamol tiene un efecto antiinflamatorio marcado.', d: false, n: 'Es analgésico y antipirético, y su efecto antiinflamatorio no es marcado. [[K7 s. 2030]]' },
    { t: 'Los alimentos pueden retrasar la absorción de los analgésicos no opioides orales.', d: true, n: 'La absorción se retrasa, pero se conserva la biodisponibilidad. [[K7 s. 2031]]' },
    { t: 'El efecto de la aspirina sobre la agregación plaquetaria es reversible.', d: false, n: 'El efecto irreversible de la aspirina dura 1–2 semanas. [[K7 s. 2031]]' },
    { t: 'En un niño con gripe, la aspirina puede desencadenar un síndrome de Reye.', d: true, n: 'El libro indica evitar la aspirina en niños con gripe o varicela. [[K7 s. 2031]]' },
    { t: 'El milnaciprán se elimina principalmente por metabolismo hepático.', d: false, n: 'Se metaboliza poco en el hígado y pasa a la orina en gran parte sin cambios. [[K7 s. 2032]]' },
  ],
};
VERI.sorular['ag01e-2'] = {
  no: 2, kok: 'Elección del coadyuvante y seguimiento del tratamiento', kagit: 'Paper B · Dolor', kaynak: '[[K7 s. 2032–2036]]',
  onermeler: [
    { t: 'La suspensión brusca del baclofeno intratecal puede provocar rabdomiólisis.', d: true, n: 'Tras la suspensión brusca se han descrito espasticidad grave, rigidez, rabdomiólisis y muerte. [[K7 s. 2033]]' },
    { t: 'La absorción previsible de la carbamazepina hace innecesario vigilar sus niveles en sangre.', d: false, n: 'La absorción es lenta y variable, y se controlan los niveles en sangre para valorar la eficacia. [[K7 s. 2035]]' },
    { t: 'La analgesia que logra la lidocaína sistémica puede durar más que el efecto farmacocinético del fármaco.', d: true, n: 'La analgesia puede durar más de lo previsto por el perfil farmacocinético del anestésico local y romper el círculo del dolor. [[K7 s. 2035]]' },
    { t: 'Los acúfenos durante una infusión de lidocaína sugieren toxicidad.', d: true, n: 'Para evitar que aparezcan convulsiones, la infusión se enlentece o se detiene. [[K7 s. 2035]]' },
    { t: 'En la neuralgia posherpética, el parche de lidocaína se aplica sobre una lesión cutánea abierta.', d: false, n: 'La zona de aplicación debe ser de piel seca e íntegra. [[K7 s. 2036]]' },
  ],
};
VERI.sorular['ag01e-3'] = {
  no: 3, kok: 'Vía, duración y seguridad en el tratamiento con opioides', kagit: 'Paper B · Dolor', kaynak: '[[K7 s. 2037–2041]]',
  onermeler: [
    { t: 'Al retirar el parche de fentanilo, la absorción transdérmica termina de inmediato.', d: false, n: 'La absorción del fentanilo acumulado en la dermis continúa durante varias horas. [[K7 s. 2041]]' },
    { t: 'En un paciente que desarrolla tolerancia, el estreñimiento puede persistir.', d: true, n: 'La sedación y las náuseas pueden atenuarse, mientras que el estreñimiento persiste en muchos pacientes. [[K7 s. 2037]]' },
    { t: 'La posición de un catéter espinal permanente se confirma con fluoroscopia con contraste.', d: true, n: 'La eficacia se comprueba con un catéter temporal, y la posición del catéter permanente se muestra con contraste. [[K7 s. 2038]]' },
    { t: 'Un granuloma en la punta de un catéter intratecal puede reducir la analgesia.', d: true, n: 'La masa inflamatoria en la punta puede reducir la eficacia del sistema. [[K7 s. 2039]]' },
    { t: 'Durante el tratamiento con opioides por vía espinal, el hematoma epidural puede manifestarse con unos días de retraso.', d: true, n: 'Los síntomas pueden aparecer justo después de la colocación o varios días más tarde. [[K7 s. 2040]]' },
  ],
};

const AG01E_NAV = [
  ['nonopioid', 'Paracetamol y AINE'], ['noropati', 'Dolor neuropático'], ['spazm', 'Espasmo y distonía'],
  ['steroid', 'Corticoesteroides'], ['lokal', 'Anestésico local y clonidina'], ['oral', 'Opioides orales'],
  ['spinal', 'Tratamiento espinal'], ['deri', 'Parche de fentanilo'], ['p1', 'Part I'], ['p2', 'Part II'], ['ozet', 'Resumen'],
];

// Seçim, mekanizma, klinik karşılık ve şeklin kaynaklı okuma metni.
const AG01E_SEMA = {
  yolsec: [
    ['El dolor ha cambiado', 'Aumento marcado o cambio de carácter', 'Reexaminar el diagnóstico y la evolución de la enfermedad', 'Un aumento marcado del dolor o un cambio marcado de su cualidad obliga a reevaluar si el diagnóstico es suficiente y si la enfermedad ha progresado. [[K7 s. 2038]] En el paciente con cáncer también se valora la contribución de tratamientos adicionales como la cirugía, la radioterapia, la quimioterapia, el tratamiento hormonal o la neurólisis. [[K7 s. 2038]]'],
    ['Vía oral insuficiente', 'El paciente solicita una dosis adicional para el dolor irruptivo', 'Analgesia controlada por el paciente', 'Cuando el tratamiento oral no logra una respuesta suficiente, la infusión parenteral es una opción. [[K7 s. 2038]] En un sistema portátil, la administración controlada por el paciente permite que él mismo trate el dolor irruptivo, además de la analgesia continua que necesita. [[K7 s. 2038]]'],
    ['Vía espinal elegida', 'Respuesta analgésica con catéter temporal', 'Control de la posición para el sistema permanente', 'Antes de pasar al sistema permanente se comprueba si el catéter temporal proporciona analgesia. [[K7 s. 2038]] Demostrar la eficacia y confirmar la posición anatómica correcta del catéter permanente son dos valoraciones distintas. [[K7 s. 2038]]'],
    ['El efecto de la bomba ha disminuido', 'Tolerancia o granuloma en la punta', 'Distinguir la causa probable', 'El problema más frecuente del tratamiento con opioides intratecales suele ser la tolerancia, de desarrollo lento. [[K7 s. 2040]] La aparición de una masa inflamatoria en la punta del catéter también puede reducir la eficacia del tratamiento, por lo que puede ser otra explicación del mismo hallazgo clínico. [[K7 s. 2039]]'],
  ],
  plato: [
    ['25 µg/h', '12–40 h desde el inicio hasta la meseta', 'Sin nivel medio indicado', 'El libro recoge esta velocidad de liberación del parche, pero no da un valor numérico para el nivel plasmático medio. [[K7 s. 2041]]'],
    ['50 µg/h', '12–40 h desde el inicio hasta la meseta', 'Nivel medio de 1 ng/mL', 'La concentración plasmática media indicada para este parche es de 1 ng/mL, y la velocidad de liberación del fármaco puede variar entre pacientes. [[K7 s. 2041]]'],
    ['75 µg/h', '12–40 h desde el inicio hasta la meseta', 'Nivel medio de 1,5 ng/mL', 'Con este parche la concentración plasmática media alcanza 1,5 ng/mL; por el depósito cutáneo, la absorción no termina de inmediato aunque se retire el parche. [[K7 s. 2041]]'],
    ['100 µg/h', '12–40 h desde el inicio hasta la meseta', 'Nivel medio de 2 ng/mL', 'Para la velocidad nominal más alta, el libro indica una media de 2 ng/mL; el aumento del nivel plasmático no se completa en el momento de la primera aplicación. [[K7 s. 2041]]'],
  ],
  cox: [
    ['Paracetamol', 'Disminuye la síntesis de prostaglandinas', 'Analgesia y antipiresis', 'El paracetamol puede administrarse por vía oral o intravenosa e inhibe la síntesis de prostaglandinas. [[K7 s. 2030]] Disminuyen el dolor y la fiebre, pero no cabe esperar un efecto antiinflamatorio marcado. [[K7 s. 2030]]'],
    ['COX-1', 'Moco y tromboxano A₂', 'Efectos gástricos y plaquetarios', 'La COX-1, presente en muchos tejidos, favorece la producción de moco protector en el estómago y, en las plaquetas, la síntesis de tromboxano A₂, que permite la agregación. [[K7 s. 2030]]'],
    ['COX-2', 'Inducida por la inflamación', 'Equilibrio entre úlcera y trombosis', 'Con los inhibidores selectivos como el celecoxib, el riesgo de úlcera péptica es menor, pero aumenta el riesgo de episodios trombóticos, incluido el infarto de miocardio. [[K7 s. 2030–2031]] Por este motivo el rofecoxib fue retirado del mercado de EE. UU. [[K7 s. 2031]]'],
  ],
  sinir: [
    ['Recaptación', 'Serotonina / noradrenalina', 'Efecto analgésico', 'La inhibición de la recaptación presináptica de serotonina, de noradrenalina o de ambas contribuye tanto a la analgesia como al efecto antidepresivo. [[K7 s. 2031–2032]]'],
    ['Descarga espontánea', 'Actividad neural patológica', 'Opción anticonvulsiva', 'Los anticonvulsivos pueden inhibir las descargas nerviosas espontáneas, que son especialmente importantes en la neuralgia del trigémino y en la neuropatía diabética. [[K7 s. 2034–2035]]'],
    ['Dolor refractario', 'Agitación o psicosis', 'Opción neuroléptica', 'En el dolor neuropático refractario, los neurolépticos pueden resultar útiles en ocasiones. Se pueden considerar sobre todo si el dolor se acompaña de agitación marcada o signos psicóticos. [[K7 s. 2033]]'],
  ],
  kas: [
    ['Espasmo', 'Agonismo α₂ central', 'Tizanidina', 'El espasmo muscular de la esclerosis múltiple, la lumbalgia o la diplejía espástica puede responder a la tizanidina. [[K7 s. 2033]] La ciclobenzaprina también puede ser útil, pero su mecanismo de acción exacto se desconoce. [[K7 s. 2033]]'],
    ['Espasticidad', 'Receptor GABA-B', 'Baclofeno intratecal continuo', 'El baclofeno puede ser eficaz, mediante infusión intratecal continua, sobre todo en el espasmo causado por esclerosis múltiple o lesión medular. [[K7 s. 2033]]'],
    ['Distonía focal', 'Liberación de acetilcolina en la terminal motora ↓', 'Onabotulinumtoxina A', 'La toxina inyectada bloquea la liberación de acetilcolina en las terminales de los nervios motores; este efecto no se observa en las fibras sensitivas. [[K7 s. 2042]] Los estudios respaldan su uso en la distonía focal y la espasticidad debidas a contracción involuntaria. [[K7 s. 2042]]'],
  ],
  steroid: [
    ['Glucocorticoide', 'Dosis altas / uso prolongado', 'Efectos metabólicos y tisulares', 'Una actividad excesiva de tipo glucocorticoide puede causar hipertensión, hiperglucemia y aspecto cushingoide. [[K7 s. 2034]] En el paciente diabético, la glucemia también puede subir tras la inyección. [[K7 s. 2034]]'],
    ['Mineralocorticoide', 'Retención de sodio', 'Riesgo de insuficiencia cardiaca', 'Una actividad excesiva de tipo mineralocorticoide produce retención de sodio e hipopotasemia y puede desencadenar una insuficiencia cardiaca congestiva. [[K7 s. 2034]]'],
    ['Partícula', 'Inyección intraarterial accidental', 'Oclusión y lesión neural', 'Muchos preparados son suspensiones, y el tamaño de las partículas puede influir en el riesgo de lesión neural en una inyección intraarterial accidental. [[K7 s. 2034]] El libro prefiere la dexametasona en zonas muy vascularizadas como la cabeza y el cuello, por el tamaño relativamente pequeño de sus partículas. [[K7 s. 2034]]'],
  ],
  infuzyon: [
    ['Inicio', 'Lidocaína o procaína', 'Bolo lento / infusión continua', 'La administración sistémica produce sedación y analgesia central, y se usa en ocasiones en el dolor neuropático. [[K7 s. 2035]] La analgesia puede superar la duración del efecto farmacocinético del fármaco y romper el círculo del dolor. [[K7 s. 2035]]'],
    ['Toxicidad', 'Acúfenos, nistagmo o sedación', 'Enlentecer / detener la infusión', 'Cuando aparecen habla farfullante, acúfenos, sedación excesiva o nistagmo, la infusión se enlentece o se interrumpe para evitar que aparezcan convulsiones. [[K7 s. 2035]]'],
    ['Respuesta favorable', 'Respuesta insuficiente al anticonvulsivo', 'Puede considerarse mexiletina oral', 'Si el anticonvulsivo no logra un alivio suficiente pero hay respuesta al anestésico local intravenoso, puede tratarse de un paciente que se beneficiaría de un tratamiento antiarrítmico oral prolongado. [[K7 s. 2035]]'],
  ],
  morfin: [
    ['Determinar la necesidad', 'Morfina oral de liberación inmediata', 'Semivida efectiva de 2–4 h', 'En el dolor oncológico moderado o intenso, la necesidad diaria total puede determinarse con morfina oral de liberación inmediata. [[K7 s. 2036]]'],
    ['Ajustar el mantenimiento', 'La misma dosis diaria total', 'Liberación prolongada, cada 8–24 h', 'Una vez determinada la necesidad diaria, la misma cantidad total puede administrarse con morfina de liberación prolongada a intervalos de 8–24 h, según el preparado. [[K7 s. 2036–2037]]'],
    ['Distinguir el dolor irruptivo', 'Dolor irruptivo durante el mantenimiento', 'Liberación inmediata si es necesario', 'En esta fase, la morfina de liberación inmediata se usa exclusivamente para el dolor irruptivo y solo si es necesaria. [[K7 s. 2037]] La pastilla de fentanilo transmucoso oral (200–1600 µg) es otra opción, pero su coste es muy alto. [[K7 s. 2037]]'],
  ],
};

const AG01E_RESIM = {
  pompa: {
    resim: '../img/agri/01e-pompa.webp', boy: 683, giris: 'En el corte, la espalda queda arriba y la pared abdominal anterior, abajo. Siga el trayecto que une la bomba con la punta del catéter. [[K7 s. 2039–2040]]',
    noktalar: [
      { x: 132, y: 555, ad: 'Bomba implantada', metin: 'El reservorio del fármaco está en la bomba de la pared abdominal anterolateral y se rellena a través de la piel a intervalos determinados. [[K7 s. 2039–2040]]' },
      { x: 43, y: 283, ad: 'Túnel en el flanco', metin: 'El catéter fino rodea la pared lateral por debajo del reborde costal y conecta la bomba de la pared abdominal con el espacio intratecal. [[K7 s. 2039–2040]]' },
      { x: 514, y: 153, ad: 'Punta intratecal posterior', metin: 'La punta del catéter, introducido por la entrada posterior, queda en el espacio intratecal; un granuloma formado allí puede reducir la eficacia de la liberación del fármaco. [[K7 s. 2039]]' },
    ],
  },
  bant: {
    resim: '../img/agri/01e-bant.webp', boy: 437, giris: 'Avance desde el compartimento que contiene el fármaco hacia la piel y localice la capa que determina la velocidad de paso. [[K7 s. 2041]]',
    noktalar: [
      { x: 511, y: 120, ad: 'Reservorio de fentanilo', metin: 'La gran cantidad de fentanilo del reservorio crea la fuerza impulsora que permite la difusión del fármaco a través de la piel. [[K7 s. 2041]]' },
      { x: 216, y: 160, ad: 'Membrana microporosa', metin: 'Esta membrana, situada entre el reservorio y la piel, limita la velocidad de salida del fármaco del parche. [[K7 s. 2041]]' },
      { x: 688, y: 174, ad: 'Polímero adhesivo', metin: 'El polímero adhesivo y la membrana limitadora de velocidad separan el reservorio del fármaco de la piel. [[K7 s. 2041]]' },
      { x: 355, y: 193, ad: 'Estrato córneo', metin: 'Esta capa de la superficie cutánea es la principal barrera para la absorción del fentanilo por vía transdérmica. [[K7 s. 2041]]' },
      { x: 767, y: 348, ad: 'Dermis', metin: 'La dermis actúa como depósito secundario; este depósito explica que la absorción continúe varias horas tras retirar el parche. [[K7 s. 2041]]' },
    ],
  },
};

function ag01eSekil(id, baslik) {
  const dallar = AG01E_SEMA[id];
  const liste = dallar && id !== 'plato' ? '<ul class="ag01e-liste">' + dallar.map(d => '<li><b>' + d[0] + '.</b> ' + d[3] + '</li>').join('') + '</ul>' : '';
  const okuma = AG01E_RESIM[id] ? AG01E_RESIM[id].noktalar.map(n => '<p><b>'+n.ad+'.</b> '+n.metin+'</p>').join('') : id === 'plato' ? dallar.map(d => '<p>' + d[3] + '</p>').join('') : '';
  return liste + '<div class="viz ag01e-sekil"><div class="viz-head"><h3>' + baslik + '</h3></div><div data-viz="ag01e_' + id + '">' + okuma + '</div><p class="viz-cap" aria-live="polite"></p></div>';
}

SAYFALAR['dersler/agri/01e'] = {
  grup: 'dersler', eyebrow: 'Dolor · Capítulo 1 · Lección 01e', baslik: 'Tratamiento farmacológico del dolor crónico',
  lede: 'En el dolor neuropático, las descargas nerviosas espontáneas; en el espasmo, la actividad muscular; y en el dolor oncológico, la analgesia durante todo el día y el dolor irruptivo son objetivos terapéuticos distintos. [[K7 s. 2033–2037]]',
  html: `
<nav class="wrap ders-nav" aria-label="En esta lección">${AG01E_NAV.map(([id,ad]) => '<button type="button" data-scroll="ag01e-' + id + '">' + ad + '</button>').join('')}</nav>
<section class="wrap blk ders-sec" id="ag01e-nonopioid">
<h2>¿Qué riesgo destaca al elegir paracetamol y AINE?</h2>
<p>Entre los analgésicos orales no opioides se encuentran los salicilatos, el paracetamol y los antiinflamatorios no esteroideos (AINE). [[K7 s. 2030]] Las prostaglandinas aumentan la sensibilidad a los estímulos nociceptivos y refuerzan la señal dolorosa. [[K7 s. 2030]]</p>
${ag01eSekil('cox','COX-1 y agregación plaquetaria')}
<p>La inhibición de la ciclooxigenasa (COX) por los AINE explica sus efectos analgésico, antipirético y antiinflamatorio. [[K7 s. 2030]] Es probable que tengan efectos tanto periféricos como centrales; el dolor posquirúrgico, sobre todo tras cirugía ortopédica y ginecológica, puede responder bien. [[K7 s. 2030–2031]] <a href="#/dersler/farmakoloji/10c">Farmacología de la COX y del paracetamol</a></p>
<ul class="ag01e-liste">
<li><b>Paracetamol e hígado.</b> Tiene pocos efectos adversos, pero a dosis altas es hepatotóxico. [[K7 s. 2030]] El límite diario superior que da el libro para el adulto es de 3000 mg; el límite anterior se indica como 4000 mg/día. [[K7 s. 2030]] La isoniazida, la zidovudina, los barbitúricos y el alcohol pueden aumentar la toxicidad. [[K7 s. 2030]]</li>
<li><b>Absorción y eliminación.</b> Los no opioides orales se absorben bien en el intestino; aunque los alimentos retrasan la absorción, no modifican la biodisponibilidad. [[K7 s. 2031]] La mayoría se une en alto grado a proteínas (&gt;80%) y puede desplazar de su sitio de unión a fármacos como la warfarina. [[K7 s. 2031]] Por el metabolismo hepático y la eliminación renal, en la disfunción hepática o renal se reduce la dosis o se elige una alternativa. [[K7 s. 2031]]</li>
<li><b>Estómago y riñón.</b> El aumento de dosis está limitado sobre todo por la úlcera péptica y la insuficiencia renal. [[K7 s. 2030]] Con la aspirina y otros AINE pueden aparecer molestias gástricas, pirosis, náuseas y úlcera de la mucosa gástrica. [[K7 s. 2031]] El diclofenaco en gel o en parche puede causar menos molestias gástricas que por vía oral. [[K7 s. 2031]] La lesión renal aguda puede aparecer sobre todo en quienes ya tienen disfunción renal. [[K7 s. 2031]]</li>
<li><b>Plaquetas.</b> Salvo con los inhibidores selectivos de la COX-2, disminuye la agregación. [[K7 s. 2031]] El efecto de la aspirina es irreversible y dura 1–2 semanas; con los demás AINE el efecto es reversible y dura unas cinco semividas de eliminación (24–96 h). [[K7 s. 2031]] En la mayoría de los procedimientos ambulatorios, este efecto no aumenta de forma notable la frecuencia de sangrado posoperatorio. [[K7 s. 2031]]</li>
<li><b>Otros riesgos.</b> Pueden aparecer mareo, cefalea y somnolencia. [[K7 s. 2031]] Si coexisten pólipos nasales, rinitis y asma, el broncoespasmo puede agravarse. [[K7 s. 2031]] En un niño con varicela o gripe, la aspirina puede desencadenar un síndrome de Reye, por lo que no debe usarse. [[K7 s. 2031]]</li>
</ul></section>
<section class="wrap blk ders-sec" id="ag01e-noropati">
<h2>Elección del coadyuvante en el dolor neuropático</h2>
<p>Los antidepresivos son útiles sobre todo en el dolor neuropático, y la dosis necesaria para la analgesia es menor que la del tratamiento de la depresión. [[K7 s. 2031]]</p>
${ag01eSekil('sinir','¿Cómo cambia la recaptación en la sinapsis?')}
<h3>Antidepresivos</h3>
<p>Los antiguos tricíclicos parecen más eficaces en la analgesia que los inhibidores selectivos de la recaptación de serotonina (ISRS). [[K7 s. 2032]] Los inhibidores de la recaptación de serotonina y noradrenalina (IRSN) pueden ofrecer el mejor equilibrio entre analgesia y efectos adversos. [[K7 s. 2032]] Los antidepresivos potencian el efecto de los opioides y con frecuencia mejoran el patrón de sueño. [[K7 s. 2032]] <a href="#/dersler/farmakoloji/18b">Farmacología de los antidepresivos</a></p>
<p>El libro describe, en el conjunto del grupo, un marcado primer paso hepático y una elevada unión a proteínas. [[K7 s. 2032]] La mayoría son lipófilos, tienen un gran volumen de distribución y una semivida de eliminación de 1–4 días, y muchos tienen metabolitos activos. [[K7 s. 2032]]</p>
<ul class="ag01e-liste">
<li><b>Del receptor al efecto adverso.</b> Los efectos antimuscarínicos causan sequedad de boca, dificultad de acomodación, retención urinaria y estreñimiento. [[K7 s. 2032]] Los efectos antihistamínicos pueden causar sedación y aumento del pH gástrico, y el bloqueo α-adrenérgico, hipotensión ortostática. [[K7 s. 2032]] El efecto similar a la quinidina se asocia con bloqueo auriculoventricular, prolongación del QT y torsades de pointes. [[K7 s. 2032]]</li>
<li><b>Dos IRSN.</b> El milnaciprán y la duloxetina están aprobados en EE. UU. para el tratamiento de la fibromialgia. [[K7 s. 2032]] La semivida del milnaciprán es de 8 h, se metaboliza muy poco en el hígado y la mayor parte se elimina sin cambios por la orina. [[K7 s. 2032]] La duloxetina también es útil en el dolor neuropático y la depresión; su semivida es de 12 h y la mayoría de sus metabolitos hepáticos se eliminan por la orina. [[K7 s. 2032]]</li>
<li><b>Antes de elegir un IRSN.</b> Entre las contraindicaciones absolutas o relativas figuran la hipersensibilidad conocida, el uso de fármacos de acción central, incluidos los inhibidores de la monoaminooxidasa (IMAO), la disfunción hepática o renal, el glaucoma de ángulo estrecho no controlado y las ideas suicidas. [[K7 s. 2032]]</li>
<li><b>Seguimiento con un IRSN.</b> Los efectos descritos con más frecuencia son náuseas, vómitos, estreñimiento, sequedad de boca, cefalea, mareo, insomnio, sudoración excesiva, sofocos, palpitaciones e hipertensión. [[K7 s. 2032]]</li>
</ul>
<h3>Anticonvulsivos y neurolépticos</h3>
<p>Entre los anticonvulsivos de uso frecuente se encuentran la fenitoína, la carbamazepina, el ácido valproico, el clonazepam y la gabapentina. [[K7 s. 2035]] El libro describe este grupo, en general, por su elevada unión a proteínas y su semivida relativamente larga. [[K7 s. 2035]] <a href="#/dersler/farmakoloji/18c">Farmacología de los anticonvulsivos por fármaco</a></p>
<ul class="ag01e-liste">
<li><b>Indicación y respuesta.</b> La pregabalina está aprobada para la neuropatía periférica diabética y la fibromialgia, y se usa mucho también en otros dolores neuropáticos. [[K7 s. 2035]] La lamotrigina y el topiramato pueden ser eficaces, y el levetiracetam y la oxcarbazepina también se han usado como coadyuvantes. [[K7 s. 2035]] La gabapentina y la pregabalina pueden ser útiles además como coadyuvantes en el dolor posoperatorio agudo. [[K7 s. 2035]]</li>
<li><b>Seguimiento.</b> Como la carbamazepina se absorbe de forma lenta e impredecible, se controlan los niveles en sangre para lograr el mejor efecto. [[K7 s. 2035]] La fenitoína puede ser eficaz, pero puede causar hiperplasia gingival. [[K7 s. 2035]]</li>
<li><b>Bloqueo de la dopamina.</b> El beneficio de la flufenazina, el haloperidol, la clorpromazina y la perfenazina se relaciona probablemente con el bloqueo de los receptores dopaminérgicos mesolímbicos. [[K7 s. 2033]] El bloqueo nigroestriatal puede causar facies inexpresiva, marcha con pasos cortos y cada vez más rápidos, rigidez en rueda dentada y bradicinesia. [[K7 s. 2033]]</li>
<li><b>Trastornos del movimiento agudos y tardíos.</b> La crisis oculógira y la tortícolis son distonías agudas. [[K7 s. 2033]] Con el uso prolongado pueden aparecer acatisia (incapacidad de permanecer quieto) o discinesia tardía (movimientos coreoatetósicos involuntarios de la lengua, chasquido de labios, inestabilidad del tronco). [[K7 s. 2033]] Muchos neurolépticos tienen además efectos antihistamínicos, antimuscarínicos y bloqueantes α-adrenérgicos. [[K7 s. 2033]]</li>
</ul></section>
<section class="wrap blk ders-sec" id="ag01e-spazm">
<h2>Espasmo muscular, espasticidad y distonía focal</h2>
<p>Los antiespasmódicos pueden ser útiles en las distensiones musculoesqueléticas y en el dolor que acompaña al espasmo o a la contractura. [[K7 s. 2033]]</p>
${ag01eSekil('kas','Acción de la toxina botulínica en la terminal del nervio motor')}
<p class="note"><b>Si se suspende el baclofeno.</b> La suspensión brusca del tratamiento intratecal se ha asociado con fiebre, alteración de la consciencia, espasticidad o rigidez marcadas, rabdomiólisis y muerte. [[K7 s. 2033]]</p>
<p>Ha aumentado el uso de inyecciones de onabotulinumtoxina A en los síndromes dolorosos, y en EE. UU. cuenta con la aprobación de la FDA para la prevención de la migraña crónica. [[K7 s. 2042]] Para explicar la analgesia se han propuesto la mejora del flujo sanguíneo local, la resolución del espasmo y el alivio de la compresión muscular sobre las fibras nerviosas. [[K7 s. 2042]]</p></section>
<section class="wrap blk ders-sec" id="ag01e-steroid">
<h2>Perfil de acción de los corticoesteroides y riesgo de la inyección</h2>
<p>Los glucocorticoides se usan en el tratamiento del dolor por su efecto antiinflamatorio y su posible efecto analgésico. [[K7 s. 2033]] Pueden aplicarse por vía tópica u oral, y también por vía intravenosa, subcutánea, intrabursal, intraarticular o epidural. [[K7 s. 2033]]</p>
${ag01eSekil('steroid','Si una partícula de la suspensión llega a una rama arterial')}
<p>Con dosis altas o uso prolongado pueden aparecer predisposición a la infección, úlcera péptica, osteoporosis, necrosis aséptica de la cabeza femoral, miopatía proximal, cataratas y, rara vez, psicosis. [[K7 s. 2034]]</p>
<h3>Comparación de siete preparados</h3>
<p>Cada ficha muestra primero las vías de administración y después la potencia glucocorticoide y mineralocorticoide relativa, la dosis equivalente y la semivida. [[K7 s. 2034]]</p>
<div class="ag01e-kartlar">${[
  ['Hidrocortisona','Oral, inyectable, tópica','1','1','20','8–12'],
  ['Prednisona','Oral','4','0,8','5','12–36'],
  ['Prednisolona','Oral, inyectable','4','0,8','5','12–36'],
  ['Metilprednisolona','Oral, inyectable, tópica','5','0,5','4','12–36'],
  ['Triamcinolona','Oral, inyectable, tópica','5','0,5','4','12–36'],
  ['Betametasona','Oral, inyectable, tópica','25','0','0,75','36–72'],
  ['Dexametasona','Oral, inyectable, tópica','25','0','0,75','36–72'],
].map(([ad,yol,g,m,doz,saat]) => '<div class="card"><h4>'+ad+'</h4><p>'+yol+'<br>Potencia glucocorticoide '+g+' · Potencia mineralocorticoide '+m+'<br>Dosis equivalente '+doz+' mg · Semivida '+saat+' h. [[K7 s. 2034]]</p></div>').join('')}</div>
</section>
<section class="wrap blk ders-sec" id="ag01e-lokal">
<h2>Anestésico local y clonidina en el dolor neuropático</h2>
<p>Al administrar un anestésico local por vía sistémica se vigila la respuesta analgésica y también los signos precoces de toxicidad. [[K7 s. 2035]]</p>
${ag01eSekil('infuzyon','Flujo de la infusión ante signos de toxicidad')}
<ul class="ag01e-liste">
<li><b>Opciones intravenosas.</b> El libro indica para la lidocaína un total de 1–5 mg/kg en 5–30 min, y para la procaína un total de 200–400 mg en 1–2 h. [[K7 s. 2035]]</li>
<li><b>Durante la infusión.</b> El personal cualificado debe vigilar el ECG, la presión arterial, la respiración, la pulsioximetría y el estado mental, y debe disponerse de inmediato de todo el equipo de reanimación. [[K7 s. 2035]] <a href="#/dersler/farmakoloji/11a">Toxicidad de los anestésicos locales</a></li>
<li><b>Opción de continuación oral.</b> La mexiletina, antiarrítmico de clase IB, suele tolerarse bien; el libro la indica a dosis de 150–300 mg cada 6–8 h. [[K7 s. 2035]]</li>
<li><b>Aplicación local.</b> La lidocaína tópica en concentraciones de hasta el 5% puede ser útil en algunos dolores neuropáticos. [[K7 s. 2035]] Cada parche al 5% aprobado para la neuralgia posherpética contiene 700 mg de lidocaína. [[K7 s. 2035–2036]] Pueden aplicarse 1–3 parches sobre piel seca e íntegra; a 12 h de aplicación sigue un periodo de 12 h sin parche. [[K7 s. 2036]]</li>
</ul>
<h3>Reforzar la inhibición descendente con un agonista α₂</h3>
<p>El efecto principal de los agonistas α₂-adrenérgicos es activar las vías inhibidoras descendentes del asta posterior de la médula espinal. [[K7 s. 2036]] La administración epidural e intratecal es eficaz sobre todo en el dolor neuropático y en la tolerancia a los opioides. [[K7 s. 2036]]</p>
<p>La clonidina, agonista α₂ de acción directa, es un coadyuvante en el dolor intenso. [[K7 s. 2036]] Su dosis oral es de 0,1–0,3 mg dos veces al día; el parche transdérmico libera 0,1–0,3 mg al día y suele aplicarse durante 7 días. [[K7 s. 2036]] Añadida a un anestésico local o a un opioide en infusión epidural o intratecal, puede lograr sinergia, mayor duración de la analgesia o ambas cosas, sobre todo en el dolor neuropático. [[K7 s. 2036]]</p>
</section>
<section class="wrap blk ders-sec" id="ag01e-oral">
<h2>Opioides orales: dolor continuo y dolor irruptivo</h2>
<p>Al ajustar el tratamiento de mantenimiento en el dolor oncológico se valoran por separado la necesidad diaria total y los episodios transitorios de dolor a lo largo del día. [[K7 s. 2036–2037]]</p>
${ag01eSekil('morfin','Dolor irruptivo durante el mantenimiento con morfina oral')}
<p>Entre los opioides orales que se prescriben con frecuencia figuran la codeína, la oxicodona y la hidrocodona. [[K7 s. 2036]] Aunque se absorben bien, el primer paso hepático limita la cantidad que llega a la circulación sistémica. [[K7 s. 2036]] A la biotransformación y la conjugación hepáticas sigue la eliminación renal, y la codeína se convierte en morfina en el hígado. [[K7 s. 2036]] <a href="#/dersler/farmakoloji/10a">Receptores opioides y morfina</a> · <a href="#/dersler/farmakoloji/10b">Otros opioides y antagonistas</a></p>
<ul class="ag01e-liste">
<li><b>Tramadol.</b> Este opioide oral sintético inhibe además la recaptación neuronal de noradrenalina y serotonina. [[K7 s. 2036]] Su analgesia parece similar a la de la combinación de codeína y paracetamol, la depresión respiratoria es claramente menor y su efecto sobre el vaciado gástrico es pequeño. [[K7 s. 2036]] Por el riesgo de síndrome serotoninérgico, el libro considera el tramadol contraindicado en quienes toman ISRS, IRSN o IMAO. [[K7 s. 2036]]</li>
<li><b>Tapentadol.</b> Este agonista μ-opioide, usado en el dolor agudo y crónico, inhibe también la recaptación de noradrenalina. [[K7 s. 2037]] Las náuseas, los vómitos y el estreñimiento pueden ser menos frecuentes, pero por el riesgo de síndrome serotoninérgico no debe usarse junto con IMAO, ISRS o IRSN. [[K7 s. 2037]]</li>
<li><b>Hidromorfona y metadona.</b> La hidromorfona es una alternativa a la morfina, sobre todo en personas de edad avanzada y en la disfunción renal, por sus menores efectos adversos. [[K7 s. 2037]] La semivida de la metadona es de 15–30 h, pero el efecto clínico es más corto y variable, y suele durar 6–8 h. [[K7 s. 2037]]</li>
</ul>
<h3>Distinguir efecto adverso, tolerancia y dependencia</h3>
<p>Los efectos adversos de los opioides orales son similares a los de otras vías sistémicas. [[K7 s. 2036]] En el tratamiento a intervalos fijos suele hacer falta un laxante o un emoliente fecal, y la mayoría de los pacientes en tratamiento crónico con opioides siguen necesitando un emoliente fecal. [[K7 s. 2036–2037]]</p>
<ul class="ag01e-liste">
<li><b>Manejo de los síntomas.</b> Para las náuseas pueden usarse escopolamina transdérmica, meclozina oral o metoclopramida. [[K7 s. 2037]] Para la sedación excesiva, el libro indica dexanfetamina o metilfenidato, 5 mg por la mañana y 5 mg a primera hora de la tarde. [[K7 s. 2037]] También puede prescribirse naloxona para una posible depresión respiratoria por opioides. [[K7 s. 2037]]</li>
<li><b>Tolerancia.</b> Es la necesidad de dosis cada vez mayores para mantener la misma analgesia. [[K7 s. 2037]] Su desarrollo varía de una persona a otra; la sedación, las náuseas y la depresión respiratoria pueden disminuir, mientras que el estreñimiento con frecuencia persiste. [[K7 s. 2037]]</li>
<li><b>Dependencia física.</b> La suspensión brusca del fármaco o la reducción brusca y marcada de la dosis provoca síntomas de abstinencia. [[K7 s. 2037]] La dependencia física se desarrolla en todos los pacientes que reciben dosis altas durante mucho tiempo, y administrar un antagonista opioide también puede desencadenar la abstinencia. [[K7 s. 2037]]</li>
<li><b>Dependencia psicológica.</b> Se reconoce por los cambios de conducta en torno al deseo de conseguir el fármaco y es poco frecuente en los pacientes con cáncer. [[K7 s. 2037]]</li>
<li><b>Antagonista periférico.</b> La metilnaltrexona o el alvimopán, que no atraviesan la barrera hematoencefálica, pueden aliviar los efectos adversos sistémicos sin reducir de forma notable la analgesia. [[K7 s. 2037]]</li>
</ul></section>
<section class="wrap blk ders-sec" id="ag01e-spinal">
<h2>Cuando la vía oral no basta: infusión y bomba espinal</h2>
<p>Si el dolor se ha intensificado de forma marcada o ha cambiado de cualidad, se reevalúan la exactitud del diagnóstico y la posibilidad de que la enfermedad haya progresado. [[K7 s. 2038]] Si el régimen oral es insuficiente o no se tolera, pueden considerarse las vías intravenosa, espinal o transdérmica. [[K7 s. 2038]]</p>
${ag01eSekil('pompa','Sistema implantado: de la pared abdominal al espacio intratecal posterior')}
<p>En el dolor oncológico también pueden ser útiles la cirugía, la radioterapia, la quimioterapia, el tratamiento hormonal o la neurólisis. [[K7 s. 2038]] El opioide intramuscular rara vez es una opción adecuada, por la imprevisibilidad de la absorción y el retraso o la variabilidad del efecto clínico. [[K7 s. 2038]]</p>
<ul class="ag01e-liste">
<li><b>Vía parenteral.</b> Suele preferirse la administración intravenosa intermitente, la infusión intravenosa continua o ambas combinadas; la vía subcutánea también es posible. [[K7 s. 2038]] La función de analgesia controlada por el paciente de la bomba portátil permite al paciente administrarse una dosis adicional ante el dolor irruptivo. [[K7 s. 2038]]</li>
<li><b>Vía espinal.</b> En quienes tienen analgesia insuficiente con otras técnicas o efectos adversos inaceptables, el opioide epidural o intratecal proporciona analgesia con una dosis total menor y menos efectos adversos sistémicos. [[K7 s. 2038]] En comparación con el bolo intermitente, la infusión espinal continua reduce la necesidad de fármaco, los efectos adversos y la probabilidad de obstrucción del catéter. [[K7 s. 2038]] La morfina o la hidromorfona intratecales pueden causar a veces mioclonías. [[K7 s. 2038]]</li>
<li><b>Elección del sistema.</b> El catéter epidural o intratecal de larga duración puede colocarse por vía percutánea o implantarse quirúrgicamente. [[K7 s. 2038]] El paciente que puede caminar puede llevar una bomba externa ligera conectada al catéter epidural. [[K7 s. 2038]] Si la esperanza de vida se limita a semanas, es más adecuado un catéter epidural tunelizado; si es de unos meses o más, un sistema implantado. [[K7 s. 2039]]</li>
<li><b>Eficacia y posición.</b> Primero se comprueba la analgesia con un catéter temporal y después se confirma la posición correcta del catéter permanente con fluoroscopia con contraste. [[K7 s. 2038]] La bomba del sistema intratecal totalmente implantado puede programarse desde el exterior, y su reservorio se rellena por vía percutánea a intervalos regulares. [[K7 s. 2038–2039]]</li>
<li><b>Trayecto.</b> El decúbito lateral derecho permite acceder tanto al espacio intratecal como a la pared abdominal anterior. [[K7 s. 2039]] Por una incisión posterior se avanza la aguja hasta el espacio intratecal y el catéter, introducido a través de la aguja, se coloca en el espacio intratecal posterior. [[K7 s. 2039]] El extremo proximal se fija y el distal se tuneliza por debajo del reborde costal alrededor de la pared lateral hasta la bomba de la pared abdominal anterolateral. [[K7 s. 2039–2040]]</li>
</ul>
${ag01eSekil('yolsec','Duración esperada y elección del sistema en el tratamiento espinal')}
<h3>Si el efecto disminuye o aparece una complicación</h3>
<ul class="ag01e-liste">
<li><b>Tolerancia y granuloma.</b> El problema más frecuente es la tolerancia al opioide intratecal, que suele desarrollarse con lentitud, aunque su curso no siempre es lento. [[K7 s. 2040]] La masa inflamatoria en la punta del catéter también puede reducir la eficacia. [[K7 s. 2039]]</li>
<li><b>Opciones coadyuvantes.</b> Las opciones son bupivacaína o ropivacaína (2–24 mg/día) junto con un anestésico local intermitente o un opioide, clonidina o baclofeno, agonista de los receptores GABA. [[K7 s. 2040]] La clonidina es útil sobre todo en el dolor neuropático; a dosis altas aumenta la probabilidad de hipotensión y bradicardia. [[K7 s. 2040]]</li>
<li><b>Al leer las unidades de la clonidina.</b> El libro da en la misma frase los intervalos de 2–4 µg/kg/h y de 48–800 µg/día, y no explica en qué condiciones se aplica cada uno. [[K7 s. 2040]] No son un par de dosis cuya equivalencia se muestre en la fuente. [[K7 s. 2040]]</li>
<li><b>Infección y error.</b> Pueden aparecer infección cutánea local, infección del bolsillo de la bomba, meningitis y otras infecciones. [[K7 s. 2040]] Un manguito impregnado de plata cerca del orificio de salida puede reducir las infecciones superficiales. [[K7 s. 2040]] Los errores de programación, de llenado del reservorio o de dilución del fármaco pueden causar daño permanente o la muerte. [[K7 s. 2040]]</li>
<li><b>Hematoma y respiración.</b> El hematoma epidural puede manifestarse justo después de la colocación o días más tarde. [[K7 s. 2040]] En la depresión respiratoria por sobredosis de opioide espinal, se reduce la velocidad de infusión de la bomba al mínimo y puede iniciarse una infusión intravenosa de naloxona. [[K7 s. 2040–2041]]</li>
</ul></section>
<section class="wrap blk ders-sec" id="ag01e-deri">
<h2>Parche de fentanilo: inicio lento, final retrasado</h2>
<p>Sobre todo cuando no puede tomarse medicación oral, el fentanilo transdérmico puede ser una alternativa a la morfina oral de liberación prolongada o a la oxicodona. [[K7 s. 2041]]</p>
${ag01eSekil('bant','Capas por las que el fármaco pasa a la piel en un parche con reservorio')}
<p>En el diseño descrito por el libro, 10 mg de fentanilo crean una fuerza impulsora elevada para la difusión transdérmica. [[K7 s. 2041]] La principal barrera para la absorción por la piel es el estrato córneo, y la dermis actúa como depósito secundario. [[K7 s. 2041]] Tras retirar el parche, la absorción puede continuar durante horas, y por esta vía se evita el primer paso hepático. [[K7 s. 2041]]</p>
<ul class="ag01e-liste">
<li><b>Velocidad nominal y duración.</b> En el libro, los parches de 25, 50, 75 y 100 µg/h aportan fármaco durante 2–3 días. [[K7 s. 2041]] La equivalencia del parche más grande se da en la fuente como 60 mg/día de morfina intravenosa. [[K7 s. 2041]]</li>
<li><b>Meseta.</b> El fentanilo en sangre alcanza la meseta en 12–40 h. [[K7 s. 2041]] Las concentraciones medias son de 1 ng/mL para 50 µg/h, de 1,5 ng/mL para 75 µg/h y de 2 ng/mL para 100 µg/h. [[K7 s. 2041]] Por la variabilidad entre pacientes, el libro indica una velocidad de liberación real de 50–200 µg/h. [[K7 s. 2041]]</li>
<li><b>Necesidad cambiante.</b> Las principales desventajas son el inicio lento de la liberación del fármaco y que la dosis no puede modificarse con rapidez según la necesidad cambiante de opioide. [[K7 s. 2041]] El desvío de los parches a un uso indebido se ha asociado con numerosas muertes accidentales. [[K7 s. 2041]]</li>
</ul>
${ag01eSekil('plato','Velocidad de liberación del parche y concentración media en meseta')}
<h3>Beneficio y riesgo en el dolor crónico no oncológico</h3>
<p>La dependencia física, el trastorno por consumo de opioides, la sobredosis, los cambios endocrinos, el deterioro de la función inmunitaria, la hiperalgesia y la depresión respiratoria potencialmente mortal son riesgos importantes de los opioides. [[K7 s. 2041]] En el dolor crónico no oncológico, los riesgos pueden superar el beneficio esperado u obtenido, por lo que se cuestiona la eficacia y la idoneidad del tratamiento. [[K7 s. 2041]] El libro menciona la guía sobre la prescripción de opioides en el dolor crónico que los Centros para el Control y la Prevención de Enfermedades de EE. UU. publicaron en 2016 para reducir los riesgos. [[K7 s. 2041]]</p>
</section>
<section class="wrap blk ders-sec" id="ag01e-p1"><h2>Part I · Verdadero–falso múltiple</h2>
<div class="viz"><div data-viz="mtf" data-q="ag01e-1"></div></div>
<div class="viz"><div data-viz="mtf" data-q="ag01e-2"></div></div>
<div class="viz"><div data-viz="mtf" data-q="ag01e-3"></div></div></section>
<section class="wrap blk ders-sec" id="ag01e-p2"><h2>Part II · SOE 3–4</h2>
<div class="card soe-soru"><h3>Pregunta inicial</h3><p>En un paciente con cáncer que recibe opioides orales, cuando cambia la cualidad del dolor, ¿por dónde empieza la valoración? Si el tratamiento oral ya no se tolera, ¿cómo elige la vía de administración y el sistema de larga duración?</p></div>
<h3>Esquema de respuesta</h3><ol class="iskelet">
<li>Reevalúo el origen del dolor y la progresión de la enfermedad, y en el caso adecuado reviso la cirugía, la radioterapia, la quimioterapia, el tratamiento hormonal o la neurólisis. [[K7 s. 2038]]</li>
<li>Valoro la administración intravenosa intermitente o continua y la analgesia controlada por el paciente para los episodios irruptivos. [[K7 s. 2038]] Si la necesidad cambia con rapidez, influyen en mi elección el inicio lento del parche de fentanilo y que la absorción continúe tras retirarlo. [[K7 s. 2041]]</li>
<li>Si la analgesia es insuficiente o los efectos adversos sistémicos son inaceptables, valoro la vía espinal y compruebo la eficacia con un catéter temporal. [[K7 s. 2038]] Si la esperanza de vida se limita a semanas, valoro el catéter epidural tunelizado. Si es de meses o más, valoro la bomba implantada. [[K7 s. 2039]]</li>
<li>Confirmo con contraste la posición del catéter permanente y, en el seguimiento, tengo presentes la tolerancia, el granuloma de la punta, la infección, el hematoma y la depresión respiratoria. [[K7 s. 2038–2041]]</li></ol>
<div class="note"><b>Dibuje / Explique.</b> Señale la punta intratecal posterior y la bomba de la pared abdominal anterolateral, y únalas con el catéter que rodea la pared lateral por debajo del reborde costal. [[K7 s. 2039–2040]]</div>
<h3>Posibles preguntas adicionales</h3><ul><li>¿Cómo distingue el aumento de la necesidad de dosis de los síntomas de la suspensión brusca del fármaco?</li><li>En la sobredosis de opioide espinal, ¿qué dos pasos explicaría con respecto a la bomba y al antagonista?</li><li>¿Qué tejido mantiene la absorción tras retirar el parche?</li></ul></section>
<section class="wrap blk ders-sec" id="ag01e-ozet"><h2>Resumen</h2><ul class="ozet">
<li>Al elegir un AINE, valore conjuntamente los riesgos plaquetario, gástrico, renal y trombótico. [[K7 s. 2030–2031]]</li>
<li>En el dolor neuropático, con un antidepresivo la analgesia puede lograrse con una dosis menor que la del tratamiento de la depresión, y los anticonvulsivos pueden inhibir las descargas espontáneas. [[K7 s. 2031–2032]] [[K7 s. 2034–2035]]</li>
<li>Al vigilar la respuesta al anestésico local intravenoso, busque también los signos precoces de toxicidad. [[K7 s. 2035]]</li>
<li>En el dolor oncológico, distinga la dosis de mantenimiento de la dosis para el dolor irruptivo y, cuando cambie la cualidad del dolor, reevalúe el diagnóstico y la evolución de la enfermedad. [[K7 s. 2036–2038]]</li>
<li>La liberación del fármaco es distinta en la bomba intratecal y en el parche transdérmico; la absorción del fármaco no termina de inmediato al retirarlo. [[K7 s. 2038–2041]]</li>
</ul><div data-viz="tamam" data-modul="agri" data-bolum="01e"></div>
<nav class="ders-gec" aria-label="Paso entre lecciones"><a href="#/dersler/agri/01d">← Dolor neuropático, herpes zóster, cefalea, dolor abdominal y dolor oncológico</a><a href="#/dersler/agri/01f">Siguiente: Tratamiento intervencionista: bloqueos nerviosos de cabeza y cuello y paravertebrales →</a></nav></section>`,
};
