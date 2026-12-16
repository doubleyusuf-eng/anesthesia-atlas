/* Ağrı 03a · Akut postoperatif ağrı (K8 = Miller Anestezi 9. baskı Türkçe çevirisi, C2 B81, PDF s. 1054–1064).
   Ders metni, sorular ve şekil açıklamaları bu atlas için yazılmıştır; kitaptan metin ya da şekil kopyalanmaz. */
VERI.sorular = VERI.sorular || {};
(function () {
  'use strict';

  const K8 = (s) => `[[K8 C2 s. ${s}]]`;
  const sekil = (id, baslik, alt = '') =>
    `<div class="viz"><div class="viz-head"><h3>${baslik}</h3></div><div data-viz="ag03a_${id}"></div><p class="viz-cap" aria-live="polite"></p>${alt ? `<p class="viz-foot">${alt}</p>` : ''}</div>`;
  const tablo = (baslik, sutun, satir) =>
    `<div class="tbl-wrap"><table class="tbl"><caption>${baslik}</caption><thead><tr>${sutun.map((s) => `<th scope="col">${s}</th>`).join('')}</tr></thead><tbody>${satir.map((r) => `<tr>${r.map((h) => `<td>${h}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;

  const NAV = [
    ['donusum', 'De lo agudo a lo crónico'],
    ['etki', 'Efectos agudos'],
    ['preventif', 'Analgesia preventiva'],
    ['cokyonlu', 'Analgesia multimodal'],
    ['hka', 'PCA i.v.'],
    ['nnt', 'Gráfico de NNT'],
    ['nsaii', 'Seguridad de los AINE'],
    ['adjuvan', 'Otros no opioides'],
    ['noro', 'Opioide neuroaxial'],
    ['p1', 'Part I'],
    ['p2', 'Part II'],
    ['ozet', 'Resumen']
  ];

  SAYFALAR['dersler/agri/03a'] = {
    grup: 'dersler',
    eyebrow: 'Dolor · Capítulo 3 · Lección 03a · suplemento de Miller',
    baslik: 'Transición del dolor agudo al crónico, analgesia preventiva, gráfico de NNT, PCA i.v. y farmacocinética de los opioides neuroaxiales en el LCR',
    lede: `El dolor posoperatorio mal controlado puede cronificarse. ${K8(1054)} Esta lección parte de la lógica de prevenir la sensibilización y llega a los ajustes de la analgesia controlada por el paciente, la eficacia relativa de los no opioides y el recorrido de los opioides por el líquido cefalorraquídeo. ${K8('1054–1064')}`,
    html: `
<nav class="wrap ders-nav" aria-label="En esta lección">${NAV.map(([id, ad], i) => `<button type="button" data-scroll="ag03a-${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="ag03a-donusum">
  <h2>¿Cuándo se cronifica el dolor agudo?</h2>
  <p class="intro">No existe un límite de tiempo preciso para la transición del dolor agudo al crónico. ${K8(1055)} Un estímulo nocivo puede iniciar en una hora la expresión de nuevos genes en el asta dorsal; ese cambio basta para modificar en el mismo lapso la conducta de dolor. ${K8(1055)}</p>
  ${sekil('duyarli', 'Sensibilización del asta dorsal', `Modelo esquemático; la frecuencia de descarga no es un valor medido. ${K8(1055)}`)}
  <p>La transmisión nociceptiva puede cambiar en muchos niveles, y el estímulo continuo puede sensibilizar rápidamente el sistema nervioso. ${K8(1054)}</p>
  <p>La lesión tisular quirúrgica libera histamina, bradicinina, prostaglandinas, serotonina y factor de crecimiento nervioso. ${K8(1055)} La sustancia P y el péptido relacionado con el gen de la calcitonina, liberados desde las terminaciones, producen vasodilatación y extravasación mediante inflamación neurógena. ${K8(1055)} La señal que llevan las fibras Aδ y C se integra en el asta dorsal con las señales descendentes serotoninérgicas, noradrenérgicas, GABAérgicas y encefalinérgicas. ${K8(1055)}</p>
  <p>El detalle de las vías del dolor está en la <a href="#/dersler/agri/01a">Lección 01a</a>; la sensibilización y el wind-up, en la <a href="#/dersler/agri/01b">Lección 01b</a>.</p>
  <ul>
    <li><b>Sensibilización periférica:</b> baja el umbral de activación, aumentan la frecuencia de respuesta al estímulo y la descarga basal (espontánea), y se activan también los nociceptores silentes. ${K8(1055)}</li>
    <li><b>Sensibilización central:</b> hipersensibilidad al dolor causada por los cambios que persisten en el sistema nervioso central (SNC) tras la lesión tisular. ${K8(1055)}</li>
    <li><b>Hiperexcitabilidad:</b> respuesta exagerada y prolongada de las neuronas a la señal aferente normal. ${K8(1055)}</li>
    <li><b>Candidato molecular:</b> el receptor NMDA podría ser especialmente importante en la cronificación tras una lesión aguda; la sustancia P y la proteína cinasa C también pueden contribuir. ${K8(1055)}</li>
  </ul>

  <h3>Dolor crónico posquirúrgico (DCPQ)</h3>
  <p>El DCPQ es un problema en gran parte inadvertido. ${K8(1056)} Según el tipo de intervención aparece en el 10–65% de los pacientes y es intenso en el 2–10% de ellos. ${K8(1056)}</p>
  ${sekil('csda', '¿Con qué frecuencia y tras qué cirugía?', `Los cortes muestran esquemáticamente la zona quirúrgica. Los intervalos son las frecuencias que recoge el libro. ${K8(1056)} Para la esternotomía se da un solo valor y para la cirugía de la vesícula biliar solo el límite superior. ${K8(1056)}`)}
  <p>El DCPQ puede limitar las actividades de la vida diaria. ${K8(1056)}</p>
  <p>El dolor posoperatorio agudo intenso es un predictor importante del DCPQ, pero no se ha establecido una relación causal definitiva. ${K8(1056)} El área de hiperalgesia posoperatoria podría ser más útil para predecirlo. ${K8(1056)} El dolor intenso previo a la cirugía también puede sensibilizar previamente el SNC y predisponer tanto al dolor posoperatorio como al crónico. ${K8(1056)}</p>
  <p>En EE. UU., las guías de dolor agudo subrayan la responsabilidad de las instituciones en la analgesia perioperatoria. ${K8(1054)} El servicio de dolor agudo, desarrollado por anestesiólogos, ofrece asesoramiento y tratamiento perioperatorios también fuera del quirófano. ${K8('1054–1055')}</p>
  <p>Por el riesgo de dolor intenso, se recomienda que el equipo de dolor participe en la evaluación preoperatoria; esa participación puede reducir la frecuencia y la intensidad del dolor posoperatorio. ${K8('1055–1056')} El paciente quirúrgico con dolor crónico suele estar mal atendido por la separación arbitraria entre servicios de dolor «agudo» y «crónico». ${K8(1055)}</p>
</section>

<section class="wrap blk ders-sec" id="ag03a-etki">
  <h2>Consecuencias agudas del dolor no aliviado</h2>
  <p class="intro">La transmisión nociceptiva puede causar daño por tres vías: la respuesta neuroendocrina al estrés, la activación simpática y los reflejos espinales inhibidores. ${K8('1055–1056')}</p>
  ${sekil('organ', '¿Qué hace el dolor no controlado en cada órgano?', K8(1056))}
  <p>En el tejido dañado, mediadores como citocinas, prostaglandinas, leucotrienos y factor de necrosis tumoral α acompañan a la respuesta sistémica al estrés. ${K8('1055–1056')} El metabolismo se acelera, aumenta el consumo de oxígeno y se movilizan las fuentes de energía de los depósitos. ${K8(1056)} El catabolismo proteico y el balance nitrogenado negativo dificultan la recuperación. ${K8(1056)}</p>
  ${tablo('Tres vías y su consecuencia clínica', ['Vía', '¿Qué ocurre?', 'Posible consecuencia'], [
    ['Estrés neuroendocrino', `Aumentan el cortisol, la ACTH, la ADH, el glucagón, la aldosterona, la renina, la angiotensina II y las catecolaminas; disminuyen las hormonas anabólicas. ${K8(1056)}`, `Retención de sodio y agua; aumento de glucemia, ácidos grasos libres, cetonas y lactato; balance nitrogenado negativo. ${K8(1056)}`],
    ['Coagulación e inmunidad', `Disminuyen los anticoagulantes naturales, aumentan los procoagulantes y se suprime la fibrinólisis; aumentan la reactividad plaquetaria y la viscosidad plasmática. ${K8(1056)}`, `Trombosis venosa profunda, fallo del injerto, isquemia miocárdica. ${K8(1056)} La inmunosupresión, relacionada con la gravedad de la lesión quirúrgica, puede aumentar; la hiperglucemia puede contribuir a ella y a la mala cicatrización. ${K8(1056)}`],
    ['Activación simpática', `Aumenta el consumo de O₂ del miocardio. ${K8(1056)} La vasoconstricción coronaria y el debilitamiento de la vasodilatación metabólica reducen el aporte de O₂. ${K8(1056)}`, `Isquemia e infarto de miocardio; retraso de la motilidad gastrointestinal, íleo paralítico. ${K8(1056)}`],
    ['Reflejo espinal', `La actividad del nervio frénico y la función gastrointestinal se suprimen por reflejo; aumenta el tono del músculo esquelético. ${K8('1055–1056')}`, `Disminuye la función respiratoria, sobre todo tras la cirugía de abdomen superior y de tórax; la respiración superficial y la tos insuficiente predisponen a las complicaciones pulmonares. ${K8(1056)}`]
  ])}
  <p>En el íleo intervienen a la vez efectos inhibidores centrales y locales. ${K8(1056)} La respuesta al estrés es proporcional al grado de trauma quirúrgico y depende del tipo de anestesia. ${K8(1056)} El detalle de las hormonas está en <a href="#/dersler/fizyoloji/79">Fisiología 79</a>. Cuando se atenúan la respuesta al estrés, la actividad simpática y los reflejos espinales, pueden disminuir las complicaciones y el riesgo de muerte, y aumentar la satisfacción del paciente. ${K8(1056)}</p>
  <p>El paciente con dolor controlado en las fases precoces, sobre todo con analgesia continua por catéter epidural o periférico, puede participar activamente en la rehabilitación; la calidad de vida también puede mejorar. ${K8(1056)}</p>
</section>

<section class="wrap blk ders-sec" id="ag03a-preventif">
  <h2>¿Preemptiva o preventiva?</h2>
  <p class="intro">La intensidad y la duración del bloqueo pueden importar más que el momento exacto de la intervención. ${K8(1057)}</p>
  ${sekil('zaman', 'La misma cirugía, tres ventanas de analgesia', `Las curvas son un modelo esquemático del concepto; el libro no da un curso temporal numérico. ${K8(1057)}`)}
  <div class="cols">
    <div class="card">
      <h3>Analgesia preemptiva (término antiguo)</h3>
      <p>Intervención administrada antes de la lesión quirúrgica y más eficaz que el mismo tratamiento administrado después de la cirugía. ${K8(1056)} Una dosis única antes de la incisión no reduce la conducta de dolor más allá de la duración esperada del fármaco. ${K8(1057)} Cuando cesa el bloqueo aferente, la lesión puede reiniciar la sensibilización central. ${K8(1057)} Esta definición ha caído en desuso porque los ensayos clínicos fueron negativos. ${K8(1057)}</p>
    </div>
    <div class="card">
      <h3>Analgesia preventiva</h3>
      <p>Es <b>cualquier pauta</b> administrada en <b>cualquier momento</b> del periodo perioperatorio para controlar la sensibilización provocada por el dolor. ${K8(1057)} Abarca el tratamiento preoperatorio, intraoperatorio y posoperatorio en conjunto. ${K8(1057)}</p>
    </div>
  </div>
  <p>Las definiciones de la literatura son cada vez más amplias: solo antes de la incisión; el periodo intraoperatorio, que cubre solo la lesión incisional; los periodos intraoperatorio y posoperatorio, que cubren la lesión incisional e inflamatoria; todo el periodo perioperatorio. ${K8(1057)} Las dos primeras definiciones, más estrechas, pueden haber contribuido a que los estudios no encontraran efecto. ${K8(1057)}</p>
  <ul>
    <li>Una intervención incompleta o insuficiente no se considera preventiva, aunque se realice antes de la incisión. ${K8(1057)}</li>
    <li>La respuesta inflamatoria mantiene la sensibilización también en el periodo posoperatorio; la definición no puede limitarse al periodo intraoperatorio. ${K8(1057)}</li>
    <li>El mayor beneficio se obtiene con el bloqueo multisegmentario completo del estímulo nocivo, mantenido también en el posoperatorio. ${K8(1057)}</li>
    <li>En el paciente con dolor previo, la sensibilización central puede haber comenzado antes de la incisión; el dolor posoperatorio puede ser más intenso. ${K8(1057)}</li>
  </ul>
  <p>En el paciente sin antecedentes de dolor, el proceso puede comenzar con la incisión. ${K8(1057)} El dolor agudo o crónico preexistente, en cambio, puede intensificarse tanto en el paciente ingresado como en la cirugía ambulatoria. ${K8(1057)} Prevenir la sensibilización puede, en teoría, reducir la hiperalgesia precoz y el dolor crónico, y mejorar la calidad de vida durante la recuperación. ${K8(1057)}</p>
  <p>Los estudios experimentales apoyan con firmeza el concepto; la evidencia clínica, en cambio, es dudosa, sobre todo por problemas metodológicos. ${K8(1054)} En muchos estudios el diseño no es claro y se confunden los dos términos. ${K8(1057)}</p>
</section>

<section class="wrap blk ders-sec" id="ag03a-cokyonlu">
  <h2>Analgesia multimodal y ERAS</h2>
  <p class="intro">Como varios mecanismos contribuyen al dolor quirúrgico, un único método puede resultar insuficiente. ${K8(1057)} Los fármacos que actúan sobre dianas distintas pueden reforzar juntos la analgesia y reducir los efectos adversos de cada uno. ${K8(1054)} ${K8(1057)}</p>
  ${sekil('yol', '¿En qué punto de la vía del dolor actúa cada intervención?', `Los anillos indican las dianas elegidas; el flujo es esquemático. ${K8(1055)} ${K8('1057–1058')} ${K8('1060–1063')}`)}
  <p>El enfoque no se limita a los fármacos: incluye la educación del paciente y el manejo de expectativas, la infiltración local, los bloqueos nerviosos periféricos y la analgesia neuroaxial, la movilización precoz, la nutrición enteral y la atenuación de la respuesta al estrés. ${K8(1057)}</p>
  <p>En intervenciones abdominales o torácicas mayores, esta estrategia ha logrado, frente al tratamiento convencional: ${K8(1057)}</p>
  <ul>
    <li>Menor estrés hormonal y metabólico, con conservación de la proteína corporal ${K8(1057)}</li>
    <li>Extubación más temprana y menor puntuación de dolor ${K8(1057)}</li>
    <li>Recuperación más temprana de la función intestinal y cumplimiento más precoz de los criterios de alta de la UCI ${K8(1057)}</li>
  </ul>
  <p>Los programas de recuperación mejorada tras la cirugía (ERAS) pueden acortar la estancia, reducir la morbilidad y el coste, y aumentar la satisfacción manteniendo la seguridad. ${K8(1057)} Aunque el interés en niños crece, su aplicación es más frecuente en adultos. ${K8(1057)}</p>
  <p>La clave de la analgesia multimodal en ERAS es reducir al mínimo, con no opioides, la necesidad de opioides y sus efectos adversos. ${K8(1057)} Su extensión exige colaboración interdisciplinar, recursos adicionales y un servicio de dolor ampliado. ${K8('1057–1058')} Los protocolos en sí están en <a href="#/dersler/klinik/24a">Anestesia clínica 24a</a> y <a href="#/dersler/klinik/24c">24c</a>.</p>
</section>

<section class="wrap blk ders-sec" id="ag03a-hka">
  <h2>Analgesia intravenosa controlada por el paciente (PCA i.v.)</h2>
  <p class="intro">La PCA es un circuito de retroalimentación negativa: el paciente con dolor pulsa el botón y el que mejora no lo pulsa. ${K8(1058)} Si el circuito se rompe, pueden aparecer sedación excesiva y depresión respiratoria. ${K8(1058)}</p>
  ${sekil('hka', 'Dosis a demanda, intervalo de bloqueo y perfusión basal', `Modelo didáctico monocompartimental; las zonas horizontales y la curva no son concentraciones plasmáticas medidas. ${K8(1059)} La dosis a demanda y el intervalo de bloqueo proceden de la Tabla 81.1. ${K8(1059)} El eje temporal ejemplifica el límite de registro de 4 horas. ${K8(1058)} El modelo no sirve para calcular dosis. ${K8('1058–1059')}`)}

  <p>Al elegir el tratamiento, valore conjuntamente las preferencias del paciente y los beneficios y riesgos individuales de las técnicas sistémicas y regionales. ${K8(1058)} En niños, obesidad, tolerancia a opioides y apnea obstructiva del sueño, las necesidades anatómicas, fisiológicas, farmacológicas y psicosociales pueden variar. ${K8(1054)}</p>
  <h3>¿Por qué opioides y por qué titulación?</h3>
  <p>Los opioides son la piedra angular de la analgesia posoperatoria. ${K8(1058)} Los receptores periféricos también pueden participar. ${K8(1058)} Los opioides actúan sobre todo mediante receptores μ del SNC; en teoría no tienen techo analgésico. ${K8(1058)} El límite real lo marcan la tolerancia y las náuseas, los vómitos, la sedación y la depresión respiratoria. ${K8(1058)} El mecanismo de acción a nivel de los receptores se explica en <a href="#/dersler/farmakoloji/10a">Farmacología 10a</a>.</p>
  <p>En el tratamiento sistémico se eligen con más frecuencia las vías oral e i.v. ${K8(1058)} También es posible la administración subcutánea, transcutánea, transmucosa e intramuscular (i.m.). ${K8(1058)} En el paciente que no tolera la vía oral puede ser necesaria la vía parenteral. ${K8(1058)}</p>
  <p>La relación entre dosis, nivel sérico y analgesia varía de un paciente a otro y, en el mismo paciente, con el tiempo. ${K8(1058)} Con la vía i.m. el nivel sérico es más variable que con la i.v. ${K8(1058)} La prescripción «según necesidad» (PRN), junto con el retraso en la administración, no puede compensar esa variabilidad. ${K8(1058)} Con la PCA, el paciente titula según su propia necesidad, y así puede reducirse el efecto de las diferencias farmacocinéticas y farmacodinámicas. ${K8(1058)}</p>
  <p>En el dolor moderado–intenso, la vía parenteral actúa de forma más rápida y fiable que la oral. ${K8(1058)} Cuando el dolor está controlado y se inicia la ingesta oral, se pasa al tratamiento oral. ${K8(1058)}</p>

  <h3>Los tres ajustes de la bomba</h3>
  <ul>
    <li><b>Dosis a demanda (bolo).</b> Si es escasa, la analgesia es insuficiente; si es excesiva, aumenta el riesgo de depresión respiratoria. ${K8(1058)} La dosis a demanda óptima no está definida. ${K8(1058)} En el paciente sin tratamiento opioide previo, los datos sugieren 1 mg para la morfina y 40 µg para el fentanilo. ${K8(1058)} En la práctica, el fentanilo suele administrarse en dosis menores, de 10–20 µg. ${K8('1058–1059')}</li>
    <li><b>Intervalo de bloqueo.</b> Es una característica de seguridad de la bomba. ${K8(1059)} Si es largo, baja la eficacia; si es corto, el paciente puede recibir una nueva dosis sin sentir por completo el efecto de la anterior, y los efectos adversos pueden aumentar. ${K8(1059)} El intervalo suele ser de 5–10 minutos. ${K8(1059)} Se desconoce el intervalo óptimo; no se ha demostrado que cambiarlo dentro de este rango influya en la analgesia ni en los efectos adversos. ${K8(1059)}</li>
    <li><b>Perfusión basal.</b> No se recomienda de forma rutinaria en el adulto sin tratamiento opioide previo: no mejora la analgesia, el sueño ni la recuperación, y aumenta la dosis de opioide y los eventos respiratorios. ${K8(1059)} Puede ser útil en el paciente tolerante a opioides o pediátrico. ${K8(1059)}</li>
  </ul>

  ${tablo(`Pautas de PCA i.v. ${K8(1059)}`, ['Fármaco (concentración)', 'Bolo', 'Bloqueo (min)', 'Perfusión continua'], [
    ['<b>Morfina</b> (1 mg/mL), adulto', '0,5–2,5 mg', '5–10', '—'],
    ['Morfina, pediátrica', '0,01–0,03 mg/kg (máximo 0,15 mg/kg/h)', '5–10', '0,01–0,03 mg/kg/h'],
    ['<b>Fentanilo</b> (0,01 mg/mL), adulto', '10–20 µg', '4–10', '—'],
    ['Fentanilo, pediátrico', '0,5–1 µg/kg (máximo 4 µg/kg/h)', '5–10', 'El valor impreso es dudoso; vea la nota'],
    ['<b>Hidromorfona</b> (0,2 mg/mL), adulto', '0,05–0,25 mg', '5–10', '—'],
    ['Hidromorfona, pediátrica', '0,003–0,005 mg/kg (máximo 0,02 mg/kg/h)', '5–10', '0,003–0,005 mg/kg/h'],
    ['<b>Alfentanilo</b> (0,1 mg/mL)', '0,1–0,2 mg', '5–8', '—'],
    ['<b>Metadona</b> (1 mg/mL)', '0,5–2,5 mg', '8–20', '—'],
    ['<b>Oximorfona</b> (0,25 mg/mL)', '0,2–0,4 mg', '8–10', '—'],
    ['<b>Sufentanilo</b> (0,002 mg/mL)', '2–5 µg', '4–10', '—'],
    ['<b>Buprenorfina</b> (0,03 mg/mL) *', '0,03–0,1 mg', '8–20', '—'],
    ['<b>Nalbufina</b> (1 mg/mL) *', '1–5 mg', '5–15', '—'],
    ['<b>Pentazocina</b> (10 mg/mL) *', '5–30 mg', '5–15', '—']
  ])}
  <p>* Agonista–antagonista. ${K8(1059)} Salvo indicación contraria, las dosis son para adultos. ${K8(1059)} Si es necesario, primero se logra la analgesia con una dosis de carga i.v. titulada. ${K8(1059)} En el anciano y en el paciente de riesgo se reduce la dosis. ${K8(1059)}</p>
  <div class="note plain"><b>Nota del Atlas.</b> El libro imprime la perfusión pediátrica de fentanilo como 0,003–0,005 «µxg/kg/h»; el intervalo numérico es el mismo que el de la fila de hidromorfona y la unidad es dudosa. ${K8(1059)} Ante la posibilidad de una errata, no utilice este valor como dosis. ${K8(1059)}</div>

  <h3>¿Qué aporta frente a los opioides PRN?</h3>
  ${tablo('Comparación de la PCA i.v. con el opioide PRN', ['Resultado', 'Hallazgo'], [
    ['Analgesia y satisfacción del paciente', `Mejor con PCA ${K8(1059)}`],
    ['Consumo de opioides y prurito', `Mayor con PCA ${K8(1059)}`],
    ['Frecuencia global de eventos adversos', `Sin diferencia ${K8('1059–1060')}`],
    ['Depresión respiratoria', `Rara (alrededor del 1,5%); no más frecuente que con el opioide sistémico PRN o neuroaxial ${K8(1060)}`],
    ['Coste', `No está claro que sea más barata ${K8(1059)}`]
  ])}
  <p>Los pacientes suelen preferir la PCA i.v. a los opioides PRN i.v., i.m. o subcutáneos. ${K8(1059)} En la satisfacción influyen también la sensación de control y no tener que pedir el fármaco a la enfermera, por lo que su medición es compleja. ${K8('1059–1060')} La superioridad sobre los métodos convencionales no es exclusiva de la vía i.v.: la PCA también puede aplicarse por vía oral, subcutánea, iontoforética, paravertebral y epidural. ${K8(1054)}</p>
  <p><b>Factores que facilitan la depresión respiratoria:</b> perfusión basal, edad avanzada, sedantes–hipnóticos concomitantes, enfermedades respiratorias asociadas como la apnea obstructiva del sueño (AOS) y errores de programación o de administración. ${K8(1060)} El dispositivo es relativamente fiable; la mayoría de los problemas se deben al usuario o al operador. ${K8(1058)}</p>
  ${sekil('pompa', 'PCA a pie de cama: ¿qué se comprueba?', K8(1058))}
  <p>En el seguimiento diario, revise conjuntamente la prescripción escrita, el registro de administración y la respuesta clínica del paciente. ${K8(1058)} Estos apartados de seguimiento valen tanto para los opioides sistémicos como para la analgesia regional. ${K8(1058)}</p>
  ${tablo(`Vigilancia y registro en la analgesia posoperatoria ${K8(1058)}`, ['Apartado', 'Qué se registra'], [
    ['Fármaco y bomba', 'Fármaco, concentración, dosis; dosis a demanda, bloqueo, velocidad basal; cantidad total administrada, peticiones atendidas y no atendidas; límites de 1 y 4 horas; analgésicos añadidos'],
    ['Vigilancia rutinaria', 'Temperatura, pulso, presión arterial, frecuencia respiratoria, puntuación media de dolor; puntuación del dolor en reposo y con el movimiento; alivio del dolor'],
    ['Efectos adversos', 'Hipotensión, bradicardia, taquicardia; frecuencia respiratoria y <b>nivel de sedación</b>; náuseas–vómitos, prurito, retención urinaria'],
    ['Exploración neurológica', 'Bloqueo motor o función motora, nivel sensitivo, signos de hematoma epidural'],
    ['Instrucciones', 'Tratamiento de los efectos adversos; depresores del SNC concomitantes; límites para llamar al médico; contacto 24 h/7 días; analgesia de urgencia si falla la bomba']
  ])}
</section>

<section class="wrap blk ders-sec" id="ag03a-nnt">
  <h2>¿Cómo se lee el gráfico de NNT?</h2>
  <p class="intro">En el dolor posoperatorio moderado–intenso, el NNT es el número de pacientes que hay que tratar para lograr, frente a placebo, un alivio superior al 50% en un paciente adicional. ${K8('1060–1061')} Para este resultado, <b>cuanto menor es el NNT medio, mayor es la eficacia</b>. ${K8('1060–1061')}</p>
  ${sekil('nnt', 'Orden de eficacia de los analgésicos en dosis única', `Los puntos muestran el NNT medio y las líneas el intervalo de confianza del 95%. ${K8(1060)} Los símbolos de los fármacos son esquemáticos. En la vista estrecha, Oxi. indica oxicodona, Cod. codeína y A. paracetamol. Seleccione la fila para ver el nombre completo y la dosis. ${K8('1060–1061')}`)}
  ${tablo(`NNT de los analgésicos en dosis única ${K8(1060)}`, ['Fármaco y dosis', 'NNT', 'IC 95%'], [
    ['Diclofenaco 100 mg PO', '1,9', '1,6–2,2'],
    ['Celecoxib 400 mg PO', '2,1', '1,8–2,5'],
    ['Diclofenaco 50 mg PO', '2,3', '2,3–2,7'],
    ['Ibuprofeno 600 mg PO', '2,4', '1,9–3,3'],
    ['Oxicodona 15 mg PO', '2,4', '1,5–4,9'],
    ['Oxicodona 5 mg + paracetamol 325 mg PO', '2,5', '2,0–3,2'],
    ['Ketorolaco 10 mg PO', '2,6', '2,3–3,1'],
    ['Naproxeno 550 mg PO', '2,7', '2,3–3,3'],
    ['Morfina 10 mg i.m.', '2,9', '2,6–3,6'],
    ['Ketorolaco 30 mg i.m.', '3,4', '2,5–4,9'],
    ['Celecoxib 200 mg PO', '3,5', '2,9–4,4'],
    ['Paracetamol 1000 mg PO (Figura 81.1)', '3,8', '3,4–4,4'],
    ['Aspirina 1000 mg PO', '4,0', '3,2–5,4'],
    ['Codeína 60 mg + paracetamol 600–650 mg PO', '4,2', '3,4–5,3'],
    ['Aspirina 600–650 mg PO', '4,4', '4,0–4,9'],
    ['Tramadol 100 mg PO', '4,8', '3,8–6,1'],
    ['Gabapentina 600 mg PO', '11', '6,0–35'],
    ['Codeína 60 mg PO', '16,7', '11,0–48,0']
  ])}
  <div class="note plain"><b>Nota del Atlas.</b> En la Tabla 81.2 del libro figura una dosis de paracetamol de 100 mg, pero la Figura 81.1 muestra 1000 mg. ${K8('1060–1061')} La lección usa la etiqueta de 1000 mg del gráfico. ${K8('1060–1061')}</div>
  <p>PO indica la vía oral e i.m. la intramuscular. ${K8(1060)} Haga tres comparaciones.</p>
  <ul><li>Primero, muchos AINE orales en dosis única están en la misma zona que 10 mg de morfina i.m. ${K8(1060)}</li><li>Al subir el celecoxib de 200 mg a 400 mg, el NNT baja de 3,5 a 2,1. ${K8(1060)}</li><li>Para la codeína sola, el intervalo de confianza es muy amplio: 11–48. ${K8(1060)}</li></ul>
  <p>La Figura 81.1 muestra además ibuprofeno 400 mg, paracetamol 1000 mg + codeína 60 mg, valdecoxib 20 y 40 mg y rofecoxib 50 mg; leídos en el gráfico, sus IC 95% están aproximadamente entre 1,3 y 2,9. ${K8(1061)} El detalle de los coxib está en <a href="#/dersler/farmakoloji/10d">Farmacología 10d</a>.</p>
</section>

<section class="wrap blk ders-sec" id="ag03a-nsaii">
  <h2>AINE: beneficio, hemorragia, riñón y hueso</h2>
  <p class="intro">Los AINE inhiben la ciclooxigenasa y, con ello, la síntesis de las prostaglandinas mediadoras de la sensibilización periférica; la inhibición espinal de la COX también puede contribuir a la analgesia. ${K8(1060)} El detalle de la enzima y de los fármacos está en <a href="#/dersler/farmakoloji/10c">Farmacología 10c</a>.</p>
  ${sekil('cox', 'Seleccione la enzima y siga el resultado en el tejido', `Representación esquemática. ${K8('1060–1061')}`)}
  <p>Los AINE, por vía oral o parenteral, producen analgesia con un mecanismo distinto al de los opioides y los anestésicos locales. ${K8(1060)} La COX-1 constitutiva participa en la hemostasia y en la protección de la mucosa gástrica; la COX-2, inducible por la inflamación, interviene en el dolor y la fiebre. ${K8(1060)}</p>
  <p>Solos son eficaces en el dolor leve–moderado; en el moderado–intenso se añaden al opioide. ${K8(1060)} Añadidos a la PCA i.v. con opioide, los AINE reducen la puntuación de dolor de forma estadísticamente significativa, pero probablemente sin relevancia clínica. ${K8(1060)} Los AINE, los inhibidores de la COX-2 y el paracetamol reducen todos el consumo de morfina. <b>Solo los AINE reducen las náuseas, los vómitos y la sedación.</b> ${K8(1060)}</p>
  ${tablo('Seguridad de los AINE: pregunta y evidencia', ['Pregunta', 'Respuesta del libro'], [
    ['Hemorragia', `El tromboxano A₂, producto de la COX-1, media la vasoconstricción y la agregación plaquetaria. ${K8(1060)} Su descenso puede alterar la hemostasia. ${K8(1060)} La evidencia es incierta: la vigilancia del ketorolaco no mostró un aumento importante de la hemorragia en el sitio quirúrgico, y metaanálisis recientes no hallaron aumento de la hemorragia perioperatoria con ibuprofeno ni ketorolaco. ${K8('1060–1061')} Los inhibidores de la COX-2 afectan muy poco a las plaquetas, incluso por encima de la dosis terapéutica. ${K8(1061)} En los metaanálisis no se observó aumento de la hemorragia perioperatoria con estos fármacos. ${K8('1060–1061')}`],
    ['Riñón', `Las prostaglandinas dilatan los vasos renales y contribuyen a la diuresis y la natriuresis. ${K8(1061)} El riesgo aumenta si hay hipovolemia, alteración de la función renal o trastornos electrolíticos. ${K8(1061)} En el paciente euvolémico y con función renal normal, esta puede disminuir de forma transitoria y sin relevancia clínica; a este paciente no debe privársele de los AINE. ${K8(1061)}`],
    ['Estómago y bronquios', `La inhibición de la COX-1 favorece la hemorragia gastrointestinal; con los inhibidores de la COX-2 las complicaciones son menos frecuentes. ${K8(1061)} Los AINE, incluida la aspirina, pueden aumentar el broncoespasmo. ${K8(1061)}`],
    ['Consolidación de fracturas', `El efecto sobre la osteogénesis es controvertido. ${K8(1060)} En los estudios de alta calidad no aumentó el riesgo de no consolidación; pueden usarse en ciclos cortos en el dolor de fractura. ${K8(1060)} También se han usado para reducir la osificación heterotópica tras fracturas de acetábulo/cadera y prótesis de cadera. ${K8(1060)}`],
    ['Fusión espinal', `El libro considera seguro el uso a corto plazo (&lt;14 días) en dosis normales y da como ejemplo &lt;120 mg para el ketorolaco. ${K8(1060)} En este ejemplo no se especifica la unidad de tiempo. ${K8('1060–1061')} Con ketorolaco &gt;120 mg/día se ha comunicado un aumento del riesgo de no consolidación. ${K8('1060–1061')} Aun así, los cirujanos de columna pueden mostrarse reticentes. ${K8('1060–1061')}`],
    ['Fuga anastomótica', `La mayoría de los estudios que sugieren la asociación son defectuosos o sesgados; en un metaanálisis no hay un aumento estadísticamente significativo. ${K8(1061)}`]
  ])}
  <h3>Inhibidores de la COX-2 y corazón</h3>
  <p>El uso prolongado aumenta el riesgo cardiovascular; por eso se retiró el rofecoxib. ${K8(1061)} El riesgo varía según el fármaco, la dosis y el paciente. ${K8(1061)} El uso perioperatorio de inhibidores potentes de la COX-2 aumentó las complicaciones en pacientes de alto riesgo, como los sometidos a derivación coronaria, y no las aumentó en pacientes de bajo riesgo que no se sometieron a cirugía cardiaca mayor. ${K8(1061)}</p>
  <ul>
    <li>El <b>celecoxib</b> es menos selectivo para la COX-2 que el rofecoxib. ${K8(1061)} En un ensayo aleatorizado de 24 081 pacientes no resultó inferior al ibuprofeno ni al naproxeno en seguridad cardiovascular. ${K8(1061)}</li>
    <li>En 10 873 pacientes con artroplastia total, los AINE perioperatorios no se asociaron con un aumento de la isquemia miocárdica y podrían haber acortado la estancia. ${K8(1061)}</li>
  </ul>
  <p>El ibuprofeno i.v. y el ketorolaco intranasal son formas nuevas aprobadas para el dolor posoperatorio agudo; el coste sigue siendo un problema. ${K8('1061–1062')}</p>
</section>

<section class="wrap blk ders-sec" id="ag03a-adjuvan">
  <h2>Paracetamol, gabapentinoides, ketamina y tramadol</h2>
  <p class="intro">Al comparar analgésicos, valore, además de la necesidad de opioides, el cambio en la intensidad del dolor y los efectos adversos. ${K8('1062–1063')}</p>
  ${sekil('sinaps', 'Una sinapsis, distintas dianas', `Representación esquemática; las cantidades de moléculas representadas no son valores medidos. ${K8('1062–1063')}`)}

  <h3>Paracetamol</h3>
  <ul>
    <li>Tiene acción central: activa las vías serotoninérgicas descendentes y suprime la síntesis de prostaglandinas. ${K8(1062)} Su relación con la COX-3 es incierta. ${K8(1060)}</li>
    <li>La dosis máxima recomendada en el adulto es de <b>4 g/día</b>. ${K8(1062)}</li>
    <li>En un estudio sobre artroplastia, la forma i.v. (aprobada por la FDA en 2011) redujo el dolor y el consumo de opioides frente a placebo, alargó el tiempo hasta la morfina de rescate y aumentó la satisfacción. ${K8(1062)}</li>
    <li>Un metaanálisis de 4 estudios y 865 pacientes con artroplastia de cadera y rodilla halló menos dolor, menor consumo de opioides y menos náuseas y vómitos en los días 1–3; se ha cuestionado la calidad de los estudios. ${K8(1062)}</li>
    <li>La vía i.v. alcanza antes el pico, pero no se ha demostrado que eso aumente la eficacia clínica. ${K8(1062)} La decisión se toma según la ingesta oral y el coste. ${K8(1062)}</li>
  </ul>
  <p>El paracetamol, que además es antipirético, suele usarse junto con otros analgésicos. ${K8(1062)} En los datos de 2013 que recoge el libro, en los hospitales que adoptaron la forma i.v. el aumento de coste pudo ser importante según la cantidad utilizada. ${K8(1062)}</p>

  <h3>Gabapentina y pregabalina</h3>
  <ul>
    <li>Se unen a la subunidad α₂δ del canal de calcio; reducen la entrada de calcio y la liberación de neurotransmisores excitadores. ${K8(1062)}</li>
    <li>La pregabalina se absorbe más rápido; su biodisponibilidad es ≥90% y la de la gabapentina &lt;60%. ${K8(1062)} Cinética: <a href="#/dersler/farmakoloji/18c">Farmacología 18c</a>.</li>
    <li>La gabapentina potencia el efecto opioide en reposo y con el movimiento, reduce el consumo de opioides y sus efectos adversos, y probablemente aumenta la sedación y los mareos. ${K8(1062)}</li>
    <li>Uno de los metaanálisis de pregabalina no halló diferencia en la intensidad del dolor pese a la reducción del consumo de opioides y de sus efectos adversos; el otro comunicó, a cambio de una analgesia adicional a corto plazo, más mareos y alteraciones visuales. ${K8(1062)}</li>
    <li>En algunos estudios, la calidad de la evidencia del beneficio clínico es baja y la notificación de efectos adversos graves, insuficiente. ${K8(1062)}</li>
    <li>En los estudios con bajo riesgo de sesgo, el ahorro de opioides es mínimo. ${K8(1062)} En la cirugía laparoscópica, el uso de gabapentinoides se asocia con más <b>depresión respiratoria</b>. ${K8(1062)} En la artroplastia total de cadera puede no aportar analgesia adicional. ${K8(1062)} El uso se individualiza. ${K8(1062)}</li>
  </ul>

  <h3>Ketamina</h3>
  <ul>
    <li>En dosis subanestésicas (analgésicas), mediante el antagonismo NMDA, puede reducir la sensibilización central y la tolerancia a opioides. ${K8(1062)} Su farmacología general está en <a href="#/dersler/farmakoloji/09c">Farmacología 09c</a>.</li>
    <li>Puede administrarse por vía oral, i.v. (PCA o perfusión), subcutánea e i.m. ${K8(1062)}</li>
    <li>En revisiones sistemáticas, la ketamina en dosis analgésica redujo la intensidad del dolor, la necesidad de analgesia de rescate, el consumo de morfina por PCA durante 24 h y las náuseas y los vómitos, con pocos efectos adversos comunicados. ${K8(1062)} La ketamina i.v. es útil sobre todo en la cirugía del abdomen superior, la cirugía torácica y la cirugía ortopédica mayor. ${K8(1062)} En niños también reduce la intensidad del dolor. ${K8(1062)}</li>
    <li>En dosis analgésicas, los efectos amnésicos y cognitivos son raros. ${K8(1062)} No se ha determinado la dosis ni la duración óptimas. ${K8(1062)}</li>
    <li><b>La ketamina racémica es neurotóxica; se desaconseja de forma tajante su uso neuroaxial.</b> ${K8(1062)}</li>
  </ul>

  <h3>Tramadol</h3>
  <ul>
    <li>El tramadol es un opioide sintético de acción predominantemente central. ${K8(1062)} Es un agonista μ débil e inhibe la recaptación de serotonina y noradrenalina; también ejerce un efecto anestésico local periférico y se ha añadido al bloqueo del plexo braquial. ${K8('1062–1063')} Detalle: <a href="#/dersler/farmakoloji/10b">Farmacología 10b</a>.</li>
    <li>No está definida la contribución relativa a la analgesia del agonismo μ y de la inhibición de la recaptación. ${K8(1062)}</li>
    <li>En el dolor leve–moderado es comparable a 650 mg de aspirina, 60 mg de codeína o 400 mg de ibuprofeno. ${K8(1063)}</li>
    <li>Combinarlo con paracetamol puede reducir los efectos adversos sin disminuir la eficacia. ${K8(1063)} En la PCA produce puntuaciones de dolor similares a las de los opioides, con más náuseas y vómitos y menos prurito. ${K8(1063)}</li>
    <li>Ventajas: ausencia relativa de depresión respiratoria, de toxicidad en órganos principales y de supresión de la motilidad; en teoría, menor potencial de abuso. ${K8(1063)}</li>
    <li>Efectos adversos (1,6–6,1%): mareos, somnolencia, sudoración, náuseas, vómitos, sequedad de boca, cefalea. ${K8(1063)}</li>
    <li><b>Está contraindicado en pacientes que toman IMAO;</b> se usa con precaución si hay antecedentes de convulsiones o aumento de la presión intracraneal. ${K8(1063)}</li>
  </ul>
</section>

<section class="wrap blk ders-sec" id="ag03a-noro">
  <h2>¿Adónde va el opioide neuroaxial en el LCR?</h2>
  <p class="intro">Uno de los principales determinantes del inicio y de la duración de una dosis única de opioide neuroaxial es el grado de <b>liposolubilidad</b>. ${K8(1063)} La morfina permanece en el LCR y se extiende en sentido cefálico; el fentanilo se aclara rápidamente del LCR. ${K8(1063)}</p>
  ${sekil('bos', 'Morfina y fentanilo: un recorrido de 24 horas', `La extensión es esquemática; los intervalos de inicio y duración proceden del libro. ${K8(1063)}`)}
  <p>El opioide puede usarse solo o como analgésico adicional. ${K8(1063)} En la inyección intratecal el fármaco llega directamente al líquido cefalorraquídeo (LCR), mientras que desde el espacio epidural el paso es gradual. ${K8(1063)} La permanencia prolongada de los agentes hidrófilos en el LCR puede aumentar la extensión cefálica y los efectos adversos supraespinales. ${K8(1063)}</p>
  ${tablo(`Opioides lipófilos e hidrófilos ${K8(1063)}`, ['Característica', 'Lipófilos: fentanilo, sufentanilo', 'Hidrófilos: morfina, hidromorfona'], [
    ['Inicio', '5–10 min', '30–60 min'],
    ['Duración (variable)', '2–4 h', '6–24 h'],
    ['Extensión en el LCR', 'Mínima', 'Amplia'],
    ['Sitio de acción', 'Espinal ± sistémico', 'Sobre todo espinal ± supraespinal'],
    ['Náuseas–vómitos, prurito', 'Menos frecuentes', 'Más frecuentes'],
    ['Depresión respiratoria', 'Sobre todo precoz, muy rara vez tardía', 'Puede ser precoz (&lt;6 h) y tardía (&gt;6 h)']
  ])}
  <p><b>Elección:</b> en la cirugía ambulatoria sirve un opioide lipófilo intratecal de inicio rápido y duración inferior a 4 horas. ${K8(1063)} Un opioide hidrófilo puede ser útil en el paciente ingresado y <b>monitorizado</b>. ${K8(1063)} No está claro qué parte del efecto de una dosis única de opioide lipófilo es espinal y cuál sistémica. ${K8(1063)}</p>

  <h3>Dos decisiones clínicas en la administración epidural</h3>
  <ul>
    <li><b>Diluya el fentanilo.</b> Administrar 50–100 µg en al menos 10 mL de suero salino sin conservantes probablemente acelera el inicio y prolonga la duración al aumentar la extensión y la difusión iniciales. ${K8(1063)}</li>
    <li><b>Si el catéter no coincide con la incisión, considere un opioide hidrófilo.</b> Un ejemplo es la morfina epidural en dosis única administrada por un catéter lumbar en la cirugía torácica. ${K8(1063)}</li>
  </ul>
  ${tablo(`Dosis de opioides neuroaxiales ${K8(1064)}`, ['Fármaco', 'Dosis única intratecal', 'Dosis única epidural', 'Perfusión epidural'], [
    ['Fentanilo', '5–25 µg', '50–100 µg', '25–100 µg/h'],
    ['Sufentanilo', '2–10 µg', '10–50 µg', '10–20 µg/h'],
    ['Alfentanilo', '—', '0,5–1 mg', '0,2 mg/h'],
    ['Morfina', '0,1–0,3 mg', '1–5 mg', '0,1–1 mg/h'],
    ['Hidromorfona', '—', '0,5–1 mg', '0,1–0,2 mg/h'],
    ['Morfina de liberación lenta', 'No se recomienda', '5–15 mg', 'No se recomienda']
  ])}
  <p>Las dosis corresponden al uso del opioide solo; la tabla no da dosis de perfusión intratecal continua. ${K8('1063–1064')} En el anciano y en la inyección cervical o torácica puede bastar una dosis menor. ${K8('1063–1064')} Para la morfina de liberación lenta se consulta la ficha técnica. ${K8('1063–1064')}</p>
  <p>Cualquiera que sea la vía del opioide, la frecuencia de depresión respiratoria no difiere de forma notable; en todas las vías se necesita una monitorización adecuada. ${K8(1054)} Las técnicas epidurales y periféricas, sobre todo con anestésico local, proporcionan mejor analgesia que el opioide sistémico y pueden reducir la morbilidad y la mortalidad. ${K8(1063)} En el paciente que recibe anticoagulantes, se valora por separado la relación beneficio-riesgo. ${K8(1063)}</p>
  <h3>¿Cómo cambia la analgesia en los primeros días?</h3>
  <p>En la comparación que recoge el libro, la puntuación media de la escala visual analógica (EVA) del dolor es menor cada día en el grupo epidural. ${K8(1064)}</p>
  ${sekil('vas', 'Opioide parenteral y analgesia epidural', `La posición de los marcadores de la Figura 81.2 es aproximada; las cifras de observaciones corresponden a los valores impresos. Las vías de administración se muestran de forma esquemática. ${K8(1064)}`)}
  <p>En pacientes de alto riesgo, la analgesia epidural puede facilitar la recuperación de la función intestinal y reducir las complicaciones respiratorias, de coagulación y cardiovasculares. ${K8(1054)} El efecto puede variar según la posición del catéter respecto al nivel de la incisión, la duración del tratamiento y la elección del anestésico local o del opioide. ${K8(1054)} En cada paciente se valoran por separado el beneficio y el riesgo, y se aplica el protocolo de monitorización. ${K8(1054)}</p>
  <p>Las pautas epidurales continuas están en la <a href="#/dersler/agri/03b">Lección 03b</a>.</p>
</section>

<section class="wrap blk ders-sec" id="ag03a-p1">
  <h2>Part I · Práctica de MTF (verdadero/falso múltiple)</h2>
  <p class="intro">Evalúe cada enunciado por separado y después abra la justificación.</p>
  <div data-viz="mtf" data-q="ag03a-1"></div>
  <div data-viz="mtf" data-q="ag03a-2"></div>
  <div data-viz="mtf" data-q="ag03a-3"></div>
</section>

<section class="wrap blk ders-sec" id="ag03a-p2">
  <h2>Part II · SOE 3 · Anestesia clínica</h2>
  <div class="card soe-soru">
    <h3>Pregunta inicial</h3>
    <p>¿Qué plan establecería para una toracotomía en un paciente anciano con apnea obstructiva del sueño y sin tratamiento opioide previo? Discuta una dosis única de analgésico antes de la incisión y la opción de administrar después morfina mediante PCA i.v. con perfusión basal. ${K8(1056)} ${K8(1057)} ${K8('1059–1060')}</p>
  </div>
  <h3>Esquema de respuesta</h3>
  <ol class="iskelet">
    <li><strong>Defina el riesgo.</strong> La frecuencia de dolor crónico tras la toracotomía es del 22–67%. ${K8(1056)} Pregunte por la intensidad del dolor previo a la cirugía. ${K8(1056)} En la cirugía torácica, la inhibición frénica refleja y la tos insuficiente favorecen las complicaciones pulmonares. ${K8(1056)}</li>
    <li><strong>Revise la estrategia de dosis única.</strong> Una dosis única preemptiva no aporta beneficio más allá de su duración de acción. ${K8(1057)} Establezca un plan preventivo intenso, multisegmentario y que se prolongue al periodo posoperatorio. ${K8(1057)}</li>
    <li><strong>Base multimodal.</strong> Si no hay contraindicación, técnica regional, paracetamol (máximo 4 g/día) y AINE. ${K8('1060–1063')} Compruebe antes la volemia y la función renal. ${K8('1060–1063')} En la cirugía torácica puede considerarse ketamina subanestésica. ${K8('1060–1063')}</li>
    <li><strong>Programe la PCA con seguridad.</strong> En este paciente anciano de alto riesgo, reduzca la dosis a demanda de morfina indicada para adultos sin tratamiento opioide previo (1 mg). ${K8('1058–1059')} El intervalo de bloqueo de la morfina es de 5–10 min. ${K8('1058–1059')} No programe una perfusión basal. ${K8('1058–1059')}</li>
    <li><strong>Valore en conjunto los factores de riesgo respiratorio.</strong> La edad avanzada, la AOS, la perfusión basal y los sedantes pueden aumentar el riesgo de depresión respiratoria. ${K8(1060)} Valore de forma individual la necesidad de gabapentinoides. ${K8(1062)}</li>
    <li><strong>Si se elige morfina neuroaxial.</strong> Sirve también por catéter lumbar, pero puede causar depresión respiratoria incluso pasadas 6 horas. ${K8('1063–1064')} Puede necesitarse una dosis menor; vigile al paciente en una cama monitorizada. ${K8('1063–1064')}</li>
    <li><strong>Vigile y registre.</strong> Frecuencia respiratoria, nivel de sedación, dolor con el movimiento, registros de la bomba, a quién llamar y plan ante una avería. ${K8(1058)}</li>
  </ol>
  <div class="note"><b>Dibuje/Explique.</b> Dibuje la médula espinal y el LCR. ${K8(1063)} Muestre desde el punto de inyección lumbar el rápido aclaramiento del fentanilo del LCR y el ascenso de la morfina hasta el tronco encefálico. ${K8(1063)} Debajo, añada las barras de inicio (5–10 y 30–60 min) y de duración (2–4 y 6–24 h). ${K8(1063)}</div>
  <div class="note plain"><b>Posibles preguntas adicionales.</b> (1) ¿Cómo se explica al paciente la diferencia entre un NNT de 2,4 y uno de 4,4? ${K8(1060)} (2) ¿Daría ketorolaco tras una fusión espinal? ${K8('1060–1061')} (3) ¿Por qué se diluye el fentanilo epidural en al menos 10 mL de suero salino sin conservantes? ${K8(1063)} (4) ¿En qué situación pierde seguridad el circuito de la PCA? ${K8('1058–1060')}</div>
</section>

<section class="wrap blk ders-sec" id="ag03a-ozet">
  <h2>Resumen</h2>
  <ul class="ozet">
    <li>El cambio en el asta dorsal puede comenzar en una hora. ${K8('1055–1056')} El DCPQ tiene una frecuencia del 10–65%; las cifras más altas corresponden a la amputación (30–83%) y a la toracotomía (22–67%). ${K8('1055–1056')}</li>
    <li>En la analgesia preventiva, la intensidad y la duración pueden importar más que el momento. ${K8(1057)} El beneficio de una dosis única antes de la incisión se limita a la duración prevista de su efecto. ${K8(1057)}</li>
    <li>PCA i.v.: morfina 1 mg, bloqueo 5–10 min; sin perfusión basal rutinaria en el adulto sin tratamiento opioide previo. ${K8('1058–1060')} Depresión respiratoria alrededor del 1,5%. ${K8('1058–1060')}</li>
    <li>Cuanto menor es el NNT, mayor es la eficacia: diclofenaco 100 mg 1,9; morfina 10 mg i.m. 2,9; tramadol 100 mg 4,8; codeína 60 mg 16,7. ${K8(1060)}</li>
    <li>Con los AINE se valoran primero la volemia y la función renal, y después la dosis y la duración. ${K8('1060–1061')}</li>
    <li>Se cuestiona el beneficio de los gabapentinoides y hay riesgo de depresión respiratoria; la ketamina racémica no se administra por vía neuroaxial; el tramadol está contraindicado con los IMAO. ${K8('1062–1063')}</li>
    <li>El fentanilo tiene un inicio de acción rápido, una duración breve y una extensión limitada. ${K8(1063)} La morfina tarda más en actuar, su efecto dura 6–24 h, asciende hasta el tronco encefálico y puede causar depresión respiratoria tardía. ${K8(1063)}</li>
  </ul>
  <div data-viz="tamam" data-modul="agri" data-bolum="03a"></div>
  <nav class="ders-gec" aria-label="Entre lecciones">
    <a href="#/dersler/agri/02b">← Trayectorias de la muerte, control de síntomas al final de la vida, retirada del soporte vital y cuidados paliativos pediátricos</a>
    <a href="#/dersler/agri/03b">Siguiente: Pautas epidurales continuas/PCEA, conversión equianalgésica en la tolerancia a opioides, seguridad en la AOS y Servicio de Dolor Agudo (SDA) →</a>
  </nav>
</section>`
  };

  const soru = (no, kok, kaynak, onermeler) => ({ no, kok, kaynak, kagit: 'Paper B · Dolor', onermeler });

  VERI.sorular['ag03a-1'] = soru(1, 'Sobre la cronificación del dolor posoperatorio agudo y la analgesia preventiva:', 'K8 C2 B81 · Sensibilización y analgesia preventiva', [
    { t: 'Se ha demostrado de forma concluyente que el dolor agudo mal controlado causa dolor posoperatorio crónico.', d: false, n: 'Falso. La intensidad del dolor agudo es un determinante importante, pero no se ha establecido una relación causal definitiva [[K8 C2 s. 1056]].' },
    { t: 'Un estímulo nocivo puede provocar en una hora la expresión de nuevos genes en el asta dorsal.', d: true, n: 'Verdadero. Este cambio basta para modificar la conducta de dolor en el mismo periodo [[K8 C2 s. 1055]].' },
    { t: 'La definición de analgesia preventiva exige que el tratamiento haya empezado antes de la incisión quirúrgica.', d: false, n: 'Falso. Incluye las pautas dirigidas a controlar la sensibilización administradas en cualquier momento del periodo perioperatorio [[K8 C2 s. 1057]].' },
    { t: 'Una dosis única de analgésico antes de la incisión no reduce la conducta de dolor más allá de la duración de acción esperada del fármaco.', d: true, n: 'Verdadero. Cuando cesa el bloqueo aferente, la lesión quirúrgica puede reiniciar la sensibilización central [[K8 C2 s. 1057]].' },
    { t: 'En la sensibilización periférica sube el umbral de activación del nociceptor.', d: false, n: 'Falso. El umbral baja; aumentan la descarga provocada por el estímulo y la espontánea [[K8 C2 s. 1055]].' }
  ]);

  VERI.sorular['ag03a-2'] = soru(2, 'Sobre la analgesia intravenosa controlada por el paciente y los analgésicos no opioides:', 'K8 C2 B81 · PCA y no opioides', [
    { t: 'Con la PCA i.v. el consumo de opioides y el prurito son mayores que con el opioide PRN.', d: true, n: 'Verdadero. La analgesia y la satisfacción también son mejores; no se halló diferencia en la frecuencia global de eventos adversos [[K8 C2 s. 1059]].' },
    { t: 'En el adulto sin tratamiento opioide previo, añadir una perfusión basal nocturna mejora el patrón de sueño.', d: false, n: 'Falso. No mejoran el sueño, la analgesia ni la recuperación; aumentan la dosis de opioide y los eventos respiratorios [[K8 C2 s. 1059]].' },
    { t: 'Un NNT menor significa una eficacia analgésica mayor.', d: true, n: 'Verdadero. Este NNT es el número de pacientes que hay que tratar para lograr una reducción del dolor superior al 50% [[K8 C2 s. 1060]].' },
    { t: 'Los AINE añadidos a la PCA i.v. con opioide reducen las náuseas, los vómitos y la sedación causados por el opioide.', d: true, n: 'Verdadero. Todas las pautas no opioides redujeron el consumo de morfina, pero solo los AINE redujeron estos efectos adversos [[K8 C2 s. 1060]].' },
    { t: 'En la cirugía laparoscópica, el uso de gabapentinoides se asocia con tasas más altas de depresión respiratoria.', d: true, n: 'Verdadero. En los estudios con bajo riesgo de sesgo, el ahorro de opioides también es mínimo [[K8 C2 s. 1062]].' }
  ]);

  VERI.sorular['ag03a-3'] = soru(3, 'Sobre los opioides neuroaxiales y los coadyuvantes analgésicos:', 'K8 C2 B81 · Opioide neuroaxial, ketamina y tramadol', [
    { t: 'El efecto analgésico de la morfina intratecal comienza más tarde que el del fentanilo.', d: true, n: 'Verdadero. Los opioides hidrófilos actúan a los 30–60 minutos y los lipófilos a los 5–10 [[K8 C2 s. 1063]].' },
    { t: 'La ketamina racémica puede administrarse con seguridad por vía intratecal para ahorrar opioides.', d: false, n: 'Falso. Las mezclas racémicas son neurotóxicas; se desaconseja de forma tajante su uso neuroaxial [[K8 C2 s. 1062]].' },
    { t: 'El tramadol está contraindicado en el paciente que recibe un inhibidor de la monoaminooxidasa.', d: true, n: 'Verdadero. También se usa con precaución si hay antecedentes de convulsiones o aumento de la presión intracraneal [[K8 C2 s. 1063]].' },
    { t: 'Tras la morfina neuroaxial, la depresión respiratoria aparece solo en las primeras 6 horas.', d: false, n: 'Falso. Con los opioides hidrófilos puede haber depresión respiratoria precoz (antes de 6 horas) y tardía (después de 6 horas) [[K8 C2 s. 1063]].' },
    { t: 'Diluir el bolo de fentanilo epidural en al menos 10 mL de suero salino sin conservantes prolonga la duración de la analgesia.', d: true, n: 'Verdadero. El inicio también se acelera; la causa probable es una mayor extensión y difusión iniciales [[K8 C2 s. 1063]].' }
  ]);
})();
