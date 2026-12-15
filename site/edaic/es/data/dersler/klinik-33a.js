VERI.sorular = VERI.sorular || {};
(function () {
  'use strict';

  const K8 = (s) => `[[K8 C1 s. ${s}]]`;
  const sekil = (id, baslik, alt = '') =>
    `<div class="viz"><div class="viz-head"><h3>${baslik}</h3></div><div data-viz="kl33a_${id}"></div><p class="viz-cap" aria-live="polite"></p>${alt ? `<p class="viz-foot">${alt}</p>` : ''}</div>`;

  const NAV = [
    ['kf', 'Fibrosis quística'],
    ['porfiri', 'Porfirias'],
    ['hao', 'Angioedema hereditario'],
    ['iga', 'IgA y mastocitosis'],
    ['omurga', 'AR y espondilitis anquilosante'],
    ['sle', 'Lupus'],
    ['ssk', 'Esclerosis y Raynaud'],
    ['kalitsal', 'Ehlers–Danlos y Marfan'],
    ['komsu', 'Abstinencia y trastornos neuromusculares'],
    ['p1', 'Part I'],
    ['p2', 'Part II'],
    ['ozet', 'Resumen']
  ];

  SAYFALAR['dersler/klinik/33a'] = {
    grup: 'dersler',
    eyebrow: 'Anestesia clínica · Capítulo 33 · Lección 33a · suplemento de Miller',
    baslik: 'Porfirias, inmunodeficiencias primarias (angioedema hereditario, déficit de IgA), mastocitosis, fibrosis quística y enfermedades del tejido conjuntivo',
    lede: `Entre los hallazgos que cambian el plan anestésico figuran las vías aéreas obstruidas por moco, el edema mediado por bradicinina, la sensibilidad a fármacos y la limitación de los movimientos del cuello. ${K8(996)} ${K8('1016–1018')} ${K8(1079)} ${K8('1083–1084')}`,
    html: `
<nav class="wrap ders-nav" aria-label="En esta lección">${NAV.map(([id, ad], i) => `<button type="button" data-scroll="kl33a-${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="kl33a-kf">
  <h2>Fibrosis quística</h2>
  <p class="intro">La fibrosis quística es una enfermedad autosómica recesiva causada por la alteración del transporte de cloruro y agua en las células epiteliales. ${K8(996)}</p>
  ${sekil('kf', 'Cloruro y agua en el epitelio sano y en la fibrosis quística', `Los grosores de las capas son esquemáticos. ${K8(996)}`)}
  <p>Las glándulas bronquiales se dilatan e hipertrofian, y las vías aéreas periféricas se obstruyen con moco. Con frecuencia se asocian bronquitis, bronquiectasias y bronquiolectasias. ${K8(1078)} El resultado es una enfermedad crónica de la vía aérea que avanza con infecciones frecuentes y destrucción. ${K8(996)}</p>
  <div class="cols">
    <div class="card">
      <h3>¿Qué buscar fuera del pulmón?</h3>
      <ul>
        <li><b>Insuficiencia pancreática exocrina:</b> desnutrición, diabetes mellitus, pancreatitis. ${K8(996)}</li>
        <li><b>Hígado:</b> cirrosis biliar, hipertensión portal. ${K8(996)}</li>
        <li><b>Otros:</b> obstrucción intestinal, sinusitis. ${K8(996)}</li>
      </ul>
    </div>
    <div class="card">
      <h3>Diagnóstico</h3>
      <ul>
        <li>Hallazgos compatibles en al menos un sistema orgánico: enfermedad crónica de la vía aérea, insuficiencia pancreática exocrina, pansinusitis crónica, entre otros. ${K8(996)}</li>
        <li><b>Y</b> confirmación: cloruro en sudor ≥ 60 mmol/L o demostración de mutaciones que se sabe que causan la enfermedad. ${K8(996)}</li>
      </ul>
    </div>
  </div>
  <h3>Preparación preoperatoria</h3>
  <ol>
    <li>Evalúe el estado respiratorio, hepático y nutricional. ${K8(996)}</li>
    <li>Son útiles los electrolitos, las pruebas hepáticas, la radiografía de tórax y las pruebas de función respiratoria (PFR). ${K8(996)}</li>
    <li>Junto con un neumólogo o un especialista en fibrosis quística, asegure la eliminación de las secreciones y trate la infección y el broncoespasmo. ${K8(996)}</li>
    <li>Asegure una hidratación adecuada para facilitar el aclaramiento de las secreciones. ${K8(1078)}</li>
    <li>Mantenga la mayoría de los fármacos para la fibrosis quística durante el perioperatorio. ${K8(996)}</li>
  </ol>
  <p>Para la inducción, la profundidad de la intubación y la aspiración, consulte la <a href="#/dersler/klinik/19d">lección sobre situaciones pediátricas especiales</a>.</p>
</section>

<section class="wrap blk ders-sec" id="kl33a-porfiri">
  <h2>Porfirias: bloqueo en la vía del hemo, ataque por un fármaco inadecuado</h2>
  <p class="intro">En las porfirias se altera la función de las enzimas que intervienen en la síntesis del hemo. Miller trata los déficits enzimáticos de herencia autosómica. El lugar del bloqueo determina la sustancia que se acumula en la orina, la posibilidad de secuelas neurológicas y la sensibilidad a fármacos. ${K8(1083)}</p>
  ${sekil('hem', '¿Dónde está el bloqueo en la vía del hemo?', `El esquema sigue los pasos de Miller. Las moléculas son simbólicas y no se muestran todas las enzimas. ${K8(1083)}`)}
  <div class="tbl-wrap"><table class="tbl">
    <thead><tr><th>Porfiria</th><th>En la orina</th><th>Secuelas neurológicas</th><th>Sensibilidad a fármacos</th></tr></thead>
    <tbody>
      <tr><td><b>Porfiria aguda intermitente</b></td><td>ALA, PBG</td><td>Sí</td><td>Sí ${K8(1083)}</td></tr>
      <tr><td><b>Porfiria cutánea tardía</b></td><td>Uroporfirina</td><td>No</td><td>No ${K8(1083)}</td></tr>
      <tr><td><b>Coproporfiria hereditaria</b></td><td>ALA, PBG</td><td>Sí</td><td>Sí ${K8(1083)}</td></tr>
      <tr><td><b>Porfiria variegata</b></td><td>ALA, PBG</td><td>Sí</td><td>Sí ${K8(1083)}</td></tr>
    </tbody>
  </table></div>
  <p>En las porfirias agudas, si en la orina aumentan el ácido aminolevulínico (ALA), el porfobilinógeno (PBG) o ambos, cabe esperar un cuadro neurológico potencialmente mortal. En la porfiria cutánea tardía estas sustancias no aparecen y no se producen secuelas neurológicas. ${K8('1083–1084')}</p>

  <h3>¿Cómo se presenta un ataque de porfiria aguda intermitente?</h3>
  <ul>
    <li><b>Abdomen:</b> dolor cólico, náuseas, vómitos y estreñimiento intenso. Estos pacientes con frecuencia han sido operados varias veces. ${K8(1084)}</li>
    <li><b>Sistema nervioso:</b> trastornos psiquiátricos y lesiones de motoneurona inferior que pueden progresar a parálisis bulbar. ${K8(1084)}</li>
  </ul>
  ${sekil('alas', 'ALA sintasa: factores que abren y cierran la vía', `Las cantidades que fluyen por la vía son esquemáticas. ${K8(1084)}`)}
  <p>Algunos fármacos inducen la ALA sintasa y agravan la enfermedad. También pueden aparecer ataques durante infecciones, ayuno y menstruación. ${K8(1084)} La glucosa suprime la actividad de la ALA sintasa y puede ayudar a prevenir el ataque o ponerle fin. ${K8(1084)} Por ello, no dejar al paciente en ayunas sin necesidad forma parte del plan anestésico. ${K8(1084)}</p>

  <div class="tbl-wrap"><table class="tbl">
    <thead><tr><th>Clasificación de Miller</th><th>Fármacos en la porfiria aguda</th></tr></thead>
    <tbody>
      <tr><td><b>No seguros</b></td><td>Todos los barbitúricos, fenitoína, ácido valproico, carbamazepina, primidona, anticonceptivos orales, progestágenos, carisoprodol, espironolactona ${K8(1084)}</td></tr>
      <tr><td><b>Probablemente no seguros, con precaución</b></td><td>Clonazepam, <b>ketamina</b>, imipramina, sulfamidas antibióticas, eritromicina, fluconazol, nitrofurantoína, rifampicina ${K8(1084)}</td></tr>
      <tr><td><b>Notificados como seguros</b></td><td><b>Hipnóticos y gases:</b> propofol, óxido nitroso (para el etomidato, véase la nota siguiente). <b>Opioides:</b> fentanilo, morfina, petidina. <b>Relajantes musculares y reversión:</b> succinilcolina, neostigmina, atropina. <b>Anestésico local:</b> procaína. <b>Otros:</b> droperidol, promazina, prometazina, clorpromazina ${K8(1084)}</td></tr>
    </tbody>
  </table></div>
  <p>La ketamina tiene un segundo inconveniente: si aparece psicosis tras la operación, puede ser imposible distinguir si la causa es la enfermedad o el fármaco. El propofol se ha usado en al menos dos pacientes sensibles sin desencadenar porfiria. ${K8(1084)}</p>
  <div class="note plain"><b>Nota del Atlas.</b> Miller incluye el etomidato entre los fármacos notificados como seguros ${K8(1084)}, pero en la <a href="#/dersler/farmakoloji/09c">lección sobre ketamina y etomidato</a> se indica que puede desencadenar una crisis porfírica. Como las fuentes se contradicen, en la porfiria aguda es más seguro evitar el etomidato y elegir propofol.</div>
</section>

<section class="wrap blk ders-sec" id="kl33a-hao">
  <h2>Angioedema hereditario: edema mediado por bradicinina</h2>
  <p class="intro">El angioedema hereditario (AEH) asociado a la deficiencia del inhibidor de C1, que describe Miller, se transmite de forma autosómica dominante. El inhibidor de C1 (C1-INH) es escaso o su función está alterada; el exceso de bradicinina aumenta la permeabilidad vascular. ${K8(1079)}</p>
  ${sekil('hao', 'Del déficit de C1-INH al edema de la vía aérea', `El edema y la posible respuesta al tratamiento son esquemáticos. No se pueden comparar la duración ni la magnitud del efecto. ${K8(1079)}`)}
  <p>El edema afecta al tejido subcutáneo y a la submucosa del tubo digestivo y de la vía aérea, y con frecuencia se manifiesta con dolor abdominal. Para el anestesista, la consecuencia más temida es el edema de la vía aérea, que puede causar una vía aérea difícil inesperada. ${K8(1079)}</p>
  <div class="cols">
    <div class="card">
      <h3>Ataque agudo</h3>
      <ul>
        <li>Miller subraya el tratamiento de soporte. ${K8(1079)} La adrenalina, los antihistamínicos y los corticoides con frecuencia no son eficaces. ${K8(1079)}</li>
        <li>Si aparece edema a pesar de la profilaxis, la dosis de C1-INH puede repetirse. ${K8(1079)}</li>
        <li>El plasma fresco congelado (PFC) contiene C1-INH y se ha usado con éxito en los ataques. Como aporta también otros componentes del complemento, en teoría puede agravar el ataque; solo se administra si no hay otro tratamiento. ${K8(1079)}</li>
      </ul>
    </div>
    <div class="card">
      <h3>Antes de cirugía electiva</h3>
      <ul>
        <li>El traumatismo puede precipitar un ataque, por lo que se recomienda la profilaxis. ${K8(1079)}</li>
        <li>Las opciones que enumera Miller son el C1-INH de origen plasmático, los andrógenos atenuados (danazol, estanozolol) y los antifibrinolíticos (ácido ε-aminocaproico, ácido tranexámico); los tres pueden administrarse juntos. ${K8(1079)}</li>
        <li>Los andrógenos y los antifibrinolíticos pueden prevenir los ataques o reducir su gravedad. ${K8(1079)}</li>
      </ul>
    </div>
  </div>
  <p>Para el tratamiento dirigido del ataque con un antagonista del receptor de bradicinina y un inhibidor de la calicreína, el angioedema por inhibidores de la ECA y la decisión sobre la vía aérea, consulte la <a href="#/dersler/klinik/27c">lección sobre anafilaxia y angioedema</a>.</p>
</section>

<section class="wrap blk ders-sec" id="kl33a-iga">
  <h2>Déficit de IgA, mastocitosis y el paciente propenso a la anafilaxia</h2>
  <p class="intro">Las inmunodeficiencias primarias suelen comenzar a edad temprana con infecciones recurrentes. A medida que los antibióticos y el tratamiento con anticuerpos prolongan la supervivencia, cobran protagonismo el cáncer y los trastornos alérgicos y autoinmunes. ${K8(1079)}</p>
  ${sekil('iga', '¿Con qué frecuencia se observa el déficit selectivo de IgA?', `Cada punto representa a una persona. ${K8(1079)}`)}
  <h3>Déficit selectivo de IgA</h3>
  <ul>
    <li><b>Definición y frecuencia:</b> el umbral que usa Miller es inferior a 5 mg/dL; se observa en aproximadamente 1 de cada 700 personas. ${K8(1079)}</li>
    <li><b>Clínica:</b> pueden aparecer infecciones graves recurrentes o trastornos del tejido conjuntivo. La infección suele afectar a las vías respiratorias (sinusitis, otitis) o al tubo digestivo (diarrea, malabsorción). ${K8(1079)}</li>
    <li><b>¿Cuándo pensar en él?</b> Ante artritis reumatoide, síndrome de Sjögren o lupus debe considerarse un déficit aislado de IgA. ${K8(1079)}</li>
  </ul>
  <p>Para la anafilaxia asociada a anti-IgA y la elección de hemoderivados, consulte la <a href="#/dersler/klinik/25c">lección sobre complicaciones de la transfusión</a>.</p>

  <h3>Mastocitosis y otras predisposiciones</h3>
  <p>La mastocitosis sistémica figura en Miller entre los factores de riesgo de las reacciones anafilácticas y anafilactoides perioperatorias. ${K8(1079)} La preparación también se hace según este riesgo: evite los fármacos desencadenantes, tenga el tratamiento preparado y extraiga sangre para triptasa ante una reacción. ${K8(1079)}</p>
  <div class="cols">
    <div class="card">
      <h3>Factores de riesgo que buscar en la anamnesis</h3>
      <ul>
        <li>El antecedente personal de anafilaxia es el mejor predictor. ${K8(1078)}</li>
        <li>Atopia, rinitis alérgica, asma, numerosas intervenciones previas, espina bífida, mastocitosis sistémica y AEH. ${K8(1079)}</li>
        <li>Alimentos asociados a la alergia al látex: aguacate, kiwi, plátano, piña, papaya, castaña, trigo sarraceno. En el quirófano de un paciente con alergia al látex no hay productos con látex. ${K8(1079)}</li>
      </ul>
    </div>
    <div class="card">
      <h3>Si hay antecedente de reacción al contraste (enfoque de Miller)</h3>
      <ul>
        <li>Una nueva reacción es 5–10 veces más probable. Miller comenta el uso de un agente de baja osmolalidad y la administración de antagonistas de los receptores H1 y H2 16–24 h antes. La evidencia es principalmente anecdótica. ${K8(1079)}</li>
        <li>El libro menciona 1 g de metilprednisolona intravenosa para el contraste y 1 g de hidrocortisona para las exposiciones de alto riesgo en general. No se ha confirmado la eficacia de los esteroides a dosis altas. ${K8(1079)}</li>
        <li>Miller no considera útil el cribado cutáneo sistemático antes del contraste. ${K8(1079)}</li>
      </ul>
    </div>
  </div>
  <p>El mecanismo y el tratamiento de la reacción se tratan en la <a href="#/dersler/klinik/27c">lección sobre anafilaxia</a>. Las cifras que añade Miller son las siguientes:</p>
  <ul>
    <li>La anafilaxia con relevancia hemodinámica se observa en aproximadamente 1 de cada 8400 casos. ${K8(1078)}</li>
    <li>Tras el contacto parenteral, los síntomas suelen empezar de inmediato, pero pueden retrasarse 2–15 min o, en raras ocasiones, 2,5 h. Por vía oral, el momento de inicio es impredecible. ${K8(1078)}</li>
    <li>Una segunda desgranulación de mastocitos puede reproducir los síntomas graves a las 6–8 h; algunos autores recomiendan vigilancia equivalente a la de una UCI durante al menos 8 h. ${K8(1078)}</li>
    <li>El contraste intravenoso es probablemente la causa más frecuente de reacción anafilactoide. Las pruebas apoyan además un mayor riesgo con la protamina y los antibióticos. ${K8(1079)}</li>
    <li>Los ancianos y quienes toman β-bloqueantes responden peor al tratamiento y tienen más complicaciones del mismo. Se requiere especial cuidado en la hidratación intensiva. En quienes toman β-bloqueantes, el glucagón puede ser útil ante la resistencia a la adrenalina. ${K8(1079)}</li>
  </ul>
</section>

<section class="wrap blk ders-sec" id="kl33a-omurga">
  <h2>Artritis reumatoide y espondilitis anquilosante: primero el cuello</h2>
  <p class="intro">En las enfermedades del tejido conjuntivo, la deformidad afecta a la vía aérea y a la anestesia regional, mientras que la inflamación crónica afecta a los vasos y a muchos órganos. ${K8(1016)} En la artritis reumatoide (AR) el cuello puede ser inestable; en la espondilitis anquilosante (EA) puede no moverse en absoluto. ${K8('1016–1017')}</p>
  ${sekil('servikal', 'Intervalo C1–C2: ¿qué medida requiere consulta?', `Las medidas son ejemplos independientes. Los tamaños óseos son esquemáticos; los umbrales de consulta son los de Miller. ${K8(1016)}`)}
  <h3>Artritis reumatoide: lo que añade Miller</h3>
  <p>La afectación orgánica de la AR y la intubación con cuello inestable se explican en la <a href="#/dersler/klinik/17b">lección sobre artroplastia</a>. Aquí figuran los puntos de decisión preoperatorios.</p>
  <ul>
    <li><b>Frecuencia:</b> aproximadamente el 1% de la población; 2–3 veces más frecuente en mujeres. En esta enfermedad autoinmune crónica suelen afectarse las articulaciones distales de forma simétrica. La laxitud ligamentosa puede causar subluxación. ${K8(1016)}</li>
    <li><b>Vía aérea:</b> la afectación de la articulación temporomandibular y del cartílago cricoaritenoideo limita la apertura bucal y causa ronquera. Ante una ronquera marcada, solicite valoración por otorrinolaringología. ${K8(1016)}</li>
    <li><b>¿A quién se le hace radiografía cervical?</b> Con signos neurológicos, enfermedad de larga evolución con deformidad grave, posición en decúbito prono o un procedimiento que requiera manipular el cuello. ${K8(1016)}</li>
    <li><b>¿Qué placas?</b> Radiografías cervicales anteroposterior y lateral en flexión y extensión, y proyección odontoidea con la boca abierta. ${K8(1016)}</li>
    <li><b>Consulta con neurología o neurocirugía:</b> intervalo atlantoodontoideo anterior &gt; 9 mm o intervalo posterior &lt; 14 mm. ${K8(1016)}</li>
    <li><b>Anamnesis y exploración:</b> pregunte por dolor de cuello y de brazo y por crepitación con el movimiento del cuello. Registre antes de la operación la deformidad y los déficits neurológicos para poder compararlos. ${K8(1016)}</li>
    <li><b>Punto engañoso:</b> la duración, la gravedad y los síntomas de la enfermedad no se relacionan con la subluxación. ${K8(1016)}</li>
    <li><b>Corazón:</b> la cardiopatía isquémica es muy frecuente, pero como la enfermedad articular limita el esfuerzo, los síntomas de isquemia pueden quedar ocultos. Los ruidos cardiacos apagados, el roce pericárdico o el bajo voltaje en el ECG sugieren derrame pericárdico. En ese caso, o ante un soplo dudoso, se necesita ecocardiografía. ${K8(1016)}</li>
    <li><b>Otras pruebas:</b> hemograma completo, creatinina; si procede, ECG y prueba de esfuerzo. Ante síntomas respiratorios nuevos o que empeoran, pulsioximetría, radiografía de tórax y PFR. ${K8(1016)}</li>
    <li><b>Plan:</b> comente de antemano con el paciente las opciones de anestesia regional y la posibilidad de intubación mediante fibrobroncoscopio con el paciente despierto. ${K8('1016–1017')}</li>
    <li><b>Riñón:</b> la vasculitis y el uso prolongado de antiinflamatorios no esteroideos (AINE) aumentan el riesgo de disfunción. ${K8(1016)}</li>
  </ul>

  ${sekil('as', 'Cifosis y vía aérea en la espondilitis anquilosante', `El grado de curvatura es esquemático. ${K8(1017)}`)}
  <h3>Espondilitis anquilosante</h3>
  <p>La EA es una artropatía inflamatoria progresiva que afecta sobre todo a la columna y a las articulaciones sacroilíacas, generalmente en varones; también pueden afectarse las articulaciones periféricas. ${K8(1017)}</p>
  <ul>
    <li><b>Extraarticular:</b> uveítis, vasculitis, aortitis, insuficiencia aórtica. Si se oye un soplo, se necesita ecocardiografía. ${K8(1017)}</li>
    <li><b>Pulmón:</b> la fibrosis pulmonar o la limitación del movimiento de la pared torácica producen una enfermedad restrictiva. Mida la saturación con aire ambiente; si sospecha insuficiencia respiratoria, solicite radiografía de tórax y PFR. ${K8(1017)}</li>
    <li><b>Vía aérea:</b> en la cifosis avanzada el paciente no puede mirar hacia delante; la ventilación con mascarilla, la laringoscopia directa y la intubación son muy difíciles. Comente de antemano con el paciente la posibilidad de intubación mediante fibrobroncoscopio con el paciente despierto. ${K8(1017)}</li>
    <li><b>Regional:</b> el bloqueo de nervio periférico es una opción. Con afectación grave de la columna, la anestesia neuraxial suele fracasar. ${K8(1017)}</li>
  </ul>

  <h3>Fármacos en las dos enfermedades</h3>
  <div class="tbl-wrap"><table class="tbl">
    <thead><tr><th>Fármaco</th><th>Antes de la operación</th></tr></thead>
    <tbody>
      <tr><td><b>Analgésicos, corticoides</b></td><td>Se mantienen si es posible. En un paciente con AR que toma esteroides puede aparecer insuficiencia suprarrenal por estrés; valore la necesidad de dosis de estrés. ${K8(1017)}</td></tr>
      <tr><td><b>Fármacos modificadores de la enfermedad no biológicos</b></td><td>El metotrexato, la leflunomida, la hidroxicloroquina y la sulfasalazina se mantienen si es posible. ${K8(1017)}</td></tr>
      <tr><td><b>AINE</b></td><td>Puede considerarse suspenderlos 2–3 días antes. ${K8(1017)}</td></tr>
      <tr><td><b>Biológicos (antagonistas del TNF-α)</b></td><td>Pueden predisponer a la infección posoperatoria. Algunas guías recomiendan interrumpirlos, pero el momento es incierto; decídalo junto con el reumatólogo y el cirujano. ${K8(1017)}</td></tr>
    </tbody>
  </table></div>
</section>

<section class="wrap blk ders-sec" id="kl33a-sle">
  <h2>Lupus eritematoso sistémico y riesgo de trombosis</h2>
  <p class="intro">El lupus eritematoso sistémico (LES) es una enfermedad autoinmune con brotes y remisiones, causada sobre todo por vasculitis. Es siete veces más frecuente en mujeres adultas y también es más común en personas de origen asiático oriental y en afroamericanos. ${K8(1017)}</p>
  ${sekil('sle', 'Anticuerpo antifosfolípido: en el tubo y en el vaso', `Los tiempos de coagulación son esquemáticos. ${K8(1017)}`)}
  <div class="tbl-wrap"><table class="tbl">
    <thead><tr><th>Sistema</th><th>Hallazgos</th></tr></thead>
    <tbody>
      <tr><td><b>General</b></td><td>Fiebre, fatiga crónica. La fiebre puede deberse a la actividad de la enfermedad o a una infección por inmunosupresión. ${K8(1017)}</td></tr>
      <tr><td><b>Musculoesquelético, piel</b></td><td>Artritis migratoria en las articulaciones pequeñas de manos y pies; alopecia, fotosensibilidad, exantema en mariposa en mejillas y nariz. El Raynaud puede dificultar la lectura de la pulsioximetría. ${K8(1017)}</td></tr>
      <tr><td><b>Pulmón</b></td><td>Enfermedad pulmonar intersticial, derrame pleural, infecciones frecuentes, hipertensión pulmonar (riesgo perioperatorio alto). La hipertensión pulmonar puede deberse a embolias recurrentes, vasculopatía o enfermedad intersticial. ${K8(1017)}</td></tr>
      <tr><td><b>Cardiovascular</b></td><td>Hipertensión de difícil control, cardiopatía isquémica precoz, pericarditis, miocarditis, vasculitis coronaria, miocardiopatía, endocarditis aséptica. ${K8(1017)}</td></tr>
      <tr><td><b>Nervioso</b></td><td>Vasculitis cerebral, ictus, deterioro cognitivo, convulsiones, neuropatía periférica, cefalea, síntomas neuropsiquiátricos. ${K8(1017)}</td></tr>
      <tr><td><b>Riñón</b></td><td>La nefritis lúpica es frecuente, tiene mal pronóstico y con frecuencia evoluciona a enfermedad renal terminal. ${K8(1017)}</td></tr>
      <tr><td><b>Sangre</b></td><td>Anemia, leucopenia, trombocitopenia, anticuerpos antifosfolípido. ${K8(1017)}</td></tr>
    </tbody>
  </table></div>
  <p>En un paciente con anticuerpo antifosfolípido, el tiempo de tromboplastina parcial activada (TTPa) suele estar prolongado. Sin embargo, el paciente es propenso a la tromboembolia pulmonar, al ictus y a la trombosis venosa o arterial recurrente. ${K8(1017)}</p>
  <h3>Antes de la operación</h3>
  <ul>
    <li><b>Fármacos:</b> revise el tratamiento. Ante enfermedad grave, infección o brote, planifique junto con el reumatólogo o el médico que sigue al paciente. ${K8(1017)}</li>
    <li><b>Anamnesis:</b> brote típico (síntomas, momento, tratamiento), fiebre, disnea, dolor torácico, ortopnea, ictus, convulsiones, enfermedad renal, tromboembolia previa. Revise los resultados previos de prueba de esfuerzo, ecocardiografía, TC y RM. ${K8(1017)}</li>
    <li><b>Exploración:</b> crepitantes y murmullo vesicular disminuido; roce, soplo, arritmia, ingurgitación yugular, edema; déficit motor, sensitivo y visual. ${K8('1017–1018')}</li>
    <li><b>Pruebas complementarias:</b> electrolitos, glucosa, creatinina, ECG y TTPa si no se conoce un síndrome antifosfolípido. ${K8(1018)}</li>
    <li><b>Según los hallazgos:</b> INR en quienes toman warfarina; ecocardiografía ante soplo, sospecha de insuficiencia cardiaca o derrame; radiografía ante síntomas respiratorios o sospecha de insuficiencia cardiaca; PFR ante disnea inexplicada o progresiva. El retraso de la conducción, la arritmia, la onda Q o el bajo voltaje requieren estudio adicional. ${K8(1018)}</li>
    <li><b>Riesgo alto:</b> miocardiopatía avanzada, insuficiencia cardiaca descompensada, hipertensión pulmonar, vasculitis sistémica, tromboembolia reciente o recurrente. Maneje a estos pacientes junto con los especialistas correspondientes. ${K8(1018)}</li>
  </ul>
</section>

<section class="wrap blk ders-sec" id="kl33a-ssk">
  <h2>Esclerosis sistémica y fenómeno de Raynaud</h2>
  <p class="intro">La esclerosis sistémica (antes llamada esclerodermia) es una enfermedad autoinmune con fibrosis generalizada, más frecuente en mujeres. Además del engrosamiento de la piel, la manifestación cutánea más frecuente es el fenómeno de Raynaud. ${K8(1018)}</p>
  ${sekil('ssk', 'Evaluación preoperatoria en la esclerosis sistémica')}
  <div class="tbl-wrap"><table class="tbl">
    <thead><tr><th>Tipo</th><th>Afectación</th></tr></thead>
    <tbody>
      <tr><td><b>Esclerodermia localizada</b></td><td>Solo la piel. ${K8(1018)}</td></tr>
      <tr><td><b>Esclerosis sistémica limitada</b></td><td>Piel de la cara y de las extremidades superiores; además, tubo digestivo (disfagia, reflujo) y pulmón (enfermedad intersticial, hipertensión pulmonar). ${K8(1018)}</td></tr>
      <tr><td><b>Esclerosis sistémica difusa</b></td><td>Afectación cutánea extensa y daño multiorgánico: fibrosis miocárdica, pericarditis, insuficiencia cardiaca derecha e izquierda, fibrosis de las arterias coronarias, hipertensión grave, enfermedad renal terminal, disfagia, reflujo, fatiga, pérdida de peso. ${K8(1018)}</td></tr>
    </tbody>
  </table></div>
  <p>La hipertensión pulmonar es la principal causa de muerte y aumenta el riesgo perioperatorio. Puede deberse a enfermedad pulmonar intersticial o a vasculopatía. Pregunte por tos, disnea, ortopnea y dolor torácico. ${K8(1018)}</p>
  <ul>
    <li><b>Vía aérea:</b> puede haber limitación de la apertura bucal y de la movilidad cervical, mal estado dental y lesiones orofaríngeas. El reflujo aumenta el riesgo de aspiración. Comente con el paciente la opción de intubarlo con fibrobroncoscopio mientras está despierto. ${K8(1018)}</li>
    <li><b>Acceso vascular y bloqueo:</b> la afectación cutánea, el edema y la contractura dificultan ambos. Comente de antemano la vía venosa central; a veces se necesita radiología intervencionista para el catéter. ${K8(1018)}</li>
    <li><b>Pruebas:</b> ECG, hemograma completo (sobre todo si recibe inmunosupresores), creatinina. Ante sospecha de enfermedad intersticial, radiografía de tórax y PFR. ${K8(1018)}</li>
    <li><b>Ante sospecha de hipertensión pulmonar:</b> tamaño, función y presión sistólica estimada del ventrículo derecho en la ecocardiografía. ${K8(1018)}</li>
    <li><b>Fármacos:</b> se mantienen los antihipertensivos (incluidos los antagonistas del calcio que se dan para el Raynaud) y los inmunosupresores. ${K8(1018)}</li>
  </ul>

  <h3>Fenómeno de Raynaud</h3>
  ${sekil('raynaud', 'Vasospasmo en un dedo: blanco, morado, rojo', `La duración de las fases del ataque, el calibre de los vasos, la respuesta al fármaco y el registro de pulsioximetría son esquemáticos. ${K8('1017–1018')}`)}
  <p>El Raynaud es una respuesta vascular exagerada al frío o al estrés emocional. En los dedos, la secuencia típica es palidez, cianosis y enrojecimiento. Los dedos pueden enfriarse de forma brusca y el cambio de color tiene un límite nítido. Afecta sobre todo a las manos; también puede aparecer en la cara y en las orejas, con dolor y entumecimiento. ${K8(1018)}</p>
  <div class="tbl-wrap"><table class="tbl">
    <thead><tr><th></th><th>Primario (enfermedad de Raynaud)</th><th>Secundario (fenómeno de Raynaud)</th></tr></thead>
    <tbody>
      <tr><td><b>Base</b></td><td>Sin enfermedad subyacente ${K8(1018)}</td><td>Esclerosis sistémica, Sjögren, LES, posiblemente AR; otras enfermedades autoinmunes, fármacos, herramientas vibratorias ${K8(1018)}</td></tr>
      <tr><td><b>Hallazgos</b></td><td>Ataques episódicos simétricos; sin enfermedad arterial periférica ni daño tisular; capilares del pliegue ungueal y velocidad de sedimentación normales, anticuerpos antinucleares negativos ${K8(1018)}</td><td>Hallazgos de la enfermedad asociada ${K8(1018)}</td></tr>
      <tr><td><b>Antes de la operación</b></td><td>No se requiere una evaluación específica adicional ${K8(1018)}</td><td>Se evalúan las enfermedades asociadas ${K8(1018)}</td></tr>
    </tbody>
  </table></div>
  <p>Como las enfermedades concomitantes son distintas, es importante diferenciar el Raynaud de la enfermedad arterial periférica. Los antagonistas del calcio son útiles en muchos pacientes y se mantienen durante el perioperatorio. ${K8(1018)}</p>
</section>

<section class="wrap blk ders-sec" id="kl33a-kalitsal">
  <h2>Ehlers–Danlos y Marfan: tejido que se desgarra con facilidad</h2>
  <p class="intro">En ambos síndromes pueden aparecer complicaciones vasculares y neumotórax. ${K8(1018)}</p>
  ${sekil('marfan', 'Hallazgos visibles y ocultos en el síndrome de Marfan', `Las proporciones corporales y el diámetro aórtico son esquemáticos. ${K8(1018)}`)}
  <div class="cols">
    <div class="card">
      <h3>Síndrome de Marfan</h3>
      <ul>
        <li><b>Esqueleto:</b> estatura alta, aracnodactilia, escoliosis, pectus excavatum. ${K8(1018)}</li>
        <li><b>Cardiovascular:</b> dilatación de la aorta ascendente, insuficiencia aórtica, prolapso e insuficiencia mitral, arritmia. <b>Hay riesgo de disección aórtica.</b> ${K8(1018)}</li>
        <li><b>Ojo y pulmón:</b> ectopia del cristalino, estrabismo, glaucoma; neumotórax espontáneo. ${K8(1018)}</li>
        <li><b>Vía aérea:</b> retrognatia, paladar ojival. ${K8(1018)}</li>
        <li><b>Exploración:</b> ausculte con atención el soplo diastólico de la insuficiencia aórtica. Si lo oye, solicite ecocardiografía y radiografía de tórax. ${K8(1018)}</li>
      </ul>
    </div>
    <div class="card">
      <h3>Síndrome de Ehlers–Danlos</h3>
      <ul>
        <li>Es un trastorno de la síntesis de colágeno. Tiene muchos subtipos y casi todos cursan con hipermovilidad articular. ${K8(1018)}</li>
        <li><b>El tipo IV es más grave:</b> los vasos y la piel son frágiles; puede haber predisposición a la rotura de vasos y de vísceras y al neumotórax. ${K8(1018)}</li>
        <li><b>Tipo VI:</b> debilidad muscular, escoliosis, fragilidad ocular, piel frágil, osteopenia. ${K8(1018)}</li>
      </ul>
    </div>
  </div>
  <p>El manejo de la disección se trata en la <a href="#/dersler/klinik/04f">lección sobre cirugía aórtica</a>, y los objetivos hemodinámicos de la insuficiencia aórtica, en la <a href="#/dersler/klinik/03f">lección sobre valvulopatías aórticas</a>.</p>
</section>

<section class="wrap blk ders-sec" id="kl33a-komsu">
  <h2>Abstinencia, neuropatía y enfermedades neuromusculares: lo que añade Miller</h2>
  <p class="intro">La mayoría de estos temas se tratan en otras lecciones. Aquí solo se reúnen los puntos de Miller que modifican la decisión perioperatoria. ${K8('1083–1084')}</p>
  ${sekil('yoksunluk', 'Cronología de la abstinencia alcohólica', `Los momentos típicos de inicio son los de Miller. Las curvas y los registros del monitor muestran un curso posible, no un límite diagnóstico. ${K8(1083)}`)}
  <p><b>Alcohol.</b> Los componentes del delirium tremens son las distorsiones perceptivas, el insomnio, la alteración psicomotora y la hiperactividad autonómica; en una parte importante de los pacientes se asocia una segunda enfermedad que puede ser mortal, como isquemia intestinal o hematoma subdural. Si aparece una convulsión focal, se busca otra causa. Se trata con benzodiazepinas. ${K8(1083)}</p>
  <ul>
    <li>Trastornos nutricionales: hipoglucemia, hipotermia, polineuropatía, síndrome de Wernicke–Korsakoff, degeneración cerebelosa. ${K8(1083)}</li>
    <li>Aproximadamente el 20% de los pacientes también tiene enfermedad de las vías respiratorias. Se altera la cicatrización de las heridas y puede aparecer delirio y puede resultar difícil conseguir una analgesia adecuada. ${K8(1083)}</li>
    <li>El libro indica que, en quienes consumen al menos 12 cervezas al día o 1/8 de galón de licor fuerte o su equivalente, no se ha notificado un deterioro adicional de las enzimas hepáticas con la cirugía y la anestesia urgentes, a pesar de la hepatitis alcohólica. Antes de la operación se requiere una evaluación multisistémica. ${K8(1083)} Efecto del consumo de sustancias en las necesidades anestésicas: <a href="#/dersler/klinik/09c">09c</a>.</li>
  </ul>
  <div class="tbl-wrap"><table class="tbl">
    <thead><tr><th>Enfermedad</th><th>Punto importante para la anestesia</th><th>Lección</th></tr></thead>
    <tbody>
      <tr><td><b>Polineuropatía urémica</b></td><td>Distal, simétrica, sensitiva y motora; puede mejorar con diálisis. Por la posibilidad de una hiperpotasemia exagerada, se recomienda no administrar succinilcolina. La insuficiencia hepática no causa polineuropatía crónica. ${K8(1083)}</td><td><a href="#/dersler/klinik/11a">11a</a></td></tr>
      <tr><td><b>Déficit de B12</b></td><td>La degeneración combinada subaguda se parece a la toxicidad crónica por óxido nitroso y puede aparecer también sin anemia. Pueden afectarse los nervios periféricos, las vías piramidales y las columnas posteriores. Aunque el folato por sí solo corrija la anemia, el daño neurológico puede progresar. Ante hallazgos de degeneración combinada, Miller plantea administrar B12, 100 µg por vía intramuscular u 800 µg por vía oral, antes de administrar folato. ${K8(1083)}</td><td><a href="#/dersler/farmakoloji/09e">N₂O</a></td></tr>
      <tr><td><b>Miastenia gravis</b></td><td>La dosis del anticolinesterásico se reevalúa según la fuerza muscular. El bloqueo y la reversión se manejan con monitorización neuromuscular. Si la anestesia regional o inhalatoria no proporciona una relajación suficiente, pueden necesitarse dosis muy pequeñas de un bloqueante neuromuscular no despolarizante. Tras el rocuronio, el sugammadex ha restablecido la función con rapidez. ${K8(1084)}</td><td><a href="#/dersler/klinik/10a">10a</a></td></tr>
      <tr><td><b>Riesgo ventilatorio en la miastenia</b></td><td>Antes de la operación son importantes las PFR. La extubación precoz se ha generalizado en lugar de la ventilación de 24–48 h que antes era habitual. Entre los indicadores de riesgo figuran una duración de la enfermedad &gt; 6 años, EPOC, piridostigmina 750 mg al día con debilidad bulbar marcada y capacidad vital &lt; 40 mL/kg. En la timectomía, la analgesia epidural puede haber reducido la necesidad de ventilación (datos retrospectivos). ${K8(1084)}</td><td><a href="#/dersler/klinik/10a">10a</a></td></tr>
      <tr><td><b>Síndrome de Lambert–Eaton</b></td><td>Los anticuerpos contra los canales de calcio presinápticos dependientes de voltaje y la menor liberación de acetilcolina se asocian a debilidad proximal. Con el esfuerzo repetido pueden aumentar la acetilcolina en la unión, la fuerza y los reflejos. Hay mayor sensibilidad a los relajantes despolarizantes y no despolarizantes, y pueden aparecer debilidad prolongada e insuficiencia respiratoria. Se acompaña de gastroparesia, hipotensión ortostática y retención urinaria. En el varón se busca una neoplasia maligna, generalmente cáncer de pulmón de células pequeñas; en la mujer, además de neoplasia maligna, sarcoidosis, tiroiditis o enfermedad vascular del colágeno. ${K8(1084)}</td><td><a href="#/dersler/klinik/10b">10b</a></td></tr>
      <tr><td><b>Dermatomiositis, polimiositis</b></td><td>Debilidad proximal y disfagia; con frecuencia se afectan los músculos respiratorios y el cardiaco. Se asocian a neoplasias malignas y a enfermedad vascular del colágeno. ${K8(1084)}</td><td>Aquí</td></tr>
      <tr><td><b>Parálisis periódica</b></td><td>Comienza en la infancia o la adolescencia. El reposo tras el esfuerzo, el sueño, la cirugía o el embarazo pueden desencadenar un ataque. Hay formas hipopotasémicas e hiperpotasémicas. Miller señala que puede aumentar la sensibilidad a los relajantes. Puede haber arritmia; los músculos respiratorios suelen respetarse. Reduzca el estrés y mantenga el equilibrio hidroelectrolítico y la temperatura corporal. ${K8(1084)}</td><td><a href="#/dersler/klinik/10b">10b</a></td></tr>
    </tbody>
  </table></div>
</section>

<section class="wrap blk ders-sec" id="kl33a-p1">
  <h2>Part I: preguntas MTF</h2>
  <p class="intro">Evalúe cada afirmación por separado. Tras cada respuesta se abre la explicación con su fuente.</p>
  <div data-viz="mtf" data-q="kl33a-1"></div>
  <div data-viz="mtf" data-q="kl33a-2"></div>
  <div data-viz="mtf" data-q="kl33a-3"></div>
</section>

<section class="wrap blk ders-sec" id="kl33a-p2">
  <h2>Part II: SOE 3</h2>
  <div class="card soe-soru"><span class="tag">Part II · SOE 3 · Anestesia clínica</span>
    <h3>Dolor abdominal agudo y operaciones previas</h3>
    <p>Un paciente acude con dolor abdominal cólico, vómitos y estreñimiento intenso, y su historia incluye varias operaciones. Sospecha una porfiria aguda intermitente. ¿Cómo planifica la anestesia? ${K8(1084)}</p>
  </div>
  <h3>Esquema de respuesta</h3>
  <ol class="iskelet">
    <li><b>Considere el diagnóstico.</b> El dolor cólico, el estreñimiento y los antecedentes de numerosas operaciones pueden observarse en la porfiria aguda intermitente. ${K8(1084)} Incluya en el diagnóstico diferencial el AEH que debuta con dolor abdominal. ${K8(1079)}</li>
    <li><b>Investigue.</b> Busque aumento de ALA y PBG en la orina. ${K8(1083)} Estos hallazgos sugieren los tipos con riesgo de secuelas neurológicas. ${K8(1083)} Registre la fuerza, la función bulbar y el estado mental. ${K8(1084)}</li>
    <li><b>Elimine los desencadenantes.</b> No prolongue el ayuno, recuerde que la glucosa suprime la ALA sintasa, busque infección y revise los fármacos que toma en busca de los no seguros. ${K8(1084)}</li>
    <li><b>Elija fármacos seguros.</b> El propofol, el fentanilo, la succinilcolina y el óxido nitroso figuran entre los notificados como seguros; la neostigmina y la atropina también están en esta lista. No administre barbitúricos y evite la ketamina. ${K8(1084)}</li>
    <li><b>Piense también en la vía aérea por el AEH.</b> Si el diagnóstico resulta ser AEH, no confíe en la adrenalina, los antihistamínicos ni los esteroides; tenga preparado el C1-INH y prepárese para una vía aérea difícil. ${K8(1079)}</li>
    <li><b>Planifique el posoperatorio.</b> La debilidad puede progresar a parálisis bulbar, por lo que debe evaluar la fuerza muscular antes de la extubación. ${K8(1084)}</li>
  </ol>
  <div class="note"><b>Dibuje.</b> Dibuje la vía que va del ALA a la protoporfirina; marque los cuatro bloqueos y, bajo cada uno, escriba el hallazgo urinario y si hay o no secuelas neurológicas. Sobre la ALA sintasa ponga un signo más para la inducción por fármacos y un signo menos para la glucosa. ${K8('1083–1084')}</div>
  <div class="note plain"><b>Posibles preguntas adicionales.</b> (1) En un paciente con esclerosis sistémica, ¿qué prepara para el acceso vascular, la vía aérea y el corazón derecho? ${K8(1018)} (2) En la AR, ¿qué medida atlantoodontoidea requiere consulta? ${K8(1016)} (3) ¿En qué enfermedades del tejido conjuntivo considera el déficit selectivo de IgA? ${K8(1079)} (4) En el lupus, ¿por qué un TTPa prolongado puede no significar tendencia al sangrado? ${K8(1017)}</div>
</section>

<section class="wrap blk ders-sec" id="kl33a-ozet">
  <h2>Resumen</h2>
  <ul class="ozet">
    <li>En la porfiria aguda pueden aumentar el ALA o el PBG en la orina. ${K8(1083)} Evite los barbitúricos. El propofol se ha notificado como seguro. La glucosa suprime la ALA sintasa. ${K8(1084)}</li>
    <li>El AEH es una enfermedad mediada por bradicinina; la adrenalina, los antihistamínicos y los esteroides con frecuencia no bastan. Administre profilaxis antes de la cirugía electiva. ${K8(1079)}</li>
    <li>Considere el déficit selectivo de IgA en la AR, el síndrome de Sjögren o el LES. ${K8(1079)} En la mastocitosis sistémica, tenga preparado el tratamiento de la anafilaxia. ${K8(1079)}</li>
    <li>La fibrosis quística es autosómica recesiva. Evalúe el estado respiratorio, hepático y nutricional, asegure la eliminación de las secreciones antes de la operación y trate la infección. ${K8(996)}</li>
    <li>En la AR, un intervalo atlantoodontoideo anterior &gt; 9 mm o un intervalo posterior &lt; 14 mm requiere consulta. ${K8(1016)} En la cifosis avanzada, la ventilación con mascarilla y la laringoscopia son difíciles. Con afectación grave de la columna, el bloqueo neuraxial con frecuencia fracasa. ${K8(1017)}</li>
    <li>En el LES, un TTPa prolongado no descarta la trombosis. ${K8(1017)} En la esclerosis sistémica, piense primero en la hipertensión pulmonar y después en la apertura bucal, el reflujo y el acceso vascular. ${K8(1018)}</li>
    <li>En el Marfan, busque un soplo diastólico. En el Ehlers–Danlos tipo IV, esté preparado para la rotura de vasos y de vísceras. ${K8(1018)}</li>
  </ul>
  <div data-viz="tamam" data-modul="klinik" data-bolum="33a"></div>
  <nav class="ders-gec" aria-label="Entre lecciones">
    <a href="#/dersler/klinik/32c">← Pérdida visual perioperatoria (PVP): isquemia retiniana, neuropatía óptica isquémica y guía de prevención de la ASA</a>
    <a href="#/dersler/klinik/33b">Siguiente: Trastornos hematológicos raros (anemias hemolíticas, PTI/PTT/TIH, hemofilia/EvW) y toxicidades de la quimioterapia y la radioterapia oncológicas →</a>
  </nav>
</section>`
  };

  function soru(no, kok, kaynak, onermeler) {
    return { no, kok, kaynak, kagit: 'Paper B · Anestesia clínica', onermeler };
  }

  VERI.sorular['kl33a-1'] = soru(1, 'Sobre la anestesia en pacientes con porfiria:', 'K8 C1 B32 · Porfirias', [
    { t: 'En la porfiria cutánea tardía se acumula porfobilinógeno en la orina y se esperan secuelas neurológicas.', d: false, n: 'Falso. En este tipo hay uroporfirina en la orina; no aparecen ALA ni PBG y no se producen secuelas neurológicas. [[K8 C1 s. 1083–1084]]' },
    { t: 'La administración de glucosa suprime la actividad de la ALA sintasa.', d: true, n: 'Verdadero. Miller indica que esta supresión puede ayudar a prevenir el ataque o ponerle fin. [[K8 C1 s. 1084]]' },
    { t: 'En la porfiria aguda, la carbamazepina figura entre los fármacos que se consideran no seguros.', d: true, n: 'Verdadero. Igual que la fenitoína, el ácido valproico y la primidona, la carbamazepina tampoco se considera segura. [[K8 C1 s. 1084]]' },
    { t: 'En la porfiria aguda, solo son perjudiciales los barbitúricos de acción prolongada.', d: false, n: 'Falso. Ningún barbitúrico se considera seguro. [[K8 C1 s. 1084]]' },
    { t: 'El ayuno y la infección pueden predisponer a un ataque agudo.', d: true, n: 'Verdadero. Pueden aparecer ataques durante infecciones, ayuno y menstruación. [[K8 C1 s. 1084]]' }
  ]);

  VERI.sorular['kl33a-2'] = soru(2, 'Sobre las inmunodeficiencias, la mastocitosis y la fibrosis quística:', 'K8 C1 B31–32 · Inmunodeficiencia y fibrosis quística', [
    { t: 'En el angioedema hereditario por déficit de inhibidor de C1, la causa del edema es la producción excesiva de bradicinina.', d: true, n: 'Verdadero. La escasez o la disfunción del inhibidor de C1 aumenta la bradicinina y la permeabilidad vascular. [[K8 C1 s. 1079]]' },
    { t: 'En el ataque de angioedema hereditario, el plasma fresco congelado es el tratamiento de primera elección.', d: false, n: 'Falso. Como en teoría puede agravar el ataque, solo se usa si no hay otro tratamiento. [[K8 C1 s. 1079]]' },
    { t: 'En el déficit selectivo de IgA, las infecciones recurrentes afectan solo a las vías respiratorias.', d: false, n: 'Falso. También puede afectarse el tubo digestivo. Puede haber diarrea o malabsorción. [[K8 C1 s. 1079]]' },
    { t: 'La fibrosis quística se hereda de forma autosómica dominante.', d: false, n: 'Falso. La fibrosis quística es una enfermedad autosómica recesiva. [[K8 C1 s. 996]]' },
    { t: 'La mastocitosis sistémica debe tenerse en cuenta como factor de riesgo de reacciones anafilácticas perioperatorias.', d: true, n: 'Verdadero. Miller incluye la mastocitosis junto con factores como el angioedema hereditario y la espina bífida. [[K8 C1 s. 1079]]' }
  ]);

  VERI.sorular['kl33a-3'] = soru(3, 'Sobre la evaluación preoperatoria en las enfermedades del tejido conjuntivo:', 'K8 C1 B31 · Enfermedades musculoesqueléticas y del tejido conjuntivo', [
    { t: 'En la artritis reumatoide, un intervalo atlantoodontoideo anterior superior a 9 mm requiere consulta con neurología o neurocirugía.', d: true, n: 'Verdadero. Un intervalo posterior inferior a 14 mm requiere la misma consulta. [[K8 C1 s. 1016]]' },
    { t: 'En la artritis reumatoide, la subluxación cervical es proporcional a la duración y la gravedad de la enfermedad.', d: false, n: 'Falso. La duración, la gravedad y los síntomas no se relacionan con la subluxación cervical. [[K8 C1 s. 1016]]' },
    { t: 'En un paciente con lupus y anticuerpo antifosfolípido, existe predisposición a la trombosis aunque el TTPa esté prolongado.', d: true, n: 'Verdadero. En estos pacientes pueden aparecer tromboembolia pulmonar, ictus y trombosis venosa o arterial recurrente. [[K8 C1 s. 1017]]' },
    { t: 'En la esclerosis sistémica, la hipertensión pulmonar es la principal causa de muerte.', d: true, n: 'Verdadero. También se asocia a un mayor riesgo perioperatorio. [[K8 C1 s. 1018]]' },
    { t: 'En el síndrome de Marfan, si se oye un soplo diastólico se solicitan ecocardiografía y radiografía de tórax.', d: true, n: 'Verdadero. El soplo sugiere insuficiencia aórtica y requiere estas dos pruebas. [[K8 C1 s. 1018]]' }
  ]);
})();
