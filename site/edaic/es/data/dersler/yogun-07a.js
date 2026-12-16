VERI.sorular = VERI.sorular || {};
(function () {
  'use strict';

  const K8 = (s) => `[[K8 C2 s. ${s}]]`;
  const sekil = (id, baslik, alt = '') =>
    `<div class="viz"><div class="viz-head"><h3>${baslik}</h3></div><div data-viz="yb07a_${id}"></div><p class="viz-cap" aria-live="polite"></p>${alt ? `<p class="viz-foot">${alt}</p>` : ''}</div>`;
  const tablo = (bas, satir) =>
    `<div class="tbl-wrap"><table class="tbl"><thead><tr>${bas.map((b) => `<th>${b}</th>`).join('')}</tr></thead><tbody>${satir.map((r) => `<tr>${r.map((c) => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;

  const NAV = [
    ['hacim', 'Volumen, presión, herniación'],
    ['akim', 'Flujo sanguíneo y círculos viciosos'],
    ['sivi', 'Barrera hematoencefálica y líquidos'],
    ['bakim', 'Pulmón, nutrición, temperatura'],
    ['muayene', 'Exploración y escalas'],
    ['ikb', 'Monitorización de PIC y PPC'],
    ['oto', 'Monitorización de flujo y autorregulación'],
    ['oksijen', 'SjvO₂, PbtO₂ y NIRS'],
    ['diyaliz', 'Microdiálisis'],
    ['elektrik', 'EEG y potenciales evocados'],
    ['goruntu', 'Escalas de TC'],
    ['tbh', 'Tratamiento del TCE grave'],
    ['spinal', 'Lesión medular'],
    ['p1', 'Part I'],
    ['p2', 'Part II'],
    ['ozet', 'Resumen']
  ];

  SAYFALAR['dersler/yogun/07a'] = {
    grup: 'dersler',
    eyebrow: 'Cuidados intensivos · Capítulo 7 · Lección 07a · Suplemento de Miller',
    baslik: 'Cuidados neurocríticos: PIC/PPC, traumatismo craneoencefálico grave y neuromonitorización avanzada',
    lede: `En el traumatismo craneoencefálico (TCE), el tratamiento no modifica la magnitud de la lesión primaria. En cuidados neurocríticos se monitorizan y corrigen la presión, el flujo, el oxígeno y el metabolismo para prevenir la lesión secundaria. ${K8('1111, 1121')}`,
    html: `
<nav class="wrap ders-nav" aria-label="En esta lección">${NAV.map(([id, ad], i) => `<button type="button" data-scroll="yb07a-${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="yb07a-hacim">
  <h2>Volumen, presión y herniación intracraneales</h2>
  <p class="intro">El cráneo rígido no puede expandirse. Cuando se agota la limitada capacidad de compensación, un pequeño aumento de volumen eleva de forma desproporcionada la presión intracraneal (PIC). ${K8('1111–1112')} Para el principio de Monro–Kellie y la respuesta de Cushing, véase <a href="#/dersler/fizyoloji/49">Presión intracraneal y traumatismo craneal</a>.</p>
  ${sekil('herni', 'El mismo aumento de volumen, una presión distinta', `La curva y el corte son esquemáticos; el eje de presión no lleva cifras. ${K8('1112–1113')}`)}
  <p>Esta relación suele llamarse curva de distensibilidad (compliancia), pero su nombre correcto es <strong>curva de elastancia intracraneal</strong>. Un aumento de la elastancia significa un empeoramiento de la distensibilidad. Los pequeños aumentos de volumen se compensan con el desplazamiento del líquido cefalorraquídeo (LCR) hacia el canal espinal. ${K8(1112)}</p>
  <p>El volumen lo aumentan el tejido (masa) o el líquido: sangre, edema o LCR. La sangre puede acumularse fuera de los vasos (hemorragia) o sobre todo en el lecho venoso. ${K8(1112)} El edema es de dos tipos.</p>
  <ul>
    <li><strong>Edema citotóxico:</strong> por la hipoxia se hincha el compartimento intracelular. ${K8(1112)}</li>
    <li><strong>Edema vasogénico:</strong> suele deberse a una presión arterial alta que altera la barrera hematoencefálica; el líquido se acumula en el intersticio. Las proteínas séricas pasan al tejido y sus efectos duran mucho. Es más marcado en la sustancia blanca que en la gris. ${K8('1112–1113')}</li>
  </ul>
  <h3>Compartimentos y herniación</h3>
  <p>La hoz del cerebro y el tentorio del cerebelo dividen la cavidad craneal en compartimentos; al principio, el desplazamiento del LCR a los espacios extracraneales equilibra la diferencia de presión entre ellos. Al final, el aumento de volumen empuja el tejido a través de las aberturas de estos compartimentos. ${K8(1112)}</p>
  ${tablo(['Fase', '¿Qué ocurre?', 'Hallazgo'], [
    ['Herniación lateral', 'El agujero de Monro puede obstruirse y el drenaje de LCR se altera', `El aumento de presión se intensifica ${K8(1112)}`],
    ['Herniación tentorial', 'El tercer ventrículo y el acueducto se obstruyen y el mesencéfalo se comprime', `Dilatación pupilar unilateral, parálisis del mismo lado que la masa (fenómeno de la muesca de Kernohan) o del lado contrario, anomalía respiratoria ${K8(1112)}`],
    ['Descenso cerebeloso', 'El tronco encefálico se comprime en el agujero magno', `Ambas pupilas fijas, taquicardia o bradicardia, hipertensión sistémica ${K8(1112)}`]
  ])}
  <p>El drenaje venoso también entra en un círculo vicioso. El tejido hinchado comprime las venas puente que van de la corteza a los senos. En estas venas, que actúan como una resistencia de Starling, el flujo disminuye y el aumento de presión se hace mayor y más prolongado. ${K8(1112)}</p>
</section>

<section class="wrap blk ders-sec" id="yb07a-akim">
  <h2>Flujo sanguíneo cerebral y círculos viciosos de la lesión secundaria</h2>
  <p class="intro">Las arteriolas cerebrales cambian de calibre de forma continua para mantener un flujo sanguíneo cerebral (FSC) constante, adaptado a la necesidad metabólica. Cuando se dilatan, también aumentan el volumen sanguíneo cerebral (VSC) y la PIC. ${K8('1112–1113')}</p>
  ${sekil('ska', 'Vasos y flujo al cambiar la PaO₂, la PaCO₂ y la PAM', `Las curvas se leyeron de forma aproximada de la Figura 84.3. El calibre de los vasos y la longitud de las flechas son esquemáticos. ${K8(1113)}`)}
  <p>Las arteriolas responden con dilatación al aumento de la PaCO₂, a la disminución de la PaO₂ y a una presión arterial media (PAM) baja. Además del CO₂, el hidrógeno, el potasio, el calcio, el óxido nítrico, la adenosina y el lactato son mediadores metabólicos. ${K8(1112)} Mecanismo normal: <a href="#/dersler/fizyoloji/48">Flujo sanguíneo cerebral</a>.</p>
  ${sekil('dongu', 'Dos círculos viciosos: respiratorio y hemodinámico', `El flujo es esquemático. ${K8('1113–1114')}`)}
  <p>El círculo respiratorio empieza con la pérdida de conciencia y el hemodinámico, con la hipotensión sistémica. Ambos confluyen en la vasodilatación, el aumento del VSC y de la PIC y la caída de la presión de perfusión cerebral (PPC). ${K8('1113–1114')} Por eso se preservan el gasto cardiaco y la PPC y se evita la pérdida de la vía aérea. La hipotensión asociada a hipoxemia es una causa demostrada de morbilidad cerebral. ${K8(1113)}</p>
  <h3>Lesión primaria y secundaria</h3>
  <p>La <strong>lesión primaria</strong> se produce en el momento del traumatismo o de la isquemia. La <strong>lesión secundaria</strong> se extiende poco a poco al tejido sano. Las desviaciones fisiológicas que la desencadenan son la hipotensión, la hipoxia, la hipercapnia, la hipocapnia, la hiperglucemia, la hipoglucemia, la fiebre y las convulsiones. ${K8(1113)}</p>
  <p>Cuando el aporte de oxígeno y nutrientes cae por debajo del umbral de la célula, se liberan citocinas y quimiocinas. La inflamación amplía la lesión, altera la barrera hematoencefálica y puede conducir a apoptosis y necrosis. ${K8('1112–1113')}</p>
</section>

<section class="wrap blk ders-sec" id="yb07a-sivi">
  <h2>Barrera hematoencefálica, osmolalidad y elección del líquido</h2>
  <p class="intro">La barrera hematoencefálica intacta limita incluso el paso libre de sodio y cloruro. Por eso, en el cerebro la dirección del agua no la determina la presión oncótica, sino el <strong>gradiente osmolar total</strong>. ${K8(1114)}</p>
  ${sekil('kbb', 'Elija el líquido y observe hacia dónde se mueve el agua', `El grosor de las flechas es esquemático; las osmolalidades son valores medios medidos. ${K8('1114–1115')}`)}
  <p>Paso neto de líquido a través del capilar: <strong>J<sub>v</sub> = K<sub>f</sub> × ([P<sub>c</sub> − P<sub>i</sub>] − σ[π<sub>c</sub> − π<sub>i</sub>])</strong>. P es la presión hidrostática y π la presión osmótica; c indica el capilar e i, el intersticio. K<sub>f</sub> es el producto de la superficie por la conductividad hidráulica y σ es el coeficiente de reflexión. ${K8(1114)}</p>
  <p>En el resto del cuerpo los solutos pequeños atraviesan la membrana basal y solo las proteínas grandes generan la fuerza osmótica. En el cerebro, en cambio, la contribución de la presión oncótica es de solo <strong>1 mOsm/kg</strong>. ${K8(1114)}</p>
  <p>La osmolalidad plasmática es de 280–300 mOsm/kg y, salvo que se administre una sustancia osmótica externa como el manitol, depende casi por completo del sodio: <strong>2 × [Na] + glucosa/18 + nitrógeno ureico en sangre (BUN)/2,8</strong>. Una caída de solo 4–5 mOsm/kg aumenta el edema cerebral; no se administran líquidos hipotónicos. ${K8(1114)}</p>
  ${tablo(['Líquido', 'Osmolalidad medida (mOsm/kg)', 'Osmolaridad teórica (mOsm/L)'], [
    ['Plasma', '288 [280–300]', '291'],
    ['NaCl al 0,9%', '285 [282–286]', '308'],
    ['lactato de Ringer', '257 [257–258]', '276'],
    ['Gelatina 4%', '271 [270–272]', '274'],
    ['Albúmina humana 4%', '266 [266–267]', `274,4 ${K8(1115)}`]
  ])}
  <p>La lección de la tabla es esta: el valor medido suele ser inferior al calculado. ${K8(1114)} La alteración de la barrera varía con el tiempo y con la enfermedad; el beneficio del agente hipertónico depende de ello. Una presión de perfusión excesiva y la hipotonicidad intravascular aumentan el edema. ${K8(1111)} Detalle: <a href="#/dersler/fizyoloji/47">Barrera hematoencefálica</a>.</p>
  <p>La propia lesión cerebral también altera el equilibrio de líquidos. La diabetes insípida causa poliuria, hipovolemia y, si no se trata, hipotensión. Los diuréticos osmóticos son una causa iatrogénica. La denervación simpática de las lesiones del tronco encefálico o de la médula espinal puede reducir el retorno por estasis venosa. ${K8(1114)}</p>
</section>

<section class="wrap blk ders-sec" id="yb07a-bakim">
  <h2>Todo el cuerpo al servicio del cerebro: pulmón, nutrición, glucosa y temperatura</h2>
  <p class="intro">La lesión cerebral altera otros órganos y los órganos alterados afectan al cerebro; este fenómeno se denomina comunicación cruzada entre órganos. El seguimiento por un equipo de cuidados neurocríticos se asocia con una menor mortalidad hospitalaria y una estancia más corta. ${K8(1111)}</p>
  ${sekil('yatak', 'Cabecera de un paciente con lesión cerebral', `Los ángulos y los dispositivos son representativos. ${K8('1115–1116, 1121–1122')}`)}
  ${tablo(['Sistema', 'Posibles complicaciones del TCE grave'], [
    ['General', 'Fiebre, activación inflamatoria'],
    ['Cardiovascular', 'Bradicardia, taquicardia, fibrilación auricular; hipertensión, hipotensión; disfunción del ventrículo izquierdo'],
    ['Respiratorio', 'Apnea; neumonía (por aspiración, hipostática, asociada al ventilador); edema pulmonar; SDRA'],
    ['Digestivo', 'Erosión gástrica, íleo, estreñimiento, perforación, malabsorción'],
    ['Renal', 'Deshidratación, insuficiencia renal aguda, infección urinaria'],
    ['Hematológico', 'Anemia, leucocitosis, coagulopatía y CID, trombosis venosa profunda, embolia pulmonar'],
    ['Metabólico/endocrino', `Descenso o aumento de Na, K y glucosa; hipomagnesemia, hipofosfatemia; azoemia catabólica; rabdomiólisis ${K8(1112)}`]
  ])}
  <h3>Pulmón</h3>
  <p>Una PaO₂ inferior a 60 mmHg reduce el aporte de oxígeno y, por vasodilatación, eleva la PIC. Los reflejos alterados y la aspiración repetida hacen más frecuente la neumonía. Las citocinas liberadas desde el cerebro pueden desencadenar SDRA y SRIS, y el SDRA puede a su vez desencadenar inflamación cerebral. ${K8(1114)} Véanse también <a href="#/dersler/yogun/04a">Insuficiencia respiratoria</a>, <a href="#/dersler/yogun/04b">Lesión renal aguda</a> y <a href="#/dersler/yogun/04c">Shock séptico</a>.</p>
  <p>La estrategia de «abrir el pulmón», basada en volumen corriente bajo, frecuencia alta y PEEP alta, parece aplicable al paciente neuroquirúrgico. Una <strong>PEEP de hasta 15 cmH₂O</strong> parece aumentar la oxigenación del tejido cerebral sin alterar la PIC ni la PPC. ${K8(1114)}</p>
  <h3>Nutrición y glucosa</h3>
  <p>El déficit de energía y de proteínas alarga la estancia. La nutrición enteral se inicia lo antes posible. Empezar el primer día puede reducir las infecciones y las complicaciones. El objetivo para los días 5–7 es cubrir las necesidades calóricas basales. ${K8('1115, 1122')} Para reducir la neumonía asociada al ventilador se recomienda una sonda yeyunal transgástrica. ${K8(1115)} Métodos: <a href="#/dersler/yogun/03">Nutrición en cuidados intensivos</a>.</p>
  <p>La hiperglucemia de estrés se asocia con mal resultado. En cambio, el control estricto con objetivo de 80–120 mg/dL aumentó la hipoglucemia y no dio mejores resultados que el tratamiento convencional con un límite superior de 150 mg/dL. El objetivo recomendado por Miller es de <strong>110–150 mg/dL</strong>. ${K8(1115)}</p>
  <h3>Temperatura</h3>
  <p>Más del 70% de los pacientes con lesión cerebral desarrollan fiebre y en un tercio no se encuentra la causa; suele llamarse fiebre central. Los catéteres (arteriales, venosos, de LCR) y el pulmón lesionado son las principales fuentes de infección. El umbral de lesión térmica progresiva de la célula, la barrera y el endotelio parece situarse en el intervalo de <strong>39–40 °C</strong>. El grado y la duración de la hipertermia precoz se asocian con una elevada morbilidad y mortalidad. La fiebre aumenta el consumo de oxígeno y el estrés metabólico. El control de la temperatura incluye la hipotermia leve, la normotermia controlada y el tratamiento agresivo de la fiebre. ${K8(1115)}</p>
  <ul>
    <li><strong>Método:</strong> almohadillas de gel o un dispositivo intravascular de regulación de la temperatura para minimizar la desviación; además, infusión de suero salino frío. ${K8(1115)}</li>
    <li><strong>Monitorización:</strong> medición continua de la temperatura central con sonda esofágica o vesical. ${K8(1115)}</li>
    <li><strong>Tiritona:</strong> tratamiento inmediato, primero con métodos que no producen sedación, como el paracetamol, antes que opioides, sedantes o relajantes musculares. ${K8(1115)}</li>
    <li><strong>Hipotermia:</strong> en el traumatismo craneal, la hipotermia leve–moderada no mejoró el resultado. Miller refiere un beneficio neurológico en recién nacidos con encefalopatía hipóxico-isquémica y en algunos estudios tras una parada cardiaca extrahospitalaria. ${K8(1115)}</li>
  </ul>
</section>

<section class="wrap blk ders-sec" id="yb07a-muayene">
  <h2>Exploración clínica y escalas de gravedad</h2>
  <p class="intro">Ningún monitor sustituye a la exploración neurológica periódica: muestra la función de todo el sistema nervioso y es repetible. ${K8(1115)}</p>
  ${sekil('gks', 'Calcule la puntuación GCS y vea el grado WFNS', `Los dibujos de las posturas son esquemáticos. ${K8(1117)}`)}
  <p>El hallazgo más básico es el reflejo pupilar a la luz. Su <strong>pérdida unilateral</strong> es una urgencia que puede indicar compresión del mesencéfalo por herniación uncal. La <strong>pérdida bilateral</strong> sugiere una herniación cerebelosa inminente o ya establecida; puede revertir con un tratamiento rápido. ${K8(1115)}</p>
  <p>La escala de coma de Glasgow (GCS) puntúa por separado la apertura ocular, el habla y la <em>mejor</em> respuesta motora, evaluadas con estímulos graduales. Los sedantes y los anestésicos reducen su exactitud. También se evalúan la duración de la pérdida de conciencia, la alteración de la conciencia y la amnesia postraumática. ${K8(1115)}</p>
  ${tablo(['Puntos', 'Motor', 'Verbal', 'Ocular'], [
    ['6', 'Normal (obedece órdenes)', '–', '–'],
    ['5', 'Localiza el dolor', 'Comunicación normal', '–'],
    ['4', 'Retirada al dolor', 'Desorientado', 'Espontánea'],
    ['3', 'Flexión anormal', 'Palabras inapropiadas', 'A la voz'],
    ['2', 'Extensión anormal', 'Solo sonidos', 'Al dolor'],
    ['1', 'Sin respuesta', 'Sin respuesta', `Sin respuesta ${K8(1117)}`]
  ])}
  <p>La escala de la Federación Mundial de Sociedades de Neurocirugía (WFNS) añade a la GCS el déficit motor. La escala de Hunt–Hess define la gravedad de la hemorragia subaracnoidea (HSA) y predice el resultado. ${K8(1115)} Ambas se usan en el manejo de la HSA: <a href="#/dersler/yogun/07b">HSA y vasoespasmo</a>.</p>
  ${tablo(['Grado', 'WFNS', 'Hunt–Hess', 'Supervivencia según Hunt–Hess'], [
    ['1', 'GCS 15, sin déficit motor', 'Asintomático o cefalea leve', '70%'],
    ['2', 'GCS 13–14, sin déficit motor', 'Cefalea moderada–intensa, rigidez de nuca; sin déficit salvo una posible parálisis de pares craneales', '60%'],
    ['3', 'GCS 13–14, con déficit motor', 'Alteración leve de la conciencia (confusión, letargo), déficit focal leve', '50%'],
    ['4', 'GCS 7–12, con o sin déficit', 'Estupor y/o hemiparesia', '20%'],
    ['5', 'GCS 3–6, con o sin déficit', 'Coma y/o rigidez de descerebración', `10% ${K8(1117)}`]
  ])}
</section>

<section class="wrap blk ders-sec" id="yb07a-ikb">
  <h2>Monitorización de la PIC y de la presión de perfusión cerebral</h2>
  <p class="intro">Una PIC elevada, sobre todo si es refractaria al tratamiento, se asocia con una alta mortalidad y con malos resultados a largo plazo. En el ensayo aleatorizado que recoge Miller, la monitorización de la PIC por sí sola no modificó el resultado a largo plazo. ${K8('1115–1116')}</p>
  ${sekil('monitor', '¿Dónde se colocan los monitores?', `La imagen es representativa; los dispositivos no tienen por qué usarse juntos en el mismo paciente. ${K8(1116)}`)}
  <p>Una de las indicaciones de monitorización es el traumatismo craneal grave con un hallazgo anormal en la tomografía computarizada (TC); el umbral de tratamiento es de <strong>22 mmHg</strong>. Tanto la indicación como el umbral se basan más en la opinión de expertos que en la evidencia. ${K8(1116)} Indicaciones: <a href="#/dersler/resus/01b">Traumatismo craneoencefálico</a>.</p>
  ${tablo(['', 'Microtransductor (galga extensiométrica, fibra óptica)', 'Catéter ventricular'], [
    ['Presión que muestra', 'Solo el compartimento donde se encuentra', 'PIC global: patrón de referencia'],
    ['Drenaje de LCR', 'No', 'Sí, con efecto terapéutico'],
    ['Colocación y riesgo', 'Fácil, menos invasivo', `Requiere acceso al ventrículo; mayor riesgo de hemorragia e infección ${K8(1116)}`]
  ])}
  <p>La medición no invasiva de la PIC aún no es lo bastante fiable, no puede mostrar la dinámica continua y sigue en el ámbito de la investigación. ${K8(1116)}</p>
  <h3>Importa tanto la duración como la presión</h3>
  <p>En un estudio, el <strong>tiempo total superior a 37 minutos</strong> con una PIC de 20 mmHg se asoció con mal resultado. No se observó esta relación con tiempos más cortos. Una PIC alta se tolera peor si la autorregulación está alterada o si la PPC es inferior a 50 mmHg. Interpretar la PIC con esta carga y junto con otros monitores individualiza el tratamiento. ${K8(1116)}</p>
  <h3>Presión de perfusión cerebral</h3>
  <p><strong>PPC = PAM − PIC</strong>; el punto cero de la PAM es <strong>el trago de la oreja</strong>. La elevación de la cabeza y el coma barbitúrico reducen la PIC, pero también la PAM, y la PPC puede disminuir. Tanto los valores muy altos como los muy bajos son perjudiciales; el objetivo es de <strong>60–70 mmHg</strong>. La «PPC óptima» individualizada para cada paciente es un enfoque nuevo y puede dar mejores resultados que el umbral estándar. ${K8(1116)}</p>
</section>

<section class="wrap blk ders-sec" id="yb07a-oto">
  <h2>Monitorizar a pie de cama el flujo sanguíneo y la autorregulación</h2>
  <p class="intro">El cerebro no tiene reservas de energía ni de oxígeno y exige un flujo ininterrumpido. Aunque la presión parezca suficiente, el flujo puede ser insuficiente. ${K8(1116)}</p>
  ${tablo(['FSC (mL/100 g/min)', 'Resultado'], [
    ['50', 'Normal'],
    ['20', 'Enlentecimiento en el EEG; por debajo de este valor la función se altera'],
    ['15', 'EEG isoeléctrico'],
    ['6–15', 'Penumbra isquémica'],
    ['&lt;6', `Muerte neuronal ${K8('1116–1117')}`]
  ])}
  <p>La TC de perfusión y la PET dan información detallada, pero no permiten una monitorización continua. A pie de cama hay dos métodos: ${K8('1116–1117')}</p>
  ${tablo(['', 'Flujómetro de difusión térmica', 'Doppler transcraneal (DTC)'], [
    ['Principio', 'Diferencia entre un termistor unos grados más caliente que el tejido y la sonda de temperatura → FSC absoluto', 'Desplazamiento Doppler → <em>velocidad</em> del flujo en las grandes arterias'],
    ['Característica', 'Invasivo, continuo, cuantitativo, local', 'No invasivo, continuo; muy buena resolución temporal'],
    ['Localización', 'Región con riesgo de hipoperfusión', 'Ventanas oftálmica, temporal y del agujero magno; polígono de Willis'],
    ['Uso', 'Vasoespasmo, autorregulación', 'FSC insuficiente, autorregulación, reactividad al CO₂, vasoespasmo, estenosis, pronóstico en el TCE'],
    ['Limitación', 'Error de colocación, pérdida de datos al recalibrar', `La relación entre la velocidad y el FSC es lineal solo si la sección del vaso y el ángulo son constantes ${K8(1117)}`]
  ])}
  <p>Una velocidad alta en la arteria cerebral media puede deberse tanto a vasoespasmo como a hiperemia. El <strong>índice de Lindegaard</strong> (velocidad en la arteria cerebral media / velocidad en la carótida extracraneal) distingue ambos. ${K8(1117)} Para el umbral, véase <a href="#/dersler/klinik/08b">Traumatismo craneal y aneurisma</a>.</p>
  <h3>¿Funciona la autorregulación?</h3>
  ${sekil('prx', 'Índice de reactividad a la presión: ¿las dos ondas van en el mismo sentido?', `Las ondas y la nube de puntos son un modelo; el índice está entre −1 y +1. ${K8(1118)}`)}
  <ul>
    <li><strong>Autorregulación estática:</strong> se provoca un cambio sostenido de la presión arterial durante un tiempo mediante una prueba de inclinación o un vasopresor. ${K8(1117)}</li>
    <li><strong>Autorregulación dinámica:</strong> se desinflan rápidamente manguitos de muslo inflados por encima de la presión sistólica. ${K8('1117–1118')}</li>
    <li><strong>Monitorización continua:</strong> el índice de reactividad a la presión es el coeficiente de correlación de Pearson entre las curvas de la PIC y de la presión arterial. ${K8(1118)}</li>
  </ul>
  <p>También se puede calcular un índice de autorregulación con la velocidad de flujo por DTC, la PbtO₂ o los datos de NIRS en lugar de la PIC. La pérdida de la autorregulación se asocia con mal resultado y orienta el tratamiento y el pronóstico. ${K8(1118)}</p>
</section>

<section class="wrap blk ders-sec" id="yb07a-oksijen">
  <h2>Oxigenación cerebral: SjvO₂, PbtO₂ y NIRS</h2>
  <p class="intro">Estos tres métodos muestran el equilibrio entre el aporte y el consumo de oxígeno, pero el volumen de tejido cerebral evaluado varía según el método. ${K8('1118–1119')}</p>
  ${sekil('fokal', '¿Qué problemas detecta cada monitor?', `La exploración es esquemática; los intervalos proceden del libro. ${K8('1118–1119')}`)}
  ${tablo(['', 'SjvO₂', 'PbtO₂', 'NIRS'], [
    ['Localización', 'Bulbo yugular a través de la vena yugular interna', 'Sustancia blanca subcortical viable en riesgo', `Sobre la piel de la frente, no invasivo ${K8('1116, 1118–1119')}`],
    ['Normal', '55–75%', '20–45 mmHg', '60–75%; el umbral inferior varía mucho según el paciente'],
    ['Bajo', '&lt;50%: aporte insuficiente o consumo excesivo', '&lt;15–20 mmHg isquemia, &lt;10 mmHg isquemia grave', 'En cirugía cardiaca, un descenso respecto al valor basal en vigilia se asocia con mal resultado'],
    ['Alto', '&gt;75%: hiperemia o ictus', '–', '–'],
    ['Limitación', 'Media global: puede pasar por alto un cambio focal; el catéter puede desplazarse', 'Local: solo alrededor de la sonda', `Baja sensibilidad a la hipoperfusión cerebral aislada ${K8('1118–1119')}`]
  ])}
  <h3>Saturación venosa yugular de oxígeno</h3>
  <p>El principio de Fick se aplica a la inversa para valorar el flujo. Si el hematocrito y el metabolismo son constantes, la diferencia arteriovenosa se amplía a medida que disminuye el flujo: <strong>(SaO₂ − SjvO₂) × Hb × 1,34 = CMRO₂ / FSC</strong>. Las saturaciones se introducen como fracciones. Si se desprecia el oxígeno disuelto, el lado izquierdo es la diferencia arteriovenosa de contenido de oxígeno. La CMRO₂ es la tasa de consumo de oxígeno del cerebro. ${K8(1118)}</p>
  <p>La punta del catéter está en el bulbo yugular, a la altura del agujero yugular, o más allá de los grandes senos; en la radiografía lateral se ve por encima del borde inferior de C1. La medición se hace con muestras de sangre intermitentes o de forma continua con fibra óptica. Tanto los valores bajos como los altos se asocian con mal resultado. ${K8(1118)}</p>
  <p>La diferencia arteriovenosa de contenido de oxígeno refleja mejor la suficiencia del flujo y el resultado. Algunos autores añaden el gradiente cerebral de lactato; el objetivo es basar el tratamiento en indicadores metabólicos y no en presiones. Los problemas técnicos y la baja sensibilidad han reducido el uso del método. ${K8(1118)}</p>
  <h3>Presión de oxígeno en el tejido cerebral</h3>
  <p>El electrodo miniaturizado de Clark puede combinarse con el catéter de PIC. En algunos estudios que usan conjuntamente los objetivos de PIC &lt;20, PPC 60–70 y PbtO₂ &gt;20 mmHg se ha descrito un beneficio frente a la monitorización de solo PIC y PPC. En algunos estudios, una PbtO₂ baja se asocia con mal resultado tras un TCE. ${K8(1118)} Si la PbtO₂ cae por debajo de 20 mmHg:</p>
  <ol>
    <li>Optimice los ajustes del ventilador. ${K8(1118)}</li>
    <li>Si es necesario, administre oxígeno al 100% durante 2 minutos; este paso temporal eleva el valor y confirma que la sonda funciona. ${K8(1118)}</li>
    <li>Optimice la PPC, la PIC, la hemoglobina y el nivel de sedación. ${K8(1118)}</li>
  </ol>
  <h3>Espectroscopia de infrarrojo cercano</h3>
  <p>La luz atraviesa el hueso, se dispersa en el tejido y se refleja en proporción inversa a la concentración de absorbentes como la hemoglobina. Un detector recoge la luz que llega a la corteza y vuelve; el detector situado justo al lado capta la señal del tejido superficial; el algoritmo estima la saturación tisular a partir de ambas. ${K8(1118)} Principio físico: <a href="#/dersler/fizik/15b">NIRS</a>.</p>
  <p>No hay datos de calidad que respalden su uso en el TCE, la HSA y el ictus. En cambio, es un muy buen monitor de tendencia en la hipoperfusión de causa <em>sistémica</em>, como en la cirugía cardiaca. ${K8(1119)}</p>
</section>

<section class="wrap blk ders-sec" id="yb07a-diyaliz">
  <h2>Microdiálisis cerebral: la bioquímica del tejido</h2>
  <p class="intro">La microdiálisis ayuda a distinguir entre una reducción del aporte de sustratos y una alteración del uso celular de la energía. ${K8(1119)}</p>
  ${sekil('diyaliz', '¿Por qué ha subido el cociente lactato/piruvato?', `El número de partículas es representativo; el libro no da un umbral numérico para este cociente. ${K8(1119)}`)}
  <p>La sonda se coloca en el tejido en riesgo a través de un orificio en el cráneo. El límite de la membrana semipermeable de su extremo es de <strong>20 kDa</strong>. El lactato, el piruvato, la glucosa, el glicerol y el glutamato pasan al dializado a favor de sus gradientes y se miden a pie de cama mediante cromatografía líquida de alta presión. ${K8(1119)}</p>
  ${tablo(['Patrón', 'Interpretación'], [
    ['Lactato/piruvato ↑ + piruvato ↓ + glucosa ↓', 'Posible reducción grave del aporte de sustrato energético y asociación con mal resultado'],
    ['Lactato/piruvato ↑ + piruvato y glucosa normales', 'Causa no isquémica, por ejemplo disfunción mitocondrial'],
    ['Glutamato ↑', 'Lesión excitotóxica'],
    ['Glicerol ↑', `Daño de la membrana neuronal ${K8(1119)}`]
  ])}
  <p>Las sondas nuevas, con un límite de <strong>100 kDa</strong>, captan también biomarcadores como la S100B y las citocinas. El beneficio clínico del tratamiento guiado por microdiálisis sigue siendo discutido. ${K8(1119)}</p>
</section>

<section class="wrap blk ders-sec" id="yb07a-elektrik">
  <h2>EEG, potenciales evocados y monitorización multimodal</h2>
  <p class="intro">La electroencefalografía (EEG), los potenciales evocados y la electroneuromiografía se usan en el diagnóstico y la monitorización. La monitorización neurofisiológica muestra la función del cerebro <em>en ese momento</em>; no predice complicaciones futuras. ${K8(1119)} Detalle técnico: <a href="#/dersler/klinik/07b">Monitorización electrofisiológica</a>.</p>
  ${sekil('eeg', 'Trazados que anuncian un buen o mal resultado', `Los trazados son esquemáticos. ${K8(1119)}`)}
  <h3>EEG</h3>
  <ul>
    <li>Los electrodos del sistema 10/20 registran la actividad espontánea de las neuronas corticales; se analizan la frecuencia, la amplitud y la potencia. El EEG procesado usa estos datos para valorar la profundidad anestésica. ${K8(1119)}</li>
    <li>En el paciente inconsciente, la <strong>crisis no convulsiva</strong> es frecuente y se asocia con hipertensión intracraneal y alteraciones metabólicas. Para detectarla se necesita un EEG continuo. ${K8(1119)}</li>
    <li>La detección automática de crisis está llena de falsos positivos y negativos y no sustituye a un neurólogo con formación en EEG. ${K8(1119)}</li>
    <li>Tras una lesión anóxica, el <strong>patrón de brote-supresión, el coma alfa y el delta de bajo voltaje</strong> indican mal resultado, y una reactividad persistente del EEG, buen resultado. ${K8(1119)}</li>
    <li>La electrocorticografía invasiva puede detectar de forma continua las despolarizaciones propagadas, que aparecen en cerca de la mitad de los pacientes con traumatismo craneal y pueden causar lesión secundaria. ${K8(1119)}</li>
  </ul>
  <h3>Potenciales evocados</h3>
  <p>Se miden la latencia y la amplitud de la respuesta a un estímulo acústico, somatosensorial, visual o magnético transcraneal; se vigila la integridad de las vías centrales y periféricas. ${K8(1119)}</p>
  <ul>
    <li>Si no hay alteración periférica ni cervical, la <strong>ausencia bilateral de N20</strong> ante la estimulación del nervio mediano es, según Miller, el indicador más fiable de que no habrá despertar en el coma anóxico. ${K8(1119)}</li>
    <li>La conservación de los potenciales evocados cognitivos predice con alta probabilidad el despertar, sea cual sea la causa del coma. ${K8(1119)}</li>
    <li>Tras un TCE, el mejor indicador de mal resultado es el deterioro de la actividad del tronco encefálico. ${K8(1119)}</li>
  </ul>
  <h3>Monitorización multimodal</h3>
  <p>La PIC, la autorregulación, la PbtO₂, el EEG continuo y la microdiálisis se interpretan juntos para buscar el mecanismo de la lesión secundaria e individualizar el tratamiento. En el futuro se espera que los modelos computacionales resuman estos datos para cada paciente. ${K8(1119)}</p>
</section>

<section class="wrap blk ders-sec" id="yb07a-goruntu">
  <h2>Neuroimagen y escalas de TC</h2>
  <p class="intro">En el paciente inconsciente con lesión cerebral, las herramientas diagnósticas básicas son la TC (con angio-TC) y la RM. La RM tarda más, pero es más sensible a las lesiones del tronco encefálico y a la lesión axonal. ${K8('1119–1120')}</p>
  ${sekil('marshall', 'Marshall: cisternas, desplazamiento y volumen de la lesión', `Los cortes son esquemáticos. ${K8(1120)}`)}
  <p>Lesiones que se buscan: masa intracraneal, contusión, lesión neuronal/axonal, hematoma epidural y subdural, HSA, ictus isquémico o hemorrágico, trombosis venosa/de senos y edema o resangrado posoperatorios. ${K8(1120)}</p>
  ${tablo(['Categoría de Marshall', 'Cisternas', 'Desplazamiento de la línea media', 'Lesión de densidad alta/mixta mayor de 25 mL'], [
    ['Lesión difusa I', 'Sin patología visible', '–', 'Ninguna'],
    ['Lesión difusa II', 'Abiertas; puede haber pequeñas densidades lesionales', '0–5 mm', 'Ninguna'],
    ['Lesión difusa III', 'Comprimidas o ausentes', '0–5 mm', 'Ninguna'],
    ['Lesión difusa IV', '–', '&gt;5 mm', 'Ninguna'],
    ['V: masa evacuada', '–', '–', 'Cualquier lesión evacuada quirúrgicamente'],
    ['VI: masa no evacuada', '–', '–', `Presente, no evacuada ${K8(1120)}`]
  ])}
  <p>En el TCE, las escalas de TC de Estocolmo y Helsinki parecen predecir el resultado con más exactitud que las de Marshall y Rotterdam. En el ictus, ASPECTS puntúa los signos isquémicos precoces en las regiones M1–M6 y los ganglios basales. ${K8(1120)}</p>
  <h3>Cantidad de sangre en la HSA</h3>
  ${tablo(['Grado', 'Fisher', 'Fisher modificada*'], [
    ['0', '–', 'Sin sangre'],
    ['1', 'Sin sangre', 'HSA fina, sin hemorragia intraventricular'],
    ['2', 'Capa fina y difusa de sangre, sin coágulo', 'HSA fina, con hemorragia intraventricular'],
    ['3', 'Coágulo localizado y/o capa vertical de sangre ≥1 mm', 'HSA gruesa, sin hemorragia intraventricular'],
    ['4', 'HSA difusa presente o ausente; coágulo intracerebral o intraventricular', `HSA gruesa, con hemorragia intraventricular ${K8(1120)}`]
  ])}
  <p>*Un grosor vertical de 1 mm separa las capas finas de sangre de las gruesas. La puntuación total de Hijdra parece superior a la de Fisher modificada para valorar la cantidad de sangre y predecir el vasoespasmo. ${K8(1120)}</p>
  <div class="note plain"><b>Nota del Atlas.</b> La traducción del libro dice, para el grado 2 de Fisher, «no hay capa de sangre menor de 1 mm»; lo correcto es que no hay capas de 1 mm o más. Un grosor de al menos 1 mm es el criterio del grado 3. ${K8(1120)}</div>
</section>

<section class="wrap blk ders-sec" id="yb07a-tbh">
  <h2>Traumatismo craneoencefálico grave: objetivos y tratamiento</h2>
  <p class="intro">No se ha demostrado que ningún fármaco reduzca la lesión secundaria. El tratamiento consiste en llevar oxígeno y glucosa a la célula cerebral: mantener la PPC, reducir la PIC y asegurar la oxigenación. ${K8('1111, 1121')} Para el manejo quirúrgico e intraoperatorio, véanse <a href="#/dersler/klinik/08a">Hipertensión intracraneal</a> y <a href="#/dersler/klinik/08b">Traumatismo craneal</a>.</p>
  <p>Las principales causas del TCE grave son los accidentes de tráfico, las agresiones, las caídas y el maltrato doméstico; es la primera causa de muerte y discapacidad en los varones jóvenes. El resultado es peor en edades avanzadas y tras una caída. La lesión primaria es contusa o penetrante y va de la contusión local a focos difusos, laceración y hematoma. La lesión penetrante que atraviesa ambos lados del mesencéfalo suele ser mortal. ${K8(1120)}</p>
  ${tablo(['Criterio', 'Leve', 'Moderado', 'Grave'], [
    ['Neuroimagen estructural', 'Normal', 'Normal o anormal', 'Normal o anormal'],
    ['Pérdida de conciencia', '&lt;30 min', '30 min–24 h', '&gt;24 h'],
    ['Amnesia postraumática', '0–1 día', '&gt;1 y &lt;7 días', '&gt;7 días'],
    ['GCS (mejor puntuación en 24 h)', '13–15', '9–12', '3–8'],
    ['Escala abreviada de lesiones (AIS): cabeza', '1–2', '3', `4–6 ${K8(1120)}`]
  ])}
  <p>La AIS puntúa el riesgo de mortalidad de 1 (leve) a 6 (no salvable). En el TCE grave predice la mortalidad a corto plazo tan bien como la GCS. Como una lesión oculta puede escapar al primer cribado, la exploración se repite siguiendo los principios del soporte vital avanzado en trauma. ${K8(1120)}</p>
  <h3>Escalones de la lesión secundaria</h3>
  <p>El tratamiento no modifica la magnitud de la lesión primaria; la única solución son medidas como el casco y el airbag. ${K8(1121)}</p>
  <p>El edema, la hemorragia y la obstrucción del flujo de LCR elevan la PIC. La PPC y el flujo arterial pueden disminuir. La hipoxia tisular y la pérdida de la autorregulación agravan la lesión. La liberación de neurotransmisores excitadores, la glucólisis anaerobia y el ácido láctico, la depleción de ATP, el aumento del Ca²⁺ intracelular, los radicales libres, la proteólisis, la inflamación y la apoptosis amplían la lesión. ${K8(1121)}</p>
  <p>La descarga simpática, la inflamación y las alteraciones endocrinas, electrolíticas, de la coagulación, cardiacas y respiratorias también contribuyen a la lesión secundaria; se tratan de inmediato. La HSA traumática está presente en el 60% de los ingresos por TCE y en cerca del 20% de ellos puede aparecer un vasoespasmo que produce lesión isquémica. ${K8(1121)}</p>
  <h3>Lista de control de la PIC</h3>
  ${sekil('basamak', '¿Cómo reducen las intervenciones la PIC?', `Los cambios de volumen y de presión son representativos. No comparan la eficacia de las intervenciones. ${K8('1112, 1121')}`)}
  <p>Una PIC superior a 22 mmHg se asocia con un aumento de la mortalidad y requiere tratamiento. La sedación profunda puede lograrse con barbitúricos o propofol. ${K8(1121)} La lista de nueve puntos del libro:</p>
  <ol>
    <li>Normotensión, normocapnia, normoxia, normotermia, normoglucemia y normovolemia. ${K8(1121)}</li>
    <li>Cabeza elevada 30°; evite la rotación. ${K8(1121)}</li>
    <li>PPC de 60–70 mmHg; no administre líquidos en gran cantidad ni vasoconstrictores a dosis altas. ${K8(1121)}</li>
    <li>PaCO₂ de 35–40 mmHg. Si la PIC es &gt;20–25 mmHg, hiperventilación <em>de corta duración</em>: PaCO₂ de 30–35 mmHg. ${K8(1121)}</li>
    <li>Sedación adecuada. ${K8(1121)}</li>
    <li>Drenaje de LCR si aún se identifican los ventrículos. ${K8(1121)}</li>
    <li>Considere manitol o suero salino hipertónico. ${K8(1121)}</li>
    <li>Considere barbitúricos con monitorización del EEG. ${K8(1121)}</li>
    <li>Controle la fiebre. ${K8(1121)}</li>
  </ol>
  <ul>
    <li><strong>La hiperventilación</strong> reduce el VSC y la PIC por vasoconstricción, pero puede dejar el aporte de oxígeno por debajo del consumo. Es un puente hasta que actúen las demás medidas. ${K8(1121)}</li>
    <li><strong>La craniectomía descompresiva</strong> reduce la PIC en los estudios que recoge Miller, pero aumenta el número de pacientes que viven en estado vegetativo o con lesión grave. ${K8(1121)}</li>
    <li><strong>La hipotermia leve profiláctica</strong> no es superior a la normotermia. ${K8(1121)}</li>
    <li><strong>Los corticoides a dosis altas</strong> influyeron negativamente en la mortalidad y la morbilidad en un estudio con más de 10.000 pacientes: no se administran para la PIC. ${K8(1121)}</li>
  </ul>
  <h3>Presión arterial, oxígeno y ventilación</h3>
  ${sekil('sistolik', 'Límite inferior de la presión sistólica por edad según Miller', `${K8(1121)}`)}
  <p>Forzar la PPC por encima de 70 mmHg con líquidos y vasopresores aumenta el riesgo de insuficiencia respiratoria. Una presión sistólica inferior a 90 mmHg es un fuerte indicador de mal resultado. La relación entre la presión sistólica o la PAM y el resultado tiene forma de U aplanada. El libro discute 135 mmHg como posible objetivo sistólico. ${K8(1121)}</p>
  <div class="note plain"><b>Nota del Atlas.</b> La traducción del libro dice en este párrafo «PPC por debajo de 90 mmHg»; lo correcto es la presión arterial sistólica (PAS). ${K8(1121)} A los 50–69 años la traducción dice &gt;100 mmHg, mientras que la 4.ª edición de la Brain Trauma Foundation dice ≥100 mmHg.</div>
  <p>Si la GCS es ≤8, intube al paciente y mantenga la PaO₂ por encima de 80 mmHg. Si es necesario, puede usarse una PEEP de hasta 15 cmH₂O. Se monitorizan de forma continua la presión arterial, la frecuencia cardiaca y la SpO₂, y de forma regular la volemia, la diuresis y la GCS. ${K8(1121)}</p>
  <h3>Sedación y elección de fármacos</h3>
  ${tablo(['Fármaco', 'Papel en el TCE'], [
    ['Propofol', `Su corta semivida sensible al contexto facilita la exploración diaria. Si se administra a dosis altas durante varios días, vigile la aparición del síndrome de infusión de propofol. ${K8(1121)}`],
    ['Barbitúrico, benzodiazepina', `La mayoría tienen una semivida larga y son poco adecuados para la perfusión. ${K8(1122)}`],
    ['Anestésico volátil', `Puede usarse a dosis bajas. A concentraciones altas, la vasodilatación directa aumenta el VSC y la PIC. ${K8(1122)}`],
    ['Ketamina', `Miller recoge la preocupación por un aumento de la PIC. Sin embargo, <strong>en el paciente intubado y ventilado</strong> no tiene un efecto adverso sobre la PIC. Reduce la necesidad de vasopresores y opioides, aumenta la motilidad intestinal y es broncodilatadora. ${K8(1122)}`],
    ['Sufentanilo, fentanilo, remifentanilo', `No afectan negativamente a la PIC si se mantiene la PAM. ${K8(1122)}`],
    ['Relajantes musculares', `Miller excluye la succinilcolina por la preocupación de que pueda aumentar la PIC. ${K8(1122)}`],
    ['Óxido nitroso, etomidato', `Miller no recomienda estos agentes tras un TCE grave. ${K8(1122)}`]
  ])}
  <h3>Tratamientos de soporte</h3>
  <ul>
    <li><strong>Nutrición:</strong> lo más precoz posible, con sonda yeyunal transgástrica; las necesidades calóricas basales se cubren en los días 5–7. ${K8(1122)}</li>
    <li><strong>Traqueostomía precoz:</strong> puede reducir los días de ventilación mecánica; no hay evidencia de que reduzca la mortalidad ni la neumonía nosocomial. ${K8(1122)}</li>
    <li><strong>Tromboprofilaxis:</strong> en el TCE aislado, el 25% de los pacientes presenta trombosis venosa profunda. A la profilaxis mecánica se añade heparina de bajo peso molecular o heparina no fraccionada a dosis baja, valorando el riesgo de extensión de la hemorragia. El protocolo de Parkland ayuda a fijar el momento según este riesgo. ${K8(1122)}</li>
    <li><strong>Convulsiones:</strong> la fenitoína reduce las crisis precoces de la primera semana; como se ha descrito que estas crisis no influyen en el resultado, la profilaxis no es obligatoria. Las crisis tardías no responden a la profilaxis. ${K8(1122)}</li>
  </ul>
</section>

<section class="wrap blk ders-sec" id="yb07a-spinal">
  <h2>Cuidados intensivos de la lesión medular</h2>
  <p class="intro">Hasta el 5% de los traumatismos mayores lesionan la médula y en cerca del 14% de estos pacientes la columna es inestable. La necesidad de soporte circulatorio y respiratorio depende del nivel de la lesión. ${K8(1122)}</p>
  ${sekil('spinal', 'Nivel de la lesión: ¿qué músculos respiratorios siguen funcionando?', `El cuerpo y la columna son esquemáticos. ${K8(1122)}`)}
  ${tablo(['ASIA', '¿Qué se conserva por debajo de la lesión?'], [
    ['A · completa', 'Sin función sensitiva ni motora en los segmentos S4–S5'],
    ['B · incompleta', 'Se conserva la sensibilidad, incluso en S4–S5, pero no la función motora'],
    ['C · incompleta', 'Hay función motora; más de la mitad de los músculos clave tienen fuerza menor de 3 (0–2)'],
    ['D · incompleta', 'Hay función motora; al menos la mitad de los músculos clave tienen fuerza de 3 o más'],
    ['E · normal', `Sensibilidad y función motora normales ${K8(1122)}`]
  ])}
  <p>La descompresión quirúrgica se realiza <strong>en las primeras 24 horas</strong> y se asocia con mejores resultados neurológicos. ${K8(1122)} Shock espinal y disreflexia autonómica: <a href="#/dersler/klinik/09b">Lesión medular</a>.</p>
  <h3>Circulación</h3>
  <ul>
    <li><strong>Shock neurogénico:</strong> se interrumpe la salida simpática y el tono vagal sin oposición produce hipotensión y bradicardia. Miller da un riesgo del 85% de inestabilidad cardiovascular grave en las lesiones por encima de T7. ${K8(1122)}</li>
    <li><strong>El objetivo de Miller</strong> es mantener la PAM por encima de 85–90 mmHg durante los primeros 7 días. La monitorización del gasto cardiaco orienta la fluidoterapia. ${K8(1122)}</li>
    <li><strong>No administre:</strong> líquidos hipotónicos como dextrosa al 5%, lactato de Ringer y suero salino al 0,45%, porque pueden aumentar el edema medular. ${K8(1122)}</li>
    <li><strong>Vasopresor:</strong> dopamina o noradrenalina, con efecto α₁ y β₁. La dobutamina no suele ser adecuada por su efecto β₂ y vasodilatador. ${K8(1122)}</li>
    <li><strong>Bradicardia con riesgo vital:</strong> se considera un marcapasos. ${K8(1122)}</li>
  </ul>
  <div class="note plain"><b>Nota del Atlas.</b> El objetivo de 7 días del libro refleja el enfoque antiguo. ${K8(1122)} La guía de 2024 sobre la lesión medular traumática aguda propone, como recomendación débil, elevar la PAM al menos a 75–80 mmHg durante 3–7 días y no superar los 90–95 mmHg con tratamiento activo.</div>
  <h3>Respiración</h3>
  <p>El nervio frénico (C3–C5) inerva el diafragma y los nervios torácicos inervan los músculos intercostales. El 11.º par craneal inerva el esternocleidomastoideo y el plexo cervical inerva los escalenos. Incluso con una lesión por debajo de C5, la pérdida de función de los músculos intercostales y abdominales puede causar insuficiencia respiratoria. La atonía intestinal y la distensión por simpatectomía fuerzan aún más el diafragma. ${K8(1122)}</p>
  <p>En la lesión cervical completa, la capacidad residual funcional cae de forma brusca y la pared torácica no puede estabilizarse; la insuficiencia respiratoria aguda es frecuente. No retrase la intubación, porque la hipoxia empeora el resultado. Empiece pronto el destete del ventilador; si es difícil, la traqueostomía reduce los días de ventilación mecánica y la sedación y facilita la eliminación de secreciones. ${K8(1122)}</p>
  <h3>Trombosis y neuroprotección</h3>
  <p>La estasis reduce el flujo sanguíneo de las piernas y aumenta el riesgo de tromboembolia. La profilaxis se inicia en las primeras <strong>72 horas</strong>; el filtro de vena cava inferior no es adecuado como profilaxis. ${K8(1122)}</p>
  <p>La metilprednisolona a dosis altas, el gangliósido GM-1, el riluzol, el factor de crecimiento de fibroblastos, la minociclina y el magnesio no han mejorado el resultado en grandes estudios. La hipotermia leve precoz es prometedora, pero no está confirmada. ${K8(1122)}</p>
</section>

<section class="wrap blk ders-sec" id="yb07a-p1">
  <h2>Part I · Práctica de MTF (Multiple True–False)</h2>
  <p class="intro">Marque cada afirmación por separado como verdadera o falsa.</p>
  <div data-viz="mtf" data-q="yb07a-1"></div>
  <div data-viz="mtf" data-q="yb07a-2"></div>
  <div data-viz="mtf" data-q="yb07a-3"></div>
</section>

<section class="wrap blk ders-sec" id="yb07a-p2">
  <h2>Part II · SOE · Cuidados intensivos</h2>
  <div class="card soe-soru">
    <h3>Pregunta inicial</h3>
    <p>En un TCE grave, antes de la intubación la GCS es de 3–8, en la TC las cisternas están comprimidas, el desplazamiento de la línea media es de 0–5 mm y no hay lesión de densidad alta o mixta mayor de 25 mL. Si la PIC es &gt;22 mmHg, la PPC &lt;60 mmHg y la PbtO₂ &lt;15 mmHg, ¿cómo procede? ${K8('1116, 1118, 1120–1121')}</p>
  </div>
  <h3>Esquema de respuesta</h3>
  <ol class="iskelet">
    <li><strong>Clasifique:</strong> una GCS de 3–8 es el intervalo del TCE grave. Cisternas comprimidas, desplazamiento de 0–5 mm y ausencia de lesión mayor de 25 mL corresponden a la lesión difusa III de Marshall. ${K8(1120)}</li>
    <li><strong>Calcule:</strong> PPC = PAM − PIC. El valor está por debajo del objetivo de 60–70 mmHg. Compruebe que el transductor está puesto a cero a la altura del trago. ${K8(1116)}</li>
    <li><strong>Compruebe de inmediato:</strong> pupilas, cabeza a 30° y en posición neutra, sedación adecuada, fiebre, estado de hidratación, presión sistólica según la edad, intubación y PaO₂ &gt;80 mmHg. ${K8('1115, 1121')}</li>
    <li><strong>Reduzca la PIC:</strong> drene LCR si se identifica el ventrículo. Considere manitol o suero salino hipertónico. La hiperventilación (PaCO₂ de 30–35 mmHg) es solo un puente breve y puede reducir el aporte de oxígeno. ${K8(1121)}</li>
    <li><strong>Interprete la PbtO₂:</strong> por debajo de 15 mmHg sugiere isquemia local. Los valores inferiores a 10 mmHg corresponden al intervalo de isquemia grave. Evalúe la ventilación, la PIC, la PPC, la hemoglobina y la sedación. Si es necesario, pruebe la sonda con oxígeno al 100% durante 2 minutos. ${K8(1118)}</li>
    <li><strong>PIC refractaria:</strong> barbitúricos con monitorización del EEG; discuta la craniectomía descompresiva sopesando su beneficio y el riesgo de supervivencia con discapacidad grave. No recomiende corticoides ni hipotermia profiláctica. ${K8(1121)}</li>
    <li><strong>Soporte:</strong> glucosa de 110–150 mg/dL, nutrición enteral precoz, profilaxis mecánica y momento de la heparina según el riesgo de hemorragia, EEG continuo. ${K8('1115, 1119, 1122')}</li>
  </ol>
  <div class="note"><b>Dibuje/Explique.</b> Dibuje la curva de elastancia intracraneal: el volumen en el eje horizontal y la presión en el vertical. Para dos ΔV iguales, muestre ΔP₁ y ΔP₂; después añada el ciclo hipotensión → vasodilatación → VSC ↑ → PIC ↑ → PPC ↓. ${K8('1112, 1114')}</div>
  <div class="note plain"><b>Posibles preguntas adicionales.</b> ¿Qué sugiere una SjvO₂ &gt;75% y por qué pasa por alto la isquemia focal? ${K8(1118)} ¿Qué pensaría si el cociente lactato/piruvato está elevado y el piruvato y la glucosa son normales? ${K8(1119)} ¿Usaría ketamina en un paciente intubado? ${K8(1122)} ¿Cómo cambian su objetivo de PAM y su elección de líquidos si hay además una lesión cervical completa? ${K8(1122)}</div>
</section>

<section class="wrap blk ders-sec" id="yb07a-ozet">
  <h2>Resumen</h2>
  <ul class="ozet">
    <li>Se inicia el tratamiento si la PIC es &gt;22 mmHg y el objetivo de PPC es de 60–70 mmHg; la PAM se pone a cero a la altura del trago. ${K8('1116, 1121')}</li>
    <li>El catéter ventricular es el patrón de referencia y drena LCR; el microtransductor mide solo su propio compartimento. ${K8(1116)}</li>
    <li>El valor normal de la SjvO₂ es del 55–75% y es global; el de la PbtO₂ es de 20–45 mmHg y es local; la NIRS es un buen monitor de tendencia en la hipoperfusión sistémica. ${K8('1118–1119')}</li>
    <li>Un cociente lactato/piruvato alto con glucosa y piruvato bajos indica un aporte insuficiente de sustrato; con glucosa y piruvato normales indica una causa no isquémica. ${K8(1119)}</li>
    <li>En el cerebro, el agua sigue el gradiente osmolar: una caída de 4–5 mOsm/kg aumenta el edema. ${K8(1114)}</li>
    <li>En el TCE, ni corticoides ni hipotermia profiláctica; la hiperventilación es solo un puente; Miller no recomienda succinilcolina, óxido nitroso ni etomidato. ${K8('1121–1122')}</li>
    <li>En la lesión medular, la descompresión se hace en las primeras 24 horas y la tromboprofilaxis en las primeras 72. Para el objetivo de PAM, véase la Nota del Atlas de la sección de lesión medular. ${K8(1122)}</li>
  </ul>
  <div data-viz="tamam" data-modul="yogun" data-bolum="07a"></div>
  <nav class="ders-gec" aria-label="Entre lecciones">
    <a href="#/dersler/yogun/06b">← Mecánica de la ECMO, fisiología del intercambio gaseoso, canulación, anticoagulación y destete</a>
    <a href="#/dersler/yogun/07b">Siguiente: HSA/vasoespasmo, hemorragia intracerebral, estado epiléptico, crisis de SGB/MG, infecciones del SNC y muerte encefálica →</a>
  </nav>
</section>`
  };

  const soru = (no, kok, kaynak, onermeler) => ({ no, kok, kaynak, kagit: 'Paper B · Cuidados intensivos', onermeler });

  VERI.sorular['yb07a-1'] = soru(1, 'Sobre la presión intracraneal, el equilibrio de líquidos y los cuidados generales:', 'K8 C2 B84 · Fisiología y cuidados', [
    { t: 'En la barrera hematoencefálica intacta, el paso de agua desde los capilares cerebrales lo determina sobre todo la presión oncótica del plasma.', d: false, n: 'Falso. Lo determinante es el gradiente osmolar total; la contribución de la presión oncótica es de solo 1 mOsm/kg [[K8 C2 s. 1114]].' },
    { t: 'Al calcular la presión de perfusión cerebral, el punto cero de la presión arterial media está a la altura del trago de la oreja.', d: true, n: 'Verdadero. La PPC es la diferencia entre la PAM, puesta a cero a la altura del trago, y la PIC [[K8 C2 s. 1116]].' },
    { t: 'La osmolalidad medida del lactato de Ringer es menor que la del plasma.', d: true, n: 'Verdadero. El valor medio medido es de 257 mOsm/kg en el lactato de Ringer y de 288 en el plasma [[K8 C2 s. 1115]].' },
    { t: 'Según Miller, el objetivo de glucemia recomendado en un paciente de cuidados intensivos con lesión cerebral es de 80–120 mg/dL.', d: false, n: 'Falso. Este objetivo estricto aumentó la hipoglucemia y no mejoró el resultado; el intervalo recomendado es de 110–150 mg/dL [[K8 C2 s. 1115]].' },
    { t: 'En la compresión del tronco encefálico a través del agujero magno ambas pupilas están fijas y hay hipertensión sistémica.', d: true, n: 'Verdadero. El descenso cerebeloso se acompaña también de taquicardia o bradicardia [[K8 C2 s. 1112]].' }
  ]);

  VERI.sorular['yb07a-2'] = soru(2, 'Sobre la neuromonitorización avanzada:', 'K8 C2 B84 · Monitorización', [
    { t: 'Una saturación venosa yugular de oxígeno superior al 75% sugiere hiperemia o ictus y se asocia con mal resultado.', d: true, n: 'Verdadero. El intervalo normal es del 55–75%; tanto los valores altos como los bajos se asocian con mal resultado [[K8 C2 s. 1118]].' },
    { t: 'La oximetría venosa yugular muestra la isquemia focal con más fiabilidad que la sonda de oxígeno en el tejido cerebral.', d: false, n: 'Falso. La SjvO₂ refleja la media venosa global y a veces es insensible a los cambios focales; la PbtO₂ se mide en el tejido en riesgo [[K8 C2 s. 1118]].' },
    { t: 'En la microdiálisis, un cociente lactato/piruvato alto con piruvato y glucosa normales es específico de una reducción grave del aporte de sustrato.', d: false, n: 'Falso. Este patrón indica una causa no isquémica como la disfunción mitocondrial; cuando el aporte disminuye, el piruvato y la glucosa están bajos [[K8 C2 s. 1119]].' },
    { t: 'El índice de Lindegaard sirve para distinguir si una velocidad de flujo alta en la arteria cerebral media se debe a vasoespasmo o a hiperemia.', d: true, n: 'Verdadero. La velocidad del flujo en la arteria cerebral media se compara con la de la carótida extracraneal [[K8 C2 s. 1117]].' },
    { t: 'El microtransductor parenquimatoso es el patrón de referencia de la monitorización de la PIC porque mide la PIC global.', d: false, n: 'Falso. El microtransductor muestra solo la presión del compartimento donde se encuentra; el patrón de referencia es el catéter ventricular [[K8 C2 s. 1116]].' }
  ]);

  VERI.sorular['yb07a-3'] = soru(3, 'Sobre el tratamiento del traumatismo craneoencefálico grave y de la lesión medular:', 'K8 C2 B84 · TCE y médula espinal', [
    { t: 'En el traumatismo craneoencefálico, los corticoides a dosis altas mejoran la supervivencia porque reducen la PIC.', d: false, n: 'Falso. En un estudio con más de 10.000 pacientes los corticoides tuvieron un efecto negativo sobre la mortalidad y la morbilidad; no se recomiendan los corticoides [[K8 C2 s. 1121]].' },
    { t: 'En un paciente con traumatismo craneoencefálico intubado y ventilado, la ketamina no tiene un efecto adverso sobre la PIC.', d: true, n: 'Verdadero. La posible contraindicación se debe al riesgo de que aumente la PIC; en el paciente intubado y ventilado este efecto no se observa [[K8 C2 s. 1122]].' },
    { t: 'La fenitoína reduce las crisis de la primera semana tras el traumatismo, pero no previene las crisis postraumáticas tardías.', d: true, n: 'Verdadero. Las crisis tardías no responden a las intervenciones profilácticas [[K8 C2 s. 1122]].' },
    { t: 'Según la 9.ª edición de Miller, en la lesión medular aguda se recomienda mantener la PAM por encima de 85–90 mmHg durante los primeros 7 días tras la lesión.', d: true, n: 'Verdadero. Es el objetivo antiguo que recoge el libro. Para el enfoque actual, véase la Nota del Atlas de la sección de lesión medular [[K8 C2 s. 1122]].' },
    { t: 'También puede aparecer insuficiencia respiratoria en la lesión medular por debajo del nivel C5.', d: true, n: 'Verdadero. La parálisis de los músculos intercostales y abdominales reduce la eficacia del diafragma [[K8 C2 s. 1122]].' }
  ]);
})();
