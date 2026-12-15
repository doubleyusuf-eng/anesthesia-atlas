VERI.sorular = VERI.sorular || {};
(function () {
  'use strict';

  const K8 = (s) => `[[K8 C2 s. ${s}]]`;
  const sekil = (id, baslik, alt = '') =>
    `<div class="viz"><div class="viz-head"><h3>${baslik}</h3></div><div data-viz="kl40b_${id}"></div><p class="viz-cap" aria-live="polite"></p>${alt ? `<p class="viz-foot">${alt}</p>` : ''}</div>`;

  const NAV = [
    ['skt', 'Teratoma sacrococcígeo'],
    ['cpam', 'CPAM / CCAM'],
    ['fizyoloji', 'Fisiología y dolor fetal'],
    ['acik', 'Cirugía fetal abierta'],
    ['exit', 'Procedimiento EXIT'],
    ['p1', 'Part I'],
    ['p2', 'Part II'],
    ['ozet', 'Resumen']
  ];

  SAYFALAR['dersler/klinik/40b'] = {
    grup: 'dersler',
    eyebrow: 'Anestesia clínica · Capítulo 40 · Lección 40b · suplemento de Miller',
    baslik: 'Teratoma sacrococcígeo, CPAM, anestesia fetal directa, cirugía fetal abierta y procedimiento EXIT',
    lede: `La cirugía fetal abierta y las intervenciones EXIT intraparto exigen mantener la perfusión uteroplacentaria mediante una relajación uterina profunda y, al mismo tiempo, proporcionar directamente al feto analgesia, parálisis y, si es necesario, reanimación intravenosa. ${K8('495, 503, 505')}`,
    html: `
<nav class="wrap ders-nav" aria-label="En esta lección">${NAV.map(([id, ad], i) => `<button type="button" data-scroll="kl40b-${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="kl40b-skt">
  <h2>Teratoma sacrococcígeo (TSC) y síndrome del espejo materno</h2>
  <p class="intro">El teratoma sacrococcígeo (TSC) es un tumor congénito que, si es grande y crece rápidamente, puede provocar insuficiencia cardiaca de alto gasto e hidrops fetal al generar un cortocircuito (shunt) arteriovenoso de baja resistencia. ${K8(495)}</p>

  <h3>¿Cómo se reconoce el tipo de Altman en el corte?</h3>
  <ul>
    <li><b>Tipo I.</b> La mayor parte de la masa se observa fuera del cuerpo, en la región sacrococcígea. Puede quedar un pequeño componente por delante del sacro. ${K8('495')}</li>
    <li><b>Tipo II.</b> El tumor visible desde fuera se acompaña de una extensión intrapélvica notable. El aspecto de la masa externa, por sí solo, no indica la extensión. ${K8('495')}</li>
    <li><b>Tipo III.</b> Todavía hay un componente externo. Sin embargo, la parte dominante del tumor es intrapélvica y se extiende hacia arriba, al abdomen. ${K8('495')}</li>
    <li><b>Tipo IV.</b> El tumor es íntegramente presacro. No se ve masa en el exterior. No se considera apto para la resección fetal. ${K8('495')}</li>
  </ul>
  ${sekil('skt', 'Relación del teratoma sacrococcígeo con el sacro y el cóccix', `Compare las cuatro localizaciones en el mismo corte sagital. El movimiento dentro de los vasos es esquemático. La clasificación depende de las porciones de la masa situadas dentro y fuera de la pelvis. ${K8('495')}`)}

  <p>El TSC se presenta en aproximadamente 1 de cada 15.000–40.000 nacidos vivos; suele detectarse en la ecografía del segundo trimestre, puede crecer rápidamente, a &gt;150 cm³/semana, hasta alcanzar volúmenes de 1000 cm³ o más, y la mortalidad perinatal es del 16–63% según las series. ${K8(495)} Por el riesgo de parto prematuro, distocia intraparto, rotura/hemorragia tumoral y obstrucción urinaria, con frecuencia se requiere cesárea. ${K8(495)} Una relación volumen tumoral/peso fetal &gt;0,1 cm³/g antes de la semana 24, el diagnóstico con &lt;30 semanas o un crecimiento rápido (supervivencia &lt;7%) son indicadores de mal pronóstico; estos fetos pueden beneficiarse de una intervención intrauterina. ${K8(495)}</p>

  <div class="cols">
    <div class="card">
      <h3>Tratamiento y acceso vascular fetal</h3>
      <ul>
        <li><strong>Intervención fetal invasiva simple (1980–2013, n=34):</strong> con el parto a las 29,7 ± 4,0 semanas de media se logró una supervivencia del 44%, que bajó al 30% si había hidrops previo. ${K8(495)}</li>
        <li><strong>Ablación vascular e intersticial:</strong> actuar sobre los vasos nutricios (63,6%) se asoció con una supervivencia mayor que la ablación intersticial (40,9%), que puede causar necrosis tumoral y hemorragia. ${K8(495)}</li>
        <li><strong>Resección abierta:</strong> mientras que los tumores de tipo I son aptos para la intervención fetal, el tipo IV, totalmente presacro, no lo es; por el alto riesgo de hemorragia fetal, se coloca un catéter IV fetal intraoperatorio en la mano, la pierna (vena safena) o la vena del cordón umbilical. ${K8('495–496')}</li>
      </ul>
    </div>
    <div class="card">
      <h3>Síndrome del espejo materno</h3>
      <ul>
        <li>Es una forma de preeclampsia grave, asociada a hidrops fetal, en la que la circulación materna refleja la del feto hidrópico. ${K8(495)}</li>
        <li>Aparecen hipertensión, edema periférico y edema pulmonar asociados al estado hiperdinámico; en cambio, las plaquetas y las enzimas hepáticas suelen permanecer dentro de los límites normales. ${K8(495)}</li>
        <li>No se resuelve de inmediato al corregir la fisiopatología fetal, puede provocar complicaciones maternas potencialmente mortales y en la mayoría de los casos requiere el parto. ${K8(495)}</li>
      </ul>
    </div>
  </div>

  <h3>Traducir el hallazgo de imagen en una decisión clínica</h3>
  <p>El tamaño de la masa detectada en la ecografía, su velocidad de crecimiento en mediciones seriadas y su relación con el sacro responden a preguntas distintas. La RM fetal ayuda a determinar hasta dónde se extiende en la pelvis la masa visible por fuera y a valorar el tipo de Altman. ${K8('495')}</p>
  <p>Un tumor grande puede atraer cada vez más sangre hacia un lecho vascular de baja resistencia. El corazón intenta compensar ese cortocircuito aumentando el gasto cardiaco. La insuficiencia cardiaca puede ir acompañada de hidrops fetal, polihidramnios y crecimiento de la placenta. La rotura y el sangrado de una masa de crecimiento rápido son un segundo mecanismo que puede alterar la circulación. ${K8('495')}</p>
  <p>La relación volumen/peso y la velocidad de crecimiento complementan la clasificación anatómica. Por ejemplo, en una lesión de tipo I accesible desde el exterior, la localización puede ser favorable para la cirugía. Aun así, el diagnóstico precoz, el crecimiento acelerado y la presencia de hidrops se tratan por separado en la conversación sobre el pronóstico. No existen criterios definitivos que determinen qué pacientes se beneficiarán más de la intervención ni cuál es la semana óptima. ${K8('495')}</p>
  <h3>¿Cómo interpretar los resultados de la ablación?</h3>
  <p>En el tratamiento intrauterino se han probado la ablación por radiofrecuencia, la embolización, la termocoagulación de la masa o del vaso nutricio y el drenaje de quistes. El objetivo es tratar el tumor in utero y prevenir el hidrops. El beneficio global de estas técnicas es incierto. ${K8('495')}</p>
  <p>En la revisión de 34 casos del periodo 1980–2013, de los 20 fetos con hidrops previo solo seis sobrevivieron. En una evaluación aparte que comparó las técnicas, se aplicó ablación intersticial a 22 fetos y ablación vascular a 11. La explicación propuesta para la diferencia entre los grupos es que, tras la necrosis del tejido tumoral, puede producirse hemorragia. ${K8('495')}</p>
  <p>En la escisión abierta, la pérdida de sangre puede comenzar de forma súbita. Por ello, el equipo planifica cómo conseguir el acceso vascular fetal antes de que surja la necesidad de transfundir. En el ejemplo quirúrgico del libro, se coloca un torniquete temporal en la pierna izquierda para preparar la cateterización de la vena safena. Por este acceso se pueden administrar con rapidez sangre compatible, cristaloides o el fármaco de reanimación necesario. ${K8('495–496')}</p>
</section>

<section class="wrap blk ders-sec" id="kl40b-cpam">
  <h2>Malformación congénita de la vía aérea pulmonar (MCVAP, CPAM / CCAM)</h2>
  <p class="intro">La CPAM (históricamente CCAM) es una lesión pulmonar quística o sólida, no funcional, típicamente benigna, que suele localizarse en un solo lóbulo; cuando aumenta de tamaño, comprime los grandes vasos y el corazón y provoca hipoplasia pulmonar e hidrops fetal. ${K8(496)}</p>

  <ul>
    <li><b>Lesión pequeña.</b> Puede reducirse en el tercer trimestre. Tras el nacimiento, las opciones son la escisión quirúrgica o la observación. ${K8('496')}</li>
    <li><b>Quiste dominante grande.</b> Drenar el líquido de su interior hacia la cavidad amniótica puede aliviar el efecto de masa. Así, la resección definitiva puede dejarse para después del parto. ${K8('497')}</li>
    <li><b>Masa sólida.</b> Si no hay un compartimento que la derivación pueda vaciar, puede considerarse la lobectomía fetal abierta. Otra opción es la resección con soporte placentario si la compresión mediastínica persiste cerca del parto. ${K8('498')}</li>
  </ul>
  ${sekil('cpam', '¿Qué dos cavidades comunica la derivación toracoamniótica?', `Corte esquemático del drenaje en una lesión macroquística. En un derrame pleural grande, el extremo interno se sitúa en el líquido pleural. ${K8('497')}`)}

  <p>La CPAM, que se presenta en aproximadamente 1 de cada 25.000–35.000 nacidos vivos, tiene en su diagnóstico diferencial el secuestro broncopulmonar, el quiste broncogénico, el enfisema lobar congénito, el quiste neurogénico, la atresia bronquial periférica y la HDC. ${K8(496)} La ecografía prenatal clasifica las lesiones en macroquísticas (quistes &gt;5 mm) y microquísticas (&lt;5 mm, sólidas/ecogénicas); el pronóstico depende más del tamaño de la lesión y de su velocidad de crecimiento que del tipo histológico. ${K8(496)} La relación volumétrica de CPAM (CVR) se calcula con <code>(longitud × altura × anchura × 0,52) / perímetro cefálico fetal</code>: una CVR &lt;0,56 tiene un valor predictivo negativo del 100% para un resultado posnatal desfavorable, mientras que una CVR &gt;0,56 tiene un valor predictivo positivo del 33% y una CVR &gt;1,6 indica un riesgo alto de hidrops. ${K8(496)}</p>

  <div class="tbl-wrap">
    <table class="tbl">
      <thead><tr><th>Tipo de Stocker</th><th>Localización y frecuencia</th><th>Quiste máx.</th><th>Afectación y características</th><th>Asociación con malignidad</th></tr></thead>
      <tbody>
        <tr><td><strong>Tipo 0</strong></td><td>Traqueobronquial (1–3%)</td><td>0,5 cm</td><td>Todos los lóbulos · displasia acinar · hay células mucosas y cartílago, no hay músculo esquelético</td><td>Ninguna ${K8(496)}</td></tr>
        <tr><td><strong>Tipo 1</strong></td><td>Bronquial/bronquiolar (&gt;65%)</td><td>10,0 cm</td><td>95% un solo lóbulo · quiste grande · células mucosas 33%, cartílago 5–10%, sin músculo esquelético</td><td>Carcinoma bronquioloalveolar ${K8(496)}</td></tr>
        <tr><td><strong>Tipo 2</strong></td><td>Bronquiolar (10–15%)</td><td>2,5 cm</td><td>Generalmente un lóbulo · quistes pequeños · músculo esquelético 5%, sin células mucosas ni cartílago</td><td>Ninguna ${K8(496)}</td></tr>
        <tr><td><strong>Tipo 3</strong></td><td>Bronquiolar/alveolar (5–8%)</td><td>1,5 cm</td><td>Todo el lóbulo/pulmón · hiperplasia/adenomatoide sólido · sin células mucosas, cartílago ni músculo esquelético</td><td>Ninguna ${K8(496)}</td></tr>
        <tr><td><strong>Tipo 4</strong></td><td>Acinar distal (10–15%)</td><td>7,0 cm</td><td>Generalmente un lóbulo · cartílago raro, sin células mucosas ni músculo esquelético</td><td>Blastoma pleuropulmonar ${K8(496)}</td></tr>
      </tbody>
    </table>
  </div>

  <ul>
    <li><strong>Hidrops y corticoide:</strong> en los casos de CPAM con hidrops, la supervivencia sin intervención es &lt;5%; la betametasona materna puede mejorar la supervivencia en los casos de alto riesgo. ${K8(497)}</li>
    <li><strong>Derivación toracoamniótica:</strong> en la CPAM macroquística grande o en el quilotórax/derrame pleural fetal, se coloca la derivación tras administrar al feto analgesia/parálisis IM; se han descrito una reducción del 55 ± 21% del volumen de la lesión, resolución del hidrops en el 83% de los casos y una supervivencia neonatal global del 68% (59% en el hidrotórax); los principales problemas son la falta de comunicación entre quistes, la migración de la derivación, la hemorragia, la RPM pretérmino y la corioamnionitis. ${K8(497)}</li>
    <li><strong>Lobectomía fetal abierta y EXIT:</strong> en lesiones sólidas/mixtas no aptas para derivación, con hidrops, la supervivencia a los 30 días tras la lobectomía abierta se ha descrito en el 50–60%; si persiste la compresión mediastínica puede realizarse EXIT con resección (9/9 con éxito en la serie con CVR de 1,9–3,6). ${K8(498)}</li>
  </ul>

  <p>La clasificación de Stocker se basa en el nivel de la vía aérea del que se supone que se origina la lesión. El tipo 0 se sitúa en el extremo traqueobronquial y el tipo 4, en el extremo acinar distal. En el examen patológico, además del tamaño del quiste, el grosor de la capa muscular y la presencia de células mucosas, cartílago y músculo esquelético contribuyen a diferenciar los tipos. ${K8(496)}</p>
  <div class="tbl-wrap"><table class="tbl"><thead><tr><th>Tipo de Stocker</th><th>Capa muscular de la pared del quiste</th></tr></thead><tbody>
    <tr><td>Tipo 0</td><td>100–500 µm ${K8(496)}</td></tr>
    <tr><td>Tipo 1</td><td>100–300 µm ${K8(496)}</td></tr>
    <tr><td>Tipo 2</td><td>50–100 µm ${K8(496)}</td></tr>
    <tr><td>Tipo 3</td><td>0–50 µm ${K8(496)}</td></tr>
    <tr><td>Tipo 4</td><td>25–100 µm ${K8(496)}</td></tr>
  </tbody></table></div>
  <p>En la antigua nomenclatura de la CCAM, las lesiones de quistes grandes, de quistes pequeños y adenomatoides sólidas corresponden a los tipos I, II y III, respectivamente. La distinción micro/macroquística de la ecografía prenatal se basa en el diámetro visible de los quistes. Al valorar la derivación, además del nombre histológico importa si existe un compartimento dominante lleno de líquido. ${K8('496–498')}</p>
  <h3>¿Qué pregunta responde una medición de volumen?</h3>
  <p>En la ecografía, un quiste grande con líquido se distingue con facilidad, mientras que el tejido formado por muchos quistes pequeños puede parecer sólido. Dos lesiones del mismo tipo patológico pueden tener una evolución clínica distinta. El efecto sobre el crecimiento pulmonar no es el mismo en una lesión que se mantiene pequeña que en una masa que ocupa una parte cada vez mayor del tórax. ${K8('496')}</p>
  <p>Para calcular la CVR se miden en centímetros los tres diámetros perpendiculares. Multiplicar su producto por 0,52 da aproximadamente el volumen del elipsoide. Dividirlo por el perímetro cefálico permite comparar qué significa el mismo volumen en fetos de distinto tamaño. ${K8('496')}</p>
  <p>Los dos umbrales corresponden a dos desenlaces distintos. El primer estudio examinó los resultados posnatales desfavorables en 71 fetos. Que la razón supere 0,56 no significa, por sí solo, que el resultado desfavorable sea seguro. El otro umbral, 1,6, se relaciona con el riesgo de desarrollar hidrops. ${K8('496')}</p>
  <p>En otra serie que examinó 24 fetos con CVR superior a 1,6, fue especialmente importante que el hidrops se acompañara de una ecocardiografía anormal. Esta asociación ayudó a predecir la mortalidad y la necesidad de intervención fetal. Así, a la medición del volumen se suma la respuesta del corazón a la compresión. ${K8('496')}</p>
  <h3>¿Cómo se vigila el éxito de la derivación?</h3>
  <p>Los resultados de 75 fetos a los que se colocó una derivación por una lesión pulmonar macroquística o un derrame pleural se evaluaron con criterios distintos. La reducción de la masa quística se expresó mediante el volumen y la disminución del líquido pleural, mediante la resolución completa o parcial. El derrame desapareció por completo en el 29% y remitió parcialmente en el 71%. ${K8('497')}</p>
  <p>En esta serie, la supervivencia neonatal se relacionó con la regresión del hidrops, la semana de gestación al nacer, el carácter unilateral del derrame y el porcentaje de reducción del volumen de la masa. En el otro estudio sobre hidrotórax, en cambio, fue frecuente tener que recolocar la derivación. La tasa de supervivencia de un estudio no puede aplicarse directamente al grupo de pacientes del otro. ${K8('497')}</p>
  <p>La derivación drena una sola cavidad. Si los quistes no se comunican entre sí, al vaciarse uno pueden quedar los demás. El desplazamiento y el mal funcionamiento del catéter también pueden explicar que persista el efecto de masa. Tras el procedimiento se presta atención no solo al diámetro del quiste, sino también al hidrops, a los signos de hemorragia, al estado de las membranas y al riesgo de infección. ${K8('497')}</p>
  <p>En el quilotórax, el líquido se acumula alrededor del pulmón. Vaciar un derrame grande puede aliviar la compresión pulmonar continuada y el hidrops. En los casos con hidrops, la semana de gestación y la naturaleza de la lesión exigen valorar conjuntamente el parto anticipado y el tratamiento fetal. ${K8('497')}</p>
  <p>En una lesión sólida con hidrops que no puede tratarse con derivación, extirpar la masa mediante toracotomía deja espacio para el crecimiento del pulmón restante. El hidrops puede remitir. A cambio, la resección abierta conlleva el riesgo de una hemorragia fetal importante y de reanimación intrauterina. En los nueve casos de resección con EXIT al final de la gestación, los procedimientos se completaron sin complicaciones operatorias relevantes. ${K8('498')}</p>
</section>

<section class="wrap blk ders-sec" id="kl40b-fizyoloji">
  <h2>Asesoramiento, fisiología fetal y anestesia fetal directa</h2>
  <p class="intro">En la cirugía fetal se manejan dos pacientes a la vez; la seguridad de la madre es el foco principal y se tienen en cuenta los cambios fisiológicos maternos, resumidos en la lección anterior (<a href="#/dersler/klinik/18e">Capítulo 18e</a>). ${K8('498–499')}</p>

  <ul>
    <li><b>Volumen.</b> En el segundo trimestre corresponden unos 110–160 mL de sangre por cada kilogramo de peso fetal. Pasada la mitad de la gestación, el volumen total también puede estimarse a partir de la semana de gestación. ${K8('499')}</li>
    <li><b>Transporte de oxígeno.</b> Al principio, el transportador principal es la HbF. El cambio a la síntesis de hemoglobina del adulto comienza hacia la semana 32 y avanza de forma gradual. ${K8('499')}</li>
    <li><b>Reserva circulatoria.</b> Cuando la frecuencia cardiaca del feto disminuye, su capacidad de aumentar el volumen sistólico es limitada. Por ello, en una operación con riesgo de hemorragia fetal, el equipo quiere información tanto sobre la frecuencia como sobre el llenado. ${K8('499–500')}</li>
  </ul>
  ${sekil('fetal', 'Volumen sanguíneo fetal a medida que avanza la gestación', `La curva muestra la ecuación indicada para después de la mitad de la gestación. El resultado es el volumen total estimado en mL. ${K8('499')}`)}

  <p>En los casos no urgentes se realiza con la madre un asesoramiento multidisciplinar e imparcial de varios días, en el que se comparten la evolución natural del proceso, las limitaciones diagnósticas, las anomalías asociadas, los resultados a medio y largo plazo, la distinción entre métodos basados en la evidencia y experimentales, y las opciones de seguimiento sin intervención o de interrupción de la gestación. ${K8(499)} Se subraya que, aunque la fertilidad no parece verse afectada por la cirugía fetal abierta, todas las gestaciones posteriores requerirán cesárea por un riesgo de rotura y dehiscencia uterina comparable o mayor que el de la incisión de la cesárea clásica; se favorece la participación de la pareja o de las personas de apoyo, pero la decisión final es de la madre, y si el feto ha alcanzado la viabilidad, se comentan de antemano las preferencias sobre el parto urgente y la reanimación. ${K8(499)} Una información empática y realista reduce la ansiedad de los padres. ${K8(499)}</p>

  <div class="cols">
    <div class="card">
      <h3>Circulación fetal, hígado y regulación térmica</h3>
      <ul>
        <li><strong>Gasto cardiaco (425–550 mL/min/kg):</strong> es la suma de los gastos de los ventrículos derecho e izquierdo; por la menor densidad de miofibrillas, la regulación inmadura del Ca²⁺ (sensibilidad a la hipocalcemia), la baja distensibilidad (compliancia) ventricular (el corazón funciona cerca del máximo de la curva de Frank-Starling) y la limitación del llenado por los pulmones llenos de líquido, depende sobre todo de la <strong>frecuencia cardiaca</strong>; los cambios moderados de precarga influyen muy poco en el gasto. ${K8(499)}</li>
        <li><strong>Volumen sanguíneo y Hb:</strong> 2/3 del volumen fetoplacentario se encuentran en la placenta (la placenta recibe ~40% del gasto). El volumen en el 2.º trimestre es de 110–160 mL/kg y, pasada la mitad de la gestación, <code>11,2 × semana de gestación − 209,4 (mL)</code>; la Hb pasa de 11 g/dL en la semana 17 a 18 g/dL a término (cambio a HbA en la semana 32). El epitelio pulmonar produce un líquido que fluye hacia fuera por la tráquea, &gt;100 mL/kg/día. ${K8('499–500')}</li>
        <li><strong>Hígado y plaquetas:</strong> aunque las enzimas hepáticas fetales son inmaduras, los fármacos se metabolizan y la circulación umbilical aporta un metabolismo de primer paso antes de que el fármaco llegue al cerebro o al corazón; las plaquetas aparecen en la semana 5, alcanzan ~150×10⁹/L al final del 1.er trimestre y el rango del adulto en la semana 22. ${K8(500)}</li>
        <li><strong>Temperatura y monitorización intraoperatoria:</strong> el feto no puede generar calor por termogénesis; como en el feto humano la hipotermia produce <strong>bradicardia</strong>, se calienta a la madre con un calentador de aire forzado y el lavado intrauterino se hace con líquido caliente. ${K8(500)} Con la ecografía intraoperatoria se vigilan la FCF, la contractilidad, el llenado, el conducto arterioso y el flujo de la arteria umbilical (la pérdida/inversión del flujo diastólico es un signo de sufrimiento fetal); en modelos ovinos, ante la compresión del cordón la desaturación en la pulsioximetría precedió a la bradicardia. ${K8(500)}</li>
      </ul>
    </div>
    <div class="card">
      <h3>Percepción del dolor, fármacos fetales directos y neurotoxicidad</h3>
      <ul>
        <li><strong>Cronología del neurodesarrollo:</strong> en las semanas 16–18 se inicia la respuesta de estrés hipofisoadrenal y simpaticoadrenal (aunque está mediada por la médula espinal, el tronco encefálico y los ganglios basales; la caída de las hormonas de estrés no es una prueba absoluta de analgesia suficiente). Las terminaciones nerviosas cutáneas sensibles a la presión y a la temperatura aparecen en las semanas 6–10, los nociceptores en las 10–17 y la retirada refleja independiente de la corteza puede verse en la 19. Las fibras talámicas llegan a la subplaca visual en las semanas 20–22, a la corteza visual en las 23–27, a la somatosensorial en las 24–30 y a la placa cortical auditiva en las 26–28; el EEG cortical se detecta en el 2% del tiempo de registro en la semana 24 y en el 80% en la semana 34 (antes de la semana 24 es improbable el dolor consciente). ${K8('500–501')}</li>
        <li><strong>Anestesia fetal directa:</strong> para suprimir la respuesta de estrés y el movimiento, bajo guía ecográfica o visión directa, se administran al feto, por lo general en una sola inyección, <strong>fentanilo 10–20 µg/kg</strong> IM + <strong>atropina 20 µg/kg</strong> IM profiláctica + relajante muscular (<strong>rocuronio</strong> 2,5 mg/kg IM o 1,0 mg/kg por la vena umbilical; <strong>vecuronio</strong> 0,25 mg/kg IM o 0,1 mg/kg IV; inicio a los 2–5 min, duración de 1–2 h). ${K8(501)}</li>
        <li><strong>Transferencia de volátiles y neurotoxicidad:</strong> tras unos 10 min de anestesia general en la cesárea, la relación F/M del isoflurano es de ~0,7 y la del N₂O a los 3 min, de 0,83; en experimentos con animales, &gt;2 CAM redujeron el gasto materno y pudieron disminuir la perfusión uterina hasta un 30%, el desflurano a dosis altas puede causar disfunción moderada-grave del VI fetal y el sevoflurano a dosis altas, EEG epileptiforme/convulsiones. ${K8(501)} La advertencia de la FDA de 2016 llama a la cautela con la AG prolongada/repetida en niños de &lt;3 años o en el 3.er trimestre; no se ha demostrado daño con exposiciones breves ni en cuanto a dificultades de aprendizaje a los 5 años tras la cesárea (para seguir estos resultados se ha creado el registro NCT02591745). ${K8('501–502')}</li>
      </ul>
    </div>
  </div>

  <div class="tbl-wrap">
    <table class="tbl">
      <thead><tr><th>Prueba de coagulación (Tabla 63.6)</th><th>Sem. 19–23</th><th>Sem. 24–29</th><th>Sem. 30–38</th><th>Recién nacido a término</th></tr></thead>
      <tbody>
        <tr><td><strong>TP (s)</strong></td><td>32,5 (19–45)</td><td>32,2 (19–44)</td><td>22,6 (16–30)</td><td>16,7 (12–24) ${K8(500)}</td></tr>
        <tr><td><strong>TP (INR)</strong></td><td>6,4 (1,7–11,1)</td><td>6,2 (2,1–10,6)</td><td>3,0 (1,5–5,0)</td><td>1,7 (0,9–2,7) ${K8(500)}</td></tr>
        <tr><td><strong>TTPa (s)</strong></td><td>169 (83–250)</td><td>154,0 (87–210)</td><td>104,8 (76–128)</td><td>44,3 (35–52) ${K8(500)}</td></tr>
        <tr><td><strong>TT (s)</strong></td><td>34,2 (24–44)</td><td>26,2 (24–28)</td><td>21,4 (17–23)</td><td>20,4 (15–25) ${K8(500)}</td></tr>
      </tbody>
    </table>
  </div>
  <p>Los factores de coagulación se sintetizan con independencia de la circulación materna y no atraviesan la placenta; aunque sus niveles aumentan con la semana de gestación, la formación de coágulos en respuesta a la lesión tisular está disminuida respecto a los adultos durante toda la gestación y los primeros 6 meses de vida. ${K8(500)}</p>

  <h3>Consentimiento informado para una intervención que afecta a dos pacientes</h3>
  <p>El anestesiólogo evalúa los antecedentes y la exploración de la madre, así como los cambios fisiológicos debidos a la gestación. Comenta con el equipo si el riesgo que asumirá la madre es aceptable en relación con el beneficio esperado de la intervención fetal. El cirujano, el ecografista y el especialista en medicina materno-fetal también participan activamente en la planificación. ${K8('499')}</p>
  <p>En la reunión periódica del equipo se abordan además las necesidades de enfermería, el equipamiento del quirófano, el personal y los cuidados posteriores. El asesor genético y el trabajador social pueden apoyar a la familia. Según las necesidades, pueden solicitarse cuidados paliativos, asesoramiento ético o apoyo espiritual. Cada miembro del equipo explica su área y conoce el plan general que transmiten los demás. ${K8('499')}</p>
  <p>A la madre no se le explica solo lo que ocurrirá el día de la operación. En la conversación se tratan también cómo se vigilará el resto de la gestación, el momento y la forma del parto, el alcance de los cuidados neonatales y las gestaciones futuras. Se da a la familia información concreta sobre los resultados conocidos, las incertidumbres y la evolución esperada si no se realiza el procedimiento. ${K8('499')}</p>
  <p>Si el feto se encuentra en una semana compatible con la vida extrauterina, se comenta aparte el sufrimiento fetal inesperado. Se conoce de antemano el deseo de la madre sobre el parto urgente y la reanimación neonatal por si fracasa el tratamiento intrauterino. En un procedimiento no urgente se da tiempo suficiente para decidir. La participación de los allegados respalda la decisión informada de la madre. ${K8('499')}</p>
  <h3>¿De dónde puede provenir un cambio observado en la monitorización?</h3>
  <p>Que un fármaco administrado a la madre modifique su presión arterial, que aumente la actividad uterina y que haya una hipocapnia materna marcada pueden reducir el flujo sanguíneo uteroplacentario. Por parte del feto, además de la manipulación quirúrgica, la compresión directa sobre la vena cava inferior, el mediastino o el cordón umbilical puede alterar la circulación. Como un mismo cambio de la frecuencia cardiaca puede tener causas distintas, se evalúa conjuntamente a la madre y al feto. ${K8('499–500')}</p>
  <p>En la transfusión intrauterina, un movimiento fetal inesperado puede hacer que la aguja lesione el vaso umbilical. En el síndrome de transfusión feto-fetal, el láser aplicado a los vasos placentarios superficiales puede afectar a un vaso importante para la irrigación del feto. Por ello, la frecuencia cardiaca y la circulación son tan importantes en una intervención pequeña como en la cirugía abierta. ${K8('500')}</p>
  <p>Durante el parto, la frecuencia cardiaca puede monitorizarse con Doppler externo o con un electrodo de cuero cabelludo. En una intervención fetal, la ecocardiografía, la pulsioximetría y el Doppler de la arteria umbilical responden a preguntas distintas. En el EXIT también se ha podido usar un electrodo de cuero cabelludo tras salir la cabeza. Que la sonda de ecografía guíe la intervención o tape el campo quirúrgico puede impedir obtener imagen de forma continua. ${K8('500')}</p>
  <p>La pérdida o la inversión del flujo telediastólico en la arteria umbilical se asocia con una mayor morbilidad y mortalidad perinatales. En la misma exploración pueden evaluarse el llenado y la contracción del corazón y el flujo del conducto arterioso. Si se detecta un problema, se comprueba si se conserva la conexión placentaria y se elimina la compresión sobre el cordón o la placenta. ${K8('500')}</p>
  <p>Cuál es el primer monitor que mostrará la disminución del flujo umbilical no es igual en todos los casos. En la compresión experimental del cordón, en el feto de cordero la saturación descendió primero. En humanos, también se ha descrito que durante el parto la frecuencia cardiaca se enlentece antes que la desaturación. Por eso, una única medición normal no debe llevar a pasar por alto el deterioro que muestra otro monitor. ${K8('500')}</p>
  <p>Si la hemodinámica no mejora, puede ser necesario apoyar la presión materna, el gasto y la relajación uterina. En algunos casos se administra directamente al feto un fármaco de reanimación. Si la semana de gestación lo permite y estaba planificado, se plantean el parto y la reanimación fuera del útero. ${K8('500')}</p>
  <h3>Temperatura, líquido pulmonar y hemostasia</h3>
  <p>El líquido que producen los pulmones fetales los distiende y favorece su desarrollo. El exceso que sale por la tráquea se deglute o se suma al líquido amniótico. Los pulmones llenos de líquido limitan también mecánicamente el llenado de los ventrículos. Esta relación explica por qué se vigila de cerca la frecuencia cardiaca cuando la circulación se deteriora. ${K8('499–500')}</p>
  <p>La temperatura del feto la determina la madre a través del líquido amniótico circundante y de la circulación placentaria. La inducción puede reducir la temperatura central materna. La histerotomía y la exposición de los tejidos fetales añaden pérdida directa de calor. Mientras que en el feto de oveja se ha descrito taquicardia e hipertensión con el enfriamiento, en las observaciones en humanos destaca la bradicardia. ${K8('500')}</p>
  <p>En la cirugía abierta, la vigilancia de la temperatura materna y de la del líquido intrauterino se complementan. También en la intervención invasiva simple puede usarse calentamiento con aire forzado para mantener la normotermia de la madre. Cuando se pierde el líquido que rodea al feto, es especialmente importante reponerlo con líquido caliente. ${K8('500')}</p>
  <p>Los valores de coagulación de la tabla proceden de muestras de sangre del cordón umbilical. El primer número indica la media y los valores entre paréntesis, los límites que abarcan el 95% de la población estudiada. La duración de la misma prueba cambia considerablemente según la semana de gestación. Por eso, al interpretar un resultado fetal se consulta primero la columna de la semana de gestación correspondiente. ${K8('500')}</p>
  <h3>Reflejo, respuesta de estrés y analgesia</h3>
  <p>Un estímulo doloroso aplicado a la piel puede conducirse desde la fibra aferente periférica a la interneurona de la médula espinal y de ahí a la motoneurona. Este circuito corto produce el movimiento de retirada. La percepción consciente, en cambio, requiere que el estímulo llegue a la corteza sensorial primaria y que se desarrollen conexiones corticales más avanzadas. Observar el movimiento fetal no demuestra, por sí solo, una experiencia dolorosa cortical. ${K8('500–501')}</p>
  <p>Ver una fibra que llega a la corteza y la maduración de la red funcional son hallazgos distintos. El crecimiento de la corteza, la reorganización de las conexiones y el establecimiento de redes con otras estructuras centrales llevan tiempo. En el EEG, a medida que avanza la gestación, aumenta tanto el tiempo en que se observa actividad cortical como la nitidez de los patrones. ${K8('501')}</p>
  <p>Administrar opioides durante la cirugía en recién nacidos prematuros puede reducir las respuestas de adrenalina, noradrenalina, glucagón, aldosterona y corticosterona, así como los cambios de glucosa y lactato. En el feto, los opioides también atenúan la respuesta hormonal a la intervención. Sin embargo, del descenso de un solo nivel hormonal no puede concluirse que la analgesia sea suficiente. ${K8('501')}</p>
  <p>No se conocen las consecuencias a largo plazo del estrés fetal sin tratar ni la semana exacta en que empieza la percepción consciente del dolor. La fuente, teniendo en cuenta también la experiencia de más de 35 años en recién nacidos y fetos, recomienda administrar analgesia en las intervenciones fetales dolorosas. Entre los efectos buscados figuran limitar el estrés circulatorio y ayudar a evitar el movimiento durante la cirugía. ${K8('501')}</p>
  <p>La vía de administración del fármaco depende del objetivo de la intervención. En la fetoscopia sobre el cordón o la placenta, el remifentanilo que pasa de la madre puede proporcionar suficiente inmovilidad. En cambio, en procedimientos como la colocación de una derivación, la intervención cardiaca fetal o la reparación endoscópica del mielomeningocele, se estimula directamente el tejido fetal. En estos casos se planifican la analgesia opioide y, si es necesario, además un bloqueo neuromuscular. ${K8('501–502')}</p>
  <h3>Paso placentario y resultados a largo plazo</h3>
  <p>El nivel fetal del anestésico volátil depende tanto de la concentración administrada a la madre como de la duración de la administración. Aunque el paso del sevoflurano y del desflurano parece similar al del isoflurano, la fuente no comunica una relación fetal/materna medida en el feto humano para estos dos fármacos. Las relaciones dadas para el isoflurano y el óxido nitroso corresponden a distintos tiempos de exposición. ${K8('501')}</p>
  <p>Con niveles altos de volátiles puede deprimirse el miocardio fetal y agravarse la acidosis. La relación entre los niveles altos de desflurano y la disfunción sistólica del ventrículo izquierdo se basa en datos ecocardiográficos retrospectivos. El EEG epileptiforme y las convulsiones con sevoflurano se han observado en informes de casos. Estos hallazgos explican el interés por las técnicas que reducen la necesidad de volátil a la vez que logran la relajación uterina. ${K8('501')}</p>
  <p>El origen de la evidencia sobre el cerebro en desarrollo es importante. En modelos animales se han descrito cambios histológicos y problemas de memoria y aprendizaje. En primates no humanos, tras la exposición repetida a sevoflurano en la lactancia, se detectaron a los 1–2 años cambios cognitivos y conductuales. De estos hallazgos no puede deducirse la magnitud del efecto en el feto humano. ${K8('501–502')}</p>
  <p>Dos estudios prospectivos en humanos que examinaron una anestesia breve no mostraron deterioro del neurodesarrollo a largo plazo. Tampoco se halló, en un estudio retrospectivo, relación entre la anestesia general en la cesárea y las dificultades de aprendizaje a los cinco años. Estos estudios no equivalen directamente a una exposición repetida o prolongada en la cirugía fetal. ${K8('502')}</p>
  <p>En la época de publicación de la fuente no había ningún estudio que comparara directamente los resultados neurocognitivos de quienes recibieron anestesia durante la cirugía fetal. No se había demostrado la superioridad de un anestésico general concreto ni que la exposición durante el periodo fetal fuera más dañina que en el periodo neonatal. Que esos mismos niños puedan recibir anestesia de nuevo más adelante dificulta separar los efectos en los registros a largo plazo. ${K8('502')}</p>
</section>

<section class="wrap blk ders-sec" id="kl40b-acik">
  <h2>Manejo perioperatorio y tocólisis en la cirugía fetal abierta</h2>
  <p class="intro">La cirugía fetal abierta, que requiere histerotomía, se realiza ante todo con anestesia general; exige una relajación uterina profunda, un control estricto de la hemodinámica materna y restricción de líquidos (para evitar el edema pulmonar), vigilancia fetal y una tocólisis posoperatoria intensa. ${K8('502–505')}</p>

  <ul>
    <li><b>Antes de la inducción,</b> registre los valores basales de frecuencia cardiaca, función sistólica y flujo umbilical. ${K8('503')}</li>
    <li><b>Durante la manipulación,</b> si se observa un deterioro de la frecuencia cardiaca o de la contractilidad, compruebe si el cordón y la placenta están comprimidos. ${K8('500')}</li>
    <li><b>Del lado materno,</b> evalúe la presión arterial, el gasto cardiaco y la relajación del útero. Si es necesario, active el plan de reanimación fetal. ${K8('500')}</li>
  </ul>
  ${sekil('acik', 'Compresión del cordón y retorno venoso en la cirugía fetal abierta', `El corte longitudinal del vaso es esquemático. El movimiento de las células indica la dirección del flujo; no hay escala de velocidad. ${K8('500')}`)}

  <p><strong>Anestesia en las intervenciones invasivas simples:</strong> en los procedimientos guiados por ecografía y en las fetoscopias con trocares de 2–5 mm, suele bastar con infiltración de anestésico local en la pared abdominal (± sedación ligera); si se necesita inmovilidad materna, hay falta de colaboración o puede requerirse una minilaparotomía, se prefiere el bloqueo neuroaxial, y rara vez hace falta AG (salvo dificultad de placenta/posición o MMC que requiera exteriorización). ${K8(502)} Para prevenir el edema pulmonar materno se evita el lavado con cristaloides a presión excesiva en la cavidad amniótica; en la fetoscopia, una perfusión materna de remifentanilo (0,1 µg/kg/min) reduce el movimiento fetal mejor que el diazepam, pero no garantiza la inmovilidad en las intervenciones fetales directas. ${K8(502)} Antes de todo procedimiento invasivo, se pasan al campo quirúrgico atropina (20 µg/kg) y adrenalina (10 µg/kg) calculadas por peso y con etiqueta estéril y, en las semanas en que la vida extrauterina es posible, se prepara una cesárea urgente por si hay bradicardia refractaria. ${K8(502)} En la cirugía fetal abierta, en cambio, se aplica un protocolo perioperatorio completo: ${K8('502–505')}</p>

  <ul>
    <li><strong>Preparación preoperatoria (Cuadro 63.2):</strong> antiácido no particulado, indometacina rectal preoperatoria, catéter epidural para la analgesia posoperatoria (con dosis de prueba), sangre compatible para la madre según las pruebas cruzadas y sangre para el feto (O negativo, CMV negativo, irradiada, leucorreducida, con pruebas cruzadas compatibles con la madre) y fármacos de reanimación fetal en el campo estéril (atropina 20 µg/kg, adrenalina 10 µg/kg, cristaloide 10 mL/kg). ${K8('503')}</li>
    <li><strong>Inducción y hemodinámica:</strong> desplazamiento uterino a la izquierda, preoxigenación de 3 min, inducción de secuencia rápida, FiO₂ &gt;50%, ETCO₂ 28–32 mmHg, vía IV de gran calibre + línea arterial (si no hay línea arterial, se deja accesible un brazo materno por si hay inestabilidad inesperada), dispositivos de compresión de las extremidades inferiores, calentamiento de la madre y restricción de líquidos (&lt;2 L; algunos equipos aplican &lt;500 mL, pero no se ha demostrado el beneficio de una restricción intensa). ${K8('503–504')} La PAS se mantiene dentro de un margen de ±10% respecto al valor basal y la PAM &gt;65 mmHg (la fenilefrina puede usarse aunque cause pequeños cambios en el equilibrio ácido-base fetal; la efedrina y/o el glicopirrolato conservan la frecuencia cardiaca y el gasto maternos). ${K8('503–504')}</li>
    <li><strong>Opciones de relajación uterina:</strong> antes de la histerotomía, anestésico volátil a una concentración al final de la espiración <strong>≥2 CAM</strong> (hasta 3 CAM) o, para reducir la disfunción del VI fetal y el riesgo de convulsiones, volátil a <strong>1,0–1,5 CAM</strong> + propofol y remifentanilo IV (en el experimento con ovejas el nivel fetal de propofol es claramente inferior al materno; el remifentanilo tiene en la gestación una cinética similar y atraviesa con facilidad la placenta); para una relajación adicional, bolo (50–200 µg) o perfusión de nitroglicerina IV; ante riesgo de HM, la opción descrita para el EXIT es la técnica neuroaxial + NTG IV (hasta 20 µg/kg/min). ${K8('503–504')}</li>
    <li><strong>Histerotomía, parto urgente y cierre:</strong> se usa una grapadora con grapas de lactómero reabsorbibles lejos de la placenta (previene la hemorragia en el útero relajado y fija las membranas al endometrio); se hace lavado con cristaloide caliente y monitorización de la temperatura intrauterina. ${K8(504)} Si el riesgo de hemorragia fetal es alto, se utiliza la vía IV fetal (o, en urgencia, la vena umbilical desde el campo); si en el colapso materno no hay respuesta en el <strong>minuto 4</strong>, se realiza el parto urgente. ${K8(504)} Al comenzar el cierre, se administra en 20 min una <strong>dosis de carga de 4–6 g de MgSO₄ IV</strong> → <strong>perfusión de 1–2 g/h</strong> (~24 h). Se suspende el anestésico volátil y se inicia la anestesia epidural (por la prolongación del BNM materno debida al MgSO₄, la monitorización neuromuscular es imprescindible). ${K8('503–505')}</li>
    <li><strong>Tocólisis, analgesia y seguimiento posoperatorios:</strong> vigilancia uterina continua durante 2–3 días y monitorización de la FCF, con la duración determinada según la semana de gestación y el estado fetal; pueden necesitarse indometacina, nifedipino y terbutalina, y en quienes reciben indometacina se hace una ecocardiografía fetal periódica para vigilar el cierre precoz del conducto arterioso; en Europa se usa con menos efectos adversos maternos el antagonista de la oxitocina atosiban (no se usa en EE. UU.). ${K8(505)} En las intervenciones invasivas simples, opioide oral/paracetamol y, en la cirugía abierta, epidural a dosis bajas o PCA IV durante 1–2 días (un control del dolor insuficiente puede aumentar la oxitocina y desencadenar el parto prematuro; los opioides pueden reducir la variabilidad de la FCF). ${K8(505)} La paciente permanece cerca del centro durante las primeras semanas, puede necesitar corticoides para la maduración pulmonar y el parto suele planificarse por cesárea en la semana 37. ${K8(505)}</li>
  </ul>

  <h3>¿Cómo cambia el plan al pasar de la fetoscopia a la histerotomía?</h3>
  <p>Añadir un opioide o una benzodiazepina a la infiltración local puede reducir el dolor y la ansiedad de la madre. El paso placentario también puede reducir el movimiento fetal. Sin embargo, en una intervención en la que la aguja debe permanecer fija en el cordón o el catéter en el tórax, no se supone que el movimiento vaya a desaparecer por completo. La necesidad de administrar un relajante muscular directamente al feto se valora según esta característica del procedimiento. ${K8('502')}</p>
  <p>El desplazamiento de la aguja de transfusión o del catéter torácico puede causar traumatismo, hemorragia o alteración de la circulación umbilical. En los procedimientos dolorosos, puede ser necesario administrar además un opioide directamente al feto incluso durante la anestesia general, en la que el anestésico volátil atraviesa la placenta. Cuando se planifican analgesia e inmovilidad, el equipo decide de antemano con qué fármaco logrará ambos objetivos. ${K8('502')}</p>
  <p>Las jeringas de reanimación que se pasan al campo estéril llevan el nombre del fármaco y una dosis calculada según el peso fetal estimado. Según la urgencia y el acceso, el cirujano puede administrar el fármaco por vía intramuscular, intravenosa o intracardiaca guiado por ecografía. Si la bradicardia persiste pese a la reanimación intrauterina, en una semana compatible con la vida el anestesiólogo se prepara para una anestesia general materna urgente y para apoyar al equipo neonatal. ${K8('502')}</p>
  <p>En el abordaje abierto aumentan el estímulo quirúrgico y la posibilidad de pérdida de sangre. El acceso directo al feto permite administrar fármacos y sangre, pero también puede provocar alteraciones circulatorias por la manipulación. La reanimación simultánea de la madre y del feto y la posibilidad de un parto urgente forman parte del plan del quirófano. ${K8('502')}</p>
  <h3>De la inducción a la histerotomía</h3>
  <p>Se completa la exploración de la madre. En la evaluación fetal detallada se buscan anomalías asociadas, se estima el peso fetal y se registra la posición de la placenta. El peso estimado determina las dosis de los fármacos fetales que se prepararán de antemano. La ecocardiografía y el registro del flujo del cordón previos a la inducción pueden compararse con los hallazgos tras los cambios de posición y de anestesia. ${K8('503')}</p>
  <p>Se colocan los monitores maternos estándar y se consigue el desplazamiento uterino a la izquierda. La profilaxis antibiótica adecuada para la gestante, la sonda urinaria y la profilaxis de la trombosis venosa también forman parte de la preparación. Una vía venosa de gran calibre puede usarse ante una posible pérdida rápida de sangre. Si no hay catéter arterial, un brazo debe seguir accesible incluso una vez colocados los campos quirúrgicos. ${K8('503')}</p>
  <p>En el periodo inicial tras la inducción anestésica se usan las concentraciones anestésicas habituales. A medida que se acercan la cirugía y la incisión uterina, se aumenta la concentración según la relajación. Al ajustar la ventilación se evita la hipocapnia marcada. Vigilar la presión y la frecuencia cardiaca de la madre ayuda a reconocer el efecto de los niveles altos de volátil sobre el gasto materno y la perfusión uteroplacentaria. ${K8('503–504')}</p>
  <p>La relajación del útero se evalúa quirúrgicamente. Si persisten las contracciones, puede aumentarse el nivel de volátil o añadirse nitroglicerina. En el enfoque en que una menor concentración de volátil se complementa con fármacos intravenosos, el objetivo es reducir la exposición fetal manteniendo una relajación quirúrgica adecuada. Mientras el útero permanezca relajado, no se ha demostrado que una técnica dé mejor resultado fetal que otra. ${K8('504')}</p>
  <p>La administración de nitroglicerina a dosis altas, descrita como alternativa al anestésico volátil en una paciente con susceptibilidad a la hipertermia maligna, es una experiencia de EXIT. Por el riesgo de edema pulmonar materno, no es apropiado usar la dosis de esa experiencia como dosis habitual para toda la cirugía fetal abierta. En la paciente que recibe tocolíticos, el plan de líquidos intravenosos también se valora junto con este riesgo. ${K8('504')}</p>
  <h3>Útero abierto y hemorragia inesperada</h3>
  <p>Cuando se exterioriza el útero, se determina el borde de la placenta con ecografía. La pequeña incisión inicial se hace lejos de la placenta y se amplía con un dispositivo de grapas. Fijar las membranas al endometrio y limitar la hemorragia del borde de la incisión son dos objetivos de un mismo gesto. Como en un útero relajado la hemorragia puede aumentar con rapidez, es necesario vigilar el campo quirúrgico y comunicarse de forma continua con el cirujano. ${K8('504')}</p>
  <p>Tras la histerotomía puede colocarse un monitor fetal directo. Además de la frecuencia cardiaca, se evalúan de forma intermitente la función ventricular y el flujo umbilical. Si los hallazgos no se explican entre sí, en raras ocasiones se recurre a una gasometría de sangre del cordón umbilical. El opioide y el relajante muscular pueden administrarse antes de abrir el útero, guiados por ecografía, o una vez abierto, viendo al feto. ${K8('504')}</p>
  <p>Para evitar la pérdida de calor, la pérdida de líquido amniótico se repone con cristaloide caliente. La sangre y los líquidos que se dan por un vaso fetal también se calientan. Si se espera pérdida de sangre en la escisión de una masa, se prefiere un acceso intravenoso fetal conseguido de antemano. En una urgencia, si no hay vía periférica, puede cateterizarse la vena umbilical en el campo quirúrgico y transfundir por ella. ${K8('504')}</p>
  <p>En el colapso materno, la justificación de la decisión de parto es la circulación de la madre. Si al final del cuarto minuto no se ha logrado una hemodinámica materna adecuada pese a la reanimación, el parto urgente puede facilitar la reanimación materna al reducir la compresión aortocava. Por esta posibilidad, el neonatólogo y el equipo de reanimación neonatal deben poder intervenir de inmediato cuando haga falta. ${K8('504')}</p>
  <h3>Cierre y seguimiento</h3>
  <p>Al cerrar el útero se administra la dosis de carga de magnesio para continuar la tocólisis. El anestésico volátil se reduce de forma marcada o se suspende una vez completada la carga. Puede iniciarse la anestesia a través del catéter epidural tras la dosis de prueba, apoyada si es necesario con opioide intravenoso, propofol o un agente volátil. Cuando la madre despierta, si la hemodinámica y la recuperación neuromuscular son adecuadas, se retira el tubo traqueal. ${K8('504')}</p>
  <p>La necesidad de tocólisis varía según la magnitud de la intervención. Tras una cordocentesis o una transfusión intrauterina no se necesita tocólisis sistemática. Antes de colocar una derivación o de una fetoscopia puede hacerse profilaxis con indometacina, y en estas pacientes rara vez hace falta un tocolítico posoperatorio adicional. Tras la cirugía abierta, en cambio, son frecuentes las contracciones uterinas precoces y la perfusión de magnesio puede mantenerse unas 24 horas o más. ${K8('504–505')}</p>
  <p>Durante la ecografía fetal y el control de la frecuencia cardiaca se valoran la infección, la insuficiencia cardiaca, la hemorragia intracraneal, el oligohidramnios y la posibilidad de pérdida fetal. En los cuidados maternos también se vigilan la hemorragia, la infección de la herida, el tromboembolismo venoso y el dolor. Ante la sospecha de edema pulmonar se solicita una radiografía de tórax y, según la necesidad, se planifica el traslado a cuidados intensivos. ${K8('505')}</p>
  <p>Tras la cirugía abierta, por vía epidural pueden combinarse un anestésico local a dosis baja y un opioide. La PCA con opioide intravenoso puede ser una alternativa a la analgesia epidural y también puede emplearse tras suspenderla. Saber que la variabilidad de la frecuencia cardiaca fetal puede disminuir en la paciente que recibe opioides ayuda a interpretar el monitor. ${K8('505')}</p>
  <p>Cuando la paciente recibe el alta, se evalúan periódicamente la seguridad de la gestación y el crecimiento fetal. Se recomienda que durante las primeras semanas permanezca cerca del centro, porque pueden presentarse rotura prematura de membranas, infección, trabajo de parto pretérmino y rotura uterina. Si el parto se inicia pronto, la histerotomía reciente puede obligar a una cesárea urgente. La semana 37 planificada se reconsidera en función de esta posibilidad. ${K8('505')}</p>
</section>

<section class="wrap blk ders-sec" id="kl40b-exit">
  <h2>Tratamiento extrauterino intraparto (EXIT) y orientaciones futuras</h2>
  <p class="intro">El procedimiento EXIT permite asegurar la vía aérea, resecar una masa o pasar a ECMO antes del parto mientras el feto sigue oxigenándose mediante la circulación uteroplacentaria («bypass placentario»). ${K8('505–507')}</p>


  ${sekil('exit', '¿Cuándo se pinza el cordón durante el EXIT?', `Evalúe por separado la posición del tubo y el efecto de la ventilación pulmonar. Las ramas muestran dos respuestas de oxigenación distintas. ${K8('506–507')}`)}

  <div class="cols">
    <div class="card">
      <h3>Indicaciones del EXIT (Tabla 63.7)</h3>
      <ul>
        <li><strong>Compresión/obstrucción de la vía aérea:</strong> intrínseca (CHAOS, atresia/estenosis/membrana/quiste laríngeos, atresia/estenosis traqueal), extrínseca (teratoma cervical, higroma quístico, épulis, bocio, hemangioma, linfangioma, neuroblastoma), malformación craneofacial e iatrogénica (retirada del balón de FETO en la HDC). ${K8(505)}</li>
        <li><strong>Resección / ECMO / cirugía prolongada:</strong> masas intratorácicas (quiste broncogénico, secuestro, CPAM, masa mediastínica, tumor torácico), trastornos cardiopulmonares (estenosis aórtica con tabique auricular íntegro/defectuoso o síndrome del corazón izquierdo hipoplásico, ECMO como puente en la HDC grave) y separación de gemelos unidos. ${K8(505)}</li>
      </ul>
    </div>
    <div class="card">
      <h3>Monitorización fetal, oxigenación y transición al parto</h3>
      <ul>
        <li><strong>Preparación y extracción:</strong> carro de EXIT portátil y lista de verificación; circuito de ventilación estéril con manómetro, varios TET/laringoscopios, broncoscopio rígido/flexible, calcio/atropina/adrenalina y sangre fetal O(-) preparados. ${K8(506)} Por lo general solo se extraen la cabeza y los hombros (todo el cuerpo si se interviene en el tórax); se coloca un <strong>pulsioxímetro</strong> en la mano, se lava el útero con cristaloide caliente y se evita la compresión del cordón. ${K8(506)}</li>
        <li><strong>Anestesia:</strong> volátil ≥2 CAM o técnica neuroaxial + NTG IV (1–10 µg/kg/min; se metaboliza en gran parte en la placenta; en perfusiones largas, línea arterial + vigilancia del edema pulmonar) ± remifentanilo (0,1–0,3 µg/kg/min); si es necesario, se administra al feto fentanilo IM (5–15 µg/kg) o morfina (0,1 mg/kg) + rocuronio (2,5 mg/kg)/vecuronio (0,3 mg/kg) ± atropina (20 µg/kg) (aunque los niveles séricos fetales muestran una variabilidad notable). ${K8(506)}</li>
        <li><strong>Umbral de SpO₂ y transición:</strong> la SpO₂ fetal, que antes de la ventilación es del <strong>40–70%</strong>, debe subir con la ventilación a <strong>&gt;90%</strong> (se confirma el TET con capnografía y, si es necesario, se da surfactante); si no mejora, se inicia la <strong>ECMO sin pinzar el cordón</strong>. ${K8(507)} En el momento del pinzamiento del cordón se reduce el volátil a <strong>0,5 CAM</strong> (puede apoyarse con N₂O, propofol/opioide), se suspende la NTG y se administra oxitocina de rutina (+ uterotónico adicional). ${K8(507)}</li>
      </ul>
    </div>
  </div>
  <p><strong>Resultados, normas éticas y futuro:</strong> dado que los resultados en centros nuevos y poco experimentados tienden a ser peores que en los centros de investigación clínica, los comités de bioética del ACOG y de la AAP recomiendan un consentimiento exhaustivo, supervisión institucional, un equipo multidisciplinar y la participación en una red de datos (probar en humanos sin evidencia en modelos animales contradice el principio <em>primum non nocere</em>). ${K8(507)} Con vistas al futuro, se investigan la terapia intrauterina con células madre, la terapia génica intrauterina y las <strong>unidades placentarias artificiales</strong>, que sostendrían al recién nacido pretérmino mediante un intercambio continuo de líquido. ${K8(507)}</p>

  ${sekil('donanim', 'Set estéril de vía aérea para el EXIT', `Tres instrumentos usados en la intervención sobre la vía aérea. El circuito de ventilación, la fuente de oxígeno y el material de reanimación se preparan aparte. ${K8(506)}`)}

  <h3>¿Cómo trabaja el equipo mientras continúa el soporte placentario?</h3>
  <p>El EXIT se desarrolló en primer lugar para poder retirar de forma controlada durante el parto el oclusor colocado en la tráquea fetal en el tratamiento de la hernia diafragmática. Más tarde las indicaciones se ampliaron para incluir asegurar la vía aérea, resecar masas intratorácicas y establecer el soporte circulatorio antes del parto. La necesidad común de estos procedimientos es que la oxigenación pueda continuar a través de la placenta mientras se completa la intervención. ${K8('505')}</p>
  <p>Un EXIT que termina con la intubación puede durar unos minutos. En cambio, la extirpación de una masa cervical con traqueostomía, la resección intratorácica o la canulación para ECMO pueden llevar horas. El equipo comenta antes de la operación los pasos que podrían prolongar la intervención. Preparar el material antes de entrar al quirófano ahorra tiempo, sobre todo si hay un parto más temprano de lo esperado o un procedimiento urgente. ${K8('506')}</p>
  <p>Al circuito estéril de ventilación fetal se conectan una fuente de aire y otra de oxígeno. Se prepara un manómetro para vigilar la presión. Deben estar accesibles tubos y laringoscopios de distintos tamaños, además de broncoscopios neonatales rígidos y flexibles. Un torniquete y un catéter estériles para la vía venosa, cristaloide para la reposición de volumen y sangre apta para la transfusión fetal forman parte de la misma preparación. ${K8('506')}</p>
  <p>La sangre con pruebas cruzadas para la madre está disponible en el quirófano. Los uterotónicos que se usarán tras el parto y la separación de la placenta se preparan de antemano. Mientras un equipo trabaja con la vía aérea, se siguen vigilando la hemodinámica materna y la relajación uterina. Que la placenta siga unida puede dar soporte al feto cuando la perfusión materna es adecuada. ${K8('506')}</p>
  <p>El bolo de nitroglicerina descrito para el EXIT es de 100–250 µg y la perfusión, de 1–10 µg/kg/min. Aunque el fármaco puede atravesar la placenta, como aquí se metaboliza en buena parte, sus efectos fetales pueden ser limitados. En una perfusión prolongada se vigilan la presión arterial invasiva y los signos de edema pulmonar. El remifentanilo concomitante atraviesa rápido la placenta y puede contribuir a la inmovilidad fetal. ${K8('506')}</p>
  <p>Incluso con administración directa de fármacos al feto, la concentración de fentanilo medida en sangre del cordón varió entre los casos. También con los relajantes musculares y otros fármacos puede ser difícil prever el efecto clínico solo a partir de la dosis calculada. En el periodo que evaluó la fuente, no había ninguna comparación clínica prospectiva que determinara el mejor método anestésico para el EXIT. ${K8('506')}</p>
  <p>Para la intervención en la cabeza y el cuello se extrae solo la zona necesaria. Si hay que acceder al tórax o a otra región, puede ser necesario sacar todo el cuerpo. En ambos casos el objetivo es mantener la circulación sin comprimir ni manipular innecesariamente el cordón. El lavado continuo con líquido caliente ayuda a conservar la temperatura del feto y a evitar el espasmo de los vasos umbilicales. ${K8('506')}</p>
  <p>Antes de la histerotomía, la monitorización básica es la ecocardiografía y la ecografía del flujo umbilical. El oxímetro, colocado cuando la mano es accesible, permite comparar el nivel previo a la ventilación pulmonar con la respuesta tras iniciarla. La capnografía ayuda a confirmar la posición del tubo. Si es necesario, el surfactante puede administrarse una vez colocado el tubo. ${K8('506–507')}</p>
  <p>Al trasladar al recién nacido a cuidados intensivos para una atención avanzada, debe protegerse la vía aérea provisional. Del lado de la madre, el objetivo ahora es la contracción del útero y la reducción de la pérdida de sangre. Cuando el tono uterino es suficiente y la madre está estable desde el punto de vista hemodinámico, puede pasarse a la analgesia epidural. La extubación se realiza cuando la madre está completamente despierta. ${K8('507')}</p>
  <h3>¿Con qué criterios se evalúan los resultados?</h3>
  <p>La evaluación de una intervención fetal exitosa no termina en el quirófano. La prematuridad puede contribuir a la morbilidad a largo plazo mediante el síndrome de dificultad respiratoria, la enterocolitis necrosante y la hemorragia intraventricular. Prevenir el parto precoz y atender al recién nacido pretérmino es tan importante como perfeccionar la técnica quirúrgica. ${K8('507')}</p>
  <p>Fuera de los criterios de selección de pacientes de los centros de investigación con experiencia, o en centros nuevos que realizan pocos procedimientos, los resultados pueden ser distintos. En el paso de una intervención innovadora a un ensayo aleatorizado y de este a la atención estándar, deben medirse tanto los beneficios fetales como la morbilidad que asume la madre. Los derechos de la madre, el acceso a los servicios y la opción de interrumpir la gestación son dimensiones éticas del proceso de consentimiento. ${K8('507')}</p>
  <p>Muchas prácticas anestésicas se basan en estudios con animales y en series clínicas descriptivas. En los estudios comparativos deben examinarse conjuntamente la estabilidad de la circulación materna y fetal, el tono uterino y la perfusión placentaria. Además de la inmovilidad, el nivel de anestesia que limita la respuesta de estrés, los resultados del neurodesarrollo, la selección adecuada de pacientes, el momento de la intervención y la formación del equipo son áreas de investigación abiertas. ${K8('507')}</p>
</section>

<section class="wrap blk ders-sec" id="kl40b-p1">
  <h2>Part I · Práctica de MTF (verdadero o falso múltiple)</h2>
  <p class="intro">3 preguntas de verdadero–falso de cinco afirmaciones sobre el TSC, la CPAM, la fisiología fetal, la cirugía fetal abierta y el procedimiento EXIT.</p>
  <div data-viz="mtf" data-q="kl40b-1"></div>
  <div data-viz="mtf" data-q="kl40b-2"></div>
  <div data-viz="mtf" data-q="kl40b-3"></div>
</section>

<section class="wrap blk ders-sec" id="kl40b-p2">
  <h2>Part II · SOE 3 · Anestesia clínica</h2>
  <div class="card soe-soru">
    <h3>Pregunta de apertura</h3>
    <p>Se planifica un procedimiento EXIT en una gestación de 36 semanas por un teratoma cervical fetal con compresión grave de la vía aérea. Se prevé extraer la cabeza y los hombros, hacer laringoscopia directa y broncoscopia rígida y, si es necesario, pasar a ECMO. Resuma la anestesia materna, la analgesia y la monitorización fetales y el cambio de manejo en el momento del pinzamiento del cordón.</p>
  </div>
  <h3>Esquema de respuesta</h3>
  <ol class="iskelet">
    <li><strong>Preparación preoperatoria y del equipo:</strong> planificación multidisciplinar, catéter epidural preoperatorio, sangre compatible para la madre según las pruebas cruzadas y sangre para el feto O negativo, CMV negativo e irradiada, set estéril de vía aérea/ventilación para el EXIT y fármacos de reanimación fetal según el peso (atropina 20 µg/kg, adrenalina 10 µg/kg, calcio). ${K8('503, 506')}</li>
    <li><strong>Anestesia materna y relajación uterina profunda:</strong> DUI, FiO₂ &gt;50% tras la ISR, ETCO₂ 28–32 mmHg, restricción de líquidos (&lt;2 L) y PAM &gt;65 mmHg; para una relajación uterina prolongada, se usa volátil ≥2 CAM (o 1–1,5 CAM + propofol/remifentanilo ± bolo/perfusión de NTG IV). ${K8('503–506')}</li>
    <li><strong>Anestesia fetal directa y monitorización:</strong> se puede administrar al feto fentanilo IM (5–15 µg/kg) o morfina (0,1 mg/kg), rocuronio (2,5 mg/kg)/vecuronio (0,3 mg/kg) ± atropina (20 µg/kg); tras la extracción de la cabeza y los hombros se coloca un pulsioxímetro en la mano y se mantiene el lavado con cristaloide caliente. ${K8(506)}</li>
    <li><strong>Éxito de la vía aérea y decisión sobre la ECMO:</strong> antes de la ventilación la SpO₂ fetal es del 40–70%; tras la intubación y la confirmación con capnografía debe subir a &gt;90%. Si la SpO₂ no aumenta pese a una intubación adecuada, se inicia la ECMO antes de pinzar el cordón umbilical. ${K8(507)}</li>
    <li><strong>Pinzamiento del cordón y transición posparto:</strong> al pinzar el cordón se reduce de inmediato el volátil a 0,5 CAM, se suspende la NTG y se administran oxitocina de rutina y, si es necesario, uterotónicos adicionales; una vez estabilizada la hemodinámica y recuperado el tono uterino, se inicia la analgesia epidural y se extuba a la madre despierta. ${K8(507)}</li>
  </ol>
  <div class="note"><b>Dibuje/Explique.</b> En la línea temporal del EXIT, muestre con flechas el periodo de relajación con CAM alta/NTG antes de la histerotomía, la transición de la SpO₂ del 40–70% a &gt;90% y el cambio brusco de anestésico/uterotónico en el momento del pinzamiento del cordón. ${K8('506–507')}</div>
  <div class="note plain"><b>Posibles preguntas adicionales.</b> El examinador puede hacer las siguientes preguntas: (1) ¿Cómo consigue la relajación uterina durante el EXIT en una gestante con riesgo de hipertermia maligna? ${K8('504, 506')} (2) Si se produce una parada cardiaca materna en la cirugía fetal abierta, ¿cuál es el umbral para el parto urgente? ${K8(504)} (3) ¿Por qué hace falta una ecocardiografía fetal periódica en las pacientes que reciben tocólisis con indometacina? ${K8(505)}</div>
</section>

<section class="wrap blk ders-sec" id="kl40b-ozet">
  <h2>Resumen</h2>
  <ul class="ozet">
    <li>En el TSC, el tipo I es apto para la intervención y el tipo IV no; en una serie, la supervivencia fue del 63,6% con la ablación de los vasos nutricios y del 40,9% con la ablación intersticial, y el hidrops fetal puede desencadenar el síndrome del espejo, que amenaza la vida de la madre y en el que las plaquetas y las enzimas hepáticas suelen ser normales. ${K8(495)}</li>
    <li>En la CPAM, en la serie de 71 fetos, el valor predictivo negativo de una CVR &lt;0,56 para un resultado posnatal desfavorable es del 100%, y una CVR &gt;1,6 conlleva un riesgo alto de hidrops; cuando se desarrolla hidrops, la supervivencia sin intervención es &lt;5%. En la serie mixta con derivación, la supervivencia neonatal fue del 68%. ${K8('496–497')}</li>
    <li>El gasto cardiaco fetal depende de la frecuencia (425–550 mL/min/kg); como el feto no puede generar calor por termogénesis, la hipotermia produce bradicardia; aunque antes de la semana 24 es improbable la percepción consciente del dolor, se administran fentanilo IM (10–20 µg/kg), atropina (20 µg/kg) y un relajante muscular. ${K8('499–501')}</li>
    <li>En la cirugía fetal abierta, la relajación uterina se logra con ≥2 CAM (o 1–1,5 CAM + propofol/remifentanilo ± NTG); si al final del minuto 4 del colapso materno no se logra una circulación adecuada, se hace el parto urgente; en el cierre se da una carga de 4–6 g de MgSO₄ → perfusión de 1–2 g/h. ${K8('503–504')}</li>
    <li>En el procedimiento EXIT, si la SpO₂ fetal no sube con la ventilación del 40–70% a &gt;90%, se inicia la ECMO sin pinzar el cordón; en el momento en que se pinza el cordón se reduce el volátil a 0,5 CAM, se suspende la NTG y se administra oxitocina. ${K8(507)}</li>
  </ul>
  <div data-viz="tamam" data-modul="klinik" data-bolum="40b"></div>
  <nav class="ders-gec" aria-label="Entre lecciones">
    <a href="#/dersler/klinik/40a">← Principios de la cirugía fetal, intervenciones mínimamente invasivas (FIGS-IT) y cirugía fetoscópica (STFF, FETO, mielomeningocele)</a>
    <a href="#/dersler/klinik/41a">Siguiente: Principios éticos en la atención anestésica, capacidad de decisión, consentimiento informado/rechazo y revelación de errores médicos →</a>
  </nav>
</section>`
  };

  function soru(no, kok, kaynak, onermeler) {
    return { no, kok, kaynak, kagit: 'Paper B · Anestesia clínica', onermeler };
  }

  VERI.sorular['kl40b-1'] = soru(
    1,
    '¿Cuáles de las siguientes afirmaciones sobre el teratoma sacrococcígeo (TSC), el síndrome del espejo materno y la CPAM son verdaderas?',
    'K8 C2 B63 · TSC y CPAM',
    [
      {
        t: 'Los teratomas sacrococcígeos de tipo IV de Altman, por ser totalmente presacros, no se consideran aptos para la resección fetal in utero.',
        d: true,
        n: 'Verdadero. Los tumores de tipo I son aptos para la intervención por su localización externa, mientras que el tipo IV, totalmente interno/presacro, no se considera apto para la resección fetal [[K8 C2 s. 495]].'
      },
      {
        t: 'En el síndrome del espejo materno, la hipertensión y el edema pulmonar de la madre remiten de inmediato en cuanto se corrige in utero la fisiopatología fetal.',
        d: false,
        n: 'Falso. El síndrome del espejo normalmente no se resuelve de inmediato con la corrección fetal, puede causar complicaciones maternas potencialmente mortales y en la mayoría de los casos requiere el parto [[K8 C2 s. 495]].'
      },
      {
        t: 'En la serie de 71 fetos con CPAM, una CVR inferior a 0,56 tuvo un valor predictivo negativo del 100% para un resultado posnatal desfavorable.',
        d: true,
        n: 'Verdadero. En la serie de 71 fetos, una CVR <0,56 predijo la ausencia de resultados posnatales desfavorables (VPN del 100%). Una CVR >1,6 se asocia con un riesgo alto de hidrops [[K8 C2 s. 496]].'
      },
      {
        t: 'La CPAM de tipo 1 de Stocker es el subtipo más frecuente y se asocia con el riesgo de desarrollar carcinoma bronquioloalveolar.',
        d: true,
        n: 'Verdadero. Según la Tabla 63.5, el tipo 1 (>65%) es el más frecuente (quiste máx. de 10 cm) y conlleva riesgo de carcinoma bronquioloalveolar; el tipo 4 se asocia con el blastoma pleuropulmonar [[K8 C2 s. 496]].'
      },
      {
        t: 'En los casos de CPAM con hidrops fetal, la supervivencia sin intervención intrauterina supera el 50%.',
        d: false,
        n: 'Falso. Cuando hay hidrops, la supervivencia sin intervención es <5%. Según la semana de gestación y la lesión, se valoran el parto anticipado o el tratamiento fetal [[K8 C2 s. 497]].'
      }
    ]
  );

  VERI.sorular['kl40b-2'] = soru(
    2,
    '¿Cuáles de las siguientes afirmaciones sobre la fisiología fetal, el desarrollo de la percepción del dolor y la anestesia fetal directa son verdaderas?',
    'K8 C2 B63 · Fisiología y anestesia fetal',
    [
      {
        t: 'El gasto cardiaco fetal depende sobre todo de los cambios de precarga y apenas se ve afectado por los cambios de frecuencia cardiaca.',
        d: false,
        n: 'Falso. El miocardio fetal es poco distensible y trabaja cerca del pico de Frank-Starling, por lo que el efecto de los cambios de precarga es mínimo; el gasto cardiaco fetal (425–550 mL/min/kg) depende sobre todo de la frecuencia cardiaca [[K8 C2 s. 499]].'
      },
      {
        t: 'Los factores de coagulación de la circulación materna atraviesan fácilmente la placenta y proporcionan al feto una coagulación de nivel adulto.',
        d: false,
        n: 'Falso. Los factores de coagulación fetales se sintetizan de forma independiente de la madre, no atraviesan la placenta y sus niveles aumentan con la semana de gestación [[K8 C2 s. 500]].'
      },
      {
        t: 'Dado que las fibras talamocorticales alcanzan la corteza somatosensorial en las semanas 24–30, es improbable la percepción consciente del dolor fetal antes de la semana 24 de gestación.',
        d: true,
        n: 'Verdadero. La respuesta de estrés de las semanas 16–18 está mediada por la médula espinal y el tronco encefálico; las conexiones talamocorticales se completan en las semanas 24–30, y en la semana 24 la actividad cortical se observa solo en el 2% del tiempo de registro del EEG [[K8 C2 s. 500–501]].'
      },
      {
        t: 'En las intervenciones fetales con estímulos dolorosos, pueden administrarse 20 µg/kg de atropina IM profiláctica junto con el fentanilo IM para reducir la bradicardia fetal que pueda causar el opioide.',
        d: true,
        n: 'Verdadero. Al fentanilo IM (10–20 µg/kg) y al relajante muscular (p. ej., rocuronio 2,5 mg/kg) se les puede añadir en la misma inyección atropina IM profiláctica 20 µg/kg [[K8 C2 s. 501]].'
      },
      {
        t: 'Como el feto puede producir calor por termogénesis, la hipotermia materna no afecta a la frecuencia cardiaca fetal en la cirugía abierta.',
        d: false,
        n: 'Falso. El feto no puede regular su temperatura ni generar calor por termogénesis; en humanos, la hipotermia materna/fetal se asocia con bradicardia fetal [[K8 C2 s. 500]].'
      }
    ]
  );

  VERI.sorular['kl40b-3'] = soru(
    3,
    '¿Cuáles de las siguientes afirmaciones sobre el manejo de la cirugía fetal abierta y del procedimiento EXIT son verdaderas?',
    'K8 C2 B63 · Cirugía abierta y EXIT',
    [
      {
        t: 'En la cirugía fetal abierta, la dosis de carga de sulfato de magnesio iniciada durante el cierre uterino puede potenciar y prolongar el bloqueo neuromuscular no despolarizante materno.',
        d: true,
        n: 'Verdadero. Como el MgSO₄ IV (carga de 4–6 g → 1–2 g/h) potencia el BNM, es necesaria la monitorización neuromuscular antes de la extubación [[K8 C2 s. 504]].'
      },
      {
        t: 'La indometacina usada como tocolítico en la cirugía fetal abierta puede provocar el cierre precoz del conducto arterioso, por lo que requiere controles ecocardiográficos fetales periódicos.',
        d: true,
        n: 'Verdadero. Como la indometacina puede cerrar precozmente el conducto arterioso, es imprescindible el seguimiento ecocardiográfico fetal periódico [[K8 C2 s. 505]].'
      },
      {
        t: 'En una gestante con susceptibilidad a la hipertermia maligna, para el procedimiento EXIT puede usarse nitroglicerina IV junto con anestesia neuroaxial en lugar de dosis altas de anestésico volátil.',
        d: true,
        n: 'Verdadero. Cuando los volátiles están contraindicados, se ha usado con éxito nitroglicerina IV con técnica neuroaxial (por lo general 1–10 µg/kg/min; hasta 20 µg/kg/min en el uso descrito en HM), aunque debe vigilarse el edema pulmonar [[K8 C2 s. 504, 506]].'
      },
      {
        t: 'En el procedimiento EXIT, una vez iniciada la ventilación pulmonar fetal, el objetivo de la pulsioximetría fetal se mantiene en el rango del 40–70%.',
        d: false,
        n: 'Falso. El 40–70% es el valor normal de SpO₂ fetal antes de la ventilación; el objetivo tras la ventilación es >90% y, si no se alcanza, se inicia la ECMO sin pinzar el cordón [[K8 C2 s. 507]].'
      },
      {
        t: 'En el procedimiento EXIT, tras el nacimiento y el pinzamiento del cordón umbilical, se mantiene la concentración del anestésico volátil en 2,5 CAM para prolongar la atonía uterina.',
        d: false,
        n: 'Falso. Tras el pinzamiento del cordón, para que el útero se contraiga y evitar la hemorragia materna se reduce el volátil a ~0,5 CAM, se suspende la NTG y se administra oxitocina [[K8 C2 s. 507]].'
      }
    ]
  );
})();
