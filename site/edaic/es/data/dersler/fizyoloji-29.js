/* Fizyoloji Bölüm 29 · Kalp debisi ve ölçümü (K1 İngilizce baskı s. 121–130).
   Ders metni, sorular ve bileşen açıklamaları bu atlas için yazılmıştır; kitaptan metin, tablo ya da şekil kopyalanmaz.
   Her olgusal bilgi K1 sayfa işaretiyle İngilizce özgün sayfaya bağlıdır. */
VERI.sorular = VERI.sorular || {};
VERI.sorular['fiz29-1'] = {
  no: 1, kok: 'Sobre los determinantes y la regulación del gasto cardíaco:', kagit: 'Paper A · fisiología, capítulo 29', kaynak: '[[K1 s. 121–123]]',
  onermeler: [
    { t: 'La frecuencia basal del corazón denervado es de unos 60–70/min.', d: false, n: 'Falso. La frecuencia basal del corazón denervado es de 100–120/min. Los 60–70/min en reposo son el resultado de la actividad vagal tónica (acetilcolina, receptores muscarínicos M2), que enlentece el nodo sinusal. [[K1 s. 122]]' },
    { t: 'En reposo, la rama autónoma con actividad tónica sobre el corazón es el sistema parasimpático.', d: true, n: 'Verdadero. Es una excepción dentro del sistema autónomo: en otros tejidos, el sistema con actividad tónica es el simpático. Al empezar el ejercicio, lo primero que se retira es el tono vagal. [[K1 s. 122]]' },
    { t: 'En condiciones normales, el factor que más modifica el gasto cardíaco es el volumen sistólico.', d: false, n: 'Falso. La frecuencia cardíaca puede triplicarse (de 60 a 180/min), mientras que el volumen sistólico aumenta solo un 50% aproximadamente (de 70 a 105 mL); por eso el factor principal es la frecuencia cardíaca. [[K1 s. 122]]' },
    { t: 'Cuando la poscarga aumenta de forma brusca, el volumen sistólico cae al principio; el mayor volumen telediastólico del ventrículo izquierdo lo normaliza poco a poco mediante el mecanismo de Starling.', d: true, n: 'Verdadero. Como se expulsa menos sangre, la que queda en el ventrículo al final de la sístole aumenta el VTDVI tras el llenado. Además, el efecto Anrep incrementa la inotropía y reduce la caída. [[K1 s. 122–123]]' },
    { t: 'En el embarazo, el gasto cardíaco en reposo aumenta hasta un 50% a término.', d: true, n: 'Verdadero. Tras una comida el gasto aumenta alrededor de un 25%, y con el ejercicio hasta cinco veces; en los niños es mayor que en el adulto si se tiene en cuenta su superficie corporal proporcionalmente grande. [[K1 s. 122]]' },
  ],
};
VERI.sorular['fiz29-2'] = {
  no: 2, kok: 'Sobre el efecto Bowditch, el índice cardíaco y la presión arterial media:', kagit: 'Paper A · fisiología, capítulo 29', kaynak: '[[K1 s. 123–124]]',
  onermeler: [
    { t: 'En el efecto Bowditch, la taquicardia aumenta la contractilidad miocárdica por acumulación de Ca²⁺ intracelular.', d: true, n: 'Verdadero. A frecuencias altas aumenta la entrada sistólica de Ca²⁺ por los canales de tipo L; la Na⁺/K⁺-ATPasa no alcanza a compensar la entrada sistólica de Na⁺; el aumento del Na⁺ y del Ca²⁺ citosólicos impide que el intercambiador Na⁺/Ca²⁺ mantenga bajo el Ca²⁺. [[K1 s. 123]]' },
    { t: 'Al aumentar la frecuencia cardíaca, el intervalo sistólico se acorta más que el diastólico.', d: false, n: 'Falso. Es al revés: al acortarse la duración del ciclo, el intervalo diastólico se acorta más que el sistólico. Por encima de 150/min, el tiempo de llenado diastólico baja a unos 0,15 s. [[K1 s. 122–123]]' },
    { t: 'El índice cardíaco normal en reposo es de 5–6 L min⁻¹ m⁻².', d: false, n: 'Falso. Los 5–6 L/min son el gasto cardíaco en reposo de un adulto de 70 kg. El índice cardíaco (GC/SC) normal es de 3,0–3,5 L min⁻¹ m⁻². [[K1 s. 123]]' },
    { t: 'En la policitemia vera, el aumento de la viscosidad sanguínea reduce la presión arterial media con el mismo gasto cardíaco.', d: false, n: 'Falso. El aumento de la viscosidad eleva la RVS y, por tanto, la PAM con el mismo gasto; por eso los pacientes con policitemia vera y paraproteinemia son con frecuencia hipertensos. [[K1 s. 123]]' },
    { t: 'En la estenosis aórtica grave, la caída de la RVS que produce un bloqueo neuroaxial central no se compensa con un aumento del gasto y la PAM cae de forma pronunciada.', d: true, n: 'Verdadero. Con un área valvular inferior a 1,0 cm², el gasto cardíaco es prácticamente fijo. La misma causa provoca síncope de esfuerzo cuando la RVS baja durante el ejercicio. [[K1 s. 124]]' },
  ],
};
VERI.sorular['fiz29-3'] = {
  no: 3, kok: 'Sobre los métodos de medición del gasto cardíaco:', kagit: 'Paper A · fisiología, capítulo 29', kaynak: '[[K1 s. 125–129]]',
  onermeler: [
    { t: 'En la curva de termodilución, como en la dilución con colorante, aparece un segundo pico de recirculación.', d: false, n: 'Falso. Una de las ventajas de la termodilución es la ausencia del pico de recirculación, la principal fuente de error de la dilución con colorante. Tampoco requiere muestras de sangre. [[K1 s. 126]]' },
    { t: 'Según la ecuación de Stewart–Hamilton, con la misma cantidad de indicador, cuanto menor es el área bajo la curva concentración–tiempo, mayor es el gasto cardíaco calculado.', d: true, n: 'Verdadero. GC = cantidad de indicador / área bajo la curva. Un gasto alto diluye el indicador en más sangre y en menos tiempo. [[K1 s. 125]]' },
    { t: 'El PiCCO se calibra con termodilución transpulmonar; como el inyectado frío pierde calor al atravesar el pulmón, conlleva un margen de error frente a la termodilución con CAP.', d: true, n: 'Verdadero. El suero frío se administra por un catéter central y el cambio de temperatura se mide con un catéter arterial con termistor en la arteria femoral, braquial o axilar. La calibración del LiDCO con litio evita este error por pérdida de calor. [[K1 s. 127–128]]' },
    { t: 'Es muy probable que el gasto cardíaco de un paciente con una variación del volumen sistólico del 15% o más aumente al administrar líquidos.', d: true, n: 'Verdadero. La VVS es la diferencia entre el mayor y el menor volumen sistólico de un ciclo respiratorio; si es inferior al 10%, es improbable que haya respuesta a más líquidos. [[K1 s. 127]]' },
    { t: 'En el Doppler esofágico, un tiempo de flujo corregido (FTc) bajo sugiere hipovolemia o una poscarga aumentada.', d: true, n: 'Verdadero. El FTc refleja la precarga y su valor normal es de 330–360 ms; un FTc alto sugiere vasodilatación. El gasto cardíaco se calcula suponiendo que el 70% del VS pasa por la aorta descendente. [[K1 s. 128–129]]' },
  ],
};

