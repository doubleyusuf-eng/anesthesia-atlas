/* Farmakoloji · Bölüm 23 · Ders 23a: Bakteriler ve antibiyotik tedavisinin ilkeleri (K3 s. 335–342, Türkçe çalışma çevirisi). */
VERI.sorular = VERI.sorular || {};
VERI.sorular['far23a-1'] = {
  no: 1, kok: 'Diferencias entre eucariotas y procariotas, clasificación de las bacterias y dianas de los antibióticos', kagit: 'Paper A · Farmacología', kaynak: '[[K3 s. 335–338]]',
  onermeler: [
    { t: 'Los ribosomas procariotas constan de las subunidades 30S y 50S; los eucariotas, de las subunidades 60S y 40S.', d: true, n: 'Verdadero. Además, las membranas eucariotas contienen esteroles y los eucariotas poseen orgánulos rodeados de membrana, incluido el núcleo. [[K3 s. 336]]' },
    { t: 'En las bacterias grampositivas, una membrana externa rica en lipopolisacárido cubre la capa de peptidoglucano.', d: false, n: 'Falso. En las bacterias gramnegativas, una membrana externa rica en LPS recubre la fina capa de peptidoglucano. Las grampositivas tienen una capa gruesa de peptidoglucano y carecen de membrana externa. [[K3 s. 336]]' },
    { t: 'El lipopolisacárido (endotoxina) liberado al destruirse las bacterias gramnegativas puede provocar una respuesta excesiva de citocinas.', d: true, n: 'Verdadero. La lisis de las células gramnegativas libera gran cantidad de LPS y puede desencadenar en el paciente una respuesta excesiva de citocinas. [[K3 s. 336]]' },
    { t: 'Las paredes celulares de plantas, algas y hongos contienen peptidoglucano, mientras que las paredes celulares humanas contienen esteroles.', d: false, n: 'Falso. Las paredes celulares eucariotas nunca contienen peptidoglucano y las células animales y humanas no tienen pared celular. [[K3 s. 336]]' },
    { t: 'Las polimixinas, las colistinas y la daptomicina actúan bloqueando la síntesis de la pared celular bacteriana.', d: false, n: 'Falso. Estos fármacos alteran la integridad de la membrana citoplasmática; los que inhiben la síntesis de la pared celular son los β-lactámicos y los glucopéptidos. [[K3 s. 337–338]]' },
  ],
};
VERI.sorular['far23a-2'] = {
  no: 2, kok: 'Farmacocinética de los antibióticos y factores tisulares locales', kagit: 'Paper A · Farmacología', kaynak: '[[K3 s. 338–339]]',
  onermeler: [
    { t: 'En el foco de infección, tanto la fracción de antibiótico unida a proteínas plasmáticas como la fracción libre ejercen por igual el efecto antimicrobiano.', d: false, n: 'Falso. Solo el fármaco no unido (libre) es activo; la difusión capilar pasiva hacia el tejido depende de la perfusión local y de las barreras. [[K3 s. 338–339]]' },
    { t: 'El paso de los aminoglucósidos a través de la pared celular bacteriana depende del oxígeno, por lo que su eficacia disminuye en ambientes anaerobios.', d: true, n: 'Verdadero. Además, el pH bajo del tejido infectado puede inactivar la gentamicina y la eritromicina; la concentración de Ca²⁺ puede afectar negativamente a la gentamicina. [[K3 s. 339]]' },
    { t: 'La eritromicina, la azitromicina, el moxifloxacino, la clindamicina y la rifampicina se eliminan principalmente por vía biliar.', d: true, n: 'Verdadero. En cambio, los β-lactámicos se eliminan por vía renal mediante filtración glomerular y secreción tubular (el probenecid reduce la secreción por competencia). [[K3 s. 339]]' },
    { t: 'El cerebro, el riñón, el hígado y el corazón son los órganos con peor penetración de antibióticos por su baja perfusión.', d: false, n: 'Falso. Estos órganos tienen la perfusión más alta (en el cerebro, la BHE limita la penetración); la perfusión es baja en los tendones y en tejidos afectados por enfermedades como la osteomielitis diabética distal. [[K3 s. 338]]' },
    { t: 'La biopelícula formada por las bacterias y sus secreciones se adhiere a cuerpos extraños y protege a las bacterias tanto de la respuesta del huésped como de los antibióticos.', d: true, n: 'Verdadero. Es uno de los cinco factores locales del tejido infectado. [[K3 s. 339]]' },
  ],
};
VERI.sorular['far23a-3'] = {
  no: 3, kok: 'CMI, CMB, perfiles de actividad bactericida e interacciones farmacológicas', kagit: 'Paper A · Farmacología', kaynak: '[[K3 s. 339–341]]',
  onermeler: [
    { t: 'En los antibióticos bactericidas, la concentración mínima bactericida (CMB) es claramente mayor que la concentración mínima inhibitoria (CMI).', d: false, n: 'Falso. En los agentes bactericidas CMB ≈ CMI, mientras que en los fármacos bacteriostáticos la CMB es varias veces la CMI. [[K3 s. 340]]' },
    { t: 'El tratamiento con un antibiótico bacteriostático en monoterapia suele ser insuficiente en la inmunodeficiencia o en las infecciones precoces de zonas como el LCR.', d: true, n: 'Verdadero. Los fármacos bacteriostáticos detienen el crecimiento y dejan la eliminación a las defensas del huésped, que en estos casos son ineficaces; los bactericidas matan con independencia del huésped. [[K3 s. 339–340]]' },
    { t: 'Las penicilinas y la vancomicina son bactericidas dependientes del tiempo; se busca que el nivel sanguíneo permanezca por encima de la CMI durante al menos el 50% del intervalo entre dosis.', d: true, n: 'Verdadero. Presentan un EPA mínimo y una concentración máxima más alta no aumenta la actividad bactericida; para la vancomicina y la teicoplanina se recomienda mantener la concentración valle de fármaco libre por encima de la CMI. [[K3 s. 341]]' },
    { t: 'La combinación de un β-lactámico bactericida lento con un aminoglucósido produce un sinergismo bactericida rápido, porque el daño de la pared aumenta la entrada del aminoglucósido.', d: true, n: 'Verdadero. Cuando el aminoglucósido a dosis estándar es solo bacteriostático en suero, la combinación produce un efecto bactericida rápido. [[K3 s. 341]]' },
    { t: 'Cuando se administran juntas, la tetraciclina y la penicilina aceleran la multiplicación bacteriana y refuerzan el efecto lítico de la penicilina.', d: false, n: 'Falso. Se produce antagonismo; la penicilina requiere organismos en crecimiento y la tetraciclina, al frenar el crecimiento, reduce la sensibilidad de algunas bacterias a la penicilina. [[K3 s. 341]]' },
  ],
};

