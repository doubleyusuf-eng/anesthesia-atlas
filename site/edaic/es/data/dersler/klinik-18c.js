(function () {
  'use strict';

  VERI.sorular = VERI.sorular || {};

  function sekil(id, baslik, ekstra) {
    const ic = Array.isArray(ekstra)
      ? `<p class="viz-alt-metin">${baslik}:</p><ul>${ekstra.map((m) => `<li>${m}</li>`).join('')}</ul>`
      : `<p class="viz-alt-metin">${ekstra || baslik}</p>`;
    return `<div class="viz"><div class="viz-baslik">${baslik}</div><div data-viz="${id}">${ic}</div><p class="viz-cap" aria-live="polite"></p></div>`;
  }

  SAYFALAR['dersler/klinik/18c'] = {
    grup: 'dersler',
    eyebrow: 'Clínica · Capítulo 18 · Lección 18c',
    baslik: 'Anestesia para cesárea: regional, general y cesárea urgente',
    lede: 'Indicaciones de cesárea, elección entre anestesia regional y general, desplazamiento uterino izquierdo, bloqueo neuroaxial hasta T4, algoritmo obstétrico de vía aérea difícil y manejo de la cesárea urgente.',
    html: `
<nav class="wrap ders-nav" aria-label="En esta lección">
  <a href="#/dersler/klinik/18c" data-scroll="kl18c-endikasyon">Indicación y elección</a>
  <a href="#/dersler/klinik/18c" data-scroll="kl18c-rejyonal">Anestesia regional (T4)</a>
  <a href="#/dersler/klinik/18c" data-scroll="kl18c-genel">Anestesia general y vía aérea</a>
  <a href="#/dersler/klinik/18c" data-scroll="kl18c-uygulama">Técnica de AG en 10 pasos</a>
  <a href="#/dersler/klinik/18c" data-scroll="kl18c-acil">Cesárea urgente</a>
  <a href="#/dersler/klinik/18c" data-scroll="kl18c-p1">Part I</a>
  <a href="#/dersler/klinik/18c" data-scroll="kl18c-p2">Part II</a>
  <a href="#/dersler/klinik/18c" data-scroll="kl18c-ozet">Resumen</a>
</nav>

<section class="wrap blk ders-sec" id="kl18c-endikasyon">
  <h2>Indicaciones de cesárea y elección de la técnica anestésica</h2>
  <p class="intro">En la cesárea, la elección de la anestesia depende de la urgencia de la cirugía, de la indicación, de la preferencia de la paciente y del obstetra y de la experiencia del anestesiólogo; en los casos electivos las técnicas regionales son claramente superiores a la anestesia general.</p>

  <p>Las principales indicaciones de cesárea se recogen en la Tabla 41–4; incluso dentro de un mismo país las tasas de cesárea pueden variar hasta el doble entre instituciones, y en Estados Unidos se sitúan en el intervalo del <code>15–35%</code> según el hospital, mientras que en algunos países son mucho más altas [[K7 s. 1624–1625]]. La mayoría de las cesáreas electivas se realizan con anestesia espinal porque la anestesia general se asocia a mayor morbilidad y mortalidad maternas, a fluctuaciones hemodinámicas más marcadas durante la inducción y a la necesidad de analgesia adicional en la recuperación [[K7 s. 1624]]. Además, aunque la anestesia general ofrece un inicio muy rápido y fiable y un control completo de la vía aérea y de la ventilación, la respuesta fisiológica a la inducción y a la intubación resulta especialmente preocupante en los trastornos hipertensivos del embarazo concomitantes [[K7 s. 1626]].</p>

  <p>Las muertes atribuibles a la anestesia general se deben sobre todo a problemas de la vía aérea, como la imposibilidad de intubar o de ventilar y la neumonitis por aspiración [[K7 s. 1624]]. Sin embargo, la mayoría de los estudios que comunican un mayor riesgo de la anestesia general se realizaron antes de la generalización de la videolaringoscopia y de otras técnicas avanzadas de vía aérea [[K7 s. 1624]]. Las muertes por anestesia regional suelen relacionarse con una extensión dermatomérica excesiva del bloqueo o con la toxicidad del anestésico local [[K7 s. 1624]].</p>

  <table class="tablo kl18c-tablo">
    <thead>
      <tr>
        <th>Grupo principal (Tabla 41–4)</th>
        <th>Causas específicas</th>
        <th>Implicación anestésica</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>Trabajo de parto peligroso para la madre o el feto</td>
        <td>Riesgo de rotura uterina (cesárea clásica previa, miomectomía amplia o reconstrucción) y riesgo de hemorragia (placenta previa central o parcial, desprendimiento de placenta, reconstrucción vaginal previa) [[K7 s. 1624–1625]]</td>
        <td>La placenta previa, el desprendimiento de placenta y la rotura uterina son causas de hemorragia masiva en la cesárea urgente; la hipovolemia grave puede hacer problemática la técnica regional [[K7 s. 1634]]</td>
      </tr>
      <tr>
        <td>Distocia</td>
        <td>Relaciones fetopélvicas anómalas, desproporción fetopélvica, situación transversa u oblicua, presentación de nalgas y actividad uterina disfuncional [[K7 s. 1625]]</td>
        <td>En EE. UU. la mayoría de las cesáreas electivas se realizan con anestesia espinal [[K7 s. 1624]]</td>
      </tr>
      <tr>
        <td>Necesidad de parto inmediato o urgente</td>
        <td>Sufrimiento fetal, prolapso de cordón umbilical con bradicardia fetal, hemorragia materna, herpes genital con rotura de membranas, muerte materna inminente [[K7 s. 1625]]</td>
        <td>Si el parto inmediato no es imprescindible, pueden ser adecuadas la epidural o la espinal; la urgencia se aclara con el obstetra [[K7 s. 1634–1635]]</td>
      </tr>
    </tbody>
  </table>

  <div class="card">
    <p><strong>Ventajas de las técnicas regionales y umbrales críticos de tiempo:</strong></p>
    <ul>
      <li><strong>Cuatro ventajas regionales fundamentales:</strong> menor exposición del recién nacido a fármacos depresores, menor riesgo de aspiración materna, posibilidad de que la madre permanezca despierta y presencie el parto y posibilidad de usar opioides espinales para la analgesia posoperatoria [[K7 s. 1625]].</li>
      <li><strong>Espinal frente a epidural continua:</strong> la epidural continua permite un control continuo del nivel sensitivo; la espinal de inyección única tiene un inicio más rápido y predecible, produce un bloqueo completo más denso y, por su dosis baja, no conlleva riesgo de toxicidad sistémica grave [[K7 s. 1625]].</li>
      <li><strong>Preparación universal y límites de tiempo:</strong> aunque se elija un bloqueo regional, hay que estar preparado en todo momento para pasar a anestesia general y debe administrarse un antiácido sin partículas en los <code>30 min</code> previos a la cirugía prevista [[K7 s. 1625–1626]]. En la anestesia general, si el parto se produce en los <code>10 min</code> siguientes a la inducción, la depresión fetal por fármacos suele carecer de importancia clínica; en cambio, con independencia del tipo de anestesia, en los recién nacidos extraídos <code>&gt;3 min</code> después de la incisión uterina disminuyen las puntuaciones de Apgar y los valores de pH [[K7 s. 1626]].</li>
    </ul>
  </div>

  ${sekil('kl18c_secim', 'Umbrales de tiempo hasta el parto: inducción–parto e incisión uterina–parto', [
    'La Tabla 41–4 agrupa tres categorías principales: trabajo de parto peligroso, distocia y necesidad de parto inmediato.',
    'Las técnicas regionales reducen la aspiración y la exposición fetal a fármacos; la anestesia espinal produce un bloqueo denso y rápido, mientras que la epidural permite titular la dosis.',
    'En la anestesia general, el intervalo inducción–parto debe mantenerse ≤10 min; si el intervalo incisión uterina–parto es >3 min, el pH disminuye con todas las técnicas.'
  ])}
</section>

<section class="wrap blk ders-sec" id="kl18c-rejyonal">
  <h2>Anestesia regional en la cesárea (bloqueo T4 y desplazamiento uterino izquierdo)</h2>
  <p class="intro">En la cesárea es imprescindible un bloqueo hasta el dermatoma T4; el bloqueo simpático resultante se maneja con desplazamiento uterino a la izquierda y vasopresor (compresión aortocava: <a href="#/dersler/fizyoloji/82">Fisiología materna en el embarazo</a>).</p>

  <p>En la cesárea se requiere anestesia de todos los dermatomas hasta <code>T4</code> incluido [[K7 s. 1626]]. Debido al bloqueo simpático concomitante, la hipovolemia preexistente debe corregirse con líquidos IV; en cambio, no se ha demostrado que la carga profiláctica de líquidos reduzca la hipotensión neuroaxial en las gestantes normovolémicas [[K7 s. 1626]]. De forma simultánea a la inyección del anestésico local se titula <code>fenilefrina</code> para que la presión arterial no se desvíe más de un <code>20%</code> del valor basal, y se espera una caída de la presión arterial de aproximadamente el <code>10%</code> [[K7 s. 1626]].</p>

  <p>Algunos estudios sugieren que la fenilefrina causa menos acidosis neonatal que la efedrina; sin embargo, en la gestante hipotensa con frecuencia cardiaca baja puede ser necesario administrar <code>5–10 mg de efedrina</code> por vía intravenosa [[K7 s. 1626]]. Tras la inyección espinal se coloca a la paciente en decúbito supino con la cadera derecha elevada y desplazamiento uterino a la izquierda (DUI), se administra un <code>40–50%</code> de oxígeno adicional y se mide la presión arterial cada <code>1–2 min</code> hasta que se estabilice [[K7 s. 1626]]. Tras el bloqueo epidural la hipotensión suele desarrollarse más lentamente; un Trendelenburg leve puede facilitar alcanzar el nivel <code>T4</code> y prevenir la hipotensión grave, aunque un Trendelenburg excesivo puede alterar el intercambio gaseoso pulmonar [[K7 s. 1626]].</p>

  <p>En la anestesia espinal, sea cual sea el agente elegido, debe esperarse una notable variabilidad individual en la extensión dermatomérica máxima de la anestesia [[K7 s. 1627]]. Las agujas de punta de lápiz de <code>22G</code> o más finas (Whitacre, Sprotte, Gertie Marx) reducen la incidencia de cefalea pospunción dural (CPPD) [[K7 s. 1627]]. En las pacientes obesas, la aguja estándar de <code>9 cm (3,5 pulgadas)</code> puede resultar corta, por lo que pueden necesitarse agujas largas de <code>12–15,2 cm (4,75–6 pulgadas)</code> (de mayor calibre, como la Sprotte 22G, para evitar que se doblen) o un introductor <code>Quincke 20G de 6,3 cm (2,5 pulgadas)</code> para una aguja de punta de lápiz <code>25G</code> [[K7 s. 1627]]. Cuando se prefiere la anestesia epidural o la técnica combinada espinal-epidural (CSE), la principal ventaja es poder administrar dosis adicionales si la cirugía se prolonga y proporcionar analgesia posoperatoria; en la CSE, como el fármaco epidural puede pasar con mayor rapidez a través del orificio dural que ha abierto la aguja espinal, la titulación debe hacerse con cuidado [[K7 s. 1627–1629]].</p>

  <table class="tablo kl18c-tablo">
    <thead>
      <tr>
        <th>Técnica</th>
        <th>Aguja, agente y dosis</th>
        <th>Detalles clínicos y efectos adversos</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>Anestesia espinal</td>
        <td>En decúbito lateral o sentada, aguja de punta de lápiz <code>≤22G</code> (Whitacre, Sprotte, Gertie Marx); <code>50–60 mg de lidocaína</code> hiperbárica (cirugía ≤45 min) o <code>10–15 mg de bupivacaína</code> (&gt;45 min) + <code>10–25 mcg de fentanilo</code> o <code>5–10 mcg de sufentanilo</code> + <code>0,1–0,3 mg</code> de morfina sin conservantes; el fentanilo/sufentanilo intratecal intensifica y prolonga el bloqueo y no perjudica al recién nacido [[K7 s. 1627]]</td>
        <td>En la obesidad la aguja estándar de <code>9 cm (3,5 pulgadas)</code> puede quedar corta y pueden requerirse una aguja de <code>12–15,2 cm</code> (Sprotte 22G, para evitar que se doble) o un introductor <code>Quincke 20G de 6,3 cm</code>; la morfina proporciona hasta 24 h de analgesia, pero exige vigilancia por el riesgo de depresión respiratoria tardía [[K7 s. 1627]]</td>
      </tr>
      <tr>
        <td>Anestesia espinal continua</td>
        <td>Tras una punción dural accidental durante el intento epidural, el catéter se introduce <code>3–5 cm</code> en el espacio subaracnoideo [[K7 s. 1627]]</td>
        <td>Es una opción razonable, sobre todo en las pacientes obesas; permite la inyección titulable y dosis adicionales durante la intervención si hacen falta [[K7 s. 1627]]</td>
      </tr>
      <tr>
        <td>Anestesia epidural</td>
        <td>Tras aspiración negativa y dosis de prueba, <code>15–35 mL</code> (lidocaína al 2% + adrenalina 1:200 000 o cloroprocaína al 3%) en incrementos de <code>5 mL</code> + <code>50–100 mcg de fentanilo</code> o <code>10–20 mcg de sufentanilo</code>; para acelerar el inicio, <code>1 mEq</code> de bicarbonato sódico (<code>7,5–8,4%</code>) por cada <code>10 mL</code> de lidocaína [[K7 s. 1627–1628]]</td>
        <td>Si aparece dolor al remitir el bloqueo, se administra una dosis adicional de 5 mL; ante un bloqueo parcheado antes del parto, <code>10–20 mg de ketamina + 1–2 mg de midazolam</code> o <code>N2O al 30%</code>, tras el parto un opioide IV sin sedación excesiva y, si el dolor es refractario, AG + TET; para las náuseas, <code>ondansetrón 4 mg IV</code> [[K7 s. 1628]]</td>
      </tr>
      <tr>
        <td>Epidural posoperatoria y CSE</td>
        <td><code>5 mg</code> de morfina epidural (<code>6–24 h</code>) o fentanilo <code>25–75 mcg/h</code> / sufentanilo <code>5–10 mcg/h</code> (~<code>10 mL/h</code>) o <code>2 mg</code> de butorfanol; en la CSE, anestesia espinal + catéter epidural [[K7 s. 1628–1629]]</td>
        <td>La morfina epidural puede provocar herpes labial recurrente a los 2–5 días en un <code>3,5–30%</code>; el butorfanol produce una somnolencia marcada; en la CSE, como el orificio dural aumenta el paso del fármaco, las dosis epidurales se titulan con cuidado [[K7 s. 1628–1629]]</td>
      </tr>
    </tbody>
  </table>

  ${sekil('kl18c_lud', 'Desplazamiento uterino izquierdo (DUI) y descompresión aortocava en la cesárea')}
</section>

<section class="wrap blk ders-sec" id="kl18c-genel">
  <h2>Anestesia general, profilaxis de la aspiración e intubación fallida</h2>
  <p class="intro">Las dos causas principales de mortalidad materna por anestesia general son la aspiración del contenido gástrico y la intubación fallida; por ello son imprescindibles la profilaxis antiácida previa, la posición correcta de la cabeza y los hombros y un plan claro de vía aérea fallida.</p>

  <p>A todas las pacientes que van a someterse a una cesárea se les deben administrar <code>30 mL de citrato sódico 0,3 M</code> como antiácido sin partículas <code>30–45 min</code> antes de la inducción [[K7 s. 1629]]. En quienes tienen factores adicionales de riesgo de aspiración, como obesidad mórbida, síntomas de reflujo gastroesofágico, posible vía aérea difícil o cirugía urgente sin ayuno completo, debe administrarse por vía IV <code>ranitidina 50 mg</code> o <code>metoclopramida 10 mg</code> (o ambas) <code>1–2 h</code> antes de la inducción [[K7 s. 1629]]. En los casos electivos de alto riesgo, <code>40 mg de omeprazol por vía oral</code> la noche anterior y por la mañana son bastante eficaces [[K7 s. 1629]]. Aunque en teoría los anticolinérgicos pueden reducir el tono del esfínter esofágico inferior, cuando se prevé una vía aérea difícil debe considerarse la premedicación con <code>0,1 mg de glicopirrolato</code> para reducir las secreciones de la vía aérea [[K7 s. 1629]].</p>

  <p>El mayor riesgo de intubación fallida en las gestantes respecto a las no gestantes se atribuye al edema de la vía aérea, a la dentición completa propia de la edad joven y a que las mamas grandes impiden el uso del mango del laringoscopio en las pacientes de cuello corto [[K7 s. 1629]]. En la exploración del cuello, la mandíbula, los dientes y la orofaringe deben valorarse con atención la clasificación de Mallampati, el cuello corto, la mandíbula retraída, los incisivos superiores prominentes y los antecedentes de intubación difícil [[K7 s. 1629]]. En las gestantes obesas, el decúbito supino plano limita la extensión de la cabeza y dificulta la laringoscopia; la elevación de los hombros (posición en rampa) proporciona cierta flexión cervical y una extensión más favorable en la articulación atlantooccipital, lo que facilita la intubación endotraqueal [[K7 s. 1629–1630]].</p>

  <p>Cuando se sospecha una vía aérea difícil, como alternativa a la inducción de secuencia rápida estándar deben valorarse la anestesia regional o las técnicas con fibrobroncoscopio con la paciente despierta [[K7 s. 1630]]. Los autores de K7 subrayan que la laringoscopia asistida por vídeo (GlideScope o Storz C-MAC) ha reducido mucho en su institución la probabilidad de intubación traqueal difícil y fallida [[K7 s. 1629, 1631]]. Aun así, antes de la cirugía debe haberse preparado un plan de rescate claro para la intubación fallida que pueda surgir tras la inducción [[K7 s. 1631–1632]].</p>

  <div class="card">
    <p><strong>Instrumental de vía aérea difícil que debe estar disponible en el quirófano y plan de intubación fallida (Figura 41–3):</strong></p>
    <ul>
      <li><strong>Equipamiento obligatorio de vía aérea:</strong> deben estar disponibles de inmediato distintas palas de laringoscopio, un laringoscopio de mango corto, al menos un tubo endotraqueal de <code>6 mm</code> de repuesto con el fiador colocado, pinza de Magill, ML, ML de intubación (Fastrach), fibrobroncoscopio, videolaringoscopio (GlideScope o C-MAC), equipo de ventilación jet transtraqueal (VJTT) y, si es necesario, Combitube esofagotraqueal [[K7 s. 1629–1630]].</li>
      <li><strong>Vía aérea difícil prevista:</strong> en lugar de la inducción de secuencia rápida estándar, debe considerarse la anestesia regional o la intubación con fibrobroncoscopio con la paciente despierta; la videolaringoscopia ha reducido claramente la probabilidad de intubación difícil y fallida [[K7 s. 1630–1631]].</li>
      <li><strong>Intubación fallida: SIN sufrimiento fetal:</strong> se pide ayuda; si la oxigenación y la ventilación con mascarilla facial o ML con presión cricoidea son adecuadas, se despierta a la paciente y se pasa a la intubación despierta o a la anestesia regional [[K7 s. 1631–1632]].</li>
      <li><strong>Intubación fallida: CON sufrimiento fetal:</strong> si la ventilación con mascarilla o ML (+ presión cricoidea) es adecuada, se inicia el parto; se mantiene un agente volátil potente con oxígeno (<code>sevoflurano</code> o halotano, que son los que menos deprimen la ventilación, si es posible con respiración espontánea), tras el nacimiento se reduce el volátil y puede añadirse óxido nitroso, y puede considerarse la intubación a través de la ML [[K7 s. 1631–1632]].</li>
      <li><strong>Imposibilidad de intubar y ventilar:</strong> si no se logra ventilar con mascarilla, ML con presión cricoidea, Combitube o VJTT, se abre de inmediato una vía aérea quirúrgica (<code>cricotiroidotomía</code> o <code>traqueostomía</code>) y se extrae al bebé [[K7 s. 1631–1632]].</li>
    </ul>
  </div>

  ${sekil('kl18c_hava', 'Posición en rampa (elevación de los hombros) en la gestante obesa', [
    'En decúbito supino plano la extensión de la cabeza está limitada; la laringoscopia se dificulta en la gestante obesa de cuello corto.',
    'Al elevar los hombros se consiguen flexión cervical y extensión atlantooccipital.'
  ])}

  <div class="viz"><div class="viz-head"><h3>Cabeza, cuello y hombros en decúbito supino plano y en posición en rampa</h3></div><div data-viz="kl18c_hava_res"></div><p class="viz-cap" aria-live="polite"></p></div>
  ${sekil('kl18c_alg', 'Algoritmo obstétrico de intubación fallida', [
    'En la intubación fallida, si la ventilación con mascarilla/ML con presión cricoidea es adecuada y no hay sufrimiento fetal, se despierta a la paciente.',
    'Si hay sufrimiento fetal, se mantiene la ventilación con sevoflurano + oxígeno y se realiza el parto; si la ventilación es insuficiente, se recurre a la VJTT o a una vía aérea quirúrgica.'
  ])}

  <div class="viz"><div class="viz-head"><h3>Instrumental del carro de vía aérea difícil obstétrica</h3></div><div data-viz="kl18c_alg_res"></div><p class="viz-cap" aria-live="polite"></p></div></section>

<section class="wrap blk ders-sec" id="kl18c-uygulama">
  <h2>Técnica de anestesia general recomendada en 10 pasos para la cesárea</h2>
  <p class="intro">En la cesárea con anestesia general, la inducción de secuencia rápida, la ventilación controlada, el mantenimiento con volátil a dosis bajas tras el parto y el protocolo de uterotónicos se aplican como una secuencia estándar.</p>

  <p>La secuencia de anestesia general recomendada para la cesárea comienza colocando a la paciente en decúbito supino con una cuña bajo la cadera derecha para el desplazamiento uterino a la izquierda (DUI) y realizando desnitrogenación con <code>oxígeno al 100% durante 3–5 min</code> mientras se conectan los monitores [[K7 s. 1633]]. Una vez preparado y cubierto el campo quirúrgico, y cuando los cirujanos están listos, se realiza la inducción de secuencia rápida con presión cricoidea, administrando <code>propofol 2 mg/kg</code> o, en las pacientes hipovolémicas, <code>ketamina 1–2 mg/kg</code>, junto con <code>succinilcolina 1,5 mg/kg</code>; el metohexital y el etomidato aportan poco o ningún beneficio adicional [[K7 s. 1633]]. Casi siempre se inicia la cirugía solo después de confirmar la colocación correcta del tubo endotraqueal, y se evita la hiperventilación excesiva (<code>PaCO2 &lt;25 mm Hg</code>), que reduce el flujo sanguíneo uterino y puede asociarse a acidosis fetal [[K7 s. 1633]].</p>

  <div class="card">
    <p><strong>Mantenimiento, tratamiento uterotónico y pasos del despertar:</strong></p>
    <ul>
      <li><strong>Mantenimiento antes y después del parto:</strong> hasta el nacimiento del bebé se utiliza <code>aire al 50%</code> en oxígeno y un agente volátil a una concentración espiratoria de hasta <code>1 CAM</code>; tras el parto, el volátil se reduce a <code>0,75 CAM</code> y puede añadirse óxido nitroso hasta el <code>70%</code> (en el libro figura 0,75% CAM) [[K7 s. 1633]]. Este nivel bajo de volátil proporciona amnesia, pero por lo general no provoca una relajación uterina excesiva ni impide la respuesta a la oxitocina [[K7 s. 1633]].</li>
      <li><strong>Relajante muscular e interacción con el magnesio:</strong> se eligen relajantes de duración intermedia, como cisatracurio, vecuronio o rocuronio; sin embargo, en las gestantes que reciben sulfato de magnesio la duración del bloqueo puede prolongarse [[K7 s. 1633]].</li>
      <li><strong>Oxitocina y manejo de la atonía:</strong> en la cesárea electiva con bajo riesgo de hemorragia, un bolo lento de <code>0,3–1 UI de oxitocina IV</code> en 1 min seguido de una infusión de <code>5–10 UI/h IV</code> durante 4 h es un abordaje basado en la evidencia; para la amnesia pueden añadirse propofol, un opioide o una benzodiazepina [[K7 s. 1633]]. Si el útero no se contrae con facilidad, se administra un opioide y se suspende el agente halogenado; puede administrarse una infusión IV de <code>0,2 mg de metilergometrina</code> en <code>100 mL</code> de suero fisiológico en 10 min o <code>0,25 mg de 15-metilprostaglandina F2α (Hemabate)</code> por vía intramuscular [[K7 s. 1633–1634]].</li>
      <li><strong>Extubación con la paciente despierta:</strong> antes del despertar se aspira el contenido gástrico con una sonda orogástrica, se revierte por completo el bloqueo neuromuscular, se retira la sonda gástrica y se extuba a la paciente totalmente despierta para evitar la aspiración [[K7 s. 1634]].</li>
    </ul>
  </div>

  <p class="atlas-not"><strong>Nota del Atlas:</strong> el libro recomienda <code>50 mg de ranitidina</code> IV; la ranitidina se retiró del mercado de EE. UU. y de la UE en 2020 por contaminación con NDMA y se usa en su lugar otro antagonista de los receptores H2 (p. ej., famotidina).</p>
  <p class="atlas-not"><strong>Nota del Atlas:</strong> el libro afirma que la metilergometrina puede administrarse en infusión IV; la ficha técnica desaconseja el uso rutinario de la vía IV por el riesgo de hipertensión brusca y accidente cerebrovascular, y el fármaco está contraindicado en la hipertensión/preeclampsia.</p>

  ${sekil('kl18c_rsi', 'Anestesia general en la cesárea en 10 pasos: hoja de registro anestésico', [
    'Pasos 1–5: cuña bajo la cadera derecha (DUI), O2 al 100% durante 3–5 min, ISR con propofol/ketamina + succinilcolina con presión cricoidea, mantener PaCO2 ≥25 mm Hg.',
    'Pasos 6–7: hasta el parto, 1 CAM de volátil + 50% de O2/aire; tras el parto, N2O al 70% + volátil a 0,75 CAM y bolo de oxitocina de 0,3–1 UI + infusión de 5–10 UI/h.',
    'Pasos 8–10: en la atonía, suspender el halogenado + opioide/metilergometrina/carboprost; aspiración orogástrica, reversión neuromuscular completa y extubación con la paciente despierta.'
  ])}
</section>

<section class="wrap blk ders-sec" id="kl18c-acil">
  <h2>Parto por cesárea urgente (cesárea de emergencia frente a demora en casos seleccionados)</h2>
  <p class="intro">En la cesárea urgente debe aclararse con el obstetra el grado real de peligro inmediato para la madre y el feto; así, en los casos bien seleccionados se evita una anestesia general innecesaria y se conserva la posibilidad de la anestesia regional.</p>

  <p>Entre las indicaciones de cesárea urgente figuran la hemorragia masiva (placenta previa o acreta, desprendimiento de placenta, rotura uterina), el prolapso de cordón umbilical y el sufrimiento fetal grave [[K7 s. 1634]]. Debe distinguirse una urgencia real que exige el parto inmediato («cesárea de emergencia») de una situación que permite cierta demora; para ello, se determina en estrecha comunicación con el obstetra si el feto, la madre o ambos corren peligro inmediato [[K7 s. 1634]].</p>

  <p>La elección de la técnica depende de la seguridad materna (vía aérea, riesgo de aspiración), de los problemas técnicos y de la experiencia del anestesista [[K7 s. 1634]]. Como el diagnóstico de estado fetal no tranquilizador, un término mal definido, se basa con frecuencia en la monitorización de la frecuencia cardiaca fetal, cuya exactitud predictiva es limitada, y como el estado fetal puede cambiar mientras se traslada a la paciente al quirófano, los criterios deben revisarse [[K7 s. 1634–1635]]. Mantener la monitorización fetal en el quirófano puede demostrar que hay tiempo adicional y evitar una inducción de anestesia general innecesaria [[K7 s. 1635]]. Se recomienda considerar la anestesia regional rápida (epidural con <code>cloroprocaína al 3%</code> o <code>lidocaína al 2%</code> alcalinizada, o bien anestesia espinal) especialmente si se prevé una vía aérea difícil o existe un alto riesgo de aspiración; en cambio, en las pacientes con hipovolemia grave o hipotensión la técnica regional puede ser problemática [[K7 s. 1634–1635]]. Cuando se elige la anestesia general, <code>cuatro respiraciones máximas con oxígeno al 100%</code> mientras se conectan los monitores logran una desnitrogenación rápida y suficiente; en la paciente hipotensa/hipovolémica puede usarse <code>ketamina 1 mg/kg</code> en lugar de propofol y se mantiene el videolaringoscopio inmediatamente disponible [[K7 s. 1634]].</p>

  <table class="tablo kl18c-tablo">
    <thead>
      <tr>
        <th>Criterio de sufrimiento fetal (Tabla 41–5)</th>
        <th>Significado diagnóstico y limitación</th>
        <th>Efecto en la decisión anestésica</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>Patrón de FCF no tranquilizador</td>
        <td>Deceleraciones tardías repetidas, pérdida de la variabilidad latido a latido con deceleraciones tardías/profundas o frecuencia cardiaca sostenida <code>&lt;80 lpm</code> [[K7 s. 1635]]</td>
        <td>Como la tasa de falsos positivos es relativamente alta, la FCF debe reevaluarse en el quirófano [[K7 s. 1635]]</td>
      </tr>
      <tr>
        <td>pH del cuero cabelludo fetal y otros hallazgos</td>
        <td><code>pH &lt;7,20</code> del cuero cabelludo fetal, líquido amniótico teñido de meconio y restricción del crecimiento intrauterino [[K7 s. 1635]]</td>
        <td>La confirmación con pH del cuero cabelludo y pulsioximetría puede reducir la anestesia general urgente innecesaria; en una urgencia real se elige la ISR con 4 respiraciones máximas + ketamina/propofol [[K7 s. 1634–1635]]</td>
      </tr>
    </tbody>
  </table>

  ${sekil('kl18c_acil', 'Cesárea urgente: ¿urgencia real o hay tiempo adicional?', [
    'Urgencia real (hemorragia masiva, sufrimiento fetal grave, prolapso de cordón): en la hipovolemia grave, 4 respiraciones máximas con O2 al 100% + ketamina 1 mg/kg + ISR con succinilcolina.',
    'Si el tiempo lo permite (sospecha de falso positivo en la monitorización de la FCF / vía aérea difícil): tras confirmar la FCF en el quirófano, cloroprocaína al 3%, lidocaína al 2% alcalinizada o espinal.'
  ])}
</section>

<section class="wrap blk ders-sec" id="kl18c-p1">
  <h2>Part I · Práctica de MTF (verdadero–falso múltiple)</h2>
  <p class="intro">3 preguntas V/F de cinco ítems basadas en la anestesia para cesárea, el bloqueo neuroaxial hasta T4 y la vía aérea difícil obstétrica del Capítulo 41 de K7.</p>
  <div class="soru-kutu" data-viz="mtf" data-q="kl18c-1"></div>
  <div class="soru-kutu" data-viz="mtf" data-q="kl18c-2"></div>
  <div class="soru-kutu" data-viz="mtf" data-q="kl18c-3"></div>
</section>

<section class="wrap blk ders-sec" id="kl18c-p2">
  <h2>Part II · SOE 3 · Anestesia clínica</h2>
  <div class="card soe-soru">
    <p><strong>Escenario.</strong> Una gestante de 38 semanas, con IMC de 41 kg/m² y cuello corto, va a ser sometida a una cesárea no urgente por deceleraciones tardías fetales repetidas y líquido teñido de meconio. No tiene un catéter epidural funcional y en la valoración rápida se observan un Mallampati III y una mandíbula retraída. Al llegar al quirófano, la frecuencia cardiaca fetal medida es de 125 lpm, con variabilidad latido a latido presente.</p>
    <p><strong>Pregunta.</strong> ¿Cómo elegiría la técnica anestésica en esta paciente, qué preparativos especiales haría en la técnica elegida y cómo aplicaría el algoritmo si fuera imprescindible la anestesia general y fracasara la intubación?</p>
  </div>
  <h3>Esquema de respuesta</h3>
  <ol class="iskelet">
    <li><strong>Reevaluación de la urgencia y elección del método:</strong> la monitorización fetal en el quirófano, con una FCF de 125 lpm y la variabilidad conservada, indica que no es necesario un parto en cuestión de segundos («cesárea de emergencia»); en una vía aérea difícil prevista, como Mallampati III + obesidad, se prefiere la anestesia regional rápida (espinal o CSE) [[K7 s. 1630, 1634–1635]]. Aun así, se dejan preparados 30 mL de citrato sódico 0,3 M (+ ranitidina/metoclopramida si es necesario) y el videolaringoscopio [[K7 s. 1626, 1629–1630]].</li>
    <li><strong>Anestesia espinal en la gestante obesa y manejo del DUI:</strong> como la aguja estándar de 9 cm puede quedar corta, se usa una aguja espinal larga de 12–15,2 cm (p. ej., Sprotte 22G) o una aguja de punta de lápiz 25G a través de un introductor Quincke 20G de 6,3 cm; el dermatoma objetivo es T4 [[K7 s. 1626–1627]]. Tras la inyección se coloca una cuña bajo la cadera derecha (DUI), se administra O2 al 40–50% y se titula la dosis profiláctica de fenilefrina para que la presión arterial no se desvíe más de un 20% del valor basal [[K7 s. 1626]].</li>
    <li><strong>Preparación si hace falta anestesia general:</strong> se elevan los hombros con la posición en rampa para conseguir flexión cervical y extensión atlantooccipital; se dejan preparados el laringoscopio de mango corto, un tubo de repuesto de 6 mm con fiador, el videolaringoscopio, la ML/Fastrach y la VJTT [[K7 s. 1629–1630]].</li>
    <li><strong>Algoritmo de intubación fallida (Figura 41–3):</strong> se pide ayuda y se intenta ventilar con mascarilla o ML con presión cricoidea; si la ventilación es adecuada y no hay sufrimiento fetal, se despierta a la paciente y se realiza intubación despierta con fibrobroncoscopio o anestesia regional; si hay sufrimiento fetal, se inicia el parto con sevoflurano + oxígeno; si tampoco se logra ventilar con mascarilla/ML/Combitube/VJTT, se abre de inmediato una cricotiroidotomía o traqueostomía [[K7 s. 1631–1632]].</li>
  </ol>
  <div class="note"><b>Dibuje/Explique.</b> En el examen, resuma cómo la posición en rampa con los hombros elevados en la gestante obesa evita que el mango del laringoscopio choque con la mama, a diferencia del decúbito plano normal, y la distinción «sufrimiento fetal presente / ausente» de la Figura 41–3.</div>
  <div class="note plain"><b>Preguntas adicionales.</b> El examinador puede preguntar por qué el intervalo entre la incisión uterina y el parto debe mantenerse por debajo de 3 min con independencia del tipo de anestesia, o por el efecto adverso de herpes labial (3,5–30%) que puede observarse tras 5 mg de morfina epidural posoperatoria.</div>
</section>

<section class="wrap blk ders-sec" id="kl18c-ozet">
  <h2>Resumen</h2>
  <ul class="ozet">
    <li>En la cesárea, la anestesia regional (nivel sensitivo <code>T4</code>) es la primera opción porque reduce la aspiración, la exposición fetal a fármacos y las muertes por complicaciones de la vía aérea; con todas las técnicas, si el intervalo incisión uterina–parto es <code>&gt;3 min</code>, el Apgar y el pH disminuyen [[K7 s. 1624–1626]].</li>
    <li>En la espinal se elige lidocaína hiperbárica (<code>50–60 mg</code>) para <code>≤45 min</code> y bupivacaína (<code>10–15 mg</code>) + opioide para <code>&gt;45 min</code>; ante la hipotensión se usan el desplazamiento uterino a la izquierda y <code>fenilefrina</code> (menos acidosis fetal), y <code>5–10 mg de efedrina</code> si hay bradicardia [[K7 s. 1626–1627]].</li>
    <li>En la cesárea con anestesia epidural se administran <code>15–35 mL</code> fraccionados de <code>lidocaína al 2%</code> (+ bicarbonato 1 mEq/10 mL) o <code>cloroprocaína al 3%</code>; ante un bloqueo parcheado antes del parto pueden usarse <code>10–20 mg de ketamina + 1–2 mg de midazolam</code> o <code>N2O al 30%</code> [[K7 s. 1627–1628]].</li>
    <li>En la anestesia general son fundamentales <code>30 mL de citrato sódico 0,3 M</code>, ranitidina/metoclopramida en el alto riesgo, la elevación de los hombros (rampa) en la obesidad, evitar una PaCO2 <code>&lt;25 mm Hg</code> y el mantenimiento con volátil a CAM baja tras el parto [[K7 s. 1629–1633]].</li>
    <li>En la cesárea urgente se distinguen las verdaderas emergencias de aquellos en que la confirmación de la FCF en el quirófano permite una anestesia regional rápida; se usan 4 respiraciones máximas con O2 al 100% y, en la hipovolemia, <code>ketamina 1 mg/kg</code> [[K7 s. 1634–1635]].</li>
  </ul>
  <div data-viz="tamam" data-modul="klinik" data-bolum="18c"></div>
  <nav class="ders-gec" aria-label="Entre lecciones">
    <a href="#/dersler/klinik/18b">← Anterior: Analgesia neuroaxial en el parto: epidural, CSE y complicaciones</a>
    <a href="#/dersler/klinik/18d">Siguiente: Embarazo complicado: preeclampsia/HELLP, hemorragia anteparto–posparto y embolia de líquido amniótico →</a>
  </nav>
</section>
`,
  };

  function soru(no, kok, kaynak, onermeler) {
    return { no, kok, kaynak, kagit: 'Paper B · Anestesia clínica', onermeler };
  }

  VERI.sorular['kl18c-1'] = soru(
    1,
    '¿Cuáles de las siguientes afirmaciones sobre la anestesia regional, la farmacología y los umbrales de tiempo en la cesárea son correctas?',
    'K7 Capítulo 41 · Anestesia obstétrica',
    [
      {
        t: 'Como la efedrina causa menos acidosis neonatal que la fenilefrina, es la primera opción para tratar la hipotensión durante la cesárea, independientemente de la frecuencia cardiaca.',
        d: false,
        n: 'Falso. K7 señala que algunos estudios sugieren que la fenilefrina causa menos acidosis neonatal que la efedrina; la efedrina (5–10 mg IV) puede ser necesaria en la paciente hipotensa con frecuencia cardiaca baja [[K7 s. 1626]].'
      },
      {
        t: 'Para lograr una anestesia visceral adecuada en la cesárea, el bloqueo neuroaxial debe ascender hasta el dermatoma T4.',
        d: true,
        n: 'Verdadero. En la cirugía de cesárea se requiere el bloqueo de los dermatomas hasta T4 incluido [[K7 s. 1626]].'
      },
      {
        t: 'Independientemente del tipo de anestesia, los recién nacidos extraídos más de 3 min después de la incisión uterina tienen valores de Apgar y pH más bajos.',
        d: true,
        n: 'Verdadero. En la anestesia general, la depresión fetal es mínima cuando el intervalo inducción–parto es <10 min; pero un intervalo incisión uterina–parto >3 min reduce el Apgar y el pH con independencia de la técnica [[K7 s. 1626]].'
      },
      {
        t: 'En las gestantes normovolémicas, se ha demostrado de forma concluyente que la carga profiláctica sistemática de líquidos antes de la anestesia espinal previene la hipotensión.',
        d: false,
        n: 'Falso. Debe corregirse la hipovolemia existente; pero no se ha demostrado que la hidratación profiláctica en la paciente normovolémica reduzca la hipotensión neuroaxial [[K7 s. 1626]].'
      },
      {
        t: 'En la cesárea con anestesia espinal, si se prevé que la cirugía dure más de 45 min, debe elegirse bupivacaína hiperbárica 10–15 mg en lugar de lidocaína hiperbárica.',
        d: true,
        n: 'Verdadero. La lidocaína hiperbárica (50–60 mg) basta para procedimientos de 45 min o menos; en una cesárea que durará >45 min se prefieren 10–15 mg de bupivacaína [[K7 s. 1627]].'
      }
    ]
  );

  VERI.sorular['kl18c-2'] = soru(
    2,
    '¿Cuáles de las siguientes afirmaciones sobre las dosis adicionales epidurales en la cesárea, la técnica neuroaxial en la gestante obesa y la profilaxis de la aspiración son correctas?',
    'K7 Capítulo 41 · Anestesia obstétrica',
    [
      {
        t: 'Para aliviar el dolor por bloqueo epidural parcheado justo antes del parto, la primera opción es petidina o fentanilo IV a dosis altas.',
        d: false,
        n: 'Falso. El dolor por bloqueo parcheado antes del parto se trata con 10–20 mg de ketamina IV + 1–2 mg de midazolam o con óxido nitroso al 30%; los opioides IV se reservan para después del parto [[K7 s. 1628]].'
      },
      {
        t: 'La profilaxis con antiácido sin partículas solo se administra a las gestantes con factores adicionales de riesgo de aspiración; no es necesaria en el resto de las pacientes de cesárea.',
        d: false,
        n: 'Falso. A todas las pacientes se les administran 30 mL de citrato sódico 0,3 M 30–45 min antes de la inducción; las que tienen factores de riesgo adicionales reciben además ranitidina y/o metoclopramida por vía IV [[K7 s. 1629]].'
      },
      {
        t: 'Añadir 1 mEq de bicarbonato sódico por cada 10 mL a la solución epidural de lidocaína al 2% acelera el inicio del bloqueo al aumentar la base libre no ionizada.',
        d: true,
        n: 'Verdadero. Añadir 1 mEq de una solución de bicarbonato sódico al 7,5% o al 8,4% a 10 mL de lidocaína proporciona un inicio y una extensión más rápidos [[K7 s. 1628]].'
      },
      {
        t: 'Para facilitar la intubación en las gestantes obesas de cuello corto, la cabeza debe llevarse hacia atrás lo más posible sobre una superficie plana, sin apoyar los hombros.',
        d: false,
        n: 'Falso. El decúbito supino plano normal impide la extensión de la cabeza; la elevación de los hombros produce flexión cervical y extensión atlantooccipital y facilita la intubación [[K7 s. 1629–1630]].'
      },
      {
        t: 'Tras 5 mg de morfina epidural administrados al final de la cesárea para analgesia posoperatoria, puede aumentar la incidencia de herpes simple labial recurrente en los 2–5 días siguientes.',
        d: true,
        n: 'Verdadero. Tras la morfina epidural se ha descrito herpes simple labial recurrente en los días 2–5, con una frecuencia del 3,5–30% [[K7 s. 1628]].'
      }
    ]
  );

  VERI.sorular['kl18c-3'] = soru(
    3,
    '¿Cuáles de las siguientes afirmaciones sobre la anestesia general en la cesárea, el algoritmo de intubación fallida y la cesárea urgente son correctas?',
    'K7 Capítulo 41 · Anestesia obstétrica',
    [
      {
        t: 'En la cesárea con anestesia general, para corregir la acidosis fetal debe reducirse la PaCO2 materna por debajo de 25 mm Hg.',
        d: false,
        n: 'Falso. Debe evitarse la hiperventilación excesiva (PaCO2 <25 mm Hg) porque puede reducir el flujo sanguíneo uterino y se asocia a acidosis fetal [[K7 s. 1633]].'
      },
      {
        t: 'Si la intubación fracasa en ausencia de sufrimiento fetal pero la ventilación con mascarilla facial o ML con presión cricoidea es adecuada, debe despertarse a la paciente.',
        d: true,
        n: 'Verdadero. Si no hay sufrimiento fetal se despierta a la paciente y se planifica intubación despierta o anestesia regional; si lo hay, se mantiene la ventilación y se procede al parto [[K7 s. 1631–1632]].'
      },
      {
        t: 'En las gestantes que reciben sulfato de magnesio, el efecto de los relajantes musculares de acción intermedia, como cisatracurio, vecuronio o rocuronio, se acorta de forma notable.',
        d: false,
        n: 'Falso. En las pacientes que reciben sulfato de magnesio el bloqueo neuromuscular no despolarizante puede prolongarse [[K7 s. 1633]].'
      },
      {
        t: 'En la cesárea electiva con bajo riesgo de hemorragia posparto, una pauta basada en la evidencia consiste en administrar tras el parto un bolo IV lento de 0,3–1 UI de oxitocina en 1 min y continuar con una infusión de 5–10 UI/h durante 4 h.',
        d: true,
        n: 'Verdadero. K7 recomienda esta pauta de oxitocina para las cesáreas electivas con bajo riesgo de hemorragia posparto; si persiste la atonía se suspende el halogenado y se añade un uterotónico [[K7 s. 1633–1634]].'
      },
      {
        t: 'En la anestesia general urgente, cuatro respiraciones máximas con oxígeno al 100% mientras se conectan los monitores pueden lograr una desnitrogenación rápida y suficiente.',
        d: true,
        n: 'Verdadero. En la urgencia, 4 respiraciones máximas de oxígeno al 100% bastan para la desnitrogenación, y en la paciente hipotensa/hipovolémica se usa ketamina 1 mg/kg en lugar de propofol [[K7 s. 1634]].'
      }
    ]
  );
})();
