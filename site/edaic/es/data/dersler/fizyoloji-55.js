/* Fizyoloji Bölüm 55 · Kas iğcikleri ve Golgi tendon organları (K1 İngilizce baskı s. 246–248).
   Ders metni, sorular ve bileşen açıklamaları bu atlas için yazılmıştır; kitaptan metin, tablo ya da şekil kopyalanmaz.
   Her olgusal bilgi K1 sayfa işaretiyle İngilizce özgün sayfaya bağlıdır. */
VERI.sorular = VERI.sorular || {};
VERI.sorular['fiz55-1'] = {
  no: 1, kok: 'Sobre el huso muscular:', kagit: 'Paper A · fisiología, Capítulo 55', kaynak: '[[K1 s. 246–247]]',
  onermeler: [
    { t: 'La cápsula del huso muscular contiene 20–30 fibras intrafusales.', d: false, n: 'Falso. La cápsula contiene 3–12 fibras intrafusales especializadas. [[K1 s. 246]]' },
    { t: 'Las fibras intrafusales se disponen en paralelo a las extrafusales; el estiramiento de las fibras extrafusales modifica la longitud de la fibra intrafusal.', d: true, n: 'Verdadero. La disposición en paralelo permite al huso detectar la longitud del músculo. [[K1 s. 246]]' },
    { t: 'En la fibra de cadena nuclear los núcleos se distribuyen a lo largo de la fibra; no hay ensanchamiento central.', d: true, n: 'Verdadero. En la fibra de bolsa nuclear, en cambio, los núcleos se agrupan en el ensanchamiento central. [[K1 s. 246]]' },
    { t: 'Las fibras aferentes de tipo II informan tanto de la longitud de la fibra intrafusal como de la velocidad a la que cambia dicha longitud.', d: false, n: 'Falso. Las fibras de tipo II informan solo de la longitud estática; las que informan a la vez de la longitud y de la velocidad de cambio son las fibras de tipo Ia. [[K1 s. 247]]' },
    { t: 'Las motoneuronas γ inervan los extremos externos contráctiles de las fibras intrafusales y cada una llega a varios husos.', d: true, n: 'Verdadero. Las fibras sensitivas, en cambio, rodean la zona central no contráctil. [[K1 s. 247]]' },
  ],
};
VERI.sorular['fiz55-2'] = {
  no: 2, kok: 'Sobre los órganos tendinosos de Golgi, las aferentes del huso y la coactivación α–γ:', kagit: 'Paper A · fisiología, Capítulo 55', kaynak: '[[K1 s. 247]]',
  onermeler: [
    { t: 'El órgano tendinoso de Golgi se dispone en paralelo a las fibras extrafusales y detecta la longitud del músculo.', d: false, n: 'Falso. Se dispone en serie con las fibras extrafusales y detecta la tensión del músculo. [[K1 s. 247]]' },
    { t: 'Cada órgano tendinoso de Golgi está inervado por una aferente de tipo Ia y una motoneurona γ.', d: false, n: 'Falso. Está inervado por una sola neurona aferente de tipo Ib; no tiene inervación motora. [[K1 s. 247]]' },
    { t: 'Los órganos tendinosos de Golgi se encuentran en la unión entre el músculo esquelético y el tendón.', d: true, n: 'Verdadero. Son receptores de estiramiento de la unión musculotendinosa. [[K1 s. 247]]' },
    { t: 'En la contracción voluntaria, las motoneuronas α y γ se activan simultáneamente.', d: true, n: 'Verdadero. La contracción de los extremos intrafusales impide que el huso se relaje cuando el músculo se acorta y mantiene su sensibilidad. [[K1 s. 247]]' },
    { t: 'Las fibras aferentes de tipo Ia reciben aferencias solo de las fibras de cadena nuclear.', d: false, n: 'Falso. Las fibras Ia reciben aferencias de las fibras de bolsa nuclear y de cadena nuclear; las de tipo II, solo de las de cadena nuclear. [[K1 s. 247]]' },
  ],
};
VERI.sorular['fiz55-3'] = {
  no: 3, kok: 'Sobre los reflejos y el tono muscular:', kagit: 'Paper A · fisiología, Capítulo 55', kaynak: '[[K1 s. 247–248]]',
  onermeler: [
    { t: 'En el reflejo rotuliano, la sinapsis entre la aferente de tipo Ia y la motoneurona α es excitadora y su neurotransmisor es el glutamato.', d: true, n: 'Verdadero. Esta sinapsis se encuentra en el asta anterior de la médula espinal. [[K1 s. 247]]' },
    { t: 'En el reflejo rotuliano, la inhibición del músculo isquiotibial se produce mediante una sinapsis GABAérgica directa de la fibra Ia con la motoneurona α del isquiotibial.', d: false, n: 'Falso. La fibra Ia actúa a través de una interneurona inhibidora; el neurotransmisor de esta sinapsis es la glicina. [[K1 s. 247–248]]' },
    { t: 'La maniobra de Jendrassik acentúa el reflejo rotuliano al disminuir la descarga de las motoneuronas γ.', d: false, n: 'Falso. Aumenta la descarga γ; sube la tensión basal del huso y el reflejo se acentúa. [[K1 s. 248]]' },
    { t: 'El reflejo barorreceptor es un ejemplo de reflejo cuya señal procede del sistema nervioso autónomo.', d: true, n: 'Verdadero. El reflejo rotuliano procede de una aferente sensitiva periférica y el reflejo nauseoso, de un nervio craneal. [[K1 s. 247]]' },
    { t: 'En la lesión medular aguda los músculos están primero hipotónicos o flácidos; hacia las 2 semanas el tono aumenta y se desarrolla espasticidad.', d: true, n: 'Verdadero. La primera fase es el shock espinal; se desconoce el mecanismo del aumento posterior de la actividad γ. [[K1 s. 248]]' },
  ],
};

