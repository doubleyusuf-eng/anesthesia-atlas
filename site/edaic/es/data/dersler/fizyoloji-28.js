/* Fizyoloji Bölüm 28 · Kardiyak siklus (K1 İngilizce baskı s. 117–120).
   Ders metni, sorular ve bileşen açıklamaları bu atlas için yazılmıştır; kitaptan metin, tablo ya da şekil kopyalanmaz.
   Her olgusal bilgi K1 sayfa işaretiyle İngilizce özgün sayfaya bağlıdır. Bileşen tarifleri: docs/tasarim/fiz28.md */
VERI.sorular = VERI.sorular || {};
VERI.sorular['fiz28-1'] = {
  no: 1, kok: 'Sobre las etapas y los eventos del ciclo cardiaco:', kagit: 'Paper A · fisiología, Capítulo 28', kaynak: '[[K1 s. 117]]',
  onermeler: [
    { t: 'La diástole consta de cuatro etapas: relajación isovolumétrica, llenado ventricular rápido, llenado ventricular lento y contracción auricular.', d: true, n: 'Verdadero. La sístole, por su parte, consta de dos etapas: contracción isovolumétrica y eyección. [[K1 s. 117]]' },
    { t: 'En el ejercicio, con la diástole acortada, la contracción auricular puede aportar hasta el 40% del llenado ventricular.', d: true, n: 'Verdadero. En reposo la «patada» auricular aporta solo el 10% del llenado y el 90% fluye de forma pasiva; en el ejercicio su aportación llega hasta el 40%. [[K1 s. 117]]' },
    { t: 'El primer ruido cardiaco (S1) se oye cuando la presión ventricular supera la presión aórtica y se abren las válvulas semilunares.', d: false, n: 'Falso. S1 se produce por el cierre de las válvulas AV cuando la presión ventricular supera la auricular; como la válvula mitral se cierra algo antes que la tricúspide, S1 se desdobla. El cierre de las válvulas semilunares origina S2. [[K1 s. 117–118]]' },
    { t: 'La contracción isovolumétrica es la etapa, desde el cierre de las válvulas AV hasta la apertura de las semilunares, en la que la presión ventricular aumenta sin cambio de volumen.', d: true, n: 'Verdadero. Esta fase sigue al complejo QRS en el ECG; el impulso ha atravesado el nodo AV y se ha propagado a los ventrículos por el sistema de His–Purkinje. [[K1 s. 117]]' },
    { t: 'La presión generada por la contracción auricular se transmite de vuelta a las venas cavas y a las venas pulmonares, porque estas no tienen válvulas.', d: true, n: 'Verdadero. Esta presión se ve como la onda a en la curva de presión auricular. El volumen ventricular al final de la contracción auricular es el volumen telediastólico. [[K1 s. 117]]' },
  ],
};
VERI.sorular['fiz28-2'] = {
  no: 2, kok: 'Sobre la onda de presión auricular y los ruidos cardiacos:', kagit: 'Paper A · fisiología, Capítulo 28', kaynak: '[[K1 s. 118–119]]',
  onermeler: [
    { t: 'El descenso x es la caída de la presión auricular cuando, al abrirse las válvulas AV, la sangre pasa de la aurícula al ventrículo.', d: false, n: 'Falso. Ese es el descenso y. El descenso x se produce en la eyección: la contracción del ventrículo derecho tira de la válvula tricúspide hacia abajo, la aurícula derecha se alarga, su presión cae a cero y la aurícula se llena con rapidez. [[K1 s. 118–119]]' },
    { t: 'La onda c corresponde al abombamiento de la válvula tricúspide hacia la aurícula derecha por el aumento de la presión ventricular durante la contracción isovolumétrica.', d: true, n: 'Verdadero. En el lado izquierdo, el aumento de la presión del ventrículo izquierdo también abomba la válvula mitral hacia la aurícula izquierda. [[K1 s. 118]]' },
    { t: 'La onda v es el ascenso lento de la presión auricular, por el retorno venoso desde los pulmones y las venas cavas, durante la sístole tardía y la relajación isovolumétrica.', d: true, n: 'Verdadero. La onda v asciende hasta que se abren las válvulas AV; al abrirse comienza el descenso y. [[K1 s. 119]]' },
    { t: 'La inspiración hace que la válvula pulmonar se cierre antes que la aórtica y produce el desdoblamiento fisiológico de S2.', d: false, n: 'Falso. Normalmente la válvula aórtica se cierra algo antes que la pulmonar; la inspiración acentúa esta diferencia, sobre todo en jóvenes: desdoblamiento fisiológico de S2. [[K1 s. 118]]' },
    { t: 'La muesca dicrótica de la curva de presión aórtica indica la apertura de la válvula mitral.', d: false, n: 'Falso. La muesca dicrótica indica el cierre de la válvula aórtica; según el libro, es una deflexión positiva producida por el retroceso elástico de la válvula y de la aorta. [[K1 s. 118]]' },
  ],
};
VERI.sorular['fiz28-3'] = {
  no: 3, kok: 'Sobre el volumen sistólico, la frecuencia cardiaca y la valvulopatía:', kagit: 'Paper A · fisiología, Capítulo 28', kaynak: '[[K1 s. 119–120]]',
  onermeler: [
    { t: 'En una persona con VTDVI de 120 mL y VTSVI de 50 mL, la fracción de eyección es de aproximadamente 42%.', d: false, n: 'Falso. VS = 120 − 50 = 70 mL; FE = VS / VTDVI = 70 / 120 ≈ 58%. El intervalo normal de la FE es 55–70%. [[K1 s. 119]]' },
    { t: 'Con una frecuencia cardiaca de 200 lpm, un ciclo cardiaco dura aproximadamente 0,3 s y la diástole se acorta a unos 0,15 s.', d: true, n: 'Verdadero. La sístole también dura 0,15 s. En reposo (FC 75 lpm) el ciclo dura 0,8 s, la sístole 0,3 s y la diástole 0,5 s; una diástole tan corta limita el llenado. [[K1 s. 119]]' },
    { t: 'Según la fórmula FCmáx = 208 − (0,7 × edad), la frecuencia cardiaca máxima de una persona de 80 años es de 152 lpm.', d: true, n: 'Verdadero. A los 20 años es de 194 lpm. Con la edad disminuye la distensibilidad del VI, por lo que la velocidad de llenado en la fase de llenado rápido cae y la frecuencia máxima se reduce. [[K1 s. 120]]' },
    { t: 'En la estenosis aórtica la frecuencia cardiaca objetivo es de 90–110 lpm; una diástole corta facilita la eyección a través de la válvula estenótica.', d: false, n: 'Falso. En la estenosis aórtica el objetivo es una frecuencia baja/normal (50–70 lpm): da tiempo para la eyección sistólica a través de la válvula estenótica. El objetivo de 90–110 lpm corresponde a la insuficiencia aórtica y mitral. [[K1 s. 120]]' },
    { t: 'Si aparece FA durante la cirugía en un paciente con estenosis mitral, está indicada la cardioversión urgente.', d: true, n: 'Verdadero. En la estenosis mitral debe mantenerse el ritmo sinusal; una frecuencia baja/normal (50–70 lpm) da tiempo para el llenado del VI a través de la válvula estenótica. [[K1 s. 120]]' },
  ],
};

