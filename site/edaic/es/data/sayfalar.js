/* Sayfa metinleri (Türkçe). [[S6 s. 7]] = kaynak işareti (data/kaynaklar.js); <div data-viz="ad"></div> = etkileşimli bileşen (js/viz.js).
   Sınav bilgileri ESAIC'in herkese açık belgelerinden özetlenmiştir; erişim tarihi 21 Kasım 2026. */
window.GRUPLAR = {
  sinav: { ad: 'Exámenes', sekmeler: [['genel', 'Visión general'], ['part1', 'Part I'], ['part2', 'Part II'], ['ola', 'Simulacros de examen']] },
  hazirlik: { ad: 'Preparación', sekmeler: [['bilgi', 'Conocimientos esperados'], ['part1', 'Estrategia para la Part I'], ['part2', 'Estrategia para la Part II'], ['gun', 'Día del examen'], ['araclar', 'Herramientas y lectura'], ['liste', 'Mi lista de preparación']] },
  rehber: { ad: 'Guía de libros', sekmeler: [['genel', 'El libro y cómo usarlo'], ['part1', 'Capítulos del Part I'], ['part2', 'Capítulos del Part II'], ['sorular', 'Preguntas de práctica']] },
};

window.SAYFALAR = {};

/* ================= GİRİŞ ================= */
SAYFALAR['giris'] = {
  baslik: 'Atlas de preparación para el EDAIC',
  html: `
<section class="wrap ev-hero">
  <div class="ev-hero-txt">
    <p class="eyebrow" lang="en">European Diploma in Anaesthesiology and Intensive Care</p>
    <h1>Atlas de preparación para el EDAIC</h1>
    <p class="lede">Los temas del examen, en lecciones breves, con figuras y animaciones. Cada lección recorre por orden un capítulo de un libro de referencia, vincula cada dato con su fuente mediante el número de página y termina con preguntas al estilo de la Part I y de la Part II.</p>
    <div class="ev-sayilar">
      <div><b data-sayi="toplam">365</b><span>lecciones</span></div>
      <div><b>9</b><span>módulos</span></div>
      <div><b>MTF</b><span>preguntas en cada lección</span></div>
      <div><b>SOE</b><span>preparación oral</span></div>
    </div>
    <div class="ev-cta">
      <a class="btn" href="#/dersler">Empezar las lecciones <span aria-hidden="true">→</span></a>
      <a class="btn ghost" href="#/sinav/genel">Conocer el examen</a>
    </div>
  </div>
  <div class="ev-kolaj" aria-label="Figuras de las lecciones">
    <a class="k1" href="#/dersler/klinik"><img src="../img/klinik/02c-laringoskopi.webp" alt="Corte de la cabeza, el cuello y la vía aérea durante la laringoscopia" fetchpriority="high"><span>Anestesia clínica</span></a>
    <a class="k2" href="#/dersler/anatomi"><img src="../img/anatomi/01c-glottis.webp" alt="Glotis y cuerdas vocales vistas desde arriba"><span>Anatomía</span></a>
    <a class="k3" href="#/dersler/farmakoloji"><img src="../img/farmakoloji/09a-beyin.webp" alt="Corte sagital medio del cerebro"><span>Farmacología</span></a>
    <a class="k4" href="#/dersler/resus"><img src="../img/resus/02a-basi.webp" alt="Compresiones torácicas en un maniquí"><span>Reanimación</span></a>
    <a class="k5" href="#/dersler/fizik"><img src="../img/fizik/06a-regulator.webp" alt="Corte de un regulador de presión"><span>Física</span></a>
  </div>
</section>

<section class="wrap blk" id="moduller">
  <div class="ev-bas"><h2>Módulos de lecciones</h2><a class="ev-tum" href="#/dersler">Índice completo →</a></div>
  <p class="intro">Los módulos se dividen en dos grupos según dónde se pregunta cada materia en el examen. La etiqueta bajo cada tarjeta indica en qué ejercicio y en qué examen oral aparece el tema. [[S6 s. 4–9]]</p>

  <h3 class="ev-grup basic"><span>Paper A</span>Ciencias básicas</h3>
  <div class="ev-moduller">
    <a class="ev-mod basic" href="#/dersler/fizyoloji"><span class="ev-gorsel"><img src="../img/anatomi/01d-brons.webp" alt="Pulmones, árbol bronquial y vasos" loading="lazy"></span><span class="ev-sayi"><b data-sayi="FIZ_HAZIR">97</b> lecciones</span><h3>Fisiología</h3><p>Fisiología respiratoria, cardiovascular, neurológica, renal, hepática y endocrina; embarazo, infancia, envejecimiento; coagulación, equilibrio ácido-base.</p><span class="where"><span class="tag basic">Paper A</span><span class="tag basic">SOE 1</span></span></a>
    <a class="ev-mod basic" href="#/dersler/farmakoloji"><span class="ev-gorsel"><img src="../img/farmakoloji/10a-ilk-gecis.webp" alt="Hígado, estómago e intestinos: efecto de primer paso" loading="lazy"></span><span class="ev-sayi"><b data-sayi="FAR_HAZIR">62</b> lecciones</span><h3>Farmacología</h3><p>Farmacocinética y farmacodinamia; anestésicos, analgésicos, relajantes musculares, fármacos cardiovasculares, fluidos, antimicrobianos.</p><span class="where"><span class="tag basic">Paper A</span><span class="tag basic">SOE 2</span></span></a>
    <a class="ev-mod basic" href="#/dersler/fizik"><span class="ev-gorsel"><img src="../img/fizik/08b-rotametre.webp" alt="Caudalímetro (rotámetro)" loading="lazy"></span><span class="ev-sayi"><b data-sayi="FK_HAZIR">38</b> lecciones</span><h3>Física y medición clínica</h3><p>Gases, vapores, flujo y presión; monitores, vaporizador, ventilador; ecografía, seguridad eléctrica; estadística.</p><span class="where"><span class="tag basic">Paper A</span><span class="tag basic">SOE 2</span></span></a>
    <a class="ev-mod basic" href="#/dersler/anatomi"><span class="ev-gorsel"><img src="../img/anatomi/01c-on.webp" alt="Cartílagos de la laringe vistos de frente" loading="lazy"></span><span class="ev-sayi"><b data-sayi="AN_HAZIR">27</b> lecciones</span><h3>Anatomía</h3><p>Vía aérea, tórax y corazón; columna vertebral y canal vertebral; nervios periféricos, autónomos y craneales; vías del dolor.</p><span class="where"><span class="tag basic">Paper A</span><span class="tag basic">SOE 1</span></span></a>
  </div>

  <h3 class="ev-grup clin"><span>Paper B</span>Clínica</h3>
  <div class="ev-moduller">
    <a class="ev-mod clin genis" href="#/dersler/klinik"><span class="ev-gorsel"><img src="../img/klinik/02b-video-laringoskoplar.webp" alt="Videolaringoscopios y sus palas" loading="lazy"></span><span class="ev-sayi"><b data-sayi="KL_HAZIR">101</b> lecciones</span><h3>Anestesia clínica</h3><p>Evaluación preoperatoria, vía aérea, anestesia general y regional, obstetricia, subespecialidades, complicaciones.</p><span class="where"><span class="tag clin">Paper B</span><span class="tag clin">SOE 3</span></span></a>
    <a class="ev-mod clin" href="#/dersler/yogun"><span class="ev-gorsel"><img src="../img/yogun/01c-acil-basucu.webp" alt="Montaje de infusión y diálisis junto a la cama" loading="lazy"></span><span class="ev-sayi"><b data-sayi="YB_HAZIR">14</b> lecciones</span><h3>Cuidados intensivos</h3><p>Insuficiencia circulatoria y respiratoria, sepsis, líquidos y electrolitos, insuficiencia renal, trauma, ética.</p><span class="where"><span class="tag clin">Paper B</span><span class="tag clin">SOE 4</span></span></a>
    <a class="ev-mod clin" href="#/dersler/resus"><span class="ev-gorsel"><img src="../img/resus/02c-defibrilator.webp" alt="Desfibrilador y parches de electrodos" loading="lazy"></span><span class="ev-sayi"><b data-sayi="RS_HAZIR">6</b> lecciones</span><h3>Reanimación y urgencias</h3><p>Soporte vital básico y avanzado, atención prehospitalaria, trauma, transporte.</p><span class="where"><span class="tag clin">Paper B</span><span class="tag clin">SOE 4</span></span></a>
    <a class="ev-mod clin genis" href="#/dersler/agri"><span class="ev-gorsel"><img src="../img/agri/01h-scs.webp" alt="Electrodos de estimulación medular en el espacio epidural" loading="lazy"></span><span class="ev-sayi"><b data-sayi="AG_HAZIR">10</b> lecciones</span><h3>Dolor</h3><p>Fisiología del dolor, tratamiento del dolor agudo y crónico, técnicas intervencionistas, fase terminal.</p><span class="where"><span class="tag clin">Paper B</span></span></a>
    <a class="ev-mod clin genis" href="#/dersler/literatur"><span class="ev-gorsel"><img src="../img/literatur/04-pron.webp" alt="Paciente en decúbito prono" loading="lazy"></span><span class="ev-sayi"><b data-sayi="LT_HAZIR">10</b> lecciones</span><h3>Literatura actual</h3><p>Guías europeas e internacionales de acceso abierto: reanimación, sepsis, SDRA, hemorragia, delirio, NVPO, dolor agudo.</p><span class="where"><span class="tag clin">Paper B</span><span class="tag clin">SOE 3–4</span></span></a>
  </div>
</section>

<section class="wrap blk">
  <h2>¿Cómo avanza una lección?</h2>
  <ol class="ev-akis">
    <li><b>Texto breve</b><span>Todas las definiciones, cifras y puntos clínicos del capítulo; no más largo que el libro.</span></li>
    <li><b>Figura y animación</b><span>Una figura en cada capítulo; pruebe usted mismo con los deslizadores y los pasos.</span></li>
    <li><b>Preguntas de la Part I</b><span>Preguntas MTF de cinco afirmaciones, con la explicación de cada una.</span></li>
    <li><b>Preparación de la Part II</b><span>Puntos que pueden preguntarse en el examen oral y un resumen breve.</span></li>
  </ol>
</section>

<section class="wrap blk ev-sinav">
  <div>
    <h2>El camino hacia el examen</h2>
    <p class="intro">El EDAIC es un examen de fin de formación en dos fases: la Part I es escrita (2 × 60 MTF) y la Part II es oral (4 SOE). El turco figura entre los idiomas del examen. [[S6 s. 3]]</p>
    <ul class="ev-linkler">
      <li><a href="#/sinav/genel"><b>Exámenes</b><span>Cómo se realizan y se puntúan la Part I y la Part II; simulacros de examen.</span></a></li>
      <li><a href="#/hazirlik/bilgi"><b>Preparación</b><span>Estrategia, día del examen y herramientas según la guía oficial de la ESAIC.</span></a></li>
      <li><a href="#/rehber/genel"><b>Guía de libros</b><span>El libro recomendado, capítulo a capítulo, con preguntas de práctica.</span></a></li>
      <li><a href="#/kaynaklar"><b>Fuentes</b><span>El documento de la ESAIC y el libro en que se basa cada dato.</span></a></li>
    </ul>
  </div>
  <div class="viz">
    <div class="viz-head"><h3>Del título de medicina al EDAIC</h3><button class="btn ghost play" data-yol-play>Pausar</button></div>
    <div data-viz="yol"></div>
  </div>
</section>

<section class="wrap blk">
  <h2>Próximas fechas</h2>
  <p class="intro">Fechas que figuraban en las páginas de la ESAIC el 21 de noviembre de 2026. Compruebe la página actualizada antes de inscribirse.</p>
  <div class="news">
    <div class="card gold"><span class="when">La inscripción cierra el 21 de diciembre de 2026</span><h3>Abierta la inscripción a la Part II de 2027</h3><p class="small">Centros presenciales en Turquía: Ankara (19–21 de marzo), Izmir (2–4 de julio) y Estambul (9–10 de octubre) de 2027. El 15 de diciembre se abrirá un número limitado de plazas adicionales en turco. [[S3]]</p></div>
    <div class="card gold"><span class="when">22 de abril–4 de mayo de 2027</span><h3>HOLA (simulacro de examen desde casa)</h3><p class="small">La inscripción individual abre el 6 de enero de 2027 y cierra el 10 de marzo de 2027. Misma estructura y puntuación que la Part I. [[S4]]</p></div>
    <div class="card gold"><span class="when">11 de septiembre de 2027, sábado</span><h3>Part I de 2027</h3><p class="small">El periodo de inscripción aún no se ha anunciado; en 2026 la inscripción cerró el 11 de junio. [[S2]]</p></div>
  </div>
</section>

<section class="wrap blk">
  <div class="note plain"><b>Recurso educativo independiente.</b> Este atlas no está vinculado a la ESAIC; no ha sido organizado ni aprobado por ella. La información del examen se ha resumido en turco a partir de los documentos públicos de la ESAIC. Para datos definitivos, prevalece siempre el documento vigente de la ESAIC. En el atlas no se publican preguntas reales del examen.</div>
</section>`,
};

