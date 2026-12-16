VERI.sorular = VERI.sorular || {};
VERI.sorular['rs02c-1'] = {
  no: 1, kok: 'Cardioversión sincronizada', kagit: 'Paper B · Reanimación', kaynak: '[[K7 s. 2406–2407]]',
  onermeler: [
    { t: 'La sincronización administra la energía justo antes de la onda R.', d: false, n: 'El dispositivo administra la energía justo después de la onda R. [[K7 s. 2406]]' },
    { t: 'El flutter auricular inestable es una indicación de cardioversión sincronizada.', d: true, n: 'En el flutter y la fibrilación auricular inestables se recomienda la descarga sincronizada. [[K7 s. 2406]]' },
    { t: 'La energía de la primera descarga se elige según la recomendación del dispositivo.', d: true, n: 'Para aumentar la probabilidad de éxito de la primera descarga se usa la energía recomendada por el fabricante. [[K7 s. 2407]]' },
    { t: 'Se espera que una descarga ponga fin a la taquicardia auricular multifocal con un foco automático.', d: false, n: 'El foco se despolariza de forma rápida y espontánea; la descarga puede aumentar la frecuencia. [[K7 s. 2406]]' },
    { t: 'Tras cada descarga sincronizada hay que volver a sincronizar.', d: true, n: 'La mayoría de los dispositivos vuelven al modo asincrónico tras la descarga. [[K7 s. 2407]]' }
  ]
};
VERI.sorular['rs02c-2'] = {
  no: 2, kok: 'Decisión en la taquicardia con pulso', kagit: 'Paper B · Reanimación', kaynak: '[[K7 s. 2413–2414]]',
  onermeler: [
    { t: 'En el algoritmo, un QRS de 0,12 segundos se considera ancho.', d: true, n: 'La rama del QRS ancho comienza cuando la duración alcanza 0,12 segundos. [[K7 s. 2413]]' },
    { t: 'La taquicardia irregular de QRS ancho en un paciente estable entra en la rama de la adenosina.', d: false, n: 'En la rama del QRS ancho, la adenosina solo se considera si el ritmo es regular y monomorfo. [[K7 s. 2413]]' },
    { t: 'En la taquicardia estable de complejo ancho, la dosis máxima de carga de procainamida es de 17 mg/kg.', d: true, n: 'Al alcanzar esta dosis total se detiene la carga, aunque la arritmia no se haya suprimido. [[K7 s. 2414]]' },
    { t: 'El QT prolongado es un motivo para elegir la infusión de sotalol.', d: false, n: 'La fuente indica evitar el sotalol cuando el QT está prolongado. [[K7 s. 2414]]' },
    { t: 'La primera dosis de adenosina es de 12 mg.', d: false, n: 'La primera dosis IV rápida es de 6 mg y, si es necesario, la segunda es de 12 mg. [[K7 s. 2414]]' }
  ]
};
VERI.sorular['rs02c-3'] = {
  no: 3, kok: 'Tras la recuperación de la circulación y en la parada traumática', kagit: 'Paper B · Reanimación', kaynak: '[[K7 s. 2415–2418]]',
  onermeler: [
    { t: 'En K7, el límite inferior del objetivo de SpO₂ tras recuperar la circulación es del 98%.', d: false, n: 'El intervalo de la figura es del 92–98%. [[K7 s. 2415]]' },
    { t: 'En el paciente que no obedece órdenes, el libro incluye la TC cerebral en la evaluación.', d: true, n: 'En la rama del paciente en coma figuran la TC cerebral y la monitorización con EEG. [[K7 s. 2415]]' },
    { t: 'En el trauma, la hipovolemia concomitante puede enmascarar los signos de taponamiento.', d: true, n: 'En el shock hipovolémico pueden quedar ocultos muchos de los signos esperados del taponamiento. [[K7 s. 2417]]' },
    { t: 'Al desinflar gradualmente el pantalón antishock neumático puede aparecer hipotensión.', d: true, n: 'Incluso tras mejorar la hemodinámica, la presión puede caer de forma marcada al desinflar el pantalón. [[K7 s. 2418]]' },
    { t: 'En la parada traumática, la ecografía no debe interrumpir las compresiones torácicas.', d: true, n: 'La ecografía a pie de cama para neumotórax y taponamiento se realiza sin interrumpir las compresiones. [[K7 s. 2417]]' }
  ]
};

