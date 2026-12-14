/* Fizyoloji Bölüm 52 · Sinir aksiyon potansiyeli ve yayılması (K1 İngilizce baskı s. 225–230).
   Ders metni, sorular ve bileşen açıklamaları bu atlas için yazılmıştır; kitaptan metin, tablo ya da şekil kopyalanmaz.
   Her olgusal bilgi K1 sayfa işaretiyle İngilizce özgün sayfaya bağlıdır. */
VERI.sorular = VERI.sorular || {};
VERI.sorular['fiz52-1'] = {
  no: 1, kok: 'Sobre la generación del potencial de acción nervioso y el período refractario:', kagit: 'Paper A · fisiología, Capítulo 52', kaynak: '[[K1 s. 225–230]]',
  onermeler: [
    { t: 'Cuanto mayor es el estímulo por encima del umbral, mayor es la amplitud del potencial de acción.', d: false, n: 'Falso. El potencial de acción es un fenómeno de todo o nada: una vez desencadenado, su amplitud y su duración están fijadas. [[K1 s. 225]]' },
    { t: 'En el potencial umbral (≈ −55 mV), la apertura marcada de los canales de Na⁺ dependientes de voltaje hace que la entrada de Na⁺ supere la salida de K⁺.', d: true, n: 'Verdadero. Con un estímulo subumbral, en cambio, predomina la salida de K⁺ por los canales de fuga y la membrana vuelve a −70 mV. [[K1 s. 225]]' },
    { t: 'El pico del potencial de acción no alcanza el potencial de equilibrio del Na⁺ (≈ +50 mV), porque los canales de Na⁺ se inactivan y los canales de K⁺ dependientes de voltaje se abren con retraso.', d: true, n: 'Verdadero. El pico se queda en ≈ +30 mV. [[K1 s. 225–226]]' },
    { t: 'La causa de la hiperpolarización posterior es la aceleración transitoria de la bomba Na⁺/K⁺.', d: false, n: 'Falso. La causa es el cierre lento de los canales de K⁺ dependientes de voltaje: durante un breve tiempo la membrana es más permeable al K⁺ que en reposo y el potencial se acerca a E_K. [[K1 s. 225]]' },
    { t: 'En el período refractario relativo el potencial umbral está elevado, porque la permeabilidad de la membrana al K⁺ es máxima.', d: true, n: 'Verdadero. Están abiertos tanto los canales de fuga de K⁺ como los de K⁺ dependientes de voltaje; para vencer la mayor salida de K⁺ hace falta un estímulo más grande. [[K1 s. 230]]' },
  ],
};
VERI.sorular['fiz52-2'] = {
  no: 2, kok: 'Sobre la propagación del potencial de acción y la velocidad de conducción:', kagit: 'Paper A · fisiología, Capítulo 52', kaynak: '[[K1 s. 226–229]]',
  onermeler: [
    { t: 'La corriente de los circuitos locales decrece de forma exponencial a lo largo del axón, con una constante de longitud de pocos milímetros.', d: true, n: 'Verdadero. Parte de la corriente se acumula como carga en la membrana intermedia y parte se fuga a través de la membrana hacia el LEC. [[K1 s. 226]]' },
    { t: 'Cuanto mayor es la capacitancia de la membrana, más rápida es la propagación del potencial de acción.', d: false, n: 'Falso. Cuanto mayor es la capacitancia, más tarda la membrana en cambiar su polaridad y la propagación se enlentece; la mielina reduce la capacitancia. [[K1 s. 226–227]]' },
    { t: 'En el sistema nervioso periférico, la vaina de mielina la forman los oligodendrocitos.', d: false, n: 'Falso. La forman las células de Schwann en el SNP y los oligodendrocitos en el SNC. [[K1 s. 227]]' },
    { t: 'Cuando la temperatura aumenta 10 °C, la velocidad de apertura de los canales iónicos se multiplica por 3–4 aproximadamente.', d: true, n: 'Verdadero. Los canales de Na⁺ dependientes de voltaje se abren más rápido y la velocidad de conducción aumenta. [[K1 s. 227]]' },
    { t: 'La membrana expuesta de un axón desmielinizado conserva una conducción fiable, aunque más lenta, porque lleva canales de Na⁺ distribuidos de forma regular, como un axón amielínico.', d: false, n: 'Falso. En el axón mielínico los canales de Na⁺ se agrupan en los nódulos; la membrana bajo la vaina carece de canales y, al desaparecer la vaina, la conducción resulta insuficiente. [[K1 s. 228–229]]' },
  ],
};
VERI.sorular['fiz52-3'] = {
  no: 3, kok: 'Sobre la clasificación de las fibras nerviosas y los anestésicos locales:', kagit: 'Paper A · fisiología, Capítulo 52', kaynak: '[[K1 s. 229]]',
  onermeler: [
    { t: 'Las fibras C amielínicas son las fibras más resistentes a los anestésicos locales.', d: true, n: 'Verdadero. Las que se bloquean con más facilidad son las fibras Aδ y B, mielínicas de calibre medio; después vienen las fibras Aα, Aβ y Aγ, más grandes. [[K1 s. 229]]' },
    { t: 'Los axones de las fibras C son delgados (0,4–1,2 μm) y mielínicos.', d: false, n: 'Falso. Las fibras C son amielínicas; su velocidad de conducción es de 0,5–4,0 m/s. [[K1 s. 229]]' },
    { t: 'Las neuronas preganglionares del sistema nervioso autónomo son fibras B y conducen a 4–30 m/s.', d: true, n: 'Verdadero. Las fibras B son fibras estrechas (< 3 μm) y mielínicas. [[K1 s. 229]]' },
    { t: 'La molécula de anestésico local atraviesa la membrana neuronal en su forma ionizada.', d: false, n: 'Falso. Los anestésicos locales son bases débiles; solo la forma no ionizada puede atravesar la bicapa de fosfolípidos. [[K1 s. 229]]' },
    { t: 'El anestésico local, protonado en el axoplasma, se une al canal de Na⁺ dependiente de voltaje por su cara interna y prolonga indefinidamente el período refractario absoluto.', d: true, n: 'Verdadero. La molécula ionizada no puede volver a difundir al LEC; bloquea el canal cuando está inactivo y no se genera un nuevo potencial de acción. [[K1 s. 229]]' },
  ],
};

