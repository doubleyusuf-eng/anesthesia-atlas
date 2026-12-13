/* Fizyoloji Bölüm 31 · Kardiyak basınç–hacim halkaları (K1 İngilizce baskı s. 136–140).
   Ders metni, sorular ve bileşen açıklamaları bu atlas için yazılmıştır; kitaptan metin, tablo ya da şekil kopyalanmaz.
   Her olgusal bilgi K1 sayfa işaretiyle İngilizce özgün sayfaya bağlıdır. */
VERI.sorular = VERI.sorular || {};
VERI.sorular['fiz31-1'] = {
  no: 1, kok: 'Sobre el bucle presión-volumen del ventrículo izquierdo y el efecto de la precarga y la poscarga:', kagit: 'Paper A · fisiología, Capítulo 31', kaynak: '[[K1 s. 136–137]]',
  onermeler: [
    { t: 'Durante la contracción isovolumétrica, el volumen ventricular disminuye en una cantidad igual al volumen sistólico.', d: false, n: 'Falso. La contracción isovolumétrica es el lado vertical del bucle: la presión aumenta y el volumen no cambia. El volumen sistólico solo se expulsa tras la apertura de la válvula aórtica, en la fase de eyección. [[K1 s. 136]]' },
    { t: 'La anchura del bucle presión-volumen representa el volumen sistólico.', d: true, n: 'Verdadero. La anchura es la diferencia entre el volumen telediastólico y el volumen telesistólico: VS = VTDVI − VTSVI. [[K1 s. 137]] [[K1 s. 119]]' },
    { t: 'Cuando aumenta la precarga, el VTSVI también aumenta ligeramente, porque el mayor gasto cardíaco eleva la presión aórtica, es decir, la poscarga.', d: true, n: 'Verdadero. El ensanchamiento principal del bucle se debe al aumento del VTDVI (Starling); el pequeño aumento del VTSVI se debe a la mayor poscarga. La presión arterial sistólica y la diastólica aumentan ligeramente. [[K1 s. 137]]' },
    { t: 'La EDPVR refleja la distensibilidad diastólica pasiva del ventrículo izquierdo; más allá de cierta precarga, la PTDVI aumenta bruscamente.', d: true, n: 'Verdadero. La distensibilidad no es lineal: cuando las proteínas elásticas y el tejido conjuntivo del miocardio alcanzan su límite elástico, un pequeño aumento de volumen produce un gran aumento de presión. [[K1 s. 137]]' },
    { t: 'El efecto neto del aumento de la poscarga es que el VTSVI aumenta más que el VTDVI; el bucle se ve más alto y más estrecho.', d: true, n: 'Verdadero. La velocidad y la magnitud del acortamiento del sarcómero disminuyen y el VTSVI aumenta; al añadirse el retorno venoso, el VTDVI también aumenta, pero menos. El VS disminuye ligeramente. [[K1 s. 137]]' },
  ],
};
VERI.sorular['fiz31-2'] = {
  no: 2, kok: 'Sobre la contractilidad y el trabajo del corazón:', kagit: 'Paper A · fisiología, Capítulo 31', kaynak: '[[K1 s. 137–139]]',
  onermeler: [
    { t: 'El inotropismo positivo aumenta la pendiente de la relación presión-volumen telesistólica (ESPVR).', d: true, n: 'Verdadero. En el gráfico, la contractilidad se representa por la pendiente de la ESPVR; se modifica desde el exterior mediante el sistema nervioso autónomo, hormonas circulantes o fármacos inotrópicos positivos, y es independiente de la precarga y de la poscarga. [[K1 s. 137–138]]' },
    { t: 'Cuando aumenta la contractilidad, el VTDVI disminuye más que el VTSVI.', d: false, n: 'Falso. Ocurre lo contrario: el VTSVI disminuye de forma notable y, al añadirse el retorno venoso, el VTDVI solo disminuye ligeramente. El VS aumenta porque el VTSVI disminuye más. [[K1 s. 138]]' },
    { t: 'El área encerrada dentro del bucle representa el trabajo interno (trabajo de presión).', d: false, n: 'Falso. El área del bucle (presión × volumen) representa el trabajo externo, es decir, el trabajo sistólico. El trabajo interno es el área entre la ESPVR, la EDPVR y la línea de relajación isovolumétrica. [[K1 s. 138]]' },
    { t: 'El área presión-volumen (PVA) es la suma del trabajo externo y el interno, y muestra una correlación sorprendentemente buena con el consumo de O₂ del miocardio.', d: true, n: 'Verdadero. Queda una pequeña diferencia, porque un pequeño porcentaje del gasto energético del corazón no es trabajo mecánico, sino metabolismo basal. [[K1 s. 139]]' },
    { t: 'Un aumento de la poscarga reduce la necesidad miocárdica de O₂ aunque no aumente de forma notable el trabajo externo.', d: false, n: 'Falso. El aumento de la poscarga incrementa el trabajo interno; por eso aumenta la necesidad miocárdica de O₂. El aumento de la precarga incrementa el trabajo externo y el de la contractilidad también lo incrementa; en los tres casos aumenta la necesidad de O₂. [[K1 s. 139]]' },
  ],
};
VERI.sorular['fiz31-3'] = {
  no: 3, kok: 'Sobre el bucle del ventrículo derecho y el bucle en la insuficiencia cardíaca:', kagit: 'Paper A · fisiología, Capítulo 31', kaynak: '[[K1 s. 139–140]]',
  onermeler: [
    { t: 'El bucle del ventrículo derecho es aproximadamente rectangular, como el del ventrículo izquierdo normal.', d: false, n: 'Falso. El bucle del ventrículo derecho es característicamente triangular; el del ventrículo izquierdo es aproximadamente rectangular. [[K1 s. 136, 139]]' },
    { t: 'Aunque ambos ventrículos bombean el mismo volumen sistólico, el trabajo sistólico del ventrículo derecho equivale solo al 20–25% del que realiza el izquierdo.', d: true, n: 'Verdadero. Como la resistencia vascular pulmonar y la presión de la arteria pulmonar son bajas, el ventrículo derecho vence una poscarga mucho menor; el área del bucle es pequeña. [[K1 s. 139]]' },
    { t: 'En el ventrículo derecho, la eyección comienza al inicio de la sístole: poco después de que la presión empiece a subir, el volumen disminuye.', d: true, n: 'Verdadero. Por eso el bucle no tiene un tramo bien definido de contracción isovolumétrica y se parece a un triángulo. [[K1 s. 139]]' },
    { t: 'En la insuficiencia sistólica del ventrículo izquierdo, la pendiente de la ESPVR disminuye; el VTDVI y el VTSVI aumentan y el VS cae por debajo de lo normal.', d: true, n: 'Verdadero. La contractilidad disminuye, el ventrículo expulsa menos sangre de lo normal y queda más sangre de lo normal en su interior. [[K1 s. 140]]' },
    { t: 'En la insuficiencia diastólica del ventrículo izquierdo, la pendiente de la ESPVR disminuye y el VTDVI aumenta.', d: false, n: 'Falso. En la insuficiencia diastólica el problema es la disminución de la distensibilidad: la EDPVR sigue una trayectoria diferente (más empinada) y la ESPVR no cambia. La PTDVI aumenta y el VTDVI y el VS disminuyen. [[K1 s. 139–140]]' },
  ],
};

