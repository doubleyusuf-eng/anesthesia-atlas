/* Fizyoloji Bölüm 12 · Statik akciğer hacimleri (K1 İngilizce baskı s. 50–55).
   Ders metni, sorular ve bileşen açıklamaları bu atlas için yazılmıştır; kitaptan metin, tablo ya da şekil kopyalanmaz.
   Her olgusal bilgi K1 sayfa işaretiyle İngilizce özgün sayfaya bağlıdır. Bileşen tarifleri: docs/tasarim/fiz12.md */
VERI.sorular = VERI.sorular || {};
VERI.sorular['fiz12-1'] = {
  no: 1, kok: 'Sobre los volúmenes y capacidades pulmonares (con los valores del libro para un varón de 70 kg en bipedestación):', kagit: 'Paper A · fisiología, Capítulo 12', kaynak: '[[K1 s. 50–52]]',
  onermeler: [
    { t: 'La capacidad vital incluye el volumen residual.', d: false, n: 'Falso. La capacidad vital es la suma de VRE + VT + VRI (4500 mL). De las cuatro capacidades, las que incluyen el volumen residual son la CRF (VR + VRE) y la CPT (VR + VRE + VT + VRI). [[K1 s. 50]]' },
    { t: 'La capacidad residual funcional es la suma del volumen residual y del volumen de reserva espiratorio.', d: true, n: 'Verdadero. CRF = VR + VRE = 1500 + 1500 = 3000 mL. [[K1 s. 50]]' },
    { t: 'La capacidad inspiratoria es la suma del volumen corriente y del volumen de reserva inspiratorio, y es de unos 3000 mL.', d: true, n: 'Verdadero. CI = VT + VRI = 500 + 2500 = 3000 mL; es decir, el volumen que se puede inspirar desde la CRF hasta la CPT. [[K1 s. 50]]' },
    { t: 'La capacidad pulmonar total puede medirse directamente mediante espirometría.', d: false, n: 'Falso. El volumen residual permanece en el pulmón tras una espiración máxima y nunca llega al espirómetro; por eso la CPT y la CRF, que lo incluyen, no pueden medirse directamente con la espirometría. Se necesita la dilución de gases, la pletismografía corporal o el lavado de N₂ en múltiples respiraciones. [[K1 s. 52]]' },
    { t: 'En un adulto de 70 kg, el volumen corriente normal es de unos 7 mL/kg.', d: true, n: 'Verdadero. El VT normal es de unos 500 mL, es decir, 7 mL/kg. En la ventilación protectora pulmonar el objetivo es de 6 mL/kg; la estrategia convencional era de 12 mL/kg. [[K1 s. 51]]' },
  ],
};
VERI.sorular['fiz12-2'] = {
  no: 2, kok: 'Sobre la capacidad residual funcional (CRF):', kagit: 'Paper A · fisiología, Capítulo 12', kaynak: '[[K1 s. 51–52]]',
  onermeler: [
    { t: 'En la CRF, el retroceso elástico del pulmón hacia dentro es igual y opuesto a la expansión de la pared torácica hacia fuera.', d: true, n: 'Verdadero. Al final de la espiración los músculos respiratorios están relajados y las dos fuerzas están en equilibrio; la CRF es el punto de partida de la respiración corriente. [[K1 s. 51]]' },
    { t: 'La anestesia general reduce la CRF solo durante la ventilación controlada.', d: false, n: 'Falso. La anestesia reduce la CRF tanto si la ventilación es espontánea como si es controlada. Se desconoce la causa; se cree que está relacionada con la disminución del tono muscular de la caja torácica y con la pérdida de la PEEP fisiológica. [[K1 s. 51]]' },
    { t: 'El enfisema reduce la CRF al aumentar el retroceso elástico hacia dentro.', d: false, n: 'Falso. En el enfisema se destruye el tejido elástico del pulmón y disminuye el retroceso hacia dentro; el equilibrio se establece a un volumen mayor y la CRF aumenta («tórax en tonel»). [[K1 s. 51–52]]' },
    { t: 'La resistencia vascular pulmonar es mínima al nivel de la CRF.', d: true, n: 'Verdadero. En la CRF la distensibilidad pulmonar es máxima y la resistencia vascular pulmonar es mínima. [[K1 s. 51]]' },
    { t: 'Pasar a decúbito supino aumenta la CRF.', d: false, n: 'Falso. El decúbito supino por sí solo reduce la CRF; según el libro, la reducción es de 1000 mL (3000 mL en bipedestación, unos 2000 mL en decúbito supino). [[K1 s. 51–52]]' },
  ],
};
VERI.sorular['fiz12-3'] = {
  no: 3, kok: 'Sobre la medición de la CRF y la capacidad de cierre:', kagit: 'Paper A · fisiología, Capítulo 12', kaynak: '[[K1 s. 53–55]]',
  onermeler: [
    { t: 'La pletismografía corporal mide también el gas atrapado tras las vías aéreas cerradas.', d: true, n: 'Verdadero. La pletismografía, basada en la ley de Boyle, tiene en cuenta todo el gas del pulmón, incluido el gas atrapado; esa es su diferencia con la dilución de gases. [[K1 s. 53]]' },
    { t: 'El método de dilución de helio mide una CRF mayor de la real cuando hay atrapamiento aéreo en la EPOC.', d: false, n: 'Falso. Infravalora la CRF porque el helio no llega a los alvéolos sin comunicación con la boca, donde queda gas atrapado, y estos se excluyen del cálculo. [[K1 s. 53]]' },
    { t: 'El lavado de N₂ en múltiples respiraciones termina cuando la concentración de N₂ espirado cae por debajo del 1%.', d: true, n: 'Verdadero. En ese punto casi todo el N₂ del pulmón ha sido sustituido por O₂; la CRF se calcula a partir del volumen de N₂ del gas recogido. [[K1 s. 54]]' },
    { t: 'La capacidad de cierre es la suma del volumen residual y del volumen de cierre.', d: true, n: 'Verdadero. La CC es una capacidad, es decir, la suma de dos volúmenes: VR + volumen de cierre. Se mide con el método de Fowler (lavado de N₂ en una sola respiración). [[K1 s. 55]]' },
    { t: 'La capacidad de cierre aumenta con la edad y alcanza la CRF en decúbito supino a una edad más temprana que en bipedestación.', d: true, n: 'Verdadero. Según el libro, la CC alcanza el nivel de la CRF a los 45 años en decúbito supino y a los 60 en bipedestación; como la CRF es menor en decúbito supino, el cruce se produce antes. [[K1 s. 55]]' },
  ],
};

