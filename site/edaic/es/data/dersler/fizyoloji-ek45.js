/* Fizyoloji Ek ders (Bölüm 45 ardından) · EEG, uyarılmış potansiyeller ve uyku
   (K2 = Kam & Power, Principles of Physiology for the Anaesthetist, 3. baskı, İngilizce özgün s. 63–65; K1 s. 196 çapraz).
   Ders metni, sorular ve bileşen açıklamaları bu atlas için yazılmıştır; kitaptan metin, tablo ya da şekil kopyalanmaz.
   Her olgusal bilgi kaynak sayfa işaretiyle özgün sayfaya bağlıdır. Bileşen tarifleri: docs/tasarim/fizek45.md */
VERI.sorular = VERI.sorular || {};
VERI.sorular['fizek45-1'] = {
  no: 1, kok: 'Sobre la génesis del EEG y sus bandas de frecuencia:', kagit: 'Paper A · fisiología, Lección complementaria · tras el Capítulo 45', kaynak: '[[K2 s. 63–64]]',
  onermeler: [
    { t: 'Los potenciales del EEG proceden principalmente de los potenciales de acción de los axones de las células piramidales.', d: false, n: 'Falso. El EEG es la suma algebraica de los potenciales postsinápticos (PEPS y PIPS) de las dendritas de las células piramidales orientadas perpendicularmente a la superficie cortical; la despolarización de una sola neurona es demasiado pequeña para detectarse en el cuero cabelludo. [[K2 s. 63]] [[K1 s. 196]]' },
    { t: 'Las ondas α son de 8–13 Hz y se observan sobre todo en la región parieto-occipital de una persona despierta, en reposo y con los ojos cerrados.', d: true, n: 'Verdadero. Su amplitud es de unos 50 μV y son simétricas en ambos hemisferios; la actividad mental o la alerta alteran el ritmo α. [[K2 s. 64]]' },
    { t: 'Las ondas β desaparecen al cerrar los ojos.', d: false, n: 'Falso. Las ondas β (> 13 Hz, menos de 50 μV) se encuentran en la región frontal, de forma simétrica, y no se afectan por el cierre de los ojos. [[K2 s. 64]]' },
    { t: 'Los estímulos procedentes de la formación reticular interrumpen la actividad rítmica del tálamo y desincronizan las ondas corticales.', d: true, n: 'Verdadero. El ritmo del EEG nace de las descargas rítmicas de los núcleos talámicos; el estímulo reticular altera ese ritmo y produce el trazado asincrónico de bajo voltaje de la vigilia. [[K2 s. 63–64]]' },
    { t: 'En el adulto, las ondas θ pueden aparecer durante el estrés emocional.', d: true, n: 'Verdadero. Las ondas θ (4–8 Hz) se observan en las regiones parietal y temporal de los niños; en el adulto pueden aparecer en el estrés emocional. [[K2 s. 64]]' },
  ],
};
VERI.sorular['fizek45-2'] = {
  no: 2, kok: 'Sobre el EEG anormal y la isquemia cerebral:', kagit: 'Paper A · fisiología, Lección complementaria · tras el Capítulo 45', kaynak: '[[K2 s. 64]]',
  onermeler: [
    { t: 'El flujo sanguíneo cerebral crítico es aquel por debajo del cual comienzan los cambios isquémicos del EEG en un máximo de tres minutos.', d: true, n: 'Verdadero. Es la definición del libro; el FSC normal es de 54 mL/100 g/min. [[K2 s. 64]]' },
    { t: 'En una persona despierta, el FSC crítico es de unos 10 mL/100 g/min.', d: false, n: 'Falso. En vigilia el FSC crítico es de 18–20 mL/100 g/min; 10 mL/100 g/min es el valor bajo anestesia con isoflurano. [[K2 s. 64]]' },
    { t: 'Al inicio de la isquemia desaparecen las ondas α y β y las sustituyen ondas δ de alto voltaje.', d: true, n: 'Verdadero. Si la isquemia se prolonga, el voltaje de las ondas lentas disminuye y el EEG puede volverse isoeléctrico. [[K2 s. 64]]' },
    { t: 'El aumento regional de la actividad de ondas lentas sugiere una encefalopatía metabólica.', d: false, n: 'Falso. El aumento regional sugiere una alteración focal; en la encefalopatía metabólica o infecciosa la actividad de ondas lentas aumenta de forma difusa. [[K2 s. 64]]' },
    { t: 'El FSC crítico es menor bajo anestesia con halotano que con isoflurano.', d: false, n: 'Falso. Al contrario: el FSC crítico es de 10 mL/100 g/min con isoflurano y de 18 con halotano. [[K2 s. 64]]' },
  ],
};
VERI.sorular['fizek45-3'] = {
  no: 3, kok: 'Sobre los potenciales evocados, la consciencia y el sueño:', kagit: 'Paper A · fisiología, Lección complementaria · tras el Capítulo 45', kaynak: '[[K2 s. 64–65]]',
  onermeler: [
    { t: 'El locus coeruleus es un grupo de neuronas de la formación reticular pontina que utiliza noradrenalina.', d: true, n: 'Verdadero. Otro grupo de neuronas de la línea media de la protuberancia son los núcleos del rafe. [[K2 s. 64]]' },
    { t: 'La amplitud de los potenciales evocados es mayor que la del EEG de fondo.', d: false, n: 'Falso. El potencial evocado es de 1–5 μV y el EEG de 10–20 μV; por eso la señal solo se separa del ruido promediando muchos registros. [[K2 s. 64]]' },
    { t: 'En el potencial evocado auditivo del tronco encefálico, la onda I refleja el nervio auditivo y las ondas IV y V el mesencéfalo.', d: true, n: 'Verdadero. La onda II representa el núcleo auditivo y la III la vía pontina; el registro se hace con electrodos en el vértex (activo) y en la mastoides (referencia). [[K2 s. 65]]' },
    { t: 'El sueño REM se denomina sueño paradójico porque en el EEG aparecen ondas aún más sincrónicas y de alto voltaje que en el sueño profundo.', d: false, n: 'Falso. La paradoja es que, mientras el sueño continúa, el cerebro muestra la actividad asincrónica propia de la vigilia. [[K2 s. 65]]' },
    { t: 'En el sueño de ondas lentas disminuyen el tono vascular periférico, la presión arterial, la frecuencia respiratoria y la tasa metabólica.', d: true, n: 'Verdadero. Este sueño profundo y reparador se desarrolla con la maduración del sistema nervioso. [[K2 s. 65]]' },
  ],
};

