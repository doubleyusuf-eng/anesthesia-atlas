VERI.sorular = VERI.sorular || {};
(function () {
  'use strict';

  const L02 = (s) => `[[L02 s. ${s}]]`;
  const sekil = (id, baslik, alt = '') =>
    `<div class="viz"><div class="viz-head"><h3>${baslik}</h3></div><div data-viz="lt02_${id}"></div><p class="viz-cap" aria-live="polite"></p>${alt ? `<p class="viz-foot">${alt}</p>` : ''}</div>`;
  const oneri = (n, ad, duzey, icerik) =>
    `<div class="card lt02-oneri" id="lt02-oneri-${n}"><h3>Grupo de recomendaciones ${n} · ${ad}</h3><small>${duzey}</small>${icerik}</div>`;

  const NAV = [
    ['kunye', 'Fuente y diferencias'],
    ['tani', 'Momento del RCE y diagnóstico'],
    ['hemodinami', 'Coronariografía, PAM y esteroides'],
    ['sicaklik', 'Temperatura, crisis, UCI'],
    ['prognoz', 'Pronóstico multimodal'],
    ['uzun', 'Rehabilitación, genética, donación'],
    ['p1', 'Part I'],
    ['p2', 'Part II'],
    ['ozet', 'Resumen']
  ];

  SAYFALAR['dersler/literatur/02'] = {
    grup: 'dersler',
    eyebrow: 'Literatura actual · ERC–ESICM · 2025',
    baslik: 'ERC–ESICM 2025: cuidados tras la parada cardiaca',
    lede: `La guía conjunta de 2025 del ERC y la ESICM sobre cuidados tras la parada cardiaca define, en los casos sin elevación del ST, el enfoque de TC corporal total precoz y coronariografía diferida; el objetivo de PAM >60–65 mmHg; la prevención de la fiebre (≤37,5 °C) durante 36–72 h; el pronóstico neurológico multimodal con GCS-M <6 y marcadores favorables; y el seguimiento rehabilitador a los 3 meses. ${L02('1–9')}`,
    html: `
<nav class="wrap ders-nav" aria-label="En esta lección">${NAV.map(([id, ad], i) => `<button type="button" data-scroll="lt02-${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="lt02-kunye">
  <h2>Ficha de la guía, método y diferencias con 2021</h2>
  <div class="card lt02-kunye">
    <h3>Ficha de la fuente y método de evaluación de la evidencia</h3>
    <p>Esta guía fue publicada simultáneamente en <em>Resuscitation</em> 215 (Suppl 1): 110809 y en <em>Intensive Care Medicine</em> por el Grupo de Redacción conjunto de Cuidados Posreanimación, de 14 miembros, del Consejo Europeo de Resucitación (ERC) y la Sociedad Europea de Medicina Intensiva (ESICM), con Jerry P. Nolan y Claudio Sandroni; abarca a todos los adultos con RCE mantenido (los niños se tratan en la guía de soporte vital pediátrico del ERC). ${L02('1–3')}</p>
    <p>Como método, solo las revisiones sistemáticas CoSTR 2025 del ILCOR realizadas con metodología GRADE se transformaron en recomendaciones de tratamiento nuevas o modificadas, con indicación de la fuerza de la recomendación (<strong>fuerte</strong> / <strong>débil</strong>) y de la certeza de la evidencia (<strong>alta</strong> / <strong>moderada</strong> / <strong>baja</strong> / <strong>muy baja</strong>); en los temas sin recomendación del ILCOR se recurrió al consenso unánime del grupo de redacción y a las <em>declaraciones de buena práctica</em>. ${L02('2–4')}</p>
    <p><strong>Principales cambios respecto a 2021 (Tabla 1):</strong> (1) prioridad de la TC corporal total en los casos sin elevación del ST y aplazamiento de la coronariografía si no hay alta sospecha de oclusión; (2) advertencias sobre el error de la SpO₂ en piel oscura y sobre la hipocapnia en la hipotermia; (3) fijación del objetivo de PAM en <strong>&gt;60–65 mmHg</strong>; (4) incorporación de un apartado sobre arritmias tras el RCE; (5) prueba de despertar en la mioclonía con EEG benigno; (6) <strong>control de la temperatura (prevención de la fiebre ≤37,5 °C)</strong> en lugar de «temperatura objetivo» y evitación del BNM sistemático; (7) <strong>marcadores de buen resultado</strong> en el pronóstico neurológico, momento de la TC y los PESS, y umbral de entrada de <strong>GCS-M &lt;6</strong>; (8) rehabilitación estructurada en UCI y a los 3 meses, apoyo a los cosupervivientes, estudio de la parada inexplicada y registro de la donación de órganos. ${L02('3, 30')}</p>
  </div>

  <div class="card lt02-fark">
    <h3>Diferencia con el libro (Reanimación 02c · K7/AHA 2020 frente a ERC–ESICM 2025)</h3>
    <p>Los fundamentos de los cuidados posparada descritos en el libro se explican en la lección <a href="#/dersler/resus/02c">Reanimación 02c</a>; a continuación se exponen los cinco puntos principales en que la guía ERC–ESICM 2025 se aparta del libro:</p>
    <ul>
      <li><strong>Prevención de la fiebre ≤37,5 °C en lugar de hipotermia activa a 32–36 °C:</strong> <a href="#/dersler/resus/02c">Reanimación 02c</a>, basada en el esquema de 2020, plantea un enfriamiento activo a 32–36 °C durante ≥24 h, mientras que la guía de 2025 (tras TTM2) recomienda, en lugar de la hipotermia sistemática, la <strong>prevención activa de la fiebre a ≤37,5 °C durante 36–72 h</strong> (no se calienta al paciente que está espontáneamente a 32–36 °C; recomendación fuerte en contra del uso sistemático de líquido i.v. frío en el medio extrahospitalario). ${L02('3, 7, 18')}</li>
      <li><strong>SpO₂, PAM y momento de la coronariografía:</strong> el libro indica una SpO₂ de 92–98% y una PAM &gt;65 mmHg; la guía de 2025 (tras BOX y COACT/TOMAHAWK) recomienda una <strong>SpO₂ de 94–98%</strong> (con especial precaución en personas de piel oscura), una <strong>PAM &gt;60–65 mmHg</strong>, una <strong>coronariografía diferida</strong> y no urgente si no hay elevación del ST, y una <strong>TC corporal total</strong> prioritaria. ${L02('3–4, 6, 10–14')}</li>
      <li><strong>Criterio de entrada al algoritmo pronóstico (GCS-M &lt;6) y 4 marcadores favorables:</strong> el libro solo menciona de forma general la TC cerebral y la monitorización del EEG; la guía ERC–ESICM de 2025 amplía el umbral de entrada de GCS-M ≤3 de 2021 a <strong>GCS-M &lt;6</strong> e incorpora por primera vez al algoritmo (Fig. 5), junto a los ≥2 marcadores desfavorables, los <strong>4 marcadores favorables de recuperación</strong> (GCS-M 4–5, EEG continuo normal, ENE ≤17 µg/L, ausencia de restricción de la difusión en la RM de los días 2–7). ${L02('3, 8–9, 29–30')}</li>
      <li><strong>Rechazo de los antibióticos, los esteroides, la profilaxis de crisis y el BNM sistemáticos:</strong> la guía no recomienda el uso sistemático de antibióticos profilácticos, esteroides, profilaxis de crisis, antiarrítmicos tras el RCE ni BNM; define la prueba de despertar en la mioclonía con EEG benigno. ${L02('6–7, 15, 19')}</li>
      <li><strong>Rehabilitación, parada inexplicada y donación de órganos:</strong> el diario de UCI y la movilización precoz, el seguimiento dentro de los 3 meses que incluye también a los cosupervivientes, las pruebas genéticas, de RM cardiaca y de bloqueo de canales de Na⁺ en la parada inexplicada, y la donación de órganos DME/DMC figuran como apartados obligatorios que no están en el libro. ${L02('3, 8–9')}</li>
    </ul>
  </div>

  <ul>
    <li><strong>Circulación.</strong> Ante una elevación persistente del ST o una alta sospecha de oclusión, la coronariografía urgente es prioritaria. El objetivo de PAM es >60–65 mmHg. ${L02('3–6')}</li>
    <li><strong>Cuidados intensivos y seguimiento.</strong> Evite la fiebre en el coma durante 36–72 h. En el pronóstico, valore los marcadores favorables y desfavorables. Cite al paciente y a sus allegados a una revisión en los tres meses siguientes al alta. ${L02('3, 7–9')}</li>
  </ul>
  ${sekil('yenilik', 'Medición fiable de la SpO₂ con sonda en el dedo', `Antes de titular el oxígeno, evalúe la fiabilidad de la medición. ${L02('3–4')}`)}
</section>

<section class="wrap blk ders-sec" id="lt02-tani">
  <h2>Valoración urgente tras el RCE, estrategia diagnóstica y oxigenación–ventilación</h2>
  <p class="intro">En el síndrome posparada cardiaca (SPPC), la lesión cerebral hipóxico-isquémica (LCHI) y la respuesta sistémica de isquemia–reperfusión se desarrollan en cuatro fases; en cuanto se logra el RCE, asegurar la vía aérea, una oxigenación controlada y la normocapnia, y detectar con rapidez si la causa subyacente es cardiaca o no cardiaca, evita la lesión cerebral secundaria. ${L02('4–5, 10–11')}</p>

  <p>En la fisiopatología del SPPC, durante la fase de <em>ausencia de flujo</em> el cese del flujo sanguíneo cerebral agota rápidamente el ATP, las bombas Na⁺/K⁺ fallan y se acumula calcio intracelular; en la reperfusión tras el RCE, la liberación de glutamato, la activación de proteasas y fosfolipasas, la tormenta de citocinas inflamatorias y la activación de la cascada de coagulación provocan daño neuronal secundario y lesión multiorgánica. ${L02('10')} El ILCOR divide este proceso en cuatro fases superpuestas: despolarización isquémica, repolarización de reperfusión, desregulación y recuperación/reparación; la gravedad del SPPC aumenta cuanto más se prolongan los periodos sin flujo y con flujo reducido; la LCHI es la causa más frecuente de muerte hospitalaria, y la mayoría de las muertes tardías se deben a la retirada del tratamiento (RSV) tras un pronóstico multimodal desfavorable. ${L02('10')}</p>

  <ul>
    <li><strong>En el momento del RCE.</strong> Apoye la vía aérea y la ventilación. Confirme la intubación con capnografía de onda. Valore la circulación con ECG, acceso vascular y monitorización de la presión arterial. ${L02('4–5')}</li>
    <li><strong>En la UCI.</strong> Evite la fiebre y la hipotensión. Guíe el tratamiento con ecocardiografía, EEG y exploración clínica. ${L02('5–7')}</li>
  </ul>
  ${sekil('tani', 'Orden de la coronariografía y la TC al investigar la causa de la parada', `Una elevación persistente del ST o una alta sospecha de oclusión coronaria aguda son indicación de coronariografía (CAG) urgente. Siga la rama que corresponda al caso elegido. ${L02('4–5, 10')}`)}

  ${oneri(1, 'Diagnóstico de la causa de la parada y cribado de complicaciones', 'Consenso ERC–ESICM · Datos de TC en las primeras 6 horas desde la llegada al hospital', `<ul>
    <li><strong>Elevación del ST o alta sospecha de oclusión coronaria:</strong> si en el ECG hay una elevación evidente del ST o hay otros indicios que hagan sospechar seriamente una oclusión coronaria (p. ej., inestabilidad hemodinámica y/o eléctrica), dé prioridad a la coronariografía urgente; si la angiografía no muestra una lesión culpable, realice una TC de cabeza a pelvis (incluida la angio-TC pulmonar [ATCP]). ${L02('3–4, 10')}</li>
    <li><strong>Hallazgos no cardiacos o ausencia de elevación del ST:</strong> si hay hallazgos previos a la parada que sugieren una causa no cardiaca (cefalea, crisis/déficit neurológico, disnea/hipoxemia en una enfermedad respiratoria, dolor abdominal), o si en el paciente en coma no hay elevación del ST ni signos cardiacos claros, realice una <strong>TC corporal total bifásica (cabeza, cuello, tórax, abdomen, pelvis + ATCP)</strong>, tanto para detectar causas extracardiacas como TEP/hemorragia/disección (alrededor de 1/3 de las PCEH en adultos) como lesiones costales, neumotórax y lesiones orgánicas causadas por la RCP (5–22%) (la TC precoz sistemática aumentó la tasa de diagnóstico del 75% al 92% y redujo el tiempo de 14 h a 3 h). ${L02('3–4, 10')}</li>
    <li><strong>Centros de parada cardiaca (CPC):</strong> se debe considerar trasladar a un centro de parada cardiaca, según los protocolos locales y las redes regionales de parada, a los pacientes adultos con PCEH de causa no traumática; los sistemas sanitarios deben establecer protocolos locales para crear y mantener una red de parada cardiaca. ${L02('9')}</li>
  </ul>`)}

  ${oneri(2, 'Objetivos de vía aérea, oxigenación y ventilación tras el RCE', 'Recomendaciones fuertes/débiles del ILCOR y declaraciones de buena práctica', `<ul>
    <li><strong>Vía aérea e intubación:</strong> los pacientes que siguen en coma tras el RCE o que necesitan sedación/VM, si no se hizo durante la RCP, deben someterse a intubación traqueal a cargo de profesionales experimentados con una alta tasa de éxito, y la posición del tubo debe confirmarse de forma continua con <strong>capnografía de onda</strong> (si no hay una persona experimentada, se mantiene el DSG o la técnica básica hasta su llegada). ${L02('4, 10')} En la intubación con fármacos se aplican los principios del manejo de la vía aérea en el paciente crítico (sedante a dosis baja que evite la hipotensión profunda + analgésico + BNM de acción rápida); en quienes despiertan de inmediato tras una parada breve y respiran con normalidad, solo se da O₂ con mascarilla si la SpO₂ es &lt;94%. ${L02('4, 10')}</li>
    <li><strong>Objetivos de oxigenación:</strong> inmediatamente tras el RCE, hasta medir una SpO₂ o una PaO₂ fiables, administre una <strong>FiO₂ del 100% (máxima)</strong>; en cuanto se midan, titule la FiO₂ para lograr una <strong>SpO₂ de 94–98%</strong> o una <strong>PaO₂ de 10–13 kPa (75–100 mmHg)</strong> (O₂ al 100%: <em>extrahospitalario fuerte/moderada, intrahospitalario fuerte/baja</em>; rango objetivo: <em>declaración de buena práctica</em>; prevención de la hipoxemia [PaO₂ &lt;8 kPa / 60 mmHg]: <em>fuerte/muy baja</em>; prevención de la hiperoxemia: <em>débil/baja</em>; tenga en cuenta que en personas de piel oscura la pulsioximetría puede sobreestimar la SpO₂: <em>declaración de buena práctica</em>; el flujo bajo deteriora la calidad de la señal). ${L02('3–4, 11')}</li>
    <li><strong>Objetivos de ventilación:</strong> en la ventilación mecánica, vigile la gasometría arterial y el ETCO₂; busque la <strong>normocapnia (PaCO₂ 4,7–6,0 kPa / ~35–45 mmHg)</strong>. ${L02('3–4, 11')} Como en la hipotermia terapéutica o accidental es frecuente que aparezca <strong>hipocapnia</strong>, controle la PaCO₂ con frecuencia y use de forma coherente el método de gasometría con o sin corrección por temperatura; en la ventilación protectora pulmonar, busque un volumen corriente de <strong>6–8 mL/kg de peso corporal ideal</strong>. ${L02('3–4, 11')}</li>
  </ul>`)}
</section>

<section class="wrap blk ders-sec" id="lt02-hemodinami">
  <h2>Reperfusión coronaria, hemodinámica (Fig. 3), SCM y arritmias tras el RCE</h2>
  <p class="intro">Tras los estudios COACT y TOMAHAWK, en los pacientes con PCEH sin elevación del ST se aplaza la coronariografía urgente; el estudio BOX, por su parte, respalda un objetivo de PAM &gt;60–65 mmHg en lugar de una PAM alta sistemática, la prioridad de la noradrenalina y la recomendación de evitar el uso sistemático de esteroides. ${L02('3, 6, 12–15')}</p>

  <ul>
    <li><strong>Intercambio gaseoso.</strong> Se buscan una SpO₂ de 94–98%, una PaO₂ de 10–13 kPa y una PaCO₂ de 4,7–6,0 kPa. ${L02('4, 6')}</li>
    <li><strong>Perfusión.</strong> Se vigilan conjuntamente la PAM >60–65 mmHg, la diuresis >0,5 mL/kg/h y la evolución del lactato. Ante una arritmia, busque isquemia y alteraciones electrolíticas. ${L02('6, 14–15')}</li>
  </ul>
  ${sekil('hemodinami', 'Volumen corriente según el peso corporal ideal', `Las dos líneas marcan los límites de 6 y 8 mL/kg. Modifique el peso ideal del paciente de ejemplo para leer el rango de volumen. ${L02('4, 6')}`)}

  ${oneri(3, 'Estrategia de reperfusión coronaria', 'Recomendación débil del ILCOR (certeza baja) y consenso ERC–ESICM', `<ul>
    <li><strong>RCE con elevación del ST:</strong> en los adultos con RCE, causa cardiaca presumible y elevación persistente del ST en el ECG, se debe realizar una valoración urgente en el laboratorio de cateterismo cardiaco (y, si es necesario, una ICP primaria). ${L02('4')}</li>
    <li><strong>PCEH sin elevación del ST:</strong> si no hay elevación del ST en el ECG, se debe aplazar la valoración con cateterismo, salvo que el cuadro clínico (p. ej., isquemia recurrente/refractaria o shock) indique con claridad una alta probabilidad de oclusión coronaria aguda (los ECA COACT y TOMAHAWK mostraron que la coronariografía sistemática precoz no es superior a una estrategia diferida; ILCOR: sin elevación del ST, la coronariografía precoz o diferida es razonable, <em>recomendación débil, certeza baja</em>). ${L02('3–4, 12')}</li>
  </ul>`)}

  ${oneri(4, 'Monitorización hemodinámica, vasopresores, esteroides, potasio, SCM y arritmias', 'Recomendaciones ERC–ESICM · Recomendación débil del ILCOR y declaraciones de buena práctica', `<ul>
    <li><strong>Monitorización y objetivo de PAM:</strong> a todos los pacientes se les debe colocar un <strong>catéter arterial</strong> para la monitorización continua de la presión arterial, se debe considerar la monitorización del gasto cardiaco en los hemodinámicamente inestables y se debe realizar una <strong>ecocardiografía</strong> lo antes posible para detectar la patología subyacente y la disfunción miocárdica. ${L02('6, 14')} Busque una <strong>PAM &gt;60–65 mmHg</strong> evitando la hipotensión (el estudio BOX no halló diferencia de supervivencia entre PAM alta y baja; Fig. 3: lactato descendente y diuresis &gt;0,5 mL/kg/h). ${L02('3, 6, 14')}</li>
    <li><strong>Líquidos, vasopresores e inotrópicos:</strong> si hay hipovolemia, logre la normovolemia con cristaloides de forma controlada (la LRA aparece con una frecuencia del 34–52% y en un subestudio de BOX 77/759 [10,1%] pacientes necesitaron TRR continua; una PAM &lt;70 mmHg se asoció a una mayor incidencia de LRA); como vasopresor de primera línea use <strong>noradrenalina</strong> (si no hay acceso central, puede administrarse con seguridad diluida a 8–40 µg/mL por vía i.v. periférica; en el subgrupo con shock cardiogénico no se prefiere la dopamina porque aumentó la mortalidad a los 28 días) y, en la disfunción miocárdica, <strong>dobutamina</strong> cuando sea necesario una vez corregida la PAM (en el estudio NEUROPROTECT, una PAM alta + dobutamina no aumentó el daño miocárdico, pero tampoco redujo el daño neurológico; el estudio BOX tampoco halló diferencia adicional de arritmias entre los distintos objetivos de PAM). ${L02('6, 14–15')}</li>
    <li><strong>Esteroides y electrolitos:</strong> tras la parada cardiaca <strong>no administre esteroides</strong> de forma sistemática (a pesar de la mejoría de los dos primeros estudios pequeños de PCIH, el tercer estudio, que dio esteroides solo tras el RCE, un metaanálisis de datos individuales de 869 pacientes y el estudio CORTICA de 184 pacientes no hallaron diferencias en la supervivencia a los 30–90 días, la calidad de vida EQ-5D-5L ni la hemodinámica, y se emitió una <em>recomendación débil, certeza baja–moderada, en contra del uso sistemático de vasopresina+esteroide</em>). ${L02('6, 15')} Para prevenir la arritmia ventricular, evite la hipopotasemia y la hiperpotasemia; mantenga el potasio sérico en el intervalo de <strong>4,0–4,5 mmol/L</strong> (mejor práctica basada en datos observacionales; insulina+glucosa i.v. en la parada por hiperpotasemia aguda: <em>débil/muy baja</em>). ${L02('6, 15')}</li>
    <li><strong>Soporte circulatorio mecánico (SCM):</strong> no se recomienda el SCM precoz sistemático (en los datos agrupados de 14 ECA y en un metaanálisis de datos individuales de 9 ECA no hubo diferencias de mortalidad y aumentó el riesgo de hemorragia mayor); solo en pacientes seleccionados con shock por insuficiencia ventricular izquierda resistente a líquidos, inotrópicos y vasoactivos (p. ej., <strong>GCS ≥8 al llegar, IAMCEST y &lt;10 min de duración de la parada</strong>) o en pacientes con SCA y TV/FV recurrentes pese al tratamiento óptimo, puede considerarse el BCIA, el DAVI o la ECMO VA (contra el uso sistemático: <em>débil/baja</em>; puede considerarse en pacientes seleccionados: <em>débil/baja</em>; vigilancia estrecha de las complicaciones: <em>declaración de buena práctica</em>). ${L02('6, 15')}</li>
    <li><strong>Arritmias tras el RCE:</strong> si aparece una arritmia inmediatamente tras el RCE, siga el algoritmo de periparada de las guías de SVA del adulto del ERC de 2025 (<a href="#/dersler/literatur/01">Lección 01</a>) y corrija causas como la oclusión coronaria o las alteraciones electrolíticas; en los pacientes <strong>sin</strong> arritmia tras el RCE, no administre profilaxis antiarrítmica sistemática. ${L02('6')}</li>
  </ul>`)}
</section>

<section class="wrap blk ders-sec" id="lt02-sicaklik">
  <h2>Control de las crisis, control de la temperatura (≤37,5 °C) y cuidados intensivos generales</h2>
  <p class="intro">Tras el estudio TTM2, la guía de 2025 elige el término <strong>control de la temperatura</strong> en lugar de «manejo con temperatura objetivo» y recomienda en los pacientes comatosos la prevención activa de la fiebre a ≤37,5 °C durante 36–72 h; en la mioclonía, si hay un fondo de EEG benigno, pide una prueba de despertar en lugar de una decisión precoz. ${L02('3, 7, 18–19')}</p>

  <ul>
    <li><strong>Prevención de la fiebre.</strong> En el paciente en coma, el objetivo es ≤37,5 °C y la duración recomendada es de 36–72 h. No caliente de forma activa a quien está espontáneamente a 32–36 °C tras el RCE para alcanzar la normotermia. ${L02('7')}</li>
    <li><strong>Crisis y mioclonía.</strong> Vigile las crisis con EEG. Las opciones de primera elección, añadidas al sedante, son levetiracetam o valproato sódico. En la mioclonía con fondo de EEG benigno, realice una prueba de despertar al cabo de unos días. ${L02('6–7')}</li>
  </ul>
  ${sekil('sicaklik', 'Control de la temperatura por métodos de superficie y retroalimentación', `El dispositivo vigila de forma continua la temperatura central y ajusta el intercambio de calor a través de la superficie. ${L02('7, 18–19')}`)}

  ${oneri(5, 'Control de las crisis y la mioclonía', 'Actualización del ILCOR y consenso ERC–ESICM', `<ul>
    <li><strong>EEG y tratamiento de primera línea:</strong> en los pacientes con convulsiones clínicas, use el <strong>EEG</strong> para reconocer las crisis electrográficas y vigilar la respuesta al tratamiento. ${L02('6')} En el tratamiento de las crisis tras la parada, use como antiepiléptico de primera línea, además de los sedantes, <strong>levetiracetam</strong> o <strong>valproato sódico</strong>. ${L02('7')} Trate las crisis clínicas y electrográficas (<em>declaración de buena práctica</em>); trate también los patrones rítmicos/periódicos del EEG del continuo ictal–interictal (<em>débil/baja</em>). ${L02('16')}</li>
    <li><strong>Prohibición de la profilaxis y prueba de despertar:</strong> en los pacientes tras una parada cardiaca <strong>no aplique profilaxis sistemática de crisis</strong> (<em>recomendación débil, certeza muy baja</em>). ${L02('7')} En los pacientes con mioclonía pero con un <strong>trazado de fondo benigno en el EEG</strong> (continuo/reactivo y de voltaje normal), realice una <strong>prueba de despertar</strong> varios días después de la parada. ${L02('3, 7')}</li>
  </ul>`)}

  ${oneri(6, 'Control de la temperatura y fármacos neuroprotectores', 'Recomendaciones débiles/fuertes del ILCOR y declaraciones de buena práctica', `<ul>
    <li><strong>Prevención activa de la fiebre (≤37,5 °C):</strong> en los pacientes que siguen en coma tras el RCE se recomienda la prevención activa de la fiebre con un objetivo de <strong>≤37,5 °C</strong> (<em>recomendación débil, certeza baja</em>); la prevención de la fiebre debe mantenerse durante <strong>36–72 h</strong> (<em>declaración de buena práctica</em>; el estudio STEPCARE sigue en curso). ${L02('7, 18')}</li>
    <li><strong>Hipotermia leve, líquidos fríos y dispositivos:</strong> los pacientes comatosos con hipotermia leve (32–36 °C) tras el RCE <strong>no deben ser calentados de forma activa</strong> para lograr la normotermia (<em>declaración de buena práctica</em>). No se recomienda el uso sistemático de la infusión de grandes volúmenes de <strong>líquido i.v. frío</strong> inmediatamente tras el RCE extrahospitalario (<em>recomendación fuerte, certeza moderada</em>). Para el control de la temperatura se recomienda usar métodos de superficie o endovasculares (<em>débil/baja</em>) y un dispositivo con <strong>retroalimentación</strong> y monitorización continua de la temperatura (<em>declaración de buena práctica</em>). ${L02('7, 18')}</li>
    <li><strong>Fármacos neuroprotectores:</strong> en los supervivientes comatosos de una parada (44 ECA, n=5640, con tiopental, xenón, eritropoyetina, magnesio, etc.) no hay evidencia suficiente para recomendar un fármaco neuroprotector concreto (<em>recomendación débil, certeza baja–muy baja</em>). ${L02('7, 19')}</li>
  </ul>`)}

  ${oneri(7, 'Manejo general en cuidados intensivos', 'Recomendaciones débiles del ILCOR y estándares ERC–ESICM', `<ul>
    <li><strong>Antibióticos, sedación y BNM:</strong> tras el RCE no use <strong>antibióticos profilácticos</strong> de forma sistemática (<em>recomendación débil, certeza baja</em>); no obstante, mantenga un umbral bajo para iniciar antibióticos si se sospecha neumonía. ${L02('7, 19')} En los pacientes con ventilación mecánica, utilice <strong>sedantes de acción corta</strong> (con monitorización mediante la escala RASS) y <strong>interrumpa la sedación a diario</strong> para que no interfiera en la valoración neurológica. En el paciente comatoso <strong>no se recomienda el uso sistemático de BNM</strong>; solo puede considerarse en la hipoxemia crítica/SDRA o para reducir el artefacto en el registro de los PESS. ${L02('3, 7, 19')}</li>
    <li><strong>Nutrición, úlcera, coagulación y glucosa:</strong> mantenga a los pacientes con la <strong>cabecera elevada 30°</strong>; comience la nutrición gástrica (trófica) a velocidad baja y auméntela según la tolerancia; dé <strong>profilaxis de la úlcera de estrés</strong>, en especial a quienes tengan coagulopatía, por el alto riesgo de úlcera del tracto digestivo superior y por el uso de anticoagulantes/antiagregantes; individualice la anticoagulación y aplique sin cambios el protocolo estándar de <strong>manejo de la glucosa</strong> en la UCI (<em>recomendación débil, certeza moderada</em>). ${L02('7, 20')}</li>
  </ul>`)}
</section>

<section class="wrap blk ders-sec" id="lt02-prognoz">
  <h2>Algoritmo de pronóstico neurológico multimodal (Fig. 4–5)</h2>
  <p class="intro">Ninguna prueba aislada es 100% segura; el algoritmo de 2025 (Fig. 5), en el paciente comatoso con puntuación motora de la GCS &lt;6 (M ≤5) pasadas ≥72 h, primero descarta la sedación y los factores de confusión metabólicos y después sopesa conjuntamente los ≥2 marcadores desfavorables y los 4 marcadores favorables de recuperación. ${L02('7–9, 29–30')}</p>

  <ul>
    <li><strong>Marcadores desfavorables.</strong> Se valoran la ausencia de reflejos pupilar y corneal bilaterales a las ≥72 h, la ausencia bilateral de N20 a las ≥24 h, la supresión o el patrón brote-supresión del EEG a las &gt;24 h, una ENE >60 µg/L a las 48 o 72 h, un estado mioclónico en las primeras 72 h o una lesión anóxica extensa en las imágenes. ${L02('9')}</li>
    <li><strong>Marcadores favorables.</strong> Apoyan un buen resultado un GCS-M de 4–5, un EEG continuo de voltaje normal o una ENE ≤17 µg/L en las primeras 72 h, o la ausencia de cambios de difusión en la RM de los días 2–7. ${L02('9')}</li>
  </ul>
  ${sekil('prognoz', '¿Cómo se predice el resultado neurológico en el coma?', `Aplique el árbol de decisión una vez transcurridas ≥72 h desde el RCE si se han descartado los factores de confusión y la puntuación motora de la GCS es ≤5. ${L02('8–9, 29–30')}`)}

  ${oneri(8, 'Exploración multimodal, neurofisiología, biomarcadores y neuroimagen', 'Recomendaciones fuertes/débiles del ILCOR y criterios de la Figura 5 de ERC–ESICM', `<ul>
    <li><strong>Exploración clínica y descarte de los factores de confusión:</strong> realice una exploración neurológica a diario; antes de la valoración, descarte los efectos de sedantes, opioides y BNM (espere <strong>≥5 semividas de eliminación</strong> del fármaco de semivida más larga; incluso con propofol, en la mayoría de los casos ≥24 h y más en la insuficiencia orgánica; si es necesario, considere administrar un antídoto y tenga en cuenta el riesgo de crisis si usa flumazenilo; además, deben descartarse hipotermia, shock, hipoglucemia y sepsis). ${L02('7, 9, 30')} Como ninguna prueba aislada tiene la especificidad necesaria para excluir un falso positivo, el pronóstico se establece siempre de forma multimodal (<em>fuerte/muy baja</em>). ${L02('7, 22')} En el paciente que no está despierto a las ≥72 h (<strong>GCS-M &lt;6</strong>), se registran la ausencia bilateral del <strong>reflejo fotomotor (RFM)</strong> (si es posible con pupilómetro), la ausencia bilateral del <strong>reflejo corneal</strong> y la mioclonía a las ≤96 h / en especial el <strong>estado mioclónico</strong> a las ≤72 h (continuo y generalizado durante ≥30 min); para el RFM, el reflejo corneal, la mioclonía y el registro de EEG en la mioclonía, el nivel es <em>débil/muy bajo</em>. ${L02('7–9, 22')}</li>
    <li><strong>Neurofisiología (EEG y PESS):</strong> realice un EEG (de rutina o continuo) desde el día 1 tras el RCE (para las crisis y el pronóstico). Son marcadores de mal pronóstico, según la terminología de la ACNS, un <strong>EEG con patrón altamente maligno</strong> a las <strong>&gt;24 h</strong> (fondo suprimido ± descargas periódicas o patrón brote-supresión; alta especificidad en 845 pacientes de TTM2) y la <strong>ausencia bilateral de la onda N20 en los PESS a las ≥24 h</strong> (Fig. 7: en la estimulación del nervio mediano, ausencia bilateral de las respuestas corticales contralaterales N20/P25 con conservación de Erb/EP, N13 cervical y P14/N18 cervicomedular; considere el BNM para eliminar el artefacto muscular y mejorar la legibilidad); use la clasificación de la ACNS en lugar del término «estado epiléptico». Para la supresión/patrón brote-supresión y la ausencia de N20 a las 24 h en el paciente sin sedación, el nivel es <em>débil/muy bajo</em>; la ausencia de reactividad del EEG no se usa de forma aislada (<em>débil/muy baja</em>). ${L02('7–9, 23, 25–26, 30')}</li>
    <li><strong>Biomarcadores (ENE frente a los no recomendados):</strong> para predecir un mal pronóstico, mida la <strong>ENE seriada a las 24, 48 y 72 h</strong>: una <strong>ENE &gt;60 µg/L</strong> a las 48 y/o 72 h (y una tendencia ascendente de 24 a 48/72 h) indica mal pronóstico con una especificidad del 94–100% (ILCOR: ENE en las 72 h, junto con otras pruebas, <em>débil/muy baja</em>) (en un subestudio de TTM se hallaron umbrales de 48 µg/L a las 48 h y de 38 µg/L a las 72 h con un 2% de falsos positivos; en un estudio de validación de 660 pacientes, en los pacientes con M≤3 una ENE &gt;60 µg/L dio una especificidad del 100%). ${L02('8–9, 25–27')} Como los eritrocitos contienen ENE y la semivida de la hemoglobina libre (~2–4 h) es mucho más corta que la de 30 h de la ENE, es imprescindible medir la hemoglobina libre/hemólisis y excluir las muestras hemolizadas; además, por las diferencias entre los métodos de análisis, los umbrales deben fijarse junto con el laboratorio local. ${L02('9, 26–27')} En cambio, por no haber umbrales clínicos coherentes y por usarse kits de investigación, <strong>no se recomiendan la S100B</strong> (<em>débil/baja</em>), <strong>la GFAP, la proteína tau sérica ni la cadena ligera de neurofilamentos (NfL)</strong> (<em>débil/muy baja</em>). ${L02('8, 25')}</li>
    <li><strong>Neuroimagen cerebral:</strong> en la TC cerebral valorada por un especialista experimentado (o, en su defecto, por telemedicina), el edema cerebral extenso / la disminución de la relación sustancia gris–blanca (GWR) (en cualquier momento) o, en la RM, la <strong>restricción extensa de la difusión después del día 2</strong> indican mal pronóstico (ILCOR: disminución de la relación SG/SB en la TC en las 72 h o restricción extensa de la difusión en la RM de los días 2–7, junto con otros marcadores, <em>débil/muy baja</em>); si el paciente sigue en coma a las ≥72–96 h y la primera TC es normal, <strong>repita la TC cerebral</strong>. ${L02('8–9, 28')}</li>
    <li><strong>Regla de decisión multimodal (Fig. 5):</strong> en el paciente con GCS-M ≤5 a las ≥72 h, una vez descartados los factores de confusión, si hay <strong>≥2 de los 6 marcadores desfavorables</strong> (≥72 h ausencia del RFM y del reflejo corneal, ≥24 h ausencia de N20 en los PESS, &gt;24 h EEG maligno, 48/72 h ENE &gt;60 µg/L, ≤72 h estado mioclónico, anoxia extensa en la TC o en la RM realizada tras &gt;2 días), un mal resultado neurológico es muy probable; aunque se hayan registrado antes, la decisión se toma a las ≥72 h. ${L02('8–9')} Si no se cumple el criterio desfavorable, <strong>uno de los 4 marcadores favorables</strong> (<strong>GCS-M 4–5</strong> en los primeros 4 días, <strong>EEG continuo de voltaje normal</strong> a las ≤72 h, <strong>ENE ≤17 µg/L</strong> a las ≤72 h o <strong>ausencia de cambios de difusión en la RM</strong> de los días 2–7) apoya un buen pronóstico; si no hay ninguno, se considera que el <strong>resultado es incierto</strong> y se mantiene al paciente en observación para reevaluarlo (si los hallazgos favorables y desfavorables se contradicen, la tasa de recuperación es del 11–32%). ${L02('9, 29')}</li>
  </ul>`)}
</section>

<section class="wrap blk ders-sec" id="lt02-uzun">
  <h2>RSV, rehabilitación a largo plazo, parada inexplicada y donación de órganos</h2>
  <p class="intro">La valoración del pronóstico neurológico se mantiene separada de la discusión sobre la retirada del tratamiento de soporte vital (RSV); los pacientes dados de alta y sus allegados deben ser explorados en los 3 meses siguientes en los ámbitos físico, cognitivo y psicosocial. ${L02('8–9')}</p>

  <ul>
    <li><strong>Recuperación y seguimiento.</strong> Valore las funciones antes del alta. Explore al paciente y a sus allegados en los tres meses siguientes en busca de problemas físicos, cognitivos y emocionales. ${L02('8–9, 37')}</li>
    <li><strong>Parada inexplicada.</strong> Recurra a toxicología, estudio genético, registros de dispositivos, ECG, RM cardiaca y pruebas de provocación. Se recomienda un seguimiento a largo plazo por la posible recurrencia de arritmias. ${L02('9')}</li>
  </ul>
  ${sekil('uzun', '¿En qué fase se valora la donación de órganos?', `En el coma tras el RCE se descartan los factores de confusión. La decisión de retirar el soporte vital (RSV) y la valoración de la donación son decisiones separadas. ${L02('8–9, 34')}`)}

  ${oneri(9, 'RSV, rehabilitación, parada inexplicada y donación de órganos', 'Recomendaciones ERC–ESICM', `<ul>
    <li><strong>Retirada del tratamiento de soporte vital (RSV):</strong> <strong>discuta por separado</strong> las decisiones de RSV y la valoración del pronóstico neurológico; en estas decisiones, además de la lesión cerebral, tenga en cuenta la edad, las comorbilidades, la función orgánica global y las preferencias del paciente. Dedique tiempo suficiente a la comunicación con la familia y el equipo sobre el nivel de tratamiento; cuando se decida la RSV, siga un enfoque estructurado para pasar de la atención curativa a los cuidados paliativos al final de la vida y valore la donación de órganos. ${L02('8')}</li>
    <li><strong>Rehabilitación/seguimiento hospitalario y a los 3 meses:</strong> aplique en el hospital <strong>movilización precoz, manejo del delirio y diarios de UCI</strong> (el delirio afecta hasta al 92% de los supervivientes; en TTM2, un tercio de los supervivientes refirió baja actividad física; el cribado se apoya en escalas como HADS y FSS); proporcione información escrita al paciente y a los cosupervivientes (cuidadores); antes del alta, explore las funciones físicas y no físicas y derive a rehabilitación y, si está indicado, a rehabilitación cardiaca. ${L02('3, 8, 35, 38')} Organice, en los <strong>3 meses</strong> siguientes al alta, un seguimiento estructurado que incluya <strong>tanto al paciente como a su allegado cosuperviviente</strong>, sobre los problemas cognitivos, físicos y emocionales (ansiedad/depresión), la fatiga y los efectos en los roles vitales, y derive al especialista si es necesario. ${L02('3, 9')}</li>
    <li><strong>Estudio de la parada cardiaca inexplicada (novedad de 2025):</strong> en los pacientes con parada de causa incierta se debe obtener una muestra de sangre para toxicología y <strong>pruebas genéticas</strong>, recoger los datos de dispositivos implantados o portátiles, repetir el ECG de 12 derivaciones, mantener la monitorización continua y realizar una <strong>RM cardiaca</strong>, una <strong>prueba de provocación con bloqueadores de canales de sodio</strong> y una <strong>prueba de esfuerzo</strong>; si se establece un diagnóstico hereditario, se realiza un cribado genético dirigido a la familia y, por la alta recurrencia de arritmias, se recomienda un seguimiento a largo plazo. ${L02('3, 9')}</li>
    <li><strong>Donación de órganos:</strong> recomendamos que se valore la donación de órganos en <strong>todos los pacientes</strong> cuya circulación se recupera tras la RCP y que después progresan hacia la muerte; mientras que el despertar del coma suele producirse en los primeros 3–4 días tras el RCE, la muerte encefálica se desarrolla, sobre todo en los primeros 3–4 días, en el 5–10% de los fallecidos en el hospital tras RCP convencional y en alrededor del 25% de los fallecidos tras RCPE. ${L02('9, 29')} En los pacientes con soporte ventilatorio de los que no se espera recuperación de la lesión cerebral, si no se cumplen los criterios de muerte neurológica, debe considerarse la donación de órganos tras la parada circulatoria (<strong>DMC</strong>) después de la decisión de cuidados al final de la vida/RSV; la supervivencia del riñón, el hígado, el corazón y el pulmón trasplantados es similar a la de los órganos de donantes fallecidos por otras causas. El proceso debe respetar la legislación local y las normas éticas, y los registros de parada deben notificar la donación. ${L02('3, 9, 34')}</li>
  </ul>`)}
</section>

<section class="wrap blk ders-sec" id="lt02-p1">
  <h2>Part I · Práctica de MTF (verdadero–falso múltiple)</h2>
  <p class="intro">3 preguntas de verdadero–falso de cinco ítems sobre las recomendaciones de la guía ERC–ESICM 2025 de cuidados tras la parada cardiaca: diagnóstico precoz/coronariografía, hemodinámica/temperatura, pronóstico neurológico (Fig. 5) y seguimiento a largo plazo/donación de órganos.</p>
  <div data-viz="mtf" data-q="lt02-1"></div>
  <div data-viz="mtf" data-q="lt02-2"></div>
  <div data-viz="mtf" data-q="lt02-3"></div>
</section>

<section class="wrap blk ders-sec" id="lt02-p2">
  <h2>Part II · SOE 3 · UCI y pronóstico a las 72 h en el paciente comatoso tras el RCE</h2>
  <div class="card soe-soru">
    <h3>Pregunta inicial</h3>
    <p>En un paciente comatoso de 59 años, con parada cardiaca extrahospitalaria presenciada y RCE tras 22 min de RCP, el ECG no muestra elevación del ST y la hemodinámica se estabiliza con noradrenalina a dosis moderada. A las 48 h del ingreso en la UCI, la temperatura corporal asciende a 37,9 °C y aparecen sacudidas mioclónicas intermitentes; a las 72 h, la respuesta motora en la GCS es M3 y todos los sedantes se suspendieron hace 30 h. Según la guía ERC–ESICM 2025, explique qué prueba de imagen solicitaría inicialmente, qué objetivos fijaría para la PAM, la temperatura y el control de las crisis y cómo evaluaría el pronóstico neurológico de forma multimodal a las 72 h.</p>
  </div>
  <h3>Esquema de respuesta</h3>
  <ol class="iskelet">
    <li><strong>Diagnóstico urgente y momento de la coronariografía:</strong> en una primera fase se realiza un ECG de 12 derivaciones, se coloca un catéter arterial y se practica una ecocardiografía; si no hay elevación del ST en el ECG ni alta sospecha de oclusión coronaria aguda (datos de COACT/TOMAHAWK), se aplaza la coronariografía urgente y se realiza de urgencia una <strong>TC corporal total (+ angio-TC pulmonar)</strong> bifásica para detectar embolia pulmonar, hemorragia intracraneal o traumatismo por RCP. ${L02('3–4, 10, 12')}</li>
    <li><strong>Objetivos de oxigenación, ventilación y hemodinámica:</strong> se buscan una SpO₂ del <strong>94–98%</strong> (PaO₂ 10–13 kPa), una PaCO₂ de <strong>4,7–6,0 kPa</strong> y un volumen corriente protector de <strong>6–8 mL/kg</strong> de PCI; con un catéter arterial y <strong>noradrenalina</strong> de primera línea se mantiene una <strong>PAM &gt;60–65 mmHg</strong>, se mantiene el potasio en 4,0–4,5 mmol/L y no se administran esteroides de forma sistemática. ${L02('4, 6, 14–15')}</li>
    <li><strong>Control de la temperatura y manejo de la mioclonía:</strong> al detectarse una fiebre de 37,9 °C, durante las primeras 36–72 h se mantiene la prevención de la fiebre a <strong>≤37,5 °C</strong> con enfriamiento de superficie o endovascular con retroalimentación; ante la mioclonía se realiza un <strong>EEG</strong> para valorar la actividad epileptiforme y el ritmo de fondo (si hay crisis se añaden levetiracetam/valproato + sedante; si el EEG es continuo/reactivo y benigno, se hace una prueba de despertar varios días después, sin establecer prematuramente un mal pronóstico). ${L02('3, 6–7, 18')}</li>
    <li><strong>Pronóstico multimodal a las 72 h (Fig. 5):</strong> una vez descartados la sedación (≥5 semividas) y los factores de confusión metabólicos, con el criterio de GCS-M &lt;6 se valoran estos 6 marcadores: ausencia bilateral de RFM/reflejo corneal a las ≥72 h, ausencia bilateral de N20 en los PESS a las ≥24 h (bajo BNM), EEG con patrón altamente maligno a las &gt;24 h, ENE &gt;60 µg/L a las 48/72 h (sin hemólisis, con aumento seriado), estado mioclónico a las ≤72 h o anoxia en TC/RM (&gt;2 días); <strong>≥2 de ellos</strong> indican un mal resultado; si no se cumplen, se buscan los <strong>4 marcadores favorables</strong> (GCS-M 4–5, EEG continuo normal, ENE ≤17 µg/L, ausencia de restricción de la difusión en la RM de los días 2–7) y, si hay contradicción o ausencia, se observa y se reevalúa. ${L02('8–9, 29–30')}</li>
  </ol>
  <div class="note"><b>Dibuje/Explique.</b> Dibuje el árbol de decisión de pronóstico de 2025, con entrada en GCS-M &lt;6 a las ≥72 h, de la Figura 5 (≥2 marcadores desfavorables ↔ 4 marcadores favorables ↔ resultado incierto). ${L02('9')}</div>
  <div class="note plain"><b>Posibles preguntas adicionales.</b> El examinador puede plantear estas preguntas: (1) ¿Por qué se recomienda la medición seriada de la ENE en lugar de nuevos biomarcadores como NfL, GFAP, S100B o tau sérica? ${L02('8, 25–27')} (2) Si se confirma la decisión de retirar el tratamiento (RSV), ¿cuándo y cómo se inicia el proceso de donación de órganos DME o DMC? ${L02('8–9')} (3) En un paciente joven superviviente cuya angiografía es normal, ¿qué pruebas diagnósticas avanzadas se solicitan? ${L02('9')}</div>
</section>

<section class="wrap blk ders-sec" id="lt02-ozet">
  <h2>Resumen · Recomendaciones para recordar</h2>
  <ul class="ozet">
    <li><strong>Sin elevación del ST, TC corporal total y coronariografía diferida:</strong> con elevación del ST o inestabilidad, coronariografía urgente; en el paciente en coma tras una PCEH sin elevación del ST se aplaza la coronariografía urgente y primero se realiza TC de cabeza a pelvis + angio-TC pulmonar. ${L02('3–4, 10, 12')}</li>
    <li><strong>Gases y hemodinámica (Fig. 3):</strong> SpO₂ del <strong>94–98%</strong> (advertencia de sobreestimación en piel oscura), normocapnia de 4,7–6,0 kPa (advertencia de hipocapnia en la hipotermia), VT de 6–8 mL/kg de PCI y <strong>PAM &gt;60–65 mmHg</strong> con noradrenalina; no se recomiendan los esteroides ni el SCM sistemáticos. ${L02('4, 6, 14–15')}</li>
    <li><strong>Temperatura y crisis:</strong> en los pacientes en coma se previene la fiebre a <strong>≤37,5 °C</strong> durante 36–72 h, no se recalienta activamente a los pacientes con hipotermia leve y no se recomienda el uso sistemático de líquidos i.v. fríos en el medio extrahospitalario; en las crisis se usan levetiracetam/valproato y en la mioclonía con EEG benigno se hace una prueba de despertar. ${L02('3, 7, 18')}</li>
    <li><strong>Pronóstico (Fig. 5):</strong> una vez descartados los factores de confusión (≥5 semividas), en los pacientes con <strong>GCS-M &lt;6</strong> a las ≥72 h, ≥2 marcadores desfavorables apoyan un mal resultado y uno de los 4 marcadores favorables apoya un buen resultado; no se recomiendan NfL/GFAP/S100B y en la ENE se descarta la hemólisis. ${L02('8–9, 25–30')}</li>
    <li><strong>Seguimiento, parada inexplicada y donación:</strong> se recomiendan un cribado en los ≤3 meses tras el alta que abarque tanto al paciente como a su allegado cosuperviviente, pruebas genéticas, de RM cardiaca y de canales de Na⁺ en la parada inexplicada, y la valoración de la donación de órganos (DME/DMC) en todo paciente fallecido tras el RCE. ${L02('8–9')}</li>
  </ul>
  <div data-viz="tamam" data-modul="literatur" data-bolum="02"></div>
  <nav class="ders-gec" aria-label="Entre lecciones">
    <a href="#/dersler/literatur/01">← ERC 2025: soporte vital avanzado del adulto</a>
    <a href="#/dersler/literatur/03">Siguiente: Surviving Sepsis Campaign: sepsis y shock séptico →</a>
  </nav>
</section>`
  };

  function soru(no, kok, kaynak, onermeler) {
    return { no, kok, kaynak, kagit: 'Paper B · Literatura actual', onermeler };
  }

  VERI.sorular['lt02-1'] = soru(
    1,
    '¿Cuáles de las siguientes afirmaciones sobre las recomendaciones de diagnóstico precoz, hemodinámica y control de la temperatura de la guía ERC–ESICM 2025 de cuidados tras la parada cardiaca son verdaderas?',
    'L02 · ERC–ESICM 2025 · Diagnóstico, PAM y temperatura',
    [
      {
        t: 'En los pacientes comatosos con PCEH sin elevación del ST en el ECG ni alta sospecha de oclusión coronaria aguda, debe aplazarse la coronariografía urgente y considerarse antes una TC corporal total (incluida la ATCP).',
        d: true,
        n: 'Verdadero. Tras los estudios COACT/TOMAHAWK, en los pacientes sin elevación del ST y sin sospecha clara de oclusión se aplaza la angiografía y tiene prioridad la TC corporal total para las causas extracardiacas [[L02 s. 3–4, 10, 12]].'
      },
      {
        t: 'Tras el RCE, en el medio extrahospitalario debe aplicarse de forma sistemática una infusión rápida de gran volumen de líquido intravenoso frío para mejorar el resultado neurológico.',
        d: false,
        n: 'Falso. La guía ERC–ESICM de 2025 y el ILCOR emitieron una recomendación fuerte (certeza moderada) en contra del enfriamiento sistemático con grandes volúmenes de líquido i.v. frío inmediatamente tras el RCE extrahospitalario [[L02 s. 7, 18]].'
      },
      {
        t: 'En los pacientes que siguen en coma tras una parada cardiaca debe aplicarse una prevención activa de la fiebre que mantenga la temperatura corporal ≤37,5 °C durante 36–72 h.',
        d: true,
        n: 'Verdadero. La guía de 2025 recomienda la prevención activa de la fiebre a ≤37,5 °C (36–72 h) y no se calienta de forma activa a los pacientes con hipotermia leve espontánea [[L02 s. 3, 7, 18]].'
      },
      {
        t: 'En todo paciente que desarrolla shock tras una parada cardiaca, la administración sistemática de esteroides a dosis altas y el soporte circulatorio mecánico (SCM) transitorio precoz reducen de forma notable la mortalidad.',
        d: false,
        n: 'Falso. No se recomiendan el uso sistemático de esteroides (tras CORTICA) ni el SCM precoz sistemático; el SCM solo se considera en pacientes seleccionados con shock refractario, por ejemplo, aquellos con GCS ≥8 a su llegada, IAMCEST y una parada de <10 min [[L02 s. 6, 15]].'
      },
      {
        t: 'En el manejo hemodinámico tras el RCE, con monitorización continua mediante catéter arterial, se recomienda un objetivo de presión arterial media (PAM) >60–65 mmHg.',
        d: true,
        n: 'Verdadero. La guía de 2025 indica en la Figura 3 y en la Tabla 1 un objetivo de PAM >60–65 mmHg [[L02 s. 3, 6, 14]].'
      }
    ]
  );

  VERI.sorular['lt02-2'] = soru(
    2,
    '¿Cuáles de las siguientes afirmaciones sobre las recomendaciones de manejo de las crisis, cuidados intensivos y pronóstico neurológico multimodal de la guía ERC–ESICM 2025 son verdaderas?',
    'L02 · ERC–ESICM 2025 · Crisis, UCI y pronóstico',
    [
      {
        t: 'El umbral de entrada al algoritmo de pronóstico de 2025 (Fig. 5) se ha fijado, en lugar del GCS-M ≤3 de 2021, en no estar despierto ni obedecer órdenes (GCS-M <6) a las ≥72 h del RCE.',
        d: true,
        n: 'Verdadero. El umbral de GCS-M <6 se actualizó en 2025 para permitir valorar tanto los marcadores de mal resultado como los de buen resultado [[L02 s. 7–9, 30]].'
      },
      {
        t: 'Hoy en día, como los niveles séricos de NfL, GFAP, S100B y tau tienen umbrales definitivos validados clínicamente, deben usarse en lugar de la ENE en el pronóstico neurológico sistemático.',
        d: false,
        n: 'Falso. La guía no recomienda S100B, GFAP, tau ni NfL por la falta de umbrales coherentes y por los kits de investigación; solo recomienda la medición seriada de la ENE (48/72 h >60 µg/L desfavorable, ≤17 µg/L favorable) [[L02 s. 8–9, 25–27]].'
      },
      {
        t: 'En los pacientes con mioclonía pero con un fondo de EEG continuo y reactivo (benigno), debe realizarse una prueba de despertar varios días después de la parada, sin establecer de forma prematura un mal pronóstico.',
        d: true,
        n: 'Verdadero. La Tabla 1 y el texto subrayan expresamente la prueba de despertar varios días después en los pacientes con mioclonía y fondo de EEG benigno [[L02 s. 3, 7]].'
      },
      {
        t: 'Una puntuación motora de la GCS de 4 o 5, un fondo de EEG continuo de voltaje normal a las ≤72 h, una ENE ≤17 µg/L a las ≤72 h y la ausencia de restricción de la difusión en la RM de los días 2–7 son marcadores de buena recuperación neurológica.',
        d: true,
        n: 'Verdadero. En la Figura 5, la presencia de cualquiera de estos cuatro marcadores favorables apoya la probabilidad de un buen resultado neurológico [[L02 s. 9, 29]].'
      },
      {
        t: 'En los pacientes comatosos tras una parada cardiaca deben administrarse sistemáticamente antibióticos profilácticos durante al menos 7 días y una perfusión de bloqueantes neuromusculares para prevenir la neumonía asociada a la ventilación mecánica.',
        d: false,
        n: 'Falso. No se recomiendan ni los antibióticos profilácticos sistemáticos (débil/baja) ni el uso sistemático de BNM; el BNM solo se considera en el SDRA grave o en el registro de los PESS [[L02 s. 3, 7, 19]].'
      }
    ]
  );

  VERI.sorular['lt02-3'] = soru(
    3,
    '¿Cuáles de las siguientes afirmaciones sobre las recomendaciones de la guía ERC–ESICM 2025 acerca de la RSV, la rehabilitación, la parada inexplicada y la donación de órganos son verdaderas?',
    'L02 · ERC–ESICM 2025 · RSV, seguimiento y donación',
    [
      {
        t: 'La decisión de retirar el tratamiento de soporte vital (RSV) debe basarse únicamente en la puntuación de pronóstico neurológico y, al mismo tiempo, debe acordarse con la familia la valoración pronóstica.',
        d: false,
        n: 'Falso. La guía recomienda que las discusiones sobre la RSV se mantengan separadas de la valoración del pronóstico neurológico y que se tengan en cuenta también la edad, las comorbilidades, la función orgánica y las preferencias del paciente [[L02 s. 8]].'
      },
      {
        t: 'En el seguimiento estructurado que se realice dentro de los 3 meses posteriores al alta, se debe preguntar tanto al paciente como a sus allegados cosupervivientes por sus problemas emocionales y sus roles en la vida cotidiana.',
        d: true,
        n: 'Verdadero. La guía de 2025 recomienda invitar a los cosupervivientes a la revisión en un plazo de ≤3 meses y preguntar por las repercusiones emocionales y los cambios en los roles cotidianos; el énfasis en los cosupervivientes se ha reforzado respecto a 2021 [[L02 s. 3, 9]].'
      },
      {
        t: 'En los pacientes con parada cardiaca de causa inexplicada se recomiendan un estudio exhaustivo que incluya la obtención de una muestra de sangre para análisis toxicológicos y genéticos, RM cardiaca, prueba con bloqueadores de canales de sodio y prueba de esfuerzo, y un seguimiento a largo plazo.',
        d: true,
        n: 'Verdadero. Esta recomendación, recién añadida en la edición de 2025, se hace por el alto riesgo de recurrencia de arritmias y para facilitar el cribado de enfermedades hereditarias en la familia [[L02 s. 3, 9]].'
      },
      {
        t: 'Todos los pacientes cuya circulación se recupera tras la RCP y que después progresan hacia la muerte deben ser valorados para la donación de órganos, incluida la donación tras la muerte circulatoria (DMC) posterior a la RSV, aunque no se haya producido muerte encefálica.',
        d: true,
        n: 'Verdadero. Se recomienda valorar y registrar a todos los pacientes como posibles donantes tanto tras la muerte encefálica (DME) como tras la muerte circulatoria (DMC) si se ha decidido la RSV [[L02 s. 9]].'
      },
      {
        t: 'Si la primera TC cerebral realizada a las 24 h del RCE en un paciente en coma es normal, no es necesario repetir la TC ni realizar una RM aunque el paciente siga en coma a las ≥72–96 h.',
        d: false,
        n: 'Falso. Si el paciente sigue inconsciente a las 72–96 h y la primera TC cerebral no muestra signos de LCHI, se recomienda expresamente repetir la TC cerebral [[L02 s. 8]].'
      }
    ]
  );
})();
