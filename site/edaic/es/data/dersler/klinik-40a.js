VERI.sorular = VERI.sorular || {};
(function () {
  'use strict';

  const K8 = (s) => `[[K8 C2 s. ${s}]]`;
  const sekil = (id, baslik, alt = '') =>
    `<div class="viz"><div class="viz-head"><h3>${baslik}</h3></div><div data-viz="kl40a_${id}"></div><p class="viz-cap" aria-live="polite"></p>${alt ? `<p class="viz-foot">${alt}</p>` : ''}</div>`;

  const NAV = [
    ['ilkeler', 'Principios y clases'],
    ['figsit', 'FIGS-IT: TIU y corazón'],
    ['luto', 'LUTO y TRAP'],
    ['ttts', 'STFF y SBA'],
    ['kdh', 'HDC y FETO'],
    ['mmc', 'Mielomeningocele'],
    ['p1', 'Part I'],
    ['p2', 'Part II'],
    ['ozet', 'Resumen']
  ];

  SAYFALAR['dersler/klinik/40a'] = {
    grup: 'dersler',
    eyebrow: 'Clínica · Capítulo 40 · Lección 40a · suplemento de Miller',
    baslik: 'Principios de la cirugía fetal, intervenciones mínimamente invasivas (FIGS-IT) y cirugía fetoscópica (STFF, FETO, mielomeningocele)',
    lede: `La mayoría de las anomalías fetales se tratan después del nacimiento; sin embargo, en casos seleccionados, en los que una intervención precoz puede reducir el daño orgánico irreversible o el riesgo de muerte, se realizan intervenciones fetales mínimamente invasivas, abiertas o intraparto. ${K8(482)}`,
    html: `
<nav class="wrap ders-nav" aria-label="En esta lección">${NAV.map(([id, ad], i) => `<button type="button" data-scroll="kl40a-${id}"><span>${String(i + 1).padStart(2, '0')}</span>${ad}</button>`).join('')}</nav>

<section class="wrap blk ders-sec" id="kl40a-ilkeler">
  <h2>Principios de la cirugía fetal, criterios de selección y tres clases de intervención</h2>
  <p class="intro">En el tratamiento fetal, la seguridad materna y el principio de «no hacer daño» priman en toda decisión; solo se considera intervenir cuando el daño irreversible en órganos diana puede atenuarse con una corrección prenatal. ${K8(482)}</p>



  <p>La fisiología materna general y las bases anestésicas de la cirugía no obstétrica en la gestante se trataron en la lección anterior (<a href="#/dersler/klinik/18e">Capítulo 18e · Cirugía no obstétrica en la gestante</a>); la cirugía fetal exige además anestesia-analgesia fetal, monitorización fetal, relajación uterina, preparación para actuar de urgencia ante una bradicardia fetal o una hemorragia materna y tocólisis posoperatoria. ${K8(482)} A la familia se le ofrece asesoramiento multidisciplinar que incluye las opciones de continuar el embarazo sin tratamiento fetal o de interrumpirlo de forma programada. ${K8('482–483')}</p>

  <div class="card">
    <p><strong>Ocho condiciones previas para la intervención fetal</strong> ${K8(482)}</p>
    <ol>
      <li>Reconocimiento preciso de la lesión fetal. ${K8(482)}</li>
      <li>Posibilidad de predecir la evolución y la gravedad de la lesión. ${K8(482)}</li>
      <li>Exclusión de anomalías asociadas graves que pudieran contraindicar la intervención. ${K8(482)}</li>
      <li>Que la falta de tratamiento provoque muerte fetal, daño orgánico irreversible o morbilidad grave y que la intervención prenatal mejore el pronóstico neonatal. ${K8(482)}</li>
      <li>Riesgo materno aceptablemente bajo. ${K8(482)}</li>
      <li>Viabilidad de la técnica demostrada en modelos animales. ${K8(482)}</li>
      <li>Realización en un centro especializado, con protocolos aprobados por un comité de ética y con consentimiento informado de la madre. ${K8(482)}</li>
      <li>Acceso de la familia a una atención especializada que incluya asesoramiento bioético y psicológico. ${K8(482)}</li>
    </ol>
  </div>

  <div class="tbl-wrap">
    <table class="tbl">
      <thead><tr><th>Clase de intervención</th><th>Anestesia y técnica</th><th>Útero y vía del parto</th><th>Riesgos principales</th></tr></thead>
      <tbody>
        <tr><td><strong>Mínimamente invasiva: FIGS-IT</strong></td><td>Intervención percutánea guiada por ecografía. Generalmente infiltración local o bloqueo neuroaxial ${K8(482)}</td><td>No se realiza histerotomía. Parto vaginal posible en este embarazo y en los siguientes ${K8(483)}</td><td>Rotura prematura de membranas (RPM), trabajo de parto pretérmino, bradicardia fetal ${K8('483')} ${K8(485)}</td></tr>
        <tr><td><strong>Mínimamente invasiva: fetoscopia</strong></td><td>Instrumentos endoscópicos percutáneos guiados por ecografía en tiempo real y cámara; anestesia local o bloqueo neuroaxial ${K8(483)} ${K8(490)}</td><td>Sin histerotomía; se mantiene la posibilidad de parto vaginal, pero el riesgo de RPM es importante ${K8(483)}</td><td>RPM pretérmino, parto prematuro, separación corioamniótica ${K8(483)} ${K8(491)}</td></tr>
        <tr><td><strong>Cirugía fetal abierta</strong></td><td>Generalmente anestesia general; laparotomía materna, histerotomía y relajación uterina profunda ${K8('482–483')}</td><td>Por el riesgo de rotura, todos los embarazos posteriores requieren cesárea ${K8(483)}</td><td>RPM pretérmino, oligohidramnios, edema pulmonar, hemorragia, corioamnionitis, rotura uterina ${K8(483)}</td></tr>
        <tr><td><strong>Intraparto (EXIT)</strong></td><td>Manejo de la vía aérea o resección bajo derivación uteroplacentaria (incluso por más de 2,5 h, con pH/CO₂ del cordón normales); si es necesario puede iniciarse ECMO (<a href="#/dersler/klinik/40b">Capítulo 40b</a>) ${K8(484)}</td><td>La circulación del cordón se mantiene hasta asegurar la vía aérea fetal o el soporte circulatorio ${K8(484)}</td><td>Preparación ante hemorragia y planificación de la relajación uterina ${K8(482)}</td></tr>
      </tbody>
    </table>
  </div>

  ${sekil('yaklasim', 'Un ejemplo de intervención percutánea · elección de la vena en el corte del cordón', `Seleccione el vaso diana y la punta de la aguja para la cordocentesis. ${K8('485')}`)}

  <p><strong>Imagen y fundamento histórico:</strong> La ecografía de alta resolución en tiempo real (BVC en el 1.er trimestre, amniocentesis, cordocentesis) es la guía básica de todas las intervenciones; la RM fetal, que no se ve afectada por el artefacto óseo, aporta un diagnóstico complementario. ${K8(484)} Históricamente, Liley en la década de 1960 (transfusión intraperitoneal), Liggins en la de 1970 (aumento del surfactante con corticoides maternos) y Harrison y Rosen en la de 1980 (primera vesicostomía en humanos, relajación uterina y anestesia fetal) dieron comienzo a este campo. ${K8(484)}</p>
  <h3>Decisión compartida para la madre y el feto</h3>
  <p>Los criterios se fundamentan en una reunión de 1982 en la que participaron 13 centros de cinco países. ${K8(482)} En la primera consulta se responden dos preguntas distintas. Aunque la lesión pueda corregirse después del nacimiento, ¿qué función se espera que pierda el feto durante la espera? ¿Es aceptable el riesgo que asumiría una gestante sana para reducir esa pérdida? Una anomalía que no se prevé que empeore con el tiempo o que puede tratarse con seguridad en el recién nacido no constituye una indicación de intervención fetal solo por haberse diagnosticado de forma precoz. ${K8('482–483')}</p>
  <p>Al abrir una válvula cardiaca fetal, el objetivo es ganar tiempo para que crezca el ventrículo que ha quedado rezagado cuando la circulación se desvía por otra vía. En el mielomeningocele, en cambio, el defecto anatómico ya se ha formado. Se intenta evitar un daño mayor del tejido neural expuesto. En los casos en que no se puede asegurar la vía aérea en el momento del parto, el beneficio se obtiene en otro momento: el soporte placentario da tiempo al feto hasta que se garantiza la respiración. ${K8('483–486')} ${K8(493)} ${K8('482')}</p>
  <p>En la evaluación de la candidata, el radiólogo y el perinatólogo discuten con el equipo los hallazgos de imagen, el genetista las anomalías asociadas y el neonatólogo la posibilidad de tratamiento posnatal. Los equipos quirúrgico y anestésico valoran la viabilidad del acceso y el riesgo materno. El asesoramiento psicológico y el apoyo de trabajo social forman parte de la atención para que la familia decida entre la intervención y las opciones de espera. ${K8('483')}</p>
  <p>La entrevista de consentimiento no se limita al beneficio fetal. Antes del procedimiento se habla con la madre de la rotura prematura de membranas, la prematuridad y el efecto de la histerotomía en los partos posteriores. También se valoran la continuación del embarazo sin tratamiento y su interrupción. La estructura recomendada para los centros combina la investigación bajo supervisión ética, el intercambio de datos y un asesoramiento completo a la familia. ${K8('482–483')}</p>
  <p>El propósito de los registros internacionales de medicina y cirugía fetal es poder comparar técnicas y resultados en situaciones que un solo centro ve poco. Las recomendaciones bioéticas de las sociedades estadounidenses de obstetricia y pediatría también subrayan la participación en una red conjunta de tratamiento fetal. ${K8('483')}</p>
  <p>En el método percutáneo se introduce un instrumento fino a través de la pared abdominal y uterina. Si se añade la fetoscopia, el operador utiliza tanto el corte ecográfico como la superficie que muestra la cámara. En la cirugía abierta es necesario abrir el útero y mantenerlo relajado durante toda la operación. La separación de las membranas, la rotura precoz de la bolsa y el inicio del trabajo de parto pueden determinar el resultado incluso en los casos en que la intervención fetal se completó con éxito desde el punto de vista técnico. ${K8('482–483')}</p>
  <p>Que el cordón mantenga el intercambio de gases durante el EXIT da la oportunidad de asegurar la vía aérea antes de que se desarrolle hipoxia tras el nacimiento. Entre las indicaciones figuran la estenosis laríngea, la membrana laríngea, el higroma quístico, el linfangioma y el teratoma cervical. Este principio también se ha aprovechado para iniciar ECMO en enfermedad cardiopulmonar grave o al extirpar masas pulmonares y sacras seleccionadas. ${K8('484')}</p>
  <h3>¿Cómo se convierte la imagen diagnóstica en un plan de intervención?</h3>
  <p>Los transductores ecográficos y el procesamiento digital de la señal han mejorado la distinción de estructuras tanto en el campo cercano como en el lejano. El examen en tiempo real no solo describe la estructura en el diagnóstico, sino que además muestra la posición de la diana mientras avanza la aguja. Incluso en la cirugía abierta se utiliza al principio para determinar el lugar de acceso y planificar el seguimiento fetal posterior. ${K8('484')}</p>
  <p>La biopsia de vellosidades coriónicas, la embriofetoscopia, la amniocentesis, la toma de sangre del cordón y la biopsia fetal son las aplicaciones diagnósticas de este avance. Confirmar el diagnóstico de forma precoz da tiempo para informar a la familia y, si procede intervenir, elegir la semana de gestación. Aunque no se planifique una intervención, puede cambiar el centro donde se realice la atención anteparto o el parto. ${K8('484')}</p>
  <p>La RM fetal muestra un campo amplio sin verse afectada por la sombra acústica de los huesos. El acortamiento del tiempo de adquisición reduce el artefacto de movimiento. Así puede evaluarse el detalle anatómico que la ecografía no resuelve. El coste y la accesibilidad varían entre centros. El método básico que guía el instrumento percutáneo en tiempo real es la ecografía. ${K8('484')}</p>
  <p>En la técnica intraperitoneal de Liley, los hematíes administrados pasaban por los linfáticos subdiafragmáticos al conducto torácico y de ahí a la circulación fetal. Acceder directamente al vaso umbilical no era fiable al principio. En 1981 se describió un método fetoscópico. Más adelante, una ecografía de mayor resolución permitió la entrada directa con aguja en el vaso. ${K8('484')}</p>
  <p>En los estudios con ovejas y primates se investigaron, junto con la técnica quirúrgica, la relajación uterina y la anestesia fetal. El objetivo de la primera vesicostomía humana exitosa fue eliminar la obstrucción de salida que causaba hidronefrosis bilateral. La evidencia en este campo va de los primeros casos aislados a estudios prospectivos controlados. Los ejemplos de evidencia aleatorizada en el capítulo son el tratamiento láser del STFF y la reparación abierta prenatal del MMC. ${K8(482)} ${K8('484')}</p>

</section>

<section class="wrap blk ders-sec" id="kl40a-figsit">
  <h2>Intervenciones FIGS-IT: anemia fetal (TIU) y cardiopatías congénitas</h2>
  <p class="intro">Las intervenciones percutáneas guiadas por imagen (FIGS-IT) permiten acceder a la circulación fetal o a las cavidades cardiacas con una aguja o un catéter balón, sin histerotomía. ${K8('483–486')}</p>



  <h3>Anemia fetal y transfusión intrauterina (TIU)</h3>
  <p>Aunque la profilaxis con inmunoglobulina anti-RhD ha reducido la anemia fetal por RhD a ~1/1000 embarazos, la frecuencia total, con otros antígenos eritrocitarios, parvovirus B19, hemorragia materno-fetal y talasemia homocigota, es de ~6/1000 nacidos vivos. ${K8(484)} Para el cribado se utiliza la velocidad sistólica máxima de la arteria cerebral media (ACM); un valor superior a 1,5 veces la mediana (>1,5 MoM) indica anemia moderada-grave (en transfusiones seriadas puede elevarse el umbral para reducir los falsos positivos). ${K8('484–485')} El diagnóstico definitivo se establece mediante cordocentesis; como el acceso a la vena umbilical no es fiable, antes de la semana 18 puede preferirse la transfusión intraperitoneal a la vía intravascular. ${K8(485)}</p>

  <div class="cols">
    <div class="card">
      <h3>Técnica de la TIU y fármacos fetales</h3>
      <ul>
        <li><strong>Acceso:</strong> Bajo anestesia local (con preparación para cesárea urgente si el feto ha alcanzado una edad gestacional viable), se punciona con una aguja de 20 o 22 G la vena umbilical próxima a la inserción placentaria del cordón; la punción de la arteria produce sangrado prolongado y bradicardia fetal por espasmo. ${K8(485)}</li>
        <li><strong>Analgesia/parálisis fetal:</strong> Como el acceso por la vena intrahepática estimula los receptores del dolor, se administra fentanilo IM (10–20 µg/kg) al feto; para evitar el movimiento fetal puede administrarse rocuronio IM a dosis de 2,5 mg/kg (1,0 mg/kg directamente en la vena umbilical). ${K8(485)}</li>
        <li><strong>Transfusión:</strong> Se administra concentrado de hematíes (CH) del grupo O Rh(-), irradiado y sometido a cribado vírico, a 5–10 mL/min hasta alcanzar un hematocrito del 45–55%; como la Hb fetal desciende ~0,3 g/dL al día, se repite cada 1–3 semanas. ${K8(485)}</li>
      </ul>
    </div>
    <div class="card">
      <h3>Resultados y complicaciones de la TIU</h3>
      <ul>
        <li>La pérdida fetal perinatal por procedimiento es de ~2%, la bradicardia fetal transitoria del 8%; la cesárea urgente, la infección, la RPM pretérmino y el parto prematuro se observan en ~3% de los procedimientos. ${K8(485)}</li>
        <li>Aunque la supervivencia global actual supera el 95%, es claramente menor en los fetos hidrópicos. ${K8(485)}</li>
        <li>En el seguimiento a largo plazo (n=291) se detectaron trastornos del neurodesarrollo en el 4,8% de los casos (parálisis cerebral 2,1%, retraso grave 3,1%, sordera bilateral 1%); el hidrops grave es un factor de riesgo independiente. ${K8(485)}</li>
      </ul>
    </div>
  </div>

  <h3>Cardiopatías congénitas y valvuloplastia percutánea con balón</h3>
  <p>Las cardiopatías congénitas se observan en ~1/100 nacidos vivos (la más frecuente, la CIV); aunque el diagnóstico es posible en las semanas 12–16, generalmente se establece en las semanas 18–22. ${K8(485)} Hay tres ejemplos en los que se considera intervenir a nivel valvular o septal: (1) valvuloplastia aórtica con balón para prevenir el síndrome del corazón izquierdo hipoplásico (SCIH) que se desarrolla en la estenosis aórtica crítica, (2) septostomía auricular en el SCIH con septo auricular restrictivo/íntegro (tendencia al cierre sin stent; éxito del stent 44–62%) y (3) valvuloplastia pulmonar en la atresia pulmonar con septo ventricular íntegro (éxito técnico 7/11). ${K8('485–487')} Las intervenciones con marcapasos intrauterino suelen fracasar. ${K8(487)}</p>

  <ul>
    <li><strong>Técnica de la valvuloplastia aórtica:</strong> El feto se coloca con el tórax izquierdo hacia delante (si es necesario para la versión externa, anestesia general materna; por lo general, bloqueo local/neuroaxial + fentanilo IM y relajante neuromuscular al feto; fármacos de reanimación fetal preparados); se pasa una cánula de 18 o 19 G por el ápex del ventrículo izquierdo y se dilata la válvula aórtica estenótica con un balón coronario. ${K8('485–486')}</li>
    <li><strong>Resultados y riesgos:</strong> La tasa de éxito técnico es del ~75% y la de nacidos vivos del 90%; en ~50% de los casos exitosos hay circulación biventricular al nacer y en ~40% se desarrolla insuficiencia aórtica; en la revisión se han comunicado bradicardia fetal 52% (Linz/Boston 17–38%), hemopericardio/derrame 20% (13–14%), trombosis ventricular 15–21%, parto prematuro 16% y muerte neonatal 16%. ${K8(486)}</li>
  </ul>
  ${sekil('figsit', 'Valvuloplastia aórtica · ¿en qué eje avanza el balón?', `En el esquema, el ápex del ventrículo izquierdo y la válvula están en la misma línea de entrada. ${K8('486')}`)}

  <h3>Cribado, confirmación y repetición de la transfusión en la anemia</h3>
  <p>El resultado del Doppler de la ACM es una medida de velocidad. Se interpreta dividiendo el valor por la mediana de esa semana de gestación. Antes se decidía mediante el análisis espectral de la bilirrubina en amniocentesis seriadas. El Doppler permite cribar la anemia moderada o grave sin necesidad de puncionar al feto. El método de referencia que determina el grado de anemia justo antes de la transfusión es la toma de una muestra de sangre fetal de la vena umbilical. ${K8('484–485')}</p>
  <p>En un feto con transfusiones seriadas, aplicar el mismo umbral de velocidad en cada control puede dar resultados falsos positivos. La fuente indica que el umbral puede elevarse en las transfusiones siguientes. Hay evidencia limitada de que la anestesia fetal no modifica el patrón de velocidad sistólica de la ACM tras la transfusión. Por eso la hemoglobina medida directamente y el Doppler responden a preguntas clínicas distintas. ${K8('484–485')}</p>
  <p>Al elegir el lugar de punción importa tanto el calibre del vaso como que la aguja permanezca estable durante todo el procedimiento. Por eso se prefiere el punto de anclaje en la placenta. En casos seleccionados puede accederse al asa libre del cordón o a la porción intrahepática de la vena umbilical. En la vía intrahepática la aguja atraviesa tejido fetal. Esta diferencia cambia el plan de analgesia fetal. ${K8('485')}</p>
  <p>En el cordón no hay receptores del dolor conocidos. Se ha demostrado que, con la entrada de la aguja por la vía hepática, el fentanilo reduce la respuesta de estrés. En un estudio no se encontró diferencia en la respuesta hormonal entre los lugares de punción. Sin embargo, la propia anemia y el aumento del volumen intravascular con la transfusión también pueden afectar a los niveles hormonales. Por ello, una única medición hormonal no descarta con seguridad el dolor. ${K8('485')}</p>
  <p>El objetivo de la relajación muscular es reducir el desplazamiento de la aguja y la lesión de la vena durante el procedimiento. La anestesia local materna, la analgesia fetal y la inmovilidad fetal responden a fines distintos. El anestesista está preparado para una cesárea urgente si la semana de gestación lo permite. En el seguimiento hay que distinguir la bradicardia transitoria de una complicación prolongada o que requiera el parto. ${K8('485')}</p>
  <p>Al planificar el volumen de hematíes se consideran conjuntamente la semana de gestación, el peso fetal estimado, la hemoglobina de la unidad del donante y la hemoglobina fetal antes del procedimiento. Mientras dura la infusión puede seguirse la punta de la aguja con Doppler. Las muestras de sangre intermitentes indican que se ha alcanzado el hematocrito objetivo y ayudan a determinar el volumen final. La fuente no da un único volumen fijo para todos los fetos. ${K8('485')}</p>
  <p>El momento de la siguiente transfusión depende de la velocidad con que descienda la hemoglobina tras el procedimiento anterior. Los denominadores de la pérdida por procedimiento y de la supervivencia global al final de una serie de tratamiento son distintos. En particular, el hidrops grave previo a la intervención se asocia tanto a una menor supervivencia como a trastornos del neurodesarrollo en edades posteriores. ${K8('485')}</p>
  <p>El seguimiento de los 291 niños tratados por enfermedad hemolítica se hizo a una edad media de 8,2 años. El rango de edad es de 2–17 años. Resultados como la parálisis cerebral, el retraso grave del desarrollo y la sordera bilateral se evaluaron por separado. La elevada tasa de nacidos vivos tras el tratamiento no elimina la necesidad de seguimiento del neurodesarrollo en los niños con hidrops grave. ${K8('485')}</p>
  <h3>Éxito técnico y resultado circulatorio en la estenosis valvular</h3>
  <p>En la estenosis aórtica marcada, la sangre se dirige hacia la vía del foramen oval, de baja resistencia, y el desarrollo del ventrículo izquierdo se retrasa. En la selección se sopesan conjuntamente la gravedad de la estenosis, los signos de evolución hacia corazón izquierdo hipoplásico, la probabilidad de alcanzar la válvula y el potencial de una circulación biventricular al nacer. En las cardiopatías graves, la mortalidad en la primera infancia comunicada es del 25–35%, y en los supervivientes pueden observarse problemas del neurodesarrollo. ${K8('485–486')}</p>
  <p>Que el tórax izquierdo esté hacia delante proporciona una línea ininterrumpida desde el abdomen materno hasta el ápex fetal y el tracto de salida aórtico. Bajo ecografía, la cánula atraviesa el útero y la pared torácica fetal. La punta de la cánula debe quedar delante de la apertura estenótica, en el mismo eje que el tracto de salida. El balón se coloca sobre la guía y se infla y desinfla varias veces en el anillo. ${K8('486')}</p>
  <p>Si la posición fetal no es adecuada, puede elegirse la anestesia general para obtener una relajación uterina que facilite la versión externa. En algunos casos, una pequeña laparotomía también mejora el eje de la cánula. Antes de pasar la aguja se administran analgesia intramuscular fetal y relajación muscular. La posibilidad de hemopericardio y bradicardia exige tener preparados los fármacos de reanimación fetal antes de comenzar la intervención. ${K8('486')}</p>
  <p>Que el balón atraviese y abra la válvula es el éxito técnico. En el seguimiento, el desarrollo de las válvulas aórtica y mitral, la función del ventrículo izquierdo, los nacidos vivos y la participación de los dos ventrículos en la circulación al nacer son resultados distintos. Si en una válvula dilatada con éxito se desarrolla insuficiencia aórtica, el crecimiento ventricular posterior puede quedar limitado. Por eso el porcentaje de éxito técnico y la proporción de casos con circulación biventricular al nacer no pueden usarse como sinónimos. ${K8('486')}</p>
  <p>En la serie de Linz se evaluaron 24 intervenciones y en la de Boston 70. La bradicardia fue del 17% y el 38%, el derrame pericárdico del 13% y el 14%, la trombosis ventricular del 21% y el 15%, y la muerte fetal del 13% y el 8%, respectivamente. La mortalidad neonatal del 16% de la revisión sistemática corresponde al periodo posnatal. No debe interpretarse como un único intervalo de riesgo combinándola con la muerte fetal de las series de los centros. ${K8('486')}</p>
  <p>En la septostomía auricular, la apertura ensanchada puede estrecharse con el tiempo. Aunque el stent se dirige a este problema, en series pequeñas solo se ha logrado colocarlo en el 44–62%. En la valvuloplastia pulmonar, el objetivo es preservar el desarrollo del ventrículo derecho. Se ha comunicado éxito técnico en siete de once intervenciones, y no se dispone de datos de resultado suficientes a largo plazo. ${K8('486–487')}</p>
  <p>La pericardiocentesis también se cuenta entre las intervenciones cardiacas fetales en cuadros asociados a tumores cardiacos o aneurismas. Otro campo de investigación es el marcapasos en arritmias fetales que no responden a los antiarrítmicos administrados por vía materna; los primeros intentos fracasaron con frecuencia. ${K8('485–487')}</p>

</section>

<section class="wrap blk ders-sec" id="kl40a-luto">
  <h2>Uropatía obstructiva (LUTO) y secuencia de perfusión arterial inversa gemelar (TRAP)</h2>
  <p class="intro">Mientras que la obstrucción de las vías urinarias bajas (LUTO) detiene el desarrollo pulmonar por oligohidramnios, en la secuencia TRAP el gemelo acardio provoca insuficiencia cardiaca de alto gasto en el gemelo bomba normal. ${K8('487–488')}</p>

  ${sekil('luto', 'Electrodo de radiofrecuencia en la secuencia TRAP', `Las puntas del electrodo desplegadas se muestran en la posición de trabajo de la Figura 63.3. ${K8('488')}`)}

  <div class="cols">
    <div class="card">
      <h3>LUTO (2/10.000 nacidos vivos)</h3>
      <ul>
        <li><strong>Causa y pronóstico:</strong> En los varones, lo más frecuente son las válvulas uretrales posteriores (VUP); en las niñas, la obstrucción uretral y las anomalías complejas; en la obstrucción bilateral/uretral completa la mortalidad perinatal llega al 90%, en >50% de los supervivientes se observa insuficiencia renal, y el 25–30% de los pacientes cuya obstrucción se corrige tras el nacimiento necesita diálisis antes de los 5 años. ${K8(487)}</li>
        <li><strong>Consecuencias sobre el desarrollo (Cuadro 63.1):</strong> Oligohidramnios (facies de Potter, pulmón hipoplásico, contracturas en flexión), hidronefrosis (displasia quística de tipo 4, insuficiencia renal) y megavejiga/hidrouréter (defecto de la musculatura abdominal, <em>síndrome del abdomen en ciruela pasa</em>). ${K8(487)}</li>
        <li><strong>Marcadores desfavorables:</strong> Inicio precoz, oligohidramnios grave, anomalía asociada y electrolitos, osmolalidad, proteínas y β2-microglobulina elevados en la orina fetal. ${K8(487)}</li>
        <li><strong>DVA frente a cistoscopia fetal:</strong> La derivación vesicoamniótica (DVA) sin válvula, con ambos extremos en espiral, se coloca con anestesia local; conlleva hasta un 60% de disfunción o migración de la derivación y riesgo de gastrosquisis; aunque el ECA PLUTO (31/150 pacientes) mostró una reducción de la mortalidad a los 28 días, al cabo de 1 año y a los 2 años, a los 2 años solo 2 niños tenían función renal normal. ${K8(487)} La cistoscopia fetal distingue la atresia uretral letal de las VUP y permite la ablación con láser de las VUP. ${K8('487–488')}</li>
      </ul>
    </div>
    <div class="card">
      <h3>Secuencia TRAP (1/35.000 embarazos)</h3>
      <ul>
        <li><strong>Fisiopatología:</strong> En 1/100 de los gemelos monocigóticos y en 1/30 de los trillizos, un gemelo carece de corazón o este no es funcional; recibe perfusión retrógrada a través de la arteria umbilical desde el gemelo bomba. ${K8(488)}</li>
        <li><strong>Evolución natural:</strong> El gemelo bomba tiene riesgo de insuficiencia cardiaca congestiva de alto gasto, polihidramnios, hidrops y parto prematuro; sin tratamiento, la muerte del gemelo bomba es del 35–55% y el parto ocurre de media en la semana 29. ${K8(488)}</li>
        <li><strong>Tratamiento y momento:</strong> Ablación percutánea por radiofrecuencia (ARF) de la base del cordón umbilical del gemelo acardio (80% de supervivencia en 98 casos, parto de media en la semana 37) o láser intrafetal; las técnicas ablativas probablemente son superiores a la ligadura u oclusión del cordón; puede aplicarse en la semana 12, y si se retrasa más allá de la semana 16 puede producirse insuficiencia cardiaca congestiva grave o la muerte en 1/3 de los gemelos bomba. ${K8(488)}</li>
        <li><strong>Anestesia y seguimiento:</strong> Infiltración local o bloqueo neuroaxial; el éxito se confirma por la ausencia de flujo en el gemelo acardio al final del procedimiento y a las 12–24 h. ${K8(488)}</li>
      </ul>
    </div>
  </div>
  <h3>¿Qué resultado puede cambiar en la obstrucción de las vías urinarias?</h3>
  <p>La obstrucción urinaria puede estar en la unión pieloureteral, en la unión ureterovesical o en la uretra. Importa si la obstrucción de las vías superiores es unilateral o bilateral. En la obstrucción uretral o bilateral, la disminución de la diuresis reduce también el líquido amniótico. El daño renal, la hipoplasia pulmonar y las contracturas de las extremidades son consecuencias distintas de la misma obstrucción. ${K8('487')}</p>
  <p>La causa más frecuente de hidronefrosis bilateral en el feto varón son las válvulas uretrales posteriores. El diagnóstico diferencial incluye uréter ectópico, ureterocele, megavejiga-megauréter, riñón multiquístico y anomalías más complejas. Por ello, distinguir en la cistoscopia la atresia uretral de las válvulas uretrales posteriores cambia el tratamiento. En la atresia, vaciar solo la vejiga no corrige el grave defecto del desarrollo subyacente. ${K8('487')}</p>
  <p>En la ecografía, la dilatación del sistema urinario y el diámetro renal se usan para graduar la hidronefrosis. Una de las clasificaciones propuestas valora conjuntamente el índice de líquido amniótico, el aspecto del riñón y la química de la orina fetal. Cuando el oligohidramnios grave dificulta ver las anomalías estructurales asociadas, la RM puede aportar información adicional. Los hallazgos de imagen se interpretan junto con la probabilidad de beneficiarse de la intervención. ${K8('487')}</p>
  <p>La morbilidad esperada depende del nivel y la duración de la obstrucción, de la semana de gestación al inicio y del sexo del feto. Aunque tras un parto prematuro sea posible vaciar el sistema urinario, el pulmón del recién nacido muy prematuro es inmaduro. Así, el posible beneficio de descomprimir el riñón antes queda limitado por la carga respiratoria de la prematuridad. ${K8('487')}</p>
  <p>Un extremo curvado de la derivación queda en la vejiga y el otro en la cavidad amniótica. La luz sin válvula lleva la orina más allá de la obstrucción. Si hay muy poco líquido amniótico, administrar antes líquido en la cavidad puede facilitar la colocación. En modelos animales, por esta vía mejoraron el vaciado vesical y el desarrollo pulmonar, y disminuyeron la fibrosis de la pared vesical y los cambios displásicos renales. ${K8('487')}</p>
  <p>En humanos, la dificultad de colocación, la obstrucción de la luz y la migración de la derivación limitan el éxito técnico. El traumatismo fetal, la lesión de la pared abdominal, la gastrosquisis y la fuga amnioperitoneal son problemas asociados al acceso directo. La infección, la rotura prematura de membranas pretérmino, el inicio prematuro del trabajo de parto y el parto prematuro también son complicaciones que hay que vigilar tanto en la madre como en el feto. ${K8('487')}</p>
  <p>En las series de DVA, la supervivencia neonatal ha oscilado en el intervalo del 40–90%. Aproximadamente la mitad de los supervivientes tiene función renal normal. En un metanálisis de estudios hasta 2015, la supervivencia perinatal fue del 57% con derivación y del 39% con atención estándar. No se pudo demostrar diferencia en la supervivencia a los dos años ni en la función renal. La ventaja inicial de supervivencia no puede considerarse prueba de una protección renal duradera. ${K8('487')}</p>
  <p>El estudio PLUTO, en más de cuatro años, solo pudo reclutar 31 de los 150 casos previstos. En el grupo pequeño se comunicaron hallazgos de mortalidad a favor de la derivación a los 28 días, al año y a los dos años. Que solo dos niños tuvieran función renal normal a los dos años y que hubiera morbilidad grave en ambos grupos marcan los límites del beneficio que puede explicarse a la familia. ${K8('487')}</p>
  <p>Al eliminar la obstrucción por válvulas uretrales posteriores con láser mediante cistoscopia fetal, puede disminuir la presión vesical y normalizarse el volumen de líquido amniótico. Las series retrospectivas han comunicado un posible beneficio en la supervivencia a los seis meses frente a la observación sin intervención y en la función renal al nacer frente a la derivación. Para la función renal, vesical y neurológica a largo plazo se necesita validación prospectiva. ${K8('487–488')}</p>
  <h3>La circulación tratada en la TRAP</h3>
  <p>En la TRAP, el gemelo con anomalía grave no tiene corazón o este no funciona. La sangre llega desde el gemelo bomba a través de conexiones vasculares y circula en la arteria umbilical del receptor en sentido contrario al habitual. La circulación de retorno también puede saltarse el lecho de intercambio placentario. La perfusión insuficiente se asocia a la acardia y a anomalías graves del desarrollo de la cabeza. Mostrar flujo arterial inverso con Doppler confirma el diagnóstico. ${K8('488')}</p>
  <p>El gemelo normal soporta la carga de dos circulaciones. El gasto cardiaco elevado puede evolucionar a insuficiencia cardiaca e hidrops. El gemelo hidrópico, que crece, y el polihidramnios contribuyen al parto prematuro. El objetivo del tratamiento no es crear función cardiaca en el gemelo acardio. Cerrar la conexión vascular entre los dos fetos puede eliminar la carga circulatoria continua del gemelo bomba. ${K8('488')}</p>
  <p>Se han descrito la coagulación del cordón con láser, radiofrecuencia o energía bipolar, el cierre de las conexiones placentarias con láser fetoscópico y la aplicación de láser intrafetal o ARF en la base del cordón. También se han comunicado la ligadura y sección del cordón, su oclusión con una espiral de embolización o material trombogénico, y el parto selectivo mediante histerotomía. Aunque los resultados observacionales favorecen la ablación, el método y el momento óptimos no están establecidos. ${K8('488')}</p>
  <p>Al aplicar la energía, puede aumentar la ecogenicidad alrededor del electrodo. Ver este cambio en la ecografía no demuestra por sí solo que haya cesado el flujo sanguíneo inverso. Al terminar el procedimiento y a las 12–24 h se reevalúa el flujo en el receptor. Los problemas comunicados con más frecuencia tras la intervención son la rotura prematura de membranas pretérmino, el parto prematuro y la muerte fetal intrauterina. ${K8('488')}</p>

</section>

<section class="wrap blk ders-sec" id="kl40a-ttts">
  <h2>Síndrome de transfusión feto-fetal (STFF) y síndrome de bandas amnióticas (SBA)</h2>
  <p class="intro">Las anastomosis arteriovenosas unidireccionales de la placenta gemelar monocoriónica crean una distribución desigual de la sangre: en un gemelo, hipovolemia y oligohidramnios; en el otro, hipervolemia e hidrops. ${K8(489)}</p>

  <h3>¿Cómo se distinguen ecográficamente los estadios de Quintero?</h3>
  <div class="tbl-wrap"><table class="tbl"><thead><tr><th>Estadio</th><th>Hallazgo distintivo</th></tr></thead><tbody>
    <tr><th>I</th><td>Bolsa vertical máxima &lt;2 cm en el donante y &gt;8 cm en el receptor. La vejiga del donante es visible. ${K8('489–490')}</td></tr>
    <tr><th>II</th><td>Además de la discordancia de líquido, la vejiga del donante no se visualiza en una observación de más de una hora. ${K8(490)}</td></tr>
    <tr><th>III</th><td>En la Tabla 63.2 de la fuente, a los criterios del estadio II se añade al menos uno de tres hallazgos Doppler. Se busca ausencia o inversión del flujo telediastólico en la arteria umbilical, onda a invertida en el conducto venoso o flujo pulsátil en la vena umbilical. ${K8(490)}</td></tr>
    <tr><th>IV</th><td>La discordancia de líquido se acompaña de hidrops fetal. ${K8(490)}</td></tr>
    <tr><th>V</th><td>Ha desaparecido la actividad cardiaca en uno o en los dos gemelos. ${K8(490)}</td></tr>
  </tbody></table></div>

  ${sekil('ttts', '¿A qué gemelo vuelve la sangre del cotiledón?', `Los puntos de flujo indican la dirección de la sangre. Los calibres de los vasos y las velocidades del flujo son esquemáticos. ${K8('489–490')}`)}

  <p>Los embarazos monocoriónicos (MC) constituyen el 20–25% de todos los gemelares, y el STFF se desarrolla en ~10% de estos embarazos MC (1–3/10.000 partos). ${K8('488–489')} Aunque en el 90–95% de las placentas MC hay anastomosis AV entre los gemelos, las conexiones arterioarteriales (AA) bidireccionales (85–90%) y venovenosas (VV) (15–20%) desempeñan un papel protector al igualar la resistencia. ${K8(489)} Para el diagnóstico, en el embarazo MC biamniótico se requiere una bolsa vertical máxima (BVM) &lt;2 cm en el donante y &gt;8 cm en el receptor (no es obligatoria la discordancia de tamaño entre los gemelos); en el receptor se desarrollan policitemia, poliuria y miocardiopatía hipertrófica (puntuación ecocardiográfica de Rychik), y en el donante «atrapado» RCIU e insuficiencia renal y cardiaca. ${K8(489)}</p>

  <div class="cols">
    <div class="card">
      <h3>FLFS, láser secuencial y técnica de Solomon</h3>
      <ul>
        <li><strong>Tratamiento de elección:</strong> En el STFF de estadios II–IV en las semanas 18–26, la fotocoagulación láser fetoscópica selectiva (FLFS; trocar de 3 mm en el saco del receptor, anestesia local + cuidados anestésicos monitorizados o bloqueo neuroaxial) mejora de forma significativa, frente a la amniorreducción seriada, la supervivencia al día 28 y al mes 6 (76% vs 56%/51%) y el resultado neurológico; después se realiza una amniorreducción. ${K8(490)}</li>
        <li><strong>Diferencias técnicas:</strong> La FLFS secuencial (AV desde la arteria del donante → AV desde la arteria del receptor → AA → VV) reduce la hipotensión del donante y mejora la supervivencia a 30 días; la <em>técnica de Solomon</em>, en cambio, coagula todo el ecuador vascular después de los vasos visibles y reduce la recurrencia del STFF/TAPS. ${K8(490)}</li>
        <li><strong>Resultado/complicaciones:</strong> Supervivencia de ambos &gt;60%, de al menos un gemelo ~90%; RPM pretérmino 12–30%, ~30% de partos a &lt;32 semanas y, a los 24 meses, daño del neurodesarrollo del 14% de media (comunicación 17%, motor 11%, cognitivo 8%, PC 6%). ${K8('490–491')}</li>
      </ul>
    </div>
    <div class="card">
      <h3>Síndrome de bandas amnióticas (SBA)</h3>
      <ul>
        <li><strong>Definición y frecuencia:</strong> Se observa en uno de cada 3.000–15.000 nacidos vivos. No se ha establecido la causa. Las bandas fibrosas pueden estrangular los dedos, las extremidades o el cordón y causar edema y amputación (también puede desarrollarse de forma iatrogénica tras intervenciones en gemelos MC). ${K8(491)}</li>
        <li><strong>Láser fetoscópico:</strong> Si hay flujo arterial antes de la intervención, seccionar la banda con láser preserva la forma y la función de la extremidad en el 50–80% (mejor si hay afectación de una sola extremidad); la tasa de RPM es mayor que en otras fetoscopias. ${K8(491)}</li>
      </ul>
    </div>
  </div>
  <h3>Interpretar el paso de sangre entre los gemelos</h3>
  <p>En el embarazo monocoriónico hay dos circulaciones fetales distintas sobre una sola placenta. En un cotiledón normal, la arteria que trae la sangre poco oxigenada y la vena que se la lleva tras el intercambio pertenecen al mismo gemelo. Seguir a qué inserción del cordón vuelven los vasos que se ven yuxtapuestos en la superficie explica por qué un cotiledón común produce un paso neto de sangre entre los dos gemelos. ${K8('488–489')}</p>
  <p>En el STFF, una rama arterial de un gemelo desciende al cotiledón y el retorno se dirige a la vena del otro gemelo. El flujo en una conexión arterioarterial, en cambio, puede cambiar en los dos sentidos. Esta conexión puede equilibrar la diferencia de resistencia y flujo entre las dos circulaciones. Por tanto, la presencia de una conexión AV en la placenta no basta por sí sola para diagnosticar un STFF clínico. Se evalúan los efectos del paso neto en los dos fetos. ${K8('489')}</p>
  <p>El síndrome suele aparecer después del primer trimestre y se reconoce a mitad del embarazo. En el receptor, el aumento de la carga circulatoria se acompaña de policitemia, poliuria y polihidramnios. Pueden desarrollarse cambios hipertróficos en el corazón, hidrops y muerte. El donante, en cambio, aparece pegado al útero en un saco con muy poco líquido. Junto con la hipovolemia puede deteriorarse la función renal y cardiaca. ${K8('489')}</p>
  <p>La diferencia de tamaño y la restricción del crecimiento son frecuentes, pero no obligatorias para el diagnóstico. El estadio de Quintero resume los hallazgos ecográficos. El enfoque de Rychik evalúa en particular la progresión ecocardiográfica de la miocardiopatía hipertrófica del receptor. Usar ambos conjuntamente muestra que, en embarazos con los mismos hallazgos de líquido, la afectación cardiaca puede ser de distinto grado. ${K8('489')}</p>
  <p>En los casos de estadio I tratados, la supervivencia comunicada es de alrededor del 85%. Sin tratamiento, la mortalidad de la enfermedad avanzada puede superar el 80%. Los datos de resultado a largo plazo específicos por estadio son limitados. La prematuridad y las lesiones de la sustancia blanca se asocian a discapacidad a largo plazo. Cuanto menor es la edad gestacional al nacer, más frecuente es el trastorno del neurodesarrollo. ${K8('489')}</p>
  <h3>Reducir la presión y cerrar la conexión vascular</h3>
  <p>Drenar líquido del saco del receptor puede reducir la distensión uterina y la dificultad respiratoria materna. Al bajar la presión hidrostática sobre la placenta, también puede mejorar la perfusión. El objetivo de la amniorreducción seriada es esta carga de presión y volumen. Como la conexión vascular entre los gemelos permanece abierta, se mide un resultado distinto al del tratamiento láser, que actúa sobre la causa. ${K8('489–490')}</p>
  <p>En una evaluación retrospectiva de 223 parejas de gemelos tratadas con amniorreducción, la supervivencia global al nacer es del 78%. Al mes viven el 65% de los receptores y el 55% de los donantes. En otra serie de 112 casos, la supervivencia perinatal fue del 61%. La supervivencia de un feto individual a un mes y la supervivencia de al menos un gemelo en un embarazo son criterios distintos. ${K8('490')}</p>
  <p>La septostomía pretende igualar la presión amniótica uniendo los dos sacos con una aguja. En la comparación aleatorizada no se ha observado superioridad en la supervivencia frente a la amniorreducción seriada. Se usa raramente porque, si se forma un saco único, los cordones pueden enredarse. La opción de interrumpir de forma selectiva la circulación de un gemelo para proteger al otro suele considerarse solo en los casos más graves. ${K8('490')}</p>
  <p>Antes del láser se determinan con ecografía la posición de la placenta, las inserciones de los dos cordones y la anatomía y orientación de los fetos. El trocar, que se introduce sobre una guía hacia el saco más amplio del receptor, se dirige perpendicular al eje largo del gemelo donante. El fetoscopio avanza por la vaina y la fibra láser por el canal del fetoscopio. Cuando es necesario, la dirección del flujo y el tamaño de los vasos que cruzan la membrana se confirman con Doppler. ${K8('490')}</p>
  <p>Que un vaso cruce la membrana separadora no justifica por sí solo la ablación. La aplicación no selectiva puede ocluir también vasos normales y se asocia a más muertes intrauterinas. El objetivo es que cada feto reciba su aporte de su propia zona placentaria desde el punto de vista funcional. Para el éxito clínico no siempre es imprescindible eliminar una por una todas las conexiones anormales visibles. ${K8('490')}</p>
  <p>En la técnica secuencial se cierra primero la vía de la arteria del donante hacia el receptor. Al dejar abierta brevemente la conexión de sentido contrario, el flujo neto se dirige hacia el donante y puede disminuir la probabilidad de hipotensión durante el procedimiento. A continuación se cierran las conexiones arteriales del receptor y después las AA y VV. En especial en la placenta de pared anterior, este orden puede dificultar y alargar el procedimiento. ${K8('490')}</p>
  <p>En la técnica de Solomon, tras cerrar los vasos visibles se aplica coagulación a lo largo del ecuador vascular placentario. El objetivo es reducir las conexiones pasadas por alto. En el estudio aleatorizado se observaron menos casos de STFF recurrente y de secuencia de anemia-policitemia gemelar. No se demostró diferencia en la supervivencia sin deterioro del neurodesarrollo a los dos años. La reducción de la recurrencia y el beneficio funcional a largo plazo son criterios de valoración distintos. ${K8('490')}</p>
  <p>El estudio multicéntrico de 2004 comparó casos graves reconocidos en las semanas 15–26. La supervivencia de al menos un gemelo en los grupos de láser y de amniorreducción fue del 76% y el 56% al día 28, y del 76% y el 51% al sexto mes, respectivamente. En ambas comparaciones p&lt;0,01. En el subgrupo seguido, los resultados a los seis años no se distinguieron claramente de la supervivencia y los hallazgos neurológicos del sexto mes. ${K8('490')}</p>
  <p>La revisión de 2014 respaldó los resultados favorables al láser. Aunque se ha comunicado que la intervención precoz en el estadio I podría ser beneficiosa, sigue abierta la cuestión del momento óptimo. En quienes sobreviven tras el tratamiento láser, las tasas de problemas neurológicos mayores son del 3–25% entre series. Al evaluar los resultados a 24 meses de nueve estudios, la frecuencia media de daño neurológico es del 14%. Las lesiones cerebrales neonatales se asocian a pérdida de función a los dos años. ${K8('490–491')}</p>
  <p>Durante el procedimiento pueden producirse el paso del trocar a través de la placenta, hemorragia y perforación de las membranas. Si una extremidad que atraviesa la perforación queda atrapada, puede desarrollarse isquemia. En el seguimiento se evalúan, además de la desprendimiento de placenta, la corioamnionitis, la rotura de membranas y el parto prematuro, la necesidad de repetir el láser. Incluso tras un procedimiento técnicamente satisfactorio, es necesario seguir vigilando el embarazo y el neurodesarrollo. ${K8('491')}</p>
  <h3>Diagnóstico y elección de la intervención en las bandas amnióticas</h3>
  <p>La banda puede estrangular, además de los dedos o la extremidad, el cordón umbilical. Los trastornos craneofaciales, los defectos viscerales y los defectos de la pared corporal son otras partes del espectro comunicado. No se ha establecido la etiología. Los mecanismos propuestos son un trastorno del desarrollo embrionario, la formación de fibras amniocoriónicas por rotura amniótica precoz y el daño vascular precoz. ${K8('491')}</p>
  <p>Para el diagnóstico no es obligatorio que la ecografía muestre la propia banda. Importan la forma de la estructura afectada y los signos de perfusión. La RM puede aportar información anatómica adicional, pero los datos sobre su eficacia se basan en casos clínicos y series pequeñas. En el embarazo monocoriónico biamniótico, la separación corioamniótica tras una intervención o un nuevo atrapamiento de una extremidad tras una septostomía deben hacer pensar en una banda iatrogénica. ${K8('491')}</p>
  <p>A medida que la banda se aprieta, disminuyen el retorno venoso y la entrada arterial. El edema distal puede progresar y convertirse en pérdida de tejido. En los casos en que se ha comunicado beneficio de la liberación de la banda con láser fetoscópico, había cierta perfusión arterial antes del procedimiento. La afectación de una sola extremidad es un hallazgo más favorable. Las series son pequeñas y no puede predecirse cuánta función se preservará en cada feto. ${K8('491')}</p>

</section>

<section class="wrap blk ders-sec" id="kl40a-kdh">
  <h2>Hernia diafragmática congénita (HDC) y oclusión traqueal fetoscópica (FETO)</h2>
  <p class="intro">En la HDC, la herniación de los órganos abdominales al tórax comprime el pulmón fetal y conduce a hipoplasia pulmonar; la oclusión traqueal fetoscópica temporal (FETO) retiene el líquido pulmonar y estimula el crecimiento del pulmón. ${K8('491–492')}</p>

  ${sekil('feto', '¿Cómo cambia el balón traqueal el recorrido del líquido pulmonar?', `En el esquema, el tamaño del pulmón se muestra de forma relativa. Al retirar el balón, la tráquea se reabre. ${K8('492–493')}`)}

  <p>La HDC se observa en ~1/2.500 recién nacidos; en centros terciarios, la supervivencia es &gt;70% si no se necesita ECMO y del 50–80% si se necesita. ${K8('491–492')} La reparación diafragmática fetal abierta ha cedido su lugar a la oclusión traqueal porque la reducción del hígado herniado alteraba la circulación umbilical y aumentaba la mortalidad. ${K8(492)} El pulmón fetal secreta &gt;100 mL/kg/día de líquido; la oclusión traqueal aumenta la presión hidrostática, expande el pulmón hipoplásico y empuja los órganos fuera del tórax. ${K8(492)}</p>

  <ul>
    <li><strong>Criterios pronósticos:</strong> La relación entre el área pulmonar y el perímetro cefálico (LHR) en la ecografía y la herniación hepática intratorácica («hígado arriba/en el tórax» vs «abajo/en el abdomen») son los marcadores básicos; en el manejo posnatal de la HDC izquierda con hígado intratorácico, la supervivencia es del 0% con LHR ≤0,7 y ≥72,7% con LHR ≥1,4. ${K8(492)} Como la LHR aumenta con la edad gestacional, después de la semana 28 un umbral del 25% ofrece la mejor predicción tanto para la LHR observada/esperada (LHR o/e) como para el volumen pulmonar fetal total observado/esperado (VPFT o/e) medido por RM fetal. ${K8(492)}</li>
    <li><strong>Técnica y momento de la FETO:</strong> Con anestesia local o neuroaxial en la madre y anestesia intramuscular en el feto, se coloca en la tráquea un balón extraíble (duración media &lt;10 min, &gt;95% de éxito en el primer intento). ${K8('492–493')} Por la preocupación de que una colocación precoz pueda lesionar la tráquea, en la serie europea el balón se coloca en las semanas 26–28 (en el estudio TOTAL, HDC grave en las semanas 27–30, HDC moderada en las semanas 30–32) y, para favorecer la recuperación de la función de los neumocitos de tipo II y de la producción de surfactante y permitir el parto vaginal, se desinfla y se retira hacia la semana 34 mediante una segunda fetoscopia. ${K8('492–493')}</li>
    <li><strong>Datos de investigación.</strong> En el estudio aleatorizado inicial se produjo rotura de membranas en todo el brazo de intervención. En la serie europea con casos graves se comunicó una supervivencia del 47% con FETO y del 20% en los controles posnatales históricos. Los datos recientes sugieren que el sildenafilo prenatal podría reducir la hipertensión pulmonar neonatal, con o sin intervención fetal. ${K8('492–493')}</li>
  </ul>
  <h3>Tamaño del pulmón y resultado neonatal en la HDC</h3>
  <p>El intestino, y a veces el hígado, que pasan por el defecto del diafragma izquierdo ocupan el hemitórax izquierdo. Se limitan el crecimiento y la maduración del pulmón y se desplazan el corazón y el mediastino. La evolución tras el nacimiento no la determina solo el tamaño anatómico del defecto. También importan la afectación del lecho vascular pulmonar, la hipertensión pulmonar y el grado de alteración del intercambio de gases. ${K8('491–492')}</p>
  <p>En los centros terciarios a los que se refiere el libro, la atención incluye intubación precoz, administración de surfactante, ventilación que reduzca el traumatismo pulmonar, cierre quirúrgico y, si es necesario, ECMO. El objetivo de la intervención fetal no es eliminar todos estos tratamientos, sino ganar tiempo para el crecimiento del pulmón hipoplásico antes del nacimiento. Por eso, al comparar resultados se tienen en cuenta los recursos de la atención posnatal. ${K8('491–492')}</p>
  <p>En modelos de cordero, reparar el defecto diafragmático pudo revertir el trastorno del desarrollo tanto del parénquima pulmonar como del lecho vascular pulmonar. En humanos, en cambio, devolver los órganos abdominales desde el tórax puede aumentar la presión intraabdominal. Para conseguir un volumen que preserve el flujo del conducto venoso fue necesario un parche en la pared abdominal. En particular, recolocar el hígado ha puesto en peligro la circulación umbilical. ${K8('492')}</p>
  <p>La experiencia con la cirugía abierta ha mostrado la utilidad de abrir el útero con grapadora para la hemostasia. Aun así, controlar el tono uterino tras la operación siguió siendo difícil. En el estudio prospectivo que evaluó fetos sin el hígado en el tórax, la reparación prenatal abierta no aumentó la supervivencia neonatal frente al tratamiento posnatal estándar. A continuación, los investigadores se orientaron hacia la oclusión traqueal reversible, que permite el crecimiento del pulmón. ${K8('492')}</p>
  <p>En las primeras intervenciones abiertas, el tapón de espuma colocado en la tráquea no logró una oclusión suficiente. Con clips metálicos externos aplicados tras la disección del cuello, la supervivencia fue del 15%, frente al 38% con tratamiento posnatal estándar. En ensayos posteriores se usaron manguitos, válvulas, tapones y balones. El balón endoluminal extraíble elimina la necesidad de una disección abierta alrededor del cuello fetal. ${K8('492')}</p>
  <p>En el feto, el sentido normal del líquido es del pulmón a la tráquea y de la boca a la cavidad amniótica. La oclusión mantiene este líquido dentro. Se consideran conjuntamente la posibilidad de que el balón lesione la tráquea si se aplica pronto y el tiempo que queda para el crecimiento si se aplica muy tarde. En las primeras aplicaciones el balón se dejaba hasta el parto. La segunda fetoscopia permite revertir la obstrucción antes del nacimiento. ${K8('492–493')}</p>
  <p>La LHR es la relación entre el área pulmonar y el perímetro cefálico. A medida que avanza la edad gestacional, el cociente bruto crece de forma no lineal y, después de la semana 28, resulta más difícil de interpretar. Dividir el valor observado por el esperado para la misma semana reduce este efecto de la edad. El VPFT o/e, calculado con una lógica similar en la RM, utiliza el volumen total del pulmón en lugar del área de un solo corte. ${K8('492')}</p>
  <p>La posición intratorácica del hígado se registra con independencia de las relaciones. La Figura 63.8 separa, en la HDC izquierda aislada, los grupos de LHR o/e &lt;15%, 15–25%, 26–35%, 36–45% y 46% o más según la posición del hígado. Los valores de LHR bruta y los porcentajes de LHR o/e no pueden leerse en el mismo eje. Los umbrales de las cohortes históricas deben valorarse junto con sus propios criterios de selección. ${K8('492–493')}</p>

  <h3>HDC izquierda y hígado en el tórax · supervivencia con tratamiento posnatal</h3>
  <div class="tbl-wrap"><table class="tbl"><thead><tr><th>LHR bruta</th><th>Vivos / seguidos</th><th>Supervivencia</th></tr></thead><tbody>
    <tr><td>≤0,7</td><td>Ningún superviviente</td><td>0% ${K8(492)}</td></tr>
    <tr><td>0,8–0,9</td><td>3 / 19</td><td>15,8% ${K8(492)}</td></tr>
    <tr><td>1,0–1,1</td><td>14 / 23</td><td>60,8% ${K8(492)}</td></tr>
    <tr><td>1,2–1,3</td><td>13 / 19</td><td>68,4% ${K8(492)}</td></tr>
    <tr><td>1,4–1,5</td><td>8 / 11</td><td>72,7% ${K8(492)}</td></tr>
    <tr><td>≥1,6</td><td>5 / 6</td><td>83,3% ${K8(492)}</td></tr>
  </tbody></table></div>
  <p>En todo el grupo posnatal de la Tabla 63.3 sobrevivieron 43 de 86 fetos (50%), y en el grupo de oclusión fetoscópica, 16 de 28 (57,1%). La distribución basal de la LHR es distinta en los dos grupos. Interpretar estos totales directamente como un efecto del tratamiento es engañoso. ${K8(492)}</p>

  <h3>Selección de pacientes en los resultados de la FETO</h3>
  <p>El estudio de 1999–2001 incluyó fetos de 22–28 semanas con HDC izquierda, hígado en el tórax y LHR inferior a 1,4. Hubo 11 casos en el brazo de tratamiento, con clip o balón, y 13 en el de control. El estudio se terminó de forma anticipada. No se demostró diferencia en la supervivencia (73% y 77%) ni en la morbilidad a los 90 días, y en el grupo de intervención fueron más frecuentes la rotura de membranas y la prematuridad. ${K8('492')}</p>
  <p>Este estudio incluyó también fetos con hipoplasia menos grave. Por ejemplo, incluso en el grupo con LHR de 1,2–1,3 en el que se aplazó el tratamiento hasta después del nacimiento, la supervivencia es del 68,4%. Incluir a pacientes con una alta probabilidad inicial de beneficiarse del tratamiento posnatal dificulta detectar el beneficio que la oclusión podría aportar en la hipoplasia realmente grave. ${K8('492')}</p>
  <p>En la colaboración de tres centros europeos se seleccionó un grupo más grave. Los criterios principales son una LHR inferior a 1,0 y la entrada del hígado en el hemitórax. En los 210 casos reunidos hasta 2008, la semana media de colocación fue la 27 y la del parto la 35. La comparación no se hizo con un brazo aleatorizado simultáneo, sino con controles históricos tratados después del nacimiento entre 1995 y 2004. ${K8('493')}</p>
  <p>Al interpretar la diferencia de supervivencia de esta serie hay que separar dos posibilidades. El proceso de selección puede haber creado riesgos basales distintos. Con los años han mejorado tanto la experiencia fetoscópica como la atención neonatal. En el análisis de 2016, en el grupo de HDC aislada con LHR ≤1,0 se dieron resultados al alta comparados con controles contemporáneos. Se dio de alta a 51/110 fetos en el grupo FETO y a 6/101 en el de control. ${K8('493')}</p>
  <p>La morbilidad observada tras la FETO en la HDC grave se aproximó, en un estudio, a la de los fetos con hipoplasia moderada. A pesar de la mejora del crecimiento pulmonar y de la menor necesidad de ECMO, la hipoplasia del corazón izquierdo puede persistir hasta la reparación diafragmática posnatal. Los resultados a largo plazo de la función pulmonar y del desarrollo neurológico también deben evaluarse aparte de la supervivencia. ${K8('493')}</p>
  <p>En el estudio TOTAL, en curso cuando se escribió el libro, la gravedad se determinó con la LHR o/e y se eligió un protocolo común de atención posnatal. La oclusión se programó para las semanas 30–32 en la hipoplasia moderada y las semanas 27–30 en la grave. En ambos grupos se planificó retirar el balón en la semana 34. Estas semanas describen el diseño del estudio. La fuente no incluye los resultados finales de este estudio. ${K8('493')}</p>

</section>

<section class="wrap blk ders-sec" id="kl40a-mmc">
  <h2>Mielomeningocele (MMC): estudio MOMS y reparación fetoscópica frente a reparación abierta</h2>
  <p class="intro">En el mielomeningocele, el tejido neural que queda expuesto sufre un daño secundario progresivo por el líquido amniótico y el traumatismo mecánico; el cierre prenatal en las semanas 19–26 reduce la herniación del rombencéfalo y la necesidad de derivación. ${K8('493–494')}</p>

  <h3>MOMS · ¿qué riesgos cambiaron para la madre?</h3>
  <div class="tbl-wrap"><table class="tbl"><thead><tr><th>Resultado materno</th><th>Reparación prenatal (n=91)</th><th>Reparación posnatal (n=91)</th><th>p</th></tr></thead><tbody>
    <tr><th>Separación corioamniótica</th><td>30 (33%)</td><td>0</td><td>&lt;0,0001 ${K8(494)}</td></tr>
    <tr><th>Edema pulmonar</th><td>5 (6%)</td><td>0</td><td>0,03 ${K8(494)}</td></tr>
    <tr><th>Oligohidramnios</th><td>19 (20%)</td><td>3 (3%)</td><td>&lt;0,001 ${K8(494)}</td></tr>
    <tr><th>Desprendimiento de placenta</th><td>6 (7%)</td><td>0</td><td>0,01 ${K8(494)}</td></tr>
    <tr><th>Rotura espontánea de membranas</th><td>40 (44%)</td><td>7 (8%)</td><td>&lt;0,0001 ${K8(494)}</td></tr>
    <tr><th>Trabajo de parto espontáneo</th><td>39 (43%)</td><td>8 (9%)</td><td>&lt;0,0001 ${K8(494)}</td></tr>
    <tr><th>Transfusión materna en el parto</th><td>13 (14%)</td><td>1 (1%)</td><td>0,02 ${K8(494)}</td></tr>
    <tr><th>Cicatriz de histerotomía adelgazada o dehiscente</th><td>31 (35%)</td><td>No aplicable</td><td>— ${K8(494)}</td></tr>
  </tbody></table></div>

  ${sekil('mmc', 'El objetivo del cierre en el mielomeningocele', `En el corte transversal esquemático, el dorso está arriba. Compare la relación del tejido neural expuesto y del cubierto con el medio amniótico. ${K8('493–494')}`)}

  <p>El MMC, que se desarrolla como un defecto de cierre del tubo neural en las semanas 3–4 de gestación, se observa en ~1/3.000 nacidos vivos pese a la reducción de ~50% con la suplementación de folato (tras el cribado con AFP/ecografía se interrumpe el 25–40% de los embarazos). ${K8(493)} Cursa con malformación de Arnold-Chiari de tipo II, hidrocefalia (CI medio de 80 en los portadores de una derivación ventriculoperitoneal (DVP)), hipoventilación central, disfunción de las cuerdas vocales y una mortalidad del 14% a los 5 años (35% en la disfunción del tronco encefálico). ${K8(493)} Si se planifica la reparación posnatal, en los nacidos por cesárea antes del trabajo de parto se ha encontrado mejor función motora a los 2 años. ${K8('493–494')}</p>

  <div class="cols">
    <div class="card">
      <h3>MOMS · comparación aleatorizada (183 pacientes, semanas 19–26)</h3>
      <ul>
        <li><strong>Beneficios fetales (mes 30):</strong> Disminuyeron la necesidad de DVP y la herniación del rombencéfalo; aumentaron las proporciones de niños con función motora ≥2 niveles por encima de lo esperado (26,4% frente al 11,4%) y de niños que caminaban sin ayuda (44,8% frente al 23,9%), y mejoraron las puntuaciones de Bayley/Peabody (en un seguimiento piloto de 54 pacientes, mejores resultados funcionales a los 10 años). ${K8(494)}</li>
        <li><strong>Carga materna/obstétrica (Tabla 63.4):</strong> En el grupo de reparación prenatal hubo más complicaciones de las membranas y un parto más precoz (media de 34,0 ± 3,0 y 37,3 ± 1,1 semanas). ${K8(494)}</li>
      </ul>
    </div>
    <div class="card">
      <h3>Reparación fetoscópica del MMC</h3>
      <ul>
        <li><strong>Evolución de la técnica:</strong> Al observarse tasas elevadas de RPM y de parto pretérmino (media de 32 semanas) con el abordaje puramente percutáneo, se desarrolló una técnica de dos puertos con insuflación de CO₂ en el útero exteriorizado tras una laparotomía materna (dos puertos estándar, n=10: parto a las 39 semanas de media, RPM 10–30%; el 50% de las 22 pacientes con reparación fetoscópica tuvo parto vaginal). ${K8(494)}</li>
        <li><strong>Metanálisis de 2017 (11 estudios):</strong> No hay diferencias en la mortalidad ni en la necesidad de DVP entre la reparación abierta y la endoscópica; en la fetoscopia percutánea son más frecuentes la RPM (91% vs 36%), el parto pretérmino (96% vs 81%) y la fuga de LCR (30% vs 7%), mientras que la dehiscencia uterina es más frecuente en la reparación abierta (11% frente al 0%). La reparación fetoscópica aún se considera experimental. ${K8(495)}</li>
      </ul>
    </div>
  </div>
  <h3>Nivel de la lesión y función tras el nacimiento</h3>
  <p>La espina bífida es el nombre general de los defectos en que no se ha cerrado el tubo neural. En el mielomeningocele, las meninges y la médula espinal quedan expuestas por la apertura posterior de las vértebras y los tejidos que las recubren. Cuanto más alta es la lesión, más función motora y sensitiva puede verse afectada. La disfunción intestinal y vesical, la disfunción sexual, la médula anclada y la afectación cognitiva también forman parte de la morbilidad a lo largo de la vida. ${K8('493')}</p>
  <p>La hidrocefalia que acompaña a la lesión lumbosacra suele requerir una derivación ventriculoperitoneal. Aunque la derivación funcione bien, los efectos de la malformación de Chiari II sobre el tronco encefálico pueden persistir. La hipoventilación central, la dificultad para tragar y la disfunción de las cuerdas vocales son ejemplos clínicos. El rendimiento cognitivo medio de los niños que requieren derivación es menor que el de los que no la necesitan. ${K8('493')}</p>
  <p>En la hipótesis del daño en dos etapas, el primer evento es el desarrollo anormal del tejido neural embrionario y de las estructuras que lo rodean. El segundo es la exposición del tejido abierto al traumatismo y al contacto con el medio amniótico a medida que avanza el embarazo. La mejoría de la función tras el cierre prenatal en modelos animales y la posible progresión del daño en ecografías seriadas sugirieron que el segundo componente podría ser evitable. ${K8('493–494')}</p>
  <p>Cuando se elige la reparación posnatal, el defecto se cierra en los primeros días tras el nacimiento. Se ha comunicado una asociación entre la cesárea realizada antes del inicio del trabajo de parto y una mejor función motora a los dos años. Esta observación respalda el enfoque de reducir el traumatismo adicional del tejido neural no protegido durante el parto. En la intervención prenatal, la ganancia principal esperada es más funcional y de calidad de vida que de supervivencia global. ${K8('493–494')}</p>
  <h3>Resultados observados en la reparación abierta prenatal</h3>
  <p>El plan anestésico de la reparación abierta comienza con la evaluación y la consulta maternas. El equipo valora de antemano la posible hemorragia y la necesidad de una relajación uterina profunda. La administración directa al feto de analgésico y relajante muscular, la monitorización fetal y la eventual necesidad de reanimación o de un parto urgente forman parte del plan. Tras la operación se vigilan, junto con la analgesia materna, la actividad uterina y el estado fetal. ${K8('494')}</p>
  <p>En las primeras series humanas se observó que la herniación del rombencéfalo podía revertir y que la necesidad de colocar una derivación antes del año de edad podía disminuir. En la serie de 1999 se describieron 10 fetos operados en las semanas 22–25. Un caso se perdió en la semana 25 por parto prematuro y la insuficiencia respiratoria asociada. Al evaluar la función motora se tomó como punto de comparación el nivel previsto por la lesión anatómica. ${K8('494')}</p>
  <p>El estudio MOMS se realizó entre 2003 y 2010 en tres centros de EE. UU. De las 183 pacientes aleatorizadas, se comunicaron dos muertes perinatales en cada brazo. En la tabla de complicaciones maternas se muestran 91 pacientes por brazo. La tabla contiene solo los resultados maternos en que la diferencia entre brazos fue significativa. No debe considerarse igual el denominador de los resultados de marcha y función motora y el de los riesgos maternos. ${K8('494')}</p>
  <p>En el grupo prenatal, la cicatriz de histerotomía adelgazada, o parcial o totalmente separada, se vio en el parto en 31 pacientes. El resultado combinado es del 35%. Leer este porcentaje solo como la frecuencia de rotura uterina completa transmite mal el riesgo. La disminución de la edad gestacional al parto también importa en cuanto al síndrome de dificultad respiratoria del recién nacido. ${K8('494')}</p>
  <p>Que la función motora sea al menos dos niveles mejor que el nivel anatómico y que se pueda caminar sin ayuda son criterios distintos. Las evaluaciones de Bayley y Peabody abarcan también otros aspectos del desarrollo. En el seguimiento piloto a largo plazo de 54 pacientes, los resultados funcionales y conductuales a los 10 años fueron más favorables, sobre todo en los niños que no necesitaron derivación. El seguimiento piloto no puede sustituir al resultado a largo plazo de toda la cohorte. ${K8('494')}</p>
  <p>El equilibrio entre beneficio y riesgo del MOMS es válido para las pacientes que cumplen los criterios de selección del estudio. Se recomienda no generalizar los resultados a las gestantes fuera de esos criterios. Además de la selección de candidatas, es importante que en el mismo centro estén los especialistas, los servicios y los medios técnicos que ofrezcan cuidados intensivos maternos y fetales. El equipo perioperatorio debe poder manejar no solo la reparación, sino también el parto prematuro y lo que le sigue. ${K8('494')}</p>
  <h3>¿Por qué se evalúan por separado las técnicas de acceso fetoscópico?</h3>
  <p>En la primera serie de fase I se planificó, en diez casos, colocar un parche biocelular sobre el defecto y cerrar la piel. Dos intervenciones no pudieron completarse por pérdida del acceso uterino. A pesar de los hallazgos favorables sobre el rombencéfalo y la función motora, en los diez casos se produjo rotura prematura de membranas pretérmino y se comunicaron una muerte fetal y una neonatal. La semana media del parto es la 32. ${K8('494')}</p>
  <p>Más tarde se intentó la colocación controlada de puertos exteriorizando el útero mediante laparotomía materna. Se extrae una parte del líquido amniótico y se administra dióxido de carbono para el campo visual. En otra técnica se usó insuflación parcial de dióxido de carbono sin drenar antes el líquido. Entrar en el útero con puertos o abrir una histerotomía amplia genera cicatrices maternas y opciones de parto distintas. ${K8('494')}</p>
  <p>En una serie retrospectiva de 28 casos, 22 reparaciones se completaron por fetoscopia, en cuatro se pasó a histerotomía y dos quedaron incompletas. En las diez pacientes en las que se aplicó la técnica estándar de dos puertos, se comunicó una semana media de parto de 39. El grupo en el que la tasa de parto vaginal es del 50% son las 22 pacientes con reparación fetoscópica completada. No hay que presentar estos dos resultados como si fueran del mismo subgrupo. ${K8('494')}</p>
  <p>Que el análisis que reúne once estudios no demuestre diferencia en mortalidad o necesidad de derivación no significa que todos los resultados de cada abordaje sean equivalentes. En el abordaje completamente percutáneo son más frecuentes la rotura de membranas, la prematuridad y la fuga de LCR por el defecto. En la cirugía abierta se ha comunicado con más frecuencia la dehiscencia uterina. La tasa de parto prematuro en la fetoscopia tras laparotomía es menor que con la técnica totalmente percutánea. ${K8('495')}</p>
  <p>La curva de aprendizaje de la nueva técnica y la falta de seguimiento a largo plazo son los motivos por los que el libro considera experimental la reparación fetoscópica. En el asesoramiento a la familia se presentan por separado los resultados aleatorizados que comparan la reparación abierta prenatal con la posnatal y las series que evalúan las distintas técnicas fetoscópicas. El beneficio materno comunicado para una técnica no equivale directamente al beneficio motor demostrado para la otra. ${K8('495')}</p>

</section>

<section class="wrap blk ders-sec" id="kl40a-p1">
  <h2>Part I · Práctica de MTF (verdadero–falso múltiple)</h2>
  <p class="intro">3 preguntas de verdadero–falso de cinco ítems sobre los principios de la cirugía fetal, FIGS-IT y las intervenciones fetoscópicas.</p>
  <div data-viz="mtf" data-q="kl40a-1"></div>
  <div data-viz="mtf" data-q="kl40a-2"></div>
  <div data-viz="mtf" data-q="kl40a-3"></div>
</section>

<section class="wrap blk ders-sec" id="kl40a-p2">
  <h2>Part II · SOE 3 · Anestesia clínica</h2>
  <div class="card soe-soru">
    <h3>Pregunta inicial</h3>
    <p>En un embarazo gemelar monocoriónico biamniótico de 22 semanas se detecta una BVM de 1,2 cm en el saco del donante (la vejiga no se visualiza durante 75 min), una BVM de 9,5 cm en el saco del receptor y ausencia de flujo telediastólico en la arteria umbilical. Se planifica una fotocoagulación láser fetoscópica selectiva (FLFS). Determine el estadio de Quintero y resuma el manejo anestésico y las posibles complicaciones.</p>
  </div>
  <h3>Esquema de respuesta</h3>
  <ol class="iskelet">
    <li><strong>Estadificación e indicación:</strong> Por una BVM &lt;2 cm en el donante, una BVM &gt;8 cm en el receptor, la vejiga del donante no visible durante &gt;1 h y la ausencia de flujo telediastólico en la arteria umbilical, se trata de un STFF en estadio III de Quintero; el tratamiento de elección en los estadios II–IV en las semanas 18–26 es la FLFS. ${K8(490)}</li>
    <li><strong>Preparación materna y anestésica:</strong> El procedimiento se realiza con infiltración local + cuidados anestésicos monitorizados o con anestesia neuroaxial; no requiere histerotomía y se conserva la posibilidad de parto vaginal; se planifica la preparación ante urgencias como la bradicardia fetal y la hemorragia materna. ${K8('482–483')} ${K8(490)}</li>
    <li><strong>Estrategia quirúrgica y orden del láser:</strong> Se coloca un trocar de 3 mm en el saco del receptor; para preservar los cotiledones normales se realiza una coagulación selectiva (en el abordaje secuencial, primero AV desde la arteria del donante → AV desde la arteria del receptor → AA → VV; en la técnica de Solomon se coagula también la línea ecuatorial) y después se realiza una amniorreducción. ${K8(490)}</li>
    <li><strong>Complicaciones y resultados:</strong> Los problemas más frecuentes son la RPM pretérmino (12–30%) y el parto prematuro a &lt;32 semanas (~30%); además pueden producirse desprendimiento de placenta, hemorragia, corioamnionitis y perforación de las membranas. ${K8(491)}</li>
    <li><strong>Supervivencia fetal y seguimiento:</strong> La supervivencia de ambos es &gt;60% y la de al menos un gemelo ~90%; por el riesgo de daño del neurodesarrollo del 14% de media a los 24 meses se requiere seguimiento a largo plazo. ${K8('490–491')}</li>
  </ol>
  <div class="note"><b>Dibuje/Explique.</b> Dibuje la dirección de las anastomosis arteriovenosas (AV) unidireccionales del STFF y de las anastomosis arterioarteriales (AA) protectoras frente a un cotiledón normal emparejado en la placenta monocoriónica; marque el orden de la FLFS secuencial. ${K8('489–490')}</div>
  <div class="note plain"><b>Posibles preguntas adicionales.</b> El examinador puede plantear las siguientes preguntas: (1) ¿Por qué se punciona la vena umbilical en la transfusión intrauterina (TIU) y por qué se administra fentanilo IM al feto en el abordaje intrahepático? ${K8(485)} (2) ¿Por qué se planifica retirar el balón FETO en la semana 34 en un feto con HDC? ${K8('492–493')} (3) ¿En qué se diferencian las complicaciones maternas y fetales entre la reparación abierta del MMC y la fetoscópica? ${K8('494–495')}</div>
</section>

<section class="wrap blk ders-sec" id="kl40a-ozet">
  <h2>Resumen</h2>
  <ul class="ozet">
    <li>En la cirugía fetal la seguridad materna es esencial; las intervenciones mínimamente invasivas (FIGS-IT, fetoscopia) mantienen la posibilidad de parto vaginal, mientras que la histerotomía abierta requiere cesárea en todos los embarazos posteriores. ${K8('482–483')}</li>
    <li>En el cribado de la anemia fetal se usa el umbral de velocidad máxima de la ACM &gt;1,5 MoM; después de la semana 18 se realiza la TIU en la vena umbilical (Hto 45–55%, 5–10 mL/min) y, en el acceso intrahepático, se administran fentanilo IM (10–20 µg/kg) y rocuronio IM (2,5 mg/kg). ${K8('484–485')}</li>
    <li>En LUTO, aunque la DVA pueda aumentar la supervivencia perinatal, se observa hasta un 60% de disfunción de la derivación y no se ha demostrado diferencia en la función renal a los 2 años; en la secuencia TRAP la ARF es útil desde la semana 12 y no debe retrasarse más allá de la semana 16 (80% de supervivencia). ${K8('487–488')}</li>
    <li>En el STFF en estadios II–IV de Quintero (semanas 18–26), el tratamiento con láser FLFS / Solomon es superior a la amniorreducción (~90% de supervivencia de al menos un gemelo, 12–30% de RPM pretérmino). ${K8('490–491')}</li>
    <li>En la HDC izquierda aislada grave se ha comunicado una mayor supervivencia en grupos seleccionados con oclusión temporal. En la serie europea el balón se colocó en las semanas 26–28 y se retiró hacia la semana 34. ${K8('492–493')}</li>
    <li>En el estudio MOMS, la reparación abierta del MMC en las semanas 19–26 redujo la necesidad de derivación y aumentó la proporción de niños que caminaban sin ayuda (44,8% vs 23,9%), pero elevó el riesgo de RPM pretérmino (44%), de parto pretérmino y de adelgazamiento o dehiscencia de la cicatriz de histerotomía (35%). ${K8(494)}</li>
  </ul>
  <div data-viz="tamam" data-modul="klinik" data-bolum="40a"></div>
  <nav class="ders-gec" aria-label="Entre lecciones">
    <a href="#/dersler/klinik/39c">← Insuficiencia hepática aguda, trasplante hepático de donante vivo/pediátrico, trasplante intestinal/multivisceral y complicaciones postrasplante (TLPT)</a>
    <a href="#/dersler/klinik/40b">Siguiente: Teratoma sacrococcígeo, CPAM, anestesia fetal directa, cirugía fetal abierta y procedimiento EXIT →</a>
  </nav>
</section>`
  };

  function soru(no, kok, kaynak, onermeler) {
    return { no, kok, kaynak, kagit: 'Paper B · Anestesia clínica', onermeler };
  }

  VERI.sorular['kl40a-1'] = soru(
    1,
    '¿Cuáles de las siguientes afirmaciones sobre los principios de la cirugía fetal, la TIU y las intervenciones cardiacas fetales son verdaderas?',
    'K8 C2 B63 · Principios de la cirugía fetal y FIGS-IT',
    [
      {
        t: 'Tras una intervención fetoscópica mínimamente invasiva, los embarazos posteriores de la madre requieren necesariamente un parto por cesárea.',
        d: false,
        n: 'Falso. Tras la cirugía fetal abierta, que requiere histerotomía, se requiere cesárea en todos los embarazos posteriores, mientras que tras los procedimientos mínimamente invasivos (FIGS-IT/fetoscópicos) la madre puede tener un parto vaginal seguro [[K8 C2 s. 483]].'
      },
      {
        t: 'Una velocidad sistólica máxima de la arteria cerebral media (ACM) superior a 1,5 veces la mediana es el umbral utilizado para detectar anemia fetal moderada-grave.',
        d: true,
        n: 'Verdadero. En el estudio Doppler no invasivo de la ACM, un valor >1,5 MoM indica anemia fetal moderada-grave que requiere intervención [[K8 C2 s. 484]].'
      },
      {
        t: 'En la transfusión intrauterina, la punción de la arteria umbilical se asocia a un sangrado más breve que la de la vena umbilical.',
        d: false,
        n: 'Falso. El acceso se realiza en la vena umbilical próxima a la inserción placentaria del cordón; la punción de la arteria umbilical se asocia a sangrado prolongado y a bradicardia fetal por vasoespasmo [[K8 C2 s. 485]].'
      },
      {
        t: 'Administrar fentanilo IM (10–20 µg/kg) al feto antes de la TIU por la vena umbilical intrahepática reduce la respuesta de estrés fetal.',
        d: true,
        n: 'Verdadero. Mientras que en el cordón umbilical no se conocen receptores del dolor, el abordaje intrahepático estimula los receptores del dolor fetales; se administra fentanilo IM 10–20 µg/kg [[K8 C2 s. 485]].'
      },
      {
        t: 'En la valvuloplastia aórtica fetal con balón por estenosis aórtica crítica, la tasa de éxito técnico es de aproximadamente el 75%.',
        d: true,
        n: 'Verdadero. Con un balón de angioplastia coronaria sobre guía se ha comunicado un éxito técnico de ~75% y una tasa de nacidos vivos del 90% [[K8 C2 s. 486]].'
      }
    ]
  );

  VERI.sorular['kl40a-2'] = soru(
    2,
    '¿Cuáles de las siguientes afirmaciones sobre LUTO, la secuencia TRAP y el STFF son verdaderas?',
    'K8 C2 B63 · LUTO, TRAP y STFF',
    [
      {
        t: 'La cistoscopia fetal permite distinguir la atresia uretral letal de las válvulas uretrales posteriores susceptibles de tratamiento y realizar la ablación de estas últimas.',
        d: true,
        n: 'Verdadero. La atresia uretral es casi siempre letal y no se corrige con la DVA, mientras que las válvulas uretrales posteriores son aptas para ablación con láser mediante cistoscopia fetal [[K8 C2 s. 487–488]].'
      },
      {
        t: 'La presencia de anastomosis arterioarteriales (AA) bidireccionales en la placenta monocoriónica aumenta el riesgo de STFF.',
        d: false,
        n: 'Falso. Las anastomosis AV unidireccionales causan el STFF, mientras que las anastomosis AA desempeñan un papel protector al igualar la resistencia y el flujo sanguíneo entre los gemelos, y se asocian a una reducción significativa del STFF [[K8 C2 s. 489]].'
      },
      {
        t: 'En el estadio III de Quintero del STFF, la vejiga del donante no se visualiza durante >1 h y el Doppler muestra un flujo anormal en la arteria umbilical, el conducto venoso o la vena umbilical.',
        d: true,
        n: 'Verdadero. Según la Tabla 63.2, el estadio III se define al añadir hallazgos Doppler anormales a los criterios del estadio II; el hidrops es el estadio IV y la muerte fetal el estadio V [[K8 C2 s. 490]].'
      },
      {
        t: 'En la secuencia TRAP, retrasar el tratamiento ablativo más allá de la semana 16 de gestación puede causar insuficiencia cardiaca o muerte en aproximadamente un tercio de los gemelos bomba.',
        d: true,
        n: 'Verdadero. La intervención ablativa es útil a partir de la semana 12, y el retraso más allá de la semana 16 se asocia a insuficiencia cardiaca congestiva grave y muerte en 1/3 de los gemelos bomba [[K8 C2 s. 488]].'
      },
      {
        t: 'En el tratamiento del STFF, la septostomía quirúrgica es el abordaje estándar porque mejora la supervivencia a largo plazo más que la FLFS.',
        d: false,
        n: 'Falso. La septostomía no ofrece ventaja de supervivencia frente a la amniorreducción y hoy se usa raramente, porque al crear un saco único puede aumentar el riesgo de enredo de los cordones [[K8 C2 s. 490]].'
      }
    ]
  );

  VERI.sorular['kl40a-3'] = soru(
    3,
    '¿Cuáles de las siguientes afirmaciones sobre la cirugía fetal en la hernia diafragmática congénita (HDC) y el mielomeningocele (MMC) son verdaderas?',
    'K8 C2 B63 · HDC y MMC',
    [
      {
        t: 'En la HDC grave, el balón FETO se retira hacia la semana 34 de gestación para permitir la mejora de la función de los neumocitos de tipo II y de la producción de surfactante.',
        d: true,
        n: 'Verdadero. Mediante una segunda fetoscopia, hacia la semana 34 el balón se desinfla y se retira; así mejoran la función de los neumocitos de tipo II y la producción de surfactante, y el parto vaginal puede ser viable [[K8 C2 s. 492–493]].'
      },
      {
        t: 'En la HDC, la reducción hepática intrauterina abierta es el método más seguro porque mejora el flujo del conducto venoso.',
        d: false,
        n: 'Falso. Las primeras intervenciones abiertas mostraron que la reducción intrauterina del hígado herniado compromete la circulación umbilical y aumenta de forma marcada la mortalidad fetal [[K8 C2 s. 492]].'
      },
      {
        t: 'En el estudio MOMS, la reparación prenatal abierta del MMC en las semanas 19–26 redujo a los 30 meses la necesidad de derivación ventriculoperitoneal y la herniación del rombencéfalo.',
        d: true,
        n: 'Verdadero. En el ECA MOMS, la reparación abierta prenatal redujo la necesidad de DVP y la herniación del rombencéfalo, y aumentó la proporción de niños que caminaban sin ayuda (44,8% vs 23,9%) [[K8 C2 s. 494]].'
      },
      {
        t: 'Tras la reparación prenatal abierta del MMC no se observa adelgazamiento ni dehiscencia en el lugar de la histerotomía en el parto.',
        d: false,
        n: 'Falso. En el estudio MOMS, en el 35% del grupo de reparación abierta prenatal se observó en el parto adelgazamiento, dehiscencia parcial o completa en el lugar de la histerotomía [[K8 C2 s. 494]].'
      },
      {
        t: 'Según el metanálisis de 2017, en la reparación fetoscópica percutánea del MMC la rotura prematura de membranas (RPM) y la fuga de LCR son más frecuentes que en la cirugía abierta.',
        d: true,
        n: 'Verdadero. En el metanálisis de 11 estudios, en la fetoscopia percutánea fueron más frecuentes la RPM (91% vs 36%), el parto pretérmino (96% vs 81%) y la fuga de LCR (30% vs 7%) [[K8 C2 s. 495]].'
      }
    ]
  );
})();
