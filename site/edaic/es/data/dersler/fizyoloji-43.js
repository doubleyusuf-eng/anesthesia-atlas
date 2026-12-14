/* Fizyoloji Bölüm 43 · Egzersiz testleri (K1 İngilizce baskı s. 185–188).
   Ders metni, sorular ve bileşen açıklamaları bu atlas için yazılmıştır; kitaptan metin, tablo ya da şekil kopyalanmaz.
   Her olgusal bilgi K1 sayfa işaretiyle İngilizce özgün sayfaya bağlıdır. */
VERI.sorular = VERI.sorular || {};
VERI.sorular['fiz43-1'] = {
  no: 1, kok: 'Sobre la evaluación preoperatoria de la aptitud física:', kagit: 'Paper A · fisiología, Capítulo 43', kaynak: '[[K1 s. 185]]',
  onermeler: [
    { t: 'La magnitud de la respuesta al estrés quirúrgico es independiente de la gravedad del traumatismo quirúrgico.', d: false, n: 'Falso. La respuesta al estrés es proporcional a la gravedad del traumatismo quirúrgico y aumenta el V̇O₂. [[K1 s. 185]]' },
    { t: 'El DASI es un cuestionario de autoevaluación de 12 preguntas en el que cada actividad física se pondera en MET según su coste metabólico.', d: true, n: 'Verdadero. El paciente que no puede realizar actividades de al menos 4 MET tiene un riesgo alto de complicaciones perioperatorias. [[K1 s. 185]]' },
    { t: 'En la prueba de marcha incremental en lanzadera, el paciente camina a velocidad constante entre dos conos separados 20 m.', d: false, n: 'Falso. Los conos están separados 9 m y el tiempo disponible para llegar al siguiente cono se acorta progresivamente. [[K1 s. 185]]' },
    { t: 'El paciente que no puede caminar al menos 250 m en la prueba de lanzadera tiene un mayor riesgo de complicaciones perioperatorias.', d: true, n: 'Verdadero. La prueba es barata y sencilla, pero es posible que el paciente con amputación, enfermedad vascular periférica o artrosis de cadera o rodilla no pueda caminar. [[K1 s. 185]]' },
    { t: 'Al interrogarlos, los pacientes suelen referir una tolerancia al ejercicio inferior a la real.', d: false, n: 'Falso. Las preguntas siguen siendo subjetivas y los pacientes suelen referir una tolerancia al ejercicio superior a la real. [[K1 s. 185]]' },
  ],
};
VERI.sorular['fiz43-2'] = {
  no: 2, kok: 'Sobre la prueba de esfuerzo cardiopulmonar (CPET):', kagit: 'Paper A · fisiología, Capítulo 43', kaynak: '[[K1 s. 185–186]]',
  onermeler: [
    { t: 'En la CPET se miden los gases espirados mientras el paciente camina en una cinta a carga constante.', d: false, n: 'Falso. El paciente pedalea con una carga de trabajo que aumenta de forma continua en un cicloergómetro con freno electromagnético. [[K1 s. 185]]' },
    { t: 'El umbral anaeróbico es el valor de V̇O₂ en el que el metabolismo anaerobio sustituye por completo al aerobio.', d: false, n: 'Falso. Por encima del UA el metabolismo aerobio continúa; el anaerobio se suma a él. [[K1 s. 186]]' },
    { t: 'Un V̇O₂ pico inferior a 15 mL kg⁻¹ min⁻¹ se asocia a un mayor riesgo de complicaciones perioperatorias.', d: true, n: 'Verdadero. El V̇O₂ pico normal suele ser de 25–40 mL kg⁻¹ min⁻¹. [[K1 s. 186]]' },
    { t: 'Un umbral anaeróbico inferior a 10,2 mL kg⁻¹ min⁻¹ se asocia a un mayor riesgo de complicaciones perioperatorias.', d: true, n: 'Verdadero. El UA y el V̇O₂ pico son dos valores importantes que se obtienen de los datos de la CPET. [[K1 s. 186]]' },
    { t: 'La CPET suele aportar datos útiles en pacientes que no pueden completar las demás pruebas de esfuerzo por enfermedad vascular periférica.', d: true, n: 'Verdadero. Esta es una de las ventajas de la CPET. [[K1 s. 186]]' },
  ],
};
VERI.sorular['fiz43-3'] = {
  no: 3, kok: 'Sobre los factores que limitan el ejercicio y los equivalentes metabólicos (MET):', kagit: 'Paper A · fisiología, Capítulo 43', kaynak: '[[K1 s. 186]]',
  onermeler: [
    { t: 'La anemia reduce el V̇O₂ pico al disminuir la capacidad de transporte de O₂ de la sangre.', d: true, n: 'Verdadero. La capacidad de transporte de O₂ de la sangre es uno de los factores que determinan el aporte de O₂ a los músculos. [[K1 s. 186]]' },
    { t: 'En el paciente sin enfermedad pulmonar grave, la capacidad de ejercicio está limitada con mayor frecuencia por el aparato respiratorio.', d: false, n: 'Falso. Salvo en la enfermedad pulmonar grave, el aparato respiratorio casi nunca limita la capacidad de ejercicio: el aumento de V̇E supera con creces el del GC y el paso de O₂ no suele estar limitado por la difusión. [[K1 s. 186]]' },
    { t: 'En el paciente que toma un β-bloqueante, el V̇O₂ pico está reducido en consecuencia.', d: true, n: 'Verdadero. Los β-bloqueantes limitan el gasto cardiaco. [[K1 s. 186]]' },
    { t: '1 MET equivale aproximadamente a un V̇O₂ de 3,5 mL kg⁻¹ min⁻¹ en el paciente en ayunas y en reposo.', d: true, n: 'Verdadero. Esta relación permite convertir los MET en V̇O₂. [[K1 s. 186]]' },
    { t: 'Poder subir cinco pisos de escaleras (≈ 8 MET) se asocia a una mortalidad perioperatoria mínima.', d: true, n: 'Verdadero. No poder subir un piso (≈ 3 MET) se asocia a un riesgo alto, y subir dos pisos (≈ 4 MET) sin parar, a un riesgo bajo. [[K1 s. 186]]' },
  ],
};

