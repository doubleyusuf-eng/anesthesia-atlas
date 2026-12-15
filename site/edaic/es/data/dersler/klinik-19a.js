(function () {
  'use strict';

  VERI.sorular = VERI.sorular || {};

  function sekil(id, baslik, ekstra, foot) {
    const ic = Array.isArray(ekstra)
      ? `<p class="viz-alt-metin">${baslik}:</p><ul>${ekstra.map((m) => `<li>${m}</li>`).join('')}</ul>`
      : `<p class="viz-alt-metin">${ekstra || baslik}</p>`;
    return `<div class="viz"><div class="viz-baslik">${baslik}</div><div data-viz="${id}">${ic}</div><p class="viz-cap" aria-live="polite"></p>${foot ? `<p class="viz-foot">${foot}</p>` : ''}</div>`;
  }

  SAYFALAR['dersler/klinik/19a'] = {
    grup: 'dersler',
    eyebrow: 'Clínica · Capítulo 19 · Lección 19a',
    baslik: 'Desarrollo anatomofisiológico pediátrico y diferencias farmacológicas',
    lede: 'Anatomía de la vía aérea superior, maduración respiratoria y cardiovascular, termorregulación, función renal y equilibrio glucémico, y farmacocinética de los anestésicos inhalatorios e intravenosos y de los relajantes musculares en recién nacidos y lactantes.',
    html: `
<nav class="wrap ders-nav" aria-label="En esta lección">
  <a href="#/dersler/klinik/19a" data-scroll="kl19a-solunum">Aparato respiratorio y vía aérea superior</a>
  <a href="#/dersler/klinik/19a" data-scroll="kl19a-kardiyo">Aparato cardiovascular</a>
  <a href="#/dersler/klinik/19a" data-scroll="kl19a-termo">Termorregulación, riñón y glucosa</a>
  <a href="#/dersler/klinik/19a" data-scroll="kl19a-farmako">Farmacocinética/farmacodinamia, inhalatorios y agentes IV</a>
  <a href="#/dersler/klinik/19a" data-scroll="kl19a-kas">Relajantes musculares y succinilcolina</a>
  <a href="#/dersler/klinik/19a" data-scroll="kl19a-p1">Part I</a>
  <a href="#/dersler/klinik/19a" data-scroll="kl19a-p2">Part II</a>
  <a href="#/dersler/klinik/19a" data-scroll="kl19a-ozet">Resumen</a>
</nav>

<section class="wrap blk ders-sec" id="kl19a-solunum">
  <h2>Aparato respiratorio y anatomía de la vía aérea superior</h2>
  <p class="intro">La anestesia pediátrica no consiste solo en reducir las dosis y el tamaño del equipo; el riesgo anestésico es inversamente proporcional a la edad y, en especial, los lactantes corren un riesgo de morbilidad y mortalidad claramente superior al de los niños mayores [[K7 s. 1672]].</p>

  <p>Desde el punto de vista clínico, los pacientes pediátricos se clasifican en recién nacido (<code>0–1 mes</code>), lactante (<code>1–12 meses</code>), niño que empieza a caminar (<code>12–24 meses</code>) y niño pequeño (<code>2–12 años</code>), y cada grupo tiene necesidades anestésicas distintas [[K7 s. 1672]]. Para la fisiología respiratoria y circulatoria pediátrica básica, consulte <a href="#/dersler/fizyoloji/84">Fisiología 84</a>, y para la anatomía de la vía aérea superior, <a href="#/dersler/anatomi/01c">Anatomía 01c</a>. En recién nacidos y lactantes, la escasez de fibras musculares de tipo I debilita los músculos intercostales y el diafragma; las costillas son más flexibles y el abdomen es prominente [[K7 s. 1673]].</p>

  <p>Los alvéolos maduran por completo hacia los <code>8 años</code>; en los niños pequeños, el menor número de alvéolos y su menor tamaño reducen la distensibilidad (compliancia) pulmonar, mientras que la caja torácica cartilaginosa hace que la pared torácica sea excesivamente distensible y aumenta la resistencia de la vía aérea [[K7 s. 1670, 1673]]. Este contraste incrementa el trabajo respiratorio y fatiga rápidamente los músculos, y provoca el colapso de la pared torácica en la inspiración y la disminución del volumen pulmonar residual en la espiración [[K7 s. 1673]]. Como resultado, la reducción de la capacidad residual funcional (CRF) limita la reserva de oxígeno durante los periodos de apnea y, junto con un consumo de oxígeno que alcanza <code>6–8 mL/kg/min</code> frente a los <code>3–4 mL/kg/min</code> del adulto, conduce rápidamente a los lactantes a la atelectasia y la hipoxemia; el volumen corriente y el espacio muerto por kilogramo se mantienen casi constantes durante todo el desarrollo [[K7 s. 1670, 1673]].</p>

  <p>Además, a diferencia de los adultos, las respuestas ventilatorias a la hipoxia y a la hipercapnia aún no están plenamente desarrolladas en recién nacidos y lactantes; por ello, la hipoxia y la hipercapnia pueden deprimir directamente la respiración en lugar de estimularla [[K7 s. 1673]]. Desde el punto de vista anatómico, la cabeza y la lengua de los recién nacidos y lactantes son proporcionalmente mayores [[K7 s. 1673]]. Sus fosas nasales son más estrechas, la laringe es más anterior y alta (la glotis se sitúa a la altura de la vértebra <code>C4</code> y en el adulto a la altura de <code>C6</code>), la epiglotis es más larga, las adenoides y las amígdalas son más prominentes y la tráquea y el cuello son más cortos [[K7 s. 1673, 1675]]. Estas características anatómicas hacen que los recién nacidos y los lactantes pequeños respiren obligatoriamente por la nariz hasta aproximadamente los <code>5 meses</code> [[K7 s. 1670, 1673]]. En los niños <code>menores de 5 años</code>, el punto más estrecho de la vía aérea no es la glotis, sino el <strong>cartílago cricoides</strong> (en el adulto son las cuerdas vocales/la glotis) [[K7 s. 1673]]. Como el diámetro de la tráquea del niño es mucho menor, incluso <code>1 mm</code> de edema de la mucosa provoca una reducción mayor del área de sección transversal de la tráquea y del flujo de gas que en el adulto [[K7 s. 1673]]. Asimismo, la frecuencia respiratoria es alta en el recién nacido y desciende gradualmente hasta los valores del adulto en la adolescencia [[K7 s. 1673]].</p>

  ${sekil('kl19a_havayolu', 'Comparación anatómica sagital de la vía aérea superior del adulto y del lactante', [
    'El lactante tiene cabeza y lengua proporcionalmente grandes, fosas nasales estrechas (respiración nasal obligada hasta los ~5 meses) y laringe anterior a la altura de C4.',
    'En el lactante la epiglotis es más larga, la tráquea y el cuello son más cortos, y las adenoides y las amígdalas son más prominentes.',
    'En menores de 5 años el punto más estrecho es el cartílago cricoides subglótico (en el adulto, la glotis); 1 mm de edema reduce el flujo de forma drástica.'
  ])}
</section>

<section class="wrap blk ders-sec" id="kl19a-kardiyo">
  <h2>Aparato cardiovascular y dinámica del riesgo perioperatorio</h2>
  <p class="intro">En recién nacidos y lactantes, el ventrículo izquierdo inmaduro y rígido hace que el volumen sistólico sea relativamente fijo; por ello, el gasto cardiaco depende directamente de la frecuencia cardiaca.</p>

  <p>Dado que el ventrículo izquierdo inmaduro y poco distensible limita el aumento del volumen sistólico, aunque la frecuencia cardiaca basal de los recién nacidos y lactantes es mayor que la de los adultos, la estimulación vagal, una dosis excesiva de anestésico o la hipoxia desencadenan rápidamente una bradicardia grave con caída brusca del gasto cardiaco [[K7 s. 1670, 1675]]. Los lactantes enfermos sometidos a cirugía urgente o prolongada parecen especialmente sensibles a los episodios de bradicardia que pueden progresar a hipotensión, asistolia y muerte intraoperatoria; la persistencia de la circulación fetal y la dificultad de la canulación venosa y arterial complican aún más el manejo [[K7 s. 1675]].</p>

  <p>En recién nacidos y lactantes, el sistema nervioso simpático y los reflejos barorreceptores aún no han madurado por completo [[K7 s. 1675–1676]]. El sistema cardiovascular del lactante responde de forma atenuada a las catecolaminas exógenas; el corazón inmaduro es más sensible a los efectos depresores de los anestésicos volátiles y a la bradicardia inducida por opioides [[K7 s. 1676]]. Como también es baja la capacidad de responder a la hipovolemia con vasoconstricción compensadora, en recién nacidos y lactantes la pérdida de volumen intravascular se manifiesta con frecuencia como <strong>hipotensión sin taquicardia</strong> [[K7 s. 1676]]. Además, entre los principios básicos de seguridad previos a la anestesia en pacientes pediátricos figuran preguntar por los antecedentes de infecciones respiratorias víricas y revisar el plan de extubación [[K7 s. 1671–1672]].</p>

  <div class="card">
    <p><strong>Aspectos fisiológicos y clínicos clave de la Tabla 42–1:</strong></p>
    <ul>
      <li><strong>Aparato respiratorio y vía aérea:</strong> Baja distensibilidad pulmonar, alta distensibilidad de la pared torácica, CRF reducida, tasa metabólica elevada (<code>6–8 mL/kg/min</code>), adenoides y amígdalas prominentes y resistencia elevada de la vía aérea [[K7 s. 1673–1675]].</li>
      <li><strong>Cardiovascular y neurohumoral:</strong> Gasto cardiaco dependiente de la frecuencia cardiaca, presión arterial basal reducida, ventrículo izquierdo poco distensible, posibilidad de circulación fetal residual y canulación venosa/arterial difícil [[K7 s. 1674–1675]].</li>
      <li><strong>Advertencias clínicas (Conceptos clave):</strong> Una infección vírica en las <code>2–4 semanas</code> previas a la cirugía aumenta el riesgo de sibilancias, laringoespasmo, hipoxemia y atelectasia; la extubación debe hacerse con el niño completamente despierto o bajo anestesia profunda para evitar el laringoespasmo (el plano superficial intermedio es el más peligroso) [[K7 s. 1671–1672]].</li>
    </ul>
  </div>

  <table class="tablo kl19a-tablo">
    <caption>Signos vitales medios por edad (Tabla 42–2; el rango normal puede desviarse un 25–50% de estos valores) [[K7 s. 1676]]</caption>
    <thead><tr><th>Edad</th><th>Frecuencia respiratoria (/min)</th><th>Frecuencia cardiaca (/min)</th><th>PA sistólica / diastólica (mm Hg)</th></tr></thead>
    <tbody>
      <tr><td>Recién nacido</td><td>40</td><td>140</td><td>65 / 40</td></tr>
      <tr><td>12 meses</td><td>30</td><td>120</td><td>95 / 65</td></tr>
      <tr><td>3 años</td><td>25</td><td>100</td><td>100 / 70</td></tr>
      <tr><td>12 años</td><td>20</td><td>80</td><td>110 / 60</td></tr>
    </tbody>
  </table>

  ${sekil('kl19a_solunum_kardiyo', 'Mecánica respiratoria, gasto cardiaco y riesgo asociado a la extubación en el recién nacido y el lactante', [
    'CRF baja + VO₂ de 6–8 mL/kg/min provocan hipoxemia rápida en la apnea; 1 mm de edema estrecha la tráquea pequeña [[K7 s. 1670, 1673]].',
    'Por el volumen sistólico fijo, el gasto cardiaco depende de la FC; la hipovolemia puede cursar con hipotensión sin taquicardia [[K7 s. 1675–1676]].',
    'Una IVRS vírica en las 2–4 semanas previas aumenta el riesgo; la extubación se hace con el niño completamente despierto o en plano profundo [[K7 s. 1671–1672]].'
  ], 'Cortes esquemáticos y animación; los valores vitales y metabólicos proceden de las Tablas 42–1/42–2 de K7 y del texto [[K7 s. 1670–1676]].')}
</section>

<section class="wrap blk ders-sec" id="kl19a-termo">
  <h2>Metabolismo, regulación de la temperatura, riñón y glucosa</h2>
  <p class="intro">Debido a la gran superficie corporal por kilogramo, la piel fina y las reservas renales y de glucógeno limitadas, el margen de error en el manejo del calor y de los líquidos y la glucosa es extremadamente estrecho en los recién nacidos.</p>

  <p>En los pacientes pediátricos, la superficie por kilogramo es mayor que en los adultos (el índice de masa corporal es menor); los parámetros metabólicos, como el consumo de oxígeno, la producción de CO2, el gasto cardiaco y la ventilación alveolar, guardan más relación con la superficie corporal que con el peso [[K7 s. 1676]]. Por la piel fina, la escasa grasa subcutánea y la gran superficie, la exposición a un quirófano frío, los líquidos IV y de irrigación a temperatura ambiente, los gases anestésicos sin humidificar y la alteración de la termorregulación por los anestésicos conducen rápidamente a la hipotermia [[K7 s. 1670–1671, 1676]]. Incluso una hipotermia leve provoca retraso en el despertar de la anestesia, arritmias cardiacas, depresión respiratoria, <strong>aumento de la resistencia vascular pulmonar</strong> y mayor sensibilidad a los anestésicos y a los relajantes musculares [[K7 s. 1671, 1676–1677]]. Los recién nacidos producen calor principalmente mediante el <strong>metabolismo de la grasa parda (termogénesis sin temblor)</strong> y desviando la fosforilación oxidativa hepática hacia la producción de calor; sin embargo, en los prematuros y en los recién nacidos enfermos con depósitos de grasa insuficientes este mecanismo es limitado, y los anestésicos volátiles suprimen la termogénesis de la grasa parda [[K7 s. 1677]]. Además, dado que en los niños el riesgo de hipertermia maligna y de hipotermia/hipertermia intraoperatoria es elevado, la temperatura corporal debe vigilarse estrechamente [[K7 s. 1672]].</p>

  <p>Por ello, la conservación del calor debe comenzar calentando el entorno del quirófano, y deben utilizarse gases calentados y humidificados, así como líquidos IV y de irrigación calentados [[K7 s. 1676]]. La inmadurez renal y metabólica también determina directamente la elección de líquidos y fármacos: en los prematuros, la disminución del aclaramiento de creatinina, las alteraciones de la retención de sodio, de la excreción de glucosa y de la reabsorción de bicarbonato comprometen el equilibrio hidroelectrolítico; aunque la función renal respecto al tamaño corporal suele acercarse a la normalidad a los <code>6 meses</code>, la maduración completa puede prolongarse hasta los <code>2 años</code> [[K7 s. 1677]]. Dado que el margen de error en los niños pequeños es muy estrecho, todos los líquidos y fármacos deben administrarse mediante una bomba de infusión programable o una bureta con cámara de microgoteo, y los fármacos deben administrarse por líneas de bajo espacio muerto con un lavado mínimo para evitar una sobrecarga innecesaria de líquidos [[K7 s. 1672, 1677]]. Además, debido a la mayor tendencia al reflujo gastroesofágico, la conjugación hepática inmadura y las reservas reducidas de glucógeno, el riesgo de hipoglucemia es alto, en especial en prematuros, lactantes PEG (pequeños para la edad gestacional), niños con NPT e hijos de madre diabética [[K7 s. 1677]].</p>

  <table class="tablo kl19a-tablo">
    <thead>
      <tr>
        <th>Sistema orgánico</th>
        <th>Característica del desarrollo y cronología</th>
        <th>Consecuencia clínica y anestésica</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>Función renal</td>
        <td>Respecto al tamaño corporal suele acercarse a la normalidad a los <code>6 meses</code>; sin embargo, la maduración completa puede retrasarse hasta los <code>2 años</code> [[K7 s. 1677]]</td>
        <td>En los prematuros se observan disminución del aclaramiento de creatinina, alteraciones de la retención de sodio, de la excreción de glucosa y de la reabsorción de bicarbonato, y menor capacidad de diluir y concentrar la orina [[K7 s. 1677]]</td>
      </tr>
      <tr>
        <td>Control de la fluidoterapia y administración de fármacos</td>
        <td>En los niños pequeños el margen de error es muy estrecho [[K7 s. 1672, 1677]]</td>
        <td>Debe usarse una bomba de infusión programable o una bureta con cámara de microgoteo; los fármacos deben administrarse por líneas de bajo espacio muerto, con un lavado de la línea para evitar una sobrecarga innecesaria de líquidos [[K7 s. 1672]]</td>
      </tr>
      <tr>
        <td>Gastrointestinal &amp; hepático</td>
        <td>En los recién nacidos la probabilidad de reflujo gastroesofágico está aumentada y la conjugación hepática es inmadura [[K7 s. 1677]]</td>
        <td>Debe esperarse riesgo de regurgitación y aclaramiento lento de los fármacos metabolizados o conjugados por vía hepática [[K7 s. 1677, 1686]]</td>
      </tr>
      <tr>
        <td>Homeostasis de la glucosa</td>
        <td>Los depósitos de glucógeno de los recién nacidos están relativamente reducidos [[K7 s. 1677]]</td>
        <td>El mayor riesgo de hipoglucemia se da en prematuros, lactantes pequeños para la edad gestacional (PEG), niños con nutrición parenteral total e hijos de madre diabética [[K7 s. 1677]]</td>
      </tr>
    </tbody>
  </table>

  ${sekil('kl19a_termo_renal', 'Equipo pediátrico de conservación del calor, bureta de microgoteo y línea de bajo espacio muerto', [
    'La gran superficie/kg + la piel fina causan una rápida pérdida de calor; incluso una hipotermia leve aumenta la RVP, provoca arritmia y retrasa el despertar [[K7 s. 1671, 1676–1677]].',
    'El riñón madura entre los 6 meses y los 2 años; como el margen de error es estrecho, se usan bureta de microgoteo/bomba programada y una línea de bajo espacio muerto [[K7 s. 1672, 1677]].'
  ], 'Ilustración esquemática del equipo; los principios de conservación del calor y de manejo de líquidos y glucosa proceden del texto de K7 [[K7 s. 1670–1677]].')}
</section>

<section class="wrap blk ders-sec" id="kl19a-farmako">
  <h2>Farmacocinética pediátrica, anestésicos inhalatorios e intravenosos</h2>
  <p class="intro">La elevada proporción de agua corporal total, la baja masa muscular y grasa, la baja unión a proteínas plasmáticas y el alto cociente ventilación minuto/CRF modifican de forma notable tanto la distribución como la duración de acción de los fármacos en los niños.</p>

  <p>Aunque en la práctica las dosis pediátricas suelen ajustarse por kilogramo, también se defiende con fuerza la <strong>dosificación alométrica</strong> no lineal, que tiene en cuenta el gran compartimento intravascular/extracelular, la biotransformación hepática inmadura, el elevado flujo sanguíneo de los órganos, la menor unión a proteínas y la alta tasa metabólica [[K7 s. 1677, 1683]]. En recién nacidos y lactantes, el agua corporal total (<code>70–75%</code>) es proporcionalmente mayor que en los adultos (<code>50–60%</code>); con la edad el agua disminuye mientras aumentan el músculo y la grasa [[K7 s. 1683]]. Por ello, el volumen de distribución de muchos fármacos hidrosolubles (por ejemplo, los relajantes musculares) es grande y la dosis inicial por kilogramo suele ser mayor [[K7 s. 1683]]. Por el contrario, la baja masa grasa y muscular retrasa la redistribución y prolonga la duración clínica de los agentes liposolubles como el propofol y el fentanilo [[K7 s. 1683]]. En los recién nacidos, además, la TFG reducida, el bajo flujo sanguíneo hepático (que se reduce aún más con el aumento de la presión intraabdominal y la cirugía abdominal), la excreción tubular/biliar alterada y las enzimas inmaduras enlentecen el aclaramiento de los fármacos; como también disminuye la unión a proteínas plasmáticas de los anestésicos locales (en especial la <strong>bupivacaína</strong>) y de los antibióticos, el aumento de la fracción libre eleva el riesgo de toxicidad sistémica [[K7 s. 1683]].</p>

  <p>En cuanto a los <strong>anestésicos inhalatorios</strong>, en comparación con los niños mayores y los adultos, los recién nacidos, los lactantes y los niños pequeños tienen una ventilación alveolar relativamente alta y una CRF baja; este elevado cociente ventilación minuto/CRF contribuye al rápido aumento de la concentración alveolar del anestésico (<code>FA/FI</code>) y, junto con el alto flujo sanguíneo cerebral, acelera la inducción inhalatoria [[K7 s. 1671, 1684]]. Además, como los coeficientes de partición sangre/gas de los agentes volátiles son menores en los recién nacidos que en los adultos, los tiempos de inducción se acortan aún más, pero aumenta el riesgo de sobredosis accidental [[K7 s. 1684]]. <strong>La CAM de los agentes halogenados es mayor en los lactantes que en los recién nacidos y los adultos; en cambio, con el sevoflurano no ha podido demostrarse un aumento de la CAM entre recién nacidos y lactantes</strong>, y el óxido nitroso no parece reducir la CAM del sevoflurano ni del desflurano en los niños tanto como la de otros agentes [[K7 s. 1671, 1684]].</p>

  <table class="tablo kl19a-tablo">
    <caption>CAM pediátrica aproximada, % atm (Tabla 42–4) [[K7 s. 1684]]</caption>
    <thead><tr><th>Agente</th><th>Recién nacido</th><th>Lactante</th><th>Niño pequeño</th><th>Adulto</th></tr></thead>
    <tbody>
      <tr><td>Halotano</td><td>0,90</td><td>1,1–1,2</td><td>0,9</td><td>0,75</td></tr>
      <tr><td>Sevoflurano</td><td>3,2</td><td>3,2</td><td>2,5</td><td>2</td></tr>
      <tr><td>Isoflurano</td><td>1,6</td><td>1,8–1,9</td><td>1,3–1,6</td><td>1,2</td></tr>
      <tr><td>Desflurano</td><td>8–9</td><td>9–10</td><td>7–8</td><td>6</td></tr>
    </tbody>
  </table>

  <p>La presión arterial del recién nacido y del lactante es muy sensible a los volátiles por la ausencia de respuestas compensadoras de vasoconstricción/taquicardia y por la elevada sensibilidad del miocardio inmaduro a los depresores [[K7 s. 1684]]. El halotano, de uso poco frecuente en la actualidad, sensibiliza el corazón a las catecolaminas y por ello limita la dosis máxima de adrenalina en los anestésicos locales; la depresión cardiovascular, la bradicardia y las arritmias son más frecuentes con halotano que con sevoflurano; la disfunción hepática inducida por halotano es mucho más rara en los niños prepuberales que en los adultos [[K7 s. 1684–1685]]. Los volátiles deprimen la ventilación en los lactantes más que en los niños mayores [[K7 s. 1685]]. El sevoflurano, por su parte, tiene un índice terapéutico mayor que el halotano, causa menos depresión cardiaca y arritmias, rara vez provoca irritación de la vía aérea, contención de la respiración o laringoespasmo durante la inducción, es el que menos deprime la ventilación y no se ha notificado nefrotoxicidad por fluoruro en niños; por todo ello es el agente preferido en la inducción inhalatoria pediátrica [[K7 s. 1671, 1685]]. El despertar tras sevoflurano y desflurano es rápido, pero ambos se asocian, sobre todo en los niños pequeños, con <strong>agitación o delirio al despertar</strong>; por eso algunos clínicos cambian a isoflurano para el mantenimiento tras la inducción con sevoflurano [[K7 s. 1685]].</p>

  <p>En lactantes y niños pequeños, por el gran volumen de distribución, la necesidad de propofol por kilogramo es mayor que en el adulto; en cambio, en niños críticos en cuidados intensivos no se recomienda la sedación prolongada con propofol por el síndrome de infusión de propofol, asociado a mortalidad [[K7 s. 1685]]. Dado que los recién nacidos son sensibles a los barbitúricos y que el aclaramiento y la unión a proteínas del tiopental son bajos, se prefiere una dosis de inducción menor que en los lactantes (<code>3–4 mg/kg</code> frente a <code>5–6 mg/kg</code>) [[K7 s. 1685–1686]]. Los opioides son más potentes en el recién nacido; como la conjugación hepática y el aclaramiento renal de metabolitos están disminuidos, la morfina (en especial en dosis repetidas) debe usarse con precaución; en los niños mayores el elevado flujo sanguíneo hepático acelera la biotransformación, y el remifentanilo, pese a su elevado aclaramiento, tiene una semivida de eliminación similar a la del adulto [[K7 s. 1686]]. En niños sin acceso venoso, la dexmedetomidina intranasal a <code>1–2 mcg/kg</code> es una opción práctica de sedación [[K7 s. 1686]].</p>

  <table class="tablo kl19a-tablo">
    <thead>
      <tr>
        <th>Agente intravenoso</th>
        <th>Diferencia farmacocinética pediátrica</th>
        <th>Dosis y advertencia crítica de seguridad</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>Propofol</td>
        <td>En lactantes y niños pequeños, gran volumen de distribución, semivida de eliminación corta y alto aclaramiento plasmático [[K7 s. 1685]]</td>
        <td>Se requieren una dosis de inducción mayor y una velocidad de infusión de mantenimiento más alta (hasta <code>250 mcg/kg/min</code>); la recuperación tras un bolo único no difiere de la del adulto y puede ser más rápida tras una infusión. En UCI, la sedación prolongada en el niño crítico no se recomienda por el <strong>síndrome de infusión de propofol</strong> (rabdomiólisis, acidosis metabólica, inestabilidad hemodinámica, hepatomegalia, fracaso multiorgánico; mortalidad); en el adulto se ha notificado en especial con dosis <code>&gt;5 mg/kg/h</code> [[K7 s. 1685]]</td>
      </tr>
      <tr>
        <td>Tiopental</td>
        <td>En los niños mayores, semivida más corta y alto aclaramiento; en cambio, en los recién nacidos la unión a proteínas es escasa, la semivida es larga y el aclaramiento es bajo [[K7 s. 1685–1686]]</td>
        <td>La dosis de inducción es de <code>5–6 mg/kg</code> en lactantes y de <code>3–4 mg/kg</code> en recién nacidos, sensibles a los barbitúricos [[K7 s. 1686]]</td>
      </tr>
      <tr>
        <td>Opioides (morfina, remifentanilo)</td>
        <td>Los opioides son más potentes en el recién nacido; el CYP450 madura al final del periodo neonatal, y la conjugación de la morfina y el aclaramiento renal de metabolitos son bajos en el recién nacido [[K7 s. 1686]]</td>
        <td>En el recién nacido la morfina debe usarse con precaución, en especial en dosis repetidas; el aclaramiento de remifentanilo está aumentado en el recién nacido y el lactante, pero la semivida de eliminación es similar a la del adulto [[K7 s. 1686]]</td>
      </tr>
      <tr>
        <td>Ketamina, midazolam, dexmedetomidina, etomidato</td>
        <td>La ketamina puede requerir una dosis algo mayor en el recién nacido y el lactante, con diferencia mínima, y su farmacocinética no difiere de forma notable de la del adulto; el midazolam tiene el aclaramiento más rápido entre las benzodiazepinas, aunque en el recién nacido su aclaramiento es claramente bajo; el etomidato no se ha estudiado lo suficiente en menores de 10 años (en el niño mayor su perfil es similar al del adulto) [[K7 s. 1686]]</td>
        <td>En niños sin acceso venoso, la dexmedetomidina puede administrarse por vía intranasal a <code>1–2 mcg/kg</code> para la sedación [[K7 s. 1686]]</td>
      </tr>
    </tbody>
  </table>

  <p class="atlas-not"><strong>Nota del Atlas:</strong> En la Tabla 42–3, el libro indica el nivel terapéutico de la aminofilina como <code>10–20 mg/mL</code>; lo correcto es <code>10–20 mcg/mL</code> [[K7 s. 1678]].</p>

  ${sekil('kl19a_inh_iv', 'CAM pediátrica aproximada por edad (Tabla 42–4) y diferencias farmacocinéticas', [
    'El sevoflurano es el único agente que no muestra aumento de la CAM entre el recién nacido y el lactante, y se elige en la inducción [[K7 s. 1671, 1684–1685]].',
    'El 70–75% de agua corporal total aumenta el Vd; la menor unión a proteínas incrementa la toxicidad de la bupivacaína libre; la administración prolongada de propofol en la UCI conlleva riesgo de síndrome de infusión de propofol (SIP) [[K7 s. 1683, 1685]].'
  ], 'Los valores de CAM se han dibujado con los puntos medios de la Tabla 42–4 de K7; los rangos se dan en el cuadro de lectura [[K7 s. 1684]].')}
</section>

<section class="wrap blk ders-sec" id="kl19a-kas">
  <h2>Relajantes musculares y seguridad de la succinilcolina en pediatría</h2>
  <p class="intro">El menor tiempo de circulación acelera la acción de todos los relajantes musculares; sin embargo, por el riesgo de arritmia y hiperpotasemia potencialmente mortales en los niños, se evita la succinilcolina en la intubación rutinaria.</p>

  <p>En Norteamérica, en la inducción pediátrica se usan relajantes musculares con menos frecuencia que en los adultos; en la mayoría de los niños se realiza una inducción inhalatoria y, tras colocar el catéter IV, se coloca la ML o el TET con combinaciones de propofol, opioide o lidocaína [[K7 s. 1686]]. Debido al corto tiempo de circulación en los niños, el inicio de acción de todos los relajantes musculares es hasta un <code>50%</code> más rápido que en los adultos [[K7 s. 1686]].</p>

  <p>La respuesta de los recién nacidos a los relajantes musculares no despolarizantes es variable: aunque se ha sugerido que en los prematuros la unión neuromuscular inmadura aumenta la sensibilidad (no demostrado), esto se compensa con el compartimento extracelular desproporcionadamente grande que reduce la concentración (demostrado) [[K7 s. 1687]]. Los lactantes suelen requerir una dosis de no despolarizantes menor que los niños mayores (el cisatracurio puede ser una excepción); por otro lado, los niños mayores pueden necesitar, por peso, dosis de fármacos como el atracurio mayores que las de los adultos [[K7 s. 1687]]. En el recién nacido, con función hepática inmadura, se prolonga el efecto de <code>rocuronio</code>, <code>vecuronio</code> y <code>pancuronio</code>, que se eliminan sobre todo por metabolismo hepático, mientras que <code>atracurio</code> y <code>cisatracurio</code>, que se degradan con independencia del hígado, muestran una duración de acción corta a intermedia fiable incluso en lactantes pequeños sometidos a procedimientos breves [[K7 s. 1687–1688]]. Los niños con escoliosis por distrofia muscular son propensos a arritmias cardiacas y a los efectos indeseables de la succinilcolina (hiperpotasemia, mioglobinuria, contractura muscular sostenida) [[K7 s. 1672]].</p>

  <table class="tablo kl19a-tablo">
    <caption>DE95 aproximada (dosis que suprime el 95% de la contracción evocada), con anestesia N2O/O2, mg/kg (Tabla 42–5) [[K7 s. 1686–1687]]</caption>
    <thead><tr><th>Agente</th><th>Lactante</th><th>Niño</th></tr></thead>
    <tbody>
      <tr><td>Succinilcolina</td><td>0,7</td><td>0,4</td></tr>
      <tr><td>Atracurio</td><td>0,25</td><td>0,35</td></tr>
      <tr><td>Cisatracurio</td><td>0,05</td><td>0,06</td></tr>
      <tr><td>Rocuronio</td><td>0,25</td><td>0,4</td></tr>
      <tr><td>Vecuronio</td><td>0,05</td><td>0,08</td></tr>
      <tr><td>Pancuronio</td><td>0,07</td><td>0,09</td></tr>
    </tbody>
  </table>

  <div class="card">
    <p><strong>Normas de seguridad de la succinilcolina, rocuronio y reversión del bloqueo muscular:</strong></p>
    <ul>
      <li><strong>Dosis de succinilcolina:</strong> En niños y adultos, <code>1–1,5 mg/kg</code> IV proporciona el inicio más rápido, mientras que a los lactantes se les administran <code>2–3 mg/kg IV</code> por su mayor volumen de distribución por kilogramo (la diferencia desaparece al calcular la dosis por superficie corporal) [[K7 s. 1686]]. Si no hay acceso venoso, en urgencias como el estómago lleno puede emplearse <code>succinilcolina 4–6 mg/kg IM</code> (+ <code>atropina 0,02 mg/kg IM</code>) o <code>2 mg/kg por vía intralingual</code> en la línea media [[K7 s. 1688]].</li>
      <li><strong>Complicaciones graves y prohibición de uso rutinario:</strong> Los niños son mucho más propensos que los adultos a las arritmias cardiacas, la <strong>hiperpotasemia</strong>, la rabdomiólisis, la mioglobinemia, el espasmo del masetero y la hipertermia maligna asociados a la succinilcolina (¡en especial los que tienen escoliosis por distrofia muscular!) [[K7 s. 1671–1672, 1687]]. Si se produce una parada cardiaca en un niño tras la succinilcolina, debe iniciarse de inmediato el tratamiento de la hiperpotasemia y, si es necesario, realizar una reanimación prolongada que incluya circulación extracorpórea [[K7 s. 1671, 1688]]. Dado que sin atropina previa pueden producirse bradicardia profunda y parada sinusal con la primera dosis, en los niños se administra <strong>al menos 0,1 mg de atropina</strong> antes de la succinilcolina [[K7 s. 1671, 1688]]. Por estas razones se evita la succinilcolina en la intubación electiva rutinaria de niños y adolescentes; las indicaciones IV generalmente aceptadas son la inducción de secuencia rápida con el estómago «lleno» y el <strong>laringoespasmo</strong> que no responde a la ventilación con presión positiva [[K7 s. 1688]].</li>
      <li><strong>Rocuronio y reversión:</strong> Por ser el no despolarizante de inicio más rápido, para la intubación pediátrica rutinaria se prefiere <code>rocuronio 0,6 mg/kg IV</code>; en la inducción de secuencia rápida se usan <code>0,9–1,2 mg/kg</code> si no supone un problema la larga duración de acción (hasta <code>90 min</code>), y puede administrarse <code>1,0–1,5 mg/kg IM</code> (efecto en <code>3–4 min</code>) como único no despolarizante estudiado por vía intramuscular [[K7 s. 1688]]. El bloqueo neuromuscular debe monitorizarse siempre con un estimulador de nervio periférico; mientras que antes se usaban neostigmina (<code>0,03–0,07 mg/kg</code>) o edrofonio (<code>0,5–1 mg/kg</code>) + glicopirrolato (<code>0,01 mg/kg</code>) o atropina (<code>0,01–0,02 mg/kg</code>), hoy el antagonista específico <strong>sugammadex</strong> es el agente preferido para rocuronio y vecuronio [[K7 s. 1688]].</li>
    </ul>
  </div>

  <p class="atlas-not"><strong>Nota del Atlas:</strong> El libro (p. 1672) indica que los pacientes con escoliosis por distrofia muscular son propensos a la «hipertensión maligna»; se trata de un error de imprenta, lo correcto es hipertermia maligna [[K7 s. 1672]].</p>

  ${sekil('kl19a_kasgevsetici', 'Elección del relajante muscular pediátrico y algoritmo de seguridad de la succinilcolina', [
    'Con un tiempo de circulación corto, el inicio es hasta un 50% más rápido; en la intubación electiva rutinaria del niño se evita la succinilcolina [[K7 s. 1686–1688]].',
    'En la ISR urgente con estómago lleno o en el laringoespasmo refractario, se administra succinilcolina tras ≥0,1 mg de atropina; en la intubación rutinaria se elige rocuronio (en el recién nacido, atracurio/cisatracurio) [[K7 s. 1687–1688]].'
  ])}
</section>

<section class="wrap blk ders-sec" id="kl19a-p1">
  <h2>Part I · Práctica de MTF (varios enunciados de verdadero o falso)</h2>
  <p class="intro">3 preguntas de V/F de cinco ítems basadas en la anatomía y la fisiología pediátricas, los agentes inhalatorios/IV y las diferencias de los relajantes musculares del capítulo 42 de K7.</p>
  <div class="soru-kutu" data-viz="mtf" data-q="kl19a-1"></div>
  <div class="soru-kutu" data-viz="mtf" data-q="kl19a-2"></div>
  <div class="soru-kutu" data-viz="mtf" data-q="kl19a-3"></div>
</section>

<section class="wrap blk ders-sec" id="kl19a-p2">
  <h2>Part II · SOE 3 · Anestesia clínica</h2>
  <div class="card soe-soru">
    <p><strong>Escenario.</strong> Un recién nacido de 4 semanas y 3,2 kg de peso ingresa en quirófano para una reparación urgente de hernia inguinal. La temperatura del quirófano es de 20°C y el paciente no tiene acceso venoso previo. Se planea una inducción inhalatoria.</p>
    <p><strong>Pregunta.</strong> Explique las principales vulnerabilidades fisiológicas de este recién nacido en cuanto a respiración, vía aérea, aparato cardiovascular y termorregulación, y explique qué anestésico inhalatorio elegiría, cómo conservaría el calor y qué relajante muscular utilizaría si fuera necesario.</p>
  </div>
  <h3>Esquema de respuesta</h3>
  <ol class="iskelet">
    <li><strong>Fragilidad de la vía aérea y respiratoria:</strong> El recién nacido tiene cabeza/lengua grandes, laringe anterior a la altura de C4, epiglotis larga y el cartílago cricoides como punto más estrecho; respira obligatoriamente por la nariz hasta los ~5 meses [[K7 s. 1673]]. Por el diafragma/intercostales débiles y la caja torácica distensible, la CRF es baja; debido al elevado consumo de O2 de 6–8 mL/kg/min y a que la hipoxia deprime la respiración, en la apnea se desarrolla rápidamente hipoxemia [[K7 s. 1673]].</li>
    <li><strong>Manejo cardiovascular:</strong> Como el ventrículo izquierdo rígido fija el volumen sistólico, el gasto cardiaco depende directamente de la frecuencia cardiaca; por los barorreceptores inmaduros y la escasa vasoconstricción compensadora, la hipovolemia cursa con hipotensión sin taquicardia, y con la estimulación vagal o la hipoxia pueden aparecer rápidamente bradicardia y asistolia [[K7 s. 1675–1676]].</li>
    <li><strong>Protección térmica y metabólica:</strong> Un entorno de 20°C, los líquidos a temperatura ambiente y los gases secos conducen rápidamente a la hipotermia; la termogénesis de la grasa parda es limitada en el recién nacido y se suprime con los volátiles; incluso una hipotermia leve provoca aumento de la RVP, arritmia, depresión respiratoria y retraso en el despertar [[K7 s. 1671, 1676–1677]]. Se debe monitorizar la temperatura, calentar el ambiente, los gases y los líquidos y vigilar la aparición de hipoglucemia, dado que la reserva de glucógeno es limitada [[K7 s. 1672, 1677]].</li>
    <li><strong>Elección inhalatoria y farmacológica:</strong> Por el elevado cociente ventilación minuto/CRF y el bajo coeficiente sangre/gas, la FA/FI aumenta rápidamente y crea riesgo de sobredosis; el sevoflurano se prefiere porque no muestra aumento de la CAM entre el recién nacido y el lactante y por su mínima depresión de la vía aérea y cardiaca [[K7 s. 1671, 1684–1685]]. El Vd de los fármacos hidrosolubles es grande (70–75% de agua total); como el aclaramiento hepático es inmaduro, en un procedimiento corto puede preferirse atracurio o cisatracurio, independientes del hígado, y se evita la succinilcolina en la intubación rutinaria (si se va a administrar, es imprescindible atropina previa ≥0,1 mg) [[K7 s. 1683, 1687–1688]].</li>
  </ol>
  <div class="note"><b>Dibuje/Explique.</b> En el examen, enumere con claridad las 5 diferencias anatómicas básicas entre la vía aérea del lactante y la del adulto (cabeza/lengua grandes, respiración nasal obligada, laringe anterior a la altura de C4, epiglotis larga, estrechez a nivel del cricoides) y la excepción de la CAM del sevoflurano.</div>
  <div class="note plain"><b>Posibles preguntas adicionales.</b> El examinador puede preguntar cuál es el primer tratamiento en un niño que sufre una parada cardiaca tras la succinilcolina (tratamiento de la hiperpotasemia + RCP prolongada/CEC) o cuáles son los signos del síndrome de infusión de propofol en la UCI.</div>
</section>

<section class="wrap blk ders-sec" id="kl19a-ozet">
  <h2>Resumen</h2>
  <ul class="ozet">
    <li>Los recién nacidos respiran obligatoriamente por la nariz hasta los <code>~5 meses</code>, en los niños de <code>&lt;5 años</code> el punto más estrecho es el <strong>cartílago cricoides</strong> y, por la CRF baja y el VO2 de <code>6–8 mL/kg/min</code>, desaturan rápidamente en la apnea; la hipoxia/hipercapnia pueden deprimir la respiración [[K7 s. 1670, 1673]].</li>
    <li>Como el volumen sistólico del ventrículo izquierdo inmaduro es fijo, el gasto cardiaco <strong>depende de la frecuencia cardiaca</strong>; la bradicardia progresa rápidamente a asistolia y la hipovolemia puede dar hipotensión sin taquicardia [[K7 s. 1675–1676]].</li>
    <li>La gran superficie corporal facilita la hipotermia (↑ RVP, arritmia, retraso en el despertar); la termogénesis de la grasa parda se suprime con los volátiles, el riñón madura entre los <code>6 meses y los 2 años</code> y los fármacos se administran por líneas de bajo espacio muerto [[K7 s. 1671–1672, 1677]].</li>
    <li>La elevada proporción de agua corporal total (<code>70–75%</code>) aumenta el Vd de los fármacos hidrosolubles; el sevoflurano es el único agente que no muestra aumento de la CAM entre el recién nacido y el lactante y se elige en la inducción inhalatoria; la sedación prolongada con propofol en la UCI no se recomienda por el riesgo de síndrome de infusión de propofol (SIP) [[K7 s. 1683–1685]].</li>
    <li>La succinilcolina no se usa en la intubación pediátrica rutinaria (hiperpotasemia, rabdomiólisis, parada sinusal → atropina ≥0,1 mg; indicación IV: ISR con estómago lleno, laringoespasmo que no responde a la ventilación con presión positiva); destacan la dosis de <code>2–3 mg/kg</code> en el lactante, el rocuronio a <code>0,6–1,2 mg/kg</code> y el sugammadex en la reversión [[K7 s. 1686–1688]].</li>
  </ul>
  <div data-viz="tamam" data-modul="klinik" data-bolum="19a"></div>
  <nav class="ders-gec" aria-label="Entre lecciones">
    <a href="#/dersler/klinik/18e">← Anterior: Reanimación fetal y neonatal y cirugía no obstétrica en la gestante</a>
    <a href="#/dersler/klinik/19b">Siguiente: Riesgo pediátrico, preparación preoperatoria, inducción y vía aérea →</a>
  </nav>
</section>
`,
  };

  function soru(no, kok, kaynak, onermeler) {
    return { no, kok, kaynak, kagit: 'Paper B · Anestesia clínica', onermeler };
  }

  VERI.sorular['kl19a-1'] = soru(
    1,
    '¿Cuáles de las siguientes afirmaciones sobre el desarrollo respiratorio, de la vía aérea superior y cardiovascular en recién nacidos y lactantes son correctas?',
    'K7 Capítulo 42 · Anestesia pediátrica',
    [
      {
        t: 'En los niños menores de 5 años, el punto más estrecho de la vía aérea no es la apertura glótica (cuerdas vocales), sino el cartílago cricoides subglótico.',
        d: true,
        n: 'Verdadero. En menores de 5 años, el punto más estrecho de la vía aérea es el cartílago cricoides; en los adultos son las cuerdas vocales/la glotis [[K7 s. 1673]].'
      },
      {
        t: 'En recién nacidos y lactantes, la hipoxia y la hipercapnia aumentan con fuerza la ventilación minuto, como en los adultos, y así preservan la respiración.',
        d: false,
        n: 'Falso. En recién nacidos y lactantes las respuestas ventilatorias a la hipoxia y la hipercapnia no están plenamente desarrolladas; a diferencia de los adultos, la hipoxia y la hipercapnia pueden deprimir la respiración [[K7 s. 1673]].'
      },
      {
        t: 'En los recién nacidos, por el ventrículo izquierdo inmaduro y poco distensible, el volumen sistólico es relativamente fijo y el gasto cardiaco depende en gran medida de la frecuencia cardiaca.',
        d: true,
        n: 'Verdadero. Por ello, la estimulación vagal, la hipoxia o una dosis excesiva de anestésico provocan rápidamente bradicardia y una caída grave del gasto cardiaco [[K7 s. 1670, 1675]].'
      },
      {
        t: 'En recién nacidos y lactantes, la glotis se sitúa a la altura de la vértebra C6, como en los adultos.',
        d: false,
        n: 'Falso. En el lactante la laringe es más anterior y alta: la glotis está a la altura de C4, frente a C6 en el adulto [[K7 s. 1673]].'
      },
      {
        t: 'La hipotermia leve reduce de forma notable la resistencia vascular pulmonar en los recién nacidos y acelera el despertar de la anestesia.',
        d: false,
        n: 'Falso. Incluso una hipotermia leve aumenta la resistencia vascular pulmonar, retrasa el despertar de la anestesia y provoca arritmias y mayor sensibilidad a los fármacos [[K7 s. 1671, 1676–1677]].'
      }
    ]
  );

  VERI.sorular['kl19a-2'] = soru(
    2,
    '¿Cuáles de las siguientes afirmaciones sobre las diferencias farmacocinéticas, los agentes inhalatorios y los anestésicos intravenosos en pacientes pediátricos son correctas?',
    'K7 Capítulo 42 · Anestesia pediátrica',
    [
      {
        t: 'Como el agua corporal total de los recién nacidos (70–75%) es mayor que la de los adultos, el volumen de distribución (Vd) de los fármacos hidrosolubles es pequeño.',
        d: false,
        n: 'Falso. Debido a la elevada proporción de agua corporal total, el volumen de distribución de muchos fármacos hidrosolubles (por ejemplo, los relajantes musculares) es proporcionalmente MAYOR en recién nacidos y lactantes [[K7 s. 1683]].'
      },
      {
        t: 'A diferencia de otros agentes halogenados, no se ha podido demostrar un aumento de la CAM del sevoflurano entre recién nacidos y lactantes.',
        d: true,
        n: 'Verdadero. En los demás halogenados la CAM es mayor en el lactante que en el recién nacido, pero con el sevoflurano no se observa este aumento; por su elevado índice terapéutico se prefiere en la inducción [[K7 s. 1671, 1684–1685]].'
      },
      {
        t: 'En los recién nacidos, al disminuir la unión de los anestésicos locales (en especial la bupivacaína) a las proteínas plasmáticas, el aumento del fármaco libre puede elevar el riesgo de toxicidad sistémica.',
        d: true,
        n: 'Verdadero. La menor unión a proteínas aumenta la fracción libre de bupivacaína y eleva el riesgo de toxicidad [[K7 s. 1683]].'
      },
      {
        t: 'La dosis de inducción de tiopental es de 5–6 mg/kg en lactantes y de 3–4 mg/kg en recién nacidos, que son muy sensibles a los barbitúricos y tienen un aclaramiento alterado.',
        d: true,
        n: 'Verdadero. Los niños mayores requieren dosis de tiopental superiores a las del adulto, mientras que en los recién nacidos la dosis es menor porque la unión a proteínas es escasa y la semivida es larga [[K7 s. 1685–1686]].'
      },
      {
        t: 'Como se metaboliza con rapidez, el propofol es la primera opción para la sedación prolongada de niños críticos en la unidad de cuidados intensivos con dosis superiores a 5 mg/kg/h.',
        d: false,
        n: 'Falso. En niños críticos en cuidados intensivos no se recomienda la sedación prolongada con propofol por el síndrome de infusión de propofol, asociado a mortalidad (rabdomiólisis, acidosis, fracaso multiorgánico); las dosis >5 mg/kg/h se destacan en casos de adultos [[K7 s. 1685]].'
      }
    ]
  );

  VERI.sorular['kl19a-3'] = soru(
    3,
    '¿Cuáles de las siguientes afirmaciones sobre el uso de bloqueantes neuromusculares en niños y la seguridad de la succinilcolina son correctas?',
    'K7 Capítulo 42 · Anestesia pediátrica',
    [
      {
        t: 'Si un niño sufre una parada cardiaca inmediatamente después de administrar succinilcolina, basta con administrar adrenalina según la pauta estándar; el tratamiento de la hiperpotasemia debe esperar al resultado de laboratorio.',
        d: false,
        n: 'Falso. En un niño que sufre una parada cardiaca tras la succinilcolina debe iniciarse de inmediato el tratamiento de la hiperpotasemia y, si es necesario, realizar una reanimación prolongada que incluya CEC [[K7 s. 1671, 1688]].'
      },
      {
        t: 'Como el tiempo de circulación en los niños es más corto que en los adultos, el inicio de acción de todos los relajantes musculares es hasta un 50% más rápido.',
        d: true,
        n: 'Verdadero. El menor tiempo de circulación reduce hasta un 50% el tiempo de latencia de todos los relajantes musculares [[K7 s. 1686]].'
      },
      {
        t: 'En niños, la succinilcolina es de primera elección en las intubaciones electivas rutinarias y en ningún caso es necesario administrar atropina previamente.',
        d: false,
        n: 'Falso. Por el riesgo de hiperpotasemia, arritmia, rabdomiólisis y HM, se evita la succinilcolina en la intubación electiva rutinaria; si se va a administrar, se da antes ≥0,1 mg de atropina para prevenir la parada sinusal [[K7 s. 1671, 1687–1688]].'
      },
      {
        t: 'En los lactantes, por el gran volumen de distribución por kilogramo, la dosis intravenosa de succinilcolina es de 2–3 mg/kg (1–1,5 mg/kg en el niño mayor).',
        d: true,
        n: 'Verdadero. Cuando la dosis se calcula por superficie corporal, esta diferencia entre el lactante y el niño mayor desaparece [[K7 s. 1686]].'
      },
      {
        t: 'Como la función hepática del recién nacido es inmadura, en procedimientos breves el atracurio o el cisatracurio proporcionan una duración de acción más predecible que el rocuronio y el vecuronio, que dependen del metabolismo hepático.',
        d: true,
        n: 'Verdadero. El atracurio y el cisatracurio son independientes de la biotransformación hepática y mantienen de forma fiable una duración corta a intermedia en lactantes pequeños [[K7 s. 1687–1688]].'
      }
    ]
  );
})();