const D28_NAV = [
  ['d28-tanim', 'Etapas'], ['d28-olaylar', 'Eventos'], ['d28-dalga', 'Ondas y ruidos'],
  ['d28-hacim', 'VS y FE'], ['d28-hiz', 'Frecuencia cardiaca y edad'], ['d28-kapak', 'Valvulopatía'],
  ['d28-p1', 'Part I'], ['d28-p2', 'Part II'], ['d28-ozet', 'Resumen'],
];

SAYFALAR['dersler/fizyoloji/28'] = {
  grup: 'dersler', eyebrow: 'Fisiología · Parte 3 · Fisiología cardiovascular · Capítulo 28', baslik: 'Ciclo cardiaco',
  lede: 'El ciclo cardiaco es toda la secuencia de eventos fisiológicos que ocurren en el corazón desde el inicio de un latido hasta el inicio del siguiente. Este capítulo trata las fases, las curvas de presión y los ruidos cardiacos, el volumen sistólico y la fracción de eyección, el efecto de la frecuencia cardiaca y de la edad sobre el llenado, y los objetivos hemodinámicos en la valvulopatía. [[K1 s. 117–120]]',
  html: `
<nav class="wrap ders-nav" aria-label="En este capítulo">${D28_NAV.map(([id, ad], i) => `<button type="button" data-scroll="${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="d28-tanim">
  <h2>Dos fases, seis etapas</h2>
  <p class="intro">El ciclo consta de dos fases: la diástole, en la que los ventrículos se relajan y se llenan de sangre, y la sístole, en la que se contraen y expulsan la sangre a la aorta y a la arteria pulmonar. [[K1 s. 117]]</p>
  <div class="viz">
    <div class="viz-head"><h3>El reloj del ciclo: seis etapas en 0,8 segundos</h3></div>
    <div data-viz="f28_halka"></div>
    <p class="viz-cap" aria-live="polite"><b>Reposo, FC 75 lpm.</b> Un ciclo dura 0,8 s: sístole 0,3 s, diástole 0,5 s. Pulse una etapa: se ve el estado de las válvulas y el cambio del volumen ventricular. [[K1 s. 119]]</p>
    <p class="viz-foot">Las duraciones de la sístole y de la diástole proceden del libro [[K1 s. 119]]; las duraciones de cada etapa son esquemáticas.</p>
  </div>
  <div class="blk-body" style="margin-top:14px">
    <p>La diástole tiene cuatro etapas: relajación isovolumétrica, llenado ventricular rápido, llenado ventricular lento y contracción auricular. La sístole tiene dos: contracción isovolumétrica y eyección. En las dos etapas isovolumétricas todas las válvulas están cerradas: la presión del ventrículo cambia, pero su volumen no. [[K1 s. 117–119]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d28-olaylar">
  <h2>Los eventos paso a paso: presiones, válvulas, ECG</h2>
  <p class="intro">El ciclo se describe tradicionalmente a partir de la diástole tardía, con aurículas y ventrículos relajados y las válvulas auriculoventriculares (AV) abiertas; cada válvula se abre o se cierra en el momento en que se invierte el gradiente de presión entre sus dos lados. [[K1 s. 117–119]]</p>
  <div class="viz">
    <div class="viz-head"><h3>Diagrama del ciclo cardiaco: siga las seis etapas</h3></div>
    <div data-viz="f28_wiggers"></div>
    <p class="viz-cap" aria-live="polite"><b>1 · Llenado ventricular lento.</b> La presión auricular es algo mayor que la ventricular; las válvulas AV están abiertas y la sangre pasa lentamente de la aurícula al ventrículo. Siga las etapas con el botón Siguiente. [[K1 s. 117]]</p>
    <p class="viz-foot">Modelo esquemático: ciclo de 0,8 s (FC 75 lpm) [[K1 s. 119]]; se modela la presión de la aurícula izquierda para la válvula mitral. El libro muestra la presión de la aurícula derecha [[K1 s. 118]]; volúmenes: VTDVI 120 mL, VTSVI 50 mL [[K1 s. 119]].</p>
  </div>
  <div class="tbl-wrap" style="margin:14px 0">
    <table class="tbl">
      <thead><tr><th>Etapa</th><th>Evento desencadenante</th><th>Válvulas</th><th>Volumen ventricular</th><th>ECG, ruido, onda</th></tr></thead>
      <tbody>
        <tr><th>Llenado lento</th><td>presión auricular algo mayor que la ventricular</td><td>AV abiertas</td><td>aumenta lentamente</td><td>—</td></tr>
        <tr><th>Contracción auricular</th><td>el impulso del nodo SA se propaga a las aurículas</td><td>AV abiertas</td><td>última aportación → volumen telediastólico</td><td>P; onda a</td></tr>
        <tr><th>Contracción isovolumétrica</th><td>presión ventricular &gt; auricular → se cierran las AV</td><td>todas cerradas</td><td>constante</td><td>QRS; S1; onda c</td></tr>
        <tr><th>Eyección</th><td>presión ventricular &gt; aorta y arteria pulmonar → se abren las semilunares</td><td>semilunares abiertas</td><td>primero disminuye rápido, luego lento → volumen telesistólico</td><td>T; descenso x</td></tr>
        <tr><th>Relajación isovolumétrica</th><td>presión ventricular &lt; aorta y arteria pulmonar → se cierran las semilunares</td><td>todas cerradas</td><td>constante</td><td>S2; muesca dicrótica; onda v</td></tr>
        <tr><th>Llenado rápido</th><td>presión auricular &gt; ventricular → se abren las AV</td><td>AV abiertas</td><td>aumenta con rapidez</td><td>descenso y; (S3)</td></tr>
      </tbody>
    </table>
  </div>
  <div class="blk-body">
    <p>El impulso nace de la despolarización espontánea de las células marcapasos del nodo SA (Capítulo 57), se propaga con rapidez a las aurículas, atraviesa el nodo AV y se conduce a los ventrículos por el sistema de His–Purkinje. La contracción auricular («patada auricular») expulsa al ventrículo la mayor parte de la sangre que queda en la aurícula, pero en reposo aporta solo el 10% del llenado; el 90% fluye de forma pasiva. En el ejercicio, con la diástole acortada, su aportación puede aumentar al 40%. [[K1 s. 117]]</p>
    <p>En la contracción isovolumétrica la presión aumenta con rapidez; la pendiente de este ascenso en la figura refleja la contractilidad. Al comienzo de la eyección el flujo es rápido; cuando los miocitos empiezan a repolarizarse, la fuerza de contracción disminuye. Tras el cierre de las válvulas semilunares, la presión del ventrículo tarda un breve tiempo en bajar por debajo de la de la aurícula. En el llenado rápido el ventrículo sigue relajándose, por lo que su presión continúa descendiendo y la sangre fluye con rapidez. [[K1 s. 117–119]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d28-dalga">
  <h2>Onda de presión auricular y ruidos cardiacos</h2>
  <p class="intro">Las tres ondas (a, c, v) y los dos descensos (x, y) de la curva de presión auricular, junto con los ruidos cardiacos, se corresponden exactamente con los eventos mecánicos de las válvulas y del ventrículo. [[K1 s. 117–119]]</p>
  <div class="viz">
    <div class="viz-head"><h3>¿A qué eventos corresponden a, c, x, v, y, S1, S2 y S3?</h3></div>
    <div data-viz="f28_dalga"></div>
    <p class="viz-cap" aria-live="polite"><b>Onda a.</b> La presión de la contracción auricular se transmite de vuelta a las venas cavas y a las venas pulmonares, porque estas no tienen válvulas. Pulse otra onda u otro ruido. [[K1 s. 117]]</p>
    <p class="viz-foot">Curva esquemática; las amplitudes y los intervalos no están a escala. La figura del libro muestra la presión auricular derecha [[K1 s. 118]].</p>
  </div>
  <div class="blk-body" style="margin-top:14px">
    <p><b>Onda c:</b> el aumento de la presión del ventrículo derecho durante la contracción isovolumétrica abomba la válvula tricúspide hacia la aurícula derecha (a la izquierda, la mitral hacia la aurícula izquierda). <b>Descenso x:</b> en la eyección el ventrículo derecho tira de la válvula tricúspide hacia abajo; la aurícula derecha se alarga, su presión cae a cero y la aurícula se llena con rapidez. <b>Onda v:</b> durante la sístole tardía y la relajación isovolumétrica, la sangre que llega desde los pulmones y las venas cavas eleva lentamente la presión auricular. <b>Descenso y:</b> la presión auricular cae al abrirse las válvulas AV. [[K1 s. 118–119]]</p>
    <p><b>S1</b> es el cierre de las válvulas AV; como la mitral se cierra algo antes que la tricúspide, S1 se desdobla. <b>S2</b> es el cierre de las válvulas semilunares; la válvula aórtica se cierra algo antes que la pulmonar y la inspiración aumenta esta diferencia (sobre todo en jóvenes): desdoblamiento fisiológico de S2. El cierre de la válvula aórtica se ve en la curva aórtica como la <b>muesca dicrótica</b>; según el libro, es una deflexión positiva producida por el retroceso elástico de la válvula y de la aorta. [[K1 s. 117–118]]</p>
    <p>El llenado es normalmente silencioso. Cuando un mayor volumen de sangre auricular (p. ej., en la insuficiencia mitral) llega a un ventrículo izquierdo (VI) con baja distensibilidad (compliancia), por ejemplo, tras un infarto de miocardio o en la miocardiopatía dilatada, la pared ventricular vibra: <b>S3</b>. [[K1 s. 119]]</p>
  </div>
  <div class="note plain" style="margin-top:12px"><b>Nota del Atlas.</b> En la curva de presión aórtica, un breve reflujo durante el cierre de la válvula forma primero una pequeña depresión (incisura); la deflexión positiva a la que se refiere el libro es la pequeña onda, debida al retroceso, que sigue inmediatamente.</div>
</section>

<section class="wrap blk ders-sec" id="d28-hacim">
  <h2>Volumen sistólico y fracción de eyección</h2>
  <p class="intro">El volumen sistólico (VS) es el volumen de sangre que el VI expulsa en cada latido: el volumen previo a la contracción (volumen telediastólico del ventrículo izquierdo, VTDVI) menos el volumen que queda tras la contracción (volumen telesistólico del ventrículo izquierdo, VTSVI). [[K1 s. 119]]</p>
  <div class="viz">
    <div class="viz-head"><h3>Modifique el VTDVI y el VTSVI: VS y FE</h3></div>
    <div data-viz="f28_hacim"></div>
    <p class="viz-cap" aria-live="polite"><b>Valores típicos, varón de 70 kg.</b> VTDVI 120 mL, VTSVI 50 mL: VS = 120 − 50 = 70 mL; FE = 70 / 120 ≈ 58%. Mueva los deslizadores; el color cambia cuando el valor sale del intervalo normal. [[K1 s. 119]]</p>
    <p class="viz-foot">El dibujo del ventrículo es esquemático; los cálculos se hacen con las dos ecuaciones del libro [[K1 s. 119]].</p>
  </div>
  <div class="blk-body" style="margin-top:14px">
    <p>La fracción de eyección (FE), de uso habitual, es la proporción de la sangre del VI que se expulsa en cada latido: FE = VS / VTDVI. El intervalo normal del VS es 55–100 mL, pero depende del tamaño corporal de la persona; el intervalo normal de la FE es 55–70%. [[K1 s. 119]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d28-hiz">
  <h2>Importancia clínica: frecuencia cardiaca, edad y llenado</h2>
  <p class="intro">Dado que el gasto cardiaco se calcula como GC = FC × VS (Capítulo 29), cabe esperar que aumente al subir la frecuencia cardiaca. Sin embargo, este aumento de frecuencia acorta la diástole, y el VI se llena solo en diástole, con la presión baja y la válvula mitral abierta. [[K1 s. 119]]</p>
  <div class="viz">
    <div class="viz-head"><h3>Frecuencia cardiaca y edad: ¿cuánto tiempo queda para la diástole?</h3></div>
    <div data-viz="f28_hiz"></div>
    <p class="viz-cap" aria-live="polite"><b>Reposo, FC 75 lpm.</b> Ciclo de 0,8 s: sístole 0,3 s, diástole 0,5 s. Aumente la frecuencia, cambie la edad o active la FA. [[K1 s. 119]]</p>
    <p class="viz-foot">Las duraciones de la sístole y de la diástole se trazan por interpolación lineal entre los dos puntos del libro (FC 75 y 200); la contribución auricular y la banda del gasto cardiaco son esquemáticas/cualitativas [[K1 s. 119–120]].</p>
  </div>
  <div class="blk-body" style="margin-top:14px">
    <p>En un deportista joven en ejercicio máximo la FC puede ser de 200 lpm: el ciclo dura 0,3 s, y la sístole y la diástole 0,15 s cada una. Una diástole tan corta limita el llenado y disminuyen el VS y el GC. Cuando la FC cae por debajo de 40 lpm, el GC también disminuye, aunque el VS aumente moderadamente (hasta 80–90 mL) por el mayor tiempo de llenado. En la mayoría de las personas lo óptimo es el ritmo sinusal a 50–150 lpm. [[K1 s. 119]]</p>
    <p>Con la edad disminuye la distensibilidad de la aorta y aumenta la poscarga; el VI responde con hipertrofia y su distensibilidad disminuye. La relajación diastólica también pierde eficacia, la distensibilidad baja aún más y la velocidad de llenado en la fase de llenado rápido se reduce. Por eso la frecuencia máxima baja con la edad: FC<sub>máx</sub> = 208 − (0,7 × edad); 194 lpm a los 20 años y 152 lpm a los 80. [[K1 s. 119–120]]</p>
    <p>La fibrosis auricular predispone a la fibrilación auricular (FA). Al avanzar la edad, la contracción auricular aporta hasta el 40% del VTDVI; cuando aparece una FA, en la que no hay contracción auricular, el GC puede caer de forma notable y una insuficiencia cardiaca previamente bien tolerada puede descompensarse. [[K1 s. 119–120]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d28-kapak">
  <h2>Importancia clínica: valvulopatía y anestesia</h2>
  <p class="intro">En la valvulopatía, el manejo perioperatorio exige comprender la fisiología cardiovascular alterada y los efectos de los fármacos anestésicos y de la ventilación con presión positiva; las que más preocupan son las estenosis, porque el GC es relativamente fijo y los cambios de la RVS no pueden compensarse. [[K1 s. 120]]</p>
  <div class="viz">
    <div class="viz-head"><h3>Cuatro lesiones, cuatro conjuntos de objetivos</h3></div>
    <div data-viz="f28_kapak"></div>
    <p class="viz-cap" aria-live="polite"><b>Estenosis aórtica.</b> La sangre se expulsa durante la sístole a través de la válvula estrecha: el objetivo es mantener una frecuencia baja/normal que dé tiempo a la eyección sistólica, el ritmo sinusal y la RVS. Elija otra lesión. [[K1 s. 120]]</p>
    <p class="viz-foot">Corazón esquemático; las flechas de flujo indican solo la dirección. En las cuatro lesiones se mantiene la normovolemia [[K1 s. 120]].</p>
  </div>
  <div class="tbl-wrap" style="margin:14px 0">
    <table class="tbl">
      <thead><tr><th></th><th>Frecuencia cardiaca</th><th>Ritmo</th><th>RVS</th><th>Además</th></tr></thead>
      <tbody>
        <tr><th>Estenosis aórtica</th><td>baja/normal, 50–70 lpm: tiempo para la eyección sistólica a través de la válvula estenótica</td><td>sinusal: la FA altera gravemente el llenado del VI y se tolera mal</td><td>evitar descensos bruscos: el GC es relativamente fijo y la hipotensión puede comprometer la perfusión coronaria</td><td>según el libro, el bloqueo neuroaxial está contraindicado; los fármacos se titulan con cuidado</td></tr>
        <tr><th>Estenosis mitral</th><td>baja/normal, 50–70 lpm: tiempo para el llenado del VI a través de la válvula estenótica</td><td>mantener el ritmo sinusal. Cardioversión urgente si la FA causa inestabilidad hemodinámica</td><td>mantener: el GC es relativamente fijo</td><td>evitar hipercapnia, acidosis e hipoxia (hipertensión pulmonar)</td></tr>
        <tr><th>Insuficiencia aórtica<br><span class="small muted">«lleno, rápido, adelante»</span></th><td>alta/normal, 90–110 lpm: una diástole corta reduce la fracción regurgitante</td><td>—</td><td>baja: aumenta el flujo anterógrado y disminuye la fracción regurgitante</td><td>mantener la contractilidad</td></tr>
        <tr><th>Insuficiencia mitral</th><td>alta/normal, 90–110 lpm: según el libro, una diástole corta reduce la fracción regurgitante</td><td>—</td><td>baja: se mantiene el flujo anterógrado y disminuye la fracción regurgitante</td><td>evitar hipercapnia, acidosis e hipoxia (hipertensión pulmonar)</td></tr>
      </tbody>
    </table>
  </div>
  <div class="note plain" style="margin-top:12px"><b>Nota del Atlas.</b> El libro recomienda la cardioversión urgente ante la FA intraoperatoria en la estenosis mitral [[K1 s. 120]]. Según la AHA 2025, se requiere cardioversión eléctrica inmediata si la FA con respuesta ventricular rápida causa inestabilidad hemodinámica. En pacientes estables, la decisión depende del contexto clínico.<br>En la práctica actual, la estenosis aórtica no se considera una contraindicación absoluta para el bloqueo neuroaxial: se evita la raquianestesia en dosis única, que provoca un descenso brusco de la RVS, y puede usarse con cuidado una epidural titulada lentamente o una técnica combinada espinal–epidural.</div>
  <div class="note plain" style="margin-top:12px"><b>Nota del Atlas.</b> En la insuficiencia mitral el reflujo ocurre en la sístole y no en la diástole; la ventaja de una frecuencia alta/normal es que evita que, con bradicardia, el llenado prolongado dilate en exceso el VI y aumente el volumen regurgitante.</div>
</section>

<section class="wrap blk ders-sec" id="d28-p1">
  <h2>En la Part I</h2>
  <p class="intro">Las preguntas MTF de este capítulo se centran sobre todo en secuencias y cifras: las cuatro etapas de la diástole y las dos de la sístole, el orden de presiones con el que se abre y se cierra cada válvula, la aportación de la contracción auricular al llenado en reposo y en ejercicio, el origen de S1, S2 y S3 y de las ondas a, c, x, v, y, el desdoblamiento fisiológico, la muesca dicrótica, las ecuaciones del VS y de la FE con sus valores típicos, las duraciones del ciclo con FC 75 y 200, la fórmula de la FC<sub>máx</sub>, los efectos de la edad y los objetivos de las cuatro lesiones valvulares. Las preguntas siguientes se han escrito para este atlas.</p>
  <div class="viz"><div data-viz="mtf" data-q="fiz28-1"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="fiz28-2"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="fiz28-3"></div></div>
</section>

<section class="wrap blk ders-sec" id="d28-p2">
  <h2>En la Part II (SOE 1)</h2>
  <div class="card soe-soru"><span class="tag basic">Pregunta de apertura · ejemplo</span><p style="margin-top:10px;font-size:18px"><b>«Explique el ciclo cardiaco dibujando un diagrama. ¿Cuándo se abren y se cierran las válvulas y de dónde proceden los ruidos cardiacos y las ondas de presión auricular? ¿Qué le ocurre al llenado ventricular cuando aumenta la frecuencia cardiaca?»</b></p><p class="small muted" style="margin-top:6px">Pregunta escrita para este atlas, similar a una apertura de SOE 1. Tiempo de preparación: 10 minutos.</p></div>
  <h3 style="margin:18px 0 10px">Esquema de respuesta</h3>
  <ol class="iskelet">
    <li><b>Definición.</b> Toda la secuencia de eventos desde el inicio de un latido hasta el inicio del siguiente; diástole (relajación isovolumétrica, llenado rápido, llenado lento, contracción auricular) y sístole (contracción isovolumétrica, eyección). En reposo dura 0,8 s: sístole 0,3 s, diástole 0,5 s. [[K1 s. 117, 119]]</li>
    <li><b>Empiece por la diástole tardía.</b> En el llenado lento las válvulas AV están abiertas; el impulso del nodo SA (P) inicia la contracción auricular: 10% del llenado en reposo, hasta 40% en el ejercicio; onda a; al final, el volumen telediastólico. [[K1 s. 117]]</li>
    <li><b>Sístole.</b> QRS, la presión ventricular supera la auricular: se cierran las válvulas AV (S1, la mitral primero), contracción isovolumétrica (onda c; la pendiente del ascenso refleja la contractilidad). Cuando la presión supera la de la aorta y la arteria pulmonar se abren las válvulas semilunares: eyección, descenso x; con la repolarización la fuerza disminuye. [[K1 s. 117–118]]</li>
    <li><b>Final de la sístole y diástole.</b> Cuando la presión ventricular baja por debajo de la aórtica se cierran las válvulas semilunares (S2, la aórtica primero; desdoblamiento fisiológico en la inspiración; muesca dicrótica), volumen telesistólico. Relajación isovolumétrica y onda v; al abrirse las válvulas AV, llenado rápido y descenso y; causas de S3. [[K1 s. 118–119]]</li>
    <li><b>Volúmenes.</b> VS = VTDVI − VTSVI = 120 − 50 = 70 mL (normal 55–100); FE = VS / VTDVI ≈ 58% (normal 55–70%). [[K1 s. 119]]</li>
    <li><b>Frecuencia cardiaca y edad.</b> Con FC 200 el ciclo dura 0,3 s y la diástole 0,15 s: el llenado se limita y disminuyen el VS y el GC; con FC &lt; 40 el GC también disminuye, aunque el VS suba a 80–90 mL; lo óptimo es el ritmo sinusal a 50–150 lpm. Con la edad disminuye la distensibilidad, FC<sub>máx</sub> = 208 − 0,7 × edad, la contribución de la contracción auricular aumenta hasta el 40% y la FA reduce el gasto. [[K1 s. 119–120]]</li>
    <li><b>Vínculo clínico.</b> En las estenosis, frecuencia baja/normal y ritmo sinusal (en la estenosis aórtica, mantener la RVS; en la estenosis mitral, evitar lo que desencadene hipertensión pulmonar); en las insuficiencias, frecuencia alta/normal y RVS baja. [[K1 s. 120]]</li>
  </ol>
  <div class="cols" style="margin-top:16px">
    <div class="note"><b>Dibuje.</b> La guía recomienda empezar la respuesta con un diagrama [[S6 s. 11]]. Aquí el dibujo esperado es el diagrama del ciclo cardiaco: presión aórtica, ventricular izquierda y auricular sobre un eje de tiempo común, y debajo el ECG y los ruidos cardiacos. Marque los cuatro puntos de cruce en los que se abren y se cierran las válvulas, sombree las dos etapas isovolumétricas y nombre las ondas a, c, x, v, y en la curva auricular y la muesca dicrótica en la curva aórtica.</div>
    <div class="note plain"><b>Posibles preguntas adicionales.</b> ¿Qué válvulas están abiertas en la contracción isovolumétrica? ¿Por qué se desdobla S2 en la inspiración? ¿Cómo se produce el descenso x? ¿Cómo se calcula la FE y cuál es su valor normal? ¿Por qué cae el GC con FC 200? ¿Por qué la FA descompensa la insuficiencia cardiaca en un paciente de edad avanzada? ¿Por qué son opuestos los objetivos de frecuencia en la estenosis aórtica y en la insuficiencia aórtica? Todas las respuestas están en las secciones anteriores. [[K1 s. 117–120]]</div>
  </div>
</section>

<section class="wrap blk ders-sec" id="d28-ozet">
  <h2>Resumen</h2>
  <ul class="ozet">
    <li>El ciclo cardiaco comprende los eventos desde el inicio de un latido hasta el inicio del siguiente: la diástole tiene cuatro etapas (relajación isovolumétrica, llenado rápido, llenado lento, contracción auricular) y la sístole dos (contracción isovolumétrica, eyección). [[K1 s. 117]]</li>
    <li>Las válvulas se abren y se cierran cuando cambia el orden de las presiones: el cierre de las válvulas AV es S1; el cierre de las semilunares es S2 y la muesca dicrótica; en las dos etapas isovolumétricas intermedias el volumen es constante. [[K1 s. 117–118]]</li>
    <li>La contracción auricular aporta el 10% del llenado en reposo y hasta el 40% en el ejercicio y en edades avanzadas; la FA elimina esta aportación. [[K1 s. 117, 120]]</li>
    <li>Curva auricular: a es la contracción auricular, c el abombamiento de la tricúspide, x la tracción de la válvula hacia abajo durante la eyección, v el llenado por el retorno venoso, «y» corresponde a la apertura de las válvulas AV. S3 se oye cuando un mayor volumen auricular llega a un VI de baja distensibilidad. [[K1 s. 117–119]]</li>
    <li>VS = VTDVI − VTSVI (típico 120 − 50 = 70 mL; normal 55–100 mL); FE = VS / VTDVI (≈ 58%; normal 55–70%). [[K1 s. 119]]</li>
    <li>Con FC 75 el ciclo dura 0,8 s (diástole 0,5 s) y con FC 200, 0,3 s (diástole 0,15 s); con frecuencias muy altas y por debajo de 40 lpm el GC cae, y el ritmo sinusal a 50–150 lpm es el óptimo. FC<sub>máx</sub> = 208 − (0,7 × edad). [[K1 s. 119–120]]</li>
    <li>En las estenosis (aórtica, mitral) el objetivo es una frecuencia baja/normal (50–70 lpm) y ritmo sinusal; en las insuficiencias (aórtica, mitral), frecuencia alta/normal (90–110 lpm) y RVS baja; en todas se mantiene la normovolemia. [[K1 s. 120]]</li>
  </ul>
  <div data-viz="tamam" data-bolum="28"></div>
  <nav class="ders-gec" aria-label="Entre capítulos">
    <a href="#/dersler/fizyoloji/27">← Capítulo 27 · Anatomía y función del corazón</a>
    <a href="#/dersler/fizyoloji/29">Siguiente: Capítulo 29 · Gasto cardiaco y su medición →</a>
  </nav>
</section>`,
};