const D43_NAV = [
  ['d43-neden', '¿Por qué evaluar?'], ['d43-yontem', 'Métodos'], ['d43-cpet', 'CPET'], ['d43-vo2', 'UA y V̇O₂ pico'],
  ['d43-sinir', 'Factores limitantes'], ['d43-met', 'MET'], ['d43-p1', 'Part I'], ['d43-p2', 'Part II'], ['d43-ozet', 'Resumen'],
];

SAYFALAR['dersler/fizyoloji/43'] = {
  grup: 'dersler', eyebrow: 'Fisiología · Parte 3 · Fisiología cardiovascular · Capítulo 43', baslik: 'Pruebas de esfuerzo',
  lede: 'La cirugía aumenta el consumo de oxígeno; las pruebas de esfuerzo miden la reserva fisiológica del paciente para afrontar ese aumento. El patrón oro es la prueba de esfuerzo cardiopulmonar (CPET). [[K1 s. 185]]',
  html: `
<nav class="wrap ders-nav" aria-label="En este capítulo">${D43_NAV.map(([id, ad], i) => `<button type="button" data-scroll="${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="d43-neden">
  <h2>¿Por qué se mide la aptitud para la cirugía?</h2>
  <p class="intro">La cirugía es un estrés fisiológico: la respuesta al estrés crece en proporción a la gravedad del traumatismo quirúrgico y aumenta el consumo de oxígeno (V̇O₂). [[K1 s. 185]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Demanda de O₂ de la cirugía y capacidad del paciente para cubrirla</h3></div>
    <div data-viz="f43_talep"></div>
    <p class="viz-cap" aria-live="polite"><b>Cirugía mayor, buena reserva.</b> El paciente aumenta el aporte de O₂ para cubrir el incremento del V̇O₂. Cambie la cirugía y la reserva del paciente. [[K1 s. 185]]</p>
    <p class="viz-foot">Esquemático; la altura de las barras no es un valor medido.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>El paciente con escasa reserva fisiológica no puede aumentar lo suficiente el aporte de O₂ y puede no ser capaz de cubrir el aumento del V̇O₂. Las enfermedades respiratorias y cardiovasculares concomitantes limitan en gran medida esta respuesta; la pérdida de forma física también contribuye de manera importante. [[K1 s. 185]]</p>
    <p>En la evaluación se sopesan tres factores: la invasividad y la dificultad de la intervención; las enfermedades concomitantes, conocidas o de diagnóstico reciente, bien controladas, mal controladas o sin control; y la aptitud física, que puede cuantificarse con una prueba de esfuerzo. El objetivo es identificar al paciente con alto riesgo de complicaciones e informarle de su propio riesgo, orientar la decisión del equipo multidisciplinar (p. ej., reparación endovascular del aneurisma de aorta en vez de reparación abierta) y planificar los cuidados posoperatorios (p. ej., una cama de cuidados intermedios). [[K1 s. 185]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d43-yontem">
  <h2>¿Cómo se mide la capacidad de ejercicio?</h2>
  <p class="intro">El interrogatorio sigue siendo subjetivo; los cuestionarios y las pruebas de marcha son más objetivos, y la prueba de esfuerzo cardiopulmonar (CPET) es el patrón oro. [[K1 s. 185]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Prueba de marcha incremental en lanzadera</h3></div>
    <div data-viz="f43_mekik"></div>
    <p class="viz-cap" aria-live="polite"><b>Nivel 1.</b> El paciente camina sin parar entre dos conos separados 9 m; en cada nivel se acorta el tiempo para llegar al siguiente cono. Reproduzca la prueba. [[K1 s. 185]]</p>
    <p class="viz-foot">La duración de los niveles y el número de tramos son representativos del protocolo habitual; los 9 m y los 250 m proceden del libro [[K1 s. 185]].</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <ul>
      <li><b>Interrogatorio:</b> preguntas como «¿Cuánto puede caminar en llano?» o «¿Cuántos escalones puede subir sin parar?» son subjetivas; los pacientes suelen referir una tolerancia al ejercicio superior a la real. [[K1 s. 185]]</li>
      <li><b>Índice de estado de actividad de Duke (DASI):</b> autoevaluación de 12 preguntas que indaga si el paciente puede realizar determinadas actividades físicas; cada una se pondera en equivalentes metabólicos (MET) según su coste metabólico. El paciente que no puede realizar actividades de al menos 4 MET tiene un riesgo alto. [[K1 s. 185]]</li>
      <li><b>Prueba de marcha incremental en lanzadera:</b> el riesgo perioperatorio aumenta si el paciente camina menos de 250 m. Es barata y sencilla, pero es posible que el paciente con amputación de una extremidad inferior, enfermedad vascular periférica o artrosis de cadera o rodilla no pueda caminar. [[K1 s. 185]]</li>
    </ul>
  </div>
</section>

<section class="wrap blk ders-sec" id="d43-cpet">
  <h2>¿Qué se mide en la CPET?</h2>
  <p class="intro">Se miden los gases espirados mientras el paciente pedalea con una carga de trabajo que aumenta de forma continua en un cicloergómetro con freno electromagnético; en una prueba de 10 min se obtienen más de 5000 mediciones. [[K1 s. 185]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Montaje de la CPET y cuatro grupos de mediciones</h3></div>
    <div data-viz="f43_olcum"></div>
    <p class="viz-cap" aria-live="polite"><b>Potencia.</b> El cicloergómetro aumenta la resistencia de forma continua; la potencia desarrollada se registra en vatios (W). Toque un grupo de mediciones. [[K1 s. 185]]</p>
    <p class="viz-foot">Montaje esquemático.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>Se miden: la potencia (W); el intercambio gaseoso metabólico (V̇O₂, producción de CO₂ V̇CO₂ y cociente de intercambio respiratorio = V̇CO₂/V̇O₂); las mediciones ventilatorias (saturación de O₂, ventilación minuto V̇E, volumen corriente VT, frecuencia respiratoria, equivalentes ventilatorios de O₂ y de CO₂ V̇E/V̇O₂ y V̇E/V̇CO₂); y las mediciones cardiovasculares (frecuencia cardiaca, cambios del segmento ST en el ECG, presión arterial no invasiva). Los datos se representan en un formato estándar llamado gráfico de nueve paneles. [[K1 s. 185–186]]</p>
    <p>Una ventaja de la CPET es que suele aportar datos útiles incluso del paciente que no puede completar las demás pruebas, por ejemplo por enfermedad vascular periférica. [[K1 s. 186]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d43-vo2">
  <h2>Curva de V̇O₂: umbral anaeróbico y V̇O₂ pico</h2>
  <p class="intro">En el paciente normal, el V̇O₂ aumenta linealmente con la intensidad del ejercicio hasta el final de la prueba; de esta curva se obtienen dos valores importantes: el umbral anaeróbico (UA) y el V̇O₂ pico. [[K1 s. 186]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>V̇O₂ con carga creciente: umbral, pico y límites de riesgo</h3></div>
    <div data-viz="f43_cpet"></div>
    <p class="viz-cap" aria-live="polite"><b>Paciente normal.</b> El V̇O₂ aumenta linealmente con la potencia; por encima del UA, al metabolismo aerobio se suma el anaerobio. Reproduzca la prueba o cambie el perfil del paciente. [[K1 s. 186]]</p>
    <p class="viz-foot">Modelo: las curvas son esquemáticas; los límites de 10,2 y 15 mL kg⁻¹ min⁻¹, el intervalo normal de 25–40 y el valor de 97,5 proceden del libro [[K1 s. 186]].</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>El <b>UA</b> es el V̇O₂ por encima del cual el metabolismo aerobio se apoya en el anaerobio; un UA &lt; 10,2 mL kg⁻¹ min⁻¹ se asocia a un mayor riesgo de complicaciones perioperatorias. El <b>V̇O₂ pico</b> es el V̇O₂ más alto alcanzado en la prueba; su valor normal es típicamente 25–40 mL kg⁻¹ min⁻¹, y por debajo de 15 se asocia a un riesgo alto. [[K1 s. 186]]</p>
    <p>La prueba termina cuando el paciente no puede continuar o aparece un hallazgo indeseado, como una elevación del ST en el ECG. El V̇O₂ pico mide la «reserva fisiológica» cardiopulmonar, es decir, cuánta carga metabólica adicional de la cirugía puede soportar el paciente. En el deportista de élite, el V̇O₂ alcanza una meseta tras el aumento lineal; el valor de la meseta es el V̇O₂ máx (Capítulo 42). El V̇O₂ máx más alto medido es de 97,5 mL kg⁻¹ min⁻¹, en un ciclista de élite. [[K1 s. 186]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d43-sinir">
  <h2>¿Qué limita el ejercicio?</h2>
  <p class="intro">La limitación suele ser multifactorial: el aporte de O₂ a los músculos y el gasto cardiaco son determinantes; el aparato respiratorio, en cambio, casi nunca limita el ejercicio, salvo en la enfermedad pulmonar grave. [[K1 s. 186]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Vía del O₂ del pulmón al músculo: ¿dónde está el cuello de botella?</h3></div>
    <div data-viz="f43_zincir"></div>
    <p class="viz-cap" aria-live="polite"><b>Persona sana.</b> Según el libro, el cuello de botella es probablemente la densidad capilar de los músculos. Seleccione una situación. [[K1 s. 186]]</p>
    <p class="viz-foot">Esquemático; la barra de V̇O₂ pico solo muestra la dirección y el orden.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>La anemia reduce la capacidad de transporte de O₂ de la sangre y disminuye el V̇O₂ pico. En el ejercicio normal y en los deportistas, el factor limitante es probablemente la densidad capilar muscular; por eso los deportistas entrenan en altitud. La hipoxemia estimula con fuerza el factor de crecimiento endotelial vascular (VEGF), con lo que aumentan la vascularización muscular y el V̇O₂ pico; además provoca la secreción de eritropoyetina y eleva el hematocrito. [[K1 s. 186]]</p>
    <p>En la enfermedad cardiovascular, el corazón puede no aumentar el gasto cardiaco (GC) lo suficiente para las necesidades crecientes de los músculos; el V̇O₂ pico también es bajo en quienes toman un fármaco que limita el GC (p. ej., un β-bloqueante). El aparato respiratorio no limita el ejercicio porque el aumento de V̇E supera con creces el del GC y el paso de O₂ a través de la barrera alvéolo-capilar no suele estar limitado por la difusión (Capítulo 10). [[K1 s. 186]]</p>
  </div>
  <div class="note plain" style="margin-top:12px"><b>Nota del Atlas.</b> Se acepta en general que el principal factor limitante del V̇O₂ máx en la persona sana es el gasto cardiaco máximo, es decir, el aporte central de O₂. La densidad capilar muscular y la extracción periférica de O₂ contribuyen en menor medida.</div>
</section>

<section class="wrap blk ders-sec" id="d43-met">
  <h2>MET y V̇O₂: la escala según el número de pisos</h2>
  <p class="intro">El MET es otra forma de expresar el coste energético de una actividad (Capítulo 77): 1 MET es la tasa metabólica basal del paciente en ayunas y en reposo y equivale a un V̇O₂ de 3,5 mL kg⁻¹ min⁻¹. [[K1 s. 186]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>¿Cuántos pisos puede subir? MET, V̇O₂ y riesgo perioperatorio</h3></div>
    <div data-viz="f43_merdiven"></div>
    <p class="viz-cap" aria-live="polite"><b>Dos pisos de escaleras.</b> ≈ 4 MET, V̇O₂ ≈ 14 mL kg⁻¹ min⁻¹: el paciente que sube dos pisos sin parar tiene un riesgo bajo de mortalidad perioperatoria. Cambie el número de pisos. [[K1 s. 186]]</p>
    <p class="viz-foot">La correspondencia entre pisos y MET procede del libro [[K1 s. 186]]; el V̇O₂ se calcula como MET × 3,5.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>Esta relación permite estimar el V̇O₂ a partir del número de pisos que el paciente puede subir: el paciente que no puede subir un piso (≈ 3 MET) tiene un riesgo alto de mortalidad perioperatoria; el que sube dos pisos (≈ 4 MET) sin parar, bajo; y el que sube cinco (≈ 8 MET, V̇O₂ &gt; 20 mL kg⁻¹ min⁻¹), mínimo. 4 MET es el mismo umbral que en el DASI. [[K1 s. 185–186]]</p>
  </div>
  <div class="note plain" style="margin-top:12px"><b>Nota del Atlas.</b> El libro da 9,5 mL kg⁻¹ min⁻¹ para 3 MET; 3 × 3,5 = 10,5 mL kg⁻¹ min⁻¹. Con el mismo cálculo, 8 MET ≈ 28 mL kg⁻¹ min⁻¹; el «&gt; 20» del libro no lo contradice.</div>
</section>

<section class="wrap blk ders-sec" id="d43-p1">
  <h2>En Part I</h2>
  <p class="intro">Se pregunta en MTF: la respuesta al estrés y los objetivos de la evaluación, el DASI (12 preguntas, 4 MET), la prueba de lanzadera (9 m, 250 m) y sus limitaciones, el montaje y las mediciones de la CPET, los umbrales UA &lt; 10,2 y V̇O₂ pico &lt; 15 mL kg⁻¹ min⁻¹, el valor normal de 25–40, la meseta del V̇O₂ máx, la anemia, la densidad capilar, el β-bloqueante, que el aparato respiratorio no limita, 1 MET = 3,5 mL kg⁻¹ min⁻¹ y la escala según el número de pisos. Las preguntas siguientes están escritas para este atlas.</p>
  <div class="viz"><div data-viz="mtf" data-q="fiz43-1"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="fiz43-2"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="fiz43-3"></div></div>
</section>

<section class="wrap blk ders-sec" id="d43-p2">
  <h2>En Part II (SOE 1)</h2>
  <div class="card soe-soru"><span class="tag basic">Pregunta inicial · ejemplo</span><p style="margin-top:10px;font-size:18px"><b>«¿Cómo evalúa la aptitud física de un paciente en el que se planea una cirugía abdominal mayor? ¿Qué valores se obtienen de la CPET y qué significan?»</b></p><p class="small muted" style="margin-top:6px">Pregunta escrita para este atlas, similar a la apertura de un SOE 1. Tiempo de preparación: 10 min.</p></div>
  <h3 style="margin:18px 0 10px">Esquema de respuesta</h3>
  <ol class="iskelet">
    <li><b>Por qué.</b> La respuesta al estrés es proporcional a la gravedad del traumatismo y aumenta el V̇O₂; el paciente con escasa reserva fisiológica no puede aumentar el aporte de O₂. Factores: la intervención, las enfermedades concomitantes y la aptitud física. Objetivos: informar al paciente, orientar la decisión del equipo (p. ej., EVAR) y planificar los cuidados posoperatorios (cama de cuidados intermedios). [[K1 s. 185]]</li>
    <li><b>Interrogatorio clínico y DASI.</b> Las preguntas sobre la marcha y las escaleras son subjetivas y el paciente sobrestima su tolerancia al ejercicio. DASI: 12 preguntas ponderadas en MET; &lt; 4 MET, riesgo alto. [[K1 s. 185]]</li>
    <li><b>Prueba de marcha en lanzadera.</b> Conos separados 9 m, tiempo cada vez más corto; &lt; 250 m, riesgo aumentado. Barata, pero puede no ser factible en amputación, enfermedad vascular periférica o artrosis de cadera o rodilla. [[K1 s. 185]]</li>
    <li><b>CPET.</b> Patrón oro; trabajo creciente en bicicleta con freno electromagnético, &gt; 5000 mediciones en 10 min: potencia, V̇O₂, V̇CO₂, RER, mediciones y equivalentes ventilatorios, frecuencia cardiaca, ST, presión arterial; gráfico de nueve paneles. Aporta datos también en el paciente que no puede caminar. [[K1 s. 185–186]]</li>
    <li><b>Valores.</b> El V̇O₂ aumenta linealmente; UA &lt; 10,2 y V̇O₂ pico &lt; 15 mL kg⁻¹ min⁻¹, riesgo alto; pico normal 25–40. El pico es la reserva fisiológica; en el deportista, la meseta = V̇O₂ máx. [[K1 s. 186]]</li>
    <li><b>Factores limitantes y MET.</b> Anemia, densidad capilar, GC (cardiopatía, β-bloqueante); el aparato respiratorio no limita salvo en la enfermedad pulmonar grave. 1 MET = 3,5 mL kg⁻¹ min⁻¹; 1 piso ≈ 3, 2 pisos ≈ 4, 5 pisos ≈ 8 MET. [[K1 s. 186]]</li>
  </ol>
  <div class="cols" style="margin-top:16px">
    <div class="note"><b>Dibuje.</b> La guía recomienda empezar la respuesta con un diagrama [[S6 s. 11]]. Ponga la potencia (W) en el eje horizontal y el V̇O₂ en el vertical; en la recta ascendente marque el UA y el V̇O₂ pico al final de la prueba, y trace líneas de riesgo horizontales en 10,2 y 15 mL kg⁻¹ min⁻¹. Añada al lado la meseta del deportista (V̇O₂ máx). [[K1 s. 186]]</div>
    <div class="note plain"><b>Posibles preguntas adicionales.</b> Si el paciente dice que puede subir escaleras, ¿por qué no basta? ¿Cómo evalúa al paciente con artrosis de cadera? ¿Cómo afecta un β-bloqueante al resultado de la CPET? ¿Por qué los deportistas entrenan en altitud? ¿Cómo convierte los MET en V̇O₂? Todas las respuestas están en los apartados anteriores. [[K1 s. 185–186]]</div>
  </div>
</section>

<section class="wrap blk ders-sec" id="d43-ozet">
  <h2>Resumen</h2>
  <ul class="ozet">
    <li>La respuesta al estrés quirúrgico aumenta el V̇O₂ en proporción a la gravedad del traumatismo; el paciente con poca reserva fisiológica no puede cubrir ese aumento. La prueba sirve para informar del riesgo, decidir en equipo y planificar los cuidados posoperatorios. [[K1 s. 185]]</li>
    <li>El interrogatorio es subjetivo y optimista; un DASI &lt; 4 MET y &lt; 250 m en la prueba de lanzadera indican un riesgo aumentado. [[K1 s. 185]]</li>
    <li>La CPET es el patrón oro: intercambio gaseoso, ventilación y mediciones cardiovasculares con carga creciente; gráfico de nueve paneles; también se usa en el paciente que no puede caminar. [[K1 s. 185–186]]</li>
    <li>UA &lt; 10,2 y V̇O₂ pico &lt; 15 mL kg⁻¹ min⁻¹ se asocian a un riesgo perioperatorio alto; pico normal 25–40. El valor de la meseta en el deportista es el V̇O₂ máx (el más alto medido, 97,5). [[K1 s. 186]]</li>
    <li>La capacidad está limitada por la anemia, la densidad capilar muscular y un GC insuficiente (cardiopatía, β-bloqueante); el entrenamiento en altitud aumenta el V̇O₂ pico mediante VEGF y eritropoyetina; el aparato respiratorio casi nunca limita el ejercicio, salvo en la enfermedad pulmonar grave. [[K1 s. 186]]</li>
    <li>1 MET = 3,5 mL kg⁻¹ min⁻¹; el riesgo de mortalidad perioperatoria es alto si el paciente no puede subir un piso por las escaleras, bajo si puede subir dos y mínimo si puede subir cinco. [[K1 s. 186]]</li>
  </ul>
  <div data-viz="tamam" data-bolum="43"></div>
  <nav class="ders-gec" aria-label="Entre capítulos">
    <a href="#/dersler/fizyoloji/42">← Capítulo 42 · Fisiología del ejercicio</a>
    <a href="#/dersler/fizyoloji/44">Siguiente: Capítulo 44 · Estructura y función de la neurona →</a>
  </nav>
</section>`,
};
