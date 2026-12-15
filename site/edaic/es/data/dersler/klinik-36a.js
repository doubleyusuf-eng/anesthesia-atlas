VERI.sorular = VERI.sorular || {};
(function () {
  'use strict';

  const K8 = (s) => `[[K8 C2 s. ${s}]]`;
  const sekil = (id, baslik, alt = '') =>
    `<div class="viz"><div class="viz-head"><h3>${baslik}</h3></div><div data-viz="kl36a_${id}"></div><p class="viz-cap" aria-live="polite"></p>${alt ? `<p class="viz-foot">${alt}</p>` : ''}</div>`;
  const tablo = (baslik, bas, satir) =>
    `<div class="tbl-wrap"><table class="tbl"><caption>${baslik}</caption><thead><tr>${bas.map((b) => `<th scope="col">${b}</th>`).join('')}</tr></thead><tbody>${satir.map((r) => (r.length === 1 ? `<tr><th scope="colgroup" colspan="${bas.length}">${r[0]}</th></tr>` : `<tr>${r.map((h) => `<td>${h}</td>`).join('')}</tr>`)).join('')}</tbody></table></div>`;

  const NAV = [
    ['omurga', 'Columna y trayecto de la aguja'],
    ['kilif', 'Vaina, grasa, mielina'],
    ['agri', 'Dolor, ansiedad, circulación'],
    ['protein', 'AGP, ASH, eritrocito'],
    ['emilim', 'Absorción: Cmáx, Tmáx'],
    ['doz', 'Redosis e infusión'],
    ['karaciger', 'Distribución y CYP'],
    ['toksisite', 'Umbrales de toxicidad'],
    ['aditif', 'Aditivos'],
    ['endikasyon', 'Indicación y técnica'],
    ['p1', 'Part I'],
    ['p2', 'Part II'],
    ['ozet', 'Resumen']
  ];

  SAYFALAR['dersler/klinik/36a'] = {
    grup: 'dersler',
    eyebrow: 'Anestesia clínica · Capítulo 36 · Lección 36a · suplemento de Miller',
    baslik: 'Anatomía aplicada a la anestesia regional pediátrica, farmacocinética de los anestésicos locales (AGP, eritrocitos, CYP), aditivos e indicaciones',
    lede: `En el lactante la médula termina más abajo y el anestésico local penetra con más facilidad en el nervio, pero la proporción de fármaco libre en sangre es alta y la eliminación, lenta. La solución diluida produce un buen bloqueo; las redosis y las infusiones conllevan riesgo de acumulación. ${K8('808–813')}`,
    html: `
<nav class="wrap ders-nav" aria-label="En esta lección">${NAV.map(([id, ad], i) => `<button type="button" data-scroll="kl36a-${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="kl36a-omurga">
  <h2>Columna, médula espinal y trayecto de la aguja</h2>
  <p class="intro">En la descripción esquemática de K8, en el recién nacido el cono medular termina en L3 o L4 y la duramadre en S3 o S4. El nivel del adulto (cono en L1, saco dural en S2) solo se alcanza al final del primer año. ${K8(808)}</p>
  ${sekil('omurga', 'Del sacro del recién nacido a la columna del adulto', `Las proporciones son esquemáticas; los niveles de terminación son los ejemplos de K8. Los niveles individuales no pueden determinarse con este dibujo. ${K8('808–810')}`)}

  <p>Al inicio del desarrollo la médula ocupa por completo el canal raquídeo; después las vértebras crecen más deprisa que la médula. El recién nacido a término pesa 3–3,5 kg y mide 50 cm. En 10–15 años su peso se multiplica por más de 12 y su talla por más de 3. Los puntos de referencia también cambian de lugar de forma continua con el crecimiento. ${K8('808–809')}</p>

  ${tablo(`Característica anatómica, peligro y sus implicaciones para el uso de la aguja ${K8(810)}`, ['Característica', 'Consecuencia', 'Aplicación'], [
    ['La médula termina más abajo', 'Aumenta el riesgo de traumatismo directo de la médula', 'Evite en lo posible los abordajes epidurales por encima de L3'],
    ['El saco dural está más abajo', 'Puede puncionarse la duramadre por error', 'Compruebe si hay fuga de LCR en cualquier abordaje, incluido el caudal; prefiera entrar en el espacio epidural por niveles inferiores'],
    ['Las vértebras y los huesos son cartilaginosos', 'Ofrecen poca resistencia a la aguja afilada; en el centro de osificación puede haber traumatismo y contaminación bacteriana', 'Use una aguja corta de bisel corto en lugar de una fina y afilada; ante la resistencia no fuerce ni avance'],
    ['Las vértebras sacras no están fusionadas', 'Los espacios intervertebrales sacros permanecen abiertos', 'El abordaje epidural sacro intervertebral puede usarse durante toda la infancia'],
    ['Las curvaturas de la columna se desarrollan tarde', 'La lordosis cervical se forma a los 3–6 meses y la lumbar a los 8–9', 'Antes de los 6 meses la aguja epidural se mantiene en la misma dirección en todos los niveles; después la dirección cambia según las curvaturas'],
    ['El eje del cóccix cambia y el hiato sacro no crece', 'El hiato se hace relativamente más pequeño con la edad', 'Después de los 6–8 años cuesta más localizar el hiato y aumenta la tasa de fracaso del bloqueo caudal'],
    ['Las crestas ilíacas se osifican y crecen tarde', 'En el lactante la línea de Tuffier corta la columna en L5 o por debajo', 'La línea pasa por el espacio L5–S1 en lugar de L4–L5']
  ])}

  <p>Una lesión del cartílago puede alterar más adelante el desarrollo óseo y articular. Por eso, sobre todo en el lactante, hay que evitar el contacto con el hueso. Esa misma estructura cartilaginosa facilita el paso de los rayos X y de los ultrasonidos. ${K8(809)}</p>
  <p>Al nacer existe una sola curvatura de la columna. Las curvaturas posteriores tampoco son fijas durante gran parte de la infancia: se aplanan con una flexión forzada. Esta flexibilidad y la ausencia de osteofitos son una ventaja para el bloqueo. ${K8(809)}</p>
  <p>Las malformaciones congénitas, los trastornos genéticos o la parálisis cerebral por asfixia fetal y neonatal pueden requerir cirugía. El objetivo es mejorar la movilidad o facilitar la adaptación a una vida infantil normal. ${K8(809)}</p>
  <p>La comparación de niveles entre adulto y niño está en la <a href="#/dersler/klinik/22a">Lección 22a</a> y el bloqueo caudal básico, en la <a href="#/dersler/klinik/19c">Lección 19c</a>.</p>
  <div class="note plain"><b>Nota del Atlas.</b> La tabla del libro define la línea de Tuffier como la que une las espinas ilíacas anterosuperiores; en realidad une los puntos más altos de las crestas ilíacas. ${K8(810)}</div>
</section>

<section class="wrap blk ders-sec" id="kl36a-kilif">
  <h2>Vaina laxa, grasa fluida y mielina fina</h2>
  <p class="intro">En el lactante el anestésico local se extiende más lejos y penetra con mayor facilidad en la fibra nerviosa. Por eso el bloqueo se instaura rápido, se obtiene con solución diluida y dura menos. ${K8('809, 811')}</p>
  ${sekil('miyelin', 'El mismo fármaco, dos nervios distintos y el espacio epidural', `El número de partículas y la duración son esquemáticos; «al menos el doble» y 1,25 mL/kg proceden del libro. ${K8(809)}`)}

  <ul>
    <li><b>Mielina.</b> La mielinización comienza en el periodo fetal en los neurómeros cervicales, avanza en dirección cefálica y caudal y no se completa antes de los 12 años. La mielinización incompleta en el lactante es la causa principal de que no pueda caminar. ${K8(809)}</li>
    <li><b>Concentración.</b> Una solución diluida logra un bloqueo de la misma calidad que una solución al menos dos veces más concentrada en el adulto. ${K8(809)}</li>
    <li><b>Duración.</b> Es escasa la cantidad de fármaco retenida en la mielina y liberada desde ella; el flujo sanguíneo local y la absorción vascular son elevados. La duración del bloqueo se acorta. ${K8(809)}</li>
    <li><b>Vaina laxa.</b> Las fascias y las vainas perineurovasculares se adhieren de forma laxa a las estructuras profundas. La amplia difusión del fármaco permite un bloqueo de gran calidad, aunque a veces el fármaco llega de forma involuntaria a nervios y espacios lejanos. ${K8(809)}</li>
    <li><b>Grasa epidural.</b> Es muy fluida hasta los 6–7 años. El fármaco se extiende más en sentido longitudinal y circunferencial y además se filtra de forma continua a lo largo de las vainas de las raíces. ${K8('809, 811')}</li>
  </ul>
  <p>Debido a esta fuga, el volumen necesario varía según el tipo de bloqueo: el bloqueo epidural requiere un volumen relativamente grande (hasta 1,25 mL/kg), mientras que para el bloqueo periférico basta un volumen menor. ${K8('809–810')} Con la anestesia caudal se puede obtener un excelente bloqueo hasta los 6–7 años. ${K8(810)}</p>
  <p>La diana del fármaco es el canal de sodio dependiente de voltaje de la fibra nerviosa. Solo la molécula no ionizada atraviesa la membrana; la velocidad depende del número y del grosor de las vainas, que aumentan con la edad. ${K8(811)} Las propiedades químicas y el mecanismo de acción son los mismos en el niño (<a href="#/dersler/farmakoloji/11a">Farmacología 11a</a>); la diferencia esencial está en la farmacocinética. ${K8(811)}</p>
</section>

<section class="wrap blk ders-sec" id="kl36a-agri">
  <h2>Dolor, ansiedad y circulación</h2>
  <p class="intro">La respuesta del recién nacido al estímulo doloroso puede prolongarse. Las fibras C son plenamente funcionales desde el inicio de la vida fetal, mientras que las vías inhibidoras son inmaduras al nacer. ${K8(809)}</p>
  ${sekil('agri', 'Asta dorsal en las dos semanas siguientes al nacimiento', `La secuencia temporal procede del libro; la curva y los números son esquemáticos. ${K8(809)}`)}

  <p>El dolor somático tiene tres componentes: motivacional-direccional, sensorial-discriminativo y cognitivo-evaluativo. El primero lo transmiten las fibras C amielínicas (dolor «lento» o «verdadero»). Este dolor desencadena reflejos protectores como la reacción autonómica, la contracción muscular y la rigidez. ${K8(809)}</p>
  <p>La conexión entre la fibra C y la neurona del asta dorsal no madura antes de la segunda semana. Aun así, el estímulo produce una respuesta prolongada, probablemente porque la abundante producción de sustancia P despolariza en exceso las neuronas vecinas. Los receptores de sustancia P disminuyen en las 2 primeras semanas, el control inhibidor se desarrolla y la reacción exagerada se apaga. ${K8(809)}</p>
  <ul>
    <li>Los procedimientos dolorosos del periodo neonatal modifican la respuesta dolorosa posterior. El efecto depende del nivel de desarrollo del lactante y de su experiencia dolorosa acumulada. ${K8(809)}</li>
    <li>Ante un procedimiento nocivo, la respuesta conductual es exagerada en el recién nacido a término y está inhibida en el prematuro. ${K8(809)}</li>
    <li>Si se administra un anestésico local o un opioide antes del procedimiento, los signos de dolor disminuyen y los cambios de conducta a largo plazo son menores. ${K8(809)}</li>
    <li>El niño no puede expresar por completo su malestar. La intensidad del dolor y el efecto del tratamiento se vigilan con escalas fiables adaptadas a la edad. ${K8(809)}</li>
  </ul>

  <div class="cols">
    <div class="card">
      <h3>¿Cómo percibe el niño el bloqueo?</h3>
      <ul>
        <li>El entorno desconocido, la separación de los padres y el miedo a la aguja aumentan la ansiedad. Los menores de 10 años no han adquirido del todo la imagen corporal; no distinguen con claridad zonas cercanas como el brazo y el antebrazo. ${K8(815)}</li>
        <li>No comprenden la parestesia ni el bloqueo diferencial («el tacto no es dolor»). El nervio y el espacio se localizan con métodos que no requieren colaboración: pérdida de resistencia, neuroestimulación, ecografía. ${K8(815)}</li>
        <li>Para evitar el pánico y el movimiento brusco puede ser necesaria una sedación o una anestesia general ligera antes del bloqueo. ${K8(815)} En las técnicas peligrosas, la mayoría de los pacientes requiere sedación profunda o anestesia general. ${K8(810)}</li>
        <li>En registros prospectivos, realizar el bloqueo con el paciente despierto o dormido no empeoró los resultados. ${K8(815)}</li>
        <li>El periodo sin dolor eleva la moral del niño, de la familia y del personal de enfermería. Los cirujanos también valoran positivamente que el paciente esté despierto y tranquilo. El bloqueo motor o sensitivo esperado, aunque se haya explicado antes, puede asustar, sobre todo a los 3–5 años; un ambiente amistoso, la empatía y una explicación adicional reducen la ansiedad. ${K8(815)}</li>
      </ul>
    </div>
    <div class="card">
      <h3>Respuesta al estrés y hemodinámica</h3>
      <ul>
        <li>La cirugía provoca una respuesta neuroendocrina de estrés que altera el estado metabólico y la función inmunitaria. La anestesia epidural la reduce e incluso la suprime. ${K8(814)}</li>
        <li>El bloqueo central no afecta a la función del ventrículo izquierdo; hasta al menos los 8 años casi no hay efecto hemodinámico medible. ${K8(814)}</li>
        <li>Las causas son la inmadurez simpática, la escasa adaptación autonómica del corazón y el pequeño tamaño del lecho vascular de los miembros inferiores. ${K8(810)}</li>
        <li>La presión arterial media (PAM), el diámetro telediastólico del ventrículo izquierdo, la fracción de eyección y la velocidad de acortamiento de las fibras no cambian. En cambio, la velocidad del flujo Doppler pulmonar disminuye, probablemente porque aumenta la resistencia de la arteria pulmonar. ${K8(814)}</li>
        <li>En el niño no se recomienda la precarga con suero fisiológico. Incluso en el adolescente rara vez se necesitan fluidos o fármacos vasoactivos. ${K8(814)}</li>
      </ul>
    </div>
  </div>
</section>

<section class="wrap blk ders-sec" id="kl36a-protein">
  <h2>Unión en sangre: AGP, albúmina y eritrocito</h2>
  <p class="intro">La toxicidad depende del fármaco no unido. En el lactante las dos proteínas de unión son escasas, por lo que la fracción libre suele estar elevada. ${K8(811)} En la Tabla 76.2 el porcentaje de unión de la ropivacaína es igual en el lactante y en el adulto. ${K8(813)}</p>
  ${sekil('baglanma', '¿Quién retiene el fármaco en el capilar?', `El número de moléculas es esquemático; la AGP, la afinidad, el hematocrito y la proporción eritrocitaria proceden del libro. ${K8(811)}`)}

  ${tablo(`Tres captadores ${K8(811)}`, ['Captador', 'Característica', 'En el recién nacido y el lactante'], [
    ['Glucoproteína ácida α₁ (AGP, orosomucoide)', 'Su afinidad es 5000–10 000 veces mayor que la de la ASH; es el principal protector', '0,2–0,3 g/L al nacer; no alcanza el nivel del adulto (0,7–1,0 g/L) antes de 1 año'],
    ['Albúmina sérica humana (ASH)', 'Afinidad baja; muchos fármacos compiten por los mismos sitios', 'Baja en los primeros meses, sobre todo en el prematuro y en el lactante en ayunas; su protección disminuye aún más en el posoperatorio'],
    ['Eritrocito', 'Retiene el 20–30% de la dosis total según el fármaco y el hematocrito; en general influye muy poco en la cinética', 'Trampa en el recién nacido, tampón débil en el lactante']
  ])}

  <div class="cols">
    <div class="card">
      <h3>Recién nacido: trampa eritrocitaria</h3>
      <p>El hematocrito puede superar el 70% y los eritrocitos son grandes (macrocitosis fisiológica). Al retener el fármaco, reducen la C<sub>máx</sub> tras una dosis única. La liberación secundaria, en cambio, prolonga la semivida de todos los anestésicos locales. ${K8(811)}</p>
    </div>
    <div class="card">
      <h3>Lactante: anemia fisiológica</h3>
      <p>El depósito eritrocitario disminuye. Cuando los sitios proteicos se saturan, es decir, al acercarse a niveles tóxicos, el efecto protector del eritrocito se reduce; esto solo vale tras una inyección única. ${K8(811)}</p>
    </div>
  </div>

  <p>La AGP aumenta con el estrés: puede elevarse sobre todo en el lactante con infección y en la cirugía urgente. El aumento del fármaco unido, al modificar la fracción libre de la ropivacaína, puede proteger de la toxicidad en una inyección única. ${K8(811)}</p>
  <p>Aun así, no se debe aumentar la dosis confiando en este incremento. En la insuficiencia hepática puede no producirse el aumento posoperatorio de AGP. El libro recomienda reducir de forma notable la dosis máxima de todas las aminoamidas en el lactante, aunque exista ese aumento. ${K8(811)}</p>
</section>

<section class="wrap blk ders-sec" id="kl36a-emilim">
  <h2>Absorción: ¿cuán alto es el pico y cuándo llega?</h2>
  <p class="intro">El anestésico local no ionizado atraviesa con facilidad la pared capilar del lugar de inyección. En el lactante el gasto cardiaco y el flujo sanguíneo local son 2–3 veces los del adulto; la absorción sistémica aumenta en consecuencia. Los fármacos vasoactivos como la adrenalina son bastante eficaces para frenar esta absorción. ${K8(811)}</p>
  ${sekil('emilim', 'Cuando el niño sale de la URPA, ¿ha pasado ya el pico?', `La forma y la altura de la curva son esquemáticas; los valores de T<sub>máx</sub> proceden del libro. ${K8(811)}`)}

  <ul>
    <li><b>Absorción epidural.</b> Se ha descrito una cinética similar en el niño y en el lactante. Cuanto menor es el paciente, más se difumina la forma bifásica de la curva y aumentan la C<sub>máx</sub> y la pendiente de descenso. ${K8(811)}</li>
    <li><b>Bupivacaína.</b> El T<sub>máx</sub> es de unos 30 minutos, con independencia de la edad. ${K8(811)} La tabla resumen del libro, en cambio, indica que el aumento del flujo sanguíneo regional acorta en general el T<sub>máx</sub> y la duración del bloqueo. ${K8(810)}</li>
    <li><b>La ropivacaína es la excepción.</b> Tras una epidural caudal o lumbar en el lactante, el T<sub>máx</sub> se alarga hasta 2 horas y la C<sub>máx</sub> aumenta. Pueden influir la inmadurez enzimática, la absorción lenta, el pequeño volumen de distribución y el propio efecto vasoconstrictor del fármaco. ${K8(811)}</li>
    <li><b>Levobupivacaína.</b> En menores de 2 años, tras una dosis caudal de 2 mg/kg, la C<sub>máx</sub> es de 0,41–2,42 µg/mL (0,91 ± 0,40); es mayor que con bupivacaína racémica a la misma dosis. En menores de 3 meses el T<sub>máx</sub> es de 50 minutos en lugar de 30 por la disminución del aclaramiento. ${K8(811)}</li>
  </ul>
  <p>En el lactante la cirugía es corta. Un niño que ha recibido ropivacaína puede haber salido no solo del quirófano, sino también de la unidad de recuperación postanestésica (URPA) antes de alcanzarse el pico. ${K8(811)}</p>

  <h3>Otros lugares de inyección</h3>
  <ul>
    <li><b>Mucosa.</b> En el lactante la absorción aumenta; la anestesia tópica de la mucosa se ha considerado contraindicada durante mucho tiempo. El libro ofrece como opciones, con las precauciones adecuadas, parches transmucosos especiales o lidocaína en aerosol diluida. La lidocaína tópica puede hacer más evidente la laringomalacia. ${K8(812)}</li>
    <li><b>Piel (EMLA).</b> El pico llega a las 4 horas y es bajo: incluso en menores de 6 meses, lidocaína &lt; 200 ng/mL y prilocaína &lt; 131 ng/mL. ${K8(812)} La farmacología de la mezcla está en <a href="#/dersler/farmakoloji/11b">Farmacología 11b</a>.</li>
    <li><b>Bloqueos de compartimento</b> (fascia ilíaca, umbilical, ilioinguinal, pudendo). Se observa la misma curva bifásica que en la epidural. La superficie de absorción es amplia: una solución concentrada, sobre todo ropivacaína al 0,5%, puede producir un pico potencialmente tóxico, mientras que una solución diluida deja niveles bastante bajos. ${K8(812)}</li>
    <li><b>Nervio periférico.</b> La absorción es bifásica. La C<sub>máx</sub> y el T<sub>máx</sub> varían según el fármaco, la adrenalina y la localización. Cuanto más distal es la inyección, más lenta es la absorción. ${K8(812)}</li>
  </ul>
</section>

<section class="wrap blk ders-sec" id="kl36a-doz">
  <h2>Redosis e infusión continua</h2>
  <p class="intro">En la redosis el objetivo es mantener la C<sub>máx</sub> en el rango de la primera inyección. Para ello se reduce la dosis epidural. ${K8(811)}</p>
  ${sekil('tekrar', 'Segunda y tercera inyección: ¿cuánto y cuándo?', `El llenado de la jeringa es la proporción respecto a la primera dosis. Las curvas de acumulación son esquemáticas y no muestran el momento del pico propio de cada fármaco. ${K8(812)}`)}

  ${tablo(`Dos opciones para la segunda inyección ${K8(812)}`, ['Segunda dosis', 'Lidocaína, mepivacaína, prilocaína', 'Bupivacaína, levobupivacaína, ropivacaína'], [
    ['Un tercio de la primera dosis', 'Como pronto, minuto 30', 'Como pronto, minuto 45'],
    ['La mitad de la primera dosis', 'En el minuto 60 (la cloroprocaína también pertenece a este grupo)', 'En el minuto 90']
  ])}
  <p>Para las inyecciones siguientes se deja el mismo intervalo. Las frases del libro «la mitad de la segunda dosis» y «un sexto de la primera dosis» solo coinciden en la opción de un tercio. En la opción de media dosis la tercera dosis no está definida. ${K8(812)}</p>

  ${sekil('infuzyon', '¿Se alcanza la meseta?', `Las curvas son esquemáticas. La velocidad se expresa respecto a la velocidad de referencia de cada fármaco. En el lactante la velocidad es el equivalente de bupivacaína. La curva discontinua muestra la acumulación, que en algunos lactantes puede durar hasta los 9 meses. ${K8(812)}`)}
  ${tablo(`Velocidad de infusión continua ${K8(812)}`, ['Paciente', 'Fármaco', 'Velocidad'], [
    ['Adolescente', 'Bupivacaína, levobupivacaína', 'Unos 0,3 mg/kg/h'],
    ['Adolescente', 'Ropivacaína', 'Unos 0,4 mg/kg/h'],
    ['Lactante mayor de 4 meses', 'Bupivacaína o equivalente', 'Como máximo 0,25 mg/kg/h'],
    ['Lactante menor de 4 meses', 'Bupivacaína o equivalente', 'Como máximo 0,2 mg/kg/h']
  ])}
  <p>El objetivo es el estado estacionario a las 24 horas del posoperatorio. En menores de 4 meses (a veces hasta los 9 meses) la bupivacaína racémica no alcanza la meseta ni a las 48 horas y puede producir toxicidad incluso con una velocidad «segura». En este grupo el libro prefiere levobupivacaína o ropivacaína. Para la ropivacaína describe una meseta a partir de las 24 horas. Para la levobupivacaína hay resultados contradictorios en la misma página. ${K8(812)}</p>
</section>

<section class="wrap blk ders-sec" id="kl36a-karaciger">
  <h2>Volumen de distribución, maduración de CYP y semivida</h2>
  <p class="intro">En el lactante el gran volumen de líquido extracelular reduce el pico tras una dosis única y el riesgo de toxicidad. En el mismo lactante, el bajo aclaramiento favorece la acumulación de las dosis repetidas. ${K8('812–813')}</p>
  ${sekil('cyp', '¿Qué enzima actúa en el hepatocito?', `Las actividades enzimáticas son cualitativas (baja, alta); no se leen como porcentaje. ${K8(813)}`)}

  <ul>
    <li><b>Bupivacaína.</b> En el adulto se metaboliza sobre todo por CYP3A4. En el lactante hay un déficit de esta enzima, pero la CYP3A7 fetal, muy activa, la sustituye con una eficacia casi igual. ${K8(813)}</li>
    <li><b>Ropivacaína y levobupivacaína.</b> Se metabolizan principalmente por CYP1A2 y, en menor medida, por CYP3A4. La CYP1A2 no es plenamente funcional antes del tercer año. ${K8(813)}</li>
    <li><b>La consecuencia clínica es limitada.</b> El aclaramiento disminuye y el T<sub>máx</sub> se retrasa; solo con ropivacaína la C<sub>máx</sub> aumenta, dentro de límites aceptables. Esto no impide su uso en el recién nacido ni en el lactante. ${K8(813)}</li>
    <li><b>Fases I y II.</b> En la fase I, el CYP450 oxida el enlace amida en el microsoma hepático. En la fase II se añade ácido glucurónico o un aminoácido; el producto, hidrosoluble y no tóxico, se elimina con facilidad. ${K8(813)}</li>
    <li><b>Madurez de la fase II.</b> La glucuronidación es inmadura hasta el tercer año. La sulfoconjugación es bastante eficaz incluso en los primeros meses. ${K8(813)}</li>
  </ul>

  ${tablo(`Cinética de las aminoamidas según la edad (Tabla 76.2, unidad de volumen según el texto) ${K8('812–813')}`, ['Fármaco, edad', 'Unión a proteínas (%)', 'Vd<sub>ss</sub> (L/kg)', 'Aclaramiento (mL/kg/min)', 't½β (h)'], [
    ['Lidocaína, recién nacido', '25', '1,4–4,9', '5–19', '2,9–3,3'],
    ['Lidocaína, adulto', '55–65', '0,2–1,0', '11–15', '1,0–2,2'],
    ['Mepivacaína, recién nacido', '36', '1,2–2,8', '1,6–3', '5,3–11,3'],
    ['Mepivacaína, adulto', '75–80', '0,6–1,5', '10–13', '1,7–6,9'],
    ['Bupivacaína, recién nacido', '50–70', '3,9 (±2,01)', '7,1 (±3,2)', '6,0–22,0'],
    ['Bupivacaína, adulto', '95', '0,8–1,6', '7–9', '1,2–2,9'],
    ['Levobupivacaína, lactante', '50–70', '2,7', '13,8', '4'],
    ['Levobupivacaína, adulto', '95', '0,7–1,4', '28–39', '1,27 ± 0,37'],
    ['Ropivacaína, lactante', '94', '2,4', '6,5', '3,9'],
    ['Ropivacaína, adulto', '94', '1,1 ± 0,25', '4–6', '1,15 ± 0,41']
  ])}
  <p><b>Al leer la tabla.</b> Con la fórmula aproximada del libro, la fila de levobupivacaína del adulto da como máximo 0,58 horas y la de ropivacaína, con un volumen medio, 2,12–3,18 horas. Estos valores no coinciden con las 1,27 y 1,15 horas de la tabla. ${K8(813)}</p>

  <p>En el cálculo de la semivida del libro, el volumen y el aclaramiento se convierten a la misma unidad de volumen (con mL/kg y mL/kg/min el resultado sale en minutos). <b>t½β = 0,693 × Vd<sub>ss</sub> ÷ aclaramiento</b>. Después de 1 año la t½β es igual a la del adulto; el gran Vd se compensa con el aclaramiento aumentado. En el niño el hígado supone el 4% del cuerpo (2% en el adulto) y su flujo sanguíneo es relativamente alto. ${K8(813)}</p>
  <p>Antes de 1 año, por el bajo aclaramiento, la semivida de todos los anestésicos locales se alarga. Bricker y colaboradores, en cambio, no hallaron una diferencia clara entre lactantes y adultos. ${K8(813)}</p>

  ${tablo(`Agua corporal (% del peso corporal) ${K8(813)}`, ['Compartimento', 'Prematuro', 'Recién nacido a término', 'Lactante', 'Niño', 'Adulto'], [
    ['Total', '80–85', '70–75', '65', '55–60', '50–55'],
    ['Intracelular', '20–25', '30–35', '35', '35–40', '40–45'],
    ['Extracelular', '55–60', '45', '30', '20–25', '20']
  ])}
  <p>Tras una dosis intravenosa, el Vd<sub>ss</sub> es de 1–2 L/kg en todas las aminoamidas. Por otras vías, sobre todo con las de acción prolongada, el efecto «flip-flop» aumenta mucho el volumen calculado. En el lactante las dosis repetidas se acumulan: la concentración plasmática y la semivida aumentan mientras el aclaramiento disminuye. ${K8(812)}</p>

  <div class="cols">
    <div class="card">
      <h3>Paso por pulmón e hígado</h3>
      <ul>
        <li>El pulmón retiene la aminoamida de la sangre venosa; reduce de forma transitoria el nivel que llega a las arterias coronarias y cerebrales. ${K8(812)}</li>
        <li><b>En el cortocircuito (shunt) de derecha a izquierda</b> se elude este filtro y incluso una dosis pequeña puede ser tóxica. Fármacos como el propranolol reducen de forma notable la extracción pulmonar. ${K8(812)}</li>
        <li>Los agentes de acción corta tienen una extracción hepática alta (0,65–0,75 con lidocaína) que depende sobre todo del flujo sanguíneo hepático. El efecto de los cambios de concentración plasmática es limitado. ${K8(812)}</li>
        <li>El aclaramiento de levobupivacaína aumenta tras una dosis única en los primeros meses. En infusión continua (incluso al 0,0625%) tiende a disminuir casi como con la bupivacaína racémica; no se forma meseta. ${K8(812)}</li>
      </ul>
      <p>El último punto contradice que el propio libro prefiera la levobupivacaína en infusión por alcanzar una meseta; los datos pediátricos son limitados. ${K8(812)}</p>
    </div>
    <div class="card">
      <h3>Ésteres y placenta</h3>
      <ul>
        <li>La actividad de la colinesterasa plasmática es baja al nacer y alcanza el nivel del adulto a más tardar al cumplir 1 año. No se espera una consecuencia clínica adversa de esta baja actividad. ${K8('812–813')}</li>
        <li>La colinesterasa plasmática hidroliza los aminoésteres. En el libro las velocidades de hidrólisis son 4,7 para la cloroprocaína, 1,1 para la procaína y 0,3 para la cocaína. La unidad impresa «mol/mL/h» es dudosa y no debe usarse en los cálculos. La procaína y la cloroprocaína también se degradan en parte por las colinesterasas hepáticas. ${K8('812–813')}</li>
        <li>La relación entre la concentración sanguínea de vena umbilical y arteria materna es de 0,85 con prilocaína, 0,73 con lidocaína y 0,32 con bupivacaína; la unión a proteínas influye en el paso. ${K8(812)}</li>
        <li>La D-bupivacaína atraviesa la placenta más que la L-bupivacaína; esta diferencia solo se observa con soluciones con adrenalina. ${K8(812)}</li>
        <li>Como la mayoría de los ésteres se hidroliza con rapidez, su paso no plantea problemas. La tetracaína y la cocaína, de degradación lenta, se usan por vía tópica (la tetracaína también se usa en anestesia raquídea); su absorción sistémica es lenta y sus niveles, bajos. ${K8(812)}</li>
      </ul>
    </div>
  </div>

</section>

<section class="wrap blk ders-sec" id="kl36a-toksisite">
  <h2>Toxicidad y concentración de fármaco libre</h2>
  <p class="intro">A igual concentración total, la menor unión a proteínas en el lactante se traduce en una concentración de fármaco libre mayor que en el adulto. Por ello puede aumentar el riesgo de toxicidad sistémica. ${K8(814)}</p>
  ${sekil('serbest', 'Del nivel total al nivel libre', `Cálculo: libre = total × (1 − fracción unida). Los porcentajes de unión proceden de la Tabla 76.2 y los umbrales, de datos de voluntarios adultos. ${K8('813–814')}`)}

  ${tablo(`Umbrales plasmáticos notificados (los niveles libres proceden de voluntarios adultos) ${K8('813–814')}`, ['Medición', 'Fármaco', 'Nivel'], [
    ['Total, síntomas neurológicos', 'Lidocaína, mepivacaína', '7–10 µg/mL'],
    ['Total, intraoperatorio', 'Bupivacaína', '1,5–2 µg/mL'],
    ['Total, posoperatorio', 'Bupivacaína', '2–2,5 µg/mL'],
    ['Libre', 'Bupivacaína', '0,3 µg/mL'],
    ['Libre', 'Levobupivacaína, ropivacaína', '0,6 µg/mL']
  ])}
  <p>El nivel total por sí solo no permite decidir: también se han notificado niveles de bupivacaína superiores a 4 µg/mL sin signos clínicos. ${K8(814)}</p>
  <p>En el lactante, la toxicidad cardiaca suele aparecer junto con la del sistema nervioso central y no antes. ${K8(814)} Calcule conjuntamente el volumen y la concentración de la dosis. El tratamiento de rescate lipídico ha reducido la incidencia de complicaciones graves. ${K8(808)} El tratamiento y las dosis máximas están en la <a href="#/dersler/klinik/36b">Lección 36b</a>.</p>
  <p>La respuesta del niño a los fármacos depende de la maduración de las enzimas, de las vías metabólicas alternativas y de la superficie corporal en crecimiento. La dosis por superficie corporal se calcula igual que en el adulto, pero calcular la superficie es difícil. En la práctica se usa el peso; el cálculo debe actualizarse a medida que el niño crece, y el error no es raro. ${K8(809)}</p>
</section>

<section class="wrap blk ders-sec" id="kl36a-aditif">
  <h2>Aditivos: ¿cuál, cuánto y a qué edad?</h2>
  <p class="intro">Al elegir un aditivo, valore estas preguntas. ¿Prolonga la analgesia? ¿Es adecuado para la edad? ¿Cuándo puede deprimir la respiración? ${K8(814)}</p>
  ${tablo(`Dosis de aditivos de la Tabla 76.4 de K8 ${K8(814)}`, ['Aditivo', 'Vía', 'Recomendada', 'Máxima'], [
    ['Morfina', 'Epidural', '30 µg/kg', '50 µg/kg'],
    ['Morfina', 'Intratecal', '10 µg/kg', '20 µg/kg'],
    ['Fentanilo', 'Epidural', '1–1,5 µg/kg', '2,5 µg/kg'],
    ['Sufentanilo', 'Epidural', '0,25–0,5 µg/kg', '0,75 µg/kg'],
    ['Clonidina', 'Epidural o a lo largo del nervio periférico', '1–1,5 µg/kg', '2 µg/kg'],
    ['Ketamina (sin conservantes, preferiblemente esketamina)', 'Epidural, a veces a lo largo del nervio periférico', '0,5 mg/kg', '1 mg/kg']
  ])}
  ${sekil('opioid', 'Morfina epidural: pico plasmático a los 10 minutos, efecto en el LCR', `La altura de la curva es esquemática; 10 minutos, 10 ng/mL y 12–24 horas proceden del libro. ${K8(814)}`)}

  <ul>
    <li><b>Morfina.</b> Tras una dosis epidural, el pico plasmático llega a los 10 minutos, pero es demasiado bajo para la analgesia. El nivel en LCR es muy alto; tarda 12–24 horas en descender por debajo del nivel mínimo eficaz (unos 10 ng/mL). ${K8(814)}</li>
    <li><b>Semivida.</b> La semivida de eliminación de los opioides neuroaxiales se alarga de forma notable en el recién nacido y el lactante. La semivida en LCR es similar a la plasmática. ${K8(814)}</li>
    <li><b>Fentanilo, sufentanilo.</b> Son liposolubles. Salvo que se repitan o se perfundan, no prolongan de forma notable la analgesia posoperatoria; sus efectos son sobre todo sistémicos. ${K8(814)}</li>
  </ul>
  ${tablo(`Dos tipos de depresión respiratoria ${K8(814)}`, ['Opioide', 'Evolución', 'Hallazgos notificados'], [
    ['Fentanilo, sufentanilo', 'Aguda', 'Apnea súbita'],
    ['Sobredosis de morfina epidural o intratecal', 'Tardía y progresiva', 'Prurito generalizado, sedación, bradipnea']
  ])}

  <div class="cols">
    <div class="card">
      <h3>Adrenalina</h3>
      <ul>
        <li>A una concentración de 5 mg/L (1/200 000), reduce la C<sub>máx</sub>, sobre todo por debajo de los 4 años, y prolonga el bloqueo. ${K8(814)}</li>
        <li>El niño pequeño es muy sensible a su efecto arritmógeno; en la dosis de prueba permite reconocer de forma precoz una inyección intravenosa accidental. ${K8(814)}</li>
        <li>El libro considera infundada la preocupación por la isquemia medular debida a la adrenalina neuroaxial. Aun así, muchos anestesistas recomiendan 2,5 mg/L (1/400 000) en el recién nacido y el lactante; este nivel reduce un 25% la velocidad de absorción de la bupivacaína caudal. ${K8(814)}</li>
      </ul>
    </div>
    <div class="card">
      <h3>Clonidina</h3>
      <ul>
        <li>Es un agonista α₂. Multiplica por 2 aproximadamente la duración del bloqueo sin alterar la hemodinámica y reduce la C<sub>máx</sub> del anestésico local. ${K8(814)}</li>
        <li>Una sedación ligera de 1–3 horas no impide el alta. A menudo reduce la necesidad de catéter y, con ello, la morbilidad y el coste. ${K8(814)}</li>
        <li><b>Evítela en los primeros 6 meses.</b> El aclaramiento del recién nacido es aproximadamente un tercio del del adulto; se ha notificado depresión respiratoria en el recién nacido y el lactante pequeño. ${K8(814)}</li>
      </ul>
    </div>
    <div class="card">
      <h3>Ketamina</h3>
      <ul>
        <li>Bloquea el receptor NMDA y comparte con el anestésico local el sitio de unión en el canal de sodio. ${K8(814)}</li>
        <li>A 0,25–0,5 mg/kg prolonga la analgesia durante horas sin efectos adversos graves. ${K8(814)}</li>
        <li>En EE. UU. no está aprobada para este uso. ${K8(814)}</li>
      </ul>
    </div>
  </div>
  <p>Se ha demostrado el efecto analgésico de los corticoides, la buprenorfina, la neostigmina, el tramadol y el midazolam. Sus efectos adversos impiden su uso en la mayoría de los pacientes. Su uso pediátrico no está aprobado en EE. UU. y plantea dudas éticas. ${K8(814)}</p>
</section>

<section class="wrap blk ders-sec" id="kl36a-endikasyon">
  <h2>Indicaciones y elección de la técnica</h2>
  <p class="intro">En el niño la indicación principal del bloqueo regional es la analgesia, y el bloqueo suele realizarse bajo anestesia general. Según los datos, hacerlo con el paciente dormido es seguro. ${K8(815)}</p>
  ${sekil('teknik', 'Toque el lugar del bloqueo: facilidad, beneficio–riesgo, ecografía', `Los grados son la valoración de la Tabla 76.5 del libro. ${K8(816)}`)}

  <h3>El bloqueo como anestesia propiamente dicha</h3>
  <p>Algunos niños y adolescentes piden operarse despiertos; si el bloqueo es suficiente, sobre todo en cirugía corta, no hay motivo para negarse. También puede considerarse cuando la anestesia general conlleva un riesgo grave: ${K8(815)}</p>
  <ul>
    <li>Urgencia sin respetar el ayuno: torsión testicular, hernia incarcerada. ${K8(815)}</li>
    <li>Reparación de hernia inguinal en un lactante nacido prematuro con edad posconcepcional menor de 60 semanas: riesgo de apnea posoperatoria grave. ${K8(815)}</li>
    <li>Insuficiencia respiratoria aguda o crónica grave; intervención urgente en un trastorno metabólico o endocrino grave. ${K8(815)}</li>
    <li>Trastorno neuromuscular, miastenia gravis, algunas porfirias. ${K8(815)}</li>
    <li>Inestabilidad cervical (riesgo de tetraplejía en la intubación): malformación de Chiari, acondroplasia, síndrome de Down. ${K8(815)}</li>
    <li>Intubación difícil prevista: deformidad facial, microstomía, hipoplasia mandibular, síndromes de Hurler y Hunter. ${K8(815)}</li>
    <li>Epidermólisis ampollosa: algunos bloqueos son una opción con menor morbilidad. ${K8(815)}</li>
  </ul>

  <h3>Analgesia y otros beneficios</h3>
  <ul>
    <li><b>Analgesia quirúrgica.</b> Ofrece la mejor relación riesgo-beneficio en cirugía ortopédica (incluida la escoliosis), torácica, urológica y abdominal alta y baja. ${K8(815)}</li>
    <li><b>Cirugía cardiaca.</b> Es controvertida. K8 recoge las recomendaciones de la ASRA que mencionan la heparinización 60 minutos después del bloqueo. Sin embargo, muchos anestesistas evitan el bloqueo neuroaxial en el niño que recibirá anticoagulantes. ${K8(815)}</li>
    <li><b>Dolor asociado a procedimientos.</b> Es predecible; suele prevenirse con anestesia tópica o infiltración. ${K8(815)}</li>
    <li><b>Catéter perineural.</b> La decisión depende de la duración esperada del dolor: cirugía ortopédica mayor, amputación de mano o pie, fisioterapia dolorosa durante días (artroscopia y reparación de rodilla). ${K8(815)}</li>
    <li><b>Traumatismo de miembro.</b> El bloqueo periférico permite curas y estabilización provisional de fracturas sin dificultar la vigilancia de un traumatismo craneal o de una alteración hemodinámica. Se toman medidas para no enmascarar el síndrome compartimental. ${K8(815)}</li>
    <li><b>Dolor no quirúrgico.</b> Herpes zóster, SIDA, lesión mucosa y cutánea, cáncer. ${K8(815)} En la drepanocitosis, la analgesia epidural puede ser útil durante una crisis vasooclusiva o un síndrome torácico localizado. ${K8(816)}</li>
    <li><b>Dolor crónico y paliación.</b> En el dolor de miembro fantasma y en el síndrome de dolor regional complejo, la epidural, el bloqueo del ganglio estrellado o un bloqueo periférico continuo facilitan la rehabilitación. ${K8(816)}</li>
    <li><b>Dolor refractario.</b> Se han tenido buenos resultados con el uso prolongado de un catéter perineural en la luxación crónica de cadera y con una epidural continua en la eritromelalgia. En el dolor oncológico, si los fármacos no bastan o los efectos adversos son muchos, se ha notificado casi cualquier técnica, incluidas la infusión intratecal y el bloqueo del plexo celíaco o del plexo braquial. ${K8(816)}</li>
    <li><b>Bloqueo simpático.</b> Preserva el flujo del miembro en un traumatismo grave. El bloqueo epidural continuo es eficaz en la enfermedad de Kawasaki, la inyección intraarterial accidental de fármacos anestésicos, el bloqueo peniano con adrenalina y la insuficiencia vascular por congelación grave. Se han utilizado los bloqueos axilar y del ganglio estrellado para tratar la insuficiencia vascular aguda del miembro superior. ${K8(816)}</li>
  </ul>

  <div class="note plain"><b>Nota del Atlas.</b> El dato de 60 minutos del libro no ofrece garantía para la circulación extracorpórea (CEC). Si se va a realizar una CEC con anticoagulación a dosis altas, no se recomienda la anestesia neuroaxial. ${K8(815)}</div>
  <div class="note plain"><b>Nota del Atlas.</b> El libro considera la fiebre que acompaña a la crisis drepanocítica ajena a la bacteriemia. La fiebre puede ser el único signo de infección y debe descartarse la bacteriemia. ${K8(816)}</div>

  <h3>¿Qué grado de idoneidad tiene cada técnica?</h3>
  ${tablo(`Facilidad y relación beneficio–riesgo (cuantos más signos +, mejor) ${K8(816)}`, ['Técnica', 'Facilidad', 'Beneficio–riesgo', 'Viabilidad ecográfica', 'Catéter'], [
    ['Central'],
    ['Raquídea', '+/++', '+++', 'Baja', 'No'],
    ['Caudal', '+++', '++++', 'Fácil', 'Raramente'],
    ['Epidural lumbar', '+++', '+++', 'Difícil', 'Sí'],
    ['Epidural torácica', '+++', '+++', 'Difícil', 'Sí'],
    ['Epidural sacra', '++', '++', 'Difícil', 'Sí'],
    ['Epidural cervical', 'Evitar', 'Muy baja', 'Evitar', 'Evitar'],
    ['Miembros'],
    ['Interescalénico', '++', '++', 'Baja', 'Raramente'],
    ['Paraescalénico', '+++', '++++', 'Baja', 'Sí'],
    ['Infraclavicular', '+++', '+++', 'Baja', 'Sí'],
    ['Axilar', '++++', '++++', 'Fácil', 'Raramente'],
    ['Compartimento del psoas', '+++', '++', 'Difícil', 'Raramente'],
    ['Femoral', '+++', '++++', 'Fácil', 'Sí'],
    ['Ciático proximal', '++/+++', '+++', 'Baja', 'Sí'],
    ['Ciático subglúteo', '+++', '++++', 'Fácil', 'Sí'],
    ['Ciático poplíteo', '+++', '++++', 'Fácil', 'Sí'],
    ['Distal', '++/+++', '+++', 'Ninguno', 'No (salvo el nervio tibial en el tobillo)'],
    ['Tronco'],
    ['Intercostal', '++', '+', 'Ninguno', 'Raramente'],
    ['Intrapleural', '++++', '0/+', 'Ninguno', 'Sí'],
    ['Paravertebral torácico', '++', '+', 'Difícil', 'Sí'],
    ['Vaina del recto', '++++', '+++', 'Fácil', 'No'],
    ['Ilioinguinal–iliohipogástrico', '++++', '+++', 'Fácil', 'Raramente'],
    ['Plano del músculo transverso del abdomen (TAP)', '++++', '+++', 'Fácil', 'Raramente'],
    ['Peniano', '++++', '++++', 'Baja', 'No'],
    ['Pudendo', '+++', '+++', 'Difícil', 'No'],
    ['Cara'],
    ['Trigeminal superficial', '++++', '++++', 'Baja', 'No'],
    ['Maxilar supracigomático', '+++', '+++', 'Baja', 'Raramente'],
    ['Mandibular', '+++', '+++', 'Difícil', 'No'],
    ['Otros'],
    ['Bier (regional intravenosa)', '++/+++', '+', 'Ninguno', 'No'],
    ['Infiltración de la herida', '++++', '+++', 'Ninguno', 'Sí'],
    ['Tópica', '++++', '++++ (piel)', 'Ninguno', 'No']
  ])}
  <p>La guía ecográfica ha sustituido en gran medida la localización con referencias anatómicas y neuroestimulación. Muestra el nervio, el espacio y la difusión del fármaco; puede aumentar la seguridad del bloqueo. En el bloqueo periférico puede reducir el número de punciones y la dosis de anestésico local y prolongar el bloqueo sensitivo. ${K8(808)}</p>
  <p>Los bloqueos periféricos y los catéteres son cada vez más frecuentes en el niño. Los catéteres favorecen la deambulación precoz, el tratamiento domiciliario y la rehabilitación. Las técnicas regionales también forman parte de los protocolos pediátricos de recuperación mejorada (ERAS) y se han adaptado incluso al recién nacido de bajo peso. Las amplias bases de datos de Europa y Norteamérica respaldan su amplia aceptación y la seguridad de los bloqueos periféricos. ${K8(808)}</p>
</section>

<section class="wrap blk ders-sec" id="kl36a-p1">
  <h2>Part I · Práctica de MTF (Multiple True–False)</h2>
  <p class="intro">Tres preguntas sobre anatomía, farmacocinética, aditivos e indicaciones; valore cada afirmación por separado.</p>
  <div data-viz="mtf" data-q="kl36a-1"></div>
  <div data-viz="mtf" data-q="kl36a-2"></div>
  <div data-viz="mtf" data-q="kl36a-3"></div>
</section>

<section class="wrap blk ders-sec" id="kl36a-p2">
  <h2>Part II · SOE 3 · Anestesia clínica</h2>
  <div class="card soe-soru">
    <h3>Pregunta inicial</h3>
    <p>Un lactante nacido en la semana 34, ahora de 14 semanas (edad posconcepcional de 48 semanas) y 4 kg de peso, va a someterse a una reparación de hernia inguinal. El cirujano propone un bloqueo caudal. Explique el lugar de la anestesia regional en este lactante, la anatomía, la farmacocinética del anestésico local y su elección de aditivo.</p>
  </div>
  <h3>Esquema de respuesta</h3>
  <ol class="iskelet">
    <li><b>Indicación.</b> Antiguo prematuro con edad posconcepcional &lt; 60 semanas: existe riesgo de apnea posoperatoria grave. La técnica regional se plantea como alternativa a la anestesia general. ${K8(815)}</li>
    <li><b>Anatomía.</b> Según K8, al nacer el cono está en L3 o L4 y el extremo del saco dural en S3 o S4. Estos niveles cambian con el crecimiento. Evito el abordaje epidural por encima de L3 y compruebo si hay fuga de LCR en el abordaje caudal. Uso una aguja corta de bisel corto y no fuerzo ante la resistencia. ${K8('808–810')}</li>
    <li><b>Característica del bloqueo.</b> Como la mielina es fina, basta una solución diluida; el inicio es rápido y la duración, corta. La grasa fluida y la fuga a lo largo de las raíces aumentan la necesidad de volumen epidural. ${K8('809–810')}</li>
    <li><b>Fármaco libre.</b> La AGP al nacer es de 0,2–0,3 g/L. En los primeros meses la AGP y la ASH están bajas y la fracción libre aumenta. Reduzco la dosis máxima de aminoamida. ${K8(811)}</li>
    <li><b>Pico y vigilancia.</b> Con bupivacaína el T<sub>máx</sub> es de unos 30 minutos y con ropivacaína, de hasta 2 horas. Al salir el niño de la URPA, es posible que aún no se haya superado el pico de concentración de ropivacaína. ${K8(811)}</li>
    <li><b>Acumulación.</b> El aclaramiento es bajo y la semivida, larga. Con bupivacaína, levobupivacaína o ropivacaína reduzco la segunda dosis epidural a un tercio (como pronto en el minuto 45) o a la mitad (minuto 90). Si se necesita infusión, no supero 0,2 mg/kg/h como equivalente de bupivacaína; prefiero levobupivacaína o ropivacaína. ${K8('812–813')}</li>
    <li><b>Aditivo.</b> Evito la clonidina en los primeros 6 meses. Puedo considerar la adrenalina a 1/400 000. Discuto el riesgo de depresión respiratoria con los opioides. ${K8(814)}</li>
  </ol>
  <div class="note"><b>Dibuje/Explique.</b> Dibuje dos cortes sagitales de la columna vertebral, uno junto al otro: en el recién nacido, cono en L3–L4 y duramadre en S3–S4; en el adulto, L1 y S2. Debajo coloque ejes de concentración-tiempo y marque los picos de bupivacaína (30 min) y de ropivacaína en el lactante (hasta 2 horas). ${K8('808, 811')}</div>
  <div class="note plain"><b>Posibles preguntas adicionales.</b> (1) ¿Cómo se metaboliza la bupivacaína pese a la deficiencia de CYP3A4? ${K8(813)} (2) ¿Cómo modifica el eritrocito la C<sub>máx</sub> y la semivida en el recién nacido? ${K8(811)} (3) ¿Por qué el cortocircuito derecha-izquierda aumenta el riesgo del anestésico local? ${K8(812)} (4) ¿Cómo se distingue la depresión respiratoria por fentanilo de la debida a morfina? ${K8(814)} (5) ¿Por qué no se hace precarga en el bloqueo central? ${K8(814)}</div>
</section>

<section class="wrap blk ders-sec" id="kl36a-ozet">
  <h2>Resumen</h2>
  <ul class="ozet">
    <li>Según K8, al nacer el cono está en L3–L4 y la duramadre en S3–S4; al cumplir 1 año, en L1 y S2. ${K8(808)}</li>
    <li>Mielina fina: fármaco diluido, inicio rápido, duración corta. Grasa fluida: buena difusión caudal hasta los 6–7 años y volumen epidural de hasta 1,25 mL/kg. ${K8('809–810')}</li>
    <li>La AGP es de 0,2–0,3 g/L al nacer y no alcanza el nivel del adulto antes de 1 año; aumenta el fármaco libre y se reduce la dosis de aminoamida. ${K8(811)}</li>
    <li>T<sub>máx</sub>: bupivacaína, unos 30 minutos; ropivacaína en el lactante, hasta 2 horas. ${K8(811)}</li>
    <li>La velocidad máxima de infusión, expresada en equivalentes de bupivacaína, es de 0,2 mg/kg/h en menores de 4 meses y de 0,25 mg/kg/h en lactantes mayores de esa edad. ${K8(812)}</li>
    <li>En el lactante, la CYP3A7 metaboliza la bupivacaína; la CYP1A2, necesaria para la ropivacaína y la levobupivacaína, no es plenamente funcional antes del tercer año. ${K8(813)}</li>
    <li>En voluntarios adultos el umbral de toxicidad del fármaco libre es de 0,3 µg/mL con bupivacaína y de 0,6 µg/mL con levobupivacaína y ropivacaína. ${K8(814)}</li>
    <li>Se evita la clonidina en los primeros 6 meses. La reparación de hernia en un antiguo prematuro con edad posconcepcional menor de 60 semanas es una indicación que debe considerarse para la anestesia regional. ${K8('814–815')}</li>
  </ul>
  <div data-viz="tamam" data-modul="klinik" data-bolum="36a"></div>
  <nav class="ders-gec" aria-label="Entre lecciones">
    <a href="#/dersler/klinik/35b">← Ecocardiografía de urgencia (Rescue Echo), FoCUS perioperatorio y respuesta a fluidos</a>
    <a href="#/dersler/klinik/36b">Siguiente: Seguridad de la anestesia regional pediátrica, contraindicaciones, TSAL, equipo y dosis máximas, y principios de la ecografía →</a>
  </nav>
</section>`
  };

  function soru(no, kok, kaynak, onermeler) {
    return { no, kok, kaynak, kagit: 'Paper B · Anestesia clínica', onermeler: onermeler.map(([t, d, n]) => ({ t, d, n })) };
  }

  VERI.sorular['kl36a-1'] = soru(1, '¿Cuáles de las siguientes afirmaciones sobre las características anatómicas y del desarrollo que influyen en la anestesia regional del lactante son verdaderas?', 'K8 C2 B76 · Anatomía y desarrollo', [
    ['Según K8, en el recién nacido a término el cono medular termina en el nivel L1.', false, 'Falso. Al nacer está en L3 o L4; L1 es el nivel del adulto y se alcanza al final del primer año [[K8 C2 s. 808]].'],
    ['En el lactante la línea de Tuffier corta la columna a la altura de L5 o por debajo.', true, 'Verdadero. Las crestas ilíacas se osifican y crecen tarde; la línea pasa por el espacio L5–S1 en lugar de L4–L5 [[K8 C2 s. 810]].'],
    ['La mielinización se completa al final del primer año.', false, 'Falso. Comienza en el periodo fetal y no se completa antes de los 12 años [[K8 C2 s. 809]].'],
    ['Se recomienda realizar una precarga con suero fisiológico en los niños antes del bloqueo central.', false, 'Falso. Hasta al menos los 8 años casi no hay efecto hemodinámico; en el niño no se recomienda la precarga con suero fisiológico [[K8 C2 s. 814]].'],
    ['La identificación del hiato sacro se hace más difícil después de los 6–8 años.', true, 'Verdadero. El hiato se hace relativamente más pequeño con la edad y aumenta la tasa de fracaso del bloqueo caudal [[K8 C2 s. 810]].']
  ]);

  VERI.sorular['kl36a-2'] = soru(2, '¿Cuáles de las siguientes afirmaciones sobre la farmacocinética de los anestésicos locales en el recién nacido y el lactante son verdaderas?', 'K8 C2 B76 · Farmacocinética', [
    ['La concentración plasmática de glucoproteína ácida α₁ es de unos 0,2–0,3 g/L al nacer.', true, 'Verdadero. El nivel del adulto es de 0,7–1,0 g/L y no se alcanza antes de 1 año [[K8 C2 s. 811]].'],
    ['En el recién nacido, la retención del fármaco en los eritrocitos eleva la concentración pico tras una dosis única.', false, 'Falso. La retención reduce el pico; la liberación secundaria, en cambio, prolonga la semivida [[K8 C2 s. 811]].'],
    ['En el lactante, la ropivacaína caudal puede tardar hasta 2 horas en alcanzar la concentración plasmática pico.', true, 'Verdadero. La ropivacaína es la excepción; con bupivacaína el tiempo es de unos 30 minutos, con independencia de la edad [[K8 C2 s. 811]].'],
    ['La CYP3A7 fetal compensa en gran medida el déficit de CYP3A4 en el metabolismo de la bupivacaína en el lactante.', true, 'Verdadero. La CYP3A7 es muy activa y metaboliza la bupivacaína casi tan bien como la CYP3A4 [[K8 C2 s. 813]].'],
    ['En el lactante menor de cuatro meses, la infusión epidural de bupivacaína puede aumentarse hasta 0,4 mg/kg/h.', false, 'Falso. A esta edad el límite superior es de 0,2 mg/kg/h e incluso a esta velocidad puede aparecer toxicidad [[K8 C2 s. 812]].']
  ]);

  VERI.sorular['kl36a-3'] = soru(3, '¿Cuáles de las siguientes afirmaciones sobre los aditivos, la toxicidad y las indicaciones de la anestesia regional en niños son verdaderas?', 'K8 C2 B76 · Aditivos, toxicidad, indicaciones', [
    ['La clonidina, a la dosis adecuada, es un aditivo recomendado para el bloqueo caudal en un lactante de 3 meses.', false, 'Falso. En el recién nacido su aclaramiento es aproximadamente un tercio del del adulto y se ha notificado depresión respiratoria en el lactante pequeño; debe evitarse en los primeros 6 meses [[K8 C2 s. 814]].'],
    ['Según la Tabla 76.4 de K8, la dosis epidural recomendada de morfina es de 30 µg/kg y la dosis máxima, de 50 µg/kg.', true, 'Verdadero. Sus equivalentes intratecales son 10 y 20 µg/kg [[K8 C2 s. 814]].'],
    ['El umbral de toxicidad definido para la bupivacaína no unida es inferior al de la levobupivacaína.', true, 'Verdadero. En voluntarios adultos el umbral de toxicidad del fármaco libre es de 0,3 µg/mL con bupivacaína y de 0,6 µg/mL con levobupivacaína y ropivacaína [[K8 C2 s. 814]].'],
    ['En el niño con cortocircuito derecha-izquierda puede aparecer toxicidad sistémica incluso con una dosis pequeña de anestésico local.', true, 'Verdadero. Al eludirse la circulación pulmonar, la concentración arterial aumenta de forma notable [[K8 C2 s. 812]].'],
    ['El bloqueo epidural continuo se ha mostrado eficaz en la insuficiencia vascular por un bloqueo peniano con anestésico local con adrenalina.', true, 'Verdadero. La enfermedad de Kawasaki, la inyección intraarterial accidental y la congelación grave pertenecen al mismo grupo de indicaciones [[K8 C2 s. 816]].']
  ]);
})();
