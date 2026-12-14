(function () {
  'use strict';

  VERI.sorular = VERI.sorular || {};

  function sekil(id, baslik, ekstra) {
    const ic = Array.isArray(ekstra)
      ? `<p class="viz-alt-metin">${baslik}:</p><ul>${ekstra.map((m) => `<li>${m}</li>`).join('')}</ul>`
      : `<p class="viz-alt-metin">${ekstra || baslik}</p>`;
    return `<div class="viz"><div class="viz-baslik">${baslik}</div><div data-viz="${id}">${ic}</div><p class="viz-cap" aria-live="polite"></p></div>`;
  }

  SAYFALAR['dersler/klinik/18d'] = {
    grup: 'dersler',
    eyebrow: 'Anestesia clínica · Capítulo 18 · Lección 18d',
    baslik: 'Embarazo complicado: preeclampsia/HELLP, hemorragia anteparto y posparto y embolia de líquido amniótico',
    lede: 'Prolapso del cordón umbilical y urgencias por presentación anómala, hemorragias anteparto, corioamnionitis y tocólisis pretérmino, preeclampsia grave/HELLP y manejo del magnesio, cardiopatía, embolia de líquido amniótico (ELA) y hemorragia posparto.',
    html: `
<nav class="wrap ders-nav" aria-label="En esta lección">
  <a href="#/dersler/klinik/18d" data-scroll="kl18d-kord-distosi">Prolapso del cordón y distocia</a>
  <a href="#/dersler/klinik/18d" data-scroll="kl18d-antepartum">Hemorragia anteparto</a>
  <a href="#/dersler/klinik/18d" data-scroll="kl18d-prom-preterm">RPM, corioamnionitis y parto pretérmino</a>
  <a href="#/dersler/klinik/18d" data-scroll="kl18d-preeklampsi">Preeclampsia, HELLP y MgSO4</a>
  <a href="#/dersler/klinik/18d" data-scroll="kl18d-kalp-afe">Cardiopatía y ELA</a>
  <a href="#/dersler/klinik/18d" data-scroll="kl18d-pph">Hemorragia posparto</a>
  <a href="#/dersler/klinik/18d" data-scroll="kl18d-p1">Part I</a>
  <a href="#/dersler/klinik/18d" data-scroll="kl18d-p2">Part II</a>
  <a href="#/dersler/klinik/18d" data-scroll="kl18d-ozet">Resumen</a>
</nav>

<section class="wrap blk ders-sec" id="kl18d-kord-distosi">
  <h2>Prolapso del cordón umbilical, distocia y malpresentaciones</h2>
  <p class="intro">En las urgencias mecánicas intraparto, como el prolapso del cordón umbilical y el atrapamiento de la cabeza fetal, la protección de la madre y del feto exige un cambio rápido de posición, una relajación uterina urgente o un parto urgente bajo anestesia general.</p>

  <p>El <strong>prolapso del cordón umbilical</strong> complica el <code>0,2–0,6%</code> de los partos, y la compresión del cordón conduce rápidamente a asfixia fetal [[K7 s. 1635]]. Los factores predisponentes son la longitud excesiva del cordón, la malpresentación (en especial la presentación de nalgas, que aumenta el riesgo de prolapso <code>más de 10 veces</code>), el bajo peso al nacer, la gran multiparidad (&gt;5 gestaciones), los embarazos múltiples y la rotura artificial de membranas [[K7 s. 1635, 1637]]. Se sospecha ante una bradicardia fetal brusca o desaceleraciones profundas y se confirma con la exploración física [[K7 s. 1635]]. En el tratamiento, hasta la cesárea urgente bajo anestesia general se coloca de inmediato a la paciente en Trendelenburg pronunciado o en posición genupectoral y se eleva manualmente la parte fetal que se presenta hacia la pelvis; si el feto no es viable, se permite el parto vaginal [[K7 s. 1635–1636]].</p>

  <p>En el <strong>parto disfuncional primario</strong> los umbrales definidos son los siguientes: fase latente prolongada, <code>&gt;20 h</code> en la nulípara y <code>&gt;14 h</code> en la multípara (cuello <code>≤4 cm</code> pero totalmente borrado); detención de la dilatación, ausencia de cambios durante <code>2 h</code> en la fase activa; fase activa prolongada, dilatación cervical <code>&lt;1,2 cm/h</code> en la nulípara y <code>&lt;1,5 cm/h</code> en la multípara; fase de desaceleración prolongada, enlentecimiento marcado tras <code>8 cm</code> (cuello edematoso que parece haber perdido el borramiento); segundo periodo prolongado (trastorno del descenso), descenso <code>&lt;1 cm/h</code> en la nulípara y <code>&lt;2 cm/h</code> en la multípara, y detención del descenso, ausencia de progreso de <code>1 cm</code> pese a un pujo adecuado [[K7 s. 1636]]. La etiología son, con mayor probabilidad, contracciones ineficaces que se desarrollan sin un foco miometrial dominante de estimulación [[K7 s. 1636]]. El tratamiento de elección del trastorno contráctil es la oxitocina intravenosa (iniciada a <code>1–6 mU/min</code> y aumentada según el protocolo en <code>1–6 mU/min</code> cada <code>15–40 minutos</code>) [[K7 s. 1636]]. El uso de la amniotomía es controvertido; mientras la madre y el feto toleren el parto prolongado se mantiene una actitud expectante, pero si fracasa la prueba de oxitocina o existe malpresentación o desproporción cefalopélvica, se requiere un parto vaginal instrumental o una cesárea [[K7 s. 1636]].</p>

  <p>La <strong>presentación de nalgas</strong> complica el <code>3–4%</code> de los partos y aumenta de forma notable la morbilidad y la mortalidad tanto maternas como fetales [[K7 s. 1637]]. Después de la <code>semana 34</code> de gestación y antes del inicio del parto puede intentarse la versión cefálica externa (VCE); no obstante, el feto puede volver espontáneamente a la presentación de nalgas antes de que comience el trabajo de parto, y algunos obstetras administran un tocolítico durante el procedimiento [[K7 s. 1637]]. La analgesia epidural con <code>lidocaína al 2% + fentanilo</code> puede facilitar la VCE y aumentar la tasa de éxito; aunque la VCE tiene éxito en el <code>75%</code> de las pacientes, puede causar desprendimiento de placenta y compresión del cordón y requerir una cesárea urgente [[K7 s. 1637]]. Como tras el parto vaginal del tronco pueden quedar atrapados los hombros o la cabeza, algunos obstetras eligen la cesárea en todos los casos de nalgas; si se opta por el parto vaginal, por lo general se requiere una extracción parcial de nalgas manual o con fórceps [[K7 s. 1637]]. Si el parto está bien establecido antes de la epidural, la analgesia epidural no parece aumentar la necesidad de extracción y, al relajar el periné, puede reducir la probabilidad de atrapamiento de la cabeza; en cambio, incluso en una cesárea con anestesia regional, si la cabeza fetal queda atrapada en el útero, este puede relajarse con un agente volátil mediante anestesia general endotraqueal rápida o con <code>50–100 mcg de nitroglicerina</code> IV [[K7 s. 1637]].</p>

  <p>En las <strong>presentaciones de vértice anómalas</strong>, cuando el occipucio fetal no rota espontáneamente hacia delante, la presentación occipitoposterior persistente causa un parto más largo y doloroso; por lo general se requiere rotación manual, con ventosa o con fórceps, pero aumenta el riesgo de lesión materna y fetal; la anestesia regional facilita la rotación y el parto con fórceps al proporcionar analgesia perineal y relajación pélvica [[K7 s. 1637]]. La presentación de cara, con hiperextensión de la cabeza, suele requerir cesárea; en la presentación compuesta, en la que una extremidad entra en la pelvis junto con la cabeza o las nalgas, el parto vaginal suele ser posible porque la extremidad a menudo se retrae a medida que avanza el parto [[K7 s. 1637]]. La <strong>distocia de hombros</strong> (atrapamiento del hombro contra la sínfisis del pubis, <code>0,2–2%</code>) es una de las principales causas de lesiones al nacer, es difícil de predecir y su factor de riesgo más importante es la macrosomía fetal; como un retraso durante las maniobras puede causar asfixia fetal, si no hay catéter epidural puede ser necesaria una anestesia general urgente [[K7 s. 1638]]. Los <strong>embarazos múltiples</strong> (<code>~1:150</code> partos) se complican con frecuencia con presentación de nalgas y prematuridad; puede requerirse anestesia para la versión, la extracción o la cesárea, y el segundo bebé (y los siguientes) suele estar más deprimido y asfíctico que el primero [[K7 s. 1638]]. La anestesia regional puede reducir al mínimo la necesidad de sedantes/analgésicos, acortar el intervalo entre los dos bebés y mejorar el estado ácido-base del segundo gemelo; sin embargo, en los embarazos múltiples, sobre todo tras un bloqueo regional, es marcada la tendencia a la hipotensión por compresión aortocava [[K7 s. 1638]].</p>

  ${sekil('kl18d_distosi', 'Mecanismo del prolapso de cordón y curva del parto disfuncional', 'Compresión del cordón y trazado de la frecuencia cardiaca fetal en un corte pélvico sagital; umbrales del parto en la curva de dilatación cervical–tiempo.')}
  ${sekil('kl18d_distosi_res', 'Posición genupectoral y elevación manual en el prolapso del cordón umbilical', 'Con las caderas en el punto más alto, los dedos enguantados mantienen la cabeza fetal por encima de la estrecho superior de la pelvis y reducen la presión sobre el cordón prolapsado. [[K7 s. 1635–1636]]')}
</section>

<section class="wrap blk ders-sec" id="kl18d-antepartum">
  <h2>Hemorragia anteparto: placenta previa, desprendimiento y rotura uterina</h2>
  <p class="intro">La hemorragia anteparto es una de las principales causas de morbilidad materna grave en la anestesia obstétrica; la presencia de dolor, la posibilidad de hemorragia oculta y el desarrollo de coagulopatía determinan la estrategia anestésica urgente; las causas son la atonía uterina, la placenta previa, el desprendimiento de placenta y la rotura uterina [[K7 s. 1638]].</p>

  <table class="tablo kl18d-tablo">
    <thead>
      <tr>
        <th>Tabla y frecuencia</th>
        <th>Clínica y fisiopatología</th>
        <th>Manejo anestésico y advertencia crítica</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>Placenta previa (<code>~0,5%</code>)</td>
        <td>Implantación de la placenta por delante de la parte fetal que se presenta; aumentan el riesgo la cesárea previa, la miomectomía, la multiparidad, la edad avanzada y la placenta grande [[K7 s. 1638–1639]]. El signo clásico es la <strong>hemorragia vaginal indolora</strong>; la previa anterior aumenta el riesgo de hemorragia excesiva en la cesárea [[K7 s. 1639]].</td>
        <td>En la hemorragia leve–moderada, reposo en cama a las <code>&lt;37 sem</code>; a las <code>&gt;37 sem</code> por lo general cesárea (rara vez parto vaginal en casos leves de implantación baja) [[K7 s. 1639]]. En la hemorragia activa o la inestabilidad se requieren dos catéteres IV de gran calibre, sangre disponible y cesárea urgente con anestesia general; como el segmento uterino inferior se contrae mal, la hemorragia puede continuar tras el parto [[K7 s. 1639]].</td>
      </tr>
      <tr>
        <td>Desprendimiento de placenta (<code>1–2%</code>)</td>
        <td>Desprendimiento prematuro de la placenta normal; la mayoría son leves (grado I) y hasta el <code>25%</code> son graves (grado III) [[K7 s. 1639]]. Son factores de riesgo la hipertensión, el traumatismo, el cordón corto, la RPM prolongada, el alcohol/la cocaína y la anomalía uterina [[K7 s. 1639]]. Se presenta con <strong>hemorragia vaginal dolorosa</strong> + sensibilidad uterina; la hemorragia puede quedar oculta dentro del útero [[K7 s. 1639]].</td>
        <td>El fibrinógeno desciende a <code>150–250 mg/dL</code> en el grado moderado y, con muerte fetal, típicamente a <code>&lt;150 mg/dL</code>; por la activación del plasminógeno + tromboplastina tisular se desarrolla CID (descenso de plaquetas y de los factores V y VIII, aumento de los productos de degradación de la fibrina) [[K7 s. 1639–1640]]. El desprendimiento grave requiere cesárea urgente y transfusión masiva, con factores de coagulación y plaquetas [[K7 s. 1639–1640]].</td>
      </tr>
      <tr>
        <td>Rotura uterina (<code>1:1000–3000</code>)</td>
        <td>(1) Dehiscencia de cicatriz de cesárea clásica (PVTC) / miomectomía extensa; (2) iatrogénica (fórceps, maniobra intrauterina); (3) rotura espontánea por contracción hipertónica en el parto prolongado (en especial con oxitocina), desproporción fetopélvica o un útero muy grande, fino y débil; la reconstrucción uterina también se incluye en (1) [[K7 s. 1640]]. Se observan hemorragia visible, sufrimiento fetal, pérdida del tono uterino e hipotensión con hemorragia oculta en el abdomen [[K7 s. 1640]].</td>
        <td>Aunque se esté aplicando analgesia epidural durante el parto, la rotura se manifiesta con frecuencia con <strong>dolor abdominal continuo de inicio brusco e hipotensión</strong> [[K7 s. 1640]]. El tratamiento incluye reposición de volumen, laparotomía urgente, generalmente bajo anestesia general, y, si es preciso, histerectomía con o sin ligadura de la arteria ilíaca interna (hipogástrica) [[K7 s. 1640]].</td>
      </tr>
    </tbody>
  </table>

  <p>En el desprendimiento, la elección entre anestesia regional y general debe hacerse según la urgencia del parto, la estabilidad hemodinámica de la madre y la presencia de coagulopatía [[K7 s. 1639]]. En la placenta previa, aunque la hemorragia suele detenerse espontáneamente, en cualquier momento puede producirse una hemorragia masiva; en la hemorragia activa se canalizan dos vías de gran calibre, se repone el déficit intravascular y se tiene sangre disponible para la transfusión; el antecedente de placenta previa o de cesárea aumenta el riesgo de placentación anómala [[K7 s. 1639]]. En el desprendimiento de placenta, la ecografía abdominal puede apoyar el diagnóstico; pero como la hemorragia puede quedar oculta dentro del útero, la pérdida de sangre puede subestimarse, y el cuadro de CID debido a la fibrinólisis y a la liberación de tromboplastina tisular, sobre todo tras la muerte fetal, requiere reposición de factores de coagulación y plaquetas junto con la cesárea urgente [[K7 s. 1639–1640]]. De forma similar, como la rotura uterina cursa con hemorragia vaginal visible, sufrimiento fetal, pérdida del tono uterino o hipotensión acompañada de hemorragia oculta en el abdomen, requiere una reanimación volumétrica rápida y, por lo general, laparotomía urgente bajo anestesia general [[K7 s. 1640]].</p>

  ${sekil('kl18d_kanama', 'Hemorragia anteparto: placenta previa, desprendimiento de placenta y rotura uterina', 'Localización de la hemorragia en la previa, el desprendimiento y la rotura en un corte sagital del útero; frecuencia e indicador de fibrinógeno.')}
  ${sekil('kl18d_kanama_res', 'Anatomía de la hemorragia anteparto: previa, hematoma retroplacentario y rotura de cicatriz', 'A la izquierda, placenta previa que cubre el orificio interno; en el centro, hematoma retroplacentario en un desprendimiento fúndico; a la derecha, desgarro de espesor completo en una cicatriz antigua y coágulo intraabdominal. [[K7 s. 1638–1640]]')}
</section>

<section class="wrap blk ders-sec" id="kl18d-prom-preterm">
  <h2>RPM, corioamnionitis y parto pretérmino</h2>
  <p class="intro">La rotura prematura de membranas y el parto pretérmino exigen equilibrar el riesgo de infección y la inmadurez neonatal; los fármacos tocolíticos, además, crean interacciones importantes tanto en la anestesia general como en la regional.</p>

  <p>La <strong>rotura prematura de membranas (RPM)</strong> es la pérdida de líquido amniótico antes del inicio del parto; complica el <code>10%</code> de los embarazos y hasta el <code>35%</code> de los partos prematuros; son factores predisponentes el cuello corto, la RPM o el parto pretérmino previos, la infección, el embarazo múltiple, el polihidramnios y el tabaco [[K7 s. 1640]]. A diferencia de las secreciones vaginales normales, ácidas (pH &lt;6), el líquido amniótico alcalino (<code>pH &gt;7,1</code>) vira el papel de nitrazina de naranja a azul [[K7 s. 1640]]. En el <code>90%</code> de las pacientes el parto se inicia espontáneamente en 24 horas; por lo general, a las <code>&gt;34 semanas</code> está indicado el parto y a las <code>&lt;34 semanas</code> puede adoptarse una conducta expectante con antibióticos profilácticos, tocolíticos y dos dosis de glucocorticoide para acelerar la maduración pulmonar [[K7 s. 1640–1641]]. La rotura prolongada aumenta la corioamnionitis, el desprendimiento y la endometritis posparto [[K7 s. 1641]].</p>

  <p>La <strong>corioamnionitis</strong> es la infección de las membranas coriónica y amniótica (que puede afectar también a la placenta, el útero, el cordón y el feto); aparece hasta en el <code>1–2%</code> de los embarazos, suele (aunque no siempre) asociarse a rotura de membranas y se desarrolla por diseminación bacteriana ascendente desde la vagina hacia la cavidad amniótica, normalmente estéril, cuando el cuello se dilata o las membranas se rompen (más raramente por diseminación hematógena o retrógrada por las trompas de Falopio) [[K7 s. 1641]]. Sus principales complicaciones maternas son el parto prematuro o disfuncional, con frecuencia resuelto con cesárea, la infección intraabdominal, la septicemia y la hemorragia posparto; las fetales son la acidosis, la hipoxia y la septicemia [[K7 s. 1641]]. Son hallazgos principales la fiebre (<code>&gt;38 °C</code>), la taquicardia materna y fetal, la sensibilidad uterina, el líquido maloliente/purulento, la leucocitosis marcada (solo significativa si es excesiva, ya que la media normal en el parto es de <code>15 000/μL</code>) y la <code>PCR &gt;2 mg/dL</code>; la tinción de Gram del líquido de amniocentesis ayuda a descartar la infección [[K7 s. 1641]]. Aunque teóricamente se discute el riesgo de meningitis o absceso epidural, la evidencia muestra que este riesgo es muy bajo; si no hay septicemia manifiesta, trombocitopenia ni coagulopatía, la mayoría de los clínicos ofrece anestesia regional a las pacientes que han recibido tratamiento antibiótico [[K7 s. 1641]].</p>

  <p>El <strong>trabajo de parto pretérmino</strong> se inicia en las <code>semanas 20–37</code> (la complicación más frecuente del tercer trimestre; <code>~8%</code> de los nacidos vivos en EE. UU.); los factores maternos son los extremos de edad, la atención prenatal insuficiente, una constitución corporal inusual, la mayor actividad física, las infecciones, el antecedente de trabajo de parto pretérmino, el embarazo múltiple y otras enfermedades o complicaciones del embarazo [[K7 s. 1642]]. Las complicaciones son más frecuentes, en especial, en recién nacidos de <code>&lt;30 semanas</code> o <code>&lt;1500 g</code> [[K7 s. 1642]]. En un tercio de los partos prematuros se asocia RPM; la asociación de RPM y trabajo de parto pretérmino aumenta la probabilidad de compresión del cordón, y la presentación de nalgas, la del prolapso del cordón en el bebé pretérmino [[K7 s. 1642]]. Como la producción de surfactante no suele ser suficiente hasta después de la <code>semana 35</code>, la enfermedad de la membrana hialina (SDR) es frecuente, y el cráneo blando y poco calcificado predispone a la hemorragia intracraneal en el parto vaginal [[K7 s. 1642]]. Las guías actuales subrayan que el hecho de que las pruebas de madurez pulmonar fetal confirmen dicha madurez no justifica por sí solo adelantar el parto a término temprano, ya que los resultados en los nacidos a término temprano pese a que las pruebas indicaban madurez pulmonar han sido peores que en los partos a término completo [[K7 s. 1642]].</p>

  <div class="card">
    <p><strong>Tocólisis pretérmino e interacciones anestésicas:</strong></p>
    <ul>
      <li><strong>Objetivo de la tocólisis (&lt;35 semanas):</strong> retrasa el parto 48 horas en el <code>75%</code> de las pacientes para que actúe la betametasona, pero la evidencia de que prevenga a largo plazo el parto pretérmino es débil [[K7 s. 1642]].</li>
      <li><strong>Terbutalina (2,5–5 mg VO cada 4–6 h):</strong> por su efecto β1 además del β2, causa taquicardia, arritmias, isquemia miocárdica, hipotensión leve, hiperglucemia, hipopotasemia por desplazamiento intracelular (rara vez requiere tratamiento; puede aumentar la sensibilidad a los relajantes musculares) y, rara vez, edema pulmonar [[K7 s. 1642–1643]]. En la anestesia general debe actuarse con cautela con ketamina, efedrina e isoflurano [[K7 s. 1643]].</li>
      <li><strong>Magnesio (6 g en 30 min + 2–4 g/h), nifedipino y AINE:</strong> el magnesio favorece la hipotensión por vasodilatación y potencia los relajantes musculares; a las <code>&gt;32 semanas</code> la indometacina puede causar constricción ductal fetal transitoria y oligohidramnios [[K7 s. 1642–1643]].</li>
      <li><strong>Manejo del parto:</strong> si fracasa la tocólisis, para un parto vaginal controlado con pujos mínimos se opta por episiotomía, fórceps bajo y anestesia espinal o epidural que permita una relajación pélvica completa; la cesárea se realiza ante sufrimiento fetal, nalgas, restricción del crecimiento intrauterino o falta de progreso del parto; los tocolíticos residuales pueden alterar la contracción uterina tras el parto y los bebés pretérmino suelen requerir preparación para la reanimación antes del nacimiento [[K7 s. 1643]].</li>
    </ul>
  </div>

  ${sekil('kl18d_preterm', 'Trabajo de parto pretérmino, manejo de la RPM y prueba de nitrazina según la semana de gestación', 'Umbrales de RPM, tocólisis, indometacina y surfactante en la escala de semanas de gestación; escala de pH de la nitrazina.')}
</section>

<section class="wrap blk ders-sec" id="kl18d-preeklampsi">
  <h2>Trastornos hipertensivos: preeclampsia, HELLP y manejo del magnesio</h2>
  <p class="intro">La preeclampsia causa vasoconstricción generalizada, hipovolemia y daño de órganos por la disfunción vascular placentaria; con condiciones de coagulación adecuadas, la analgesia epidural continua es la primera opción, pues reduce la respuesta de estrés materna y el riesgo de la vía aérea.</p>

  <p>La hipertensión en el embarazo se clasifica en tres grupos principales: la hipertensión inducida por el embarazo (con frecuencia denominada preeclampsia), la hipertensión crónica previa a la gestación y la preeclampsia sobreañadida a la hipertensión crónica [[K7 s. 1643]]. La preeclampsia se define, por lo general en una mujer con presión arterial previamente normal, por una presión sistólica superior a <code>140 mm Hg</code> o una diastólica superior a <code>90 mm Hg</code> en dos mediciones separadas al menos 4 horas, después de la <code>semana 20</code> de gestación [[K7 s. 1643]]. La proteinuria (<code>&gt;300 mg/día</code> o una relación proteína/creatinina superior a <code>0,3</code>) no es obligatoria para el diagnóstico de preeclampsia, pero está presente en aproximadamente el <code>75%</code> de los casos [[K7 s. 1643–1644]]. Cuando aparecen convulsiones el cuadro se denomina eclampsia y, cuando la preeclampsia se acompaña de hemólisis, enzimas hepáticas elevadas y plaquetas bajas, síndrome HELLP [[K7 s. 1644]]. En Estados Unidos la preeclampsia complica aproximadamente el <code>7–10%</code> de los embarazos, mientras que la eclampsia es mucho más rara (1 de cada <code>10 000–15 000</code> embarazos); la preeclampsia grave causa o contribuye al <code>7%</code> de las muertes maternas y a cerca del <code>20%</code> de las muertes perinatales, y las muertes maternas se deben sobre todo a ictus, edema pulmonar, necrosis/rotura hepática o una combinación de estos [[K7 s. 1644]].</p>

  <p>En la fisiopatología, por la disfunción vascular placentaria aumenta la producción de <code>TXA2</code> (potente vasoconstrictor y estimulante de la agregación plaquetaria) y de <code>endotelina-1</code> (potente vasoconstrictor y activador plaquetario), mientras que disminuye la de <code>PGI2</code> (potente vasodilatador e inhibidor de la agregación) y de <code>óxido nítrico (NO)</code>; esta reactividad vascular intensa y el daño endotelial reducen la perfusión placentaria e inician una afectación orgánica generalizada [[K7 s. 1644]]. Los criterios de preeclampsia grave, además de los hallazgos estándar, son <code>PA &gt;160/110 mm Hg</code>, trombocitopenia (<code>&lt;100 000/μL</code>), proteinuria <code>&gt;5 g/día</code>, disfunción hepática, insuficiencia renal progresiva (creatinina sérica <code>&gt;1,1 mg/dL</code>), oliguria, edema pulmonar y síntomas del SNC (cefalea, alteraciones visuales); en las pacientes con síndrome HELLP puede producirse rotura hepática [[K7 s. 1644–1645]]. En la preeclampsia grave o la eclampsia los perfiles hemodinámicos varían mucho: en la mayoría de las gestantes la resistencia vascular sistémica es alta y las presiones de llenado cardiaco están en el límite inferior de la normalidad, pero el gasto cardiaco puede estar disminuido, normal o aumentado [[K7 s. 1646]].</p>

  <table class="tablo kl18d-tablo">
    <thead>
      <tr>
        <th>Sistema (Tabla 41–6)</th>
        <th>Complicaciones de la preeclampsia</th>
        <th>Implicación anestésica</th>
      </tr>
    </thead>
    <tbody>
      <tr>
        <td>Neurológico &amp; Pulmonar</td>
        <td>Cefalea, alteraciones visuales, hiperexcitabilidad, convulsiones, hemorragia intracraneal, edema cerebral; <strong>edema de la vía aérea superior</strong> y edema pulmonar [[K7 s. 1645]]</td>
        <td>El edema de la vía aérea aumenta el riesgo de intubación fallida; si no hay coagulopatía, la epidural continua en el parto es la primera opción porque evita la intubación [[K7 s. 1646]]</td>
      </tr>
      <tr>
        <td>Cardiovascular &amp; Renal</td>
        <td>Volumen intravascular disminuido, resistencia arteriolar aumentada, hipertensión, insuficiencia cardiaca; proteinuria, retención de Na, ↓ TFG, insuficiencia renal [[K7 s. 1645]]</td>
        <td>En los casos leves, atención habitual. En los graves, hay que estabilizar la PA y corregir la hipovolemia antes del bloqueo. En caso de HTA grave, edema u oliguria, debe valorarse la monitorización arterial invasiva y de la PVC, así como la fluidoterapia guiada por ecocardiografía [[K7 s. 1646–1647]]</td>
      </tr>
      <tr>
        <td>Hepático &amp; Hematológico</td>
        <td>Disfunción hepática, elevación de enzimas, hematoma, rotura; coagulopatía, trombocitopenia, disfunción plaquetaria, TTPa prolongado, hemólisis microangiopática [[K7 s. 1645–1646]]</td>
        <td>Antes de la anestesia regional se miden las plaquetas y la coagulación: se recomienda evitarla por debajo de <code>100 000/μL</code>, pero puede considerarse incluso con un recuento de <code>50 000/μL</code> si el valor es estable y la tromboelastografía (TEG) es normal [[K7 s. 1646–1647]]</td>
      </tr>
    </tbody>
  </table>

  <p>Si no hay coagulopatía, durante el trabajo de parto y el parto vaginal la anestesia epidural continua es la primera opción en la mayoría de las gestantes preeclámpticas; además, este enfoque protege a la paciente del riesgo de intubación fallida por edema grave de la vía aérea superior [[K7 s. 1646]]. Aunque se recomienda evitar la anestesia regional con un recuento de plaquetas inferior a <code>100 000/μL</code>, en casos seleccionados puede realizarse un bloqueo regional incluso con un recuento de <code>50 000/μL</code> cuando la cifra se mantiene estable y la tromboelastografía confirma una coagulación global normal [[K7 s. 1646–1647]].</p>

  <div class="card">
    <p><strong>Tratamiento antihipertensivo, protocolo de MgSO4 y anestesia para cesárea/parto:</strong></p>
    <ul>
      <li><strong>Control médico y tratamiento definitivo:</strong> el tratamiento consiste en reposo en cama, sedación, antihipertensivos repetidos (por lo general <code>5–10 mg IV de labetalol</code> o <code>5 mg IV de hidralazina</code>), <code>MgSO4</code> para prevenir la hiperreflexia y las convulsiones (<code>4 g</code> de carga + <code>1–3 g/h IV</code>, nivel terapéutico <code>4–6 mEq/L</code>) y corticoides si el feto es viable y la edad gestacional es de <code>≤33 semanas</code> [[K7 s. 1646]]. En la hipertensión grave, el edema pulmonar o la oliguria refractaria se requiere monitorización arterial/venosa central invasiva y puede necesitarse una infusión IV de vasodilatador; el tratamiento definitivo es el nacimiento del feto y el alumbramiento de la placenta [[K7 s. 1646]].</li>
      <li><strong>Enfermedad leve frente a grave y principios neuroaxiales:</strong> en la preeclampsia leve se aplica el enfoque estándar, y la espinal y la epidural producen descensos similares de la presión arterial; en la enfermedad grave, antes de la anestesia deben estabilizarse la hipertensión y la hipovolemia [[K7 s. 1646]]. Si se evita la hipotensión, la epidural continua disminuye la liberación de catecolaminas y aumenta la perfusión uteroplacentaria hasta un <code>75%</code>, y para corregir la hipovolemia pueden administrarse bolos cuidadosos de líquidos guiados por el análisis del contorno de la onda del pulso arterial o por ecocardiografía [[K7 s. 1647]]. La dosis de prueba con adrenalina es controvertida por las dudas sobre su fiabilidad y el riesgo de agravar la hipertensión; como las gestantes preeclámpticas son muy sensibles a los vasopresores, la hipotensión se corrige con dosis menores de lo habitual [[K7 s. 1647]]. Como la evidencia actual muestra que la anestesia espinal no reduce la presión arterial materna más que la epidural, en la cesárea ambas son opciones razonables [[K7 s. 1647]].</li>
      <li><strong>Anestesia general y toxicidad por MgSO4:</strong> en la hipertensión grave está indicada la monitorización de la presión intraarterial tanto en la anestesia general como en la regional; la respuesta hipertensiva a la intubación se controla con <code>5–10 mg IV de labetalol</code> (que no parece alterar el flujo placentario) y la hipertensión intraoperatoria con infusiones breves de <code>nicardipino</code> o <code>clevidipino</code> [[K7 s. 1647]]. Como el MgSO4 potencia los relajantes no despolarizantes, se reducen las dosis y se guían con un estimulador de nervios periféricos; la toxicidad por MgSO4, que cursa con hiporreflexia, sedación excesiva, visión borrosa, alteración respiratoria y depresión cardiaca, se trata con <code>1 g IV de gluconato de calcio en 10 minutos</code> [[K7 s. 1647]].</li>
    </ul>
  </div>

  ${sekil('kl18d_mgso4', 'Equilibrio endotelial en la preeclampsia y rango terapéutico del MgSO₄', 'Equilibrio TXA2/endotelina-1 frente a PGI2/NO en un corte de vaso; indicador de magnesio sérico.')}
</section>

<section class="wrap blk ders-sec" id="kl18d-kalp-afe">
  <h2>Cardiopatía en el embarazo y embolia de líquido amniótico (ELA)</h2>
  <p class="intro">En las gestantes con cardiopatía (2% de los embarazos), la respuesta al descenso de la RVS determina cuál de las dos estrategias anestésicas se elige; la embolia de líquido amniótico es una urgencia periparto mortal que cursa con colapso brusco, CID y atonía.</p>

  <p>Los marcados cambios cardiovasculares durante el embarazo, el trabajo de parto y el parto hacen que las gestantes con cardiopatía (<code>2%</code>) se descompensen con frecuencia en este periodo [[K7 s. 1647–1648]]. Aunque la mayoría de las gestantes con cardiopatía aún presenta cardiopatía reumática, es cada vez mayor el número de las que acuden con una lesión cardiaca congénita corregida quirúrgicamente o paliada; el objetivo fundamental del manejo anestésico es reducir al mínimo el estrés hemodinámico adicional del trabajo de parto y del parto [[K7 s. 1648]]. La mayoría de las pacientes se divide en dos grupos según su respuesta al descenso de la resistencia vascular sistémica (RVS) [[K7 s. 1648]]:</p>

  <div class="card">
    <p><strong>Clasificación hemodinámica de las gestantes con cardiopatía:</strong></p>
    <ul>
      <li><strong>Grupo 1 (las que se benefician del descenso de la RVS por bloqueo neuroaxial):</strong> son la insuficiencia mitral, la insuficiencia aórtica, la insuficiencia cardiaca crónica y las lesiones congénitas con cortocircuito (shunt) de izquierda a derecha [[K7 s. 1648]]. Estas pacientes se benefician de la reducción de la resistencia vascular sistémica causada por la analgesia y la anestesia neuroaxiales, pero no de un exceso de líquidos; la simpatectomía espinal o epidural reduce tanto la precarga como la poscarga, alivia la congestión pulmonar y en algunos casos puede aumentar el gasto cardiaco [[K7 s. 1648]].</li>
      <li><strong>Grupo 2 (las que no toleran el descenso de la RVS ni del retorno venoso):</strong> son la estenosis aórtica, las lesiones congénitas con cortocircuito derecha-izquierda o bidireccional y la hipertensión pulmonar primaria [[K7 s. 1648]]. Como en estas pacientes la reducción del retorno venoso (precarga) o de la poscarga suele tolerarse mal, el manejo es más seguro con opioides intraespinales solos, fármacos sistémicos, bloqueos del nervio pudendo y, cuando es necesario, anestesia general [[K7 s. 1648]].</li>
    </ul>
  </div>

  <p>La <strong>embolia de líquido amniótico (ELA)</strong> es una complicación rara pero con frecuencia mortal, con una incidencia aproximada de un caso por cada <code>20 000</code> partos; en algunas series la mortalidad alcanza el <code>86%</code> y en la primera hora puede superar el <code>50%</code> [[K7 s. 1648]]. Puede aparecer durante el trabajo de parto, el parto vaginal, la cesárea o el posparto; el líquido amniótico pasa a la circulación materna a través de cualquier brecha en las membranas uteroplacentarias durante el parto normal o la cesárea, o tras un desprendimiento de placenta, una placenta previa o una rotura uterina [[K7 s. 1648]]. Como, además de los efectos mecánicos de los restos fetales, diversas prostaglandinas y leucotrienos del líquido amniótico desempeñan un papel clave en el desarrollo del síndrome, se ha propuesto el término «síndrome anafilactoide del embarazo» para destacar el efecto sistémico de los mediadores químicos [[K7 s. 1648]].</p>

  <p>Las pacientes se presentan típicamente con taquipnea brusca, cianosis, shock y hemorragia difusa, y pueden aparecer alteraciones del estado mental, incluidas convulsiones; el cuadro lo desencadenan tres procesos fisiopatológicos principales: (1) <strong>embolia pulmonar aguda</strong>, (2) <strong>CID</strong> y (3) <strong>atonía uterina</strong> [[K7 s. 1648–1649]]. El edema pulmonar tiene un componente tanto cardiogénico como no cardiogénico y es frecuente la disfunción aguda del ventrículo izquierdo [[K7 s. 1649]]. Aunque el diagnóstico definitivo solo puede establecerse al demostrar elementos fetales en la circulación materna (casi siempre en la autopsia o, rara vez, aspirando líquido amniótico de un catéter venoso central), la dificultad respiratoria brusca y el colapso circulatorio deben hacer pensar siempre en ELA; el cuadro inicial puede simular un tromboembolismo pulmonar agudo, una embolia gaseosa venosa, una septicemia grave o, en la paciente preeclámptica, una rotura hepática y una hemorragia cerebral [[K7 s. 1649]]. En el tratamiento son fundamentales la RCP y los cuidados de soporte; pero si se produce una parada cardiaca antes de extraer al feto, la eficacia de las compresiones a tórax cerrado queda, en el mejor de los casos, limitada, porque en supino la compresión aortocava perjudica la reanimación y con inclinación lateral disminuye la fuerza de las compresiones [[K7 s. 1649]]. Como el parto rápido mejora los resultados maternos y fetales, debe realizarse de inmediato la cesárea urgente [[K7 s. 1649]]. Tras la reanimación, bajo monitorización hemodinámica invasiva, se inicia la ventilación mecánica, se repone volumen y se administran inotrópicos; la atonía se trata con oxitocina, metilergometrina y prostaglandina F2α, y la coagulopatía con plaquetas y factores de coagulación según los resultados de laboratorio [[K7 s. 1649]].</p>

  ${sekil('kl18d_kalp_afe', 'Bloqueo neuroaxial en la cardiopatía y embolia de líquido amniótico', 'Efecto del descenso de la RVS en las lesiones del grupo 1 y del grupo 2 en un corte cardiaco de cuatro cámaras; recorrido del líquido amniótico en la ELA.')}
</section>

<section class="wrap blk ders-sec" id="kl18d-pph">
  <h2>Hemorragia posparto (HPP): diagnóstico y manejo anestésico</h2>
  <p class="intro">En la hemorragia posparto, definida como una pérdida de sangre posparto superior a 500 mL, son vitales la identificación rápida de la etiología, evitar un nuevo bloqueo neuroaxial en la hipovolemia y el control escalonado con uterotónicos y cirugía.</p>

  <p>La <strong>hemorragia posparto</strong> es la principal causa de mortalidad materna en los países en desarrollo; se diagnostica cuando la pérdida de sangre posparto supera los <code>500 mL</code>, afecta hasta al <code>4%</code> de las parturientas y se asocia con frecuencia a la prolongación del tercer periodo del parto, la preeclampsia, el embarazo múltiple y el parto con fórceps [[K7 s. 1649]]. Las causas más frecuentes son la <strong>atonía uterina</strong> (con frecuencia por sobredistensión del útero, como en el embarazo múltiple y el polihidramnios, o por el uso de agentes tocolíticos antes del parto), la retención placentaria, las laceraciones obstétricas y la inversión uterina; más raramente puede ser responsable un trastorno de la coagulación subyacente [[K7 s. 1649]].</p>

  <p>Se llama al anestesiólogo para el acceso venoso, la reanimación con líquidos/sangre y la anestesia que permita una exploración cuidadosa de la vagina, el cuello uterino y el útero [[K7 s. 1650]]. Las laceraciones perineales suelen poder repararse con infiltración de anestésico local o bloqueos del nervio pudendo [[K7 s. 1650]]. El bloqueo residual de una anestesia epidural o espinal previa facilita la exploración de la paciente; sin embargo, para lograr un confort suficiente puede requerirse un apoyo adicional con un opioide, óxido nitroso o ambos [[K7 s. 1650]]. En cambio, <strong>en presencia de hipovolemia marcada debe evitarse iniciar una anestesia espinal o epidural</strong> [[K7 s. 1650]]. Para la extracción manual de una placenta retenida, la reposición de un útero invertido o la reparación de una laceración grande suele requerirse anestesia general [[K7 s. 1650]].</p>

  <div class="card">
    <p><strong>Protocolo farmacológico de la atonía uterina y control quirúrgico:</strong></p>
    <ul>
      <li><strong>Oxitocina:</strong> en la atonía uterina se administra un bolo intravenoso lento de <code>0,3–1 UI</code> en <code>1 minuto</code> y se continúa con una infusión intravenosa de <code>5–10 UI/h</code> [[K7 s. 1650]].</li>
      <li><strong>Metilergometrina y prostaglandina F2α:</strong> se utilizan <code>0,2 mg</code> de metilergometrina en <code>100 mL</code> de suero fisiológico (intravenosa en 10 minutos) y <code>0,25 mg</code> de prostaglandina F2α por vía intramuscular [[K7 s. 1650]].</li>
      <li><strong>Control quirúrgico y vascular:</strong> en casos raros puede requerirse laparotomía urgente e histerectomía; no obstante, la ligadura precoz o la embolización radiológica de las arterias ilíacas internas (hipogástricas) puede ayudar a evitar la histerectomía y a reducir la pérdida de sangre [[K7 s. 1650]].</li>
    </ul>
  </div>

  <p class="atlas-not"><strong>Nota del Atlas:</strong> el libro indica la metilergometrina a 0,2 mg IV (10 min); la ficha técnica actual no recomienda su uso IV rutinario, establece la vía IM y la considera contraindicada en la hipertensión/preeclampsia. Los 0,25 mg IM de PGF2α del libro corresponden a la dosis de 15-metil PGF2α (carboprost), que se evita en el asma por el riesgo de broncoespasmo.</p>

  ${sekil('kl18d_pph', 'Hemorragia posparto: útero atónico y control escalonado con uterotónicos y cirugía', 'Contracción del útero atónico con uterotónicos, ritmo de sangrado y ligadura de la ilíaca interna.')}
  ${sekil('kl18d_pph_res', 'Vasos pélvicos y ligadura de la arteria ilíaca interna en la hemorragia posparto', 'La ligadura en el origen de la arteria ilíaca interna (hipogástrica) izquierda reduce el flujo sanguíneo uterino, mientras que la arteria ilíaca externa, situada lateralmente, permanece permeable. [[K7 s. 1650]]')}
</section>

<section class="wrap blk ders-sec" id="kl18d-p1">
  <h2>Part I · Práctica de MTF (verdadero/falso múltiple)</h2>
  <p class="intro">3 preguntas de verdadero/falso de cinco ítems basadas en los temas del embarazo complicado, la preeclampsia/HELLP, la hemorragia y la ELA del capítulo 41 de K7.</p>
  <div class="soru-kutu" data-viz="mtf" data-q="kl18d-1"></div>
  <div class="soru-kutu" data-viz="mtf" data-q="kl18d-2"></div>
  <div class="soru-kutu" data-viz="mtf" data-q="kl18d-3"></div>
</section>

<section class="wrap blk ders-sec" id="kl18d-p2">
  <h2>Part II · SOE 3 · Anestesia clínica</h2>
  <div class="card soe-soru">
    <p><strong>Escenario.</strong> Una gestante preeclámptica de 34 años, en la semana 32 de gestación, acude a urgencias con cefalea intensa, dolor epigástrico y una presión arterial de 172/114 mm Hg. Se inicia el tratamiento con sulfato de magnesio (4 g de carga + 2 g/h) y labetalol. Dos horas después aparece una hemorragia vaginal con dolor leve y la ecografía sugiere un hematoma retroplacentario; las plaquetas son 82 000/μL, el fibrinógeno 140 mg/dL y el feto presenta taquicardia.</p>
    <p><strong>Pregunta.</strong> Explique qué diagnósticos sugieren los hallazgos clínicos de la paciente y explique cómo elegiría y manejaría la técnica anestésica para la cesárea urgente y cómo afectan el sulfato de magnesio y el trastorno de la coagulación al plan anestésico.</p>
  </div>
  <h3>Esquema de respuesta</h3>
  <ol class="iskelet">
    <li><strong>Valoración diagnóstica:</strong> una PA de 172/114 mm Hg, la cefalea, el dolor epigástrico y las plaquetas de 82 000/μL indican preeclampsia grave (posible HELLP); la hemorragia dolorosa, el hematoma retroplacentario y el fibrinógeno de 140 mg/dL señalan un desprendimiento agudo de placenta y una CID en desarrollo [[K7 s. 1639, 1644]].</li>
    <li><strong>Elección de la técnica (anestesia general):</strong> aunque con coagulación estable la espinal o la epidural son adecuadas en la preeclampsia, el riesgo de inestabilidad hemodinámica por el desprendimiento activo y el desarrollo de CID/coagulopatía con un fibrinógeno &lt;150 mg/dL contraindican la anestesia regional; por ello se elige la cesárea urgente bajo anestesia general [[K7 s. 1639–1640, 1646]].</li>
    <li><strong>Vía aérea, hemodinámica y farmacología:</strong> en la preeclampsia grave el edema de la vía aérea superior aumenta el riesgo de intubación fallida, por lo que se prepara para una vía aérea difícil; se monitoriza de cerca la PA con un catéter intraarterial [[K7 s. 1645–1647]]. Para suprimir la respuesta hipertensiva a la intubación se usa labetalol IV (5–10 mg) o nicardipino/clevidipino de acción corta [[K7 s. 1647]]. Como la infusión de MgSO4 potencia los relajantes musculares no despolarizantes, se reducen las dosis y se vigila con el estimulador de nervios periféricos; si aparece toxicidad, como hiporreflexia/depresión respiratoria, se administra 1 g IV de gluconato de calcio en 10 minutos [[K7 s. 1647]].</li>
    <li><strong>Hemorragia y preparación para HPP/CID:</strong> con dos vías de gran calibre se inicia la preparación de crioprecipitado/fibrinógeno, plasma fresco congelado, concentrado de hematíes y plaquetas; si tras el parto aparece atonía, se considera oxitocina IV (y, evitando la metilergometrina por su efecto hipertensor en la preeclampsia, 0,25 mg IM de carboprost) [[K7 s. 1640, 1650]].</li>
  </ol>
  <div class="note"><b>Dibuje/Explique.</b> En el examen, aclare el desequilibrio entre el aumento de TXA2 / endotelina-1 y la disminución de PGI2 / NO en la fisiopatología de la preeclampsia, y la relación entre el descenso del fibrinógeno y la CID en el desprendimiento de placenta.</div>
  <div class="note plain"><b>Posibles preguntas adicionales.</b> El examinador puede preguntar por la sospecha de embolia de líquido amniótico (ELA) si en esta paciente aparecen tras el parto una cianosis brusca, un colapso cardiovascular y una atonía refractaria, y por la necesidad de un parto urgente inmediato en caso de parada.</div>
</section>

<section class="wrap blk ders-sec" id="kl18d-ozet">
  <h2>Resumen</h2>
  <ul class="ozet">
    <li>En el prolapso del cordón umbilical se mantienen la posición de Trendelenburg pronunciado o la genupectoral y la elevación manual de la presentación fetal hasta la cesárea urgente con AG; en la cesárea por nalgas, para la cabeza atrapada se usa un agente volátil o <code>50–100 mcg IV de nitroglicerina</code> [[K7 s. 1635–1637]].</li>
    <li>La placenta previa (<code>0,5%</code>) se presenta con hemorragia indolora y el desprendimiento de placenta (<code>1–2%</code>) con hemorragia dolorosa/oculta; en el desprendimiento grave el fibrinógeno desciende a <code>&lt;150 mg/dL</code> y se desarrolla CID; la rotura uterina se manifiesta con dolor abdominal brusco e hipotensión incluso bajo epidural [[K7 s. 1638–1640]].</li>
    <li>En la corioamnionitis, sin sepsis manifiesta ni coagulopatía, el bloqueo regional tras el antibiótico es seguro; en la tocólisis pretérmino, la terbutalina causa hipopotasemia/taquicardia y el MgSO4 potencia los relajantes musculares y aumenta el riesgo de atonía [[K7 s. 1641–1643]].</li>
    <li>En la preeclampsia, la epidural continua es la primera opción para el parto (aumenta la perfusión hasta un <code>75%</code>); el rango terapéutico del <code>MgSO4</code> es de <code>4–6 mEq/L</code> y la toxicidad se trata con <code>1 g IV de gluconato de calcio en 10 min</code>; los vasopresores se administran a dosis bajas [[K7 s. 1646–1647]].</li>
    <li>La ELA (<code>1:20 000</code>) cursa con TEP agudo + CID + atonía uterina y exige cesárea urgente en la parada; en la HPP (<code>&gt;500 mL</code>), evitando un nuevo bloqueo neuroaxial en la hipovolemia, se emplean oxitocina, metilergometrina y PGF2α y, si es preciso, ligadura de la ilíaca interna [[K7 s. 1648–1650]].</li>
  </ul>
  <div data-viz="tamam" data-modul="klinik" data-bolum="18d"></div>
  <nav class="ders-gec" aria-label="Entre lecciones">
    <a href="#/dersler/klinik/18c">← Anterior: Anestesia para la cesárea: regional, general y cesárea urgente</a>
    <a href="#/dersler/klinik/18e">Siguiente: Reanimación fetal y neonatal y cirugía no obstétrica en la gestante →</a>
  </nav>
</section>
`,
  };

  function soru(no, kok, kaynak, onermeler) {
    return { no, kok, kaynak, kagit: 'Paper B · Anestesia clínica', onermeler };
  }

  VERI.sorular['kl18d-1'] = soru(
    1,
    '¿Cuáles de las siguientes afirmaciones sobre el prolapso del cordón umbilical, la malpresentación y el manejo de la hemorragia anteparto son verdaderas?',
    'K7 Capítulo 41 · Anestesia obstétrica',
    [
      {
        t: 'La placenta previa suele manifestarse con hemorragia vaginal dolorosa y un útero duro y doloroso a la palpación, mientras que en el desprendimiento de placenta la hemorragia es típicamente indolora.',
        d: false,
        n: 'Falso. La placenta previa se presenta típicamente con hemorragia vaginal indolora; la hemorragia vaginal dolorosa y la sensibilidad uterina son características del desprendimiento de placenta [[K7 s. 1639]].'
      },
      {
        t: 'En el prolapso del cordón umbilical con feto viable, hay que mantener la posición de Trendelenburg pronunciado o la genupectoral y elevar manualmente la presentación fetal hacia el interior de la pelvis hasta la cesárea urgente bajo anestesia general.',
        d: true,
        n: 'Verdadero. El objetivo es eliminar de inmediato la compresión sobre el cordón hasta el parto urgente; si el feto no es viable, se permite el parto vaginal [[K7 s. 1635–1636]].'
      },
      {
        t: 'Si durante una cesárea con anestesia regional la cabeza fetal queda atrapada en el útero, para relajar el útero se pueden administrar 50–100 mcg de nitroglicerina IV o inducir rápidamente la AG y administrar un agente volátil.',
        d: true,
        n: 'Verdadero. Ambos producen una relajación uterina rápida que facilita la extracción de la cabeza atrapada [[K7 s. 1637]].'
      },
      {
        t: 'La analgesia epidural durante el parto retrasa siempre el nacimiento del segundo gemelo en el embarazo múltiple y empeora su estado ácido-base.',
        d: false,
        n: 'Falso. La anestesia regional puede acortar el intervalo entre el primer y el segundo bebé, y algunos estudios sugieren que la epidural mejora el estado ácido-base del segundo gemelo [[K7 s. 1638]].'
      },
      {
        t: 'Aunque se utilice analgesia epidural durante el parto, la rotura uterina suele anunciarse con dolor abdominal continuo de inicio brusco e hipotensión.',
        d: true,
        n: 'Verdadero. A pesar de la analgesia epidural, el dolor abdominal continuo de inicio brusco y la hipotensión inexplicada sugieren rotura uterina y requieren laparotomía urgente [[K7 s. 1640]].'
      }
    ]
  );

  VERI.sorular['kl18d-2'] = soru(
    2,
    '¿Cuáles de las siguientes afirmaciones sobre la RPM, la corioamnionitis, el trabajo de parto pretérmino y el manejo de la preeclampsia/HELLP son verdaderas?',
    'K7 Capítulo 41 · Anestesia obstétrica',
    [
      {
        t: 'En las gestantes con corioamnionitis que han recibido antibióticos y no presentan signos de septicemia manifiesta, trombocitopenia ni coagulopatía, por lo general puede ofrecerse anestesia regional.',
        d: true,
        n: 'Verdadero. En la corioamnionitis, según la evidencia, el riesgo de meningitis/absceso epidural es muy bajo; en las gestantes que han recibido antibióticos y no tienen sepsis/coagulopatía puede realizarse el bloqueo regional [[K7 s. 1641]].'
      },
      {
        t: 'En la fisiopatología de la preeclampsia, la producción de prostaciclina (PGI2) y de óxido nítrico aumenta en exceso, mientras que el tromboxano A2 (TXA2) disminuye de forma marcada.',
        d: false,
        n: 'Falso. En la preeclampsia aumenta la producción de los vasoconstrictores TXA2 y endotelina-1 y disminuye la de los vasodilatadores PGI2 y óxido nítrico [[K7 s. 1644]].'
      },
      {
        t: 'El nivel terapéutico del sulfato de magnesio en el tratamiento de la preeclampsia es de 4–6 mEq/L, y si aparece toxicidad se trata con gluconato de calcio intravenoso (1 g en 10 min).',
        d: true,
        n: 'Verdadero. Ante signos de toxicidad por MgSO4 como hiporreflexia, sedación, visión borrosa y depresión respiratoria/cardiaca, el antídoto es el gluconato de calcio IV [[K7 s. 1646–1647]].'
      },
      {
        t: 'Como las gestantes preeclámpticas son resistentes a los vasopresores, cuando aparece hipotensión debe administrarse fenilefrina o efedrina al doble de la dosis habitual.',
        d: false,
        n: 'Falso. Las pacientes preeclámpticas tienden a ser muy sensibles a los vasopresores; por ello, la hipotensión debe tratarse con dosis más pequeñas de lo habitual [[K7 s. 1647]].'
      },
      {
        t: 'Administrar AINE como la indometacina con fines tocolíticos después de la semana 32 de gestación puede causar constricción ductal fetal y oligohidramnios.',
        d: true,
        n: 'Verdadero. La constricción ductal fetal suele resolverse al suspender el fármaco, pero la lesión renal aguda fetal asociada a los AINE puede causar oligohidramnios [[K7 s. 1643]].'
      }
    ]
  );

  VERI.sorular['kl18d-3'] = soru(
    3,
    '¿Cuáles de las siguientes afirmaciones sobre la cardiopatía en el embarazo, la embolia de líquido amniótico (ELA) y la hemorragia posparto (HPP) son verdaderas?',
    'K7 Capítulo 41 · Anestesia obstétrica',
    [
      {
        t: 'Las gestantes con estenosis aórtica grave o hipertensión pulmonar primaria toleran mal el descenso de la RVS y de la precarga causado por la simpatectomía neuroaxial.',
        d: true,
        n: 'Verdadero. Las pacientes del grupo 2 (EAo, cortocircuito derecha-izquierda, HTP primaria) se manejan mejor con opioides intraespinales solos, fármacos sistémicos, bloqueo pudendo y, si es necesario, anestesia general [[K7 s. 1648]].'
      },
      {
        t: 'La embolia de líquido amniótico cursa con la tríada de embolia pulmonar aguda, coagulación intravascular diseminada (CID) y atonía uterina.',
        d: true,
        n: 'Verdadero. Estos tres componentes fisiopatológicos son responsables de la taquipnea brusca, la cianosis, el shock, la disfunción del ventrículo izquierdo y la hemorragia difusa [[K7 s. 1648–1649]].'
      },
      {
        t: 'Si por una ELA se produce parada cardiaca antes de extraer al feto, como las compresiones a tórax cerrado son muy eficaces, la cesárea debe posponerse hasta después de la estabilización.',
        d: false,
        n: 'Falso. La compresión aortocava perjudica la RCP en supino y las compresiones pierden fuerza con inclinación lateral; como el parto rápido mejora el resultado, debe realizarse de inmediato la cesárea urgente [[K7 s. 1649]].'
      },
      {
        t: 'En la hemorragia posparto, las laceraciones perineales suelen poder repararse con infiltración de anestésico local o con bloqueo del nervio pudendo.',
        d: true,
        n: 'Verdadero. La reparación de la laceración perineal se hace por lo general con infiltración local o bloqueo pudendo; en la hipovolemia marcada no se inicia una nueva anestesia espinal/epidural [[K7 s. 1650]].'
      },
      {
        t: 'En la hemorragia posparto refractaria, la ligadura precoz o la embolización de las arterias ilíacas internas (hipogástricas) puede ayudar a evitar la histerectomía y a reducir la pérdida de sangre.',
        d: true,
        n: 'Verdadero. En la hemorragia grave que no responde a los uterotónicos, la ligadura precoz de la ilíaca interna o la embolización pueden evitar la necesidad de histerectomía [[K7 s. 1650]].'
      }
    ]
  );
})();