const D31_NAV = [
  ['d31-halka', 'Bucle del ventrículo izquierdo'], ['d31-yuk', 'Precarga, poscarga, contractilidad'], ['d31-is', 'El bucle y el trabajo del corazón'],
  ['d31-sag', 'Ventrículo derecho'], ['d31-yetmezlik', 'Insuficiencia cardíaca'],
  ['d31-p1', 'Part I'], ['d31-p2', 'Part II'], ['d31-ozet', 'Resumen'],
];

SAYFALAR['dersler/fizyoloji/31'] = {
  grup: 'dersler', eyebrow: 'Fisiología · Parte 3 · Fisiología cardiovascular · Capítulo 31', baslik: 'Bucles cardíacos de presión-volumen',
  lede: 'El bucle presión-volumen resume un ciclo cardíaco en un solo gráfico: su forma permite identificar el efecto de la precarga, la poscarga y la contractilidad, el trabajo del corazón y su necesidad de O₂, las particularidades del ventrículo derecho y el tipo de insuficiencia. [[K1 s. 136–140]]',
  html: `
<nav class="wrap ders-nav" aria-label="En este capítulo">${D31_NAV.map(([id, ad], i) => `<button type="button" data-scroll="${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="d31-halka">
  <h2>Bucle presión-volumen del ventrículo izquierdo</h2>
  <p class="intro">Cuando se representa la presión del ventrículo izquierdo (VI) frente a su volumen, un ciclo forma un bucle cerrado; en el VI normal el bucle es aproximadamente rectangular y se divide en cuatro fases. [[K1 s. 136]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Un ciclo a lo largo del bucle</h3></div>
    <div data-viz="f31_halka"></div>
    <p class="viz-cap" aria-live="polite"><b>Telediástole.</b> El ventrículo contiene 120 mL de sangre y su presión es baja (PTDVI). La válvula mitral está a punto de cerrarse. Pulse «Reproducir» o recorra las fases una a una. [[K1 s. 136]] [[K1 s. 119]]</p>
    <p class="viz-foot">Esquemático. VTDVI 120 mL, VTSVI 50 mL y VS 70 mL son valores típicos [[K1 s. 119]]; la presión arterial diastólica de 80 mmHg, la sistólica de 120 mmHg y la PTDVI ≈ 8 mmHg son representativas [[K1 s. 136]]. Para la cronología del ciclo cardíaco, véase el Capítulo 28 [[K1 s. 117–119]].</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>Los vértices son los eventos valvulares. En el vértice inferior derecho se cierra la válvula mitral; en el lado vertical de la <b>contracción isovolumétrica</b>, la presión sube hasta la presión arterial diastólica sin cambio de volumen y se abre la válvula aórtica. En la <b>eyección</b>, el volumen sistólico (VS) se expulsa a la aorta; la parte más alta del bucle corresponde a la presión arterial sistólica. En el vértice superior izquierdo se cierra la válvula aórtica; en el lado vertical de la <b>relajación isovolumétrica</b>, la presión vuelve a caer sin cambio de volumen, se abre la válvula mitral y el <b>llenado diastólico</b> prepara el ventrículo para la siguiente contracción. [[K1 s. 136]]</p>
    <p>El lado derecho del bucle es el volumen telediastólico (VTDVI), el izquierdo es el volumen telesistólico (VTSVI) y su anchura es el VS: 120 − 50 = 70 mL, fracción de eyección 70/120 ≈ 58%. [[K1 s. 119, 137]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d31-yuk">
  <h2>¿Cómo modifican el bucle la precarga, la poscarga y la contractilidad?</h2>
  <p class="intro">El bucle se sitúa entre dos líneas límite: el vértice telediastólico está sobre la curva EDPVR y el telesistólico sobre la recta ESPVR; los tres determinantes desplazan estos vértices en direcciones distintas. [[K1 s. 137–138]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Modifique los tres determinantes y observe el bucle</h3></div>
    <div data-viz="f31_yuk"></div>
    <p class="viz-cap" aria-live="polite"><b>Normal.</b> VTDVI 120 mL, VTSVI 50 mL, VS 70 mL. Seleccione una situación o modifique con los deslizadores la precarga, la poscarga y la contractilidad; el bucle tenue representa la situación normal. [[K1 s. 136–138]]</p>
    <p class="viz-foot">Modelo esquemático: la ESPVR es lineal y la EDPVR exponencial; la mitad de la sangre que queda en el ventrículo se suma al siguiente llenado (adición del retorno venoso). El sentido de los cambios se basa en el libro [[K1 s. 137–138]]; las cifras son representativas.</p>
  </div>
  <div class="tbl-wrap" style="margin-top:14px">
    <table class="tbl">
      <thead><tr><th>Cambio</th><th>Mecanismo</th><th>Bucle</th></tr></thead>
      <tbody>
        <tr><td><b>Precarga ↑</b><br>(VTDVI, volumen antes de la contracción)</td><td>Los sarcómeros más estirados en la diástole se contraen con más fuerza (ley de Starling). El aumento del gasto cardíaco eleva la presión aórtica, es decir, la poscarga. [[K1 s. 136–137]]</td><td>El VTDVI y el VS aumentan y el bucle se ensancha; el VTSVI aumenta ligeramente; la presión arterial sistólica y la diastólica aumentan ligeramente; la PTDVI aumenta a lo largo de la EDPVR. [[K1 s. 137]]</td></tr>
        <tr><td><b>Poscarga ↑</b><br>(p. ej., presión aórtica diastólica ↑)</td><td>La poscarga es la tensión que se desarrolla en la pared del VI durante la eyección: la fuerza que se opone al acortamiento del miocito. Cuando aumenta, la velocidad y la magnitud del acortamiento del sarcómero disminuyen, se expulsa menos sangre y el VTSVI aumenta; al añadirse el retorno venoso, el VTDVI aumenta, el VS aumenta por el mecanismo de Starling y el VTDVI se acerca a lo normal. [[K1 s. 137]]</td><td>La presión arterial sistólica y la diastólica aumentan; el aumento del VTSVI es mayor que el del VTDVI; el VS disminuye ligeramente; el bucle es más alto y estrecho. [[K1 s. 137–138]]</td></tr>
        <tr><td><b>Contractilidad ↑</b><br>(inotropismo positivo)</td><td>Se modifica desde el exterior mediante el sistema nervioso autónomo, hormonas circulantes o fármacos inotrópicos positivos; es independiente de la precarga y de la poscarga. Una contracción más fuerte expulsa sangre adicional. [[K1 s. 137–138]]</td><td>La pendiente de la ESPVR aumenta; el VTSVI disminuye; al añadirse el retorno venoso, el VTDVI disminuye ligeramente; el VS aumenta porque el VTSVI disminuye más. [[K1 s. 138]]</td></tr>
      </tbody>
    </table>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>La clave para leer la figura son los vértices. La precarga desplaza el vértice telediastólico hacia la derecha a lo largo de la EDPVR; la poscarga hace que la eyección termine a una presión más alta, con lo que el vértice telesistólico se desplaza hacia arriba y a la derecha sobre la misma ESPVR; la contractilidad, en cambio, hace más empinada la propia ESPVR y el vértice telesistólico se desplaza hacia la izquierda. En todos los casos el VS es la distancia horizontal entre los dos vértices. [[K1 s. 137–138]]</p>
    <p>La <b>EDPVR</b> (relación presión-volumen telediastólica) refleja la distensibilidad (compliancia) diastólica pasiva del VI. La distensibilidad no es lineal: más allá de cierta precarga, las proteínas elásticas y el tejido conjuntivo del miocardio alcanzan su límite elástico y la PTDVI aumenta bruscamente. [[K1 s. 137]]</p>
  </div>
  <div class="note plain" style="margin-top:12px"><b>Nota del Atlas.</b> En el ejemplo de la poscarga, el libro indica que el aumento del VTDVI «aumenta la contractilidad»; el mecanismo de Starling no modifica la contractilidad (la pendiente de la ESPVR), sino que aumenta la fuerza de contracción sobre la misma ESPVR. La contractilidad, como también dice el libro, es independiente de la precarga y de la poscarga.</div>
</section>

<section class="wrap blk ders-sec" id="d31-is">
  <h2>El bucle y el trabajo del corazón</h2>
  <p class="intro">El trabajo mecánico del corazón se mide con dos áreas: el interior del bucle indica el trabajo externo y el triángulo a la izquierda del bucle, entre la ESPVR y la EDPVR, indica el trabajo interno. [[K1 s. 138]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Trabajo externo, trabajo interno y necesidad de O₂</h3></div>
    <div data-viz="f31_is"></div>
    <p class="viz-cap" aria-live="polite"><b>Normal.</b> El área del bucle es el trabajo externo (trabajo sistólico); el área entre la ESPVR, la EDPVR y la línea de relajación isovolumétrica es el trabajo interno. La suma de ambos es la PVA. Aumente la precarga, la poscarga o la contractilidad: ¿qué área crece? [[K1 s. 138–139]]</p>
    <p class="viz-foot">Esquemático: las áreas se calculan a partir del modelo de la figura anterior y se muestran como porcentaje respecto a lo normal. El sentido de los cambios se basa en el libro [[K1 s. 139]].</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>El <b>trabajo externo</b> (trabajo sistólico) es la energía que se gasta para expulsar la sangre del ventrículo bajo presión; equivale al área dentro del bucle en un ciclo (presión × volumen). El <b>trabajo interno</b> («trabajo de presión») se gasta en la contracción isovolumétrica: como los miofilamentos no se acortan, esta energía potencial se convierte en calor en la diástole. [[K1 s. 138]]</p>
    <p>El trabajo total, es decir, el <b>área presión-volumen</b> (PVA), muestra una correlación sorprendentemente buena con el consumo de O₂ del miocardio. La mayor parte de la energía del corazón se destina al trabajo mecánico; un pequeño porcentaje corresponde al metabolismo basal, y de ahí viene la pequeña diferencia entre la PVA y el consumo de O₂. [[K1 s. 139]]</p>
    <p>En la figura, las dos áreas cambian de forma independiente; por eso es engañoso estimar la necesidad de O₂ mirando solo el trabajo sistólico. Los tres determinantes aumentan la necesidad de O₂: la precarga aumenta el trabajo externo; la poscarga puede no aumentar de forma notable el trabajo externo, pero aumenta el interno; la contractilidad puede no aumentar el trabajo interno, pero aumenta el externo. [[K1 s. 139]]</p>
  </div>
  <div class="note plain" style="margin-top:12px"><b>Nota del Atlas.</b> El libro define el trabajo externo como «energía cinética»; el área del bucle es trabajo presión-volumen, y la energía cinética que gana la sangre en reposo es solo ≈ 1% de ese trabajo. El trabajo interno (energía potencial) es, a su vez, la energía elástica que se almacena en el miocardio contraído al final de la sístole y se convierte en calor durante la relajación.</div>
</section>

<section class="wrap blk ders-sec" id="d31-sag">
  <h2>Bucle del ventrículo derecho</h2>
  <p class="intro">El ventrículo derecho (VD) expulsa el mismo volumen sistólico con una presión mucho menor; su bucle es característicamente triangular. [[K1 s. 139]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Dos ventrículos sobre el mismo eje</h3></div>
    <div data-viz="f31_sag"></div>
    <p class="viz-cap" aria-live="polite"><b>Misma escala.</b> Ambos ventrículos expulsan 70 mL, pero el bucle del VD queda como un pequeño triángulo en la base del bucle del VI: su área, es decir, su trabajo sistólico, equivale al 20–25% del que realiza el VI. Amplíe el bucle del VD y observe sus vértices. [[K1 s. 139]]</p>
    <p class="viz-foot">Esquemático: el bucle del VD se dibuja en el intervalo de 0–30 mmHg [[K1 s. 139]]; los valores de los vértices son representativos.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>En la figura, los dos bucles tienen la misma anchura y alturas muy diferentes: toda la diferencia procede de la presión. Como la resistencia vascular pulmonar y, por tanto, la presión de la arteria pulmonar son bajas, el VD vence una poscarga mucho menor. La eyección comienza al inicio de la sístole: poco después de que la presión del VD empiece a subir, el volumen disminuye, por lo que el bucle no tiene un lado isovolumétrico evidente. [[K1 s. 139]]</p>
    <p>En el VD, el trabajo sistólico constituye una fracción mayor del trabajo total que en el VI. Por ello, el VD claudica con más facilidad en la hipertensión pulmonar que el VI en la hipertensión sistémica. [[K1 s. 140]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d31-yetmezlik">
  <h2>El bucle en la insuficiencia cardíaca</h2>
  <p class="intro">La insuficiencia del ventrículo izquierdo puede ser sistólica, diastólica o mixta; la sistólica modifica la ESPVR y la diastólica modifica la EDPVR. [[K1 s. 140]] [[K1 s. 132]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>¿Qué línea límite está alterada?</h3></div>
    <div data-viz="f31_yetmezlik"></div>
    <p class="viz-cap" aria-live="polite"><b>Normal.</b> VTDVI 120 mL, VTSVI 50 mL, VS 70 mL, FE ≈ 58%. Seleccione insuficiencia sistólica o diastólica. [[K1 s. 119, 140]]</p>
    <p class="viz-foot">Modelo esquemático (el mismo que el anterior); no se muestran los mecanismos de compensación. El sentido de los cambios se basa en el libro [[K1 s. 139–140]]; en la insuficiencia sistólica la FE es inferior al 45% [[K1 s. 132]].</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>En ambas el VS disminuye, pero el bucle se altera en direcciones distintas: en la insuficiencia sistólica el bucle se desplaza a la derecha y se estrecha; en la diastólica su lado derecho se desplaza a la izquierda y el vértice inferior derecho (PTDVI) sube. Lo que las distingue es qué vértice se desplaza sobre qué línea límite. [[K1 s. 139–140]]</p>
  </div>
  <div class="cols" style="margin-top:14px">
    <div class="card"><span class="tag crit">Insuficiencia sistólica</span>
      <p style="margin-top:8px">La contractilidad disminuye: la pendiente de la ESPVR baja. El VI expulsa un VS inferior a lo normal, el VTSVI permanece más alto de lo normal y el VTDVI aumenta. [[K1 s. 140]]</p>
    </div>
    <div class="card"><span class="tag warn">Insuficiencia diastólica</span>
      <p style="margin-top:8px">La distensibilidad del VI disminuye: la EDPVR sigue una trayectoria diferente (más empinada) y la ESPVR no cambia. La PTDVI aumenta y el VTDVI y el VS disminuyen. [[K1 s. 139–140]]</p>
    </div>
  </div>
</section>

<section class="wrap blk ders-sec" id="d31-p1">
  <h2>En Part I</h2>
  <p class="intro">Las preguntas MTF suelen centrarse en las fases y los vértices del bucle, la dirección en que la precarga, la poscarga y la contractilidad modifican el VTDVI, el VTSVI y el VS, el significado de la EDPVR y la ESPVR, qué área es el trabajo externo y cuál el interno, la PVA y el consumo de O₂, la forma del bucle del ventrículo derecho y la diferencia entre la insuficiencia sistólica y la diastólica. Las preguntas siguientes se han escrito para este atlas.</p>
  <div class="viz"><div data-viz="mtf" data-q="fiz31-1"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="fiz31-2"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="fiz31-3"></div></div>
</section>

<section class="wrap blk ders-sec" id="d31-p2">
  <h2>En Part II (SOE 1)</h2>
  <div class="card soe-soru"><span class="tag basic">Pregunta de apertura · ejemplo</span><p style="margin-top:10px;font-size:18px"><b>«¿Podría dibujar y explicar el bucle presión-volumen del ventrículo izquierdo? ¿Cómo cambia el bucle cuando aumenta la poscarga? ¿Qué dice el bucle sobre el consumo miocárdico de O₂?»</b></p><p class="small muted" style="margin-top:6px">Pregunta escrita para este atlas, similar a la apertura de un SOE 1. Tiempo de preparación: 10 minutos.</p></div>
  <h3 style="margin:18px 0 10px">Esquema de respuesta</h3>
  <ol class="iskelet">
    <li><b>Ejes y cuatro fases.</b> El eje x es el volumen del VI (mL) y el eje y la presión del VI (mmHg). Llenado diastólico, contracción isovolumétrica, eyección, relajación isovolumétrica; en los vértices se cierra la mitral, se abre la aórtica, se cierra la aórtica y se abre la mitral. [[K1 s. 136]]</li>
    <li><b>Cifras.</b> VTDVI 120 mL, VTSVI 50 mL, VS 70 mL (la anchura del bucle), FE ≈ 58%; la válvula aórtica se abre a la presión diastólica y el pico de la eyección se alcanza a la presión arterial sistólica. [[K1 s. 119, 136–137]]</li>
    <li><b>Líneas límite.</b> La EDPVR es la distensibilidad diastólica pasiva y se eleva bruscamente a volúmenes grandes (proteínas elásticas, tejido conjuntivo); la pendiente de la ESPVR es la contractilidad. [[K1 s. 137–138]]</li>
    <li><b>Poscarga.</b> Tensión de la pared durante la eyección; cuando aumenta, la velocidad y la magnitud del acortamiento del sarcómero disminuyen, el VTSVI aumenta, con el retorno venoso el VTDVI aumenta menos; el VS baja ligeramente y el bucle es alto y estrecho. Compárela con la precarga (VTDVI ↑, el bucle se ensancha) y con la contractilidad (la ESPVR se hace más empinada, VTSVI ↓). [[K1 s. 137–138]]</li>
    <li><b>Trabajo y O₂.</b> El trabajo externo es el área del bucle y el interno es el área entre la ESPVR, la EDPVR y la línea de relajación isovolumétrica; su suma, la PVA, muestra una buena correlación con el consumo miocárdico de O₂ (el metabolismo basal explica la pequeña diferencia). La poscarga aumenta el trabajo interno; la precarga y la contractilidad aumentan el externo; los tres factores elevan la necesidad de O₂. [[K1 s. 138–139]]</li>
    <li><b>Amplíe.</b> El bucle del VD es triangular y de baja presión. El VD realiza un trabajo sistólico equivalente al 20–25% del que realiza el VI y tolera mal la hipertensión pulmonar. En la insuficiencia sistólica la ESPVR se aplana y en la diastólica la EDPVR se hace más empinada. [[K1 s. 139–140]]</li>
  </ol>
  <div class="cols" style="margin-top:16px">
    <div class="note"><b>Dibuje.</b> La guía recomienda empezar la respuesta con un diagrama [[S6 s. 11]]. Aquí lo que se dibuja es el propio bucle: rotule los ejes, trace la curva EDPVR en el borde inferior y la recta ESPVR que pasa por el vértice superior izquierdo, escriba los eventos valvulares en los cuatro vértices y VTSVI, VTDVI y VS en los lados. Para la poscarga, añada un segundo bucle más alto y estrecho sobre la misma ESPVR; sombree el triángulo del trabajo interno.</div>
    <div class="note plain"><b>Posibles preguntas adicionales.</b> ¿Cómo modifican el bucle el aumento de la precarga y el de la contractilidad? ¿Por qué la contractilidad es independiente de la precarga y de la poscarga? ¿Por qué la EDPVR se hace más empinada a volúmenes grandes? ¿Qué área es el trabajo externo y cuál el interno, y por qué la PVA no explica por completo el consumo de O₂? ¿Por qué el bucle del VD es triangular y por qué el VD tolera mal la hipertensión pulmonar? ¿Cómo se distinguen en el bucle la insuficiencia sistólica y la diastólica? Todas las respuestas están en las secciones anteriores. [[K1 s. 137–140]]</div>
  </div>
</section>

<section class="wrap blk ders-sec" id="d31-ozet">
  <h2>Resumen</h2>
  <ul class="ozet">
    <li>El bucle normal del VI es aproximadamente rectangular: llenado diastólico, contracción isovolumétrica, eyección y relajación isovolumétrica; su anchura es el VS (120 − 50 = 70 mL). [[K1 s. 136–137]] [[K1 s. 119]]</li>
    <li>La EDPVR muestra la distensibilidad pasiva y se hace más empinada más allá de cierta precarga; la pendiente de la ESPVR es la contractilidad. [[K1 s. 137–138]]</li>
    <li>Precarga ↑: VTDVI y VS ↑, VTSVI ligeramente ↑. Poscarga ↑: VTSVI ↑ más que el VTDVI, VS ligeramente ↓, bucle alto y estrecho. Contractilidad ↑: VTSVI ↓, VTDVI ligeramente ↓, VS ↑. [[K1 s. 137–138]]</li>
    <li>El trabajo externo es el área del bucle; el trabajo interno (trabajo de presión) es el área entre la ESPVR, la EDPVR y la línea de relajación isovolumétrica y se convierte en calor en la diástole. [[K1 s. 138]]</li>
    <li>PVA = trabajo externo + trabajo interno; muestra una buena correlación con el consumo miocárdico de O₂. La precarga y la contractilidad aumentan el trabajo externo y la poscarga el interno; los tres factores elevan la necesidad de O₂. [[K1 s. 139]]</li>
    <li>El bucle del VD es triangular y de baja presión, y la eyección comienza pronto; su trabajo sistólico equivale al 20–25% del que realiza el VI, pero representa una fracción mayor del trabajo total que en el VI, por lo que el VD claudica con facilidad en la hipertensión pulmonar. [[K1 s. 139–140]]</li>
    <li>Insuficiencia sistólica: la ESPVR se aplana, VTDVI y VTSVI ↑, VS ↓. Insuficiencia diastólica: la EDPVR se hace más empinada, la ESPVR no cambia, PTDVI ↑, VTDVI y VS ↓. [[K1 s. 139–140]]</li>
  </ul>
  <div data-viz="tamam" data-bolum="31"></div>
  <nav class="ders-gec" aria-label="Entre capítulos">
    <a href="#/dersler/fizyoloji/30">← Capítulo 30 · Ley de Starling y disfunción cardíaca</a>
    <a href="#/dersler/fizyoloji/32">Siguiente: Capítulo 32 · Isquemia cardíaca →</a>
  </nav>
</section>`,
};
