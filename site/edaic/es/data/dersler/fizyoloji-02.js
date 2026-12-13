/* ---------- Bölüm 2 · Hücrenin bileşenleri ve işlevi (K1 s. 6–8) ----------
   Metin, sorular ve animasyonlar bu atlas için yazılmıştır; kitaptan metin ya da şekil kopyalanmaz.
   Kitapta olmayan kısa açıklamalar ve kitaptaki düzeltmeler "Atlas notu" olarak işaretlidir. */
VERI.sorular = VERI.sorular || {};
VERI.sorular['fiz02-1'] = {
  no: 1, kok: 'Sobre el núcleo celular:', kagit: 'Paper A · fisiología, capítulo 2', kaynak: '[[K1 s. 7]]',
  onermeler: [
    { t: 'Los eritrocitos maduros no contienen núcleo.', d: true, n: 'Verdadero. Casi todas las células del cuerpo son mononucleadas; el eritrocito maduro es la excepción anucleada a esta regla. [[K1 s. 7]]' },
    { t: 'Las células del músculo esquelético son mononucleadas.', d: false, n: 'Falso. Las células del músculo esquelético son multinucleadas. Las células gigantes formadas por la fusión de macrófagos también son multinucleadas. [[K1 s. 7]]' },
    { t: 'La envoltura nuclear es una sola membrana.', d: false, n: 'Falso. La envoltura nuclear consta de dos membranas; los poros nucleares de su superficie permiten el paso controlado de moléculas seleccionadas. [[K1 s. 7]]' },
    { t: 'Los nucléolos son más abundantes en las células que sintetizan grandes cantidades de proteínas.', d: true, n: 'Verdadero. El nucléolo es la región del núcleo donde se sintetiza ARN y que se tiñe intensamente; es más abundante en las células que sintetizan muchas proteínas. [[K1 s. 7]] Nota del Atlas: en estas células el nucléolo es especialmente grande y evidente.' },
    { t: 'En el núcleo, el ARNm se sintetiza por transcripción del ADN.', d: true, n: 'Verdadero. El núcleo es el lugar donde el ARNm se sintetiza por transcripción del ADN; así dirige las actividades de la célula. [[K1 s. 7]] Nota del Atlas: el ARNm de las pocas proteínas codificadas por el ADNmt se sintetiza, en cambio, en la mitocondria.' },
  ],
};
VERI.sorular['fiz02-2'] = {
  no: 2, kok: 'Sobre la mitocondria:', kagit: 'Paper A · fisiología, capítulo 2', kaynak: '[[K1 s. 7]]',
  onermeler: [
    { t: 'El ciclo del ácido cítrico tiene lugar en el espacio intermembrana.', d: false, n: 'Falso. El ciclo del ácido cítrico se desarrolla en la matriz, rodeada por la membrana interna; el libro cuenta también el metabolismo de los ácidos grasos y el ciclo de la urea entre los procesos de la matriz. El espacio intermembrana es el compartimento al que la CTE bombea H⁺. [[K1 s. 7]]' },
    { t: 'Los eritrocitos maduros contienen mitocondrias.', d: false, n: 'Falso. Las mitocondrias están presentes en casi todas las células; la excepción que da el libro es el eritrocito maduro, que obtiene su ATP únicamente de la glucólisis. [[K1 s. 7]]' },
    { t: 'La cadena de transporte de electrones se localiza en la membrana mitocondrial interna.', d: true, n: 'Verdadero. Las proteínas unidas a la membrana interna participan en reacciones redox y, como resultado, se sintetiza ATP. [[K1 s. 7]]' },
    { t: 'Por las porinas de la membrana mitocondrial externa difunden libremente moléculas de menos de 5 kDa, como el piruvato.', d: true, n: 'Verdadero. Las porinas son proteínas transmembrana con un poro central; dejan pasar libremente solutos de menos de 5 kDa, como el piruvato, los aminoácidos y los ácidos grasos de cadena corta. [[K1 s. 7]]' },
    { t: 'Los ácidos grasos de cadena larga pueden entrar en la mitocondria sin la lanzadera de carnitina.', d: false, n: 'Falso. Los ácidos grasos de cadena larga no difunden libremente por las porinas; para entrar en la mitocondria necesitan la lanzadera de carnitina. [[K1 s. 7]] Según la figura del capítulo 77, la barrera que salva la lanzadera es sobre todo la membrana interna. [[K1 s. 379]]' },
  ],
};
VERI.sorular['fiz02-3'] = {
  no: 3, kok: 'Sobre el retículo endoplásmico (RE), el aparato de Golgi y los lisosomas:', kagit: 'Paper A · fisiología, capítulo 2', kaynak: '[[K1 s. 8]]',
  onermeler: [
    { t: 'El retículo sarcoplásmico es el nombre que recibe el RE rugoso en las células musculares.', d: false, n: 'Falso. En las células musculares, el que recibe el nombre de retículo sarcoplásmico es el RE liso; es el depósito intracelular de Ca²⁺ que libera Ca²⁺ tras la despolarización de la membrana. [[K1 s. 8]]' },
    { t: 'El aspecto granular del RE rugoso se debe a los ribosomas.', d: true, n: 'Verdadero. Su aspecto granular (rugoso) lo dan los ribosomas, donde los aminoácidos se unen en secuencia y se construye la nueva proteína. [[K1 s. 8]]' },
    { t: 'El RE liso es especialmente abundante en las células de la corteza suprarrenal.', d: true, n: 'Verdadero. El RE liso es el lugar de la síntesis de esteroides y lípidos; es especialmente abundante en las células que producen hormonas esteroideas, como las de la corteza suprarrenal. [[K1 s. 8]]' },
    { t: 'La adición de un grupo fosfato a una proteína en el aparato de Golgi se llama glucosilación.', d: false, n: 'Falso. La adición de un grupo fosfato es fosforilación; la glucosilación es la adición de un grupo de hidratos de carbono. [[K1 s. 8]]' },
    { t: 'Los lisosomas son especialmente frecuentes en macrófagos y neutrófilos.', d: true, n: 'Verdadero. Los lisosomas son especialmente frecuentes en las células fagocíticas (macrófagos y neutrófilos); con enzimas digestivas, ácido y radicales libres destruyen los microorganismos fagocitados. [[K1 s. 8]]' },
  ],
};