const DEK45_NAV = [
  ['dek45-olusum', 'Cómo se origina el EEG'], ['dek45-bant', 'Bandas de frecuencia'], ['dek45-iskemi', 'EEG anormal'],
  ['dek45-up', 'Potencial evocado'], ['dek45-uyku', 'Consciencia y sueño'], ['dek45-p1', 'Part I'], ['dek45-p2', 'Part II'], ['dek45-ozet', 'Resumen'],
];

SAYFALAR['dersler/fizyoloji/ek45'] = {
  grup: 'dersler', eyebrow: 'Fisiología · Lección complementaria · tras el Capítulo 45', baslik: 'EEG, potenciales evocados y sueño',
  lede: 'Las ondas registradas en el cuero cabelludo, del orden de microvoltios, indican el grado de sincronía de la actividad cortical. ¿Qué efecto tienen la vigilia, el sueño, la isquemia y las respuestas evocadas sobre estas ondas? [[K2 s. 63–65]]',
  html: `
<nav class="wrap ders-nav" aria-label="En esta lección">${DEK45_NAV.map(([id, ad], i) => `<button type="button" data-scroll="${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="dek45-olusum">
  <h2>Origen del EEG: potenciales sinápticos simultáneos</h2>
  <p class="intro">El EEG es el registro de la actividad eléctrica espontánea del cerebro; no recoge los potenciales de acción de neuronas aisladas, sino los potenciales postsinápticos que se producen a la vez en miles de células piramidales. [[K2 s. 63]] [[K1 s. 196]]</p>

  <div class="viz">
    <div class="viz-head"><h3>La sincronía aumenta la amplitud</h3></div>
    <div data-viz="fek45_senkron"></div>
    <p class="viz-cap" aria-live="polite">Aumente la sincronía y observe la onda total en el cuero cabelludo; después active el estímulo reticular y vea cómo se altera el ritmo talámico. [[K2 s. 63]]</p>
    <p class="viz-foot">Modelo esquemático: cada dendrita se dibuja como una sola oscilación; la amplitud y la frecuencia de la onda total son ilustrativas. Rango del libro: 0–200 μV, desde una oscilación cada pocos segundos hasta 50 por segundo o más. [[K2 s. 63]]</p>
  </div>

  <div class="blk-body" style="margin-top:14px">
    <p>La corriente nace de la suma algebraica de los potenciales postsinápticos excitadores e inhibidores (PEPS, PIPS) de las dendritas superficiales de las células piramidales, orientadas perpendicularmente a la superficie cortical. Estos potenciales responden a las descargas rítmicas de los núcleos talámicos; los estímulos de la formación reticular interrumpen el ritmo y desincronizan las ondas. [[K2 s. 63]] Por analogía con K1: igual que el ECG registra la despolarización simultánea de las células musculares, el EEG con 19 electrodos en el cuero cabelludo registra la actividad simultánea de grupos de neuronas; la complejidad de esa actividad dificulta la interpretación. [[K1 s. 196]]</p>
    <p>El EEG se analiza por frecuencia, amplitud y patrón de onda. Se distinguen tres tipos de actividad: continua y rítmica, transitoria y de fondo. El EEG normal suele ser simétrico en ambos hemisferios. [[K2 s. 63–64]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="dek45-bant">
  <h2>Bandas de frecuencia: de la vigilia al sueño profundo</h2>
  <p class="intro">El cerebro despierto y atento produce ondas irregulares (asincrónicas), de bajo voltaje (30–80 μV) y alta frecuencia; el cerebro en sueño profundo, ondas regulares (sincrónicas), de alto voltaje y baja frecuencia. [[K2 s. 64]]</p>

  <div class="viz">
    <div class="viz-head"><h3>Cuatro bandas: ¿dónde y cuándo?</h3></div>
    <div data-viz="fek45_bant"></div>
    <p class="viz-cap" aria-live="polite">Seleccione una banda: lea en el trazado su frecuencia y amplitud, y en el mapa craneal la región donde predomina. [[K2 s. 64]] [[K1 s. 196]]</p>
    <p class="viz-foot">Trazado esquemático; los límites de frecuencia y las amplitudes proceden del libro, la forma de la onda es representativa. [[K2 s. 64]]</p>
  </div>

  <div class="tbl-wrap" style="margin:14px 0 0">
    <table class="tbl">
      <thead><tr><th>Banda</th><th>Frecuencia</th><th>¿Dónde y cuándo?</th></tr></thead>
      <tbody>
        <tr><th>β</th><td>&gt; 13 Hz</td><td>Frontal, simétrica, &lt; 50 μV; no se afecta por el cierre de los ojos. [[K2 s. 64]]</td></tr>
        <tr><th>α</th><td>8–13 Hz</td><td>Parieto-occipital, simétrica, ≈ 50 μV; en una persona despierta, en reposo y con los ojos cerrados. La actividad o la alerta mental la alteran. [[K2 s. 64]]</td></tr>
        <tr><th>θ</th><td>4–8 Hz</td><td>Parietal y temporal en niños; en adultos, en el estrés emocional. [[K2 s. 64]]</td></tr>
        <tr><th>δ</th><td>&lt; 4 Hz</td><td>Sueño profundo, enfermedad orgánica cerebral grave y lactantes. [[K2 s. 64]]</td></tr>
      </tbody>
    </table>
  </div>
  <div class="blk-body" style="margin-top:14px">
    <p>Para registrar las ondas α y β es necesario que las proyecciones talamocorticales estén intactas y que la aferencia reticular ascendente hacia el tálamo sea funcional. Según el libro, la actividad δ del sueño profundo se debe probablemente a que la corteza se libera de la influencia de los centros inferiores. [[K2 s. 64]]</p>
  </div>
  <div class="card clin" style="margin-top:14px">
    <span class="tag clin">Relevancia clínica</span>
    <p style="margin-top:8px">En la anestesia general, el EEG en bruto pasa del trazado β rápido y de baja amplitud de la vigilia a un patrón δ lento y de gran amplitud; el BIS convierte este cambio en un número de 0 a 100 (Capítulo 45). [[K1 s. 196]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="dek45-iskemi">
  <h2>EEG anormal e isquemia cerebral</h2>
  <p class="intro">El EEG anormal muestra tres tipos de alteración: aumento difuso de ondas lentas (encefalopatía metabólica o infecciosa), aumento regional de ondas lentas (alteración focal) y descarga anormal de alto voltaje (alteración epileptiforme). [[K2 s. 64]]</p>

  <div class="viz">
    <div class="viz-head"><h3>Reduzca el flujo: ¿cuándo se altera el EEG?</h3></div>
    <div data-viz="fek45_iskemi"></div>
    <p class="viz-cap" aria-live="polite">Reduzca el flujo sanguíneo cerebral y cambie el estado anestésico: por debajo del umbral crítico, el trazado primero se enlentece y aumenta de amplitud; si la isquemia se prolonga, se aplana. [[K2 s. 64]]</p>
    <p class="viz-foot">Los valores umbral proceden del libro; la transición entre el umbral y el trazado, y la escala de tiempo, son esquemáticas. En el modelo, el umbral en vigilia es de 19 mL/100 g/min (libro: 18–20). [[K2 s. 64]]</p>
  </div>

  <div class="blk-body" style="margin-top:14px">
    <p>En la isquemia desaparecen las ondas α y β de alta frecuencia y las sustituyen ondas δ lentas de alto voltaje. Si la isquemia se prolonga, el voltaje de las ondas lentas disminuye y el EEG puede volverse isoeléctrico. [[K2 s. 64]]</p>
    <p><b>El flujo sanguíneo cerebral (FSC) crítico</b> es aquel por debajo del cual los cambios isquémicos del EEG comienzan en un máximo de tres minutos. El FSC normal es de 54 mL/100 g/min y el FSC crítico en vigilia, de 18–20 mL/100 g/min; con anestesia, este umbral es de 10 mL/100 g/min con isoflurano y de 18 con halotano. [[K2 s. 64]] Los usos clínicos del EEG (epilepsia, encefalopatía, muerte cerebral, profundidad anestésica) se trataron en el Capítulo 45. [[K1 s. 196]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="dek45-up">
  <h2>Potenciales evocados: separar la señal del ruido mediante el promedio</h2>
  <p class="intro">La estimulación de un receptor sensorial genera una señal muy pequeña en el área cortical correspondiente; esta señal solo se distingue del EEG de fondo al promediar los registros obtenidos tras estímulos repetidos. [[K2 s. 64]]</p>

  <div class="viz">
    <div class="viz-head"><h3>Al promediar, la onda aparece</h3></div>
    <div data-viz="fek45_ortalama"></div>
    <p class="viz-cap" aria-live="polite">Aumente el número de estímulos: el EEG aleatorio se desvanece y queda la onda ligada al estímulo. Después seleccione una vía y lea la ubicación de los electrodos y los nombres de las ondas. [[K2 s. 64–65]]</p>
    <p class="viz-foot">Esquemático: el ruido se modela como una señal aleatoria que disminuye con la raíz cuadrada del número de registros promediados; las formas de onda y las latencias no están a escala. Amplitudes del libro: potencial evocado 1–5 μV, EEG 10–20 μV. [[K2 s. 64]]</p>
  </div>

  <div class="blk-body" style="margin-top:14px">
    <p>La amplitud del potencial evocado (1–5 μV) es menor que la del EEG (10–20 μV). Las ondas se valoran por la latencia (retraso entre el estímulo y la aparición de la onda) y por la amplitud (diferencia de voltaje entre el pico y el valle); se denominan según sean positivas (P) o negativas (N) y según su latencia. Según la vía estimulada hay cuatro tipos: potenciales evocados visuales, auditivos, auditivos del tronco encefálico y somatosensoriales. [[K2 s. 64]]</p>
  </div>
  <div class="tbl-wrap" style="margin:14px 0 0">
    <table class="tbl">
      <thead><tr><th>Tipo</th><th>Electrodos (activo / referencia)</th><th>Ondas</th></tr></thead>
      <tbody>
        <tr><th>Visual (PEV)</th><td>Corteza occipital / vértex</td><td>N1, P1, N2; la primera onda positiva grande, P1, mide la conducción en las vías visuales. [[K2 s. 65]]</td></tr>
        <tr><th>Auditivo del tronco (PEATC)</th><td>Vértex / mastoides</td><td>I nervio auditivo, II núcleo auditivo, III vía pontina, IV–V mesencéfalo. [[K2 s. 65]]</td></tr>
        <tr><th>Somatosensorial (PESS)</th><td>Área parietal / vértex</td><td>Se estimula un nervio periférico y la respuesta se recoge en la corteza. [[K2 s. 65]]</td></tr>
      </tbody>
    </table>
  </div>
  <div class="card clin" style="margin-top:14px">
    <span class="tag clin">Relevancia clínica</span>
    <p style="margin-top:8px">En la cirugía de columna, para proteger la médula espinal se monitorizan los PESS, por lo general junto con los potenciales evocados motores; la disminución de la amplitud o la prolongación de la latencia sugieren daño neurológico. [[K1 s. 196]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="dek45-uyku">
  <h2>Consciencia y sueño: el sistema reticular regula el tálamo</h2>
  <p class="intro">La consciencia es el estado de ser consciente del entorno y de los propios pensamientos y emociones; depende de unos hemisferios cerebrales intactos y de su interacción con el sistema reticular activador ascendente (SRAA) del tronco encefálico, el mesencéfalo, el hipotálamo y el tálamo. [[K2 s. 64]]</p>

  <div class="viz">
    <div class="viz-head"><h3>De la vigilia al sueño profundo y al REM</h3></div>
    <div data-viz="fek45_uyku"></div>
    <p class="viz-cap" aria-live="polite">Seleccione un estado: compare el trazado del EEG, las estructuras cerebrales destacadas y los indicadores circulatorios y respiratorios. [[K2 s. 64–65]]</p>
    <p class="viz-foot">Esquemático; la ubicación de las estructuras es aproximada y los indicadores solo señalan la dirección (el libro no da cifras). [[K2 s. 65]]</p>
  </div>

  <div class="blk-body" style="margin-top:14px">
    <p>La formación reticular está formada por pequeños núcleos de la protuberancia y el bulbo raquídeo, dispersos como una red entre los haces de fibras. El locus coeruleus, en la formación reticular pontina, utiliza noradrenalina; en la línea media de la protuberancia se encuentran los núcleos del rafe. Algunas neuronas de la protuberancia y del mesencéfalo envían axones que estimulan o inhiben el tálamo; al regular los marcapasos talámicos, modifican la excitabilidad de la corteza. [[K2 s. 64–65]]</p>
    <p>Los núcleos inespecíficos del tálamo (intralaminares y anteriores) estimulan la corteza; si sus axones estimulan también las interneuronas inhibidoras del tálamo, comienza la somnolencia. El nivel de consciencia lo determina la actividad del tronco encefálico y de los hemisferios; el EEG de la persona consciente es irregular, rápido, de bajo voltaje y asincrónico. Las lesiones que afectan de forma difusa a los hemisferios o que actúan directamente sobre el SRAA alteran la consciencia. [[K2 s. 64–65]]</p>
    <p><b>El sueño</b> es un estado de inconsciencia en el que se pierde la respuesta al entorno y del que se puede despertar mediante estímulos sensoriales; tiene dos tipos: el sueño de ondas lentas (no REM) y el sueño REM. Al descender al sueño profundo, el EEG pasa de ondas α rápidas, desincronizadas y de bajo voltaje a ondas δ lentas, sincrónicas y de alto voltaje. El REM se denomina sueño paradójico: mientras el sueño continúa, el cerebro muestra la actividad asincrónica propia de la vigilia. [[K2 s. 65]]</p>
    <p>El sueño de ondas lentas es profundo y reparador, y se desarrolla con la maduración del sistema nervioso. Según el libro, se inicia por la inhibición de los núcleos pontinos y bulbares de la línea media (rafe). En su génesis participan tres regiones subcorticales: la zona diencefálica del sueño, formada por partes del hipotálamo posterior y los núcleos talámicos intralaminares y anteriores que lo rodean, produce ondas lentas sincrónicas; la estimulación de la zona del sueño del prosencéfalo, en el área preóptica, también induce el sueño. [[K2 s. 65]]</p>
    <p>El sueño restablece el equilibrio de actividad de muchas partes del cerebro; se desconoce su mecanismo. La privación de sueño provoca irritabilidad y lentitud de pensamiento; también afecta a los sistemas que regulan la presión arterial, la frecuencia cardíaca, el tono vascular periférico, la actividad muscular y el metabolismo basal, sin que se haya descrito el mecanismo. [[K2 s. 65]]</p>
  </div>
  <div class="note plain" style="margin-top:12px"><b>Nota del Atlas.</b> En los experimentos clásicos, la estimulación de los núcleos del rafe induce el sueño y su destrucción causa insomnio; la expresión del libro «se inicia por inhibición» contradice este hallazgo. Hoy se considera que las neuronas GABAérgicas del área preóptica son las principales responsables de iniciar el sueño de ondas lentas.</div>
  <div class="note plain" style="margin-top:12px"><b>Nota del Atlas.</b> La selección del libro se interrumpe sin nombrar la tercera región. En las fuentes clásicas, es la zona de sincronización bulbar, situada en la formación reticular del bulbo raquídeo a la altura del núcleo del tracto solitario.</div>
</section>

<section class="wrap blk ders-sec" id="dek45-p1">
  <h2>En Part I</h2>
  <p class="intro">Puntos de esta lección complementaria que pueden preguntarse en MTF: el origen postsináptico del EEG en las dendritas piramidales y el ritmo talámico, la desincronización reticular, las frecuencias y la localización de las cuatro bandas (α parieto-occipital y con ojos cerrados, β frontal e independiente del cierre de los ojos), los tres tipos de EEG anormal, el EEG en la isquemia y los valores del FSC crítico (54; 18–20; isoflurano 10, halotano 18), la amplitud de los potenciales evocados y el origen de las ondas del PEATC, los núcleos de la formación reticular, el sueño paradójico y las características del sueño de ondas lentas. Las preguntas siguientes se han escrito para este atlas.</p>
  <div class="viz"><div data-viz="mtf" data-q="fizek45-1"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="fizek45-2"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="fizek45-3"></div></div>
</section>

<section class="wrap blk ders-sec" id="dek45-p2">
  <h2>En Part II (SOE 1)</h2>
  <div class="card soe-soru"><span class="tag basic">Pregunta inicial · ejemplo</span><p style="margin-top:10px;font-size:18px"><b>«¿Cómo se origina el EEG? ¿Cómo cambia en la vigilia, en el sueño y en la isquemia cerebral? ¿Qué es el flujo sanguíneo cerebral crítico?»</b></p><p class="small muted" style="margin-top:6px">Pregunta escrita para este atlas, similar a la apertura de un SOE 1. Tiempo de preparación: 10 minutos.</p></div>
  <h3 style="margin:18px 0 10px">Esquema de respuesta</h3>
  <ol class="iskelet">
    <li><b>Defina.</b> Registro desde el cuero cabelludo de la actividad eléctrica espontánea del cerebro; 0–200 μV, desde una vez cada pocos segundos hasta más de 50 Hz. [[K2 s. 63]]</li>
    <li><b>Explique su origen.</b> Suma algebraica de PEPS y PIPS en las dendritas superficiales de las células piramidales; los marcapasos talámicos dan el ritmo y la aferencia reticular desincroniza. Se registra la actividad sincrónica de grupos de neuronas, no la de una neurona aislada. [[K2 s. 63]] [[K1 s. 196]]</li>
    <li><b>Enumere las bandas.</b> δ &lt; 4, θ 4–8, α 8–13, β &gt; 13 Hz; α parieto-occipital, con ojos cerrados, ≈ 50 μV; β frontal, independiente del cierre de los ojos; θ en el niño y en el adulto con estrés emocional; δ en el sueño profundo, el lactante y la enfermedad orgánica grave. [[K2 s. 64]]</li>
    <li><b>Compare vigilia y sueño.</b> Vigilia: asincrónico, 30–80 μV, rápido. Sueño profundo: sincrónico, de alto voltaje, lento. REM: EEG asincrónico durante el sueño (paradójico). En la anestesia, paso de β a δ y BIS. [[K2 s. 64–65]] [[K1 s. 196]]</li>
    <li><b>Describa la isquemia.</b> Pérdida de α y β → δ de alto voltaje → onda lenta de bajo voltaje → EEG isoeléctrico. [[K2 s. 64]]</li>
    <li><b>Dé el FSC crítico.</b> Flujo por debajo del cual los cambios isquémicos del EEG comienzan en un máximo de tres minutos; FSC normal 54, crítico en vigilia 18–20, con isoflurano 10, con halotano 18 mL/100 g/min. [[K2 s. 64]]</li>
    <li><b>Termine con la monitorización.</b> Los potenciales evocados (1–5 μV) se obtienen promediando; en la cirugía de columna, la pérdida de amplitud o la prolongación de la latencia de los PESS sugieren daño neurológico. [[K2 s. 64]] [[K1 s. 196]]</li>
  </ol>
  <div class="cols" style="margin-top:16px">
    <div class="note"><b>Dibuje.</b> La guía recomienda empezar la respuesta con un diagrama [[S6 s. 11]]. Aquí dibuje, una bajo otra, cuatro breves tiras de EEG: β en vigilia (pequeña, rápida, irregular), α con ojos cerrados (8–13 Hz), δ en sueño profundo (grande, lenta) y la línea isoeléctrica. Al lado, trace un eje horizontal de FSC y marque los valores 54 (normal), 18–20 (crítico en vigilia) y 10 (isoflurano).</div>
    <div class="note plain"><b>Posibles preguntas adicionales.</b> ¿Por qué la actividad de una sola neurona no se ve en el EEG? ¿Por qué desaparece el ritmo α al abrir los ojos? ¿Cómo modifica la formación reticular el EEG? ¿Cómo cambia el FSC crítico con la anestesia y en qué se diferencian el isoflurano y el halotano? ¿Cómo se separa el potencial evocado del EEG y qué indican las ondas del PEATC? ¿Por qué el sueño REM es paradójico? Las respuestas están en las secciones anteriores. [[K2 s. 63–65]]</div>
  </div>
</section>

<section class="wrap blk ders-sec" id="dek45-ozet">
  <h2>Resumen</h2>
  <ul class="ozet">
    <li>El EEG es la suma algebraica de los PEPS y PIPS de las dendritas de las células piramidales (0–200 μV); el tálamo da el ritmo y la aferencia reticular desincroniza. [[K2 s. 63]]</li>
    <li>La actividad se divide en continua y rítmica, transitoria y de fondo; el EEG normal es simétrico en ambos hemisferios. [[K2 s. 63–64]]</li>
    <li>δ &lt; 4, θ 4–8, α 8–13, β &gt; 13 Hz. La actividad α (≈ 50 μV) predomina en la región parieto-occipital con los ojos cerrados; β (&lt; 50 μV) es frontal e independiente del cierre de los ojos. [[K2 s. 64]]</li>
    <li>EEG anormal: ondas lentas difusas (encefalopatía), ondas lentas regionales (alteración focal), descarga de alto voltaje (epileptiforme). En la isquemia desaparecen α y β, aparece δ y después el EEG se aplana. [[K2 s. 64]]</li>
    <li>El FSC crítico es el flujo que produce cambios isquémicos del EEG en un máximo de tres minutos: 18–20 en vigilia, 10 con isoflurano y 18 mL/100 g/min con halotano (normal 54). [[K2 s. 64]]</li>
    <li>Los potenciales evocados (1–5 μV) se obtienen promediando y se leen por latencia y amplitud; en el PEATC, I nervio auditivo, II núcleo auditivo, III protuberancia, IV–V mesencéfalo. [[K2 s. 64–65]]</li>
    <li>La consciencia depende de la interacción de los hemisferios con el SRAA. En el sueño de ondas lentas disminuyen la presión arterial, la respiración y el metabolismo; en el sueño REM el EEG es asincrónico como en la vigilia. [[K2 s. 64–65]]</li>
  </ul>
  <div data-viz="tamam" data-bolum="ek45"></div>
  <nav class="ders-gec" aria-label="Entre capítulos">
    <a href="#/dersler/fizyoloji/45">← Capítulo 45 · Cerebro</a>
    <a href="#/dersler/fizyoloji/46">Siguiente: Capítulo 46 · Líquido cefalorraquídeo →</a>
  </nav>
</section>`,
};
