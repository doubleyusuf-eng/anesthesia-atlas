VERI.sorular = VERI.sorular || {};
(function () {
  'use strict';

  const K8 = (s) => `[[K8 C2 s. ${s}]]`;
  const sekil = (id, baslik, alt = '') =>
    `<div class="viz"><div class="viz-head"><h3>${baslik}</h3></div><div data-viz="kl37a_${id}"></div><p class="viz-cap" aria-live="polite"></p>${alt ? `<p class="viz-foot">${alt}</p>` : ''}</div>`;
  const tablo = (basliklar, satirlar) =>
    `<div class="tbl-wrap"><table class="tbl"><thead><tr>${basliklar.map((b) => `<th>${b}</th>`).join('')}</tr></thead><tbody>${satirlar.map((s) => s.length === 1
      ? `<tr><th colspan="${basliklar.length}">${s[0]}</th></tr>`
      : `<tr>${s.map((h, i) => (i ? `<td>${h}</td>` : `<th scope="row">${h}</th>`)).join('')}</tr>`).join('')}</tbody></table></div>`;

  const NAV = [
    ['benzersiz', '¿Por qué es un campo aparte?'],
    ['gecis', 'Circulación transicional'],
    ['miyokard', 'El miocardio neonatal'],
    ['prematur', 'Prematuro'],
    ['sinif', 'Clasificación fisiológica'],
    ['sant', 'Cortocircuitos'],
    ['karisim', 'Lesiones de mezcla'],
    ['obstruktif', 'Obstrucción e insuficiencia'],
    ['kronik', 'Consecuencias crónicas'],
    ['sendrom', 'Síndromes'],
    ['cerrahi', 'Momento de la cirugía'],
    ['evre', 'Norwood–Glenn–Fontan'],
    ['perfuzyon', 'Perfusión en la reparación del arco'],
    ['p1', 'Part I'],
    ['p2', 'Part II'],
    ['ozet', 'Resumen']
  ];

  SAYFALAR['dersler/klinik/37a'] = {
    grup: 'dersler',
    eyebrow: 'Anestesia clínica · Capítulo 37 · Lección 37a · suplemento de Miller',
    baslik: 'Fisiología cardiaca pediátrica, cardiopatías congénitas, síndromes y paliación por etapas del ventrículo único (Norwood–Glenn–Fontan)',
    lede: `Los defectos cardiacos congénitos se estudian en cuatro grupos fisiológicos. ${K8(899)} El anestesiólogo que reconoce el grupo puede prever cómo afectarán a la circulación el fármaco, la ventilación y los líquidos. ${K8(903)}`,
    html: `
<nav class="wrap ders-nav" aria-label="En esta lección">${NAV.map(([id, ad], i) => `<button type="button" data-scroll="kl37a-${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="kl37a-benzersiz">
  <h2>¿Por qué la anestesia cardiaca pediátrica es un campo aparte?</h2>
  <p class="intro">La cirugía cardiaca infantil se distingue de la del adulto en cuatro aspectos: órganos en maduración, fisiopatología diferente, reparaciones muy variadas y técnicas especiales de circulación extracorpórea (CEC). ${K8(900)}</p>
  ${sekil('devre', 'El mismo circuito, un paciente pequeño', `Esquema; la fuente no da cifras para el volumen del circuito. ${K8(902)}`)}
  <p>La relación entre el volumen de cebado de la bomba y el volumen sanguíneo es mucho mayor en el niño pequeño; por eso la hemodilución también es más profunda. ${K8(902)} Los elementos sanguíneos contactan con una superficie del circuito, sin endotelio, más extensa en relación con la superficie corporal, y la respuesta inflamatoria aumenta. ${K8(902)}</p>
  <ul>
    <li><b>Extremos fisiológicos.</b> En las reparaciones complejas pueden hacer falta enfriamiento a 18 °C, hemodilución aguda con un volumen superior al 50% del líquido extracelular y hasta 1 h de parada circulatoria total. ${K8(900)} A ello se suman una presión de perfusión baja y un flujo de bomba que varía en un rango amplio. ${K8(899)} Entre las técnicas especiales figuran la perfusión cerebral regional y la perfusión de tres regiones. ${K8(900)}</li>
    <li><b>Maduración.</b> Al nacer cambian la circulación, la distensibilidad (compliancia) del miocardio, los lechos vasculares y los receptores β. ${K8(900)} También se desarrollan el cociente respiratorio, la capacidad de cierre y la distensibilidad de la caja torácica; el crecimiento cerebral, el flujo sanguíneo cerebral y la regulación autónoma; la filtración glomerular y el aclaramiento de creatinina; y el flujo sanguíneo hepático y las enzimas microsomales. ${K8(900)}</li>
    <li><b>Enfermedad y crecimiento.</b> Los órganos en desarrollo compensan mejor y se recuperan mejor. ${K8(902)} Aun así, la cardiopatía congénita (CC) a veces deja un daño permanente en el desarrollo corporal, cerebral, miocárdico y pulmonar. ${K8(902)} El lactante también es inmunológicamente inmaduro. ${K8(900)}</li>
    <li><b>Tamaño pequeño.</b> Las vías aéreas, las venas y las arterias son pequeñas. ${K8(902)} La ecografía facilita el cateterismo arterial incluso en el paciente más pequeño y reduce la necesidad de disección quirúrgica del vaso. ${K8(902)}</li>
    <li><b>Monitorización de la presión.</b> El catéter de arteria pulmonar se usa raras veces: es difícil de colocar y, con un defecto presente, el flujo pulmonar puede no reflejar el gasto sistémico. ${K8(902)} Para la presión y los fármacos vasoactivos se puede colocar un catéter transtorácico desde el campo quirúrgico. ${K8(902)}</li>
    <li><b>Control de la reparación.</b> La reparación y la función cardiaca se evalúan con Doppler color en la ecocardiografía transesofágica con sonda pediátrica. ${K8(902)}</li>
    <li><b>Cirugía.</b> Los procedimientos son variados; las intervenciones intracardiacas y del ventrículo derecho son frecuentes. ${K8(900)} En la lactancia temprana son habituales la reparación, la hipotermia profunda y la parada circulatoria. ${K8(900)}</li>
  </ul>
  <p>Los principales determinantes del resultado son la calidad de la reparación, la CEC y los cuidados posoperatorios; trabajan juntos el anestesiólogo, el cirujano, el cardiólogo, el intensivista, la enfermera y el perfusionista. ${K8(900)} La valoración preoperatoria, la CEC y la salida de la CEC se tratan en las lecciones siguientes: <a href="#/dersler/klinik/37b">37b</a>, <a href="#/dersler/klinik/37c">37c</a>, <a href="#/dersler/klinik/37d">37d</a>.</p>
</section>

<section class="wrap blk ders-sec" id="kl37a-gecis">
  <h2>Circulación transicional: peligro o salvavidas</h2>
  <p class="intro">Al nacer, el foramen oval y el ductus arterioso se cierran funcionalmente. ${K8(900)} La persistencia del cortocircuito (shunt) de derecha a izquierda puede causar hipoxemia grave. ${K8(900)} En algunas cardiopatías, en cambio, mantener abierto el ductus es vital. ${K8(900)} La dirección del cortocircuito depende de la resistencia vascular pulmonar (RVP) y de la resistencia vascular sistémica (RVS). ${K8(902)}</p>
  ${sekil('gecis', 'Modifique las resistencias vasculares pulmonar y sistémica: ¿cuándo pasa el flujo de derecha a izquierda por ambas vías?', `Esquema; los indicadores son relativos. AD y AI son las aurículas derecha e izquierda, VD y VI los ventrículos derecho e izquierdo. Para el foramen oval, el flujo de derecha a izquierda parte de la suposición de una distensibilidad reducida del ventrículo derecho. En el ejemplo de atresia, el paso auricular es esquemático. ${K8(902)}`)}
  <p>La circulación fetal normal y el cierre de los cortocircuitos al nacer se tratan en la lección de fisiología: <a href="#/dersler/fizyoloji/83">Fisiología fetal</a>. Parte de la sangre que llega de la placenta alcanza la vena cava inferior por la vena umbilical y el conducto venoso. ${K8(901)} En el feto, la sangre que vuelve a la aurícula derecha evita el pulmón lleno de líquido por dos vías: por el foramen oval hacia la aurícula izquierda y, desde el ventrículo derecho, por el ductus hacia la circulación sistémica. ${K8(900)} Las dos arterias umbilicales devuelven la sangre a la placenta. ${K8(901)}</p>
  <div class="cols">
    <div class="card">
      <h3>La RVP desciende en dos fases</h3>
      <ul>
        <li><b>Primer gran descenso:</b> expansión del pulmón y efecto vasodilatador de una PaO<sub>2</sub> superior a la intrauterina. ${K8(902)}</li>
        <li><b>Los 2 meses siguientes:</b> regresión de la capa de músculo liso de las arteriolas pulmonares. ${K8(902)} La presión de la arteria pulmonar también desciende. ${K8(902)}</li>
      </ul>
    </div>
    <div class="card">
      <h3>¿Cómo empieza la reversión?</h3>
      <ul>
        <li>Los factores de estrés agudo, como la hipoxemia y la acidosis, elevan la presión de la arteria pulmonar y la RVP. ${K8(902)}</li>
        <li>Si la hipertensión del ventrículo derecho reduce su distensibilidad, puede aparecer un cortocircuito de derecha a izquierda <b>por el foramen oval</b>. ${K8(902)}</li>
        <li>Si la RVP supera a la RVS, aparece un cortocircuito de derecha a izquierda <b>por el ductus</b>. ${K8(902)} Ambos agravan la hipoxemia y limitan el aporte tisular de oxígeno. ${K8(902)}</li>
      </ul>
    </div>
  </div>
  <p>Una circulación transicional persistente puede causar hipoxemia grave, acidosis e inestabilidad hemodinámica. ${K8(900)} En la atresia pulmonar el cuadro es el opuesto: sin colaterales, la fuente principal de flujo pulmonar es el ductus y su cierre significa hipoxemia y muerte. ${K8(900)} La <b>prostaglandina E1</b> mantiene abierto el ductus. ${K8(900)} Los fármacos y la estrategia ventilatoria pueden orientar esta circulación y aumentar la estabilidad. ${K8(900)}</p>
</section>

<section class="wrap blk ders-sec" id="kl37a-miyokard">
  <h2>El miocardio neonatal: reserva escasa, dependencia de la frecuencia y del calcio</h2>
  <p class="intro">El rendimiento miocárdico en reposo del neonato puede ser mayor que el del adulto y el niño mayor. ${K8(901)} El ventrículo trabaja con un tono alto; le queda poca reserva para el estrés. ${K8(901)}</p>
  ${sekil('dolum', 'Aumente la presión de llenado: ¿a qué presión deja de aumentar el volumen sistólico?', `La forma de las curvas y la curva del adulto son esquemáticas; los límites de 1–7 y 7–10 mm Hg proceden de la fuente. ${K8(901)}`)}
  <ul>
    <li><b>Precarga.</b> Aumentarla es útil con presiones de llenado de 1–7 mm Hg. ${K8(901)} Cuando la presión de llenado izquierda supera 7–10 mm Hg, el volumen sistólico aumenta muy poco. ${K8(901)}</li>
    <li><b>Frecuencia cardiaca.</b> Por encima de estas presiones, el gasto depende sobre todo de la frecuencia cardiaca y, en menor medida, de la precarga. ${K8(901)} Reflejo clínico: <a href="#/dersler/klinik/19a">Desarrollo pediátrico</a>.</li>
    <li><b>Receptores y catecolaminas.</b> El libro refiere en reposo una concentración alta de catecolaminas y un número reducido de receptores adrenérgicos. ${K8(901)} En el Cuadro 78.1 se mencionan los receptores β en relación con el desarrollo, y en el texto principal los receptores α en relación con la disminución de su número. ${K8('900–901')} La sensibilidad al bloqueo β es alta; la dobutamina y la isoprenalina solo aumentan levemente el rendimiento. ${K8(901)}</li>
    <li><b>Mecánica.</b> La masa contráctil efectiva, la distensibilidad ventricular y el trabajo sistólico son limitados. ${K8(901)}</li>
    <li><b>Calcio.</b> El sistema de transporte es inmaduro; el corazón depende más del calcio extracelular que el del adulto. ${K8(901)} Para el volumen sistólico puede hacer falta calcio ionizado normal o incluso alto. ${K8(901)} En la cirugía cardiaca del adulto, en cambio, se evita el calcio por el temor a la lesión por isquemia y reperfusión. ${K8(901)}</li>
  </ul>
</section>

<section class="wrap blk ders-sec" id="kl37a-prematur">
  <h2>El prematuro con CC</h2>
  <p class="intro">En el prematuro, la cardiopatía supone una carga adicional para los órganos con menor reserva funcional. ${K8('902–903')} Las malformaciones cardiovasculares son el doble de frecuentes que en el recién nacido a término; excluidos el ductus arterioso persistente (DAP) y la comunicación interauricular (CIA), uno de cada seis lactantes con CC nace prematuro. ${K8('902–903')}</p>
  ${sekil('prematur', '¿Qué dificultades presenta cada órgano en el prematuro?', `Se muestran las proyecciones de los órganos en un maniquí didáctico. ${K8('902–903')}`)}
  ${tablo(['Grupos de ejemplo en K8', 'Edad gestacional', 'Peso'], [
    ['Bajo peso al nacer', '31–34', `1–1,5 kg ${K8(902)}`],
    ['Muy bajo peso al nacer', '26–30', `600 g–1 kg ${K8(902)}`],
    ['Extremadamente bajo peso al nacer', '&lt; 26', `400–600 g ${K8(902)}`]
  ])}
  <p>No utilice los rangos de la tabla como límites diagnósticos. ${K8('902–903')} El libro usa, en la página siguiente, el límite de &lt; 1,5 kg para «muy bajo peso al nacer». ${K8(903)}</p>
  <ul>
    <li><b>Pulmón.</b> Las vías aéreas pequeñas se obstruyen, la resistencia y el trabajo respiratorio aumentan y el lactante se fatiga pronto. ${K8(902)} El déficit de surfactante reduce la distensibilidad; aparecen cortocircuito intrapulmonar y desajuste ventilación–perfusión. ${K8(902)} La ventilación mecánica mantiene abierta la vía aérea, evita el colapso alveolar y conserva el volumen pulmonar. ${K8(902)} Frente al barotrauma y al daño oxidativo, se elige una presión inspiratoria máxima baja y la fracción de oxígeno más baja que logre una oxigenación adecuada. ${K8(902)}</li>
    <li><b>Apnea.</b> Es central u obstructiva; la desencadenan los anestésicos, los cambios bruscos de oxigenación o de mecánica pulmonar, la hemorragia cerebral y la hipotermia. ${K8(902)} Puede durar hasta 48 h tras la operación. ${K8(902)} El riesgo se relaciona con la edad gestacional, la anemia y el tipo de cirugía. ${K8(902)} Entre las opciones que enumera el libro figuran la corrección de la anemia (hematocrito &gt; 30%), la monitorización continua de la apnea y la saturación, y la cafeína intravenosa. ${K8(902)} Umbrales de edad: <a href="#/dersler/klinik/19d">Urgencias quirúrgicas neonatales</a>.</li>
    <li><b>Corazón.</b> La contracción es insuficiente y la función diastólica, débil; es sensible a los cambios del calcio intracelular. ${K8(902)} El gasto depende sobre todo de la frecuencia. ${K8(902)}</li>
    <li><b>Volumen.</b> El volumen sanguíneo es escaso y la autorregulación, débil. ${K8(902)} La pérdida de sangre altera la perfusión cerebral y coronaria antes de que aparezcan otros signos de hipovolemia; el exceso de líquido tampoco se tolera bien. ${K8(902)}</li>
    <li><b>DAP.</b> El cortocircuito de izquierda a derecha y la insuficiencia cardiaca producen una sobrecarga pulmonar. ${K8(902)} Si no se corrige, se desarrolla hipertensión pulmonar por hipertrofia de la íntima. ${K8(902)}</li>
    <li><b>Temperatura.</b> Hay poca grasa parda y la termogénesis sin escalofríos es débil. ${K8(902)} Caliente el quirófano y todos los líquidos intravenosos, caliente y humidifique los gases y use incubadora en el transporte. ${K8(902)}</li>
    <li><b>Glucosa.</b> Pueden aparecer tanto hipoglucemia como hiperglucemia. ${K8(902)} Mida la glucemia con frecuencia; mantenga la glucosa parenteral en el perioperatorio. ${K8(902)}</li>
    <li><b>Ojo y cerebro.</b> Las concentraciones altas de oxígeno contribuye a la retinopatía; existe riesgo de hemorragia intraventricular. ${K8('902–903')} Evite las fluctuaciones de la hemodinámica y de la saturación. ${K8('902–903')}</li>
    <li><b>Fármacos.</b> Los órganos inmaduros aumentan el efecto y su duración; titule con cuidado. ${K8(903)}</li>
  </ul>
  <p>La tetralogía de Fallot (TF), la estenosis pulmonar, la atresia pulmonar con comunicación interventricular (CIV), el defecto septal auriculoventricular (AV) completo, la CIV grande (con o sin coartación) y la estenosis aórtica son más frecuentes en el prematuro. ${K8(903)} En la TF, el defecto septal AV completo, el corazón izquierdo hipoplásico, la estenosis pulmonar y la CIV grande, también es más frecuente que el lactante sea pequeño para su edad gestacional. ${K8(903)}</p>
  <p>Por debajo de 1,5 kg se pueden realizar con éxito cateterismo, intervenciones y reparación completa, pero aumentan la morbilidad y la mortalidad. ${K8(903)} En el recién nacido de bajo peso con cirugía paliativa por ventrículo único complejo, el riesgo de mortalidad es alto. ${K8(903)} El riesgo añadido del cateterismo intervencionista procede del acceso vascular, las arritmias y la insuficiencia respiratoria. ${K8(903)}</p>
  <p><b>Objetivos:</b> euglucemia, normotermia, equilibrio hidroelectrolítico; para el aporte de oxígeno, presión arterial adecuada a la edad, volumen intravascular suficiente y hematocrito adecuado. ${K8(903)} Busque la causa de toda acidosis y corríjala de forma agresiva. ${K8(903)} El lugar de monitorización debe ser, si es posible, una unidad de cuidados intensivos cardiacos pediátricos. ${K8(903)}</p>
</section>

<section class="wrap blk ders-sec" id="kl37a-sinif">
  <h2>Cuatro grupos de lesiones, tres cargas</h2>
  <p class="intro">El plan anestésico lo determinan la fisiología de la lesión y los efectos de las reparaciones previas. ${K8('899, 903')} Se buscan en especial la estenosis residual, la insuficiencia ventricular, las arritmias y la hipertensión pulmonar. ${K8(899)} Cada grupo de lesiones produce al menos una de estas cargas: de volumen, de presión o hipoxemia; puede desarrollarse insuficiencia miocárdica o enfermedad vascular pulmonar. ${K8(903)}</p>
  ${sekil('lezyon', 'Elija el grupo: ¿qué carga soporta el ventrículo?', `Esquema; los indicadores de carga son cualitativos. ${K8('903–905')}`)}
  ${tablo(['Grupo', 'Ejemplos', 'Flujo sanguíneo pulmonar', 'Consecuencia'], [
    ['Cortocircuito de izquierda a derecha', 'CIV, CIA, DAP, canal AV', `Aumenta ${K8('903–904')}`, `Ventrículo con sobrecarga de volumen; insuficiencia cardiaca congestiva (ICC) ${K8(903)}`],
    ['Cortocircuito de derecha a izquierda', 'TF, atresia pulmonar/CIV, Eisenmenger', `Disminuye ${K8(904)}`, `Ventrículo con sobrecarga de presión; cianosis, hipoxemia ${K8(903)}`],
    ['Mezcla', 'Transposición/CIV, atresia tricuspídea, drenaje venoso anómalo, ventrículo único', `Variable; depende de las resistencias y de la obstrucción de la salida ${K8(904)}`, `Cambia la sobrecarga de volumen o de presión; suele haber cianosis ${K8(903)}`],
    ['Obstructiva', 'Arco aórtico interrumpido, estenosis aórtica y pulmonar críticas, síndrome del corazón izquierdo hipoplásico (SCIH), coartación aórtica, estenosis mitral', `En blanco en la tabla de la fuente ${K8(903)}`, `Disfunción ventricular, ventrículo con sobrecarga de presión, dependencia del ductus ${K8(903)}`],
    ['Regurgitante', 'Anomalía de Ebstein; causas secundarias', `En blanco en la tabla de la fuente ${K8(903)}`, `Ventrículo con sobrecarga de volumen; ICC ${K8(903)}`]
  ])}
  <p>Cinco defectos, es decir, la CIV, la CIA y el DAP no complicados, la estenosis pulmonar y la coartación, suponen el 60% de todas las CC. ${K8(905)} La mayor parte del 40% restante son lesiones de mezcla, obstrucciones complicadas y cortocircuitos de derecha a izquierda; en ellos la morbilidad y la mortalidad son claramente mayores. ${K8(905)}</p>
  <p>Incluso en una cardiopatía aislada suele verse afectado todo el sistema cardiopulmonar. ${K8(903)} Los cambios miocárdicos dejan al ventrículo expuesto a la isquemia y a la insuficiencia intraoperatorias. ${K8(903)} Anatomía de las lesiones y objetivos anestésicos: <a href="#/dersler/klinik/03g">Cardiopatías congénitas</a>.</p>
  <div class="note plain"><b>Nota del Atlas.</b> La Tabla 78.1 del libro muestra el flujo pulmonar con «↑» en el cortocircuito de derecha a izquierda y «generalmente ↓» en las lesiones de mezcla; las flechas contradicen el texto. ${K8('903–904')} El texto del mismo capítulo dice que en el cortocircuito de derecha a izquierda el flujo disminuye y que en una lesión de mezcla con salida abierta suele aumentar en exceso. ${K8('903–904')}</div>
</section>

<section class="wrap blk ders-sec" id="kl37a-sant">
  <h2>Cortocircuitos: dirección, tamaño y qué ocurre al cerrarlos</h2>
  <p class="intro">La CIA y la CIV son cortocircuitos intracardiacos; el DAP, extracardiaco. ${K8(904)} La dirección del cortocircuito la determinan las resistencias de ambos lados y el tamaño del orificio; en la aurícula también intervienen la distensibilidad ventricular y la función de la válvula AV. ${K8(904)} En la CIV y el DAP no restrictivos, lo decisivo es la diferencia entre la RVP y la RVS. ${K8(904)}</p>
  ${sekil('popoff', 'Carga del ventrículo izquierdo al cerrar la CIV', `Esquema. Las columnas muestran el volumen sistólico relativo y la tensión de pared. El fallo precoz es raro. ${K8(904)}`)}
  <div class="cols">
    <div class="card">
      <h3>De izquierda a derecha: RVP &lt; RVS</h3>
      <p>Un cortocircuito grande y una RVP baja causan tres problemas: ${K8(904)}</p>
      <ol>
        <li>Congestión pulmonar. ${K8(904)}</li>
        <li>Mayor trabajo del ventrículo izquierdo por la sobrecarga de volumen. ${K8(904)}</li>
        <li>RVP que sube de forma progresiva por el flujo excesivo. ${K8(904)}</li>
      </ol>
      <p>El ventrículo se dilata, la distensibilidad diastólica disminuye, el lecho venoso se llena y aparece pronto la ICC. ${K8(904)} Como el lactante solo puede aumentar su gasto de forma limitada, un cortocircuito amplio también puede alterar la perfusión sistémica. ${K8(904)}</p>
    </div>
    <div class="card">
      <h3>De derecha a izquierda: resistencia vascular pulmonar o de la salida del ventrículo derecho &gt; RVS</h3>
      <p>El obstáculo está en los vasos pulmonares o en la salida del ventrículo derecho. ${K8(904)} Hay dos problemas: ${K8(904)}</p>
      <ol>
        <li>Flujo pulmonar reducido: hipoxemia y cianosis. ${K8(904)}</li>
        <li>Impedancia creciente a la eyección del ventrículo derecho: al final, disfunción e insuficiencia. ${K8(904)}</li>
      </ol>
      <p>La elevación pura de la RVP se ve en la hipertensión pulmonar persistente del neonato y en el Eisenmenger. ${K8(904)} Lo más frecuente es una RVP baja con obstrucción proximal de la salida; el ejemplo clásico es la TF. ${K8(904)}</p>
    </div>
  </div>
  <p>En el cortocircuito de derecha a izquierda, la perfusión sistémica suele ser normal mientras la hipoxemia no se agrave hasta alterar el aporte tisular de oxígeno. ${K8(904)} La sobrecarga de presión aislada, al contrario que la de volumen, solo suele llevar el ventrículo a la insuficiencia al cabo de años. ${K8(904)}</p>
  <p><b>Tras cerrar la CIV.</b> En la CIV hemodinámicamente significativa, la necesidad de volumen sistólico del ventrículo izquierdo suele disminuir de inmediato. ${K8(904)} En raras ocasiones, al desaparecer la vía de descarga de baja resistencia hacia el pulmón, el ventrículo dilatado trabaja solo contra la RVS; la tensión de pared aumenta de golpe y la insuficiencia puede empeorar en el posoperatorio temprano. ${K8(904)}</p>
  <p><b>Si no se repara.</b> La RVP sube de forma progresiva; los cambios arteriolares pueden llegar a una enfermedad vascular pulmonar obstructiva irreversible. ${K8(904)} En fases tempranas se retrasa la regresión de la capa muscular de la túnica media y empiezan los cambios de la íntima. ${K8(902)} Inversión del cortocircuito: <a href="#/dersler/klinik/03g">Eisenmenger</a>.</p>
</section>

<section class="wrap blk ders-sec" id="kl37a-karisim">
  <h2>Lesiones de mezcla: circulación en paralelo</h2>
  <p class="intro">Es el grupo más grande de CC cianóticas. ${K8(904)} El grado de mezcla es tan alto que las saturaciones de las arterias sistémica y pulmonar se aproximan; las circulaciones funcionan en paralelo, no en serie. ${K8(904)}</p>
  ${sekil('paralel', 'Reparto del flujo en la fisiología de ventrículo único', `Modelo esquemático; la fuente no da cifras objetivo de Q̇p/Q̇s ni de saturación. ${K8(904)}`)}
  <p>La relación entre el flujo pulmonar y el sistémico (Q̇p/Q̇s) no depende del tamaño del cortocircuito, sino por completo de las resistencias vasculares o de la obstrucción de la salida. ${K8(904)}</p>
  ${tablo(['Situación', '¿Adónde va el flujo?', 'Consecuencia'], [
    ['Salida abierta, RVS &gt; RVP (típico)', 'Al pulmón', `Flujo pulmonar excesivo, sobrecarga de volumen ventricular, RVP creciente con el tiempo ${K8(904)}`],
    ['Salida abierta, RVP &gt; RVS', 'A la circulación sistémica', `Disminución marcada del flujo pulmonar e hipoxemia; el cuadro puede ser episódico en lesiones ductales como el SCIH ${K8(904)}`],
    ['Obstrucción de la salida del ventrículo izquierdo', 'Al pulmón', `La perfusión sistémica puede alterarse ${K8(904)}`],
    ['Obstrucción de la salida del ventrículo derecho', 'Según la obstrucción', `Varía desde un flujo equilibrado hasta un flujo pulmonar muy reducido ${K8(904)}`]
  ])}
  <p>Ejemplos típicos: tronco arterioso, ventrículo único, drenaje venoso pulmonar anómalo total, atresia pulmonar con CIV grande y aurícula única. ${K8(904)} El ventrículo derecho de doble salida sigue la misma regla si su salida está abierta. ${K8(904)}</p>
</section>

<section class="wrap blk ders-sec" id="kl37a-obstruktif">
  <h2>Lesiones obstructivas y regurgitantes; dependencia del ductus</h2>
  <p class="intro">En la obstrucción crítica, el ductus sustituye al lado cerrado. ${K8('904–905')} En la obstrucción izquierda alimenta el cuerpo; en la derecha, el pulmón. ${K8('904–905')}</p>
  ${sekil('duktus', '¿Qué lecho vascular alimenta el ductus?', `El esquema muestra ejemplos de SCIH con atresia aórtica y de atresia pulmonar con septo íntegro. El ECG es representativo y no indica la frecuencia de ectopia. ${K8(905)}`)}
  ${tablo(['', 'Obstrucción crítica del corazón izquierdo', 'Obstrucción crítica del corazón derecho'], [
    ['Lesiones dependientes del ductus', `Coartación aórtica, arco aórtico interrumpido, SCIH, estenosis aórtica crítica ${K8(904)}`, `Atresia pulmonar, estenosis pulmonar crítica, estenosis subpulmonar grave + CIV, atresia tricuspídea + estenosis pulmonar ${K8(904)}`],
    ['Flujo por el ductus', `Del ventrículo derecho a la aorta, sangre desaturada ${K8(905)}`, `De la aorta a la arteria pulmonar ${K8(905)}`],
    ['Ventrículo', `Insuficiencia avanzada del ventrículo izquierdo ${K8(905)}`, `Disfunción del ventrículo derecho ${K8(905)}`],
    ['Perfusión', `Hipotensión sistémica; en la atresia aórtica las coronarias se llenan de forma retrógrada desde la aorta descendente, su perfusión se altera y aumenta la ectopia ventricular ${K8(905)}`, `El flujo pulmonar disminuye ${K8(905)}`],
    ['Hallazgo común', `Hipoxemia sistémica ${K8(905)}`, `Hipoxemia sistémica ${K8(905)}`]
  ])}
  <p>En la lesión grave, el ventrículo proximal a la obstrucción presenta sobrecarga de presión, es pequeño o muestra disfunción grave. ${K8(905)} Los ejemplos extremos son la atresia aórtica (SCIH) y la atresia pulmonar con septo íntegro: el ventrículo hipoplásico no participa en la circulación. ${K8(905)} Es más razonable manejarlos como un ventrículo único de fisiología de mezcla dominante. ${K8(905)}</p>
  <p>En la estenosis aórtica, la estenosis pulmonar y la coartación leves a moderadas se desarrolla compensación; el niño suele permanecer asintomático durante años. ${K8(905)}</p>
  <p>Las <b>válvulas regurgitantes</b> son raras como defecto primario. ${K8(905)} El único ejemplo puro que aparece en el neonato es la malformación de Ebstein de la válvula tricúspide. ${K8(905)} La insuficiencia acompaña sobre todo al canal AV incompleto o parcial, al tronco arterioso y a la TF sin válvula pulmonar. ${K8(905)} La sobrecarga de volumen lleva al ventrículo a la dilatación y a la insuficiencia. ${K8(905)}</p>
</section>

<section class="wrap blk ders-sec" id="kl37a-kronik">
  <h2>Consecuencias crónicas: el ventrículo adopta la forma de la carga</h2>
  <p class="intro">La corrección total es rara. ${K8(905)} La mayoría de las reparaciones son paliativas. ${K8(905)} La mayor parte de las lesiones residuales carece de importancia clínica. ${K8(905)} Las lesiones residuales y las secuelas pueden afectar de por vida al ventrículo, al sistema de conducción, al sistema nervioso central y al flujo pulmonar; deben buscarse en cada nueva anestesia y reflejarse en el plan. ${K8(905)}</p>
  ${sekil('remodel', 'La sobrecarga de presión engrosa la pared y la de volumen dilata la cavidad', `Datos de cateterismo y ecocardiografía de 30 adolescentes y adultos (media ± dispersión de la fuente; * P = 0,01). ${K8(906)}`)}
  ${tablo(['Ventrículo izquierdo', 'Normal', 'Sobrecarga de presión', 'Sobrecarga de volumen'], [
    ['Presión sistólica', '117 ± 7', '220* ± 6', `139 ± 7 ${K8(906)}`],
    ['Presión telediastólica', '10 ± 1', '23* ± 3', `24* ± 2 ${K8(906)}`],
    ['Grosor de pared (h)', '0,8 ± 0,1', '1,5* ± 0,1', `1,1* ± 0,1 ${K8(906)}`],
    ['Radio (r)', '2,4 ± 0,1', '2,8 ± 0,2', `3,3* ± 0,1 ${K8(906)}`],
    ['h/r', '0,34 ± 0,02', '0,58* ± 0,05', `0,34 ± 0,02 ${K8(906)}`],
    ['Estrés parietal sistólico máximo', '151 ± 14', '161 ± 24', `175 ± 7 ${K8(906)}`],
    ['Estrés parietal telediastólico', '17 ± 2', '23 ± 3', `41* ± 3 ${K8(906)}`]
  ])}
  <div class="note plain"><b>Nota del Atlas.</b> El pie de figura del libro da el grosor de pared en «mm». ${K8(906)} Aunque las cifras parecen más coherentes en cm, como la unidad no se pudo verificar, h y r se muestran con los valores impresos, sin conversión. ${K8(906)}</div>
  <p>El remodelado empieza en el útero. ${K8(905)} El estrés de pared produce hiperplasia e hipertrofia de los miocitos y la masa aumenta; el cambio de geometría altera la sístole y la diástole. ${K8(905)} En la TF se ven hipertrofia del ventrículo derecho y un ventrículo izquierdo muy pequeño; en la estenosis aórtica, hipertrofia grave del ventrículo izquierdo con el septo desplazado hacia la derecha. ${K8(905)}</p>
  <ul>
    <li><b>¿Cuál es más dañina?</b> La compensación de la sobrecarga de presión altera menos la función, sobre todo la diastólica, que la de volumen. ${K8(906)} Por eso, en las obstrucciones aisladas del neonato que no requieren tratamiento, la ICC aparece tardíamente. ${K8(906)}</li>
    <li><b>TF operada.</b> La sobrecarga de volumen de la insuficiencia pulmonar se asocia con insuficiencia crónica del ventrículo derecho más a menudo que la sobrecarga de presión de la estenosis residual. ${K8(906)} La peor combinación es añadir una sobrecarga de presión a un ventrículo dilatado y con sobrecarga de volumen: por ejemplo, insuficiencia pulmonar y estenosis de una rama de la arteria pulmonar. ${K8(906)}</li>
    <li><b>La sobrecarga de presión tampoco es inocente.</b> Si es crónica o grave, el miocardio hipertrófico queda mal nutrido; la isquemia y la proliferación de fibroblastos alteran de forma permanente la estructura y la función. ${K8(906)}</li>
    <li><b>Fuentes.</b> La alteración ventricular en reposo y en el ejercicio nace de la sobrecarga crónica, de la isquemia repetida y de las secuelas quirúrgicas (ventriculotomía, alteración de la irrigación coronaria, protección miocárdica insuficiente). ${K8(906)}</li>
    <li><b>Hipoxemia crónica.</b> El flujo sanguíneo se dirige al corazón, al cerebro y al riñón; el lecho esplácnico, la piel, el músculo y el hueso reciben menos. ${K8(906)} El trabajo respiratorio aumenta. ${K8(906)} Eritrocitosis y coagulación: <a href="#/dersler/klinik/03g">Hipoxemia crónica</a>.</li>
  </ul>
</section>

<section class="wrap blk ders-sec" id="kl37a-sendrom">
  <h2>Síndromes: valoración conjunta de la vía aérea, el ritmo y el corazón</h2>
  <p class="intro">El nombre del síndrome plantea tres preguntas: ¿es difícil la vía aérea?, ¿hay riesgo de arritmia?, ¿qué lesión cardiaca cabe esperar? ${K8(907)} El síndrome asociado también influye en el resultado a largo plazo. ${K8(906)}</p>
  ${sekil('havayolu', '¿Cómo dificultan estos tres rasgos anatómicos el manejo de la vía aérea?', `Las imágenes muestran el rasgo; no son el retrato de un síndrome concreto. ${K8(907)}`)}
  ${tablo(['Síndrome con problema de vía aérea', 'Lesión cardiaca', 'Vía aérea'], [
    ['CHARGE', 'CIV, CIA, DAP, TF', `Micrognatia; posible vía aérea difícil ${K8(907)}`],
    ['Edwards (trisomía 18)', 'CIV, CIA, DAP', `Micrognatia, boca pequeña; intubación difícil ${K8(907)}`],
    ['DiGeorge (microdeleción 22q11.2)', 'Arco aórtico, conotruncal', `Tráquea corta; tendencia a la intubación endobronquial ${K8(907)}`],
    ['Goldenhar', 'CIV, DAP, TF, coartación', `Hipoplasia de maxilar y mandíbula, anomalías de las vértebras cervicales; intubación difícil ${K8(907)}`],
    ['Hurler (mucopolisacaridosis tipo 1)', 'Enfermedad valvular múltiple, enfermedad arterial coronaria, miocardiopatía', `Macroglosia, cuello corto; intubación extremadamente difícil ${K8(907)}`],
    ['Noonan', 'Estenosis pulmonar (EP), CIA, miocardiopatía', `Puede haber cuello corto y alado y micrognatia (véase la corrección más abajo); intubación difícil ${K8(907)}`],
    ['Turner (monosomía X)', 'Obstrucción de la salida del ventrículo izquierdo, estenosis aórtica, SCIH, coartación', `Micrognatia, cuello alado; intubación difícil ${K8(907)}`],
    ['Asociación VATER', 'CIV, TF, CIA, DAP', `Intubación potencialmente difícil ${K8(907)}`]
  ])}
  ${tablo(['Trastorno con riesgo de arritmia', 'Problema de ritmo esperado'], [
    ['Síndrome de QT largo', `Torsades de pointes, muerte cardiaca súbita ${K8(907)}`],
    ['Síndrome de Brugada', `Taquicardia/fibrilación ventricular, muerte cardiaca súbita ${K8(907)}`],
    ['Displasia arritmogénica del ventrículo derecho', `Taquicardia ventricular, muerte cardiaca súbita ${K8(907)}`],
    ['Taquicardia ventricular polimórfica catecolaminérgica', `Taquicardia ventricular polimórfica, muerte cardiaca súbita ${K8(907)}`],
    ['Síndrome de Wolff–Parkinson–White', `Taquicardia supraventricular ${K8(907)}`],
    ['Lupus materno', `Bloqueo cardiaco completo congénito en el neonato ${K8(907)}`]
  ])}
  ${tablo(['Trastorno cromosómico', 'Alteración', 'Lesión cardiaca'], [
    ['Down', 'Trisomía 21', `CIV, CIA, canal AV completo ${K8(907)}`],
    ['Edwards', 'Trisomía 18', `CIV, CIA, DAP ${K8(907)}`],
    ['Patau', 'Trisomía 13', `CIV, DAP, CIA ${K8(907)}`],
    ['Turner', 'Monosomía X', `Obstrucción de la salida del ventrículo izquierdo, estenosis aórtica, SCIH, coartación ${K8(907)}`],
    ['3p y 8p', 'Deleción 3p, 8p', `Canal AV completo ${K8(907)}`],
    ['Cri du chat', 'Deleción 5p (véase la corrección más abajo)', `Variable ${K8(907)}`],
    ['9p', 'Deleción 9p', `CIV, DAP, EP ${K8(907)}`],
    ['Williams', '7q11 microdeleción', `Estenosis supravalvular aórtica y pulmonar, estenosis de las ramas de la arteria pulmonar ${K8(907)}`],
    ['Miller–Dieker', '17p13.3 microdeleción', `TF, CIV, EP ${K8(907)}`],
    ['Smith–Magenis', 'No indicado en el libro', `No indicado en el libro ${K8(907)}`]
  ])}
  <p><b>CHARGE</b>: coloboma, corazón, atresia de coanas, retraso del crecimiento, anomalías genitales y del oído. <b>VATER</b>: defectos vertebrales, ano imperforado, fístula traqueoesofágica, displasia radial y renal. ${K8(907)}</p>
  <div class="note plain"><b>Nota del Atlas.</b> La tabla del libro indica la deleción 4p para el cri du chat y macrognatia para Noonan. ${K8(907)} El cri du chat tiene una deleción 5p y en Noonan puede verse micrognatia. ${K8(907)}</div>
</section>

<section class="wrap blk ders-sec" id="kl37a-cerrahi">
  <h2>Cirugía: corregir o encauzar, pero en el momento adecuado</h2>
  <p class="intro">Las deficiencias anatómicas pueden limitar la reparación completa. ${K8(906)} En ese caso suele elegirse la paliación. ${K8(906)} El momento lo determinan la necesidad médica, la edad, la anatomía y la experiencia del equipo. ${K8(906)}</p>
  ${sekil('zamanlama', 'Ventana quirúrgica mientras baja la RVP', `La curva de RVP y la anchura de las ventanas son esquemáticas; «primeras semanas» y «unas semanas o meses» proceden de la fuente. ${K8('902, 906')}`)}
  <ul>
    <li><b>En el periodo neonatal:</b> defectos dependientes del ductus (atresia pulmonar, SCIH, arco aórtico interrumpido, estenosis aórtica y pulmonar críticas). ${K8(906)}</li>
    <li><b>En las primeras semanas:</b> intercambio arterial en la transposición de las grandes arterias. ${K8(906)} Una RVP alta mantiene elevada la presión sistólica del ventrículo izquierdo; la función ventricular puede preservarse mejor. ${K8(906)}</li>
    <li><b>Cuando la RVP ha descendido:</b> si se esperan unas semanas o meses en la TF y en el defecto del canal AV, la fisiología posoperatoria puede ser más estable. ${K8(906)}</li>
    <li><b>Situaciones en que puede considerarse retrasar la reparación:</b> TF con ramificación coronaria anómala o con CIV múltiples; transposición con CIV y obstrucción grave de la salida del ventrículo izquierdo. ${K8(907)}</li>
  </ul>
  <div class="cols">
    <div class="card">
      <h3>Cinco objetivos quirúrgicos</h3>
      <ol>
        <li>Separar fisiológicamente la circulación sistémica y la pulmonar. ${K8(906)}</li>
        <li>Eliminar la obstrucción de la salida. ${K8(906)}</li>
        <li>Preservar o recuperar la masa y la función ventricular. ${K8(906)}</li>
        <li>Normalizar la esperanza de vida. ${K8(906)}</li>
        <li>Preservar la calidad de vida. ${K8(906)}</li>
      </ol>
    </div>
    <div class="card">
      <h3>Tres vías de paliación</h3>
      <ul>
        <li><b>Aumentar el flujo pulmonar:</b> derivaciones de Blalock–Taussig, central y de Glenn; reconstrucción de la salida pulmonar; ampliación de la CIV. ${K8(906)}</li>
        <li><b>Reducir el flujo pulmonar:</b> bandaje de la arteria pulmonar, ligadura del DAP. ${K8(906)}</li>
        <li><b>Aumentar la mezcla:</b> septostomía auricular (con balón, quirúrgica, de Blalock–Hanlon). ${K8(906)}</li>
      </ul>
    </div>
  </div>
  <p>En los ejemplos de paliación del libro, las estructuras que pueden faltar o ser hipoplásicas son: en la atresia pulmonar, el ventrículo derecho y la arteria pulmonar; en la atresia tricuspídea, el ventrículo derecho y la válvula tricúspide; en el SCIH, el ventrículo izquierdo hipoplásico con atresia aórtica; en la atresia mitral, el ventrículo izquierdo; en el ventrículo único, uno de los dos ventrículos. ${K8(906)}</p>
  ${tablo(['Defecto', 'Paliativo en K8', 'Reparación completa en K8'], [
    ['TOF', '—', `Cierre de la CIV y parche de la vía de salida del ventrículo derecho ${K8(908)}`],
    ['TF y atresia pulmonar o anomalía de la arteria coronaria derecha', `La derivación y Rastelli figuran juntos en la tabla. ${K8(908)} La correspondencia de filas es incierta. ${K8(908)}`, '—'],
    ['SCIH', `Norwood I / trasplante ${K8(908)}`, '—'],
    ['Transposición de las grandes arterias', `Si la anatomía coronaria es problemática, intercambio auricular (Senning) ${K8(908)}`, `Intercambio arterial ${K8(908)}`],
    ['Atresia tricuspídea; atresia pulmonar (con CIV o septo íntegro)', `Derivación, después Fontan ${K8(908)}`, '—'],
    ['Ventrículo único', `Bandaje si las arterias pulmonares son normales, derivación si son pequeñas; después Fontan ${K8(908)}`, '—'],
    ['Estenosis aórtica crítica', '—', `Valvulotomía aórtica ${K8(908)}`],
    ['Arco aórtico interrumpido', '—', `Anastomosis terminoterminal, colgajo subclavio invertido o injerto tubular ${K8(908)}`],
    ['Drenaje venoso pulmonar anómalo total', '—', `Conexión de las venas pulmonares con la aurícula izquierda ${K8(908)}`],
    ['Tronco arterioso', '—', `Conducto ventrículo derecho–arteria pulmonar (VD–AP) y cierre de la CIV ${K8(908)}`],
    ['Canal AV', '—', `Reparación de las hendiduras valvulares, cierre de la CIA con parche, anclaje de las válvulas al parche ${K8(908)}`]
  ])}
  <p>El libro subraya la tendencia a reparar en la lactancia. ${K8(907)} El objetivo es reducir la carga del tratamiento médico prolongado y de las paliaciones repetidas. ${K8(907)} La corrección temprana debería reducir la sobrecarga ventricular, la cianosis y la enfermedad vascular pulmonar; la plasticidad del órgano del lactante también puede proteger. ${K8(908)}</p>
  <p><b>Lecciones a largo plazo.</b> La insuficiencia del ventrículo derecho tras el Mustard en la transposición dio lugar al intercambio arterial. ${K8(908)} En la TF, para evitar la insuficiencia pulmonar permanente, puede conservarse la válvula mediante un abordaje transauricular–transpulmonar. ${K8(908)} Si se desarrolla insuficiencia, el homoinjerto pulmonar temprano es una opción. ${K8(908)}</p>
</section>

<section class="wrap blk ders-sec" id="kl37a-evre">
  <h2>Norwood–Glenn–Fontan: de la circulación en paralelo a la circulación en serie</h2>
  <p class="intro">En el SCIH, el ventrículo derecho alimenta al principio el cuerpo y el pulmón en paralelo. ${K8('904–905')} La paliación escalonada deja el ventrículo para el cuerpo y conecta el retorno venoso, paso a paso, directamente con el pulmón. ${K8('908–909')}</p>
  ${sekil('evre', 'Recorrido de la sangre en tres etapas', `El esquema muestra las direcciones del flujo. V es el único ventrículo funcional. La fuente no da edad, presión ni saturación para las etapas. ${K8('908–909')}`)}
  <p>La anatomía de las etapas y las condiciones de presión del Glenn y el Fontan están en la lección <a href="#/dersler/klinik/03g">Cardiopatías congénitas</a>. Lo que añade Miller son los detalles que cambian el resultado:</p>
  ${tablo(['Etapa', 'Fuente del flujo pulmonar', 'Punto que influye en el resultado'], [
    ['1. Norwood', 'Derivación de Blalock–Taussig modificada (DBTm) o conducto VD–AP', `Reconstrucción del arco y perfusión coronaria ${K8(908)}`],
    ['2. Anastomosis cavopulmonar superior (Glenn)', 'Vena cava superior', `Etapa intermedia que precede al Fontan ${K8(909)}`],
    ['3. Finalización del Fontan', 'Retorno venoso sistémico', `Fenestración entre las aurículas derecha e izquierda; ultrafiltración modificada (UFM), al menos en los primeros años ${K8(909)}`]
  ])}
  <h3>Etapa 1: ¿derivación o conducto?</h3>
  ${sekil('stage1', 'DBTm y conducto VD–AP', `Anatomía tras el Norwood; las vistas comparan la fuente de la derivación. ${K8(908)}`)}
  <ul>
    <li><b>La DBTm</b> va de una arteria sistémica a la arteria pulmonar. ${K8(908)} La sangre también se fuga al pulmón en la diástole. ${K8(908)}</li>
    <li><b>El conducto VD–AP</b> elimina esta fuga diastólica. ${K8(908)} La presión diastólica sube, el trabajo del miocardio disminuye y la perfusión miocárdica puede mejorar. ${K8(908)}</li>
    <li><b>Resultado.</b> En el ensayo aleatorizado de la Pediatric Heart Network, completado en 2008, la supervivencia temprana fue mejor en el grupo del conducto. ${K8(908)} A largo plazo no se pudo demostrar esta diferencia. ${K8(908)}</li>
    <li><b>Coste.</b> Se desconoce el efecto a largo plazo de la ventriculotomía derecha en un corazón de ventrículo único. ${K8(908)}</li>
  </ul>
  <h3>El límite y el futuro del Fontan</h3>
  <p>El Fontan, diseñado para la atresia tricuspídea, se usa hoy en diversos corazones de ventrículo único, incluido el SCIH. ${K8(909)} Su extensión a defectos complejos considerados inoperables aumentó al principio la morbilidad y la mortalidad. ${K8(909)} El escalonamiento, la fenestración y la UFM invirtieron esta tendencia. ${K8(909)}</p>
  <p>Con la edad pueden aparecer <b>arritmia refractaria, insuficiencia del ventrículo único, enteropatía pierdeproteínas y bronquitis plástica</b>. ${K8(909)} La mayoría de estos adultos reciben atención en un programa conjunto de pediatría y medicina de adultos y requieren un seguimiento multidisciplinar estrecho. ${K8(909)} Con incisiones miocárdicas más pequeñas y suturas más precisas, se espera que disminuyan la disfunción ventricular, las arritmias y la obstrucción residual. ${K8(909)}</p>
</section>

<section class="wrap blk ders-sec" id="kl37a-perfuzyon">
  <h2>Perfusión cerebral y de los órganos en la reparación del arco</h2>
  <p class="intro">La perfusión de tres regiones alimenta por separado el cerebro, el corazón y la mitad inferior del cuerpo. ${K8(908)}</p>
  ${sekil('ucbolge', 'Perfusión de tres regiones: cánulas y territorio perfundido', `Las velocidades de flujo y el trazado de saturación son esquemáticos. No se muestra un orden obligatorio de intervenciones. ${K8(908)}`)}
  <ul>
    <li><b>Tres vías.</b> El cerebro recibe flujo continuo por la cánula de la arteria innominada; las coronarias y la aorta torácica distal se alimentan directamente. ${K8(908)}</li>
    <li><b>Técnica.</b> El arco se repara de distal a proximal, en normotermia. ${K8(908)} En teoría se acortan los tiempos de isquemia coronaria y esplénica; disminuyen la disfunción cardiaca, el daño de los órganos abdominales y el efecto hematológico de la hipotermia. ${K8(908)}</li>
    <li><b>¿Por qué el cerebro?</b> En el paciente con CC, el flujo sanguíneo cerebral puede estar reducido ya antes de la operación; un valor bajo se asocia con leucomalacia periventricular. ${K8(908)}</li>
    <li><b>Monitorización.</b> Algunos centros miden de forma rutinaria el índice de saturación regional de oxígeno cerebral y la velocidad de flujo con Doppler transcraneal durante la perfusión cerebral regional de bajo flujo. ${K8(908)}</li>
  </ul>
  <div class="card">
    <h3>Si disminuye la saturación cerebral o el flujo sanguíneo</h3>
    <p>El libro menciona un descenso superior al 20%. ${K8(908)} Como la expresión «límite inferior» de la traducción no aclara el valor de referencia, esta proporción no puede usarse por sí sola como umbral de tratamiento. ${K8(908)} Las intervenciones descritas en el libro son las siguientes: ${K8(908)}</p>
    <ul>
      <li>Aumentar la presión de perfusión media. ${K8(908)}</li>
      <li>Transfundir hematíes. ${K8(908)}</li>
      <li>Mantener la PaCO<sub>2</sub> en el límite superior para lograr vasodilatación cerebral. ${K8(908)}</li>
    </ul>
  </div>
  <p>En el paciente pequeño, la reparación compleja suele exigir de todos modos una CEC con hipotermia profunda a 18 °C y parada circulatoria total; sus efectos sobre los órganos se tratan en <a href="#/dersler/klinik/37c">37c</a>. ${K8(909)}</p>
</section>

<section class="wrap blk ders-sec" id="kl37a-p1">
  <h2>Part I · Práctica de MTF (verdadero o falso múltiple)</h2>
  <p class="intro">Tres preguntas sobre la fisiología neonatal, los grupos de lesiones y la paliación escalonada; evalúe cada afirmación por separado.</p>
  <div data-viz="mtf" data-q="kl37a-1"></div>
  <div data-viz="mtf" data-q="kl37a-2"></div>
  <div data-viz="mtf" data-q="kl37a-3"></div>
</section>

<section class="wrap blk ders-sec" id="kl37a-p2">
  <h2>Part II · SOE 3 · Anestesia clínica</h2>
  <div class="card soe-soru">
    <h3>Pregunta inicial</h3>
    <p>Un neonato con síndrome del corazón izquierdo hipoplásico y atresia aórtica se prepara para la operación de etapa 1 (Norwood). ${K8('905, 908')} Explique la circulación de este lactante, qué puede alterarla y cómo la modificará la operación.</p>
  </div>
  <h3>Esquema de respuesta</h3>
  <ol class="iskelet">
    <li><b>Clasificación.</b> Lesión dependiente del ductus que obstruye el corazón izquierdo; en la práctica, ventrículo único con fisiología de mezcla. ${K8(905)} El ventrículo izquierdo no contribuye a la circulación. ${K8(905)}</li>
    <li><b>Vía del flujo.</b> El ventrículo derecho envía sangre desaturada por el ductus a la aorta; las coronarias se llenan de forma retrógrada. ${K8(905)} Para mantener abierto el ductus puede usarse prostaglandina E1. ${K8(900)}</li>
    <li><b>Equilibrio.</b> Las dos circulaciones están en paralelo. ${K8(904)} Si la RVP baja, el flujo pulmonar aumenta, aparece sobrecarga de volumen y la perfusión sistémica puede alterarse; si la RVP sube, la hipoxemia se profundiza. ${K8(904)} Elijo los fármacos y la ventilación según este equilibrio. ${K8(900)}</li>
    <li><b>Corazón neonatal.</b> El gasto cardiaco depende de la frecuencia cardiaca; por encima de 7–10 mm Hg el volumen aporta poco beneficio. ${K8(901)} Monitorizo el calcio ionizado. ${K8(901)} Para un volumen sistólico eficaz puede hacer falta un nivel normal, a veces alto. ${K8(901)}</li>
    <li><b>Etapa 1.</b> Se reconstruye el arco; el flujo pulmonar procede de la DBTm o del conducto VD–AP. ${K8(908)} El conducto evita la fuga diastólica y protege la perfusión coronaria; se desconoce el efecto a largo plazo de la ventriculotomía. ${K8(908)}</li>
    <li><b>Cerebro.</b> Puede planificarse la perfusión regional o de tres regiones. ${K8(908)} Si la saturación cerebral o el flujo disminuyen de forma notable, valoro aumentar la presión de perfusión media, transfundir hematíes y mantener la PaCO<sub>2</sub> en el límite superior. ${K8(908)}</li>
    <li><b>Hoja de ruta.</b> Las etapas siguientes son la anastomosis cavopulmonar superior y el Fontan. ${K8(909)} La fenestración es una opción. ${K8(909)} Hablo con la familia del riesgo de arritmia, insuficiencia ventricular, enteropatía pierdeproteínas y bronquitis plástica. ${K8(909)}</li>
  </ol>
  <div class="note"><b>Dibuje/Explique.</b> Dibuje primero dos circuitos en paralelo que parten de un ventrículo único: pulmón y cuerpo. ${K8('904, 909')} Escriba RVP y RVS en las ramas y engrose las flechas para mostrar las dos direcciones del desequilibrio. ${K8('904, 909')} Al lado, dibuje el circuito en serie de Fontan: ventrículo → cuerpo → venas → pulmón → aurícula. ${K8('904, 909')}</div>
  <div class="note plain"><b>Posibles preguntas adicionales.</b> (1) ¿Cómo se distinguen los eventos que inician el cortocircuito de derecha a izquierda en el foramen oval y en el ductus? ${K8(902)} (2) ¿Por qué puede empeorar el ventrículo tras cerrar una CIV? ${K8(904)} (3) ¿Por qué se hace el intercambio arterial en la transposición durante las primeras semanas? ${K8(906)} (4) En la TF operada, ¿qué combinación de cargas es la más peligrosa? ${K8(906)} (5) En un lactante con DiGeorge, ¿por qué la posición del tubo exige una atención especial? ${K8(907)}</div>
</section>

<section class="wrap blk ders-sec" id="kl37a-ozet">
  <h2>Resumen</h2>
  <ul class="ozet">
    <li>La hipoxemia y la acidosis elevan la RVP; el flujo a través del foramen oval y del ductus puede invertirse y pasar de derecha a izquierda. ${K8(902)} La prostaglandina E1 puede mantener abierto el ductus. ${K8(900)}</li>
    <li>En el neonato, cuando la presión de llenado supera 7–10 mm Hg, el gasto depende sobre todo de la frecuencia cardiaca; el corazón depende del calcio extracelular. ${K8(901)}</li>
    <li>Cuatro grupos (cortocircuito, mezcla, obstrucción, insuficiencia) producen tres cargas: volumen, presión, hipoxemia. ${K8(903)}</li>
    <li>En una lesión de mezcla, el Q̇p/Q̇s lo determinan la resistencia o la obstrucción de la salida, no el tamaño del cortocircuito. ${K8(904)}</li>
    <li>Con sobrecarga de presión, h/r pasa de 0,34 a 0,58; con sobrecarga de volumen, h/r no cambia y el estrés parietal telediastólico sube de 17 a 41. ${K8(906)}</li>
    <li>En Hurler la intubación es extremadamente difícil; en DiGeorge la tráquea corta puede llevar a una intubación endobronquial. ${K8(907)}</li>
    <li>El conducto VD–AP evita la fuga diastólica; la ventaja de supervivencia temprana frente a la DBTm en el ensayo no pudo demostrarse a largo plazo. ${K8(908)}</li>
    <li>El escalonamiento, la fenestración auricular y la UFM mejoraron los resultados del Fontan; los problemas tardíos son la arritmia, la insuficiencia ventricular, la enteropatía pierdeproteínas y la bronquitis plástica. ${K8(909)}</li>
  </ul>
  <div data-viz="tamam" data-modul="klinik" data-bolum="37a"></div>
  <nav class="ders-gec" aria-label="Entre lecciones">
    <a href="#/dersler/klinik/36e">← Bloqueos pediátricos de tronco, cabeza y cuello, y ARIV</a>
    <a href="#/dersler/klinik/37b">Siguiente: Valoración preoperatoria, monitorización con ETE/NIRS y farmacocinética de los fármacos →</a>
  </nav>
</section>`
  };

  function soru(no, kok, kaynak, onermeler) {
    return { no, kok, kaynak, kagit: 'Paper B · Anestesia clínica', onermeler: onermeler.map(([t, d, n]) => ({ t, d, n })) };
  }

  VERI.sorular['kl37a-1'] = soru(1, '¿Cuáles de las siguientes afirmaciones sobre la fisiología cardiocirculatoria del neonato y del prematuro son correctas?', 'K8 C2 B78 · Fisiología del desarrollo', [
    ['En el neonato, elevar la presión de llenado izquierda por encima de 10 mm Hg aumenta de forma notable el volumen sistólico.', false, 'Falso. El aumento de la precarga es eficaz en el intervalo de 1–7 mm Hg; por encima de 7–10 mm Hg el volumen sistólico apenas aumenta [[K8 C2 s. 901]].'],
    ['El miocardio neonatal depende más del calcio extracelular que el miocardio adulto.', true, 'Verdadero. El sistema de transporte de calcio está poco desarrollado; puede hacer falta calcio ionizado normal o incluso alto [[K8 C2 s. 901]].'],
    ['El descenso adicional de la RVP en los 2 meses siguientes al nacimiento se debe a la regresión del músculo liso de las arteriolas pulmonares.', true, 'Verdadero. El primer gran descenso se debe a la expansión del pulmón y al aumento de la PaO₂ [[K8 C2 s. 902]].'],
    ['En el neonato, la dobutamina aumenta de forma notable el rendimiento cardiaco.', false, 'Falso. El tono en reposo es alto y la reserva escasa; la dobutamina y la isoprenalina solo producen un aumento leve [[K8 C2 s. 901]].'],
    ['En el prematuro, los episodios de apnea tras la anestesia pueden durar hasta 48 h.', true, 'Verdadero. La corrección de la anemia, la monitorización continua y la cafeína intravenosa son opciones [[K8 C2 s. 902]].']
  ]);

  VERI.sorular['kl37a-2'] = soru(2, '¿Cuáles de las siguientes afirmaciones sobre la fisiología de las lesiones cardiacas congénitas son correctas?', 'K8 C2 B78 · Clasificación fisiológica', [
    ['En el corazón izquierdo hipoplásico con atresia aórtica, el ductus alimenta la circulación sistémica con sangre desaturada procedente del ventrículo derecho.', true, 'Verdadero. En la atresia aórtica las coronarias se llenan con flujo retrógrado desde la aorta descendente [[K8 C2 s. 905]].'],
    ['En las lesiones de mezcla, el Q̇p/Q̇s depende sobre todo del tamaño del cortocircuito.', false, 'Falso. Es independiente del tamaño del cortocircuito; lo determinan la resistencia vascular o la obstrucción de la vía de salida [[K8 C2 s. 904]].'],
    ['En la estenosis pulmonar crítica, el cierre del ductus interrumpe el flujo sistémico y no afecta al flujo pulmonar.', false, 'Falso. En esta lesión el ductus aporta el flujo pulmonar [[K8 C2 s. 904–905]].'],
    ['En la sobrecarga de presión, la relación entre el grosor de pared y el radio del ventrículo izquierdo (h/r) aumenta respecto a lo normal.', true, 'Verdadero. La relación pasa de 0,34 a 0,58 y el estrés parietal sistólico máximo se mantiene en el rango normal [[K8 C2 s. 906]].'],
    ['Las valvulopatías regurgitantes son el grupo más frecuente de defectos cardiacos congénitos primarios.', false, 'Falso. Son raras como defecto primario; el único ejemplo puro que aparece en el neonato es la malformación de Ebstein [[K8 C2 s. 905]].']
  ]);

  VERI.sorular['kl37a-3'] = soru(3, '¿Cuáles de las siguientes afirmaciones sobre los síndromes, el momento quirúrgico y la paliación escalonada son correctas?', 'K8 C2 B78 · Síndromes y cirugía', [
    ['En la secuencia de DiGeorge, la tráquea corta predispone a la intubación endobronquial.', true, 'Verdadero. Las lesiones cardiacas se sitúan en el arco aórtico y en la región conotruncal [[K8 C2 s. 907]].'],
    ['En la transposición, si el intercambio arterial se realiza en las primeras semanas de vida, la función del ventrículo izquierdo puede preservarse mejor.', true, 'Verdadero. En esta etapa, una RVP alta mantiene elevada la presión sistólica del ventrículo izquierdo [[K8 C2 s. 906]].'],
    ['En el Norwood de etapa 1, el conducto VD–AP deja escapar más sangre al pulmón en la diástole que la DBTm.', false, 'Falso. El conducto elimina la fuga diastólica; la presión diastólica sube y mejora la perfusión miocárdica [[K8 C2 s. 908]].'],
    ['La enteropatía pierdeproteínas y la bronquitis plástica son complicaciones tardías tras el Fontan.', true, 'Verdadero. También pueden aparecer arritmias refractarias e insuficiencia del ventrículo único [[K8 C2 s. 909]].'],
    ['El bandaje de la arteria pulmonar es una intervención paliativa que reduce el flujo sanguíneo pulmonar.', true, 'Verdadero. La ligadura del DAP pertenece al mismo grupo; las derivaciones de Blalock–Taussig y de Glenn, en cambio, aumentan el flujo [[K8 C2 s. 906]].']
  ]);
})();