/* ================= SINAVLAR · GENEL ================= */
SAYFALAR['sinav/genel'] = {
  grup: 'sinav', eyebrow: 'Exámenes', baslik: 'Visión general del EDAIC',
  lede: 'Examen en dos fases, realizado por un tribunal de examen independiente, que aspira a un estándar de conocimiento común y elevado para los anestesiólogos de toda Europa. El EDAIC mide conocimientos; no mide habilidades ni actitudes. [[S6 s. 3]] [[S7 s. 3]]',
  html: `
<section class="wrap blk">
  <div class="cols">
    <div class="card"><h3>¿Quién lo organiza?</h3><p>El examen lo organiza la ESAIC (European Society of Anaesthesiology and Intensive Care). El EDAIC está avalado por el Consejo Europeo de Anestesiología (EBA) de la UEMS a través del CESMA. Todas las preguntas se redactan según las áreas de los requisitos europeos de formación en anestesiología de la UEMS. [[S1]]</p></div>
    <div class="card"><h3>¿Por qué presentarse?</h3><p>El diploma muestra que un tribunal de examen independiente ha evaluado al candidato como anestesiólogo que ha completado su formación teórica. La guía menciona su aportación a los programas de formación, a la evaluación para la promoción, a la valoración de médicos procedentes de otro país y a las solicitudes de plaza. En algunos países el examen es obligatorio o tiene reconocimiento oficial. [[S7 s. 3–4]] [[S1]]</p></div>
  </div>
</section>

<section class="wrap blk">
  <h2>Comparación de los dos exámenes</h2>
  <div class="tbl-wrap" style="margin-top:14px"><table class="tbl">
    <thead><tr><th></th><th>Part I</th><th>Part II</th></tr></thead>
    <tbody>
      <tr><th>Formato</th><td>Escrito. Dos ejercicios (Paper A y Paper B), cada uno con 60 preguntas de verdadero/falso múltiple (MTF). [[S2]] [[S6 s. 3]]</td><td>Oral. Cuatro exámenes orales estructurados (SOE) en un solo día, de 25 minutos cada uno, con dos examinadores en cada uno. [[S6 s. 4]]</td></tr>
      <tr><th>Contenido</th><td>El Paper A abarca las ciencias básicas; el Paper B, la anestesia clínica y los cuidados intensivos. [[S6 s. 3]]</td><td>Dos SOE de ciencias básicas por la mañana y dos clínicos por la tarde; la misma gama de temas que la Part I. [[S6 s. 7]] [[S7 s. 6]]</td></tr>
      <tr><th>¿Cuándo?</th><td>Una vez al año, en septiembre, a la vez en muchos centros. Próxima: 11 de septiembre de 2027. [[S2]]</td><td>De febrero a diciembre, en distintos centros y en línea. [[S3]]</td></tr>
      <tr><th>¿Quién puede presentarse?</th><td>Titulados en Medicina, en cualquier etapa de la formación. [[S7 s. 8]] [[S6 s. 3]]</td><td>Candidatos que hayan aprobado la Part I y sean especialistas o residentes en el último año de formación en un país miembro de la Región Europea de la OMS o en Brasil. [[S7 s. 8]]</td></tr>
      <tr><th>Puntuación</th><td>+1 por cada respuesta correcta; 0 si es incorrecta o está en blanco. 300 puntos por ejercicio. Cada ejercicio debe aprobarse por separado. [[S4]] [[S6 s. 7]]</td><td>Por cada tema, cada examinador otorga 0, 1 o 2; total de 80 puntos. Deben alcanzarse los tres mínimos a la vez. [[S6 s. 8]]</td></tr>
      <tr><th>Idioma</th><td>11 idiomas, incluido el turco; junto al idioma elegido también se facilita el texto en inglés. [[S2]]</td><td>10 idiomas a elegir, incluido el turco (si hay demanda suficiente; las plazas por idioma son limitadas). [[S3]]</td></tr>
      <tr><th>Resultado</th><td>Informe del candidato con su rendimiento por ejercicio y por área temática. [[S6 s. 7]]</td><td>El mismo día, tras la reunión de evaluación de los examinadores (call-over); el resultado es definitivo. [[S3]] [[S10 s. 2]]</td></tr>
    </tbody>
  </table></div>
</section>

<section class="wrap blk">
  <h2>Ciclo anual</h2>
  <p class="intro">Inscripciones y exámenes a lo largo de un año. Las fechas corresponden al ciclo 2026–2027; al pulsar la etiqueta sobre el mes se abre el detalle.</p>
  <div class="viz"><div data-viz="takvim"></div></div>
</section>

<section class="wrap blk">
  <h2>Para candidatos de Turquía</h2>
  <div class="cols" style="margin-top:14px">
    <div class="card gold"><h3>Reconocimiento oficial y tasa</h3><p>Turquía figura entre los países en que la Part I es obligatoria o tiene reconocimiento oficial. Los candidatos inscritos en el registro médico nacional de Turquía pagan una tasa reducida de la Part I. La Part II también está reconocida oficialmente en Turquía, por lo que su tasa también es reducida. Estas tasas son iguales para miembros y no miembros de la ESAIC. [[S1]]</p></div>
    <div class="card gold"><h3>Idioma del examen</h3><p>La Part I, la Part II, la OLA y la HOLA pueden realizarse en turco. En la Part I, junto al texto en turco se facilita también el texto original en inglés. En la Part II el número de plazas por idioma es limitado; en la inscripción se ha definido además un periodo de plazas adicionales para el turco. [[S2]] [[S3]] [[S4]]</p></div>
    <div class="card gold"><h3>Centros</h3><p>La lista de centros de la Part I incluye Ankara (con ordenador), Estambul, Izmir y Mersin. Centros presenciales de la Part II en 2027: Ankara, Izmir y Estambul. En Ankara y en Izmir el candidato está en el centro y los examinadores se conectan por Zoom. [[S2]] [[S3]]</p></div>
    <div class="card gold"><h3>Título de especialista</h3><p>En la lista de países de la ESAIC, para Turquía figuran en la columna de documentos aptos para la Part II el «Ministerio de Sanidad, Título de Especialista, Anestesiología y Reanimación» y el «Diploma universitario, Facultad de Medicina, Anestesiología y Reanimación». Turquía no figura entre los países en que la inscripción debe hacerse a través de una institución nacional; la inscripción se hace de forma individual en myESAIC. [[S11]] [[S2]]</p></div>
  </div>
</section>

<section class="wrap blk">
  <h2>Tasas</h2>
  <p class="intro">Tabla de tasas de la página principal de la ESAIC (a 21 de noviembre de 2026). Las tasas pueden cambiar; el pago se realiza durante la inscripción.</p>
  <div class="tbl-wrap"><table class="tbl">
    <thead><tr><th>Grupo de países</th><th>Part I</th><th>Part II</th><th>OLA/HOLA</th></tr></thead>
    <tbody>
      <tr><th>Países con examen obligatorio / reconocimiento oficial¹ (miembros y no miembros)</th><td class="num">180 €</td><td class="num">300 €</td><td class="num">50 €²</td></tr>
      <tr><th>Países europeos de renta media · miembro de la ESAIC³</th><td class="num">290 €</td><td class="num">450 €</td><td class="num">60 €</td></tr>
      <tr><th>Países europeos de renta media · no miembro</th><td class="num">360 €</td><td class="num">510 €</td><td class="num">60 €</td></tr>
      <tr><th>Otros países · miembro de la ESAIC³</th><td class="num">380 €</td><td class="num">600 €</td><td class="num">70 €</td></tr>
      <tr><th>Otros países · no miembro</th><td class="num">450 €</td><td class="num">660 €</td><td class="num">70 €</td></tr>
    </tbody>
  </table></div>
  <p class="small muted" style="margin-top:10px">¹ Para la Part I: Austria, Bélgica, Egipto, Finlandia, Indonesia, Hungría, Malta, Polonia, Portugal, Rumanía, Suiza, Países Bajos y Turquía; para la Part II: Malta (obligatorio) y Turquía (reconocimiento oficial). La reducción es para los candidatos inscritos en el registro médico nacional de ese país. ² Países donde la OLA es obligatoria: Moldavia, Eslovenia, Bélgica (francófona). ³ Membresía Active, Affiliate, Trainee o Allied. [[S1]]</p>
</section>

<section class="wrap blk">
  <h2>Momento recomendado, exenciones, diploma</h2>
  <div class="cols cols-3" style="margin-top:14px">
    <div class="card"><h3>¿Cuándo presentarse?</h3><p>Para aumentar las posibilidades de éxito, el Comité de Examen recomienda inscribirse en la Part I después del 3.er año de la formación como especialista y en la Part II después del 5.º. [[S7 s. 9]]</p></div>
    <div class="card"><h3>Reconocimiento mutuo</h3><p>Los titulares del FRCA, del FCAI/FCARCSI y del TSA de Brasil están exentos de la Part I. Los titulares del EDAIC también pueden obtener la exención de los exámenes Primary del Royal College of Anaesthetists y del College of Anaesthetists of Ireland, y del TSA; consulte las condiciones adicionales con la institución correspondiente. [[S7 s. 4]] [[S7 s. 9]]</p></div>
    <div class="card"><h3>Diploma</h3><p>El diploma es digital: un enlace verificado mediante cadena de bloques, que puede compartirse de por vida, y un PDF con código QR. Los diplomados usan el título de DESAIC. [[S1]] [[S7 s. 6]]</p></div>
  </div>
</section>`,
};

