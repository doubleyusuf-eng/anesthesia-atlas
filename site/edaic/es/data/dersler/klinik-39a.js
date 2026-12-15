VERI.sorular = VERI.sorular || {};
(function () {
  'use strict';

  const K8 = (s) => `[[K8 C2 s. ${s}]]`;
  const sekil = (id, baslik, alt = '') =>
    `<div class="viz"><div class="viz-head"><h3>${baslik}</h3></div><div data-viz="kl39a_${id}"></div><p class="viz-cap" aria-live="polite"></p>${alt ? `<p class="viz-foot">${alt}</p>` : ''}</div>`;

  const NAV = [
    ['aday', 'Candidato y compatibilidad'],
    ['sdbh', 'La carga de la ERT'],
    ['kah', 'Cribado de EAC'],
    ['gun', 'Día de la operación e inducción'],
    ['greft', 'Del clamp a la reperfusión'],
    ['dgf', 'El injerto no produce orina'],
    ['nakildisi', 'Cirugía no relacionada con el trasplante'],
    ['turler', 'SPK, PAK, PTA'],
    ['phazirlik', 'Candidato a trasplante pancreático'],
    ['drenaj', 'Cirugía del páncreas'],
    ['glukoz', 'Glucosa y clamp'],
    ['kayip', 'Páncreas: posoperatorio'],
    ['p1', 'Part I'],
    ['p2', 'Part II'],
    ['ozet', 'Resumen']
  ];

  SAYFALAR['dersler/klinik/39a'] = {
    grup: 'dersler',
    eyebrow: 'Anestesia clínica · Capítulo 39 · Lección 39a · Suplemento de Miller',
    baslik: 'Trasplante renal en profundidad (retraso de la función del injerto [DGF], cirugía no relacionada con el trasplante) y trasplante de páncreas / trasplante simultáneo de riñón y páncreas (SPK)',
    lede: `En el trasplante renal dos cosas son decisivas: detectar de antemano la enfermedad coronaria silente y mantener la presión de perfusión del injerto cuando se abre el clamp. ${K8('400, 404')} El trasplante de páncreas añade una tercera: el injerto puede liberar insulina en minutos y hay que reajustar el control de la glucemia. ${K8('411–412')}`,
    html: `
<nav class="wrap ders-nav" aria-label="En esta lección">${NAV.map(([id, ad], i) => `<button type="button" data-scroll="kl39a-${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="kl39a-aday">
  <h2>¿Quién es el candidato y de dónde viene el órgano?</h2>
  <p class="intro">El riñón es el órgano que más se trasplanta. ${K8(400)} Sea cual sea la causa, la enfermedad renal terminal (ERT) es indicación de trasplante. ${K8(403)} En el periodo que recoge el libro, los receptores son de más edad que antes y presentan más enfermedades crónicas. ${K8(400)}</p>
  ${sekil('neden', 'La diabetes representa una proporción creciente de la lista de espera', `Lista de espera de adultos en EE. UU. ${K8(403)} Los puntos son valores aproximados leídos de la curva. ${K8(403)}`)}
  <p>En el paciente joven predominan las enfermedades glomerulares, congénitas y poliquísticas. ${K8(403)} En EE. UU. las causas más frecuentes son las nefropatías por hipertensión arterial y por diabetes. ${K8(403)} El fallo del injerto es también una indicación creciente: en 2015, el 16% de los candidatos de la lista esperaba un nuevo trasplante. ${K8(403)}</p>

  <h3>La oferta va por detrás de la demanda</h3>
  <div class="tbl-wrap"><table class="tbl">
    <thead><tr><th>Criterio</th><th>Valor en el libro</th></tr></thead>
    <tbody>
      <tr><td>Trasplantes de órganos, mundo 2015 / EE. UU. 2016</td><td>126.670 / 33.610 ${K8(400)}</td></tr>
      <tr><td>Proporción del riñón, mundo 2015 / EE. UU. 2016</td><td>67% / 56,7% ${K8(401)}</td></tr>
      <tr><td>Riñón–páncreas / páncreas aislado, EE. UU. 2016</td><td>2,4% / 0,6% ${K8(401)}</td></tr>
      <tr><td>ERT, EE. UU. a finales de 2015</td><td>703.243 pacientes (aumento del 3,4% respecto al año anterior); el 30% tiene un injerto funcionante ${K8(402)}</td></tr>
      <tr><td>Trasplante renal, EE. UU. 2016</td><td>19.060; el aumento procede del donante cadáver, con unos 5000 donantes vivos al año ${K8('402–403')}</td></tr>
      <tr><td>Lista de espera renal, EE. UU. 2016</td><td>Se añadieron 30.869 pacientes y se retiraron 33.291 ${K8(402)}</td></tr>
      <tr><td>Supervivencia a 1 año del injerto renal de donante cadáver</td><td>&gt;90% en EE. UU., Europa, Canadá y Australia/Nueva Zelanda ${K8(403)}</td></tr>
    </tbody>
  </table></div>
  <p>La fuente de donantes varía según el país: en muchos países de África y Asia se depende solo de la donación en vida, mientras que algunos países europeos se basan sobre todo en el donante cadáver. ${K8(402)} La supervivencia a cinco años del injerto renal de donante fallecido es algo mejor en Europa, Canadá y Australia/Nueva Zelanda que en EE. UU.; la razón no se conoce bien. ${K8(403)} Las vías para cerrar la brecha son las siguientes:</p>
  <ul>
    <li><strong>Donante vivo:</strong> la supervivencia del injerto es mejor que con un donante fallecido. ${K8(403)} En la <strong>donación cruzada</strong>, dos parejas donante–receptor incompatibles intercambian sus riñones y forman dos parejas compatibles. ${K8(403)}</li>
    <li><strong>Donante con criterios ampliados:</strong> injertos marginales obtenidos tras la muerte encefálica y donación tras la muerte cardiocirculatoria. ${K8(400)} Las técnicas de perfusión del injerto mejoran el resultado con órganos marginales. ${K8(400)}</li>
    <li><strong>Regla de reparto:</strong> el sistema estadounidense de 2014 aumentó el acceso de las minorías, del grupo sanguíneo B, de los muy sensibilizados y de quienes llevaban mucho tiempo en diálisis. ${K8(403)} En los primeros 18 meses el número de trasplantes aumentó un 7%. ${K8(403)} En los muy sensibilizados la tasa de trasplante se cuadruplicó en un año; la supervivencia del injerto a los 6 meses en este grupo se mantuvo igual que en los 11 años anteriores. ${K8('403, 409')}</li>
  </ul>

  <h3>La decisión de incluir en lista</h3>
  <p>El comité incluye a un nefrólogo, un cirujano de trasplante, un psiquiatra, un dietista y un trabajador social. ${K8(401)} Se plantean tres preguntas: ¿hay indicación de trasplante? ¿Impide el trasplante una enfermedad concomitante? ¿Puede el paciente, desde el punto de vista psíquico y social, soportar una operación de alto riesgo, la rehabilitación y la inmunosupresión prolongada? ${K8(401)} Se consulta al anestesiólogo en los siguientes candidatos: ${K8(401)}</p>
  <ul>
    <li>enfermedad cardiovascular o respiratoria importante, o fallo multiorgánico ${K8(401)}</li>
    <li>estado nutricional y funcional deficientes ${K8(401)}</li>
    <li>problemas de acceso vascular o riesgo anestésico conocido ${K8(401)}</li>
  </ul>
  <p>En el trasplante de órganos abdominales, algunos centros consideran contraindicaciones: enfermedad arterial coronaria (EAC) grave, hipertensión pulmonar moderada–grave, enfermedad metastásica, hipertensión intracraneal no controlada y sepsis no tratada. ${K8('401–402')} El consumo de alcohol o de sustancias y la falta de apoyo social que comprometa la adherencia al tratamiento son obstáculos psicosociales. ${K8(402)} La edad por sí sola no suele ser un obstáculo; lo son las enfermedades que se acumulan con ella. ${K8(402)} En el paciente crítico que tras el trasplante precisa soporte vital, vasopresores o diálisis, la supervivencia es baja. ${K8(401)}</p>

  <h3>Evaluación de la compatibilidad en tres pasos</h3>
  <ol>
    <li>Se establece la compatibilidad del grupo sanguíneo <strong>ABO</strong>. ${K8(408)}</li>
    <li>Se comparan los perfiles del antígeno leucocitario humano (<strong>HLA</strong>). ${K8('408–409')} El rechazo lo desencadena el sistema inmunitario del receptor al reconocer un HLA incompatible; con un riñón incompatible la pérdida del injerto sigue siendo mayor pese a la inmunosupresión moderna. ${K8('408–409')}</li>
    <li><strong>Prueba cruzada:</strong> antes de la operación se mezcla sangre del receptor con células del donante y se buscan anticuerpos frente a los antígenos del donante. ${K8(408)}</li>
  </ol>
  <p>En el donante cadáver, se busca la mejor compatibilidad comparando los perfiles HLA de los candidatos. ${K8(409)} En el donante vivo, la evaluación de la compatibilidad HLA finaliza mucho antes de la operación. ${K8(409)}</p>
</section>

<section class="wrap blk ders-sec" id="kl39a-sdbh">
  <h2>¿Cómo afecta la ERT al riesgo quirúrgico?</h2>
  <p class="intro">Los efectos orgánicos de la uremia y la diálisis se explican en <a href="#/dersler/klinik/11b">11b</a>. El corazón ocupa el primer lugar: el 35–40% de las muertes en hemodiálisis son cardiovasculares. ${K8('403–404')}</p>
  ${sekil('pht', '¿Cómo elevan la presión pulmonar el flujo de la fístula y la uremia?', `Los flujos son esquemáticos; la fuente no da cifras para esta relación. ${K8(405)}`)}
  <p>En los pacientes en diálisis la hipertensión pulmonar oculta ha llegado al 40% en una serie. ${K8(405)} Se asocia a una menor supervivencia, por lo que debe buscarse; puede remitir tras el trasplante. ${K8(405)}</p>
  <div class="cols">
    <div class="card">
      <h3>Corazón y vasos</h3>
      <ul>
        <li>La aterosclerosis se acelera y afecta a los vasos coronarios, cerebrales y periféricos. ${K8(404)} A medida que desciende la tasa de filtrado glomerular (TFG), aumenta el riesgo de muerte cardiaca. ${K8(404)}</li>
        <li>Los dos hallazgos ecocardiográficos más frecuentes son la hipertrofia concéntrica del ventrículo izquierdo y la disfunción diastólica. ${K8(404)} La sobrecarga de volumen pone de manifiesto la insuficiencia diastólica. ${K8(404)}</li>
        <li>También pueden verse miocardiopatía dilatada, pericarditis y derrame. ${K8(404)}</li>
        <li>La hipertensión arterial puede ser la causa de la ERT en el 30% de los pacientes; también puede ser su consecuencia, por hiperreninemia, hipervolemia y cambios vasculares renales. ${K8(404)}</li>
        <li><strong>Síndrome cardiorrenal:</strong> el fallo de un órgano altera al otro. ${K8(404)} El trasplante puede revertir la disfunción sistólica, la dilatación ventricular y la hipertrofia. ${K8(404)}</li>
      </ul>
    </div>
    <div class="card">
      <h3>Ritmo e ictus</h3>
      <ul>
        <li>La fibrilación auricular está presente en aproximadamente el 27% de los pacientes en hemodiálisis; se asocia a ictus, insuficiencia cardiaca y deterioro hemodinámico. ${K8(404)}</li>
        <li>En la ERT el riesgo de ictus es aproximadamente un 50% mayor que en la población general. ${K8(404)} En estos pacientes la decisión sobre la anticoagulación es difícil. ${K8(404)}</li>
        <li>La alteración electrolítica más grave es la hiperpotasemia. ${K8(403)} La acidosis cursa con un hiato aniónico elevado, por acumulación de ácidos orgánicos. ${K8(403)}</li>
      </ul>
    </div>
    <div class="card">
      <h3>Hemorragia y trombosis en un mismo paciente</h3>
      <ul>
        <li>La actividad, la adhesión y la agregación plaquetarias disminuyen. ${K8(404)}</li>
        <li>En el mismo paciente el fibrinógeno está alto y la antitrombina baja; se añaden trombofilia adquirida y cambios endoteliales. ${K8(404)} Se observan trombosis venosa profunda, tromboembolia pulmonar y trombosis de la fístula y del catéter. ${K8(404)}</li>
        <li>La mayoría de estos cambios mejoran tras el trasplante. ${K8(404)}</li>
        <li>La anemia por déficit de eritropoyetina es normocrómica normocítica; el déficit de hierro, la inflamación y la fibrosis de la médula ósea la agravan. ${K8(404)} El libro indica que con fármacos estimulantes de la eritropoyesis y hierro la hemoglobina puede llegar a 11–12 g/dL. ${K8(404)}</li>
      </ul>
    </div>
    <div class="card">
      <h3>Estómago y nervios</h3>
      <ul>
        <li>El estómago puede estar lleno cualquiera que sea la hora de la última comida. ${K8(404)} La dispepsia afecta al 50–70% de los pacientes en hemodiálisis; la diabetes y la obesidad retrasan aún más el vaciamiento. ${K8(404)}</li>
        <li>En los pacientes en diálisis, la neuropatía periférica afecta al 90% y la disfunción autonómica a cerca del 50%: hipotensión ortostática, arritmias y dismotilidad gástrica. ${K8(404)}</li>
        <li>La asterixis, las convulsiones y las alteraciones mentales son raras con diálisis regular. ${K8(404)} El tratamiento más eficaz de los hallazgos neurológicos es el trasplante. ${K8(404)}</li>
      </ul>
    </div>
  </div>
  <div class="note"><b>Nota del Atlas.</b> El libro indica que en la uremia disminuye la producción del factor de von Willebrand y del factor VIII. ${K8(404)} En la uremia la función plaquetaria puede estar alterada mientras que los niveles del factor de von Willebrand y del factor VIII pueden ser altos.</div>
</section>

<section class="wrap blk ders-sec" id="kl39a-kah">
  <h2>¿Cómo se busca la enfermedad coronaria silente?</h2>
  <p class="intro">El objetivo principal de la evaluación cardiaca es la cardiopatía isquémica oculta. ${K8(404)} El algoritmo general atiende a la capacidad funcional; la declaración sobre trasplante, al número de factores de riesgo. ${K8(405)} Las dos vías pueden llevar a decisiones distintas para un mismo paciente. ${K8(405)}</p>
  ${sekil('tarama', 'El mismo candidato, dos guías: ¿se indica la prueba?', K8(405))}
  <div class="cols">
    <div class="card">
      <h3>2014 ACC/AHA: cirugía no cardiaca</h3>
      <p>Se evalúan por pasos la EAC o los factores de riesgo, el riesgo clínico y quirúrgico, y la capacidad funcional. ${K8(405)} En el algoritmo que recoge el libro, si la capacidad es de 4–10 MET o &gt;10 MET no se recomienda otra prueba. ${K8(405)} Si es &lt;4 MET o desconocida, puede considerarse una prueba de isquemia. ${K8(405)} Detalle: <a href="#/dersler/klinik/03a">03a</a>.</p>
    </div>
    <div class="card">
      <h3>2012 AHA/ACC: candidato a trasplante</h3>
      <p>Con independencia del estado funcional, se considera una prueba no invasiva si hay <strong>tres o más</strong> de estos ocho factores: ${K8(405)}</p>
      <ul>
        <li>enfermedad cardiovascular conocida, diabetes, hipertensión arterial, dislipidemia ${K8(405)}</li>
        <li>diálisis &gt;1 año, edad &gt;60, tabaquismo, hipertrofia del ventrículo izquierdo ${K8(405)}</li>
      </ul>
    </div>
  </div>
  <h3>¿Por qué puede engañar el equivalente metabólico (MET)?</h3>
  <p>La mayoría de los pacientes con ERT ya no puede hacer ejercicio por pérdida de condición física. ${K8(405)} Una capacidad baja en MET no indica necesariamente una causa cardiaca. ${K8(405)} La propia insuficiencia renal es un factor de riesgo de EAC. ${K8(405)} Tampoco los síntomas son fiables: en el infarto agudo de miocardio, el dolor torácico se presentó en el 44% de los pacientes en diálisis y en el 68% de los que no recibían diálisis. ${K8(405)} De los candidatos asintomáticos con isquemia demostrada en una prueba no invasiva, solo una pequeña parte fue detectada con la guía de 2014. ${K8(405)}</p>
  <h3>Limitaciones de las pruebas de isquemia</h3>
  <div class="tbl-wrap"><table class="tbl">
    <thead><tr><th>Prueba</th><th>Problema en la ERT</th></tr></thead>
    <tbody>
      <tr><td>Imagen de perfusión miocárdica</td><td>En el diabético disminuye la respuesta al vasodilatador coronario; falso negativo ${K8(405)}</td></tr>
      <tr><td>Ecocardiografía de estrés con dobutamina</td><td>La incompetencia cronotrópica impide alcanzar la frecuencia cardiaca objetivo ${K8(405)}</td></tr>
      <tr><td>Ecocardiografía de estrés</td><td>La hipertrofia del ventrículo izquierdo enmascara el movimiento paradójico de la pared ${K8(405)}</td></tr>
    </tbody>
  </table></div>
  <p>El libro señala que también puede considerarse una prueba no invasiva en candidatos asintomáticos con varios factores de riesgo de EAC. ${K8(405)} Una prueba positiva aporta información pronóstica. ${K8(405)} La isquemia inducible o el daño miocárdico aumentan de forma notable el riesgo de muerte cardiaca. ${K8(405)} No existe un único enfoque estándar validado; se evalúan por pasos los antecedentes, los signos de cardiopatía, el estado funcional y los factores de riesgo. ${K8(405)}</p>
  <ul>
    <li><strong>ECG:</strong> es la prueba inicial adecuada en la mayoría de los candidatos, sobre todo si tienen &gt;40 años. ${K8(405)} Debe realizarse si hay EAC conocida, enfermedad vascular periférica o síntomas cardiacos. ${K8(405)}</li>
    <li><strong>Ecocardiografía transtorácica:</strong> es adecuada en la mayoría de los candidatos; muestra la estructura, la función de ambos ventrículos y la presión pulmonar. ${K8(405)} En la hipertensión pulmonar grave puede ser necesario un cateterismo cardiaco derecho. ${K8(405)}</li>
    <li><strong>Mientras espera en lista:</strong> en el paciente asintomático no se recomienda una prueba periódica sistemática. ${K8(406)} En la cardiopatía conocida se realiza una evaluación regular, aunque su frecuencia no está definida. ${K8(406)}</li>
  </ul>
  <div class="note"><b>Nota del Atlas.</b> La guía ACC/AHA de 2014 que recoge el libro ${K8(405)} ha sido sustituida por la guía AHA/ACC de 2024. La prueba de estrés puede considerarse en pacientes seleccionados con capacidad baja o desconocida y riesgo perioperatorio alto, si su resultado va a cambiar el manejo.</div>
</section>

<section class="wrap blk ders-sec" id="kl39a-gun">
  <h2>Día de la operación: potasio, peso seco, estómago lleno</h2>
  <p class="intro">El riñón de cadáver tolera aproximadamente 24 horas de isquemia fría. ${K8(404)} Por eso el trasplante se considera urgente; con un donante vivo, en cambio, hay tiempo para una evaluación detallada. ${K8(404)} El tiempo que indica K7 y los fundamentos del trasplante: <a href="#/dersler/klinik/12b">12b</a>.</p>
  ${sekil('potasyum', '¿Cómo cambia el potasio tras la succinilcolina?', `El aumento y su duración proceden de K8. ${K8(406)} La curva es esquemática y la línea de 5,5 mEq/L sirve para evaluar la concentración basal. ${K8(406)}`)}

  <h3>Lista de comprobación</h3>
  <ul>
    <li><strong>Diálisis:</strong> se mantiene el programa y, si es posible, se realiza justo antes de la operación. ${K8(406)}</li>
    <li><strong>Laboratorio:</strong> electrolitos, hemograma completo, plaquetas. ${K8(406)} Si el potasio está alto, sobre todo si hay cambios en el ECG, considere aplazar la operación o dializar de urgencia. ${K8(406)}</li>
    <li><strong>Volumen:</strong> compare el peso de hoy con el peso seco. ${K8(406)} Si es mayor, hay riesgo de sobrecarga e insuficiencia cardiaca congestiva; si hay signos de sobrecarga, se requiere diálisis urgente. ${K8(406)} El cambio ortostático, la hipotensión en reposo y la taquicardia pueden indicar una hipovolemia grave. ${K8(406)}</li>
    <li><strong>Glucosa:</strong> se mide ese día, se suspenden los antidiabéticos orales y, en la hiperglucemia grave, se inicia insulina con mediciones seriadas. ${K8(406)} El objetivo que recoge K8 es 110–160 mg/dL y el umbral para iniciar insulina es &gt;180 mg/dL. ${K8(406)} No se ha demostrado el beneficio de un control estricto en el trasplante; existe riesgo de hipoglucemia. ${K8(406)}</li>
    <li><strong>Sangre:</strong> se dispone de concentrado de hematíes con pruebas cruzadas. ${K8(406)} La hemorragia masiva no es frecuente, pero, como se abren vasos grandes, puede ser súbita y catastrófica. ${K8(406)}</li>
    <li><strong>Corazón:</strong> si hay cardiopatía conocida o cambio de síntomas, valore con ecografía a pie de cama los ventrículos, las válvulas y el pericardio. ${K8(406)}</li>
    <li><strong>Fármacos:</strong> hay pocos datos específicos del trasplante sobre betabloqueantes, estatinas, agonistas α<sub>2</sub>, antagonistas del calcio e IECA; se siguen las recomendaciones generales de ACC/AHA. ${K8(406)} Se indica al paciente qué fármaco debe tomar. ${K8(406)} En el trasplante de donante fallecido, la urgencia limita el tiempo disponible para planificar el tratamiento antihipertensivo preoperatorio. ${K8(406)}</li>
  </ul>

  <h3>Inducción</h3>
  <p>El método preferido es la anestesia general endotraqueal; por el riesgo de aspiración se realiza una inducción de secuencia rápida. ${K8(406)} Antes puede considerarse un antiácido oral sin partículas y un antagonista H<sub>2</sub> intravenoso. ${K8(406)}</p>
  <div class="tbl-wrap"><table class="tbl">
    <thead><tr><th>Opción</th><th>¿Cuándo y cómo?</th></tr></thead>
    <tbody>
      <tr><td>Succinilcolina</td><td>Si el potasio está dentro de los límites normales (generalmente &lt;5,5 mEq/L), puede usarse a dosis estándar. ${K8(406)} El aumento es de 0,5–1,0 mEq/L y dura 10–15 min; igual que en el paciente con función renal normal. ${K8(406)}</td></tr>
      <tr><td>Rocuronio 0,8–1,2 mg/kg IV</td><td>Inducción de secuencia rápida modificada si hay hiperpotasemia u otra contraindicación. ${K8(406)} Su efecto se prolonga. ${K8(406)}</td></tr>
    </tbody>
  </table></div>
  <p>En la inducción con propofol, las condiciones de intubación de ambos son similares (metaanálisis de 26 estudios). ${K8(406)} En el hipertenso crónico la respuesta a la laringoscopia puede ser exagerada; se titula un agente de acción corta o un opioide. ${K8(406)} Entre la intubación y la incisión, en cambio, puede aparecer hipotensión, sobre todo en el paciente hipovolémico tras la diálisis o que recibe un bloqueante del sistema renina–angiotensina. ${K8(406)}</p>

  <h3>Monitorización y accesos</h3>
  <ul>
    <li>En un receptor joven y sano puede bastar la monitorización estándar no invasiva. ${K8(407)} En la hipertensión no controlada, la EAC o la insuficiencia cardiaca es útil un catéter arterial. ${K8(407)}</li>
    <li>El catéter radial se coloca en el brazo <strong>contrario</strong> a la fístula. ${K8(407)} Aun así, se valora el riesgo de comprometer el lugar de una futura fístula. ${K8(407)}</li>
    <li><strong>Está contraindicada la canalización de la arteria femoral del lado del injerto:</strong> el hematoma o la trombosis dañan el injerto. ${K8(407)}</li>
    <li>La presión venosa central no muestra de forma fiable la respuesta a líquidos. ${K8(407)} La vía central sirve para líquidos, inmunosupresores, fármacos vasoactivos, toma de muestras y, con un catéter adecuado, diálisis urgente en el paciente sin fístula ni catéter de diálisis; muchos centros no la colocan de forma sistemática. ${K8(407)}</li>
    <li>En la EAC avanzada, la disfunción ventricular o la hipertensión pulmonar puede considerarse un catéter de arteria pulmonar o una ecocardiografía transesofágica. ${K8(407)}</li>
    <li>Es imprescindible un acceso venoso de gran calibre. ${K8(407)} Las fístulas y la trombosis venosa central pueden dificultar su colocación. ${K8(407)}</li>
  </ul>

  <h3>Mantenimiento</h3>
  <p>La elección de fármacos con la función renal alterada está en <a href="#/dersler/klinik/11a">11a</a> y <a href="#/dersler/klinik/11c">11c</a>. Resumen para el trasplante:</p>
  <ul>
    <li><strong>Volátil:</strong> el desflurano y el isoflurano no son nefrotóxicos. ${K8(407)} A pesar de la preocupación por el fluoruro y el compuesto A, no se ha demostrado que el sevoflurano sea perjudicial en pacientes con insuficiencia renal; es una opción razonable. ${K8(407)}</li>
    <li><strong>Opioide:</strong> fentanilo, sufentanilo, alfentanilo y remifentanilo son adecuados. ${K8(407)} Los metabolitos activos de la morfina, la oxicodona y la petidina se acumulan. ${K8(407)}</li>
    <li><strong>Relajante muscular:</strong> se prefiere el cisatracurio. ${K8(407)} Se prolonga el efecto del vecuronio y del rocuronio; se evita el pancuronio. ${K8(407)} La recuperación es variable con cualquier fármaco; se monitoriza de cerca el bloqueo. ${K8(407)}</li>
  </ul>
</section>

<section class="wrap blk ders-sec" id="kl39a-greft">
  <h2>Del clamp a la reperfusión: la presión mantiene viable el injerto</h2>
  <p class="intro">Al abrir el clamp, la perfusión del injerto depende de la presión arterial del receptor. ${K8('407–408')} La hipotensión reduce la perfusión del injerto, acelera el daño isquémico y contribuye a la trombosis vascular. ${K8('407–408')}</p>
  ${sekil('greft', 'Vena, arteria, apertura del clamp, uréter: ¿qué fluye en cada paso?', `La presión, el flujo, el volumen de orina y las respuestas a los fármacos son esquemáticos. ${K8('407–408')}`)}
  <ol>
    <li><strong>Incisión:</strong> curvilínea, de 20–25 cm, desde la sínfisis del pubis hasta por encima de la espina ilíaca anterosuperior. ${K8(407)} El injerto se coloca de forma extraperitoneal en la fosa ilíaca derecha o izquierda. ${K8(407)} Suele elegirse el lado derecho. ${K8(407)} En la incisión y la disección puede haber una respuesta hemodinámica exagerada; se titulan la analgesia, la profundidad y la relajación. ${K8(407)}</li>
    <li><strong>Antes del clamp</strong> puede administrarse heparina. ${K8(407)}</li>
    <li><strong>Primero la vena:</strong> se clampa la vena ilíaca externa y se realiza una anastomosis terminolateral de la vena renal. ${K8(407)} <strong>Después la arteria:</strong> anastomosis terminolateral con la arteria ilíaca externa. ${K8(407)}</li>
    <li><strong>Durante la anastomosis</strong> se repone el volumen con cristaloide equilibrado. ${K8(407)} El libro describe el uso de furosemida y manitol antes de la reperfusión para estimular la diuresis. ${K8(407)} El manitol, junto con un volumen suficiente, reduce la probabilidad de necrosis tubular aguda. ${K8(407)}</li>
    <li><strong>Se abre el clamp:</strong> puede hacer falta más volumen. ${K8('407–408')} Raramente se produce una hemorragia aguda que requiere transfusión. ${K8('407–408')}</li>
    <li><strong>El uréter</strong> se sutura a la vejiga. ${K8(408)} La vejiga se llena con suero salino con antibiótico mediante una sonda Foley de tres vías; puede colocarse una endoprótesis ureteral temporal. ${K8(408)}</li>
  </ol>
  <h3>Hipotensión en la reperfusión</h3>
  <p>Según el libro, al reducir la dosis del anestésico volátil y aumentar el volumen intravascular, la perfusión mejora en la mayoría de los pacientes. ${K8(408)} K8 indica que, por la preocupación por la vasoconstricción renal, generalmente se evitan los vasopresores adrenérgicos. ${K8(408)} Si no hay respuesta a los líquidos, sobre todo en el paciente de alto riesgo, puede ser necesario aumentar el gasto cardiaco. ${K8(408)} La monitorización invasiva es valiosa. ${K8(408)} Puede hacer falta un inotrópico, pero no hay consenso sobre cuál elegir. ${K8(408)}</p>
  <h3>Despertar</h3>
  <ul>
    <li>Mantenga el bloqueo hasta cerrar la fascia; el esfuerzo y la tos pueden dañar el injerto y las anastomosis. ${K8(408)}</li>
    <li>Monitorice el bloqueo y reviértalo por completo. ${K8(408)} El sugammadex es eficaz en la ERT; su complejo se elimina por el riñón, el aclaramiento disminuye y puede eliminarse con la diálisis. ${K8(408)} El libro señala que su seguridad en este grupo aún no se ha demostrado. ${K8(408)}</li>
    <li>Se sigue considerando que el estómago está lleno: extube cuando el paciente esté lo bastante despierto para proteger la vía aérea. ${K8(408)} El despertar puede retrasarse; la respuesta a los opioides y a los sedantes puede ser exagerada. ${K8(408)} Ajuste la dosis de un fármaco de acción corta para controlar la respuesta hipertensiva. ${K8(408)}</li>
  </ul>
</section>

<section class="wrap blk ders-sec" id="kl39a-dgf">
  <h2>El injerto no produce orina: ¿función retrasada o causa corregible?</h2>
  <p class="intro">En la fase precoz, la diuresis permite vigilar la función del injerto. ${K8(408)} Ante una disminución brusca, se busca la causa con rapidez. ${K8(408)}</p>
  ${sekil('idrar', '¿Dónde se interrumpió el flujo?', `La diuresis y el flujo vascular se muestran de forma cualitativa. ${K8('407–408')}`)}
  <div class="tbl-wrap"><table class="tbl">
    <thead><tr><th>Localización del problema</th><th>Causa</th><th>Primera medida</th></tr></thead>
    <tbody>
      <tr><td>Prerrenal</td><td>Hipovolemia, perfusión baja ${K8(408)}</td><td>Reanimación agresiva con volumen; si es necesario, monitorización invasiva ${K8(408)}</td></tr>
      <tr><td>El propio injerto</td><td>Daño isquémico, necrosis tubular aguda ${K8('407–408')}</td><td>Mantener la presión de perfusión ${K8(408)}</td></tr>
      <tr><td>Vaso</td><td>Trombosis vascular ${K8(408)}</td><td>Evaluación rápida; es una complicación quirúrgica ${K8(408)}</td></tr>
      <tr><td>Posrenal</td><td>Problema técnico en la anastomosis ureteral ${K8(408)}</td><td>Puede ser necesaria una exploración quirúrgica precoz ${K8(408)}</td></tr>
    </tbody>
  </table></div>
  <div class="note"><b>Nota del Atlas.</b> En este apartado el libro asocia la función retrasada del injerto, en el páncreas, con la hiperglucemia tras la reperfusión. ${K8(412)} En el riñón, la definición habitual es la necesidad de diálisis durante la primera semana tras el trasplante (retraso de la función del injerto, DGF por sus siglas en inglés).</div>
  <h3>Cuadro posoperatorio</h3>
  <ul>
    <li>Las complicaciones quirúrgicas son la trombosis vascular, el hematoma de la herida y la infección. ${K8(408)} También aparecen problemas cardiovasculares, pulmonares y gastrointestinales; en un centro, la tasa de complicaciones graves a los 90 días es del 15%. ${K8(408)}</li>
    <li>Tras la extubación se requiere una vigilancia estrecha en la unidad de recuperación. ${K8(408)} En la cardiopatía o neumopatía avanzada puede ser necesaria la UCI. ${K8(408)} El ingreso en UCI es del 6% (un solo centro), mucho menos que en el trasplante hepático y de riñón–páncreas. ${K8(408)} La mortalidad de los ingresados, en cambio, es mayor que la de otros pacientes de UCI. ${K8(408)}</li>
    <li>El dolor crónico y la dependencia de opioides pueden dificultar la analgesia. ${K8(408)} El dolor es muy variable; el 40–60% de los pacientes en diálisis ya tiene dolor crónico. ${K8(408)} La analgesia controlada por el paciente con un opioide sintético sin metabolito activo suele iniciarse en la unidad de recuperación y dura 24–48 horas. ${K8(408)} Con la mayoría de los opioides es necesario reducir la dosis. ${K8(408)}</li>
    <li>La epidural ha resultado eficaz, pero la coagulopatía urémica y la preocupación por la hipotensión limitan su uso. ${K8(408)} Los estudios aleatorizados sobre el bloqueo del plano del músculo transverso del abdomen muestran resultados dispares. ${K8(408)}</li>
  </ul>
</section>

<section class="wrap blk ders-sec" id="kl39a-nakildisi">
  <h2>Un paciente con trasplante renal acude a otra operación</h2>
  <p class="intro">Aunque la creatinina parezca casi normal, la TFG suele estar baja y el efecto de los fármacos de eliminación renal se prolonga. ${K8(409)}</p>
  ${sekil('gfr', '¿Hasta dónde baja la TFG del injerto con los años?', `Es una hipótesis de descenso lineal; el intervalo de velocidad procede de la fuente y usted elige la TFG inicial. ${K8(409)}`)}
  <p>Tras un trasplante con éxito, la mayoría de los pacientes con una TFG superior a 30 mL/min tiene enfermedad renal crónica en estadio 2–3. ${K8(409)} La pérdida es de 1,4–2,4 mL/min al año; la mortalidad aumenta a medida que el injerto se deteriora. ${K8(409)}</p>
  <h3>Cinco preguntas antes de la operación</h3>
  <ol>
    <li><strong>¿Funciona el injerto?</strong> Revise los registros de nefrología y las pruebas renales. ${K8(409)}</li>
    <li><strong>¿Hay rechazo?</strong> Se reconoce por el empeoramiento de la función del órgano y puede aumentar la morbilidad quirúrgica. ${K8(409)} Antes de una cirugía no relacionada con el trasplante, <strong>descártelo siempre</strong>. ${K8(409)}</li>
    <li><strong>¿Cómo está el corazón?</strong> El trasplante reduce el riesgo, pero la enfermedad cardiovascular sigue siendo la causa de muerte más frecuente. ${K8(409)} No hay recomendaciones específicas para los trasplantados; las pruebas se guían por ACC/AHA. ${K8(409)}</li>
    <li><strong>¿Hay infección?</strong> El riesgo de infección oportunista y comunitaria es permanente; el libro cita como más frecuente la infección por citomegalovirus (CMV). ${K8(409)}</li>
    <li><strong>¿Qué más ha cambiado?</strong> El riesgo de neoplasia maligna, anemia y osteodistrofia es alto. ${K8(409)}</li>
  </ol>
  <p>La inmunosupresión favorece la aparición de hiperlipidemia, hipertensión arterial y diabetes; la EAC previa puede progresar. ${K8(409)} En los trasplantados, la hipertensión arterial es del 92%, la hiperlipidemia del 66%, la diabetes del 41% y la obesidad del 38%. ${K8(409)} En datos de diez centros, se documentó EAC en el 20% de los pacientes con enfermedad renal crónica. ${K8(409)}</p>
  <h3>Plan anestésico</h3>
  <ul>
    <li>La anestesia general, regional o local con sedación puede aplicarse con seguridad. ${K8(409)}</li>
    <li>Si la función hepática y renal es suficiente, la mayoría de los anestésicos es segura. ${K8(409)} No administre fármacos nefrotóxicos. ${K8(409)}</li>
    <li>K8 recomienda sangre CMV negativa para el receptor CMV negativo; la transmisión es rara pero evitable. ${K8(409)}</li>
  </ul>
</section>

<section class="wrap blk ders-sec" id="kl39a-turler">
  <h2>Trasplante de páncreas: ¿a quién y en qué orden?</h2>
  <p class="intro">Un trasplante de páncreas con éxito puede proporcionar, en la diabetes dependiente de insulina, una fuente permanente de insulina endógena y normoglucemia. ${K8('400, 410')} La pregunta que define el tipo es si el paciente necesita también un riñón. ${K8(410)}</p>
  ${sekil('turler', '¿Qué se coloca en el receptor en las cuatro opciones?', K8('409–412'))}
  <div class="tbl-wrap"><table class="tbl">
    <thead><tr><th>Tipo</th><th>¿A quién?</th><th>Supervivencia del injerto a los 90 días (EE. UU. 2016)</th></tr></thead>
    <tbody>
      <tr><td><strong>SPK</strong> trasplante simultáneo de riñón y páncreas</td><td>Diabetes + ERT, candidato apto para trasplante renal ${K8(410)}</td><td>92% ${K8(409)}</td></tr>
      <tr><td><strong>PAK</strong> trasplante de páncreas tras el renal</td><td>Diabético con trasplante renal previo ${K8(410)}</td><td>92% ${K8(409)}</td></tr>
      <tr><td><strong>PTA</strong> páncreas aislado</td><td>Sin indicación de trasplante renal; con complicación metabólica grave, incluida la hipoglucemia inadvertida, o problemas para mantener el tratamiento con insulina y complicaciones graves de la diabetes ${K8(410)}</td><td>91% ${K8(409)}</td></tr>
      <tr><td><strong>Trasplante de islotes</strong></td><td>No es cirugía: las células β se administran en la vena porta con sedación y guía por imagen. ${K8(409)} El control glucémico es menos eficaz. ${K8(409)}</td><td>—</td></tr>
    </tbody>
  </table></div>
  <p>Generalmente se trasplanta el páncreas entero de un donante cadáver y, con menor frecuencia, el páncreas distal de un donante vivo. ${K8(409)} La compatibilidad se evalúa igual que en el trasplante renal: grupo sanguíneo, HLA y prueba cruzada durante la operación. ${K8(412)}</p>
  <ul>
    <li><strong>La mayoría de los receptores tiene diabetes tipo 1.</strong> Indicaciones raras: casos seleccionados de diabetes tipo 2, pancreatitis crónica o fibrosis quística con déficit endocrino, pancreatectomía total. ${K8(410)}</li>
    <li><strong>El límite de edad se flexibiliza.</strong> Antes se seleccionaba a los de &lt;40 años y en el SPK la supervivencia de los de &lt;50 años era mejor. ${K8('410, 412–413')} En estudios recientes de un solo centro el resultado es similar en los de &gt;50 años; en este grupo el número de trasplantes pasó de 185 a 240 en 2016 con el aumento de receptores con diabetes tipo 2. ${K8('410, 412–413')}</li>
    <li><strong>Beneficio en supervivencia:</strong> a largo plazo, el SPK reduce las complicaciones de la EAC. ${K8(410)} En el receptor de PTA con función renal normal, la supervivencia a largo plazo es igual que con insulina. ${K8(410)}</li>
    <li><strong>Ojos:</strong> en una parte importante de los receptores de PTA la retinopatía se enlentece o retrocede. ${K8(410)}</li>
  </ul>
  <p>El primer trasplante de páncreas con éxito fue en 1966. ${K8(409)} En EE. UU. el número, que alcanzó su máximo a principios de la década de 2000, descendió después. ${K8(409)} En 2016, con 1013 trasplantes, en su mayoría SPK (aumento del 7%), subió por primera vez en más de diez años. ${K8(409)} La causa probable es que en 2014 se abrió una lista de SPK independiente y que el riñón puede proceder del mismo donante. ${K8(409)} Los candidatos a trasplante pancreático tienen la misma prioridad para el páncreas, con independencia del tipo de trasplante. ${K8(409)} En EE. UU. se añadieron 957 candidatos a la lista en 2016. ${K8(409)}</p>
</section>

<section class="wrap blk ders-sec" id="kl39a-phazirlik">
  <h2>Candidato a trasplante pancreático: corazón, sistema nervioso autónomo, potasio</h2>
  <p class="intro">En la evaluación preoperatoria se buscan las complicaciones agudas y crónicas de la diabetes. ${K8(410)} En comparación con quienes no tienen diabetes, la EAC empieza antes, los síntomas son con más frecuencia atípicos y la mortalidad tras el infarto es mayor. ${K8(410)}</p>
  ${sekil('otonom', '¿Cómo se ve la inducción en el monitor en la neuropatía autonómica?', `Los trazados y el arco reflejo son esquemáticos. ${K8('406, 410–411')} La fuente no da cifras para la oscilación. ${K8('406, 410–411')}`)}
  <p>Cuando coinciden diabetes, ERT, cardiopatía y neuropatía autonómica, la frecuencia cardiaca y la presión pueden oscilar de forma marcada durante la inducción y la intubación. ${K8(411)} En esos minutos, el objetivo principal es la estabilidad hemodinámica. ${K8(411)} Manejo perioperatorio general de la diabetes: <a href="#/dersler/klinik/14a">14a</a>.</p>
  <div class="cols">
    <div class="card">
      <h3>Complicaciones de la diabetes</h3>
      <ul>
        <li>insuficiencia renal 22%, infarto de miocardio 21% ${K8(410)}</li>
        <li>ceguera 16%, amputación de extremidad inferior 12%, ictus 10% ${K8(410)}</li>
        <li>neuropatía: gastroparesia, parestesias, úlceras, hipotensión ortostática, pulso y presión lábiles ${K8(410)}</li>
        <li>agudas: cetoacidosis, coma hiperosmolar no cetósico, hipoglucemia por insulina ${K8(410)}</li>
      </ul>
    </div>
    <div class="card">
      <h3>Antes de la operación</h3>
      <ul>
        <li>En todo candidato se investiga la presencia y la gravedad de la EAC; en el paciente seleccionado, prueba de isquemia, función ventricular y coronariografía. ${K8(410)} Si procede, se mantienen el betabloqueante y el hipolipemiante. ${K8(410)}</li>
        <li>La isquemia fría dura como máximo 24 horas; el procedimiento es urgente. ${K8(410)} Céntrese en los cambios recientes, como la cetoacidosis y la hipoglucemia. ${K8(410)}</li>
        <li>Registre la glucosa y la <strong>última dosis de insulina</strong>. ${K8(410)} En ayunas, la mayoría de los pacientes necesita una infusión de insulina a velocidad variable. ${K8(410)}</li>
        <li>Se realiza una exploración cardiopulmonar y se valoran la creatinina, el potasio y otros electrolitos, la volemia y la evolución de la presión arterial y del pulso. ${K8(411)}</li>
        <li>Vía aérea: los datos que recoge el libro no respaldan la opinión de que la diabetes de larga evolución aumente el riesgo de intubación difícil. ${K8(411)} Aun así, observe con atención en caso de artritis cervical y obesidad marcada. ${K8(411)}</li>
      </ul>
    </div>
  </div>
  <h3>Preparación anestésica</h3>
  <ul>
    <li>Salvo el trasplante de islotes, todos se realizan con anestesia general endotraqueal. ${K8(411)} Por la gastropatía, considere un antiácido sin partículas y realice una inducción de secuencia rápida. ${K8(411)}</li>
    <li>La monitorización invasiva es la práctica estándar. ${K8(411)} El catéter arterial permite medir la presión, los gases en sangre y la glucosa; en la hipertensión grave o la EAC, considere colocarlo <strong>antes</strong> de la inducción. ${K8(411)}</li>
    <li>Es obligatorio un acceso venoso de gran calibre. ${K8(411)} Puede abrirse una vía central para fármacos vasoactivos e inmunosupresores; si no hay catéter de diálisis, uno temporal sirve tanto para los líquidos como para la diálisis posoperatoria. ${K8(411)} La presión venosa central no muestra con fiabilidad la respuesta a líquidos. ${K8(411)}</li>
    <li>La técnica equilibrada es volátil + opioide + relajante muscular; elija fármacos que no se eliminen por el riñón. ${K8(411)} En el SPK se aplican todas las reglas del trasplante renal. ${K8(411)}</li>
  </ul>
</section>

<section class="wrap blk ders-sec" id="kl39a-drenaj">
  <h2>Las tres conexiones del injerto: arteria, vena, conducto exocrino</h2>
  <p class="intro">El páncreas llega con un segmento duodenal del donante. ${K8('411–412')} La principal decisión quirúrgica es si la secreción exocrina se drenará a la vejiga o al intestino. ${K8('411–412')}</p>
  ${sekil('drenaj', 'Drenaje vesical y entérico en el SPK', `Ubicación: ${K8(412)} Comparación: ${K8(411)}`)}
  <div class="tbl-wrap"><table class="tbl">
    <thead><tr><th></th><th>Drenaje vesical</th><th>Drenaje entérico</th></tr></thead>
    <tbody>
      <tr><td>Conexión</td><td>Segmento duodenal a la vejiga (duodenocistostomía) ${K8(412)}</td><td>Al intestino; vía fisiológica ${K8(411)}</td></tr>
      <tr><td>Ventaja</td><td>Se mide la <strong>amilasa urinaria</strong>; el rechazo precoz puede reconocerse sin que se altere la glucosa ${K8(411)}</td><td>La secreción vuelve a su vía normal ${K8(411)}</td></tr>
      <tr><td>Inconvenientes</td><td>Complicaciones urológicas y <strong>acidosis metabólica</strong> ${K8(411)}</td><td>Complicación quirúrgica que puede acabar en disfunción del injerto, trombosis y rechazo precoz ${K8(411)}</td></tr>
      <tr><td>Hoy</td><td>No se ha demostrado diferencia en la supervivencia del injerto ni del paciente ${K8(411)}</td><td>La más utilizada ${K8(411)}</td></tr>
    </tbody>
  </table></div>
  <p>Las células ductales del páncreas secretan bicarbonato (<a href="#/dersler/fizyoloji/64">fisiología 64</a>, [[K1 s. 293]]). En el drenaje vesical, esta secreción provoca pérdida urinaria de bicarbonato, lo que explica la acidosis metabólica. ${K8(411)} [[K1 s. 293]]</p>
  <ul>
    <li><strong>Incisión:</strong> en la línea media. ${K8(411)} La retracción amplia exige una relajación muscular completa. ${K8(411)} Un abdomen abierto durante mucho tiempo provoca una gran pérdida al tercer espacio; se repone con cristaloide o coloide. ${K8(411)}</li>
    <li><strong>Arteria:</strong> el injerto se conecta a la arteria ilíaca en la fosa ilíaca. ${K8(411)}</li>
    <li><strong>Vena:</strong> generalmente a la vena ilíaca; la tasa de trombosis es baja. ${K8(411)} El drenaje portal es más fisiológico, pero no se ha demostrado una ventaja clara. ${K8(411)}</li>
  </ul>
</section>

<section class="wrap blk ders-sec" id="kl39a-glukoz">
  <h2>Al abrir el clamp cambia la tendencia de la glucemia</h2>
  <p class="intro">El injerto puede liberar insulina pocos minutos después de la reperfusión. ${K8('411–412')} La necesidad de insulina baja con rapidez; esta vez el peligro es la hipoglucemia. ${K8('411–412')}</p>
  ${sekil('glukoz', 'Glucemia con función inmediata y retrasada del injerto', `Las curvas, las respuestas a la infusión y el momento de sacar el órgano del hielo son un ejemplo. ${K8('411–412')} La fuente da el límite de 200 mg/dL y los intervalos de medición. ${K8('411–412')}`)}
  <div class="tbl-wrap"><table class="tbl">
    <thead><tr><th>Periodo</th><th>Medición</th><th>Qué hacer</th></tr></thead>
    <tbody>
      <tr><td>Hasta terminar las anastomosis</td><td>Al menos cada hora ${K8(411)}</td><td>&lt;200 mg/dL con infusión de insulina y dextrosa. ${K8(411)} La dextrosa previene la cetoacidosis en la fase precoz. ${K8(411)}</td></tr>
      <tr><td>Al sacar el páncreas del hielo</td><td>—</td><td>Algunos centros suspenden la insulina; si aparece hiperglucemia tras la reperfusión, se reinicia. ${K8(411)}</td></tr>
      <tr><td>De la reperfusión al final de la operación</td><td>Aproximadamente cada 30 minutos ${K8(411)}</td><td>Descenso: prevenga la hipoglucemia. ${K8(412)} La <strong>hiperglucemia persistente</strong> sugiere un retraso de la función del injerto; ajuste la dosis de insulina para mantener la glucemia &lt;200 mg/dL. ${K8(412)}</td></tr>
    </tbody>
  </table></div>
  <h3>La circulación al abrir el clamp</h3>
  <ul>
    <li><strong>Evalúe la precarga:</strong> antes de abrir el clamp se garantizan una precarga adecuada y una presión arterial normal. ${K8(411)}</li>
    <li><strong>Esté preparado para la hemorragia:</strong> las colaterales retroperitoneales y mesocólicas que pasaron inadvertidas mientras el injerto se preparaba en frío pueden sangrar con intensidad. ${K8(411)}</li>
    <li><strong>Corrija la hipotensión con rapidez:</strong> la presión de perfusión del injerto es crítica. ${K8(411)} Pueden hacer falta sangre, coloide y fármacos vasoactivos. ${K8(411)}</li>
    <li><strong>¿Es de origen miocárdico?</strong> En caso de duda, orientan la monitorización de la presión intracardiaca o la ecocardiografía transesofágica. ${K8(411)}</li>
    <li><strong>Mida con frecuencia:</strong> gases en sangre, electrolitos, hemoglobina. ${K8(411)}</li>
  </ul>
</section>

<section class="wrap blk ders-sec" id="kl39a-kayip">
  <h2>¿Qué causa la pérdida del injerto pancreático?</h2>
  <p class="intro">En el primer año la causa más frecuente son las complicaciones técnicas; en esto se distingue del riñón. ${K8(412)} Pasado un año, la causa más frecuente de pérdida a largo plazo es el rechazo. ${K8(412)}</p>
  ${sekil('kayip', 'Trombosis precoz, fuga tardía y rechazo', `La posición de los acontecimientos en la línea de tiempo es esquemática. ${K8(412)}`)}
  <ul>
    <li><strong>Las complicaciones quirúrgicas</strong> ocurren en el 7–9% de los trasplantes y suelen requerir reintervención. ${K8(412)}</li>
    <li><strong>La trombosis del injerto</strong> es la complicación precoz más importante: exploración urgente. ${K8(412)} La anticoagulación empleada para tratar la trombosis puede causar hemorragia intraabdominal. ${K8(412)}</li>
    <li><strong>Fase tardía:</strong> fuga vesical o entérica, sepsis intraabdominal, rechazo. ${K8(412)} El rechazo aparece en el 15–21% de los receptores durante el primer año. ${K8(412)}</li>
  </ul>
  <h3>Las primeras horas</h3>
  <ul>
    <li>Criterios de extubación: bloqueo completamente revertido, hemodinámica estable, normotermia, vía aérea protegida. ${K8(412)}</li>
    <li>Vigilancia estrecha en la unidad de recuperación y en la UCI. ${K8(412)} Se continúa midiendo la glucosa; se obtienen de inmediato electrolitos, hemograma y gasometría arterial. ${K8(412)} Se mantiene la normovolemia. ${K8(412)}</li>
    <li>La isquemia puede pasar inadvertida: troponina y ECG seriados según la edad y el riesgo de EAC. ${K8(412)}</li>
    <li>En el SPK se vigila además la diuresis. ${K8(412)}</li>
    <li>El dolor puede ser intenso: opioide y después analgesia controlada por el paciente. ${K8(412)} La epidural puede ser adecuada; en la enfermedad microvascular grave no se ha determinado el riesgo de hipotensión, coagulopatía dilucional e hipoperfusión medular. ${K8(412)}</li>
  </ul>
  <h3>Paciente con trasplante de páncreas en cirugía no relacionada con el trasplante</h3>
  <p>Se espera una normoglucemia prolongada. ${K8(413)} Aun así, el día de la operación se mide la glucosa y se pregunta por complicaciones quirúrgicas previas y episodios de rechazo. ${K8(413)} La EAC, la enfermedad renal y la vascular pueden progresar pese a la normoglucemia; se revisan los registros con detalle y la evaluación cardiaca sigue la guía ACC/AHA. ${K8(413)}</p>
</section>

<section class="wrap blk ders-sec" id="kl39a-p1">
  <h2>Part I · Práctica de MTF (varias afirmaciones de verdadero o falso)</h2>
  <p class="intro">Tres preguntas de verdadero–falso de cinco ítems sobre trasplante renal, cirugía tras el trasplante y trasplante de páncreas.</p>
  <div data-viz="mtf" data-q="kl39a-1"></div>
  <div data-viz="mtf" data-q="kl39a-2"></div>
  <div data-viz="mtf" data-q="kl39a-3"></div>
</section>

<section class="wrap blk ders-sec" id="kl39a-p2">
  <h2>Part II · SOE 3 · Anestesia clínica</h2>
  <div class="card soe-soru">
    <h3>Pregunta inicial</h3>
    <p>Se convoca para un SPK de donante fallecido a un candidato con diabetes tipo 1 y ERT en tratamiento con hemodiálisis. ${K8('405, 410–411')} Tenga en cuenta la posibilidad de neuropatía autonómica e isquemia silente. ${K8('405, 410–411')} ¿Cómo evalúa al paciente y cómo maneja la anestesia y la reperfusión?</p>
  </div>
  <h3>Esquema de respuesta</h3>
  <ol class="iskelet">
    <li><strong>Urgencia e indicación:</strong> SPK por diabetes + ERT. ${K8('404, 410')} El límite de isquemia fría es de unas 24 horas; me centro en los cambios recientes. ${K8('404, 410')}</li>
    <li><strong>Corazón:</strong> la ausencia de dolor torácico no descarta la EAC y una capacidad baja tampoco es específica. ${K8('405, 410')} Durante la inclusión en lista, si hay al menos tres de los ocho factores de la declaración de 2012, puede considerarse una prueba no invasiva. ${K8('405, 410')} En los registros busco ECG, ecocardiografía, pruebas previas y presión pulmonar. ${K8('405, 410')}</li>
    <li><strong>El mismo día:</strong> potasio, ECG, peso seco, última diálisis, glucosa, última dosis de insulina, sangre con pruebas cruzadas. ${K8('406, 410–411')} Ante una hiperpotasemia, sobre todo con cambios en el ECG, consideraría aplazar la operación o dializar de urgencia. ${K8('406, 410–411')} Si hay signos de sobrecarga de volumen, se requiere diálisis urgente. ${K8('406, 410–411')}</li>
    <li><strong>Monitorización:</strong> si hay fístula, catéter arterial radial en el brazo contrario, antes de la inducción en caso de EAC o hipertensión grave; evitar la arteria femoral del lado del injerto; acceso venoso de gran calibre y, si es necesario, vía central. ${K8('407, 411')}</li>
    <li><strong>Inducción:</strong> antiácido sin partículas, inducción de secuencia rápida. ${K8('406, 411')} Si el potasio es normal (generalmente &lt;5,5 mEq/L) y no hay contraindicación, puede considerarse la succinilcolina. ${K8('406, 411')} Como alternativa puede usarse rocuronio 0,8–1,2 mg/kg IV. ${K8('406, 411')} En la neuropatía autonómica estoy preparado para las oscilaciones. ${K8('406, 411')}</li>
    <li><strong>Antes y después del clamp:</strong> precarga suficiente, presión normal. ${K8('408, 411')} Ante una hipotensión, reduzco la dosis del anestésico volátil, administro volumen y busco hemorragia y disfunción miocárdica. ${K8('408, 411')}</li>
    <li><strong>Glucosa:</strong> al menos cada hora al principio y, tras la reperfusión, aproximadamente cada 30 minutos; objetivo &lt;200 mg/dL. ${K8('411–412')} Un descenso rápido sugiere que el injerto funciona; la hiperglucemia persistente, función retrasada. ${K8('411–412')}</li>
    <li><strong>Después:</strong> UCI, vigilancia de la diuresis y la glucosa, troponina/ECG seriados según la edad y el riesgo de EAC, atención a la trombosis del injerto. ${K8(412)}</li>
  </ol>
  <div class="note"><b>Dibuje/Explique.</b> Dibuje la curva de glucosa en el eje del tiempo; marque la apertura del clamp, los intervalos de medición y la línea de 200 mg/dL. ${K8('411–412')} Trace dos curvas distintas, una para el injerto funcionante y otra para el injerto con retraso funcional. ${K8('411–412')}</div>
  <div class="note plain"><b>Posibles preguntas adicionales.</b> (1) La diuresis cesa justo después del trasplante. ¿Qué comprueba y en qué orden? ${K8(408)} (2) ¿Qué ventaja y qué inconveniente tiene el drenaje vesical frente al entérico? ${K8(411)} (3) Un paciente con trasplante renal llega para otra cirugía; ¿qué dos preguntas preoperatorias debe responder antes de empezar? ${K8(409)} (4) En la reperfusión renal, ¿qué medida toma primero en lugar de administrar un vasopresor y por qué? ${K8(408)}</div>
</section>

<section class="wrap blk ders-sec" id="kl39a-ozet">
  <h2>Resumen</h2>
  <ul class="ozet">
    <li>En el candidato a trasplante renal la EAC puede ser silente y los MET pueden engañar. ${K8(405)} Según la declaración de 2012, si hay al menos tres de los ocho factores de riesgo, se considera una prueba no invasiva con independencia del estado funcional. ${K8(405)}</li>
    <li>El día de la operación evalúe el potasio, el peso seco y el riesgo de aspiración. ${K8(406)} La succinilcolina puede darse si el potasio es normal (generalmente &lt;5,5 mEq/L) y no hay contraindicación; el aumento es de 0,5–1,0 mEq/L. ${K8(406)}</li>
    <li>Si aparece hipotensión en la reperfusión renal, el primer abordaje de K8 es reducir la anestesia volátil y aumentar el volumen. ${K8(408)}</li>
    <li>Si disminuye la orina, además de las causas prerrenales y posrenales, evalúe con rapidez el daño del injerto y la trombosis vascular. ${K8(408)}</li>
    <li>En el paciente con trasplante renal, antes de una cirugía no relacionada con el trasplante evalúe la función del injerto y descarte el rechazo; aunque la creatinina sea casi normal, la TFG suele estar baja. ${K8(409)}</li>
    <li>El drenaje vesical puede mostrar el rechazo de forma precoz con la amilasa urinaria, pero puede causar acidosis metabólica y problemas urológicos; hoy suele hacerse drenaje entérico. ${K8(411)}</li>
    <li>Tras la reperfusión del páncreas mida la glucosa aproximadamente cada 30 minutos; si baja, piense en hipoglucemia y, si se mantiene alta, en función retrasada del injerto. ${K8('411–412')}</li>
    <li>En el injerto de páncreas destaca el problema técnico el primer año y después el rechazo. ${K8(412)} La trombosis exige exploración urgente. ${K8(412)}</li>
  </ul>
  <div data-viz="tamam" data-modul="klinik" data-bolum="39a"></div>
  <nav class="ders-gec" aria-label="Entre lecciones">
    <a href="#/dersler/klinik/38b">← Anestesia en el laboratorio de electrofisiología: implantación de dispositivos, extracción de electrodos con láser y ablación con catéter (VJAF/ECI)</a>
    <a href="#/dersler/klinik/39b">Siguiente: Trasplante hepático: SHP frente a HTPP, piggyback frente a DVV y hemostasia guiada por TEG/ROTEM →</a>
  </nav>
</section>`
  };

  function soru(no, kok, kaynak, onermeler) {
    return { no, kok, kaynak, kagit: 'Paper B · Anestesia clínica', onermeler };
  }

  VERI.sorular['kl39a-1'] = soru(
    1,
    '¿Cuáles de las siguientes afirmaciones sobre la evaluación del candidato a trasplante renal y la inducción anestésica son verdaderas?',
    'K8 C2 B60 · Evaluación preoperatoria e inducción',
    [
      { t: 'En el infarto agudo de miocardio, el dolor torácico es más frecuente en los pacientes en diálisis que en los que no están en diálisis.', d: false, n: 'Falso. El dolor torácico se notificó en el 44% de los pacientes en diálisis y en el 68% de los que no recibían diálisis; la isquemia silente es más frecuente [[K8 C2 s. 405]].' },
      { t: 'Según la declaración de 2012 de AHA/ACC, en un candidato con tres o más factores de riesgo se considera una prueba de isquemia no invasiva, con independencia del estado funcional.', d: true, n: 'Verdadero. Entre los factores figuran la diabetes, más de un año de diálisis, una edad superior a 60 años y la hipertrofia del ventrículo izquierdo [[K8 C2 s. 405]].' },
      { t: 'En la enfermedad renal terminal, la succinilcolina eleva el potasio mucho más que en pacientes con función renal normal.', d: false, n: 'Falso. En ambos grupos el aumento es de 0,5–1,0 mEq/L y dura 10–15 minutos [[K8 C2 s. 406]].' },
      { t: 'El gasto cardiaco aumentado por la fístula arteriovenosa contribuye a la hipertensión pulmonar en el paciente en diálisis.', d: true, n: 'Verdadero. Al flujo de la fístula se suma la vasoconstricción pulmonar urémica; en una serie la hipertensión pulmonar oculta llegó al 40% [[K8 C2 s. 405]].' },
      { t: 'Está contraindicado colocar un catéter en la arteria femoral del lado en que se coloca el injerto.', d: true, n: 'Verdadero. El hematoma o la trombosis pueden dañar el injerto implantado [[K8 C2 s. 407]].' }
    ]
  );

  VERI.sorular['kl39a-2'] = soru(
    2,
    '¿Cuáles de las siguientes afirmaciones sobre la reperfusión del injerto renal, el posoperatorio precoz y la cirugía tras el trasplante son verdaderas?',
    'K8 C2 B60 · Intraoperatorio, posoperatorio y cirugía no relacionada con el trasplante',
    [
      { t: 'Según K8, en la hipotensión que aparece tras la reperfusión renal, la primera opción es un vasopresor adrenérgico.', d: false, n: 'Falso. Primero se reduce la dosis del anestésico volátil y se administra volumen; por la vasoconstricción renal, generalmente se evitan los vasopresores adrenérgicos [[K8 C2 s. 408]].' },
      { t: 'El tratamiento de la disminución de la diuresis por un problema técnico de la anastomosis ureteral es la reanimación agresiva con volumen.', d: false, n: 'Falso. Es una causa posrenal y puede requerir una exploración quirúrgica precoz; el volumen es el tratamiento de la causa prerrenal [[K8 C2 s. 408]].' },
      { t: 'Antes de una cirugía no relacionada con el trasplante debe descartarse el rechazo.', d: true, n: 'Verdadero. Un episodio de rechazo puede aumentar la morbilidad quirúrgica [[K8 C2 s. 409]].' },
      { t: 'En el paciente trasplantado con creatinina casi normal no se espera que cambie la duración del efecto de los fármacos de eliminación renal.', d: false, n: 'Falso. Aunque la creatinina sea casi normal, la TFG suele estar disminuida y el efecto de estos fármacos se prolonga [[K8 C2 s. 409]].' },
      { t: 'K8 recomienda sangre CMV negativa si hay que transfundir a un receptor de trasplante renal CMV negativo.', d: true, n: 'Verdadero. El libro señala que la transmisión de CMV por transfusión es rara [[K8 C2 s. 409]].' }
    ]
  );

  VERI.sorular['kl39a-3'] = soru(
    3,
    '¿Cuáles de las siguientes afirmaciones sobre el trasplante de páncreas y el trasplante simultáneo de riñón y páncreas (SPK) son verdaderas?',
    'K8 C2 B60 · Trasplante de páncreas',
    [
      { t: 'La hipoglucemia inadvertida puede ser indicación de trasplante de páncreas aislado en un diabético sin indicación de trasplante renal.', d: true, n: 'Verdadero. El PTA se realiza en pacientes sin indicación de trasplante renal pero con una complicación metabólica grave [[K8 C2 s. 410]].' },
      { t: 'El drenaje de la secreción exocrina a la vejiga permite vigilar de forma precoz el rechazo con la amilasa urinaria.', d: true, n: 'Verdadero. La amilasa urinaria puede detectar el rechazo precoz antes de que se altere la glucemia [[K8 C2 s. 411]].' },
      { t: 'Como el drenaje entérico causa acidosis metabólica, hoy suele preferirse el drenaje vesical.', d: false, n: 'Falso. La acidosis metabólica y las complicaciones urológicas corresponden al drenaje vesical; hoy suele usarse el drenaje entérico [[K8 C2 s. 411]].' },
      { t: 'Tras la reperfusión del injerto, la glucosa debe medirse aproximadamente cada 30 minutos hasta el final de la operación.', d: true, n: 'Verdadero. El páncreas puede liberar insulina en minutos; las necesidades de insulina disminuyen rápidamente y surge el riesgo de hipoglucemia [[K8 C2 s. 411–412]].' },
      { t: 'En el primer año tras la operación, la causa más frecuente de pérdida del injerto de páncreas son las complicaciones técnicas.', d: true, n: 'Verdadero. En esto se distingue del trasplante renal; pasado un año, la causa más frecuente es el rechazo [[K8 C2 s. 412]].' }
    ]
  );
})();
