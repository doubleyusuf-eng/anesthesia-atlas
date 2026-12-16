VERI.sorular = VERI.sorular || {};
(function () {
  'use strict';

  const K8 = (s) => `[[K8 C2 s. ${s}]]`;
  const sekil = (id, baslik, alt = '') =>
    `<div class="viz"><div class="viz-head"><h3>${baslik}</h3></div><div data-viz="yb08_${id}"></div><p class="viz-cap" aria-live="polite"></p>${alt ? `<p class="viz-foot">${alt}</p>` : ''}</div>`;

  const NAV = [
    ['havuz', 'Reserva de donantes y riesgo'],
    ['faz', 'Circulación bifásica'],
    ['organ', 'Pulmón, hipófisis, temperatura'],
    ['yonetim', 'Tratamiento del donante'],
    ['dyh', 'Objetivos de manejo'],
    ['dcd', 'Tras la muerte circulatoria'],
    ['alim', 'Cirugía de extracción'],
    ['bobrek', 'Donante renal vivo'],
    ['karaciger', 'Donante hepático vivo'],
    ['akciger', 'Donante pulmonar vivo'],
    ['koruma', 'Isquemia y preservación'],
    ['p1', 'Part I'],
    ['p2', 'Part II'],
    ['ozet', 'Resumen']
  ];

  SAYFALAR['dersler/yogun/08'] = {
    grup: 'dersler',
    eyebrow: 'Cuidados intensivos · Capítulo 8 · Lección 08 · suplemento de Miller',
    baslik: 'Fisiopatología del donante en muerte encefálica, objetivos de manejo del donante (OMD), DMC (Wisconsin), cirugía de extracción y donante vivo',
    lede: `En la muerte encefálica, la circulación puede entrar primero en una tormenta de catecolaminas y después en una vasoplejía profunda y prolongada. ${K8(435)} La atención al donante dirigida a objetivos puede aumentar el número de órganos trasplantables de un mismo donante. ${K8('433, 438–439')}`,
    html: `
<nav class="wrap ders-nav" aria-label="En esta lección">${NAV.map(([id, ad], i) => `<button type="button" data-scroll="yb08-${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="yb08-havuz">
  <h2>Reserva de donantes: tres fuentes y una escala de riesgo</h2>
  <p class="intro">La escasez de órganos es el mayor obstáculo del trasplante; por eso la reserva se amplía con la donación tras la muerte circulatoria y con criterios expandidos. ${K8('433, 435, 437')}</p>
  ${sekil('havuz', 'Pacientes en espera, trasplantes y donantes en EE. UU.', `Los valores extremos rotulados proceden del libro; los puntos intermedios se leyeron de forma aproximada en los gráficos del libro. ${K8('434, 436')}`)}
  <p>En 2015, en EE. UU. había más de 119.000 candidatos en lista y se trasplantaron 33.000; la mayoría esperaba un riñón. ${K8(433)} En la Figura 61.1 la brecha se estrecha de 2013 a 2015. ${K8('433–434')} En 2016, la tasa de donación por cada 100 muertes elegibles fue de 72,3 (52,9–93,3 según la región). ${K8(433)}</p>
  <div class="tbl-wrap"><table class="tbl">
    <thead><tr><th>Fuente</th><th>Proporción</th><th>Problema al que se enfrenta el injerto</th></tr></thead>
    <tbody>
      <tr><td><b>Donante en muerte encefálica (DME)</b></td><td>Mayoría en EE. UU. ${K8('433–434')}</td><td>Alteraciones fisiológicas de la muerte neurológica e inestabilidad hemodinámica ${K8(433)}</td></tr>
      <tr><td><b>Donante tras muerte circulatoria (DMC)</b></td><td>&gt;17% de los donantes fallecidos en 2016 ${K8(435)}</td><td>Hipotensión obligada antes de la parada, isquemia caliente; riesgo de disfunción biliar tras el trasplante hepático ${K8('433, 436')}</td></tr>
      <tr><td><b>Donante vivo</b></td><td>En el periodo estudiado la cifra bajó de unos 7000 a 6600; &gt;95% de los injertos son renales ${K8(435)}</td><td>El injerto no se expone a la fisiología de la muerte del donante; el riesgo lo asume el donante sano ${K8(440)}</td></tr>
    </tbody>
  </table></div>
  <p>En los países con objeciones morales o legales a la muerte encefálica, los donantes vivos son frecuentes; ${K8(434)} en Japón y Corea el trasplante de donante vivo es el estándar. ${K8(440)} Los donantes no derivados y los órganos extraídos pero no utilizados son también ámbitos en los que la reserva puede crecer. ${K8(434)}</p>
  <p>La extracción de órganos de un donante en muerte encefálica solo comienza tras la declaración de la muerte. ${K8(434)} El concepto nació en la década de 1950 y los criterios los fijó en 1968 el comité ad hoc de Harvard. ${K8(434)} Para la Ley Uniforme de Determinación de la Muerte, el libro indica la aprobación en EE. UU. en 1981. ${K8(434)} En la época en que se escribió el libro, la muerte encefálica no tenía estatus legal en China. ${K8(434)} Para determinar la muerte se siguen las directrices nacionales y los protocolos de cada centro. ${K8(433)} Diagnóstico y prueba de apnea: <a href="#/dersler/yogun/07b">cuidados intensivos 07b</a>. Ética del donante: <a href="#/dersler/klinik/41b">anestesia clínica 41b</a>.</p>

  <h3>Donante con criterios expandidos (DCE) e índices de riesgo</h3>
  <p>El límite del DCE sigue evolucionando: por lo general, edad avanzada, isquemia fría prolongada, función orgánica baja y comorbilidad. ${K8(437)} Como el riesgo es un continuo y no dos casillas, se desarrolló el <b>índice de riesgo del donante (DRI)</b>. ${K8(437)}</p>
  <div class="cols">
    <div class="card">
      <h3>Riñón: las 10 características del modelo histórico del K8</h3>
      <p>Edad, talla, peso, origen étnico, hipertensión, diabetes, causa de muerte, creatinina sérica, estado respecto a la hepatitis C, donación tras muerte circulatoria. ${K8(437)}</p>
      <p>El resultado se convierte en el <b>índice de perfil del donante renal</b> (1–100%); un valor alto indica un mayor riesgo de fracaso del injerto. ${K8(437)}</p>
    </div>
    <div class="card">
      <h3>Hígado: 8 características</h3>
      <p>Edad (&gt;40, &gt;50, &gt;60, &gt;70), causa de muerte (accidente cerebrovascular u otra), raza (afroamericana u otra), donación tras muerte circulatoria, injerto parcial o dividido, talla (por debajo de 170 cm, cuanto menor es la talla, mayor es el riesgo), reparto regional/nacional, tiempo de isquemia fría. ${K8(437)}</p>
    </div>
  </div>
  <p>El candidato con urgencia media–alta que recibe un injerto hepático con DRI alto obtiene aun así una ventaja de supervivencia frente al que sigue esperando en lista. ${K8(437)} El índice hepático ayuda a decidir la aceptación, pero exige prever el tiempo de isquemia fría. ${K8(437)} En el DMC y en el DCE, el número de órganos trasplantados por donante es similar. ${K8('433–434')} Esta similitud puede explicarse por la capacidad del riñón de tolerar la isquemia. ${K8('433–434')}</p>
  <div class="note"><b>Para el anestesiólogo del receptor.</b> En el trasplante hepático del adulto, el injerto de DMC, la isquemia prolongada y una hospitalización larga del donante antes de la extracción se asocian a hiperpotasemia intraoperatoria. ${K8(437)} El injerto de DCE se asocia además a síndrome posreperfusión, hemorragia y reintervención. ${K8(437)} Manejo del receptor: <a href="#/dersler/klinik/39b">anestesia clínica 39b</a>.</div>
</section>

<section class="wrap blk ders-sec" id="yb08-faz">
  <h2>La circulación en la muerte encefálica: primero la tormenta, después el colapso</h2>
  <p class="intro">La primera fase comienza con la isquemia de regiones cerebrales y el aumento de la presión intracraneal, y es breve. ${K8(435)} La segunda fase nace de la herniación y de la isquemia medular, y es profunda y sostenida. ${K8(435)}</p>
  ${sekil('faz', 'De la tormenta de catecolaminas a la vasoplejía', `Las curvas son cualitativas; los ejes no llevan números. ${K8('434–435')}`)}
  <div class="cols">
    <div class="card">
      <h3>Fase 1 · hipertensiva</h3>
      <ul>
        <li>Descarga simpática: vasoconstricción intensa, taquicardia, isquemia visceral, redistribución de la sangre. ${K8('434–435')}</li>
        <li>Lesión miocárdica aguda incluso en un donante sin enfermedad coronaria. ${K8(435)}</li>
        <li>A veces bradicardia por activación parasimpática. ${K8(435)}</li>
      </ul>
    </div>
    <div class="card">
      <h3>Fase 2 · hipotensiva</h3>
      <ul>
        <li>Pérdida del tono simpático, descenso del GC, vasodilatación periférica intensa (<b>vasoplejía</b>), respuesta hemostática alterada. ${K8(435)}</li>
        <li>Déficit de volumen: pérdida de sangre, fuga capilar, tratamiento osmótico para la presión intracraneal, diabetes insípida. ${K8(435)}</li>
      </ul>
    </div>
  </div>
  <p>En el 40% de los donantes considerados para donación cardiaca se observa disfunción miocárdica en la ecocardiografía. ${K8(435)} Controlar la respuesta circulatoria durante la tormenta puede prevenir o atenuar este daño y aumentar el número de trasplantes cardiacos. ${K8('437–438')} La alteración no corregida amenaza la perfusión de los órganos y la viabilidad del injerto. ${K8(435)}</p>
</section>

<section class="wrap blk ders-sec" id="yb08-organ">
  <h2>Pulmón, hipófisis, coagulación y temperatura</h2>
  <p class="intro">Puede desarrollarse edema en el pulmón, y pueden alterarse la función hipofisaria y el control hipotalámico de la temperatura. ${K8(435)}</p>
  ${sekil('harita', 'Huellas de la muerte encefálica en los órganos del donante')}
  <div class="tbl-wrap"><table class="tbl">
    <thead><tr><th>Hallazgo</th><th>Mecanismo</th><th>Frecuencia (%)</th></tr></thead>
    <tbody>
      <tr><td>Hipertensión</td><td>Tormenta de catecolaminas</td><td>80–90</td></tr>
      <tr><td>Hipotensión</td><td>Vasoplejía, hipovolemia, flujo coronario reducido, disfunción miocárdica</td><td>80–90</td></tr>
      <tr><td>Bradicardia y otras arritmias</td><td>Tormenta de catecolaminas, lesión miocárdica, flujo coronario reducido</td><td>25–30</td></tr>
      <tr><td>Edema pulmonar</td><td>Cambio agudo del volumen sanguíneo, daño capilar</td><td>10–20</td></tr>
      <tr><td>Diabetes insípida (DI)</td><td>Lesión de la neurohipófisis</td><td>45–80</td></tr>
      <tr><td>Coagulación intravascular diseminada (CID)</td><td>Liberación de factor tisular, coagulopatía</td><td>30–55</td></tr>
      <tr><td>Hipotermia</td><td>Lesión hipotalámica, tasa metabólica reducida, vasodilatación, pérdida de calor</td><td>Variable</td></tr>
      <tr><td>Hiperglucemia</td><td>Disminuye la insulina, aumenta la resistencia a la insulina</td><td>Frecuente</td></tr>
    </tbody>
  </table></div>
  <p class="viz-foot">Tabla: ${K8(434)}</p>
  <ul>
    <li><b>Pulmón.</b> Al aumentar la resistencia sistémica, la sangre se desplaza a la circulación pulmonar; sube la presión hidrostática y aparecen fuga capilar y edema. ${K8(435)} La inflamación sistémica estéril aumenta la infiltración de neutrófilos y la permeabilidad. ${K8(435)} Las citocinas alveolares se asocian a fallo temprano del injerto y a mortalidad tras el trasplante. ${K8(435)}</li>
    <li><b>La inflamación</b> se asocia además al deterioro de la función cardiaca y al paso al metabolismo anaerobio; el desequilibrio hormonal puede reducir el aclaramiento de líquido alveolar. ${K8(435)} Si no se apoya la ventilación, la arritmia respiratoria progresa a apnea y parada. ${K8(435)}</li>
    <li><b>Neurohipófisis.</b> La deficiencia de hormona antidiurética (ADH) puede causar graves alteraciones de líquidos y electrolitos. ${K8(435)} La DI central puede aparecer hasta en el 90% de los donantes. ${K8(435)} Diagnóstico diferencial: <a href="#/dersler/yogun/01b">cuidados intensivos 01b</a>.</li>
    <li><b>Adenohipófisis.</b> Pueden disminuir los niveles de ACTH, TSH y hormona del crecimiento. ${K8(435)} T3 y T4 pueden bajar y el cuadro puede parecerse al síndrome del enfermo eutiroideo. ${K8(435)} También se alteran el cortisol y la insulina. ${K8(435)}</li>
    <li><b>Temperatura.</b> Primero puede haber hiperpirexia y después llega la hipotermia. ${K8(435)}</li>
    <li><b>Coagulación.</b> La CID está presente hasta en un tercio de los pacientes con traumatismo craneal aislado; se atribuye a la tromboplastina tisular liberada por el cerebro. ${K8(435)}</li>
  </ul>
</section>

<section class="wrap blk ders-sec" id="yb08-yonetim">
  <h2>Tratamiento del donante antes de la extracción</h2>
  <p class="intro">El objetivo es mantener la normovolemia y sostener la presión arterial y el GC con el menor apoyo vasoactivo posible. ${K8(438)} Un volumen insuficiente puede comprometer la perfusión renal y un exceso de líquido puede alterar la función pulmonar. ${K8(438)}</p>
  ${sekil('sivi', 'Balance de líquidos: entre el riñón y el pulmón', `El volumen y el movimiento de la aguja son esquemáticos. No se compara la eficacia entre fármacos. ${K8('437–438')}`)}

  <h3>Circulación</h3>
  <ul>
    <li><b>Primero el volumen.</b> Para la vasoplejía, probablemente el tratamiento más eficaz es un volumen intravascular adecuado. ${K8(437)} Una reanimación que lleve la presión arterial media (PAM) a 60–100 mmHg puede reducir las citocinas y aumentar el número de órganos aptos. ${K8(437)}</li>
    <li><b>Elección del líquido.</b> No se ha demostrado la superioridad de unos cristaloides sobre otros. ${K8(437)} Se prefieren los cristaloides isotónicos (lactato de Ringer, NaCl al 0,9%); el salino puede producir acidosis hiperclorémica. ${K8('437–438')} Los coloides expanden rápidamente el volumen intravascular, pero el hidroxietilalmidón (HES) no se recomienda de forma rutinaria: lesión renal, coagulopatía y retraso en la función del injerto (RFI). ${K8('437–438')}</li>
    <li><b>La dopamina</b>, en la práctica que recoge el libro, es el fármaco más usado cuando el líquido no basta; si se necesita una dosis alta, puede añadirse un segundo fármaco. ${K8(437)} Las catecolaminas tienen beneficio antiinflamatorio e inmunomodulador. ${K8(437)}</li>
    <li><b>La vasopresina</b> reduce la necesidad de catecolaminas y trata la DI; en la recomendación del American College of Cardiology que recoge el K8, es la primera opción para el posible donante cardiaco. ${K8(437)}</li>
    <li><b>La noradrenalina a dosis altas</b> se asocia a disfunción del injerto cardiaco y a mayor mortalidad del receptor. ${K8(438)}</li>
    <li><b>Monitorización.</b> Para guiar la fluidoterapia puede usarse monitorización invasiva. ${K8(438)} En el donante cardiaco se realiza ecocardiografía precoz: la alteración funcional puede corregirse y la estructural puede impedir el trasplante. ${K8(437)} La coronariografía es útil en el donante mayor con enfermedad coronaria sospechada o conocida. ${K8(437)}</li>
  </ul>

  <h3>Pulmón</h3>
  <p>Es uno de los órganos más difíciles de preservar; solo se utiliza el 15–25% de los pulmones donados. ${K8(438)} La ventilación protectora procede de los estudios en SDRA (<a href="#/dersler/yogun/04a">cuidados intensivos 04a</a>).</p>
  <ul>
    <li>Volumen corriente de 6–8 mL/kg, FiO₂ baja, PEEP relativamente alta. Se limita la presión inspiratoria y se mantienen abiertos los alvéolos. ${K8(438)}</li>
    <li>Reclutamiento: ventilación controlada por presión con PEEP de 15 cmH₂O y después vuelta a ventilación controlada por volumen con una PEEP más baja. ${K8(438)}</li>
    <li>La terbutalina en aerosol aumenta el aclaramiento de líquido alveolar por vía β-adrenérgica. ${K8(438)} La broncoscopia elimina los tapones de moco. ${K8(438)}</li>
    <li>Evite el exceso de líquido y las dosis altas de vasopresores; la restricción de líquidos aumenta el número de pulmones aptos. ${K8(438)}</li>
    <li>Una PaO₂/FiO₂ inicial &lt;300 mmHg no es por sí sola motivo de exclusión: las secreciones, el edema y la atelectasia pueden revertir. ${K8(438)}</li>
  </ul>

  <h3>Temperatura, hormonas, electrolitos y glucosa</h3>
  <ul>
    <li><b>Temperatura.</b> El enfoque tradicional es la normotermia con calentamiento activo antes y durante la extracción. ${K8(438)} En un ensayo aleatorizado, la hipotermia leve (34–35 °C) redujo de forma notable el RFI en el trasplante renal frente a la normotermia (36,5–37,5 °C). ${K8(438)} Datos retrospectivos confirmaron la reducción del RFI; no se detectó disminución de la supervivencia del injerto. ${K8(438)}</li>
    <li>En la mayoría de los estudios retrospectivos, la reposición de <b>ADH</b> se asocia a mejor función de los injertos renal, hepático y cardiaco. ${K8(438)} Con el apoyo de <b>hormona tiroidea (T3/T4)</b> se ha comunicado un mayor número de órganos trasplantados por donante y mejor supervivencia en el receptor cardiaco. ${K8(438)}</li>
    <li>La <b>metilprednisolona</b> puede reducir la inflamación y el edema pulmonar, y mejorar la oxigenación y aumentar el número de pulmones extraídos. ${K8(438)} También puede reducir la inflamación en hígado, corazón y riñón. ${K8(438)}</li>
    <li><b>Sodio.</b> Primero se corrige la hipovolemia y después se trata la hipernatremia con líquido hipotónico. &gt;155 mmol/L se asocia a mal resultado del trasplante hepático, y &lt;130 o &gt;170 mmol/L a mayor mortalidad en el receptor cardiaco. ${K8(438)}</li>
    <li><b>Glucosa.</b> Los esteroides pueden aumentar la hiperglucemia, y un mal control daña el riñón del donante. ${K8(438)} Con insulina, el objetivo de glucosa es 120–180 mg/dL; no se administran de forma rutinaria líquidos con dextrosa. ${K8(438)}</li>
  </ul>
  <div class="note plain"><b>Nota del Atlas.</b> El libro basa el beneficio de la hormona tiroidea sobre todo en datos retrospectivos. ${K8(438)} En un gran ensayo aleatorizado publicado en 2023, la levotiroxina administrada a posibles donantes cardiacos con hemodinámica alterada no aumentó el número de corazones trasplantados frente al suero salino.</div>
</section>

<section class="wrap blk ders-sec" id="yb08-dyh">
  <h2>Objetivos de manejo del donante (OMD)</h2>
  <p class="intro">Los OMD convierten el equilibrio cardiovascular, pulmonar, renal y endocrino en cifras medibles. ${K8('438–439')} El cumplimiento de los objetivos se asocia a que se extraigan y trasplanten más órganos. ${K8('438–439')}</p>
  ${sekil('hedef', '¿Cumplen los valores del monitor los objetivos del donante?', `El monitor muestra los objetivos seleccionados de la tabla inferior. La onda y los valores de ejemplo son esquemáticos. ${K8(439)}`)}
  <div class="tbl-wrap"><table class="tbl">
    <thead><tr><th>Objetivo</th><th>Seis OMD</th><th>Ocho OMD</th><th>Diez OMD</th></tr></thead>
    <tbody>
      <tr><td>PAM (mmHg)</td><td>≥60</td><td>60–120</td><td>60–100</td></tr>
      <tr><td>Presión venosa central (PVC, mmHg)</td><td>≤10 (o osmolalidad sérica 285–295 mOsm/kg)</td><td>4–12</td><td>4–10</td></tr>
      <tr><td>Sodio final (mmol/L)</td><td>≤155</td><td>≤155</td><td>135–160</td></tr>
      <tr><td>Vasopresor</td><td>≤1 (se acepta vasopresina adicional para la DI)</td><td>≤1 o dosis baja</td><td>≤1 y dosis baja</td></tr>
      <tr><td>Oxigenación</td><td>PaO₂ ≥300 mmHg con O₂ al 100% (o PaO₂/FiO₂ &gt;3, con la FiO₂ en porcentaje)</td><td>PaO₂ final &gt;100 mmHg</td><td>PaO₂/FiO₂ &gt;300 con PEEP de 5 cmH₂O</td></tr>
      <tr><td>pH arterial</td><td>7,25–7,50</td><td>7,30–7,50</td><td>7,30–7,45</td></tr>
      <tr><td>Glucosa (mg/dL)</td><td>–</td><td>≤150</td><td>&lt;150</td></tr>
      <tr><td>Diuresis en las 4 horas previas a la extracción (mL/kg/h)</td><td>–</td><td>0,5–3,0</td><td>1–3</td></tr>
      <tr><td>Fracción de eyección del ventrículo izquierdo</td><td>–</td><td>–</td><td>&gt;50%</td></tr>
      <tr><td>Hemoglobina (g/dL)</td><td>–</td><td>–</td><td>&gt;10</td></tr>
    </tbody>
  </table></div>
  <p class="viz-foot">Tabla: ${K8(439)}</p>
  <p>El momento importa: en los donantes con cuatro o más órganos trasplantados, el número de objetivos alcanzados en el momento del consentimiento es claramente mayor. ${K8(439)} En un estudio, la tasa de cumplimiento de los objetivos en el momento del consentimiento fue del 15%. ${K8(439)} Justo antes de la extracción esta proporción fue mucho mayor. ${K8(439)} Por ello, ante una lesión neurológica grave el tratamiento no se retrasa hasta que quede clara la intención de donar. ${K8(439)}</p>
  <div class="note plain"><b>Nota del Atlas.</b> En la Tabla 61.3 se imprimieron mg/dL para la hemoglobina, mmol/L para la osmolalidad y PaCO₂/FiO₂ para la oxigenación. ${K8(439)} Lo correcto es, respectivamente, g/dL, mOsm/kg y PaO₂/FiO₂ (&gt;3 si la FiO₂ es un porcentaje, &gt;300 si es una fracción).</div>
</section>

<section class="wrap blk ders-sec" id="yb08-dcd">
  <h2>Donación tras la muerte circulatoria (DMC)</h2>
  <p class="intro">En la DMC, sin muerte encefálica, el órgano se libra de los efectos de la muerte neurológica, pero se expone a isquemia caliente e hipoxemia; el riesgo de isquemia–reperfusión es mayor que en el DME. ${K8(436)}</p>
  ${sekil('dcd', 'De la retirada del soporte vital al lavado frío', `Los ejemplos de las categorías 3 y 2 son esquemáticos. Los tiempos no están a escala. ${K8('436, 439')}`)}

  <div class="tbl-wrap"><table class="tbl">
    <thead><tr><th>Categoría</th><th>Situación</th><th>Tipo</th></tr></thead>
    <tbody>
      <tr><td>1</td><td>Fallecido a su llegada al hospital</td><td>No controlada</td></tr>
      <tr><td>2</td><td>Reanimación fallida</td><td>No controlada</td></tr>
      <tr><td><b>3</b></td><td>Próximo a la parada cardiaca; fuente ideal para trasplante, la mayoría pacientes de cuidados intensivos</td><td><b>Controlada</b></td></tr>
      <tr><td><b>4</b></td><td>Parada cardiaca en un donante en muerte encefálica</td><td><b>Controlada</b></td></tr>
      <tr><td>5</td><td>Parada inesperada en cuidados intensivos</td><td>No controlada</td></tr>
    </tbody>
  </table></div>
  <p class="viz-foot">Tabla: ${K8('435–436, 439')}</p>
  <p>En la donación controlada (típicamente la categoría 3) se planifica la retirada del soporte y el equipo espera preparado; en la no controlada la isquemia caliente es claramente más larga. ${K8(435)} En las series del libro la mayoría son controladas; también se han comunicado injertos satisfactorios del grupo no controlado. ${K8(435)}</p>
  <p>Antes de que se aceptara la muerte encefálica, los órganos de donantes fallecidos se obtenían tras la muerte circulatoria; la escasez de órganos ha devuelto el interés por esta fuente. ${K8(435)} La Sociedad Americana de Anestesiólogos ha publicado una política modelo para los protocolos de cada centro. ${K8(435)}</p>

  <h3>Proceso: dos equipos, dos decisiones distintas</h3>
  <ol>
    <li><b>Candidato.</b> Suele tener una lesión cerebral o medular irreversible, no cumple los criterios de muerte encefálica y no se espera una calidad de vida significativa. ${K8(435)}</li>
    <li><b>La decisión de retirar el soporte</b> se basa en la ausencia de beneficio clínico, respeta la voluntad del paciente y la familia, y es independiente de la discusión sobre el trasplante. ${K8('435–436')} El equipo de trasplante no puede participar. ${K8('435–436')}</li>
    <li><b>Lugar.</b> El soporte suele retirarse en el quirófano para acortar la isquemia caliente. ${K8(439)} Si la familia quiere permanecer junto al paciente, puede elegirse un espacio cercano. ${K8(439)}</li>
    <li><b>Confort.</b> Se retira el tubo traqueal y se suspende el soporte. ${K8(436)} Se mantiene la administración del opioide y de la benzodiazepina. Las dosis pueden ajustarse según la respuesta simpática. ${K8(439)}</li>
    <li><b>Declaración de la muerte.</b> Un médico ajeno al trasplante confirma mediante exploración la ausencia de pulso o de onda arterial. ${K8(436)} Entre la parada de la circulación y la declaración se suele esperar <b>2–5 minutos</b>. ${K8(436)}</li>
    <li><b>La extracción</b> comienza solo después de declarada la muerte. ${K8(436)} El equipo de extracción no interviene en el manejo del paciente hasta que se constata la muerte irreversible. ${K8(439)}</li>
  </ol>
  <div class="note"><b>Intervenciones discutidas antes de la muerte.</b> Son controvertidos los tratamientos de protección del injerto que no benefician al paciente, en especial los fármacos que podrían acelerar la muerte; algunos protocolos permiten los que menos afectan al paciente. ${K8('436, 439')} La heparina facilita la extracción; por el riesgo de hemorragia, en algunos centros no se administra. ${K8(439)} La canulación de la arteria y la vena femorales justo antes de retirar el soporte permite, tras la muerte, un lavado frío rápido o ECMO; la ECMO tras la muerte es objeto de intensa controversia ética. ${K8(439)} La mayoría de los protocolos exige un consentimiento específico para el tratamiento previo a la muerte. ${K8(439)}</div>
  <p>Este tiempo corresponde a la práctica que recoge el libro. ${K8('433, 436')} La declaración de la muerte se realiza según las directrices nacionales y el procedimiento adoptado por el centro. ${K8('433, 436')}</p>

  <h3>Puntuación de la Universidad de Wisconsin: ¿cuánto falta para la parada?</h3>
  <p>Si se prolonga el tiempo desde la extubación hasta la parada, los órganos pueden perder su idoneidad, en especial en un donante con comorbilidad. ${K8(436)} La puntuación, calculada en seis apartados, ayuda a predecir este tiempo. ${K8(436)} Los criterios de respiración y oxigenación son los valores del minuto 10. ${K8(436)}</p>
  ${sekil('wisconsin', 'Calcule la puntuación', `La Tabla 61.2 no asigna puntos a los valores exactos de 12/min, 200 mL y 20 cmH₂O. La calculadora usa solo los intervalos definidos en la tabla. ${K8(436)}`)}
  <div class="tbl-wrap"><table class="tbl">
    <thead><tr><th>Variable</th><th>1 punto</th><th>2 puntos</th><th>3 puntos</th></tr></thead>
    <tbody>
      <tr><td>Frecuencia respiratoria al min 10 (/min)</td><td>&gt;12</td><td>–</td><td>&lt;12</td></tr>
      <tr><td>Volumen corriente al min 10 (mL)</td><td>&gt;200</td><td>–</td><td>&lt;200</td></tr>
      <tr><td>Magnitud de la fuerza inspiratoria negativa al min 10 (cmH₂O)</td><td>&gt;20</td><td>–</td><td>&lt;20</td></tr>
      <tr><td><b>Sin respiración espontánea alguna</b></td><td colspan="3"><b>9 puntos</b> en lugar de las tres filas anteriores</td></tr>
      <tr><td>Índice de masa corporal (IMC, kg/m²)</td><td>&lt;25</td><td>25–29</td><td>≥30</td></tr>
      <tr><td>Vasopresor</td><td>Ninguno</td><td>1</td><td>≥2</td></tr>
      <tr><td>Edad (años)</td><td>0–30</td><td>31–50</td><td>&gt;50</td></tr>
      <tr><td>Vía aérea</td><td>Traqueostomía</td><td>–</td><td>Tubo endotraqueal</td></tr>
      <tr><td>Saturación de O₂ al min 10</td><td>&gt;90%</td><td>80–90%</td><td>&lt;80%</td></tr>
    </tbody>
  </table></div>
  <p><b>8–12:</b> alta probabilidad de seguir respirando. <b>13–18:</b> intermedia. <b>19–24:</b> baja; se espera que la apnea y la parada cardiaca sean inminentes. ${K8(436)}</p>

  <h3>¿Cuánto aguanta cada órgano?</h3>
  <ul>
    <li><b>El riñón</b> se utiliza con frecuencia: el RFI es más frecuente, pero la supervivencia del injerto a corto y largo plazo es buena. ${K8('436–437')}</li>
    <li><b>En el hígado</b> el riesgo de colangiopatía isquémica con estenosis intrahepática, de fallo primario del injerto y de RFI es alto. ${K8(437)} La edad avanzada del donante, el sobrepeso y la isquemia prolongada hacen más frecuente la colangiopatía. ${K8(437)}</li>
    <li><b>El corazón y el pulmón</b> son sensibles a la isquemia; el libro menciona solo unos pocos casos con éxito. ${K8(437)}</li>
  </ul>
  <p>Hay una tendencia a converger en una única definición de la muerte: la pérdida irreversible, conjunta, de la capacidad de conciencia y de la capacidad respiratoria. ${K8(436)}</p>
</section>

<section class="wrap blk ders-sec" id="yb08-alim">
  <h2>Anestesia en la cirugía de extracción de órganos</h2>
  <p class="intro">En la extracción tras la muerte, la atención anestésica solo se necesita en el donante en muerte encefálica y termina cuando los órganos se perfunden con solución fría. ${K8('439–440')} La mayoría de las extracciones se realizan no en centros terciarios, sino en hospitales comunitarios. ${K8(439)}</p>
  ${sekil('alim', 'Campo quirúrgico y cánula aórtica')}
  <p>La mayoría de los donantes llegan intubados y con apoyo vasoactivo IV. ${K8(440)} La comunicación entre el equipo quirúrgico y el anestésico es importante para preservar la calidad de los órganos. ${K8(440)} El campo quirúrgico se abre mediante laparotomía media prolongada con esternotomía. ${K8(439)} Se coloca en la aorta la cánula de lavado y se aplica hielo en el campo. ${K8(439)} Los órganos se extraen con sus vasos según su sensibilidad a la isquemia, <b>primero el corazón y el riñón en último lugar</b>. ${K8(439)}</p>
  <div class="tbl-wrap"><table class="tbl">
    <thead><tr><th>Situación</th><th>¿Qué se hace?</th></tr></thead>
    <tbody>
      <tr><td>Movimiento</td><td>Procede de los reflejos espinales; se administra un bloqueante neuromuscular ${K8(440)}</td></tr>
      <tr><td>Hipertensión</td><td>El reflejo espinal o el estímulo quirúrgico liberan catecolaminas. Se prefiere un agente volátil; también pueden usarse un vasodilatador y un opioide. El agente volátil puede aportar además el beneficio del precondicionamiento isquémico ${K8(440)}</td></tr>
      <tr><td>Hipotensión, pérdida de sangre</td><td>Líquidos y fármaco vasoactivo; una circulación estable permite la disección sin dañar el órgano ${K8(440)}</td></tr>
      <tr><td><b>Bradicardia significativa</b></td><td><b>No responde a la atropina.</b> Debe tenerse a mano un cronótropo de acción directa, p. ej., <b>isoprenalina</b> ${K8(440)}</td></tr>
      <tr><td>Antes del pinzamiento aórtico</td><td>Por lo general se administra heparina. Si se va a extraer el corazón o el pulmón, se retira el catéter de arteria pulmonar y/o el venoso central. Si se va a extraer el pulmón, se ventila bien ${K8(440)}</td></tr>
      <tr><td>Durante el pinzamiento aórtico</td><td>Para reducir la resistencia sistémica y lograr una distribución uniforme de la solución puede usarse fentolamina o, en la extracción pulmonar, alprostadilo ${K8(440)}</td></tr>
      <tr><td>Al iniciarse la perfusión fría</td><td>Pueden suspenderse la ventilación mecánica y la atención anestésica ${K8(440)}</td></tr>
    </tbody>
  </table></div>
</section>

<section class="wrap blk ders-sec" id="yb08-bobrek">
  <h2>Principios del donante vivo y donante renal</h2>
  <p class="intro">La donación en vivo se planifica de forma electiva, acorta la isquemia fría y lleva al receptor a la cirugía en su mejor estado. ${K8(440)} Su precio es poner en riesgo a una persona sana. ${K8(440)}</p>
  ${sekil('bobrek', '¿Por qué suele elegirse el riñón izquierdo?')}

  <h3>Evaluación del donante</h3>
  <ul>
    <li>La evaluación médica, psicológica y social descarta contraindicaciones y <b>coacción</b>. ${K8(440)} En muchos centros, un defensor del paciente sin vinculación con este facilita la obtención del consentimiento. ${K8(440)} También se discuten la disminución de la calidad de vida y la pérdida económica. ${K8(440)}</li>
    <li>En EE. UU., los donantes no emparentados constituyen ya una parte importante; la donación cruzada o en cadena proporciona injertos compatibles a las parejas incompatibles. ${K8(440)} También se ha empezado a aceptar a donantes mayores y obesos. ${K8(440)} La donación de varios órganos por un mismo donante vivo es rara; exige una buena selección, una explicación clara del riesgo y un seguimiento estrecho. ${K8(440)}</li>
    <li>Según el K8, muchos centros usan como límite de tasa de filtración glomerular (TFG) <b>80 mL/min/1,73 m²</b>. ${K8(440)} La TFG se estima mediante el aclaramiento de creatinina en orina; si está en el límite, se mide con marcadores (radiactivos o no). ${K8(440)} Algunos centros aceptan valores más bajos. ${K8(440)}</li>
  </ul>
  <p>El primer trasplante renal con éxito se realizó en 1954 entre gemelos idénticos. ${K8(440)} Los donantes vivos aportan en EE. UU. alrededor del 29% de los trasplantes renales; el injerto funciona mejor, dura más y puede evitar la diálisis previa al trasplante. ${K8(440)} Lado del receptor: <a href="#/dersler/klinik/12b">anestesia clínica 12b</a>, <a href="#/dersler/klinik/39a">39a</a>.</p>

  <h3>Nefrectomía del donante</h3>
  <p>La laparoscopia ha sustituido a la incisión abierta subcostal lateral: menos dolor, recuperación más rápida, estancia más corta. ${K8(440)} El paciente se coloca en decúbito lateral y la mesa se flexiona para elevar el lecho renal. ${K8(440)} Se libera el riñón; se disecan el uréter, la vena y la arteria renales, y se separa la vena suprarrenal. ${K8(440)} Tras el pinzamiento, el riñón se extrae por la incisión pequeña, con ayuda de la mano o sin ella. ${K8(440)}</p>
  <p>En la nefrectomía derecha se añade la movilización del duodeno y la separación del riñón del hígado. ${K8(440)} El abordaje retroperitoneal manipula menos los órganos abdominales; también se han comunicado técnicas de incisión única y robóticas. ${K8('440–441')}</p>
  <div class="cols">
    <div class="card">
      <h3>Anestesia</h3>
      <ul>
        <li>Anestesia general en la laparoscopia; en la nefrectomía abierta, suele combinarse la anestesia general con la epidural. ${K8(441)} La monitorización no invasiva y 1–2 vías periféricas gruesas suelen bastar. ${K8(441)}</li>
        <li>La transfusión es rara; algunos centros hacen cribado o pruebas cruzadas de 1–2 unidades en previsión de una posible lesión de un gran vaso. ${K8(441)}</li>
        <li><b>Evite el óxido nitroso:</b> distiende el intestino y empeora la visión. ${K8(441)}</li>
        <li>Una presión de insuflación baja puede evitar la compresión de la vena renal y del parénquima; una presión alta reduce el retorno venoso y puede asociarse a disfunción renal posoperatoria. ${K8(441)}</li>
      </ul>
    </div>
    <div class="card">
      <h3>Protección del riñón</h3>
      <ul>
        <li>Líquidos: unos los administran de forma liberal (10–20 mL/kg/h) y otros vigilan la diuresis; una diuresis <b>&gt;2 mL/kg/h</b> indica que se administra más líquido del necesario. ${K8(441)} La mayoría de los centros elige cristaloide isotónico. ${K8(441)}</li>
        <li>El cirujano puede pedir furosemida o manitol. ${K8(441)}</li>
        <li>Justo antes de pinzar los vasos renales, <b>heparina 3000–5000 UI</b> IV; el protocolo varía según el centro. ${K8(441)}</li>
        <li>Si hay hipotensión pese a los líquidos, para evitar la vasoconstricción del injerto se prefiere <b>efedrina o dopamina</b> a un vasopresor de acción directa. ${K8(441)}</li>
      </ul>
    </div>
  </div>
  <p><b>Después.</b> Una vez extraído el riñón, el cierre es rápido; el bloqueo neuromuscular debe estar revertido. ${K8(441)} En la laparoscopia el dolor es leve–moderado; procede del sitio del trocar, de la incisión abdominal, de la movilización de los órganos pélvicos, de la irritación diafragmática o del cólico ureteral. ${K8(441)} Primero se administra un opioide por vía IV y después por vía oral, junto con paracetamol. ${K8(441)} Por el efecto renal ligado a las prostaglandinas, los AINE se usan con mucha cautela. ${K8(441)} En la cirugía abierta el dolor dura días y puede causar atelectasia e infección; se considera la epidural. ${K8(441)}</p>
  <div class="tbl-wrap"><table class="tbl">
    <thead><tr><th>Riesgo en el donante renal</th><th>Frecuencia</th></tr></thead>
    <tbody>
      <tr><td>Primeras 6 semanas: reingreso · procedimiento intervencionista · reintervención · transfusión</td><td>2,1% · 0,9% · 0,5% · 0,4%</td></tr>
      <tr><td>Mortalidad a 90 días (más de 80.000 donantes; no cambió a lo largo de los 15 años del estudio)</td><td>3,1 por 10.000</td></tr>
      <tr><td>Embolia pulmonar, principal causa de muerte</td><td>0,1%</td></tr>
      <tr><td>Pérdida de TFG</td><td>Alrededor del 30%; en la mayoría &gt;60 mL/min en un plazo de 3 meses</td></tr>
    </tbody>
  </table></div>
  <p class="viz-foot">Tabla: ${K8(441)}</p>
  <p>Como el riesgo de tromboembolia es moderado, se recomiendan compresión neumática intermitente y heparina profiláctica hasta la movilización. ${K8(441)} El K8 no comunica un aumento de la mortalidad a largo plazo. ${K8(441)} En donantes afroamericanos y obesos son relativamente frecuentes la insuficiencia renal crónica, la hipertensión y la diabetes. ${K8(441)} Sin embargo, se desconoce la contribución de la nefrectomía a ello; los datos son retrospectivos. ${K8(441)}</p>
  <div class="note plain"><b>Nota del Atlas.</b> El libro recoge datos que sugieren que el riesgo de insuficiencia renal terminal no aumenta. ${K8(441)} El riesgo resultó mayor en los donantes que en personas de salud similar que no habían donado, aunque el riesgo absoluto es bajo.</div>
</section>

<section class="wrap blk ders-sec" id="yb08-karaciger">
  <h2>Donante hepático vivo</h2>
  <p class="intro">Aunque se extraigan dos tercios del hígado, según el K8 el tejido restante puede recuperar su tamaño en 2–3 semanas; la porción dada a un niño crece con el receptor. ${K8(441)} Pero el donante asume más riesgo que el donante renal. ${K8(441)}</p>
  ${sekil('karaciger', '¿Qué segmentos para qué receptor?', `Los números y límites de los segmentos son esquemáticos. ${K8('441–442')}`)}
  <p>Se describió por primera vez en 1988 en receptores pediátricos; es frecuente en algunos países asiáticos y supone menos del 5% de los trasplantes hepáticos en EE. UU. ${K8(441)} Se realiza de forma electiva en la mayoría de las hepatopatías crónicas, rara vez en la insuficiencia aguda, y su indicación es controvertida en fases muy avanzadas. ${K8(441)}</p>
  <p><b>El cálculo del volumen</b> es propio de este trasplante: las fórmulas usan peso, talla, edad y sexo; las técnicas de imagen permiten medir el volumen directamente. ${K8(441)} El objetivo es evitar un injerto pequeño para el tamaño del receptor y dejar al donante suficiente hígado. ${K8(441)}</p>
  <div class="tbl-wrap"><table class="tbl">
    <thead><tr><th>Resección</th><th>Segmento</th><th>Uso y característica</th></tr></thead>
    <tbody>
      <tr><td>Lateral izquierda</td><td>II, III</td><td>Receptor pediátrico ${K8(441)}</td></tr>
      <tr><td>Hepatectomía izquierda</td><td>II, III, IV</td><td>Receptor pediátrico o pequeño. Más fácil, más corta; cada vez más laparoscópica ${K8('441–442')}</td></tr>
      <tr><td><b>Hepatectomía derecha</b></td><td>V, VI, VII, VIII</td><td>De adulto a adulto. Más difícil, más arriesgada; injerto de 500–1000 g, al donante le queda alrededor de un tercio ${K8(442)}</td></tr>
    </tbody>
  </table></div>
  <p>Cuando un solo donante no basta, se ha comunicado el injerto de dos donantes a un receptor. ${K8(442)}</p>

  <h3>Manejo anestésico</h3>
  <ul>
    <li>Se comentan los riesgos con el donante y su familia; la mayoría de los programas ofrece formación y apoyo detallados desde el día anterior a la cirugía. ${K8(442)}</li>
    <li>Anestesia general con relajante muscular, decúbito supino y Trendelenburg inverso, dos vías IV gruesas, catéter arterial, sonda nasogástrica. ${K8(442)} La incisión es en L o subcostal bilateral. ${K8(442)}</li>
    <li>La <b>hipotensión brusca</b> aparece cuando disminuye el retorno venoso al girar el hígado. ${K8(442)} Recolocar el hígado la corrige; por lo general también basta un fármaco vasoactivo de acción corta o un bolo de líquido. ${K8(442)}</li>
    <li>La mayor parte de la sangre se pierde en la <b>transección del parénquima</b>. ${K8(442)} Se pinzan y seccionan los vasos, se extrae el injerto y se suturan los vasos y la vía biliar. ${K8(442)} Tras la hemostasia se cierra el abdomen. ${K8(442)}</li>
  </ul>
  <div class="cols">
    <div class="card">
      <h3>Debate sobre la PVC baja (&lt;5 cmH₂O)</h3>
      <p><b>A favor:</b> aumenta el drenaje sinusoidal y reduce el reflujo; resuelve el edema del injerto y puede mejorar su función. ${K8(443)} Para ello se restringen los líquidos y a veces se añade un diurético o un vasodilatador. ${K8(443)}</p>
      <p><b>En contra:</b> su relación con la hemorragia no se ha demostrado en todos los estudios; la esteatosis, el peso y el sexo pueden pesar más. ${K8(443)} El catéter conlleva riesgos. En caso de hemorragia masiva, la reanimación es más difícil. ${K8(443)} En el centro del autor rara vez se coloca catéter para la PVC; la presión venosa periférica es una opción. ${K8(443)}</p>
    </div>
    <div class="card">
      <h3>Ahorro de sangre y despertar</h3>
      <p>Recuperación intraoperatoria de sangre, 1–2 unidades de sangre autóloga preparadas antes de la cirugía o hemodilución isovolémica de 1–2 unidades; en la mayoría de los pacientes basta con una o varias de estas medidas. ${K8(443)}</p>
      <p>Una vez extraído el injerto, el exceso de líquido congestiona el hígado restante. ${K8(443)} La mayoría de los donantes se extuba en el quirófano; al bajar la presión intratorácica disminuye la congestión. ${K8(443)} Por lo general no se necesitan cuidados intensivos. ${K8(443)}</p>
    </div>
  </div>
  <p>En las primeras horas, el opioide IV y el analgésico se dan con cuidado: el hígado restante se considera en cierta medida insuficiente. ${K8(443)} Mantenga el GC; evite la hipovolemia, la anemia y la coagulopatía desencadenada por la hipotermia. ${K8(443)}</p>
  <p><b>La epidural es controvertida.</b> Si no se usa epidural, puede elegirse analgesia controlada por el paciente. ${K8(443)} Frente a la analgesia IV controlada por el paciente, la epidural ofrece mejor control del dolor y menos sedación, y reduce la infección respiratoria. ${K8(443)} Pero se prolongan el TP y el TTPa y bajan las plaquetas; el cambio alcanza su máximo en los <b>días 2–3</b>. ${K8(443)} El catéter por lo general no se retira durante 3–5 días, hasta que se normaliza la coagulación. ${K8(443)} En una serie de 755 donantes no hubo complicaciones del catéter, y un estudio de 242 donantes también lo consideró seguro; el tromboelastograma muestra con frecuencia hipercoagulabilidad. ${K8(443)} Las series no tienen potencia para detectar un hematoma raro. ${K8(443)}</p>

  <h3>Complicaciones</h3>
  <p>En un estudio de 760 donantes en trasplantes de adulto a adulto con 12 años de seguimiento, hubo complicaciones en cerca del 40% (296 donantes, 557 eventos), más de una en el 19%; se cancelaron 20 procedimientos. ${K8('443–444')} La creatinina preoperatoria elevada, la hipotensión intraoperatoria y la transfusión se asociaron al riesgo; la mayor experiencia del centro no se asoció a menos complicaciones. ${K8(443)}</p>
  <div class="tbl-wrap"><table class="tbl">
    <thead><tr><th>Grupo</th><th>Frecuencia en 760 procedimientos (%)</th></tr></thead>
    <tbody>
      <tr><td>Infección y vía biliar</td><td>Infección 13,2 · fuga biliar/biloma 8,1 · absceso intraabdominal 1,2 · estenosis biliar 0,7</td></tr>
      <tr><td>Tórax</td><td>Derrame pleural 11,0 · edema pulmonar 2,1 · neumotórax 0,8</td></tr>
      <tr><td>Abdomen</td><td>Hernia incisional 6,6 · ascitis 2,8 · reexploración no planificada 2,7 · obstrucción intestinal 1,6</td></tr>
      <tr><td>Trombosis</td><td>Embolia pulmonar 1,0 · trombosis venosa profunda 0,8 · vena porta 0,5 · vena cava inferior 0,4</td></tr>
      <tr><td>Nervioso y psíquico</td><td>Dificultad psicológica 5,6 · neuropraxia 3,4</td></tr>
    </tbody>
  </table></div>
  <p class="viz-foot">Tabla: ${K8(444)}</p>
  <p>La mayoría no deja discapacidad permanente, pero se han comunicado muertes; la fuga y la estenosis biliares se curan con dificultad y pueden exigir una estancia larga y nueva cirugía. ${K8(443)} En otro estudio, el 12% de 5202 donantes presentó al menos una complicación. ${K8(443)} Para los eventos mayores se comunicó un 3,8% (en la traducción no queda claro el denominador). ${K8(443)} En la hepatectomía derecha la frecuencia de eventos mayores se duplicó. ${K8(443)} Lado del receptor: <a href="#/dersler/klinik/13c">anestesia clínica 13c</a>, <a href="#/dersler/klinik/39c">39c</a>.</p>
</section>

<section class="wrap blk ders-sec" id="yb08-akciger">
  <h2>Donante pulmonar vivo</h2>
  <p class="intro">Aunque se han comunicado casos con un solo donante, por lo general se necesitan dos. ${K8(443)} El lóbulo inferior derecho de uno y el lóbulo inferior izquierdo del otro sustituyen los dos pulmones del receptor. ${K8(443)} Las tres inducciones anestésicas exigen coordinar los tiempos. ${K8(443)}</p>
  ${sekil('akciger', 'Dos donantes, dos lóbulos inferiores, un receptor')}
  <ol>
    <li><b>Primero tubo de luz única:</b> tras la inducción y antes de la incisión, evaluación con fibrobroncoscopia. ${K8('443–444')}</li>
    <li>Cuando se decide continuar, se pasa a un <b>tubo de doble luz izquierdo</b>. ${K8(444)} La monitorización estándar, el catéter arterial y la capnografía pueden bastar. ${K8(444)}</li>
    <li>En el ejemplo del libro con decúbito lateral izquierdo, tras colocar al paciente se vuelve a confirmar con fibrobroncoscopio la posición del tubo y se realiza la toracotomía. ${K8(444)}</li>
    <li>La infusión de <b>prostaglandina E1</b> dilata los vasos pulmonares; se titula evitando la hipotensión. ${K8(444)}</li>
    <li>Al terminar la movilización, el pulmón se vuelve a ventilar durante <b>5–10 minutos</b>, se administran <b>heparina y esteroide</b>, se desinfla el pulmón y se extrae el lóbulo. ${K8(444)}</li>
  </ol>
  <p>Para una anastomosis satisfactoria se necesitan muñones suficientes de bronquio, arteria y vena. ${K8(443)} La fuga aérea bronquial prolonga el drenaje torácico y la estancia. ${K8(443)} La epidural torácica es útil; aunque es discutible porque se administrará heparina, la analgesia y la prevención de atelectasia e infección justifican su uso. ${K8(444)} El catéter puede colocarse horas antes de la cirugía. ${K8(444)}</p>
</section>

<section class="wrap blk ders-sec" id="yb08-koruma">
  <h2>Lesión por isquemia–reperfusión y preservación de órganos</h2>
  <p class="intro">Como se interrumpe el flujo sanguíneo del injerto, la lesión por isquemia–reperfusión es inevitable; el almacenamiento en frío y la perfusión con máquina intentan reducir el daño. ${K8('444–445')}</p>
  ${sekil('hucre', '¿Por qué se hincha la célula y por qué muere al volver la sangre?', `Modelo esquemático. ${K8(444)}`)}
  <p>En la isquemia, la célula privada de oxígeno agota su ATP y su glucógeno. ${K8(444)} La bomba Na⁺/K⁺ se detiene, entra sodio y la célula se hincha. ${K8(444)} Disminuyen el AMPc intracelular y la actividad de la adenilato ciclasa, y aumenta la permeabilidad vascular. ${K8(444)} En la reperfusión puede producirse muerte celular por necrosis, apoptosis y autofagia. ${K8(444)} Los anticuerpos naturales reconocen neoantígenos, se activan el complemento y las respuestas inmunitarias, y las células migran a la zona dañada. ${K8(444)}</p>

  <h3>Almacenamiento estático en frío (4 °C)</h3>
  ${sekil('koruma', 'Tiempo de almacenamiento y vías de perfusión', `Los tiempos son los límites generalmente aceptados en el libro. ${K8('444–445')}`)}
  <p>El límite de isquemia fría generalmente aceptado es de <b>24 horas en el riñón, 12 en el hígado, 6 en el corazón y 4 en el pulmón</b>. El frío frena el metabolismo, pero no lo detiene; los metabolitos acumulados y el calcio intracelular limitan el tiempo. ${K8(444)} Se procura acortar el tiempo de isquemia; pero un órgano que puede conservarse mucho tiempo puede llegar a un receptor más adecuado y lejano. ${K8(444)}</p>
  <ul>
    <li>La <b>solución UW</b> es de las más usadas; contiene potasio en alta concentración y adenosina para la síntesis de ATP. ${K8(444)} Frente a la HTK, en especial en el hígado, el riesgo de hiperpotasemia es mayor. ${K8(444)}</li>
    <li>La <b>HTK (histidina–triptófano–cetoglutarato)</b> se desarrolló como cardioplejía y se extiende en Europa; en los órganos abdominales puede asociarse a mala función del injerto. ${K8(444)}</li>
    <li>Sea cual sea la solución, lavar con coloide antes de la reperfusión reduce la probabilidad de hiperpotasemia grave. ${K8(444)}</li>
    <li>Específicas de cada órgano: Perfadex para el pulmón, Celsior para el corazón. ${K8(444)}</li>
  </ul>

  <h3>Perfusión con máquina</h3>
  <p>Puede prolongar el almacenamiento, permitir medir la viabilidad del órgano y ofrecer posibilidades de tratamiento. ${K8(444)} Puede ser hipotérmica (4–10 °C), subnormotérmica (12–30 °C) o normotérmica (35–37 °C); en la normotermia debe añadirse oxígeno. ${K8('444–445')} La perfusión regional en la extracción puede combinarse con un recalentamiento controlado en el trasplante. ${K8(445)} La perfusión con máquina puede reducir a corto plazo el RFI y la fallo primario del injerto; el beneficio es más claro en el donante de alto riesgo. ${K8(445)} Los biomarcadores del perfusado pueden reflejar el daño y predecir el resultado; las pruebas metabolómicas, proteómicas y genómicas podrían ser útiles en el futuro. ${K8(445)}</p>
  <p>El precondicionamiento con agente volátil protege el tejido en animales; en humanos se han mostrado algunos beneficios en el infarto de miocardio, sin ser concluyentes. ${K8(445)} Los agentes recombinantes están en fase preclínica. ${K8(445)}</p>
</section>

<section class="wrap blk ders-sec" id="yb08-p1">
  <h2>Part I · práctica de MTF (verdadero/falso múltiple)</h2>
  <p class="intro">Tres preguntas sobre fisiopatología y objetivos del donante, donación tras la muerte circulatoria y donante vivo. Valore cada enunciado de forma independiente.</p>
  <div data-viz="mtf" data-q="yb08-1"></div>
  <div data-viz="mtf" data-q="yb08-2"></div>
  <div data-viz="mtf" data-q="yb08-3"></div>
</section>

<section class="wrap blk ders-sec" id="yb08-p2">
  <h2>Part II · SOE · Cuidados intensivos</h2>
  <div class="card soe-soru">
    <h3>Pregunta inicial</h3>
    <p>Un donante con muerte encefálica declarada presenta hipotensión, DI central, hipernatremia e hipotermia. ${K8('435, 438–439')} La relación PaO₂/FiO₂ inicial es inferior a 300 mmHg. ${K8(438)} ¿Cómo explica este cuadro y cómo maneja al donante hasta la extracción y durante la cirugía de extracción?</p>
  </div>
  <h3>Esquema de respuesta</h3>
  <ol class="iskelet">
    <li><strong>Primero, la declaración de la muerte.</strong> La extracción solo comienza tras la declaración de la muerte. ${K8(434)}</li>
    <li><strong>Explique el cuadro con las dos fases.</strong> A la tormenta de catecolaminas le sigue la vasoplejía; la DI, el tratamiento osmótico y la fuga capilar reducen el volumen. ${K8(435)}</li>
    <li><strong>Circulación.</strong> Normovolemia con cristaloide isotónico, PAM 60–100 mmHg; si no basta, fármaco vasoactivo. ${K8('437–438')} Aquí la vasopresina trata tanto la hipotensión como la DI. ${K8('437–438')} Solicite una ecocardiografía. ${K8('437–438')}</li>
    <li><strong>Sodio y glucosa.</strong> Una vez corregida la hipovolemia se administra líquido hipotónico. ${K8(438)} El objetivo de sodio es ≤155 en los conjuntos de seis y ocho, y 135–160 mmol/L en el de diez. ${K8(439)} Con insulina, el objetivo de glucosa es 120–180 mg/dL en el texto, ≤150 en el conjunto de ocho y &lt;150 mg/dL en el de diez. ${K8('438–439')}</li>
    <li><strong>Pulmón.</strong> 6–8 mL/kg, FiO₂ baja, PEEP suficiente, reclutamiento, broncoscopia; evite el exceso de líquido. ${K8(438)} La relación baja inicial no es por sí sola motivo de exclusión. ${K8(438)}</li>
    <li><strong>Hormonas y temperatura.</strong> Explique el uso de metilprednisolona y ADH y la reposición de hormonas tiroideas, señalando las limitaciones de la evidencia. Una temperatura de 34–35 °C ha reducido el RFI renal. ${K8(438)}</li>
    <li><strong>Cirugía de extracción.</strong> Bloqueante neuromuscular, agente volátil, isoprenalina preparada; heparina por lo general antes del pinzamiento. ${K8(440)} En la extracción de corazón o pulmón, retire el catéter de arteria pulmonar y/o el venoso central. ${K8(440)} Con la perfusión fría termina la atención. ${K8(440)}</li>
  </ol>
  <div class="note"><b>Dibuje/Explique.</b> Dibuje en el eje del tiempo la resistencia vascular sistémica y la presión arterial: un pico breve de ascenso brusco y después un colapso sostenido. ${K8('434–435')} Escriba encima las causas (isquemia, herniación) y debajo los efectos sobre los órganos. ${K8('434–435')}</div>
  <div class="note plain"><b>Posibles preguntas adicionales.</b> (1) Si en este donante aparece bradicardia, ¿es eficaz la atropina?, ¿qué fármaco tiene preparado? ${K8(440)} (2) En la DMC, ¿quién declara la muerte y tras cuánto tiempo de espera? ${K8(436)} (3) ¿Qué espera en un paciente con una puntuación de Wisconsin de 21? ${K8(436)} (4) ¿Cuáles son los límites de isquemia fría de los órganos? ${K8(444)} (5) ¿Coloca una epidural en un donante hepático vivo? ${K8(443)}</div>
</section>

<section class="wrap blk ders-sec" id="yb08-ozet">
  <h2>Resumen</h2>
  <ul class="ozet">
    <li>La tormenta es transitoria y la vasoplejía es prolongada; primero volumen y después vasopresor. ${K8('435, 437')} En el donante cardiaco y en la DI destaca la vasopresina. ${K8('435, 437')}</li>
    <li>Lo esencial de los conjuntos de objetivos: PAM de al menos 60 mmHg, sodio ≤155 mmol/L (135–160 mmol/L en el conjunto de diez). ${K8(439)} El número de vasopresores y el límite de dosis varían según el conjunto. ${K8(439)} El cumplimiento temprano de los objetivos se asocia a más órganos trasplantados. ${K8(439)}</li>
    <li>Las categorías 3 y 4 corresponden a la DMC controlada. ${K8('435–436')} La decisión de retirar el soporte y la declaración de la muerte son independientes del equipo de trasplante; en el K8 la espera típica antes de la declaración es de 2–5 minutos. ${K8('435–436')}</li>
    <li>Con 8–12 puntos de Wisconsin es probable que continúe la respiración y con 19–24 es probable una parada inminente. ${K8(436)}</li>
    <li>En el DME, la bradicardia significativa no responde a la atropina y debe tenerse isoprenalina preparada; el corazón se extrae primero y el riñón el último. ${K8('439–440')}</li>
    <li>En el donante renal vivo, según el K8 el límite de TFG en muchos centros es 80 mL/min/1,73 m²; heparina antes del pinzamiento y, ante hipotensión pese a los líquidos, según el K8, efedrina o dopamina. ${K8('440–441')}</li>
    <li>La hepatectomía derecha deja al donante alrededor de un tercio del hígado; la coagulopatía alcanza su máximo en los días 2–3. ${K8('442–443')}</li>
    <li>Límite de isquemia fría: riñón 24, hígado 12, corazón 6, pulmón 4 horas. ${K8(444)}</li>
  </ul>
  <div data-viz="tamam" data-modul="yogun" data-bolum="08"></div>
  <nav class="ders-gec" aria-label="Entre lecciones">
    <a href="#/dersler/yogun/07b">← HSA/vasoespasmo, hemorragia intracerebral, estatus epiléptico, crisis de SGB/MG, infecciones del SNC y principios de diagnóstico y ética de la muerte encefálica</a>
    <a href="#/dersler/yogun/09">Siguiente: Ecografía pulmonar (protocolo BLUE, neumotórax, líneas B, derrame) y POCUS en la UCI →</a>
  </nav>
</section>`
  };

  const soru = (no, kok, kaynak, onermeler) => ({ no, kok, kaynak, kagit: 'Paper B · Cuidados intensivos', onermeler });

  VERI.sorular['yb08-1'] = soru(
    1,
    'Valore lo siguiente sobre la fisiopatología del donante en muerte encefálica y su manejo antes de la extracción:',
    'K8 C2 B61 · Fisiopatología del donante y OMD',
    [
      { t: 'La fase hipertensiva es profunda y sostenida, mientras que la fase hipotensiva es transitoria.', d: false, n: 'Falso. La fase hipertensiva es transitoria; la fase hipotensiva, que nace de la herniación y de la isquemia medular, es profunda y sostenida [[K8 C2 s. 435]].' },
      { t: 'En el posible donante cardiaco, la vasopresina reduce la necesidad de catecolaminas y además trata la diabetes insípida.', d: true, n: 'Verdadero. La vasopresina reduce la necesidad de catecolaminas y aporta además efecto antidiurético [[K8 C2 s. 437]].' },
      { t: 'Una relación PaO₂/FiO₂ inferior a 300 mmHg al inicio de la evaluación del donante descarta de forma definitiva la donación pulmonar.', d: false, n: 'Falso. Las secreciones, el edema y la atelectasia pueden revertir; el valor inicial no debe usarse como motivo de exclusión [[K8 C2 s. 438]].' },
      { t: 'En un ensayo aleatorizado, un objetivo de 34–35 °C en el donante se asoció a menos retraso en la función del injerto en el receptor renal que la normotermia.', d: true, n: 'Verdadero. El grupo de comparación estaba a 36,5–37,5 °C; en un estudio retrospectivo también se redujo el retraso en la función del injerto [[K8 C2 s. 438]].' },
      { t: 'Un sodio sérico del donante superior a 155 mmol/L se asocia a malos resultados tras el trasplante hepático.', d: true, n: 'Verdadero. Corregir la hipernatremia grave antes de la extracción parece atenuar la disfunción hepática tras el trasplante [[K8 C2 s. 438]].' }
    ]
  );

  VERI.sorular['yb08-2'] = soru(
    2,
    'Valore lo siguiente sobre la donación tras la muerte circulatoria (DMC) y la extracción de órganos:',
    'K8 C2 B61 · DMC, puntuación de Wisconsin y cirugía de extracción',
    [
      { t: 'La donación tras una reanimación fallida (categoría 2) se clasifica como donación controlada tras la muerte circulatoria.', d: false, n: 'Falso. Solo las categorías 3 y 4 son controladas; las categorías 1, 2 y 5 son no controladas [[K8 C2 s. 435]].' },
      { t: 'Una puntuación de Wisconsin de 22 indica que se espera que el paciente respire durante mucho tiempo tras retirar el soporte vital.', d: false, n: 'Falso. Una puntuación de 19–24 indica que la apnea y la parada cardiaca son inminentes; con 8–12 puntos se espera que el paciente siga respirando durante mucho tiempo [[K8 C2 s. 436]].' },
      { t: 'La probabilidad de colangiopatía isquémica en un hígado procedente de un donante tras muerte circulatoria es mayor que en un hígado de un donante en muerte encefálica.', d: true, n: 'Verdadero. La edad avanzada o el sobrepeso del donante y la isquemia prolongada aumentan el riesgo [[K8 C2 s. 437]].' },
      { t: 'La declaración de la muerte circulatoria la hace el médico del equipo de trasplante que espera preparado para la extracción.', d: false, n: 'Falso. La muerte la declara un médico ajeno al trasplante de órganos [[K8 C2 s. 436]].' },
      { t: 'En la cirugía de extracción, la bradicardia significativa del donante en muerte encefálica no responde a la atropina.', d: true, n: 'Verdadero. Por eso se tiene preparado un cronótropo de acción directa como la isoprenalina [[K8 C2 s. 440]].' }
    ]
  );

  VERI.sorular['yb08-3'] = soru(
    3,
    'Valore lo siguiente sobre el donante vivo de órganos y la preservación de órganos:',
    'K8 C2 B61 · Donante vivo y preservación de órganos',
    [
      { t: 'En la donación renal en vivo suele preferirse el riñón izquierdo por sus vasos más largos y su abordaje quirúrgico más sencillo.', d: true, n: 'Verdadero. La vena renal derecha es corta y la arteria renal derecha pasa por detrás de la vena cava inferior [[K8 C2 s. 440]].' },
      { t: 'En la nefrectomía laparoscópica del donante descrita en el K8, se administra heparina intravenosa justo antes de pinzar los vasos renales.', d: true, n: 'Verdadero. La dosis del libro es de 3000–5000 UI; el protocolo varía según el centro [[K8 C2 s. 441]].' },
      { t: 'El deterioro de las pruebas de coagulación tras la hepatectomía del donante alcanza su máximo la primera noche posoperatoria y se corrige al día siguiente.', d: false, n: 'Falso. La prolongación del TP y del TTPa y el descenso de las plaquetas alcanzan su máximo en los días 2–3 y después se normalizan [[K8 C2 s. 443]].' },
      { t: 'En el trasplante pulmonar de donante vivo, lo habitual es implantar a un receptor los lóbulos inferiores de dos donantes distintos.', d: true, n: 'Verdadero. El lóbulo inferior derecho procede de un donante y el izquierdo del otro [[K8 C2 s. 443]].' },
      { t: 'En el almacenamiento estático en frío, el tiempo aceptado es de unas 4 horas para el pulmón y de unas 24 horas para el riñón.', d: true, n: 'Verdadero. Para el hígado se aceptan 12 horas y para el corazón 6 [[K8 C2 s. 444]].' }
    ]
  );
})();