/* ================= SINAVLAR · PART I ================= */
SAYFALAR['sinav/part1'] = {
  grup: 'sinav', eyebrow: 'Exámenes · Part I', baslik: 'Part I · examen escrito',
  lede: 'Dos ejercicios de 60 preguntas cada uno. Cada pregunta consta de un enunciado y cinco afirmaciones que deben calificarse como verdaderas o falsas. Cada respuesta correcta vale un punto; las respuestas incorrectas o en blanco no restan puntos. [[S6 s. 6]]',
  html: `
<section class="wrap blk">
  <h2>Día del examen</h2>
  <p class="intro">En Europa el Paper A se realiza por la mañana y el Paper B por la tarde; en otras regiones los horarios se adaptan. Entre los dos ejercicios hay un descanso de 90 minutos. Cada ejercicio dura 120 minutos en papel y 90 minutos en ordenador. [[S6 s. 3]] [[S6 s. 6]]</p>
  <div class="viz"><div data-viz="gun1"></div></div>
</section>

<section class="wrap blk">
  <h2>Contenido de los dos ejercicios</h2>
  <div class="cols" style="margin-top:14px">
    <div class="card basic"><span class="tag basic">Paper A</span><h3>Ciencias básicas</h3><p>Todas las ciencias básicas relacionadas con la anestesia y los cuidados intensivos: anatomía, farmacología, fisiología y bioquímica, principios de física y medición, estadística. [[S6 s. 3–4]]</p><p><a href="#/hazirlik/bilgi">Detalle de los temas →</a></p></div>
    <div class="card clin"><span class="tag clin">Paper B</span><h3>Anestesia clínica y cuidados intensivos</h3><p>Medicina interna y urgencias, anestesia general, anestesia regional, anestesia especial que incluye el dolor, y cuidados intensivos. [[S6 s. 6]] [[S7 s. 4]]</p><p><a href="#/hazirlik/bilgi">Detalle de los temas →</a></p></div>
  </div>
</section>

<section class="wrap blk">
  <h2>Formato de pregunta: verdadero/falso múltiple (MTF)</h2>
  <p class="intro">El enunciado puede ser breve («Los opioides:») o un cuadro clínico de unas líneas. Cada una de las cinco afirmaciones es verdadera o falsa por sí sola; pueden ser las cinco verdaderas, las cinco falsas o cualquier combinación. Lea cada afirmación junto con el enunciado y valórela con independencia de las demás. [[S6 s. 6]] [[S9]]</p>
  <div class="viz"><div data-viz="mtf"></div></div>
</section>

<section class="wrap blk">
  <h2>Puntuación y nota de corte</h2>
  <div class="cols" style="margin-top:14px;align-items:start">
    <div class="blk-body">
      <ul>
        <li>Cada ejercicio: 60 preguntas × 5 afirmaciones = <b>300 puntos</b>. +1 por cada respuesta correcta; 0 si es incorrecta o está en blanco. [[S4]] [[S7 s. 5]]</li>
        <li>No hay puntuación negativa, por lo que conviene al candidato responder todas las afirmaciones. [[S2]]</li>
        <li>La nota de corte varía algo de un año a otro. El comité atiende a dos cosas: la dificultad del ejercicio debida a las preguntas nuevas y modificadas, y el rendimiento de los candidatos en las preguntas de referencia (discriminantes). No se quiere que un candidato suspenda porque se le compare con otros en un año de resultados especialmente buenos. [[S7 s. 5]] [[S8]]</li>
        <li>La nota de corte se evalúa por separado para cada ejercicio y deben aprobarse <b>los dos ejercicios</b>. [[S6 s. 7]]</li>
        <li>Todo candidato, apruebe o suspenda, recibe un informe sobre su rendimiento por ejercicio y por área temática; este informe orienta a quien se vuelve a presentar. [[S6 s. 7]]</li>
        <li>En los países donde la Part I es obligatoria o se considera equivalente al examen nacional, los candidatos suspensos pueden revisar, bajo supervisión, el cuadernillo de preguntas y la hoja de respuestas. [[S7 s. 5]]</li>
      </ul>
    </div>
    <div class="viz"><div data-viz="esik"></div></div>
  </div>
</section>

<section class="wrap blk">
  <h2>Normas de la sala (Part I en papel)</h2>
  <div class="cols" style="margin-top:14px">
    <div class="card"><h3>Entrada y tiempo</h3><ul>
      <li>Esté listo con su documento de identidad o pasaporte y la carta de invitación 30 minutos antes de cada ejercicio. Quien llega tarde no es admitido a ese ejercicio, lo que equivale a suspender la Part I. [[S8]]</li>
      <li>Cada ejercicio debe terminarse en 120 minutos. A los candidatos con dislexia o trastorno de estrés postraumático se les concede un tiempo adicional de 15 minutos por ejercicio, siempre que envíen la carta de diagnóstico como máximo 1 mes después del cierre de la inscripción. [[S8]] [[S2]]</li>
      <li>Salir de la sala antes de que acabe el tiempo solo es posible con la autorización del vigilante. [[S8]]</li>
    </ul></div>
    <div class="card"><h3>Material y conducta</h3><ul>
      <li>No se admiten en la sala teléfonos, relojes inteligentes, tabletas, cámaras, memorias USB ni ningún dispositivo con conexión a internet; las pertenencias se dejan al fondo de la sala. [[S8]]</li>
      <li>Solo se usa el lápiz (HB) facilitado por la ESAIC; los errores se borran con goma y no se usa bolígrafo. Las notas se toman solo en el cuadernillo de preguntas. [[S8]] [[S9]]</li>
      <li>Solo se puntúa la hoja de respuestas; las marcas del cuadernillo no se tienen en cuenta. [[S9]]</li>
      <li>Está prohibida la comunicación entre candidatos; la ESAIC realiza un análisis de similitud entre los resultados de los candidatos. Copiar las preguntas por cualquier medio supone la descalificación y 2 años de prohibición de presentarse. [[S8]]</li>
    </ul></div>
  </div>
</section>

<section class="wrap blk">
  <h2>Idiomas, centros, inscripción</h2>
  <div class="cols" style="margin-top:14px">
    <div class="card"><h3>Idiomas y centros</h3><p>Inglés, alemán, francés, español, italiano, ruso, polaco, húngaro, portugués, turco y rumano. Junto al idioma elegido también se facilita el texto original en inglés. [[S2]]</p><p>Algunos centros, entre ellos Ankara, realizan el examen en ordenador; aun así, el candidato debe acudir a un centro acreditado. La Part I no puede hacerse desde casa ni desde otro lugar. [[S2]]</p></div>
    <div class="card"><h3>Inscripción</h3><ul>
      <li>La inscripción se hace a través de la cuenta myESAIC. En 2026 el último día fue el 11 de junio; el periodo de inscripción de 2027 aún no se ha anunciado. [[S2]]</li>
      <li>Se sube una copia del título de medicina en el idioma original; si ha cambiado de nombre, también el documento oficial correspondiente. Las solicitudes sin documentos se cancelan automáticamente. [[S2]]</li>
      <li>La capacidad de los centros es limitada; no hay lista de espera para un centro completo. [[S2]]</li>
      <li>Si desea presentarse más adelante a la Part II, compruebe antes de inscribirse en la Part I que su título de especialista es apto para la Part II. [[S2]] [[S11]]</li>
    </ul></div>
  </div>
</section>`,
};

/* ================= SINAVLAR · PART II ================= */
SAYFALAR['sinav/part2'] = {
  grup: 'sinav', eyebrow: 'Exámenes · Part II', baslik: 'Part II · examen oral',
  lede: 'Cuatro exámenes orales estructurados (Structured Oral Examination, SOE) en un solo día: dos de ciencias básicas por la mañana y dos clínicos por la tarde. En cada SOE, de 25 minutos de duración, el candidato tiene ante sí a dos examinadores; al final del día se suman las puntuaciones de los ocho examinadores. [[S6 s. 4]] [[S6 s. 7–8]]',
  html: `
<section class="wrap blk">
  <h2>¿Quién puede presentarse?</h2>
  <div class="cols" style="margin-top:14px">
    <div class="card"><h3>Requisitos</h3><p>Haber aprobado la Part I <b>y</b> cumplir una de estas condiciones: [[S7 s. 8]]</p><ul>
      <li>poseer un título de especialista que habilite para ejercer la anestesiología de forma plena y sin restricciones en el país en que se expidió, o</li>
      <li>estar en el último año de formación en anestesiología en un país miembro de la Región Europea de la OMS (incluida Turquía) o en Brasil.</li>
    </ul><p class="small muted">Los titulares del FRCA, del FCAI/FCARCSI y del TSA están exentos de la Part I. [[S7 s. 9]]</p></div>
    <div class="card"><h3>Residentes de último año</h3><p>En la inscripción se sube la ESAIC Trainee Letter cumplimentada. Para los exámenes de 2027, el último año de formación debe haber comenzado el 1 de enero de 2027 o antes. [[S3]] [[S7 s. 8]]</p><p>El diploma se expide cuando la ESAIC recibe una copia de su título de especialista; envíela en cuanto lo obtenga. [[S7 s. 8]]</p></div>
  </div>
</section>

<section class="wrap blk">
  <h2>Desarrollo del día y los cuatro SOE</h2>
  <p class="intro">Antes de cada SOE hay 10 minutos de preparación: se entrega un escenario o una pregunta de entrada y el SOE comienza con ello. Al pulsar un SOE se abre el detalle. Los horarios constan en el programa provisional que la ESAIC envía unas 3 semanas antes. [[S6 s. 8]] [[S6 s. 12]]</p>
  <div class="viz"><div data-viz="gun2"></div></div>
</section>

<section class="wrap blk">
  <h2>¿Cómo transcurre un SOE?</h2>
  <p class="intro">10 minutos en la sala de preparación; después, 25 minutos ante dos examinadores. Mientras un examinador pregunta, el otro toma notas; en el minuto 12,5 suena un timbre y se intercambian los papeles. En cada SOE los examinadores tienen cinco preguntas guiadas que deben completar en 25 minutos, y las cinco tienen el mismo valor. [[S6 s. 8]]</p>
  <div class="viz"><div data-viz="soe"></div></div>
  <div class="cols cols-3" style="margin-top:14px">
    <div class="card"><h3>Examinadores</h3><p>En cada SOE hay una pareja de examinadores; por lo general, uno del país anfitrión y otro de fuera. En la medida de lo posible, el candidato no es examinado por quien lo conoce. [[S7 s. 5–6]]</p></div>
    <div class="card"><h3>Idioma</h3><p>Se admite que a veces ni los examinadores ni los candidatos usan su lengua materna, y se deja un margen para las dificultades de idioma. [[S6 s. 8]]</p></div>
    <div class="card"><h3>Imágenes</h3><p>En los orales clínicos se usan imágenes de radiografía, TC, RM y ecografía. [[S7 s. 6]]</p></div>
  </div>
</section>

<section class="wrap blk">
  <h2>Puntuación</h2>
  <p class="intro">Para cada uno de los 20 temas del día (4 SOE × 5 preguntas), cada examinador otorga 0, 1 o 2, y se suman las puntuaciones de los ocho examinadores. Para aprobar deben cumplirse las tres condiciones: por la mañana (SOE 1 + 2) al menos 25/40, por la tarde (SOE 3 + 4) al menos 25/40 y en total al menos 60/80. [[S6 s. 8]] Cambie las puntuaciones pulsando sobre ellas o elija uno de los escenarios predefinidos.</p>
  <div class="viz"><div data-viz="puan"></div></div>
  <div class="tbl-wrap" style="margin-top:14px"><table class="tbl">
    <thead><tr><th>Puntuación</th><th>Lo que ve el examinador [[S6 s. 8]]</th></tr></thead>
    <tbody>
      <tr><th><span class="tag ok">2 · aprobado</span></th><td>Fluido; sabe aplicar el conocimiento; seguro en los temas básicos; completo y con la profundidad adecuada; capaz de corregir sus propios errores.</td></tr>
      <tr><th><span class="tag warn">1 · límite</span></th><td>Solo conocimiento de datos (memorización sin explicación); comprensión débil o incompleta; superficial, sobre todo en los temas básicos; desordenado, sin estructura; decisiones clínicas ilógicas pero sin ser peligrosas.</td></tr>
      <tr><th><span class="tag crit">0 · suspenso</span></th><td>A pesar de la orientación, no responde a la pregunta o se queda callado; muestra graves carencias en la comprensión del tema; ofrece varias respuestas para que el examinador elija; enfoque clínico peligroso.</td></tr>
    </tbody>
  </table></div>
  <div class="note" style="margin-top:14px">Los examinadores no conocen las puntuaciones del candidato en los demás SOE hasta la reunión del final del día. Por eso conviene aspirar a un nivel de conocimiento amplio y homogéneo en lugar de especializarse en áreas estrechas. [[S6 s. 8]] [[S7 s. 6]]</div>
</section>

<section class="wrap blk">
  <h2>Presencial y en línea</h2>
  <p class="intro">En 2027 hay 6 sesiones en línea y 12 centros presenciales. El Comité de Examen pretende una transición gradual del examen en línea al presencial supervisado. En Ankara, Izmir, Londres y El Cairo el candidato está en el centro y los examinadores se conectan por Zoom. A los candidatos que necesiten visado se les recomienda un examen fuera de Schengen o en línea. [[S3]]</p>
  <div class="cols">
    <div class="card"><h3>En ambos formatos</h3><ul>
      <li>El examen es individual: está prohibido hablar durante la preparación y entre la preparación y el examen. No puede usarse ninguna fuente externa, ni notas físicas o digitales, ni inteligencia artificial. [[S10 s. 2–3]]</li>
      <li>El examen es anónimo: identifíquese únicamente con su número de candidato; no diga su nombre ni su hospital. [[S10 s. 2]]</li>
      <li>El rostro debe estar visible en todo momento, desde la barbilla hasta la línea del cabello. [[S10 s. 2]]</li>
      <li>A los candidatos con trastornos del habla se les concede un tiempo adicional de 3 minutos por SOE, si la carta de diagnóstico se envía como máximo 1 mes después del cierre de la inscripción. [[S10 s. 2]]</li>
    </ul></div>
    <div class="card"><h3>Diferencias</h3><ul>
      <li><b>Presencial:</b> esté en la sala de espera al menos 15 minutos antes de cada SOE. Ningún dispositivo, ni siquiera un reloj, puede entrar en la sala de preparación ni en la sala de examen. El lápiz lo facilita el personal; las preguntas y las notas se dejan en la mesa de examen. [[S10 s. 2]]</li>
      <li><b>En línea:</b> esté frente al ordenador al menos 30 minutos antes de cada SOE (por los controles de seguridad). Esté solo en la sala; las notas se rompen y se tiran tras cada sesión. La lista de equipamiento está en la pestaña <a href="#/hazirlik/gun">Día del examen</a>. [[S10 s. 3]]</li>
    </ul></div>
  </div>
</section>

<section class="wrap blk">
  <h2>Calendario de 2027 e inscripción</h2>
  <div class="cols" style="margin-top:14px;align-items:start">
    <div>
      <div class="tbl-wrap"><table class="tbl">
        <thead><tr><th>Fase de inscripción (CET)</th><th>Para quién</th></tr></thead>
        <tbody>
          <tr><td class="num">17 nov 2026, 13:30</td><td>Todos los centros para quienes trabajan en Europa; El Cairo para quienes trabajan en Egipto; Oporto y la sesión en línea de los días 20–22 de agosto para quienes trabajan en Brasil</td></tr>
          <tr><td class="num">2 dic 2026, 13:30</td><td>Las plazas restantes, para todos los candidatos</td></tr>
          <tr><td class="num">15 dic 2026, 13:30</td><td>Un número limitado de plazas adicionales para inglés, portugués y turco</td></tr>
          <tr><td class="num">21 dic 2026, 23:59</td><td><b>Cierra la inscripción</b>; después ya no puede inscribirse</td></tr>
        </tbody>
      </table></div>
      <p class="small muted" style="margin-top:10px">En la inscripción se sube una copia del título de especialista en el idioma original (para los residentes de último año, la Trainee Letter) y una fotografía nítida, sin modificar, tomada en los últimos 6 meses, que muestre la cabeza y los hombros. Para beneficiarse de la tasa de miembro de 2027, la membresía debe obtenerse antes de la inscripción. [[S3]]</p>
    </div>
    <div class="tbl-wrap"><table class="tbl">
      <thead><tr><th>Centro presencial</th><th>Fecha (2027)</th></tr></thead>
      <tbody>
        <tr><td>Ankara*</td><td class="num">19–21 mar</td></tr>
        <tr><td>Gotinga</td><td class="num">9–10 abr</td></tr>
        <tr><td>Oporto</td><td class="num">16–17 abr</td></tr>
        <tr><td>Upsala</td><td class="num">11–12 may</td></tr>
        <tr><td>Varsovia</td><td class="num">12–13 jun</td></tr>
        <tr><td>Fráncfort</td><td class="num">19–20 jun</td></tr>
        <tr><td>Izmir*</td><td class="num">2–4 jul</td></tr>
        <tr><td>Londres*</td><td class="num">17–19 sep</td></tr>
        <tr><td>Erlangen</td><td class="num">1–2 oct</td></tr>
        <tr><td>Estambul</td><td class="num">9–10 oct</td></tr>
        <tr><td>Madrid</td><td class="num">13–14 nov</td></tr>
        <tr><td>El Cairo*</td><td class="num">26–28 nov</td></tr>
        <tr><td colspan="2" class="small muted">En línea: 19–21 feb (francés/inglés), 5–7 mar (rumano/inglés), 20–22 ago (hora de Brasil; portugués/inglés), 4–5 sep (inglés), 30–31 oct (italiano/inglés), 10–12 dic (alemán/inglés). * Candidato en el centro, examinadores por Zoom. [[S3]]</td></tr>
      </tbody>
    </table></div>
  </div>
</section>

<section class="wrap blk">
  <h2>Resultado y nueva presentación</h2>
  <div class="blk-body"><ul>
    <li>El resultado se comunica el mismo día, tras la reunión de evaluación de los examinadores (call-over). La decisión del tribunal de examinadores y cada puntuación son definitivas; los examinadores no pueden discutir el resultado con el candidato. [[S3]] [[S10 s. 2]]</li>
    <li>El EDAIC es un examen de aprobado/suspenso; no se otorga ninguna otra calificación. Posteriormente se envía un informe de rendimiento con la puntuación de la mañana, de la tarde y la total. [[S6 s. 12]]</li>
    <li>El candidato que suspende no repite la Part I; el aprobado de la Part I sigue siendo válido. A la Part II se puede volver a presentar hasta aprobar, sin límite de tiempo entre intentos. [[S6 s. 13]]</li>
    <li>Las preguntas de ejemplo oficiales de la Part II de la ESAIC están en la página de preparación, en inglés, francés, italiano, alemán y español. [[S13]]</li>
  </ul></div>
</section>`,
};

