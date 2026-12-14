VERI.sorular = VERI.sorular || {};
VERI.sorular['far07a-1'] = {
  no: 1, kok: 'TIVA y bombas de infusión', kagit: 'Paper A · Farmacología', kaynak: '[[K3 s. 75]] [[K3 s. 78]]',
  onermeler: [
    { t: 'La definición de TIVA exige siempre una infusión de analgésico junto con el hipnótico.', d: false, n: 'La inducción y el mantenimiento también pueden lograrse con una infusión de hipnótico solo. [[K3 s. 75]]' },
    { t: 'Administrar propofol y remifentanilo con bombas separadas permite ajustar uno con independencia del otro.', d: true, n: 'Cada fármaco se administra con su propia bomba, por lo que los ajustes son independientes. [[K3 s. 75]]' },
    { t: 'Cuando propofol y alfentanilo se mezclan en una sola bomba, la concentración objetivo del alfentanilo puede controlarse directamente.', d: false, n: 'La mezcla se ha usado en casos cortos, pero la concentración objetivo del alfentanilo no puede controlarse directamente. [[K3 s. 75]]' },
    { t: 'El anestésico intravenoso ideal debe ser estable en una jeringa de plástico.', d: true, n: 'La estabilidad en jeringa de plástico es una de las propiedades deseables para la inducción y el mantenimiento. [[K3 s. 75]]' },
    { t: 'La concentración plasmática que muestra la pantalla de TCI se mide directamente en el paciente.', d: false, n: 'El dispositivo calcula este valor con el modelo farmacocinético y los datos del paciente introducidos. [[K3 s. 78]]' }
  ]
};
VERI.sorular['far07a-2'] = {
  no: 2, kok: 'Distribución y efecto tras un bolo de propofol', kagit: 'Paper A · Farmacología', kaynak: '[[K3 s. 76–77]]',
  onermeler: [
    { t: 'A la dosis de inducción, el 98% del propofol está unido a la albúmina.', d: true, n: 'Tras la dosis de inducción intravenosa, la unión a la albúmina es del 98%. [[K3 s. 76]]' },
    { t: 'Tras el bolo, el despertar lo determina sobre todo la semivida de eliminación terminal.', d: false, n: 'La concentración cerebral desciende en pocos minutos por la distribución periférica; la contribución de la fase terminal al fin del efecto del bolo es pequeña. [[K3 s. 76]]' },
    { t: 'Durante la inducción, la concentración cerebral es menor que la plasmática.', d: true, n: 'Como la entrada del propofol en el cerebro se retrasa, el nivel plasmático sube primero. [[K3 s. 76]]' },
    { t: 'El tiempo desde el bolo hasta el efecto máximo varía según el modelo.', d: true, n: 'Los modelos estiman un intervalo de 1,7–3,9 min. [[K3 s. 76]]' },
    { t: 'En el modelo se supone que el compartimento del efecto no tiene volumen.', d: true, n: 'El compartimento del efecto, sin volumen, se equilibra con el compartimento central. [[K3 s. 77]]' }
  ]
};
VERI.sorular['far07a-3'] = {
  no: 3, kok: 'Remifentanilo y esquema de Bristol', kagit: 'Paper A · Farmacología', kaynak: '[[K3 s. 77–78]]',
  onermeler: [
    { t: 'Los metabolitos del remifentanilo muestran una actividad farmacodinámica marcada.', d: false, n: 'Los metabolitos tienen muy poca actividad farmacodinámica. [[K3 s. 77]]' },
    { t: 'Las esterasas del tejido muscular son importantes en el metabolismo del remifentanilo.', d: true, n: 'Las esterasas plasmáticas y, sobre todo, las esterasas tisulares inespecíficas del músculo hidrolizan con rapidez el enlace éster. [[K3 s. 77]]' },
    { t: 'La semivida sensible al contexto del remifentanilo se mantiene relativamente constante, en el intervalo de 3–8 min.', d: true, n: 'El efecto desaparece rápidamente y la duración de la infusión apenas influye en ello. [[K3 s. 77]]' },
    { t: 'En el esquema de Bristol, la velocidad de infusión de propofol durante el segundo periodo de 10 min es de 6 mg/kg/h.', d: false, n: 'Durante el segundo periodo de 10 min, la velocidad es de 8 mg/kg/h y después baja a 6 mg/kg/h. [[K3 s. 78]]' },
    { t: 'En los pacientes en los que se desarrolló el esquema de Bristol se utilizó óxido nitroso.', d: true, n: 'Al esquema se añadió óxido nitroso y los pacientes estaban ventilados. [[K3 s. 78]]' }
  ]
};

