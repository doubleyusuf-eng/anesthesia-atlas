VERI.sorular = VERI.sorular || {};
(function () {
  'use strict';

  const K8 = (s) => `[[K8 C2 s. ${s}]]`;
  const sekil = (id, baslik, alt = '') =>
    `<div class="viz"><div class="viz-head"><h3>${baslik}</h3></div><div data-viz="kl37c_${id}"></div><p class="viz-cap" aria-live="polite"></p>${alt ? `<p class="viz-foot">${alt}</p>` : ''}</div>`;
  const tablo = (basliklar, satirlar) =>
    `<div class="tbl-wrap"><table class="tbl"><thead><tr>${basliklar.map((b) => `<th scope="col">${b}</th>`).join('')}</tr></thead><tbody>${satirlar.map((s) => `<tr>${s.map((h, i) => (i ? `<td>${h}</td>` : `<th scope="row">${h}</th>`)).join('')}</tr>`).join('')}</tbody></table></div>`;

  const NAV = [
    ['fark', 'Diferencias con el adulto'],
    ['yontem', 'Hipotermia y dilución'],
    ['prime', 'Solución de cebado'],
    ['hct', 'Cálculo del hematocrito'],
    ['gaz', 'α-stat y pH-stat'],
    ['kanul', 'Canulación'],
    ['baslatma', 'Entrada en CEC'],
    ['dhsa', 'PCHP y perfusión cerebral'],
    ['glukoz', 'Glucosa'],
    ['organ', 'Riñón y pulmón'],
    ['stres', 'Respuesta al estrés y anestesia'],
    ['ayrilma', 'Finalización de la CEC'],
    ['uf', 'Ultrafiltración'],
    ['muf', 'UFM'],
    ['p1', 'Part I'],
    ['p2', 'Part II'],
    ['ozet', 'Resumen']
  ];

  SAYFALAR['dersler/klinik/37c'] = {
    grup: 'dersler',
    eyebrow: 'Anestesia clínica · Capítulo 37 · Lección 37c · suplemento de Miller',
    baslik: 'CEC pediátrica: cálculo del cebado/hematocrito, α-stat frente a pH-stat, PCHP, protección de órganos y ultrafiltración modificada (UFM)',
    lede: `La circulación extracorpórea (CEC) lleva al recién nacido a extremos que rara vez se dan en adultos: 18 °C, presión de perfusión de 20–30 mm Hg, dilución hasta 3–5 veces la volemia circulante e incluso parada circulatoria total. Esta lección explica cómo se calcula la dilución, cómo se protege el cerebro y cómo se elimina el exceso de agua. ${K8(918)} ${K8('925–926')}`,
    html: `
<nav class="wrap ders-nav" aria-label="En esta lección">${NAV.map(([id, ad], i) => `<button type="button" data-scroll="kl37c-${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="kl37c-fark">
  <h2>La CEC pediátrica no es una versión reducida de la CEC del adulto</h2>
  <p class="intro">El principio del circuito es el mismo (<a href="#/dersler/klinik/04a">circuito de CEC, 04a</a>), pero en el niño la temperatura, la dilución, la presión y el flujo se alejan mucho de la fisiología normal. ${K8(918)}</p>
  ${sekil('sinir', '¿En qué intervalos varían los parámetros de la CEC en adultos y niños?', `La relación cebado/volemia de la Tabla 78.8 y la dilución total del texto son magnitudes distintas. Para la presión, el texto da los valores bajos y la tabla, el rango más amplio. ${K8(918)}`)}
  ${tablo(['Parámetro', 'Adulto', 'Niño'], [
    ['Temperatura hipotérmica', '25–30 °C, rara vez menos', `Generalmente 15–20 °C ${K8(918)}`],
    ['Parada circulatoria total', 'Rara vez', `Suele realizarse ${K8(918)}`],
    ['Volumen de cebado / volemia', '25–33%', `150–300%; se añaden sangre y albúmina ${K8(918)}`],
    ['Presión de perfusión', '50–80 mm Hg', `20–50 mm Hg ${K8(918)}`],
    ['Flujo de la bomba', '50–65 mL/kg/min', `Desde 0 (parada) hasta 200 mL/kg/min ${K8(918)}`],
    ['Efecto de elegir α-stat o pH-stat', 'Mínimo en hipotermia moderada', `Marcado en hipotermia profunda ${K8(918)}`],
    ['PaCO<sub>2</sub> medida', '30–45 mm Hg', `20–80 mm Hg ${K8(918)}`],
    ['Hipoglucemia', 'Rara; requiere una lesión hepática importante', `Frecuente; el glucógeno hepático es escaso ${K8(918)}`],
    ['Hiperglucemia', 'Frecuente; se controla fácilmente con insulina', `Menos frecuente; tras la insulina puede haber hipoglucemia de rebote ${K8(918)}`]
  ])}
  <p>La adición de glucosa, la posición de la cánula, las colaterales aortopulmonares y la edad del paciente también influyen en la función de los órganos. En el adulto las cánulas alteran menos la aurícula y la aorta, y su posición es más predecible. ${K8(918)}</p>
  <div class="card">
    <h3>Factores modificables en el daño del sistema nervioso central</h3>
    <ul>
      <li>Embolia de aire o de partículas ${K8(919)}</li>
      <li>Velocidad y profundidad del enfriamiento central; parada circulatoria hipotérmica profunda (PCHP) ${K8(919)}</li>
      <li>Lesión por reperfusión e inflamación ${K8(919)}</li>
      <li>Velocidad de recalentamiento, hipertermia ${K8(919)}</li>
      <li>Hiperglucemia e hiperoxia ${K8(919)}</li>
      <li>Manejo del pH y del hematocrito durante la CEC ${K8(919)}</li>
    </ul>
  </div>
</section>

<section class="wrap blk ders-sec" id="kl37c-yontem">
  <h2>La hipotermia protege el órgano, pero espesa la sangre</h2>
  <p class="intro">La viscosidad de la sangre fría aumenta. La dilución compensa este aumento, pero reduce la capacidad de transporte de oxígeno. ${K8(919)}</p>
  ${sekil('kapiller', 'Cambie la temperatura y el hematocrito: ¿qué ocurre en el capilar?', `La velocidad del flujo y el tamaño de los grupos de hematíes son esquemáticos; la fuente no da cifras. ${K8(919)}`)}
  ${tablo(['Método', '¿Para quién?', '¿Qué aporta y a qué precio?'], [
    ['Hipotermia moderada, 25–32 °C', `Método principal en niños mayores y adolescentes; reparaciones sencillas como CIA y CIV no complicada ${K8(919)}`, `La canulación bicava reduce el retorno de sangre a la aurícula derecha y mejora la visión intracardiaca. En el recién nacido y el lactante es técnicamente difícil y puede causar inestabilidad hemodinámica breve. ${K8(919)}`],
    ['Hipotermia profunda, 18 °C', `Recién nacidos y lactantes que requieren reparación compleja; algunos niños mayores con enfermedad grave del arco ${K8(919)}`, `El flujo de la bomba puede reducirse a 50 mL/kg/min; el campo queda casi exangüe. ${K8(919)}`],
    ['PCHP', `Detención completa de la circulación en hipotermia profunda ${K8(919)}`, `Puede retirarse la cánula auricular o aórtica; la reparación en un campo exangüe y sin cánulas es más precisa. El órgano de mayor riesgo es el cerebro. ${K8(919)}`]
  ])}
  <p>La elección depende de las condiciones quirúrgicas, del tamaño del paciente, del tipo de operación y del efecto fisiológico esperado. Las técnicas de perfusión regional pueden ser una alternativa a la CEC con hipotermia profunda, pero se necesitan más estudios. ${K8(919)}</p>
  <h3>Las dos caras de la hemodilución</h3>
  <ul>
    <li><b>Ventaja:</b> reduce el uso de sangre homóloga y la viscosidad, y mejora la microcirculación. Cuando se combinan la hipotermia y el flujo no pulsátil, los vasos pequeños pueden obstruirse y muchos tejidos pueden quedar hipoperfundidos. ${K8(919)}</li>
    <li><b>Inconveniente:</b> reduce la presión de perfusión. Al aumentar el flujo sanguíneo cerebral (FSC), puede aumentar la carga de microémbolos que llega al cerebro. Disminuye la capacidad de transporte de O<sub>2</sub>. ${K8(919)}</li>
    <li>El grado de dilución adecuado para un nivel dado de hipotermia no está bien definido. ${K8(919)}</li>
  </ul>
</section>

<section class="wrap blk ders-sec" id="kl37c-prime">
  <h2>El cebado puede superar la volemia del lactante</h2>
  <p class="intro">En el recién nacido y el lactante, el cebado puede superar el 200% de la volemia. En los circuitos de bajo volumen, con oxigenador pequeño y tubos finos, en cambio, no supera la volemia de un recién nacido pequeño. ${K8(918)}</p>
  ${sekil('devre', '¿Dónde se almacena el volumen en un circuito pediátrico de bajo volumen?')}
  <p>Los componentes principales son cristaloide, coloide y, si hace falta, sangre de banco para alcanzar el hematocrito adecuado a la temperatura. Si se añade mucha sangre de banco, aumentan los electrolitos, la glucosa y el lactato; si se añade poca, pueden quedar bastante bajos. El calcio suele ser muy bajo y puede contribuir a que la frecuencia cardiaca disminuya rápidamente al iniciarse la CEC. ${K8(919)}</p>
  ${tablo(['Componente', '¿Por qué se añade?', 'Precaución'], [
    ['Hematíes', `Mantener el hematocrito tras la dilución como mínimo en 20–25% y, en el paciente cianótico, generalmente más alto ${K8(919)}`, `Todo producto sanguíneo eleva notablemente la glucosa del cebado; si hay isquemia cerebral, la hiperglucemia puede aumentar el riesgo de daño. ${K8(919)}`],
    ['Plasma fresco congelado', `Corregir los niveles de procoagulantes ${K8(919)}`, `La sangre total puede sustituir a los hematíes y al plasma. En un circuito de bajo volumen, el perfusionista y el anestesista comparten una sola unidad y se reduce el número de donantes. ${K8(919)}`],
    ['Albúmina', `En estudios experimentales, una concentración baja de proteínas plasmáticas altera el flujo linfático y aumenta la fuga capilar. ${K8(919)}`, `En el adulto no ha cambiado el resultado; un estudio sugiere que una presión coloidosmótica normal podría mejorar la supervivencia en el lactante. ${K8(919)}`],
    ['Manitol', `Diuresis osmótica; eliminar los radicales libres de O<sub>2</sub> ${K8(919)}`, '–'],
    ['Tampón', `Bicarbonato sódico o THAM ${K8(919)}`, '–'],
    ['Esteroide', `Estabilizar la membrana, atenuar la inflamación y la caída del GC, mejorar el equilibrio hídrico (teórico) ${K8(919)}`, `Eleva la glucosa y puede suprimir la inmunidad. En recién nacidos sometidos a Norwood, los datos retrospectivos muestran asociación con menor supervivencia; su uso es controvertido. ${K8(919)}`]
  ])}
</section>

<section class="wrap blk ders-sec" id="kl37c-hct">
  <h2>Calcule el hematocrito de la mezcla y el volumen de hematíes que debe añadir</h2>
  <p class="intro">Con un cebado sin sangre, el volumen de hematíes del paciente no cambia; lo que crece es el volumen en el que se distribuyen. Las dos fórmulas salen de esta única idea. ${K8(920)}</p>
  ${sekil('hct', 'Introduzca los valores de su paciente', `Los límites de los deslizadores y los valores son de ejemplo. En el cálculo, el cebado total es fijo. Introduzca el hematocrito en la fórmula como fracción (30% = 0,30). ${K8(920)}`)}
  <div class="cols">
    <div class="card">
      <h3>1. Hematocrito con cebado sin sangre</h3>
      <p><b>Hct<sub>CEC</sub> = (Vsang<sub>pac</sub> × Hct<sub>pac</sub>) / (Vsang<sub>pac</sub> + VCT)</b> ${K8(920)}</p>
      <p>Vsang<sub>pac</sub> es la volemia del paciente (kg × mL/kg estimados), VCT es el volumen total de cebado y Hct<sub>pac</sub> es el hematocrito inicial. Es útil en niños mayores y adolescentes. ${K8(920)}</p>
    </div>
    <div class="card">
      <h3>2. Hematíes que añadir para alcanzar el objetivo</h3>
      <p><b>Hematíes (mL) = (Vsang<sub>pac</sub> + VCT) × Hct<sub>deseado</sub> − Vsang<sub>pac</sub> × Hct<sub>pac</sub></b> ${K8(920)}</p>
      <p>En el recién nacido y el lactante, si no se alcanza el objetivo del 25–30% con un cebado sin sangre, hay que añadir sangre de banco al cebado. ${K8(920)}</p>
    </div>
  </div>
  <p><b>Ejemplo de cálculo.</b> En un lactante con volemia de 320 mL y hematocrito de 40%, con 320 mL de cebado sin sangre: 128 / 640 = 20%. Si el objetivo es 30%, se necesitan 640 × 0,30 − 128 = 64 mL de hematíes. ${K8(920)}</p>
  <div class="note plain"><b>Nota del Atlas.</b> La fórmula del libro da el volumen de hematíes puros. ${K8(920)} Para el volumen de concentrado, divida el resultado por el hematocrito de la unidad (como fracción) y cuente ese volumen dentro del cebado total.</div>
  <h3>¿Por qué el objetivo es 25–30% y no 20%?</h3>
  <p>Jonas y colaboradores aleatorizaron a lactantes menores de 9 meses a un hematocrito de 20% o de 30%. En el grupo con el valor más bajo: ${K8(920)}</p>
  <ul>
    <li><b>Precozmente:</b> el IC fue menor, la concentración de lactato fue mayor 1 h después de la CEC y el agua corporal total aumentó más el primer día. ${K8(920)}</li>
    <li><b>Al año:</b> el desarrollo mental fue similar, pero la puntuación de desarrollo psicomotor fue significativamente menor; se observaron puntuaciones 2 desviaciones estándar por debajo de la media. ${K8(920)}</li>
  </ul>
  <p>En el modelo animal, con un hematocrito inferior a 10% el aporte de O<sub>2</sub> fue insuficiente; con más de 30% la recuperación cerebral tras la PCHP fue buena. En la hipotermia profunda, sobre todo para el recalentamiento tras la parada, se prefiere un valor cercano a 30%. Según el libro, la mayoría de los centros mantienen alrededor de 25–30% en la CEC, porque la autorregulación cerebral se altera en la hipotermia profunda y tras la PCHP. ${K8('919–920')}</p>
  ${tablo(['Después de la CEC', 'Hematocrito'], [
    ['Recién nacido, hipoxemia residual, disfunción miocárdica moderada–grave', `40% o más es útil ${K8(920)}`],
    ['Corrección fisiológica y función miocárdica muy buena', `Puede tolerarse 25–30% ${K8(920)}`],
    ['Disfunción miocárdica leve–moderada', `Entre estos dos niveles, la decisión se toma con cautela ${K8(920)}`]
  ])}
  <p>El valor óptimo tras la CEC no se conoce con certeza. La decisión se toma según la anatomía y la función tras la reparación. En un paciente con corrección fisiológica, función ventricular moderada y hemodinámica estable, valore con cuidado los riesgos de la transfusión en el periodo inicial. ${K8(920)}</p>
</section>

<section class="wrap blk ders-sec" id="kl37c-gaz">
  <h2>¿α-stat o pH-stat? En el lactante la cuestión es el enfriamiento del cerebro</h2>
  <p class="intro">El principio ácido–base de ambos métodos está en <a href="#/dersler/klinik/04c">04c</a>. El núcleo del debate pediátrico es si el aumento del FSC que produce añadir CO<sub>2</sub> es un beneficio o un riesgo. ${K8(920)}</p>
  ${sekil('gaz', 'Añada CO₂ al oxigenador y vigile los vasos cerebrales', `El calibre de los vasos y el número de émbolos son esquemáticos. La fuente no compara las velocidades de enfriamiento. ${K8(920)}`)}
  <ul>
    <li><b>Fundamento del pH-stat.</b> Durante el enfriamiento se añade CO<sub>2</sub> a la mezcla de gases; el FSC aumenta y la oxigenación del tejido cerebral y el resultado pueden mejorar. ${K8(920)}</li>
    <li><b>Microembolia.</b> En el adulto se considera el principal riesgo de daño cerebral. Como el lactante no tiene aterosclerosis, se piensa que este riesgo es menor. ${K8(920)}</li>
  </ul>
  <div class="note plain"><b>Nota del Atlas.</b> El texto en turco considera el pH-stat «óptimo» en el adulto, en quien destaca el riesgo de microembolia. ${K8(920)} En la hipotermia moderada se prefiere generalmente el α-stat en el adulto.</div>
  <p><b>Estudio del Hospital Infantil de Boston.</b> Lactantes menores de 9 meses sometidos a reparación biventricular con CEC con hipotermia profunda fueron aleatorizados a uno de los dos métodos. ${K8(920)}</p>
  <ul>
    <li><b>Corto plazo:</b> con pH-stat hubo menos morbilidad postoperatoria y la primera actividad electroencefalográfica volvió antes. En la transposición de las grandes arterias se acortaron la intubación y la estancia en cuidados intensivos. ${K8(920)}</li>
    <li><b>A los 2 y 4 años:</b> ninguno de los dos métodos se asoció claramente con un neurodesarrollo mejor o peor. ${K8(920)}</li>
  </ul>
</section>

<section class="wrap blk ders-sec" id="kl37c-kanul">
  <h2>La posición de la cánula influye en la perfusión de los órganos</h2>
  <p class="intro">En el recién nacido, la presión arterial durante la CEC es de 20–40 mm Hg. Una cánula grande y rígida lesiona u obstruye con facilidad la vena flexible; la presión de perfusión cae rápidamente. ${K8(920)}</p>
  ${sekil('kanul', 'Posición de las cánulas y signos de alarma')}
  ${tablo(['Problema', 'Consecuencia', '¿Qué se busca?'], [
    ['Obstrucción de la vena cava inferior (VCI)', `Se impide el retorno venoso esplácnico: ascitis; hipoperfusión mesentérica, renal y hepática ${K8(920)}`, `En un lactante con ascitis inexplicada, prevea disfunción renal, hepática y digestiva. ${K8(920)}`],
    ['Obstrucción de la vena cava superior (VCS)', `Edema cerebral; descenso regional o global del FSC; enfriamiento insuficiente del cerebro ${K8(920)}`, `Mida la presión de la VCS en el catéter yugular interno y busque edema en la cabeza. ${K8('920–921')}`],
    ['Desplazamiento de la cánula aórtica a la arteria innominada', `La sangre va selectivamente al lado derecho del cerebro. ${K8(921)}`, `Gran diferencia de flujo entre los hemisferios derecho e izquierdo ${K8(921)}`],
    ['Dirección de la punta de la cánula aórtica', `La sangre se dirige hacia abajo por la aorta o, por efecto Venturi, se desvía de la circulación cerebral. ${K8(921)}`, `La misma diferencia entre hemisferios ${K8(921)}`],
    ['Ductus arterioso persistente (DAP) grande o colateral aortopulmonar', `La sangre se desvía de la circulación sistémica a la pulmonar; disminuyen el FSC y el enfriamiento del cerebro. ${K8(921)}`, `El ductus se controla justo antes o después de iniciar la CEC; si es posible, las colaterales se embolizan antes en el laboratorio de cateterismo. ${K8(921)}`]
  ])}
  <p>Vigile el retorno venoso junto con el perfusionista. Una diferencia excesiva de temperatura entre los miembros superiores e inferiores sugiere un problema de la cánula venosa. El riesgo es especialmente alto con una VCS izquierda persistente y con una VCI interrumpida con continuación por la vena ácigos. ${K8(921)}</p>
  <p>En la atresia aórtica o la interrupción del arco aórtico, la colocación cambia. Se puede canular la arteria pulmonar principal y ocluir temporalmente sus ramas, de modo que la perfusión sistémica se realice a través del DAP; a veces se canulan juntas la aorta ascendente y la arteria pulmonar principal. ${K8(921)}</p>
</section>

<section class="wrap blk ders-sec" id="kl37c-baslatma">
  <h2>En el recién nacido, primero la bomba arterial y después la pinza venosa</h2>
  <p class="intro">La línea venosa no se abre sin que haya flujo aórtico. Así se evita la posible pérdida de sangre en caso de disección aórtica o de mala colocación de la cánula. ${K8(921)}</p>
  ${sekil('basla', 'Aplique la secuencia de entrada en CEC', `Los niveles de llenado son esquemáticos. ${K8(921)}`)}
  <ol>
    <li>La bomba arterial se pone en marcha lentamente y se comprueba el flujo anterógrado. ${K8(921)}</li>
    <li>Se abre la pinza venosa; la sangre fluye desde la aurícula derecha al oxigenador. Si el drenaje supera el flujo aórtico, el volumen intravascular cae de golpe. ${K8(921)}</li>
    <li>Cuando se confirma la posición de la cánula, se aumenta el flujo. Cuando el cebado a 18–22 °C toca el miocardio, la frecuencia cardiaca disminuye de inmediato y el corazón se detiene rápidamente; en el lactante casi normotérmico se pasa pronto al flujo completo. ${K8(921)}</li>
    <li>Se comprueban las conexiones del circuito, la perfusión miocárdica y la descompresión del corazón. ${K8(921)}</li>
  </ol>
  <div class="cols">
    <div class="card">
      <h3>¿Cuándo se reduce el flujo?</h3>
      <p>Si el retorno venoso disminuye o si aumenta la presión de la línea arterial o la presión arterial media (PAM). Una presión alta en la línea sugiere una mala posición o un acodamiento de la cánula arterial. Un retorno insuficiente sugiere el mismo problema en la cánula venosa. ${K8(921)}</p>
      <p>La diferencia de altura entre el paciente y el oxigenador y el diámetro de la cánula y de la línea determinan la velocidad de drenaje; a veces el drenaje se asiste con vacío. ${K8(921)}</p>
    </div>
    <div class="card">
      <h3>Si el ventrículo se distiende</h3>
      <p>El corazón del lactante, de baja distensibilidad (compliancia), tolera mal una precarga excesiva. Reduzca el flujo de la bomba y recoloque la cánula venosa; si es necesario, se coloca una pequeña cánula de descompresión o un catéter de aspiración de cardiotomía en la cavidad adecuada. ${K8(921)}</p>
      <p>Administrar líquido frío desde la bomba antes de la CEC, con el equipo sin preparar, puede causar bradicardia y alteración de la contractilidad. ${K8(921)}</p>
    </div>
  </div>
  <p>Como la enfermedad coronaria es rara, el miocardio se enfría de forma homogénea mientras la cánula no altere las coronarias. ${K8(921)} Las recomendaciones de flujo de la bomba para el niño se basan en la masa corporal y en los signos de perfusión eficaz: gasometría arterial, equilibrio ácido–base y consumo de O<sub>2</sub> de todo el cuerpo. Como el metabolismo disminuye en la hipotermia, el flujo también puede reducirse. ${K8(921)}</p>
</section>

<section class="wrap blk ders-sec" id="kl37c-dhsa">
  <h2>PCHP: un campo exangüe y un tiempo cuyo límite se desconoce</h2>
  <p class="intro">El fundamento de la PCHP es que el frío enlentece el metabolismo. Cada descenso de 10 °C reduce el consumo de O<sub>2</sub> del cuerpo entero y del cerebro 2–2,5 veces; la relación de la velocidad de reacción con la temperatura la describe la ecuación de Arrhenius. ${K8(921)}</p>
  ${sekil('cyt', 'Cerebro antes y después de la PCHP: CMRO₂ y citocromo aa₃', `CMRO₂ es la tasa de consumo cerebral de O₂. Las medias de la Figura 78.9 se han leído de forma aproximada. No se muestran barras de error. Los momentos de medición no están definidos. ${K8(922)}`)}
  <p>La técnica proporciona un campo exangüe y sin cánulas en la cardiopatía congénita compleja y, en general, acorta el tiempo total de CEC. El <em>flujo bajo</em> en hipotermia profunda, en cambio, protege de tres maneras: disminuye el metabolismo, dirige el flujo a los órganos vitales y aumenta la extracción tisular de O<sub>2</sub>. ${K8(921)}</p>
  <h3>¿Qué ocurre en el cerebro?</h3>
  <ul>
    <li>La producción de lactato y piruvato indica riesgo de isquemia–reperfusión en todos los órganos; el más sensible es el cerebro. ${K8(922)}</li>
    <li>Cambian el electroencefalograma y los potenciales evocados de tronco y corticales. La alteración de los potenciales evocados parece relacionada con la duración. ${K8(922)}</li>
    <li>En el recién nacido y el lactante pequeño, el FSC y el metabolismo están suprimidos durante la reperfusión. La autorregulación se pierde; la perfusión cerebral depende de la bomba y, probablemente, de la hemodinámica posterior a la CEC. ${K8(922)}</li>
  </ul>
  <h3>¿Existe un tiempo seguro?</h3>
  <p>No se ha establecido un límite claro. Se acepta el daño neurológico de una PCHP continua muy prolongada. Los estudios no coinciden sobre la asociación entre una PCHP breve y un desenlace desfavorable. El efecto no es lineal con el tiempo; varía con el paciente y con factores preoperatorios y postoperatorios. ${K8(922)} En 549 pacientes sometidos a Norwood de fase 1 con PCHP, una parada de más de 45 min fue un factor de riesgo de mortalidad a los 30 días. ${K8(922)}</p>
  <h3>Perfusión cerebral regional</h3>
  <p>El objetivo es evitar o acortar la PCHP manteniendo la perfusión cerebral continua durante la reparación del arco o intracardiaca. A cambio, la CEC se alarga, y una CEC larga también empeora los resultados precoces y tardíos. Se debate qué estrategia es preferible. ${K8(922)}</p>
  ${tablo(['Estudio', 'Perfusión', 'Consecuencia'], [
    ['Wypij, no aleatorizado; paliación de fase 1, 29 lactantes', '30–40 mL/kg/min en 9 lactantes', `Desarrollo mental y psicomotor sin diferencias a la edad de 1 año ${K8(922)}`],
    ['Aleatorizado; ventrículo único, 77 pacientes', '20 mL/kg/min, en comparación con la PCHP', `La supervivencia al alta (88%) y a 1 año (75%) fue similar. En el grupo de perfusión las puntuaciones tendieron a ser más bajas, sin diferencias significativas ${K8(922)}`]
  ])}
  <p>En el Norwood, la perfusión de tres regiones alimenta las coronarias desde la aorta proximal, el lecho esplácnico desde la aorta torácica distal y el cerebro desde la arteria innominada. ${K8(922)} El arco se repara a mayor temperatura, con el corazón latiendo, de distal a proximal. El objetivo es reducir la isquemia coronaria y esplácnica y los efectos de la hipotermia. ${K8(922)} La técnica está dibujada en <a href="#/dersler/klinik/37a">37a</a>. Para confirmar su beneficio teórico se necesitan estudios mayores y de más larga duración. ${K8(922)}</p>
</section>

<section class="wrap blk ders-sec" id="kl37c-glukoz">
  <h2>Glucosa: tanto el exceso como el defecto pueden dañar el cerebro isquémico</h2>
  <p class="intro">Sin O<sub>2</sub>, el metabolismo de la glucosa primero consume ATP y después lo produce. Por eso, en la isquemia, la hiperglucemia puede agravar el déficit energético. ${K8(922)}</p>
  ${sekil('glukoz', '¿Qué les pasa a la glucosa y al lactato en la neurona isquémica?', `El nivel de ATP es esquemático; los «2 ATP» proceden de la fuente. ${K8(922)}`)}
  <div class="cols">
    <div class="card">
      <h3>Hiperglucemia</h3>
      <ul>
        <li>En la isquemia el ATP puede agotarse con rapidez, y el lactato acumulado inhibe la glucólisis y enlentece la producción anaerobia de ATP. ${K8(922)}</li>
        <li>Hay muy pocas pruebas que la relacionen con un mal resultado neurológico durante la CEC o la PCHP en el niño. ${K8(922)}</li>
        <li>En el síndrome del corazón izquierdo hipoplásico (SCIH) se ha encontrado asociada con necrosis cerebral extensa y hemorragia intraventricular tras la fase 1. También se asocian la hipoxia, la presión arterial baja y la trombocitopenia; se desconoce si la glucosa es la causa o solo un marcador. ${K8('922–923')}</li>
      </ul>
    </div>
    <div class="card">
      <h3>Hipoglucemia</h3>
      <ul>
        <li>El recién nacido tiene poco glucógeno y poca gluconeogénesis. En la coartación crítica, el SCIH y la estenosis aórtica crítica, la perfusión hepática también es baja. Para mantener la normoglucemia puede ser necesaria una infusión de dextrosa al 20–30% antes de la CEC. ${K8(923)}</li>
        <li>El niño mayor con bajo GC que recibe dosis altas de inotrópicos (miocardiopatía, previo al trasplante, paciente postoperatorio crítico) también tiene un riesgo elevado. ${K8(923)}</li>
        <li>En la hipotermia profunda, incluso una hipoglucemia leve puede alterar la autorregulación y aumentar el daño cortical. ${K8(923)}</li>
      </ul>
    </div>
  </div>
  <p>En el perro, una hipoglucemia de 30 mg/dL provocada con insulina no modificó el electroencefalograma (EEG); al añadir 10 min de hipocapnia, el EEG se aplanó. En este modelo, la hipoglucemia por sí sola no produce pérdida del EEG normalmente por encima de 8 mg/dL. ${K8(923)}</p>
  <p>La implicación clínica es importante: al salir de la CEC, la hiperventilación para reducir la resistencia vascular pulmonar (RVP) puede agravar el daño hipoglucémico. Vigile la glucosa y mantenga la normoglucemia con rigor. ${K8(923)}</p>
</section>

<section class="wrap blk ders-sec" id="kl37c-organ">
  <h2>Riñón y pulmón: exceso de agua, capilares con fuga</h2>
  <p class="intro">La cardioplejía protege el corazón, no el pulmón. La hemodilución reduce la presión oncótica, mientras que la inflamación hace permeable la membrana alveolocapilar. ${K8('923–924')}</p>
  ${sekil('akciger', 'Explore capa por capa el daño de la membrana alveolocapilar', `La cantidad de edema es esquemática. ${K8('923–924')}`)}
  ${tablo(['Órgano', 'Causa', 'Hallazgo'], [
    ['Riñón', 'Órgano inmaduro, nefropatía previa, bajo GC tras la CEC, PCHP', `Disminución de la tasa de filtración glomerular (TFG) y necrosis tubular aguda ${K8(923)}`],
    ['Pulmón', 'Daño endotelial, fuga capilar, activación del complemento, degranulación de leucocitos', `Distensibilidad y capacidad residual funcional reducidas, gradiente A–a aumentado ${K8(923)}`],
    ['Sistema nervioso central tras la PCHP', 'Pérdida de la autorregulación, metabolismo y FSC suprimidos, acidosis celular, vasoparesia cerebral', `Convulsiones, retraso del desarrollo, coreoatetosis, dificultades de aprendizaje, trastorno del comportamiento ${K8(923)}`]
  ])}
  <h3>Riñón</h3>
  <ul>
    <li><b>Mecanismo.</b> La hipotermia, el flujo no pulsátil y una PAM baja aumentan la angiotensina, la renina, las catecolaminas y la hormona antidiurética; los vasos renales se contraen y el flujo sanguíneo renal disminuye. ${K8(923)}</li>
    <li><b>¿Qué factores predicen la disfunción renal?</b> En el libro, la asociación más fuerte es con la alteración renal preoperatoria y un descenso marcado del GC tras la CEC. No se ha encontrado relación con el flujo bajo, la presión baja o la perfusión no pulsátil. Las causas de la alteración preoperatoria son la nefropatía primaria, el bajo GC y el contraste. ${K8(923)}</li>
    <li><b>Frecuencia.</b> La incidencia de lesión renal aguda es del 20–60% según el criterio; el resultado común son la oliguria y el aumento de la creatinina. ${K8(923)}</li>
    <li><b>Dosis de diuréticos del libro.</b> Para la diuresis tras la CEC se citan furosemida 1–2 mg/kg o ácido etacrínico 1 mg/kg cada 4–6 h. No se indica la vía de administración. ${K8(923)}</li>
    <li><b>Tras la PCHP.</b> La oliguria o anuria de 24 h puede resolverse en las 12–24 h siguientes. En este caso, el libro indica que el diurético solo es eficaz cuando se reanuda la diuresis espontánea. ${K8(923)}</li>
    <li><b>Sobrecarga de líquidos.</b> En el recién nacido y el niño pequeño, la TFG, el aclaramiento de creatinina y la concentración medular son bajos. El agua se acumula en el pulmón y el corazón, y dificulta la desconexión del ventilador. La ultrafiltración durante el recalentamiento o tras la CEC reduce el agua corporal total y el tiempo de ventilación. ${K8(923)}</li>
  </ul>
  <div class="note plain"><b>Nota del Atlas.</b> El libro también menciona el uso conjunto. ${K8(923)} Según la información de producto de EE. UU., estos dos fármacos no deben usarse juntos por el riesgo de ototoxicidad, y el ácido etacrínico por vía oral está contraindicado en lactantes.</div>
  <h3>Pulmón</h3>
  <ul>
    <li><b>Dos vías.</b> Vía inflamatoria: activación de leucocitos y complemento. Vía mecánica: pérdida de surfactante, atelectasia, desajuste ventilación–perfusión, pérdida de volumen. ${K8('923–924')}</li>
    <li><b>Resultado.</b> Disminuyen tanto la distensibilidad estática como la dinámica. La acumulación de plaquetas y los mediadores alteran la microcirculación y elevan la RVP. ${K8(924)}</li>
    <li><b>Causas más frecuentes.</b> Atelectasia y aumento de la fuga capilar. La UFM es bastante eficaz para reducir el agua pulmonar y la morbilidad pulmonar. ${K8(924)}</li>
  </ul>
</section>

<section class="wrap blk ders-sec" id="kl37c-stres">
  <h2>La respuesta al estrés alcanza su pico en el recalentamiento</h2>
  <p class="intro">La profundidad de la anestesia suprime esta respuesta. El objetivo es atenuarla; puede no ser necesario eliminarla por completo. ${K8(924)}</p>
  ${sekil('stres', 'Hormonas del estrés y profundidad de la anestesia durante la CEC', `La curva es esquemática; la fuente solo indica que el pico ocurre en el recalentamiento y que la profundidad lo suprime. ${K8(924)}`)}
  <div class="cols">
    <div class="card">
      <h3>¿Por qué aumenta?</h3>
      <p><b>Liberación:</b> contacto con superficies sin endotelio, flujo no pulsátil, presión baja, hemodilución, hipotermia, anestesia superficial. ${K8(924)}</p>
      <p><b>Falta de aclaramiento:</b> aclaramiento renal y hepático enlentecido, daño miocárdico, pulmón excluido de la circulación. El pulmón aclara la mayor parte de estas hormonas. ${K8(924)}</p>
      <p>Se liberan catecolaminas, cortisol, hormona del crecimiento, prostaglandinas, complemento, glucosa, insulina y endorfinas. ${K8(924)}</p>
    </div>
    <div class="card">
      <h3>¿Qué hace?</h3>
      <ul>
        <li>Daño miocárdico: catecolaminas ${K8(924)}</li>
        <li>Hipertensión sistémica y pulmonar: catecolaminas, prostaglandinas ${K8(924)}</li>
        <li>Daño del endotelio pulmonar: complemento, prostaglandinas ${K8(924)}</li>
        <li>Reactividad vascular pulmonar: tromboxano ${K8(924)}</li>
      </ul>
    </div>
  </div>
  <p>Se ha demostrado el beneficio de suprimirla con fentanilo en el prematuro con ligadura del DAP y con sufentanilo en el recién nacido con cardiopatía congénita (CC) compleja. Por otra parte, la liberación de catecolaminas puede ser una adaptación vital al nacer. Se desconoce hasta qué punto depende de ella la hemodinámica del recién nacido con enfermedad aguda. ${K8(924)}</p>
  <h3>Anestesia durante la CEC</h3>
  <ul>
    <li><b>Opciones:</b> anestésico inhalatorio continuo desde un vaporizador conectado al oxigenador, infusión de dexmedetomidina, opioide titulado o infusión de opioide ± benzodiazepina. ${K8(924)}</li>
    <li><b>Técnica basada en opioides:</b> en comparación con el halotano, reduce la hormona del estrés, la acidosis metabólica y el lactato; puede preferirse en la CC compleja. Dosis muy altas de fentanilo o sufentanilo requieren ventilación postoperatoria; hoy es poco frecuente. ${K8(924)}</li>
    <li><b>Anestésico inhalatorio:</b> el halotano o el isoflurano que queden al final de la CEC pueden dificultar la separación por una depresión miocárdica transitoria. ${K8(924)}</li>
  </ul>
</section>

<section class="wrap blk ders-sec" id="kl37c-ayrilma">
  <h2>Finalización de la CEC: si hay dificultad, localice la causa</h2>
  <p class="intro">Si la separación es difícil, el diagnóstico se hace antes de salir del quirófano. Salir con un defecto residual importante reduce la supervivencia y aumenta la morbilidad. ${K8('924–925')}</p>
  ${sekil('hava', 'Tabique «en nieve» en eje corto: aire intramiocárdico', `Eje corto esquemático; los hallazgos proceden de la Figura 78.10. ${K8(925)}`)}
  <div class="cols">
    <div class="card">
      <h3>Criterios de separación</h3>
      <ul>
        <li>El corazón se valora directamente y la presión de llenado auricular derecha o izquierda es adecuada. ${K8(924)}</li>
        <li>El paciente está totalmente recalentado, el equilibrio ácido–base es normal, la frecuencia cardiaca es adecuada y el ritmo es sinusal. ${K8(924)}</li>
        <li>Se detiene el drenaje venoso. La cánula arterial se deja colocada para administrar lentamente la sangre que queda en la bomba. ${K8(924)}</li>
        <li>La función se vigila por observación directa, con un catéter auricular transtorácico o yugular interno percutáneo y con ecocardiografía. En la pulsioximetría, una saturación baja o la pérdida del pulso sugieren un GC muy bajo y una RVS elevada. ${K8(924)}</li>
      </ul>
    </div>
    <div class="card">
      <h3>Si no se puede separar, tres diagnósticos</h3>
      <ol>
        <li>Defecto residual que requiere reparación ${K8(924)}</li>
        <li>Hipertensión arterial pulmonar ${K8(924)}</li>
        <li>Disfunción del ventrículo derecho o izquierdo ${K8(924)}</li>
      </ol>
      <p>Dos herramientas, solas o combinadas. El «cateterismo intraoperatorio» muestra el gradiente de presión retirando el catéter o con una aguja, y el cortocircuito (shunt) mediante la saturación de O<sub>2</sub>. La ecocardiografía Doppler visualiza la estructura y la función. Ante un defecto estructural se vuelve a la CEC. ${K8(924)}</p>
    </div>
  </div>
  <p>La ecocardiografía también muestra la alteración regional de la motilidad de la pared por isquemia o por aire intramiocárdico, y el resultado del tratamiento. En el caso descrito en la fuente, la fenilefrina aumentó la presión de perfusión sistémica y coronaria; el aire se eliminó y el movimiento de la pared volvió a la normalidad. ${K8(925)} La crisis hipertensiva pulmonar y el soporte ventricular están en <a href="#/dersler/klinik/37d">37d</a>.</p>
</section>

<section class="wrap blk ders-sec" id="kl37c-uf">
  <h2>Ultrafiltración: eliminar agua y moléculas pequeñas</h2>
  <p class="intro">La membrana semipermeable elimina el agua del plasma y las sustancias de bajo peso molecular. El objetivo es prevenir la disfunción de órganos y mejorar la oxigenación. ${K8(925)}</p>
  ${sekil('lif', 'Elija el método: ¿qué sale del filtro y qué se repone?', `Los volúmenes y las concentraciones son esquemáticos. ${K8('925–926')}`)}
  <p>En el enfriamiento, la dilución es útil, porque la temperatura y el hematocrito son los principales determinantes de la viscosidad. También influyen el modo de perfusión, la aspiración de cardiotomía, la bomba de rodillos y las fuerzas de tensión del circuito. El cambio viscoelástico persiste tras la CEC. Después, esa misma agua se filtra a los tejidos al aumentar la permeabilidad vascular por la inflamación; los más afectados son el corazón, el pulmón y el cerebro. ${K8(925)}</p>
  <p>Además de la superficie extraña, la isquemia, la hipotermia profunda, el recalentamiento y el traumatismo quirúrgico también desencadenan la inflamación. Las toxinas del complemento, las aminas vasoactivas y citocinas como el factor de necrosis tumoral α (TNF-α) aumentan la permeabilidad vascular. ${K8(925)}</p>
  <p>El objetivo de los tres métodos durante la CEC es común: eliminar el exceso de líquido y los mediadores, concentrar la sangre y llevar los electrolitos a un nivel seguro. ${K8(926)}</p>
  ${tablo(['Método', '¿Cuándo?', '¿Cómo y para qué?'], [
    ['Ultrafiltración del cebado', 'Antes de la CEC, cuando se han añadido hematíes al cebado', `Sustituye el cristaloide por el cebado con sangre, lleva el pH y los electrolitos a un nivel seguro y elimina los mediadores de la sangre del donante. ${K8(925)}`],
    ['Convencional (UFC)', 'En cualquier fase de la CEC', `El filtro se conecta a la línea venosa o al reservorio. Su uso habitual es extraer un volumen de líquido igual al de cardioplejía administrada. La extracción excesiva reduce el nivel del reservorio. ${K8(925)}`],
    ['Balance cero', 'Durante la CEC', `Se repone cristaloide en lugar del líquido extraído; el volumen neto no cambia. ${K8(925)}`],
    ['Dilucional', 'Durante la CEC, cuando un electrolito como el potasio se eleva', `La mitad del ultrafiltrado extraído se repone con suero fisiológico y el electrolito se diluye. ${K8('925–926')}`],
    ['Modificada (UFM)', 'Tras separarse de la CEC', `La sangre del paciente y la del circuito se concentran juntas. ${K8(926)}`]
  ])}
</section>

<section class="wrap blk ders-sec" id="kl37c-muf">
  <h2>UFM: revertir la dilución tras la CEC</h2>
  <p class="intro">En la UFM, descrita por Naik y colaboradores en 1991, la sangre se toma de la cánula aórtica y se devuelve por la línea venosa (arteriovenosa) o se toma de la vena y se devuelve a la aurícula (venovenosa). ${K8(926)}</p>
  ${sekil('muf', 'Siga la sangre en el circuito de UFM arteriovenosa', `El flujo sanguíneo y los cambios del hematocrito son esquemáticos. El libro da el flujo sanguíneo como 10–30 mL/kg sin indicar la unidad de tiempo. ${K8(926)}`)}
  <ul>
    <li><b>Trayecto.</b> La sangre extraída de la cánula aórtica pasa por el filtro junto con la sangre que queda en el reservorio venoso y el oxigenador. ${K8(926)}</li>
    <li><b>Flujo.</b> La bomba de rodillos hace pasar la sangre por el filtro. Con flujo lento el cambio de volumen es más gradual y, probablemente, se tolera mejor. ${K8(926)}</li>
    <li><b>Volumen.</b> Para mantener constante la presión auricular, se añade cristaloide al reservorio según haga falta. ${K8(926)}</li>
    <li><b>Aspiración.</b> Se aplica aspiración al puerto de filtración; el libro menciona velocidades de ultrafiltración de hasta 100–150 mL/min. Este valor no es un objetivo específico para el paciente. ${K8(926)}</li>
    <li><b>Finalización.</b> Por tiempo (15–20 min), por hematocrito objetivo (generalmente 40%), cuando el volumen del circuito se ha sustituido por cristaloide o cuando la hemodinámica no tolera el procedimiento. ${K8(926)}</li>
  </ul>
  ${sekil('mufveri', '¿Cómo cambió la UFM la presión arterial y el metabolismo cerebral?', `Los valores se han leído de forma aproximada de las Figuras 78.11 y 78.12. No se muestran barras de error. ${K8('926–927')}`)}
  ${tablo(['Órgano', 'Hallazgo', 'Límite'], [
    ['Corazón', `En el lactante pequeño, la CEC y el tiempo de pinzamiento prolongados deprimen el miocardio; tras la UFM mejora la función sistólica y diastólica. Disminuye el grosor de la pared, aumenta la longitud telediastólica y baja la presión telediastólica; una posible causa es la disminución del edema miocárdico. ${K8(926)}`, `No está claro que el beneficio precoz se mantenga durante 24 h. ${K8(926)}`],
    ['Pulmón', `Aumentan la distensibilidad y la oxigenación, y disminuyen la resistencia de la vía aérea y la reactividad pulmonar. Por eso es muy aceptada en el ventrículo único, donde una RVP baja es vital. ${K8(926)}`, `Se debate si el beneficio dura más de 6 h. En algunos estudios es escaso a las 24 h. ${K8(926)}`],
    ['Cerebro', `En el modelo de PCHP en lechones mejoraron el hematocrito y el aporte y el consumo cerebral de O<sub>2</sub>. El aumento de la PCO<sub>2</sub>, la PAM y el hematocrito mejora el aporte. ${K8(926)}`, `Si el flujo de UFM aumenta demasiado, la fuga diastólica hacia la cánula aórtica puede robar sangre al cerebro. No aumente el flujo para acortar la duración. ${K8(926)}`],
    ['Sangre', `Aumenta el hematocrito y disminuyen el uso de sangre y la hemorragia postoperatoria. En el niño mayor puede evitarse por completo la sangre de donante. ${K8(927)}`, '–']
  ])}
  <p>El ultrafiltrado contiene C3a, C5a, interleucinas 6 y 8, TNF, factor depresor del miocardio y endotelina. Eliminar la endotelina-1 es muy importante en el lactante menor de 4–6 meses con alta reactividad pulmonar sometido a reconstrucción cavopulmonar por etapas. La UFM es el método más eficaz para eliminar el TNF, que interviene en la fuga capilar. ${K8(927)}</p>
  <div class="card">
    <h3>El precio de la UFM</h3>
    <ul>
      <li>Circuito más complejo, un nuevo punto de complicación; entrada de aire en la cánula arterial ${K8(927)}</li>
      <li>Anticoagulación prolongada, hipovolemia por el volumen extraído ${K8(927)}</li>
      <li>Hipotermia: la sangre filtrada no pasa por el calentador/oxigenador ${K8(927)}</li>
      <li>Aumento del nivel plasmático de fármacos (p. ej., fentanilo) ${K8(927)}</li>
      <li>Disminución de la hormona tiroidea: en el hipotiroidismo agudo puede disminuir la contractilidad, aumentar la resistencia vascular sistémica y deteriorarse la función cardiaca ${K8(927)}</li>
    </ul>
  </div>
  <p>No se ha demostrado una superioridad clara de ningún método sobre el otro. La mejor estrategia parece ser combinar la ultrafiltración durante la CEC con la UFM tras la CEC. ${K8('926–927')} Algunos centros han reducido el circuito y han abandonado la UFM: prefieren prevenir la dilución en lugar de revertirla. Sin embargo, un circuito muy pequeño puede limitar el aumento del flujo de la bomba. ${K8(927)}</p>
</section>

<section class="wrap blk ders-sec" id="kl37c-p1">
  <h2>Part I · Práctica de MTF (verdadero o falso múltiple)</h2>
  <p class="intro">Tres preguntas sobre el cálculo de la dilución, la entrada en CEC, la protección cerebral y la ultrafiltración; valore cada afirmación por separado.</p>
  <div data-viz="mtf" data-q="kl37c-1"></div>
  <div data-viz="mtf" data-q="kl37c-2"></div>
  <div data-viz="mtf" data-q="kl37c-3"></div>
</section>

<section class="wrap blk ders-sec" id="kl37c-p2">
  <h2>Part II · SOE 3 · Anestesia clínica</h2>
  <div class="card soe-soru">
    <p class="tag">Pregunta inicial · escenario de cálculo de ejemplo</p>
    <p>A un recién nacido con transposición de las grandes arterias se le va a realizar una operación de intercambio arterial con CEC bajo hipotermia profunda. La volemia estimada es de 270 mL, el hematocrito del 42% y el volumen total de cebado del circuito de 300 mL. ¿Cómo planifica el cebado? ¿Cómo protege el cerebro al entrar en CEC y después?</p>
  </div>
  <h3>Esquema de respuesta</h3>
  <ol class="iskelet">
    <li><b>Calcule la dilución.</b> 270 × 0,42 = 113,4 mL de hematíes. 113,4 / 570 ≈ 19,9%. El cebado sin sangre no basta. ${K8(920)}</li>
    <li><b>Fije el objetivo.</b> Para alcanzar el 30%, se necesitan 570 × 0,30 − 113,4 = 57,6 mL de hematíes puros. El cebado total sigue en 300 mL. En el grupo del 20%, el lactato precoz fue mayor y la puntuación psicomotora al año fue menor. ${K8(920)}</li>
    <li><b>Equilibre el cebado.</b> Compruebo la glucosa, el lactato, los electrolitos y el calcio; valoro la albúmina para la presión oncótica y el plasma para los procoagulantes. ${K8(919)}</li>
    <li><b>Entrada en CEC.</b> Primero el flujo arterial y después la pinza venosa. Vigilo la presión de la línea, el retorno venoso, la descompresión del corazón y el edema de la cabeza; mido la presión de la VCS. ${K8('920–921')}</li>
    <li><b>Gasometría.</b> En el enfriamiento, el pH-stat aumenta el FSC. En la transposición se acortaron la intubación y la estancia en cuidados intensivos; en el conjunto del estudio, la diferencia de neurodesarrollo a los 2 y 4 años no fue clara. ${K8(920)}</li>
    <li><b>Si hace falta PCHP.</b> Reduzco el tiempo al mínimo; se desconoce el límite seguro, y en la serie de Norwood una parada de más de 45 min fue un factor de riesgo de mortalidad. Mantengo la normoglucemia. La hiperventilación puede aumentar el daño hipoglucémico. ${K8('922–923')}</li>
    <li><b>Separación y UFM.</b> Confirmo el recalentamiento completo, el equilibrio ácido–base normal, una frecuencia cardiaca adecuada, el ritmo sinusal y las presiones de llenado. ${K8(924)} Si se elige la UFM, 15–20 min o un hematocrito de aproximadamente 40% son criterios de finalización. Si la hemodinámica empeora, la termino antes. ${K8(926)}</li>
  </ol>
  <div class="note"><b>Dibuje/Explique.</b> Dibuje dos cajas: la sangre del paciente y el cebado. Pinte los hematíes solo en la primera caja, luego una las cajas y escriba debajo las dos fórmulas. Al lado, añada el trayecto de la UFM arteriovenosa: cánula aórtica → bomba de rodillos → ultrafiltro → línea venosa → aurícula derecha. ${K8(920)} ${K8(926)}</div>
  <div class="note plain"><b>Posibles preguntas adicionales.</b> (1) ¿Por qué se abre la pinza venosa después de establecer el flujo arterial? ${K8(921)} (2) Si se obstruye la cánula de la VCS, ¿qué tres problemas aparecen en el cerebro? ${K8(920)} (3) ¿Es la perfusión cerebral regional superior a la PCHP? ${K8(922)} (4) ¿Cuáles son los tres diagnósticos en el niño que no se puede separar de la CEC? ${K8(924)} (5) ¿Cómo se distinguen la UFC, el balance cero y la ultrafiltración dilucional? ${K8('925–926')} (6) ¿Qué inconveniente tiene aumentar el flujo de la bomba durante la UFM? ${K8(926)}</div>
</section>

<section class="wrap blk ders-sec" id="kl37c-ozet">
  <h2>Resumen</h2>
  <ul class="ozet">
    <li>En el niño el cebado puede ser el 150–300% de la volemia; en el adulto, el 25–33%. ${K8(918)}</li>
    <li>Hematocrito de la mezcla con cebado sin sangre = volumen de hematíes del paciente / (volemia + cebado). En el lactante el objetivo es 25–30%. ${K8(920)}</li>
    <li>El pH-stat aumenta el FSC en el enfriamiento y puede mejorar los resultados precoces; a los 2 y 4 años la diferencia no es clara. ${K8(920)}</li>
    <li>En el recién nacido primero funciona la bomba arterial y después se abre la pinza venosa. ${K8(921)}</li>
    <li>Cada descenso de 10 °C reduce el consumo de O<sub>2</sub> 2–2,5 veces. No se ha establecido el tiempo seguro de la PCHP. ${K8('921–922')}</li>
    <li>El recién nacido es propenso a la hipoglucemia; la hiperventilación puede agravar el daño cerebral hipoglucémico. ${K8(923)}</li>
    <li>La respuesta al estrés alcanza su pico en el recalentamiento; la profundidad de la anestesia la suprime. ${K8(924)}</li>
    <li>La UFM se realiza tras separarse de la CEC; mejora precozmente el hematocrito y la función miocárdica y pulmonar. No se ha demostrado una superioridad duradera. ${K8('926–927')}</li>
  </ul>
  <div data-viz="tamam" data-modul="klinik" data-bolum="37c"></div>
  <nav class="ders-gec" aria-label="Entre lecciones">
    <a href="#/dersler/klinik/37b">← Evaluación preoperatoria, monitorización con ETE/NIRS y farmacocinética de los fármacos</a>
    <a href="#/dersler/klinik/37d">Siguiente: Separación de la CEC pediátrica (crisis de HAP), hemostasia, neuromorbilidad, soporte mecánico y trasplante cardiaco →</a>
  </nav>
</section>
`
  };

  function soru(no, kok, kaynak, onermeler) {
    return { no, kok, kaynak, kagit: 'Paper B · Anestesia clínica', onermeler: onermeler.map(([t, d, n]) => ({ t, d, n })) };
  }

  VERI.sorular['kl37c-1'] = soru(1, 'En la CEC pediátrica, ¿cuáles de las siguientes afirmaciones sobre el cebado, la hemodilución y el hematocrito son verdaderas?', 'K8 C2 B78 · Cebado y hemodilución', [
    ['En un lactante con volemia de 300 mL y hematocrito de 40%, 300 mL de cebado sin sangre reducen el hematocrito de la mezcla al 30%.', false, 'Falso. 300 × 0,40 / 600 = 20% [[K8 C2 s. 920]].'],
    ['En la solución de cebado pediátrica el calcio suele ser muy bajo y puede contribuir al descenso de la frecuencia cardiaca al iniciarse la CEC.', true, 'Verdadero. Los electrolitos, la glucosa y el lactato, en cambio, varían con la cantidad de sangre de banco añadida [[K8 C2 s. 919]].'],
    ['En lactantes menores de 9 meses, mantener el hematocrito durante la CEC en el 20% en lugar del 30% se tradujo en una puntuación de desarrollo psicomotor más baja al año.', true, 'Verdadero. Las puntuaciones de desarrollo mental, en cambio, fueron similares [[K8 C2 s. 920]].'],
    ['La hemodilución aumenta la viscosidad de la sangre en hipotermia.', false, 'Falso. Mejora la microcirculación al reducir la viscosidad; la hipotermia aumenta la viscosidad [[K8 C2 s. 919]].'],
    ['En el adulto, el volumen de cebado es aproximadamente el 25–33% de la volemia del paciente.', true, 'Verdadero. En el recién nacido y el lactante esta proporción puede superar el 200% [[K8 C2 s. 918]].']
  ]);

  VERI.sorular['kl37c-2'] = soru(2, 'En el recién nacido, ¿cuáles de las siguientes afirmaciones sobre la entrada en CEC, la PCHP y la protección cerebral son verdaderas?', 'K8 C2 B78 · Inicio de la CEC y técnicas especiales', [
    ['Iniciar el flujo arterial antes de abrir la pinza venosa evita la posible pérdida de sangre si la cánula aórtica está mal colocada.', true, 'Verdadero. La misma secuencia protege también en la disección aórtica [[K8 C2 s. 921]].'],
    ['La obstrucción de la vena cava superior acelera el enfriamiento del cerebro al aumentar la parte del flujo de la bomba que le llega.', false, 'Falso. Disminuye la parte que llega al cerebro y el enfriamiento es insuficiente; también pueden aparecer edema cerebral y descenso del FSC [[K8 C2 s. 920]].'],
    ['En el estudio aleatorizado, el manejo con pH-stat se asoció claramente con mejor neurodesarrollo que el α-stat a los 2 y 4 años.', false, 'Falso. Tuvo beneficios a corto plazo; en el seguimiento a 2 y 4 años no se encontró una asociación clara [[K8 C2 s. 920]].'],
    ['En 549 pacientes sometidos a Norwood de fase 1 con PCHP, una parada de más de 45 min fue un factor de riesgo de mortalidad a los 30 días.', true, 'Verdadero. Aun así, no se ha establecido un límite de tiempo seguro claro [[K8 C2 s. 922]].'],
    ['Tras la PCHP, en el recién nacido se conserva la autorregulación cerebral.', false, 'Falso. La autorregulación se pierde; la perfusión cerebral pasa a depender del flujo de la bomba y, probablemente, de la hemodinámica posterior [[K8 C2 s. 922]].']
  ]);

  VERI.sorular['kl37c-3'] = soru(3, '¿Cuáles de las siguientes afirmaciones sobre los efectos en los órganos, la respuesta al estrés y la ultrafiltración son verdaderas?', 'K8 C2 B78 · Efectos en los órganos y ultrafiltración', [
    ['En la ultrafiltración de balance cero, el líquido extraído no se repone y el volumen neto disminuye.', false, 'Falso. El líquido extraído se sustituye por cristaloide; no se elimina volumen neto [[K8 C2 s. 925]].'],
    ['La respuesta al estrés suele alcanzar su pico en la fase de recalentamiento de la CEC.', true, 'Verdadero. Aumentar la profundidad de la anestesia puede suprimir la respuesta [[K8 C2 s. 924]].'],
    ['En la UFM arteriovenosa, aumentar el flujo del filtro puede robar sangre al cerebro por fuga diastólica hacia la cánula aórtica.', true, 'Verdadero. Por eso debe evitarse aumentar el flujo para acortar la duración de la UFM [[K8 C2 s. 926]].'],
    ['La UFM puede elevar el nivel plasmático de fentanilo.', true, 'Verdadero. La hipotermia, la hipovolemia y la entrada de aire en la cánula arterial también son problemas posibles [[K8 C2 s. 927]].'],
    ['La disfunción renal preoperatoria y un descenso importante del GC tras la CEC son los factores más asociados con la disfunción renal postoperatoria.', true, 'Verdadero. El flujo bajo, la presión baja y la perfusión no pulsátil, en cambio, no se han asociado [[K8 C2 s. 923]].']
  ]);
})();