const A23A_NAV = [
  ['yapi', 'Estructura y clasificación'], ['hedefler', 'Dianas de acción'],
  ['pk', 'Farmacocinética'], ['pd', 'Farmacodinamia'], ['kombinasyon', 'Combinaciones'],
  ['p1', 'Part I'], ['p2', 'Part II'], ['ozet', 'Resumen'],
];

SAYFALAR['dersler/farmakoloji/23a'] = {
  grup: 'dersler', eyebrow: 'Farmacología · Parte 4 · Capítulo 23 · Lección 23a', baslik: 'Bacterias y principios del tratamiento antibiótico',
  lede: 'Esta primera lección del capítulo de antimicrobianos estudia las diferencias entre eucariotas y procariotas, la clasificación de las bacterias por tinción y O₂, las cuatro dianas de los antibióticos, la farmacocinética tisular y los principios farmacodinámicos basados en la CMI y la CMB. [[K3 s. 335–342]]',
  html: `
<nav class="wrap ders-nav" aria-label="En esta lección">${A23A_NAV.map(([id, ad], i) => `<button type="button" data-scroll="a23a-${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="a23a-yapi">
  <h2>Eucariotas, procariotas y clasificación de las bacterias</h2>
  <p class="intro">Los microorganismos que causan enfermedad en el ser humano se agrupan en cinco clases: bacterias, virus, hongos, protozoos y algas; las bacterias son procariotas, mientras que las demás clases celulares y el ser humano son eucariotas. [[K3 s. 335]]</p>
  <div class="viz"><div class="viz-head"><h3>¿Cómo se distinguen las paredes de las bacterias grampositivas y gramnegativas en corte y tras la tinción?</h3></div><div data-viz="a23a_gram"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Los cortes esquemáticos se muestran desde la misma orientación. [[K3 s. 335–336]]</p></div>
  <ul class="ozet">
    <li><b>Toxicidad selectiva.</b> Los eucariotas son más grandes, más complejos y tienen un volumen interno mayor que los procariotas; estas son las diferencias básicas que permiten que los antimicrobianos sean tóxicos para el microorganismo sin dañar al huésped. [[K3 s. 335]]</li>
  </ul>
  <div class="tbl-wrap" style="margin-top:14px"><table class="tbl">
    <thead><tr><th>Componente estructural</th><th>Eucariotas (ser humano, hongos, plantas, algas, protozoos)</th><th>Procariotas (bacterias)</th></tr></thead>
    <tbody>
      <tr><td><b>Membrana celular</b></td><td>Bicapa fosfolipídica con esteroles</td><td>Bicapa fosfolipídica sin esteroles</td></tr>
      <tr><td><b>Ribosomas</b></td><td>60S y 40S</td><td>30S y 50S</td></tr>
      <tr><td><b>Pared celular</b></td><td>Presente en algunos (plantas, algas, hongos; nunca contiene peptidoglucano; ausente en animales y en el ser humano)</td><td>Todos tienen una pared celular con peptidoglucano</td></tr>
      <tr><td><b>Orgánulos</b></td><td>Orgánulos rodeados de membrana, incluido el núcleo</td><td>Sin núcleo ni orgánulos rodeados de membrana</td></tr>
    </tbody>
  </table></div>
  <div class="note plain"><b>Nota del Atlas.</b> El libro afirma que todos los procariotas tienen pared de peptidoglucano y membrana sin esteroles; los micoplasmas carecen de pared celular y su membrana plasmática contiene esteroles. En la tinción de Gram, el contracolorante que el libro llama «sufenin» es, en la terminología estándar, la safranina. [[K3 s. 335–336]]</div>
  <ul class="ozet" style="margin-top:14px">
    <li><b>Criterios de clasificación.</b> Las bacterias se clasifican según su morfología (cocos, bacilos, etc.), la disposición de las colonias (racimos, cadenas), la tinción y el crecimiento aerobio o anaerobio; el patrón de tinción orienta la elección del antibiótico y define tres grupos: (1) <b>Grampositivas:</b> por su pared gruesa de peptidoglucano y la ausencia de membrana externa retienen el cristal violeta y se tiñen de morado; (2) <b>Gramnegativas:</b> tienen una membrana externa rica en lipopolisacárido (LPS) que cubre una fina capa de peptidoglucano, se tiñen de rosa con el contracolorante y el LPS (endotoxina) liberado en la lisis bacteriana puede provocar una respuesta excesiva de citocinas; (3) <b>Bacilos ácido-alcohol resistentes:</b> siguen reteniendo el colorante rojo tras el contacto con la mezcla de ácido y alcohol. Las bacterias aerobias necesitan oxígeno y las anaerobias no; combinando esta propiedad con la tinción de Gram se puede clasificar casi cualquier bacteria. [[K3 s. 335–336]]</li>
  </ul>
  <div class="tbl-wrap" style="margin-top:14px"><table class="tbl">
    <thead><tr><th>Grupo</th><th>Ejemplos de bacterias (Tabla 23.2)</th></tr></thead>
    <tbody>
      <tr><td><b>Cocos grampositivos aerobios</b></td><td><i>S. aureus, S. epidermidis, S. pneumoniae, E. faecalis</i></td></tr>
      <tr><td><b>Bacilos grampositivos aerobios</b></td><td><i>B. anthracis</i></td></tr>
      <tr><td><b>Cocos gramnegativos aerobios</b></td><td><i>N. gonorrhoeae, N. meningitidis, M. catarrhalis</i></td></tr>
      <tr><td><b>Bacilos gramnegativos aerobios</b></td><td><i>H. influenzae, Klebsiella, P. aeruginosa, Enterobacter, Campylobacter, Salmonella, Legionella, Proteus, Citrobacter, Serratia, M. tuberculosis, M. avium, Y. pestis</i></td></tr>
      <tr><td><b>Cocos grampositivos anaerobios</b></td><td><i>Streptococcus viridians</i></td></tr>
      <tr><td><b>Bacilos grampositivos anaerobios</b></td><td><i>Actinomyces, C. difficile, C. perfringens, Lactobacillus, Listeria</i></td></tr>
      <tr><td><b>Bacilos gramnegativos anaerobios</b></td><td><i>Bacteroides, E. coli</i></td></tr>
      <tr><td><b>Cocos gramnegativos anaerobios</b></td><td>—</td></tr>
    </tbody>
  </table></div>
  <div class="note plain"><b>Nota del Atlas.</b> En la Tabla 23.2 el libro incluye las especies de <i>Mycobacteria</i> entre los bacilos gramnegativos y <i>E. coli</i> en la fila de anaerobios; las micobacterias son bacilos aerobios ácido-alcohol resistentes (débilmente grampositivos) y <i>E. coli</i> es anaerobio facultativo. [[K3 s. 337]]</div>
</section>

<section class="wrap blk ders-sec" id="a23a-hedefler">
  <h2>Definiciones de antibiótico y las cuatro dianas de acción principales</h2>
  <p class="intro">Los antibióticos naturales son sustancias químicas que un microorganismo produce contra otro, mientras que los antimicrobianos sintéticos son agentes quimioterápicos (para abreviar, el libro los denomina a todos «antibióticos»). [[K3 s. 337]]</p>
  <ul class="ozet">
    <li><b>Cuatro dianas terapéuticas.</b> Se clasifican por su mecanismo de acción (más simplemente, bactericida o bacteriostático) o por su estructura química: (1) <b>Inhibición de la síntesis de la pared celular:</b> β-lactámicos y glucopéptidos (las grampositivas dependen de una capa gruesa de peptidoglucano y carecen de membrana externa con LPS, por lo que son más sensibles que las gramnegativas); (2) <b>Inhibición de la síntesis de proteínas:</b> aminoglucósidos, tetraciclinas, macrólidos y oxazolidinonas; (3) <b>Alteración de la integridad de la membrana citoplasmática:</b> polimixinas, colistinas y daptomicina; (4) <b>Inhibición de la replicación de los ácidos nucleicos:</b> fluoroquinolonas, sulfonamidas, rifampicina y metronidazol. [[K3 s. 337–338]]</li>
  </ul>
  <div class="viz"><div class="viz-head"><h3>¿En qué parte de la bacteria actúa el antibiótico?</h3></div><div data-viz="a23a_hedefler"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">El corte de la bacteria es esquemático. [[K3 s. 337–338]]</p></div>
</section>

<section class="wrap blk ders-sec" id="a23a-pk">
  <h2>Farmacocinética de los antibióticos y factores tisulares locales</h2>
  <p class="intro">La vía más frecuente de llegada al tejido es la difusión capilar pasiva, que depende de la perfusión local, de la barrera capilar, de la unión del fármaco a proteínas, de su liposolubilidad y de su pKa. [[K3 s. 338]]</p>
  <ul class="ozet">
    <li><b>Perfusión, barreras y unión a proteínas.</b> La perfusión más alta corresponde al cerebro, el riñón, el hígado y el corazón; es baja en los tendones y en tejidos afectados por enfermedades como la osteomielitis diabética distal. La BHE, que carece de fenestraciones, limita más el paso de los β-lactámicos hidrosolubles que el del metronidazol liposoluble. Aumentar la dosis del β-lactámico puede superar esta dificultad. Aunque la inflamación meníngea reduzca la eficacia de la BHE, en la infección del SNC se emplean dosis altas de β-lactámicos. Solo es eficaz el fármaco no unido (libre); en un fármaco muy unido a proteínas, aunque el nivel total parezca suficiente, la fracción libre puede quedar por debajo del nivel letal. [[K3 s. 338–339]]</li>
    <li><b>Cinco factores tisulares locales.</b> (1) El pH bajo del tejido infectado puede inactivar la gentamicina y la eritromicina; (2) la hipoxia local: como la penetración de los aminoglucósidos a través de la pared depende del O₂, su eficacia disminuye en ambiente anaerobio; (3) la producción por las bacterias de sustancias que inactivan los antibióticos (p. ej., los β-lactámicos); (4) la concentración de Ca²⁺, que puede afectar negativamente, por ejemplo, a la gentamicina; (5) la biopelícula formada por microorganismos y secreciones adheridos a cuerpos extraños, que protege a las bacterias del huésped y de los antibióticos. [[K3 s. 339]]</li>
    <li><b>Eliminación.</b> Tras un bolo IV, el nivel sérico desciende primero por la distribución a los tejidos y después por la eliminación (metabolismo y excreción); las vías hepática y renal pueden ofrecer ventajas al clínico, pero crean dificultades en el fallo multiorgánico. Los β-lactámicos se eliminan por filtración glomerular + secreción tubular; el probenecid inhibe por competencia la secreción activa de la penicilina, las cefalosporinas y algunos β-lactámicos, y reduce su eliminación. La gentamicina puede concentrarse en la orina por filtración glomerular lo bastante como para tratar una infección causada por un microorganismo considerado «resistente» en otros tejidos. La eritromicina, la azitromicina, el moxifloxacino, la clindamicina y la rifampicina se eliminan principalmente por el hígado hacia la bilis. [[K3 s. 339]]</li>
  </ul>
  <div class="viz"><div class="viz-head"><h3>¿Cómo influye la unión a proteínas en el paso al tejido?</h3></div><div data-viz="a23a_yerel"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">En la representación esquemática, los puntos siguen el fármaco libre y el unido. [[K3 s. 338–339]]</p></div>
</section>

<section class="wrap blk ders-sec" id="a23a-pd">
  <h2>Farmacodinamia: CMI, CMB, EPA y perfiles de actividad bactericida</h2>
  <p class="intro">Un régimen adecuado es decisivo tanto para el éxito como para prevenir la resistencia. Los bacteriostáticos detienen el crecimiento y dejan la eliminación a las defensas del huésped (esta estrategia resulta insuficiente en caso de inmunodeficiencia o en las fases iniciales de una infección del LCR), mientras que los bactericidas matan activamente con independencia del huésped. [[K3 s. 339–340]]</p>
  <div class="viz"><div class="viz-head"><h3>Tiempo por encima de la CMI y nivel pico</h3></div><div data-viz="a23a_pd"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Las curvas son cualitativas. La mitad del intervalo entre dosis muestra el criterio temporal de K3. [[K3 s. 340–341]]</p></div>
  <ul class="ozet">
    <li><b>CMI, CMB y puntos de corte.</b> La CMI es la concentración más baja de fármaco que impide la turbidez visible tras una incubación nocturna en condiciones estándar (medio con poca proteína, pH 7,2, temperatura estándar, inóculo aerobio constante; muy distintas de las del foco de infección) y es una medida de potencia (baja si es sensible, alta si es resistente). La CMB es la concentración más baja necesaria para la muerte bacteriana (≈ CMI en los bactericidas, ≫ CMI en los bacteriostáticos). La «CMI de ruptura» es el punto de corte que distingue los microorganismos sensibles de los resistentes. La concentración es baja en las cavidades de los abscesos y los tejidos poco irrigados. En la bilis y la orina es alta porque el fármaco se concentra de forma activa. [[K3 s. 340]]</li>
    <li><b>Zonas de concentración y EPA.</b> A concentraciones &gt;CMB se produce la muerte bacteriana. En el intervalo CMB–CMI, la respuesta del huésped estabiliza o reduce la población bacteriana. Por debajo de la CMI la supresión persiste por tres mecanismos: el <b>EPA</b> (supresión del crecimiento tras una exposición breve, sin defensas del huésped), el <b>PALE</b> (mayor sensibilidad a los leucocitos y a las defensas del huésped) y la <b>concentración antibacteriana mínima</b> (por encima de este umbral y por debajo de la CMI cambia la morfología bacteriana, la división se enlentece y el EPA se prolonga). En inmunodeprimidos o en algunos focos, las bacterias de división rápida pueden duplicarse cada 20 min; la velocidad de recrecimiento depende de las defensas del huésped y de la especie bacteriana, y la siguiente dosis debe administrarse antes de que haya un recrecimiento notable. [[K3 s. 340]]</li>
    <li><b>Tres clases farmacodinámicas.</b> (1) <i>Bactericidas dependientes del tiempo</i> (penicilinas, vancomicina): matan lentamente; importa más el tiempo por encima de la CMI (≥50% del intervalo entre dosis) que el aumento del pico, el EPA es mínimo y se requiere una dosificación frecuente. Aunque la infusión continua tras una dosis de carga parezca adecuada, el libro señala que hay pocas pruebas de mejores resultados; para la vancomicina y la teicoplanina se recomienda mantener la concentración valle de fármaco libre por encima de la CMI. (2) <i>Bactericidas dependientes de la concentración</i> (aminoglucósidos, fluoroquinolonas, daptomicina, colistina, metronidazol): un pico alto mata más bacterias, tienen un EPA prolongado, la eficacia depende de la Cmax y del tiempo &gt;CMI, y la cantidad de fármaco es más determinante que la frecuencia de administración. Si los efectos adversos no dependen de la concentración, aumentar la dosis maximiza la rapidez y el grado de destrucción. (3) <i>Principalmente bacteriostáticos</i>: tienen un EPA prolongado y su eficacia depende del tiempo &gt;CMI. [[K3 s. 340–341]]</li>
  </ul>
  <div class="note plain"><b>Nota del Atlas.</b> El umbral que distingue los microorganismos sensibles de los resistentes, denominado «CMI de ruptura» en el libro, se conoce en microbiología como «punto de corte clínico». [[K3 s. 340]]</div>
</section>

<section class="wrap blk ders-sec" id="a23a-kombinasyon">
  <h2>Combinaciones de antibióticos y transición a los β-lactámicos</h2>
  <p class="intro">El uso conjunto de antibióticos no siempre da un simple efecto aditivo; según el mecanismo de acción y la velocidad de crecimiento puede aparecer sinergismo o antagonismo. [[K3 s. 341]]</p>
  <div class="viz"><div class="viz-head"><h3>Sinergia y antagonismo con la penicilina</h3></div><div data-viz="a23a_komb"></div><p class="viz-cap" aria-live="polite"></p><p class="viz-foot">Corte esquemático de la pared y diana intracelular. [[K3 s. 341]]</p></div>
  <ul class="ozet">
    <li><b>Sinergismo y antagonismo.</b> Cuando un β-lactámico o glucopéptido bactericida lento se combina con un aminoglucósido que a la concentración sérica de la dosis estándar solo es bacteriostático, el daño de la pared aumenta el paso del aminoglucósido y surge un sinergismo bactericida rápido. Por el contrario, para que la penicilina pueda producir lisis se necesita un organismo en crecimiento; la tetraciclina, al detener el crecimiento celular, reduce la sensibilidad de algunas bacterias a la penicilina (antagonismo). [[K3 s. 341]]</li>
    <li><b>Subclases de β-lactámicos.</b> Las cuatro clases principales de antibióticos β-lactámicos, que inhiben la síntesis de la pared celular (penicilinas, cefalosporinas, carbapenémicos y monobactámicos), se tratan con detalle en la siguiente lección (<a href="#/dersler/farmakoloji/23b">23b</a>). [[K3 s. 342]]</li>
  </ul>
</section>

<section class="wrap blk ders-sec" id="a23a-p1">
  <h2>Part I · Verdadero–falso múltiple</h2><p>Evalúe cada enunciado de forma independiente y después compare su razonamiento con la explicación.</p>
  <div class="viz"><div data-viz="mtf" data-q="far23a-1"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="far23a-2"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="far23a-3"></div></div>
</section>
<section class="wrap blk ders-sec" id="a23a-p2">
  <h2>Part II · SOE 2</h2>
  <div class="card soe-soru"><span class="tag basic">Pregunta inicial</span><p><b>En cuidados intensivos se inicia tratamiento con gentamicina y un antibiótico β-lactámico por una infección asociada a un catéter (cuerpo extraño). Explique los factores locales que reducen la eficacia del aminoglucósido en el foco de infección, los conceptos de CMI/EPA y cómo los distintos perfiles farmacodinámicos de estos dos fármacos explican su sinergia.</b></p></div>
  <h3>Esquema de respuesta</h3><ol class="iskelet">
    <li>El pH bajo del tejido infectado puede inactivar la gentamicina. La hipoxia local reduce el paso del aminoglucósido a través de la pared bacteriana porque este proceso depende del O₂. La concentración de Ca²⁺ puede afectar negativamente a la gentamicina y la biopelícula del catéter protege a las bacterias tanto del huésped como de los fármacos. [[K3 s. 339]]</li>
    <li>La CMI es el nivel más bajo que impide el crecimiento visible (turbidez) en condiciones estándar y la CMB es el umbral de destrucción (en los bactericidas CMB ≈ CMI); por debajo de la CMI la supresión puede mantenerse mediante el EPA, el PALE y los cambios morfológicos a concentraciones superiores a la concentración antibacteriana mínima. [[K3 s. 340]]</li>
    <li>Las penicilinas (β-lactámicos) son bactericidas dependientes del tiempo: no importa un pico alto, sino que la concentración de fármaco libre permanezca por encima de la CMI durante ≥50% del intervalo entre dosis, y el EPA es mínimo. [[K3 s. 341]]</li>
    <li>Los aminoglucósidos son bactericidas dependientes de la concentración: una Cmax alta aumenta la destrucción, tienen un EPA claramente prolongado y alcanzan concentraciones altas en la orina por filtración glomerular. [[K3 s. 339–341]]</li>
    <li>El aminoglucósido, que a dosis estándar puede ser solo bacteriostático en suero, muestra un sinergismo bactericida rápido porque el β-lactámico daña la pared celular y facilita la entrada del aminoglucósido en la bacteria (en cambio, los que detienen el crecimiento, como la tetraciclina, son antagonistas de la penicilina). [[K3 s. 341]]</li>
  </ol>
  <div class="cols"><div class="note"><b>Dibuje.</b> Las curvas de concentración libre–tiempo de un fármaco dependiente del tiempo (≥50% de tiempo por encima de la CMI, EPA bajo) y de uno dependiente de la concentración (Cmax alta, EPA largo), sobre la línea horizontal de la CMI. [[K3 s. 341]]</div>
  <div class="note plain"><b>Posibles preguntas adicionales.</b> ¿Cuáles son las diferencias de toxicidad selectiva entre procariotas y eucariotas? ¿Por qué en la lisis de gramnegativas puede aparecer una respuesta excesiva de citocinas y qué antibióticos se eliminan por vía biliar? [[K3 s. 335–336]] [[K3 s. 339]]</div></div>
</section>
<section class="wrap blk ders-sec" id="a23a-ozet">
  <h2>Resumen</h2><ul class="ozet">
    <li>La toxicidad selectiva se basa en las diferencias entre procariotas y eucariotas (ribosoma 30S/50S, membrana sin esteroles, pared de peptidoglucano); la lisis de G− libera LPS (endotoxina) y puede provocar una respuesta excesiva de citocinas. [[K3 s. 335–336]]</li>
    <li>Las cuatro dianas de los antibióticos son la síntesis de la pared celular, la síntesis de proteínas, la membrana citoplasmática y la replicación de los ácidos nucleicos. [[K3 s. 337–338]]</li>
    <li>Solo el fármaco libre no unido es activo; el pH bajo, la hipoxia, las enzimas bacterianas, el Ca²⁺ y la biopelícula limitan la eficacia local. [[K3 s. 338–339]]</li>
    <li>La penicilina y la vancomicina son dependientes del tiempo (≥50% del intervalo &gt;CMI, EPA mínimo); los aminoglucósidos y las fluoroquinolonas son dependientes de la concentración (Cmax alta + EPA marcado). [[K3 s. 341]]</li>
    <li>β-lactámico/glucopéptido + aminoglucósido son sinérgicos por el daño de la pared; tetraciclina + penicilina son antagonistas por la detención del crecimiento. [[K3 s. 341]]</li>
  </ul>
  <div data-viz="tamam" data-modul="farmakoloji" data-bolum="23a"></div>
  <nav class="ders-gec" aria-label="Entre lecciones"><a href="#/dersler/farmakoloji/22">← 22 · Diuréticos</a><a href="#/dersler/farmakoloji/23b">Siguiente: 23b · Antibióticos β-lactámicos →</a></nav>
</section>`,
};
