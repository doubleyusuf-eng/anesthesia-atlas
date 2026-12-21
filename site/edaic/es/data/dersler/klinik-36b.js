VERI.sorular = VERI.sorular || {};
(function () {
  'use strict';

  const K8 = (s) => `[[K8 C2 s. ${s}]]`;
  const sekil = (id, baslik, alt = '') =>
    `<div class="viz"><div class="viz-head"><h3>${baslik}</h3></div><div data-viz="kl36b_${id}"></div><p class="viz-cap" aria-live="polite"></p>${alt ? `<p class="viz-foot">${alt}</p>` : ''}</div>`;

  const NAV = [
    ['engel', 'Contraindicaciones'],
    ['ozel', 'Situaciones de riesgo'],
    ['last', 'Toxicidad (TSAL)'],
    ['siklik', '¿Con qué frecuencia?'],
    ['igne', 'Elección de la aguja'],
    ['doz', 'Fármaco y dosis máxima'],
    ['stim', 'Neuroestimulador'],
    ['us', 'Ecografía'],
    ['guvenlik', 'Práctica segura'],
    ['derlenme', 'Recuperación y alta'],
    ['p1', 'Part I'],
    ['p2', 'Part II'],
    ['ozet', 'Resumen']
  ];

  SAYFALAR['dersler/klinik/36b'] = {
    grup: 'dersler',
    eyebrow: 'Clínica · Capítulo 36 · Lección 36b · suplemento de Miller',
    baslik: 'Seguridad de la anestesia regional pediátrica, contraindicaciones, TSAL, equipos/dosis máximas y principios de la ecografía',
    lede: `El bloqueo regional en el niño suele realizarse con anestesia general. ${K8(822)} La anestesia general oculta los síntomas neurológicos precoces. ${K8(818)} La seguridad depende de seleccionar bien al paciente y la aguja, ajustar la dosis al peso, administrar una dosis de prueba y vigilar al niño durante la recuperación. ${K8('818–823')}`,
    html: `
<nav class="wrap ders-nav" aria-label="En esta lección">${NAV.map(([id, ad], i) => `<button type="button" data-scroll="kl36b-${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="kl36b-engel">
  <h2>¿Quién no debe recibir un bloqueo?</h2>
  <p class="intro">En el bloqueo neuroaxial hay muchas contraindicaciones absolutas; en el bloqueo periférico, la única contraindicación médica absoluta es la alergia verdadera al anestésico local. ${K8(817)}</p>
  ${sekil('engel', 'El mismo problema, dos decisiones distintas: bloqueo neuroaxial y bloqueo periférico', `Dibujo esquemático. Las decisiones proceden del texto del libro. ${K8(817)}`)}
  <div class="cols">
    <div class="card">
      <h3>Bloqueo neuroaxial: contraindicaciones absolutas</h3>
      <ul>
        <li><b>Trastorno grave de la coagulación:</b> congénito (hemofilia), adquirido (coagulación intravascular diseminada) o debido al tratamiento. ${K8(817)}</li>
        <li><b>Infección grave:</b> septicemia, meningitis. ${K8(817)}</li>
        <li><b>Tumor intracraneal</b> con aumento de la presión intracraneal. ${K8(817)}</li>
        <li><b>Alergia verdadera al anestésico local;</b> es muy rara incluso con los aminoésteres. ${K8(817)}</li>
        <li><b>Algunas quimioterapias</b> (p. ej., cisplatino): pueden causar una lesión neurológica subclínica que el bloqueo podría agravar de forma aguda. ${K8(817)}</li>
        <li><b>Hipovolemia sin tratar.</b> ${K8(817)}</li>
        <li><b>Lesión cutánea o subcutánea en el punto de entrada:</b> infección, angioma, distrofia, tatuaje; no importa la causa. ${K8(817)}</li>
        <li><b>Rechazo de los padres:</b> es una contraindicación absoluta no médica. ${K8(817)}</li>
      </ul>
    </div>
    <div class="card">
      <h3>Bloqueo periférico: más flexible</h3>
      <ul>
        <li><b>La coagulopatía</b> es menos peligrosa. ${K8(817)} Aun así, por si se lesiona la arteria, evite los lugares donde no se pueda comprimir: los bloqueos infraclavicular del plexo braquial y del compartimento del psoas. ${K8(817)}</li>
        <li><b>La septicemia</b> no es una contraindicación absoluta si se espera un beneficio claro. ${K8(817)}</li>
        <li><b>La infección cutánea en el punto de entrada</b> se tiene en cuenta, sobre todo si se va a colocar un catéter. ${K8(817)}</li>
        <li><b>La hipovolemia</b> se corrige de forma preferente; como el efecto hemodinámico es mínimo, no contraindica el bloqueo. ${K8(817)}</li>
      </ul>
    </div>
  </div>
  <p>Las contraindicaciones corregibles se reevalúan tras el tratamiento. ${K8(817)} Se puede realizar un bloqueo central una vez corregida la hipovolemia, tras administrar factor VIII al niño con hemofilia A o cuando la septicemia se ha tratado con antibióticos eficaces. ${K8(817)} La condición es que el beneficio supere claramente al riesgo en comparación con otros métodos de analgesia. ${K8(817)}</p>
  <p>En el niño con una derivación, algunos autores consideran aceptable el bloqueo caudal bajo profilaxis antibiótica. ${K8(817)} Un estudio unicéntrico mostró que el bloqueo caudal puede realizarse con seguridad en niños con derivación ventriculoperitoneal. ${K8(817)} Las contraindicaciones en el adulto y los plazos de los anticoagulantes están en la <a href="#/dersler/klinik/22b">lección de bloqueo neuroaxial</a>.</p>
</section>

<section class="wrap blk ders-sec" id="kl36b-ozel">
  <h2>Síndrome compartimental, drepanocitosis y problemas de la columna</h2>
  <p class="intro">Dejar al niño con dolor por miedo al síndrome compartimental no es aceptable ni médica ni éticamente; la solución no es suprimir la analgesia, sino vigilar la extremidad. ${K8(817)}</p>
  ${sekil('kompartman', '¿Cómo se mide la presión intracompartimental?', `Corte esquemático; el libro no da un umbral de presión. ${K8(817)}`)}
  <p>En el niño las fracturas son muy frecuentes y el síndrome compartimental es muy raro. ${K8(817)} El dolor intenso aparece tanto si el síndrome progresa como si no. ${K8(817)} El dolor insoportable, en cambio, es un signo <b>tardío</b>, no precoz. ${K8(817)} Una analgesia adecuada, incluida la epidural continua, no impide el diagnóstico precoz; la auditoría nacional británica sobre la epidural pediátrica lo confirmó. ${K8(817)} La Sociedad Europea de Anestesia Regional y la ASRA han publicado una guía conjunta sobre este tema. ${K8(817)}</p>
  <div class="cols">
    <div class="card">
      <h3>En todo niño con riesgo</h3>
      <ul>
        <li>Establezca una vigilancia adecuada; el libro señala que a menudo no se hace ni siquiera en los hospitales universitarios. ${K8(817)}</li>
        <li>Evite el yeso cerrado. ${K8(817)}</li>
        <li>Evalúe clínicamente con frecuencia la perfusión distal y la oxigenación tisular. ${K8(817)}</li>
        <li>Monitorice de forma no invasiva la presión intracompartimental; no es 100% fiable. ${K8(817)}</li>
        <li>El libro incluye también la reducción cerrada en la fractura supracondílea de húmero. ${K8(817)}</li>
      </ul>
    </div>
    <div class="card">
      <h3>Si el riesgo es alto: medición invasiva</h3>
      <ul>
        <li>Fractura desplazada de húmero. ${K8(817)}</li>
        <li>Clavo intramedular en la tibia o el radio. ${K8(817)}</li>
        <li>Paciente hipervolémico. ${K8(817)}</li>
        <li>La medición se hace cerca de la fractura. ${K8(817)} Bastan una cánula venosa, una vía intravenosa y un manómetro como el que se usa para medir la presión venosa central. El método es sencillo y económico. ${K8(817)}</li>
      </ul>
    </div>
  </div>
  <div class="note plain"><b>Nota del Atlas.</b> El libro incluye entre las medidas la inmovilización del codo con un ángulo superior a 90 grados, pero no indica cómo se mide el ángulo. ${K8(817)} Si el codo se <em>flexiona</em> más de 90 grados, aumenta la presión compartimental del antebrazo; es una posición que debe evitarse.</div>

  <h3>Drepanocitosis</h3>
  <p>En estos niños la desaturación puede provocar hemólisis. ${K8(817)} Si la hemoconcentración, el shock o el torniquete enlentecen el flujo sanguíneo local, las microtrombosis diseminadas causan crisis de dolor intenso recurrentes. ${K8(817)} Si hay riesgo de hipoxemia o de deterioro hemodinámico (enfermedad respiratoria, cirugía con mucho sangrado, torniquete), se evita sobre todo el bloqueo neuroaxial. ${K8(817)} Por otra parte, se ha demostrado que la anestesia regional mejora los síntomas y reduce el dolor en estos pacientes. ${K8(817)} El tratamiento general de la enfermedad está en la <a href="#/dersler/klinik/25c">25c</a>.</p>

  <h3>Columna y sistema nervioso</h3>
  ${sekil('sirt', 'Mire la espalda: pistas de médula anclada', `Dibujo esquemático. ${K8(817)}`)}
  <div class="tbl-wrap"><table class="tbl">
    <thead><tr><th>Situación</th><th>Bloqueo neuroaxial</th></tr></thead>
    <tbody>
      <tr><td>Hemivértebra, espina bífida oculta, enfermedad de Scheuermann (malformación pequeña o limitada)</td><td>No es una contraindicación ${K8(817)}</td></tr>
      <tr><td>Malformación vertebral extensa, fusión espinal, mielomeningocele, espina bífida abierta, espondilolistesis avanzada</td><td>Contraindicación relativa ${K8(817)}</td></tr>
      <tr><td>Médula anclada (tethered cord)</td><td>Según algunos autores no es una contraindicación; puede preferirse un método de analgesia distinto del epidural ${K8(817)}</td></tr>
      <tr><td>Parálisis cerebral, cifoescoliosis y muchos síndromes</td><td>Suponen más una dificultad técnica que una contraindicación ${K8(817)}</td></tr>
      <tr><td>Epilepsia controlada</td><td>No es una contraindicación ${K8(817)}</td></tr>
      <tr><td>Trastorno previo del sistema nervioso central, enfermedad axonal degenerativa</td><td>Se ha considerado al menos una contraindicación relativa; no hay datos de que el bloqueo agrave la enfermedad ${K8(817)}</td></tr>
    </tbody>
  </table></div>
  <p>Según K8, la médula anclada no es rara y se diagnostica mal con frecuencia. ${K8(817)} También deben despertar sospecha los signos nerviosos pélvicos, como una alteración leve del esfínter o una disestesia perineal. ${K8(817)} La ecografía ayuda en el diagnóstico. ${K8(817)}</p>
</section>

<section class="wrap blk ders-sec" id="kl36b-last">
  <h2>De la lesión local a la toxicidad sistémica</h2>
  <p class="intro">En el niño con anestesia general, el primer signo de toxicidad sistémica por anestésicos locales (TSAL) puede ser una alteración de la conducción visible en el monitor en lugar de acúfenos. ${K8(818)}</p>
  ${sekil('last', '¿Cómo se altera el ECG en la TSAL?', `Las formas de onda son esquemáticas. ${K8(818)}`)}
  <p>Las complicaciones pueden ser locales, regionales o sistémicas. ${K8(818)} La toxicidad sistémica cardiaca o neurológica se debe sobre todo a una inyección intravascular accidental y, más raramente, a una sobredosis. ${K8(818)} El bloqueo de los canales de sodio y potasio conduce a la insuficiencia cardiaca. ${K8(818)} La anestesia general oculta los síntomas neurológicos precoces, como los acúfenos, la debilidad y el sabor metálico en la boca. ${K8(818)} El detalle del mecanismo está en la <a href="#/dersler/farmakoloji/11a">lección de anestésicos locales</a>.</p>
  <div class="cols">
    <div class="card">
      <h3>¿Por qué es distinto el niño?</h3>
      <ul>
        <li>Los signos cardiovasculares no preceden a los síntomas neurológicos; son <b>simultáneos</b> a la toxicidad cerebral. ${K8(818)}</li>
        <li>Una frecuencia cardiaca alta puede aumentar el riesgo de cardiotoxicidad. ${K8(818)}</li>
        <li>La concentración de glucoproteína ácida alfa-1 (AGP), a la que se une el fármaco, es baja al nacer y tiende a alcanzar el nivel del adulto hacia los 10 meses. ${K8(818)} Si hay poca AGP, aumenta el fármaco libre. ${K8(818)}</li>
        <li>En la administración continua, si el niño es muy pequeño o la duración supera las 48 horas, la dosis se reduce de forma sistemática. ${K8(818)}</li>
        <li>La bupivacaína produce toxicidad cardiaca y nerviosa con una concentración plasmática menor que la ropivacaína. ${K8(818)}</li>
      </ul>
    </div>
    <div class="card">
      <h3>Complicaciones locales</h3>
      <ul>
        <li>Lesión del nervio y de las estructuras vecinas por una colocación incorrecta de la aguja. ${K8(818)}</li>
        <li>Transformación de células epiteliales arrastradas, sobre todo si se implantan en el conducto raquídeo, en un tumor que comprime. ${K8(818)}</li>
        <li>Solución neurotóxica: confusión de jeringas, adrenalina cerca de una arteria terminal. ${K8(818)}</li>
        <li>Fuga en el punto de entrada (bastante rara): sobre todo con el catéter, fallo parcial y contaminación bacteriana. ${K8(818)} La tunelización y un apósito ligeramente ajustado pueden reducir la fuga. ${K8(818)}</li>
      </ul>
      <p>Con el material adecuado, un apósito adecuado y medidas antibacterianas, estos problemas se evitan fácilmente. ${K8(818)}</p>
    </div>
  </div>
  <p>El fármaco también es tóxico a nivel local. ${K8(818)} En el niño la mielina que protege las raíces nerviosas es escasa o inexistente; en los animales, la sensibilidad de la fibra nerviosa es inversamente proporcional a la edad. ${K8(818)} La inyección perineural se hace a menudo alrededor del músculo. ${K8(818)} En los estudios con animales, la lesión muscular afecta sobre todo a la mitocondria. ${K8(818)} La bupivacaína perineural continua causó en la rata joven una lesión del músculo, de las mitocondrias y de la estructura fina claramente mayor que en la rata adulta. ${K8(818)} Estos hallazgos respaldan el uso de dosis menores en pacientes jóvenes. ${K8(818)}</p>

  <h3>Tratamiento de la TSAL</h3>
  <div class="note plain"><b>Nota del Atlas.</b> Las dosis de adrenalina y de lípido de K8 que figuran a continuación difieren de la lista de comprobación de ASRA 2020. ${K8(818)} ASRA recomienda, si se necesita adrenalina, empezar con <b>&lt;1 µg/kg</b> y, por debajo de 70 kg, lípido al 20% de forma precoz: un bolo de aproximadamente 1,5 mL/kg en 2–3 minutos y después una infusión de aproximadamente 0,25 mL/kg/min (total máximo 12 mL/kg).</div>
  ${sekil('tedavi', 'Dosis de reanimación en K8', `Sirve para comparar con el libro. Los valores se multiplican por el peso (µg/kg, J/kg o mL/kg). ${K8(818)}`)}
  <ul>
    <li>Ante complicaciones sistémicas que pongan en peligro la vida, K8 recomienda, como en el adulto, reanimación inmediata, oxigenación y, si es necesario, compresiones cardiacas. ${K8(818)}</li>
    <li>El tratamiento específico del libro es la <b>emulsión lipídica al 20%</b> administrada rápidamente (bolo IV de 2–5 mL/kg; si no se recupera la función cardiaca, se repite hasta un total de 10 mL/kg). ${K8(818)}</li>
    <li>En K8, el tratamiento con adrenalina empieza con una dosis de <b>1–2 µg/kg</b> en bolos pequeños y crecientes. ${K8(818)} En la toxicidad por ropivacaína se espera una mejoría rápida con dosis pequeñas. ${K8(818)}</li>
    <li>Si la fibrilación ventricular (FV) persiste, K8 indica una energía de desfibrilación de <b>2–4 J/kg</b>. ${K8(818)}</li>
  </ul>
</section>

<section class="wrap blk ders-sec" id="kl36b-siklik">
  <h2>¿Con qué frecuencia ocurren las complicaciones?</h2>
  <p class="intro">Los tipos de complicación son los mismos que en el adulto y son infrecuentes; los dos principales factores de riesgo son la <b>corta edad</b> y el <b>bloqueo central</b>. ${K8('818–819')}</p>
  ${sekil('oran', 'Frecuencias de los grandes registros pediátricos', `Eje logarítmico; las definiciones y los denominadores de los estudios son distintos, por lo que las barras se leen una junto a otra pero no se dividen entre sí. ${K8('818–819')}`)}
  <div class="tbl-wrap"><table class="tbl">
    <thead><tr><th>Fuente</th><th>¿Qué se encontró?</th></tr></thead>
    <tbody>
      <tr><td><b>Primer análisis de datos de la ASA</b><br>238 casos pediátricos (10% de los datos)</td><td>Solo 7 recibieron anestesia regional. ${K8(818)} Como en aquellos años el bloqueo se realizaba poco, la cifra baja no puede interpretarse. ${K8(818)}</td></tr>
      <tr><td><b>Anestesiólogos pediátricos francófonos, 1996</b><br>85.412 procedimientos, 24.409 con anestesia regional</td><td>23 complicaciones, todas en bloqueo neuroaxial; sin secuelas, muertes ni consecuencias legales. ${K8(818)}</td></tr>
      <tr><td><b>Monitorización de incidentes de Australia, 2000</b><br>2000 notificaciones, 160 bloqueos pediátricos</td><td>83 epidurales, 42 raquídeos, 14 del plexo braquial, 4 de Bier, 3 oftálmicos, 14 infiltraciones. ${K8(818)} La causa principal fueron los problemas circulatorios. ${K8(818)} 24 errores de medicación: 10 fármacos equivocados, 14 usos inadecuados. ${K8(818)}</td></tr>
      <tr><td><b>Auditoría epidural pediátrica británica, 2007</b><br>10.633 epidurales, 96 eventos</td><td>56 eventos (0,53%) relacionados con la colocación o el mantenimiento, la mayoría leves; el único daño permanente fue un síndrome de la cola de caballo por un error de programación de la bomba. ${K8(818)} De los 40 eventos (0,38%) atribuidos a la técnica de infusión, la mayoría fueron úlceras por presión. ${K8(818)}</td></tr>
      <tr><td><b>Estudio prospectivo francés de 1 año</b><br>31.132 bloqueos</td><td>41 eventos en 40 pacientes, sin secuelas. ${K8(819)} La tasa que notifica el libro es 0,12%. ${K8(819)} En el bloqueo periférico, 6 veces menor que en el central. ${K8(819)} 0,4% en los primeros 6 meses, después 0,1%. ${K8(819)} El 87% de los 15 casos de cardiotoxicidad ocurrió en bloqueos centrales. ${K8(819)} El catéter no parece aumentar el riesgo. ${K8(819)}</td></tr>
      <tr><td><b>PRAN</b><br>Más de 20 centros, 100.000 bloqueos</td><td>Toxicidad sistémica 0,76/10.000, sobre todo en lactantes. ${K8(819)} Déficit neurológico transitorio 2,4/10.000, sin diferencia entre el bloqueo periférico y el neuroaxial. ${K8(819)} Sin déficit permanente. ${K8(819)}</td></tr>
    </tbody>
  </table></div>
  <p>En la auditoría británica, la tasa de eventos fue claramente mayor en los recién nacidos: 13 errores de medicación y 1 caso de toxicidad por anestésico local; la causa no fue la colocación del catéter. ${K8(819)} El 85% de los 28 eventos infecciosos fueron infecciones cutáneas menores, y el catéter caudal no aumentó la frecuencia de infecciones. ${K8(819)} 6 niños mayores de 8 años presentaron una cefalea leve tras la punción dural. ${K8(819)} La epidural no ocultó el síndrome compartimental que apareció en cuatro niños. ${K8(819)}</p>
  <p>El estudio realizado en Francia entre noviembre de 2005 y octubre de 2006, que abarcó 47 hospitales, mostró un desplazamiento claro del bloqueo neuroaxial hacia el bloqueo periférico y con catéter. ${K8(819)}</p>
  <p>En conjunto, los eventos adversos rondan el 0,5%; la mayoría son leves, aunque algunos son graves. ${K8(819)} La mayoría son evitables: errores de medicación durante el procedimiento y úlceras por presión después. ${K8(819)}</p>
</section>

<section class="wrap blk ders-sec" id="kl36b-igne">
  <h2>Elección del bloqueo y de la aguja</h2>
  <p class="intro">Primero se elige el bloqueo que cubra todas las zonas dolorosas y después la aguja con la longitud y la punta adecuadas. ${K8(819)}</p>
  <p>El bloqueo sensitivo debe cubrir el área quirúrgica, el lugar de obtención de injerto cutáneo u óseo y los sitios del torniquete y de los drenajes. ${K8(819)} A continuación se sopesan los riesgos de la técnica, del estado médico del paciente y de la posición. ${K8(819)}</p>
  ${sekil('igne', '¿Por qué debe ser corta la distancia entre la punta y el orificio?', `Corte sin escala. ${K8(819)}`)}
  <p>En la aguja raquídea lo más importante es la distancia entre la punta y el orificio distal. ${K8(819)} Si el orificio no atraviesa por completo la duramadre, el fármaco se escapa. ${K8(819)} La aguja de punta de lápiz no es superior en el lactante ni en el niño pequeño; preocupa que la difusión subdural reduzca el éxito. ${K8(819)} La cefalea pospunción es menos frecuente en el niño y puede no verse afectada por el diseño de la punta. ${K8(819)}</p>
  <div class="tbl-wrap"><table class="tbl">
    <thead><tr><th>Bloqueo</th><th>Material recomendado</th><th>Alternativa</th></tr></thead>
    <tbody>
      <tr><td>Administración intradérmica, bloqueo metacarpiano</td><td>Aguja intradérmica, 25 G ${K8(820)}</td><td>Ninguna</td></tr>
      <tr><td>Infiltración subcutánea, bloqueo de campo</td><td>Aguja intramuscular estándar, 21–23 G ${K8(820)}</td><td>Aguja intradérmica, 25 G</td></tr>
      <tr><td>Bloqueos de compartimento (torácico, paravertebral, vaina del recto, ilioinguinal–iliohipogástrico, pudendo, peneano)</td><td>Aguja corta (25–50 mm) de bisel corto (45–55°) ${K8(820)}</td><td>Aguja epidural (bloqueo intercostal); aguja raquídea neonatal</td></tr>
      <tr><td>Bloqueos de nervios y plexos periféricos</td><td>Aislada, 21–23 G, de bisel corto; longitud adecuada, compatible con el estimulador (0,5–1 mA). ${K8(820)} En la técnica continua, catéter específico ${K8(820)}</td><td>Aguja de punta de lápiz con vaina; aguja sin vaina <b>solo con ecografía</b>; en la técnica continua, catéter epidural</td></tr>
      <tr><td>Raquídeo</td><td>24–25 G, 30, 50 o 100 mm, bisel Quincke, con fiador ${K8(820)}</td><td>Aguja de punción lumbar neonatal (22 G, 30–50 mm); Whitacre</td></tr>
      <tr><td>Caudal</td><td>Con fiador, corta (25–30 mm), de bisel corto (45°) ${K8(820)}</td><td>Cánula IV de 18–22 G (sobre todo si se va a colocar un catéter epidural); aguja epidural pediátrica, a veces raquídea</td></tr>
      <tr><td>Epidural</td><td>Tuohy 22, 20, 19/18 G; jeringa de pérdida de resistencia (PDR) y catéter epidural ${K8(820)}</td><td>Crawford de longitud adecuada, Whitacre, Sprotte; jeringa compatible con la PDR y catéter epidural</td></tr>
    </tbody>
  </table></div>
  <ul>
    <li>La <b>epidural</b> (sacra, lumbar, torácica) se describe en el texto con una Tuohy de 17–21 G y 50–90 mm. ${K8(819)} En el recién nacido y el lactante es más adecuada una Tuohy corta de 25 mm y 21 G, pero es difícil de conseguir. ${K8(819)}</li>
    <li>El <b>bloqueo caudal</b> ya no se realiza «con cualquier aguja»: se necesita una aguja de bisel corto (Crawford) con la luz cerrada por el fiador, o una cánula IV con introductor. ${K8(819)}</li>
    <li>Para la <b>anestesia raquídea en el prematuro</b> se usa una aguja de punción lumbar neonatal (22 G) o, mejor, una aguja raquídea más fina y de menos de 50 mm. ${K8(819)}</li>
    <li>En el libro todavía no se considera demostrado que el catéter epidural en el recién nacido y el lactante se coloque con la ecografía de forma más precisa y con menos complicaciones. ${K8(819)}</li>
  </ul>
</section>

<section class="wrap blk ders-sec" id="kl36b-doz">
  <h2>Fármaco y dosis máxima</h2>
  <p class="intro">En el niño el bloqueo suele realizarse con fines analgésicos y no anestésicos; el fármaco se elige según el lugar y la gravedad de la cirugía, la duración prevista del dolor intenso y el plan de alta. ${K8(819)}</p>
  <p><b>Los límites superiores de la Tabla 76.7 no son dosis objetivo.</b> ${K8(820)} En niños muy pequeños y en administraciones continuas de más de 48 horas se reduce la dosis. ${K8(818)}</p>
  ${sekil('doz', 'Dosis y volumen máximos según el peso', `Es para los bloqueos de conducción; se excluyen el bloqueo de Bier y la anestesia raquídea. Volumen = mg ÷ (mg/mL); el volumen indicado se redondea hacia abajo. ${K8(820)}`)}
  <div class="tbl-wrap"><table class="tbl">
    <thead><tr><th>Fármaco</th><th>Concentración habitual (%)</th><th>Máximo, sin adrenalina (mg/kg)</th><th>Máximo, con adrenalina (mg/kg)</th></tr></thead>
    <tbody>
      <tr><td>Procaína ${K8(820)}</td><td>1–2</td><td>7</td><td>10</td></tr>
      <tr><td>Cloroprocaína ${K8(820)}</td><td>2–3</td><td>7</td><td>10</td></tr>
      <tr><td>Lidocaína ${K8(820)}</td><td>0,25–2</td><td>5 (400 mg)</td><td>10 (700 mg)</td></tr>
      <tr><td>Mepivacaína ${K8(820)}</td><td>0,25–2</td><td>5–7 (400 mg)</td><td>No adecuada</td></tr>
      <tr><td>Bupivacaína ${K8(820)}</td><td>0,125–0,5</td><td>2 (150 mg)</td><td>3 (200 mg)</td></tr>
      <tr><td>Levobupivacaína ${K8(820)}</td><td>0,125–0,5</td><td>3 (200 mg)</td><td>4 (250 mg)</td></tr>
      <tr><td>Ropivacaína ${K8(820)}</td><td>0,1–1 (véase la nota)</td><td>3 (300 mg)</td><td>No adecuada, no recomendada</td></tr>
    </tbody>
  </table></div>
  <p>Lo que figura entre paréntesis es el límite superior independiente del peso. ${K8(820)}</p>
  <div class="note plain"><b>Nota del Atlas.</b> En K8 el intervalo de ropivacaína figura como 0,1–10% y los niveles plasmáticos del estudio de Duflo están impresos en mg/mL. ${K8('820–821')} Por posibles errores de imprenta, en la tabla y en el cálculo se usó 0,1–1%, y en los resultados del estudio, µg/mL.</div>
  <div class="cols">
    <div class="card">
      <h3>¿Qué fármaco?</h3>
      <ul>
        <li><b>Cirugía ambulatoria:</b> lidocaína, cloroprocaína, mepivacaína. ${K8(819)}</li>
        <li><b>Paciente ingresado:</b> ropivacaína, levobupivacaína, bupivacaína. ${K8(819)}</li>
        <li><b>Infusión continua:</b> se recomiendan los L-enantiómeros, que son menos cardiotóxicos. ${K8(819)}</li>
        <li>La ropivacaína es adecuada para el bloqueo diferencial; su miotoxicidad es menor que la de la bupivacaína. ${K8('819–820')}</li>
      </ul>
    </div>
    <div class="card">
      <h3>¿Cuánto durará el dolor?</h3>
      <p>El bloqueo debe durar hasta que el dolor se controle con analgésicos menores. ${K8(819)} Hay tres opciones. ${K8(819)}</p>
      <ul>
        <li>Inyección única de un fármaco de acción corta o larga. ${K8(819)}</li>
        <li>Adyuvante a la inyección única. ${K8('819–820')} La clonidina o la ketamina mejoran la calidad y la duración, no impiden el alta precoz y a menudo hacen innecesario el catéter. ${K8('819–820')}</li>
        <li>Dosis repetidas o infusión continua por catéter. ${K8(819)}</li>
      </ul>
    </div>
  </div>
  <h3>¿Por qué la ropivacaína parece más segura?</h3>
  <p>Cuando se inyecta fuera del vaso, el pico plasmático aparece más tarde que con la bupivacaína, a veces tras más de 2 horas; este retraso suele disminuir el pico. ${K8(820)} En el niño pequeño, los niveles libre y total de ropivacaína pueden ser más altos. ${K8(820)} Los niveles plasmáticos de la ropivacaína y de su metabolito principal (2,6-pipecoloxilidida) no dependen de la duración de la infusión. ${K8(820)} El nivel de bupivacaína, en cambio, aumenta en proporción a la duración y su aclaramiento disminuye. ${K8(820)}</p>
  <p>En infusiones de 48–72 horas, la ropivacaína parece más predecible y segura que la bupivacaína. ${K8(820)} Su aclaramiento aumenta con la edad y se mantiene constante durante la infusión. ${K8(820)} <b>En el lactante menor de 3 meses, la infusión epidural de ropivacaína no debe superar las 36 horas.</b> ${K8(820)}</p>
  <h3>Bloqueo periférico continuo</h3>
  <p>En el dolor prolongado, antes la única opción era la epidural. ${K8(820)} En niños seleccionados, el catéter de nervio periférico también es eficaz; tiene poca morbilidad y pocas restricciones, y permite el alta precoz y el tratamiento en casa. ${K8(820)}</p>
  <ul>
    <li><b>Pauta:</b> levobupivacaína o ropivacaína al 0,1–0,2%, 2–5 mL/h de forma continua o 2–5 mL según se necesite. ${K8(820)}</li>
    <li>La <b>administración controlada por el paciente</b> puede proporcionar la misma analgesia con menos fármaco. ${K8('820–821')} Duflo y colaboradores compararon, en pacientes con bloqueo del compartimento de la fascia ilíaca o catéter ciático, un flujo continuo de ropivacaína al 0,2% de 0,1 mL/kg/h con 0,02 mL/kg/h más bolos a demanda de 0,1 mL/kg cada 30 minutos. ${K8(821)}</li>
    <li>En el grupo con analgesia controlada por el paciente, el consumo por hora y el nivel plasmático fueron menores: 0,31 frente a 0,86 µg/mL a las 24 horas y 0,31 frente a 0,52 µg/mL a las 48 horas. ${K8(821)}</li>
    <li>En el bloqueo continuo del compartimento del psoas se administró ropivacaína al 0,2% a 0,2 mg/kg/h; la mediana del nivel no superó 0,59 µg/mL y fue inferior a la de la epidural. ${K8(821)}</li>
    <li>Los niveles de bupivacaína en adolescentes con catéter sugieren que la infusión domiciliaria también es segura. ${K8(821)} Aun así, los datos farmacocinéticos de la infusión perineural en el niño son escasos; la seguridad se basa en mantener bajo el nivel plasmático con soluciones de baja concentración. ${K8(820)}</li>
  </ul>
</section>

<section class="wrap blk ders-sec" id="kl36b-stim">
  <h2>Encontrar el nervio: de la referencia superficial al estimulador</h2>
  <p class="intro">El niño dormido no puede referir parestesias; una respuesta que persiste con corriente baja puede indicar que la aguja está demasiado cerca del nervio. ${K8(821)} Si la respuesta muscular <b>persiste por debajo de 0,5 mA, se retira la aguja</b>. ${K8(821)}</p>
  ${sekil('stim', 'Reduzca la corriente: ¿sigue contrayéndose el músculo?', `La distancia y la forma del estímulo son esquemáticas. La vista «Lejos» muestra la posición previa a la primera respuesta muscular. ${K8(821)}`)}
  <div class="cols">
    <div class="card">
      <h3>Ajuste del estimulador</h3>
      <ul>
        <li>El electrodo positivo se pega lejos del nervio. ${K8(821)}</li>
        <li>Estímulos eléctricos de 50–100 µs, 1–5 Hz. ${K8(821)}</li>
        <li>Empiece con 2–2,5 mA y avance hasta que aparezca el movimiento esperado. ${K8(821)}</li>
        <li>Si la respuesta persiste con 0,5–0,8 mA, la punta está a aproximadamente 1 mm del nervio o dentro de la vaina perineural; la posición es adecuada. ${K8(821)}</li>
      </ul>
    </div>
    <div class="card">
      <h3>Evidencia sobre el umbral</h3>
      <ul>
        <li>En el adulto, ≤0,5 mA se considera un criterio de idoneidad; en el niño no. ${K8(821)}</li>
        <li>Gurnaney y colaboradores: el éxito fue similar con un umbral bajo (&lt;0,5 mA) y con uno alto (0,5–1,0 mA). ${K8(821)} Perseguir un umbral bajo no es apropiado, porque puede aumentar el riesgo de inyección intraneural. ${K8(821)}</li>
        <li>Que la respuesta desaparezca cuando la corriente baja de 0,5 mA con un estímulo de 0,1 ms sugiere que no hay contacto, pero no excluye una posición intraneural. ${K8(821)}</li>
        <li>Bigeleisen (adulto, supraclavicular): el umbral intraneural fue superior a 0,2 mA e inferior a 0,5 mA en el 54%, y superior a 0,5 mA en el 10%. ${K8(821)} Una respuesta por debajo de 0,2 mA con un estímulo de 0,1 ms puede sugerir una posición intrafascicular; evítela. ${K8(821)}</li>
      </ul>
    </div>
  </div>
  <p>A pesar del auge de la ecografía, el libro considera el estímulo eléctrico el patrón de referencia para encontrar el nervio y recomienda buscar con él la contracción muscular en los bloqueos de plexos y del tronco. ${K8(821)} En el niño los nervios periféricos son más superficiales que en el adulto. ${K8(821)} El mapeo del nervio a través de la piel muestra de antemano el punto de entrada, reduce el número de intentos y la posible lesión, y puede aumentar el éxito. ${K8('821–822')} El principio del aparato está en la <a href="#/dersler/klinik/23a">23a</a>.</p>
  <h3>Bloqueos sin dispositivo</h3>
  <p>El abordaje manual también puede aplicarse en el niño con anestesia o sedación. ${K8(821)} Tiene tres condiciones: conocer la anatomía y las referencias superficiales según la edad, definir el espacio por el que se extenderá el fármaco y proteger los vasos, nervios y órganos vecinos. ${K8(821)}</p>
  <ul>
    <li><b>Epidural:</b> la pérdida de resistencia facilita la colocación. ${K8(821)}</li>
    <li><b>Raquídeo:</b> al atravesar la duramadre se nota una ligera pérdida de resistencia y después sale LCR. ${K8(821)}</li>
    <li><b>Caudal:</b> la resistencia aumenta en la membrana sacrococcígea y desaparece enseguida. ${K8(821)}</li>
    <li>Los <b>bloqueos de extremidades</b> se realizan sobre todo con estimulador o ecografía; los bloqueos del tronco se benefician mucho de la ecografía. ${K8(821)}</li>
    <li>En el bloqueo del <b>pudendo</b> pueden usarse las referencias superficiales, y el estimulador o la ecografía acercan la aguja al nervio; en los bloqueos de las ramas superficiales del trigémino la ecografía puede ser útil. ${K8(821)}</li>
  </ul>
  <p><b>Lo que hay que abandonar:</b> buscar parestesias, el abordaje transarterial en el bloqueo axilar y la prueba del «swoosh» auscultando con un estetoscopio durante la inyección caudal. ${K8(821)}</p>
</section>

<section class="wrap blk ders-sec" id="kl36b-us">
  <h2>Lo que aporta la ecografía en el niño</h2>
  <p class="intro">La ecografía muestra tanto el nervio o el espacio como la difusión del fármaco; en el niño pequeño, como hay poca osificación, también se ve el interior de la columna. ${K8(822)}</p>
  ${sekil('us', '¿Qué hace la duramadre posterior durante la inyección caudal?', `Corte ecográfico esquemático. ${K8(822)}`)}
  <p>El desplazamiento anterior de la duramadre posterior al inyectar suero salino o anestésico local es un indicador de éxito. ${K8(822)} La imagen muestra también la relación del hiato sacro con el saco dural y la disrafia espinal oculta; se ha comunicado que la ecografía es superior a la prueba del swoosh. ${K8(822)} Los fundamentos del bloqueo caudal pediátrico están en la <a href="#/dersler/klinik/19c">19c</a> y el abordaje del adulto, en la <a href="#/dersler/klinik/22d">22d</a>.</p>
  <div class="cols">
    <div class="card">
      <h3>Sonda y aguja</h3>
      <ul>
        <li>Sonda lineal de 25 mm; en el niño mayor, de 38 mm. ${K8(822)} El libro describe con estas sondas una imagen cuadrada y sin distorsión. ${K8(822)}</li>
        <li>8–13 MHz: alta resolución en las estructuras superficiales de la extremidad superior (axilar) y profundidad suficiente en la extremidad inferior (poplítea). ${K8(822)} Una frecuencia más alta mejora la resolución de las estructuras superficiales. ${K8(822)}</li>
        <li>Las agujas de bloqueo periférico también pueden usarse con ecografía. ${K8(822)} La visibilidad de la aguja depende de su calibre y, más aún, del ángulo de entrada. ${K8(822)}</li>
        <li>La aguja de punta facetada facilita una colocación precisa con poco dolor; es valiosa en el bloqueo sin sedación. ${K8(822)}</li>
        <li>La sonda y la zona se preparan de forma estéril. ${K8(822)} Se usa una funda estéril para la sonda tanto en la inyección única como en la técnica continua. ${K8(822)}</li>
      </ul>
    </div>
    <div class="card">
      <h3>Beneficio</h3>
      <ul>
        <li>Inicio sensitivo y motor más rápido, bloqueo sensitivo más largo, mejor calidad, menos fármaco. ${K8(822)}</li>
        <li>Revisión Cochrane: procedimiento más preciso, dosis menor en el niño pequeño, menos punciones con la aguja y mejor comprensión de la anatomía. ${K8(822)}</li>
        <li>Bloqueos que se facilitan: axilar, femoral, de la fascia ilíaca, caudal, ilioinguinal, paraumbilical. ${K8(822)} La ecografía permite aprenderlos de forma segura y sencilla. ${K8(822)}</li>
        <li>En el bloqueo central se identifican la apófisis espinosa, el ligamento amarillo, la duramadre, el cono medular y el LCR; se estima la distancia del espacio epidural a la piel. ${K8(822)} Menos punciones con la aguja aumentan la eficacia y la seguridad del bloqueo central. ${K8(822)}</li>
      </ul>
    </div>
  </div>
  <p><b>Límites:</b> la mayoría de los nervios periféricos se pueden visualizar. ${K8(822)} El nervio no es fijo; cambia de sitio con la posición, la presión de la sonda, la aguja y la inyección. ${K8(822)} En el niño en crecimiento, la osificación deteriora rápidamente la imagen. ${K8(822)} No saber distinguir estructuras vecinas de igual ecogenicidad es un error frecuente de los principiantes. ${K8(822)} En la formación con ecografía, usar el estimulador a la vez puede reducir la inquietud del instructor y aumentar la confianza del alumno. ${K8(822)} La idoneidad de la ecografía según las técnicas está en la <a href="#/dersler/klinik/36a">36a</a> y la relación entre frecuencia y resolución, en la <a href="#/dersler/fizik/23">lección 23 de Física</a>.</p>
</section>

<section class="wrap blk ders-sec" id="kl36b-guvenlik">
  <h2>Antes del bloqueo y en el momento de la inyección</h2>
  <p class="intro">El bloqueo es un acto anestésico; no se realiza sin monitorización completa, material de anestesia y reanimación, fármacos de urgencia y un ayudante formado. ${K8(822)}</p>
  ${sekil('test', 'Dosis de prueba: vigile el ECG durante 30–60 s', `El anillo de tiempo está acelerado 3 veces. El ECG y la sincronización de los cambios son esquemáticos. El volumen de la dosis de prueba se calcula a razón de 0,1 mL/kg, con un máximo de 3 mL. ${K8(823)}`)}
  <p>La <b>dosis de prueba</b> es de 0,1 mL/kg, con un máximo de 3 mL, y contiene 0,5–1 µg/kg de adrenalina. ${K8(823)} Si el ST se eleva o la onda T aumenta, y después sube la presión arterial, a veces con taquicardia, hay que pensar en una inyección intravascular: interrumpa el procedimiento. ${K8(823)} Si la adrenalina está contraindicada, use 0,05–0,1 µg/kg de isoprenalina. ${K8(823)}</p>
  <div class="cols">
    <div class="card">
      <h3>Antes de la inyección</h3>
      <ul>
        <li>Tenga la vía venosa abierta. ${K8(822)}</li>
        <li>Aunque no se administre anestesia general, monitorice el ECG, la presión arterial, la temperatura, la frecuencia respiratoria y la SpO₂. ${K8(822)}</li>
        <li>K8 insiste en marcar el sitio del bloqueo y obtener el consentimiento en los menores de 10 años, y en recabar también el asentimiento del paciente en los niños mayores. ${K8(822)}</li>
        <li>Registre con detalle en la hoja de anestesia las constantes vitales, la técnica y las dosis administradas. ${K8(822)}</li>
      </ul>
    </div>
    <div class="card">
      <h3>¿Dónde se realiza el bloqueo? ¿Con el niño despierto?</h3>
      <ul>
        <li>La mayoría de los bloqueos se realizan en el quirófano, salvo que el niño tenga edad suficiente para aceptar el bloqueo en el área de preparación. ${K8(822)}</li>
        <li>En el adulto el bloqueo no suele realizarse con anestesia general. ${K8(822)} A algunos niños también se les puede hacer el bloqueo despiertos; a veces ellos mismos lo piden. ${K8(822)}</li>
        <li>En la mayoría de los niños se requiere pérdida de consciencia. ${K8(822)} Si no está contraindicado, el bloqueo con anestesia general superficial es una práctica ampliamente aceptada; las grandes bases de datos muestran que es segura. ${K8(822)}</li>
      </ul>
    </div>
  </div>
  <h3>¿Ha funcionado el bloqueo?</h3>
  <p>Antes de la incisión, compruebe la calidad y la extensión del bloqueo; esto es difícil incluso en el niño consciente. ${K8(823)}</p>
  <ul>
    <li><b>Pellizco suave:</b> la prueba sensitiva más fiable, sobre todo con anestesia ligera. ${K8(823)}</li>
    <li><b>Hielo en una bolsa:</b> útil con sedación ligera; con anestesia general es difícil obtener respuesta. ${K8(823)}</li>
    <li><b>Estímulo eléctrico:</b> se ha considerado adecuado en voluntarios sanos; hay pocos datos en niños. ${K8(823)}</li>
    <li><b>No utilizar:</b> la temperatura de la piel no es adecuada; buscar una dilatación pupilar refleja de 0,2 mm no es útil en la clínica. ${K8(823)}</li>
  </ul>
</section>

<section class="wrap blk ders-sec" id="kl36b-derlenme">
  <h2>Recuperación, alta y catéter en casa</h2>
  <p class="intro">El niño con bloqueo va a la unidad de recuperación postanestésica (URPA) aunque no haya recibido sedación; el pico plasmático puede llegar después de la operación. ${K8(823)}</p>
  <div class="tbl-wrap"><table class="tbl"><thead><tr><th>Situación</th><th>Vigilancia y criterio de alta</th></tr></thead><tbody>
    <tr><th scope="row">Analgesia epidural continua o controlada por el paciente</th><td>El niño permanece ingresado para garantizar una vigilancia adecuada. Las excepciones se detallan a continuación. ${K8(823)}</td></tr>
    <tr><th scope="row">Morfina o hidromorfona por vía neuroaxial</th><td>Se mantiene al niño en observación en el hospital durante una noche. ${K8(823)}</td></tr>
    <tr><th scope="row">Ropivacaína o levobupivacaína en un lactante sometido a un procedimiento breve</th><td>Debido al retraso del pico plasmático, se recomienda vigilar al lactante en la URPA hasta 2 horas después del bloqueo. ${K8(823)}</td></tr>
    <tr><th scope="row">Sin bloqueo motor</th><td>Si cumple los demás criterios, el niño suele poder salir de la URPA en un plazo de 30 minutos. ${K8(823)}</td></tr>
    <tr><th scope="row">Con bloqueo motor, niño tranquilo y acompañado por su familia</th><td>Se requiere al menos una recuperación motora parcial. ${K8(823)}</td></tr>
    <tr><th scope="row">Con bloqueo motor, niño inquieto</th><td>Se espera hasta la recuperación motora completa. ${K8(823)}</td></tr>
  </tbody></table></div>
  ${sekil('taburcu', '¿Cómo influye el bloqueo motor tras una inyección única en el alta de la URPA?', `Tras una inyección única, el alta de la URPA se decide según la escala de Aldrete pediátrica o los criterios de recuperación del centro. ${K8(823)}`)}
  <p>Un personal cualificado y una vigilancia estrecha aceleran la respuesta ante una urgencia. ${K8(823)} Tras un procedimiento corto, cuando cesa de golpe el estímulo externo, salen a la luz problemas circulatorios y respiratorios que estaban ocultos. ${K8(823)} En el lactante, el pico plasmático de ropivacaína, y en menor medida el de levobupivacaína, puede retrasarse (hasta 2 horas). ${K8(823)} En una cirugía corta, el lactante puede haber salido del quirófano antes de este pico. ${K8(823)} En estos lactantes se recomienda <b>vigilar en la URPA hasta 2 horas después del bloqueo</b>. ${K8(823)}</p>
  <div class="cols">
    <div class="card">
      <h3>Controles periódicos en la URPA</h3>
      <ul>
        <li>Respiración, circulación y zona del bloqueo; ¿la distribución corresponde al nervio diana? ${K8(823)}</li>
        <li>Evite en lo posible el bloqueo motor. ${K8(823)}</li>
        <li>Controle con regularidad los puntos de presión y la posición. ${K8(823)}</li>
        <li>Vigile la circulación de la extremidad y la calidad de la analgesia; tenga presente el síndrome compartimental. ${K8(823)}</li>
        <li>Tras el bloqueo neuroaxial, la retención urinaria puede preocupar, pero muchos centros no exigen la micción para el alta. ${K8(823)}</li>
      </ul>
    </div>
    <div class="card">
      <h3>Salida de la URPA tras una inyección única</h3>
      <ul>
        <li>Salvo los opioides neuroaxiales, la mayoría de los aditivos no impide el alta precoz. ${K8(823)}</li>
        <li>Un apósito protector o un yeso pueden proteger la extremidad dormida. ${K8(823)}</li>
        <li>La persistencia del bloqueo sensitivo no es un impedimento si el entorno domiciliario es adecuado. ${K8(823)}</li>
        <li>Prescriba un analgésico y adminístrelo de forma regular para prevenir el dolor cuando el bloqueo desaparezca. ${K8(823)}</li>
      </ul>
    </div>
  </div>
  <h3>Técnicas continuas</h3>
  <p>El niño con una infusión epidural continua o controlada por el paciente permanece en el hospital. ${K8(823)} Solo en casos seleccionados se da el alta a domicilio con un catéter epidural, sobre todo en niños con dolor crónico o con dolor oncológico en fase terminal. ${K8(823)}</p>
  <p>En casa, el catéter periférico ha mostrado pocas complicaciones y una buena analgesia; un centro trató así incluso un síndrome de dolor regional complejo. ${K8(823)} Una bomba elastomérica desechable facilita los cuidados domiciliarios y puede reducir la carga de enfermería. ${K8(823)} El libro considera que esta práctica aún está en fase de evaluación. ${K8(823)}</p>
</section>

<section class="wrap blk ders-sec" id="kl36b-p1">
  <h2>Part I · Práctica de MTF (varias afirmaciones de verdadero o falso)</h2>
  <p class="intro">3 preguntas de verdadero–falso de cinco ítems sobre contraindicaciones, TSAL y dosis, localización del nervio y seguridad.</p>
  <div data-viz="mtf" data-q="kl36b-1"></div>
  <div data-viz="mtf" data-q="kl36b-2"></div>
  <div data-viz="mtf" data-q="kl36b-3"></div>
</section>

<section class="wrap blk ders-sec" id="kl36b-p2">
  <h2>Part II · SOE 3 · Anestesia clínica</h2>
  <div class="card soe-soru">
    <h3>Pregunta inicial</h3>
    <p>Ejemplo de caso de examen. Planea un bloqueo caudal con anestesia general en un lactante de siete meses y 8 kg. Durante la inyección de bupivacaína, el QRS se ensancha y comienza una bradicardia. ¿Qué piensa, qué hace y cómo podría haberlo evitado desde el principio?</p>
  </div>
  <h3>Esquema de respuesta</h3>
  <ol class="iskelet">
    <li><strong>Diagnóstico:</strong> toxicidad sistémica por anestésicos locales; la causa más probable es la inyección intravascular. ${K8(818)} La anestesia general oculta los síntomas neurológicos precoces; en el niño los signos cardiacos son simultáneos a ellos. ${K8(818)}</li>
    <li><strong>Primer minuto:</strong> interrumpa la inyección ${K8(823)}, asegure la oxigenación y, si es necesario, inicie las compresiones cardiacas. ${K8(818)}</li>
    <li><strong>Cálculo según K8 (para la diferencia con ASRA, véase la Nota del Atlas en la sección de TSAL):</strong> para 8 kg, adrenalina 1–2 µg/kg = 8–16 µg, en bolos pequeños y crecientes. ${K8(818)} Intralipid 20% 2–5 mL/kg = 16–40 mL; si no hay respuesta, hasta un total de 80 mL (10 mL/kg). Si persiste la FV, 2–4 J/kg = 16–32 J. ${K8(818)}</li>
    <li><strong>Control de la dosis:</strong> con bupivacaína sin adrenalina el límite superior es 2 mg/kg = 16 mg; en solución al 0,25%, 6,4 mL. ${K8(820)} A esta edad la AGP puede ser baja y aumenta el fármaco libre. ${K8(818)}</li>
    <li><strong>Prevención:</strong> primero la vía venosa y la monitorización completa ${K8(822)}; dosis de prueba con adrenalina de 0,1 mL/kg = 0,8 mL, vigilando el ECG durante 30–60 s. ${K8(823)} Seguir la difusión del fármaco con ecografía. ${K8(822)}</li>
    <li><strong>Cribado de contraindicaciones desde el principio:</strong> coagulopatía grave, infección grave, aumento de la presión intracraneal asociado a un tumor intracraneal, hipovolemia sin tratar, alergia verdadera, quimioterapia de riesgo, lesión en el punto de entrada, rechazo de los padres; pistas de médula anclada en la espalda. ${K8(817)}</li>
  </ol>
  <div class="note"><b>Dibuje/Explique.</b> Dibuje en una sola tira un posible curso del ECG en la TSAL: QRS normal → QRS ancho y bradicardia → torsade de pointes → FV o asistolia. ${K8(818)} Debajo escriba los pasos del tratamiento y las dosis por kilo. ${K8(818)}</div>
  <div class="note plain"><b>Posibles preguntas adicionales.</b> (1) En este mismo niño, ¿una epidural tras un enclavado de tibia enmascararía el síndrome compartimental? ${K8(817)} (2) En el estimulador la respuesta muscular persiste con 0,3 mA; ¿qué hace? ${K8(821)} (3) ¿Por qué vigilaría al lactante 2 horas tras un bloqueo con ropivacaína? ${K8(823)} (4) En un lactante de dos meses, ¿cuánto puede durar como máximo la infusión epidural de ropivacaína? ${K8(820)}</div>
</section>

<section class="wrap blk ders-sec" id="kl36b-ozet">
  <h2>Resumen</h2>
  <ul class="ozet">
    <li>En el bloqueo periférico, la única contraindicación médica absoluta es la alergia verdadera al anestésico local; en el bloqueo neuroaxial también son contraindicaciones la coagulopatía grave, la infección grave, el aumento de la presión intracraneal asociado a un tumor intracraneal, la hipovolemia sin tratar y la lesión en el punto de entrada. ${K8(817)}</li>
    <li>Una analgesia adecuada no oculta el síndrome compartimental; se vigila la extremidad de riesgo y, si el riesgo es alto, se mide la presión de forma invasiva. ${K8(817)}</li>
    <li>En la TSAL busque el ensanchamiento del QRS. ${K8(818)} Asegure la oxigenación, inicie las compresiones cardiacas si es necesario y no retrase el tratamiento lipídico específico. ${K8(818)}</li>
    <li>El riesgo es mayor en los primeros 6 meses (0,4%) que después (0,1%), y mayor en el bloqueo central que en el periférico. ${K8(819)}</li>
    <li>En K8, los límites superiores de las soluciones sin adrenalina son 2 mg/kg para la bupivacaína, 3 para la levobupivacaína y la ropivacaína, y 5 para la lidocaína (excepto en el bloqueo de Bier y la anestesia raquídea). ${K8(820)}</li>
    <li>En el niño, una respuesta motora que persiste por debajo de 0,5 mA es la señal para retirar la aguja. ${K8(821)}</li>
    <li>En el bloqueo caudal, el desplazamiento anterior de la duramadre posterior es un indicador de éxito. ${K8(822)}</li>
    <li>Dosis de prueba 0,1 mL/kg (máximo 3 mL), vigilancia del ECG durante 30–60 s; en el lactante tras una intervención corta, vigilancia en la URPA hasta 2 horas después del bloqueo. ${K8(823)}</li>
  </ul>
  <div data-viz="tamam" data-modul="klinik" data-bolum="36b"></div>
  <nav class="ders-gec" aria-label="Entre lecciones">
    <a href="#/dersler/klinik/36a">← Anatomía regional pediátrica, farmacocinética de los anestésicos locales (AGP, eritrocitos, CYP), aditivos e indicaciones</a>
    <a href="#/dersler/klinik/36c">Siguiente: Bloqueos neuroaxiales pediátricos: caudal, epidural lumbar/torácica y anestesia raquídea neonatal →</a>
  </nav>
</section>`
  };

  function soru(no, kok, kaynak, onermeler) {
    return { no, kok, kaynak, kagit: 'Paper B · Anestesia clínica', onermeler };
  }

  VERI.sorular['kl36b-1'] = soru(
    1,
    '¿Cuáles de las siguientes afirmaciones sobre las contraindicaciones y las situaciones de riesgo del bloqueo regional en niños son verdaderas?',
    'K8 C2 B76 · Contraindicaciones',
    [
      { t: 'La analgesia epidural continua está absolutamente contraindicada en las fracturas de riesgo porque impide el diagnóstico precoz del síndrome compartimental.', d: false, n: 'Falso. Una analgesia adecuada, incluida la epidural continua, no impide el diagnóstico precoz; el dolor insoportable es de todos modos un signo tardío. [[K8 C2 s. 817]]' },
      { t: 'La única contraindicación médica absoluta del bloqueo nervioso periférico es la alergia verdadera a los anestésicos locales.', d: true, n: 'Verdadero. La coagulopatía, la septicemia y la hipovolemia no son contraindicaciones absolutas en el bloqueo periférico. [[K8 C2 s. 817]]' },
      { t: 'La espina bífida oculta es una contraindicación absoluta del bloqueo neuroaxial.', d: false, n: 'Falso. Las malformaciones pequeñas o limitadas, como la hemivértebra, la espina bífida oculta y la enfermedad de Scheuermann, no contraindican el bloqueo neuroaxial. [[K8 C2 s. 817]]' },
      { t: 'La epilepsia controlada no es una contraindicación para el bloqueo neuroaxial.', d: true, n: 'Verdadero. La epilepsia controlada no contraindica la anestesia regional, incluido el bloqueo neuroaxial. [[K8 C2 s. 817]]' },
      { t: 'En el niño con coagulopatía, el bloqueo infraclavicular es la opción más segura porque, si se lesiona la arteria, la compresión es fácil.', d: false, n: 'Falso. En los bloqueos infraclavicular y del compartimento del psoas la compresión es difícil o imposible; estas técnicas se evitan. [[K8 C2 s. 817]]' }
    ]
  );

  VERI.sorular['kl36b-2'] = soru(
    2,
    '¿Cuáles de las siguientes afirmaciones sobre la toxicidad de los anestésicos locales y las dosis de los fármacos en el niño son verdaderas?',
    'K8 C2 B76 · Complicaciones y elección del fármaco',
    [
      { t: 'La anestesia general enmascara los síntomas neurológicos precoces de la toxicidad sistémica.', d: true, n: 'Verdadero. Los acúfenos, la debilidad y el sabor metálico pasan inadvertidos con anestesia general. [[K8 C2 s. 818]]' },
      { t: 'En el niño, los signos de toxicidad cardiovascular aparecen a la vez que los de toxicidad cerebral.', d: true, n: 'Verdadero. El libro considera que esta es la mayor diferencia entre el adulto y el niño. [[K8 C2 s. 818]]' },
      { t: 'En los bloqueos de conducción, salvo el bloqueo de Bier y la anestesia raquídea, la dosis máxima recomendada de bupivacaína sin adrenalina es de 4 mg/kg.', d: false, n: 'Falso. Se administran 2 mg/kg (máximo 150 mg) de bupivacaína sin adrenalina y 3 mg/kg (máximo 200 mg) en solución con adrenalina. [[K8 C2 s. 820]]' },
      { t: 'En el lactante menor de tres meses, la infusión epidural de ropivacaína no debe mantenerse más de 36 horas.', d: true, n: 'Verdadero. Aunque la ropivacaína es predecible en infusiones de 48–72 horas, a esta edad el límite es de 36 horas. [[K8 C2 s. 820]]' },
      { t: 'En la infusión continua, el aclaramiento de la bupivacaína aumenta con el tiempo, por lo que el nivel plasmático desciende.', d: false, n: 'Falso. El nivel plasmático de la bupivacaína aumenta en proporción a la duración de la infusión y su aclaramiento disminuye. [[K8 C2 s. 820]]' }
    ]
  );

  VERI.sorular['kl36b-3'] = soru(
    3,
    '¿Cuáles de las siguientes afirmaciones sobre la realización del bloqueo, la vigilancia y el alta en el niño son verdaderas?',
    'K8 C2 B76 · Localización del nervio, ecografía y seguridad',
    [
      { t: 'En el niño, una respuesta motora que persiste con una corriente inferior a 0,5 mA es el objetivo buscado para iniciar la inyección.', d: false, n: 'Falso. Si la respuesta persiste por debajo de 0,5 mA, se retira la aguja para evitar la inyección intraneural. [[K8 C2 s. 821]]' },
      { t: 'El volumen recomendado de la dosis de prueba con adrenalina es de 0,5 mL/kg.', d: false, n: 'Falso. El volumen es de 0,1 mL/kg y no supera los 3 mL; el ECG se vigila durante 30–60 s. [[K8 C2 s. 823]]' },
      { t: 'Durante la inyección caudal, el desplazamiento anterior de la duramadre posterior en la ecografía indica el éxito del bloqueo.', d: true, n: 'Verdadero. Este desplazamiento, visible al inyectar suero salino o anestésico local, es un indicador de éxito. [[K8 C2 s. 822]]' },
      { t: 'En el niño con anestesia ligera, la forma más fiable de comprobar el bloqueo sensitivo es medir la temperatura de la piel.', d: false, n: 'Falso. La prueba más fiable es el pellizco suave; el método de la temperatura cutánea no es adecuado. [[K8 C2 s. 823]]' },
      { t: 'En el niño con un entorno domiciliario adecuado, la persistencia del bloqueo sensitivo por sí sola impide el alta.', d: false, n: 'Falso. Si el entorno domiciliario es adecuado, el bloqueo sensitivo persistente no se considera un impedimento para el alta precoz. [[K8 C2 s. 823]]' }
    ]
  );
})();
