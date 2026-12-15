VERI.sorular = VERI.sorular || {};
(function () {
  'use strict';

  const K8 = (s) => `[[K8 C1 s. ${s}]]`;
  const sekil = (id, baslik, alt = '') =>
    `<div class="viz"><div class="viz-head"><h3>${baslik}</h3></div><div data-viz="kl32c_${id}"></div><p class="viz-cap" aria-live="polite"></p>${alt ? `<p class="viz-foot">${alt}</p>` : ''}</div>`;

  const NAV = [
    ['siklik', 'Causas y frecuencia'],
    ['sinir', 'Irrigación del nervio óptico'],
    ['rao', 'Oclusión de la arteria retiniana'],
    ['koru', 'Proteger el ojo, tratar la OAR'],
    ['ion', 'Neuropatía óptica isquémica'],
    ['tani', 'Diagnóstico diferencial'],
    ['risk', 'Factores de riesgo'],
    ['pozisyon', 'Cabeza, PIO y líquidos'],
    ['akim', 'Presión arterial, sangre, vasopresor'],
    ['asa', 'Recomendaciones de la ASA y manejo'],
    ['gaz', 'Gas vítreo y N₂O'],
    ['p1', 'Part I'],
    ['p2', 'Part II'],
    ['ozet', 'Resumen']
  ];

  SAYFALAR['dersler/klinik/32c'] = {
    grup: 'dersler',
    eyebrow: 'Anestesia clínica · Capítulo 32 · Lección 32c · suplemento de Miller',
    baslik: 'Pérdida visual perioperatoria (PVP): isquemia retiniana, neuropatía óptica isquémica y guía de prevención de la ASA',
    lede: `La presión sobre el ojo amenaza la retina y una operación larga con hemorragia amenaza sobre todo el nervio óptico. Lo primero puede prevenirse con la posición; lo segundo no tiene un tratamiento eficaz. ${K8('1142, 1147, 1150')}`,
    html: `
<nav class="wrap ders-nav" aria-label="En esta lección">${NAV.map(([id, ad], i) => `<button type="button" data-scroll="kl32c-${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="kl32c-siklik">
  <h2>Causas y frecuencia: poco habitual, pero destacada en cirugía de columna y cardiaca</h2>
  <p class="intro">Las dos causas principales de pérdida visual perioperatoria (PVP; POGK en el libro) son la neuropatía óptica isquémica (NOI) y la oclusión de la arteria retiniana (OAR). ${K8(1141)} Un breve resumen se encuentra en la <a href="#/dersler/klinik/27c">Lección 27c</a>; aquí se detalla la pérdida visual tras cirugía no ocular.</p>
  ${sekil('siklik', '¿Cuántos casos por 10.000 operaciones?', `Los puntos proceden de estudios distintos; sus métodos y definiciones difieren. ${K8('1141, 1143, 1147–1148')}`)}
  <ul>
    <li><b>Otras causas:</b> ceguera cortical, glaucoma agudo, hemorragia coroidea y vítrea, expansión de la burbuja de gas tras cirugía de la retina. ${K8(1141)}</li>
    <li><b>Todas las operaciones:</b> en dos grandes estudios, la NOI perioperatoria se observó aproximadamente una vez por cada 60.000–125.000 anestesias. ${K8(1141)}</li>
    <li><b>Tendencia:</b> la tasa anual de PVP disminuyó entre 1996 y 2005, y el descenso continuó en la cirugía de columna. ${K8(1141)}</li>
    <li><b>Calidad de la evidencia:</b> la mayor parte de la información procede de estudios retrospectivos, encuestas y casos clínicos. ${K8(1141)}</li>
  </ul>
  <div class="tbl-wrap"><table class="tbl"><caption>Frecuencia notificada en las series</caption>
    <thead><tr><th scope="col">Cirugía</th><th scope="col">Serie</th><th scope="col">Resultado</th></tr></thead>
    <tbody>
      <tr><td rowspan="5">Columna</td><td>Shen (Muestra Nacional de Pacientes Hospitalizados de EE. UU.)</td><td>PVP 3,09/10.000 (0,03%) ${K8(1141)}</td></tr>
      <tr><td>Patil</td><td>Tasa general 0,094% ${K8(1141)}</td></tr>
      <tr><td>Stevens</td><td>NOI 4/3450 (0,1%) ${K8(1141)}</td></tr>
      <tr><td>Chang y Miller</td><td>NOI 4/14.102 (0,028%) ${K8(1141)}</td></tr>
      <tr><td>Rubin, 1998–2012, fusión vertebral (más de 2,5 millones de altas)</td><td>NOI 1,02/10.000; descenso significativo e inexplicado con el tiempo ${K8(1147)}</td></tr>
      <tr><td rowspan="6">Cardiaca</td><td>Shen</td><td>PVP 8,64/10.000 (0,086%) ${K8(1141)}</td></tr>
      <tr><td>Shapira</td><td>NOIA 8/602 (aproximadamente 1,3%) ${K8('1141, 1147–1148')}</td></tr>
      <tr><td>Nuttall (Mayo Clinic, 1976–1994)</td><td>NOI 17/aproximadamente 28.000 (0,06%) ${K8(1148)}</td></tr>
      <tr><td>Kalyani (9 años)</td><td>NOI 11/9701 (0,11%) ${K8(1148)}</td></tr>
      <tr><td>Rubin, 1998–2012 (más de 5 millones de altas)</td><td>794 NOI; media de 1,43/10.000 al año ${K8(1148)}</td></tr>
      <tr><td>OAR, 1998–2013 (más de 5,8 millones de procedimientos)</td><td>4564 OAR; 7,8/10.000 ${K8(1143)}</td></tr>
    </tbody></table></div>
  <div class="note plain"><b>Nota del Atlas.</b> El libro presenta las tasas de Shen bajo el epígrafe de NOI. ${K8(1141)} En el estudio original, estas tasas corresponden a la PVP, que incluye conjuntamente NOI, ceguera cortical y oclusión vascular retiniana.</div>
</section>

<section class="wrap blk ders-sec" id="kl32c-sinir">
  <h2>La parte anterior y la posterior del nervio óptico se irrigan por vasos distintos</h2>
  <p class="intro">La NOI anterior (NOIA) afecta a la parte anterior del nervio; la NOI posterior (NOIP), a la región situada más allá de la zona retrolaminar. Las diferencias entre los hallazgos proceden de estos dos sistemas vasculares distintos. ${K8(1145)}</p>
  ${sekil('sinir', '¿Qué región queda isquémica según el vaso ocluido?', `Sección longitudinal esquemática; no está a escala. ${K8('1145–1146')}`)}
  <p>El límite es la <b>lámina cribosa</b>: el tejido elástico y colagenoso por el que pasan el nervio óptico, la arteria central de la retina (ACR) y la vena central de la retina (VCR). ${K8(1145)} La porción anterior queda en el lado retiniano de la lámina y la retrolaminar, por detrás. ${K8(1145)} En la porción anterior del nervio predominan los astrocitos; en la posterior, los oligodendrocitos y la microglía. ${K8(1145)}</p>
  <div class="tbl-wrap"><table class="tbl"><caption>Cuatro regiones, de delante atrás</caption>
    <thead><tr><th scope="col">Región</th><th scope="col">Estructura</th><th scope="col">Irrigación</th></tr></thead>
    <tbody>
      <tr><td>Capa superficial de fibras nerviosas</td><td>Axones de las células ganglionares de la retina ${K8(1145)}</td><td>Sobre todo arteriolas retinianas; la parte temporal también puede recibir sangre de las arterias ciliares posteriores ${K8(1145)}</td></tr>
      <tr><td>Prelaminar</td><td>Mayor parte del volumen del disco óptico; adyacente a la coroides peripapilar ${K8(1145)}</td><td>Fuente principal: <b>arterias ciliares posteriores cortas</b>. También participa el círculo de Zinn–Haller, aunque no existe en todos los ojos. La contribución de la coroides es discutida ${K8(1145)}</td></tr>
      <tr><td>Laminar</td><td>Transición de columnas gliales a láminas de tejido conjuntivo denso; las fibras pasan por las ventanas ${K8(1145)}</td><td>Anastomosis capilares longitudinales con la región prelaminar; importancia funcional incierta ${K8(1145)}</td></tr>
      <tr><td>Retrolaminar (posterior)</td><td>Axones mielinizados y vainas meníngeas; el diámetro aumenta hasta unos 3 mm ${K8(1145)}</td><td>Sistema periférico centrípeto (pial) y sistema axial centrífugo variable ${K8(1145)}</td></tr>
    </tbody></table></div>
  <ul>
    <li><b>El sistema periférico centrípeto</b> es la principal fuente de irrigación de la porción posterior del nervio óptico y existe en todos los nervios ópticos. Está formado por las ramas recurrentes de la coroides peripapilar y por el círculo de Zinn–Haller. Contribuyen las ramas piales de la ACR, la arteria oftálmica, otras arterias orbitarias y las arterias ciliares posteriores. Las ramas piales discurren por los tabiques. ${K8(1145)}</li>
    <li><b>El sistema axial centrífugo</b> está formado por las pequeñas ramas intraneurales de la ACR y <b>no existe en todos los ojos</b>. Esta diferencia puede hacer a algunas personas más susceptibles a la NOIP. ${K8(1145)}</li>
    <li><b>La retina</b> se nutre de vasos tanto retinianos como coroideos. Tras una OAR, desde la coroides puede seguir llegando algo de O₂ por difusión a las capas externas. ${K8(1142)}</li>
  </ul>
</section>

<section class="wrap blk ders-sec" id="kl32c-rao">
  <h2>Oclusión de la arteria retiniana: presión y embolia</h2>
  <p class="intro">La oclusión central (OACR) reduce el flujo sanguíneo en toda la retina y la oclusión de rama arterial retiniana (OARR) solo en la zona correspondiente; ambas suelen ser unilaterales. ${K8(1141)}</p>
  ${sekil('iskemi', '¿Cuánto tiempo resiste la retina en caso de ligadura arterial o de compresión ocular?', `Los tiempos proceden de experimentos en animales; no pueden trasladarse directamente a los humanos como tiempos seguros. ${K8('1142–1143')}`)}
  <h3>Cuatro mecanismos</h3>
  <ol>
    <li><b>Presión externa sobre el ojo.</b> La causa más frecuente en el periodo perioperatorio es que una posición incorrecta eleve la presión intraocular (PIO) lo bastante como para detener el flujo de la ACR. Se observa sobre todo en la cirugía de columna en prono. ${K8(1142)}</li>
    <li><b>Reducción del aporte arterial.</b> Embolia en la arteria retiniana o descenso del flujo sistémico. Un émbolo paradójico procedente del campo quirúrgico puede pasar por un foramen oval permeable. ${K8(1142)}</li>
    <li><b>Alteración del drenaje venoso.</b> Por ejemplo, la ligadura de la vena yugular en la cirugía radical de cuello. ${K8(1142)}</li>
    <li><b>Trombosis por trastorno de la coagulación.</b> ${K8(1142)}</li>
  </ol>
  <p>La presión orbitaria también puede aumentar por una hemorragia retrobulbar tras una lesión vascular en la cirugía de senos paranasales o de la nariz. ${K8(1142)}</p>

  <h3>¿Por qué es más peligrosa la presión?</h3>
  <p>La presión externa reduce el flujo retiniano y el coroideo <b>a la vez</b>; además, las células de la retina interna son más sensibles a la presión. Por eso el tiempo de tolerancia a la isquemia es probablemente más corto con la presión. ${K8(1142)} Una oclusión proximal de la ACR, por sí sola, no demuestra una presión externa. ${K8(1142)}</p>
  <div class="tbl-wrap"><table class="tbl"><caption>Duración de la isquemia que produce daño: estudios en animales</caption>
    <thead><tr><th scope="col">Estudio</th><th scope="col">Animal</th><th scope="col">Método</th><th scope="col">Duración</th></tr></thead>
    <tbody>
      <tr><td>Hayreh</td><td>Mono</td><td>Ligadura de la ACR</td><td>&gt;100–240 min. A los 97 minutos, muy poco daño en la mácula; a los 240 minutos, daño profundo e irreversible ${K8('1142–1143')}</td></tr>
      <tr><td>Ettaiche</td><td>Rata (Brown Norway)</td><td>Aumento de la PIO</td><td>20 y 40 min ${K8(1143)}</td></tr>
      <tr><td>Roth, Zhang</td><td>Rata (S-D)</td><td>Ligadura de la ACR, aumento de la PIO</td><td>45 y 60 min ${K8(1143)}</td></tr>
      <tr><td>Zhu</td><td>Ratón (ND4)</td><td>Aumento de la PIO</td><td>30, 45, 60 min ${K8(1143)}</td></tr>
    </tbody></table></div>
  <ul>
    <li><b>¿Qué células se afectan primero?</b> En la rata, el daño avanza de la retina interna hacia fuera. Las células ganglionares se alteran con una PIO de 30–50 mmHg; los fotorreceptores se conservan hasta presiones mayores. ${K8(1143)}</li>
    <li><b>La hipotensión no es imprescindible.</b> De los ocho pacientes de Hollenhorst que quedaron ciegos de un ojo tras neurocirugía en prono, seis no tenían hipotensión. En el mono, 60 minutos de PIO alta junto con hipotensión produjeron el mismo cuadro: edema de la retina, canales vasculares dilatados, muerte de células ganglionares y, después, pérdida retrógrada de axones en el nervio óptico. ${K8(1143)}</li>
  </ul>

  <h3>¿Cómo se reconoce?</h3>
  <p>La pérdida visual es indolora y la respuesta pupilar es anómala; la retina isquémica se vuelve blanquecina y las arteriolas se estrechan. ${K8(1142)} El aspecto clásico es una retina en vidrio esmerilado y una <b>mácula rojo cereza</b>. Su ausencia no descarta la OAR. ${K8(1142)} En la OARR puede verse un émbolo de colesterol, calcificado o pálido de plaquetas y fibrina. ${K8(1142)}</p>
  <div class="cols">
    <div class="card"><h3>Hallazgos que sugieren presión externa</h3>
      <ul>
        <li>Pérdida unilateral, ausencia de percepción de luz, defecto pupilar aferente ${K8(1143)}</li>
        <li>Edema periorbitario o palpebral, quemosis, proptosis, ptosis, equimosis u otro traumatismo alrededor del ojo ${K8(1143)}</li>
        <li>Parestesia supraorbitaria, córnea turbia, abrasión corneal, pérdida de movimientos oculares ${K8(1143)}</li>
        <li>Edema de la mácula o de la retina, mancha rojo cereza, vasos adelgazados; los cambios del epitelio pigmentario retiniano sugieren isquemia coroidea simultánea ${K8(1143)}</li>
        <li>En una TC o RM orbitaria precoz, proptosis y edema de los músculos extraoculares ${K8(1143)}</li>
      </ul>
      <p>El cuadro se parece a la «retinopatía del sábado por la noche» de las personas intoxicadas. ${K8(1143)}</p></div>
    <div class="card"><h3>¿Por qué se comprime el ojo con facilidad?</h3>
      <ul>
        <li>Las diferencias en la anatomía facial pueden aumentar la sensibilidad a la presión de la mascarilla o del reposacabezas. ${K8(1142)}</li>
        <li>En la <b>osteogénesis imperfecta</b>, la esclera y la córnea son finas y la exoftalmia es frecuente. ${K8(1143)}</li>
        <li>En el <b>reposacabezas en herradura</b> queda poco espacio para el ojo. La mayoría de las notificaciones de presión externa implican un reposacabezas en herradura o rectangular. ${K8(1143)}</li>
        <li>También se ha producido una OAR unilateral en un paciente con <b>gafas</b> protectoras sobre un reposacabezas cuadrado de espuma; entre las gafas y el reposacabezas no quedaba espacio. ${K8(1143)}</li>
      </ul></div>
  </div>
  <div class="note"><b>El síndrome compartimental orbitario es una urgencia.</b> Se necesita una descompresión que reduzca rápidamente la PIO elevada. Sus causas son la hemorragia intraorbitaria, el enfisema orbitario y la pomada de bacitracina retenida en la órbita. Se ha descrito en la cirugía endoscópica de senos y en la cirugía de columna en prono. ${K8(1143)}</div>

  <h3>Cuadros propios de cada cirugía</h3>
  <ul>
    <li><b>Cirugía cardiaca, factores del paciente:</b> arteritis de células gigantes, isquemia cerebral transitoria, ictus embólico, estenosis carotídea, hipercoagulabilidad, mixoma, complicación ocular diabética, insuficiencia aórtica. ${K8(1143)}</li>
    <li><b>Cirugía cardiaca, factores perioperatorios:</b> hemorragia, cirugía de las válvulas aórtica y mitral, cirugía septal. El denominador común es la predisposición a la embolia. ${K8(1143)}</li>
    <li><b>Circulación extracorpórea (CEC) y microembolias:</b> en la angiografía retiniana, se observó un defecto de perfusión en todos los pacientes con oxigenador de burbujas y en el 50% con oxigenador de membrana. ${K8(1143)} En la derivación coronaria son habituales numerosos émbolos calcificados. ${K8(1143)} En el cerdo, la embolia gaseosa causa pérdida de perfusión, fuga vascular, espasmo, acúmulo de eritrocitos y hemorragia; llenar el circuito con perfluorocarbono evitó la mayoría de ellos. ${K8(1143)}</li>
    <li><b>OARR:</b> su causa es sobre todo una embolia y, con menos frecuencia, un vasoespasmo. Puede causar daño retiniano permanente y pérdida parcial del campo visual. Si la pérdida es periférica o el escotoma es pequeño, el paciente puede tardar en referir los síntomas. ${K8(1143)} En un paciente que desarrolló OARR tras cirugía de columna en prono se encontró un foramen oval permeable; es posible una embolia de aire, grasa o médula ósea procedente del sitio quirúrgico. ${K8('1143–1144')}</li>
    <li><b>Cirugía de los senos paranasales y de la órbita:</b> la frecuencia de complicaciones orbitarias es de aproximadamente el 0,12% en la cirugía endoscópica de los senos paranasales y la de pérdida visual, del 0,84% aproximadamente en la cirugía orbitaria. El riesgo es mayor en la reparación de traumatismos faciales múltiples, la descompresión del canal óptico y la cirugía del vértice orbitario por vía intracraneal. ${K8(1144)}</li>
    <li><b>Inyección errónea:</b> la lidocaína al 1% con adrenalina inyectada en la ACR puede causar daño por espasmo o embolia. La inyección de fármacos en la cabeza y el cuello, la inyección superselectiva de carmustina en la carótida interna, la inyección de grasa en la órbita con fines estéticos y la embolización angiográfica también pueden causar ceguera. ${K8(1144)}</li>
  </ul>
</section>

<section class="wrap blk ders-sec" id="kl32c-koru">
  <h2>Proteger el ojo del paciente en prono y tratar la OAR</h2>
  <p class="intro">La OAR perioperatoria suele dejar una pérdida visual permanente y el tratamiento disponible no es satisfactorio; el mayor beneficio se obtiene con la prevención. ${K8(1144)}</p>
  ${sekil('baslik', 'Control del ojo con reposacabezas de espuma y espejo', K8('1143–1144'))}
  <ul>
    <li><b>En la mayoría de los procedimientos en prono:</b> coloque la cabeza en posición neutra, con la cara mirando directamente hacia abajo, sobre el reposacabezas cuadrado de espuma; alinee los ojos con la abertura. ${K8(1144)}</li>
    <li><b>Control:</b> verifique la posición de la cabeza y de los ojos <b>aproximadamente cada 20 minutos</b>, con la mano o la vista. Un reposacabezas de espuma con espejo facilita ver los ojos. ${K8(1144)}</li>
    <li><b>No coloque gafas:</b> no se recomiendan en un paciente en prono sobre el reposacabezas cuadrado de espuma tradicional. ${K8(1144)}</li>
    <li><b>Reposacabezas en herradura:</b> se usa con mucho cuidado; hay opciones más seguras. No debe usarse en cirugía de columna <b>cervical</b> en prono: si la cabeza se desliza, el ojo puede comprimirse. En ese caso, la fijación más eficaz es el cabezal con clavos. ${K8(1144)}</li>
    <li><b>Cirugía nasal, de senos y neurorradiología:</b> evite inyectar por error en la circulación ocular y alterarla. Tras una cirugía de senos, la visión borrosa, el dolor ocular y las náuseas sugieren un aumento agudo de la PIO; solicite de inmediato una interconsulta a oftalmología. ${K8(1144)}</li>
  </ul>
  <p>El decúbito prono se describe en detalle en la <a href="#/dersler/klinik/32a">Lección 32a</a>.</p>
  <div class="tbl-wrap"><table class="tbl"><caption>Tratamientos de la OAR comentados en el libro (no son un protocolo de aplicación)</caption>
    <thead><tr><th scope="col">Intervención</th><th scope="col">Objetivo y límite</th></tr></thead>
    <tbody>
      <tr><td>Masaje ocular</td><td>Reducir la PIO y desplazar el émbolo hacia ramas periféricas ${K8(1144)}</td></tr>
      <tr><td>Acetazolamida i. v.</td><td>Puede aumentar el flujo sanguíneo retiniano ${K8(1144)}</td></tr>
      <tr><td>5% de CO₂ en 95% de O₂</td><td>Puede dilatar los vasos y aumentar el aporte de O₂ desde la retina y la coroides ${K8(1144)}</td></tr>
      <tr><td>Trombólisis</td><td>Está contraindicada tras algunas operaciones. En la OACR espontánea, la fibrinólisis con catéter en la arteria oftálmica en las primeras 6–8 horas se ha asociado a mejor visión, sobre todo en casos leves ${K8(1144)}</td></tr>
      <tr><td>Hipotermia ocular local</td><td>Reduce el daño tras la isquemia en animales; el libro estima que el riesgo es probablemente bajo ${K8(1144)}</td></tr>
    </tbody></table></div>
  <div class="note plain"><b>Nota del Atlas.</b> La fibrinólisis con catéter que el libro menciona para la OACR espontánea no resultó superior al tratamiento conservador en el estudio EAGLE y causó más efectos adversos. ${K8(1144)} La OACR aguda requiere una evaluación urgente por posible ictus (AHA 2021); el beneficio del masaje ocular no está demostrado y puede causar daño.</div>
</section>

<section class="wrap blk ders-sec" id="kl32c-ion">
  <h2>Neuropatía óptica isquémica: ceguera sin presión sobre el ojo</h2>
  <p class="intro">La NOI perioperatoria es en su mayoría de tipo no arterítico. Tras la cirugía de columna suele verse <b>NOIP</b>; tras la cirugía cardiaca, más a menudo <b>NOIA</b>. ${K8('1144, 1146')}</p>
  ${sekil('disk', 'Los 37 días de la isquemia del disco óptico', `La cronología procede de un modelo de NOIA en roedores; el dibujo es esquemático. ${K8('1144–1145')}`)}
  <h3>NOI fuera de la cirugía</h3>
  <p>La NOI espontánea es la causa principal de pérdida visual súbita por encima de los 50 años; la incidencia anual del tipo no arterítico es de aproximadamente 2,3/100.000 en EE. UU. La causa de los casos espontáneos suele ser la NOIA. La NOIA arterítica se debe a una arteritis temporal, suele verse por encima de los 60 años y más en mujeres. ${K8(1144)}</p>
  <h3>¿Tras qué operaciones?</h3>
  <p>La mayoría de los casos proceden de cirugía cardiaca, fusión vertebral, cirugía de cabeza y cuello, cirugía ortopédica de articulaciones y cirugía de nariz y senos. También se ha notificado tras cirugía vascular, general, urológica (prostatectomía radical) y ginecológica, cesárea y liposucción. ${K8(1144)}</p>
  <h3>Cuadro clínico</h3>
  <ul>
    <li><b>Momento:</b> el inicio típico es en las primeras 24–48 horas; a menudo se advierte al despertar y puede retrasarse en un paciente sedado. ${K8(1146)}</li>
    <li><b>Visión:</b> pérdida indolora que puede ser total, sin percepción de luz, o manifestarse como un defecto del campo visual. La visión del color disminuye o desaparece. En la NOIA puede haber un defecto altitudinal (mitad superior o inferior). ${K8('1142, 1146')}</li>
    <li><b>Pupila:</b> defecto aferente o pupila sin respuesta. ${K8(1146)}</li>
    <li><b>Disco:</b> en la NOIA, edema desde el principio y posible hemorragia; en la NOIP, <b>disco normal a pesar de la pérdida visual</b>. En ambas se desarrolla atrofia óptica en semanas o meses. ${K8(1146)}</li>
    <li><b>Lado:</b> la mayoría de los casos tras cirugía de columna son bilaterales. ${K8(1146)}</li>
    <li><b>Pruebas:</b> la RM orbitaria a menudo no permite el diagnóstico; a veces muestra un ensanchamiento del nervio o cambios perineurales. El potencial evocado visual y el electrorretinograma con patrón son anormales. ${K8(1146)}</li>
  </ul>
  <h3>De la isquemia a la pérdida de axones</h3>
  <p>En la NOIA, la barrera hematoencefálica se altera pronto: la fluoresceína se filtra desde la cabeza del nervio incluso antes de los síntomas y coincide con el edema precoz. La ausencia de las características clásicas de barrera en los vasos prelaminares podría explicarlo. Se desconoce la relación de la pérdida de barrera con el daño isquémico; el óxido nítrico y los radicales de oxígeno pueden agravar el deterioro. ${K8(1144)} En la rata, la oclusión carotídea hincha el nervio óptico en 24 horas. ${K8(1144)}</p>
  <ul>
    <li><b>Llenado retardado:</b> en el 76% de los pacientes con NOIA, el disco prelaminar se llena tarde; esto no se ha visto en ojos normales. El retraso parece un acontecimiento primario y no consecuencia del edema. ${K8(1145)}</li>
    <li><b>Debate sobre la zona limítrofe (área de irrigación):</b> Hayreh atribuye la NOIA a diferencias de flujo entre personas. Arnold y Hepler, en cambio, encontraron que el llenado tardío de la zona limítrofe era más frecuente en ojos normales. Esto destaca la caída de presión en las ramas paraópticas de las arterias ciliares posteriores cortas. ${K8(1145)}</li>
    <li><b>Localización del infarto:</b> en la NOIA es sobre todo retrolaminar; señala como origen las arterias ciliares posteriores cortas. ${K8(1145)} En un paciente con NOIA espontánea, la pérdida de axones se localizaba en la porción superior del nervio alrededor de la ACR; el infarto se extendía 1,5 mm hacia atrás en la porción intraescleral del nervio. ${K8(1146)}</li>
    <li><b>Disco pequeño:</b> con una relación excavación/disco pequeña, los axones pueden quedar comprimidos en una abertura estrecha. Una lámina cribosa rígida, la obstrucción del flujo axoplásmico y la reducción de factores neurotróficos pueden contribuir al daño. ${K8(1145)}</li>
    <li><b>Patología de la NOIP:</b> en tres casos tras una operación había infarto en la porción intraorbitaria del nervio. En dos pacientes había pérdida de fibras centrales con los axones periféricos conservados. En el tercero se vio lo contrario en un ojo y pérdida completa en el otro. ${K8(1146)}</li>
  </ul>
</section>

<section class="wrap blk ders-sec" id="kl32c-tani">
  <h2>Diagnóstico diferencial: fondo de ojo, pupila y campo visual</h2>
  <p class="intro">Tres preguntas a pie de cama permiten diferenciar: ¿la pupila responde a la luz?, ¿el disco óptico está edematoso?, ¿la retina está pálida? Una pupila reactiva, un disco normal y una retina normal sugieren ceguera cortical. ${K8(1142)}</p>
  ${sekil('tani', 'Fondo de ojo, pupila y campo visual en cinco diagnósticos', `Hallazgos típicos; pueden variar según el momento de la exploración. ${K8(1142)}`)}
  <div class="tbl-wrap"><table class="tbl"><caption>Hallazgos de la exploración ${K8(1142)}</caption>
    <thead><tr><th scope="col">Hallazgo</th><th scope="col">NOIA</th><th scope="col">NOIP</th><th scope="col">Ceguera cortical</th><th scope="col">OACR</th><th scope="col">OARR</th></tr></thead>
    <tbody>
      <tr><th scope="row">Disco óptico</th><td>Edema pálido, hinchazón, hemorragia peripapilar en llama; atrofia tardía</td><td>Normal al principio; atrofia tardía</td><td>Normal</td><td>Normal; atrofia tardía</td><td>Normal; atrofia tardía</td></tr>
      <tr><th scope="row">Retina</th><td>Normal; las arteriolas pueden ser finas</td><td>Normal; las arteriolas pueden ser finas</td><td>Normal</td><td>Mácula rojo cereza, palidez y edema, arterias estrechas</td><td>Puede haber émbolo; blanqueamiento parcial y edema</td></tr>
      <tr><th scope="row">Reflejo luminoso</th><td>Ausente o DPAR</td><td>Ausente o DPAR</td><td><b>Normal</b></td><td>Ausente o DPAR</td><td>Normal o DPAR</td></tr>
      <tr><th scope="row">Función de fijación y acomodación</th><td>Normal</td><td>Normal</td><td>Alterada</td><td>Puede alterarse con presión externa</td><td>Puede alterarse con presión externa</td></tr>
      <tr><th scope="row">Nistagmo optocinético</th><td>Normal</td><td>Normal</td><td>Ausente</td><td>Normal</td><td>Normal</td></tr>
      <tr><th scope="row">Respuesta a la amenaza visual</th><td>Presente si hay algo de visión</td><td>Presente si hay algo de visión</td><td>Ausente</td><td>Presente</td><td>Presente</td></tr>
      <tr><th scope="row">Seguimiento de objetos</th><td>Normal si hay algo de visión</td><td>Normal si hay algo de visión</td><td>Ausente</td><td>Normal</td><td>Normal</td></tr>
      <tr><th scope="row">Función de los músculos oculares</th><td>Normal</td><td>Normal</td><td>Normal</td><td>Puede alterarse con presión externa</td><td>Puede alterarse con presión externa</td></tr>
      <tr><th scope="row">Campo visual</th><td>Defecto altitudinal; escotoma</td><td>Defecto altitudinal, escotoma, ceguera; generalmente sin percepción de luz</td><td>Hemianopsia según la localización de la lesión; la periferia suele estar afectada</td><td>Generalmente ciego</td><td>Escotoma; periferia generalmente normal</td></tr>
    </tbody></table></div>
  <p>DPAR: defecto pupilar aferente relativo. La mancha rojo cereza se debe a que el flujo coroideo conservado es visible en la fóvea, donde no hay células de la retina interna. El émbolo retiniano es de colesterol, de plaquetas y fibrina o un ateroma calcificado. ${K8(1142)} La anatomía de la vía visual está en <a href="#/dersler/anatomi/06a">Anatomía 06a</a>.</p>
</section>

<section class="wrap blk ders-sec" id="kl32c-risk">
  <h2>Factores de riesgo de NOI: cirugía de columna y cardiaca</h2>
  <p class="intro">En la fusión lumbar, el análisis multivariante encontró seis factores independientes: sexo masculino, obesidad, marco de Wilson, duración de la anestesia, pérdida de sangre y una baja fracción de coloide en la reposición de líquidos. ${K8(1147)}</p>
  ${sekil('risk', '¿Qué cambia la probabilidad de NOI en la fusión lumbar?', `Punto: razón de ventajas (OR); línea: intervalo de confianza entre paréntesis. El eje horizontal es logarítmico. ${K8(1147)}`)}
  <div class="tbl-wrap"><table class="tbl"><caption>Estudio de casos y controles emparejado, 17 centros ${K8(1147)}</caption>
    <thead><tr><th scope="col">Factor</th><th scope="col">OR (intervalo)</th><th scope="col">p</th></tr></thead>
    <tbody>
      <tr><td>Varón</td><td>2,53 (1,35–4,91)</td><td>0,005</td></tr>
      <tr><td>Obesidad</td><td>2,83 (1,52–5,39)</td><td>0,001</td></tr>
      <tr><td>Marco de Wilson</td><td>4,30 (2,13–8,75)</td><td>&lt;0,001</td></tr>
      <tr><td>Duración de la anestesia, por hora</td><td>1,39 (1,22–1,58)</td><td>&lt;0,001</td></tr>
      <tr><td>Pérdida de sangre estimada, por cada 1 L</td><td>1,34 (1,13–1,61)</td><td>0,001</td></tr>
      <tr><td>Fracción de coloide en la reposición no sanguínea, por cada 5%</td><td>0,67 (0,52–0,82): cuanto mayor es la fracción, menor es la probabilidad</td><td>&lt;0,001</td></tr>
    </tbody></table></div>
  <p>Este estudio es el primer estudio grande y bien emparejado de NOI. Sus límites son que no distingue NOIA de NOIP, la escasez de datos preoperatorios y la posibilidad de que los controles no representen a la población. ${K8(1147)}</p>

  <h3>El paciente típico en el registro de la ASA</h3>
  <p>El registro recoge 93 casos de pérdida visual tras cirugía de columna. ${K8(1141)} Las características del grupo con NOI se resumen a continuación. ${K8(1147)}</p>
  <ul>
    <li><b>Paciente:</b> edad media de 50 años, 64% ASA I–II. Hipertensión 41%, diabetes 16%, enfermedad coronaria 10%. ${K8(1147)}</li>
    <li><b>Operación:</b> casi todas duraron <b>más de 6 horas</b>; la mayoría fueron fusiones torácicas, lumbares o lumbosacras repetidas y de varios niveles. ${K8(1147)}</li>
    <li><b>Sangre y líquidos:</b> en la mayoría, la pérdida superó 1 L, con una mediana de 2 L; mediana del hematocrito mínimo 26%; mediana de cristaloide de aproximadamente 10 L. ${K8(1147)}</li>
    <li><b>Presión:</b> la presión sistólica mínima fue superior a 90 mmHg en el 33% e igual o inferior a 80 mmHg en el 20%. El descenso de la presión sistólica o de la presión arterial media (PAM) respecto al valor basal fue del 20–39% en el 57% y del 40–49% en el 25%. En aproximadamente el 25% se aplicó hipotensión controlada. ${K8(1147)}</li>
    <li><b>Posición:</b> marco de Wilson 30%, mesa de Jackson 27%, rollo torácico blando 20%; almohada de espuma 57%, cabezal de Mayfield 19%. ${K8(1147)}</li>
  </ul>
  <p>La mayoría de los casos son NOIP. El registro no tiene grupo control. ${K8(1147)}</p>

  <div class="tbl-wrap"><table class="tbl"><caption>Ho: NOIA y NOIP tras cirugía de columna ${K8(1147)}</caption>
    <thead><tr><th scope="col">Característica</th><th scope="col">NOIA (5 casos)</th><th scope="col">NOIP (17 casos)</th></tr></thead>
    <tbody>
      <tr><td>Mediana de edad</td><td>53</td><td>43</td></tr>
      <tr><td>Duración media de la operación</td><td>522 min</td><td>456 min</td></tr>
      <tr><td>Intervalo de PAM mínima</td><td>62–78 mmHg</td><td>52–85 mmHg</td></tr>
      <tr><td>Pérdida media de sangre</td><td>1,7 L</td><td>5 L</td></tr>
      <tr><td>Hematocrito mínimo medio</td><td>no notificado</td><td>27%</td></tr>
      <tr><td>Cristaloide / coloide</td><td>6,0 / 0,8 L</td><td>8,0 / 2,2 L</td></tr>
      <tr><td>Diabetes; enfermedad coronaria; hipertensión</td><td>60%; 20%; 40%</td><td>27%; ninguno; 53%</td></tr>
      <tr><td>Inicio de los síntomas</td><td>40% en las primeras 24 horas</td><td>59% al despertar, 88% en las primeras 24 horas</td></tr>
      <tr><td>Alguna mejoría de la agudeza visual</td><td>60%</td><td>65%</td></tr>
    </tbody></table></div>
  <p>La mayoría de los casos se desarrollaron tras una fusión lumbar; los datos se basan en casos publicados. ${K8(1147)}</p>

  <h3>Otras series de columna</h3>
  <ul>
    <li><b>Buono y Foroozan, 83 NOIP:</b> el 54% tras cirugía de columna, el 13% tras disección radical de cuello y el 33% tras otras intervenciones. Edad media de 52 años, de 44 en el grupo de columna; dos tercios eran varones. ${K8('1146–1147')} El 75% se hizo evidente en 24 horas y más del 60% es bilateral. En el 54% de los ojos afectados, la visión inicial era de percepción de luz. ${K8(1147)}</li>
    <li><b>Medias de la misma serie:</b> hemoglobina mínima 9,5 g/dL (5,8–14,2), sistólica mínima 77 mmHg (48–120), pérdida de sangre 3,7 L (0,8–16), duración 8,7 horas (3,5–23). La visión mejoró en el 38% de los pacientes; de los 14 pacientes sin percepción de luz inicial, 12 (85%) no mejoraron. Los datos se basan en notificaciones de casos antiguas. ${K8(1147)}</li>
    <li><b>Myers, 28 pacientes:</b> la presión sistólica mínima y el hematocrito no difieren de los controles. Aproximadamente el 40% de los pacientes no tiene riesgo de enfermedad vascular; las tasas de hipertensión y de tabaquismo son similares. Los controles no se eligieron al azar. ${K8(1147)}</li>
    <li><b>Rubin, fusión vertebral:</b> la edad, la transfusión y la obesidad se asocian al riesgo; el sexo femenino se asocia de forma inversa. El resultado depende de la exactitud de los códigos diagnósticos. ${K8(1147)}</li>
  </ul>

  <h3>Cirugía cardiaca</h3>
  <ul>
    <li><b>Shapira, 602 pacientes, CEC con flujo pulsátil (25 °C, oxigenador de membrana):</b> en los pacientes con NOIA, la CEC fue más larga (252 frente a 164 min), el hematocrito mínimo fue más bajo (18% frente a 21%) y el aumento de peso en las primeras 24 horas fue mayor (18% frente a 11%). También aumentó la necesidad de fármacos vasoactivos. La presión de perfusión se mantuvo por encima de 50 mmHg con fenilefrina, y no se hallaron diferencias entre los grupos en el flujo, la presión de perfusión, la presión de CO₂ ni los riesgos vasculares previos a la operación. Los síntomas se notificaron generalmente entre los días 1 y 3, justo después de la desconexión del respirador. ${K8('1147–1148')}</li>
    <li><b>Nuttall:</b> hemoglobina postoperatoria baja, enfermedad vascular grave, angiografía en las 48 horas previas a la CEC, CEC prolongada, eritrocitos y otros hemoderivados. Las presiones antes y después de la CEC no difieren. De los 17 pacientes, 9 presentaron afectación bilateral; 5 (29%) no tienen edema del disco (el estudio no distinguió NOIA de NOIP) y 5 (29%) tienen una relación excavación/disco &lt;0,3. ${K8(1148)}</li>
    <li><b>Rubin:</b> el riesgo aumenta con estenosis carotídea, ictus, retinopatía diabética o hipertensiva, degeneración macular, glaucoma y catarata. El sexo femenino y la diabetes tipo 2 sin complicaciones se asocian a un menor riesgo. Una enfermedad ocular previa puede ser una pista. ${K8(1148)}</li>
    <li><b>Kalyani:</b> no se encontró ningún factor de riesgo específico en los 11 casos de NOI. ${K8(1148)}</li>
  </ul>
</section>

<section class="wrap blk ders-sec" id="kl32c-pozisyon">
  <h2>Cabeza, presión intraocular y líquidos: el lado venoso</h2>
  <p class="intro">En la cirugía de columna en prono, la cabeza debe estar en posición neutra y al mismo nivel que el corazón o más alta. En el marco de Wilson, la cabeza puede quedar por debajo de la espalda. ${K8(1149)}</p>
  ${sekil('pozisyon', '¿Cómo llega la cabeza al nivel del corazón en un marco de Wilson?', `Vista lateral esquemática. ${K8(1149)}`)}
  <p>En el marco de Wilson, eleve la cabeza con una almohada o incline la mesa en Trendelenburg inverso. En la mesa de Jackson, la cabeza se mantiene al mismo nivel que la espalda. ${K8(1149)}</p>
  <h3>En prono la PIO aumenta, pero ¿explica eso la NOI?</h3>
  ${sekil('gib', 'Presión intraocular en decúbito prono bajo anestesia', `Las tres mediciones se dan como media ± desviación estándar. La posición del punto en supino sobre el eje del tiempo y las líneas de unión son esquemáticas. ${K8(1149)}`)}
  <p>Ninguno de los 20 pacientes de este estudio presentó pérdida visual. ${K8(1149)} Incluso con presión arterial normal, la presión de perfusión ocular puede descender. Aun así, el mayor aumento se produce cerca del despertar; la anestesia superficial pudo contribuir. Tampoco hay un grupo control en supino que permita separar el efecto de los líquidos. ${K8(1149)}</p>
  <ul>
    <li><b>No se ha demostrado que la presión sobre el ojo cause una NOI aislada.</b> En el mono, con una presión de perfusión superior a 40 cmH₂O, el flujo retiniano y prelaminar se afecta poco; por debajo, disminuye en proporción a la presión. Cuando la PIO aumenta mucho, estos flujos se detienen, mientras que el flujo retrolaminar aumenta. ${K8(1149)}</li>
    <li><b>Conclusión:</b> no se espera que un aumento de la PIO produzca una NOI aislada sin daño retiniano. ${K8(1149)} La NOI también se ha visto con el cabezal con clavos, que deja el ojo libre, y con el ojo afectado hacia arriba. ${K8(1149)}</li>
    <li><b>PIO y desenlace:</b> los estudios no han mostrado relación entre el cambio de la PIO y la visión. ${K8(1149)} Tampoco se ha hallado relación entre el edema periorbitario, la PIO y la NOI. ${K8(1149)}</li>
  </ul>
  <h3>Teoría de los líquidos: verosímil, no demostrada</h3>
  <p>La vena central de la retina sale por el interior del nervio; el exceso de líquido puede crear un síndrome compartimental interno en el nervio o comprimir los axones alrededor de la lámina cribosa. ${K8(1149)} En voluntarios, el decúbito prono aumentó el diámetro del nervio; la causa podría ser una hipertensión venosa. ${K8(1149)}</p>
  <ul>
    <li><b>A favor:</b> los pacientes del registro de la ASA recibieron una media de 9,7 L de cristaloide durante la operación. El aumento de peso en la cirugía cardiaca y la baja fracción de coloide en la de columna se asocian a la NOI. El coloide puede reducir el edema, pero todavía no se ha demostrado un edema así. ${K8(1149)}</li>
    <li><b>Ejemplos de administración masiva de líquidos:</b> de 13 pacientes con quemaduras de al menos el 25% de la superficie corporal, en los cuatro que recibieron más de 27 L de líquido en 48 horas la PIO superó los 30 mmHg; no se notificó el resultado visual. ${K8(1149)} La mayoría de los pacientes traumatizados acidóticos que reciben reposición masiva de sangre tienen síndrome compartimental abdominal. ${K8(1149)}</li>
    <li><b>Desconocido:</b> no se ha podido definir la cantidad perjudicial de líquido, su tipo ni el mecanismo. ${K8(1149)}</li>
  </ul>
</section>

<section class="wrap blk ders-sec" id="kl32c-akim">
  <h2>Hipotensión, anemia y vasopresores: el lado arterial</h2>
  <p class="intro">El flujo del nervio óptico se autorregula dentro de un amplio intervalo de presión, pero algunas personas sanas carecen de esta protección y no existe un método clínico para identificarlas de antemano. ${K8(1146)}</p>
  ${sekil('otoreg', '¿Hasta qué presión se conserva el flujo del nervio óptico?', `Los intervalos de la meseta proceden de mediciones; la pendiente fuera de la meseta es esquemática. ${K8('1146, 1150')}`)}
  <ul>
    <li><b>En animales:</b> en el mono y la oveja, la autorregulación es similar a la del cerebro. En el gato, con una PAM de 40 mmHg hasta más de 200 mmHg, el flujo prelaminar, laminar y postlaminar permaneció constante. En un pequeño grupo de monos ateroscleróticos la autorregulación es defectuosa; allí se midió el consumo de glucosa, no el flujo. ${K8(1146)}</li>
    <li><b>En humanos:</b> en 13 voluntarios sanos, el flujo del disco es constante con una presión de perfusión ocular de 56–80 mmHg. En otro estudio, cuando la PIO se elevó mucho, el flujo se conservó hasta una presión de perfusión de 22 mmHg. ${K8(1146)}</li>
    <li><b>Excepción:</b> en otro grupo, el flujo se conservó hasta que la presión ocular alcanzó 40 mmHg; pero en <b>dos de 10 voluntarios jóvenes sanos no hay autorregulación</b>. La velocidad del flujo en la arteria ciliar posterior también disminuye con una PIO muy alta. ${K8(1146)}</li>
    <li><b>Límite del método:</b> los estudios en humanos se centran en la porción anterior del nervio óptico. El láser Doppler también puede medir el flujo retiniano según la profundidad de penetración. El flujo retrolaminar aún no puede medirse en humanos. ${K8(1150)} Tampoco se puede determinar clínicamente la localización de las zonas limítrofes. ${K8('1149–1150')}</li>
  </ul>
  <h3>Hipotensión</h3>
  <p>Se ha culpado a la hipotensión en casos clínicos; en los estudios de casos y controles no se ha confirmado, salvo en uno. Patil comunica una OR mayor; allí la definición, el momento y el grado de la hipotensión son poco claros. ${K8(1148)} Se desconoce el umbral peligroso. En un paciente con autorregulación anormal, una caída de la presión puede producir isquemia de todos modos; cuando el cirujano pida hipotensión por el sangrado, discuta conjuntamente el beneficio y el riesgo. ${K8(1148)} La presión de perfusión adecuada durante la CEC es un tema aparte. ${K8(1148)}</p>
  <h3>Pérdida de sangre y hemodilución</h3>
  <ul>
    <li><b>Práctica:</b> según la guía de la ASA recogida en el libro, si la hemoglobina supera 8,0 g/dL, generalmente no es necesaria la transfusión; en la fusión vertebral es habitual la hemodilución isovolémica. ${K8(1148)} Este valor no es un umbral que prevenga la NOI. ${K8(1151)} Existe una guía similar para la cirugía cardiaca. Es discutible si esta práctica debería cambiar por la NOI. ${K8(1148)}</li>
    <li><b>Hemorragia incontrolada:</b> si no se mantiene el volumen, disminuye el aporte de O₂ al nervio óptico y pueden desarrollarse NOIA o NOIP. No se sabe qué concentración de hemoglobina resulta perjudicial ni cuánto tiempo debe mantenerse para causar daño. Si se mantiene el volumen, el argumento del daño es más débil. ${K8(1148)}</li>
    <li><b>Datos animales:</b> en el cerdo miniatura, al reducir el hematocrito un 30% se conservó el flujo del disco y la presión de O₂ en la superficie del vítreo aumentó un 15%. En el cerdo, con un hematocrito del 15% y una PAM de 50 mmHg, el flujo disminuyó de forma notable; no se examinaron la histología ni la función. ${K8('1148–1149')}</li>
    <li><b>Efecto combinado:</b> en la rata, la hemodilución junto con una inclinación excesiva con la cabeza hacia abajo alteró el potencial evocado visual, la actividad de las células ganglionares y la respuesta glial. En humanos, tenga cuidado al combinar ambas. ${K8(1149)}</li>
  </ul>
  <h3>Vasopresores</h3>
  <p>Hayreh sostiene que, en una hemorragia masiva, la liberación excesiva de vasoconstrictores reduce el flujo del nervio óptico. ${K8(1150)} Se ha notificado NOI con administración prolongada de adrenalina o con una CEC prolongada en cirugía a corazón abierto, con una infusión de fenilefrina en una fusión lumbar y en cuatro pacientes críticos que recibieron vasopresores–inotrópicos durante mucho tiempo. ${K8(1150)} Según el libro, el nervio óptico no tiene receptores α-adrenérgicos y la barrera hematoencefálica, probablemente excepto en la región prelaminar, impide la entrada de fármacos sistémicos. El papel de los vasopresores en la NOI es incierto. ${K8(1150)}</p>
</section>

<section class="wrap blk ders-sec" id="kl32c-asa">
  <h2>Recomendaciones de la ASA, planificación y primeros pasos ante una pérdida visual</h2>
  <p class="intro">El paciente de alto riesgo es aquel en quien se espera una operación larga, una pérdida de sangre importante o ambas. El riesgo es pequeño e impredecible. ${K8(1151)}</p>
  ${sekil('uyanma', 'Pérdida visual al despertar: ¿qué hacer?', `Este esquema muestra las causas posibles. Las ramas no constituyen criterios definitivos de diagnóstico ni de exclusión. ${K8('1141–1144, 1146, 1150–1151')}`)}
  <div class="tbl-wrap"><table class="tbl"><caption>Resumen de las recomendaciones de la ASA de 2012 para la cirugía de columna ${K8(1151)}</caption>
    <thead><tr><th scope="col">Epígrafe</th><th scope="col">Recomendación</th></tr></thead>
    <tbody>
      <tr><td>Preoperatorio</td><td>No hay ninguna característica definida del paciente que indique predisposición a la NOIP. No hay pruebas de que una exploración oftalmológica o neurooftalmológica identifique al paciente de riesgo. La decisión de informar al paciente que no se espera que sea de alto riesgo se toma caso por caso.</td></tr>
      <tr><td>Presión arterial</td><td>En el paciente de alto riesgo, monitorice la presión arterial de forma <b>continua</b>. La hipotensión controlada puede asociarse a pérdida visual; decida caso por caso.</td></tr>
      <tr><td>Líquidos</td><td>Considere monitorizar la presión venosa central. Ante una pérdida de sangre importante, use <b>coloide junto con</b> cristaloide.</td></tr>
      <tr><td>Anemia</td><td>En el paciente de alto riesgo en quien se espera una pérdida de sangre grave, mida la hemoglobina o el hematocrito de forma intermitente. No puede establecerse un umbral transfusional que elimine el riesgo.</td></tr>
      <tr><td>Vasopresor</td><td>No hay evidencia suficiente que oriente el uso de agonistas α-adrenérgicos.</td></tr>
      <tr><td>Posición</td><td>En el paciente de alto riesgo, si es posible, mantenga la cabeza a la altura del corazón o más alta. Para evitar la OACR, no presione directamente el ojo. No hay evidencia de que la presión sobre el ojo cause una NOIA o NOIP aislada; tampoco se acepta un mecanismo por el cual el edema facial conduzca a una NOI.</td></tr>
      <tr><td>Cirugía por etapas</td><td>En el paciente de alto riesgo, dividir la operación en fases puede reducir el riesgo; sopese este beneficio frente al coste y al riesgo de infección, tromboembolismo y lesión neurológica.</td></tr>
      <tr><td>Postoperatorio</td><td>En el paciente de alto riesgo, valore la visión <b>al despertar</b>. Ante la sospecha, solicite una interconsulta urgente a oftalmología. Los antiagregantes, los esteroides y los fármacos para reducir la PIO no tienen papel en el tratamiento de la NOI.</td></tr>
    </tbody></table></div>
  <div class="note plain"><b>Nota del Atlas.</b> El cuadro de 2012 del libro recomienda coloide junto con cristaloide ante una pérdida de sangre importante. ${K8(1151)} En la actualización de la ASA de 2019, para mantener el volumen pueden usarse cristaloide y coloide por separado o juntos, y solo se recurre a la hipotensión controlada en el paciente de alto riesgo si el anestesista y el cirujano la consideran imprescindible.</div>
  <p>El resumen de la ASA de 2006 contiene 7 puntos y el de 2012, 22. El grupo de 2012 concluyó que los datos nuevos no exigían grandes cambios y en 2019 se publicó una actualización más reciente. En la evaluación de 2006, ninguno de estos factores se asoció <b>por sí solo</b> a la PVP: pérdida de sangre, concentración de hemoglobina o volumen de cristaloides. ${K8('1150–1151')}</p>
  <h3>Plan quirúrgico y consentimiento</h3>
  <ul>
    <li><b>Duración:</b> en una fusión larga, el riesgo aumenta. La cirugía de revisión es más larga y sangra más. Sobre todo si se combinan un abordaje anterior y otro posterior, consulte con el cirujano la posibilidad de operar por etapas. ${K8(1148)}</li>
    <li><b>Coste de la cirugía por etapas:</b> varias operaciones; riesgo de infección, trombosis venosa profunda e inestabilidad espinal. ${K8(1150)}</li>
    <li><b>La fusión mínimamente invasiva</b> reduce la pérdida de sangre y la necesidad de líquidos; aun así, se ha notificado NOI. ${K8(1150)}</li>
    <li><b>Una conversación preoperatoria sistemática</b> con el cirujano permite anticipar la pérdida de sangre y otros riesgos. ${K8(1150)}</li>
    <li><b>Consentimiento:</b> en una encuesta de una institución, los pacientes querían conocer el riesgo de pérdida visual en la cirugía de columna. Hable de ello con el paciente de alto riesgo con antelación, no la mañana de la operación. ${K8(1150)}</li>
  </ul>
  <h3>Si se desarrolla una NOI</h3>
  <p>No existe un tratamiento eficaz; no se ha demostrado que ningún abordaje cambie el curso de la NOIP. ${K8(1150)} Como algunos pacientes mejoran espontáneamente, es difícil interpretar los éxitos aislados notificados. ${K8(1150)}</p>
  <ul>
    <li><b>Presión y hemoglobina:</b> si la NOI coincide con hipotensión marcada o anemia, puede ser apropiado corregirlas. En dos pacientes de Stevens la visión mejoró; en uno, la mejoría parcial retrocedió después. ${K8(1150)}</li>
    <li><b>Cabeza elevada:</b> puede ser útil si se sospecha un aumento de la presión venosa ocular; equilíbrelo con la reducción del aporte arterial. ${K8(1150)}</li>
    <li><b>Acetazolamida, manitol, furosemida:</b> en teoría reducen la PIO o el edema. No se ha demostrado que los fármacos hipotensores oculares y neuroprotectores mejoren el resultado. ${K8(1150)}</li>
    <li><b>Corticoides:</b> pueden reducir la hinchazón aguda de los axones; su beneficio no está demostrado y pueden aumentar el riesgo de infección de la herida. ${K8(1150)}</li>
    <li><b>O₂ hiperbárico:</b> solo se asocia a mejoría en unos pocos casos clínicos. ${K8(1150)}</li>
    <li><b>Excepción:</b> si la pérdida visual procede de un <b>síndrome compartimental ocular</b>, está indicada la descompresión urgente (cantotomía lateral). ${K8(1150)}</li>
  </ul>
</section>

<section class="wrap blk ders-sec" id="kl32c-gaz">
  <h2>Burbuja de gas tras la vitrectomía y N₂O</h2>
  <p class="intro">En un paciente con una burbuja de gas en el ojo, el N₂O agranda la burbuja, eleva la PIO y puede ocluir los vasos retinianos; no se usa ni siquiera semanas después. ${K8(1151)}</p>
  ${sekil('gaz', 'Crecimiento de una burbuja de SF₆ según el gas inhalado', `Los aumentos de volumen proceden del libro; la sección del ojo es esquemática. ${K8(1151)}`)}
  <ul>
    <li><b>Persistencia:</b> el gas perfluorocarbonado (C₃F₈) permanece dentro del ojo al menos <b>28 días</b>. Se ha notificado pérdida visual con N₂O administrado <b>41 días</b> después de la vitrectomía y el taponamiento con gas. ${K8(1151)}</li>
    <li><b>Precaución:</b> el paciente debe llevar una etiqueta de aviso que indique el gas en su ojo. No use N₂O en un paciente que se haya sometido recientemente a vitrectomía y taponamiento con gas. ${K8(1151)}</li>
  </ul>
  <p>Mecanismo y momento del SF₆: <a href="#/dersler/klinik/15a">Lección 15a</a>.</p>
</section>

<section class="wrap blk ders-sec" id="kl32c-p1">
  <h2>Part I · Práctica de MTF (preguntas múltiples de verdadero o falso)</h2>
  <p class="intro">Tres preguntas de verdadero–falso de cinco ítems sobre isquemia retiniana, neuropatía óptica isquémica, prevención y tratamiento.</p>
  <div data-viz="mtf" data-q="kl32c-1"></div>
  <div data-viz="mtf" data-q="kl32c-2"></div>
  <div data-viz="mtf" data-q="kl32c-3"></div>
</section>

<section class="wrap blk ders-sec" id="kl32c-p2">
  <h2>Part II · SOE 3 · Anestesia clínica</h2>
  <div class="card soe-soru">
    <h3>Pregunta de apertura</h3>
    <p>Tras una fusión lumbar prolongada en prono, con mucha pérdida de sangre, el paciente refiere al despertar una pérdida visual bilateral indolora. ¿Cómo la abordaría? ${K8('1146–1147')} ¿Qué planificaría antes y durante la operación para reducir el riesgo?</p>
  </div>
  <h3>Esquema de respuesta</h3>
  <ol class="iskelet">
    <li><b>Primero reconozco lo urgente.</b> Valoro la visión, la respuesta pupilar a la luz y la región periocular, y solicito una interconsulta urgente a oftalmología. En el síndrome compartimental ocular se necesita una descompresión urgente. ${K8('1142–1143, 1150–1151')}</li>
    <li><b>Pienso primero en la NOIP.</b> Esta posibilidad se refuerza si la respuesta pupilar está alterada y el disco es inicialmente normal. ${K8('1142, 1146')}</li>
    <li><b>Interpreto juntos los hallazgos del fondo de ojo y de la pupila.</b> Una pérdida unilateral, un edema periorbitario y una mácula rojo cereza sugieren OACR por presión; una respuesta pupilar normal y un fondo de ojo normal sugieren ceguera cortical; un disco edematoso y hemorrágico sugiere NOIA. ${K8('1142–1143, 1146')}</li>
    <li><b>Doy apoyo, sin prometer en exceso.</b> Corrijo la hipotensión marcada y la anemia. Si sospecho un aumento de la presión venosa ocular, considero elevar la cabeza cuidando la perfusión arterial. No existe tratamiento probado; señalo que la ASA indica que los esteroides, los antiagregantes y los fármacos para reducir la PIO no tienen papel en la NOI. ${K8('1150–1151')}</li>
    <li><b>Enumero los factores de riesgo.</b> Sexo masculino, obesidad, marco de Wilson, anestesia prolongada, gran pérdida de sangre y baja fracción de coloide en los líquidos. ${K8(1147)}</li>
    <li><b>Mi plan de prevención.</b> Consentimiento temprano, valoración con el cirujano de la cirugía por etapas, monitorización continua de la presión arterial, evitar la hipotensión innecesaria, medición intermitente de la hemoglobina, mantenimiento del volumen intravascular, cabeza a la altura del corazón o más alta. ${K8('1148–1151')}</li>
    <li><b>Protejo el ojo por separado.</b> La presión puede causar una OACR. Mis medidas: cabeza neutra, ojos en la abertura de la espuma, control aproximadamente cada 20 minutos, exploración de la visión al despertar. ${K8('1144, 1151')}</li>
  </ol>
  <div class="note"><b>Dibuje/Explique.</b> Dibuje la sección longitudinal del nervio óptico: delante, la retina y la lámina cribosa; detrás, los vasos piales y la duramadre. Muestre el recorrido de la arteria ciliar posterior corta hacia la región prelaminar y el de las ramas piales y de la arteria central de la retina hacia la región retrolaminar; marque la localización de la NOIA y la NOIP. ${K8('1145–1146')}</div>
  <div class="note plain"><b>Posibles preguntas adicionales.</b> (1) ¿Por qué la presión sobre el ojo sugiere más una OACR que una NOI aislada? ${K8(1149)} (2) El cirujano pide hipotensión para reducir la hemorragia; ¿qué le responde? ${K8(1148)} (3) ¿A qué concentración de hemoglobina previene la transfusión la NOI? ${K8('1148, 1151')} (4) ¿Cómo cambia el cuadro en la cirugía cardiaca? ${K8('1143, 1146–1148')} (5) ¿Administraría N₂O a un paciente que se sometió a una vitrectomía con taponamiento con gas hace tres semanas? ${K8(1151)}</div>
</section>

<section class="wrap blk ders-sec" id="kl32c-ozet">
  <h2>Resumen</h2>
  <ul class="ozet">
    <li>La PVP es poco habitual; se observa sobre todo en la cirugía cardiaca y de columna. Las causas principales son la NOI y la OAR. ${K8(1141)}</li>
    <li>La causa perioperatoria más frecuente de OACR es la presión sobre el ojo: unilateral, retina pálida, mácula rojo cereza. ${K8('1141–1142')}</li>
    <li>La NOIP es la NOI típica de la cirugía de columna: indolora, en su mayoría bilateral, con el disco inicialmente normal. En la NOIA, el disco está edematoso al principio y puede haber hemorragia. ${K8(1146)}</li>
    <li>En la ceguera cortical, el reflejo pupilar a la luz y el fondo de ojo son normales. ${K8(1142)}</li>
    <li>Riesgo en la fusión lumbar: varón, obesidad, marco de Wilson, larga duración, pérdida de sangre, baja fracción de coloide. ${K8(1147)}</li>
    <li>Cabeza a la altura del corazón o más alta y en posición neutra, ojo libre; control aproximadamente cada 20 minutos. ${K8('1144, 1149')}</li>
    <li>La NOI no tiene tratamiento eficaz; en el síndrome compartimental ocular se necesita una cantotomía lateral urgente. ${K8(1150)}</li>
    <li>No se usa N₂O en un paciente que ha recibido recientemente gas intraocular; se ha notificado pérdida visual incluso el día 41. ${K8(1151)}</li>
    <li>La posición final que se elija es la posición natural que el paciente pueda tolerar cómodamente durante la operación estando despierto y sin sedación. ${K8(1151)}</li>
  </ul>
  <div data-viz="tamam" data-modul="klinik" data-bolum="32c"></div>
  <nav class="ders-gec" aria-label="Entre lecciones">
    <a href="#/dersler/klinik/32b">← Posiciones sentada y robótica, lesión de nervios periféricos, lesiones por presión y mordedura, y NORA</a>
    <a href="#/dersler/klinik/33a">Siguiente: Porfirias, inmunodeficiencias primarias, mastocitosis, fibrosis quística y enfermedades del tejido conjuntivo →</a>
  </nav>
</section>
`
  };

  function soru(no, kok, kaynak, onermeler) {
    return { no, kok, kaynak, kagit: 'Paper B · Anestesia clínica', onermeler };
  }

  VERI.sorular['kl32c-1'] = soru(1, 'Sobre la oclusión perioperatoria de la arteria retiniana:', 'K8 C1 B34 · Isquemia retiniana', [
    { t: 'Que no se vea la mácula rojo cereza descarta una oclusión de la arteria central de la retina.', d: false, n: 'Falso. La mácula rojo cereza es el signo clásico, pero su ausencia no descarta una oclusión de la arteria retiniana. [[K8 C1 s. 1142]]' },
    { t: 'El mecanismo más frecuente de la oclusión perioperatoria de la arteria central de la retina es la presión externa sobre el ojo.', d: true, n: 'Verdadero. Una posición incorrecta puede elevar la presión intraocular lo suficiente como para detener el flujo de la arteria central de la retina. [[K8 C1 s. 1142]]' },
    { t: 'Se recomiendan gafas protectoras en un paciente en prono sobre un reposacabezas cuadrado de espuma.', d: false, n: 'Falso. No se recomiendan gafas en este reposacabezas; se ha notificado una oclusión unilateral de la arteria retiniana en un paciente con gafas. [[K8 C1 s. 1143–1144]]' },
    { t: 'En la cirugía de columna cervical en prono, la opción más segura para el ojo es el reposacabezas en herradura.', d: false, n: 'Falso. Como la cabeza puede deslizarse y comprimir el ojo, no debe usarse un reposacabezas en herradura en esta operación; el cabezal con clavos es el que evita el movimiento de forma más eficaz. [[K8 C1 s. 1144]]' },
    { t: 'La presión externa sobre el ojo reduce a la vez el flujo sanguíneo retiniano y el coroideo.', d: true, n: 'Verdadero. Como se afectan las dos circulaciones a la vez, el tiempo de tolerancia a la isquemia con presión puede ser más corto. [[K8 C1 s. 1142]]' }
  ]);

  VERI.sorular['kl32c-2'] = soru(2, 'Sobre la neuropatía óptica isquémica (NOI) perioperatoria:', 'K8 C1 B34 · Neuropatía óptica isquémica', [
    { t: 'La mayoría de los casos tras la cirugía de columna corresponden a la NOI posterior.', d: true, n: 'Verdadero. La NOI anterior, en cambio, es más frecuente tras la cirugía cardiaca. [[K8 C1 s. 1146]]' },
    { t: 'En la NOI posterior, el disco óptico está edematoso y con hemorragias cuando comienza la pérdida visual.', d: false, n: 'Falso. Al principio el disco parece normal; el edema y la hemorragia son hallazgos de la NOI anterior. [[K8 C1 s. 1142]] [[K8 C1 s. 1146]]' },
    { t: 'En la fusión lumbar se ha encontrado que el marco de Wilson es un factor de riesgo independiente de NOI.', d: true, n: 'Verdadero. En el análisis multivariante, la OR es 4,30 (2,13–8,75). [[K8 C1 s. 1147]]' },
    { t: 'En la fusión lumbar, cuanto mayor es la fracción de coloide en la reposición no sanguínea, mayor es la probabilidad de NOI.', d: false, n: 'Falso. La OR es de 0,67 por cada aumento del 5% en la proporción de coloides; la probabilidad aumenta cuando la fracción de coloide disminuye. [[K8 C1 s. 1147]] [[K8 C1 s. 1149]]' },
    { t: 'También puede desarrollarse una NOI en un paciente con la cabeza en un cabezal con clavos y sin presión sobre el ojo.', d: true, n: 'Verdadero. Se han notificado muchos casos de NOI sin presión ocular; entre ellos se incluyen pacientes con cabezal con clavos. [[K8 C1 s. 1149]]' }
  ]);

  VERI.sorular['kl32c-3'] = soru(3, 'Sobre la prevención y el manejo de la pérdida visual perioperatoria:', 'K8 C1 B34 · Recomendaciones de la ASA, tratamiento, gas intraocular', [
    { t: 'Según las recomendaciones de la ASA de 2012, los esteroides forman parte del tratamiento de la NOI.', d: false, n: 'Falso. Se indica que los antiagregantes, los esteroides y los fármacos que reducen la presión intraocular no tienen papel en el tratamiento de la NOI. [[K8 C1 s. 1151]]' },
    { t: 'En pacientes de alto riesgo sometidos a cirugía de columna, la cabeza debe mantenerse, si es posible, a la altura del corazón o más alta.', d: true, n: 'Verdadero. Esa es la recomendación de la ASA; en un marco de Wilson puede ser necesaria una almohada o el Trendelenburg inverso. [[K8 C1 s. 1149]] [[K8 C1 s. 1151]]' },
    { t: 'En la pérdida visual por síndrome compartimental ocular está indicada la cantotomía lateral urgente.', d: true, n: 'Verdadero. Esta es la situación que necesita descompresión urgente. [[K8 C1 s. 1150]]' },
    { t: 'Se ha notificado pérdida visual con N₂O administrado 41 días después de una vitrectomía con taponamiento con gas.', d: true, n: 'Verdadero. El gas perfluorocarbonado permanece al menos 28 días dentro del ojo; no se usa N₂O en un paciente que ha recibido gas recientemente. [[K8 C1 s. 1151]]' },
    { t: 'En la cirugía de columna, la visión del paciente de alto riesgo debe valorarse al despertar.', d: true, n: 'Verdadero. Ante la sospecha de pérdida visual se solicita una interconsulta urgente a oftalmología para estudiar la causa. [[K8 C1 s. 1151]]' }
  ]);
})();