/* ================= SINAVLAR · OLA/HOLA ================= */
SAYFALAR['sinav/ola'] = {
  grup: 'sinav', eyebrow: 'Exámenes · simulacro', baslik: 'Simulacros de examen · OLA y HOLA',
  lede: 'La On-Line Assessment (OLA) es una evaluación por ordenador, que se realiza cada año en abril, con la misma estructura y puntuación que la Part I. La Home On-Line Assessment (HOLA) es la versión que se realiza desde casa. [[S4]]',
  html: `
<section class="wrap blk">
  <div class="cols">
    <div class="card"><h3>¿Para qué sirve?</h3><ul>
      <li>Simulacro de examen para preparar la Part I; al hacerse en abril, es un ensayo ideal antes de la Part I del otoño. [[S4]]</li>
      <li>Medir los conocimientos de los residentes a nivel de servicio y orientar la formación. [[S4]]</li>
      <li>Seguir la propia evolución año tras año o compararse con los compañeros. [[S4]]</li>
      <li>Como examen oficial en Moldavia, Eslovenia y la Bélgica francófona. [[S4]] [[S1]]</li>
    </ul></div>
    <div class="card"><h3>Estructura e informe</h3><ul>
      <li>Dos bloques de 60 preguntas, cada una con 5 afirmaciones de verdadero/falso: el primer bloque es el Paper A (ciencias básicas) y el segundo el Paper B (clínica). Cada bloque vale como máximo 300 puntos; +1 si es correcta, 0 si está en blanco o es incorrecta. [[S4]]</li>
      <li>El informe ofrece el rendimiento por las secciones A y B y por áreas temáticas, junto con las medias nacional y general de los candidatos en la misma etapa formativa; para la comparación también se comunican las notas de corte de la Part I de años anteriores. [[S4]]</li>
      <li>La ESAIC no fija nota de corte para la OLA ni para la HOLA. [[S4]]</li>
      <li>La HOLA cuenta con unos 2000 participantes y no hay límite de plazas. [[S4]]</li>
    </ul></div>
  </div>
</section>

<section class="wrap blk">
  <h2>Fechas de 2027 e inscripción</h2>
  <div class="tbl-wrap" style="margin-top:14px"><table class="tbl">
    <tbody>
      <tr><th>OLA</th><td>16 de abril de 2027, viernes. Solo para candidatos de Moldavia, Eslovenia y la Bélgica francófona; los candidatos de otros países eligen la HOLA. [[S4]]</td></tr>
      <tr><th>HOLA</th><td>22 de abril–4 de mayo de 2027, desde casa. [[S4]]</td></tr>
      <tr><th>Inscripción de grupo</th><td>Los responsables de formación pueden inscribir a sus residentes en bloque; cierra el 5 de febrero de 2027 a las 13:30 CET. El residente inscrito en grupo no debe inscribirse además de forma individual. [[S4]]</td></tr>
      <tr><th>Inscripción individual</th><td>A través de myESAIC; abre el 6 de enero de 2027 a las 13:30 CET y cierra el 10 de marzo de 2027. [[S4]]</td></tr>
      <tr><th>Idiomas</th><td>Inglés, francés, alemán, italiano, polaco, portugués, rumano, ruso, español y turco. [[S4]]</td></tr>
      <tr><th>Cancelación</th><td>Las inscripciones a la OLA/HOLA no se reembolsan. El centro o el idioma solo pueden cambiarse antes del cierre de la inscripción; el cambio de centro puede hacerse una sola vez. [[S4]]</td></tr>
    </tbody>
  </table></div>
  <div class="note" style="margin-top:14px">La preparación para la OLA es la misma que para la Part I: la ESAIC recomienda a los candidatos leer la guía «How to prepare for the EDAIC», las preguntas de ejemplo de la Part I y la lista de lecturas recomendadas. La guía de 2022 describe además una In-Training Assessment (ITA), de bajo coste, que se hace en los centros de la Part I; alcanzar la nota de corte en la ITA no equivale a aprobar la Part I. [[S4]] [[S6 s. 4]] <a href="#/hazirlik/part1">Estrategia para la Part I →</a></div>
</section>`,
};

/* ================= HAZIRLIK · BEKLENEN BİLGİ ================= */
const HAZIRLIK_LEDE = 'Esta sección se basa en la guía «How to prepare for the EDAIC» de la ESAIC (2022, en inglés, 13 páginas; enlazada en la página de preparación de la ESAIC como «EDAIC Preparation Guide»). Las recomendaciones de la guía se han resumido en turco y, donde ha hecho falta, se han completado con los documentos vigentes de la ESAIC. [[S6]] <a href="https://esaic.org/wp-content/uploads/2023/11/how-to-prepare-for-the-edaic-2022english.pdf" target="_blank" rel="noopener">Guía original (PDF)</a>';

SAYFALAR['hazirlik/bilgi'] = {
  grup: 'hazirlik', eyebrow: 'Preparación · según la guía oficial', baslik: '¿Cómo prepararse para el examen?', lede: HAZIRLIK_LEDE,
  html: `
<section class="wrap blk">
  <h2>Conocimientos esperados</h2>
  <p class="intro">La guía agrupa los conocimientos que mide el examen en seis apartados: ciencias básicas, anestesia clínica (incluida la obstétrica), reanimación y urgencias, cuidados intensivos, dolor crónico y literatura actual. Al pulsar un área se muestran los detalles y se indica dónde se evalúa en la Part I y en la Part II. [[S6 s. 4–5]]</p>
  <div class="viz"><div data-viz="alanlar"></div></div>
</section>

<section class="wrap blk">
  <div class="cols">
    <div class="note"><b>Esta lista no es un programa de estudios.</b> La guía subraya expresamente que la lista no es el programa del examen ni la lista completa de los temas que se evalúan; se ha preparado para orientar al candidato. El EDAIC pretende abarcar el programa de formación de especialistas del Consejo Europeo de Anestesiología. [[S6 s. 5]] [[S7 s. 9]]</div>
    <div class="note"><b>Literatura actual.</b> Se espera que los candidatos conozcan los temas importantes de la literatura sobre anestesia, dolor y cuidados intensivos. Aunque se aceptan las diferencias nacionales, los temas de importancia internacional (por ejemplo, los nuevos agentes) deben conocerse aunque no se usen en todos los países. [[S6 s. 5]] [[S7 s. 9]]</div>
  </div>
</section>`,
};

