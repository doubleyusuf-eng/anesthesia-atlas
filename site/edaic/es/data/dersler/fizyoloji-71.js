/* Fizyoloji Bölüm 71 · Miksiyon (K1 İngilizce baskı s. 338–340).
   Ders metni, sorular ve bileşen açıklamaları bu atlas için yazılmıştır; kitaptan metin, tablo ya da şekil kopyalanmaz.
   Her olgusal bilgi K1 sayfa işaretiyle İngilizce özgün sayfaya bağlıdır. */
VERI.sorular = VERI.sorular || {};
VERI.sorular['fiz71-1'] = {
  no: 1, kok: 'Sobre la estructura de las vías urinarias inferiores y la fase de almacenamiento:', kagit: 'Paper A · fisiología, Capítulo 71', kaynak: '[[K1 s. 338]]',
  onermeler: [
    { t: 'El detrusor recibe su inervación simpática a través de los nervios esplácnicos pélvicos.', d: false, n: 'Falso. Las fibras simpáticas llegan por el nervio hipogástrico y las parasimpáticas por los nervios esplácnicos pélvicos; por eso el detrusor está bajo control involuntario. [[K1 s. 338]]' },
    { t: 'El esfínter uretral interno es una prolongación del músculo liso del detrusor y está bajo control simpático.', d: true, n: 'Verdadero. El EUI rodea la uretra en su unión con la vejiga. [[K1 s. 338]]' },
    { t: 'El esfínter uretral externo está formado por músculo estriado y se controla voluntariamente a través del nervio pudendo.', d: true, n: 'Verdadero. Rodea la uretra distalmente al EUI en la mujer y distalmente a la próstata en el varón. [[K1 s. 338]]' },
    { t: 'En la fase de almacenamiento, la estimulación de los adrenorreceptores β3 del fondo y del cuerpo vesical relaja el detrusor.', d: true, n: 'Verdadero. El centro pontino de almacenamiento aumenta la salida simpática; el detrusor se relaja mientras el EUI se contrae y la vejiga se llena sin pérdidas. [[K1 s. 338]]' },
    { t: 'La estimulación de los receptores adrenérgicos α1 del cuello vesical relaja el EUI.', d: false, n: 'Falso. La estimulación α1 produce la contracción tónica del EUI; lo que se relaja es el detrusor (β3). [[K1 s. 338]]' },
  ],
};
VERI.sorular['fiz71-2'] = {
  no: 2, kok: 'Sobre el llenado de la vejiga y el reflejo miccional:', kagit: 'Paper A · fisiología, Capítulo 71', kaynak: '[[K1 s. 338–339]]',
  onermeler: [
    { t: 'Cuando el volumen vesical supera los 400 mL, la distensibilidad de la pared aumenta de forma marcada.', d: false, n: 'Falso. La distensibilidad es alta con volúmenes bajos; por encima de 400 mL disminuye de forma marcada y la presión sube con rapidez. [[K1 s. 338]]' },
    { t: 'Los receptores de estiramiento se activan cuando la presión intravesical supera unos 10 cmH₂O y el volumen unos 200 mL.', d: true, n: 'Verdadero. El primer deseo de orinar también se percibe hacia los 200 mL. [[K1 s. 338–339]]' },
    { t: 'El reflejo de guarda (guarding) es la relajación refleja del EUE durante las contracciones transitorias del detrusor.', d: false, n: 'Falso. El reflejo de guarda es la contracción refleja del EUE y evita la pérdida de orina durante esas contracciones. [[K1 s. 339]]' },
    { t: 'La vejiga se vuelve dolorosa hacia los 350–400 mL.', d: false, n: 'Falso. A los 350–400 mL se siente «incómodamente llena»; el dolor comienza hacia los 700 mL. [[K1 s. 339]]' },
    { t: 'El reflejo miccional está mediado por neuronas parasimpáticas colinérgicas que se originan en S2–S4 y se autorrefuerza.', d: true, n: 'Verdadero. La contracción del detrusor estimula aún más los receptores de estiramiento, lo que intensifica la contracción. [[K1 s. 338]]' },
  ],
};
VERI.sorular['fiz71-3'] = {
  no: 3, kok: 'Sobre la lesión medular y la retención urinaria posoperatoria (RUPO):', kagit: 'Paper A · fisiología, Capítulo 71', kaynak: '[[K1 s. 339–340]]',
  onermeler: [
    { t: 'La disinergia detrusor-esfínter impide el vaciado completo de la vejiga y aumenta el riesgo de infección urinaria.', d: true, n: 'Verdadero. En la fase de hiperreflexia las contracciones del detrusor no se sostienen y el EUE se contrae de forma refleja. [[K1 s. 339]]' },
    { t: 'En la fase aguda del shock medular se sigue percibiendo de forma consciente que la vejiga está llena.', d: false, n: 'Falso. La vejiga se vuelve atónica y se pierde la percepción consciente de la vejiga llena; el resultado es retención aguda e incontinencia por rebosamiento. [[K1 s. 339]]' },
    { t: 'La RUPO complica aproximadamente el 15% de las intervenciones quirúrgicas.', d: true, n: 'Verdadero. No existe una definición estándar; se usan criterios clínicos y la evidencia de una vejiga llena con >500 mL. [[K1 s. 339]]' },
    { t: 'En la RUPO, el sondaje suele realizarse cuando el volumen vesical supera los 400 mL.', d: false, n: 'Falso. El tratamiento estándar, el sondaje, suele realizarse cuando el volumen supera los 600 mL. [[K1 s. 340]]' },
    { t: 'El uso de opioides multiplica por aproximadamente 1,5 el riesgo de RUPO.', d: true, n: 'Verdadero. Otros factores de riesgo: antecedentes de síntomas de las vías urinarias inferiores, cirugía anorrectal y de hernia inguinal, más de 750 mL de líquidos y bloqueo neuroaxial. [[K1 s. 339–340]]' },
  ],
};

