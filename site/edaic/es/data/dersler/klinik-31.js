VERI.sorular = VERI.sorular || {};
(function () {
  'use strict';

  const K8 = (s) => `[[K8 C2 s. ${s}]]`;
  const sekil = (id, baslik, alt = '') =>
    `<div class="viz"><div class="viz-head"><h3>${baslik}</h3></div><div data-viz="kl31_${id}"></div><p class="viz-cap" aria-live="polite"></p>${alt ? `<p class="viz-foot">${alt}</p>` : ''}</div>`;

  const NAV = [
    ['sistem', 'Robot y quirófano'],
    ['co2', 'Insuflación de CO₂'],
    ['hazirlik', 'Antes del acoplamiento'],
    ['trend', 'Trendelenburg pronunciado'],
    ['uroloji', 'Urología y líquidos'],
    ['karin', 'Ginecología y cirugía general'],
    ['kbb', 'ORL y transoral'],
    ['kalp', 'Cirugía cardiaca robótica'],
    ['rats', 'RATS'],
    ['p1', 'Part I'],
    ['p2', 'Part II'],
    ['ozet', 'Resumen']
  ];

  SAYFALAR['dersler/klinik/31'] = {
    grup: 'dersler',
    eyebrow: 'Anestesia clínica · Capítulo 31 · Suplemento de Miller',
    baslik: 'Anestesia en cirugía robótica: seguridad del sistema, efectos fisiológicos y manejo en distintas especialidades',
    lede: `Una vez acoplado el robot, el acceso al paciente queda muy limitado. ${K8(682)} Antes de acoplarlo se preparan los accesos vasculares, se aísla el pulmón si es necesario, se coloca el acolchado y se planifica el bloqueo neuromuscular; después se manejan los efectos del CO₂ y de la posición. ${K8('682, 688–689')}`,
    html: `
<nav class="wrap ders-nav" aria-label="En esta lección">${NAV.map(([id, ad], i) => `<button type="button" data-scroll="kl31-${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="kl31-sistem">
  <h2>¿Qué hace el robot y dónde se sitúa en el quirófano?</h2>
  <p class="intro">El robot quirúrgico no actúa de forma autónoma. ${K8(676)} Son «manos auxiliares» mecánicas que el cirujano maneja desde la consola. ${K8(676)}</p>
  ${sekil('ameliyathane', 'Vista cenital de un quirófano robótico', `La disposición es esquemática; muestra una configuración de cirugía general. ${K8(678)}`)}
  <p>El sistema da Vinci tiene cuatro componentes: la consola del cirujano, los instrumentos EndoWrist, el carro óptico de visión y el carro del paciente con cuatro brazos móviles. ${K8(676)} El cirujano recibe una imagen tridimensional desde dos monitores de alta resolución. ${K8(677)} Los dedos manejan las articulaciones de los instrumentos; los pedales, el electrocauterio, la cámara y la desactivación de los instrumentos. ${K8(677)} El resto del equipo sigue el procedimiento en la pantalla del carro de visión. ${K8(677)} Para la formación y el trabajo conjunto suele haber una segunda consola. ${K8(677)}</p>
  ${sekil('bilek', 'Instrumento laparoscópico y EndoWrist: ¿en cuántas direcciones se mueve cada uno?', `Las formas de los instrumentos son esquemáticas. ${K8('679–681')}`)}
  <div class="tbl-wrap"><table class="tbl"><caption>Los siete grados de libertad del brazo robótico ${K8(681)}</caption>
    <thead><tr><th scope="col">Brazo mayor (3)</th><th scope="col">Muñeca (3)</th><th scope="col">Acción quirúrgica (1)</th></tr></thead>
    <tbody><tr><td>Adentro–afuera, arriba–abajo, de lado a lado</td><td>Guiñada (derecha–izquierda), cabeceo (arriba–abajo), giro–rotación</td><td>Prensión o corte</td></tr></tbody></table></div>
  <div class="cols">
    <div class="card"><h3>¿Por qué se prefiere?</h3><ul>
      <li>Menos manipulación de tejidos y menos adherencias, con probable recuperación más rápida. ${K8(677)}</li>
      <li>Menos complicaciones de la herida (infección, hernia incisional) y estancia más corta. ${K8(677)} En cambio, en la colecistectomía robótica de puerto único el riesgo de hernia incisional es mayor. ${K8(685)}</li>
      <li>Escalado del movimiento y reducción del temblor de la mano. ${K8(679)}</li>
      <li>La cirugía robótica resulta especialmente útil en órganos de difícil acceso que requieren microcirugía, o cuando convierte una intervención abierta en mínimamente invasiva. ${K8(679)}</li>
    </ul></div>
    <div class="card"><h3>Breve historia</h3><ul>
      <li>Década de 1980: robot teledirigido de la NASA; después, el Departamento de Defensa de EE. UU. estudió cómo operar a distancia. ${K8(676)}</li>
      <li>Principios de la década de 1990: primer robot médico que fresaba el hueso para la prótesis de cadera. ${K8(676)} A mediados de esa década: AESOP, que posicionaba el laparoscopio con órdenes de voz. ${K8(676)}</li>
      <li>1991: modelo en el que el cirujano se sienta separado del paciente. ${K8(676)} Los derechos de ZEUS pasaron al fabricante de da Vinci y se interrumpió su producción. ${K8(676)}</li>
      <li>Hasta 2018 se realizaron más de 3 millones de procedimientos con da Vinci. ${K8(676)}</li>
    </ul></div>
  </div>
  <h3>¿Puede un robot intubar?</h3>
  <p>El sistema de intubación Kepler (KIS) consta de una palanca de mando, un brazo robótico, un videolaringoscopio Pentax y un software. ${K8(680)} En el maniquí, el éxito al primer intento fue del 100% y el tiempo, de 40–60 segundos. ${K8(680)} En el modo semiautomático, que repite movimientos grabados antes, el éxito también fue del 100% y el tiempo, inferior a 45 segundos. ${K8(680)} Se logró la intubación al primer intento en 11 de los doce pacientes. ${K8(680)} Las intubaciones exitosas duraron unos 93 segundos. ${K8(680)} Un intento no pudo completarse porque el equipo se empañó. ${K8(680)} No está claro si se generalizará. ${K8(680)} Podría usarse en entornos donde es difícil llevar un anestesista, como las misiones al espacio profundo. ${K8(680)}</p>
  <p>Se prevén brazos más pequeños, flexibles y «similares a una serpiente», avances gracias a las técnicas de imagen y a la inteligencia artificial, y cirugía semiautónoma. ${K8(679)}</p>
</section>

<section class="wrap blk ders-sec" id="kl31-co2">
  <h2>Insuflación de CO₂: gas absorbido y presión creciente</h2>
  <p class="intro">En los procedimientos robóticos distintos de los de ORL suele insuflarse gas en la cavidad corporal para mejorar la visibilidad. ${K8('680–681')} Se prefiere el CO₂: se difunde rápido y se elimina con facilidad por la respiración, lo que reduce al mínimo el riesgo de embolia gaseosa. ${K8('680–681')}</p>
  ${sekil('co2', 'Del neumoperitoneo al pulmón, los vasos y el cerebro', `La escala de presión es un ejemplo. ${K8('681–682')} Los diámetros de los vasos, los flujos y los volúmenes pulmonares son esquemáticos. ${K8('681–682')}`)}
  <p>El cirujano procura mantener la presión intraabdominal por debajo de 20 cmH₂O. ${K8(681)} Así disminuye la estimulación vagal. ${K8(681)} En un paciente con tono vagal en reposo alto o con una respuesta vagal marcada a la insuflación, puede ser necesario administrar fármacos o reducir el neumoperitoneo. ${K8(681)} El CO₂ se absorbe por la red linfática y venosa. ${K8(681)} Como la concentración de CO₂ en sangre puede aumentar bruscamente, se incrementa la ventilación minuto para lograr la normocapnia. ${K8(681)}</p>
  <h3>¿Por qué se altera el equilibrio ventilación–perfusión?</h3>
  <p>La vasoconstricción pulmonar tiene dos orígenes: la hipercapnia y la acidosis causadas por el CO₂ absorbido, y la compresión física del pulmón. ${K8(681)} La capacidad residual funcional disminuye, aparece atelectasia por compresión y el Trendelenburg la acentúa. ${K8(681)} El resultado es un desajuste V/Q y un descenso de la oxigenación. ${K8('681–682')} La atelectasia, además, desencadena la vasoconstricción pulmonar hipóxica. ${K8(682)} Esta respuesta favorece el intercambio de gases al dirigir la sangre hacia las zonas mejor ventiladas. ${K8(682)} Se piensa que los sensores mitocondriales abren los canales de calcio dependientes de voltaje y elevan el calcio citosólico. ${K8(682)} Detalle: <a href="#/dersler/fizyoloji/23">circulación pulmonar</a>.</p>
  <p>La sonda nasogástrica u orogástrica vacía el estómago. ${K8(681)} Puede reducir la presión intraabdominal, pero no la elimina. ${K8(681)}</p>
  <h3>¿VCV o PCV?</h3>
  <p>La insuflación reduce la distensibilidad (compliancia), eleva la presión de la vía aérea y agrava la hipercapnia. ${K8(682)} Miller recomienda pasar de la ventilación controlada por volumen (VCV) a la controlada por presión (PCV). ${K8(682)} En el estudio aleatorizado de prostatectomía robótica, el beneficio se limitó a dos parámetros. ${K8(682)}</p>
  <div class="tbl-wrap"><table class="tbl"><caption>PCV en la prostatectomía radical robótica ${K8(682)}</caption>
    <thead><tr><th scope="col">Mejoró con PCV</th><th scope="col">Sin beneficio demostrado</th></tr></thead>
    <tbody><tr><td>Presión pico de la vía aérea más baja, distensibilidad más alta</td><td>Presión venosa central, presión arterial pulmonar media, presión de enclavamiento, índice cardiaco, PaO₂, presión media de la vía aérea, espacio muerto fisiológico, fracción de cortocircuito (shunt)</td></tr></tbody></table></div>
  <h3>Otros efectos de la hipercapnia</h3>
  <ul>
    <li><b>Cerebro.</b> Los vasos cerebrales se dilatan y la presión intracraneal (PIC) puede aumentar. ${K8(682)} El Trendelenburg pronunciado la aumenta aún más. ${K8(682)} Preste especial atención en el paciente con derivación ventriculoperitoneal. ${K8(682)}</li>
    <li><b>Conciencia.</b> Aumenta el efecto anestésico. ${K8(682)} Miller describe depresión de la conciencia cuando la PaCO₂ supera 80 mmHg en la hipercapnia aguda. ${K8(682)}</li>
    <li><b>Corazón.</b> Disminuye la contractilidad del miocito y puede aumentar la predisposición a arritmias. ${K8(682)}</li>
    <li><b>Equilibrio ácido–base.</b> El bicarbonato no puede amortiguar de forma eficaz la acidosis causada por el CO₂; aparece acidosis respiratoria. ${K8(682)}</li>
    <li><b>Aporte de oxígeno.</b> La curva de la oxihemoglobina se desplaza a la derecha, lo que facilita la cesión de O₂ a los tejidos y, según Miller, la isquemia puede ser más leve de lo esperado. ${K8(682)}</li>
  </ul>
  <div class="note plain"><b>Nota del Atlas.</b> El libro indica que el CO₂ desplaza a la derecha la curva de la oxihemoglobina por el efecto Haldane. ${K8(682)} Ese desplazamiento es el <b>efecto Bohr</b>; el efecto Haldane describe que la oxigenación reduce el transporte de CO₂ por la sangre (<a href="#/dersler/fizyoloji/09">transporte de CO₂</a>).</div>
  <h3>Si el gas va al lugar equivocado</h3>
  <div class="tbl-wrap"><table class="tbl"><caption>Complicaciones de la insuflación de CO₂ ${K8(681)}</caption>
    <thead><tr><th scope="col">Complicación</th><th scope="col">Frecuencia</th><th scope="col">Importancia</th></tr></thead>
    <tbody>
      <tr><td>Embolia gaseosa</td><td>Rara</td><td>Puede ser devastadora si se aloja en la circulación pulmonar. Si hay un defecto septal auricular o ventricular, puede pasar al cerebro.</td></tr>
      <tr><td>Atelectasia</td><td>Más frecuente</td><td>Menos devastadora; el efecto de la insuflación sobre el diafragma la agrava.</td></tr>
      <tr><td>Neumomediastino, enfisema subcutáneo</td><td>0,43–2,3%</td><td>Por lo general, sin consecuencias clínicas. La eliminación prolongada del CO₂ puede causar hipercapnia y acidosis posoperatorias.</td></tr>
      <tr><td>Neumotórax</td><td>0,03%</td><td>El gas pasa a la pleura por canales congénitos del diafragma.</td></tr>
    </tbody></table></div>
  <p><b>Factores que aumentan la fuga de gas:</b> mayor número y diámetro de los trocares, trocar flojo, colocación difícil, cirugía larga, flujo alto de gas y presión alta del gas. ${K8(681)} En la cirugía robótica, la visión externa y la retroalimentación táctil insuficientes también aumentan su frecuencia. ${K8(681)} El manejo respiratorio general de la laparoscopia está en la <a href="#/dersler/klinik/05c">Lección 05c</a>.</p>
</section>

<section class="wrap blk ders-sec" id="kl31-hazirlik">
  <h2>Tareas que deben terminarse antes del acoplamiento</h2>
  <p class="intro">Los brazos suelen fijarse a ambos lados del tronco y el robot se sitúa sobre el paciente. ${K8(682)} Canalizar después una nueva vía es muy difícil. ${K8(682)}</p>
  <div class="tbl-wrap"><table class="tbl"><caption>Orden de trabajo según el acoplamiento</caption>
    <thead><tr><th scope="col">Periodo</th><th scope="col">Qué hacer</th></tr></thead>
    <tbody>
      <tr><td>Tras la inducción, antes del acoplamiento</td><td>Al menos dos catéteres intravenosos; línea arterial si se considera. ${K8(682)} Una vía puede reservarse para fármacos y líquidos en bolo, y la otra para la infusión de vasoactivos y de bloqueantes neuromusculares. ${K8(682)}</td></tr>
      <tr><td></td><td>Un segundo manguito de presión no invasiva con conector y tubo listos; en la prostatectomía se coloca en el otro brazo. ${K8('682–683')}</td></tr>
      <tr><td></td><td>Acolchado de espuma y almohadillas de silicona para los nervios; acolchado adicional frente al brazo del robot para la cara, la cabeza y el cuello. ${K8(682)}</td></tr>
      <tr><td>Con el robot acoplado</td><td>Bloqueo neuromuscular ininterrumpido y monitorización continua del bloqueo. ${K8(682)} La mesa no se mueve de forma incompatible con los brazos del robot. ${K8(682)}</td></tr>
      <tr><td>Hasta el desacoplamiento del robot</td><td>Se mantiene el bloqueo. ${K8(686)} En la cirugía mitral se considera obligatorio que el paciente permanezca completamente paralizado. ${K8(686)}</td></tr>
    </tbody></table></div>
  ${sekil('masa', '¿Qué ocurre si mueve la mesa con el robot acoplado?', `El ángulo y la tensión son esquemáticos; el libro no da cifras. ${K8(682)}`)}
  <p>Un paciente que se mueve con anestesia o bloqueo insuficientes puede sufrir lesiones graves. ${K8(682)} Por eso muchos clínicos titulan el bloqueante neuromuscular en infusión. ${K8(682)}</p>
  <p>Como el cirujano no está junto al paciente, se pierde gran parte de la retroalimentación habitual. ${K8(682)} Hablar desde dentro de la consola también dificulta la comunicación del equipo. ${K8(682)} Miller señala que el riesgo de lesión iatrogénica es mucho mayor que en la cirugía no robótica. ${K8(682)}</p>
  <div class="note plain"><b>Nota del Atlas.</b> K8 no ofrece en este capítulo un protocolo de desacoplamiento de urgencia. En el ejemplo de ensayo que sigue, el reparto de tareas y la técnica de desacoplamiento se basan en el protocolo de urgencia del dispositivo y de la institución.</div>
  ${sekil('ayirma', 'Crisis y desacoplamiento de urgencia con el robot acoplado', 'Ejemplo esquemático de ensayo. La flecha indica la dirección en que el carro se aleja de la mesa en el dibujo cenital.')}
  <div class="note plain"><b>Nota del Atlas.</b> Lo que Miller dice sobre da Vinci y AESOP refleja la época en que se escribió el libro. ${K8(676)} Si los brazos del robot no se mueven con la mesa, no la mueva mientras estén acoplados. ${K8(682)}</div>
</section>

<section class="wrap blk ders-sec" id="kl31-trend">
  <h2>Trendelenburg pronunciado: ¿qué cambia de la cabeza a los pies?</h2>
  <p class="intro">En la cirugía pélvica el paciente se coloca en Trendelenburg pronunciado; en la cirugía de la pared abdominal suele bastar el decúbito supino. ${K8(682)}</p>
  ${sekil('trend', 'Paciente con la cabeza hacia abajo: puntos que proteger y efectos fisiológicos', `La inclinación y el indicador de presión intraocular son esquemáticos. ${K8('682–683')}`)}
  <ul>
    <li><b>Corazón.</b> La sangre se desplaza desde las piernas a la aurícula derecha y aumenta la precarga. ${K8(683)} Los resultados de los estudios sobre el índice cardiaco y el gasto son contradictorios. ${K8(683)} En el paciente sano, el gasto cardiaco no suele variar. ${K8(683)} El aumento se observa típicamente solo en el paciente euvolémico. ${K8(683)} La comorbilidad, la anestesia y los fármacos preoperatorios pueden modificar la respuesta. ${K8(683)}</li>
    <li><b>Ojo.</b> Cuanto más pronunciada es la inclinación y más larga la duración, más aumenta la presión intraocular. ${K8(683)} Una enfermedad ocular previa puede empeorar. ${K8(683)} Se han comunicado algunos casos de ceguera posoperatoria y pérdida del campo visual. ${K8(683)} Véanse <a href="#/dersler/klinik/15a">presión intraocular</a> y <a href="#/dersler/klinik/27c">PVP</a>.</li>
    <li><b>Riñón.</b> El neumoperitoneo reduce claramente la diuresis. ${K8(683)} No se ha demostrado que esta reducción deteriore la función renal con el tiempo, pero dificulta la decisión sobre los líquidos. ${K8(683)}</li>
    <li><b>Plexo braquial.</b> Fijar los brazos a los lados del tronco reduce el riesgo de hiperextensión y deja espacio al robot. ${K8(682)} Si el brazo está en abducción, evite especialmente la hiperextensión. ${K8(682)}</li>
    <li><b>Después.</b> La retención urinaria, la infección urinaria y el enfisema subcutáneo son más frecuentes tras la cirugía robótica en Trendelenburg pronunciado que tras la laparoscopia habitual. ${K8(683)}</li>
  </ul>
  <p>Fisiología de las demás posiciones quirúrgicas: <a href="#/dersler/klinik/32a">Lección 32a</a>.</p>
</section>

<section class="wrap blk ders-sec" id="kl31-uroloji">
  <h2>Urología: balance de líquidos en la prostatectomía robótica</h2>
  <p class="intro">La prostatectomía retropúbica asistida por robot (PRAR) es probablemente el procedimiento urológico robótico más frecuente. ${K8(683)} Su manejo básico está en la <a href="#/dersler/klinik/12b">Lección 12b</a>. Aquí se recogen las adiciones de Miller.</p>
  ${sekil('sivi', 'Poco líquido, mucho líquido: ¿qué tejido sufre?', `El deslizador es un modelo cualitativo; el libro no da valores en mL. ${K8(683)}`)}
  <ul>
    <li><b>Preparación.</b> Inducción intravenosa estándar e intubación traqueal. ${K8(683)} Canalice las dos vías antes de colocar al paciente en litotomía, ya que en esa posición se le envuelven los brazos. ${K8(683)} Como un trocar puede entrar en un vaso grande, envíe una muestra al banco de sangre. ${K8(683)}</li>
    <li><b>Estómago.</b> Muchos clínicos recomiendan la descompresión con sonda orogástrica. ${K8(683)} El contenido gástrico puede fluir al ojo por gravedad y dañarlo; un estómago vacío también puede reducir el riesgo de lesión por el trocar. ${K8(683)}</li>
    <li><b>Cara y ojo.</b> Utilice protección facial y ocular frente a los golpes. ${K8(683)}</li>
    <li><b>Cerebro.</b> Una PIC aumentada puede causar ictus o hemorragia en un paciente frágil. ${K8(683)}</li>
    <li><b>Pierna.</b> El riesgo de síndrome compartimental probablemente es inferior al 0,5%. ${K8(683)} La cirugía prolongada, la obesidad y la mala posición lo aumentan. ${K8(683)}</li>
  </ul>
  <p>La PRAR parece asociarse con menos transfusiones, una recuperación más rápida de la continencia y menos disfunción eréctil que la técnica abierta o laparoscópica. ${K8(683)} También parece más fácil de aprender que la técnica laparoscópica. ${K8(683)}</p>
  <div class="tbl-wrap"><table class="tbl"><caption>Otros procedimientos urológicos robóticos</caption>
    <thead><tr><th scope="col">Procedimiento</th><th scope="col">Qué hay que saber</th></tr></thead>
    <tbody>
      <tr><td>Cistectomía radical</td><td>Se realiza con robot desde 2003. ${K8(684)} Las dificultades son los desplazamientos de líquidos y las comorbilidades. ${K8(684)} Aproximadamente 1 de cada 4 pacientes reingresa, por lo general durante una semana. ${K8(684)} Con robot parece haber menos pérdida de sangre que con cirugía abierta, y la operación parece más larga. ${K8(684)} Miller no comunica diferencias en la estancia ni en el reingreso a las 2 semanas. ${K8(684)} Los datos son heterogéneos. ${K8(684)} Como en la PRAR, durante la insuflación de CO₂ y el Trendelenburg pronunciado se vigila el aumento de la presión intracraneal e intraocular. ${K8(684)}</td></tr>
      <tr><td>Nefrectomía radical</td><td>Miller describe el uso histórico de la nefrectomía radical en los tumores renales T1 y T2. ${K8(684)} El robot puede mejorar la visión y el movimiento de los instrumentos. ${K8(684)} En los metanálisis los resultados fueron similares. ${K8(684)} Frente a la laparoscopia, el abordaje robótico aumenta el coste y la duración. ${K8(684)} Hay pocas comparaciones prospectivas. ${K8(684)}</td></tr>
      <tr><td>RTUP robótica (década de 1980)</td><td>El Unimate Puma de seis ejes acortó el tiempo. ${K8(683)} Se absorbió menos líquido de irrigación y disminuyó el riesgo de síndrome de RTUP. ${K8(683)} Síndrome: <a href="#/dersler/klinik/12a">Lección 12a</a>.</td></tr>
    </tbody></table></div>
</section>

<section class="wrap blk ders-sec" id="kl31-karin">
  <h2>Ginecología y cirugía general: ¿qué aporta el robot?</h2>
  <p class="intro">Frente a la laparoscopia, los resultados suelen ser similares; el tiempo y el coste con frecuencia aumentan. ${K8('684–685')} La dificultad para el anestesista es la combinación del CO₂ con el Trendelenburg pronunciado. ${K8(684)}</p>
  ${sekil('obez', 'Cuando se suman neumoperitoneo, inclinación pronunciada y obesidad', `Las relaciones entre el IMC y la presión, el volumen y el movimiento del diafragma son esquemáticas. ${K8('681–682, 684')}`)}
  <p>Aplicar un Trendelenburg pronunciado a un paciente con obesidad mórbida puede ser muy difícil. ${K8(684)} Al añadirse el neumoperitoneo, los problemas de ventilación y circulación aumentan. ${K8(684)} Aun así, el paciente que de otro modo necesitaría cirugía abierta (IMC &gt; 40) puede beneficiarse del abordaje mínimamente invasivo. ${K8(684)} Dosis de fármacos y vía aérea: <a href="#/dersler/klinik/30b">Lección 30b</a>.</p>
  <div class="tbl-wrap"><table class="tbl"><caption>Comparación de la cirugía robótica según la especialidad</caption>
    <thead><tr><th scope="col">Procedimiento</th><th scope="col">Lo que recoge Miller</th></tr></thead>
    <tbody>
      <tr><td>Histerectomía</td><td>En la época que recoge Miller era la segunda operación más frecuente en EE. UU. ${K8(684)} La superioridad del robot sobre la laparoscopia es incierta. ${K8(684)} La recomendación del ACOG que recoge Miller es la vía <b>vaginal</b>, si es posible, en la enfermedad benigna. ${K8(684)}</td></tr>
      <tr><td>Cáncer de endometrio</td><td>Según la duración de la operación, la competencia puede mejorar tras unos 20–30 casos. ${K8(684)} En un metanálisis, la duración fue similar a la de la laparoscopia; la estancia, más corta; la pérdida de sangre, la conversión a laparotomía y las complicaciones, menores; y el coste, más alto. ${K8(684)} Otros datos indican una duración mayor. ${K8(684)}</td></tr>
      <tr><td>Otras neoplasias ginecológicas malignas</td><td>En las comparaciones retrospectivas que recoge Miller, el coste, la estancia y la tasa de complicaciones son menores que con la cirugía abierta. ${K8(684)}</td></tr>
      <tr><td>Sacrocolpopexia</td><td>El resultado es similar al de la laparoscopia; la duración, el dolor posoperatorio y el coste pueden aumentar. ${K8(684)}</td></tr>
      <tr><td>Miomectomía</td><td>A pesar de la localización del mioma y de un IMC alto, puede permitir la cirugía mínimamente invasiva. ${K8(684)}</td></tr>
      <tr><td>Procedimientos breves y sencillos</td><td>La opinión del ACOG que recoge Miller no recomienda el robot en la ligadura de trompas, la extirpación de un quiste ovárico simple, el embarazo ectópico ni la salpingooforectomía bilateral. ${K8(684)}</td></tr>
      <tr><td>Colectomía</td><td>No se encontró una diferencia importante con la laparoscopia; los estudios son pequeños y heterogéneos. ${K8(685)} La duración y el coste aumentan. ${K8(685)} Según una base de datos de 17.000 casos, el acortamiento de la estancia puede aliviar el coste. ${K8(685)}</td></tr>
      <tr><td>Colecistectomía</td><td>Puede hacerse por una sola incisión; la técnica de puerto único se utiliza en Europa desde 2011. ${K8(685)} La mayor parte del aumento de tiempo es previa a la incisión. ${K8(685)} El riesgo de hernia incisional es mayor (aproximadamente 7–20%). ${K8(685)}</td></tr>
      <tr><td>Cirugía hepática</td><td>La localización profunda y la abundante vascularización ralentizaron la laparoscopia. ${K8(685)} En la hepatectomía laparoscópica no se observan diferencias en recidiva, diseminación ni supervivencia; la pérdida de sangre es menor con las técnicas mínimamente invasivas que con la cirugía abierta. ${K8(685)} El robot añade articulación y visión tridimensional; el cirujano con experiencia no suele tener dificultades en la transición; el acortamiento de la estancia puede compensar el coste. ${K8(685)}</td></tr>
    </tbody></table></div>
  <p>En ginecología, el robot comenzó en 1999 con la reanastomosis de trompas; también se usa en la reparación de la fístula vesicovaginal, la salpingooforectomía y la extirpación de quistes ováricos. ${K8(684)} En cirugía general, la primera colecistectomía robótica se realizó en 1997 en Bélgica. ${K8(684)}</p>
</section>

<section class="wrap blk ders-sec" id="kl31-kbb">
  <h2>ORL y cirugía robótica transoral (TORS)</h2>
  <p class="intro">En la cirugía robótica transoral, los brazos llegan a la faringe a través de la boca. ${K8(685)} El objetivo es ofrecer una vía menos invasiva en lugar de las grandes disecciones del cuello. ${K8(685)}</p>
  ${sekil('tors', 'Regiones alcanzadas con el robot transoral', `El corte esquemático muestra también las estructuras de la pared lateral. ${K8(685)} No se dibuja el manejo de la vía aérea. ${K8(685)}`)}
  <ul>
    <li><b>Sin gas.</b> Los procedimientos de ORL son el grupo que no requiere insuflación de gas para mejorar la visibilidad. ${K8(680)} Sin embargo, Miller menciona la cavidad bucal al enumerar el aumento de la presión intracompartimental. ${K8(680)}</li>
    <li><b>Uso.</b> Lesiones de la base de la lengua, la faringe, el seno piriforme y la nasofaringe; amigdalectomía, tejido adenoideo, uvulopalatofaringoplastia. ${K8(685)} Miller describe el abordaje transaxilar para la glándula tiroides y las paratiroides. ${K8(685)}</li>
    <li><b>Paciente.</b> La amigdalectomía se realiza ahora también en la amigdalitis refractaria y a edades más avanzadas. ${K8(685)} En los niños, busque comorbilidades poco frecuentes. ${K8(685)}</li>
    <li><b>Aprobación.</b> El primer uso en el área maxilofacial fue en 1994. ${K8(685)} La FDA aprobó en 2009 el abordaje transoral del cáncer orofaríngeo. ${K8(685)}</li>
  </ul>
  <p>Miller no describe en este capítulo un plan de vía aérea específico para la cirugía transoral. ${K8(685)} En la preparación general, el acceso se planifica antes del acoplamiento. ${K8(682)} En la época en que se escribió el libro, el uso en EE. UU. era limitado y los estudios europeos eran prometedores. ${K8(685)}</p>
</section>

<section class="wrap blk ders-sec" id="kl31-kalp">
  <h2>Cirugía cardiaca robótica: ventilación unipulmonar, CEC por vía femoral, ETE</h2>
  <p class="intro">El anestesista debe conocer tanto la anestesia cardiaca como la torácica. Es indispensable poder manejar la ventilación unipulmonar (VUP); su estrategia es similar a la de la cirugía torácica (<a href="#/dersler/klinik/06b">Lección 06b</a>). ${K8(686)}</p>
  ${sekil('port', 'Válvula mitral y derivación coronaria: posición y puntos de entrada de los puertos', `La caja torácica es esquemática. ${K8('686–688')}`)}
  <p>El robot se utiliza en el cierre de la comunicación interauricular, la reparación mitral, la ligadura del conducto arterioso, la derivación coronaria totalmente endoscópica (TECAB), la cirugía de la fibrilación auricular y la colocación de un electrodo de marcapasos en el ventrículo izquierdo. ${K8('685–686')} El equipo debe estar preparado en todo momento para convertir a esternotomía abierta. ${K8(686)} Los malos resultados de las pruebas de función pulmonar o la hipertensión pulmonar pueden contraindicar la intervención si el paciente no tolera una VUP prolongada. ${K8(686)}</p>
  <p>La arteria mamaria interna se extrajo por endoscopia en 1997 y, al año siguiente, se comunicó la primera derivación coronaria totalmente endoscópica. ${K8(685)} Los primeros informes de sustitución robótica de la válvula mitral también son de 1997; la aprobación de la FDA llegó en noviembre de 2002. ${K8(686)}</p>
  <h3>Canulación femoral y ETE</h3>
  <ul>
    <li>Para la circulación extracorpórea (CEC) se suelen usar los vasos femorales. ${K8(686)} Como puede producirse una disección de la arteria femoral, algunos centros realizan pruebas de imagen preoperatorias para descartar aterosclerosis. ${K8(686)}</li>
    <li>La ecocardiografía transesofágica (ETE) guía la cánula venosa hasta la unión de la aurícula derecha con la vena cava inferior o hasta la vena cava superior (vista bicava). ${K8(686)}</li>
    <li>Miller comunica que, para la permeabilidad de la cánula, suele aplicarse un lavado con 5000 unidades de heparina o una infusión de heparina. ${K8(686)}</li>
    <li>Se avanza una cánula adicional de descarga hasta la arteria pulmonar; vacía el corazón y proporciona visión. ${K8(686)} También aquí guía la ETE. ${K8(686)}</li>
  </ul>
  <p>La fisiología de la CEC se explica en la <a href="#/dersler/klinik/04a">Lección 04a</a>.</p>
  <div class="cols">
    <div class="card"><h3>Cirugía mitral robótica: secuencia de pasos</h3><ol>
      <li>Inducción, tubo de doble luz y VUP. ${K8(686)}</li>
      <li>El hombro derecho se eleva 30°; la pelvis permanece en supino para el acceso femoral. ${K8(686)}</li>
      <li>Los trocares entran por el 4.º o 5.º espacio intercostal, se obtiene la visión y después se acopla el robot. ${K8(686)} Desde ese momento hasta el desacoplamiento, parálisis completa. ${K8(686)}</li>
      <li>CEC con cánulas femorales y sustitución valvular bajo pinzamiento aórtico y cardioplejía. ${K8(686)}</li>
      <li>La función valvular se evalúa con ETE. ${K8(686)} Se retira la pinza y se sale de la CEC. ${K8(686)}</li>
      <li>Si el paciente va a permanecer intubado, el tubo de doble luz se cambia por uno de luz única. ${K8(686)}</li>
    </ol></div>
    <div class="card"><h3>Derivación arterial coronaria con injerto asistida por robot (CABG)</h3><ol>
      <li>La preparación y la monitorización son como en la cirugía mitral. ${K8('686–687')} ETE; catéter de arteria pulmonar si procede. ${K8('686–687')}</li>
      <li>VUP con tubo de doble luz o bloqueador bronquial. ${K8(687)}</li>
      <li>Decúbito lateral derecho modificado: inclinación de 30° a la derecha desde el decúbito supino. ${K8(687)}</li>
      <li>Parches de desfibrilación/estimulación: tórax posterior izquierdo y anterolateral derecho. ${K8(687)}</li>
      <li>Se eleva el brazo izquierdo para la arteria mamaria interna izquierda y el derecho para la derecha. ${K8(687)}</li>
      <li>El CO₂ se insufla habitualmente a 5–10 mmHg y desplaza la grasa mediastínica. ${K8(687)} Al insuflar el hemitórax izquierdo, a menudo se ven ambas arterias mamarias. ${K8(687)} Se abre el pericardio; la amiodarona y un β-bloqueante pueden ser útiles ante las arritmias, frecuentes en el posoperatorio temprano. ${K8(688)}</li>
    </ol></div>
  </div>
  <p>Para la colocación de los puertos, la fuente ofrece dos descripciones: en la figura de la derivación coronaria, el 3.º, 6.º y 8.º espacio intercostal; en el texto, tras colapsar el pulmón derecho y llenar el hemitórax derecho con CO₂, tres puertos de 1 cm en la línea axilar anterior, en el 3.º, 4.º y 5.º espacio. ${K8('687–688')}</p>
  <div class="tbl-wrap"><table class="tbl"><caption>Posibles criterios de exclusión que recoge Miller</caption>
    <thead><tr><th scope="col">Reparación de la válvula mitral ${K8(686)}</th><th scope="col">Derivación coronaria endoscópica ${K8(687)}</th></tr></thead>
    <tbody><tr>
      <td><ul><li>Anillo mitral muy calcificado</li><li>Hipertensión pulmonar grave</li><li>Cardiopatía isquémica</li><li>Necesidad de reparar varias válvulas</li><li>Cirugía previa del hemitórax derecho</li><li>Aterosclerosis grave aórtica y periférica</li></ul></td>
      <td><ul><li>Contraindicación para la VUP</li><li>FE &lt; 30% o insuficiencia cardiaca descompensada (NYHA III–IV)</li><li>Valvulopatía aórtica y mitral moderada a grave</li><li>IM en los últimos 30 días; IM que requiere CABG urgente o angina posinfarto</li><li>ADA calcificada, intramiocárdica o con enfermedad difusa</li><li>Corazón grande en el lado izquierdo del tórax</li><li>Obesidad mórbida (IMC &gt; 35 kg/m²)</li><li>Enfermedad vascular periférica grave</li><li>Enfermedad grave no cardiaca</li><li>Antecedentes de cirugía torácica, adherencias pleurales o radioterapia mediastínica o torácica</li></ul></td>
    </tr></tbody></table></div>
  <h3>Balón que pinza la aorta desde dentro</h3>
  ${sekil('balon', 'Si el balón endoaórtico se desplaza, ¿qué monitor avisa?', `Los trazos de presión solo indican la presencia de señal. La forma de la onda y la distancia de desplazamiento son esquemáticas. ${K8('687–688')}`)}
  <ul>
    <li>Si se planea la CEC, se coloca por la arteria femoral izquierda un catéter de perfusión de 17 o 21 Fr con balón de oclusión aórtica. ${K8('687–688')} Proporciona un flujo anterógrado de 4 o 5 L/min. ${K8('687–688')}</li>
    <li>El balón se sitúa con ETE en la aorta ascendente, a unos 2 cm (en la figura, 2–4 cm) distal a la válvula. ${K8(688)}</li>
    <li>Miller relaciona el volumen del balón (mL) con el diámetro de la unión sinotubular, pero como falta la unidad del diámetro, no puede calcularse el volumen de inflado a partir de esa frase. ${K8(688)} Una presión del balón superior a 300 mmHg suele lograr una oclusión completa. ${K8(688)} La fuga se busca con Doppler color en la ETE. ${K8(688)}</li>
    <li><b>Dos líneas arteriales radiales:</b> si el balón obstruye el origen del tronco braquiocefálico, se pierde la señal de presión radial derecha. ${K8(688)} El desplazamiento proximal, hacia la válvula, se ve con más facilidad con ETE. ${K8(688)}</li>
  </ul>
</section>

<section class="wrap blk ders-sec" id="kl31-rats">
  <h2>Cirugía toracoscópica asistida por robot (RATS)</h2>
  <p class="intro">En la RATS coinciden dos cargas: la ventilación unipulmonar prolongada y la insuflación de CO₂ en el hemitórax. ${K8(688)} La pared torácica rígida y el corazón, el pulmón y el mediastino móviles también dificultan el trabajo del cirujano. ${K8(688)}</p>
  ${sekil('rats', 'CO₂ en el hemitórax: ¿cuándo se convierte en crisis una compresión útil?', `El esquema muestra posibles cambios de presión y el movimiento del mediastino. ${K8(689)}`)}
  <p>El CO₂ comprime el pulmón, desplaza el mediastino y mejora la visibilidad del campo quirúrgico. ${K8(689)} Pueden aparecer inestabilidad hemodinámica e hipercapnia durante la VUP. ${K8(689)} La embolia gaseosa venosa, la disminución del retorno venoso y la insuficiencia cardiaca derecha pueden provocar un evento cardiaco grave. ${K8(689)}</p>
  <p><b>Peligro invisible.</b> Si se lesiona la pleura, el CO₂ puede pasar al lado del pulmón ventilado. ${K8(689)} La ventilación se dificulta; pueden aparecer neumotórax a tensión o enfisema subcutáneo grave. ${K8(689)} Ambos pueden comprometer la circulación. ${K8(689)}</p>
  <div class="tbl-wrap"><table class="tbl"><caption>Posición según el objetivo ${K8(688)}</caption>
    <thead><tr><th scope="col">Objetivo</th><th scope="col">Posición</th></tr></thead>
    <tbody>
      <tr><td>Mediastino anterior</td><td>Supino o ligeramente lateral; un lado se eleva 15–30°. El brazo del lado elevado se mantiene lo más atrás posible; la hiperabducción puede lesionar el plexo braquial.</td></tr>
      <tr><td>Masa hiliar, lobectomía</td><td>Decúbito lateral completo (90°)</td></tr>
      <tr><td>Mediastino posterior</td><td>Prono o prono ligeramente modificado</td></tr>
    </tbody></table></div>
  <h3>Antes de acercar el robot</h3>
  <ol>
    <li>Como el paciente suele girarse 90°, aísle el pulmón antes del giro. ${K8(688)} Métodos: <a href="#/dersler/klinik/06a">Lección 06a</a>.</li>
    <li>Utilice extensiones para el circuito, las vías y la línea arterial si es necesario. ${K8(688)} Reúna el circuito y las líneas en un solo haz y apártelos para que no estorben al equipo ni tapen los monitores. ${K8('688–689')}</li>
    <li>Canalice dos vías de grueso calibre. ${K8(689)} Coloque una línea arterial, por lo general, para la monitorización de la presión y de la PaCO₂. ${K8(689)}</li>
    <li>Decida de antemano cómo accederá a la vía aérea con el fibrobroncoscopio. ${K8(689)} Confirmar el aislamiento después es difícil; si el aislamiento fracasa, la operación no puede completarse con RATS. ${K8(689)}</li>
    <li>Prepárese para convertir a toracotomía por hemorragia o visión insuficiente. ${K8(689)} En la resección pulmonar, la tasa de conversión es del 0–19%. ${K8(689)} En los primeros 20 casos de un cirujano nuevo, la curva de aprendizaje es empinada; espere más problemas. ${K8(689)}</li>
  </ol>
  <p>La VATS está consolidada en la resección tumoral, la esofagectomía, la hernia de hiato y la reducción de volumen pulmonar; si el resultado es equivalente, se prefiere a la cirugía abierta para reducir la estancia, la pérdida de sangre, el dolor y la morbilidad. ${K8(688)} Los procedimientos complejos como la neumonectomía y la timectomía son difíciles con VATS; la RATS pretende superar esta limitación, pero suele aumentar la duración y el coste. ${K8(688)} Anestesia para VATS: <a href="#/dersler/klinik/06c">Lección 06c</a>.</p>
  <p>También se ha investigado la segmentectomía con RATS. ${K8(688)} El robot se usa en la timectomía, el tratamiento de masas mediastínicas, la funduplicatura, la cirugía esofágica y la lobectomía. ${K8(688)} La neumonectomía robótica solo se ha comunicado en unos pocos centros pioneros. ${K8(688)} En la lobectomía con RATS, los resultados son mejores en centros de alto volumen. ${K8(689)} En las comparaciones con la VATS se han comunicado resultados similares. ${K8(689)} Miller destaca el mayor coste del abordaje robótico. ${K8(689)} En el timoma en estadio temprano, la estancia se acorta y las complicaciones son similares a las de la VATS. ${K8(689)} La esofagectomía es larga y sus resultados son similares a los del método mínimamente invasivo. ${K8(689)}</p>
  <div class="tbl-wrap"><table class="tbl"><caption>Preparación destacada antes del acoplamiento</caption>
    <thead><tr><th>Procedimiento</th><th>Preparación</th><th>Atención</th></tr></thead><tbody>
      <tr><td>PRAR</td><td>Trendelenburg pronunciado; protección de cara y ojos</td><td>El exceso de líquido se asocia con edema y fuga de la anastomosis, y la restricción excesiva con necrosis tubular y posible síndrome compartimental. ${K8(683)}</td></tr>
      <tr><td>RATS</td><td>Aislamiento pulmonar antes del giro; plan de acceso con broncoscopio</td><td>Una vez acercado el robot, confirmar el aislamiento resulta más difícil. Pueden hacer falta extensiones para el circuito y las líneas. ${K8('688–689')}</td></tr>
      <tr><td>Mitral</td><td>Hombro derecho elevado 30°, pelvis en supino</td><td>Se preserva el acceso femoral. El bloqueo neuromuscular completo se mantiene hasta el desacoplamiento del robot. ${K8(686)}</td></tr>
      <tr><td>TECAB</td><td>Inclinación de 30° a la derecha; ventilación unipulmonar</td><td>Si se usa un balón endoaórtico, las dos líneas radiales ayudan a detectar la obstrucción del tronco braquiocefálico, y la ETE el desplazamiento proximal. ${K8('687–688')}</td></tr>
    </tbody></table></div>
</section>

<section class="wrap blk ders-sec" id="kl31-p1">
  <h2>Part I · Práctica de MTF (varias afirmaciones de verdadero o falso)</h2>
  <p class="intro">Tres preguntas sobre la fisiología del CO₂ y de la posición, la seguridad del acoplamiento y la cirugía cardiaca y torácica robótica. Evalúe cada afirmación por separado.</p>
  <div data-viz="mtf" data-q="kl31-1"></div>
  <div data-viz="mtf" data-q="kl31-2"></div>
  <div data-viz="mtf" data-q="kl31-3"></div>
</section>

<section class="wrap blk ders-sec" id="kl31-p2">
  <h2>Part II · SOE 3 · Anestesia clínica</h2>
  <div class="card soe-soru">
    <h3>Pregunta inicial</h3>
    <p>Se planifica una prostatectomía retropúbica asistida por robot en un paciente obeso con derivación ventriculoperitoneal. Explique su plan anestésico. En la operación prolongada, con el robot acoplado, aumenta la presión de la vía aérea y aparecen hipercapnia y enfisema subcutáneo. ¿Qué sospecharía y cómo actuaría?</p>
  </div>
  <h3>Esquema de respuesta</h3>
  <ol class="iskelet">
    <li><b>Nombre los riesgos:</b> neumoperitoneo + Trendelenburg pronunciado; aumento de la PIC (derivación), presión intraocular, síndrome compartimental asociado a la cirugía prolongada y a la obesidad. ${K8('682–683')}</li>
    <li><b>Antes del acoplamiento:</b> dos vías, manguito de presión de reserva, línea arterial si es necesario, sonda orogástrica, muestra de sangre; protección de nervios, cara y ojos. ${K8('682–683')}</li>
    <li><b>Mantenimiento:</b> bloqueo neuromuscular titulado en infusión y monitorizado de forma continua; ventilación minuto aumentada para la normocapnia. ${K8('681–682')} En el estudio recogido, la PCV redujo la presión pico, pero no mostró beneficio en la PaO₂. ${K8('681–682')}</li>
    <li><b>Líquidos:</b> antes de la anastomosis, el exceso de líquido conlleva riesgo de fuga y edema, y la restricción excesiva, de necrosis tubular aguda y síndrome compartimental. ${K8(683)}</li>
    <li><b>Diagnóstico de la crisis:</b> la fuga de CO₂ puede acompañarse de neumomediastino o neumotórax. ${K8(681)} Valore también la atelectasia. ${K8(681)} El trocar flojo, la presión alta del gas y la duración prolongada aumentan el riesgo. ${K8(681)}</li>
    <li><b>Manejo de la crisis:</b> avise al cirujano y aumente la ventilación minuto para la normocapnia. ${K8(681)} Revise con el cirujano los factores relacionados con la fuga (presión del gas, flujo, trocar flojo). ${K8(681)} Evite mover la mesa de forma incompatible con los brazos del robot. ${K8(682)}</li>
    <li><b>Después:</b> la eliminación del CO₂ absorbido puede prolongarse; vigile la hipercapnia y la acidosis. ${K8(681)} Incluya la posibilidad de edema glótico en la decisión de extubar. ${K8(683)}</li>
  </ol>
  <div class="note"><b>Dibuje/Explique.</b> Dibuje a un paciente con la cabeza hacia abajo. ${K8('681–682')} Trace dos flechas desde el neumoperitoneo: «absorción» (hipercapnia → vasoconstricción pulmonar, vasodilatación cerebral) y «presión» (CRF ↓ → atelectasia → desajuste V/Q). ${K8('681–682')}</div>
  <div class="note plain"><b>Posibles preguntas adicionales.</b> (1) ¿Por qué pueden solicitarse dos líneas arteriales radiales cuando se usa un balón endoaórtico? ${K8(688)} (2) En la RATS, ¿por qué se confirma el aislamiento pulmonar antes de acercar el robot? ${K8('688–689')} (3) ¿El Trendelenburg pronunciado aumenta el gasto cardiaco en todos los pacientes? ${K8(683)} (4) ¿Qué paciente no es apto para la derivación coronaria endoscópica? ${K8(687)}</div>
</section>

<section class="wrap blk ders-sec" id="kl31-ozet">
  <h2>Resumen</h2>
  <ul class="ozet">
    <li>Cuando el robot se acopla, el acceso se limita. ${K8(682)} Por eso, al menos dos vías, un manguito de reserva, el acolchado y, si es necesario, la línea arterial se dejan preparados antes. ${K8(682)}</li>
    <li>Con el robot acoplado se evitan el movimiento del paciente y el movimiento de la mesa incompatible con los brazos. ${K8(682)} El bloqueo neuromuscular se mantiene sin interrupción y se monitoriza. ${K8(682)}</li>
    <li>El CO₂ actúa por dos vías: la absorción causa hipercapnia y la presión, atelectasia. ${K8(681)} La frecuencia del enfisema subcutáneo o del neumomediastino es del 0,43–2,3% y la del neumotórax, del 0,03%. ${K8(681)}</li>
    <li>El Trendelenburg pronunciado aumenta la PIC y la presión intraocular; la respuesta del gasto cardiaco depende de la volemia y del paciente. ${K8('682–683')}</li>
    <li>En la PRAR, el exceso de líquido se asocia con fuga de la anastomosis y edema glótico, y la restricción excesiva con necrosis tubular aguda y posible síndrome compartimental. ${K8(683)}</li>
    <li>En la cirugía cardiaca robótica se planifica la VUP. ${K8(686)} Si se necesita CEC, suele hacerse canulación femoral y la ETE sirve de guía. ${K8(686)} Si el balón obstruye el origen del tronco braquiocefálico, se pierde la señal radial derecha. ${K8(688)}</li>
    <li>En la RATS, el pulmón se aísla antes del giro. ${K8('688–689')} Si la ventilación se dificulta y la circulación se compromete, se piensa en neumotórax a tensión. ${K8('688–689')}</li>
  </ul>
  <div data-viz="tamam" data-modul="klinik" data-bolum="31"></div>
  <nav class="ders-gec" aria-label="Entre lecciones">
    <a href="#/dersler/klinik/30b">← Anestesia en la obesidad y la cirugía bariátrica: manejo, dosificación de fármacos y complicaciones</a>
    <a href="#/dersler/klinik/32a">Siguiente: Fisiología de las posiciones quirúrgicas y riesgos específicos de cada posición (supino, litotomía, lateral, prono) →</a>
  </nav>
</section>`
  };

  function soru(no, kok, kaynak, onermeler) {
    return { no, kok, kaynak, kagit: 'Paper B · Anestesia clínica', onermeler };
  }

  VERI.sorular['kl31-1'] = soru(1, 'Sobre la insuflación de CO₂ y el Trendelenburg pronunciado en la cirugía robótica:', 'K8 C2 B71 · Fisiología', [
    { t: 'En el estudio aleatorizado de prostatectomía que recoge Miller, la ventilación controlada por presión elevó la presión arterial de oxígeno más que la controlada por volumen.', d: false,
      n: 'Falso. En el estudio aleatorizado solo descendió la presión pico de la vía aérea y aumentó la distensibilidad; no hubo beneficio en la PaO₂, el espacio muerto ni el cortocircuito [[K8 C2 s. 682]].' },
    { t: 'El CO₂ absorbido provoca vasoconstricción en los vasos pulmonares y vasodilatación en los vasos cerebrales.', d: true,
      n: 'Verdadero. La hipercapnia estrecha los vasos pulmonares, dilata los cerebrales y puede elevar la PIC [[K8 C2 s. 681–682]].' },
    { t: 'El Trendelenburg pronunciado aumenta el gasto cardiaco en todos los pacientes, con independencia de la volemia.', d: false,
      n: 'Falso. Los resultados de los estudios son contradictorios; el aumento del gasto se observa típicamente solo en el paciente euvolémico [[K8 C2 s. 683]].' },
    { t: 'La diuresis reducida por el neumoperitoneo demuestra que la función renal se ha deteriorado de forma permanente.', d: false,
      n: 'Falso. La diuresis disminuye claramente, pero no se ha observado que afecte negativamente a la función renal con el tiempo [[K8 C2 s. 683]].' },
    { t: 'En la insuflación de CO₂, el neumotórax se ha comunicado con menos frecuencia que el enfisema subcutáneo o el neumomediastino.', d: true,
      n: 'Verdadero. La frecuencia del neumotórax es del 0,03% y la del enfisema subcutáneo o del neumomediastino, del 0,43–2,3% [[K8 C2 s. 681]].' }
  ]);

  VERI.sorular['kl31-2'] = soru(2, 'Sobre el acoplamiento del robot y el manejo anestésico en la prostatectomía asistida por robot:', 'K8 C2 B71 · Seguridad y urología', [
    { t: 'La inclinación de una mesa quirúrgica no sincronizada con los brazos puede modificarse con los brazos del robot dentro del paciente, porque los trocares se mueven con la mesa.', d: false,
      n: 'Falso. Los brazos del robot no se mueven con la mesa; si se mueve la mesa, pueden desgarrarse los tejidos dentro del paciente [[K8 C2 s. 682]].' },
    { t: 'Se recomienda preparar al menos dos catéteres intravenosos y un manguito de presión no invasiva de reserva antes de colocar el robot.', d: true,
      n: 'Verdadero. Cuando el robot queda fijo, se impide el acceso al paciente; disponer de material de reserva da flexibilidad a la monitorización [[K8 C2 s. 682]].' },
    { t: 'Administrar un exceso de líquido antes de volver a unir la vejiga y la uretra se asocia con un mayor riesgo de fuga de la anastomosis.', d: true,
      n: 'Verdadero. El exceso de líquido se asocia además con edema glótico y periocular [[K8 C2 s. 683]].' },
    { t: 'Restringir mucho los líquidos en la prostatectomía asistida por robot elimina el riesgo de síndrome compartimental.', d: false,
      n: 'Falso. La restricción excesiva puede asociarse con necrosis tubular aguda y con un posible síndrome compartimental por hipotensión en la pierna [[K8 C2 s. 683]].' },
    { t: 'Se considera que vaciar el estómago con una sonda orogástrica también protege el ojo frente al paso de contenido gástrico.', d: true,
      n: 'Verdadero. En el paciente con la cabeza hacia abajo, el contenido gástrico puede fluir al ojo; un estómago vacío también puede reducir el riesgo de lesión por el trocar [[K8 C2 s. 683]].' }
  ]);

  VERI.sorular['kl31-3'] = soru(3, 'Sobre la anestesia en la cirugía cardiaca y torácica robótica:', 'K8 C2 B71 · Corazón y RATS', [
    { t: 'La obstrucción del origen del tronco braquiocefálico por el balón endoaórtico puede detectarse por la pérdida de la señal de presión de la arteria radial derecha.', d: true,
      n: 'Verdadero. Por eso resulta útil canalizar ambas arterias radiales [[K8 C2 s. 688]].' },
    { t: 'Entre los posibles criterios de exclusión de la derivación coronaria endoscópica figura una fracción de eyección inferior al 30%.', d: true,
      n: 'Verdadero. El Cuadro 71.2 incluye como criterios una FE < 30% o la insuficiencia cardiaca descompensada [[K8 C2 s. 687]].' },
    { t: 'En la RATS, el aislamiento pulmonar debe lograrse después de girar al paciente y acercar el robot.', d: false,
      n: 'Falso. El aislamiento se hace antes del giro; una vez colocado el robot, confirmarlo es difícil [[K8 C2 s. 688–689]].' },
    { t: 'Durante la RATS, una lesión pleural puede hacer que el CO₂ pase al lado del pulmón ventilado y cause un neumotórax a tensión.', d: true,
      n: 'Verdadero. La ventilación se dificulta y puede aparecer inestabilidad hemodinámica [[K8 C2 s. 689]].' },
    { t: 'En la cirugía robótica de la válvula mitral, mantener la pelvis en supino facilita el acceso a los vasos femorales.', d: true,
      n: 'Verdadero. Se eleva el hombro derecho 30° mientras la pelvis permanece en supino [[K8 C2 s. 686]].' }
  ]);
})();