SAYFALAR['hazirlik/part1'] = {
  grup: 'hazirlik', eyebrow: 'Preparación · según la guía oficial', baslik: '¿Cómo prepararse para el examen?', lede: HAZIRLIK_LEDE,
  html: `
<section class="wrap blk">
  <h2>Estrategia para la Part I</h2>
  <p class="intro">Recomendación de la guía: cada candidato debería decidir su propia estrategia para las preguntas de la Part I antes del examen. La guía describe dos estrategias posibles; a continuación se muestran ambas mediante animaciones basadas en un ejercicio de 60 preguntas. [[S6 s. 6]]</p>
  <div class="viz"><div data-viz="strateji"></div></div>
</section>

<section class="wrap blk">
  <h2>Al empezar cada pregunta</h2>
  <div class="cols cols-3" style="margin-top:14px">
    <div class="card"><h3>Lea el enunciado con cada afirmación</h3><p>Lea cada afirmación junto con el enunciado. Cada afirmación se responde con independencia de las demás afirmaciones del mismo enunciado. [[S6 s. 6]]</p></div>
    <div class="card"><h3>Responda todas</h3><p>Las respuestas incorrectas o en blanco no restan puntos. Conviene al candidato responder todas las afirmaciones. [[S2]] [[S6 s. 6]]</p></div>
    <div class="card"><h3>Planifique la transcripción</h3><p>Si en el examen en papel se marcan primero las respuestas en el cuadernillo y luego se pasan a la hoja de respuestas de lectura óptica, esto lleva unos 30 minutos. Rellenar la hoja según las instrucciones es responsabilidad del candidato; solo se usa el lápiz facilitado. [[S6 s. 6]] [[S9]]</p></div>
  </div>
</section>

<section class="wrap blk">
  <h2>Simulacro y retroalimentación</h2>
  <div class="cols" style="margin-top:14px">
    <div class="card"><h3>Ensayo con la HOLA</h3><p>La OLA y la HOLA tienen la misma estructura y puntuación que la Part I y se realizan en abril. El informe por áreas temáticas muestra en qué áreas debe estudiar más antes del examen del otoño. El Comité de Examen también considera la OLA una herramienta de preparación ideal para la Part I. [[S4]] [[S7 s. 9]]</p></div>
    <div class="card"><h3>Informe del candidato</h3><p>Tras la Part I, cada candidato recibe un informe por ejercicio y por área temática. Para quien suspende, es la información más valiosa antes de volver a presentarse. [[S6 s. 7]]</p></div>
  </div>
</section>`,
};

SAYFALAR['hazirlik/part2'] = {
  grup: 'hazirlik', eyebrow: 'Preparación · según la guía oficial', baslik: '¿Cómo prepararse para el examen?', lede: HAZIRLIK_LEDE,
  html: `
<section class="wrap blk">
  <h2>¿Qué busca el examinador?</h2>
  <p class="intro">El nivel esperado es el de un anestesiólogo especialista que ha completado su formación. Los examinadores valoran tanto el enfoque del candidato, basado en la experiencia y la comprensión, como su conocimiento de los datos. Los SOE de ciencias básicas examinan si se comprende la aplicación de las ciencias básicas a la práctica de la anestesia y los cuidados intensivos. [[S6 s. 8–9]]</p>
  <h3 style="margin:18px 0 10px">Motivos por los que suspenden los candidatos según la guía [[S6 s. 9]]</h3>
  <div class="cols cols-3">
    <div class="card"><span class="tag crit">1</span><p>Repetir sin comprender, sin entender a fondo los datos.</p></div>
    <div class="card"><span class="tag crit">2</span><p>No saber aplicar el conocimiento y las ciencias básicas a la situación clínica.</p></div>
    <div class="card"><span class="tag crit">3</span><p>No saber ordenar las ideas ni expresarlas con claridad.</p></div>
    <div class="card"><span class="tag crit">4</span><p>Razonamiento poco sólido o indecisión en la toma de decisiones y en la resolución de problemas.</p></div>
    <div class="card"><span class="tag crit">5</span><p>Falta de conocimientos o incapacidad para recordarlos.</p></div>
  </div>
</section>

<section class="wrap blk">
  <h2>¿Cómo estudiar cada área?</h2>
  <p class="intro">¿Qué libro y con qué detalle? La respuesta de la guía: lo básico es el libro de texto estándar de anestesia preferido en su país; también se espera que conozca los temas actuales de las revistas internacionales y nacionales; además existe la lista de lecturas recomendadas de la ESAIC. [[S6 s. 9]] Lo más destacado por áreas:</p>
  <details class="acc"><summary>Fisiología</summary><div class="acc-b">La fisiología cardiovascular y respiratoria se evalúa en detalle. También debe conocerse bien la aplicación a la anestesia y los cuidados intensivos de la fisiología neurológica, renal y hepática; las demás áreas de la fisiología relacionadas con la anestesia se preguntan en la medida necesaria. [[S6 s. 9]]</div></details>
  <details class="acc"><summary>Farmacología</summary><div class="acc-b">Los principios de farmacocinética y farmacodinamia se evalúan en detalle. Deben conocerse bien la farmacología y la toxicología de los fármacos usados en anestesia y de muchos de los fármacos de uso frecuente en cuidados intensivos. El anestesiólogo que lee revistas también debe comprender los protocolos de investigación y el significado de los métodos estadísticos empleados, para poder juzgar el valor de los artículos. [[S6 s. 9]]</div></details>
  <details class="acc"><summary>Anatomía aplicada</summary><div class="acc-b">Anatomía básica de las regiones donde se colocan agujas, cánulas y tubos endotraqueales y endobronquiales; anatomía aplicada del corazón y del pulmón. [[S6 s. 9]]</div></details>
  <details class="acc"><summary>Física y medición clínica</summary><div class="acc-b">El anestesiólogo mide muchos parámetros y actúa según lo que ve; por eso debe conocer el principio de funcionamiento de los monitores, sus limitaciones, su exactitud y sus fuentes de error. La física básica de los gases y los vapores y la seguridad eléctrica; los principios de funcionamiento de la máquina de anestesia y de los ventiladores, sus características de seguridad y las causas de fallo son conocimientos básicos. [[S6 s. 9]]</div></details>
  <details class="acc"><summary>Anestesia clínica y cuidados intensivos</summary><div class="acc-b">El candidato ha terminado su formación o está en el último año; debe tener experiencia en todos los tipos de anestesia y de cuidados intensivos. Se preguntan los principios y la práctica de subespecialidades como la anestesia pediátrica, la neuroanestesia, la anestesia cardiaca y la obstétrica, pero no se espera una amplia experiencia en ellas. [[S6 s. 9]]</div></details>
  <details class="acc"><summary>Urgencias</summary><div class="acc-b">Todo tipo de reanimación cardiopulmonar en todos los grupos de edad y los algoritmos de soporte vital básico/avanzado; atención prehospitalaria, primera atención de las urgencias médicas y quirúrgicas, incluido el trauma, y transporte intrahospitalario e interhospitalario. Un motivo frecuente de suspenso es abordar sin orden la situación crítica planteada y no seguir los protocolos de SVA: la valoración debe basarse en el ABCDE y, una vez iniciada la RCP, en las 4H y las 4T; cuando proceda, deben seguirse las guías del ERC. [[S6 s. 10]]</div></details>
  <details class="acc"><summary>Dolor</summary><div class="acc-b">Fisiología del dolor, diferencia entre dolor agudo y crónico, tratamiento farmacológico, otros métodos terapéuticos, manejo psicológico del paciente con dolor, atención multidisciplinar y control del dolor y de los síntomas en la fase terminal. [[S6 s. 10]]</div></details>
</section>

<section class="wrap blk">
  <h2>Técnica de examen</h2>
  <div class="cols" style="margin-top:14px">
    <div class="card"><h3>Lo que no mencione se dará por no hecho</h3><p>El examinador no ha visto cómo maneja usted un problema; basa su juicio únicamente en su actuación en el oral. No puede suponer que usted ha realizado un procedimiento o ha comprobado un monitor: tiene que decirlo. En cada pregunta teórica muestre una estructura lógica. [[S6 s. 10]]</p></div>
    <div class="card"><h3>Diálogo, no interrogatorio</h3><p>El objetivo del examinador no es solo descubrir lo que usted no sabe, sino entablar con usted un diálogo sobre el tema. Discuta el tema con conocimiento; si un tema queda totalmente fuera de su experiencia, no dude en decirlo. La mayoría de las preguntas no tienen una única respuesta correcta; se acepta la opinión basada en la evidencia y con su razonamiento expuesto. [[S6 s. 11]]</p></div>
    <div class="card"><h3>Siga el camino que conoce</h3><p>Se supone que los candidatos se han formado con técnicas estándar y habituales. En lugar de desviarse hacia métodos que cree que el examinador desea pero que no conoce, apóyese en los métodos habituales en su propia institución y que domina. El examinador puede cuestionar su respuesta para ver si está seguro. [[S6 s. 11]]</p></div>
    <div class="card"><h3>Reparta el tiempo entre las cinco preguntas</h3><p>Las cinco preguntas de cada SOE tienen el mismo valor. Si ya ha convencido al examinador en un tema, no sirve de nada dedicarle demasiado tiempo. El examinador puede cortar de repente un tema y pasar a otro; esto no significa que no esté satisfecho con su respuesta. [[S6 s. 8]] [[S6 s. 10]]</p></div>
  </div>
</section>

<section class="wrap blk">
  <h2>Estructurar el escenario clínico</h2>
  <p class="intro">El ejemplo de la guía es un escenario clínico entregado 10 minutos antes y la estructura para abordarlo. El candidato que da una respuesta lógica, bien estructurada y que explica su razonamiento comprueba que el examinador habla poco y no tiene que interrumpirle continuamente. La práctica de la exposición es imprescindible; trabaje con sus formadores y compañeros. Es aún más importante si no hace el examen en su lengua materna. [[S6 s. 10]]</p>
  <div class="viz"><div data-viz="senaryo"></div></div>
</section>

<section class="wrap blk">
  <h2>Interpretar imágenes</h2>
  <p class="intro">Se espera que los candidatos interpreten las imágenes con un enfoque sistemático y lógico y sepan explicar su sistema al examinador; puede aparecer cualquier tipo de imagen médica. Para la radiografía de tórax la guía propone un sistema de seis pasos. La radiografía de más abajo es un esquema dibujado para este atlas, no una radiografía real. [[S6 s. 11]]</p>
  <div class="viz"><div data-viz="grafi"></div></div>
</section>

<section class="wrap blk">
  <h2>Dibujar diagramas y gráficos</h2>
  <p class="intro">Los diagramas y gráficos pueden ser mostrados por el examinador, dibujados por el candidato o formar parte del escenario de entrada. En el examen presencial siempre se facilitan papel y lápiz. El ejemplo de la guía: ante la pregunta de un SOE de ciencias básicas «Discuta los factores que influyen en el transporte de oxígeno en la sangre», empezar con curvas de disociación de la oxihemoglobina con los valores marcados deja una buena impresión y le ayuda a estructurar su respuesta. También en farmacología es una clara ventaja explicar con gráficos los principios de farmacodinamia y farmacocinética. [[S6 s. 11]]</p>
  <div class="viz"><div data-viz="ohdc"></div></div>
</section>`,
};

