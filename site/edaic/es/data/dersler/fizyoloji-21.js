/* Fizyoloji Bölüm 21 · Solunum işi (K1 İngilizce baskı s. 88–92).
   Ders metni, sorular ve bileşen açıklamaları bu atlas için yazılmıştır; kitaptan metin, tablo ya da şekil kopyalanmaz.
   Her olgusal bilgi K1 sayfa işaretiyle İngilizce özgün sayfaya bağlıdır. Bileşen tarifleri: docs/tasarim/fiz21.md */
VERI.sorular = VERI.sorular || {};
VERI.sorular['fiz21-1'] = {
  no: 1, kok: 'Sobre el trabajo respiratorio y sus componentes:', kagit: 'Paper A · fisiología, Capítulo 21', kaynak: '[[K1 s. 88]]',
  onermeler: [
    { t: 'El gasto energético de la respiración tranquila a volumen corriente es aproximadamente el 10% de la tasa metabólica basal.', d: false, n: 'Falso. La respiración tranquila a volumen corriente es muy eficiente: la energía necesaria suele ser inferior al 2% de la tasa metabólica basal. En la enfermedad pulmonar esta proporción puede llegar al 30% de la TMB. [[K1 s. 88]]' },
    { t: 'El término «trabajo respiratorio» suele describir la velocidad a la que se realiza el trabajo; por eso en realidad es una potencia y se mide en vatios.', d: true, n: 'Verdadero. El término no designa por lo general el trabajo de una sola respiración, sino el trabajo realizado por unidad de tiempo; su nombre correcto es potencia respiratoria y su unidad es el vatio (J/s). [[K1 s. 88]]' },
    { t: 'En el pulmón normal, el trabajo resistivo constituye la mayor parte del trabajo respiratorio total.', d: false, n: 'Falso. En el pulmón normal la mayor parte del trabajo, alrededor del 65%, es trabajo elástico. [[K1 s. 88]]' },
    { t: 'Una parte del trabajo elástico se almacena como energía potencial y se utiliza en la espiración.', d: true, n: 'Verdadero. No todo el trabajo realizado contra las fuerzas elásticas se pierde como calor; una parte se almacena como energía potencial y produce la espiración. La energía del trabajo resistivo, en cambio, se disipa como calor (y sonido). [[K1 s. 88]]' },
    { t: 'La fibrosis pulmonar aumenta tanto el trabajo elástico como el trabajo resistivo contra la resistencia de los tejidos.', d: true, n: 'Verdadero. La fibrosis aumenta el trabajo elástico al reducir la distensibilidad del parénquima, y el trabajo resistivo contra la resistencia tisular al aumentar la cantidad de tejido intersticial. [[K1 s. 88]]' },
  ],
};
VERI.sorular['fiz21-2'] = {
  no: 2, kok: 'Sobre la resistencia de la vía aérea y el flujo de gas:', kagit: 'Paper A · fisiología, Capítulo 21', kaynak: '[[K1 s. 88–90]]',
  onermeler: [
    { t: 'El número de Reynolds disminuye al aumentar la densidad del gas.', d: false, n: 'Falso. Re = vρd/η; la densidad (ρ) está en el numerador de la fracción, no en el denominador: al aumentar la densidad, Re aumenta y crece la probabilidad de flujo turbulento. Esta es la razón del aumento de la turbulencia en el buceo profundo. [[K1 s. 89]]' },
    { t: 'La baja densidad del heliox reduce el número de Reynolds y disminuye el flujo turbulento en la obstrucción de la vía aérea superior.', d: true, n: 'Verdadero. El aumento de la velocidad del gas alrededor de la obstrucción provoca turbulencia; la baja densidad de la mezcla helio–O₂ reduce Re y la turbulencia. [[K1 s. 89]]' },
    { t: 'En el flujo laminar, si el radio de una vía aérea se reduce a la mitad, su resistencia aumenta 16 veces.', d: true, n: 'Verdadero. Según la ecuación de Hagen–Poiseuille, R = 8ηl/πr⁴; la resistencia es inversamente proporcional a la cuarta potencia del radio: (1/0,5)⁴ = 16. [[K1 s. 89]]' },
    { t: 'La mayor resistencia de la vía aérea se localiza en los bronquiolos terminales, que son los de menor radio.', d: false, n: 'Falso. Aunque cada bronquiolo terminal es estrecho, son muy numerosos y están en paralelo; su área de sección transversal total es muy grande. El principal lugar de resistencia está entre los bronquios lobares y los bronquios subsegmentarios. [[K1 s. 89]]' },
    { t: 'En la espiración forzada, la compresión dinámica de la vía aérea estrecha sobre todo los bronquios grandes con soporte cartilaginoso.', d: false, n: 'Falso. La presión intrapleural positiva comprime las vías aéreas sin soporte cartilaginoso, en especial los bronquiolos. En la EPOC, la destrucción del tejido elástico reduce la tracción radial, por lo que estos pacientes son especialmente propensos. [[K1 s. 89–90]]' },
  ],
};
VERI.sorular['fiz21-3'] = {
  no: 3, kok: 'Sobre el bucle presión–volumen, la enfermedad pulmonar y la anestesia:', kagit: 'Paper A · fisiología, Capítulo 21', kaynak: '[[K1 s. 90–91]]',
  onermeler: [
    { t: 'En el gráfico de inspiración, el área triangular X es el trabajo elástico y se almacena como energía potencial.', d: true, n: 'Verdadero. El triángulo X, delimitado por la diagonal discontinua, es el trabajo elástico y se almacena; el área restante Y es el trabajo resistivo, que se disipa como calor. [[K1 s. 90]]' },
    { t: 'En la enfermedad pulmonar restrictiva, el trabajo resistivo espiratorio supera la energía potencial almacenada y la espiración se vuelve activa.', d: false, n: 'Falso. En la enfermedad restrictiva lo que aumenta es el trabajo elástico; como la resistencia de la vía aérea no cambia, el trabajo resistivo es similar al normal y queda dentro del área de energía potencial. La espiración sigue siendo pasiva. [[K1 s. 90]]' },
    { t: 'En la enfermedad pulmonar obstructiva aumentan tanto el trabajo inspiratorio como el espiratorio y el bucle presión–volumen se ensancha.', d: true, n: 'Verdadero. Para vencer la mayor resistencia de la vía aérea debe aumentar el trabajo de ambas fases; en el gráfico, esto se traduce en un bucle más ancho. Si la resistencia es lo bastante alta, la curva espiratoria se abomba hacia la izquierda. [[K1 s. 90–91]]' },
    { t: 'La PEEP extrínseca reduce la resistencia al aumentar el volumen pulmonar y, por tracción radial, el radio de la vía aérea.', d: true, n: 'Verdadero. Es una de las tres vías que reducen la resistencia en anestesia; las otras son la broncodilatación inducida por los anestésicos volátiles y el uso de la ML en el paciente propenso al colapso faríngeo. [[K1 s. 91]]' },
    { t: 'Los anestésicos volátiles en alta concentración aumentan la densidad de la mezcla de gases y reducen algo su viscosidad; ambos efectos aumentan la turbulencia y la resistencia.', d: true, n: 'Verdadero. En Re = vρd/η la densidad está en el numerador y la viscosidad en el denominador: tanto el aumento de la densidad como la disminución de la viscosidad elevan Re; aumentan la turbulencia y la resistencia. El efecto broncodilatador de los volátiles lo compensa en parte. [[K1 s. 89, 91]]' },
  ],
};

