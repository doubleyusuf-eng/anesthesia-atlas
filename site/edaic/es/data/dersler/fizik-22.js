VERI.sorular = VERI.sorular || {};
VERI.sorular['fk22-1'] = {
  no: 1, kok: 'Modelo de caja negra, transductores y señales fisiológicas', kagit: 'Paper A · Física', kaynak: '[[K6 s. 365–368]]',
  onermeler: [
    { t: 'La medición del ECG exige necesariamente un transductor mecánico porque su naturaleza no es eléctrica.', d: false, n: 'La señal cardiaca ya es eléctrica, por lo que no requiere transductor; sin embargo, para obtener datos sin ruido suele seguir siendo necesario el acondicionamiento de la señal. [[K6 s. 367]]' },
    { t: 'En el modelo de caja negra, la etapa de procesamiento de la señal convierte los datos digitales producidos por el convertidor A–D en una variable clínica mediante un algoritmo.', d: true, n: 'Tras la conversión A–D, el microprocesador obtiene la variable clínica mediante un algoritmo matemático, a veces incorporando también datos de calibración. [[K6 s. 366]]' },
    { t: 'La presión parcial de oxígeno disuelto (PO₂) se mide con el electrodo de Severinghaus.', d: false, n: 'Según la Tabla 22.2, la PO₂ del oxígeno disuelto se mide con el electrodo de Clark y la PCO₂ del dióxido de carbono disuelto, con el de Severinghaus (el pH, con un electrodo de vidrio). [[K6 s. 368]]' },
    { t: 'En las mediciones invasivas de presión arterial y venosa pueden usarse transductores de galga extensiométrica semiconductora adherida.', d: true, n: 'La Tabla 22.1 recoge la galga extensiométrica semiconductora adherida tanto para la medición invasiva de la presión arterial (30–300 mmHg) como para la venosa (−5 a +20 mmHg). [[K6 s. 367]]' },
    { t: 'Algunos transductores, en lugar de generar corriente o tensión, modifican una propiedad eléctrica del circuito, como la resistencia.', d: true, n: 'Al variar la magnitud medida, unos transductores generan corriente o tensión y otros modifican una propiedad del circuito, como su resistencia. [[K6 s. 366–367]]' },
  ],
};
VERI.sorular['fk22-2'] = {
  no: 2, kok: 'Acondicionamiento de la señal, filtros y conversión A–D', kagit: 'Paper A · Física', kaynak: '[[K6 s. 368–372]]',
  onermeler: [
    { t: 'En un circuito amplificador, una ganancia entre 0 y 1 produce una salida de menor amplitud que la entrada.', d: true, n: 'La ganancia es el cociente entre la tensión de salida y la de entrada; una ganancia en el intervalo 0–1 reduce (atenúa) la señal. [[K6 s. 368–369]]' },
    { t: 'Amplificar la señal en la etapa más temprana posible aumenta directamente la relación señal–ruido al eliminar el ruido existente.', d: false, n: 'La amplificación temprana refuerza la señal frente al ruido que se añadirá en las etapas posteriores, pero también amplifica en la misma proporción el ruido ya presente; no lo elimina. [[K6 s. 369–370]]' },
    { t: 'En un filtro paso banda ideal se considera que la ganancia es 1 en la banda de paso y 0 en la banda de rechazo.', d: true, n: 'El filtro es como un amplificador selectivo en frecuencia, con ganancia 1 en el intervalo que deja pasar (banda de paso) y ganancia 0 en los intervalos que bloquea (banda de rechazo). [[K6 s. 370–371]]' },
    { t: 'La ganancia de los amplificadores operacionales (AO) no puede ajustarse una vez integrados en un chip.', d: false, n: 'Los amplificadores operacionales son pequeños, baratos y versátiles, y su ganancia puede ajustarse en un intervalo muy amplio, desde 1 hasta al menos 10⁶. [[K6 s. 369]]' },
    { t: 'Las señales analógicas, en comparación con las digitales, resisten mejor la degradación durante la transmisión a larga distancia por redes.', d: false, n: 'Son las señales digitales (0 y 1) las que resisten mejor la degradación y la distorsión, pueden transmitirse con precisión a larga distancia por redes y procesarse mediante algoritmos. [[K6 s. 371–372]]' },
  ],
};
VERI.sorular['fk22-3'] = {
  no: 3, kok: 'Equipo informático, pantallas, redes inalámbricas y registros electrónicos', kagit: 'Paper A · Física', kaynak: '[[K6 s. 372–376]]',
  onermeler: [
    { t: 'Una pantalla táctil es a la vez un dispositivo de entrada y de salida porque muestra imágenes y recibe datos táctiles.', d: true, n: 'El monitor táctil combina dos funciones: muestra imágenes y, al tocar la pantalla, envía datos de entrada al ordenador. [[K6 s. 372]]' },
    { t: 'En las pantallas OLED, la capa emisora de luz está formada por películas orgánicas finas y su consumo de energía es bajo.', d: true, n: 'Las finas películas de hidrocarburos que emiten luz permiten que las pantallas OLED ofrezcan un alto contraste y un consumo de energía especialmente bajo. [[K6 s. 374]]' },
    { t: 'El Bluetooth LE (bajo consumo) es el estándar en los marcapasos implantados porque las ondas de radio penetran muy bien en los tejidos.', d: false, n: 'Ni el Bluetooth ni el Bluetooth LE se usan por lo general en dispositivos implantados, porque las ondas de radio de esta frecuencia no penetran bien en el tejido humano. [[K6 s. 375]]' },
    { t: 'El Wi-Fi (2–5 GHz) y el Bluetooth (2,402–2,480 GHz) pueden interferir entre sí porque sus frecuencias se solapan.', d: true, n: 'Como ambas tecnologías utilizan algunas frecuencias comunes, puede aparecer interferencia entre los dispositivos. [[K6 s. 375]]' },
    { t: 'La historia de salud electrónica (HSE) es un documento de salud personal que puede compartirse entre varias instituciones.', d: true, n: 'La HCE (historia clínica electrónica) suele referirse a las notas de los pacientes dentro de la intranet del hospital; la HSE (historia de salud electrónica), al documento de salud individual compartido de forma cifrada entre varias instituciones y organizaciones. [[K6 s. 375]]' },
  ],
};