SAYFALAR['hazirlik/gun'] = {
  grup: 'hazirlik', eyebrow: 'Preparación · según la guía oficial', baslik: '¿Cómo prepararse para el examen?', lede: HAZIRLIK_LEDE,
  html: `
<section class="wrap blk">
  <h2>Día del examen de la Part II</h2>
  <div class="cols" style="margin-top:14px">
    <div class="card"><h3>Antes de llegar</h3><ul>
      <li>El programa provisional con el horario de cada SOE llega unas 3 semanas antes del examen; la versión actualizada está colgada en la zona de espera y puede cambiar durante el día. [[S6 s. 12]]</li>
      <li>Llegue a tiempo: no se garantiza que se admita al candidato que llegue una vez comenzado el examen. Tenga en cuenta imprevistos como el tráfico y las huelgas, y la hora local. [[S6 s. 11]]</li>
      <li>Lleve la carta de invitación y un documento de identidad válido (preferiblemente el pasaporte); no se admite al examen al candidato cuya identidad no pueda verificarse. [[S6 s. 11]]</li>
    </ul></div>
    <div class="card"><h3>Durante el día</h3><ul>
      <li>Entre los SOE puede salir de la zona de espera, pero debe volver al menos 15 minutos (30 minutos en línea) antes del siguiente SOE. Si no está cuando se entrega el escenario a su grupo, puede verse obligado a empezar sin preparación. [[S6 s. 12]]</li>
      <li>Unos 15 minutos antes de cada SOE se entrega una hoja con una breve situación clínica escrita en el idioma que haya elegido. En la esquina superior derecha figuran su número de candidato y la letra de su mesa (p. ej., «12 B»). Usted toma sus notas en esa hoja; pero solo se puntúa su respuesta oral. [[S6 s. 12]]</li>
      <li>En la sala de preparación se entra con las manos y los bolsillos vacíos; no puede usar su propio lápiz ni papel. No puede haber ningún dispositivo de comunicación, ni siquiera apagado, incluido el reloj inteligente. [[S6 s. 12]] [[S10 s. 2]]</li>
      <li>Durante todo el día se le llama por su número de candidato. El café, el té, los refrescos y un almuerzo ligero son gratuitos. [[S6 s. 12]]</li>
    </ul></div>
  </div>
</section>

<section class="wrap blk">
  <h2>Part II en línea: sala y equipamiento</h2>
  <p class="intro">Condiciones del contrato del candidato de 2027. Marque lo que ya tenga preparado; las marcas se guardan solo en este navegador. Para más detalle, siga también las normas del examen en línea que envía la oficina de la ESAIC. [[S10 s. 3–5]] [[S6 s. 12]]</p>
  <div class="viz"><div data-viz="ekipman"></div></div>
</section>

<section class="wrap blk">
  <h2>Día del examen de la Part I</h2>
  <div class="blk-body"><ul>
    <li>Esté frente a la sala 30 minutos antes de cada ejercicio con su documento de identidad o pasaporte y la carta de invitación; quien llega tarde no es admitido a ese ejercicio y suspende la Part I. [[S8]]</li>
    <li>Las pertenencias se dejan al fondo de la sala y se recogen al final de cada ejercicio. No pueden entrar en la sala libros, papel ni dispositivos electrónicos; solo se usa el lápiz facilitado por la ESAIC. [[S8]]</li>
    <li>Su número de candidato viene impreso de antemano en la hoja de respuestas; compruebe que es correcto. No doble ni arrugue la hoja. [[S9]]</li>
  </ul></div>
  <p style="margin-top:14px"><a href="#/sinav/part1">Todas las normas de la sala de la Part I →</a></p>
</section>`,
};

SAYFALAR['hazirlik/araclar'] = {
  grup: 'hazirlik', eyebrow: 'Preparación · según la guía oficial', baslik: '¿Cómo prepararse para el examen?', lede: HAZIRLIK_LEDE,
  html: `
<section class="wrap blk">
  <h2>Herramientas oficiales de preparación de la ESAIC</h2>
  <p class="intro">Herramientas enumeradas en la página de preparación de la ESAIC. La recomendación de la guía es clara: la mejor preparación es una experiencia práctica amplia en anestesia, apoyada en una lectura extensa; presente y discuta los casos lo más posible con sus formadores, compañeros y mentores. También pueden ser adecuados otros cursos de preparación basados en MCQ o en SOE. [[S5]] [[S6 s. 13]]</p>
  <div class="cols cols-3">
    <div class="card"><span class="tag basic">Part I</span><h3>EDAIC Trainer</h3><p>Aplicación móvil, iniciativa del Comité de Residentes. Preguntas validadas con el mismo formato y los mismos temas que la Part I, con las respuestas correctas y sus explicaciones. [[S5]]</p></div>
    <div class="card"><span class="tag basic">Part I</span><h3>OLA / HOLA</h3><p>Simulacro de examen de abril; muestra en qué temas debe estudiar más. <a href="#/sinav/ola">Detalle →</a> [[S5]] [[S4]]</p></div>
    <div class="card"><span class="tag gold">Part I · II</span><h3>BCSAC</h3><p>Basic and Clinical Sciences Anaesthetic Course: curso de preparación para mejorar la comprensión y el conocimiento en distintas áreas de las ciencias básicas y clínicas. [[S5]]</p></div>
    <div class="card"><span class="tag clin">Part II</span><h3>VIVAC</h3><p>Viva Course: familiariza al candidato con la organización y la técnica del examen de la Part II; incluye clases explicativas y un taller de simulacro de la Part II. [[S5]]</p></div>
    <div class="card"><span class="tag gold">Part I · II</span><h3>ESAIC Academy</h3><p>Contenidos de formación en línea sobre la preparación del examen; algunos módulos están abiertos solo a los miembros de la ESAIC. [[S5]]</p></div>
    <div class="card"><span class="tag gold">Part I · II</span><h3>Preguntas de ejemplo</h3><p>Ejemplos de la Part I en inglés, francés, italiano, alemán, español y <b>turco</b>; ejemplos de la Part II en inglés, francés, italiano, alemán y español. La ESAIC no responde a preguntas sobre el contenido científico de estas preguntas. <a href="https://esaic.org/professional-growth/edaic/how-to-prepare-for-the-exam/" target="_blank" rel="noopener">Página de descarga →</a> [[S13]]</p></div>
  </div>
</section>

<section class="wrap blk">
  <h2>Lista de lecturas recomendadas</h2>
  <p class="intro">La lista de la ESAIC indica que no es más que una parte de la preparación: los candidatos también deben conocer las guías y recomendaciones actuales; ser miembro de la sociedad da acceso a las revistas correspondientes; la experiencia adquirida durante la formación es imprescindible. En la lista hay libros en inglés, francés, alemán, portugués y español; no hay libros en turco. Algunos de los libros en inglés: [[S12]]</p>
  <div class="cols" style="align-items:start">
    <div class="card"><h3>Fisiología y anatomía</h3><ul class="small">
      <li>West's Respiratory Physiology: The Essentials, 11.ª ed. (West, Luks; 2020)</li>
      <li>Principles of Physiology for the Anaesthetist, 4.ª ed. (Power, Kam; 2020)</li>
      <li>Ganong's Review of Medical Physiology, 26.ª ed. (2019)</li>
      <li>Physics, Pharmacology and Physiology for Anaesthetists (Cross, Plunkett; 2014)</li>
      <li>Clinical Anesthesia Fundamentals (Cullen; 2022)</li>
      <li>Anatomy for Anaesthetists, 9.ª ed. (Ellis, Lawson; 2013)</li>
    </ul></div>
    <div class="card"><h3>Farmacología, física y medición</h3><ul class="small">
      <li>Pharmacology for Anaesthesia and Intensive Care (Peck, Harris; 2021)</li>
      <li>Drugs in Anaesthesia and Intensive Care, 5.ª ed. (Scarth, Smith; 2016)</li>
      <li>Maths, Physics and Clinical Measurement for Anaesthesia and Intensive Care (Ebrahim; 2019)</li>
      <li>Physics in Anaesthesia, 2.ª ed. (Middleton, Phillips, Stacey; 2021)</li>
      <li>The Physics, Clinical Measurement and Equipment of Anaesthetic Practice (Magee, Tooley; 2011)</li>
    </ul></div>
    <div class="card"><h3>Anestesia y cuidados intensivos</h3><ul class="small">
      <li>Smith and Aitkenhead's Textbook of Anaesthesia, 7.ª ed. (2019)</li>
      <li>Morgan and Mikhail's Clinical Anesthesiology, 7.ª ed. (2022)</li>
      <li>Miller's Anesthesia, 9.ª ed. (2019)</li>
      <li>Oxford Textbook of Anaesthesia (2017)</li>
      <li>Oh's Intensive Care Manual, 8.ª ed. (2018)</li>
      <li>Textbook of Critical Care, 8.ª ed. (Vincent, Abraham; 2022)</li>
    </ul></div>
    <div class="card"><h3>Orientados al examen</h3><ul class="small">
      <li>How to pass the EDAIC (Varvinskiy, Zerafa, Hill; Oxford University Press 2023)</li>
      <li>1,000 Practice MTF MCQs for the Primary and Final FRCA (Ebrahim y cols.; 2019)</li>
      <li>MCQs in Regional Anaesthesia and Pain Therapy (Sehmbi; 2017)</li>
      <li>Web: frca.co.uk, dr-podcast.co.uk, bjaed.org</li>
    </ul></div>
  </div>
  <p style="margin-top:12px"><a href="https://esaic.org/wp-content/uploads/2025/10/Recommended-Reading-List-for-EDAIC.pdf" target="_blank" rel="noopener">Lista completa (PDF) →</a></p>
</section>

<section class="wrap blk">
  <div class="note warn"><b>Las preguntas del examen son confidenciales.</b> Las preguntas son propiedad de la ESAIC. En la Part I, copiar las preguntas por cualquier medio supone la descalificación y 2 años de prohibición. Los candidatos de la Part II se comprometen a no divulgar las preguntas y a destruir sus notas de preparación inmediatamente después del examen. No se fíe de la circulación de «preguntas recordadas»; este atlas tampoco publica preguntas reales del examen. [[S8]] [[S10 s. 1]]</div>
</section>`,
};

SAYFALAR['hazirlik/liste'] = {
  grup: 'hazirlik', eyebrow: 'Preparación · según la guía oficial', baslik: '¿Cómo prepararse para el examen?', lede: HAZIRLIK_LEDE,
  html: `
<section class="wrap blk">
  <h2>Mi lista de preparación</h2>
  <p class="intro">Pasos extraídos de la guía y de los documentos vigentes de la ESAIC. Marque los que haya completado; las marcas se guardan solo en este navegador.</p>
  <div class="viz"><div data-viz="liste"></div></div>
</section>`,
};