// Her seçim üstteki bulguyu alttaki karar ve kaynaklı gerekçe ile eşler.
const RS02C_DALLAR = {
  arrest: [
    ['AESP', 'Sin pulso · sin TV/FV', 'RCP + causa reversible', 'La ausencia de pulso con un ritmo en el monitor distinto de taquicardia ventricular (TV) o fibrilación ventricular (FV) es actividad eléctrica sin pulso (AESP). [[K7 s. 2408]] Se administra adrenalina 1 mg IV en bolo y se repite cada 3–5 min. [[K7 s. 2408]]'],
    ['Asistolia', 'Asistolia', 'RCP + control de eficacia', 'En el esquema de asistolia de K7, se administra 1 mg de adrenalina IV cada 3–5 min. [[K7 s. 2410]] La misma figura muestra la vasopresina como alternativa en dosis única de 40 U. [[K7 s. 2410]]'],
    ['La asistolia persiste', 'Asistolia pese a la reanimación', 'Calidad, hallazgos atípicos y apoyo', 'Se plantea si se debe interrumpir la reanimación y se reevalúan la calidad de la RCP y las características clínicas atípicas. [[K7 s. 2410]] Si se plantea poner fin a la reanimación, se comprueba si existen las condiciones que respaldan esa decisión. [[K7 s. 2410]]']
  ],
  bradi: [
    ['Perfusión conservada', 'Sin deterioro por bradicardia', 'Monitorizar y observar', 'Interprete la frecuencia cardiaca junto con el estado clínico del paciente y trate la causa subyacente. [[K7 s. 2412]]'],
    ['Perfusión alterada', 'Bradicardia persistente + deterioro', 'Atropina', 'Si la hipotensión, el cambio agudo del nivel de conciencia, los signos de shock, el malestar torácico isquémico o la insuficiencia cardiaca aguda se deben a la bradicardia, se administra atropina. [[K7 s. 2412]]'],
    ['Atropina ineficaz', 'Deterioro pese a la atropina', 'Estimulación o infusión', 'Las opciones son la estimulación transcutánea, la infusión de dopamina o la infusión de adrenalina. [[K7 s. 2412]] Se valora consultar a un especialista y recurrir a la estimulación transvenosa. [[K7 s. 2412]]']
  ],
  taki: [
    ['Inestable', 'Deterioro por taquicardia', 'Cardioversión sincronizada', 'Valore la posibilidad de sedar al paciente y realice una cardioversión sincronizada. [[K7 s. 2413]] En el ritmo regular de complejo estrecho también puede considerarse la adenosina. [[K7 s. 2413]]'],
    ['Estable · estrecho', 'QRS < 0,12 s', 'Maniobra vagal', 'Las opciones son las maniobras vagales, la adenosina si el ritmo es regular y un betabloqueante o un antagonista del calcio. [[K7 s. 2413]] Valore consultar a un especialista. [[K7 s. 2413]]'],
    ['Estable · ancho', 'QRS ≥ 0,12 s', 'Evaluar morfología y regularidad', 'Considere administrar un antiarrítmico en infusión y consultar a un especialista. [[K7 s. 2413]] En esta rama, la adenosina solo puede considerarse si el ritmo es regular y monomorfo. [[K7 s. 2413]]'],
    ['Refractario', 'Resistencia a la cardioversión', 'Revisar la causa y la energía de la descarga', 'Valore la causa subyacente, la necesidad de aumentar la energía en la siguiente descarga, la posibilidad de añadir un antiarrítmico y la de consultar a un especialista. [[K7 s. 2413]]']
  ],
  sync: [
    ['Preparación', 'Conciencia y evolución clínica', 'Sedación y monitorización', 'Si no hay inestabilidad ni deterioro rápido, sede al paciente consciente. [[K7 s. 2406]] Encienda el desfibrilador monofásico o bifásico, conecte los cables del monitor, confirme que el ritmo se visualiza correctamente y coloque los parches adhesivos. [[K7 s. 2406]]'],
    ['Marca R', 'Activar sincronización', 'Confirmar la marca en cada onda R', 'Active el modo de sincronización (SYNC) y localice las marcas R en el monitor. [[K7 s. 2406]] Si es necesario, ajuste la ganancia hasta que cada R quede marcada. [[K7 s. 2407]]'],
    ['Carga y descarga', 'Elegir energía según el equipo', 'Avisar → cargar → apartarse → descargar', 'Para la primera descarga elija la energía recomendada por el dispositivo y avise al equipo de que se aparte antes de cargar. [[K7 s. 2407]] Pulse el botón de carga. Una vez completada la carga, confirme que nadie toca al paciente y pulse el botón de descarga. [[K7 s. 2407]]'],
    ['Tras la descarga', 'Comprobar el ritmo en el monitor', 'Reactivar SYNC para la siguiente descarga', 'Si la taquicardia persiste, aumente la energía según la recomendación del fabricante y vuelva a activar el modo SYNC tras cada descarga sincronizada. [[K7 s. 2407]] Que la mayoría de los dispositivos vuelvan al modo asincrónico permite desfibrilar de inmediato si la cardioversión provoca FV. [[K7 s. 2407]]']
  ],
  bakim: [
    ['Estabilización inicial', 'Circulación espontánea recuperada', 'Vía aérea, ventilación y presión', 'En el paciente aún no intubado, coloque pronto el tubo endotraqueal. [[K7 s. 2415]] Los objetivos iniciales son una frecuencia respiratoria de 10 resp/min, SpO₂ 92–98%, PaCO₂ 35–45 mmHg, presión sistólica >90 mmHg y presión arterial media >65 mmHg. [[K7 s. 2415]]'],
    ['Corazón', 'ECG de 12 derivaciones + hemodinámica', 'Valorar intervención cardiaca urgente', 'Considere la intervención cardiaca urgente si hay infarto de miocardio con elevación del ST, inestabilidad cardiogénica o necesidad de soporte circulatorio mecánico. [[K7 s. 2415]]'],
    ['Obedece órdenes', 'Despierto y obedece órdenes', 'UCI y tratamiento de la causa', 'Continúe el manejo en cuidados intensivos, trate las causas rápidamente reversibles y solicite apoyo especializado para continuar los cuidados. [[K7 s. 2415]]'],
    ['No obedece órdenes', 'En coma', 'Control de temperatura + TC cerebral + EEG', 'En el esquema de 2020 recogido en K7, el control dirigido de la temperatura se inicia lo antes posible. [[K7 s. 2415]] El objetivo es mantener la temperatura en el intervalo de 32–36 °C durante 24 h con un dispositivo de enfriamiento con retroalimentación. Se realiza una TC cerebral y se monitoriza el EEG. [[K7 s. 2415]]']
  ]
};
const rs02cDipnot = {arrest:'Los trazados son esquemáticos. [[K7 s. 2408]] [[K7 s. 2410]]', bradi:'El ejemplo de ECG es esquemático. [[K7 s. 2412]]', taki:'Los ejemplos de ECG son esquemáticos. [[K7 s. 2413]]', sync:'Los trazados son esquemáticos. El inicio del trazado de energía indica el momento de la descarga. [[K7 s. 2406–2407]]', bakim:'El corazón y el cerebro se evalúan de forma simultánea. [[K7 s. 2415]]'};
const rs02cSekil = (id, baslik) => `<div class="viz rs02c-sekil"><div class="viz-head"><h3>${baslik}</h3></div><div data-viz="rs02c_${id}">${(id === 'sync' ? [] : RS02C_DALLAR[id] || []).map(([ad,,,metin]) => '<p><b>'+ad+'</b> · '+metin+'</p>').join('')}</div><p class="viz-cap" aria-live="polite"></p>${rs02cDipnot[id] ? '<p class="viz-foot">'+rs02cDipnot[id]+'</p>' : ''}</div>`;
const RS02C_NAV = [
  ['arrest','Ritmo sin pulso'], ['bradi','Bradicardia'], ['taki','Taquicardia'], ['sync','Cardioversión'],
  ['bakim','Tras la parada'], ['vaka','Caso de trauma'], ['p1','Part I'], ['p2','Part II'], ['ozet','Resumen']
];
SAYFALAR['dersler/resus/02c'] = {
  grup: 'dersler', eyebrow: 'Reanimación · Capítulo 2 · Lección 02c', baslik: 'Algoritmos de reanimación y cuidados tras la parada cardiaca',
  lede: 'Hay un ritmo en el monitor. ¿Hay también pulso? El líder del equipo combina la anamnesis, la exploración y el diagnóstico electrocardiográfico para orientar el tratamiento eléctrico y los fármacos. [[K7 s. 2405]]',
  html: `<nav class="wrap ders-nav" aria-label="Secciones de la lección">${RS02C_NAV.map(([id,ad]) => '<button type="button" data-scroll="rs02c-'+id+'">'+ad+'</button>').join('')}</nav>
<section class="wrap blk ders-sec" id="rs02c-arrest"><h2>Si no hay pulso, distinga el ritmo del monitor</h2>
<p class="intro">En la AESP y la asistolia, lo primero es comprobar la respuesta, llamar al equipo de urgencias, iniciar las compresiones y abrir la vía aérea para administrar 2 ventilaciones por cada 30 compresiones. [[K7 s. 2408]] [[K7 s. 2410]]</p>
${rs02cSekil('arrest','Elija el ritmo en el paciente sin pulso')}
<ul><li><b>Evaluación secundaria.</b> Obtenga acceso IV o intraóseo, administre los fármacos y vigile el ritmo y la eficacia de la RCP. [[K7 s. 2408]] [[K7 s. 2410]] Uno de los indicadores de eficacia del libro es una presión de CO₂ al final de la espiración superior a 10 mmHg. [[K7 s. 2408]] [[K7 s. 2410]]</li>
<li><b>Vía aérea.</b> En los esquemas, el tiempo para colocar una vía aérea avanzada es &lt;10 segundos. [[K7 s. 2408]] [[K7 s. 2410]] Compruebe la posición con los hallazgos clínicos y con un dispositivo de confirmación; después fije la vía aérea. [[K7 s. 2408]] [[K7 s. 2410]]</li>
<li><b>Causas H.</b> Se buscan hipovolemia, hipoxia, aumento de iones hidrógeno (acidosis), hiperpotasemia o hipopotasemia e hipotermia. [[K7 s. 2408]]</li>
<li><b>Causas T.</b> Se evalúan las toxinas (sobredosis de fármacos, exposición accidental), el taponamiento cardiaco, el neumotórax a tensión, la trombosis coronaria y el tromboembolismo pulmonar. [[K7 s. 2408]]</li></ul>
<p>Para el algoritmo de los ritmos desfibrilables, vuelva a la lección sobre <a href="#/dersler/resus/02b">desfibrilación y fármacos de reanimación</a>. [[K7 s. 2405]]</p>
<p>El libro plantea los límites éticos de debatir la decisión de no reanimar durante la COVID-19 y la seguridad del personal. [[K7 s. 2405]] En el momento de su redacción no comunica ninguna modificación específica aceptada del soporte vital cardiaco avanzado para los pacientes infectados. [[K7 s. 2405–2406]]</p>
<div class="note plain" style="margin-top:12px"><b>Nota del Atlas.</b> El esquema de asistolia del libro muestra la vasopresina (40 U) como alternativa a la adrenalina. Desde 2015 los algoritmos de la AHA ya no incluyen la vasopresina; como vasopresor en la parada cardiaca se usa la adrenalina.</div></section>
<section class="wrap blk ders-sec" id="rs02c-bradi"><h2>¿La bradicardia con pulso compromete la perfusión?</h2>
<p class="intro">En la bradiarritmia la frecuencia suele ser inferior a 50 lpm, pero la rama de tratamiento la determinan los signos que el ritmo persistente provoca en el paciente. [[K7 s. 2412]]</p>
${rs02cSekil('bradi','Elija el efecto clínico de la bradicardia')}
<p>Mantenga la vía aérea abierta, proporcione soporte respiratorio cuando sea necesario y administre oxígeno si hay hipoxemia. [[K7 s. 2412]] Monitorice el ritmo, la presión arterial y la saturación de oxígeno, y canalice una vía IV. [[K7 s. 2412]] Busque hipoxia y causas tóxicas y, si es posible, obtenga un ECG de 12 derivaciones sin retrasar el tratamiento. [[K7 s. 2412]]</p></section>
<section class="wrap blk ders-sec" id="rs02c-taki"><h2>En la taquicardia con pulso, primero la inestabilidad y después el QRS</h2>
<p class="intro">En la taquiarritmia la frecuencia suele ser ≥150 lpm. [[K7 s. 2413]] Evalúe si la hipotensión, el cambio agudo del nivel de conciencia, el shock, el malestar torácico isquémico o la insuficiencia cardiaca aguda se deben a la taquicardia persistente. [[K7 s. 2413]]</p>
${rs02cSekil('taki','Elija la vía según la perfusión y la anchura del QRS')}
<p>Mientras busca y trata la causa, proteja la vía aérea, proporcione soporte respiratorio si es necesario y administre oxígeno si hay hipoxemia. [[K7 s. 2413]] Monitorice el ritmo, la presión y la oximetría, canalice una vía IV y, si es posible, obtenga un ECG de 12 derivaciones. [[K7 s. 2413]]</p>
<h3>Cuando se elige el fármaco, compruebe la dosis y el criterio de interrupción</h3>
<ul class="rs02c-kartlar"><li><b>Adenosina.</b> La primera dosis es un bolo IV rápido de 6 mg, seguido de lavado con suero fisiológico. [[K7 s. 2414]] Si es necesario, la segunda dosis es de 12 mg. [[K7 s. 2414]]</li>
<li><b>Taquicardia estable de QRS ancho · procainamida.</b> Administre la dosis de carga por vía IV a un ritmo de 20–50 mg/min. [[K7 s. 2414]] Detenga la carga si se suprime la arritmia, aparece hipotensión, la duración del QRS aumenta más de un 50% o la dosis total alcanza 17 mg/kg. [[K7 s. 2414]] El mantenimiento es de 1–4 mg/min; evite usarla si hay QT prolongado o insuficiencia cardiaca congestiva. [[K7 s. 2414]]</li>
<li><b>Taquicardia estable de QRS ancho · amiodarona.</b> Administre los primeros 150 mg IV en 10 minutos. [[K7 s. 2414]] Si la TV recurre, repita si es necesario y después pase al mantenimiento de 1 mg/min durante las primeras 6 h. [[K7 s. 2414]]</li>
<li><b>Taquicardia estable de QRS ancho · sotalol.</b> Se administran 100 mg IV (1,5 mg/kg) en 5 minutos; se evita si el QT está prolongado. [[K7 s. 2414]]</li></ul></section>
<section class="wrap blk ders-sec" id="rs02c-sync"><h2>El momento de la descarga sincronizada</h2>
<p class="intro">El desfibrilador en modo sincronizado administra la energía, a través de parches adhesivos o palas manuales, justo después de la onda R del QRS. [[K7 s. 2406]]</p>
<ul>${RS02C_DALLAR.sync.map(([ad,,,metin]) => '<li><b>'+ad+'.</b> '+metin+'</li>').join('')}</ul>
${rs02cSekil('sync','Lea el ECG y el momento de la descarga en la misma línea temporal')}
${rs02cSekil('cihaz','Monitor y parches que transmiten la descarga')}
<p>En la taquicardia supraventricular por reentrada o la TV con pulso, sintomáticas e inestables, se prefiere la cardioversión sincronizada; también se recomienda en la fibrilación auricular y el flutter inestables. [[K7 s. 2406]] En la taquicardia de la unión y en la taquicardia auricular ectópica o multifocal, las células se despolarizan rápida y espontáneamente. [[K7 s. 2406]] La descarga no suele suprimir la actividad de este foco automático y puede aumentar la frecuencia. [[K7 s. 2406]]</p></section>
<section class="wrap blk ders-sec" id="rs02c-bakim"><h2>Cuando vuelve la circulación, evalúe simultáneamente el corazón y el cerebro</h2>
<p class="intro">La recuperación de la circulación espontánea (RCE) marca el paso de la estabilización inicial al manejo en cuidados intensivos. [[K7 s. 2406]] Las decisiones sobre la intervención cardiaca y la neuroprotección se abordan de forma simultánea. [[K7 s. 2415]]</p>
${rs02cSekil('bakim','Revise los objetivos tras la RCE y las opciones según el nivel de conciencia')}
<p>Monitorice de forma continua la temperatura central en el esófago, el recto o la vejiga. [[K7 s. 2415]] Mantenga la normoxia, la normocapnia y la euglucemia, aplique ventilación protectora pulmonar y monitorice el EEG de forma continua o intermitente. [[K7 s. 2415]] Tanto si el paciente obedece órdenes como si no, vuelva a buscar las causas H y T reversibles. [[K7 s. 2415]]</p>
<div class="note plain" style="margin-top:12px"><b>Nota del Atlas.</b> El libro indica un control de temperatura de 24 h a 32–36 °C. La guía actual ERC-ESICM 2021 recomienda evitar la fiebre (&gt;37,7 °C) durante al menos 72 h en el paciente en coma.</div>
<p>Una sesión de revisión con los miembros del equipo tras el evento busca aliviar la carga emocional y psicológica y mejorar el trabajo en equipo en futuras reanimaciones. [[K7 s. 2406]]</p></section>
<section class="wrap blk ders-sec" id="rs02c-vaka"><h2>Caso · Hay ritmo sinusal, pero no se puede medir la presión arterial</h2>
<div class="card"><p>Un varón de 16 años con múltiples heridas penetrantes en el tórax y el abdomen llega para laparotomía y toracotomía urgentes. [[K7 s. 2416]] Fue intubado en el lugar del suceso, se inició la administración de líquidos por dos vías de gran calibre y se infló el pantalón antishock neumático. [[K7 s. 2416]] En el quirófano se le ventila con un dispositivo de bolsa y válvula; el ritmo es una taquicardia sinusal (128 lpm) y la presión arterial es demasiado baja para medirse. [[K7 s. 2416]]</p></div>
${rs02cSekil('giysi','Zonas de compresión del pantalón antishock neumático')}
<ul><li><b>Primera respuesta.</b> Si la presión arterial no basta para perfundir los órganos vitales, inicie de inmediato las compresiones torácicas externas. [[K7 s. 2416]] Confirme la posición del tubo mediante auscultación y, si está disponible, capnografía cuantitativa con onda, y administre oxígeno al 100%. [[K7 s. 2416]] La capnografía también ayuda a evaluar la eficacia de la RCP. [[K7 s. 2416]]</li>
<li><b>Ausencia de pulso con ritmo sinusal.</b> Piense en hipovolemia grave, taponamiento, rotura ventricular, aneurisma aórtico disecante, neumotórax a tensión, hipoxemia y acidosis graves o embolia pulmonar, y administre adrenalina 1 mg IV. [[K7 s. 2416]]</li>
<li><b>Causa más probable.</b> El patrón de las lesiones sugiere hipovolemia; en este caso el libro considera patognomónica de hipovolemia una vena cava colapsada en la ecografía abdominal a pie de cama. [[K7 s. 2416]] Mientras el equipo administra líquido calentado con bomba o infusor rápido, puede canalizarse otra vía. [[K7 s. 2416]] Hasta disponer de hemoderivados puede usarse albúmina al 5% o lactato de Ringer, y se activa el <a href="#/dersler/klinik/25c">protocolo de transfusión masiva</a>. [[K7 s. 2416]]</li></ul>
<div class="rs02c-kartlar"><div class="card"><h3>Neumotórax a tensión</h3><p>El aire a presión positiva en la pleura aumenta la presión inspiratoria máxima; la disminución del retorno venoso se acompaña de hipotensión y taquicardia, y la atelectasia, de hipoxia. [[K7 s. 2417]] Se buscan ingurgitación de las venas del cuello, ruidos respiratorios diferentes en ambos lados, desviación de la tráquea y desplazamiento del mediastino al lado contrario. [[K7 s. 2417]]</p></div>
<div class="card"><h3>Taponamiento pericárdico</h3><p>El contenido pericárdico comprime el corazón, disminuye la presión de pulso y la presión sistólica puede caer >10 mmHg en la inspiración (pulso paradójico). [[K7 s. 2417]] Se buscan aumento de la presión venosa central e ingurgitación de las venas del cuello, ruidos cardiacos apagados, taquicardia, hipotensión e igualación de la presión venosa central, la presión auricular y la presión telediastólica ventricular. [[K7 s. 2417]] La hipovolemia puede enmascarar estos hallazgos. [[K7 s. 2417]]</p></div></div>
<p>En ambos diagnósticos puede usarse la ecografía a pie de cama, sin interrumpir las compresiones. [[K7 s. 2417]] Si, pese al líquido y a unas compresiones externas correctas, el pulso carotídeo o femoral es insuficiente, se realiza sin demora una toracotomía urgente, ya que en el trauma la compresión externa suele ser ineficaz. [[K7 s. 2417]]</p>
<ul><li><b>Objetivos de la toracotomía.</b> Clampar la aorta torácica, aliviar el neumotórax a tensión o el taponamiento, identificar la hemorragia intratorácica y realizar masaje cardiaco a tórax abierto. [[K7 s. 2417]]</li>
<li><b>Respuesta y selección del paciente.</b> El clampaje aórtico aumenta la perfusión cerebral y miocárdica y reduce la hemorragia por debajo del diafragma. [[K7 s. 2417]] La falta de respuesta al clampaje es un fuerte indicador de muerte; aproximadamente el 2% de quienes llegan al hospital sin signos de vida pueden recibir el alta. [[K7 s. 2417]]</li>
<li><b>Desinflado del pantalón.</b> Desínflelo gradualmente una vez que los valores hemodinámicos mejoren. [[K7 s. 2418]] En ese momento pueden aparecer hipotensión marcada y acidosis metabólica por la reperfusión de los tejidos isquémicos. [[K7 s. 2418]]</li></ul></section>
<section class="wrap blk ders-sec" id="rs02c-p1"><h2>Part I · Verdadero/Falso múltiple</h2><p>Evalúe cada afirmación por separado.</p>
<div class="viz"><div data-viz="mtf" data-q="rs02c-1"></div></div>
<div class="viz"><div data-viz="mtf" data-q="rs02c-2"></div></div>
<div class="viz"><div data-viz="mtf" data-q="rs02c-3"></div></div></section>
<section class="wrap blk ders-sec" id="rs02c-p2"><h2>Part II · SOE 4 · Reanimación y urgencias</h2>
<div class="card soe-soru"><h3>Pregunta inicial</h3><p>En un paciente joven intubado con lesiones en el tórax y el abdomen, el ritmo sinusal es de 128 lpm y no se puede medir la presión arterial. [[K7 s. 2416]] ¿Cómo dirige a su equipo durante el primer minuto? Si no hay respuesta a la administración de líquidos ni a las compresiones, ¿qué causas distinguiría?</p></div>
<h3>Esquema de respuesta</h3><ol class="iskelet"><li>Reconozca la perfusión insuficiente e inicie las compresiones torácicas. [[K7 s. 2416]]</li><li>Confirme la posición del tubo mediante auscultación y, si está disponible, capnografía con onda, y administre oxígeno al 100%. [[K7 s. 2416]]</li><li>Si no hay pulso, siga la rama de la AESP y administre adrenalina 1 mg IV. [[K7 s. 2408]] [[K7 s. 2416]]</li><li>Priorice la pérdida de sangre y asigne al equipo la administración rápida de líquido calentado y la transfusión masiva. [[K7 s. 2416]]</li><li>Distinga las causas obstructivas mediante la exploración y una ecografía que no interrumpa las compresiones. [[K7 s. 2417]]</li><li>Si no se logra un pulso central suficiente, explique los objetivos de la toracotomía urgente en este caso. [[K7 s. 2417]]</li></ol>
<div class="note"><b>Dibuje / Explique.</b> Partiendo del ritmo sinusal sin pulso, dibuje las ramas de hipovolemia, taponamiento y neumotórax a tensión, y añada a cada una el hallazgo distintivo del caso. [[K7 s. 2416–2417]]</div>
<div class="note plain"><b>Posibles preguntas adicionales.</b> ¿Cómo afecta la hipovolemia a la exploración del taponamiento? [[K7 s. 2417]] ¿Cuándo desinfla el pantalón antishock? [[K7 s. 2418]] Si se logra la RCE, ¿cómo cambia la atención según el paciente obedezca o no órdenes? [[K7 s. 2415]]</div></section>
<section class="wrap blk ders-sec" id="rs02c-ozet"><h2>Resumen</h2><ul class="ozet">
<li>En la AESP hay ritmo visible pero no pulso; junto con la RCP y la adrenalina, busque la causa reversible. [[K7 s. 2408]]</li>
<li>En el ritmo con pulso, compruebe si la frecuencia explica el deterioro clínico. [[K7 s. 2412–2413]]</li>
<li>Cada onda R debe quedar marcada y, si se repite la cardioversión, hay que reactivar el modo SYNC. [[K7 s. 2406–2407]]</li>
<li>Tras la RCE, fije objetivos de ventilación y presión, y valore conjuntamente la intervención cardiaca y el control de temperatura. [[K7 s. 2415]]</li>
<li>En la parada traumática, busque la pérdida de sangre, el taponamiento y el neumotórax a tensión mientras continúan las compresiones. [[K7 s. 2416–2417]]</li></ul>
<div data-viz="tamam" data-modul="resus" data-bolum="02c"></div>
<nav class="ders-gec" aria-label="Entre lecciones"><a href="#/dersler/resus/02b">← Desfibrilación y fármacos de reanimación</a><a href="#/dersler/resus">Índice →</a></nav></section>`
};
