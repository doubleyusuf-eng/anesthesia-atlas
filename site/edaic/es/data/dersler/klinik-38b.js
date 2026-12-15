VERI.sorular = VERI.sorular || {};
(function () {
  'use strict';

  const K8 = (s) => `[[K8 C2 s. ${s}]]`;
  const sekil = (id, baslik, cap, alt = '') =>
    `<div class="viz"><div class="viz-head"><h3>${baslik}</h3></div><div data-viz="kl38b_${id}"></div><p class="viz-cap" aria-live="polite">${cap}</p>${alt ? `<p class="viz-foot">${alt}</p>` : ''}</div>`;

  const NAV = [
    ['devre', 'Arritmia y circuito'],
    ['crt', 'Marcapasos y TRC'],
    ['icd', 'DAI y desfibrilación'],
    ['hazirlik', 'Preparación y elección'],
    ['test', 'Implante y prueba'],
    ['lead', 'Extracción de electrodos'],
    ['rf', 'Ablación por RF'],
    ['ablasyon', 'ECI y VJAF'],
    ['p1', 'Part I'],
    ['p2', 'Part II'],
    ['ozet', 'Resumen']
  ];

  SAYFALAR['dersler/klinik/38b'] = {
    grup: 'dersler',
    eyebrow: 'Anestesia clínica · Capítulo 38 · Lección 38b · suplemento de Miller',
    baslik: 'Anestesia en el laboratorio de electrofisiología: implante de dispositivos, extracción láser de electrodos y ablación con catéter (VJAF/ECI)',
    lede: `El plan anestésico en el laboratorio de electrofisiología lo determinan el procedimiento y la enfermedad concomitante. ${K8(255)} El marcapasos suele implantarse con anestesia local; la prueba del DAI, la extracción de electrodos y las ablaciones largas pueden requerir anestesia general. ${K8('260–263')}`,
    html: `
<nav class="wrap ders-nav" aria-label="En esta lección">${NAV.map(([id, ad], i) => `<button type="button" data-scroll="kl38b-${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="kl38b-devre">
  <h2>¿Qué corrige el laboratorio? Foco y circuito</h2>
  <p class="intro">La arritmia es una alteración de la formación del impulso, de su conducción o de ambas; la electrofisiología localiza ese origen y puede eliminarlo en la misma sesión. ${K8(255)} Una arritmia puede poner en peligro la vida al reducir el gasto cardiaco o el flujo sanguíneo miocárdico, o al desencadenar una arritmia más grave. ${K8(255)}</p>
  ${sekil('devre', 'Elija la arritmia y vea juntos su origen y su ECG', `Un pequeño foco puede generar impulsos, o el impulso puede girar en un circuito cerrado. ${K8(256)} La ablación se dirige a ese foco o circuito. ${K8(256)}`, `Representación esquemática; los trazados del ECG son simulados. ${K8('256–259')}`)}
  <ul>
    <li><b>Trastorno de la formación:</b> aumento o disminución del automatismo, de la actividad parasistólica y de la actividad desencadenada. ${K8(255)}</li>
    <li><b>Trastorno de la conducción:</b> conducción disminuida, reentrada, bloqueo de entrada, bloqueo de salida, conducción oculta y conducción supernormal. ${K8(255)}</li>
    <li><b>Condición de reentrada:</b> un anillo de tejido separado funcionalmente del tejido vecino y un bloqueo unidireccional, transitorio o permanente, en una parte del anillo. ${K8(257)}</li>
    <li><b>Causa del bloqueo unidireccional:</b> anatómica (rama, fibrosis, doble vía, vía accesoria) o funcional (isquemia, efecto farmacológico). ${K8(257)}</li>
  </ul>
  <p>El estudio electrofisiológico intracardiaco confirma el mecanismo de la arritmia, muestra su trayecto anatómico y guía la ablación; también permite evaluar el efecto de los fármacos a través de la estabilidad eléctrica de los ventrículos. ${K8(258)} Uno de los motivos para recurrir al procedimiento es que los antiarrítmicos pueden ser insuficientes y a veces provocar arritmias potencialmente mortales y muerte súbita. ${K8('255–256')}</p>
  <p>En la base de la mayoría de las arritmias ventriculares y de las taquiarritmias supraventriculares hay una reentrada. ${K8(257)} Una arritmia se define por la frecuencia, la regularidad del ritmo, el lugar de origen del impulso, la conducción, la frecuencia ventricular y casos especiales como la preexcitación. ${K8(257)} La base celular de la excitación se encuentra en <a href="#/dersler/fizyoloji/57">Músculo cardiaco</a>; el tratamiento de las arritmias y el uso del imán en el DAI, en <a href="#/dersler/klinik/03d">Lección 03d</a>.</p>
  <div class="tbl-wrap"><table class="tbl">
    <thead><tr><th>Ritmo</th><th>Característica definitoria</th><th>Nota clínica</th></tr></thead>
    <tbody>
      <tr><td><b>Aleteo auricular</b></td><td>Macrorreentrada; las ondas de aleteo de 250–350/min se distinguen mejor en las derivaciones inferiores. ${K8(257)}</td><td>Con frecuencia se conduce 2:1 y la frecuencia ventricular es de 150 lpm; la relación de conducción puede cambiar de repente. ${K8(257)}</td></tr>
      <tr><td><b>Fibrilación auricular (FA)</b></td><td>La taquiarritmia de complejo estrecho más frecuente en la población general. ${K8(257)}</td><td>En K8, la prevalencia es del 0,9% en torno a los 40 años y del 5,9% en mayores de 65 años; el riesgo estimado de ictus sin tratamiento es del 3–5%; también contribuye a la angina. ${K8(257)} Los principales factores de riesgo son la cardiopatía estructural, la valvulopatía y la hipertrofia ventricular izquierda. ${K8(257)}</td></tr>
      <tr><td><b>Taquicardia ventricular (TV)</b></td><td>≥3 latidos ectópicos ventriculares consecutivos a una frecuencia &gt;100 lpm. ${K8(257)} Según K8, es sostenida si dura más de 30 segundos y no sostenida si termina espontáneamente en un plazo de 30 segundos. ${K8(257)}</td><td>La TV no sostenida suele ser asintomática; puede causar palpitaciones, astenia y presíncope. ${K8(257)}</td></tr>
      <tr><td><b>TV monomorfa</b></td><td>Según K8, es de un solo foco y suele deberse a reentrada. ${K8(257)}</td><td>En la cardiopatía coronaria el circuito está en el miocardio ventricular; en la miocardiopatía dilatada con bloqueo de rama izquierda es frecuente la reentrada rama-rama. ${K8(257)} También puede verse en un corazón normal. ${K8(257)}</td></tr>
      <tr><td><b>TV polimorfa, torsades de pointes</b></td><td>K8 asocia la TV polimorfa con varios focos. ${K8(257)} Puede verse en el alargamiento adquirido marcado del QT. ${K8(257)}</td><td>Las torsades pueden aparecer por fármacos y alteraciones electrolíticas; suelen ser paroxísticas, con frecuencia causan pérdida de conciencia y raramente evolucionan a FV. ${K8('257–258')}</td></tr>
      <tr><td><b>Fibrilación ventricular (FV)</b></td><td>Numerosas ondas dispersas al azar; suele seguir a una taquiarritmia ventricular, pero puede ser primaria. ${K8(258)}</td><td>En K8, el 80–85% de las muertes cardiacas súbitas se atribuye a la FV. ${K8(258)} La causa más frecuente es el infarto agudo de miocardio; también aparece en la isquemia crónica, la hipoxia, la acidosis y la hemorragia masiva. ${K8(258)}</td></tr>
    </tbody>
  </table></div>
  <h3>Variabilidad considerada normal</h3>
  <ul>
    <li>La frecuencia sinusal es de 60–100 lpm y puede bajar a 30–50 lpm durante el sueño. ${K8(256)}</li>
    <li>Una pausa sinusal de hasta tres segundos, el bloqueo sinoauricular, el ritmo de la unión y el bloqueo AV nodal de primer y segundo grado pueden ser variantes normales, sobre todo en deportistas entrenados. ${K8(256)}</li>
    <li><b>Incompetencia cronotrópica:</b> incapacidad de la frecuencia para alcanzar al menos el 85% del máximo para la edad (220 − edad) durante el ejercicio. ${K8(256)}</li>
    <li><b>Arritmia sinusal:</b> variación del intervalo P–P superior al 10%. ${K8(256)} El cambio cíclico del tono vagal suele relacionarse con la respiración. ${K8(256)} La frecuencia aumenta en la inspiración y disminuye en la espiración. ${K8(256)} La arritmia sinusal es más frecuente en personas sin cardiopatía y desaparece con el ejercicio, la apnea voluntaria y la atropina. ${K8(256)}</li>
  </ul>
  <p>El impulso sinusal llega al nodo auriculoventricular (AV) a través del miocardio auricular o de los tractos internodales anterior, medio y posterior. ${K8(256)} Estos tractos no son vías separadas, sino grupos de células que conducen algo más rápido. ${K8(256)} El nodo AV retrasa el impulso y después el sistema de His–Purkinje lo distribuye a los ventrículos. ${K8(256)} Para las ondas y los intervalos, consulte la lección <a href="#/dersler/fizyoloji/58">Electrocardiograma</a>.</p>
</section>

<section class="wrap blk ders-sec" id="kl38b-crt">
  <h2>Marcapasos permanente y resincronización</h2>
  <p class="intro">El marcapasos trata la bradicardia sintomática y puede ajustar la frecuencia a las necesidades circulatorias. ${K8(260)} La terapia de resincronización cardiaca (TRC), por su parte, vuelve a coordinar las aurículas y los ventrículos cuya sincronía está alterada. ${K8(260)}</p>
  ${sekil('crt', '¿Qué cambia al estimular los dos ventrículos a la vez?', `La contracción descoordinada reduce la eficacia del corazón. ${K8(256)} Cuando la estimulación biventricular restablece la coordinación, la fracción de eyección (FE) y el gasto cardiaco pueden aumentar y el consumo de oxígeno puede disminuir. ${K8(256)}`, `Representación esquemática. ${K8('256–260')}`)}
  <div class="cols">
    <div class="card"><h3>Situaciones en que se valora un marcapasos</h3><ul>
      <li>Enfermedad del nódulo sinusal: la mayoría de los casos. ${K8(259)}</li>
      <li>Bloqueo AV adquirido; bloqueo bifascicular y trifascicular crónico. ${K8(259)}</li>
      <li>Hipersensibilidad del seno carotídeo, síndromes de mediación neural, síndrome vasodepresor maligno. ${K8('259–260')}</li>
      <li>Miocardiopatía hipertrófica. ${K8(260)}</li>
    </ul><p>El objetivo principal es tratar la bradicardia sintomática. ${K8(260)}</p></div>
    <div class="card"><h3>Selección de pacientes para TRC en K8</h3><ul>
      <li>Insuficiencia cardiaca sintomática resistente al tratamiento farmacológico, NYHA III–IV; isquémica o no isquémica. ${K8(260)}</li>
      <li>Se ha demostrado beneficio en pacientes con retraso de la conducción y disfunción sistólica del ventrículo izquierdo. ${K8(260)}</li>
      <li>Combinada con un DAI, protege además frente al riesgo de muerte súbita. ${K8(260)}</li>
    </ul></div>
  </div>
  <p>La TRC aumenta la velocidad de ascenso de la presión ventricular izquierda, el volumen sistólico, la presión de pulso y el índice cardiaco. ${K8(259)} El tiempo de llenado se alarga, y la presión capilar pulmonar (PCP) y la insuficiencia mitral disminuyen. ${K8(256)} A diferencia de los inotrópicos como la dobutamina, no eleva el consumo de energía del miocardio y con el tiempo revierte el remodelado del ventrículo izquierdo. ${K8(259)} Pueden mejorar los síntomas, las mediciones ecocardiográficas, la capacidad de ejercicio y la calidad de vida, y pueden disminuir los reingresos. ${K8(260)}</p>
  <div class="note plain"><b>Nota del Atlas.</b> El libro indica en las pp. 255 y 259 que la TRC aumenta la PCP y en la p. 256 que la reduce. ${K8(255)} ${K8(259)} ${K8(256)} En los pacientes que responden a la TRC, se espera que la PCP disminuya. ${K8(256)}</div>
  <p>Los marcapasos de K8 emplean electrodos de silicona y poliuretano y una batería de litio-yodo. ${K8(259)} Puede mantenerse la estimulación durante 8–10 años sin cambiar el generador. ${K8(259)}</p>
  <p>La actividad, el estado de ánimo y la presión arterial influyen en la frecuencia sinusal. ${K8(259)} Al programar el marcapasos se tiene en cuenta que, además de la frecuencia, también varían con las necesidades la secuencia de activación y el tiempo de conducción AV. ${K8(259)} La frecuencia depende de la tasa de descarga del dispositivo y el orden de activación, de la posición de los electrodos. ${K8(259)}</p>
  <p>El código del marcapasos, el reconocimiento del dispositivo en la radiografía de tórax y la interferencia electromagnética se tratan en <a href="#/dersler/klinik/38a">Lección 38a</a>; la física de los modos del marcapasos, en <a href="#/dersler/fizik/21b">Física 21b</a>.</p>
</section>

<section class="wrap blk ders-sec" id="kl38b-icd">
  <h2>DAI: cuando el estímulo pequeño no basta</h2>
  <p class="intro">El desfibrilador automático implantable (DAI) termina la taquiarritmia ventricular administrando una descarga de alto voltaje al ventrículo; su objetivo principal es prevenir la muerte súbita por taquiarritmias ventriculares que comprometen la hemodinámica. ${K8(260)}</p>
  ${sekil('sok', '¿A cuánto tejido afectan la estimulación y la desfibrilación?', `En la diástole basta estimular una zona pequeña, porque la onda se propaga por sí sola. ${K8(260)} En la FV, en cambio, hay que interrumpir a la vez la mayoría de los numerosos frentes de onda y, para ello, abarcar la mayor parte del tejido relativamente refractario. ${K8(260)}`, `Se muestran en secuencia los dos resultados posibles con la misma energía. No se indican valores clínicos de energía, umbrales ni tasas de éxito. ${K8(260)}`)}
  <p>El éxito de la desfibrilación es <b>probabilístico</b>: una energía que funciona una vez puede fallar en otro intento. ${K8(260)} Para los niveles de energía y las formas de onda, consulte la lección <a href="#/dersler/fizik/21a">Capacitancia y desfibriladores</a>.</p>
  <div class="cols">
    <div class="card"><h3>Candidatos a DAI en K8</h3><ul>
      <li>Taquiarritmia ventricular persistente a pesar de un tratamiento farmacológico adecuado. ${K8('260–261')}</li>
      <li>Antecedente de parada cardiaca súbita no relacionada con un infarto de miocardio. ${K8('260–261')} El beneficio es especialmente claro cuando no se encuentra una causa reversible. ${K8(260)}</li>
      <li>QT largo congénito: supervivientes de una parada o pacientes con taquiarritmia ventricular polimorfa documentada, sobre todo bajo tratamiento farmacológico. ${K8(261)}</li>
      <li>Miocardiopatía hipertrófica: la arritmia ventricular sostenida, el síncope sin esfuerzo o unos antecedentes familiares marcados de muerte súbita a edad temprana refuerzan la indicación. ${K8(261)}</li>
      <li>Prevención primaria en el paciente de alto riesgo; no es necesario haber sufrido una parada previa. ${K8(260)} ${K8(263)}</li>
    </ul></div>
    <div class="card"><h3>Más que una descarga</h3><ul>
      <li>Estimulación ventricular antitaquicardia, estimulación y detección bicamerales, tratamiento de la bradicardia. ${K8(260)}</li>
      <li>Ajuste de la frecuencia y cambio de modo. ${K8(260)}</li>
      <li>En algunos dispositivos, terminación de la taquiarritmia auricular. ${K8(260)}</li>
    </ul><p>Alrededor del 30% de los pacientes con taquiarritmia ventricular también presenta taquiarritmia auricular; esto puede provocar una <b>descarga inapropiada</b>, el inicio de una arritmia ventricular y el empeoramiento de la insuficiencia cardiaca. ${K8(260)}</p></div>
  </div>
  <p>Según los datos de EE. UU. recogidos en K8, se atribuyen a las arritmias cerca de un millón de ingresos hospitalarios y de 50.000 muertes. ${K8(255)} Según estos datos, se implantan unos 120.000 marcapasos al año; el número de muertes cardiacas súbitas es de unas 300.000. ${K8('259–260')}</p>
  <div class="note plain"><b>Breve historia.</b> 1899: idea de terminar la FV de un perro con una descarga. ${K8(255)} Unos 30 años después se demostró que la corriente eléctrica puede tanto iniciar como terminar la FV. ${K8(255)} 1947: primera desfibrilación humana con éxito, de Beck, en un paciente de 14 años. ${K8(255)} 1958: primer marcapasos con electrodo epicárdico; los cambios del umbral, las infecciones y las roturas del electrodo eran frecuentes. ${K8(259)} Ese mismo año, la estimulación transvenosa de Furman resolvió la mayoría de estos problemas. ${K8(259)} 1969: prototipo de DAI de Mirowski y Mower. ${K8(260)} 1980: DAI en humanos. ${K8(255)} 1982: ablación con catéter, al principio con descarga de corriente continua. ${K8(263)}</div>
</section>

<section class="wrap blk ders-sec" id="kl38b-hazirlik">
  <h2>Preparación y elección de la técnica anestésica</h2>
  <p class="intro">¿Cómo influyen en la elección anestésica el estado cardiopulmonar del paciente, la duración del procedimiento, el dolor y el riesgo de complicaciones? ${K8('260–263')}</p>
  ${sekil('secim', 'Elija la vía según el procedimiento y el paciente', `Elija primero el procedimiento y luego la característica del paciente. Compare las opciones anestésicas según el estado del paciente. ${K8('260–263')}`, `Las ramas de decisión se han construido a partir de las recomendaciones del libro. ${K8('260–263')}`)}
  <div class="cols">
    <div class="card"><h3>Valoración general en K8</h3><ul>
      <li>ECG, radiografía de tórax, hemoglobina y electrolitos. ${K8(261)}</li>
      <li>El libro indica un ayuno de al menos 8 horas antes del procedimiento. ${K8(261)}</li>
      <li>Optimizar la insuficiencia cardiaca antes del procedimiento. ${K8(261)}</li>
    </ul></div>
    <div class="card"><h3>En pacientes seleccionados</h3><ul>
      <li><b>Candidato a DAI:</b> puede haberse realizado un estudio electrofisiológico para evaluar la inducibilidad de la TV y orientar la elección del fármaco. ${K8('260–261')} La evaluación debe haberse completado cuando se decide el implante. ${K8('260–261')}</li>
      <li><b>Paciente en tratamiento con amiodarona:</b> puede ser necesaria una prueba de función respiratoria por la posible toxicidad pulmonar (enfermedad obstructiva crónica o intersticial). ${K8(261)}</li>
      <li><b>Si se va a retirar el dispositivo o un electrodo por avería o infección,</b> con frecuencia es necesario determinar el grupo sanguíneo y realizar pruebas cruzadas. ${K8(261)}</li>
    </ul></div>
  </div>
  <div class="note plain"><b>Nota del Atlas.</b> El libro da el mismo tiempo a todos los pacientes. ${K8(261)} En un procedimiento electivo en un adulto con bajo riesgo de aspiración, los tiempos generales de ayuno son de 2 horas para líquidos claros, 6 horas para una comida ligera y al menos 8 horas para una comida abundante o grasa.</div>
  <h3>Implante del marcapasos</h3>
  <p>En la práctica que describe K8, el cardiólogo implanta la mayoría de los marcapasos en el laboratorio de cateterismo, de forma ambulatoria, con anestesia local y sedación. ${K8(261)} Los sedantes y analgésicos pueden ser administrados por enfermería según su formación. ${K8(261)} Si el paciente está en estado crítico, es hemodinámicamente inestable o necesita sedación profunda, pueden ser necesarios <b>cuidados anestésicos monitorizados</b> con un anestesiólogo. ${K8(261)} Deben estar disponibles una monitorización adecuada y el equipo de reanimación. ${K8(261)}</p>
  <p>El objetivo de los cuidados anestésicos monitorizados es proporcionar analgesia, sedación y ansiólisis reduciendo al mínimo los efectos adversos y manteniendo una recuperación rápida. ${K8(261)} Al anestésico local puede añadirse un anestésico inhalatorio a dosis subanestésicas; los agonistas α₂ de acción central proporcionan ansiólisis y sedación y reducen la necesidad de analgésicos adicionales. ${K8(261)}</p>
  <p>La anestesia general rara vez es necesaria. ${K8(261)} Si se opta por ella, se adapta a la cardiopatía de base, la indicación, las posibles complicaciones y los objetivos hemodinámicos; el desfibrilador y el marcapasos transcutáneo deben estar <b>disponibles de inmediato</b>. ${K8(261)}</p>
</section>

<section class="wrap blk ders-sec" id="kl38b-test">
  <h2>Implante del DAI y prueba del umbral de desfibrilación</h2>
  <p class="intro">Si al implantar el DAI se va a realizar la prueba del umbral de desfibrilación (UDF), la descarga puede ser muy dolorosa. ${K8(262)}</p>
  ${sekil('salon', '¿Qué debe estar preparado alrededor del paciente al que se implanta un DAI?', `Toque un número y lea por qué esa pieza está ahí. ${K8(262)}`, `Se muestra la disposición del equipo en un maniquí de entrenamiento. Las conexiones de los cables son esquemáticas. ${K8(262)}`)}
  <div class="tbl-wrap"><table class="tbl">
    <thead><tr><th></th><th>Cuidados anestésicos monitorizados</th><th>Anestesia general</th></tr></thead>
    <tbody>
      <tr><td><b>¿Cuándo?</b></td><td>Un dispositivo pequeño y un electrodo transvenoso permiten anestesia local y sedación intravenosa. ${K8(262)}</td><td>Paciente que no puede permanecer en decúbito horizontal mucho tiempo, que necesita una monitorización hemodinámica estrecha durante la prueba o que está muy ansioso. ${K8(262)}</td></tr>
      <tr><td><b>Fármacos</b></td><td>Por lo general midazolam y fentanilo; para la prueba puede ser necesaria sedación profunda o anestesia general. ${K8(262)}</td><td>Durante el procedimiento puede hacer falta un vasopresor. ${K8(262)}</td></tr>
      <tr><td><b>Monitorización</b></td><td>Pulsioxímetro, ECG de cinco derivaciones, presión arterial no invasiva; la profundidad de la sedación se vigila clínicamente. ${K8(262)}</td><td>A la monitorización estándar puede añadirse una línea arterial. ${K8(262)}</td></tr>
      <tr><td><b>En ambos</b></td><td colspan="2">Se colocan parches externos de cardioversor-desfibrilador; si falla el dispositivo implantado, la descarga de rescate se administra por ellos. ${K8(262)}</td></tr>
    </tbody>
  </table></div>
  <p>El candidato a DAI puede presentar TV, insuficiencia cardiaca con FE inferior al 30%, enfermedad arterial coronaria, valvulopatía, insuficiencia renal crónica o hipertensión pulmonar. ${K8(262)} La anestesia general puede ser más segura y cómoda para estos pacientes. ${K8(262)}</p>
  ${sekil('dft', '¿Qué se hace si la descarga interna fracasa durante la prueba del umbral?', `La prueba muestra si el dispositivo puede terminar la arritmia. ${K8(262)} Si la descarga interna fracasa, se usan los parches externos ya preparados. ${K8(262)}`, `La FV y la vuelta al ritmo sinusal son ejemplos. Los trazados son esquemáticos y no indican duración, presión ni energía objetivo. ${K8(262)}`)}
  <div class="note plain"><b>Nota del Atlas.</b> El libro cuenta la prueba del dispositivo entre los elementos principales del implante de un DAI. ${K8(262)} En el primer implante transvenoso de DAI en la región pectoral izquierda, la prueba puede omitirse si la posición del electrodo del ventrículo derecho y los valores de detección, estimulación e impedancia son adecuados.</div>
  <h3>Complicaciones que vigilar durante el implante</h3>
  <ul>
    <li>Infarto de miocardio e ictus. ${K8(262)}</li>
    <li>Lesión cardiaca: perforación o taponamiento. ${K8(262)}</li>
    <li>Neumotórax al abordar la vía subclavia. ${K8(262)}</li>
  </ul>
  <p>En las décadas de 1970 y 1980 solía ser necesaria una toracotomía para los parches epicárdicos. ${K8(261)} En la década de 1980 se utilizaron anestesia general y ventilación unipulmonar, y los electrodos transvenosos facilitaron el implante. ${K8(261)}</p>
</section>

<section class="wrap blk ders-sec" id="kl38b-lead">
  <h2>Extracción de electrodos: quemar la cicatriz protegiendo el vaso</h2>
  <p class="intro">La extracción de electrodos es uno de los procedimientos más difíciles del electrofisiólogo, porque al separar la cicatriz que rodea el electrodo puede desgarrarse la vena o el miocardio. ${K8(262)}</p>
  ${sekil('lazer', 'Avance la vaina láser a lo largo del electrodo', `La vaina reforzada, con energía en la punta, quema la cicatriz que rodea el electrodo a lo largo de su borde y lo libera. ${K8(262)} En la misma zona pueden desgarrarse la vena o el miocardio. ${K8(262)}`, `En el esquema, siga el electrodo desde la vena cava superior (VCS) hasta la aurícula derecha. Los lugares de desgarro y las posiciones del control deslizante son ejemplos. K8 no limita el desgarro de la vena y del miocardio a una región concreta. ${K8(262)}`)}
  <div class="cols">
    <div class="card"><h3>Indicaciones relacionadas con el paciente</h3><ul>
      <li>Infección local o sistémica. ${K8(262)}</li>
      <li>Tratamiento ineficaz: umbral de desfibrilación elevado. ${K8(262)}</li>
      <li>Perforación, migración, embolización. ${K8(262)}</li>
      <li>Generación de arritmias, trombosis venosa, dolor intenso. ${K8(262)}</li>
      <li>Interacción entre dispositivos y actualización del dispositivo. ${K8(262)}</li>
    </ul></div>
    <div class="card"><h3>Indicaciones relacionadas con el electrodo</h3><ul>
      <li>Retracción del electrodo. ${K8(262)}</li>
      <li>Fallo del electrodo, por ejemplo avería mecánica. ${K8(262)}</li>
      <li>Interacción entre electrodos. ${K8(262)}</li>
    </ul><p>La fuente de energía es el <b>láser de excímeros</b> o el electrocauterio. ${K8(262)}</p></div>
  </div>
  <h3>Plan anestésico</h3>
  <ul>
    <li><b>Peligro:</b> rotura del electrodo, desgarro de la vena, desgarro del miocardio y taponamiento. ${K8(262)}</li>
    <li><b>Técnica:</b> la anestesia general con monitorización invasiva es la opción prudente. ${K8(262)}</li>
    <li><b>Sangre:</b> como puede ser necesaria una transfusión, con frecuencia se determina el grupo sanguíneo y se hacen pruebas cruzadas. ${K8(261)}</li>
    <li><b>Equipo:</b> la posibilidad de cirugía cardiaca urgente es pequeña pero existe; se buscan los primeros signos de colapso circulatorio. ${K8(262)}</li>
  </ul>
  <p>Cómo se altera la circulación en el taponamiento y el enfoque anestésico se tratan en <a href="#/dersler/klinik/04e">Lección 04e</a>.</p>
  <h3>Después de los procedimientos con dispositivos</h3>
  <p>Los pacientes cardiópatas graves a los que se implanta o se retira un dispositivo, sobre todo con anestesia general, deben vigilarse en la unidad de cuidados postoperatorios. ${K8(262)} El lugar de recuperación varía según el paciente, desde la unidad de seguimiento posprocedimiento hasta la unidad de cuidados intensivos coronarios. ${K8(262)} Como la mayoría de los implantes son ambulatorios, se busca una recuperación rápida. ${K8(262)}</p>
</section>

<section class="wrap blk ders-sec" id="kl38b-rf">
  <h2>Ablación por radiofrecuencia: una lesión pequeña y dependiente del calor</h2>
  <p class="intro">La corriente de radiofrecuencia (RF) calienta por resistencia el miocardio en contacto con la punta del catéter; como el efecto disminuye muy rápido con la distancia, la lesión es pequeña. ${K8(262)}</p>
  ${sekil('rf', '¿Cómo disminuye el calentamiento al alejarse de la punta del catéter?', `El calentamiento es inversamente proporcional a la cuarta potencia del radio: al duplicar la distancia, baja a una dieciseisava parte. ${K8(262)}`, `La curva relativa se calcula a partir de esta relación; el corte de la lesión es esquemático. ${K8(262)}`)}
  <ul>
    <li><b>Corriente:</b> alterna, de 300–750 kHz. ${K8(262)}</li>
    <li><b>Daño principal:</b> térmico; la propia energía eléctrica también puede contribuir. ${K8(262)}</li>
    <li><b>Lesión aguda:</b> necrosis de coagulación en el centro, con hemorragia e inflamación alrededor. ${K8(262)}</li>
    <li><b>Ventaja sobre la descarga de corriente continua:</b> no estimula el músculo estriado ni el cardiaco, causa muy poca molestia, puede aplicarse en el paciente despierto y produce una lesión de estructura distinta. ${K8(263)}</li>
    <li><b>Otras fuentes de energía:</b> láser, ultrasonidos, microondas y congelación. ${K8(256)}</li>
  </ul>
  <div class="cols">
    <div class="card"><h3>¿Qué arritmias?</h3><ul>
      <li>Taquicardia supraventricular paroxística y síndrome de Wolff–Parkinson–White. ${K8(263)}</li>
      <li>Aleteo auricular y fibrilación auricular. ${K8(263)}</li>
      <li>Taquicardia ventricular idiopática. ${K8(263)}</li>
    </ul><p>Su eficacia es alta en las taquicardias por reentrada nodal AV y por vía accesoria. ${K8(260)}</p></div>
    <div class="card"><h3>¿Qué cabe esperar?</h3><ul>
      <li>Tasa de curación del 85–90% en la mayoría de las arritmias tratadas con más frecuencia. ${K8(262)}</li>
      <li>Tasa de complicaciones mayores &lt;3%; el riesgo varía según el tipo de procedimiento y el operador. ${K8('262–263')}</li>
      <li>Mejoran los síntomas, la capacidad funcional y la calidad de vida; puede desaparecer la necesidad de fármacos de por vida. ${K8(263)}</li>
      <li>La mayoría de estas arritmias no pone en peligro la vida, pero deteriora notablemente la calidad de vida. ${K8(263)}</li>
    </ul></div>
  </div>
</section>

<section class="wrap blk ders-sec" id="kl38b-ablasyon">
  <h2>Anestesia en la ablación: ver con ECI, estabilizar con VJAF</h2>
  <p class="intro">El éxito de la ablación depende de dos condiciones: localizar con precisión la arritmia y poner el catéter en contacto directo con ese punto. ${K8(262)}</p>
  ${sekil('kateter', 'Catéteres de mapeo y ablación en la aurícula izquierda', `El catéter de ecocardiografía intracardiaca (ECI) en la aurícula derecha guía los catéteres de mapeo y ablación que pasan a la aurícula izquierda. ${K8(263)}`)}
  <p>Varios electrodos localizan la arritmia; la parte diagnóstica suele hacerse en la misma sesión. ${K8(262)} La energía se administra por lo general desde el endocardio. ${K8(262)} K8 describe la ablación como primera opción en la mayoría de las arritmias y la recomienda a los pacientes que necesitarían tratamiento antiarrítmico prolongado. ${K8(263)} Por lo general, una sola sesión es eficaz. ${K8(263)}</p>
  <h3>De la sedación a la anestesia general</h3>
  <p>Antes eran habituales la sedación moderada o los cuidados anestésicos monitorizados, y a medida que avanzaba el procedimiento podía ser necesaria la sedación profunda. ${K8(263)} En la práctica que describe el libro, por la ansiedad y la duración prolongada del procedimiento, en la mayoría de los casos se elige la anestesia general. ${K8(263)} Se aseguran la monitorización estándar recomendada por la Sociedad Americana de Anestesiólogos (ASA) y un acceso vascular adecuado. ${K8(263)}</p>
  ${sekil('hfjv', 'Dos métodos de ventilación en el ejemplo de la ablación de la FA', `La ventilación jet de alta frecuencia (VJAF) proporciona un entorno más estable, sobre todo en la pared posterior de la aurícula. ${K8(264)}`, `Las curvas de movimiento y de contacto son esquemáticas. El libro no da ajustes del ventilador. ${K8(264)}`)}
  <ul>
    <li>Los estudios muestran que con la ventilación jet de alta frecuencia (VJAF) se acorta la duración del procedimiento y mejoran los resultados. ${K8(264)}</li>
    <li>El libro considera la VJAF una alternativa sólida a la ventilación convencional; su uso en electrofisiología es relativamente reciente. ${K8(264)}</li>
    <li>El principio de funcionamiento de la VJAF y la medición de la presión se tratan en <a href="#/dersler/yogun/05c">Cuidados intensivos 05c</a>; la ventilación jet manual en la cirugía de laringe y la necesidad de anestesia intravenosa total con este método, en <a href="#/dersler/klinik/16a">Lección 16a</a>.</li>
  </ul>
  <div class="note"><b>Hipotensión súbita.</b> En la ablación, el taponamiento por perforación se trata en <a href="#/dersler/klinik/21b">Lección 21b</a>; la ablación de la FA, la cardioversión y la lesión del esófago y del nervio frénico, en <a href="#/dersler/klinik/04g">Lección 04g</a>; la anestesia que no suprime la arritmia y la ablación pediátrica, en <a href="#/dersler/klinik/37e">Lección 37e</a>.</div>
  <p>K8 prevé que la ablación seguirá siendo importante en las taquicardias supraventriculares y por vía accesoria, y el DAI en las taquiarritmias ventriculares potencialmente mortales. ${K8(263)} A medida que los pacientes son más graves, disminuye el papel de la sedación consciente y aumenta la necesidad de una monitorización completa dirigida por el anestesiólogo. ${K8(264)}</p>
</section>

<section class="wrap blk ders-sec" id="kl38b-p1">
  <h2>Part I · Práctica de MTF (respuesta múltiple de verdadero o falso)</h2>
  <p class="intro">Tres preguntas sobre dispositivos, extracción de electrodos y ablación con catéter. Marque cada afirmación por separado como verdadera o falsa.</p>
  <div data-viz="mtf" data-q="kl38b-1"></div>
  <div data-viz="mtf" data-q="kl38b-2"></div>
  <div data-viz="mtf" data-q="kl38b-3"></div>
</section>

<section class="wrap blk ders-sec" id="kl38b-p2">
  <h2>Part II · SOE 3 · Anestesia clínica</h2>
  <div class="card soe-soru">
    <h3>Pregunta inicial</h3>
    <p>Se planea extraer por infección un electrodo de DAI con láser de excímeros en el laboratorio de electrofisiología. ${K8(262)} ¿Cómo prepara al paciente y cómo conduce la anestesia?</p>
  </div>
  <h3>Esquema de respuesta</h3>
  <ol class="iskelet">
    <li><strong>Indicación:</strong> La infección local o sistémica es un motivo de extracción relacionado con el paciente. ${K8(262)}</li>
    <li><strong>Valoración:</strong> Reviso el ECG, la radiografía de tórax, la hemoglobina y los electrolitos, y optimizo la insuficiencia cardiaca si existe. ${K8(261)} Si toma amiodarona, valoro la necesidad de una prueba de función respiratoria. ${K8(261)}</li>
    <li><strong>Sangre:</strong> Planifico la determinación del grupo sanguíneo y las pruebas cruzadas, porque pueden ser necesarios hemoderivados. ${K8(261)}</li>
    <li><strong>Técnica:</strong> Por el riesgo de desgarro de la vena y del miocardio, considero la anestesia general con monitorización invasiva. ${K8(262)}</li>
    <li><strong>Equipo:</strong> Comento con el equipo antes del procedimiento que puede ser necesaria una cirugía cardiaca urgente. ${K8(262)}</li>
    <li><strong>Crisis:</strong> Ante un deterioro circulatorio súbito pienso en primer lugar en un desgarro de la vena o del miocardio y en el taponamiento. ${K8(262)}</li>
    <li><strong>Después:</strong> Vigilo al paciente en la unidad de cuidados postoperatorios, sobre todo tras anestesia general, y si es necesario lo ingreso en la unidad de cuidados intensivos coronarios. ${K8(262)}</li>
  </ol>
  <div class="note"><b>Dibuje/Explique.</b> Dibuje el electrodo, la cicatriz que lo rodea y la vaina láser. Muestre por separado el desgarro de la vena y el del miocardio, y explique el riesgo de taponamiento. ${K8(262)}</div>
  <div class="note plain"><b>Posibles preguntas adicionales.</b> (1) ¿Cuál es la diferencia fundamental entre la estimulación y la desfibrilación? ${K8(260)} (2) ¿En qué paciente se implanta un DAI con anestesia general? ${K8(262)} (3) ¿Por qué es pequeña la lesión por RF? ${K8(262)} (4) ¿Qué aporta la VJAF en la ablación de la FA? ${K8(264)} (5) ¿Cómo mejora la TRC la hemodinámica? ${K8('256–259')}</div>
</section>

<section class="wrap blk ders-sec" id="kl38b-ozet">
  <h2>Resumen</h2>
  <ul class="ozet">
    <li>La reentrada requiere un anillo de tejido y un bloqueo unidireccional; la ablación con catéter destruye el tejido responsable de la arritmia. ${K8(257)} ${K8(262)}</li>
    <li>La TRC corrige la coordinación en pacientes seleccionados con insuficiencia cardiaca, retraso de la conducción y disfunción sistólica del ventrículo izquierdo, y no aumenta el consumo de energía del miocardio. ${K8('259–260')}</li>
    <li>La estimulación debe activar una masa pequeña de miocardio y la desfibrilación la mayor parte del corazón; su éxito es probabilístico. ${K8(260)}</li>
    <li>En el marcapasos suelen bastar la anestesia local y la sedación. ${K8(261)} En el DAI, la prueba dolorosa, la FE baja y la imposibilidad de permanecer en decúbito horizontal hacen preferible la anestesia general; los parches externos se colocan siempre. ${K8('261–262')}</li>
    <li>Al extraer un electrodo puede desgarrarse la vena o el miocardio y aparecer taponamiento. ${K8(262)} Se valoran la preparación de sangre, la monitorización invasiva y la posibilidad de cirugía cardiaca urgente. ${K8('261–262')}</li>
    <li>La corriente de RF es de 300–750 kHz; el calentamiento es inversamente proporcional a r⁴. ${K8(262)} Según K8, la tasa de curación en la mayoría de las arritmias tratadas con frecuencia es del 85–90% y la tasa de complicaciones mayores es inferior al 3%. ${K8(262)}</li>
    <li>Los catéteres de ECI guían el procedimiento; la VJAF aumenta la estabilidad en la pared posterior de la aurícula y puede acortar el procedimiento. ${K8('263–264')}</li>
  </ul>
  <div data-viz="tamam" data-modul="klinik" data-bolum="38b"></div>
  <nav class="ders-gec" aria-label="Entre lecciones">
    <a href="#/dersler/klinik/38a">← Generadores de pulsos cardiacos implantables (DCIE): código NASPE, reconocimiento en la radiografía de tórax, IEM y manejo de Micra/DAI-S</a>
    <a href="#/dersler/klinik/39a">Siguiente: Trasplante renal en profundidad (retraso de la función del injerto, cirugía no relacionada con el trasplante) y trasplante de páncreas / simultáneo de riñón-páncreas (SPK) →</a>
  </nav>
</section>`
  };

  function soru(no, kok, kaynak, onermeler) {
    return { no, kok, kaynak, kagit: 'Paper B · Anestesia clínica', onermeler };
  }

  VERI.sorular['kl38b-1'] = soru(
    1,
    '¿Cuáles de las siguientes afirmaciones sobre el marcapasos, la resincronización y el DAI son verdaderas?',
    'K8 C2 B55 · Dispositivos',
    [
      { t: 'La terapia de resincronización mejora la función ventricular aumentando el consumo de energía del miocardio.', d: false, n: 'Falso. La TRC mejora la función ventricular sin aumentar el consumo de energía, a diferencia de los inotrópicos como la dobutamina. [[K8 C2 s. 259]]' },
      { t: 'La TRC puede ser útil en pacientes con insuficiencia cardiaca NYHA III–IV resistente al tratamiento farmacológico, con retraso de la conducción y disfunción sistólica del ventrículo izquierdo.', d: true, n: 'Verdadero. K8 informa de que, en este grupo, la TRC puede mejorar los síntomas y la capacidad de ejercicio tanto en la insuficiencia cardiaca isquémica como en la no isquémica. [[K8 C2 s. 260]]' },
      { t: 'La energía de desfibrilación que ha tenido éxito una vez en un paciente lo tendrá también en cada intento posterior.', d: false, n: 'Falso. La desfibrilación es probabilística; la misma energía puede fallar en otro momento. [[K8 C2 s. 260]]' },
      { t: 'En la desfibrilación, a diferencia de la estimulación, hay que activar la mayor parte del miocardio.', d: true, n: 'Verdadero. En la estimulación basta activar una masa pequeña; en la FV hay que interrumpir a la vez la mayoría de los numerosos frentes de onda. [[K8 C2 s. 260]]' },
      { t: 'La taquiarritmia auricular puede hacer que el DAI administre una descarga ventricular inapropiada.', d: true, n: 'Verdadero. Alrededor del 30% de los pacientes con taquiarritmia ventricular también presenta taquiarritmia auricular, que puede causar una descarga inapropiada. [[K8 C2 s. 260]]' }
    ]
  );

  VERI.sorular['kl38b-2'] = soru(
    2,
    '¿Cuáles de las siguientes afirmaciones sobre la anestesia en el implante de dispositivos y la extracción de electrodos son verdaderas?',
    'K8 C2 B55 · Implante y extracción de dispositivos',
    [
      { t: 'En todo paciente al que se implanta un DAI se necesitan parches externos de cardioversor-desfibrilador.', d: true, n: 'Verdadero. Los parches se usan si falla el desfibrilador implantado. [[K8 C2 s. 262]]' },
      { t: 'La mayoría de los pacientes a los que se implanta un marcapasos permanente necesita anestesia general.', d: false, n: 'Falso. La mayoría de los procedimientos se hace con anestesia local y sedación; la anestesia general rara vez es necesaria. [[K8 C2 s. 261]]' },
      { t: 'Un umbral de desfibrilación elevado se clasifica como indicación de extracción relacionada con el electrodo.', d: false, n: 'Falso. El tratamiento ineficaz por un umbral elevado es una indicación relacionada con el paciente; las relacionadas con el electrodo son la retracción del electrodo, su fallo y la interacción entre electrodos. [[K8 C2 s. 262]]' },
      { t: 'La extracción de electrodos puede causar desgarro de la vena, desgarro del miocardio y taponamiento.', d: true, n: 'Verdadero. Estas complicaciones potencialmente mortales hacen de la anestesia general con monitorización invasiva la opción prudente. [[K8 C2 s. 262]]' },
      { t: 'La vaina con láser de excímeros permite la extracción fundiendo el hilo conductor del electrodo.', d: false, n: 'Falso. La energía en la punta de la vaina quema la cicatriz adherida a la pared del electrodo a lo largo de su borde. [[K8 C2 s. 262]]' }
    ]
  );

  VERI.sorular['kl38b-3'] = soru(
    3,
    '¿Cuáles de las siguientes afirmaciones sobre la ablación con catéter y la anestesia en la ablación son verdaderas?',
    'K8 C2 B55 · Ablación',
    [
      { t: 'En la ablación por radiofrecuencia se utiliza corriente alterna de 300–750 kHz.', d: true, n: 'Verdadero. La corriente calienta por resistencia el tejido en contacto con el electrodo. [[K8 C2 s. 262]]' },
      { t: 'El calentamiento del tejido producido por la corriente de radiofrecuencia aumenta en proporción directa al radio.', d: false, n: 'Falso. El calentamiento es inversamente proporcional a la cuarta potencia del radio; por eso la lesión es pequeña. [[K8 C2 s. 262]]' },
      { t: 'En el centro de la lesión por radiofrecuencia hay necrosis de coagulación.', d: true, n: 'Verdadero. Alrededor de la necrosis hay una zona de hemorragia e inflamación. [[K8 C2 s. 262]]' },
      { t: 'Los catéteres de mapeo y ablación pueden colocarse con guía de ecocardiografía intracardiaca.', d: true, n: 'Verdadero. En la figura del libro, los catéteres se colocan en la aurícula izquierda con guía de ECI. [[K8 C2 s. 263]]' },
      { t: 'La ventilación jet de alta frecuencia proporciona un entorno de ablación más estable, sobre todo en la pared posterior de la aurícula.', d: true, n: 'Verdadero. Los estudios también han mostrado que se acorta la duración del procedimiento y mejoran los resultados. [[K8 C2 s. 264]]' }
    ]
  );
})();