const D55_NAV = [
  ['d55-igcik', 'Huso muscular'], ['d55-yanit', 'Fibras Ia y II'], ['d55-koakt', 'Coactivación α–γ'], ['d55-golgi', 'Órgano tendinoso de Golgi'],
  ['d55-refleks', 'Arco reflejo'], ['d55-diz', 'Reflejo rotuliano'], ['d55-tonus', 'Tono y shock espinal'],
  ['d55-p1', 'Part I'], ['d55-p2', 'Part II'], ['d55-ozet', 'Resumen'],
];

SAYFALAR['dersler/fizyoloji/55'] = {
  grup: 'dersler', eyebrow: 'Fisiología · Parte 4 · Neurofisiología · Capítulo 55', baslik: 'Husos musculares y órganos tendinosos de Golgi',
  lede: 'El huso muscular mide la longitud del músculo y el órgano tendinoso de Golgi, su tensión. Ambos actúan como receptores sensitivos en la propiocepción y en arcos reflejos como el del reflejo rotuliano; el tono muscular se regula a través del nervio motor γ del huso. [[K1 s. 246–248]]',
  html: `
<nav class="wrap ders-nav" aria-label="En este capítulo">${D55_NAV.map(([id, ad], i) => `<button type="button" data-scroll="${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="d55-igcik">
  <h2>Propiocepción y estructura del huso muscular</h2>
  <p class="intro">La propiocepción es la percepción de los estímulos relacionados con la posición del cuerpo en el espacio y el equilibrio postural: los mecanorreceptores de músculos, articulaciones y tendones transmiten al SNC información sobre la posición articular, el movimiento, la vibración y la presión. Hay dos receptores principales: el huso muscular, que detecta los cambios de longitud, y el órgano tendinoso de Golgi, que detecta la tensión. [[K1 s. 246]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Huso muscular: fibras y nervios</h3></div>
    <div data-viz="f55_igcik"></div>
    <p class="viz-cap" aria-live="polite"><b>Cápsula.</b> Contiene 3–12 fibras intrafusales y se dispone en paralelo a las fibras extrafusales. Toque una parte. [[K1 s. 246]]</p>
    <p class="viz-foot">Esquema; el número y el tamaño de las fibras son representativos.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>En cada fibra intrafusal, la parte central es un segmento elástico no contráctil y los dos extremos son contráctiles. En la <b>fibra de bolsa nuclear</b> los núcleos se agrupan en el ensanchamiento central; en la <b>fibra de cadena nuclear</b> no hay ensanchamiento y los núcleos se alinean a lo largo de la fibra. [[K1 s. 246]]</p>
    <p>El huso tiene sus propios nervios sensitivos y motores. Las fibras sensitivas rodean la zona central de las fibras intrafusales; las motoneuronas γ llegan a los extremos contráctiles y cada una inerva varios husos. [[K1 s. 246–247]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d55-yanit">
  <h2>Fibras Ia y II: longitud y velocidad</h2>
  <p class="intro">La fibra de tipo Ia informa tanto de la longitud estática de la fibra intrafusal como de la velocidad a la que cambia dicha longitud; la fibra de tipo II informa solo de la longitud estática. [[K1 s. 247]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Rampa de estiramiento y respuesta de las dos aferentes</h3></div>
    <div data-viz="f55_gerim"></div>
    <p class="viz-cap" aria-live="polite"><b>Rampa.</b> Mientras el músculo se estira, la descarga Ia aumenta según la velocidad; al fijarse la longitud, ambas fibras permanecen en un nivel acorde con la nueva longitud. Cambie la velocidad de estiramiento. [[K1 s. 247]]</p>
    <p class="viz-foot">Modelo: las frecuencias de descarga son representativas; el libro no da cifras.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>La diferencia procede de las aferencias: las fibras Ia reciben estímulos de las fibras de bolsa nuclear y de cadena nuclear; las fibras II, solo de las de cadena nuclear. [[K1 s. 247]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d55-koakt">
  <h2>Coactivación α–γ</h2>
  <p class="intro">En la contracción voluntaria, las motoneuronas α y γ se activan juntas; así el huso sigue siendo sensible incluso mientras el músculo se acorta. [[K1 s. 247]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>¿Se relaja el huso cuando el músculo se acorta?</h3></div>
    <div data-viz="f55_koakt"></div>
    <p class="viz-cap" aria-live="polite"><b>α + γ.</b> Mientras las fibras extrafusales se acortan, los extremos intrafusales también se contraen; la zona central permanece tensa y la descarga Ia continúa. [[K1 s. 247]]</p>
    <p class="viz-foot">Esquema; se simula la situación «solo α» para mostrar qué evita la activación γ.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>Como las fibras intrafusales están en paralelo, cuando el músculo se acorta el huso también se acorta y se relaja. La activación γ impide esta relajación: la sensibilidad del huso se mantiene aunque el músculo se acorte y cambie la carga. [[K1 s. 246–247]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d55-golgi">
  <h2>Órgano tendinoso de Golgi: receptor de tensión en serie</h2>
  <p class="intro">Los órganos tendinosos de Golgi son receptores de estiramiento de la unión musculotendinosa; como se disponen en serie, y no en paralelo, con las fibras extrafusales, detectan la tensión y no la longitud. [[K1 s. 247]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Huso en paralelo, órgano tendinoso en serie</h3></div>
    <div data-viz="f55_seri"></div>
    <p class="viz-cap" aria-live="polite"><b>Estiramiento pasivo.</b> El músculo se alarga: tanto el huso en paralelo como el órgano tendinoso en serie se estiran. Seleccione «Contracción isométrica». [[K1 s. 246–247]]</p>
    <p class="viz-foot">Modelo: muestra la lógica de la disposición; la respuesta del huso está dibujada como si no hubiera activación γ.</p>
  </div>
  <div class="tbl-wrap" style="margin-top:16px"><table class="tbl">
    <thead><tr><th></th><th>Huso muscular</th><th>Órgano tendinoso de Golgi</th></tr></thead>
    <tbody>
      <tr><td><b>Localización</b></td><td>Dentro del músculo, encapsulado</td><td>Unión musculotendinosa</td></tr>
      <tr><td><b>Disposición</b></td><td>En paralelo con las fibras extrafusales</td><td>En serie con las fibras extrafusales</td></tr>
      <tr><td><b>Detecta</b></td><td>Longitud (Ia: longitud y velocidad)</td><td>Tensión</td></tr>
      <tr><td><b>Nervio sensitivo</b></td><td>Ia y II</td><td>Una sola fibra Ib</td></tr>
      <tr><td><b>Nervio motor</b></td><td>Motoneurona γ</td><td>Ninguno</td></tr>
    </tbody>
  </table></div>
  <p class="small muted" style="margin-top:8px">[[K1 s. 246–247]]</p>
</section>

<section class="wrap blk ders-sec" id="d55-refleks">
  <h2>Arco reflejo y su clasificación</h2>
  <p class="intro">El reflejo es una respuesta automática, predecible y, por lo general, no controlada por la voluntad, ante un estímulo. [[K1 s. 247]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Arco de cinco eslabones, dos clasificaciones</h3></div>
    <div data-viz="f55_sinif"></div>
    <p class="viz-cap" aria-live="polite"><b>El arco más simple:</b> receptor sensitivo → neurona aferente → una o más sinapsis → neurona eferente → órgano efector. Toque una clase. [[K1 s. 247]]</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p><b>Según el número de sinapsis:</b> monosinápticos (reflejo rotuliano) o polisinápticos. Un ejemplo polisináptico es el reflejo de retirada: la extremidad que toca un objeto caliente se aleja por completo mediante la contracción y relajación coordinadas de muchos grupos musculares. <b>Según el origen de la señal:</b> aferente sensitiva periférica (reflejo rotuliano), sistema nervioso autónomo (reflejo barorreceptor), nervio craneal (reflejo nauseoso). [[K1 s. 247]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d55-diz">
  <h2>Reflejo rotuliano</h2>
  <p class="intro">Un golpe de martillo en el tendón rotuliano contrae el cuádriceps y provoca la extensión de la rodilla; este reflejo rotuliano (patelar) se considera clásicamente monosináptico. [[K1 s. 247]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Del golpe a la extensión, paso a paso</h3></div>
    <div data-viz="f55_diz"></div>
    <p class="viz-cap" aria-live="polite"><b>1 · Golpe.</b> Al golpear el tendón rotuliano, el cuádriceps se estira junto con los husos musculares que contiene. Pulse «Siguiente». [[K1 s. 247]]</p>
    <p class="viz-foot">Esquema de un corte medular y de la pierna; las velocidades de la señal son representativas.</p>
  </div>
  <div class="blk-body" style="margin-top:16px">
    <p>Los eslabones del arco: los receptores son los husos del cuádriceps; las fibras aferentes de tipo Ia transmiten información sobre el grado de estiramiento desde la raíz posterior hasta el asta anterior; la sinapsis se establece en el asta anterior directamente con la motoneurona α, es excitadora y glutamatérgica; la neurona eferente es la motoneurona α, que llega al cuádriceps por el nervio espinal e inerva varias fibras musculares; el efector es el cuádriceps, que se contrae. [[K1 s. 247]]</p>
    <p>Como el arco tiene una sola sinapsis, la latencia entre la estimulación del huso y la contracción es corta. La fibra Ia además se ramifica y inhibe la motoneurona α del músculo antagonista (isquiotibial) mediante una interneurona inhibidora glicinérgica; el cuádriceps se contrae sin oposición. Según la nota a pie de página del libro, esta relajación se produce por una vía polisináptica; es decir, el reflejo no es totalmente monosináptico. [[K1 s. 247–248]]</p>
    <p>Las señales descendentes del encéfalo regulan la intensidad del reflejo. Si se golpea el tendón repetidamente y con rapidez, el reflejo desaparece. En la <b>maniobra de Jendrassik</b> el paciente aprieta los dientes o tira de las manos entrelazadas para separarlas; aumenta la descarga γ, sube la tensión basal del huso y el reflejo se acentúa. [[K1 s. 248]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d55-tonus">
  <h2>Tono muscular y shock espinal</h2>
  <p class="intro">El tono muscular es el nivel basal de contracción continua del músculo; lo controlan las neuronas supraespinales extrapiramidales descendentes que estimulan las motoneuronas γ de los husos. [[K1 s. 248]]</p>
  <div class="viz" style="margin-top:14px">
    <div class="viz-head"><h3>Bucle γ: normal, lesión aguda, a las 2 semanas</h3></div>
    <div data-viz="f55_tonus"></div>
    <p class="viz-cap" aria-live="polite"><b>Normal.</b> La activación γ acorta los extremos intrafusales, tensa la zona central y aumenta la descarga Ia; la Ia excita las motoneuronas α mediante el arco monosináptico y las fibras extrafusales se contraen: tono. [[K1 s. 248]]</p>
    <p class="viz-foot">Esquema; los niveles de actividad son representativos y el libro no da cifras (solo ≈ 2 semanas).</p>
  </div>
  <div class="card" style="margin-top:16px"><span class="tag clin">Relevancia clínica · shock espinal</span>
    <p style="margin-top:8px">En la lesión medular aguda se interrumpen las vías supraespinales; las motoneuronas γ se silencian y los músculos quedan hipotónicos o flácidos: <b>shock espinal</b>. Hacia las 2 semanas la actividad γ aumenta en exceso y el tono se eleva: <b>espasticidad</b>. Se desconoce el mecanismo de este aumento. [[K1 s. 248]]</p>
  </div>
  <div class="note plain" style="margin-top:12px"><b>Nota del Atlas.</b> Los estudios de microneurografía han mostrado que en la espasticidad la actividad γ (fusimotora) no aumenta de forma notable. Hoy el aumento del tono se atribuye más bien a cambios en la excitabilidad de las motoneuronas α y en los circuitos interneuronales de la médula espinal.</div>
</section>

<section class="wrap blk ders-sec" id="d55-p1">
  <h2>En la Part I</h2>
  <p class="intro">Lo que se pregunta en las MTF: el número de fibras intrafusales y sus dos tipos, los estímulos que reciben las fibras Ia y II y la información que transmiten, la inervación motora γ y la coactivación, la localización, la disposición y el nervio del órgano tendinoso de Golgi, las clasificaciones de los reflejos, las sinapsis y los neurotransmisores del reflejo rotuliano, la maniobra de Jendrassik, el shock espinal. Las preguntas siguientes se han escrito para este atlas.</p>
  <div class="viz"><div data-viz="mtf" data-q="fiz55-1"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="fiz55-2"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="fiz55-3"></div></div>
</section>

<section class="wrap blk ders-sec" id="d55-p2">
  <h2>En la Part II (SOE 1)</h2>
  <div class="card soe-soru"><span class="tag basic">Pregunta inicial · ejemplo</span><p style="margin-top:10px;font-size:18px"><b>«Explique la estructura del huso muscular. ¿Cómo se produce el reflejo rotuliano y qué le ocurre al tono muscular tras una lesión medular aguda?»</b></p><p class="small muted" style="margin-top:6px">Pregunta escrita para este atlas, similar a la apertura de un SOE 1. Tiempo de preparación: 10 minutos.</p></div>
  <h3 style="margin:18px 0 10px">Esquema de respuesta</h3>
  <ol class="iskelet">
    <li><b>Propiocepción.</b> Percepción de la posición y del equilibrio postural; el huso detecta la longitud y el órgano tendinoso de Golgi, la tensión. [[K1 s. 246]]</li>
    <li><b>Estructura del huso.</b> 3–12 fibras intrafusales en la cápsula, en paralelo con las extrafusales; la zona central no se contrae y los extremos sí; fibras de bolsa nuclear y de cadena nuclear. [[K1 s. 246]]</li>
    <li><b>Nervios.</b> Ia: bolsa + cadena, longitud y velocidad; II: solo cadena, solo longitud; motoneurona γ: inerva los extremos contráctiles de varios husos. La coactivación α–γ mantiene la sensibilidad. [[K1 s. 247]]</li>
    <li><b>Órgano tendinoso de Golgi.</b> Unión musculotendinosa, disposición en serie, tensión; una sola fibra Ib, sin nervio motor. [[K1 s. 247]]</li>
    <li><b>Reflejo rotuliano.</b> Huso → Ia, raíz posterior → sinapsis excitadora glutamatérgica con la motoneurona α en el asta anterior → cuádriceps; rama Ia → interneurona glicinérgica → el isquiotibial se relaja. Desaparece con la repetición rápida y aumenta con Jendrassik. [[K1 s. 247–248]]</li>
    <li><b>Tono y shock espinal.</b> Vías extrapiramidales descendentes → γ → Ia → α → tono. En la lesión aguda la γ se silencia y los músculos quedan hipotónicos o flácidos; a las ≈ 2 semanas la γ está excesivamente activa: espasticidad. [[K1 s. 248]]</li>
  </ol>
  <div class="cols" style="margin-top:16px">
    <div class="note"><b>Dibuje.</b> La guía recomienda empezar la respuesta con un diagrama [[S6 s. 11]]. Dibuje dentro de la cápsula una fibra de bolsa nuclear y una de cadena nuclear; marque las fibras Ia y II que rodean la zona central y la motoneurona γ que llega a los extremos. Añada al lado el arco del reflejo rotuliano: huso, Ia, ganglio de la raíz posterior, sinapsis «+» en el asta anterior e interneurona «−», cuádriceps e isquiotibial. [[K1 s. 246–248]]</div>
    <div class="note plain"><b>Posibles preguntas adicionales.</b> ¿Por qué el huso detecta la longitud y el órgano tendinoso la tensión? ¿Qué ocurriría sin coactivación? ¿Es realmente monosináptico el reflejo rotuliano? ¿Cómo actúa la maniobra de Jendrassik? Ponga un ejemplo de reflejo polisináptico. Todas las respuestas están en las secciones anteriores. [[K1 s. 246–248]]</div>
  </div>
</section>

<section class="wrap blk ders-sec" id="d55-ozet">
  <h2>Resumen</h2>
  <ul class="ozet">
    <li>El huso muscular se dispone en paralelo y detecta la longitud; el órgano tendinoso de Golgi se dispone en serie y detecta la tensión. [[K1 s. 246–247]]</li>
    <li>El huso contiene 3–12 fibras intrafusales: bolsa nuclear, con los núcleos agrupados en el centro, y cadena nuclear, con los núcleos alineados a lo largo de la fibra. [[K1 s. 246]]</li>
    <li>La Ia informa de longitud y velocidad, la II solo de longitud; las motoneuronas γ inervan los extremos contráctiles; el órgano tendinoso de Golgi no tiene nervio motor y su nervio sensitivo es una sola fibra Ib. [[K1 s. 247]]</li>
    <li>La coactivación α–γ impide que el huso se relaje cuando el músculo se acorta. [[K1 s. 247]]</li>
    <li>Los reflejos se clasifican según el número de sinapsis (mono/polisinápticos) y el origen de la señal (aferente periférica, autónoma, nervio craneal). [[K1 s. 247]]</li>
    <li>Reflejo rotuliano: la sinapsis Ia–α es excitadora (glutamato) y la interneurona hacia el antagonista es inhibidora (glicina); Jendrassik lo aumenta y la repetición rápida lo extingue. [[K1 s. 247–248]]</li>
    <li>El tono es la contracción basal que las vías descendentes regulan a través de las motoneuronas γ; en el shock espinal es flácido y a las ≈ 2 semanas se hace espástico. [[K1 s. 248]]</li>
  </ul>
  <div data-viz="tamam" data-bolum="55"></div>
  <nav class="ders-gec" aria-label="Entre capítulos">
    <a href="#/dersler/fizyoloji/54">← Capítulo 54 · Músculo esquelético</a>
    <a href="#/dersler/fizyoloji/ek55">Siguiente: Lección complementaria · Reflejos medulares, tono muscular y postura →</a>
  </nav>
</section>`,
};