/* ================= DERSLER ================= */
SAYFALAR['dersler'] = {
  grup: 'dersler', eyebrow: 'Lecciones', baslik: 'Capítulos de las lecciones',
  lede: 'Los temas del examen se abordan en el orden de los capítulos de los libros de referencia. Cada lección incluye sus propias figuras y animaciones. <span data-sayi="toplam">365</span> lecciones en nueve módulos.',
  html: `
<section class="wrap blk">
  <div class="modul">
    <a class="card" href="#/dersler/fizyoloji"><span class="no">01 · Publicado · capítulo a capítulo</span><h3>Fisiología</h3><p class="small muted">Fisiología respiratoria, cardiovascular, neurológica, renal, hepática y endocrina; embarazo, infancia, envejecimiento; coagulación, equilibrio ácido-base; medición fisiológica.</p><span class="where"><span class="tag basic">Paper A</span><span class="tag basic">SOE 1</span></span></a>
    <a class="card" href="#/dersler/farmakoloji"><span class="no">02 · Publicado · lección a lección</span><h3>Farmacología</h3><p class="small muted">Farmacocinética, farmacodinamia, receptores; anestésicos, analgésicos, relajantes musculares, fármacos cardiovasculares; fluidos, antimicrobianos, coagulación, hormonas.</p><span class="where"><span class="tag basic">Paper A</span><span class="tag basic">SOE 2</span></span></a>
    <a class="card" href="#/dersler/fizik"><span class="no">03 · Publicado · lección a lección</span><h3>Física y medición clínica</h3><p class="small muted">Gases, vapores, flujo y presión; monitores, vaporizador y ventilador; óptica, ecografía, seguridad eléctrica; matemáticas básicas y estadística.</p><span class="where"><span class="tag basic">Paper A</span><span class="tag basic">SOE 2</span></span></a>
    <a class="card" href="#/dersler/anatomi"><span class="no">04 · Publicado · lección a lección</span><h3>Anatomía</h3><p class="small muted">Vía aérea, tórax y corazón; columna vertebral y canal vertebral; nervios periféricos, autónomos y craneales; órbita, pared abdominal, vías del dolor.</p><span class="where"><span class="tag basic">Paper A</span><span class="tag basic">SOE 1</span></span></a>
    <a class="card" href="#/dersler/fizik/29"><span class="no">05 · Publicado · en el módulo de física</span><h3>Estadística</h3><p class="small muted">Error e incertidumbre, diseño de estudios, metaanálisis, tipos de datos, distribuciones, tendencia central y dispersión, pruebas estadísticas habituales (Física · Capítulo 29).</p><span class="where"><span class="tag basic">Paper A</span></span></a>
    <a class="card" href="#/dersler/klinik"><span class="no">06 · Publicado · lección a lección</span><h3>Anestesia clínica</h3><p class="small muted">Evaluación preoperatoria, anestesia general y regional, obstetricia, subespecialidades, complicaciones.</p><span class="where"><span class="tag clin">Paper B</span><span class="tag clin">SOE 3</span></span></a>
    <a class="card" href="#/dersler/yogun"><span class="no">07 · Publicado · lección a lección</span><h3>Cuidados intensivos</h3><p class="small muted">Insuficiencia circulatoria y respiratoria, sepsis, líquidos y electrolitos, insuficiencia renal, trauma, ética.</p><span class="where"><span class="tag clin">Paper B</span><span class="tag clin">SOE 4</span></span></a>
    <a class="card" href="#/dersler/resus"><span class="no">08 · Publicado · lección a lección</span><h3>Reanimación y urgencias</h3><p class="small muted">Soporte vital básico y avanzado, atención prehospitalaria, trauma, transporte.</p><span class="where"><span class="tag clin">Paper B</span><span class="tag clin">SOE 4</span></span></a>
    <a class="card" href="#/dersler/agri"><span class="no">09 · Publicado · lección a lección</span><h3>Dolor</h3><p class="small muted">Fisiología del dolor, tratamiento del dolor agudo y crónico, atención multidisciplinar, fase terminal.</p><span class="where"><span class="tag clin">Paper B</span></span></a>
    <a class="card" href="#/dersler/literatur"><span class="no">10 · Publicado · guía a guía</span><h3>Literatura actual</h3><p class="small muted">Guías europeas e internacionales de acceso abierto: reanimación del ERC, sepsis, SDRA, evaluación preoperatoria, hemorragia perioperatoria, fármacos antitrombóticos y anestesia regional, delirio, NVPO, dolor agudo.</p><span class="where"><span class="tag clin">Paper B</span><span class="tag clin">SOE 3–4</span></span></a>
  </div>
  <p class="small muted" style="margin-top:12px">Las etiquetas indican dónde se evalúa el tema (Preparación › Conocimientos esperados). [[S6 s. 4–9]]</p>
</section>`,
};

SAYFALAR['dersler/fizyoloji'] = {
  grup: 'dersler', eyebrow: 'Lecciones · 01', baslik: 'Fisiología',
  lede: 'La fisiología es materia del Paper A en la Part I y del SOE 1 en la Part II. El SOE 1 se abre con una pregunta de fisiología entregada 10 minutos antes; según la guía, la fisiología cardiovascular y respiratoria se pregunta en detalle. [[S6 s. 7]] [[S6 s. 9]] Las lecciones siguen por orden los 89 capítulos del libro Basic Physiology for Anaesthetists de Chambers, Huang y Matthews [[K1]]; los temas que no están en el libro se completan con lecciones adicionales de Power y Kam [[K2]].',
  html: `
<section class="wrap blk">
  <h2>Alcance (según la guía)</h2>
  <div class="cols" style="margin-top:14px">
    <div class="card basic"><h3>Conocimientos esperados</h3><ul>
      <li>Fisiología respiratoria, cardiovascular y neurofisiología</li>
      <li>Fisiología renal y hepática, endocrinología</li>
      <li>Fisiología del embarazo, de la infancia y del envejecimiento</li>
      <li>Coagulación y regulación del equilibrio ácido-base</li>
      <li>Medición fisiológica: presión arterial, gasto cardiaco, función pulmonar, renal y hepática, análisis de gases en sangre, coagulación</li>
    </ul><p class="small muted">Fisiología normal y patológica junto con bioquímica. [[S6 s. 4]]</p></div>
    <div class="card basic"><h3>¿Cómo se evalúa?</h3><ul>
      <li><b>Paper A:</b> preguntas MTF del ejercicio de ciencias básicas. [[S6 s. 6]]</li>
      <li><b>SOE 1:</b> se abre con una pregunta de fisiología; pueden preguntarse todos los temas de fisiología y fisiopatología; la acompaña al menos una pregunta de anatomía. [[S6 s. 7]]</li>
      <li>Los SOE de ciencias básicas examinan la aplicación del conocimiento a la práctica de la anestesia y los cuidados intensivos: no la memorización, sino la comprensión y la aplicación. [[S6 s. 9]]</li>
      <li>Dibujar gráficos es una ventaja; p. ej., en la pregunta sobre el transporte de oxígeno, las curvas de disociación con los valores marcados. <a href="#/hazirlik/part2">Ejemplo →</a> [[S6 s. 11]]</li>
    </ul></div>
  </div>
</section>

<section class="wrap blk">
  <h2>¿Cómo se tratará cada capítulo?</h2>
  <ol class="ders-format" style="margin-top:14px">
    <li><b>Animación</b>El mecanismo principal del capítulo, paso a paso, con una animación que puede reproducirse y pausarse.</li>
    <li><b>Conceptos básicos</b>Definiciones, ecuaciones y valores que hay que conocer, con sus unidades.</li>
    <li><b>En la Part I</b>Puntos del tema que pueden convertirse en afirmaciones MTF; afirmaciones de ejemplo escritas para el atlas.</li>
    <li><b>En la Part II</b>Una pregunta de apertura al estilo del SOE 1, un esquema de respuesta estructurada y el gráfico que debe dibujarse.</li>
    <li><b>Autoevaluación</b>Preguntas de final de capítulo y registro de progreso.</li>
  </ol>
</section>

<section class="wrap blk">
  <h2>Capítulos</h2>
  <p class="intro">Los capítulos disponibles son enlaces; los que complete quedan marcados en este navegador. Los textos de las lecciones y los dibujos se han preparado para este atlas; no se copian de los libros.</p>
  <div class="viz"><div data-viz="icindekiler"></div></div>
</section>`,
};

SAYFALAR['dersler/farmakoloji'] = {
  grup: 'dersler', eyebrow: 'Lecciones · 02', baslik: 'Farmacología',
  lede: 'La farmacología es materia del Paper A en la Part I y del SOE 2 en la Part II. El SOE 2 se abre con una pregunta de farmacología entregada 10 minutos antes; se preguntan en detalle los principios de farmacocinética y farmacodinamia. [[S6 s. 7]] [[S6 s. 9]] Las lecciones siguen por orden los 26 capítulos del libro Pharmacology for Anaesthesia and Intensive Care de Peck y Harris; los capítulos largos se dividen en varias lecciones cortas según los epígrafes del propio libro. [[K3]]',
  html: `
<section class="wrap blk">
  <h2>Alcance (según la guía)</h2>
  <div class="cols" style="margin-top:14px">
    <div class="card basic"><h3>Conocimientos esperados</h3><ul>
      <li>Principios básicos de la acción de los fármacos; farmacocinética y farmacodinamia</li>
      <li>Interacción receptor-fármaco</li>
      <li>Propiedades fisicoquímicas y formulaciones de los fármacos</li>
      <li>Efectos y toxicidad de los fármacos</li>
      <li>Farmacología de los fármacos usados en anestesia y en medicina interna</li>
    </ul><p class="small muted">[[S6 s. 4]]</p></div>
    <div class="card basic"><h3>¿Cómo se evalúa?</h3><ul>
      <li><b>Paper A:</b> preguntas MTF del ejercicio de ciencias básicas. [[S6 s. 6]]</li>
      <li><b>SOE 2:</b> se abre con una pregunta de farmacología y abarca la farmacología aplicada de interés para el anestesiólogo; al menos una pregunta es de medición clínica. [[S6 s. 7]]</li>
      <li>Deben conocerse bien la farmacología y la toxicología de los fármacos de anestesia y de los de uso frecuente en cuidados intensivos. [[S6 s. 9]]</li>
    </ul></div>
  </div>
</section>

<section class="wrap blk">
  <h2>¿Cómo se trata cada lección?</h2>
  <ol class="ders-format" style="margin-top:14px">
    <li><b>Figura y animación</b>Cada tema con una figura: mecanismo de acción, curva cinética, dosis-respuesta o comparación.</li>
    <li><b>Texto breve</b>Todo el contenido del libro, sin repeticiones ni relleno; las propiedades de los fármacos en fichas y tablas.</li>
    <li><b>En la Part I</b>Tres preguntas MTF escritas para el atlas.</li>
    <li><b>En la Part II</b>Pregunta de apertura al estilo del SOE 2, esquema de respuesta y gráfico que debe dibujarse.</li>
    <li><b>Autoevaluación</b>Resumen y registro de progreso.</li>
  </ol>
</section>

<section class="wrap blk">
  <h2>Lecciones</h2>
  <p class="intro">Las lecciones disponibles son enlaces; las que complete quedan marcadas en este navegador. Los textos y los dibujos de las lecciones se han preparado para este atlas; no se copian del libro. Los datos de dosis y administración son para la preparación del examen; para decisiones clínicas consulte la información actualizada del producto y las guías.</p>
  <div class="viz"><div data-viz="farIcindekiler"></div></div>
</section>`,
};

SAYFALAR['dersler/klinik'] = {
  grup: 'dersler', eyebrow: 'Lecciones · 06', baslik: 'Anestesia clínica',
  lede: 'La anestesia clínica es materia del Paper B en la Part I y del SOE 3 en la Part II. [[S6 s. 4–8]] Las lecciones siguen por orden los capítulos del libro Clinical Anesthesiology de Morgan y Mikhail; los capítulos largos se dividen en varias lecciones cortas según los epígrafes del propio libro. [[K7]]',
  html: `
<section class="wrap blk">
  <h2>¿Cómo se trata cada lección?</h2>
  <ol class="ders-format" style="margin-top:14px">
    <li><b>Explicación con figuras</b>Los algoritmos, árboles de decisión y curvas, en esquemas interactivos; los dispositivos, posiciones y puntos de intervención, en dibujos rotulados.</li>
    <li><b>Texto breve</b>Todo el contenido del libro, sin repeticiones ni relleno; dosis, umbrales y comparaciones en fichas y tablas.</li>
    <li><b>En la Part I</b>Tres preguntas MTF escritas para el atlas.</li>
    <li><b>En la Part II</b>Escenario clínico al estilo del SOE 3 y esquema de respuesta.</li>
    <li><b>Autoevaluación</b>Resumen y registro de progreso.</li>
  </ol>
</section>

<section class="wrap blk">
  <h2>Lecciones</h2>
  <p class="intro">Las lecciones disponibles son enlaces; las que complete quedan marcadas en este navegador. Los textos de las lecciones y las figuras se han preparado para este atlas; no se copian del libro. Los datos de dosis y administración son para la preparación del examen; para decisiones clínicas consulte la información actualizada del producto y las guías.</p>
  <div class="viz"><div data-viz="klIcindekiler"></div></div>
</section>`,
};

