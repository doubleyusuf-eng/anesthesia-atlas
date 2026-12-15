VERI.sorular = VERI.sorular || {};
(function () {
  'use strict';

  const K8 = (s) => `[[K8 C1 s. ${s}]]`;
  const sekil = (id, baslik, alt = '') =>
    `<div class="viz"><div class="viz-head"><h3>${baslik}</h3></div><div data-viz="kl34b_${id}"></div><p class="viz-cap" aria-live="polite"></p>${alt ? `<p class="viz-foot">${alt}</p>` : ''}</div>`;

  const hazir34c = (window.KL_HAZIR || []).includes('34c');
  const NAV = [
    ['neden', '¿Por qué no cede la hemorragia?'],
    ['mtp', 'Algoritmo de transfusión masiva'],
    ['trombosit', 'Trombocitopenia'],
    ['fibrinojen', 'Fibrinógeno, factores V–VIII'],
    ['dik', 'CID'],
    ['tedavi', 'Diagnóstico y tratamiento inicial'],
    ['yuk', 'Citrato, potasio, temperatura'],
    ['tarama', 'Antecedentes de sangrado'],
    ['organ', 'Fármacos, hígado, riñón'],
    ['kpb', 'Coagulopatía de la CEC'],
    ['tik', 'Trauma (CIT)'],
    ['tromboz', 'Predisposición a la trombosis'],
    ['hit', 'TIH'],
    ['p1', 'Part I'],
    ['p2', 'Part II'],
    ['ozet', 'Resumen']
  ];

  SAYFALAR['dersler/klinik/34b'] = {
    grup: 'dersler',
    eyebrow: 'Anestesia clínica · Capítulo 34 · Lección 34b · suplemento de Miller',
    baslik: 'Hemorragia perioperatoria grave, algoritmo de transfusión masiva, CEC y coagulopatía inducida por el trauma (CIT)',
    lede: `En la hemorragia masiva la coagulación no se altera solo por dilución: también pueden intervenir la hipoperfusión, el consumo, la hipotermia y la fibrinólisis. Esta lección muestra cómo distinguir la causa y elegir el primer producto. ${K8('1609–1613')} ${K8(1627)}`,
    html: `
<nav class="wrap ders-nav" aria-label="En esta lección">${NAV.map(([id, ad], i) => `<button type="button" data-scroll="kl34b-${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="kl34b-neden">
  <h2>¿Por qué se altera la coagulación en la hemorragia masiva?</h2>
  <p class="intro">Un traumatismo grave o una gran pérdida de sangre desencadena varias alteraciones de la coagulación. Una de ellas es la coagulopatía de consumo, que nace de la hipoperfusión tisular y puede acompañarse de activación de la proteína C. ${K8(1609)} ${K8(1627)}</p>
  <p>Los dos factores principales son la dilución de los factores de coagulación por cristaloides, coloides y concentrados de hematíes (CH), y la hipotensión e hipoperfusión prolongadas. Un paciente que recibe suficiente líquido y no permanece hipotenso puede tolerar varias unidades de sangre sin desarrollar coagulopatía. En cambio, el paciente que sigue hipotenso y recibe muchos CH desarrolla un cuadro parecido a la coagulación intravascular diseminada (CID). ${K8(1609)}</p>
  ${sekil('sizinti', '¿Dónde se ve la coagulopatía en el paciente?', K8(1609))}
  <p>El diagnóstico diferencial de una hemorragia así tiene cuatro puntos: ${K8(1609)}</p>
  <ul>
    <li>trombocitopenia dilucional ${K8(1609)}</li>
    <li>déficit de factor V o VIII ${K8(1609)}</li>
    <li>síndrome similar a la CID ${K8(1609)}</li>
    <li>reacción transfusional. ${K8(1609)}</li>
  </ul>
</section>

<section class="wrap blk ders-sec" id="kl34b-mtp">
  <h2>Algoritmo de transfusión masiva: primero la sangre, después las cifras</h2>
  <p class="intro">En el ejemplo histórico adaptado del protocolo del San Francisco General Hospital (SFGH), primero se valora la necesidad urgente de sangre y después la respuesta a dos unidades y la pérdida hemática. ${K8(1610)}</p>
  ${sekil('mtp', 'Algoritmo de transfusión masiva del SFGH: ¿en qué rama está su paciente?', `Los pasos posteriores a las ramas laterales y el ciclo de reevaluación tienen fines didácticos. La fuente no muestra en un cuadro aparte qué hacer cuando se supera el umbral de TP. ${K8(1610)}`)}
  <div class="tbl-wrap"><table class="tbl">
    <caption>Las cifras del algoritmo ${K8(1610)}</caption>
    <thead><tr><th>Decisión</th><th>Criterio</th><th>Acción</th></tr></thead>
    <tbody>
      <tr><td>Preparación</td><td>Sangre lista en urgencias</td><td>4 unidades de CH O Rh positivo; O Rh negativo para mujeres. Enviar hemograma, plaquetas, TP, TTPa y fibrinógeno ${K8(1610)}</td></tr>
      <tr><td>Sangre del grupo O</td><td>Presión arterial &lt;70 mmHg</td><td>2 unidades de CH; extraer muestras para TP, TTPa y fibrinógeno ${K8(1610)}</td></tr>
      <tr><td>Iniciar el protocolo</td><td>Presión arterial &lt;90 mmHg tras 2 unidades de CH; pérdida de sangre = volemia</td><td>Revisar el laboratorio; seguir Hto, TP, TTPa, fibrinógeno y plaquetas en la hoja de control ${K8(1610)}</td></tr>
      <tr><td>Hay coagulopatía</td><td>Resultado de laboratorio</td><td>4 unidades de plasma fresco congelado (PFC) + 6 concentrados de plaquetas ${K8(1610)}</td></tr>
      <tr><td>Hematocrito</td><td>&lt;30%</td><td>Sangre total (preferida) o CH hasta un Hto de 30% ${K8(1610)}</td></tr>
      <tr><td>INR</td><td>Por lo general &gt;2,0; &gt;1,7 si la hemorragia es ocular, cerebral o de la vía aérea</td><td>Umbral de transfusión ${K8(1610)}</td></tr>
      <tr><td>Plaquetas</td><td>Por lo general &lt;75.000/µL</td><td>6 concentrados si son 25.000–50.000/µL ${K8(1610)}</td></tr>
      <tr><td>Fibrinógeno</td><td>&lt;100 mg/dL</td><td>Umbral de transfusión ${K8(1610)}</td></tr>
      <tr><td>La pérdida continúa</td><td>Hto &lt;30% y los demás umbrales</td><td>Mantener los umbrales. En la traducción no queda claro entre qué productos va la proporción 1:1 ${K8(1610)}</td></tr>
      <tr><td>Pérdida de sangre</td><td>No se espera que continúe</td><td>Cerrar el protocolo ${K8(1610)}</td></tr>
    </tbody>
  </table></div>
  <p>Si no hay indicación de transfusión urgente o bastaron 2 unidades, se administran cristaloides y la sangre se elige según los valores de laboratorio. Se acepta un volumen sanguíneo efectivo de 70–90 mL/kg. Hto indica el hematocrito, TP el tiempo de protrombina, TTPa el tiempo de tromboplastina parcial activada e INR el cociente internacional normalizado. ${K8(1610)}</p>
  <div class="note plain"><b>Nota del Atlas.</b> El objetivo de Hto de 30% y el umbral de fibrinógeno de 100 mg/dL del algoritmo están desfasados. La ESAIC 2023 fija un objetivo de Hb de 7–9 g/dL en la hemorragia activa y, en cirugía cardiaca, recomienda concentrado de fibrinógeno o crioprecipitado si la hemorragia se acompaña de déficit funcional de fibrinógeno o de fibrinógeno de Clauss ≤1,5 g/L (<a href="#/dersler/literatur/06">ESAIC 2023</a>).</div>

  <p>La definición de transfusión masiva y sus demás riesgos están en la <a href="#/dersler/klinik/25c">Lección 25c</a>; la estrategia de componentes 1:1:1 y los umbrales de transfusión, en la <a href="#/dersler/klinik/34a">Lección 34a</a>.</p>
</section>

<section class="wrap blk ders-sec" id="kl34b-trombosit">
  <h2>Trombocitopenia: el recuento baja menos de lo previsto, pero puede haber sangrado</h2>
  <p class="intro">La trombocitopenia es un recuento por debajo de 150 × 10⁹/L o una caída de más del 50% respecto a la medición previa. En cirugía, la hemorragia suele empezar por debajo de 50 × 10⁹/L y la espontánea, por debajo de 10 × 10⁹/L. ${K8(1609)}</p>
  ${sekil('trombosit', 'Recuento plaquetario previsto por dilución y recuento medido', `Los valores de ambas series se estimaron a partir del gráfico. Las líneas discontinuas muestran los umbrales del texto. ${K8('1609–1611')}`)}
  <p>En una unidad almacenada más de veinticuatro horas quedan pocas plaquetas viables. Justo después de la infusión, el sistema reticuloendotelial capta y destruye las plaquetas dañadas durante la conservación de la sangre total a 4 °C. ${K8('1609–1610')} Aun así, el recuento medido resulta mayor que el calculado: el bazo y la médula ósea pueden liberar plaquetas a la circulación. Una parte de ellas no funciona bien. ${K8(1610)}</p>
  <ul>
    <li><strong>10–15 unidades:</strong> en soldados previamente sanos con heridas agudas, el recuento bajó de 100 × 10⁹/L tras esta cantidad. ${K8(1610)}</li>
    <li><strong>&lt;75 × 10⁹/L:</strong> es el límite que indica con precisión razonable cuándo aparecerá la hemorragia por trombocitopenia dilucional. ${K8(1610)}</li>
    <li><strong>&lt;50–70 × 10⁹/L:</strong> por la suma de trombocitopenia dilucional y CID, es probable que la coagulación esté alterada. ${K8(1611)}</li>
    <li><strong>Traumatismo grave:</strong> para «sellar» los capilares dañados puede hacer falta un recuento mayor. Los hospitales militares y de trauma tienden a vigilar la proporción de transfusión en lugar de un umbral rígido. ${K8(1610)}</li>
  </ul>
  ${sekil('diyatez', '¿Tras cuántas unidades cabe esperar hemorragia clínica?', `El número bajo los puntos es el de pacientes. Los porcentajes corresponden a esta serie. ${K8(1612)}`)}
  <h3>Trate al paciente, no la cifra</h3>
  <p>En la trombocitopenia crónica y en la leucemia puede no haber hemorragia ni siquiera con recuentos inferiores a 15 × 10⁹/L. En la trombocitopenia aguda, por ejemplo tras una transfusión, puede haber hemorragia con recuentos mucho más altos; se desconoce la causa. ${K8('1610–1611')} La mayoría de los expertos opina que no deben darse plaquetas si no hay coagulopatía clínica. Si coexisten CID o sepsis, la contribución del recuento a la hemorragia es impredecible. Cada vez es más habitual guiar el tratamiento hemostático con TEG o ROTEM en lugar del recuento de plaquetas${hazir34c ? ' (<a href="#/dersler/klinik/34c">Lección 34c</a>)' : ''}. ${K8(1611)}</p>
  <div class="tbl-wrap"><table class="tbl">
    <caption>Elección de la fuente de plaquetas ${K8(1612)}</caption>
    <thead><tr><th>Producto</th><th>¿Qué aporta?</th></tr></thead>
    <tbody>
      <tr><td>Sangre fresca (&lt;6 h)</td><td>Más plaquetas por unidad; muy eficaz en la coagulopatía transfusional, pero con logística difícil. Una unidad de sangre total fresca resultó tan eficaz como al menos 8–10 unidades de plaquetas ${K8(1612)}</td></tr>
      <tr><td>Plasma rico en plaquetas</td><td>Más del 80% de las plaquetas, en la mitad del volumen de una unidad de sangre ${K8(1612)}</td></tr>
      <tr><td>Concentrado de plaquetas</td><td>En 50 mL, cerca del 70% de las plaquetas de una unidad de sangre; es lo que suelen tener los bancos de sangre ${K8(1612)}</td></tr>
    </tbody>
  </table></div>
  <p>La elección depende de la necesidad de volumen, de la preferencia personal y del personal del laboratorio. ${K8('1611–1612')} Según el libro, en una persona de 70 kg, sin consumo, hacen falta unas 10 unidades de concentrado para subir el recuento 10 × 10⁹/L. ${K8(1612)}</p>
  <div class="note plain"><b>Nota del Atlas.</b> Esta dosis es incoherente. Con una sola unidad preparada a partir de sangre total cabe esperar un aumento de 5–10 × 10⁹/L; la unidad de aféresis es distinta (<a href="#/dersler/klinik/25b">Lección 25b</a>).</div>
</section>

<section class="wrap blk ders-sec" id="kl34b-fibrinojen">
  <h2>El fibrinógeno cae pronto; los factores V y VIII suelen bastar</h2>
  <p class="intro">El fibrinógeno es crítico para un coágulo eficaz; en la hemorragia mayor hay que vigilarlo y reponerlo. Cae de forma marcada cuando la pérdida de sangre se repone con CH y cristaloides. Con sangre total no cambia, salvo que haya CID. ${K8('1611–1612')}</p>
  ${sekil('fibrinojen', 'Fibrinógeno a medida que aumenta la volemia sustituida', `Tres evoluciones de ejemplo, leídas de forma aproximada. La línea de sangre total y la red de fibrina son esquemáticas. ${K8('1612–1613')} El umbral del SFGH pertenece al protocolo histórico. ${K8(1610)}`)}
  <p>Antes el fibrinógeno solo se aportaba con PFC y crioprecipitado. Los estudios prospectivos en hemorragia adquirida indican que el concentrado liofilizado es la vía de reposición más eficaz; además se acumulan datos amplios de seguridad. ${K8(1611)}${hazir34c ? ' La dosis y la elección del producto están en la <a href="#/dersler/klinik/34c">Lección 34c</a>.' : ''}</p>
  <div class="tbl-wrap"><table class="tbl">
    <caption>Factores lábiles en la sangre almacenada y necesidad quirúrgica ${K8(1611)}</caption>
    <thead><tr><th></th><th>Factor V</th><th>Factor VIII</th></tr></thead>
    <tbody>
      <tr><td>21 días de almacenamiento</td><td>50% del valor normal</td><td>30% del valor normal ${K8(1611)}</td></tr>
      <tr><td>35 días de almacenamiento</td><td>≈20%</td><td>≈20% ${K8(1611)}</td></tr>
      <tr><td>Suficiente para la hemostasia quirúrgica</td><td>5–20%</td><td>30% ${K8(1611)}</td></tr>
    </tbody>
  </table></div>
  <p>La fuente da nombres de producto contradictorios para los valores de 21 días. Los CH no son una fuente fiable de factores V y VIII. Aun así, sus niveles rara vez bajan del límite necesario, incluso con transfusión masiva. Por eso es dudoso el beneficio de administrar PFC solo para reponer los factores V y VIII. ${K8(1611)}</p>
</section>

<section class="wrap blk ders-sec" id="kl34b-dik">
  <h2>CID: trombosis y hemorragia a la vez</h2>
  <p class="intro">En la coagulación intravascular diseminada se desarrolla una respuesta patológica al complejo factor tisular/factor VIIa. La hiperactividad de la vía extrínseca supera a los anticoagulantes naturales y se forma trombina dentro de los vasos. ${K8(1627)}</p>
  ${sekil('dik', 'Del desencadenante al consumo: CID en la microcirculación', `El número de moléculas y de células es esquemático. ${K8(1611)} ${K8(1627)}`)}
  <ul>
    <li><strong>Desencadenantes:</strong> traumatismo, embolia de líquido amniótico, neoplasia maligna, sepsis, transfusión incompatible. ${K8(1627)} En la mayoría de los pacientes la causa concreta no está clara. ${K8(1611)}</li>
    <li><strong>Inicio:</strong> el tejido con flujo lento, hipóxico y acidótico probablemente libera tromboplastina, de forma directa o por la vía de la proteína C. El factor de necrosis tumoral y la endotoxina activan el sistema. ${K8(1611)}</li>
    <li><strong>Consumo:</strong> se consumen los factores I, II, V y VIII y las plaquetas; la sangre ya no puede coagular. ${K8(1611)}</li>
    <li><strong>Daño de órganos:</strong> la fibrina acumulada altera la microcirculación y produce necrosis isquémica, sobre todo en el riñón. ${K8(1611)} El resultado es una disfunción multiorgánica. ${K8(1627)}</li>
    <li><strong>Fibrinólisis:</strong> el tejido dañado libera activador del plasminógeno; el sistema fibrinolítico entra en acción para degradar el exceso de fibrina. Si hay suficiente tromboplastina circulante, el resultado es una necrosis focal masiva o una activación más extensa. ${K8(1611)}</li>
  </ul>
  <p>El <strong>diagnóstico</strong> se establece combinando los datos clínicos y de laboratorio; ninguna prueba aislada es lo bastante sensible y específica. El cuadro típico es descenso de plaquetas, prolongación del TP, del TTPa y del tiempo de trombina, y aumento de la fibrina soluble y de los productos de degradación de la fibrina. En la CID crónica, las pruebas de cribado pueden permanecer relativamente normales con productos de degradación elevados. ${K8(1627)}</p>
  <p>La <strong>base del tratamiento</strong> es corregir la causa desencadenante. Los factores y las plaquetas consumidos se reponen con componentes selectivos. La heparina es controvertida; solo se recomienda si el riesgo trombótico es muy alto. El antifibrinolítico está contraindicado en general por el peligro de trombosis catastrófica. ${K8(1627)}</p>
  <div class="tbl-wrap"><table class="tbl">
    <caption>Patrón de laboratorio de los trastornos hemorrágicos en cuidados intensivos ${K8(1612)}</caption>
    <thead><tr><th>Situación</th><th>TP</th><th>TTPa</th><th>Fibrinógeno</th><th>Dímero D</th><th>Tiempo de hemorragia</th><th>Plaquetas</th></tr></thead>
    <tbody>
      <tr><td>Déficit de vitamina K o uso de antagonistas de la vitamina K</td><td>Se prolonga</td><td>Normal / se prolonga poco</td><td>Normal</td><td>–</td><td>–</td><td>– ${K8(1612)}</td></tr>
      <tr><td>Ácido acetilsalicílico, tienopiridina</td><td>–</td><td>–</td><td>–</td><td>–</td><td>Se prolonga</td><td>– ${K8(1612)}</td></tr>
      <tr><td>Insuficiencia hepática, precoz</td><td>Se prolonga</td><td>–</td><td>–</td><td>–</td><td>–</td><td>– ${K8(1612)}</td></tr>
      <tr><td>Insuficiencia hepática, terminal</td><td>Se prolonga</td><td>Se prolonga</td><td>Desciende</td><td>Aumenta</td><td>Se prolonga</td><td>Disminuyen ${K8(1612)}</td></tr>
      <tr><td>Uremia</td><td>–</td><td>–</td><td>–</td><td>–</td><td>Se prolonga</td><td>– ${K8(1612)}</td></tr>
      <tr><td>CID*</td><td>Se prolonga</td><td>Se prolonga</td><td>Desciende</td><td>Aumenta</td><td>Se prolonga</td><td>Disminuyen ${K8(1612)}</td></tr>
      <tr><td>PTT*</td><td>–</td><td>–</td><td>–</td><td>–</td><td>Se prolonga</td><td>Muy bajas ${K8(1612)}</td></tr>
      <tr><td>Hiperfibrinólisis</td><td>Se prolonga</td><td>Se prolonga</td><td>Desciende</td><td>Muy elevado</td><td>Probablemente se prolonga</td><td>– ${K8(1612)}</td></tr>
    </tbody>
  </table></div>
  <p>«–» significa que no se afecta. * En el frotis se ven hematíes fragmentados. PTT: púrpura trombótica trombocitopénica. ${K8(1612)}</p>
</section>

<section class="wrap blk ders-sec" id="kl34b-tedavi">
  <h2>Diagnóstico y tratamiento inicial en el paciente que sangra</h2>
  <p class="intro">Una hemorragia de causa conocida es más fácil de tratar, pero el diagnóstico definitivo es difícil. Primero descarte la hemorragia quirúrgica y corrija la hipotermia; después observe el patrón de las cuatro pruebas. ${K8(1611)} ${K8(1613)}</p>
  ${sekil('ilktedavi', 'Sospecha de coagulopatía: del patrón de laboratorio al primer producto', `La valoración cambia según el tipo y el lugar de la lesión, el líquido administrado, la edad y la temperatura corporal. ${K8(1613)}`)}
  <ul>
    <li><strong>Estudio convencional:</strong> recuento de plaquetas, TTPa, fibrinógeno; tamaño, firmeza y lisis del coágulo en el tubo; hemólisis en el plasma. ${K8(1611)}</li>
    <li><strong>TTPa ≥1,5 veces lo normal, resto de pruebas normales:</strong> el libro considera probable un descenso de V y VIII y cita PFC o crioprecipitado. ${K8(1611)} Esta interpretación convencional difiere de la rama de prolongación conjunta de TP y TTPa de la Figura 49.11. ${K8(1613)}</li>
    <li><strong>Fibrinógeno &lt;150 mg/dL con reposición de sangre total:</strong> no lo atribuya solo a la dilución; sugiere con fuerza CID o un síndrome similar. La trombocitopenia y la lisis del coágulo completan el cuadro. ${K8(1612)} La regla se basa en que el fibrinógeno no disminuye con sangre total. Con CH y cristaloides, el fibrinógeno baja incluso sin CID. ${K8('1612–1613')}</li>
  </ul>
</section>

<section class="wrap blk ders-sec" id="kl34b-yuk">
  <h2>Citrato, potasio y sangre fría</h2>
  <p class="intro">En la transfusión rápida vigile la carga de citrato y de potasio, y el enfriamiento. La hiperpotasemia clínica es relativamente rara. ${K8('1612–1613')}</p>
  ${sekil('potasyum', '¿Cuánto del potasio de la sangre almacenada queda en el paciente?', `El intervalo de velocidades y el número de partículas son esquemáticos. 120 mL/min es el valor que indica el libro. ${K8(1613)}`)}
  <ul>
    <li><strong>Citrato:</strong> se une al calcio ionizado; provoca hipocalcemia, arritmia e hipotensión. El Ca²⁺ ionizado puede bajar con una velocidad superior a 1 unidad cada 10 min, pero el libro no espera que a esas velocidades baje lo bastante como para causar hemorragia. ${K8(1612)}</li>
    <li><strong>Más riesgo con el citrato:</strong> niños, hiperventilación, hepatopatía, trasplante hepático. ${K8(1612)} Durante la aféresis las reacciones son más frecuentes; en un estudio aparecieron en más del 5% de los procedimientos. ${K8(1613)}</li>
    <li><strong>Potasio:</strong> en sangre de 21 días puede llegar a 19–50 mEq/L. Si se descuenta el potasio perdido con la sangre, la ganancia neta es de unos 10 mEq/L. Para una hiperpotasemia clínicamente relevante, el libro indica una velocidad ≥120 mL/min. En la disfunción renal el riesgo aumenta. ${K8(1613)}</li>
    <li><strong>Temperatura:</strong> la sangre a 4 °C puede enfriar al paciente y la hipotermia puede alterar la coagulación; evítela si es posible. ${K8(1613)}</li>
  </ul>
  <p>El manejo del citrato y de la temperatura según la velocidad se explica de forma interactiva en la <a href="#/dersler/klinik/25c">Lección 25c</a>.</p>
</section>

<section class="wrap blk ders-sec" id="kl34b-tarama">
  <h2>Antes de la cirugía: la mejor prueba es la anamnesis hemorrágica</h2>
  <p class="intro">Cribar a todos con TP y tiempo de tromboplastina parcial activada (TTPa) es caro y tiene poco valor predictivo. En el 2,5% de las personas sanas el resultado puede quedar fuera del intervalo normal. El mejor indicador de hemorragia perioperatoria es una anamnesis detallada. ${K8(1625)}</p>
  ${sekil('tarama', '¿Qué falsos negativos y falsos positivos se producen al aplicar el intervalo de referencia?', `Las curvas de distribución son esquemáticas; la cifra del 2,5% procede del libro. ${K8('1625–1626')}`)}
  <div class="cols">
    <div class="card">
      <h3>Pregunte por los siguientes antecedentes</h3>
      <ul>
        <li>Hemorragia excesiva tras una extracción dental, una cirugía, un traumatismo o un parto; necesidad de transfusión o de reintervención. Como la actividad fibrinolítica en la boca es alta, la extracción dental es una buena prueba de hemostasia. ${K8(1625)}</li>
        <li>Epistaxis que requiere taponamiento o cirugía, menorragia, hemorragia posparto. ${K8(1625)}</li>
        <li>Hemartrosis o hemorragia muscular profunda sin traumatismo. ${K8(1625)}</li>
        <li>Diagnóstico a edad temprana o antecedentes familiares: sugieren una causa hereditaria. ${K8(1625)}</li>
        <li>Ácido acetilsalicílico, AINE, ginkgo, vitamina E; enfermedad renal, hepática, tiroidea o de la médula ósea y neoplasia maligna. ${K8(1625)}</li>
      </ul>
    </div>
    <div class="card">
      <h3>¿Cuándo hacer pruebas?</h3>
      <ul>
        <li>Si la anamnesis o la exploración suscitan sospechas. ${K8(1625)}</li>
        <li>Si el riesgo hemorrágico de la cirugía es alto aunque no haya antecedentes de sangrado (p. ej., cirugía con CEC). ${K8(1625)}</li>
        <li>Si el paciente no puede aportar información suficiente sobre sus antecedentes. ${K8(1625)}</li>
      </ul>
      <p>Si se halla alguna evidencia, la causa se aclara antes de la cirugía. ${K8(1625)}</p>
    </div>
  </div>
  <p>El diagnóstico de los trastornos hereditarios y las dosis para su tratamiento están en la <a href="#/dersler/klinik/33b">Lección 33b</a>. Puntos que añade este capítulo: ${K8('1625–1626')}</p>
  <ul>
    <li><strong>Enfermedad de von Willebrand:</strong> es el trastorno hemorrágico hereditario más frecuente y afecta al 1% de la población. En los tipos 1 y 3 hay una alteración cuantitativa; en el tipo 2, con cuatro subtipos, una cualitativa. ${K8(1625)} El factor de von Willebrand (FvW) une la plaqueta a la matriz extracelular y además protege al factor VIII de la degradación. Por eso, en el tipo grave (p. ej., el tipo 3) también puede haber hemorragias serias, como hemartrosis. ${K8(1625)} Las pruebas de función plaquetaria sustituyen cada vez más al tiempo de hemorragia. Para el cribado se miden el antígeno del FvW y la actividad de unión a la plaqueta con ristocetina. Los casos leves pueden responder a la desmopresina; si hay antecedentes de sangrado importante, puede ser útil un concentrado con FvW y factor VIII. ${K8(1626)}</li>
    <li><strong>Hemofilia:</strong> en los tipos A y B, ligados al cromosoma X, hay déficit de los factores VIII y IX, respectivamente. En varones su frecuencia es de 1/5.000 y 1/30.000, respectivamente. En cerca de un tercio de los casos no hay antecedentes familiares. En un caso leve el TTPa puede ser normal; el diagnóstico se confirma con el nivel del factor. La hemofilia A leve puede tratarse con desmopresina. ${K8(1626)}</li>
    <li><strong>Aloanticuerpo de título alto contra el factor VIII:</strong> el concentrado de factor VIII no detiene la hemorragia. Las opciones son el factor VIII de origen porcino, el concentrado de complejo protrombínico (CCP) activado o no activado y el factor VIIa recombinante. ${K8(1626)}</li>
  </ul>
</section>

<section class="wrap blk ders-sec" id="kl34b-organ">
  <h2>Trastornos adquiridos: fármacos, hígado, riñón</h2>
  <p class="intro">La causa más importante de coagulopatía adquirida perioperatoria son los fármacos. ${K8(1626)} En la uremia, en cambio, el problema no está en el número de plaquetas, sino en su adhesión a la pared vascular y su agregación. ${K8(1627)}</p>
  ${sekil('uremi', '¿Por qué no se adhieren las plaquetas en la uremia?', `El perfil de flujo y el número de células son esquemáticos. ${K8(1627)}`)}
  <h3>Hemorragia urémica</h3>
  <ul>
    <li><strong>Adhesión:</strong> se altera, probablemente por el déficit de glucoproteína IIb/IIIa, que une el fibrinógeno y el FvW. ${K8(1627)}</li>
    <li><strong>Agregación:</strong> se acumula ácido guanidinosuccínico, aumenta el óxido nítrico (NO) en el endotelio y disminuye la respuesta plaquetaria. ${K8(1627)}</li>
    <li><strong>Anemia:</strong> en el flujo laminar, los hematíes empujan las plaquetas hacia la pared vascular. La corrección de la anemia y la diálisis acortan el tiempo de hemorragia. ${K8(1627)}</li>
    <li><strong>Tratamiento:</strong> crioprecipitado, rico en FvW, o desmopresina 0,3 µg/kg. Los estrógenos conjugados (0,6 mg/kg i.v., 5 días) acortan el tiempo de hemorragia, probablemente al reducir la producción de NO. ${K8(1627)}</li>
  </ul>
  <h3>Fármacos</h3>
  <p>La heparina, la warfarina, los anticoagulantes orales directos y los antiagregantes son causas conocidas. En pacientes de riesgo, los antibióticos β-lactámicos pueden alterar la agregación. Los inhibidores selectivos de la recaptación de serotonina, como la paroxetina, también pueden reducirla. El nitroprusiato, la nitroglicerina y el NO pueden disminuir la agregación y la secreción plaquetarias. Úselos con cuidado en una coagulopatía sin explicación. ${K8(1626)}</p>
  <h3>Hepatopatía: un equilibrio nuevo pero frágil</h3>
  <div class="tbl-wrap"><table class="tbl">
    <thead><tr><th>Etapa</th><th>Favorece la hemorragia</th><th>Compensa / favorece la trombosis</th></tr></thead>
    <tbody>
      <tr><td>Factores</td><td>Disminuye la síntesis de fibrinógeno y de los factores II, V, VII, IX, XI y XII; se prolonga el TP y a veces el TTPa ${K8(1626)}</td><td>También disminuyen las proteínas C y S y la antitrombina; en la hepatopatía crónica la generación de trombina sigue siendo similar a la de una persona sana ${K8(1626)}</td></tr>
      <tr><td>Plaquetas</td><td>Secuestro esplénico en la hipertensión portal; inhibición por NO y prostaciclina ${K8(1626)}</td><td>Aumenta la síntesis de FvW; disminuye ADAMTS13, que degrada los multímeros del FvW. Los multímeros acumulados aumentan la agregación ${K8(1626)}</td></tr>
      <tr><td>Fibrinólisis</td><td>Disminuye el TAFI (inhibidor de la fibrinólisis activable por trombina): hiperfibrinólisis ${K8(1626)}</td><td>Aumenta el PAI-1, que frena el t-PA y el u-PA ${K8(1626)}</td></tr>
    </tbody>
  </table></div>
  <p>En la enfermedad avanzada también disminuye el aclaramiento de las proteínas activadas de la coagulación y de la fibrinólisis. ${K8(1626)} El TP solo indica el descenso de los factores procoagulantes y no se correlaciona con el riesgo de hemorragia. El equilibrio se rompe con facilidad y el paciente puede presentar tanto hemorragias como trombosis. Por eso la decisión de transfundir y de usar antifibrinolíticos se apoya en TEG o ROTEM. ${K8('1626–1627')} El manejo clínico está en la <a href="#/dersler/klinik/13a">Lección 13a</a>.</p>
</section>

<section class="wrap blk ders-sec" id="kl34b-kpb">
  <h2>Circulación extracorpórea: el circuito altera la hemostasia por cuatro vías</h2>
  <p class="intro">Cuando la sangre se dirige a las superficies sintéticas de la circulación extracorpórea (CEC), las plaquetas disminuyen y además pierden su función. ${K8(1627)}</p>
  ${sekil('kpb', '¿Cómo cambia la plaqueta que entra en el circuito?', `El número de células y de receptores es esquemático. ${K8(1627)}`)}
  <ol>
    <li><strong>Dilución:</strong> el líquido de cebado del circuito produce hemodilución y trombocitopenia. ${K8(1627)}</li>
    <li><strong>Contacto con la superficie:</strong> las plaquetas se adhieren al circuito. Disminuyen la expresión de los receptores GpIb y GpIIb/IIIa y los gránulos α que contienen FvW. ${K8(1627)}</li>
    <li><strong>Hipotermia:</strong> suprime la producción de factores y la actividad enzimática; se enlentecen la agregación y la coagulación plasmática. ${K8(1627)}</li>
    <li><strong>Hiperfibrinólisis:</strong> puede aparecer; es la razón para usar antifibrinolíticos y reducir la pérdida intraoperatoria. ${K8(1627)}</li>
  </ol>
  <p>El momento de la profilaxis y el manejo de la heparina están en la <a href="#/dersler/klinik/04c">Lección 04c</a>; los fármacos, en <a href="#/dersler/farmakoloji/24d">Farmacología 24d</a>.</p>
</section>

<section class="wrap blk ders-sec" id="kl34b-tik">
  <h2>Coagulopatía inducida por trauma: empieza con independencia de la reanimación</h2>
  <p class="intro">La acidosis, la hipotermia y la dilución agravan la coagulopatía del trauma. La hemorragia incontrolada es una causa frecuente de muerte por traumatismo. También puede desarrollarse una coagulopatía aguda independiente de la reanimación. La coagulopatía inducida por trauma (CIT) es una alteración de la hemostasia con fibrinólisis aumentada de forma precoz. ${K8(1627)}</p>
  ${sekil('tik', '¿Qué cambia la hipoperfusión en el endotelio?', `El grosor del glucocáliz, el número de moléculas y la magnitud de los efectos son esquemáticos. ${K8('1627–1628')}`)}
  <ul>
    <li><strong>Proteína C activada (PCa):</strong> al inhibir los factores Va y VIIIa disminuye la trombina; al inhibir el PAI-1 aumenta la fibrinólisis. La actividad de la PCa aumenta con la hipoperfusión y la gravedad de la lesión. ${K8(1627)}</li>
    <li><strong>Glucocáliz endotelial:</strong> la cubierta gelatinosa que reviste el endotelio se destruye por el daño tisular, la hipoperfusión, las catecolaminas y la inflamación. Se liberan sindecán-1, ácido hialurónico, sulfato de heparán y sulfato de condroitina; es la llamada «autoheparinización». Los productos de degradación se asocian con inflamación, coagulopatía y mayor mortalidad. ${K8(1627)}</li>
    <li><strong>Plaquetas:</strong> aunque el recuento sea normal, la función puede estar alterada. ${K8(1627)} Ya antes de la reanimación la respuesta al ADP, al ácido araquidónico y al colágeno está disminuida. Una posible causa es el «agotamiento plaquetario» provocado por el ADP que se difunde desde el tejido lesionado. ${K8(1628)}</li>
    <li><strong>Coágulo propenso a la lisis:</strong> la desensibilización al ADP se asocia con la propensión del coágulo a la fibrinólisis mediada por t-PA. En el CRASH-2, la administración precoz de ácido tranexámico (ATX) redujo la mortalidad. ${K8(1628)}</li>
  </ul>
  <p>La trombomodulina, el déficit de bases y la reanimación de control de daños están en <a href="#/dersler/resus/01a">Reanimación 01a</a>; la función normal de la proteína C, en <a href="#/dersler/fizyoloji/72">Fisiología 72</a>.</p>
</section>

<section class="wrap blk ders-sec" id="kl34b-tromboz">
  <h2>Predisposición a la trombosis: un solo factor muchas veces no basta</h2>
  <p class="intro">La trombofilia es una predisposición hereditaria o adquirida a la trombosis. Lo más frecuente es que se manifieste como trombosis venosa profunda (TVP) de las extremidades inferiores. La estasis, el daño endotelial y la hipercoagulabilidad (tríada de Virchow) actúan juntos; un factor aislado con frecuencia no produce trombosis clínica. ${K8(1628)}</p>
  ${sekil('leiden', '¿Cómo se desarrolla la resistencia a la PCa en el factor V Leiden?', `Las moléculas son esquemáticas. ${K8(1628)}`)}
  <div class="tbl-wrap"><table class="tbl">
    <caption>Factores de riesgo de trombosis perioperatoria ${K8(1628)}</caption>
    <thead><tr><th>Riesgo alto</th><th>Riesgo intermedio</th></tr></thead>
    <tbody><tr>
      <td>Trombocitopenia inducida por heparina; déficit de antitrombina, de proteína C o de proteína S; síndrome antifosfolípido ${K8(1628)}</td>
      <td>Factor V Leiden; protrombina G20210A; hiperhomocisteinemia; disfibrinogenemia; estado protrombótico posoperatorio; neoplasia maligna; inmovilización ${K8(1628)}</td>
    </tr></tbody>
  </table></div>
  <ul>
    <li><strong>Frecuencia:</strong> casi el 50% de los pacientes con tromboembolia venosa tiene una predisposición hereditaria. El factor V Leiden afecta a cerca del 5% de la población blanca; la mutación de la protrombina aumenta la protrombina plasmática. Las mutaciones de antitrombina y de proteínas C y S son menos frecuentes. La penetrancia varía según el grupo sanguíneo, el sexo y otros factores. ${K8(1628)}</li>
    <li><strong>Desencadenantes:</strong> anticonceptivo oral, embarazo, inmovilidad, infección, cirugía, traumatismo, obesidad, neoplasia maligna. ${K8(1628)}</li>
    <li><strong>Cribado:</strong> el cribado indiscriminado de pacientes asintomáticos no es útil. Los antecedentes personales y familiares de trombosis y los fármacos aportan más información. ${K8(1628)}</li>
    <li><strong>Anticoagulación:</strong> si no hay desencadenante, antecedentes ni una prueba sospechosa, el riesgo de la profilaxis prolongada supera su beneficio. Tras una complicación trombótica suele ser de por vida. ${K8(1628)}</li>
  </ul>
  <p>El <strong>síndrome antifosfolípido (SAF)</strong> es una enfermedad autoinmune con trombosis venosa o arterial y pérdidas gestacionales repetidas; aparece solo o con lupus o artritis reumatoide. Se asocia con el 10% de las TVP y con el 6% de la morbilidad gestacional. El anticoagulante lúpico, los anticuerpos anticardiolipina o los anti-β₂-glucoproteína I son positivos. ${K8(1628)}</p>
  <p>Los anticuerpos dirigidos contra proteínas que se unen a fosfolípidos interactúan con el fosfolípido de la prueba. El TTPa puede prolongarse ligeramente, pero aumenta el riesgo de trombosis, no de hemorragia. Sospeche este síndrome ante una prolongación aislada del TTPa antes de la cirugía. El paciente que ha tenido una trombosis suele recibir anticoagulante de por vida. ${K8(1628)} Su relación con el lupus está en la <a href="#/dersler/klinik/33a">Lección 33a</a>.</p>
</section>

<section class="wrap blk ders-sec" id="kl34b-hit">
  <h2>Trombocitopenia inducida por heparina: recuento plaquetario bajo, alto riesgo de trombosis</h2>
  <p class="intro">La trombocitopenia inducida por heparina (TIH) es una reacción farmacológica autoinmune. El libro da una frecuencia general del 5%. ${K8(1628)} El riesgo varía según el grupo de pacientes y el tipo de heparina. ${K8(1629)} Se diferencia de otras trombocitopenias farmacológicas en que activa las plaquetas y produce trombosis venosa y arterial. La trombocitopenia suele ser de leve a moderada. ${K8(1628)}</p>
  ${sekil('hit', 'Heparina–factor plaquetario 4 (PF4)–IgG: del anticuerpo al coágulo', `Las estructuras son esquemáticas. ${K8('1628–1629')}`)}
  <div class="tbl-wrap"><table class="tbl">
    <caption>Riesgo en la TIH ${K8(1629)}</caption>
    <tbody>
      <tr><td>Sexo femenino</td><td>OR 2,37 (IC 95% 1,37–4,09) ${K8(1629)}</td></tr>
      <tr><td>Paciente quirúrgico (frente al paciente de medicina interna)</td><td>OR 3,25 (IC 95% 1,98–5,35) ${K8(1629)}</td></tr>
      <tr><td>Heparina no fraccionada / heparina de bajo peso molecular</td><td>Riesgo absoluto 2,6% / 0,2% ${K8(1629)}</td></tr>
      <tr><td>CEC</td><td>Anticuerpo anti-PF4 hasta en el 50%; la frecuencia de TIH es similar a la de otras cirugías ${K8(1629)}</td></tr>
      <tr><td>Trombosis cuando se desarrolla TIH</td><td>Riesgo absoluto 30–75% ${K8(1629)}</td></tr>
    </tbody>
  </table></div>
  <ul>
    <li><strong>¿Cuándo pensar en ella?</strong> Ante una trombosis o un descenso de las plaquetas ≥50% durante o después de la heparina. El cuadro puede aparecer en los días 5–14; en quienes ya recibieron heparina, puede empezar en el plazo de 1 día. ${K8(1629)}</li>
    <li><strong>Confirmación:</strong> la TIH es un diagnóstico clínico, que se confirma con la prueba de anticuerpos. El ELISA es sensible. La prueba de liberación de serotonina (SRA) muestra la activación plaquetaria dependiente de heparina. Si el ELISA es positivo y la SRA negativa, es probable que el paciente no tenga TIH. ${K8(1629)}</li>
    <li><strong>Suspenda la heparina de inmediato:</strong> tanto la no fraccionada como la de bajo peso molecular, incluidos los catéteres heparinizados y el líquido de lavado. ${K8(1629)}</li>
    <li><strong>Inicie un anticoagulante distinto de la heparina:</strong> el libro describe los inhibidores directos de la trombina (bivalirudina, argatrobán, lepirudina) y su uso hasta el INR objetivo en el paso a warfarina. Señala que los anticoagulantes orales directos están en fase de investigación. ${K8(1629)}</li>
    <li><strong>La warfarina sola está contraindicada:</strong> al principio disminuyen las proteínas C y S y aumenta la tendencia a coagular. ${K8(1629)}</li>
    <li><strong>Transfusión de plaquetas:</strong> el libro la limita a la coincidencia de trombocitopenia profunda (&lt;20 × 10⁹/L) y hemorragia. ${K8(1629)}</li>
    <li><strong>Después:</strong> los complejos suelen eliminarse en 3 meses. La heparina no fraccionada no se vuelve a dar si es posible; cuando se confirma la ausencia de complejos, se ha descrito un uso perioperatorio restringido. Si el título de anticuerpos es alto, se valora la plasmaféresis con el hematólogo. En la CEC, la bivalirudina es una opción. ${K8(1629)}</li>
  </ul>
  <div class="note plain"><b>Nota del Atlas.</b> La comparación de sensibilidad del libro es engañosa: la SRA muestra de forma específica los anticuerpos que activan las plaquetas. La autorización de la lepirudina en la UE se ha retirado; en pacientes adecuados, los anticoagulantes orales directos son una opción, y la warfarina no se inicia antes de que se recupere el recuento de plaquetas.</div>
  <p>La puntuación 4T para la probabilidad clínica está en la <a href="#/dersler/klinik/33b">Lección 33b</a>; la farmacología de la heparina, en <a href="#/dersler/farmakoloji/24b">Farmacología 24b</a>.</p>
</section>

<section class="wrap blk ders-sec" id="kl34b-p1">
  <h2>Part I · Práctica MTF (preguntas de verdadero o falso con varias afirmaciones)</h2>
  <p class="intro">Tres preguntas sobre transfusión masiva, CID y coagulopatía del trauma, trombosis y TIH. Valore cada afirmación por separado.</p>
  <div data-viz="mtf" data-q="kl34b-1"></div>
  <div data-viz="mtf" data-q="kl34b-2"></div>
  <div data-viz="mtf" data-q="kl34b-3"></div>
</section>

<section class="wrap blk ders-sec" id="kl34b-p2">
  <h2>Part II · SOE 3 · Anestesia clínica</h2>
  <div class="card soe-soru">
    <h3>Pregunta inicial</h3>
    <p>Tras un traumatismo, un paciente hipotérmico, cuya presión arterial sigue por debajo de 90 mmHg a pesar de dos unidades de CH, presenta sangrado en sábana en el campo quirúrgico y rezuma sangre por los puntos de acceso vascular. ¿Cómo actuaría según el algoritmo del SFGH y el esquema de tratamiento inicial que recoge el libro? ${K8("1609–1610")} ${K8(1613)}</p>
  </div>
  <h3>Esquema de respuesta</h3>
  <ol class="iskelet">
    <li><strong>Inicie el protocolo:</strong> tras 2 unidades de CH, la presión arterial sigue por debajo de 90 mmHg; se cumple el criterio de transfusión masiva. Se vigilan Hto, TP, TTPa, fibrinógeno y plaquetas. ${K8(1610)}</li>
    <li><strong>Corrija la causa quirúrgica y la temperatura:</strong> el sangrado en sábana sugiere coagulopatía, pero primero se resuelve la falta de hemostasia quirúrgica y se trata la hipotermia. ${K8(1613)}</li>
    <li><strong>Enumere el diagnóstico diferencial:</strong> trombocitopenia dilucional, déficit de factor V/VIII, síndrome similar a la CID, reacción transfusional. ${K8(1609)} En este paciente también se considera una CIT independiente de la reanimación. ${K8(1627)}</li>
    <li><strong>Tome muestras:</strong> TP, TTPa, fibrinógeno, plaquetas; TEG o ROTEM si están disponibles. ${K8(1611)} ${K8(1613)}</li>
    <li><strong>Administre productos según el patrón:</strong> PFC si solo están prolongados TP y TTPa; si las plaquetas están bajas o se sospecha disfunción, 5–10 unidades de plaquetas y, si hace falta, desmopresina; si el fibrinógeno y las plaquetas están bajos y TP y TTPa prolongados, crioprecipitado y plaquetas. ${K8(1613)} Mientras continúe la pérdida, se vigilan los umbrales de transfusión. ${K8(1610)}</li>
    <li><strong>Considere la fibrinólisis:</strong> la administración precoz de ATX ha reducido la mortalidad en el trauma. ${K8(1628)} En cambio, en una CID establecida el antifibrinolítico está contraindicado en general. ${K8(1627)}</li>
    <li><strong>Vigile la carga transfusional:</strong> calcio ionizado, potasio, temperatura corporal. ${K8('1612–1613')}</li>
  </ol>
  <div class="note"><b>Dibuje/Explique.</b> En el centro escriba «hipoperfusión + daño tisular». En una rama dibuje cómo la PCa inhibe Va/VIIIa y el PAI-1, y en la otra la destrucción del glucocáliz y la autoheparinización; muestre en la rama de la PCa la disminución de trombina y el aumento de la fibrinólisis. Por fuera añada acidosis, hipotermia y dilución. ${K8(1627)}</div>
  <div class="note plain"><b>Posibles preguntas adicionales.</b> (1) Fibrinógeno por debajo de 150 mg/dL: ¿dilución o CID? ${K8('1612–1613')} (2) Después de la CEC, ¿por qué sangra el paciente aunque el recuento de plaquetas sea suficiente? ${K8(1627)} (3) Un paciente desarrolló trombocitopenia y TVP 5–14 días después de empezar la heparina y recibe lavado con heparina. ¿Qué hace? ${K8(1629)}</div>
</section>

<section class="wrap blk ders-sec" id="kl34b-ozet">
  <h2>Resumen</h2>
  <ul class="ozet">
    <li>Tan decisiva como la dilución es la duración de la hipotensión; el paciente con una reanimación precoz y suficiente puede tolerar varias unidades. ${K8(1609)}</li>
    <li>Algoritmo del SFGH: si la presión arterial es &lt;70 mmHg, 2 unidades de CH del grupo O; después, si es &lt;90 mmHg, protocolo; en la coagulopatía, 4 unidades de PFC y 6 concentrados de plaquetas. ${K8(1610)}</li>
    <li>Con plaquetas por debajo de 75 × 10⁹/L aumenta el riesgo de hemorragia dilucional, pero la decisión se basa en la clínica, no la cifra. ${K8('1610–1611')}</li>
    <li>En la reanimación con CH y cristaloides el fibrinógeno cae de forma marcada; V y VIII rara vez bajan del límite quirúrgico. ${K8('1611–1613')}</li>
    <li>En la CID, corrija el desencadenante y reponga lo consumido; el antifibrinolítico está contraindicado en general. ${K8(1627)}</li>
    <li>El núcleo de la CIT son la PCa, la destrucción del glucocáliz y la disfunción plaquetaria. ${K8('1627–1628')}</li>
    <li>En la CEC pueden coincidir dilución, contacto con la superficie, hipotermia e hiperfibrinólisis. ${K8(1627)}</li>
    <li>En la TIH, suspenda toda la heparina e inicie un anticoagulante distinto; no dé warfarina sola. ${K8(1629)}</li>
  </ul>
  <div data-viz="tamam" data-modul="klinik" data-bolum="34b"></div>
  <nav class="ders-gec" aria-label="Entre lecciones">
    <a href="#/dersler/klinik/34a">← Gestión de la sangre del paciente (PBM): umbrales de transfusión restrictivos, estrategias de componentes y conservación de sangre autóloga (HNA, recuperación celular)</a>
    ${hazir34c ? '<a href="#/dersler/klinik/34c">Siguiente: pruebas viscoelásticas de coagulación (algoritmo TEG/ROTEM), ATX, concentrados de factores y reversión urgente de la anticoagulación →</a>' : '<a href="#/dersler/klinik">Lecciones de anestesia clínica →</a>'}
  </nav>
</section>`
  };

  const soru = (no, kok, kaynak, onermeler) => ({ no, kok, kaynak, kagit: 'Paper B · Anestesia clínica', onermeler });

  VERI.sorular['kl34b-1'] = soru(1,
    '¿Cuáles de las siguientes afirmaciones sobre la transfusión masiva y la coagulopatía asociada son verdaderas?',
    'K8 C1 B49 · Transfusión masiva',
    [
      { t: 'En la transfusión masiva, el recuento de plaquetas medido resulta menor que el calculado con el modelo de dilución.', d: false, n: 'Falso. El recuento medido es mayor que el calculado; el bazo y la médula ósea pueden liberar plaquetas a la circulación [[K8 C1 s. 1610–1611]].' },
      { t: 'Cuando la pérdida de sangre se repone con concentrado de hematíes y cristaloides, el fibrinógeno cae de forma marcada aunque no haya CID.', d: true, n: 'Verdadero. Con sangre total, en cambio, el fibrinógeno no cambia si no hay CID [[K8 C1 s. 1612–1613]].' },
      { t: 'Para una hemostasia quirúrgica adecuada, el nivel de factor V debe alcanzar al menos el 50% del valor normal.', d: false, n: 'Falso. Bastan un 5–20% para el factor V y un 30% para el factor VIII [[K8 C1 s. 1611]].' },
      { t: 'En el algoritmo del San Francisco General Hospital, que la presión arterial siga por debajo de 90 mmHg tras 2 unidades de hematíes es uno de los criterios para iniciar el protocolo.', d: true, n: 'Verdadero. El otro criterio es que la pérdida de sangre alcance la volemia [[K8 C1 s. 1610]].' },
      { t: 'Miller indica una velocidad de al menos 120 mL/min para una hiperpotasemia clínicamente relevante con sangre de banco.', d: true, n: 'Verdadero. La velocidad indicada es ≥120 mL/min. Si se descuenta el potasio perdido con la sangre, la ganancia neta es de unos 10 mEq/L [[K8 C1 s. 1613]].' }
    ]);

  VERI.sorular['kl34b-2'] = soru(2,
    '¿Cuáles de las siguientes afirmaciones sobre la CID, el trauma y la coagulopatía de la circulación extracorpórea son verdaderas?',
    'K8 C1 B49–B50 · CID, CIT y CEC',
    [
      { t: 'En el trauma, la proteína C activada inhibe también el PAI-1, además de los factores Va y VIIIa.', d: true, n: 'Verdadero. Disminuye la generación de trombina y aumenta la fibrinólisis [[K8 C1 s. 1627]].' },
      { t: 'En la CID establecida se recomienda de forma rutinaria el tratamiento antifibrinolítico.', d: false, n: 'Falso. Está contraindicado en general por las complicaciones trombóticas catastróficas [[K8 C1 s. 1627]].' },
      { t: 'En la coagulopatía inducida por trauma, si el recuento de plaquetas es normal, la función plaquetaria también lo es.', d: false, n: 'Falso. Con un recuento normal puede estar disminuida la respuesta al ADP, al ácido araquidónico y al colágeno [[K8 C1 s. 1627–1628]].' },
      { t: 'La circulación extracorpórea aumenta la expresión de GpIb y GpIIb/IIIa en la superficie plaquetaria.', d: false, n: 'Falso. La expresión de estos receptores se suprime y también disminuye el número de gránulos α [[K8 C1 s. 1627]].' },
      { t: 'Los proteoglucanos liberados por la destrucción del glucocáliz endotelial conducen a la autoheparinización.', d: true, n: 'Verdadero. El glucocáliz tiene propiedades anticoagulantes; sus fragmentos liberados contribuyen a la coagulopatía del trauma [[K8 C1 s. 1627]].' }
    ]);

  VERI.sorular['kl34b-3'] = soru(3,
    '¿Cuáles de las siguientes afirmaciones sobre la valoración de la hemorragia, la tendencia trombótica y la trombocitopenia inducida por heparina (TIH) son verdaderas?',
    'K8 C1 B50 · Trastornos de la hemostasia',
    [
      { t: 'En la hemofilia A leve, la enfermedad de von Willebrand y el déficit de factor XIII, las pruebas estándar de coagulación pueden ser normales.', d: true, n: 'Verdadero. Por eso los antecedentes de sangrado son el mejor indicador de hemorragia perioperatoria [[K8 C1 s. 1625]].' },
      { t: 'En el factor V Leiden, la mutación confiere resistencia a la degradación del factor Va por la proteína C activada.', d: true, n: 'Verdadero. El estado protrombótico afecta a cerca del 5% de la población blanca [[K8 C1 s. 1628]].' },
      { t: 'Al diagnosticarse la TIH, tras suspender la heparina se inicia la anticoagulación con warfarina sola.', d: false, n: 'Falso. Al principio disminuye la síntesis de proteínas C y S y aumenta la tendencia a coagular; la warfarina sola está contraindicada [[K8 C1 s. 1629]].' },
      { t: 'En el síndrome antifosfolípido el TTPa puede prolongarse y, sin embargo, aumenta el riesgo de trombosis, no de hemorragia.', d: true, n: 'Verdadero. El anticuerpo interactúa con el fosfolípido usado en la prueba [[K8 C1 s. 1628]].' },
      { t: 'En la disfunción plaquetaria urémica, la desmopresina actúa aumentando la liberación de FvW desde el endotelio.', d: true, n: 'Verdadero. La dosis es de 0,3 µg/kg; el crioprecipitado rico en FvW es la otra opción [[K8 C1 s. 1627]].' }
    ]);
})();