const D02_NAV = [['d02-plan', 'Plan básico'], ['d02-zar', 'Membrana celular'], ['d02-cekirdek', 'Núcleo'], ['d02-mito', 'Mitocondria'], ['d02-er', 'RE y Golgi'], ['d02-lizozom', 'Lisosomas'], ['d02-tip', 'Tipos de células'], ['d02-p1', 'Part I'], ['d02-p2', 'Part II'], ['d02-ozet', 'Resumen']];

SAYFALAR['dersler/fizyoloji/02'] = {
  grup: 'dersler', eyebrow: 'Fisiología · Parte 1 · Conceptos básicos · Capítulo 2', baslik: 'Componentes y función de la célula',
  lede: 'Las células se especializan en tareas distintas, pero comparten un mismo plan: una membrana, un núcleo y un citoplasma lleno de orgánulos. Este capítulo explica ese plan y la función de cada orgánulo. [[K1 s. 6–8]]',
  html: `
<nav class="wrap ders-nav" aria-label="En este capítulo">${D02_NAV.map(([id, ad], i) => `<button type="button" data-scroll="${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="d02-plan">
  <h2>El plan básico de la célula: membrana, núcleo, citoplasma</h2>
  <p class="intro">Aunque se especialicen en tareas distintas, todas las células comparten el mismo plan de tres partes: la membrana celular, el núcleo y el citoplasma. [[K1 s. 6–7]]</p>
  <div class="viz"><div data-viz="f02_hucre"></div></div>
  <div class="blk-body" style="margin-top:14px">
    <p>La <b>membrana</b> separa el interior celular del líquido extracelular (LEC); el <b>núcleo</b> contiene el material genético. El <b>citoplasma</b> es la parte del interior celular que queda fuera del núcleo: el <b>citosol</b> de consistencia de gel, el <b>citoesqueleto</b> (armazón de proteínas que da forma y soporte a la célula) y los <b>orgánulos</b>. [[K1 s. 6–7]]</p>
    <p>El <b>orgánulo</b> («pequeño órgano») es la unidad funcional permanente y especializada de la célula, casi siempre rodeada por su propia membrana de bicapa fosfolipídica; es a la célula lo que el órgano al cuerpo. La mayoría de las células tienen mitocondrias, retículo endoplásmico, aparato de Golgi y lisosomas. [[K1 s. 7–8]]</p>
  </div>
  <div class="note plain" style="margin-top:12px"><b>Nota del Atlas.</b> En la Figura 2.1 del libro, la etiqueta «Lysozyme» junto a las vesículas secretoras debería ser <b>lisosoma</b> (lysosome); la lisozima no es un orgánulo, sino una enzima que degrada la pared bacteriana. Del mismo modo, «Christae» de la misma figura debe leerse crestas (cristae). [[K1 s. 6]]</div>
</section>

<section class="wrap blk ders-sec" id="d02-zar">
  <h2>La membrana celular: una barrera selectiva</h2>
  <p class="intro">La membrana celular es una barrera selectiva que detiene las sustancias hidrófilas y deja pasar las moléculas pequeñas y lipófilas. [[K1 s. 6]]</p>
  <div class="viz"><div data-viz="f02_zar"></div></div>
  <div class="blk-body" style="margin-top:14px">
    <p>La membrana es una bicapa fosfolipídica en la que las glucoproteínas están incrustadas como icebergs en el mar. Las cabezas fosfatadas con carga son hidrófilas y forman en ambas caras una interfaz estable lípido–agua; las colas lipídicas del centro constituyen una barrera hidrófoba para las sustancias hidrófilas. [[K1 s. 6]]</p>
    <p>La función más importante de la membrana es mediar y regular el paso de sustancias entre el LEC y el líquido intracelular (LIC). Las sustancias pequeñas, gaseosas y lipófilas atraviesan la capa lipídica sin regulación; las moléculas grandes o las partículas con carga suelen necesitar glucoproteínas que actúan como canales o transportadores (capítulo 4). [[K1 s. 6]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d02-cekirdek">
  <h2>El núcleo: el centro de control de la célula</h2>
  <p class="intro">El núcleo contiene la mayor parte del ADN de la célula y dirige el trabajo de los orgánulos mediante la expresión de los genes y, por tanto, de las proteínas. [[K1 s. 7]]</p>
  <div class="viz">
    <div class="viz-head"><h3>Estructura del núcleo y número de núcleos por célula</h3></div>
    <div data-viz="f02_cekirdek"></div>
    <p class="viz-cap" aria-live="polite">Pulse una parte. En la fila inferior, células mononucleadas, anucleadas y multinucleadas. [[K1 s. 7]]</p>
    <p class="viz-foot">Dibujo esquemático; los tamaños no están a escala.</p>
  </div>
  <div class="blk-body" style="margin-top:14px">
    <p>El núcleo es una estructura esférica, por lo general en el centro del citoplasma. La <b>envoltura nuclear</b> de doble membrana lo separa del citoplasma; los <b>poros nucleares</b> de la envoltura, igual que la membrana celular, permiten el paso controlado de moléculas seleccionadas hacia el nucleoplasma. El <b>nucleoplasma</b> es el gel que rodea al ADN (el equivalente nuclear del citoplasma). El <b>nucléolo</b> es la región donde se sintetiza el ARN y que se tiñe intensamente; es más abundante en las células que sintetizan muchas proteínas. [[K1 s. 7]]</p>
    <p>El ADN lleva el «código genético» del individuo, es decir, el plano de todas las proteínas del cuerpo; el ARNm se sintetiza en el núcleo por transcripción del ADN (capítulo 3). Casi todas las células del cuerpo son mononucleadas; las excepciones son el eritrocito maduro, que no tiene núcleo, la célula del músculo esquelético, que es multinucleada, y las células gigantes formadas por la fusión de macrófagos. [[K1 s. 6–7]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d02-mito">
  <h2>La mitocondria: dos membranas, dos compartimentos</h2>
  <p class="intro">La mitocondria es la «central energética de la célula», que produce ATP mediante el metabolismo aeróbico; su peculiaridad es que posee dos membranas que delimitan dos compartimentos con funciones distintas. [[K1 s. 7]]</p>
  <div class="viz"><div data-viz="f02_mito"></div></div>
  <div class="tbl-wrap" style="margin-top:14px"><table class="tbl">
    <thead><tr><th>Componente</th><th>¿Qué ocurre?</th></tr></thead>
    <tbody>
      <tr><th>Membrana externa</th><td>Bicapa fosfolipídica; por las proteínas transmembrana con poro llamadas porinas difunden libremente las sustancias de menos de 5 kDa (piruvato, aminoácidos, ácidos grasos de cadena corta). Los ácidos grasos de cadena larga necesitan la lanzadera de carnitina (capítulo 77). [[K1 s. 7]]</td></tr>
      <tr><th>Espacio intermembrana</th><td>Los complejos proteicos de la cadena de transporte de electrones (CTE) bombean H⁺ hacia aquí; el gradiente electroquímico resultante se utiliza en la síntesis de ATP. [[K1 s. 7]]</td></tr>
      <tr><th>Membrana interna</th><td>Sede de la CTE: las proteínas unidas a la membrana participan en reacciones redox y el resultado es la síntesis de ATP. [[K1 s. 7]]</td></tr>
      <tr><th>Matriz</th><td>Región rodeada por la membrana interna y con numerosas enzimas: ciclo del ácido cítrico, metabolismo de los ácidos grasos, ciclo de la urea. [[K1 s. 7]]</td></tr>
    </tbody>
  </table></div>
  <div class="blk-body" style="margin-top:14px">
    <p>Las mitocondrias son elípticas. Son más grandes y numerosas en las células con gran actividad metabólica, como las fibras rojas del músculo esquelético. Como toda célula necesita ATP, están presentes en casi todas; la excepción es el eritrocito maduro, que obtiene su ATP solo de la glucólisis. [[K1 s. 7]]</p>
    <p>La mitocondria tiene una pequeña cantidad de ADN propio, lo que sugiere que en la evolución pudo ser un microorganismo independiente antes de incorporarse a las células grandes. El citoplasma y, por tanto, las mitocondrias provienen solo de la madre; por eso las enfermedades mitocondriales se heredan de la madre. [[K1 s. 7–8]]</p>
  </div>
  <div class="note plain" style="margin-top:12px"><b>Nota del Atlas.</b> La barrera que salva la lanzadera de carnitina es sobre todo la membrana interna (figura del capítulo 77 [[K1 s. 379]]). El proceso de los ácidos grasos en la matriz es la β-oxidación (la síntesis es citosólica); del ciclo de la urea, solo los dos primeros pasos se desarrollan en la matriz y el resto en el citosol.</div>
</section>

<section class="wrap blk ders-sec" id="d02-er">
  <h2>Retículo endoplásmico y Golgi: la línea de producción y distribución</h2>
  <p class="intro">El retículo endoplásmico (RE) produce proteínas y lípidos; el aparato de Golgi modifica las proteínas, las empaqueta y las envía. [[K1 s. 8]]</p>
  <div class="viz"><div data-viz="f02_salgi"></div></div>
  <div class="blk-body" style="margin-top:14px">
    <p>El RE es una amplia red de vesículas y túbulos que ocupa gran parte del citosol (de ahí su nombre); tiene dos tipos conectados entre sí. [[K1 s. 8]]</p>
  </div>
  <div class="cols" style="margin:12px 0 14px">
    <div class="card clin"><span class="tag clin">Proteína</span><h3>RE rugoso (granular)</h3><p>Sede de la síntesis de proteínas. Su aspecto granular proviene de los ribosomas, donde los aminoácidos se unen en secuencia; la síntesis termina cuando la proteína se pliega en su estructura tridimensional. Es evidente en las células endocrinas y en las células plasmáticas productoras de anticuerpos. [[K1 s. 8]]</p></div>
    <div class="card"><span class="tag ok">Esteroides · lípidos · Ca²⁺</span><h3>RE liso</h3><p>Se ve liso por carecer de ribosomas; es la sede de la síntesis de esteroides y lípidos y abunda en las células productoras de hormonas esteroideas, como las de la corteza suprarrenal. En el músculo recibe el nombre de <b>retículo sarcoplásmico</b>: el depósito intracelular de Ca²⁺ que lo libera cuando se despolariza la membrana celular. [[K1 s. 8]]</p></div>
  </div>
  <div class="blk-body">
    <p>El <b>aparato de Golgi</b> está formado por túbulos apilados junto al RE y funciona como la «oficina de correos» de la célula: añade hidratos de carbono (<b>glucosilación</b>) o fosfato (<b>fosforilación</b>) a la proteína que llega del RE, la clasifica según su destino y la empaqueta en vesículas etiquetadas. Las vesículas van a otras partes de la célula o a la membrana celular, donde liberan su contenido al exterior: es la <b>exocitosis</b>. [[K1 s. 8]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d02-lizozom">
  <h2>Lisosomas: la unidad de digestión y limpieza de la célula</h2>
  <p class="intro">Los lisosomas son las unidades de destrucción de la célula, llenas de enzimas digestivas, ácido y radicales libres. [[K1 s. 8]]</p>
  <div class="viz">
    <div class="viz-head"><h3>Un lisosoma y sus tres funciones</h3></div>
    <div data-viz="f02_lizozom"></div>
    <p class="viz-cap" aria-live="polite">Pulse una función: se ve qué degrada el lisosoma y cómo. [[K1 s. 8]]</p>
    <p class="viz-foot">Dibujo esquemático.</p>
  </div>
  <div class="blk-body" style="margin-top:14px">
    <p>Los lisosomas están presentes en todas las células, pero son especialmente numerosos en las células fagocíticas, es decir, macrófagos y neutrófilos. Tienen tres funciones: el mantenimiento celular (degradar proteínas viejas, dañadas o ya innecesarias), la muerte celular programada (apoptosis) y la destrucción de los microorganismos fagocitados. [[K1 s. 8]]</p>
  </div>
  <div class="note plain" style="margin-top:12px"><b>Nota del Atlas.</b> El eritrocito maduro no tiene ningún orgánulo rodeado de membrana, lisosomas incluidos. La vesícula que contiene el microorganismo fagocitado (fagosoma) se fusiona con un lisosoma y forma el fagolisosoma; la digestión ocurre ahí.</div>
</section>

<section class="wrap blk ders-sec" id="d02-tip">
  <h2>La estructura sigue a la función: la dotación de orgánulos según el tipo de célula</h2>
  <p class="intro">En cada célula destaca el orgánulo encargado de la tarea que realiza con más frecuencia. Seleccione y compare las células que el libro ofrece como ejemplos. [[K1 s. 7–8]]</p>
  <div class="viz"><div data-viz="f02_tip"></div></div>
</section>

<section class="wrap blk ders-sec" id="d02-p1">
  <h2>En la Part I</h2>
  <p class="intro">Los temas de este capítulo adecuados para MTF son detalles del tipo «¿dónde ocurre?» y «¿en qué célula?»: qué proceso se desarrolla en qué compartimento de la mitocondria, qué orgánulo destaca en qué célula, qué células son anucleadas o multinucleadas y qué hace el Golgi con la proteína. Las preguntas siguientes se han escrito para este atlas; la explicación de cada afirmación remite a su página del libro.</p>
  <div class="viz"><div data-viz="mtf" data-q="fiz02-1"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="fiz02-2"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="fiz02-3"></div></div>
</section>

<section class="wrap blk ders-sec" id="d02-p2">
  <h2>En la Part II (SOE 1)</h2>
  <div class="card soe-soru"><span class="tag basic">Pregunta de apertura · ejemplo</span><p style="margin-top:10px;font-size:18px"><b>«Dibuje una célula típica y explique sus componentes. ¿Cómo contribuye la estructura de la mitocondria a su función?»</b></p><p class="small muted" style="margin-top:6px">Pregunta escrita para este atlas, similar a la apertura de un SOE 1. Tiempo de preparación: 10 min.</p></div>
  <h3 style="margin:18px 0 10px">Esquema de respuesta</h3>
  <ol class="iskelet">
    <li><b>Plan común.</b> Las células se especializan, pero comparten un plan: membrana celular, núcleo y citoplasma (citosol, citoesqueleto, orgánulos). [[K1 s. 6–7]]</li>
    <li><b>Membrana celular.</b> Bicapa fosfolipídica con glucoproteínas incrustadas; cabezas hidrófilas hacia fuera y colas hidrófobas hacia dentro. Las sustancias pequeñas, gaseosas y lipófilas pasan sin regulación; las grandes o con carga suelen necesitar canales o transportadores. [[K1 s. 6]] [[K1 s. 13]]</li>
    <li><b>Núcleo.</b> Envoltura nuclear doble con poros, nucleoplasma, nucléolo; aquí se sintetiza el ARNm por transcripción. La regla del núcleo único y sus excepciones: eritrocito, músculo esquelético, célula gigante. [[K1 s. 7]]</li>
    <li><b>Dibuje la mitocondria.</b> Membrana externa (porinas, moléculas de menos de 5 kDa; lanzadera de carnitina para los ácidos grasos de cadena larga), espacio intermembrana (se acumula H⁺), membrana interna (CTE, redox), matriz (ciclo del ácido cítrico, metabolismo de los ácidos grasos, ciclo de la urea). [[K1 s. 7]]</li>
    <li><b>Relación estructura–función.</b> El gradiente electroquímico creado cuando la CTE de la membrana interna bombea H⁺ al espacio intermembrana alimenta la síntesis de ATP; en las células metabólicamente activas las mitocondrias son grandes y numerosas. El ADN mitocondrial viene de la madre; el eritrocito maduro no tiene mitocondrias y obtiene el ATP solo de la glucólisis. [[K1 s. 7–8]]</li>
    <li><b>Otros orgánulos.</b> RE rugoso: proteínas; RE liso: esteroides y lípidos (en el músculo, retículo sarcoplásmico, depósito de Ca²⁺); Golgi: glucosilación, fosforilación, empaquetado, exocitosis; lisosomas: mantenimiento celular, apoptosis, microorganismos fagocitados. [[K1 s. 8]]</li>
  </ol>
  <div class="cols" style="margin-top:16px">
    <div class="note"><b>Dibuje.</b> La guía recomienda empezar la respuesta con un diagrama [[S6 s. 11]]. Aquí bastan dos dibujos: una célula con su membrana, su núcleo y sus principales orgánulos; y al lado un corte de mitocondria con los cuatro componentes rotulados.</div>
    <div class="note plain"><b>Posibles preguntas adicionales.</b> ¿Qué sustancias atraviesan libremente la membrana celular y cuáles necesitan una proteína? ¿Cómo produce ATP el eritrocito? ¿Cómo se heredan las enfermedades mitocondriales? ¿Qué hace el aparato de Golgi con la proteína? ¿Qué es el retículo sarcoplásmico? Todas las respuestas están más arriba. [[K1 s. 6–8]]</div>
  </div>
</section>

<section class="wrap blk ders-sec" id="d02-ozet">
  <h2>Resumen</h2>
  <ul class="ozet">
    <li>Toda célula tiene tres partes principales: membrana celular, núcleo y citoplasma (citosol, citoesqueleto, orgánulos). [[K1 s. 6–7]]</li>
    <li>La membrana es una bicapa fosfolipídica con glucoproteínas: las sustancias pequeñas, gaseosas y lipófilas pasan sin regulación; las grandes o con carga suelen necesitar una glucoproteína que actúe como canal o transportador. [[K1 s. 6]]</li>
    <li>Núcleo: envoltura nuclear doble con poros, nucleoplasma, nucléolo; aquí se sintetiza el ARNm. El eritrocito es anucleado; las fibras musculares esqueléticas y las células gigantes formadas por fusión de macrófagos son multinucleadas. [[K1 s. 7]]</li>
    <li>Mitocondria: membrana externa (porinas, moléculas de menos de 5 kDa), espacio intermembrana (se acumula H⁺), membrana interna (CTE), matriz (ciclo del ácido cítrico, metabolismo de los ácidos grasos, ciclo de la urea). [[K1 s. 7]]</li>
    <li>La mitocondria tiene ADN propio y proviene de la madre; el eritrocito maduro no tiene mitocondrias y obtiene el ATP solo de la glucólisis. [[K1 s. 7–8]]</li>
    <li>El RE rugoso produce proteínas (células plasmáticas y endocrinas); el RE liso, esteroides y lípidos (corteza suprarrenal); en el músculo, el RE liso es el retículo sarcoplásmico. [[K1 s. 8]]</li>
    <li>Golgi: glucosilación, fosforilación, clasificación, vesículas etiquetadas y exocitosis. Lisosoma: mantenimiento celular, apoptosis y destrucción de los microorganismos fagocitados; abundante en los fagocitos. [[K1 s. 8]]</li>
  </ul>
  <div data-viz="tamam" data-bolum="2"></div>
  <nav class="ders-gec" aria-label="Entre capítulos">
    <a href="#/dersler/fizyoloji/01">← Capítulo 1 · Organización general del cuerpo</a>
    <a href="#/dersler/fizyoloji/03">Siguiente: capítulo 3 · Genética →</a>
  </nav>
</section>`,
};
