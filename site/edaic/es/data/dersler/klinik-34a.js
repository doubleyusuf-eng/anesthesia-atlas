VERI.sorular = VERI.sorular || {};
(function () {
  'use strict';

  const K8 = (s) => `[[K8 C1 s. ${s}]]`;
  const sekil = (id, baslik, cap, foot = '') =>
    `<div class="viz"><div class="viz-head"><h3>${baslik}</h3></div><div data-viz="kl34a_${id}"></div><p class="viz-cap" aria-live="polite">${cap}</p>${foot ? `<p class="viz-foot">${foot}</p>` : ''}</div>`;

  const NAV = [
    ['anemi', 'Anemia preoperatoria'],
    ['es', 'Unidad de hematíes'],
    ['esik', 'Umbral de transfusión'],
    ['kayip', 'Siguiente unidad'],
    ['trombosit', 'Plaquetas'],
    ['plazma', 'PFC y crioprecipitado'],
    ['oran', 'Proporciones de componentes'],
    ['hboc', 'Transportadores sintéticos'],
    ['otolog', 'Donación autóloga y HNA'],
    ['kurtarma', 'Recuperación celular'],
    ['p1', 'Part I'],
    ['p2', 'Part II'],
    ['ozet', 'Resumen']
  ];

  SAYFALAR['dersler/klinik/34a'] = {
    grup: 'dersler',
    eyebrow: 'Clínica · Capítulo 34 · Lección 34a · suplemento de Miller',
    baslik: 'Gestión de la sangre del paciente (PBM): umbrales restrictivos de transfusión, estrategias por componentes y ahorro de sangre autóloga (HNA, recuperación celular)',
    lede: `¿Transfundiría con una hemoglobina de 7,8 g/dL? La respuesta no depende solo de este número, sino del estado del paciente, de la hemorragia en curso y de cuánta sangre propia pueda conservar. ${K8(1595)} ${K8(1598)}`,
    html: `
<nav class="wrap ders-nav" aria-label="En esta lección">${NAV.map(([id, ad], i) => `<button type="button" data-scroll="kl34a-${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="kl34a-anemi">
  <h2>La gestión de la sangre empieza semanas antes de la cirugía</h2>
  <p class="intro">La gestión de la sangre del paciente (GSP; <em>patient blood management</em>, PBM) busca reducir las transfusiones y, si es posible, evitarlas. ${K8(1595)} Planifique los tres pasos de forma conjunta. Corrija la anemia preoperatoria, conserve la sangre durante la cirugía y valore el umbral restrictivo en el paciente estable. ${K8('1597–1598')} Para los conocimientos básicos, consulte las lecciones de <a href="#/dersler/fizyoloji/72">hemostasia</a>, <a href="#/dersler/fizyoloji/73">transfusión</a> y <a href="#/dersler/fizyoloji/74">anemia</a>.</p>
  ${sekil('anemi', '¿Qué opciones hay según el tiempo que falta para la cirugía?', `Cambie el plazo: un plazo de 3–8 semanas permite administrar hierro. ${K8(1597)}`, `La médula ósea y la barra de Hb son esquemáticas; los plazos y los límites de anemia proceden del libro. ${K8(1597)}`)}
  <ul>
    <li><b>Definición:</b> Hb &lt;12 g/dL en la mujer y &lt;13 g/dL en el varón. ${K8(1597)}</li>
    <li><b>Importancia:</b> Está presente hasta en el 40% de los pacientes de cirugía mayor. ${K8(1597)} Es un factor de riesgo independiente de mortalidad perioperatoria y de lesión renal aguda posoperatoria. ${K8(1597)}</li>
    <li><b>¿Cuándo se mide?</b> Si se espera una pérdida superior a 500 mL, lo ideal es medir la Hb 3–8 semanas antes. ${K8(1597)} Así queda tiempo para el tratamiento con hierro y para corregir las carencias nutricionales. ${K8(1597)}</li>
  </ul>
  <div class="cols">
    <div class="card">
      <h3>Hierro</h3>
      <p>En un estudio de cirugía abdominal recogido en K8, el hierro intravenoso elevó la Hb, redujo la transfusión y acortó el ingreso. ${K8(1597)} Si se mantiene el tiempo suficiente y se tolera, el tratamiento oral también puede corregir la anemia tan bien como el intravenoso. ${K8(1597)}</p>
    </div>
    <div class="card">
      <h3>Agentes estimulantes de la eritropoyesis (AEE)</h3>
      <p>Agentes como la darbepoetina alfa estimulan los precursores eritroides de la médula ósea. ${K8(1597)} Se usan con frecuencia en la enfermedad renal terminal y en los pacientes anémicos que reciben quimioterapia. ${K8(1597)} La evidencia sobre su beneficio y seguridad perioperatorios es, en cambio, contradictoria. ${K8(1597)}</p>
      <p>Una dosis única de eritropoyetina 2 días antes de la cirugía cardiaca redujo la transfusión en pacientes anémicos. ${K8(1597)} El estudio tiene poca potencia; persiste la preocupación por la hipertensión y la trombosis. ${K8(1597)}</p>
    </div>
    <div class="card">
      <h3>Transfusión profiláctica de hematíes</h3>
      <p>Se ha propuesto administrar hematíes antes de la cirugía cuando falta tiempo, pero ha generado controversia. ${K8(1597)} Los datos retrospectivos no muestran beneficio ni siquiera en la anemia grave. ${K8(1597)} En algunos pacientes, esta transfusión puede ser un predictor independiente de complicaciones. ${K8(1597)}</p>
    </div>
  </div>
  <div class="note plain"><b>Nota del Atlas.</b> El libro menciona el estudio PREVENTT como un ensayo en curso. ${K8(1597)} En los resultados publicados en 2020, el hierro intravenoso antes de una cirugía abdominal mayor no redujo el desenlace combinado de transfusión o muerte.</div>
</section>

<section class="wrap blk ders-sec" id="kl34a-es">
  <h2>¿Qué hay dentro de la unidad de hematíes y junto a ella?</h2>
  <p class="intro">El concentrado de hematíes (CH) transporta la misma cantidad de Hb que la sangre total, pero la mayor parte del plasma se ha retirado; el hematocrito (Hto) es de alrededor del 60%. ${K8(1594)} Salvo en la hemorragia grave, el CH basta para la mayoría de las indicaciones; el plasma y los demás componentes quedan para otros pacientes. ${K8(1594)} La sangre total no está disponible o solo se obtiene en centros de trauma o mediante acuerdos especiales. ${K8(1594)} La preparación de los productos y las pruebas de compatibilidad están en la <a href="#/dersler/klinik/25b">Lección 25b</a>.</p>
  ${sekil('tasiyici', '¿Qué ocurrió en el experimento de mezcla de K8?', `Elija el líquido y la temperatura: en un medio hipotónico el hematíe se hincha y acaba por romperse. ${K8(1595)}`, `Los grados de hemólisis corresponden a los 30 min de una mezcla 1:1; el dibujo de la célula es esquemático. Este experimento no es un protocolo de administración por la misma vía. ${K8(1595)}`)}
  <p>El líquido transportador facilita la infusión, pero lo decisivo es si es hipotónico respecto al plasma. ${K8('1594–1595')} En la Tabla 49.6, los líquidos usados en las mezclas sin hemólisis ni coágulos a ninguna de las dos temperaturas son suero salino al 0,9%, dextrosa al 5% en suero salino al 0,45% o al 0,9%, y Normosol-R de pH 7,4. ${K8(1595)}</p>
  <p>K8 no recomienda el lactato de Ringer como transportador, porque el calcio puede acelerar la coagulación. ${K8(1594)} Algunos estudios experimentales, en cambio, lo han encontrado tan aceptable como el suero salino. ${K8(1594)}</p>
  <div class="tbl-wrap"><table class="tbl"><caption>Composición medida de los concentrados de hematíes ${K8(1595)}</caption>
    <thead><tr><th scope="col">Hto</th><th scope="col">pH</th><th scope="col">pCO₂</th><th scope="col">HCO₃⁻</th><th scope="col">Na⁺</th><th scope="col">K⁺</th><th scope="col">Glucosa</th><th scope="col">Ácido láctico</th></tr></thead>
    <tbody><tr><td>57%</td><td>6,79</td><td>79 mmHg</td><td>11 mmol/L</td><td>126 mmol/L</td><td>20,5 mmol/L</td><td>24 mmol/L</td><td>9,4 mmol/L</td></tr></tbody></table></div>
  <p>Las consecuencias de la carga de ácido, potasio y citrato en la transfusión rápida se tratan en la <a href="#/dersler/klinik/25c">Lección 25c</a>.</p>
</section>

<section class="wrap blk ders-sec" id="kl34a-esik">
  <h2>¿Con qué hemoglobina se transfunde?</h2>
  <p class="intro">Los hematíes se administran para aumentar la capacidad de transporte de oxígeno. ${K8(1595)} Sin anemia relevante, el déficit de volumen no es una indicación de transfusión de hematíes, porque puede cubrirse con líquidos como los cristaloides. ${K8(1595)}</p>
  ${sekil('esik', 'Regla de hemoglobina: ¿dónde divergen los umbrales?', `Desplace la Hb: por debajo de 6 la transfusión está indicada casi siempre; por encima de 10, rara vez. ${K8(1598)}`, `La regla por sí sola no decide; las características del paciente cambian el significado del mismo valor. ${K8(1598)}`)}
  <div class="cols">
    <div class="card">
      <h3>Restrictiva y liberal</h3>
      <p>En la estrategia restrictiva el umbral es de 7–8 g/dL o menos; en la liberal, de 9–10 g/dL o más. ${K8(1597)} K8 cita el ensayo FOCUS, en cirugía de fractura de cadera, en el contexto de esta comparación. ${K8(1597)} En la mayoría de los ensayos aleatorizados evaluados en el libro, el enfoque liberal no aportó beneficio. ${K8(1597)} Si no hay beneficio, se elige la vía restrictiva, con menos reacciones transfusionales previsibles. ${K8(1597)}</p>
    </div>
    <div class="card">
      <h3>Paciente de alto riesgo</h3>
      <p>Tampoco en los estudios de cirugía cardiaca de alto riesgo y de shock séptico se ha demostrado la superioridad del umbral liberal. ${K8(1597)} Según un metanálisis, las estrategias transfusionales restrictivas podrían reducir las infecciones asociadas a la atención sanitaria. ${K8(1597)} En cuidados intensivos se ha propuesto que la transfusión se relaciona con la neumonía asociada a la ventilación mecánica y con la infección hospitalaria, pero los factores de confusión son numerosos. ${K8(1597)}</p>
    </div>
  </div>
  <h3>Las cinco recomendaciones de la ASA 2015</h3>
  <ol>
    <li>La transfusión rara vez está indicada con Hb &gt;10 g/dL y casi siempre lo está con Hb &lt;6 g/dL; en la anemia aguda esto es aún más claro. ${K8(1598)}</li>
    <li>Para reducir la transfusión y sus daños se usa una estrategia restrictiva (Hb &lt;8 g/dL). ${K8(1598)}</li>
    <li>Se siguen protocolos y algoritmos multimodales que incluyan pruebas en el punto de atención. ${K8(1598)}</li>
    <li>No se recomienda aplicar a todos un único umbral de Hb para transfundir sin tener en cuenta los factores fisiológicos y quirúrgicos. ${K8(1598)}</li>
    <li>Cuando proceda, pueden ser útiles la recuperación de sangre, la hemodilución normovolémica aguda, la hipotensión deliberada y la reducción farmacológica de la pérdida sanguínea. ${K8(1598)}</li>
  </ol>
  <h3>Lo que el número no dice</h3>
  <ul>
    <li>El consenso del NIH de 1988 consideró que rara vez se requiere transfusión por encima de 10 g/dL en el paciente sano y que con frecuencia se requiere por debajo de 7 g/dL en la anemia aguda. ${K8(1595)} El paciente con anemia crónica (p. ej., insuficiencia renal) puede tolerar valores inferiores a 6–7 g/dL. ${K8(1595)}</li>
    <li>En la anemia normovolémica, el aumento del gasto cardiaco solo incrementa de forma limitada el aporte de oxígeno. ${K8(1595)} Con Hb de 5,9 g/dL se halló que el aporte y el consumo de oxígeno esplácnico y preportal eran insuficientes. ${K8(1595)}</li>
    <li>Al comienzo de una hemorragia aguda, la Hb solo desciende ligeramente, porque el volumen aún no se ha repuesto y la sangre no se ha diluido. ${K8(1598)}</li>
    <li>Se han probado como indicadores el aumento del consumo de oxígeno al incrementar su contenido y la tasa de extracción de oxígeno. ${K8(1595)} La tasa de extracción exige monitorización invasiva y no ha modificado de forma clara los resultados. ${K8(1595)} No existe una única medida que prediga de forma consistente qué paciente se beneficiará. ${K8(1595)}</li>
    <li>La decisión final se basa en el estado cardiovascular, la edad, la pérdida prevista, la oxigenación arterial, la presión venosa mixta de oxígeno, el gasto cardiaco y el volumen sanguíneo. ${K8(1595)}</li>
  </ul>
  <p>K8 propone distinguir los umbrales del joven sano de los del anciano con enfermedad cardiovascular grave. ${K8('1597–1598')} Cuando se publicó el libro, este enfoque no se había demostrado con un ensayo aleatorizado prospectivo. ${K8('1597–1598')} Además, el debate restrictivo–liberal se refiere a la <em>primera</em> unidad del paciente estable que no sangra. ${K8(1598)} El paciente con hemorragia activa, sobre todo con enfermedad cardiovascular, probablemente deba manejarse de forma más liberal. ${K8(1598)}</p>
  <div class="note plain"><b>Nota del Atlas.</b> El libro define en general umbrales de 7–8 g/dL o menos. ${K8(1597)} Según la AABB 2023, en el adulto hospitalizado hemodinámicamente estable se considera la transfusión con Hb &lt;7 g/dL (puede elegirse 7,5 g/dL en cirugía cardiaca y 8 g/dL en cirugía ortopédica o con enfermedad cardiovascular conocida).</div>
</section>

<section class="wrap blk ders-sec" id="kl34a-kayip">
  <h2>Reevalúe antes de la siguiente unidad</h2>
  <p class="intro">Cuando termina la primera unidad, la segunda no queda indicada de forma automática. ${K8(1595)} Se reevalúa al paciente con cinco datos: las constantes vitales y su evolución, la pérdida sanguínea medida y esperada, el volumen de líquidos administrado, la Hb y las inquietudes del cirujano. ${K8('1595–1596')}</p>
  ${sekil('kayip', '¿Cómo cambia el paciente al aumentar el porcentaje de pérdida sanguínea?', `Aumente la pérdida: en las clases III y IV del Colegio Americano de Cirujanos la presión arterial cae y puede añadirse sangre al cristaloide. ${K8(1596)}`, `El llenado vascular y el monitor son esquemáticos. El cálculo de volumen supone un volumen sanguíneo de 5 L. Los límites comunes del 15% y del 30% se asignan a las clases I y II, respectivamente. ${K8(1596)}`)}
  <div class="tbl-wrap"><table class="tbl"><caption>Clasificación de la hemorragia aguda (Colegio Americano de Cirujanos) ${K8(1596)}</caption>
    <thead><tr><th scope="col">Hallazgo</th><th scope="col">Clase I</th><th scope="col">Clase II</th><th scope="col">Clase III</th><th scope="col">Clase IV</th></tr></thead>
    <tbody>
      <tr><th scope="row">Pérdida (mL)</th><td>750</td><td>750–1500</td><td>1500–2000</td><td>≥2000</td></tr>
      <tr><th scope="row">Volumen sanguíneo (%)</th><td>15</td><td>15–30</td><td>30–40</td><td>≥40</td></tr>
      <tr><th scope="row">Pulso (lpm)</th><td>100</td><td>100</td><td>120</td><td>≥140</td></tr>
      <tr><th scope="row">Presión arterial</th><td>Normal</td><td>Normal</td><td>Disminuida</td><td>Disminuida</td></tr>
      <tr><th scope="row">Presión de pulso</th><td>Normal o aumentada</td><td>Disminuida</td><td>Disminuida</td><td>Disminuida</td></tr>
      <tr><th scope="row">Prueba de relleno capilar</th><td>Normal</td><td>Positivo</td><td>Positivo</td><td>Positivo</td></tr>
      <tr><th scope="row">Respiración (resp/min)</th><td>14–20</td><td>20–30</td><td>30–40</td><td>35</td></tr>
      <tr><th scope="row">Diuresis (mL/h)</th><td>30</td><td>20–30</td><td>5–10</td><td>Insignificante</td></tr>
      <tr><th scope="row">Estado mental</th><td>Algo ansioso</td><td>Ligeramente ansioso</td><td>Ansioso, confuso</td><td>Confuso, letárgico</td></tr>
      <tr><th scope="row">Líquidos (regla 3:1)</th><td>Cristaloide</td><td>Cristaloide</td><td>Cristaloide ± sangre</td><td>Cristaloide ± sangre</td></tr>
    </tbody></table></div>
  <p>En la edición impresa, algunos valores únicos (100, 120, 30, 35) no llevan signo de comparación. ${K8(1596)} Estas cifras no pueden interpretarse como umbrales clínicos exactos. ${K8(1596)} El uso de la clasificación en el trauma se trata en <a href="#/dersler/resus/01a">Reanimación 01a</a>.</p>
  <h3>La pérdida no se mide a ojo</h3>
  <p>El método estándar combina la observación con la diferencia de peso entre las gasas secas y las empapadas de sangre. ${K8(1596)} En la cirugía de columna, los anestesiólogos sobrestimaron la pérdida hasta en un 40%. ${K8(1596)} Los escáneres ópticos dan valores inferiores al cálculo gravimétrico; no existe un patrón de referencia. ${K8(1596)}</p>
  <p>La estimación previa a la incisión, en cambio, puede errar en sentido contrario. ${K8(1596)} En el 10% de las cirugías medianas y mayores, los cirujanos y anestesiólogos subestimaron una pérdida superior a 500 mL. ${K8(1596)} Esto puede dar lugar a una preparación insuficiente de los accesos vasculares y los líquidos. ${K8(1596)} En el enfoque de la Organización Mundial de la Salud, la posibilidad de una hemorragia importante se considera antes de la inducción. ${K8(1596)}</p>
  ${sekil('sphb', 'Monitorización continua de la hemoglobina: ¿se fija en el número o en la tendencia?', `Si la SpHb baja deprisa de 11 a 9,5 g/dL, busque la causa aunque el número por sí solo parezca aceptable. ${K8(1597)}`, `La curva, la frecuencia de error y la banda de ±1,5 g/dL son un ejemplo. ${K8(1596)} La concordancia de 1,0–1,5 g/dL notificada no es un límite de error exacto. ${K8(1596)}`)}
  <div class="cols">
    <div class="card">
      <h3>SpHb (en el dedo, continua)</h3>
      <ul>
        <li>Concuerda con la Hb de laboratorio dentro de 1,0–1,5 g/dL, pero los valores erróneos no son raros. ${K8(1596)}</li>
        <li>Su rendimiento empeora si la Hb está moderada o gravemente baja o si el paciente se está reanimando de forma activa. ${K8(1596)}</li>
        <li>La exactitud depende del flujo y de la temperatura del dedo; aumenta si el índice de perfusión (IP) supera el 4–5%. ${K8(1596)}</li>
        <li>Un bloqueo digital con bupivacaína aumentó durante varias horas el número de valores correctos. ${K8(1596)} También se espera que calentar el dedo sea útil, aunque no se ha estudiado de forma específica. ${K8(1596)}</li>
        <li>Si el valor cambia de repente 1–2 g/dL, se busca la causa. ${K8(1597)}</li>
      </ul>
    </div>
    <div class="card">
      <h3>Prueba de sangre en el punto de atención</h3>
      <p>HemoCue da el resultado en menos de 5 minutos y es muy exacto si quien lo usa está entrenado. ${K8(1597)} La comparación de HemoCue con RapidLab e i-STAT muestra una buena fiabilidad entre métodos. ${K8(1597)}</p>
      <p>Al interpretar la medición intermitente de Hb, tenga en cuenta los desplazamientos de líquidos, las infusiones intravenosas y la propia transfusión. ${K8(1596)}</p>
    </div>
  </div>
</section>

<section class="wrap blk ders-sec" id="kl34a-trombosit">
  <h2>Plaquetas: recuento, función y hemorragia en conjunto</h2>
  <p class="intro">El mismo recuento de plaquetas puede ser suficiente en un paciente que recibe quimioterapia e insuficiente para una intervención cerebral. ${K8(1599)}</p>
  ${sekil('trombosit', 'Proporción de pacientes con hemorragia según baja el recuento', `En la Tabla 49.10, por encima de 100.000/mm³ no hubo hemorragia en 21 pacientes. ${K8(1599)} Por debajo de 50.000/mm³ sangraron los 5 pacientes. ${K8(1599)}`, `Las proporciones se calcularon a partir del número de pacientes de la tabla (0/21, 3/14, 7/11, 5/5); los grupos son pequeños. ${K8(1599)}`)}
  <div class="tbl-wrap"><table class="tbl"><caption>Situación y recuento de plaquetas</caption>
    <thead><tr><th scope="col">Situación</th><th scope="col">Recuento en K8 (×10⁹/L)</th><th scope="col">Actitud</th></tr></thead>
    <tbody>
      <tr><td>Profilaxis quirúrgica/obstétrica</td><td>&gt;100</td><td>Rara vez indicada ${K8(1599)}</td></tr>
      <tr><td>Profilaxis quirúrgica/obstétrica</td><td>50–100</td><td>Según el riesgo de hemorragia ${K8(1599)}</td></tr>
      <tr><td>Profilaxis quirúrgica/obstétrica</td><td>&lt;50</td><td>Suele estar indicada ${K8(1599)}</td></tr>
      <tr><td>Neurocirugía</td><td>100</td><td>Puede fijarse como objetivo ${K8(1599)}</td></tr>
      <tr><td>Biopsia de médula ósea, punción lumbar</td><td>20–30</td><td>Intervalo objetivo en K8 ${K8(1599)}</td></tr>
      <tr><td>Quimioterapia (profilaxis)</td><td>10</td><td>Puede ser suficiente ${K8(1599)}</td></tr>
      <tr><td>Hemorragia clínica + trombocitopenia grave</td><td>&lt;20</td><td>Suele requerir transfusión ${K8(1599)}</td></tr>
    </tbody></table></div>
  <p>Pueden verse recuentos muy bajos sin hemorragia. ${K8(1599)} La decisión de hacer profilaxis depende del estado del paciente y del procedimiento planeado. ${K8(1599)} Los umbrales para los procedimientos varían según el centro. ${K8(1599)} Las normas antitrombóticas en el bloqueo neuroaxial están en la <a href="#/dersler/klinik/22b">Lección 22b</a>.</p>
  <h3>Otras recomendaciones de la ASA 2015 sobre las plaquetas</h3>
  <ul>
    <li>Salvo en la transfusión masiva, se vigila el recuento y, si es posible, también se mide la función. ${K8(1599)}</li>
    <li>Se considera la desmopresina ante una hemorragia excesiva o la sospecha de disfunción. ${K8(1599)}</li>
    <li>Aun con un recuento suficiente, la transfusión puede estar indicada si hay disfunción conocida o sospechada: circulación extracorpórea (CEC), hemorragia, uso reciente de antiagregantes, trastorno congénito. ${K8(1599)}</li>
  </ul>
  <div class="card">
    <h3>PATCH: hemorragia intracerebral con antiagregantes</h3>
    <p>La transfusión de plaquetas, frente al tratamiento estándar, <b>aumentó</b> el riesgo de muerte o dependencia a los 3 meses y de acontecimientos adversos graves durante el ingreso. ${K8(1599)} Quedaron fuera del estudio los pacientes con una puntuación &lt;8 en la escala de coma de Glasgow y los que tenían probabilidad de cirugía en las primeras 24 horas. ${K8(1599)} Conclusión de los autores: si no hay hemorragia activa, estos pacientes no tienen indicación. ${K8(1599)}</p>
  </div>
  <h3>¿Qué contiene el producto y qué cabe esperar?</h3>
  <ul>
    <li><b>Origen:</b> Mezcla de 4–6 donaciones de sangre total o aféresis de un solo donante. ${K8(1598)}</li>
    <li><b>Respuesta:</b> En un adulto de 70 kg y en condiciones ideales, un único concentrado preparado a partir de sangre total aumenta el recuento 7–10 ×10⁹/L a la 1.ª hora; para un aumento de 100 ×10⁹/L, K8 da el ejemplo de unas diez unidades individuales. ${K8(1599)}</li>
    <li><b>Factores que reducen la respuesta:</b> Esplenomegalia, sensibilización previa, fiebre, sepsis, hemorragia activa. ${K8(1599)}</li>
    <li><b>Compatibilidad:</b> Si es posible, se transfunden plaquetas compatibles con el grupo ABO, aunque las incompatibles también proporcionan una hemostasia adecuada. ${K8(1599)} Los anticuerpos contra los antígenos HLA de clase I y ABO pueden destruir las plaquetas; aun así, en la mayoría de los pacientes no se seleccionan las plaquetas según el antígeno. ${K8(1599)}</li>
    <li><b>¿Por qué es difícil comprobar la compatibilidad?</b> Como las plaquetas se agregan, no puede usarse la prueba de aglutinación. ${K8(1599)} Que sus membranas ya contengan inmunoglobulina dificulta detectar la acumulación de anticuerpos. ${K8(1599)}</li>
    <li><b>Productos especiales:</b> Se han propuesto concentrados desleucocitados e irradiados con luz ultravioleta. ${K8(1599)}</li>
  </ul>
  <h3>El precio de la temperatura ambiente: las bacterias</h3>
  <p>Las plaquetas se conservan a temperatura ambiente, con agitación suave y continua. ${K8(1598)} K8 las describe como el único componente sanguíneo almacenado a esta temperatura y sometido a pruebas bacterianas sistemáticas. ${K8(1599)} Si aparece fiebre en las 6 horas siguientes a la transfusión, piense en sepsis de origen plaquetario. ${K8(1599)}</p>
  <p>En la vigilancia activa se encontró contaminación en aproximadamente una de cada 2500 unidades, y el 25% de quienes recibieron estos productos presentó una reacción séptica. ${K8('1598–1599')} La frecuencia notificada anteriormente era de 1 por 100.000. ${K8('1598–1599')} Conservar el producto mezclado 5 días en lugar de 4 multiplicó por 5 la frecuencia de sepsis. ${K8(1598)}</p>
  <p>Por ello, la caducidad se redujo de los 7 días de 1984–1986 a 5 días. ${K8(1598)} El tiempo restante para el uso clínico fue de 6–7 días en 1984–1986, de 3 días en los periodos 1986–1999 y 1999–2004, y de 2,5–3 días después de 2004. ${K8(1598)} El texto, sin embargo, indica que las plaquetas mantenidas en agitación pueden usarse hasta 7 días. ${K8(1598)}</p>
  <details class="acc"><summary>Muertes relacionadas con la transfusión en EE. UU. (FDA)</summary>
    <div class="tbl-wrap"><table class="tbl">
      <thead><tr><th scope="col">Causa</th><th scope="col">2012–2015: n.º (%)</th><th scope="col">2016: n.º (%)</th></tr></thead>
      <tbody>
        <tr><td>TRALI</td><td>56 (39)</td><td>8 (19)</td></tr>
        <tr><td>TACO</td><td>37 (26)</td><td>19 (44)</td></tr>
        <tr><td>Hemolítica, no ABO</td><td>18 (13)</td><td>1 (2)</td></tr>
        <tr><td>Contaminación</td><td>14 (10)</td><td>5 (12)</td></tr>
        <tr><td>Hemolítica, ABO</td><td>10 (7)</td><td>4 (9)</td></tr>
        <tr><td>Anafilaxia</td><td>6 (4)</td><td>5 (12)</td></tr>
        <tr><td>Reacción hipotensiva</td><td>2 (1)</td><td>1 (2)</td></tr>
      </tbody></table></div>
    <p>${K8(1598)} Mecanismo y tratamiento: <a href="#/dersler/klinik/25c">Lección 25c</a>.</p>
  </details>
</section>

<section class="wrap blk ders-sec" id="kl34a-plazma">
  <h2>PFC y crioprecipitado: ¿falta un factor o falta fibrinógeno?</h2>
  <p class="intro">El plasma fresco congelado (PFC) es una amplia mezcla de factores; el crioprecipitado es el precipitado, rico en unas pocas proteínas, que se separa al descongelarlo. ${K8('1599–1600')}</p>
  ${sekil('plazma', 'Del plasma al crioprecipitado', `Elija el producto: en el PF24 el factor VIII baja alrededor del 25%; en el crioprecipitado se concentran fibrinógeno, FvW y factores VIII y XIII. ${K8('1599–1600')}`, `El número de partículas y el nivel de factor V son esquemáticos. El reloj es de 24 horas. ${K8('1599–1600')}`)}
  <p>El plasma se congela en las 8 horas siguientes a su obtención o en 24 horas (PF24). ${K8(1599)} En el PF24, el factor V disminuye ligeramente y el factor VIII, alrededor del 25%. ${K8(1599)} El plasma descongelado puede conservarse 5 días a 1–6 °C. ${K8(1599)}</p>
  <div class="cols">
    <div class="card">
      <h3>PFC: ASA 2015 según K8</h3>
      <ol>
        <li>Si es posible, se hace antes una prueba de coagulación. ${K8(1600)}</li>
        <li>Si el INR es &gt;2 y no hay heparina, se administra para corregir la coagulopatía. ${K8(1600)}</li>
        <li>En la transfusión de más de un volumen sanguíneo (unos 70 mL/kg), si la prueba no puede hacerse con rapidez, se usa para corregir la coagulopatía por déficit de factores. ${K8(1600)}</li>
        <li>Si no hay un componente específico, cubre el déficit de factores conocido en la hemorragia o en la coagulación intravascular diseminada (CID). ${K8(1600)}</li>
        <li>En la hemorragia grave, si no hay concentrado de complejo protrombínico, se usa para revertir el efecto de la warfarina. ${K8(1600)}</li>
      </ol>
    </div>
    <div class="card">
      <h3>Crioprecipitado: ASA 2015 según K8</h3>
      <p>Fuera del ámbito obstétrico rara vez está indicado con fibrinógeno &gt;150 mg/dL. ${K8(1600)} Situaciones que enumera K8:</p>
      <ol>
        <li>Si la prueba de actividad del fibrinógeno sugiere fibrinólisis ${K8(1600)}</li>
        <li>Si en la hemorragia excesiva el fibrinógeno es inferior a 80–100 mg/dL ${K8(1600)}</li>
        <li>En la hemorragia obstétrica excesiva, incluso con fibrinógeno &gt;150 mg/dL ${K8(1600)}</li>
        <li>En la transfusión masiva, si el fibrinógeno no puede medirse a tiempo ${K8(1600)}</li>
        <li>En el déficit congénito de fibrinógeno, consultando al hematólogo si es posible ${K8(1600)}</li>
        <li>En la enfermedad de von Willebrand tipos 1 y 2A con hemorragia, si no hay respuesta a la desmopresina o al concentrado de FvW/factor VIII, o si no se dispone del concentrado ${K8(1600)}</li>
        <li>En los tipos 2B, 2M, 2N y 3 con hemorragia, si no hay respuesta al concentrado de FvW/factor VIII o si no se dispone de él ${K8(1600)}</li>
      </ol>
    </div>
  </div>
  <p>Para interpretar las pruebas en la hepatopatía, consulte la <a href="#/dersler/klinik/13a">Lección 13a</a>. La distinción de los tipos de von Willebrand está en la <a href="#/dersler/klinik/33b">Lección 33b</a>. El PFC aumenta el volumen en la hemorragia aguda, pero para el volumen por sí solo existen opciones más seguras e igual de eficaces. Conlleva riesgo de TRALI, TACO y reacción alérgica o anafiláctica. ${K8(1600)}</p>
  <h3>¿Hace falta PFC profiláctico antes de colocar un catéter?</h3>
  <p>En 1923 pacientes de 29 unidades de cuidados intensivos del Reino Unido, el PFC se usó más en la hepatopatía crónica con pruebas alteradas, y esto no se explicaba solo por el grado de prolongación del tiempo de protrombina. ${K8(1600)} En un ensayo aleatorizado en pacientes críticos con INR de 1,5–3 no hubo diferencia en la hemorragia. ${K8(1600)} El estudio se detuvo pronto por el reclutamiento lento y podría haber tenido una potencia estadística insuficiente. ${K8(1600)} Solo en el 54% de quienes recibieron PFC el INR bajó de 1,5. ${K8(1600)} La respuesta sigue sin estar clara. ${K8(1600)}</p>
  <h3>Al administrar el crioprecipitado</h3>
  <ul>
    <li><b>Contenido:</b> Factor VIII:C, factor von Willebrand, fibrinógeno, factor XIII y fibronectina; las demás proteínas plasmáticas están en cantidades mínimas. ${K8(1600)} La fibronectina puede participar en el aclaramiento reticuloendotelial de sustancias extrañas y bacterias. ${K8(1600)}</li>
    <li><b>Administración:</b> Se administra a través de un filtro a una velocidad de al menos 200 mL/h y la infusión debe finalizar en las 6 horas siguientes a la descongelación. ${K8(1600)}</li>
    <li><b>Compatibilidad:</b> Con frecuencia se elige crioprecipitado compatible con el grupo ABO, pero, como el contenido de anticuerpos es muy bajo, probablemente no sea muy importante. ${K8(1600)} Los fragmentos de hematíes de un donante Rh positivo pueden sensibilizar a un receptor Rh negativo. ${K8(1600)}</li>
    <li><b>Adhesivo de fibrina:</b> Se prepara de forma similar al crioprecipitado y se aplica en el campo quirúrgico junto con trombina; es difícil demostrar su eficacia clínica. ${K8(1600)}</li>
  </ul>
</section>

<section class="wrap blk ders-sec" id="kl34a-oran">
  <h2>Proporción en la hemorragia masiva: ¿1:1:1 o 1:1:2?</h2>
  <p class="intro">En la sangre total ya había plasma, y la trombocitopenia marcada solía aparecer después de 15–20 unidades. ${K8(1600)} Al pasar en la década de 1970 a la terapia por componentes y, por tanto, al CH, la coagulopatía del trauma aumentó y nació la idea de una proporción fija. ${K8('1600–1601')}</p>
  ${sekil('oran', 'Cuelgue las bolsas según la proporción', `En la proporción 1:1:2, por cada dos unidades de hematíes corresponden una de plasma y una sexta parte de una unidad de plaquetas de aféresis. ${K8(1601)}`, `Una mezcla de seis bolsas o una unidad de aféresis cuenta como seis porciones de plaquetas. ${K8(1601)} La proporción se lee en el orden plasma:plaquetas:hematíes. ${K8(1601)}`)}
  <div class="tbl-wrap"><table class="tbl"><caption>¿Cómo ha evolucionado la evidencia?</caption>
    <thead><tr><th scope="col">Estudio</th><th scope="col">Hallazgo</th></tr></thead>
    <tbody>
      <tr><td>Holcomb y cols.</td><td>En la transfusión masiva, una proporción alta de plaquetas se asocia a mejor supervivencia ${K8(1601)}</td></tr>
      <tr><td>Kornblith</td><td>1:1:1 es más hemostático que 1:1:2 en el laboratorio: factores II, V, VII, VIII, IX, X, antitrombina III, proteína C y fibrinógeno más altos ${K8(1601)}</td></tr>
      <tr><td>PROMMTT, 10 centros de trauma</td><td>En quienes recibieron al menos 3 unidades en las primeras 24 horas, una proporción temprana alta de plasma y plaquetas se asoció a menor mortalidad; no hubo relación con la muerte a los 30 días en quienes superaron las 24 horas ${K8(1601)}</td></tr>
      <tr><td>Grupos con puntuaciones de lesión similares</td><td>El beneficio en supervivencia solo con una proporción alta plasma/hematíes; 1:1 no aporta beneficio adicional en morbilidad frente a 1:2 ${K8(1601)}</td></tr>
      <tr><td>PROPPR, aleatorizado</td><td>Sin diferencia significativa entre 1:1:1 y 1:1:2 en la mortalidad a las 24 horas y a los 30 días ${K8(1601)}</td></tr>
    </tbody></table></div>
  <p>Algunos centros de trauma mantienen plasma descongelado disponible. ${K8(1600)} En el trauma grave, a un grupo de pacientes que recibían hematíes y plasma se le administraron además 4 unidades de plasma descongelado. ${K8(1600)} En este grupo disminuyeron el consumo total de componentes sanguíneos y la mortalidad a los 30 días. ${K8(1600)} La curva de supervivencia con 2 unidades de PFC administradas durante el traslado aéreo también se separó de la curva del grupo de atención estándar a la 3.ª hora y respaldó este enfoque hasta los 30 días. ${K8(1600)}</p>
  <p>K8 limita el beneficio del uso de proporciones altas de plasma y plaquetas a la coagulopatía de la transfusión masiva. ${K8(1601)} En otros pacientes se ha asociado con síndrome de distrés respiratorio agudo y disfunción orgánica. ${K8(1601)} En la hemorragia posparto, una proporción alta de PFC/CH se ha visto junto con la necesidad de intervenciones avanzadas. ${K8(1601)} El algoritmo está en la <a href="#/dersler/klinik/34b">Lección 34b</a>; la guía por pruebas y los concentrados de factores son el tema de la Lección 34c.</p>
</section>

<section class="wrap blk ders-sec" id="kl34a-hboc">
  <h2>¿Por qué los transportadores sintéticos de oxígeno no están en el mercado?</h2>
  <p class="intro">Un producto que no exige pruebas cruzadas, no transmite virus y se conserva 1–3 años a temperatura ambiente resulta atractivo en la Tabla 49.11. ${K8(1601)} El hematíe alogénico de la tabla caduca a los 42 días en frío. ${K8(1601)} El aporte de oxígeno del transportador sintético es rápido y constante, mientras que el del hematíe depende del 2,3-DPG. ${K8(1601)} El efecto del producto sintético dura 1–3 días, no 60–90. ${K8(1601)}</p>
  ${sekil('hboc', '¿Cómo fijan el oxígeno los tres transportadores?', `La hemoglobina bovina, con una P50 de 43 mmHg, cede el oxígeno con más facilidad que la humana (26 mmHg). ${K8(1602)}`, `Las curvas y la pendiente de la recta del perfluoroquímico son esquemáticas; los valores de P50 y el límite de 300 mmHg de Fluosol-DA proceden del libro. ${K8('1601–1602')}`)}
  <ul>
    <li><b>Los perfluoroquímicos</b> fijan el oxígeno de forma lineal. ${K8(1601)} Fluosol-DA estaba aprobado en las intervenciones coronarias. ${K8(1601)} Solo era útil con una PaO₂ superior a 300 mmHg, por lo que se usó poco y se retiró en 1994. ${K8(1601)} El bromuro de perfluorooctilo transporta 3–4 veces más oxígeno y dura más, pero no estaba en el mercado cuando se publicó el libro. ${K8(1601)}</li>
    <li><b>Los transportadores basados en hemoglobina (HBOC)</b> se fabrican con hemoglobina humana, animal o recombinante. ${K8(1601)} Se elimina el estroma para evitar la nefrotoxicidad. ${K8(1601)} Para reducir la afinidad y prolongar la breve vida intravascular se aplican entrecruzamiento, piridoxilación, polimerización, conjugación o encapsulación. ${K8(1601)}</li>
    <li><b>El problema:</b> La hemoglobina sin estroma captura el óxido nítrico (NO) y produce una vasoconstricción arteriolar intensa. ${K8(1601)} La rHb 2.0 recombinante atenúa esta vasoconstricción, pero el problema no está resuelto. ${K8(1601)}</li>
    <li><b>El resultado:</b> En un metanálisis de 16 estudios y 3711 pacientes se examinaron cinco productos; el infarto de miocardio y la muerte aumentaron con todas las tecnologías; según el editorial, la mortalidad aumentó un 30% y la incidencia de infarto se triplicó. ${K8('1601–1602')}</li>
    <li><b>Campo de uso en K8:</b> Con acceso ampliado, se considera en el paciente al que no pueden administrarse hematíes o como puente hacia la estabilización. ${K8(1602)} Se ha descrito el uso de HBOC-201 en pacientes con crisis falciforme que rechazaban la transfusión de hematíes o para quienes no se encontraba sangre compatible, y el de la carboxihemoglobina bovina pegilada (Sanguinate) en un testigo de Jehová con hemorragia. ${K8(1602)}</li>
  </ul>
</section>

<section class="wrap blk ders-sec" id="kl34a-otolog">
  <h2>La propia sangre del paciente: ¿predonación o hemodilución?</h2>
  <p class="intro">La transfusión autóloga tiene tres vías: la donación autóloga preoperatoria (DAP), la hemodilución normovolémica aguda (HNA) y la recuperación celular. ${K8(1602)} También puede ser la solución en el paciente con un fenotipo raro o con aloanticuerpos. ${K8(1602)} Los principios básicos están en la <a href="#/dersler/klinik/25c">Lección 25c</a>; aquí se exponen los detalles que cambian la elección.</p>
  <h3>¿Por qué ha retrocedido la donación preoperatoria?</h3>
  <p>A medida que bajó el riesgo infeccioso de la sangre alogénica, se redujo la ventaja de seguridad de la DAP. ${K8(1602)} En la mayoría de los donantes, la Hb no debe ser inferior a 11 g/dL. ${K8(1602)} Las donaciones se hacen con una semana de intervalo y se dejan al menos 72 horas entre la última donación y la cirugía. ${K8(1602)} Este tiempo se reserva para restituir el volumen y para analizar y preparar el producto. ${K8(1602)}</p>
  <ul>
    <li>En 72 horas se recupera el volumen, pero no la masa eritrocitaria: recuperar el 80% lleva 25–168 días. ${K8(1602)}</li>
    <li>El paciente llega a la cirugía con una Hb que, por término medio, es 1,1 g/dL inferior. ${K8(1602)}</li>
    <li>El riesgo absoluto de recibir sangre alogénica baja un 44%, y el de recibir sangre de cualquier origen <b>aumenta</b> un 24%. ${K8(1602)}</li>
    <li>El riesgo de ingreso hospitalario tras la donación en los donantes autólogos es unas 12 veces el de los donantes alogénicos. ${K8(1602)} Los criterios son más laxos; el 15% de los donantes autólogos no cumplía los criterios de donación alogénica. ${K8(1602)}</li>
  </ul>
  <div class="card">
    <h3>Contraindicaciones del programa de donación autóloga</h3>
    <ul>
      <li>Evidencia de infección y riesgo de bacteriemia ${K8(1602)}</li>
      <li>Cirugía programada para corregir una estenosis aórtica ${K8(1602)}</li>
      <li>Angina inestable, enfermedad coronaria avanzada del tronco izquierdo ${K8(1602)}</li>
      <li>Infarto de miocardio o episodio cerebrovascular recientes (en el Cuadro 49.2 no se aclara si han de haber transcurrido más o menos de seis meses) ${K8(1602)}</li>
      <li>Cardiopatía cianótica, hipertensión no controlada ${K8(1602)}</li>
      <li>Trastorno convulsivo activo ${K8(1602)}</li>
    </ul>
  </div>
  <h3>HNA: perder sangre más diluida</h3>
  <p>Se extrae sangre total antes de que empiece una hemorragia importante y se repone el volumen al mismo tiempo. ${K8(1602)} Después, cada mililitro perdido contiene menos hematíes; ahí está el fundamento del beneficio. ${K8(1602)}</p>
  ${sekil('anhakis', 'Extraiga la sangre, mantenga el volumen y devuélvala en orden inverso', `Por cada 1 mL de sangre extraída, administre 3 mL de cristaloide o 1 mL de coloide. ${K8(1602)}`, `El número de bolsas, la densidad celular y la intensidad del color son esquemáticos. ${K8(1602)}`)}
  <ul>
    <li><b>Almacenamiento:</b> En bolsa con citrato, 8 horas a temperatura ambiente en el quirófano o 24 horas a 4 °C. ${K8(1602)}</li>
    <li><b>Reinfusión:</b> Cuando cesa la hemorragia mayor o cuando es clínicamente adecuado, en el orden inverso al de la recogida. ${K8(1602)} La primera bolsa extraída es la más rica en Hb, plaquetas y factores, por lo que queda para el final. ${K8(1602)}</li>
    <li><b>Agitación:</b> Aunque algunos la recomiendan, no existe una recomendación oficial que la exija; la tromboelastografía no halló diferencias. ${K8(1602)}</li>
  </ul>
  <div class="card">
    <h3>Paciente adecuado para la HNA</h3>
    <ul>
      <li>Probabilidad de transfusión superior al 10% (procedimiento que requiere pruebas cruzadas según la tabla de solicitud de sangre para cirugía) ${K8(1603)}</li>
      <li>Hb preoperatoria de al menos 12 g/dL ${K8(1603)}</li>
      <li>Sin enfermedad coronaria, pulmonar, renal o hepática clínicamente importante ${K8(1603)}</li>
      <li>Sin hipertensión grave ${K8(1603)}</li>
      <li>Sin infección ni riesgo de bacteriemia ${K8(1603)}</li>
    </ul>
    <p>La decisión se toma con las constantes vitales, el Hto, el volumen sanguíneo, la pérdida esperada y el riesgo de transfusión. ${K8(1603)}</p>
  </div>
  ${sekil('anhkazanc', 'Cuanto mayor es la pérdida de sangre, mayor es la ganancia', `En un paciente de 100 kg, tras una hemodilución de 1500 mL, con una pérdida de 2600 mL el volumen de hematíes conservado es de 215 mL. ${K8(1603)}`, `Se extraen tres bolsas de 500 mL. ${K8(1603)} La línea discontinua muestra la pérdida esperada sin HNA. ${K8(1603)} Los valores intermedios son aproximados. ${K8(1603)}`)}
  <p>Si se extrae menos del 15% del volumen sanguíneo, solo se conservan 100 mL de hematíes, es decir, media unidad de CH. ${K8('1602–1603')} Si tras la dilución se fija un Hto del 28% y se pierden 2600 mL, la ganancia asciende a 215 mL. ${K8(1603)} Los datos retrospectivos sugieren que incluso una HNA leve puede ser beneficiosa. ${K8(1603)}</p>
  <ul>
    <li>En la prótesis de cadera, la resección hepática y la cirugía vascular, los ensayos aleatorizados han mostrado una reducción de la transfusión. ${K8(1603)}</li>
    <li>En los 29 ensayos aleatorizados de cirugía cardiaca recogidos en K8 (1252 con HNA, 1187 controles), menos pacientes recibieron sangre, y la pérdida posoperatoria bajó de 450 a 388 mL. ${K8(1603)} Un metanálisis más amplio halló un resultado similar, pero se criticó por la heterogeneidad y el posible sesgo. ${K8(1603)}</li>
    <li>La sangre total extraída conserva también las plaquetas y el plasma, y puede reducir la necesidad de otros componentes. ${K8(1603)} En la cirugía cardiaca, esta sangre queda al margen del efecto de la CEC y de la disfunción plaquetaria. ${K8(1603)}</li>
    <li><b>Los riesgos se basan en datos animales:</b> En el cerdo, sobre todo en los adultos, se han visto extravasación de líquido, broncoconstricción y lesión pulmonar aguda. ${K8(1603)} En el perro, con un Hto del 30%, se mantuvo el aporte de oxígeno al corazón, al cerebro y a la médula espinal, y se comunicó un posible riesgo para el riñón. ${K8(1603)} Muy pocos estudios compararon la lesión de órganos. ${K8(1603)}</li>
  </ul>
  <div class="note plain"><b>Nota del Atlas.</b> La diferencia que la edición turca presenta como una proporción es, en el metanálisis original, una media de 0,79 unidades menos de hematíes alogénicos por paciente. ${K8(1603)} En un ensayo aleatorizado de 2025 en cirugía cardiaca, la HNA no redujo la proporción de pacientes que recibieron hematíes alogénicos.</div>
</section>

<section class="wrap blk ders-sec" id="kl34a-kurtarma">
  <h2>Recuperación celular: del aspirador a la vena</h2>
  <p class="intro">La sangre del campo quirúrgico se recoge con anticoagulante, se centrifuga, se lava y se reinfunde. ${K8('1603–1604')} Puede ser aceptable para los testigos de Jehová, pero se habla de ello con cada paciente por separado. ${K8(1603)} El enfoque en estos pacientes está en la <a href="#/dersler/klinik/17b">Lección 17b</a>.</p>
  ${sekil('kurtarma', 'Circuito de recuperación: ¿dónde se ganan y dónde se pierden células?', `La punta de doble luz añade heparina o citrato a la sangre; la centrífuga separa los hematíes densos en el fondo y el plasma y el anticoagulante arriba. ${K8('1603–1604')}`, `El circuito, el flujo y el número de células dañadas son esquemáticos. El volumen, el Hto, el filtro y el límite de 150 mmHg proceden del libro. ${K8('1604–1605')}`)}
  <h3>¿Cuándo debe montarse? (AABB 2016)</h3>
  <ul>
    <li>Si la pérdida prevista es de al menos el 20% del volumen sanguíneo estimado ${K8(1603)}</li>
    <li>Si no se encuentra sangre compatible en las pruebas cruzadas ${K8(1603)}</li>
    <li>Si el paciente rechaza la sangre alogénica y acepta la recuperada ${K8(1603)}</li>
    <li>Si el procedimiento suele requerir varias unidades de hematíes ${K8(1603)}</li>
  </ul>
  <div class="tbl-wrap"><table class="tbl"><caption>Procedimientos en los que puede estar indicada ${K8(1605)}</caption>
    <tbody>
      <tr><th scope="row">Cirugía general</th><td>Resección hepática, esplenectomía</td></tr>
      <tr><th scope="row">Neurocirugía</th><td>Aneurisma basilar</td></tr>
      <tr><th scope="row">Trasplante</th><td>Hígado, riñón</td></tr>
      <tr><th scope="row">Cardiotorácica</th><td>Trasplante cardiaco o implantación de un dispositivo de asistencia ventricular, trasplante de pulmón, derivación coronaria, reparación o sustitución valvular, aneurisma del arco aórtico, trauma torácico</td></tr>
      <tr><th scope="row">Vascular</th><td>Aneurisma aórtico, derivación femoral</td></tr>
      <tr><th scope="row">Ortopedia</th><td>Prótesis total de hombro, prótesis total de cadera y su revisión, cirugía bilateral de rodilla, cirugía de columna en varios niveles, fracturas de huesos largos o reducción abierta con fijación interna</td></tr>
      <tr><th scope="row">Urología</th><td>Nefrectomía, prostatectomía radical</td></tr>
      <tr><th scope="row">Ginecología y obstetricia</th><td>Histerectomía; placenta acreta, increta, percreta</td></tr>
    </tbody></table></div>
  <h3>La sangre obtenida</h3>
  <p>De 500–700 mL de sangre recogida se obtienen 225–250 mL de hematíes suspendidos en suero salino (Hto del 50–60%). ${K8(1604)} Los sistemas de funcionamiento continuo pueden proporcionar sangre equivalente a 12 unidades por hora. ${K8(1604)} Por los restos de tejido, los pequeños coágulos y los fragmentos óseos, en la reinfusión suele usarse un filtro de microagregados de 40 µm. ${K8(1604)}</p>
  <p>La vida de los hematíes parece equivalente a la de la sangre alogénica almacenada. ${K8(1604)} El 2,3-DPG es casi normal; en la sangre almacenada puede disminuir hasta un 90%. ${K8(1604)} La P50 es similar a la de la sangre venosa fresca del paciente y mayor que la de la sangre almacenada durante dos semanas. ${K8(1604)} Las células se deforman con más facilidad que en el CH almacenado. ${K8(1604)} Su significado está en la lección de <a href="#/dersler/fizyoloji/08">transporte de oxígeno</a>.</p>
  <h3>Reloj y etiqueta</h3>
  <div class="tbl-wrap"><table class="tbl"><caption>Plazos de la sangre recuperada ${K8(1604)}</caption>
    <thead><tr><th scope="col">Sangre</th><th scope="col">Límite</th></tr></thead>
    <tbody>
      <tr><td>Del campo estéril, lavada con suero salino al 0,9%</td><td>4 horas a temperatura ambiente desde el final de la recogida</td></tr>
      <tr><td>La misma sangre, si se enfría</td><td>24 horas si se coloca a 1–6 °C en 4 horas</td></tr>
      <tr><td>Recogida intraoperatoria por otra vía</td><td>La transfusión empieza en las 6 horas siguientes al <b>inicio</b> de la recogida</td></tr>
      <tr><td>Recogida posoperatoria o tras un trauma</td><td>Igual: 6 horas desde el inicio de la recogida</td></tr>
    </tbody></table></div>
  <p>En cada unidad se anotan el nombre, los apellidos y el número de identificación del paciente, la fecha y hora de inicio y de fin de la recogida y «Solo para uso autólogo». ${K8(1604)} Si va al banco de sangre, se trata como las demás unidades de sangre autóloga. ${K8(1604)}</p>
  <h3>Riesgos y obstáculos</h3>
  <div class="cols">
    <div class="card">
      <h3>Hemólisis</h3>
      <p>La presión de aspiración alta, el contacto con superficies, la turbulencia y la compresión mecánica destruyen las células. ${K8('1604–1605')} El vacío normalmente no supera los 150 mmHg. ${K8('1604–1605')} En la hemorragia rápida se aumenta rara vez; un estudio no notificó hemólisis excesiva hasta 300 mmHg. ${K8('1604–1605')} La hemoglobina libre puede ser nefrotóxica y, al capturar el NO, contrae los vasos; no se ha establecido su importancia clínica en la recuperación. ${K8(1605)}</p>
    </div>
    <div class="card">
      <h3>Coagulopatía y aire</h3>
      <p>En la sangre derramada ya han comenzado la coagulación, la fibrinólisis y la hemólisis; los grandes volúmenes de esta sangre, lavada o sin lavar, se han asociado a CID. ${K8(1604)} Si no hay anticoagulación sistémica, en la sangre recogida lentamente la coagulación y la fibrinólisis pueden anular la contribución hemostática. ${K8(1604)} La embolia gaseosa puede ser mortal; los sistemas nuevos reducen el riesgo al no permitir la conexión directa a la vía venosa. ${K8(1604)} En los sistemas que no lavan la sangre o no la concentran aumenta el riesgo de efectos adversos. ${K8(1604)}</p>
    </div>
    <div class="card">
      <h3>Infección</h3>
      <p>El cultivo a veces es positivo, pero la infección clínica es rara. ${K8(1605)} El filtro de leucocitos puede reducir el riesgo. ${K8(1605)}</p>
    </div>
    <div class="card">
      <h3>Sustancias que obligan a interrumpir la recogida</h3>
      <ul>
        <li>La recogida está <b>contraindicada</b> si se usan procoagulantes como el colágeno tópico, ya que pueden activar la coagulación de forma sistémica ${K8(1605)}</li>
        <li>Productos químicos que no pueden administrarse por vía intravenosa: clorhexidina, povidona yodada, peróxido de hidrógeno ${K8(1605)}</li>
        <li>Soluciones hipotónicas que destruyen los hematíes ${K8(1605)}</li>
      </ul>
    </div>
  </div>
  <p>Otras reacciones notificadas son hipervolemia, hipotensión, hemólisis inmunitaria y no inmunitaria, reacción febril y alérgica, efectos debidos al anticoagulante u otros contaminantes, escalofríos y rubefacción cutánea. ${K8(1605)} Para la herida séptica y la neoplasia, consulte la <a href="#/dersler/klinik/25c">Lección 25c</a>.</p>
  <h3>¿Funciona?</h3>
  <p>En un metanálisis de 75 estudios, en la cirugía electiva del adulto la necesidad de transfusión alogénica se redujo un 38% y se transfundieron, de media, 0,68 unidades menos por persona; el mayor beneficio fue en ortopedia. ${K8(1605)} En cambio, en 2014, dos ensayos aleatorizados en artroplastia de cadera y de rodilla, en pacientes con Hb preoperatoria de 10–13 g/dL y superior a 13 g/dL respectivamente, no mostraron beneficio. ${K8(1605)} Su valor se ha demostrado en la cesárea de alto riesgo, pero no en la cesárea rutinaria. ${K8(1605)} Aunque el resultado clínico no cambie, el coste puede disminuir. ${K8(1605)}</p>
  <h3>Después de la cirugía: la sangre del drenaje</h3>
  <p>La sangre recogida de los drenajes quirúrgicos puede reinfundirse procesada o sin procesar. ${K8(1605)} La transfusión se inicia en las 6 horas siguientes al comienzo de la recogida. ${K8(1604)}</p>
</section>

<section class="wrap blk ders-sec" id="kl34a-p1">
  <h2>Part I · Práctica de MTF (Multiple True–False)</h2>
  <p class="intro">Tres preguntas sobre umbrales, componentes y sangre autóloga. Marque cada afirmación por separado como verdadera o falsa.</p>
  <div data-viz="mtf" data-q="kl34a-1"></div>
  <div data-viz="mtf" data-q="kl34a-2"></div>
  <div data-viz="mtf" data-q="kl34a-3"></div>
</section>

<section class="wrap blk ders-sec" id="kl34a-p2">
  <h2>Part II · SOE 3 · Anestesia clínica</h2>
  <div class="card soe-soru">
    <h3>Pregunta inicial</h3>
    <p>Un paciente con anemia y enfermedad coronaria importante va a someterse a una revisión de prótesis de cadera. Se prevé una pérdida de al menos el 20% del volumen sanguíneo estimado. ¿Qué haría antes y durante la cirugía para reducir la transfusión alogénica? ${K8(1597)} ${K8(1603)} ${K8(1605)}</p>
  </div>
  <h3>Esquema de respuesta</h3>
  <ol class="iskelet">
    <li><strong>Diagnosticar la anemia y aprovechar el tiempo.</strong> El límite de Hb es de 12 g/dL en la mujer y de 13 g/dL en el varón. ${K8(1597)} Si es posible, evalúo el déficit de hierro y otras carencias nutricionales 3–8 semanas antes. ${K8(1597)} Sopeso el beneficio de los AEE frente al riesgo de trombosis e hipertensión. ${K8(1597)} No transfundo hematíes de forma profiláctica. ${K8(1597)}</li>
    <li><strong>Elegir el método autólogo.</strong> Para la HNA, la Hb debe ser de al menos 12 g/dL y no debe haber enfermedad coronaria importante; este paciente no es apto. ${K8(1603)} Aunque se cumpla el límite de Hb (11 g/dL), la DAP reduce la Hb y aumenta la probabilidad total de transfusión. ${K8(1602)}</li>
    <li><strong>Preparar el sistema de recuperación celular.</strong> La pérdida esperada es de al menos el 20% y la revisión de cadera figura entre los procedimientos adecuados. ${K8(1603)} ${K8(1605)} Limito el vacío a 150 mmHg y no recojo sangre mientras se aplica colágeno tópico o se lava el campo con antisépticos. ${K8(1605)}</li>
    <li><strong>Situar el umbral en su contexto.</strong> En el paciente estable que no sangra, valoro el enfoque restrictivo (Hb &lt;8 g/dL). ${K8(1598)} La enfermedad coronaria y la hemorragia activa pueden obligarme a ser más liberal; no decido con un único valor de Hb. ${K8(1598)}</li>
    <li><strong>Reevaluar tras cada unidad.</strong> Evolución de las constantes, pérdida medida y esperada, líquidos administrados, Hb y opinión del cirujano. ${K8('1595–1596')} Monitorizo la SpHb para valorar la tendencia y confirmo la decisión con una prueba de sangre en el punto de atención. ${K8('1596–1597')}</li>
    <li><strong>Dar el componente según el déficit.</strong> En la profilaxis quirúrgica, suelo administrar plaquetas si el recuento es inferior a 50 ×10⁹/L. ${K8('1599–1600')} En la coagulopatía considero PFC si el INR es &gt;2 sin heparina y crioprecipitado si, en una hemorragia excesiva, el fibrinógeno es inferior a 80–100 mg/dL. ${K8('1599–1600')}</li>
  </ol>
  <div class="note"><b>Dibuje/Explique.</b> Ponga en el eje horizontal la pérdida de sangre y en el vertical el volumen de hematíes perdido. ${K8(1603)} Dibuje las curvas sin hemodilución y con hemodilución, y marque la diferencia de 215 mL a 2600 mL. ${K8(1603)}</div>
  <div class="note plain"><b>Posibles preguntas adicionales.</b> ¿Por qué se devuelven las bolsas de HNA en orden inverso? ${K8(1602)} ¿Se ha demostrado que la proporción 1:1:1 reduce la mortalidad frente a la 1:1:2? ${K8(1601)} ¿Qué pensaría si aparece fiebre en las primeras 6 horas tras una transfusión de plaquetas? ${K8(1599)} ¿Cuánto tiempo puede mantener a temperatura ambiente la sangre recuperada del campo estéril y lavada con suero salino? ${K8(1604)}</div>
</section>

<section class="wrap blk ders-sec" id="kl34a-ozet">
  <h2>Resumen</h2>
  <ul class="ozet">
    <li>Si se espera una pérdida de más de 500 mL, mida la Hb 3–8 semanas antes; corrija la anemia según su causa, no con transfusión. ${K8(1597)}</li>
    <li>La decisión es más fácil en los extremos de Hb &lt;6 y &gt;10 g/dL; para valores intermedios, aplique el umbral restrictivo teniendo en cuenta la función cardiaca, la hemorragia y la oxigenación del paciente. ${K8(1598)}</li>
    <li>La estimación de la pérdida sanguínea yerra en ambos sentidos; la siguiente unidad exige una nueva evaluación. ${K8('1595–1596')}</li>
    <li>En la profilaxis quirúrgica, interprete los umbrales de 50 y 100 ×10⁹/L según la función plaquetaria y el sangrado. Para decidir si administra crioprecipitado, valore el fibrinógeno y el sangrado. ${K8('1599–1600')}</li>
    <li>En PROPPR, 1:1:1 no redujo la mortalidad de forma significativa frente a 1:1:2; fuera de la hemorragia masiva, el uso intensivo de plasma puede ser perjudicial. ${K8(1601)}</li>
    <li>En la HNA, 3 mL de cristaloide o 1 mL de coloide por cada 1 mL de sangre; la primera bolsa extraída se devuelve la última. ${K8(1602)}</li>
    <li>Según K8, la sangre obtenida mediante HNA puede conservarse 8 horas a temperatura ambiente, y la sangre recogida del campo estéril y lavada con suero salino, 4 horas desde el final de la recogida. ${K8(1604)}</li>
  </ul>
  <div data-viz="tamam" data-modul="klinik" data-bolum="34a"></div>
  <nav class="ders-gec" aria-label="Entre lecciones">
    <a href="#/dersler/klinik/33c">← Comorbilidades raras en el embarazo, coagulopatías, cardiopatía y miocardiopatía periparto (MCPP)</a>
    <a href="#/dersler/klinik/34b">Siguiente: Hemorragia perioperatoria grave, algoritmo de transfusión masiva, CEC y coagulopatía asociada al trauma (CIT) →</a>
  </nav>
</section>`
  };

  const soru = (no, kok, kaynak, onermeler) => ({ no, kok, kaynak, kagit: 'Paper B · Anestesia clínica', onermeler });

  VERI.sorular['kl34a-1'] = soru(1, 'Anemia preoperatoria y decisión de transfundir hematíes', 'K8 C1 B49 · Anemia y umbrales', [
    { t: 'En un paciente con hemoglobina superior a 10 g/dL y sin anemia relevante, el déficit de volumen es una indicación de transfusión de hematíes.', d: false, n: 'Falso. El volumen puede aumentarse con líquidos no derivados de la sangre, como los cristaloides; los hematíes se administran por su capacidad de transporte de oxígeno. [[K8 C1 s. 1595]]' },
    { t: 'Una hemoglobina de 12,5 g/dL en un varón adulto cumple la definición de anemia preoperatoria.', d: true, n: 'Verdadero. El límite es de 13 g/dL en el varón y de 12 g/dL en la mujer. [[K8 C1 s. 1597]]' },
    { t: 'Los datos retrospectivos han mostrado que la transfusión profiláctica de hematíes antes de la cirugía es beneficiosa en el paciente con anemia grave.', d: false, n: 'Falso. No se ha demostrado beneficio; en algunos pacientes puede ser un predictor independiente de complicaciones. [[K8 C1 s. 1597]]' },
    { t: 'Cuando se mezcla una solución de dextrosa al 5% en agua con hematíes en proporción 1:1, la hemólisis es más marcada a 37 °C que a temperatura ambiente.', d: true, n: 'Verdadero. En el minuto treinta el grado es 1+ a temperatura ambiente y 4+ a 37 °C. [[K8 C1 s. 1595]]' },
    { t: 'Al comienzo de una hemorragia aguda, el valor de hemoglobina puede mostrar una pérdida menor de la real.', d: true, n: 'Verdadero. Como el volumen aún no se ha repuesto y la sangre no se ha diluido, la Hb solo disminuye ligeramente al principio. [[K8 C1 s. 1598]]' }
  ]);

  VERI.sorular['kl34a-2'] = soru(2, 'Uso de plaquetas, plasma y crioprecipitado', 'K8 C1 B49 · Componentes', [
    { t: 'En el estudio PATCH, la transfusión de plaquetas redujo el riesgo de muerte o dependencia a los 3 meses en pacientes con hemorragia intracerebral que tomaban antiagregantes.', d: false, n: 'Falso. La transfusión aumentó el riesgo de muerte o dependencia y de acontecimientos adversos graves. [[K8 C1 s. 1599]]' },
    { t: 'En el estudio PROPPR, la proporción 1:1:1 redujo de forma significativa la mortalidad a los 30 días frente a la proporción 1:1:2.', d: false, n: 'Falso. No hubo diferencias significativas en la mortalidad ni a las 24 horas ni a los 30 días. [[K8 C1 s. 1601]]' },
    { t: 'El nivel de factor VIII en el PF24 es aproximadamente un 25% inferior al del plasma fresco congelado.', d: true, n: 'Verdadero. La disminución del factor V, en cambio, es leve. [[K8 C1 s. 1599]]' },
    { t: 'El crioprecipitado contiene todos los factores de la coagulación en una proporción cercana a la del plasma fresco congelado.', d: false, n: 'Falso. Contiene fibrinógeno, factor VIII, FvW, factor XIII y fibronectina; las demás proteínas plasmáticas están en cantidades mínimas. [[K8 C1 s. 1600]]' },
    { t: 'La fiebre que aparece en las primeras 6 horas tras una transfusión de plaquetas debe hacer pensar en una sepsis de origen plaquetario.', d: true, n: 'Verdadero. La conservación a temperatura ambiente favorece el crecimiento bacteriano y en esta ventana debe pensarse en sepsis. [[K8 C1 s. 1598–1599]]' }
  ]);

  VERI.sorular['kl34a-3'] = soru(3, 'Transfusión de sangre autóloga', 'K8 C1 B49 · DAP, HNA y recuperación celular', [
    { t: 'La donación autóloga preoperatoria aumenta la probabilidad de que el paciente reciba una transfusión de cualquier origen.', d: true, n: 'Verdadero. El riesgo absoluto de transfusión alogénica disminuye un 44%, mientras que el de cualquier transfusión aumenta un 24%. [[K8 C1 s. 1602]]' },
    { t: 'En la hemodilución normovolémica aguda, la primera bolsa extraída es la última en reinfundirse, porque tiene la concentración más alta de plaquetas y factores de la coagulación.', d: true, n: 'Verdadero. La primera bolsa también tiene el valor de Hb más alto; la reinfusión es en orden inverso al de la recogida. [[K8 C1 s. 1602]]' },
    { t: 'El nivel de 2,3-DPG de los hematíes lavados obtenidos por recuperación celular es casi normal.', d: true, n: 'Verdadero. En la sangre recuperada es casi normal; en la sangre almacenada puede verse una disminución de hasta el 90%. [[K8 C1 s. 1604]]' },
    { t: 'Puede seguir recogiéndose sangre intraoperatoria con seguridad mientras se aplica colágeno tópico en el campo quirúrgico.', d: false, n: 'Falso. El material procoagulante puede activar la coagulación de forma sistémica; la recogida está contraindicada. [[K8 C1 s. 1605]]' },
    { t: 'La sangre recogida del campo estéril y lavada con suero salino al 0,9% puede conservarse a temperatura ambiente como máximo 4 horas tras el final de la recogida.', d: true, n: 'Verdadero. Si en ese plazo se coloca a 1–6 °C, puede conservarse hasta 24 horas; para la sangre de HNA, el límite a temperatura ambiente es de 8 horas. [[K8 C1 s. 1604]]' }
  ]);
})();