const D71_NAV = [
  ['d71-yapi', 'Vejiga y esfínteres'], ['d71-depo', 'Continencia y almacenamiento'], ['d71-dolum', 'Llenado y presión'],
  ['d71-refleks', 'Reflejos y micción voluntaria'], ['d71-spinal', 'Lesión medular'], ['d71-pour', 'RUPO'],
  ['d71-p1', 'Part I'], ['d71-p2', 'Part II'], ['d71-ozet', 'Resumen'],
];

SAYFALAR['dersler/fizyoloji/71'] = {
  grup: 'dersler', eyebrow: 'Fisiología · Parte 6 · Capítulo 71', baslik: 'Micción',
  lede: 'La vejiga retiene la orina mientras la resistencia de salida supera la presión interior. Dos centros pontinos, los sistemas simpático y parasimpático y un esfínter voluntario regulan este equilibrio; la anestesia lo altera con facilidad. [[K1 s. 338–340]]',
  html: `
<nav class="wrap ders-nav" aria-label="En este capítulo">${D71_NAV.map(([id, ad], i) => `<button type="button" data-scroll="${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="d71-yapi">
  <h2>Vejiga, detrusor y dos esfínteres</h2>
  <p class="intro">La vejiga es un saco muscular situado en la pelvis que almacena y vacía la orina: esta llega del riñón por los uréteres y sale por la uretra; dos esfínteres controlan la salida. [[K1 s. 338]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>¿Qué nervio inerva cada estructura? ¿Es voluntario su control?</h3></div>
    <div data-viz="f71_yapi"></div>
    <p class="viz-cap" aria-live="polite"><b>Detrusor.</b> Músculo liso formado por haces espirales, longitudinales y circulares. Las fibras simpáticas llegan por el nervio hipogástrico y las parasimpáticas por los nervios esplácnicos pélvicos: control involuntario. Toque otra estructura. [[K1 s. 338]]</p>
    <p class="viz-foot">Corte esquemático; la diferencia entre la uretra femenina y la masculina se muestra solo en la posición del EUE.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>El <b>urotelio</b> reviste los uréteres, la vejiga y la uretra; es una barrera muy impermeable al paso de iones, solutos y agua. El <b>esfínter uretral interno (EUI)</b> es la prolongación del detrusor en el cuello vesical y está bajo control simpático. El <b>esfínter uretral externo (EUE)</b> es de músculo estriado: se controla voluntariamente a través del nervio pudendo. [[K1 s. 338]]</p>
    <p>La distensibilidad (compliancia) del detrusor es inusualmente alta: a medida que la vejiga se llena, el músculo se relaja y se estira, y la presión apenas sube. Esta propiedad se llama <b>viscoelasticidad</b>. [[K1 s. 338]]</p>
  </div>
  <div class="note plain" style="margin-top:14px"><b>Nota del Atlas.</b> El libro afirma que el urotelio es el mismo epitelio que reviste los conductos colectores renales y la pelvis renal. La pelvis renal está revestida de urotelio, mientras que el conducto colector lo está de epitelio cúbico–prismático simple. [[K1 s. 338]]</div>
</section>

<section class="wrap blk ders-sec" id="d71-depo">
  <h2>Continencia y fase de almacenamiento</h2>
  <p class="intro">La continencia es la capacidad de retener la orina sin pérdidas hasta el momento adecuado: mientras la resistencia de salida supere la presión intravesical, no hay escape de orina. [[K1 s. 338]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Almacenamiento: saco que se relaja, cuello que se cierra</h3></div>
    <div data-viz="f71_depo"></div>
    <p class="viz-cap" aria-live="polite"><b>Salida simpática activa.</b> La estimulación β3 relaja el detrusor en el fondo y el cuerpo, y la estimulación α1 contrae de forma tónica el EUI en el cuello vesical: la resistencia de salida supera la presión y no hay pérdidas. Desactive la salida simpática y observe la diferencia. [[K1 s. 338]]</p>
    <p class="viz-foot">El modelo es esquemático: las barras de presión y resistencia son cualitativas; el libro no da cifras para este equilibrio.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>Dos centros pontinos controlan la continencia: el <b>centro de almacenamiento</b> y el <b>centro miccional</b>. En la fase de almacenamiento, el centro de almacenamiento aumenta la salida simpática; la relajación del detrusor y la contracción del EUI están coordinadas y la vejiga se llena sin pérdidas. [[K1 s. 338]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d71-dolum">
  <h2>Presión y sensación durante el llenado vesical</h2>
  <p class="intro">La vejiga se llena durante mucho tiempo a baja presión; por encima de 400 mL la pared se vuelve rígida y la presión sube con rapidez. [[K1 s. 338]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Curva volumen–presión y sensación de plenitud</h3></div>
    <div data-viz="f71_dolum"></div>
    <p class="viz-cap" aria-live="polite"><b>100 mL.</b> Distensibilidad alta, presión por debajo de 10 cmH₂O; los receptores de estiramiento permanecen inactivos. Aumente el volumen. [[K1 s. 338]]</p>
    <p class="viz-foot">La forma de la curva es esquemática. Del libro: umbral de 10 cmH₂O ≈ 200 mL, caída de la distensibilidad a los 400 mL y umbrales de sensación (200, 350–400, 700 mL).</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>Al aumentar el radio, la tensión de la pared sube según la <b>ley de Laplace</b> (Capítulo 20). Cuando la presión supera los 10 cmH₂O (unos 200 mL), se activan los receptores de estiramiento de la pared; los centros cerebrales superiores interpretan esta señal como sensación de plenitud. A medida que la vejiga se llena, el reflejo miccional aparece con más frecuencia y el detrusor se contrae con más fuerza. [[K1 s. 338–339]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d71-refleks">
  <h2>Reflejo miccional, reflejo de guarda y control voluntario</h2>
  <p class="intro">Cuando la vejiga se distiende, la médula espinal pone en marcha dos reflejos: uno intenta vaciar y el otro retener; el cerebro decide cuál gana. [[K1 s. 338–339]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Del estiramiento a la micción: el circuito paso a paso</h3></div>
    <div data-viz="f71_devre"></div>
    <p class="viz-cap" aria-live="polite"><b>1 · Estiramiento.</b> Cuando la presión supera los 10 cmH₂O, se activan los receptores de estiramiento de la pared; la señal aferente viaja por el nervio hipogástrico hasta la médula lumbar. Pulse el botón Siguiente. [[K1 s. 338]]</p>
    <p class="viz-foot">Circuito esquemático; se muestran las vías descritas en el libro, y el número de neuronas y las distancias son representativos.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>El <b>reflejo miccional</b> activa neuronas parasimpáticas colinérgicas de origen S2–S4; el detrusor se contrae de forma transitoria. El reflejo se autorrefuerza: la contracción estimula más los receptores de estiramiento, y estos intensifican la contracción. El <b>reflejo de guarda (guarding)</b> contrae de forma refleja el EUE durante estas contracciones transitorias y evita las pérdidas. [[K1 s. 338–339]]</p>
    <p>Cuando el reflejo se hace lo bastante intenso, si los centros superiores no lo impiden, abre el EUE de forma refleja: <b>micción involuntaria</b>. Es lo que ocurre en el lactante y el niño pequeño, cuyo centro miccional pontino aún no ha madurado. [[K1 s. 339]]</p>
    <p><b>Aplazamiento voluntario:</b> si no es el momento de orinar, la corteza frontal ordena a los centros pontinos aumentar la salida simpática y reducir la parasimpática; el detrusor se relaja y el EUI se contrae. A medida que el reflejo se intensifica, la protuberancia también contrae el EUE de forma tónica; la persona puede además apretar el EUE de forma voluntaria. <b>Micción voluntaria:</b> los músculos abdominales se contraen, elevan la presión intravesical y distienden la pared; al mismo tiempo, el centro miccional pontino desencadena el reflejo e inhibe el EUE. [[K1 s. 339]]</p>
  </div>
  <div class="note plain" style="margin-top:14px"><b>Nota del Atlas.</b> La vía aferente principal del reflejo miccional llega a la médula sacra por los nervios pélvicos; la vía hipogástrica–lumbar es accesoria. La vía eferente del reflejo de guarda es también el nervio pudendo, de origen sacro.</div>
</section>

<section class="wrap blk ders-sec" id="d71-spinal">
  <h2>Importancia clínica: lesión medular y vejiga neurógena</h2>
  <p class="intro">La continencia total y el vaciado completo dependen de una inervación autónoma intacta; una lesión medular completa por encima del nivel sacro interrumpe estas vías. [[K1 s. 339]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>La vejiga tras la lesión: dos fases</h3></div>
    <div data-viz="f71_spinal"></div>
    <p class="viz-cap" aria-live="polite"><b>Médula intacta.</b> Las vías simpática y parasimpática están activas y la conexión cerebro–protuberancia está íntegra: la vejiga se llena sin pérdidas y se vacía por completo. Seleccione las fases en orden. [[K1 s. 339]]</p>
    <p class="viz-foot">El eje temporal es cualitativo; el libro define el shock medular solo como «las semanas posteriores a la lesión».</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p><b>Shock medular</b> (primeras semanas): parálisis flácida y pérdida de reflejos por debajo del nivel de la lesión. La vejiga pierde la inervación de ambas ramas del sistema nervioso autónomo y se vuelve atónica. Desaparece la sensación de plenitud; en cambio, la actividad del EUE aumenta de forma marcada. El resultado es una retención aguda; en la vejiga que se llena en exceso, la presión alta supera la resistencia de salida y aparece <b>incontinencia por rebosamiento</b>. Se coloca una sonda para evitar la lesión renal aguda, que antes era la principal causa de muerte en la lesión medular aguda. [[K1 s. 339]]</p>
    <p><b>Hiperreflexia y espasticidad</b>: el detrusor responde al estiramiento con una contracción refleja intensa; la vejiga se llena y se vacía por sí sola (<b>vejiga automática</b>). Como las contracciones no se sostienen y el EUE se contrae de forma refleja (<b>disinergia detrusor-esfínter</b>), el vaciado queda incompleto y aumenta el riesgo de infección. [[K1 s. 339]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d71-pour">
  <h2>Importancia clínica: retención urinaria posoperatoria</h2>
  <p class="intro">La retención urinaria posoperatoria (RUPO) es la incapacidad de orinar tras la cirugía con la vejiga llena y complica aproximadamente el 15% de las intervenciones quirúrgicas. [[K1 s. 339]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Umbral diagnóstico, factores de riesgo, sonda</h3></div>
    <div data-viz="f71_pour"></div>
    <p class="viz-cap" aria-live="polite"><b>350 mL por ecografía.</b> Un volumen >500 mL indica que la vejiga está llena. Aumente el volumen y active los factores de riesgo. [[K1 s. 339]]</p>
    <p class="viz-foot">El indicador de riesgo es cualitativo; el único riesgo relativo que indica el libro es el asociado a los opioides (×1,5).</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>No existe una definición estándar; suelen usarse dos criterios combinados: <b>clínico</b> (sensación de plenitud, dolor suprapúbico, vejiga palpable) y <b>evidencia de vejiga llena</b> (volumen >500 mL estimado por ecografía o medido como residuo tras el sondaje). [[K1 s. 339]]</p>
    <p><b>Factores de riesgo:</b> síntomas previos de las vías urinarias inferiores; cirugía anorrectal y de hernia inguinal; más de 750 mL de líquidos intravenosos intraoperatorios; bloqueo neuroaxial; analgesia con opioides (riesgo 1,5 veces). [[K1 s. 339–340]]</p>
    <p>La anestesia espinal, sobre todo con opioide intratecal, aumenta el riesgo de forma marcada respecto a la anestesia general: se interrumpe la señal autónoma al detrusor y se crea una situación parecida a la lesión medular. Un anestésico local intratecal a dosis bajas o de acción corta (p. ej., prilocaína) reduce el riesgo. El tratamiento estándar es el sondaje, que suele realizarse cuando el volumen supera los 600 mL; alivia el malestar y evita la lesión renal y la infección. [[K1 s. 340]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d71-p1">
  <h2>En Part I</h2>
  <p class="intro">Lo que se pregunta en MTF: la inervación del detrusor y de los esfínteres, los efectos β3 y α1, el umbral de 10 cmH₂O / 200 mL, la caída de la distensibilidad a los 400 mL, los umbrales de sensación, el reflejo miccional y el de guarda, el shock medular y la hiperreflexia, la frecuencia de la RUPO, sus umbrales diagnóstico y de sondaje y sus factores de riesgo. Las preguntas siguientes se han escrito para este atlas.</p>
  <div class="viz"><div data-viz="mtf" data-q="fiz71-1"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="fiz71-2"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="fiz71-3"></div></div>
</section>

<section class="wrap blk ders-sec" id="d71-p2">
  <h2>En Part II (SOE 1)</h2>
  <div class="card soe-soru"><span class="tag basic">Pregunta de apertura · ejemplo</span><p style="margin-top:10px;font-size:18px"><b>«Explique el control del almacenamiento y del vaciado de la vejiga. Un paciente operado de una hernia inguinal con anestesia espinal lleva seis horas sin poder orinar. ¿A qué se debe y cómo actuaría?»</b></p><p class="small muted" style="margin-top:6px">Pregunta escrita para este atlas, similar a una apertura del SOE 1. Tiempo de preparación: 10 min.</p></div>
  <h3 style="margin:18px 0 10px">Esquema de respuesta</h3>
  <ol class="iskelet">
    <li><b>Estructura.</b> Detrusor (músculo liso; simpático hipogástrico, parasimpático esplácnico pélvico), EUI (prolongación del detrusor, simpático), EUE (estriado, pudendo, voluntario). [[K1 s. 338]]</li>
    <li><b>Continencia.</b> Resistencia de salida > presión intravesical; centros pontinos de almacenamiento y de micción. [[K1 s. 338]]</li>
    <li><b>Almacenamiento.</b> Salida simpática: β3 relaja el detrusor, α1 contrae el EUI; gracias a la viscoelasticidad la presión se mantiene baja, y por encima de 400 mL la distensibilidad cae. [[K1 s. 338]]</li>
    <li><b>Reflejos.</b> Receptores de estiramiento a 10 cmH₂O / 200 mL; reflejo miccional parasimpático S2–S4 (se autorrefuerza) y reflejo de guarda que contrae el EUE; umbrales de sensación 200, 350–400, 700 mL. [[K1 s. 338–339]]</li>
    <li><b>Control voluntario.</b> Al aplazar, corteza frontal → protuberancia: aumenta el simpático, disminuye el parasimpático y el EUE se contrae de forma tónica. Al orinar, los músculos abdominales elevan la presión y el centro pontino desencadena el reflejo e inhibe el EUE. [[K1 s. 339]]</li>
    <li><b>Caso.</b> RUPO: criterio clínico + >500 mL por ecografía. Riesgo: cirugía de hernia inguinal, anestesia espinal (más con opioide intratecal), más de 750 mL de líquidos, opioides (×1,5), antecedentes de síntomas de las vías urinarias inferiores. [[K1 s. 339–340]]</li>
    <li><b>Tratamiento.</b> Sondaje, por lo general con >600 mL; para prevenir, anestésico local intratecal a dosis bajas o de acción corta (prilocaína). [[K1 s. 340]]</li>
  </ol>
  <div class="cols" style="margin-top:16px">
    <div class="note"><b>Dibuje.</b> La guía recomienda empezar la respuesta con un diagrama [[S6 s. 11]]. Dibuje la vejiga como un círculo y, debajo, el EUI y el EUE como dos anillos. A la izquierda, dibuje la médula espinal como una columna: desde la región lumbar, el nervio hipogástrico (simpático: β3 relaja el detrusor, α1 contrae el EUI); desde S2–S4, el nervio pélvico (parasimpático: el detrusor se contrae); desde la región sacra, el nervio pudendo (EUE). Arriba, un recuadro con la protuberancia y la corteza. Al lado, añada la curva volumen–presión con las marcas de 200 / 400 / 700 mL. [[K1 s. 338–339]]</div>
    <div class="note plain"><b>Posibles preguntas adicionales.</b> ¿Por qué es tan alta la distensibilidad del detrusor? ¿Para qué sirve el reflejo de guarda? ¿Por qué orina el lactante de forma involuntaria? ¿Por qué en el shock medular hay a la vez retención e incontinencia? ¿Qué es la disinergia detrusor-esfínter? ¿Por qué la anestesia espinal causa RUPO? Todas las respuestas están en los apartados anteriores. [[K1 s. 338–340]]</div>
  </div>
</section>

<section class="wrap blk ders-sec" id="d71-ozet">
  <h2>Resumen</h2>
  <ul class="ozet">
    <li>El detrusor y el EUI son de músculo liso y están bajo control autónomo (involuntario); el EUE es estriado y se controla voluntariamente a través del nervio pudendo. [[K1 s. 338]]</li>
    <li>La orina no se pierde mientras la resistencia de salida supere la presión intravesical; en el almacenamiento, la salida simpática relaja el detrusor con β3 y contrae el EUI con α1. [[K1 s. 338]]</li>
    <li>La vejiga viscoelástica se llena a baja presión hasta los 400 mL; 10 cmH₂O (≈200 mL) es el umbral de los receptores de estiramiento y del primer deseo de orinar, con 350–400 mL aparece malestar y con 700 mL, dolor. [[K1 s. 338–339]]</li>
    <li>El reflejo miccional (S2–S4, parasimpático colinérgico) se autorrefuerza; el reflejo de guarda contrae el EUE y evita las pérdidas durante las contracciones transitorias. [[K1 s. 338–339]]</li>
    <li>El eje corteza–protuberancia y la contracción voluntaria del EUE permiten aplazar la micción; al orinar actúan juntos los músculos abdominales y el centro miccional pontino. En el lactante la micción es involuntaria porque la protuberancia no ha madurado. [[K1 s. 339]]</li>
    <li>Lesión medular completa por encima del nivel sacro: primero vejiga atónica, retención e incontinencia por rebosamiento (la sonda evita la lesión renal); después vejiga automática y disinergia detrusor-esfínter. [[K1 s. 339]]</li>
    <li>La RUPO aparece en ≈15% de las cirugías; >500 mL para el diagnóstico y, por lo general, >600 mL para el sondaje; la anestesia espinal, los opioides (×1,5), más de 750 mL de líquidos y la cirugía anorrectal y de hernia inguinal aumentan el riesgo. [[K1 s. 339–340]]</li>
  </ul>
  <div data-viz="tamam" data-bolum="71"></div>
  <nav class="ders-gec" aria-label="Entre capítulos">
    <a href="#/dersler/fizyoloji/ek70">← Lección complementaria · Compensación acidobásica: tampones intracelulares, rectas de tampón in vitro e in vivo</a>
    <a href="#/dersler/fizyoloji/72">Siguiente: Capítulo 72 · Hemostasia →</a>
  </nav>
</section>
`,
};
