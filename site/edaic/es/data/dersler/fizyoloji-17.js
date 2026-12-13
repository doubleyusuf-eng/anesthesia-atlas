/* Fizyoloji Bölüm 17 · Oksijen sunumu ve gereksinimi (K1 İngilizce baskı s. 74–76).
   Ders metni, sorular ve bileşen açıklamaları bu atlas için yazılmıştır; kitaptan metin, tablo ya da şekil kopyalanmaz.
   Her olgusal bilgi K1 sayfa işaretiyle İngilizce özgün sayfaya bağlıdır. Bileşen tarifleri: docs/tasarim/fiz17.md */
VERI.sorular = VERI.sorular || {};
VERI.sorular['fiz17-1'] = {
  no: 1, kok: 'Respecto al consumo y al aporte globales de oxígeno:', kagit: 'Paper A · fisiología, Capítulo 17', kaynak: '[[K1 s. 74–75]]',
  onermeler: [
    { t: 'El coeficiente 10 de la ecuación del flujo de oxígeno se añade para tener en cuenta el oxígeno disuelto en el plasma.', d: false, n: 'Falso. El 10 es un coeficiente de conversión de unidades: el gasto cardíaco se expresa en litros/minuto y el CaO₂ por cada 100 mL de sangre. El oxígeno disuelto ya está incluido en el término 0,023 × PaO₂ del CaO₂. [[K1 s. 74]]' },
    { t: 'Según el principio de Fick inverso, el V̇O₂ se calcula multiplicando el gasto cardíaco por la diferencia entre los contenidos arterial y venoso de oxígeno (con el factor de conversión de unidades).', d: true, n: 'Verdadero. V̇O₂ = GC × (CaO₂ − CvO₂) × 10. El oxígeno consumido es el oxígeno «extraído» de la sangre arterial y se refleja en la diferencia arteriovenosa de contenido de oxígeno. [[K1 s. 74]]' },
    { t: 'Para el cálculo de Fick inverso, el contenido venoso de oxígeno se mide idealmente en sangre venosa mixta obtenida con un catéter de arteria pulmonar.', d: true, n: 'Verdadero. El GC y el CvO₂ pueden medirse con un catéter de arteria pulmonar; el CvO₂ debe medirse realmente en sangre venosa mixta. El CaO₂ se calcula a partir de la gasometría arterial periférica. [[K1 s. 74]]' },
    { t: 'En un paciente con GC de 5 L/min, SaO₂ del 98% y PaO₂ de 13 kPa, si la [Hb] baja de 15 a 8 g/dL, el ḊO₂ cae de unos 1000 a 540 mL/min mientras el gasto cardíaco no cambie.', d: true, n: 'Verdadero. El CaO₂ baja de 20,0 a 10,8 mL/100 mL y el ḊO₂ de 1000 a 540 mL/min; el aporte se acerca a la mitad de lo normal. [[K1 s. 74–75]]' },
    { t: 'La disminución de la viscosidad de la sangre contribuye al aumento compensatorio del gasto cardíaco en la anemia.', d: true, n: 'Verdadero. La anemia aumenta el gasto cardíaco para mantener el ḊO₂; parte del aumento se debe a la baja viscosidad de la sangre anémica. [[K1 s. 75]]' },
  ],
};
VERI.sorular['fiz17-2'] = {
  no: 2, kok: 'Respecto a la tasa de extracción de oxígeno (TEO):', kagit: 'Paper A · fisiología, Capítulo 17', kaynak: '[[K1 s. 75]]',
  onermeler: [
    { t: 'La TEO es el cociente entre el V̇O₂ y el ḊO₂.', d: true, n: 'Verdadero. TEO = V̇O₂ / ḊO₂; en reposo 250 / 1000 = 0,25. [[K1 s. 75]]' },
    { t: 'La TEO normal en reposo es de 0,5–0,6.', d: false, n: 'Falso. La TEO normal es de 0,2–0,3: solo se consume el 20–30% del oxígeno aportado y el resto vuelve a los pulmones con la sangre venosa. Aproximadamente 0,6 es la TEO del corazón. [[K1 s. 75]]' },
    { t: 'Una TEO de 0,2–0,3 corresponde a una saturación de la Hb con O₂ en sangre venosa mixta del 50–60%.', d: false, n: 'Falso. Una TEO de 0,2–0,3 corresponde a una saturación de la Hb con O₂ en sangre venosa mixta del 70–80%. [[K1 s. 75]]' },
    { t: 'La alta TEO del corazón hace que el miocardio sea muy sensible a la isquemia cuando baja la presión de perfusión coronaria.', d: true, n: 'Verdadero. La TEO del corazón es de aproximadamente 0,6; como la extracción es alta incluso en reposo, un descenso de la presión de perfusión coronaria provoca isquemia con facilidad. [[K1 s. 75]]' },
    { t: 'La TEO de los cuerpos carotídeos es alta; esto refleja su función de detectar la composición de la sangre.', d: false, n: 'Falso. Los cuerpos carotídeos tienen un aporte alto y un consumo bajo; por eso su TEO es baja. Esta TEO baja es la que refleja su función de detectar la composición de la sangre. [[K1 s. 75]]' },
  ],
};
VERI.sorular['fiz17-3'] = {
  no: 3, kok: 'Respecto a la relación entre el aporte y el consumo de oxígeno y el periodo perioperatorio:', kagit: 'Paper A · fisiología, Capítulo 17', kaynak: '[[K1 s. 75–76]]',
  onermeler: [
    { t: 'Por encima del ḊO₂ crítico, el V̇O₂ depende del aporte.', d: false, n: 'Falso. Por encima del ḊO₂ crítico, el V̇O₂ es independiente del aporte: los tejidos mantienen constante el consumo aumentando la extracción. La dependencia del aporte comienza por debajo del valor crítico. [[K1 s. 75]]' },
    { t: 'Cuando el ḊO₂ cae por debajo del valor crítico, el V̇O₂ disminuye rápidamente y los tejidos se ven obligados a obtener su energía por vías anaerobias.', d: true, n: 'Verdadero. Esta es la zona dependiente del aporte; el libro llama umbral anaerobio al ḊO₂ crítico. [[K1 s. 75]]' },
    { t: 'Los fármacos adrenérgicos, la destete de la ventilación mecánica y la fisioterapia pueden aumentar el V̇O₂ en el paciente crítico.', d: true, n: 'Verdadero. Factores adicionales que pueden aumentar notablemente el V̇O₂ en el paciente crítico: inflamación, sepsis y fiebre; fármacos adrenérgicos; destete de la ventilación mecánica; intervenciones como la fisioterapia; quemaduras, traumatismos y convulsiones. [[K1 s. 75]]' },
    { t: 'En la anestesia general, la ventilación mecánica y la parálisis muscular compensan parte del aumento perioperatorio del V̇O₂ al eliminar el trabajo respiratorio.', d: true, n: 'Verdadero. Los otros dos factores compensadores son los sedantes e hipnóticos, que reducen la tasa metabólica cerebral, y el ayuno preoperatorio, que reduce el consumo de O₂ del intestino. [[K1 s. 76]]' },
    { t: 'La respuesta inflamatoria tras una cirugía mayor aumenta el V̇O₂ en reposo en aproximadamente un 50% y este aumento desaparece en las primeras horas.', d: false, n: 'Falso. El aumento del 50% se mantiene durante muchos días. Por eso, antes de la operación debe saberse si el paciente tiene reserva cardiopulmonar para afrontar el aumento necesario del ḊO₂ tras la cirugía. [[K1 s. 76]]' },
  ],
};

