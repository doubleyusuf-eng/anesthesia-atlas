VERI.sorular = VERI.sorular || {};
(function () {
  'use strict';

  const K8 = (s) => `[[K8 C1 s. ${s}]]`;
  const sekil = (id, baslik, cap, alt = '') =>
    `<div class="viz"><div class="viz-head"><h3>${baslik}</h3></div><div data-viz="kl35a_${id}"></div><p class="viz-cap" aria-live="polite">${cap}</p>${alt ? `<p class="viz-foot">${alt}</p>` : ''}</div>`;
  const tablo = (bas, satirlar) =>
    `<div class="tbl-wrap"><table class="tbl"><thead><tr>${bas.map((b) => `<th>${b}</th>`).join('')}</tr></thead><tbody>${satirlar.map((s) => `<tr>${s.map((h) => `<td>${h}</td>`).join('')}</tr>`).join('')}</tbody></table></div>`;

  const NAV = [
    ['endikasyon', '¿ETE en quién?'],
    ['goruntu', 'Vistas de ETE'],
    ['tte', 'ETT y FoCUS'],
    ['solv', 'Evaluación visual del VI'],
    ['sagv', 'Ventrículo derecho'],
    ['yetersizlik', 'Válvula y regurgitación'],
    ['ef', 'FE y sístole'],
    ['diyastol', 'Diástole'],
    ['debi', 'Volumen sistólico'],
    ['darlik', 'Estenosis, gradiente'],
    ['basinc', 'Presiones de las cámaras'],
    ['p1', 'Part I'],
    ['p2', 'Part II'],
    ['ozet', 'Resumen']
  ];

  SAYFALAR['dersler/klinik/35a'] = {
    grup: 'dersler',
    eyebrow: 'Anestesia clínica · Capítulo 35 · Lección 35a · suplemento de Miller',
    baslik: 'Indicaciones de la ETE perioperatoria, mediciones cuantitativas ventriculares y valvulares y ventanas de la ecografía cardiaca focalizada (ETT / FoCUS)',
    lede: `Una imagen se convierte en una medida cuando se plantea la pregunta correcta: ¿a qué paciente se le hace ETE?, ¿qué ventana usar en la pared torácica?, ¿cuántos mmHg corresponden a la velocidad de la pantalla? Esta lección recorre el camino de la indicación al número. ${K8('1242–1254')}`,
    html: `
<nav class="wrap ders-nav" aria-label="En esta lección">${NAV.map(([id, ad], i) => `<button type="button" data-scroll="kl35a-${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="kl35a-endikasyon">
  <h2>¿A quién se le hace ETE y en quién no se avanza la sonda?</h2>
  <p class="intro">Si no hay contraindicación, se recomienda la ecocardiografía transesofágica (ETE) en la cirugía cardiaca abierta del adulto. ${K8(1242)} En la cirugía no cardiaca, la inestabilidad circulatoria persistente, inexplicada y con riesgo vital es indicación de ETE. ${K8(1242)}</p>
  ${sekil('yol', '¿Qué hay en el trayecto de la sonda?', `Elija un hallazgo: ¿en qué punto del trayecto se encuentra? ¿Es una contraindicación absoluta o relativa? ${K8(1242)}`, `Trayecto esquemático. Grupos de contraindicaciones: ${K8(1242)}`)}
  ${tablo(['Contexto', 'Recomendación ASA/SCA'], [
    ['Toda cirugía cardiaca abierta y de aorta torácica en el adulto', `Si no hay contraindicación, <b>debe usarse</b> ${K8(1242)}`],
    ['Cirugía de revascularización coronaria con injerto', `Para confirmar el diagnóstico, detectar patología, orientar el plan anestésico o quirúrgico y evaluar la cirugía, <b>debe considerarse</b> ${K8(1242)}`],
    ['Niño pequeño que se somete a cirugía cardiaca', `Por los riesgos propios de este grupo, <b>decisión individual en cada caso</b> ${K8(1242)}`],
    ['Procedimiento intracardiaco con catéter', `<b>Puede usarse</b> ${K8(1242)}`],
    ['Cirugía no cardiaca', `Está <b>indicada</b> en la inestabilidad hemodinámica persistente, inexplicada y con riesgo vital. Si la cirugía o la enfermedad conocida o sospechada del paciente conlleva un riesgo hemodinámico, pulmonar o neurológico grave, <b>puede usarse</b> ${K8(1242)}`],
    ['Cuidados intensivos', `Si el diagnóstico no puede establecerse con otros métodos y el resultado cambiará el tratamiento, <b>se recomienda</b> ${K8(1242)}`]
  ])}
  <p>La primera guía ASA/SCA se publicó en 1996 y las indicaciones se actualizaron en 2010. Las guías europeas ofrecen recomendaciones similares; las de la AHA/ACC son más limitadas en determinadas indicaciones intraoperatorias. ${K8(1242)}</p>
  <p>La formación tiene dos niveles: básico y avanzado. La guía de formación de 2002 de la ASE/SCA abarca la ETE, la exploración epicárdica y la epiaórtica, pero no la ETT; definió las habilidades necesarias y el número mínimo de exploraciones. Las sociedades de cuidados intensivos también distinguen un nivel básico y otro avanzado, y recomiendan, con base en la evidencia, la ETE y la ETT a pie de cama en el paciente crítico. ${K8(1242)}</p>

  <h3>Contraindicaciones</h3>
  <p>La ETE es relativamente poco invasiva. La colocación y el movimiento de la sonda pueden causar complicaciones. Ante enfermedad esofágica o gástrica, valore juntos el beneficio y el riesgo. ${K8(1242)}</p>
  ${tablo(['Absoluta', 'Relativa'], [
    [`Divertículo, laceración, estenosis y tumor del esófago ${K8(1242)}`, `Antecedente de disfagia, radioterapia de cuello y tórax, cirugía digestiva alta ${K8(1242)}`],
    [`Hemorragia digestiva alta activa ${K8(1242)}`, `Hemorragia digestiva alta reciente ${K8(1242)}`],
    [`Antecedente de esofaguectomía ${K8(1242)}`, `Úlcera péptica activa, esofagitis; varices esofágicas; esófago de Barrett; hernia de hiato sintomática ${K8(1242)}`],
    [`Víscera perforada ${K8(1242)}`, `Limitación de la movilidad cervical (inestabilidad atlantoaxoidea, artritis cervical grave); coagulopatía o trombocitopenia ${K8(1242)}`]
  ])}
  <h3>¿Con qué frecuencia hay complicaciones?</h3>
  <ul>
    <li><b>Revisión.</b> En el adulto, tasa global de complicaciones del 0,18–2,8% y complicaciones mayores del 0,2–1,2%. ${K8(1242)}</li>
    <li><b>Serie retrospectiva de cirugía cardiaca de 2017.</b> En 111 de 7948 pacientes (1,4%), complicación probablemente atribuible a la ETE; disfagia significativa en el 0,3% y complicación esofágica o gástrica en el 0,9%. ${K8(1243)}</li>
    <li><b>Factores de riesgo independientes.</b> Edad, índice de masa corporal, antecedente de ictus, intervenciones distintas del baipás coronario aislado, duración de la circulación extracorpórea (CEC) y regreso al quirófano por cualquier causa. ${K8(1243)}</li>
  </ul>
</section>

<section class="wrap blk ders-sec" id="kl35a-goruntu">
  <h2>Exploración básica en once vistas</h2>
  <p class="intro">La ETE perioperatoria básica es una herramienta de monitorización que busca si una alteración circulatoria o respiratoria es de origen cardiaco, y consta de 11 vistas. ${K8(1243)}</p>
  ${sekil('onbir', '¿Dónde está la sonda y a cuántos grados?', `Pase a la vista siguiente: el nivel de la sonda, el ángulo del haz y el corte en pantalla cambian a la vez. ${K8('1243–1244')}`, `Los cortes son esquemáticos; nivel, ángulo y maniobras ${K8(1244)}`)}
  <p>La sonda se avanza, se retira y se gira a derecha o izquierda. El botón grande del mango controla la anteflexión–retroflexión; el pequeño, la flexión a derecha–izquierda. El plano de imagen gira en el intervalo de 0–180°. ${K8(1243)} Hay cuatro niveles: esófago superior (UE), esófago medio (ME), transgástrico (TG) y transgástrico profundo (DTG). ${K8(1243)} Detalle de la punta de la sonda: <a href="#/dersler/klinik/04b">Lección 04b</a>.</p>
  ${tablo(['Vista básica (orden recomendado)', 'Ángulo', 'Estructuras principales'], [
    ['1. ME cuatro cámaras (ME 4C)', '0–10°', `Dos aurículas, dos ventrículos, septos, válvulas mitral (A3A2–P2P1) y tricúspide ${K8(1244)}`],
    ['2. ME dos cámaras (ME 2C)', '80–100°', `Aurícula izquierda y su orejuela, seno coronario, ventrículo izquierdo, válvula mitral (P3–A3A2A1) ${K8(1244)}`],
    ['3. ME eje largo (ME LAX)', '120–140°', `Aurícula izquierda, ventrículo izquierdo, TSVI, TSVD, válvulas mitral (P2–A2) y aórtica, aorta ascendente proximal ${K8(1244)}`],
    ['4. Aorta ascendente, eje largo', '90–110°', `Aorta ascendente media, arteria pulmonar derecha ${K8(1244)}`],
    ['5. Aorta ascendente, eje corto', '0–30°', `Aorta ascendente, arteria pulmonar principal y su bifurcación, vena cava superior ${K8(1244)}`],
    ['6. ME válvula aórtica, eje corto', '25–45°', `Válvula aórtica, aurículas, parte superior del septo interauricular, TSVD, válvula pulmonar ${K8(1244)}`],
    ['7. ME entrada–salida del ventrículo derecho', '50–70°', `Válvula tricúspide, TSVD, válvula pulmonar, válvula aórtica, aurículas ${K8(1244)}`],
    ['8. ME bicava', '90–110°', `Las dos venas cavas, aurícula derecha y su orejuela, septo interauricular, aurícula izquierda ${K8(1244)}`],
    ['9. TG eje corto a nivel mediopapilar', '0–20°', `Nivel medio de ambos ventrículos, músculos papilares ${K8(1244)}`],
    ['10. Aorta descendente, eje corto', '0–10°', `Aorta descendente, tórax izquierdo, venas ácigos–hemiácigos, arterias intercostales ${K8(1244)}`],
    ['11. Aorta descendente, eje largo', '90–100°', `Aorta descendente, tórax izquierdo ${K8(1244)}`]
  ])}
  <h3>Exploración completa: 28 vistas</h3>
  <p>VI y VD designan el ventrículo izquierdo y el derecho; AI y AD, la aurícula izquierda y la derecha. TSVI y TSVD son los tractos de salida de los ventrículos izquierdo y derecho, respectivamente. ${K8(1244)}</p>
  <p>El médico con formación adecuada añade 17 vistas más a estas 11. Un orden sistemático evita pasar por alto un hallazgo importante; aun así, por la anatomía y la limitación de tiempo durante la operación, puede que no se obtengan todas las vistas en cada paciente. ${K8(1243)}</p>
  ${tablo(['Nivel', 'Vistas añadidas y sus ángulos'], [
    ['Esófago medio', `Cinco cámaras 0–10° · comisural mitral 50–70° · válvula aórtica eje largo 120–140° · bicava (tricúspide) modificada 50–70° · orejuela izquierda 90–110° ${K8(1244)}`],
    ['Esófago superior', `Vena pulmonar derecha 0–30° (el nombre es ME) · venas pulmonares derecha e izquierda 90–110° · cayado aórtico eje largo 0–10° · cayado aórtico eje corto 70–90° ${K8(1244)}`],
    ['Transgástrico', `Eje corto basal, eje corto apical, ventrículo derecho basal, entrada–salida del ventrículo derecho y cinco cámaras TG profundo 0–20° · dos cámaras y entrada del ventrículo derecho 90–110° · eje largo 120–140° ${K8(1244)}`]
  ])}
  <h3>Dónde no basta la ETE: sonda epicárdica y epiaórtica</h3>
  <p>Si la ETE está contraindicada o se necesita ver mejor la cara anterior del corazón, la ecocardiografía epicárdica es una opción. ${K8(1243)} La ecografía epiaórtica, por su parte, muestra las porciones de la aorta ascendente y del cayado que la ETE no alcanza. Detecta el ateroma de la aorta ascendente mejor que la ETE y que la palpación manual. Puede cambiar la estrategia quirúrgica, pero los datos sobre si mejora el resultado son heterogéneos y limitados. ${K8('1243–1245')}</p>
</section>

<section class="wrap blk ders-sec" id="kl35a-tte">
  <h2>Mirada desde la pared torácica: ventanas de ETT y FoCUS</h2>
  <p class="intro">La mayoría de los protocolos de ecografía cardiaca focalizada (FoCUS) buscan una respuesta «sí» o «no» a una pregunta clínica concreta con cinco vistas obtenidas desde tres ventanas. ${K8('1245–1246')}</p>
  ${sekil('pencere', 'Coloque la sonda y vea el corte', `Elija una de las cinco vistas: la sonda se desplaza por la pared torácica y se ven enfrente el corte y su equivalente en la ETE. ${K8('1246–1247')}`, `Los cortes son esquemáticos. Localización de las ventanas ${K8(1246)}`)}
  <p>En la ecocardiografía transtorácica (ETT), tres elementos definen una vista: la ventana, el plano de imagen y las estructuras visibles. Si es posible, el paciente coloca la mano izquierda detrás de la cabeza y se gira hacia la izquierda. Las ventanas principales son paraesternal, apical, subcostal y supraesternal. La sonda se desliza, se inclina, se angula y se rota. ${K8(1245)}</p>
  ${tablo(['Vista', '¿Dónde está la sonda?', '¿Qué se ve y para qué sirve?'], [
    ['Paraesternal eje largo (PLAX)', `A la izquierda del esternón, 3.º–5.º espacio intercostal ${K8(1246)}`, `TSVD, ventrículo izquierdo, válvulas mitral y aórtica, aurícula izquierda, aorta descendente. Equivalente en ETE: ME LAX ${K8(1246)}`],
    ['Paraesternal eje corto (PSAX)', `La misma ventana ${K8(1246)}`, `Ventrículo derecho, septo, ventrículo izquierdo. Equivalente en ETE: TG eje corto a nivel mediopapilar ${K8(1246)}`],
    ['Apical cuatro cámaras (A4C)', `Cerca del punto de máximo impulso, por lo general en el 5.º espacio intercostal ${K8(1246)}`, `Cuatro cámaras. Equivalente en ETE: ME 4C ${K8(1247)}`],
    ['Subcostal cuatro cámaras (S4C)', `Justo debajo del apéndice xifoides, en la línea media o algo a la derecha ${K8(1246)}`, `Cuatro cámaras. Útil en la parada cardiaca porque puede obtenerse sin interrumpir las compresiones torácicas ${K8(1247)}`],
    ['Subcostal vena cava inferior (SIVC)', `La misma ventana ${K8(1246)}`, `Diámetro y colapsabilidad de la VCI; estimación de la presión de la aurícula derecha en respiración espontánea ${K8(1247)}`]
  ])}
  <p><b>No lea la pantalla al revés.</b> Las estructuras cercanas a la sonda aparecen arriba. En la ETT paraesternal son las estructuras anteriores; en la ETE desde el esófago medio, las posteriores. ${K8(1246)}</p>
  <div class="note plain"><b>Nota del Atlas.</b> El libro describe la ventana apical en la línea axilar media. ${K8(1246)} El punto de máximo impulso normalmente está cerca de la línea medioclavicular.</div>
  <h3>¿FoCUS o ETT limitada?</h3>
  ${tablo(['', 'FoCUS', 'ETT limitada'], [
    ['Objetivo', `Complementa la exploración física; pregunta concreta en un contexto concreto ${K8(1245)}`, `Su alcance es amplio; interpreta hallazgos normales, patológicos e incidentales ${K8(1245)}`],
    ['Respuesta', `Hay alteración o no; cualitativa o semicuantitativa ${K8(1245)}`, `Pueden usarse técnicas cuantitativas ${K8(1245)}`],
    ['Usuario', `Por lo general el clínico que atiende al paciente, a pie de cama ${K8(1245)}`, `Requiere formación avanzada y experiencia ${K8(1245)}`],
    ['Vista', `En la mayoría de los protocolos, cinco vistas principales; suele añadirse la ecografía pulmonar ${K8(1245)}`, `Menos que una exploración completa ${K8(1245)}`]
  ])}
  <p>Además, la FoCUS se orienta a un objetivo y un problema concretos, es una exploración simplificada, tiene en cuenta la urgencia y puede repetirse. ${K8(1245)} Si encuentra una alteración, hace falta una ecocardiografía completa. Si no la encuentra pero persiste la sospecha clínica, también se solicita la exploración completa. ${K8(1245)}</p>
  <p>Pocos anestesiólogos tienen la formación para realizar o interpretar formalmente una ETT completa. Esta exploración añade: PLAX de entrada y salida del ventrículo derecho; PSAX a nivel apical, mitral (basal) y aórtico; apical centrada en el ventrículo derecho, apical de cinco (A5C), dos (A2C) y tres (A3C) cámaras; eje largo de la escotadura supraesternal. ${K8(1245)}</p>
</section>

<section class="wrap blk ders-sec" id="kl35a-solv">
  <h2>Evaluación visual del ventrículo izquierdo</h2>
  <p class="intro">En el ventrículo izquierdo normal, todas las paredes se engrosan de forma simétrica y enérgica en la sístole; lo que se busca es el segmento donde se pierde esa simetría. ${K8(1245)}</p>
  ${sekil('segment', 'La pared no se engrosa: ¿qué arteria?', `Elija la vista y el tipo de movimiento, y toque un segmento: se muestran el nombre de la pared y la arteria que la irriga. ${K8('1245–1248')}`, `Distribución típica; los límites de los territorios coronarios varían de una persona a otra. ${K8(1248)}`)}
  <p>La estimación visual de la fracción de eyección (FE) del ventrículo izquierdo por ETT concuerda bien con los métodos cuantitativos. La interpretación de la ETE en tiempo real durante la operación también da una estimación cercana a la medición diferida. ${K8(1245)}</p>
  ${tablo(['ETE para la función global', 'Equivalente en ETT', 'Paredes visibles en la ETE'], [
    ['TG SAX', 'PSAX', `Inferior, inferolateral, anterolateral, anterior, anteroseptal, inferoseptal ${K8('1245–1247')}`],
    ['ME 4C', 'A4C', `Inferoseptal, anterolateral ${K8('1245–1248')}`],
    ['ME 2C', 'A2C', `Inferior, anterior ${K8('1245–1248')}`],
    ['ME LAX', 'PLAX', `Inferolateral, anteroseptal ${K8('1245–1248')}`]
  ])}
  <p>La TG SAX muestra de una vez el territorio de las tres arterias coronarias, por lo que es útil para buscar isquemia nueva. No muestra los segmentos basales ni apicales; por eso también se obtienen las vistas ME o TG LAX. ${K8(1247)}</p>
  <h3>17 segmentos</h3>
  <ul>
    <li><b>6 basales:</b> del anillo mitral a los extremos de los músculos papilares. ${K8(1245)}</li>
    <li><b>6 medios:</b> de los extremos de los músculos papilares a su base. ${K8(1245)}</li>
    <li><b>4 apicales:</b> de la base del músculo papilar al vértice. ${K8(1245)}</li>
    <li><b>1 casquete apical:</b> en la ETE se ve acortado, por lo que es difícil de identificar. ${K8(1245)}</li>
  </ul>
  ${tablo(['Arteria', 'Siempre o típicamente', 'Aporte variable'], [
    ['DA', `Segmentos anterior y anteroseptal, vértice ${K8(1245)}`, `Inferoseptal medio, anterolateral ${K8('1245–1246')}`],
    ['CD', `Ventrículo derecho; inferior basal, inferoseptal basal, inferior medio ${K8(1245)}`, `Inferoseptal medio, inferolateral ${K8('1245–1246')}`],
    ['Circunfleja', `Segmentos laterales ${K8(1245)}`, `Puede compartir el segmento anterolateral con la DA y el inferolateral con la CD ${K8('1245–1246')}`]
  ])}
  <p>Cada segmento se clasifica como normal/hipercinético, hipocinético (engrosamiento reducido), acinético (muy escaso o nulo) o discinético (adelgazamiento, abombamiento, aneurisma). La ecocardiografía es más sensible que el ECG a los cambios isquémicos. ${K8(1246)}</p>
  <p><b>Factores de confusión.</b> El movimiento de traslación del corazón, la tracción que ejerce el tejido adyacente sobre el segmento, el retraso de conducción o la asincronía debida a la estimulación con marcapasos. ${K8(1245)}</p>
</section>

<section class="wrap blk ders-sec" id="kl35a-sagv">
  <h2>Ventrículo derecho: el septo indica la carga; el anillo, la contracción</h2>
  <p class="intro">La geometría del ventrículo derecho es compleja; en ME 4C o A4C debe verse con cerca de dos tercios del tamaño del izquierdo y, típicamente, no debe llegar al vértice del ventrículo izquierdo. ${K8('1246–1247')}</p>
  ${sekil('septum', '¿Cuándo aparece la letra D?', `Elija normal, sobrecarga de volumen o de presión y siga el ciclo: ¿en qué fase se aplana el septo? ${K8(1247)}`, `El corte de eje corto es esquemático. ${K8(1247)}`)}
  <ul>
    <li><b>Normal.</b> El septo se curva hacia el ventrículo derecho y la cavidad del ventrículo izquierdo es circular en el eje corto. ${K8(1247)}</li>
    <li><b>Sobrecarga de volumen.</b> El septo se aplana y la cavidad adopta forma de D sobre todo en la diástole media–tardía. ${K8(1247)}</li>
    <li><b>Sobrecarga de presión.</b> El desplazamiento hacia la izquierda y el aplanamiento persisten durante todo el ciclo y son más marcados al final de la sístole. ${K8(1247)}</li>
    <li><b>Hipertrofia.</b> Sugiere hipertensión pulmonar crónica o miocardiopatía. ${K8(1247)}</li>
  </ul>
  ${sekil('tapse', 'Excursión sistólica del plano del anillo tricuspídeo (TAPSE)', `Cambie con el control deslizante el recorrido sistólico del anillo: se leen juntos el trazo en modo M y el umbral de 17 mm. ${K8(1251)}`, `El trazo y el efecto del cursor oblicuo son esquemáticos. Umbral ${K8(1251)}`)}
  ${tablo(['Medición', 'Anormal', '¿Cómo y con qué límite?'], [
    ['FAC', `&lt; 35% ${K8(1251)}`, `(Área telediastólica − área telesistólica) / área telediastólica × 100. El endocardio se traza en la pared libre desde el anillo hasta el vértice y, en el septo, desde el vértice hasta el anillo; las trabéculas quedan fuera ${K8(1250)}`],
    ['TAPSE', `&lt; 17 mm ${K8(1251)}`, `En A4C, el cursor de modo M se mantiene paralelo al movimiento del anillo tricúspide ${K8(1251)}`],
    ['s′ del anillo (Doppler tisular, DTI)', `&lt; 9,5 cm/s ${K8(1251)}`, `Como la TAPSE, indica la función longitudinal; puede disminuir tras la cirugía cardiaca ${K8(1251)}`],
    ['IPM', `Con DP &gt; 0,43; con DTI &gt; 0,54 ${K8(1251)}`, `Índice de rendimiento miocárdico ${K8(1251)}`],
    ['FE 3D', `Por lo general &lt; 45% ${K8(1251)}`, `Se recomienda si hay experiencia. La FE 2D requiere suposiciones geométricas y las guías no la recomiendan ${K8(1251)}`],
    ['Deformación y velocidad de deformación', `El valor de referencia es específico del equipo ${K8(1251)}`, `Su valor pronóstico está en estudio y aún no se usan de forma rutinaria ${K8(1251)}`]
  ])}
  <div class="note plain"><b>Nota del Atlas.</b> En la fórmula impresa del cambio fraccional de área (FAC) del VD en el libro, el denominador es «VTDVD». ${K8(1250)} El cambio fraccional de área es un cociente de áreas; el denominador correcto es el área telediastólica (ATDVD).</div>
  <p><b>La TAPSE es difícil de medir con ETE.</b> Es difícil mantener el cursor paralelo al movimiento del anillo; la medición en ME 4C se correlaciona mal con la ETT. En ME 4C y en cuatro cámaras DTG (0°), el modo M anatómico concuerda con la ETT. El seguimiento de marcas acústicas también muestra buena correlación; su utilidad perioperatoria está en estudio. ${K8(1251)}</p>
  <p>Tras la cirugía cardiaca la TAPSE puede disminuir. Se discute si esto refleja una pérdida real de función o el cambio de geometría por la pericardiotomía. ${K8(1251)}</p>
</section>

<section class="wrap blk ders-sec" id="kl35a-yetersizlik">
  <h2>Mirar la válvula y graduar la regurgitación</h2>
  <p class="intro">Primero mire los velos y después active el color: el área visible del chorro por sí sola no indica de forma fiable la gravedad de la insuficiencia. ${K8('1247–1249')}</p>
  ${sekil('jet', 'Las tres partes de un chorro de regurgitación', `Seleccione una parte del chorro y cambie su dirección de central a excéntrica. ${K8('1247–1249')}`, `Esquema de insuficiencia mitral; los colores son representativos. ${K8(1249)}`)}
  <p>La válvula se explora en varios planos: movimiento de los velos, engrosamiento, calcificación, vegetación o masa. El defecto de coaptación y la dilatación del anillo muestran la causa de la insuficiencia; la imagen 3D precisa la localización de la alteración. ${K8(1247)} Si observa solapamiento de colores o turbulencia en el flujo anterógrado, busque una estenosis. ${K8(1247)} Los velos aórticos engrosados y con apertura limitada también requieren una medición cuantitativa de la estenosis. ${K8(1248)}</p>
  <ul>
    <li><b>Convergencia de flujo.</b> La sangre se acelera al acercarse al orificio y forma superficies hemisféricas de área decreciente. Da información cualitativa sobre la gravedad; su radio entra en el cálculo del área de superficie de isovelocidad proximal (PISA). ${K8('1247–1249')} ${K8(1252)}</li>
    <li><b>Vena contracta.</b> Es la parte más estrecha del chorro, en el orificio o justo después. Su anchura es semicuantitativa y el umbral varía según la válvula. ${K8(1249)} ${K8(1252)}</li>
    <li><b>Área del chorro.</b> Sugiere el mecanismo: el chorro excéntrico suele deberse a una alteración estructural; el central puede ser secundario. Su tamaño depende de factores técnicos y hemodinámicos, y su estimación visual no permite graduar la insuficiencia de forma fiable. ${K8(1249)}</li>
  </ul>
  <p>La dilatación de la aurícula y del ventrículo sugiere que la insuficiencia grave es crónica; en una regurgitación crónica grave no es habitual que el tamaño de las cavidades sea normal. La intensidad y la forma del registro de Doppler continuo (DC) también aportan información. ${K8(1249)}</p>
  <h3>Hallazgos de flujo propios de la insuficiencia grave</h3>
  <p>Con Doppler pulsado (DP) se valoran de forma semicuantitativa los patrones de flujo. ${K8(1252)}</p>
  ${tablo(['Válvula', 'Hallazgo'], [
    ['Mitral', `Inversión del flujo sistólico en la vena pulmonar ${K8(1252)}`],
    ['Tricúspide', `Inversión del flujo sistólico en la vena hepática ${K8(1252)}`],
    ['Aórtica', `Flujo inverso holodiastólico que persiste por encima de 20 cm/s en la aorta descendente ${K8(1252)}`]
  ])}
  <p>En una nota al pie de la página se menciona la condición de que no haya fibrilación auricular, disociación auriculoventricular ni estimulación de marcapasos con conducción ventriculoauricular. No se indica a qué hallazgo corresponde. ${K8(1252)}</p>
  <p>Los métodos cuantitativos dan el volumen regurgitante, la fracción regurgitante y el área del orificio regurgitante efectivo (AORE). Se emplean los métodos del volumen sistólico, del volumen ventricular y del método PISA. Con 3D puede medirse el área de la vena contracta; esto puede ser una ventaja en chorros múltiples o en orificios no circulares. ${K8(1252)}</p>
  <div class="note"><b>La anestesia puede hacer parecer leve la regurgitación.</b> La anestesia general reduce la precarga, la poscarga y la contractilidad, y suele hacer que la insuficiencia mitral parezca más leve de lo que es. Elevar la poscarga con fármacos puede dar una medida más representativa, pero también puede exagerar claramente la gravedad. ${K8(1249)} Mecanismo y tratamiento: <a href="#/dersler/klinik/03e">Lección 03e</a>.</div>
</section>

<section class="wrap blk ders-sec" id="kl35a-ef">
  <h2>Fracción de eyección y otros números de la sístole</h2>
  <p class="intro">La mayoría de los índices sistólicos plantean la misma pregunta: ¿qué porcentaje de la medida telediastólica se pierde en la sístole? ${K8(1249)}</p>
  ${sekil('ef', 'De la pila de discos a la FE', `Cambie los volúmenes telediastólico y telesistólico: la suma de los discos, la FE y su grado cambian a la vez. ${K8(1249)}`, `La forma del ventrículo es esquemática; fórmula y límites de los grados ${K8(1249)}`)}
  <p>VTD es el volumen telediastólico y VTS el telesistólico. ${K8(1249)} Si el cambio relativo se mide con la longitud se obtiene el acortamiento fraccional; con el área, el cambio fraccional de área (FAC); con el volumen, la FE: <b>FE = (VTD − VTS) / VTD</b>. El acortamiento y el cambio fraccional de área tienen una utilidad limitada en las alteraciones segmentarias de la motilidad. ${K8(1249)}</p>
  <p>En 2D, el método recomendado es el de discos biplano (Simpson modificado): se traza el endocardio en dos vistas perpendiculares y la cavidad se considera una pila de discos elípticos. La medición 3D es más exacta que la 2D. ${K8(1249)} En la Figura 37.16, el software sigue en los demás fotogramas los bordes dibujados a mano en la telediástole y la telesístole. Los volúmenes son 88,6 y 63,7 mL, el volumen sistólico 24,9 mL y la FE 28,1%. ${K8(1250)}</p>
  ${tablo(['', 'Hombre', 'Mujer'], [
    ['FE normal', '52–72%', `54–74% ${K8(1249)}`],
    ['Alteración leve', '41–51%', `41–53% ${K8(1249)}`],
    ['Alteración moderada', '30–40%', `30–40% ${K8(1249)}`],
    ['Alteración grave', '&lt; 30%', `&lt; 30% ${K8(1249)}`],
    ['Límite superior de VTD', '74 mL/m²', `61 mL/m² ${K8(1249)}`],
    ['Límite superior de VTS', '31 mL/m²', `24 mL/m² ${K8(1249)}`]
  ])}
  <div class="note"><b>La FE engaña en dos situaciones.</b> La mayoría de los índices dependen de la carga; durante la operación se lee la medición seriada en su contexto, no un único número. En la insuficiencia valvular importante, en cambio, la contractilidad está reducida y la FE puede seguir normal aunque el GC sea bajo. ${K8(1249)}</div>
  <h3>Medidas distintas de la FE</h3>
  <ul>
    <li><b>s′ del anillo mitral.</b> La velocidad sistólica del miocardio hacia el vértice se mide con Doppler tisular pulsado y se correlaciona con la FE. El rango normal varía según el sexo, la edad y el lugar de medición. ${K8(1249)}</li>
    <li><b>IPM.</b> (Tiempo de contracción + relajación isovolumétricas) / tiempo de eyección. Evalúa conjuntamente la sístole y la diástole, tiene valor pronóstico y no se utiliza de forma rutinaria en el perioperatorio. ${K8(1249)}</li>
    <li><b>dP/dt.</b> Se obtiene del registro de DC de la insuficiencia mitral. Lo normal es &gt; 1200 mmHg/s; &lt; 800 mmHg/s es compatible con una alteración grave. ${K8(1249)}</li>
    <li><b>Deformación longitudinal global.</b> Puede mostrar la alteración sistólica antes de que baje la FE. Aunque varía según el equipo, en la función sistólica normal se espera aproximadamente −20% o un valor más negativo. ${K8(1249)} En el mapa de 17 segmentos obtenido con seguimiento de marcas acústicas, el valor global puede ser normal aunque la deformación esté reducida en algunos segmentos (en el ejemplo −20,8%). ${K8(1250)}</li>
  </ul>
</section>

<section class="wrap blk ders-sec" id="kl35a-diyastol">
  <h2>Diástole: E, A y e′ se leen juntas</h2>
  <p class="intro">La relajación determina el llenado temprano y la distensibilidad (compliancia) el tardío; a medida que avanza la enfermedad, la relación E:A primero baja, luego se corrige de forma engañosa y por último sube. ${K8(1251)}</p>
  ${sekil('diyastol', '¿Qué ocurre cuando E:A «se normaliza»?', `Elija la fase: el flujo mitral, la velocidad del anillo (e′) y la presión de la aurícula izquierda cambian a la vez. ${K8('1251–1252')}`, `En la ETE, E y A mitrales quedan por debajo de la línea de base. Las ondas y el indicador de presión son esquemáticos. ${K8('1250–1252')}`)}
  ${tablo(['Fase', 'Flujo mitral', '¿Qué ocurre?'], [
    ['Normal', `E:A &gt; 1 ${K8(1251)}`, `La mayor parte del llenado ocurre en la diástole temprana, por relajación y succión ${K8(1251)}`],
    ['Grado 1 · relajación alterada', `E &lt; A; tiempo de desaceleración prolongado ${K8(1251)}`, `El llenado temprano disminuye y la contracción auricular lo compensa ${K8(1251)}`],
    ['Grado 2 · pseudonormal', `E:A «normalizada» ${K8(1251)}`, `La distensibilidad disminuye, la presión telediastólica del ventrículo izquierdo (PTDVI) y la presión de la aurícula izquierda aumentan, y el llenado temprano crece ${K8(1251)}`],
    ['Grado 3 · restrictivo', `E:A &gt; 2; tiempo de desaceleración corto ${K8(1251)}`, `Las presiones son muy altas; las presiones del ventrículo izquierdo y de la aurícula izquierda se igualan rápidamente ${K8(1251)}`]
  ])}
  <p>En el flujo mitral, E indica el llenado temprano y A la contracción auricular. En el Doppler tisular, e′ y a′ son las velocidades diastólicas temprana y tardía del anillo. ${K8('1250–1251')} La graduación se apoya en el tiempo de relajación isovolumétrica, el tiempo de desaceleración, el flujo de la vena pulmonar y la velocidad de propagación. ${K8(1251)}</p>
  <h3>¿Por qué e′ es baja en el flujo pseudonormal?</h3>
  <p>e′ se ve menos afectada que E por las condiciones de carga y disminuye cuando la relajación se altera. Por eso ayuda a distinguir el patrón pseudonormal del normal. ${K8('1251–1252')}</p>
  <ul>
    <li><b>e′ lateral ≥ 10 cm/s:</b> descarta casi por completo la alteración diastólica; la constricción pericárdica es una excepción. ${K8(1252)}</li>
    <li><b>E:e′ medio &lt; 8:</b> la presión de llenado suele ser normal. <b>&gt; 14:</b> suele ser elevada. ${K8(1252)}</li>
    <li><b>Limitan la interpretación de e′:</b> estenosis mitral, calcificación marcada del anillo, prótesis o anillo mitral, bloqueo de rama izquierda, estimulación ventricular, insuficiencia mitral grave. ${K8(1252)}</li>
    <li><b>Dirección de la onda:</b> en la ETE, s′ es negativa y e′ y a′ son positivas; en la ETT, al revés. ${K8(1250)}</li>
  </ul>
  <p>El enfoque de la ASE que recoge el libro combina, si la FE está conservada, e′, el flujo mitral, el índice de volumen de la aurícula izquierda y la velocidad máxima del chorro de insuficiencia tricuspídea. Si la FE está reducida, la evaluación empieza por E:A. ${K8(1252)} Una aurícula izquierda dilatada indica una PTDVI elevada desde hace tiempo. Esta guía no puede generalizarse al periodo perioperatorio; además, la ETE no mide de forma fiable el tamaño de la aurícula izquierda. ${K8(1252)} Equivalente clínico en el anciano: <a href="#/dersler/klinik/20a">Lección 20a</a>.</p>
</section>

<section class="wrap blk ders-sec" id="kl35a-debi">
  <h2>Un diámetro, una velocidad: volumen sistólico y gasto cardiaco</h2>
  <p class="intro">Piense en la sangre que pasa por el tracto de salida en cada latido como un cilindro: su base es el área de sección transversal (AST) y su altura la integral velocidad–tiempo (VTI). ${K8('1252–1253')}</p>
  ${sekil('debi', 'Construya el cilindro de sangre', `Cambie el diámetro del TSVI, la VTI y la frecuencia cardiaca: el cilindro, el volumen sistólico y el GC se recalculan. ${K8(1253)}`, `Los valores iniciales proceden del libro. La envolvente Doppler es esquemática. ${K8(1253)}`)}
  <p>Para el volumen sistólico (VS): <b>VS = AST × VTI</b> y <b>gasto cardiaco (GC) = VS × FC</b>. La VTI es el área bajo la envolvente Doppler; da la distancia media que recorre una célula sanguínea en ese latido y también se llama «distancia sistólica». ${K8('1252–1253')}</p>
  ${tablo(['Paso', 'ETE', 'ETT', 'Ejemplo del libro'], [
    ['Diámetro del TSVI', 'ME válvula aórtica, eje largo', 'Paraesternal eje largo', `2,1 cm → 3,14 × (2,1/2)² = 3,46 cm² ${K8(1253)}`],
    ['VTI del TSVI (DP)', 'TG profundo, eje largo', 'A5C', `17,6 cm → VS ≈ 61 mL ${K8(1253)}`],
    ['Frecuencia cardiaca', '', '', `76/min → GC ≈ 4,6 L/min ${K8(1253)}`]
  ])}
  <p><b>¿Dónde se cometen errores?</b> Con la VTI constante, el volumen sistólico es proporcional al cuadrado del diámetro. El haz Doppler puede no estar bien alineado con el flujo. El diámetro y la velocidad pueden haberse medido en lugares anatómicos distintos; ambos deben tomarse en el mismo sitio. ${K8(1253)}</p>
  <p>La concordancia con la termodilución es discutida: algunos autores la consideran buena y otros sostienen que los dos métodos no son intercambiables. Hay más evidencia a favor de usar la ecocardiografía para seguir la <b>tendencia</b> del GC a lo largo del tiempo. ${K8(1253)}</p>
  <h3>Principio de continuidad</h3>
  <p>El volumen sistólico que pasa justo antes del orificio estrecho y a través de él es el mismo: <b>AST₁ × VTI₁ = AST₂ × VTI₂</b>. Se miden tres y se halla el cuarto. Así se calcula el área de una válvula estenótica, de una válvula protésica y de un orificio regurgitante. ${K8('1253–1254')} <a href="#/dersler/fizik/23">Física de los ultrasonidos</a> · <a href="#/dersler/fizik/05b">Efecto Doppler</a> · <a href="#/dersler/klinik/23a">Ecografía en los bloqueos nerviosos</a>.</p>
</section>

<section class="wrap blk ders-sec" id="kl35a-darlik">
  <h2>De la velocidad al gradiente: medir la estenosis aórtica</h2>
  <p class="intro">La ecocardiografía no mide la presión directamente; mide la velocidad y estima la diferencia de presión con la ecuación de Bernoulli. ${K8(1254)}</p>
  ${sekil('bernoulli', 'El gradiente aumenta con el cuadrado de la velocidad del chorro', `Cambie la velocidad en la válvula y antes de ella: la envolvente Doppler se profundiza y cambian el gradiente y el grado de estenosis. ${K8(1252)} ${K8(1254)}`, `La envolvente es esquemática; ecuación ${K8(1254)}, grados ${K8(1252)}`)}
  <p><b>ΔP = 4 (V₂² − V₁²)</b>. V₂ es la velocidad máxima en la válvula y V₁ la velocidad máxima justo antes de ella. V₁ suele ser muy pequeña y la ecuación queda <b>ΔP = 4V²</b>. Si V₁ supera 1,5 m/s, debe tenerse en cuenta. ${K8(1254)}</p>
  <p>En el ejemplo del libro, la velocidad máxima con Doppler continuo desde la vista TG profunda es 452 cm/s: gradiente máximo 82 y gradiente medio 53 mmHg, es decir, estenosis grave. El gradiente medio es el promedio de los gradientes instantáneos durante la sístole y se obtiene trazando la envolvente. ${K8(1254)}</p>
  ${tablo(['Estenosis aórtica', 'Leve', 'Moderada', 'Grave'], [
    ['Velocidad máxima (m/s)', '2,6–2,9', '3,0–4,0', `≥ 4,0 ${K8(1252)}`],
    ['Gradiente medio (mmHg)', '&lt; 20', '20–40', `≥ 40 ${K8(1252)}`],
    ['Área valvular (cm²)', '&gt; 1,5', '1,0–1,5', `&lt; 1,0 ${K8(1252)}`],
    ['Índice de área (cm²/m²)', '&gt; 0,85', '0,6–0,85', `&lt; 0,6 ${K8(1252)}`]
  ])}
  <p>En la tabla, los rangos moderado y grave se solapan en el límite. Por el signo ≥ de la columna grave, 4,0 m/s y 40 mmHg entran en el rango grave para el criterio correspondiente. ${K8(1252)}</p>
  <p>En un paciente de constitución pequeña, el área se indexa a la superficie corporal; un área pequeña en él puede ser solo una estenosis moderada. En superficies corporales muy grandes, la indexación es discutida. ${K8(1252)}</p>
  <h3>Si los números no coinciden</h3>
  <ul>
    <li><b>Ecocardiografía frente a cateterismo.</b> La ecocardiografía mide la diferencia máxima <em>instantánea</em>; el cateterismo, la diferencia entre las presiones máximas del ventrículo izquierdo y de la aorta (gradiente pico a pico). ${K8(1252)}</li>
    <li><b>Área frente a gradiente medio.</b> Si no concuerdan, se valoran la función del ventrículo izquierdo, el volumen sistólico y la reserva de flujo. El índice adimensional y la planimetría 3D ayudan. ${K8(1252)}</li>
    <li><b>Anestesia general.</b> El gradiente puede hacer parecer leve la estenosis. ${K8(1252)}</li>
    <li><b>GC elevado.</b> Un gradiente elevado puede reflejar el GC y no la estenosis. ${K8(1252)}</li>
    <li><b>Ecuación de continuidad.</b> Las suposiciones geométricas pueden hacer que el área calculada salga menor de lo real. ${K8(1252)}</li>
  </ul>
  <p><b>En la estenosis mitral</b> se recomiendan el gradiente, la planimetría y el tiempo de hemipresión; la ecuación de continuidad y el método PISA aportan información adicional. ${K8(1252)} Anestesia en las estenosis: <a href="#/dersler/klinik/03e">mitral</a>, <a href="#/dersler/klinik/03f">aórtica</a>.</p>
</section>

<section class="wrap blk ders-sec" id="kl35a-basinc">
  <h2>Presiones de las cámaras: primero la VCI, luego el chorro</h2>
  <p class="intro">La velocidad de un chorro de insuficiencia o de cortocircuito (shunt) da la diferencia de presión entre dos cámaras; si se suma la presión de la cámara receptora, se obtiene la de la cámara de origen. ${K8(1254)}</p>
  ${sekil('basinc', 'Del diámetro de la VCI a la presión de la arteria pulmonar', `Cambie el diámetro de la VCI, el diámetro en la inspiración y la velocidad del chorro tricuspídeo: se estiman la presión de la aurícula derecha y la presión sistólica de la arteria pulmonar. ${K8('1254–1255')}`, `La estimación de la PAD con la VCI solo vale para la respiración espontánea. El trazo Doppler es esquemático. ${K8('1254–1255')}`)}
  <h3>1. Presión de la aurícula derecha (PAD)</h3>
  <p>En el paciente con respiración espontánea se mide el diámetro máximo de la VCI en la espiración y el mínimo en la inspiración (maniobra de «olfateo»): <b>cVCI = (D<sub>máx</sub> − D<sub>mín</sub>) / D<sub>máx</sub> × 100</b>. ${K8(1254)}</p>
  ${tablo(['Diámetro de la VCI', 'cVCI', 'PAD (rango), mmHg'], [
    ['≤ 2,1 cm', '&gt; 50%', `<b>3</b> (0–5), normal ${K8(1254)}`],
    ['≤ 2,1 cm', '&lt; 50%', `<b>8</b> (5–10), intermedia ${K8(1254)}`],
    ['&gt; 2,1 cm', '&gt; 50%', `<b>8</b> (5–10), intermedia ${K8(1254)}`],
    ['&gt; 2,1 cm', '&lt; 50%', `<b>15</b> (10–20), alta ${K8(1254)}`]
  ])}
  <p>En el paciente en zona intermedia, los signos secundarios de PAD elevada inclinan la estimación hacia abajo o hacia arriba. ${K8(1254)}</p>
  <h3>2. Cámara de origen = 4V² + cámara receptora</h3>
  <p>La presión sistólica de la arteria pulmonar (PSAP) puede estimarse a partir de la velocidad máxima del chorro de insuficiencia tricuspídea. ${K8(1254)} En la vista ME bicava modificada, alinee el Doppler continuo con el chorro. Para la presión sistólica del ventrículo derecho (PSVD): <b>PSVD = 4V² + PAD</b>. Si no hay obstrucción del tracto de salida del ventrículo derecho ni estenosis pulmonar, PSVD y PSAP se consideran iguales. Ejemplo: 213 cm/s → 18 mmHg + PAD. ${K8(1255)}</p>
  <p><b>PAPm = 0,61 × PSAP + 2 mmHg</b>. El libro define la hipertensión pulmonar como una PAPm ≥ 25 mmHg; esto corresponde a una PSAP de unos 38 mmHg. La PAPm también puede estimarse a partir de la velocidad máxima de la insuficiencia pulmonar. ${K8(1254)}</p>
  <div class="note plain"><b>Nota del Atlas.</b> El libro da como umbral de hipertensión pulmonar una PAPm ≥ 25 mmHg. ${K8(1254)} La definición actual de la ESC/ERS (2022) es una PAPm &gt; 20 mmHg medida en reposo por cateterismo cardiaco derecho.</div>
  <p>Todas estas mediciones confluyen en el shock. La ecocardiografía distingue el mecanismo (cardiogénico, hipovolémico, distributivo, obstructivo) y sigue de forma seriada la respuesta al tratamiento. La mayoría de los clínicos realiza una valoración visual en ese momento; en manos entrenadas, los números también son valiosos. ${K8(1254)} Continuación: <a href="#/dersler/klinik/35b">Lección 35b</a>.</p>
</section>

<section class="wrap blk ders-sec" id="kl35a-p1">
  <h2>Part I · Práctica de MTF (verdadero–falso múltiple)</h2>
  <p class="intro">Marque cada enunciado como verdadero o falso, con independencia de los demás.</p>
  <div data-viz="mtf" data-q="kl35a-1"></div>
  <div data-viz="mtf" data-q="kl35a-2"></div>
  <div data-viz="mtf" data-q="kl35a-3"></div>
</section>

<section class="wrap blk ders-sec" id="kl35a-p2">
  <h2>Part II · SOE 3 · Anestesia clínica</h2>
  <div class="card soe-soru">
    <h3>Pregunta inicial</h3>
    <p>En una cirugía no cardiaca persiste una inestabilidad hemodinámica inexplicada y con riesgo vital. Explique la indicación de ETE y cómo influye el esófago de Barrett en su decisión. Si sospecha estenosis aórtica, ¿qué mediciones realiza? ${K8(1242)} ${K8(1252)}</p>
  </div>
  <h3>Esquema de respuesta</h3>
  <ol class="iskelet">
    <li><b>Indicación.</b> En la cirugía no cardiaca, la inestabilidad persistente, inexplicada y con riesgo vital es indicación de ETE. ${K8(1242)}</li>
    <li><b>Riesgo.</b> El esófago de Barrett es una contraindicación relativa. Sopese el beneficio y el riesgo; si hay estenosis, divertículo, tumor, laceración esofágica, antecedente de esofaguectomía, hemorragia digestiva alta activa o perforación, no avance la sonda. ${K8(1242)}</li>
    <li><b>Alternativa.</b> Si la ventana es favorable, FoCUS: PLAX, PSAX, A4C, S4C y SIVC. La pregunta debe ser breve y la respuesta, sí o no; si se encuentra una alteración o persiste la sospecha clínica, solicite la exploración completa. ${K8(1245)}</li>
    <li><b>Primera mirada.</b> Si elige la ETE, evalúe en las 11 vistas básicas el engrosamiento sistólico de la pared del ventrículo izquierdo, la relación ventrículo derecho/izquierdo (aproximadamente dos tercios), la forma del septo y las válvulas. ${K8('1243–1247')}</li>
    <li><b>Válvula aórtica.</b> Si ve un velo engrosado y con apertura limitada, mida con Doppler continuo desde la vista TG profunda. Una velocidad máxima ≥ 4 m/s, un gradiente medio ≥ 40 mmHg y un área valvular &lt; 1 cm² son compatibles con estenosis grave. ${K8(1248)} ${K8(1252)} ${K8(1254)}</li>
    <li><b>Interpretación.</b> Bajo anestesia, el gradiente puede hacer parecer leve la estenosis y el chorro en color, la insuficiencia mitral. Si el gradiente y el área no concuerdan, valore la función del ventrículo izquierdo, el volumen sistólico y la reserva de flujo. ${K8(1249)} ${K8(1252)}</li>
    <li><b>Seguimiento.</b> Mida de forma seriada el volumen sistólico multiplicando el área de sección del TSVI por la VTI; confíe más en la tendencia que en un único valor y siga así la respuesta al tratamiento. ${K8('1253–1254')}</li>
  </ol>
  <div class="note"><b>Dibuje/Explique.</b> Dibuje el cilindro: base π(d/2)², altura VTI. Con 2,1 cm, 17,6 cm y 76 lpm obtenga 4,6 L/min. ${K8(1253)} Al lado, añada el flujo mitral normal, con relajación alterada, pseudonormal y restrictivo como cuatro pequeños pares E–A. ${K8(1251)}</div>
  <div class="note plain"><b>Posibles preguntas adicionales.</b> (1) ¿Cómo distingue el flujo pseudonormal del normal? ${K8('1251–1252')} (2) ¿Cómo calcula la PSAP a partir del chorro tricuspídeo y cuándo no es válida? ${K8('1254–1255')} (3) ¿Cómo permite el momento del aplanamiento septal diferenciar la sobrecarga de volumen de la de presión? ${K8(1247)} (4) ¿Por qué la TAPSE se interpreta con cautela tras la cirugía cardiaca? ${K8(1251)} (5) ¿Por qué ecografía epiaórtica para el ateroma de la aorta ascendente? ${K8('1243–1245')}</div>
</section>

<section class="wrap blk ders-sec" id="kl35a-ozet">
  <h2>Resumen</h2>
  <ul class="ozet">
    <li>En la cirugía cardiaca abierta y de aorta torácica del adulto, ETE si no hay contraindicación; en la cirugía no cardiaca, ETE ante inestabilidad inexplicada, persistente y con riesgo vital. ${K8(1242)}</li>
    <li>La exploración básica consta de 11 vistas y la completa de 28; en una serie grande, el 1,4% de los pacientes presentó complicaciones posiblemente atribuibles a la ETE. ${K8(1243)}</li>
    <li>FoCUS: tres ventanas, cinco vistas, respuesta sí–no. Un resultado negativo no disipa la sospecha clínica. ${K8('1245–1246')}</li>
    <li>Ventrículo izquierdo en forma de D: si es evidente en la diástole, sobrecarga de volumen; si lo es al final de la sístole, de presión. ${K8(1247)}</li>
    <li>Anormal en el ventrículo derecho: FAC &lt; 35%, TAPSE &lt; 17 mm, s′ &lt; 9,5 cm/s. ${K8(1251)}</li>
    <li>Aunque E:A parezca normal, una e′ baja y un E:e′ medio superior a 14 sugieren presión de llenado elevada. ${K8('1251–1252')}</li>
    <li>VS = AST × VTI. Si la velocidad proximal es despreciable, ΔP = 4V². Si no hay obstrucción del tracto de salida del ventrículo derecho ni estenosis pulmonar, PSAP ≈ 4V² + PAD (V es la velocidad máxima del chorro de insuficiencia tricuspídea). ${K8('1252–1255')}</li>
    <li>Bajo anestesia general, la gravedad de la insuficiencia mitral y de la estenosis aórtica puede subestimarse. ${K8(1249)} ${K8(1252)}</li>
  </ul>
  <div data-viz="tamam" data-modul="klinik" data-bolum="35a"></div>
  <nav class="ders-gec" aria-label="Entre lecciones">
    <a href="#/dersler/klinik/34c">← Pruebas viscoelásticas de coagulación (algoritmo TEG/ROTEM), ATX, concentrados de factores y reversión urgente de anticoagulantes</a>
    <a href="#/dersler/klinik/35b">Siguiente: Ecocardiografía urgente (ecocardiografía de rescate: hipovolemia, SAM, taponamiento, TEP), FoCUS perioperatoria y respuesta a fluidos (ΔVCI/ΔVCS) →</a>
  </nav>
</section>`
  };

  const soru = (no, kok, kaynak, onermeler) => ({ no, kok, kaynak, kagit: 'Paper B · Anestesia clínica', onermeler });

  VERI.sorular['kl35a-1'] = soru(1,
    '¿Cuáles de las siguientes afirmaciones sobre la ETE perioperatoria y la ecografía cardiaca focalizada (FoCUS) son verdaderas?',
    'K8 C1 B37 · Indicación, seguridad y obtención de imágenes', [
      { t: 'Las varices esofágicas son una contraindicación absoluta de la ETE.', d: false,
        n: 'Falso. Las varices figuran en la lista de las relativas; las absolutas son el divertículo, la laceración, la estenosis, el tumor, la hemorragia digestiva alta activa, el antecedente de esofaguectomía y la víscera perforada [[K8 C1 s. 1242]].' },
      { t: 'En la cirugía no cardiaca, la inestabilidad hemodinámica persistente, inexplicada y con riesgo vital es una indicación de ETE.', d: true,
        n: 'Verdadero. La guía considera la ETE indicada en este caso [[K8 C1 s. 1242]].' },
      { t: 'La exploración básica de ETE perioperatoria consta de 28 vistas.', d: false,
        n: 'Falso. La exploración básica consta de 11 vistas; la exploración completa consta de 28 e incluye esas 11 [[K8 C1 s. 1243]].' },
      { t: 'Si la FoCUS no detecta patología, no hace falta ecocardiografía completa aunque persista la sospecha de cardiopatía clínica.', d: false,
        n: 'Falso. Si persiste la sospecha clínica, debe hacerse una ecocardiografía completa incluso tras una FoCUS negativa [[K8 C1 s. 1245]].' },
      { t: 'La vista subcostal de cuatro cámaras puede obtenerse sin interrumpir las compresiones torácicas.', d: true,
        n: 'Verdadero. Esta característica la hace útil en la parada cardiaca [[K8 C1 s. 1247]].' }
    ]);

  VERI.sorular['kl35a-2'] = soru(2,
    '¿Cuáles de las siguientes afirmaciones sobre la evaluación ecocardiográfica de la función ventricular son verdaderas?',
    'K8 C1 B37 · Función sistólica y diastólica', [
      { t: 'Una TAPSE de 14 mm medida por ETT es compatible con disfunción sistólica del ventrículo derecho.', d: true,
        n: 'Verdadero. El umbral es 17 mm; un valor menor es compatible con disfunción sistólica [[K8 C1 s. 1251]].' },
      { t: 'En la sobrecarga de presión del ventrículo derecho, el aplanamiento septal es más marcado al final de la sístole.', d: true,
        n: 'Verdadero. En la sobrecarga de presión el aplanamiento está presente durante todo el ciclo y alcanza su máximo al final de la sístole; en la de volumen, en cambio, ocurre sobre todo en la diástole media–tardía [[K8 C1 s. 1247]].' },
      { t: 'En la disfunción diastólica de grado 1, la relación E:A transmitral es superior a 2.', d: false,
        n: 'Falso. En el grado 1, E es menor que A; una relación superior a 2 es un hallazgo del patrón restrictivo (grado 3) [[K8 C1 s. 1251]].' },
      { t: 'La deformación longitudinal global puede mostrar disfunción sistólica antes de que disminuya la FE.', d: true,
        n: 'Verdadero. La deformación puede alterarse antes de que baje la FE. En la función sistólica normal se espera un valor de aproximadamente −20% o más negativo [[K8 C1 s. 1249]].' },
      { t: 'Una FE normal en una insuficiencia valvular importante demuestra que la contractilidad miocárdica es normal.', d: false,
        n: 'Falso. En estos pacientes la FE puede seguir normal aunque la contractilidad esté reducida y el gasto cardiaco sea bajo [[K8 C1 s. 1249]].' }
    ]);

  VERI.sorular['kl35a-3'] = soru(3,
    '¿Cuáles de las siguientes afirmaciones sobre las mediciones valvulares y de presión con Doppler son verdaderas?',
    'K8 C1 B37 · Función valvular y mediciones hemodinámicas', [
      { t: 'La estimación visual del área del chorro en Doppler color es una forma fiable de determinar la gravedad de la insuficiencia mitral.', d: false,
        n: 'Falso. El tamaño del área del chorro depende de factores técnicos y hemodinámicos; su estimación visual no es fiable [[K8 C1 s. 1249]].' },
      { t: 'En la válvula aórtica, una velocidad máxima de 5 m/s corresponde, según la ecuación de Bernoulli simplificada, a un gradiente máximo de 100 mmHg.', d: true,
        n: 'Verdadero. ΔP = 4V² = 4 × 5² = 100 mmHg [[K8 C1 s. 1254]].' },
      { t: 'Con la VTI constante, el volumen sistólico calculado es directamente proporcional al cuadrado del diámetro del TSVI.', d: true,
        n: 'Verdadero. Como VS = π(d/2)² × VTI, duplicar el diámetro cuadruplica el volumen calculado con la misma VTI [[K8 C1 s. 1253]].' },
      { t: 'En un paciente con respiración espontánea, una VCI de 2,5 cm que se estrecha menos del 50% en la inspiración sugiere una presión elevada de la aurícula derecha.', d: true,
        n: 'Verdadero. Si el diámetro es superior a 2,1 cm y la colapsabilidad inferior al 50%, la estimación es 15 (10–20) mmHg [[K8 C1 s. 1254]].' },
      { t: 'El flujo inverso holodiastólico que persiste por encima de 20 cm/s en la aorta descendente es específico de la insuficiencia aórtica grave.', d: true,
        n: 'Verdadero. El equivalente en la insuficiencia mitral es la inversión sistólica del flujo en la vena pulmonar, y en la tricuspídea, en la vena hepática [[K8 C1 s. 1252]].' }
    ]);
})();
