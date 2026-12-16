VERI.sorular = VERI.sorular || {};
(function () {
  'use strict';

  const A = (s) => `[[K8 C1 s. ${s}]]`;
  const B = (s) => `[[K8 C2 s. ${s}]]`;
  const sekil = (id, baslik, cap, alt = '') =>
    `<div class="viz"><div class="viz-head"><h3>${baslik}</h3></div><div data-viz="yb09_${id}"></div><p class="viz-cap" aria-live="polite">${cap}</p>${alt ? `<p class="viz-foot">${alt}</p>` : ''}</div>`;
  const tablo = (ad, bas, satir) =>
    `<div class="tbl-wrap"><table class="tbl"><caption>${ad}</caption><thead><tr>${bas.map((b) => `<th scope="col">${b}</th>`).join('')}</tr></thead><tbody>${satir.map((r) => `<tr>${r.map((c) => `<td>${c}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;

  const NAV = [
    ['prob', 'Sonda, zonas, método'],
    ['normal', 'Pulmón normal'],
    ['ptx', 'Neumotórax'],
    ['efuzyon', 'Derrame pleural'],
    ['bcizgi', 'Líneas B y consolidación'],
    ['blue', 'Protocolo BLUE'],
    ['damar', 'Acceso vascular'],
    ['dvt', 'Trombosis venosa profunda'],
    ['sok', 'Matriz del shock'],
    ['eit', 'Tomografía de impedancia'],
    ['diger', 'Otras áreas y evidencia'],
    ['p1', 'Part I'],
    ['p2', 'Part II'],
    ['ozet', 'Resumen']
  ];

  SAYFALAR['dersler/yogun/09'] = {
    grup: 'dersler',
    eyebrow: 'Cuidados intensivos · Capítulo 9 · Lección 09 · suplemento de Miller',
    baslik: 'Ecografía pulmonar (protocolo BLUE, neumotórax, líneas B, derrame) y POCUS en la UCI (vascular, matriz del shock, ecografía gástrica y del nervio óptico)',
    lede: `En la ecografía pulmonar se leen sobre todo los artefactos que produce la pleura, no el órgano. ${A(1370)} ${B(1106)} Cuando estos signos se combinan con los hallazgos de las venas, el corazón y la vena cava, el diagnóstico diferencial de la disnea y del shock se acota a pie de cama. ${A(1371)} ${B(1108)}`,
    html: `
<nav class="wrap ders-nav" aria-label="En esta lección">${NAV.map(([id, ad], i) => `<button type="button" data-scroll="yb09-${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="yb09-prob">
  <h2>Primero la sonda, la zona y el método</h2>
  <p class="intro">La ecografía a pie de cama (POCUS) complementa la exploración física y la monitorización con una evaluación rápida y repetible. ${B(1105)} La ecografía pulmonar se usa en niños y adultos en el perioperatorio, en urgencias y en cuidados intensivos. ${A(1369)} Es práctica, de bajo coste y sin radiación. ${A(1370)} Una exploración sistemática puede aportar información clínica comparable a la que aporta la tomografía computarizada (TC). ${A('1369–1370')}</p>
  ${sekil('prob', 'Cambie la frecuencia: ¿detalle o profundidad?', `La frecuencia alta muestra la pleura con detalle pero penetra poco; la frecuencia baja llega al espacio pleural y al pulmón. ${A(1370)}`, `Los rangos de frecuencia proceden del libro; el dibujo del haz y de la profundidad es esquemático. ${A(1370)}`)}
  ${tablo('Elección de la sonda en la exploración pulmonar', ['Sonda', 'Frecuencia', '¿Para qué?'], [
    ['Lineal', `10–12 MHz ${A(1370)}`, `Evaluación de la pleura y detección de signos superficiales de neumotórax. Las costillas limitan el acceso a un área amplia; resulta más difícil valorar estructuras profundas. ${A(1370)}`],
    ['Baja frecuencia', `1–5 MHz ${A(1370)}`, `Estructuras supradiafragmáticas que requieren profundidad: espacio pleural y pulmón. ${A(1370)}`],
    ['Exploración con una sola sonda', `5–7 MHz; a menudo microconvexa de 5 MHz ${A(1370)}`, `La punta pequeña y curva explora a través del espacio intercostal. También pueden usarse sondas convexas y de matriz en fase. ${A(1370)}`]
  ])}
  <p>La física de la relación entre frecuencia, resolución y profundidad está en la lección <a href="#/dersler/fizik/23">Ecografía</a>.</p>
  ${sekil('bolge', 'Las seis zonas de un hemitórax en un paciente en decúbito supino', `En urgencias, al menos seis zonas en cada hemitórax: dos anteriores, dos laterales y dos posteriores. ${A(1370)}`)}
  <ul>
    <li><b>Exploración completa:</b> se evalúan las regiones anterior, lateral y posterior de ambos pulmones. ${A(1370)} El tercer espacio intercostal separa las dos zonas anteriores. ${A(1370)} En la exploración de rutina, los protocolos más habituales son los de 8 y 12 zonas. ${A(1370)}</li>
    <li><b>I-AIM:</b> Indicación → Adquisición (obtención de la imagen) → Interpretación → Toma de decisiones médicas. ${A(1370)}</li>
    <li><b>Registro:</b> fije los ajustes del equipo al principio; para ver el movimiento pulmonar, grabe en vídeo 1–2 ciclos respiratorios. ${A(1370)}</li>
    <li><b>Uso:</b> neumotórax, síndrome intersticial (edema cardiogénico o por aumento de la permeabilidad), consolidación y derrame pleural. ${A(1370)}</li>
  </ul>
</section>

<section class="wrap blk ders-sec" id="yb09-normal">
  <h2>Pulmón normal: una línea que se desliza y sus artefactos</h2>
  <p class="intro">La diferencia de impedancia acústica entre aire, tejido y hueso es grande; el pulmón aireado no transmite el ultrasonido. ${A(1370)} ${B(1106)} Como estructura real solo se ve la línea pleural; todo lo que hay debajo es ruido o artefacto. ${B(1106)} Como la mayoría de las alteraciones pulmonares agudas también afectan a la superficie, esta visión limitada sigue siendo útil. ${A(1371)}</p>
  ${sekil('normal', 'Modo B y modo M lado a lado', `Active y desactive el deslizamiento: cuando hay deslizamiento, bajo la pleura se ve la playa y por encima el cielo. ${B(1106)}`, `Las imágenes son esquemáticas. La línea pleural está unos 0,5 cm bajo las costillas en la Figura 41.27 y a 2 cm de profundidad en la Figura 83.1. ${A(1370)} ${B(1106)}`)}
  <ol>
    <li><b>Localice las costillas.</b> Su superficie hiperecoica y las sombras marcadas son la primera señal. ${A(1370)}</li>
    <li><b>Localice la línea pleural.</b> Entre las costillas, unos 0,5–1,0 cm más profunda, es una línea brillante y ligeramente curva. ${A(1370)}</li>
    <li><b>Busque el deslizamiento.</b> La pleura visceral se mueve sobre la parietal. ${A('1370–1371')} La línea centellea como «hormigas caminando sobre una rama». ${B(1106)} El movimiento es mayor cerca del diafragma que cerca del vértice. ${A(1371)}</li>
  </ol>
  ${tablo('Tres artefactos básicos', ['Signo', 'Aspecto y origen', 'En condiciones normales'], [
    ['Línea A', `Repeticiones hiperecoicas, horizontales y equidistantes bajo la pleura. ${A(1371)} Se originan por reflexiones entre la línea pleural y los tejidos blandos suprayacentes. ${B(1106)}`, `Es lo esperado. ${B(1106)}`],
    ['Deslizamiento pulmonar', `La pleura centellea y bajo ella hay un aspecto granular. ${B(1106)} En modo M, líneas horizontales fijas arriba («cielo») y «playa» debajo: <b>signo de la orilla del mar o de la playa</b>. ${B(1106)}`, `Es lo esperado. ${B(1106)}`],
    ['Línea B', `Artefacto vertical brillante, similar a un láser, que baja sin interrupción desde la pleura hasta el borde inferior de la pantalla. ${A(1371)} Se mueve con el deslizamiento y borra las líneas A. ${A(1371)} El libro lo explica por la reverberación en el tabique interlobulillar; también se llama «cola de cometa» o «cohete pulmonar». ${B(1106)}`, `Pueden ser normales 1–2 en un espacio intercostal, sobre todo en las zonas declives. ${B(1106)}`]
  ])}
</section>

<section class="wrap blk ders-sec" id="yb09-ptx">
  <h2>Neumotórax: la playa se convierte en código de barras</h2>
  <p class="intro">Cuando entra aire entre las hojas pleurales se pierde el contacto: desaparece el deslizamiento, no pueden formarse líneas B y pueden predominar las líneas A. ${B(1106)}</p>
  ${sekil('nokta', 'Busque el punto pulmonar', `Desplace la sonda hacia un lado. En el punto pulmonar, durante la inspiración, el aspecto de código de barras pasa bruscamente a un patrón granular. ${A('1370–1371')}`, 'El corte torácico y el registro en modo M son esquemáticos.')}
  <div class="cols">
    <div class="card"><h3>Hallazgos a favor de neumotórax</h3><ul>
      <li>No hay deslizamiento pulmonar. ${A(1371)}</li>
      <li>No hay líneas B. ${A(1371)}</li>
      <li>No hay pulso pulmonar. ${A(1371)}</li>
      <li>Hay punto pulmonar. ${A(1371)}</li>
      <li>En modo M desaparece la «playa» y todo el campo se llena de líneas horizontales fijas: <b>signo del código de barras</b>. ${B(1106)}</li>
    </ul></div>
    <div class="card"><h3>La ausencia de deslizamiento no siempre indica neumotórax</h3><ul>
      <li>Las adherencias pueden impedir el deslizamiento. ${B(1106)}</li>
      <li>El deslizamiento también puede desaparecer en la intubación bronquial. ${B(1106)}</li>
      <li>Una mala calidad de imagen puede causar falsos positivos. ${B(1106)}</li>
    </ul></div>
  </div>
  <p>El <b>punto pulmonar</b> es el lugar donde el deslizamiento aparece y desaparece con la respiración. ${A(1371)} En la transición también pueden verse líneas B móviles o líneas A cambiantes. ${A(1371)} En algunos estudios, la especificidad del punto pulmonar respecto a la TC de tórax es del 100%. ${B(1106)} La sensibilidad de la ecografía es similar a la de la TC. ${A(1371)} En las comparaciones del libro dio mejores resultados que la radiografía de tórax en decúbito supino. ${B(1106)}</p>
</section>

<section class="wrap blk ders-sec" id="yb09-efuzyon">
  <h2>Derrame pleural: el líquido abre una ventana</h2>
  <p class="intro">El aire detiene el ultrasonido; el líquido lo transmite. ${B("1106–1107")} Por eso, bajo la línea pleural se ven un espacio oscuro y las estructuras que hay detrás. ${B('1106–1107')}</p>
  ${sekil('efuzyon', 'Profundidad del líquido y signo sinusoidal', `Aumente la profundidad. Una distancia superior a 5 cm entre la línea pleural anterior y el pulmón se ha asociado a más de 500 mL de líquido. ${B(1107)}`, `El corte y la curva en modo M son esquemáticos. La relación del libro no permite un cálculo exacto del volumen. ${B(1107)}`)}
  <ul>
    <li><b>Localización:</b> se ve mejor en la línea axilar posterior. ${B(1107)} En un derrame grande, el pulmón atelectásico puede flotar en el líquido. ${B(1107)}</li>
    <li><b>Signo sinusoidal:</b> movimiento del pulmón con la respiración en el espacio, generalmente anecoico, entre la pleura parietal y la visceral. ${A(1371)}</li>
    <li><b>Naturaleza del líquido:</b> el material ecogénico sugiere exudado o hemorragia. ${A(1371)} La mayoría de los trasudados son anecoicos; algunos exudados también pueden serlo. ${A(1371)}</li>
    <li><b>Pulmón subyacente:</b> que la línea B parta de la superficie pulmonar y no de la línea pleural indica que se mantiene la aireación. ${A(1370)}</li>
    <li><b>Comparación con la radiografía de tórax:</b> en el diagnóstico es equivalente o superior; además muestra la cantidad y la localización. ${B(1107)}</li>
  </ul>
</section>

<section class="wrap blk ders-sec" id="yb09-bcizgi">
  <h2>Del aire al líquido: línea B, confluencia, consolidación</h2>
  <p class="intro">En el síndrome alveolointersticial aumentan el número, la densidad y la irregularidad de las líneas B. ${B(1107)} En la consolidación grave puede aparecer un aspecto de tejido. ${B(1107)}</p>
  ${sekil('bcizgi', '¿Cómo cambia la pantalla al disminuir la aireación?', `Avance desde líneas B escasas a líneas B confluyentes y de ahí a la consolidación con broncograma aéreo. ${A('1370–1371')} ${B(1107)}`, 'El control deslizante no es una medición; los pasos son esquemáticos.')}
  <h3>Síndrome intersticial</h3>
  <ul>
    <li><b>Zona positiva:</b> tres o más líneas B entre dos costillas en el plano longitudinal. ${A(1371)} El capítulo de cuidados intensivos considera patológicas «más de tres» líneas en un espacio. ${B(1107)}</li>
    <li><b>Separación:</b> en el ejemplo de síndrome intersticial de la Figura 41.27, las líneas están separadas 7 mm o menos. ${A(1370)}</li>
    <li><b>Significado:</b> engrosamiento del tabique interlobulillar por edema o edema alveolar. ${B(1107)} Las líneas B confluyentes sugieren un síndrome alveolar, como en el edema pulmonar grave o la hemorragia alveolar difusa. ${B(1107)}</li>
    <li><b>Causas:</b> edema pulmonar, neumonía, SDRA. ${B(1107)} Mecanismo del edema: <a href="#/dersler/yogun/04a">Lección 04a</a>.</li>
  </ul>
  <h3>Consolidación</h3>
  <p>Es un área subpleural poco ecogénica o de aspecto tisular. ${A(1371)} En la consolidación grave y en la atelectasia, el sonido atraviesa el tejido; pueden distinguirse broncogramas aéreos brillantes y vasos, y el pulmón puede parecerse al hígado (<b>hepatización</b>). ${B(1107)}</p>
  <div class="cols">
    <div class="card"><h3>Posibles causas</h3><ul>
      <li>Infección ${A(1371)}</li>
      <li>Embolia pulmonar ${A(1371)}</li>
      <li>Cáncer de pulmón y metástasis ${A(1371)}</li>
      <li>Atelectasia compresiva u obstructiva ${A(1371)}</li>
      <li>Contusión pulmonar ${A(1371)}</li>
    </ul></div>
    <div class="card"><h3>Para distinguir la causa, observe</h3><ul>
      <li>La naturaleza del borde profundo ${A(1371)}</li>
      <li>Artefactos en cola de cometa en el borde lejano ${A(1371)}</li>
      <li>Broncograma aéreo o líquido ${A(1371)}</li>
      <li>El patrón vascular en su interior ${A(1371)}</li>
    </ul></div>
  </div>
  ${tablo('Del patrón al diagnóstico probable', ['Cuadro clínico', 'Ecografía'], [
    ['Exacerbación de la EPOC', `Ecografía pulmonar relativamente normal ${B(1107)}`],
    ['Edema pulmonar cardiogénico', `Aumento de las líneas B y derrames pleurales ${B(1107)}`],
    ['Neumonía y SDRA', `Aumento de las líneas B, consolidación y <b>deslizamiento disminuido</b> por adherencias exudativas ${B(1107)}`]
  ])}
</section>

<section class="wrap blk ders-sec" id="yb09-blue">
  <h2>Protocolo BLUE: tres signos en la disnea y la exploración venosa</h2>
  <p class="intro">Se indica la presencia o ausencia de tres hallazgos: deslizamiento pulmonar anterior, líneas B múltiples entre dos costillas en la zona anterior y síndrome alveolar y/o pleural posterolateral (PLAPS). ${A(1371)} Al combinar estos hallazgos con la exploración venosa, se ha descrito una exactitud diagnóstica del 90,5% en la insuficiencia respiratoria aguda. ${A(1371)}</p>
  ${sekil('blue', 'Del deslizamiento al diagnóstico', `Avance por las ramas seleccionando los hallazgos. ${A(1371)}`, `El algoritmo no establece un diagnóstico definitivo; muestra cómo se alcanza una exactitud del 90,5%. ${A(1371)}`)}
  ${tablo('Final de las ramas', ['Deslizamiento', 'Continuación', 'Diagnóstico al que orienta'], [
    ['Presente', 'Perfil B', `Edema pulmonar ${A(1371)}`],
    ['Presente', 'Perfil A → vena con trombosis', `Embolia pulmonar ${A(1371)}`],
    ['Presente', 'Perfil A → vena permeable → PLAPS presente', `Neumonía ${A(1371)}`],
    ['Presente', 'Perfil A → vena permeable → PLAPS ausente', `EPOC o asma ${A(1371)}`],
    ['Independiente del deslizamiento (véase la nota siguiente)', 'Perfil A/B o C', `Neumonía ${A(1371)}`],
    ['Ausente', 'Líneas B múltiples', `Neumonía ${A(1371)}`],
    ['Ausente', 'Líneas A → punto pulmonar presente', `Neumotórax ${A(1371)}`],
    ['Ausente', 'Líneas A → punto pulmonar ausente', `Otros métodos diagnósticos ${A(1371)}`]
  ])}
  <div class="note plain"><b>Nota del Atlas.</b> En la traducción, la rama media figura como «Ausente» (${A(1371)}), pero en el protocolo BLUE original esta rama es independiente del deslizamiento. En el perfil A/B hay patrón A en un pulmón y patrón B en el otro; el perfil C es una consolidación en la zona anterior.</div>
</section>

<section class="wrap blk ders-sec" id="yb09-damar">
  <h2>Acceso vascular: siga la aguja en tiempo real</h2>
  <p class="intro">La ecografía confirma la anatomía y la permeabilidad del vaso antes del procedimiento; el uso preferido, sin embargo, es la guía en tiempo real durante el procedimiento. ${B(1105)}</p>
  ${sekil('damar', '¿Eje corto o eje largo?', `Avance la aguja y compare lo que se ve en los dos cortes. ${B('1105–1106')}`, 'El vaso y la aguja son esquemáticos.')}
  ${tablo('Dos técnicas básicas', ['Técnica', 'Ventaja'], [
    ['Eje corto, aguja fuera del plano', `Muestra las estructuras circundantes y requiere menos formación; en algunos estudios la tasa de éxito es mayor. ${B('1105–1106')} Hay una recomendación específica para el eje corto en tiempo real, pero los resultados en que se basa son más débiles. ${B(1106)}`],
    ['Eje largo, aguja en el plano', `Puede reducir el riesgo de punción de la pared posterior. ${B('1105–1106')}`]
  ])}
  <ul>
    <li><b>Vena yugular interna y vena femoral:</b> la recomendación más firme es en estas localizaciones (grado 1A). ${B('1105–1106')}</li>
    <li><b>Venas subclavia y axilar:</b> puede aumentar el éxito y reducir las complicaciones; la evidencia no es concluyente. ${B(1106)}</li>
    <li><b>Arteria:</b> la guía en tiempo real reduce el tiempo de canulación y el riesgo de hematoma. ${B(1106)} En un estudio de cateterismo cardiaco, la ecografía redujo la frecuencia de acceso difícil en la arteria radial. ${B(1106)} En el estudio, el acceso difícil se definió como más de cinco intentos o un procedimiento que superaba los 5 minutos. ${B(1106)}</li>
    <li><b>¿Por qué es tan valiosa en la UCI?</b> El edema periférico, la vasculopatía periférica y el pulso débil aumentan la dificultad del acceso. ${B(1106)} También los vasos periféricos pueden canularse con ecografía. ${B(1105)}</li>
  </ul>
  <p>Detalle de la relación entre aguja y plano del haz: <a href="#/dersler/klinik/23a">bloqueos nerviosos periféricos, 23a</a>.</p>
</section>

<section class="wrap blk ders-sec" id="yb09-dvt">
  <h2>Trombosis venosa profunda: la vena que no se colapsa con la compresión</h2>
  <p class="intro">La trombosis venosa profunda (TVP) proximal puede diagnosticarse a pie de cama comprobando con ecografía bidimensional la compresibilidad de las venas femoral y poplítea a lo largo de su recorrido. ${B(1106)}</p>
  ${sekil('dvt', 'Comprima con la sonda', `La exploración valora la compresibilidad venosa: la vena permeable se colapsa y la vena con trombosis no. ${B(1106)}`, 'El corte y la presión aplicada son esquemáticos.')}
  <ul>
    <li>La TVP es frecuente en pacientes posquirúrgicos y de cuidados intensivos y puede causar embolia pulmonar. ${B(1106)}</li>
    <li>Incluso en un estudio realizado con exploradores sin experiencia se obtuvieron una sensibilidad del 86% y una especificidad del 96%. ${B(1106)}</li>
    <li>La vía tradicional es la exploración por un especialista en ecografía y la interpretación formal. ${B(1106)} La POCUS del intensivista puede acortar el tiempo hasta el diagnóstico y puede hacerse cuando no hay especialista. ${B(1106)}</li>
  </ul>
  <div class="note plain"><b>Nota del Atlas.</b> La traducción del libro dice «arteria poplítea» (${B(1106)}), pero lo correcto es la <b>vena</b> poplítea. La prueba de compresión valora si la vena se colapsa o no.</div>
</section>

<section class="wrap blk ders-sec" id="yb09-sok">
  <h2>Matriz del shock: corazón, vena cava y pulmón en conjunto</h2>
  <p class="intro">En un shock de causa desconocida no basta un solo hallazgo; la combinación de los hallazgos del corazón, el pericardio, la vena cava inferior (VCI) y el pulmón acota el diagnóstico diferencial. ${B(1108)}</p>
  ${sekil('sok', 'Elija el tipo de shock y compare los hallazgos', `El corazón, el pericardio, la VCI y el pulmón cambian en cada elección según el hallazgo de la Tabla 83.3. ${B(1108)}`, `El movimiento y las dimensiones son esquemáticos. En los ejemplos sin líneas B se han dibujado líneas A. ↑/↓ y +/− indican hallazgos posibles distintos. ${B(1108)}`)}
  ${tablo(`Hallazgos según el tipo de shock ${B(1108)}`, ['Categoría', 'Tipo de shock', 'Función del VI', 'Función del VD', 'Derrame pericárdico', 'VCI', 'Deslizamiento pulmonar', 'Líneas B', 'PSVD', 'GC/VTI'], [
    ['Poscarga', 'Distributivo', '↑', '↑', '−', 'no indicado', '+', '−', '−', '<b>Alto</b>'],
    ['Precarga', 'Hipovolémico', '↑', '↑', '−', '<b>Colapsada</b>', '+', '−', '−', 'Bajo'],
    ['Cardiogénico', 'Insuficiencia del VI', '<b>↓</b>', '↑/↓', '−', 'Pletórica', '+', '<b>+</b>', '↑', 'Bajo'],
    ['Cardiogénico', 'Insuficiencia del VD', '↑', '<b>↓</b>', '−', 'Pletórica', '+', '−', '↑/↓', 'Bajo'],
    ['Cardiogénico', 'Síndrome coronario agudo', '<b>Alteración de la motilidad parietal</b>', '↑/↓', '−', 'Pletórica', '+', '+', '↑', 'Bajo'],
    ['Cardiogénico', 'Valvulopatía', '↑/↓', '↑/↓', '−', 'Pletórica', '+', '+/−', '↑', 'Bajo'],
    ['Obstructivo', 'Taponamiento', '↑', '↑', '<b>+</b>', 'Pletórica', '+', '−', '−', 'Bajo'],
    ['Obstructivo', 'Neumotórax', '↑', '↑', '−', 'Pletórica', '<b>−</b>', '−', '−', 'Bajo']
  ])}
  <p>VI, ventrículo izquierdo; VD, ventrículo derecho; PSVD, presión sistólica del ventrículo derecho; GC, gasto cardiaco; VTI, integral velocidad-tiempo. ${B(1108)} En la columna «Sistema» del libro solo la valvulopatía lleva un signo +; ese encabezado no se explica. ${B(1108)}</p>
  <div class="note"><b>Trampa.</b> Estos signos no son sensibles ni específicos, sobre todo en el shock mixto. ${B(1108)} Interprételos junto con el estado clínico y fisiológico. ${B(1108)}</div>
  <p>La ecografía cardiaca focalizada puede mostrar disfunción sistólica o dilatación de ambos ventrículos, derrame pericárdico, grandes masas intracardiacas y valvulopatía grave. ${B(1107)} Permite estimar las presiones de llenado elevadas y la respuesta a líquidos. ${B(1107)} En la patología cardiaca es más precisa que la exploración física. ${B(1108)} También es valiosa en la parada cardiaca y la reanimación; se repite para vigilar la respuesta al tratamiento. ${B(1108)}</p>
  <p>Las ventanas están en <a href="#/dersler/klinik/35a">35a</a>; el taponamiento, la embolia pulmonar y la valoración de la respuesta a líquidos mediante la VCI, en <a href="#/dersler/klinik/35b">35b</a>.</p>
</section>

<section class="wrap blk ders-sec" id="yb09-eit">
  <h2>Tomografía de impedancia eléctrica: el mapa del aire</h2>
  <p class="intro">La tomografía de impedancia eléctrica (TIE) muestra la ventilación regional a pie de cama, sin procedimientos invasivos, sin radiación y en tiempo real. ${A(1372)} Tiene alta resolución temporal y resolución espacial media-baja. ${A(1372)}</p>
  ${sekil('eit', 'Impedancia durante la inducción en un niño', `Desplace el cursor por el eje del tiempo. Las grandes oscilaciones de la ventilación manual desaparecen durante la intubación. ${A(1372)}`, `Curva redibujada a partir de una lectura aproximada de la Figura 41.29. ${A(1372)}`)}
  <ul>
    <li><b>Principio:</b> la impedancia es la oposición que ofrece el tejido al paso de la corriente cuando se aplica un voltaje. ${A(1372)} La impedancia se mide habitualmente con 16–32 electrodos que rodean el tórax. ${A(1372)} El corte pulmonar estándar se obtiene a la altura del quinto espacio intercostal. ${A(1372)}</li>
    <li><b>Impedancia alta:</b> aire, grasa, hueso; en patología, neumotórax y enfisema. ${A(1372)}</li>
    <li><b>Impedancia baja:</b> tejidos ricos en electrolitos, agua extracelular, sangre y músculo; en patología, edema, derrame pleural o pericárdico, hemotórax y atelectasia. ${A(1372)} Los cuerpos extraños como un drenaje torácico, el volumen sanguíneo intratorácico y la fibrosis también modifican la impedancia. ${A(1372)} Durante el ciclo respiratorio, la señal depende tanto de la ventilación como de la perfusión. ${A(1372)}</li>
    <li><b>Dos tipos de imagen:</b> la TIE funcional muestra el <em>cambio</em> relativo de impedancia; la TIE absoluta (TIE-a) muestra el valor real. ${A(1372)} El cambio de volumen o de perfusión en el corte también puede seguirse como forma de onda. ${A(1372)}</li>
    <li><b>Uso:</b> se ha comparado con éxito con métodos estándar, incluida la TC. ${A(1372)} En niños permite vigilar la ventilación regional durante la inducción y la intubación. ${A(1372)} Otras aplicaciones son la distribución de la ventilación (espontánea, controlada, oscilación de alta frecuencia), el efecto de la PEEP en la laparoscopia, el reclutamiento pulmonar y la titulación de la PEEP según el grado de colapso e hiperdistensión en pacientes con SDRA u obesidad. ${A(1372)} Puede detectar el neumotórax en tiempo real; la medición de la perfusión regional y de V̇/Q̇ está en desarrollo. ${A(1372)}</li>
  </ul>
  <p>Las <b>pruebas a pie de cama (POCT)</b> permiten medir con un analizador portátil y poca sangre los gases arteriales (PaO₂, PaCO₂, pH), la hemoglobina y el lactato. ${A(1372)} La exactitud y la precisión de la gasometría son aceptables; el objetivo es reconocer y tratar rápidamente el deterioro. ${A(1372)}</p>
</section>

<section class="wrap blk ders-sec" id="yb09-diger">
  <h2>Del nervio óptico al estómago: áreas en investigación y evidencia</h2>
  <p class="intro">La ecografía a pie de cama se extiende a nuevos órganos; sin embargo, se necesitan más estudios clínicos para demostrar el beneficio de cada una de estas técnicas. ${B(1108)}</p>
  ${sekil('diger', '¿Dónde colocar la sonda según la pregunta clínica?', `Toque un punto. ${B(1108)}`)}
  <ul>
    <li><b>Nervio óptico:</b> evaluar la presión intracraneal elevada. ${B(1108)}</li>
    <li><b>Diafragma:</b> retirada de la ventilación mecánica. ${B(1108)}</li>
    <li><b>Pulmón:</b> guiar la reanimación con líquidos. ${B(1108)}</li>
    <li><b>Estómago, abdomen y vía aérea:</b> otras áreas en investigación. ${B(1108)}</li>
  </ul>
  <div class="note plain"><b>Nota del Atlas.</b> K8 solo menciona de pasada la ecografía gástrica. ${B(1108)} En el modelo de Perlas, el volumen de líquido claro (mL) se estima a partir del área de sección transversal del antro (AST, cm²) medida en decúbito lateral derecho como ≈ 27 + 14,6 × AST − 1,28 × edad (años) (en el estudio de validación inicial, adultos no gestantes con índice de masa corporal inferior a 40 kg/m², 0–500 mL).
    ${sekil('perlas', 'Graduación de Perlas · cortes del antro', 'Compare las dos posiciones.', 'Los cortes son esquemáticos. K8 no da graduación ni umbral de volumen. ' + B(1108))}
  </div>
  ${tablo('Grados de recomendación de la SCCM en el libro (9.ª edición)', ['Aplicación', 'Grado'], [
    ['Guía ecográfica para la colocación de un catéter venoso central', `1B ${B(1105)}`],
    ['Vena yugular interna o femoral', `1A ${B('1105–1106')}`],
    ['Canulación arterial', `2B ${B(1106)}`],
    ['Cribado de TVP por el intensivista', `1B ${B(1106)}`],
    ['Diagnóstico del neumotórax', `1A ${B(1106)}`],
    ['Diagnóstico del derrame pleural / guía de la toracocentesis', `1A / 1B ${B(1107)}`],
    ['Enfermedad alveolar e intersticial', `2B ${B(1107)}`]
  ])}
  <p>K8 indica que, en el momento de su publicación, no había evidencia sólida de mejora en los resultados clínicos. ${B(1108)} En un estudio prospectivo en urgencias con pacientes hipotensos no se pudo demostrar beneficio. ${B(1108)} Un metanálisis citado en el libro, en cambio, respalda la exactitud de la ecografía en el diagnóstico de la neumonía. ${B(1107)} Ceñirse a un protocolo concreto es secundario; probablemente las habilidades ecográficas serán una de las competencias básicas de los cuidados intensivos. ${B(1105)}</p>
</section>

<section class="wrap blk ders-sec" id="yb09-p1">
  <h2>Part I · Práctica de MTF (verdadero o falso múltiple)</h2>
  <p class="intro">Evalúe cada afirmación por separado; las explicaciones se abren tras responder.</p>
  <div data-viz="mtf" data-q="yb09-1"></div>
  <div data-viz="mtf" data-q="yb09-2"></div>
  <div data-viz="mtf" data-q="yb09-3"></div>
</section>

<section class="wrap blk ders-sec" id="yb09-p2">
  <h2>Part II · SOE · Cuidados intensivos</h2>
  <div class="card soe-soru">
    <h3>Pregunta inicial</h3>
    <p>Ante una insuficiencia respiratoria aguda y un shock de causa incierta, sospecha un neumotórax. ¿Qué hallazgos busca con la ecografía a pie de cama y cómo los interpreta? ${A(1371)} ${B(1108)}</p>
  </div>
  <h3>Esquema de respuesta</h3>
  <ol class="iskelet">
    <li><b>Defina la pregunta (indicación):</b> busque signos de neumotórax y valore también las otras posibles causas del shock. ${A(1370)} ${B(1108)}</li>
    <li><b>Explore las zonas anteriores:</b> sombras costales, línea pleural entre ellas, deslizamiento, líneas B; después, modo M. ${A('1370–1371')} ${B(1106)}</li>
    <li><b>Interprete el hallazgo:</b> si no hay deslizamiento ni líneas B y el modo M muestra código de barras, el neumotórax es probable. ${B(1106)} Busque la ausencia de pulso pulmonar y el punto pulmonar. ${A(1371)} ${B(1106)}</li>
    <li><b>Piense en los falsos positivos:</b> las adherencias en la neumonía y la intubación bronquial en el paciente intubado pueden reducir el deslizamiento. ${B('1106–1107')}</li>
    <li><b>Explore el corazón:</b> con la ecografía cardiaca focalizada, evalúe la función ventricular y estime la respuesta a líquidos. ${B(1107)}</li>
    <li><b>Complete la matriz del shock:</b> en la Tabla 83.3, en el neumotórax la VCI está pletórica, no hay deslizamiento y no hay líquido pericárdico; en el taponamiento hay derrame y se conserva el deslizamiento; en la hipovolemia la VCI está colapsada. ${B(1108)}</li>
    <li><b>Decida:</b> integre el hallazgo con la clínica y repita la exploración tras el tratamiento. ${B(1108)} Si no hay deslizamiento y hay líneas A, no encontrar el punto pulmonar lleva en BLUE a otros métodos diagnósticos. ${A(1371)}</li>
  </ol>
  <div class="note"><b>Dibuje/Explique.</b> Dibuje dos trazados en modo M uno junto al otro: sobre la línea pleural el cielo y debajo la playa; al lado, el código de barras de arriba abajo. Marque la transición entre ambos como «punto pulmonar». ${A(1370)} ${B(1106)}</div>
  <div class="note plain"><b>Posibles preguntas adicionales.</b> En el protocolo BLUE, si hay deslizamiento, perfil A y vena permeable, ¿cuál es la siguiente exploración? ${A(1371)} ¿Qué sugieren las líneas B confluyentes? ${B(1107)} ¿Qué piensa si la vena femoral no se colapsa con la compresión? ${B(1106)} ¿Cómo se titula la PEEP con la TIE? ${A(1372)}</div>
</section>

<section class="wrap blk ders-sec" id="yb09-ozet">
  <h2>Resumen</h2>
  <ul class="ozet">
    <li>Primero la sombra costal, luego la línea pleural, luego el deslizamiento. ${A("1370–1371")} En urgencias, al menos seis zonas en cada hemitórax. ${A(1370)}</li>
    <li>Si hay deslizamiento, el modo M muestra la playa; si no, el código de barras; el punto pulmonar ha mostrado alta especificidad para el neumotórax en algunos estudios. ${B(1106)}</li>
    <li>Entre dos costillas, 1–2 líneas B pueden ser normales; en C1, al menos tres líneas en un corte longitudinal definen una zona positiva. ${A(1371)} ${B(1106)}</li>
    <li>El derrame es un espacio mayoritariamente anecoico entre las hojas pleurales; una distancia superior a 5 cm entre la línea pleural anterior y el pulmón sugiere más de 500 mL. ${A(1371)} ${B(1107)}</li>
    <li>BLUE: deslizamiento, línea B, PLAPS y vena; exactitud del 90,5%. ${A(1371)}</li>
    <li>Pistas en el shock que deben interpretarse con la clínica: VCI colapsada en la hipovolemia, líquido pericárdico en el taponamiento, pérdida del deslizamiento en el neumotórax y gasto elevado en el shock distributivo. ${B(1108)}</li>
    <li>La TIE vigila la aireación regional en tiempo real y puede usarse para titular la PEEP. ${A(1372)}</li>
  </ul>
  <div data-viz="tamam" data-modul="yogun" data-bolum="09"></div>
  <nav class="ders-gec" aria-label="Entre lecciones">
    <a href="#/dersler/yogun/08">← Fisiopatología del donante en muerte encefálica, objetivos de manejo del donante, DMC, cirugía de extracción y donante vivo</a>
    <a href="#/dersler/yogun">Índice →</a>
  </nav>
</section>`
  };

  const soru = (no, kok, kaynak, onermeler) => ({ no, kok, kaynak, kagit: 'Paper B · Cuidados intensivos', onermeler });

  VERI.sorular['yb09-1'] = soru(1, 'Sobre las imágenes básicas de la ecografía pulmonar:', 'K8 C1 B41 + C2 B83 · Artefactos y neumotórax', [
    { t: 'Una sonda lineal de 10–12 MHz es más adecuada que una de 1–5 MHz para explorar el tejido pulmonar profundo.', d: false, n: 'Falso. La frecuencia alta muestra con detalle la pleura superficial y limita la valoración de las estructuras profundas; para la profundidad se usan 1–5 MHz [[K8 C1 s. 1370]].' },
    { t: 'La línea B parte de la línea pleural, se mueve con el deslizamiento pulmonar y borra las líneas A.', d: true, n: 'Verdadero. Es un artefacto vertical similar a un láser que llega sin interrupción hasta el borde inferior de la pantalla [[K8 C1 s. 1371]].' },
    { t: 'Ver una sola línea B en un espacio intercostal basta para diagnosticar un síndrome intersticial.', d: false, n: 'Falso. Una sola línea B puede verse en un pulmón normal; para una zona positiva se necesitan tres o más líneas entre dos costillas [[K8 C1 s. 1371]].' },
    { t: 'El aspecto de playa bajo la línea pleural en modo M indica que hay deslizamiento pulmonar.', d: true, n: 'Verdadero. Los tejidos blandos inmóviles superiores dan líneas horizontales y el pulmón que se desliza debajo da un patrón granular [[K8 C2 s. 1106]].' },
    { t: 'La pérdida del deslizamiento pulmonar también puede verse en la intubación bronquial.', d: true, n: 'Verdadero. Las adherencias y la intubación bronquial pueden impedir el deslizamiento y dar falsos positivos de neumotórax [[K8 C2 s. 1106]].' }
  ]);

  VERI.sorular['yb09-2'] = soru(2, 'Sobre el protocolo BLUE, la consolidación y el derrame pleural:', 'K8 C1 B41 + C2 B83 · Patrones diagnósticos', [
    { t: 'Si hay deslizamiento y se detecta un perfil B, el algoritmo orienta hacia una embolia pulmonar.', d: false, n: 'Falso. El perfil B con deslizamiento orienta hacia un edema pulmonar; la rama de la embolia corresponde al perfil A con trombosis venosa [[K8 C1 s. 1371]].' },
    { t: 'Con deslizamiento y perfil A, si las venas son permeables y no hay PLAPS, el algoritmo orienta hacia EPOC o asma.', d: true, n: 'Verdadero. Si en la misma rama hay PLAPS, el resultado es neumonía [[K8 C1 s. 1371]].' },
    { t: 'Que el líquido pleural sea anecoico descarta un exudado.', d: false, n: 'Falso. La mayoría de los trasudados son anecoicos, pero algunos exudados también pueden serlo [[K8 C1 s. 1371]].' },
    { t: 'En un paciente sin deslizamiento y con solo líneas A, si no se encuentra el punto pulmonar el algoritmo confirma el diagnóstico de neumotórax.', d: false, n: 'Falso. Si no hay punto pulmonar se pasa a otros métodos diagnósticos [[K8 C1 s. 1371]].' },
    { t: 'En el pulmón consolidado pueden hacerse visibles los broncogramas aéreos y los vasos sanguíneos.', d: true, n: 'Verdadero. Al perderse la aireación, el sonido se transmite por el tejido y el pulmón se parece al hígado [[K8 C2 s. 1107]].' }
  ]);

  VERI.sorular['yb09-3'] = soru(3, 'Sobre la ecografía vascular, la valoración del shock y la tomografía de impedancia eléctrica (TIE):', 'K8 C1 B41 + C2 B83 · POCUS en la UCI', [
    { t: 'La imagen en eje largo puede reducir el riesgo de punción de la pared posterior.', d: true, n: 'Verdadero. El eje corto, en cambio, muestra las estructuras circundantes y requiere menos formación [[K8 C2 s. 1106]].' },
    { t: 'En el shock hipovolémico se espera que la vena cava inferior esté colapsada.', d: true, n: 'Verdadero. En las filas de shock cardiogénico y obstructivo, en cambio, está pletórica [[K8 C2 s. 1108]].' },
    { t: 'En la tabla de shock del libro, en el taponamiento se espera la pérdida del deslizamiento pulmonar.', d: false, n: 'Falso. En el taponamiento hay derrame pericárdico y se conserva el deslizamiento; la pérdida del deslizamiento está en la fila del neumotórax [[K8 C2 s. 1108]].' },
    { t: 'La trombosis venosa profunda proximal puede diagnosticarse a pie de cama valorando la compresibilidad de la vena con la presión de la sonda.', d: true, n: 'Verdadero. En un estudio con exploradores sin experiencia, la sensibilidad es del 86% y la especificidad del 96% [[K8 C2 s. 1106]].' },
    { t: 'En la TIE, el neumotórax se representa con impedancia alta y el derrame pleural con impedancia baja.', d: true, n: 'Verdadero. El aire tiene impedancia alta y el líquido, baja [[K8 C1 s. 1372]].' }
  ]);
})();