const D12_NAV = [
  ['d12-tanim', 'Volumen y capacidad'], ['d12-vt', 'Volumen corriente en el ventilador'], ['d12-frc', '¿Por qué es importante la CRF?'],
  ['d12-etken', 'Factores que modifican la CRF'], ['d12-preoks', 'Preoxigenación'], ['d12-he', 'Dilución de gases'],
  ['d12-pleth', 'Pletismografía corporal'], ['d12-n2', 'Lavado de N₂'], ['d12-cc', 'Capacidad de cierre'],
  ['d12-p1', 'Part I'], ['d12-p2', 'Part II'], ['d12-ozet', 'Resumen'],
];

SAYFALAR['dersler/fizyoloji/12'] = {
  grup: 'dersler', eyebrow: 'Fisiología · Parte 2 · Fisiología respiratoria · Capítulo 12', baslik: 'Volúmenes pulmonares estáticos',
  lede: 'Cuatro volúmenes y cuatro capacidades son las cifras que el anestesiólogo usa cada día. La capacidad residual funcional (CRF) es la reserva de oxígeno durante la apnea; la capacidad de cierre (CC) es el volumen al que las vías aéreas pequeñas empiezan a cerrarse. [[K1 s. 50–55]]',
  html: `
<nav class="wrap ders-nav" aria-label="En este capítulo">${D12_NAV.map(([id, ad], i) => `<button type="button" data-scroll="${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="d12-tanim">
  <h2>Diferencia entre volumen pulmonar y capacidad pulmonar</h2>
  <p class="intro">El <b>volumen</b> pulmonar se mide directamente (con espirómetro o por dilución de gases); la <b>capacidad</b> es la suma de dos o más volúmenes, es decir, un valor derivado. [[K1 s. 50]]</p>
  <div class="viz">
    <div class="viz-head"><h3>Espirograma: cuatro volúmenes, cuatro capacidades</h3></div>
    <div data-viz="f12_spiro"></div>
    <p class="viz-cap" aria-live="polite">Reproduzca el registro o pulse un término: en el gráfico se ve el intervalo que ocupa, su definición y su valor. La vista «¿Qué mide el espirómetro?» separa el volumen que el espirómetro no puede ver. [[K1 s. 50, 52]]</p>
    <p class="viz-foot">Espirograma esquemático; valores para un varón de 70 kg en bipedestación [[K1 s. 50]].</p>
  </div>
  <div class="tbl-wrap" style="margin-top:14px">
    <table class="tbl f12-tbl">
      <thead><tr><th>Volumen o capacidad</th><th>Definición o composición</th><th class="num">En bipedestación, varón de 70 kg</th></tr></thead>
      <tbody>
        <tr><td colspan="3" class="small muted"><b>Cuatro volúmenes</b> · se miden directamente [[K1 s. 50]]</td></tr>
        <tr><th>VT <span class="small muted" style="font-weight:500">· Volumen corriente</span></th><td>Aire inspirado en cada ciclo de respiración normal y tranquila</td><td class="num">500 mL</td></tr>
        <tr><th>VRI <span class="small muted" style="font-weight:500">· Volumen de reserva inspiratorio</span></th><td>Aire que se puede inspirar además del VT</td><td class="num">2500 mL</td></tr>
        <tr><th>VRE <span class="small muted" style="font-weight:500">· Volumen de reserva espiratorio</span></th><td>Aire adicional que puede expulsarse tras una espiración corriente normal</td><td class="num">1500 mL</td></tr>
        <tr><th>VR <span class="small muted" style="font-weight:500">· Volumen residual</span></th><td>Aire que permanece en el pulmón tras una espiración máxima</td><td class="num">1500 mL</td></tr>
        <tr><td colspan="3" class="small muted"><b>Cuatro capacidades</b> · suma de volúmenes, valores derivados [[K1 s. 50]]</td></tr>
        <tr><th>CRF <span class="small muted" style="font-weight:500">· Capacidad residual funcional</span></th><td>VR + VRE</td><td class="num">3000 mL</td></tr>
        <tr><th>CI <span class="small muted" style="font-weight:500">· Capacidad inspiratoria</span></th><td>VT + VRI</td><td class="num">3000 mL</td></tr>
        <tr><th>CV <span class="small muted" style="font-weight:500">· Capacidad vital</span></th><td>VRE + VT + VRI</td><td class="num">4500 mL</td></tr>
        <tr><th>CPT <span class="small muted" style="font-weight:500">· Capacidad pulmonar total</span></th><td>VR + VRE + VT + VRI</td><td class="num">6000 mL</td></tr>
      </tbody>
    </table>
  </div>
</section>

<section class="wrap blk ders-sec" id="d12-vt">
  <h2>Importancia clínica: volumen corriente en la ventilación mecánica</h2>
  <p class="intro">El VT normal en un adulto de 70 kg es de unos 500 mL, es decir, 7 mL/kg; durante la ventilación mecánica, el pulmón puede lesionarse de dos maneras: por exceso de volumen y por presión alta. [[K1 s. 51]]</p>
  <div class="viz">
    <div class="viz-head"><h3>Lesión pulmonar asociada al ventilador: límites de volumen y de presión</h3></div>
    <div data-viz="f12_vt"></div>
    <p class="viz-cap" aria-live="polite">La escala de la izquierda muestra el volumen corriente (mL/kg) y la del centro la presión de la vía aérea; el algoritmo de la derecha resume qué hacer cuando los límites protectores no bastan. Pulse una marca. [[K1 s. 51]]</p>
    <p class="viz-foot">Esquemático; las cifras proceden del libro [[K1 s. 51]].</p>
  </div>
  <div class="card clin" style="margin-top:16px">
    <p><b>El volutrauma</b> es la lesión alveolar difusa causada por la sobredistensión del pulmón. Hoy se considera que el volumen corriente de 12 mL/kg usado tradicionalmente causa volutrauma y lesión pulmonar; la estrategia de VT bajo (6 mL/kg) ha sido adoptada por la mayoría de las UCI porque reduce la mortalidad en el síndrome de distrés respiratorio agudo (SDRA). [[K1 s. 51]]</p>
    <p style="margin-top:8px"><b>El barotrauma</b> es la lesión causada por una presión alta en la vía aérea; para evitarla, la presión máxima (Ppico) se mantiene por debajo de 35 cmH₂O y la presión meseta (Pmeseta) por debajo de 30 cmH₂O. [[K1 s. 51]]</p>
    <p style="margin-top:8px">En un pulmón con distensibilidad (compliancia) muy baja (p. ej., SDRA), estos límites (VT 6 mL/kg, Pmeseta ≤ 30 cmH₂O) pueden no asegurar la ventilación alveolar (V̇A) necesaria para mantener la normocapnia. En ese caso, para evitar el riesgo de nuevas lesiones por volutrauma y barotrauma, no se aumentan el VT ni la presión inspiratoria y se opta por la <b>hipercapnia permisiva</b>. El conjunto de este enfoque se denomina estrategia de ventilación protectora pulmonar. [[K1 s. 51]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d12-frc">
  <h2>¿Por qué es importante la CRF?</h2>
  <p class="intro">La CRF es el punto de partida de la respiración corriente: al final de la espiración, con los músculos respiratorios relajados, la fuerza elástica del parénquima pulmonar hacia dentro es exactamente igual y opuesta a la expansión de la pared torácica hacia fuera (<a href="#/dersler/fizyoloji/07">Capítulo 7</a>). [[K1 s. 51]]</p>
  <div class="viz">
    <div class="viz-head"><h3>¿Qué pasaría sin CRF?</h3></div>
    <div data-viz="f12_onem"></div>
    <p class="viz-cap" aria-live="polite">Alterne entre «Con CRF» y «Sin CRF»: compare el tamaño del alvéolo, la curva de PAO₂ y la oxigenación de la sangre capilar. El pequeño gráfico de la derecha muestra por qué la CRF es el volumen más favorable desde el punto de vista mecánico. [[K1 s. 51]]</p>
    <p class="viz-foot">Esquemático y sin escala; solo las direcciones proceden del libro [[K1 s. 51]].</p>
  </div>
  <p style="margin-top:14px">Fisiológicamente es importante por tres razones: [[K1 s. 51]]</p>
  <ul style="margin-top:6px">
    <li><b>Amortiguador de O₂.</b> El O₂ difunde de forma continua desde el alvéolo al capilar. Sin CRF, habría menos alvéolos ventilados y menos O₂ en los pulmones, la PAO₂ caería en la espiración y la sangre capilar solo se oxigenaría por completo de forma intermitente, durante la inspiración. [[K1 s. 51]]</li>
    <li><b>Evita el colapso alveolar.</b> Si la espiración llegara hasta el volumen residual, los alvéolos se colapsarían. La atelectasia causa desajuste V̇/Q̇ e hipoxemia; reabrir los alvéolos atelectásicos en cada respiración aumentaría notablemente el trabajo respiratorio. [[K1 s. 51]]</li>
    <li><b>Mecánica óptima.</b> La distensibilidad pulmonar es máxima en la CRF y la resistencia vascular pulmonar es mínima (Capítulo 23). [[K1 s. 51]]</li>
  </ul>
  <p style="margin-top:10px;max-width:78ch">Para el anestesiólogo es crítica por dos motivos: además de amortiguar las oscilaciones de la PAO₂ en la respiración corriente, la CRF es la reserva de O₂ durante los periodos de apnea, como la inducción; si cae por debajo de la capacidad de cierre (CC), las vías aéreas pequeñas se cierran y se desarrollan desajuste V̇/Q̇ e hipoxemia. [[K1 s. 51]]</p>
</section>

<section class="wrap blk ders-sec" id="d12-etken">
  <h2>¿Qué factores modifican la CRF?</h2>
  <p class="intro">La CRF no es fija: factores quirúrgicos, anestésicos y propios del paciente desplazan el equilibrio de las dos fuerzas y reducen o aumentan la CRF. [[K1 s. 51]]</p>
  <div class="viz">
    <div class="viz-head"><h3>La CRF es un volumen de equilibrio: ¿cómo lo desplazan los factores?</h3></div>
    <div data-viz="f12_denge"></div>
    <p class="viz-cap" aria-live="polite">Seleccione una posición y un factor: cuando una de las fuerzas cambia, el punto de equilibrio donde se cruzan las dos rectas, es decir, la CRF, se desplaza. [[K1 s. 51–52]]</p>
    <p class="viz-foot">Modelo esquemático de dos muelles; las fuerzas no están a escala. El valor numérico procede del libro solo para la CRF en bipedestación (3000 mL) y en decúbito supino (unos 2000 mL) [[K1 s. 50–52]]; para los demás factores, del libro solo procede la dirección.</p>
  </div>
  <div class="cols" style="margin-top:16px">
    <div class="card"><span class="tag crit">La CRF disminuye</span>
      <ul style="margin-top:8px">
        <li><b>Posición:</b> el decúbito supino por sí solo reduce la CRF en 1000 mL. [[K1 s. 51]]</li>
        <li><b>Aumento de la presión intraabdominal:</b> obesidad, embarazo, abdomen agudo, cirugía laparoscópica. [[K1 s. 51]]</li>
        <li><b>Anestesia:</b> tanto con ventilación espontánea como controlada. Se desconoce la causa; se cree que está relacionada con la disminución del tono muscular de la caja torácica y con la pérdida de la presión positiva al final de la espiración (PEEP) fisiológica. [[K1 s. 51]]</li>
        <li><b>Edad temprana:</b> recién nacido, lactante y niño pequeño. [[K1 s. 51]]</li>
        <li><b>Enfermedad pulmonar:</b> fibrosis pulmonar, edema pulmonar, atelectasia, SDRA. [[K1 s. 51]]</li>
      </ul>
    </div>
    <div class="card"><span class="tag ok">La CRF aumenta</span>
      <ul style="margin-top:8px">
        <li><b>PEEP:</b> se usa con frecuencia para mantener la CRF durante la cirugía; sobre todo en anestesia pediátrica y tras la intubación, cuando se pierde la PEEP fisiológica (<a href="#/dersler/fizyoloji/07">Capítulo 7</a>). [[K1 s. 51]]</li>
        <li><b>Enfisema:</b> se destruye el tejido elástico y disminuye el retroceso hacia dentro; el equilibrio se establece a un volumen mayor y aparece el «tórax en tonel». [[K1 s. 51–52]]</li>
        <li><b>Edad avanzada:</b> en el anciano hay menos tejido elástico; la CRF aumenta como en el enfisema. [[K1 s. 52]]</li>
        <li><b>Asma:</b> atrapamiento aéreo y PEEP intrínseca alta. [[K1 s. 52]]</li>
      </ul>
    </div>
  </div>
  <div class="note plain" style="margin-top:12px"><b>Nota del Atlas.</b> Lo que reduce la CRF en decúbito supino y cuando aumenta la presión intraabdominal es que el contenido abdominal empuja el diafragma hacia el tórax. En la fibrosis, en cambio, aumenta el retroceso hacia dentro del pulmón endurecido.</div>
</section>

<section class="wrap blk ders-sec" id="d12-preoks">
  <h2>Importancia clínica: preoxigenación para la anestesia general</h2>
  <p class="intro">En la apnea, la reserva pulmonar de O₂ se agota al ritmo del consumo de O₂; la preoxigenación agranda esa reserva al sustituir el N₂ de la CRF por O₂. [[K1 s. 52]]</p>
  <div class="viz">
    <div class="viz-head"><h3>CRF en la apnea: ¿cuánto dura la reserva de oxígeno?</h3></div>
    <div data-viz="f12_apne"></div>
    <p class="viz-cap" aria-live="polite">Seleccione el gas inspirado, la CRF y el consumo de O₂ e inicie la apnea; «Reproducir preoxigenación» muestra cómo el O₂ sustituye al N₂. [[K1 s. 52]]</p>
    <p class="viz-foot">Modelo: reserva = CRF × fracción alveolar de O₂, tiempo = reserva ÷ consumo de O₂. La fracción es de 0,15 al respirar aire (una CRF de 3000 mL da la reserva pulmonar de 450 mL del libro [[K1 s. 30, 50]]) y de 0,9 tras la preoxigenación (1800 mL con 2000 mL [[K1 s. 52]]). Esta división sencilla da 1,2 y 7,2 minutos en el adulto en decúbito supino; el libro da unos 8 minutos. No se han tenido en cuenta la reserva sanguínea ni la oxigenación apneica.</p>
  </div>
  <div class="card clin" style="margin-top:16px">
    <p>Un adulto normal en decúbito supino (CRF ≈ 2000 mL), con un consumo típico de O₂ (250 mL/min), consume el O₂ de su pulmón en algo más de 1 minuto; en un paciente con CRF reducida o consumo de O₂ aumentado, la hipoxemia crítica se desarrolla aún más deprisa. [[K1 s. 52]]</p>
    <p style="margin-top:8px">En la preoxigenación, el paciente respira O₂ al 100% durante un tiempo antes de la inducción (tradicionalmente 3 minutos) y las moléculas de N₂ de la CRF van siendo sustituidas por O₂. En el pulmón del mismo paciente, con la CRF llena de O₂, hay 1800 mL de O₂ (algo menos de 2000 mL porque los alvéolos también contienen CO₂); esta reserva ofrece unos 8 minutos para asegurar la vía aérea antes de que aparezca la hipoxemia. [[K1 s. 52]]</p>
    <p style="margin-top:8px">Por cada cinco moléculas de O₂ consumidas se producen cuatro de CO₂ (cociente respiratorio 0,8; Capítulo 18); por eso el volumen total de los pulmones disminuye en la apnea. Si la vía aérea está abierta y se administra O₂ al 100%, a medida que se consume O₂ entra más O₂ en los pulmones y se prolonga aún más el tiempo hasta la hipoxemia. La administración de O₂ al pulmón mediante un catéter de aspiración durante la prueba de apnea para el diagnóstico de muerte del tronco encefálico se basa en este principio. [[K1 s. 52]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d12-he">
  <h2>¿Qué no puede medir el espirómetro? Dilución de gases</h2>
  <p class="intro">Como el volumen residual permanece en el pulmón incluso tras una espiración máxima, nunca llega al espirómetro; por eso el VR y las capacidades que lo incluyen, la <b>CRF y la CPT</b>, no pueden medirse directamente con la espirometría, mientras que todos los demás volúmenes sí. La CRF se calcula con uno de tres métodos: dilución de gases, pletismografía corporal y lavado de N₂ en múltiples respiraciones. [[K1 s. 52]]</p>
  <div class="viz">
    <div class="viz-head"><h3>Dilución de helio paso a paso</h3></div>
    <div data-viz="f12_he"></div>
    <p class="viz-cap" aria-live="polite">Siga los pasos: se abre la válvula, el He se distribuye entre el pulmón y el espirómetro, se mide C₂ y se calcula la CRF. Active «Atrapamiento aéreo» y observe cómo cambia el cálculo. [[K1 s. 53]]</p>
    <p class="viz-foot">Esquemático. El volumen del espirómetro (3000 mL) y la concentración inicial de He (10%) se han elegido como ejemplo, el libro no da cifras; la ecuación procede del libro [[K1 s. 53]].</p>
  </div>
  <p style="margin-top:14px;max-width:78ch">El paciente respira helio (He), un gas inerte, a través de un espirómetro. Según el libro, el He no atraviesa la barrera alvéolo-capilar; por eso la caída de su concentración se explica por la distribución en el pulmón y no por su absorción en el organismo. Al final de la espiración corriente se abre el espirómetro, con una concentración conocida de He, hacia el paciente; este respira a través de él hasta que el He se equilibra y se mide la nueva concentración en el espirómetro. [[K1 s. 52–53]]</p>
  <p style="margin-top:8px;max-width:78ch">Como el número de moles = concentración × volumen, la cantidad inicial de He (volumen del espirómetro V₁ × concentración C₁) es igual a la cantidad distribuida tras el equilibrio en el volumen V₁ + CRF (nueva concentración C₂): [[K1 s. 53]]</p>
  <p style="margin-top:8px;font-size:18px"><b>C₁V₁ = C₂(V₁ + CRF) &nbsp;⇒&nbsp; CRF = V₁ × (C₁ − C₂) / C₂</b></p>
  <p style="margin-top:8px;max-width:78ch">Si el espirómetro se abre tras una inspiración completa (en la CPT), el cálculo da la CPT. El método se basa en que el He se equilibra con todo el aire del pulmón, es decir, en que todas las vías aéreas estén abiertas. En el atrapamiento aéreo de la enfermedad pulmonar obstructiva crónica (EPOC), parte del aire alveolar no está comunicado con la boca; el He no llega a esos alvéolos, no entran en el cálculo y el volumen resulta menor del real. [[K1 s. 53]]</p>
  <div class="note plain" style="margin-top:12px"><b>Nota del Atlas.</b> En realidad el He puede atravesar la membrana alvéolo-capilar; se elige porque su solubilidad en sangre es muy baja, de modo que la cantidad que pasa a la sangre durante la prueba es insignificante.</div>
</section>

<section class="wrap blk ders-sec" id="d12-pleth">
  <h2>¿Cómo se calcula la CRF con la pletismografía corporal?</h2>
  <p class="intro">La pletismografía corporal, al contrario que la dilución de gases, mide todo el gas del pulmón, incluido el gas atrapado tras las vías aéreas cerradas. Su principio es la <b>ley de Boyle</b>: a temperatura constante, el volumen de una masa fija de gas es inversamente proporcional a su presión absoluta (P × V = constante). [[K1 s. 53–54]]</p>
  <div class="viz">
    <div class="viz-head"><h3>Cabina corporal: la ley de Boyle dos veces</h3></div>
    <div data-viz="f12_pleth"></div>
    <p class="viz-cap" aria-live="polite">Siga los pasos: se cierra la válvula y el paciente intenta inspirar contra la boquilla cerrada; mientras la presión en la boca baja, la presión de la cabina sube. Primero se calcula ΔV para la cabina y después la CRF para el pulmón. [[K1 s. 54]]</p>
    <p class="viz-foot">Esquemático. El volumen de gas de la cabina (500 L), ΔV y la presión inicial (101,3 kPa) se han elegido como ejemplo; las ecuaciones proceden del libro [[K1 s. 54]]. Las presiones son absolutas y los cambios reales son muy pequeños. Como con la válvula cerrada no hay flujo de aire, en el modelo la presión en la boquilla se toma igual a la presión alveolar.</p>
  </div>
  <p style="margin-top:14px;max-width:78ch">El paciente se sienta en una gran caja hermética («cabina corporal») y respira a través de una boquilla con válvula y transductor de presión; en la pared de la cabina hay también un transductor de presión. Al final de una espiración normal, con el pulmón en la CRF, se cierra la válvula. Cuando el paciente intenta inspirar contra la boquilla cerrada, el diámetro anteroposterior del tórax aumenta y el gas del pulmón se expande; el volumen de la cabina disminuye en la misma cantidad y la presión de la cabina hermética sube; el transductor de la pared mide ese aumento. [[K1 s. 53–54]]</p>
  <div class="cols" style="margin-top:12px">
    <div class="card"><span class="tag basic">Primero la cabina</span><p style="margin-top:8px">Se miden la presión P₁ y el volumen V₁ de la cabina antes de cerrar la válvula y la presión P₂ de la cabina tras el esfuerzo inspiratorio; con estos datos se calcula el cambio de volumen ΔV de la cabina: [[K1 s. 54]]</p><p style="margin-top:8px;font-size:17px"><b>P₁V₁ = P₂(V₁ − ΔV)</b></p></div>
    <div class="card"><span class="tag basic">Después el pulmón</span><p style="margin-top:8px">La presión en la boquilla es P₃ antes y P₄ tras el esfuerzo; el aumento de volumen del pulmón es igual a la disminución de la cabina (ΔV). En la práctica, todos los cálculos los hace un ordenador. [[K1 s. 54]]</p><p style="margin-top:8px;font-size:17px"><b>P₃ × CRF = P₄(CRF + ΔV) &nbsp;⇒&nbsp; CRF = P₄ΔV / (P₃ − P₄)</b></p></div>
  </div>
</section>

<section class="wrap blk ders-sec" id="d12-n2">
  <h2>¿Cómo se calcula la CRF con el lavado de nitrógeno en múltiples respiraciones?</h2>
  <p class="intro">Mientras el paciente respira O₂ al 100%, el N₂ del pulmón se espira y se recoge respiración a respiración; la CRF se calcula a partir de la cantidad de N₂ recogida. [[K1 s. 54–55]]</p>
  <div class="viz">
    <div class="viz-head"><h3>Lavado de N₂ en múltiples respiraciones</h3></div>
    <div data-viz="f12_n2"></div>
    <p class="viz-cap" aria-live="polite">Reproduzca el lavado: en cada respiración baja la fracción de N₂ espirado y aumenta el volumen de N₂ recogido; cuando la fracción cae por debajo del 1%, la prueba termina y se calcula la CRF. [[K1 s. 54]]</p>
    <p class="viz-foot">Esquemático: mezcla ideal, sin espacio muerto, volumen corriente de 500 mL [[K1 s. 50]]; la fracción inicial de N₂ es el 79% del aire seco [[K1 s. 54]]. El cálculo se hace con la ecuación corregida de la nota siguiente.</p>
  </div>
  <p style="margin-top:14px;max-width:78ch">Normalmente el N₂ es el 79% del aire seco inspirado. En la rama espiratoria del circuito del espirómetro hay un analizador de N₂. El paciente respira primero aire ambiente; al final de la espiración corriente (en la CRF) el gas inspirado se cambia a O₂ al 100%. Desde la siguiente espiración, todo el gas espirado pasa por el analizador y se recoge; a medida que el paciente respira, el N₂ del pulmón es sustituido por O₂. [[K1 s. 54]]</p>
  <p style="margin-top:8px;max-width:78ch">La prueba termina cuando el N₂ espirado cae por debajo del 1%, es decir, cuando todo el N₂ del pulmón ha sido sustituido por O₂. El volumen total de N₂ espirado es el volumen del gas recogido × su concentración de N₂. Como la dilución de gases, este método también mide un volumen menor del real cuando hay atrapamiento de gas. Es distinto del lavado de N₂ en una sola respiración (método de Fowler, <a href="#/dersler/fizyoloji/11">Capítulo 11</a>), que mide el espacio muerto anatómico y la CC. [[K1 s. 54]]</p>
  <div class="note plain" style="margin-top:12px"><b>Nota del Atlas (error del libro).</b> El libro da la ecuación CRF = volumen total de N₂ espirado × [N₂]f / [N₂]i ([N₂]f es la fracción final y [N₂]i la fracción inicial de N₂); por la conservación de la cantidad de N₂, lo correcto es <b>CRF = V(N₂) / ([N₂]i − [N₂]f) ≈ V(N₂) / [N₂]i</b>. Por ejemplo, con una CRF de 3000 mL, en un lavado de 0,79 a 0,01 se recogen 2340 mL de N₂ y 2340 ÷ 0,78 = 3000 mL; la forma del libro daría unos 30 mL. [[K1 s. 55]]</div>
</section>

<section class="wrap blk ders-sec" id="d12-cc">
  <h2>Capacidad de cierre (CC) y anestesia de urgencia</h2>
  <p class="intro">La capacidad de cierre es el volumen pulmonar al que las vías aéreas pequeñas basales empiezan a cerrarse en la espiración; mientras se mantiene por debajo de la CRF no causa problemas, pero cuando la supera, las vías aéreas se cierran durante la respiración corriente. [[K1 s. 55]]</p>
  <div class="viz">
    <div class="viz-head"><h3>¿Cuándo supera la CC a la CRF?</h3></div>
    <div data-viz="f12_kapanma"></div>
    <p class="viz-cap" aria-live="polite">Cambie la edad y la posición, añada factores que reducen la CRF o pulse «Caso de ISR»; observe a qué altura se cierran las vías aéreas en el pulmón de la derecha. [[K1 s. 55]]</p>
    <p class="viz-foot">Esquemático; el eje vertical no está a escala. Proceden del libro: el aumento de la CC con la edad, que alcanza la CRF a los 45 años en decúbito supino y a los 60 en bipedestación, y que el cierre empieza en las vías aéreas basales [[K1 s. 55]]; la dirección de los factores que reducen la CRF [[K1 s. 51]]. El aumento de la CRF con la edad [[K1 s. 52]] no se representa en el modelo.</p>
  </div>
  <p style="margin-top:14px;max-width:78ch">El pulmón está afectado por la gravedad: en bipedestación el parénquima está más tenso en los vértices y más comprimido en las bases. Las vías aéreas basales comprimidas tienen un radio pequeño; en la espiración activa son las primeras en cerrarse y comienza el desajuste V̇/Q̇. El volumen al que ocurre esto es la CC; como capacidad, es la suma de dos volúmenes: <b>volumen residual + volumen de cierre</b>. Se mide con el método de Fowler (lavado de N₂ en una sola respiración, <a href="#/dersler/fizyoloji/11">Capítulo 11</a>). [[K1 s. 55]]</p>
  <p style="margin-top:8px;max-width:78ch">En el adulto joven y sano, la CC está bastante por debajo de la CRF. La CC supera a la CRF de dos maneras: la CRF es menor de lo normal (por las causas citadas antes; p. ej., en el recién nacido) o la CC está aumentada (aumenta con la edad; alcanza la CRF a los 45 años en decúbito supino y a los 60 en bipedestación). Entonces las vías aéreas se cierran durante la respiración corriente normal; el resultado es desajuste V̇/Q̇ e hipoxemia. La reapertura de las vías aéreas cerradas en cada inspiración aumenta notablemente el trabajo respiratorio; este es uno de los factores que predisponen a la insuficiencia respiratoria a los ancianos y a los niños muy pequeños. [[K1 s. 55]]</p>
  <div class="card clin" style="margin-top:16px">
    <span class="tag clin">Importancia clínica · anestesia de urgencia</span>
    <p style="margin-top:8px">En un paciente de 65 años con abdomen agudo, en decúbito supino y a la espera de una inducción de secuencia rápida (ISR) para una laparotomía urgente, la CRF está notablemente reducida (decúbito supino, abdomen agudo) y la CC está aumentada (a los 65 años supera habitualmente la CRF). Incluso sin tener en cuenta enfermedades asociadas como la EPOC o la obesidad, las vías aéreas pequeñas se cierran durante la respiración corriente y se desarrolla desajuste V̇/Q̇. [[K1 s. 55]]</p>
    <p style="margin-top:8px">Antes de la ISR debe administrarse O₂ al 100% durante al menos 3 minutos; para maximizar la CRF, la preoxigenación y la inducción pueden hacerse con el paciente sentado a 45°. Si la preoxigenación es insuficiente, cabe esperar una hipoxemia rápida y profunda. El oxígeno nasal de alto flujo mantiene la oxigenación durante la apnea y los intentos de laringoscopia. [[K1 s. 55]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d12-p1">
  <h2>En Part I</h2>
  <p class="intro">Las preguntas MTF de este capítulo se centran sobre todo en las cifras y en el sentido de los cambios: los valores y la composición de los cuatro volúmenes y las cuatro capacidades, lo que el espirómetro no puede medir (VR, CRF, CPT), los factores que reducen y aumentan la CRF, las cifras de la preoxigenación, el principio de los tres métodos de medición y su comportamiento en el atrapamiento aéreo, la definición de la CC y las edades a las que alcanza la CRF. Las preguntas siguientes se han escrito para este atlas; la explicación de cada afirmación remite a su página del libro.</p>
  <div class="viz"><div data-viz="mtf" data-q="fiz12-1"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="fiz12-2"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="fiz12-3"></div></div>
</section>

<section class="wrap blk ders-sec" id="d12-p2">
  <h2>En Part II (SOE 1)</h2>
  <div class="card soe-soru"><span class="tag basic">Pregunta inicial · ejemplo</span><p style="margin-top:10px;font-size:18px"><b>«Dibuje los volúmenes y las capacidades pulmonares en un espirograma. ¿Qué es la capacidad residual funcional, por qué es importante para el anestesiólogo y cómo se mide?»</b></p><p class="small muted" style="margin-top:6px">Pregunta escrita para este atlas, similar a la apertura de un SOE 1. Tiempo de preparación: 10 minutos.</p></div>
  <h3 style="margin:18px 0 10px">Esquema de respuesta</h3>
  <ol class="iskelet">
    <li><b>Definición y cifras.</b> El volumen se mide directamente; la capacidad es la suma de dos o más volúmenes. VT 500, VRI 2500, VRE 1500, VR 1500 mL; CRF 3000, CI 3000, CV 4500, CPT 6000 mL (en bipedestación, varón de 70 kg). [[K1 s. 50]]</li>
    <li><b>Dibuje el espirograma.</b> Respiraciones tranquilas, una inspiración máxima y una espiración máxima; escriba los volúmenes a un lado y las capacidades al otro. Explique que el VR nunca llega al espirómetro y que por eso el VR, la CRF y la CPT no se pueden medir con espirometría. [[K1 s. 50, 52]]</li>
    <li><b>Fisiología de la CRF.</b> Punto de partida de la respiración corriente: el retroceso elástico hacia dentro y la expansión de la pared torácica hacia fuera son iguales y opuestos. Tres razones de su importancia: amortiguador de O₂, prevención del colapso alveolar y máxima distensibilidad con mínima RVP. [[K1 s. 51]]</li>
    <li><b>Para el anestesiólogo.</b> Reserva de O₂ en la apnea: CRF en decúbito supino ≈ 2000 mL, VO₂ 250 mL/min; algo más de 1 minuto respirando aire y unos 8 minutos tras la preoxigenación (1800 mL de O₂). En la apnea el volumen pulmonar disminuye (CR 0,8); entra O₂ por la vía aérea abierta. Si la CRF desciende por debajo de la CC, las vías aéreas pequeñas se cierran. [[K1 s. 51–52]]</li>
    <li><b>Qué modifica la CRF.</b> La reducen: decúbito supino (1000 mL), aumento de la presión intraabdominal, anestesia (con ventilación espontánea o controlada), edad temprana, enfermedad pulmonar. La aumentan: PEEP, enfisema, edad avanzada, asma. [[K1 s. 51–52]]</li>
    <li><b>Medición.</b> Dilución de helio: C₁V₁ = C₂(V₁ + CRF). Pletismografía corporal: ley de Boyle, primero para la cabina (ΔV) y después para el pulmón: CRF = P₄ΔV/(P₃ − P₄). Lavado de N₂ en múltiples respiraciones: hasta que el N₂ espirado cae por debajo del 1%. En el atrapamiento aéreo, la dilución de helio y el lavado de N₂ infravaloran la CRF; la pletismografía mide todo el gas. [[K1 s. 52–55]]</li>
    <li><b>Termine con la CC.</b> CC = VR + volumen de cierre; las vías aéreas basales se cierran primero. La CC aumenta con la edad (alcanza la CRF a los 45 años en decúbito supino y a los 60 en bipedestación). Paciente de 65 años con abdomen agudo para ISR: CRF baja, CC alta; preoxigenación durante al menos 3 minutos, posición sentada a 45° y oxígeno nasal de alto flujo. [[K1 s. 55]]</li>
  </ol>
  <div class="cols" style="margin-top:16px">
    <div class="note"><b>Dibuje.</b> La guía recomienda empezar la respuesta con un diagrama [[S6 s. 11]]. Aquí el dibujo más eficaz es el espirograma: eje vertical, volumen pulmonar (L); eje horizontal, tiempo; respiraciones tranquilas, inspiración máxima y espiración máxima. Marque los volúmenes y las capacidades con sus cifras, sombree el VR y escriba «el espirómetro no lo ve». Si preguntan por un paciente anciano, añada en el mismo gráfico la CC con una línea discontinua por encima de la CRF.</div>
    <div class="note plain"><b>Posibles preguntas adicionales.</b> ¿Por qué no se puede medir el VR con espirometría? ¿Por qué la dilución de helio y la pletismografía dan resultados distintos en un paciente con EPOC? ¿Por qué en la pletismografía la presión en la boca refleja la presión alveolar? ¿Por qué la anestesia reduce la CRF? ¿Por qué disminuye el volumen pulmonar en la apnea? ¿Por qué es importante la capacidad de cierre en el paciente anciano? ¿Cuáles son los límites de la ventilación protectora pulmonar? Todas las respuestas están en las secciones anteriores. [[K1 s. 50–55]]</div>
  </div>
</section>

<section class="wrap blk ders-sec" id="d12-ozet">
  <h2>Resumen</h2>
  <ul class="ozet">
    <li>El volumen se mide directamente; la capacidad es la suma de dos o más volúmenes. Varón de 70 kg en bipedestación: VT 500, VRI 2500, VRE 1500, VR 1500 mL; CRF 3000, CI 3000, CV 4500, CPT 6000 mL. [[K1 s. 50]]</li>
    <li>VT normal ≈ 7 mL/kg. Ventilación protectora pulmonar: VT 6 mL/kg (convencional, 12 mL/kg), Ppico &lt; 35 y Pmeseta &lt; 30 cmH₂O, hipercapnia permisiva si es necesario; el VT bajo reduce la mortalidad en el SDRA. [[K1 s. 51]]</li>
    <li>La CRF es el volumen en el que el retroceso elástico hacia dentro y la expansión de la pared torácica hacia fuera son iguales: amortiguador de O₂, evita el colapso alveolar, distensibilidad máxima y RVP mínima; es la reserva de O₂ en la apnea. [[K1 s. 51]]</li>
    <li>Reducen la CRF: decúbito supino (1000 mL), aumento de la presión intraabdominal, anestesia (con ventilación espontánea o controlada), edad temprana, enfermedad pulmonar. La aumentan: PEEP, enfisema, edad avanzada, asma. [[K1 s. 51–52]]</li>
    <li>En el adulto en decúbito supino (CRF ≈ 2000 mL, VO₂ 250 mL/min), el O₂ del pulmón se agota en algo más de 1 minuto respirando aire; con 3 minutos de O₂ al 100% la reserva es ≈ 1800 mL y proporciona unos 8 minutos. Como el CR es 0,8, el volumen pulmonar disminuye en la apnea; entra más O₂ por la vía aérea abierta. [[K1 s. 52]]</li>
    <li>El espirómetro no puede medir el VR y, por tanto, tampoco la CRF ni la CPT. La dilución de helio (C₁V₁ = C₂(V₁ + CRF)) y el lavado de N₂ en múltiples respiraciones infravaloran la CRF en el atrapamiento aéreo; la pletismografía corporal (Boyle: CRF = P₄ΔV/(P₃ − P₄)) mide también el gas atrapado. [[K1 s. 52–54]]</li>
    <li>El lavado de N₂ termina cuando el N₂ espirado cae por debajo del 1%; CRF = volumen de N₂ recogido ÷ ([N₂]i − [N₂]f) (la ecuación del libro está impresa con error; Nota del Atlas). [[K1 s. 54–55]]</li>
    <li>CC = VR + volumen de cierre; las vías aéreas basales se cierran primero. La CC aumenta con la edad y alcanza la CRF a los 45 años en decúbito supino y a los 60 en bipedestación; en el recién nacido la CC supera la CRF porque la CRF es baja. En el paciente de 65 años con abdomen agudo, antes de la ISR: al menos 3 minutos de preoxigenación, posición sentada a 45° y oxígeno nasal de alto flujo. [[K1 s. 55]]</li>
  </ul>
  <div data-viz="tamam" data-bolum="12"></div>
  <nav class="ders-gec" aria-label="Entre capítulos">
    <a href="#/dersler/fizyoloji/11">← Capítulo 11 · Ventilación y espacio muerto</a>
    <a href="#/dersler/fizyoloji/13">Siguiente: Capítulo 13 · Espirometría →</a>
  </nav>
</section>`,
};