(function () {
  const nav = [
    ['kara', 'Caja negra'], ['transduser', 'Transductores'], ['prob', 'Sonda óptica'], ['kazanc', 'Amplificación'], ['kosul', 'Ruido y filtro'],
    ['ad', 'Conversión A–D'], ['donanim', 'Pantallas'], ['bilgisayar', 'Equipos y almacenamiento'], ['ag', 'Redes y registros'],
    ['kayit', 'Registro electrónico'], ['p1', 'Part I'], ['p2', 'Part II'], ['ozet', 'Resumen'],
  ];
  function sekil(ad, baslik, alt) {
    return `<div class="viz"><div class="viz-head"><h3>${baslik}</h3></div><div data-viz="fk22_${ad}"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">${alt}</p></div>`;
  }
  SAYFALAR['dersler/fizik/22'] = {
    grup: 'dersler', eyebrow: 'Física · Capítulo 22', baslik: 'Procesamiento, almacenamiento y presentación de señales',
    lede: 'La mayoría de los monitores hospitalarios hacen pasar datos brutos distintos por una cadena de «caja negra» casi idéntica: sensor → amplificación y filtrado → conversión A–D → algoritmo → almacenamiento y presentación. [[K6 s. 365–366]]',
    html: `
<nav class="wrap ders-nav" aria-label="En esta lección">${nav.map(([id, ad], i) => `<button type="button" data-scroll="fk22-${id}"><span>${i + 1}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="fk22-kara">
<h2>El enfoque de «caja negra» y la cadena de medida</h2>
<p class="intro">Los complejos componentes internos de los dispositivos electrónicos se resumen como una «caja negra»; así puede describirse la función del aparato sin entrar en el detalle de sus circuitos internos. [[K6 s. 365]]</p>
${sekil('kara', 'Cadena de procesamiento de «caja negra» en la medición fisiológica', 'Las trazas muestran el mismo intervalo de tiempo. Active y desactive la interferencia para ver cómo se acondiciona la señal bruta. [[K6 s. 365–366]]')}
<p>El <b>mensurando</b> es la magnitud que se desea medir, como la presión arterial o la temperatura cutánea. [[K6 s. 365]] El sensor que responde a ella mediante un proceso físico o químico (se denomina <b>transductor</b> si cambia la forma de energía; por ejemplo, un sensor de presión de galga extensiométrica) produce una bioseñal bruta (señal de origen biológico) cuya amplitud suele ser pequeña y que puede contener ruido. [[K6 s. 365–366]]</p>
<p>La señal se acondiciona primero mediante <b>amplificación</b> y <b>filtrado</b> y después se convierte en números con un <b>convertidor analógico–digital (A–D)</b>. [[K6 s. 366]] El microprocesador procesa la señal con un <b>algoritmo</b> (ecuación matemática), que a veces utiliza también datos de calibración, y la transforma en la variable clínica; los datos digitales se almacenan, se muestran y se transmiten fácilmente por una red. [[K6 s. 366]]</p>
<div class="cols"><div class="card"><h3>¿Qué cambia en la entrada?</h3><p>Piense en el canal de presión y el de temperatura de un monitor de quirófano: el cambio al que responde el sensor conectado al paciente depende de la magnitud que se quiera medir. [[K6 s. 365]] En la galga extensiométrica, la deformación mecánica se convierte en un cambio eléctrico, y este cambio transporta información sobre la presión. [[K6 s. 365]]</p></div>
<div class="card"><h3>¿Qué se lee en la salida?</h3><p>Aumentar la amplitud de la señal bruta y reducir sus componentes no deseados la prepara para su procesamiento. [[K6 s. 366]] En la mayoría de los dispositivos modernos, el microprocesador puede calcular la variable clínica con gran exactitud a partir de la relación matemática entre la medida digitalizada y el resultado. [[K6 s. 366]] El mismo resultado numérico puede mostrarse en el monitor, almacenarse para consultarlo después o enviarse a otro ordenador por la red local. [[K6 s. 366]]</p></div></div>
<p>La «caja negra» no es el nombre de una única pieza física: los pasos pueden hallarse en componentes separados o dentro de un solo aparato. [[K6 s. 365–366]] Lo que tienen en común mediciones tan distintas como la presión y la temperatura no es cómo se obtiene el primer dato, sino el camino que sigue después de obtenerlo. [[K6 s. 365]]</p>
</section>

<section class="wrap blk ders-sec" id="fk22-transduser">
<h2>Transductores e intervalos de las señales fisiológicas</h2>
<p class="intro">El transductor es el dispositivo que convierte la energía de una forma a otra (por lo general, un fenómeno no eléctrico en una señal eléctrica). [[K6 s. 366]]</p>
<p>Algunos transductores generan directamente corriente o tensión, mientras que otros modifican, según la magnitud medida, una propiedad eléctrica del circuito, como la resistencia; en la elección se tienen en cuenta la naturaleza y el intervalo de la magnitud, la exactitud necesaria, el lugar de medida y el coste. [[K6 s. 366–367]] El termómetro de líquido que se lee a simple vista no requiere conversión eléctrica; la señal cardiaca registrada en el ECG ya es eléctrica y no necesita transductor (solo acondicionamiento). [[K6 s. 367]]</p>
<h3>Del lugar de medida al método</h3>
<p>Al elegir un sensor, determine primero el lugar de medida y el intervalo de valores esperado: la presión puede medirse en la aorta y en la vena yugular interna, pero los intervalos típicos de estos dos lugares son distintos. [[K6 s. 367]] Después considere conjuntamente la exactitud necesaria y el coste: no hay una única técnica obligatoria para cada magnitud fisiológica. [[K6 s. 367]]</p>
<p>Lea las tablas de izquierda a derecha: la primera columna indica la variable clínica y la última, qué señal física da acceso a ella. [[K6 s. 367–368]] Por ejemplo, para obtener la frecuencia cardiaca pueden usarse la actividad eléctrica del corazón, la forma de la onda de presión arterial o el registro óptico del pulso. [[K6 s. 367]] Para medir el flujo de sangre en un vaso puede elegirse el flujómetro electromagnético o el flujómetro ultrasónico Doppler. [[K6 s. 367]]</p>
<div class="tbl-wrap"><table class="tbl fk22-tablo"><caption>Tabla 22.1 · Señales del sistema cardiovascular [[K6 s. 367]]</caption><thead><tr><th>Magnitud medida</th><th>Intervalo típico</th><th>Transductor / método</th></tr></thead><tbody>
<tr><td>Presión arterial (aorta o arteria radial, invasiva)</td><td>30–300 mmHg</td><td>Galga extensiométrica semiconductora adherida [[K6 s. 367]]</td></tr>
<tr><td>Presión venosa (p. ej., vena yugular interna, invasiva)</td><td>−5 a +20 mmHg</td><td>Galga extensiométrica semiconductora adherida [[K6 s. 367]]</td></tr>
<tr><td>Frecuencia cardiaca</td><td>25–200 lpm</td><td>Se obtiene del ECG, de la onda arterial o de la PPG [[K6 s. 367]]</td></tr>
<tr><td>Flujo sanguíneo (arterial/venoso)</td><td>0–300 mL·s⁻¹</td><td>Flujómetro electromagnético o ultrasónico Doppler [[K6 s. 367]]</td></tr>
<tr><td>Gasto cardiaco</td><td>0,5–25 L·min⁻¹</td><td>Método de termodilución [[K6 s. 367]]</td></tr>
<tr><td>Fotopletismografía (PPG)</td><td>—</td><td>Sonda por transmisión/reflexión (dos emisores + fotodiodo) [[K6 s. 367]]</td></tr>
<tr><td>Saturación de oxígeno</td><td>70–100%</td><td>Se obtiene de la PPG [[K6 s. 367]]</td></tr>
</tbody></table></div>
<div class="tbl-wrap"><table class="tbl fk22-tablo"><caption>Tablas 22.2–22.3 · Señales respiratorias y otras señales fisiológicas [[K6 s. 367–368]]</caption><thead><tr><th>Magnitud medida</th><th>Intervalo típico</th><th>Transductor / método</th></tr></thead><tbody>
<tr><td>Frecuencia respiratoria</td><td>5–50 resp/min</td><td>Termistor, detector de CO₂ o galga extensiométrica [[K6 s. 367]]</td></tr>
<tr><td>Flujo respiratorio</td><td>0–10 L·s⁻¹</td><td>Neumotacógrafo de Fleisch [[K6 s. 367]]</td></tr>
<tr><td>Volumen corriente</td><td>250–750 mL</td><td>Espirómetro / flujo integrado del neumotacógrafo [[K6 s. 368]]</td></tr>
<tr><td>Concentración de CO₂ espirado</td><td>2,5–9,0%</td><td>Sensor infrarrojo [[K6 s. 368]]</td></tr>
<tr><td>Difusión pulmonar (CO)</td><td>12–35 mL CO·mmHg⁻¹·min⁻¹</td><td>Sensor infrarrojo (absorción de CO) [[K6 s. 368]]</td></tr>
<tr><td>pH</td><td>6,8–7,8</td><td>Electrodo de vidrio [[K6 s. 368]]</td></tr>
<tr><td>Presión parcial de CO₂ disuelto</td><td>2–9 kPa</td><td>Electrodo de Severinghaus [[K6 s. 368]]</td></tr>
<tr><td>Presión parcial de O₂ disuelto</td><td>6–18 kPa</td><td>Electrodo de Clark [[K6 s. 368]]</td></tr>
<tr><td>Temperatura central</td><td>20–40 °C</td><td>Termopar o termistor en sonda faríngea; termistor intravascular [[K6 s. 368]]</td></tr>
<tr><td>Temperatura cutánea</td><td>12–38 °C</td><td>Termopar o termistor colocado sobre la piel [[K6 s. 368]]</td></tr>
<tr><td>Resistencia galvánica de la piel</td><td>1–500 kΩ</td><td>Electrodos de superficie similares a los del ECG [[K6 s. 368]]</td></tr>
</tbody></table></div>
${sekil('transduser', '¿Cómo detecta un sensor de presión la deformación mecánica?', 'Seleccione el cambio de presión. La línea discontinua indica la posición inicial de la superficie. La flexión y la amplitud de salida son esquemáticas. [[K6 s. 365–367]]')}
<h3>Distinga las mediciones de la tabla</h3>
<div class="cols"><div class="card"><h3>¿Flujo o volumen?</h3><p>El flujo respiratorio medido con el neumotacógrafo de Fleisch se expresa como el volumen de gas que pasa en un segundo, con la unidad L·s⁻¹. [[K6 s. 367]] Para obtener el volumen de una sola respiración, la señal de flujo puede integrarse a lo largo del tiempo; el libro presenta este método junto a la medición directa con espirómetro. [[K6 s. 368]] Por eso el intervalo de 0–10 L·s⁻¹ pertenece a la fila del flujo y el de 250–750 mL, a la del volumen corriente. [[K6 s. 367–368]]</p>
<p>La información que se busca en la frecuencia respiratoria vuelve a ser distinta: para el número de respiraciones por minuto pueden usarse un termistor, un detector de CO₂ o una galga extensiométrica. [[K6 s. 367]] Indicar la variable buscada en mediciones tomadas del mismo sistema explica por qué se eligen sensores y unidades distintos. [[K6 s. 367–368]]</p></div>
<div class="card"><h3>¿Dónde está el gas y en qué forma?</h3><p>La concentración de CO₂ en el gas espirado se expresa como porcentaje y se mide con un sensor infrarrojo. [[K6 s. 368]] Para el CO₂ disuelto, en cambio, la magnitud que da la tabla es la presión parcial; la unidad es kPa y el sensor, el electrodo de Severinghaus. [[K6 s. 368]] Al medir la capacidad de difusión pulmonar con CO, el sensor infrarrojo vigila la absorción de CO; el resultado se expresa como volumen de CO por mmHg y por minuto (mL CO·mmHg⁻¹·min⁻¹). [[K6 s. 368]]</p>
<p>Para la temperatura central, indique también la posición de la sonda: la sonda faríngea puede contener un termopar o un termistor, mientras que para el sensor intravascular se indica un termistor. [[K6 s. 368]] Para la temperatura cutánea, el elemento se coloca sobre la piel; la resistencia galvánica de la piel, por su parte, se mide con electrodos de superficie similares a los del ECG. [[K6 s. 368]]</p></div></div>
</section>

<section class="wrap blk ders-sec" id="fk22-prob">
<h2>De la sonda óptica a la saturación de oxígeno</h2>
<p class="intro">En el pulsioxímetro, la sonda proporciona una forma de onda óptica y la saturación de oxígeno se calcula a partir de ella. [[K6 s. 367–372]]</p>
${sekil('prob', 'Caras internas de la sonda por transmisión', 'Seleccione los emisores y el fotodiodo para examinar en qué piezas se basa la detección. [[K6 s. 367]]')}
<p>El K6 describe la sonda de fotopletismografía por transmisión o por reflexión: en ambos casos, la lista de piezas incluye dos emisores y un fotodiodo. [[K6 s. 367]] En la disposición por transmisión, en un lado hay dos elementos que emiten luz y en el lado opuesto, el elemento que detecta la luz transmitida. [[K6 s. 367]]</p>
<p>El intervalo de 70–100% de la tabla corresponde a la saturación de oxígeno calculada; en la fila del fotopletismograma no se da ningún intervalo numérico. [[K6 s. 367]] Aquí es importante nombrar el paso entre la salida del sensor y el valor que muestra el monitor: el aparato entrega el equivalente digital de la onda óptica a su propio algoritmo como dato de entrada. [[K6 s. 372]]</p></section>
<section class="wrap blk ders-sec" id="fk22-kazanc">
<h2>Amplificación: ¿cuántas veces crece cada tensión?</h2>
<p class="intro">Amplificar una bioseñal pequeña al comienzo de la cadena reduce la probabilidad de que el ruido añadido en los circuitos posteriores enmascare la medida. [[K6 s. 369]]</p>
${sekil('kazanc', 'Tensión de entrada y de salida', 'El deslizador cambia la tensión de entrada. Seleccione la ganancia y lea a cuántos milivoltios de salida corresponde la misma entrada. [[K6 s. 368–369]]')}
<p>El amplificador es el dispositivo que modifica la amplitud de una señal; en un equipo de sonido, girar el botón del volumen cambia la ganancia del amplificador. [[K6 s. 368–369]] El cociente entre la tensión de salida y la de entrada da la ganancia: <i>G</i> = <i>V</i><sub>salida</sub> / <i>V</i><sub>entrada</sub>. [[K6 s. 368–369]] Si se escriben ambas tensiones en la misma unidad, la ganancia es un factor sin unidades. [[K6 s. 368–369]]</p>
<div class="cols"><div class="card fk22-hesap"><h3>Cálculo · electrodo de ECG</h3><p>Para un ECG con una amplitud de entrada de aproximadamente 1 mV, el libro da una ganancia de aproximadamente 1000. [[K6 s. 369]] <i>V</i><sub>salida</sub> = <i>G</i> × <i>V</i><sub>entrada</sub> ≈ 1000 × 1 mV = 1000 mV = 1 V. [[K6 s. 368–369]] Si elige una ganancia de 2, con la misma entrada la salida es de 2 mV; con una ganancia entre 0 y 1, la salida queda por debajo de la entrada. [[K6 s. 369]]</p></div>
<div class="card"><h3>Ajustar la ganancia a la bioseñal</h3><p>La tensión captada por un electrodo de EEG es muy pequeña; por eso para el EEG se necesita una ganancia muy alta. [[K6 s. 369]] Los amplificadores operacionales que se usan en los dispositivos médicos caben en un chip pequeño y son baratos y fiables. [[K6 s. 369]] Una de las razones por las que el mismo tipo de circuito sirve para mediciones distintas es que la ganancia puede ajustarse desde 1 hasta al menos 10⁶. [[K6 s. 369]]</p></div></div>
<h3>¿Qué ocurre con el ruido cuando la señal crece?</h3>
<p>La relación señal–ruido (<i>SNR</i>) es el cociente entre la amplitud de la señal útil y la amplitud del ruido: <i>SNR</i> = <i>V</i><sub>señal</sub> / <i>V</i><sub>ruido</sub>; describe en qué medida el ruido eléctrico deteriora la señal. [[K6 s. 370]] Si expresa ambas amplitudes en la misma unidad, esta relación tampoco tiene unidades. [[K6 s. 370]] Cuando la relación es baja, resulta más difícil separar la información útil de la onda registrada y puede hacer falta un filtrado adicional. [[K6 s. 370]]</p>
<p>Pregúntese dónde se incorpora el ruido al circuito: el ruido que ya existe en la entrada y la señal útil se multiplican por la misma ganancia, de modo que su cociente no cambia. [[K6 s. 369–370]] En cambio, la señal amplificada en una etapa temprana llega a las etapas siguientes con mayor amplitud y queda mejor protegida frente al ruido que se añade allí. [[K6 s. 369]]</p><p>En la figura, manteniendo la misma entrada de ECG, cambie la ganancia: lo que varía no es la tensión en el electrodo, sino la tensión después del amplificador. [[K6 s. 368–369]] Después mantenga fija la ganancia y cambie la amplitud de entrada; la tensión de salida varía en la misma proporción que la entrada. [[K6 s. 368–369]] En ambos casos, para poder calcular la relación señal–ruido hay que conocer, además de la amplitud útil, la amplitud del ruido. [[K6 s. 370]]</p>
</section>
<section class="wrap blk ders-sec" id="fk22-kosul">
<h2>El origen del ruido y la banda que deja pasar el filtro</h2>
<p class="intro">El filtro deja pasar o suprime la señal según su frecuencia; qué filtro resulta útil depende de las frecuencias de la señal útil y de la interferencia. [[K6 s. 370–371]]</p>
${sekil('filtre', '¿Pasa la frecuencia seleccionada por el filtro?', 'La línea de color muestra la ganancia del filtro paso banda ideal. [[K6 s. 370–371]] Cambie la frecuencia y lea si la marca cae en la banda de paso o en la de rechazo. [[K6 s. 370–371]]')}
<p>En el hospital, tanto los dispositivos médicos como los aparatos eléctricos cotidianos pueden emitir energía electromagnética en la región de radiofrecuencia. [[K6 s. 369]] Esta interferencia, normalmente insignificante, puede alterar el registro de instrumentos de medida sensibles, como el monitor del paciente. [[K6 s. 369]] Son ejemplos de fuentes las líneas eléctricas, las lámparas fluorescentes, los sistemas de encendido de vehículos, los motores eléctricos, los aparatos de diatermia, los ordenadores y las pantallas. [[K6 s. 369]]</p>
<p>El efecto de la interferencia depende del tipo de fuente, de su proximidad al lugar de medida y de la medición realizada; con frecuencia, sobre la onda útil se superpone un componente de alta frecuencia. [[K6 s. 370]] La fuente también puede estar dentro del cuerpo: en un paciente que tiembla, la actividad eléctrica de los músculos puede verse en el trazado del ECG. [[K6 s. 369]] En un ECG de pequeña amplitud, la interferencia puede tapar por completo la señal útil e imposibilitar su interpretación. [[K6 s. 370]]</p>
<p>En el ejemplo del ECG del libro, un filtro paso bajo conserva los componentes útiles de baja frecuencia y atenúa la interferencia de la red eléctrica de 50–60 Hz, de frecuencia superior. [[K6 s. 370]] El filtro paso banda, en cambio, impone tanto un límite inferior como uno superior: en el intervalo elegido (ancho de banda) se considera que la ganancia es 1 y fuera de él, 0. [[K6 s. 370–371]] En el ejemplo del EMG, al eliminar los componentes que quedan fuera de 7–20 Hz, se espera que la información útil de los datos brutos se conserve en gran parte. [[K6 s. 371]]</p>
<div class="cols">
<div class="card"><h3>Tabla 22.4 · Principales artefactos de la señal</h3><ul>
<li><b>Interferencia de la red eléctrica:</b> ondas sinusoidales de 50 Hz (EE. UU.: 60 Hz). [[K6 s. 370]]</li>
<li><b>Artefacto de movimiento:</b> cuando el paciente se mueve, el contacto del transductor con la piel puede interrumpirse un instante. [[K6 s. 370]]</li>
<li><b>Ruido de contacto del electrodo:</b> si el contacto eléctrico entre el electrodo y la piel es insuficiente, la forma de onda se distorsiona. [[K6 s. 370]]</li>
<li><b>Deriva de la línea de base:</b> desplazamiento de baja frecuencia sincronizado con la respiración. [[K6 s. 370]]</li>
<li><b>Despolarización muscular:</b> la contracción muscular genera potenciales no deseados. [[K6 s. 370]]</li>
<li><b>Diatermia:</b> el campo intenso en la punta de la sonda provoca una interferencia que se extiende a todas las frecuencias y puede borrar el trazado del ECG. [[K6 s. 370]]</li>
</ul></div>
<div class="card"><h3>Tabla 22.5 · Intervalos de las bioseñales</h3><ul>
<li><b>EEG:</b> 1–20 Hz · 10–100 μV [[K6 s. 371]]</li>
<li><b>EMG:</b> 7–20 Hz · 50 μV – 30 mV [[K6 s. 371]]</li>
<li><b>ECG:</b> 0,5–40 Hz · 0,1–5 mV [[K6 s. 371]]</li>
</ul></div>
</div>
<aside class="note plain"><b>Nota del Atlas.</b> El libro sitúa la frecuencia de la red eléctrica por encima de la banda del ECG. [[K6 s. 370–371]] Esta relación no puede generalizarse al ECG diagnóstico: cuando se amplía la banda registrada, la frecuencia de la red puede caer dentro de la banda útil. [[K6 s. 370–371]]</aside>
<aside class="note plain"><b>Nota del Atlas.</b> El libro da 7–20 Hz para el EMG. [[K6 s. 371]] En realidad, el contenido en frecuencia del EMG de superficie se extiende a cientos de hercios (aproximadamente 10–500 Hz); lea la banda de 7–20 Hz solo como ejemplo de filtro del libro.</aside>
<div class="card"><h3>Lea el gráfico · ECG que desaparece durante la diatermia</h3>
<p>Piense primero en el origen del artefacto: en el quirófano, el intenso campo eléctrico en la punta de la sonda de diatermia genera una interferencia que no se limita a una banda estrecha de frecuencias. [[K6 s. 370]] En cambio, el patrón de la interferencia de la red eléctrica es claro: la onda sinusoidal aparece a 50 Hz y, en el ejemplo de EE. UU., a 60 Hz. [[K6 s. 370]]</p>
<p>En la figura, seleccione el ECG y lleve la marca primero a 20 Hz y después a 50 Hz: el filtro ideal que representa la banda del ECG dada en el libro deja pasar la primera y bloquea la segunda. [[K6 s. 370–371]] Al hacer el mismo experimento con el EMG, vigile también el límite inferior: por ejemplo, 1 Hz queda por debajo del intervalo dado para el EMG, de modo que esta vez se elimina por el extremo inferior. [[K6 s. 371]]</p>
<p>No confunda el eje vertical del gráfico con la amplitud de la onda: el valor que se lee aquí es el cociente entre la amplitud de salida y la de entrada a la frecuencia seleccionada. [[K6 s. 368–371]] Por eso, que se lea 1 en la banda de paso no significa que el electrodo de ECG entregue 1 mV; significa que se conserva la amplitud del componente a esa frecuencia. [[K6 s. 369–371]]</p></div>
</section>

<section class="wrap blk ders-sec" id="fk22-ad">
<h2>Conversión analógico–digital (A–D)</h2>
<p class="intro">Mientras que la señal analógica es una copia directa de la forma de onda, el convertidor A–D convierte la onda en una secuencia de números binarios (0 y 1). [[K6 s. 371]]</p>
${sekil('ad', '¿Cómo se convierte una muestra de onda en un número?', 'La onda, la frecuencia de muestreo y el código binario tienen fines ilustrativos. Observe la altura de la muestra resaltada junto con su código. [[K6 s. 371–372]]')}
<div class="cols"><div class="card"><h3>Registro analógico · conservar la forma</h3><p>Tanto una onda sonora como una tensión que varía con el tiempo pueden registrarse de forma analógica: el registro representa la forma de la onda original. [[K6 s. 371]] El micrófono es un transductor; genera una onda eléctrica correspondiente al sonido. [[K6 s. 371]] La forma de esta onda puede transferirse al surco de un disco de vinilo o a las posiciones de las pequeñas partículas magnéticas de una cinta de audio. [[K6 s. 371]]</p></div>
<div class="card"><h3>Registro digital · conservar los números</h3><p>Si se entrega la misma onda eléctrica a un convertidor A–D, el registro obtenido esta vez consta de dígitos binarios, es decir, de 0 y 1. [[K6 s. 371]] La secuencia puede someterse a transformaciones matemáticas, almacenarse en un disco duro o en un disco compacto y enviarse en paquetes de datos. [[K6 s. 371–372]]</p></div></div>
<p>Siga el recorrido de una grabación musical: el sonido del estudio se digitaliza, llega a la tienda de música en línea y desde allí, por la red móvil, al teléfono. [[K6 s. 371–372]] Que el registro digital sea menos sensible a la degradación facilita tanto reproducir de forma fiel la fuente almacenada como transmitirla con precisión a larga distancia a través de redes. [[K6 s. 372]]</p>
<p>En el pulsioxímetro, la digitalización tiene otro propósito: que el ordenador pueda calcular una variable clínica a partir del registro óptico bruto. [[K6 s. 372]] El microprocesador ejecuta el software almacenado en el dispositivo y calcula la saturación de oxígeno a partir del fotopletismograma. [[K6 s. 372]] El fabricante puede modificar o actualizar este software con el tiempo para mejorar el rendimiento del aparato. [[K6 s. 372]]</p>
</section>

<section class="wrap blk ders-sec" id="fk22-donanim">
<h2>¿Cómo forma el monitor la imagen?</h2>
<p class="intro">Al comparar la imagen de una pantalla, fíjese en dos propiedades distintas: cómo se genera la luz en el píxel y de cuántos píxeles consta la imagen. [[K6 s. 373–374]]</p>
${sekil('ekran', 'Origen de la luz en el píxel', 'Encienda y apague el píxel. Observe el comportamiento de la retroiluminación en el LCD y del elemento emisor en las demás pantallas. [[K6 s. 373–374]]')}
<p>La <b>resolución</b> expresa el número de celdas de imagen, es decir, de píxeles, que forman la imagen, y suele escribirse como ancho × alto. [[K6 s. 373]] Por ejemplo, un monitor de 1600 × 1200 tiene 1600 píxeles en horizontal y 1200 en vertical; para una pantalla 8K de formato completo, el libro da el ejemplo de 8192 × 4320. [[K6 s. 373]] Cuanto mayores son estas cifras, mayor es la resolución de la imagen. [[K6 s. 373]]</p>
<div class="cols"><div class="card"><h3>El píxel produce la luz</h3><ul>
<li><b>Plasma.</b> Cuando se aplica una tensión suficientemente alta a pequeñas bolsas de gas, el gas emite luz. [[K6 s. 373]] Aunque su fabricación es relativamente barata, su resolución es menor que la de las pantallas LCD y LED; por su peso y su elevado consumo de energía, ha sido sustituido en gran medida por el OLED. [[K6 s. 373]]</li>
<li><b>LED.</b> Un circuito electrónico enciende y apaga diodos que emiten luz roja, azul y verde. [[K6 s. 373]] El rendimiento de los diodos es alto y los métodos de fabricación permiten hacer muy pequeños los elementos que forman cada píxel y, por tanto, obtener una imagen de alta calidad. [[K6 s. 373]]</li>
<li><b>OLED.</b> La luz la emiten películas muy finas formadas por cadenas orgánicas de hidrocarburos. [[K6 s. 374]] En la pantalla LED, en cambio, esta tarea la cumplen los semiconductores. [[K6 s. 374]] En las pantallas OLED, que ofrecen alta resolución y contraste profundo, su bajo consumo de energía es una ventaja especial. [[K6 s. 374]]</li></ul></div>
<div class="card"><h3>La retroiluminación atraviesa el píxel</h3><p>En la pantalla <b>LCD</b>, al aplicar una tensión determinada, el cristal líquido se vuelve transparente; junto con los filtros y la retroiluminación, forma una imagen brillante y en color. [[K6 s. 374]] Como los píxeles pueden hacerse muy pequeños, en una unidad de superficie caben muchos píxeles; esta característica resulta adecuada para pantallas que se miran de cerca, como las de un teléfono inteligente. [[K6 s. 374]]</p><p>El libro señala que los tubos de rayos catódicos (TRC), usados durante años, han quedado en gran medida en desuso, y trata las pantallas en las familias LED/OLED, LCD y plasma. [[K6 s. 373]]</p></div></div></section>

<section class="wrap blk ders-sec" id="fk22-bilgisayar"><h2>Equipo informático, software y medios de almacenamiento</h2>
<p class="intro">En un monitor, la superficie que detecta el toque, el programa que calcula la imagen y la unidad que almacena los datos asumen funciones distintas. [[K6 s. 372–373]]</p>
${sekil('bilgisayar', '¿En qué sentido se mueve la información?', 'Siga la marca en el bus de datos. En la pantalla táctil se muestran por turnos los sentidos de entrada y de salida. [[K6 s. 372]]')}
<p>El <b>equipo informático</b> es el conjunto de todas las piezas físicas del ordenador: la unidad central de procesamiento contiene el procesador y la memoria, y los periféricos se conectan a esta unidad. [[K6 s. 372–373]] La interfaz que permite la comunicación entre un periférico, como una impresora, y el microprocesador se denomina bus de datos; el USB (bus serie universal) es un ejemplo. [[K6 s. 372]] Unidades como el disco duro, que pueden leer y escribir, también pueden colocarse dentro de la carcasa. [[K6 s. 372]]</p>
<ul><li><b>Entrada.</b> La información tecleada, el movimiento del ratón o la imagen procedente de la cámara llegan al ordenador. [[K6 s. 372]]</li>
<li><b>Salida.</b> El monitor recibe las señales electrónicas del ordenador y las convierte en una imagen en la pantalla. [[K6 s. 372]]</li>
<li><b>Dos sentidos.</b> El monitor táctil actúa como salida cuando presenta la imagen al usuario y como entrada cuando transmite al ordenador la información del toque. [[K6 s. 372]]</li>
<li><b>Almacenamiento externo.</b> Además de los dispositivos de entrada y de salida, es la tercera clase de periféricos; permite acceder más tarde a los datos electrónicos guardados. [[K6 s. 372]]</li></ul>
<p>El <b>software</b> es el conjunto de instrucciones o programas que el ordenador interpreta y ejecuta. Una aplicación es un programa que permite al usuario realizar una tarea determinada. [[K6 s. 373]] El <b>sistema operativo</b> también es software; gestiona las aplicaciones, ejecuta las operaciones con archivos y controla los recursos del ordenador. [[K6 s. 373]]</p>
<h3>¿Dónde se almacenan los datos?</h3>
<ul><li><b>Medio magnético.</b> A la cinta magnética le siguió el disquete; los discos duros magnéticos de gran capacidad, gracias a su bajo coste, se han usado tanto en el almacenamiento interno como en el externo. [[K6 s. 372]]</li>
<li><b>Unidad de estado sólido (SSD).</b> Con la caída del coste de las SSD, la función de almacenamiento principal en los ordenadores personales ha pasado en gran medida a estas unidades. [[K6 s. 372–373]]</li>
<li><b>Medio óptico.</b> Los CD-ROM y DVD-ROM de solo lectura se han utilizado para archivar música y películas y distribuir numerosas copias. [[K6 s. 373]]</li>
<li><b>Medio remoto.</b> El registro puede enviarse por internet a un almacén situado fuera del lugar donde está el dispositivo; el almacenamiento en la nube es un ejemplo habitual de este enfoque. [[K6 s. 373]]</li></ul></section>

<section class="wrap blk ders-sec" id="fk22-ag">
<h2>Redes hospitalarias, transmisión inalámbrica y registros electrónicos</h2>
<p class="intro">Las redes de área local (LAN), Ethernet, Wi-Fi y Bluetooth llevan datos clínicos entre los dispositivos y los registros electrónicos del hospital. [[K6 s. 374–375]]</p>
${sekil('ag', 'Ethernet, Wi-Fi, Bluetooth y Bluetooth LE', 'Seleccione el tipo de conexión para comparar el camino que siguen los paquetes; los alcances típicos del Wi-Fi y del Bluetooth se muestran a la misma escala. [[K6 s. 374–375]]')}
<p>Internet se forma por la conexión de muchas redes entre sí; la red de área local (LAN), a menor escala, permite transferir datos clínicos y otra información. [[K6 s. 374]] Por ejemplo, las constantes vitales de un paciente en el quirófano pueden mostrarse de forma simultánea en el monitor central de cuidados intensivos, o una prueba de imagen puede examinarse a distancia. [[K6 s. 374]]</p>
<p>Cuando la red local del hospital se conecta a internet mediante un servidor central, los ordenadores de la red pueden aprovechar esta conexión. [[K6 s. 374]] Junto a esta ventaja surgen dos riesgos: los virus informáticos y que los datos personales caigan en manos de personas no autorizadas. [[K6 s. 374]] Por ello, la red hospitalaria debe ser robusta y estar protegida con medidas avanzadas de ciberseguridad. [[K6 s. 374]]</p>
<div class="cols"><div class="card"><h3>Transmisión por cable</h3><p>Ethernet es el conjunto de reglas que determina cómo se transmiten los datos en la red local. [[K6 s. 374]] La conexión por cable, además de fiabilidad y seguridad, permite velocidades de transmisión de datos muy altas. [[K6 s. 374]] Varios dispositivos pueden conectarse a un concentrador o a un enrutador. El enrutador determina la dirección que seguirán los paquetes de datos entre los ordenadores y el resto de la red. [[K6 s. 374]]</p></div>
<div class="card"><h3>Transmisión por ondas de radio</h3><p>Mientras que el Wi-Fi da servicio a muchos dispositivos de una red, el Bluetooth empareja un dispositivo con otro a corta distancia. [[K6 s. 374]] Los dispositivos médicos que utilizan cualquiera de las dos tecnologías también pueden enviar las mediciones al registro electrónico del paciente y eliminar la necesidad de registrar en papel. [[K6 s. 374]]</p></div></div>
<p>El K6 da para el Wi-Fi 2–5 GHz y, por lo general, unos 20 m, y para el Bluetooth 2,402–2,480 GHz y unos 10 m. [[K6 s. 375]] Como las bandas se solapan en parte, los dispositivos pueden interferirse entre sí; si la conexión se debilita, disminuyen tanto la calidad de la señal como la velocidad de transmisión de datos. [[K6 s. 375]]</p>
<p>El <b>Bluetooth LE</b> está diseñado para consumir menos energía y costar menos; como envía pequeños paquetes de datos de forma espaciada, un dispositivo en miniatura puede funcionar durante meses con una pila de botón. [[K6 s. 375]] Esta forma de transmisión no es adecuada para transmitir audio; los dispositivos de monitorización continua de glucosa que se llevan en el cuerpo y las bombas de insulina son ejemplos de uso. [[K6 s. 375]] Como las radiofrecuencias empleadas no penetran bien en el tejido humano, el Bluetooth y el Bluetooth LE por lo general no se prefieren en los dispositivos médicos implantados. [[K6 s. 375]]</p></section>
<section class="wrap blk ders-sec" id="fk22-kayit"><h2>¿Quién accede al registro electrónico y desde dónde?</h2>
<p class="intro">El lugar donde se guarda el registro clínico, cómo se hacen copias de seguridad para evitar su pérdida y con quién puede compartirse son cuestiones distintas. [[K6 s. 375]]</p>
${sekil('kayit', 'Vía de acceso a un registro de paciente', 'Seleccione las notas del hospital o el documento de salud compartido entre instituciones para seguir la vía de acceso. [[K6 s. 375–376]]')}
<p>El registro médico debe protegerse de forma segura; en el registro electrónico, para ello hay que duplicar los datos y mantener una copia de seguridad. [[K6 s. 375]] El objetivo es tener otra copia disponible ante una pérdida grave de datos. [[K6 s. 375]] Los hospitales pueden encomendar especialmente la copia de seguridad a una empresa especializada que almacena los datos fuera del hospital. [[K6 s. 375]]</p>
<p>En el almacenamiento local, el archivo está en la propia unidad del dispositivo médico, del portátil o del teléfono. [[K6 s. 375]] En la nube, en cambio, el archivo se guarda en otro lugar, en servidores que pertenecen a una tercera empresa y que esta mantiene; el acceso se realiza por internet. [[K6 s. 375]] Si se depositan datos o imágenes de pacientes en una nube que el hospital no gestiona, la confidencialidad del paciente puede vulnerarse gravemente. [[K6 s. 375]]</p>
<div class="cols"><div class="card"><h3>HCE · historia clínica electrónica</h3><p>La HCE suele referirse a las notas médicas del paciente; las personas con la autorización de acceso necesaria pueden leer estas notas a través de la red interna del hospital. [[K6 s. 375]] Lo decisivo aquí es que se puede acceder a las notas clínicas desde dentro de la institución. [[K6 s. 375]]</p></div>
<div class="card"><h3>HSE · historia de salud electrónica</h3><p>La HSE es el documento de salud de una persona que se comparte entre varios centros sanitarios e instituciones. [[K6 s. 375]] Se almacena de forma segura y cifrada, y se puede acceder a ella desde distintos lugares. [[K6 s. 375]] Este intercambio puede aumentar la exactitud y la claridad de los registros médicos; puede reducir la repetición de una misma prueba y los retrasos en el tratamiento. [[K6 s. 375]] También facilita el acceso del paciente a sus propios registros y la colaboración entre las instituciones clínicas y las de investigación. [[K6 s. 375–376]]</p></div></div><p>Piense en una prueba de imagen: que el clínico pueda abrir la imagen desde otra sala depende del acceso por la red, y que el archivo pueda recuperarse tras la pérdida de un disco, de la copia de seguridad. [[K6 s. 374–375]] Compartir el documento de salud del paciente entre instituciones puede reducir la probabilidad de que otro centro vuelva a solicitar la misma prueba. [[K6 s. 375]] Así, a partir de un único ejemplo de paciente, puede distinguir los objetivos de acceso, prevención de pérdidas y reutilización del registro en la atención clínica. [[K6 s. 374–375]]</p>
</section>

<section class="wrap blk ders-sec" id="fk22-p1"><h2>Part I · ¿Verdadero o falso?</h2><p>Evalúe cada afirmación de forma independiente.</p>
<div data-viz="mtf" data-q="fk22-1"></div><div data-viz="mtf" data-q="fk22-2"></div><div data-viz="mtf" data-q="fk22-3"></div></section>

<section class="wrap blk ders-sec" id="fk22-p2"><h2>Part II · SOE 2</h2>
<div class="card soe-soru"><h3>Medición clínica y equipamiento</h3><p>Explique paso a paso el funcionamiento de un monitor de paciente con el modelo de «caja negra». En el acondicionamiento de la señal, explique los distintos papeles de la amplificación temprana y del filtrado paso banda, y por qué es necesaria la conversión A–D. [[K6 s. 365–372]]</p></div>
<ol class="iskelet">
<li><b>Detección.</b> La magnitud medida se convierte en una bioseñal bruta mediante un sensor/transductor (p. ej., una galga extensiométrica para medir la presión; el ECG ya es eléctrico). [[K6 s. 365–367]]</li>
<li><b>Amplificación temprana.</b> La señal pequeña (ECG ≈ 1 mV, ganancia ≈ 1000; para el EEG la ganancia necesaria es mayor) se amplifica pronto para que quede por encima del ruido de los circuitos posteriores; sin embargo, esta operación por sí sola no aumenta la SNR existente. [[K6 s. 369–370]]</li>
<li><b>Filtrado.</b> En el ejemplo del ECG del libro, el filtro paso bajo suprime la interferencia de la red eléctrica en las frecuencias altas; el filtro paso banda ideal suprime las frecuencias situadas a ambos lados de la banda elegida. [[K6 s. 370–371]]</li>
<li><b>Conversión A–D.</b> La onda analógica se convierte en 0 y 1; los datos digitales resisten la degradación, se almacenan y se transmiten por la red. [[K6 s. 371–372]]</li>
<li><b>Algoritmo y presentación.</b> El microprocesador calcula el valor clínico (p. ej., la SpO₂ en el pulsioxímetro) utilizando datos de calibración cuando es necesario y lo presenta en la pantalla (LCD/OLED). [[K6 s. 366–374]]</li>
</ol>
<p class="note"><b>Dibuje.</b> Trace el diagrama de bloques Magnitud medida → Transductor → Amplificador + Filtro → Convertidor A–D → Microprocesador/Algoritmo → Presentación/Almacenamiento y el gráfico ganancia–frecuencia del filtro paso banda. [[K6 s. 366–371]]</p>
<p><b>Posibles preguntas adicionales.</b> Dé tres ejemplos de transductores de las Tablas 22.1–22.2. ¿Por qué el Bluetooth LE por lo general no se prefiere en los dispositivos implantados? ¿Cuál es la diferencia entre la HCE y la HSE? [[K6 s. 367–375]]</p></section>

<section class="wrap blk ders-sec" id="fk22-ozet"><h2>Resumen</h2><ul class="ozet">
<li>Cadena de medida de caja negra: magnitud medida → sensor/transductor → amplificación + filtrado → conversión A–D → algoritmo → almacenamiento/presentación. [[K6 s. 365–366]]</li>
<li>La amplificación temprana refuerza la señal frente al ruido posterior, pero no elimina el ruido existente; los filtros suprimen las bandas de frecuencia no deseadas (50–60 Hz, etc.). [[K6 s. 369–371]]</li>
<li>El convertidor A–D transforma la onda analógica en una secuencia de números binarios y permite un almacenamiento resistente a la degradación y el procesamiento algorítmico. [[K6 s. 371–372]]</li>
<li>El OLED ofrece alto contraste y bajo consumo de energía con películas orgánicas finas; el LCD, con su alta densidad de píxeles, es adecuado para la visualización de cerca. [[K6 s. 374]]</li>
<li>El Bluetooth LE ofrece larga duración de la batería con pequeños paquetes espaciados, pero por lo general no se prefiere en los implantes porque su penetración en el tejido es deficiente. [[K6 s. 375]]</li>
<li>La HCE recoge las notas clínicas de los pacientes dentro del hospital; la HSE es el registro de salud compartido y cifrado entre instituciones. [[K6 s. 375]]</li>
</ul>
<div data-viz="tamam" data-modul="fizik" data-bolum="22"></div>
<nav class="ders-gec"><a href="#/dersler/fizik/21b">← Biopotenciales: ECG, EMG, EEG y marcapasos</a><a href="#/dersler/fizik/23">Siguiente: Ultrasonidos →</a></nav></section>`,
  };
})();
