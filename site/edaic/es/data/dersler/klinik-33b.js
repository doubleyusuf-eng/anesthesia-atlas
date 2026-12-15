VERI.sorular = VERI.sorular || {};
(function () {
  'use strict';

  const K8 = (s) => `[[K8 C1 s. ${s}]]`;
  const sekil = (id, baslik, alt = '') =>
    `<div class="viz"><div class="viz-head"><h3>${baslik}</h3></div><div data-viz="kl33b_${id}"></div><p class="viz-cap" aria-live="polite"></p>${alt ? `<p class="viz-foot">${alt}</p>` : ''}</div>`;

  const NAV = [
    ['zar', 'Hemoglobina, membrana, enzima'],
    ['oiha', 'Hemólisis inmune'],
    ['trombosit', 'Problemas plaquetarios'],
    ['hit', 'TIH y trombosis'],
    ['test', 'INR y TTPa prolongados'],
    ['hemofili', 'Hemofilia'],
    ['vwd', 'von Willebrand'],
    ['litik', 'Fibrinolíticos y DDAVP'],
    ['granulosit', 'Granulocitopenia'],
    ['onko', 'Tratamiento del cáncer'],
    ['p1', 'Part I'],
    ['p2', 'Part II'],
    ['ozet', 'Resumen']
  ];

  SAYFALAR['dersler/klinik/33b'] = {
    grup: 'dersler',
    eyebrow: 'Anestesia clínica · Capítulo 33 · Lección 33b · suplemento de Miller',
    baslik: 'Trastornos hematológicos raros (anemias hemolíticas, PTI/PTT/TIH, hemofilia/EvW) y toxicidades de la quimioterapia y la radioterapia oncológicas',
    lede: `La temperatura y el tipo de anticuerpo en la destrucción de hematíes, el componente deficitario en un trastorno hemorrágico y, en el paciente con cáncer, el fármaco recibido y la dosis de radiación cambian el plan anestésico. ${K8('1095–1098')}`,
    html: `
<nav class="wrap ders-nav" aria-label="En esta lección">${NAV.map(([id, ad], i) => `<button type="button" data-scroll="kl33b-${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="kl33b-zar">
  <h2>Defectos de hemoglobina, membrana y enzimas</h2>
  <p class="intro">Las bases de la drepanocitosis, la talasemia y el déficit de G6PD, con sus objetivos perioperatorios, están en la <a href="#/dersler/klinik/25c">Lección 25c</a>. Aquí figuran las cifras que añade Miller y los defectos de la membrana. ${K8('1093–1095')}</p>
  ${sekil('membran', 'Defecto de membrana y vida del hematíe', `Las formas son esquemáticas; los datos sobre la supervivencia de los hematíes proceden del libro. ${K8(1094)}`)}
  <p>La esferocitosis hereditaria (1 de cada 5000 personas) y la eliptocitosis se heredan de forma autosómica dominante. ${K8(1094)} En ambas se cree que el defecto se debe a una mutación de la espectrina, proteína estructural del esqueleto de la membrana. ${K8(1094)} La membrana es más permeable a los cationes; cuando la célula agota su energía, pierde lípidos con más facilidad de lo normal. ${K8(1094)}</p>
  <p>El papel de la esplenectomía no está bien definido. ${K8(1094)} En la enfermedad grave prolonga la supervivencia de los hematíes de 20–30 a 40–70 días. ${K8(1094)} El precio es la predisposición a la septicemia por grampositivos, sobre todo neumocócica; se valora la vacunación antineumocócica antes de la cirugía. ${K8(1094)} No se ha descrito un problema anestésico propio de estas enfermedades. ${K8(1094)}</p>

  <h3>Cifras adicionales de Miller sobre las hemoglobinopatías</h3>
  <div class="tbl-wrap"><table class="tbl">
    <thead><tr><th scope="col">Tema</th><th scope="col">Dato que conviene recordar</th></tr></thead>
    <tbody>
      <tr><td>Rasgo drepanocítico (HbAS)</td><td>Según Miller, en afroamericanos la frecuencia de HbAS es del 8–10% y la de HbSS del 0,2%. ${K8(1094)} En la HbAS predomina la HbA. ${K8(1094)} Según Miller, las células con HbAS solo se falciforman cuando la saturación de hemoglobina baja del 20%. ${K8(1094)} La esperanza de vida es casi normal, pero el infarto pulmonar es un 50% más frecuente. ${K8(1094)} Se ha descrito una crisis de falciformación mortal atribuida a compresión aortocava durante la anestesia. ${K8(1094)} En la gestante se recomienda medir la saturación con frecuencia en varios sitios, incluidos la oreja y el dedo del pie. ${K8(1094)}</td></tr>
      <tr><td>Enfermedad HbSC</td><td>Puede producir infartos de órganos; el abordaje perioperatorio es igual que en la HbSS. ${K8(1093)}</td></tr>
      <tr><td>Daño en la drepanocitosis</td><td>La HbS desoxigenada se agrega. ${K8(1093)} Las células rígidas se adhieren al endotelio y obstruyen el flujo. ${K8(1093)} La oclusión vascular puede causar isquemia; la hemólisis y la mielosupresión pueden causar anemia grave. ${K8(1094)}</td></tr>
      <tr><td>Complicaciones</td><td>Pueden aparecer disfunción pulmonar y aumento del cortocircuito (shunt), insuficiencia renal, cálculos biliares, ictus, necrosis avascular, úlceras isquémicas, desprendimiento de retina y problemas derivados de transfusiones repetidas. ${K8(1094)}</td></tr>
      <tr><td>Paciente en crisis</td><td>Se pospone la cirugía electiva. ${K8(1094)} Miller recomienda el recambio sanguíneo antes de la cirugía urgente. ${K8(1094)} La decisión de transfundir se individualiza con el hematólogo. ${K8(1007)}</td></tr>
      <tr><td>Prevención de la falciformación</td><td>La presión de oxígeno baja, la acidosis, la hipotermia y la desaturación aumentan la falciformación. ${K8(1094)} Medidas: temperatura, hidratación, oxígeno suplementario, gasto cardiaco alto; no provocar estasis con compresión ni torniquete. ${K8(1094)} La espera en la zona de premedicación y el posoperatorio inmediato son momentos que se pasan por alto. ${K8(1094)} En algunas series la mortalidad ha bajado al 1%. ${K8(1094)} La mortalidad atribuida a la interacción entre la drepanocitosis y la anestesia es, como máximo, del 0,5%. ${K8(1094)}</td></tr>
      <tr><td>Objetivo de la transfusión</td><td>Bajar la HbS por debajo del 30%, reducir el secuestro esplénico, corregir la anemia grave y evitar el síndrome torácico agudo por PaO₂ baja. ${K8(1094)} El recambio sanguíneo reduce la HbS; la transfusión de hematíes corrige la anemia. ${K8(1094)}</td></tr>
      <tr><td>Evidencia de la transfusión</td><td>El recambio parcial corrigió los síntomas y la oxigenación en niños con síndrome torácico agudo; también puede reducir la morbilidad perioperatoria. ${K8(1094)} Con la supervivencia a largo plazo solo se asocia la transfusión regular. ${K8(1094)} Una serie de 14 pacientes con revisión de cadera apoya la transfusión simple solo si la Hb está claramente por debajo de su nivel habitual. ${K8(1094)}</td></tr>
      <tr><td>Observaciones tras el recambio sanguíneo</td><td>Se han descrito descenso de la bilirrubina en la lesión hepática aguda, mejoría clínica en la meningitis neumocócica y cese de la hematuria en la necrosis papilar. ${K8(1094)} Durante la cirugía, la decisión de transfundir se basa en la Hb o en la pérdida de sangre. ${K8(1094)}</td></tr>
      <tr><td>¿Qué cirugía y cuánto?</td><td>En el abordaje agresivo, la Hb se sube a ≥100 g/L. ${K8(1007)} En cirugía cardiovascular mayor o intracraneal puede preferirse el objetivo de HbS &lt;30%. ${K8(1007)} Decida con el hematólogo. ${K8(1007)}</td></tr>
      <tr><td>Plan preoperatorio</td><td>Acorte el ayuno, programe al paciente a primera hora y evite la deshidratación. ${K8(1007)} Consulte con el equipo de drepanocitosis que lo sigue. ${K8(1007)}</td></tr>
      <tr><td>Talasemia</td><td>Los genes de la α-globina están en el cromosoma 16. ${K8(1094)} Cuatro deleciones pueden causar la muerte intrauterina y tres pueden provocar hemólisis crónica grave y acortar la vida. ${K8(1094)} La α-talasemia-1, con dos deleciones, causa anemia leve y la HbA₂ es normal; la α-talasemia-2 es silente. ${K8(1094)} En la β-talasemia el exceso de cadenas α mata a las células precursoras; en el portador la HbA₂ está elevada. ${K8(1094)} La hiperplasia de la médula eritroide puede causar anomalías esqueléticas, y la deformidad facial, intubación difícil. ${K8(1094)}</td></tr>
      <tr><td>Déficit de G6PD</td><td>Está ligado al X. ${K8(1095)} La actividad disminuye en los hematíes envejecidos; aparecen hemólisis y cuerpos de Heinz. ${K8(1095)}</td></tr>
      <tr><td>Desencadenantes de hemólisis en el déficit de G6PD</td><td>Entre los posibles desencadenantes que enumera Miller figuran sulfonamidas, quinidina, antipalúdicos, antipiréticos, analgésicos no narcóticos, análogos de la vitamina K, prilocaína, lidocaína y, probablemente, nitroprusiato. ${K8(1095)} Además, nitratos, habas, infección, hipoxia, hipotermia y hemoderivados. ${K8(1007)}</td></tr>
      <tr><td>Preparación en el déficit de G6PD</td><td>Se pregunta por los episodios previos de hemólisis, el factor predisponente y el hematocrito actual. ${K8(1007)} El tratamiento es evitar el desencadenante y dar ácido fólico; durante el episodio, hidratación y, en la anemia grave, hematíes. ${K8(1007)}</td></tr>
    </tbody></table></div>
  <div class="note plain"><b>Nota del Atlas.</b> A diferencia del «Coombs positivo» que figura en Miller, la hemólisis por déficit de G6PD suele ser Coombs negativa. ${K8(1007)} En la HbS el sentido del cambio está impreso al revés: en la sexta posición de la cadena β, la valina sustituye al ácido glutámico. ${K8(1093)}</div>
</section>

<section class="wrap blk ders-sec" id="kl33b-oiha">
  <h2>Anemias hemolíticas autoinmunes (AHAI) y hemólisis por fármacos</h2>
  <p class="intro">En los tres tipos un anticuerpo destruye el hematíe. ${K8(1095)} En el tipo frío, la prioridad perioperatoria es conservar el calor; en el tipo caliente, la dificultad principal es encontrar sangre compatible. ${K8(1095)}</p>
  ${sekil('aglutinin', 'Al enfriarse la sangre, ¿qué anticuerpo aglutina las células?', `El grado de aglutinación es esquemático; el libro da «temperatura ambiente o menos» y el objetivo de 37 °C. ${K8(1095)}`)}
  <div class="tbl-wrap"><table class="tbl">
    <thead><tr><th scope="col"></th><th scope="col">Anticuerpo frío</th><th scope="col">Anticuerpo caliente (idiopático)</th></tr></thead>
    <tbody>
      <tr><th scope="row">Anticuerpo</th><td>IgM o IgG ${K8(1095)}</td><td>IgG ${K8(1095)}</td></tr>
      <tr><th scope="row">Cuadro</th><td>A temperatura ambiente o inferior, los hematíes se aglutinan. ${K8(1095)}</td><td>Anemia crónica, anticuerpo activo contra el hematíe, Coombs positivo, pruebas cruzadas difíciles. ${K8(1095)}</td></tr>
      <tr><th scope="row">En anestesia</th><td>Los hematíes transfundidos y todos los líquidos deben estar tibios, y la temperatura corporal se mantiene con rigor en 37 °C. ${K8(1095)}</td><td>En cirugía electiva, la fuente de sangre se planifica con antelación. ${K8(1095)}</td></tr>
    </tbody></table></div>
  <p>Opciones que enumera Miller para la cirugía electiva en el tipo caliente: ${K8(1095)}</p>
  <ul>
    <li>Transfusión autóloga. ${K8(1095)}</li>
    <li>Extraer con antelación la sangre del paciente; puede añadirse eritropoyetina. ${K8(1095)}</li>
    <li>Sangre de donantes raros Rh negativos o de familiares de primer grado. ${K8(1095)}</li>
  </ul>
  <p>En urgencias, las opciones de autotransfusión, esplenectomía, corticosteroide, rituximab, ciclofosfamida o azatioprina se comentan con un hematólogo con experiencia en este campo. ${K8(1095)}</p>
  ${sekil('ilachemoliz', '¿Por qué vía el fármaco convierte al hematíe en diana?', K8(1095))}
  <p>La hemólisis por fármacos suele cesar al suspender el fármaco. ${K8(1095)}</p>
</section>

<section class="wrap blk ders-sec" id="kl33b-trombosit">
  <h2>Trombocitopenia y disfunción plaquetaria</h2>
  <p class="intro">El lugar de la hemorragia da una pista. ${K8(1095)} El trastorno plaquetario causa hemorragia cutánea y mucosa; un defecto de la coagulación plasmática produce hemorragia en tejidos profundos o tardía. ${K8(1095)}</p>
  <p>La trombocitopenia es un recuento de plaquetas inferior a 150.000/mm³. ${K8(1008)} La producción puede disminuir, la destrucción aumentar o las plaquetas quedar retenidas en el bazo. ${K8(1008)} Los trastornos adquiridos afectan al menos al 20% de los pacientes de las UCI quirúrgicas y médicas; las causas principales son la infección y los fármacos. ${K8(1095)}</p>
  <ul>
    <li><b>Causas:</b> neoplasia, trombocitopenia inmune primaria (PTI), fármacos (quinina, sulfonamida, ampicilina), LES y artritis reumatoide, embarazo (trombocitopenia gestacional, preeclampsia), hepatopatía crónica (hiperesplenismo), alcohol, desnutrición, infección (hepatitis C, sepsis), enfermedad hereditaria y coagulación intravascular diseminada (CID). ${K8(1008)}</li>
    <li><b>Recuento bajo inesperado:</b> repita la prueba, revise el frotis periférico y tome sangre en un tubo sin EDTA. ${K8(1008)} El EDTA puede agregar las plaquetas y causar un descenso falso (seudotrombocitopenia). ${K8(1008)}</li>
    <li><b>Trombocitopenia de reciente detección:</b> antes de la cirugía electiva puede ser necesaria una consulta de hematología. ${K8(1008)}</li>
  </ul>
  ${sekil('immun', 'PTI y PTT: el anticuerpo contra dos dianas distintas', `El dibujo de la plaqueta y el vaso es esquemático. ${K8('1008, 1095')}`)}
  <div class="cols">
    <div class="card"><h3>PTI</h3>
      <p>Los autoanticuerpos destruyen las plaquetas. ${K8(1008)} La enfermedad puede hacerse crónica. ${K8(1008)} Incluso con recuentos muy bajos, la hemorragia es menor de lo esperado; una posible causa es que predominan las plaquetas jóvenes, por su rápido recambio. ${K8(1008)}</p>
      <p>El tratamiento incluye corticoides, esplenectomía e inmunoglobulina IV. ${K8(1008)} El bazo es el principal lugar de eliminación de las plaquetas. ${K8(1008)} La esplenectomía se realiza tradicionalmente cuando los esteroides no bastan o la dosis alcanza una toxicidad inaceptable. ${K8(1095)} La inmunoglobulina y el rituximab pueden lograr la remisión sin cirugía. ${K8(1095)}</p></div>
    <div class="card"><h3>Púrpura trombótica trombocitopénica inmune (PTT)</h3>
      <p>Es una microangiopatía trombótica rara causada por anticuerpos contra ADAMTS13; la mortalidad sigue siendo alta. ${K8(1095)}</p>
      <p>El recambio plasmático, los corticoides y el rituximab han mejorado la supervivencia. ${K8(1095)} En un estudio no controlado, la plasmaféresis precoz mejoró la oxigenación; se pensó que parte del beneficio provenía de prevenir el SDRA, causa principal de muerte. ${K8(1095)}</p></div>
  </div>
  <p>Otros trastornos plaquetarios que enumera Miller se relacionan con LES, uremia, síndrome hemolítico urémico, transfusión de plaquetas, heparina y trombocitosis. Pueden responder a esteroides, esplenectomía, plaquetaféresis, erradicación de <em>Helicobacter pylori</em> o un agente alquilante; pueden requerirse plaquetas, recambio plasmático o recambio de sangre total. ${K8(1095)} Algunos no responden a ninguno. ${K8(1095)}</p>
  <p>Los defectos hereditarios de la función (trombastenia de Glanzmann, Bernard–Soulier, Hermansky–Pudlak) son raros y su tratamiento perioperatorio es la transfusión de plaquetas. En el paciente trombocitopénico se ha usado con éxito el ácido epsilonaminocaproico (EACA) para reducir la hemorragia perioperatoria. ${K8(1095)} La profilaxis antifibrinolítica en cirugía cardiaca está en la <a href="#/dersler/klinik/04c">Lección 04c</a>.</p>

  <h3>La causa más frecuente: los fármacos</h3>
  ${sekil('ilac', '¿Cuántos días han pasado desde la última dosis?', `Los plazos proceden del libro; la tasa de renovación plaquetaria se dibuja de forma esquemática y lineal. ${K8('1095, 1097')}`)}
  <p>La aspirina acetila de forma irreversible la ciclooxigenasa plaquetaria (véase <a href="#/dersler/farmakoloji/10c">Farmacología 10c</a>). Un solo comprimido puede afectar la función durante una semana; el tiempo habitual de renovación es de 8 días. ${K8(1095)}</p>
  <p>La vitamina E, la indometacina, la sulfinpirazona, el dipiridamol, los antidepresivos tricíclicos, las fenotiazinas, la furosemida y los esteroides alteran la función solo durante 24–48 h. ${K8(1095)}</p>
  <p>Miller da el ejemplo de un adulto de 70 kg que necesita cirugía urgente antes de cumplirse los 8 días tras la aspirina o los 2 días tras los demás fármacos de la lista. ${K8('1095, 1097')} En este ejemplo, 2–5 unidades de concentrado de plaquetas pueden corregir la función. ${K8('1095, 1097')} Miller habla de 30.000–50.000 plaquetas funcionales/mm³ para una coagulación normal. ${K8(1097)} El texto no precisa cuánto aumenta el recuento tras la transfusión. ${K8(1097)}</p>
  <div class="note plain"><b>Nota del Atlas.</b> Las cifras celulares de Miller deben leerse por µL (mm³) y no por mL. ${K8('1095, 1097')} En el abordaje actual, si la probabilidad de trombocitopenia inmune inducida por heparina (TIH) es alta, se suspende la heparina y se inicia un anticoagulante distinto de la heparina.</div>
</section>

<section class="wrap blk ders-sec" id="kl33b-hit">
  <h2>Trombocitopenia inducida por heparina y predisposición a la trombosis</h2>
  <p class="intro">En la TIH inmune, el anticuerpo se dirige contra el factor plaquetario 4 (PF4) unido a la heparina. ${K8(1008)} La distinción entre tipos I y II y el curso trombótico están en <a href="#/dersler/farmakoloji/24b">Farmacología 24b</a>.</p>
  ${sekil('hit', '¿Cuándo se administró la heparina y cuándo bajaron las plaquetas?', `La forma de la curva es esquemática; los 5–10 días y «en horas» proceden del libro. ${K8('1008, 1097')}`)}
  <p>En la primera exposición, el cuadro suele aparecer en 5–10 días. ${K8(1008)} En un paciente previamente sensibilizado, al repetir la heparina bastan unas horas. ${K8(1097)} Se ha demostrado que su frecuencia aumenta en cuidados intensivos. ${K8(1097)}</p>
  <ol>
    <li><b>Empiece por la puntuación 4T:</b> trombocitopenia, momento del descenso, presencia de trombosis, otra causa de la trombocitopenia. ${K8(1097)}</li>
    <li><b>Busque el anticuerpo:</b> enzimoinmunoanálisis. ${K8(1097)}</li>
    <li><b>No espere:</b> si la sospecha es alta, puede iniciarse el tratamiento sin esperar la confirmación. ${K8(1097)} El argatrobán es un inhibidor directo de la trombina eficaz. ${K8(1097)}</li>
  </ol>
  <p>La decisión sobre la heparina para la circulación extracorpórea (CEC) en un paciente con antecedente de TIH se explica en la <a href="#/dersler/klinik/04c">Lección 04c</a>. Las principales causas de predisposición a la trombosis son el factor V Leiden, la mutación 20210A de la protrombina, la homocisteína plasmática elevada y el síndrome antifosfolípido; consulte con el especialista local. ${K8(1097)}</p>
</section>

<section class="wrap blk ders-sec" id="kl33b-test">
  <h2>Antecedentes de hemorragia y prolongación inesperada del INR o del TTPa</h2>
  <p class="intro">El cribado sistemático de la coagulación no está indicado; la decisión de realizar pruebas se basa en la historia y en el riesgo. ${K8(1007)} Pregunte por diagnósticos, tratamientos, hemorragias previas y antecedentes familiares. ${K8(1007)} Ante un resultado inesperado, repita primero la prueba. ${K8(1007)}</p>
  <p>La facilidad para hacerse hematomas, la hemorragia prolongada tras un corte, la menstruación abundante y el sangrado de las encías son sensibles, pero no específicos. ${K8(1007)} Un cambio reciente es más significativo que una molestia de toda la vida. ${K8(1007)} La hemorragia tras una cirugía o un parto, sobre todo la que requiere una transfusión inesperada, es una pista más firme, pero no establece el diagnóstico. ${K8(1007)} Se buscan petequias, equimosis múltiples, hematomas, ictericia y hemorragia manifiesta. ${K8(1007)}</p>
  <div class="cols">
    <div class="card"><h3>¿A quién se le hacen pruebas?</h3>
      <p>En pacientes con un trastorno hemorrágico conocido, hepatopatía o tratamiento anticoagulante: hemograma con plaquetas, INR, TTPa. Según la causa se añaden pruebas hepáticas, proteínas y albúmina. ${K8(1007)}</p></div>
    <div class="card"><h3>Criterio británico que recoge Miller</h3>
      <p>Se buscan tres condiciones a la vez: ASA III–IV; cirugía intermedia, mayor o compleja; uso de anticoagulantes o hepatopatía crónica conocida. ${K8(1007)}</p></div>
  </div>
  ${sekil('aptt', 'Del tiempo de coagulación prolongado a la causa', K8(1007))}
  <ul>
    <li><b>INR prolongado, sin antagonista de la vitamina K:</b> las causas más frecuentes son el error de laboratorio, la hepatopatía y la malnutrición. ${K8(1007)} Si la repetición también es anómala, se solicitan pruebas hepáticas y panel de hepatitis y se considera derivar a hematología. ${K8(1007)} Puede probarse vitamina K oral, 1–5 mg al día durante 3 días. ${K8(1007)}</li>
    <li><b>TTPa prolongado:</b> puede acompañar tanto a la hemorragia como a la trombosis. ${K8(1007)} El anticoagulante lúpico es un ejemplo de lo segundo. ${K8(1007)} Si el TTPa se corrige al mezclar con plasma normal, sugiere déficit de factor; si no se corrige, sugiere un inhibidor. ${K8(1007)}</li>
    <li><b>Heparina:</b> incluso una pequeña cantidad de heparina en la sangre extraída de un catéter permanente puede prolongar el TTPa. ${K8(1007)} Entre las causas distintas de la heparina están la EvW y la hemofilia. ${K8(1007)}</li>
  </ul>
  <p>Se pospone la cirugía electiva hasta encontrar y corregir la causa. ${K8(1007)} Las vías que miden las pruebas están en <a href="#/dersler/fizyoloji/72">Fisiología 72</a>.</p>
</section>

<section class="wrap blk ders-sec" id="kl33b-hemofili">
  <h2>Hemofilia: mida el nivel, calcule la dosis, busque el inhibidor</h2>
  <p class="intro">En la hemofilia el TTPa suele estar prolongado; el INR y el recuento de plaquetas son normales. ${K8(1007)} A medida que baja la actividad del factor, aumenta el riesgo de hemorragia. ${K8(1007)}</p>
  <div class="tbl-wrap"><table class="tbl">
    <thead><tr><th scope="col">Tipo</th><th scope="col">Factor deficitario</th><th scope="col">Herencia y frecuencia</th><th scope="col">Proporción de casos graves</th></tr></thead>
    <tbody>
      <tr><th scope="row">A</th><td>VIII</td><td>Recesiva ligada al X; 1 de cada 5000 varones nacidos ${K8(1007)}</td><td>Aproximadamente dos tercios ${K8(1007)}</td></tr>
      <tr><th scope="row">B (Christmas)</th><td>IX</td><td>Recesiva ligada al X; 1 de cada 30.000 varones nacidos ${K8(1007)}</td><td>50% ${K8(1007)}</td></tr>
      <tr><th scope="row">C (Rosenthal)</th><td>XI</td><td>Autosómica recesiva; en personas de origen judío asquenazí ${K8(1007)}</td><td>No se indica</td></tr>
    </tbody></table></div>
  <p>En la hemofilia A y B, el hijo varón de una madre portadora puede enfermar. ${K8(1097)} Un padre enfermo no transmite la enfermedad a su hijo varón. ${K8(1097)} En parientes con la misma mutación, la gravedad de la hemorragia es similar. ${K8(1007)} En el tipo grave la hemorragia empieza a edad temprana y el riesgo de hemorragia grave y espontánea es alto. ${K8(1007)}</p>
  <ul>
    <li><b>Grave:</b> actividad del factor &lt;1%. ${K8(1007)}</li>
    <li><b>Moderada:</b> 1–5%. ${K8(1007)}</li>
    <li><b>Leve:</b> &gt;5% y &lt;40%. ${K8(1007)}</li>
  </ul>
  ${sekil('faktor', 'Calcule la dosis del factor y siga el descenso del nivel', `La caída exponencial y la infusión a velocidad constante son esquemáticas. Las fórmulas de aumento, los objetivos y las semividas proceden del libro. ${K8('1007–1008, 1097')}`)}
  <div class="tbl-wrap"><table class="tbl">
    <thead><tr><th scope="col"></th><th scope="col">Hemofilia A · FVIII</th><th scope="col">Hemofilia B · FIX</th></tr></thead>
    <tbody>
      <tr><th scope="row">Objetivo antes de cirugía mayor</th><td>80–100% ${K8(1007)}</td><td>60–80% ${K8(1007)}</td></tr>
      <tr><th scope="row">Hasta la cicatrización de la herida</th><td colspan="2">50% ${K8(1007)}</td></tr>
      <tr><th scope="row">Dosis (UI)</th><td>kg × 0,5 × aumento absoluto deseado (%) ${K8(1007)}</td><td>kg × aumento absoluto deseado (%) ${K8(1008)}</td></tr>
      <tr><th scope="row">Dosis habitual para alcanzar una actividad cercana al 100%</th><td>50 UI/kg ${K8(1008)}</td><td>100–120 UI/kg ${K8(1008)}</td></tr>
      <tr><th scope="row">Semivida</th><td>6–10 h ${K8(1097)}</td><td>8–16 h ${K8(1097)}</td></tr>
      <tr><th scope="row">Ejemplo de mantenimiento en Miller</th><td>1,5 UI/kg/h ${K8(1097)}</td><td>1,5 UI/kg cada 2 h ${K8(1097)}</td></tr>
    </tbody></table></div>
  <p>En la cirugía electiva, el nivel se mide 48 h antes. ${K8(1097)} El capítulo de enfermedades concomitantes de Miller da un objetivo del 40%. ${K8(1097)} El ejemplo de llegar a ese objetivo desde actividad cero con 20 UI/kg corresponde al FVIII. ${K8(1097)} En las fórmulas del capítulo de evaluación preoperatoria, el aumento esperado con 1 UI/kg es de 2 puntos porcentuales para el FVIII y de 1 para el FIX. ${K8('1007–1008')} Los objetivos de las guías que recoge el capítulo preoperatorio son más altos para la cirugía mayor. ${K8(1007)}</p>
  <p>La reposición dura unos 6–10 días tras la cirugía, según la actividad del factor. ${K8(1097)} Planifique con el hematólogo; evite la inyección intramuscular. ${K8('1007–1008')}</p>
  <h3>Si el nivel no sube como se espera, piense en el inhibidor</h3>
  <p>En alrededor del 10% de las personas con hemofilia A o B se desarrolla un anticuerpo, generalmente de tipo IgG, que inactiva el factor. ${K8(1097)} La pista es que la actividad del factor no aumenta al incubar el plasma del paciente con plasma fresco congelado. ${K8(1097)} La plasmaféresis no elimina bien el anticuerpo y la respuesta a la inmunosupresión es variable. ${K8(1097)} Si hay inhibidor, planifique el tratamiento con el hematólogo. ${K8(1007)}</p>
</section>

<section class="wrap blk ders-sec" id="kl33b-vwd">
  <h2>Enfermedad de von Willebrand: no dé DDAVP sin conocer el tipo</h2>
  <p class="intro">La enfermedad de von Willebrand (EvW) es la coagulopatía congénita más frecuente; afecta a alrededor del 1% de la población, en ambos sexos. ${K8(1008)} La desmopresina (DDAVP) aumenta la liberación del factor de von Willebrand (FvW) desde el endotelio. ${K8(1008)} En el tipo 3 hay muy poco FvW que liberar o ninguno; en el tipo 2B, el FvW anómalo liberado puede causar trombocitopenia. ${K8(1008)}</p>
  ${sekil('vwd', '¿Qué libera el endotelio en respuesta al DDAVP?', `El número de moléculas es esquemático; el aumento de 3–4 veces y las diferencias entre tipos proceden del libro. ${K8(1008)}`)}
  <p>El INR y el recuento de plaquetas suelen ser normales; en el tipo 2B puede haber trombocitopenia leve. El TTPa puede prolongarse, aunque en los casos leves puede seguir siendo normal. ${K8(1008)}</p>
  <p>El diagnóstico se basa en tres mediciones: la función del FvW con cofactor de ristocetina, el antígeno del FvW y el factor VIII. La mayoría de los pacientes tiene antecedentes de hemorragia. ${K8(1008)} Algunos no se diagnostican hasta una cirugía mayor o el uso de aspirina/AINE. ${K8(1008)}</p>
  <div class="tbl-wrap"><table class="tbl">
    <thead><tr><th scope="col">Tipo</th><th scope="col">Defecto</th><th scope="col">Tratamiento según Miller (se prueba la respuesta al DDAVP)</th></tr></thead>
    <tbody>
      <tr><th scope="row">1</th><td>80% de los casos; cuantitativo ${K8(1008)}</td><td>Desmopresina ${K8(1008)}</td></tr>
      <tr><th scope="row">2A</th><td>Cuantitativo y cualitativo ${K8(1008)}</td><td>Desmopresina ${K8(1008)}</td></tr>
      <tr><th scope="row">2B</th><td>Raro; cuantitativo y cualitativo ${K8(1008)}</td><td>Concentrado de FVIII con FvW o, si no hay, crioprecipitado; <b>DDAVP contraindicado</b> ${K8(1008)}</td></tr>
      <tr><th scope="row">2M</th><td>Cualitativo ${K8(1008)}</td><td>Desmopresina ${K8(1008)}</td></tr>
      <tr><th scope="row">2N</th><td>Cualitativo; nivel de FvW normal, FVIII bajo ${K8(1008)}</td><td>Desmopresina; el efecto puede ser muy breve ${K8(1008)}</td></tr>
      <tr><th scope="row">3</th><td>Raro; FvW muy bajo o no medible ${K8(1008)}</td><td>Desmopresina, por lo general ineficaz y no recomendada; preparado de FvW ${K8(1008)}</td></tr>
    </tbody></table></div>
  <p>Los tipos 1, 2A, 2B y 2M suelen ser autosómicos dominantes; el tipo 3, autosómico recesivo. ${K8(1008)}</p>
  <div class="card"><h3>Administración del DDAVP</h3>
    <ul>
      <li><b>IV:</b> 0,3 µg/kg en 15–30 min. ${K8(1008)} La administración lenta reduce la hipotensión, el enrojecimiento y la taquicardia. ${K8(1008)}</li>
      <li><b>Pulverización nasal:</b> 150 µg por debajo de 50 kg y 300 µg a partir de 50 kg. ${K8(1008)}</li>
      <li><b>Esperable:</b> el FvW suele aumentar 3–4 veces. ${K8(1008)} También se liberan FVIII y activador del plasminógeno. ${K8(1008)}</li>
      <li><b>Dosis de prueba:</b> la respuesta varía de una persona a otra. ${K8(1008)} Administre una dosis de prueba antes de la cirugía y vigile el FvW y el FVIII durante 4 h. ${K8(1008)}</li>
    </ul></div>
  <p>Si la respuesta es insuficiente se administra FvW: concentrado de FVIII con FvW, FvW purificado o FvW recombinante. El crioprecipitado puede usarse, pero es una opción secundaria si se dispone de estos preparados, porque el riesgo de transmisión viral es mayor. ${K8(1008)} El hematólogo participa en la atención. ${K8(1008)}</p>
</section>

<section class="wrap blk ders-sec" id="kl33b-litik">
  <h2>Paciente que ha recibido fibrinolíticos, DDAVP en cirugía cardiaca y transfusión masiva</h2>
  <p class="intro">La heparina detiene el crecimiento del coágulo, pero no lo disuelve. ${K8(1097)} La uroquinasa, la estreptoquinasa y el t-PA sí disuelven el coágulo y, al hacerlo, también disuelven el tapón hemostático del campo quirúrgico. ${K8(1097)}</p>
  ${sekil('litik', 'El mismo trombo: heparina o fibrinolítico', `La velocidad de disolución y el momento de suspender el fármaco son esquemáticos. ${K8(1097)}`)}
  <p>Estos fármacos se usan en la embolia pulmonar, la trombosis venosa profunda, el ictus y la arteriopatía oclusiva. ${K8(1097)} Suspender el fármaco y reponer el fibrinógeno con crioprecipitado o plasma puede controlar rápidamente la hemorragia. ${K8(1097)} Como el efecto de la uroquinasa y la estreptoquinasa suele terminar en 1 h, rara vez se necesita esta medida antes de la cirugía. ${K8(1097)}</p>
  <p>En el paciente que ha recibido t-PA recientemente faltan datos sobre la mejor preparación. ${K8(1097)} No siempre es posible esperar tres semividas; el aumento de la actividad de la plasmina puede medirse durante 4–8 h o incluso más. ${K8(1097)} Incluso la vigilancia minuciosa del campo quirúrgico puede ser insuficiente. ${K8(1097)} En el paciente vascular o cardiaco que necesita heparina intraoperatoria, algunos clínicos administran crioprecipitado previamente y EACA durante la administración de heparina. ${K8(1097)}</p>
  <h3>¿DDAVP sistemático?</h3>
  <p>En un metanálisis de cirugía cardiaca, el DDAVP no redujo de forma clínicamente significativa la transfusión en pacientes no seleccionados; no se recomienda de forma sistemática. ${K8(1098)} Puede reducir la hemorragia posoperatoria en tres subgrupos: ${K8(1098)}</p>
  <ul>
    <li>Quienes han tomado aspirina en los últimos 7 días. ${K8(1098)}</li>
    <li>Quienes superan los 140 min de CEC. ${K8(1098)}</li>
    <li>Quienes tienen una disfunción plaquetaria demostrada. ${K8(1098)}</li>
  </ul>
  <p>En la hemorragia gastrointestinal masiva y en el traumatismo se agotan primero las plaquetas y luego los factores; la carencia aparece tras unas 10 unidades de sangre y se corrige con concentrado de plaquetas y plasma fresco congelado. Una proporción 1:1:1 de hematíes, plasma y plaquetas puede ser útil. ${K8(1097)} La aplicación y la monitorización están en la <a href="#/dersler/klinik/25c">Lección 25c</a>.</p>
</section>

<section class="wrap blk ders-sec" id="kl33b-granulosit">
  <h2>Granulocitopenia y factores de crecimiento</h2>
  <p class="intro">Miller señala un beneficio en la supervivencia con factores de crecimiento y transfusión de granulocitos en pacientes sépticos con menos de 500 granulocitos/mm³. ${K8(1095)}</p>
  ${sekil('ilik', '¿Qué factor estimula la proliferación de cada célula?', `El árbol celular está simplificado. ${K8('1096–1097')}`)}
  <p>Además de la eritropoyetina, se han identificado y clonado más de 14 factores de crecimiento hemolinfopoyéticos o citocinas, que actúan mediante receptores de la superficie celular. ${K8(1095)} Los factores estimulantes de colonias permiten tratamientos oncológicos más intensos. ${K8(1095)} Algunos informes perioperatorios señalan que el intercambio de gases puede alterarse cuando aparecen efectos inmunitarios adversos. ${K8(1095)}</p>
  <p>En el trasplante de médula ósea, las complicaciones suelen aparecer no al recoger las células, sino tras el trasplante. ${K8(1095)} Una prueba de función pulmonar anómala antes del trasplante permite prever complicaciones posteriores, pero su valor predictivo no basta para descartar el trasplante. ${K8(1095)}</p>
  <div class="tbl-wrap"><table class="tbl"><caption>Efectos principales de los factores de crecimiento</caption>
    <thead><tr><th scope="col">Factor (otro nombre)</th><th scope="col">Efecto</th></tr></thead>
    <tbody>
      <tr><th scope="row">Eritropoyetina</th><td>Producción de hematíes ${K8(1096)}</td></tr>
      <tr><th scope="row">G-CSF</th><td>Proliferación y diferenciación de los granulocitos; libera neutrófilos de la médula ósea y aumenta su quimiotaxis, fagocitosis, citotoxicidad dependiente de anticuerpos y metabolismo oxidativo. Con la IL-3 estimula la colonia de megacariocitos. Aumenta la capacidad de los monocitos para destruir <em>Candida</em>, <em>M. avium-intracellulare</em> y células tumorales ${K8(1096)}</td></tr>
      <tr><th scope="row">GM-CSF</th><td>Granulocitos, macrófagos y megacariocitos; eritropoyesis en presencia de eritropoyetina. ${K8(1096)} Aumenta la actividad de neutrófilos, eosinófilos y macrófagos, la adhesión de los neutrófilos, la liberación de histamina por los basófilos, la proliferación de linfocitos T con la IL-2 y las series de linfocitos B ${K8(1096)}</td></tr>
      <tr><th scope="row">CSF-1 (CSF de macrófagos)</th><td>Sobre todo monocitos y macrófagos; fagocitosis, destrucción, migración y actividad antitumoral; secreción de activador del plasminógeno, G-CSF, interferón, IL-3 y TNF ${K8(1096)}</td></tr>
      <tr><th scope="row">IL-3 (CSF múltiple)</th><td>Granulocitos, macrófagos, eosinófilos, mastocitos, megacariocitos, linfocitos T y B y célula madre mieloide temprana; colonia eritroide con eritropoyetina; proliferación de blastos de LMA; histamina del mastocito ${K8(1096)}</td></tr>
      <tr><th scope="row">IL-1 (pirógeno endógeno)</th><td>Proteína de fase aguda; linfocito T en reposo; quimiotaxis de monocitos y neutrófilos; producción de otros factores de crecimiento; protección frente a la radiación en el ratón ${K8(1096)}</td></tr>
      <tr><th scope="row">IL-2 (factor de crecimiento de linfocitos T)</th><td>Linfocito T, linfocito T citotóxico y linfocito citolítico natural; síntesis de otras citocinas ${K8(1096)}</td></tr>
      <tr><th scope="row">IL-4 (BSF-1)</th><td>IgG e IgE; CMH de clase II y receptor Fc en el linfocito B, síntesis de ADN; linfocito T activado y mastocito; con G-CSF, granulocitos; con eritropoyetina e IL-1, colonias eritroides y de megacariocitos ${K8(1096)}</td></tr>
      <tr><th scope="row">IL-5 (factor de diferenciación de eosinófilos)</th><td>Eosinófilos (sinergia con GM-CSF e IL-3); IgA e IgG; diferenciación del linfocito B; receptor de IL-2 ${K8(1096)}</td></tr>
      <tr><th scope="row">IL-6 (BSF-2, interferón-β₂)</th><td>Diferenciación del linfocito B e IgG; citotoxicidad del linfocito T; con IL-3, célula mieloide temprana; producción de plaquetas ${K8(1096)}</td></tr>
      <tr><th scope="row">IL-7 (linfopoyetina-1)</th><td>Producción de linfocitos B precursores y proliferación de linfocitos T ${K8(1096)}</td></tr>
      <tr><th scope="row">IL-8</th><td>Mediador inflamatorio que activa los neutrófilos; no se considera un verdadero factor de crecimiento ${K8('1096–1097')}</td></tr>
      <tr><th scope="row">IL-9</th><td>Colonia eritroide y megacariocitos ${K8(1096)}</td></tr>
      <tr><th scope="row">IL-10</th><td>En el linfocito T<sub>H</sub>1, <b>suprime</b> la producción de citocinas ${K8(1097)}</td></tr>
      <tr><th scope="row">IL-11</th><td>Precursores de linfocitos B, megacariocitos y mastocitos ${K8(1097)}</td></tr>
      <tr><th scope="row">Factor de células madre (factor de mastocitos)</th><td>Sinérgico con otras citocinas; célula madre en una fase relativamente temprana y linfocito B precursor ${K8(1097)}</td></tr>
    </tbody></table></div>
</section>

<section class="wrap blk ders-sec" id="kl33b-onko">
  <h2>Paciente con cáncer: efecto del tumor, huella del fármaco y de la radiación</h2>
  <p class="intro">Un paciente con cáncer puede estar sano por lo demás o tener afectado todo el organismo. ${K8(1098)} Por eso se evalúan todos los sistemas; la toxicidad de la quimioterapia depende del fármaco y de la dosis. ${K8(1098)}</p>
  <ul>
    <li><b>Metabólico:</b> hipercalcemia por invasión ósea o por PTH ectópica y sustancias similares; nefropatía por ácido úrico; hiponatremia, sobre todo en el cáncer de pulmón de células pequeñas; hipoglucemia por el tumor. ${K8(1098)}</li>
    <li><b>General:</b> náuseas, vómitos, anorexia, caquexia, fiebre. ${K8(1098)}</li>
    <li><b>Neurológico:</b> metástasis intracraneales (10–20% de todos los cánceres), afectación de nervios periféricos y médula espinal, carcinomatosis meníngea, neuropatía por el tratamiento. ${K8(1098)}</li>
    <li><b>Paraneoplásico:</b> dermatomiositis, síndrome de Lambert–Eaton, miopatía, neuropatía distal. ${K8(1098)} El síndrome de Lambert–Eaton se detalla en la <a href="#/dersler/klinik/10b">Lección 10b</a>.</li>
  </ul>
  ${sekil('kemo', 'Elija el fármaco y vea el órgano dañado', K8(1098))}
  <div class="tbl-wrap"><table class="tbl">
    <thead><tr><th scope="col">Grupo</th><th scope="col">Toxicidad</th></tr></thead>
    <tbody>
      <tr><th scope="row">Alquilantes (ciclofosfamida, mecloretamina)</th><td>Mielosupresión, incluida trombocitopenia, alopecia, cistitis hemorrágica, náuseas y vómitos. <b>Pueden comportarse como anticolinesterásicos y prolongar el bloqueo neuromuscular.</b> ${K8(1098)}</td></tr>
      <tr><th scope="row">Vincristina</th><td>Neuropatía periférica, síndrome de secreción inadecuada de ADH ${K8(1098)}</td></tr>
      <tr><th scope="row">Vinblastina</th><td>Mielotoxicidad ${K8(1098)}</td></tr>
      <tr><th scope="row">Cisplatino</th><td>Neuropatía periférica, náuseas intensas ${K8(1098)}</td></tr>
      <tr><th scope="row">Nitrosoureas</th><td>Daño hepático y renal grave, mielotoxicidad, mialgia, parestesias ${K8(1098)}</td></tr>
      <tr><th scope="row">Análogo del ácido fólico (metotrexato)</th><td>Mielosupresión, estomatitis ulcerosa, infiltrado pulmonar intersticial, toxicidad GI, a veces trastorno hepático grave ${K8(1098)}</td></tr>
      <tr><th scope="row">Análogos de pirimidina (fluorouracilo, floxuridina)</th><td>Mielotoxicidad, anemia megaloblástica, trastorno del sistema nervioso, alteraciones hepáticas y GI ${K8(1098)}</td></tr>
      <tr><th scope="row">Análogos de purina (mercaptopurina, tioguanina)</th><td>Sobre todo mielosupresión ${K8(1098)}</td></tr>
      <tr><th scope="row">Antibióticos antitumorales (doxorrubicina, daunorrubicina, mitramicina, mitomicina C, bleomicina)</th><td>Infiltrado pulmonar, miocardiopatía (sobre todo doxorrubicina y daunorrubicina), mielotoxicidad, trastorno GI, hepático y renal ${K8(1098)}</td></tr>
      <tr><th scope="row">Tratamiento biológico e inmunomodulador</th><td>La toxicidad depende del cambio de la función inmunitaria que producen ${K8(1098)}</td></tr>
    </tbody></table></div>
  <p>El límite de dosis acumulada de la doxorrubicina está en la <a href="#/dersler/klinik/17b">Lección 17b</a>, y el manejo del oxígeno y de los líquidos tras la bleomicina, en la <a href="#/dersler/klinik/12b">Lección 12b</a>.</p>
  <div class="note plain"><b>Nota del Atlas.</b> Miller llama «antraciclinas» a los cinco antibióticos; lo correcto es que solo la doxorrubicina y la daunorrubicina son antraciclinas. ${K8(1098)} La ciclofosfamida puede inhibir la colinesterasa plasmática y prolongar el bloqueo por succinilcolina.</div>

  <h3>Límite de la radiación según el tejido</h3>
  ${sekil('rad', 'A medida que sube la dosis, ¿qué límite tisular se supera?', `Los valores son los umbrales de ejemplo de Miller. Conversión de unidades: 100 rad = 1 Gy. La definición de gray está en <a href="#/dersler/fizik/26">Física 26</a>. ${K8(1098)}`)}
  <p>Entre los tejidos que enumera Miller, el órgano con el umbral de daño más bajo es el pulmón. ${K8(1098)} El umbral del corazón es el doble; el hueso soporta la dosis más alta. ${K8(1098)}</p>
  <h3>Dolor y náuseas</h3>
  <p>Muchos pacientes toman analgésicos a dosis altas; el confort perioperatorio es importante, sobre todo en la fase final. ${K8(1098)} El ondansetrón previene el vómito y el midazolam, el vómito desencadenado por el recuerdo. ${K8(1098)} Los antagonistas de la neurocinina-1 también están aprobados para pacientes oncológicos. ${K8(1098)} Los inmunomoduladores, los factores estimulantes y la identificación génica dan esperanza de tratamientos más eficaces y con menos efectos adversos. ${K8(1098)}</p>
</section>

<section class="wrap blk ders-sec" id="kl33b-p1">
  <h2>Part I · Práctica de MTF (verdadero/falso múltiple)</h2>
  <p class="intro">Tres preguntas sobre hemólisis y trastornos plaquetarios, enfermedades hemorrágicas hereditarias y toxicidad del tratamiento del cáncer.</p>
  <div data-viz="mtf" data-q="kl33b-1"></div>
  <div data-viz="mtf" data-q="kl33b-2"></div>
  <div data-viz="mtf" data-q="kl33b-3"></div>
</section>

<section class="wrap blk ders-sec" id="kl33b-p2">
  <h2>Part II · SOE 3 · Anestesia clínica</h2>
  <div class="card soe-soru">
    <h3>Pregunta inicial</h3>
    <p>Explique el plan de una cirugía mayor electiva en un paciente con hemofilia A grave. Para el cálculo de ejemplo, suponga un peso de 70 kg y una actividad basal de FVIII del 0%. ¿Qué objetivo se propone y qué dosis de carga administraría? Si tras la primera dosis el nivel no sube como se espera, ¿qué sospecharía?</p>
  </div>
  <h3>Esquema de respuesta</h3>
  <ol class="iskelet">
    <li><b>Indique el diagnóstico y la gravedad:</b> una actividad &lt;1% es hemofilia A grave. Se espera TTPa prolongado, con INR y plaquetas normales. ${K8(1007)}</li>
    <li><b>Equipo y antecedentes:</b> plan detallado con el hematólogo; hemorragias previas y antecedentes familiares. ${K8(1007)} El nivel se mide 48 h antes de la cirugía. ${K8(1097)}</li>
    <li><b>Objetivo:</b> 80–100% para cirugía mayor. ${K8(1007)}</li>
    <li><b>Dosis:</b> para un objetivo del 100%, 70 × 0,5 × (100 − 0) = 3500 UI (50 UI/kg). ${K8('1007–1008')}</li>
    <li><b>Mantenimiento:</b> la semivida es de 6–10 h; aproximadamente 1,5 UI/kg/h, es decir, 105 UI/h. ${K8(1097)} La actividad medida determina la velocidad. ${K8(1097)}</li>
    <li><b>Posoperatorio:</b> objetivo del 50% hasta la cicatrización de la herida. ${K8(1007)} La reposición dura unos 6–10 días según la actividad medida. ${K8(1097)} No se hacen inyecciones intramusculares. ${K8(1008)}</li>
    <li><b>Si el nivel no sube:</b> piense en un inhibidor (en Miller, alrededor del 10%, generalmente IgG). ${K8(1097)} La actividad no aumenta al incubar con plasma fresco congelado. ${K8(1097)} Planifique el tratamiento con el hematólogo. ${K8(1007)}</li>
  </ol>
  <div class="note"><b>Dibuje/Explique.</b> Ponga las horas en el eje horizontal y la actividad del factor VIII en el vertical. Muestre la curva que baja a la mitad en 6–10 h tras la dosis de carga, las líneas objetivo del 80–100% y del 50%, y cómo la infusión frena el descenso. ${K8('1007, 1097')}</div>
  <div class="note plain"><b>Posibles preguntas adicionales.</b> (1) Si el paciente tuviera EvW de tipo 2B, ¿administraría DDAVP? ${K8(1008)} (2) En un TTPa prolongado, ¿qué distingue la prueba de mezclas? ${K8(1007)} (3) Si las plaquetas bajan el día 7 del posoperatorio en un paciente que recibe heparina, ¿cómo valora la posibilidad de TIH? ${K8('1008, 1097')} (4) En la anemia hemolítica con anticuerpos fríos, ¿cómo prepara el quirófano? ${K8(1095)} (5) ¿Por qué puede prolongarse el bloqueo neuromuscular en un paciente que ha recibido ciclofosfamida? ${K8(1098)}</div>
</section>

<section class="wrap blk ders-sec" id="kl33b-ozet">
  <h2>Resumen</h2>
  <div class="tbl-wrap"><table class="tbl">
    <thead><tr><th scope="col">Trastorno</th><th scope="col">Hallazgo distintivo</th></tr></thead>
    <tbody>
      <tr><th scope="row">AHAI</th><td>Aglutinación en frío, o IgG en el tipo caliente y pruebas cruzadas difíciles. ${K8(1095)}</td></tr>
      <tr><th scope="row">PTI</th><td>Destrucción de plaquetas mediada por autoanticuerpos. ${K8(1008)}</td></tr>
      <tr><th scope="row">PTT inmune</th><td>Anticuerpo contra ADAMTS13 y microangiopatía trombótica. ${K8(1095)}</td></tr>
      <tr><th scope="row">TIH inmune</th><td>Anticuerpo contra el complejo heparina–PF4. ${K8(1008)}</td></tr>
      <tr><th scope="row">Hemofilia A/B</th><td>Déficit de FVIII o FIX. ${K8(1007)}</td></tr>
      <tr><th scope="row">EvW</th><td>Alteración de la cantidad o la función del FvW. ${K8(1008)}</td></tr>
    </tbody></table></div>
  <ul class="ozet">
    <li>Con anticuerpos fríos se calientan los hematíes y los líquidos y se mantiene al paciente a 37 °C; con anticuerpos calientes, se planifica la obtención de sangre compatible antes de la cirugía. ${K8(1095)}</li>
    <li>Ante una trombocitopenia inesperada, repetir el recuento en un tubo sin EDTA; en la PTI, esteroide, esplenectomía, inmunoglobulina; en la PTT, recambio plasmático. ${K8('1008, 1095')}</li>
    <li>La TIH inmune suele aparecer en 5–10 días tras la primera exposición y puede aparecer en horas en el paciente sensibilizado; si la sospecha clínica es alta, el tratamiento puede iniciarse sin esperar el resultado de la prueba. ${K8('1008, 1097')}</li>
    <li>Ante un TTPa prolongado, el orden es: repetición, búsqueda de heparina, mezcla. ${K8(1007)} Que se corrija sugiere déficit de factor; que no se corrija, un inhibidor. ${K8(1007)}</li>
    <li>En cirugía mayor el objetivo es 80–100% en la hemofilia A y 60–80% en la B. ${K8('1007–1008')} La dosis de FVIII lleva el factor 0,5; la de FIX, no. ${K8('1007–1008')}</li>
    <li>El DDAVP a 0,3 µg/kg es la primera opción en el tipo 1, está contraindicado en el 2B y suele ser ineficaz en el 3. ${K8(1008)}</li>
    <li>En el paciente con cáncer, relacione el fármaco con el órgano: doxorrubicina con corazón, metotrexato con pulmón y médula ósea, vincristina y cisplatino con nervio, ciclofosfamida con cistitis hemorrágica y bloqueo neuromuscular prolongado. ${K8(1098)}</li>
    <li>En la lista de Miller, el órgano más sensible a la radiación es el pulmón (1500 rad) y el más resistente, el hueso (7500 rad). ${K8(1098)}</li>
  </ul>
  <div data-viz="tamam" data-modul="klinik" data-bolum="33b"></div>
  <nav class="ders-gec" aria-label="Entre lecciones">
    <a href="#/dersler/klinik/33a">← Porfirias, inmunodeficiencias primarias, mastocitosis, fibrosis quística y enfermedades del tejido conjuntivo</a>
    <a href="#/dersler/klinik/33c">Siguiente: Comorbilidades raras en el embarazo, coagulopatías, cardiopatía y miocardiopatía periparto (MCPP) →</a>
  </nav>
</section>
`
  };

  function soru(no, kok, kaynak, onermeler) {
    return { no, kok, kaynak, kagit: 'Paper B · Anestesia clínica', onermeler };
  }

  VERI.sorular['kl33b-1'] = soru(1,
    '¿Cuáles de las siguientes afirmaciones sobre las anemias hemolíticas y los trastornos plaquetarios son verdaderas?',
    'K8 C1 B31–B32 · Hemólisis y plaquetas', [
      { t: 'En la anemia hemolítica autoinmune con anticuerpos calientes, la medida básica es mantener al paciente a 37 °C para evitar la aglutinación de hematíes.', d: false, n: 'Falso. La aglutinación que se previene con calor es propia del tipo con anticuerpos fríos; en el tipo caliente interviene la IgG y la dificultad principal son las pruebas cruzadas [[K8 C1 s. 1095]].' },
      { t: 'En la púrpura trombótica trombocitopénica inmune, los anticuerpos se dirigen contra ADAMTS13.', d: true, n: 'Verdadero. Es una microangiopatía trombótica rara de origen inmunitario; el recambio plasmático, los corticoides y el rituximab han mejorado la supervivencia [[K8 C1 s. 1095]].' },
      { t: 'En la trombocitopenia inmune, los pacientes sangran más de lo esperado con el mismo recuento de plaquetas.', d: false, n: 'Falso. Probablemente porque predominan las plaquetas jóvenes, incluso con recuentos muy bajos la hemorragia es menor de lo esperado [[K8 C1 s. 1008]].' },
      { t: 'En un paciente previamente sensibilizado, la trombocitopenia inducida por heparina puede desarrollarse en horas tras repetir la heparina.', d: true, n: 'Verdadero. En la primera exposición suelen pasar 5–10 días; en la reexposición pueden bastar unas horas [[K8 C1 s. 1008]] [[K8 C1 s. 1097]].' },
      { t: 'La agregación de plaquetas en un tubo con EDTA puede causar seudotrombocitopenia.', d: true, n: 'Verdadero. Por eso, ante un recuento bajo inesperado se repite la prueba, se revisa el frotis y se usa un tubo sin EDTA [[K8 C1 s. 1008]].' }
    ]);

  VERI.sorular['kl33b-2'] = soru(2,
    '¿Cuáles de las siguientes afirmaciones sobre el manejo perioperatorio de los trastornos hemorrágicos hereditarios son verdaderas?',
    'K8 C1 B31–B32 · Hemofilia y EvW', [
      { t: 'La desmopresina está contraindicada en la enfermedad de von Willebrand de tipo 2B.', d: true, n: 'Verdadero. Puede aumentar la liberación de FvW anómalo y causar trombocitopenia; se prefiere el concentrado de factor VIII con FvW al crioprecipitado [[K8 C1 s. 1008]].' },
      { t: 'En la hemofilia B, la dosis necesaria para subir la actividad del FIX 60 puntos porcentuales es de 30 UI/kg.', d: false, n: 'Falso. La dosis de FIX es kg × aumento deseado, es decir, 60 UI/kg; el factor 0,5 solo está en la fórmula del FVIII [[K8 C1 s. 1007–1008]].' },
      { t: 'En la hemofilia A el INR suele prolongarse y el TTPa se mantiene normal.', d: false, n: 'Falso. El TTPa se prolonga; el INR y el recuento de plaquetas son normales [[K8 C1 s. 1007]].' },
      { t: 'Que un TTPa prolongado se corrija tras mezclar con plasma normal sugiere un déficit de factor.', d: true, n: 'Verdadero. En el déficit de factor el TTPa se corrige; en presencia de un inhibidor no se corrige [[K8 C1 s. 1007]].' },
      { t: 'Los anticuerpos inhibidores que aparecen en la hemofilia se eliminan eficazmente con plasmaféresis.', d: false, n: 'Falso. Suelen ser IgG y la plasmaféresis es poco eficaz para eliminarlos; la respuesta a la inmunosupresión es variable [[K8 C1 s. 1097]].' }
    ]);

  VERI.sorular['kl33b-3'] = soru(3,
    '¿Cuáles de las siguientes afirmaciones sobre la toxicidad del tratamiento del cáncer y el uso de DDAVP en cirugía cardiaca son verdaderas?',
    'K8 C1 B32 · Enfermedad oncológica y DDAVP', [
      { t: 'La ciclofosfamida puede prolongar el bloqueo neuromuscular.', d: true, n: 'Verdadero. Los agentes alquilantes pueden comportarse como anticolinesterásicos [[K8 C1 s. 1098]].' },
      { t: 'La vincristina puede causar neuropatía periférica y síndrome de secreción inadecuada de ADH.', d: true, n: 'Verdadero. El efecto destacado de la vinblastina, en cambio, es la mielotoxicidad [[K8 C1 s. 1098]].' },
      { t: 'Según los umbrales de radiación de Miller, el umbral de daño del riñón es más alto que el de la médula espinal.', d: false, n: 'Falso. Miller da 2400 rad para el riñón y 4000 rad para la médula espinal [[K8 C1 s. 1098]].' },
      { t: 'El metotrexato puede causar infiltrados pulmonares intersticiales.', d: true, n: 'Verdadero. También causa mielosupresión, estomatitis ulcerosa, toxicidad GI y, a veces, trastorno hepático grave [[K8 C1 s. 1098]].' },
      { t: 'No se recomienda la desmopresina sistemática en pacientes no seleccionados sometidos a circulación extracorpórea.', d: true, n: 'Verdadero. En el metanálisis, la exposición a la transfusión no disminuyó de forma clínicamente significativa; el beneficio puede estar en subgrupos seleccionados [[K8 C1 s. 1098]].' }
    ]);
})();