const D21_NAV = [
  ['d21-tanim', 'Definición y componentes'], ['d21-turbulans', 'Turbulencia'], ['d21-yaricap', 'Radio'],
  ['d21-artiran', 'Factores que reducen el radio'], ['d21-grafik', 'Bucle presión–volumen'], ['d21-hastalik', 'Restrictiva y obstructiva'],
  ['d21-anestezi', 'Anestesia'], ['d21-p1', 'Part I'], ['d21-p2', 'Part II'], ['d21-ozet', 'Resumen'],
];

SAYFALAR['dersler/fizyoloji/21'] = {
  grup: 'dersler', eyebrow: 'Fisiología · Parte 2 · Fisiología respiratoria · Capítulo 21', baslik: 'Trabajo respiratorio',
  lede: '¿Contra qué trabajan los músculos respiratorios en cada respiración y adónde va la energía gastada? Este capítulo trata el trabajo elástico y el resistivo, la turbulencia y el radio que determinan la resistencia de la vía aérea, el lugar del trabajo en el bucle presión–volumen, la enfermedad restrictiva y obstructiva, y el efecto de la anestesia sobre la resistencia de la vía aérea. [[K1 s. 88–92]]',
  html: `
<nav class="wrap ders-nav" aria-label="En este capítulo">${D21_NAV.map(([id, ad], i) => `<button type="button" data-scroll="${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="d21-tanim">
  <h2>El trabajo respiratorio y sus dos componentes</h2>
  <p class="intro">El trabajo respiratorio es la energía que consumen los músculos respiratorios a lo largo del ciclo respiratorio; consta de trabajo elástico y trabajo resistivo. [[K1 s. 88]]</p>
  <div class="viz">
    <div class="viz-head"><h3>¿Adónde va la energía de los músculos?</h3></div>
    <div data-viz="f21_bilesen"></div>
    <p class="viz-cap" aria-live="polite">En el pulmón normal, aproximadamente el 65% del trabajo es elástico y una parte se almacena como energía potencial para la espiración; el trabajo resistivo se disipa como calor (y sonido). Toque una enfermedad: se resalta la fuerza que aumenta. [[K1 s. 88]]</p>
  </div>
  <div class="blk-body">
    <p>El trabajo de una sola respiración es presión × volumen. El «trabajo respiratorio» suele describir la velocidad a la que se realiza el trabajo; su nombre correcto es <b>potencia respiratoria</b> y se mide en vatios (J/s). La respiración tranquila a volumen corriente es eficiente: gasta menos del 2% de la tasa metabólica basal (TMB). En la enfermedad pulmonar esta proporción puede llegar al 30% de la TMB; pueden aparecer fatiga de los músculos respiratorios e insuficiencia respiratoria. [[K1 s. 88]]</p>
    <p>El <b>trabajo elástico</b> se realiza en la inspiración contra las fuerzas elásticas de la pared torácica (hacia fuera), del parénquima pulmonar (hacia dentro) y de la tensión superficial alveolar (hacia dentro). Hay una enfermedad que aumenta cada una: la obesidad se opone al retroceso de la pared torácica hacia fuera, la fibrosis pulmonar reduce la distensibilidad (compliancia) del parénquima y, en el síndrome de dificultad respiratoria del recién nacido, la insuficiencia de surfactante aumenta la tensión superficial alveolar. [[K1 s. 88]]</p>
    <p>El <b>trabajo resistivo</b> se realiza contra la fricción; como su energía se disipa como calor y sonido, se «pierde». La resistencia tisular es el roce de los tejidos entre sí cuando el pulmón se infla y se desinfla; constituye aproximadamente el 10% del trabajo resistivo y aumenta en situaciones que incrementan el tejido intersticial, como la fibrosis pulmonar. La otra es la resistencia de la vía aérea: las moléculas de gas se rozan entre sí y con las paredes de la vía aérea. [[K1 s. 88]]</p>
  </div>
  <div class="note plain" style="margin-top:12px"><b>Nota del Atlas.</b> El libro escribe la ecuación como Trabajo (J) = Presión (Pa) × Volumen (L); con estas unidades el resultado se expresa en milijulios, y para obtener julios hay que tomar la presión en kPa o el volumen en m³ (1 kPa × 1 L = 1 J). Con unidades clínicas, 1 cmH₂O × 1 L ≈ 0,098 J.</div>
</section>

<section class="wrap blk ders-sec" id="d21-turbulans">
  <h2>Resistencia de la vía aérea (1): turbulencia y número de Reynolds</h2>
  <p class="intro">Dos factores determinan la resistencia de la vía aérea, la turbulencia y el radio; el flujo turbulento ofrece mucha más resistencia que el laminar. [[K1 s. 88]]</p>
  <div class="viz">
    <div class="viz-head"><h3>Número de Reynolds: ¿laminar o turbulento?</h3></div>
    <div data-viz="f21_reynolds"></div>
    <p class="viz-cap" aria-live="polite">Cambie el gas, el flujo y el diámetro de la vía aérea: se calculan la velocidad media y el número de Reynolds, y las líneas de corriente del tubo se ven ordenadas o con remolinos según los umbrales del libro. Las situaciones predefinidas corresponden a los ejemplos del libro. [[K1 s. 88–89]]</p>
    <p class="viz-foot">La fórmula de Re y los umbrales 200/2000 proceden del libro [[K1 s. 89]]. Las densidades y viscosidades de los gases, los diámetros y los flujos son valores aproximados elegidos para el atlas (el modelo no incluye la ligera disminución de la viscosidad de la mezcla con desflurano); velocidad media = flujo / área de sección, por lo que con el mismo flujo, al aumentar el diámetro, la velocidad y Re disminuyen. La imagen del flujo es esquemática.</p>
  </div>
  <div class="card basic" role="img" aria-label="Número de Reynolds igual a velocidad por densidad por diámetro dividido por viscosidad" style="margin:14px 0">
    <span class="tag basic">Ecuación básica · número de Reynolds</span>
    <p style="margin-top:10px;font:700 clamp(18px,2.4vw,24px)/1.3 var(--f-mono)">Re = v · ρ · d / η</p>
    <p class="small" style="margin-top:6px">Predice el punto en que el flujo pasa de laminar a turbulento. v es la velocidad del flujo de gas, ρ la densidad del gas, d el diámetro de la vía aérea y η la viscosidad del gas. Con Re 2000, la probabilidad de que el flujo sea turbulento es del 80%; con Re 200, la probabilidad de que sea laminar es del 80%. [[K1 s. 89]]</p>
  </div>
  <div class="blk-body">
    <p>En la respiración normal a volumen corriente el flujo suele ser turbulento solo en la tráquea; con el flujo inspiratorio máximo puede volverse turbulento también en los bronquios grandes. Factores que aumentan la turbulencia: [[K1 s. 88–89]]</p>
    <ul>
      <li><b>FR alta:</b> el gas se acelera; en los bronquios grandes el flujo es turbulento durante una parte más larga del ciclo y la resistencia aumenta. [[K1 s. 88–89]]</li>
      <li><b>Vía aérea ancha:</b> la turbulencia es frecuente en las vías aéreas superiores grandes, como la tráquea; por eso sobre ellas se oye fisiológicamente el ruido respiratorio bronquial. La broncodilatación simpática permite una ventilación alveolar mayor, pero también aumenta el flujo turbulento. [[K1 s. 89]]</li>
      <li><b>Obstrucción de la vía aérea superior</b> (edema laríngeo, cuerpo extraño): el gas se acelera alrededor del estrechamiento. La baja densidad del heliox, una mezcla de helio–O₂, reduce Re; a veces se usa en el tratamiento. [[K1 s. 89]]</li>
      <li><b>Buceo profundo:</b> con la profundidad aumentan la presión barométrica y la densidad del aire; Re predice turbulencia con una velocidad de gas menor y, incluso en la respiración normal a volumen corriente, el flujo se vuelve turbulento en los bronquios. La mezcla He–O₂ de los buceadores facilita el flujo laminar y reduce el trabajo respiratorio. [[K1 s. 89]]</li>
    </ul>
  </div>
</section>

<section class="wrap blk ders-sec" id="d21-yaricap">
  <h2>Resistencia de la vía aérea (2): radio y lugar de la resistencia</h2>
  <p class="intro">Según la ecuación de Hagen–Poiseuille, la resistencia es inversamente proporcional a la cuarta potencia del radio; una pequeña reducción del radio aumenta mucho la resistencia. [[K1 s. 89]]</p>
  <div class="viz">
    <div class="viz-head"><h3>La cuarta potencia del radio: tubo, TET y ramas en paralelo</h3></div>
    <div data-viz="f21_yaricap"></div>
    <p class="viz-cap" aria-live="polite">Ajuste el radio con el control deslizante, elija un tamaño de tubo o cambie el número de ramas en paralelo: en el flujo laminar la resistencia se calcula con R = 8ηl/πr⁴ y se muestra cuántas veces cambia respecto al punto de partida. [[K1 s. 89]]</p>
    <p class="viz-foot">La longitud y la viscosidad son constantes y los valores son relativos [[K1 s. 89]]. En el modelo de ramas en paralelo, cada rama tiene la mitad del radio del tubo principal y la misma longitud (esquemático); en los tubos reales, las conexiones y la turbulencia aumentan aún más la resistencia.</p>
  </div>
  <div class="cols" style="margin:14px 0">
    <div class="card basic" role="img" aria-label="Delta P igual a 8 por flujo por viscosidad por longitud dividido por pi por radio a la cuarta potencia">
      <span class="tag basic">Hagen–Poiseuille</span>
      <p style="margin-top:10px;font:700 clamp(18px,2.4vw,23px)/1.3 var(--f-mono)">ΔP = 8 Q̇ η l / π r⁴</p>
      <p class="small" style="margin-top:6px">ΔP es la caída de presión a lo largo del tubo, Q̇ el flujo, η la viscosidad, l la longitud del tubo y r el radio. [[K1 s. 89]]</p>
    </div>
    <div class="card clin" role="img" aria-label="Delta P igual a flujo por resistencia; resistencia igual a 8 por viscosidad por longitud dividido por pi por radio a la cuarta potencia">
      <span class="tag clin">Ley de Darcy · resistencia</span>
      <p style="margin-top:10px;font:700 clamp(18px,2.4vw,23px)/1.3 var(--f-mono)">ΔP = Q̇ × R → R = 8 η l / π r⁴</p>
      <p class="small" style="margin-top:6px">Equivalente de la ley de Ohm: diferencia de potencial = intensidad de corriente × resistencia. [[K1 s. 89]]</p>
    </div>
  </div>
  <div class="blk-body">
    <p>Si se mira la ecuación por sí sola, cabría esperar la mayor resistencia en las vías más estrechas, los bronquiolos terminales. Sin embargo, los bronquiolos terminales son muy numerosos y están en paralelo; su área de sección transversal total es mucho mayor que la de las vías aéreas proximales. El lugar principal de la resistencia está <b>entre los bronquios lobares y los bronquios subsegmentarios</b>. [[K1 s. 89]]</p>
  </div>
  <div class="note plain" style="margin-top:12px"><b>Nota del Atlas.</b> En una frase, el libro escribe que la resistencia es «proporcional» a r⁴; como muestra su propia ecuación, la resistencia es inversamente proporcional a r⁴ (R ∝ 1/r⁴). Si el radio disminuye un 10%, la resistencia aumenta ≈50%; si se reduce a la mitad, aumenta 16 veces.</div>
</section>

<section class="wrap blk ders-sec" id="d21-artiran">
  <h2>Factores que reducen el radio: broncoconstricción, volumen pulmonar, compresión dinámica</h2>
  <p class="intro">Tres situaciones reducen el radio de la vía aérea y aumentan la resistencia: la broncoconstricción, el volumen pulmonar bajo y la compresión dinámica de la vía aérea. [[K1 s. 89–90]]</p>
  <div class="viz">
    <div class="viz-head"><h3>Tracción radial y compresión dinámica de la vía aérea</h3></div>
    <div data-viz="f21_cekim"></div>
    <p class="viz-cap" aria-live="polite">Elija una situación o ajuste el volumen pulmonar con el control deslizante y active o desactive la espiración forzada y la EPOC: cambian el radio de la vía aérea pequeña sin cartílago y su resistencia, mientras que el bronquio con soporte cartilaginoso permanece abierto. [[K1 s. 89–90]]</p>
    <p class="viz-foot">Modelo esquemático: el radio y la resistencia son relativos a la vía aérea pequeña sana en la CRF, y la resistencia se calcula con 1/r⁴ [[K1 s. 89]]; los coeficientes de volumen, tracción y compresión no son mediciones, sino elecciones del atlas.</p>
  </div>
  <div class="blk-body">
    <p>La <b>broncoconstricción</b> estrecha las vías aéreas pequeñas de forma fisiológica en la activación parasimpática y de forma patológica en el asma y la enfermedad pulmonar obstructiva crónica (EPOC). [[K1 s. 89]]</p>
    <p>El <b>volumen pulmonar</b> determina el radio mediante la tracción radial: en la inspiración el parénquima abre las vías aéreas; en la espiración el radio disminuye y la resistencia aumenta. Es una de las razones por las que los pacientes con asma y EPOC tienen más dificultad en la espiración que en la inspiración. [[K1 s. 89]]</p>
    <p><b>Compresión dinámica de la vía aérea:</b> en la espiración forzada, los músculos generan una presión intrapleural positiva y comprimen las vías aéreas sin soporte cartilaginoso, en especial los bronquiolos. En la EPOC, como se destruye el tejido elástico de soporte del parénquima, la tracción radial disminuye; estos pacientes son especialmente propensos a la compresión dinámica. [[K1 s. 89–90]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d21-grafik">
  <h2>El lugar del trabajo en el gráfico: bucle presión–volumen</h2>
  <p class="intro">Como trabajo = presión × volumen, el trabajo de una respiración es un área en el gráfico presión–volumen. [[K1 s. 90]]</p>
  <div class="viz">
    <div class="viz-head"><h3>El trabajo de una respiración: lea el bucle paso a paso</h3></div>
    <div data-viz="f21_halka"></div>
    <p class="viz-cap" aria-live="polite">Pulse Siguiente para recorrer un ciclo respiratorio a volumen corriente: primero la línea ideal, luego la inspiración y las áreas X e Y, después la espiración y el área Z. Las barras laterales muestran el destino de la energía de cada área. [[K1 s. 90]]</p>
    <p class="viz-foot">Dibujo esquemático inspirado en la Figura 21.1 del libro: presión intrapleural −5 cmH₂O en la CRF [[K1 s. 27]], VT 0,5 L, distensibilidad 0,2 L/cmH₂O [[K1 s. 82]]; la relación X:Y está ajustada a una proporción elástica del 65% [[K1 s. 88]]. La forma de la curva y los valores en mJ son del modelo (1 cmH₂O·L ≈ 0,098 J); como el eje horizontal es la presión intrapleural, no incluye la parte de la pared torácica.</p>
  </div>
  <div class="blk-body">
    <p>El bucle muestra histéresis: las curvas de inspiración y espiración siguen caminos distintos (Capítulo 20) y el área entre ellas es la energía gastada en resistencia que se pierde como calor. La diagonal discontinua es el pulmón ideal, sin resistencia; la desviación de la curva real respecto a ella indica la resistencia al inflado del pulmón. [[K1 s. 85, 90]]</p>
    <p>En la inspiración, el triángulo <b>X</b> es el trabajo elástico y se almacena como energía potencial; el área restante <b>Y</b> es el trabajo resistivo que se pierde como calor. En la espiración se utiliza la energía de X y el trabajo resistivo <b>Z</b> se cubre con ella: mientras Z permanezca dentro de X, la espiración es pasiva. Al final de la espiración, la energía potencial no utilizada se pierde como calor. [[K1 s. 90]]</p>
  </div>
</section>

<section class="wrap blk ders-sec" id="d21-hastalik">
  <h2>El bucle en la enfermedad restrictiva y obstructiva</h2>
  <p class="intro">La enfermedad restrictiva reduce la pendiente del bucle y aumenta el trabajo elástico; la enfermedad obstructiva ensancha el bucle y aumenta el trabajo resistivo. [[K1 s. 90–91]]</p>
  <div class="viz">
    <div class="viz-head"><h3>Distensibilidad y resistencia: modifique usted mismo el bucle</h3></div>
    <div data-viz="f21_hastalik"></div>
    <p class="viz-cap" aria-live="polite">Elija un tipo de paciente o ajuste la distensibilidad y la resistencia de la vía aérea con los controles deslizantes: el bucle se redibuja, se calculan las áreas X, Y, Z y, si procede, A, y se indica si la espiración es pasiva o activa. [[K1 s. 90–91]]</p>
    <p class="viz-foot">Modelo esquemático (inspirado en las Figuras 21.1 y 21.2), con los mismos valores básicos que el bucle anterior. Trabajo elástico X = VT² / 2C, áreas resistivas proporcionales al multiplicador de resistencia; los valores de las situaciones predefinidas, los mJ y la potencia (12 resp/min) son del modelo del atlas. Mientras Z permanezca dentro de X, la espiración se considera pasiva [[K1 s. 90]].</p>
  </div>
  <div class="cols" style="margin-top:14px">
    <div class="card"><span class="tag warn">Enfermedad pulmonar restrictiva</span>
      <p style="margin-top:8px">La distensibilidad pulmonar está reducida: para un VT de 500 mL se necesita una presión intrapleural de mayor magnitud (más negativa) y el trabajo elástico aumenta. Como la resistencia de la vía aérea no cambia, el trabajo resistivo es similar al normal y queda dentro del área de energía potencial: la espiración es pasiva. [[K1 s. 90]]</p>
    </div>
    <div class="card"><span class="tag crit">Enfermedad pulmonar obstructiva</span>
      <p style="margin-top:8px">La resistencia de la vía aérea está aumentada: el trabajo inspiratorio y el espiratorio aumentan y el bucle se ensancha. Si la resistencia es lo bastante alta, el trabajo espiratorio supera la energía almacenada y la curva espiratoria se abomba hacia la izquierda. Si además la distensibilidad está aumentada, como en la EPOC (se almacena poca energía porque la expansión requiere poco trabajo [[K1 s. 82]]), la espiración se vuelve activa; el área sombreada <b>A</b> es el trabajo de los músculos espiratorios. [[K1 s. 90–91]]</p>
    </div>
  </div>
</section>

<section class="wrap blk ders-sec" id="d21-anestezi">
  <h2>Importancia clínica: anestesia y resistencia de la vía aérea</h2>
  <p class="intro">La anestesia general aumenta inevitablemente la resistencia al flujo de gas; algunas causas reducen el radio y otras aumentan la turbulencia. [[K1 s. 91]]</p>
  <div class="tbl-wrap">
    <table class="tbl">
      <thead><tr><th>Factor</th><th>¿Qué ocurre?</th><th>Mecanismo</th></tr></thead>
      <tbody>
        <tr><td colspan="3" class="small muted"><b>Factores que aumentan la resistencia</b> [[K1 s. 91]]</td></tr>
        <tr><th>Volumen pulmonar bajo</th><td>Pérdida del tono de los músculos respiratorios, decúbito supino y pérdida de la PEEP fisiológica. [[K1 s. 91]]</td><td>Tracción radial ↓, radio ↓</td></tr>
        <tr><th>Resistencia faríngea</th><td>En algunos pacientes no intubados, la relajación de los músculos de la faringe produce una obstrucción parcial o total de la vía aérea superior. [[K1 s. 91]]</td><td>Se estrecha la vía aérea superior</td></tr>
        <tr><th>Dispositivos de la vía aérea</th><td>El TET es estrecho para caber en la tráquea. Como en los niños pequeños el trabajo respiratorio aumenta mucho, a menudo no se les permite respirar espontáneamente mientras están intubados; a los pacientes críticos se los intuba con el TET más ancho posible para que la resistencia sea baja en el destete del ventilador. [[K1 s. 91]]</td><td>Radio ↓ (1/r⁴)</td></tr>
        <tr><th>Circuitos de anestesia</th><td>Hacen que la resistencia pase de insignificante a considerable: el tubo corrugado, el codo y el flujo de gas alto producen turbulencia; el intercambiador de calor y humedad (HME) y la válvula APL aumentan aún más la resistencia. [[K1 s. 91]]</td><td>Turbulencia, resistencia añadida</td></tr>
        <tr><th>Flujo inspiratorio aumentado</th><td>Los dispositivos y los circuitos aumentan el espacio muerto mecánico; para mantener la V̇A aumentan la V̇E y el flujo inspiratorio. [[K1 s. 91]]</td><td>Turbulencia</td></tr>
        <tr><th>Anestésicos volátiles</th><td>Sobre todo en alta concentración, aumentan notablemente la densidad de la mezcla de gases y reducen algo su viscosidad. [[K1 s. 91]]</td><td>Re ↑ (ρ ↑, η ↓): turbulencia</td></tr>
        <tr><td colspan="3" class="small muted"><b>Factores que reducen la resistencia</b> [[K1 s. 91–92]]</td></tr>
        <tr><th>Broncodilatación</th><td>Todos los volátiles actuales son potentes broncodilatadores; compensan en parte el efecto de la anestesia sobre el volumen pulmonar y el de los volátiles sobre la densidad del gas. El halotano es especialmente potente por su efecto sobre el tono vagal. [[K1 s. 91]]</td><td>Radio de la vía aérea pequeña ↑</td></tr>
        <tr><th>PEEP extrínseca</th><td>Aumenta el volumen pulmonar. [[K1 s. 91]]</td><td>Tracción radial ↑, radio ↑</td></tr>
        <tr><th>Mascarilla laríngea (ML)</th><td>En el paciente propenso al colapso faríngeo, actúa como un stent que mantiene separadas las paredes de la faringe. [[K1 s. 91–92]]</td><td>Se abre la vía aérea superior</td></tr>
      </tbody>
    </table>
  </div>
  <p style="margin-top:14px">En el paciente que va a respirar espontáneamente bajo anestesia general, la resistencia de la vía aérea debe reducirse todo lo posible; las ML están diseñadas para ello y sus tubos son anchos. [[K1 s. 92]]</p>
  <div class="note plain" style="margin-top:12px"><b>Nota del Atlas.</b> El libro considera a todos los volátiles actuales potentes broncodilatadores; el desflurano, en cambio, irrita la vía aérea y, sobre todo en fumadores y en alta concentración, puede aumentar la resistencia en lugar de reducirla. En la vía aérea reactiva, el volátil preferido para la broncodilatación es el sevoflurano.</div>
</section>

<section class="wrap blk ders-sec" id="d21-p1">
  <h2>En Part I</h2>
  <p class="intro">Las preguntas MTF de este capítulo se centran sobre todo en cifras, el sentido de los cambios y clasificaciones: la proporción de la respiración tranquila en la TMB y la proporción elástica del 65%; las enfermedades que aumentan el trabajo elástico y el resistivo; cómo influye cada variable en el número de Reynolds; la relación inversa entre la resistencia y la cuarta potencia del radio y el lugar donde se genera la mayor resistencia; qué vías aéreas comprime la compresión dinámica; las áreas del bucle presión–volumen y sus diferencias en la enfermedad restrictiva y obstructiva; los factores de la anestesia que aumentan y reducen la resistencia. Las preguntas siguientes se han escrito para este atlas; la explicación de cada enunciado remite a su página del libro.</p>
  <div class="viz"><div data-viz="mtf" data-q="fiz21-1"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="fiz21-2"></div></div>
  <div class="viz"><div data-viz="mtf" data-q="fiz21-3"></div></div>
</section>

<section class="wrap blk ders-sec" id="d21-p2">
  <h2>En Part II (SOE 1)</h2>
  <div class="card soe-soru"><span class="tag basic">Pregunta de apertura · ejemplo</span><p style="margin-top:10px;font-size:18px"><b>«¿Qué es el trabajo respiratorio y de qué componentes consta? Muestre en el gráfico presión–volumen el trabajo de una respiración normal. ¿Cómo cambia el gráfico en la enfermedad obstructiva y restrictiva?»</b></p><p class="small muted" style="margin-top:6px">Pregunta escrita para este atlas, similar a la apertura de un SOE 1. Tiempo de preparación: 10 minutos.</p></div>
  <h3 style="margin:18px 0 10px">Esquema de respuesta</h3>
  <ol class="iskelet">
    <li><b>Definición.</b> Energía que consumen los músculos respiratorios a lo largo del ciclo respiratorio; para una sola respiración, trabajo = presión × volumen. El término suele describir el trabajo realizado por unidad de tiempo: en realidad es potencia (W). En la respiración tranquila, &lt;2% de la TMB; en la enfermedad pulmonar, hasta el 30%; el resultado puede ser fatiga muscular e insuficiencia respiratoria. [[K1 s. 88]]</li>
    <li><b>Dos componentes.</b> Trabajo elástico (≈65%): pared torácica, parénquima, tensión superficial; una parte se almacena como energía potencial (lo aumentan la obesidad, la fibrosis y el síndrome de dificultad respiratoria del recién nacido). Trabajo resistivo: fricción, calor y sonido; resistencia tisular (≈10%, la aumenta la fibrosis) y resistencia de la vía aérea. [[K1 s. 88]]</li>
    <li><b>¿Qué determina la resistencia de la vía aérea?</b> Turbulencia: Re = vρd/η, con Re 2000, la probabilidad de flujo turbulento es del 80%. Radio: Hagen–Poiseuille, R = 8ηl/πr⁴; la resistencia es proporcional a 1/r⁴. Por la disposición en paralelo, el lugar principal de la resistencia está entre los bronquios lobares y los subsegmentarios. [[K1 s. 88–89]]</li>
    <li><b>Factores que aumentan la resistencia.</b> Turbulencia: FR alta, vía aérea ancha, obstrucción de la vía aérea superior (el heliox reduce la turbulencia), buceo. Radio: broncoconstricción, volumen pulmonar bajo (tracción radial), compresión dinámica (EPOC). [[K1 s. 89–90]]</li>
    <li><b>Dibuje el gráfico.</b> Eje horizontal, presión intrapleural; eje vertical, volumen. La diagonal discontinua es el pulmón ideal; en la inspiración, el triángulo X es el trabajo elástico (se almacena) e Y el trabajo resistivo (calor). En la espiración, mientras Z permanezca dentro de X, la espiración es pasiva; la energía no utilizada se disipa en forma de calor. El área de histéresis entre las dos curvas es el trabajo resistivo que se disipa en forma de calor. [[K1 s. 90]]</li>
    <li><b>Cambio en la enfermedad.</b> Restrictiva: la pendiente disminuye, presión más negativa, el trabajo elástico aumenta, el resistivo igual, la espiración es pasiva. Obstructiva: el bucle se ensancha; si la resistencia es alta, la curva espiratoria se abomba hacia la izquierda; en la EPOC, como la distensibilidad también aumenta, la espiración se vuelve activa (área A). [[K1 s. 90–91]]</li>
    <li><b>Termine con la anestesia.</b> La anestesia general aumenta la resistencia: volumen pulmonar bajo, faringe, TET, circuito, flujo aumentado, densidad del gas. La reducen la broncodilatación de los volátiles, la PEEP extrínseca y la ML. En la respiración espontánea hay que minimizar la resistencia; en niños y en el destete del ventilador, TET ancho. [[K1 s. 91–92]]</li>
  </ol>
  <div class="cols" style="margin-top:16px">
    <div class="note"><b>Dibuje.</b> La guía recomienda empezar la respuesta con un diagrama [[S6 s. 11]]. Aquí lo más eficaz es dibujar dos gráficos de presión–volumen. El primero, la respiración normal: de la CRF al VT, la diagonal discontinua, a su derecha la curva de inspiración (Y), a su izquierda la curva de espiración (Z) y, arriba a la izquierda de la diagonal, el triángulo X. El segundo, en los mismos ejes, las curvas restrictiva (diagonal con menor pendiente, X mayor) y obstructiva (bucle ancho, curva espiratoria que desborda hacia la izquierda y área A).</div>
    <div class="note plain"><b>Posibles preguntas adicionales.</b> ¿Por qué el trabajo es presión × volumen y cuál es su unidad? ¿Cuáles son las variables del número de Reynolds y por qué sirve el heliox? ¿Cómo cambia la resistencia al reducir el radio del TET? ¿Por qué las vías aéreas más estrechas no producen la mayor resistencia? ¿Por qué el paciente asmático tiene más dificultad en la espiración? ¿Qué es la compresión dinámica de la vía aérea y por qué es marcada en la EPOC? ¿Por qué no se desea que los niños pequeños respiren espontáneamente mientras están intubados? ¿De qué maneras afectan los anestésicos volátiles a la resistencia de la vía aérea? Todas las respuestas están arriba. [[K1 s. 88–92]]</div>
  </div>
</section>

<section class="wrap blk ders-sec" id="d21-ozet">
  <h2>Resumen</h2>
  <ul class="ozet">
    <li>El trabajo respiratorio es la energía que consumen los músculos respiratorios a lo largo del ciclo respiratorio; trabajo = presión × volumen, pero el término suele describir la potencia (W). &lt;2% de la TMB en la respiración tranquila, hasta el 30% en la enfermedad. [[K1 s. 88]]</li>
    <li>Trabajo elástico (≈65%): pared torácica, parénquima, tensión superficial; una parte se almacena. Trabajo resistivo: resistencia tisular (≈10%) y de la vía aérea; se disipa como calor. [[K1 s. 88]]</li>
    <li>El flujo turbulento ofrece mucha más resistencia que el laminar; Re = vρd/η. En la respiración normal a volumen corriente la turbulencia suele estar solo en la tráquea. [[K1 s. 88–89]]</li>
    <li>En el flujo laminar, R = 8ηl/πr⁴: la resistencia es inversamente proporcional a la cuarta potencia del radio. El lugar principal de la resistencia está entre los bronquios lobares y los subsegmentarios. [[K1 s. 89]]</li>
    <li>Factores que aumentan la resistencia: FR alta, vía aérea ancha, obstrucción de la vía aérea superior (el heliox reduce la turbulencia), buceo; broncoconstricción, volumen pulmonar bajo, compresión dinámica de la vía aérea (EPOC). [[K1 s. 89–90]]</li>
    <li>En el gráfico presión–volumen, X es trabajo elástico y se almacena; Y y Z son trabajo resistivo; mientras Z permanezca dentro de X, la espiración es pasiva. [[K1 s. 90]]</li>
    <li>En la enfermedad restrictiva aumenta el trabajo elástico y la espiración sigue siendo pasiva; en la enfermedad obstructiva el bucle se ensancha y, en la EPOC, la espiración se vuelve activa (área A). [[K1 s. 90–91]]</li>
    <li>La anestesia general aumenta la resistencia (volumen pulmonar, faringe, TET, circuito, flujo, densidad); los volátiles, la PEEP extrínseca y la ML la reducen. [[K1 s. 91–92]]</li>
  </ul>
  <div data-viz="tamam" data-bolum="21"></div>
  <nav class="ders-gec" aria-label="Entre capítulos">
    <a href="#/dersler/fizyoloji/20">← Capítulo 20 · Distensibilidad pulmonar</a>
    <a href="#/dersler/fizyoloji/22">Siguiente: Capítulo 22 · Control de la ventilación →</a>
  </nav>
</section>`,
};