const A07A_NAV = [['tiva','TIVA'], ['propofol','Propofol'], ['remifentanil','Remifentanilo'], ['bristol','Modelo de Bristol'], ['p1','Part I'], ['p2','Part II'], ['ozet','Resumen']];
SAYFALAR['dersler/farmakoloji/07a'] = {
  grup: 'dersler', eyebrow: 'Farmacología · Parte 1 · Capítulo 7 · Lección 07a', baslik: 'Propofol, remifentanilo y TIVA manual',
  lede: '¿Qué procesos explican el despertar tras un bolo de propofol y la pérdida de analgesia al suspender la infusión de remifentanilo? En el esquema de Bristol, ¿cómo se modifica la velocidad de infusión a lo largo del tiempo?',
  html: `
<nav class="wrap ders-nav" aria-label="En esta lección">${A07A_NAV.map(([id, ad], i) => `<button type="button" data-scroll="a07a-${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>
<section class="wrap blk ders-sec" id="a07a-tiva">
  <h2>En la TIVA, ¿qué fármaco y qué bomba?</h2>
  <p class="intro">En la anestesia total intravenosa (TIVA), la inducción y el mantenimiento se logran solo con infusiones intravenosas y como gas respiratorio se usa una mezcla de oxígeno y aire. [[K3 s. 75]] [[K3 s. 78]]</p>
  <div class="viz"><div class="viz-head"><h3>Ajuste de la hipnosis y la analgesia</h3></div><div data-viz="a07a_pompa"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Disposiciones esquemáticas y cualitativas de las bombas. [[K3 s. 75]]</p></div>
  <p>Para la inducción y el mantenimiento, el hipnótico puede darse solo o con un analgésico. [[K3 s. 75]] La combinación más usada es propofol con remifentanilo. [[K3 s. 75]] El óxido nitroso se ha usado como agente adyuvante, pero su uso es cada vez menor a medida que aumenta la experiencia con la TIVA y se conoce mejor el impacto ambiental del óxido nitroso. [[K3 s. 78]]</p>
  <h3>¿Qué se espera de un fármaco intravenoso ideal?</h3>
  <ul class="ozet">
    <li><b>Previsibilidad.</b> Un modelo conocido debe poder predecir la concentración plasmática, y la relación entre la cinética y el efecto farmacodinámico también debe ser predecible. [[K3 s. 75]]</li>
    <li><b>Tiempo.</b> El efecto debe comenzar y terminar con rapidez. [[K3 s. 75]]</li>
    <li><b>Metabolito y preparado.</b> No debe tener metabolitos activos y debe mantenerse estable en una jeringa de plástico. [[K3 s. 75]]</li>
  </ul>
  <p>Puede optarse por el ajuste manual de la infusión o por la infusión controlada por objetivo (TCI). [[K3 s. 78]] Los modelos compartimentales predicen la concentración plasmática; además, las bombas comerciales desarrolladas para fármacos con cinética adecuada han mejorado la TIVA mediante algoritmos específicos de cada fármaco. [[K3 s. 75]]</p>
  <p>La bomba de TCI administra el fármaco para mantener una concentración objetivo constante en el plasma o en el sitio del efecto (el cerebro). [[K3 s. 75]] [[K3 s. 78]] En el caso del propofol y del remifentanilo, no existe una medición equivalente a la de la concentración teleespiratoria de los anestésicos inhalatorios. [[K3 s. 78]] El valor plasmático de la pantalla es una estimación que el modelo calcula con parte o la totalidad de los datos de peso, talla, edad y sexo. [[K3 s. 78]]</p>
</section>
<section class="wrap blk ders-sec" id="a07a-propofol">
  <h2>¿Por qué el paciente despierta pronto tras un bolo de propofol?</h2>
  <p class="intro">El perfil favorable de despertar del propofol permite usarlo tanto en la inducción como en el mantenimiento. [[K3 s. 75]] Para administrar un bolo no es necesario conocer su cinética, pero para manejar la infusión de forma racional hay que entender su distribución y su eliminación. [[K3 s. 75]]</p>
  <div class="viz"><div class="viz-head"><h3>¿Alcanzan las concentraciones plasmática y cerebral su máximo al mismo tiempo?</h3></div><div data-viz="a07a_bolus"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Curvas esquemáticas. El punto indica la concentración cerebral máxima. [[K3 s. 76]]</p></div>
  <p>El 98% de la dosis de inducción se une a la albúmina. [[K3 s. 76]] Tras el bolo, el fármaco lipofílico penetra con rapidez en el tejido rico en grasa del sistema nervioso central y se produce la pérdida de conciencia. [[K3 s. 76]] En pocos minutos, la distribución periférica reduce el nivel cerebral y, si no se administra una dosis adicional ni otro anestésico, el paciente despierta. [[K3 s. 76]]</p>
  <ul class="ozet">
    <li><b>Descenso inicial.</b> Una semivida de distribución de 1–2 min explica el efecto corto y el rápido descenso plasmático. [[K3 s. 76]] El metabolismo muy rápido, hepático y extrahepático, también contribuye de forma importante a este descenso. [[K3 s. 76]]</li>
    <li><b>Fase terminal.</b> La semivida de eliminación es de 5–12 h, porque el retorno desde la grasa al plasma es lento. [[K3 s. 76]] La contribución de esta fase al fin del efecto tras un solo bolo es pequeña. [[K3 s. 76]]</li>
  </ul>
  <h3>¿Por qué es importante el tejido graso?</h3>
  <p>El propofol es un fenol con impedimento estérico. [[K3 s. 75]] Las nubes electrónicas de los grupos isopropilo ((CH₃)₂CH–) protegen el grupo hidroxilo (–OH) y reducen su reactividad. [[K3 s. 75]] A diferencia del fenol, no se disuelve en agua, es muy soluble en grasa y se prepara como emulsión lipídica. [[K3 s. 75–76]]</p>
  <p>El hidroxilo fenólico convierte el propofol en un ácido débil; la ionización significativa solo se observa por encima de pH 10. [[K3 s. 76]] Su elevada liposolubilidad conlleva riesgo de acumulación en la grasa durante infusiones prolongadas y, junto con la escasa ionización, retrasa la redistribución desde la grasa al plasma. [[K3 s. 76]]</p>
  <p>El gran volumen de distribución se debe principalmente al tercer compartimento. [[K3 s. 76]] Aunque pasen a él muchos miligramos de fármaco, la concentración sube despacio. [[K3 s. 76]]</p>
  <h3>¿Cómo se incorpora el retraso al modelo?</h3>
  <p>Como el propofol tarda en entrar en el cerebro y en salir de él, el efecto sigue al nivel plasmático con retraso; el tiempo desde el bolo hasta el efecto máximo es de 1,7–3,9 min según el modelo. [[K3 s. 76]] En el equilibrio, el nivel plasmático se relaciona con el efecto; el retraso previo al equilibrio debe modelarse aparte. [[K3 s. 76]]</p>
  <p>Para el modelado, la concentración cerebral se evalúa de forma indirecta con un monitor de profundidad anestésica, generalmente un monitor del índice biespectral (BIS). [[K3 s. 76]] Al modelo tricompartimental, utilizable en la inducción y el mantenimiento, se añade un compartimento del efecto sin volumen que se equilibra con el compartimento central. [[K3 s. 77]] En él, k<sub>e0</sub> es la constante de velocidad de eliminación y t<sub>½ke0</sub> es la semivida de equilibrio. [[K3 s. 77]]</p>
</section>
<section class="wrap blk ders-sec" id="a07a-remifentanil">
  <h2>¿Qué ocurre con la analgesia al suspender el remifentanilo?</h2>
  <p class="intro">El remifentanilo es un derivado del fentanilo, agonista µ puro; aunque la infusión se prolongue, su efecto clínico termina con rapidez. [[K3 s. 77]]</p>
  <ul><li>Antes de terminar la cirugía puede proporcionarse analgesia con una técnica regional o con un opioide de acción más prolongada. [[K3 s. 77]]</li><li>Si la analgesia es insuficiente al suspender la infusión, puede aparecer hiperalgesia durante la recuperación. [[K3 s. 77]]</li></ul>
  <div class="viz"><div class="viz-head"><h3>¿Cuándo se reduce a la mitad el nivel plasmático al suspender el remifentanilo?</h3></div><div data-viz="a07a_analjezi"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Transición esquemática. El punto indica el momento en que el nivel plasmático se reduce a la mitad. [[K3 s. 77]]</p></div>
  <p>Las esterasas plasmáticas y, sobre todo, las esterasas tisulares inespecíficas del músculo hidrolizan muy rápido el enlace éster del remifentanilo. [[K3 s. 77]] La disminución de la masa muscular con la edad afecta de forma importante a la velocidad del metabolismo. [[K3 s. 77]]</p>
  <div class="tbl-wrap"><table class="tbl a07a-karsilastirma"><caption>Diferencias cinéticas entre propofol y remifentanilo</caption><thead><tr><th>Característica</th><th>Propofol</th><th>Remifentanilo</th></tr></thead><tbody>
  <tr><th>Metabolito</th><td>No tiene metabolitos activos. [[K3 s. 76]]</td><td>Sus metabolitos muestran muy poca actividad farmacodinámica. [[K3 s. 77]]</td></tr>
  <tr><th>Infusión prolongada</th><td>Puede acumularse en la grasa. [[K3 s. 76]]</td><td>Puede proporcionar analgesia quirúrgica durante mucho tiempo sin la acumulación significativa que se observa con otros opioides. [[K3 s. 77]]</td></tr>
  </tbody></table></div>
  <p>La semivida sensible al contexto del remifentanilo es relativamente constante, en el intervalo de 3–8 min, y el fin del efecto apenas depende de la duración de la infusión. [[K3 s. 77]] En cuanto termina la operación, el dolor puede ser un problema importante. [[K3 s. 77]]</p>
  <p>No proporcionar analgesia suficiente antes de suspender la infusión puede asociarse a hiperalgesia. [[K3 s. 77]] En la recuperación, para aliviar este dolor pueden necesitarse dosis altas de otros opiáceos, y esas dosis pueden tener consecuencias adversas. [[K3 s. 77]]</p>
</section>
<section class="wrap blk ders-sec" id="a07a-bristol">
  <h2>Infusión manual de propofol · Modelo de Bristol</h2>
  <p class="intro">El esquema de Bristol reduce por pasos la velocidad de infusión que sigue al bolo para alcanzar en 2 min una concentración sanguínea de unos 3 µg/ml y mantenerla durante toda la cirugía. [[K3 s. 78]]</p>
  <div class="viz"><div class="viz-head"><h3>10–8–6 tras el bolo</h3></div><div data-viz="a07a_bristol"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Los escalones verticales muestran el cambio de velocidad; la flecha, el mantenimiento a 6 mg/kg/h. [[K3 s. 78]]</p></div>
  <ul class="ozet">
    <li><b>Base del esquema.</b> Las concentraciones plasmáticas se midieron en pacientes sanos con premedicación de temazepam. [[K3 s. 78]] En la inducción se administraron 3 µg/kg de fentanilo seguidos de un bolo de propofol de 1 mg/kg. [[K3 s. 78]]</li>
    <li><b>Administración concomitante.</b> A los pacientes se les administró óxido nitroso y se les aplicó ventilación. [[K3 s. 78]]</li>
    <li><b>Si se necesita un nivel más alto.</b> Para una anestesia adecuada se ajustan las velocidades 10–8–6 o se añade un coadyuvante intravenoso, como una infusión de remifentanilo. [[K3 s. 78]]</li>
  </ul>
  <p>En los estudios que compararon la TCI con la administración manual, con la TCI se utilizó una dosis total menor de propofol y se observaron mayor estabilidad hemodinámica y un despertar más rápido. [[K3 s. 79]]</p>
</section>
<section class="wrap blk ders-sec" id="a07a-p1"><h2>Part I · Verdadero/falso múltiple</h2>
  <div class="viz"><div data-viz="mtf" data-q="far07a-1"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="far07a-2"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="far07a-3"></div></div>
</section>
<section class="wrap blk ders-sec" id="a07a-p2"><h2>Part II · SOE 2 · Farmacología</h2>
  <div class="card soe-soru"><span class="tag basic">Pregunta de apertura</span><p>Explique en qué condiciones se desarrolló el esquema de Bristol y cómo cambia la velocidad de infusión de propofol tras el bolo. Si usa remifentanilo, ¿cómo planifica la analgesia al final de la operación?</p></div>
  <h3>Esquema de respuesta</h3><ol class="iskelet">
    <li>Tras la premedicación con temazepam, los pacientes sanos recibieron 3 µg/kg de fentanilo y, a continuación, un bolo de 1 mg/kg de propofol. Se les administró óxido nitroso y se les ventiló. [[K3 s. 78]]</li>
    <li>El objetivo fue alcanzar en 2 min un nivel sanguíneo de unos 3 µg/ml y mantenerlo. [[K3 s. 78]] Se administraron 10 mg/kg/h durante los primeros 10 min, 8 mg/kg/h durante los 10 min siguientes y después 6 mg/kg/h. [[K3 s. 78]]</li>
    <li>El efecto del remifentanilo desaparece con rapidez incluso tras una infusión prolongada; si la analgesia previa a la suspensión es insuficiente, puede aparecer hiperalgesia. [[K3 s. 77]] Para proporcionar analgesia antes de suspender la infusión, puede usarse una técnica regional o administrarse un opioide de acción prolongada antes de terminar la cirugía. [[K3 s. 77]]</li>
  </ol>
  <div class="note"><b>Dibuje.</b> Coloque el tiempo en el eje horizontal y la velocidad de infusión de propofol en el vertical, y dibuje los escalones 10–8–6 distinguiendo el primer periodo de 10 min del segundo. [[K3 s. 78]]</div>
  <div class="note plain"><b>Posibles preguntas adicionales.</b> ¿Qué semivida explica el despertar precoz tras un bolo de propofol? [[K3 s. 76]] ¿Cómo se relaciona el metabolismo del remifentanilo con la masa muscular? [[K3 s. 77]] ¿Cómo se obtiene el valor plasmático que muestra la bomba? [[K3 s. 78]]</div>
</section>
<section class="wrap blk ders-sec" id="a07a-ozet"><h2>Resumen</h2><ul class="ozet">
  <li>Las bombas separadas permiten ajustar de forma independiente la hipnosis y la analgesia. [[K3 s. 75]]</li>
  <li>El efecto de un bolo de propofol es breve por la distribución periférica; el retorno desde la grasa explica la fase terminal, que dura horas. [[K3 s. 76]]</li>
  <li>Al suspender el remifentanilo la analgesia desaparece con rapidez; debe planificarse con antelación el tratamiento del dolor posoperatorio. [[K3 s. 77]]</li>
  <li>En el modelo de Bristol, el bolo va seguido de las velocidades 10–8–6 mg/kg/h. [[K3 s. 78]]</li>
  </ul><div data-viz="tamam" data-modul="farmakoloji" data-bolum="07a"></div>
  <nav class="ders-gec" aria-label="Entre lecciones"><a href="#/dersler/farmakoloji/06c">← 06c · Modelos no compartimentales y medición de parámetros</a><a href="#/dersler/farmakoloji/07b">Siguiente: 07b · Infusión controlada por objetivo y semivida sensible al contexto →</a></nav>
</section>`
};
