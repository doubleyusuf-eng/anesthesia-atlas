(function () {
  'use strict';

  VERI.sorular = VERI.sorular || {};

  function sekil(id, baslik, ekstra) {
    const ic = Array.isArray(ekstra)
      ? `<p class="viz-alt-metin">${baslik}:</p><ul>${ekstra.map((m) => `<li>${m}</li>`).join('')}</ul>`
      : `<p class="viz-alt-metin">${ekstra || baslik}</p>`;
    return `<div class="viz"><div class="viz-baslik">${baslik}</div><div data-viz="${id}">${ic}</div><p class="viz-cap" aria-live="polite"></p></div>`;
  }

  SAYFALAR['dersler/klinik/18b'] = {
    grup: 'dersler',
    eyebrow: 'Anestesia clínica · Capítulo 18 · Lección 18b',
    baslik: 'Analgesia neuroaxial en el parto: epidural, CSE y complicaciones',
    lede: 'Bloqueo sensitivo según los periodos del parto, opioides espinales solos, técnica epidural lumbar, protocolo de activación, manejo de las complicaciones y abordajes de CSE/EPD.',
    html: `
<nav class="wrap ders-nav" aria-label="En esta lección">
  <a href="#/dersler/klinik/18b" data-scroll="kl18b-yolak">Bloqueos nerviosos y periodos</a>
  <a href="#/dersler/klinik/18b" data-scroll="kl18b-opioid">Opioides y contraindicaciones</a>
  <a href="#/dersler/klinik/18b" data-scroll="kl18b-teknik">Técnica epidural y catéter</a>
  <a href="#/dersler/klinik/18b" data-scroll="kl18b-aktivasyon">Activación y dosis de prueba</a>
  <a href="#/dersler/klinik/18b" data-scroll="kl18b-komplikasyon">Manejo de complicaciones</a>
  <a href="#/dersler/klinik/18b" data-scroll="kl18b-kse">CSE, EPD y AG urgente</a>
  <a href="#/dersler/klinik/18b" data-scroll="kl18b-p1">Part I</a>
  <a href="#/dersler/klinik/18b" data-scroll="kl18b-p2">Part II</a>
  <a href="#/dersler/klinik/18b" data-scroll="kl18b-ozet">Resumen</a>
</nav>

<section class="wrap blk ders-sec" id="kl18b-yolak">
  <h2>Vías del dolor y nivel de bloqueo según los periodos del parto</h2>
  <p class="intro">En la analgesia del parto, el bloqueo sensitivo que se busca varía según el periodo del parto. Al pasar al segundo periodo se mantiene la analgesia lograda en el primero y el bloqueo se amplía a los dermatomas sacros, de modo que abarque también el periné [[K7 s. 1612, 1618]].</p>

  <p>Hoy, las técnicas epidural e intratecal, solas o combinadas, son las más elegidas, porque ofrecen una analgesia excelente y permiten que la madre permanezca despierta y colaboradora durante el trabajo de parto y el parto [[K7 s. 1609]]. Para la fisiología básica del embarazo y la farmacología de los uterotónicos, consulte las lecciones <a href="#/dersler/fizyoloji/82">Fisiología 82</a> y <a href="#/dersler/farmakoloji/26b">Farmacología 26b</a>.</p>

  <p>El bloqueo pudendo y el paracervical se trataron en la lección anterior: <a href="#/dersler/klinik/18a">18a</a>.</p>

  <p>Las inyecciones caudales obstétricas se han abandonado en gran medida por ser menos versátiles que la epidural lumbar [[K7 s. 1612]]. Aunque son eficaces para la anestesia perineal, requieren un gran volumen de anestésico local para bloquear los dermatomas lumbares altos y torácicos bajos [[K7 s. 1612]]. Además, se han asociado con parálisis precoz de los músculos pélvicos, que puede alterar la rotación normal de la cabeza fetal, y con un riesgo, aunque pequeño, de punción fetal accidental [[K7 s. 1612]].</p>

  <div class="card">
    <p><strong>Objetivos del bloqueo neural y elección del método según los periodos del parto:</strong></p>
    <ul>
      <li><strong>Analgesia del primer periodo (T10–L1):</strong> Para aliviar el dolor visceral de la dilatación cervical y de las contracciones uterinas se necesita un bloqueo neural a nivel sensitivo <code>T10–L1</code> [[K7 s. 1612]].</li>
      <li><strong>Analgesia del segundo periodo (T10–S4):</strong> Como en el segundo periodo se suma la distensión perineal, el control del dolor debe abarcar los dermatomas <code>T10–S4</code> [[K7 s. 1612]].</li>
      <li><strong>Técnicas más eficaces:</strong> Los bolos epidurales intermitentes programados (PIEB) y la analgesia epidural continua son los métodos más eficaces contra el dolor del parto; además de aliviar el primer periodo, pueden usarse, si es necesario, para la anestesia del parto vaginal o de la cesárea posteriores [[K7 s. 1612]].</li>
      <li><strong>Gestantes que consultan tarde:</strong> Si el alivio del dolor se inicia justo antes del parto vaginal (en el segundo periodo), puede ser adecuada la analgesia epidural de dosis única, espinal o combinada espinal–epidural (CSE) [[K7 s. 1612]].</li>
    </ul>
  </div>

  ${sekil('kl18b_sinir', 'Niveles de entrada espinal del dolor del parto: periodo 1, periodo 2 y bloqueo caudal', [
    'En el primer periodo, para el dolor causado por las contracciones uterinas y la dilatación cervical basta un bloqueo sensitivo a nivel T10–L1. La analgesia epidural continua iniciada en este periodo también puede usarse para el parto vaginal [[K7 s. 1612]].',
    'En el segundo periodo, cuando se distiende el periné, el límite inferior del bloqueo sensitivo debe llegar a S4. Si la gestante tiene catéter epidural, se la coloca semisentada o sentada antes de la dosis adicional [[K7 s. 1612, 1618–1619]].',
    'El bloqueo caudal proporciona analgesia en el periné. Para alcanzar los dermatomas lumbares altos y torácicos bajos se necesita un volumen elevado. La parálisis precoz de los músculos pélvicos puede impedir la rotación normal de la cabeza fetal [[K7 s. 1612]].'
  ])}
</section>

<section class="wrap blk ders-sec" id="kl18b-opioid">
  <h2>Opioides espinales, sinergia con el anestésico local y contraindicaciones</h2>
  <p class="intro">Los opioides espinales o los anestésicos locales pueden proporcionar analgesia por sí solos; sin embargo, las técnicas que combinan ambos reducen las dosis necesarias gracias a la sinergia y ofrecen un control del dolor más seguro y satisfactorio en la mayoría de las gestantes.</p>

  <p>La sinergia entre los opioides y los anestésicos locales, debida a sus distintos mecanismos de acción, reduce tanto las dosis de los fármacos como los efectos adversos maternos, y además no causa una depresión neonatal notable [[K7 s. 1609–1610]]. En cambio, cuando los opioides se administran solos, en inyección intratecal única o en bolos intermitentes por catéter epidural/intratecal, el trabajo de parto requiere dosis relativamente altas [[K7 s. 1610]]. Por ejemplo, en el dolor del parto la <code>DE50</code> es de <code>124 mcg</code> para el fentanilo epidural y de <code>21 mcg</code> para el sufentanilo epidural [[K7 s. 1610]]. Las dosis altas de opioides aumentan el riesgo de efectos adversos, sobre todo de depresión respiratoria, así como de prurito, náuseas, vómitos y sedación; estos efectos pueden aliviarse con dosis bajas de naloxona intravenosa (<code>0,1–0,2 mg/h</code>) [[K7 s. 1610]].</p>

  <p>Las técnicas con opioides solos son más valiosas en pacientes de alto riesgo que no toleran la simpatectomía funcional que produce la anestesia espinal o epidural [[K7 s. 1610]]. Este grupo incluye a gestantes con hipovolemia o enfermedad cardiovascular grave, como estenosis aórtica moderada–grave, tetralogía de Fallot, síndrome de Eisenmenger o hipertensión pulmonar [[K7 s. 1610]]. Salvo la petidina, que tiene propiedades de anestésico local, los opioides espinales solos no producen bloqueo motor ni simpatectomía y conservan la capacidad de pujar de la mujer [[K7 s. 1610]]. En cambio, sus principales desventajas son que la analgesia puede ser insuficiente y que no se logra la relajación perineal [[K7 s. 1610]].</p>

  <table class="tablo kl18b-tablo">
    <thead>
      <tr>
        <th>Vía y fármaco</th>
        <th>Dosis, inicio y duración</th>
        <th>Efecto clínico y advertencias</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>Morfina intratecal (dosis única)</td>
        <td><code>0,1–0,3 mg</code> · Inicio <code>45–60 min</code> · Duración <code>4–6 h</code></td>
        <td>Proporciona analgesia prolongada en el primer periodo; sin embargo, su inicio es lento y puede no bastar en muchas gestantes; como las dosis mayores aumentan los efectos adversos, la morfina se usa rara vez sola [[K7 s. 1611]]</td>
      </tr>
      <tr>
        <td>Pauta combinada intratecal</td>
        <td>Morfina <code>0,1–0,25 mg</code> + fentanilo <code>12,5 mcg</code> o sufentanilo <code>5 mcg</code> · Inicio <code>5 min</code></td>
        <td>Añadir un opioide lipofílico hace que la analgesia comience mucho antes (5 min); las antiguas notificaciones de bradicardia fetal tras el sufentanilo no se han confirmado en estudios posteriores [[K7 s. 1611]]</td>
      </tr>
      <tr>
        <td>Catéter intratecal (intermitente)</td>
        <td>Petidina <code>10–15 mg</code>, fentanilo <code>12,5–25 mcg</code> o sufentanilo <code>3–10 mcg</code></td>
        <td>Proporciona una analgesia intermitente adecuada durante el trabajo de parto; la hipotensión que puede aparecer tras un opioide intratecal puede deberse a la analgesia y a la caída de las catecolaminas circulantes [[K7 s. 1611]]</td>
      </tr>
      <tr>
        <td>Morfina epidural (dosis única)</td>
        <td>Morfina <code>≥7,5 mg</code> · Inicio <code>30–60 min</code> · Duración <code>12–24 h</code></td>
        <td>No se recomienda porque la analgesia solo es suficiente al inicio del primer periodo y aumenta el riesgo de depresión respiratoria tardía, que puede durar hasta 12–24 horas [[K7 s. 1611]]</td>
      </tr>
      <tr>
        <td>Opioides lipofílicos epidurales</td>
        <td>Petidina <code>50–100 mg</code> (<code>1–3 h</code>); fentanilo <code>50–150 mcg</code> o sufentanilo <code>10–20 mcg</code> (<code>5–10 min</code>; <code>1–2 h</code>)</td>
        <td>El fentanilo y el sufentanilo dan analgesia en 5–10 minutos con pocos efectos adversos; aunque los opioides epidurales de dosis única no parecen causar depresión neonatal notable, hay que ser prudente con las dosis repetidas [[K7 s. 1611]]</td>
      </tr>
      <tr>
        <td>Pauta combinada epidural</td>
        <td>Morfina <code>2,5 mg</code> + fentanilo <code>25–50 mcg</code> o sufentanilo <code>7,5–10 mcg</code> · Duración <code>4–5 h</code></td>
        <td>Proporciona una analgesia de inicio más rápido y prolongada, con menos efectos adversos que la morfina sola a dosis altas [[K7 s. 1611]]</td>
      </tr>
    </tbody>
  </table>

  <div class="card">
    <p><strong>Contraindicaciones de la anestesia regional, intervalos de anticoagulantes y preparación obligatoria para la reanimación:</strong></p>
    <ul>
      <li><strong>Contraindicaciones absolutas:</strong> La negativa de la paciente, la infección en el lugar de inyección, la coagulopatía, la hipovolemia marcada y la alergia verdadera al anestésico local elegido son impedimentos absolutos para el bloqueo regional; además, la falta de colaboración de la paciente puede impedir una realización correcta [[K7 s. 1612]].</li>
      <li><strong>Anticoagulación y hemostasia:</strong> La anticoagulación completa aumenta de forma notable el riesgo del bloqueo neuroaxial; como regla general, no debe realizarse anestesia regional en las <code>4–6 horas</code> posteriores a la heparina no fraccionada subcutánea ni en las <code>10–12 horas</code> posteriores a la heparina de bajo peso molecular (HBPM) [[K7 s. 1612]]. La trombocitopenia y el uso simultáneo de antiagregantes plaquetarios también elevan el riesgo de hematoma espinal [[K7 s. 1612]].</li>
      <li><strong>Parto vaginal tras cesárea (PVTC):</strong> No es una contraindicación para la analgesia regional durante el trabajo de parto [[K7 s. 1612]]. El temor de que la epidural enmascare el dolor de la rotura uterina no es motivo suficiente por sí solo, porque incluso sin analgesia no todas las dehiscencias causan dolor, y los cambios del tono uterino y del patrón de contracciones pueden ser indicadores más fiables de rotura [[K7 s. 1612]].</li>
      <li><strong>Material y monitores de reanimación obligatorios:</strong> Al realizar cualquier bloqueo regional deben estar al alcance inmediato oxígeno, aspiración, mascarilla de ventilación con dispositivo de presión positiva, laringoscopio y palas que funcionen, tubos endotraqueales de <code>6 o 6,5 mm</code>, cánulas orales/nasales, líquidos IV, efedrina, atropina, propofol y succinilcolina (suxametonio) [[K7 s. 1612–1613]]. La monitorización de la presión arterial y de la frecuencia cardiaca es obligatoria; el pulsioxímetro y el capnógrafo deben estar listos de inmediato, y para la vía aérea difícil debe disponerse de un videolaringoscopio o de una mascarilla laríngea que permita la intubación [[K7 s. 1613]].</li>
    </ul>
  </div>

  ${sekil('kl18b_opioid', 'Cronograma de inicio–duración de los opioides espinales e intervalo de espera tras la heparina', [
    'Los opioides espinales solos proporcionan analgesia en gestantes de alto riesgo cardiaco sin producir bloqueo simpático ni motor.',
    'El tiempo de inicio de la analgesia con morfina intratecal (45–60 min) se reduce a 5 minutos al añadir 12,5 mcg de fentanilo o 5 mcg de sufentanilo.',
    'La morfina epidural ≥7,5 mg no se recomienda por el riesgo de depresión respiratoria tardía, que puede durar 12–24 horas.',
    'El bloqueo se retrasa 4–6 horas tras la HNF SC y 10–12 horas tras la HBPM; el PVTC no es una contraindicación.'
  ])}
</section>

<section class="wrap blk ders-sec" id="kl18b-teknik">
  <h2>Analgesia epidural lumbar: momento, técnica y elección del catéter</h2>
  <p class="intro">Cuando se usan mezclas diluidas de anestésico local y opioide, la analgesia epidural iniciada al principio del trabajo de parto no lo ralentiza y permite evitar la anestesia general en una posible cesárea urgente.</p>

  <p>Tras la valoración del obstetra, la analgesia epidural puede iniciarse al principio del trabajo de parto [[K7 s. 1613]]. Con mezclas diluidas de anestésico local y opioide, la analgesia epidural no aumenta la tasa de partos operatorios (por ejemplo, con fórceps), no eleva la necesidad de oxitocina, no incrementa la tasa de cesáreas y su efecto sobre la progresión del parto, si existe, es mínimo [[K7 s. 1613]]. Los informes recientes que relacionan la analgesia epidural con los trastornos del espectro autista son engañosos, porque no tienen en cuenta otros factores de riesgo intraparto que pueden influir en la duración del trabajo de parto y en el desarrollo del niño [[K7 s. 1613]]. Colocar el catéter cuando la paciente aún sufre menos dolor facilita una posición adecuada y, si surge una cesárea urgente, permite evitar la anestesia general gracias a un catéter funcional ya disponible [[K7 s. 1613]].</p>

  <p>Durante el procedimiento, la paciente puede colocarse en decúbito lateral o sentada [[K7 s. 1613]]. La posición sentada suele facilitar la identificación de la línea media y de las estructuras de la columna, sobre todo en pacientes obesas; además, favorece la extensión sacra de las dosis epidurales administradas para el parto vaginal en el segundo periodo [[K7 s. 1613]]. Como localizar el espacio epidural puede ser difícil incluso en manos expertas, la incidencia de punción dural accidental («punción húmeda») en pacientes obstétricas es del <code>0,25–9%</code> según la experiencia del clínico [[K7 s. 1613]]. Para la anatomía ligamentosa y del canal de la columna lumbar, consulte las lecciones <a href="#/dersler/anatomi/03a">Anatomía 03a</a> y <a href="#/dersler/anatomi/03b">03b</a>.</p>

  <p>La mayoría de los clínicos adopta el abordaje por la línea media y pocos prefieren el paramediano [[K7 s. 1614]]. En la gestante, la profundidad media del espacio epidural lumbar desde la piel es de <code>6 cm</code>; el espacio <code>L3–4</code> o <code>L4–5</code> suele ser el nivel de entrada más adecuado para lograr el bloqueo neural <code>T10–S5</code> [[K7 s. 1614]]. Para reconocer la pérdida de resistencia (PDR) durante el avance de la aguja se usan dos métodos distintos y, cuando es necesario, la guía ecográfica [[K7 s. 1614–1615]]:</p>

  <div class="card">
    <p><strong>Técnicas de pérdida de resistencia, guía ecográfica y manejo de la punción húmeda:</strong></p>
    <ul>
      <li><strong>Técnica de presión continua con una mano:</strong> La mayoría de los anestesiólogos avanza la aguja epidural con la mano izquierda apoyada en la espalda de la paciente mientras ejerce presión continua sobre el émbolo de una jeringa de vidrio llena de suero fisiológico estéril; muchos añaden al suero una pequeña burbuja de aire compresible y dan breves golpes al émbolo para asegurarse de que se desliza libremente sin pegarse al cuerpo de la jeringa [[K7 s. 1613–1615]].</li>
      <li><strong>Técnica de presión intermitente a dos manos (aguja con alas de Weiss):</strong> Algunos clínicos sujetan con ambas manos las alas de la aguja epidural de Weiss y la avanzan <code>2–3 mm</code> cada vez [[K7 s. 1614–1615]]. Durante estos avances se percibe la resistencia que encuentra la aguja mediante la retroalimentación táctil y, entre un paso y otro, se presiona brevemente de forma intermitente el émbolo de la jeringa de PDR llena de aire, con lo que se distinguen con más precisión las distintas densidades de los tejidos [[K7 s. 1614–1615]].</li>
      <li><strong>Límite del volumen de aire:</strong> Cuando se usa aire para detectar la pérdida de resistencia, debe limitarse el volumen inyectado; la administración de grandes volúmenes de aire en el espacio epidural, como <code>&gt;2–3 mL</code>, se ha asociado con analgesia parcheada o unilateral y con cefalea [[K7 s. 1614]].</li>
      <li><strong>Guía ecográfica:</strong> La guía ecográfica recomendada para ayudar a colocar el catéter epidural permite al operador predecir la profundidad del espacio epidural y determinar el ángulo de inserción de la aguja más adecuado [[K7 s. 1614]]. Su utilidad es mayor en pacientes obesas, en las que es difícil reconocer las referencias anatómicas; sin embargo, la adoptan pocos clínicos por depender mucho del usuario [[K7 s. 1614]].</li>
      <li><strong>Opciones ante una punción dural accidental (punción húmeda):</strong> (1) El catéter epidural puede avanzarse al espacio subaracnoideo y usarse para analgesia y anestesia espinal continua (la pauta típica es una infusión de <code>bupivacaína al 0,0625–0,125% + 2–3 mcg/mL de fentanilo</code> iniciada a <code>1–3 mL/h</code>); o (2) se retira por completo la aguja y se intenta de nuevo la colocación epidural en otro nivel espinal [[K7 s. 1615–1616]].</li>
    </ul>
  </div>

  <table class="tablo kl18b-tablo">
    <thead>
      <tr>
        <th>Parámetro del catéter</th>
        <th>Elección y medida recomendada</th>
        <th>Fundamento fisiológico y técnico</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>Diseño de los orificios</td>
        <td>Catéter multiorificio</td>
        <td>Produce menos bloqueo unilateral que el catéter uniorificio y reduce mucho la incidencia de aspiración falsamente negativa al valorar la colocación intravascular o intratecal [[K7 s. 1616]]</td>
      </tr>
      <tr>
        <td>Longitud dentro del espacio epidural</td>
        <td>Multiorificio <code>4–6 cm</code>; uniorificio <code>3–5 cm</code></td>
        <td>Longitudes cortas, como <code>&lt;5 cm</code>, pueden hacer que el catéter salga del espacio epidural con los movimientos de flexión/extensión de la columna en pacientes obesas; una colocación más larga de lo necesario aumenta el riesgo de analgesia unilateral, de entrada en una vena epidural o de nudos en el catéter [[K7 s. 1616]]</td>
      </tr>
      <tr>
        <td>Cuerpo y estructura de la punta</td>
        <td>Catéter reforzado con alambre en espiral, punta en resorte/espiral sin estilete</td>
        <td>El cuerpo reforzado con alambre en espiral resiste muy bien el acodamiento; la punta en espiral o en resorte, sobre todo cuando se usa sin estilete, se asocia con parestesias menos frecuentes y más leves [[K7 s. 1616]]</td>
      </tr>
    </tbody>
  </table>

  ${sekil('kl18b_epidural', 'Capas, aguja epidural y posición del catéter en la colocación epidural lumbar del adulto')}
  ${sekil('kl18b_lor', 'Técnicas de pérdida de resistencia: presión continua y avance intermitente con alas de Weiss', 'A la izquierda, la mano apoyada en la espalda y presión continua con suero; a la derecha, avance a dos manos en pasos de 2–3 mm con las alas de Weiss. [[K7 s. 1613–1615]]')}
</section>

<section class="wrap blk ders-sec" id="kl18b-aktivasyon">
  <h2>Elección de la solución, activación epidural en los periodos 1–2 y dosis de prueba</h2>
  <p class="intro">La sinergia entre anestésico local y opioide proporciona una analgesia potente con mezclas muy diluidas que conservan la fuerza motora; sin embargo, como la aspiración negativa no descarta una colocación errónea, cada dosis debe administrarse despacio y de forma fraccionada, como una dosis de prueba.</p>

  <p>Añadir un opioide a las soluciones de anestésico local para la anestesia epidural ha cambiado radicalmente la práctica obstétrica [[K7 s. 1616]]. Los opioides actúan sobre los receptores opioides espinales y los anestésicos locales sobre los axones neuronales, con lo que se crea sinergia; así se logra una analgesia excelente con concentraciones muy bajas de ambos fármacos, y disminuyen la hipotensión y la toxicidad farmacológica [[K7 s. 1616]]. Si no se añade opioide, las concentraciones más altas necesarias para una analgesia suficiente, como <code>bupivacaína al 0,25%</code> o <code>ropivacaína al 0,2%</code>, pueden alterar la capacidad de la paciente de pujar con eficacia a medida que avanza el trabajo de parto [[K7 s. 1616]].</p>

  <p>La mezcla más habitual en la analgesia del parto combina bupivacaína o ropivacaína a concentraciones de <code>0,0625–0,125%</code> con <code>2–3 mcg/mL de fentanilo</code> o <code>0,3–0,5 mcg/mL de sufentanilo</code>; como regla general, cuanto menor es la concentración del anestésico local, mayor es la concentración de opioide necesaria [[K7 s. 1616]]. Las soluciones muy diluidas al <code>0,0625%</code> suelen no producir bloqueo motor y permiten que algunas gestantes seleccionadas caminen (epidural «ambulatoria» o «móvil») [[K7 s. 1617]]. La bupivacaína es popular por su larga duración de acción; la ropivacaína puede preferirse por su menor potencial de cardiotoxicidad, aunque a dosis equianalgésicas ambas producen un bloqueo motor similar [[K7 s. 1617]]. El uso de adrenalina fuera de la dosis de prueba (a diluciones muy altas como <code>1:800 000</code> o <code>1:400 000</code>) es controvertido por el temor a que ralentice el parto, aunque los estudios comparativos no han mostrado diferencias en las puntuaciones de Apgar neonatales, en el equilibrio ácido–base ni en las evaluaciones neuroconductuales [[K7 s. 1617]].</p>

  <p>Las primeras inyecciones epidurales pueden hacerse a través de la aguja (para facilitar el paso del catéter) o después de colocar el catéter (para comprobar que funciona bien) [[K7 s. 1617]]. La secuencia recomendada para la activación y la extensión del bloqueo en el segundo periodo se resume a continuación [[K7 s. 1617–1619]]:</p>

  <div class="card">
    <p><strong>Protocolo de activación epidural en el primer y el segundo periodo:</strong></p>
    <ol>
      <li><strong>Dosis de prueba (entre contracciones):</strong> Para comprobar si la aguja o el catéter están en el espacio subaracnoideo o en un vaso se administran <code>3 mL de anestésico local con adrenalina 1:200 000</code> [[K7 s. 1617]]. Muchos clínicos usan <code>lidocaína al 1,5%</code> porque causa menos toxicidad en la inyección intravascular accidental y un inicio más rápido del bloqueo espinal en la inyección intratecal accidental; la dosis de prueba se administra entre contracciones para que su efecto no se confunda con la taquicardia causada por las contracciones dolorosas [[K7 s. 1617]].</li>
      <li><strong>Bolo inicial del primer periodo:</strong> Si a los <code>5 minutos</code> no hay signos de inyección intravascular ni intratecal, con la paciente en decúbito supino y el útero desplazado a la izquierda, se administra en incrementos de <code>5 mL</code>, esperando <code>1–2 minutos</code> entre dosis, un total de <code>10 mL</code> de mezcla (<code>ropivacaína al 0,1–0,2%</code> o <code>bupivacaína al 0,0625–0,125%</code> + <code>50–100 mcg de fentanilo</code> o <code>10–20 mcg de sufentanilo</code>) hasta alcanzar el nivel sensitivo <code>T10–L1</code> [[K7 s. 1617–1618]].</li>
      <li><strong>Vigilancia tras la activación:</strong> Las constantes vitales se valoran con frecuencia durante <code>20–30 minutos</code> o hasta que la paciente esté estable; debe usarse la pulsioximetría y, si hay un descenso importante de la presión arterial o de la SpO2, se inicia la administración de oxígeno con mascarilla facial [[K7 s. 1618]].</li>
      <li><strong>Métodos de mantenimiento:</strong> Cuando reaparece el dolor, pueden repetirse los pasos anteriores de bolo y vigilancia; como alternativa, puede aplicarse una infusión continua (anestésico local al <code>0,0625–0,125%</code> + <code>1–5 mcg/mL de fentanilo</code> o <code>0,2–0,5 mcg/mL de sufentanilo</code>; inicio <code>10 mL/h</code>, intervalo <code>5–15 mL/h</code>), la analgesia epidural controlada por la paciente (PCEA: bolo típico de <code>5 mL</code>, intervalo de bloqueo de <code>5–10 min</code>, ritmo basal de <code>0–12 mL/h</code>, límite de <code>15–25 mL</code> en 1 h; puede reducir el consumo total de fármacos y aumentar la satisfacción) o el bolo intermitente programado (PIEB: por ejemplo, sin infusión basal, <code>6 mL de bupivacaína al 0,0625%</code> cada 30 min, que puede aumentar la satisfacción respecto a la infusión basal) [[K7 s. 1618]].</li>
      <li><strong>Extensión del bloqueo en el segundo periodo (S2–4):</strong> Si no hay catéter previo, la paciente se sienta; si el catéter ya está colocado, se la coloca semisentada o sentada; entre contracciones se administra una dosis de prueba de <code>3 mL</code> y, tras <code>5 min</code> de observación, <code>10–15 mL</code> más de mezcla a un ritmo de como máximo <code>5 mL</code> cada <code>1–2 min</code>; después, en decúbito supino + desplazamiento uterino a la izquierda, se vigilan las constantes cada <code>1–2 min</code> durante los primeros 15 min y luego cada <code>5 min</code> [[K7 s. 1618–1619]].</li>
    </ol>
  </div>

  <p>Durante la infusión continua, la pérdida de una analgesia eficaz puede indicar que el catéter epidural ha migrado a un vaso sanguíneo; como los signos evidentes de toxicidad sistémica pueden no haber aparecido todavía, se requiere un alto grado de sospecha [[K7 s. 1618]]. El paso del catéter a través de la duramadre por erosión se manifiesta con un bloqueo motor de progresión lenta en las extremidades inferiores y con un nivel sensitivo ascendente [[K7 s. 1618]]. Aunque no se obtenga sangre ni LCR al aspirar, la tasa de colocación intravascular accidental es del <code>5–15%</code> y la de colocación intratecal del <code>0,5–2,5%</code>; como incluso un catéter bien colocado puede penetrar después por erosión en un vaso o atravesar la duramadre, <strong>cada dosis administrada por el catéter</strong> debe considerarse una dosis de prueba [[K7 s. 1619]].</p>

  <p>Las dosis de prueba para descartar la colocación intratecal, de <code>45–60 mg de lidocaína</code>, <code>7,5–10 mg de bupivacaína</code>, <code>6–8 mg de ropivacaína</code> o <code>100 mg de cloroprocaína</code>, producen signos de bloqueo sensitivo en <code>2–3 min</code> y de bloqueo motor en <code>3–5 min</code> si la inyección es intratecal [[K7 s. 1619]]. En pacientes que no toman antagonistas betaadrenérgicos, la inyección intravascular de una dosis de prueba con <code>15–20 mcg de adrenalina</code> aumenta de forma constante la frecuencia cardiaca en <code>20–30 lpm</code> en <code>30–60 s</code>; sin embargo, en las gestantes los cambios espontáneos de la frecuencia cardiaca causados por las contracciones hacen que esta respuesta no siempre sea fiable [[K7 s. 1619]]. Por ello, preguntar por los síntomas precoces de toxicidad del SNC, como acúfenos, mareo, entumecimiento perioral y sabor metálico, e inyectar despacio las soluciones diluidas en dosis de como máximo <code>5 mL</code> cada vez puede facilitar la detección antes de complicaciones catastróficas [[K7 s. 1619–1620]].</p>

  ${sekil('kl18b_aktivasyon', 'Cambios de la frecuencia cardiaca y aparición de bloqueo tras la dosis de prueba; volumen–tiempo en las pautas de mantenimiento', [
    'La dosis de prueba de 3 mL de lidocaína al 1,5% + adrenalina 1:200 000 se administra entre contracciones para distinguir su efecto de la taquicardia causada por el dolor.',
    'Tras 5 min de observación de seguridad, se hace una carga fraccionada de 5+5 mL para T10–L1 y se vigila de cerca durante 20–30 min.',
    'La PCEA puede reducir el consumo total de fármacos y los PIEB pueden aumentar la satisfacción; la pérdida de analgesia sugiere migración intravascular y el bloqueo motor creciente, erosión de la duramadre.',
    'Como a pesar de una aspiración negativa puede haber colocación intravascular (5–15%) e intratecal (0,5–2,5%), cada dosis se administra en incrementos de ≤5 mL.'
  ])}
</section>

<section class="wrap blk ders-sec" id="kl18b-komplikasyon">
  <h2>Manejo de las complicaciones neuroaxiales</h2>
  <p class="intro">La hipotensión, la toxicidad por anestésico local intravascular, el bloqueo espinal alto o subdural accidental y la cefalea pospunción dural requieren un reconocimiento precoz y protocolos de urgencia específicos.</p>

  <p>La <strong>hipotensión</strong> se define generalmente como un descenso de la presión arterial sistólica basal <code>&gt;20%</code> o una presión arterial sistólica <code>&lt;100 mm Hg</code> [[K7 s. 1620]]. Se debe sobre todo a la reducción del tono simpático y la agravan notablemente la compresión aortocava y las posiciones erguidas o semierguidas [[K7 s. 1620]]. En el tratamiento se aplican bolos IV de <code>fenilefrina (40–120 mcg)</code>, oxígeno suplementario, desplazamiento del útero a la izquierda y un bolo de líquidos IV [[K7 s. 1620]]. Aunque administrar sistemáticamente un bolo de cristaloides antes de inyectar fármacos por el catéter epidural no previene la hipotensión, es importante mantener una hidratación intravenosa adecuada en la gestante [[K7 s. 1620]]. El uso de la posición de cabeza abajo (Trendelenburg) es controvertido por sus posibles efectos perjudiciales sobre el intercambio gaseoso pulmonar [[K7 s. 1620]].</p>

  <p>La <strong>inyección intravascular</strong> puede detectarse pronto, antes de que ocurra una catástrofe, si se usan dosis pequeñas y repetidas en vez de un único bolo grande [[K7 s. 1620]]. A dosis tóxicas, la inyección intravascular de lidocaína o cloroprocaína suele manifestarse con convulsiones; <code>20–50 mg de propofol IV</code> terminan la actividad convulsiva y, aunque es fundamental mantener la vía aérea permeable y una oxigenación adecuada, rara vez se necesitan succinilcolina (suxametonio) e intubación endotraqueal [[K7 s. 1620]]. En cambio, la inyección intravascular de bupivacaína puede causar convulsiones junto con un colapso cardiovascular de rápida instauración [[K7 s. 1620]]. En ese caso la reanimación cardiaca es extremadamente difícil y la acidosis y la hipoxia aumentan aún más la resistencia; para revertir la cardiotoxicidad de la bupivacaína es eficaz la infusión de <code>Intralipid al 20%</code> iniciada de inmediato junto con dosis graduales de adrenalina, y el fármaco de elección para las arritmias ventriculares es la <code>amiodarona</code> [[K7 s. 1620]].</p>

  <p class="atlas-not"><strong>Nota del Atlas:</strong> En la toxicidad sistémica por AL, el énfasis de K7 en la administración escalonada de dosis bajas de adrenalina concuerda con el hecho de que los bolos habituales de la parada cardiaca (≥1 mg) pueden empeorar la hipoxemia y las arritmias y debilitar la reanimación cardiaca con Intralipid al 20%.</p>

  <p><strong>Inyección accidental intratecal (bloqueo espinal alto) o subdural:</strong> Incluso cuando la punción dural se advierte justo después de la inyección, el intento de volver a aspirar el anestésico local suele fracasar [[K7 s. 1621]]. La paciente debe colocarse en decúbito supino plano con el útero desplazado a la izquierda; debe evitarse por completo <strong>elevar la cabeza</strong>, porque agrava el efecto negativo de la hipotensión sobre el flujo sanguíneo cerebral [[K7 s. 1621]]. La hipotensión se trata rápidamente con fenilefrina y líquidos IV; en la hipotensión moderada–grave pueden necesitarse <code>adrenalina (10–50 mcg)</code> o <code>vasopresina (0,4–2,0 U)</code> IV [[K7 s. 1621]]. Si el bloqueo espinal alto produce parálisis del diafragma y de los músculos intercostales, son obligatorias la intubación endotraqueal y la ventilación con <code>oxígeno al 100%</code> [[K7 s. 1621]]. Un bloqueo de inicio tardío, inesperadamente alto y a menudo parcheado o unilateral puede deberse a una <strong>inyección subdural</strong> inadvertida y se maneja con los mismos principios [[K7 s. 1621]].</p>

  <table class="tablo kl18b-tablo">
    <thead>
      <tr>
        <th>Complicación</th>
        <th>Mecanismo / diagnóstico diferencial</th>
        <th>Tratamiento y seguimiento clínico</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>Cefalea pospunción dural (CPPD)</td>
        <td>Tras la punción dural accidental con una aguja epidural gruesa, se produce una disminución de la presión intracraneal y una vasodilatación cerebral compensadora; la cefalea por abstinencia de cafeína y la migraña tampoco son raras [[K7 s. 1621]]</td>
        <td>En los casos leves y como tratamiento transitorio pueden ser eficaces el reposo en cama, la hidratación, los analgésicos orales y el benzoato sódico de cafeína (<code>500 mg</code> añadidos a <code>1000 mL</code> de líquido IV a <code>200 mL/h</code>) [[K7 s. 1621]]</td>
      </tr>
      <tr>
        <td>CPPD: farmacología adicional y parche de sangre</td>
        <td>K7 refiere que en algunos estudios han tenido éxito la gabapentina IV*, la hidrocortisona y la teofilina oral (*aunque K7 menciona la gabapentina IV, debe saberse que los preparados autorizados son orales) [[K7 s. 1621]]</td>
        <td>En los casos moderados–graves se necesita un parche de sangre epidural de <code>10–20 mL</code>; como no será necesario en el <code>25–50%</code> de las pacientes, no se recomienda el parche profiláctico; aunque retrasarlo 24 horas aumenta su eficacia, a la madre le resulta incómodo y difícil permanecer 24 horas en decúbito supino tras el parto [[K7 s. 1621]]</td>
      </tr>
      <tr>
        <td>Hematoma subdural intracraneal</td>
        <td>Complicación tardía rara</td>
        <td>Se ha notificado como complicación rara <code>1–6 semanas</code> después de una punción dural accidental en pacientes obstétricas [[K7 s. 1621]]</td>
      </tr>
      <tr>
        <td>Fiebre materna</td>
        <td>A menudo se interpreta como corioamnionitis y puede desencadenar una evaluación de sepsis neonatal [[K7 s. 1621]]</td>
        <td>K7 señala que, contrariamente a algunas notificaciones, no hay pruebas claras de que la anestesia epidural afecte a la temperatura materna ni aumente la sepsis neonatal; el aumento de temperatura se asocia con un IMC alto, la nuliparidad y el parto prolongado [[K7 s. 1621–1622]]</td>
      </tr>
    </tbody>
  </table>

  <p class="atlas-not"><strong>Nota del Atlas:</strong> K7 afirma que no hay pruebas claras de que la epidural afecte a la temperatura materna; las pruebas actuales muestran, en cambio, que la analgesia epidural aumenta la frecuencia de la fiebre intraparto, que suele ser de origen no infeccioso (inflamatorio); en el examen es importante conocer el énfasis de K7 en el IMC alto, la nuliparidad y el parto prolongado.</p>

  ${sekil('kl18b_komplikasyon', 'Umbral de hipotensión, algoritmo de toxicidad sistémica por AL, bloqueo espinal alto y mecanismo de la CPPD', [
    'Hipotensión (descenso >20% o PAS <100 mm Hg): fenilefrina 40–120 mcg + desplazamiento uterino a la izquierda + O2 + líquidos IV.',
    'Toxicidad sistémica por AL: en la convulsión por lidocaína, propofol 20–50 mg; en el colapso por bupivacaína, Intralipid al 20% + adrenalina en dosis escalonadas + amiodarona.',
    'Bloqueo espinal alto: no se eleva la cabeza; fenilefrina/adrenalina/vasopresina + intubación y O2 al 100% si hay parálisis respiratoria.',
    'CPPD: parche de sangre de 10–20 mL (no se recomienda el parche profiláctico); en el periodo tardío de 1–6 semanas no debe olvidarse el hematoma subdural.'
  ])}
</section>

<section class="wrap blk ders-sec" id="kl18b-kse">
  <h2>CSE, EPD, bloqueo en silla de montar y anestesia general en el parto vaginal</h2>
  <p class="intro">Las técnicas combinada espinal–epidural (CSE) y epidural con punción dural (EPD) unen analgesia rápida y flexibilidad del catéter; la anestesia general en el parto vaginal se elige solo en urgencias reales por el riesgo de aspiración.</p>

  <p>Las técnicas combinadas espinal y epidural (CSE) son de gran utilidad sobre todo en pacientes con dolor intenso al principio del trabajo de parto y en gestantes en las que la analgesia/anestesia se inicia justo antes del parto [[K7 s. 1622]]. Tras inyectar por la aguja espinal el opioide y el anestésico local intratecales, se retira la aguja espinal y se coloca un catéter epidural por la aguja epidural [[K7 s. 1622]]. Así, los fármacos intratecales controlan el dolor casi al instante y afectan mínimamente a la progresión precoz del parto; el catéter epidural ofrece una vía de administración lista para el trabajo de parto posterior, la analgesia del parto o, si hace falta, la anestesia de la cesárea [[K7 s. 1622]].</p>

  <p>Como añadir una pequeña dosis de anestésico local al opioide intratecal potencia de forma notable su eficacia y reduce la necesidad de opioide, para la analgesia del primer periodo se usan con frecuencia <code>2,5 mg de bupivacaína sin conservantes</code> o <code>3–4 mg de ropivacaína</code> junto con <code>10–12,5 mcg de fentanilo</code> o <code>5 mcg de sufentanilo</code> [[K7 s. 1622]]. Algunos estudios sugieren que la CSE puede asociarse con una mayor satisfacción de las pacientes y una menor incidencia de CPPD que la analgesia epidural sola [[K7 s. 1622]]. La técnica de <strong>epidural con punción dural (EPD)</strong> es una modificación de la CSE en la que se hace un orificio en la duramadre con la aguja espinal pero no se administra fármaco intratecal; puede mejorar la calidad de la analgesia del parto con menos efectos adversos [[K7 s. 1622]].</p>

  <p>Tanto en la CSE como en la EPD, para reducir al mínimo el riesgo de CPPD se elige una aguja espinal de punta de lápiz de <code>24–27G</code> (Whitacre, Sprotte o Gertie Marx) [[K7 s. 1622]]. Aunque la CSE puede aplicarse en espacios vertebrales distintos, la mayoría de los clínicos usa la técnica de <strong>aguja a través de aguja</strong> en el mismo espacio [[K7 s. 1622]]. El uso de suero fisiológico para localizar el espacio epidural a veces hace que el líquido se confunda con LCR [[K7 s. 1622]]. En la técnica de aguja a través de aguja, primero se coloca la aguja epidural en el espacio epidural y luego se pasa por su interior una aguja espinal larga que se avanza hasta el espacio subaracnoideo; tras la inyección intratecal y la retirada de la aguja espinal, se coloca el catéter epidural y se retira la aguja epidural [[K7 s. 1622–1623]]. Cuando se usa una aguja espinal de <code>25G</code> o más fina, el riesgo de que el catéter epidural pase por el orificio dural abierto por la aguja espinal es despreciable; aun así, son imprescindibles una aspiración cuidadosa antes de usarlo y una dosificación fraccionada lenta, porque el orificio dural puede facilitar la entrada de los fármacos epidurales al espacio intratecal y potenciar sus efectos [[K7 s. 1623]].</p>

  <p>La anestesia espinal conocida como <strong>bloqueo en silla de montar</strong>, que se aplica poco antes del parto para un parto vaginal instrumentado, proporciona anestesia perineal profunda [[K7 s. 1623]]. Una aguja de punta de lápiz de <code>22G</code> o más fina (Whitacre, Sprotte o Gertie Marx) reduce la probabilidad de CPPD [[K7 s. 1623]]. La <code>tetracaína hiperbárica 3–4 mg</code>, la <code>bupivacaína 2,5–5 mg</code> o la <code>lidocaína 20–40 mg</code> dan una anestesia perineal excelente; añadir <code>12,5–25 mcg de fentanilo</code> o <code>5–7,5 mcg de sufentanilo</code> potencia notablemente el bloqueo [[K7 s. 1623]]. Con una cantidad algo mayor de anestésico local se puede lograr un nivel sensitivo <code>T10</code>; a los <code>3 minutos</code> de la inyección hiperbárica se coloca a la paciente en posición de litotomía con el útero desplazado a la izquierda [[K7 s. 1623]].</p>

  <div class="card">
    <p><strong>Indicaciones de anestesia general en el parto vaginal (Tabla 41–3):</strong></p>
    <p>Por el mayor riesgo de aspiración, se evita la anestesia general en el parto vaginal salvo en una urgencia real; si hay un catéter epidural funcional y el tiempo lo permite, puede lograrse un bloqueo regional rápido con <code>lidocaína al 2%</code> alcalinizada o <code>cloroprocaína al 3%</code> [[K7 s. 1623]]. Las seis indicaciones raras, en su mayoría con necesidad de relajación uterina urgente, son las siguientes [[K7 s. 1623–1624]]:</p>
    <ul>
      <li>Sufrimiento fetal en el segundo periodo y contracciones uterinas tetánicas</li>
      <li>Extracción de nalgas y versión seguida de extracción</li>
      <li>Extracción manual de la placenta retenida y reposición del útero invertido</li>
    </ul>
  </div>

  ${sekil('kl18b_kse', 'CSE/EPD con aguja a través de aguja y bloqueo en silla de montar hiperbárico', [
    'CSE: con aguja de punta de lápiz de 24–27G, 2,5 mg de bupivacaína o 3–4 mg de ropivacaína + 10–12,5 mcg de fentanilo / 5 mcg de sufentanilo.',
    'EPD: la duramadre se punciona con una aguja de punta de lápiz pero no se administra fármaco intratecal; por el orificio dural, la titulación epidural se hace despacio.',
    'Bloqueo en silla de montar: tras el bloqueo hiperbárico con aguja de punta de lápiz ≤22G, se esperan 3 minutos para la litotomía + DUI.',
    'Anestesia general en el parto vaginal (Tabla 41–3): sufrimiento fetal en el segundo periodo, contracciones tetánicas, extracción de nalgas, versión seguida de extracción, placenta retenida y útero invertido.'
  ])}
  ${sekil('kl18b_kse_set', 'Anatomía del equipo de agujas de CSE y del catéter multiorificio de punta en resorte', 'Aguja espinal de punta de lápiz de 24–27G que atraviesa la aguja Tuohy y catéter epidural con tres orificios laterales. [[K7 s. 1616]] [[K7 s. 1622–1623]]')}
</section>

<section class="wrap blk ders-sec" id="kl18b-p1">
  <h2>Part I · Práctica de MTF (ítems múltiples de verdadero o falso)</h2>
  <p class="intro">3 preguntas de cinco ítems V/F basadas en la analgesia neuroaxial del parto, las dosis y el manejo de las complicaciones del capítulo 41 de K7.</p>
  <div class="soru-kutu" data-viz="mtf" data-q="kl18b-1"></div>
  <div class="soru-kutu" data-viz="mtf" data-q="kl18b-2"></div>
  <div class="soru-kutu" data-viz="mtf" data-q="kl18b-3"></div>
</section>

<section class="wrap blk ders-sec" id="kl18b-p2">
  <h2>Part II · SOE 3 · Anestesia clínica</h2>
  <div class="card soe-soru">
    <p><strong>Escenario.</strong> A una primigesta de 29 años a término, con dolor cada vez más intenso en el primer periodo del parto, se le planifica una analgesia epidural por el espacio L3–4. Tras colocar el catéter epidural y administrar una dosis de prueba de 3 mL de lidocaína al 1,5% + adrenalina 1:200 000, la paciente presenta acúfenos y entumecimiento perioral. En un segundo intento se recoloca el catéter, pero dos días después del procedimiento aparece una cefalea frontooccipital intensa que aumenta al ponerse de pie.</p>
    <p><strong>Pregunta.</strong> Explique el protocolo seguro de activación epidural en el trabajo de parto, el cuadro clínico de la primera dosis de prueba y el diagnóstico diferencial y el manejo de la cefalea que aparece dos días después.</p>
  </div>
  <h3>Esquema de respuesta</h3>
  <ol class="iskelet">
    <li><strong>Objetivo según el periodo y preparación:</strong> Se necesita un bloqueo sensitivo T10–L1 para el primer periodo y T10–S4 para el segundo; deben estar disponibles oxígeno, aspiración, tubo endotraqueal (6–6,5 mm), videolaringoscopio, propofol, succinilcolina (suxametonio), efedrina/atropina e Intralipid al 20% [[K7 s. 1612–1613, 1620]].</li>
    <li><strong>Activación segura e interpretación de la dosis de prueba:</strong> Aunque la aspiración sea negativa, la probabilidad de colocación intravascular es del 5–15% y la de colocación intratecal, del 0,5–2,5%; la dosis de prueba se administra entre contracciones para evitar un falso positivo por taquicardia [[K7 s. 1617, 1619]]. Los acúfenos y el entumecimiento perioral indican toxicidad precoz por anestésico local intravascular; no se administran más dosis. Si hay convulsiones se administran 20–50 mg de propofol y, en el colapso por bupivacaína, Intralipid al 20% + adrenalina en dosis escalonadas + amiodarona [[K7 s. 1619–1620]].</li>
    <li><strong>Mantenimiento y extensión del bloqueo en el segundo periodo:</strong> Se introduce el nuevo catéter multiorificio 4–6 cm en el espacio epidural; si a los 5 min la dosis de prueba es negativa, se administra una dosis de carga de 10 mL (5+5 mL) de bupivacaína/ropivacaína al 0,0625–0,125% + opioide para T10–L1 y se mantiene con PCEA o PIEB [[K7 s. 1616–1618]]. Cada dosis adicional se administra en incrementos de ≤5 mL como una dosis de prueba [[K7 s. 1619]].</li>
    <li><strong>Diagnóstico diferencial de la cefalea y manejo de la CPPD:</strong> El carácter postural sugiere CPPD por disminución de la PIC y vasodilatación compensadora tras una punción dural accidental; también se investigan la abstinencia de cafeína y la migraña [[K7 s. 1621]]. En el caso leve se prueban reposo en cama, hidratación, analgésico y benzoato sódico de cafeína (500 mg/1 L a 200 mL/h); en el caso moderado–grave se aplica un parche de sangre epidural de 10–20 mL (no profiláctico, preferiblemente a las 24 horas o más) [[K7 s. 1621]]. En una cefalea atípica tardía (1–6 semanas) debe tenerse presente el raro hematoma subdural intracraneal [[K7 s. 1621]].</li>
  </ol>
  <div class="note"><b>Dibuje/Explique.</b> En el examen, indique el orden de los ligamentos que se atraviesan en la técnica de pérdida de resistencia (piel → tejido subcutáneo → ligamento supraespinoso → ligamento interespinoso → ligamento amarillo → espacio epidural) y la dosis de prueba, tanto en su vertiente intravascular como intratecal, con su cronología.</div>
  <div class="note plain"><b>Posibles preguntas adicionales.</b> El examinador puede preguntar por la inyección subdural si la paciente presenta un bloqueo alto, unilateral y parcheado, y por las 6 indicaciones urgentes de la Tabla 41–3 en los partos vaginales que requieren anestesia general.</div>
</section>

<section class="wrap blk ders-sec" id="kl18b-ozet">
  <h2>Resumen</h2>
  <ul class="ozet">
    <li>La analgesia del primer periodo exige un bloqueo sensitivo <code>T10–L1</code> y la del segundo <code>T10–S4</code>. El bloqueo caudal obstétrico se ha abandonado en gran medida [[K7 s. 1612]].</li>
    <li>Los opioides espinales solos son útiles en cardiópatas graves que no toleran la simpatectomía; en la analgesia estándar del parto, la sinergia de bupivacaína/ropivacaína al <code>0,0625–0,125%</code> + opioide a dosis bajas reduce el bloqueo motor [[K7 s. 1610, 1616]].</li>
    <li>En la gestante, el espacio epidural está a una profundidad media de <code>6 cm</code>; el catéter multiorificio se avanza <code>4–6 cm</code>, el volumen de aire para detectar la pérdida de resistencia se limita a <code>≤2–3 mL</code> y se esperan <code>4–6 horas</code> tras la HNF SC y <code>10–12 horas</code> tras la HBPM [[K7 s. 1612, 1614, 1616]].</li>
    <li>La aspiración negativa no descarta una colocación errónea; cada dosis se administra como una dosis de prueba en incrementos de <code>≤5 mL</code>; en la hipotensión, fenilefrina IV (<code>40–120 mcg</code>) + desplazamiento uterino a la izquierda; en la toxicidad sistémica por bupivacaína, Intralipid al <code>20%</code> de inmediato [[K7 s. 1619–1620]].</li>
    <li>En la CSE y la EPD se usa una aguja espinal de punta de lápiz de <code>24–27G</code>; tras el bloqueo en silla de montar se esperan <code>3 minutos</code> para la litotomía, y en el parto vaginal la anestesia general se elige solo si se precisa relajación uterina urgente o hay sufrimiento fetal [[K7 s. 1622–1624]].</li>
  </ul>
  <div data-viz="tamam" data-modul="klinik" data-bolum="18b"></div>
  <nav class="ders-gec" aria-label="Entre lecciones">
    <a href="#/dersler/klinik/18a">← Anterior: Riesgo de la anestesia obstétrica y analgesia del parto no neuroaxial</a>
    <a href="#/dersler/klinik/18c">Siguiente: Anestesia para cesárea: regional, general y cesárea urgente →</a>
  </nav>
</section>
`,
  };

  function soru(no, kok, kaynak, onermeler) {
    return { no, kok, kaynak, kagit: 'Paper B · Anestesia clínica', onermeler };
  }

  VERI.sorular['kl18b-1'] = soru(
    1,
    '¿Cuáles de las siguientes afirmaciones sobre la extensión del bloqueo sensitivo en el parto y la analgesia con opioides espinales son verdaderas?',
    'K7 Capítulo 41 · Anestesia obstétrica',
    [
      {
        t: 'En el segundo periodo del parto, un bloqueo sensitivo limitado a T10–L1 basta para eliminar el dolor perineal.',
        d: false,
        n: 'Falso. En el primer periodo basta T10–L1. En el segundo periodo se añade el dolor perineal, por lo que el bloqueo debe abarcar los dermatomas T10–S4 [[K7 s. 1612]].'
      },
      {
        t: 'En la analgesia del parto, añadir un anestésico local al opioide neuroaxial reduce la dosis necesaria de opioide.',
        d: true,
        n: 'Verdadero. La sinergia entre el opioide y el anestésico local permite que ambos fármacos sean eficaces a dosis más bajas [[K7 s. 1609–1610]].'
      },
      {
        t: 'Las técnicas que emplean únicamente opioides espinales son útiles en pacientes que no tolerarían la simpatectomía funcional, como las que presentan estenosis aórtica grave o síndrome de Eisenmenger.',
        d: true,
        n: 'Verdadero. Salvo la petidina, que tiene propiedades de anestésico local, los opioides solos no producen simpatectomía ni bloqueo motor y pueden preferirse en este grupo de alto riesgo [[K7 s. 1610]].'
      },
      {
        t: 'Las dosis de morfina epidural de 7,5 mg o más se recomiendan de forma sistemática en la analgesia del parto porque proporcionan un control del dolor excelente y prolongado.',
        d: false,
        n: 'Falso. La morfina epidural ≥7,5 mg no se recomienda por el riesgo de depresión respiratoria tardía, que puede durar hasta 12–24 horas, y porque solo es eficaz al inicio del periodo 1 [[K7 s. 1611]].'
      },
      {
        t: 'La analgesia de 0,1–0,3 mg de morfina intratecal sola comienza en unos 5 minutos.',
        d: false,
        n: 'Falso. La morfina intratecal sola tarda 45–60 minutos en hacer efecto; un inicio de 5 minutos solo se logra al añadir 12,5 mcg de fentanilo o 5 mcg de sufentanilo a 0,1–0,25 mg de morfina [[K7 s. 1611]].'
      }
    ]
  );

  VERI.sorular['kl18b-2'] = soru(
    2,
    '¿Cuáles de las siguientes afirmaciones sobre la técnica de analgesia epidural lumbar en el parto, la elección del catéter y las normas de anticoagulación son verdaderas?',
    'K7 Capítulo 41 · Anestesia obstétrica',
    [
      {
        t: 'No debe realizarse un bloqueo neuroaxial antes de que transcurran 4–6 horas desde la dosis de heparina no fraccionada subcutánea ni 10–12 horas desde la heparina de bajo peso molecular.',
        d: true,
        n: 'Verdadero. Como la anticoagulación y la trombocitopenia aumentan el riesgo de hematoma espinal, deben respetarse estos tiempos de espera [[K7 s. 1612]].'
      },
      {
        t: 'En el intento de parto vaginal tras cesárea (PVTC), la analgesia epidural está absolutamente contraindicada porque enmascara el dolor de la rotura uterina.',
        d: false,
        n: 'Falso. El PVTC no es una contraindicación para la analgesia regional; los cambios del tono uterino y del patrón de contracciones pueden ser más fiables que el dolor [[K7 s. 1612]].'
      },
      {
        t: 'En la técnica de pérdida de resistencia, inyectar más de 2–3 mL de aire en el espacio epidural puede causar analgesia parcheada o unilateral y cefalea.',
        d: true,
        n: 'Verdadero. Si se busca la pérdida de resistencia con aire, el volumen de aire debe limitarse a 2–3 mL [[K7 s. 1614]].'
      },
      {
        t: 'Los catéteres epidurales multiorificio reducen la tasa de aspiración falsamente negativa y parece óptimo avanzarlos 4–6 cm en el espacio epidural.',
        d: true,
        n: 'Verdadero. Los catéteres multiorificio reducen mucho la aspiración falsamente negativa y pueden causar menos bloqueo unilateral; 4–6 cm es la longitud más adecuada para un nivel sensitivo suficiente [[K7 s. 1616]].'
      },
      {
        t: 'Cuando se produce una punción dural accidental, está absolutamente prohibido colocar el catéter epidural por vía intratecal para administrar analgesia espinal continua a través de él.',
        d: false,
        n: 'Falso. Ante una punción dural accidental hay dos opciones: repetir la punción en otro nivel o colocar el catéter en el espacio subaracnoideo y aplicar analgesia espinal continua (bupivacaína al 0,0625–0,125% + 2–3 mcg/mL de fentanilo, 1–3 mL/h) [[K7 s. 1615–1616]].'
      }
    ]
  );

  VERI.sorular['kl18b-3'] = soru(
    3,
    '¿Cuáles de las siguientes afirmaciones sobre el manejo de las complicaciones de la analgesia del parto, la CSE/EPD y la anestesia general en el parto vaginal son verdaderas?',
    'K7 Capítulo 41 · Anestesia obstétrica',
    [
      {
        t: 'Administrar de forma sistemática un bolo de cristaloides antes de la activación epidural basta por sí solo para prevenir con certeza la hipotensión neuroaxial.',
        d: false,
        n: 'Falso. Aunque una hidratación adecuada es importante, el bolo sistemático de cristaloides antes de la epidural no ha resultado eficaz para prevenir la hipotensión; el tratamiento es fenilefrina (40–120 mcg), desplazamiento uterino a la izquierda y O2 [[K7 s. 1620]].'
      },
      {
        t: 'En el colapso cardiovascular por inyección intravascular de bupivacaína deben iniciarse de inmediato la infusión de Intralipid al 20% y la administración escalonada de adrenalina.',
        d: true,
        n: 'Verdadero. En la toxicidad por bupivacaína son eficaces la infusión de Intralipid al 20% y la adrenalina en dosis escalonadas; en las arritmias ventriculares se prefiere la amiodarona [[K7 s. 1620]].'
      },
      {
        t: 'Cuando se produce un bloqueo espinal alto accidental, debe elevarse la cabeza de la paciente 30–45 grados para mejorar el flujo sanguíneo cerebral.',
        d: false,
        n: 'Falso. Elevar la cabeza agrava el efecto negativo de la hipotensión sobre el flujo sanguíneo cerebral y debe evitarse; la paciente se coloca en decúbito supino plano con desplazamiento uterino a la izquierda [[K7 s. 1621]].'
      },
      {
        t: 'En la cefalea pospunción dural (CPPD), no se recomienda el parche de sangre epidural profiláctico porque no es necesario en el 25–50% de las pacientes.',
        d: true,
        n: 'Verdadero. En la CPPD moderada–grave se aplica un parche de sangre epidural de 10–20 mL; no se recomienda el parche profiláctico y esperar 24 horas aumenta su eficacia [[K7 s. 1621]].'
      },
      {
        t: 'En el bloqueo en silla de montar hiperbárico, 3 minutos después de la inyección intratecal se coloca a la paciente en litotomía con desplazamiento uterino a la izquierda.',
        d: true,
        n: 'Verdadero. A los 3 minutos del bloqueo hiperbárico con aguja de punta de lápiz ≤22G, se coloca a la paciente en litotomía con desplazamiento uterino a la izquierda [[K7 s. 1623]].'
      }
    ]
  );
})();