const D17_NAV = [
  ['d17-vo2', 'Consumo y aporte'], ['d17-anemi', 'Cálculo y anemia'], ['d17-oer', 'Tasa de extracción'],
  ['d17-kritik', 'ḊO₂ crítico'], ['d17-anestezi', 'Anestesia'],
  ['d17-p1', 'Part I'], ['d17-p2', 'Part II'], ['d17-ozet', 'Resumen'],
];

SAYFALAR['dersler/fizyoloji/17'] = {
  grup: 'dersler', eyebrow: 'Fisiología · Parte 2 · Fisiología respiratoria · Capítulo 17', baslik: 'Aporte y demanda de oxígeno',
  lede: '¿Cuánto oxígeno llega a los tejidos por minuto, cuánto se utiliza y en qué punto el aporte resulta insuficiente? Este capítulo trata el consumo y el aporte globales de oxígeno, la tasa de extracción y el ḊO₂ crítico, y su relevancia en la anemia, la enfermedad crítica y la anestesia. [[K1 s. 74–76]]',
  html: `
<nav class="wrap ders-nav" aria-label="En este capítulo">${D17_NAV.map(([id, ad], i) => `<button type="button" data-scroll="${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="d17-vo2">
  <h2>Consumo (V̇O₂) y aporte (ḊO₂) de oxígeno</h2>
  <p class="intro">El oxígeno que llega a los tejidos por minuto es el <b>ḊO₂</b> y el oxígeno que utilizan los tejidos es el <b>V̇O₂</b>; ambos se calculan a partir del gasto cardíaco y del contenido de oxígeno de la sangre. [[K1 s. 74]]</p>
  <div class="viz">
    <div class="viz-head"><h3>Una circulación, dos ecuaciones: ¿qué se aporta y qué se extrae?</h3></div>
    <div data-viz="f17_fick"></div>
    <p class="viz-cap" aria-live="polite"><b>Una circulación, dos ecuaciones.</b> La rama roja muestra lo que se aporta a los tejidos (ḊO₂), el recuadro del tejido lo que se extrae (V̇O₂) y la rama azul la sangre venosa mixta que vuelve a los pulmones; los puntos de medición están señalados. [[K1 s. 74]]</p>
    <p class="viz-foot">Esquema; los valores proceden del ejemplo en reposo del libro. CvO₂ ≈ 15 mL/100 mL es un cálculo del Atlas: 20,0 − 250 ÷ (5 × 10). [[K1 s. 74–75]]</p>
  </div>
  <div class="blk-body">
    <p>El <b>consumo global de O₂</b> (V̇O₂, mL/min) es el volumen de O₂ que el organismo consume por minuto; en el metabolismo aerobio refleja de cerca la tasa metabólica. En un varón de 70 kg en reposo (nivel del mar, temperatura estándar) su valor típico es de <b>250 mL/min</b>. El <b>aporte global de O₂</b> (ḊO₂, mL/min) es el volumen de O₂ que se lleva de los pulmones a los tejidos por minuto. [[K1 s. 74]]</p>
    <p>El <b>principio de Fick inverso</b>, V̇O₂ = GC × (CaO₂ − CvO₂) × 10, obtiene el consumo como el oxígeno «extraído» de la sangre arterial, es decir, la diferencia arteriovenosa de contenido de oxígeno. El GC y el CvO₂ se miden con un catéter de arteria pulmonar, porque el CvO₂ debe medirse realmente en sangre venosa mixta; el CaO₂ se calcula a partir de la gasometría arterial periférica. La <b>ecuación del flujo de oxígeno</b>, ḊO₂ = GC × CaO₂ × 10, multiplica el flujo solo por el contenido arterial. [[K1 s. 74]]</p>
    <p>En las dos ecuaciones el GC se expresa en L/min y los contenidos en mL de O₂/100 mL de sangre; el 10 es un coeficiente de conversión de unidades. El contenido se obtiene con la ecuación del Capítulo 8: CaO₂ = (1,34 × [Hb] × SaO₂/100%) + 0,023 × PaO₂ ([Hb] en g/dL, PaO₂ en kPa). [[K1 s. 74]]</p>
    <p>Durante el ejercicio, la contracción muscular requiere O₂ adicional y el V̇O₂ aumenta con la intensidad del ejercicio. En un momento dado la velocidad a la que se aporta O₂ a los tejidos limita el V̇O₂, muy probablemente porque se alcanza el límite de difusión en la microcirculación muscular; los músculos pasan del metabolismo aerobio al anaerobio, que obtiene la energía por glucólisis. El libro llama <b>V̇O₂máx</b> al consumo en este punto de transición: se relaciona estrechamente con el rendimiento en el ejercicio máximo; el entrenamiento aumenta el V̇O₂máx y, con ello, el rendimiento (véase el Capítulo 43). [[K1 s. 74]]</p>
  </div>
  <div class="note plain" style="margin-top:12px"><b>Nota del Atlas.</b> Aquí el libro une dos umbrales: el consumo a partir del cual el metabolismo anaerobio empieza a sumarse al aerobio es el <b>umbral anaerobio</b>, y la meseta en la que el V̇O₂ no sube aunque aumente la carga de trabajo es el <b>V̇O₂máx</b> (se definen por separado en el Capítulo 43 [[K1 s. 186]]). El umbral anaerobio llega primero y por encima de él el metabolismo aerobio continúa.</div>
</section>

<section class="wrap blk ders-sec" id="d17-anemi">
  <h2>Cálculo del aporte e importancia clínica: anemia</h2>
  <p class="intro">Como el ḊO₂ es un producto, si baja el gasto cardíaco o el contenido arterial el aporte baja casi en la misma proporción; en la anemia el gasto cardíaco aumenta para intentar compensarlo. [[K1 s. 74–75]]</p>
  <div class="viz">
    <div class="viz-head"><h3>Flujo de oxígeno: gasto cardíaco × contenido arterial</h3></div>
    <div data-viz="f17_aki"></div>
    <p class="viz-cap" aria-live="polite"><b>Normal.</b> GC 5 L/min, [Hb] 15 g/dL, SaO₂ 98%, PaO₂ 13 kPa: CaO₂ ≈ 20,0 mL/100 mL, ḊO₂ = 5 × 20,0 × 10 ≈ 1000 mL/min. Cada punto representa oxígeno unido a la hemoglobina y la velocidad del flujo representa el gasto cardíaco. [[K1 s. 74]]</p>
    <p class="viz-foot">PaO₂ constante en 13 kPa (término disuelto 0,30 mL/100 mL). Los ≈9,3 L/min del paso de compensación y el indicador de TEO (con V̇O₂ de 250 mL/min) son cálculos del Atlas; los puntos en movimiento son esquemáticos. [[K1 s. 74–75]]</p>
  </div>
  <div class="blk-body">
    <p>El paso 1 de la figura muestra al paciente del ejemplo del libro, en reposo y respirando aire ambiente. Si la [Hb] baja a 8 g/dL, el CaO₂ = (1,34 × 8 × 98/100) + 0,023 × 13 ≈ <b>10,8 mL/100 mL</b> y el ḊO₂ = 5 × 10,8 × 10 ≈ <b>540 mL/min</b>: el aporte cae a casi la mitad de lo normal (paso 2). [[K1 s. 75]]</p>
    <p>El cálculo tiene un defecto: el gasto cardíaco del paciente anémico no se queda en el valor normal de 5 L/min. La anemia aumenta el gasto cardíaco de forma compensatoria para mantener el ḊO₂; parte del aumento se debe a la baja viscosidad de la sangre anémica (paso 3). [[K1 s. 75]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d17-oer">
  <h2>ḊO₂ y V̇O₂: la tasa de extracción de oxígeno</h2>
  <p class="intro">Los tejidos utilizan solo el 20–30% del oxígeno que se les aporta y el resto vuelve a los pulmones con la sangre venosa: la <b>TEO = V̇O₂ / ḊO₂</b> es normalmente de 0,2–0,3 y corresponde a una saturación de la Hb con O₂ en sangre venosa mixta del 70–80%. [[K1 s. 75]]</p>
  <div class="viz">
    <div class="viz-head"><h3>Extracción en el lecho tisular: ¿qué llega, qué se consume y qué vuelve?</h3></div>
    <div data-viz="f17_oer"></div>
    <p class="viz-cap" aria-live="polite"><b>Reposo.</b> ḊO₂ 1000 mL/min, V̇O₂ 250 mL/min: TEO 0,25. Tres cuartas partes del oxígeno aportado vuelven a los pulmones con la sangre venosa; SvO₂ ≈ 74%. Según el libro, la TEO normal es de 0,2–0,3 y la saturación venosa mixta correspondiente es del 70–80%. [[K1 s. 75]]</p>
    <p class="viz-foot">SvO₂ ≈ SaO₂ × (1 − TEO), porque TEO = (CaO₂ − CvO₂) / CaO₂ (SaO₂ 98%, se desprecia el O₂ disuelto; aproximación del Atlas). Los valores de hipotensión y ejercicio son ejemplos; en los órganos las bandas representan proporciones y para el cuerpo carotídeo el libro no da cifras. [[K1 s. 75]]</p>
  </div>
  <div class="blk-body">
    <p>Si el ḊO₂ disminuye (p. ej., en la hipotensión) o el V̇O₂ aumenta (p. ej., en el ejercicio o la sepsis), los tejidos deben extraer más O₂ de la sangre que pasa para mantener el metabolismo aerobio y la TEO sube. [[K1 s. 75]]</p>
    <p>La TEO normal también varía notablemente de un órgano a otro. En los cuerpos carotídeos el ḊO₂ es alto y el V̇O₂ bajo; la TEO baja refleja su función de detectar los cambios en la composición de la sangre. La TEO del corazón es alta (≈0,6); por eso, cuando baja la presión de perfusión de las arterias coronarias, el corazón es muy sensible a la isquemia. [[K1 s. 75]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d17-kritik">
  <h2>ḊO₂ crítico: en condiciones normales y en la enfermedad crítica</h2>
  <p class="intro">Cuando el aporte disminuye, los tejidos mantienen constante el consumo aumentando la extracción; cuando el ḊO₂ cae por debajo de un valor crítico, el consumo también baja. [[K1 s. 75]]</p>
  <div class="viz">
    <div class="viz-head"><h3>Relación V̇O₂–ḊO₂: meseta, ḊO₂ crítico y dependencia del aporte</h3></div>
    <div data-viz="f17_kritik"></div>
    <p class="viz-cap" aria-live="polite"><b>Zona de reposo.</b> ḊO₂ 1000 mL/min, V̇O₂ 250 mL/min; TEO 0,25. El aporte supera con creces la demanda: la pendiente de la recta trazada desde el origen hasta el punto de trabajo es la TEO. [[K1 s. 75]]</p>
    <p class="viz-foot">Modelo esquemático: V̇O₂ = mínimo (demanda; TEO máxima × ḊO₂). El libro no da una cifra para el ḊO₂ crítico; la TEO máxima de 0,7 (punto de cambio de pendiente ≈360 mL/min) y los valores de la enfermedad crítica (350 mL/min, 0,35) son ejemplos; la transición real no es tan brusca. La forma bifásica normal y el inicio de la dependencia con un ḊO₂ mucho más alto en la sepsis proceden del libro. [[K1 s. 75–76]]</p>
  </div>
  <div class="blk-body">
    <p>En reposo los tejidos siguen extrayendo 250 mL de O₂ por minuto de la sangre capilar que pasa, para el metabolismo aerobio, hasta que el ḊO₂ desciende a un <b>valor crítico</b>; el libro llama <b>umbral anaerobio</b> a este ḊO₂ crítico. Hasta el umbral, el V̇O₂ es <b>independiente del aporte</b>. Cuando el ḊO₂ cae por debajo, el V̇O₂ disminuye rápidamente y los tejidos se ven obligados a obtener la energía por vías anaerobias: el V̇O₂ pasa a ser <b>dependiente del aporte</b>. La Figura 17.1a del libro muestra esta relación en dos fases (bifásica). [[K1 s. 75–76]]</p>
  </div>
  <div class="note plain" style="margin-top:12px"><b>Nota del Atlas.</b> La etiqueta «anabolic threshold» de la Figura 17.1a es una errata; lo correcto es el umbral anaerobio del texto. Aquí el término es un valor crítico de <i>aporte</i> en reposo (ḊO₂, mL/min), mientras que en la prueba de esfuerzo cardiopulmonar es el valor de <i>consumo</i> (V̇O₂, mL/kg/min) a partir del cual interviene el metabolismo anaerobio al aumentar la carga de trabajo [[K1 s. 186]].</div>
  <h3 style="margin:20px 0 8px">Importancia clínica: enfermedad crítica</h3>
  <div class="blk-body">
    <p>En el paciente crítico la relación entre el aporte y la demanda de O₂ es más compleja. Factores adicionales que pueden aumentar notablemente el V̇O₂: inflamación, sepsis y fiebre; administración de fármacos adrenérgicos; destete de la ventilación mecánica; intervenciones como la fisioterapia; quemaduras, traumatismos y convulsiones. [[K1 s. 75]]</p>
    <p>En la sepsis grave y en el SDRA el V̇O₂ pasa a depender del aporte con un ḊO₂ mucho más alto y no se observa la relación bifásica normal (Figura 17.1b; en la figura «Enfermedad crítica»). No está claro si esto se debe a que el ḊO₂ crítico es mucho más alto de lo normal o a que disminuye la capacidad de los tejidos para extraer O₂ de la sangre. [[K1 s. 75–76]]</p>
    <p>En los pacientes con riesgo de fallo orgánico, el <b>tratamiento precoz dirigido por objetivos</b> (EGDT) ha significado tradicionalmente monitorización invasiva y manejo hemodinámico agresivo; los resultados de los ensayos aleatorizados más recientes son contradictorios. [[K1 s. 75]]</p>
  </div>
  <div class="note plain" style="margin-top:12px"><b>Nota del Atlas.</b> La «dependencia patológica del aporte» en la sepsis es controvertida: cuando el V̇O₂ y el ḊO₂ se calculan a partir de las mismas mediciones, el error de medición compartido genera una relación artificial (acoplamiento matemático); cuando el V̇O₂ se mide a partir de los gases respiratorios, la relación desaparece en la mayoría de los estudios. La contradicción a la que alude el libro [[K1 s. 75]]: el estudio unicéntrico de Rivers (2001) comunicó que el EGDT reducía la mortalidad en la sepsis grave y el shock séptico, y los estudios multicéntricos ProCESS, ARISE y ProMISe (2014–2015) no lo confirmaron; las guías actuales no recomiendan de forma rutinaria el EGDT protocolizado.</div>
</section>

<section class="wrap blk ders-sec" id="d17-anestezi">
  <h2>Importancia clínica: anestesia, consumo y aporte de oxígeno</h2>
  <p class="intro">En el periodo perioperatorio el V̇O₂ suele estar por encima del valor «de reposo» de 250 mL/min; la anestesia general compensa solo una parte de este aumento. [[K1 s. 75–76]]</p>
  <div class="viz">
    <div class="viz-head"><h3>V̇O₂ perioperatorio y ḊO₂ necesario</h3></div>
    <div data-viz="f17_periop"></div>
    <p class="viz-cap" aria-live="polite"><b>Antes de la operación.</b> V̇O₂ en reposo 250 mL/min, ḊO₂ 1000 mL/min, TEO 0,25. [[K1 s. 74–75]]</p>
    <p class="viz-foot">El libro no da la magnitud de los aumentos y descensos durante la operación; ese tramo solo indica la dirección. El aumento del 50% procede del libro [[K1 s. 76]]; el ḊO₂ y el gasto cardíaco necesarios, si la TEO se mantiene en 0,25, son un cálculo del Atlas.</p>
  </div>
  <div class="cols" style="margin-top:14px">
    <div class="card clin"><span class="tag clin">Factores que aumentan el V̇O₂</span><ul style="margin-top:8px"><li>Cirugía</li><li>Dolor y ansiedad</li><li>Inflamación, sepsis y fiebre</li><li>Escalofríos posoperatorios [[K1 s. 75]]</li></ul></div>
    <div class="card basic"><span class="tag basic">Factores compensadores en la anestesia general</span><ul style="margin-top:8px"><li>Sedantes/hipnóticos: reducen la tasa metabólica cerebral, un componente importante del V̇O₂ en reposo.</li><li>Ventilación mecánica y parálisis muscular: eliminan el trabajo respiratorio.</li><li>Ayuno preoperatorio: reduce el consumo de O₂ del intestino. [[K1 s. 76]]</li></ul></div>
  </div>
  <div class="blk-body">
    <p>La respuesta inflamatoria tras una cirugía mayor aumenta el V̇O₂ en reposo en un <b>50%</b> y este aumento se mantiene durante muchos días. Por eso, antes de la operación debe saberse si el paciente tiene reserva cardiopulmonar para afrontar el aumento del ḊO₂ necesario tras la cirugía. Existen varias pruebas de esfuerzo preoperatorias; puede decirse que la que mejor evalúa la reserva es la prueba de esfuerzo cardiopulmonar (PECP) (véase el Capítulo 43). [[K1 s. 76]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d17-p1">
  <h2>En Part I</h2>
  <p class="intro">Las preguntas MTF de este capítulo se centran sobre todo en ecuaciones y cifras: la diferencia entre el principio de Fick inverso y la ecuación del flujo y el coeficiente 10, los valores de V̇O₂ y ḊO₂ en reposo, el cálculo y la compensación en la anemia, la TEO normal y la SvO₂ correspondiente, el contraste entre el corazón y los cuerpos carotídeos, las zonas «independiente» y «dependiente» a ambos lados del ḊO₂ crítico, y los factores que modifican el V̇O₂ en la enfermedad crítica y en la anestesia. Las preguntas siguientes se han escrito para este Atlas; la explicación de cada afirmación remite a su página en el libro.</p>
  <div class="viz"><div data-viz="mtf" data-q="fiz17-1"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="fiz17-2"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="fiz17-3"></div></div>
</section>

<section class="wrap blk ders-sec" id="d17-p2">
  <h2>En Part II (SOE 1)</h2>
  <div class="card soe-soru"><span class="tag basic">Pregunta inicial · ejemplo</span><p style="margin-top:10px;font-size:18px"><b>«Defina el aporte de oxígeno y muestre cómo se calcula. Explique con un gráfico la relación entre el aporte y el consumo. ¿Qué cambia en un paciente con hemoglobina de 8 g/dL?»</b></p><p class="small muted" style="margin-top:6px">Pregunta escrita para este Atlas, similar a la pregunta inicial del SOE 1. Tiempo de preparación: 10 minutos.</p></div>
  <h3 style="margin:18px 0 10px">Esquema de respuesta</h3>
  <ol class="iskelet">
    <li><b>Definiciones.</b> V̇O₂: O₂ que consume el organismo por minuto (en un varón de 70 kg en reposo ≈250 mL/min). ḊO₂: O₂ que se lleva de los pulmones a los tejidos por minuto. [[K1 s. 74]]</li>
    <li><b>Ecuación del flujo y cálculo.</b> CaO₂ = (1,34 × [Hb] × SaO₂/100%) + 0,023 × PaO₂ ≈ 20,0 mL/100 mL; ḊO₂ = GC × CaO₂ × 10 ≈ 1000 mL/min. Indique que el 10 es un factor de conversión de unidades. [[K1 s. 74]]</li>
    <li><b>Medición del consumo.</b> Fick inverso: V̇O₂ = GC × (CaO₂ − CvO₂) × 10. El GC y el contenido venoso mixto con un catéter de arteria pulmonar; el CaO₂ con la gasometría arterial. [[K1 s. 74]]</li>
    <li><b>Relación entre ambos.</b> TEO = V̇O₂/ḊO₂ ≈ 0,25 (normal 0,2–0,3), con una SvO₂ correspondiente del 70–80%. La TEO varía según el órgano. En el corazón es de ≈0,6, lo que lo hace sensible a la isquemia. En los cuerpos carotídeos es baja. [[K1 s. 75]]</li>
    <li><b>Gráfico.</b> Relación bifásica: por encima del ḊO₂ crítico (umbral anaerobio) hay una meseta independiente del aporte; por debajo, el V̇O₂ depende del aporte y el metabolismo es anaerobio. En la sepsis grave y el SDRA la dependencia comienza con un ḊO₂ mucho más alto. [[K1 s. 75–76]]</li>
    <li><b>Anemia.</b> [Hb] 8 g/dL: CaO₂ 10,8 mL/100 mL y, si el GC es constante, ḊO₂ 540 mL/min. En la realidad el GC aumenta de forma compensatoria; la disminución de la viscosidad también influye. [[K1 s. 75]]</li>
    <li><b>Para terminar, relacione estos conceptos con el periodo perioperatorio.</b> Factores que aumentan el V̇O₂ (cirugía, dolor, inflamación, escalofríos) y efectos compensadores de la anestesia; tras una cirugía mayor el V̇O₂ en reposo aumenta un 50% durante días; la reserva se evalúa mejor con la PECP. [[K1 s. 75–76]]</li>
  </ol>
  <div class="cols" style="margin-top:16px">
    <div class="note"><b>Dibuje.</b> La guía recomienda empezar la respuesta con un diagrama [[S6 s. 11]]. Aquí el esquema más útil es el gráfico V̇O₂–ḊO₂: eje x, ḊO₂; eje y, V̇O₂ (mL/min); una meseta horizontal en 250 mL/min y, a su izquierda, una recta que desciende hasta el origen. Nombre el punto de cambio de pendiente «ḊO₂ crítico = umbral anaerobio» y las dos zonas «dependiente del aporte» e «independiente del aporte». Marque el punto de trabajo normal en un ḊO₂ de 1000 mL/min; la pendiente de la recta trazada desde el origen hasta este punto es la TEO. Encima, añada la curva de la enfermedad crítica, que depende del aporte con un ḊO₂ mucho más alto.</div>
    <div class="note plain"><b>Posibles preguntas adicionales.</b> ¿Cómo mide el V̇O₂ en la clínica y por qué se necesita sangre venosa mixta? ¿Por qué aumenta el gasto cardíaco en el paciente anémico? ¿Por qué el corazón es tan sensible a la isquemia? Si baja la SvO₂, ¿qué indica sobre el aporte y el consumo? ¿De qué formas reduce la anestesia general el V̇O₂? ¿Cómo evalúa la reserva cardiopulmonar antes de la operación? Todas las respuestas están en los apartados anteriores. [[K1 s. 74–76]]</div>
  </div>
</section>

<section class="wrap blk ders-sec" id="d17-ozet">
  <h2>Resumen</h2>
  <ul class="ozet">
    <li>El V̇O₂ es el oxígeno que consume el organismo por minuto; en un varón de 70 kg en reposo ≈250 mL/min. Se calcula con el principio de Fick inverso: GC × (CaO₂ − CvO₂) × 10; el CvO₂ se mide en sangre venosa mixta con un catéter de arteria pulmonar. [[K1 s. 74]]</li>
    <li>ḊO₂ = GC × CaO₂ × 10 (10 = factor de conversión de unidades); con valores típicos, CaO₂ 20,0 mL/100 mL y ḊO₂ 1000 mL/min. [[K1 s. 74]]</li>
    <li>Con [Hb] de 8 g/dL, si el GC no cambia el ḊO₂ cae a 540 mL/min; en la realidad el GC aumenta de forma compensatoria, en parte porque disminuye la viscosidad de la sangre. [[K1 s. 75]]</li>
    <li>TEO = V̇O₂/ḊO₂: normalmente 0,2–0,3 y SvO₂ del 70–80%. Como en el corazón es ≈0,6, el miocardio es sensible a la isquemia; en los cuerpos carotídeos es baja. [[K1 s. 75]]</li>
    <li>Hasta el ḊO₂ crítico (umbral anaerobio) el V̇O₂ es independiente del aporte; por debajo depende del aporte y la energía se obtiene por vías anaerobias. [[K1 s. 75]]</li>
    <li>En la sepsis grave y el SDRA el V̇O₂ pasa a depender del aporte con un ḊO₂ mucho más alto. Los resultados de los ensayos aleatorizados más recientes sobre el tratamiento precoz dirigido por objetivos son contradictorios. [[K1 s. 75]]</li>
    <li>El V̇O₂ perioperatorio aumenta con la cirugía, el dolor y la ansiedad, la inflamación y los escalofríos; en la anestesia, los sedantes, la ventilación y la parálisis, junto con el ayuno, compensan una parte. Tras una cirugía mayor el V̇O₂ en reposo aumenta un 50% durante días; la PECP es la que mejor evalúa la reserva cardiopulmonar. [[K1 s. 75–76]]</li>
  </ul>
  <div data-viz="tamam" data-bolum="17"></div>
  <nav class="ders-gec" aria-label="Entre capítulos">
    <a href="#/dersler/fizyoloji/16">← Capítulo 16 · Zonas de ventilación–perfusión en el pulmón</a>
    <a href="#/dersler/fizyoloji/18">Siguiente: Capítulo 18 · Ecuación del gas alveolar →</a>
  </nav>
</section>`,
};
