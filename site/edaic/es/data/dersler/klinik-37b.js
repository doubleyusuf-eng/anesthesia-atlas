VERI.sorular = VERI.sorular || {};
(function () {
  'use strict';

  const K8 = (s) => `[[K8 C2 s. ${s}]]`;
  const sekil = (id, baslik, alt = '') =>
    `<div class="viz"><div class="viz-head"><h3>${baslik}</h3></div><div data-viz="kl37b_${id}"></div><p class="viz-cap" aria-live="polite"></p>${alt ? `<p class="viz-foot">${alt}</p>` : ''}</div>`;
  const tablo = (basliklar, satirlar) =>
    `<div class="tbl-wrap"><table class="tbl"><thead><tr>${basliklar.map((b) => `<th>${b}</th>`).join('')}</tr></thead><tbody>${satirlar.map((s) =>
      `<tr>${s.map((h, i) => (i ? `<td>${h}</td>` : `<th scope="row">${h}</th>`)).join('')}</tr>`).join('')}</tbody></table></div>`;

  const NAV = [
    ['oyku', 'Anamnesis y exploración'],
    ['ilac', 'Fármacos y QT'],
    ['tetkik', 'Pruebas e imagen'],
    ['hazirlik', 'Preparación del quirófano'],
    ['monitor', 'Monitorización'],
    ['fontan', 'PVC, PAI y gradiente'],
    ['eko', 'ETE y ecografía epicárdica'],
    ['beyin', 'EEG y Doppler'],
    ['nirs', 'NIRS y flujo sanguíneo cerebral'],
    ['induksiyon', 'Inducción y tubo'],
    ['volatil', 'Agentes volátiles'],
    ['opioid', 'Opioides'],
    ['klirens', 'Cinética del sufentanilo'],
    ['deks', 'Metadona y dexmedetomidina'],
    ['p1', 'Part I'],
    ['p2', 'Part II'],
    ['ozet', 'Resumen']
  ];

  SAYFALAR['dersler/klinik/37b'] = {
    grup: 'dersler',
    eyebrow: 'Anestesia clínica · Capítulo 37 · Lección 37b · suplemento de Miller',
    baslik: 'Evaluación preoperatoria en anestesia cardiaca pediátrica, monitorización con ETE/NIRS y farmacocinética de los fármacos',
    lede: `Las necesidades de apoyo de un niño con comunicación interauricular (CIA) asintomática y las de un recién nacido con síndrome del corazón izquierdo hipoplásico son distintas. ${K8(909)} El plan lo determinan la reserva del niño, sus intervenciones previas y su respuesta a los fármacos; el nombre del fármaco viene después. ${K8('909, 911, 916')}`,
    html: `
<nav class="wrap ders-nav" aria-label="En esta lección">${NAV.map(([id, ad], i) => `<button type="button" data-scroll="kl37b-${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="kl37b-oyku">
  <h2>Anamnesis: conozca la reserva y las operaciones previas</h2>
  <p class="intro">El estado general de salud del niño y su actividad diaria reflejan su reserva cardiopulmonar. ${K8(909)} Las intervenciones previas, en cambio, determinan dónde se puede medir la presión y por dónde se puede acceder a un vaso. ${K8(909)}</p>
  ${sekil('eskiameliyat', 'Elija el procedimiento previo: ¿qué medición puede ser engañosa?', `El brazo del lado del cortocircuito de Blalock–Taussig (BT) y del colgajo subclavio puede dar lecturas engañosas. ${K8('909, 912')} Las alturas de las ondas son esquemáticas. ${K8('909, 912')}`)}
  <div class="cols">
    <div class="card">
      <h3>Pregunte a los padres</h3>
      <ul>
        <li>¿Ha disminuido la tolerancia al ejercicio? ¿Gana peso o presenta retraso del crecimiento por caquexia cardiaca? ${K8(909)}</li>
        <li>Signos de insuficiencia cardiaca: sudoración, taquipnea, dificultad para alimentarse, infecciones respiratorias de repetición. ${K8(909)}</li>
        <li>Cianosis creciente o crisis cianóticas de reciente comienzo. ${K8(909)}</li>
        <li>Infección reciente de las vías respiratorias altas o neumonía. ${K8(909)}</li>
        <li>Cirugías e intervenciones con catéter previas, fármacos actuales, problemas anestésicos previos, dificultades anestésicas en la familia. ${K8(909)}</li>
      </ul>
    </div>
    <div class="card">
      <h3>La respuesta cambia el plan</h3>
      <ul>
        <li>La <b>infección de las vías respiratorias bajas</b> aumenta la reactividad de la vía aérea y la resistencia vascular pulmonar (RVP); la operación puede aplazarse. ${K8(909)}</li>
        <li>En el niño con flujo pulmonar aumentado, la <b>neumonía de repetición</b> puede acompañarse de hiperaflujo pulmonar y pérdida de distensibilidad (compliancia). ${K8(909)}</li>
        <li>El <b>niño con dificultad respiratoria, mal aspecto y caquexia</b> tiene una reserva limitada. ${K8(909)} Una premedicación excesiva o una inducción inhalatoria prolongada pueden causar una inestabilidad hemodinámica importante. ${K8(909)}</li>
      </ul>
    </div>
  </div>
  <p>En la era de la ecocardiografía y el cateterismo, la exploración rara vez aporta información anatómica; su valor está en mostrar el estado clínico general. ${K8(909)} Dedique tiempo a la preparación psicológica del niño y de la familia: si se descuida, pueden empeorar tanto el resultado como la satisfacción. ${K8(909)} En la visita preoperatoria, la familia conoce al cirujano y al anestesista; el enfoque de equipo protege frente a errores y omisiones. ${K8(909)}</p>
</section>

<section class="wrap blk ders-sec" id="kl37b-ilac">
  <h2>Fármacos que toma y QT prolongado</h2>
  <p class="intro">Los fármacos cardiacos interactúan tanto entre sí como con los anestésicos. ${K8('909–910')} Para cada clase hay dos preguntas: ¿qué ocurre en la inducción? ¿Se administra la dosis de la mañana? ${K8('909–910')}</p>
  ${tablo(['Clase', 'Interacción esperada', 'Decisión perioperatoria'], [
    ['Inhibidor de la enzima convertidora de angiotensina (IECA)', `Hipotensión en la inducción ${K8(910)}`, `En el paciente hipotenso, suspenda o reduzca la dosis de la mañana. ${K8(910)} Evite la inducción a dosis fija con fármacos de marcado efecto vagomimético ${K8(910)}`],
    ['β-bloqueante', `Si se suspende de golpe, taquicardia y arritmia; con un anestésico volátil puede aumentar la hipotensión y disminuir la respuesta al inotrópico ${K8(910)}`, `Mantener ${K8(910)}`],
    ['Calcioantagonista', `Pueden aumentar los efectos inotrópico y cronotrópico negativos del volátil ${K8(910)}`, `Mantener ${K8(910)}`],
    ['Diurético', `Hipovolemia, hipopotasemia; el bloqueo neuromuscular puede profundizarse ${K8(910)}`, `Por la contradicción de la Tabla 78.5, la decisión de mantener o suspender es incierta ${K8(910)}`],
    ['Antiarrítmico', `Proarritmia con inotrópicos, trastornos electrolíticos y estado catecolaminérgico elevado; interacción con otros antiarrítmicos y bradicardia ${K8(910)}`, `Evite los desequilibrios electrolíticos y los fármacos proarrítmicos, y vigile de cerca ${K8(910)}`],
    ['Agonistas α<sub>2</sub>', `Disminuyen el temblor, la isquemia y la necesidad de anestésicos y analgésicos ${K8(910)}`, `Mantener con monitorización adecuada ${K8(910)}`]
  ])}
  ${sekil('qt', 'Prolongación del QT y riesgo de torsade de pointes', `El ECG es esquemático. ${K8(910)} El número de riesgos del esquema no es un umbral clínico. ${K8(910)}`)}
  <div class="cols">
    <div class="card">
      <h3>Riesgo de torsade de pointes</h3>
      <ul>
        <li>Sexo femenino, hipopotasemia, hipomagnesemia. ${K8(910)}</li>
        <li>Variantes genéticas de los canales iónicos del síndrome de QT largo congénito, síndrome de QT largo subclínico, QT largo basal. ${K8(910)}</li>
        <li>Concentración alta de un fármaco que alarga el QT o su administración intravenosa rápida. ${K8(910)}</li>
        <li>Situaciones que reducen la reserva de repolarización: insuficiencia cardiaca congestiva, toxicidad por digoxina. ${K8(910)}</li>
      </ul>
    </div>
    <div class="card">
      <h3>Fármacos de riesgo en el QT largo congénito</h3>
      <ul>
        <li><b>Antiarrítmicos:</b> amiodarona, procainamida, disopiramida, ibutilida, quinidina, sotalol. ${K8(910)}</li>
        <li><b>Antipsicóticos:</b> clorpromazina, haloperidol, tioridazina, mesoridazina. ${K8(910)}</li>
        <li><b>Antimicrobianos:</b> eritromicina, claritromicina. ${K8(910)}</li>
        <li><b>Otros:</b> cisaprida, arsénico, metadona, droperidol, domperidona, dolasetrón, ondansetrón, glicopirrolato. ${K8(910)}</li>
      </ul>
    </div>
  </div>
  <p>Los anestésicos también pueden desencadenar torsade de pointes. ${K8(910)} Diagnóstico y tratamiento de esta arritmia: <a href="#/dersler/klinik/03d">lección de arritmias →</a></p>
  <h3>Niño que ha recibido quimioterapia cardiotóxica</h3>
  <p>El riesgo cardiovascular puede aumentar también en las intervenciones no cardiacas. ${K8(909)}</p>
  <ul>
    <li><b>Agentes:</b> 5-fluorouracilo (antimetabolito), doxorrubicina y daunorrubicina (antraciclinas), ciclofosfamida (alquilante). ${K8(909)}</li>
    <li><b>Agudo:</b> cambios ST–T, arritmia grave, insuficiencia cardiaca congestiva con derrame pericárdico. ${K8(909)}</li>
    <li><b>Crónico:</b> la insuficiencia cardiaca es acumulativa, dependiente de la dosis y no responde a la digoxina. ${K8(909)} La miocardiopatía grave se relaciona con la dosis, la radiación y las antraciclinas; la mortalidad puede superar el 50%. ${K8('909–910')}</li>
    <li><b>Preparación:</b> hemograma completo, función renal y hepática, coagulación, ecocardiograma. ${K8(910)}</li>
    <li><b>Anestesia:</b> una técnica basada en isoflurano/N<sub>2</sub>O puede dar una hemodinámica más estable que una basada en opioides. ${K8(910)}</li>
  </ul>
  <p>Otras toxicidades de órganos: <a href="#/dersler/klinik/33b">toxicidades del tratamiento oncológico →</a></p>
</section>

<section class="wrap blk ders-sec" id="kl37b-tetkik">
  <h2>Laboratorio e imagen: ¿qué prueba para qué pregunta?</h2>
  <p class="intro">La ecocardiografía muestra bien el interior del corazón y la resonancia magnética (RM), los vasos que lo rodean. ${K8('910–911')} Para medir directamente la presión intracavitaria y la saturación de oxígeno se necesita el cateterismo. ${K8('910–911')}</p>
  ${sekil('goruntu', 'Elija el método: ¿qué parte del corazón se ilumina?', `En el esquema, AD y AI indican las aurículas derecha e izquierda, y VD y VI los ventrículos derecho e izquierdo. ${K8('910–911')}`)}
  ${tablo(['Método', 'Punto fuerte', 'Límite'], [
    ['Eco-Doppler', `Anatomía intracardiaca, trayecto del flujo, estimación fisiológica. ${K8(910)} Una buena exploración hace innecesaria la prueba invasiva en la mayoría de los defectos ${K8(910)}`, `Los problemas extracardiacos, como la estenosis de la arteria o de la vena pulmonar, son difíciles de ver; puede ser necesaria una TC o un cateterismo ${K8(910)}`],
    ['RM', `Aorta torácica y coartación, arterias pulmonares, venas pulmonares y sistémicas, vena cava superior izquierda persistente, túneles de redirección intracardiacos, conductos y cortocircuitos; anomalías conotruncales; función ventricular, movimiento de la pared, grado de estenosis e insuficiencia valvular, mapeo de la velocidad del flujo ${K8(911)}`, `No da la saturación de oxígeno. ${K8(911)} Es larga, exige inmovilidad total y el acceso al paciente y los monitores son limitados ${K8(911)}`],
    ['Cateterismo', `Patrón de referencia en anatomía y fisiología; pregunta anatómica o fisiológica compleja ${K8(911)}`, `Es invasivo; muchas preguntas anatómicas ya se responden de forma no invasiva ${K8(911)}`]
  ])}
  <p>La RM también es útil en el paciente con mala ventana acústica o deformidad de la pared torácica y en el seguimiento postoperatorio del adulto con cardiopatía congénita. ${K8(911)} Puede mostrar anomalías coronarias, defectos de perfusión y cicatrices (p. ej., displasia arritmógena del ventrículo derecho); en pacientes seleccionados puede sustituir al cateterismo. ${K8(911)} La RM de estrés con adenosina revela la isquemia; a partir de la imagen se puede imprimir un modelo 3D del corazón. ${K8(911)} Valore con antelación la seguridad en la RM y cómo se controlará la ventilación. ${K8(911)} Con protocolos de disparo respiratorio y de respiración libre, la adquisición puede hacerse con sedación intravenosa, sin intubación. ${K8(911)}</p>
  <div class="cols">
    <div class="card">
      <h3>Qué buscar en el informe del cateterismo</h3>
      <ol>
        <li>Respuesta a los sedantes ${K8(911)}</li>
        <li>Presión y saturación de O<sub>2</sub> en todas las cavidades y grandes vasos ${K8(911)}</li>
        <li>Localización y magnitud del cortocircuito (shunt) intracardiaco y extracardiaco (Q̇p/Q̇s) ${K8(911)}</li>
        <li>RVP y resistencia vascular sistémica (RVS) ${K8(911)}</li>
        <li>Tamaño y función de las cavidades ${K8(911)}</li>
        <li>Anatomía y función de las válvulas ${K8(911)}</li>
        <li>Arterias sistémicas y pulmonares tras la cirugía previa ${K8(911)}</li>
        <li>Anatomía coronaria ${K8(911)}</li>
        <li>Anatomía, posición y función de los cortocircuitos antiguos ${K8(911)}</li>
        <li>Variaciones que afectarán al acceso vascular o a la cirugía ${K8(911)}</li>
      </ol>
    </div>
    <div class="card">
      <h3>Análisis de sangre y ayuno</h3>
      <ul>
        <li>En el niño que viene de casa, las determinaciones rutinarias de hemoglobina, electrolitos y grupo sanguíneo y el cribado de anticuerpos rara vez cambian el plan; son pruebas caras y causan dolor y ansiedad. ${K8(910)} Elija la prueba según el paciente. ${K8(910)}</li>
        <li>En la trisomía 21, la cardiopatía cianótica y el tratamiento antiagregante puede necesitarse alguna prueba adicional. ${K8(910)}</li>
        <li>En el niño normovolémico, un hematocrito alto indica la gravedad y la duración de la hipoxemia. Por <b>encima del 60%</b> puede haber oclusión capilar y daño de órganos diana, incluido el ictus. ${K8(910)}</li>
        <li>Miller permite tomar líquidos claros hasta 2 horas antes de la inducción, lo que reduce mucho la necesidad de ingreso temprano para hidratación intravenosa. ${K8(910)}</li>
      </ul>
      <div class="note plain"><b>Nota del Atlas.</b> En Miller el plazo es de 2 horas ${K8(910)}. La recomendación de la ESAIC de 2022 de mantener 1 hora de ayuno para líquidos claros es para niños sanos que se someten a un procedimiento electivo y no se extiende directamente a la cardiopatía compleja.</div>
      <p><a href="#/dersler/klinik/03g">Eritrocitosis y viscosidad →</a></p>
    </div>
  </div>
  <p>No todos los problemas pueden corregirse antes de la operación. ${K8(911)} Los que quedan los comentan el cirujano, el cardiólogo y el anestesista antes de entrar al quirófano. ${K8(911)}</p>
</section>

<section class="wrap blk ders-sec" id="kl37b-hazirlik">
  <h2>Preparación del quirófano: gas, vía y fármacos</h2>
  <p class="intro">En el niño con posibilidad de cortocircuito derecha–izquierda, una pequeña burbuja en la vía venosa puede pasar a la circulación sistémica. ${K8(911)} No deje aire en las vías y coloque un filtro de aire en todas las vías de infusión. ${K8(911)}</p>
  ${sekil('hava', 'Siga la burbuja: de la vía venosa al cerebro', `Esquemático; la burbuja está ampliada. ${K8(911)} La ruta a través del tabique es un ejemplo. ${K8(911)}`)}
  ${tablo(['Debe estar preparado', '¿Por qué y cómo?'], [
    ['Aire, O<sub>2</sub>, N<sub>2</sub>O', `Para equilibrar el flujo pulmonar y el sistémico. ${K8(911)} En algunas máquinas también se puede añadir CO<sub>2</sub> ${K8(911)}`],
    ['Óxido nítrico (NO)', `Reduce la RVP. ${K8(911)} Suele administrarse con un dispositivo aparte en la rama inspiratoria; también continúa sin interrupción durante el traslado ${K8(911)}`],
    ['Fármacos de reanimación', `Succinilcolina, gluconato o cloruro de calcio, bicarbonato de sodio, atropina, lidocaína, fenilefrina, adrenalina: etiquetados y listos justo antes de la inducción ${K8(911)}`],
    ['Infusión de inotrópico', `En el paciente de alto riesgo, adrenalina o dopamina preparadas con antelación; si hace falta, milrinona, vasopresina ${K8(911)}`],
    ['Anestésicos', `Etomidato, propofol, ketamina. ${K8(911)} No hay un único agente válido para todos los casos; cómo se usa el fármaco importa más que cuál sea ${K8(911)}`],
    ['Control de la temperatura', `Se necesitan enfriamiento y calentamiento rápidos. ${K8(912)} En la circulación extracorpórea (CEC) con hipotermia profunda el objetivo es 18 °C: colchón de calentamiento–enfriamiento impermeable y bolsa de hielo, temperatura ambiente ajustable con rapidez ${K8(912)}`]
  ])}
  <p>Los fármacos deben estar listos antes de la inducción, porque muchos niños mantienen su reserva limitada con catecolaminas endógenas elevadas. ${K8(911)}</p>
</section>

<section class="wrap blk ders-sec" id="kl37b-monitor">
  <h2>Monitorización: elegir el sitio es la mitad de la medición</h2>
  <p class="intro">El alcance de la monitorización lo determinan el estado del niño y la magnitud de la operación. ${K8(912)} Lo ideal es colocar los monitores no invasivos antes de la inducción; en el niño que llora puede dejarse para justo después. ${K8(912)}</p>
  ${sekil('monitor', 'Puntos de monitorización en el maniquí de lactante', `Colocación representativa; no todas las vías se usan juntas en cada paciente. ${K8(912)}`)}
  ${tablo(['Monitor', 'Elección', 'Trampa'], [
    ['Estándar', `ECG (cinco derivaciones, análisis del ST), pulsioximetría, capnografía, medición oscilométrica o Doppler con manguito de tamaño adecuado; además, catéter arterial y sondas de temperatura ${K8(912)}`, `En la hipotermia profunda y la parada, la vasoconstricción reduce la fiabilidad de la sonda del dedo; en el recién nacido se ha defendido el sensor lingual ${K8(912)}`],
    ['Catéter arterial', `Para la presión arterial continua, radial de 22 o 24 G en el niño pequeño y de 20 G en el niño mayor y el adolescente. Alternativas: cubital, femoral, axilar; umbilical en el recién nacido ${K8(912)}`, `La tibial posterior y la dorsal del pie suelen ser insuficientes en la cirugía compleja. ${K8(912)} Mientras la extremidad siga fría tras la CEC, la vía distal no refleja la presión aórtica central ${K8(912)}`],
    ['Catéter venoso central', `De rutina en la mayoría de los centros; vía percutánea o transtorácica colocada por el cirujano. ${K8(912)} Salida de la CEC y apoyo postoperatorio ${K8(912)}`, `Una vena femoral ocluida no puede usarse para la CEC ${K8(909)}`],
    ['Temperatura', `Rectal: central. ${K8(912)} Nasofaríngea: cerebro. ${K8(912)} Esofágica: corazón y tórax. ${K8(912)} Timpánica: cerebro ${K8(912)}`, `La sonda timpánica puede perforar la membrana ${K8(912)}`],
    ['Foley', `CEC, posibilidad de isquemia renal o técnica regional que pueda causar retención urinaria ${K8(912)}`, '–'],
    ['Catéter de arteria pulmonar', `&gt; 7 kg: yugular interna. ${K8(912)} 7–25 kg: 5 Fr; &gt; 25 kg: 7 Fr. &lt; 7 kg: percutáneo por la vena femoral ${K8(912)}`, `La vía femoral rara vez requiere fluoroscopia. ${K8('912–913')} La vía transtorácica y la ecocardiografía suelen hacer innecesario el catéter de arteria pulmonar ${K8('912–913')}`]
  ])}
  <p>Para elegir el lugar de canalización arterial, mida la presión de forma no invasiva en las cuatro extremidades, explore los pulsos y utilice la ecografía; tenga en cuenta la incisión previa de la arteria radial y la cirugía planificada. ${K8(912)} En las operaciones de cortocircuito y de bandaje pulmonar, la pulsioximetría y la capnografía guían el ajuste de la relación de flujo pulmonar/sistémico (Q̇p/Q̇s). ${K8(912)}</p>
  <p>Resto de la lista: estetoscopio esofágico y ECG esofágico, parámetros del ventilador, línea de presión transtorácica en la aurícula izquierda o derecha y en la arteria pulmonar, estimulador de nervio periférico, EEG procesado, saturación venosa del bulbo yugular. ${K8(912)}</p>
</section>

<section class="wrap blk ders-sec" id="kl37b-fontan">
  <h2>En el Fontan, dos presiones responden a tres preguntas</h2>
  <p class="intro">Tras el Fontan no hay un ventrículo que impulse la sangre hacia el pulmón. ${K8(912)} Un pequeño cambio de la precarga, de la RVP o de la presión venosa pulmonar afecta al flujo pulmonar y al gasto cardiaco. ${K8(912)}</p>
  ${sekil('fontan', 'Cambie el volumen, la RVP y la distensibilidad', `Modelo: las presiones y el flujo son relativos. ${K8(912)} La fuente no da cifras. ${K8(912)}`)}
  <p>Por eso son útiles los catéteres colocados en el injerto de Fontan y en la aurícula venosa pulmonar. ${K8(912)} La diferencia entre la presión venosa central (PVC) y la presión auricular izquierda (PAI) es el <b>gradiente transpulmonar</b>. ${K8(912)}</p>
  ${tablo(['Lectura', 'Qué refleja', 'Objetivo terapéutico'], [
    ['PVC', `Volumen intravascular ${K8(912)}`, `Volumen ${K8(912)}`],
    ['PVC − PAI', `RVP ${K8(912)}`, `Lecho vascular pulmonar ${K8(912)}`],
    ['PAI', `Distensibilidad ventricular ${K8(912)}`, `Ventrículo ${K8(912)}`]
  ])}
  <p><a href="#/dersler/klinik/04e">Visión general de la cirugía cardiaca pediátrica →</a> · El camino de la paliación por etapas: <a href="#/dersler/klinik/37a">Norwood–Glenn–Fontan →</a></p>
</section>

<section class="wrap blk ders-sec" id="kl37b-eko">
  <h2>Ecocardiografía intraoperatoria: compruebe la reparación antes de cerrar el tórax</h2>
  <p class="intro">El eco-Doppler es estándar en casi todas las operaciones cardiacas pediátricas. ${K8(913)} A la imagen bidimensional se añaden el Doppler pulsado y el mapeo de flujo en color. ${K8(913)} Antes de la circulación extracorpórea (CEC) permite precisar el plan y después, comprobar la reparación. ${K8(913)}</p>
  ${sekil('doppler', 'Comunicación interventricular (CIV) y reparación con parche', `En el corte esquemático de eje largo, VD indica el ventrículo derecho, VI el ventrículo izquierdo, AI la aurícula izquierda y Ao la aorta. ${K8(913)}`)}
  <div class="cols">
    <div class="card">
      <h3>Antes de la CEC</h3>
      <p>En el niño anestesiado con frecuencia surgen hallazgos nuevos y el plan cambia. ${K8(913)} Ejemplo: en un niño que se creía apto solo para paliación, la imagen epicárdica mostró la posición del músculo papilar tricuspídeo en el tabique; el cirujano decidió que la CIV podía cerrarse. ${K8(913)}</p>
    </div>
    <div class="card">
      <h3>Después de la CEC</h3>
      <ul>
        <li>Un defecto residual importante puede repararse en la misma sesión. ${K8(913)} Así se puede evitar una reintervención. ${K8(913)}</li>
        <li>El movimiento de la pared y el engrosamiento sistólico muestran la disfunción del ventrículo derecho o izquierdo y orientan el tratamiento farmacológico. ${K8(913)}</li>
        <li>La disfunción ventricular y el defecto residual se asocian con más reintervenciones, morbilidad y mortalidad. ${K8(913)}</li>
      </ul>
    </div>
  </div>
  ${sekil('prob', '¿Qué hay junto a la sonda de ETE en un lactante?')}
  ${tablo(['', 'Ecocardiografía transesofágica (ETE)', 'Epicárdica'], [
    ['Aplicación', `En el esófago tras la inducción y la intubación ${K8(913)}`, `Sonda de 5 o 7 MHz de foco corto, dentro de una funda estéril, sobre la superficie del corazón ${K8(914)}`],
    ['Ventaja', `Monitorización continua sin detener la cirugía. ${K8(913)} Retorno venoso pulmonar; válvula auriculoventricular izquierda tras valvuloplastia mitral, canal AV completo y reparación compleja ${K8(913)}`, `Todas las imágenes en pacientes de cualquier tamaño ${K8(914)}`],
    ['Límite', `Las sondas biplanares pueden usarse incluso en neonatos de tan solo 2,5–3 kg ${K8(913)}`, `Exige destreza, detiene la cirugía y su efecto mecánico sobre el miocardio puede ser perjudicial; hoy se usa rara vez ${K8(914)}`],
    ['Riesgo', `Compresión de la aorta descendente y de la vía aérea por el tamaño o la flexión de la sonda; lesión esofágica por el calor de la sonda ${K8(913)}`, `Manipulación directa del miocardio ${K8(914)}`]
  ])}
  <div class="note"><b>Riesgo de lesión térmica en la CEC.</b> En hipotermia, con flujo bajo o nulo, la energía de la sonda puede lesionar el esófago. ${K8('913–914')} La mayoría de los centros interrumpen la adquisición de imágenes, desconectan la sonda del equipo e incluso la retiran. ${K8('913–914')}</div>
  <p>La variedad anatómica y las condiciones cambiantes dificultan la interpretación incluso para el especialista experimentado. ${K8(911)} El anestesista también debe adquirir destreza y conocer su límite. ${K8(911)} Colocación de la sonda y mediciones: <a href="#/dersler/klinik/35a">ETE perioperatoria →</a></p>
</section>

<section class="wrap blk ders-sec" id="kl37b-beyin">
  <h2>Monitorizar el cerebro: electricidad y flujo</h2>
  <p class="intro">Durante la CEC, el flujo de la bomba, la presión de perfusión, la temperatura, el hematocrito y la PaCO<sub>2</sub> están en manos del equipo; todos afectan a la perfusión cerebral. ${K8(914)} La electroencefalografía (EEG) monitoriza la actividad cortical, el Doppler transcraneal (DTC) la velocidad del flujo y la espectroscopia de infrarrojo cercano (NIRS) la oxigenación tisular. ${K8(914)}</p>
  ${sekil('eeg', 'Durante el enfriamiento, ¿qué debe mostrar el EEG antes de la parada circulatoria?', `Los trazados de EEG son esquemáticos; la fuente no da la temperatura a la que llega el silencio. ${K8('912, 914')} 18 °C es el objetivo de la hipotermia profunda. ${K8('912, 914')}`)}
  <div class="cols">
    <div class="card">
      <h3>EEG</h3>
      <ul>
        <li>Antes de la parada circulatoria en hipotermia profunda (PCHP) muestra la isquemia y si el metabolismo está suficientemente suprimido. ${K8(914)}</li>
        <li>La actividad que aparece tras el silencio isoeléctrico puede requerir más enfriamiento; la actividad durante la parada indica metabolismo persistente. ${K8(914)}</li>
        <li>También ayuda a valorar la profundidad anestésica. ${K8(914)}</li>
        <li>La crisis subclínica postoperatoria se ha asociado con peores resultados neuropsicológicos. ${K8(914)} El valor del EEG intraoperatorio tras la CEC no está establecido. ${K8(914)}</li>
      </ul>
    </div>
    <div class="card">
      <h3>DTC</h3>
      <ul>
        <li>Calcula la velocidad del flujo a partir del cambio de frecuencia de la señal reflejada en la arteria cerebral media. ${K8(914)} Como el calibre de la arteria grande es bastante constante, la velocidad es un indicador aproximado del flujo sanguíneo. ${K8(914)}</li>
        <li><b>Ventaja:</b> es no invasivo, sin radiación y continuo; detecta el cambio rápido del flujo dependiente de la temperatura y la embolia gaseosa. ${K8(914)}</li>
        <li><b>Límite:</b> un pequeño movimiento de la cabeza altera la señal y con flujo bajo la medición se repite. ${K8(914)} No está validado en la CEC hipotérmica; el flujo laminar no pulsátil puede reducir la precisión. ${K8(914)}</li>
        <li>En los lactantes es sobre todo una herramienta de investigación; ayuda a detectar trastornos del flujo venoso y arterial y microembolias. ${K8(914)} Da información cualitativa sobre la embolia gaseosa. ${K8(914)}</li>
      </ul>
    </div>
  </div>
  <p>Los métodos se usan solos o combinados. ${K8(914)} La monitorización múltiple guía la CEC, la PCHP y la perfusión cerebral regional a bajo flujo en la reparación del arco en el recién nacido. ${K8(914)} <a href="#/dersler/klinik/37a">Perfusión en la reparación del arco →</a></p>
</section>

<section class="wrap blk ders-sec" id="kl37b-nirs">
  <h2>NIRS: no hay umbral firme, pero sí alerta temprana</h2>
  <p class="intro">La NIRS cerebral monitoriza la saturación de hemoglobina del tejido, de predominio venoso; muestra el equilibrio entre el aporte y el consumo de oxígeno y se relaciona con la saturación del bulbo yugular. ${K8(914)}</p>
  ${sekil('nirs', 'Lea los trazados de NIRS cerebral y renal', `El trazado es esquemático. ${K8('914–915')} El 50% y «descenso &gt; 20% durante 20 minutos» son asociaciones de los estudios, no umbrales de tratamiento. ${K8('914–915')}`)}
  <ul>
    <li><b>Cerebral, por debajo del 50–60%:</b> se asocia con peor neurodesarrollo en lactantes con síndrome del corazón izquierdo hipoplásico sometidos a Norwood de fase 1; la relación no es lineal. ${K8(914)}</li>
    <li><b>Tiempo con NIRS cerebral &lt; 50%:</b> ayuda a predecir la morbilidad; puede ser un signo precoz de hipoxia, hemorragia o bajo gasto cardiaco. ${K8(914)}</li>
    <li><b>Renal, descenso &gt; 20% respecto al valor basal durante 20 minutos:</b> se asocia con ventilación y estancia en cuidados intensivos más prolongadas. ${K8(914)}</li>
    <li><b>Cerebral y somática juntas:</b> son más importantes para predecir la morbilidad y la mortalidad globales en el periodo temprano tras la paliación de fase 1 en el síndrome del corazón izquierdo hipoplásico. ${K8(914)}</li>
  </ul>
  <p><b>Límite de la evidencia.</b> La mayoría de los estudios de la revisión de 2016 son observacionales y sus resultados son incoherentes. ${K8(915)} No se ha hallado un umbral claro para el aumento de la morbilidad y no se han demostrado diferencias cardiacas, renales ni del neurodesarrollo a largo plazo. ${K8(915)} Interprete la NIRS junto con los demás monitores. ${K8(915)} <a href="#/dersler/fizik/15b">Física de la NIRS →</a></p>
  <h3>¿Vuelve el flujo después de la parada?</h3>
  <p>Los estudios de aclaramiento de xenón mostraron que en la hipotermia profunda se pierde la autorregulación presión–flujo y que tras la parada circulatoria total la reperfusión cerebral también se altera. ${K8(915)}</p>
  ${sekil('ska', 'Flujo sanguíneo cerebral con tres estrategias de CEC', `67 lactantes y niños. ${K8(915)} Las columnas muestran la media y las líneas superiores la media + 1 desviación estándar. ${K8(915)} Los valores se han leído del gráfico impreso (aproximados). ${K8(915)}`)}
</section>

<section class="wrap blk ders-sec" id="kl37b-induksiyon">
  <h2>Inducción: lo prioritario es ajustar la dosis</h2>
  <p class="intro">En el niño con reserva suficiente, titular la dosis importa más que la técnica elegida. ${K8(915)} La elección depende de la función cardiaca, el defecto, el grado de sedación y la presencia de acceso vascular. ${K8(915)}</p>
  ${sekil('tof', 'Dos inducciones en la tetralogía de Fallot (TF)', `En cada grupo n = 7; los valores se han leído del gráfico impreso (aproximados). ${K8(915)} <b>Nota del Atlas.</b> En la Figura 78.7 el agente de la mascarilla es el halotano y la clave de colores impresa contradice el pie de figura. Basándonos en el pie, interpretamos la curva verde impresa como la presión arterial media (PAM) del grupo de halotano y la curva amarilla como la saturación del grupo de ketamina. ${K8(915)}`)}
  <div class="cols">
    <div class="card">
      <h3>Ketamina</h3>
      <p>Aumenta la RVS y el gasto cardiaco y reduce el cortocircuito derecha–izquierda; por eso se elige a menudo en el niño cianótico. ${K8(915)} Puede administrarse por vía intravenosa o intramuscular. ${K8(915)} El dolor de la inyección intramuscular puede causar agitación y desaturación. ${K8(915)}</p>
    </div>
    <div class="card">
      <h3>Sevoflurano con mascarilla</h3>
      <p>La inducción puede realizarse con seguridad incluso en pacientes con cardiopatías cianóticas como la tetralogía de Fallot. ${K8(915)} Aunque baje la presión arterial, si la vía aérea está abierta y la ventilación es buena, la oxigenación se mantiene. ${K8(915)}</p>
    </div>
  </div>
  <p>El isoflurano, el N<sub>2</sub>O, el propofol, el fentanilo y el midazolam también se han usado con seguridad. ${K8(915)} Tras la inducción se consigue el acceso intravenoso o se canalizan vías adicionales. ${K8(915)} Por lo general se administra un relajante no despolarizante; el mantenimiento es con opioide intravenoso, volátil o ambos. ${K8(915)}</p>
  <h3>Oxígeno y tubo</h3>
  <ul>
    <li><b>El O<sub>2</sub> al 100% es un arma de doble filo.</b> Reduce la RVP y aumenta el flujo pulmonar, pero puede disminuir la perfusión sistémica. ${K8('915–916')} Aun así se recomienda hasta cierto punto porque retrasa la desaturación durante la intubación. ${K8('915–916')}</li>
    <li>El <b>tubo nasal</b> puede ser más estable y cómodo en el recién nacido y en el niño que seguirá intubado. ${K8(916)} Su uso ha disminuido por la tendencia a la extubación precoz y por su relación con infecciones en mayores de 6 meses. ${K8(916)}</li>
    <li><b>Niño que llega con tubo:</b> valore la profundidad y el estado del tubo. ${K8(916)} En un tubo estrecho, las secreciones acumuladas pueden obstruir mucho el flujo de gas, y durante la CEC, cuando se interrumpe la humidificación, esto empeora. ${K8(916)} Colocar un tubo nuevo desde el principio reduce el riesgo. ${K8(916)}</li>
  </ul>
</section>

<section class="wrap blk ders-sec" id="kl37b-volatil">
  <h2>Agentes volátiles: la vía aérea y el miocardio deciden juntos</h2>
  <p class="intro">Como ofrecen protección directa frente a la lesión por isquemia–reperfusión, los volátiles forman parte de la técnica anestésica balanceada en casi todos los casos, incluida la CEC. ${K8(916)} Con reserva limitada no deben ser el agente principal único. ${K8(916)}</p>
  ${sekil('volatil', 'Elija el agente: ¿cómo responden la glotis y el ventrículo?', `Comparación cualitativa; la amplitud del movimiento no es una medición. ${K8(916)}`)}
  ${tablo(['Agente', 'Beneficio', 'Límite'], [
    ['Sevoflurano', `Se tolera con mascarilla y su solubilidad sangre/gas es baja. ${K8(916)} Menos depresión miocárdica que el halotano; en el lactante la contractilidad y el índice cardiaco se mantienen normales, y la frecuencia y la presión bajan menos que con halotano. ${K8(916)} Miller menciona aparte a los niños con trisomía 21 en esta comparación ${K8(916)}`, `Algo de taquicardia en el niño mayor ${K8(916)}`],
    ['Isoflurano', `Protege el miocardio; reduce la presión por vasodilatación y, a diferencia del halotano, puede mejorar la contractilidad ${K8(916)}`, `Laringoespasmo, tos y desaturación en la inducción ${K8(916)}`],
    ['Desflurano', `Baja solubilidad en sangre y tejidos: equilibrio rápido, eliminación rápida, fácil titulación ${K8(916)}`, `Olor acre, reactividad de la vía aérea, laringoespasmo; 8–10% para 1 CAM (concentración alveolar mínima) en lactantes y niños normales. Inotrópico negativo (menos que el halotano); no debe usarse como único agente en caso de disfunción grave ${K8(916)}`]
  ])}
  <p><b>Ejemplos de plan.</b> En la CIA o la CIV sencillas, un volátil, un opioide titulado y la dexmedetomidina permiten la extubación en el quirófano y una vigilancia breve en cuidados intensivos. ${K8(916)} En el paciente complejo que recibe inotrópicos y soporte ventilatorio preoperatorios, suele preferirse una inducción y un mantenimiento controlados con un opioide potente. ${K8(916)} El plan lo conforman la edad, la cirugía, la duración de la CEC y la necesidad de ventilación postoperatoria; ver pronto la respuesta al fármaco y las complicaciones importa más que la elección de la técnica. ${K8(916)}</p>
  <p><a href="#/dersler/farmakoloji/09e">Farmacología detallada de los agentes →</a></p>
</section>

<section class="wrap blk ders-sec" id="kl37b-opioid">
  <h2>Dosis de opioide y momento de la extubación</h2>
  <p class="intro">El fentanilo es muy adecuado para la inducción y el mantenimiento, sobre todo en el niño con reserva limitada tras la CEC. ${K8(916)} Si el fentanilo a dosis baja–media se combina con un volátil, la necesidad de ventilación disminuye o desaparece. ${K8(916)}</p>
  ${sekil('fentanil', 'Deslice para ajustar el fentanilo', `El movimiento pulmonar y el trazado de presión son esquemáticos. ${K8('916–917')} Para la extubación también se valoran el esfuerzo respiratorio y la hemodinámica. ${K8('916–917')}`)}
  ${tablo(['Fármaco y dosis', 'Lo que indica la fuente'], [
    ['Fentanilo 5–10 µg/kg o sufentanilo 1–2 µg/kg', `En el recién nacido la dosis se titula según la respuesta. ${K8(917)} La infusión continua también es una opción. ${K8(917)} Los valores de la izquierda no son velocidades de infusión ${K8(917)}`],
    ['Fentanilo 8–12 µg/kg', `Analgesia adecuada. ${K8(917)} Se ajusta según el esfuerzo respiratorio para la extubación en el quirófano ${K8(917)}`],
    ['Fentanilo &gt; 20 µg/kg', `Se requiere ventilación mecánica postoperatoria ${K8(916)}`],
    ['Fentanilo 25 µg/kg + pancuronio', `En el postoperatorio del lactante, la PAI, la presión arterial pulmonar, la RVP y el índice cardiaco no cambian; la RVS y la PAM bajan ligeramente ${K8(916)}`],
    ['Fentanilo 50–75 µg/kg', `Con rocuronio o vecuronio, la presión y la frecuencia bajan algo más que con pancuronio ${K8(916)}`],
    ['Fentanilo 1–2 µg/kg/h', `Menos cambios en la frecuencia cardiaca y la presión; puede preferirse en el lactante que no tolera grandes oscilaciones ${K8(917)}`],
    ['Sufentanilo 5–20 µg/kg, dosis única', `Periodo estable hasta la intubación. ${K8(917)} Durante la intubación y la esternotomía, los cambios son mayores que con una dosis equivalente de fentanilo, aunque carecen de relevancia clínica ${K8(917)}`]
  ])}
  <ul>
    <li><b>El margen de seguridad es amplio, pero no ilimitado.</b> En el lactante cuya circulación se sostiene con catecolaminas endógenas pueden producirse cambios cardiovasculares excesivos. ${K8(916)}</li>
    <li><b>Reduce la reactividad del lecho vascular pulmonar.</b> El fentanilo bloquea la vasoconstricción pulmonar inducida por estímulos; puede ser útil tras la reparación de la hernia diafragmática congénita, en el recién nacido con lecho reactivo, al salir de la CEC y en el ajuste del cortocircuito. ${K8('916–917')}</li>
    <li><b>Relajante muscular:</b> Miller indica que el vecuronio y el rocuronio han sustituido en gran parte al pancuronio, que por sus efectos cardiovasculares se consideraba ideal. ${K8(916)}</li>
    <li><b>Respuesta al estrés:</b> en el recién nacido crítico, la anestesia con sufentanilo y su infusión postoperatoria redujeron la morbilidad frente al halotano y la morfina de rutina. ${K8(917)} La diferencia puede relacionarse con la supresión de la respuesta al estrés. ${K8(917)} El estudio no tenía un grupo con menor dosis de opioide; no se demostró que la dosis alta fuera la mejor. ${K8(917)}</li>
    <li><b>Remifentanilo:</b> lo degradan las esterasas y el riesgo de acumulación es limitado; conviene al paciente en quien solo se desea suprimir la respuesta durante la operación. ${K8(917)} La tendencia a la bradicardia es variable y la presión puede bajar ligeramente. ${K8(917)}</li>
    <li><b>Comparación con alfentanilo:</b> en un estudio de cirugía pediátrica ambulatoria que comparó dosis equivalentes de remifentanilo y alfentanilo, solo en el grupo de alfentanilo fue necesaria naloxona. ${K8(917)}</li>
  </ul>
  <p><a href="#/dersler/farmakoloji/10b">Opioides y sus antagonistas →</a></p>
</section>

<section class="wrap blk ders-sec" id="kl37b-klirens">
  <h2>Sufentanilo: el mismo lactante, otro aclaramiento tres semanas después</h2>
  <p class="intro">En el recién nacido el aclaramiento del sufentanilo es bajo y aumenta rápidamente durante el primer mes. ${K8(917)} Por eso no basta con calcular la dosis según la edad. Hay que ajustarla según la respuesta. ${K8(917)}</p>
  ${sekil('klirens', 'Aclaramiento seriado de sufentanilo en tres neonatos', `Los puntos se han leído del gráfico impreso (aproximados); la línea horizontal es la media de la tabla de 12–18 años. ${K8(917)} Los días intermedios y el momento del cierre del conducto son esquemáticos. ${K8(917)}`)}
  ${tablo(['Edad', 't<sub>½</sub>α (min)', 't<sub>½</sub>β (min)', 'Aclaramiento (mL/kg/min)', 'Vdss (L/kg)'], [
    ['1–30 días', '23 ± 17', '737 ± 346', '6,7 ± 6,1', '4,2 ± 1,0'],
    ['1–24 meses', '16 ± 5', '214 ± 41', '18,1 ± 2,7', '3,1 ± 1,0'],
    ['2–12 años', '20 ± 6', '140 ± 30', '16,9 ± 2,2', '2,7 ± 0,5'],
    ['12–18 años', '20 ± 6', '209 ± 23', '13,1 ± 0,4', '2,7 ± 0,5']
  ])}
  <p>Media ± desviación estándar; t<sub>½</sub>α es la semivida de distribución lenta, t<sub>½</sub>β la semivida de eliminación y Vdss el volumen de distribución en estado estacionario. ${K8(917)} Entre 1 mes y 12 años el aclaramiento es mayor que en el adolescente y el adulto. ${K8(917)} En el mismo grupo de edad el fentanilo se comporta de forma similar. ${K8(917)}</p>
  <ul>
    <li><b>¿Por qué aumenta?</b> Desde la primera semana hasta la tercera o cuarta, el aclaramiento y la eliminación aumentan. ${K8(917)} El aclaramiento puede superar el valor del adulto. ${K8(917)} Probablemente maduran las enzimas microsomales del hígado; al cerrarse el conducto venoso aumenta el flujo sanguíneo hepático. ${K8(917)}</li>
    <li><b>¿Qué no podemos predecir?</b> La CEC, la práctica de cada centro y la variabilidad individual modifican la cinética y el efecto de forma impredecible. ${K8(917)} La tetralogía de Fallot y el aumento de la presión intraabdominal también afectan a la cinética. ${K8(917)}</li>
  </ul>
</section>

<section class="wrap blk ders-sec" id="kl37b-deks">
  <h2>Reducir la dosis de opioides: metadona y dexmedetomidina</h2>
  <p class="intro">La dexmedetomidina, un agonista α₂, deprime directamente el nódulo sinusal y el nódulo auriculoventricular (AV) y reduce el tono simpático a través del locus coeruleus. ${K8(918)} El mismo efecto explica tanto el beneficio como el riesgo. ${K8(918)}</p>
  ${sekil('jet', '¿Dónde enlentece la dexmedetomidina la conducción?', `El ritmo y el tiempo son esquemáticos. ${K8(918)} La fuente comunica una disminución de la incidencia de TEU tras la CEC. ${K8(918)}`)}
  <div class="cols">
    <div class="card">
      <h3>Beneficio</h3>
      <ul>
        <li>Reduce de forma notable la incidencia de taquicardia ectópica de la unión (TEU) tras la CEC. ${K8(918)}</li>
        <li>Sedación, ansiólisis, analgesia; reduce la necesidad de analgésicos e hipnóticos y se usa para prevenir el delirio. ${K8(918)}</li>
        <li>Es antiinflamatoria y reduce la respuesta neuroendocrina; la fuente indica que no tiene efecto neurotóxico. ${K8(918)}</li>
      </ul>
    </div>
    <div class="card">
      <h3>Riesgo</h3>
      <ul>
        <li>La infusión suele tolerarse bien; la frecuencia y la presión bajan ligeramente al principio. ${K8(918)}</li>
        <li><b>Bolo rápido:</b> primero hipertensión y bradicardia, y descenso de la presión unos 2–5 minutos después. ${K8(918)}</li>
        <li>Se han descrito bradicardia significativa, hipotensión e incluso asistolia (en su mayoría datos de adultos). ${K8(918)}</li>
        <li><b>Atención especial:</b> bradicardia, riesgo de disfunción del nódulo sinusal o AV, trasplante cardiaco. ${K8(918)}</li>
      </ul>
    </div>
  </div>
  ${tablo(['Periodo', 'Infusión en el centro de los autores'], [
    ['Recién nacido, tras la inducción', `0,2 µg/kg/h ${K8(918)}`],
    ['Todos los demás casos', `0,5 µg/kg/h; durante y después de la operación ${K8(918)}`],
    ['Tras la extubación en el quirófano, traslado a cuidados intensivos', `La velocidad puede aumentarse hasta 1–2 µg/kg/h ${K8(918)}`]
  ])}
  <div class="note plain"><b>Nota del Atlas.</b> Miller recoge la aprobación para la sedación del adulto ${K8(918)}. La indicación que la FDA añadió en 2022 se limita a la sedación antes y durante procedimientos no invasivos en niños no intubados de 1 mes a 18 años (excluidos los 18) y no abarca la cirugía cardiaca.</div>
  <h3>Tolerancia a los opioides</h3>
  <ul>
    <li>La <b>metadona</b> es una opción frente a la tolerancia aguda tras una infusión de fentanilo. ${K8(917)} En el adulto con CEC reduce la necesidad de otros opioides y la puntuación de dolor; el paciente valora mejor el tratamiento del dolor. ${K8(917)}</li>
    <li><b>Dosis:</b> 0,2 mg/kg en el caso sin CEC; los autores comunican extubación en el quirófano con un total de 0,3–0,4 mg/kg en la CEC. ${K8(917)}</li>
    <li><b>Cinética:</b> Miller indica que no hay datos farmacocinéticos en niños sometidos a CEC. ${K8(917)} Los datos disponibles muestran valores similares a los del adulto en niños y recién nacidos y un aclaramiento que no cambia con la edad. ${K8(917)}</li>
    <li><b>Otras estrategias:</b> cambiar de opioide, un periodo sin opioides, si es necesario una benzodiazepina o una infusión de dexmedetomidina. ${K8(917)}</li>
  </ul>
  <p>La metadona figura en la lista de fármacos que prolongan el QT; en el niño de riesgo, revise el QT antes de elegirla. ${K8(910)} <a href="#/dersler/farmakoloji/18a">Farmacología de la dexmedetomidina →</a></p>
</section>

<section class="wrap blk ders-sec" id="kl37b-p1">
  <h2>Part I · práctica de MTF (varias afirmaciones de verdadero o falso)</h2>
  <p class="intro">Tres preguntas sobre evaluación preoperatoria, monitorización y fármacos. Valore cada afirmación por separado.</p>
  <div data-viz="mtf" data-q="kl37b-1"></div>
  <div data-viz="mtf" data-q="kl37b-2"></div>
  <div data-viz="mtf" data-q="kl37b-3"></div>
</section>

<section class="wrap blk ders-sec" id="kl37b-p2">
  <h2>Part II · SOE 3 · Anestesia clínica</h2>
  <div class="card soe-soru">
    <h3>Pregunta inicial · escenario de examen</h3>
    <p>Un lactante con tetralogía de Fallot llega para reparación completa. De recién nacido se le practicó un cortocircuito de Blalock–Taussig derecho. La madre dice que en las últimas semanas ha aumentado la cianosis. ¿Cómo evalúa, monitoriza y anestesia a este lactante?</p>
  </div>
  <h3>Esquema de respuesta</h3>
  <ol class="iskelet">
    <li><b>Reserva.</b> Pregunto por la alimentación, el aumento de peso, la sudoración, las crisis cianóticas y la infección reciente. ${K8(909)} La infección de las vías respiratorias bajas aumenta la RVP y la reactividad de la vía aérea; se plantea aplazar la intervención. ${K8(909)}</li>
    <li><b>Pruebas.</b> Por la cianosis solicito análisis dirigidos; un hematocrito &gt; 60% implica riesgo para los órganos diana. ${K8('910–911')} Valoro el ayuno de 2 horas para líquidos claros que indica Miller y el estado del niño. ${K8('910–911')} Valoro en la ecocardiografía y, si hace falta, en el cateterismo la anatomía coronaria, las arterias pulmonares y el cortocircuito. ${K8('910–911')}</li>
    <li><b>Preparación.</b> Vías sin aire y con filtro, fármacos de reanimación, entre ellos fenilefrina y adrenalina, inotrópico, NO. ${K8(911)}</li>
    <li><b>Monitorización.</b> No mido la presión ni la SpO<sub>2</sub> en el brazo derecho, el del lado del cortocircuito. ${K8(909)} Comparo las cuatro extremidades y elijo una vía arterial de 22 o 24 G con ecografía. ${K8(912)} Añado vía central, temperatura nasofaríngea y rectal, NIRS y ETE. ${K8('912–914')}</li>
    <li><b>Inducción.</b> Ajusto la dosis según la respuesta: la ketamina reduce el cortocircuito derecha–izquierda al aumentar la RVS y el gasto cardiaco. ${K8(915)} El sevoflurano con mascarilla también es adecuado si se manejan bien la vía aérea y la ventilación. ${K8(915)}</li>
    <li><b>Mantenimiento.</b> Volátil y fentanilo a dosis baja–media; por encima de 20 µg/kg planifico ventilación postoperatoria. ${K8(916)} Si ha pasado el periodo neonatal, valoro la infusión de dexmedetomidina de 0,5 µg/kg/h que usan los autores de Miller; reduce el riesgo de TEU, pero puede causar bradicardia. ${K8(918)}</li>
    <li><b>CEC y después.</b> Durante la CEC apago o desconecto la sonda de ETE. ${K8('913–914')} A la salida busco CIV residual y valoro la función ventricular; si hay un defecto importante, se plantea volver a la CEC. ${K8('913–914')}</li>
  </ol>
  <div class="note"><b>Dibuje/Explique.</b> Dibuje el tronco del lactante y marque la arteria, la vena central, las sondas de temperatura nasofaríngea y rectal, la NIRS y la ubicación de la ETE; tache el brazo derecho. ${K8('909, 912–914')} En un esquema de Fontan aparte, dibuje la línea PVC → pulmón → PAI. ${K8(912)} El gradiente transpulmonar es la diferencia PVC − PAI y ayuda a valorar la contribución de la RVP. ${K8(912)}</div>
  <div class="note plain"><b>Posibles preguntas adicionales.</b> (1) Si la NIRS cerebral desciende por debajo del 50%, ¿qué causas busca? ${K8(914)} (2) ¿Cuáles son las ventajas y las limitaciones de la ecografía epicárdica? ${K8(914)} (3) ¿Por qué no se puede predecir la dosis de sufentanilo en un lactante de diez días? ${K8(917)} (4) En un niño con QT largo congénito, ¿qué antiemético y qué anticolinérgico pueden aumentar el riesgo de torsade de pointes? ${K8(910)} (5) ¿En qué lactante puede el O<sub>2</sub> al 100% perjudicar la perfusión sistémica? ${K8('915–916')}</div>
</section>

<section class="wrap blk ders-sec" id="kl37b-ozet">
  <h2>Resumen</h2>
  <ul class="ozet">
    <li>Monitorizar la presión y la SpO<sub>2</sub> en el brazo del lado del cortocircuito BT o del colgajo subclavio es engañoso. ${K8(909)}</li>
    <li>El β-bloqueante, el calcioantagonista y el agonista α<sub>2</sub> se mantienen con monitorización adecuada; en el paciente hipotenso se suspende o se reduce el inhibidor de la ECA. ${K8(910)}</li>
    <li>La RM muestra bien los vasos pero no mide la saturación; el patrón de referencia para medir la presión y la saturación es el cateterismo. ${K8(911)}</li>
    <li>En el Fontan, la PVC refleja el volumen, la diferencia PVC − PAI la RVP y la PAI la distensibilidad ventricular. ${K8(912)}</li>
    <li>La ecocardiografía puede mostrar el defecto residual en el quirófano; la mayoría de los centros interrumpen la adquisición de imágenes por ETE durante la CEC para evitar la lesión térmica. ${K8('913–914')}</li>
    <li>Que la NIRS cerebral baje del 50% es una alerta; no hay un umbral firme demostrado. ${K8('914–915')}</li>
    <li>Fentanilo &gt; 20 µg/kg significa ventilación postoperatoria. ${K8('916–917')} La semivida de eliminación del sufentanilo es de 737 minutos en el recién nacido y de 140 minutos a los 2–12 años. ${K8('916–917')}</li>
    <li>La dexmedetomidina reduce la TEU y deprime los nódulos sinusal y AV. ${K8(918)} En la institución de los autores, la velocidad de infusión es de 0,2 µg/kg/h en el recién nacido y de 0,5 µg/kg/h en los demás. ${K8(918)}</li>
  </ul>
  <div data-viz="tamam" data-modul="klinik" data-bolum="37b"></div>
  <nav class="ders-gec" aria-label="Entre lecciones">
    <a href="#/dersler/klinik/37a">← Fisiología cardiaca pediátrica, cardiopatías congénitas y paliación por etapas</a>
    <a href="#/dersler/klinik/37c">Siguiente: CEC pediátrica: cálculo del cebado/hematocrito, α-stat y pH-stat, PCHP, protección de órganos y UFM →</a>
  </nav>
</section>
`
  };

  function soru(no, kok, kaynak, onermeler) {
    return { no, kok, kaynak, kagit: 'Paper B · Anestesia clínica', onermeler: onermeler.map(([t, d, n]) => ({ t, d, n })) };
  }

  VERI.sorular['kl37b-1'] = soru(1, 'Sobre la evaluación preoperatoria del niño con cardiopatía congénita:', 'K8 C2 B78 · Evaluación preoperatoria', [
    ['En el niño con cortocircuito de Blalock–Taussig derecho, la presión sistémica se mide de forma más fiable en la arteria radial derecha.', false, 'Falso. En el brazo del lado del cortocircuito, la presión arterial y la pulsioximetría no dan un resultado correcto [[K8 C2 s. 909]].'],
    ['En el niño cianótico normovolémico, un hematocrito superior al 60% puede causar un ictus.', true, 'Verdadero. La oclusión capilar puede causar daño en órganos diana, incluido el ictus [[K8 C2 s. 910]].'],
    ['La RM cardiaca da directamente la saturación de oxígeno en las cavidades del corazón.', false, 'Falso. Los datos fisiológicos, como la saturación de O₂, no se obtienen con la RM; se necesita cateterismo [[K8 C2 s. 911]].'],
    ['La insuficiencia cardiaca crónica por antraciclinas depende de la dosis acumulada y no responde a la digoxina.', true, 'Verdadero. La forma aguda cursa con cambios ST–T, arritmia grave y derrame pericárdico [[K8 C2 s. 909]].'],
    ['En el periodo perioperatorio se mantiene el tratamiento con β-bloqueantes.', true, 'Verdadero. La suspensión brusca puede desencadenar taquicardia y arritmia [[K8 C2 s. 910]].']
  ]);

  VERI.sorular['kl37b-2'] = soru(2, 'Sobre la monitorización en la cirugía cardiaca pediátrica:', 'K8 C2 B78 · Monitorización', [
    ['Una CIV residual importante detectada por ecocardiografía tras la CEC puede requerir volver a la CEC para repararla en la misma intervención.', true, 'Verdadero. Así se evita que el paciente salga del quirófano con un defecto que exigiría reintervención [[K8 C2 s. 913]].'],
    ['La sonda de ETE debe mantenerse encendida para obtener imágenes de forma continua durante la CEC hipotérmica a bajo flujo.', false, 'Falso. El calor de la sonda puede lesionar el esófago; la mayoría de los centros interrumpen la adquisición de imágenes y desconectan o retiran la sonda [[K8 C2 s. 913–914]].'],
    ['La ecocardiografía epicárdica solo da imágenes completas en niños de más de 25 kg.', false, 'Falso. Su ventaja es que se pueden obtener todas las imágenes en pacientes de cualquier tamaño [[K8 C2 s. 914]].'],
    ['La NIRS cerebral refleja sobre todo la saturación de oxígeno del compartimento arterial.', false, 'Falso. Refleja el compartimento venoso y se relaciona con la saturación del bulbo yugular [[K8 C2 s. 914]].'],
    ['Tras el Fontan, la diferencia entre la PVC y la PAI sirve para valorar la importancia relativa de la RVP.', true, 'Verdadero. La PVC refleja el volumen y la PAI la distensibilidad ventricular [[K8 C2 s. 912]].']
  ]);

  VERI.sorular['kl37b-3'] = soru(3, 'Sobre los fármacos usados en anestesia cardiaca pediátrica:', 'K8 C2 B78 · Inducción, mantenimiento y farmacocinética', [
    ['La semivida de eliminación media del sufentanilo en los primeros 30 días de vida es más corta que en el grupo de 2–12 años.', false, 'Falso. Es de 737 ± 346 minutos en el recién nacido y de 140 ± 30 minutos a los 2–12 años [[K8 C2 s. 917]].'],
    ['El dolor de la inyección intramuscular de ketamina puede causar agitación y desaturación arterial.', true, 'Verdadero. Aun así se usa a menudo en el niño cianótico porque aumenta la RVS y el gasto cardiaco y reduce el cortocircuito derecha–izquierda [[K8 C2 s. 915]].'],
    ['Cuando se usa fentanilo por encima de 20 µg/kg, debe planificarse ventilación mecánica postoperatoria.', true, 'Verdadero. Si el fentanilo a dosis baja–media se combina con un volátil, esta necesidad disminuye o desaparece [[K8 C2 s. 916]].'],
    ['En el bolo rápido de dexmedetomidina, el primer efecto es hipertensión y disminución de la frecuencia cardiaca.', true, 'Verdadero. El descenso de la presión llega unos 2–5 minutos después [[K8 C2 s. 918]].'],
    ['La dexmedetomidina reduce la incidencia de taquicardia ectópica de la unión tras la circulación extracorpórea.', true, 'Verdadero. El efecto se atribuye a la depresión directa de los nódulos sinusal y AV y a la reducción del tono simpático [[K8 C2 s. 918]].']
  ]);
})();