const D52_NAV = [
  ['d52-tanim', 'Todo o nada'], ['d52-olay', 'Canales y fases'], ['d52-yayilim', 'Circuitos locales'], ['d52-hiz', 'Velocidad de conducción'],
  ['d52-miyelin', 'Mielina, desmielinización'], ['d52-lif', 'Clasificación de las fibras'], ['d52-la', 'Anestésicos locales'], ['d52-refrakter', 'Período refractario'],
  ['d52-p1', 'Part I'], ['d52-p2', 'Part II'], ['d52-ozet', 'Resumen'],
];

SAYFALAR['dersler/fizyoloji/52'] = {
  grup: 'dersler', eyebrow: 'Fisiología · Parte 4 · Neurofisiología · Capítulo 52', baslik: 'Potencial de acción nervioso y su propagación',
  lede: 'El potencial de acción es una inversión breve del potencial de membrana: surge con la apertura sucesiva de los canales de Na⁺ y K⁺ y se propaga a lo largo del axón mediante circuitos de corriente locales; la mielina hace esa propagación saltatoria y la acelera. [[K1 s. 225–228]]',
  html: `
<nav class="wrap ders-nav" aria-label="En este capítulo">${D52_NAV.map(([id, ad], i) => `<button type="button" data-scroll="${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="d52-tanim">
  <h2>¿Qué es el potencial de acción?</h2>
  <p class="intro">El potencial de acción es la inversión transitoria del potencial de membrana en las células excitables (neuronas, células musculares, algunas células endocrinas). [[K1 s. 225]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Todo o nada: intensidad del estímulo y respuesta</h3></div>
    <div data-viz="f52_esik"></div>
    <p class="viz-cap" aria-live="polite"><b>El estímulo despolariza la membrana hasta −62 mV.</b> Por debajo del umbral: la salida de K⁺ por los canales de fuga supera la entrada de Na⁺ y la membrana vuelve a −70 mV. Aumente el estímulo y vuelva a estimular. [[K1 s. 225]]</p>
    <p class="viz-foot">Curvas esquemáticas; −70, −55 y +30 mV proceden del libro [[K1 s. 225–226]]. El umbral depende de muchos factores y suele situarse entre −55 y −40 mV [[K1 s. 225]].</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>El fenómeno es de todo o nada: si el estímulo está por debajo del valor umbral, no se genera potencial de acción; cuando se genera, su amplitud y su duración están fijadas y no cambian al aumentar el estímulo. Su capacidad de propagarse permite transmitir señales rápidamente a distancias relativamente largas dentro de la célula. [[K1 s. 225]]</p>
    <p>El potencial de acción suele iniciarse en el cono axónico (axon hillock) en las neuronas motoras y en el receptor sensorial en las neuronas aferentes sensoriales. La despolarización que lo desencadena puede venir de un receptor sensorial, de una sinapsis o de otra parte del nervio. [[K1 s. 225]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d52-olay">
  <h2>Los fenómenos que forman el potencial de acción</h2>
  <p class="intro">El potencial de acción es un aumento breve de la conductancia de la membrana al Na⁺, seguido de un aumento más lento de la conductancia al K⁺. [[K1 s. 225]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Paso a paso: canales, potencial de membrana y permeabilidad</h3></div>
    <div data-viz="f52_ap"></div>
    <p class="viz-cap" aria-live="polite"><b>1 · Reposo.</b> El potencial de membrana es ≈ −70 mV; como los canales de fuga de K⁺ están abiertos, queda relativamente cerca de E<sub>K</sub> (≈ −90 mV) (Capítulo 51). Pulse Siguiente. [[K1 s. 225]]</p>
    <p class="viz-foot">Cronología esquemática (0–6 ms); −90, −70, −55, +30 y +50 mV proceden del libro [[K1 s. 225–226]]. El eje de permeabilidad es logarítmico (0,1–100, relativo).</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>Al llegar al umbral se inicia un ciclo que se retroalimenta: la despolarización abre más canales de Na⁺ dependientes de voltaje, aumenta la entrada de Na⁺ y la membrana se despolariza aún más. Este ascenso rápido empuja la membrana hacia el potencial de equilibrio de Nernst del Na⁺ (≈ +50 mV). [[K1 s. 225]]</p>
    <p>El pico (≈ +30 mV) no alcanza ese límite teórico, porque intervienen dos fenómenos. Los canales de Na⁺ pasan del estado abierto al estado inactivado (refractario) y la permeabilidad al Na⁺ disminuye. Los canales de K⁺ dependientes de voltaje, que la despolarización abre lentamente, dejan salir K⁺ y empujan de nuevo la membrana hacia E<sub>K</sub>. [[K1 s. 225]]</p>
    <p>Como los canales de K⁺ dependientes de voltaje se cierran lentamente, durante un breve tiempo la membrana es más permeable al K⁺ que en reposo: el potencial se vuelve más negativo que el PMR y más cercano a E<sub>K</sub>. Esto se denomina hiperpolarización posterior. [[K1 s. 225]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d52-yayilim">
  <h2>Propagación mediante circuitos locales</h2>
  <p class="intro">El potencial de acción avanza llevando la membrana vecina hasta el umbral mediante circuitos de corriente locales que se forman en los bordes de la zona despolarizada. [[K1 s. 226]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Onda de despolarización y repolarización en un axón amielínico</h3></div>
    <div data-viz="f52_lokal"></div>
    <p class="viz-cap" aria-live="polite"><b>Reposo.</b> La cara interna de la membrana (LIC) tiene carga negativa y la externa (LEC), positiva. Pulse Reproducir. [[K1 s. 226–227]]</p>
    <p class="viz-foot">Esquemático; los signos de carga y los bucles de corriente son representativos. Según el libro, la constante de longitud es de «unos pocos milímetros» [[K1 s. 226]].</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>El potencial de acción se limita a un pequeño segmento de la membrana: la cara interna de ese segmento se vuelve positiva y los segmentos vecinos permanecen en reposo. El movimiento de iones en el límite genera una corriente que despolariza la membrana vecina en reposo. [[K1 s. 226]]</p>
    <p>Esta corriente decrece de forma exponencial a lo largo del axón, con una constante de longitud de pocos milímetros; parte se acumula como carga en la membrana intermedia y parte se fuga a través de la membrana hacia el LEC. Aun así, si la despolarización generada en la membrana vecina alcanza el umbral, se genera un nuevo potencial de acción y el ciclo continúa hasta que la señal llega a su destino. [[K1 s. 226]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d52-hiz">
  <h2>¿Qué determina la velocidad de conducción?</h2>
  <p class="intro">La velocidad de conducción depende de cuatro factores: el diámetro del axón, la resistencia transmembrana, la capacitancia de la membrana y la temperatura. [[K1 s. 226–227]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>El axón como cable eléctrico: diámetro, mielina y temperatura</h3></div>
    <div data-viz="f52_hiz"></div>
    <p class="viz-cap" aria-live="polite"><b>Diámetro de 1 μm, amielínico, 37 °C.</b> La resistencia longitudinal del axoplasma delgado es alta y la corriente se fuga por la membrana: la conducción es lenta. Cambie los parámetros. [[K1 s. 226–227]]</p>
    <p class="viz-foot">Modelo; los valores de velocidad son representativos. El sentido de los efectos, el factor de 3–4 por cada 10 °C y los valores de 2 y 120 m/s proceden del libro [[K1 s. 226–228]].</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p><b>Diámetro:</b> como en un cable de cobre, el líquido intracelular de un axón grueso opone menos resistencia a la corriente longitudinal y la conducción se acelera. <b>Resistencia transmembrana:</b> determina con qué facilidad se escapa la corriente del nervio al LEC; si es alta, la fuga disminuye y la corriente longitudinal es máxima. La mielina, formada por lípidos aislantes, aumenta esta resistencia. [[K1 s. 226]]</p>
    <p><b>Capacitancia:</b> cuanto mayor es, más tarda la membrana en cambiar su polaridad y más lenta es la propagación; la mielina reduce la capacitancia. La constante de tiempo es τ = RC: como la mielina aumenta R y disminuye C, el efecto total sobre τ se equilibra. [[K1 s. 226–227]]</p>
    <p><b>Temperatura:</b> la actividad de los canales iónicos, como la de las enzimas, depende mucho de la temperatura. Con un aumento de 10 °C, la velocidad de apertura de los canales se multiplica por 3–4; los canales de Na⁺ dependientes de voltaje se abren más rápido y la conducción se acelera. [[K1 s. 227]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d52-miyelin">
  <h2>Mielina y conducción saltatoria</h2>
  <p class="intro">La mielina hace que el potencial de acción «salte» de un nódulo de Ranvier al siguiente y eleva la velocidad de conducción de 2 m/s en el nervio amielínico hasta 120 m/s. [[K1 s. 227–228]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Axón amielínico, mielínico y desmielinizado</h3></div>
    <div data-viz="f52_salto"></div>
    <p class="viz-cap" aria-live="polite"><b>Axón mielínico.</b> Los canales de Na⁺ se concentran en los nódulos; la corriente atraviesa el internodo de forma pasiva y la onda salta de nódulo en nódulo. Cambie el tipo de axón o inicie la carrera. [[K1 s. 227–228]]</p>
    <p class="viz-foot">Esquemático; 2 y 120 m/s proceden del libro [[K1 s. 228]]; la distancia entre nódulos y la proporción de velocidades no están a escala.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>Los axones más gruesos están cubiertos por mielina blanca, rica en lípidos y aislante: la vaina la forman las células de Schwann en el SNP y los oligodendrocitos en el SNC. La vaina cubre el axón salvo en nódulos separados a intervalos regulares; la membrana que queda expuesta en el nódulo está densamente poblada de canales de Na⁺ dependientes de voltaje. [[K1 s. 227–228]]</p>
    <p>En el segmento envainado (internodo), la corriente avanza de forma pasiva mediante el circuito local; como no requiere interacción con proteínas de membrana, es rápida. La mielina evita la pérdida de corriente hacia el LEC y reduce la capacitancia; así, el nódulo vecino se despolariza por encima del umbral. Esto se denomina conducción saltatoria. [[K1 s. 228]]</p>
    <h3 style="margin:16px 0 8px">Importancia clínica: desmielinización</h3>
    <p>La mielina es uno de los determinantes más importantes de la velocidad de conducción; es especialmente importante en los nervios que necesitan una conducción rápida, como los nervios motores y sensitivos. La destrucción autoinmune de la mielina se observa en dos enfermedades importantes: la esclerosis múltiple (neuronas del SNC) y el síndrome de Guillain–Barré (SNP). [[K1 s. 228]]</p>
    <p>La neurona desmielinizada se diferencia de la neurona amielínica de origen por la distribución de los canales de Na⁺. En la neurona mielínica los canales se agrupan en los nódulos y no existen en la membrana bajo la vaina; al desaparecer la vaina, la membrana expuesta no tiene canales suficientes para mantener la conducción. El axón amielínico, en cambio, conduce de forma fiable en toda su longitud, aunque lentamente. El cuadro clínico es la pérdida de función sensitiva, motora, autónoma o cognitiva, según el tipo y la localización del nervio afectado. [[K1 s. 228–229]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d52-lif">
  <h2>Clasificación funcional de las fibras nerviosas</h2>
  <p class="intro">Las fibras nerviosas se dividen en los tipos A, B y C según su diámetro y su velocidad de conducción; las fibras A se subdividen en α, β, γ y δ, en orden decreciente de velocidad de conducción. [[K1 s. 229]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Cortes de las fibras y carrera de velocidades de conducción</h3></div>
    <div data-viz="f52_lif"></div>
    <p class="viz-cap" aria-live="polite"><b>Fibras A.</b> Gruesas (12–20 μm) y mielínicas; son las más rápidas, con 70–120 m/s. Seleccione un tipo de fibra. [[K1 s. 229]]</p>
    <p class="viz-foot">Los cortes y el eje de velocidad (logarítmico) son esquemáticos; los intervalos proceden del libro [[K1 s. 229]]. La posición de los subtipos A en la banda es meramente indicativa (véase la Nota del Atlas).</p>
  </div>
  <div class="tbl-wrap" style="margin-top:14px">
    <table class="tbl">
      <thead><tr><th>Tipo</th><th>Mielina</th><th>Diámetro</th><th>Velocidad de conducción</th><th>Función</th></tr></thead>
      <tbody>
        <tr><td>Aα</td><td rowspan="4">Sí</td><td rowspan="4">12–20 μm</td><td rowspan="4">70–120 m/s<br>(disminuye de α a δ)</td><td>Motora: fibras musculares extrafusales (contracción del músculo esquelético)</td></tr>
        <tr><td>Aβ</td><td>Sensitiva: receptores de la piel, las articulaciones y los músculos</td></tr>
        <tr><td>Aγ</td><td>Motora: fibras de los husos musculares (intrafusales)</td></tr>
        <tr><td>Aδ</td><td>Sensitiva: nociceptores rápidos, termorreceptores</td></tr>
        <tr><td>B</td><td>Sí</td><td>&lt; 3 μm</td><td>4–30 m/s</td><td>Neuronas autónomas preganglionares</td></tr>
        <tr><td>C</td><td>No</td><td>0,4–1,2 μm</td><td>0,5–4,0 m/s</td><td>Neuronas autónomas posganglionares, fibras de dolor lento</td></tr>
      </tbody>
    </table>
  </div>
  <p class="small muted" style="margin-top:6px">Tabla adaptada para este atlas; los valores proceden de [[K1 s. 229]].</p>
  <div class="note plain" style="margin-top:12px"><b>Nota del Atlas.</b> El intervalo de 12–20 μm y 70–120 m/s que el libro da para las fibras A describe en realidad las fibras Aα, que son las más gruesas. Los demás subtipos son más delgados; por ejemplo, las fibras Aδ tienen un diámetro de ≈ 2–5 μm y una velocidad de ≈ 12–30 m/s.</div>
</section>

<section class="wrap blk ders-sec" id="d52-la">
  <h2>Importancia clínica: anestésicos locales</h2>
  <p class="intro">Los anestésicos locales bloquean los canales de Na⁺ rápidos dependientes de voltaje e impiden la propagación de nuevos potenciales de acción. [[K1 s. 229]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Recorrido del anestésico local y sensibilidad de las fibras</h3></div>
    <div data-viz="f52_la"></div>
    <p class="viz-cap" aria-live="polite"><b>1 · Base débil.</b> En el LEC, el anestésico local se encuentra en forma no ionizada (B) e ionizada (BH⁺). Pulse Siguiente. [[K1 s. 229]]</p>
    <p class="viz-foot">Esquemático; el número de moléculas y la proporción de las dos formas son representativos.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>Los anestésicos locales son bases débiles y solo sus formas no ionizadas atraviesan la bicapa de fosfolípidos. Como el pH del axoplasma es más bajo, la molécula que entra se protona de inmediato y no puede volver a difundir al LEC. La molécula ionizada se une a la cara interna del canal de Na⁺ dependiente de voltaje cuando este se encuentra inactivo: el período refractario absoluto se prolonga indefinidamente y no se genera un nuevo potencial de acción. [[K1 s. 229]]</p>
    <p>Como regla general, las fibras pequeñas son más sensibles que las grandes, y las fibras mielínicas más que las amielínicas del mismo diámetro; esto último se debe probablemente a que, en la fibra mielínica, la membrana expuesta se reduce a pequeñas zonas (los nódulos) densamente pobladas de canales de Na⁺. Consecuencia clínica: se bloquean con más facilidad las fibras mielínicas de calibre medio Aδ (nociceptivas rápidas) y B (autónomas preganglionares); después las fibras más grandes Aα, Aβ y Aγ (tacto, presión, propiocepción); las fibras C amielínicas son las más resistentes. [[K1 s. 229]]</p>
  </div>
  <div class="note plain" style="margin-top:12px"><b>Nota del Atlas.</b> Los anestésicos locales se unen al canal de Na⁺ sobre todo en los estados abierto e inactivado; por eso un nervio estimulado con frecuencia se bloquea más rápido (bloqueo dependiente del uso). El libro menciona únicamente el estado inactivo.</div>
</section>

<section class="wrap blk ders-sec" id="d52-refrakter">
  <h2>Período refractario</h2>
  <p class="intro">El período refractario es el tiempo posterior a un potencial de acción durante el cual no puede desencadenarse ninguno nuevo (período refractario absoluto, PRA) o solo puede desencadenarse con un estímulo mayor (período refractario relativo, PRR). [[K1 s. 229]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Segundo estímulo: momento y magnitud</h3></div>
    <div data-viz="f52_refrakter"></div>
    <p class="viz-cap" aria-live="polite"><b>Segundo estímulo a 1 ms: PRA.</b> Los canales de Na⁺ están refractarios; por grande que sea el estímulo, no se genera un nuevo potencial de acción. Cambie el retraso y la magnitud del estímulo. [[K1 s. 229–230]]</p>
    <p class="viz-foot">Esquema. Según el libro, el PRA dura ≈ 1 ms y el PRR ocupa los 2–3 ms siguientes [[K1 s. 229–230]]; la forma de la curva del umbral es representativa.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>El <b>PRA</b> comienza en el momento en que se abren los canales de Na⁺ dependientes de voltaje y dura típicamente ≈ 1 ms: poco después de abrirse, los canales quedan refractarios y no pueden volver a abrirse hasta que la membrana recupera su potencial negativo. [[K1 s. 229–230]]</p>
    <p>El <b>PRR</b> dura 2–3 ms una vez terminado el PRA. Como aún no se han recuperado suficientes canales de Na⁺, el estímulo no genera una corriente entrante significativa; durante la repolarización, los canales de fuga de K⁺ y los de K⁺ dependientes de voltaje están abiertos a la vez, por lo que la permeabilidad al K⁺ es máxima. Para vencer la mayor salida de K⁺ hace falta un estímulo más grande: el umbral está elevado. [[K1 s. 230]]</p>
    <p>El período refractario tiene dos funciones. Como la membrana situada detrás del segmento despolarizado está refractaria y la de delante está en reposo, la propagación es unidireccional. Además, limita el número de potenciales de acción que pueden generarse en un tiempo dado, es decir, la frecuencia. [[K1 s. 230]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d52-p1">
  <h2>En la Part I</h2>
  <p class="intro">Lo que se pregunta en los MTF: el principio de todo o nada, los valores de −70 / −55 / +30 / +50 / −90 mV, la inactivación de los canales de Na⁺ y la apertura tardía de los canales de K⁺, la causa de la hiperpolarización posterior, la constante de longitud, los cuatro determinantes de la velocidad de conducción, la distinción entre célula de Schwann y oligodendrocito, las cifras de las fibras A/B/C, el mecanismo de acción de los anestésicos locales y la sensibilidad de las fibras, el PRA y el PRR. Las preguntas siguientes se han escrito para este atlas.</p>
  <div class="viz"><div data-viz="mtf" data-q="fiz52-1"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="fiz52-2"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="fiz52-3"></div></div>
</section>

<section class="wrap blk ders-sec" id="d52-p2">
  <h2>En la Part II (SOE 1)</h2>
  <div class="card soe-soru"><span class="tag basic">Pregunta de apertura · ejemplo</span><p style="margin-top:10px;font-size:18px"><b>«¿Podría dibujar un potencial de acción nervioso y explicar cada una de sus fases con los canales iónicos? ¿Cómo acelera la mielina la conducción y dónde interrumpen este proceso los anestésicos locales?»</b></p><p class="small muted" style="margin-top:6px">Pregunta escrita para este atlas, similar a una apertura de SOE 1. Tiempo de preparación: 10 minutos.</p></div>
  <h3 style="margin:18px 0 10px">Esquema de respuesta</h3>
  <ol class="iskelet">
    <li><b>Definición.</b> Inversión transitoria del potencial de membrana en las células excitables; todo o nada; suele iniciarse en el cono axónico o en el receptor sensorial. [[K1 s. 225]]</li>
    <li><b>Umbral.</b> PMR ≈ −70 mV (E<sub>K</sub> ≈ −90 mV); con un estímulo subumbral predomina la fuga de K⁺; a ≈ −55 mV (entre −55 y −40) la entrada de Na⁺ supera la salida de K⁺. [[K1 s. 225]]</li>
    <li><b>Ascenso y pico.</b> Apertura de los canales de Na⁺ con retroalimentación positiva; no se alcanza E<sub>Na</sub> ≈ +50 mV, el pico es ≈ +30 mV: inactivación de los canales de Na⁺ y apertura tardía de los canales de K⁺. [[K1 s. 225–226]]</li>
    <li><b>Repolarización e hiperpolarización posterior.</b> Salida de K⁺; por el cierre lento de los canales de K⁺, el potencial desciende brevemente por debajo del PMR. [[K1 s. 225]]</li>
    <li><b>Período refractario.</b> PRA ≈ 1 ms (canales de Na⁺ refractarios); PRR 2–3 ms (canales parcialmente recuperados, permeabilidad al K⁺ máxima, umbral elevado); propagación unidireccional y límite de frecuencia. [[K1 s. 229–230]]</li>
    <li><b>Propagación y velocidad.</b> Circuitos locales, constante de longitud de pocos mm; diámetro, resistencia transmembrana, capacitancia (τ = RC), temperatura (×3–4 por cada 10 °C). [[K1 s. 226–227]]</li>
    <li><b>Mielina y clínica.</b> Célula de Schwann / oligodendrocito, agrupación de canales de Na⁺ en los nódulos, conducción saltatoria (2 → 120 m/s); EM y SGB; anestésico local: base débil, entra la forma no ionizada, se protona en el interior, bloquea el canal de Na⁺ desde dentro; Aδ/B &gt; Aα/Aβ/Aγ &gt; C. [[K1 s. 228–229]]</li>
  </ol>
  <div class="cols" style="margin-top:16px">
    <div class="note"><b>Dibuje.</b> La guía recomienda empezar la respuesta con un diagrama [[S6 s. 11]]. Sitúe el tiempo en el eje horizontal (0–5 ms) y el potencial de membrana en el vertical (de −90 a +30 mV); dibuje el reposo a −70, la línea del umbral a −55, el ascenso rápido, el pico a +30 y la hiperpolarización posterior que desciende por debajo del PMR. Añada encima los intervalos del PRA y del PRR y, al lado, las curvas de permeabilidad al Na⁺ (precoz, breve) y al K⁺ (tardía, larga). [[K1 s. 226, 230]]</div>
    <div class="note plain"><b>Posibles preguntas adicionales.</b> ¿Por qué el pico no alcanza E<sub>Na</sub>? ¿Por qué se eleva el umbral en el PRR? ¿Por qué un axón desmielinizado no conduce como un axón amielínico? ¿Cómo afecta la hipotermia a la conducción? En un bloqueo con anestésico local, ¿qué sensación se pierde primero y por qué? Todas las respuestas están en los apartados anteriores. [[K1 s. 225–230]]</div>
  </div>
</section>

<section class="wrap blk ders-sec" id="d52-ozet">
  <h2>Resumen</h2>
  <ul class="ozet">
    <li>El potencial de acción es un fenómeno de todo o nada; con un estímulo que alcanza el umbral (≈ −55 mV), su amplitud y su duración son constantes. [[K1 s. 225]]</li>
    <li>Breve aumento de la conductancia al Na⁺ → ascenso (pico ≈ +30 mV, E<sub>Na</sub> ≈ +50 mV); inactivación de los canales de Na⁺ y aumento tardío de la conductancia al K⁺ → repolarización e hiperpolarización posterior. [[K1 s. 225]]</li>
    <li>La propagación se produce mediante circuitos de corriente locales; la corriente decrece con una constante de longitud de pocos mm, pero, al llevar la membrana vecina al umbral, se genera un nuevo potencial de acción. [[K1 s. 226]]</li>
    <li>Un diámetro grande, una resistencia transmembrana alta, una capacitancia baja y una temperatura alta aceleran la conducción. [[K1 s. 226–227]]</li>
    <li>La mielina (células de Schwann en el SNP, oligodendrocitos en el SNC) permite la conducción saltatoria: de 2 m/s a 120 m/s; se destruye en la EM y el SGB, y la membrana expuesta tiene canales de Na⁺ insuficientes. [[K1 s. 227–229]]</li>
    <li>A (12–20 μm, 70–120 m/s) y B (&lt; 3 μm, 4–30 m/s) son mielínicas; C (0,4–1,2 μm, 0,5–4,0 m/s) es amielínica. [[K1 s. 229]]</li>
    <li>El anestésico local entra en forma no ionizada, se protona en el interior, bloquea el canal de Na⁺ desde dentro y prolonga indefinidamente el PRA; las más sensibles son las fibras Aδ y B, y las más resistentes, las fibras C. [[K1 s. 229]]</li>
    <li>PRA ≈ 1 ms, PRR los 2–3 ms siguientes; el período refractario hace la propagación unidireccional y limita la frecuencia. [[K1 s. 229–230]]</li>
  </ul>
  <div data-viz="tamam" data-bolum="52"></div>
  <nav class="ders-gec" aria-label="Entre capítulos">
    <a href="#/dersler/fizyoloji/51">← Capítulo 51 · Potencial de membrana en reposo</a>
    <a href="#/dersler/fizyoloji/53">Siguiente: Capítulo 53 · Sinapsis y unión neuromuscular →</a>
  </nav>
</section>`,
};
