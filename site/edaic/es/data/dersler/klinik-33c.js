VERI.sorular = VERI.sorular || {};
(function () {
  'use strict';

  const K8 = (s) => `[[K8 C2 s. ${s}]]`;
  const K8A = (s) => `[[K8 C1 s. ${s}]]`;
  const sekil = (id, baslik, alt = '') =>
    `<div class="viz"><div class="viz-head"><h3>${baslik}</h3></div><div data-viz="kl33c_${id}"></div><p class="viz-cap" aria-live="polite"></p>${alt ? `<p class="viz-foot">${alt}</p>` : ''}</div>`;

  const NAV = [
    ['olum', 'Mortalidad materna'],
    ['htn', 'Trastornos hipertensivos'],
    ['trombosit', 'Trombocitopenia'],
    ['vwd', 'EvW y trombofilia'],
    ['heparin', 'Anticoagulación'],
    ['solunum', 'Obesidad y pulmón'],
    ['kalp', 'Cardiopatía'],
    ['ppkmp', 'MCPP'],
    ['noro', 'Neurología y opioides'],
    ['makat', 'Nalgas y versión'],
    ['acil', 'Urgencias obstétricas'],
    ['cerrahi', 'Cirugía no obstétrica'],
    ['p1', 'Part I'],
    ['p2', 'Part II'],
    ['ozet', 'Resumen']
  ];

  SAYFALAR['dersler/klinik/33c'] = {
    grup: 'dersler',
    eyebrow: 'Anestesia clínica · Capítulo 33 · Lección 33c · Suplemento de Miller',
    baslik: 'Comorbilidades raras en el embarazo, coagulopatías, cardiopatía y miocardiopatía periparto (MCPP)',
    lede: `En la gestante con una enfermedad asociada, dos preguntas determinan el plan: ¿es seguro el bloqueo neuroaxial? ¿Tolerará la circulación la carga del parto? ${K8('469–471')}`,
    html: `
<nav class="wrap ders-nav" aria-label="En esta lección">${NAV.map(([id, ad], i) => `<button type="button" data-scroll="kl33c-${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="kl33c-olum">
  <h2>¿Por qué mueren las madres?</h2>
  <p class="intro">En el periodo que recoge Miller, las principales causas en el mundo son la hemorragia, los trastornos hipertensivos y la sepsis. ${K8(472)} En EE. UU., en 2006–2010, las enfermedades cardiovasculares ocuparon el primer lugar. ${K8(472)} Los datos de K7 están en la <a href="#/dersler/klinik/18a">Lección 18a</a>.</p>
  ${sekil('olum', 'Causas de muerte relacionada con el embarazo en EE. UU., 2006–2010', `Los porcentajes son los del libro; no se muestran las causas que no figuran en él. ${K8(472)}`)}
  <ul>
    <li><b>Mundo:</b> En 2015 murieron unas 303.000 madres; cerca del 99% en regiones en desarrollo. ${K8(472)} La medición es difícil porque muchas muertes no se contabilizan. ${K8(472)}</li>
    <li><b>EE. UU.:</b> En el periodo estudiado, la tasa descendió en el mundo, pero aumentó en EE. UU. ${K8(472)} No se conoce bien la causa; la edad materna avanzada, la obesidad, la cesárea y las enfermedades previas al embarazo son factores posibles. ${K8(472)} En esta serie, el riesgo fue mayor en las mujeres negras no hispanas. ${K8(472)}</li>
    <li><b>Cambio con el tiempo (EE. UU.):</b> Disminuyeron las muertes por hemorragia, enfermedad hipertensiva, embolia y complicaciones anestésicas. ${K8(472)} Aumentaron las debidas a enfermedad cardiovascular e infección. ${K8(472)}</li>
    <li><b>Reino Unido, 2014–2016:</b> El 57% de las muertes tiene una causa indirecta; la mayor causa individual es la cardiopatía. ${K8(472)} Entre las muertes directas predominan el tromboembolismo, la hemorragia obstétrica y el suicidio. ${K8(472)} En comparación con las mujeres blancas, la mortalidad es el doble en las asiáticas y cinco veces mayor en las negras. ${K8(472)} La sepsis es una de las principales causas tanto aquí como en EE. UU. ${K8(472)}</li>
    <li><b>Paquetes de seguridad:</b> Se han elaborado para la hemorragia posparto, el tromboembolismo venoso y la hipertensión grave. ${K8(472)}</li>
  </ul>
</section>

<section class="wrap blk ders-sec" id="kl33c-htn">
  <h2>Trastornos hipertensivos: relea el diagnóstico</h2>
  <p class="intro">La preeclampsia ya puede diagnosticarse sin proteinuria. ${K8(469)} Basta con que la hipertensión de nueva aparición se acompañe de una sola característica grave. ${K8(469)} La fisiopatología, el magnesio y el plan anestésico están en la <a href="#/dersler/klinik/18d">Lección 18d</a>.</p>
  ${sekil('tani', 'Hipertensión después de la semana 20: ¿qué diagnóstico?', `Se supone una gestante previamente normotensa con mediciones confirmadas. Si la medición coincide con el valor límite, consulte los umbrales actuales que figuran más abajo. ${K8(469)}`)}
  <div class="tbl-wrap"><table class="tbl">
    <thead><tr><th scope="col">Término</th><th scope="col">Criterio</th></tr></thead>
    <tbody>
      <tr><td>Hipertensión gestacional</td><td>En gestante previamente normotensa, después de la semana 20, PAS &gt;140 o PAD &gt;90 mm Hg; sin proteinuria ni características graves. ${K8(469)}</td></tr>
      <tr><td>Preeclampsia</td><td>Mismo criterio de presión + &gt;300 mg de proteína en 24 h o cociente proteína/creatinina ≥0,3. Si no hay proteinuria, hipertensión de nueva aparición + una característica grave. ${K8(469)}</td></tr>
      <tr><td>Hipertensión grave (criterio diagnóstico de Miller)</td><td>En reposo en cama, PAS ≥160 o PAD ≥110 mm Hg en dos ocasiones separadas al menos 4 h. ${K8(469)}</td></tr>
      <tr><td>Signos graves de afectación orgánica</td><td>Plaquetas &lt;100.000/µL; enzimas hepáticas al doble de lo normal, dolor en el cuadrante superior derecho; creatinina &gt;1,1 mg/dL o su duplicación sin otra enfermedad renal; edema pulmonar; alteración cerebral o visual de nueva aparición. ${K8(469)}</td></tr>
      <tr><td>HELLP</td><td>Hemólisis + enzimas hepáticas elevadas + plaquetas bajas. ${K8(469)}</td></tr>
      <tr><td>Eclampsia</td><td>Preeclampsia + convulsión. ${K8(469)}</td></tr>
    </tbody></table></div>
  <div class="note plain"><b>Nota del Atlas.</b> La tabla sigue la edición de Miller. La herramienta interactiva aplica los umbrales actuales (PAS ≥140 o PAD ≥90 mm Hg, proteinuria ≥300 mg/24 h). Una PAS ≥160 o PAD ≥110 mm Hg persistente exige tratamiento urgente; no se esperan cuatro horas.</div>
  <p>En 2013 se retiraron dos criterios de la definición de gravedad: la proteinuria masiva (&gt;5 g/24 h) y la restricción del crecimiento fetal. También se abandonó el término «preeclampsia leve». ${K8(469)} A una hipertensión crónica puede sobreañadirse después una preeclampsia. ${K8(469)}</p>
  <ul>
    <li><b>Frecuencia:</b> Los trastornos hipertensivos aparecen en el 5–10% de los embarazos y la preeclampsia en el 3%. ${K8(469)} Según la Organización Mundial de la Salud, los trastornos hipertensivos son la segunda causa más frecuente de muerte materna (14%). ${K8(469)}</li>
    <li><b>Tendencia:</b> La preeclampsia podría aumentar con la edad materna y la obesidad. ${K8(469)} En cambio, la atención prenatal y el magnesio profiláctico han reducido el riesgo de eclampsia. ${K8(469)}</li>
    <li><b>Causa:</b> Se desconoce la causa de la preeclampsia. ${K8(469)} Se piensa que la insuficiencia placentaria produce una disfunción endotelial generalizada mediante factores antiangiogénicos como sFlt. ${K8(469)} Pueden intervenir factores genéticos fetales y ambientales. ${K8(469)}</li>
    <li><b>Peligro:</b> Hemorragia cerebral, edema pulmonar, coagulopatía. ${K8(469)} Para prevenir la hemorragia intracraneal, Miller enumera labetalol IV, hidralazina IV o nifedipino oral. ${K8(469)}</li>
    <li><b>Precauciones en anestesia:</b> El edema de la vía aérea dificulta la intubación; tras el uso de magnesio la atonía es más frecuente. ${K8(469)} La metilergometrina puede causar una crisis hipertensiva. ${K8(469)} Por la sensibilidad a las catecolaminas, administre con cuidado los fármacos adrenérgicos. ${K8(469)}</li>
    <li><b>Bloqueo neuroaxial:</b> Compruebe las plaquetas antes del bloqueo y antes de retirar el catéter. ${K8(469)} La coagulopatía es una contraindicación. ${K8(469)} A pesar del temor a la hipotensión, la anestesia espinal es segura en la preeclampsia. ${K8(469)}</li>
  </ul>
</section>

<section class="wrap blk ders-sec" id="kl33c-trombosit">
  <h2>Trombocitopenia: ¿qué cifra se necesita para la epidural?</h2>
  <p class="intro">No existe una cifra de plaquetas que se considere segura de forma universal. ${K8(470)} La mayoría de los anestesistas considera seguro un recuento superior a 100.000/mm³; publicaciones recientes indican que umbrales más bajos también podrían serlo. ${K8(470)}</p>
  ${sekil('trombosit', 'Recuento de plaquetas y límite superior del riesgo de hematoma epidural', `Las columnas no muestran la tasa de hematomas observada, sino el límite superior del intervalo de confianza del 95%. ${K8(470)}`)}
  <p>Los datos proceden de 1524 gestantes con menos de 100.000/mm³ de plaquetas (revisión sistemática y casos retrospectivos de 14 centros). ${K8(470)} No se detectó ningún hematoma epidural que requiriera descompresión quirúrgica. ${K8(470)} Que el límite superior sea alto con cifras bajas indica que no puede descartarse el riesgo. ${K8(470)}</p>
  <p>El riesgo de hematoma espinal es menor en la gestante que en las personas mayores. ${K8(469)} Aun así, en un estudio, el 68% de los pacientes que desarrollaron un hematoma espinal tras un bloqueo neuroaxial tenía una coagulopatía previa. ${K8(469)}</p>
  <div class="cols">
    <div class="card"><h3>¿Por qué bajaron?</h3><p>La trombocitopenia aparece en el 10% de los embarazos; en el embarazo normal la cifra ya desciende alrededor del 10%. ${K8(469)} La mayoría de las que se desarrollan en el embarazo son trombocitopenias gestacionales benignas. ${K8(469)} Después de la semana 20, descarte HELLP. ${K8(469)} La trombocitopenia autoinmune, el síndrome antifosfolípido y la hepatopatía son menos frecuentes. ${K8(469)}</p></div>
    <div class="card"><h3>¿Se puede aumentar?</h3><p>En algunos tipos de enfermedad grave, los glucocorticoides y la inmunoglobulina IV pueden aumentar la cifra. ${K8('469–470')} El efecto tarda unos días; el plan del parto se hace en consecuencia. ${K8('469–470')} PTI y PTT: <a href="#/dersler/klinik/33b">Lección 33b</a>.</p></div>
  </div>
  <div class="note plain"><b>Nota del Atlas.</b> SOAP (2021) considera muy bajo el riesgo de hematoma con ≥70.000/µL en la trombocitopenia gestacional, inmune o por trastornos hipertensivos, si no hay otro riesgo hemorrágico. A diferencia de la afirmación categórica de Miller, la protamina revierte solo en parte el efecto anti-Xa de la enoxaparina.</div>
</section>

<section class="wrap blk ders-sec" id="kl33c-vwd">
  <h2>Enfermedad de von Willebrand y trombofilia</h2>
  <p class="intro">En el embarazo el nivel del factor de von Willebrand (FvW) suele aumentar. ${K8(470)} Por eso, en el tipo 1 el problema suele mejorar por sí solo en el tercer trimestre; en el tipo 3 no. ${K8(470)} El límite para el tratamiento profiláctico es 50 UI/dL. ${K8(470)} La descripción general de la enfermedad está en la <a href="#/dersler/klinik/33b">Lección 33b</a>.</p>
  ${sekil('vwf', 'FvW durante el embarazo: tipos 1, 2 y 3', `Las curvas muestran esquemáticamente el estado antes del tratamiento y el dibujo del vaso, una posible respuesta. El límite de 50 UI/dL y el comportamiento de los tipos proceden del libro. ${K8(470)}`)}
  <div class="tbl-wrap"><table class="tbl">
    <thead><tr><th scope="col">Tipo</th><th scope="col">Defecto</th><th scope="col">Actitud en el parto</th></tr></thead>
    <tbody>
      <tr><td>1</td><td>Disminución parcial de la cantidad de FvW</td><td>En el tercer trimestre el nivel suele ser &gt;50 UI/dL; en general no se necesita profilaxis. ${K8(470)} La desmopresina puede estimular la liberación de FvW. ${K8(470)}</td></tr>
      <tr><td>2</td><td>Disfunción del FvW</td><td>El aumento de la liberación no corrige el defecto funcional. ${K8(470)} La respuesta se valora según el subtipo. ${K8(470)}</td></tr>
      <tr><td>3</td><td>FvW casi ausente</td><td>Casi siempre se requiere reposición de FvW antes del parto. ${K8(470)}</td></tr>
    </tbody></table></div>
  <p>El riesgo de hemorragia es alto tanto durante el parto como después. ${K8(470)} Como los subtipos responden de forma distinta al tratamiento, las pruebas hematológicas deben guiar el plan. ${K8(470)} Si el nivel del factor y las plaquetas son normales, puede aplicarse anestesia regional. ${K8(470)}</p>
  <h3>Predisposición a la coagulación</h3>
  <p>Los cambios hormonales hacen más frecuentes la trombosis venosa profunda y la embolia pulmonar en el embarazo. ${K8(470)} Los principales factores de riesgo son el factor V de Leiden, la protrombina G20210A, las deficiencias de proteína S, proteína C y antitrombina, y los anticuerpos antifosfolípido. ${K8(470)}</p>
  <p>El factor V es cofactor del factor Xa en la formación de trombina. ${K8(470)} La proteína C activada no degrada con facilidad la variante de Leiden; el cofactor permanece en el medio y surge hipercoagulabilidad. ${K8(470)} En la trombosis venosa profunda o la embolia pulmonar puede necesitarse un tratamiento prolongado. ${K8(470)} Las portadoras de la variante de Leiden pueden mantener el anticoagulante durante el embarazo como profilaxis o tratamiento. ${K8(470)} Para el bloqueo y el parto se hace una interrupción breve y planificada del tratamiento. ${K8(470)}</p>
</section>

<section class="wrap blk ders-sec" id="kl33c-heparin">
  <h2>Momento del bloqueo en la gestante anticoagulada</h2>
  <p class="intro">Las válvulas protésicas, algunas cardiopatías congénitas, la hipertensión pulmonar y la miocardiopatía pueden requerir anticoagulación. ${K8(471)} Como su efecto puede ajustarse con rapidez, al final del embarazo y hasta el parto se usa heparina. ${K8(471)} Se planifica una interrupción para evitar una nueva trombosis. ${K8(471)} La guía general está en la <a href="#/dersler/klinik/22b">Lección 22b</a>.</p>
  ${sekil('heparin', '¿Cuántas horas han pasado desde la última dosis?', `Según la herramienta de ayuda a la decisión de la SOAP para procedimientos neuroaxiales urgentes. La concentración del fármaco en el vaso es esquemática. ${K8(468)}`)}
  <div class="tbl-wrap"><table class="tbl">
    <thead><tr><th scope="col">Fármaco</th><th scope="col">Espera</th><th scope="col">Laboratorio</th></tr></thead>
    <tbody>
      <tr><td>Heparina no fraccionada (HNF) IV</td><td>Se suspende 4–6 h antes del procedimiento</td><td>Antes del bloqueo y de retirar el catéter, el tiempo de tromboplastina parcial o el tiempo de coagulación activado debe ser normal. ${K8(471)}</td></tr>
      <tr><td>HNF subcutánea (SC) a dosis baja: 5.000 U, 2–3 veces al día</td><td>4–6 h</td><td>Si no ha transcurrido el tiempo, puede hacerse el bloqueo con un TTPa normal o un anti-Xa indetectable. ${K8(468)}</td></tr>
      <tr><td>HNF SC a dosis intermedia: 7.500 o 10.000 U, 2 veces al día (total ≤20.000 U/día)</td><td>≥12 h</td><td>Cumplido el tiempo, un TTPa normal o un anti-Xa indetectable respaldan un riesgo bajo. ${K8(468)} En caso contrario, sopese los riesgos. ${K8(468)}</td></tr>
      <tr><td>HNF SC a dosis alta: &gt;10.000 U por dosis o &gt;20.000 U al día</td><td>≥24 h</td><td>Cumplido el tiempo, se busca un TTPa normal o un anti-Xa indetectable. ${K8(468)} Antes de 24 h hay muy pocos datos. ${K8(468)}</td></tr>
      <tr><td>Heparina de bajo peso molecular (HBPM) a dosis baja: enoxaparina &lt;40 mg 1 vez al día o 30 mg 2 veces al día; dalteparina 5.000 U 1 vez al día</td><td>≥12 h ${K8(468)}</td><td rowspan="3">Miller recomienda decidir según la dosis y el tiempo, no con pruebas de rutina. ${K8(471)} Sobre la protamina, véase la nota de trombocitopenia anterior. ${K8(471)}</td></tr>
      <tr><td>HBPM a dosis intermedia: entre ambas</td><td>No hay datos suficientes para recomendar un tiempo concreto en el intervalo de 12–24 h. ${K8(468)}</td></tr>
      <tr><td>HBPM a dosis alta: enoxaparina 1 mg/kg 2 veces al día o 1,5 mg/kg 1 vez al día; dalteparina 120 U/kg 2 veces al día o 200 U/kg 1 vez al día</td><td>≥24 h ${K8(468)}</td></tr>
      <tr><td>Warfarina (si no se pudo cambiar a heparina IV)</td><td>Se suspende el fármaco y se espera hasta que los valores se normalicen</td><td>TP normal, INR &lt;1,5. ${K8(471)}</td></tr>
    </tbody></table></div>
  <p>En la Figura 62.5, a la que Miller remite en la p. 471, la dosis única diaria de exactamente 40 mg de enoxaparina no está clasificada y los ejemplos de dosis intermedia se solapan. ${K8(468)} La herramienta no fija estos límites. Para el bloqueo y la retirada del catéter, valore conjuntamente la dosis individual y el total diario. ${K8(471)}</p>
  <p>Si no se cumple la condición, la decisión no depende de una sola cifra. ${K8(468)} Sopese el riesgo de hematoma epidural espinal frente a los riesgos de la anestesia general y de una vía aérea difícil, teniendo en cuenta la urgencia clínica y las enfermedades asociadas. ${K8(468)}</p>
  <p>Los AINE por sí solos no aumentan el riesgo de hematoma espinal, pero pueden hacerlo junto con otro anticoagulante. ${K8(471)} Si el parto empieza sin que el bloqueo sea seguro, considere remifentanilo IV u óxido nitroso (N₂O) (<a href="#/dersler/klinik/18a">Lección 18a</a>). ${K8(471)}</p>
</section>

<section class="wrap blk ders-sec" id="kl33c-solunum">
  <h2>Obesidad y enfermedad pulmonar: un margen de seguridad que se estrecha</h2>
  <p class="intro">El embarazo aumenta la ventilación minuto, reduce la reserva de oxígeno y edematiza la vía aérea. ${K8('470–471')} La obesidad y la enfermedad pulmonar reducen aún más este margen estrecho. ${K8('470–471')}</p>
  ${sekil('astim', '¿Qué cambia en la gestante al aumentar la gravedad del asma?', `Seguimiento prospectivo de 1739 gestantes con asma. ${K8(471)}`)}
  <ul>
    <li><b>Asma:</b> Es la enfermedad respiratoria más frecuente en el embarazo. ${K8(471)} Cursa con obstrucción reversible, hiperreactividad de la vía aérea e inflamación. ${K8(471)} Los broncodilatadores y antiinflamatorios suelen ser seguros para el feto; no los suspenda. ${K8(471)} El asma se asocia al riesgo de cesárea, diabetes gestacional, desprendimiento de placenta y hemorragia. ${K8(471)} Manejo anestésico: <a href="#/dersler/klinik/05a">Lección 05a</a>.</li>
    <li><b>Neumonía adquirida en la comunidad:</b> Es la causa más frecuente de muerte materna entre las infecciones no obstétricas. ${K8(471)} Incluso con antibióticos puede provocar parto prematuro. ${K8(471)} En la pandemia de H1N1 de 2009, las gestantes tuvieron mayor riesgo de ingreso hospitalario y en cuidados intensivos y de muerte. ${K8(471)}</li>
    <li><b>Aspiración:</b> La unión gastroesofágica se relaja y el útero crece. ${K8(471)} Antes de la anestesia general se recomiendan ayuno estricto, un antiácido e intubación de secuencia rápida. ${K8(471)}</li>
    <li><b>Fibrosis quística:</b> Una mutación del gen CFTR afecta al pulmón, el páncreas, el intestino y el sistema hepatobiliar. ${K8(471)} En la serie notificada se observaron 216 embarazos en 24.000 mujeres. ${K8(471)} En el embarazo se requiere atención multidisciplinar. ${K8(471)} Miller destaca la limitación respiratoria y la diabetes en el embarazo. ${K8(471)} Para la herencia autosómica recesiva y el mecanismo de la enfermedad, véase la <a href="#/dersler/klinik/33a">Lección 33a</a>.</li>
  </ul>
  <h3>Obesidad materna (índice de masa corporal previo al embarazo, IMC ≥30 kg/m²)</h3>
  <ul>
    <li><b>Madre y bebé:</b> Con el síndrome metabólico se asocia a diabetes gestacional, macrosomía, parto prolongado y cesárea. ${K8(470)} En la mujer obesa el riesgo de muerte por cesárea es mayor. ${K8(470)}</li>
    <li><b>Vía aérea:</b> La apnea del sueño es más frecuente. ${K8(470)} Hay riesgo de hipoventilación tras la administración de opioides sistémicos y de intubación difícil. ${K8(470)}</li>
    <li><b>Obesidad mórbida:</b> Se prolonga la primera fase del parto y aumenta el riesgo de parto operatorio. ${K8(470)} Solicite pronto la consulta de anestesia, sea cual sea la vía del parto. ${K8(470)}</li>
    <li><b>Epidural:</b> Es más difícil y lleva más tiempo colocarla. ${K8(470)} Es más probable tener que repetirla por analgesia insuficiente o por no lograr un bloqueo bilateral. ${K8(470)}</li>
  </ul>

</section>

<section class="wrap blk ders-sec" id="kl33c-kalp">
  <h2>Cardiopatía: reduzca la carga hemodinámica del parto</h2>
  <p class="intro">El plan tiene en cuenta la superposición de tres cambios: la lesión de la paciente, la fisiología del embarazo y el parto, y el efecto de la propia anestesia. ${K8(470)} La clasificación de las lesiones según la resistencia circulatoria está en la <a href="#/dersler/klinik/18d">Lección 18d</a>.</p>
  ${sekil('kalp', 'Dolor del parto, epidural y agonista α', `Las curvas muestran la dirección, no mediciones. ${K8(470)}`)}
  <p>Se recomienda la analgesia epidural en la gestante con cardiopatía. ${K8(470)} Reduce la liberación de catecolaminas y elimina el aumento del gasto cardiaco y la taquicardia causados por el dolor. ${K8(470)} A cambio, disminuye la poscarga. ${K8(470)} Para evitar la taquicardia y la isquemia puede hacer falta un agonista α-adrenérgico titulado con cuidado. ${K8(470)}</p>
  <div class="cols">
    <div class="card"><h3>Elevan el riesgo</h3><ul>
      <li>Hipertensión pulmonar ${K8(470)}</li><li>Obstrucción grave del tracto de salida del ventrículo izquierdo ${K8(470)}</li><li>Estenosis mitral moderada–grave ${K8(470)}</li><li>Cardiopatía congénita cianótica ${K8(470)}</li><li>Ictus previo, fracción de eyección baja, aortopatía, síntomas de insuficiencia cardiaca ${K8(470)}</li></ul>
      <p>La insuficiencia valvular suele tolerarse mejor que la estenosis valvular. ${K8(470)}</p></div>
    <div class="card"><h3>Clasifique y valore la derivación</h3><p>El sistema que mejor predice la morbilidad y la mortalidad maternas parece ser la clasificación modificada de la OMS (mOMS). ${K8(470)} La clase ayuda a determinar los recursos necesarios y la necesidad de derivación a un centro de tercer nivel. ${K8(470)}</p>
      <p><b>Monitorización:</b> Si hay antecedente de taquiarritmia o la hemodinámica está alterada, puede añadirse ECG de 5 derivaciones o presión intraarterial. ${K8(470)}</p></div>
  </div>
  <p>En la cesárea la técnica se elige según la paciente. ${K8(470)} La cardiopatía por sí sola no impide la anestesia regional; en la mayoría de las pacientes debe considerarse. ${K8(470)}</p>
</section>

<section class="wrap blk ders-sec" id="kl33c-ppkmp">
  <h2>Miocardiopatía periparto (MCPP): cuando la bomba no basta</h2>
  <p class="intro">La MCPP es una de las causas subyacentes de la insuficiencia cardiaca. ${K8A(979)} En la serie de EE. UU., la miocardiopatía fue responsable del 11,8% de las muertes relacionadas con el embarazo. ${K8(472)}</p>
  ${sekil('ppkmp', 'Corazón y soporte circulatorio a medida que disminuye la fracción de eyección', `El modelo de insuficiencia cardiaca no diagnostica la MCPP. Los volúmenes y el flujo son esquemáticos. El intervalo de FE del 41–49% y el criterio de ECMO VA proceden de Miller. ${K8A(979)} ${K8(1139)}`)}
  <ul>
    <li><b>Sospeche:</b> La disnea, la fatiga y la retención de líquidos son los hallazgos principales de la insuficiencia cardiaca. ${K8A(979)}</li>
    <li><b>Clasifique:</b> En la insuficiencia sistólica (HFrEF) la función del ventrículo izquierdo está claramente alterada. ${K8A(979)} Miller denomina «FE conservada en el límite inferior» al intervalo de FE del 41–49%. ${K8A(979)}</li>
    <li><b>Gradúe la función (NYHA):</b> I, sin limitación en la actividad habitual; II, limitación leve; III, síntomas con poco esfuerzo, no en reposo; IV, síntomas incluso en reposo. ${K8A(979)}</li>
    <li><b>Significado perioperatorio:</b> En 174 pacientes con insuficiencia cardiaca sometidos a cirugía no cardiaca, una FE &lt;30% se asoció a mayor riesgo de muerte, infarto de miocardio o descompensación (OR ajustada 4,88). ${K8A(979)}</li>
    <li><b>Parto y anestesia:</b> Rige el plan de la cardiopatía: analgesia epidural si procede, vigilancia de la poscarga y derivación a un centro de tercer nivel según el riesgo. ${K8(470)} Si recibe anticoagulantes, planifique de antemano el momento del bloqueo. ${K8(471)}</li>
    <li><b>Shock cardiogénico:</b> Si persiste la hipoperfusión orgánica pese al uso de dos inotrópicos y a un soporte vasopresor considerable, se valora la oxigenación por membrana extracorpórea venoarterial (ECMO VA). ${K8(1139)} La MCPP figura de forma explícita en esta lista. ${K8(1139)}</li>
  </ul>
  <p>Las contraindicaciones absolutas de la ECMO VA son la hemorragia intracraneal aguda o el ictus masivo, la hemorragia activa y la insuficiencia aórtica grave. ${K8(1139)} No debe iniciarse si no hay posibilidad de recuperación ni de tratamiento definitivo. ${K8(1139)}</p>
  <div class="note plain"><b>Nota del Atlas.</b> La MCPP es una insuficiencia cardiaca que suele aparecer al final del embarazo o en los meses posteriores al parto sin otra causa, con una FE del ventrículo izquierdo inferior al 45%. En la mOMS 2.0, el antecedente de MCPP se clasifica en la clase III si la disfunción residual del ventrículo izquierdo es como máximo leve y en la clase IV si es más grave (la hipertensión arterial pulmonar, la estenosis mitral grave y la disfunción ventricular grave [FE &lt;30% o NYHA III–IV] también son de clase IV).</div>
</section>

<section class="wrap blk ders-sec" id="kl33c-noro">
  <h2>Esclerosis múltiple, neurofibromatosis y dependencia de opioides</h2>
  <p class="intro">En la esclerosis múltiple la cuestión es la concentración del fármaco; en la neurofibromatosis, si hay un tumor en el trayecto de la aguja. ${K8(471)}</p>
  ${sekil('nf', 'Trayecto de la aguja epidural en la neurofibromatosis', `El tumor y los niveles de punción son esquemáticos. ${K8(471)}`)}
  <p>La <b>neurofibromatosis</b> es autosómica dominante y afecta a 1 de cada 3000 personas. ${K8(471)} Produce manchas café con leche, neurofibromas cutáneos, nódulos de Lisch en el iris, anomalías óseas y tumores de los nervios espinales y craneales. ${K8(471)} Por la acción de las hormonas, los tumores pueden crecer en el embarazo. ${K8(471)}</p>
  <p>Es discutible si la anestesia neuroaxial está contraindicada por los tumores espinales vasculares. ${K8(471)} Se ha notificado un hematoma epidural en una gestante con un tumor espinal. ${K8(471)} Antes del bloqueo, conozca la localización de la lesión y los síntomas actuales; no introduzca la aguja en el tumor. ${K8(471)}</p>
  <p>La <b>esclerosis múltiple</b> es frecuente en mujeres jóvenes. ${K8(471)} Los brotes disminuyen en el embarazo y aumentan en los primeros 3 meses tras el parto respecto al año previo a la gestación. ${K8(471)} Que la desmielinización aumente la toxicidad de los anestésicos locales es una preocupación teórica. ${K8(471)} Se han notificado empeoramientos tras un bloqueo, pero la enfermedad ya evoluciona en brotes. ${K8(471)}</p>
  <p>Administre la concentración eficaz más baja y evite el vasoconstrictor. ${K8(471)} Algunos autores recomiendan la vía epidural en lugar de la intratecal. ${K8(471)} Anestesia en la esclerosis múltiple: <a href="#/dersler/klinik/09b">Lección 09b</a>.</p>
  <h3>Dependencia de opioides</h3>
  <ul>
    <li><b>Carga:</b> En un estudio, al 14% de las mujeres estadounidenses se les había recetado al menos una vez un opioide durante el embarazo. ${K8(472)} El abuso y la dependencia se asocian a desprendimiento de placenta, oligohidramnios, ingreso prolongado y muerte materna. ${K8(472)}</li>
    <li><b>Síndrome de abstinencia neonatal (SAN):</b> El sistema nervioso central se hiperestimula; se alteran las funciones autonómica, gastrointestinal y respiratoria. ${K8(472)} A menudo requiere tratamiento farmacológico y un ingreso largo. ${K8(472)}</li>
    <li><b>Mantenimiento:</b> Tanto la metadona como la buprenorfina pueden causar SAN; con buprenorfina los síntomas pueden ser más leves. ${K8(472)}</li>
    <li><b>Dolor:</b> El control periparto es difícil. ${K8(472)} Se recomienda el tratamiento multimodal tanto en el parto vaginal como en la cesárea. ${K8(472)}</li>
  </ul>
</section>

<section class="wrap blk ders-sec" id="kl33c-makat">
  <h2>Presentación podálica, versión externa y gemelos</h2>
  <p class="intro">La presentación podálica, con las nalgas o los miembros inferiores por delante, es la presentación anómala más frecuente. ${K8(472)} Antes de la semana 28 aparece en alrededor de una cuarta parte de los embarazos; la mayoría pasa a cefálica hacia la semana 34 y al término permanece el 3–4%. ${K8(472)}</p>
  ${sekil('ecv', 'Versión cefálica externa: ¿cómo gira el feto?', `El giro es esquemático. ${K8(472)}`)}
  <p>La anestesia neuroaxial aumenta el éxito de la versión. ${K8(472)} La concentración anestésica, a diferencia de la analgésica, relaja la pared abdominal. ${K8(472)} Aun así, en un estudio aleatorizado y doble ciego, subir la dosis de bupivacaína de 2,5 mg a 5, 7,5 y 10 mg no modificó el éxito. ${K8(472)}</p>
  <p>El éxito global ronda el 60%. ${K8(472)} Por el riesgo de desprendimiento de placenta, bradicardia fetal, rotura de membranas y parto urgente, debe haber un anestesista disponible. ${K8(472)} Datos de K7: <a href="#/dersler/klinik/18d">Lección 18d</a>.</p>
  <p><b>Embarazo múltiple:</b> Por el riesgo de enredo de los cordones umbilicales y de atrapamiento de la cabeza fetal, el parto suele ser por cesárea. ${K8(472)} Los gemelos pueden nacer por vía vaginal. ${K8(472)} Si el segundo bebé no está en cefálica, la epidural proporciona relajación y analgesia para la versión o la extracción manual. ${K8(472)} También facilita el paso a un parto instrumental y a una cesárea urgente. ${K8(472)}</p>
</section>

<section class="wrap blk ders-sec" id="kl33c-acil">
  <h2>Urgencias obstétricas y parada cardiaca materna</h2>
  <p class="intro">En la mayoría de las urgencias la madre sangra, el feto sufre o ambas cosas; son esenciales la preparación y la comunicación del equipo. ${K8(472)} En la inversión uterina el anestesista primero relaja el útero y, cuando este vuelve a su sitio, lo contrae. ${K8('475–476')}</p>
  ${sekil('inversiyon', 'Inversión uterina: primero relaje el útero y después induzca su contracción', `El tono y la hemorragia son esquemáticos. ${K8('475–476')}`)}
  <p>La <b>inversión uterina</b> aparece en alrededor del 0,04% de los partos; produce hipotensión, dolor y hemorragia grave. ${K8(475)} Los factores de riesgo son la tracción excesiva del cordón antes del desprendimiento de la placenta, la atonía, la placenta de implantación fúndica y la placenta acreta. ${K8(475)}</p>
  <ol>
    <li>Suspenda de inmediato todos los uterotónicos e inicie la reanimación con líquidos. ${K8(475)}</li>
    <li>Relaje el útero con nitroglicerina IV o un anestésico volátil, según la hemodinámica. ${K8(475)}</li>
    <li>Si no se puede reducir, si la relajación es insuficiente o si hay dolor o inestabilidad hemodinámica, pase al quirófano: intubación de secuencia rápida y después un anestésico volátil. ${K8('475–476')} Rara vez se necesita laparotomía. ${K8('475–476')}</li>
    <li>Cuando el útero vuelva a su sitio, explore la cavidad en busca de perforación, desgarro y restos; reinicie el uterotónico. ${K8(476)}</li>
  </ol>

  <h3>Distocia de hombros</h3>
  <p>Tras salir la cabeza, los hombros quedan atascados en la pelvis materna. ${K8(475)} Se asocia a embarazo prolongado, inducción, obesidad, feto grande y prolongación de la fase de dilatación de 8–10 cm. ${K8(475)} Su relación con la epidural no es causal; la epidural proporciona relajación y analgesia para las maniobras de rescate. ${K8(475)}</p>
  ${sekil('mcroberts', 'Maniobra de McRoberts y presión suprapúbica', `Los muslos se flexionan contra el abdomen y se aplica presión justo por encima del pubis. ${K8(475)}`)}
  <p>En la maniobra de Gaskin se coloca a la madre sobre las manos y las rodillas; un bloqueo motor epidural intenso puede impedirlo. ${K8(475)} Si fracasan las maniobras, puede ser necesario reintroducir la cabeza fetal y practicar una cesárea urgente. ${K8(475)} Aumenta el riesgo de hemorragia posparto y de desgarro de cuarto grado. ${K8(475)}</p>

  <h3>Otras urgencias</h3>
  <p>Para el manejo de la hemorragia posparto, véase la <a href="#/dersler/klinik/18d">Lección 18d</a>.</p>
  <div class="tbl-wrap"><table class="tbl">
    <thead><tr><th scope="col">Cuadro</th><th scope="col">Lo que añade Miller</th></tr></thead>
    <tbody>
      <tr><td>Embolia de líquido amniótico (ELA)</td><td>1,7–7,7 por 100.000 partos. ${K8(475)} Hipotensión, dificultad respiratoria, hipoxia, coagulación intravascular diseminada (CID), alteración de la conciencia, colapso. ${K8(475)} Hoy se piensa que es más una reacción anafilactoide que una embolia. ${K8(475)} Las células escamosas fetales también se encuentran en la gestante sana; no hay prueba diagnóstica y el diagnóstico es de exclusión. ${K8(475)}</td></tr>
      <tr><td>Cuadros que imitan la ELA y tratamiento</td><td>Embolia aérea venosa, embolia pulmonar, disfunción cardiaca, hemorragia masiva, aspiración. ${K8(475)} La prioridad es la oxigenación, el soporte hemodinámico y la corrección de la coagulopatía. ${K8(475)} El diagnóstico precoz y la reanimación agresiva pueden mejorar el resultado en la madre y el feto. ${K8(475)} Detalles: <a href="#/dersler/klinik/18d">Lección 18d</a>.</td></tr>
      <tr><td>Prolapso de cordón</td><td>0,1–0,6%. Puede producirse al romper las membranas. ${K8(475)} En una bradicardia fetal brusca, ver o palpar el cordón por debajo de la presentación confirma el diagnóstico. ${K8(475)} El riesgo aumenta con la situación transversa, la podálica, el embarazo múltiple, el cordón largo y el polihidramnios. ${K8(475)} La presentación se empuja hacia arriba hasta la cesárea urgente. ${K8(475)} Si la frecuencia cardiaca fetal (FCF) es tranquilizadora, puede usarse epidural o espinal; si hay riesgo fetal, suele optarse por la anestesia general. ${K8(475)}</td></tr>
      <tr><td>Desgarro del canal del parto y hematoma</td><td>Los desgarros de vagina, cuello uterino y periné son las lesiones más frecuentes del parto vaginal. ${K8(476)} El hematoma oculta la hemorragia; el primer signo puede ser hipotensión y taquicardia. ${K8(476)} Incluso un desgarro pequeño no detectado puede sangrar mucho. ${K8(476)} El hematoma retroperitoneal es raro, pero pone en peligro la vida y requiere exploración quirúrgica. ${K8(476)} Inicie de inmediato la reanimación. ${K8(476)} Elija anestesia local, neuroaxial o general según la hemodinámica. ${K8(476)}</td></tr>
      <tr><td>Hemorragia obstétrica refractaria</td><td>Balón uterino, sutura de compresión, ligadura vascular y, si se puede trasladar a la paciente, embolización. ${K8(475)} Su éxito es similar (85–90%); si fracasan o no son posibles, histerectomía. ${K8(475)}</td></tr>
      <tr><td>Recuperación intraoperatoria de sangre</td><td>Es especialmente útil si la sangre autóloga es limitada o la paciente rechaza hemoderivados; es coste-efectiva en la hemorragia masiva. ${K8(475)} Pasa a la madre una cantidad variable de hematíes fetales: administre inmunoglobulina anti-D a la madre Rh negativa lo antes posible, en coordinación con la prueba de Kleihauer-Betke. ${K8(475)}</td></tr>
    </tbody></table></div>

  <h3>Parada cardiaca en la gestante</h3>
  <p>El protocolo es el mismo que en otros adultos; la diferencia es la compresión de los grandes vasos por el útero. ${K8(476)} Coloque a la paciente en decúbito supino, desplace el útero a un lado con la mano y obtenga acceso venoso por encima del diafragma. ${K8(476)} La oxigenación y la ventilación van antes que la prevención de la aspiración. ${K8(476)} La laringoscopia la realiza una persona con experiencia. ${K8(476)}</p>
  <p>Miller propone, si la circulación no se recupera en 4 min, lograr el nacimiento por cesárea en el lugar de la parada dentro de los 5 min siguientes a esta. ${K8(476)} Para avisar al equipo en la parada y prepararse, véase <a href="#/dersler/resus/02b">Reanimación 02b</a>.</p>
</section>

<section class="wrap blk ders-sec" id="kl33c-cerrahi">
  <h2>Cirugía no obstétrica en la gestante: mantenga el nivel adecuado de dióxido de carbono y la posición correcta</h2>
  <p class="intro">El 0,75–2% de las gestantes necesita cirugía no obstétrica; las causas más frecuentes son la apendicitis, la colecistitis, el traumatismo y el cáncer. ${K8(476)} El caso y el calendario de teratógenos están en la <a href="#/dersler/klinik/18e">Lección 18e</a>.</p>
  ${sekil('etco2', '¿Cómo afectan la hiperventilación y el decúbito supino al flujo placentario?', `El cambio de flujo es esquemático; el objetivo de 28–32 mm Hg y la semana 20 proceden del libro. ${K8(476)}`)}
  <div class="tbl-wrap"><table class="tbl">
    <thead><tr><th scope="col">Fase</th><th scope="col">Qué hacer</th></tr></thead>
    <tbody>
      <tr><td>Momento</td><td>Deje la cirugía electiva para después del parto; no evite una intervención necesaria por el embarazo. ${K8(476)} Se prefiere el segundo trimestre porque la organogénesis ha terminado y el riesgo de parto prematuro es menor que en el tercero. ${K8(476)}</td></tr>
      <tr><td>Técnica</td><td>Regional si es posible; en la gestante disminuye la necesidad de anestésico local. ${K8(476)} El equipo debe tener experiencia en la técnica y la madre debe aceptar permanecer despierta. ${K8(476)}</td></tr>
      <tr><td>Anestesia general</td><td>Profilaxis de la aspiración, preoxigenación óptima, inducción de secuencia rápida. ${K8(476)} Evite la hipoxia y la hipotensión. ${K8(476)} CO₂ espiratorio final (ETCO₂) de 28–32 mm Hg. ${K8(476)} Extubación con la paciente despierta. ${K8(476)}</td></tr>
      <tr><td>Útero y feto</td><td>Desplazamiento a la izquierda después de la semana 20. ${K8(476)} Considere la monitorización fetal intraoperatoria; tras la cirugía, vigile la FCF y el tono uterino. ${K8(476)} Si hay contracciones, a veces es adecuada la tocólisis. ${K8(476)}</td></tr>
      <tr><td>Analgesia</td><td>Proporcione una analgesia adecuada tras la cirugía. ${K8(476)}</td></tr>
    </tbody></table></div>
  <h3>¿Dañan los fármacos al feto?</h3>
  <p>Todos los anestésicos generales atraviesan la placenta, pero a dosis estándar no se ha demostrado que sean teratógenos en el ser humano. ${K8(476)} No se ha asociado la cirugía con malformaciones congénitas mayores. ${K8(476)} Sobre todo en la cirugía abdominal, el riesgo de parto prematuro o aborto puede aumentar ligeramente. ${K8(476)}</p>
  <p>En roedores y primates, los anestésicos volátiles, el propofol y la ketamina provocaron apoptosis neuronal y alteraciones conductuales permanentes. ${K8(476)} En el ser humano la sinaptogénesis rápida continúa desde antes del nacimiento hasta los 2 años, pero los datos son contradictorios: el efecto de la anestesia no puede separarse del de la enfermedad que la requiere. ${K8(476)}</p>
  <p>En 2016 la FDA advirtió sobre la anestesia general repetida o prolongada en menores de 3 años y en el tercer trimestre. ${K8(476)} También preocupa que la advertencia retrase una cirugía necesaria y cause daño. ${K8(476)}</p>
</section>

<section class="wrap blk ders-sec" id="kl33c-p1">
  <h2>Part I · Práctica MTF (verdadero–falso múltiple)</h2>
  <p class="intro">3 preguntas de verdadero–falso de cinco ítems sobre coagulopatía, anticoagulación, cardiopatía y urgencias obstétricas.</p>
  <div data-viz="mtf" data-q="kl33c-1"></div>
  <div data-viz="mtf" data-q="kl33c-2"></div>
  <div data-viz="mtf" data-q="kl33c-3"></div>
</section>

<section class="wrap blk ders-sec" id="kl33c-p2">
  <h2>Part II · SOE 3 · Anestesia clínica</h2>
  <div class="card soe-soru">
    <h3>Pregunta inicial</h3>
    <p>Una gestante de 33 años con miocardiopatía acude en trabajo de parto en la semana 37. Presenta disnea de esfuerzo y una fracción de eyección del 35%. Recibe enoxaparina 1 mg/kg dos veces al día; la última dosis fue hace 14 h. El recuento de plaquetas es de 92.000/mm³. Solicita analgesia para el parto. ¿Cómo la evalúa y qué plan establece?</p>
  </div>
  <h3>Esquema de respuesta</h3>
  <ol class="iskelet">
    <li><strong>Identifique el riesgo:</strong> Una FE baja y los síntomas de insuficiencia cardiaca aumentan el riesgo de morbilidad y mortalidad mayores. ${K8(470)} Con cardiología, obstetricia y anestesia determino la clase mOMS y pregunto por los recursos de tercer nivel. ${K8(470)}</li>
    <li><strong>Momento del bloqueo:</strong> En esta pauta de HBPM a dosis alta, 14 h no bastan. ${K8(468)} Se necesitan al menos 24 h, es decir, 10 h más. ${K8(468)} No acortaría el intervalo con pruebas de rutina ni con protamina. ${K8(471)}</li>
    <li><strong>Plaquetas:</strong> En el intervalo de 70.000–100.000/mm³ el límite superior del riesgo de hematoma es del 0,2%; este dato no excluye el riesgo de la anticoagulación simultánea. ${K8(470)} Si descendieron después de la semana 20, descarto preeclampsia y HELLP. ${K8(469)}</li>
    <li><strong>Analgesia actual:</strong> Hasta que se cumpla el plazo, valoro si son adecuados el remifentanilo IV o el óxido nitroso. ${K8(471)} Si hace falta una cesárea urgente, sopeso el riesgo de hematoma frente a los riesgos de la anestesia general y del manejo de la vía aérea. ${K8(468)}</li>
    <li><strong>Al cumplirse las 24 h:</strong> Reevalúo la coagulación y los demás riesgos. ${K8(468)} ${K8(471)} Si procede, la analgesia epidural reduce la taquicardia y el aumento del gasto cardiaco. ${K8(470)} La titulo despacio, vigilo la caída de la poscarga y, si hace falta, administro un agonista α. ${K8(470)} Valoro la monitorización con ECG de 5 derivaciones y la medición de la presión arterial. ${K8(470)}</li>
    <li><strong>Si empeora:</strong> En el shock cardiogénico, si persiste la hipoperfusión pese al uso de dos inotrópicos y a un soporte vasopresor considerable, llamo al equipo de ECMO VA; la hemorragia activa es una contraindicación absoluta. ${K8(1139)}</li>
  </ol>
  <div class="note"><b>Dibuje/Explique.</b> Dibuje el árbol de decisión para la HNF subcutánea: dosis baja 4–6 h, intermedia 12 h, alta 24 h; debajo añada el paso del TTPa/anti-Xa y los tres resultados (hacer el bloqueo, sopesar los riesgos, considerar no hacer el bloqueo). ${K8(468)}</div>
  <div class="note plain"><b>Posibles preguntas adicionales.</b> (1) ¿Qué administra antes del parto en una paciente con enfermedad de von Willebrand tipo 3? ${K8(470)} (2) ¿Cómo diagnostica la preeclampsia sin proteinuria? ${K8(469)} (3) En la inversión uterina, ¿qué fármacos suspende y cuál administra? ${K8(475)} (4) En una gestante con neurofibromatosis, ¿qué quiere saber antes de la epidural? ${K8(471)} (5) En la parada de la gestante, ¿cuándo se decide el parto? ${K8(476)}</div>
</section>

<section class="wrap blk ders-sec" id="kl33c-ozet">
  <h2>Resumen</h2>
  <ul class="ozet">
    <li>En las series de EE. UU. y del Reino Unido, la cardiopatía es la principal causa de muerte materna. ${K8(472)}</li>
    <li>Si no hay proteinuria, hipertensión de nueva aparición + una característica grave es preeclampsia; en la hipertensión grave hay riesgo de hemorragia intracraneal. ${K8(469)}</li>
    <li>No hay un umbral universal de plaquetas para la epidural; con 70.000–100.000/mm³ el límite superior del riesgo es del 0,2%. ${K8(470)}</li>
    <li>Si el FvW es &lt;50 UI/dL, profilaxis. ${K8(470)} El tipo 1 suele corregirse, en el tipo 2 la función está alterada y el tipo 3 requiere reposición. ${K8(470)}</li>
    <li>Con dosis altas de HBPM o de HNF SC se necesitan al menos 24 h, y con HBPM a dosis baja al menos 12 h. ${K8(468)} Con HNF SC a dosis alta, compruebe también el resultado de la prueba de coagulación. ${K8(468)}</li>
    <li>En la cardiópata la epidural es útil; compense la caída de la poscarga con un agonista α. ${K8(470)} En la MCPP con shock refractario, considere la ECMO VA. ${K8(1139)}</li>
    <li>En la inversión: suspenda el uterotónico, relaje, reduzca y después reinicie el uterotónico. ${K8('475–476')}</li>
    <li>En la parada, desplace el útero a un lado con la mano. ${K8(476)} Si la circulación no se recupera, el objetivo es que el parto tenga lugar en los primeros 5 min. ${K8(476)} En cirugía, ETCO₂ de 28–32 mm Hg. ${K8(476)}</li>
  </ul>
  <div data-viz="tamam" data-modul="klinik" data-bolum="33c"></div>
  <nav class="ders-gec" aria-label="Entre lecciones">
    <a href="#/dersler/klinik/33b">← Trastornos hematológicos raros y toxicidades de la quimioterapia y la radioterapia oncológicas</a>
    <a href="#/dersler/klinik/34a">Siguiente: Gestión de la sangre del paciente (PBM): umbrales transfusionales restrictivos, estrategias por componentes y conservación de sangre autóloga →</a>
  </nav>
</section>`
  };

  function soru(no, kok, kaynak, onermeler) {
    return { no, kok, kaynak, kagit: 'Paper B · Anestesia clínica', onermeler };
  }

  VERI.sorular['kl33c-1'] = soru(1,
    '¿Cuáles de las siguientes afirmaciones sobre los trastornos hipertensivos, la trombocitopenia y la enfermedad de von Willebrand en el embarazo son verdaderas?',
    'K8 C2 B62 · Hipertensión y coagulopatía', [
      { t: 'Según la definición del ACOG, es obligatorio demostrar proteinuria para diagnosticar la preeclampsia.', d: false,
        n: 'Falso. Si no hay proteinuria, el diagnóstico se establece con la hipertensión de nueva aparición junto con una característica grave [[K8 C2 s. 469]].' },
      { t: 'En gestantes con 70.000–100.000/mm³ de plaquetas, el límite superior del intervalo de confianza del 95% del riesgo de hematoma epidural fue del 0,2% en el estudio de 1.524 gestantes.', d: true,
        n: 'Verdadero. El límite superior era del 3% con 50.000–69.000/mm³ y del 11% con 0–49.000/mm³ [[K8 C2 s. 470]].' },
      { t: 'Las gestantes con enfermedad de von Willebrand tipo 3 casi siempre necesitan reposición de FvW antes del parto.', d: true,
        n: 'Verdadero. Estas pacientes casi no tienen FvW propio [[K8 C2 s. 470]].' },
      { t: 'En la enfermedad de von Willebrand tipo 2, aumentar la liberación de FvW es un tratamiento eficaz porque corrige el defecto funcional.', d: false,
        n: 'Falso. En el tipo 2 el FvW liberado es disfuncional; el aumento de la liberación no corrige el defecto funcional [[K8 C2 s. 470]].' },
      { t: 'La mayoría de las trombocitopenias que aparecen en el embarazo son trombocitopenias gestacionales benignas.', d: true,
        n: 'Verdadero. Aun así, una trombocitopenia que aparece después de la semana 20 puede ser signo de síndrome HELLP [[K8 C2 s. 469]].' }
    ]);

  VERI.sorular['kl33c-2'] = soru(2,
    '¿Cuáles de las siguientes afirmaciones sobre la anestesia en la gestante anticoagulada y con cardiopatía son verdaderas?',
    'K8 C2 B62 · Anticoagulación y cardiopatía', [
      { t: 'Según la herramienta de ayuda a la decisión de la SOAP, si la gestante recibe más de 10.000 unidades de heparina subcutánea por dosis, el bloqueo neuroaxial requiere que hayan transcurrido al menos 24 h y que el TTPa sea normal o la actividad anti-Xa sea indetectable.', d: true,
        n: 'Verdadero. Con dosis altas se pide una prueba de coagulación aunque el plazo haya transcurrido [[K8 C2 s. 468]].' },
      { t: 'Como el efecto de la heparina de bajo peso molecular se mide de forma fiable con el TTPa, no hace falta tiempo de espera si el TTPa es normal.', d: false,
        n: 'Falso. Un TTPa normal no excluye el efecto de la HBPM. Según Miller, se espera un intervalo predeterminado en lugar de realizar pruebas de rutina [[K8 C2 s. 471]].' },
      { t: 'En el embarazo y el parto, las estenosis valvulares suelen tolerarse mejor que las insuficiencias valvulares.', d: false,
        n: 'Falso. Al contrario, las insuficiencias valvulares suelen tolerarse mejor [[K8 C2 s. 470]].' },
      { t: 'En la gestante con cardiopatía, la anestesia regional está contraindicada para la cesárea.', d: false,
        n: 'Falso. La anestesia regional no está contraindicada y debe considerarse en la mayoría de las pacientes; la técnica se adapta a cada paciente [[K8 C2 s. 470]].' },
      { t: 'Entre los sistemas de riesgo comparados, la clasificación modificada de la OMS parece ser el sistema que mejor predice la morbilidad y la mortalidad maternas en el embarazo.', d: true,
        n: 'Verdadero. La clase ayuda a determinar los recursos necesarios y la necesidad de derivación a un centro de tercer nivel [[K8 C2 s. 470]].' }
    ]);

  VERI.sorular['kl33c-3'] = soru(3,
    '¿Cuáles de las siguientes afirmaciones sobre la enfermedad neurológica, las urgencias obstétricas, la parada cardiaca y la cirugía no obstétrica en la gestante son verdaderas?',
    'K8 C2 B62 · Neurología, urgencias y cirugía', [
      { t: 'En la esclerosis múltiple, los brotes aumentan en el embarazo y en los primeros 3 meses tras el parto descienden por debajo del nivel previo al embarazo.', d: false,
        n: 'Falso. Los brotes disminuyen en el embarazo y aumentan en los primeros 3 meses tras el parto respecto al año previo a la gestación [[K8 C2 s. 471]].' },
      { t: 'Cuando se detecta una inversión uterina, deben suspenderse de inmediato todos los fármacos uterotónicos.', d: true,
        n: 'Verdadero. Primero se relaja el útero y se reduce; los uterotónicos se inician después de la reposición [[K8 C2 s. 475–476]].' },
      { t: 'No existe una prueba de laboratorio diagnóstica de la embolia de líquido amniótico; el diagnóstico es clínico y de exclusión.', d: true,
        n: 'Verdadero. Las células escamosas fetales también se encuentran en la circulación pulmonar de gestantes sanas, por lo que no establecen el diagnóstico [[K8 C2 s. 475]].' },
      { t: 'Durante la anestesia general en la gestante el ETCO₂ objetivo es de 28–32 mm Hg; la hipocapnia puede reducir el flujo sanguíneo placentario al contraer los vasos uterinos.', d: true,
        n: 'Verdadero. Por eso se evita la hiperventilación [[K8 C2 s. 476]].' },
      { t: 'Según Miller, si en la parada cardiaca de la gestante no se recupera la circulación espontánea tras 4 min de reanimación, se considera practicar una cesárea para que el nacimiento tenga lugar en los 5 min siguientes a la parada.', d: true,
        n: 'Verdadero. Se considera practicar la cesárea de inmediato en el lugar de la parada [[K8 C2 s. 476]].' }
    ]);
})();
