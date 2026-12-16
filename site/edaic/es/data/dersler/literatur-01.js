VERI.sorular = VERI.sorular || {};
(function () {
  'use strict';

  const L01 = (s) => `[[L01 s. ${s}]]`;
  const sekil = (id, baslik, alt = '') =>
    `<div class="viz"><div class="viz-head"><h3>${baslik}</h3></div><div data-viz="lt01_${id}"></div><p class="viz-cap" aria-live="polite"></p>${alt ? `<p class="viz-foot">${alt}</p>` : ''}</div>`;
  const oneri = (n, ad, duzey, icerik) =>
    `<div class="card lt01-oneri" id="lt01-oneri-${n}"><h3>Grupo de recomendaciones ${n} · ${ad}</h3><small>${duzey}</small>${icerik}</div>`;

  const NAV = [
    ['kunye', 'Cita y diferencias'],
    ['onleme', 'Prevención y consciencia'],
    ['algoritma', 'SVA y desfibrilación'],
    ['havayolu', 'Vía aérea y POCUS'],
    ['ilac', 'Fármacos y RCPE'],
    ['aritmi', 'Arritmia periparada'],
    ['p1', 'Part I'],
    ['p2', 'Part II'],
    ['ozet', 'Resumen']
  ];

  SAYFALAR['dersler/literatur/01'] = {
    grup: 'dersler',
    eyebrow: 'Literatura actual · ERC · 2025',
    baslik: 'ERC 2025: soporte vital avanzado del adulto',
    lede: `La guía de soporte vital avanzado (SVA) del adulto del Consejo Europeo de Resucitación de 2025 define el inicio precoz del SVA, la prioridad del acceso IV, las normas de uso de i-gel y de la capnografía con forma de onda, la recomendación de evitar el uso sistemático de calcio y bicarbonato, y los objetivos de RCP guiada por la fisiología en entornos de monitorización intensiva. ${L01('1–9')}`,
    html: `
<nav class="wrap ders-nav" aria-label="En esta lección">${NAV.map(([id, ad], i) => `<button type="button" data-scroll="lt01-${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="lt01-kunye">
  <h2>Cita de la guía, método y diferencias con 2021</h2>
  <div class="card lt01-kunye">
    <h3>Cita de la fuente y método de evaluación de la evidencia</h3>
    <p>Esta guía ha sido publicada por Jasmeet Soar, Bernd W. B&ouml;ttiger, Jerry P. Nolan y el Grupo de Redacción de SVA del Consejo Europeo de Resucitación (ERC) en <em>Resuscitation</em> 215 (Suppl 1): 110769; abarca las intervenciones de soporte vital avanzado en adultos con parada cardiaca intrahospitalaria (PCIH) y extrahospitalaria (PCEH). ${L01('1')}</p>
    <p>Las recomendaciones se basan en las revisiones sistemáticas del Consenso Científico con Recomendaciones de Tratamiento (CoSTR) del ILCOR (Comité Internacional de Enlace sobre Reanimación) y, en los temas no cubiertos, en revisiones focalizadas de la literatura y en el consenso de expertos del Grupo de Redacción de SVA del ERC; en esta edición, por primera vez, un representante de pacientes y ciudadanos también ha formado parte del grupo de redacción, y tras la consulta pública se han realizado 66 cambios a partir de 325 comentarios de 203 personas o instituciones. ${L01('1–2')} En el marco GRADE, las recomendaciones se clasifican como <strong>fuertes</strong> o <strong>débiles/condicionales</strong>, y la certeza de la evidencia como <strong>alta</strong>, <strong>moderada</strong>, <strong>baja</strong> o <strong>muy baja</strong>. ${L01('15, 29–31')}</p>
    <p><strong>Principales cambios respecto a 2021 (Tabla 1):</strong> la guía destaca el inicio lo más precoz posible del SVA, una oxigenación y una ventilación eficaces junto con las compresiones torácicas, la colocación correcta del parche apical de desfibrilación en la línea axilar media, la capnografía continua con forma de onda, la adaptación a entornos de bajos recursos, la sedación–analgesia en la consciencia asociada a la RCP, el acceso IV primero (como máximo 2 intentos antes de pasar a IO), la preferencia por i-gel entre los DSG, los ajustes del ventilador mecánico y la RCP guiada por la fisiología en entornos de monitorización intensiva; en cambio, el puñetazo precordial se ha retirado de la guía y se desaconseja el uso sistemático de calcio, bicarbonato sódico y corticoides. ${L01('3–4')}</p>
  </div>

  <div class="card lt01-fark">
    <h3>Diferencias con el libro (Reanimación 02a–02c · K7/AHA 2020 frente a ERC 2025)</h3>
    <p>Las bases del libro sobre la mecánica básica de la RCP, la distinción de los ritmos de parada y la farmacología antiarrítmica se tratan en las lecciones <a href="#/dersler/resus/02a">Reanimación 02a</a>, <a href="#/dersler/resus/02b">02b</a> y <a href="#/dersler/resus/02c">02c</a>; a continuación se exponen los seis puntos clínicos críticos en los que el ERC 2025 se aparta del libro:</p>
    <ul>
      <li><strong>Primero IV, IO en segundo lugar:</strong> mientras <a href="#/dersler/resus/02a">Reanimación 02a</a> considera la vía IO como vía de urgencia si la canulación IV es difícil, el ERC 2025 (tras PARAMEDIC3) recomienda intentar primero el acceso IV y pasar a IO solo si <strong>2 intentos IV</strong> no tienen éxito con rapidez. ${L01('4, 8, 29')}</li>
      <li><strong>FV refractaria y desfibrilación secuencial doble (DSD):</strong> tras 3 descargas fallidas consecutivas, el ERC 2025 recomienda comprobar la colocación anterolateral correcta de los parches y considerar un <strong>cambio al vector anteroposterior (AP)</strong>, pero <strong>no recomienda el uso sistemático de la DSD</strong> con dos desfibriladores y elimina por completo el puñetazo precordial. ${L01('3–4, 7, 23')}</li>
      <li><strong>Rechazo categórico del uso sistemático de calcio, NaHCO₃ y corticoides:</strong> por la señal de daño del estudio COCA, el ERC 2025 excluye del uso sistemático el calcio (con recomendación fuerte en la PCEH y débil en la PCIH), el bicarbonato sódico y los corticoides (solos o con vasopresina). ${L01('4, 8, 31')}</li>
      <li><strong>Preferencia por i-gel y ajustes claros del ventilador mecánico:</strong> entre los DSG, el ERC 2025 prefiere <strong>i-gel</strong> al tubo laríngeo; durante la RCP define el modo controlado por volumen, 6–8 mL/kg de peso corporal predicho, frecuencia de 10/min, tiempo inspiratorio de 1–1,5 s, PEEP de 0–5 cmH₂O, alarma de presión máxima de 60–70 cmH₂O y disparo por flujo desactivado. ${L01('4, 8, 26')}</li>
      <li><strong>RCP guiada por la fisiología en entornos de monitorización intensiva (quirófano/UCI):</strong> recomienda iniciar las compresiones si, con monitorización arterial invasiva, la PAS permanece &lt;50 mmHg, titular <strong>50–100 µg de adrenalina IV</strong> en lugar de 1 mg al inicio, y alcanzar una PAD ≥30 mmHg y un ETCO₂ ≥25 mmHg. ${L01('4, 8–9, 31–32')}</li>
      <li><strong>Diferencias de dosis periparada y de consciencia durante la RCP:</strong> el ERC 2025 inicia la atropina en la bradicardia con <strong>500 µg</strong> (<a href="#/dersler/resus/02b">02b</a> da 0,5–1 mg), recomienda adenosina en la taquicardia estable de QRS estrecho regular con la secuencia <strong>6 → 12 → 18 mg</strong>, respalda la descarga inicial máxima en la cardioversión de la FA y define dosis pequeñas de opioide/ketamina/midazolam para la consciencia asociada a la RCP. ${L01('3, 6, 9–10, 37–38')}</li>
    </ul>
  </div>

  <ul>
    <li><strong>Puntos destacados de 2025:</strong> destacan la ventilación eficaz, la confirmación de la posición del tubo mediante capnografía con forma de onda y la colocación correcta del parche lateral. ${L01('3–4')}</li>
    <li><strong>FV refractaria:</strong> tras tres descargas fallidas, verifique la colocación de los parches y considere pasar al vector anteroposterior. No se recomienda de forma sistemática la desfibrilación secuencial doble. ${L01('7')}</li>
  </ul>
  ${sekil('yenilik', '¿Dónde se colocan los parches de desfibrilación en el tórax?', `Para la primera descarga se prefiere la colocación anterolateral. ${L01('3, 7, 19–20')}`)}
</section>

<section class="wrap blk ders-sec" id="lt01-onleme">
  <h2>Prevención de la parada (PCIH / PCEH), bajos recursos y consciencia asociada a la RCP</h2>
  <p class="intro">La parada cardiaca intrahospitalaria se produce en aproximadamente 1,5 de cada 1000 ingresos y suele ir precedida de signos de deterioro fisiológico; las escalas de alerta precoz, los objetivos de tratamiento claros y el cribado del riesgo de muerte súbita cardiaca determinan la supervivencia antes de que la parada se produzca. ${L01('2, 6, 10–11')}</p>

  <ul>
    <li><strong>Reconocimiento precoz:</strong> una escala de alerta precoz o la preocupación clínica del personal pueden desencadenar la llamada de ayuda. ${L01('2, 10–11')}</li>
    <li><strong>Respuesta del equipo:</strong> reparta los roles al inicio del turno. El número estándar para la llamada de parada es el 2222, y la herramienta de comunicación estructurada en el relevo del paciente es SBAR. ${L01('6, 14–15')}</li>
  </ul>
  ${sekil('onleme', 'Primera decisión ante un paciente hospitalizado que empeora', `¹ Si existen dudas sobre los signos de vida, siga la rama de parada. ${L01('14')}`)}

  ${oneri(1, 'Prevención de la parada cardiaca intrahospitalaria (PCIH)', 'Recomendación de práctica clínica del ERC · Recomendación fuerte del ILCOR / certeza muy baja (formación sobre el sistema/equipo de respuesta rápida)', `<ul>
    <li><strong>Toma de decisiones compartida y plan de tratamiento:</strong> utilice la toma de decisiones compartida y la planificación anticipada de los cuidados, que integran las decisiones sobre la RCP con los planes de tratamiento en urgencias; registre estos planes de forma coherente para no privar por error de otros tratamientos indicados distintos de la RCP. ${L01('2, 10')}</li>
    <li><strong>Seguimiento y activación de la alerta precoz. Autonomía del personal:</strong> implante un sistema estandarizado de escala de alerta precoz (EWS/NEWS) para reconocer pronto a los pacientes críticos; forme y faculte a todo el personal para reconocer el deterioro agudo y pedir ayuda basándose en la preocupación clínica, además de en las constantes vitales (formación acreditada en SVA: <em>recomendación fuerte, evidencia muy baja</em>; incorporar a esta formación el trabajo en equipo y el liderazgo: <em>recomendación débil, evidencia muy baja</em>). ${L01('2, 10, 15')}</li>
    <li><strong>Sistema de respuesta, SBAR y auditoría:</strong> establezca una política clara de respuesta clínica ante constantes vitales anormales (equipo de cuidados intensivos extendidos / equipo de respuesta rápida: <em>débil/baja</em>), comunicación estructurada como SBAR en el relevo, asignación de personal y unidad acorde con la gravedad de la enfermedad, revisiones de aprendizaje tras la parada y participación en la auditoría nacional de parada cardiaca. ${L01('2, 11')}</li>
  </ul>`)}

  ${oneri(2, 'Prevención de la muerte súbita cardiaca extrahospitalaria (PCEH/MSC)', 'Recomendación de práctica clínica del ERC · Concordancia con las guías de la ESC sobre síncope y arritmias', `<ul>
    <li><strong>Epidemiología de la MSC y síntomas de alarma:</strong> la cardiopatía coronaria (CC) es responsable del 80% de los casos de MSC y las miocardiopatías no isquémicas del 10–15%; en los jóvenes destacan las cardiopatías hereditarias, las anomalías congénitas, la miocarditis y el consumo de sustancias. ${L01('6, 11')}</li>
    <li><strong>Síncope en jóvenes y cribado familiar:</strong> deben investigarse siempre los síntomas arrítmicos/isquémicos, como especialmente el síncope durante el ejercicio, en sedestación o en decúbito supino, el dolor torácico y las palpitaciones; los adultos jóvenes con síncope arrítmico deben recibir una evaluación cardiológica especializada que incluya ECG, ecocardiografía, ECG de 24 horas y prueba de esfuerzo. ${L01('6')} Los familiares de las víctimas jóvenes de MSC o las personas con riesgo hereditario deben ser cribados de forma sistemática en una clínica especializada, siguiendo las guías ESC vigentes. ${L01('6, 12')}</li>
  </ul>`)}

  ${oneri(3, 'Sistemas de atención de la PCIH y la PCEH, TOR, análisis posterior a la reanimación y entornos de bajos recursos', 'Recomendaciones del ERC y recomendaciones condicionales / débiles del ILCOR (certeza baja–muy baja)', `<ul>
    <li><strong>Estándar de equipo y de llamada en la PCIH:</strong> inicie el SVA de inmediato; los objetivos son reconocer la parada, iniciar la RCP de inmediato, desfibrilar en <strong>&lt;3 minutos</strong> en el ritmo desfibrilable, administrar adrenalina rápidamente en el no desfibrilable y tratar la causa reversible. ${L01('6')} Utilice el número estándar <strong>2222</strong> «Llamada de parada cardiaca», un equipo de respuesta inmediata, miembros con formación en liderazgo/trabajo en equipo y certificación de SVA, una reunión de reparto de roles del equipo al inicio del turno y equipamiento estandarizado. ${L01('6, 15')}</li>
    <li><strong>Límites de la terminación de la reanimación (TOR):</strong> las reglas de TOR no deben utilizarse como <strong>estrategia única</strong> para interrumpir la reanimación en la PCIH (<em>ILCOR: recomendación fuerte en contra de la regla UN10, evidencia muy baja</em>). ${L01('6, 15')} En la PCEH, los sistemas de emergencias médicas pueden considerar utilizar criterios de TOR validados según el contexto legal y cultural local (<em>recomendación condicional del ILCOR, evidencia muy baja</em>); los adultos con PCEH de origen no traumático se evalúan para su traslado a un centro de parada cardiaca según el protocolo local; se vigila la exposición del personal de emergencias a la reanimación y, si es baja, se corrige (<em>recomendación débil, evidencia muy baja</em>). ${L01('6, 16–17')}</li>
    <li><strong>Análisis posterior basado en datos y entornos con recursos limitados:</strong> analice con los reanimadores su actuación tras la reanimación a partir de los datos para mejorar la calidad de la RCP y los resultados (<em>recomendación débil, evidencia muy baja</em>). ${L01('6, 17')} En entornos de bajos recursos o limitados, las guías se adaptan a los recursos; la prevención, los primeros auxilios precoces y un enfoque en dos niveles, básico y avanzado, son la estrategia más segura. ${L01('3, 6')}</li>
  </ul>`)}

  ${oneri(4, 'Consciencia asociada a la RCP y DMC no controlada', 'Declaraciones de buena práctica del ILCOR y consenso del ERC', `<ul>
    <li><strong>Consciencia asociada a la RCP (sin RCE):</strong> en los pacientes que permanecen conscientes durante la RCP, pueden considerarse dosis pequeñas de sedantes o analgésicos (o ambos; p. ej., <strong>fentanilo, ketamina y/o midazolam</strong> en dosis bajas según el protocolo local o de cuidados intensivos) para prevenir el dolor y la angustia. ${L01('3, 6, 17')} A los pacientes conscientes <strong>nunca se les debe administrar un bloqueante neuromuscular (BNM) como único fármaco</strong>. ${L01('3, 6')}</li>
    <li><strong>Donación de órganos tras muerte circulatoria (DMC) no controlada:</strong> cuando no se consigue el RCE, puede considerarse la DMC no controlada en los centros donde existan un programa establecido y un protocolo legal/local. ${L01('10')}</li>
  </ul>`)}
</section>

<section class="wrap blk ders-sec" id="lt01-algoritma">
  <h2>Algoritmo de SVA 2025 y estrategia de desfibrilación</h2>
  <p class="intro">En el núcleo del algoritmo de SVA del ERC 2025 de la Figura 2 se encuentran las compresiones torácicas ininterrumpidas de alta calidad y una ventilación eficaz; en el ritmo desfibrilable, una primera descarga rápida y, en la FV refractaria, la colocación correcta de los parches más el cambio de vector AP; y en el ritmo no desfibrilable, la adrenalina inmediata y el tratamiento de las causas 4H–4T. ${L01('5, 7')}</p>

  <ul>
    <li><strong>Evaluación inicial:</strong> ante un paciente que no responde y no respira con normalidad, pida ayuda, inicie la RCP 30:2 y conecte el desfibrilador. ${L01('5')}</li>
    <li><strong>Fármacos tras la descarga:</strong> en la FV/TV sin pulso se administran 1 mg de adrenalina y 300 mg de amiodarona tras la tercera descarga. Tras la quinta descarga, la dosis adicional de amiodarona es de 150 mg. ${L01('5, 8')}</li>
  </ul>
  ${sekil('als', '¿Cómo se elige el tratamiento según el ritmo durante la parada?', `Si la circulación espontánea regresa, se sale del ciclo de parada y se pasa a la evaluación ABCDE. ${L01('5')}`)}

  ${oneri(5, 'DEA frente a desfibrilación manual y estrategia de desfibrilación', 'Recomendaciones del ERC · Recomendación débil del ILCOR, certeza muy baja (estrategia, parches, DSD)', `<ul>
    <li><strong>Transición entre DEA y desfibrilador manual:</strong> el desfibrilador manual solo debe ser utilizado por reanimadores capaces de reconocer el ritmo de parada de forma rápida y precisa <strong>en 5 segundos</strong> y de mantener la interrupción de las compresiones en <strong>&lt;5 segundos</strong>; los profesionales de SVA deben ser competentes tanto con el DEA como con el dispositivo manual y, si hay un DEA en el lugar, deben seguir sus indicaciones y pasar al dispositivo manual dentro de un ciclo de RCP de 2 minutos. ${L01('3, 6–7')}</li>
    <li><strong>Interrupción mínima y FV fina:</strong> mientras se carga el desfibrilador se continúa con las compresiones torácicas; la pausa antes y después de la descarga se mantiene en &lt;5 s y se vuelve de inmediato a las compresiones. La <strong>FV de cualquier amplitud (incluida la FV fina)</strong> debe recibir una descarga de inmediato. ${L01('3, 7')} Si hay signos combinados de RCE, como consciencia, movimiento voluntario, onda arterial y ascenso del ETCO₂, pueden detenerse las compresiones para comprobar el ritmo/pulso; en los dispositivos que filtran el artefacto de movimiento, si subyace una asistolia, no es necesario detenerse para comprobar el ritmo (<em>ILCOR: recomendación débil en contra del uso sistemático del filtrado de artefactos, evidencia muy baja</em>). ${L01('7, 23')}</li>
    <li><strong>Seguridad frente al fuego y RCP mecánica:</strong> la mascarilla de oxígeno, la cánula nasal o la bolsa-mascarilla se retiran del tórax y se colocan <strong>al menos a 1 m</strong>; la salida del circuito del ventilador se dirige lejos del tórax y no se desconecta el circuito conectado al DSG/TET. ${L01('7')} Con el dispositivo de RCP mecánica en funcionamiento, la descarga manual puede administrarse con seguridad sin detener las compresiones; sin embargo, mientras se hacen compresiones manuales, nunca se administra una descarga, ni siquiera con guantes. ${L01('7')}</li>
    <li><strong>Colocación de los parches (Fig. 4–5):</strong> la carga previa es aceptable para reducir el tiempo sin compresiones. ${L01('7')} Se prefieren los parches autoadhesivos a las palas (si se usan palas, se aplica una presión firme). La elección inicial es la colocación <strong>anterolateral</strong>; se comprueba que el parche apical (lateral) se sitúe en la <strong>línea axilar media</strong>, bajo la axila. ${L01('3, 7, 20')} En decúbito prono se considera una colocación <strong>biaxilar</strong> o alternativa. ${L01('7')}</li>
    <li><strong>Niveles de energía y descargas consecutivas:</strong> tras una sola descarga se aplican 2 min de RCP; solo si el desfibrilador está listo al inicio de una FV/TVsp presenciada y monitorizada en el laboratorio de cateterismo o en un área de alta dependencia, pueden considerarse <strong>como máximo 3 descargas consecutivas</strong> (a efectos de administrar adrenalina o amiodarona, las 3 primeras descargas consecutivas cuentan como una sola descarga inicial). ${L01('7, 29')} En la bifásica rectilínea/exponencial truncada, la primera descarga es de <strong>al menos 150 J</strong> y en la bifásica pulsada de <strong>130–150 J</strong>; si no hay respuesta, la energía puede aumentarse en las descargas siguientes (si se desconoce el ajuste del dispositivo, se elige el más alto; en los obesos se administra la energía estándar). ${L01('7, 22')}</li>
    <li><strong>FV refractaria (≥3 descargas) y DSD:</strong> por las limitaciones metodológicas/prácticas del estudio DOSE VF y la evidencia limitada, el ERC recomienda considerar, tras 3 descargas fallidas y la comprobación de la colocación anterolateral correcta, un <strong>cambio al vector anteroposterior (AP)</strong> con parches nuevos (parche anterior a la izquierda del esternón evitando el tejido mamario, parche posterior medial a la escápula izquierda); <strong>no recomienda el uso sistemático de la desfibrilación secuencial doble (DSD)</strong> con dos desfibriladores (<em>ILCOR: DSD o cambio de vector débil/baja–muy baja</em>). ${L01('3–4, 7, 23')} Por ahora, el análisis de la forma de onda de la FV (amplitud, etc.) no tiene lugar en la determinación del momento de la descarga. ${L01('8')}</li>
    <li><strong>Pacientes con DAI que emite descargas o con marcapasos (Fig. 6–7):</strong> si se produce una descarga del DAI mientras se hacen compresiones externas al paciente, los reanimadores pueden sentir una descarga significativa en los brazos incluso con guantes; si el DAI no logra terminar la arritmia, se administra una descarga convencional colocando los parches/palas a <strong>&gt;8 cm</strong> de la carcasa del dispositivo; si el DAI administra descargas inapropiadas, colocar un <strong>imán</strong> sobre él detiene temporalmente las descargas pero no desactiva la estimulación. ${L01('7–8, 24')}</li>
  </ul>`)}
</section>

<section class="wrap blk ders-sec" id="lt01-havayolu">
  <h2>Vía aérea, ventilación, capnografía y POCUS durante la parada</h2>
  <p class="intro">Durante la RCP se empieza con las técnicas básicas de vía aérea y se pasa de forma escalonada a métodos avanzados según la destreza del reanimador; se prefiere i-gel al tubo laríngeo, la capnografía continua con forma de onda es obligatoria para descartar la intubación esofágica y la POCUS se realiza con clips de &lt;10 segundos, sin interrumpir las compresiones. ${L01('4, 8–9, 25–26, 34')}</p>

  <ul>
    <li><strong>Vía aérea avanzada:</strong> confirme la posición del tubo traqueal con capnografía continua con forma de onda. ${L01('8')}</li>
    <li><strong>Ventilación:</strong> una vez asegurada la vía aérea avanzada, administre 10 ventilaciones por minuto sin interrumpir las compresiones. Si, con una vía aérea supraglótica, la fuga hace insuficiente la ventilación, vuelva a 30:2. ${L01('8')}</li>
  </ul>
  ${sekil('havayolu', 'Ventilación con bolsa-mascarilla', `Si hay fuga en la mascarilla o es difícil mantener la vía aérea abierta, se utiliza la técnica con dos reanimadores. ${L01('8, 25')}`)}

  ${oneri(6, 'Manejo de la vía aérea, ventilación mecánica y oxigenación', 'Recomendaciones del ERC · Recomendación débil del ILCOR, evidencia baja–moderada y declaración de buena práctica', `<ul>
    <li><strong>Enfoque escalonado y ventilación con bolsa-mascarilla:</strong> durante la RCP se empieza con las técnicas básicas (extensión de la cabeza y elevación del mentón / tracción mandibular; cánula orofaríngea/nasofaríngea) y se avanza de forma escalonada (<em>ILCOR: estrategia de bolsa-mascarilla o de vía aérea avanzada; recomendación débil, evidencia baja–moderada; en la PCEH con baja tasa de éxito de la intubación traqueal, DSG débil/baja; con alta tasa de éxito de la intubación traqueal o en la PCIH, DSG o TET débil/muy baja</em> — en AIRWAYS-2, mRS ≤3 sin diferencias: 6,4% frente a 6,8%; en PART, con el tubo laríngeo, a las 72 h 18,2% frente a 15,3%, pero con una tasa de éxito de la intubación del 51%). ${L01('8, 25')} Cada ventilación se administra en <strong>~1 segundo</strong> con un volumen que produzca una elevación normal del tórax; si es necesario, para evitar la fuga de la mascarilla se aplica la técnica de ventilación con bolsa-mascarilla <strong>con dos reanimadores</strong>; con bolsa-mascarilla se acepta la relación 30:2 o la ventilación con presión positiva durante compresiones continuas (<em>ILCOR: recomendación fuerte, evidencia alta</em>). ${L01('4, 8, 26')}</li>
    <li><strong>DSG (i-gel) e intubación traqueal (TET):</strong> cuando se usa un DSG, se prefiere <strong>i-gel</strong> al tubo laríngeo (mayores tasas de éxito y de alta hospitalaria). ${L01('4, 8, 25')} La intubación traqueal solo debe intentarla quien tenga una alta tasa de éxito (consenso de expertos: <strong>&gt;95% de éxito en ≤2 intentos</strong>), con capnografía continua con forma de onda y con una interrupción de las compresiones torácicas de <strong>&lt;5 segundos</strong>; si se dispone de videolaringoscopia, se prefiere a la laringoscopia directa. ${L01('8, 25')} Como la presión cricoidea (Sellick) puede dificultar la ventilación, <strong>no se recomienda</strong> (<em>consenso de expertos</em>). ${L01('28')} Si fallan las técnicas estándar, un reanimador formado realiza una <strong>cricotiroidotomía quirúrgica</strong> (<em>declaración de buena práctica</em>). ${L01('8, 28')}</li>
    <li><strong>Compresión continua y ajustes del ventilador:</strong> una vez colocado el TET o el DSG, se administran <strong>10 ventilaciones por minuto</strong> sin interrumpir las compresiones torácicas (si en el DSG una fuga excesiva compromete la ventilación, se hace una pausa con la relación 30:2). ${L01('8, 26')} Si se usa un ventilador mecánico, se eligen en modo controlado por volumen (o regulado por presión) los siguientes ajustes: volumen corriente de <strong>6–8 mL/kg</strong> (peso corporal predicho) o movimiento torácico visible, <strong>FiO₂ máxima</strong>, frecuencia respiratoria de <strong>10/min</strong>, tiempo inspiratorio de <strong>1–1,5 s</strong> (Tabla 1) / 1–2 s (texto), PEEP de <strong>0–5 cmH₂O</strong>, alarma de presión máxima de <strong>60–70 cmH₂O</strong> y disparo por flujo/inspiratorio <strong>desactivado</strong>; si no es eficaz, se pasa a la ventilación manual. ${L01('4, 8, 26')}</li>
    <li><strong>Titulación de oxígeno:</strong> durante la RCP se administra la FiO₂ más alta posible; tras el RCE, en cuanto se disponga de una SpO₂ fiable o de una gasometría arterial, se reduce la FiO₂ con un objetivo de <strong>SpO₂ del 94–98%</strong> (PaO₂ de <strong>10–13 kPa / 75–100 mmHg</strong>) (debe recordarse que, en los tonos de piel oscuros, la pulsioximetría puede mostrar una saturación superior a la real). ${L01('8, 25–26')}</li>
  </ul>`)}

  ${oneri(7, 'Capnografía con forma de onda y POCUS durante la parada', 'Recomendaciones del ERC', `<ul>
    <li><strong>Capnografía continua con forma de onda:</strong> la onda continua de ETCO₂ es obligatoria para descartar la colocación esofágica del tubo traqueal; además se utiliza para vigilar la calidad de la RCP y reconocer el RCE (junto con otros signos clínicos/fisiológicos), pero un valor bajo de ETCO₂ por sí solo no debe utilizarse para decidir interrumpir la reanimación. ${L01('4, 8–9')}</li>
    <li><strong>POCUS durante la parada:</strong> solo debe realizarla un operador experimentado, sin crear una interrupción adicional o prolongada de las compresiones (grabar un clip de vídeo de &lt;10 s e interpretarlo mientras continúan las compresiones); ayuda a reconocer el taponamiento cardiaco, el neumotórax a tensión y la hipovolemia. ${L01('9, 30, 34')} Sin embargo, durante la parada, <strong>la dilatación aislada del ventrículo derecho (VD) no debe utilizarse por sí sola para diagnosticar una embolia pulmonar</strong>, y la ausencia de contractilidad miocárdica tampoco debe considerarse por sí sola una indicación para terminar la RCP. ${L01('9')}</li>
  </ul>`)}
</section>

<section class="wrap blk ders-sec" id="lt01-ilac">
  <h2>Acceso vascular, fármacos, RCP con monitorización intensiva y soporte avanzado (RCPE)</h2>
  <p class="intro">En el ERC 2025, la vía IV periférica es la primera opción; la adrenalina se mantiene con recomendación fuerte, mientras que el calcio, el NaHCO₃ y los corticoides quedan fuera del uso sistemático, y en entornos de monitorización intensiva, como el quirófano o la UCI, se define una titulación guiada por objetivos fisiológicos. ${L01('4, 8–9, 29–35')}</p>

  <ul>
    <li><strong>Orden de acceso:</strong> intente primero el acceso IV. Si no se consigue con rapidez en dos intentos, considere el acceso IO. ${L01('8')}</li>
    <li><strong>Adrenalina:</strong> en el SVA estándar, la primera dosis se administra lo antes posible en el ritmo no desfibrilable y tras la tercera descarga en el ritmo desfibrilable. El intervalo de repetición es de 3–5 minutos. ${L01('8')}</li>
  </ul>
  ${sekil('ilac', '¿Cómo cambian los resultados si se obtiene primero el acceso IO o el IV?', `El cuadrado indica la estimación del efecto y la línea horizontal el intervalo de confianza del 95%. OR = 1 es el punto en que la razón entre la probabilidad de que ocurra el desenlace y la de que no ocurra es la misma en ambas estrategias. ${L01('28–29')}`)}

  ${oneri(8, 'Acceso vascular, vasopresores y antiarrítmicos', 'Grados GRADE del ILCOR y recomendaciones clínicas del ERC', `<ul>
    <li><strong>Primero IV, IO tras 2 intentos:</strong> para administrar fármacos se intenta primero el <strong>acceso IV</strong> en lugar de IO (<em>en el metaanálisis, la estrategia con prioridad IO redujo la probabilidad de RCE sostenido: OR 0,89, IC del 95% 0,80–0,99, evidencia moderada; supervivencia a 30 días OR 0,99</em>); si <strong>dos intentos IV</strong> no tienen éxito con rapidez, puede considerarse como alternativa la vía IO, y tras administrar los fármacos se lava la vía con un pequeño bolo de líquido (p. ej., 20 mL) o con una perfusión lenta. ${L01('4, 8, 29, 31')}</li>
    <li><strong>Adrenalina (recomendación fuerte, evidencia baja):</strong> el estudio PARAMEDIC2 demostró que 1 mg de adrenalina aumentaba las tasas de RCE, de ingreso hospitalario y de supervivencia hasta los 12 meses (el buen resultado neurológico es incierto). ${L01('29')} En el ritmo no desfibrilable (AESP/asistolia) se administra <strong>1 mg IV/IO lo antes posible</strong> (<em>fuerte/muy baja</em>) y en el ritmo desfibrilable <strong>1 mg tras la 3.ª descarga</strong> (<em>débil/muy baja</em>), y se repite <strong>cada 3–5 minutos</strong> mientras continúe el SVA; no se respaldan la adrenalina en dosis altas ni la <strong>vasopresina</strong>. ${L01('8, 29')} (La adrenalina IM de 5 mg se encuentra en fase de investigación.) ${L01('29')}</li>
    <li><strong>Amiodarona y lidocaína (recomendación débil, evidencia baja):</strong> a la luz del estudio ALPS y de la actualización del CoSTR de 2024, en la FV/TV sin pulso refractaria o recurrente se cuentan todas las descargas, consecutivas o intermitentes, y se administran <strong>300 mg IV de amiodarona tras la 3.ª descarga</strong> y <strong>150 mg IV adicionales tras la 5.ª descarga</strong>. ${L01('8, 29–30')} Si no se dispone de amiodarona o si así se decide localmente, la alternativa es administrar <strong>100 mg IV de lidocaína</strong> (<strong>50 mg adicionales</strong> tras la 5.ª descarga). ${L01('8, 30')} No se recomienda el magnesio sistemático (<em>débil/muy baja</em>); la evidencia es insuficiente para los betabloqueantes (landiolol/esmolol), el sotalol, el bretilio o un antiarrítmico profiláctico tras el RCE. ${L01('29–30')}</li>
  </ul>`)}

  ${oneri(9, 'Trombolíticos, líquidos y fármacos no sistemáticos (Ca²⁺, NaHCO₃, corticoides)', 'Recomendaciones del ERC y del ILCOR', `<ul>
    <li><strong>Trombolíticos (recomendación débil, certeza muy baja):</strong> solo si la causa de la parada es un <strong>tromboembolismo pulmonar (TEP)</strong> sospechado o confirmado se considera un trombolítico urgente; cuando se administra, en casos seleccionados la RCP se mantiene durante <strong>60–90 minutos</strong>. ${L01('8, 30')}</li>
    <li><strong>Fluidoterapia:</strong> solo si la parada se debe a <strong>hipovolemia</strong> o si la POCUS/los antecedentes sugieren hipovolemia, se administra suero salino isotónico o cristaloide balanceado; se evita la infusión sistemática de grandes volúmenes de líquido. ${L01('8, 30–31')}</li>
    <li><strong>Calcio, NaHCO₃ y corticoides:</strong> por la señal de daño en el ECA COCA de 391 pacientes, no se recomienda el calcio sistemático (<em>PCEH: recomendación fuerte/evidencia moderada; PCIH: débil/baja</em>; ante la sospecha de hiperpotasemia, la evidencia del ILCOR es insuficiente). ${L01('4, 8, 31')} No se recomienda el bicarbonato sódico sistemático (<em>PCEH débil/baja; PCIH débil/muy baja</em>). ${L01('8, 31')} No se recomienda el uso sistemático, fuera de un estudio clínico, de los corticoides solos o combinados con vasopresina (<em>ILCOR, en contra de añadir vasopresina + corticoide</em>). ${L01('4, 8, 31')}</li>
  </ul>`)}

  ${oneri(10, 'RCP en entornos de monitorización intensiva (guiada por la fisiología) y soporte con dispositivos/extracorpóreo', 'Nuevo apartado del ERC 2025 y recomendaciones débiles del ILCOR', `<ul>
    <li><strong>Entornos de monitorización intensiva (quirófano, UCI, laboratorio de cateterismo):</strong> según NAP7, la incidencia de parada intraoperatoria es de 3 por cada 10.000 (78% de RCE, solo 13% desfibrilable; desencadenantes: ausencia de pulso 57%, hipotensión grave 47%, caída del ETCO₂ 25%). ${L01('31')} Una caída brusca del ETCO₂ anuncia una parada o un gasto cardiaco muy bajo; si, con monitorización arterial invasiva, la <strong>PAS permanece &lt;50 mmHg</strong> pese a la intervención, debe considerarse iniciar las compresiones torácicas. ${L01('4, 8, 31')} En adultos con monitorización arterial continua se recomienda titular <strong>50–100 µg de adrenalina IV</strong> en pequeños incrementos en lugar de un bolo inicial de 1 mg (si no responde a 1 mg, se descarta la extravasación y se pasa a 1 mg cada 3–5 min); los objetivos fisiológicos pragmáticos son una <strong>presión arterial diastólica de 30 mmHg</strong> y un <strong>ETCO₂ de 25 mmHg (3,3 kPa)</strong>. ${L01('4, 8–9, 31–32')}</li>
    <li><strong>RCP mecánica, REBOA y enfriamiento:</strong> las compresiones torácicas mecánicas solo las consideran los equipos formados cuando no es práctica una compresión manual de alta calidad o esta compromete la seguridad del reanimador (p. ej., traslado, ICP, ECMO). ${L01('9, 34–35')} <strong>REBOA</strong> no se recomienda de forma sistemática fuera de un estudio clínico; tampoco se recomienda el <strong>enfriamiento durante la parada</strong> (4 ECA, n=2305, sin diferencias), salvo en la hipertermia grave. ${L01('9, 35')}</li>
    <li><strong>RCPE (recomendación débil; evidencia baja en la PCEH, muy baja en la PCIH):</strong> a la luz de los estudios ARREST, Prague OHCA, INCEPTION y EROCA, puede considerarse como tratamiento de rescate, en los centros donde se pueda aplicar, en pacientes seleccionados con PCIH y PCEH en los que no se logra el RCE con la RCP convencional (~10% de los pacientes con PCEH son candidatos). ${L01('9, 35')} Criterios de selección comunes: 3 descargas fallidas o 10 min de parada refractaria en el ritmo no desfibrilable; edad joven (límite superior de <strong>50–75 años</strong>), ausencia de fragilidad/comorbilidad mayor, parada presenciada y RCP inmediata (<strong>tiempo sin flujo ≤5 min</strong>), ritmo inicial desfibrilable o AESP y un tiempo corto de bajo flujo. ${L01('35–36')}</li>
  </ul>`)}
</section>

<section class="wrap blk ders-sec" id="lt01-aritmi">
  <h2>Taquiarritmias periparada (Fig. 8) y bradicardia (Fig. 9)</h2>
  <p class="intro">La guía de 2025 renueva el apartado «taquicardias» como «taquiarritmias», y destaca los 4 signos que amenazan la vida y la cardioversión eléctrica sincronizada con la onda R en las arritmias inestables inmediatamente posteriores al RCE. ${L01('4, 9–10, 36–38')}</p>

  <ul>
    <li><strong>Descarga sincronizada:</strong> la energía inicial es la salida máxima del dispositivo en la fibrilación auricular, de 70–120 J en el aleteo auricular o la TSV paroxística, y de 120–150 J en la TV con pulso. ${L01('9–10')}</li>
    <li><strong>Bradicardia:</strong> en el paciente adecuado, la atropina se inicia con 500 µg IV y, si es necesario, se repite cada 3–5 minutos hasta un total de 3 mg. Evite la atropina en el trasplante cardiaco o en el bloqueo AV de alto grado con QRS ancho. ${L01('10, 38')}</li>
  </ul>
  ${sekil('aritmi', 'Decisiones que cambian el tratamiento en la taquiarritmia y la bradicardia', `La rama de taquiarritmia es para ritmos de origen anormal. En la taquicardia sinusal, trate la causa subyacente. ${L01('37–38')}`)}

  ${oneri(11, 'Taquiarritmias periparada (Figura 8)', 'Algoritmo del ERC y concordancia con la ESC', `<ul>
    <li><strong>ABCDE inicial y 4 signos que amenazan la vida:</strong> si la SpO₂ es &lt;94%, administre O₂, monitorice, canalice una vía IV, realice un ECG de 12 derivaciones y trate la causa; si existen signos que amenazan la vida — <strong>(1) shock (PAS &lt;90 mmHg + hipoperfusión), (2) síncope, (3) insuficiencia cardiaca grave (edema pulmonar / PVY↑), (4) isquemia miocárdica</strong> — o una arritmia inmediatamente posterior al RCE, la opción preferida es la <strong>cardioversión eléctrica sincronizada con la onda R</strong> (≤3 intentos; si el paciente está consciente, con anestesia/sedación, atendiendo al riesgo de deterioro hemodinámico). ${L01('9, 37')}</li>
    <li><strong>Energías de la descarga inicial y paciente inestable que no responde:</strong> en la fibrilación auricular es razonable emplear la <strong>energía máxima desde el inicio</strong> en lugar de aumentarla de forma escalonada; en el aleteo auricular y la TSV paroxística, <strong>70–120 J</strong> (después, aumento escalonado); en la TV con pulso, <strong>120–150 J</strong>. ${L01('9')} Si fracasa, se repite la descarga tras <strong>300 mg IV de amiodarona (10–20 min)</strong> o <strong>10–15 mg/kg de procainamida (máx. 1 g, 20 min)</strong> (a la carga de amiodarona puede seguir una perfusión de 900 mg en 24 horas). ${L01('9, 37')} La taquicardia sinusal no forma parte de este algoritmo; controle la frecuencia no con fármacos o descargas, sino corrigiendo la causa subyacente. ${L01('37')}</li>
    <li><strong>QRS estrecho estable (&lt;0,12 s):</strong> si es <em>regular</em>, maniobra vagal → si no es eficaz (y no hay preexcitación), bolo IV rápido de <strong>adenosina 6 mg → 12 mg → 18 mg</strong> → si no es eficaz, verapamilo o betabloqueante → si no es eficaz, descarga sincronizada. ${L01('37')} Si es <em>irregular</em> (probablemente FA), con FEVI &gt;40%, betabloqueante/verapamilo/diltiazem/digoxina; con <strong>FEVI &lt;40%</strong>, para mantener la frecuencia cardiaca &lt;110 lpm, la dosis más baja de betabloqueante y, si es necesario, digoxina (amiodarona si hay inestabilidad aguda y una reducción grave de la FEVI); en la FA de &gt;24 horas se considera la anticoagulación. ${L01('10, 37')}</li>
    <li><strong>QRS ancho estable (≥0,12 s):</strong> si es <em>regular</em>, ante una TV o una cardiopatía estructural sin alto riesgo de sedación (concordante con la ESC), se recomienda la <strong>cardioversión sincronizada</strong>; si la sedación es arriesgada, se administran <strong>10–15 mg/kg de procainamida (20 min)</strong> o, si está contraindicada o no se dispone de ella, <strong>300 mg IV de amiodarona (10–60 min + 900 mg/24 h)</strong>. ${L01('9, 36–37')} Si es <em>irregular</em>, en la FA preexcitada, procainamida o cardioversión; en la <strong>TV polimórfica con QT largo (torsades de pointes)</strong>, se eliminan los desencadenantes y se administran <strong>8 mmol de Mg²⁺ IV (10 min)</strong> + aumento de la frecuencia (isoprenalina/marcapasos temporal), y <strong>se evita la amiodarona</strong>. ${L01('36–37')}</li>
  </ul>`)}

  ${oneri(12, 'Bradicardia periparada (Figura 9)', 'Algoritmo del ERC', `<ul>
    <li><strong>Primer paso si hay signos que amenazan la vida:</strong> se administran <strong>500 µg de atropina IV (IO)</strong> y, si la respuesta es insuficiente, se repiten <strong>cada 3–5 minutos hasta un total máximo de 3 mg</strong>. ${L01('10, 38')}</li>
    <li><strong>Criterios de riesgo de asistolia:</strong> aunque no haya signos que amenacen la vida, si existe uno de estos 4 riesgos de asistolia se pasa a las medidas temporales: (1) asistolia reciente, (2) bloqueo AV de Mobitz tipo II, (3) bloqueo cardiaco completo con QRS ancho, (4) pausa ventricular de <strong>&gt;3 segundos</strong>; si no hay ninguno, se observa. ${L01('38')}</li>
    <li><strong>Fármacos de segunda línea, contraindicaciones y marcapasos:</strong> si la atropina es ineficaz, se aplica una perfusión de <strong>isoprenalina (inicio de 5 µg/min)</strong> o de <strong>adrenalina (2–10 µg/min)</strong>, fármacos alternativos (dopamina; <strong>glucagón</strong> en la intoxicación por betabloqueantes/antagonistas del calcio; glicopirrolato en lugar de atropina) y/o <strong>marcapasos transcutáneo</strong> como puente, y se prepara pronto el <strong>marcapasos transvenoso</strong>. ${L01('10, 38')} <strong>En los pacientes con trasplante cardiaco NUNCA debe administrarse atropina</strong> (puede causar un bloqueo AV de alto grado o un paro sinusal); en el trasplante cardiaco y en la lesión medular se considera <strong>aminofilina 100–200 mg</strong> IV lenta; en el bloqueo AV de alto grado con QRS ancho la atropina tampoco es eficaz y puede empeorar el bloqueo. ${L01('10')} Si no hay respuesta a los fármacos y el marcapasos no está listo, mientras tanto puede intentarse la <strong>estimulación cardiaca por percusión con el puño</strong>; ante el diagnóstico de asistolia, se comprueba siempre el ECG en busca de <strong>ondas P</strong> que pudieran responder al marcapasos. ${L01('10')}</li>
  </ul>`)}
</section>

<section class="wrap blk ders-sec" id="lt01-p1">
  <h2>Part I · Práctica de MTF (varias afirmaciones verdaderas o falsas)</h2>
  <p class="intro">3 preguntas con cinco afirmaciones de verdadero o falso cada una sobre la guía de SVA del adulto del ERC 2025. Abarcan el acceso vascular, la desfibrilación, la vía aérea y la ventilación, las recomendaciones GRADE sobre fármacos, la RCP con monitorización intensiva y el manejo de las arritmias periparada.</p>
  <div data-viz="mtf" data-q="lt01-1"></div>
  <div data-viz="mtf" data-q="lt01-2"></div>
  <div data-viz="mtf" data-q="lt01-3"></div>
</section>

<section class="wrap blk ders-sec" id="lt01-p2">
  <h2>Part II · SOE 3 · RCP intraoperatoria con monitorización intensiva y FV refractaria</h2>
  <div class="card soe-soru">
    <h3>Pregunta inicial</h3>
    <p>En un paciente de 64 años en una unidad de cuidados intensivos cardiotorácicos tras un bypass coronario, con ventilación mecánica y monitorización con catéter arterial invasivo, la presión arterial sistólica desciende a 44 mmHg pese al soporte vasopresor y el paciente presenta después actividad eléctrica sin pulso; el ETCO₂ cae bruscamente a 11 mmHg y, 2 minutos después, el ritmo pasa a fibrilación ventricular. Según la guía ERC 2025, explique su manejo en cuanto al umbral para las compresiones torácicas, la estrategia inicial de adrenalina, los ajustes del ventilador mecánico, el abordaje de desfibrilación de la FV refractaria y el uso de calcio/bicarbonato.</p>
  </div>
  <h3>Esquema de respuesta</h3>
  <ol class="iskelet">
    <li><strong>Inicio de la RCP con monitorización intensiva y adrenalina inicial:</strong> como, con monitorización arterial invasiva, la PAS permanece &lt;50 mmHg pese a las intervenciones, se inician las compresiones torácicas (la caída brusca del ETCO₂ indica bajo gasto o parada). En lugar de 1 mg completo desde el primer momento, se recomienda titular <strong>50–100 µg de adrenalina IV</strong> en pequeños incrementos (si no hay respuesta tras 1 mg en total, se descarta la extravasación y se pasa a 1 mg cada 3–5 min); los objetivos fisiológicos son una PAD de <strong>30 mmHg</strong> y un ETCO₂ de <strong>25 mmHg</strong>. ${L01('4, 8–9, 31–32')}</li>
    <li><strong>Ajustes del ventilador mecánico y control del TET:</strong> como el paciente está intubado, se vigilan la posición del tubo y la calidad de la RCP con capnografía continua con forma de onda; el ventilador se ajusta en modo controlado por volumen con un VT de <strong>6–8 mL/kg</strong> de peso corporal predicho, FiO₂ máxima, frecuencia de <strong>10/min</strong>, tiempo inspiratorio de 1–1,5 s, PEEP de <strong>0–5 cmH₂O</strong>, alarma de presión máxima de <strong>60–70 cmH₂O</strong> y disparo por flujo desactivado. ${L01('4, 8, 26')}</li>
    <li><strong>Desfibrilación, FV refractaria y momento de administración de los fármacos:</strong> se aplica una descarga bifásica de ≥150 J con parches anterolaterales (pausa &lt;5 s; salida de O₂ lejos del tórax); tras 3 descargas fallidas se administran <strong>300 mg IV</strong> de amiodarona (+150 mg en la 5.ª descarga) y, tras verificar la colocación anterolateral correcta, se considera un <strong>cambio al vector anteroposterior</strong>; la desfibrilación secuencial doble (DSD) no se aplica de forma sistemática. ${L01('3–4, 7–8')}</li>
    <li><strong>Rechazo del uso sistemático de calcio o bicarbonato y objetivos tras el RCE:</strong> salvo una indicación muy específica, no se administra calcio ni bicarbonato sódico de forma sistemática; tras el RCE, la FiO₂ se titula hasta una SpO₂ del <strong>94–98%</strong> y se buscan las causas reversibles con un ECG de 12 derivaciones y, si es necesario, una POCUS urgente (clip de &lt;10 s). ${L01('5, 8–9, 31')}</li>
  </ol>
  <div class="note"><b>Dibuje/Explique.</b> Esquematice las ramas desfibrilable y no desfibrilable del algoritmo de SVA del ERC 2025 (Fig. 2), los objetivos fisiológicos de monitorización intensiva y cuándo administrar los fármacos y cuándo cambiar de vector en relación con la 3.ª y la 5.ª descarga. ${L01('5, 7–9')}</div>
  <div class="note plain"><b>Posibles preguntas adicionales.</b> El examinador puede plantear las siguientes preguntas: (1) Si un paciente con trasplante cardiaco desarrolla una bradicardia hemodinámicamente inestable, ¿por qué se prefiere aminofilina a atropina? ${L01('10')} (2) Al elegir un DSG frente al TET en quirófano, ¿por qué recomienda el ERC 2025 i-gel? ${L01('4, 8, 25')} (3) ¿Qué abordaje farmacológico se sigue en un paciente que recupera la consciencia durante la RCP (consciencia inducida por la RCP)? ${L01('3, 6')}</div>
</section>

<section class="wrap blk ders-sec" id="lt01-ozet">
  <h2>Resumen · Recomendaciones para recordar</h2>
  <ul class="ozet">
    <li><strong>Primero el acceso IV:</strong> en la parada del adulto se intenta primero la vía IV periférica; solo si 2 intentos IV no tienen éxito con rapidez se pasa a la vía IO. ${L01('4, 8, 29')}</li>
    <li><strong>Parche correcto y FV refractaria:</strong> en la colocación anterolateral, el parche apical debe estar en la línea axilar media; tras ≥3 descargas fallidas se considera un <strong>cambio al vector anteroposterior</strong> en lugar de la DSD (bifásica ≥150 J, pausa &lt;5 s). ${L01('3, 7, 23')}</li>
    <li><strong>Vía aérea y ventilador:</strong> entre los DSG se prefiere <strong>i-gel</strong>; la posición del TET se confirma con capnografía continua con forma de onda; en el ventilador, modo controlado por volumen de 6–8 mL/kg, 10/min, PEEP 0–5, alarma 60–70 y disparo por flujo desactivado. ${L01('4, 8, 25–26')}</li>
    <li><strong>Certeza de la evidencia sobre los fármacos:</strong> se mantiene la recomendación fuerte de administrar 1 mg de adrenalina y se desaconseja el uso sistemático de calcio (señal de daño en COCA), bicarbonato sódico y corticoides; el trombolítico se considera solo ante sospecha de TEP (60–90 min de RCP). ${L01('4, 8, 29–31')}</li>
    <li><strong>RCP con monitorización intensiva:</strong> con monitorización arterial invasiva, se inician las compresiones con PAS &lt;50 mmHg, se titulan 50–100 µg de adrenalina al inicio y se persiguen una PAD de 30 mmHg y un ETCO₂ de 25 mmHg. ${L01('4, 8–9, 31–32')}</li>
    <li><strong>Arritmia periparada y bradicardia del trasplante:</strong> en la taquiarritmia inestable, descarga sincronizada con la R (FA a energía máxima, aleteo auricular/TSV paroxística 70–120 J, TV 120–150 J); en la bradicardia del trasplante cardiaco la atropina está prohibida y se administra aminofilina (100–200 mg). ${L01('9–10, 37–38')}</li>
  </ul>
  <div data-viz="tamam" data-modul="literatur" data-bolum="01"></div>
  <nav class="ders-gec" aria-label="Entre lecciones">
    <a href="#/dersler/literatur">← Índice</a>
    <a href="#/dersler/literatur/02">Siguiente: ERC–ESICM 2025: cuidados tras la parada cardiaca →</a>
  </nav>
</section>`
  };

  function soru(no, kok, kaynak, onermeler) {
    return { no, kok, kaynak, kagit: 'Paper B · Literatura actual', onermeler };
  }

  VERI.sorular['lt01-1'] = soru(
    1,
    '¿Cuáles de las siguientes afirmaciones sobre las recomendaciones de la guía de SVA del adulto del ERC 2025 en acceso vascular, estrategia de desfibrilación y consciencia durante la RCP son verdaderas?',
    'L01 · ERC 2025 · Acceso, desfibrilación y consciencia',
    [
      {
        t: 'En la parada cardiaca del adulto, para administrar fármacos debe intentarse primero la vía intravenosa (IV) periférica, pero si no se consigue con rapidez en dos intentos, debe considerarse la vía intraósea (IO).',
        d: true,
        n: 'Verdadero. Tras los datos que muestran que la estrategia con prioridad IO reduce la probabilidad de RCE sostenido, el ERC 2025 recomienda pasar a IO tras dos intentos IV [[L01 s. 4, 8, 29]].'
      },
      {
        t: 'En la fibrilación ventricular refractaria con tres descargas fallidas consecutivas, la desfibrilación secuencial doble (DSD) con dos desfibriladores debe aplicarse de forma sistemática porque se ha demostrado su superioridad sobre el tratamiento estándar.',
        d: false,
        n: 'Falso. Por las dificultades prácticas y la evidencia limitada, el ERC 2025 no recomienda el uso sistemático de la DSD; en su lugar, tras comprobar la colocación anterolateral correcta de los parches, se considera un cambio al vector anteroposterior [[L01 s. 3–4, 7, 23]].'
      },
      {
        t: 'En los pacientes que recuperan la consciencia durante la RCP sin RCE, administrar un bloqueante neuromuscular como único fármaco es una opción segura para reducir el dolor y la angustia.',
        d: false,
        n: 'Falso. En la consciencia asociada a la RCP pueden considerarse dosis pequeñas de sedantes/analgésicos (opioide, ketamina, midazolam), pero nunca debe administrarse un bloqueante neuromuscular como único fármaco a los pacientes conscientes [[L01 s. 3, 6]].'
      },
      {
        t: 'En los desfibriladores con onda bifásica rectilínea o exponencial truncada, la energía de la primera descarga en el adulto debe ser de al menos 150 J, y también en los pacientes obesos debe usarse el nivel de energía estándar.',
        d: true,
        n: 'Verdadero. En la bifásica rectilínea/BTE, la primera descarga es de ≥150 J (130–150 J en la bifásica pulsada) y en los obesos también se aplica la energía estándar [[L01 s. 7, 22]].'
      },
      {
        t: 'El puñetazo precordial se ha eliminado por completo de la guía de SVA del adulto del ERC 2025.',
        d: true,
        n: 'Verdadero. La Tabla 1 indica claramente que el puñetazo precordial ya no figura en la guía de 2025 [[L01 s. 3]].'
      }
    ]
  );

  VERI.sorular['lt01-2'] = soru(
    2,
    '¿Cuáles de las siguientes afirmaciones sobre las recomendaciones de la guía ERC 2025 en vía aérea, ventilación mecánica, POCUS y fármacos son verdaderas?',
    'L01 · ERC 2025 · Vía aérea, POCUS y fármacos',
    [
      {
        t: 'Si durante la RCP se usa un ventilador mecánico, debe ajustarse en modo controlado por volumen a 6–8 mL/kg (peso corporal predicho), frecuencia de 10/min, PEEP de 0–5 cmH₂O y alarma de presión máxima de 60–70 cmH₂O, y dejarse activado el disparo por flujo inspiratorio.',
        d: false,
        n: 'Falso. Los ajustes son correctos, pero la guía recomienda desactivar el disparo inspiratorio/por flujo [[L01 s. 4, 8, 26–27]].'
      },
      {
        t: 'Cuando se elige un dispositivo supraglótico (DSG), el ERC 2025 prefiere i-gel al tubo laríngeo.',
        d: true,
        n: 'Verdadero. Como nueva recomendación de la guía de 2025, cuando se usa un DSG se prefiere i-gel al tubo laríngeo [[L01 s. 4, 8, 25]].'
      },
      {
        t: 'La dilatación aislada del ventrículo derecho observada mediante POCUS durante la parada basta por sí sola para diagnosticar una embolia pulmonar e iniciar un trombolítico.',
        d: false,
        n: 'Falso. Durante la RCP, el ventrículo derecho puede dilatarse con independencia de la causa de la parada; la dilatación aislada del VD no debe utilizarse por sí sola para diagnosticar un TEP [[L01 s. 9, 34]].'
      },
      {
        t: 'A la luz de la evidencia actual, incluido el estudio COCA, el ERC 2025 no recomienda el uso sistemático de calcio y bicarbonato sódico en la parada cardiaca, salvo una indicación específica.',
        d: true,
        n: 'Verdadero. El calcio sistemático se rechaza con recomendación fuerte/evidencia moderada en la PCEH y débil/baja en la PCIH, y el NaHCO₃ sistemático con recomendación débil [[L01 s. 4, 8, 31]].'
      },
      {
        t: 'En los pacientes seleccionados que reciben un trombolítico por sospecha o diagnóstico de embolia pulmonar, debe considerarse continuar la reanimación durante 60–90 minutos.',
        d: true,
        n: 'Verdadero. El trombolítico se considera solo ante un TEP sospechado o confirmado y, cuando se administra, se recomienda mantener la RCP 60–90 min [[L01 s. 8, 30]].'
      }
    ]
  );

  VERI.sorular['lt01-3'] = soru(
    3,
    '¿Cuáles de las siguientes afirmaciones sobre las recomendaciones de la guía ERC 2025 en RCP guiada por la fisiología en entornos de monitorización intensiva y en arritmias periparada son verdaderas?',
    'L01 · ERC 2025 · RCP guiada por la fisiología y arritmias',
    [
      {
        t: 'En un paciente con trasplante cardiaco y una bradicardia sintomática que amenaza la vida, se deben administrar rápidamente 500 µg de atropina IV como tratamiento de primera línea.',
        d: false,
        n: 'Falso. En los pacientes con trasplante cardiaco la atropina nunca se administra, porque puede provocar un bloqueo AV de alto grado e incluso un paro sinusal; en su lugar se usa aminofilina (100–200 mg) [[L01 s. 10]].'
      },
      {
        t: 'En un adulto con monitorización intraarterial continua de la presión, si la presión sistólica permanece por debajo de 50 mmHg pese a las intervenciones, debe considerarse iniciar las compresiones torácicas.',
        d: true,
        n: 'Verdadero. Como una PAS <50 mmHg suele corresponder a un pulso no palpable, se recomienda iniciar las compresiones para mantener el flujo cerebral y coronario [[L01 s. 4, 8, 31]].'
      },
      {
        t: 'En un paciente con monitorización intraarterial continua, se recomienda empezar la adrenalina al inicio de la RCP con pequeños incrementos IV de 50–100 µg en lugar de un bolo de 1 mg.',
        d: true,
        n: 'Verdadero. En la RCP guiada por la fisiología se recomiendan pequeños incrementos (50–100 µg) al inicio y, como objetivos pragmáticos, una PAD de 30 mmHg y un ETCO₂ de 25 mmHg [[L01 s. 4, 9]].'
      },
      {
        t: 'Cuando se diagnostica asistolia, investigar si hay ondas P en el ECG es clínicamente innecesario, porque estos pacientes nunca responden al marcapasos.',
        d: false,
        n: 'Falso. A diferencia de la asistolia verdadera, la presencia de ondas P (pausa ventricular) aumenta la probabilidad de responder al marcapasos cardiaco [[L01 s. 10]].'
      },
      {
        t: 'En la cardioversión eléctrica sincronizada urgente de la fibrilación auricular, la guía ERC 2025 recomienda usar la energía máxima del desfibrilador en la primera descarga en lugar de aumentarla de forma escalonada.',
        d: true,
        n: 'Verdadero. Según los datos actuales, la energía máxima del desfibrilador desde el inicio se señala como estrategia razonable en la cardioversión de la FA [[L01 s. 9]].'
      }
    ]
  );
})();