SAYFALAR['dersler/yogun'] = {
  grup: 'dersler', eyebrow: 'Lecciones · 07', baslik: 'Cuidados intensivos',
  lede: 'Los cuidados intensivos son materia del Paper B en la Part I y del SOE 4 en la Part II. [[S6 s. 4–9]] Las lecciones siguen por orden los capítulos de cuidados intensivos del libro Clinical Anesthesiology de Morgan y Mikhail (líquidos y electrolitos, equilibrio ácido-base, nutrición, problemas de cuidados intensivos, ventilación mecánica); los capítulos largos se dividen en varias lecciones cortas según los epígrafes del propio libro. [[K7]]',
  html: `
<section class="wrap blk">
  <h2>¿Cómo se trata cada lección?</h2>
  <ol class="ders-format" style="margin-top:14px">
    <li><b>Explicación con figuras</b>Los algoritmos, árboles de decisión y curvas, en esquemas interactivos; los dispositivos, posiciones y puntos de intervención, en dibujos rotulados.</li>
    <li><b>Texto breve</b>Todo el contenido del libro, sin repeticiones ni relleno; dosis, umbrales y comparaciones en fichas y tablas.</li>
    <li><b>En la Part I</b>Tres preguntas MTF escritas para el atlas.</li>
    <li><b>En la Part II</b>Escenario de cuidados intensivos al estilo del SOE 4 y esquema de respuesta.</li>
    <li><b>Autoevaluación</b>Resumen y registro de progreso.</li>
  </ol>
</section>

<section class="wrap blk">
  <h2>Lecciones</h2>
  <p class="intro">Las lecciones disponibles son enlaces; las que complete quedan marcadas en este navegador. Los textos de las lecciones y las figuras se han preparado para este atlas; no se copian del libro. Los datos de dosis y administración son para la preparación del examen; para decisiones clínicas consulte la información actualizada del producto y las guías.</p>
  <div class="viz"><div data-viz="ybIcindekiler"></div></div>
</section>`,
};

SAYFALAR['dersler/resus'] = {
  grup: 'dersler', eyebrow: 'Lecciones · 08', baslik: 'Reanimación y urgencias',
  lede: 'La reanimación y las urgencias son materia del Paper B en la Part I y del SOE 4 en la Part II. [[S6 s. 4–9]] Las lecciones siguen por orden los capítulos de trauma y cirugía de urgencia y de reanimación cardiopulmonar del libro Clinical Anesthesiology de Morgan y Mikhail; los capítulos largos se dividen en varias lecciones cortas según los epígrafes del propio libro. [[K7]]',
  html: `
<section class="wrap blk">
  <h2>¿Cómo se trata cada lección?</h2>
  <ol class="ders-format" style="margin-top:14px">
    <li><b>Explicación con figuras</b>Los algoritmos, árboles de decisión y curvas, en esquemas interactivos; los dispositivos, posiciones y puntos de intervención, en dibujos rotulados.</li>
    <li><b>Texto breve</b>Todo el contenido del libro, sin repeticiones ni relleno; dosis, umbrales y comparaciones en fichas y tablas.</li>
    <li><b>En la Part I</b>Tres preguntas MTF escritas para el atlas.</li>
    <li><b>En la Part II</b>Escenario de urgencias/reanimación al estilo del SOE 4 y esquema de respuesta.</li>
    <li><b>Autoevaluación</b>Resumen y registro de progreso.</li>
  </ol>
</section>

<section class="wrap blk">
  <h2>Lecciones</h2>
  <p class="intro">Las lecciones disponibles son enlaces; las que complete quedan marcadas en este navegador. Los textos de las lecciones y las figuras se han preparado para este atlas; no se copian del libro. Los datos de dosis y administración son para la preparación del examen; para decisiones clínicas consulte la información actualizada del producto y las guías.</p>
  <div class="viz"><div data-viz="rsIcindekiler"></div></div>
</section>`,
};

SAYFALAR['dersler/agri'] = {
  grup: 'dersler', eyebrow: 'Lecciones · 09', baslik: 'Dolor',
  lede: 'El dolor es materia del Paper B en la Part I. [[S6 s. 4–9]] Las lecciones siguen por orden el capítulo de tratamiento del dolor crónico del libro Clinical Anesthesiology de Morgan y Mikhail; el capítulo largo se divide en varias lecciones cortas según los epígrafes del propio libro. [[K7]]',
  html: `
<section class="wrap blk">
  <h2>¿Cómo se trata cada lección?</h2>
  <ol class="ders-format" style="margin-top:14px">
    <li><b>Explicación con figuras</b>Los algoritmos, árboles de decisión y curvas, en esquemas interactivos; los dispositivos, posiciones y puntos de intervención, en dibujos rotulados.</li>
    <li><b>Texto breve</b>Todo el contenido del libro, sin repeticiones ni relleno; dosis, umbrales y comparaciones en fichas y tablas.</li>
    <li><b>En la Part I</b>Tres preguntas MTF escritas para el atlas.</li>
    <li><b>En la Part II</b>Escenario de dolor al estilo del SOE y esquema de respuesta.</li>
    <li><b>Autoevaluación</b>Resumen y registro de progreso.</li>
  </ol>
</section>

<section class="wrap blk">
  <h2>Lecciones</h2>
  <p class="intro">Las lecciones disponibles son enlaces; las que complete quedan marcadas en este navegador. Los textos de las lecciones y las figuras se han preparado para este atlas; no se copian del libro. Los datos de dosis y administración son para la preparación del examen; para decisiones clínicas consulte la información actualizada del producto y las guías.</p>
  <div class="viz"><div data-viz="agIcindekiler"></div></div>
</section>`,
};

SAYFALAR['dersler/literatur'] = {
  grup: 'dersler', eyebrow: 'Lecciones · 10', baslik: 'Literatura actual',
  lede: 'La guía considera la literatura actual una de las seis áreas de conocimiento que se esperan en el examen. [[S6 s. 4–9]] Este módulo trata las guías europeas e internacionales de acceso abierto más importantes para el EDAIC: cada lección explica las recomendaciones de una guía, sus niveles de evidencia y lo que cambia respecto a la versión anterior; enlaza con el tema correspondiente de las lecciones basadas en libros.',
  html: `
<section class="wrap blk">
  <h2>¿Cómo se trata cada lección?</h2>
  <ol class="ders-format" style="margin-top:14px">
    <li><b>Explicación con figuras</b>Los algoritmos, árboles de decisión y curvas, en esquemas interactivos; los dispositivos, posiciones y puntos de intervención, en dibujos rotulados.</li>
    <li><b>Texto breve</b>Todas las recomendaciones de la guía y sus niveles de evidencia, sin repeticiones ni relleno; algoritmos en figuras, umbrales y dosis en fichas y tablas.</li>
    <li><b>En la Part I</b>Tres preguntas MTF escritas para el atlas.</li>
    <li><b>En la Part II</b>Escenario al estilo del SOE basado en la guía y esquema de respuesta.</li>
    <li><b>Autoevaluación</b>Resumen y registro de progreso.</li>
  </ol>
</section>

<section class="wrap blk">
  <h2>Lecciones</h2>
  <p class="intro">Las lecciones disponibles son enlaces; las que complete quedan marcadas en este navegador. Los textos de las lecciones y las figuras se han preparado para este atlas; no se copian del libro. Los datos de dosis y administración son para la preparación del examen; para decisiones clínicas consulte la información actualizada del producto y las guías.</p>
  <div class="viz"><div data-viz="ltIcindekiler"></div></div>
</section>`,
};

SAYFALAR['dersler/fizik'] = {
  grup: 'dersler', eyebrow: 'Lecciones · 03', baslik: 'Física y medición clínica',
  lede: 'La física y la medición clínica son materia del Paper A en la Part I y del SOE 2 en la Part II. [[S6 s. 4–7]] Las lecciones siguen por orden los 29 capítulos del libro Physics in Anaesthesia de Middleton, Phillips y Stacey; los capítulos largos se dividen en varias lecciones cortas según los epígrafes del propio libro. [[K6]]',
  html: `
<section class="wrap blk">
  <h2>¿Cómo se trata cada lección?</h2>
  <ol class="ders-format" style="margin-top:14px">
    <li><b>Explicación con figuras</b>Cada tema con una figura: curvas y circuitos en esquemas interactivos, dispositivos en dibujos rotulados.</li>
    <li><b>Texto breve</b>Todo el contenido del libro, sin repeticiones ni relleno; ecuaciones, unidades y cifras en fichas y tablas.</li>
    <li><b>En la Part I</b>Tres preguntas MTF escritas para el atlas.</li>
    <li><b>En la Part II</b>Pregunta de medición/equipamiento al estilo del SOE 2 y esquema de respuesta.</li>
    <li><b>Autoevaluación</b>Resumen y registro de progreso.</li>
  </ol>
</section>

<section class="wrap blk">
  <h2>Lecciones</h2>
  <p class="intro">Las lecciones disponibles son enlaces; las que complete quedan marcadas en este navegador. Los textos de las lecciones y las figuras se han preparado para este atlas; no se copian del libro.</p>
  <div class="viz"><div data-viz="fkIcindekiler"></div></div>
</section>`,
};

SAYFALAR['dersler/anatomi'] = {
  grup: 'dersler', eyebrow: 'Lecciones · 04', baslik: 'Anatomía',
  lede: 'La anatomía es materia del Paper A en la Part I y del SOE 1 en la Part II. [[S6 s. 4–7]] Las lecciones siguen por orden los 8 capítulos del libro Anatomy for Anaesthetists de Ellis y Lawson; los capítulos largos se dividen en varias lecciones cortas según los epígrafes del propio libro. [[K5]]',
  html: `
<section class="wrap blk">
  <h2>¿Cómo se trata cada lección?</h2>
  <ol class="ders-format" style="margin-top:14px">
    <li><b>Dibujo anatómico</b>Cada tema con un dibujo; rótulos y puntos pulsables sobre las estructuras.</li>
    <li><b>Texto breve</b>Todo el contenido del libro, sin repeticiones ni relleno; relaciones y niveles en fichas y tablas.</li>
    <li><b>En la Part I</b>Tres preguntas MTF escritas para el atlas.</li>
    <li><b>En la Part II</b>Pregunta de anatomía aplicada al estilo del SOE 1 y esquema de respuesta.</li>
    <li><b>Autoevaluación</b>Resumen y registro de progreso.</li>
  </ol>
</section>

<section class="wrap blk">
  <h2>Lecciones</h2>
  <p class="intro">Las lecciones disponibles son enlaces; las que complete quedan marcadas en este navegador. Los textos de las lecciones y los dibujos se han preparado para este atlas; no se copian del libro.</p>
  <div class="viz"><div data-viz="anIcindekiler"></div></div>
</section>`,
};

/* ================= KAYNAKLAR ================= */
SAYFALAR['kaynaklar'] = {
  grup: 'kaynaklar', eyebrow: 'Fuentes', baslik: 'Fuentes',
  lede: 'S: documentos oficiales de la ESAIC en que se basa la información del examen. K: libros de referencia de los módulos de lecciones. Al pulsar las marcas de fuente del texto (como S6 · 7, K1 · 3) se muestran el documento y la página correspondientes.',
  html: `
<section class="wrap blk">
  <div data-viz="kaynaklar"></div>
</section>
<section class="wrap blk">
  <h2>Método de este atlas</h2>
  <div class="blk-body"><ul>
    <li>El formato del examen, las condiciones, las fechas y las tasas se han tomado únicamente de los documentos públicos de la ESAIC y se han resumido en turco. Cuando hay diferencias entre documentos, se ha tomado como base el más reciente: por ejemplo, la guía de 2022 indica para la Part II el periodo febrero–noviembre y la página actual de la Part II, febrero–diciembre.</li>
    <li>La sección de preparación se basa en la guía de 2022 «How to prepare for the EDAIC», enlazada en la página de preparación de la ESAIC como «EDAIC Preparation Guide». Los datos que no están en la guía pero se han añadido como aclaración (p. ej., los criterios de calidad de la radiografía de tórax) se indican así en el texto.</li>
    <li>La pregunta MTF de ejemplo, los escenarios de puntuación de la Part II, la radiografía esquemática y las curvas se han preparado para este atlas y están etiquetados como tales. No se usan preguntas reales del examen ni «preguntas recordadas».</li>
    <li>Toda la información con fechas y tasas se comprobó el 21 de noviembre de 2026.</li>
  </ul></div>
</section>`,
};