const D29_NAV = [
  ['d29-belirleyen', 'Determinantes'], ['d29-hiz', 'Frecuencia cardíaca'], ['d29-sv', 'Volumen sistólico'], ['d29-bowditch', 'Efecto Bowditch'],
  ['d29-indeks', 'Índice y PAM'], ['d29-as', 'Estenosis aórtica'], ['d29-siniflama', 'Métodos de medición'], ['d29-fick', 'Principio de Fick'],
  ['d29-dilusyon', 'Dilución'], ['d29-kontur', 'Contorno del pulso'], ['d29-doppler', 'Doppler y ETE'],
  ['d29-p1', 'Part I'], ['d29-p2', 'Part II'], ['d29-ozet', 'Resumen'],
];

SAYFALAR['dersler/fizyoloji/29'] = {
  grup: 'dersler', eyebrow: 'Fisiología · Parte 3 · Fisiología cardiovascular · Capítulo 29', baslik: 'Gasto cardíaco y su medición',
  lede: 'El gasto cardíaco es el producto de la frecuencia cardíaca por el volumen sistólico; el volumen sistólico lo determinan la precarga, la contractilidad y la poscarga. Medir un flujo es más difícil que medir una presión, y cada método de medición tiene sus propios límites. [[K1 s. 121, 124]]',
  html: `
<nav class="wrap ders-nav" aria-label="En este capítulo">${D29_NAV.map(([id, ad], i) => `<button type="button" data-scroll="${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="d29-belirleyen">
  <h2>¿Qué determina el gasto cardíaco?</h2>
  <p class="intro">El gasto cardíaco (GC) es el volumen de sangre que expulsa el ventrículo izquierdo o el derecho en un minuto; depende directamente de dos factores: la frecuencia cardíaca (FC) y el volumen sistólico (VS). [[K1 s. 121]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Los factores que componen el gasto cardíaco</h3></div>
    <div data-viz="f29_belirleyen"></div>
    <p class="viz-cap" aria-live="polite"><b>Reposo.</b> VS 70 mL × FC 75/min = GC 5,25 L/min. Modifique los deslizadores o pulse uno de los tres determinantes del volumen sistólico: se muestran su definición y la medida que se usa en la clínica en su lugar. [[K1 s. 121]]</p>
    <p class="viz-foot">En el ejercicio máximo el GC puede multiplicarse por cinco; en deportistas de élite el GC máximo puede alcanzar los 40 L/min [[K1 s. 121]]. Los rangos de los deslizadores son ilustrativos.</p>
  </div>
  <div class="cols cols-3" style="margin-top:16px">
    <div class="card"><span class="tag">Precarga</span><p style="margin-top:8px">Es la presión intraluminal que distiende el ventrículo hasta sus dimensiones telediastólicas; se relaciona con la longitud diastólica del miocito. Según la ley de Starling, la fuerza de contracción depende de la longitud de la fibra en reposo: al aumentar la precarga, aumenta el VS (capítulo 30). La longitud del sarcómero no se puede medir in vivo; en su lugar se usa el VTDVI (ecocardiografía) o, con más frecuencia, la PTDVI. Como la presión venosa central influye en el VTDVD, refleja la precarga del ventrículo derecho; como la presión de enclavamiento capilar pulmonar influye en el VTDVI, refleja la del ventrículo izquierdo. [[K1 s. 121]]</p></div>
    <div class="card"><span class="tag">Contractilidad</span><p style="margin-top:8px">Es la capacidad del miocito de generar potencia mecánica con una precarga y una poscarga dadas. Los factores que la aumentan son inotrópicos positivos y los que la reducen, inotrópicos negativos. Es difícil de medir directamente; un índice es la velocidad de aumento de la presión durante la contracción isovolumétrica (pendiente, dP/dt; capítulo 28). [[K1 s. 121]]</p></div>
    <div class="card"><span class="tag">Poscarga</span><p style="margin-top:8px">Es la tensión que se desarrolla en la pared del ventrículo izquierdo durante la eyección; refleja la fuerza que se opone al acortamiento del miocito. Cuanto mayor es, menores son la velocidad y la magnitud del acortamiento del sarcómero y menor es el VS. No se puede medir in vivo: para el ventrículo izquierdo se usan la PAM y la resistencia vascular sistémica (RVS), y para el derecho, la resistencia vascular pulmonar. [[K1 s. 121]]</p></div>
  </div>
  <p style="margin-top:12px">La relación entre el VTD y la PTD depende de la distensibilidad (compliancia) ventricular y varía de un paciente a otro; por eso la presión es solo un indicador indirecto del volumen. [[K1 s. 121]]</p>
</section>

<section class="wrap blk ders-sec" id="d29-hiz">
  <h2>Cómo ajusta el organismo el gasto: la frecuencia cardíaca</h2>
  <p class="intro">El gasto cardíaco cambia según las necesidades y, normalmente, lo que más lo modifica es la frecuencia cardíaca: la FC puede triplicarse (de 60 a 180/min), mientras que el VS solo aumenta alrededor de un 50% (de 70 a 105 mL). [[K1 s. 122]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Al aumentar la frecuencia, la diástole se acorta: el gasto primero sube y luego baja</h3></div>
    <div data-viz="f29_hiz"></div>
    <p class="viz-cap" aria-live="polite"><b>Reposo, 70/min.</b> El vago enlentece de forma tónica el nodo sinusal. Aumente la frecuencia: hasta unos 140/min el gasto aumenta; por encima de 150/min la diástole se acorta hasta ~0,15 s, el ventrículo no se llena lo suficiente y el VS y el GC descienden. [[K1 s. 122]]</p>
    <p class="viz-foot">Modelo esquemático: la curva solo muestra la dirección. Cifras del libro: 60–70, 100–120, 140 y 150/min, ~0,15 s [[K1 s. 122]]. En el modelo, la sístole se acorta menos que la diástole [[K1 s. 123]].</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>La FC la determina la actividad marcapasos del nodo sinoauricular (SA) y la regula el sistema nervioso autónomo. La frecuencia basal del corazón denervado es de 100–120/min. En reposo, la rama con actividad tónica sobre el corazón es la parasimpática; en el sistema autónomo esto es una excepción, ya que en otros tejidos la que tiene actividad tónica es la simpática. La acetilcolina que liberan de forma continua las terminaciones vagales reduce la frecuencia a 60–70/min a través de los receptores muscarínicos M2. [[K1 s. 122]]</p>
    <p>Al empezar el ejercicio se retira el tono vagal; las terminaciones simpáticas liberan noradrenalina y la médula suprarrenal libera adrenalina, y ambas aumentan la FC a través de los receptores β1-adrenérgicos. La bradicardia reduce el GC y la taquicardia lo aumenta, pero solo hasta cierta frecuencia. En ritmos muy rápidos, como la taquicardia ventricular, la caída del gasto puede causar isquemia miocárdica; la isquemia reduce aún más la contractilidad y se inicia un círculo vicioso. [[K1 s. 122]]</p>
    <p>Situaciones fisiológicas que modifican el gasto: en los niños, si se tiene en cuenta su superficie corporal (SC) proporcionalmente grande, el GC es mayor que en el adulto; con el ejercicio puede multiplicarse por cinco y tras una comida aumenta alrededor de un 25%. Al término del embarazo, el GC en reposo aumenta hasta un 50%. La regulación es compleja porque los cuatro determinantes (FC, precarga, contractilidad, poscarga) rara vez cambian por separado. [[K1 s. 122]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d29-sv">
  <h2>Los tres factores que ajustan el volumen sistólico</h2>
  <p class="intro">La precarga la determina el retorno venoso, la poscarga la RVS y la contractilidad cuatro factores; el corazón compensa un aumento brusco de la poscarga con dos mecanismos internos. [[K1 s. 122–123]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Cuando la poscarga aumenta de forma brusca: volumen sistólico latido a latido</h3></div>
    <div data-viz="f29_artyuk"></div>
    <p class="viz-cap" aria-live="polite"><b>1 · Inicio.</b> El ventrículo se llena con el mismo volumen en cada diástole y expulsa 70 mL. Pulse el botón «Aumentar poscarga» y observe los latidos. [[K1 s. 121–123]]</p>
    <p class="viz-foot">Modelo esquemático: el VS de 70 mL procede del libro [[K1 s. 121]]; el VTD, el VTS y el número de latidos son representativos. Con el efecto Anrep activado, el VS disminuye menos [[K1 s. 123]].</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p><b>Precarga.</b> La ley de Starling iguala exactamente los gastos de los ventrículos derecho e izquierdo. Por eso, el factor principal que determina la precarga de ambos ventrículos es el retorno venoso al ventrículo derecho, es decir, el VTDVD (el retorno venoso se trata en el capítulo 37). [[K1 s. 122]]</p>
    <p><b>La poscarga</b> depende de la RVS. Cuando aumenta, en cada latido se expulsa menos sangre, y la sangre que queda en el ventrículo al final de la sístole aumenta el VTDVI tras el llenado; la ley de Starling vuelve a elevar el VS. Además, el aumento de la poscarga incrementa por sí mismo la inotropía (<b>efecto Anrep</b>); por eso el VS disminuye menos de lo que cabría esperar solo del mecanismo de Frank–Starling. [[K1 s. 122–123]]</p>
  </div>
  <div class="tbl-wrap" style="margin-top:14px">
    <table class="tbl">
      <thead><tr><th>Factores que modifican la contractilidad</th><th>Cómo</th></tr></thead>
      <tbody>
        <tr><td><b>Sistema simpático</b></td><td>La noradrenalina de las neuronas simpáticas cardíacas (y, en menor medida, la noradrenalina y la adrenalina circulantes) la aumenta a través de los receptores β1-adrenérgicos. [[K1 s. 122]]</td></tr>
        <tr><td><b>Taquicardia</b></td><td>A frecuencias altas aumenta la contractilidad intrínseca: efecto Bowditch (véase más abajo). [[K1 s. 122]]</td></tr>
        <tr><td><b>Fármacos</b></td><td>Inotrópicos positivos: dobutamina, isoprenalina, glucagón, enoximona, digoxina. Inotrópicos negativos: β-bloqueantes, bloqueantes de los canales de Ca²⁺, agentes anestésicos. [[K1 s. 122]]</td></tr>
        <tr><td><b>Enfermedades</b></td><td>La reducen: sepsis, miocarditis, cardiopatía isquémica, alteraciones electrolíticas y del equilibrio ácido–base. [[K1 s. 122]]</td></tr>
      </tbody>
    </table>
  </div>
  <p style="margin-top:12px">El precio de la inotropía positiva es el aumento de la demanda de O₂ del miocardio: llega un punto en que el aporte de O₂ no basta y se produce isquemia. Es especialmente probable en la enfermedad coronaria, en la que la aterosclerosis limita el flujo coronario; el miocardio isquémico no se contrae bien y el VS desciende. [[K1 s. 122]]</p>
</section>

<section class="wrap blk ders-sec" id="d29-bowditch">
  <h2>Efecto Bowditch: ¿por qué aumenta la contractilidad al subir la frecuencia cardíaca?</h2>
  <p class="intro">El efecto Bowditch (efecto Treppe o de escalera) es un fenómeno de autorregulación intrínseca por el que la taquicardia aumenta la contractilidad miocárdica; se cree que su mecanismo es la acumulación de Ca²⁺ intracelular. [[K1 s. 123]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Acumulación de Na⁺ y Ca²⁺ en el corazón acelerado, paso a paso</h3></div>
    <div data-viz="f29_bowditch"></div>
    <p class="viz-cap" aria-live="polite"><b>1 · La frecuencia aumenta.</b> Cada ciclo se acorta; el intervalo diastólico se acorta más que el sistólico. Disminuye el tiempo disponible para expulsar los iones de la célula. [[K1 s. 123]]</p>
    <p class="viz-foot">Miocito esquemático; las cantidades de iones y los escalones de fuerza son representativos. El libro presenta el mecanismo tal como «se cree» que ocurre [[K1 s. 123]].</p>
  </div>
  <p style="margin-top:16px">La misma vía explica el efecto inotrópico positivo de la digoxina: al bloquearse la Na⁺/K⁺-ATPasa, aumenta el Na⁺ intracelular y se acumula Ca²⁺. [[K1 s. 123]]</p>
  <div class="note plain" style="margin-top:12px"><b>Nota del Atlas.</b> El libro menciona únicamente el intercambiador Na⁺/Ca²⁺ como la estructura que mantiene bajo el Ca²⁺ citosólico en la diástole. En el miocardio humano, la SERCA bombea la mayor parte del Ca²⁺ de vuelta al retículo sarcoplásmico; el intercambiador mantiene el equilibrio expulsando el Ca²⁺ que entra en la célula con cada latido.</div>
</section>

<section class="wrap blk ders-sec" id="d29-indeks">
  <h2>Índice cardíaco y presión arterial media</h2>
  <p class="intro">Para comparar el gasto con independencia del tamaño corporal lo dividimos por la SC; su relación con la presión la establece la relación flujo × resistencia. [[K1 s. 123]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Índices y PAM ≈ GC × RVS</h3></div>
    <div data-viz="f29_map"></div>
    <p class="viz-cap" aria-live="polite"><b>Adulto, en reposo.</b> GC 5,25 L/min ÷ SC 1,6 m² = IC 3,3 L min⁻¹ m⁻²; VS 70 mL ÷ 1,6 m² = IVS 44 mL m⁻² latido⁻¹. Con el mismo gasto, estreche las arteriolas o aumente la viscosidad: la PAM sube. [[K1 s. 123]]</p>
    <p class="viz-foot">Modelo: PAM ≈ GC × RVS [[K1 s. 123]]; la RVS cambia en términos relativos con la viscosidad / r⁴ (Hagen–Poiseuille [[K1 s. 89]]). Una SC de 1,6 m² y una PAM inicial de 90 mmHg son valores de ejemplo; los rangos normales proceden del libro.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>En un adulto de 70 kg se acepta un GC en reposo de 5–6 L/min, pero varía con el tamaño corporal. El <b>índice cardíaco</b> (IC = GC / SC) lo estandariza; su valor normal en reposo es de 3,0–3,5 L min⁻¹ m⁻². El <b>índice de volumen sistólico</b> (IVS = VS / SC) sigue la misma lógica; su valor normal es de 33–47 mL m⁻² latido⁻¹. [[K1 s. 123]]</p>
    <p>La PAM es la presión arterial media durante un único ciclo cardíaco. La ley de Darcy relaciona la presión con el flujo (presión = flujo × resistencia): PAM ≈ GC × RVS. Esto es válido si la presión de la aurícula derecha se considera muy pequeña frente a la PAM, y es una simplificación: como las circulaciones arterial y venosa generan la presión mediante mecanismos distintos, en realidad deberían tratarse por separado. [[K1 s. 123]]</p>
    <p>La RVS depende principalmente del radio de las arteriolas y, en mucha menor medida, de la viscosidad de la sangre. Con el mismo GC, la PAM la elevan la vasoconstricción (p. ej., la liberación de catecolaminas) y el aumento de la viscosidad (paraproteinemia, policitemia vera; estos pacientes suelen ser hipertensos); la reducen la vasodilatación (shock séptico, anestesia general) y la disminución de la viscosidad. [[K1 s. 123]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d29-as">
  <h2>Importancia clínica: la estenosis aórtica</h2>
  <p class="intro">En la estenosis aórtica grave el gasto cardíaco queda prácticamente fijo: si la RVS baja, no llega el aumento del gasto que mantendría la PAM. [[K1 s. 124]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>El ventrículo izquierdo ante el estrechamiento valvular: compensación y coste</h3></div>
    <div data-viz="f29_as"></div>
    <p class="viz-cap" aria-live="polite"><b>Válvula normal, 3,0 cm².</b> Reduzca el área valvular: el ventrículo izquierdo mantiene primero el VS con hipertrofia y después paga su precio. Pruebe el ejercicio o el bloqueo neuroaxial central en la estenosis grave. [[K1 s. 124]]</p>
    <p class="viz-foot">Esquemático. Datos del libro: área valvular normal 2,6–3,5 cm², estenosis grave &lt; 1,0 cm², la contribución auricular llega al 40% del VTDVI [[K1 s. 124]]. Los valores intermedios y el grosor de la pared son representativos.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>La estenosis aórtica es una enfermedad degenerativa de la válvula aórtica; su frecuencia a lo largo de la vida es de alrededor del 1%. La causa más frecuente es la fibrosis y la calcificación producidas por el estrés mecánico repetido sobre una válvula aórtica de tres valvas previamente normal; suele dar síntomas después de los 70 años. En quienes tienen una válvula bicúspide congénita, la estenosis se desarrolla a una edad más temprana. [[K1 s. 123–124]]</p>
    <p>A medida que se reduce el área valvular, el ventrículo izquierdo desarrolla primero una hipertrofia compensadora; se conservan la función sistólica y, por tanto, el VS y el GC. Esta hipertrofia patológica tiene dos costes. El primero es que disminuye la distensibilidad: se alteran la relajación y el llenado diastólico, y la contracción auricular cobra cada vez más importancia (hasta el 40% del VTDVI); como aumenta la distensión auricular, la FA se vuelve más frecuente y puede tener consecuencias devastadoras en estos pacientes. El segundo es que aumenta la demanda de O₂: para mantener el VS hace falta una presión ventricular más alta, y el aumento de la masa muscular y de la presión reduce el flujo coronario. Este desajuste explica la angina en pacientes con estenosis grave cuyas coronarias suelen ser normales. [[K1 s. 124]]</p>
    <p>En la estenosis grave (&lt; 1,0 cm²), el ejercicio reduce la RVS; normalmente el aumento del GC mantiene la PAM, pero aquí ese aumento no llega, y la PAM y el flujo sanguíneo cerebral descienden: <b>síncope de esfuerzo</b>. En el <b>bloqueo neuroaxial central</b>, el gasto tampoco puede aumentar para compensar la caída de la RVS causada por el bloqueo simpático y la PAM cae de forma devastadora. [[K1 s. 124]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d29-siniflama">
  <h2>Métodos de medición del gasto cardíaco: clasificación</h2>
  <p class="intro">Como el GC refleja el flujo de toda la circulación, es uno de los parámetros cardiovasculares más importantes, pero medir un flujo es mucho más difícil que medir una presión. [[K1 s. 124]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Mapa de métodos: ¿cuán invasivo es y desde dónde mide?</h3></div>
    <div data-viz="f29_yontem"></div>
    <p class="viz-cap" aria-live="polite">Pulse un método: en el esquema corporal se ilumina el catéter o la sonda que requiere, y se indican su principio y su ubicación en esta página. [[K1 s. 124]]</p>
    <p class="viz-foot">Clasificación esquemática: los tres grupos del libro y sus submétodos [[K1 s. 124, 127–129]].</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>En 1928, Adolf Jarisch se quejó de que el flujo es mucho más difícil de medir que la presión, lo que había despertado un interés injustificado por el manómetro de presión arterial, cuando en realidad la mayoría de los órganos necesitan flujo más que presión; esto sigue siendo válido hoy. Todos los métodos desarrollados desde entonces tienen límites y fuentes de error; como la mayoría son invasivos, se limitan a los cuidados intensivos y al quirófano. [[K1 s. 124]]</p>
    <p>Los métodos clínicos son de tres grupos: <b>invasivos</b> (catéter de arteria pulmonar [CAP], catéter central o arterial), <b>mínimamente invasivos</b> (técnicas de ultrasonidos que aprovechan la proximidad del esófago al corazón y a los grandes vasos) y <b>no invasivos</b> (ecocardiografía Doppler transtorácica, bioimpedancia eléctrica transtorácica, resonancia magnética). Los métodos invasivos, a su vez, se dividen en los basados en el principio de Fick y el análisis del contorno del pulso. [[K1 s. 124]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d29-fick">
  <h2>El principio de Fick y el método de Fick directo</h2>
  <p class="intro">Según el principio de Fick, la velocidad a la que un órgano capta o elimina una sustancia es igual a la diferencia entre las cantidades de sustancia que entran y salen del órgano; el flujo sanguíneo del órgano es esa velocidad dividida por la diferencia arteriovenosa de concentración. [[K1 s. 124]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Gasto cardíaco a partir de la captación de O₂ del pulmón</h3></div>
    <div data-viz="f29_fick"></div>
    <p class="viz-cap" aria-live="polite"><b>Reposo.</b> V̇O₂ 250 mL/min ÷ (0,20 − 0,15) mL de O₂/mL de sangre = GC 5000 mL/min. Modifique el V̇O₂ o el contenido venoso: con la misma captación de O₂, cuanto menor es la diferencia AV, mayor es el gasto. [[K1 s. 125]]</p>
    <p class="viz-foot">El cálculo se hace con la ecuación y el ejemplo del libro [[K1 s. 125]]; los rangos de los deslizadores son ilustrativos.</p>
  </div>
  <div class="card" style="margin:14px 0;text-align:center"><span class="tag gold">Ecuación básica</span><p style="margin-top:10px;font-size:21px"><b>Q = M / (A − V)</b></p><p class="small muted" style="margin-top:6px">Q es el flujo sanguíneo del órgano por minuto; M, la cantidad de sustancia (mol) que se añade a la sangre o se retira de ella por minuto; A, la concentración arterial y V, la venosa. Para el O₂: GC = V̇O₂ / (CaO₂ − CvO₂). [[K1 s. 124–125]]</p></div>
  <div class="blk-body" style="margin-top:16px">
    <p>En el método de Fick directo, la sustancia es el O₂: todo el gasto atraviesa el pulmón (flujo pulmonar = GC) y el pulmón añade O₂ a la sangre. El CaO₂ se obtiene de la gasometría arterial periférica (capítulo 8) y el CvO₂ de la muestra venosa mixta extraída con el CAP; el haz de fibra óptica de algunos CAP mide de forma continua la saturación de Hb venosa mixta (SvO₂). Para el V̇O₂, el paciente respira durante 1 minuto desde un espirómetro que contiene un volumen conocido de O₂ al 100% y un absorbente de CO₂; el volumen de O₂ restante indica el O₂ captado por el pulmón. [[K1 s. 125]]</p>
    <p>La verdadera sangre venosa mixta (de la punta del CAP) contiene sangre de las venas cavas superior e inferior y del seno coronario. La muestra tomada en la punta de un catéter central se usa con frecuencia como sustituto, pero introduce error: es sobre todo sangre de la vena cava superior y puede no reflejar por completo la sangre venosa de la parte inferior del cuerpo y del corazón. [[K1 s. 125]]</p>
    <p>El método es engorroso y poco práctico en la clínica; por eso se desarrollaron otros métodos basados en el principio de Fick. Aun así, el Fick directo se considera el «patrón oro» fisiológico y se ha utilizado para validar la termodilución, pero en la práctica no es aplicable en un paciente de cuidados intensivos. [[K1 s. 125–126]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d29-dilusyon">
  <h2>Dilución de indicador y termodilución</h2>
  <p class="intro">Se administra una cantidad conocida de indicador y se registra su concentración en función del tiempo aguas abajo; el gasto es la cantidad de indicador dividida por el área bajo la curva (ecuación de Stewart–Hamilton). [[K1 s. 125]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Curva de dilución: cuanto mayor es el gasto, menor es el área</h3></div>
    <div data-viz="f29_dilusyon"></div>
    <p class="viz-cap" aria-live="polite"><b>Dilución con colorante, GC 5 L/min.</b> El indicador se administra en la arteria pulmonar y se muestrea desde un catéter arterial periférico; tras el pico de primer paso, la recirculación produce un segundo pico. Aumente el gasto: la curva se acorta y se aplana, y el área disminuye. [[K1 s. 125–126]]</p>
    <p class="viz-foot">Curvas esquemáticas; el eje de tiempo de 0–20 s y el descenso máximo de aproximadamente −1 °C en la termodilución coinciden con las figuras del libro [[K1 s. 126]]. La proporcionalidad inversa entre el área y el gasto procede de la ecuación de Stewart–Hamilton [[K1 s. 125]].</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p><b>Dilución con colorante.</b> El indicador se administra directamente en la arteria pulmonar (se necesita un CAP) y se muestrea de forma continua desde un catéter arterial periférico. El indicador tradicional, por su baja toxicidad y su semivida corta, es el verde de indocianina; una alternativa es el litio, medido con un electrodo sensible al litio en el catéter arterial. El problema principal es la recirculación: el indicador que llega por segunda vez produce un segundo pico y dificulta la medición correcta del área. La transformación logarítmica de la concentración lo resuelve en parte: el área de la primera curva se mide con más facilidad. [[K1 s. 125]]</p>
    <p><b>Termodilución.</b> Se convirtió en el método más extendido tras la presentación por Swan y Ganz, en 1970, del CAP con balón, dirigido por el flujo y con un termistor cerca de la punta. Al inflar el balón, el catéter es arrastrado por la aurícula y el ventrículo derechos hasta la arteria pulmonar; se inyectan 10–15 mL de suero fisiológico frío por la luz más proximal, situada en la aurícula derecha; el termistor registra el cambio de temperatura de la sangre de la arteria pulmonar. [[K1 s. 125–126]]</p>
  </div>
  <div class="card" style="margin:14px 0;text-align:center"><span class="tag gold">Ecuación de Stewart–Hamilton modificada</span><p style="margin-top:10px;font-size:20px"><b>GC = V (T<sub>B</sub> − T<sub>I</sub>) K<sub>1</sub> K<sub>2</sub> / ∫<sub>0</sub><sup>∞</sup> T<sub>B</sub>(t) dt</b></p><p class="small muted" style="margin-top:6px">V es el volumen del inyectado; T<sub>B</sub>, la temperatura inicial de la sangre y T<sub>I</sub>, la del inyectado; K<sub>1</sub> es la constante de densidad y K<sub>2</sub>, la constante de cálculo; el denominador es el área bajo la curva temperatura sanguínea–tiempo. Forma simple para el colorante: GC = cantidad de indicador / área bajo la curva concentración–tiempo. [[K1 s. 125–126]]</p></div>
  <div class="blk-body">
    <p>La termodilución se convirtió en el patrón oro con el que se comparan los demás métodos; las razones de su difusión: no requiere muestras de sangre; no hay pico de recirculación; se puede usar con precisión con un balón de contrapulsación intraaórtico y en las arritmias; los errores, como la variabilidad en la velocidad de inyección, se reducen promediando 3–4 mediciones. [[K1 s. 126]]</p>
    <p>El CAP tiene complicaciones graves: arritmias, infección, daño de las válvulas tricúspide y pulmonar, rotura de la arteria pulmonar. El estudio PAC-Man de 2005, que examinó el uso del CAP en cuidados intensivos, no mostró un beneficio ni un perjuicio claros; desde entonces, el uso del CAP ha disminuido de forma notable en todo el mundo. Los intensivistas han pasado a otros métodos (posiblemente menos exactos, aunque esto se debate) o han abandonado por completo la monitorización del gasto. [[K1 s. 127]]</p>
  </div>
  <div class="note plain" style="margin-top:12px"><b>Nota del Atlas.</b> La insuficiencia tricuspídea grave y los cortocircuitos intracardíacos (shunt) alteran la medición por termodilución porque modifican el recorrido del inyectado frío.</div>
</section>

<section class="wrap blk ders-sec" id="d29-kontur">
  <h2>Análisis del contorno del pulso</h2>
  <p class="intro">La forma de la onda de presión arterial se relaciona con el VS y la RVS (capítulo 35); cada sistema genera, con su propio algoritmo patentado, una estimación continua del GC a partir de esta onda. [[K1 s. 127]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>El gasto a partir del área de la onda, la respuesta a líquidos a partir de su variación con la respiración</h3></div>
    <div data-viz="f29_kontur"></div>
    <p class="viz-cap" aria-live="polite"><b>VVS 8%.</b> El área sistólica de los latidos varía poco con la respiración: es muy poco probable que administrar líquidos aumente el GC. Reduzca la volemia y observe cómo aumenta la VVS. [[K1 s. 127]]</p>
    <p class="viz-foot">Onda esquemática; solo se muestra el principio «GC ∝ área × FC» [[K1 s. 127]]. Los umbrales (15%, 10%) proceden del libro; el porcentaje se calcula dividiendo la diferencia entre el VS máximo y el mínimo por el VS medio (modelo del atlas).</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>Además del GC, también se miden o se derivan la FC, el VS, el IC y la variación del volumen sistólico (VVS). Al cambiar la presión intratorácica, el retorno venoso y, por tanto, el VS varían dentro del ciclo respiratorio. La VVS es la diferencia entre el mayor y el menor VS de un ciclo respiratorio y mide la respuesta a líquidos: si la VVS es ≥ 15%, es muy probable que el GC aumente con líquidos; si es &lt; 10%, es improbable que aumente. [[K1 s. 127]]</p>
  </div>
  <div class="note plain" style="margin-top:12px"><b>Nota del Atlas.</b> Los umbrales de VVS son válidos en ventilación mecánica controlada, en ritmo sinusal y con el tórax cerrado; no son fiables en la respiración espontánea ni con volumen corriente bajo.</div>
  <div class="tbl-wrap" style="margin-top:14px">
    <table class="tbl">
      <thead><tr><th>Sistema</th><th>Requisitos y calibración</th><th>Precauciones</th></tr></thead>
      <tbody>
        <tr><td><b>PiCCO</b> (calibrado)</td><td>Catéter central estándar + catéter con termistor en la arteria femoral, braquial o axilar. Se calibra con termodilución transpulmonar: el suero frío por el catéter central, el cambio de temperatura en el catéter arterial. [[K1 s. 127]]</td><td>El inyectado frío pierde calor al atravesar el pulmón: margen de error frente a la termodilución con CAP. [[K1 s. 127]]</td></tr>
        <tr><td><b>LiDCO</b> (calibrado)</td><td>Solo un catéter arterial estándar; el algoritmo no es el contorno del pulso sino el «análisis de la potencia del pulso». Se calibra con dilución de litio: se administra cloruro de litio por una vena periférica o central y se mide el descenso de la concentración arterial con el electrodo de litio de la línea arterial. Recalibración cada 8 h o ante un cambio hemodinámico importante. [[K1 s. 127–128]]</td><td>Sin error por pérdida de calor. No se puede calibrar en quienes reciben litio terapéutico (p. ej., trastorno bipolar); la calibración frecuente (dosis repetidas de litio) deteriora la exactitud; los relajantes musculares pueden presentar reacción cruzada con el electrodo. [[K1 s. 128]]</td></tr>
        <tr><td><b>FloTrac/Vigileo</b> (no calibrado)</td><td>Sensor de presión especial (FloTrac) conectado a un catéter arterial estándar y monitor Vigileo que analiza la onda. [[K1 s. 128]]</td><td>Estima la distensibilidad vascular de la aorta a partir de datos poblacionales y de la edad, la talla, el sexo y el peso del paciente. [[K1 s. 128]]</td></tr>
        <tr><td><b>LiDCOrapid</b> (no calibrado)</td><td>El mismo algoritmo de potencia del pulso que el LiDCO. [[K1 s. 128]]</td><td>Usa nomogramas basados en datos demográficos. [[K1 s. 128]]</td></tr>
      </tbody>
    </table>
  </div>
  <p style="margin-top:12px">En general, el análisis del contorno del pulso se correlaciona bien con la termodilución con CAP; pero un trazado arterial sobreamortiguado o infraamortiguado, las arritmias, la insuficiencia aórtica y el balón de contrapulsación intraaórtico lo desvirtúan. [[K1 s. 128]]</p>
</section>

<section class="wrap blk ders-sec" id="d29-doppler">
  <h2>Métodos mínimamente invasivos: Doppler esofágico y ETE</h2>
  <p class="intro">El corazón y los grandes vasos están cerca del esófago; esta proximidad permite estimar el GC con ultrasonidos, y en la clínica se usan sobre todo dos métodos. [[K1 s. 128]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Flujo aórtico y volumen del ventrículo izquierdo desde el esófago</h3></div>
    <div data-viz="f29_doppler"></div>
    <p class="viz-cap" aria-live="polite"><b>Normal.</b> Velocidad pico 100 cm/s, FTc 350 ms. Distancia sistólica 15 cm × área de sección de la aorta 3,3 cm² = 50 mL en la aorta descendente; como es el 70% del VS, VS ≈ 70 mL. Elija una situación. [[K1 s. 128–129]]</p>
    <p class="viz-foot">Onda esquemática; la distancia sistólica, el área de sección y la FC son valores de ejemplo. Datos del libro: ángulo de 45°, c = 1540 m/s, regla del 70%, rangos normales de VP y FTc [[K1 s. 128–129]].</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p><b>Doppler esofágico (CardioQ).</b> El pequeño transductor de ultrasonidos situado en la punta de una sonda flexible se introduce en el esófago por la nariz o por la boca y se coloca justo al lado de la aorta torácica descendente. El haz se dirige al flujo aórtico con un ángulo de 45° y se refleja en los eritrocitos que pasan; las células en movimiento reflejan el sonido con una frecuencia distinta (principio Doppler). La ecuación de Doppler da la velocidad: V = F<sub>d</sub>c / (2F<sub>0</sub> cos θ); F<sub>0</sub> es la frecuencia emitida, F<sub>d</sub> el desplazamiento de frecuencia del sonido reflejado, θ el ángulo entre el haz y el flujo sanguíneo (45°) y c la velocidad del ultrasonido en el tejido (1540 m/s). [[K1 s. 128]]</p>
    <p>El flujo en la aorta es el producto de la velocidad por el área de sección de la aorta; el área se estima con un nomograma basado en estudios en cadáveres (talla y peso), y los dispositivos nuevos miden el diámetro con ultrasonidos en modo M. El 70% del VS pasa por la aorta descendente y el resto va a la parte superior del cuerpo; el GC se calcula con esta suposición. De la onda se derivan además la <b>distancia sistólica</b> (DS; área bajo la curva velocidad–tiempo, VTI: los centímetros que avanza la columna de sangre en la aorta en cada latido), la <b>velocidad pico</b> (VP; la velocidad máxima en la sístole, indicador de la contractilidad del ventrículo izquierdo; normal 90–120 cm/s a los 20 años y 50–80 cm/s a los 70) y el <b>tiempo de flujo corregido</b> (FTc; tiempo de flujo corregido por la FC, refleja la precarga; normal 330–360 ms). Un FTc bajo sugiere hipovolemia o poscarga aumentada, y un FTc alto, vasodilatación. [[K1 s. 128–129]]</p>
  </div>
  <div class="cols" style="margin-top:14px">
    <div class="card"><span class="tag ok">Doppler esofágico: ventajas</span><ul style="margin-top:8px"><li>No requiere catéter arterial ni central (en el paciente cuyo GC se va a monitorizar, a menudo ya lo hay).</li><li>El tono del esófago mantiene la sonda en su sitio; de vez en cuando hay que reposicionarla.</li><li>No requiere calibración.</li><li>Las mediciones son continuas. [[K1 s. 129]]</li></ul></div>
    <div class="card"><span class="tag crit">Doppler esofágico: inconvenientes</span><ul style="margin-top:8px"><li>El paciente despierto lo tolera mal.</li><li>El movimiento de la sonda y la diatermia quirúrgica alteran el trazado.</li><li>Las estimaciones del área de sección de la aorta y de la proporción del VS que pasa por la aorta descendente pueden ser erróneas.</li><li>Está contraindicado en la patología faringoesofágica (p. ej., varices esofágicas). [[K1 s. 129]]</li></ul></div>
  </div>
  <div class="blk-body" style="margin-top:14px">
    <p>La <b>ecocardiografía transesofágica (ETE)</b> es hoy una práctica estándar en la anestesia para cirugía cardíaca y en los cuidados intensivos cardíacos: el gran transductor multiplano situado en el esófago del paciente anestesiado proporciona imágenes bidimensionales detalladas del corazón y de los grandes vasos. El GC se calcula de dos maneras: el VTD y el VTS del ventrículo izquierdo, que se supone cónico, se estiman con una exactitud razonable a partir de los diámetros longitudinal y transversal en sístole y diástole, VTD − VTS = VS y VS × FC = GC; o bien el flujo en el tracto de salida del ventrículo izquierdo se obtiene con el principio Doppler y el área de sección medida. La ETE muestra también la disfunción valvular y las alteraciones regionales de la motilidad de la pared; pero el tamaño del equipo, su coste y la amplia formación necesaria limitan su uso generalizado. [[K1 s. 129]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d29-p1">
  <h2>En Part I</h2>
  <p class="intro">Las preguntas MTF sobre este capítulo evalúan el conocimiento de las cifras: GC = VS × FC y 5,25 L/min, IC 3,0–3,5 e IVS 33–47, corazón denervado 100–120/min, diástole de ~0,15 s por encima de 150/min, embarazo 50% y comida 25%. También son temas frecuentes el mecanismo de los efectos Bowditch y Anrep, PAM ≈ GC × RVS y la viscosidad, y el gasto fijo en la estenosis aórtica. En la parte de medición se preguntan el ejemplo de Fick, Stewart–Hamilton, las ventajas de la termodilución y las complicaciones del CAP, la diferencia de calibración entre PiCCO y LiDCO, los umbrales de VVS y las mediciones del Doppler esofágico. Las preguntas siguientes están escritas para este atlas.</p>
  <div class="viz"><div data-viz="mtf" data-q="fiz29-1"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="fiz29-2"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="fiz29-3"></div></div>
</section>

<section class="wrap blk ders-sec" id="d29-p2">
  <h2>En Part II (SOE 1)</h2>
  <div class="card soe-soru"><span class="tag basic">Pregunta inicial · ejemplo</span><p style="margin-top:10px;font-size:18px"><b>«¿Qué es el gasto cardíaco y de qué depende? ¿Con qué métodos puede medir el gasto cardíaco en el quirófano y en cuidados intensivos? Explique el principio y los límites de la termodilución.»</b></p><p class="small muted" style="margin-top:6px">Pregunta escrita para este atlas, similar a la apertura de un SOE 1. Tiempo de preparación: 10 minutos.</p></div>
  <h3 style="margin:18px 0 10px">Esquema de respuesta</h3>
  <ol class="iskelet">
    <li><b>Empiece por la definición.</b> El GC es el volumen de sangre que expulsa un ventrículo por minuto: GC = VS × FC = 70 mL × 75/min = 5,25 L/min; en el ejercicio puede multiplicarse por cinco. Según el tamaño corporal: IC 3,0–3,5 L min⁻¹ m⁻², IVS 33–47 mL m⁻² latido⁻¹. [[K1 s. 121, 123]]</li>
    <li><b>Frecuencia cardíaca.</b> Es el regulador principal (FC ×3, VS +50%). Nodo SA; corazón denervado 100–120/min; el tono vagal (M2) la reduce a 60–70/min; en el ejercicio, retirada vagal y estimulación β1. Hasta 140/min el gasto aumenta; por encima de 150/min la diástole es de ~0,15 s y el gasto cae. [[K1 s. 122]]</li>
    <li><b>Volumen sistólico.</b> Precarga (Starling; sustitutos VTDVI, PTDVI, PVC, PCP; retorno venoso), contractilidad (β1 simpático, Bowditch, fármacos, enfermedad; dP/dt), poscarga (RVS, PAM; ante un aumento brusco, el VS cae de forma transitoria y el efecto Anrep reduce la caída). [[K1 s. 121–123]]</li>
    <li><b>Relación con la presión.</b> PAM ≈ GC × RVS (si la presión de la aurícula derecha es pequeña); la RVS depende del radio de las arteriolas y de la viscosidad. Ejemplo: gasto fijo en la estenosis aórtica grave, síncope de esfuerzo e hipotensión grave en el bloqueo neuroaxial. [[K1 s. 123–124]]</li>
    <li><b>Clasifique.</b> Invasivos (basados en Fick: Fick directo, dilución con colorante o litio, termodilución; contorno del pulso), mínimamente invasivos (Doppler esofágico, ETE), no invasivos (Doppler transtorácico, bioimpedancia, RM). [[K1 s. 124]]</li>
    <li><b>Termodilución.</b> Principio de Fick → Stewart–Hamilton. El CAP pasa por el corazón derecho hasta la arteria pulmonar; 10–15 mL de suero frío en la aurícula derecha; el termistor da la curva temperatura–tiempo; el GC es inversamente proporcional al área. Ventajas: sin muestra de sangre, sin recirculación, utilizable con BCIA y en arritmias, promedio de 3–4 mediciones. Límites: complicaciones del CAP (arritmia, infección, daño valvular, rotura de la arteria pulmonar), ausencia de beneficio demostrado en el PAC-Man. [[K1 s. 125–127]]</li>
    <li><b>Termine con las alternativas.</b> PiCCO y LiDCO (calibrados), FloTrac/Vigileo y LiDCOrapid (no calibrados), VVS ≥ 15% respuesta a líquidos; factores de error. Doppler esofágico: 45°, regla del 70%, DS, VP, FTc 330–360 ms. ETE: GC a partir de los volúmenes o del Doppler del TSVI. [[K1 s. 127–129]]</li>
  </ol>
  <div class="cols" style="margin-top:16px">
    <div class="note"><b>Dibuje.</b> La guía recomienda empezar la respuesta con un diagrama [[S6 s. 11]]. Aquí el dibujo más eficaz es la curva de termodilución: eje horizontal de 0–20 s, eje vertical de cambio de temperatura; una curva que desciende rápido y vuelve despacio, con el área sombreada. Al lado, dibuje una segunda curva más plana y corta con un gasto mayor y escriba «GC = déficit térmico del inyectado / área»; añada con línea discontinua el pico de recirculación de la curva del colorante. [[K1 s. 125–126]]</div>
    <div class="note plain"><b>Posibles preguntas adicionales.</b> Defina el principio de Fick y calcule el GC con valores típicos. ¿De dónde se extrae la sangre venosa mixta y por qué induce a error la muestra venosa central? ¿Cómo se supera el problema de la recirculación en la dilución con colorante? ¿En qué se diferencia la calibración del PiCCO de la del LiDCO? ¿Qué es la VVS y con qué valor administraría líquidos? ¿Qué indica un FTc bajo en el Doppler esofágico? ¿Qué son los efectos Bowditch y Anrep? ¿Por qué es peligrosa la anestesia espinal en un paciente con estenosis aórtica? Todas las respuestas están en los apartados anteriores. [[K1 s. 123–129]]</div>
  </div>
</section>

<section class="wrap blk ders-sec" id="d29-ozet">
  <h2>Resumen</h2>
  <ul class="ozet">
    <li>GC = VS × FC; valor típico en reposo 70 mL × 75/min = 5,25 L/min. IC = GC/SC (3,0–3,5 L min⁻¹ m⁻²), IVS = VS/SC (33–47 mL m⁻² latido⁻¹). [[K1 s. 121, 123]]</li>
    <li>El VS lo determinan la precarga (sustitutos VTDVI, PTDVI, PVC, PCP), la contractilidad (índice dP/dt) y la poscarga (sustitutos PAM, RVS; en el lado derecho, RVP). [[K1 s. 121]]</li>
    <li>Normalmente, lo que más modifica el GC es la FC; corazón denervado 100–120/min, tono vagal 60–70/min. El gasto aumenta hasta que la FC alcanza ~140/min; por encima de 150/min la diástole baja a ~0,15 s y el gasto cae. [[K1 s. 122]]</li>
    <li>La contractilidad la modifican la estimulación β1 simpática, la taquicardia (Bowditch: acumulación de Na⁺ y Ca²⁺ intracelulares), los fármacos y las enfermedades; ante un aumento brusco de la poscarga el VS cae de forma transitoria, el mecanismo de Starling lo restablece y el efecto Anrep reduce la caída. [[K1 s. 122–123]]</li>
    <li>PAM ≈ GC × RVS; en la estenosis aórtica grave (&lt; 1,0 cm²) el GC es fijo: síncope en el ejercicio, hipotensión grave en el bloqueo neuroaxial. [[K1 s. 123–124]]</li>
    <li>Principio de Fick: GC = V̇O₂ / (CaO₂ − CvO₂) = 250 / 0,05 = 5000 mL/min. En los métodos de dilución, GC = cantidad de indicador / área bajo la curva; en el colorante, el problema de la recirculación se reduce con la transformación logarítmica. [[K1 s. 124–125]]</li>
    <li>La termodilución (CAP, 10–15 mL de suero frío) es el patrón oro, pero el CAP tiene complicaciones graves y el PAC-Man no mostró beneficio. [[K1 s. 126–127]]</li>
    <li>Contorno del pulso: PiCCO y LiDCO calibrados, FloTrac y LiDCOrapid no calibrados; VVS ≥ 15%, es probable la respuesta a líquidos. El Doppler esofágico mide el 70% del VS en la aorta descendente (FTc 330–360 ms); la ETE da el GC a partir de los volúmenes o del Doppler del TSVI. [[K1 s. 127–129]]</li>
  </ul>
  <div data-viz="tamam" data-bolum="29"></div>
  <nav class="ders-gec" aria-label="Entre capítulos">
    <a href="#/dersler/fizyoloji/28">← Capítulo 28 · Ciclo cardíaco</a>
    <a href="#/dersler/fizyoloji/30">Siguiente: Capítulo 30 · Ley de Starling y disfunción cardíaca →</a>
  </nav>
</section>`,
};
